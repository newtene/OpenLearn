import React from 'react'
import { Moon, Sun } from 'lucide-react'
import { useStudy } from '@/features/store/studyContext.jsx'

const THEMES = [
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'white', label: 'White', Icon: Sun },
]

export default function DiagramThemeControls({ compact = false }) {
  const { snapshot, dispatch } = useStudy()
  const theme = snapshot.preferences.diagramTheme

  return (
    <span role="group" aria-label="Diagram appearance" className="inline-flex items-center gap-0.5">
      {THEMES.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          title={`${label} diagrams`}
          aria-label={`${label} diagrams`}
          aria-pressed={theme === value}
          onClick={() => {
            if (theme !== value) dispatch({ type: 'SET_PREFERENCE', key: 'diagramTheme', value })
          }}
          className={`diagram-toolbar-button ${compact ? 'px-0' : 'gap-1.5 px-2.5'} ${value === 'white' ? 'diagram-white-button' : ''}`}
        >
          <Icon className="size-4 shrink-0" aria-hidden="true" />
          {!compact && label}
        </button>
      ))}
    </span>
  )
}
