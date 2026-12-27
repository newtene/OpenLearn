import { isValidDayKey, isValidIsoTimestamp } from '@/features/shared/calendar.js'
import { isPlainObject, isSafeKey } from '@/features/store/schema.js'

export const MOMENTUM_STORAGE_KEY = 'newtlearn_momentum_v1'
export const LEGACY_ARCADE_STORAGE_KEY = 'newtlearn_arcade_v1'
export const MOMENTUM_VERSION = 1
export const ROLL_COST = 50
export const MAX_ROLL_COST = 1000
export const MAX_REWARDS = 40
export const MAX_INVENTORY = 200
export const DEFAULT_FLOW_MINUTES = 8
export const DEFAULT_SPRINT_MINUTES = 60
export const MAX_SPRINT_MINUTES = 180
export const SPRINT_MINUTES_PER_COIN = 20
export const DEFAULT_DAILY_GOAL = 8

export const DEFAULT_REWARDS = [
  { id: 'r-song', label: '1 favorite song', rarity: 'common' },
  { id: 'r-pushups', label: '20 pushups reset', rarity: 'common' },
  { id: 'r-stretch', label: '3 min walk & water', rarity: 'common' },
  { id: 'r-snack', label: 'Grab a snack', rarity: 'common' },
  { id: 'r-scroll', label: '10 min guilt-free break', rarity: 'rare' },
  { id: 'r-vibecode', label: '15 min side project', rarity: 'rare' },
  { id: 'r-episode', label: '30 min show or gaming', rarity: 'legendary' },
  { id: 'r-movie', label: '45 min movie or nap', rarity: 'legendary' },
]

export const RARITY_CONFIG = {
  common: { label: 'Common', weight: 65, pillClass: 'bg-zinc-600/80 text-white' },
  rare: { label: 'Rare', weight: 25, pillClass: 'bg-blue-600/85 text-white' },
  legendary: { label: 'Legendary', weight: 10, pillClass: 'bg-amber-600/90 text-white' },
}

export const FLOW_TIERS = [
  { min: 0, pace: 1 },
  { min: 3, pace: 2 },
  { min: 6, pace: 3 },
]

export const STREAK_MILESTONES = {
  3: 2,
  7: 5,
  14: 8,
  30: 15,
}

const VALID_SUBJECTS = new Set(['Physics', 'Chemistry', 'Mathematics'])

export function getFlowPace(streak) {
  const s = Math.max(0, Math.floor(Number(streak) || 0))
  let pace = 1
  for (const tier of FLOW_TIERS) {
    if (s >= tier.min) pace = tier.pace
  }
  return pace
}

export function clampInt(value, min, max, fallback) {
  const n = Math.floor(Number(value))
  if (!Number.isFinite(n)) return fallback
  return Math.min(max, Math.max(min, n))
}

export function getRollCost(state) {
  return clampInt(state?.settings?.rollCost, 1, MAX_ROLL_COST, ROLL_COST)
}

export function getSprintCoins(durationMin) {
  const mins = clampInt(durationMin, 1, MAX_SPRINT_MINUTES, DEFAULT_SPRINT_MINUTES)
  return Math.floor(mins / SPRINT_MINUTES_PER_COIN)
}

export function createEmptyDailyBucket() {
  return {
    actions: 0,
    subjects: [],
    checkpoints: 0,
    quizzes: 0,
    reviews: 0,
    sprints: 0,
    goalClaimed: false,
    triadClaimed: false,
  }
}

export function createEmptyMomentumState() {
  return {
    version: MOMENTUM_VERSION,
    enabled: true,
    soundEnabled: true,
    showLessonBar: true,
    coins: 0,
    freeRolls: 0,
    lifetimeRolls: 0,
    spinsSinceRare: 0,
    spinsSinceLegendary: 0,
    streak: {
      current: 0,
      best: 0,
      lastDay: null,
    },
    flow: {
      streak: 0,
      bestStreak: 0,
      expiresAt: null,
    },
    settings: {
      flowMinutes: DEFAULT_FLOW_MINUTES,
      sprintMinutes: DEFAULT_SPRINT_MINUTES,
      dailyGoal: DEFAULT_DAILY_GOAL,
      rollCost: ROLL_COST,
    },
    checkpoints: {},
    clearedLessons: {},
    rewardedReads: {},
    rewardedQuizzes: {},
    rewardedReviews: {},
    masteredChapters: {},
    paperLog: {
      total: 0,
      byDay: {},
    },
    daily: {},
    rewards: DEFAULT_REWARDS.map((r) => ({ ...r })),
    inventory: [],
    sprint: {
      running: false,
      endsAt: null,
      durationMin: DEFAULT_SPRINT_MINUTES,
      completedCount: 0,
    },
  }
}

function sanitizeRewards(raw) {
  if (!Array.isArray(raw) || raw.length === 0) {
    return DEFAULT_REWARDS.map((r) => ({ ...r }))
  }
  const clean = []
  const seen = new Set()
  for (const item of raw.slice(0, MAX_REWARDS)) {
    if (!isPlainObject(item)) continue
    const label = typeof item.label === 'string' ? item.label.trim().slice(0, 80) : ''
    if (!label) continue
    const rarity = item.rarity === 'rare' || item.rarity === 'legendary' ? item.rarity : 'common'
    const id = typeof item.id === 'string' && isSafeKey(item.id) && !seen.has(item.id)
      ? item.id
      : `r-${clean.length}-${label.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 12)}`
    if (seen.has(id)) continue
    seen.add(id)
    clean.push({ id, label, rarity })
  }
  return clean.length > 0 ? clean : DEFAULT_REWARDS.map((r) => ({ ...r }))
}

function sanitizeStringRecord(raw, valueCheck = isValidIsoTimestamp) {
  const out = {}
  if (!isPlainObject(raw)) return out
  for (const key of Object.keys(raw)) {
    if (!isSafeKey(key)) continue
    const val = raw[key]
    if (valueCheck(val)) out[key] = typeof val === 'string' ? val : String(val)
  }
  return out
}

export function sanitizeMomentumState(raw) {
  const base = createEmptyMomentumState()
  if (!isPlainObject(raw)) return base

  base.enabled = typeof raw.enabled === 'boolean' ? raw.enabled : true
  base.soundEnabled = typeof raw.soundEnabled === 'boolean' ? raw.soundEnabled : true
  base.showLessonBar = typeof raw.showLessonBar === 'boolean' ? raw.showLessonBar : true
  base.coins = clampInt(raw.coins, 0, 1_000_000, 0)
  base.freeRolls = clampInt(raw.freeRolls, 0, 10_000, 0)
  base.lifetimeRolls = clampInt(raw.lifetimeRolls, 0, 1_000_000, 0)
  base.spinsSinceRare = clampInt(raw.spinsSinceRare, 0, 1000, 0)
  base.spinsSinceLegendary = clampInt(raw.spinsSinceLegendary, 0, 1000, 0)

  if (isPlainObject(raw.streak)) {
    base.streak = {
      current: clampInt(raw.streak.current, 0, 10_000, 0),
      best: clampInt(raw.streak.best, 0, 10_000, 0),
      lastDay: isValidDayKey(raw.streak.lastDay) ? raw.streak.lastDay : null,
    }
  }

  if (isPlainObject(raw.flow)) {
    base.flow = {
      streak: clampInt(raw.flow.streak, 0, 100_000, 0),
      bestStreak: clampInt(raw.flow.bestStreak, 0, 100_000, 0),
      expiresAt: typeof raw.flow.expiresAt === 'number' && Number.isFinite(raw.flow.expiresAt)
        ? raw.flow.expiresAt
        : null,
    }
  }

  if (isPlainObject(raw.settings)) {
    base.settings = {
      flowMinutes: clampInt(raw.settings.flowMinutes, 1, 30, DEFAULT_FLOW_MINUTES),
      sprintMinutes: clampInt(raw.settings.sprintMinutes, 1, MAX_SPRINT_MINUTES, DEFAULT_SPRINT_MINUTES),
      dailyGoal: clampInt(raw.settings.dailyGoal, 1, 200, DEFAULT_DAILY_GOAL),
      rollCost: clampInt(raw.settings.rollCost, 1, MAX_ROLL_COST, ROLL_COST),
    }
  }

  if (isPlainObject(raw.checkpoints)) {
    for (const lessonId of Object.keys(raw.checkpoints)) {
      if (!isSafeKey(lessonId)) continue
      const inner = sanitizeStringRecord(raw.checkpoints[lessonId])
      if (Object.keys(inner).length > 0) base.checkpoints[lessonId] = inner
    }
  }

  base.clearedLessons = sanitizeStringRecord(raw.clearedLessons)
  base.rewardedReads = sanitizeStringRecord(raw.rewardedReads)
  base.rewardedQuizzes = sanitizeStringRecord(raw.rewardedQuizzes)
  base.rewardedReviews = sanitizeStringRecord(raw.rewardedReviews)

  if (isPlainObject(raw.masteredChapters)) {
    for (const key of Object.keys(raw.masteredChapters)) {
      if (!isSafeKey(key)) continue
      const entry = raw.masteredChapters[key]
      if (!isPlainObject(entry)) continue
      base.masteredChapters[key] = {
        name: typeof entry.name === 'string' && entry.name.trim() ? entry.name.trim().slice(0, 120) : key,
        subject: VALID_SUBJECTS.has(entry.subject) ? entry.subject : '',
        masteredAt: isValidIsoTimestamp(entry.masteredAt) ? entry.masteredAt : new Date(0).toISOString(),
      }
    }
  }

  if (isPlainObject(raw.paperLog)) {
    const byDay = {}
    if (isPlainObject(raw.paperLog.byDay)) {
      for (const dayKey of Object.keys(raw.paperLog.byDay)) {
        if (!isValidDayKey(dayKey)) continue
        byDay[dayKey] = clampInt(raw.paperLog.byDay[dayKey], 0, 10_000, 0)
      }
    }
    base.paperLog = {
      total: clampInt(raw.paperLog.total, 0, 1_000_000, 0),
      byDay,
    }
  }

  if (isPlainObject(raw.daily)) {
    for (const dayKey of Object.keys(raw.daily)) {
      if (!isValidDayKey(dayKey)) continue
      const entry = raw.daily[dayKey]
      if (!isPlainObject(entry)) continue
      const subjects = Array.isArray(entry.subjects)
        ? Array.from(new Set(entry.subjects.filter((s) => VALID_SUBJECTS.has(s))))
        : []
      base.daily[dayKey] = {
        actions: clampInt(entry.actions, 0, 10_000, 0),
        subjects,
        checkpoints: clampInt(entry.checkpoints, 0, 10_000, 0),
        quizzes: clampInt(entry.quizzes, 0, 10_000, 0),
        reviews: clampInt(entry.reviews, 0, 10_000, 0),
        sprints: clampInt(entry.sprints, 0, 10_000, 0),
        goalClaimed: Boolean(entry.goalClaimed),
        triadClaimed: Boolean(entry.triadClaimed),
      }
    }
  }

  base.rewards = sanitizeRewards(raw.rewards)

  if (Array.isArray(raw.inventory)) {
    base.inventory = raw.inventory
      .slice(0, MAX_INVENTORY)
      .filter((item) => isPlainObject(item) && typeof item.label === 'string')
      .map((item, i) => ({
        id: typeof item.id === 'string' ? item.id.slice(0, 80) : `inv-${i}`,
        rewardId: typeof item.rewardId === 'string' ? item.rewardId.slice(0, 80) : '',
        label: item.label.slice(0, 80),
        rarity: item.rarity === 'rare' || item.rarity === 'legendary' ? item.rarity : 'common',
        wonAt: isValidIsoTimestamp(item.wonAt) ? item.wonAt : new Date(0).toISOString(),
        claimed: Boolean(item.claimed),
      }))
  }

  if (isPlainObject(raw.sprint)) {
    base.sprint = {
      running: Boolean(raw.sprint.running),
      endsAt: typeof raw.sprint.endsAt === 'number' && Number.isFinite(raw.sprint.endsAt)
        ? raw.sprint.endsAt
        : null,
      durationMin: clampInt(raw.sprint.durationMin, 1, MAX_SPRINT_MINUTES, base.settings.sprintMinutes),
      completedCount: clampInt(raw.sprint.completedCount, 0, 100_000, 0),
    }
  }

  return base
}

export function migrateLegacyArcadeState(rawLegacy) {
  if (!isPlainObject(rawLegacy)) return createEmptyMomentumState()

  const migratedDaily = {}
  if (isPlainObject(rawLegacy.daily)) {
    for (const dayKey of Object.keys(rawLegacy.daily)) {
      if (!isValidDayKey(dayKey)) continue
      const entry = rawLegacy.daily[dayKey]
      if (!isPlainObject(entry)) continue
      migratedDaily[dayKey] = {
        actions: entry.actions,
        subjects: entry.subjects,
        checkpoints: entry.checkpoints,
        quizzes: entry.quizzes,
        reviews: entry.reviews,
        sprints: entry.sprints,
        goalClaimed: Boolean(entry.goalClaimed),
        triadClaimed: Boolean(entry.triadClaimed ?? entry.raidClaimed),
      }
    }
  }

  const migratedSettings = isPlainObject(rawLegacy.settings)
    ? {
        flowMinutes: rawLegacy.settings.flowMinutes ?? rawLegacy.settings.comboMinutes,
        sprintMinutes: rawLegacy.settings.sprintMinutes,
        dailyGoal: rawLegacy.settings.dailyGoal,
      }
    : undefined

  return sanitizeMomentumState({
    version: MOMENTUM_VERSION,
    enabled: rawLegacy.enabled,
    soundEnabled: rawLegacy.soundEnabled,
    showLessonBar: true,
    coins: rawLegacy.coins ?? rawLegacy.tokens,
    freeRolls: rawLegacy.freeRolls ?? rawLegacy.freeSpins,
    lifetimeRolls: rawLegacy.lifetimeRolls ?? rawLegacy.lifetimeSpins,
    spinsSinceRare: rawLegacy.spinsSinceRare,
    spinsSinceLegendary: rawLegacy.spinsSinceLegendary,
    streak: rawLegacy.streak,
    flow: rawLegacy.flow ?? rawLegacy.combo,
    settings: migratedSettings,
    checkpoints: rawLegacy.checkpoints,
    clearedLessons: rawLegacy.clearedLessons,
    rewardedReads: rawLegacy.rewardedReads,
    rewardedQuizzes: rawLegacy.rewardedQuizzes,
    rewardedReviews: rawLegacy.rewardedReviews,
    masteredChapters: {},
    paperLog: rawLegacy.paperLog ?? rawLegacy.externalLog,
    daily: migratedDaily,
    rewards: rawLegacy.rewards,
    inventory: rawLegacy.inventory,
    sprint: rawLegacy.sprint,
  })
}

export function rollWeightedReward(
  rewards,
  { rng = Math.random, spinsSinceRare = 0, spinsSinceLegendary = 0 } = {}
) {
  const pool = Array.isArray(rewards) && rewards.length > 0 ? rewards : DEFAULT_REWARDS
  const byRarity = {
    common: pool.filter((r) => r.rarity === 'common'),
    rare: pool.filter((r) => r.rarity === 'rare'),
    legendary: pool.filter((r) => r.rarity === 'legendary'),
  }

  // Soft pity keeps rolls genuinely rewarding without rigging streaks.
  let chosenRarity
  if (spinsSinceLegendary >= 11 && byRarity.legendary.length > 0) {
    chosenRarity = 'legendary'
  } else if (spinsSinceRare >= 4 && byRarity.rare.length > 0) {
    const r = rng()
    chosenRarity = r < 0.15 && byRarity.legendary.length > 0 ? 'legendary' : 'rare'
  } else {
    const r = rng() * 100
    if (r < RARITY_CONFIG.legendary.weight && byRarity.legendary.length > 0) {
      chosenRarity = 'legendary'
    } else if (r < RARITY_CONFIG.legendary.weight + RARITY_CONFIG.rare.weight && byRarity.rare.length > 0) {
      chosenRarity = 'rare'
    } else if (byRarity.common.length > 0) {
      chosenRarity = 'common'
    } else {
      chosenRarity = pool[0].rarity
    }
  }

  const bucket = byRarity[chosenRarity].length > 0 ? byRarity[chosenRarity] : pool
  const idx = Math.min(bucket.length - 1, Math.floor(rng() * bucket.length))
  return bucket[idx]
}

export function loadMomentumState(storage) {
  try {
    const target = storage || (typeof window !== 'undefined' ? window.localStorage : null)
    if (!target) return createEmptyMomentumState()
    const raw = target.getItem(MOMENTUM_STORAGE_KEY)
    if (raw) {
      return sanitizeMomentumState(JSON.parse(raw))
    }
    const legacyRaw = target.getItem(LEGACY_ARCADE_STORAGE_KEY)
    if (legacyRaw) {
      return migrateLegacyArcadeState(JSON.parse(legacyRaw))
    }
    return createEmptyMomentumState()
  } catch {
    return createEmptyMomentumState()
  }
}

export function saveMomentumState(state, storage) {
  try {
    const target = storage || (typeof window !== 'undefined' ? window.localStorage : null)
    if (!target) return false
    target.setItem(MOMENTUM_STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}
