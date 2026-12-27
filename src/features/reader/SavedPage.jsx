import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, Trash2, Edit3, Check, X, RotateCcw, Copy } from 'lucide-react'
import { useCatalog } from '@/features/content/contentContext.jsx'
import { useStudy } from '@/features/store/studyContext.jsx'
import { getSaved } from '@/features/store/selectors.js'
import { MAX_NOTE_LENGTH } from '@/features/store/schema.js'
import { formatReadableDay, getLocalDay } from '@/features/shared/calendar.js'

export default function SavedPage() {
  const { catalog } = useCatalog()
  const { snapshot, dispatch } = useStudy()
  const [filterText, setFilterText] = useState('')
  const [editingKey, setEditingKey] = useState(null)
  const [draftNote, setDraftNote] = useState('')
  const [undoItem, setUndoItem] = useState(null)
  const [copiedKey, setCopiedKey] = useState(null)

  const items = useMemo(() => getSaved(snapshot, catalog), [snapshot, catalog])

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.lessonTitle.toLowerCase().includes(q) ||
        item.chapter.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q)
    )
  }, [items, filterText])

  const grouped = useMemo(() => {
    const map = new Map()
    for (const item of filtered) {
      if (!map.has(item.subject)) map.set(item.subject, [])
      map.get(item.subject).push(item)
    }
    return Array.from(map.entries())
  }, [filtered])

  const startEdit = (item) => {
    setEditingKey(item.key)
    setDraftNote(item.note || '')
  }

  const saveEdit = (item) => {
    dispatch({
      type: 'EDIT_NOTE',
      lessonId: item.lessonId,
      anchor: item.anchor,
      note: draftNote,
    })
    setEditingKey(null)
  }

  const removeItem = (item) => {
    setUndoItem(item)
    dispatch({
      type: 'TOGGLE_SAVE',
      lessonId: item.lessonId,
      anchor: item.anchor,
      forceValue: false,
    })
  }

  const undoRemove = () => {
    if (!undoItem) return
    dispatch({
      type: 'RESTORE_SAVE',
      lessonId: undoItem.lessonId,
      anchor: undoItem.anchor,
      entry: {
        label: undoItem.label,
        savedAt: undoItem.savedAt,
        note: undoItem.note,
      },
    })
    setUndoItem(null)
  }

  const copyNote = async (item) => {
    try {
      await navigator.clipboard.writeText(item.note || item.label)
      setCopiedKey(item.key)
      setTimeout(() => setCopiedKey(null), 2000)
    } catch {
      // ignore clipboard errors
    }
  }

  const todayKey = getLocalDay()

  return (
    <main className="max-w-[920px] mx-auto px-4 sm:px-6 py-8 sm:py-10 pb-24 md:pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[var(--text-strong)] tracking-tight">
            Saved
          </h1>
          <p className="text-sm text-[var(--muted)] mt-1">
            Bookmarked lessons and sections with your personal notes. Saved on this device.
          </p>
        </div>
        <span className="text-xs text-[var(--muted)] tabular-nums">
          {items.length} {items.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      {undoItem && (
        <div className="mb-5 rounded-lg border border-[var(--line)] bg-[var(--panel)] px-4 py-3 flex items-center justify-between gap-3 text-sm">
          <span className="text-[var(--text)]">Removed “{undoItem.label}”.</span>
          <button
            type="button"
            onClick={undoRemove}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Undo
          </button>
        </div>
      )}

      {items.length > 0 && (
        <div className="mb-6">
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter saved items or notes…"
            aria-label="Filter saved items"
            className="w-full max-w-md h-11 px-3.5 rounded-lg border border-[var(--line)] bg-[var(--panel)] text-sm text-[var(--text-strong)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)]"
          />
        </div>
      )}

      {items.length === 0 ? (
        <div className="bg-[var(--panel)] border border-[var(--line)] rounded-xl p-10 text-center">
          <Bookmark className="w-6 h-6 text-[var(--muted)] mx-auto mb-3" aria-hidden="true" />
          <p className="text-sm text-[var(--text-strong)] font-medium mb-1">Nothing saved yet</p>
          <p className="text-sm text-[var(--muted)] mb-5">
            Bookmark a lesson or any section heading while reading to find it quickly here.
          </p>
          <Link
            to="/library"
            className="inline-flex items-center px-4 min-h-[44px] rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-sm font-medium"
          >
            Browse Library
          </Link>
        </div>
      ) : grouped.length === 0 ? (
        <div className="bg-[var(--panel)] border border-[var(--line)] rounded-xl p-8 text-center text-sm text-[var(--muted)]">
          No saved items match “{filterText}”.
        </div>
      ) : (
        <div className="space-y-8">
          {grouped.map(([subject, groupItems]) => (
            <section key={subject}>
              <h2 className="text-sm font-semibold text-[var(--muted)] mb-3">
                {subject}
              </h2>
              <div className="bg-[var(--panel)] border border-[var(--line)] rounded-xl divide-y divide-[var(--line)]">
                {groupItems.map((item) => {
                  const isEditing = editingKey === item.key
                  const targetUrl = item.missing
                    ? null
                    : item.anchor === 'top'
                      ? `/learn/${encodeURIComponent(item.lessonId)}`
                      : `/learn/${encodeURIComponent(item.lessonId)}#${encodeURIComponent(item.anchor)}`
                  const savedDay = item.savedAt ? getLocalDay(new Date(item.savedAt)) : ''
                  const dateLabel = savedDay ? formatReadableDay(savedDay, todayKey) : ''

                  return (
                    <article key={item.key} className="p-4 sm:p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="text-xs text-[var(--muted)] mb-0.5">
                            {item.chapter}
                            {dateLabel ? ` — Saved ${dateLabel}` : ''}
                          </div>
                          {targetUrl ? (
                            <Link
                              to={targetUrl}
                              className="text-[15px] font-medium text-[var(--text-strong)] hover:text-[var(--accent)] transition-colors"
                            >
                              {item.anchor === 'top' ? item.lessonTitle : item.label}
                            </Link>
                          ) : (
                            <div className="text-[15px] font-medium text-[var(--text)]">
                              {item.label}{' '}
                              <span className="text-xs text-[var(--warning)] font-normal">
                                (Lesson removed)
                              </span>
                            </div>
                          )}
                          {item.anchor !== 'top' && !item.missing && (
                            <div className="text-xs text-[var(--muted)] mt-0.5">
                              {item.lessonTitle}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {item.missing && (
                            <button
                              type="button"
                              onClick={() => copyNote(item)}
                              aria-label="Copy note"
                              className="inline-flex items-center gap-1 px-2.5 min-h-[38px] rounded-lg text-xs text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-[var(--hover)]"
                            >
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              {copiedKey === item.key ? 'Copied' : 'Copy'}
                            </button>
                          )}
                          {!isEditing && (
                            <button
                              type="button"
                              onClick={() => startEdit(item)}
                              aria-label={`Edit note for ${item.label}`}
                              className="inline-flex items-center gap-1 px-2.5 min-h-[38px] rounded-lg text-xs text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-[var(--hover)]"
                            >
                              <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{item.note ? 'Edit note' : 'Add note'}</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => removeItem(item)}
                            aria-label={`Remove ${item.label}`}
                            className="p-2 min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-[var(--muted)] hover:text-[var(--error)] hover:bg-[var(--hover)]"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {!isEditing && item.note && (
                        <p className="mt-2.5 text-sm text-[var(--text)] bg-[var(--inset)] border border-[var(--line)] rounded-lg px-3.5 py-2.5 whitespace-pre-wrap break-words">
                          {item.note}
                        </p>
                      )}

                      {isEditing && (
                        <div className="mt-3 space-y-2">
                          <textarea
                            value={draftNote}
                            onChange={(e) => setDraftNote(e.target.value.slice(0, MAX_NOTE_LENGTH))}
                            rows={3}
                            maxLength={MAX_NOTE_LENGTH}
                            placeholder="Write a personal note (plain text, up to 500 characters)…"
                            className="w-full rounded-lg border border-[var(--line-strong)] bg-[var(--inset)] px-3 py-2 text-sm text-[var(--text-strong)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)]"
                          />
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs text-[var(--muted)] tabular-nums">
                              {draftNote.length} / {MAX_NOTE_LENGTH}
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingKey(null)}
                                className="inline-flex items-center gap-1 px-3 min-h-[36px] rounded-lg border border-[var(--line)] text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)]"
                              >
                                <X className="w-3.5 h-3.5" aria-hidden="true" />
                                Cancel
                              </button>
                              <button
                                type="button"
                                onClick={() => saveEdit(item)}
                                className="inline-flex items-center gap-1 px-3 min-h-[36px] rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-xs font-medium"
                              >
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                Save note
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </article>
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
