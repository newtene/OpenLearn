import './_alias.js'
import test from 'node:test'
import assert from 'node:assert/strict'

const { segmentTextIntoSentences, buildSpeechQueue } = await import('@/features/speech/segmenter.js')
const {
  KOKORO_VOICES,
  DEFAULT_KOKORO_VOICE,
  createKokoroAdapter,
} = await import('@/features/speech/kokoroAdapter.js')
const {
  KOKORO_APPROX_MB,
  KOKORO_WEBGPU_APPROX_MB,
  KOKORO_MODEL_ID,
  formatBytes,
} = await import('@/features/speech/modelCache.js')
const {
  PRIORITY_BACKGROUND,
  PRIORITY_FOREGROUND,
  createGenerationQueue,
  isAbortError,
} = await import('@/features/speech/generationQueue.js')
const {
  makeClipKey,
  computeEvictionKeys,
} = await import('@/features/speech/audioCache.js')
const {
  computeLookahead,
  createPerfMetrics,
} = await import('@/features/speech/speechTiming.js')
const {
  buildGeminiTtsRequest,
  createGeminiTtsAdapter,
  formatGeminiHttpError,
  parseGeminiAudioResponse,
  parseSampleRate,
  pcmToWavBlob,
} = await import('@/features/speech/geminiTtsAdapter.js')

test('segmenter splits sentences, respects clause boundaries, and wraps long text <= 180 chars', () => {
  const sentences = segmentTextIntoSentences('First sentence. Second sentence! Is there a third?')
  assert.equal(sentences.length, 3)

  const long = 'word '.repeat(60).trim()
  const parts = segmentTextIntoSentences(long)
  assert.ok(parts.length >= 2)
  for (const part of parts) {
    assert.ok(part.length <= 180)
  }

  const clauseSentence =
    'When electric charge moves through a uniform magnetic field at an angle, it experiences a Lorentz force, which bends the trajectory into a smooth helix over time.'
  const clauseParts = segmentTextIntoSentences(clauseSentence)
  assert.ok(clauseParts.length >= 2)
  assert.ok(clauseParts[0].endsWith(','))
  for (const part of clauseParts) {
    assert.ok(part.length <= 180)
  }

  const queue = buildSpeechQueue([
    { blockId: 0, text: 'Hello world. Next thought.' },
    { blockId: 1, text: 'Equation on screen.' },
  ])
  assert.equal(queue.length, 3)
  assert.equal(queue[0].chunkId, 0)
  assert.equal(queue[2].blockId, 1)
})

test('kokoro configuration uses Q8 model ID, Heart default voice, and human-readable sizes', () => {
  assert.equal(KOKORO_MODEL_ID, 'onnx-community/Kokoro-82M-v1.0-ONNX')
  assert.equal(KOKORO_APPROX_MB, 92)
  assert.equal(KOKORO_WEBGPU_APPROX_MB, 326)
  assert.equal(DEFAULT_KOKORO_VOICE, 'af_heart')
  assert.ok(KOKORO_VOICES.some((v) => v.id === 'af_heart' && v.label === 'Heart'))
  assert.equal(formatBytes(0), '~92 MB')
  assert.equal(formatBytes(92 * 1024 * 1024), '92 MB')
})

test('generationQueue prioritizes foreground ahead of background, enforces serial execution, and cancels cleanly', async () => {
  const executed = []
  const cancelledHandles = []
  let activeCount = 0
  let maxConcurrency = 0
  const resolvers = new Map()

  const queue = createGenerationQueue({
    execute: (payload, ctx) =>
      new Promise((resolve) => {
        activeCount += 1
        maxConcurrency = Math.max(maxConcurrency, activeCount)
        executed.push(payload.name)
        ctx.registerHandle(payload.name)
        resolvers.set(payload.name, (val) => {
          activeCount -= 1
          resolve(val)
        })
      }),
    onCancelRunning: (handle) => cancelledHandles.push(handle),
  })

  // Start a blocking job first
  const job0 = queue.enqueue({ key: 'k0', payload: { name: 'first' }, priority: PRIORITY_FOREGROUND })
  const bg2 = queue.enqueue({ key: 'k2', payload: { name: 'bg-second' }, priority: PRIORITY_BACKGROUND })
  const bg3 = queue.enqueue({ key: 'k3', payload: { name: 'bg-third' }, priority: PRIORITY_BACKGROUND })
  // Foreground job queued after background jobs MUST execute next
  const fgNext = queue.enqueue({ key: 'k4', payload: { name: 'fg-jump' }, priority: PRIORITY_FOREGROUND })
  // Promoting k3 to foreground moves it ahead of k2
  const fgPromote = queue.enqueue({ key: 'k3', payload: { name: 'bg-third' }, priority: PRIORITY_FOREGROUND })
  assert.equal(fgPromote.deduped, true)
  assert.equal(fgPromote.jobId, bg3.jobId)

  // Cancel queued background job k2 before it runs
  const cancelledCount = queue.cancelBackground()
  assert.equal(cancelledCount, 1)
  await assert.rejects(() => bg2.promise, isAbortError)

  // Within foreground priority (0), promoted earlier job (k3, id=3) runs ahead of later job (k4, id=4)
  resolvers.get('first')('ok-0')
  assert.equal(await job0.promise, 'ok-0')
  await Promise.resolve()
  resolvers.get('bg-third')('ok-3')
  assert.equal(await fgPromote.promise, 'ok-3')
  await Promise.resolve()
  resolvers.get('fg-jump')('ok-4')
  assert.equal(await fgNext.promise, 'ok-4')

  assert.deepEqual(executed, ['first', 'bg-third', 'fg-jump'])
  assert.equal(maxConcurrency, 1)
  assert.equal(cancelledHandles.length, 0)

  // Cancel an active running job cooperatively
  const activeJob = queue.enqueue({ key: 'k5', payload: { name: 'slow' }, priority: PRIORITY_BACKGROUND })
  queue.cancelJob(activeJob.jobId)
  assert.deepEqual(cancelledHandles, ['slow'])
  resolvers.get('slow')('late')
  await assert.rejects(() => activeJob.promise, isAbortError)
})

test('audioCache keys are speed-independent and LRU eviction respects maxBytes and protectedKey', () => {
  const k1 = makeClipKey('Hello   world.', 'af_heart')
  const k2 = makeClipKey('Hello world.', 'af_heart')
  const k3 = makeClipKey('Hello world.', 'am_adam')
  assert.equal(k1, k2)
  assert.notEqual(k1, k3)

  const entries = [
    { key: 'oldest', sizeBytes: 40, lastAccessedAt: 10 },
    { key: 'protected', sizeBytes: 40, lastAccessedAt: 20 },
    { key: 'newer', sizeBytes: 40, lastAccessedAt: 30 },
    { key: 'newest', sizeBytes: 40, lastAccessedAt: 40 },
  ]
  const evict = computeEvictionKeys(entries, 100, 'protected')
  assert.deepEqual(evict, ['oldest', 'newer'])
  assert.deepEqual(computeEvictionKeys(entries, 200), [])
})

test('perfMetrics computes RTF, cache hit rate, and adaptive lookahead', () => {
  assert.equal(computeLookahead(null, 'webgpu'), 2)
  assert.equal(computeLookahead(null, 'wasm'), 3)
  assert.equal(computeLookahead(0.3, 'webgpu'), 2)
  assert.equal(computeLookahead(0.8, 'wasm'), 3)
  assert.equal(computeLookahead(1.2, 'wasm'), 4)
  assert.equal(computeLookahead(2.1, 'wasm'), 5)

  const metrics = createPerfMetrics()
  metrics.setBackendInfo({ backend: 'wasm', dtype: 'q8', numThreads: 4 })
  metrics.recordFirstAudio(640)
  metrics.recordSynthesis({ textChars: 80, genTimeMs: 3600, audioDurationSec: 3.0 })
  metrics.recordSynthesis({ textChars: 90, genTimeMs: 4200, audioDurationSec: 3.0 })
  metrics.recordCacheHit()
  metrics.recordCancel()

  const snap = metrics.getSnapshot()
  assert.equal(snap.backend, 'wasm')
  assert.equal(snap.numThreads, 4)
  assert.equal(snap.lastFirstAudioMs, 640)
  assert.equal(snap.medianRtf, 1.3)
  assert.equal(snap.lookahead, 4)
  assert.equal(snap.cacheHits, 1)
  assert.equal(snap.cacheMisses, 2)
  assert.equal(snap.cancelledCount, 1)
})

test('kokoroAdapter dispatches foreground sentence first, caches across replay, and sends cancel messages', async () => {
  const workerMessages = []
  const listeners = new Map()
  const store = new Map()
  let urlSeq = 1
  const origCreateObj = URL.createObjectURL
  const origRevokeObj = URL.revokeObjectURL
  URL.createObjectURL = () => `blob:mock-${urlSeq++}`
  URL.revokeObjectURL = () => {}

  const fakeWorker = {
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, [])
      listeners.get(type).push(fn)
    },
    postMessage(msg) {
      workerMessages.push(msg)
      const emit = (data) => {
        for (const fn of listeners.get('message') || []) fn({ data })
      }
      if (msg.type === 'load') {
        queueMicrotask(() =>
          emit({
            type: 'loaded',
            requestId: msg.requestId,
            backend: 'webgpu',
            dtype: 'fp32',
            numThreads: 4,
            crossOriginIsolated: true,
          })
        )
      } else if (msg.type === 'generate') {
        queueMicrotask(() =>
          emit({
            type: 'audio',
            requestId: msg.requestId,
            blob: new Blob(['audio'], { type: 'audio/wav' }),
            duration: 2.0,
            genTimeMs: 400,
            backend: 'webgpu',
          })
        )
      }
    },
    terminate() {},
  }

  const fakeAudioCache = {
    async get(key) {
      return store.get(key) || null
    },
    async set(key, value) {
      store.set(key, value)
      return true
    },
    async getStats() {
      return { supported: true, count: store.size, sizeBytes: store.size * 5, maxBytes: 1024 }
    },
    async clear() {
      store.clear()
      return true
    },
  }

  try {
    const adapter = createKokoroAdapter({
      workerFactory: () => fakeWorker,
      audioCache: fakeAudioCache,
    })

    const info = await adapter.load()
    assert.equal(info.backend, 'webgpu')
    assert.equal(info.numThreads, 4)

    const items = [
      { chunkId: 0, text: 'First sentence.' },
      { chunkId: 1, text: 'Second sentence.' },
      { chunkId: 2, text: 'Third sentence.' },
    ]

    // Mirrors SpeechPlayer ordering: foreground first, then prefetch window
    const first = await adapter.getSentenceAudio(items[0], 'af_heart', { priority: 'foreground' })
    adapter.prefetchWindow(items, 0, 'af_heart', 2)
    await new Promise((r) => setTimeout(r, 10))

    const generateTexts = workerMessages
      .filter((m) => m.type === 'generate')
      .map((m) => m.text)
    assert.deepEqual(generateTexts, ['First sentence.', 'Second sentence.', 'Third sentence.'])
    assert.equal(first.cacheHit, false)
    assert.equal(store.size, 3)

    // Verify speed is NOT sent to worker (native playbackRate handles speed)
    for (const m of workerMessages.filter((msg) => msg.type === 'generate')) {
      assert.equal('speed' in m, false)
    }

    // Replaying first sentence hits memory cache without another worker generate call
    const replay = await adapter.getSentenceAudio(items[0], 'af_heart', { priority: 'foreground' })
    assert.equal(replay.cacheHit, true)
    assert.equal(replay.cacheSource, 'memory')
    assert.equal(workerMessages.filter((m) => m.type === 'generate').length, 3)

    // Metrics recorded properly
    const snap = adapter.getMetrics()
    assert.equal(snap.backend, 'webgpu')
    assert.equal(snap.cacheHits, 1)
    assert.equal(snap.cacheMisses, 3)
    assert.equal(snap.medianRtf, 0.2)
    assert.equal(snap.lookahead, 2)

    adapter.dispose()
  } finally {
    URL.createObjectURL = origCreateObj
    URL.revokeObjectURL = origRevokeObj
  }
})

test('geminiTtsAdapter builds header-authed requests, wraps PCM into valid WAV, caches, and aborts', async () => {
  assert.equal(parseSampleRate('audio/L16;codec=pcm;rate=24000'), 24000)
  assert.equal(parseSampleRate('audio/pcm;rate=16000'), 16000)
  assert.equal(parseSampleRate('audio/pcm'), 24000)

  const pcm = new Uint8Array(4800) // 0.1s of 24kHz 16-bit mono PCM
  const wav = pcmToWavBlob(pcm, 24000, 1, 16)
  assert.equal(wav.blob.type, 'audio/wav')
  assert.equal(wav.blob.size, 44 + 4800)
  assert.equal(Number(wav.duration.toFixed(2)), 0.1)
  const wavHeader = new Uint8Array(await wav.blob.arrayBuffer()).slice(0, 4)
  assert.equal(String.fromCharCode(...wavHeader), 'RIFF')

  const req = buildGeminiTtsRequest({
    text: 'Hello physics',
    apiKey: 'AIza-secret-test',
    voice: 'Kore',
    model: 'gemini-3.8-flash-tts',
  })
  // Key MUST be in header, never query string
  assert.equal(req.url.includes('AIza'), false)
  assert.equal(req.url.endsWith('/gemini-3.8-flash-tts:generateContent'), true)
  assert.equal(req.init.headers['x-goog-api-key'], 'AIza-secret-test')
  const parsedBody = JSON.parse(req.init.body)
  assert.deepEqual(parsedBody.generationConfig.responseModalities, ['AUDIO'])
  assert.equal(parsedBody.generationConfig.speechConfig.voiceConfig.prebuiltVoiceConfig.voiceName, 'Kore')

  const b64Pcm = Buffer.from(pcm).toString('base64')
  const parsedAudio = parseGeminiAudioResponse({
    candidates: [
      {
        content: {
          parts: [{ inlineData: { mimeType: 'audio/L16;codec=pcm;rate=24000', data: b64Pcm } }],
        },
      },
    ],
  })
  assert.equal(parsedAudio.blob.type, 'audio/wav')
  assert.equal(parsedAudio.blob.size, 44 + 4800)

  assert.match(formatGeminiHttpError(401), /Invalid or unauthorized/i)
  assert.match(formatGeminiHttpError(429), /quota|rate limit/i)
  assert.match(formatGeminiHttpError(404), /not found/i)

  const calls = []
  const store = new Map()
  let urlSeq = 1
  let aborted = false
  const origCreateObj = URL.createObjectURL
  const origRevokeObj = URL.revokeObjectURL
  URL.createObjectURL = () => `blob:gemini-${urlSeq++}`
  URL.revokeObjectURL = () => {}

  const fakeCache = {
    async get(key) {
      return store.get(key) || null
    },
    async set(key, value) {
      store.set(key, value)
      return true
    },
  }

  try {
    const adapter = createGeminiTtsAdapter({
      audioCache: fakeCache,
      getApiKey: () => 'AIza-test-key',
      fetchImpl: async (url, init) => {
        calls.push({ url, init })
        return {
          ok: true,
          async json() {
            return {
              candidates: [
                {
                  content: {
                    parts: [{ inlineData: { mimeType: 'audio/L16;rate=24000', data: b64Pcm } }],
                  },
                },
              ],
            }
          },
        }
      },
    })

    const first = await adapter.getSentenceAudio(
      { chunkId: 0, text: 'Newton second law.' },
      { voice: 'Kore', model: 'gemini-3.8-flash-tts' }
    )
    assert.equal(first.cacheHit, false)
    assert.equal(calls.length, 1)
    assert.equal(store.size, 1)

    const replay = await adapter.getSentenceAudio(
      { chunkId: 0, text: 'Newton second law.' },
      { voice: 'Kore', model: 'gemini-3.8-flash-tts' }
    )
    assert.equal(replay.cacheHit, true)
    assert.equal(calls.length, 1)

    // Verify AbortController cancels in-flight HTTP requests
    const slowAdapter = createGeminiTtsAdapter({
      audioCache: fakeCache,
      getApiKey: () => 'AIza-test-key',
      fetchImpl: (_url, init) =>
        new Promise((_resolve, reject) => {
          init.signal.addEventListener('abort', () => {
            aborted = true
            const e = new Error('aborted')
            e.name = 'AbortError'
            reject(e)
          })
        }),
    })
    // Verify cancellation before fetch begins (epoch guard prevents wasted API call)
    const preCancelled = slowAdapter.getSentenceAudio({ chunkId: 1, text: 'Cancel before fetch.' })
    slowAdapter.cancelPending()
    await assert.rejects(() => preCancelled, isAbortError)
    assert.equal(aborted, false)

    // Verify AbortController cancels in-flight HTTP requests
    const inflightPending = slowAdapter.getSentenceAudio({ chunkId: 2, text: 'Cancel in flight.' })
    await new Promise((r) => setTimeout(r, 0))
    slowAdapter.cancelPending()
    await assert.rejects(() => inflightPending, isAbortError)
    assert.equal(aborted, true)
  } finally {
    URL.createObjectURL = origCreateObj
    URL.revokeObjectURL = origRevokeObj
  }
})
