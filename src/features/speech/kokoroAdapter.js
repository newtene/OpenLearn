import {
  getModelCacheInfo,
  markModelCached,
} from '@/features/speech/modelCache.js'
import {
  PRIORITY_BACKGROUND,
  PRIORITY_FOREGROUND,
  createAbortError,
  createGenerationQueue,
  isAbortError,
} from '@/features/speech/generationQueue.js'
import {
  defaultAudioCache,
  makeClipKey,
} from '@/features/speech/audioCache.js'
import { createPerfMetrics } from '@/features/speech/speechTiming.js'

export const DEFAULT_KOKORO_VOICE = 'af_heart'

export const KOKORO_VOICES = [
  { id: 'af_heart', label: 'Heart', accent: 'US English', gender: 'Female' },
  { id: 'af_bella', label: 'Bella', accent: 'US English', gender: 'Female' },
  { id: 'af_nova', label: 'Nova', accent: 'US English', gender: 'Female' },
  { id: 'af_sarah', label: 'Sarah', accent: 'US English', gender: 'Female' },
  { id: 'am_adam', label: 'Adam', accent: 'US English', gender: 'Male' },
  { id: 'am_michael', label: 'Michael', accent: 'US English', gender: 'Male' },
  { id: 'bf_emma', label: 'Emma', accent: 'UK English', gender: 'Female' },
  { id: 'bm_george', label: 'George', accent: 'UK English', gender: 'Male' },
]

const MAX_MEMORY_URLS = 16

export function isKokoroSupported() {
  return (
    typeof window !== 'undefined' &&
    typeof Worker === 'function' &&
    typeof WebAssembly === 'object' &&
    typeof Blob === 'function'
  )
}

/**
 * Singleton Web Worker manager + priority cancellable queue + IndexedDB cache
 * + adaptive lookahead for Kokoro-82M.
 *
 * Design:
 * - Never initializes until the user explicitly requests Download & Listen.
 * - Foreground requests (current sentence) always execute before background prefetches.
 * - Synthesizes at speed 1 so playback speed changes use native <audio>.playbackRate.
 * - Persists generated audio in IndexedDB (50 MB LRU) and retains a small in-memory LRU
 *   so replay and previous-sentence navigation are instantaneous.
 */
export function createKokoroAdapter({
  audioCache = defaultAudioCache,
  workerFactory = null,
  maxMemoryUrls = MAX_MEMORY_URLS,
} = {}) {
  let worker = null
  let ready = false
  let loadingPromise = null
  let nextRequestId = 1
  let backendInfo = {
    backend: null,
    dtype: null,
    numThreads: 1,
    crossOriginIsolated: false,
    fallbackReason: '',
  }

  const pending = new Map() // requestId -> { resolve, reject }
  const progressListeners = new Set()
  const perf = createPerfMetrics()

  // Bounded in-memory LRU of object URLs (Map preserves insertion order; delete+set refreshes recency)
  const memoryCache = new Map() // clipKey -> { url, duration, blobSize }

  function emitProgress(payload) {
    for (const fn of progressListeners) {
      try {
        fn(payload)
      } catch {
        // isolate listener error
      }
    }
  }

  function ensureWorker() {
    if (worker) return worker
    worker = workerFactory
      ? workerFactory()
      : new Worker(new URL('./kokoro.worker.js', import.meta.url), {
          type: 'module',
        })
    worker.addEventListener('message', (event) => {
      const msg = event.data || {}
      if (msg.type === 'progress') {
        emitProgress(msg)
        return
      }
      const entry = pending.get(msg.requestId)
      if (!entry) return
      pending.delete(msg.requestId)
      if (msg.type === 'cancelled') {
        entry.reject(createAbortError('Worker request cancelled'))
      } else if (msg.type === 'error') {
        entry.reject(new Error(msg.message || 'Kokoro worker error'))
      } else {
        entry.resolve(msg)
      }
    })
    worker.addEventListener('error', (err) => {
      for (const entry of pending.values()) {
        entry.reject(new Error(err?.message || 'Voice worker crashed'))
      }
      pending.clear()
      ready = false
      loadingPromise = null
    })
    return worker
  }

  function send(payload) {
    const w = ensureWorker()
    const requestId = nextRequestId++
    const promise = new Promise((resolve, reject) => {
      pending.set(requestId, { resolve, reject })
      w.postMessage({ ...payload, requestId })
    })
    return { requestId, promise }
  }

  function cancelWorkerRequest(requestId) {
    if (!worker || requestId == null) return
    try {
      worker.postMessage({ type: 'cancel', cancelRequestId: requestId })
    } catch {
      // ignore if worker already terminated
    }
  }

  function touchMemoryCache(key, entry) {
    if (memoryCache.has(key)) memoryCache.delete(key)
    memoryCache.set(key, entry)
    while (memoryCache.size > maxMemoryUrls) {
      const oldestKey = memoryCache.keys().next().value
      const oldest = memoryCache.get(oldestKey)
      memoryCache.delete(oldestKey)
      if (oldest?.url) {
        try {
          URL.revokeObjectURL(oldest.url)
        } catch {
          // ignore
        }
      }
    }
  }

  function storeBlobInMemory(key, blob, duration = 0) {
    const existing = memoryCache.get(key)
    if (existing?.url) {
      touchMemoryCache(key, existing)
      return existing
    }
    const url = URL.createObjectURL(blob)
    const item = { url, duration: Number(duration) || 0, blobSize: blob?.size || 0 }
    touchMemoryCache(key, item)
    return item
  }

  const queue = createGenerationQueue({
    execute: async (payload, ctx) => {
      if (ctx.isCancelled()) throw createAbortError()

      const { requestId, promise } = send({
        type: 'generate',
        text: payload.text,
        voice: payload.voice,
      })
      ctx.registerHandle(requestId)

      const res = await promise
      if (ctx.isCancelled()) throw createAbortError()

      const duration = Number(res.duration) || 0
      const genTimeMs = Number(res.genTimeMs) || 0
      const priorityLabel = ctx.priority === PRIORITY_FOREGROUND ? 'foreground' : 'background'

      perf.recordSynthesis({
        textChars: payload.text.length,
        genTimeMs,
        audioDurationSec: duration,
        priority: priorityLabel,
      })

      // Persist to IndexedDB asynchronously (never blocks playback)
      audioCache
        ?.set(ctx.key, {
          blob: res.blob,
          duration,
          voice: payload.voice,
          backend: res.backend || backendInfo.backend || '',
        })
        .catch(() => {})

      const item = storeBlobInMemory(ctx.key, res.blob, duration)
      return {
        ...item,
        cacheHit: false,
        genTimeMs,
        backend: res.backend || backendInfo.backend || 'wasm',
      }
    },
    onCancelRunning: (requestId) => {
      perf.recordCancel()
      cancelWorkerRequest(requestId)
    },
  })

  function keyFor(chunk, voice = DEFAULT_KOKORO_VOICE) {
    return makeClipKey(chunk?.text || '', voice)
  }

  function getMemoryEntry(key) {
    const existing = memoryCache.get(key)
    if (!existing?.url) return null
    touchMemoryCache(key, existing)
    return existing
  }

  return {
    isSupported: workerFactory ? true : isKokoroSupported(),
    isReady() {
      return ready
    },
    getBackendInfo() {
      return { ...backendInfo }
    },
    getMetrics() {
      return perf.getSnapshot()
    },
    getRecommendedLookahead() {
      return perf.getSnapshot().lookahead
    },
    onProgress(listener) {
      progressListeners.add(listener)
      return () => progressListeners.delete(listener)
    },
    async load(onProgress, options = {}) {
      if (ready) return backendInfo
      if (!workerFactory && !isKokoroSupported()) {
        throw new Error('Neural TTS requires WebAssembly and Web Workers in this browser.')
      }
      const unsub = typeof onProgress === 'function' ? this.onProgress(onProgress) : null
      try {
        if (!loadingPromise) {
          loadingPromise = (async () => {
            const preferredDevice = options.preferredDevice || 'auto'
            let preferCachedQ8 = Boolean(options.preferCachedQ8)
            if (preferredDevice === 'auto' && !options.preferCachedQ8) {
              try {
                const info = await getModelCacheInfo()
                // If Q8 is already downloaded and FP32 is not, avoid surprising the user with a 326 MB download.
                if (info.hasQ8 && !info.hasFp32) {
                  preferCachedQ8 = true
                }
              } catch {
                // ignore cache inspection failures
              }
            }

            const { promise } = send({
              type: 'load',
              preferredDevice,
              preferCachedQ8,
            })
            const res = await promise
            ready = true
            backendInfo = {
              backend: res.backend || 'wasm',
              dtype: res.dtype || 'q8',
              numThreads: Number(res.numThreads) || 1,
              crossOriginIsolated: Boolean(res.crossOriginIsolated),
              fallbackReason: res.fallbackReason || '',
            }
            perf.setBackendInfo(backendInfo)
            markModelCached(true)
            return backendInfo
          })().catch((err) => {
            loadingPromise = null
            throw err
          })
        }
        return await loadingPromise
      } finally {
        unsub?.()
      }
    },
    /**
     * Fetches audio for a chunk:
     * 1. In-memory LRU URL cache
     * 2. Persistent IndexedDB cache
     * 3. Prioritized worker synthesis queue
     */
    async getSentenceAudio(
      chunk,
      voice = DEFAULT_KOKORO_VOICE,
      options = {}
    ) {
      // Backwards-compatible: ignore numeric speed argument if passed by legacy callers
      const opts = typeof options === 'object' && options !== null ? options : {}
      const priority =
        opts.priority === 'background' ? PRIORITY_BACKGROUND : PRIORITY_FOREGROUND

      const key = keyFor(chunk, voice)
      const mem = getMemoryEntry(key)
      if (mem) {
        perf.recordCacheHit()
        return { ...mem, cacheHit: true, cacheSource: 'memory' }
      }

      if (audioCache) {
        const persisted = await audioCache.get(key)
        if (persisted?.blob) {
          perf.recordCacheHit()
          const item = storeBlobInMemory(key, persisted.blob, persisted.duration)
          return { ...item, cacheHit: true, cacheSource: 'indexeddb' }
        }
      }

      const { promise } = queue.enqueue({
        key,
        priority,
        payload: {
          text: String(chunk?.text || '').trim(),
          voice,
        },
      })

      return promise
    },
    recordFirstAudio(ms) {
      perf.recordFirstAudio(ms)
    },
    /**
     * Prefetches upcoming sentences at background priority using adaptive lookahead.
     * Cancels stale background jobs outside the new window without discarding completed cache entries.
     */
    prefetchWindow(
      items,
      currentIndex,
      voice = DEFAULT_KOKORO_VOICE,
      lookaheadOverride = null
    ) {
      if (!Array.isArray(items) || items.length === 0) return
      const lookahead =
        Number.isFinite(lookaheadOverride) && lookaheadOverride > 0
          ? Math.round(lookaheadOverride)
          : perf.getSnapshot().lookahead

      const keepKeys = new Set()
      const maxIdx = Math.min(items.length - 1, currentIndex + lookahead)
      for (let i = currentIndex; i <= maxIdx; i += 1) {
        keepKeys.add(keyFor(items[i], voice))
      }

      // Cancel any queued/running background work outside the current window
      queue.cancelWhere(
        (job) => job.priority >= PRIORITY_BACKGROUND && !keepKeys.has(job.key)
      )

      for (let i = currentIndex + 1; i <= maxIdx; i += 1) {
        const chunk = items[i]
        const key = keyFor(chunk, voice)
        if (memoryCache.has(key)) continue
        this.getSentenceAudio(chunk, voice, { priority: 'background' }).catch((err) => {
          if (!isAbortError(err)) {
            // Foreground playback handles errors and retries
          }
        })
      }
    },
    cancelPending() {
      queue.cancelAll()
    },
    cancelBackground() {
      queue.cancelBackground()
    },
    // Retained as a safe no-op for compatibility; LRU + IndexedDB now handle eviction automatically.
    releaseSentence() {},
    releaseAll() {
      queue.cancelAll()
      for (const entry of memoryCache.values()) {
        if (entry?.url) {
          try {
            URL.revokeObjectURL(entry.url)
          } catch {
            // ignore
          }
        }
      }
      memoryCache.clear()
    },
    async clearAudioCache() {
      for (const entry of memoryCache.values()) {
        if (entry?.url) {
          try {
            URL.revokeObjectURL(entry.url)
          } catch {
            // ignore
          }
        }
      }
      memoryCache.clear()
      if (audioCache) {
        await audioCache.clear()
      }
    },
    async getAudioCacheStats() {
      if (!audioCache) return { supported: false, count: 0, sizeBytes: 0, maxBytes: 0 }
      return audioCache.getStats()
    },
    dispose() {
      this.releaseAll()
      if (worker) {
        worker.terminate()
        worker = null
      }
      for (const entry of pending.values()) {
        entry.reject(new Error('Voice worker disposed'))
      }
      pending.clear()
      ready = false
      loadingPromise = null
      backendInfo = {
        backend: null,
        dtype: null,
        numThreads: 1,
        crossOriginIsolated: false,
        fallbackReason: '',
      }
    },
  }
}

export const defaultKokoroAdapter = createKokoroAdapter()
