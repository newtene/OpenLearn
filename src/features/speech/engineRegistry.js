import { createBrowserSpeechAdapter } from '@/features/speech/speechAdapter.js'
import {
  DEFAULT_KOKORO_VOICE,
  KOKORO_VOICES,
  defaultKokoroAdapter,
  isKokoroSupported,
} from '@/features/speech/kokoroAdapter.js'
import {
  KOKORO_APPROX_MB,
  KOKORO_WEBGPU_APPROX_MB,
  deleteModelCache,
  detectWebGPUAvailability,
  getModelCacheInfo,
} from '@/features/speech/modelCache.js'
import { defaultPiperAdapter } from '@/features/speech/piperAdapter.js'
import { defaultKittenAdapter } from '@/features/speech/kittenAdapter.js'
import {
  DEFAULT_GEMINI_MODEL,
  DEFAULT_GEMINI_VOICE,
  GEMINI_VOICES,
  defaultGeminiTtsAdapter,
  hasGeminiApiKey,
} from '@/features/speech/geminiTtsAdapter.js'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'

/**
 * Wraps the browser window.speechSynthesis adapter in the unified engine contract.
 */
export function createSystemEngine(adapter = null) {
  const sys = adapter || createBrowserSpeechAdapter()
  return {
    id: 'system',
    label: 'System',
    detail: 'Instant',
    kind: 'native',
    isLocal: true,
    isHeavy: false,
    enabled: true,
    listVoices() {
      return sys.getLocalVoices().map((v) => ({
        id: v.voiceURI,
        label: v.name,
        detail: v.lang,
        voiceURI: v.voiceURI,
        lang: v.lang,
      }))
    },
    async probe() {
      const voices = sys.getLocalVoices()
      return {
        supported: Boolean(sys.isSupported),
        installed: sys.isSupported && voices.length > 0,
        sizeBytes: 0,
        voiceCount: voices.length,
        detail: voices.length > 0 ? `${voices.length} voices available` : 'No local voices',
      }
    },
    async install() {
      return { installed: true, sizeBytes: 0 }
    },
    async prepare() {
      return { backend: 'system' }
    },
    speak(opts) {
      sys.speak(opts)
    },
    pause() {
      sys.pause?.()
    },
    resume() {
      sys.resume?.()
    },
    cancel() {
      sys.cancel()
    },
    dispose() {
      sys.cancel()
    },
    async removePack() {
      return { deleted: false }
    },
    onVoicesChanged(cb) {
      return sys.onVoicesChanged ? sys.onVoicesChanged(cb) : () => {}
    },
  }
}

/**
 * Wraps KokoroAdapter in the unified engine contract.
 * Kokoro owns its bounded memory LRU object URLs, so clipHandle.release() is a no-op
 * to prevent double-revocation.
 */
export function createKokoroEngine(adapter = null, { enabled = FEATURE_FLAGS.speechKokoro } = {}) {
  const k = adapter || defaultKokoroAdapter
  return {
    id: 'kokoro',
    label: 'Kokoro',
    detail: 'High quality',
    kind: 'clip',
    isLocal: true,
    isHeavy: true,
    enabled,
    listVoices() {
      return KOKORO_VOICES.map((v) => ({
        id: v.id,
        label: v.label,
        detail: `${v.accent}, ${v.gender}`,
      }))
    },
    async probe() {
      if (!enabled || !isKokoroSupported()) {
        return {
          supported: false,
          installed: false,
          sizeBytes: 0,
          approxMb: KOKORO_APPROX_MB,
          reason: !enabled ? 'Kokoro is disabled.' : 'WebAssembly Workers unavailable.',
        }
      }
      const [info, hasGpu] = await Promise.all([
        getModelCacheInfo(),
        detectWebGPUAvailability(),
      ])
      const installed = Boolean(info.cached || k.isReady())
      const approxMb = hasGpu && !info.hasQ8 ? KOKORO_WEBGPU_APPROX_MB : KOKORO_APPROX_MB
      return {
        supported: true,
        installed,
        sizeBytes: info.sizeBytes || 0,
        approxMb,
        hasQ8: Boolean(info.hasQ8),
        hasFp32: Boolean(info.hasFp32),
        webgpuAvailable: hasGpu,
      }
    },
    async install({ signal = null, onProgress = null } = {}) {
      if (signal?.aborted) {
        const err = new Error('Download cancelled')
        err.name = 'AbortError'
        throw err
      }
      await k.load(onProgress)
      return { installed: true }
    },
    async prepare({ onProgress = null } = {}) {
      const info = await k.load(onProgress)
      return info || { backend: 'wasm' }
    },
    async synthesize({ text, voiceId = DEFAULT_KOKORO_VOICE, priority = 'foreground', signal = null }) {
      if (signal?.aborted) {
        const err = new Error('Synthesis cancelled')
        err.name = 'AbortError'
        throw err
      }
      const data = await k.getSentenceAudio(
        { chunkId: text, text },
        voiceId || DEFAULT_KOKORO_VOICE,
        { priority }
      )
      return {
        url: data.url,
        duration: Number(data.duration) || 0,
        cacheHit: Boolean(data.cacheHit),
        // Kokoro adapter owns URL lifetime inside its bounded LRU cache
        release() {},
      }
    },
    prefetchWindow(items, idx, { voiceId = DEFAULT_KOKORO_VOICE } = {}) {
      k.prefetchWindow?.(items, idx, voiceId || DEFAULT_KOKORO_VOICE)
    },
    recordFirstAudio(ms) {
      k.recordFirstAudio?.(ms)
    },
    getMetrics() {
      return k.getMetrics?.() || null
    },
    cancel() {
      if (typeof k.cancelPending === 'function') {
        k.cancelPending()
      }
    },
    cancelBackground() {
      k.cancelBackground?.()
    },
    dispose() {
      k.dispose?.()
    },
    async removePack() {
      k.dispose?.()
      return deleteModelCache()
    },
  }
}

/**
 * Wraps Piper or Kitten prototype adapter directly into the registry shape.
 */
function wrapPrototypeEngine(adapter, { detail, enabled }) {
  return {
    ...adapter,
    detail,
    enabled,
    prefetchWindow() {},
    getMetrics() {
      return null
    },
    cancelBackground() {
      adapter.cancel?.()
    },
  }
}

/**
 * Optional BYOK Gemini TTS cloud engine.
 * Marked isLocal: false so Auto, fallback, and failed local switches NEVER select it.
 */
export function createGeminiEngine(adapter = null, { enabled = FEATURE_FLAGS.speechGemini } = {}) {
  const g = adapter || defaultGeminiTtsAdapter
  return {
    id: 'gemini',
    label: 'Gemini API',
    detail: 'Cloud (BYOK)',
    kind: 'clip',
    isLocal: false,
    isHeavy: false,
    enabled,
    listVoices() {
      return GEMINI_VOICES.map((v) => ({
        id: v.id,
        label: v.label,
        detail: v.style,
      }))
    },
    async probe() {
      if (!enabled) {
        return { supported: false, installed: false, sizeBytes: 0, reason: 'Disabled' }
      }
      const hasKey = hasGeminiApiKey()
      return {
        supported: true,
        installed: hasKey,
        sizeBytes: 0,
        detail: hasKey ? 'API key saved' : 'Add key in Settings',
        reason: hasKey ? '' : 'Add your Gemini API key in Settings → Read aloud.',
      }
    },
    async install() {
      return { installed: hasGeminiApiKey() }
    },
    async prepare() {
      if (!hasGeminiApiKey()) {
        throw new Error('Add your Gemini API key in Settings → Read aloud.')
      }
      return { backend: 'gemini' }
    },
    async synthesize({
      text,
      voiceId = DEFAULT_GEMINI_VOICE,
      model = DEFAULT_GEMINI_MODEL,
      priority = 'foreground',
      signal = null,
    }) {
      if (signal?.aborted) {
        const err = new Error('Synthesis cancelled')
        err.name = 'AbortError'
        throw err
      }
      const data = await g.getSentenceAudio(
        { chunkId: text, text },
        { voice: voiceId || DEFAULT_GEMINI_VOICE, model: model || DEFAULT_GEMINI_MODEL, priority }
      )
      return {
        url: data.url,
        duration: Number(data.duration) || 0,
        cacheHit: Boolean(data.cacheHit),
        // Gemini adapter owns URL lifetime inside its bounded LRU cache
        release() {},
      }
    },
    prefetchWindow(items, idx, { voiceId = DEFAULT_GEMINI_VOICE, model = DEFAULT_GEMINI_MODEL } = {}) {
      g.prefetchWindow?.(items, idx, { voice: voiceId, model, lookahead: 1 })
    },
    getMetrics() {
      return null
    },
    cancel() {
      g.cancelPending?.()
    },
    cancelBackground() {
      g.cancelBackground?.()
    },
    dispose() {
      g.releaseAll?.()
    },
    async removePack() {
      g.releaseAll?.()
      return { deleted: false }
    },
  }
}

export const LOCAL_ENGINE_ORDER = ['system', 'piper', 'kitten', 'kokoro']

/**
 * Resolves the best strictly local source for Auto mode.
 * Never downloads anything and never selects a cloud engine (Gemini).
 */
export function resolveAutoLocalSource(probes = {}, { lastStableLocalId = null } = {}) {
  const isUsable = (id) => {
    const p = probes[id]
    return Boolean(p && p.supported !== false && p.installed === true)
  }

  // 1. Honor previously measured stable installed local engine
  if (lastStableLocalId && LOCAL_ENGINE_ORDER.includes(lastStableLocalId) && isUsable(lastStableLocalId)) {
    return lastStableLocalId
  }
  // 2. Preserve existing installed Kokoro for current users
  if (isUsable('kokoro')) return 'kokoro'
  // 3. Installed Piper / Kitten
  if (isUsable('piper')) return 'piper'
  if (isUsable('kitten')) return 'kitten'
  // 4. Local System voices
  if (isUsable('system')) return 'system'

  return null
}

/**
 * Creates a registry map of engines. Accepts optional overrides for deterministic tests.
 */
export function createEngineRegistry({
  systemAdapter = null,
  kokoroAdapter = null,
  piperAdapter = null,
  kittenAdapter = null,
  geminiAdapter = null,
  engines: customEngines = null,
} = {}) {
  const map = new Map()
  const list =
    Array.isArray(customEngines) && customEngines.length > 0
      ? customEngines
      : [
          createSystemEngine(systemAdapter),
          wrapPrototypeEngine(piperAdapter || defaultPiperAdapter, {
            detail: 'Fast (~60 MB)',
            enabled: FEATURE_FLAGS.speechPiper,
          }),
          wrapPrototypeEngine(kittenAdapter || defaultKittenAdapter, {
            detail: 'Lightweight (~23 MB)',
            enabled: FEATURE_FLAGS.speechKitten,
          }),
          createKokoroEngine(kokoroAdapter, { enabled: FEATURE_FLAGS.speechKokoro }),
          createGeminiEngine(geminiAdapter, { enabled: FEATURE_FLAGS.speechGemini }),
        ]

  for (const engine of list) {
    if (engine?.id) map.set(engine.id, engine)
  }

  return {
    get(id) {
      return map.get(id) || null
    },
    listAll() {
      return Array.from(map.values())
    },
    listLocal() {
      return Array.from(map.values()).filter((e) => e.isLocal !== false)
    },
    has(id) {
      return map.has(id)
    },
    async probeAll({ localOnly = false } = {}) {
      const entries = localOnly ? this.listLocal() : this.listAll()
      const results = {}
      await Promise.all(
        entries.map(async (engine) => {
          if (engine.enabled === false) {
            results[engine.id] = {
              supported: false,
              installed: false,
              disabled: true,
              sizeBytes: 0,
              reason: `${engine.label} is disabled in this build.`,
            }
            return
          }
          try {
            results[engine.id] = await engine.probe()
          } catch (err) {
            results[engine.id] = {
              supported: false,
              installed: false,
              sizeBytes: 0,
              reason: err?.message || `Could not inspect ${engine.label}.`,
            }
          }
        })
      )
      return results
    },
  }
}
