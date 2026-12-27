/**
 * Pinned pack catalog for Piper TTS voices across Low / Medium / High quality tiers.
 *
 * Asset URLs, sample rates, and byte sizes verified directly against the
 * Hugging Face API for rhasspy/piper-voices (2026-12-25).
 *
 * Because each ONNX binary (~60–115 MB) exceeds Cloudflare Pages' 25 MiB single-file
 * limit, voices are NEVER bundled in public/ and download on demand into the user's
 * browser Cache Storage via packStore.
 */
export const DEFAULT_PIPER_VOICE = 'en_US-amy-low'

export const PIPER_REVISION = '2024-09-piper-voices-v1'

export const PIPER_QUALITY_LABELS = {
  low: 'Low (16 kHz)',
  medium: 'Medium (22 kHz)',
  high: 'High (22 kHz)',
}

const HF_BASE = 'https://huggingface.co/rhasspy/piper-voices/resolve/main'
const DEFAULT_LICENSE = 'See rhasspy/piper-voices MODEL_CARD'

function makePiperEntry({
  speaker,
  label,
  accent,
  gender,
  quality,
  sampleRate,
  onnxPath,
  onnxSize,
  jsonPath,
  jsonSize,
}) {
  const id = `${onnxPath.split('/').pop().replace(/\.onnx$/, '')}`
  const approxMb = Math.round(onnxSize / (1024 * 1024))
  return {
    id,
    speaker,
    label,
    detail: `${accent} · ${quality[0].toUpperCase()}${quality.slice(1)} (${Math.round(sampleRate / 100) / 10} kHz)`,
    accent,
    gender,
    quality,
    sampleRate,
    approxMb,
    license: DEFAULT_LICENSE,
    files: [
      {
        name: `${id}.onnx`,
        url: `${HF_BASE}/${onnxPath}`,
        sizeBytes: onnxSize,
        minBytes: 1_000_000,
        contentType: 'application/octet-stream',
        required: true,
      },
      {
        name: `${id}.onnx.json`,
        url: `${HF_BASE}/${jsonPath}`,
        sizeBytes: jsonSize,
        minBytes: 100,
        contentType: 'application/json',
        required: true,
      },
    ],
  }
}

export const PIPER_VOICES = [
  makePiperEntry({
    speaker: 'amy',
    label: 'Amy',
    accent: 'US English',
    gender: 'Female',
    quality: 'low',
    sampleRate: 16000,
    onnxPath: 'en/en_US/amy/low/en_US-amy-low.onnx',
    onnxSize: 63_104_526,
    jsonPath: 'en/en_US/amy/low/en_US-amy-low.onnx.json',
    jsonSize: 4_164,
  }),
  makePiperEntry({
    speaker: 'amy',
    label: 'Amy',
    accent: 'US English',
    gender: 'Female',
    quality: 'medium',
    sampleRate: 22050,
    onnxPath: 'en/en_US/amy/medium/en_US-amy-medium.onnx',
    onnxSize: 63_221_984,
    jsonPath: 'en/en_US/amy/medium/en_US-amy-medium.onnx.json',
    jsonSize: 6_289,
  }),
  makePiperEntry({
    speaker: 'lessac',
    label: 'Lessac',
    accent: 'US English',
    gender: 'Female',
    quality: 'low',
    sampleRate: 16000,
    onnxPath: 'en/en_US/lessac/low/en_US-lessac-low.onnx',
    onnxSize: 63_201_294,
    jsonPath: 'en/en_US/lessac/low/en_US-lessac-low.onnx.json',
    jsonSize: 4_882,
  }),
  makePiperEntry({
    speaker: 'lessac',
    label: 'Lessac',
    accent: 'US English',
    gender: 'Female',
    quality: 'medium',
    sampleRate: 22050,
    onnxPath: 'en/en_US/lessac/medium/en_US-lessac-medium.onnx',
    onnxSize: 63_201_294,
    jsonPath: 'en/en_US/lessac/medium/en_US-lessac-medium.onnx.json',
    jsonSize: 4_885,
  }),
  makePiperEntry({
    speaker: 'lessac',
    label: 'Lessac',
    accent: 'US English',
    gender: 'Female',
    quality: 'high',
    sampleRate: 22050,
    onnxPath: 'en/en_US/lessac/high/en_US-lessac-high.onnx',
    onnxSize: 113_895_201,
    jsonPath: 'en/en_US/lessac/high/en_US-lessac-high.onnx.json',
    jsonSize: 4_883,
  }),
  makePiperEntry({
    speaker: 'ryan',
    label: 'Ryan',
    accent: 'US English',
    gender: 'Male',
    quality: 'low',
    sampleRate: 16000,
    onnxPath: 'en/en_US/ryan/low/en_US-ryan-low.onnx',
    onnxSize: 63_104_526,
    jsonPath: 'en/en_US/ryan/low/en_US-ryan-low.onnx.json',
    jsonSize: 4_165,
  }),
  makePiperEntry({
    speaker: 'ryan',
    label: 'Ryan',
    accent: 'US English',
    gender: 'Male',
    quality: 'medium',
    sampleRate: 22050,
    onnxPath: 'en/en_US/ryan/medium/en_US-ryan-medium.onnx',
    onnxSize: 63_221_984,
    jsonPath: 'en/en_US/ryan/medium/en_US-ryan-medium.onnx.json',
    jsonSize: 6_382,
  }),
  makePiperEntry({
    speaker: 'ryan',
    label: 'Ryan',
    accent: 'US English',
    gender: 'Male',
    quality: 'high',
    sampleRate: 22050,
    onnxPath: 'en/en_US/ryan/high/en_US-ryan-high.onnx',
    onnxSize: 120_786_792,
    jsonPath: 'en/en_US/ryan/high/en_US-ryan-high.onnx.json',
    jsonSize: 4_166,
  }),
  makePiperEntry({
    speaker: 'joe',
    label: 'Joe',
    accent: 'US English',
    gender: 'Male',
    quality: 'medium',
    sampleRate: 22050,
    onnxPath: 'en/en_US/joe/medium/en_US-joe-medium.onnx',
    onnxSize: 63_221_984,
    jsonPath: 'en/en_US/joe/medium/en_US-joe-medium.onnx.json',
    jsonSize: 6_284,
  }),
  makePiperEntry({
    speaker: 'kathleen',
    label: 'Kathleen',
    accent: 'US English',
    gender: 'Female',
    quality: 'low',
    sampleRate: 16000,
    onnxPath: 'en/en_US/kathleen/low/en_US-kathleen-low.onnx',
    onnxSize: 63_104_526,
    jsonPath: 'en/en_US/kathleen/low/en_US-kathleen-low.onnx.json',
    jsonSize: 4_169,
  }),
  makePiperEntry({
    speaker: 'kathleen',
    label: 'Kathleen',
    accent: 'US English',
    gender: 'Female',
    quality: 'medium',
    sampleRate: 22050,
    onnxPath: 'en/en_US/kathleen/medium/en_US-kathleen-medium.onnx',
    onnxSize: 63_221_984,
    jsonPath: 'en/en_US/kathleen/medium/en_US-kathleen-medium.onnx.json',
    jsonSize: 6_285,
  }),
  makePiperEntry({
    speaker: 'kristin',
    label: 'Kristin',
    accent: 'US English',
    gender: 'Female',
    quality: 'medium',
    sampleRate: 22050,
    onnxPath: 'en/en_US/kristin/medium/en_US-kristin-medium.onnx',
    onnxSize: 63_531_379,
    jsonPath: 'en/en_US/kristin/medium/en_US-kristin-medium.onnx.json',
    jsonSize: 4_968,
  }),
  makePiperEntry({
    speaker: 'alan',
    label: 'Alan',
    accent: 'UK English',
    gender: 'Male',
    quality: 'low',
    sampleRate: 16000,
    onnxPath: 'en/en_GB/alan/low/en_GB-alan-low.onnx',
    onnxSize: 63_104_526,
    jsonPath: 'en/en_GB/alan/low/en_GB-alan-low.onnx.json',
    jsonSize: 4_170,
  }),
  makePiperEntry({
    speaker: 'alan',
    label: 'Alan',
    accent: 'UK English',
    gender: 'Male',
    quality: 'medium',
    sampleRate: 22050,
    onnxPath: 'en/en_GB/alan/medium/en_GB-alan-medium.onnx',
    onnxSize: 63_221_984,
    jsonPath: 'en/en_GB/alan/medium/en_GB-alan-medium.onnx.json',
    jsonSize: 6_251,
  }),
  makePiperEntry({
    speaker: 'cori',
    label: 'Cori',
    accent: 'UK English',
    gender: 'Female',
    quality: 'medium',
    sampleRate: 22050,
    onnxPath: 'en/en_GB/cori/medium/en_GB-cori-medium.onnx',
    onnxSize: 63_221_984,
    jsonPath: 'en/en_GB/cori/medium/en_GB-cori-medium.onnx.json',
    jsonSize: 6_354,
  }),
  makePiperEntry({
    speaker: 'cori',
    label: 'Cori',
    accent: 'UK English',
    gender: 'Female',
    quality: 'high',
    sampleRate: 22050,
    onnxPath: 'en/en_GB/cori/high/en_GB-cori-high.onnx',
    onnxSize: 114_219_352,
    jsonPath: 'en/en_GB/cori/high/en_GB-cori-high.onnx.json',
    jsonSize: 4_963,
  }),
  makePiperEntry({
    speaker: 'alba',
    label: 'Alba',
    accent: 'UK English',
    gender: 'Female',
    quality: 'medium',
    sampleRate: 22050,
    onnxPath: 'en/en_GB/alba/medium/en_GB-alba-medium.onnx',
    onnxSize: 63_221_984,
    jsonPath: 'en/en_GB/alba/medium/en_GB-alba-medium.onnx.json',
    jsonSize: 6_295,
  }),
]

export const PIPER_SPEAKERS = Array.from(
  new Map(
    PIPER_VOICES.map((v) => [
      v.speaker,
      { id: v.speaker, label: v.label, accent: v.accent, gender: v.gender },
    ])
  ).values()
)

export function getPiperVoice(voiceId = DEFAULT_PIPER_VOICE) {
  return PIPER_VOICES.find((v) => v.id === voiceId) || PIPER_VOICES[0]
}

export function getPiperQualitiesForSpeaker(speaker) {
  const order = { low: 0, medium: 1, high: 2 }
  return PIPER_VOICES.filter((v) => v.speaker === speaker)
    .sort((a, b) => order[a.quality] - order[b.quality])
    .map((v) => ({
      quality: v.quality,
      label: PIPER_QUALITY_LABELS[v.quality] || v.quality,
      voiceId: v.id,
      approxMb: v.approxMb,
    }))
}

export function resolvePiperVoiceId(speaker, preferredQuality = 'medium') {
  const candidates = PIPER_VOICES.filter((v) => v.speaker === speaker)
  if (candidates.length === 0) return DEFAULT_PIPER_VOICE
  const exact = candidates.find((v) => v.quality === preferredQuality)
  if (exact) return exact.id
  const med = candidates.find((v) => v.quality === 'medium')
  if (med) return med.id
  return candidates[0].id
}

export function getPiperPackManifest(voiceId = DEFAULT_PIPER_VOICE) {
  const voice = getPiperVoice(voiceId)
  return {
    id: `piper-${voice.id}`,
    engine: 'piper',
    voiceId: voice.id,
    revision: PIPER_REVISION,
    approxMb: voice.approxMb,
    license: voice.license,
    files: voice.files,
  }
}
