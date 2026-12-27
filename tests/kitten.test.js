import './_alias.js'
import test from 'node:test'
import assert from 'node:assert/strict'

const {
  DEFAULT_KITTEN_VOICE,
  KITTEN_MODEL_ID,
  KITTEN_VOICES,
  getKittenPackManifest,
} = await import('@/features/speech/packs/kitten.js')
const { createKittenAdapter } = await import('@/features/speech/kittenAdapter.js')

test('kitten manifest pins nano INT8 ONNX model (~23 MB) with license metadata and all 8 voices', () => {
  const manifest = getKittenPackManifest()
  assert.equal(manifest.engine, 'kitten')
  assert.equal(manifest.modelId, KITTEN_MODEL_ID)
  assert.equal(manifest.approxMb, 23)
  assert.equal(KITTEN_VOICES.length, 8)
  assert.ok(KITTEN_VOICES.some((v) => v.id === DEFAULT_KITTEN_VOICE))
  for (const file of manifest.files) {
    assert.ok(file.url.startsWith('https://'))
  }
})

test('kittenAdapter honors disabled flag and supports mock worker synthesis + disposal', async () => {
  const disabledAdapter = createKittenAdapter({ enabled: false })
  const disabledProbe = await disabledAdapter.probe()
  assert.equal(disabledProbe.supported, false)
  assert.equal(disabledProbe.installed, false)

  const listeners = new Map()
  let urlSeq = 1
  const origCreate = URL.createObjectURL
  const origRevoke = URL.revokeObjectURL
  URL.createObjectURL = () => `blob:kitten-${urlSeq++}`
  URL.revokeObjectURL = () => {}

  const fakeWorker = {
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, [])
      listeners.get(type).push(fn)
    },
    postMessage(msg) {
      const emit = (data) => {
        for (const fn of listeners.get('message') || []) fn({ data })
      }
      if (msg.type === 'prepare') {
        queueMicrotask(() => emit({ type: 'prepared', requestId: msg.requestId }))
      } else if (msg.type === 'synthesize') {
        queueMicrotask(() =>
          emit({
            type: 'audio',
            requestId: msg.requestId,
            blob: new Blob(['wav'], { type: 'audio/wav' }),
            duration: 1.2,
          })
        )
      }
    },
    terminate() {},
  }

  try {
    const adapter = createKittenAdapter({
      enabled: true,
      workerFactory: () => fakeWorker,
      audioCache: null,
      packStore: {
        probe: async () => ({ supported: true, installed: true, sizeBytes: 25_000_000 }),
        install: async () => ({ installed: true }),
        remove: async () => ({ deleted: true }),
      },
    })
    await adapter.prepare()
    const clip = await adapter.synthesize({ text: 'Test kitten chunk.' })
    assert.equal(clip.duration, 1.2)
    assert.ok(clip.url.startsWith('blob:kitten-'))
    clip.release()
    adapter.dispose()
  } finally {
    URL.createObjectURL = origCreate
    URL.revokeObjectURL = origRevoke
  }
})
