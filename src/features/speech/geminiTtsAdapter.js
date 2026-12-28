import {
  defaultAudioCache,
  makeClipKey,
} from '@/features/speech/audioCache.js'
import { createAbortError, isAbortError } from '@/features/speech/generationQueue.js'

export const GEMINI_API_KEY_STORAGE = 'newtlearn_custom_key'
export const DEFAULT_GEMINI_MODEL = 'gemini-3.8-flash-tts'
export const DEFAULT_GEMINI_VOICE = 'Kore'

export const GEMINI_TTS_MODELS = [
  { id: 'gemini-3.8-flash-tts', label: 'Gemini 3.8 Flash TTS (Recommended)' },
  { id: 'gemini-3.8-flash-lite-tts', label: 'Gemini 3.8 Flash-Lite TTS (Fastest)' },
  { id: 'gemini-2.5-flash-preview-tts', label: 'Gemini 2.5 Flash Preview TTS' },
]

export const GEMINI_VOICES = [
  { id: 'Kore', label: 'Kore', style: 'Firm' },
  { id: 'Puck', label: 'Puck', style: 'Upbeat' },
  { id: 'Aoede', label: 'Aoede', style: 'Breezy' },
  { id: 'Fenrir', label: 'Fenrir', style: 'Excitable' },
  { id: 'Charon', label: 'Charon', style: 'Informative' },
  { id: 'Zephyr', label: 'Zephyr', style: 'Bright' },
  { id: 'Leda', label: 'Leda', style: 'Youthful' },
  { id: 'Orus', label: 'Orus', style: 'Firm' },
]

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models'
const MAX_MEMORY_URLS = 16

export function getGeminiApiKey() {
  if (typeof window === 'undefined') return ''
  try {
    return (window.localStorage.getItem(GEMINI_API_KEY_STORAGE) || '').trim()
  } catch {
    return ''
  }
}

export function setGeminiApiKey(rawKey) {
  if (typeof window === 'undefined') return false
  const clean = String(rawKey || '').trim()
  try {
    if (!clean) {
      window.localStorage.removeItem(GEMINI_API_KEY_STORAGE)
    } else {
      window.localStorage.setItem(GEMINI_API_KEY_STORAGE, clean)
    }
    window.dispatchEvent(new Event('apiKeyUpdated'))
    return true
  } catch {
    return false
  }
}

export function clearGeminiApiKey() {
  return setGeminiApiKey('')
}

export function hasGeminiApiKey() {
  return getGeminiApiKey().length > 0
}

export function parseSampleRate(mimeType, fallback = 24000) {
  const match = String(mimeType || '').match(/rate\s*=\s*(\d+)/i)
  const parsed = match ? Number(match[1]) : NaN
  return Number.isFinite(parsed) && parsed >= 8000 && parsed <= 96000
    ? parsed
    : fallback
}

export function decodeBase64ToBytes(base64) {
  const clean = String(base64 || '').replace(/\s+/g, '')
  if (typeof atob === 'function') {
    const binary = atob(clean)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i)
    }
    return bytes
  }
  return new Uint8Array(Buffer.from(clean, 'base64'))
}

function writeAscii(view, offset, str) {
  for (let i = 0; i < str.length; i += 1) {
    view.setUint8(offset + i, str.charCodeAt(i))
  }
}

/**
 * Wraps raw little-endian 16-bit PCM bytes in a standard 44-byte RIFF/WAVE header.
 */
export function pcmToWavBlob(
  pcmBytes,
  sampleRate = 24000,
  numChannels = 1,
  bitsPerSample = 16
) {
  const byteRate = sampleRate * numChannels * (bitsPerSample / 8)
  const blockAlign = numChannels * (bitsPerSample / 8)
  const dataSize = pcmBytes.byteLength
  const buffer = new ArrayBuffer(44 + dataSize)
  const view = new DataView(buffer)

  writeAscii(view, 0, 'RIFF')
  view.setUint32(4, 36 + dataSize, true)
  writeAscii(view, 8, 'WAVE')
  writeAscii(view, 12, 'fmt ')
  view.setUint32(16, 16, true) // PCM chunk size
  view.setUint16(20, 1, true) // PCM format
  view.setUint16(22, numChannels, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, byteRate, true)
  view.setUint16(32, blockAlign, true)
  view.setUint16(34, bitsPerSample, true)
  writeAscii(view, 36, 'data')
  view.setUint32(40, dataSize, true)

  new Uint8Array(buffer, 44).set(pcmBytes)
  const duration = byteRate > 0 ? dataSize / byteRate : 0
  return {
    blob: new Blob([buffer], { type: 'audio/wav' }),
    duration,
  }
}

/**
 * Reads duration from a PCM WAV header when present; returns 0 otherwise.
 */
export function estimateWavDuration(bytes) {
  if (!bytes || bytes.byteLength < 44) return 0
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const isRiff =
    view.getUint8(0) === 0x52 &&
    view.getUint8(1) === 0x49 &&
    view.getUint8(2) === 0x46 &&
    view.getUint8(3) === 0x46
  if (!isRiff) return 0
  const byteRate = view.getUint32(28, true)
  const dataSize = view.getUint32(40, true)
  if (byteRate <= 0 || dataSize <= 0) return 0
  return dataSize / byteRate
}

export function buildGeminiTtsRequest({
  text,
  apiKey,
  voice = DEFAULT_GEMINI_VOICE,
  model = DEFAULT_GEMINI_MODEL,
}) {
  const safeModel = String(model || DEFAULT_GEMINI_MODEL).trim() || DEFAULT_GEMINI_MODEL
  const url = `${GEMINI_API_BASE}/${encodeURIComponent(safeModel)}:generateContent`
  return {
    url,
    init: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Send API key in header rather than URL query string
        'x-goog-api-key': String(apiKey || '').trim(),
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: String(text || '').trim() }],
          },
        ],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: voice || DEFAULT_GEMINI_VOICE,
              },
            },
          },
        },
      }),
    },
  }
}

export function parseGeminiAudioResponse(payload) {
  const parts = payload?.candidates?.[0]?.content?.parts
  if (!Array.isArray(parts)) {
    throw new Error('Gemini returned no audio content for this passage.')
  }
  const audioPart = parts.find((p) => p?.inlineData?.data)
  if (!audioPart) {
    throw new Error('Gemini response did not include inline audio data.')
  }

  const mimeType = String(audioPart.inlineData.mimeType || 'audio/l16;rate=24000').toLowerCase()
  const bytes = decodeBase64ToBytes(audioPart.inlineData.data)
  if (bytes.byteLength === 0) {
    throw new Error('Gemini returned empty audio data.')
  }

  if (mimeType.includes('l16') || mimeType.includes('pcm')) {
    const sampleRate = parseSampleRate(mimeType, 24000)
    return pcmToWavBlob(bytes, sampleRate, 1, 16)
  }

  const duration = mimeType.includes('wav') ? estimateWavDuration(bytes) : 0
  return {
    blob: new Blob([bytes], { type: mimeType.split(';')[0] || 'audio/wav' }),
    duration,
  }
}

export function formatGeminiHttpError(status, bodyText = '') {
  if (status === 400) {
    return 'Gemini rejected the request (check your API key or model name in Settings).'
  }
  if (status === 401 || status === 403) {
    return 'Invalid or unauthorized Gemini API key. Update it in Settings.'
  }
  if (status === 404) {
    return 'Selected Gemini TTS model was not found. Try another model in Settings.'
  }
  if (status === 429) {
    return 'Gemini API rate limit or quota exceeded. Wait a moment or switch voices.'
  }
  if (status >= 500) {
    return 'Gemini TTS service is temporarily unavailable. Try again shortly.'
  }
  const detail = bodyText ? ` (${bodyText.slice(0, 120)})` : ''
  return `Gemini TTS request failed with status ${status}${detail}.`
}

/**
 * Injectable BYOK Gemini TTS adapter.
 * - Reuses the shared 50 MB IndexedDB audio cache with speed-independent keys.
 * - Supports true HTTP cancellation via AbortController on skip/stop/seek.
 * - Uses lookahead=1 by default for background prefetching to avoid wasting API quota.
 */
export function createGeminiTtsAdapter({
  audioCache = defaultAudioCache,
  fetchImpl = null,
  getApiKey = getGeminiApiKey,
  maxMemoryUrls = MAX_MEMORY_URLS,
} = {}) {
  const memoryCache = new Map() // clipKey -> { url, duration, blobSize }
  const inflight = new Map() // clipKey -> { promise, controller }
  let activeForegroundController = null
  const backgroundControllers = new Set()
  let foregroundEpoch = 0
  let backgroundEpoch = 0

  function doFetch(url, init) {
    const fn = fetchImpl || (typeof fetch === 'function' ? fetch : null)
    if (!fn) throw new Error('Fetch API is not available in this environment.')
    return fn(url, init)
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

  function keyFor(chunk, voice = DEFAULT_GEMINI_VOICE, model = DEFAULT_GEMINI_MODEL) {
    return makeClipKey(chunk?.text || '', voice, `gemini-${model}`)
  }

  function cancelBackground() {
    backgroundEpoch += 1
    for (const ctrl of backgroundControllers) {
      try {
        ctrl.abort()
      } catch {
        // ignore
      }
    }
    backgroundControllers.clear()
  }

  function cancelPending() {
    foregroundEpoch += 1
    cancelBackground()
    if (activeForegroundController) {
      try {
        activeForegroundController.abort()
      } catch {
        // ignore
      }
      activeForegroundController = null
    }
    for (const entry of inflight.values()) {
      try {
        entry.controller.abort()
      } catch {
        // ignore
      }
    }
    inflight.clear()
  }

  async function getSentenceAudio(
    chunk,
    {
      voice = DEFAULT_GEMINI_VOICE,
      model = DEFAULT_GEMINI_MODEL,
      priority = 'foreground',
    } = {}
  ) {
    const text = String(chunk?.text || '').trim()
    if (!text) throw new Error('Empty text chunk.')

    const key = keyFor(chunk, voice, model)
    const mem = memoryCache.get(key)
    if (mem?.url) {
      touchMemoryCache(key, mem)
      return { ...mem, cacheHit: true, cacheSource: 'memory' }
    }

    const startEpoch = priority === 'foreground' ? foregroundEpoch : backgroundEpoch
    const isStale = () =>
      priority === 'foreground'
        ? foregroundEpoch !== startEpoch
        : backgroundEpoch !== startEpoch

    if (audioCache) {
      const persisted = await audioCache.get(key)
      if (isStale()) throw createAbortError('Gemini TTS request cancelled')
      if (persisted?.blob) {
        const item = storeBlobInMemory(key, persisted.blob, persisted.duration)
        return { ...item, cacheHit: true, cacheSource: 'indexeddb' }
      }
    }

    if (isStale()) throw createAbortError('Gemini TTS request cancelled')

    const existing = inflight.get(key)
    if (existing) return existing.promise

    const apiKey = getApiKey()
    if (!apiKey) {
      throw new Error('Add your Gemini API key in Settings → Read aloud to use Gemini voices.')
    }

    const controller = new AbortController()
    if (priority === 'foreground') {
      activeForegroundController = controller
    } else {
      backgroundControllers.add(controller)
    }

    const { url, init } = buildGeminiTtsRequest({ text, apiKey, voice, model })

    const promise = (async () => {
      try {
        const res = await doFetch(url, { ...init, signal: controller.signal })
        if (!res.ok) {
          let errBody = ''
          try {
            const data = await res.json()
            errBody = data?.error?.message || ''
          } catch {
            try {
              errBody = await res.text()
            } catch {
              errBody = ''
            }
          }
          throw new Error(formatGeminiHttpError(res.status, errBody))
        }

        const json = await res.json()
        const { blob, duration } = parseGeminiAudioResponse(json)

        audioCache
          ?.set(key, {
            blob,
            duration,
            voice,
            backend: `gemini:${model}`,
          })
          .catch(() => {})

        const item = storeBlobInMemory(key, blob, duration)
        return { ...item, cacheHit: false, backend: 'gemini' }
      } catch (err) {
        if (err?.name === 'AbortError' || controller.signal.aborted) {
          throw createAbortError('Gemini TTS request cancelled')
        }
        throw err
      } finally {
        inflight.delete(key)
        backgroundControllers.delete(controller)
        if (activeForegroundController === controller) {
          activeForegroundController = null
        }
      }
    })()

    inflight.set(key, { promise, controller })
    return promise
  }

  function prefetchWindow(
    items,
    currentIndex,
    {
      voice = DEFAULT_GEMINI_VOICE,
      model = DEFAULT_GEMINI_MODEL,
      lookahead = 1,
    } = {}
  ) {
    if (!Array.isArray(items) || items.length === 0) return
    cancelBackground()
    const maxIdx = Math.min(items.length - 1, currentIndex + Math.max(1, lookahead))
    for (let i = currentIndex + 1; i <= maxIdx; i += 1) {
      const chunk = items[i]
      const key = keyFor(chunk, voice, model)
      if (memoryCache.has(key) || inflight.has(key)) continue
      getSentenceAudio(chunk, { voice, model, priority: 'background' }).catch((err) => {
        if (!isAbortError(err)) {
          // Foreground request handles retries and user-facing errors
        }
      })
    }
  }

  function releaseAll() {
    cancelPending()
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
  }

  return {
    getSentenceAudio,
    prefetchWindow,
    cancelBackground,
    cancelPending,
    releaseAll,
  }
}

export const defaultGeminiTtsAdapter = createGeminiTtsAdapter()
