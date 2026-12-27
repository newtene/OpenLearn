import React from 'react'
import DiagramThemeControls from '@/features/reader/DiagramThemeControls.jsx'

export default function FigurePreview({ alt, children, onOpen, className = '' }) {
  return (
    <span className={`figure-preview relative block mx-auto max-w-full ${className}`}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={alt ? `Inspect diagram: ${alt}` : 'Inspect diagram'}
        className="block w-full border-0 bg-transparent p-0 cursor-zoom-in rounded-[10px] focus-visible:outline-2 focus-visible:outline-[var(--focus)]"
      >
        {children}
      </button>
      <span className="diagram-toolbar figure-preview-toolbar no-print">
        <DiagramThemeControls compact />
      </span>
    </span>
  )
}
