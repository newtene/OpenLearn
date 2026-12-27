import { getLocalDay } from '@/features/shared/calendar.js'
import { DEFAULT_ACCENT, writeMirroredAccent, writeMirroredTheme } from '@/features/appearance/theme.js'
import {
  STORAGE_KEY_V1,
  STORAGE_KEY_V2,
  createEmptySnapshot,
  migrateV1ToV2,
  validateV2Snapshot,
} from '@/features/store/schema.js'
import { reduceStudyAction } from '@/features/store/reducer.js'

const UPDATE_EVENT = 'newtlearn_study_updated'

function getLocalStorage() {
  if (typeof window === 'undefined') return null
  try {
    return window.localStorage
  } catch {
    return null
  }
}

export function createStudyStore({
  storage = null,
  clock = () => new Date(),
  syncThemeMirror = true,
} = {}) {
  const resolveStorage = () => storage || getLocalStorage()

  let snapshot = createEmptySnapshot()
  let storageStatus = 'ok' // 'ok' | 'memory' | 'corrupt' | 'unsupported_version'
  let rawCorruptData = null
  let initialized = false
  let catalogRef = null
  let lastEvents = []
  const listeners = new Set()

  function notify() {
    for (const listener of listeners) {
      try {
        listener(snapshot, storageStatus, lastEvents)
      } catch {
        // isolate subscriber errors
      }
    }
    if (typeof window !== 'undefined') {
      try {
        window.dispatchEvent(new CustomEvent(UPDATE_EVENT))
      } catch {
        // ignore in non-browser contexts
      }
    }
  }

  function safeWriteV2(next) {
    const store = resolveStorage()
    if (!store) {
      storageStatus = 'memory'
      return false
    }
    try {
      const serialized = JSON.stringify(next)
      store.setItem(STORAGE_KEY_V2, serialized)
      // Reread and verify for reliability
      const check = store.getItem(STORAGE_KEY_V2)
      if (!check) {
        storageStatus = 'memory'
        return false
      }
      storageStatus = 'ok'
      rawCorruptData = null
      if (syncThemeMirror) {
        writeMirroredTheme(next.preferences?.theme || 'system')
        writeMirroredAccent(next.preferences?.accent || DEFAULT_ACCENT)
      }
      return true
    } catch {
      storageStatus = 'memory'
      return false
    }
  }

  function init() {
    if (initialized) return
    initialized = true
    const store = resolveStorage()
    if (!store) {
      storageStatus = 'memory'
      return
    }

    let rawV2 = null
    try {
      rawV2 = store.getItem(STORAGE_KEY_V2)
    } catch {
      storageStatus = 'memory'
      return
    }

    if (rawV2 !== null) {
      let parsed = null
      try {
        parsed = JSON.parse(rawV2)
      } catch {
        // Corrupt JSON: do NOT silently overwrite!
        storageStatus = 'corrupt'
        rawCorruptData = rawV2
        snapshot = createEmptySnapshot()
        return
      }
      const check = validateV2Snapshot(parsed)
      if (check.ok) {
        snapshot = check.snapshot
        storageStatus = 'ok'
        if (syncThemeMirror) {
          writeMirroredTheme(snapshot.preferences?.theme || 'system')
          writeMirroredAccent(snapshot.preferences?.accent || DEFAULT_ACCENT)
        }
        return
      }
      if (check.version !== null && check.version !== 2) {
        storageStatus = 'unsupported_version'
        rawCorruptData = rawV2
        snapshot = createEmptySnapshot()
        return
      }
      // Malformed v2 data: preserve raw copy for download/recovery
      storageStatus = 'corrupt'
      rawCorruptData = rawV2
      snapshot = createEmptySnapshot()
      return
    }

    // No v2 yet: attempt idempotent migration from v1 without deleting v1.
    let rawV1 = null
    try {
      rawV1 = store.getItem(STORAGE_KEY_V1)
    } catch {
      storageStatus = 'memory'
      return
    }

    if (rawV1 !== null) {
      try {
        const parsedV1 = JSON.parse(rawV1)
        const migrated = migrateV1ToV2(parsedV1, getLocalDay(clock()))
        // Write, reread, and validate before declaring success.
        const serialized = JSON.stringify(migrated)
        store.setItem(STORAGE_KEY_V2, serialized)
        const reread = JSON.parse(store.getItem(STORAGE_KEY_V2) || 'null')
        const check = validateV2Snapshot(reread)
        if (check.ok) {
          snapshot = check.snapshot
          storageStatus = 'ok'
          if (syncThemeMirror) {
          writeMirroredTheme(snapshot.preferences?.theme || 'system')
          writeMirroredAccent(snapshot.preferences?.accent || DEFAULT_ACCENT)
        }
          return
        }
        snapshot = migrated
        storageStatus = 'memory'
        return
      } catch {
        // Malformed v1: start fresh in memory/v2 without destroying v1
        storageStatus = 'memory'
        snapshot = createEmptySnapshot()
        return
      }
    }

    snapshot = createEmptySnapshot()
    storageStatus = 'ok'
    if (syncThemeMirror) writeMirroredTheme(snapshot.preferences?.theme || 'system')
  }

  function reloadFromStorage() {
    const store = resolveStorage()
    if (!store) return
    try {
      const rawV2 = store.getItem(STORAGE_KEY_V2)
      if (!rawV2) {
        snapshot = createEmptySnapshot()
        storageStatus = 'ok'
        if (syncThemeMirror) {
          writeMirroredTheme('system')
          writeMirroredAccent(DEFAULT_ACCENT)
        }
        notify()
        return
      }
      const parsed = JSON.parse(rawV2)
      const check = validateV2Snapshot(parsed)
      if (check.ok) {
        snapshot = check.snapshot
        storageStatus = 'ok'
        if (syncThemeMirror) {
          writeMirroredTheme(snapshot.preferences?.theme || 'system')
          writeMirroredAccent(snapshot.preferences?.accent || DEFAULT_ACCENT)
        }
        notify()
      }
    } catch {
      // ignore cross-tab read errors
    }
  }

  function dispatch(action) {
    init()
    lastEvents = []

    if (action?.type === 'CLEAR_DATA') {
      const result = reduceStudyAction(snapshot, action, { now: clock(), catalog: catalogRef })
      snapshot = result.state
      const store = resolveStorage()
      if (store) {
        try {
          store.removeItem(STORAGE_KEY_V1)
          store.removeItem(STORAGE_KEY_V2)
        } catch {
          storageStatus = 'memory'
        }
      }
      // Persist clean snapshot so preserved appearance survives reload (or fresh v2)
      safeWriteV2(snapshot)
      notify()
      return { ok: storageStatus === 'ok', events: result.events }
    }

    // Read fresh state before mutations when storage is healthy so cross-tab edits aren't clobbered.
    if (storageStatus === 'ok') {
      const store = resolveStorage()
      if (store) {
        try {
          const rawV2 = store.getItem(STORAGE_KEY_V2)
          if (rawV2) {
            const parsed = JSON.parse(rawV2)
            const check = validateV2Snapshot(parsed)
            if (check.ok && JSON.stringify(snapshot) !== rawV2) {
              snapshot = check.snapshot
            }
          }
        } catch {
          // keep current snapshot
        }
      }
    }

    const result = reduceStudyAction(snapshot, action, { now: clock(), catalog: catalogRef })
    if (!result.changed) {
      return { ok: true, events: [] }
    }

    snapshot = result.state
    lastEvents = result.events

    // Never silently overwrite corrupt or unsupported future versions
    if (storageStatus === 'corrupt' || storageStatus === 'unsupported_version') {
      notify()
      return { ok: false, events: lastEvents }
    }

    const wrote = safeWriteV2(snapshot)
    notify()
    return { ok: wrote, events: lastEvents }
  }

  function retryPersist() {
    init()
    if (storageStatus === 'corrupt' || storageStatus === 'unsupported_version') {
      return false
    }
    const wrote = safeWriteV2(snapshot)
    notify()
    return wrote
  }

  function recoverFromCorrupt() {
    init()
    const fresh = createEmptySnapshot()
    snapshot = fresh
    storageStatus = 'ok'
    rawCorruptData = null
    const wrote = safeWriteV2(snapshot)
    notify()
    return wrote
  }

  function setCatalog(catalog) {
    catalogRef = catalog
    if (catalog && initialized && storageStatus === 'ok') {
      const result = reduceStudyAction(snapshot, { type: 'SYNC_MILESTONES_QUIET' }, { now: clock(), catalog })
      if (result.changed) {
        snapshot = result.state
        safeWriteV2(snapshot)
        notify()
      }
    }
  }

  function getSnapshot() {
    init()
    return snapshot
  }

  function getStorageStatus() {
    init()
    return storageStatus
  }

  function getRawCorruptData() {
    return rawCorruptData
  }

  function subscribe(callback) {
    init()
    listeners.add(callback)
    return () => listeners.delete(callback)
  }

  function handleStorageEvent(event) {
    if (!event) return
    if (event.key === STORAGE_KEY_V2 || event.key === null) {
      reloadFromStorage()
    }
  }

  return {
    init,
    dispatch,
    getSnapshot,
    getStorageStatus,
    getRawCorruptData,
    retryPersist,
    recoverFromCorrupt,
    reloadFromStorage,
    setCatalog,
    subscribe,
    handleStorageEvent,
  }
}

export const defaultStudyStore = createStudyStore()
