import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ExternalLink, Eye, EyeOff, X, ZoomIn } from 'lucide-react';

function isDocumentLight() {
  if (typeof document === 'undefined') return false;
  return (
    document.documentElement.getAttribute('data-theme') === 'light' ||
    document.documentElement.classList.contains('light')
  );
}

function readStoredApiKey() {
  try {
    return (localStorage.getItem('newtlearn_custom_key') || '').trim();
  } catch {
    return '';
  }
}

function CustomApiKeyDrawerBody({ onClose, isLightMode, onKeyUpdated }) {
  const [savedKey, setSavedKey] = useState(readStoredApiKey);
  const [keyInput, setKeyInput] = useState(readStoredApiKey);
  const [showKey, setShowKey] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'saved' | 'cleared', text: string }
  const [zoomedImg, setZoomedImg] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        e.stopImmediatePropagation?.();
        if (zoomedImg) {
          setZoomedImg(null);
        } else {
          onClose?.();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [zoomedImg, onClose]);

  const commitKey = (rawValue) => {
    const trimmed = String(rawValue || '').trim();
    try {
      if (!trimmed) {
        localStorage.removeItem('newtlearn_custom_key');
        setSavedKey('');
        setKeyInput('');
        setFeedback({ type: 'cleared', text: 'Key cleared from this browser.' });
      } else {
        localStorage.setItem('newtlearn_custom_key', trimmed);
        setSavedKey(trimmed);
        setKeyInput(trimmed);
        setFeedback({ type: 'saved', text: 'API key saved locally.' });
      }
      window.dispatchEvent(new Event('apiKeyUpdated'));
      onKeyUpdated?.(trimmed);
    } catch {
      // ignore storage errors
    }
  };

  const dividerClass = isLightMode ? 'border-zinc-200 divide-zinc-200' : 'border-white/[0.06] divide-white/[0.06]';
  const mutedText = isLightMode ? 'text-zinc-500' : 'text-zinc-400';

  const content = (
    <>
      <div
        aria-hidden="true"
        data-no-dave-menu="true"
        onClick={() => onClose?.()}
        className="fixed inset-0 z-[225] bg-black/75 cursor-pointer animate-in fade-in duration-150"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Custom API Key"
        data-no-dave-menu="true"
        className={`fixed top-0 right-0 z-[230] flex h-[100dvh] w-full sm:w-[460px] md:w-[500px] max-w-full flex-col border-l animate-in slide-in-from-right duration-200 ${
          isLightMode
            ? 'bg-white text-zinc-900 border-zinc-200'
            : 'bg-[#121212] text-zinc-100 border-white/[0.06]'
        }`}
      >
        {/* Docked Structural Header */}
        <div
          className={`px-5 py-4 border-b flex items-center justify-between gap-3 shrink-0 ${
            isLightMode
              ? 'bg-zinc-50 border-zinc-200'
              : 'bg-[#1c1c1c] border-white/[0.06]'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <h2 className="text-base font-bold tracking-tight truncate">Gemini API Key</h2>
          </div>
          <button
            type="button"
            onClick={() => onClose?.()}
            aria-label="Close Custom API Key"
            className={`p-2 rounded-xl transition-colors cursor-pointer ${
              isLightMode
                ? 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70'
                : 'text-zinc-400 hover:text-white hover:bg-white/[0.06]'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Flat Borderless Canvas Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 custom-scrollbar">
          {/* Type 2 Borderless Inset Panel */}
          <div
            className={`rounded-2xl border-none p-5 space-y-4 ${
              isLightMode ? 'bg-zinc-100' : 'bg-[#1c1c1c]'
            }`}
          >
            <h3 className={`text-sm font-bold ${isLightMode ? 'text-zinc-900' : 'text-white'}`}>
              Add Your Gemini API Key
            </h3>

            <div className="space-y-3">
              <div className="relative">
                <input
                  type={showKey ? 'text' : 'password'}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck="false"
                  placeholder="AIza..."
                  value={keyInput}
                  onChange={(e) => {
                    setKeyInput(e.target.value);
                    if (feedback) setFeedback(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      commitKey(keyInput);
                    }
                  }}
                  aria-label="Gemini API Key"
                  className={`w-full rounded-xl border bg-transparent pl-3.5 pr-10 py-2.5 text-sm font-mono outline-none transition-colors ${
                    isLightMode
                      ? 'border-zinc-300 text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-500'
                      : 'border-white/[0.08] text-white placeholder:text-zinc-500 focus:border-white/30'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowKey((prev) => !prev)}
                  aria-label={showKey ? 'Hide API key' : 'Show API key'}
                  className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg transition-colors cursor-pointer ${
                    isLightMode
                      ? 'text-zinc-500 hover:text-zinc-900'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {feedback && (
                <p
                  className={`flex items-center gap-1.5 text-xs font-medium ${
                    feedback.type === 'saved' ? 'text-emerald-400' : mutedText
                  }`}
                >
                  {feedback.type === 'saved' && <Check className="w-3.5 h-3.5 shrink-0" />}
                  <span>{feedback.text}</span>
                </p>
              )}

              <div className="flex items-center gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => commitKey(keyInput)}
                  className={`flex-1 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer active:scale-[0.99] ${
                    isLightMode
                      ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                      : 'bg-white text-zinc-950 hover:bg-zinc-200'
                  }`}
                >
                  Save Key
                </button>
                {savedKey && (
                  <button
                    type="button"
                    onClick={() => commitKey('')}
                    className={`rounded-xl px-3.5 py-2.5 text-xs font-semibold text-red-400 transition-colors cursor-pointer ${
                      isLightMode ? 'hover:bg-red-50' : 'hover:bg-red-500/10'
                    }`}
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Type 1 Hairline Ledger Setup Tutorial */}
          <div className="space-y-3">
            <h3 className={`text-xs font-semibold ${isLightMode ? 'text-zinc-900' : 'text-zinc-200'}`}>
              Setup tutorial
            </h3>

            <div className={`divide-y border-t ${dividerClass}`}>
              <div className="py-4 flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-zinc-500 shrink-0 mt-0.5">
                  01
                </span>
                <p className={`text-xs leading-relaxed ${isLightMode ? 'text-zinc-700' : 'text-zinc-300'}`}>
                  Open Google AI Studio and create or view your API keys:{' '}
                  <a
                    href="https://aistudio.google.com/app/apikey"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline underline-offset-4 font-semibold inline-flex items-center gap-1"
                  >
                    <span>Google AI Studio</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </p>
              </div>

              <div className="py-4 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs font-bold text-zinc-500 shrink-0 mt-0.5">
                    02
                  </span>
                  <p className={`text-xs leading-relaxed ${isLightMode ? 'text-zinc-700' : 'text-zinc-300'}`}>
                    Accept the API service terms if prompted.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomedImg('/step1.png')}
                  className="relative group block w-full overflow-hidden rounded-xl border-none cursor-zoom-in text-left"
                >
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                  <img src="/step1.png" alt="Tutorial Step 1" className="w-full h-auto bg-[#1c1c1c]" />
                </button>
              </div>

              <div className="py-4 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs font-bold text-zinc-500 shrink-0 mt-0.5">
                    03
                  </span>
                  <p className={`text-xs leading-relaxed ${isLightMode ? 'text-zinc-700' : 'text-zinc-300'}`}>
                    Copy the key for your default project and paste it above.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomedImg('/step2.png')}
                  className="relative group block w-full overflow-hidden rounded-xl border-none cursor-zoom-in text-left"
                >
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                  <img src="/step2.png" alt="Tutorial Step 2" className="w-full h-auto bg-[#1c1c1c]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {zoomedImg && (
        <div
          data-no-dave-menu="true"
          onClick={() => setZoomedImg(null)}
          className="fixed inset-0 z-[300] bg-black/90 flex items-center justify-center p-6 md:p-16 cursor-zoom-out animate-in fade-in duration-150"
        >
          <img
            src={zoomedImg}
            alt="Zoomed Tutorial"
            className="max-w-full max-h-full rounded-2xl border-none"
          />
        </div>
      )}
    </>
  );

  if (typeof document === 'undefined') return content;
  return createPortal(content, document.body);
}

export default function CustomApiKeyDrawer({
  isOpen,
  onClose,
  isLightMode: isLightModeProp,
  onKeyUpdated,
}) {
  if (!isOpen) return null;
  const isLightMode = typeof isLightModeProp === 'boolean' ? isLightModeProp : isDocumentLight();
  return (
    <CustomApiKeyDrawerBody
      onClose={onClose}
      isLightMode={isLightMode}
      onKeyUpdated={onKeyUpdated}
    />
  );
}
