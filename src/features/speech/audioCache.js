/**
 * Persistent IndexedDB cache for generated narration audio clips with LRU eviction.
 *
 * - Keys are speed-independent (`modelVersion::voice::textHash`) so playback speed
 *   changes reuse the exact same synthesized audio immediately.
 * - Falls back gracefully to a no-op if IndexedDB is unavailable or blocked.
 */
export const AUDIO_CACHE_DB_NAME = 'newtlearn_audio_cache_v1'
export const AUDIO_CACHE_STORE = 'clips'
export const AUDIO_CACHE_MAX_BYTES = 50 * 1024 * 1024 // 50 MB
export const AUDIO_CACHE_MODEL_VERSION = 'kokoro-82m-v1.0'
export const AUDIO_CACHE_TEXT_NORM_VERSION = 'n1'

/**
 * Fast, deterministic FNV-1a 32-bit hash for building compact cache keys.
 */
export function hashText(text) {
  const str = String(text || '').trim().replace(/\s+/g, ' ')
  let hash = 0x811c9dc5
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return `${str.length.toString(36)}_${(hash >>> 0).toString(36)}`
}

/**
 * Speed-independent cache key.
 * Backward-compatible 2-3 arg signature: makeClipKey(text, voice, modelVersion)
 * Or structured options: makeClipKey(text, voice, { engine, revision, normVersion })
 */
export function makeClipKey(text, voice = 'af_heart', modelVersionOrOpts = AUDIO_CACHE_MODEL_VERSION) {
  const normalized = String(text || '').trim().replace(/\s+/g, ' ')
  if (modelVersionOrOpts && typeof modelVersionOrOpts === 'object') {
    const engine = modelVersionOrOpts.engine || 'kokoro'
    const revision = modelVersionOrOpts.revision || AUDIO_CACHE_MODEL_VERSION
    const normVersion = modelVersionOrOpts.normVersion || AUDIO_CACHE_TEXT_NORM_VERSION
    return `${engine}::${revision}::${normVersion}::${voice}::${hashText(normalized)}`
  }
  return `${modelVersionOrOpts}::${voice}::${hashText(normalized)}`
}

/**
 * Pure LRU eviction planner. Given metadata entries and a byte budget, returns
 * the list of keys to delete (oldest `lastAccessedAt` first) to stay <= maxBytes.
 */
export function computeEvictionKeys(entries, maxBytes = AUDIO_CACHE_MAX_BYTES, protectedKey = null) {
  const list = Array.isArray(entries) ? [...entries] : []
  let totalBytes = 0
  for (const item of list) {
    totalBytes += Math.max(0, Number(item.sizeBytes) || 0)
  }
  if (totalBytes <= maxBytes) return []

  list.sort((a, b) => (Number(a.lastAccessedAt) || 0) - (Number(b.lastAccessedAt) || 0))
  const toDelete = []
  for (const item of list) {
    if (totalBytes <= maxBytes) break
    if (protectedKey && item.key === protectedKey) continue
    toDelete.push(item.key)
    totalBytes -= Math.max(0, Number(item.sizeBytes) || 0)
  }
  return toDelete
}

function hasIndexedDb() {
  return typeof indexedDB !== 'undefined' && typeof indexedDB?.open === 'function'
}

export function createAudioCache({ maxBytes = AUDIO_CACHE_MAX_BYTES } = {}) {
  let dbPromise = null

  function openDb() {
    if (!hasIndexedDb()) return Promise.resolve(null)
    if (dbPromise) return dbPromise
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(AUDIO_CACHE_DB_NAME, 1)
        req.onupgradeneeded = () => {
          const db = req.result
          if (!db.objectStoreNames.contains(AUDIO_CACHE_STORE)) {
            const store = db.createObjectStore(AUDIO_CACHE_STORE, { keyPath: 'key' })
            store.createIndex('lastAccessedAt', 'lastAccessedAt', { unique: false })
          }
        }
        req.onsuccess = () => {
          const db = req.result
          db.onclose = () => {
            dbPromise = null
          }
          resolve(db)
        }
        req.onerror = () => {
          dbPromise = null
          resolve(null)
        }
        req.onblocked = () => {
          resolve(null)
        }
      } catch {
        dbPromise = null
        resolve(null)
      }
    })
    return dbPromise
  }

  async function get(key) {
    const db = await openDb()
    if (!db || !key) return null
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(AUDIO_CACHE_STORE, 'readwrite')
        const store = tx.objectStore(AUDIO_CACHE_STORE)
        const req = store.get(key)
        req.onsuccess = () => {
          const record = req.result
          if (!record || !record.blob) {
            resolve(null)
            return
          }
          const now = Date.now()
          record.lastAccessedAt = now
          try {
            store.put(record)
          } catch {
            // ignore touch write failures
          }
          resolve({
            key: record.key,
            blob: record.blob,
            duration: Number(record.duration) || 0,
            sizeBytes: Number(record.sizeBytes) || record.blob.size || 0,
            voice: record.voice || '',
            lastAccessedAt: now,
          })
        }
        req.onerror = () => resolve(null)
      } catch {
        resolve(null)
      }
    })
  }

  async function evictIfNeeded(db, protectedKey = null) {
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(AUDIO_CACHE_STORE, 'readwrite')
        const store = tx.objectStore(AUDIO_CACHE_STORE)
        const meta = []
        const req = store.openCursor()
        req.onsuccess = () => {
          const cursor = req.result
          if (cursor) {
            const val = cursor.value
            meta.push({
              key: val.key,
              sizeBytes: Number(val.sizeBytes) || val.blob?.size || 0,
              lastAccessedAt: Number(val.lastAccessedAt) || 0,
            })
            cursor.continue()
            return
          }
          const toDelete = computeEvictionKeys(meta, maxBytes, protectedKey)
          for (const k of toDelete) {
            try {
              store.delete(k)
            } catch {
              // ignore individual delete error
            }
          }
          resolve(toDelete.length)
        }
        req.onerror = () => resolve(0)
      } catch {
        resolve(0)
      }
    })
  }

  async function set(key, { blob, duration = 0, voice = '', backend = '' } = {}) {
    const db = await openDb()
    if (!db || !key || !blob) return false
    const sizeBytes = Number(blob.size) || 0
    if (sizeBytes <= 0 || sizeBytes > maxBytes) return false

    const now = Date.now()
    const record = {
      key,
      blob,
      duration: Number(duration) || 0,
      sizeBytes,
      voice,
      backend,
      createdAt: now,
      lastAccessedAt: now,
    }

    const stored = await new Promise((resolve) => {
      try {
        const tx = db.transaction(AUDIO_CACHE_STORE, 'readwrite')
        const store = tx.objectStore(AUDIO_CACHE_STORE)
        const req = store.put(record)
        req.onsuccess = () => resolve(true)
        req.onerror = () => resolve(false)
      } catch {
        resolve(false)
      }
    })

    if (stored) {
      await evictIfNeeded(db, key)
    }
    return stored
  }

  async function getStats() {
    const db = await openDb()
    if (!db) {
      return { supported: hasIndexedDb(), count: 0, sizeBytes: 0, maxBytes }
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(AUDIO_CACHE_STORE, 'readonly')
        const store = tx.objectStore(AUDIO_CACHE_STORE)
        let count = 0
        let sizeBytes = 0
        const req = store.openCursor()
        req.onsuccess = () => {
          const cursor = req.result
          if (cursor) {
            const val = cursor.value
            count += 1
            sizeBytes += Number(val.sizeBytes) || val.blob?.size || 0
            cursor.continue()
            return
          }
          resolve({ supported: true, count, sizeBytes, maxBytes })
        }
        req.onerror = () => resolve({ supported: true, count: 0, sizeBytes: 0, maxBytes })
      } catch {
        resolve({ supported: true, count: 0, sizeBytes: 0, maxBytes })
      }
    })
  }

  async function clear() {
    const db = await openDb()
    if (!db) return false
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(AUDIO_CACHE_STORE, 'readwrite')
        const store = tx.objectStore(AUDIO_CACHE_STORE)
        const req = store.clear()
        req.onsuccess = () => resolve(true)
        req.onerror = () => resolve(false)
      } catch {
        resolve(false)
      }
    })
  }

  return {
    get,
    set,
    getStats,
    clear,
    maxBytes,
  }
}

export const defaultAudioCache = createAudioCache()
