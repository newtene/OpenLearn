import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  MessageSquarePlus,
  MoreHorizontal,
  Pencil,
  Pin,
  PinOff,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { formatDaveChatTime, renameDaveChat, togglePinDaveChat } from '@/utils/daveChatStorage';

export default function DaveChatsList({
  isLightMode = false,
  chats = [],
  activeChatKey = null,
  onSelectChat,
  onOpenChatPage,
  onNewChat,
  onDeleteChat,
  onRenameChat,
  onBackToChat,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [openMenuKey, setOpenMenuKey] = useState(null);
  const [renamingKey, setRenamingKey] = useState(null);
  const [renameValue, setRenameValue] = useState('');
  const [confirmDeleteChat, setConfirmDeleteChat] = useState(null);
  const menuRef = useRef(null);
  const renameInputRef = useRef(null);

  useEffect(() => {
    if (!openMenuKey) return undefined;
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenuKey(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpenMenuKey(null);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [openMenuKey]);

  useEffect(() => {
    if (renamingKey) {
      renameInputRef.current?.focus();
      renameInputRef.current?.select();
    }
  }, [renamingKey]);

  const filteredChats = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return chats;
    return chats.filter((c) => {
      if ((c.title || '').toLowerCase().includes(q)) return true;
      return Array.isArray(c.messages) && c.messages.some((m) => (m.content || '').toLowerCase().includes(q));
    });
  }, [chats, searchQuery]);

  const startRename = (chat) => {
    setOpenMenuKey(null);
    setRenamingKey(chat.key);
    setRenameValue(chat.title || '');
  };

  const commitRename = async (chat) => {
    const trimmed = renameValue.trim();
    setRenamingKey(null);
    if (!trimmed || trimmed === chat.title) return;
    if (onRenameChat) {
      await onRenameChat(chat.key, trimmed);
    } else {
      await renameDaveChat(chat.key, trimmed);
    }
  };

  const handleConfirmDelete = async () => {
    const target = confirmDeleteChat;
    setConfirmDeleteChat(null);
    if (target?.key && onDeleteChat) {
      await onDeleteChat(target.key);
    }
  };

  const mutedText = isLightMode ? 'text-zinc-500' : 'text-zinc-400';
  const primaryText = isLightMode ? 'text-zinc-900' : 'text-zinc-100';

  const deleteModal =
    confirmDeleteChat && typeof document !== 'undefined'
      ? createPortal(
          <div
            data-no-dave-menu="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setConfirmDeleteChat(null);
            }}
            className="fixed inset-0 z-[10050] bg-black/70 flex items-center justify-center p-4 animate-in fade-in duration-150"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Confirm delete conversation"
              className={`w-full max-w-sm rounded-2xl border-0 p-5 shadow-[0_24px_64px_rgba(0,0,0,0.85)] space-y-4 ${
                isLightMode ? 'bg-white text-zinc-900' : 'bg-[#1c1c1c] text-zinc-100'
              }`}
            >
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold tracking-tight">Delete conversation?</h3>
                <p className={`text-xs leading-relaxed ${mutedText}`}>
                  &ldquo;{confirmDeleteChat.title || 'Untitled chat'}&rdquo; will be permanently removed from this device.
                </p>
              </div>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteChat(null)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    isLightMode
                      ? 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                      : 'bg-white/[0.06] text-zinc-200 hover:bg-white/[0.12]'
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="rounded-xl px-3.5 py-2 text-xs font-semibold bg-red-500 hover:bg-red-600 text-white transition-colors cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div className="space-y-3">
      {(onBackToChat || onNewChat) && (
        <div className="flex items-center justify-between gap-2">
          {onBackToChat ? (
            <button
              type="button"
              onClick={onBackToChat}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                isLightMode
                  ? 'text-zinc-500 hover:text-zinc-900'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to chat</span>
            </button>
          ) : (
            <span className={`text-xs font-semibold px-1 ${mutedText}`}>
              Recents ({chats.length})
            </span>
          )}

          {onNewChat && (
            <button
              type="button"
              onClick={onNewChat}
              className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                isLightMode
                  ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                  : 'bg-white/[0.08] text-zinc-100 hover:bg-white/[0.14]'
              }`}
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              <span>New chat</span>
            </button>
          )}
        </div>
      )}

      {!onBackToChat && !onNewChat && (
        <div className="flex items-center justify-between px-1.5">
          <span className={`text-xs font-semibold ${mutedText}`}>
            Recents
          </span>
          <span className={`text-xs font-mono ${mutedText}`}>{chats.length}</span>
        </div>
      )}

      {chats.length > 4 && (
        <div
          className={`flex items-center gap-2 rounded-2xl border-0 px-3.5 py-2 transition-colors ${
            isLightMode
              ? 'bg-zinc-100 focus-within:bg-zinc-200/75'
              : 'bg-[#1c1c1c] focus-within:bg-[#232327]'
          }`}
        >
          <Search className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            aria-label="Search saved chats"
            className={`w-full bg-transparent text-xs outline-none ${
              isLightMode
                ? 'text-zinc-900 placeholder:text-zinc-500'
                : 'text-zinc-100 placeholder:text-zinc-500'
            }`}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="rounded-full p-0.5 text-zinc-400 hover:text-zinc-200 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {filteredChats.length === 0 ? (
        <div className={`py-8 px-2 text-xs leading-relaxed text-center ${mutedText}`}>
          {chats.length === 0
            ? 'No saved chats yet. Send a message to start one.'
            : 'No matching conversations.'}
        </div>
      ) : (
        <div className="space-y-1.5">
          {filteredChats.map((chat) => {
            const isActive = activeChatKey === chat.key;
            const isMenuOpen = openMenuKey === chat.key;
            const isRenaming = renamingKey === chat.key;
            const msgCount = Array.isArray(chat.messages) ? chat.messages.length : 0;
            const timeLabel = formatDaveChatTime(chat.updatedAt || chat.createdAt);

            return (
              <div
                key={chat.key}
                className={`group relative flex items-center justify-between gap-2 rounded-2xl border-0 px-3.5 py-2.5 transition-colors ${
                  isActive
                    ? isLightMode
                      ? 'bg-zinc-200/80'
                      : 'bg-[#232327]'
                    : isLightMode
                      ? 'bg-zinc-100/75 hover:bg-zinc-200/60'
                      : 'bg-[#1c1c1c]/70 hover:bg-[#1c1c1c]'
                }`}
              >
                {isRenaming ? (
                  <input
                    ref={renameInputRef}
                    type="text"
                    value={renameValue}
                    onChange={(e) => setRenameValue(e.target.value)}
                    onBlur={() => commitRename(chat)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        commitRename(chat);
                      } else if (e.key === 'Escape') {
                        setRenamingKey(null);
                      }
                    }}
                    aria-label="Rename conversation"
                    className={`w-full rounded-lg px-2 py-1 text-[13px] font-medium outline-none border ${
                      isLightMode
                        ? 'bg-white border-zinc-300 text-zinc-900'
                        : 'bg-[#121212] border-white/20 text-white'
                    }`}
                  />
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onSelectChat?.(chat)}
                      className="flex-1 min-w-0 text-left cursor-pointer"
                    >
                      <div className={`flex items-center gap-1.5 text-[13px] font-medium leading-snug ${isActive ? (isLightMode ? 'text-zinc-950 font-semibold' : 'text-white font-semibold') : primaryText}`}>
                        {chat.pinned && (
                          <Pin className="w-3 h-3 shrink-0 text-[#D97757]" />
                        )}
                        <span className="truncate">{chat.title || 'Untitled chat'}</span>
                      </div>
                      <div className={`mt-0.5 text-[11px] truncate ${mutedText}`}>
                        {msgCount} msgs, {timeLabel}
                      </div>
                    </button>

                    <div
                      className="relative flex items-center gap-0.5 shrink-0"
                      ref={isMenuOpen ? menuRef : null}
                    >
                      {onOpenChatPage && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenChatPage(chat.key);
                          }}
                          title={`Open /dave/${chat.key}`}
                          aria-label={`Open chat ${chat.key} page`}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer opacity-0 group-hover:opacity-100 focus:opacity-100 ${
                            isLightMode
                              ? 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70'
                              : 'text-zinc-400 hover:text-white hover:bg-white/[0.08]'
                          }`}
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuKey((prev) => (prev === chat.key ? null : chat.key));
                        }}
                        title="Conversation options"
                        aria-label="Conversation options"
                        aria-expanded={isMenuOpen}
                        className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                          isMenuOpen || isActive
                            ? 'opacity-100'
                            : 'opacity-0 group-hover:opacity-100 focus:opacity-100'
                        } ${
                          isLightMode
                            ? 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70'
                            : 'text-zinc-400 hover:text-white hover:bg-white/[0.08]'
                        }`}
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>

                      {isMenuOpen && (
                        <div
                          role="menu"
                          className={`absolute right-0 top-full mt-1 z-50 w-36 rounded-xl border-0 p-1 shadow-[0_14px_34px_rgba(0,0,0,0.7)] ${
                            isLightMode
                              ? 'bg-white text-zinc-900 ring-1 ring-zinc-200'
                              : 'bg-[#1c1c1c] text-zinc-100'
                          }`}
                        >
                          <button
                            type="button"
                            role="menuitem"
                            onClick={async (e) => {
                              e.stopPropagation();
                              setOpenMenuKey(null);
                              await togglePinDaveChat(chat.key);
                            }}
                            className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-left transition-colors cursor-pointer ${
                              isLightMode ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.07]'
                            }`}
                          >
                            {chat.pinned ? (
                              <PinOff className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                            ) : (
                              <Pin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                            )}
                            <span>{chat.pinned ? 'Unpin' : 'Pin'}</span>
                          </button>
                          <button
                            type="button"
                            role="menuitem"
                            onClick={(e) => {
                              e.stopPropagation();
                              startRename(chat);
                            }}
                            className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-left transition-colors cursor-pointer ${
                              isLightMode ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.07]'
                            }`}
                          >
                            <Pencil className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                            <span>Rename</span>
                          </button>
                          {onDeleteChat && (
                            <button
                              type="button"
                              role="menuitem"
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenMenuKey(null);
                                setConfirmDeleteChat(chat);
                              }}
                              className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-left transition-colors cursor-pointer text-red-400 ${
                                isLightMode ? 'hover:bg-red-50' : 'hover:bg-red-500/10'
                              }`}
                            >
                              <Trash2 className="w-3.5 h-3.5 shrink-0" />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}

      {deleteModal}
    </div>
  );
}
