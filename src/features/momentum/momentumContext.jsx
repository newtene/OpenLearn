import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import {
  DEFAULT_FLOW_MINUTES,
  LEGACY_ARCADE_STORAGE_KEY,
  MOMENTUM_STORAGE_KEY,
  getFlowPace,
  loadMomentumState,
  saveMomentumState,
} from '@/features/momentum/schema.js'
import { reduceMomentumAction } from '@/features/momentum/reducer.js'
import {
  playChapterMastered,
  playCheckpoint,
  playCoin,
  playFlowUp,
  playReward,
  playStreak,
  playSuccess,
} from '@/features/momentum/sfx.js'
import { useStudy } from '@/features/store/studyContext.jsx'

const MomentumContext = createContext(null)

function checkReducedMotion(prefMotion) {
  if (prefMotion === 'reduced') return true
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }
  return false
}

function loadInitialState() {
  const loaded = loadMomentumState()
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const hasNew = window.localStorage.getItem(MOMENTUM_STORAGE_KEY) !== null
      const hasLegacy = window.localStorage.getItem(LEGACY_ARCADE_STORAGE_KEY) !== null
      if (!hasNew && hasLegacy) {
        saveMomentumState(loaded)
      }
    }
  } catch {
    // Ignore storage access errors
  }
  return loaded
}

function formatCoins(coins) {
  return `+${coins} coin${coins === 1 ? '' : 's'}`
}

export function MomentumProvider({ children }) {
  const { snapshot } = useStudy()
  const reducedMotion = checkReducedMotion(snapshot?.preferences?.motion)

  const [state, setState] = useState(loadInitialState)
  const stateRef = useRef(state)
  stateRef.current = state

  const [nowMs, setNowMs] = useState(() => Date.now())
  const [toast, setToast] = useState(null)
  const [pulseEvent, setPulseEvent] = useState(null)
  const [confettiBurst, setConfettiBurst] = useState(null)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const toastTimerRef = useRef(null)
  const burstSeqRef = useRef(0)
  const pulseSeqRef = useRef(0)

  const triggerConfetti = useCallback((intensity = 'small') => {
    if (reducedMotion) return
    burstSeqRef.current += 1
    setConfettiBurst({ id: burstSeqRef.current, intensity })
  }, [reducedMotion])

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = null
    setToast(null)
  }, [])

  const showToast = useCallback((payload, durationMs = 2800) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToast({ id: Date.now() + Math.random(), ...payload })
    toastTimerRef.current = setTimeout(() => setToast(null), durationMs)
  }, [])

  const emitPulse = useCallback((payload) => {
    pulseSeqRef.current += 1
    setPulseEvent({ id: pulseSeqRef.current, ...payload })
  }, [])

  const processEvents = useCallback((events, nextState) => {
    if (!Array.isArray(events) || events.length === 0) return
    const sound = nextState.soundEnabled

    const chapterMastered = events.find((e) => e.type === 'CHAPTER_MASTERED')
    const streakMilestone = events.find((e) => e.type === 'STREAK_MILESTONE')
    const lessonClear = events.find((e) => e.type === 'LESSON_CLEAR')
    const sprintDone = events.find((e) => e.type === 'SPRINT_COMPLETE')
    const triadComplete = events.find((e) => e.type === 'TRIAD_COMPLETE')
    const dailyGoal = events.find((e) => e.type === 'DAILY_GOAL_HIT')
    const rewardWon = events.find((e) => e.type === 'REWARD_WON')
    const gain = events.find((e) => e.type === 'MOMENTUM_GAIN')

    if (chapterMastered) {
      if (sound) playChapterMastered()
      triggerConfetti('big')
      emitPulse({
        chapterKey: chapterMastered.chapterKey,
        chapterName: chapterMastered.chapterName,
        coins: chapterMastered.coins,
        kind: 'chapter-mastered',
        label: 'Chapter mastered',
        mastered: true,
        pace: getFlowPace(nextState.flow?.streak || 0),
      })
      showToast({
        tone: 'legendary',
        title: `${chapterMastered.chapterName} mastered`,
        detail: `${formatCoins(chapterMastered.coins)} · +${chapterMastered.freeRolls} free roll`,
        coins: chapterMastered.coins,
        chapterKey: chapterMastered.chapterKey,
        chapterName: chapterMastered.chapterName,
        mastered: true,
      }, 4200)
      return
    }

    if (gain) {
      emitPulse({
        chapterKey: gain.chapterKey,
        chapterName: gain.chapterName,
        coins: gain.coins,
        kind: gain.kind,
        label: gain.label,
        mastered: false,
        pace: gain.pace,
      })
    }

    if (streakMilestone) {
      if (sound) playStreak()
      triggerConfetti('medium')
      showToast({
        tone: 'legendary',
        title: `${streakMilestone.days}-day streak`,
        detail: formatCoins(streakMilestone.coins),
        coins: streakMilestone.coins,
        chapterKey: gain?.chapterKey || '',
        chapterName: gain?.chapterName || '',
        mastered: false,
      }, 3600)
      return
    }

    if (lessonClear) {
      if (sound) playSuccess()
      triggerConfetti('medium')
      showToast({
        tone: 'success',
        title: 'Lesson clear',
        detail: formatCoins(lessonClear.coins + (gain?.coins || 0)),
        coins: lessonClear.coins + (gain?.coins || 0),
        chapterKey: lessonClear.chapterKey,
        chapterName: lessonClear.chapterName,
        mastered: false,
      }, 3400)
      return
    }

    if (sprintDone) {
      if (sound) playSuccess()
      triggerConfetti('medium')
      showToast({
        tone: 'success',
        title: 'Sprint complete',
        detail: formatCoins(sprintDone.coins),
        coins: sprintDone.coins,
        chapterKey: '',
        chapterName: '',
        mastered: false,
      }, 3400)
      return
    }

    if (triadComplete) {
      if (sound) playReward('legendary')
      triggerConfetti('medium')
      showToast({
        tone: 'legendary',
        title: 'Daily triad complete',
        detail: `${formatCoins(triadComplete.coins)} · P + C + M logged`,
        coins: triadComplete.coins,
        chapterKey: gain?.chapterKey || '',
        chapterName: gain?.chapterName || '',
        mastered: false,
      }, 3600)
      return
    }

    if (dailyGoal) {
      if (sound) playReward('rare')
      triggerConfetti('small')
      showToast({
        tone: 'accent',
        title: 'Daily goal reached',
        detail: formatCoins(dailyGoal.coins),
        coins: dailyGoal.coins,
        chapterKey: gain?.chapterKey || '',
        chapterName: gain?.chapterName || '',
        mastered: false,
      }, 3200)
      return
    }

    if (rewardWon) {
      // Reward wheel plays its own synchronized sound & reveal after animation ends.
      return
    }

    if (gain) {
      if (sound) {
        if (gain.flowUp) playFlowUp(gain.pace)
        else if (gain.kind === 'checkpoint') playCheckpoint()
        else playCoin()
      }

      const paceLabel = gain.pace > 1 ? ` · ${gain.pace}x flow` : ''
      showToast({
        tone: gain.flowUp ? 'accent' : 'default',
        title: gain.label,
        detail: `${formatCoins(gain.coins)}${paceLabel}`,
        coins: gain.coins,
        chapterKey: gain.chapterKey,
        chapterName: gain.chapterName,
        mastered: false,
      }, 2600)
    }
  }, [emitPulse, showToast, triggerConfetti])

  const dispatch = useCallback((action, opts = {}) => {
    const prev = stateRef.current
    const result = reduceMomentumAction(prev, action, { now: new Date(), ...opts })
    if (result.changed) {
      stateRef.current = result.state
      setState(result.state)
      saveMomentumState(result.state)
      if (!opts.silent) {
        processEvents(result.events, result.state)
      }
    }
    return result
  }, [processEvents])

  // Sync changes across tabs
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== MOMENTUM_STORAGE_KEY) return
      const loaded = loadMomentumState()
      stateRef.current = loaded
      setState(loaded)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  // Run 1-second tick ONLY when flow timer or sprint timer is active
  const needsTick = Boolean(
    (state.flow?.expiresAt && state.flow.streak > 0) ||
    (state.sprint?.running && state.sprint.endsAt)
  )

  useEffect(() => {
    if (!needsTick) return undefined
    setNowMs(Date.now())
    const id = window.setInterval(() => {
      const current = Date.now()
      setNowMs(current)
      const curState = stateRef.current
      if (curState.flow?.expiresAt && curState.flow.streak > 0 && current >= curState.flow.expiresAt) {
        dispatch({ type: 'TICK_FLOW' }, { silent: true })
      }
      if (curState.sprint?.running && curState.sprint.endsAt && current >= curState.sprint.endsAt) {
        dispatch({ type: 'COMPLETE_SPRINT' })
      }
    }, 1000)
    return () => window.clearInterval(id)
  }, [needsTick, dispatch])

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  useEffect(() => () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
  }, [])

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await document.documentElement.requestFullscreen()
      }
    } catch {
      // Fullscreen may be unsupported on some mobile browsers
    }
  }, [])

  const flowRemainingMs = state.flow?.expiresAt ? Math.max(0, state.flow.expiresAt - nowMs) : 0
  const flowWindowMs = (state.settings?.flowMinutes || DEFAULT_FLOW_MINUTES) * 60_000
  const flowFraction = flowWindowMs > 0 ? Math.min(1, flowRemainingMs / flowWindowMs) : 0
  const flowPace = flowRemainingMs > 0 ? getFlowPace(state.flow?.streak || 0) : 1
  const sprintRemainingMs = state.sprint?.running && state.sprint.endsAt
    ? Math.max(0, state.sprint.endsAt - nowMs)
    : 0

  const value = useMemo(
    () => ({
      state,
      dispatch,
      reducedMotion,
      toast,
      dismissToast,
      pulseEvent,
      confettiBurst,
      triggerConfetti,
      showToast,
      nowMs,
      flowRemainingMs,
      flowFraction,
      flowPace,
      sprintRemainingMs,
      isFullscreen,
      toggleFullscreen,
    }),
    [
      state,
      dispatch,
      reducedMotion,
      toast,
      dismissToast,
      pulseEvent,
      confettiBurst,
      triggerConfetti,
      showToast,
      nowMs,
      flowRemainingMs,
      flowFraction,
      flowPace,
      sprintRemainingMs,
      isFullscreen,
      toggleFullscreen,
    ]
  )

  return <MomentumContext.Provider value={value}>{children}</MomentumContext.Provider>
}

export function useMomentum() {
  const ctx = useContext(MomentumContext)
  if (!ctx) {
    throw new Error('useMomentum must be used within MomentumProvider')
  }
  return ctx
}
