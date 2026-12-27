import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUp,
  Brain,
  Check,
  ChevronDown,
  FileText,
  Loader2,
  MessageSquare,
  Paperclip,
  Search,
  Square,
  X,
} from 'lucide-react';
import {
  DAVE_DEFAULT_MODE,
  DAVE_DEFAULT_THINKING,
  DAVE_MODE_LABELS,
  DAVE_MODE_OPTIONS,
  DAVE_THINKING_LABELS,
  DAVE_THINKING_OPTIONS,
} from '@/utils/daveChat.js';

function isImageAttachment(att) {
  return Boolean(
    att?.mimeType?.startsWith('image/') ||
      /\.(png|jpe?g|webp|gif|svg)$/i.test(att?.name || '')
  );
}

function isPreviewableAttachment(att) {
  return Boolean(
    att?.file &&
      (att?.mimeType === 'application/pdf' ||
        isImageAttachment(att) ||
        /\.pdf$/i.test(att?.name || ''))
  );
}

function AttachmentPreviewModal({ attachment, isLightMode = false, onClose }) {
  const [previewUrl, setPreviewUrl] = useState('');

  useEffect(() => {
    const file = attachment?.file;
    if (!file) {
      Promise.resolve().then(() => setPreviewUrl(''));
      return undefined;
    }
    const url = URL.createObjectURL(file);
    Promise.resolve().then(() => setPreviewUrl(url));
    return () => URL.revokeObjectURL(url);
  }, [attachment]);

  useEffect(() => {
    if (!attachment?.file) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [attachment, onClose]);

  if (!attachment?.file || typeof document === 'undefined') return null;

  const file = attachment.file;
  const isImage = isImageAttachment(attachment);
  const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(attachment.name || '');

  return createPortal(
    <div
      data-no-dave-menu="true"
      role="dialog"
      aria-modal="true"
      aria-label={`Preview ${attachment.name || 'attachment'}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
      className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 p-4 sm:p-8"
    >
      <div
        className={`flex max-h-full w-full max-w-3xl flex-col overflow-hidden rounded-2xl border ${
          isLightMode ? 'border-zinc-200 bg-white text-zinc-900' : 'border-white/[0.08] bg-[#121212] text-zinc-100'
        }`}
      >
        <div
          className={`flex items-center justify-between gap-3 border-b px-4 py-3 ${
            isLightMode ? 'border-zinc-200' : 'border-white/[0.08]'
          }`}
        >
          <span className="truncate text-xs font-semibold">{attachment.name || 'Attachment'}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close attachment preview"
            className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
              isLightMode
                ? 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
                : 'text-zinc-400 hover:bg-white/[0.06] hover:text-white'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-auto bg-black/20">
          {previewUrl && isImage ? (
            <img
              src={previewUrl}
              alt={attachment.name || 'Attachment preview'}
              className="mx-auto max-h-[70vh] w-auto max-w-full object-contain"
            />
          ) : previewUrl && isPdf ? (
            <iframe
              src={previewUrl}
              title={attachment.name || 'PDF preview'}
              className="h-[70vh] w-full border-0 bg-white"
            />
          ) : (
            <p className={`p-8 text-center text-xs ${isLightMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
              Preview is not available for this file type.
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

function ImageAttachmentThumb({ att, isLightMode, onPreview, onRemove }) {
  const file = att?.file;
  const [thumbUrl, setThumbUrl] = useState('');

  useEffect(() => {
    if (!file) return undefined;
    let active = true;
    const url = URL.createObjectURL(file);
    Promise.resolve().then(() => {
      if (active) setThumbUrl(url);
    });
    return () => {
      active = false;
      URL.revokeObjectURL(url);
    };
  }, [file]);

  const itemId = att.localId || att.uri;

  return (
    <div className="relative group shrink-0">
      <button
        type="button"
        onClick={() => att.file && onPreview(att)}
        title={att.uploading ? `Uploading ${att.name}...` : `Preview ${att.name}`}
        className={`relative block h-14 w-14 overflow-hidden rounded-xl border transition-opacity cursor-pointer ${
          isLightMode
            ? 'border-zinc-200 bg-zinc-100'
            : 'border-white/[0.08] bg-[#1c1c1c]'
        } ${att.uploading ? 'opacity-75' : 'hover:opacity-90'}`}
      >
        {thumbUrl ? (
          <img
            src={thumbUrl}
            alt={att.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-[10px] text-zinc-500">
            IMG
          </div>
        )}
        {att.uploading && (
          <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-white">
            <Loader2 className="w-4 h-4 animate-spin" />
          </span>
        )}
      </button>
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove(itemId);
          }}
          aria-label={`Remove ${att.name}`}
          className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border-0 bg-zinc-900/90 hover:bg-zinc-950 text-white shadow-sm cursor-pointer transition-colors"
        >
          <X className="w-3 h-3" strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}

export default function DaveComposer({
  inputRef,
  value,
  onChange,
  onKeyDown,
  onSend,
  onStop,
  isBusy = false,
  isLightMode = false,
  stormLevel = 0,
  attachments = [],
  onAttachFiles,
  onRemoveAttachment,
  isUploading = false,
  onOpenApiKey,
  thinkingLevel = DAVE_DEFAULT_THINKING,
  onThinkingChange,
  mode = DAVE_DEFAULT_MODE,
  onModeChange,
  containerClassName = 'px-4 py-3 border-t shrink-0',
  innerClassName = '',
}) {
  const localRef = useRef(null);
  const fileInputRef = useRef(null);
  const thinkingMenuRef = useRef(null);
  const modeMenuRef = useRef(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [previewAttachment, setPreviewAttachment] = useState(null);
  const [thinkingMenuOpen, setThinkingMenuOpen] = useState(false);
  const [modeMenuOpen, setModeMenuOpen] = useState(false);

  useEffect(() => {
    if (!thinkingMenuOpen && !modeMenuOpen) return undefined;
    const onOutside = (e) => {
      if (thinkingMenuRef.current && !thinkingMenuRef.current.contains(e.target)) {
        setThinkingMenuOpen(false);
      }
      if (modeMenuRef.current && !modeMenuRef.current.contains(e.target)) {
        setModeMenuOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        setThinkingMenuOpen(false);
        setModeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onEsc);
    };
  }, [thinkingMenuOpen, modeMenuOpen]);

  const activeThinking = DAVE_THINKING_OPTIONS.includes(thinkingLevel)
    ? thinkingLevel
    : DAVE_DEFAULT_THINKING;
  const activeThinkingLabel = DAVE_THINKING_LABELS[activeThinking] || 'Medium';
  const activeMode = DAVE_MODE_OPTIONS.includes(mode) ? mode : DAVE_DEFAULT_MODE;
  const activeModeLabel = DAVE_MODE_LABELS[activeMode] || 'Chat mode';

  // Sync optional external ref cleanly & auto-grow textarea up to 128px
  const setTextareaRef = (node) => {
    localRef.current = node;
    if (inputRef && typeof inputRef === 'object') {
      // eslint-disable-next-line react-hooks/immutability
      inputRef.current = node;
    }
  };

  useEffect(() => {
    const el = localRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [value]);

  const placeholder =
    stormLevel >= 3
      ? 'Type "sorry dave" to stop the storm...'
      : stormLevel > 0
        ? 'Type "chill dave" to calm the storm...'
        : 'Ask Dave a question...';

  const canSend = Boolean(((value && value.trim()) || attachments.length > 0) && !isUploading);

  return (
    <div
      className={`${containerClassName} ${
        isLightMode ? 'bg-white border-zinc-200' : 'bg-[#121212] border-white/[0.06]'
      }`}
    >
      <div className={innerClassName}>
        {onOpenApiKey && (
          <p
            className={`mb-2 px-1 text-xs leading-relaxed ${
              isLightMode ? 'text-zinc-600' : 'text-zinc-400'
            }`}
          >
            <button
              type="button"
              onClick={onOpenApiKey}
              className="text-blue-400 hover:underline underline-offset-4 font-semibold cursor-pointer"
            >
              Add Gemini API key
            </button>{' '}
            to chat with Dave. Without a key, it will just search the docs.
          </p>
        )}
        {attachments.length > 0 && (
          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            {attachments.map((att) => {
              const itemId = att.localId || att.uri;
              if (isImageAttachment(att)) {
                return (
                  <ImageAttachmentThumb
                    key={itemId}
                    att={att}
                    isLightMode={isLightMode}
                    onPreview={setPreviewAttachment}
                    onRemove={(id) => {
                      if (previewAttachment && (previewAttachment.localId || previewAttachment.uri) === id) {
                        setPreviewAttachment(null);
                      }
                      onRemoveAttachment?.(id);
                    }}
                  />
                );
              }

              const canPreview = isPreviewableAttachment(att);
              return (
                <span
                  key={itemId}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    att.uploading
                      ? isLightMode
                        ? 'bg-zinc-100/70 text-zinc-400'
                        : 'bg-[#18181b] text-zinc-500'
                      : isLightMode
                        ? 'bg-zinc-100 text-zinc-700'
                        : 'bg-[#1c1c1c] text-zinc-200'
                  }`}
                >
                  {att.uploading ? (
                    <Loader2 className="w-3.5 h-3.5 shrink-0 animate-spin text-zinc-400" />
                  ) : (
                    <FileText className="w-3.5 h-3.5 shrink-0 text-zinc-400" />
                  )}
                  {canPreview ? (
                    <button
                      type="button"
                      onClick={() => setPreviewAttachment(att)}
                      title={`Preview ${att.name}`}
                      className="max-w-[180px] truncate hover:underline underline-offset-2 cursor-pointer"
                    >
                      {att.name}
                    </button>
                  ) : (
                    <span className="max-w-[180px] truncate">{att.name}</span>
                  )}
                  {onRemoveAttachment && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (previewAttachment && (previewAttachment.localId || previewAttachment.uri) === itemId) {
                          setPreviewAttachment(null);
                        }
                        onRemoveAttachment(itemId);
                      }}
                      aria-label={`Remove ${att.name}`}
                      className="rounded p-0.5 text-zinc-400 hover:text-zinc-200 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </span>
              );
            })}
          </div>
        )}
        <div
          onClick={() => localRef.current?.focus()}
          onDragOver={(e) => {
            if (!onAttachFiles || isBusy) return;
            e.preventDefault();
            e.stopPropagation();
            if (!isDraggingOver) setIsDraggingOver(true);
          }}
          onDragLeave={(e) => {
            if (!onAttachFiles) return;
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsDraggingOver(false);
            }
          }}
          onDrop={(e) => {
            if (!onAttachFiles || isBusy) return;
            e.preventDefault();
            e.stopPropagation();
            setIsDraggingOver(false);
            const files = Array.from(e.dataTransfer?.files || []);
            if (files.length > 0) onAttachFiles(files);
          }}
          className={`flex flex-col gap-1.5 rounded-2xl border-0 px-3 pt-2.5 pb-2 transition-colors cursor-text ${
            isDraggingOver ? 'ring-2 ring-[#D97757]/70' : ''
          } ${
            isLightMode
              ? 'bg-zinc-100 focus-within:bg-zinc-200/75'
              : 'bg-[#1c1c1c] focus-within:bg-[#232327]'
          }`}
        >
          <textarea
            ref={setTextareaRef}
            rows={1}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={onKeyDown}
            onPaste={(e) => {
              if (!onAttachFiles || isBusy) return;
              const dt = e.clipboardData;
              if (!dt) return;
              let files = Array.from(dt.files || []);
              if (files.length === 0 && dt.items) {
                files = Array.from(dt.items)
                  .filter((item) => item.kind === 'file')
                  .map((item) => item.getAsFile())
                  .filter(Boolean);
              }
              if (files.length > 0) {
                e.preventDefault();
                onAttachFiles(files);
              }
            }}
            placeholder={placeholder}
            aria-label="Ask Dave a question"
            className={`w-full resize-none bg-transparent px-1 py-0.5 text-sm leading-snug outline-none max-h-32 overflow-y-auto custom-scrollbar ${
              isLightMode
                ? 'text-zinc-900 placeholder:text-zinc-500'
                : 'text-white placeholder:text-zinc-500'
            }`}
          />

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div className="flex items-center gap-1 min-w-0">
              {onAttachFiles && (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      e.target.value = '';
                      if (files.length > 0) onAttachFiles(files);
                    }}
                  />
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    aria-label="Attach files"
                    title="Attach files"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-0 transition-colors ${
                      isBusy
                        ? 'text-zinc-500 cursor-not-allowed'
                        : isLightMode
                          ? 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/80 cursor-pointer'
                          : 'text-zinc-400 hover:text-white hover:bg-white/[0.06] cursor-pointer'
                    }`}
                  >
                    <Paperclip className="w-3.5 h-3.5" />
                  </button>
                </>
              )}

              {onThinkingChange && (
                <div className="relative" ref={thinkingMenuRef}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setModeMenuOpen(false);
                      setThinkingMenuOpen((prev) => !prev);
                    }}
                    aria-label="Select thinking level"
                    aria-expanded={thinkingMenuOpen}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      isLightMode
                        ? 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/75'
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06]'
                    }`}
                  >
                    <Brain className="w-3 h-3 shrink-0 opacity-80" />
                    <span>{activeThinkingLabel}</span>
                    <ChevronDown className="w-3 h-3 shrink-0 opacity-70" />
                  </button>

                  {thinkingMenuOpen && (
                    <div
                      role="menu"
                      aria-label="Thinking level options"
                      onClick={(e) => e.stopPropagation()}
                      className={`absolute left-0 bottom-full mb-2 z-50 w-36 rounded-2xl border-0 p-1 shadow-[0_14px_34px_rgba(0,0,0,0.75)] ${
                        isLightMode
                          ? 'bg-white text-zinc-900 ring-1 ring-zinc-200'
                          : 'bg-[#1c1c1c] text-zinc-100'
                      }`}
                    >
                      {DAVE_THINKING_OPTIONS.map((lvl) => {
                        const isSelected = lvl === activeThinking;
                        return (
                          <button
                            key={lvl}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              onThinkingChange(lvl);
                              setThinkingMenuOpen(false);
                            }}
                            className={`w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                              isSelected
                                ? isLightMode
                                  ? 'bg-zinc-100 text-zinc-950 font-semibold'
                                  : 'bg-white/[0.08] text-white font-semibold'
                                : isLightMode
                                  ? 'hover:bg-zinc-100'
                                  : 'hover:bg-white/[0.05]'
                            }`}
                          >
                            <span>{DAVE_THINKING_LABELS[lvl] || lvl}</span>
                            {isSelected && <Check className="w-3.5 h-3.5 text-[#D97757] shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {onModeChange && (
                <div className="relative" ref={modeMenuRef}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setThinkingMenuOpen(false);
                      setModeMenuOpen((prev) => !prev);
                    }}
                    aria-label="Select Dave mode"
                    aria-expanded={modeMenuOpen}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      isLightMode
                        ? 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/75'
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06]'
                    }`}
                  >
                    {activeMode === 'offline' ? (
                      <Search className="w-3 h-3 shrink-0 opacity-80" />
                    ) : (
                      <MessageSquare className="w-3 h-3 shrink-0 opacity-80" />
                    )}
                    <span>{activeModeLabel}</span>
                    <ChevronDown className="w-3 h-3 shrink-0 opacity-70" />
                  </button>

                  {modeMenuOpen && (
                    <div
                      role="menu"
                      aria-label="Dave mode options"
                      onClick={(e) => e.stopPropagation()}
                      className={`absolute left-0 bottom-full mb-2 z-50 w-44 rounded-2xl border-0 p-1 shadow-[0_14px_34px_rgba(0,0,0,0.75)] ${
                        isLightMode
                          ? 'bg-white text-zinc-900 ring-1 ring-zinc-200'
                          : 'bg-[#1c1c1c] text-zinc-100'
                      }`}
                    >
                      {DAVE_MODE_OPTIONS.map((m) => {
                        const isSelected = m === activeMode;
                        return (
                          <button
                            key={m}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              onModeChange(m);
                              setModeMenuOpen(false);
                            }}
                            className={`w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                              isSelected
                                ? isLightMode
                                  ? 'bg-zinc-100 text-zinc-950 font-semibold'
                                  : 'bg-white/[0.08] text-white font-semibold'
                                : isLightMode
                                  ? 'hover:bg-zinc-100'
                                  : 'hover:bg-white/[0.05]'
                            }`}
                          >
                            <span>{m === 'offline' ? 'Offline search mode' : 'Chat mode'}</span>
                            {isSelected && <Check className="w-3.5 h-3.5 text-[#D97757] shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            {isBusy ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onStop?.();
                }}
                aria-label="Stop response"
                title="Stop"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D97757] hover:bg-[#e18566] text-white border-0 transition-colors cursor-pointer active:scale-95"
              >
                <Square className="w-3 h-3 fill-current" />
              </button>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSend?.();
                }}
                disabled={!canSend}
                aria-label="Send message"
                title={isUploading ? 'Uploading files...' : 'Send'}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-0 transition-all ${
                  canSend
                    ? isLightMode
                      ? 'bg-zinc-900 hover:bg-zinc-800 text-white cursor-pointer active:scale-95'
                      : 'bg-white hover:bg-zinc-200 text-zinc-950 cursor-pointer active:scale-95'
                    : isLightMode
                      ? 'bg-zinc-200 text-zinc-400 cursor-not-allowed'
                      : 'bg-white/[0.06] text-zinc-500 cursor-not-allowed'
                }`}
              >
                <ArrowUp className="w-4 h-4" strokeWidth={2.25} />
              </button>
            )}
          </div>
        </div>
      </div>
      <AttachmentPreviewModal
        attachment={previewAttachment}
        isLightMode={isLightMode}
        onClose={() => setPreviewAttachment(null)}
      />
    </div>
  );
}
