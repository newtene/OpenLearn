import React, { useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  Calculator,
  GitBranch,
  HelpCircle,
  Image as ImageIcon,
  Lightbulb,
  RotateCw,
  Scale,
  Star,
  Target,
  ZoomIn,
} from 'lucide-react'
import MathMarkdown from '@/components/MathMarkdown.jsx'
import { resolveOpenLearnAssetUrl } from '@/features/content/manifest.js'
import { CARD_TYPE_META } from '@/features/flashcards/parser.js'

const TYPE_ICONS = {
  definition: BookOpen,
  formula: Calculator,
  derivation: GitBranch,
  application: Target,
  comparison: Scale,
  trap: AlertTriangle,
  diagram: ImageIcon,
  quiz: HelpCircle,
}

const TYPE_ACCENT_CLASS = {
  definition: 'fc-type-neutral',
  formula: 'fc-type-accent',
  derivation: 'fc-type-accent',
  application: 'fc-type-success',
  comparison: 'fc-type-warning',
  trap: 'fc-type-error',
  diagram: 'fc-type-accent',
  quiz: 'fc-type-warning',
}

const DIFFICULTY_LEVELS = {
  easy: { bars: 1, label: 'Easy' },
  medium: { bars: 2, label: 'Medium' },
  hard: { bars: 3, label: 'Hard' },
}

const SWIPE_COMMIT_PX = 108

function DifficultyBars({ difficulty = 'medium' }) {
  const info = DIFFICULTY_LEVELS[difficulty] || DIFFICULTY_LEVELS.medium
  return (
    <span
      className="inline-flex items-center gap-1.5 text-[11px] text-[var(--muted)]"
      title={`Difficulty: ${info.label}`}
    >
      <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={`w-[3px] rounded-[1px] ${
              n === 1 ? 'h-[5px]' : n === 2 ? 'h-[8px]' : 'h-[11px]'
            } ${
              n <= info.bars
                ? difficulty === 'hard'
                  ? 'bg-[var(--error)]'
                  : difficulty === 'medium'
                    ? 'bg-[var(--warning)]'
                    : 'bg-[var(--success)]'
                : 'bg-[var(--line-strong)]'
            }`}
          />
        ))}
      </span>
      <span className="hidden sm:inline">{info.label}</span>
    </span>
  )
}

function CardFigure({ asset, notesPath, onFigureClick }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    setFailed(false)
  }, [asset, notesPath])

  if (!asset || failed) return null
  const src = resolveOpenLearnAssetUrl(asset, notesPath)

  return (
    <div className="my-4 flex justify-center">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onFigureClick?.({ src, alt: 'Flashcard diagram' })
        }}
        className="group relative inline-flex items-center justify-center rounded-xl border border-[var(--line-strong)] p-2 transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--focus)] max-w-full cursor-zoom-in"
        style={{ backgroundColor: 'var(--diagram-bg)' }}
        aria-label="Inspect diagram full screen"
      >
        <img
          src={src}
          alt="Diagram for flashcard prompt"
          loading="eager"
          onError={() => setFailed(true)}
          data-diagram-surface=""
          className="max-h-44 sm:max-h-52 w-auto rounded-lg object-contain"
        />
        <span
          aria-hidden="true"
          className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-1 text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
        >
          <ZoomIn className="w-3 h-3" />
          Zoom
        </span>
      </button>
    </div>
  )
}

function isInteractiveTarget(target) {
  if (!target || typeof target.closest !== 'function') return false
  return Boolean(target.closest('button, a, input, textarea, select, [data-no-flip="true"]'))
}

export default function FlashcardCard({
  card,
  index = 0,
  total = 20,
  notesPath = '',
  flipped = false,
  showHint = false,
  starred = false,
  cardState = null,
  remainingCount = 1,
  exitDirection = null, // 'left' | 'right' | 'next' | 'prev' | null
  reducedMotion = false,
  onFlip,
  onToggleHint,
  onToggleStar,
  onSwipeRate,
  onFigureClick,
}) {
  const stageRef = useRef(null)
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    lockedAxis: null, // 'x' | 'y' | null
    moved: false,
  })

  const [drag, setDrag] = useState({ x: 0, y: 0, dragging: false })
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 35, hovering: false })
  const rafRef = useRef(null)

  useEffect(() => {
    setDrag({ x: 0, y: 0, dragging: false })
    setTilt((prev) => (prev.hovering ? { rx: 0, ry: 0, mx: 50, my: 35, hovering: false } : prev))
  }, [card?.id])

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  if (!card) return null

  const typeMeta = CARD_TYPE_META[card.type] || CARD_TYPE_META.definition
  const TypeIcon = TYPE_ICONS[card.type] || BookOpen
  const typeClass = TYPE_ACCENT_CLASS[card.type] || 'fc-type-neutral'
  const indexLabel = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
  const swipeRatio = Math.max(-1, Math.min(1, drag.x / SWIPE_COMMIT_PX))
  const swipeIntent = drag.x > 28 ? 'good' : drag.x < -28 ? 'again' : null

  // Interactive pointer drag/swipe + tap-to-flip
  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return
    if (isInteractiveTarget(e.target)) return
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: performance.now(),
      lockedAxis: null,
      moved: false,
    }
  }

  const handlePointerMove = (e) => {
    const d = dragRef.current
    if (d.active && d.pointerId === e.pointerId) {
      const dx = e.clientX - d.startX
      const dy = e.clientY - d.startY
      if (!d.lockedAxis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
        d.lockedAxis = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y'
        if (d.lockedAxis === 'x' && e.currentTarget.setPointerCapture) {
          try {
            e.currentTarget.setPointerCapture(e.pointerId)
          } catch {
            // ignore
          }
        }
      }
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) d.moved = true

      if (d.lockedAxis === 'x' && onSwipeRate) {
        d.lastX = e.clientX
        d.lastTime = performance.now()
        setDrag({ x: dx, y: dy * 0.14, dragging: true })
        if (tilt.hovering) setTilt({ rx: 0, ry: 0, mx: 50, my: 35, hovering: false })
        return
      }
    }

    // Subtle desktop paper tilt + lamp sheen when hovering flat
    if (reducedMotion || e.pointerType !== 'mouse' || flipped || d.dragging) return
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      setTilt({
        rx: (0.5 - py) * 5.2,
        ry: (px - 0.5) * 6.4,
        mx: Math.round(px * 100),
        my: Math.round(py * 100),
        hovering: true,
      })
    })
  }

  const endDrag = (e) => {
    const d = dragRef.current
    if (!d.active || (e && d.pointerId !== e.pointerId)) return
    const finalDx = e ? e.clientX - d.startX : drag.x
    const dt = Math.max(1, performance.now() - d.lastTime)
    const velocity = (finalDx - (d.lastX - d.startX)) / dt
    const wasMoved = d.moved
    const wasHorizontal = d.lockedAxis === 'x'

    d.active = false
    d.pointerId = null
    d.lockedAxis = null

    if (wasHorizontal && onSwipeRate && (Math.abs(finalDx) >= SWIPE_COMMIT_PX || (Math.abs(finalDx) > 56 && Math.abs(velocity) > 0.6))) {
      setDrag({ x: 0, y: 0, dragging: false })
      onSwipeRate(finalDx > 0 ? 'good' : 'again')
      return
    }

    setDrag({ x: 0, y: 0, dragging: false })

    // Treat a clean short tap as flip
    if (!wasMoved && (!e || !isInteractiveTarget(e.target))) {
      onFlip?.()
    }
  }

  const handlePointerLeave = () => {
    if (!dragRef.current.active) {
      setTilt({ rx: 0, ry: 0, mx: 50, my: 35, hovering: false })
    }
  }

  // Stack depth based on remaining cards
  const showBackCard1 = remainingCount >= 2
  const showBackCard2 = remainingCount >= 3

  // Outer motion wrapper (handles drag + exit slide)
  const dragTransform = drag.dragging
    ? `translate3d(${drag.x}px, ${drag.y}px, 0) rotate(${drag.x * 0.045}deg)`
    : exitDirection === 'right'
      ? 'translate3d(115%, -14px, 0) rotate(12deg)'
      : exitDirection === 'left'
        ? 'translate3d(-115%, -14px, 0) rotate(-12deg)'
        : exitDirection === 'next'
          ? 'translate3d(-32px, 0, 0) scale(0.98)'
          : exitDirection === 'prev'
            ? 'translate3d(32px, 0, 0) scale(0.98)'
            : 'translate3d(0, 0, 0)'

  const tiltStyle =
    !reducedMotion && !flipped && !drag.dragging && tilt.hovering
      ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`
      : flipped
        ? 'rotateY(180deg)'
        : 'rotateX(0deg) rotateY(0deg)'

  const stackAdvance = Math.min(1, Math.abs(swipeRatio))

  return (
    <div className="fc-stage-wrap select-none" ref={stageRef}>
      {/* Physical deck stack layers behind active card */}
      {showBackCard2 && (
        <div
          aria-hidden="true"
          className="fc-stack-card fc-stack-2"
          style={{
            transform: reducedMotion
              ? undefined
              : `translate3d(0, ${18 - stackAdvance * 8}px, 0) scale(${0.935 + stackAdvance * 0.025}) rotate(${1.35 - stackAdvance * 0.5}deg)`,
          }}
        />
      )}
      {showBackCard1 && (
        <div
          aria-hidden="true"
          className="fc-stack-card fc-stack-1"
          style={{
            transform: reducedMotion
              ? undefined
              : `translate3d(0, ${9 - stackAdvance * 6}px, 0) scale(${0.968 + stackAdvance * 0.026}) rotate(${-1.15 + stackAdvance * 0.9}deg)`,
          }}
        />
      )}

      {/* Draggable / swipable card carrier */}
      <div
        className={`fc-card-carrier ${exitDirection ? 'is-exiting' : ''} ${drag.dragging ? 'is-dragging' : ''}`}
        style={{
          transform: dragTransform,
          opacity: exitDirection ? 0 : 1,
          touchAction: 'pan-y',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={handlePointerLeave}
      >
        {/* Subtle printed stamp overlays during swipe */}
        {swipeIntent === 'good' && (
          <span
            aria-hidden="true"
            className="fc-swipe-stamp fc-stamp-good"
            style={{ opacity: Math.min(1, (Math.abs(drag.x) - 24) / 80) }}
          >
            GOOD
          </span>
        )}
        {swipeIntent === 'again' && (
          <span
            aria-hidden="true"
            className="fc-swipe-stamp fc-stamp-again"
            style={{ opacity: Math.min(1, (Math.abs(drag.x) - 24) / 80) }}
          >
            AGAIN
          </span>
        )}

        {/* 3D Perspective flipper */}
        <div
          className={`fc-flipper ${flipped ? 'is-flipped' : ''}`}
          style={{
            transform: tiltStyle,
            transition: drag.dragging || (tilt.hovering && !flipped)
              ? 'transform 110ms ease-out'
              : undefined,
            '--card-mx': `${tilt.mx}%`,
            '--card-my': `${tilt.my}%`,
          }}
        >
          {/* ================= FRONT FACE ================= */}
          <div
            className={`fc-face fc-face-front ${typeClass} ${
              swipeIntent === 'good'
                ? 'ring-1 ring-[var(--success)]'
                : swipeIntent === 'again'
                  ? 'ring-1 ring-[var(--error)]'
                  : ''
            }`}
            aria-hidden={flipped}
            style={{ pointerEvents: flipped ? 'none' : 'auto' }}
          >
            {/* Subtle desk-lamp cardstock sheen (hover only, dark & light aware) */}
            {!reducedMotion && tilt.hovering && <span aria-hidden="true" className="fc-sheen" />}

            {/* Top card type accent edge */}
            <span aria-hidden="true" className="fc-type-stripe" />

            {/* Card Header */}
            <div className="fc-card-header">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="fc-type-badge">
                  <TypeIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {typeMeta.label}
                </span>
                <DifficultyBars difficulty={card.difficulty} />
                {cardState?.rating && (
                  <span
                    className={`hidden sm:inline text-[11px] font-medium capitalize ${
                      cardState.rating === 'again'
                        ? 'text-[var(--error)]'
                        : cardState.rating === 'hard'
                          ? 'text-[var(--warning)]'
                          : 'text-[var(--success)]'
                    }`}
                  >
                    · {cardState.rating === 'again' ? 'Retry' : cardState.rating}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span className="font-mono text-[11px] tracking-wider text-[var(--muted)] tabular-nums">
                  {indexLabel}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onToggleStar?.()
                  }}
                  aria-pressed={starred}
                  aria-label={starred ? 'Remove star from card' : 'Star card for later'}
                  title={starred ? 'Starred (B)' : 'Star card (B)'}
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-lg transition-colors hover:bg-[var(--hover)] ${
                    starred ? 'text-[var(--warning)]' : 'text-[var(--muted)] hover:text-[var(--text-strong)]'
                  }`}
                >
                  <Star
                    className="w-4 h-4"
                    fill={starred ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Card Body (Front Prompt) */}
            <div className="fc-card-body fc-paper-texture custom-scrollbar">
              <div className="my-auto py-3">
                <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--muted)] mb-3.5 flex items-center gap-2">
                  <span>Prompt</span>
                  {card.deckTitle && (
                    <span className="truncate normal-case tracking-normal font-sans text-[11px] text-[var(--muted)]">
                      · {card.source || card.deckTitle}
                    </span>
                  )}
                </div>

                <div className="fc-prompt-prose text-[var(--text-strong)]">
                  <MathMarkdown content={card.front} notesPath={notesPath} />
                </div>

                {card.asset && (
                  <CardFigure
                    asset={card.asset}
                    notesPath={notesPath}
                    onFigureClick={onFigureClick}
                  />
                )}

                {/* Hint drawer inside front face */}
                {card.hint && showHint && (
                  <div
                    role="note"
                    aria-label="Card hint"
                    className="mt-5 rounded-xl bg-[var(--inset)] border border-[var(--line)] border-l-[3px] border-l-[var(--warning)] px-4 py-3 text-left fc-hint-in"
                    data-no-flip="true"
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--warning)] mb-1">
                      <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                      Hint
                    </div>
                    <div className="text-sm leading-relaxed text-[var(--text)] [&_p]:m-0">
                      <MathMarkdown content={card.hint} notesPath={notesPath} />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Card Footer (Front) */}
            <div className="fc-card-footer">
              <div className="flex items-center gap-2 min-w-0">
                {card.hint && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onToggleHint?.()
                    }}
                    aria-expanded={showHint}
                    className={`inline-flex items-center gap-1.5 px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors ${
                      showHint
                        ? 'bg-[var(--warning-soft)] text-[var(--warning)]'
                        : 'text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-[var(--hover)]'
                    }`}
                  >
                    <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                    {showHint ? 'Hide hint' : 'Hint'}
                    <kbd className="hidden sm:inline font-mono text-[10px] opacity-70 ml-0.5">H</kbd>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onFlip?.()
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--accent)] transition-colors px-2 min-h-[32px] rounded-md"
              >
                <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tap or <kbd className="font-mono text-[10px]">Space</kbd> to flip</span>
              </button>
            </div>
          </div>

          {/* ================= BACK FACE ================= */}
          <div
            className={`fc-face fc-face-back ${typeClass}`}
            aria-hidden={!flipped}
            style={{ pointerEvents: flipped ? 'auto' : 'none' }}
          >
            {/* Accent edge on back matches answer confirmation */}
            <span aria-hidden="true" className="fc-type-stripe fc-stripe-back" />

            {/* Card Header (Back) */}
            <div className="fc-card-header">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.12em] font-semibold text-[var(--success)]">
                  Answer
                </span>
                <span className="text-[var(--muted)] text-[11px] truncate">
                  · {typeMeta.label}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span className="font-mono text-[11px] tracking-wider text-[var(--muted)] tabular-nums">
                  {indexLabel}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onToggleStar?.()
                  }}
                  aria-pressed={starred}
                  aria-label={starred ? 'Remove star from card' : 'Star card for later'}
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-lg transition-colors hover:bg-[var(--hover)] ${
                    starred ? 'text-[var(--warning)]' : 'text-[var(--muted)] hover:text-[var(--text-strong)]'
                  }`}
                >
                  <Star
                    className="w-4 h-4"
                    fill={starred ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Card Body (Answer + Steps + Trap) */}
            <div className="fc-card-body custom-scrollbar text-left">
              <div className="my-auto py-2 space-y-4">
                {/* Headline Answer Callout */}
                <div className="fc-answer-callout">
                  <div className="text-[15.5px] sm:text-[17px] font-medium leading-relaxed text-[var(--text-strong)] [&_p]:m-0 [&_.katex-display]:my-1.5">
                    <MathMarkdown
                      content={card.answer || card.rawSolution}
                      notesPath={notesPath}
                      onFigureClick={onFigureClick}
                    />
                  </div>
                </div>

                {/* Step-by-step reasoning */}
                {card.solutionBody && (
                  <div className="fc-solution-prose text-[14px] sm:text-[14.5px] leading-[1.68] text-[var(--text)]">
                    <MathMarkdown
                      content={card.solutionBody}
                      notesPath={notesPath}
                      onFigureClick={onFigureClick}
                    />
                  </div>
                )}

                {/* Extracted JEE Trap Callout */}
                {card.trapNote && (
                  <div className="rounded-xl bg-[var(--error-soft)] border border-[var(--line)] border-l-[3px] border-l-[var(--error)] px-3.5 py-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--error)] mb-0.5">
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      Watch out
                    </div>
                    <div className="text-[13.5px] leading-relaxed text-[var(--text-strong)] [&_p]:m-0">
                      <MathMarkdown content={card.trapNote} notesPath={notesPath} />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Card Footer (Back) */}
            <div className="fc-card-footer">
              <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                {card.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10.5px] text-[var(--muted)] px-1.5 py-0.5 rounded bg-[var(--inset)] border border-[var(--line)] truncate max-w-[130px]"
                  >
                    #{tag}
                  </span>
                ))}
                {card.tags.length === 0 && card.source && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-[var(--muted)] truncate">
                    <Bookmark className="w-3 h-3" aria-hidden="true" />
                    {card.source}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onFlip?.()
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)] transition-colors px-2 min-h-[32px] rounded-md shrink-0"
              >
                <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Front</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
