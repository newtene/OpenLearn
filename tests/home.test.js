import './_alias.js'
import test from 'node:test'
import assert from 'node:assert/strict'

const { buildCatalogIndex } = await import('@/features/content/catalog.js')
const { createEmptySnapshot } = await import('@/features/store/schema.js')
const { buildHomeModel } = await import('@/features/home/buildHomeModel.js')
const { getLocalDay } = await import('@/features/shared/calendar.js')

const catalog = buildCatalogIndex([
  { id: 'cm-1', exam: 'JEE', subject: 'Physics', chapter: 'Circular Motion', title: 'Lesson 1', notesPath: '1.md', questionCount: 2, readTimeMin: 8, order: 1 },
  { id: 'cm-2', exam: 'JEE', subject: 'Physics', chapter: 'Circular Motion', title: 'Lesson 2', notesPath: '2.md', questionCount: 2, readTimeMin: 10, order: 2 },
  { id: 'ch-1', exam: 'JEE', subject: 'Chemistry', chapter: 'Atoms', title: 'Atoms 1', notesPath: '3.md', questionCount: 1, readTimeMin: 7, order: 1 },
])

test('fresh device returns first-visit mode with 3 ordered subjects', () => {
  const model = buildHomeModel(createEmptySnapshot(), catalog, new Date(2026, 11, 24, 10, 0, 0))
  assert.equal(model.mode, 'first-visit')
  assert.equal(model.primary, null)
  assert.equal(model.subjects[0].subject, 'Physics')
  assert.equal(model.subjects[1].subject, 'Chemistry')
})

test('priority order: resume notes, finish quiz, next unread, due reviews, caught up', () => {
  const now = new Date(2026, 11, 24, 10, 0, 0)
  const today = getLocalDay(now)

  // Priority 1: unfinished notes visit
  let snap = createEmptySnapshot()
  snap.positions['cm-1'] = { headingId: 'angular-velocity', blockIndex: 2, fraction: 0.4, visitedAt: '2026-12-24T04:00:00.000Z', revision: '' }
  let m = buildHomeModel(snap, catalog, now)
  assert.equal(m.primary.kind, 'resume-notes')
  assert.equal(m.primary.subtitle, 'Resume at Angular velocity')

  // Priority 2: marked read with questions remaining
  snap.read['cm-1'] = '2026-12-24T04:10:00.000Z'
  m = buildHomeModel(snap, catalog, now)
  assert.equal(m.primary.kind, 'finish-quiz')
  assert.equal(m.primary.subtitle, '2 questions left')

  // Priority 3: complete lesson -> next unread in same chapter
  snap.quiz['cm-1'] = {
    q1: { selected: 'A', isCorrect: true, updatedAt: '2026-12-24T04:15:00.000Z' },
    q2: { selected: 'B', isCorrect: false, updatedAt: '2026-12-24T04:16:00.000Z' },
  }
  snap.reviews['cm-1'] = {
    q2: { stage: 0, dueDay: today, lastAttemptAt: '2026-12-24T04:16:00.000Z', lastGradedDay: null, lastSelected: 'B', revision: '', retiredAt: null },
  }
  m = buildHomeModel(snap, catalog, now)
  assert.equal(m.primary.kind, 'next-in-chapter')
  assert.equal(m.primary.lesson.id, 'cm-2')
  // Due review appears as secondary Today task, deduplicated from primary
  assert.ok(m.tasks.some((t) => t.kind === 'review'))

  // Hiding task for today removes it from Today list
  snap.preferences.hiddenTasks = { [today]: ['review:due'] }
  m = buildHomeModel(snap, catalog, now)
  assert.equal(m.tasks.some((t) => t.kind === 'review'), false)
})
