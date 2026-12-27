const ALIAS_MAP = {
  shm: ['simple', 'harmonic', 'motion'],
  com: ['center', 'of', 'mass'],
  ucm: ['uniform', 'circular', 'motion'],
  nlm: ['laws', 'of', 'motion'],
  emi: ['electromagnetic', 'induction'],
  emw: ['electromagnetic', 'waves'],
  ktg: ['kinetic', 'theory'],
  wpe: ['work', 'power', 'energy'],
  rbd: ['rotational', 'motion'],
  ac: ['alternating', 'current'],
  dc: ['direct', 'current'],
  ap: ['arithmetic', 'progression'],
  gp: ['geometric', 'progression'],
  hp: ['harmonic', 'progression'],
  pnc: ['permutations', 'combinations'],
  de: ['differential', 'equations'],
  goc: ['general', 'organic', 'chemistry'],
  mot: ['molecular', 'orbital', 'theory'],
  vbt: ['valence', 'bond', 'theory'],
  vsepr: ['vsepr'],
}

// Keep digits, letters, + and - when significant inside scientific tokens; fold diacritics and hyphens.
export function normalizeText(raw) {
  return String(raw || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[\u2010-\u2015\u2212-]/g, ' ')
    .replace(/[^a-z0-9+.\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function tokenize(raw) {
  const norm = normalizeText(raw)
  if (!norm) return []
  return norm.split(' ').filter(Boolean)
}

function expandTokensWithAliases(tokens) {
  const expanded = []
  for (const token of tokens) {
    expanded.push(token)
    if (Object.prototype.hasOwnProperty.call(ALIAS_MAP, token)) {
      expanded.push(...ALIAS_MAP[token])
    }
  }
  return Array.from(new Set(expanded))
}

function damerauOneEdit(a, b) {
  if (a === b) return true
  const la = a.length
  const lb = b.length
  if (Math.abs(la - lb) > 1) return false

  let i = 0
  let j = 0
  let edits = 0
  while (i < la && j < lb) {
    if (a[i] === b[j]) {
      i += 1
      j += 1
      continue
    }
    edits += 1
    if (edits > 1) return false
    if (la === lb) {
      // adjacent transposition or substitution
      if (i + 1 < la && a[i] === b[j + 1] && a[i + 1] === b[j]) {
        i += 2
        j += 2
      } else {
        i += 1
        j += 1
      }
    } else if (la > lb) {
      i += 1
    } else {
      j += 1
    }
  }
  if (i < la || j < lb) edits += 1
  return edits <= 1
}

export function buildSearchIndex(lessons = []) {
  const vocabFreq = new Map()
  const entries = lessons.map((lesson, idx) => {
    const titleNorm = normalizeText(lesson.title)
    const chapterNorm = normalizeText(lesson.chapter)
    const subjectNorm = normalizeText(lesson.subject)
    const summaryNorm = normalizeText(lesson.summary)
    const titleTokens = tokenize(lesson.title)
    const chapterTokens = tokenize(lesson.chapter)
    const subjectTokens = tokenize(lesson.subject)
    const summaryTokens = tokenize(lesson.summary)
    const allTokens = new Set([...titleTokens, ...chapterTokens, ...subjectTokens, ...summaryTokens])

    // Build vocabulary from title, chapter, subject for typo suggestions
    for (const t of [...titleTokens, ...chapterTokens, ...subjectTokens]) {
      if (t.length >= 5) {
        vocabFreq.set(t, (vocabFreq.get(t) || 0) + 1)
      }
    }

    return {
      lesson,
      order: Number.isFinite(lesson._globalOrder) ? lesson._globalOrder : idx,
      titleNorm,
      chapterNorm,
      subjectNorm,
      summaryNorm,
      titleTokens,
      chapterTokens,
      subjectTokens,
      summaryTokens,
      allTokens,
      combinedNorm: `${titleNorm} ${chapterNorm} ${subjectNorm} ${summaryNorm}`,
    }
  })

  // Pre-sort vocabulary by length then frequency for fast one-edit lookup
  const vocabByLen = new Map()
  for (const [word, freq] of vocabFreq.entries()) {
    const len = word.length
    if (!vocabByLen.has(len)) vocabByLen.set(len, [])
    vocabByLen.get(len).push({ word, freq })
  }
  for (const list of vocabByLen.values()) {
    list.sort((a, b) => b.freq - a.freq)
  }

  return { entries, vocabByLen }
}

function suggestCorrection(queryTokens, vocabByLen) {
  let changed = false
  const corrected = queryTokens.map((token) => {
    if (token.length < 5) return token
    const exactBucket = vocabByLen.get(token.length)
    if (exactBucket && exactBucket.some((w) => w.word === token)) {
      return token
    }
    let best = null
    for (const len of [token.length - 1, token.length, token.length + 1]) {
      const bucket = vocabByLen.get(len)
      if (!bucket) continue
      for (const candidate of bucket) {
        if (damerauOneEdit(token, candidate.word)) {
          if (!best || candidate.freq > best.freq) {
            best = candidate
          }
        }
      }
    }
    if (best) {
      changed = true
      return best.word
    }
    return token
  })
  return changed ? corrected.join(' ') : null
}

function scoreEntry(entry, queryNorm, queryTokens, aliasGroups) {
  // Exact title match
  if (entry.titleNorm === queryNorm) return 1000
  // Title prefix match
  if (entry.titleNorm.startsWith(queryNorm)) return 850
  // Phrase substring in title
  if (entry.titleNorm.includes(queryNorm)) return 750

  // Check each raw token group matches either the token or its whole-word alias expansion
  let allInTitle = true
  let allInChapter = true
  let allMatched = true
  let matchedCount = 0
  let titleHits = 0
  let chapterHits = 0
  let subjectHits = 0
  let summaryHits = 0

  for (const group of aliasGroups) {
    const isDirect = group.raw
    const inTitleExact = group.expanded.some((tok) => entry.titleTokens.includes(tok))
    const inTitlePrefix =
      inTitleExact ||
      entry.titleTokens.some((t) => isDirect.length >= 2 && t.startsWith(isDirect))
    const inTitlePhrase =
      group.aliasPhrase && entry.titleNorm.includes(group.aliasPhrase)

    const inChapter =
      group.expanded.some((tok) => entry.chapterTokens.includes(tok)) ||
      entry.chapterTokens.some((t) => isDirect.length >= 2 && t.startsWith(isDirect)) ||
      (group.aliasPhrase && entry.chapterNorm.includes(group.aliasPhrase))

    const inSubject =
      group.expanded.some((tok) => entry.subjectTokens.includes(tok)) ||
      entry.subjectTokens.some((t) => isDirect.length >= 2 && t.startsWith(isDirect))

    const inSummary =
      group.expanded.some((tok) => entry.summaryTokens.includes(tok)) ||
      entry.summaryTokens.some((t) => isDirect.length >= 3 && t.startsWith(isDirect)) ||
      (group.aliasPhrase && entry.summaryNorm.includes(group.aliasPhrase))

    const hitTitle = inTitleExact || inTitlePrefix || inTitlePhrase
    if (hitTitle) {
      titleHits += inTitleExact || inTitlePhrase ? 2 : 1
    } else {
      allInTitle = false
    }

    if (inChapter) {
      chapterHits += 1
    } else {
      allInChapter = false
    }

    if (inSubject) subjectHits += 1
    if (inSummary) summaryHits += 1

    if (hitTitle || inChapter || inSubject || inSummary) {
      matchedCount += 1
    } else {
      allMatched = false
    }
  }

  if (!allMatched) return 0

  // Exact chapter match
  if (entry.chapterNorm === queryNorm) return 700
  // All terms in title
  if (allInTitle) return 600 + titleHits * 10
  // All terms in chapter
  if (allInChapter) return 480 + chapterHits * 10 + titleHits * 8
  // Distributed matches across title, chapter, subject, summary
  if (titleHits > 0) return 320 + titleHits * 15 + chapterHits * 10 + subjectHits * 5 + summaryHits * 2
  if (chapterHits > 0) return 240 + chapterHits * 12 + subjectHits * 5 + summaryHits * 2
  if (subjectHits > 0) return 160 + subjectHits * 10 + summaryHits * 3
  return 80 + matchedCount * 10 + summaryHits * 2
}

/**
 * Searches the built index. Returns { hits, suggestion, queryTokens }.
 */
export function searchCatalog(index, rawQuery, { limit = 0 } = {}) {
  const queryNorm = normalizeText(rawQuery)
  if (!queryNorm) {
    return { hits: [], suggestion: null, queryTokens: [] }
  }
  const queryTokens = tokenize(rawQuery)
  if (queryTokens.length === 0) {
    return { hits: [], suggestion: null, queryTokens: [] }
  }

  const aliasGroups = queryTokens.map((raw) => {
    const hasAlias = Object.prototype.hasOwnProperty.call(ALIAS_MAP, raw)
    return {
      raw,
      expanded: hasAlias ? expandTokensWithAliases([raw]) : [raw],
      aliasPhrase: hasAlias ? ALIAS_MAP[raw].join(' ') : '',
    }
  })

  // Also check if the raw query matches an alias key directly (e.g. "com" -> "center of mass" OR "centre of mass")
  const runScored = (qNorm, qTokens, aGroups) => {
    const scored = []
    for (const entry of index.entries) {
      let score = scoreEntry(entry, qNorm, qTokens, aGroups)
      // British/American spelling check for centre/center
      if (score === 0 && qNorm.includes('centre')) {
        const altNorm = qNorm.replace(/centre/g, 'center')
        const altGroups = aGroups.map((g) =>
          g.raw === 'centre' ? { ...g, raw: 'center', expanded: ['center'] } : g
        )
        score = scoreEntry(entry, altNorm, altNorm.split(' '), altGroups)
      } else if (score === 0 && qNorm.includes('center')) {
        const altNorm = qNorm.replace(/center/g, 'centre')
        const altGroups = aGroups.map((g) =>
          g.raw === 'center' ? { ...g, raw: 'centre', expanded: ['centre'] } : g
        )
        score = scoreEntry(entry, altNorm, altNorm.split(' '), altGroups)
      }
      if (score > 0) {
        scored.push({ lesson: entry.lesson, score, order: entry.order })
      }
    }
    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      return a.order - b.order
    })
    return scored
  }

  const scored = runScored(queryNorm, queryTokens, aliasGroups)
  if (scored.length > 0) {
    return {
      hits: limit > 0 ? scored.slice(0, limit) : scored,
      total: scored.length,
      suggestion: null,
      queryTokens,
    }
  }

  const suggestion = suggestCorrection(queryTokens, index.vocabByLen)
  if (suggestion && suggestion !== queryNorm) {
    const sugTokens = tokenize(suggestion)
    const sugGroups = sugTokens.map((raw) => ({ raw, expanded: [raw], aliasPhrase: '' }))
    const sugScored = runScored(suggestion, sugTokens, sugGroups)
    return {
      hits: limit > 0 ? sugScored.slice(0, limit) : sugScored,
      total: sugScored.length,
      suggestion,
      queryTokens: sugTokens,
    }
  }

  return { hits: [], total: 0, suggestion: null, queryTokens }
}

/**
 * Splits `text` into plain string segments with match flags for safe React node highlighting.
 */
export function splitHighlightSegments(text, tokens = []) {
  const source = String(text || '')
  const cleanTokens = Array.from(
    new Set(tokens.map((t) => t.trim().toLowerCase()).filter((t) => t.length >= 2))
  )
  if (!source || cleanTokens.length === 0) {
    return [{ text: source, match: false }]
  }
  const escaped = cleanTokens
    .sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const re = new RegExp(`(${escaped.join('|')})`, 'gi')
  const parts = source.split(re)
  return parts
    .filter((p) => p.length > 0)
    .map((part, idx) => ({
      text: part,
      match: idx % 2 === 1,
    }))
}
