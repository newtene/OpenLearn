import './_alias.js'
import test from 'node:test'
import assert from 'node:assert/strict'

const { createEngineRegistry, resolveAutoLocalSource } = await import('@/features/speech/engineRegistry.js')
const { createSpeechController } = await import('@/features/speech/speechController.js')

function deferred() {
  let resolve
  let reject
  const promise = new Promise((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

function makeFakeAudio() {
  return {
    src: '',
    playbackRate: 1,
    defaultPlaybackRate: 1,
    preservesPitch: true,
    currentTime: 0,
    paused: true,
    ontimeupdate: null,
    onended: null,
    onerror: null,
    playCount: 0,
    pauseCount: 0,
    async play() {
      this.paused = false
      this.playCount += 1
    },
    pause() {
      this.paused = true
      this.pauseCount += 1
    },
  }
}

function makeFakeNativeEngine(events, { voices = [{ id: 'sys-1', label: 'System 1' }] } = {}) {
  let speakCount = 0
  let cancelCount = 0
  let lastSpeak = null
  return {
    id: 'system',
    label: 'System',
    detail: 'Instant',
    kind: 'native',
    isLocal: true,
    isHeavy: false,
    enabled: true,
    listVoices: () => voices,
    probe: async () => ({
      supported: true,
      installed: voices.length > 0,
      voiceCount: voices.length,
      sizeBytes: 0,
    }),
    install: async () => ({ installed: true }),
    prepare: async () => {
      events.push('prepare:system')
      return { backend: 'system' }
    },
    speak: (opts) => {
      speakCount += 1
      lastSpeak = opts
      events.push(`speak:system:${opts.text}`)
    },
    pause: () => {},
    resume: () => {},
    cancel: () => {
      cancelCount += 1
      events.push('cancel:system')
    },
    dispose: () => {
      events.push('dispose:system')
    },
    removePack: async () => ({ deleted: false }),
    getStats: () => ({ speakCount, cancelCount, lastSpeak }),
  }
}

function makeFakeClipEngine(id, events, opts = {}) {
  let installed = opts.installed !== false
  let synthCount = 0
  let prepareCount = 0
  let cancelCount = 0
  let disposeCount = 0
  let releasedCount = 0
  const voices = opts.voices || [
    { id: `${id}-v1`, label: `${id} Voice 1` },
    { id: `${id}-v2`, label: `${id} Voice 2` },
  ]

  return {
    id,
    label: id[0].toUpperCase() + id.slice(1),
    detail: id,
    kind: 'clip',
    isLocal: opts.isLocal !== false,
    isHeavy: opts.isHeavy !== false,
    enabled: true,
    listVoices: () => voices,
    probe: async () => ({
      supported: opts.supported !== false,
      installed,
      approxMb: opts.approxMb || 30,
      sizeBytes: installed ? 30_000_000 : 0,
    }),
    install: async () => {
      installed = true
      return { installed: true }
    },
    prepare: async (args) => {
      prepareCount += 1
      events.push(`prepare:${id}`)
      if (opts.onPrepare) return opts.onPrepare(args)
      return { backend: 'wasm' }
    },
    synthesize: async (args) => {
      synthCount += 1
      events.push(`synth:${id}:${args.text}`)
      if (opts.onSynthesize) return opts.onSynthesize(args)
      return {
        url: `blob:${id}-${synthCount}`,
        duration: 2.0,
        release: () => {
          releasedCount += 1
        },
      }
    },
    prefetchWindow: () => {
      events.push(`prefetch:${id}`)
    },
    getMetrics: () => null,
    cancel: () => {
      cancelCount += 1
      events.push(`cancel:${id}`)
    },
    dispose: () => {
      disposeCount += 1
      events.push(`dispose:${id}`)
    },
    removePack: async () => ({ deleted: true }),
    getStats: () => ({ synthCount, prepareCount, cancelCount, disposeCount, releasedCount }),
  }
}

const SAMPLE_QUEUE = [
  { chunkId: 0, blockId: 0, text: 'Chunk zero.' },
  { chunkId: 1, blockId: 0, text: 'Chunk one.' },
  { chunkId: 2, blockId: 1, text: 'Chunk two.' },
  { chunkId: 3, blockId: 1, text: 'Chunk three.' },
]

test('all 12 directed switches between 4 local engines preserve chunk position while playing and paused', async () => {
  const localIds = ['system', 'piper', 'kitten', 'kokoro']

  for (const mode of ['playing', 'paused']) {
    for (const from of localIds) {
      for (const to of localIds) {
        if (from === to) continue
        const events = []
        const audio = makeFakeAudio()
        const engines = [
          makeFakeNativeEngine(events),
          makeFakeClipEngine('piper', events),
          makeFakeClipEngine('kitten', events),
          makeFakeClipEngine('kokoro', events),
        ]
        const registry = createEngineRegistry({ engines })
        const controller = createSpeechController({
          registry,
          createAudio: () => audio,
        })

        await controller.initSession({
          preferredSource: from,
          queue: SAMPLE_QUEUE,
          lessonId: 'lesson-1',
          rate: 1.25,
        })

        controller.play(2)
        await new Promise((r) => setTimeout(r, 5))
        assert.equal(controller.getState().activeSource, from)
        assert.equal(controller.getState().chunkIndex, 2)

        if (mode === 'paused') {
          controller.pause()
          assert.equal(controller.getState().transport, 'paused')
        }

        const synthBefore = registry.get(to).kind === 'clip' ? registry.get(to).getStats().synthCount : 0
        const speakBefore = registry.get(to).kind === 'native' ? registry.get(to).getStats().speakCount : 0

        const result = await controller.selectSource(to)
        assert.equal(result.ok, true, `${mode}: ${from} -> ${to} failed`)

        const snap = controller.getState()
        assert.equal(snap.activeSource, to, `${mode}: ${from} -> ${to} activeSource`)
        assert.equal(snap.pendingSource, null, `${mode}: ${from} -> ${to} pendingSource`)
        assert.equal(snap.chunkIndex, 2, `${mode}: ${from} -> ${to} lost chunkIndex`)
        assert.equal(snap.rate, 1.25, `${mode}: ${from} -> ${to} lost rate`)

        if (mode === 'playing') {
          assert.equal(snap.transport, 'playing', `${mode}: ${from} -> ${to} not playing`)
          if (registry.get(to).kind === 'clip') {
            assert.equal(registry.get(to).getStats().synthCount, synthBefore + 1)
            assert.equal(audio.playbackRate, 1.25)
          } else {
            assert.equal(registry.get(to).getStats().speakCount, speakBefore + 1)
            assert.equal(registry.get(to).getStats().lastSpeak.text, 'Chunk two.')
          }
        } else {
          assert.equal(snap.transport, 'paused', `${mode}: ${from} -> ${to} did not stay paused`)
          if (registry.get(to).kind === 'clip') {
            assert.equal(registry.get(to).getStats().synthCount, synthBefore)
          } else {
            assert.equal(registry.get(to).getStats().speakCount, speakBefore)
          }
        }

        // Verify single heavy resident cap when switching between heavy neural engines
        if (from !== 'system' && to !== 'system') {
          assert.ok(registry.get(from).getStats().disposeCount >= 1, `${from} was not disposed before ${to}`)
        }

        controller.dispose()
      }
    }
  }
})

test('rapid Piper -> Kitten -> System switch fences out reverse-order completions', async () => {
  const events = []
  const dPiper = deferred()
  const dKitten = deferred()
  const audio = makeFakeAudio()

  const engines = [
    makeFakeNativeEngine(events),
    makeFakeClipEngine('piper', events, { onSynthesize: () => dPiper.promise }),
    makeFakeClipEngine('kitten', events, { onSynthesize: () => dKitten.promise }),
    makeFakeClipEngine('kokoro', events),
  ]
  const registry = createEngineRegistry({ engines })
  const controller = createSpeechController({ registry, createAudio: () => audio })

  await controller.initSession({ preferredSource: 'kokoro', queue: SAMPLE_QUEUE, lessonId: 'l1' })
  controller.play(1)
  await new Promise((r) => setTimeout(r, 5))

  const p1 = controller.selectSource('piper')
  const p2 = controller.selectSource('kitten')
  const p3 = controller.selectSource('system')

  await p3
  // Now resolve older pending promises in reverse order
  dKitten.resolve({ url: 'blob:stale-kitten', duration: 2, release: () => {} })
  dPiper.resolve({ url: 'blob:stale-piper', duration: 2, release: () => {} })
  await Promise.allSettled([p1, p2])

  const snap = controller.getState()
  assert.equal(snap.activeSource, 'system')
  assert.equal(snap.pendingSource, null)
  assert.equal(snap.chunkIndex, 1)
  assert.equal(snap.transport, 'playing')
  assert.equal(audio.paused, true)
  controller.dispose()
})

test('missing pack shows download prompt without pausing current audio; cancel preserves context', async () => {
  const events = []
  const audio = makeFakeAudio()
  const engines = [
    makeFakeNativeEngine(events),
    makeFakeClipEngine('piper', events, { installed: false }),
    makeFakeClipEngine('kokoro', events, { installed: true }),
  ]
  const registry = createEngineRegistry({ engines })
  const controller = createSpeechController({ registry, createAudio: () => audio })

  await controller.initSession({ preferredSource: 'kokoro', queue: SAMPLE_QUEUE, lessonId: 'l1' })
  controller.play(2)
  await new Promise((r) => setTimeout(r, 5))

  const res = await controller.selectSource('piper')
  assert.equal(res.needsInstall, true)
  assert.equal(controller.getState().activeSource, 'kokoro')
  assert.equal(controller.getState().transport, 'playing')
  assert.equal(audio.paused, false)
  assert.ok(controller.getState().downloadPrompt)

  controller.cancelDownloadPrompt()
  assert.equal(controller.getState().downloadPrompt, null)
  assert.equal(controller.getState().activeSource, 'kokoro')
  assert.equal(controller.getState().chunkIndex, 2)
  assert.equal(controller.getState().transport, 'playing')
  controller.dispose()
})

test('Listen falls back to installed voices and dismisses a download when reselecting the active source', async () => {
  const events = []
  const registry = createEngineRegistry({
    engines: [
      makeFakeNativeEngine(events),
      makeFakeClipEngine('kokoro', events, { installed: false }),
    ],
  })
  const controller = createSpeechController({ registry })

  await controller.initSession({ preferredSource: 'kokoro' })
  assert.equal(controller.getState().preferredSource, 'kokoro')
  assert.equal(controller.getState().activeSource, 'system')
  assert.equal(controller.getState().downloadPrompt, null)

  await controller.selectSource('kokoro')
  assert.equal(controller.getState().downloadPrompt?.sourceId, 'kokoro')
  await controller.selectSource('system')
  assert.equal(controller.getState().downloadPrompt, null)
  assert.equal(controller.getState().activeSource, 'system')
  controller.dispose()
})

test('a cancelled pack download cannot switch the source when it finishes', async () => {
  const events = []
  const download = deferred()
  const piper = makeFakeClipEngine('piper', events, { installed: false })
  const install = piper.install
  piper.install = async () => {
    await download.promise
    return install()
  }
  const registry = createEngineRegistry({ engines: [makeFakeNativeEngine(events), piper] })
  const controller = createSpeechController({ registry })

  await controller.initSession()
  await controller.selectSource('piper')
  const pending = controller.confirmDownloadAndSwitch()
  await controller.selectSource('system')
  download.resolve()

  assert.equal((await pending).reason, 'cancelled')
  assert.equal(controller.getState().activeSource, 'system')
  assert.equal(controller.getState().downloadPrompt, null)
  assert.equal(controller.getState().downloading, false)
  controller.dispose()
})

test('prepare failure shows actionable recovery error and preserves old preference and position', async () => {
  const events = []
  const persisted = []
  const audio = makeFakeAudio()
  const engines = [
    makeFakeNativeEngine(events),
    makeFakeClipEngine('piper', events, {
      onPrepare: async () => {
        throw new Error('corrupt model header')
      },
    }),
    makeFakeClipEngine('kokoro', events),
  ]
  const registry = createEngineRegistry({ engines })
  const controller = createSpeechController({
    registry,
    createAudio: () => audio,
    onPrefPersist: (k, v) => persisted.push([k, v]),
  })

  await controller.initSession({ preferredSource: 'kokoro', queue: SAMPLE_QUEUE, lessonId: 'l1' })
  controller.play(2)
  await new Promise((r) => setTimeout(r, 5))

  const res = await controller.selectSource('piper', { makeDefault: true })
  assert.equal(res.ok, false)
  const snap = controller.getState()
  assert.equal(snap.activeSource, 'kokoro')
  assert.equal(snap.preferredSource, 'kokoro')
  assert.equal(snap.chunkIndex, 2)
  assert.match(snap.error?.message || '', /Piper couldn't start/i)
  assert.equal(persisted.length, 0)
  controller.dispose()
})

test('rate changes reuse prepared clip audio, voice change while paused stays silent, and sleep timer stops once', async () => {
  const events = []
  const audio = makeFakeAudio()
  let timerCb = null
  const engines = [
    makeFakeClipEngine('kokoro', events),
    makeFakeNativeEngine(events),
  ]
  const registry = createEngineRegistry({ engines })
  const controller = createSpeechController({
    registry,
    createAudio: () => audio,
    now: () => 1000,
    setTimer: (fn) => {
      timerCb = fn
      return 1
    },
    clearTimer: () => {
      timerCb = null
    },
  })

  await controller.initSession({ preferredSource: 'kokoro', queue: SAMPLE_QUEUE, lessonId: 'l1' })
  controller.play(1)
  await new Promise((r) => setTimeout(r, 5))
  const synthBeforeRate = registry.get('kokoro').getStats().synthCount

  controller.setRate(1.5)
  assert.equal(audio.playbackRate, 1.5)
  assert.equal(registry.get('kokoro').getStats().synthCount, synthBeforeRate)

  controller.pause()
  controller.setVoice('kokoro', 'kokoro-v2')
  assert.equal(controller.getState().transport, 'paused')
  assert.equal(registry.get('kokoro').getStats().synthCount, synthBeforeRate)

  controller.play(1)
  await new Promise((r) => setTimeout(r, 5))
  controller.setSleepTimer(5000)
  assert.ok(typeof timerCb === 'function')
  timerCb()
  assert.equal(controller.getState().transport, 'paused')
  assert.equal(controller.getState().sleepDeadline, null)
  assert.equal(controller.getState().message, 'Sleep timer ended.')
  controller.dispose()
})

test('resolveAutoLocalSource NEVER selects cloud Gemini engine', () => {
  assert.equal(
    resolveAutoLocalSource({
      gemini: { supported: true, installed: true },
      kokoro: { supported: true, installed: false },
      piper: { supported: true, installed: false },
      kitten: { supported: true, installed: false },
      system: { supported: true, installed: false },
    }),
    null
  )

  assert.equal(
    resolveAutoLocalSource(
      {
        gemini: { supported: true, installed: true },
        kokoro: { supported: true, installed: true },
        piper: { supported: true, installed: true },
        system: { supported: true, installed: true },
      },
      { lastStableLocalId: 'piper' }
    ),
    'piper'
  )

  assert.equal(
    resolveAutoLocalSource({
      gemini: { supported: true, installed: true },
      kokoro: { supported: true, installed: true },
      system: { supported: true, installed: true },
    }),
    'kokoro'
  )
})

test('skipping a paused equation moves to the following paragraph silently', async () => {
  const events = []
  const audio = makeFakeAudio()
  const registry = createEngineRegistry({ engines: [makeFakeClipEngine('kokoro', events)] })
  const controller = createSpeechController({ registry, createAudio: () => audio })
  const queue = SAMPLE_QUEUE.map(c => ({ ...c, element: {} }))
  await controller.initSession({ preferredSource: 'kokoro', queue, lessonId: 'math' })
  controller.play(1)
  await new Promise(resolve => setTimeout(resolve, 10))
  controller.pause()
  const count = audio.playCount
  controller.replaceNarration([queue[0], queue[2], queue[3]])
  const state = controller.getState()
  assert.equal(state.transport, 'paused')
  assert.equal(state.queue[state.chunkIndex].element, queue[2].element)
  assert.equal(audio.playCount, count)
  controller.dispose()
})

test('word boundary offsets from a stale utterance cannot move the pen', async () => {
  const native = makeFakeNativeEngine([])
  const registry = createEngineRegistry({ engines: [native] })
  const controller = createSpeechController({registry})
  await controller.initSession({preferredSource: 'system', queue: SAMPLE_QUEUE, lessonId: 'ink'})
  controller.play(0)
  const first = native.getStats().lastSpeak
  first.onBoundary(6)
  assert.equal(controller.narrationClock().wordOffset, 6)
  controller.play(1)
  first.onBoundary(8)
  assert.equal(controller.narrationClock().wordOffset, null)
  controller.stop()
  assert.equal(controller.narrationClock(), null)
  controller.dispose()
})

test('clip clock follows audio position and advances after pause and resume', async () => {
  const audio = makeFakeAudio()
  const registry = createEngineRegistry({ engines: [makeFakeClipEngine('kokoro', [])] })
  const controller = createSpeechController({registry, createAudio: () => audio})
  await controller.initSession({preferredSource: 'kokoro', queue: SAMPLE_QUEUE, lessonId: 'ink'})
  controller.play(0)
  await new Promise(r => setTimeout(r, 10))
  audio.duration = 10
  audio.currentTime = 4
  assert.equal(controller.narrationClock().fraction, 0.4)
  controller.pause()
  assert.equal(controller.narrationClock(), null)
  controller.togglePlayPause()
  await new Promise(r => setTimeout(r, 10))
  audio.onended()
  assert.equal(controller.getState().chunkIndex, 1)
  controller.dispose()
})
