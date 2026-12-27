import React from 'react'
import { useStudy } from '@/features/store/studyContext.jsx'

export default function EquationModeSelect({ disabled = false, hideLabel = false }) {
  const { snapshot, dispatch } = useStudy()
  const select = (
    <select
      aria-label={hideLabel ? 'Equations' : undefined}
      className="h-9 rounded-lg border border-line bg-transparent px-2.5 text-xs font-medium text-[var(--text-strong)]"
      value={snapshot.preferences.equationMode || 'natural'}
      disabled={disabled}
      onChange={e => dispatch({ type: 'SET_PREFERENCE', key: 'equationMode', value: e.target.value })}
    >
      <option value="natural">Natural</option>
      <option value="detailed">Detailed</option>
      <option value="skip">Skip</option>
    </select>
  )
  if (hideLabel) return select
  return (
    <label className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)]">
      Equations
      {select}
    </label>
  )
}
