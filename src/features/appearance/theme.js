export const THEME_MIRROR_KEY = 'newtlearn_theme'
export const ACCENT_MIRROR_KEY = 'newtlearn_accent'
export const VALID_THEMES = ['system', 'light', 'dark']
export const DEFAULT_ACCENT = 'blue'

export const ACCENT_PRESETS = [
  { id: 'blue', label: 'Royal blue', lightSwatch: '#1d4ed8', darkSwatch: '#60a5fa' },
  { id: 'teal', label: 'Teal', lightSwatch: '#09695e', darkSwatch: '#5eead4' },
  { id: 'indigo', label: 'Indigo', lightSwatch: '#4338ca', darkSwatch: '#a5b4fc' },
  { id: 'emerald', label: 'Forest green', lightSwatch: '#047857', darkSwatch: '#6ee7b7' },
  { id: 'amber', label: 'Amber', lightSwatch: '#b45309', darkSwatch: '#fbbf24' },
  { id: 'rose', label: 'Rose', lightSwatch: '#be123c', darkSwatch: '#fda4af' },
]

export const VALID_ACCENTS = ACCENT_PRESETS.map((p) => p.id)

export function normalizeThemePreference(value) {
  return VALID_THEMES.includes(value) ? value : 'system'
}

export function normalizeAccentPreference(value) {
  return VALID_ACCENTS.includes(value) ? value : DEFAULT_ACCENT
}

export function getSystemPrefersDark() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function resolveTheme(preference, systemDark = getSystemPrefersDark()) {
  const pref = normalizeThemePreference(preference)
  if (pref === 'light') return 'light'
  if (pref === 'dark') return 'dark'
  return systemDark ? 'dark' : 'light'
}

export function readMirroredTheme() {
  if (typeof window === 'undefined') return 'system'
  try {
    return normalizeThemePreference(window.localStorage.getItem(THEME_MIRROR_KEY))
  } catch {
    return 'system'
  }
}

export function writeMirroredTheme(preference) {
  if (typeof window === 'undefined') return
  const normalized = normalizeThemePreference(preference)
  try {
    window.localStorage.setItem(THEME_MIRROR_KEY, normalized)
  } catch {
    // ignore blocked storage
  }
}

export function readMirroredAccent() {
  if (typeof window === 'undefined') return DEFAULT_ACCENT
  try {
    return normalizeAccentPreference(window.localStorage.getItem(ACCENT_MIRROR_KEY))
  } catch {
    return DEFAULT_ACCENT
  }
}

export function writeMirroredAccent(accent) {
  if (typeof window === 'undefined') return
  const normalized = normalizeAccentPreference(accent)
  try {
    window.localStorage.setItem(ACCENT_MIRROR_KEY, normalized)
  } catch {
    // ignore blocked storage
  }
}

export function applyResolvedTheme(resolved) {
  if (typeof document === 'undefined') return
  const theme = resolved === 'light' ? 'light' : 'dark'
  const root = document.documentElement
  root.setAttribute('data-theme', theme)
  root.style.colorScheme = theme
  root.classList.toggle('dark', theme === 'dark')
  root.classList.toggle('light', theme === 'light')

  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', theme === 'light' ? '#fafaf9' : '#121212')
  }
}

export function applyAccentPreference(accent) {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-accent', normalizeAccentPreference(accent))
}

export function toggleOppositeTheme(currentResolved) {
  return currentResolved === 'dark' ? 'light' : 'dark'
}

export function subscribeSystemTheme(callback) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {}
  }
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  const handler = (event) => callback(Boolean(event.matches))
  if (typeof mq.addEventListener === 'function') {
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }
  if (typeof mq.addListener === 'function') {
    mq.addListener(handler)
    return () => mq.removeListener(handler)
  }
  return () => {}
}
