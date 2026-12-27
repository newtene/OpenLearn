const DAY_KEY_RE = /^(\d{4})-(\d{2})-(\d{2})$/

export function isValidDayKey(value) {
  if (typeof value !== 'string' || !DAY_KEY_RE.test(value)) return false
  const [, y, m, d] = DAY_KEY_RE.exec(value)
  const year = Number(y)
  const month = Number(m)
  const day = Number(d)
  if (month < 1 || month > 12 || day < 1 || day > 31) return false
  const dt = new Date(Date.UTC(year, month - 1, day))
  return (
    dt.getUTCFullYear() === year &&
    dt.getUTCMonth() === month - 1 &&
    dt.getUTCDate() === day
  )
}

export function isValidIsoTimestamp(value) {
  if (typeof value !== 'string' || value.length < 10 || value.length > 40) return false
  const ms = Date.parse(value)
  return Number.isFinite(ms)
}

export function getLocalDay(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date)
  if (!Number.isFinite(d.getTime())) return getLocalDay(new Date())
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function dayKeyToUtcMs(dayKey) {
  const match = DAY_KEY_RE.exec(dayKey)
  if (!match) return NaN
  return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
}

function utcMsToDayKey(ms) {
  const d = new Date(ms)
  const year = d.getUTCFullYear()
  const month = String(d.getUTCMonth() + 1).padStart(2, '0')
  const day = String(d.getUTCDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function addCalendarDays(dayKey, delta) {
  const ms = dayKeyToUtcMs(dayKey)
  if (!Number.isFinite(ms)) return getLocalDay()
  return utcMsToDayKey(ms + Math.trunc(delta) * 86400000)
}

export function diffCalendarDays(fromDay, toDay) {
  const a = dayKeyToUtcMs(fromDay)
  const b = dayKeyToUtcMs(toDay)
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0
  return Math.round((b - a) / 86400000)
}

/**
 * Returns the 7 Monday..Sunday local calendar day keys containing `dayKey`.
 */
export function getWeekDays(dayKey = getLocalDay()) {
  const ms = dayKeyToUtcMs(dayKey)
  if (!Number.isFinite(ms)) return []
  const utcDay = new Date(ms).getUTCDay() // 0 Sun .. 6 Sat
  const mondayOffset = utcDay === 0 ? -6 : 1 - utcDay
  const mondayMs = ms + mondayOffset * 86400000
  const days = []
  for (let i = 0; i < 7; i += 1) {
    days.push(utcMsToDayKey(mondayMs + i * 86400000))
  }
  return days
}

const WEEKDAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const WEEKDAY_FULL = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export function getWeekdayLabel(index, full = false) {
  return full ? WEEKDAY_FULL[index] || '' : WEEKDAY_LABELS[index] || ''
}

export function formatReadableDay(dayKey, todayKey = getLocalDay()) {
  if (!isValidDayKey(dayKey)) return ''
  const diff = diffCalendarDays(todayKey, dayKey)
  if (diff === 0) return 'today'
  if (diff === 1) return 'tomorrow'
  if (diff === -1) return 'yesterday'
  const [, y, m, d] = DAY_KEY_RE.exec(dayKey)
  const date = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)))
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export function msUntilNextLocalMidnight(now = new Date()) {
  const d = now instanceof Date ? now : new Date(now)
  const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 0, 1, 0)
  return Math.max(1000, next.getTime() - d.getTime())
}
