import React, { useEffect, useId, useState } from 'react'
import FigurePreview from '@/features/reader/FigurePreview.jsx'

let mermaidPromise = null
let renderSequence = 0

function getMermaid() {
  if (!mermaidPromise) {
    mermaidPromise = import('mermaid').then((mod) => {
      const m = mod.default || mod
      // Keep a single SVG palette so the diagram appearance can switch without re-rendering.
      m.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        theme: 'base',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        themeVariables: {
          background: '#ffffff',
          primaryColor: '#eff4ff',
          primaryTextColor: '#18201e',
          primaryBorderColor: '#1d4ed8',
          secondaryColor: '#f2f2ef',
          secondaryTextColor: '#18201e',
          secondaryBorderColor: '#52615d',
          tertiaryColor: '#fafaf9',
          tertiaryTextColor: '#18201e',
          tertiaryBorderColor: '#6b7773',
          lineColor: '#374541',
          textColor: '#18201e',
          mainBkg: '#eff4ff',
          nodeBorder: '#1d4ed8',
          clusterBkg: '#f7f8f6',
          clusterBorder: '#8b9994',
          titleColor: '#101715',
          edgeLabelBackground: '#ffffff',
          fontSize: '15px',
        },
        flowchart: {
          useMaxWidth: true,
          htmlLabels: true,
          curve: 'basis',
          padding: 10,
          nodeSpacing: 28,
          rankSpacing: 32,
        },
      })
      return m
    })
  }
  return mermaidPromise
}

export default function MermaidBlock({ code, onFigureClick }) {
  const reactId = useId()
  const baseId = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const [svg, setSvg] = useState('')
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    const trimmed = String(code || '').trim()
    if (!trimmed) {
      setSvg('')
      setError(false)
      return undefined
    }

    renderSequence += 1
    const uniqueId = `${baseId}-${renderSequence}`

    getMermaid()
      .then((mermaid) => mermaid.render(uniqueId, trimmed))
      .then((res) => {
        if (!cancelled) {
          setSvg(res?.svg || '')
          setError(false)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true)
          setSvg('')
        }
      })

    return () => {
      cancelled = true
    }
  }, [code, baseId])

  if (error) {
    return (
      <pre className="bg-[var(--inset)] border border-[var(--line)] text-[var(--text)] rounded-xl p-4 overflow-x-auto text-sm my-5">
        <code>{code}</code>
      </pre>
    )
  }

  if (!svg) {
    return (
      <div
        className="diagram-surface my-6 p-6 text-center text-xs text-[#52615d]"
        data-diagram-surface=""
        role="status"
      >
        Rendering diagram…
      </div>
    )
  }

  const diagram = (
    <span
      className="mermaid-art p-5 sm:p-6 overflow-x-auto flex justify-center rounded-[10px]"
      role="img"
      aria-label="Diagram"
      data-diagram-surface=""
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
  const className = 'mermaid-diagram my-6'

  if (!onFigureClick) return <div className={className}>{diagram}</div>

  return (
    <FigurePreview
      className={className}
      onOpen={(event) => {
        const svgElement = event.currentTarget.querySelector('svg')
        const viewBox = svgElement?.viewBox.baseVal
        const alt = svgElement?.querySelector('title')?.textContent || 'Flowchart'
        onFigureClick({
          src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
          alt,
          width: viewBox?.width,
          height: viewBox?.height,
        })
      }}
    >
      {diagram}
    </FigurePreview>
  )
}
