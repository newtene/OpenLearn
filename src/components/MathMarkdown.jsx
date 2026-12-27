import React, { memo, useMemo } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeRaw from 'rehype-raw'
import rehypeKatex from 'rehype-katex'
import { createHeadingIdGenerator, resolveOpenLearnAssetUrl } from '@/features/content/manifest.js'
import MermaidBlock from '@/components/MermaidBlock.jsx'
import FigurePreview from '@/features/reader/FigurePreview.jsx'

function extractText(node) {
  if (node.type === 'text') return node.value
  return node.children?.map(extractText).join('') || ''
}

function rehypeHeadingIds() {
  return (tree) => {
    const nextHeadingId = createHeadingIdGenerator()
    function visit(node) {
      if (node.tagName === 'h2' || node.tagName === 'h3') {
        const id = nextHeadingId(extractText(node))
        node.properties.id ||= id
      }
      node.children?.forEach(visit)
    }
    visit(tree)
  }
}

function MathMarkdown({
  content,
  notesPath = '',
  className = '',
  onFigureClick = null,
}) {
  const components = useMemo(() => {
    return {
      pre: ({ children, ...props }) => {
        const child = Array.isArray(children) ? children[0] : children
        const childClass = child?.props?.className || ''
        if (/language-mermaid/i.test(childClass)) {
          const code = String(child?.props?.children || '').replace(/\n$/, '')
          return <MermaidBlock code={code} onFigureClick={onFigureClick} />
        }
        return <pre {...props}>{children}</pre>
      },
      img: ({ src, alt, ...props }) => {
        const resolvedSrc = resolveOpenLearnAssetUrl(src, notesPath)
        const imgEl = (
          <img
            src={resolvedSrc}
            alt={alt || ''}
            loading="lazy"
            {...props}
            data-diagram-surface=""
          />
        )
        if (!onFigureClick) return imgEl
        return (
          <FigurePreview
            alt={alt}
            onOpen={() => onFigureClick({ src: resolvedSrc, alt: alt || '' })}
          >
            {imgEl}
          </FigurePreview>
        )
      },
      a: ({ href, children, ...props }) => {
        const isExternal = /^https?:\/\//i.test(href || '')
        return (
          <a
            href={href}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            {...props}
          >
            {children}
          </a>
        )
      },
    }
  }, [notesPath, onFigureClick])

  if (!content) return null

  return (
    <div className={className}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeRaw, [rehypeKatex, { strict: false, throwOnError: false }], rehypeHeadingIds]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}

export default memo(MathMarkdown)
