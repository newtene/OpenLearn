import React from 'react'
import { Link } from 'react-router-dom'
import { Check, Coins, Flame } from 'lucide-react'
import { useMomentum } from '@/features/momentum/momentumContext.jsx'
import { getRollCost } from '@/features/momentum/schema.js'
import MasteryBar from '@/features/momentum/MasteryBar.jsx'

/**
 * Compact chapter progress block shown at the top of the "On this page"
 * outline (desktop) and Contents drawer (mobile/tablet). Stays visible
 * while scrolling so every topic check and MCQ updates it live.
 */
export default function LessonPulseBar({
  chapterMastery = null,
  clearedTopics = 0,
  totalTopics = 0,
  className = '',
}) {
  const { state, pulseEvent, reducedMotion, flowPace, flowFraction } = useMomentum()
  if (!state.enabled || state.showLessonBar === false || !chapterMastery) return null

  const isHitForThisChapter = Boolean(
    pulseEvent && pulseEvent.chapterKey && pulseEvent.chapterKey === chapterMastery.key
  )
  const canRoll = state.freeRolls > 0 || state.coins >= getRollCost(state)

  return (
    <section className={`no-print ${className}`} aria-label="Chapter progress">
      <div className="flex items-center justify-between gap-2">
        <span
          className="text-xs font-medium text-[var(--text-strong)] truncate"
          title={chapterMastery.chapter}
        >
          {chapterMastery.chapter}
        </span>
        <Link
          to="/rewards"
          className={`inline-flex items-center gap-1 text-xs tabular-nums transition-colors shrink-0 ${
            canRoll
              ? 'text-[var(--warning)] hover:opacity-85'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-strong)]'
          }`}
          title="Open Rewards"
        >
          <Coins className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{state.coins}</span>
          {state.freeRolls > 0 && (
            <span className="font-semibold">+{state.freeRolls}</span>
          )}
        </Link>
      </div>

      <div className="mt-2.5 flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <MasteryBar
            pct={chapterMastery.masteryPct}
            mastered={chapterMastery.isMastered}
            pulseKey={isHitForThisChapter ? pulseEvent.id : 0}
            reducedMotion={reducedMotion}
            heightClass="h-1.5"
            label={`${chapterMastery.chapter} mastery`}
          />
        </div>
        <span
          className={`text-xs tabular-nums whitespace-nowrap shrink-0 inline-flex items-center gap-1 ${
            chapterMastery.isMastered
              ? 'text-[var(--success)] font-semibold'
              : 'text-[var(--muted)]'
          }`}
        >
          {chapterMastery.isMastered ? (
            <>
              <Check className="w-3 h-3" aria-hidden="true" />
              Mastered
            </>
          ) : (
            `${chapterMastery.masteryPct}%`
          )}
        </span>
        {isHitForThisChapter && pulseEvent.coins > 0 && (
          <span
            key={pulseEvent.id}
            className="text-xs font-semibold text-[var(--success)] tabular-nums shrink-0 mastery-pop"
          >
            +{pulseEvent.coins}
          </span>
        )}
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 text-[11px] tabular-nums text-[var(--muted)]">
        {totalTopics > 0 ? (
          <span>
            {clearedTopics}/{totalTopics} topics
          </span>
        ) : (
          <span />
        )}

        {flowPace > 1 && (
          <span className="inline-flex items-center gap-1.5 text-[var(--warning)] font-semibold">
            <Flame className="w-3 h-3" aria-hidden="true" />
            {flowPace}×
            <span className="inline-block w-8 h-1 rounded-full bg-inset overflow-hidden">
              <span
                className="block h-full bg-[var(--warning)] transition-[width] duration-700 ease-linear"
                style={{ width: `${Math.round(flowFraction * 100)}%` }}
              />
            </span>
          </span>
        )}
      </div>
    </section>
  )
}
