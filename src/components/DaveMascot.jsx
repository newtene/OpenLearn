import React from 'react';

/**
 * Emblem Dave mascot SVG component matching `dave-mascot.md`.
 * Driven by CSS custom properties (`--dave-bg`, `--dave-body`, `--dave-rear`, `--dave-arc`)
 * and `data-mood` / `data-morphed` attributes defined in `src/index.css`.
 */
export default function DaveMascot({
  size = 44,
  mood = 'idle',
  morphed = true,
  popping = false,
  pressed = false,
  className = '',
}) {
  return (
    <svg
      className={`dave-svg ${popping ? 'dave-popping' : ''} ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      data-mood={mood}
      data-morphed={morphed ? 'true' : 'false'}
      data-pressed={pressed ? 'true' : 'false'}
      aria-hidden="true"
    >
      {/* App-icon squircle container (stays grounded on click) */}
      <rect x="16" y="14" width="88" height="92" rx="22" fill="var(--dave-bg, #395D9E)" />
      {/* Horizon arc */}
      <path
        d="M24 92 Q60 85 96 92"
        fill="none"
        stroke="var(--dave-arc, #E2A42B)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Canonical Thunderlord silhouette */}
      <g transform="translate(10, 8) scale(0.83)">
        <g className="dave-rig">
          {/* 3 tall splayed tripod legs (rear, center-mid, left-striding) */}
          <polygon points="62,67 68,67 74,89 69,89" fill="var(--dave-rear, #C4B493)" />
          <polygon points="69,88 74,88 79,109 75,109" fill="var(--dave-rear, #C4B493)" />
          <polygon points="53,67 59,67 57,90 52,90" fill="var(--dave-body, #FAF5E8)" />
          <polygon points="52,89 57,89 55,110 51,110" fill="var(--dave-body, #FAF5E8)" />
          <polygon points="47,66 53,66 43,89 38,89" fill="var(--dave-body, #FAF5E8)" />
          <polygon points="38,88 43,88 37,108 33,108" fill="var(--dave-body, #FAF5E8)" />

          {/* Bent pylon outrigger arms & lower knee rods */}
          <g className="dave-struts">
            <path d="M40 89 L29 88 L23 68" fill="none" stroke="var(--dave-body, #FAF5E8)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M72 90 L86 90 L93 74" fill="none" stroke="var(--dave-body, #FAF5E8)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M47 59 L35 61 L28 38" fill="none" stroke="var(--dave-body, #FAF5E8)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M67 59 L82 58 L87 37" fill="none" stroke="var(--dave-body, #FAF5E8)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="35" y1="61" x2="31" y2="41" stroke="var(--dave-body, #FAF5E8)" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
          </g>

          {/* Compact trapezoidal torso + hollow chest frame */}
          <polygon points="49,50 64,50 69,67 45,67" fill="var(--dave-body, #FAF5E8)" />
          <polygon points="54,59 60,59 61,67 53,67" fill="var(--dave-rear, #C4B493)" opacity="0.72" />

          {/* Spined giraffe neck + angled wedge head + twin horns */}
          <g className="dave-neck">
            <polygon points="52,51 62,51 57,17 52,17" fill="var(--dave-body, #FAF5E8)" />
            <line x1="51" y1="42" x2="62" y2="42" stroke="var(--dave-rear, #C4B493)" strokeWidth="1.6" opacity="0.7" />
            <line x1="52" y1="32" x2="60" y2="32" stroke="var(--dave-rear, #C4B493)" strokeWidth="1.6" opacity="0.7" />
            <line x1="60" y1="44" x2="69" y2="39" stroke="var(--dave-body, #FAF5E8)" strokeWidth="1.9" strokeLinecap="round" />
            <line x1="59" y1="36" x2="68" y2="31" stroke="var(--dave-body, #FAF5E8)" strokeWidth="1.9" strokeLinecap="round" />
            <line x1="58" y1="28" x2="66" y2="23" stroke="var(--dave-body, #FAF5E8)" strokeWidth="1.9" strokeLinecap="round" />
            <line x1="57" y1="21" x2="64" y2="17" stroke="var(--dave-body, #FAF5E8)" strokeWidth="1.9" strokeLinecap="round" />
            <polygon points="41,13.5 57,10.5 59,17.5 42,17.5" fill="var(--dave-body, #FAF5E8)" />
            <line x1="52" y1="18" x2="57" y2="21" stroke="var(--dave-body, #FAF5E8)" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="54" y1="11.5" x2="62" y2="3.5" stroke="var(--dave-body, #FAF5E8)" strokeWidth="2" strokeLinecap="round" />
            <line x1="56.5" y1="13" x2="65" y2="6.5" stroke="var(--dave-body, #FAF5E8)" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}
