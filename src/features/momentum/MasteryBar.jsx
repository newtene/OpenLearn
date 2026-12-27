import React, { useEffect, useRef, useState } from 'react'

/**
 * Live chapter mastery progress bar with subtle trailing gain highlight
 * and specular pulse whenever mastery increases. Strictly borderless.
 */
export default function MasteryBar({
  pct = 0,
  fromPct = null,
  mastered = false,
  heightClass = 'h-1.5',
  pulseKey = 0,
  reducedMotion = false,
  className = '',
  label = 'Chapter mastery',
}) {
  const safePct = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)))
  const [ghostPct, setGhostPct] = useState(
    fromPct !== null ? Math.max(0, Math.min(100, Math.round(Number(fromPct) || 0))) : safePct
  )
  const [gainFlash, setGainFlash] = useState(false)
  const prevPctRef = useRef(safePct)

  useEffect(() => {
    const gained = safePct > prevPctRef.current || (fromPct !== null && safePct > fromPct)
    if (reducedMotion || !gained) {
      prevPctRef.current = safePct
      setGhostPct(safePct)
      return undefined
    }

    const startFrom = fromPct !== null ? Math.min(prevPctRef.current, fromPct) : prevPctRef.current
    prevPctRef.current = safePct
    setGhostPct(startFrom)
    setGainFlash(true)

    const growTimer = window.setTimeout(() => setGhostPct(safePct), 60)
    const flashTimer = window.setTimeout(() => setGainFlash(false), 520)
    return () => {
      window.clearTimeout(growTimer)
      window.clearTimeout(flashTimer)
    }
  }, [safePct, fromPct, pulseKey, reducedMotion])

  const barColor = mastered ? 'bg-[var(--success)]' : 'bg-[var(--accent)]'

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={safePct}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`relative rounded-full bg-inset overflow-hidden ${heightClass} ${
        gainFlash && !reducedMotion ? 'mastery-gain-flash' : ''
      } ${className}`}
    >
      {/* Target fill jumps slightly ahead softly on gain */}
      <div
        className={`relative h-full rounded-full ${barColor} transition-[width] duration-400 ease-out`}
        style={{ width: `${Math.max(safePct, ghostPct)}%` }}
      />
      {/* Specular sweep on gain */}
      {gainFlash && !reducedMotion && (
        <span
          key={pulseKey || safePct}
          aria-hidden="true"
          className="mastery-sweep"
        />
      )}
    </div>
  )
}
