import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Search,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  BookOpen,
  Clock,
  HelpCircle,
  RefreshCw,
  Bookmark,
  Layers,
  RotateCcw,
  X,
} from 'lucide-react'
import { useCatalog } from '@/features/content/contentContext.jsx'
import { useStudy } from '@/features/store/studyContext.jsx'
import { useFlashcards } from '@/features/flashcards/flashcardsContext.jsx'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'
import { getLessonStats } from '@/features/store/selectors.js'
import { useMomentum } from '@/features/momentum/momentumContext.jsx'
import {
  computeChapterMastery,
  getLessonCheckpointCount,
} from '@/features/momentum/chapterMastery.js'
import MasteryBar from '@/features/momentum/MasteryBar.jsx'
import {
  buildSearchIndex,
  searchCatalog,
  splitHighlightSegments,
} from '@/features/search/searchIndex.js'

const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'read', label: 'Read' },
  { value: 'saved', label: 'Saved' },
  { value: 'review', label: 'Needs review' },
]

function Highlight({ text, tokens }) {
  const parts = useMemo(() => splitHighlightSegments(text, tokens), [text, tokens])
  return (
    <>
      {parts.map((p, i) =>
        p.match ? (
          <mark
            key={i}
            className="bg-[var(--accent-soft)] text-[var(--text-strong)] rounded px-0.5 font-medium"
          >
            {p.text}
          </mark>
        ) : (
          <React.Fragment key={i}>{p.text}</React.Fragment>
        )
      )}
    </>
  )
}

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { lessons, chapters, subjects, loading, error, retry } = useCatalog()
  const { snapshot } = useStudy()
  const momentum = useMomentum()
  const flashcards = useFlashcards()

  const activeExam = searchParams.get('exam') || 'All'
  const activeSubject = searchParams.get('subject') || 'All'
  const activeChapter = searchParams.get('chapter') || ''
  const activeStatus = searchParams.get('status') || 'all'
  const query = searchParams.get('q') || ''

  const [manualExpanded, setManualExpanded] = useState({})
  const headingRef = useRef(null)

  const searchIndex = useMemo(() => buildSearchIndex(lessons), [lessons])

  const exams = useMemo(() => {
    const set = new Set(lessons.map((l) => l.exam || 'JEE'))
    return ['All', ...Array.from(set).sort()]
  }, [lessons])

  // Auto-expand targeted chapter from URL param without wiping manual state
  useEffect(() => {
    if (activeChapter) {
      setManualExpanded((prev) => ({ ...prev, [activeChapter]: true }))
    }
  }, [activeChapter])

  const updateParam = (key, value, { replace = false } = {}) => {
    const next = new URLSearchParams(searchParams)
    if (!value || value === 'All' || value === 'all') {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setSearchParams(next, { replace })
  }

  const clearFilters = () => {
    setSearchParams({}, { replace: false })
  }

  const searchOutcome = useMemo(() => {
    if (!query.trim()) return { ids: null, suggestion: null, queryTokens: [] }
    const res = searchCatalog(searchIndex, query)
    return {
      ids: new Set(res.hits.map((h) => h.lesson.id)),
      suggestion: res.suggestion,
      queryTokens: res.queryTokens,
    }
  }, [searchIndex, query])

  const matchesStatus = (stats) => {
    switch (activeStatus) {
      case 'unread':
        return !stats.isRead
      case 'in-progress':
        return !stats.isRead && (stats.hasPosition || (stats.answered > 0 && !stats.quizComplete))
      case 'read':
        return stats.isRead
      case 'saved':
        return stats.isSaved
      case 'review':
        return stats.dueCount > 0
      default:
        return true
    }
  }

  const hasActiveFilter = Boolean(
    activeExam !== 'All' ||
      activeSubject !== 'All' ||
      activeChapter ||
      activeStatus !== 'all' ||
      query.trim()
  )

  const groupedBySubject = useMemo(() => {
    const bySub = new Map()
    for (const ch of chapters) {
      if (activeExam !== 'All' && ch.exam !== activeExam) continue
      if (activeSubject !== 'All' && ch.subject !== activeSubject) continue
      if (activeChapter && ch.key !== activeChapter && ch.chapter !== activeChapter) continue

      const fullTotal = ch.lessons.length
      const fullRead = ch.lessons.filter((l) => Boolean(snapshot?.read?.[l.id])).length
      const matching = ch.lessons.filter((l) => {
        if (searchOutcome.ids && !searchOutcome.ids.has(l.id)) return false
        const stats = getLessonStats(snapshot, l)
        return matchesStatus(stats)
      })

      if (matching.length === 0) continue

      if (!bySub.has(ch.subject)) bySub.set(ch.subject, [])
      bySub.get(ch.subject).push({
        chapter: ch,
        fullTotal,
        fullRead,
        matching,
      })
    }

    return subjects
      .filter((s) => bySub.has(s))
      .map((subject) => ({
        subject,
        chapters: bySub.get(subject),
      }))
  }, [chapters, subjects, activeExam, activeSubject, activeChapter, activeStatus, searchOutcome.ids, snapshot])

  const totalMatching = useMemo(
    () =>
      groupedBySubject.reduce(
        (sum, s) => sum + s.chapters.reduce((cSum, c) => cSum + c.matching.length, 0),
        0
      ),
    [groupedBySubject]
  )

  const isFilteredByQueryOrStatus = Boolean(query.trim() || activeStatus !== 'all')

  const toggleChapter = (key) => {
    setManualExpanded((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <main className="max-w-[1160px] mx-auto px-4 sm:px-6 py-8 sm:py-10 pb-24 md:pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="text-2xl sm:text-3xl font-semibold text-[var(--text-strong)] tracking-tight focus:outline-none"
          >
            Library
          </h1>
          <p className="text-sm text-[var(--muted)] mt-1">
            Browse every chapter in teaching order, filter by status, and jump right into notes.
          </p>
        </div>

        {!loading && !error && (
          <div className="text-xs text-[var(--muted)] tabular-nums">
            {hasActiveFilter
              ? `${totalMatching} matching ${totalMatching === 1 ? 'lesson' : 'lessons'}`
              : `${chapters.length} chapters, ${lessons.length} lessons`}
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="space-y-3 mb-7">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => updateParam('q', e.target.value, { replace: true })}
              placeholder="Filter chapters, topics, or formulas…"
              aria-label="Filter library lessons"
              className="w-full h-11 pl-10 pr-10 rounded-lg border border-[var(--line)] bg-[var(--panel)] text-sm text-[var(--text-strong)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateParam('q', '', { replace: true })}
                aria-label="Clear text filter"
                className="absolute right-1 top-1/2 -translate-y-1/2 p-2 text-[var(--muted)] hover:text-[var(--text-strong)]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {exams.length > 2 && (
              <div className="inline-flex items-center bg-[var(--panel)] border border-[var(--line)] rounded-lg p-1 gap-0.5">
                {exams.map((exam) => (
                  <button
                    key={exam}
                    type="button"
                    onClick={() => updateParam('exam', exam)}
                    aria-pressed={activeExam === exam}
                    className={`px-3 min-h-[34px] rounded-md text-xs font-medium transition-colors ${
                      activeExam === exam
                        ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                        : 'text-[var(--muted)] hover:text-[var(--text-strong)]'
                    }`}
                  >
                    {exam}
                  </button>
                ))}
              </div>
            )}

            <div
              role="group"
              aria-label="Filter by subject"
              className="inline-flex items-center bg-[var(--panel)] border border-[var(--line)] rounded-lg p-1 gap-0.5 overflow-x-auto max-w-full"
            >
              {['All', ...subjects].map((subject) => (
                <button
                  key={subject}
                  type="button"
                  onClick={() => {
                    const next = new URLSearchParams(searchParams)
                    if (subject === 'All') next.delete('subject')
                    else next.set('subject', subject)
                    next.delete('chapter')
                    setSearchParams(next)
                  }}
                  aria-pressed={activeSubject === subject}
                  className={`px-3 min-h-[34px] rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                    activeSubject === subject
                      ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                      : 'text-[var(--muted)] hover:text-[var(--text-strong)]'
                  }`}
                >
                  {subject}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Filter by study status" className="flex flex-wrap items-center gap-1.5">
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => updateParam('status', opt.value)}
                aria-pressed={activeStatus === opt.value}
                className={`px-3 min-h-[36px] rounded-md text-xs font-medium border transition-colors ${
                  activeStatus === opt.value
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-strong)]'
                    : 'border-[var(--line)] bg-[var(--panel)] text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-[var(--hover)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-md text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>

        {searchOutcome.suggestion && query.trim() && (
          <p className="text-xs text-[var(--muted)]">
            No exact match for “{query.trim()}”. Showing suggestions for{' '}
            <button
              type="button"
              onClick={() => updateParam('q', searchOutcome.suggestion, { replace: false })}
              className="text-[var(--accent)] font-medium underline underline-offset-2"
            >
              {searchOutcome.suggestion}
            </button>
            .
          </p>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="space-y-3" role="status" aria-label="Loading library">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-16 rounded-2xl bg-panel animate-pulse" />
          ))}
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="bg-panel border-none rounded-2xl p-8 text-center">
          <p className="text-sm text-[var(--text)] mb-4">{error}</p>
          <button
            type="button"
            onClick={retry}
            className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-[var(--text-strong)] text-[var(--canvas)] text-sm font-semibold border-0 hover:opacity-90 transition-opacity"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Retry
          </button>
        </div>
      )}

      {/* Empty */}
      {!loading && !error && groupedBySubject.length === 0 && (
        <div className="bg-panel border-none rounded-2xl p-10 text-center">
          <p className="text-sm text-[var(--muted)] mb-4">
            No lessons match your current filter.
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-full bg-inset hover:bg-hover border-0 text-sm font-medium text-[var(--text-strong)]"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* Subject -> Chapter -> Lesson */}
      {!loading && !error && groupedBySubject.length > 0 && (
        <div className="space-y-8">
          {groupedBySubject.map(({ subject, chapters: chRows }) => (
            <section key={subject}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-[var(--text-strong)] tracking-tight">
                  {subject}
                </h2>
                <span className="text-xs text-[var(--muted)] tabular-nums">
                  {chRows.length} {chRows.length === 1 ? 'chapter' : 'chapters'}
                </span>
              </div>

              <div className="bg-panel border-none rounded-2xl divide-y divide-line overflow-hidden">
                {chRows.map(({ chapter: ch, fullTotal, fullRead, matching }) => {
                  const isOpen = isFilteredByQueryOrStatus || Boolean(activeChapter) || Boolean(manualExpanded[ch.key])
                  const chMastery = computeChapterMastery(ch, snapshot)
                  const summaryLabel = isFilteredByQueryOrStatus
                    ? `${matching.length} ${matching.length === 1 ? 'match' : 'matches'} · ${fullRead}/${fullTotal}`
                    : `${fullRead}/${fullTotal} read`

                  return (
                    <div key={ch.key}>
                      <button
                        type="button"
                        onClick={() => toggleChapter(ch.key)}
                        aria-expanded={isOpen}
                        className="w-full px-4 sm:px-5 py-3.5 min-h-[54px] flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4 hover:bg-hover transition-colors text-left"
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          {isOpen ? (
                            <ChevronDown className="w-4 h-4 text-[var(--muted)] shrink-0" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-[var(--muted)] shrink-0" aria-hidden="true" />
                          )}
                          <span className="font-medium text-sm sm:text-[15px] text-[var(--text-strong)] truncate">
                            {query.trim() ? (
                              <Highlight text={ch.chapter} tokens={searchOutcome.queryTokens} />
                            ) : (
                              ch.chapter
                            )}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 shrink-0 text-xs tabular-nums pl-7 sm:pl-0">
                          {chMastery.masteryPct > 0 && (
                            <div className="hidden sm:block w-20">
                              <MasteryBar
                                pct={chMastery.masteryPct}
                                mastered={chMastery.isMastered}
                                reducedMotion={momentum.reducedMotion}
                                heightClass="h-1.5"
                                label={`${ch.chapter} mastery`}
                              />
                            </div>
                          )}
                          {chMastery.dueCount > 0 && (
                            <span className="text-[var(--warning)] font-medium">
                              {chMastery.dueCount} due
                            </span>
                          )}
                          <span className={chMastery.isMastered ? 'text-[var(--success)] font-semibold' : 'text-[var(--muted)]'}>
                            {chMastery.isMastered
                              ? 'Mastered'
                              : chMastery.masteryPct > 0
                                ? `${chMastery.masteryPct}% · ${summaryLabel}`
                                : summaryLabel}
                          </span>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="divide-y divide-line border-t border-line">
                          {FEATURE_FLAGS.flashcards && (() => {
                            const chCards = flashcards.getChapterStats(ch)
                            if (chCards.totalCards === 0) return null
                            return (
                              <div className="px-4 sm:pl-12 sm:pr-5 py-2.5 bg-inset/50 flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span className="inline-flex items-center gap-1.5 text-[var(--muted)] tabular-nums">
                                  <Layers className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                                  <span>
                                    {chCards.totalCards} flashcards
                                    {chCards.mastered > 0 ? ` · ${chCards.mastered} mastered` : ` across ${chCards.deckCount} ${chCards.deckCount === 1 ? 'deck' : 'decks'}`}
                                  </span>
                                </span>
                                <div className="flex items-center gap-2">
                                  <Link
                                    to={`/flashcards/chapter/${encodeURIComponent(ch.key)}?deck=sample`}
                                    className="inline-flex items-center gap-1 px-2.5 min-h-[28px] rounded-md bg-panel border border-line hover:border-[var(--accent)] text-[var(--text-strong)] font-medium transition-colors"
                                  >
                                    Quick 20 mix
                                  </Link>
                                  <Link
                                    to={`/flashcards/chapter/${encodeURIComponent(ch.key)}?deck=all`}
                                    className="inline-flex items-center gap-1 px-2.5 min-h-[28px] rounded-md text-[var(--accent)] hover:bg-[var(--accent-soft)] font-medium transition-colors"
                                  >
                                    All chapter cards
                                  </Link>
                                </div>
                              </div>
                            )
                          })()}
                          {matching.map((lesson) => {
                            const stats = getLessonStats(snapshot, lesson)
                            const clearedTopics = getLessonCheckpointCount(momentum.state, lesson.id)
                            const fcStats = FEATURE_FLAGS.flashcards ? flashcards.getLessonStats(lesson.id) : null
                            const hasCards = Boolean(fcStats && fcStats.totalCards > 0)
                            return (
                              <div
                                key={lesson.id}
                                className="flex items-center gap-2 pr-3 sm:pr-4 hover:bg-hover transition-colors"
                              >
                                <Link
                                  to={`/learn/${encodeURIComponent(lesson.id)}`}
                                  className="block flex-1 min-w-0 px-4 sm:pl-12 sm:pr-2 py-3.5"
                                >
                                  <div className="flex items-start justify-between gap-4">
                                    <div className="min-w-0 flex-1">
                                      <div className="flex items-start gap-2">
                                        {stats.isRead ? (
                                          <CheckCircle2 className="w-4 h-4 text-[var(--success)] shrink-0 mt-0.5" aria-label="Read" />
                                        ) : (
                                          <BookOpen className="w-4 h-4 text-[var(--muted)] shrink-0 mt-0.5" aria-hidden="true" />
                                        )}
                                        <h3 className="text-sm font-medium text-[var(--text-strong)] leading-snug">
                                          {query.trim() ? (
                                            <Highlight text={lesson.title} tokens={searchOutcome.queryTokens} />
                                          ) : (
                                            lesson.title
                                          )}
                                        </h3>
                                        {stats.isSaved && (
                                          <Bookmark className="w-3.5 h-3.5 text-[var(--accent)] shrink-0 mt-0.5" aria-label="Saved" />
                                        )}
                                      </div>
                                      {lesson.summary && (
                                        <p className="text-xs text-[var(--muted)] mt-1 line-clamp-2 pl-6">
                                          {query.trim() ? (
                                            <Highlight text={lesson.summary} tokens={searchOutcome.queryTokens} />
                                          ) : (
                                            lesson.summary
                                          )}
                                        </p>
                                      )}
                                    </div>

                                    <div className="hidden sm:flex items-center gap-3 shrink-0 text-xs text-[var(--muted)] mt-0.5 tabular-nums">
                                      {clearedTopics > 0 && !stats.isRead && (
                                        <span className="text-[var(--accent)] font-medium">
                                          {clearedTopics} {clearedTopics === 1 ? 'topic' : 'topics'}
                                        </span>
                                      )}
                                      {stats.dueCount > 0 && (
                                        <span className="text-[var(--warning)] font-medium">
                                          {stats.dueCount} due
                                        </span>
                                      )}
                                      {lesson.readTimeMin > 0 && (
                                        <span className="inline-flex items-center gap-1">
                                          <Clock className="w-3 h-3" aria-hidden="true" />
                                          {lesson.readTimeMin}m
                                        </span>
                                      )}
                                      <span className="inline-flex items-center gap-1">
                                        <HelpCircle className="w-3 h-3" aria-hidden="true" />
                                        {stats.answered > 0
                                          ? `${stats.correct}/${lesson.questionCount || 0}`
                                          : lesson.questionCount || 0}
                                      </span>
                                    </div>
                                  </div>
                                </Link>

                                {hasCards && (
                                  <Link
                                    to={`/flashcards/${encodeURIComponent(lesson.id)}`}
                                    title={`Practice ${fcStats.totalCards} flashcards (${fcStats.deckCount} ${fcStats.deckCount === 1 ? 'deck' : 'decks'})`}
                                    aria-label={`Practice flashcards for ${lesson.title} (${fcStats.totalCards} cards)`}
                                    className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 min-h-[34px] rounded-lg border text-xs font-medium tabular-nums transition-colors ${
                                      fcStats.pct >= 100
                                        ? 'border-[var(--success)] bg-[var(--success-soft)] text-[var(--success)]'
                                        : fcStats.mastered > 0
                                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                                          : 'border-line bg-inset text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft)]'
                                    }`}
                                  >
                                    <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                    <span className="hidden md:inline">Cards</span>
                                    <span>
                                      {fcStats.mastered > 0
                                        ? `${fcStats.mastered}/${fcStats.totalCards}`
                                        : fcStats.totalCards}
                                    </span>
                                  </Link>
                                )}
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
          ))}
        </div>
      )}
    </main>
  )
}
