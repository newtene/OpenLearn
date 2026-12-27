import React, { useLayoutEffect, useRef, useState } from 'react'
import { X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react'
import DiagramThemeControls from '@/features/reader/DiagramThemeControls.jsx'

function stepZoom(scale, step) {
  return Math.min(3, Math.max(0.5, scale + step * 0.25))
}

export default function FigureZoomDialog({ figure, onClose }) {
  const [scale, setScale] = useState(1)
  const [dimensions, setDimensions] = useState(null)
  const dialogRef = useRef(null)
  const viewportRef = useRef(null)
  const closeRef = useRef(null)
  const pointer = useRef(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const viewport = viewportRef.current
    const trigger = document.activeElement
    const previousOverflow = document.body.style.overflow

    const onWheel = (event) => {
      if (!event.deltaY || event.ctrlKey) return
      event.preventDefault()
      setScale((value) => stepZoom(value, -Math.sign(event.deltaY)))
    }

    dialog.showModal()
    closeRef.current.focus()
    document.body.style.overflow = 'hidden'
    viewport.addEventListener('wheel', onWheel, { passive: false })

    return () => {
      viewport.removeEventListener('wheel', onWheel)
      dialog.close()
      document.body.style.overflow = previousOverflow
      if (trigger?.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [])

  const startPointer = (event) => {
    if (!event.isPrimary || event.button !== 0) return
    const viewport = event.currentTarget
    const canPan = event.pointerType === 'mouse' && (
      viewport.scrollWidth > viewport.clientWidth || viewport.scrollHeight > viewport.clientHeight
    )
    pointer.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      scrollLeft: viewport.scrollLeft,
      scrollTop: viewport.scrollTop,
      onBackdrop: event.target === viewport,
      dragged: false,
      canPan,
    }
    if (canPan) viewport.setPointerCapture(event.pointerId)
  }

  const movePointer = (event) => {
    const start = pointer.current
    if (start?.id !== event.pointerId || !(event.buttons & 1)) return

    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (!start.dragged && Math.hypot(dx, dy) < 5) return
    start.dragged = true

    if (start.canPan) {
      event.currentTarget.scrollLeft = start.scrollLeft - dx
      event.currentTarget.scrollTop = start.scrollTop - dy
    }
  }

  const closeOnViewportClick = (event) => {
    const start = pointer.current
    pointer.current = null
    if (start?.onBackdrop && !start.dragged && event.target === event.currentTarget) {
      onClose()
    }
  }

  const width = figure.width || dimensions?.width
  const height = figure.height || dimensions?.height
  const paddedViewportWidth = '100cqw - 2rem'
  const paddedViewportHeight = '100cqh - 2rem'
  const zoomedWidth = width && height
    ? `calc(min(${width}px, ${paddedViewportWidth}, (${paddedViewportHeight}) * ${width / height}) * ${scale})`
    : undefined

  return (
    <dialog
      ref={dialogRef}
      className="figure-viewer no-print"
      aria-label={figure.alt || 'Diagram viewer'}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <div
        className="flex size-full flex-col p-3 pb-safe sm:p-6"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <div className="relative flex-1 min-h-0 [container-type:size]">
          <div
            ref={viewportRef}
            className="absolute inset-0 flex overflow-auto p-4 select-none cursor-grab active:cursor-grabbing"
            aria-label="Diagram viewport"
            role="region"
            tabIndex={0}
            onPointerDown={startPointer}
            onPointerMove={movePointer}
            onPointerCancel={() => { pointer.current = null }}
            onClick={closeOnViewportClick}
          >
            <img
              src={figure.src}
              alt={figure.alt || 'Diagram'}
              draggable={false}
              data-diagram-surface=""
              className="m-auto h-auto max-w-none shrink-0 rounded-md"
              style={{ width: zoomedWidth, maxWidth: zoomedWidth ? undefined : '100%' }}
              onLoad={(event) => {
                const { naturalWidth, naturalHeight } = event.currentTarget
                setDimensions({ width: naturalWidth, height: naturalHeight })
              }}
            />
          </div>
        </div>

        <div className="diagram-toolbar mx-auto mt-2 max-w-full flex-wrap justify-center">
          <DiagramThemeControls />
          <span className="flex items-center gap-0.5 border-l border-white/20 pl-1.5">
            <button
              type="button"
              onClick={() => setScale((value) => stepZoom(value, -1))}
              aria-label="Zoom out"
              title="Zoom out"
              className="diagram-toolbar-button"
            >
              <ZoomOut className="size-4" aria-hidden="true" />
            </button>
            <span className="w-10 text-center font-mono text-xs tabular-nums text-zinc-200">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setScale((value) => stepZoom(value, 1))}
              aria-label="Zoom in"
              title="Zoom in"
              className="diagram-toolbar-button"
            >
              <ZoomIn className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setScale(1)
                viewportRef.current.scrollTo(0, 0)
              }}
              aria-label="Reset zoom"
              title="Reset zoom"
              className="diagram-toolbar-button"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close figure viewer"
              title="Close"
              className="diagram-toolbar-button"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </span>
        </div>
      </div>
    </dialog>
  )
}
