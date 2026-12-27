import * as ort from 'onnxruntime-web'
import { env as transformersEnv } from '@huggingface/transformers'
import { createPackStore } from '@/features/speech/packStore.js'
import { getPiperPackManifest } from '@/features/speech/packs/piper.js'
import {
  encodePiperPhonemeIds,
  float32ToWavBlob,
  phonemizePreservingPunctuation,
} from '@/features/speech/speechAudioUtils.js'

/**
 * Real Piper VITS Web Worker using the SHARED onnxruntime-web runtime already
 * bundled by @huggingface/transformers (zero version conflict, zero duplicate WASM).
 * Loads ONNX weights and config JSON directly from packStore (Cache API) so offline
 * reload works with zero network requests once installed.
 */

const MAX_WASM_THREADS = 4
const cancelledIds = new Set()
const packStore = createPackStore()

let loadedVoiceKey = ''
let session = null
let config = null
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
    // Reuse the exact same CDN wasmPaths configured by transformers.js so no extra WASM ships in dist/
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

async function ensurePiperLoaded(voiceId) {
  const key = voiceId || 'en_US-amy-low'
  if (session && config && loadedVoiceKey === key) {
    return { session, config }
  }
  if (loadPromise && loadedVoiceKey === key) {
    return loadPromise
  }

  loadedVoiceKey = key
  loadPromise = (async () => {
    const wasmInfo = configureOrtWasm()
    const manifest = getPiperPackManifest(key)
    const modelFile = manifest.files.find((f) => f.name.endsWith('.onnx'))
    const configFile = manifest.files.find((f) => f.name.endsWith('.onnx.json'))

    if (!modelFile || !configFile) {
      throw new Error(`Incomplete Piper manifest for ${key}.`)
    }

    const [modelRes, configRes] = await Promise.all([
      packStore.readFile(manifest, modelFile.url),
      packStore.readFile(manifest, configFile.url),
    ])

    if (!modelRes || !configRes) {
      throw new Error(`Piper voice pack (${key}) is missing from local storage. Re-download to repair.`)
    }

    const [modelBuf, cfg] = await Promise.all([modelRes.arrayBuffer(), configRes.json()])
    if (session) {
      try {
        await session.release()
      } catch {
        // ignore
      }
      session = null
    }

    const nextSession = await ort.InferenceSession.create(new Uint8Array(modelBuf), {
      executionProviders: ['wasm'],
      graphOptimizationLevel: 'all',
    })

    session = nextSession
    config = cfg
    return { session, config, numThreads: wasmInfo.numThreads }
  })().catch((err) => {
    loadPromise = null
    loadedVoiceKey = ''
    throw err
  })

  return loadPromise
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
      const { numThreads } = await ensurePiperLoaded(msg.voiceId)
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
        message: err?.message || 'Failed to initialize Piper voice model.',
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
      const { session: activeSession, config: activeConfig } = await ensurePiperLoaded(msg.voiceId)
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
      const lang = activeConfig?.espeak?.voice || 'en-us'
      const phonemes = await phonemizePreservingPunctuation(cleanText, lang)
      if (cancelledIds.has(requestId)) {
        cancelledIds.delete(requestId)
        self.postMessage({ type: 'cancelled', requestId })
        return
      }

      const ids = encodePiperPhonemeIds(
        phonemes,
        activeConfig.phoneme_id_map,
        activeConfig.phoneme_map
      )

      const inf = activeConfig.inference || {}
      const noiseScale = Number(inf.noise_scale) || 0.667
      const lengthScale = Number(inf.length_scale) || 1.0
      const noiseW = Number(inf.noise_w) || 0.8

      const feeds = {
        input: new ort.Tensor('int64', ids, [1, ids.length]),
        input_lengths: new ort.Tensor('int64', BigInt64Array.from([BigInt(ids.length)]), [1]),
        scales: new ort.Tensor(
          'float32',
          Float32Array.from([noiseScale, lengthScale, noiseW]),
          [3]
        ),
      }
      if ((activeConfig.num_speakers || 1) > 1) {
        feeds.sid = new ort.Tensor('int64', BigInt64Array.from([0n]), [1])
      }

      const outputs = await activeSession.run(feeds)
      const genTimeMs = performance.now() - startedAt

      if (cancelledIds.has(requestId)) {
        cancelledIds.delete(requestId)
        self.postMessage({ type: 'cancelled', requestId })
        return
      }

      const outTensor = outputs.output || outputs[Object.keys(outputs)[0]]
      if (!outTensor?.data) {
        throw new Error('Piper returned empty audio tensor.')
      }

      const sampleRate = Number(activeConfig?.audio?.sample_rate) || 16000
      const { blob, duration } = float32ToWavBlob(outTensor.data, sampleRate)

      self.postMessage({
        type: 'audio',
        requestId,
        blob,
        duration,
        genTimeMs,
        sampleRate,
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
        message: err?.message || 'Piper synthesis failed.',
      })
    }
  }
})
