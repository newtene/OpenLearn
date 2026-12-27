import { addCalendarDays, getLocalDay } from '@/features/shared/calendar.js'
import { getOwn, hasOwn, isSafeKey } from '@/features/store/schema.js'
import {
  DEFAULT_DAILY_GOAL,
  DEFAULT_FLOW_MINUTES,
  DEFAULT_SPRINT_MINUTES,
  MAX_INVENTORY,
  MAX_REWARDS,
  MAX_ROLL_COST,
  MAX_SPRINT_MINUTES,
  STREAK_MILESTONES,
  clampInt,
  createEmptyDailyBucket,
  createEmptyMomentumState,
  getFlowPace,
  getRollCost,
  getSprintCoins,
  rollWeightedReward,
} from '@/features/momentum/schema.js'

const VALID_SUBJECTS = new Set(['Physics', 'Chemistry', 'Mathematics'])

function advanceDailyStreak(streak, todayKey) {
  const prev = streak || { current: 0, best: 0, lastDay: null }
  if (prev.lastDay === todayKey) return { streak: prev, milestone: null }
  const yesterday = addCalendarDays(todayKey, -1)
  const current = prev.lastDay === yesterday ? prev.current + 1 : 1
  const best = Math.max(prev.best || 0, current)
  const bonusCoins = getOwn(STREAK_MILESTONES, current, 0)
  const milestone = bonusCoins > 0 ? { days: current, coins: bonusCoins } : null
  return { streak: { current, best, lastDay: todayKey }, milestone }
}

function applyMomentumGain(
  state,
  {
    coins = 0,
    kind = 'gain',
    label = 'Study action',
    subject = '',
    chapterKey = '',
    chapterName = '',
    dailyField = null,
  },
  { nowMs, todayKey }
) {
  const events = []
  const cleanSubject = VALID_SUBJECTS.has(subject) ? subject : ''

  const flowWindowMs = (state.settings?.flowMinutes || DEFAULT_FLOW_MINUTES) * 60_000
  const activeFlow = Boolean(state.flow?.expiresAt && state.flow.expiresAt > nowMs)
  const prevFlowStreak = activeFlow ? state.flow.streak : 0
  const prevPace = getFlowPace(prevFlowStreak)
  const nextFlowStreak = prevFlowStreak + 1
  const nextPace = getFlowPace(nextFlowStreak)
  const bestStreak = Math.max(state.flow?.bestStreak || 0, nextFlowStreak)
  const flowUp = nextPace > prevPace

  let nextCoins = state.coins + coins

  // Daily streak & milestone bonuses
  const { streak: nextDailyStreak, milestone: streakMilestone } = advanceDailyStreak(state.streak, todayKey)
  if (streakMilestone) {
    nextCoins += streakMilestone.coins
    events.push({ type: 'STREAK_MILESTONE', days: streakMilestone.days, coins: streakMilestone.coins })
  }

  // Daily goal & 3-subject triad bonuses
  const prevDaily = { ...createEmptyDailyBucket(), ...getOwn(state.daily, todayKey) }
  const nextSubjects = cleanSubject && !prevDaily.subjects.includes(cleanSubject)
    ? [...prevDaily.subjects, cleanSubject]
    : prevDaily.subjects
  const nextActions = prevDaily.actions + 1
  const nextDailyBucket = {
    ...prevDaily,
    actions: nextActions,
    subjects: nextSubjects,
    ...(dailyField ? { [dailyField]: (prevDaily[dailyField] || 0) + 1 } : {}),
  }

  const dailyGoal = state.settings?.dailyGoal || DEFAULT_DAILY_GOAL
  if (!nextDailyBucket.goalClaimed && nextActions >= dailyGoal) {
    nextDailyBucket.goalClaimed = true
    nextCoins += 3
    events.push({ type: 'DAILY_GOAL_HIT', coins: 3, goal: dailyGoal })
  }

  if (!nextDailyBucket.triadClaimed && nextSubjects.length === 3) {
    nextDailyBucket.triadClaimed = true
    nextCoins += 4
    events.push({ type: 'TRIAD_COMPLETE', coins: 4 })
  }

  events.unshift({
    type: 'MOMENTUM_GAIN',
    kind,
    label,
    coins,
    pace: nextPace,
    flowUp,
    subject: cleanSubject,
    chapterKey: chapterKey || '',
    chapterName: chapterName || '',
    streak: nextFlowStreak,
  })

  return {
    state: {
      ...state,
      coins: nextCoins,
      streak: nextDailyStreak,
      flow: {
        streak: nextFlowStreak,
        bestStreak,
        expiresAt: nowMs + flowWindowMs,
      },
      daily: {
        ...state.daily,
        [todayKey]: nextDailyBucket,
      },
    },
    events,
  }
}

export function reduceMomentumAction(state, action, { now = new Date(), rng = Math.random } = {}) {
  const type = action?.type
  if (!type) return { state, events: [], changed: false }
  const nowMs = now instanceof Date ? now.getTime() : Number(now)
  const nowIso = new Date(nowMs).toISOString()
  const todayKey = getLocalDay(new Date(nowMs))

  switch (type) {
    case 'SET_ENABLED': {
      const enabled = Boolean(action.enabled)
      if (state.enabled === enabled) return { state, events: [], changed: false }
      return { state: { ...state, enabled }, events: [], changed: true }
    }

    case 'SET_SOUND': {
      const soundEnabled = Boolean(action.soundEnabled)
      if (state.soundEnabled === soundEnabled) return { state, events: [], changed: false }
      return { state: { ...state, soundEnabled }, events: [], changed: true }
    }

    case 'SET_SHOW_LESSON_BAR': {
      const showLessonBar = Boolean(action.showLessonBar)
      if (state.showLessonBar === showLessonBar) return { state, events: [], changed: false }
      return { state: { ...state, showLessonBar }, events: [], changed: true }
    }

    case 'UPDATE_SETTINGS': {
      const patch = action.settings || {}
      const nextSettings = {
        flowMinutes: patch.flowMinutes !== undefined
          ? clampInt(patch.flowMinutes, 1, 30, state.settings.flowMinutes)
          : state.settings.flowMinutes,
        sprintMinutes: patch.sprintMinutes !== undefined
          ? clampInt(patch.sprintMinutes, 1, MAX_SPRINT_MINUTES, state.settings.sprintMinutes)
          : state.settings.sprintMinutes,
        dailyGoal: patch.dailyGoal !== undefined
          ? clampInt(patch.dailyGoal, 1, 200, state.settings.dailyGoal)
          : state.settings.dailyGoal,
        rollCost: patch.rollCost !== undefined
          ? clampInt(patch.rollCost, 1, MAX_ROLL_COST, getRollCost(state))
          : getRollCost(state),
      }
      return { state: { ...state, settings: nextSettings }, events: [], changed: true }
    }

    case 'TICK_FLOW': {
      if (!state.flow?.expiresAt || state.flow.streak === 0) {
        return { state, events: [], changed: false }
      }
      if (nowMs < state.flow.expiresAt) {
        return { state, events: [], changed: false }
      }
      return {
        state: {
          ...state,
          flow: { ...state.flow, streak: 0, expiresAt: null },
        },
        events: [{ type: 'FLOW_EXPIRED' }],
        changed: true,
      }
    }

    case 'CLEAR_CHECKPOINT': {
      const {
        lessonId,
        headingId,
        totalCheckpoints = 0,
        subject = '',
        chapterKey = '',
        chapterName = '',
      } = action
      if (!isSafeKey(lessonId) || !isSafeKey(headingId)) return { state, events: [], changed: false }
      const lessonMap = getOwn(state.checkpoints, lessonId) || {}
      if (hasOwn(lessonMap, headingId)) return { state, events: [], changed: false }

      const nextLessonMap = { ...lessonMap, [headingId]: nowIso }
      let nextState = {
        ...state,
        checkpoints: {
          ...state.checkpoints,
          [lessonId]: nextLessonMap,
        },
      }

      const clearedCount = Object.keys(nextLessonMap).length
      const res = applyMomentumGain(
        nextState,
        {
          coins: 1,
          kind: 'checkpoint',
          label: 'Topic cleared',
          subject,
          chapterKey,
          chapterName,
          dailyField: 'checkpoints',
        },
        { nowMs, todayKey }
      )
      nextState = res.state
      const events = [...res.events]

      if (
        totalCheckpoints > 0 &&
        clearedCount >= totalCheckpoints &&
        !hasOwn(nextState.clearedLessons, lessonId)
      ) {
        nextState = {
          ...nextState,
          coins: nextState.coins + 2,
          clearedLessons: {
            ...nextState.clearedLessons,
            [lessonId]: nowIso,
          },
        }
        events.push({
          type: 'LESSON_CLEAR',
          lessonId,
          coins: 2,
          subject: VALID_SUBJECTS.has(subject) ? subject : '',
          chapterKey: chapterKey || '',
          chapterName: chapterName || '',
        })
      }

      return { state: nextState, events, changed: true }
    }

    case 'REWARD_READ': {
      const { lessonId, subject = '', chapterKey = '', chapterName = '' } = action
      if (!isSafeKey(lessonId)) return { state, events: [], changed: false }
      if (hasOwn(state.rewardedReads, lessonId)) return { state, events: [], changed: false }
      const nextState = {
        ...state,
        rewardedReads: { ...state.rewardedReads, [lessonId]: nowIso },
      }
      const res = applyMomentumGain(
        nextState,
        {
          coins: 2,
          kind: 'read',
          label: 'Lesson read',
          subject,
          chapterKey,
          chapterName,
        },
        { nowMs, todayKey }
      )
      return { state: res.state, events: res.events, changed: true }
    }

    case 'REWARD_QUIZ': {
      const {
        lessonId,
        questionId,
        isCorrect,
        difficulty = 'medium',
        subject = '',
        chapterKey = '',
        chapterName = '',
      } = action
      if (!isSafeKey(lessonId) || !isSafeKey(questionId)) return { state, events: [], changed: false }
      const key = `${lessonId}::${questionId}`
      if (!isSafeKey(key) || hasOwn(state.rewardedQuizzes, key)) {
        return { state, events: [], changed: false }
      }
      const diff = String(difficulty || 'medium').toLowerCase()
      const coins = isCorrect ? (diff === 'hard' ? 3 : 2) : 1
      const nextState = {
        ...state,
        rewardedQuizzes: { ...state.rewardedQuizzes, [key]: nowIso },
      }
      const res = applyMomentumGain(
        nextState,
        {
          coins,
          kind: isCorrect ? 'quiz-correct' : 'quiz-attempt',
          label: isCorrect ? (diff === 'hard' ? 'Hard MCQ solved' : 'MCQ correct') : 'MCQ attempted',
          subject,
          chapterKey,
          chapterName,
          dailyField: 'quizzes',
        },
        { nowMs, todayKey }
      )
      return { state: res.state, events: res.events, changed: true }
    }

    case 'REWARD_REVIEW': {
      const {
        lessonId,
        questionId,
        isCorrect,
        subject = '',
        chapterKey = '',
        chapterName = '',
      } = action
      if (!isSafeKey(lessonId) || !isSafeKey(questionId)) return { state, events: [], changed: false }
      const key = `${lessonId}::${questionId}::${todayKey}`
      if (!isSafeKey(key) || hasOwn(state.rewardedReviews, key)) {
        return { state, events: [], changed: false }
      }
      const coins = isCorrect ? 3 : 1
      const nextState = {
        ...state,
        rewardedReviews: { ...state.rewardedReviews, [key]: nowIso },
      }
      const res = applyMomentumGain(
        nextState,
        {
          coins,
          kind: isCorrect ? 'review-correct' : 'review-attempt',
          label: isCorrect ? 'Review cleared' : 'Retry logged',
          subject,
          chapterKey,
          chapterName,
          dailyField: 'reviews',
        },
        { nowMs, todayKey }
      )
      return { state: res.state, events: res.events, changed: true }
    }

    case 'SYNC_CHAPTER_MASTERY': {
      const { chapterKey, chapterName = '', subject = '', isMastered = false, silent = false } = action
      if (!isSafeKey(chapterKey) || !isMastered) return { state, events: [], changed: false }
      if (hasOwn(state.masteredChapters, chapterKey)) return { state, events: [], changed: false }

      const cleanSubject = VALID_SUBJECTS.has(subject) ? subject : ''
      const cleanName = typeof chapterName === 'string' && chapterName.trim()
        ? chapterName.trim().slice(0, 120)
        : chapterKey

      const nextMasteredChapters = {
        ...state.masteredChapters,
        [chapterKey]: {
          name: cleanName,
          subject: cleanSubject,
          masteredAt: nowIso,
        },
      }

      if (silent) {
        return {
          state: {
            ...state,
            masteredChapters: nextMasteredChapters,
          },
          events: [],
          changed: true,
        }
      }

      return {
        state: {
          ...state,
          coins: state.coins + 5,
          freeRolls: state.freeRolls + 1,
          masteredChapters: nextMasteredChapters,
        },
        events: [
          {
            type: 'CHAPTER_MASTERED',
            chapterKey,
            chapterName: cleanName,
            subject: cleanSubject,
            coins: 5,
            freeRolls: 1,
          },
        ],
        changed: true,
      }
    }

    case 'LOG_PAPER': {
      const { subject = '', chapterKey = '', chapterName = '' } = action
      const nextByDay = {
        ...state.paperLog.byDay,
        [todayKey]: (getOwn(state.paperLog.byDay, todayKey, 0)) + 1,
      }
      const nextState = {
        ...state,
        paperLog: {
          total: state.paperLog.total + 1,
          byDay: nextByDay,
        },
      }
      const res = applyMomentumGain(
        nextState,
        {
          coins: 1,
          kind: 'paper',
          label: 'Problem solved',
          subject,
          chapterKey,
          chapterName,
        },
        { nowMs, todayKey }
      )
      return { state: res.state, events: res.events, changed: true }
    }

    case 'START_SPRINT': {
      const durationMin = clampInt(
        action.durationMin ?? state.settings?.sprintMinutes,
        1,
        MAX_SPRINT_MINUTES,
        DEFAULT_SPRINT_MINUTES
      )
      return {
        state: {
          ...state,
          sprint: {
            ...state.sprint,
            running: true,
            durationMin,
            endsAt: nowMs + durationMin * 60_000,
          },
        },
        events: [],
        changed: true,
      }
    }

    case 'STOP_SPRINT': {
      if (!state.sprint?.running && !state.sprint?.endsAt) {
        return { state, events: [], changed: false }
      }
      return {
        state: {
          ...state,
          sprint: {
            ...state.sprint,
            running: false,
            endsAt: null,
          },
        },
        events: [],
        changed: true,
      }
    }

    case 'COMPLETE_SPRINT': {
      if (!state.sprint?.running) return { state, events: [], changed: false }
      const sprintCoins = getSprintCoins(state.sprint.durationMin)
      const nextState = {
        ...state,
        sprint: {
          ...state.sprint,
          running: false,
          endsAt: null,
          completedCount: (state.sprint.completedCount || 0) + 1,
        },
      }
      const res = applyMomentumGain(
        nextState,
        {
          coins: sprintCoins,
          kind: 'sprint',
          label: 'Sprint complete',
          dailyField: 'sprints',
        },
        { nowMs, todayKey }
      )
      return {
        state: res.state,
        events: [...res.events, { type: 'SPRINT_COMPLETE', coins: sprintCoins }],
        changed: true,
      }
    }

    case 'ROLL_REWARD': {
      const useFree = state.freeRolls > 0
      const rollCost = getRollCost(state)
      if (!useFree && state.coins < rollCost) {
        return { state, events: [], changed: false }
      }
      const won = action.forcedReward || rollWeightedReward(state.rewards, {
        rng,
        spinsSinceRare: state.spinsSinceRare,
        spinsSinceLegendary: state.spinsSinceLegendary,
      })
      const entry = {
        id: `inv-${nowMs}-${Math.floor(rng() * 1e6)}`,
        rewardId: won.id,
        label: won.label,
        rarity: won.rarity,
        wonAt: nowIso,
        claimed: false,
      }
      const nextSpinsSinceLegendary = won.rarity === 'legendary' ? 0 : state.spinsSinceLegendary + 1
      const nextSpinsSinceRare = won.rarity === 'rare' || won.rarity === 'legendary'
        ? 0
        : state.spinsSinceRare + 1
      return {
        state: {
          ...state,
          coins: useFree ? state.coins : state.coins - rollCost,
          freeRolls: useFree ? state.freeRolls - 1 : state.freeRolls,
          lifetimeRolls: state.lifetimeRolls + 1,
          spinsSinceRare: nextSpinsSinceRare,
          spinsSinceLegendary: nextSpinsSinceLegendary,
          inventory: [entry, ...state.inventory].slice(0, MAX_INVENTORY),
        },
        events: [{ type: 'REWARD_WON', entry, usedFreeRoll: useFree }],
        changed: true,
      }
    }

    case 'TOGGLE_CLAIM_REWARD': {
      const { inventoryId } = action
      if (!inventoryId) return { state, events: [], changed: false }
      let found = false
      const nextInv = state.inventory.map((item) => {
        if (item.id !== inventoryId) return item
        found = true
        return { ...item, claimed: !item.claimed }
      })
      if (!found) return { state, events: [], changed: false }
      return { state: { ...state, inventory: nextInv }, events: [], changed: true }
    }

    case 'DELETE_INVENTORY_ITEM': {
      const { inventoryId } = action
      if (!inventoryId) return { state, events: [], changed: false }
      const nextInv = state.inventory.filter((item) => item.id !== inventoryId)
      if (nextInv.length === state.inventory.length) return { state, events: [], changed: false }
      return { state: { ...state, inventory: nextInv }, events: [], changed: true }
    }

    case 'ADD_REWARD': {
      if (state.rewards.length >= MAX_REWARDS) return { state, events: [], changed: false }
      const label = typeof action.label === 'string' ? action.label.trim().slice(0, 80) : ''
      if (!label) return { state, events: [], changed: false }
      const rarity = action.rarity === 'rare' || action.rarity === 'legendary' ? action.rarity : 'common'
      const id = `r-${nowMs}-${Math.floor(rng() * 1e4)}`
      return {
        state: { ...state, rewards: [...state.rewards, { id, label, rarity }] },
        events: [],
        changed: true,
      }
    }

    case 'DELETE_REWARD': {
      if (state.rewards.length <= 1) return { state, events: [], changed: false }
      const nextRewards = state.rewards.filter((r) => r.id !== action.rewardId)
      if (nextRewards.length === state.rewards.length) return { state, events: [], changed: false }
      return { state: { ...state, rewards: nextRewards }, events: [], changed: true }
    }

    case 'RESET_MOMENTUM': {
      return { state: createEmptyMomentumState(), events: [], changed: true }
    }

    default:
      return { state, events: [], changed: false }
  }
}
