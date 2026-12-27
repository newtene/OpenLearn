import { getLocalDay } from '@/features/shared/calendar.js'
import { getOwn } from '@/features/store/schema.js'
import {
  getDue,
  getLessonStats,
  getResume,
  getSaved,
  getSubjectStats,
  getWeek,
  hasAnyActivity,
} from '@/features/store/selectors.js'

function formatHeadingFallback(headingId, fraction) {
  if (headingId && headingId !== 'top') {
    const clean = headingId
      .replace(/-\d+$/, '')
      .replace(/-/g, ' ')
      .trim()
    if (clean) return clean.charAt(0).toUpperCase() + clean.slice(1)
  }
  if (fraction > 0.02) {
    return `${Math.round(fraction * 100)}% through`
  }
  return 'Start of lesson'
}

/**
 * Pure selector building the complete Home screen model.
 * Priority table matches plan.md section G.
 */
export function buildHomeModel(snapshot, catalog, now = new Date(), { reviewEnabled = true } = {}) {
  const todayKey = getLocalDay(now)
  const subjects = getSubjectStats(snapshot, catalog, now)
  const week = getWeek(snapshot, now)
  const dueInfo = reviewEnabled ? getDue(snapshot, catalog, now) : { due: [], dueCount: 0 }
  const saved = getSaved(snapshot, catalog).slice(0, 3)
  const isFirstVisit = !hasAnyActivity(snapshot)

  if (isFirstVisit || !catalog?.lessons?.length) {
    return {
      mode: 'first-visit',
      primary: null,
      tasks: [],
      saved,
      subjects,
      week,
      dueCount: dueInfo.dueCount,
      todayKey,
    }
  }

  const hiddenList = Array.isArray(getOwn(snapshot?.preferences?.hiddenTasks, todayKey))
    ? getOwn(snapshot.preferences.hiddenTasks, todayKey)
    : []
  const hiddenSet = new Set(hiddenList)

  const resume = getResume(snapshot, catalog)
  let primary = null

  if (resume?.lesson) {
    const lesson = resume.lesson
    const stats = getLessonStats(snapshot, lesson)
    const nav = catalog.neighbors(lesson.id)
    const ch = nav.chapter ? catalog.getChapter(nav.chapter.key) : null
    const nextUnreadInChapter = ch
      ? ch.lessons.find((l) => !getOwn(snapshot?.read, l.id) && l.id !== lesson.id)
      : null

    if (!stats.isRead && resume.kind !== 'quiz') {
      // Priority 1: Most recently engaged unfinished lesson in notes
      primary = {
        kind: 'resume-notes',
        eyebrow: 'Pick up where you left off',
        lesson,
        title: lesson.title,
        subtitle: `Resume at ${formatHeadingFallback(stats.position?.headingId, stats.position?.fraction || 0)}`,
        href: `/learn/${encodeURIComponent(lesson.id)}?resume=1`,
        ctaLabel: 'Continue reading',
        secondaryHref: lesson.questionCount > 0 ? `/learn/${encodeURIComponent(lesson.id)}#practice` : null,
        secondaryLabel: lesson.questionCount > 0 ? 'Go to quiz' : null,
        targetKey: `lesson:${lesson.id}`,
      }
    } else if (
      (stats.isRead && stats.totalQuestions > 0 && stats.answered < stats.totalQuestions) ||
      (resume.kind === 'quiz' && stats.totalQuestions > 0 && stats.answered < stats.totalQuestions)
    ) {
      // Priority 2: Marked read with questions remaining or last activity in quiz
      const remaining = stats.totalQuestions - stats.answered
      primary = {
        kind: 'finish-quiz',
        eyebrow: 'Continue practice',
        lesson,
        title: lesson.title,
        subtitle: `${remaining} ${remaining === 1 ? 'question' : 'questions'} left`,
        href: `/learn/${encodeURIComponent(lesson.id)}#practice`,
        ctaLabel: 'Practice',
        secondaryHref: `/learn/${encodeURIComponent(lesson.id)}`,
        secondaryLabel: 'Open notes',
        targetKey: `quiz:${lesson.id}`,
      }
    } else if (!stats.isRead && stats.quizComplete) {
      // Fully answered unread lesson: offer return to notes and explicit Mark read
      primary = {
        kind: 'return-to-mark-read',
        eyebrow: 'Quiz complete',
        lesson,
        title: lesson.title,
        subtitle: 'Open notes when you are ready to mark this lesson read',
        href: `/learn/${encodeURIComponent(lesson.id)}`,
        ctaLabel: 'Open notes',
        secondaryHref: nextUnreadInChapter ? `/learn/${encodeURIComponent(nextUnreadInChapter.id)}` : null,
        secondaryLabel: nextUnreadInChapter ? 'Next lesson' : null,
        targetKey: `lesson:${lesson.id}`,
      }
    } else if (nextUnreadInChapter) {
      // Priority 3: Latest lesson complete, next unread in same chapter (scanning earlier gaps too)
      primary = {
        kind: 'next-in-chapter',
        eyebrow: 'Next in chapter',
        lesson: nextUnreadInChapter,
        title: nextUnreadInChapter.title,
        subtitle: nextUnreadInChapter.readTimeMin > 0
          ? `${nextUnreadInChapter.readTimeMin} min read`
          : nextUnreadInChapter.chapter,
        href: `/learn/${encodeURIComponent(nextUnreadInChapter.id)}`,
        ctaLabel: 'Start lesson',
        secondaryHref: `/library?subject=${encodeURIComponent(nextUnreadInChapter.subject)}&chapter=${encodeURIComponent(ch?.key || '')}`,
        secondaryLabel: 'Chapter overview',
        targetKey: `lesson:${nextUnreadInChapter.id}`,
      }
    } else if (dueInfo.dueCount > 0) {
      // Priority 4: Chapter done and mistakes due
      primary = {
        kind: 'review-due',
        eyebrow: 'Ready to retry',
        lesson: null,
        title: `${dueInfo.dueCount} ${dueInfo.dueCount === 1 ? 'mistake' : 'mistakes'} ready to retry`,
        subtitle: 'Start a short review set',
        href: '/review',
        ctaLabel: `Review ${Math.min(5, dueInfo.dueCount)}`,
        secondaryHref: '/library',
        secondaryLabel: 'Browse Library',
        targetKey: 'review:due',
      }
    }
  }

  if (!primary && dueInfo.dueCount > 0) {
    primary = {
      kind: 'review-due',
      eyebrow: 'Ready to retry',
      lesson: null,
      title: `${dueInfo.dueCount} ${dueInfo.dueCount === 1 ? 'mistake' : 'mistakes'} ready to retry`,
      subtitle: 'Start a short review set',
      href: '/review',
      ctaLabel: `Review ${Math.min(5, dueInfo.dueCount)}`,
      secondaryHref: '/library',
      secondaryLabel: 'Browse Library',
      targetKey: 'review:due',
    }
  }

  // Build Today secondary task list (max 3, deduplicated against primary & hidden tasks)
  const rawTasks = []
  const seenTargets = new Set()
  if (primary?.targetKey) seenTargets.add(primary.targetKey)

  // 1. Due reviews
  if (reviewEnabled && dueInfo.dueCount > 0) {
    const key = 'review:due'
    if (!seenTargets.has(key) && !hiddenSet.has(key)) {
      seenTargets.add(key)
      rawTasks.push({
        key,
        kind: 'review',
        label: `${dueInfo.dueCount} ${dueInfo.dueCount === 1 ? 'mistake' : 'mistakes'} ready to retry`,
        ctaLabel: `Review ${Math.min(5, dueInfo.dueCount)}`,
        href: '/review',
      })
    }
  }

  // 2. Unfinished quizzes across lessons with any answers
  for (const lessonId of Object.keys(snapshot?.quiz || {})) {
    const lesson = getOwn(catalog.byId, lessonId)
    if (!lesson) continue
    const stats = getLessonStats(snapshot, lesson)
    if (stats.answered > 0 && stats.totalQuestions > stats.answered) {
      const key = `quiz:${lesson.id}`
      if (!seenTargets.has(key) && !hiddenSet.has(key)) {
        seenTargets.add(key)
        const remaining = stats.totalQuestions - stats.answered
        rawTasks.push({
          key,
          kind: 'quiz',
          label: `Finish the last ${remaining} ${remaining === 1 ? 'question' : 'questions'} in ${lesson.title}`,
          ctaLabel: 'Practice',
          href: `/learn/${encodeURIComponent(lesson.id)}#practice`,
        })
      }
    }
  }

  // 3. Next unread lesson in current chapter (if primary wasn't already that chapter's next lesson)
  if (resume?.lesson) {
    const nav = catalog.neighbors(resume.lesson.id)
    const ch = nav.chapter ? catalog.getChapter(nav.chapter.key) : null
    const nextUnread = ch
      ? ch.lessons.find((l) => !getOwn(snapshot?.read, l.id) && l.id !== resume.lesson.id)
      : null
    if (nextUnread) {
      const key = `lesson:${nextUnread.id}`
      if (!seenTargets.has(key) && !hiddenSet.has(key)) {
        seenTargets.add(key)
        rawTasks.push({
          key,
          kind: 'lesson',
          label: nextUnread.readTimeMin > 0
            ? `Next in ${nextUnread.chapter}: ${nextUnread.title} (${nextUnread.readTimeMin}m)`
            : `Next in ${nextUnread.chapter}: ${nextUnread.title}`,
          ctaLabel: 'Read',
          href: `/learn/${encodeURIComponent(nextUnread.id)}`,
        })
      }
    }
  }

  const tasks = rawTasks.slice(0, 3)

  return {
    mode: primary ? 'active' : 'caught-up',
    primary,
    tasks,
    saved,
    subjects,
    week,
    dueCount: dueInfo.dueCount,
    todayKey,
  }
}
