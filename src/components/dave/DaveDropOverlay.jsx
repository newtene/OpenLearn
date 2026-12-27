import React from 'react';
import { Upload } from 'lucide-react';

export default function DaveDropOverlay({ visible, isLightMode = false }) {
  if (!visible) return null;

  return (
    <div
      className={`pointer-events-none absolute inset-0 z-40 flex items-center justify-center p-6 ${
        isLightMode ? 'bg-white/90' : 'bg-[#121212]/90'
      }`}
      aria-hidden="true"
    >
      <div
        className={`flex flex-col items-center gap-2.5 rounded-2xl border-2 border-dashed px-8 py-6 text-center ${
          isLightMode
            ? 'border-[#D97757]/60 bg-zinc-50 text-zinc-900'
            : 'border-[#D97757]/60 bg-[#1c1c1c] text-zinc-100'
        }`}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D97757]/15 text-[#D97757]">
          <Upload className="w-5 h-5" />
        </div>
        <p className="text-sm font-semibold tracking-tight">Upload files to Dave</p>
        <p className={`text-xs ${isLightMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
          Drop PDFs, images, or documents to attach
        </p>
      </div>
    </div>
  );
}
