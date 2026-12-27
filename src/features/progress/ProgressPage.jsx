import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronRight, Check } from 'lucide-react'
import { useCatalog } from '@/features/content/contentContext.jsx'
import { useStudy } from '@/features/store/studyContext.jsx'
import { getSubjectStats } from '@/features/store/selectors.js'
import { hasOwn } from '@/features/store/schema.js'
import WeekSummary from '@/features/progress/WeekSummary.jsx'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'
import { useMomentum } from '@/features/momentum/momentumContext.jsx'
import {
  computeAllChapterMastery,
  computeChapterMastery,
  computeSubjectMastery,
} from '@/features/momentum/chapterMastery.js'
import MasteryBar from '@/features/momentum/MasteryBar.jsx'

const JOURNAL_ENTRIES = [
  {
    id: 'first-page',
    title: 'First page',
    requirement: 'Mark your first lesson read.',
  },
  {
    id: 'back-on-track',
    title: 'Back on track',
    requirement: 'Answer a scheduled retry correctly.',
  },
  {
    id: 'chapter-explorer',
    title: 'Chapter explorer',
    requirement: 'Mark every lesson in one chapter read.',
    prefix: true,
  },
  {
    id: 'across-the-syllabus',
    title: 'Across the syllabus',
    requirement: 'Read at least one lesson in Physics, Chemistry, and Mathematics.',
  },
  {
    id: 'weekly-goal',
    title: 'Weekly goal',
    requirement: 'Meet your chosen weekly study day goal.',
  },
  {
    id: 'chapter-mastered',
    title: 'Chapter mastered',
    requirement: 'Finish all lessons and MCQs in one chapter.',
    momentumCheck: (ctx) => ctx.masteredCount > 0,
  },
  {
    id: 'streak-7',
    title: '7-day streak',
    requirement: 'Study seven consecutive days.',
    momentumCheck: (ctx) => ctx.bestStreak >= 7,
  },
  {
    id: 'first-roll',
    title: 'First break roll',
    requirement: 'Spend coins on a break reward.',
    momentumCheck: (ctx) => ctx.lifetimeRolls > 0,
  },
]

export default function ProgressPage({ Mascot = null }) {
  const { catalog } = useCatalog()
  const { snapshot } = useStudy()
  const momentum = useMomentum()
  const [expanded, setExpanded] = useState({})

  const rawSubjects = useMemo(() => getSubjectStats(snapshot, catalog), [snapshot, catalog])
  const subjects = useMemo(() => computeSubjectMastery(rawSubjects, snapshot), [rawSubjects, snapshot])
  const overall = useMemo(() => computeAllChapterMastery(snapshot, catalog), [snapshot, catalog])

  const milestones = snapshot?.milestones || {}
  const showMascot = Boolean(Mascot && snapshot?.preferences?.showMascot !== false)

  const chapterStamps = useMemo(
    () =>
      Object.keys(milestones)
        .filter((k) => k.startsWith('chapter-explorer:'))
        .map((k) => {
          const chKey = k.slice('chapter-explorer:'.length)
          const ch = catalog?.getChapter?.(chKey)
          return ch ? ch.chapter : chKey.split('::').pop()
        }),
    [milestones, catalog]
  )

  const journalCtx = {
    masteredCount: overall.masteredCount,
    bestStreak: momentum.state.streak?.best || 0,
    lifetimeRolls: momentum.state.lifetimeRolls || 0,
  }

  return (
    <main className="max-w-[960px] mx-auto px-4 sm:px-6 py-8 sm:py-10 pb-24 md:pb-12 space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1
            tabIndex={-1}
            className="text-2xl sm:text-3xl font-semibold text-[var(--text-strong)] tracking-tight outline-none"
          >
            Progress
          </h1>
          <p className="text-sm text-[var(--muted)] mt-1">
            {snapshot?.migratedFromV1
              ? 'Since tracking began. Stored on this device.'
              : 'Mastery, practice attempts, and retries on this device.'}
          </p>
        </div>
        {FEATURE_FLAGS.weeklyGoals && (
          <Link
            to="/settings#goals"
            className="text-xs font-medium text-[var(--accent)] hover:underline underline-offset-4"
          >
            Edit weekly goal
          </Link>
        )}
      </div>

      {/* Unified Mastery Overview */}
      <section aria-label="Mastery overview" className="bg-panel border-none rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-[var(--muted)]">
              Syllabus mastery
            </div>
            <div className="text-2xl sm:text-3xl font-semibold text-[var(--text-strong)] tabular-nums">
              {overall.overallPct}%
            </div>
          </div>

          {FEATURE_FLAGS.momentum && momentum.state.enabled && (
            <Link
              to="/rewards"
              className="px-4 min-h-[38px] inline-flex items-center rounded-full bg-[var(--text-strong)] text-[var(--canvas)] text-xs font-semibold border-0 hover:opacity-90"
            >
              Open rewards
            </Link>
          )}
        </div>

        <MasteryBar
          pct={overall.overallPct}
          mastered={overall.totalChapters > 0 && overall.masteredCount === overall.totalChapters}
          reducedMotion={momentum.reducedMotion}
          heightClass="h-2"
          label="Overall syllabus mastery"
        />

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--muted)] tabular-nums pt-1">
          <span>{overall.masteredCount} / {overall.totalChapters} chapters mastered</span>
          {FEATURE_FLAGS.momentum && momentum.state.enabled && (
            <>
              <span>Coins: {momentum.state.coins}</span>
              <span>Streak: {momentum.state.streak?.current || 0}d (best {momentum.state.streak?.best || 0}d)</span>
              <span>Breaks rolled: {momentum.state.lifetimeRolls || 0}</span>
            </>
          )}
        </div>
      </section>

      {/* This week */}
      {FEATURE_FLAGS.weeklyGoals && (
        <section className="bg-panel border-none rounded-2xl p-5 sm:p-6">
          <WeekSummary />
        </section>
      )}

      {/* Subject rows expandable to chapters */}
      <section aria-labelledby="progress-subjects-heading">
        <h2
          id="progress-subjects-heading"
          className="text-base font-semibold text-[var(--text-strong)] mb-3"
        >
          Subjects &amp; chapters
        </h2>

        <div className="bg-panel border-none rounded-2xl divide-y divide-line overflow-hidden">
          {subjects.map((sub) => {
            const isOpen = Boolean(expanded[sub.subject])
            const accText = sub.accuracy === null ? '—' : `${Math.round(sub.accuracy * 100)}%`

            return (
              <div key={sub.subject}>
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => ({ ...prev, [sub.subject]: !prev[sub.subject] }))}
                  aria-expanded={isOpen}
                  className="w-full px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3 hover:bg-hover transition-colors text-left"
                >
                  <div className="flex items-center gap-2.5 sm:w-44 shrink-0">
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4 text-[var(--muted)] shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-[var(--muted)] shrink-0" aria-hidden="true" />
                    )}
                    <span className="font-medium text-sm sm:text-[15px] text-[var(--text-strong)]">
                      {sub.subject}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <MasteryBar
                      pct={sub.masteryPct}
                      mastered={sub.chaptersTotal > 0 && sub.masteredChapters === sub.chaptersTotal}
                      reducedMotion={momentum.reducedMotion}
                      heightClass="h-1.5"
                      label={`${sub.subject} mastery`}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--muted)] tabular-nums shrink-0">
                    <span className="font-medium text-[var(--text-strong)]">{sub.masteryPct}%</span>
                    <span>{sub.lessonsRead}/{sub.lessonsTotal} read</span>
                    <span>Acc {accText}</span>
                    {sub.dueCount > 0 && (
                      <span className="text-[var(--warning)] font-medium">{sub.dueCount} due</span>
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="divide-y divide-line border-t border-line">
                    {sub.chapters.map((ch) => {
                      const cm = computeChapterMastery(ch, snapshot)
                      return (
                        <div
                          key={ch.key}
                          className="px-4 sm:pl-12 sm:pr-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                        >
                          <Link
                            to={`/library?subject=${encodeURIComponent(ch.subject)}&chapter=${encodeURIComponent(ch.key)}`}
                            className="font-medium text-[var(--text-strong)] hover:text-[var(--accent)]"
                          >
                            {ch.chapter}
                          </Link>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[var(--muted)] tabular-nums">
                            <span className={cm.isMastered ? 'text-[var(--success)] font-semibold' : ''}>
                              {cm.isMastered ? 'Mastered' : `${cm.masteryPct}%`}
                            </span>
                            <span>{ch.lessonsRead}/{ch.lessonsTotal} read</span>
                            <span>{ch.questionsAnswered}/{ch.questionsTotal} answered</span>
                            {ch.dueCount > 0 && (
                              <Link to="/review" className="text-[var(--warning)] font-medium hover:underline">
                                {ch.dueCount} due
                              </Link>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Field Journal — single unified achievement collection */}
      {FEATURE_FLAGS.rewards && (
        <section id="journal" aria-labelledby="journal-heading" className="scroll-mt-24">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div>
              <h2 id="journal-heading" className="text-base font-semibold text-[var(--text-strong)]">
                Field journal
              </h2>
              <p className="text-xs text-[var(--muted)] mt-0.5">
                Optional collectible stamps for study milestones. Nothing is locked behind them.
              </p>
            </div>
            {showMascot && <Mascot pose="milestone" size={56} className="shrink-0" />}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {JOURNAL_ENTRIES.map((entry) => {
              const earned = entry.momentumCheck
                ? entry.momentumCheck(journalCtx)
                : entry.prefix
                  ? chapterStamps.length > 0
                  : hasOwn(milestones, entry.id)

              return (
                <article
                  key={entry.id}
                  className={`rounded-2xl border-none p-4 transition-colors ${
                    earned ? 'bg-panel' : 'bg-inset'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3 className="text-sm font-medium text-[var(--text-strong)]">
                      {entry.title}
                    </h3>
                    {earned && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--success)] shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">{entry.requirement}</p>
                  {entry.prefix && chapterStamps.length > 0 && (
                    <p className="text-xs text-[var(--text)] mt-2 truncate">
                      {chapterStamps.join(', ')}
                    </p>
                  )}
                </article>
              )
            })}
          </div>
        </section>
      )}
    </main>
  )
}
