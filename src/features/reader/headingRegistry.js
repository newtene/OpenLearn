import { createHeadingIdGenerator } from '@/features/content/manifest.js'

/**
 * Simple deterministic revision tag for a lesson markdown string.
 */
export function computeContentRevision(markdown = '') {
  const s = String(markdown || '')
  let hash = 2166136261
  for (let i = 0; i < s.length; i += 1) {
    hash ^= s.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return `${s.length}-${(hash >>> 0).toString(36)}`
}

/**
 * Extracts clean visible text from a heading element without duplicating
 * KaTeX MathML <annotation> LaTeX sources or aria-hidden clones.
 */
export function getReadableHeadingText(el) {
  if (!el) return ''
  function walk(node) {
    if (node.nodeType === 3) return node.nodeValue || ''
    if (node.nodeType !== 1) return ''
    const tag = node.tagName.toUpperCase()
    if (tag === 'ANNOTATION' || tag === 'SCRIPT' || tag === 'STYLE' || tag === 'BUTTON') return ''
    if (node.getAttribute?.('data-checkpoint-ui') === 'true') return ''
    if (node.classList?.contains('katex-html')) return ''
    let out = ''
    for (const child of node.childNodes) {
      out += walk(child)
    }
    return out
  }
  // Prefer MathML rendered text (.katex-mathml minus <annotation>) for clean Unicode symbols,
  // falling back to plain textContent if needed.
  return walk(el).replace(/\s+/g, ' ').trim()
}

/**
 * Scans the rendered notes article DOM element to:
 * 1. Assign unique deterministic IDs to h2/h3 headings (excluding quiz/diagram areas).
 * 2. Assign stable `data-reading-block` indices to leaf blocks (headings, paragraphs, list items)
 *    without double-indexing nested text.
 * Returns { headings: [{ id, text, level }], blocks: Element[] }.
 */
export function registerArticleStructure(articleEl) {
  if (!articleEl) return { headings: [], blocks: [] }

  const nextId = createHeadingIdGenerator()
  const headings = []

  const headingNodes = articleEl.querySelectorAll('h2, h3')
  for (const el of headingNodes) {
    if (el.closest('[data-quiz-root], .mermaid-diagram')) continue
    const text = getReadableHeadingText(el)
    const level = el.tagName === 'H2' ? 2 : 3
    const id = el.id || nextId(text)
    el.id = id
    headings.push({ id, text, level, element: el })
  }

  // Assign stable sequential data-reading-block indices, avoiding nested paragraph/li duplication.
  const candidates = articleEl.querySelectorAll('h1, h2, h3, h4, p, li, blockquote, figcaption')
  const blocks = []
  let index = 0
  for (const el of candidates) {
    if (el.closest('[data-quiz-root], .mermaid-diagram, details:not([open]) > *:not(summary)')) {
      continue
    }
    // Skip <p> directly inside <li> or <blockquote> if we already index the outer container?
    // Better: skip outer <li>/<blockquote> when they contain nested <p>/<li> children so text isn't read twice.
    if (
      (el.tagName === 'LI' || el.tagName === 'BLOCKQUOTE') &&
      el.querySelector('p, li, h2, h3, h4')
    ) {
      continue
    }
    if (el.tagName === 'P' && el.parentElement?.closest('p')) continue
    const text = (el.textContent || '').trim()
    const hasImg = Boolean(el.querySelector('img'))
    if (!text && !hasImg) continue
    el.setAttribute('data-reading-block', String(index))
    blocks.push(el)
    index += 1
  }

  return { headings, blocks }
}

export function findNearestHeadingAndBlock(articleEl, headings = [], offsetTop = 120) {
  if (!articleEl) return { headingId: 'top', blockIndex: 0, fraction: 0 }

  const rect = articleEl.getBoundingClientRect()
  const articleHeight = Math.max(1, articleEl.scrollHeight)
  const scrolled = Math.max(0, -rect.top + offsetTop)
  const fraction = Math.min(1, Math.max(0, scrolled / articleHeight))

  let headingId = 'top'
  for (const h of headings) {
    const el = h.element
    if (!el) continue
    const top = el.getBoundingClientRect().top
    if (top <= offsetTop + 1) {
      headingId = h.id
    } else {
      break
    }
  }

  let blockIndex = 0
  const blocks = articleEl.querySelectorAll('[data-reading-block]')
  for (const el of blocks) {
    const bRect = el.getBoundingClientRect()
    if (bRect.bottom >= offsetTop) {
      blockIndex = Number(el.getAttribute('data-reading-block')) || 0
      break
    }
    blockIndex = Number(el.getAttribute('data-reading-block')) || blockIndex
  }

  return { headingId, blockIndex, fraction }
}
