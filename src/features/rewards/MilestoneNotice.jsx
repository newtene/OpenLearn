import React from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'

export default function MilestoneNotice({ items, onDismiss, Mascot = null, showMascot = true }) {
  if (!Array.isArray(items) || items.length === 0) return null

  const label =
    items.length === 1
      ? `Journal entry earned: ${items[0].chapterName ? `${items[0].label} (${items[0].chapterName})` : items[0].label}`
      : `${items.length} journal entries earned: ${items.map((i) => i.label).join(', ')}`

  return (
    <div
      role="status"
      aria-live="polite"
      className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-3 no-print"
    >
      <div className="rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {Mascot && showMascot && <Mascot pose="milestone" size={36} className="shrink-0" />}
          <span className="text-sm text-[var(--text-strong)] truncate">{label}</span>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/progress#journal"
            onClick={onDismiss}
            className="text-xs font-medium text-[var(--accent)] underline underline-offset-2"
          >
            View journal
          </Link>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notice"
            className="p-1 text-[var(--muted)] hover:text-[var(--text-strong)]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
