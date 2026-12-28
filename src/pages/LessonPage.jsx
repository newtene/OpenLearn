import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  HelpCircle,
  Layers,
  List,
  Printer,
  RefreshCw,
  SlidersHorizontal,
  Volume2,
  X,
  Home,
} from 'lucide-react'
import { useCatalog } from '@/features/content/contentContext.jsx'
import { fetchNotes, fetchQuiz } from '@/features/content/manifest.js'
import { useStudy } from '@/features/store/studyContext.jsx'
import { getOwn, hasOwn } from '@/features/store/schema.js'
import {
  computeContentRevision,
  findNearestHeadingAndBlock,
  registerArticleStructure,
} from '@/features/reader/headingRegistry.js'
import FigureZoomDialog from '@/features/reader/FigureZoomDialog.jsx'
import MathMarkdown from '@/components/MathMarkdown.jsx'
import InlineQuiz from '@/components/InlineQuiz.jsx'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'
import { useFlashcards } from '@/features/flashcards/flashcardsContext.jsx'
import { useMomentum } from '@/features/momentum/momentumContext.jsx'
import { computeChapterMastery } from '@/features/momentum/chapterMastery.js'
import LessonPulseBar from '@/features/momentum/LessonPulseBar.jsx'

const FONT_SCALES = [90, 100, 115, 130]
const MEASURES = [60, 72]
const READING_OFFSET = 136
const TOOL_BUTTON = 'items-center gap-1.5 px-2.5 min-h-[34px] rounded-lg border-0 text-xs font-medium transition-colors hover:bg-hover hover:text-[var(--text-strong)] shrink-0'
const TOOL_SECONDARY = `${TOOL_BUTTON} text-[var(--text-secondary)]`

function decodeHash(hash) {
  try {
    return decodeURIComponent(hash.slice(1))
  } catch {
    return hash.slice(1)
  }
}

function scrollToReadingTarget(element) {
  // A saved heading can sit inside a closed quick check.
  for (let parent = element.parentElement; parent; parent = parent.parentElement) {
    if (parent.tagName === 'DETAILS') parent.open = true
  }
  element.scrollIntoView({ behavior: 'instant', block: 'start' })
}

export default function LessonPage({
  Player = null,
  Quiz = InlineQuiz,
  speechEnabled = false,
  onOpenSpeech = null,
}) {
  const { lessonId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const decodedId = useMemo(() => {
    try {
      return decodeURIComponent(lessonId || '')
    } catch {
      return ''
    }
  }, [lessonId])

  const { catalog, loading: catalogLoading, error: catalogError, retry: retryCatalog } = useCatalog()
  const { snapshot, dispatch } = useStudy()
  const momentum = useMomentum()
  const flashcards = useFlashcards()

  const lesson = catalog?.byId ? getOwn(catalog.byId, decodedId, null) : null
  const lessonDecks = useMemo(
    () => (FEATURE_FLAGS.flashcards && lesson ? flashcards.getDecksForLesson(lesson.id) : []),
    [lesson, flashcards]
  )
  const lessonFlashcardStats = useMemo(
    () => (FEATURE_FLAGS.flashcards && lesson ? flashcards.getLessonStats(lesson.id) : null),
    [lesson, flashcards]
  )
  const nav = useMemo(
    () => (lesson ? catalog.neighbors(lesson.id) : { prev: null, next: null, chapter: null, nextChapter: null, index: -1, total: 0 }),
    [catalog, lesson]
  )
  const chapterMastery = useMemo(() => {
    if (!nav.chapter || !catalog?.getChapter) return null
    const chapter = catalog.getChapter(nav.chapter.key)
    return chapter ? computeChapterMastery(chapter, snapshot) : null
  }, [catalog, nav.chapter, snapshot])

  const [markdown, setMarkdown] = useState('')
  const [notesLoading, setNotesLoading] = useState(true)
  const [notesError, setNotesError] = useState('')
  const [quizState, setQuizState] = useState({
    status: 'loading',
    questions: [],
    invalidCount: 0,
    error: '',
  })

  const [headings, setHeadings] = useState([])
  const [activeHeadingId, setActiveHeadingId] = useState('')
  const [readProgress, setReadProgress] = useState(0)
  const [showMobileToc, setShowMobileToc] = useState(false)
  const [showReadingMenu, setShowReadingMenu] = useState(false)
  const [showSpeechBar, setShowSpeechBar] = useState(false)
  const [zoomFigure, setZoomFigure] = useState(null)
  const [resumeBanner, setResumeBanner] = useState(null)
  const [sectionMovedNotice, setSectionMovedNotice] = useState(false)
  const [undoReadState, setUndoReadState] = useState(null)

  const articleRef = useRef(null)
  const requestIdRef = useRef(0)
  const abortRef = useRef(null)
  const lastSavedPosRef = useRef(0)
  const latestPosRef = useRef(null)
  const ignoredScrollYRef = useRef(null)
  const revisionRef = useRef('')
  const headingsRef = useRef([])
  const restoredForKeyRef = useRef('')

  const loadQuizOnly = useCallback(async (targetLesson, signal, reqId) => {
    setQuizState({ status: 'loading', questions: [], invalidCount: 0, error: '' })
    try {
      const result = await fetchQuiz(targetLesson, signal)
      if (reqId !== requestIdRef.current) return
      setQuizState({
        status: result.status,
        questions: result.questions,
        invalidCount: result.invalidCount || 0,
        error: result.error || '',
      })
    } catch (err) {
      if (err?.name === 'AbortError' || reqId !== requestIdRef.current) return
      setQuizState({
        status: 'failed',
        questions: [],
        invalidCount: 0,
        error: 'Quiz unavailable. Retry',
      })
    }
  }, [])

  const loadNotesAndQuiz = useCallback(
    async (targetLesson) => {
      if (abortRef.current) abortRef.current.abort()
      const controller = new AbortController()
      abortRef.current = controller
      const reqId = ++requestIdRef.current

      // Clear transient state on lesson change
      setMarkdown('')
      setNotesLoading(true)
      setNotesError('')
      setHeadings([])
      setActiveHeadingId('')
      setReadProgress(0)
      setShowMobileToc(false)
      setShowSpeechBar(false)
      setSectionMovedNotice(false)
      setUndoReadState(null)
      ignoredScrollYRef.current = null
      latestPosRef.current = null
      restoredForKeyRef.current = ''

      loadQuizOnly(targetLesson, controller.signal, reqId)

      try {
        const md = await fetchNotes(targetLesson, controller.signal)
        if (reqId !== requestIdRef.current) return
        revisionRef.current = computeContentRevision(md)
        setMarkdown(md)
      } catch (err) {
        if (err?.name === 'AbortError' || reqId !== requestIdRef.current) return
        setNotesError(err?.message || 'Failed to load lesson notes.')
      } finally {
        if (reqId === requestIdRef.current) setNotesLoading(false)
      }
    },
    [loadQuizOnly]
  )

  useEffect(() => {
    if (!lesson) return undefined
    loadNotesAndQuiz(lesson)
    return () => {
      if (abortRef.current) abortRef.current.abort()
    }
  }, [lesson, loadNotesAndQuiz])

  useEffect(() => {
    if (lesson) {
      document.title = `${lesson.title} | OpenLearn`
    } else if (!catalogLoading) {
      document.title = 'Lesson not found | OpenLearn'
    }
  }, [lesson, catalogLoading])

  useLayoutEffect(() => {
    if (notesLoading || !markdown || !articleRef.current) return
    const { headings: registered } = registerArticleStructure(articleRef.current)
    headingsRef.current = registered
    setHeadings(registered)
  }, [markdown, notesLoading])

  // Run after the target DOM is mounted, including links opened from Saved or Home.
  useLayoutEffect(() => {
    if (!lesson || notesLoading) return
    const article = articleRef.current
    const hash = decodeHash(location.hash)
    const isPractice = hash === 'practice' || hash === 'practice-questions' || hash.startsWith('quiz-q-')
    if (isPractice ? quizState.status === 'loading' : !article || !markdown) return
    if (restoredForKeyRef.current === location.key) return
    restoredForKeyRef.current = location.key

    const savedPos = getOwn(snapshot?.positions, lesson.id, null)
    const shouldResume = new URLSearchParams(location.search).get('resume') === '1'
    const registered = headingsRef.current
    const heading = registered.find((item) => item.id === savedPos?.headingId)

    setSectionMovedNotice(false)
    setResumeBanner(null)

    if (hash) {
      const element = document.getElementById(hash)
      let target = hash === 'top' || article?.contains(element) ? element : null
      if (isPractice) target = element || document.getElementById('practice')

      // Bookmarks made before heading IDs were stable also keep the heading label.
      if (!target && !isPractice) {
        const bookmark = getOwn(getOwn(snapshot?.saved, lesson.id), hash)
        const matches = bookmark ? registered.filter((item) => item.text === bookmark.label) : []
        if (matches.length === 1) target = matches[0].element
      }

      if (target) {
        scrollToReadingTarget(target)
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
        ignoredScrollYRef.current = window.scrollY
        setSectionMovedNotice(!isPractice)
      }
    } else if (shouldResume && savedPos) {
      const block = savedPos.revision === revisionRef.current && savedPos.blockIndex > 0
        ? article.querySelector(`[data-reading-block="${savedPos.blockIndex}"]`)
        : null
      if (block || heading) {
        scrollToReadingTarget(block || heading.element)
      } else {
        const top = savedPos.fraction > 0
          ? window.scrollY + article.getBoundingClientRect().top + article.scrollHeight * savedPos.fraction - READING_OFFSET
          : 0
        window.scrollTo({ top: Math.max(0, top), behavior: 'instant' })
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      ignoredScrollYRef.current = window.scrollY
      if (savedPos && (savedPos.fraction > 0.08 || savedPos.headingId !== 'top')) {
        setResumeBanner(heading?.text || `${Math.round(savedPos.fraction * 100)}% through`)
      }
    }

    const position = findNearestHeadingAndBlock(article, registered, READING_OFFSET)
    setActiveHeadingId(position.headingId)
    setReadProgress(Math.round(position.fraction * 100))

    if (!savedPos) {
      dispatch({ type: 'VISIT', lessonId: lesson.id, revision: revisionRef.current })
    }
  }, [lesson, markdown, notesLoading, location.key, location.hash, location.search, quizState.status, snapshot, dispatch])

  // Persist the current reading block at most every 5s during scroll and flush on exit.
  useEffect(() => {
    if (!lesson || notesLoading || !markdown || !articleRef.current) return undefined
    const article = articleRef.current
    const revision = revisionRef.current
    const flushPosition = () => {
      const position = latestPosRef.current
      if (!position) return
      dispatch({ type: 'SAVE_POSITION', lessonId: lesson.id, ...position, revision })
      lastSavedPosRef.current = Date.now()
    }

    const onScroll = () => {
      if (window.scrollY === ignoredScrollYRef.current) return
      ignoredScrollYRef.current = null
      const pos = findNearestHeadingAndBlock(article, headingsRef.current, READING_OFFSET)
      latestPosRef.current = pos
      setActiveHeadingId(pos.headingId)
      setReadProgress(Math.round(pos.fraction * 100))
      if (Date.now() - lastSavedPosRef.current >= 5000) flushPosition()
    }

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flushPosition()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pagehide', flushPosition)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pagehide', flushPosition)
      document.removeEventListener('visibilitychange', onVisibility)
      flushPosition()
    }
  }, [lesson, notesLoading, markdown, dispatch])

  // Close mobile TOC / reading menu on Escape
  useEffect(() => {
    if (!showMobileToc && !showReadingMenu) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setShowMobileToc(false)
        setShowReadingMenu(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [showMobileToc, showReadingMenu])

  const tocGroups = useMemo(() => {
    const groups = []
    for (let i = 0; i < headings.length; i += 1) {
      const h = headings[i]
      if (h.level === 2 || groups.length === 0) {
        groups.push({ heading: h, children: [] })
      } else {
        groups[groups.length - 1].children.push(h)
      }
    }
    return groups
  }, [headings])

  const leafHeadingIds = useMemo(() => {
    const ids = new Set()
    for (const group of tocGroups) {
      if (group.children.length > 0) {
        for (const child of group.children) ids.add(child.id)
      } else {
        ids.add(group.heading.id)
      }
    }
    return ids
  }, [tocGroups])

  const checkpointHeadings = useMemo(
    () => headings.filter((h) => h.element && leafHeadingIds.has(h.id)),
    [headings, leafHeadingIds]
  )
  const clearedCheckpointMap = useMemo(
    () => (lesson ? getOwn(momentum.state.checkpoints, lesson.id) : null) || {},
    [lesson, momentum.state.checkpoints]
  )
  const clearedCheckpointCount = checkpointHeadings.filter((h) => hasOwn(clearedCheckpointMap, h.id)).length

  const handleClearCheckpoint = useCallback((headingId) => {
    if (!FEATURE_FLAGS.momentum || !lesson || !momentum.state.enabled) return
    if (!leafHeadingIds.has(headingId)) return
    momentum.dispatch({
      type: 'CLEAR_CHECKPOINT',
      lessonId: lesson.id,
      headingId,
      totalCheckpoints: checkpointHeadings.length,
      subject: lesson.subject,
      chapterKey: nav.chapter?.key || '',
      chapterName: nav.chapter?.chapter || lesson.chapter || '',
    })
  }, [lesson, leafHeadingIds, checkpointHeadings.length, nav.chapter, momentum])

  // Inject clean inline topic checkpoint footers ONLY at the bottom of leaf sections
  // (never on parent H2 headings that contain H3 subsections), and mark nested H3
  // subsection siblings with a continuous left nesting rail.
  useEffect(() => {
    if (notesLoading || !markdown || !articleRef.current) return undefined
    const article = articleRef.current
    const injected = []
    const threadNodes = []

    // Clean any previously injected checkpoint footers & thread attributes first
    article.querySelectorAll('[data-checkpoint-ui="true"]').forEach((el) => el.remove())
    article.querySelectorAll('[data-thread-child="true"]').forEach((el) => {
      el.removeAttribute('data-thread-child')
      el.removeAttribute('data-thread-heading')
      el.removeAttribute('data-thread-last')
    })

    if (FEATURE_FLAGS.momentum && momentum.state.enabled && lesson && checkpointHeadings.length > 0) {
      const total = checkpointHeadings.length
      // Insert from the bottom up to preserve DOM ordering across consecutive sections.
      for (let idx = total - 1; idx >= 0; idx -= 1) {
        const h = checkpointHeadings[idx]
        const el = h.element
        const parent = el.parentElement
        if (!parent) continue

        const cleared = hasOwn(clearedCheckpointMap, h.id)
        const footer = document.createElement('div')
        footer.setAttribute('data-checkpoint-ui', 'true')
        footer.className = 'section-checkpoint-footer no-print'

        const bar = document.createElement('div')
        bar.className = 'section-checkpoint-bar'

        const label = document.createElement('span')
        label.className = 'section-checkpoint-label'
        label.textContent = `Section ${idx + 1} of ${total}: ${h.text}`

        const btn = document.createElement('button')
        btn.type = 'button'
        btn.setAttribute('data-cleared', cleared ? 'true' : 'false')
        btn.setAttribute('aria-pressed', cleared ? 'true' : 'false')
        btn.setAttribute('aria-label', cleared ? `${h.text} done` : `Mark ${h.text} done`)
        btn.className = 'section-checkpoint-btn'
        btn.disabled = cleared
        btn.textContent = cleared ? 'Done' : 'Mark done (+1)'

        const onClick = (ev) => {
          ev.preventDefault()
          ev.stopPropagation()
          handleClearCheckpoint(h.id)
        }
        btn.addEventListener('click', onClick)

        bar.appendChild(label)
        bar.appendChild(btn)
        footer.appendChild(bar)

        // Place footer right before the next heading at the same or higher level.
        const hIdx = headings.findIndex((item) => item.id === h.id)
        let nextBoundary = null
        for (let j = hIdx + 1; j < headings.length; j += 1) {
          if (headings[j].level <= h.level) {
            nextBoundary = headings[j].element
            break
          }
        }
        if (nextBoundary && nextBoundary.parentElement === parent) {
          parent.insertBefore(footer, nextBoundary)
        } else {
          parent.appendChild(footer)
        }
        injected.push({ footer, btn, onClick })
      }
    }

    // Mark nested H3 subsections under parent H2s with a continuous left nesting rail.
    for (let g = 0; g < tocGroups.length; g += 1) {
      const group = tocGroups[g]
      if (group.children.length === 0) continue
      const firstChild = group.children[0].element
      const parent = firstChild?.parentElement
      if (!firstChild || !parent) continue
      const nextBoundary = tocGroups[g + 1]?.heading?.element || null
      let lastNode = null
      let node = firstChild
      while (node && node !== nextBoundary && node.parentElement === parent) {
        node.setAttribute('data-thread-child', 'true')
        if (node.tagName === 'H3') {
          node.setAttribute('data-thread-heading', 'true')
        }
        threadNodes.push(node)
        lastNode = node
        node = node.nextElementSibling
      }
      if (lastNode) lastNode.setAttribute('data-thread-last', 'true')
    }

    return () => {
      for (const item of injected) {
        item.btn.removeEventListener('click', item.onClick)
        item.footer.remove()
      }
      for (const node of threadNodes) {
        node.removeAttribute('data-thread-child')
        node.removeAttribute('data-thread-heading')
        node.removeAttribute('data-thread-last')
      }
    }
  }, [markdown, notesLoading, headings, tocGroups, checkpointHeadings, lesson, momentum.state.enabled, clearedCheckpointMap, handleClearCheckpoint])

  const handleToggleRead = () => {
    if (!lesson) return
    const wasRead = Boolean(getOwn(snapshot?.read, lesson.id))
    dispatch({ type: 'TOGGLE_READ', lessonId: lesson.id, value: !wasRead })
    setUndoReadState({ lessonId: lesson.id, previous: wasRead })
    if (!wasRead && FEATURE_FLAGS.momentum && momentum.state.enabled) {
      momentum.dispatch({
        type: 'REWARD_READ',
        lessonId: lesson.id,
        subject: lesson.subject,
        chapterKey: nav.chapter?.key || '',
        chapterName: nav.chapter?.chapter || lesson.chapter || '',
      })
    }
  }

  const handleUndoRead = () => {
    if (!undoReadState) return
    dispatch({ type: 'TOGGLE_READ', lessonId: undoReadState.lessonId, value: undoReadState.previous })
    setUndoReadState(null)
  }

  const handleQuizAnswer = (questionId, selectedOptionId, isCorrect) => {
    if (!lesson) return
    dispatch({
      type: 'SUBMIT_ANSWER',
      lessonId: lesson.id,
      questionId,
      selected: selectedOptionId,
      isCorrect,
      revision: revisionRef.current,
    })
    if (FEATURE_FLAGS.momentum && momentum.state.enabled) {
      const q = quizState.questions.find((item) => item.id === questionId)
      momentum.dispatch({
        type: 'REWARD_QUIZ',
        lessonId: lesson.id,
        questionId,
        isCorrect,
        difficulty: q?.difficulty || 'medium',
        subject: lesson.subject,
        chapterKey: nav.chapter?.key || '',
        chapterName: nav.chapter?.chapter || lesson.chapter || '',
      })
    }
  }

  const handleResetQuiz = () => {
    if (!lesson) return
    dispatch({ type: 'RESET_QUIZ', lessonId: lesson.id })
  }

  const handleRetryQuiz = () => {
    if (!lesson) return
    loadQuizOnly(lesson, abortRef.current?.signal, requestIdRef.current)
  }

  const savedAnchors = (lesson && getOwn(snapshot?.saved, lesson.id)) || {}
  const isLessonSaved = hasOwn(savedAnchors, 'top')

  const handleToggleSave = (anchor = 'top', label = 'Whole lesson') => {
    if (!lesson) return
    dispatch({ type: 'TOGGLE_SAVE', lessonId: lesson.id, anchor, label })
  }

  const handleOpenSpeech = () => {
    if (onOpenSpeech) {
      onOpenSpeech()
    } else {
      setShowSpeechBar((prev) => !prev)
    }
  }

  if (catalogLoading) {
    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-4">
        <div className="h-5 w-40 rounded bg-[var(--panel)] animate-pulse" />
        <div className="h-10 w-3/4 rounded bg-[var(--panel)] animate-pulse" />
        <div className="h-64 w-full rounded-xl bg-[var(--panel)] animate-pulse mt-6" />
      </main>
    )
  }

  if (catalogError || !lesson) {
    return (
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="py-8">
          <h1 className="text-lg font-semibold text-[var(--text-strong)] mb-2">
            {catalogError ? 'Could not load catalog' : 'Lesson not found'}
          </h1>
          <p className="text-sm text-[var(--muted)] mb-6">
            {catalogError || 'This lesson ID could not be matched in the current catalog.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/library"
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-lg bg-panel text-[var(--text-strong)] text-sm font-medium hover:bg-[var(--hover)]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Browse Library
            </Link>
            {catalogError && (
              <button
                type="button"
                onClick={retryCatalog}
                className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-lg bg-[var(--text-strong)] text-[var(--canvas)] text-sm font-medium"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                Retry
              </button>
            )}
          </div>
        </div>
      </main>
    )
  }

  const isRead = Boolean(getOwn(snapshot?.read, lesson.id))
  const quizAnswers = getOwn(snapshot?.quiz, lesson.id, {})
  const fontScale = snapshot?.preferences?.fontScale || 100
  const measure = snapshot?.preferences?.measure || 72
  const chapterUrl = nav.chapter
    ? `/library?subject=${encodeURIComponent(nav.chapter.subject)}&chapter=${encodeURIComponent(nav.chapter.key)}`
    : '/library'

  return (
    <>
      {/* Pinned lesson breadcrumb & actions toolbar */}
      <div className="sticky top-16 z-20 bg-[var(--canvas)] border-b border-line no-print">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 min-h-[50px] py-2 flex items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--muted)] min-w-0">
            <Link to="/library" className="hover:text-[var(--text-strong)] shrink-0">
              Library
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to={`/library?subject=${encodeURIComponent(lesson.subject)}`}
              className="hover:text-[var(--text-strong)] shrink-0 hidden sm:inline"
            >
              {lesson.subject}
            </Link>
            <span aria-hidden="true" className="hidden sm:inline">/</span>
            <Link to={chapterUrl} className="truncate text-[var(--text-strong)] font-medium hover:opacity-80 transition-opacity">
              {lesson.chapter}
            </Link>
          </nav>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {FEATURE_FLAGS.flashcards && lessonDecks.length > 0 && (
              <Link
                to={`/flashcards/${encodeURIComponent(lesson.id)}`}
                className={`inline-flex ${TOOL_SECONDARY}`}
                title={`Practice ${lessonFlashcardStats?.totalCards || 20} flashcards`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Cards</span>
                <span className="font-mono text-[11px] tabular-nums opacity-75">
                  {lessonFlashcardStats?.mastered > 0
                    ? `${lessonFlashcardStats.mastered}/${lessonFlashcardStats.totalCards}`
                    : lessonFlashcardStats?.totalCards}
                </span>
              </Link>
            )}

            {FEATURE_FLAGS.speech && Player && !notesLoading && !notesError && (
              <button
                type="button"
                onClick={handleOpenSpeech}
                aria-expanded={showSpeechBar}
                className={`hidden lg:inline-flex ${TOOL_SECONDARY}`}
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                Listen
              </button>
            )}

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowReadingMenu((v) => !v)}
                aria-expanded={showReadingMenu}
                aria-label="Reading display settings"
                className={`inline-flex ${TOOL_SECONDARY}`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Text</span>
              </button>
              {showReadingMenu && (
                <div
                  role="dialog"
                  aria-label="Reading display settings"
                  className="absolute right-0 mt-2 w-60 rounded-xl bg-panel border-none p-4 z-30 divide-y divide-line shadow-2xl"
                >
                  <div>
                    <div className="text-xs font-medium text-[var(--muted)] mb-2">Text size</div>
                    <div className="grid grid-cols-4 gap-1">
                      {FONT_SCALES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => dispatch({ type: 'SET_PREFERENCE', key: 'fontScale', value: s })}
                          aria-pressed={fontScale === s}
                          className={`min-h-[34px] rounded-lg border-0 text-xs font-medium ${
                            fontScale === s
                              ? 'bg-[var(--text-strong)] text-[var(--canvas)]'
                              : 'text-[var(--text)] hover:bg-hover'
                          }`}
                        >
                          {s}%
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 pt-3">
                    <div className="text-xs font-medium text-[var(--muted)] mb-2">Line width</div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {MEASURES.map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => dispatch({ type: 'SET_PREFERENCE', key: 'measure', value: m })}
                          aria-pressed={measure === m}
                          className={`min-h-[34px] rounded-lg border-0 text-xs font-medium ${
                            measure === m
                              ? 'bg-[var(--text-strong)] text-[var(--canvas)]'
                              : 'text-[var(--text)] hover:bg-hover'
                          }`}
                        >
                          {m === 60 ? 'Narrow (60)' : 'Wide (72)'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleToggleSave('top', lesson.title)}
              aria-pressed={isLessonSaved}
              className={`inline-flex ${TOOL_SECONDARY}`}
            >
              {isLessonSaved ? (
                <BookmarkCheck className="w-3.5 h-3.5 text-[var(--text-strong)]" aria-hidden="true" />
              ) : (
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{isLessonSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print lesson"
              title="Print lesson"
              className={`hidden sm:inline-flex ${TOOL_SECONDARY}`}
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="sr-only">Print</span>
            </button>

            <button
              type="button"
              onClick={handleToggleRead}
              aria-pressed={isRead}
              className={`inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border-0 text-xs font-semibold transition-all shrink-0 cursor-pointer active:scale-[0.98] ${
                isRead
                  ? 'bg-[var(--success-soft)] text-[var(--success)] hover:opacity-90'
                  : 'bg-[var(--text-strong)] text-[var(--canvas)] hover:opacity-90'
              }`}
            >
              {isRead ? (
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Circle className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{isRead ? 'Read' : 'Mark read'}</span>
            </button>
          </div>
        </div>

        {/* Thin notes-only reading progress bar docked on bottom edge */}
        <div
          role="progressbar"
          aria-label="Reading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={readProgress}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent pointer-events-none"
        >
          <div
            className="h-full bg-[var(--accent)] transition-[width] duration-150"
            style={{ width: `${readProgress}%` }}
          />
        </div>
      </div>

      {/* Fixed top-center toast for read/undo and section notices */}
      {(undoReadState || sectionMovedNotice) && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-[7.75rem] left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 max-w-[calc(100vw-2rem)] no-print pointer-events-none"
        >
          {undoReadState && (
            <div className="pointer-events-auto rounded-xl bg-panel border-none px-4 py-2.5 flex items-center gap-4 text-xs sm:text-sm text-[var(--text-strong)] shadow-[0_12px_32px_rgba(0,0,0,0.45)] whitespace-nowrap">
              <span>{undoReadState.previous ? 'Marked unread.' : 'Marked read.'}</span>
              <button
                type="button"
                onClick={handleUndoRead}
                className="font-semibold text-[var(--text-strong)] underline decoration-[var(--line-strong)] hover:decoration-[var(--text-strong)] underline-offset-4 cursor-pointer"
              >
                Undo
              </button>
            </div>
          )}

          {sectionMovedNotice && (
            <div className="pointer-events-auto rounded-xl bg-panel border-none px-4 py-2.5 flex items-center gap-3 text-xs text-[var(--text)] shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
              <span>Section moved. Showing the start of this lesson instead.</span>
              <button
                type="button"
                onClick={() => setSectionMovedNotice(false)}
                aria-label="Dismiss notice"
                className="text-[var(--muted)] hover:text-[var(--text-strong)] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}

      <main className={`max-w-[1160px] mx-auto px-4 sm:px-6 pt-6 sm:pt-8 ${showSpeechBar ? 'pb-72 sm:pb-48' : 'pb-28 lg:pb-16'}`}>
        {/* Notices */}

        {resumeBanner && (
          <div className="mb-6 border-b border-line pb-4 flex flex-wrap items-center justify-between gap-3 text-sm no-print">
            <span className="text-[var(--text)]">
              You previously stopped at <strong className="text-[var(--text-strong)]">{resumeBanner}</strong>.
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate({ search: '?resume=1' }, { replace: true })}
                className="text-xs font-medium text-[var(--accent)] hover:underline underline-offset-2"
              >
                Resume here
              </button>
              <button
                type="button"
                onClick={() => setResumeBanner(null)}
                aria-label="Dismiss resume prompt"
                className="text-[var(--muted)] hover:text-[var(--text-strong)]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_248px] gap-10 xl:gap-14 items-start">
          <div className="min-w-0">
            {/* Meta line */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--muted)] mb-3 font-mono tabular-nums">
              <span>
                Lesson {nav.index + 1} of {nav.total}
              </span>
              {lesson.readTimeMin > 0 && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  {lesson.readTimeMin} min read
                </span>
              )}
              {lesson.questionCount > 0 && (
                <a
                  href="#practice"
                  className="inline-flex items-center gap-1 hover:text-[var(--text-strong)]"
                >
                  <HelpCircle className="w-3 h-3" aria-hidden="true" />
                  {lesson.questionCount} questions
                </a>
              )}
            </div>

            {notesLoading && (
              <div className="space-y-4 py-4" role="status" aria-label="Loading lesson notes">
                <div className="h-9 w-3/4 rounded bg-[var(--panel)] animate-pulse" />
                <div className="h-4 w-full rounded bg-[var(--panel)] animate-pulse" />
                <div className="h-4 w-5/6 rounded bg-[var(--panel)] animate-pulse" />
                <div className="h-48 w-full rounded-xl bg-[var(--panel)] animate-pulse" />
              </div>
            )}

            {!notesLoading && notesError && (
              <div className="py-8 my-4">
                <p className="text-sm text-[var(--text)] mb-4">{notesError}</p>
                <button
                  type="button"
                  onClick={() => loadNotesAndQuiz(lesson)}
                  className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-lg bg-[var(--text-strong)] text-[var(--canvas)] text-sm font-medium"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  Retry notes
                </button>
              </div>
            )}

            {!notesLoading && !notesError && (
              <article ref={articleRef}>
                <MathMarkdown
                  content={markdown}
                  notesPath={lesson.notesPath}
                  className="learn-prose"
                  onFigureClick={FEATURE_FLAGS.figureZoom ? setZoomFigure : null}
                />
              </article>
            )}

            {/* Flashcards section right before Practice */}
            {FEATURE_FLAGS.flashcards && lessonDecks.length > 0 && !notesLoading && !notesError && (() => {
              const totalCards = lessonFlashcardStats?.totalCards || 20
              const mastered = lessonFlashcardStats?.mastered || 0
              const due = lessonFlashcardStats?.due || 0
              const pct = lessonFlashcardStats?.pct || 0
              const deckHref = `/flashcards/${encodeURIComponent(lesson.id)}${lessonDecks.length > 1 ? '?deck=all' : ''}`
              return (
                <div className="mt-14 pt-10 border-t border-line no-print">
                <section
                  aria-label="Lesson flashcards"
                  className="group rounded-2xl bg-panel border-none overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-[1fr_240px] gap-6 md:gap-8 p-6 sm:p-8 items-center">
                    <div className="min-w-0 space-y-6">
                      <div className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-strong)] tracking-tight leading-tight">
                          Lock in this lesson by flashcards
                        </h2>

                        <div className="flex flex-wrap items-baseline gap-x-7 gap-y-2 tabular-nums">
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-mono text-lg sm:text-xl font-bold text-[var(--text-strong)]">
                              {totalCards}
                            </span>
                            <span className="text-xs text-[var(--muted)]">cards</span>
                          </div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-mono text-lg sm:text-xl font-bold text-[var(--text-strong)]">
                              {mastered}
                            </span>
                            <span className="text-xs text-[var(--muted)]">mastered</span>
                          </div>
                          {due > 0 && (
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-mono text-lg sm:text-xl font-bold text-[var(--text-strong)]">
                                {due}
                              </span>
                              <span className="text-xs text-[var(--muted)]">due</span>
                            </div>
                          )}
                          {lessonDecks.length > 1 && (
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-mono text-lg sm:text-xl font-bold text-[var(--text-strong)]">
                                {lessonDecks.length}
                              </span>
                              <span className="text-xs text-[var(--muted)]">decks</span>
                            </div>
                          )}
                        </div>

                        {pct > 0 && (
                          <div className="h-1.5 max-w-xs rounded-full bg-inset overflow-hidden" aria-hidden="true">
                            <div
                              className="h-full rounded-full bg-[var(--text-strong)] transition-[width] duration-200 ease-out"
                              style={{ width: `${Math.min(100, pct)}%` }}
                            />
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                          to={deckHref}
                          className="inline-flex items-center justify-center px-7 min-h-[46px] rounded-xl bg-[var(--text-strong)] text-[var(--canvas)] border-0 text-sm font-bold hover:opacity-90 active:scale-[0.98] transition-all"
                        >
                          {lessonDecks.length > 1 ? 'Study all decks' : 'Open flashcards'}
                        </Link>
                        {lessonDecks.length > 1 && lessonDecks.map((d) => (
                          <Link
                            key={d.id}
                            to={`/flashcards/${encodeURIComponent(lesson.id)}?deck=${d.n}`}
                            className="inline-flex items-center px-4 min-h-[46px] rounded-xl bg-inset hover:bg-hover border-0 text-xs sm:text-sm font-semibold text-[var(--text-strong)] transition-colors"
                            title={d.t}
                          >
                            Deck {d.n}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <Link
                      to={deckHref}
                      aria-label={`Open ${totalCards} flashcards for ${lesson.title}`}
                      className="hidden md:flex relative h-[156px] w-full items-center justify-center select-none focus:outline-none"
                    >
                      <div className="absolute inset-x-4 top-3 bottom-3 rounded-xl bg-[var(--canvas)] rotate-[-7deg] transition-transform duration-200 ease-out group-hover:rotate-[-11deg] group-hover:-translate-x-2" />
                      <div className="absolute inset-x-3 top-2 bottom-2 rounded-xl bg-inset rotate-[4deg] transition-transform duration-200 ease-out group-hover:rotate-[7deg] group-hover:translate-x-1.5" />
                      <div className="relative w-full h-full rounded-xl bg-hover p-5 flex flex-col justify-between transition-transform duration-200 ease-out group-hover:-translate-y-1">
                        <div className="font-mono text-[11px] font-semibold text-[var(--muted)] tabular-nums">
                          01 / {String(totalCards).padStart(2, '0')}
                        </div>
                        <div className="text-sm font-semibold text-[var(--text-strong)] leading-snug line-clamp-3">
                          {lesson.title}
                        </div>
                      </div>
                    </Link>
                  </div>
                </section>
                </div>
              )
            })()}

            {/* Quiz slot (independent of notes load status) */}
            {Quiz && (
              <Quiz
                questions={quizState.questions}
                answers={quizAnswers}
                notesPath={lesson.notesPath}
                quizStatus={quizState.status}
                quizError={quizState.error}
                invalidCount={quizState.invalidCount}
                onAnswer={handleQuizAnswer}
                onReset={handleResetQuiz}
                onRetry={handleRetryQuiz}
                onFigureClick={FEATURE_FLAGS.figureZoom ? setZoomFigure : null}
                showReviewLink={FEATURE_FLAGS.review}
              />
            )}

            {/* NewtCBT promo after practice questions */}
            <aside
              aria-label="Practice more questions on NewtCBT"
              className="mt-10 rounded-2xl bg-panel border-none p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print"
            >
              <div className="min-w-0 space-y-1">
                <h2 className="text-base sm:text-lg font-semibold text-[var(--text-strong)] tracking-tight">
                  Want to practice more questions?
                </h2>
                <p className="text-sm text-[var(--muted)]">
                  Generate custom CBT tests from 300K+ questions.
                </p>
              </div>
              <a
                href="https://newtcbt.in/cbt?utm_source=openlearn&utm_medium=referral&utm_campaign=practicemore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 min-h-[44px] rounded-xl bg-[var(--text-strong)] text-[var(--canvas)] text-sm font-semibold border-0 hover:opacity-90 active:scale-[0.98] transition-all shrink-0"
              >
                Open NewtCBT
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </aside>

            {/* Bottom completion action closing the current lesson */}
            <div className="mt-8 flex items-center justify-end gap-3 no-print">
              <button
                type="button"
                onClick={handleToggleRead}
                aria-pressed={isRead}
                className={`inline-flex items-center justify-center px-6 min-h-[42px] rounded-xl border-0 text-sm font-bold transition-all shrink-0 cursor-pointer active:scale-[0.98] ${
                  isRead
                    ? 'bg-[var(--success-soft)] text-[var(--success)] hover:opacity-90'
                    : 'bg-[var(--text-strong)] text-[var(--canvas)] hover:opacity-90'
                }`}
              >
                {isRead ? 'Lesson done' : 'Mark lesson done'}
              </button>
            </div>

            {/* Chapter-scoped Prev / Next navigation */}
            <div className="mt-8 pt-6 border-t border-[var(--line)] grid grid-cols-1 sm:grid-cols-2 gap-3 no-print">
                {nav.prev ? (
                  <Link
                    to={`/learn/${encodeURIComponent(nav.prev.id)}`}
                    className="bg-panel hover:bg-hover border-0 rounded-xl px-5 py-4 transition-colors min-w-0"
                  >
                    <div className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)] mb-1">
                      <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      Previous in chapter
                    </div>
                    <div className="text-sm font-semibold text-[var(--text-strong)] truncate">
                      {nav.prev.title}
                    </div>
                  </Link>
                ) : (
                  <Link
                    to={chapterUrl}
                    className="bg-panel hover:bg-hover border-0 rounded-xl px-5 py-4 transition-colors min-w-0"
                  >
                    <div className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)] mb-1">
                      <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      Chapter overview
                    </div>
                    <div className="text-sm font-semibold text-[var(--text-strong)] truncate">
                      {lesson.chapter}
                    </div>
                  </Link>
                )}

                {nav.next ? (
                  <Link
                    to={`/learn/${encodeURIComponent(nav.next.id)}`}
                    className="bg-hover hover:opacity-90 border-0 rounded-xl px-5 py-4 transition-opacity text-left sm:text-right min-w-0"
                  >
                    <div className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)] mb-1">
                      Next in chapter
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </div>
                    <div className="text-sm font-semibold text-[var(--text-strong)] truncate">
                      {nav.next.title}
                    </div>
                  </Link>
                ) : (
                  <div className="bg-panel border-0 rounded-xl px-5 py-4 text-left sm:text-right min-w-0">
                    <div className="text-xs text-[var(--muted)] mb-1">
                      End of {lesson.chapter}
                    </div>
                    <div className="flex flex-wrap sm:justify-end gap-3 text-sm font-semibold">
                      <Link to={chapterUrl} className="text-[var(--text-strong)] hover:opacity-80 transition-opacity">
                        Chapter summary
                      </Link>
                      {nav.nextChapter?.firstLessonId && (
                        <Link
                          to={`/learn/${encodeURIComponent(nav.nextChapter.firstLessonId)}`}
                          className="text-[var(--text-strong)] hover:opacity-80 transition-opacity"
                        >
                          Next: {nav.nextChapter.chapter}
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
          </div>

          {/* Sticky Desktop Outline */}
          {headings.length > 0 && (
            <aside
              className="hidden lg:flex sticky top-[8.25rem] max-h-[calc(100dvh-9.5rem)] no-print"
              aria-label="Lesson outline"
            >
              <div className="flex w-full max-h-full flex-col overflow-hidden rounded-xl bg-panel">
                {FEATURE_FLAGS.momentum && (
                  <LessonPulseBar
                    chapterMastery={chapterMastery}
                    clearedTopics={clearedCheckpointCount}
                    totalTopics={checkpointHeadings.length}
                    className="shrink-0 border-b border-line p-4"
                  />
                )}
                <div className="shrink-0 px-4 pt-3.5 pb-3">
                  <div className="text-xs font-medium text-[var(--muted)] flex items-center justify-between">
                    <span>On this page</span>
                    <span className="font-mono tabular-nums">{readProgress}%</span>
                  </div>
                  <div className="mt-2 h-1 rounded-full bg-inset overflow-hidden" aria-hidden="true">
                    <div
                      className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-150"
                      style={{ width: `${readProgress}%` }}
                    />
                  </div>
                </div>
                <ul className="min-h-0 flex-1 overflow-y-auto px-2 pb-3 space-y-2">
                  {tocGroups.map((group) => {
                    const h = group.heading
                    const isParent = group.children.length > 0
                    const isSaved = hasOwn(savedAnchors, h.id)
                    const isActive = activeHeadingId === h.id
                    const isCleared = !isParent && hasOwn(clearedCheckpointMap, h.id)
                    const childDone = isParent
                      ? group.children.filter((c) => hasOwn(clearedCheckpointMap, c.id)).length
                      : 0
                    return (
                      <li key={h.id} className="pt-0.5 first:pt-0">
                        <div className="heading-with-action flex items-center justify-between gap-1 rounded-lg px-1.5 hover:bg-hover">
                          {FEATURE_FLAGS.momentum && momentum.state.enabled && !isParent && (
                            <button
                              type="button"
                              disabled={isCleared}
                              onClick={() => handleClearCheckpoint(h.id)}
                              aria-label={isCleared ? `${h.text} cleared` : `Clear ${h.text}`}
                              className={`shrink-0 p-1 rounded transition-colors ${
                                isCleared
                                  ? 'text-[var(--success)] cursor-default'
                                  : 'text-[var(--muted)] hover:text-[var(--text-strong)] cursor-pointer'
                              }`}
                            >
                              {isCleared ? (
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <Circle className="w-3 h-3" aria-hidden="true" />
                              )}
                            </button>
                          )}
                          <Link
                            to={`#${encodeURIComponent(h.id)}`}
                            aria-current={isActive ? 'location' : undefined}
                            className={`flex-1 min-w-0 wrap-break-word text-[13px] leading-snug py-2 transition-colors ${
                              isParent
                                ? 'font-semibold text-[var(--text-strong)] hover:text-[var(--accent)]'
                                : isActive
                                  ? 'text-[var(--accent)] font-semibold'
                                  : isCleared
                                    ? 'text-[var(--text)] hover:text-[var(--text-strong)]'
                                    : 'text-[var(--muted)] hover:text-[var(--text-strong)]'
                            } ${isActive && isParent ? 'text-[var(--accent)]' : ''}`}
                          >
                            {h.text}
                          </Link>
                          {FEATURE_FLAGS.momentum && momentum.state.enabled && isParent && (
                            <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--muted)] px-1">
                              {childDone}/{group.children.length}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => handleToggleSave(h.id, h.text)}
                            aria-pressed={isSaved}
                            aria-label={isSaved ? `Remove bookmark for ${h.text}` : `Bookmark ${h.text}`}
                            className={`heading-save-btn p-1 rounded text-[var(--muted)] hover:text-[var(--accent)] ${
                              isSaved ? 'text-[var(--accent)]' : ''
                            }`}
                          >
                            {isSaved ? (
                              <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </div>

                        {isParent && (
                          <ul className="ml-3 pl-2 border-l-2 border-line space-y-0.5 mb-1.5">
                            {group.children.map((child) => {
                              const childSaved = hasOwn(savedAnchors, child.id)
                              const childActive = activeHeadingId === child.id
                              const childCleared = hasOwn(clearedCheckpointMap, child.id)
                              return (
                                <li key={child.id} className="heading-with-action flex items-center justify-between gap-1 rounded-lg px-1.5 hover:bg-hover">
                                  {FEATURE_FLAGS.momentum && momentum.state.enabled && (
                                    <button
                                      type="button"
                                      disabled={childCleared}
                                      onClick={() => handleClearCheckpoint(child.id)}
                                      aria-label={childCleared ? `${child.text} cleared` : `Clear ${child.text}`}
                                      className={`shrink-0 p-1 rounded transition-colors ${
                                        childCleared
                                          ? 'text-[var(--success)] cursor-default'
                                          : 'text-[var(--muted)] hover:text-[var(--text-strong)] cursor-pointer'
                                      }`}
                                    >
                                      {childCleared ? (
                                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                      ) : (
                                        <Circle className="w-3 h-3" aria-hidden="true" />
                                      )}
                                    </button>
                                  )}
                                  <Link
                                    to={`#${encodeURIComponent(child.id)}`}
                                    aria-current={childActive ? 'location' : undefined}
                                    className={`flex-1 min-w-0 wrap-break-word text-[12.5px] leading-snug py-1.5 transition-colors ${
                                      childActive
                                        ? 'text-[var(--accent)] font-semibold'
                                        : childCleared
                                          ? 'text-[var(--text)] hover:text-[var(--text-strong)]'
                                          : 'text-[var(--muted)] hover:text-[var(--text-strong)]'
                                    }`}
                                  >
                                    {child.text}
                                  </Link>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleSave(child.id, child.text)}
                                    aria-pressed={childSaved}
                                    aria-label={childSaved ? `Remove bookmark for ${child.text}` : `Bookmark ${child.text}`}
                                    className={`heading-save-btn p-1 rounded text-[var(--muted)] hover:text-[var(--accent)] ${
                                      childSaved ? 'text-[var(--accent)]' : ''
                                    }`}
                                  >
                                    {childSaved ? (
                                      <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                                    ) : (
                                      <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                                    )}
                                  </button>
                                </li>
                              )
                            })}
                          </ul>
                        )}
                      </li>
                    )
                  })}
                  {FEATURE_FLAGS.flashcards && lessonDecks.length > 0 && (
                    <li className="py-2.5 px-1.5">
                      <Link
                        to={`/flashcards/${encodeURIComponent(lesson.id)}`}
                        className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--accent)] hover:opacity-85 transition-opacity"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                          Flashcards
                        </span>
                        <span className="font-mono tabular-nums">
                          {lessonFlashcardStats?.totalCards || 20}
                        </span>
                      </Link>
                    </li>
                  )}
                  {quizState.questions.length > 0 && (
                    <li className="py-2.5 px-1.5">
                      <a
                        href="#practice"
                        className="block text-xs font-medium text-[var(--text-strong)] hover:text-[var(--accent)] transition-colors"
                      >
                        Practice ({quizState.questions.length})
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </aside>
          )}
        </div>
      </main>

      {/* Mobile Contents Drawer */}
      {showMobileToc && (
        <div
          className="fixed inset-0 z-40 lg:hidden bg-black/60 flex items-end"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowMobileToc(false)
          }}
        >
          <nav
            aria-label="Lesson contents"
            className="w-full max-h-[75dvh] overflow-y-auto bg-panel rounded-t-2xl px-5 pt-3 pb-safe"
          >
            {FEATURE_FLAGS.momentum && (
              <LessonPulseBar
                chapterMastery={chapterMastery}
                clearedTopics={clearedCheckpointCount}
                totalTopics={checkpointHeadings.length}
                className="mb-3 border-b border-line pb-3"
              />
            )}
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-[var(--text-strong)]">Contents</span>
              <button
                type="button"
                onClick={() => setShowMobileToc(false)}
                aria-label="Close contents"
                className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-[var(--muted)]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <ul className="space-y-2.5">
              {tocGroups.map((group) => {
                const h = group.heading
                const isParent = group.children.length > 0
                const isCleared = !isParent && hasOwn(clearedCheckpointMap, h.id)
                const childDone = isParent
                  ? group.children.filter((c) => hasOwn(clearedCheckpointMap, c.id)).length
                  : 0
                return (
                  <li key={h.id} className="pt-0.5 first:pt-0">
                    <div className="flex items-center justify-between gap-2">
                      {FEATURE_FLAGS.momentum && momentum.state.enabled && !isParent && (
                        <button
                          type="button"
                          disabled={isCleared}
                          onClick={() => handleClearCheckpoint(h.id)}
                          aria-label={isCleared ? `${h.text} cleared` : `Clear ${h.text}`}
                          className={`p-2 min-h-[40px] min-w-[40px] flex items-center justify-center ${
                            isCleared ? 'text-[var(--success)]' : 'text-[var(--muted)]'
                          }`}
                        >
                          {isCleared ? (
                            <Check className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Circle className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </button>
                      )}
                      <Link
                        to={`#${encodeURIComponent(h.id)}`}
                        aria-current={activeHeadingId === h.id ? 'location' : undefined}
                        onClick={() => setShowMobileToc(false)}
                        className={`flex-1 py-2 text-sm hover:text-[var(--accent)] ${
                          isParent ? 'font-semibold text-[var(--text-strong)]' : 'text-[var(--text)]'
                        }`}
                      >
                        {h.text}
                      </Link>
                      {FEATURE_FLAGS.momentum && momentum.state.enabled && isParent && (
                        <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--muted)] px-1">
                          {childDone}/{group.children.length}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleToggleSave(h.id, h.text)}
                        aria-pressed={hasOwn(savedAnchors, h.id)}
                        aria-label={`Bookmark ${h.text}`}
                        className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-[var(--muted)]"
                      >
                        {hasOwn(savedAnchors, h.id) ? (
                          <BookmarkCheck className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                        ) : (
                          <Bookmark className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    {isParent && (
                      <ul className="ml-3 pl-2.5 border-l-2 border-line space-y-0.5 mb-2">
                        {group.children.map((child) => {
                          const childCleared = hasOwn(clearedCheckpointMap, child.id)
                          return (
                            <li key={child.id} className="flex items-center justify-between gap-2">
                              {FEATURE_FLAGS.momentum && momentum.state.enabled && (
                                <button
                                  type="button"
                                  disabled={childCleared}
                                  onClick={() => handleClearCheckpoint(child.id)}
                                  aria-label={childCleared ? `${child.text} cleared` : `Clear ${child.text}`}
                                  className={`p-2 min-h-[40px] min-w-[40px] flex items-center justify-center ${
                                    childCleared ? 'text-[var(--success)]' : 'text-[var(--muted)]'
                                  }`}
                                >
                                  {childCleared ? (
                                    <Check className="w-4 h-4" aria-hidden="true" />
                                  ) : (
                                    <Circle className="w-3.5 h-3.5" aria-hidden="true" />
                                  )}
                                </button>
                              )}
                              <Link
                                to={`#${encodeURIComponent(child.id)}`}
                                aria-current={activeHeadingId === child.id ? 'location' : undefined}
                                onClick={() => setShowMobileToc(false)}
                                className="flex-1 py-1.5 text-xs text-[var(--muted)] hover:text-[var(--accent)]"
                              >
                                {child.text}
                              </Link>
                              <button
                                type="button"
                                onClick={() => handleToggleSave(child.id, child.text)}
                                aria-pressed={hasOwn(savedAnchors, child.id)}
                                aria-label={`Bookmark ${child.text}`}
                                className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-[var(--muted)]"
                              >
                                {hasOwn(savedAnchors, child.id) ? (
                                  <BookmarkCheck className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                                ) : (
                                  <Bookmark className="w-4 h-4" aria-hidden="true" />
                                )}
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </li>
                )
              })}
              {quizState.questions.length > 0 && (
                <li className="pt-2">
                  <a
                    href="#practice"
                    onClick={() => setShowMobileToc(false)}
                    className="block py-2 text-sm font-medium text-[var(--accent)]"
                  >
                    Practice ({quizState.questions.length})
                  </a>
                </li>
              )}
            </ul>
          </nav>
        </div>
      )}

      {/* Optional inline speech player slot */}
      {Player && showSpeechBar && !speechEnabled && (
        <Player
          lesson={lesson}
          articleRef={articleRef}
          headings={headings}
          onNextLesson={nav.next ? () => navigate(`/learn/${encodeURIComponent(nav.next.id)}`) : null}
          onClose={() => setShowSpeechBar(false)}
        />
      )}

      {/* Mobile Lesson Bottom Bar (only one sticky bottom surface at a time) */}
      {!showSpeechBar && !speechEnabled && (
        <nav
          aria-label="Lesson actions"
          className="lg:hidden fixed bottom-0 left-0 right-0 z-20 bg-panel border-t border-line px-2 pt-1 pb-safe flex items-center justify-around no-print"
        >
          <Link
            to="/"
            className="flex flex-col items-center justify-center gap-0.5 min-h-[48px] min-w-[56px] text-[11px] text-[var(--muted)] hover:text-[var(--text-strong)]"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <button
            type="button"
            onClick={() => setShowMobileToc(true)}
            className="flex flex-col items-center justify-center gap-0.5 min-h-[48px] min-w-[56px] text-[11px] text-[var(--muted)] hover:text-[var(--text-strong)]"
          >
            <List className="w-4 h-4" aria-hidden="true" />
            <span>Contents</span>
          </button>
          {FEATURE_FLAGS.speech && Player && (
            <button
              type="button"
              onClick={handleOpenSpeech}
              className="flex flex-col items-center justify-center gap-0.5 min-h-[48px] min-w-[56px] text-[11px] text-[var(--muted)] hover:text-[var(--text-strong)]"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>Listen</span>
            </button>
          )}
          <a
            href="#practice"
            className="flex flex-col items-center justify-center gap-0.5 min-h-[48px] min-w-[56px] text-[11px] text-[var(--muted)] hover:text-[var(--text-strong)]"
          >
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            <span>Practice</span>
          </a>
        </nav>
      )}

      {FEATURE_FLAGS.figureZoom && zoomFigure && (
        <FigureZoomDialog figure={zoomFigure} onClose={() => setZoomFigure(null)} />
      )}
    </>
  )
}
