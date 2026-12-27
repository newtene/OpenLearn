/**
 * daveKv.js
 * Small IndexedDB key-value helper dedicated to Dave assistant chats.
 * Uses a dedicated `newtlearn_dave` database with a single `keyval` store and
 * falls back to namespaced localStorage entries when IndexedDB is unavailable.
 */

const DB_NAME = 'newtlearn_dave'
const DB_VERSION = 1
const KEYVAL_STORE = 'keyval'
const LOCAL_FALLBACK_PREFIX = 'newtlearn_dave_kv_'

let openPromise = null

function hasIndexedDb() {
  return typeof window !== 'undefined' && Boolean(window.indexedDB)
}

function openDaveDb() {
  if (!hasIndexedDb()) return Promise.resolve(null)
  if (openPromise) return openPromise

  openPromise = new Promise((resolve) => {
    let request
    try {
      request = window.indexedDB.open(DB_NAME, DB_VERSION)
    } catch {
      resolve(null)
      return
    }

    request.onupgradeneeded = (event) => {
      const db = event.target.result
      if (!db.objectStoreNames.contains(KEYVAL_STORE)) {
        db.createObjectStore(KEYVAL_STORE)
      }
    }

    request.onsuccess = (event) => {
      const db = event.target.result
      db.onversionchange = () => {
        db.close()
        openPromise = null
      }
      resolve(db)
    }

    request.onerror = () => {
      openPromise = null
      resolve(null)
    }

    request.onblocked = () => {
      openPromise = null
      resolve(null)
    }
  })

  return openPromise
}

function readLocalFallbackEntry(key) {
  if (typeof window === 'undefined') return undefined
  try {
    const raw = window.localStorage.getItem(`${LOCAL_FALLBACK_PREFIX}${key}`)
    if (!raw) return undefined
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' && parsed.ok ? parsed.value : undefined
  } catch {
    return undefined
  }
}

function writeLocalFallbackEntry(key, value) {
  if (typeof window === 'undefined') return false
  try {
    if (value === undefined) {
      window.localStorage.removeItem(`${LOCAL_FALLBACK_PREFIX}${key}`)
    } else {
      window.localStorage.setItem(
        `${LOCAL_FALLBACK_PREFIX}${key}`,
        JSON.stringify({ ok: true, value })
      )
    }
    return true
  } catch {
    return false
  }
}

function listLocalFallbackEntries() {
  const out = {}
  if (typeof window === 'undefined') return out
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const storageKey = window.localStorage.key(i)
      if (!storageKey || !storageKey.startsWith(LOCAL_FALLBACK_PREFIX)) continue
      const key = storageKey.slice(LOCAL_FALLBACK_PREFIX.length)
      const value = readLocalFallbackEntry(key)
      if (value !== undefined) out[key] = value
    }
  } catch {
    // ignore blocked storage
  }
  return out
}

export async function daveKvGet(key) {
  const cleanKey = String(key || '').trim()
  if (!cleanKey) return undefined

  const db = await openDaveDb()
  if (!db || !db.objectStoreNames.contains(KEYVAL_STORE)) {
    return readLocalFallbackEntry(cleanKey)
  }

  return new Promise((resolve) => {
    try {
      const tx = db.transaction([KEYVAL_STORE], 'readonly')
      const req = tx.objectStore(KEYVAL_STORE).get(cleanKey)
      req.onsuccess = () => {
        resolve(req.result !== undefined ? req.result : readLocalFallbackEntry(cleanKey))
      }
      req.onerror = () => resolve(readLocalFallbackEntry(cleanKey))
    } catch {
      resolve(readLocalFallbackEntry(cleanKey))
    }
  })
}

export async function daveKvSet(key, value) {
  const cleanKey = String(key || '').trim()
  if (!cleanKey) return false

  const db = await openDaveDb()
  if (!db || !db.objectStoreNames.contains(KEYVAL_STORE)) {
    return writeLocalFallbackEntry(cleanKey, value)
  }

  return new Promise((resolve) => {
    try {
      const tx = db.transaction([KEYVAL_STORE], 'readwrite')
      tx.objectStore(KEYVAL_STORE).put(value, cleanKey)
      tx.oncomplete = () => resolve(true)
      tx.onerror = () => resolve(writeLocalFallbackEntry(cleanKey, value))
      tx.onabort = () => resolve(writeLocalFallbackEntry(cleanKey, value))
    } catch {
      resolve(writeLocalFallbackEntry(cleanKey, value))
    }
  })
}

export async function daveKvDelete(key) {
  const cleanKey = String(key || '').trim()
  if (!cleanKey) return false

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(`${LOCAL_FALLBACK_PREFIX}${cleanKey}`)
    } catch {
      // ignore blocked storage
    }
  }

  const db = await openDaveDb()
  if (!db || !db.objectStoreNames.contains(KEYVAL_STORE)) return true

  return new Promise((resolve) => {
    try {
      const tx = db.transaction([KEYVAL_STORE], 'readwrite')
      tx.objectStore(KEYVAL_STORE).delete(cleanKey)
      tx.oncomplete = () => resolve(true)
      tx.onerror = () => resolve(false)
      tx.onabort = () => resolve(false)
    } catch {
      resolve(false)
    }
  })
}

export async function daveKvGetAll() {
  const db = await openDaveDb()
  if (!db || !db.objectStoreNames.contains(KEYVAL_STORE)) {
    return listLocalFallbackEntries()
  }

  const fromDb = await new Promise((resolve) => {
    const map = {}
    try {
      const tx = db.transaction([KEYVAL_STORE], 'readonly')
      const store = tx.objectStore(KEYVAL_STORE)
      const cursorReq = store.openCursor()
      cursorReq.onsuccess = (event) => {
        const cursor = event.target.result
        if (!cursor) {
          resolve(map)
          return
        }
        map[String(cursor.key)] = cursor.value
        cursor.continue()
      }
      cursorReq.onerror = () => resolve(map)
    } catch {
      resolve(map)
    }
  })

  const fallback = listLocalFallbackEntries()
  for (const [key, value] of Object.entries(fallback)) {
    if (!Object.prototype.hasOwnProperty.call(fromDb, key)) {
      fromDb[key] = value
    }
  }
  return fromDb
}
