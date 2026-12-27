/**
 * Shared audio encoding, phonemization, and waveform utilities for local ONNX TTS workers
 * (Piper and Kitten). Pure JS except optional dynamic phonemizer import.
 */

const PUNCT_SPLIT_RE = /(\s*[;:,.!?—–…"«»“”()]+\s*)/g

function writeAscii(view, offset, str) {
  for (let i = 0; i < str.length; i += 1) {
    view.setUint8(offset + i, str.charCodeAt(i))
  }
}

/**
 * Converts a Float32Array waveform (range roughly [-1, 1]) to a 16-bit mono PCM WAV Blob.
 * Returns { blob, duration }.
 */
export function float32ToWavBlob(samples, sampleRate = 24000) {
  const safeRate = Number(sampleRate) > 0 ? Math.round(Number(sampleRate)) : 24000
  const length = samples?.length || 0
  const dataSize = length * 2
  const buffer = new ArrayBuffer(44 + dataSize)
  const view = new DataView(buffer)

  writeAscii(view, 0, 'RIFF')
  view.setUint32(4, 36 + dataSize, true)
  writeAscii(view, 8, 'WAVE')
  writeAscii(view, 12, 'fmt ')
  view.setUint32(16, 16, true) // PCM fmt chunk size
  view.setUint16(20, 1, true) // linear PCM
  view.setUint16(22, 1, true) // mono
  view.setUint32(24, safeRate, true)
  view.setUint32(28, safeRate * 2, true) // byte rate
  view.setUint16(32, 2, true) // block align
  view.setUint16(34, 16, true) // bits per sample
  writeAscii(view, 36, 'data')
  view.setUint32(40, dataSize, true)

  let offset = 44
  for (let i = 0; i < length; i += 1) {
    const s = Math.max(-1, Math.min(1, Number(samples[i]) || 0))
    const int16 = s < 0 ? Math.round(s * 0x8000) : Math.round(s * 0x7fff)
    view.setInt16(offset, int16, true)
    offset += 2
  }

  return {
    blob: new Blob([buffer], { type: 'audio/wav' }),
    duration: safeRate > 0 ? length / safeRate : 0,
  }
}

export function computeRmsEnergy(samples) {
  if (!samples || samples.length === 0) return 0
  let sumSq = 0
  for (let i = 0; i < samples.length; i += 1) {
    const v = Number(samples[i])
    if (!Number.isFinite(v)) return NaN
    sumSq += v * v
  }
  return Math.sqrt(sumSq / samples.length)
}

/**
 * Light text normalization for educational prose (units, smart quotes, whitespace).
 */
export function normalizeTextForSpeech(raw) {
  return String(raw || '')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\u2014|\u2013/g, ', ')
    .replace(/\s+/g, ' ')
    .replace(/\bDr\.(?=\s+[A-Z])/g, 'Doctor')
    .replace(/\bMr\.(?=\s+[A-Z])/g, 'Mister')
    .replace(/\bMrs\.(?=\s+[A-Z])/g, 'Missus')
    .replace(/\bMs\.(?=\s+[A-Z])/g, 'Miss')
    .replace(/\betc\./gi, 'etcetera')
    .trim()
}

/**
 * Phonemizes text via espeak-ng WASM (the `phonemizer` package already installed
 * by kokoro-js) while keeping punctuation marks intact for natural pauses.
 */
export async function phonemizePreservingPunctuation(text, lang = 'en-us', phonemizeFn = null) {
  const clean = normalizeTextForSpeech(text)
  if (!clean) return ''

  let fn = phonemizeFn
  if (!fn) {
    const mod = await import('phonemizer')
    fn = mod.phonemize
  }

  const segments = []
  let lastIndex = 0
  for (const match of clean.matchAll(PUNCT_SPLIT_RE)) {
    const idx = match.index ?? 0
    if (idx > lastIndex) {
      segments.push({ isPunct: false, text: clean.slice(lastIndex, idx) })
    }
    if (match[0].length > 0) {
      segments.push({ isPunct: true, text: match[0] })
    }
    lastIndex = idx + match[0].length
  }
  if (lastIndex < clean.length) {
    segments.push({ isPunct: false, text: clean.slice(lastIndex) })
  }

  const parts = []
  for (const seg of segments) {
    if (seg.isPunct) {
      parts.push(seg.text)
    } else {
      const trimmed = seg.text.trim()
      if (!trimmed) continue
      const out = await fn(trimmed, lang)
      parts.push(Array.isArray(out) ? out.join(' ') : String(out || ''))
    }
  }

  return parts.join('').replace(/\s+/g, ' ').trim()
}

/**
 * Encodes an IPA phoneme string into Piper VITS BigInt64 input IDs:
 * [BOS('^'), PAD('_'), ...each symbol interleaved with PAD('_'), EOS('$')]
 */
export function encodePiperPhonemeIds(phonemeStr, phonemeIdMap, phonemeMap = null) {
  const bosIds = phonemeIdMap['^'] || [1]
  const eosIds = phonemeIdMap['$'] || [2]
  const padIds = phonemeIdMap['_'] || [0]

  const ids = [...bosIds, ...padIds]
  const normalized = String(phonemeStr || '').normalize('NFD')

  for (const ch of Array.from(normalized)) {
    const mapped = phonemeMap?.[ch]
    const symbols = Array.isArray(mapped) ? mapped : [ch]
    for (const sym of symbols) {
      const symIds = phonemeIdMap[sym]
      if (!symIds) continue
      ids.push(...symIds, ...padIds)
    }
  }

  ids.push(...eosIds)
  return BigInt64Array.from(ids.map((n) => BigInt(n)))
}

/**
 * Encodes an IPA phoneme string into KittenTTS / StyleTTS2 BigInt64 token IDs:
 * [BOS('$'=0), ...vocab[ch], EOS('$'=0)]
 */
export function encodeKittenTokenIds(phonemeStr, vocab) {
  const bosId = typeof vocab?.['$'] === 'number' ? vocab['$'] : 0
  const ids = [bosId]
  for (const ch of Array.from(String(phonemeStr || ''))) {
    const id = vocab?.[ch]
    if (typeof id === 'number') {
      ids.push(id)
    }
  }
  ids.push(bosId)
  return BigInt64Array.from(ids.map((n) => BigInt(n)))
}
