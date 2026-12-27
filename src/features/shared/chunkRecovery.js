const RELOAD_FLAG_KEY = 'openlearn_chunk_reload_at'
const DEFAULT_COOLDOWN_MS = 15_000

const CHUNK_ERROR_PATTERNS = [
  /failed to fetch dynamically imported module/i,
  /importing a module script failed/i,
  /error loading dynamically imported module/i,
  /loading chunk [\w-]+ failed/i,
  /loading css chunk [\w-]+ failed/i,
  /unable to preload css/i,
  /chunkloaderror/i,
]

export function isChunkLoadError(error) {
  if (!error) return false
  const name = typeof error === 'object' ? String(error.name || '') : ''
  const message =
    typeof error === 'string'
      ? error
      : typeof error === 'object'
        ? String(error.message || '')
        : ''
  return CHUNK_ERROR_PATTERNS.some((re) => re.test(name) || re.test(message))
}

function getDefaultStorage() {
  try {
    return typeof window !== 'undefined' ? window.sessionStorage : null
  } catch {
    return null
  }
}

export function reloadOnceForChunkError({
  storage = getDefaultStorage(),
  location = typeof window !== 'undefined' ? window.location : null,
  isOnline = typeof navigator === 'undefined' ? true : navigator.onLine !== false,
  now = Date.now(),
  cooldownMs = DEFAULT_COOLDOWN_MS,
} = {}) {
  if (!isOnline || !location || typeof location.reload !== 'function') {
    return false
  }

  if (storage) {
    try {
      const raw = storage.getItem(RELOAD_FLAG_KEY)
      const lastAttempt = raw ? Number(raw) : 0
      if (Number.isFinite(lastAttempt) && lastAttempt > 0 && now - lastAttempt < cooldownMs) {
        return false
      }
      storage.setItem(RELOAD_FLAG_KEY, String(now))
    } catch {
      // Storage unavailable: avoid blind reload loops.
      return false
    }
  } else {
    return false
  }

  location.reload()
  return true
}

export function installVitePreloadErrorHandler(
  target = typeof window !== 'undefined' ? window : null,
  reloadFn = reloadOnceForChunkError
) {
  if (!target || typeof target.addEventListener !== 'function') {
    return () => {}
  }

  const onPreloadError = (event) => {
    const err = event?.payload
    if (err && !isChunkLoadError(err)) return
    if (reloadFn()) {
      event?.preventDefault?.()
    }
  }

  target.addEventListener('vite:preloadError', onPreloadError)
  return () => {
    target.removeEventListener('vite:preloadError', onPreloadError)
  }
}
