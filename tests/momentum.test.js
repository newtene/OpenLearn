import './_alias.js'
import test from 'node:test'
import assert from 'node:assert/strict'

const {
  computeAllChapterMastery,
  computeChapterMastery,
  computeSubjectMastery,
  getLessonCheckpointCount,
} = await import('@/features/momentum/chapterMastery.js')
const {
  DEFAULT_FLOW_MINUTES,
  LEGACY_ARCADE_STORAGE_KEY,
  MOMENTUM_STORAGE_KEY,
  DEFAULT_SPRINT_MINUTES,
  ROLL_COST,
  getSprintCoins,
  createEmptyMomentumState,
  getFlowPace,
  loadMomentumState,
  migrateLegacyArcadeState,
  rollWeightedReward,
  sanitizeMomentumState,
  saveMomentumState,
} = await import('@/features/momentum/schema.js')
const { reduceMomentumAction } = await import('@/features/momentum/reducer.js')

const NOW = new Date('2026-12-26T12:00:00.000Z')
const TODAY = '2026-12-26'
const fixedRng = (val) => () => val

function makeStorage(initial = {}) {
  const map = new Map(Object.entries(initial))
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    _map: map,
  }
}

test('computeChapterMastery handles normal, 0-MCQ, empty, due-review, and accuracy weighting', () => {
  // Empty chapter
  const empty = computeChapterMastery(
    { key: 'JEE::Physics::Empty', subject: 'Physics', chapter: 'Empty', lessons: [] },
    {},
    TODAY
  )
  assert.equal(empty.masteryPct, 0)
  assert.equal(empty.isMastered, false)
  assert.equal(empty.accuracy, null)

  // 0-MCQ chapter (reading-only)
  const readingOnly = computeChapterMastery(
    {
      key: 'JEE::Chemistry::Notes',
      subject: 'Chemistry',
      chapter: 'Notes',
      lessons: [
        { id: 'c1', questionCount: 0 },
        { id: 'c2', questionCount: 0 },
      ],
    },
    { read: { c1: '2026-12-25T10:00:00.000Z' } },
    TODAY
  )
  assert.equal(readingOnly.masteryPct, 50)
  assert.equal(readingOnly.isMastered, false)

  const readingDone = computeChapterMastery(
    {
      key: 'JEE::Chemistry::Notes',
      subject: 'Chemistry',
      chapter: 'Notes',
      lessons: [{ id: 'c1', questionCount: 0 }],
    },
    { read: { c1: '2026-12-25T10:00:00.000Z' } },
    TODAY
  )
  assert.equal(readingDone.masteryPct, 100)
  assert.equal(readingDone.isMastered, true)

  // Normal chapter: 1/2 read (20) + 2/4 answered (20) + 1/2 correct (10) = 50%
  const partial = computeChapterMastery(
    {
      key: 'JEE::Physics::Optics',
      subject: 'Physics',
      chapter: 'Optics',
      lessons: [
        { id: 'p1', questionCount: 2 },
        { id: 'p2', questionCount: 2 },
      ],
    },
    {
      read: { p1: '2026-12-25T10:00:00.000Z' },
      quiz: {
        p1: {
          q1: { isCorrect: true },
          q2: { isCorrect: false },
        },
      },
      reviews: {
        p1: {
          q2: { dueDay: '2026-12-26', retiredAt: null },
        },
      },
    },
    TODAY
  )
  assert.equal(partial.lessonsRead, 1)
  assert.equal(partial.questionsAnswered, 2)
  assert.equal(partial.questionsCorrect, 1)
  assert.equal(partial.dueCount, 1)
  assert.equal(partial.accuracy, 0.5)
  assert.equal(partial.masteryPct, 50)
  assert.equal(partial.isMastered, false)

  // All read + all answered + due review pending => NOT mastered yet
  const pendingDue = computeChapterMastery(
    {
      key: 'JEE::Physics::Optics',
      subject: 'Physics',
      chapter: 'Optics',
      lessonsRead: 2,
      lessonsTotal: 2,
      questionsAnswered: 4,
      questionsCorrect: 3,
      questionsTotal: 4,
      dueCount: 1,
    },
    {},
    TODAY
  )
  // 40 + 40 + 15 = 95
  assert.equal(pendingDue.masteryPct, 95)
  assert.equal(pendingDue.isMastered, false)

  // Retired or future due entries should NOT block mastery
  const masteredWithRetired = computeChapterMastery(
    {
      key: 'JEE::Physics::Optics',
      subject: 'Physics',
      chapter: 'Optics',
      lessons: [{ id: 'p1', questionCount: 2 }],
    },
    {
      read: { p1: '2026-12-25T10:00:00.000Z' },
      quiz: {
        p1: {
          q1: { isCorrect: true },
          q2: { isCorrect: true },
        },
      },
      reviews: {
        p1: {
          q1: { dueDay: '2026-12-20', retiredAt: '2026-12-24T00:00:00.000Z' },
          q2: { dueDay: '2026-12-29', retiredAt: null },
        },
      },
    },
    TODAY
  )
  assert.equal(masteredWithRetired.dueCount, 0)
  assert.equal(masteredWithRetired.masteryPct, 100)
  assert.equal(masteredWithRetired.isMastered, true)
})

test('computeAllChapterMastery, computeSubjectMastery, and getLessonCheckpointCount work accurately', () => {
  const catalog = {
    lessons: [
      { id: 'p1', exam: 'JEE', subject: 'Physics', chapter: 'Kinematics', questionCount: 2 },
      { id: 'm1', exam: 'JEE', subject: 'Mathematics', chapter: 'Vectors', questionCount: 0 },
    ],
  }
  const snapshot = {
    read: { p1: '2026-12-25T00:00:00.000Z', m1: '2026-12-25T00:00:00.000Z' },
    quiz: { p1: { q1: { isCorrect: true }, q2: { isCorrect: false } } },
    reviews: {},
  }

  const all = computeAllChapterMastery(snapshot, catalog, TODAY)
  assert.equal(all.totalChapters, 2)
  assert.equal(all.masteredCount, 2)
  // Kinematics: 40 + 40 + 10 = 90; Vectors: 100 -> avg 95
  assert.equal(all.byKey['JEE::Physics::Kinematics'].masteryPct, 90)
  assert.equal(all.byKey['JEE::Mathematics::Vectors'].masteryPct, 100)
  assert.equal(all.overallPct, 95)

  const subjects = computeSubjectMastery(
    [
      {
        subject: 'Physics',
        chapters: [
          {
            key: 'JEE::Physics::Kinematics',
            subject: 'Physics',
            chapter: 'Kinematics',
            lessonsRead: 1,
            lessonsTotal: 1,
            questionsAnswered: 2,
            questionsCorrect: 1,
            questionsTotal: 2,
            dueCount: 0,
          },
        ],
      },
    ],
    snapshot,
    TODAY
  )
  assert.equal(subjects[0].masteryPct, 90)
  assert.equal(subjects[0].masteredChapters, 1)
  assert.equal(subjects[0].chaptersTotal, 1)

  const mState = createEmptyMomentumState()
  mState.checkpoints = { p1: { h1: '2026-12-26T00:00:00.000Z', h2: '2026-12-26T00:01:00.000Z' } }
  assert.equal(getLessonCheckpointCount(mState, 'p1'), 2)
  assert.equal(getLessonCheckpointCount(mState, 'missing'), 0)
  assert.equal(getLessonCheckpointCount(null, 'p1'), 0)
})

test('CLEAR_CHECKPOINT prevents farming and awards +2 lesson clear bonus on final H2', () => {
  let state = createEmptyMomentumState()

  const r1 = reduceMomentumAction(
    state,
    {
      type: 'CLEAR_CHECKPOINT',
      lessonId: 'opt-1',
      headingId: 'intro',
      totalCheckpoints: 2,
      subject: 'Physics',
      chapterKey: 'JEE::Physics::Optics',
      chapterName: 'Optics',
    },
    { now: NOW }
  )
  assert.equal(r1.changed, true)
  assert.equal(r1.state.coins, 1)
  assert.equal(r1.events.some((e) => e.type === 'LESSON_CLEAR'), false)
  assert.equal(r1.events[0].type, 'MOMENTUM_GAIN')
  assert.equal(r1.events[0].chapterKey, 'JEE::Physics::Optics')
  state = r1.state

  // Duplicate checkpoint ignored
  const dup = reduceMomentumAction(
    state,
    { type: 'CLEAR_CHECKPOINT', lessonId: 'opt-1', headingId: 'intro', totalCheckpoints: 2, subject: 'Physics' },
    { now: NOW }
  )
  assert.equal(dup.changed, false)
  assert.equal(dup.state.coins, 1)

  // Final checkpoint -> +1 checkpoint + +2 lesson clear = 4 total
  const r2 = reduceMomentumAction(
    state,
    {
      type: 'CLEAR_CHECKPOINT',
      lessonId: 'opt-1',
      headingId: 'laws',
      totalCheckpoints: 2,
      subject: 'Physics',
      chapterKey: 'JEE::Physics::Optics',
      chapterName: 'Optics',
    },
    { now: NOW }
  )
  assert.equal(r2.changed, true)
  assert.equal(r2.state.coins, 4)
  assert.equal(r2.events.some((e) => e.type === 'LESSON_CLEAR' && e.coins === 2), true)
  assert.equal(r2.state.daily[TODAY].actions, 2)
  assert.ok(r2.state.clearedLessons['opt-1'])
})

test('REWARD_QUIZ and REWARD_REVIEW resist reset-farming, reward hard questions, and cap reviews daily', () => {
  let state = createEmptyMomentumState()

  // Hard correct = +3
  const hard = reduceMomentumAction(
    state,
    { type: 'REWARD_QUIZ', lessonId: 'p1', questionId: 'q1', isCorrect: true, difficulty: 'hard', subject: 'Physics' },
    { now: NOW }
  )
  assert.equal(hard.state.coins, 3)
  state = hard.state

  // Same question blocked forever (reset-farming protection)
  const dupQuiz = reduceMomentumAction(
    state,
    { type: 'REWARD_QUIZ', lessonId: 'p1', questionId: 'q1', isCorrect: true, difficulty: 'hard', subject: 'Physics' },
    { now: NOW }
  )
  assert.equal(dupQuiz.changed, false)

  // Medium correct = +2, wrong attempt = +1
  state = reduceMomentumAction(
    state,
    { type: 'REWARD_QUIZ', lessonId: 'p1', questionId: 'q2', isCorrect: true, difficulty: 'medium', subject: 'Physics' },
    { now: NOW }
  ).state
  assert.equal(state.coins, 5)

  state = reduceMomentumAction(
    state,
    { type: 'REWARD_QUIZ', lessonId: 'p1', questionId: 'q3', isCorrect: false, difficulty: 'hard', subject: 'Physics' },
    { now: NOW }
  ).state
  assert.equal(state.coins, 6)

  // Review correct = +3
  const rev1 = reduceMomentumAction(
    state,
    { type: 'REWARD_REVIEW', lessonId: 'p1', questionId: 'q3', isCorrect: true, subject: 'Physics' },
    { now: NOW }
  )
  assert.equal(rev1.state.coins, 9)
  state = rev1.state

  // Same review same day blocked
  const revDup = reduceMomentumAction(
    state,
    { type: 'REWARD_REVIEW', lessonId: 'p1', questionId: 'q3', isCorrect: true, subject: 'Physics' },
    { now: NOW }
  )
  assert.equal(revDup.changed, false)

  // Next day allows review again (+1 on attempt)
  const nextDay = new Date(NOW.getTime() + 24 * 60 * 60 * 1000)
  const revNext = reduceMomentumAction(
    state,
    { type: 'REWARD_REVIEW', lessonId: 'p1', questionId: 'q3', isCorrect: false, subject: 'Physics' },
    { now: nextDay }
  )
  assert.equal(revNext.changed, true)
  assert.equal(revNext.state.coins, 10)
})

test('SYNC_CHAPTER_MASTERY pays +5 coins & +1 freeRoll once and skips rewards when silent', () => {
  let state = createEmptyMomentumState()

  // Silent backfill records chapter without coins/freeRoll/events
  const backfill = reduceMomentumAction(
    state,
    {
      type: 'SYNC_CHAPTER_MASTERY',
      chapterKey: 'JEE::Physics::Units',
      chapterName: 'Units',
      subject: 'Physics',
      isMastered: true,
      silent: true,
    },
    { now: NOW }
  )
  assert.equal(backfill.changed, true)
  assert.equal(backfill.state.coins, 0)
  assert.equal(backfill.state.freeRolls, 0)
  assert.equal(backfill.events.length, 0)
  assert.ok(backfill.state.masteredChapters['JEE::Physics::Units'])
  state = backfill.state

  // Non-silent repeat on already-recorded chapter does not pay out
  const repeat = reduceMomentumAction(
    state,
    {
      type: 'SYNC_CHAPTER_MASTERY',
      chapterKey: 'JEE::Physics::Units',
      chapterName: 'Units',
      subject: 'Physics',
      isMastered: true,
      silent: false,
    },
    { now: NOW }
  )
  assert.equal(repeat.changed, false)

  // Fresh mastery awards +5 coins and +1 freeRoll
  const fresh = reduceMomentumAction(
    state,
    {
      type: 'SYNC_CHAPTER_MASTERY',
      chapterKey: 'JEE::Physics::Optics',
      chapterName: 'Optics',
      subject: 'Physics',
      isMastered: true,
      silent: false,
    },
    { now: NOW }
  )
  assert.equal(fresh.changed, true)
  assert.equal(fresh.state.coins, 5)
  assert.equal(fresh.state.freeRolls, 1)
  assert.equal(fresh.events[0].type, 'CHAPTER_MASTERED')
  assert.equal(fresh.events[0].coins, 5)
  assert.equal(fresh.events[0].freeRolls, 1)
})

test('Flow pace tiers scale properly and expire via TICK_FLOW', () => {
  assert.equal(getFlowPace(0), 1)
  assert.equal(getFlowPace(2), 1)
  assert.equal(getFlowPace(3), 2)
  assert.equal(getFlowPace(5), 2)
  assert.equal(getFlowPace(6), 3)

  let state = createEmptyMomentumState()
  for (let i = 0; i < 6; i += 1) {
    const res = reduceMomentumAction(
      state,
      { type: 'LOG_PAPER', subject: 'Mathematics' },
      { now: new Date(NOW.getTime() + i * 1000) }
    )
    if (i === 2) assert.equal(res.events[0].flowUp, true)
    if (i === 5) assert.equal(res.events[0].flowUp, true)
    state = res.state
  }
  assert.equal(state.flow.streak, 6)
  assert.equal(state.flow.bestStreak, 6)

  // Still active before window ends
  const before = reduceMomentumAction(
    state,
    { type: 'TICK_FLOW' },
    { now: new Date(NOW.getTime() + (DEFAULT_FLOW_MINUTES - 1) * 60_000) }
  )
  assert.equal(before.changed, false)

  // Expired after window ends
  const after = reduceMomentumAction(
    state,
    { type: 'TICK_FLOW' },
    { now: new Date(NOW.getTime() + (DEFAULT_FLOW_MINUTES + 1) * 60_000) }
  )
  assert.equal(after.changed, true)
  assert.equal(after.state.flow.streak, 0)
  assert.equal(after.state.flow.bestStreak, 6)
  assert.equal(after.events[0].type, 'FLOW_EXPIRED')
})

test('DAILY_GOAL_HIT, TRIAD_COMPLETE, and STREAK_MILESTONE trigger once with bonus coins', () => {
  let state = createEmptyMomentumState()
  state = reduceMomentumAction(state, { type: 'UPDATE_SETTINGS', settings: { dailyGoal: 3 } }, { now: NOW }).state

  state = reduceMomentumAction(state, { type: 'LOG_PAPER', subject: 'Physics' }, { now: NOW }).state
  state = reduceMomentumAction(state, { type: 'LOG_PAPER', subject: 'Chemistry' }, { now: NOW }).state
  const hit = reduceMomentumAction(state, { type: 'LOG_PAPER', subject: 'Mathematics' }, { now: NOW })

  assert.equal(hit.events.some((e) => e.type === 'DAILY_GOAL_HIT' && e.coins === 3), true)
  assert.equal(hit.events.some((e) => e.type === 'TRIAD_COMPLETE' && e.coins === 4), true)
  // 3 base coins + 3 daily goal + 4 triad = 10
  assert.equal(hit.state.coins, 10)

  // Fourth action same day does not re-trigger bonuses
  const extra = reduceMomentumAction(hit.state, { type: 'LOG_PAPER', subject: 'Physics' }, { now: NOW })
  assert.equal(extra.events.some((e) => e.type === 'DAILY_GOAL_HIT'), false)
  assert.equal(extra.events.some((e) => e.type === 'TRIAD_COMPLETE'), false)
  assert.equal(extra.state.coins, 11)

  // Consecutive 3-day streak awards +2 bonus coins
  let s = createEmptyMomentumState()
  const d1 = new Date('2026-12-24T10:00:00.000Z')
  const d2 = new Date('2026-12-25T10:00:00.000Z')
  const d3 = new Date('2026-12-26T10:00:00.000Z')
  s = reduceMomentumAction(s, { type: 'LOG_PAPER', subject: 'Physics' }, { now: d1 }).state
  s = reduceMomentumAction(s, { type: 'LOG_PAPER', subject: 'Physics' }, { now: d2 }).state
  const day3 = reduceMomentumAction(s, { type: 'LOG_PAPER', subject: 'Physics' }, { now: d3 })
  assert.equal(day3.state.streak.current, 3)
  assert.equal(day3.events.some((e) => e.type === 'STREAK_MILESTONE' && e.days === 3 && e.coins === 2), true)
  assert.equal(day3.state.coins, 5)
})

test('ROLL_REWARD prioritizes free rolls, respects pity, and toggles inventory claim state', () => {
  let state = createEmptyMomentumState()
  state.coins = ROLL_COST
  state.freeRolls = 1
  state.spinsSinceLegendary = 11

  const roll1 = reduceMomentumAction(state, { type: 'ROLL_REWARD' }, { now: NOW, rng: fixedRng(0.95) })
  assert.equal(roll1.changed, true)
  assert.equal(roll1.state.freeRolls, 0)
  assert.equal(roll1.state.coins, ROLL_COST)
  assert.equal(roll1.state.inventory[0].rarity, 'legendary')
  assert.equal(roll1.state.spinsSinceLegendary, 0)
  assert.equal(roll1.events[0].usedFreeRoll, true)

  const invId = roll1.state.inventory[0].id
  const claimed = reduceMomentumAction(roll1.state, { type: 'TOGGLE_CLAIM_REWARD', inventoryId: invId }, { now: NOW })
  assert.equal(claimed.state.inventory[0].claimed, true)

  const roll2 = reduceMomentumAction(claimed.state, { type: 'ROLL_REWARD' }, { now: NOW, rng: fixedRng(0.95) })
  assert.equal(roll2.state.coins, 0)
  assert.equal(roll2.state.lifetimeRolls, 2)
  assert.equal(roll2.events[0].usedFreeRoll, false)

  const noFunds = reduceMomentumAction(roll2.state, { type: 'ROLL_REWARD' }, { now: NOW })
  assert.equal(noFunds.changed, false)

  const rarePity = rollWeightedReward(state.rewards, { rng: fixedRng(0.99), spinsSinceRare: 4 })
  assert.equal(rarePity.rarity, 'rare')

  // Default ROLL_COST is 50 and custom rollCost setting is respected
  assert.equal(ROLL_COST, 50)
  const custom = reduceMomentumAction(
    { ...createEmptyMomentumState(), coins: 10 },
    { type: 'UPDATE_SETTINGS', settings: { rollCost: 10 } },
    { now: NOW }
  )
  assert.equal(custom.state.settings.rollCost, 10)
  const customRoll = reduceMomentumAction(custom.state, { type: 'ROLL_REWARD' }, { now: NOW, rng: fixedRng(0.2) })
  assert.equal(customRoll.changed, true)
  assert.equal(customRoll.state.coins, 0)
})

test('migrateLegacyArcadeState and loadMomentumState migrate cleanly from newtlearn_arcade_v1', () => {
  const legacy = {
    version: 1,
    enabled: false,
    soundEnabled: false,
    tokens: 17,
    freeSpins: 2,
    lifetimeSpins: 9,
    spinsSinceRare: 3,
    spinsSinceLegendary: 5,
    xp: 999,
    streak: { current: 4, best: 7, lastDay: '2026-12-25' },
    combo: { streak: 5, bestStreak: 8, expiresAt: NOW.getTime() + 60_000 },
    settings: { comboMinutes: 12, sprintMinutes: 25, dailyGoal: 6, autoBossFollow: true },
    checkpoints: { l1: { h1: '2026-12-25T09:00:00.000Z' } },
    clearedLessons: { l1: '2026-12-25T09:30:00.000Z' },
    rewardedReads: { l1: '2026-12-25T09:30:00.000Z' },
    rewardedQuizzes: { 'l1::q1': '2026-12-25T09:31:00.000Z' },
    rewardedReviews: { 'l1::q1::2026-12-25': '2026-12-25T09:32:00.000Z' },
    externalLog: { total: 11, byDay: { '2026-12-25': 4 } },
    daily: {
      '2026-12-25': {
        actions: 4,
        subjects: ['Physics', 'Chemistry', 'Mathematics'],
        checkpoints: 1,
        quizzes: 1,
        reviews: 1,
        sprints: 1,
        claimedBounties: ['b-quizzes'],
        goalClaimed: true,
        raidClaimed: true,
      },
    },
    rewards: [{ id: 'custom-1', label: 'Coffee break', rarity: 'rare' }],
    inventory: [{ id: 'inv-1', rewardId: 'custom-1', label: 'Coffee break', rarity: 'rare', wonAt: '2026-12-25T10:00:00.000Z', claimed: true }],
    sprint: { running: false, endsAt: null, durationMin: 25, completedCount: 3 },
  }

  const migrated = migrateLegacyArcadeState(legacy)
  assert.equal(migrated.enabled, false)
  assert.equal(migrated.soundEnabled, false)
  assert.equal(migrated.coins, 17)
  assert.equal(migrated.freeRolls, 2)
  assert.equal(migrated.lifetimeRolls, 9)
  assert.equal(migrated.spinsSinceRare, 3)
  assert.equal(migrated.spinsSinceLegendary, 5)
  assert.equal(migrated.streak.current, 4)
  assert.equal(migrated.flow.streak, 5)
  assert.equal(migrated.settings.flowMinutes, 12)
  assert.equal(migrated.settings.sprintMinutes, 25)
  assert.equal(migrated.settings.dailyGoal, 6)
  assert.equal(migrated.paperLog.total, 11)
  assert.equal(migrated.daily['2026-12-25'].triadClaimed, true)
  assert.equal(migrated.rewards[0].label, 'Coffee break')
  assert.equal(migrated.inventory[0].claimed, true)
  assert.equal(migrated.sprint.completedCount, 3)
  assert.equal('xp' in migrated, false)
  assert.equal('bosses' in migrated, false)

  // loadMomentumState falls back to legacy key when new key is missing
  const storageLegacyOnly = makeStorage({ [LEGACY_ARCADE_STORAGE_KEY]: JSON.stringify(legacy) })
  const loadedLegacy = loadMomentumState(storageLegacyOnly)
  assert.equal(loadedLegacy.coins, 17)
  assert.equal(loadedLegacy.freeRolls, 2)

  // New key takes precedence over legacy key
  const fresh = createEmptyMomentumState()
  fresh.coins = 99
  saveMomentumState(fresh, storageLegacyOnly)
  assert.ok(storageLegacyOnly._map.has(MOMENTUM_STORAGE_KEY))
  assert.equal(loadMomentumState(storageLegacyOnly).coins, 99)
})

test('sanitizeMomentumState enforces bounds, defaults, and prototype key safety', () => {
  const clean = sanitizeMomentumState({
    coins: -50,
    freeRolls: 999_999,
    settings: { flowMinutes: 999, sprintMinutes: 0, dailyGoal: -2 },
    rewards: [],
    checkpoints: JSON.parse('{"__proto__":{"x":"2026-12-26T00:00:00.000Z"},"safe":{"h1":"not-a-date"}}'),
    daily: { 'bad-day': { actions: 5 }, '2026-12-26': { actions: 3, subjects: ['Physics', 'Bogus'] } },
    masteredChapters: JSON.parse(
      '{"__proto__":{"name":"Bad"},"JEE::Physics::Optics":{"name":"Optics","subject":"Physics","masteredAt":"2026-12-26T00:00:00.000Z"}}'
    ),
  })

  assert.equal(clean.coins, 0)
  assert.equal(clean.freeRolls, 10_000)
  assert.equal(clean.settings.flowMinutes, 30)
  assert.equal(clean.settings.sprintMinutes, 1)
  assert.equal(clean.settings.dailyGoal, 1)
  assert.ok(clean.rewards.length >= 1)
  assert.equal(Object.prototype.hasOwnProperty.call(clean.checkpoints, '__proto__'), false)
  assert.equal(Object.prototype.hasOwnProperty.call(clean.checkpoints, 'safe'), false)
  assert.deepEqual(clean.daily['2026-12-26'].subjects, ['Physics'])
  assert.equal(clean.daily['bad-day'], undefined)
  assert.ok(clean.masteredChapters['JEE::Physics::Optics'])
})

test('focus sprint defaults to 60 mins and scales coins at 1 per 20 mins', () => {
  assert.equal(DEFAULT_SPRINT_MINUTES, 60)
  assert.equal(getSprintCoins(60), 3)
  assert.equal(getSprintCoins(180), 9)
  assert.equal(getSprintCoins(240), 9)
  assert.equal(getSprintCoins(40), 2)
  assert.equal(getSprintCoins(20), 1)
  assert.equal(getSprintCoins(15), 0)

  const started = reduceMomentumAction(createEmptyMomentumState(), { type: 'START_SPRINT', durationMin: 40 }, { now: NOW })
  const finished = reduceMomentumAction(started.state, { type: 'COMPLETE_SPRINT' }, { now: NOW })
  assert.equal(finished.state.coins, 2)
  assert.equal(finished.events.find((e) => e.type === 'SPRINT_COMPLETE')?.coins, 2)
})
