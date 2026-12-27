import './_alias.js'
import test from 'node:test'
import assert from 'node:assert/strict'

const {
  isChunkLoadError,
  reloadOnceForChunkError,
  installVitePreloadErrorHandler,
} = await import('@/features/shared/chunkRecovery.js')

function makeMemoryStorage() {
  const map = new Map()
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  }
}

test('isChunkLoadError matches dynamic import and chunk failures only', () => {
  assert.equal(isChunkLoadError(new TypeError('Failed to fetch dynamically imported module: https://x/assets/a.js')), true)
  assert.equal(isChunkLoadError(new Error('Importing a module script failed.')), true)
  assert.equal(isChunkLoadError(new Error('Unable to preload CSS for /assets/a.css')), true)
  assert.equal(isChunkLoadError({ name: 'ChunkLoadError', message: 'boom' }), true)
  assert.equal(isChunkLoadError(new Error('Cannot read properties of undefined')), false)
  assert.equal(isChunkLoadError(null), false)
})

test('reloadOnceForChunkError reloads once within cooldown and retries after cooldown', () => {
  const storage = makeMemoryStorage()
  let reloads = 0
  const location = { reload: () => { reloads += 1 } }

  assert.equal(reloadOnceForChunkError({ storage, location, isOnline: true, now: 1000, cooldownMs: 15000 }), true)
  assert.equal(reloads, 1)

  // Within cooldown: must not loop
  assert.equal(reloadOnceForChunkError({ storage, location, isOnline: true, now: 5000, cooldownMs: 15000 }), false)
  assert.equal(reloads, 1)

  // After cooldown: allowed again for a subsequent deploy
  assert.equal(reloadOnceForChunkError({ storage, location, isOnline: true, now: 20000, cooldownMs: 15000 }), true)
  assert.equal(reloads, 2)
})

test('reloadOnceForChunkError skips reload when offline or storage is missing', () => {
  const storage = makeMemoryStorage()
  let reloads = 0
  const location = { reload: () => { reloads += 1 } }

  assert.equal(reloadOnceForChunkError({ storage, location, isOnline: false, now: 1000 }), false)
  assert.equal(reloadOnceForChunkError({ storage: null, location, isOnline: true, now: 1000 }), false)
  assert.equal(reloads, 0)
})

test('installVitePreloadErrorHandler prevents default only when reload fires', () => {
  const listeners = new Map()
  const target = {
    addEventListener: (type, fn) => listeners.set(type, fn),
    removeEventListener: (type) => listeners.delete(type),
  }

  let shouldReload = true
  const cleanup = installVitePreloadErrorHandler(target, () => shouldReload)

  let prevented = false
  listeners.get('vite:preloadError')({
    payload: new Error('Failed to fetch dynamically imported module: /a.js'),
    preventDefault: () => { prevented = true },
  })
  assert.equal(prevented, true)

  shouldReload = false
  prevented = false
  listeners.get('vite:preloadError')({
    payload: new Error('Failed to fetch dynamically imported module: /a.js'),
    preventDefault: () => { prevented = true },
  })
  assert.equal(prevented, false)

  cleanup()
  assert.equal(listeners.has('vite:preloadError'), false)
})
