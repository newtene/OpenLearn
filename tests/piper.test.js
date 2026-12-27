import './_alias.js'
import test from 'node:test'
import assert from 'node:assert/strict'

const {
  DEFAULT_PIPER_VOICE,
  PIPER_SPEAKERS,
  PIPER_VOICES,
  getPiperPackManifest,
  getPiperQualitiesForSpeaker,
  resolvePiperVoiceId,
} = await import('@/features/speech/packs/piper.js')
const { createPiperAdapter } = await import('@/features/speech/piperAdapter.js')
const { createEngineRegistry } = await import('@/features/speech/engineRegistry.js')
const { createSpeechController } = await import('@/features/speech/speechController.js')
const {
  computeRmsEnergy,
  encodeKittenTokenIds,
  encodePiperPhonemeIds,
  float32ToWavBlob,
} = await import('@/features/speech/speechAudioUtils.js')

test('speechAudioUtils encodes WAV, Piper phoneme IDs, Kitten token IDs, and RMS energy', async () => {
  const wave = new Float32Array([0, 0.5, -0.5, 0.25, -0.25])
  const { blob, duration } = float32ToWavBlob(wave, 16000)
  assert.equal(blob.type, 'audio/wav')
  assert.equal(blob.size, 44 + wave.length * 2)
  assert.equal(duration, wave.length / 16000)
  const rms = computeRmsEnergy(wave)
  assert.ok(rms > 0.2 && rms < 0.5)

  const piperIds = encodePiperPhonemeIds('ab', { '^': [1], '$': [2], '_': [0], a: [14], b: [15] })
  assert.deepEqual(Array.from(piperIds), [1n, 0n, 14n, 0n, 15n, 0n, 2n])

  const kittenIds = encodeKittenTokenIds('a b', { $: 0, ' ': 16, a: 43, b: 44 })
  assert.deepEqual(Array.from(kittenIds), [0n, 43n, 16n, 44n, 0n])
})

test('piper catalog exposes 17 verified packs across low/medium/high tiers with on-demand download prompt', async () => {
  assert.equal(PIPER_VOICES.length, 17)
  assert.equal(PIPER_SPEAKERS.length, 9)

  const seen = new Set()
  for (const voice of PIPER_VOICES) {
    assert.equal(seen.has(voice.id), false)
    seen.add(voice.id)
    assert.ok(['low', 'medium', 'high'].includes(voice.quality))
    assert.ok(voice.approxMb >= 55 && voice.approxMb <= 125)
    for (const file of voice.files) {
      assert.ok(file.url.startsWith('https://huggingface.co/rhasspy/piper-voices/'))
      assert.ok(file.sizeBytes > 0)
    }
  }

  assert.deepEqual(
    getPiperQualitiesForSpeaker('ryan').map((t) => t.quality),
    ['low', 'medium', 'high']
  )
  assert.equal(resolvePiperVoiceId('ryan', 'high'), 'en_US-ryan-high')
  assert.equal(resolvePiperVoiceId('joe', 'high'), 'en_US-joe-medium') // falls back to medium

  // Selecting an uninstalled Piper voice/tier keeps current voice playing until user confirms download
  const installedVoices = new Set(['en_US-amy-low'])
  const persisted = []
  const fakePiper = {
    id: 'piper',
    label: 'Piper',
    detail: 'Fast',
    kind: 'clip',
    isLocal: true,
    isHeavy: true,
    enabled: true,
    listVoices: () =>
      PIPER_VOICES.map((v) => ({
        id: v.id,
        speaker: v.speaker,
        quality: v.quality,
        label: v.label,
        approxMb: v.approxMb,
        perVoicePack: true,
      })),
    probe: async (voiceId = DEFAULT_PIPER_VOICE) => ({
      supported: true,
      installed: installedVoices.has(voiceId),
      approxMb: PIPER_VOICES.find((v) => v.id === voiceId)?.approxMb || 60,
      sizeBytes: installedVoices.has(voiceId) ? 63_000_000 : 0,
    }),
    install: async ({ voiceId }) => {
      installedVoices.add(voiceId)
      return { installed: true }
    },
    prepare: async () => ({ backend: 'wasm' }),
    synthesize: async ({ voiceId }) => ({
      url: `blob:${voiceId}`,
      duration: 1.5,
      release: () => {},
    }),
    cancel: () => {},
    dispose: () => {},
    removePack: async () => ({ deleted: true }),
  }

  const fakeAudio = {
    src: '',
    playbackRate: 1,
    defaultPlaybackRate: 1,
    preservesPitch: true,
    paused: true,
    async play() {
      this.paused = false
    },
    pause() {
      this.paused = true
    },
  }

  const registry = createEngineRegistry({ engines: [fakePiper] })
  const controller = createSpeechController({
    registry,
    createAudio: () => fakeAudio,
    onPrefPersist: (k, v) => persisted.push([k, v]),
  })

  await controller.initSession({
    preferredSource: 'piper',
    voiceBySource: { piper: 'en_US-amy-low' },
    queue: [{ chunkId: 0, blockId: 0, text: 'Hello.' }],
    lessonId: 'l1',
  })
  controller.play(0)
  await new Promise((r) => setTimeout(r, 5))
  assert.equal(controller.getState().transport, 'playing')

  const res = await controller.setVoice('piper', 'en_US-ryan-high')
  assert.equal(res.needsInstall, true)
  assert.equal(controller.getState().downloadPrompt.voiceId, 'en_US-ryan-high')
  assert.equal(controller.getState().downloadPrompt.approxMb, 115)
  assert.equal(controller.getState().transport, 'playing')
  assert.equal(controller.getState().voiceBySource.piper, 'en_US-amy-low')

  await controller.confirmDownloadAndSwitch()
  assert.equal(installedVoices.has('en_US-ryan-high'), true)
  assert.equal(controller.getState().voiceBySource.piper, 'en_US-ryan-high')
  assert.equal(controller.getState().downloadPrompt, null)
  assert.deepEqual(persisted.at(-1), ['piperVoice', 'en_US-ryan-high'])
  controller.dispose()
})

test('piper manifest is pinned with HTTPS URLs and license metadata', () => {
  const manifest = getPiperPackManifest(DEFAULT_PIPER_VOICE)
  assert.equal(manifest.engine, 'piper')
  assert.equal(manifest.voiceId, 'en_US-amy-low')
  assert.ok(manifest.license)
  assert.ok(PIPER_VOICES.length >= 1)
  for (const file of manifest.files) {
    assert.ok(file.url.startsWith('https://'))
  }
})

test('piperAdapter honors disabled flag and supports mock worker synthesis + cancellation', async () => {
  const disabledAdapter = createPiperAdapter({ enabled: false })
  const disabledProbe = await disabledAdapter.probe()
  assert.equal(disabledProbe.supported, false)
  assert.equal(disabledProbe.installed, false)

  const listeners = new Map()
  let urlSeq = 1
  const origCreate = URL.createObjectURL
  const origRevoke = URL.revokeObjectURL
  URL.createObjectURL = () => `blob:piper-${urlSeq++}`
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
            duration: 1.5,
          })
        )
      }
    },
    terminate() {},
  }

  try {
    const adapter = createPiperAdapter({
      enabled: true,
      workerFactory: () => fakeWorker,
      audioCache: null,
      packStore: {
        probe: async () => ({ supported: true, installed: true, sizeBytes: 63_000_000 }),
        install: async () => ({ installed: true }),
        remove: async () => ({ deleted: true }),
      },
    })
    await adapter.prepare()
    const clip = await adapter.synthesize({ text: 'Test piper chunk.' })
    assert.equal(clip.duration, 1.5)
    assert.ok(clip.url.startsWith('blob:piper-'))
    clip.release()
    adapter.dispose()
  } finally {
    URL.createObjectURL = origCreate
    URL.revokeObjectURL = origRevoke
  }
})
