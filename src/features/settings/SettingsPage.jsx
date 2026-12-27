import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, Upload, Trash2, RotateCcw, AlertCircle, Check } from 'lucide-react'
import { AccentColorGroup, AppearanceRadioGroup } from '@/features/appearance/AppearanceControls.jsx'
import { VoiceEngineSettings } from '@/features/speech/VoiceManager.jsx'
import { useStudy } from '@/features/store/studyContext.jsx'
import { useCatalog } from '@/features/content/contentContext.jsx'
import {
  MAX_BACKUP_BYTES,
  buildExportPayload,
  migrateV1ToV2,
  summarizeSnapshotCounts,
  validateBackupPayload,
} from '@/features/store/schema.js'
import { getLocalDay } from '@/features/shared/calendar.js'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'
import { useMomentum } from '@/features/momentum/momentumContext.jsx'
import CustomApiKeyDrawer from '@/components/CustomApiKeyDrawer.jsx'

const FONT_SCALES = [90, 100, 115, 130]
const MEASURES = [60, 72]
const GOAL_OPTIONS = [null, 1, 2, 3, 4, 5, 6, 7]

function triggerJsonDownload(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function SettingsPage() {
  const { snapshot, storageStatus, resolvedTheme, dispatch, getRawCorruptData, recoverFromCorrupt, retryPersist } = useStudy()
  const { catalog } = useCatalog()
  const momentum = useMomentum()
  const [confirmResetRewards, setConfirmResetRewards] = useState(false)
  const fileInputRef = useRef(null)

  const [importPreview, setImportPreview] = useState(null) // { snapshot, counts, exportedAt, sourceLabel }
  const [importError, setImportError] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const [confirmClear, setConfirmClear] = useState(false)
  const [preserveAppearanceOnClear, setPreserveAppearanceOnClear] = useState(true)
  const [daveHidden, setDaveHidden] = useState(() => {
    try {
      return localStorage.getItem('newtlearn_hide_dave') === 'true'
    } catch {
      return false
    }
  })
  const [daveKeyDrawerOpen, setDaveKeyDrawerOpen] = useState(false)

  useEffect(() => {
    const syncDaveVisibility = () => {
      try {
        setDaveHidden(localStorage.getItem('newtlearn_hide_dave') === 'true')
      } catch {
        // ignore blocked storage
      }
    }
    window.addEventListener('daveVisibilityUpdated', syncDaveVisibility)
    window.addEventListener('storage', syncDaveVisibility)
    return () => {
      window.removeEventListener('daveVisibilityUpdated', syncDaveVisibility)
      window.removeEventListener('storage', syncDaveVisibility)
    }
  }, [])

  const setDaveVisible = (visible) => {
    setDaveHidden(!visible)
    try {
      localStorage.setItem('newtlearn_hide_dave', visible ? 'false' : 'true')
      window.dispatchEvent(new Event('daveVisibilityUpdated'))
    } catch {
      // ignore blocked storage
    }
  }

  const prefs = snapshot?.preferences || {}
  const currentCounts = useMemo(() => summarizeSnapshotCounts(snapshot, catalog), [snapshot, catalog])

  const handleExport = () => {
    const dayKey = getLocalDay()
    const payload = buildExportPayload(snapshot, new Date())
    triggerJsonDownload(`newtlearn-backup-${dayKey}.json`, payload)
    setStatusMessage('Backup exported.')
  }

  const handleDownloadCorrupt = () => {
    const raw = getRawCorruptData?.()
    if (!raw) return
    const blob = new Blob([raw], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `newtlearn-raw-data-${getLocalDay()}.txt`
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const handleFileChange = async (event) => {
    setImportError('')
    setImportPreview(null)
    setStatusMessage('')
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (file.size > MAX_BACKUP_BYTES) {
      setImportError('File exceeds the 10 MB backup limit.')
      return
    }

    try {
      const text = await file.text()
      const check = validateBackupPayload(text)
      if (check.ok) {
        setImportPreview({
          snapshot: check.snapshot,
          counts: summarizeSnapshotCounts(check.snapshot, catalog),
          exportedAt: check.exportedAt,
          sourceLabel: 'v2 backup',
        })
        return
      }
      if (check.isLegacyV1 && check.rawV1) {
        const migrated = migrateV1ToV2(check.rawV1, getLocalDay())
        setImportPreview({
          snapshot: migrated,
          counts: summarizeSnapshotCounts(migrated, catalog),
          exportedAt: null,
          sourceLabel: 'legacy v1 backup',
        })
        return
      }
      setImportError(check.errors?.[0] || 'Could not validate backup file.')
    } catch {
      setImportError('Could not read the selected file.')
    }
  }

  const confirmImport = () => {
    if (!importPreview?.snapshot) return
    const res = dispatch({ type: 'IMPORT_SNAPSHOT', snapshot: importPreview.snapshot })
    setImportPreview(null)
    setStatusMessage(
      res.ok
        ? 'Backup imported successfully.'
        : 'Backup loaded in this tab only because browser storage is unavailable.'
    )
  }

  const confirmClearData = () => {
    dispatch({ type: 'CLEAR_DATA', preserveAppearance: preserveAppearanceOnClear })
    setConfirmClear(false)
    setStatusMessage('Study data cleared from this browser.')
  }

  return (
    <main className="max-w-[820px] mx-auto px-4 sm:px-6 py-8 sm:py-10 pb-24 md:pb-12 space-y-10">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[var(--text-strong)] tracking-tight">
          Settings
        </h1>
        <p className="text-sm text-[var(--muted)] mt-1">
          Saved on this device. NewtLearn has no account system or automatic cross-device sync — export a backup to move or keep your study data.
        </p>
      </div>

      {storageStatus !== 'ok' && (
        <div
          role="alert"
          className="rounded-xl border border-[var(--warning)] bg-[var(--warning-soft)] p-4 space-y-3"
        >
          <div className="flex items-start gap-2.5 text-sm text-[var(--text-strong)]">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[var(--warning)]" aria-hidden="true" />
            <div>
              {storageStatus === 'memory' && 'Changes are only in this tab because browser storage is blocked or full.'}
              {storageStatus === 'corrupt' && 'Stored study data could not be parsed. Download a copy before resetting so nothing is lost.'}
              {storageStatus === 'unsupported_version' && 'Stored data belongs to a newer schema version. It has not been overwritten.'}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {storageStatus === 'memory' && (
              <button
                type="button"
                onClick={retryPersist}
                className="px-3 min-h-[38px] rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-xs font-medium"
              >
                Retry saving
              </button>
            )}
            {(storageStatus === 'corrupt' || storageStatus === 'unsupported_version') && (
              <>
                <button
                  type="button"
                  onClick={handleDownloadCorrupt}
                  className="px-3 min-h-[38px] rounded-lg border border-[var(--line-strong)] bg-[var(--panel)] text-xs font-medium text-[var(--text-strong)]"
                >
                  Download raw data
                </button>
                <button
                  type="button"
                  onClick={recoverFromCorrupt}
                  className="px-3 min-h-[38px] rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-xs font-medium"
                >
                  Start fresh in this browser
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2.5 text-sm text-[var(--text-strong)] flex items-center gap-2"
        >
          <Check className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Appearance */}
      <section aria-labelledby="settings-appearance" className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 id="settings-appearance" className="text-base font-semibold text-[var(--text-strong)]">
            Appearance
          </h2>
          <button
            type="button"
            onClick={() => dispatch({ type: 'RESTORE_APPEARANCE_DEFAULTS' })}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Restore appearance defaults
          </button>
        </div>

        <AppearanceRadioGroup
          value={prefs.theme || 'system'}
          onChange={(value) => dispatch({ type: 'SET_PREFERENCE', key: 'theme', value })}
        />

        <div className="pt-1 space-y-2">
          <div className="text-xs font-medium text-[var(--muted)]">Accent color</div>
          <AccentColorGroup
            value={prefs.accent || 'blue'}
            resolvedTheme={resolvedTheme}
            onChange={(value) => dispatch({ type: 'SET_PREFERENCE', key: 'accent', value })}
          />
        </div>

        <div className="space-y-2.5 pt-2">
          <label className="flex items-center justify-between gap-4 py-2 cursor-pointer">
            <span>
              <span className="block text-sm text-[var(--text-strong)]">Show Pip the newt</span>
              <span className="block text-xs text-[var(--muted)]">Small line-art illustrations on Home, Review, and Progress.</span>
            </span>
            <input
              type="checkbox"
              checked={prefs.showMascot !== false}
              onChange={(e) => dispatch({ type: 'SET_PREFERENCE', key: 'showMascot', value: e.target.checked })}
              className="w-5 h-5 accent-[var(--accent)]"
            />
          </label>

          <label className="flex items-center justify-between gap-4 py-2 cursor-pointer">
            <span>
              <span className="block text-sm text-[var(--text-strong)]">Reduce animations</span>
              <span className="block text-xs text-[var(--muted)]">Minimize UI transitions regardless of system setting.</span>
            </span>
            <input
              type="checkbox"
              checked={prefs.motion === 'reduced'}
              onChange={(e) =>
                dispatch({ type: 'SET_PREFERENCE', key: 'motion', value: e.target.checked ? 'reduced' : 'system' })
              }
              className="w-5 h-5 accent-[var(--accent)]"
            />
          </label>
        </div>
      </section>

      {/* Reading */}
      <section aria-labelledby="settings-reading" className="pt-6 border-t border-[var(--line)] space-y-4">
        <h2 id="settings-reading" className="text-base font-semibold text-[var(--text-strong)]">
          Reading
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="text-xs font-medium text-[var(--muted)] mb-2">Text size</div>
            <div className="grid grid-cols-4 gap-1.5">
              {FONT_SCALES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => dispatch({ type: 'SET_PREFERENCE', key: 'fontScale', value: s })}
                  aria-pressed={(prefs.fontScale || 100) === s}
                  className={`min-h-[42px] rounded-lg border text-xs font-medium transition-colors ${
                    (prefs.fontScale || 100) === s
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]'
                      : 'border-[var(--line)] bg-[var(--panel)] text-[var(--text)] hover:bg-[var(--hover)]'
                  }`}
                >
                  {s}%
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-[var(--muted)] mb-2">Line width</div>
            <div className="grid grid-cols-2 gap-1.5">
              {MEASURES.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => dispatch({ type: 'SET_PREFERENCE', key: 'measure', value: m })}
                  aria-pressed={(prefs.measure || 72) === m}
                  className={`min-h-[42px] rounded-lg border text-xs font-medium transition-colors ${
                    (prefs.measure || 72) === m
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]'
                      : 'border-[var(--line)] bg-[var(--panel)] text-[var(--text)] hover:bg-[var(--hover)]'
                  }`}
                >
                  {m === 60 ? 'Narrow (60 ch)' : 'Wide (72 ch)'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-4">
          <div className="text-xs text-[var(--muted)] mb-2">Preview</div>
          <p className="learn-prose m-0">
            For constant acceleration along a line, velocity satisfies{' '}
            <span className="font-serif italic">v = u + at</span> and displacement is{' '}
            <span className="font-serif italic">s = ut + ½at²</span>.
          </p>
        </div>
      </section>

      {/* Read aloud / Voice engine */}
      {FEATURE_FLAGS.speech && (
        <section id="voice" aria-labelledby="settings-voice" className="pt-6 border-t border-[var(--line)] space-y-4 scroll-mt-24">
          <div>
            <h2 id="settings-voice" className="text-base font-semibold text-[var(--text-strong)]">
              Read aloud
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1">
              Choose on-device Kokoro-82M neural TTS (local Web Worker, ~92 MB Q8 or ~326 MB WebGPU FP32), optional Gemini API (bring your own key), or built-in system voices.
            </p>
          </div>
          <VoiceEngineSettings />
        </section>
      )}

      {/* Goals */}
      {FEATURE_FLAGS.weeklyGoals && (
        <section id="goals" aria-labelledby="settings-goals" className="pt-6 border-t border-[var(--line)] space-y-4 scroll-mt-24">
          <h2 id="settings-goals" className="text-base font-semibold text-[var(--text-strong)]">
            Weekly goal
          </h2>
          <p className="text-xs text-[var(--muted)]">
            Optional target for active study days per week (Monday to Sunday). A day counts when you mark a lesson read, submit an answer, or finish a graded review.
          </p>
          <div className="flex flex-wrap gap-2">
            {GOAL_OPTIONS.map((g) => {
              const selected = (prefs.goalDays ?? null) === g
              return (
                <button
                  key={g === null ? 'off' : g}
                  type="button"
                  onClick={() => dispatch({ type: 'SET_PREFERENCE', key: 'goalDays', value: g })}
                  aria-pressed={selected}
                  className={`px-3.5 min-h-[42px] rounded-lg border text-xs font-medium transition-colors ${
                    selected
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]'
                      : 'border-[var(--line)] bg-[var(--panel)] text-[var(--text)] hover:bg-[var(--hover)]'
                  }`}
                >
                  {g === null ? 'Off' : `${g} ${g === 1 ? 'day' : 'days'}`}
                </button>
              )
            })}
          </div>
        </section>
      )}

      {/* Rewards & focus */}
      {FEATURE_FLAGS.momentum && (
        <section id="rewards" aria-labelledby="settings-rewards" className="pt-6 border-t border-line space-y-3 scroll-mt-24">
          <h2 id="settings-rewards" className="text-base font-semibold text-[var(--text-strong)]">
            Rewards &amp; focus
          </h2>
          <div className="divide-y divide-line border-t border-b border-line">
            <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
              <span className="text-sm text-[var(--text-strong)]">Topic checkpoints in lessons</span>
              <input
                type="checkbox"
                checked={momentum.state.enabled}
                onChange={(e) => momentum.dispatch({ type: 'SET_ENABLED', enabled: e.target.checked })}
                className="w-5 h-5 accent-[var(--accent)]"
              />
            </label>
            <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
              <span className="text-sm text-[var(--text-strong)]">Chapter progress in contents</span>
              <input
                type="checkbox"
                checked={momentum.state.showLessonBar !== false}
                onChange={(e) => momentum.dispatch({ type: 'SET_SHOW_LESSON_BAR', showLessonBar: e.target.checked })}
                className="w-5 h-5 accent-[var(--accent)]"
              />
            </label>
            <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
              <span className="text-sm text-[var(--text-strong)]">Sound effects</span>
              <input
                type="checkbox"
                checked={momentum.state.soundEnabled}
                onChange={(e) => momentum.dispatch({ type: 'SET_SOUND', soundEnabled: e.target.checked })}
                className="w-5 h-5 accent-[var(--accent)]"
              />
            </label>
            <div className="py-3.5 flex items-center justify-between gap-4">
              <span className="text-sm text-[var(--text-strong)]">Daily action target</span>
              <div className="inline-flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={momentum.state.settings?.dailyGoal || 8}
                  onChange={(e) => momentum.dispatch({ type: 'UPDATE_SETTINGS', settings: { dailyGoal: e.target.value } })}
                  aria-label="Daily action target"
                  className="w-18 bg-transparent border border-line focus:border-[var(--line-strong)] rounded-lg px-2.5 py-1.5 font-mono text-sm text-center text-[var(--text-strong)] outline-none"
                />
                <span className="text-xs text-[var(--muted)]">actions</span>
              </div>
            </div>
            <div className="py-3.5 flex items-center justify-between gap-4">
              <span className="text-sm text-[var(--text-strong)]">Focus sprint duration</span>
              <div className="inline-flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={90}
                  value={momentum.state.settings?.sprintMinutes || 15}
                  onChange={(e) => momentum.dispatch({ type: 'UPDATE_SETTINGS', settings: { sprintMinutes: e.target.value } })}
                  aria-label="Focus sprint duration in minutes"
                  className="w-18 bg-transparent border border-line focus:border-[var(--line-strong)] rounded-lg px-2.5 py-1.5 font-mono text-sm text-center text-[var(--text-strong)] outline-none"
                />
                <span className="text-xs text-[var(--muted)]">mins</span>
              </div>
            </div>
            <div className="py-3.5 flex items-center justify-between gap-4">
              <span className="text-sm text-[var(--text-strong)]">Reset coins &amp; break log</span>
              {!confirmResetRewards ? (
                <button
                  type="button"
                  onClick={() => setConfirmResetRewards(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 min-h-[36px] rounded-full bg-panel hover:bg-hover border-0 text-xs font-medium text-[var(--error)] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Reset
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      momentum.dispatch({ type: 'RESET_MOMENTUM' })
                      setConfirmResetRewards(false)
                      setStatusMessage('Rewards data reset. Your study progress is untouched.')
                    }}
                    className="px-3.5 min-h-[36px] rounded-full bg-[var(--error)] text-white text-xs font-semibold border-0"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmResetRewards(false)}
                    className="px-3 min-h-[36px] rounded-full text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)]"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Data ownership */}
      {FEATURE_FLAGS.backup && (
        <section aria-labelledby="settings-data" className="pt-6 border-t border-[var(--line)] space-y-5">
          <div>
            <h2 id="settings-data" className="text-base font-semibold text-[var(--text-strong)]">
              Data &amp; backup
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1">
              Exports include your read progress, quiz answers, review schedule, saved sections, personal notes, and preferences (no lesson text or images).
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-3">
              <div className="text-[var(--muted)]">Read lessons</div>
              <div className="text-lg font-semibold text-[var(--text-strong)] tabular-nums mt-0.5">{currentCounts.readLessons}</div>
            </div>
            <div className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-3">
              <div className="text-[var(--muted)]">Answers</div>
              <div className="text-lg font-semibold text-[var(--text-strong)] tabular-nums mt-0.5">{currentCounts.answeredQuestions}</div>
            </div>
            <div className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-3">
              <div className="text-[var(--muted)]">Saved items</div>
              <div className="text-lg font-semibold text-[var(--text-strong)] tabular-nums mt-0.5">{currentCounts.savedItems}</div>
            </div>
            <div className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-3">
              <div className="text-[var(--muted)]">Pending reviews</div>
              <div className="text-lg font-semibold text-[var(--text-strong)] tabular-nums mt-0.5">{currentCounts.pendingReviews}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-sm font-medium hover:opacity-90"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Export backup JSON
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-lg border border-[var(--line-strong)] bg-[var(--panel)] hover:bg-[var(--hover)] text-sm font-medium text-[var(--text-strong)]"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              Import backup (limit 10 MB)
            </button>
          </div>

          {importError && (
            <div role="alert" className="rounded-lg border border-[var(--error)] bg-[var(--error-soft)] px-4 py-3 text-sm text-[var(--text-strong)]">
              {importError}
            </div>
          )}

          {importPreview && (
            <div className="rounded-xl border border-[var(--accent)] bg-[var(--panel)] p-5 space-y-3">
              <h3 className="text-sm font-semibold text-[var(--text-strong)]">
                Preview backup import ({importPreview.sourceLabel})
              </h3>
              <p className="text-xs text-[var(--muted)]">
                Replacing current data will overwrite everything on this device. Consider exporting a current backup first.
              </p>
              <ul className="text-xs text-[var(--text)] space-y-1 tabular-nums">
                <li>Read lessons: {importPreview.counts.readLessons}</li>
                <li>Quiz answers: {importPreview.counts.answeredQuestions}</li>
                <li>Saved items &amp; notes: {importPreview.counts.savedItems}</li>
                <li>Pending reviews: {importPreview.counts.pendingReviews}</li>
                {importPreview.counts.unmatchedLessons > 0 && (
                  <li className="text-[var(--warning)]">
                    Unmatched lessons (preserved for backup, excluded from active totals): {importPreview.counts.unmatchedLessons}
                  </li>
                )}
              </ul>
              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleExport}
                  className="px-3 min-h-[40px] rounded-lg border border-[var(--line-strong)] bg-[var(--inset)] text-xs font-medium text-[var(--text-strong)]"
                >
                  Back up current first
                </button>
                <button
                  type="button"
                  onClick={confirmImport}
                  className="px-4 min-h-[40px] rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-xs font-medium"
                >
                  Replace data with backup
                </button>
                <button
                  type="button"
                  onClick={() => setImportPreview(null)}
                  className="px-3 min-h-[40px] rounded-lg text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)]"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Clear study data */}
          <div className="pt-4 border-t border-[var(--line)]">
            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-lg border border-[var(--error)] text-[var(--error)] hover:bg-[var(--error-soft)] text-sm font-medium transition-colors"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                Clear all study data
              </button>
            ) : (
              <div className="rounded-xl border border-[var(--error)] bg-[var(--error-soft)] p-5 space-y-3">
                <p className="text-sm font-medium text-[var(--text-strong)]">
                  Delete {currentCounts.readLessons} read lessons, {currentCounts.answeredQuestions} quiz answers, {currentCounts.savedItems} saved items, and {currentCounts.pendingReviews} pending reviews from this browser?
                </p>
                <p className="text-xs text-[var(--text)]">
                  This removes NewtLearn study keys only (including legacy v1 so old data is not re-imported).
                </p>
                <label className="flex items-center gap-2 text-xs text-[var(--text-strong)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preserveAppearanceOnClear}
                    onChange={(e) => setPreserveAppearanceOnClear(e.target.checked)}
                    className="w-4 h-4 accent-[var(--accent)]"
                  />
                  Keep appearance preferences
                </label>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={confirmClearData}
                    className="px-4 min-h-[40px] rounded-lg bg-[var(--error)] text-[#2a090e] text-xs font-semibold"
                  >
                    Yes, clear study data
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="px-3 min-h-[40px] rounded-lg border border-[var(--line-strong)] bg-[var(--panel)] text-xs font-medium text-[var(--text-strong)]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Ask Dave */}
      {FEATURE_FLAGS.dave && (
        <section aria-labelledby="settings-dave" className="pt-6 border-t border-[var(--line)] space-y-4">
          <div>
            <h2 id="settings-dave" className="text-base font-semibold text-[var(--text-strong)]">
              Ask Dave
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1">
              Optional BYOK study assistant. Without a Gemini API key, Dave falls back to local offline search over NewtLearn help and lesson titles.
            </p>
          </div>

          <label className="flex items-center justify-between gap-4 py-2 cursor-pointer">
            <span>
              <span className="block text-sm text-[var(--text-strong)]">Show Dave assistant</span>
              <span className="block text-xs text-[var(--muted)]">Floating Dave button and side panel on every page. Right-click or long-press opens the quick menu.</span>
            </span>
            <input
              type="checkbox"
              checked={!daveHidden}
              onChange={(e) => setDaveVisible(e.target.checked)}
              className="w-5 h-5 accent-[var(--accent)]"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDaveKeyDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-lg border border-[var(--line-strong)] bg-[var(--panel)] hover:bg-[var(--hover)] text-sm font-medium text-[var(--text-strong)]"
            >
              Manage Gemini API key
            </button>
            <Link
              to="/dave"
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-sm font-medium hover:opacity-90"
            >
              Open full Ask Dave page
            </Link>
            {!daveHidden && (
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('openDaveAssistant'))}
                className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-lg border border-[var(--line-strong)] bg-[var(--panel)] hover:bg-[var(--hover)] text-sm font-medium text-[var(--text-strong)]"
              >
                Open side panel
              </button>
            )}
          </div>

          <p className="text-xs text-[var(--muted)]">
            Your Gemini key is stored only in this browser under newtlearn_custom_key and sent directly to Google Gemini. It is separate from the Read aloud Gemini TTS key. Saved Dave chats stay in local IndexedDB on this device.
          </p>
        </section>
      )}

      <CustomApiKeyDrawer
        isOpen={daveKeyDrawerOpen}
        onClose={() => setDaveKeyDrawerOpen(false)}
        isLightMode={resolvedTheme === 'light'}
      />
    </main>
  )
}
