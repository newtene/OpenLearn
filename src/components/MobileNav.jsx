import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Library, Layers, RotateCcw, BarChart3, Gift } from 'lucide-react'

const ITEMS = [
  { to: '/', label: 'Home', Icon: Home, end: true },
  { to: '/library', label: 'Library', Icon: Library },
  { to: '/flashcards', label: 'Cards', Icon: Layers },
  { to: '/review', label: 'Review', Icon: RotateCcw },
  { to: '/progress', label: 'Progress', Icon: BarChart3 },
  { to: '/rewards', label: 'Rewards', Icon: Gift },
]

export default function MobileNav({
  showFlashcards = true,
  showReview = true,
  showRewards = true,
  dueCount = 0,
  rewardCoins = 0,
}) {
  const items = ITEMS.filter((i) => {
    if (!showFlashcards && i.to === '/flashcards') return false
    if (!showReview && i.to === '/review') return false
    if (!showRewards && i.to === '/rewards') return false
    return true
  })
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-20 bg-[var(--canvas)] border-t border-[var(--line)] px-1 pt-1 pb-safe flex items-center justify-around no-print"
    >
      {items.map(({ to, label, Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `relative flex flex-col items-center justify-center gap-0.5 flex-1 min-w-0 min-h-[48px] text-[10.5px] transition-colors ${
              isActive ? 'text-[var(--accent)] font-medium' : 'text-[var(--muted)]'
            }`
          }
        >
          <Icon className="w-4 h-4" aria-hidden="true" />
          <span className="truncate">{label}</span>
          {to === '/review' && dueCount > 0 && (
            <span className="absolute top-1 right-1.5 text-[10px] font-semibold text-[var(--accent)] tabular-nums">
              {dueCount}
            </span>
          )}
          {to === '/rewards' && rewardCoins > 0 && (
            <span className="absolute top-1 right-1 text-[10px] font-semibold text-[var(--warning)] tabular-nums">
              {rewardCoins}
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
