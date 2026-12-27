export const KOKORO_MODEL_ID = 'onnx-community/Kokoro-82M-v1.0-ONNX'
export const KOKORO_APPROX_MB = 92
export const KOKORO_WEBGPU_APPROX_MB = 326
export const KOKORO_READY_KEY = 'newtlearn_kokoro_cached_v1'

const MATCH_TOKEN = 'Kokoro-82M'

function hasCacheApi() {
  return typeof window !== 'undefined' && 'caches' in window && typeof window.caches?.keys === 'function'
}

export function markModelCached(cached) {
  if (typeof window === 'undefined') return
  try {
    if (cached) {
      window.localStorage.setItem(KOKORO_READY_KEY, '1')
    } else {
      window.localStorage.removeItem(KOKORO_READY_KEY)
    }
  } catch {
    // ignore storage errors
  }
}

export function isModelFlaggedCached() {
  if (typeof window === 'undefined') return false
  try {
    return window.localStorage.getItem(KOKORO_READY_KEY) === '1'
  } catch {
    return false
  }
}

export async function detectWebGPUAvailability() {
  if (typeof navigator === 'undefined' || !navigator.gpu?.requestAdapter) {
    return false
  }
  try {
    const adapter = await navigator.gpu.requestAdapter()
    return Boolean(adapter)
  } catch {
    return false
  }
}

/**
 * Inspects browser Cache API for cached Kokoro-82M files.
 * Returns { cached, fileCount, sizeBytes, supported, hasQ8, hasFp32 }.
 */
export async function getModelCacheInfo() {
  if (!hasCacheApi()) {
    return {
      cached: isModelFlaggedCached(),
      fileCount: 0,
      sizeBytes: 0,
      supported: false,
      hasQ8: false,
      hasFp32: false,
    }
  }

  let fileCount = 0
  let sizeBytes = 0
  let hasOnnxWeights = false
  let hasQ8 = false
  let hasFp32 = false

  try {
    const cacheNames = await window.caches.keys()
    for (const name of cacheNames) {
      const cache = await window.caches.open(name)
      const requests = await cache.keys()
      for (const req of requests) {
        const url = req.url || ''
        if (!url.includes(MATCH_TOKEN) && !url.toLowerCase().includes('kokoro')) continue
        fileCount += 1
        if (/\.onnx(\?|$)/i.test(url)) {
          hasOnnxWeights = true
          if (/quantized|q8/i.test(url)) {
            hasQ8 = true
          } else {
            hasFp32 = true
          }
        }
        try {
          const res = await cache.match(req)
          if (res) {
            const len = Number(res.headers?.get?.('content-length'))
            if (Number.isFinite(len) && len > 0) {
              sizeBytes += len
            } else {
              const blob = await res.clone().blob()
              sizeBytes += blob.size
            }
          }
        } catch {
          // ignore unreadable opaque responses
        }
      }
    }
  } catch {
    return {
      cached: isModelFlaggedCached(),
      fileCount: 0,
      sizeBytes: 0,
      supported: true,
      hasQ8: false,
      hasFp32: false,
    }
  }

  const cached = hasOnnxWeights
  if (hasOnnxWeights) {
    markModelCached(true)
  } else {
    markModelCached(false)
  }
  return { cached, fileCount, sizeBytes, supported: true, hasQ8, hasFp32 }
}

/**
 * Deletes only Kokoro-82M cached model entries without touching other site caches.
 */
export async function deleteModelCache() {
  markModelCached(false)
  if (!hasCacheApi()) return { deleted: 0 }

  let deleted = 0
  try {
    const cacheNames = await window.caches.keys()
    for (const name of cacheNames) {
      const cache = await window.caches.open(name)
      const requests = await cache.keys()
      for (const req of requests) {
        const url = req.url || ''
        if (url.includes(MATCH_TOKEN) || url.toLowerCase().includes('kokoro')) {
          const ok = await cache.delete(req)
          if (ok) deleted += 1
        }
      }
    }
  } catch {
    // ignore cache deletion errors
  }
  return { deleted }
}

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return `~${KOKORO_APPROX_MB} MB`
  const mb = bytes / (1024 * 1024)
  if (mb >= 1) return `${mb.toFixed(0)} MB`
  return `${Math.max(1, Math.round(bytes / 1024))} KB`
}
