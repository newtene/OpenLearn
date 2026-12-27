import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, Clock, ArrowRight, BookOpen } from 'lucide-react'
import { useCatalog } from '@/features/content/contentContext.jsx'
import { useStudy } from '@/features/store/studyContext.jsx'
import {
  buildSearchIndex,
  searchCatalog,
  splitHighlightSegments,
} from '@/features/search/searchIndex.js'

function HighlightText({ text, tokens }) {
  const segments = useMemo(() => splitHighlightSegments(text, tokens), [text, tokens])
  return (
    <>
      {segments.map((seg, i) =>
        seg.match ? (
          <mark
            key={i}
            className="bg-[var(--accent-soft)] text-[var(--text-strong)] rounded px-0.5 font-medium"
          >
            {seg.text}
          </mark>
        ) : (
          <React.Fragment key={i}>{seg.text}</React.Fragment>
        )
      )}
    </>
  )
}

export default function SearchDialog({ open, onClose }) {
  const navigate = useNavigate()
  const { lessons, byId, subjects } = useCatalog()
  const { snapshot } = useStudy()

  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const dialogRef = useRef(null)
  const returnFocusRef = useRef(null)
  const listboxId = useId()

  const index = useMemo(() => buildSearchIndex(lessons), [lessons])

  const results = useMemo(() => {
    if (!query.trim()) return { hits: [], total: 0, suggestion: null, queryTokens: [] }
    return searchCatalog(index, query, { limit: 8 })
  }, [index, query])

  const recentLessons = useMemo(() => {
    const entries = Object.entries(snapshot?.positions || {})
      .map(([lessonId, pos]) => ({ lesson: byId[lessonId], visitedAt: pos?.visitedAt || '' }))
      .filter((x) => Boolean(x.lesson))
      .sort((a, b) => String(b.visitedAt).localeCompare(String(a.visitedAt)))
      .slice(0, 5)
    return entries.map((x) => x.lesson)
  }, [snapshot?.positions, byId])

  const optionItems = useMemo(() => {
    if (query.trim()) {
      const list = results.hits.map((h) => ({
        id: `hit-${h.lesson.id}`,
        kind: 'lesson',
        lesson: h.lesson,
        to: `/learn/${encodeURIComponent(h.lesson.id)}`,
      }))
      if (results.total > 8) {
        list.push({
          id: 'view-all-results',
          kind: 'view-all',
          to: `/library?q=${encodeURIComponent(results.suggestion || query.trim())}`,
        })
      }
      return list
    }
    const list = recentLessons.map((lesson) => ({
      id: `recent-${lesson.id}`,
      kind: 'recent',
      lesson,
      to: `/learn/${encodeURIComponent(lesson.id)}`,
    }))
    for (const subject of subjects) {
      list.push({
        id: `subject-${subject}`,
        kind: 'subject',
        subject,
        to: `/library?subject=${encodeURIComponent(subject)}`,
      })
    }
    return list
  }, [query, results, recentLessons, subjects])

  useEffect(() => {
    if (open) {
      returnFocusRef.current = document.activeElement
      setQuery('')
      setActiveIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    } else if (returnFocusRef.current && typeof returnFocusRef.current.focus === 'function') {
      const el = returnFocusRef.current
      returnFocusRef.current = null
      requestAnimationFrame(() => el.focus())
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  // Trap focus inside dialog & close on Escape
  useEffect(() => {
    if (!open) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  const goTo = (to) => {
    onClose()
    navigate(to)
  }

  const handleInputKeyDown = (event) => {
    if (event.nativeEvent?.isComposing) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (optionItems.length > 0) {
        setActiveIndex((prev) => (prev + 1) % optionItems.length)
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (optionItems.length > 0) {
        setActiveIndex((prev) => (prev - 1 + optionItems.length) % optionItems.length)
      }
    } else if (event.key === 'Enter') {
      if (optionItems[activeIndex]) {
        event.preventDefault()
        goTo(optionItems[activeIndex].to)
      } else if (query.trim()) {
        event.preventDefault()
        goTo(`/library?q=${encodeURIComponent(query.trim())}`)
      }
    }
  }

  const activeDescendant = optionItems[activeIndex]?.id

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch sm:items-start justify-center sm:pt-[10vh] sm:px-4 bg-black/60"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search lessons"
        className="w-full h-full sm:h-auto sm:max-h-[80vh] sm:max-w-xl bg-[var(--panel)] sm:rounded-xl border border-[var(--line-strong)] flex flex-col overflow-hidden"
      >
        {/* Search input header */}
        <div className="flex items-center gap-2.5 px-4 border-b border-[var(--line)] min-h-[56px]">
          <Search className="w-4 h-4 text-[var(--muted)] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listboxId}
            aria-activedescendant={activeDescendant}
            aria-autocomplete="list"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Search chapters, topics, or formulas…"
            className="flex-1 bg-transparent text-[var(--text-strong)] placeholder:text-[var(--muted)] text-sm sm:text-[15px] py-3 focus:outline-none min-w-0"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                inputRef.current?.focus()
              }}
              aria-label="Clear search"
              className="p-2 text-[var(--muted)] hover:text-[var(--text-strong)] rounded-lg min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)] rounded-md border border-[var(--line)] min-h-[36px]"
          >
            Esc
          </button>
        </div>

        {/* Results listbox */}
        <div
          id={listboxId}
          role="listbox"
          aria-label="Search results"
          className="flex-1 overflow-y-auto p-2"
        >
          {query.trim() && results.suggestion && (
            <div className="px-3 py-2 text-xs text-[var(--muted)]">
              No exact matches for “{query.trim()}”. Showing results for{' '}
              <button
                type="button"
                onClick={() => setQuery(results.suggestion)}
                className="text-[var(--accent)] font-medium underline underline-offset-2"
              >
                {results.suggestion}
              </button>
              .
            </div>
          )}

          {query.trim() && results.hits.length === 0 && (
            <div className="px-4 py-10 text-center text-sm text-[var(--muted)]">
              No lessons found for “{query.trim()}”. Try another keyword or browse the Library.
            </div>
          )}

          {!query.trim() && recentLessons.length > 0 && (
            <div className="px-3 pt-2 pb-1 text-xs font-medium text-[var(--muted)]">
              Recent lessons
            </div>
          )}

          {optionItems.map((item, idx) => {
            const isSelected = idx === activeIndex

            if (item.kind === 'lesson' || item.kind === 'recent') {
              const l = item.lesson
              return (
                <div
                  key={item.id}
                  id={item.id}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => goTo(item.to)}
                  className={`flex items-start justify-between gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[var(--hover)] text-[var(--text-strong)]'
                      : 'text-[var(--text)] hover:bg-[var(--hover)]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-[var(--text-strong)] truncate">
                      {item.kind === 'lesson' ? (
                        <HighlightText text={l.title} tokens={results.queryTokens} />
                      ) : (
                        l.title
                      )}
                    </div>
                    <div className="text-xs text-[var(--muted)] truncate mt-0.5">
                      {l.subject} /{' '}
                      {item.kind === 'lesson' ? (
                        <HighlightText text={l.chapter} tokens={results.queryTokens} />
                      ) : (
                        l.chapter
                      )}
                    </div>
                  </div>
                  {l.readTimeMin > 0 && (
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--muted)] shrink-0 mt-0.5 tabular-nums">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {l.readTimeMin}m
                    </span>
                  )}
                </div>
              )
            }

            if (item.kind === 'subject') {
              return (
                <React.Fragment key={item.id}>
                  {item.subject === subjects[0] && (
                    <div className="px-3 pt-3 pb-1 text-xs font-medium text-[var(--muted)]">
                      Browse subjects
                    </div>
                  )}
                  <div
                    id={item.id}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => goTo(item.to)}
                    className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors min-h-[44px] ${
                      isSelected
                        ? 'bg-[var(--hover)] text-[var(--text-strong)]'
                        : 'text-[var(--text)] hover:bg-[var(--hover)]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-medium">
                      <BookOpen className="w-4 h-4 text-[var(--muted)]" aria-hidden="true" />
                      {item.subject}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[var(--muted)]" aria-hidden="true" />
                  </div>
                </React.Fragment>
              )
            }

            return (
              <div
                key={item.id}
                id={item.id}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => goTo(item.to)}
                className={`mt-1 flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg cursor-pointer border-t border-[var(--line)] min-h-[44px] text-sm font-medium text-[var(--accent)] ${
                  isSelected ? 'bg-[var(--hover)]' : 'hover:bg-[var(--hover)]'
                }`}
              >
                <span>View all {results.total} results in Library</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
