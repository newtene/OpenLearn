import React from 'react';
import { ArrowLeft, ArrowUpRight, MessageSquare } from 'lucide-react';
import DaveMascot from '@/components/DaveMascot';

export default function DaveProfileView({
  isLightMode = false,
  edgeToEdge = false,
  chatsCount = 0,
  stormLevel = 0,
  onOpenChats,
  onOpenDavePage,
  onBackToChat,
}) {
  const dividerClass = isLightMode ? 'border-zinc-200' : 'border-white/[0.06]';
  const mutedText = isLightMode ? 'text-zinc-600' : 'text-zinc-400';
  const primaryText = isLightMode ? 'text-zinc-900' : 'text-white';
  const hoverRow = isLightMode ? 'hover:bg-zinc-200/50' : 'hover:bg-white/[0.03]';
  const surfaceBg = isLightMode ? 'bg-white' : 'bg-[#121212]';

  return (
    <div className="space-y-6">
      {/* Banner Header */}
      <div
        className={`relative overflow-hidden ${
          edgeToEdge
            ? '-mx-5 -mt-5 h-[152px]'
            : 'h-[180px] sm:h-[220px] rounded-2xl'
        } bg-[#121212]`}
      >
        <img
          src="/dave-profile-banner.jpg"
          alt="Dave Nocturnal Megalith Storm banner"
          className="h-full w-full object-cover object-[center_35%] block"
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${
            isLightMode
              ? 'from-black/10 via-white/25 to-white'
              : 'from-transparent via-[#121212]/30 to-[#121212]'
          }`}
        />

        {onBackToChat && (
          <button
            type="button"
            onClick={onBackToChat}
            className={`absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              isLightMode
                ? 'bg-white text-zinc-900 border-zinc-200 hover:bg-zinc-100'
                : 'bg-[#121212] text-zinc-200 border-white/[0.1] hover:text-white hover:bg-[#1c1c1c]'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to chat</span>
          </button>
        )}
      </div>

      {/* Overlapping Mascot Identity */}
      <div className="relative z-10 -mt-12 flex flex-col items-center text-center pb-1">
        <div className={`rounded-[20px] p-1 ${surfaceBg} shadow-[0_10px_26px_rgba(0,0,0,0.45)]`}>
          <DaveMascot
            size={72}
            mood={stormLevel >= 2 ? 'alert' : 'idle'}
            morphed={false}
          />
        </div>
        <h3 className={`mt-2.5 text-lg font-bold tracking-tight ${primaryText}`}>Dave</h3>
        <p className={`mt-1 max-w-xs text-xs leading-relaxed ${mutedText}`}>
          Faceless Thunderlord silhouette inspired by Vintage Story. He&apos;s chill.
        </p>
      </div>

      {/* Navigation Shortcuts */}
      <div className={`divide-y border-t border-b ${isLightMode ? 'divide-zinc-200' : 'divide-white/[0.06]'} ${dividerClass}`}>
        {onOpenChats && (
          <button
            type="button"
            onClick={onOpenChats}
            className={`w-full py-3 px-1 flex items-center justify-between gap-3 text-xs font-medium transition-colors cursor-pointer ${primaryText} ${hoverRow}`}
          >
            <span className="inline-flex items-center gap-2">
              <MessageSquare className="w-3.5 h-3.5 text-zinc-400" />
              <span>Saved Chats ({chatsCount})</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
          </button>
        )}

        {onOpenDavePage && (
          <button
            type="button"
            onClick={onOpenDavePage}
            className={`w-full py-3 px-1 flex items-center justify-between gap-3 text-xs font-medium transition-colors cursor-pointer ${primaryText} ${hoverRow}`}
          >
            <span className="inline-flex items-center gap-2">
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
              <span>Open full Ask Dave page</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
          </button>
        )}
      </div>
    </div>
  );
}
