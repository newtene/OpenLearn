import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useStudy } from '@/features/store/studyContext.jsx'
import { getWeek } from '@/features/store/selectors.js'
import { getWeekdayLabel } from '@/features/shared/calendar.js'

export default function WeekSummary({ compact = false }) {
  const { snapshot } = useStudy()
  const week = useMemo(() => getWeek(snapshot), [snapshot])

  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 mb-2">
        <h2 className="text-sm font-semibold text-[var(--text-strong)]">
          This week
        </h2>
        <span className="text-xs text-[var(--muted)] tabular-nums">
          {week.hasGoal
            ? `${week.activeCount} of ${week.goalDays} study days`
            : `${week.activeCount} ${week.activeCount === 1 ? 'day' : 'days'} active`}
        </span>
      </div>

      <div className="grid grid-cols-7 gap-1.5 my-3" role="list" aria-label="Activity this week">
        {week.days.map((d) => (
          <div
            key={d.dayKey}
            role="listitem"
            title={`${getWeekdayLabel(d.index, true)} (${d.dayKey}): ${d.active ? 'active' : 'no recorded activity'}`}
            aria-label={`${getWeekdayLabel(d.index, true)}: ${d.active ? 'active' : 'inactive'}`}
            className={`flex flex-col items-center justify-center rounded-lg border-0 py-1.5 text-[11px] font-medium ${
              d.active
                ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                : d.isToday
                  ? 'bg-hover text-[var(--text-strong)] ring-1 ring-[var(--line-strong)]'
                  : 'bg-inset text-[var(--muted)]'
            }`}
          >
            {getWeekdayLabel(d.index)}
          </div>
        ))}
      </div>

      {compact && (
        <Link
          to="/settings#goals"
          className="text-xs font-medium text-[var(--muted)] hover:text-[var(--text-strong)] transition-colors"
        >
          {week.hasGoal ? 'Edit goal' : 'Set weekly goal'}
        </Link>
      )}
    </div>
  )
}
