import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ChevronDown, Check, Loader2, Download, Cloud } from 'lucide-react'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'

const SOURCE_ORDER = [
  { id: 'auto', label: 'Auto', isLocal: true },
  { id: 'system', label: 'System', isLocal: true },
  { id: 'piper', label: 'Piper', isLocal: true },
  { id: 'kitten', label: 'Kitten', isLocal: true },
  { id: 'kokoro', label: 'Kokoro', isLocal: true },
  { id: 'gemini', label: 'Gemini API', isLocal: false },
]

function isSourceVisible(id) {
  if (id === 'auto' || id === 'system') return true
  if (id === 'kokoro') return FEATURE_FLAGS.speechKokoro !== false
  if (id === 'piper') return FEATURE_FLAGS.speechPiper === true
  if (id === 'kitten') return FEATURE_FLAGS.speechKitten === true
  if (id === 'gemini') return FEATURE_FLAGS.speechGemini !== false
  return false
}

function getSourceStatusLabel(opt, { activeSource, pendingSource, probe }) {
  if (pendingSource === opt.id) return 'Loading…'
  if (opt.id === 'auto') {
    return activeSource ? `Using ${activeSource}` : 'Recommended'
  }
  if (activeSource === opt.id) return 'Active'
  if (!probe) return ''
  if (probe.disabled) return 'Disabled'
  if (probe.supported === false) return 'Unavailable'
  if (opt.id === 'system') {
    return probe.voiceCount > 0 ? `${probe.voiceCount} voices` : 'No voices'
  }
  if (opt.id === 'gemini') {
    return probe.installed ? 'Key saved' : 'Needs key'
  }
  if (probe.installed) return 'Ready'
  return probe.approxMb ? `Download · ~${probe.approxMb} MB` : 'Download'
}

export default function SourcePicker({
  preferredSource = 'auto',
  activeSource = null,
  pendingSource = null,
  probes = {},
  onSelect,
  defaultChecked = false,
  showDefaultToggle = true,
  className = '',
  buttonLabel = null,
  alignEnd = false,
}) {
  const [open, setOpen] = useState(false)
  const [makeDefault, setMakeDefault] = useState(defaultChecked)
  const buttonRef = useRef(null)
  const panelRef = useRef(null)
  const optionRefs = useRef([])
  const titleId = useId()

  const showGemini = Boolean(probes.gemini?.installed) || activeSource === 'gemini' || preferredSource === 'gemini'
  const options = useMemo(
    () => SOURCE_ORDER.filter((opt) => isSourceVisible(opt.id) && (opt.id !== 'gemini' || showGemini)),
    [showGemini]
  )

  const currentId = pendingSource || activeSource || preferredSource || 'auto'
  const currentOpt = SOURCE_ORDER.find((o) => o.id === currentId) || SOURCE_ORDER[0]
  const triggerText = buttonLabel || currentOpt.label

  useEffect(() => {
    if (!open) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const handleOutside = (e) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', handleKey)
    document.addEventListener('mousedown', handleOutside)
    // Move focus to active radio item
    const focusIdx = Math.max(0, options.findIndex((o) => o.id === currentId))
    const frame = requestAnimationFrame(() => optionRefs.current[focusIdx]?.focus())
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('keydown', handleKey)
      document.removeEventListener('mousedown', handleOutside)
    }
  }, [open, options, currentId])

  const handleRadioKeyDown = (e, idx) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return
    e.preventDefault()
    let nextIdx = idx
    if (e.key === 'ArrowDown') nextIdx = (idx + 1) % options.length
    else if (e.key === 'ArrowUp') nextIdx = (idx - 1 + options.length) % options.length
    else if (e.key === 'Home') nextIdx = 0
    else if (e.key === 'End') nextIdx = options.length - 1
    optionRefs.current[nextIdx]?.focus()
  }

  const handleChoose = (sourceId) => {
    setOpen(false)
    buttonRef.current?.focus()
    onSelect?.(sourceId, { makeDefault })
  }

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Listening source"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-line bg-transparent hover:bg-[var(--hover)] text-xs font-medium text-[var(--text-strong)] transition-colors"
      >
        {pendingSource && <Loader2 className="w-3 h-3 animate-spin text-[var(--accent)]" aria-hidden="true" />}
        <span>{triggerText}</span>
        <ChevronDown className="w-3.5 h-3.5 text-[var(--muted)]" aria-hidden="true" />
      </button>

      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-labelledby={titleId}
          className={`fixed bottom-0 left-0 right-0 z-50 max-h-[75dvh] overflow-y-auto rounded-xl bg-panel p-3 pb-safe space-y-2 sm:absolute sm:bottom-full sm:mb-2 sm:w-[300px] ${alignEnd ? 'sm:left-auto' : 'sm:right-auto'}`}
        >
          <div className="flex items-center justify-between px-1">
            <span id={titleId} className="text-xs font-semibold text-[var(--text-strong)]">
              Listening source
            </span>
            {pendingSource && (
              <span className="text-[11px] text-[var(--accent)]" aria-live="polite">
                Switching to {pendingSource}…
              </span>
            )}
          </div>

          <div role="radiogroup" aria-label="Choose listening source" className="divide-y divide-line">
            {options.map((opt, idx) => {
              const probe = probes[opt.id]
              const isSelected = opt.id === (activeSource || preferredSource)
              const isPending = pendingSource === opt.id
              const statusText = getSourceStatusLabel(opt, {
                activeSource,
                pendingSource,
                probe,
              })
              const disabled = probe?.disabled || (probe?.supported === false && opt.id !== 'auto')

              return (
                <button
                  key={opt.id}
                  ref={(el) => {
                    optionRefs.current[idx] = el
                  }}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={disabled}
                  onKeyDown={(e) => handleRadioKeyDown(e, idx)}
                  onClick={() => handleChoose(opt.id)}
                  className="w-full min-h-[44px] px-2 py-2 text-left flex items-center justify-between gap-2 transition-colors hover:bg-hover disabled:opacity-50"
                >
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-strong)]">
                      {!opt.isLocal && <Cloud className="w-3 h-3 text-[var(--muted)]" aria-hidden="true" />}
                      <span>{opt.label}</span>
                    </span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[var(--muted)] shrink-0">
                    {isPending && <Loader2 className="w-3 h-3 animate-spin text-[var(--accent)]" aria-hidden="true" />}
                    {!isPending && !isSelected && opt.isLocal && probe && !probe.installed && probe.supported !== false && opt.id !== 'auto' && opt.id !== 'system' && (
                      <Download className="w-3 h-3" aria-hidden="true" />
                    )}
                    <span>{statusText}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />}
                  </span>
                </button>
              )
            })}
          </div>

          {showDefaultToggle && (
            <label className="flex items-center gap-2 px-2 pt-2 border-t border-line min-h-[38px] text-xs text-[var(--text)] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={makeDefault}
                onChange={(e) => setMakeDefault(e.target.checked)}
                className="w-4 h-4 accent-[var(--accent)]"
              />
              <span>Make this my default</span>
            </label>
          )}
        </div>
      )}
    </div>
  )
}
