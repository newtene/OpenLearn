import React from 'react'
import { useStudy } from '@/features/store/studyContext.jsx'

export default function EquationModeSelect({ disabled = false }) {
  const { snapshot, dispatch } = useStudy()
  return (
    <label className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)]">
      Equations
      <select
        className="h-8 rounded-md border border-line bg-transparent px-2 font-medium text-[var(--text-strong)]"
        value={snapshot.preferences.equationMode || 'natural'}
        disabled={disabled}
        onChange={e => dispatch({ type: 'SET_PREFERENCE', key: 'equationMode', value: e.target.value })}
      >
        <option value="natural">Natural</option>
        <option value="detailed">Detailed</option>
        <option value="skip">Skip</option>
      </select>
    </label>
  )
}
