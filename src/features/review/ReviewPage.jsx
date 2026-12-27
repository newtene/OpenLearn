import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, X, ArrowRight, RefreshCw, AlertCircle, BookOpen } from 'lucide-react'
import { useCatalog } from '@/features/content/contentContext.jsx'
import { fetchQuiz } from '@/features/content/manifest.js'
import { useStudy } from '@/features/store/studyContext.jsx'
import { getDue } from '@/features/store/selectors.js'
import { formatReadableDay, getLocalDay } from '@/features/shared/calendar.js'
import MathMarkdown from '@/components/MathMarkdown.jsx'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'
import { useMomentum } from '@/features/momentum/momentumContext.jsx'

const SESSION_LIMIT = 5

export default function ReviewPage({ Mascot = null }) {
  const { catalog, subjects } = useCatalog()
  const { snapshot, dispatch } = useStudy()
  const momentum = useMomentum()
  const [subjectFilter, setSubjectFilter] = useState('All')
  const [session, setSession] = useState(null) // { items: [], index, results: [], extraPractice }
  const [currentQuiz, setCurrentQuiz] = useState({ status: 'idle', question: null, error: '' })
  const [selectedOption, setSelectedOption] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const quizCacheRef = useRef(new Map())

  const todayKey = getLocalDay()
  const dueInfo = useMemo(
    () => getDue(snapshot, catalog, new Date(), subjectFilter),
    [snapshot, catalog, subjectFilter]
  )

  const loadItemQuestion = useCallback(async (item) => {
    if (!item?.lesson) {
      setCurrentQuiz({ status: 'unavailable', question: null, error: 'Source lesson unavailable.' })
      return
    }
    setCurrentQuiz({ status: 'loading', question: null, error: '' })
    setSelectedOption(null)
    setSubmitted(false)

    try {
      let cached = quizCacheRef.current.get(item.lessonId)
      if (!cached) {
        cached = await fetchQuiz(item.lesson)
        if (cached.status === 'ready') {
          quizCacheRef.current.set(item.lessonId, cached)
        }
      }
      if (cached.status !== 'ready') {
        setCurrentQuiz({ status: 'failed', question: null, error: cached.error || 'Quiz unavailable. Retry' })
        return
      }
      const question = cached.questions.find((q) => q.id === item.questionId)
      if (!question) {
        dispatch({ type: 'FLAG_REVIEW_REVISION', lessonId: item.lessonId, questionId: item.questionId })
        setCurrentQuiz({
          status: 'unavailable',
          question: null,
          error: 'This question changed or was removed in the source lesson.',
        })
        return
      }
      setCurrentQuiz({ status: 'ready', question, error: '' })
    } catch {
      setCurrentQuiz({ status: 'failed', question: null, error: 'Quiz unavailable. Retry' })
    }
  }, [dispatch])

  // Prefetch next quiz in session
  useEffect(() => {
    if (!session) return
    const nextItem = session.items[session.index + 1]
    if (nextItem?.lesson && !quizCacheRef.current.has(nextItem.lessonId)) {
      fetchQuiz(nextItem.lesson)
        .then((res) => {
          if (res.status === 'ready') quizCacheRef.current.set(nextItem.lessonId, res)
        })
        .catch(() => {})
    }
  }, [session])

  const startSession = (extraPractice = false) => {
    const items = dueInfo.due.slice(0, SESSION_LIMIT)
    if (items.length === 0) return
    setSession({
      items,
      index: 0,
      results: [], // { item, status: 'correct'|'incorrect'|'skipped', nextDueLabel }
      extraPractice,
    })
    loadItemQuestion(items[0])
  }

  const activeItem = session ? session.items[session.index] : null
  const isFinished = Boolean(session && session.index >= session.items.length)

  const handleSubmit = (optionId) => {
    if (submitted || !activeItem || !currentQuiz.question) return
    const isCorrect = optionId === currentQuiz.question.answer
    setSelectedOption(optionId)
    setSubmitted(true)

    if (!session.extraPractice) {
      dispatch({
        type: 'SUBMIT_REVIEW',
        lessonId: activeItem.lessonId,
        questionId: activeItem.questionId,
        selected: optionId,
        isCorrect,
      })
      if (FEATURE_FLAGS.momentum && momentum.state.enabled) {
        const nav = activeItem.lesson ? catalog?.neighbors?.(activeItem.lesson.id) : null
        momentum.dispatch({
          type: 'REWARD_REVIEW',
          lessonId: activeItem.lessonId,
          questionId: activeItem.questionId,
          isCorrect,
          subject: activeItem.lesson?.subject || '',
          chapterKey: nav?.chapter?.key || '',
          chapterName: nav?.chapter?.chapter || activeItem.lesson?.chapter || '',
        })
      }
    }

    setAnnouncement(
      isCorrect
        ? 'Correct retry. Solution is now visible.'
        : 'Incorrect retry. Scheduled for revisit tomorrow. Solution is now visible.'
    )

    setSession((prev) => ({
      ...prev,
      results: [
        ...prev.results,
        {
          item: activeItem,
          status: isCorrect ? 'correct' : 'incorrect',
        },
      ],
    }))
  }

  const handleSkip = () => {
    if (!activeItem) return
    setSession((prev) => {
      const nextIndex = prev.index + 1
      const nextItem = prev.items[nextIndex]
      if (nextItem) loadItemQuestion(nextItem)
      return {
        ...prev,
        index: nextIndex,
        results: [...prev.results, { item: activeItem, status: 'skipped' }],
      }
    })
  }

  const handleNext = () => {
    setSession((prev) => {
      const nextIndex = prev.index + 1
      const nextItem = prev.items[nextIndex]
      if (nextItem) loadItemQuestion(nextItem)
      return { ...prev, index: nextIndex }
    })
  }

  // Summary screen
  if (session && isFinished) {
    const corrected = session.results.filter((r) => r.status === 'correct').length
    const incorrect = session.results.filter((r) => r.status === 'incorrect').length
    const skipped = session.results.filter((r) => r.status === 'skipped').length

    return (
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-10 pb-24 md:pb-12">
        <div className="bg-panel border-none rounded-2xl p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-strong)] tracking-tight">
                Session complete
              </h1>
              <p className="font-mono text-xs text-[var(--muted)] mt-1.5 tabular-nums">
                {corrected} corrected, {incorrect} to revisit tomorrow
                {skipped > 0 ? `, ${skipped} skipped` : ''}
              </p>
            </div>
            {Mascot && (
              <Mascot pose="review" size={56} />
            )}
          </div>

          <ul className="divide-y divide-line my-5">
            {session.results.map(({ item, status }, i) => (
              <li key={`${item.lessonId}-${item.questionId}-${i}`} className="py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[var(--text-strong)] truncate">
                    {item.lesson?.title || item.lessonId}
                  </div>
                  <div className="text-xs text-[var(--muted)] mt-0.5">
                    {status === 'correct'
                      ? 'Advanced in review schedule'
                      : status === 'incorrect'
                        ? 'Revisit tomorrow'
                        : 'Skipped (unavailable)'}
                  </div>
                </div>
                {item.lesson && (
                  <Link
                    to={`/learn/${encodeURIComponent(item.lessonId)}`}
                    className="text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)] underline decoration-[var(--line-strong)] underline-offset-4 shrink-0"
                  >
                    Open notes
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <Link
              to="/"
              className="inline-flex items-center px-6 min-h-[42px] rounded-xl bg-[var(--text-strong)] text-[var(--canvas)] border-0 text-sm font-bold hover:opacity-90 transition-opacity"
            >
              Back home
            </Link>
            <button
              type="button"
              onClick={() => setSession(null)}
              className="inline-flex items-center px-5 min-h-[42px] rounded-xl bg-inset hover:bg-hover border-0 text-sm font-semibold text-[var(--text-strong)] transition-colors cursor-pointer"
            >
              Review overview
            </button>
          </div>
        </div>
      </main>
    )
  }

  // Active review card
  if (session && activeItem) {
    const q = currentQuiz.question
    const isCorrect = submitted && q && selectedOption === q.answer

    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10 pb-24 md:pb-12">
        <div className="sr-only" role="status" aria-live="polite">
          {announcement}
        </div>

        <div className="flex items-start justify-between gap-4 pb-5 mb-8 border-b border-line">
          <div className="min-w-0">
            <div className="font-mono text-xs text-[var(--muted)] tabular-nums">
              Item {session.index + 1} of {session.items.length}
              {session.extraPractice ? ' (Extra practice)' : ''}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[var(--text-strong)] tracking-tight mt-1">
              {activeItem.lesson?.title || activeItem.lessonId}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setSession(null)}
            className="text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)] min-h-[36px] px-3 rounded-lg hover:bg-hover border-0 shrink-0 transition-colors cursor-pointer"
          >
            End session
          </button>
        </div>

        {currentQuiz.status === 'loading' && (
          <div className="h-48 rounded-2xl bg-panel border-none animate-pulse" role="status" aria-label="Loading question" />
        )}

        {(currentQuiz.status === 'failed' || currentQuiz.status === 'unavailable') && (
          <div className="bg-panel border-none rounded-2xl p-6 space-y-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[var(--warning)] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-[var(--text)]">{currentQuiz.error}</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {currentQuiz.status === 'failed' && (
                <button
                  type="button"
                  onClick={() => loadItemQuestion(activeItem)}
                  className="inline-flex items-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-inset hover:bg-hover border-0 text-sm font-semibold text-[var(--text-strong)] cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  Retry
                </button>
              )}
              <button
                type="button"
                onClick={handleSkip}
                className="inline-flex items-center gap-1.5 px-5 min-h-[42px] rounded-xl bg-[var(--text-strong)] text-[var(--canvas)] border-0 text-sm font-bold hover:opacity-90 cursor-pointer"
              >
                Skip item
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {currentQuiz.status === 'ready' && q && (
          <article className="quiz-content">
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted)] mb-4">
              <span className="font-mono">
                {activeItem.lesson?.subject} / {activeItem.lesson?.chapter}
              </span>
              {submitted && (
                <span
                  className={`inline-flex items-center gap-1 border-0 text-[11px] font-medium px-2.5 py-0.5 rounded-md text-white ${
                    isCorrect ? 'bg-emerald-600/85' : 'bg-rose-600/85'
                  }`}
                >
                  {isCorrect ? <Check className="w-3 h-3" aria-hidden="true" /> : <X className="w-3 h-3" aria-hidden="true" />}
                  {isCorrect ? 'Correct' : 'Incorrect'}
                </span>
              )}
            </div>

            <div className="text-[var(--text-strong)] text-base sm:text-[18px] leading-relaxed mb-6 [&_.katex-display]:my-2.5">
              <MathMarkdown content={q.question} notesPath={activeItem.lesson?.notesPath || ''} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {(q.options || []).map((opt) => {
                const isSelected = selectedOption === opt.id
                const isRight = opt.id === q.answer
                let stateClass =
                  'bg-panel hover:bg-hover border-0 text-[var(--text)] cursor-pointer'
                let badgeClass = 'bg-inset border-0 text-[var(--text-strong)]'

                if (submitted) {
                  if (isRight) {
                    stateClass = 'bg-[var(--success-soft)] border-0 text-[var(--text-strong)] cursor-default'
                    badgeClass = 'bg-emerald-600 border-0 text-white'
                  } else if (isSelected && !isRight) {
                    stateClass = 'bg-[var(--error-soft)] border-0 text-[var(--text-strong)] cursor-default'
                    badgeClass = 'bg-rose-600 border-0 text-white'
                  } else {
                    stateClass = 'bg-panel border-0 text-[var(--muted)] cursor-default opacity-55'
                    badgeClass = 'bg-inset border-0 text-[var(--muted)]'
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={submitted}
                    onClick={() => handleSubmit(opt.id)}
                    className={`w-full text-left rounded-2xl border-0 p-4 min-h-[54px] transition-colors flex items-start gap-3.5 ${stateClass}`}
                  >
                    <span className={`shrink-0 w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center ${badgeClass}`}>
                      {opt.id}
                    </span>
                    <span className="min-w-0 flex-1 text-sm leading-relaxed [&_.katex-display]:my-1 [&_p]:m-0 pt-0.5">
                      <MathMarkdown content={opt.text} notesPath={activeItem.lesson?.notesPath || ''} />
                    </span>
                  </button>
                )
              })}
            </div>

            {submitted && q.solution && (
              <div className="mt-7">
                <div className="text-xs font-semibold text-[var(--muted)] mb-2.5">Solution</div>
                <div className="pl-4 border-l-2 border-line text-sm sm:text-[15px] text-[var(--text)] leading-relaxed [&_p]:my-1.5">
                  <MathMarkdown content={q.solution} notesPath={activeItem.lesson?.notesPath || ''} />
                </div>
              </div>
            )}

            {submitted && (
              <div className="mt-8 pt-5 border-t border-line flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={`/learn/${encodeURIComponent(activeItem.lessonId)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)] underline decoration-[var(--line-strong)] hover:decoration-[var(--text-strong)] underline-offset-4 transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  Read source notes
                </Link>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 min-h-[42px] rounded-xl bg-[var(--text-strong)] text-[var(--canvas)] border-0 text-sm font-bold hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                >
                  {session.index + 1 < session.items.length ? 'Next question' : 'Finish session'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </article>
        )}
      </main>
    )
  }

  // Queue overview screen
  return (
    <main className="max-w-[920px] mx-auto px-4 sm:px-6 py-8 sm:py-10 pb-24 md:pb-12">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-strong)] tracking-tight">
            Review
          </h1>
        </div>
        {Mascot && (
          <Mascot pose="review" size={64} />
        )}
      </div>

      {/* Subject filter */}
      <div
        role="group"
        aria-label="Filter review queue by subject"
        className="inline-flex items-center bg-panel border-none rounded-xl p-1 gap-0.5 mb-6"
      >
        {['All', ...subjects].map((subject) => (
          <button
            key={subject}
            type="button"
            onClick={() => setSubjectFilter(subject)}
            aria-pressed={subjectFilter === subject}
            className={`px-3.5 min-h-[36px] rounded-lg border-0 text-xs font-semibold transition-colors cursor-pointer ${
              subjectFilter === subject
                ? 'bg-[var(--text-strong)] text-[var(--canvas)]'
                : 'text-[var(--muted)] hover:text-[var(--text-strong)]'
            }`}
          >
            {subject}
          </button>
        ))}
      </div>

      {dueInfo.dueCount === 0 ? (
        <div className="bg-panel border-none rounded-2xl p-8 sm:p-10 text-center">
          <h2 className="text-lg font-semibold text-[var(--text-strong)] mb-1">
            No retries due right now
          </h2>
          <p className="text-sm text-[var(--muted)] mb-6">
            {dueInfo.upcomingDueDay
              ? `Next scheduled retry is due ${formatReadableDay(dueInfo.upcomingDueDay, todayKey)}.`
              : 'Questions you miss in lesson practice appear here for another attempt.'}
          </p>
          <Link
            to="/library"
            className="inline-flex items-center px-6 min-h-[42px] rounded-xl bg-[var(--text-strong)] text-[var(--canvas)] border-0 text-sm font-bold hover:opacity-90 transition-opacity"
          >
            Browse Library
          </Link>
        </div>
      ) : (
        <div className="bg-panel border-none rounded-2xl p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-line">
            <div>
              <div className="text-lg font-bold text-[var(--text-strong)] tabular-nums">
                {dueInfo.dueCount} {dueInfo.dueCount === 1 ? 'mistake' : 'mistakes'} ready to retry
              </div>
              {FEATURE_FLAGS.momentum && momentum.state.enabled && (
                <div className="font-mono text-xs text-[var(--muted)] mt-1">
                  +3 coins each
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => startSession(false)}
              className="inline-flex items-center px-6 min-h-[42px] rounded-xl bg-[var(--text-strong)] text-[var(--canvas)] text-xs sm:text-sm font-bold border-0 hover:opacity-90 transition-opacity cursor-pointer"
            >
              Start {Math.min(SESSION_LIMIT, dueInfo.dueCount)} item session
            </button>
          </div>

          <ul className="divide-y divide-line mt-2">
            {dueInfo.due.slice(0, 10).map((item) => (
              <li
                key={`${item.lessonId}::${item.questionId}`}
                className="py-3.5 flex items-center justify-between gap-3 text-sm"
              >
                <div className="min-w-0">
                  <div className="font-medium text-[var(--text-strong)] truncate">
                    {item.lesson?.title || item.lessonId}
                  </div>
                  <div className="text-xs text-[var(--muted)] mt-0.5">
                    {item.lesson?.subject} / {item.lesson?.chapter} — Due {formatReadableDay(item.dueDay, todayKey)}
                  </div>
                </div>
                <span className="font-mono text-xs text-[var(--muted)] shrink-0 tabular-nums">
                  Stage {item.stage}
                </span>
              </li>
            ))}
          </ul>
          {dueInfo.dueCount > 10 && (
            <p className="text-xs text-[var(--muted)] pt-3 border-t border-line">
              And {dueInfo.dueCount - 10} more due.
            </p>
          )}
        </div>
      )}
    </main>
  )
}
