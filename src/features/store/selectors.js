import { getLocalDay, getWeekDays } from '@/features/shared/calendar.js'
import { getOwn, hasOwn } from '@/features/store/schema.js'

const SUBJECT_ORDER = ['Physics', 'Chemistry', 'Mathematics']

function isActiveDay(bucket) {
  if (!bucket) return false
  return (
    (bucket.readIds?.length || 0) > 0 ||
    (bucket.answeredPairs?.length || 0) > 0 ||
    (bucket.reviewedPairs?.length || 0) > 0
  )
}

export function getLessonStats(snapshot, lesson) {
  if (!lesson) {
    return {
      isRead: false,
      readAt: null,
      answered: 0,
      correct: 0,
      incorrect: 0,
      totalQuestions: 0,
      quizComplete: false,
      accuracy: null,
      hasPosition: false,
      position: null,
      dueCount: 0,
      isSaved: false,
    }
  }
  const readAt = getOwn(snapshot?.read, lesson.id, null)
  const isRead = Boolean(readAt)
  const quizMap = getOwn(snapshot?.quiz, lesson.id) || {}
  const quizKeys = Object.keys(quizMap)
  const answered = quizKeys.length
  const correct = quizKeys.filter((k) => Boolean(quizMap[k]?.isCorrect)).length
  const incorrect = answered - correct
  const totalQuestions = Math.max(0, Number(lesson.questionCount) || 0)
  const quizComplete = totalQuestions > 0 && answered >= totalQuestions
  const accuracy = answered > 0 ? correct / answered : null
  const position = getOwn(snapshot?.positions, lesson.id, null)
  const hasPosition = Boolean(position)
  const savedAnchors = getOwn(snapshot?.saved, lesson.id)
  const isSaved = Boolean(savedAnchors && Object.keys(savedAnchors).length > 0)

  const todayKey = getLocalDay()
  const reviewMap = getOwn(snapshot?.reviews, lesson.id) || {}
  const dueCount = Object.values(reviewMap).filter(
    (r) => r && !r.retiredAt && r.dueDay && r.dueDay <= todayKey
  ).length

  return {
    isRead,
    readAt,
    answered,
    correct,
    incorrect,
    totalQuestions,
    quizComplete,
    accuracy,
    hasPosition,
    position,
    dueCount,
    isSaved,
  }
}

export function getDue(snapshot, catalog = null, now = new Date(), subjectFilter = 'All') {
  const todayKey = getLocalDay(now)
  const due = []
  let upcomingDueDay = null
  const reviews = snapshot?.reviews || {}

  for (const lessonId of Object.keys(reviews)) {
    const lesson = catalog?.byId ? getOwn(catalog.byId, lessonId, null) : null
    if (catalog?.byId && !lesson) continue // exclude orphaned records from active totals
    if (subjectFilter && subjectFilter !== 'All' && lesson?.subject !== subjectFilter) continue

    const qMap = reviews[lessonId]
    if (!qMap) continue
    for (const questionId of Object.keys(qMap)) {
      const rec = qMap[questionId]
      if (!rec || rec.retiredAt || !rec.dueDay) continue
      if (rec.dueDay <= todayKey) {
        due.push({
          lessonId,
          questionId,
          lesson,
          stage: rec.stage || 0,
          dueDay: rec.dueDay,
          lastAttemptAt: rec.lastAttemptAt || null,
          lastGradedDay: rec.lastGradedDay || null,
          needsValidation: Boolean(rec.needsValidation),
          orderIndex: lesson?._globalOrder ?? Number.MAX_SAFE_INTEGER,
        })
      } else if (!upcomingDueDay || rec.dueDay < upcomingDueDay) {
        upcomingDueDay = rec.dueDay
      }
    }
  }

  due.sort((a, b) => {
    if (a.dueDay !== b.dueDay) return a.dueDay.localeCompare(b.dueDay)
    return a.orderIndex - b.orderIndex
  })

  return {
    due,
    dueCount: due.length,
    upcomingDueDay,
    todayKey,
  }
}

export function getSubjectStats(snapshot, catalog, now = new Date()) {
  if (!catalog?.lessons) return []
  const todayKey = getLocalDay(now)
  const map = new Map()

  for (const lesson of catalog.lessons) {
    const subject = lesson.subject || 'Other'
    if (!map.has(subject)) {
      map.set(subject, {
        subject,
        lessonsTotal: 0,
        lessonsRead: 0,
        questionsTotal: 0,
        questionsAnswered: 0,
        questionsCorrect: 0,
        dueCount: 0,
        chapters: new Map(),
      })
    }
    const sub = map.get(subject)
    const chapterKey = `${lesson.exam || 'JEE'}::${subject}::${lesson.chapter || 'General'}`
    if (!sub.chapters.has(chapterKey)) {
      sub.chapters.set(chapterKey, {
        key: chapterKey,
        exam: lesson.exam || 'JEE',
        subject,
        chapter: lesson.chapter || 'General',
        lessonsTotal: 0,
        lessonsRead: 0,
        questionsTotal: 0,
        questionsAnswered: 0,
        questionsCorrect: 0,
        dueCount: 0,
      })
    }
    const ch = sub.chapters.get(chapterKey)

    const isRead = Boolean(getOwn(snapshot?.read, lesson.id))
    const qTotal = Math.max(0, Number(lesson.questionCount) || 0)
    const qMap = getOwn(snapshot?.quiz, lesson.id) || {}
    const qKeys = Object.keys(qMap)
    const qAnswered = qKeys.length
    const qCorrect = qKeys.filter((k) => Boolean(qMap[k]?.isCorrect)).length
    const rMap = getOwn(snapshot?.reviews, lesson.id) || {}
    const dueCount = Object.values(rMap).filter(
      (r) => r && !r.retiredAt && r.dueDay && r.dueDay <= todayKey
    ).length

    sub.lessonsTotal += 1
    ch.lessonsTotal += 1
    if (isRead) {
      sub.lessonsRead += 1
      ch.lessonsRead += 1
    }
    sub.questionsTotal += qTotal
    ch.questionsTotal += qTotal
    sub.questionsAnswered += qAnswered
    ch.questionsAnswered += qAnswered
    sub.questionsCorrect += qCorrect
    ch.questionsCorrect += qCorrect
    sub.dueCount += dueCount
    ch.dueCount += dueCount
  }

  return Array.from(map.values())
    .sort((a, b) => {
      const ia = SUBJECT_ORDER.indexOf(a.subject)
      const ib = SUBJECT_ORDER.indexOf(b.subject)
      if (ia !== -1 && ib !== -1) return ia - ib
      if (ia !== -1) return -1
      if (ib !== -1) return 1
      return a.subject.localeCompare(b.subject)
    })
    .map((sub) => ({
      ...sub,
      accuracy: sub.questionsAnswered > 0 ? sub.questionsCorrect / sub.questionsAnswered : null,
      chapters: Array.from(sub.chapters.values()).map((ch) => ({
        ...ch,
        accuracy: ch.questionsAnswered > 0 ? ch.questionsCorrect / ch.questionsAnswered : null,
      })),
    }))
}

export function getWeek(snapshot, now = new Date()) {
  const todayKey = getLocalDay(now)
  const weekDays = getWeekDays(todayKey)
  const goalDays = snapshot?.preferences?.goalDays ?? null
  const days = weekDays.map((dayKey, index) => {
    const bucket = getOwn(snapshot?.days, dayKey)
    return {
      dayKey,
      index,
      active: isActiveDay(bucket),
      isToday: dayKey === todayKey,
      isFuture: dayKey > todayKey,
      readCount: bucket?.readIds?.length || 0,
      answeredCount: bucket?.answeredPairs?.length || 0,
      reviewedCount: bucket?.reviewedPairs?.length || 0,
    }
  })
  const activeCount = days.filter((d) => d.active).length
  const metGoal = Number.isInteger(goalDays) && activeCount >= goalDays
  return {
    todayKey,
    days,
    activeCount,
    goalDays,
    metGoal,
    hasGoal: Number.isInteger(goalDays) && goalDays >= 1 && goalDays <= 7,
  }
}

export function getSaved(snapshot, catalog = null) {
  const items = []
  const saved = snapshot?.saved || {}
  for (const lessonId of Object.keys(saved)) {
    const anchors = saved[lessonId]
    if (!anchors) continue
    const lesson = catalog?.byId ? getOwn(catalog.byId, lessonId, null) : null
    for (const anchor of Object.keys(anchors)) {
      const rec = anchors[anchor]
      if (!rec) continue
      items.push({
        key: `${lessonId}::${anchor}`,
        lessonId,
        anchor,
        label: rec.label || (anchor === 'top' ? 'Whole lesson' : anchor),
        savedAt: rec.savedAt || '',
        note: rec.note || '',
        lesson,
        missing: Boolean(catalog?.byId && !lesson),
        subject: lesson?.subject || 'Other',
        chapter: lesson?.chapter || 'General',
        lessonTitle: lesson?.title || lessonId,
      })
    }
  }
  items.sort((a, b) => String(b.savedAt).localeCompare(String(a.savedAt)))
  return items
}

export function getResume(snapshot, catalog) {
  if (!catalog?.byId) return null
  const candidates = []

  for (const lessonId of Object.keys(snapshot?.positions || {})) {
    const lesson = getOwn(catalog.byId, lessonId)
    if (!lesson) continue
    const pos = snapshot.positions[lessonId]
    candidates.push({
      lesson,
      kind: 'position',
      timestamp: pos.visitedAt || '',
      position: pos,
    })
  }

  for (const lessonId of Object.keys(snapshot?.quiz || {})) {
    const lesson = getOwn(catalog.byId, lessonId)
    if (!lesson) continue
    const qMap = snapshot.quiz[lessonId]
    let latestQuizAt = ''
    for (const qId of Object.keys(qMap || {})) {
      const ts = qMap[qId]?.updatedAt || ''
      if (ts > latestQuizAt) latestQuizAt = ts
    }
    if (latestQuizAt) {
      candidates.push({
        lesson,
        kind: 'quiz',
        timestamp: latestQuizAt,
        position: getOwn(snapshot?.positions, lessonId, null),
      })
    }
  }

  if (candidates.length === 0) {
    // Fallback to legacy read timestamp when no visits/answers exist
    let bestRead = null
    for (const lessonId of Object.keys(snapshot?.read || {})) {
      const lesson = getOwn(catalog.byId, lessonId)
      if (!lesson) continue
      const ts = snapshot.read[lessonId] || ''
      if (!bestRead || ts > bestRead.timestamp) {
        bestRead = { lesson, kind: 'read', timestamp: ts, position: null }
      }
    }
    return bestRead
  }

  candidates.sort((a, b) => String(b.timestamp).localeCompare(String(a.timestamp)))
  return candidates[0]
}

export function hasAnyActivity(snapshot) {
  if (!snapshot) return false
  return (
    Object.keys(snapshot.read || {}).length > 0 ||
    Object.keys(snapshot.quiz || {}).length > 0 ||
    Object.keys(snapshot.positions || {}).length > 0 ||
    Object.keys(snapshot.saved || {}).length > 0 ||
    Object.keys(snapshot.reviews || {}).length > 0
  )
}

export function isQuestionAnswered(snapshot, lessonId, questionId) {
  const map = getOwn(snapshot?.quiz, lessonId)
  return Boolean(map && hasOwn(map, questionId))
}
