import { defaultAudioCache, makeClipKey } from '@/features/speech/audioCache.js'
import { createAbortError } from '@/features/speech/generationQueue.js'
import { defaultPackStore } from '@/features/speech/packStore.js'
import {
  DEFAULT_KITTEN_VOICE,
  KITTEN_REVISION,
  KITTEN_VOICES,
  getKittenPackManifest,
  getKittenVoice,
} from '@/features/speech/packs/kitten.js'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'

/**
 * KittenTTS Nano INT8 adapter implementing the shared engine registry contract.
 * Reuses the existing @huggingface/transformers runtime once verified.
 */
export function createKittenAdapter({
  packStore = defaultPackStore,
  audioCache = defaultAudioCache,
  workerFactory = null,
  enabled = FEATURE_FLAGS.speechKitten,
} = {}) {
  let worker = null
  let nextRequestId = 1
  const pending = new Map()
  const activeUrls = new Map()

  function ensureWorker() {
    if (worker) return worker
    worker = workerFactory
      ? workerFactory()
      : new Worker(new URL('./kitten.worker.js', import.meta.url), { type: 'module' })
    worker.addEventListener('message', (event) => {
      const msg = event.data || {}
      const entry = pending.get(msg.requestId)
      if (!entry) return
      pending.delete(msg.requestId)
      if (msg.type === 'cancelled') {
        entry.reject(createAbortError('Kitten synthesis cancelled'))
      } else if (msg.type === 'error') {
        entry.reject(new Error(msg.message || 'Kitten worker error'))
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
        reject(createAbortError('Kitten request cancelled'))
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
          reject(createAbortError('Kitten request cancelled'))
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
    id: 'kitten',
    label: 'Kitten',
    kind: 'clip',
    isLocal: true,
    isHeavy: true,
    listVoices() {
      return KITTEN_VOICES.map((v) => ({
        id: v.id,
        label: v.label,
        detail: v.detail,
        approxMb: 23,
      }))
    },
    async probe() {
      if (!enabled) {
        return {
          supported: false,
          installed: false,
          sizeBytes: 0,
          approxMb: 23,
          reason: 'KittenTTS is disabled.',
        }
      }
      const manifest = getKittenPackManifest()
      const status = await packStore.probe(manifest)
      return {
        ...status,
        approxMb: manifest.approxMb,
      }
    },
    async install({ signal = null, onProgress = null } = {}) {
      if (!enabled) {
        throw new Error('KittenTTS is currently disabled in this build.')
      }
      return packStore.install(getKittenPackManifest(), { signal, onProgress })
    },
    async prepare({ voiceId = DEFAULT_KITTEN_VOICE, signal = null } = {}) {
      if (!enabled) {
        throw new Error('KittenTTS is currently disabled in this build.')
      }
      const manifest = getKittenPackManifest()
      const status = await packStore.probe(manifest)
      if (!status.installed) {
        throw new Error('KittenTTS Nano pack is not installed yet.')
      }
      await send({ type: 'prepare', voiceId, revision: manifest.revision }, signal)
      return { backend: 'wasm', revision: manifest.revision }
    },
    async synthesize({
      text,
      voiceId = DEFAULT_KITTEN_VOICE,
      priority = 'foreground',
      signal = null,
    }) {
      const cleanText = String(text || '').trim()
      if (!cleanText) throw new Error('Empty text chunk.')
      const voice = getKittenVoice(voiceId)
      const key = makeClipKey(cleanText, voice.id, {
        engine: 'kitten',
        revision: KITTEN_REVISION,
      })

      if (audioCache) {
        const persisted = await audioCache.get(key)
        if (signal?.aborted) throw createAbortError('Kitten synthesis cancelled')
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
      if (signal?.aborted) throw createAbortError('Kitten synthesis cancelled')

      const duration = Number(res.duration) || 0
      audioCache
        ?.set(key, {
          blob: res.blob,
          duration,
          voice: voice.id,
          backend: 'kitten-wasm',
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
        entry.reject(createAbortError('Kitten request cancelled'))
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
    async removePack() {
      this.dispose()
      return packStore.remove(getKittenPackManifest())
    },
  }
}

export const defaultKittenAdapter = createKittenAdapter()
