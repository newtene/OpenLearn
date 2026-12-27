import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Coins, Flame, RefreshCw, Search, X } from 'lucide-react'
import { useCatalog } from '@/features/content/contentContext.jsx'
import { useStudy } from '@/features/store/studyContext.jsx'
import { buildHomeModel } from '@/features/home/buildHomeModel.js'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'
import { getLocalDay, msUntilNextLocalMidnight } from '@/features/shared/calendar.js'
import { getOwn } from '@/features/store/schema.js'
import { useMomentum } from '@/features/momentum/momentumContext.jsx'
import {
  computeAllChapterMastery,
  computeChapterMastery,
  computeSubjectMastery,
} from '@/features/momentum/chapterMastery.js'
import { getRollCost } from '@/features/momentum/schema.js'
import MasteryBar from '@/features/momentum/MasteryBar.jsx'

export default function HomePage({
  onSearch,
  WeekSummary = null,
  Mascot = null,
}) {
  const { catalog, loading, error, retry } = useCatalog()
  const { snapshot, dispatch } = useStudy()
  const momentum = useMomentum()
  const [clockTick, setClockTick] = useState(() => Date.now())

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

          {/* Single unified momentum strip — zero duplicate cards */}
          {momentumEnabled && (
            <section
              aria-label="Daily momentum"
              className="bg-panel border-none rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-4"
            >
              {/* Daily goal */}
              <div className="flex items-center gap-3 min-w-[170px] flex-1">
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center justify-between text-xs tabular-nums">
                    <span className="font-medium text-[var(--text-strong)]">
                      Today
                    </span>
                    <span className={todayBucket.goalClaimed ? 'text-[var(--success)] font-medium' : 'text-[var(--muted)]'}>
                      {todayBucket.actions}/{dailyGoal}{todayBucket.goalClaimed ? ' · bonus earned' : ''}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-inset overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-[width] duration-300 ease-out ${
                        todayBucket.goalClaimed ? 'bg-[var(--success)]' : 'bg-[var(--accent)]'
                      }`}
                      style={{ width: `${dailyPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Streak */}
              <div className="inline-flex items-center gap-2 text-sm tabular-nums shrink-0">
                <Flame
                  className={`w-4 h-4 ${(momentum.state.streak?.current || 0) > 0 ? 'text-[var(--warning)]' : 'text-[var(--muted)]'}`}
                  aria-hidden="true"
                />
                <span className="font-semibold text-[var(--text-strong)]">
                  {momentum.state.streak?.current || 0}d
                </span>
                <span className="text-xs text-[var(--muted)]">streak</span>
              </div>

              {/* Coins & direct Rewards link */}
              <Link
                to="/rewards"
                className="inline-flex items-center gap-2 text-sm tabular-nums shrink-0 group"
              >
                <Coins className="w-4 h-4 text-[var(--warning)]" aria-hidden="true" />
                <span className="font-semibold text-[var(--text-strong)]">
                  {momentum.state.coins}
                </span>
                <span className={`text-xs font-medium transition-colors ${
                  canRoll
                    ? 'text-[var(--warning)] group-hover:underline underline-offset-4'
                    : 'text-[var(--muted)] group-hover:text-[var(--text-strong)]'
                }`}>
                  {momentum.state.freeRolls > 0
                    ? `${momentum.state.freeRolls} free roll`
                    : canRoll
                      ? 'Roll break'
                      : 'coins'}
                </span>
              </Link>
            </section>
          )}

          {/* Next up ledger */}
          {(model.tasks.length > 0 || momentumEnabled) && (
            <section aria-labelledby="home-today-heading" className="pt-1 space-y-2">
              <h2 id="home-today-heading" className="text-sm font-semibold text-[var(--text-strong)]">
                Next up
              </h2>

              <ul className="divide-y divide-line border-t border-b border-line">
                {model.tasks.map((task) => (
                  <li
                    key={task.key}
                    className="py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="text-sm text-[var(--text)]">{task.label}</span>
                      {momentumEnabled && task.href?.startsWith('/review') && (
                        <span className="ml-2 text-xs font-medium text-[var(--success)]">
                          +3 coins each
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Link
                        to={task.href}
                        className="inline-flex items-center px-3.5 min-h-[34px] rounded-full bg-panel hover:bg-hover border-0 text-xs font-medium text-[var(--text-strong)] transition-colors"
                      >
                        {task.ctaLabel}
                      </Link>
                      <button
                        type="button"
                        onClick={() => dispatch({ type: 'HIDE_TASK_FOR_TODAY', taskKey: task.key })}
                        aria-label={`Hide "${task.label}" for today`}
                        title="Hide for today"
                        className="p-2 min-h-[34px] min-w-[34px] flex items-center justify-center rounded-full text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-hover"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}

                {momentumEnabled && (
                  <li className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-sm text-[var(--text)]">
                        All three subjects today
                      </span>
                      <span className="ml-2 text-xs text-[var(--muted)]">
                        {todayBucket.triadClaimed ? 'earned' : '+4 coins'}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-medium">
                      {['Physics', 'Chemistry', 'Mathematics'].map((sub) => {
                        const done = todayBucket.subjects.includes(sub)
                        return (
                          <span
                            key={sub}
                            className={done ? 'text-[var(--success)] font-semibold' : 'text-[var(--muted)]'}
                          >
                            {done ? `✓ ${sub}` : sub}
                          </span>
                        )
                      })}
                    </div>
                  </li>
                )}
              </ul>
            </section>
          )}

          {/* Subjects mastery ledger */}
          <section aria-labelledby="home-subjects-heading" className="pt-1 space-y-2">
            <div className="flex items-center justify-between gap-3">
              <h2 id="home-subjects-heading" className="text-sm font-semibold text-[var(--text-strong)]">
                Subjects
              </h2>
              <span className="text-xs text-[var(--muted)] tabular-nums">
                {overallMastery.masteredCount}/{overallMastery.totalChapters} mastered
              </span>
            </div>
            <div className="divide-y divide-line border-t border-b border-line">
              {subjectMastery.map((sub) => (
                <Link
                  key={sub.subject}
                  to={`/library?subject=${encodeURIComponent(sub.subject)}`}
                  className="py-4 grid grid-cols-1 sm:grid-cols-[136px_1fr_110px_auto] items-center gap-2 sm:gap-4 hover:bg-hover/60 -mx-2 px-2 rounded-lg transition-colors"
                >
                  <span className="text-sm font-medium text-[var(--text-strong)]">
                    {sub.subject}
                  </span>
                  <MasteryBar
                    pct={sub.masteryPct}
                    mastered={sub.masteredChapters === sub.chaptersTotal && sub.chaptersTotal > 0}
                    reducedMotion={momentum.reducedMotion}
                    heightClass="h-1.5"
                    label={`${sub.subject} mastery`}
                  />
                  <span className="text-xs text-[var(--muted)] tabular-nums sm:text-right">
                    {sub.masteryPct}% · {sub.lessonsRead}/{sub.lessonsTotal}
                  </span>
                  <span className="hidden sm:inline text-xs font-medium text-[var(--accent)]">
                    Open
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Right Rail */}
        <aside className="lg:border-l lg:border-line lg:pl-8 space-y-8">
          {showMascot && (
            <div className="hidden lg:block">
              <Mascot pose="home" size={76} />
            </div>
          )}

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
        </aside>
      </div>
    </main>
  )
}
