import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { buildCatalogIndex } from '@/features/content/catalog.js'
import { fetchManifest } from '@/features/content/manifest.js'

const ContentContext = createContext(null)

export function ContentProvider({ children, initialLessons = null }) {
  const [rawLessons, setRawLessons] = useState(() => (Array.isArray(initialLessons) ? initialLessons : []))
  const [loading, setLoading] = useState(() => !Array.isArray(initialLessons))
  const [error, setError] = useState('')
  const mountedRef = useRef(true)

  const load = useCallback(async (force = false) => {
    setLoading(true)
    setError('')
    try {
      const data = await fetchManifest(force)
      if (!mountedRef.current) return
      setRawLessons(data)
    } catch (err) {
      if (!mountedRef.current) return
      setError(err?.message || 'Failed to load lessons.')
    } finally {
      if (mountedRef.current) setLoading(false)
    }
  }, [])

  useEffect(() => {
    mountedRef.current = true
    if (!Array.isArray(initialLessons)) {
      load(false)
    }
    return () => {
      mountedRef.current = false
    }
  }, [load, initialLessons])

  const catalog = useMemo(() => buildCatalogIndex(rawLessons), [rawLessons])

  const retry = useCallback(() => load(true), [load])
  const refresh = useCallback(() => load(true), [load])

  const value = useMemo(
    () => ({
      catalog,
      lessons: catalog.lessons,
      byId: catalog.byId,
      chapters: catalog.chapters,
      subjects: catalog.subjects,
      loading,
      error,
      retry,
      refresh,
    }),
    [catalog, loading, error, retry, refresh]
  )

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useCatalog() {
  const ctx = useContext(ContentContext)
  if (!ctx) {
    throw new Error('useCatalog must be used within ContentProvider')
  }
  return ctx
}
