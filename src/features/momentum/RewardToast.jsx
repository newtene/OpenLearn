import React, { useMemo } from 'react'
import { X } from 'lucide-react'
import { useCatalog } from '@/features/content/contentContext.jsx'
import { useStudy } from '@/features/store/studyContext.jsx'
import { useMomentum } from '@/features/momentum/momentumContext.jsx'
import { computeChapterMastery } from '@/features/momentum/chapterMastery.js'
import MasteryBar from '@/features/momentum/MasteryBar.jsx'

export default function RewardToast() {
  const { toast, dismissToast, reducedMotion } = useMomentum()
  const { catalog } = useCatalog()
  const { snapshot } = useStudy()

  const chapterMastery = useMemo(() => {
    if (!toast?.chapterKey || !catalog?.getChapter) return null
    const ch = catalog.getChapter(toast.chapterKey)
    if (!ch) return null
    return computeChapterMastery(ch, snapshot)
  }, [toast?.chapterKey, catalog, snapshot])

  if (!toast) return null

  const barTone =
    toast.tone === 'legendary'
      ? 'bg-amber-500'
      : toast.tone === 'success'
        ? 'bg-emerald-500'
        : toast.tone === 'warning'
          ? 'bg-amber-400'
          : toast.tone === 'accent'
            ? 'bg-blue-400'
            : 'bg-[var(--text-strong)]'

  return (
    <div
      key={toast.id}
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-[80] no-print pointer-events-auto mastery-toast-in"
    >
      <div className="bg-panel border-none rounded-2xl shadow-[0_18px_46px_rgba(0,0,0,0.55)] overflow-hidden flex items-stretch min-w-[248px] max-w-[330px]">
        <div className={`w-1 shrink-0 ${barTone}`} aria-hidden="true" />
        <div className="px-4 py-3 flex-1 min-w-0 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--text-strong)] truncate">
                {toast.title}
              </div>
              {toast.detail && (
                <div className="text-xs text-[var(--muted)] tabular-nums mt-0.5 truncate">
                  {toast.detail}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="p-0.5 text-[var(--muted)] hover:text-[var(--text-strong)] transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {chapterMastery && (
            <div className="pt-2 border-t border-line space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-[11px] tabular-nums">
                <span className="text-[var(--text-secondary)] truncate">
                  {chapterMastery.chapter}
                </span>
                <span className={chapterMastery.isMastered ? 'text-[var(--success)] font-semibold shrink-0' : 'text-[var(--muted)] shrink-0'}>
                  {chapterMastery.isMastered ? 'Mastered' : `${chapterMastery.masteryPct}%`}
                </span>
              </div>
              <MasteryBar
                pct={chapterMastery.masteryPct}
                mastered={chapterMastery.isMastered}
                pulseKey={toast.id}
                reducedMotion={reducedMotion}
                heightClass="h-1.5"
                label={`${chapterMastery.chapter} mastery`}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
