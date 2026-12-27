const VALID_TYPES = new Set([
  'definition',
  'formula',
  'derivation',
  'application',
  'comparison',
  'trap',
  'diagram',
  'quiz',
])

const VALID_DIFFICULTIES = new Set(['easy', 'medium', 'hard'])

export const CARD_TYPE_META = {
  definition: { label: 'Definition', shortLabel: 'Def' },
  formula: { label: 'Formula', shortLabel: 'Formula' },
  derivation: { label: 'Derivation', shortLabel: 'Deriv' },
  application: { label: 'Application', shortLabel: 'Apply' },
  comparison: { label: 'Comparison', shortLabel: 'Compare' },
  trap: { label: 'JEE Trap', shortLabel: 'Trap' },
  diagram: { label: 'Diagram', shortLabel: 'Diagram' },
  quiz: { label: 'Quick Check', shortLabel: 'Quiz' },
}

export function parseFrontmatter(raw) {
  const normalized = String(raw || '').replace(/\r\n/g, '\n')
  if (!normalized.startsWith('---\n')) {
    return { fields: {}, body: normalized }
  }
  const end = normalized.indexOf('\n---\n', 4)
  if (end === -1) {
    return { fields: {}, body: normalized }
  }
  const header = normalized.slice(4, end).trim()
  const fields = {}
  for (const line of header.split('\n')) {
    const match = line.match(/^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/)
    if (!match) continue
    let value = match[2].trim()
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1).replace(/\\"/g, '"')
    } else if (value.startsWith("'") && value.endsWith("'")) {
      value = value.slice(1, -1)
    }
    fields[match[1]] = value
  }
  return { fields, body: normalized.slice(end + 5) }
}

function parseMetaList(block) {
  const meta = {}
  for (const line of block.split('\n').slice(0, 14)) {
    const match = line.match(/^- \*\*([A-Za-z]+):\*\*\s*(.*)$/)
    if (match) meta[match[1].toLowerCase()] = match[2].trim()
  }
  return meta
}

function parseField(block, label) {
  const re = new RegExp(
    `\\*\\*${label}:\\*\\*\\s*([\\s\\S]*?)(?=\\n\\*\\*(?:Front|Hint|Solution):\\*\\*|\\n## Card |$)`,
    'i'
  )
  const match = block.match(re)
  return match ? match[1].trim() : ''
}

export function parseTags(rawTags) {
  if (!rawTags) return []
  let cleaned = String(rawTags).trim()
  if (cleaned.startsWith('[') && cleaned.endsWith(']')) {
    cleaned = cleaned.slice(1, -1)
  }
  return cleaned
    .split(',')
    .map((t) => t.trim().replace(/^["'`]|["'`]$/g, ''))
    .filter(Boolean)
    .slice(0, 6)
}

export function cleanAssetPath(rawAsset) {
  if (!rawAsset) return ''
  let cleaned = String(rawAsset).trim().replace(/^`|`$/g, '').replace(/^["']|["']$/g, '').trim()
  if (!cleaned || ['none', 'n/a', '-'].includes(cleaned.toLowerCase())) return ''
  const mdImg = cleaned.match(/^!\[[^\]]*\]\(([^)]+)\)$/)
  if (mdImg) cleaned = mdImg[1].trim()
  return cleaned
}

/**
 * Splits a card's **Solution:** block into:
 * - answer: the concise headline answer (minus leading "**Answer:**")
 * - body: remaining derivation/bullet explanation
 * - trapNote: optional extracted trap/distractor callout bullet
 */
export function splitSolution(rawSolution) {
  const text = String(rawSolution || '').trim()
  if (!text) return { answer: '', body: '', trapNote: '' }

  // Remove leading **Answer:** marker
  const withoutLabel = text.replace(/^\*\*Answer:\*\*\s*/i, '')

  // Split at blank line, or newline before a bullet/numbered step if answer is single-line
  let answer = withoutLabel
  let remainder = ''

  const blankIdx = withoutLabel.search(/\n\s*\n/)
  const firstListIdx = withoutLabel.search(/\n(?:[-*+] |\d+\.\s)/)

  if (blankIdx !== -1 && (firstListIdx === -1 || blankIdx < firstListIdx)) {
    answer = withoutLabel.slice(0, blankIdx).trim()
    remainder = withoutLabel.slice(blankIdx).trim()
  } else if (firstListIdx !== -1) {
    answer = withoutLabel.slice(0, firstListIdx).trim()
    remainder = withoutLabel.slice(firstListIdx).trim()
  }

  // Pull out trailing trap/distractor bullet cleanly when present
  let trapNote = ''
  let body = remainder
  if (remainder) {
    const lines = remainder.split('\n')
    const kept = []
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i]
      const trapMatch = line.match(
        /^\s*(?:[-*+]|\d+\.)\s+(?:\*\*)?(?:common\s+trap|jee\s+trap|trap|watch\s+out|distractor|common\s+mistake|pitfall)(?:\*\*)?:\s*(?:\*\*)?\s*(.+)$/i
      )
      if (trapMatch && !trapNote) {
        trapNote = trapMatch[1].trim()
      } else {
        kept.push(line)
      }
    }
    body = kept.join('\n').trim()
  }

  return { answer, body, trapNote }
}

/**
 * Parses a full flashcard deck Markdown document into structured metadata and cards.
 */
export function parseFlashcardDeck(rawMarkdown, fallbackMeta = {}) {
  const { fields, body } = parseFrontmatter(rawMarkdown)
  const deckId = fields.deckId || fallbackMeta.deckId || ''
  const lessonId = fields.lessonId || fallbackMeta.lessonId || ''
  const title = fields.title || fallbackMeta.title || 'Flashcard deck'
  const subject = fields.subject || fallbackMeta.subject || ''
  const chapter = fields.chapter || fallbackMeta.chapter || ''
  const description = fields.description || fallbackMeta.description || ''
  const deckNumber =
    Number(fallbackMeta.deckNumber) ||
    Number((String(deckId).match(/-deck-(\d+)$/) || [])[1]) ||
    1

  const cardMatches = [...body.matchAll(/^## Card (\d+)\s*$/gm)]
  const cards = []

  for (let i = 0; i < cardMatches.length; i += 1) {
    const match = cardMatches[i]
    const number = Number(match[1]) || i + 1
    const start = match.index + match[0].length
    const end = i + 1 < cardMatches.length ? cardMatches[i + 1].index : body.length
    const block = body.slice(start, end)
    const meta = parseMetaList(block)

    const rawType = (meta.type || 'definition').toLowerCase()
    const type = VALID_TYPES.has(rawType) ? rawType : 'definition'
    const rawDifficulty = (meta.difficulty || 'medium').toLowerCase()
    const difficulty = VALID_DIFFICULTIES.has(rawDifficulty) ? rawDifficulty : 'medium'

    const front = parseField(block, 'Front')
    const hint = parseField(block, 'Hint')
    const rawSolution = parseField(block, 'Solution')
    const { answer, body: solutionBody, trapNote } = splitSolution(rawSolution)
    const asset = cleanAssetPath(meta.asset)

    cards.push({
      id: `${deckId || lessonId || 'deck'}::${number}`,
      deckId,
      deckNumber,
      deckTitle: title,
      lessonId,
      number,
      type,
      difficulty,
      tags: parseTags(meta.tags),
      source: meta.source || '',
      asset,
      front,
      hint,
      rawSolution,
      answer,
      solutionBody,
      trapNote,
    })
  }

  return {
    deckId,
    deckNumber,
    lessonId,
    title,
    subject,
    chapter,
    description,
    cardCount: cards.length,
    cards,
  }
}
