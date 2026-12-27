import { speakMath } from './mathSpeech.js'

/**
 * Converts a single DOM block into speech-safe plain text.
 * - Reads each KaTeX subtree once from MathML (skips duplicate MathML & raw TeX)
 * - Replaces Mermaid/diagram containers once with "Diagram on screen"
 * - Skips buttons, scripts, styles, code internals, and hidden/closed details bodies
 */
export function extractSpeakableTextFromNode(node, mode = 'natural', record = null, readMath = speakMath) {
  const piece = text => {
    record?.(node, text)
    return text
  }
  if (!node) return ''
  if (node.nodeType === 3) return piece(node.nodeValue || '')
  if (node.nodeType !== 1) return ''

  const tag = node.tagName.toUpperCase()
  if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'BUTTON' || tag === 'SVG' || tag === 'CODE' || tag === 'PRE') {
    return ''
  }
  if (node.getAttribute?.('aria-hidden') === 'true' && !node.classList?.contains('katex')) {
    return ''
  }
  if (node.classList?.contains('katex-error')) return piece(' ')
  const display = node.classList?.contains('katex-display')
  if (display || node.classList?.contains('katex')) {
    const spoken = readMath(node.querySelector('math'), mode)
    return piece(spoken ? ' ' + spoken + (display ? '. ' : ' ') : ' ')
  }
  if (node.classList?.contains('mermaid-diagram')) {
    return piece(' Diagram on screen. ')
  }
  if (tag === 'IMG') {
    const alt = (node.getAttribute('alt') || '').trim()
    return piece(alt ? ` Diagram: ${alt}. ` : ' Diagram on screen. ')
  }
  if (tag === 'DETAILS' && !node.hasAttribute('open')) {
    const summary = node.querySelector('summary')
    return summary ? extractSpeakableTextFromNode(summary, mode, record, readMath) : ''
  }

  let out = ''
  for (const child of node.childNodes) {
    out += extractSpeakableTextFromNode(child, mode, record, readMath)
  }
  return out
}

export function extractArticleSpeechBlocks(articleEl, mode = 'natural', readMath = speakMath) {
  if (!articleEl) return []
  const elements = articleEl.querySelectorAll('[data-reading-block], .katex-display')
  const blocks = []
  for (const el of elements) {
    if (el.closest('[data-quiz-root], details:not([open]) > *:not(summary)')) continue
    // Display math may be a sibling of paragraphs. Never speak it twice.
    const standalone = !el.hasAttribute('data-reading-block')
    if (standalone && el.closest('[data-reading-block]')) continue
    const blockId = standalone ? -1 - blocks.length : Number(el.getAttribute('data-reading-block'))
    const spans = []
    let text = ''
    let gap = false
    // Preserve offsets through the same whitespace normalization used by the TTS queue.
    extractSpeakableTextFromNode(el, mode, (node, piece) => {
      for (const match of piece.matchAll(/\s+|\S+/gu)) {
        if (/^\s/u.test(match[0])) {
          gap = true
          continue
        }
        if (gap && text) text += ' '
        gap = false
        spans.push({ at: text.length, node, offset: match.index, length: match[0].length })
        text += match[0]
      }
    }, readMath)
    if (!text || (mode === 'skip' && !/[\p{L}\p{N}]/u.test(text))) continue
    blocks.push({ blockId, text, spans, element: el })
  }
  return blocks
}
