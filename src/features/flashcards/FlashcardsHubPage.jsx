import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Layers,
  RefreshCw,
  Search,
  Shuffle,
  Star,
  X,
} from 'lucide-react'
import { useCatalog } from '@/features/content/contentContext.jsx'
import { useFlashcards } from '@/features/flashcards/flashcardsContext.jsx'
import { getLocalDay } from '@/features/shared/calendar.js'
import { getOwn } from '@/features/store/schema.js'
import MasteryBar from '@/features/momentum/MasteryBar.jsx'

export default function FlashcardsHubPage() {
  const { catalog, chapters, subjects, loading: catalogLoading } = useCatalog()
  const {
    index,
    indexLoading,
    indexError,
    retryIndex,
    state,
    getDecksForLesson,
    getLessonStats,
    getChapterStats,
  } = useFlashcards()

  const [subjectFilter, setSubjectFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState({})

  const todayKey = getLocalDay()
  const reviewedToday = state.dailyReviews?.[todayKey] || 0
  const totalStarred = Object.keys(state.starred || {}).length
  const totalMastered = useMemo(
    () =>
      Object.values(state.cards || {}).filter(
        (c) => c && (c.rating === 'good' || c.rating === 'easy')
      ).length,
    [state.cards]
  )

  const lastLesson = useMemo(() => {
    const id = state.lastStudied?.lessonId
    return id && catalog?.byId ? getOwn(catalog.byId, id, null) : null
  }, [state.lastStudied, catalog])

  const lastLessonStats = lastLesson ? getLessonStats(lastLesson.id) : null

  const filteredBySubject = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const map = new Map()

    for (const ch of chapters) {
      if (subjectFilter !== 'All' && ch.subject !== subjectFilter) continue
      const chapterMatches = needle && ch.chapter.toLowerCase().includes(needle)
      const matchingLessons = ch.lessons.filter((l) => {
        if (getDecksForLesson(l.id).length === 0) return false
        if (!needle || chapterMatches) return true
        return (
          l.title.toLowerCase().includes(needle) ||
          (l.summary || '').toLowerCase().includes(needle)
        )
      })
      if (matchingLessons.length === 0) continue
      if (!map.has(ch.subject)) map.set(ch.subject, [])
      map.get(ch.subject).push({ chapter: ch, lessons: matchingLessons })
    }

    return subjects
      .filter((s) => map.has(s))
      .map((subject) => ({ subject, chapters: map.get(subject) }))
  }, [chapters, subjects, subjectFilter, query, getDecksForLesson])

  const isSearching = Boolean(query.trim())

  const toggleChapter = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  // Pick one stable chapter link per subject for quick drill
  const [seed] = useState(() => Math.floor(Math.random() * 1000))
  const quickMixBySubject = useMemo(() => {
    const out = {}
    for (const sub of subjects) {
      const chs = chapters.filter((c) => c.subject === sub && getChapterStats(c).totalCards > 0)
      if (chs.length > 0) out[sub] = chs[seed % chs.length]
    }
    return out
  }, [chapters, subjects, getChapterStats, seed])

  if (catalogLoading || indexLoading) {
    return (
      <main className="max-w-[1160px] mx-auto px-4 sm:px-6 py-10 space-y-4">
        <div className="h-8 w-44 rounded bg-panel animate-pulse" />
        <div className="h-32 rounded-2xl bg-panel animate-pulse" />
        <div className="h-60 rounded-2xl bg-panel animate-pulse" />
      </main>
    )
  }

  if (indexError) {
    return (
      <main className="max-w-xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="text-lg font-semibold text-[var(--text-strong)] mb-2">
          Flashcards unavailable
        </h1>
        <p className="text-sm text-[var(--muted)] mb-5">{indexError}</p>
        <button
          type="button"
          onClick={retryIndex}
          className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-[var(--text-strong)] text-[var(--canvas)] text-sm font-semibold"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          Retry
        </button>
      </main>
    )
  }

  return (
    <main className="max-w-[1160px] mx-auto px-4 sm:px-6 py-8 sm:py-10 pb-24 md:pb-12 space-y-7">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1
            tabIndex={-1}
            className="text-2xl sm:text-3xl font-semibold text-[var(--text-strong)] tracking-tight outline-none"
          >
            Flashcards
          </h1>
          <p className="text-sm text-[var(--muted)] mt-1 tabular-nums">
            {index?.totalCards?.toLocaleString() || 0} atomic cards across {index?.totalDecks?.toLocaleString() || 0} decks and {index?.totalLessons || 0} lessons.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs tabular-nums">
          <div>
            <span className="font-semibold text-[var(--text-strong)]">{reviewedToday}</span>{' '}
            <span className="text-[var(--muted)]">reviewed today</span>
          </div>
          <div>
            <span className="font-semibold text-[var(--success)]">{totalMastered}</span>{' '}
            <span className="text-[var(--muted)]">mastered</span>
          </div>
          {totalStarred > 0 && (
            <div className="inline-flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-[var(--warning)]" fill="currentColor" aria-hidden="true" />
              <span className="font-semibold text-[var(--text-strong)]">{totalStarred}</span>{' '}
              <span className="text-[var(--muted)]">starred</span>
            </div>
          )}
        </div>
      </div>

      {/* Continue card or Quick mix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {lastLesson ? (
          <Link
            to={`/flashcards/${encodeURIComponent(lastLesson.id)}?deck=${state.lastStudied?.deckNumber || 1}`}
            className="md:col-span-2 group rounded-2xl bg-panel border border-line hover:border-[var(--line-strong)] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors"
          >
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[var(--accent)]">
                Continue studying · {lastLesson.subject}
              </div>
              <h2 className="text-lg sm:text-xl font-semibold text-[var(--text-strong)] tracking-tight">
                {lastLesson.title}
              </h2>
              <p className="text-xs text-[var(--muted)] tabular-nums">
                {lastLesson.chapter} · {lastLessonStats?.mastered || 0} of {lastLessonStats?.totalCards || 20} mastered
              </p>
            </div>
            <div className="space-y-2.5">
              <MasteryBar
                pct={lastLessonStats?.pct || 0}
                mastered={(lastLessonStats?.pct || 0) >= 100}
                heightClass="h-1.5"
                label="Lesson flashcard mastery"
              />
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors">
                Resume deck
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ) : (
          <div className="md:col-span-2 rounded-2xl bg-panel border border-line p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[var(--accent)]">
                Active recall decks
              </div>
              <h2 className="text-lg sm:text-xl font-semibold text-[var(--text-strong)] tracking-tight">
                Pick any lesson or chapter deck to flip
              </h2>
              <p className="text-sm text-[var(--muted)]">
                Use <kbd className="font-mono text-xs px-1.5 py-0.5 rounded bg-inset border border-line">Space</kbd> to flip, <kbd className="font-mono text-xs px-1.5 py-0.5 rounded bg-inset border border-line">1–4</kbd> to rate, or swipe cards left and right.
              </p>
            </div>
          </div>
        )}

        <div className="rounded-2xl bg-panel border border-line p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
            <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
            Random chapter mix (20)
          </div>
          <div className="space-y-1.5">
            {subjects.map((sub) => {
              const target = quickMixBySubject[sub]
              if (!target) return null
              return (
                <Link
                  key={sub}
                  to={`/flashcards/chapter/${encodeURIComponent(target.key)}?deck=sample`}
                  className="flex items-center justify-between gap-2 px-3 min-h-[38px] rounded-lg bg-inset hover:bg-hover text-xs font-medium text-[var(--text-strong)] transition-colors"
                >
                  <span>{sub}</span>
                  <span className="text-[var(--muted)] truncate max-w-[140px]">{target.chapter}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      {/* Search + Subject filter */}
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters or lesson decks…"
            aria-label="Search flashcard decks"
            className="w-full h-11 pl-10 pr-10 rounded-lg border border-line bg-panel text-sm text-[var(--text-strong)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-1 top-1/2 -translate-y-1/2 p-2 text-[var(--muted)] hover:text-[var(--text-strong)]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filter decks by subject"
          className="inline-flex items-center bg-panel border border-line rounded-lg p-1 gap-0.5 overflow-x-auto max-w-full"
        >
          {['All', ...subjects].map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSubjectFilter(sub)}
              aria-pressed={subjectFilter === sub}
              className={`px-3 min-h-[34px] rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                subjectFilter === sub
                  ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                  : 'text-[var(--muted)] hover:text-[var(--text-strong)]'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      </div>

      {/* Chapter & Lesson Deck Browser */}
      {filteredBySubject.length === 0 ? (
        <div className="rounded-2xl bg-panel p-10 text-center text-sm text-[var(--muted)]">
          No flashcard decks match your search.
        </div>
      ) : (
        <div className="space-y-8">
          {filteredBySubject.map(({ subject, chapters: chRows }) => (
            <section key={subject}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-[var(--text-strong)] tracking-tight">
                  {subject}
                </h2>
                <span className="text-xs text-[var(--muted)] tabular-nums">
                  {chRows.length} {chRows.length === 1 ? 'chapter' : 'chapters'}
                </span>
              </div>

              <div className="bg-panel rounded-2xl divide-y divide-line overflow-hidden">
                {chRows.map(({ chapter: ch, lessons }) => {
                  const isOpen = isSearching || Boolean(expanded[ch.key])
                  const chStats = getChapterStats(ch)

                  return (
                    <div key={ch.key}>
                      <div className="flex items-center justify-between gap-2 px-4 sm:px-5 hover:bg-hover transition-colors">
                        <button
                          type="button"
                          onClick={() => toggleChapter(ch.key)}
                          aria-expanded={isOpen}
                          className="flex-1 min-w-0 py-3.5 min-h-[54px] flex items-center gap-3 text-left"
                        >
                          {isOpen ? (
                            <ChevronDown className="w-4 h-4 text-[var(--muted)] shrink-0" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-[var(--muted)] shrink-0" aria-hidden="true" />
                          )}
                          <span className="font-medium text-sm sm:text-[15px] text-[var(--text-strong)] truncate">
                            {ch.chapter}
                          </span>
                        </button>

                        <div className="flex items-center gap-3 shrink-0">
                          {chStats.pct > 0 && (
                            <div className="hidden sm:block w-16">
                              <MasteryBar pct={chStats.pct} mastered={chStats.pct >= 100} heightClass="h-1.5" label={`${ch.chapter} flashcard progress`} />
                            </div>
                          )}
                          <span className="text-xs text-[var(--muted)] tabular-nums hidden sm:inline">
                            {chStats.mastered > 0
                              ? `${chStats.mastered}/${chStats.totalCards}`
                              : `${chStats.totalCards} cards`}
                          </span>
                          <Link
                            to={`/flashcards/chapter/${encodeURIComponent(ch.key)}?deck=sample`}
                            className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-full bg-inset hover:bg-[var(--accent)] hover:text-[var(--on-accent)] text-xs font-medium text-[var(--text-strong)] transition-colors"
                          >
                            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Mix</span>
                          </Link>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="divide-y divide-line border-t border-line bg-inset/40">
                          {lessons.map((lesson) => {
                            const stats = getLessonStats(lesson.id)
                            const decks = getDecksForLesson(lesson.id)
                            return (
                              <div
                                key={lesson.id}
                                className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 px-4 sm:pl-12 sm:pr-5 py-3 hover:bg-hover transition-colors"
                              >
                                <Link
                                  to={`/flashcards/${encodeURIComponent(lesson.id)}`}
                                  className="min-w-0 flex-1"
                                >
                                  <div className="text-sm font-medium text-[var(--text-strong)] truncate">
                                    {lesson.title}
                                  </div>
                                  <div className="text-xs text-[var(--muted)] tabular-nums mt-0.5">
                                    {decks.length} {decks.length === 1 ? 'deck' : 'decks'} · {stats.totalCards} cards
                                    {stats.mastered > 0 ? ` · ${stats.mastered} mastered` : ''}
                                  </div>
                                </Link>
                                <div className="flex items-center gap-1.5 shrink-0 pl-0 sm:pl-2">
                                  {decks.length > 1 && decks.map((d) => (
                                    <Link
                                      key={d.id}
                                      to={`/flashcards/${encodeURIComponent(lesson.id)}?deck=${d.n}`}
                                      className="inline-flex items-center px-2.5 min-h-[32px] rounded-md bg-panel border border-line hover:border-[var(--accent)] text-xs font-medium text-[var(--text)] transition-colors"
                                      title={d.t}
                                    >
                                      D{d.n}
                                    </Link>
                                  ))}
                                  <Link
                                    to={`/flashcards/${encodeURIComponent(lesson.id)}${decks.length > 1 ? '?deck=all' : ''}`}
                                    className="inline-flex items-center gap-1 px-3 min-h-[32px] rounded-md bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] text-xs font-semibold transition-colors"
                                  >
                                    Study
                                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                                  </Link>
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
          ))}
        </div>
      )}
    </main>
  )
}
