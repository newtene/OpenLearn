import React from 'react';

export default function DaveTypingDots({ isLightMode = false }) {
  const dotColor = isLightMode ? 'bg-zinc-500' : 'bg-zinc-400';

  return (
    <div
      role="status"
      aria-label="Dave is thinking"
      className="inline-flex items-center gap-1.5 py-2 px-1"
    >
      <span
        className={`dave-thinking-dot w-[6px] h-[6px] rounded-full ${dotColor}`}
        style={{ animationDelay: '0ms' }}
      />
      <span
        className={`dave-thinking-dot w-[6px] h-[6px] rounded-full ${dotColor}`}
        style={{ animationDelay: '180ms' }}
      />
      <span
        className={`dave-thinking-dot w-[6px] h-[6px] rounded-full ${dotColor}`}
        style={{ animationDelay: '360ms' }}
      />
    </div>
  );
}
