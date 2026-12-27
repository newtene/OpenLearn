import {
  addCalendarDays,
  getLocalDay,
  getWeekDays,
} from '@/features/shared/calendar.js'
import {
  MAX_NOTE_LENGTH,
  createEmptySnapshot,
  getOwn,
  hasOwn,
  isSafeKey,
  sanitizePreferences,
} from '@/features/store/schema.js'

const STAGE_INTERVALS = [1, 3, 7] // stage 1 -> +1d, stage 2 -> +3d, stage 3 -> +7d, stage 4 -> retire

function cloneDayBucket(days, dayKey) {
  const existing = getOwn(days, dayKey)
  if (!existing) return { readIds: [], answeredPairs: [], reviewedPairs: [] }
  return {
    readIds: [...(existing.readIds || [])],
    answeredPairs: [...(existing.answeredPairs || [])],
    reviewedPairs: [...(existing.reviewedPairs || [])],
  }
}

function addUnique(arr, value) {
  return arr.includes(value) ? arr : [...arr, value]
}

function pairKey(lessonId, questionId) {
  return `${lessonId}::${questionId}`
}

function isDayQualified(bucket) {
  if (!bucket) return false
  return (
    (bucket.readIds?.length || 0) > 0 ||
    (bucket.answeredPairs?.length || 0) > 0 ||
    (bucket.reviewedPairs?.length || 0) > 0
  )
}

/**
 * Computes any newly unlocked journal milestones based on the snapshot and optional catalog.
 * Returns { milestones, newlyEarned } where newlyEarned is an array of { id, label, chapterName? }.
 */
export function evaluateMilestones(snapshot, catalog, nowIso, { quiet = false } = {}) {
  const existing = snapshot.milestones || {}
  const nextMilestones = { ...existing }
  const newlyEarned = []

  const grant = (id, label, chapterName = null) => {
    if (hasOwn(nextMilestones, id)) return
    nextMilestones[id] = nowIso
    if (!quiet) {
      newlyEarned.push({ id, label, ...(chapterName ? { chapterName } : {}) })
    }
  }

  const readIds = Object.keys(snapshot.read || {})
  // 1. First page
  if (readIds.length >= 1) {
    grant('first-page', 'First page')
  }

  // 2. Back on track — first correct graded retry
  let hasCorrectRetry = false
  for (const lessonId of Object.keys(snapshot.reviews || {})) {
    const qMap = snapshot.reviews[lessonId]
    if (!qMap) continue
    for (const qId of Object.keys(qMap)) {
      const rec = qMap[qId]
      if (rec && (rec.stage >= 1 || rec.retiredAt)) {
        hasCorrectRetry = true
        break
      }
    }
    if (hasCorrectRetry) break
  }
  if (hasCorrectRetry) {
    grant('back-on-track', 'Back on track')
  }

  if (catalog?.chapters && Array.isArray(catalog.chapters)) {
    // 3. Chapter explorer — all lessons in one nonempty chapter marked read
    const readSet = new Set(readIds)
    for (const ch of catalog.chapters) {
      if (!ch.lessons || ch.lessons.length === 0) continue
      const allRead = ch.lessons.every((l) => readSet.has(l.id))
      if (allRead) {
        const milestoneId = `chapter-explorer:${ch.key}`
        grant(milestoneId, 'Chapter explorer', ch.chapter)
      }
    }

    // 4. Across the syllabus — one read lesson in each of Physics, Chemistry, Mathematics
    const subjectsRead = new Set()
    for (const id of readIds) {
      const lesson = getOwn(catalog.byId, id)
      if (lesson?.subject) subjectsRead.add(lesson.subject)
    }
    if (
      subjectsRead.has('Physics') &&
      subjectsRead.has('Chemistry') &&
      subjectsRead.has('Mathematics')
    ) {
      grant('across-the-syllabus', 'Across the syllabus')
    }
  }

  // 5. Weekly goal — first week meeting a chosen goal
  const goalDays = snapshot.preferences?.goalDays
  if (Number.isInteger(goalDays) && goalDays >= 1 && goalDays <= 7) {
    const todayKey = getLocalDay(new Date(nowIso))
    const weekDays = getWeekDays(todayKey)
    const activeCount = weekDays.filter((d) => isDayQualified(getOwn(snapshot.days, d))).length
    if (activeCount >= goalDays) {
      grant('weekly-goal', 'Weekly goal')
    }
  }

  return { milestones: nextMilestones, newlyEarned }
}

function pruneHiddenTasks(hiddenTasks, todayKey) {
  if (!hiddenTasks || typeof hiddenTasks !== 'object') return {}
  const kept = {}
  if (hasOwn(hiddenTasks, todayKey) && Array.isArray(hiddenTasks[todayKey])) {
    kept[todayKey] = hiddenTasks[todayKey]
  }
  return kept
}

/**
 * Pure reducer. Returns { state, events, changed }.
 */
export function reduceStudyAction(state, action, { now = new Date(), catalog = null } = {}) {
  const nowIso = now.toISOString()
  const todayKey = getLocalDay(now)
  const type = action?.type
  const events = []

  if (!type) return { state, events, changed: false }

  switch (type) {
    case 'VISIT': {
      const { lessonId, headingId = 'top', blockIndex = 0, fraction = 0, revision = '' } = action
      if (!isSafeKey(lessonId)) return { state, events, changed: false }
      const existing = getOwn(state.positions, lessonId)
      // Preserve an existing deeper position on a fresh visit unless there is no position yet.
      if (existing) {
        return { state, events, changed: false }
      }
      const clamped = Number.isFinite(Number(fraction)) ? Math.min(1, Math.max(0, Number(fraction))) : 0
      const next = {
        ...state,
        positions: {
          ...state.positions,
          [lessonId]: {
            headingId: typeof headingId === 'string' && headingId ? headingId.slice(0, 200) : 'top',
            blockIndex: Number.isInteger(blockIndex) && blockIndex >= 0 ? blockIndex : 0,
            fraction: clamped,
            visitedAt: nowIso,
            revision: typeof revision === 'string' ? revision.slice(0, 64) : '',
          },
        },
      }
      return { state: next, events, changed: true }
    }

    case 'SAVE_POSITION': {
      const { lessonId, headingId = 'top', blockIndex = 0, fraction = 0, revision = '' } = action
      if (!isSafeKey(lessonId)) return { state, events, changed: false }
      const clamped = Number.isFinite(Number(fraction)) ? Math.min(1, Math.max(0, Number(fraction))) : 0
      const nextBlock = Number.isInteger(blockIndex) && blockIndex >= 0 ? blockIndex : 0
      const nextHeading = typeof headingId === 'string' && headingId ? headingId.slice(0, 200) : 'top'
      const nextRevision = typeof revision === 'string' ? revision.slice(0, 64) : ''
      const prev = getOwn(state.positions, lessonId)
      if (
        prev &&
        prev.headingId === nextHeading &&
        prev.blockIndex === nextBlock &&
        Math.abs(prev.fraction - clamped) < 0.01 &&
        prev.revision === nextRevision
      ) {
        return { state, events, changed: false }
      }
      const next = {
        ...state,
        positions: {
          ...state.positions,
          [lessonId]: {
            headingId: nextHeading,
            blockIndex: nextBlock,
            fraction: clamped,
            visitedAt: nowIso,
            revision: nextRevision,
          },
        },
      }
      return { state: next, events, changed: true }
    }

    case 'TOGGLE_READ': {
      const { lessonId, value } = action
      if (!isSafeKey(lessonId)) return { state, events, changed: false }
      const currentlyRead = Boolean(getOwn(state.read, lessonId))
      const targetRead = typeof value === 'boolean' ? value : !currentlyRead
      if (currentlyRead === targetRead) return { state, events, changed: false }

      const nextRead = { ...state.read }
      const nextDays = { ...state.days }

      if (targetRead) {
        nextRead[lessonId] = nowIso
        const bucket = cloneDayBucket(nextDays, todayKey)
        bucket.readIds = addUnique(bucket.readIds, lessonId)
        nextDays[todayKey] = bucket
      } else {
        delete nextRead[lessonId]
      }

      let next = {
        ...state,
        read: nextRead,
        days: nextDays,
      }

      if (targetRead) {
        const { milestones, newlyEarned } = evaluateMilestones(next, catalog, nowIso)
        next = { ...next, milestones }
        if (newlyEarned.length > 0) events.push({ type: 'MILESTONES_EARNED', items: newlyEarned })
      }

      return { state: next, events, changed: true }
    }

    case 'SUBMIT_ANSWER': {
      const { lessonId, questionId, selected, isCorrect, revision = '' } = action
      if (!isSafeKey(lessonId) || !isSafeKey(questionId) || typeof selected !== 'string' || !selected) {
        return { state, events, changed: false }
      }
      const existingLessonQuiz = getOwn(state.quiz, lessonId) || {}
      // Locked first selection — ignore duplicate submissions
      if (hasOwn(existingLessonQuiz, questionId)) {
        return { state, events, changed: false }
      }

      const correct = Boolean(isCorrect)
      const nextQuiz = {
        ...state.quiz,
        [lessonId]: {
          ...existingLessonQuiz,
          [questionId]: {
            selected: selected.slice(0, 64),
            isCorrect: correct,
            updatedAt: nowIso,
          },
        },
      }

      // Seed review due today at stage 0 on incorrect first answer.
      // Never clear an existing pending retry on ordinary practice.
      let nextReviews = state.reviews
      if (!correct) {
        const existingLessonReviews = getOwn(state.reviews, lessonId) || {}
        if (!hasOwn(existingLessonReviews, questionId)) {
          nextReviews = {
            ...state.reviews,
            [lessonId]: {
              ...existingLessonReviews,
              [questionId]: {
                stage: 0,
                dueDay: todayKey,
                lastAttemptAt: nowIso,
                lastGradedDay: null,
                lastSelected: selected.slice(0, 64),
                revision: typeof revision === 'string' ? revision.slice(0, 64) : '',
                retiredAt: null,
              },
            },
          }
        }
      }

      const bucket = cloneDayBucket(state.days, todayKey)
      bucket.answeredPairs = addUnique(bucket.answeredPairs, pairKey(lessonId, questionId))
      const nextDays = { ...state.days, [todayKey]: bucket }

      let next = {
        ...state,
        quiz: nextQuiz,
        reviews: nextReviews,
        days: nextDays,
      }

      const { milestones, newlyEarned } = evaluateMilestones(next, catalog, nowIso)
      next = { ...next, milestones }
      if (newlyEarned.length > 0) events.push({ type: 'MILESTONES_EARNED', items: newlyEarned })

      return { state: next, events, changed: true }
    }

    case 'RESET_QUIZ': {
      const { lessonId } = action
      if (!isSafeKey(lessonId)) return { state, events, changed: false }
      if (!hasOwn(state.quiz, lessonId)) return { state, events, changed: false }
      const nextQuiz = { ...state.quiz }
      delete nextQuiz[lessonId]
      // Preserves review history, saved notes, and earned milestones.
      return { state: { ...state, quiz: nextQuiz }, events, changed: true }
    }

    case 'SUBMIT_REVIEW': {
      const { lessonId, questionId, selected, isCorrect, revision = '', extraPractice = false } = action
      if (!isSafeKey(lessonId) || !isSafeKey(questionId) || typeof selected !== 'string' || !selected) {
        return { state, events, changed: false }
      }
      if (extraPractice) {
        return { state, events, changed: false }
      }
      const lessonReviews = getOwn(state.reviews, lessonId) || {}
      const existing = getOwn(lessonReviews, questionId)
      if (!existing || existing.retiredAt || !existing.dueDay) {
        return { state, events, changed: false }
      }
      // Guard: one graded retry per question per local day
      if (existing.lastGradedDay === todayKey) {
        return { state, events, changed: false }
      }
      // Guard: only allow grading items due on or before today
      if (existing.dueDay > todayKey) {
        return { state, events, changed: false }
      }

      const correct = Boolean(isCorrect)
      let nextRecord
      if (correct) {
        const nextStage = existing.stage + 1
        if (nextStage >= 4) {
          nextRecord = {
            ...existing,
            stage: 4,
            dueDay: null,
            retiredAt: nowIso,
            lastAttemptAt: nowIso,
            lastGradedDay: todayKey,
            lastSelected: selected.slice(0, 64),
            revision: revision || existing.revision || '',
          }
        } else {
          const interval = STAGE_INTERVALS[nextStage - 1] || 1
          nextRecord = {
            ...existing,
            stage: nextStage,
            dueDay: addCalendarDays(todayKey, interval),
            retiredAt: null,
            lastAttemptAt: nowIso,
            lastGradedDay: todayKey,
            lastSelected: selected.slice(0, 64),
            revision: revision || existing.revision || '',
          }
        }
      } else {
        // Wrong retry returns to stage 0 due tomorrow.
        nextRecord = {
          ...existing,
          stage: 0,
          dueDay: addCalendarDays(todayKey, 1),
          retiredAt: null,
          lastAttemptAt: nowIso,
          lastGradedDay: todayKey,
          lastSelected: selected.slice(0, 64),
          revision: revision || existing.revision || '',
        }
      }

      const nextReviews = {
        ...state.reviews,
        [lessonId]: {
          ...lessonReviews,
          [questionId]: nextRecord,
        },
      }

      const bucket = cloneDayBucket(state.days, todayKey)
      bucket.reviewedPairs = addUnique(bucket.reviewedPairs, pairKey(lessonId, questionId))
      const nextDays = { ...state.days, [todayKey]: bucket }

      let next = {
        ...state,
        reviews: nextReviews,
        days: nextDays,
      }

      const { milestones, newlyEarned } = evaluateMilestones(next, catalog, nowIso)
      next = { ...next, milestones }
      if (newlyEarned.length > 0) events.push({ type: 'MILESTONES_EARNED', items: newlyEarned })

      return { state: next, events, changed: true }
    }

    case 'TOGGLE_SAVE': {
      const { lessonId, anchor = 'top', label = '', note = '', forceValue } = action
      if (!isSafeKey(lessonId) || !isSafeKey(anchor)) return { state, events, changed: false }
      const existingLesson = getOwn(state.saved, lessonId) || {}
      const currentlySaved = hasOwn(existingLesson, anchor)
      const shouldSave = typeof forceValue === 'boolean' ? forceValue : !currentlySaved

      if (shouldSave === currentlySaved && !shouldSave) {
        return { state, events, changed: false }
      }

      const nextSaved = { ...state.saved }
      if (shouldSave) {
        const cleanNote = String(note || '').slice(0, MAX_NOTE_LENGTH)
        nextSaved[lessonId] = {
          ...existingLesson,
          [anchor]: {
            label: String(label || (anchor === 'top' ? 'Whole lesson' : anchor)).slice(0, 240),
            savedAt: currentlySaved ? existingLesson[anchor].savedAt : nowIso,
            note: currentlySaved && note === '' ? existingLesson[anchor].note || '' : cleanNote,
          },
        }
      } else {
        const copy = { ...existingLesson }
        delete copy[anchor]
        if (Object.keys(copy).length === 0) {
          delete nextSaved[lessonId]
        } else {
          nextSaved[lessonId] = copy
        }
      }

      return { state: { ...state, saved: nextSaved }, events, changed: true }
    }

    case 'RESTORE_SAVE': {
      const { lessonId, anchor, entry } = action
      if (!isSafeKey(lessonId) || !isSafeKey(anchor) || !entry) {
        return { state, events, changed: false }
      }
      const existingLesson = getOwn(state.saved, lessonId) || {}
      const nextSaved = {
        ...state.saved,
        [lessonId]: {
          ...existingLesson,
          [anchor]: {
            label: String(entry.label || anchor).slice(0, 240),
            savedAt: entry.savedAt || nowIso,
            note: String(entry.note || '').slice(0, MAX_NOTE_LENGTH),
          },
        },
      }
      return { state: { ...state, saved: nextSaved }, events, changed: true }
    }

    case 'EDIT_NOTE': {
      const { lessonId, anchor = 'top', note = '' } = action
      if (!isSafeKey(lessonId) || !isSafeKey(anchor)) return { state, events, changed: false }
      const existingLesson = getOwn(state.saved, lessonId)
      if (!existingLesson || !hasOwn(existingLesson, anchor)) {
        return { state, events, changed: false }
      }
      const cleanNote = String(note || '').slice(0, MAX_NOTE_LENGTH)
      if (existingLesson[anchor].note === cleanNote) return { state, events, changed: false }
      return {
        state: {
          ...state,
          saved: {
            ...state.saved,
            [lessonId]: {
              ...existingLesson,
              [anchor]: {
                ...existingLesson[anchor],
                note: cleanNote,
              },
            },
          },
        },
        events,
        changed: true,
      }
    }

    case 'SET_PREFERENCE': {
      const { key, value } = action
      const allowed = new Set([
        'theme',
        'diagramTheme',
        'accent',
        'fontScale',
        'measure',
        'voiceURI',
        'kokoroVoice',
        'piperVoice',
        'kittenVoice',
        'geminiVoice',
        'geminiModel',
        'speechEngine',
        'rate',
        'equationMode',
        'followSpeech',
        'goalDays',
        'showMascot',
        'motion',
      ])
      if (!allowed.has(key)) return { state, events, changed: false }
      const nextPrefs = sanitizePreferences({ ...state.preferences, [key]: value })
      let next = { ...state, preferences: nextPrefs }
      if (key === 'goalDays') {
        const { milestones, newlyEarned } = evaluateMilestones(next, catalog, nowIso)
        next = { ...next, milestones }
        if (newlyEarned.length > 0) events.push({ type: 'MILESTONES_EARNED', items: newlyEarned })
      }
      return { state: next, events, changed: true }
    }

    case 'RESTORE_APPEARANCE_DEFAULTS': {
      const nextPrefs = sanitizePreferences({
        ...state.preferences,
        theme: 'system',
        diagramTheme: 'white',
        accent: 'blue',
        fontScale: 100,
        measure: 72,
        showMascot: true,
        motion: 'system',
      })
      return { state: { ...state, preferences: nextPrefs }, events, changed: true }
    }

    case 'HIDE_TASK_FOR_TODAY': {
      const { taskKey } = action
      if (typeof taskKey !== 'string' || !taskKey) return { state, events, changed: false }
      const pruned = pruneHiddenTasks(state.preferences?.hiddenTasks, todayKey)
      const list = addUnique(pruned[todayKey] || [], taskKey.slice(0, 300))
      return {
        state: {
          ...state,
          preferences: {
            ...state.preferences,
            hiddenTasks: { [todayKey]: list },
          },
        },
        events,
        changed: true,
      }
    }

    case 'FLAG_REVIEW_REVISION': {
      const { lessonId, questionId } = action
      if (!isSafeKey(lessonId) || !isSafeKey(questionId)) return { state, events, changed: false }
      const lessonReviews = getOwn(state.reviews, lessonId)
      const existing = getOwn(lessonReviews, questionId)
      if (!existing || existing.needsValidation) return { state, events, changed: false }
      return {
        state: {
          ...state,
          reviews: {
            ...state.reviews,
            [lessonId]: {
              ...lessonReviews,
              [questionId]: { ...existing, needsValidation: true },
            },
          },
        },
        events,
        changed: true,
      }
    }

    case 'SYNC_MILESTONES_QUIET': {
      if (!catalog) return { state, events, changed: false }
      const { milestones } = evaluateMilestones(state, catalog, nowIso, { quiet: true })
      const prevKeys = Object.keys(state.milestones || {}).length
      const nextKeys = Object.keys(milestones).length
      if (prevKeys === nextKeys) return { state, events, changed: false }
      return { state: { ...state, milestones }, events, changed: true }
    }

    case 'IMPORT_SNAPSHOT': {
      if (!action.snapshot) return { state, events, changed: false }
      return { state: action.snapshot, events, changed: true }
    }

    case 'CLEAR_DATA': {
      const preserveAppearance = Boolean(action.preserveAppearance)
      const fresh = createEmptySnapshot()
      if (preserveAppearance) {
        fresh.preferences = sanitizePreferences({
          theme: state.preferences?.theme,
          diagramTheme: state.preferences?.diagramTheme,
          accent: state.preferences?.accent,
          fontScale: state.preferences?.fontScale,
          measure: state.preferences?.measure,
          showMascot: state.preferences?.showMascot,
          motion: state.preferences?.motion,
        })
      }
      return { state: fresh, events, changed: true }
    }

    default:
      return { state, events, changed: false }
  }
}
