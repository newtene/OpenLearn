import { KokoroTTS } from 'kokoro-js'
import { env as transformersEnv } from '@huggingface/transformers'

const MODEL_ID = 'onnx-community/Kokoro-82M-v1.0-ONNX'
const MAX_WASM_THREADS = 4

let ttsInstance = null
let loadPromise = null
let activeBackendInfo = null

// Track per-file progress so the UI gets a smooth aggregate percentage
const fileProgress = new Map()

// Cooperative cancellation set for in-flight synthesis requests.
// Note: onnxruntime-web cannot preemptively abort an executing generate() call mid-tensor,
// so cancelled IDs skip blob encoding and posting once generate() returns.
const cancelledIds = new Set()

function emitAggregateProgress(info) {
  if (!info || typeof info !== 'object') return
  const { status, file, loaded, total, progress } = info
  if (file) {
    fileProgress.set(file, {
      loaded: Number(loaded) || 0,
      total: Number(total) || 0,
      progress: Number(progress) || 0,
      done: status === 'done',
    })
  }
  let sumLoaded = 0
  let sumTotal = 0
  for (const entry of fileProgress.values()) {
    sumLoaded += entry.loaded
    sumTotal += entry.total
  }
  const pct =
    sumTotal > 0
      ? Math.min(100, Math.round((sumLoaded / sumTotal) * 100))
      : Number.isFinite(Number(progress))
        ? Math.min(100, Math.round(Number(progress)))
        : 0

  self.postMessage({
    type: 'progress',
    status: status || 'progress',
    file: file || '',
    loaded: sumLoaded,
    total: sumTotal,
    percent: pct,
  })
}

function configureWasmRuntime() {
  const isolated =
    typeof self !== 'undefined' &&
    self.crossOriginIsolated === true &&
    typeof SharedArrayBuffer === 'function'

  const hardwareThreads =
    typeof self !== 'undefined' && Number.isFinite(self.navigator?.hardwareConcurrency)
      ? self.navigator.hardwareConcurrency
      : 2

  const numThreads = isolated
    ? Math.max(1, Math.min(MAX_WASM_THREADS, hardwareThreads))
    : 1

  const wasmEnv = transformersEnv?.backends?.onnx?.wasm
  if (wasmEnv) {
    wasmEnv.numThreads = numThreads
    wasmEnv.simd = true
    wasmEnv.proxy = false
  }

  return { isolated, numThreads }
}

async function detectWebGPU() {
  if (typeof navigator === 'undefined' || !navigator.gpu?.requestAdapter) {
    return { supported: false, reason: 'WebGPU unavailable in this browser' }
  }
  try {
    const adapter = await navigator.gpu.requestAdapter()
    if (!adapter) {
      return { supported: false, reason: 'No compatible WebGPU adapter found' }
    }
    return { supported: true, reason: '' }
  } catch (err) {
    return {
      supported: false,
      reason: err?.message || 'WebGPU adapter request failed',
    }
  }
}

async function loadWithBackend(device, dtype) {
  fileProgress.clear()
  return KokoroTTS.from_pretrained(MODEL_ID, {
    dtype,
    device,
    progress_callback: emitAggregateProgress,
  })
}

async function ensureModel(options = {}) {
  const preferredDevice = options.preferredDevice || 'auto' // 'auto' | 'webgpu' | 'wasm'
  const preferCachedQ8 = Boolean(options.preferCachedQ8)

  if (ttsInstance && activeBackendInfo) {
    return { tts: ttsInstance, info: activeBackendInfo }
  }

  if (!loadPromise) {
    loadPromise = (async () => {
      const wasmConfig = configureWasmRuntime()
      let fallbackReason = ''

      const shouldTryWebGPU =
        preferredDevice === 'webgpu' || (preferredDevice === 'auto' && !preferCachedQ8)

      if (shouldTryWebGPU) {
        const gpu = await detectWebGPU()
        if (gpu.supported) {
          try {
            // kokoro-js recommends dtype="fp32" for WebGPU execution stability/audio quality.
            const instance = await loadWithBackend('webgpu', 'fp32')
            activeBackendInfo = {
              backend: 'webgpu',
              dtype: 'fp32',
              numThreads: wasmConfig.numThreads,
              crossOriginIsolated: wasmConfig.isolated,
              fallbackReason: '',
            }
            ttsInstance = instance
            return { tts: instance, info: activeBackendInfo }
          } catch (err) {
            fallbackReason = err?.message || 'WebGPU initialization failed; fell back to WASM'
          }
        } else {
          fallbackReason = gpu.reason
        }
      }

      const instance = await loadWithBackend('wasm', 'q8')
      activeBackendInfo = {
        backend: 'wasm',
        dtype: 'q8',
        numThreads: wasmConfig.numThreads,
        crossOriginIsolated: wasmConfig.isolated,
        fallbackReason,
      }
      ttsInstance = instance
      return { tts: instance, info: activeBackendInfo }
    })().catch((err) => {
      loadPromise = null
      throw err
    })
  }

  return loadPromise
}

self.addEventListener('message', async (event) => {
  const msg = event.data || {}
  const { type, requestId } = msg

  if (type === 'cancel') {
    if (msg.cancelRequestId != null) {
      cancelledIds.add(msg.cancelRequestId)
    }
    return
  }

  if (type === 'load') {
    try {
      const { info } = await ensureModel({
        preferredDevice: msg.preferredDevice,
        preferCachedQ8: msg.preferCachedQ8,
      })
      self.postMessage({ type: 'loaded', requestId, ...info })
    } catch (err) {
      self.postMessage({
        type: 'error',
        requestId,
        message: err?.message || 'Failed to load neural voice model.',
      })
    }
    return
  }

  if (type === 'generate') {
    const { text, voice = 'af_heart' } = msg
    if (cancelledIds.has(requestId)) {
      cancelledIds.delete(requestId)
      self.postMessage({ type: 'cancelled', requestId })
      return
    }

    try {
      const { tts, info } = await ensureModel({
        preferredDevice: msg.preferredDevice,
        preferCachedQ8: msg.preferCachedQ8,
      })

      if (cancelledIds.has(requestId)) {
        cancelledIds.delete(requestId)
        self.postMessage({ type: 'cancelled', requestId })
        return
      }

      const cleanText = String(text || '').trim()
      if (!cleanText) {
        self.postMessage({ type: 'error', requestId, message: 'Empty text chunk.' })
        return
      }

      const startedAt = performance.now()
      // Always synthesize at base speed 1; playback speed is controlled natively via <audio>.playbackRate.
      const raw = await tts.generate(cleanText, {
        voice,
        speed: 1,
      })
      const genTimeMs = performance.now() - startedAt

      if (cancelledIds.has(requestId)) {
        cancelledIds.delete(requestId)
        self.postMessage({ type: 'cancelled', requestId })
        return
      }

      const blob = raw.toBlob()
      const duration =
        raw.audio && raw.sampling_rate ? raw.audio.length / raw.sampling_rate : 0

      self.postMessage({
        type: 'audio',
        requestId,
        blob,
        duration,
        genTimeMs,
        backend: info.backend,
      })
    } catch (err) {
      if (cancelledIds.has(requestId)) {
        cancelledIds.delete(requestId)
        self.postMessage({ type: 'cancelled', requestId })
        return
      }
      self.postMessage({
        type: 'error',
        requestId,
        message: err?.message || 'Failed to synthesize audio.',
      })
    }
  }
})
