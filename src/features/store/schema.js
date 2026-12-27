import { isValidDayKey, isValidIsoTimestamp } from '@/features/shared/calendar.js'
import { DEFAULT_ACCENT, normalizeAccentPreference, normalizeThemePreference } from '@/features/appearance/theme.js'

export const STORAGE_KEY_V1 = 'newtlearn_progress_v1'
export const STORAGE_KEY_V2 = 'newtlearn_progress_v2'
export const SCHEMA_VERSION = 2
export const MAX_NOTE_LENGTH = 500
export const MAX_BACKUP_BYTES = 10 * 1024 * 1024 // 10 MB

const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype'])

export function isSafeKey(key) {
  return typeof key === 'string' && key.length > 0 && key.length <= 240 && !UNSAFE_KEYS.has(key)
}

export function hasOwn(obj, key) {
  return Boolean(obj) && typeof obj === 'object' && Object.prototype.hasOwnProperty.call(obj, key)
}

export function getOwn(obj, key, fallback = undefined) {
  return hasOwn(obj, key) ? obj[key] : fallback
}

export function isPlainObject(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const proto = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

const VALID_PIPER_VOICES = new Set([
  'en_US-amy-low',
  'en_US-amy-medium',
  'en_US-lessac-low',
  'en_US-lessac-medium',
  'en_US-lessac-high',
  'en_US-ryan-low',
  'en_US-ryan-medium',
  'en_US-ryan-high',
  'en_US-joe-medium',
  'en_US-kathleen-low',
  'en_US-kathleen-medium',
  'en_US-kristin-medium',
  'en_GB-alan-low',
  'en_GB-alan-medium',
  'en_GB-cori-medium',
  'en_GB-cori-high',
  'en_GB-alba-medium',
])
const VALID_KITTEN_VOICES = new Set([
  'expr-voice-2-f',
  'expr-voice-2-m',
  'expr-voice-3-f',
  'expr-voice-3-m',
  'expr-voice-4-f',
  'expr-voice-4-m',
  'expr-voice-5-f',
  'expr-voice-5-m',
])
const VALID_SPEECH_ENGINES = new Set(['auto', 'system', 'piper', 'kitten', 'kokoro', 'gemini'])

export const DEFAULT_PREFERENCES = {
  theme: 'system',
  diagramTheme: 'white',
  accent: DEFAULT_ACCENT,
  fontScale: 100,
  measure: 72,
  voiceURI: '',
  kokoroVoice: 'af_heart',
  piperVoice: 'en_US-amy-low',
  kittenVoice: 'expr-voice-2-f',
  geminiVoice: 'Kore',
  geminiModel: 'gemini-3.8-flash-tts',
  speechEngine: 'auto', // 'auto' | 'system' | 'piper' | 'kitten' | 'kokoro' | 'gemini'
  rate: 1,
  equationMode: 'natural',
  followSpeech: true,
  goalDays: null, // null = off, or integer 1..7
  showMascot: true,
  motion: 'system', // 'system' | 'reduced'
  hiddenTasks: {}, // { [localDay]: string[] }
}

export function createEmptySnapshot() {
  return {
    version: SCHEMA_VERSION,
    read: {},
    quiz: {},
    positions: {},
    saved: {},
    reviews: {},
    days: {},
    milestones: {},
    preferences: { ...DEFAULT_PREFERENCES, hiddenTasks: {} },
    migratedFromV1: false,
  }
}

export function sanitizePreferences(raw) {
  const src = isPlainObject(raw) ? raw : {}
  const fontScale = [90, 100, 115, 130].includes(Number(src.fontScale))
    ? Number(src.fontScale)
    : DEFAULT_PREFERENCES.fontScale
  const measure = [60, 72].includes(Number(src.measure))
    ? Number(src.measure)
    : DEFAULT_PREFERENCES.measure
  const rate = [0.75, 1, 1.25, 1.5, 2].includes(Number(src.rate))
    ? Number(src.rate)
    : DEFAULT_PREFERENCES.rate
  const goalDaysRaw = src.goalDays
  const goalDays =
    goalDaysRaw === null || goalDaysRaw === undefined
      ? null
      : Number.isInteger(Number(goalDaysRaw)) && Number(goalDaysRaw) >= 1 && Number(goalDaysRaw) <= 7
        ? Number(goalDaysRaw)
        : null

  const hiddenTasks = {}
  if (isPlainObject(src.hiddenTasks)) {
    for (const dayKey of Object.keys(src.hiddenTasks)) {
      if (!isValidDayKey(dayKey)) continue
      const list = src.hiddenTasks[dayKey]
      if (!Array.isArray(list)) continue
      const clean = list.filter((item) => typeof item === 'string' && item.length > 0 && item.length <= 300)
      if (clean.length > 0) hiddenTasks[dayKey] = Array.from(new Set(clean))
    }
  }

  return {
    theme: normalizeThemePreference(src.theme),
    diagramTheme: src.diagramTheme === 'dark' ? 'dark' : DEFAULT_PREFERENCES.diagramTheme,
    accent: normalizeAccentPreference(src.accent),
    fontScale,
    measure,
    voiceURI: typeof src.voiceURI === 'string' ? src.voiceURI.slice(0, 300) : '',
    kokoroVoice:
      typeof src.kokoroVoice === 'string' && src.kokoroVoice.length <= 64
        ? src.kokoroVoice
        : 'af_heart',
    piperVoice:
      typeof src.piperVoice === 'string' && VALID_PIPER_VOICES.has(src.piperVoice)
        ? src.piperVoice
        : 'en_US-amy-low',
    kittenVoice:
      typeof src.kittenVoice === 'string' && VALID_KITTEN_VOICES.has(src.kittenVoice)
        ? src.kittenVoice
        : 'expr-voice-2-f',
    geminiVoice:
      typeof src.geminiVoice === 'string' && src.geminiVoice.length <= 64
        ? src.geminiVoice
        : 'Kore',
    geminiModel:
      typeof src.geminiModel === 'string' && src.geminiModel.length <= 80
        ? src.geminiModel
        : 'gemini-3.8-flash-tts',
    speechEngine: VALID_SPEECH_ENGINES.has(src.speechEngine)
      ? src.speechEngine
      : 'auto',
    rate,
    equationMode: ['natural', 'detailed', 'skip'].includes(src.equationMode) ? src.equationMode : 'natural',
    followSpeech: typeof src.followSpeech === 'boolean' ? src.followSpeech : true,
    goalDays,
    showMascot: typeof src.showMascot === 'boolean' ? src.showMascot : true,
    motion: src.motion === 'reduced' ? 'reduced' : 'system',
    hiddenTasks,
  }
}

export function normalizeDayBucket(raw) {
  const src = isPlainObject(raw) ? raw : {}
  const readIds = Array.isArray(src.readIds)
    ? Array.from(new Set(src.readIds.filter((x) => typeof x === 'string' && isSafeKey(x))))
    : []
  const answeredPairs = Array.isArray(src.answeredPairs)
    ? Array.from(new Set(src.answeredPairs.filter((x) => typeof x === 'string' && x.length <= 400)))
    : []
  const reviewedPairs = Array.isArray(src.reviewedPairs)
    ? Array.from(new Set(src.reviewedPairs.filter((x) => typeof x === 'string' && x.length <= 400)))
    : []
  return { readIds, answeredPairs, reviewedPairs }
}

export function validateV2Snapshot(raw) {
  const errors = []
  if (!isPlainObject(raw)) {
    return { ok: false, version: null, errors: ['Snapshot must be a JSON object'] }
  }
  if (raw.version !== SCHEMA_VERSION) {
    return {
      ok: false,
      version: typeof raw.version === 'number' ? raw.version : null,
      errors: [`Unsupported schema version: ${String(raw.version)}`],
    }
  }

  const snapshot = createEmptySnapshot()
  snapshot.migratedFromV1 = Boolean(raw.migratedFromV1)

  // read
  if (raw.read !== undefined) {
    if (!isPlainObject(raw.read)) {
      errors.push('read must be an object')
    } else {
      for (const lessonId of Object.keys(raw.read)) {
        if (!isSafeKey(lessonId)) {
          errors.push(`Unsafe key in read: ${lessonId}`)
          continue
        }
        const ts = raw.read[lessonId]
        if (isValidIsoTimestamp(ts)) {
          snapshot.read[lessonId] = new Date(ts).toISOString()
        } else {
          errors.push(`Invalid read timestamp for ${lessonId}`)
        }
      }
    }
  }

  // quiz
  if (raw.quiz !== undefined) {
    if (!isPlainObject(raw.quiz)) {
      errors.push('quiz must be an object')
    } else {
      for (const lessonId of Object.keys(raw.quiz)) {
        if (!isSafeKey(lessonId)) {
          errors.push(`Unsafe key in quiz: ${lessonId}`)
          continue
        }
        const lessonMap = raw.quiz[lessonId]
        if (!isPlainObject(lessonMap)) {
          errors.push(`Invalid quiz entry for ${lessonId}`)
          continue
        }
        const cleanLesson = {}
        for (const qId of Object.keys(lessonMap)) {
          if (!isSafeKey(qId)) {
            errors.push(`Unsafe question key in quiz.${lessonId}: ${qId}`)
            continue
          }
          const rec = lessonMap[qId]
          if (!isPlainObject(rec) || typeof rec.selected !== 'string' || !rec.selected) {
            errors.push(`Invalid quiz record for ${lessonId}/${qId}`)
            continue
          }
          const updatedAt = isValidIsoTimestamp(rec.updatedAt)
            ? new Date(rec.updatedAt).toISOString()
            : new Date(0).toISOString()
          cleanLesson[qId] = {
            selected: rec.selected.slice(0, 64),
            isCorrect: Boolean(rec.isCorrect),
            updatedAt,
            ...(rec.needsValidation ? { needsValidation: true } : {}),
          }
        }
        if (Object.keys(cleanLesson).length > 0) {
          snapshot.quiz[lessonId] = cleanLesson
        }
      }
    }
  }

  // positions
  if (raw.positions !== undefined) {
    if (!isPlainObject(raw.positions)) {
      errors.push('positions must be an object')
    } else {
      for (const lessonId of Object.keys(raw.positions)) {
        if (!isSafeKey(lessonId)) {
          errors.push(`Unsafe key in positions: ${lessonId}`)
          continue
        }
        const pos = raw.positions[lessonId]
        if (!isPlainObject(pos)) {
          errors.push(`Invalid position for ${lessonId}`)
          continue
        }
        const fraction = Number(pos.fraction)
        const clamped = Number.isFinite(fraction) ? Math.min(1, Math.max(0, fraction)) : 0
        const blockIndex = Number.isInteger(pos.blockIndex) && pos.blockIndex >= 0 ? pos.blockIndex : 0
        snapshot.positions[lessonId] = {
          headingId: typeof pos.headingId === 'string' ? pos.headingId.slice(0, 200) : 'top',
          blockIndex,
          fraction: clamped,
          visitedAt: isValidIsoTimestamp(pos.visitedAt)
            ? new Date(pos.visitedAt).toISOString()
            : new Date(0).toISOString(),
          revision: typeof pos.revision === 'string' ? pos.revision.slice(0, 64) : '',
        }
      }
    }
  }

  // saved
  if (raw.saved !== undefined) {
    if (!isPlainObject(raw.saved)) {
      errors.push('saved must be an object')
    } else {
      for (const lessonId of Object.keys(raw.saved)) {
        if (!isSafeKey(lessonId)) {
          errors.push(`Unsafe key in saved: ${lessonId}`)
          continue
        }
        const anchors = raw.saved[lessonId]
        if (!isPlainObject(anchors)) {
          errors.push(`Invalid saved entry for ${lessonId}`)
          continue
        }
        const cleanAnchors = {}
        for (const anchor of Object.keys(anchors)) {
          if (!isSafeKey(anchor)) {
            errors.push(`Unsafe anchor in saved.${lessonId}: ${anchor}`)
            continue
          }
          const rec = anchors[anchor]
          if (!isPlainObject(rec)) {
            errors.push(`Invalid saved anchor record for ${lessonId}#${anchor}`)
            continue
          }
          const note = typeof rec.note === 'string' ? rec.note : ''
          if (note.length > MAX_NOTE_LENGTH) {
            errors.push(`Note exceeds ${MAX_NOTE_LENGTH} characters in ${lessonId}#${anchor}`)
            continue
          }
          cleanAnchors[anchor] = {
            label: typeof rec.label === 'string' ? rec.label.slice(0, 240) : anchor,
            savedAt: isValidIsoTimestamp(rec.savedAt)
              ? new Date(rec.savedAt).toISOString()
              : new Date(0).toISOString(),
            note,
          }
        }
        if (Object.keys(cleanAnchors).length > 0) {
          snapshot.saved[lessonId] = cleanAnchors
        }
      }
    }
  }

  // reviews
  if (raw.reviews !== undefined) {
    if (!isPlainObject(raw.reviews)) {
      errors.push('reviews must be an object')
    } else {
      for (const lessonId of Object.keys(raw.reviews)) {
        if (!isSafeKey(lessonId)) {
          errors.push(`Unsafe key in reviews: ${lessonId}`)
          continue
        }
        const map = raw.reviews[lessonId]
        if (!isPlainObject(map)) {
          errors.push(`Invalid reviews entry for ${lessonId}`)
          continue
        }
        const cleanMap = {}
        for (const qId of Object.keys(map)) {
          if (!isSafeKey(qId)) {
            errors.push(`Unsafe question key in reviews.${lessonId}: ${qId}`)
            continue
          }
          const rec = map[qId]
          if (!isPlainObject(rec)) {
            errors.push(`Invalid review record for ${lessonId}/${qId}`)
            continue
          }
          const stage = Number.isInteger(rec.stage) ? Math.min(4, Math.max(0, rec.stage)) : 0
          const dueDay = rec.dueDay === null ? null : isValidDayKey(rec.dueDay) ? rec.dueDay : null
          cleanMap[qId] = {
            stage,
            dueDay,
            lastAttemptAt: isValidIsoTimestamp(rec.lastAttemptAt)
              ? new Date(rec.lastAttemptAt).toISOString()
              : null,
            lastGradedDay: isValidDayKey(rec.lastGradedDay) ? rec.lastGradedDay : null,
            lastSelected: typeof rec.lastSelected === 'string' ? rec.lastSelected.slice(0, 64) : null,
            revision: typeof rec.revision === 'string' ? rec.revision.slice(0, 64) : '',
            retiredAt: isValidIsoTimestamp(rec.retiredAt)
              ? new Date(rec.retiredAt).toISOString()
              : null,
            ...(rec.needsValidation ? { needsValidation: true } : {}),
          }
        }
        if (Object.keys(cleanMap).length > 0) {
          snapshot.reviews[lessonId] = cleanMap
        }
      }
    }
  }

  // days
  if (raw.days !== undefined) {
    if (!isPlainObject(raw.days)) {
      errors.push('days must be an object')
    } else {
      for (const dayKey of Object.keys(raw.days)) {
        if (!isValidDayKey(dayKey)) {
          errors.push(`Invalid day key in days: ${dayKey}`)
          continue
        }
        snapshot.days[dayKey] = normalizeDayBucket(raw.days[dayKey])
      }
    }
  }

  // milestones
  if (raw.milestones !== undefined) {
    if (!isPlainObject(raw.milestones)) {
      errors.push('milestones must be an object')
    } else {
      for (const mId of Object.keys(raw.milestones)) {
        if (!isSafeKey(mId)) {
          errors.push(`Unsafe key in milestones: ${mId}`)
          continue
        }
        const ts = raw.milestones[mId]
        if (isValidIsoTimestamp(ts)) {
          snapshot.milestones[mId] = new Date(ts).toISOString()
        } else {
          errors.push(`Invalid milestone timestamp for ${mId}`)
        }
      }
    }
  }

  snapshot.preferences = sanitizePreferences(raw.preferences)

  return {
    ok: errors.length === 0,
    version: SCHEMA_VERSION,
    snapshot,
    errors,
  }
}

export function migrateV1ToV2(v1Raw, todayDayKey) {
  const snapshot = createEmptySnapshot()
  if (!isPlainObject(v1Raw)) return snapshot
  snapshot.migratedFromV1 = true

  // Copy valid read timestamps without inventing visits or past streaks.
  if (isPlainObject(v1Raw.read)) {
    for (const lessonId of Object.keys(v1Raw.read)) {
      if (!isSafeKey(lessonId)) continue
      const ts = v1Raw.read[lessonId]
      if (isValidIsoTimestamp(ts)) {
        snapshot.read[lessonId] = new Date(ts).toISOString()
      }
    }
  }

  // Copy valid quiz selections and seed wrong answers due today at stage 0.
  if (isPlainObject(v1Raw.quiz)) {
    for (const lessonId of Object.keys(v1Raw.quiz)) {
      if (!isSafeKey(lessonId)) continue
      const lessonQuiz = v1Raw.quiz[lessonId]
      if (!isPlainObject(lessonQuiz)) continue
      for (const qId of Object.keys(lessonQuiz)) {
        if (!isSafeKey(qId)) continue
        const rec = lessonQuiz[qId]
        if (!isPlainObject(rec) || typeof rec.selected !== 'string' || !rec.selected) continue
        const isCorrect = Boolean(rec.isCorrect)
        const updatedAt = isValidIsoTimestamp(rec.updatedAt)
          ? new Date(rec.updatedAt).toISOString()
          : new Date(0).toISOString()
        snapshot.quiz[lessonId] ||= {}
        snapshot.quiz[lessonId][qId] = {
          selected: rec.selected.slice(0, 64),
          isCorrect,
          updatedAt,
        }
        if (!isCorrect) {
          snapshot.reviews[lessonId] ||= {}
          snapshot.reviews[lessonId][qId] = {
            stage: 0,
            dueDay: todayDayKey,
            lastAttemptAt: updatedAt,
            lastGradedDay: null,
            lastSelected: rec.selected.slice(0, 64),
            revision: '',
            retiredAt: null,
          }
        }
      }
    }
  }

  return snapshot
}

export function validateBackupPayload(rawJsonText) {
  if (typeof rawJsonText !== 'string') {
    return { ok: false, errors: ['Backup content must be text'] }
  }
  const byteSize = new TextEncoder().encode(rawJsonText).length
  if (byteSize > MAX_BACKUP_BYTES) {
    return { ok: false, errors: ['Backup file exceeds 10 MB limit'] }
  }
  let parsed
  try {
    parsed = JSON.parse(rawJsonText)
  } catch {
    return { ok: false, errors: ['Invalid JSON file'] }
  }

  if (!isPlainObject(parsed)) {
    return { ok: false, errors: ['Backup root must be a JSON object'] }
  }

  const candidate = isPlainObject(parsed.snapshot) ? parsed.snapshot : parsed
  const version = candidate.version

  if (version === SCHEMA_VERSION) {
    // Reject unknown keys containing unsafe prototype names anywhere inside
    const hasUnsafe = findUnsafeKey(candidate)
    if (hasUnsafe) {
      return { ok: false, errors: [`Backup contains unsafe key "${hasUnsafe}"`] }
    }
    const result = validateV2Snapshot(candidate)
    if (!result.ok) {
      return { ok: false, errors: result.errors }
    }
    return {
      ok: true,
      exportedAt: isValidIsoTimestamp(parsed.exportedAt) ? parsed.exportedAt : null,
      sourceVersion: SCHEMA_VERSION,
      snapshot: result.snapshot,
    }
  }

  if (version === undefined && (isPlainObject(candidate.read) || isPlainObject(candidate.quiz))) {
    // Support importing legacy v1 backup JSON
    return {
      ok: false,
      isLegacyV1: true,
      errors: ['Legacy v1 backup detected'],
      rawV1: candidate,
    }
  }

  return {
    ok: false,
    errors: [`Unsupported backup version: ${String(version)}`],
  }
}

function findUnsafeKey(value, depth = 0) {
  if (depth > 8 || !value || typeof value !== 'object') return null
  if (Array.isArray(value)) {
    for (const item of value) {
      const hit = findUnsafeKey(item, depth + 1)
      if (hit) return hit
    }
    return null
  }
  for (const key of Object.keys(value)) {
    if (UNSAFE_KEYS.has(key)) return key
    const hit = findUnsafeKey(value[key], depth + 1)
    if (hit) return hit
  }
  return null
}

export function buildExportPayload(snapshot, now = new Date()) {
  return {
    app: 'NewtLearn',
    schemaVersion: SCHEMA_VERSION,
    exportedAt: now.toISOString(),
    snapshot,
  }
}

export function summarizeSnapshotCounts(snapshot, catalog = null) {
  const readIds = Object.keys(snapshot?.read || {})
  const savedCount = Object.values(snapshot?.saved || {}).reduce(
    (sum, anchors) => sum + Object.keys(anchors || {}).length,
    0
  )
  const answeredCount = Object.values(snapshot?.quiz || {}).reduce(
    (sum, qMap) => sum + Object.keys(qMap || {}).length,
    0
  )
  const reviewCount = Object.values(snapshot?.reviews || {}).reduce(
    (sum, qMap) => sum + Object.values(qMap || {}).filter((r) => r && r.dueDay !== null && !r.retiredAt).length,
    0
  )
  const milestoneCount = Object.keys(snapshot?.milestones || {}).length
  const dayCount = Object.keys(snapshot?.days || {}).length

  let unmatchedLessons = 0
  if (catalog?.byId) {
    const allIds = new Set([
      ...readIds,
      ...Object.keys(snapshot?.quiz || {}),
      ...Object.keys(snapshot?.positions || {}),
      ...Object.keys(snapshot?.saved || {}),
      ...Object.keys(snapshot?.reviews || {}),
    ])
    for (const id of allIds) {
      if (!hasOwn(catalog.byId, id)) unmatchedLessons += 1
    }
  }

  return {
    readLessons: readIds.length,
    answeredQuestions: answeredCount,
    savedItems: savedCount,
    pendingReviews: reviewCount,
    milestones: milestoneCount,
    activeDays: dayCount,
    unmatchedLessons,
  }
}
