import './_alias.js'
import test from 'node:test'
import assert from 'node:assert/strict'

const {
  STORAGE_KEY_V1,
  STORAGE_KEY_V2,
  createEmptySnapshot,
  migrateV1ToV2,
  validateV2Snapshot,
  validateBackupPayload,
  buildExportPayload,
} = await import('@/features/store/schema.js')
const { reduceStudyAction } = await import('@/features/store/reducer.js')
const { createStudyStore } = await import('@/features/store/storage.js')
const { getDue, getWeek, getSubjectStats } = await import('@/features/store/selectors.js')
const { buildCatalogIndex } = await import('@/features/content/catalog.js')
const { addCalendarDays, getLocalDay, getWeekDays } = await import('@/features/shared/calendar.js')

function makeMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial))
  return {
    getItem(k) {
      return map.has(k) ? map.get(k) : null
    },
    setItem(k, v) {
      map.set(k, String(v))
    },
    removeItem(k) {
      map.delete(k)
    },
    _dump() {
      return Object.fromEntries(map.entries())
    },
  }
}

const sampleCatalog = buildCatalogIndex([
  {
    id: 'phy-cm-1',
    exam: 'JEE',
    subject: 'Physics',
    chapter: 'Circular Motion',
    title: 'Circular Motion Kinematics',
    notesPath: 'a.md',
    questionCount: 2,
    order: 1,
  },
  {
    id: 'phy-cm-2',
    exam: 'JEE',
    subject: 'Physics',
    chapter: 'Circular Motion',
    title: 'Uniform Circular Motion',
    notesPath: 'b.md',
    questionCount: 2,
    order: 2,
  },
  {
    id: 'chem-1',
    exam: 'JEE',
    subject: 'Chemistry',
    chapter: 'Atomic Structure',
    title: 'Bohr Model',
    notesPath: 'c.md',
    questionCount: 1,
    order: 1,
  },
  {
    id: 'math-1',
    exam: 'JEE',
    subject: 'Mathematics',
    chapter: 'Straight Lines',
    title: 'Distance Formula',
    notesPath: 'd.md',
    questionCount: 1,
    order: 1,
  },
])

test('v1 -> v2 migration preserves timestamps, seeds wrong answers due today, leaves v1 intact', () => {
  const v1 = {
    read: { 'phy-cm-1': '2026-12-20T10:00:00.000Z' },
    quiz: {
      'phy-cm-1': {
        'q-1': { selected: 'A', isCorrect: true, updatedAt: '2026-12-20T10:05:00.000Z' },
        'q-1-wrong': { selected: 'B', isCorrect: false, updatedAt: '2026-12-20T10:06:00.000Z' },
      },
      'phy-cm-2': {
        'q-1': { selected: 'C', isCorrect: false, updatedAt: '2026-12-20T10:07:00.000Z' },
      },
    },
  }
  const storage = makeMemoryStorage({ [STORAGE_KEY_V1]: JSON.stringify(v1) })
  const store = createStudyStore({
    storage,
    clock: () => new Date('2026-12-24T09:00:00Z'),
    syncThemeMirror: false,
  })
  const snap = store.getSnapshot()

  assert.equal(store.getStorageStatus(), 'ok')
  assert.equal(snap.migratedFromV1, true)
  assert.equal(snap.read['phy-cm-1'], '2026-12-20T10:00:00.000Z')
  assert.equal(snap.quiz['phy-cm-1']['q-1'].selected, 'A')
  // Question IDs scoped by lesson: same 'q-1' in phy-cm-1 (correct) and phy-cm-2 (wrong)
  assert.equal(snap.reviews['phy-cm-1']['q-1'], undefined)
  assert.equal(snap.reviews['phy-cm-2']['q-1'].stage, 0)
  assert.equal(snap.reviews['phy-cm-2']['q-1'].dueDay, getLocalDay(new Date('2026-12-24T09:00:00Z')))
  // Never invents visits or past streaks
  assert.deepEqual(snap.positions, {})
  assert.deepEqual(snap.days, {})
  // Leaves v1 untouched
  assert.ok(storage.getItem(STORAGE_KEY_V1))
  assert.ok(storage.getItem(STORAGE_KEY_V2))
})

test('corrupt v2 data is preserved and never silently overwritten', () => {
  const storage = makeMemoryStorage({ [STORAGE_KEY_V2]: '{broken json' })
  const store = createStudyStore({ storage, syncThemeMirror: false })
  store.getSnapshot()
  assert.equal(store.getStorageStatus(), 'corrupt')
  assert.equal(store.getRawCorruptData(), '{broken json')

  const res = store.dispatch({ type: 'TOGGLE_READ', lessonId: 'phy-cm-1', value: true })
  assert.equal(res.ok, false)
  assert.equal(storage.getItem(STORAGE_KEY_V2), '{broken json')
})

test('review schedule advances +1, +3, +7 days, retires on 4th, and enforces 1 graded retry/day', () => {
  let state = createEmptySnapshot()
  const day0 = new Date(2026, 11, 24, 10, 0, 0)
  const day0Key = getLocalDay(day0)

  // First wrong answer seeds stage 0 due today
  state = reduceStudyAction(
    state,
    { type: 'SUBMIT_ANSWER', lessonId: 'phy-cm-1', questionId: 'shared-1', selected: 'B', isCorrect: false },
    { now: day0, catalog: sampleCatalog }
  ).state
  assert.equal(state.reviews['phy-cm-1']['shared-1'].stage, 0)
  assert.equal(state.reviews['phy-cm-1']['shared-1'].dueDay, day0Key)

  // Duplicate submission on quiz is ignored (first selection locked)
  const dup = reduceStudyAction(
    state,
    { type: 'SUBMIT_ANSWER', lessonId: 'phy-cm-1', questionId: 'shared-1', selected: 'A', isCorrect: true },
    { now: day0, catalog: sampleCatalog }
  )
  assert.equal(dup.changed, false)
  assert.equal(state.quiz['phy-cm-1']['shared-1'].selected, 'B')

  // Quiz reset preserves review history
  state = reduceStudyAction(
    state,
    { type: 'RESET_QUIZ', lessonId: 'phy-cm-1' },
    { now: day0, catalog: sampleCatalog }
  ).state
  assert.equal(state.quiz['phy-cm-1'], undefined)
  assert.ok(state.reviews['phy-cm-1']['shared-1'])

  // Retry 1 correct -> stage 1 due +1d
  state = reduceStudyAction(
    state,
    { type: 'SUBMIT_REVIEW', lessonId: 'phy-cm-1', questionId: 'shared-1', selected: 'A', isCorrect: true },
    { now: day0, catalog: sampleCatalog }
  ).state
  assert.equal(state.reviews['phy-cm-1']['shared-1'].stage, 1)
  assert.equal(state.reviews['phy-cm-1']['shared-1'].dueDay, addCalendarDays(day0Key, 1))

  // Retry 2 same day rejected
  const sameDay = reduceStudyAction(
    state,
    { type: 'SUBMIT_REVIEW', lessonId: 'phy-cm-1', questionId: 'shared-1', selected: 'A', isCorrect: true },
    { now: day0, catalog: sampleCatalog }
  )
  assert.equal(sameDay.changed, false)

  // Advance +1d -> stage 2 due +3d
  const day1 = new Date(2026, 11, 25, 10, 0, 0)
  state = reduceStudyAction(
    state,
    { type: 'SUBMIT_REVIEW', lessonId: 'phy-cm-1', questionId: 'shared-1', selected: 'A', isCorrect: true },
    { now: day1, catalog: sampleCatalog }
  ).state
  assert.equal(state.reviews['phy-cm-1']['shared-1'].stage, 2)
  assert.equal(state.reviews['phy-cm-1']['shared-1'].dueDay, addCalendarDays(getLocalDay(day1), 3))

  // Advance +3d -> wrong retry drops to stage 0 due tomorrow
  const day4 = new Date(2026, 11, 28, 10, 0, 0)
  state = reduceStudyAction(
    state,
    { type: 'SUBMIT_REVIEW', lessonId: 'phy-cm-1', questionId: 'shared-1', selected: 'D', isCorrect: false },
    { now: day4, catalog: sampleCatalog }
  ).state
  assert.equal(state.reviews['phy-cm-1']['shared-1'].stage, 0)
  assert.equal(state.reviews['phy-cm-1']['shared-1'].dueDay, addCalendarDays(getLocalDay(day4), 1))

  // Complete 4 consecutive correct retries -> retired
  let cur = new Date(2026, 11, 29, 10, 0, 0)
  for (const gap of [1, 3, 7, 0]) {
    state = reduceStudyAction(
      state,
      { type: 'SUBMIT_REVIEW', lessonId: 'phy-cm-1', questionId: 'shared-1', selected: 'A', isCorrect: true },
      { now: cur, catalog: sampleCatalog }
    ).state
    if (gap > 0) cur = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() + gap, 10, 0, 0)
  }
  assert.equal(state.reviews['phy-cm-1']['shared-1'].stage, 4)
  assert.ok(state.reviews['phy-cm-1']['shared-1'].retiredAt)
  assert.equal(getDue(state, sampleCatalog, cur).dueCount, 0)
})

test('milestones unlock once and include chapter-explorer and across-the-syllabus', () => {
  let state = createEmptySnapshot()
  const now = new Date(2026, 11, 24, 12, 0, 0)

  let r = reduceStudyAction(state, { type: 'TOGGLE_READ', lessonId: 'phy-cm-1', value: true }, { now, catalog: sampleCatalog })
  state = r.state
  assert.ok(state.milestones['first-page'])
  assert.ok(r.events.some((e) => e.type === 'MILESTONES_EARNED'))

  r = reduceStudyAction(state, { type: 'TOGGLE_READ', lessonId: 'phy-cm-2', value: true }, { now, catalog: sampleCatalog })
  state = r.state
  assert.ok(state.milestones['chapter-explorer:JEE::Physics::Circular Motion'])

  state = reduceStudyAction(state, { type: 'TOGGLE_READ', lessonId: 'chem-1', value: true }, { now, catalog: sampleCatalog }).state
  state = reduceStudyAction(state, { type: 'TOGGLE_READ', lessonId: 'math-1', value: true }, { now, catalog: sampleCatalog }).state
  assert.ok(state.milestones['across-the-syllabus'])

  // Read/unread toggle never replays or removes milestone
  state = reduceStudyAction(state, { type: 'TOGGLE_READ', lessonId: 'phy-cm-1', value: false }, { now, catalog: sampleCatalog }).state
  const reread = reduceStudyAction(state, { type: 'TOGGLE_READ', lessonId: 'phy-cm-1', value: true }, { now, catalog: sampleCatalog })
  assert.equal(reread.events.length, 0)

  const subjects = getSubjectStats(reread.state, sampleCatalog, now)
  assert.equal(subjects[0].subject, 'Physics')
  assert.equal(subjects[1].subject, 'Chemistry')
  assert.equal(subjects[2].subject, 'Mathematics')
})

test('backup export/import round-trip and rejection of unsafe keys/future versions', () => {
  const snap = createEmptySnapshot()
  snap.read['phy-cm-1'] = '2026-12-24T05:00:00.000Z'
  snap.saved['phy-cm-1'] = {
    top: { label: 'Circular Motion', savedAt: '2026-12-24T05:00:00.000Z', note: 'Key formulas' },
  }
  const exported = JSON.stringify(buildExportPayload(snap, new Date('2026-12-24T05:00:00.000Z')))
  const check = validateBackupPayload(exported)
  assert.equal(check.ok, true)
  assert.equal(check.snapshot.read['phy-cm-1'], '2026-12-24T05:00:00.000Z')
  assert.equal(check.snapshot.saved['phy-cm-1'].top.note, 'Key formulas')

  // Reject future version
  const future = validateBackupPayload(JSON.stringify({ snapshot: { version: 99 } }))
  assert.equal(future.ok, false)

  // Reject prototype pollution key
  const unsafe = validateBackupPayload('{"snapshot":{"version":2,"read":{"__proto__":"2026-12-24T05:00:00.000Z"}}}')
  assert.equal(unsafe.ok, false)

  // Verify calendar Monday..Sunday helper
  const week = getWeekDays('2026-12-24') // Thursday
  assert.equal(week.length, 7)
  assert.equal(week[0], '2026-12-21') // Monday
  assert.equal(week[6], '2026-12-27') // Sunday
  assert.equal(getWeek(snap, new Date(2026, 11, 24)).activeCount, 0)
  assert.equal(validateV2Snapshot(snap).ok, true)
  assert.equal(migrateV1ToV2({}, '2026-12-24').version, 2)
})

test('diagram appearance defaults to White and persists independently of the app theme', () => {
  const oldSnapshot = createEmptySnapshot()
  delete oldSnapshot.preferences.diagramTheme
  oldSnapshot.preferences.theme = 'light'
  const storage = makeMemoryStorage({ [STORAGE_KEY_V2]: JSON.stringify(oldSnapshot) })
  const store = createStudyStore({ storage, syncThemeMirror: false })

  assert.equal(store.getSnapshot().preferences.diagramTheme, 'white')
  store.dispatch({ type: 'SET_PREFERENCE', key: 'diagramTheme', value: 'dark' })

  const restored = createStudyStore({ storage, syncThemeMirror: false })
  assert.equal(restored.getSnapshot().preferences.diagramTheme, 'dark')
  assert.equal(restored.getSnapshot().preferences.theme, 'light')

  const exported = buildExportPayload(restored.getSnapshot())
  assert.equal(validateBackupPayload(JSON.stringify(exported)).snapshot.preferences.diagramTheme, 'dark')
  restored.dispatch({ type: 'RESTORE_APPEARANCE_DEFAULTS' })
  assert.equal(restored.getSnapshot().preferences.diagramTheme, 'white')
})

test('blocked storage keeps live session working in memory mode', () => {
  const failingStorage = {
    getItem() {
      throw new Error('blocked')
    },
    setItem() {
      throw new Error('quota')
    },
    removeItem() {
      throw new Error('blocked')
    },
  }
  const store = createStudyStore({ storage: failingStorage, syncThemeMirror: false })
  store.dispatch({ type: 'TOGGLE_READ', lessonId: 'phy-cm-1', value: true })
  assert.equal(store.getStorageStatus(), 'memory')
  assert.ok(store.getSnapshot().read['phy-cm-1'])
})
