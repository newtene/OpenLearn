import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, ChevronDown, ChevronRight, Coins, Flame, Play, RefreshCw, Search, Square } from 'lucide-react'
import { useCatalog } from '@/features/content/contentContext.jsx'
import { useStudy } from '@/features/store/studyContext.jsx'
import { buildHomeModel } from '@/features/home/buildHomeModel.js'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'
import { addCalendarDays, formatReadableDay, getLocalDay, msUntilNextLocalMidnight } from '@/features/shared/calendar.js'
import { getOwn, hasOwn } from '@/features/store/schema.js'
import { useMomentum } from '@/features/momentum/momentumContext.jsx'
import {
  computeAllChapterMastery,
  computeChapterMastery,
  computeSubjectMastery,
} from '@/features/momentum/chapterMastery.js'
import { DEFAULT_SPRINT_MINUTES, MAX_SPRINT_MINUTES, getRollCost, getSprintCoins } from '@/features/momentum/schema.js'
import MasteryBar from '@/features/momentum/MasteryBar.jsx'

const ACHIEVEMENTS = [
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

function ReadHeatmap({ snapshot, todayKey }) {
  const [hovered, setHovered] = useState(null)

  const { cells, totalInWindow } = useMemo(() => {
    const byDay = new Map()
    const addRead = (dayKey, id) => {
      if (!dayKey) return
      let set = byDay.get(dayKey)
      if (!set) {
        set = new Set()
        byDay.set(dayKey, set)
      }
      set.add(id)
    }

    const daysObj = snapshot?.days || {}
    for (const dayKey of Object.keys(daysObj)) {
      const readIds = daysObj[dayKey]?.readIds
      if (Array.isArray(readIds)) {
        for (const id of readIds) addRead(dayKey, id)
      }
    }

    const readObj = snapshot?.read || {}
    for (const id of Object.keys(readObj)) {
      const ts = readObj[id]
      if (typeof ts !== 'string') continue
      const parsed = new Date(ts)
      if (!Number.isNaN(parsed.getTime())) {
        addRead(getLocalDay(parsed), id)
      }
    }

    const weeks = 14
    const totalDays = weeks * 7
    const startDay = addCalendarDays(todayKey, -(totalDays - 1))
    const list = []
    let sum = 0
    for (let i = 0; i < totalDays; i += 1) {
      const key = addCalendarDays(startDay, i)
      const count = byDay.get(key)?.size || 0
      sum += count
      list.push({ key, count })
    }
    return { cells: list, totalInWindow: sum }
  }, [snapshot?.days, snapshot?.read, todayKey])

  const getCellClass = (count) => {
    if (count >= 4) return 'bg-emerald-500'
    if (count === 3) return 'bg-emerald-500/75'
    if (count === 2) return 'bg-emerald-500/50'
    if (count === 1) return 'bg-emerald-500/25'
    return 'bg-inset'
  }

  const showTooltip = (cell, el) => {
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = Math.min(Math.max(rect.left + rect.width / 2, 92), window.innerWidth - 92)
    const y = Math.max(rect.top - 8, 8)
    setHovered({ cell, x, y })
  }

  return (
    <section aria-label="Topics read activity" className="space-y-2.5">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-sm font-semibold text-[var(--text-strong)]">
          Topics read
        </h2>
        <span className="font-mono text-[11px] text-[var(--muted)] tabular-nums">
          {totalInWindow} in 14w
        </span>
      </div>

      <div
        className="grid grid-flow-col grid-rows-7 gap-[3px] w-full"
        onMouseLeave={() => setHovered(null)}
        aria-label={`${totalInWindow} lessons marked read in the last 14 weeks`}
      >
        {cells.map((cell) => (
          <div
            key={cell.key}
            tabIndex={0}
            aria-label={`${formatReadableDay(cell.key, todayKey)}: ${cell.count} ${cell.count === 1 ? 'lesson' : 'lessons'} read`}
            onMouseEnter={(e) => showTooltip(cell, e.currentTarget)}
            onFocus={(e) => showTooltip(cell, e.currentTarget)}
            onBlur={() => setHovered(null)}
            className={`aspect-square rounded-[3px] outline-none transition-transform duration-100 hover:scale-110 focus-visible:ring-1 focus-visible:ring-[var(--text-strong)] ${getCellClass(cell.count)}`}
          />
        ))}
      </div>

      <div className="flex items-center justify-end gap-1.5 text-[10px] text-[var(--muted)]">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((lvl) => (
          <span
            key={lvl}
            aria-hidden="true"
            className={`w-2.5 h-2.5 rounded-[2px] ${getCellClass(lvl)}`}
          />
        ))}
        <span>More</span>
      </div>

      {hovered && (
        <div
          role="tooltip"
          style={{ left: `${hovered.x}px`, top: `${hovered.y}px` }}
          className="fixed -translate-x-1/2 -translate-y-full z-50 pointer-events-none rounded-lg bg-panel border-none px-2.5 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.5)] whitespace-nowrap"
        >
          <div className="text-[11px] font-semibold text-[var(--text-strong)] tabular-nums">
            {hovered.cell.count === 0
              ? 'No lessons read'
              : `${hovered.cell.count} ${hovered.cell.count === 1 ? 'lesson' : 'lessons'} read`}
          </div>
          <div className="text-[10px] text-[var(--muted)]">
            {formatReadableDay(hovered.cell.key, todayKey)}
          </div>
        </div>
      )}
    </section>
  )
}

export default function HomePage({
  onSearch,
  WeekSummary = null,
  Mascot = null,
}) {
  const { catalog, loading, error, retry } = useCatalog()
  const { snapshot } = useStudy()
  const momentum = useMomentum()
  const [clockTick, setClockTick] = useState(() => Date.now())
  const [expandedSubjects, setExpandedSubjects] = useState({})

  useEffect(() => {
    const onFocus = () => setClockTick(Date.now())
    window.addEventListener('focus', onFocus)
    const timer = setTimeout(() => setClockTick(Date.now()), msUntilNextLocalMidnight())
    return () => {
      window.removeEventListener('focus', onFocus)
      clearTimeout(timer)
    }
  }, [clockTick])

  const nowDate = useMemo(() => new Date(clockTick), [clockTick])
  const todayKey = getLocalDay(nowDate)

  const model = useMemo(
    () =>
      buildHomeModel(snapshot, catalog, nowDate, {
        reviewEnabled: FEATURE_FLAGS.review,
      }),
    [snapshot, catalog, nowDate]
  )

  const showMascot = Boolean(Mascot)
  const momentumEnabled = FEATURE_FLAGS.momentum && momentum.state.enabled

  const todayBucket = {
    actions: 0,
    subjects: [],
    goalClaimed: false,
    triadClaimed: false,
    ...getOwn(momentum.state.daily, todayKey),
  }
  const dailyGoal = momentum.state.settings?.dailyGoal || 8
  const dailyPct = Math.min(100, Math.round((todayBucket.actions / dailyGoal) * 100))
  const canRoll = momentum.state.freeRolls > 0 || momentum.state.coins >= getRollCost(momentum.state)
  const sprintMinutes = momentum.state.settings?.sprintMinutes || DEFAULT_SPRINT_MINUTES
  const sprintCoins = getSprintCoins(sprintMinutes)
  const sprintRunning = Boolean(momentum.state.sprint?.running)
  const formatClock = (ms) => {
    const totalSec = Math.max(0, Math.ceil(ms / 1000))
    const m = Math.floor(totalSec / 60)
    const s = totalSec % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }
  const handleSprintToggle = () => {
    if (sprintRunning) {
      momentum.dispatch({ type: 'STOP_SPRINT' })
    } else {
      momentum.dispatch({ type: 'START_SPRINT', durationMin: sprintMinutes })
    }
  }

  const subjectMastery = useMemo(
    () => computeSubjectMastery(model.subjects, snapshot, todayKey),
    [model.subjects, snapshot, todayKey]
  )

  const heroChapter = useMemo(() => {
    const lesson = model.primary?.lesson
    if (!lesson || !catalog?.getChapter) return null
    const nav = catalog.neighbors(lesson.id)
    if (!nav?.chapter) return null
    const chapter = catalog.getChapter(nav.chapter.key)
    return chapter ? computeChapterMastery(chapter, snapshot, todayKey) : null
  }, [model.primary?.lesson, catalog, snapshot, todayKey])

  const overallMastery = useMemo(
    () => computeAllChapterMastery(snapshot, catalog, todayKey),
    [snapshot, catalog, todayKey]
  )

  const milestones = snapshot?.milestones || {}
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
  const achievementCtx = {
    masteredCount: overallMastery.masteredCount,
    bestStreak: momentum.state.streak?.best || 0,
    lifetimeRolls: momentum.state.lifetimeRolls || 0,
  }

  if (loading) {
    return (
      <main className="max-w-[1160px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-5">
        <div className="h-44 rounded-2xl bg-panel animate-pulse" role="status" aria-label="Loading home" />
        <div className="h-20 rounded-2xl bg-panel animate-pulse" />
      </main>
    )
  }

  if (error) {
    return (
      <main className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12">
        <div className="bg-panel border-none rounded-2xl p-8 text-center">
          <p className="text-sm text-[var(--text)] mb-4">{error}</p>
          <button
            type="button"
            onClick={retry}
            className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-[var(--text-strong)] text-[var(--canvas)] text-sm font-semibold border-0"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Retry
          </button>
        </div>
      </main>
    )
  }

  // First-visit view: clean welcome, direct subject launch cards, whisper-clean 3-step loop
  if (model.mode === 'first-visit') {
    return (
      <main className="max-w-[1040px] mx-auto px-4 sm:px-6 py-10 sm:py-14 pb-24 md:pb-14 space-y-10">
        <div className="flex items-start justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-semibold text-[var(--text-strong)] tracking-tight">
              What are you studying today?
            </h1>
            <p className="text-sm sm:text-[15px] text-[var(--muted)] mt-2.5 leading-relaxed">
              Structured JEE notes, formulas, diagrams, and MCQs — saved locally in your browser.
            </p>
          </div>
          {showMascot && <Mascot pose="home" size={72} className="hidden sm:block shrink-0" />}
        </div>

        {onSearch && (
          <button
            type="button"
            onClick={onSearch}
            className="w-full max-w-2xl flex items-center gap-3 px-4 min-h-[50px] rounded-2xl bg-panel hover:bg-hover border-none text-sm text-[var(--muted)] text-left transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="flex-1">Search chapters, topics, or formulas…</span>
            <kbd className="hidden sm:inline text-xs px-2 py-0.5 rounded-md bg-inset text-[var(--muted)]">
              /
            </kbd>
          </button>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {model.subjects.map((sub) => (
            <Link
              key={sub.subject}
              to={`/library?subject=${encodeURIComponent(sub.subject)}`}
              className="group bg-panel hover:bg-hover border-none rounded-2xl p-6 flex flex-col justify-between gap-6 transition-colors"
            >
              <div>
                <div className="text-lg font-semibold text-[var(--text-strong)]">
                  {sub.subject}
                </div>
                <div className="text-xs text-[var(--muted)] mt-1 tabular-nums">
                  {sub.chapters.length} chapters · {sub.lessonsTotal} lessons
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)]">
                Open {sub.subject}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        {momentumEnabled && (
          <div className="pt-5 border-t border-line grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-[var(--muted)]">
            <div>
              <span className="block text-sm font-medium text-[var(--text-strong)] mb-1">
                1. Read and mark topics done
              </span>
              Each topic and lesson advances real chapter mastery and earns coins.
            </div>
            <div>
              <span className="block text-sm font-medium text-[var(--text-strong)] mb-1">
                2. Solve MCQs and fix mistakes
              </span>
              Finish a chapter to earn a bonus and a free break roll.
            </div>
            <div>
              <span className="block text-sm font-medium text-[var(--text-strong)] mb-1">
                3. Spend 3 coins on breaks
              </span>
              Roll your custom reward deck anytime from Rewards.
            </div>
          </div>
        )}
      </main>
    )
  }

  const remainingLessons = heroChapter ? Math.max(0, heroChapter.lessonsTotal - heroChapter.lessonsRead) : 0
  const remainingMcqs = heroChapter ? Math.max(0, heroChapter.questionsTotal - heroChapter.questionsAnswered) : 0

  return (
    <main className="max-w-[1160px] mx-auto px-4 sm:px-6 py-7 sm:py-10 pb-24 md:pb-14">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_272px] gap-8 lg:gap-10 items-start">
        {/* Main Column */}
        <div className="min-w-0 space-y-6">
          {/* Hero Continue Card — tied to REAL chapter mastery */}
          <section
            aria-labelledby="home-primary-heading"
            className="bg-panel border-none rounded-2xl p-6 sm:p-7"
          >
            {model.primary ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-[var(--muted)]">
                    {model.primary.lesson
                      ? `${model.primary.lesson.subject} · ${model.primary.lesson.chapter}`
                      : model.primary.eyebrow}
                  </span>
                  <span className="text-xs font-medium text-[var(--accent)]">
                    {model.primary.eyebrow}
                  </span>
                </div>

                <h1
                  id="home-primary-heading"
                  tabIndex={-1}
                  className="text-2xl sm:text-[28px] font-semibold text-[var(--text-strong)] tracking-tight leading-snug outline-none"
                >
                  {model.primary.title}
                </h1>
                {model.primary.subtitle && (
                  <p className="text-sm text-[var(--muted)] mt-1.5">
                    {model.primary.subtitle}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 mt-6">
                  <Link
                    to={model.primary.href}
                    className="inline-flex items-center gap-2 px-6 min-h-[46px] rounded-full bg-[var(--text-strong)] text-[var(--canvas)] text-sm font-semibold border-0 hover:opacity-90 transition-opacity"
                  >
                    {model.primary.ctaLabel}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  {model.primary.secondaryHref && (
                    <Link
                      to={model.primary.secondaryHref}
                      className="inline-flex items-center px-4 min-h-[46px] rounded-full bg-inset hover:bg-hover border-0 text-sm font-medium text-[var(--text)] transition-colors"
                    >
                      {model.primary.secondaryLabel}
                    </Link>
                  )}
                </div>

                {heroChapter && (
                  <div className="mt-6 pt-5 border-t border-line space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                      <span className="font-medium text-[var(--text-strong)] inline-flex items-center gap-1.5">
                        {heroChapter.isMastered ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[var(--success)]" aria-hidden="true" />
                            Chapter mastered
                          </>
                        ) : (
                          `${heroChapter.masteryPct}% chapter mastery`
                        )}
                      </span>
                      <span className="text-[var(--muted)]">
                        {heroChapter.isMastered
                          ? 'All lessons and MCQs cleared'
                          : [
                              remainingLessons > 0 ? `${remainingLessons} ${remainingLessons === 1 ? 'lesson' : 'lessons'}` : '',
                              remainingMcqs > 0 ? `${remainingMcqs} ${remainingMcqs === 1 ? 'MCQ' : 'MCQs'}` : '',
                              heroChapter.dueCount > 0 ? `${heroChapter.dueCount} due` : '',
                            ].filter(Boolean).join(' · ') + ' left'}
                      </span>
                    </div>
                    <MasteryBar
                      pct={heroChapter.masteryPct}
                      mastered={heroChapter.isMastered}
                      pulseKey={momentum.pulseEvent?.chapterKey === heroChapter.key ? momentum.pulseEvent.id : 0}
                      reducedMotion={momentum.reducedMotion}
                      heightClass="h-2"
                      label={`${heroChapter.chapter} mastery`}
                    />
                  </div>
                )}
              </>
            ) : (
              <>
                <h1
                  id="home-primary-heading"
                  tabIndex={-1}
                  className="text-2xl sm:text-3xl font-semibold text-[var(--text-strong)] tracking-tight outline-none"
                >
                  You&apos;re caught up
                </h1>
                <p className="text-sm text-[var(--muted)] mt-1.5">
                  No pending retries or open lessons right now.
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-5">
                  <Link
                    to="/saved"
                    className="inline-flex items-center px-5 min-h-[44px] rounded-full bg-[var(--text-strong)] text-[var(--canvas)] text-sm font-semibold border-0"
                  >
                    Browse saved topics
                  </Link>
                  <Link
                    to="/library"
                    className="inline-flex items-center px-4 min-h-[44px] rounded-full bg-inset hover:bg-hover border-0 text-sm font-medium text-[var(--text)]"
                  >
                    Open Library
                  </Link>
                </div>
              </>
            )}
          </section>

          {/* Merged Progress & Subjects overview */}
          <section aria-labelledby="home-progress-heading" className="bg-panel border-none rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <h2 id="home-progress-heading" className="text-xs font-medium text-[var(--muted)]">
                  Syllabus mastery
                </h2>
                <div className="flex items-baseline gap-3 tabular-nums">
                  <span className="text-2xl sm:text-3xl font-bold text-[var(--text-strong)]">
                    {overallMastery.overallPct}%
                  </span>
                  <span className="font-mono text-xs text-[var(--muted)]">
                    {overallMastery.masteredCount}/{overallMastery.totalChapters} chapters mastered
                  </span>
                </div>
              </div>
            </div>

            <MasteryBar
              pct={overallMastery.overallPct}
              mastered={overallMastery.totalChapters > 0 && overallMastery.masteredCount === overallMastery.totalChapters}
              reducedMotion={momentum.reducedMotion}
              heightClass="h-2"
              label="Overall syllabus mastery"
            />

            <div className="divide-y divide-line border-t border-line pt-1">
              {subjectMastery.map((sub) => {
                const isOpen = Boolean(expandedSubjects[sub.subject])
                const accText = sub.accuracy === null ? '—' : `${Math.round(sub.accuracy * 100)}%`
                return (
                  <div key={sub.subject}>
                    <button
                      type="button"
                      onClick={() => setExpandedSubjects((prev) => ({ ...prev, [sub.subject]: !prev[sub.subject] }))}
                      aria-expanded={isOpen}
                      className="w-full py-3.5 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4 hover:bg-hover/60 -mx-2 px-2 rounded-lg transition-colors text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-2 sm:w-36 shrink-0">
                        {isOpen ? (
                          <ChevronDown className="w-4 h-4 text-[var(--muted)] shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-[var(--muted)] shrink-0" aria-hidden="true" />
                        )}
                        <span className="text-sm font-medium text-[var(--text-strong)]">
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
                      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-mono text-[11px] text-[var(--muted)] tabular-nums shrink-0 sm:justify-end">
                        <span className="font-semibold text-[var(--text-strong)]">{sub.masteryPct}%</span>
                        <span>{sub.lessonsRead}/{sub.lessonsTotal}</span>
                        <span>Acc {accText}</span>
                        {sub.dueCount > 0 && (
                          <span className="text-[var(--warning)] font-semibold">{sub.dueCount} due</span>
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="divide-y divide-line pb-2 pl-6 sm:pl-8">
                        {sub.chapters.map((ch) => {
                          const cm = computeChapterMastery(ch, snapshot, todayKey)
                          return (
                            <div
                              key={ch.key}
                              className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                            >
                              <Link
                                to={`/library?subject=${encodeURIComponent(ch.subject)}&chapter=${encodeURIComponent(ch.key)}`}
                                className="font-medium text-[var(--text-strong)] hover:text-[var(--accent)] transition-colors"
                              >
                                {ch.chapter}
                              </Link>
                              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-mono text-[11px] text-[var(--muted)] tabular-nums">
                                <span className={cm.isMastered ? 'text-[var(--success)] font-semibold' : ''}>
                                  {cm.isMastered ? 'Mastered' : `${cm.masteryPct}%`}
                                </span>
                                <span>{ch.lessonsRead}/{ch.lessonsTotal} read</span>
                                <span>{ch.questionsAnswered}/{ch.questionsTotal} answered</span>
                                {ch.dueCount > 0 && (
                                  <Link to="/review" className="text-[var(--warning)] font-semibold hover:underline">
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

          {/* Achievements */}
          {FEATURE_FLAGS.rewards && (
            <section id="achievements" aria-labelledby="achievements-heading" className="scroll-mt-24 space-y-3">
              <h2 id="achievements-heading" className="text-sm font-semibold text-[var(--text-strong)]">
                Achievements
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                {ACHIEVEMENTS.map((entry) => {
                  const earned = entry.momentumCheck
                    ? entry.momentumCheck(achievementCtx)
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
                          <span className="inline-flex items-center text-[var(--success)] shrink-0">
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
        </div>

        {/* Right Rail */}
        <aside className="lg:border-l lg:border-line lg:pl-8 space-y-7">
          {showMascot && (
            <div className="hidden lg:block">
              <Mascot pose="home" size={76} />
            </div>
          )}

          <ReadHeatmap snapshot={snapshot} todayKey={todayKey} />

          {FEATURE_FLAGS.weeklyGoals && WeekSummary && (
            <div>
              <WeekSummary compact />
            </div>
          )}

          <div>
            <h2 className="text-sm font-semibold text-[var(--text-strong)] mb-3">
              Saved
            </h2>
            {model.saved.length === 0 ? (
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Bookmark sections while reading to keep them close.
              </p>
            ) : (
              <ul className="space-y-2.5 mb-3">
                {model.saved.map((item) => (
                  <li key={item.key}>
                    <Link
                      to={
                        item.missing
                          ? '/saved'
                          : item.anchor === 'top'
                            ? `/learn/${encodeURIComponent(item.lessonId)}`
                            : `/learn/${encodeURIComponent(item.lessonId)}#${encodeURIComponent(item.anchor)}`
                      }
                      className="text-sm text-[var(--text)] hover:text-[var(--accent)] transition-colors block truncate"
                    >
                      {item.anchor === 'top' ? item.lessonTitle : item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <Link
              to="/saved"
              className="text-xs font-medium text-[var(--accent)] hover:underline underline-offset-4"
            >
              Open all saved
            </Link>
          </div>

          {momentumEnabled && (
            <section
              aria-label="Focus sprint"
              className="bg-panel border-none rounded-2xl p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-semibold text-[var(--text-strong)]">
                  Focus sprint
                </h2>
                <span className="font-mono text-[11px] text-[var(--muted)] tabular-nums">
                  {momentum.state.sprint?.completedCount || 0} done
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="font-mono text-2xl font-bold text-[var(--text-strong)] tabular-nums">
                  {sprintRunning
                    ? formatClock(momentum.sprintRemainingMs)
                    : `${String(sprintMinutes).padStart(2, '0')}:00`}
                </div>

                <button
                  type="button"
                  onClick={handleSprintToggle}
                  className={`inline-flex items-center gap-1.5 px-3.5 min-h-[36px] rounded-xl border-0 text-xs font-bold transition-all cursor-pointer active:scale-[0.98] shrink-0 ${
                    sprintRunning
                      ? 'bg-inset hover:bg-hover text-[var(--text-strong)]'
                      : 'bg-[var(--text-strong)] text-[var(--canvas)] hover:opacity-90'
                  }`}
                >
                  {sprintRunning ? (
                    <>
                      <Square className="w-3 h-3" aria-hidden="true" />
                      Stop
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3" aria-hidden="true" />
                      {sprintCoins > 0 ? `+${sprintCoins}` : 'Start'}
                    </>
                  )}
                </button>
              </div>

              {!sprintRunning && (
                <div className="flex items-center justify-between pt-2 border-t border-line">
                  <span className="text-[11px] text-[var(--muted)]">Duration</span>
                  <div className="inline-flex items-center gap-1.5">
                    <input
                      type="number"
                      min={1}
                      max={MAX_SPRINT_MINUTES}
                      value={sprintMinutes}
                      onChange={(e) => momentum.dispatch({ type: 'UPDATE_SETTINGS', settings: { sprintMinutes: e.target.value } })}
                      aria-label="Focus sprint duration in minutes"
                      className="w-16 bg-transparent border border-line focus:border-[var(--line-strong)] rounded-lg px-2 py-1 font-mono text-xs text-center text-[var(--text-strong)] outline-none"
                    />
                    <span className="text-[11px] text-[var(--muted)]">mins</span>
                  </div>
                </div>
              )}
            </section>
          )}

          {momentumEnabled && (
            <section
              aria-label="Daily momentum"
              className="bg-panel border-none rounded-2xl p-4 space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                  <span className="font-semibold text-[var(--text-strong)]">
                    Today
                  </span>
                  <span className={todayBucket.goalClaimed ? 'text-[var(--success)] font-semibold' : 'font-mono text-[var(--muted)]'}>
                    {todayBucket.actions}/{dailyGoal}{todayBucket.goalClaimed ? ' earned' : ''}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-inset overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-[width] duration-300 ease-out ${
                      todayBucket.goalClaimed ? 'bg-[var(--success)]' : 'bg-[var(--text-strong)]'
                    }`}
                    style={{ width: `${dailyPct}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-line text-xs tabular-nums">
                <div className="inline-flex items-center gap-1.5">
                  <Flame
                    className={`w-3.5 h-3.5 ${(momentum.state.streak?.current || 0) > 0 ? 'text-[var(--warning)]' : 'text-[var(--muted)]'}`}
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-[var(--text-strong)]">
                    {momentum.state.streak?.current || 0}d
                  </span>
                  <span className="text-[var(--muted)]">streak</span>
                </div>

                <Link
                  to="/rewards"
                  className="inline-flex items-center gap-1.5 group"
                >
                  <Coins className="w-3.5 h-3.5 text-[var(--warning)]" aria-hidden="true" />
                  <span className="font-semibold text-[var(--text-strong)]">
                    {momentum.state.coins}
                  </span>
                  <span className={`font-medium transition-colors ${
                    canRoll
                      ? 'text-[var(--warning)] group-hover:underline underline-offset-4'
                      : 'text-[var(--muted)] group-hover:text-[var(--text-strong)]'
                  }`}>
                    {momentum.state.freeRolls > 0
                      ? `${momentum.state.freeRolls} free`
                      : canRoll
                        ? 'Roll'
                        : 'coins'}
                  </span>
                </Link>
              </div>
            </section>
          )}
        </aside>
      </div>
    </main>
  )
}
