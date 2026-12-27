import './_alias.js'
import test from 'node:test'
import assert from 'node:assert/strict'

const {
  DEFAULT_PREFERENCES,
  buildExportPayload,
  sanitizePreferences,
  validateBackupPayload,
} = await import('@/features/store/schema.js')
const { createEmptySnapshot } = await import('@/features/store/schema.js')

test('preferences accept piper and kitten engines and validate independent per-source voice IDs', () => {
  const prefs = sanitizePreferences({
    speechEngine: 'piper',
    piperVoice: 'en_US-amy-low',
    kittenVoice: 'expr-voice-3-m',
    kokoroVoice: 'am_michael',
    geminiVoice: 'Puck',
    voiceURI: 'local-en-us',
  })

  assert.equal(prefs.speechEngine, 'piper')
  assert.equal(prefs.piperVoice, 'en_US-amy-low')
  assert.equal(prefs.kittenVoice, 'expr-voice-3-m')
  assert.equal(prefs.kokoroVoice, 'am_michael')
  assert.equal(prefs.geminiVoice, 'Puck')
  assert.equal(prefs.voiceURI, 'local-en-us')

  // Invalid voice IDs safely fall back to catalog defaults
  const sanitized = sanitizePreferences({
    speechEngine: 'bogus',
    piperVoice: 'unknown-voice',
    kittenVoice: 'invalid-id',
  })
  assert.equal(sanitized.speechEngine, 'piper')
  assert.equal(sanitized.piperVoice, DEFAULT_PREFERENCES.piperVoice)
  assert.equal(sanitized.kittenVoice, DEFAULT_PREFERENCES.kittenVoice)
})

test('export/import round-trip preserves independent voice preferences without secrets', () => {
  const snap = createEmptySnapshot()
  snap.preferences = sanitizePreferences({
    speechEngine: 'kitten',
    piperVoice: 'en_US-amy-low',
    kittenVoice: 'expr-voice-2-m',
    kokoroVoice: 'bf_emma',
    geminiVoice: 'Aoede',
    geminiModel: 'gemini-3.8-flash-lite-tts',
    rate: 1.5,
  })
  const payload = buildExportPayload(snap, new Date('2026-12-24T00:00:00.000Z'))
  const json = JSON.stringify(payload)
  assert.equal(json.includes('AIza'), false)
  assert.equal(json.includes('geminiApiKey'), false)

  const check = validateBackupPayload(json)
  assert.equal(check.ok, true)
  assert.equal(check.snapshot.preferences.speechEngine, 'kitten')
  assert.equal(check.snapshot.preferences.kittenVoice, 'expr-voice-2-m')
  assert.equal(check.snapshot.preferences.kokoroVoice, 'bf_emma')
  assert.equal(check.snapshot.preferences.rate, 1.5)
})
