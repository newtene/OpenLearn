import React, { useState } from 'react';
import { Check, Copy, GitFork } from 'lucide-react';
import MathMarkdown from '@/components/MathMarkdown.jsx';
import DaveTypingDots from '@/components/dave/DaveTypingDots';

export default function DaveMessageItem({
  msg,
  index,
  isLightMode = false,
  isBusy = false,
  compact = false,
  onFork,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = String(msg?.content || '');
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      // ignore clipboard errors
    }
  };

  const actionBtnClass = `inline-flex items-center justify-center rounded-md p-1 transition-colors cursor-pointer ${
    isLightMode
      ? 'text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100'
      : 'text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.06]'
  }`;

  if (msg.role === 'user') {
    return (
      <div className="group flex flex-col items-end gap-1">
        <div
          className={`${compact ? 'max-w-[85%] text-[13px]' : 'max-w-[82%] text-[13.5px]'} rounded-2xl border-0 px-4 py-2.5 leading-relaxed whitespace-pre-wrap ${
            isLightMode ? 'bg-zinc-900 text-white' : 'bg-[#1c1c1c] text-zinc-100'
          }`}
        >
          {Array.isArray(msg.attachments) && msg.attachments.length > 0 && (
            <div className={`flex flex-wrap gap-1.5 ${msg.content ? 'mb-1.5' : ''}`}>
              {msg.attachments.map((att, idx) => (
                <span
                  key={att.uri || `${att.name}_${idx}`}
                  className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium ${
                    isLightMode ? 'bg-white/15 text-white' : 'bg-white/[0.08] text-zinc-200'
                  }`}
                >
                  <span className={`${compact ? 'max-w-[180px]' : 'max-w-[200px]'} truncate`}>
                    {att.name}
                  </span>
                </span>
              ))}
            </div>
          )}
          {msg.content}
        </div>
        {msg.content && (
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity pr-1">
            <button
              type="button"
              onClick={handleCopy}
              title={copied ? 'Copied' : 'Copy prompt'}
              aria-label="Copy prompt"
              className={actionBtnClass}
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`group py-1 ${compact ? 'text-[13.5px]' : 'text-[14px]'} leading-relaxed ${
        isLightMode ? 'text-zinc-900' : 'text-zinc-200'
      }`}
    >
      {msg.content ? (
        <>
          <MathMarkdown
            content={msg.content}
            className={`dave-markdown ${compact ? 'text-[13.5px]' : 'text-[14px]'} leading-relaxed`}
          />
          <div className="mt-1.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={handleCopy}
              title={copied ? 'Copied' : 'Copy response'}
              aria-label="Copy response"
              className={actionBtnClass}
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            {onFork && !isBusy && (
              <button
                type="button"
                onClick={() => onFork(index)}
                title="Fork conversation from here"
                aria-label="Fork conversation from here"
                className={actionBtnClass}
              >
                <GitFork className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </>
      ) : (
        <DaveTypingDots isLightMode={isLightMode} />
      )}
    </div>
  );
}
