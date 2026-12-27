import { getLocalDay } from '@/features/shared/calendar.js'
import { getOwn } from '@/features/store/schema.js'

const SUBJECT_ORDER = ['Physics', 'Chemistry', 'Mathematics']

function countDueInMap(reviewMap, todayKey) {
  if (!reviewMap || typeof reviewMap !== 'object') return 0
  let count = 0
  for (const key of Object.keys(reviewMap)) {
    const rec = reviewMap[key]
    if (rec && !rec.retiredAt && rec.dueDay && rec.dueDay <= todayKey) {
      count += 1
    }
  }
  return count
}

function getLessonCheckpointCount(momentumState, lessonId) {
  if (!momentumState || !lessonId) return 0
  const map = getOwn(momentumState.checkpoints, lessonId)
  if (!map || typeof map !== 'object') return 0
  return Object.keys(map).length
}

/**
 * Compute real mastery for a chapter strictly from `newtlearn_progress_v2` snapshot data.
 * Accepts either a chapter object with a `lessons` array OR precomputed chapter stats.
 */
export function computeChapterMastery(chapter, snapshot, todayKey = getLocalDay()) {
  const subject = chapter?.subject || 'Other'
  const chapterName = typeof chapter?.chapter === 'string'
    ? chapter.chapter
    : typeof chapter?.name === 'string'
      ? chapter.name
      : 'General'
  const exam = chapter?.exam || 'JEE'
  const key = chapter?.key || `${exam}::${subject}::${chapterName}`

  let lessonsTotal = 0
  let lessonsRead = 0
  let questionsTotal = 0
  let questionsAnswered = 0
  let questionsCorrect = 0
  let dueCount = 0

  if (Array.isArray(chapter?.lessons)) {
    for (const lesson of chapter.lessons) {
      if (!lesson?.id) continue
      lessonsTotal += 1
      if (getOwn(snapshot?.read, lesson.id)) {
        lessonsRead += 1
      }
      questionsTotal += Math.max(0, Number(lesson.questionCount) || 0)
      const qMap = getOwn(snapshot?.quiz, lesson.id)
      if (qMap && typeof qMap === 'object') {
        const qKeys = Object.keys(qMap)
        questionsAnswered += qKeys.length
        for (const qKey of qKeys) {
          if (qMap[qKey]?.isCorrect) questionsCorrect += 1
        }
      }
      dueCount += countDueInMap(getOwn(snapshot?.reviews, lesson.id), todayKey)
    }
  } else {
    lessonsTotal = Math.max(0, Number(chapter?.lessonsTotal) || 0)
    lessonsRead = Math.max(0, Number(chapter?.lessonsRead) || 0)
    questionsTotal = Math.max(0, Number(chapter?.questionsTotal) || 0)
    questionsAnswered = Math.max(0, Number(chapter?.questionsAnswered) || 0)
    questionsCorrect = Math.max(0, Number(chapter?.questionsCorrect) || 0)
    dueCount = Math.max(0, Number(chapter?.dueCount) || 0)
  }

  const accuracy = questionsAnswered > 0 ? questionsCorrect / questionsAnswered : null

  let masteryPct = 0
  let isMastered = false

  if (lessonsTotal > 0) {
    const readRatio = Math.min(1, lessonsRead / lessonsTotal)
    if (questionsTotal === 0) {
      masteryPct = Math.min(100, Math.round(readRatio * 100))
      isMastered = lessonsRead >= lessonsTotal
    } else {
      const readPart = readRatio * 40
      const attemptPart = Math.min(1, questionsAnswered / questionsTotal) * 40
      const accPart = (questionsAnswered > 0 ? Math.min(1, questionsCorrect / questionsAnswered) : 0) * 20
      masteryPct = Math.min(100, Math.round(readPart + attemptPart + accPart))
      isMastered = lessonsRead >= lessonsTotal && questionsAnswered >= questionsTotal && dueCount === 0
    }
  }

  return {
    key,
    subject,
    chapter: chapterName,
    lessonsRead,
    lessonsTotal,
    questionsAnswered,
    questionsCorrect,
    questionsTotal,
    dueCount,
    accuracy,
    masteryPct,
    isMastered,
  }
}

export function computeAllChapterMastery(snapshot, catalog, todayKey = getLocalDay()) {
  const byKey = {}
  const list = []
  const chapterGroups = new Map()

  const lessons = Array.isArray(catalog?.lessons) ? catalog.lessons : []
  for (const lesson of lessons) {
    const subject = lesson.subject || 'Other'
    const chapterName = lesson.chapter || 'General'
    const exam = lesson.exam || 'JEE'
    const key = `${exam}::${subject}::${chapterName}`
    if (!chapterGroups.has(key)) {
      chapterGroups.set(key, { key, exam, subject, chapter: chapterName, lessons: [] })
    }
    chapterGroups.get(key).lessons.push(lesson)
  }

  for (const group of chapterGroups.values()) {
    const mastery = computeChapterMastery(group, snapshot, todayKey)
    byKey[mastery.key] = mastery
    list.push(mastery)
  }

  list.sort((a, b) => {
    const ia = SUBJECT_ORDER.indexOf(a.subject)
    const ib = SUBJECT_ORDER.indexOf(b.subject)
    if (ia !== -1 && ib !== -1 && ia !== ib) return ia - ib
    if (ia !== -1 && ib === -1) return -1
    if (ia === -1 && ib !== -1) return 1
    if (a.subject !== b.subject) return a.subject.localeCompare(b.subject)
    return a.chapter.localeCompare(b.chapter)
  })

  const totalChapters = list.length
  const masteredCount = list.filter((c) => c.isMastered).length
  const overallPct = totalChapters > 0
    ? Math.round(list.reduce((sum, c) => sum + c.masteryPct, 0) / totalChapters)
    : 0

  return {
    byKey,
    list,
    masteredCount,
    totalChapters,
    overallPct,
  }
}

export function computeSubjectMastery(subjectStats, snapshot, todayKey = getLocalDay()) {
  if (!Array.isArray(subjectStats)) return []
  return subjectStats.map((sub) => {
    const rawChapters = Array.isArray(sub?.chapters) ? sub.chapters : []
    const enrichedChapters = rawChapters.map((ch) => {
      const m = computeChapterMastery(ch, snapshot, todayKey)
      return {
        ...ch,
        masteryPct: m.masteryPct,
        isMastered: m.isMastered,
      }
    })
    const chaptersTotal = enrichedChapters.length
    const masteredChapters = enrichedChapters.filter((c) => c.isMastered).length
    const masteryPct = chaptersTotal > 0
      ? Math.round(enrichedChapters.reduce((sum, c) => sum + c.masteryPct, 0) / chaptersTotal)
      : 0
    return {
      ...sub,
      masteryPct,
      masteredChapters,
      chaptersTotal,
      chapters: enrichedChapters,
    }
  })
}

export { getLessonCheckpointCount }
