export const SUBJECT_ORDER = ['Physics', 'Chemistry', 'Mathematics']

export function makeChapterKey(exam, subject, chapter) {
  return `${exam || 'JEE'}::${subject || 'Other'}::${chapter || 'General'}`
}

export function sortSubjectNames(names) {
  return [...names].sort((a, b) => {
    const ia = SUBJECT_ORDER.indexOf(a)
    const ib = SUBJECT_ORDER.indexOf(b)
    if (ia !== -1 && ib !== -1) return ia - ib
    if (ia !== -1) return -1
    if (ib !== -1) return 1
    return a.localeCompare(b)
  })
}

export function buildCatalogIndex(rawLessons = []) {
  const safeList = Array.isArray(rawLessons) ? rawLessons : []
  const byId = Object.create(null)
  const chapterMap = new Map()
  const subjectChaptersMap = new Map()

  // Group preserving first-seen chapter order and numeric lesson order with original index tie-break.
  const indexed = safeList.map((lesson, originalIndex) => ({
    ...lesson,
    exam: lesson.exam || 'JEE',
    subject: lesson.subject || 'Other',
    chapter: lesson.chapter || 'General',
    _originalIndex: originalIndex,
    _chapterKey: makeChapterKey(lesson.exam, lesson.subject, lesson.chapter),
  }))

  for (const item of indexed) {
    if (!chapterMap.has(item._chapterKey)) {
      chapterMap.set(item._chapterKey, {
        key: item._chapterKey,
        exam: item.exam,
        subject: item.subject,
        chapter: item.chapter,
        firstSeen: item._originalIndex,
        lessons: [],
      })
    }
    chapterMap.get(item._chapterKey).lessons.push(item)
  }

  for (const ch of chapterMap.values()) {
    ch.lessons.sort((a, b) => {
      const oa = Number.isFinite(Number(a.order)) ? Number(a.order) : Number.MAX_SAFE_INTEGER
      const ob = Number.isFinite(Number(b.order)) ? Number(b.order) : Number.MAX_SAFE_INTEGER
      if (oa !== ob) return oa - ob
      return a._originalIndex - b._originalIndex
    })
    ch.questionCount = ch.lessons.reduce((sum, l) => sum + (Number(l.questionCount) || 0), 0)
    if (!subjectChaptersMap.has(ch.subject)) {
      subjectChaptersMap.set(ch.subject, [])
    }
    subjectChaptersMap.get(ch.subject).push(ch)
  }

  const subjects = sortSubjectNames(Array.from(subjectChaptersMap.keys()))
  const orderedChapters = []
  const orderedLessons = []
  const byChapterKey = Object.create(null)
  const lessonChapterPos = Object.create(null)

  let globalOrder = 0
  for (const subject of subjects) {
    const chList = subjectChaptersMap.get(subject) || []
    // Preserve first-seen chapter order within each subject
    chList.sort((a, b) => a.firstSeen - b.firstSeen)
    for (let cIdx = 0; cIdx < chList.length; cIdx += 1) {
      const ch = chList[cIdx]
      ch.subjectIndex = cIdx
      ch.nextChapter = cIdx + 1 < chList.length ? chList[cIdx + 1] : null
      ch.prevChapter = cIdx > 0 ? chList[cIdx - 1] : null
      byChapterKey[ch.key] = ch
      orderedChapters.push(ch)

      for (let lIdx = 0; lIdx < ch.lessons.length; lIdx += 1) {
        const lesson = ch.lessons[lIdx]
        lesson._globalOrder = globalOrder
        lesson._chapterIndex = lIdx
        lesson._chapterLength = ch.lessons.length
        globalOrder += 1
        byId[lesson.id] = lesson
        orderedLessons.push(lesson)
        lessonChapterPos[lesson.id] = { chapter: ch, index: lIdx }
      }
    }
  }

  // Build plain-object-safe summary for next/prev chapter links without circular references.
  const chapterMeta = (ch) =>
    ch
      ? {
          key: ch.key,
          exam: ch.exam,
          subject: ch.subject,
          chapter: ch.chapter,
          lessonCount: ch.lessons.length,
          questionCount: ch.questionCount,
          firstLessonId: ch.lessons[0]?.id || null,
        }
      : null

  function neighbors(lessonId) {
    const pos = lessonChapterPos[lessonId]
    if (!pos) {
      return {
        prev: null,
        next: null,
        chapter: null,
        index: -1,
        total: 0,
        nextChapter: null,
        prevChapter: null,
      }
    }
    const { chapter, index } = pos
    return {
      prev: index > 0 ? chapter.lessons[index - 1] : null,
      next: index + 1 < chapter.lessons.length ? chapter.lessons[index + 1] : null,
      chapter: chapterMeta(chapter),
      index,
      total: chapter.lessons.length,
      nextChapter: chapterMeta(chapter.nextChapter),
      prevChapter: chapterMeta(chapter.prevChapter),
    }
  }

  function getChapter(key) {
    return byChapterKey[key] || null
  }

  function getSubjectChapters(subject) {
    return subjectChaptersMap.get(subject) || []
  }

  const totalQuestions = orderedLessons.reduce((sum, l) => sum + (Number(l.questionCount) || 0), 0)

  return {
    lessons: orderedLessons,
    byId,
    chapters: orderedChapters,
    byChapterKey,
    subjects,
    totalLessons: orderedLessons.length,
    totalChapters: orderedChapters.length,
    totalQuestions,
    neighbors,
    getChapter,
    getSubjectChapters,
  }
}

export function validateQuizQuestions(rawQuiz, expectedCount = null) {
  if (!Array.isArray(rawQuiz)) {
    return {
      status: 'invalid',
      questions: [],
      invalidCount: 0,
      error: 'Quiz data must be an array.',
    }
  }

  const seenIds = new Set()
  const validQuestions = []
  let invalidCount = 0
  const issues = []

  for (let i = 0; i < rawQuiz.length; i += 1) {
    const q = rawQuiz[i]
    if (!q || typeof q !== 'object') {
      invalidCount += 1
      issues.push(`Question ${i + 1} is not an object`)
      continue
    }
    const id = typeof q.id === 'string' && q.id.trim() ? q.id.trim() : ''
    if (!id) {
      invalidCount += 1
      issues.push(`Question ${i + 1} missing id`)
      continue
    }
    if (seenIds.has(id)) {
      invalidCount += 1
      issues.push(`Duplicate question id "${id}"`)
      continue
    }
    seenIds.add(id)

    if (!Array.isArray(q.options) || q.options.length < 2) {
      invalidCount += 1
      issues.push(`Question "${id}" has invalid options`)
      continue
    }

    const optIds = new Set()
    let badOpt = false
    for (const opt of q.options) {
      if (!opt || typeof opt !== 'object' || typeof opt.id !== 'string' || !opt.id.trim()) {
        badOpt = true
        break
      }
      if (optIds.has(opt.id)) {
        badOpt = true
        break
      }
      optIds.add(opt.id)
    }
    if (badOpt) {
      invalidCount += 1
      issues.push(`Question "${id}" has malformed or duplicate option ids`)
      continue
    }

    if (!q.answer || !optIds.has(String(q.answer))) {
      invalidCount += 1
      issues.push(`Question "${id}" answer not present in options`)
      continue
    }

    validQuestions.push(q)
  }

  if (rawQuiz.length === 0) {
    if (Number(expectedCount) > 0) {
      return {
        status: 'invalid',
        questions: [],
        invalidCount: 0,
        error: 'Quiz file is empty.',
        issues,
      }
    }
    return {
      status: 'absent',
      questions: [],
      invalidCount: 0,
      error: '',
      issues,
    }
  }

  if (validQuestions.length === 0) {
    return {
      status: 'invalid',
      questions: [],
      invalidCount,
      error: issues[0] || 'Quiz questions failed validation.',
      issues,
    }
  }

  return {
    status: 'ready',
    questions: validQuestions,
    invalidCount,
    countMismatch: Number.isFinite(Number(expectedCount)) && Number(expectedCount) !== rawQuiz.length,
    error: '',
    issues,
  }
}

export function validateManifestArray(data) {
  if (!Array.isArray(data)) {
    throw new Error('Invalid manifest format: expected an array')
  }
  const seen = new Set()
  const required = ['id', 'title', 'notesPath']
  const clean = []
  for (let i = 0; i < data.length; i += 1) {
    const entry = data[i]
    if (!entry || typeof entry !== 'object') {
      throw new Error(`Invalid manifest entry at index ${i}`)
    }
    for (const key of required) {
      if (typeof entry[key] !== 'string' || !entry[key].trim()) {
        throw new Error(`Manifest entry at index ${i} missing "${key}"`)
      }
    }
    if (seen.has(entry.id)) {
      throw new Error(`Duplicate lesson ID in manifest: "${entry.id}"`)
    }
    seen.add(entry.id)
    clean.push(entry)
  }
  return clean
}
