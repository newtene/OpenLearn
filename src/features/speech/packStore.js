/**
 * Shared staged voice-pack store over Cache API + ready markers.
 *
 * Guarantees per speech-plan.md section 4:
 * - Cold-start probe inspects actual cached files; a localStorage flag alone NEVER means Ready.
 * - Downloads stage into a temporary cache bucket, validate bytes, then atomically publish
 *   a ready marker inside the pack cache.
 * - Partial files are cleaned up on cancel, validation error, or quota failure without
 *   touching other engines' packs or study history.
 * - Removing a pack deletes only that pack's cache bucket and marker.
 */

const PACK_CACHE_PREFIX = 'newtlearn-voice-pack-v1:'
const STAGING_CACHE_PREFIX = 'newtlearn-voice-pack-staging-v1:'
const READY_META_URL = 'https://newtlearn.local/__pack_ready__.json'

function getCacheStorage(cacheStorageOverride = null) {
  if (cacheStorageOverride) return cacheStorageOverride
  if (typeof window !== 'undefined' && window.caches && typeof window.caches.open === 'function') {
    return window.caches
  }
  if (typeof caches !== 'undefined' && caches && typeof caches.open === 'function') {
    return caches
  }
  return null
}

export function packCacheName(packId, revision) {
  return `${PACK_CACHE_PREFIX}${packId}@${revision}`
}

export function stagingCacheName(packId, revision) {
  return `${STAGING_CACHE_PREFIX}${packId}@${revision}`
}

export function validatePackManifest(manifest) {
  if (!manifest || typeof manifest !== 'object') {
    throw new Error('Pack manifest must be an object')
  }
  const { id, engine, revision, files } = manifest
  if (!id || typeof id !== 'string') throw new Error('Pack manifest missing id')
  if (!engine || typeof engine !== 'string') throw new Error('Pack manifest missing engine')
  if (!revision || typeof revision !== 'string') throw new Error('Pack manifest missing revision')
  if (!Array.isArray(files) || files.length === 0) {
    throw new Error(`Pack manifest ${id} must declare at least one required file`)
  }
  for (const file of files) {
    if (!file?.url || typeof file.url !== 'string') {
      throw new Error(`Pack manifest ${id} contains a file without a url`)
    }
  }
  return manifest
}

async function computeSha256Hex(bytes) {
  if (typeof crypto === 'undefined' || !crypto.subtle?.digest) return null
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

export function createPackStore({
  cacheStorage = null,
  fetchImpl = null,
  storage = null,
} = {}) {
  function cachesApi() {
    return getCacheStorage(cacheStorage)
  }

  function doFetch(url, init) {
    const fn = fetchImpl || (typeof fetch === 'function' ? fetch : null)
    if (!fn) throw new Error('Fetch API is unavailable')
    return fn(url, init)
  }

  function getLocalStorage() {
    if (storage) return storage
    if (typeof window !== 'undefined' && window.localStorage) return window.localStorage
    return null
  }

  function markerKey(packId) {
    return `newtlearn_pack_ready_${packId}`
  }

  function clearLegacyMarker(packId) {
    try {
      getLocalStorage()?.removeItem(markerKey(packId))
    } catch {
      // ignore
    }
  }

  function setLegacyMarker(packId, revision) {
    try {
      getLocalStorage()?.setItem(markerKey(packId), revision)
    } catch {
      // ignore
    }
  }

  /**
   * Probes actual stored files in Cache API for a pinned manifest.
   * Never returns ready=true based solely on a localStorage flag.
   */
  async function probe(manifest) {
    validatePackManifest(manifest)
    const api = cachesApi()
    if (!api) {
      return {
        supported: false,
        installed: false,
        sizeBytes: 0,
        missingFiles: manifest.files.map((f) => f.url),
        revision: manifest.revision,
      }
    }

    const name = packCacheName(manifest.id, manifest.revision)
    const exists = typeof api.has === 'function' ? await api.has(name) : true
    if (!exists) {
      return {
        supported: true,
        installed: false,
        sizeBytes: 0,
        missingFiles: manifest.files.map((f) => f.url),
        revision: manifest.revision,
      }
    }

    const cache = await api.open(name)
    let totalBytes = 0
    const missingFiles = []

    const readyRes = await cache.match(READY_META_URL)
    let readyMeta = null
    if (readyRes) {
      try {
        readyMeta = await readyRes.json()
      } catch {
        readyMeta = null
      }
    }

    for (const file of manifest.files) {
      if (file.required === false) continue
      const res = await cache.match(file.url)
      if (!res) {
        missingFiles.push(file.url)
        continue
      }
      const len = Number(res.headers?.get?.('content-length'))
      if (Number.isFinite(len) && len > 0) {
        totalBytes += len
      } else {
        try {
          const buf = await res.clone().arrayBuffer()
          totalBytes += buf.byteLength
        } catch {
          missingFiles.push(file.url)
        }
      }
    }

    const installed =
      missingFiles.length === 0 &&
      Boolean(readyMeta) &&
      readyMeta.revision === manifest.revision &&
      readyMeta.packId === manifest.id

    return {
      supported: true,
      installed,
      sizeBytes: totalBytes,
      missingFiles,
      revision: manifest.revision,
      readyAt: readyMeta?.readyAt || null,
    }
  }

  /**
   * Downloads all manifest files into a staging cache, verifies sizes (and sha256 if pinned),
   * commits them into the target pack cache with an atomic ready marker, and cleans up
   * staging on success or failure.
   */
  async function install(manifest, { signal = null, onProgress = null } = {}) {
    validatePackManifest(manifest)
    const api = cachesApi()
    if (!api) {
      throw new Error('Offline voice packs require browser Cache Storage support.')
    }

    const stageName = stagingCacheName(manifest.id, manifest.revision)
    const targetName = packCacheName(manifest.id, manifest.revision)
    const expectedTotal = manifest.files.reduce(
      (sum, f) => sum + (Number(f.sizeBytes) || 0),
      0
    )

    // Ensure clean staging area
    await api.delete(stageName).catch(() => {})
    const stageCache = await api.open(stageName)
    let loadedTotal = 0
    const stagedResponses = []

    try {
      for (const file of manifest.files) {
        if (signal?.aborted) {
          const err = new Error('Download cancelled')
          err.name = 'AbortError'
          throw err
        }

        const res = await doFetch(file.url, { signal })
        if (!res.ok) {
          throw new Error(`Failed to download ${file.name || file.url} (HTTP ${res.status})`)
        }

        const buf = await res.arrayBuffer()
        if (signal?.aborted) {
          const err = new Error('Download cancelled')
          err.name = 'AbortError'
          throw err
        }

        if (buf.byteLength === 0) {
          throw new Error(`Downloaded empty file: ${file.name || file.url}`)
        }
        if (Number.isFinite(file.minBytes) && buf.byteLength < file.minBytes) {
          throw new Error(`File integrity check failed (truncated): ${file.name || file.url}`)
        }
        if (file.sha256) {
          const actual = await computeSha256Hex(buf)
          if (actual && actual !== file.sha256.toLowerCase()) {
            throw new Error(`File digest mismatch for ${file.name || file.url}`)
          }
        }

        const contentType =
          file.contentType ||
          res.headers?.get?.('content-type') ||
          'application/octet-stream'

        const storedRes = new Response(buf, {
          status: 200,
          headers: {
            'Content-Type': contentType,
            'Content-Length': String(buf.byteLength),
          },
        })

        await stageCache.put(file.url, storedRes)
        stagedResponses.push({ url: file.url, sizeBytes: buf.byteLength })
        loadedTotal += buf.byteLength

        if (typeof onProgress === 'function') {
          const total = Math.max(expectedTotal, loadedTotal)
          const percent = total > 0 ? Math.min(99, Math.round((loadedTotal / total) * 100)) : 0
          onProgress({
            packId: manifest.id,
            file: file.name || file.url,
            loaded: loadedTotal,
            total,
            percent,
          })
        }
      }

      // Commit staged files to the target cache and write ready marker last
      const targetCache = await api.open(targetName)
      for (const item of stagedResponses) {
        const res = await stageCache.match(item.url)
        if (!res) throw new Error(`Staged file missing: ${item.url}`)
        await targetCache.put(item.url, res.clone())
      }

      const readyAt = new Date().toISOString()
      const meta = {
        packId: manifest.id,
        engine: manifest.engine,
        revision: manifest.revision,
        sizeBytes: loadedTotal,
        fileCount: stagedResponses.length,
        readyAt,
      }
      await targetCache.put(
        READY_META_URL,
        new Response(JSON.stringify(meta), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      )
      setLegacyMarker(manifest.id, manifest.revision)

      // Remove staging bucket and any obsolete revisions of this SAME pack only
      await api.delete(stageName).catch(() => {})
      if (typeof api.keys === 'function') {
        const names = await api.keys()
        const packPrefix = `${PACK_CACHE_PREFIX}${manifest.id}@`
        for (const existingName of names) {
          if (existingName.startsWith(packPrefix) && existingName !== targetName) {
            await api.delete(existingName).catch(() => {})
          }
        }
      }

      onProgress?.({
        packId: manifest.id,
        file: '',
        loaded: loadedTotal,
        total: Math.max(expectedTotal, loadedTotal),
        percent: 100,
      })

      return { installed: true, sizeBytes: loadedTotal, revision: manifest.revision, readyAt }
    } catch (err) {
      // Clean partial staging files on cancel, digest mismatch, or quota error
      await api.delete(stageName).catch(() => {})
      throw err
    }
  }

  async function readFile(manifest, url) {
    validatePackManifest(manifest)
    const api = cachesApi()
    if (!api) return null
    const cache = await api.open(packCacheName(manifest.id, manifest.revision))
    return cache.match(url)
  }

  async function remove(manifest) {
    validatePackManifest(manifest)
    clearLegacyMarker(manifest.id)
    const api = cachesApi()
    if (!api) return { deleted: false }

    let deleted = false
    const stagePrefix = `${STAGING_CACHE_PREFIX}${manifest.id}@`
    const packPrefix = `${PACK_CACHE_PREFIX}${manifest.id}@`

    if (typeof api.keys === 'function') {
      const names = await api.keys()
      for (const name of names) {
        if (name.startsWith(packPrefix) || name.startsWith(stagePrefix)) {
          const ok = await api.delete(name)
          if (ok) deleted = true
        }
      }
    } else {
      deleted = await api.delete(packCacheName(manifest.id, manifest.revision))
      await api.delete(stagingCacheName(manifest.id, manifest.revision)).catch(() => {})
    }

    return { deleted }
  }

  async function getStorageEstimate() {
    if (typeof navigator === 'undefined' || !navigator.storage?.estimate) {
      return { supported: false, usage: 0, quota: 0, available: 0 }
    }
    try {
      const est = await navigator.storage.estimate()
      const usage = Number(est.usage) || 0
      const quota = Number(est.quota) || 0
      return {
        supported: true,
        usage,
        quota,
        available: Math.max(0, quota - usage),
      }
    } catch {
      return { supported: false, usage: 0, quota: 0, available: 0 }
    }
  }

  return {
    probe,
    install,
    readFile,
    remove,
    getStorageEstimate,
  }
}

export const defaultPackStore = createPackStore()
