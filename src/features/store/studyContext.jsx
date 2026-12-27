import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { defaultStudyStore } from '@/features/store/storage.js'
import { useCatalog } from '@/features/content/contentContext.jsx'
import {
  DEFAULT_ACCENT,
  applyAccentPreference,
  applyResolvedTheme,
  resolveTheme,
  subscribeSystemTheme,
  writeMirroredAccent,
  writeMirroredTheme,
} from '@/features/appearance/theme.js'

const StudyContext = createContext(null)

export function StudyProvider({ children, store = defaultStudyStore }) {
  const { catalog } = useCatalog()
  const [state, setState] = useState(() => ({
    snapshot: store.getSnapshot(),
    storageStatus: store.getStorageStatus(),
    events: [],
  }))
  const [milestoneNotice, setMilestoneNotice] = useState(null)
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : true
  )
  const noticeTimerRef = useRef(null)

  useEffect(() => {
    const unsubscribe = store.subscribe((snapshot, storageStatus, events) => {
      setState({ snapshot, storageStatus, events })
      if (Array.isArray(events)) {
        const milestoneEvent = events.find((e) => e?.type === 'MILESTONES_EARNED' && e.items?.length)
        if (milestoneEvent) {
          setMilestoneNotice(milestoneEvent.items)
          if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current)
          noticeTimerRef.current = setTimeout(() => {
            setMilestoneNotice(null)
          }, 9000)
        }
      }
    })
    const onStorage = (event) => store.handleStorageEvent(event)
    window.addEventListener('storage', onStorage)
    return () => {
      unsubscribe()
      window.removeEventListener('storage', onStorage)
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current)
    }
  }, [store])

  useEffect(() => {
    if (catalog) {
      store.setCatalog(catalog)
    }
  }, [catalog, store])

  useEffect(() => subscribeSystemTheme(setSystemDark), [])

  const themePref = state.snapshot?.preferences?.theme || 'system'
  const diagramTheme = state.snapshot?.preferences?.diagramTheme || 'white'
  const accentPref = state.snapshot?.preferences?.accent || DEFAULT_ACCENT
  const resolvedTheme = resolveTheme(themePref, systemDark)

  useEffect(() => {
    applyResolvedTheme(resolvedTheme)
    writeMirroredTheme(themePref)
  }, [resolvedTheme, themePref])

  useEffect(() => {
    document.documentElement.dataset.diagramTheme = diagramTheme
  }, [diagramTheme])

  useEffect(() => {
    applyAccentPreference(accentPref)
    writeMirroredAccent(accentPref)
  }, [accentPref])

  const motionPref = state.snapshot?.preferences?.motion || 'system'
  useEffect(() => {
    if (typeof document === 'undefined') return
    if (motionPref === 'reduced') {
      document.documentElement.setAttribute('data-motion', 'reduced')
    } else {
      document.documentElement.removeAttribute('data-motion')
    }
  }, [motionPref])

  const fontScale = state.snapshot?.preferences?.fontScale || 100
  const measure = state.snapshot?.preferences?.measure || 72
  useEffect(() => {
    if (typeof document === 'undefined') return
    document.documentElement.style.setProperty('--reading-scale', String(fontScale / 100))
    document.documentElement.style.setProperty('--reading-measure', `${measure}ch`)
  }, [fontScale, measure])

  const dispatch = useCallback((action) => store.dispatch(action), [store])
  const retryPersist = useCallback(() => store.retryPersist(), [store])
  const recoverFromCorrupt = useCallback(() => store.recoverFromCorrupt(), [store])
  const getRawCorruptData = useCallback(() => store.getRawCorruptData(), [store])
  const dismissMilestoneNotice = useCallback(() => {
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current)
    setMilestoneNotice(null)
  }, [])

  const value = useMemo(
    () => ({
      snapshot: state.snapshot,
      storageStatus: state.storageStatus,
      resolvedTheme,
      themePreference: themePref,
      accentPreference: accentPref,
      dispatch,
      retryPersist,
      recoverFromCorrupt,
      getRawCorruptData,
      milestoneNotice,
      dismissMilestoneNotice,
    }),
    [
      state.snapshot,
      state.storageStatus,
      resolvedTheme,
      themePref,
      accentPref,
      dispatch,
      retryPersist,
      recoverFromCorrupt,
      getRawCorruptData,
      milestoneNotice,
      dismissMilestoneNotice,
    ]
  )

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>
}

export function useStudy() {
  const ctx = useContext(StudyContext)
  if (!ctx) {
    throw new Error('useStudy must be used within StudyProvider')
  }
  return ctx
}
