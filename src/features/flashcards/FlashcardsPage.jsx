import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Filter,
  Keyboard,
  Layers,
  Lightbulb,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Star,
  Undo2,
  X,
} from 'lucide-react'
import { useCatalog } from '@/features/content/contentContext.jsx'
import { fetchFlashcardDeck } from '@/features/flashcards/manifest.js'
import { CARD_TYPE_META } from '@/features/flashcards/parser.js'
import { useFlashcards } from '@/features/flashcards/flashcardsContext.jsx'
import { getIntervalLabel } from '@/features/flashcards/store.js'
import FlashcardCard from '@/features/flashcards/FlashcardCard.jsx'
import FigureZoomDialog from '@/features/reader/FigureZoomDialog.jsx'
import { useStudy } from '@/features/store/studyContext.jsx'
import { getOwn, hasOwn } from '@/features/store/schema.js'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'

const TYPE_ORDER = ['formula', 'derivation', 'application', 'trap', 'comparison', 'definition', 'diagram', 'quiz']

function checkReducedMotion(prefMotion) {
  if (prefMotion === 'reduced') return true
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }
  return false
}

function shuffleArray(items) {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = out[i]
    out[i] = out[j]
    out[j] = tmp
  }
  return out
}

function formatDuration(ms) {
  const totalSec = Math.max(1, Math.round(ms / 1000))
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return m > 0 ? `${m}m ${s}s` : `${s}s`
}

function isTypingTarget(target) {
  if (!target || typeof target !== 'object') return false
  const tag = String(target.tagName || '').toUpperCase()
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
}

export default function FlashcardsPage() {
  const { lessonId: rawLessonId, chapterKey: rawChapterKey } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const { catalog, loading: catalogLoading } = useCatalog()
  const { snapshot } = useStudy()
  const {
    indexLoading,
    indexError,
    retryIndex,
    state,
    dispatch,
    getDecksForLesson,
  } = useFlashcards()

  const reducedMotion = checkReducedMotion(snapshot?.preferences?.motion)
  const isChapterMode = Boolean(rawChapterKey)

  const decodedLessonId = useMemo(() => {
    try {
      return rawLessonId ? decodeURIComponent(rawLessonId) : ''
    } catch {
      return ''
    }
  }, [rawLessonId])

  const decodedChapterKey = useMemo(() => {
    try {
      return rawChapterKey ? decodeURIComponent(rawChapterKey) : ''
    } catch {
      return ''
    }
  }, [rawChapterKey])

  const lesson = useMemo(
    () => (!isChapterMode && catalog?.byId ? getOwn(catalog.byId, decodedLessonId, null) : null),
    [isChapterMode, catalog, decodedLessonId]
  )

  const chapter = useMemo(() => {
    if (isChapterMode && catalog?.getChapter) {
      return catalog.getChapter(decodedChapterKey)
    }
    if (lesson && catalog?.neighbors) {
      const nav = catalog.neighbors(lesson.id)
      return nav?.chapter ? catalog.getChapter(nav.chapter.key) : null
    }
    return null
  }, [isChapterMode, catalog, decodedChapterKey, lesson])

  const nav = useMemo(
    () => (lesson && catalog?.neighbors ? catalog.neighbors(lesson.id) : null),
    [lesson, catalog]
  )

  const availableDecks = useMemo(() => {
    if (isChapterMode) {
      if (!chapter?.lessons?.length) return []
      const list = []
      for (const l of chapter.lessons) {
        const decks = getDecksForLesson(l.id)
        for (const d of decks) {
          list.push({ ...d, _lesson: l })
        }
      }
      return list
    }
    if (!lesson) return []
    return getDecksForLesson(lesson.id).map((d) => ({ ...d, _lesson: lesson }))
  }, [isChapterMode, chapter, lesson, getDecksForLesson])

  const requestedDeck = searchParams.get('deck') || (isChapterMode ? 'sample' : '1')
  const requestedShuffle = searchParams.get('shuffle') === '1'

  const activeDeckSelection = useMemo(() => {
    if (availableDecks.length === 0) return []
    if (isChapterMode) return availableDecks
    if (requestedDeck === 'all') return availableDecks
    const targetNum = Number(requestedDeck)
    const match = availableDecks.find((d) => d.n === targetNum)
    return match ? [match] : [availableDecks[0]]
  }, [availableDecks, isChapterMode, requestedDeck])

  const [loadedCards, setLoadedCards] = useState([])
  const [loadedDeckMeta, setLoadedDeckMeta] = useState(null)
  const [deckLoading, setDeckLoading] = useState(true)
  const [deckError, setDeckError] = useState('')
  const [reloadNonce, setReloadNonce] = useState(0)

  const [typeFilter, setTypeFilter] = useState('all')
  const [onlyStarred, setOnlyStarred] = useState(false)
  const [onlyMissed, setOnlyMissed] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [showShortcuts, setShowShortcuts] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)
  const [zoomFigure, setZoomFigure] = useState(null)

  const [queue, setQueue] = useState([]) // array of card IDs
  const [cursor, setCursor] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [hintedCards, setHintedCards] = useState(() => new Set())
  const [exitDirection, setExitDirection] = useState(null)
  const [sessionComplete, setSessionComplete] = useState(false)
  const [sessionStats, setSessionStats] = useState({
    again: 0,
    hard: 0,
    good: 0,
    easy: 0,
    firstTrySeen: {}, // cardId -> rating
    hintFree: 0,
    startedAt: Date.now(),
    endedAt: null,
  })
  const [history, setHistory] = useState([]) // undo stack
  const [announcement, setAnnouncement] = useState('')

  const exitTimerRef = useRef(null)
  const loadTokenRef = useRef(0)

  const cardById = useMemo(() => {
    const map = new Map()
    for (const c of loadedCards) map.set(c.id, c)
    return map
  }, [loadedCards])

  // Load deck markdown(s)
  useEffect(() => {
    if (catalogLoading || indexLoading) return undefined
    if (activeDeckSelection.length === 0) {
      setLoadedCards([])
      setLoadedDeckMeta(null)
      setDeckLoading(false)
      return undefined
    }

    const token = ++loadTokenRef.current
    const controller = new AbortController()
    setDeckLoading(true)
    setDeckError('')
    setFlipped(false)
    setShowHint(false)
    setSessionComplete(false)

    // In chapter 'sample' mode on huge chapters, load up to 4 random decks so it loads instantaneously
    const toFetch =
      isChapterMode && requestedDeck === 'sample' && activeDeckSelection.length > 4
        ? shuffleArray(activeDeckSelection).slice(0, 4)
        : activeDeckSelection

    Promise.all(
      toFetch.map(async (meta) => {
        const parsed = await fetchFlashcardDeck(meta, controller.signal)
        return parsed.cards.map((card) => ({
          ...card,
          _notesPath: meta._lesson?.notesPath || '',
          _lessonTitle: meta._lesson?.title || '',
        }))
      })
    )
      .then((groups) => {
        if (token !== loadTokenRef.current) return
        let all = groups.flat()
        if (isChapterMode && requestedDeck === 'sample') {
          all = shuffleArray(all).slice(0, 20)
        } else if (requestedShuffle) {
          all = shuffleArray(all)
        }
        setLoadedCards(all)
        setLoadedDeckMeta(toFetch.length === 1 ? toFetch[0] : null)
        setDeckLoading(false)
        setTypeFilter('all')
        setOnlyStarred(false)
        setOnlyMissed(false)

        if (!isChapterMode && lesson) {
          dispatch({
            type: 'SET_LAST_STUDIED',
            lessonId: lesson.id,
            deckId: toFetch[0]?.id || '',
            deckNumber: toFetch[0]?.n || 1,
          })
        }
      })
      .catch((err) => {
        if (err?.name === 'AbortError' || token !== loadTokenRef.current) return
        setDeckError(err?.message || 'Failed to load flashcard deck.')
        setDeckLoading(false)
      })

    return () => {
      controller.abort()
    }
  }, [
    catalogLoading,
    indexLoading,
    activeDeckSelection,
    isChapterMode,
    requestedDeck,
    requestedShuffle,
    lesson,
    dispatch,
    reloadNonce,
  ])

  const filteredCards = useMemo(() => {
    return loadedCards.filter((card) => {
      if (typeFilter !== 'all' && card.type !== typeFilter) return false
      if (onlyStarred && !hasOwn(state.starred, card.id)) return false
      if (onlyMissed) {
        const rec = getOwn(state.cards, card.id)
        if (!rec || rec.rating !== 'again') return false
      }
      return true
    })
  }, [loadedCards, typeFilter, onlyStarred, onlyMissed, state.starred, state.cards])

  const resetSessionFromList = useCallback((cards, { shuffle = false } = {}) => {
    const ids = shuffle ? shuffleArray(cards.map((c) => c.id)) : cards.map((c) => c.id)
    setQueue(ids)
    setCursor(0)
    setFlipped(false)
    setShowHint(false)
    setHintedCards(new Set())
    setHistory([])
    setExitDirection(null)
    setSessionComplete(false)
    setSessionStats({
      again: 0,
      hard: 0,
      good: 0,
      easy: 0,
      firstTrySeen: {},
      hintFree: 0,
      startedAt: Date.now(),
      endedAt: null,
    })
  }, [])

  // Rebuild queue whenever loaded cards or filter toggles change
  useEffect(() => {
    if (deckLoading) return
    resetSessionFromList(filteredCards, { shuffle: false })
  }, [loadedCards, typeFilter, onlyStarred, onlyMissed, deckLoading, resetSessionFromList])

  // Clean up exit timer on unmount
  useEffect(() => {
    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (lesson) {
      document.title = `Flashcards: ${lesson.title} | OpenLearn`
    } else if (chapter) {
      document.title = `Flashcards: ${chapter.chapter} | OpenLearn`
    } else {
      document.title = 'Flashcards | OpenLearn'
    }
  }, [lesson, chapter])

  const activeCardId = queue[cursor] || null
  const activeCard = activeCardId ? cardById.get(activeCardId) || null : null
  const activeCardState = activeCard ? getOwn(state.cards, activeCard.id, null) : null
  const activeStarred = Boolean(activeCard && hasOwn(state.starred, activeCard.id))
  const remainingCount = Math.max(0, queue.length - cursor)

  // Present card types for filter chips
  const presentTypes = useMemo(() => {
    const counts = {}
    for (const c of loadedCards) counts[c.type] = (counts[c.type] || 0) + 1
    return TYPE_ORDER.filter((t) => counts[t] > 0).map((t) => ({ type: t, count: counts[t] }))
  }, [loadedCards])

  const starredCount = useMemo(
    () => loadedCards.filter((c) => hasOwn(state.starred, c.id)).length,
    [loadedCards, state.starred]
  )
  const missedCount = useMemo(
    () => loadedCards.filter((c) => getOwn(state.cards, c.id)?.rating === 'again').length,
    [loadedCards, state.cards]
  )

  const handleFlip = useCallback(() => {
    if (!activeCard || exitDirection || sessionComplete) return
    setFlipped((prev) => {
      const next = !prev
      setAnnouncement(next ? 'Answer revealed.' : 'Showing question front.')
      return next
    })
  }, [activeCard, exitDirection, sessionComplete])

  const handleToggleHint = useCallback(() => {
    if (!activeCard?.hint || flipped) return
    setShowHint((prev) => {
      const next = !prev
      if (next) {
        setHintedCards((s) => {
          const copy = new Set(s)
          copy.add(activeCard.id)
          return copy
        })
      }
      return next
    })
  }, [activeCard, flipped])

  const handleToggleStar = useCallback(() => {
    if (!activeCard) return
    dispatch({ type: 'TOGGLE_STAR', cardId: activeCard.id })
  }, [activeCard, dispatch])

  const handleMove = useCallback(
    (delta) => {
      if (queue.length === 0 || exitDirection) return
      const nextIdx = cursor + delta
      if (nextIdx < 0 || nextIdx >= queue.length) return
      const dir = delta > 0 ? 'next' : 'prev'
      const commit = () => {
        setCursor(nextIdx)
        setFlipped(false)
        setShowHint(false)
        setExitDirection(null)
      }
      if (reducedMotion) {
        commit()
      } else {
        setExitDirection(dir)
        exitTimerRef.current = setTimeout(commit, 130)
      }
    },
    [queue.length, cursor, exitDirection, reducedMotion]
  )

  const handleJump = useCallback(
    (targetIdx) => {
      if (targetIdx < 0 || targetIdx >= queue.length || targetIdx === cursor || exitDirection) return
      setCursor(targetIdx)
      setFlipped(false)
      setShowHint(false)
      setSessionComplete(false)
    },
    [queue.length, cursor, exitDirection]
  )

  const handleRate = useCallback(
    (rating) => {
      if (!activeCard || exitDirection || sessionComplete) return
      const prevRecord = getOwn(state.cards, activeCard.id, null)
      const wasHinted = hintedCards.has(activeCard.id)

      // Save undo snapshot before mutating
      setHistory((prev) => [
        ...prev.slice(-24),
        {
          cardId: activeCard.id,
          prevRecord,
          prevQueue: [...queue],
          prevCursor: cursor,
          rating,
          wasHinted,
          wasFirstTry: !hasOwn(sessionStats.firstTrySeen, activeCard.id),
        },
      ])

      dispatch({
        type: 'RATE_CARD',
        cardId: activeCard.id,
        rating,
        hinted: wasHinted,
        lessonId: activeCard.lessonId || lesson?.id || '',
        deckId: activeCard.deckId || '',
        deckNumber: activeCard.deckNumber || 1,
      })

      // Update session stats
      setSessionStats((prev) => {
        const isFirst = !hasOwn(prev.firstTrySeen, activeCard.id)
        const nextFirst = isFirst ? { ...prev.firstTrySeen, [activeCard.id]: rating } : prev.firstTrySeen
        return {
          ...prev,
          [rating]: (prev[rating] || 0) + 1,
          firstTrySeen: nextFirst,
          hintFree: prev.hintFree + (isFirst && !wasHinted && (rating === 'good' || rating === 'easy') ? 1 : 0),
        }
      })

      // If rated "again", re-queue 3 cards later (or end of remaining) so the user retries in-session
      let nextQueue = queue
      if (rating === 'again') {
        const insertAt = Math.min(queue.length, cursor + 4)
        nextQueue = [...queue.slice(0, insertAt), activeCard.id, ...queue.slice(insertAt)]
      }

      const nextCursor = cursor + 1
      const willFinish = nextCursor >= nextQueue.length
      const dir = rating === 'again' ? 'left' : 'right'

      setAnnouncement(
        rating === 'again'
          ? 'Marked again. Queued to retry shortly.'
          : `Marked ${rating}.`
      )

      const commit = () => {
        setQueue(nextQueue)
        setFlipped(false)
        setShowHint(false)
        setExitDirection(null)
        if (willFinish) {
          setSessionComplete(true)
          setSessionStats((prev) => ({ ...prev, endedAt: Date.now() }))
        } else {
          setCursor(nextCursor)
        }
      }

      if (reducedMotion) {
        commit()
      } else {
        setExitDirection(dir)
        exitTimerRef.current = setTimeout(commit, 220)
      }
    },
    [activeCard, exitDirection, sessionComplete, state.cards, hintedCards, queue, cursor, sessionStats.firstTrySeen, dispatch, lesson, reducedMotion]
  )

  const handleUndo = useCallback(() => {
    if (history.length === 0 || exitDirection) return
    const last = history[history.length - 1]
    setHistory((prev) => prev.slice(0, -1))
    dispatch({ type: 'RESTORE_CARD', cardId: last.cardId, prevRecord: last.prevRecord })
    setQueue(last.prevQueue)
    setCursor(last.prevCursor)
    setFlipped(true)
    setShowHint(false)
    setSessionComplete(false)
    setSessionStats((prev) => {
      const nextFirst = { ...prev.firstTrySeen }
      if (last.wasFirstTry) delete nextFirst[last.cardId]
      return {
        ...prev,
        [last.rating]: Math.max(0, (prev[last.rating] || 0) - 1),
        firstTrySeen: nextFirst,
        hintFree:
          last.wasFirstTry && !last.wasHinted && (last.rating === 'good' || last.rating === 'easy')
            ? Math.max(0, prev.hintFree - 1)
            : prev.hintFree,
        endedAt: null,
      }
    })
    setAnnouncement('Last rating undone.')
  }, [history, exitDirection, dispatch])

  const handleShuffle = useCallback(() => {
    resetSessionFromList(filteredCards, { shuffle: true })
    setAnnouncement('Deck shuffled.')
  }, [filteredCards, resetSessionFromList])

  const handleRetryMissed = useCallback(() => {
    const missedIds = Object.entries(sessionStats.firstTrySeen)
      .filter(([, r]) => r === 'again' || r === 'hard')
      .map(([id]) => id)
    const cards = missedIds.map((id) => cardById.get(id)).filter(Boolean)
    resetSessionFromList(cards.length > 0 ? cards : filteredCards, { shuffle: true })
  }, [sessionStats.firstTrySeen, cardById, filteredCards, resetSessionFromList])

  const handleResetDeckProgress = useCallback(() => {
    const ids = loadedCards.map((c) => c.id)
    dispatch({ type: 'RESET_CARDS', cardIds: ids })
    setConfirmReset(false)
    resetSessionFromList(filteredCards, { shuffle: false })
    setAnnouncement('Deck progress reset.')
  }, [loadedCards, dispatch, resetSessionFromList, filteredCards])

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.isComposing || e.keyCode === 229 || zoomFigure) return
      if (isTypingTarget(e.target)) return
      if (e.metaKey || e.ctrlKey || e.altKey) return

      const key = e.key
      if (key === '?' || (key === '/' && e.shiftKey)) {
        e.preventDefault()
        setShowShortcuts((v) => !v)
        return
      }
      if (key === 'Escape') {
        setShowShortcuts(false)
        setShowFilters(false)
        setConfirmReset(false)
        return
      }
      if (sessionComplete || deckLoading || !activeCard) return

      if (key === ' ' || key === 'Enter') {
        if (document.activeElement?.tagName === 'BUTTON' || document.activeElement?.tagName === 'A') {
          return
        }
        e.preventDefault()
        handleFlip()
      } else if (key.toLowerCase() === 'h') {
        e.preventDefault()
        handleToggleHint()
      } else if (key.toLowerCase() === 'b') {
        e.preventDefault()
        handleToggleStar()
      } else if (key.toLowerCase() === 's') {
        e.preventDefault()
        handleShuffle()
      } else if (key.toLowerCase() === 'z') {
        e.preventDefault()
        handleUndo()
      } else if (key === 'ArrowRight') {
        e.preventDefault()
        handleMove(1)
      } else if (key === 'ArrowLeft') {
        e.preventDefault()
        handleMove(-1)
      } else if (flipped && ['1', '2', '3', '4'].includes(key)) {
        e.preventDefault()
        const map = { 1: 'again', 2: 'hard', 3: 'good', 4: 'easy' }
        handleRate(map[key])
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    zoomFigure,
    sessionComplete,
    deckLoading,
    activeCard,
    flipped,
    handleFlip,
    handleToggleHint,
    handleToggleStar,
    handleShuffle,
    handleUndo,
    handleMove,
    handleRate,
  ])

  const switchDeckParam = (val) => {
    const next = new URLSearchParams(searchParams)
    next.set('deck', String(val))
    next.delete('shuffle')
    setSearchParams(next, { replace: true })
  }

  // Loading & error states
  if (catalogLoading || indexLoading) {
    return (
      <main className="max-w-[920px] mx-auto px-4 sm:px-6 py-10 space-y-5">
        <div className="h-6 w-48 rounded bg-panel animate-pulse" />
        <div className="h-[440px] max-w-[720px] mx-auto rounded-2xl bg-panel animate-pulse" />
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

  if ((!isChapterMode && !lesson) || (isChapterMode && !chapter)) {
    return (
      <main className="max-w-xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="text-lg font-semibold text-[var(--text-strong)] mb-2">
          Deck not found
        </h1>
        <p className="text-sm text-[var(--muted)] mb-6">
          We couldn&apos;t find flashcards for that selection.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/flashcards"
            className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-[var(--text-strong)] text-[var(--canvas)] text-sm font-semibold"
          >
            Browse flashcards
          </Link>
          <Link
            to="/library"
            className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-panel text-[var(--text-strong)] text-sm font-medium hover:bg-hover"
          >
            Open Library
          </Link>
        </div>
      </main>
    )
  }

  const backHref = isChapterMode
    ? `/library?subject=${encodeURIComponent(chapter.subject)}&chapter=${encodeURIComponent(chapter.key)}`
    : `/learn/${encodeURIComponent(lesson.id)}`
  const backLabel = isChapterMode ? chapter.chapter : 'Back to lesson'
  const pageTitle = isChapterMode ? chapter.chapter : lesson.title
  const currentDeckNumber = loadedDeckMeta?.n || Number(requestedDeck) || 1
  const nextDeckMeta = !isChapterMode && requestedDeck !== 'all'
    ? availableDecks.find((d) => d.n === currentDeckNumber + 1) || null
    : null

  const deckMasteredCount = filteredCards.filter((c) => {
    const r = getOwn(state.cards, c.id)?.rating
    return r === 'good' || r === 'easy'
  }).length
  const deckAgainCount = filteredCards.filter((c) => getOwn(state.cards, c.id)?.rating === 'again').length
  const firstTryIds = Object.keys(sessionStats.firstTrySeen)
  const firstTryGood = firstTryIds.filter((id) => {
    const r = sessionStats.firstTrySeen[id]
    return r === 'good' || r === 'easy'
  }).length
  const accuracyPct = firstTryIds.length > 0 ? Math.round((firstTryGood / firstTryIds.length) * 100) : 0
  const elapsedMs = (sessionStats.endedAt || Date.now()) - sessionStats.startedAt

  return (
    <main className="max-w-[960px] mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-24 md:pb-12">
      <div className="sr-only" role="status" aria-live="polite">
        {announcement}
      </div>

      {/* Top Studio Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line mb-5">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted)] mb-1">
            <Link
              to={backHref}
              className="inline-flex items-center gap-1 hover:text-[var(--text-strong)] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              {backLabel}
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/flashcards" className="hover:text-[var(--text-strong)]">
              Flashcards
            </Link>
            <span aria-hidden="true">/</span>
            <span>{isChapterMode ? chapter.subject : lesson.subject}</span>
          </div>
          <h1
            tabIndex={-1}
            className="text-lg sm:text-xl font-semibold text-[var(--text-strong)] tracking-tight truncate outline-none"
          >
            {pageTitle}
          </h1>
        </div>

        {/* Studio Utility Buttons */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            aria-expanded={showFilters}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg text-xs font-medium transition-colors ${
              showFilters || typeFilter !== 'all' || onlyStarred || onlyMissed
                ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-hover'
            }`}
          >
            <Filter className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Filter</span>
          </button>

          <button
            type="button"
            onClick={handleShuffle}
            disabled={filteredCards.length < 2}
            title="Shuffle deck (S)"
            aria-label="Shuffle deck"
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-hover disabled:opacity-40 transition-colors"
          >
            <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Shuffle</span>
          </button>

          <button
            type="button"
            onClick={() => setShowShortcuts((v) => !v)}
            aria-expanded={showShortcuts}
            aria-label="Keyboard shortcuts"
            title="Keyboard shortcuts (?)"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-hover transition-colors"
          >
            <Keyboard className="w-4 h-4" aria-hidden="true" />
          </button>

          {loadedCards.length > 0 && (
            <button
              type="button"
              onClick={() => setConfirmReset((v) => !v)}
              aria-label="Reset deck progress"
              title="Reset deck progress"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--muted)] hover:text-[var(--error)] hover:bg-hover transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Inline confirm reset */}
      {confirmReset && (
        <div className="mb-4 rounded-xl bg-panel border border-line px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs sm:text-sm text-[var(--text)]">
            Reset review history for these {loadedCards.length} cards? Stars remain saved.
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 min-h-[34px] rounded-lg text-xs font-medium text-[var(--text-strong)] hover:bg-hover"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleResetDeckProgress}
              className="px-3 min-h-[34px] rounded-lg text-xs font-semibold bg-[var(--error)] text-[#2a090e]"
            >
              Reset
            </button>
          </div>
        </div>
      )}

      {/* Multi-Deck Switcher / Chapter Mode Switcher */}
      {!isChapterMode && availableDecks.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5 mb-4" role="tablist" aria-label="Choose deck">
          {availableDecks.map((d) => {
            const isSelected = requestedDeck !== 'all' && Number(requestedDeck) === d.n
            return (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => switchDeckParam(d.n)}
                className={`px-3.5 min-h-[36px] rounded-full text-xs font-medium transition-colors max-w-full truncate ${
                  isSelected
                    ? 'bg-[var(--text-strong)] text-[var(--canvas)]'
                    : 'bg-panel text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-hover'
                }`}
                title={d.t}
              >
                Deck {d.n} · {d.c}
              </button>
            )
          })}
          <button
            type="button"
            role="tab"
            aria-selected={requestedDeck === 'all'}
            onClick={() => switchDeckParam('all')}
            className={`px-3.5 min-h-[36px] rounded-full text-xs font-medium transition-colors inline-flex items-center gap-1.5 ${
              requestedDeck === 'all'
                ? 'bg-[var(--text-strong)] text-[var(--canvas)]'
                : 'bg-panel text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-hover'
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            All ({availableDecks.reduce((s, d) => s + (d.c || 20), 0)})
          </button>
        </div>
      )}

      {isChapterMode && availableDecks.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="inline-flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => switchDeckParam('sample')}
              aria-pressed={requestedDeck === 'sample'}
              className={`px-3.5 min-h-[36px] rounded-full text-xs font-medium transition-colors ${
                requestedDeck === 'sample'
                  ? 'bg-[var(--text-strong)] text-[var(--canvas)]'
                  : 'bg-panel text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-hover'
              }`}
            >
              Quick mix (20)
            </button>
            <button
              type="button"
              onClick={() => switchDeckParam('all')}
              aria-pressed={requestedDeck === 'all'}
              className={`px-3.5 min-h-[36px] rounded-full text-xs font-medium transition-colors ${
                requestedDeck === 'all'
                  ? 'bg-[var(--text-strong)] text-[var(--canvas)]'
                  : 'bg-panel text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-hover'
              }`}
            >
              Full chapter ({availableDecks.reduce((s, d) => s + (d.c || 20), 0)})
            </button>
          </div>
          <span className="text-xs text-[var(--muted)] tabular-nums">
            {availableDecks.length} {availableDecks.length === 1 ? 'deck' : 'decks'} in chapter
          </span>
        </div>
      )}

      {/* Filter Bar */}
      {showFilters && (
        <div className="mb-5 rounded-xl bg-panel border border-line p-3.5 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setTypeFilter('all')
              setOnlyStarred(false)
              setOnlyMissed(false)
            }}
            aria-pressed={typeFilter === 'all' && !onlyStarred && !onlyMissed}
            className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors ${
              typeFilter === 'all' && !onlyStarred && !onlyMissed
                ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                : 'bg-inset text-[var(--muted)] hover:text-[var(--text-strong)]'
            }`}
          >
            All ({loadedCards.length})
          </button>
          {presentTypes.map(({ type, count }) => (
            <button
              key={type}
              type="button"
              onClick={() => setTypeFilter((prev) => (prev === type ? 'all' : type))}
              aria-pressed={typeFilter === type}
              className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors ${
                typeFilter === type
                  ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                  : 'bg-inset text-[var(--muted)] hover:text-[var(--text-strong)]'
              }`}
            >
              {CARD_TYPE_META[type]?.shortLabel || type} ({count})
            </button>
          ))}
          <button
            type="button"
            onClick={() => setOnlyStarred((v) => !v)}
            aria-pressed={onlyStarred}
            className={`inline-flex items-center gap-1 px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors ${
              onlyStarred
                ? 'bg-[var(--warning-soft)] text-[var(--warning)]'
                : 'bg-inset text-[var(--muted)] hover:text-[var(--text-strong)]'
            }`}
          >
            <Star className="w-3 h-3" fill={onlyStarred ? 'currentColor' : 'none'} aria-hidden="true" />
            Starred ({starredCount})
          </button>
          <button
            type="button"
            onClick={() => setOnlyMissed((v) => !v)}
            aria-pressed={onlyMissed}
            className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors ${
              onlyMissed
                ? 'bg-[var(--error-soft)] text-[var(--error)]'
                : 'bg-inset text-[var(--muted)] hover:text-[var(--text-strong)]'
            }`}
          >
            Missed ({missedCount})
          </button>
        </div>
      )}

      {/* Keyboard shortcuts modal strip */}
      {showShortcuts && (
        <div className="mb-5 rounded-xl bg-panel border border-line px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[var(--muted)]">
            <span><kbd className="px-1.5 py-0.5 rounded bg-inset border border-line font-mono text-[var(--text-strong)] mr-1">Space</kbd> Flip</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-inset border border-line font-mono text-[var(--text-strong)] mr-1">H</kbd> Hint</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-inset border border-line font-mono text-[var(--text-strong)] mr-1">1–4</kbd> Rate card</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-inset border border-line font-mono text-[var(--text-strong)] mr-1">← / →</kbd> Navigate</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-inset border border-line font-mono text-[var(--text-strong)] mr-1">B</kbd> Star</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-inset border border-line font-mono text-[var(--text-strong)] mr-1">S</kbd> Shuffle</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-inset border border-line font-mono text-[var(--text-strong)] mr-1">Z</kbd> Undo</span>
          </div>
          <button
            type="button"
            onClick={() => setShowShortcuts(false)}
            aria-label="Close shortcuts"
            className="p-1 text-[var(--muted)] hover:text-[var(--text-strong)]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Segmented Live Deck Progress Rail */}
      {!deckLoading && !deckError && queue.length > 0 && (
        <div className="max-w-[720px] mx-auto mb-5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
            <div className="flex items-center gap-3 text-[var(--muted)]">
              <span className="font-medium text-[var(--text-strong)]">
                {sessionComplete ? 'Complete' : `Card ${cursor + 1} of ${queue.length}`}
              </span>
              {!isChapterMode && loadedDeckMeta?.t && (
                <span className="hidden sm:inline truncate max-w-[260px]">
                  {loadedDeckMeta.t}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[var(--success)]">{deckMasteredCount} mastered</span>
              {deckAgainCount > 0 && (
                <span className="text-[var(--error)]">{deckAgainCount} retry</span>
              )}
              <span className="text-[var(--muted)]">{remainingCount} left</span>
            </div>
          </div>

          {queue.length <= 44 ? (
            <div className="flex items-center gap-[3px]" role="tablist" aria-label="Deck cards progress">
              {queue.map((cid, idx) => {
                const isCurrent = !sessionComplete && idx === cursor
                const rating = getOwn(state.cards, cid)?.rating
                const segState = isCurrent ? 'current' : rating || 'unseen'
                return (
                  <button
                    key={`${cid}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Jump to card ${idx + 1}${rating ? ` (${rating})` : ''}`}
                    data-state={segState}
                    onClick={() => handleJump(idx)}
                    className="fc-segment"
                  />
                )
              })}
            </div>
          ) : (
            <div className="h-1.5 w-full rounded-full bg-inset overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-200"
                style={{
                  width: `${Math.min(100, Math.round(((sessionComplete ? queue.length : cursor) / queue.length) * 100))}%`,
                }}
              />
            </div>
          )}
        </div>
      )}

      {/* Deck Loading / Error / Empty */}
      {deckLoading && (
        <div className="max-w-[720px] mx-auto">
          <div className="h-[430px] rounded-[20px] bg-panel border border-line animate-pulse" role="status" aria-label="Loading flashcards" />
        </div>
      )}

      {!deckLoading && deckError && (
        <div className="max-w-[600px] mx-auto rounded-2xl bg-panel border border-line p-8 text-center">
          <p className="text-sm text-[var(--text)] mb-4">{deckError}</p>
          <button
            type="button"
            onClick={() => setReloadNonce((n) => n + 1)}
            className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-[var(--text-strong)] text-[var(--canvas)] text-sm font-semibold"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Retry
          </button>
        </div>
      )}

      {!deckLoading && !deckError && filteredCards.length === 0 && (
        <div className="max-w-[600px] mx-auto rounded-2xl bg-panel border border-line p-10 text-center space-y-4">
          <p className="text-sm text-[var(--muted)]">
            {loadedCards.length === 0
              ? 'No flashcards available for this lesson yet.'
              : 'No cards match the active filters.'}
          </p>
          {loadedCards.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setTypeFilter('all')
                setOnlyStarred(false)
                setOnlyMissed(false)
              }}
              className="inline-flex items-center px-5 min-h-[42px] rounded-full bg-[var(--text-strong)] text-[var(--canvas)] text-xs font-semibold"
            >
              Show all cards
            </button>
          )}
        </div>
      )}

      {/* ================= COMPLETION SUMMARY ================= */}
      {!deckLoading && !deckError && sessionComplete && filteredCards.length > 0 && (
        <section className="max-w-[640px] mx-auto rounded-[20px] bg-panel border border-line p-7 sm:p-9 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--success-soft)] text-[var(--success)] mx-auto">
            <Check className="w-6 h-6" aria-hidden="true" />
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-[var(--text-strong)] tracking-tight">
              Deck complete
            </h2>
            <p className="text-sm text-[var(--muted)] mt-1 tabular-nums">
              {firstTryIds.length} cards reviewed in {formatDuration(elapsedMs)}
              {sessionStats.hintFree > 0 ? ` · ${sessionStats.hintFree} hint-free` : ''}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
            <div className="rounded-xl bg-inset border border-line py-3 px-2">
              <div className="text-xl font-semibold text-[var(--text-strong)] tabular-nums">{accuracyPct}%</div>
              <div className="text-[11px] text-[var(--muted)] mt-0.5">First try</div>
            </div>
            <div className="rounded-xl bg-inset border border-line py-3 px-2">
              <div className="text-xl font-semibold text-[var(--error)] tabular-nums">{sessionStats.again}</div>
              <div className="text-[11px] text-[var(--muted)] mt-0.5">Again</div>
            </div>
            <div className="rounded-xl bg-inset border border-line py-3 px-2">
              <div className="text-xl font-semibold text-[var(--warning)] tabular-nums">{sessionStats.hard}</div>
              <div className="text-[11px] text-[var(--muted)] mt-0.5">Hard</div>
            </div>
            <div className="rounded-xl bg-inset border border-line py-3 px-2">
              <div className="text-xl font-semibold text-[var(--success)] tabular-nums">
                {sessionStats.good + sessionStats.easy}
              </div>
              <div className="text-[11px] text-[var(--muted)] mt-0.5">Good / Easy</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            {(sessionStats.again > 0 || sessionStats.hard > 0) && (
              <button
                type="button"
                onClick={handleRetryMissed}
                className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-[var(--text-strong)] text-[var(--canvas)] text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Retry missed
              </button>
            )}
            {nextDeckMeta && (
              <button
                type="button"
                onClick={() => switchDeckParam(nextDeckMeta.n)}
                className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Next: Deck {nextDeckMeta.n}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full bg-inset hover:bg-hover text-sm font-medium text-[var(--text-strong)] transition-colors"
            >
              <Shuffle className="w-4 h-4" aria-hidden="true" />
              Shuffle again
            </button>
            {!isChapterMode && lesson && (
              <Link
                to={`/learn/${encodeURIComponent(lesson.id)}`}
                className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full bg-inset hover:bg-hover text-sm font-medium text-[var(--text-strong)] transition-colors"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                Open notes
              </Link>
            )}
          </div>

          {!isChapterMode && nav?.next && (
            <div className="pt-4 border-t border-line">
              <Link
                to={`/flashcards/${encodeURIComponent(nav.next.id)}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline underline-offset-4"
              >
                Next lesson cards: {nav.next.title}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}
        </section>
      )}

      {/* ================= ACTIVE 3D CARD STAGE ================= */}
      {!deckLoading && !deckError && !sessionComplete && activeCard && (
        <div className="space-y-5">
          {isChapterMode && activeCard._lessonTitle && (
            <div className="max-w-[720px] mx-auto flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
              <span className="truncate">From: {activeCard._lessonTitle}</span>
              <Link
                to={`/learn/${encodeURIComponent(activeCard.lessonId)}`}
                className="shrink-0 text-[var(--accent)] hover:underline underline-offset-2"
              >
                Notes
              </Link>
            </div>
          )}

          <FlashcardCard
            card={activeCard}
            index={cursor}
            total={queue.length}
            notesPath={activeCard._notesPath || lesson?.notesPath || ''}
            flipped={flipped}
            showHint={showHint}
            starred={activeStarred}
            cardState={activeCardState}
            remainingCount={remainingCount}
            exitDirection={exitDirection}
            reducedMotion={reducedMotion}
            onFlip={handleFlip}
            onToggleHint={handleToggleHint}
            onToggleStar={handleToggleStar}
            onSwipeRate={handleRate}
            onFigureClick={FEATURE_FLAGS.figureZoom ? setZoomFigure : null}
          />

          {/* Tactile Control & Rating Dock */}
          <div className="max-w-[720px] mx-auto">
            {!flipped ? (
              <div className="flex items-center justify-between gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => handleMove(-1)}
                  disabled={cursor === 0}
                  aria-label="Previous card"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-panel border border-line text-[var(--text-strong)] hover:bg-hover disabled:opacity-35 transition-colors shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>

                {activeCard.hint && (
                  <button
                    type="button"
                    onClick={handleToggleHint}
                    className={`hidden sm:inline-flex items-center justify-center gap-1.5 px-4 h-12 rounded-xl border text-sm font-medium transition-colors shrink-0 ${
                      showHint
                        ? 'bg-[var(--warning-soft)] border-[var(--warning)] text-[var(--warning)]'
                        : 'bg-panel border-line text-[var(--text)] hover:bg-hover'
                    }`}
                  >
                    <Lightbulb className="w-4 h-4" aria-hidden="true" />
                    {showHint ? 'Hide hint' : 'Hint'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleFlip}
                  className="flex-1 h-12 rounded-xl bg-[var(--text-strong)] text-[var(--canvas)] text-sm font-semibold hover:opacity-90 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2"
                >
                  Reveal answer
                  <kbd className="hidden sm:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--canvas)]/15 opacity-80">
                    Space
                  </kbd>
                </button>

                <button
                  type="button"
                  onClick={() => handleMove(1)}
                  disabled={cursor >= queue.length - 1}
                  aria-label="Next card"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-panel border border-line text-[var(--text-strong)] hover:bg-hover disabled:opacity-35 transition-colors shrink-0"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleRate('again')}
                    className="fc-rate-btn fc-rate-again"
                  >
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                      <kbd className="hidden sm:inline font-mono text-[10px] opacity-60">1</kbd>
                      Again
                    </span>
                    <span className="text-[11px] text-[var(--muted)] tabular-nums">
                      {getIntervalLabel(activeCardState, 'again')}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('hard')}
                    className="fc-rate-btn fc-rate-hard"
                  >
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                      <kbd className="hidden sm:inline font-mono text-[10px] opacity-60">2</kbd>
                      Hard
                    </span>
                    <span className="text-[11px] text-[var(--muted)] tabular-nums">
                      {getIntervalLabel(activeCardState, 'hard')}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('good')}
                    className="fc-rate-btn fc-rate-good"
                  >
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                      <kbd className="hidden sm:inline font-mono text-[10px] opacity-60">3</kbd>
                      Good
                    </span>
                    <span className="text-[11px] text-[var(--muted)] tabular-nums">
                      {getIntervalLabel(activeCardState, 'good')}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('easy')}
                    className="fc-rate-btn fc-rate-easy"
                  >
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                      <kbd className="hidden sm:inline font-mono text-[10px] opacity-60">4</kbd>
                      Easy
                    </span>
                    <span className="text-[11px] text-[var(--muted)] tabular-nums">
                      {getIntervalLabel(activeCardState, 'easy')}
                    </span>
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs text-[var(--muted)] px-1">
                  <span className="hidden sm:inline">Swipe card left for Again, right for Good</span>
                  <span className="sm:hidden">Swipe left: Again · right: Good</span>
                  {history.length > 0 && (
                    <button
                      type="button"
                      onClick={handleUndo}
                      className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--text-strong)] transition-colors"
                    >
                      <Undo2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Undo <kbd className="hidden sm:inline font-mono text-[10px] opacity-70">Z</kbd>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Quiet desktop keyboard hint */}
            <div className="hidden md:flex items-center justify-center gap-4 text-[11px] text-[var(--muted)] pt-4 opacity-80">
              <span><kbd className="font-mono">Space</kbd> flip</span>
              <span><kbd className="font-mono">H</kbd> hint</span>
              <span><kbd className="font-mono">1–4</kbd> rate</span>
              <span><kbd className="font-mono">← / →</kbd> step</span>
              <span><kbd className="font-mono">B</kbd> star</span>
              <span><kbd className="font-mono">?</kbd> shortcuts</span>
            </div>
          </div>
        </div>
      )}

      {FEATURE_FLAGS.figureZoom && zoomFigure && (
        <FigureZoomDialog figure={zoomFigure} onClose={() => setZoomFigure(null)} />
      )}
    </main>
  )
}
