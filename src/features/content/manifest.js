import { validateManifestArray, validateQuizQuestions } from '@/features/content/catalog.js'

const DEFAULT_BASE = '/openlearn'
const MANIFEST_SCHEMA_VERSION = 2
const CACHE_TTL_MS = 5 * 60 * 1000 // 5 minutes

let inMemoryCache = null // { key, loadedAt, data }
let inflightManifest = null // { key, token, promise }
let latestRequestToken = 0

export function getOpenLearnBaseUrl() {
  const configured =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_OPENLEARN_BASE_URL
      : ''
  if (configured && String(configured).trim()) {
    return String(configured).trim().replace(/\/+$/, '')
  }
  return DEFAULT_BASE
}

function getCacheKey(base = getOpenLearnBaseUrl()) {
  return `newtlearn_manifest_cache_v${MANIFEST_SCHEMA_VERSION}::${base}`
}

export function resetManifestCacheForTests() {
  inMemoryCache = null
  inflightManifest = null
  latestRequestToken = 0
}

export function resolveOpenLearnAssetUrl(relativePath, notesPath = '', baseOverride = null) {
  if (!relativePath) return ''
  if (/^(https?:|data:|blob:)/i.test(relativePath)) return relativePath
  const base = baseOverride || getOpenLearnBaseUrl()
  const cleanRel = String(relativePath).replace(/^\.\//, '').replace(/^\/+/, '')
  if (cleanRel.startsWith('content/')) {
    return `${base}/${cleanRel}`
  }
  const dir = notesPath ? notesPath.split('/').slice(0, -1).join('/') : ''
  return dir ? `${base}/${dir}/${cleanRel}` : `${base}/${cleanRel}`
}

function isHtmlFallback(contentType, text) {
  if (contentType && /text\/html/i.test(contentType)) return true
  const trimmed = String(text || '').trimStart().slice(0, 80).toLowerCase()
  return trimmed.startsWith('<!doctype html') || trimmed.startsWith('<html')
}

function readSessionCache(cacheKey) {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.sessionStorage.getItem(cacheKey)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (
      parsed &&
      Array.isArray(parsed.data) &&
      parsed.data.length > 0 &&
      typeof parsed.loadedAt === 'number'
    ) {
      return parsed
    }
  } catch {
    // ignore corrupt cache
  }
  return null
}

function writeSessionCache(cacheKey, data, loadedAt) {
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.setItem(cacheKey, JSON.stringify({ loadedAt, data }))
  } catch {
    // ignore quota errors
  }
}

export async function fetchManifest(forceRefresh = false, { baseOverride = null, now = Date.now() } = {}) {
  const base = baseOverride || getOpenLearnBaseUrl()
  const cacheKey = getCacheKey(base)

  if (!forceRefresh) {
    if (inMemoryCache && inMemoryCache.key === cacheKey && inMemoryCache.data.length > 0) {
      if (now - inMemoryCache.loadedAt < CACHE_TTL_MS) {
        return inMemoryCache.data
      }
    } else {
      const session = readSessionCache(cacheKey)
      if (session && now - session.loadedAt < CACHE_TTL_MS) {
        inMemoryCache = { key: cacheKey, loadedAt: session.loadedAt, data: session.data }
        return session.data
      }
    }
  }

  // Deduplicate concurrent fetches for the same base when not forcing a newer refresh.
  if (!forceRefresh && inflightManifest && inflightManifest.key === cacheKey) {
    return inflightManifest.promise
  }

  const token = ++latestRequestToken
  const promise = (async () => {
    const res = await fetch(`${base}/manifest.json`, {
      cache: forceRefresh ? 'no-store' : 'default',
    })
    if (!res.ok) {
      throw new Error(`Failed to load manifest (${res.status})`)
    }
    const contentType = res.headers?.get?.('content-type') || ''
    const text = await res.text()
    if (isHtmlFallback(contentType, text)) {
      throw new Error('Manifest returned HTML instead of JSON. Check content source URL.')
    }
    let parsed
    try {
      parsed = JSON.parse(text)
    } catch {
      throw new Error('Manifest contains invalid JSON.')
    }
    const validated = validateManifestArray(parsed)
    const loadedAt = Date.now()

    // Guard against stale responses overwriting a newer request
    if (token === latestRequestToken) {
      inMemoryCache = { key: cacheKey, loadedAt, data: validated }
      writeSessionCache(cacheKey, validated, loadedAt)
    }
    return validated
  })()

  inflightManifest = { key: cacheKey, token, promise }
  try {
    return await promise
  } finally {
    if (inflightManifest && inflightManifest.token === token) {
      inflightManifest = null
    }
  }
}

export function getManifestCacheInfo() {
  const base = getOpenLearnBaseUrl()
  const cacheKey = getCacheKey(base)
  if (inMemoryCache && inMemoryCache.key === cacheKey) {
    return { loadedAt: inMemoryCache.loadedAt, count: inMemoryCache.data.length }
  }
  return null
}

export async function fetchNotes(lesson, signal, { baseOverride = null } = {}) {
  if (!lesson?.notesPath) {
    throw new Error('Lesson notes path is missing.')
  }
  const base = baseOverride || getOpenLearnBaseUrl()
  const notesUrl = `${base}/${lesson.notesPath}`
  const res = await fetch(notesUrl, { signal })
  if (!res.ok) {
    throw new Error(`Failed to load lesson notes (${res.status})`)
  }
  const contentType = res.headers?.get?.('content-type') || ''
  const text = await res.text()
  if (isHtmlFallback(contentType, text)) {
    throw new Error('Lesson notes file not found.')
  }
  return text
}

/**
 * Returns { status: 'absent'|'ready'|'invalid'|'failed', questions, invalidCount, countMismatch, error }
 */
export async function fetchQuiz(lesson, signal, { baseOverride = null } = {}) {
  if (!lesson?.quizPath) {
    return {
      status: 'absent',
      questions: [],
      invalidCount: 0,
      countMismatch: false,
      error: '',
    }
  }
  const base = baseOverride || getOpenLearnBaseUrl()
  const quizUrl = `${base}/${lesson.quizPath}`
  let res
  try {
    res = await fetch(quizUrl, { signal })
  } catch (err) {
    if (err?.name === 'AbortError') throw err
    return {
      status: 'failed',
      questions: [],
      invalidCount: 0,
      countMismatch: false,
      error: 'Quiz unavailable. Retry',
    }
  }

  if (res.status === 404) {
    return {
      status: Number(lesson.questionCount) > 0 ? 'failed' : 'absent',
      questions: [],
      invalidCount: 0,
      countMismatch: false,
      error: Number(lesson.questionCount) > 0 ? 'Quiz unavailable. Retry' : '',
    }
  }

  if (!res.ok) {
    return {
      status: 'failed',
      questions: [],
      invalidCount: 0,
      countMismatch: false,
      error: `Quiz unavailable (${res.status}). Retry`,
    }
  }

  const contentType = res.headers?.get?.('content-type') || ''
  const text = await res.text()
  if (isHtmlFallback(contentType, text)) {
    return {
      status: Number(lesson.questionCount) > 0 ? 'failed' : 'absent',
      questions: [],
      invalidCount: 0,
      countMismatch: false,
      error: Number(lesson.questionCount) > 0 ? 'Quiz unavailable. Retry' : '',
    }
  }

  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    return {
      status: 'invalid',
      questions: [],
      invalidCount: 0,
      countMismatch: false,
      error: 'Quiz file could not be parsed.',
    }
  }

  return validateQuizQuestions(parsed, lesson.questionCount)
}

export async function fetchLessonContent(lesson, signal) {
  const [markdown, quizResult] = await Promise.all([
    fetchNotes(lesson, signal),
    fetchQuiz(lesson, signal),
  ])
  return {
    markdown,
    quiz: quizResult.questions,
    quizStatus: quizResult.status,
    quizError: quizResult.error,
    invalidCount: quizResult.invalidCount,
  }
}

export function slugifyHeading(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[*_`]/g, '')
    .replace(/\$([^$]+)\$/g, '$1')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export function createHeadingIdGenerator() {
  const seen = new Map()
  let counter = 0
  return function nextId(rawText) {
    counter += 1
    const base = slugifyHeading(rawText) || `section-${counter}`
    const count = (seen.get(base) || 0) + 1
    seen.set(base, count)
    return count === 1 ? base : `${base}-${count}`
  }
}

export function extractHeadings(markdown) {
  if (!markdown) return []
  const lines = markdown.split(/\r?\n/)
  const headings = []
  const nextId = createHeadingIdGenerator()
  let inFence = false
  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line)
    if (!match) continue
    const level = match[1].length
    const text = match[2].replace(/[*_`]/g, '').replace(/\$([^$]+)\$/g, '$1').trim()
    const id = nextId(text)
    if (text) {
      headings.push({ level, text, id })
    }
  }
  return headings
}
