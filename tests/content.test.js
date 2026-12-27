import './_alias.js'
import test from 'node:test'
import assert from 'node:assert/strict'

const { buildCatalogIndex, validateQuizQuestions } = await import('@/features/content/catalog.js')
const { createHeadingIdGenerator, extractHeadings } = await import('@/features/content/manifest.js')

test('catalog preserves Physics, Chemistry, Mathematics order and chapter-scoped neighbors', () => {
  const catalog = buildCatalogIndex([
    { id: 'm1', exam: 'JEE', subject: 'Mathematics', chapter: 'Lines', title: 'L1', notesPath: 'm1.md', order: 1 },
    { id: 'c1', exam: 'JEE', subject: 'Chemistry', chapter: 'Atoms', title: 'A1', notesPath: 'c1.md', order: 1 },
    { id: 'p2', exam: 'JEE', subject: 'Physics', chapter: 'Kinematics', title: 'K2', notesPath: 'p2.md', order: 2 },
    { id: 'p1', exam: 'JEE', subject: 'Physics', chapter: 'Kinematics', title: 'K1', notesPath: 'p1.md', order: 1 },
    { id: 'p3', exam: 'JEE', subject: 'Physics', chapter: 'Motion 2D', title: 'M1', notesPath: 'p3.md', order: 1 },
  ])

  assert.deepEqual(catalog.subjects, ['Physics', 'Chemistry', 'Mathematics'])
  assert.equal(catalog.lessons[0].id, 'p1')
  assert.equal(catalog.lessons[1].id, 'p2')

  const n1 = catalog.neighbors('p1')
  assert.equal(n1.prev, null)
  assert.equal(n1.next.id, 'p2')

  const n2 = catalog.neighbors('p2')
  assert.equal(n2.prev.id, 'p1')
  // Never silently jumps to next chapter
  assert.equal(n2.next, null)
  assert.equal(n2.nextChapter.chapter, 'Motion 2D')
})

test('validateQuizQuestions skips malformed/duplicate option items safely', () => {
  const result = validateQuizQuestions(
    [
      {
        id: 'ok-1',
        options: [{ id: 'A', text: '1' }, { id: 'B', text: '2' }],
        answer: 'A',
      },
      {
        id: 'bad-dup',
        options: [{ id: 'A', text: '1' }, { id: 'C', text: '2' }, { id: 'C', text: '3' }],
        answer: 'B',
      },
      {
        id: 'ok-1', // duplicate within lesson
        options: [{ id: 'A', text: '1' }, { id: 'B', text: '2' }],
        answer: 'B',
      },
    ],
    3
  )

  assert.equal(result.status, 'ready')
  assert.equal(result.questions.length, 1)
  assert.equal(result.questions[0].id, 'ok-1')
  assert.equal(result.invalidCount, 2)
})

test('heading ID generator suffixes duplicates and handles empty formula headings', () => {
  const nextId = createHeadingIdGenerator()
  assert.equal(nextId('Examples'), 'examples')
  assert.equal(nextId('Examples'), 'examples-2')
  assert.equal(nextId('Examples'), 'examples-3')
  assert.equal(nextId('???'), 'section-4')

  const headings = extractHeadings('## Intro\n```js\n## Not a heading\n```\n### Intro\n')
  assert.equal(headings.length, 2)
  assert.equal(headings[0].id, 'intro')
  assert.equal(headings[1].id, 'intro-2')
})
