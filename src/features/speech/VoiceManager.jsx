import EquationModeSelect from './EquationModeSelect.jsx'
import React, { useCallback, useEffect, useState } from 'react'
import { Download, Trash2, Check, AlertCircle, X, Volume2, Eye, EyeOff, KeyRound } from 'lucide-react'
import {
  KOKORO_APPROX_MB,
  deleteModelCache,
  formatBytes,
  getModelCacheInfo,
} from '@/features/speech/modelCache.js'
import {
  DEFAULT_KOKORO_VOICE,
  KOKORO_VOICES,
  defaultKokoroAdapter,
} from '@/features/speech/kokoroAdapter.js'
import {
  DEFAULT_GEMINI_MODEL,
  DEFAULT_GEMINI_VOICE,
  GEMINI_TTS_MODELS,
  GEMINI_VOICES,
  clearGeminiApiKey,
  getGeminiApiKey,
  setGeminiApiKey,
} from '@/features/speech/geminiTtsAdapter.js'
import {
  DEFAULT_PIPER_VOICE,
  PIPER_SPEAKERS,
  getPiperQualitiesForSpeaker,
  getPiperVoice,
  resolvePiperVoiceId,
} from '@/features/speech/packs/piper.js'
import {
  DEFAULT_KITTEN_VOICE,
  KITTEN_VOICES,
  getKittenVoice,
} from '@/features/speech/packs/kitten.js'
import { defaultKittenAdapter } from '@/features/speech/kittenAdapter.js'
import { defaultPiperAdapter } from '@/features/speech/piperAdapter.js'
import { createBrowserSpeechAdapter } from '@/features/speech/speechAdapter.js'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'
import { useStudy } from '@/features/store/studyContext.jsx'

/**
 * Download confirmation for a selected local voice pack.
 */
export function VoiceDownloadPrompt({
  sourceLabel,
  approxMb = 0,
  downloading = false,
  progress = null,
  error = '',
  webgpuAvailable = false,
  onDownload,
  onUseSystem,
  onClose,
  sourcePicker = null,
}) {
  const sizeLabel = approxMb ? `~${approxMb} MB` : ''
  const pct = progress?.percent || 0
  const sizeLine =
    progress?.total > 0
      ? `${formatBytes(progress.loaded)} / ${formatBytes(progress.total)}`
      : sizeLabel

  return (
    <div
      role="region"
      aria-label="Read aloud setup"
      className="fixed bottom-0 left-0 right-0 z-30 bg-[var(--panel)] border-t border-[var(--line-strong)] px-4 py-4 pb-safe no-print"
    >
      <div className="max-w-[760px] mx-auto space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-[var(--text-strong)]">
              <Volume2 className="inline w-4 h-4 mr-2" aria-hidden="true" />
              Set up {sourceLabel}
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1">Download once for offline listening.</p>
          </div>
          <div className="flex items-center gap-2">
            {sourcePicker}
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Cancel voice download"
                className="p-2 min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-[var(--muted)] hover:text-[var(--text-strong)]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {downloading && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[var(--muted)] tabular-nums">
              <span>Downloading voice engine…</span>
              <span>
                {pct}%{sizeLine && ` (${sizeLine})`}
              </span>
            </div>
            <div
              className="h-2 rounded-full bg-hover overflow-hidden"
              role="progressbar"
              aria-label="Voice engine download progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
            >
              <div
                className="h-full bg-[var(--accent)] transition-[width] duration-200"
                style={{ width: `${Math.max(4, pct)}%` }}
              />
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 text-xs text-[var(--error)]"
          >
            <AlertCircle className="w-4 h-4 text-[var(--error)] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={downloading}
            onClick={onDownload}
            className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-lg bg-[var(--text-strong)] text-[var(--canvas)] text-sm font-medium hover:opacity-90 disabled:opacity-60 transition-opacity"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            {downloading ? `Downloading ${sourceLabel}…` : `${error ? 'Retry' : 'Download'} ${sourceLabel}`}
            {sizeLabel && !downloading && <span className="font-mono text-xs">{sizeLabel}{webgpuAvailable ? ' (GPU)' : ''}</span>}
          </button>
          {onUseSystem && (
            <button
              type="button"
              onClick={onUseSystem}
              className="px-3.5 min-h-[42px] rounded-lg hover:bg-hover text-xs font-medium text-[var(--text-strong)]"
            >
              Use system voices
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * Settings section for managing the cached Kokoro neural voice model and engine preference.
 */
export function VoiceEngineSettings() {
  const { snapshot, dispatch } = useStudy()
  const [cacheInfo, setCacheInfo] = useState({ cached: false, fileCount: 0, sizeBytes: 0, loading: true })
  const [audioCacheInfo, setAudioCacheInfo] = useState({ count: 0, sizeBytes: 0, maxBytes: 50 * 1024 * 1024, loading: true })
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [notice, setNotice] = useState('')
  const [geminiKeyInput, setGeminiKeyInput] = useState(() => getGeminiApiKey())
  const [hasSavedGeminiKey, setHasSavedGeminiKey] = useState(() => Boolean(getGeminiApiKey()))
  const [showGeminiKey, setShowGeminiKey] = useState(false)

  const prefs = snapshot?.preferences || {}
  const engine = prefs.speechEngine || 'piper'
  const kokoroVoice = prefs.kokoroVoice || DEFAULT_KOKORO_VOICE
  const piperVoice = prefs.piperVoice || DEFAULT_PIPER_VOICE
  const kittenVoice = prefs.kittenVoice || DEFAULT_KITTEN_VOICE
  const systemVoiceURI = prefs.voiceURI || ''
  const currentPiper = getPiperVoice(piperVoice)
  const currentKitten = getKittenVoice(kittenVoice)
  const piperQualities = getPiperQualitiesForSpeaker(currentPiper.speaker)
  const geminiVoice = prefs.geminiVoice || DEFAULT_GEMINI_VOICE
  const geminiModel = prefs.geminiModel || DEFAULT_GEMINI_MODEL
  const [piperPackStatus, setPiperPackStatus] = useState({ installed: false, sizeBytes: 0, loading: true })
  const [kittenPackStatus, setKittenPackStatus] = useState({ installed: false, sizeBytes: 0, loading: true })
  const [systemVoices, setSystemVoices] = useState([])

  useEffect(() => {
    const sys = createBrowserSpeechAdapter()
    const syncVoices = () => setSystemVoices(sys.getLocalVoices())
    syncVoices()
    return sys.onVoicesChanged(syncVoices)
  }, [])

  const refreshPiperStatus = useCallback(async () => {
    const status = await defaultPiperAdapter.probe(piperVoice)
    setPiperPackStatus({ ...status, loading: false })
  }, [piperVoice])

  const refreshKittenStatus = useCallback(async () => {
    const status = await defaultKittenAdapter.probe()
    setKittenPackStatus({ ...status, loading: false })
  }, [])

  useEffect(() => {
    refreshPiperStatus()
  }, [refreshPiperStatus])

  useEffect(() => {
    refreshKittenStatus()
  }, [refreshKittenStatus])

  const handleDeletePiperPack = async () => {
    await defaultPiperAdapter.removePack(piperVoice)
    setNotice(`Removed Piper ${currentPiper.label} (${currentPiper.quality}) from this browser.`)
    refreshPiperStatus()
  }

  const handleDeleteKittenPack = async () => {
    await defaultKittenAdapter.removePack()
    setNotice('Removed Kitten Nano voice pack from this browser.')
    refreshKittenStatus()
  }

  const refreshCache = useCallback(async () => {
    const [info, audioInfo] = await Promise.all([
      getModelCacheInfo(),
      defaultKokoroAdapter.getAudioCacheStats(),
    ])
    setCacheInfo({ ...info, loading: false })
    setAudioCacheInfo({ ...audioInfo, loading: false })
  }, [])

  useEffect(() => {
    refreshCache()
  }, [refreshCache])

  const handleDelete = async () => {
    defaultKokoroAdapter.dispose()
    await deleteModelCache()
    setConfirmDelete(false)
    setNotice('Downloaded voice model deleted from this browser.')
    refreshCache()
  }

  const handleClearAudioCache = async () => {
    await defaultKokoroAdapter.clearAudioCache()
    setNotice('Cached narration clips cleared.')
    refreshCache()
  }

  const handleSaveGeminiKey = () => {
    const clean = geminiKeyInput.trim()
    setGeminiApiKey(clean)
    setHasSavedGeminiKey(Boolean(clean))
    setNotice(clean ? 'Gemini API key saved locally in this browser.' : 'Gemini API key removed.')
  }

  useEffect(() => {
    const syncKey = () => {
      const next = getGeminiApiKey()
      setGeminiKeyInput(next)
      setHasSavedGeminiKey(Boolean(next))
    }
    window.addEventListener('apiKeyUpdated', syncKey)
    window.addEventListener('storage', syncKey)
    return () => {
      window.removeEventListener('apiKeyUpdated', syncKey)
      window.removeEventListener('storage', syncKey)
    }
  }, [])

  const handleClearGeminiKey = () => {
    clearGeminiApiKey()
    setGeminiKeyInput('')
    setHasSavedGeminiKey(false)
    setNotice('Gemini API key removed from this browser.')
  }

  const sourceOptions = [
    FEATURE_FLAGS.speechPiper && { id: 'piper', label: 'Piper' },
    FEATURE_FLAGS.speechKitten && { id: 'kitten', label: 'Kitten' },
    FEATURE_FLAGS.speechKokoro && { id: 'kokoro', label: 'Kokoro' },
    { id: 'system', label: 'System' },
    FEATURE_FLAGS.speechGemini && { id: 'gemini', label: 'Gemini API' },
    { id: 'auto', label: 'Automatic' },
  ].filter(Boolean)

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--line)]">
        <span className="text-sm text-[var(--text-strong)]">Equations</span>
        <EquationModeSelect hideLabel />
      </div>

      <div>
        <div className="text-xs font-medium text-[var(--muted)] mb-2">Preferred voice engine</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {sourceOptions.map((opt) => {
            const active = engine === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => dispatch({ type: 'SET_PREFERENCE', key: 'speechEngine', value: opt.id })}
                aria-pressed={active}
                className={`text-left rounded-lg border px-3.5 py-2.5 min-h-[44px] transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--hover)] text-[var(--text-strong)]'
                    : 'border-[var(--line)] bg-[var(--panel)] text-[var(--text)] hover:bg-[var(--hover)]'
                }`}
              >
                <span className="block text-sm font-medium truncate">{opt.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Piper voice & quality selector */}
      {FEATURE_FLAGS.speechPiper && (
        <div className="rounded-xl border-none bg-[var(--panel)] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-medium text-[var(--text-strong)]">
              Piper voices
            </h3>
            {!piperPackStatus.loading && piperPackStatus.installed && (
              <button
                type="button"
                onClick={handleDeletePiperPack}
                className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg border border-[var(--line)] hover:bg-[var(--hover)] text-[var(--error)] text-xs font-medium shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                Remove pack
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="piper-speaker-select" className="block text-xs font-medium text-[var(--muted)] mb-1">
                Speaker
              </label>
              <select
                id="piper-speaker-select"
                value={currentPiper.speaker}
                onChange={(e) =>
                  dispatch({
                    type: 'SET_PREFERENCE',
                    key: 'piperVoice',
                    value: resolvePiperVoiceId(e.target.value, currentPiper.quality),
                  })
                }
                className="w-full h-10 rounded-lg border border-[var(--line)] bg-[var(--inset)] px-2.5 text-xs text-[var(--text-strong)]"
              >
                {PIPER_SPEAKERS.map((sp) => (
                  <option key={sp.id} value={sp.id}>
                    {sp.label} ({sp.accent}, {sp.gender})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="piper-quality-select" className="block text-xs font-medium text-[var(--muted)] mb-1">
                Quality tier
              </label>
              <select
                id="piper-quality-select"
                value={currentPiper.quality}
                onChange={(e) =>
                  dispatch({
                    type: 'SET_PREFERENCE',
                    key: 'piperVoice',
                    value: resolvePiperVoiceId(currentPiper.speaker, e.target.value),
                  })
                }
                className="w-full h-10 rounded-lg border border-[var(--line)] bg-[var(--inset)] px-2.5 text-xs text-[var(--text-strong)]"
              >
                {piperQualities.map((t) => (
                  <option key={t.quality} value={t.quality}>
                    {t.label} (~{t.approxMb} MB)
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="text-[11px] text-[var(--muted)]">
            {piperPackStatus.loading
              ? 'Checking selected pack…'
              : piperPackStatus.installed
                ? `Installed offline (${formatBytes(piperPackStatus.sizeBytes)})`
                : `Not downloaded yet (~${currentPiper.approxMb} MB)`}
          </div>
        </div>
      )}

      {/* Kitten voice selector */}
      {FEATURE_FLAGS.speechKitten && (
        <div className="rounded-xl border-none bg-[var(--panel)] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-medium text-[var(--text-strong)]">
              Kitten voices
            </h3>
            {!kittenPackStatus.loading && kittenPackStatus.installed && (
              <button
                type="button"
                onClick={handleDeleteKittenPack}
                className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg border border-[var(--line)] hover:bg-[var(--hover)] text-[var(--error)] text-xs font-medium shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                Remove pack
              </button>
            )}
          </div>
          <div>
            <label htmlFor="kitten-voice-select" className="block text-xs font-medium text-[var(--muted)] mb-1">
              Voice
            </label>
            <select
              id="kitten-voice-select"
              value={currentKitten.id}
              onChange={(e) => dispatch({ type: 'SET_PREFERENCE', key: 'kittenVoice', value: e.target.value })}
              className="w-full h-10 rounded-lg border border-[var(--line)] bg-[var(--inset)] px-2.5 text-xs text-[var(--text-strong)]"
            >
              {KITTEN_VOICES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label} (24 kHz)
                </option>
              ))}
            </select>
          </div>
          <div className="text-[11px] text-[var(--muted)]">
            {kittenPackStatus.loading
              ? 'Checking pack…'
              : kittenPackStatus.installed
                ? `Installed offline (${formatBytes(kittenPackStatus.sizeBytes)})`
                : `Not downloaded yet (~${kittenPackStatus.approxMb || 23} MB)`}
          </div>
        </div>
      )}

      {/* Kokoro voice & cache selector */}
      {FEATURE_FLAGS.speechKokoro && (
        <div className="rounded-xl border-none bg-[var(--panel)] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-medium text-[var(--text-strong)]">
              Kokoro voices
            </h3>
            {cacheInfo.cached && !confirmDelete && (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg border border-[var(--line)] hover:bg-[var(--hover)] text-[var(--error)] text-xs font-medium shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                Delete
              </button>
            )}
          </div>
          <div>
            <label htmlFor="kokoro-voice-select" className="block text-xs font-medium text-[var(--muted)] mb-1">
              Voice
            </label>
            <select
              id="kokoro-voice-select"
              value={kokoroVoice}
              onChange={(e) => dispatch({ type: 'SET_PREFERENCE', key: 'kokoroVoice', value: e.target.value })}
              className="w-full h-10 rounded-lg border border-[var(--line)] bg-[var(--inset)] px-2.5 text-xs text-[var(--text-strong)]"
            >
              {KOKORO_VOICES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label} ({v.accent}, {v.gender})
                </option>
              ))}
            </select>
          </div>
          <div className="text-[11px] text-[var(--muted)]">
            {cacheInfo.loading
              ? 'Checking model cache…'
              : cacheInfo.cached
                ? `Model cached (${formatBytes(cacheInfo.sizeBytes)})`
                : `Not downloaded yet (~${KOKORO_APPROX_MB} MB)`}
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="rounded-lg border border-[var(--error)] bg-[var(--error-soft)] p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-[var(--text-strong)]">
            Remove cached Kokoro-82M voice files from this browser? You can re-download them anytime.
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="px-3 min-h-[36px] rounded-lg border border-[var(--line-strong)] bg-[var(--panel)] text-[var(--text-strong)] font-medium"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="px-3 min-h-[36px] rounded-lg bg-[var(--error)] text-[#2a090e] font-semibold"
            >
              Delete download
            </button>
          </div>
        </div>
      )}

      {/* System voice selector */}
      <div className="rounded-xl border-none bg-[var(--panel)] p-4 space-y-3">
        <h3 className="text-sm font-medium text-[var(--text-strong)]">
          System voices
        </h3>
        <div>
          <label htmlFor="system-voice-select" className="block text-xs font-medium text-[var(--muted)] mb-1">
            Voice
          </label>
          <select
            id="system-voice-select"
            value={systemVoiceURI}
            onChange={(e) => dispatch({ type: 'SET_PREFERENCE', key: 'voiceURI', value: e.target.value })}
            className="w-full h-10 rounded-lg border border-[var(--line)] bg-[var(--inset)] px-2.5 text-xs text-[var(--text-strong)]"
          >
            <option value="">Browser default</option>
            {systemVoices.map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>
                {v.name} ({v.lang})
              </option>
            ))}
          </select>
        </div>
        <div className="text-[11px] text-[var(--muted)]">
          {systemVoices.length > 0
            ? `${systemVoices.length} local voices available`
            : 'No local system voices detected'}
        </div>
      </div>

      {!audioCacheInfo.loading && audioCacheInfo.count > 0 && (
        <div className="rounded-xl border-none bg-[var(--panel)] px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-medium text-[var(--text-strong)]">
              Narration cache ({formatBytes(audioCacheInfo.sizeBytes)})
            </div>
            <div className="text-[11px] text-[var(--muted)] truncate">
              {audioCacheInfo.count} cached clips, max {formatBytes(audioCacheInfo.maxBytes)}
            </div>
          </div>
          <button
            type="button"
            onClick={handleClearAudioCache}
            className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg border border-[var(--line)] bg-transparent hover:bg-[var(--hover)] text-xs font-medium text-[var(--text-strong)] shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            Clear clips
          </button>
        </div>
      )}

      {/* Gemini API (BYOK) configuration */}
      {FEATURE_FLAGS.speechGemini && (
        <div className="rounded-xl border-none bg-[var(--panel)] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="text-sm font-medium text-[var(--text-strong)]">
              Gemini API (BYOK)
            </h3>
            {hasSavedGeminiKey && (
              <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)]">
                Key saved
              </span>
            )}
          </div>
          <a
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[var(--accent)] hover:underline underline-offset-2"
          >
            Get a Gemini API key
          </a>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[220px]">
            <input
              type={showGeminiKey ? 'text' : 'password'}
              value={geminiKeyInput}
              onChange={(e) => setGeminiKeyInput(e.target.value)}
              placeholder="Paste your Gemini API key (AIza…)"
              aria-label="Gemini API key"
              autoComplete="off"
              className="w-full h-10 rounded-lg border border-[var(--line)] bg-[var(--inset)] pl-3 pr-10 text-xs text-[var(--text-strong)] font-mono"
            />
            <button
              type="button"
              onClick={() => setShowGeminiKey((v) => !v)}
              aria-label={showGeminiKey ? 'Hide API key' : 'Show API key'}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 text-[var(--muted)] hover:text-[var(--text-strong)]"
            >
              {showGeminiKey ? (
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
          <button
            type="button"
            onClick={handleSaveGeminiKey}
            className="px-3.5 h-10 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-xs font-medium hover:opacity-90"
          >
            Save key
          </button>
          {hasSavedGeminiKey && (
            <button
              type="button"
              onClick={handleClearGeminiKey}
              className="px-3 h-10 rounded-lg border border-[var(--line-strong)] bg-[var(--inset)] text-xs font-medium text-[var(--text-strong)] hover:bg-[var(--hover)]"
            >
              Remove
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div>
            <label htmlFor="gemini-model-select" className="block text-xs font-medium text-[var(--muted)] mb-1">
              Gemini TTS model
            </label>
            <select
              id="gemini-model-select"
              value={geminiModel}
              onChange={(e) => dispatch({ type: 'SET_PREFERENCE', key: 'geminiModel', value: e.target.value })}
              className="w-full h-10 rounded-lg border border-[var(--line)] bg-[var(--inset)] px-2.5 text-xs text-[var(--text-strong)]"
            >
              {GEMINI_TTS_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="gemini-voice-select" className="block text-xs font-medium text-[var(--muted)] mb-1">
              Gemini voice
            </label>
            <select
              id="gemini-voice-select"
              value={geminiVoice}
              onChange={(e) => dispatch({ type: 'SET_PREFERENCE', key: 'geminiVoice', value: e.target.value })}
              className="w-full h-10 rounded-lg border border-[var(--line)] bg-[var(--inset)] px-2.5 text-xs text-[var(--text-strong)]"
            >
              {GEMINI_VOICES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label} ({v.style})
                </option>
              ))}
            </select>
          </div>
        </div>
        </div>
      )}

      {notice && (
        <div role="status" className="text-xs text-[var(--accent)] inline-flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5" aria-hidden="true" />
          {notice}
        </div>
      )}
    </div>
  )
}
