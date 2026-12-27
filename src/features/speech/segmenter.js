const MAX_CHUNK_LEN = 180
const CLAUSE_SPLIT_THRESHOLD = 120

function splitOnWordBoundaries(text, maxLen = MAX_CHUNK_LEN) {
  const trimmed = text.trim()
  if (trimmed.length <= maxLen) return trimmed ? [trimmed] : []
  const words = trimmed.split(/\s+/)
  const chunks = []
  let current = ''
  for (const word of words) {
    if (!current) {
      current = word
    } else if (current.length + 1 + word.length <= maxLen) {
      current = `${current} ${word}`
    } else {
      chunks.push(current)
      current = word
    }
  }
  if (current) chunks.push(current)
  return chunks
}

/**
 * Splits long sentences along natural clause boundaries first (commas, semicolons,
 * colons, em-dashes) to reduce initial synthesis latency without hurting prosody,
 * falling back to word-boundary wrapping when a single clause exceeds maxLen.
 */
function splitLongSentence(sentence, maxLen = MAX_CHUNK_LEN, softMaxLen = CLAUSE_SPLIT_THRESHOLD) {
  const trimmed = sentence.trim()
  if (trimmed.length <= softMaxLen) return trimmed ? [trimmed] : []

  const clauses = trimmed
    .split(/(?<=[,;:\u2014])\s+/)
    .map((c) => c.trim())
    .filter(Boolean)

  if (clauses.length <= 1) {
    return splitOnWordBoundaries(trimmed, maxLen)
  }

  const out = []
  let current = ''
  for (const clause of clauses) {
    if (clause.length > maxLen) {
      if (current) {
        out.push(current)
        current = ''
      }
      out.push(...splitOnWordBoundaries(clause, maxLen))
      continue
    }
    if (!current) {
      current = clause
    } else if (current.length + 1 + clause.length <= softMaxLen) {
      current = `${current} ${clause}`
    } else {
      out.push(current)
      current = clause
    }
  }
  if (current) out.push(current)
  return out
}

export function segmentTextIntoSentences(text) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (!clean) return []

  let rawSentences = []
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    const segmenter = new Intl.Segmenter('en', { granularity: 'sentence' })
    rawSentences = Array.from(segmenter.segment(clean), (s) => s.segment.trim()).filter(Boolean)
  } else {
    rawSentences = clean
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean)
  }

  const out = []
  for (const sentence of rawSentences) {
    out.push(...splitLongSentence(sentence, MAX_CHUNK_LEN, CLAUSE_SPLIT_THRESHOLD))
  }
  return out
}

export function buildSpeechQueue(blocks) {
  const queue = []
  let chunkIndex = 0
  for (const block of blocks || []) {
    const parts = segmentTextIntoSentences(block.text)
    let cursor = 0
    for (const text of parts) {
      const blockOffset = block.text.indexOf(text, cursor)
      cursor = blockOffset + text.length
      queue.push({
        chunkId: chunkIndex,
        blockId: block.blockId,
        text,
        spans: block.spans,
        blockOffset,
        element: block.element || null,
      })
      chunkIndex += 1
    }
  }
  return queue
}
