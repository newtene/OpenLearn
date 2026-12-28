import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { MessageSquare, Search, Sun, Moon, Settings, Square, Star } from 'lucide-react'
import { toggleOppositeTheme } from '@/features/appearance/theme'
import { useMomentum } from '@/features/momentum/momentumContext.jsx'

function formatStarCount(n) {
  if (typeof n !== 'number' || !Number.isFinite(n) || n < 0) return ''
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k`
  return String(n)
}

function formatSprintClock(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000))
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function GitHubIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/library', label: 'Library' },
  { to: '/flashcards', label: 'Cards' },
  { to: '/review', label: 'Review' },
  { to: '/rewards', label: 'Rewards' },
]

export default function Header({
  onSearch,
  onThemeChange,
  resolvedTheme = 'dark',
  showFlashcards = true,
  showReview = true,
  showRewards = true,
  dueCount = 0,
  rewardCoins = 0,
  rewardFreeRolls = 0,
  showDave = false,
  onAskDave,
}) {
  const items = NAV_ITEMS.filter((i) => {
    if (!showFlashcards && i.to === '/flashcards') return false
    if (!showReview && i.to === '/review') return false
    if (!showRewards && i.to === '/rewards') return false
    return true
  })
  const { state: momentumState, dispatch: momentumDispatch, sprintRemainingMs } = useMomentum()
  const sprintRunning = Boolean(momentumState?.sprint?.running && sprintRemainingMs > 0)
  const nextTheme = toggleOppositeTheme(resolvedTheme)
  const [stars, setStars] = useState(null)

  useEffect(() => {
    let cancelled = false
    fetch('https://api.github.com/repos/newtene/OpenLearn', {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || typeof data.stargazers_count !== 'number') return
        setStars(data.stargazers_count)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <header className="sticky top-0 z-30 bg-panel border-b border-[var(--line)] no-print">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6 lg:gap-8 min-w-0">
          <div className="inline-flex items-center gap-2.5 shrink-0 min-h-[44px]">
            <Link
              to="/"
              aria-label="OpenLearn Home"
              className="shrink-0 hover:opacity-85 transition-opacity"
            >
              <img
                src="/favicon.svg"
                alt=""
                width="24"
                height="24"
                aria-hidden="true"
                className="w-6 h-6 shrink-0"
              />
            </Link>
            <span className="inline-flex items-baseline gap-1.5">
              <Link
                to="/"
                className="text-[15px] font-semibold tracking-tight text-[var(--text-strong)] hover:opacity-85 transition-opacity"
              >
                OpenLearn
              </Link>
              <a
                href="https://newtcbt.in?utm_source=openlearn&utm_medium=referral&utm_campaign=header"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:inline text-[11px] font-medium text-[var(--muted)] hover:text-[var(--text-strong)] transition-colors whitespace-nowrap"
              >
                by NewtCBT
              </a>
            </span>
          </div>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative inline-flex items-center gap-1.5 px-3 min-h-[44px] text-sm transition-colors ${
                    isActive
                      ? 'text-[var(--text-strong)] font-medium'
                      : 'text-[var(--muted)] hover:text-[var(--text-strong)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {item.to === '/review' && dueCount > 0 && (
                      <span className="text-[11px] font-medium text-[var(--accent)] tabular-nums">
                        {dueCount}
                      </span>
                    )}
                    {item.to === '/rewards' && (rewardCoins > 0 || rewardFreeRolls > 0) && (
                      <span className="text-[11px] font-semibold text-[var(--warning)] tabular-nums">
                        {rewardFreeRolls > 0 ? `+${rewardFreeRolls}` : rewardCoins}
                      </span>
                    )}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-3 right-3 bottom-0 h-[2px] bg-[var(--accent)]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {sprintRunning && (
            <div
              role="timer"
              aria-live="off"
              aria-label="Active focus sprint timer"
              className="inline-flex items-center gap-1.5 pl-3 pr-1.5 min-h-[36px] rounded-lg bg-inset border-0 shrink-0 mr-1"
            >
              <Link
                to="/rewards"
                className="font-mono text-xs sm:text-sm font-semibold text-[var(--text-strong)] tabular-nums hover:opacity-80 transition-opacity"
                title="Open focus sprint"
              >
                {formatSprintClock(sprintRemainingMs)}
              </Link>
              <button
                type="button"
                onClick={() => momentumDispatch({ type: 'STOP_SPRINT' })}
                aria-label="Stop focus sprint"
                title="Stop focus sprint"
                className="inline-flex items-center justify-center w-6 h-6 rounded-md text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-hover transition-colors cursor-pointer"
              >
                <Square className="w-3 h-3" aria-hidden="true" />
              </button>
            </div>
          )}

          {showDave && onAskDave && (
            <button
              type="button"
              onClick={onAskDave}
              aria-label="Ask Dave"
              title="Ask Dave"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 min-h-[44px] min-w-[44px] justify-center rounded-lg border border-line bg-transparent hover:bg-[var(--hover)] text-sm text-[var(--muted)] hover:text-[var(--text-strong)] transition-colors"
            >
              <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Ask Dave</span>
            </button>
          )}

          {onSearch && (
            <button
              type="button"
              onClick={onSearch}
              aria-label="Search lessons (press /)"
              className="inline-flex items-center gap-2 px-2.5 sm:px-3 min-h-[44px] min-w-[44px] justify-center rounded-lg border border-line bg-transparent hover:bg-[var(--hover)] text-sm text-[var(--muted)] hover:text-[var(--text-strong)] transition-colors"
            >
              <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden lg:inline text-[11px] font-mono text-[var(--muted)]">
                /
              </kbd>
            </button>
          )}

          {onThemeChange && (
            <button
              type="button"
              onClick={() => onThemeChange(nextTheme)}
              aria-label={`Switch to ${nextTheme} theme`}
              title={`Switch to ${nextTheme} theme`}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-[var(--hover)] transition-colors"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
            </button>
          )}

          <Link
            to="/settings"
            aria-label="Settings"
            title="Settings"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-[var(--hover)] transition-colors"
          >
            <Settings className="w-[18px] h-[18px]" aria-hidden="true" />
          </Link>

          <a
            href="https://github.com/newtene/OpenLearn"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={stars !== null ? `Star OpenLearn on GitHub (${stars} stars)` : 'Star OpenLearn on GitHub'}
            title="Star OpenLearn on GitHub"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg bg-inset hover:bg-hover border-0 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-strong)] transition-colors shrink-0"
          >
            <GitHubIcon className="w-3.5 h-3.5 shrink-0" />
            <span>OpenLearn</span>
            <span className="inline-flex items-center gap-1 border-l border-line pl-2 ml-0.5 tabular-nums">
              <Star className="w-3 h-3 shrink-0" aria-hidden="true" />
              {stars !== null && <span>{formatStarCount(stars)}</span>}
            </span>
          </a>
        </div>
      </div>
    </header>
  )
}
