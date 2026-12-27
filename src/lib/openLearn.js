// Compatibility facade over src/features/content/*
export {
  getOpenLearnBaseUrl,
  resolveOpenLearnAssetUrl,
  fetchManifest,
  fetchNotes,
  fetchQuiz,
  fetchLessonContent,
  getManifestCacheInfo,
  extractHeadings,
  slugifyHeading,
  createHeadingIdGenerator,
} from '@/features/content/manifest.js'

export {
  buildCatalogIndex,
  makeChapterKey,
  SUBJECT_ORDER,
  sortSubjectNames,
  validateQuizQuestions,
} from '@/features/content/catalog.js'

export function groupLessons(lessons) {
  const tree = {}
  for (const lesson of lessons || []) {
    const exam = lesson.exam || 'JEE'
    const subject = lesson.subject || 'Other'
    const chapter = lesson.chapter || 'General'
    tree[exam] ||= {}
    tree[exam][subject] ||= {}
    tree[exam][subject][chapter] ||= []
    tree[exam][subject][chapter].push(lesson)
  }
  return tree
}
