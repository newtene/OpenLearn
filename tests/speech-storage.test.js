import './_alias.js'
import test from 'node:test'
import assert from 'node:assert/strict'

const { createPackStore, packCacheName, stagingCacheName } = await import('@/features/speech/packStore.js')
const { makeClipKey } = await import('@/features/speech/audioCache.js')
const { createPerfMetrics } = await import('@/features/speech/speechTiming.js')

function createMemoryCacheStorage() {
  const buckets = new Map()
  return {
    buckets,
    async has(name) {
      return buckets.has(name)
    },
    async keys() {
      return Array.from(buckets.keys())
    },
    async open(name) {
      if (!buckets.has(name)) buckets.set(name, new Map())
      const map = buckets.get(name)
      return {
        async put(req, res) {
          const url = typeof req === 'string' ? req : req.url
          map.set(url, res)
        },
        async match(req) {
          const url = typeof req === 'string' ? req : req.url
          const res = map.get(url)
          return res ? res.clone() : undefined
        },
      }
    },
    async delete(name) {
      return buckets.delete(name)
    },
  }
}

function createMemoryLocalStorage() {
  const map = new Map()
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  }
}

const TEST_MANIFEST = {
  id: 'piper-test',
  engine: 'piper',
  revision: 'r1',
  files: [
    { name: 'model.onnx', url: 'https://example.com/model.onnx', sizeBytes: 10, minBytes: 5 },
    { name: 'config.json', url: 'https://example.com/config.json', sizeBytes: 5, minBytes: 2 },
  ],
}

test('packStore probe checks real files (localStorage flag alone never means Ready)', async () => {
  const cacheStorage = createMemoryCacheStorage()
  const storage = createMemoryLocalStorage()
  storage.setItem('newtlearn_pack_ready_piper-test', 'r1')

  const store = createPackStore({ cacheStorage, storage })
  const res = await store.probe(TEST_MANIFEST)
  assert.equal(res.installed, false)
  assert.equal(res.missingFiles.length, 2)
})

test('packStore stages, atomically commits ready marker, cleans partials on error, and deletes cleanly', async () => {
  const cacheStorage = createMemoryCacheStorage()
  const storage = createMemoryLocalStorage()
  const fileData = {
    'https://example.com/model.onnx': new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
    'https://example.com/config.json': new TextEncoder().encode('{"ok":true}'),
  }

  let failSecond = true
  const store = createPackStore({
    cacheStorage,
    storage,
    fetchImpl: async (url) => {
      if (failSecond && url.endsWith('config.json')) {
        return { ok: false, status: 500, async arrayBuffer() { return new ArrayBuffer(0) } }
      }
      const bytes = fileData[url]
      return {
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/octet-stream' }),
        async arrayBuffer() {
          return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)
        },
      }
    },
  })

  // Partial failure must leave NO staging bucket and NOT mark ready
  await assert.rejects(() => store.install(TEST_MANIFEST), /HTTP 500/)
  assert.equal(await cacheStorage.has(stagingCacheName('piper-test', 'r1')), false)
  assert.equal((await store.probe(TEST_MANIFEST)).installed, false)

  // Succeed and verify atomic ready marker + clean staging
  failSecond = false
  const installed = await store.install(TEST_MANIFEST)
  assert.equal(installed.installed, true)
  assert.equal(await cacheStorage.has(stagingCacheName('piper-test', 'r1')), false)
  assert.equal((await store.probe(TEST_MANIFEST)).installed, true)

  // Another engine pack stays untouched when removing piper-test
  const otherCache = await cacheStorage.open(packCacheName('kitten-other', 'r1'))
  await otherCache.put('https://example.com/k.onnx', new Response('data'))
  await store.remove(TEST_MANIFEST)
  assert.equal((await store.probe(TEST_MANIFEST)).installed, false)
  assert.equal(await cacheStorage.has(packCacheName('kitten-other', 'r1')), true)
})

test('makeClipKey namespaces by engine, revision, normVersion, and voice while excluding rate', () => {
  const kPiper = makeClipKey('Hello world.', 'en_US-amy-low', {
    engine: 'piper',
    revision: 'v1',
    normVersion: 'n1',
  })
  const kKitten = makeClipKey('Hello world.', 'en_US-amy-low', {
    engine: 'kitten',
    revision: 'v1',
    normVersion: 'n1',
  })
  assert.notEqual(kPiper, kKitten)
  assert.ok(kPiper.startsWith('piper::v1::n1::en_US-amy-low::'))
})

test('perfMetrics tracks cold init, switch latency, and stalls without storing text', () => {
  const m = createPerfMetrics()
  m.setBackendInfo({ backend: 'wasm', dtype: 'q8', numThreads: 4 })
  m.recordColdInit(1420)
  m.recordSwitchLatency(310)
  m.recordStall()
  const snap = m.getSnapshot()
  assert.equal(snap.lastColdInitMs, 1420)
  assert.equal(snap.lastSwitchLatencyMs, 310)
  assert.equal(snap.stallCount, 1)
  assert.equal('text' in snap, false)
})
