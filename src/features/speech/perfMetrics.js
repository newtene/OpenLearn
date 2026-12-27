/**
 * Lightweight synthesis performance tracker and adaptive lookahead calculator.
 *
 * Tracks Real-Time Factor (RTF = generationTimeSec / audioDurationSec):
 * - RTF < 1.0 means synthesis runs faster than playback.
 * - RTF > 1.0 means synthesis lags behind playback, so lookahead widens to prevent stalls.
 */
const MAX_SAMPLES = 12
const MIN_LOOKAHEAD = 2
const MAX_LOOKAHEAD = 5

export function computeLookahead(avgRtf, backend = 'wasm') {
  if (!Number.isFinite(avgRtf) || avgRtf <= 0) {
    return backend === 'webgpu' ? 2 : 3
  }
  if (avgRtf <= 0.5) return 2
  if (avgRtf <= 1.0) return 3
  if (avgRtf <= 1.5) return 4
  return MAX_LOOKAHEAD
}

function median(values) {
  if (!values.length) return null
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid]
}

export function createPerfMetrics() {
  const samples = []
  let backend = null
  let dtype = null
  let numThreads = 1
  let fallbackReason = ''
  let lastFirstAudioMs = null
  let lastColdInitMs = null
  let lastSwitchLatencyMs = null
  let stallCount = 0
  let cacheHits = 0
  let cacheMisses = 0
  let cancelledCount = 0

  function setBackendInfo(info = {}) {
    if (info.backend) backend = info.backend
    if (info.dtype) dtype = info.dtype
    if (Number.isFinite(info.numThreads)) numThreads = Math.max(1, info.numThreads)
    if (typeof info.fallbackReason === 'string') fallbackReason = info.fallbackReason
  }

  function recordCacheHit() {
    cacheHits += 1
  }

  function recordCancel() {
    cancelledCount += 1
  }

  function recordFirstAudio(ms) {
    if (Number.isFinite(ms) && ms >= 0) {
      lastFirstAudioMs = Math.round(ms)
    }
  }

  function recordColdInit(ms) {
    if (Number.isFinite(ms) && ms >= 0) {
      lastColdInitMs = Math.round(ms)
    }
  }

  function recordSwitchLatency(ms) {
    if (Number.isFinite(ms) && ms >= 0) {
      lastSwitchLatencyMs = Math.round(ms)
    }
  }

  function recordStall() {
    stallCount += 1
  }

  function recordSynthesis({ textChars = 0, genTimeMs = 0, audioDurationSec = 0, priority = 'background' }) {
    cacheMisses += 1
    const safeGenMs = Math.max(0, Number(genTimeMs) || 0)
    const safeDuration = Math.max(0, Number(audioDurationSec) || 0)
    const rtf = safeDuration > 0 ? safeGenMs / 1000 / safeDuration : null

    if (rtf !== null && Number.isFinite(rtf)) {
      samples.push({
        textChars: Math.max(0, Number(textChars) || 0),
        genTimeMs: Math.round(safeGenMs),
        audioDurationSec: safeDuration,
        rtf,
        priority,
        timestamp: Date.now(),
      })
      if (samples.length > MAX_SAMPLES) samples.shift()
    }
  }

  function getSnapshot() {
    const rtfValues = samples.map((s) => s.rtf)
    const medianRtf = median(rtfValues)
    const avgRtf =
      rtfValues.length > 0 ? rtfValues.reduce((sum, v) => sum + v, 0) / rtfValues.length : null
    const avgGenMs =
      samples.length > 0 ? samples.reduce((sum, s) => sum + s.genTimeMs, 0) / samples.length : null
    const totalLookups = cacheHits + cacheMisses
    const lookahead = Math.max(
      MIN_LOOKAHEAD,
      Math.min(MAX_LOOKAHEAD, computeLookahead(medianRtf, backend || 'wasm'))
    )

    return {
      backend,
      dtype,
      numThreads,
      fallbackReason,
      sampleCount: samples.length,
      medianRtf: medianRtf !== null ? Number(medianRtf.toFixed(2)) : null,
      avgRtf: avgRtf !== null ? Number(avgRtf.toFixed(2)) : null,
      avgGenMs: avgGenMs !== null ? Math.round(avgGenMs) : null,
      lastFirstAudioMs,
      lastColdInitMs,
      lastSwitchLatencyMs,
      stallCount,
      cacheHits,
      cacheMisses,
      cacheHitRate: totalLookups > 0 ? Number((cacheHits / totalLookups).toFixed(2)) : 0,
      cancelledCount,
      lookahead,
    }
  }

  function reset() {
    samples.length = 0
    lastFirstAudioMs = null
    lastColdInitMs = null
    lastSwitchLatencyMs = null
    stallCount = 0
    cacheHits = 0
    cacheMisses = 0
    cancelledCount = 0
  }

  return {
    setBackendInfo,
    recordCacheHit,
    recordCancel,
    recordFirstAudio,
    recordColdInit,
    recordSwitchLatency,
    recordStall,
    recordSynthesis,
    getSnapshot,
    reset,
  }
}
