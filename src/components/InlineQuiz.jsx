import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Check,
  X,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  ArrowDown,
  AlertCircle,
} from 'lucide-react'
import MathMarkdown from '@/components/MathMarkdown.jsx'

const DIFFICULTY_STYLES = {
  easy: 'bg-emerald-600/80 text-white',
  medium: 'bg-amber-600/80 text-white',
  hard: 'bg-rose-600/80 text-white',
}

function QuizCard({ index, question, notesPath, savedAnswer, onSelect, onFigureClick, resetToken }) {
  const [showSolution, setShowSolution] = useState(false)
  const selectedId = savedAnswer?.selected || null
  const isAnswered = Boolean(selectedId)
  const isCorrect = isAnswered && selectedId === question.answer
  const difficulty = String(question.difficulty || 'medium').toLowerCase()
  const difficultyLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1)
  const diffClass = DIFFICULTY_STYLES[difficulty] || DIFFICULTY_STYLES.medium

  useEffect(() => {
    setShowSolution(false)
  }, [resetToken])

  const handleOptionClick = (optionId) => {
    if (isAnswered) return
    onSelect(question.id, optionId, optionId === question.answer)
    setShowSolution(true)
  }

  return (
    <article
      id={`quiz-q-${question.id}`}
      data-question-id={question.id}
      className="py-7 scroll-mt-24 quiz-content"
    >
      <div className="flex items-center justify-between gap-3 mb-3.5">
        <span className="font-mono text-xs font-semibold text-[var(--muted)] tabular-nums">
          Question {index + 1}
        </span>
        <div className="flex items-center gap-2.5">
          {isAnswered && (
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border-0 text-[11px] font-medium text-white ${
                isCorrect ? 'bg-emerald-600/85' : 'bg-rose-600/85'
              }`}
            >
              {isCorrect ? <Check className="w-3 h-3" aria-hidden="true" /> : <X className="w-3 h-3" aria-hidden="true" />}
              {isCorrect ? 'Correct' : 'Incorrect'}
            </span>
          )}
          <span className={`px-2 py-0.5 rounded-md border-0 text-[11px] font-medium ${diffClass}`}>
            {difficultyLabel}
          </span>
        </div>
      </div>

      <div className="text-[var(--text-strong)] text-base sm:text-[17px] leading-relaxed mb-5 [&_.katex-display]:my-2.5">
        <MathMarkdown content={question.question} notesPath={notesPath} onFigureClick={onFigureClick} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {(question.options || []).map((opt) => {
          const isSelected = selectedId === opt.id
          const isRightOption = opt.id === question.answer

          let stateClass =
            'bg-panel hover:bg-hover border-0 text-[var(--text)] cursor-pointer'
          let badgeClass = 'bg-inset border-0 text-[var(--text-strong)]'

          if (isAnswered) {
            if (isRightOption) {
              stateClass = 'bg-[var(--success-soft)] border-0 text-[var(--text-strong)] cursor-default'
              badgeClass = 'bg-emerald-600 border-0 text-white'
            } else if (isSelected && !isRightOption) {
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
              disabled={isAnswered}
              aria-pressed={isSelected}
              onClick={() => handleOptionClick(opt.id)}
              className={`w-full text-left rounded-2xl border-0 p-4 min-h-[54px] transition-colors flex items-start gap-3.5 ${stateClass}`}
            >
              <span
                className={`shrink-0 w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center ${badgeClass}`}
              >
                {opt.id}
              </span>
              <span className="min-w-0 flex-1 text-sm leading-relaxed [&_.katex-display]:my-1 [&_p]:m-0 pt-0.5">
                <MathMarkdown content={opt.text} notesPath={notesPath} />
              </span>
            </button>
          )
        })}
      </div>

      {isAnswered && question.solution && (
        <div className="mt-4">
          <button
            type="button"
            aria-expanded={showSolution}
            onClick={() => setShowSolution((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)] min-h-[32px] transition-colors underline decoration-[var(--line-strong)] hover:decoration-[var(--text-strong)] underline-offset-4"
          >
            {showSolution ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {showSolution ? 'Hide solution' : 'Show solution'}
          </button>
          {showSolution && (
            <div className="mt-3 pl-4 border-l-2 border-line text-sm text-[var(--text)] leading-relaxed [&_p]:my-1.5">
              <MathMarkdown content={question.solution} notesPath={notesPath} onFigureClick={onFigureClick} />
            </div>
          )}
        </div>
      )}
    </article>
  )
}

export default function InlineQuiz({
  questions = [],
  answers = {},
  notesPath = '',
  quizStatus = 'ready',
  quizError = '',
  invalidCount = 0,
  onAnswer,
  onReset,
  onRetry,
  onFigureClick,
  showReviewLink = true,
}) {
  const [confirmingReset, setConfirmingReset] = useState(false)
  const [resetToken, setResetToken] = useState(0)
  const [announcement, setAnnouncement] = useState('')

  const handleSelect = (questionId, optionId, isCorrect) => {
    onAnswer?.(questionId, optionId, isCorrect)
    setAnnouncement(
      isCorrect
        ? 'Correct answer. Solution opened below.'
        : 'Incorrect answer. Added to your review queue. Solution opened below.'
    )
  }

  const handleConfirmReset = () => {
    onReset?.()
    setConfirmingReset(false)
    setResetToken((n) => n + 1)
    setAnnouncement('Quiz selections cleared. Your review history and saved notes are preserved.')
  }

  if (quizStatus === 'loading') {
    return (
      <section id="practice" data-quiz-root="true" className="mt-12 pt-10 border-t border-[var(--line)] scroll-mt-24">
        <h2 className="text-xl font-semibold text-[var(--text-strong)] tracking-tight mb-4">
          Practice
        </h2>
        <div className="h-32 rounded-xl bg-panel animate-pulse" role="status" aria-label="Loading quiz" />
      </section>
    )
  }

  if (quizStatus === 'failed' || quizStatus === 'invalid') {
    return (
      <section id="practice" data-quiz-root="true" className="mt-12 pt-10 border-t border-[var(--line)] scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[var(--warning)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-base font-semibold text-[var(--text-strong)]">
                Practice unavailable
              </h2>
              <p className="text-sm text-[var(--muted)] mt-0.5">
                {quizError || 'Quiz unavailable. Retry'}
              </p>
            </div>
          </div>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-lg bg-transparent hover:bg-[var(--hover)] text-sm font-medium text-[var(--text-strong)] transition-colors"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              Retry
            </button>
          )}
        </div>
      </section>
    )
  }

  if (quizStatus === 'absent' || !Array.isArray(questions) || questions.length === 0) {
    return null
  }

  const answeredCount = questions.filter((q) => Boolean(answers[q.id]?.selected)).length
  const correctCount = questions.filter((q) => Boolean(answers[q.id]?.isCorrect)).length
  const incorrectCount = answeredCount - correctCount
  const unansweredCount = questions.length - answeredCount
  const firstUnanswered = questions.find((q) => !answers[q.id]?.selected)

  const jumpToUnanswered = () => {
    if (!firstUnanswered) return
    const el = document.getElementById(`quiz-q-${firstUnanswered.id}`)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="practice"
      data-quiz-root="true"
      className="mt-12 pt-10 border-t border-[var(--line)] scroll-mt-24 no-print"
    >
      <div id="practice-questions" className="scroll-mt-24" />
      <div className="sr-only" role="status" aria-live="polite">
        {announcement}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
        <div className="flex items-baseline gap-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-strong)] tracking-tight">
            Practice
          </h2>
          <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
            {answeredCount === 0
              ? `${questions.length} ${questions.length === 1 ? 'question' : 'questions'}`
              : `${answeredCount}/${questions.length} answered, ${correctCount} correct`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {firstUnanswered && answeredCount > 0 && (
            <button
              type="button"
              onClick={jumpToUnanswered}
              className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-lg bg-transparent hover:bg-[var(--hover)] text-xs font-medium text-[var(--text-strong)] transition-colors"
            >
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              Next unanswered
            </button>
          )}
          {showReviewLink && incorrectCount > 0 && (
            <Link
              to="/review"
              className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-lg bg-transparent hover:bg-hover text-xs font-medium text-[var(--text-strong)] hover:opacity-90 transition-opacity"
            >
              Review mistakes ({incorrectCount})
            </Link>
          )}
          {answeredCount > 0 && !confirmingReset && (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-lg bg-transparent hover:bg-[var(--hover)] text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset quiz
            </button>
          )}
        </div>
      </div>

      {invalidCount > 0 && (
        <div className="mb-4 py-2.5 text-xs text-[var(--muted)]">
          {invalidCount} {invalidCount === 1 ? 'question' : 'questions'} in this quiz file failed validation and {invalidCount === 1 ? 'was' : 'were'} skipped.
        </div>
      )}

      {confirmingReset && (
        <div className="mb-5 border-y border-line py-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[var(--text-strong)]">
            Reset this lesson&apos;s quiz selections only? Your review history, saved notes, and milestones stay intact.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmingReset(false)}
              className="px-3 min-h-[40px] rounded-lg hover:bg-hover text-xs font-medium text-[var(--text-strong)]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmReset}
              className="px-3 min-h-[40px] rounded-lg bg-[var(--text-strong)] text-[var(--canvas)] text-xs font-medium"
            >
              Confirm reset
            </button>
          </div>
        </div>
      )}

      <div className="divide-y divide-line">
        {questions.map((question, idx) => (
          <QuizCard
            key={question.id || idx}
            index={idx}
            question={question}
            notesPath={notesPath}
            savedAnswer={answers[question.id]}
            onSelect={handleSelect}
            onFigureClick={onFigureClick}
            resetToken={resetToken}
          />
        ))}
      </div>

      {answeredCount > 0 && (
        <div className="mt-6 pt-5 border-t border-line flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono text-xs sm:text-sm text-[var(--muted)] tabular-nums">
            {correctCount} correct, {incorrectCount} incorrect, {unansweredCount} unanswered
          </div>
          {showReviewLink && incorrectCount > 0 && (
            <Link
              to="/review"
              className="inline-flex items-center px-4 min-h-[38px] rounded-xl bg-panel hover:bg-hover border-0 text-xs font-semibold text-[var(--text-strong)] transition-colors"
            >
              Review mistakes
            </Link>
          )}
        </div>
      )}
    </section>
  )
}
