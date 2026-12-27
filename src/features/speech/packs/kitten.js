/**
 * Pinned pack manifest for KittenTTS Nano INT8 (Apache-2.0).
 *
 * Asset sizes verified directly against Hugging Face API (2026-12-24):
 * - onnx/model_quantized.onnx: 23,792,492 bytes (22.7 MiB)
 * - tokenizer.json:                 4,468 bytes
 * - tokenizer_config.json:            113 bytes
 * - config.json:                       97 bytes
 * - voices/expr-voice-*.bin:        1,024 bytes each (256 float32 style vector)
 *
 * Note: `@kittentts/web` returns 404 on npm. Kitten Nano uses `style_text_to_speech_2`
 * natively supported by the already-installed `@huggingface/transformers` package —
 * zero extra npm dependencies and zero runtime duplication with Kokoro.
 */
export const DEFAULT_KITTEN_VOICE = 'expr-voice-2-f'

export const KITTEN_MODEL_ID = 'onnx-community/kitten-tts-nano-0.1-ONNX'
export const KITTEN_REVISION = 'kitten-tts-nano-0.1-int8'

const BASE_URL = `https://huggingface.co/${KITTEN_MODEL_ID}/resolve/main`

export const KITTEN_VOICES = [
  { id: 'expr-voice-2-f', label: 'Nano F2', detail: 'INT8 · Lightweight (24 kHz)' },
  { id: 'expr-voice-2-m', label: 'Nano M2', detail: 'INT8 · Lightweight (24 kHz)' },
  { id: 'expr-voice-3-f', label: 'Nano F3', detail: 'INT8 · Lightweight (24 kHz)' },
  { id: 'expr-voice-3-m', label: 'Nano M3', detail: 'INT8 · Lightweight (24 kHz)' },
  { id: 'expr-voice-4-f', label: 'Nano F4', detail: 'INT8 · Lightweight (24 kHz)' },
  { id: 'expr-voice-4-m', label: 'Nano M4', detail: 'INT8 · Lightweight (24 kHz)' },
  { id: 'expr-voice-5-f', label: 'Nano F5', detail: 'INT8 · Lightweight (24 kHz)' },
  { id: 'expr-voice-5-m', label: 'Nano M5', detail: 'INT8 · Lightweight (24 kHz)' },
]

export function getKittenVoice(voiceId = DEFAULT_KITTEN_VOICE) {
  return KITTEN_VOICES.find((v) => v.id === voiceId) || KITTEN_VOICES[0]
}

export function getKittenVoiceUrl(voiceId = DEFAULT_KITTEN_VOICE) {
  const voice = getKittenVoice(voiceId)
  return `${BASE_URL}/voices/${voice.id}.bin`
}

export function getKittenPackManifest() {
  return {
    id: 'kitten-nano-int8',
    engine: 'kitten',
    modelId: KITTEN_MODEL_ID,
    revision: KITTEN_REVISION,
    approxMb: 23,
    license: 'Apache-2.0 (KittenML/kitten-tts-nano-0.1)',
    files: [
      {
        name: 'config.json',
        url: `${BASE_URL}/config.json`,
        sizeBytes: 97,
        minBytes: 20,
        contentType: 'application/json',
        required: true,
      },
      {
        name: 'tokenizer.json',
        url: `${BASE_URL}/tokenizer.json`,
        sizeBytes: 4_468,
        minBytes: 500,
        contentType: 'application/json',
        required: true,
      },
      {
        name: 'tokenizer_config.json',
        url: `${BASE_URL}/tokenizer_config.json`,
        sizeBytes: 113,
        minBytes: 20,
        contentType: 'application/json',
        required: true,
      },
      {
        name: 'onnx/model_quantized.onnx',
        url: `${BASE_URL}/onnx/model_quantized.onnx`,
        sizeBytes: 23_792_492,
        minBytes: 1_000_000,
        contentType: 'application/octet-stream',
        required: true,
      },
      ...KITTEN_VOICES.map((v) => ({
        name: `voices/${v.id}.bin`,
        url: `${BASE_URL}/voices/${v.id}.bin`,
        sizeBytes: 1_024,
        minBytes: 1_024,
        contentType: 'application/octet-stream',
        required: true,
      })),
    ],
  }
}
