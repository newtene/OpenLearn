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
        <div className="bg-[var(--panel)] border border-[var(--line)] rounded-xl p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-2xl font-semibold text-[var(--text-strong)] tracking-tight">
                Session complete
              </h1>
              <p className="text-sm text-[var(--muted)] mt-1 tabular-nums">
                {corrected} corrected, {incorrect} to revisit tomorrow
                {skipped > 0 ? `, ${skipped} skipped` : ''}
              </p>
            </div>
            {Mascot && snapshot?.preferences?.showMascot && (
              <Mascot pose="review" size={56} />
            )}
          </div>

          <ul className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)] my-5">
            {session.results.map(({ item, status }, i) => (
              <li key={`${item.lessonId}-${item.questionId}-${i}`} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[var(--text-strong)] truncate">
                    {item.lesson?.title || item.lessonId}
                  </div>
                  <div className="text-xs text-[var(--muted)]">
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
                    className="text-xs font-medium text-[var(--accent)] hover:underline shrink-0"
                  >
                    Open notes
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <p className="text-xs text-[var(--muted)] mb-5">
            Review scheduling is a simple product default (+1, +3, +7 days), not a validated mastery estimate.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center px-4 min-h-[44px] rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-sm font-medium"
            >
              Back home
            </Link>
            <button
              type="button"
              onClick={() => setSession(null)}
              className="inline-flex items-center px-4 min-h-[44px] rounded-lg border border-[var(--line-strong)] bg-[var(--inset)] text-sm font-medium text-[var(--text-strong)] hover:bg-[var(--hover)]"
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
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 pb-24 md:pb-12">
        <div className="sr-only" role="status" aria-live="polite">
          {announcement}
        </div>

        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <div className="text-xs text-[var(--muted)] tabular-nums">
              Item {session.index + 1} of {session.items.length}
              {session.extraPractice ? ' (Extra practice)' : ''}
            </div>
            <h1 className="text-base sm:text-lg font-semibold text-[var(--text-strong)]">
              {activeItem.lesson?.title || activeItem.lessonId}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setSession(null)}
            className="text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)] min-h-[40px] px-2"
          >
            End session
          </button>
        </div>

        {currentQuiz.status === 'loading' && (
          <div className="h-48 rounded-xl bg-[var(--panel)] border border-[var(--line)] animate-pulse" role="status" aria-label="Loading question" />
        )}

        {(currentQuiz.status === 'failed' || currentQuiz.status === 'unavailable') && (
          <div className="bg-[var(--panel)] border border-[var(--line)] rounded-xl p-6 space-y-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[var(--warning)] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-[var(--text)]">{currentQuiz.error}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {currentQuiz.status === 'failed' && (
                <button
                  type="button"
                  onClick={() => loadItemQuestion(activeItem)}
                  className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-lg border border-[var(--line-strong)] bg-[var(--inset)] text-sm font-medium text-[var(--text-strong)]"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  Retry
                </button>
              )}
              <button
                type="button"
                onClick={handleSkip}
                className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-sm font-medium"
              >
                Skip item
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {currentQuiz.status === 'ready' && q && (
          <article className="bg-[var(--panel)] border border-[var(--line)] rounded-xl p-5 sm:p-6 quiz-content">
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted)] mb-3">
              <span>
                {activeItem.lesson?.subject} / {activeItem.lesson?.chapter}
              </span>
              {submitted && (
                <span
                  className={`inline-flex items-center gap-1 font-medium px-2 py-0.5 rounded ${
                    isCorrect
                      ? 'text-[var(--success)] bg-[var(--success-soft)]'
                      : 'text-[var(--error)] bg-[var(--error-soft)]'
                  }`}
                >
                  {isCorrect ? <Check className="w-3 h-3" aria-hidden="true" /> : <X className="w-3 h-3" aria-hidden="true" />}
                  {isCorrect ? 'Correct' : 'Incorrect'}
                </span>
              )}
            </div>

            <div className="text-[var(--text-strong)] text-[15px] leading-relaxed mb-5 [&_.katex-display]:my-2">
              <MathMarkdown content={q.question} notesPath={activeItem.lesson?.notesPath || ''} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(q.options || []).map((opt) => {
                const isSelected = selectedOption === opt.id
                const isRight = opt.id === q.answer
                let stateClass =
                  'bg-[var(--inset)] border-[var(--line)] hover:bg-[var(--hover)] text-[var(--text)] cursor-pointer'
                let badgeClass = 'bg-[var(--hover)] text-[var(--text-strong)]'

                if (submitted) {
                  if (isRight) {
                    stateClass = 'bg-[var(--success-soft)] border-[var(--success)] text-[var(--text-strong)]'
                    badgeClass = 'bg-[var(--success)] text-[#082320]'
                  } else if (isSelected && !isRight) {
                    stateClass = 'bg-[var(--error-soft)] border-[var(--error)] text-[var(--text-strong)]'
                    badgeClass = 'bg-[var(--error)] text-[#2a090e]'
                  } else {
                    stateClass = 'bg-[var(--inset)] border-[var(--line)] text-[var(--muted)] opacity-70'
                    badgeClass = 'bg-[var(--hover)] text-[var(--muted)]'
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={submitted}
                    onClick={() => handleSubmit(opt.id)}
                    className={`w-full text-left rounded-lg border px-3.5 py-2.5 min-h-[48px] transition-colors flex items-start gap-3 ${stateClass}`}
                  >
                    <span className={`shrink-0 w-6 h-6 rounded text-xs font-semibold flex items-center justify-center mt-0.5 ${badgeClass}`}>
                      {opt.id}
                    </span>
                    <span className="min-w-0 flex-1 text-sm leading-relaxed [&_.katex-display]:my-1 [&_p]:m-0">
                      <MathMarkdown content={opt.text} notesPath={activeItem.lesson?.notesPath || ''} />
                    </span>
                  </button>
                )
              })}
            </div>

            {submitted && q.solution && (
              <div className="mt-5 pt-4 border-t border-[var(--line)]">
                <div className="text-xs font-medium text-[var(--muted)] mb-2">Solution</div>
                <div className="text-sm text-[var(--text)] leading-relaxed bg-[var(--inset)] border border-[var(--line)] rounded-lg px-4 py-3 [&_p]:my-1">
                  <MathMarkdown content={q.solution} notesPath={activeItem.lesson?.notesPath || ''} />
                </div>
              </div>
            )}

            {submitted && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={`/learn/${encodeURIComponent(activeItem.lessonId)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)]"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  Read source notes
                </Link>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-sm font-medium"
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
          <h1 className="text-2xl sm:text-3xl font-semibold text-[var(--text-strong)] tracking-tight">
            Review
          </h1>
          <p className="text-sm text-[var(--muted)] mt-1">
            Retry missed questions from a short set of up to five items. Original quiz scores stay unchanged.
          </p>
        </div>
        {Mascot && snapshot?.preferences?.showMascot && (
          <Mascot pose="review" size={64} />
        )}
      </div>

      {/* Subject filter */}
      <div
        role="group"
        aria-label="Filter review queue by subject"
        className="inline-flex items-center bg-[var(--panel)] border border-[var(--line)] rounded-lg p-1 gap-0.5 mb-6"
      >
        {['All', ...subjects].map((subject) => (
          <button
            key={subject}
            type="button"
            onClick={() => setSubjectFilter(subject)}
            aria-pressed={subjectFilter === subject}
            className={`px-3 min-h-[36px] rounded-md text-xs font-medium transition-colors ${
              subjectFilter === subject
                ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                : 'text-[var(--muted)] hover:text-[var(--text-strong)]'
            }`}
          >
            {subject}
          </button>
        ))}
      </div>

      {dueInfo.dueCount === 0 ? (
        <div className="bg-[var(--panel)] border border-[var(--line)] rounded-xl p-8 sm:p-10 text-center">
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
            className="inline-flex items-center px-4 min-h-[44px] rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-sm font-medium"
          >
            Browse Library
          </Link>
        </div>
      ) : (
        <div className="bg-panel border-none rounded-2xl p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-line">
            <div>
              <div className="text-lg font-semibold text-[var(--text-strong)] tabular-nums">
                {dueInfo.dueCount} {dueInfo.dueCount === 1 ? 'mistake' : 'mistakes'} ready to retry
              </div>
              <p className="text-xs text-[var(--muted)] mt-0.5">
                Ordered by oldest due date, then teaching order.
                {FEATURE_FLAGS.momentum && momentum.state.enabled && (
                  <span className="ml-2 font-medium text-[var(--success)]">+3 coins each</span>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => startSession(false)}
              className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-[var(--text-strong)] text-[var(--canvas)] text-xs sm:text-sm font-semibold border-0 hover:opacity-90 transition-opacity"
            >
              Start {Math.min(SESSION_LIMIT, dueInfo.dueCount)} item session
            </button>
          </div>

          <ul className="divide-y divide-[var(--line)] mt-2">
            {dueInfo.due.slice(0, 10).map((item) => (
              <li
                key={`${item.lessonId}::${item.questionId}`}
                className="py-3 flex items-center justify-between gap-3 text-sm"
              >
                <div className="min-w-0">
                  <div className="font-medium text-[var(--text-strong)] truncate">
                    {item.lesson?.title || item.lessonId}
                  </div>
                  <div className="text-xs text-[var(--muted)]">
                    {item.lesson?.subject} / {item.lesson?.chapter} — Due {formatReadableDay(item.dueDay, todayKey)}
                  </div>
                </div>
                <span className="text-xs text-[var(--muted)] shrink-0 tabular-nums">
                  Stage {item.stage}
                </span>
              </li>
            ))}
          </ul>
          {dueInfo.dueCount > 10 && (
            <p className="text-xs text-[var(--muted)] pt-3 border-t border-[var(--line)]">
              And {dueInfo.dueCount - 10} more due.
            </p>
          )}
        </div>
      )}
    </main>
  )
}
