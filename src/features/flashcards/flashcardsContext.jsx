import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { fetchFlashcardsIndex } from '@/features/flashcards/manifest.js'
import {
  getLessonFlashcardProgress,
  loadFlashcardsState,
  reduceFlashcardsAction,
  saveFlashcardsState,
} from '@/features/flashcards/store.js'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'

const FlashcardsContext = createContext(null)

const EMPTY_DECKS = []

export function FlashcardsProvider({ children }) {
  const [index, setIndex] = useState(null)
  const [indexLoading, setIndexLoading] = useState(FEATURE_FLAGS.flashcards)
  const [indexError, setIndexError] = useState('')
  const [state, setState] = useState(loadFlashcardsState)

  const loadIndex = useCallback(async (force = false) => {
    if (!FEATURE_FLAGS.flashcards) {
      setIndexLoading(false)
      return
    }
    setIndexLoading(true)
    setIndexError('')
    try {
      const data = await fetchFlashcardsIndex(force)
      setIndex(data)
    } catch (err) {
      setIndexError(err?.message || 'Could not load flashcards index.')
    } finally {
      setIndexLoading(false)
    }
  }, [])

  useEffect(() => {
    loadIndex(false)
  }, [loadIndex])

  useEffect(() => {
    saveFlashcardsState(state)
  }, [state])

  const dispatch = useCallback((action) => {
    setState((prev) => reduceFlashcardsAction(prev, action))
  }, [])

  const getDecksForLesson = useCallback(
    (lessonId) => {
      if (!lessonId || !index?.lessons) return EMPTY_DECKS
      return index.lessons[lessonId] || EMPTY_DECKS
    },
    [index]
  )

  const getLessonStats = useCallback(
    (lessonId) => {
      const decks = getDecksForLesson(lessonId)
      return getLessonFlashcardProgress(state, decks)
    },
    [getDecksForLesson, state]
  )

  const getChapterStats = useCallback(
    (chapter) => {
      if (!chapter?.lessons?.length || !index?.lessons) {
        return { seen: 0, mastered: 0, again: 0, due: 0, starred: 0, totalCards: 0, deckCount: 0, pct: 0 }
      }
      const allDecks = []
      for (const lesson of chapter.lessons) {
        const decks = index.lessons[lesson.id]
        if (decks?.length) allDecks.push(...decks)
      }
      return getLessonFlashcardProgress(state, allDecks)
    },
    [index, state]
  )

  const value = useMemo(
    () => ({
      index,
      indexLoading,
      indexError,
      retryIndex: () => loadIndex(true),
      state,
      dispatch,
      getDecksForLesson,
      getLessonStats,
      getChapterStats,
    }),
    [index, indexLoading, indexError, loadIndex, state, dispatch, getDecksForLesson, getLessonStats, getChapterStats]
  )

  return <FlashcardsContext.Provider value={value}>{children}</FlashcardsContext.Provider>
}

export function useFlashcards() {
  const ctx = useContext(FlashcardsContext)
  if (!ctx) {
    throw new Error('useFlashcards must be used inside FlashcardsProvider')
  }
  return ctx
}
