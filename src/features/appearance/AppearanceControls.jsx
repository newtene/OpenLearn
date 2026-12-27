import React from 'react'
import { Monitor, Sun, Moon, Check } from 'lucide-react'
import { ACCENT_PRESETS, DEFAULT_ACCENT } from '@/features/appearance/theme.js'

const OPTIONS = [
  { value: 'system', label: 'System', description: 'Follow device setting', Icon: Monitor },
  { value: 'light', label: 'Light', description: 'Warm paper surfaces', Icon: Sun },
  { value: 'dark', label: 'Dark', description: 'Low-glare charcoal', Icon: Moon },
]

export function AppearanceRadioGroup({ value = 'system', onChange, name = 'appearance-theme' }) {
  return (
    <div role="radiogroup" aria-label="Theme preference" className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
      {OPTIONS.map(({ value: optValue, label, description, Icon }) => {
        const checked = value === optValue
        return (
          <label
            key={optValue}
            className={`relative flex items-start gap-3 rounded-lg border px-3.5 py-3 cursor-pointer min-h-[44px] transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--focus)] ${
              checked
                ? 'border-[var(--accent)] bg-[var(--hover)] text-[var(--text)]'
                : 'border-[var(--line-strong)] bg-[var(--inset)] text-[var(--text-secondary)] hover:bg-[var(--hover)]'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={optValue}
              checked={checked}
              onChange={() => onChange(optValue)}
              className="sr-only"
            />
            <Icon className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-sm font-medium text-[var(--text)]">{label}</span>
              <span className="block text-xs text-[var(--muted)]">{description}</span>
            </span>
          </label>
        )
      })}
    </div>
  )
}

export function AccentColorGroup({
  value = DEFAULT_ACCENT,
  resolvedTheme = 'dark',
  onChange,
  name = 'appearance-accent',
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Accent color"
      className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
    >
      {ACCENT_PRESETS.map((preset) => {
        const checked = value === preset.id
        const swatch = resolvedTheme === 'light' ? preset.lightSwatch : preset.darkSwatch
        const checkColor = resolvedTheme === 'light' ? '#ffffff' : '#0f172a'
        return (
          <label
            key={preset.id}
            className={`relative flex items-center gap-2.5 rounded-lg border px-3 py-2.5 cursor-pointer min-h-[44px] transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--focus)] ${
              checked
                ? 'border-[var(--accent)] bg-[var(--hover)] text-[var(--text-strong)]'
                : 'border-[var(--line)] bg-[var(--panel)] text-[var(--text)] hover:bg-[var(--hover)]'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={preset.id}
              checked={checked}
              onChange={() => onChange(preset.id)}
              className="sr-only"
            />
            <span
              className="w-5 h-5 rounded-full shrink-0 flex items-center justify-center border border-black/15"
              style={{ backgroundColor: swatch }}
              aria-hidden="true"
            >
              {checked && <Check className="w-3 h-3" style={{ color: checkColor }} />}
            </span>
            <span className="text-sm font-medium truncate">{preset.label}</span>
          </label>
        )
      })}
    </div>
  )
}
