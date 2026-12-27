import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Check,
  Coins,
  Maximize2,
  Minimize2,
  Play,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { useCatalog } from '@/features/content/contentContext.jsx'
import { useStudy } from '@/features/store/studyContext.jsx'
import { computeAllChapterMastery } from '@/features/momentum/chapterMastery.js'
import { useMomentum } from '@/features/momentum/momentumContext.jsx'
import { DEFAULT_SPRINT_MINUTES, MAX_SPRINT_MINUTES, getRollCost, getSprintCoins } from '@/features/momentum/schema.js'
import BreakSpinner from '@/features/momentum/BreakSpinner.jsx'

function formatClock(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000))
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/**
 * Calm, focused Break Deck.
 * Strictly handles spending earned coins, running focus timers,
 * optional offline paper logging, and viewing mastered chapters.
 */
export default function RewardsPage() {
  const { catalog } = useCatalog()
  const { snapshot } = useStudy()
  const {
    state,
    dispatch,
    sprintRemainingMs,
    isFullscreen,
    toggleFullscreen,
  } = useMomentum()

  const [paperSubject, setPaperSubject] = useState('Physics')

  const mastery = useMemo(
    () => computeAllChapterMastery(snapshot, catalog),
    [snapshot, catalog]
  )
  const masteredList = useMemo(
    () => mastery.list.filter((c) => c.isMastered),
    [mastery.list]
  )

  const sprintMinutes = state.settings?.sprintMinutes || DEFAULT_SPRINT_MINUTES
  const sprintCoins = getSprintCoins(sprintMinutes)

  const handleSprintToggle = () => {
    if (state.sprint?.running) {
      dispatch({ type: 'STOP_SPRINT' })
    } else {
      dispatch({ type: 'START_SPRINT', durationMin: sprintMinutes })
    }
  }

  const rollCost = getRollCost(state)
  const coinsToNextRoll = Math.max(0, rollCost - state.coins)

  return (
    <main className="max-w-[920px] mx-auto px-4 sm:px-6 py-8 sm:py-10 pb-28 md:pb-14 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-line">
        <div>
          <h1
            tabIndex={-1}
            className="text-2xl sm:text-3xl font-semibold text-[var(--text-strong)] tracking-tight outline-none"
          >
            Rewards
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--muted)] mt-1.5 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-strong)]">
              <Coins className="w-4 h-4 text-[var(--warning)]" aria-hidden="true" />
              {state.coins} {state.coins === 1 ? 'coin' : 'coins'}
            </span>
            {state.freeRolls > 0 ? (
              <span className="font-semibold text-[var(--warning)]">
                {state.freeRolls} free {state.freeRolls === 1 ? 'roll' : 'rolls'}
              </span>
            ) : coinsToNextRoll > 0 ? (
              <span>{coinsToNextRoll} more for next roll</span>
            ) : (
              <span className="text-[var(--success)] font-medium">Ready to roll</span>
            )}
            <span>{mastery.masteredCount} of {mastery.totalChapters} chapters mastered</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => dispatch({ type: 'SET_SOUND', soundEnabled: !state.soundEnabled })}
            aria-label={state.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-full border border-line hover:border-[var(--line-strong)] hover:bg-hover text-xs font-medium text-[var(--text)] transition-colors"
          >
            {state.soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {state.soundEnabled ? 'Sound on' : 'Muted'}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-full border border-line hover:border-[var(--line-strong)] hover:bg-hover text-xs font-medium text-[var(--text)] transition-colors"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {isFullscreen ? 'Exit' : 'Fullscreen'}
          </button>
        </div>
      </div>

      {/* Break Roll Spinner */}
      <BreakSpinner />

      {/* Focus Timer & Offline Paper Practice */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section aria-labelledby="focus-timer-heading" className="bg-panel border-none rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 id="focus-timer-heading" className="text-sm font-semibold text-[var(--text-strong)]">
              Focus sprint
            </h2>
            <span className="text-xs text-[var(--muted)] tabular-nums">
              {state.sprint?.completedCount || 0} finished
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="text-3xl font-mono font-semibold text-[var(--text-strong)] tabular-nums">
              {state.sprint?.running
                ? formatClock(sprintRemainingMs)
                : `${String(sprintMinutes).padStart(2, '0')}:00`}
            </div>

            <button
              type="button"
              onClick={handleSprintToggle}
              className={`inline-flex items-center gap-2 px-5 min-h-[42px] rounded-full text-xs font-semibold border-0 transition-opacity hover:opacity-90 cursor-pointer ${
                state.sprint?.running
                  ? 'bg-inset text-[var(--text-strong)]'
                  : 'bg-[var(--text-strong)] text-[var(--canvas)]'
              }`}
            >
              {state.sprint?.running ? (
                <>
                  <Square className="w-3.5 h-3.5" aria-hidden="true" />
                  Stop
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  {sprintCoins > 0
                    ? `Start (+${sprintCoins} ${sprintCoins === 1 ? 'coin' : 'coins'})`
                    : 'Start'}
                </>
              )}
            </button>
          </div>

          {!state.sprint?.running && (
            <div className="flex items-center justify-between pt-3 border-t border-line">
              <span className="text-xs text-[var(--muted)]">Duration</span>
              <div className="inline-flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={MAX_SPRINT_MINUTES}
                  value={sprintMinutes}
                  onChange={(e) => dispatch({ type: 'UPDATE_SETTINGS', settings: { sprintMinutes: e.target.value } })}
                  aria-label="Sprint duration in minutes"
                  className="w-16 bg-transparent border border-line focus:border-[var(--line-strong)] rounded-lg px-2 py-1 font-mono text-xs text-center text-[var(--text-strong)] outline-none"
                />
                <span className="text-xs text-[var(--muted)]">mins</span>
              </div>
            </div>
          )}
        </section>

        <section aria-labelledby="paper-log-heading" className="bg-panel border-none rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 id="paper-log-heading" className="text-sm font-semibold text-[var(--text-strong)]">
              Offline practice
            </h2>
            <span className="text-xs text-[var(--muted)] tabular-nums">
              {state.paperLog?.total || 0} logged
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={paperSubject}
              onChange={(e) => setPaperSubject(e.target.value)}
              aria-label="Subject for paper question"
              className="flex-1 min-w-[130px] bg-inset border border-line focus:border-[var(--line-strong)] rounded-full px-3.5 min-h-[42px] text-xs text-[var(--text-strong)] outline-none"
            >
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Mathematics">Mathematics</option>
            </select>

            <button
              type="button"
              onClick={() => dispatch({ type: 'LOG_PAPER', subject: paperSubject })}
              className="px-5 min-h-[42px] rounded-full bg-[var(--text-strong)] text-[var(--canvas)] text-xs font-semibold border-0 hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
            >
              Log 1 (+1 coin)
            </button>
          </div>

          <div className="text-xs text-[var(--muted)] pt-3 border-t border-line">
            For questions solved on paper outside the app.
          </div>
        </section>
      </div>

      {/* Mastered chapters ledger */}
      <section aria-labelledby="mastered-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="mastered-heading" className="text-sm font-semibold text-[var(--text-strong)]">
            Mastered chapters
          </h2>
          <Link
            to="/progress"
            className="text-xs font-medium text-[var(--accent)] hover:underline underline-offset-4"
          >
            Full progress
          </Link>
        </div>

        {masteredList.length === 0 ? (
          <p className="text-xs text-[var(--muted)] py-3 border-t border-b border-line">
            Finish all lessons and clear every quiz question in a chapter to earn +5 coins and 1 free roll.
          </p>
        ) : (
          <ul className="divide-y divide-line border-t border-b border-line">
            {masteredList.map((ch) => (
              <li key={ch.key} className="py-3 flex items-center justify-between gap-3 text-sm">
                <Link
                  to={`/library?subject=${encodeURIComponent(ch.subject)}&chapter=${encodeURIComponent(ch.key)}`}
                  className="inline-flex items-center gap-2 font-medium text-[var(--text-strong)] hover:text-[var(--accent)] min-w-0"
                >
                  <Check className="w-4 h-4 text-[var(--success)] shrink-0" aria-hidden="true" />
                  <span className="truncate">{ch.chapter}</span>
                </Link>
                <span className="text-xs text-[var(--muted)] tabular-nums shrink-0">
                  {ch.subject} · {ch.lessonsTotal} lessons
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
