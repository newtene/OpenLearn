// Compatibility facade over the single v2 study store.
// Keeps all legacy exports callable for incremental consumers and tests.
import { defaultStudyStore } from '@/features/store/storage.js'
import { getOwn } from '@/features/store/schema.js'

export function getProgressSnapshot() {
  return defaultStudyStore.getSnapshot()
}

export function isLessonRead(lessonId) {
  return Boolean(getOwn(defaultStudyStore.getSnapshot().read, lessonId))
}

export function setLessonRead(lessonId, value = true) {
  defaultStudyStore.dispatch({ type: 'TOGGLE_READ', lessonId, value: Boolean(value) })
  return defaultStudyStore.getSnapshot()
}

export function getLessonQuizAnswers(lessonId) {
  return getOwn(defaultStudyStore.getSnapshot().quiz, lessonId, {})
}

export function setQuizAnswer(lessonId, questionId, selectedOptionId, isCorrect) {
  defaultStudyStore.dispatch({
    type: 'SUBMIT_ANSWER',
    lessonId,
    questionId,
    selected: selectedOptionId,
    isCorrect: Boolean(isCorrect),
  })
  return getOwn(defaultStudyStore.getSnapshot().quiz, lessonId, {})
}

export function resetLessonQuiz(lessonId) {
  defaultStudyStore.dispatch({ type: 'RESET_QUIZ', lessonId })
  return {}
}

export function subscribeProgress(callback) {
  return defaultStudyStore.subscribe((snap) => callback(snap))
}
