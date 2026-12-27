import React from 'react'

/**
 * Pip — original restrained line-art newt mascot.
 * 96×72 viewBox, four rounded toes per visible front foot,
 * curled bookmark tail, two ink eyes, and a single contrasting dorsal stripe.
 * Always aria-hidden decorative art; respects theme variables.
 */
export default function Mascot({ pose = 'home', size = 72, className = '' }) {
  const height = Math.round((size * 72) / 96)

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 96 72"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Optional base prop depending on pose */}
      {pose === 'home' && (
        <g stroke="var(--muted)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 58 Q32 54 48 58 Q64 54 80 58 L80 65 Q64 61 48 65 Q32 61 16 65 Z" fill="var(--panel)" />
          <line x1="48" y1="58" x2="48" y2="65" />
        </g>
      )}

      {/* Curled bookmark tail */}
      <path
        d="M66 44 C78 44, 84 36, 80 28 C77 22, 71 23, 72 28 C73 32, 77 32, 77 29"
        stroke="var(--text-strong)"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Body */}
      <path
        d="M28 45 C28 33, 40 29, 54 31 C64 33, 70 38, 69 45 C68 51, 58 53, 46 52 C35 51, 28 49, 28 45 Z"
        fill="var(--panel)"
        stroke="var(--text-strong)"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Single contrasting dorsal stripe */}
      <path
        d="M35 36 C44 33, 55 34, 65 39"
        stroke="var(--accent)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Head */}
      <ellipse
        cx="27"
        cy="36"
        rx="11"
        ry="8.5"
        fill="var(--panel)"
        stroke="var(--text-strong)"
        strokeWidth="2"
      />

      {/* Two ink eyes */}
      <circle cx="22.5" cy="34.5" r="1.6" fill="var(--text-strong)" />
      <circle cx="29.5" cy="34.5" r="1.6" fill="var(--text-strong)" />

      {/* Subtle smile */}
      <path
        d="M22 39.5 Q25 41.5 28 39.5"
        stroke="var(--text-strong)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Visible front foot with 4 rounded toes */}
      <g stroke="var(--text-strong)" strokeWidth="1.7" strokeLinecap="round">
        <line x1="36" y1="50" x2="35" y2="56" />
        <line x1="35" y1="56" x2="30.5" y2="55.5" />
        <line x1="35" y1="56" x2="32.5" y2="58.5" />
        <line x1="35" y1="56" x2="36.2" y2="58.8" />
        <line x1="35" y1="56" x2="39.2" y2="56.5" />
      </g>

      {/* Rear foot */}
      <g stroke="var(--text-strong)" strokeWidth="1.7" strokeLinecap="round">
        <line x1="58" y1="50" x2="59" y2="56" />
        <line x1="59" y1="56" x2="55.5" y2="57.5" />
        <line x1="59" y1="56" x2="59" y2="58.8" />
        <line x1="59" y1="56" x2="62.5" y2="57.5" />
      </g>

      {/* Pose prop: pencil for review */}
      {pose === 'review' && (
        <g transform="translate(10 18) rotate(-28)">
          <rect x="0" y="0" width="22" height="5" rx="1" fill="var(--accent)" stroke="var(--text-strong)" strokeWidth="1.4" />
          <polygon points="22,0 28,2.5 22,5" fill="var(--panel)" stroke="var(--text-strong)" strokeWidth="1.2" />
        </g>
      )}

      {/* Pose prop: tiny pennant for milestone */}
      {pose === 'milestone' && (
        <g>
          <line x1="16" y1="42" x2="16" y2="12" stroke="var(--text-strong)" strokeWidth="1.8" strokeLinecap="round" />
          <polygon points="16,13 36,18 16,24" fill="var(--accent)" stroke="var(--text-strong)" strokeWidth="1.4" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  )
}
