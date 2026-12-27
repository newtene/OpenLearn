import { addCalendarDays, getLocalDay } from '@/features/shared/calendar.js'
import { getOwn, hasOwn, isPlainObject, isSafeKey } from '@/features/store/schema.js'

export const FLASHCARDS_STORAGE_KEY = 'newtlearn_flashcards_v1'
export const FLASHCARDS_SCHEMA_VERSION = 1

export const RATINGS = {
  again: { id: 'again', label: 'Again', key: '1', hint: 'This session' },
  hard: { id: 'hard', label: 'Hard', key: '2', hint: '1d' },
  good: { id: 'good', label: 'Good', key: '3', hint: '3d' },
  easy: { id: 'easy', label: 'Easy', key: '4', hint: '7d' },
}

export function createEmptyFlashcardsState() {
  return {
    version: FLASHCARDS_SCHEMA_VERSION,
    // { [cardId]: { rating, stage, dueDay, reps, lapses, hinted, lastRatedAt, lessonId, deckId } }
    cards: {},
    // { [cardId]: true }
    starred: {},
    // { lessonId, deckId, deckNumber, updatedAt } | null
    lastStudied: null,
    // { [localDay]: number }
    dailyReviews: {},
    totalReviewed: 0,
  }
}

export function sanitizeFlashcardsState(raw) {
  if (!isPlainObject(raw)) return createEmptyFlashcardsState()
  const base = createEmptyFlashcardsState()

  if (isPlainObject(raw.cards)) {
    for (const cardId of Object.keys(raw.cards)) {
      if (!isSafeKey(cardId)) continue
      const rec = raw.cards[cardId]
      if (!isPlainObject(rec)) continue
      const rating = ['again', 'hard', 'good', 'easy'].includes(rec.rating) ? rec.rating : 'good'
      const stage = Number.isInteger(rec.stage) ? Math.min(5, Math.max(0, rec.stage)) : 0
      const reps = Number.isInteger(rec.reps) && rec.reps >= 0 ? rec.reps : 0
      const lapses = Number.isInteger(rec.lapses) && rec.lapses >= 0 ? rec.lapses : 0
      base.cards[cardId] = {
        rating,
        stage,
        dueDay: typeof rec.dueDay === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(rec.dueDay) ? rec.dueDay : null,
        reps,
        lapses,
        hinted: Boolean(rec.hinted),
        lastRatedAt: typeof rec.lastRatedAt === 'string' ? rec.lastRatedAt : null,
        lessonId: typeof rec.lessonId === 'string' ? rec.lessonId.slice(0, 200) : '',
        deckId: typeof rec.deckId === 'string' ? rec.deckId.slice(0, 220) : '',
      }
    }
  }

  if (isPlainObject(raw.starred)) {
    for (const cardId of Object.keys(raw.starred)) {
      if (!isSafeKey(cardId)) continue
      if (raw.starred[cardId]) base.starred[cardId] = true
    }
  }

  if (isPlainObject(raw.lastStudied) && typeof raw.lastStudied.lessonId === 'string') {
    base.lastStudied = {
      lessonId: raw.lastStudied.lessonId.slice(0, 200),
      deckId: typeof raw.lastStudied.deckId === 'string' ? raw.lastStudied.deckId.slice(0, 220) : '',
      deckNumber: Number.isInteger(raw.lastStudied.deckNumber) ? raw.lastStudied.deckNumber : 1,
      updatedAt: typeof raw.lastStudied.updatedAt === 'string' ? raw.lastStudied.updatedAt : null,
    }
  }

  if (isPlainObject(raw.dailyReviews)) {
    for (const dayKey of Object.keys(raw.dailyReviews)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dayKey)) continue
      const n = Number(raw.dailyReviews[dayKey])
      if (Number.isFinite(n) && n >= 0) base.dailyReviews[dayKey] = Math.floor(n)
    }
  }

  if (Number.isFinite(Number(raw.totalReviewed)) && Number(raw.totalReviewed) >= 0) {
    base.totalReviewed = Math.floor(Number(raw.totalReviewed))
  }

  return base
}

export function loadFlashcardsState() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createEmptyFlashcardsState()
  }
  try {
    const raw = window.localStorage.getItem(FLASHCARDS_STORAGE_KEY)
    if (!raw) return createEmptyFlashcardsState()
    return sanitizeFlashcardsState(JSON.parse(raw))
  } catch {
    return createEmptyFlashcardsState()
  }
}

export function saveFlashcardsState(state) {
  if (typeof window === 'undefined' || !window.localStorage) return false
  try {
    window.localStorage.setItem(FLASHCARDS_STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

export function computeNextIntervalDays(prevRecord, rating) {
  const prevStage = prevRecord?.stage || 0
  if (rating === 'again') return 0
  if (rating === 'hard') return prevStage >= 2 ? 2 : 1
  if (rating === 'good') {
    if (prevStage <= 0) return 1
    if (prevStage === 1) return 3
    if (prevStage === 2) return 7
    if (prevStage === 3) return 14
    return 28
  }
  // easy
  if (prevStage <= 0) return 4
  if (prevStage === 1) return 7
  if (prevStage === 2) return 14
  return 30
}

export function getIntervalLabel(prevRecord, rating) {
  const days = computeNextIntervalDays(prevRecord, rating)
  if (days <= 0) return 'This session'
  if (days === 1) return '1 day'
  if (days >= 14 && days % 7 === 0) return `${days / 7} wk`
  return `${days} days`
}

export function reduceFlashcardsAction(state, action, { now = new Date() } = {}) {
  const type = action?.type
  if (!type) return state
  const nowIso = now.toISOString()
  const todayKey = getLocalDay(now)

  switch (type) {
    case 'RATE_CARD': {
      const { cardId, rating, hinted = false, lessonId = '', deckId = '', deckNumber = 1 } = action
      if (!isSafeKey(cardId) || !['again', 'hard', 'good', 'easy'].includes(rating)) return state
      const prev = getOwn(state.cards, cardId)
      const prevStage = prev?.stage || 0
      const intervalDays = computeNextIntervalDays(prev, rating)
      const nextStage =
        rating === 'again'
          ? 0
          : rating === 'hard'
            ? Math.max(1, prevStage)
            : rating === 'good'
              ? Math.min(5, prevStage + 1)
              : Math.min(5, prevStage + 2)

      const nextRecord = {
        rating,
        stage: nextStage,
        dueDay: intervalDays === 0 ? todayKey : addCalendarDays(todayKey, intervalDays),
        reps: (prev?.reps || 0) + 1,
        lapses: (prev?.lapses || 0) + (rating === 'again' ? 1 : 0),
        hinted: Boolean(hinted),
        lastRatedAt: nowIso,
        lessonId: lessonId || prev?.lessonId || '',
        deckId: deckId || prev?.deckId || '',
      }

      return {
        ...state,
        cards: { ...state.cards, [cardId]: nextRecord },
        lastStudied: lessonId
          ? { lessonId, deckId: deckId || prev?.deckId || '', deckNumber, updatedAt: nowIso }
          : state.lastStudied,
        dailyReviews: {
          ...state.dailyReviews,
          [todayKey]: (state.dailyReviews?.[todayKey] || 0) + 1,
        },
        totalReviewed: (state.totalReviewed || 0) + 1,
      }
    }

    case 'RESTORE_CARD': {
      const { cardId, prevRecord } = action
      if (!isSafeKey(cardId)) return state
      const nextCards = { ...state.cards }
      if (prevRecord) nextCards[cardId] = prevRecord
      else delete nextCards[cardId]
      const prevDaily = state.dailyReviews?.[todayKey] || 0
      return {
        ...state,
        cards: nextCards,
        dailyReviews: { ...state.dailyReviews, [todayKey]: Math.max(0, prevDaily - 1) },
        totalReviewed: Math.max(0, (state.totalReviewed || 0) - 1),
      }
    }

    case 'TOGGLE_STAR': {
      const { cardId } = action
      if (!isSafeKey(cardId)) return state
      const nextStarred = { ...state.starred }
      if (hasOwn(nextStarred, cardId)) delete nextStarred[cardId]
      else nextStarred[cardId] = true
      return { ...state, starred: nextStarred }
    }

    case 'RESET_DECK': {
      const { deckId } = action
      if (!deckId) return state
      const prefix = `${deckId}::`
      const nextCards = {}
      for (const [key, val] of Object.entries(state.cards)) {
        if (!key.startsWith(prefix) && val?.deckId !== deckId) {
          nextCards[key] = val
        }
      }
      return { ...state, cards: nextCards }
    }

    case 'RESET_CARDS': {
      const { cardIds } = action
      if (!Array.isArray(cardIds) || cardIds.length === 0) return state
      const removeSet = new Set(cardIds)
      const nextCards = {}
      for (const [key, val] of Object.entries(state.cards)) {
        if (!removeSet.has(key)) nextCards[key] = val
      }
      return { ...state, cards: nextCards }
    }

    case 'SET_LAST_STUDIED': {
      const { lessonId, deckId = '', deckNumber = 1 } = action
      if (!lessonId) return state
      return {
        ...state,
        lastStudied: { lessonId, deckId, deckNumber, updatedAt: nowIso },
      }
    }

    default:
      return state
  }
}

export function getDeckProgress(state, deckId, totalCards = 20, now = new Date()) {
  const prefix = `${deckId}::`
  const todayKey = getLocalDay(now)
  let seen = 0
  let mastered = 0
  let again = 0
  let due = 0
  let starred = 0

  for (const key of Object.keys(state?.cards || {})) {
    if (!key.startsWith(prefix)) continue
    const rec = state.cards[key]
    if (!rec) continue
    seen += 1
    if (rec.rating === 'again') again += 1
    else if (rec.rating === 'good' || rec.rating === 'easy') mastered += 1
    if (rec.dueDay && rec.dueDay <= todayKey) due += 1
  }

  for (const key of Object.keys(state?.starred || {})) {
    if (key.startsWith(prefix) && state.starred[key]) starred += 1
  }

  const pct = totalCards > 0 ? Math.min(100, Math.round((mastered / totalCards) * 100)) : 0
  return { seen, mastered, again, due, starred, totalCards, pct }
}

export function getLessonFlashcardProgress(state, decks = [], now = new Date()) {
  let seen = 0
  let mastered = 0
  let again = 0
  let due = 0
  let starred = 0
  let totalCards = 0

  for (const deck of decks) {
    const p = getDeckProgress(state, deck.id, deck.c || 20, now)
    seen += p.seen
    mastered += p.mastered
    again += p.again
    due += p.due
    starred += p.starred
    totalCards += p.totalCards
  }

  const pct = totalCards > 0 ? Math.min(100, Math.round((mastered / totalCards) * 100)) : 0
  return { seen, mastered, again, due, starred, totalCards, deckCount: decks.length, pct }
}
