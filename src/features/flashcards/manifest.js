import { parseFlashcardDeck } from '@/features/flashcards/parser.js'

const DEFAULT_BASE = '/flashcards'

let indexCache = null
let inflightIndex = null
const deckCache = new Map()
const inflightDecks = new Map()

export function getFlashcardsBaseUrl() {
  const configured =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_FLASHCARDS_BASE_URL
      : ''
  if (configured && String(configured).trim()) {
    return String(configured).trim().replace(/\/+$/, '')
  }
  return DEFAULT_BASE
}

function isHtmlFallback(contentType, text) {
  if (contentType && /text\/html/i.test(contentType)) return true
  const trimmed = String(text || '').trimStart().slice(0, 80).toLowerCase()
  return trimmed.startsWith('<!doctype html') || trimmed.startsWith('<html')
}

export async function fetchFlashcardsIndex(forceRefresh = false) {
  if (!forceRefresh && indexCache) return indexCache
  if (!forceRefresh && inflightIndex) return inflightIndex

  const base = getFlashcardsBaseUrl()
  const promise = (async () => {
    const res = await fetch(`${base}/index.json`, {
      cache: forceRefresh ? 'no-store' : 'default',
    })
    if (!res.ok) {
      throw new Error(`Failed to load flashcards index (${res.status})`)
    }
    const contentType = res.headers?.get?.('content-type') || ''
    const text = await res.text()
    if (isHtmlFallback(contentType, text)) {
      throw new Error('Flashcards index returned HTML instead of JSON.')
    }
    const parsed = JSON.parse(text)
    if (!parsed || typeof parsed !== 'object' || !parsed.lessons) {
      throw new Error('Flashcards index format is invalid.')
    }
    indexCache = parsed
    return parsed
  })()

  inflightIndex = promise
  try {
    return await promise
  } finally {
    if (inflightIndex === promise) inflightIndex = null
  }
}

export async function fetchFlashcardDeck(deckMeta, signal) {
  if (!deckMeta?.p) {
    throw new Error('Flashcard deck path is missing.')
  }
  const cacheKey = deckMeta.p
  if (deckCache.has(cacheKey)) {
    return deckCache.get(cacheKey)
  }
  if (!signal && inflightDecks.has(cacheKey)) {
    return inflightDecks.get(cacheKey)
  }

  const base = getFlashcardsBaseUrl()
  const url = `${base}/${deckMeta.p}`

  const promise = (async () => {
    const res = await fetch(url, { signal })
    if (!res.ok) {
      throw new Error(`Failed to load deck (${res.status})`)
    }
    const contentType = res.headers?.get?.('content-type') || ''
    const text = await res.text()
    if (isHtmlFallback(contentType, text)) {
      throw new Error('Flashcard deck file not found.')
    }
    const parsed = parseFlashcardDeck(text, {
      deckId: deckMeta.id,
      title: deckMeta.t,
      description: deckMeta.d,
      deckNumber: deckMeta.n,
    })
    deckCache.set(cacheKey, parsed)
    return parsed
  })()

  if (!signal) inflightDecks.set(cacheKey, promise)
  try {
    return await promise
  } finally {
    if (inflightDecks.get(cacheKey) === promise) inflightDecks.delete(cacheKey)
  }
}

export function clearFlashcardsCacheForTests() {
  indexCache = null
  inflightIndex = null
  deckCache.clear()
  inflightDecks.clear()
}
