import * as ort from 'onnxruntime-web'
import { env as transformersEnv } from '@huggingface/transformers'
import { createPackStore } from '@/features/speech/packStore.js'
import {
  DEFAULT_KITTEN_VOICE,
  getKittenPackManifest,
  getKittenVoiceUrl,
} from '@/features/speech/packs/kitten.js'
import {
  encodeKittenTokenIds,
  float32ToWavBlob,
  phonemizePreservingPunctuation,
} from '@/features/speech/speechAudioUtils.js'

/**
 * Real KittenTTS Nano INT8 Web Worker using the SHARED onnxruntime-web runtime
 * already bundled by @huggingface/transformers (zero extra npm packages, zero
 * runtime duplication with Kokoro).
 *
 * Reads model_quantized.onnx, tokenizer.json, and voices/*.bin directly from
 * packStore (Cache API) so offline playback works with zero network requests.
 */

const MAX_WASM_THREADS = 4
const KITTEN_SAMPLE_RATE = 24000
const cancelledIds = new Set()
const packStore = createPackStore()
const voiceCache = new Map() // voiceId -> Float32Array(256)

let session = null
let vocab = null
let loadPromise = null

function configureOrtWasm() {
  const isolated =
    typeof self !== 'undefined' &&
    self.crossOriginIsolated === true &&
    typeof SharedArrayBuffer === 'function'
  const hardwareThreads =
    typeof self !== 'undefined' && Number.isFinite(self.navigator?.hardwareConcurrency)
      ? self.navigator.hardwareConcurrency
      : 2
  const numThreads = isolated ? Math.max(1, Math.min(MAX_WASM_THREADS, hardwareThreads)) : 1

  if (ort.env?.wasm) {
    const sharedWasmPaths = transformersEnv?.backends?.onnx?.wasm?.wasmPaths
    if (sharedWasmPaths && !ort.env.wasm.wasmPaths) {
      ort.env.wasm.wasmPaths = sharedWasmPaths
    }
    ort.env.wasm.numThreads = numThreads
    ort.env.wasm.simd = true
    ort.env.wasm.proxy = false
  }
  return { isolated, numThreads }
}

async function ensureKittenLoaded() {
  if (session && vocab) {
    return { session, vocab }
  }
  if (!loadPromise) {
    loadPromise = (async () => {
      const wasmInfo = configureOrtWasm()
      const manifest = getKittenPackManifest()
      const modelFile = manifest.files.find((f) => f.name.endsWith('model_quantized.onnx'))
      const tokFile = manifest.files.find((f) => f.name === 'tokenizer.json')

      if (!modelFile || !tokFile) {
        throw new Error('Incomplete KittenTTS pack manifest.')
      }

      const [modelRes, tokRes] = await Promise.all([
        packStore.readFile(manifest, modelFile.url),
        packStore.readFile(manifest, tokFile.url),
      ])

      if (!modelRes || !tokRes) {
        throw new Error('KittenTTS Nano pack is missing from local storage. Re-download to repair.')
      }

      const [modelBuf, tokJson] = await Promise.all([modelRes.arrayBuffer(), tokRes.json()])
      const nextVocab = tokJson?.model?.vocab
      if (!nextVocab || typeof nextVocab !== 'object') {
        throw new Error('Invalid KittenTTS tokenizer.json vocabulary.')
      }

      const nextSession = await ort.InferenceSession.create(new Uint8Array(modelBuf), {
        executionProviders: ['wasm'],
        graphOptimizationLevel: 'all',
      })

      session = nextSession
      vocab = nextVocab
      return { session, vocab, numThreads: wasmInfo.numThreads }
    })().catch((err) => {
      loadPromise = null
      throw err
    })
  }
  return loadPromise
}

async function loadVoiceStyle(voiceId = DEFAULT_KITTEN_VOICE) {
  if (voiceCache.has(voiceId)) return voiceCache.get(voiceId)

  const manifest = getKittenPackManifest()
  const url = getKittenVoiceUrl(voiceId)
  const cachedRes = await packStore.readFile(manifest, url)
  if (!cachedRes) {
    throw new Error(`KittenTTS voice embedding (${voiceId}) is missing from local storage.`)
  }

  const buf = await cachedRes.arrayBuffer()
  const styleVec = new Float32Array(buf)
  if (styleVec.length < 256) {
    throw new Error(`Invalid KittenTTS voice embedding for ${voiceId} (${styleVec.length} floats).`)
  }
  const sliced = styleVec.slice(0, 256)
  voiceCache.set(voiceId, sliced)
  return sliced
}

self.addEventListener('message', async (event) => {
  const msg = event.data || {}
  const { type, requestId } = msg

  if (type === 'cancel') {
    if (msg.cancelRequestId != null) cancelledIds.add(msg.cancelRequestId)
    return
  }

  if (type === 'prepare') {
    try {
      const { numThreads } = await ensureKittenLoaded()
      await loadVoiceStyle(msg.voiceId || DEFAULT_KITTEN_VOICE)
      self.postMessage({
        type: 'prepared',
        requestId,
        backend: 'wasm',
        numThreads: numThreads || 1,
      })
    } catch (err) {
      self.postMessage({
        type: 'error',
        requestId,
        message: err?.message || 'Failed to initialize KittenTTS Nano model.',
      })
    }
    return
  }

  if (type === 'synthesize') {
    if (cancelledIds.has(requestId)) {
      cancelledIds.delete(requestId)
      self.postMessage({ type: 'cancelled', requestId })
      return
    }

    try {
      const [{ session: activeSession, vocab: activeVocab }, style] = await Promise.all([
        ensureKittenLoaded(),
        loadVoiceStyle(msg.voiceId || DEFAULT_KITTEN_VOICE),
      ])

      if (cancelledIds.has(requestId)) {
        cancelledIds.delete(requestId)
        self.postMessage({ type: 'cancelled', requestId })
        return
      }

      const cleanText = String(msg.text || '').trim()
      if (!cleanText) {
        self.postMessage({ type: 'error', requestId, message: 'Empty text chunk.' })
        return
      }

      const startedAt = performance.now()
      const phonemes = await phonemizePreservingPunctuation(cleanText, 'en-us')
      if (cancelledIds.has(requestId)) {
        cancelledIds.delete(requestId)
        self.postMessage({ type: 'cancelled', requestId })
        return
      }

      const ids = encodeKittenTokenIds(phonemes, activeVocab)
      const outputs = await activeSession.run({
        input_ids: new ort.Tensor('int64', ids, [1, ids.length]),
        style: new ort.Tensor('float32', style, [1, 256]),
        speed: new ort.Tensor('float32', Float32Array.from([1.0]), [1]),
      })
      const genTimeMs = performance.now() - startedAt

      if (cancelledIds.has(requestId)) {
        cancelledIds.delete(requestId)
        self.postMessage({ type: 'cancelled', requestId })
        return
      }

      const waveformTensor = outputs.waveform || outputs[Object.keys(outputs)[0]]
      if (!waveformTensor?.data) {
        throw new Error('KittenTTS returned empty audio tensor.')
      }

      const { blob, duration } = float32ToWavBlob(waveformTensor.data, KITTEN_SAMPLE_RATE)

      self.postMessage({
        type: 'audio',
        requestId,
        blob,
        duration,
        genTimeMs,
        sampleRate: KITTEN_SAMPLE_RATE,
        backend: 'wasm',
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
        message: err?.message || 'KittenTTS synthesis failed.',
      })
    }
  }
})
