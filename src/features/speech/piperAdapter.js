import { defaultAudioCache, makeClipKey } from '@/features/speech/audioCache.js'
import { createAbortError } from '@/features/speech/generationQueue.js'
import { defaultPackStore } from '@/features/speech/packStore.js'
import {
  DEFAULT_PIPER_VOICE,
  PIPER_REVISION,
  PIPER_VOICES,
  getPiperPackManifest,
  getPiperVoice,
} from '@/features/speech/packs/piper.js'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'

/**
 * Piper TTS adapter implementing the shared engine registry contract.
 * Behind FEATURE_FLAGS.speechPiper until physical-device benchmarks and
 * shared-runtime phonemizer integration pass.
 */
export function createPiperAdapter({
  packStore = defaultPackStore,
  audioCache = defaultAudioCache,
  workerFactory = null,
  enabled = FEATURE_FLAGS.speechPiper,
} = {}) {
  let worker = null
  let nextRequestId = 1
  const pending = new Map()
  const activeUrls = new Map()

  function ensureWorker() {
    if (worker) return worker
    worker = workerFactory
      ? workerFactory()
      : new Worker(new URL('./piper.worker.js', import.meta.url), { type: 'module' })
    worker.addEventListener('message', (event) => {
      const msg = event.data || {}
      const entry = pending.get(msg.requestId)
      if (!entry) return
      pending.delete(msg.requestId)
      if (msg.type === 'cancelled') {
        entry.reject(createAbortError('Piper synthesis cancelled'))
      } else if (msg.type === 'error') {
        entry.reject(new Error(msg.message || 'Piper worker error'))
      } else {
        entry.resolve(msg)
      }
    })
    return worker
  }

  function send(payload, signal = null) {
    const w = ensureWorker()
    const requestId = nextRequestId++
    return new Promise((resolve, reject) => {
      if (signal?.aborted) {
        reject(createAbortError('Piper request cancelled'))
        return
      }
      const onAbort = () => {
        if (pending.has(requestId)) {
          pending.delete(requestId)
          try {
            w.postMessage({ type: 'cancel', cancelRequestId: requestId })
          } catch {
            // ignore
          }
          reject(createAbortError('Piper request cancelled'))
        }
      }
      signal?.addEventListener?.('abort', onAbort, { once: true })
      pending.set(requestId, {
        resolve: (val) => {
          signal?.removeEventListener?.('abort', onAbort)
          resolve(val)
        },
        reject: (err) => {
          signal?.removeEventListener?.('abort', onAbort)
          reject(err)
        },
      })
      w.postMessage({ ...payload, requestId })
    })
  }

  function makeClipHandle(key, blob, duration = 0) {
    const url = URL.createObjectURL(blob)
    activeUrls.set(key, url)
    let released = false
    return {
      url,
      blob,
      duration: Number(duration) || 0,
      release() {
        if (released) return
        released = true
        if (activeUrls.get(key) === url) activeUrls.delete(key)
        try {
          URL.revokeObjectURL(url)
        } catch {
          // ignore
        }
      },
    }
  }

  return {
    id: 'piper',
    label: 'Piper',
    kind: 'clip',
    isLocal: true,
    isHeavy: true,
    listVoices() {
      return PIPER_VOICES.map((v) => ({
        id: v.id,
        speaker: v.speaker,
        quality: v.quality,
        label: v.label,
        detail: v.detail,
        accent: v.accent,
        gender: v.gender,
        approxMb: v.approxMb,
        perVoicePack: true,
      }))
    },
    async probe(voiceId = DEFAULT_PIPER_VOICE) {
      if (!enabled) {
        return {
          supported: false,
          installed: false,
          sizeBytes: 0,
          approxMb: getPiperVoice(voiceId).approxMb,
          reason: 'Piper is disabled.',
        }
      }
      const manifest = getPiperPackManifest(voiceId)
      const status = await packStore.probe(manifest)
      return {
        ...status,
        approxMb: manifest.approxMb,
      }
    },
    async install({ voiceId = DEFAULT_PIPER_VOICE, signal = null, onProgress = null } = {}) {
      if (!enabled) {
        throw new Error('Piper is currently disabled in this build.')
      }
      const manifest = getPiperPackManifest(voiceId)
      return packStore.install(manifest, { signal, onProgress })
    },
    async prepare({ voiceId = DEFAULT_PIPER_VOICE, signal = null } = {}) {
      if (!enabled) {
        throw new Error('Piper is currently disabled in this build.')
      }
      const manifest = getPiperPackManifest(voiceId)
      const status = await packStore.probe(manifest)
      if (!status.installed) {
        throw new Error('Piper voice pack is not installed yet.')
      }
      await send({ type: 'prepare', voiceId: manifest.voiceId, revision: manifest.revision }, signal)
      return { backend: 'wasm', revision: manifest.revision }
    },
    async synthesize({
      text,
      voiceId = DEFAULT_PIPER_VOICE,
      priority = 'foreground',
      signal = null,
    }) {
      const cleanText = String(text || '').trim()
      if (!cleanText) throw new Error('Empty text chunk.')
      const voice = getPiperVoice(voiceId)
      const key = makeClipKey(cleanText, voice.id, {
        engine: 'piper',
        revision: PIPER_REVISION,
      })

      if (audioCache) {
        const persisted = await audioCache.get(key)
        if (signal?.aborted) throw createAbortError('Piper synthesis cancelled')
        if (persisted?.blob) {
          return { ...makeClipHandle(key, persisted.blob, persisted.duration), cacheHit: true }
        }
      }

      const res = await send(
        {
          type: 'synthesize',
          text: cleanText,
          voiceId: voice.id,
          priority,
        },
        signal
      )
      if (signal?.aborted) throw createAbortError('Piper synthesis cancelled')

      const duration = Number(res.duration) || 0
      audioCache
        ?.set(key, {
          blob: res.blob,
          duration,
          voice: voice.id,
          backend: 'piper-wasm',
        })
        .catch(() => {})

      return { ...makeClipHandle(key, res.blob, duration), cacheHit: false }
    },
    cancel() {
      for (const [reqId, entry] of pending.entries()) {
        pending.delete(reqId)
        try {
          worker?.postMessage({ type: 'cancel', cancelRequestId: reqId })
        } catch {
          // ignore
        }
        entry.reject(createAbortError('Piper request cancelled'))
      }
    },
    dispose() {
      this.cancel()
      if (worker) {
        worker.terminate()
        worker = null
      }
      for (const url of activeUrls.values()) {
        try {
          URL.revokeObjectURL(url)
        } catch {
          // ignore
        }
      }
      activeUrls.clear()
    },
    async removePack(voiceId = DEFAULT_PIPER_VOICE) {
      this.dispose()
      return packStore.remove(getPiperPackManifest(voiceId))
    },
  }
}

export const defaultPiperAdapter = createPiperAdapter()
