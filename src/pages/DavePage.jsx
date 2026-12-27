import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  History,
  Key,
  MessageSquare,
  MessageSquarePlus,
  MoreVertical,
  Trash2,
  User,
} from 'lucide-react';
import DaveMascot from '@/components/DaveMascot';
import DaveComposer from '@/components/dave/DaveComposer';
import DaveDropOverlay from '@/components/dave/DaveDropOverlay';
import DaveProfileView from '@/components/dave/DaveProfileView';
import DaveChatsList from '@/components/dave/DaveChatsList';
import DaveMessageItem from '@/components/dave/DaveMessageItem';
import CustomApiKeyDrawer from '@/components/CustomApiKeyDrawer';
import {
  getSavedDaveApiKey,
  streamDaveReply,
  searchLocalDocsFallback,
} from '@/utils/daveChat';
import { useDaveAttachments } from '@/hooks/useDaveAttachments';
import { useDaveModel } from '@/hooks/useDaveModel';
import {
  generateDaveChatKey,
  saveDaveChat,
  getDaveChat,
  listDaveChats,
  deleteDaveChat,
  forkDaveChat,
  subscribeDaveChats,
} from '@/utils/daveChatStorage';

const STARTER_QUERIES = [
  'How do I practice and review my mistakes?',
  'How does Read aloud work on lessons?',
  'How do I back up or move my study data?',
  'How do chapters and mastery rewards work?',
];

const TEMPORAL_STORM_LINES = [
  'A light temporal storm is approaching...',
  'A medium temporal storm is approaching...',
  'A heavy temporal storm has arrived...',
];

function corruptTemporalText(text, tick, level = 1) {
  if (!tick || level <= 0) return text;
  const mod = level >= 3 ? 5 : level === 2 ? 7 : 11;
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch !== ' ' && (i * 7 + tick * 13) % mod === 0) {
      out += '▯';
    } else {
      out += ch;
    }
  }
  return out;
}

function isLightThemeActive() {
  if (typeof document === 'undefined') return false;
  const root = document.documentElement;
  return root.getAttribute('data-theme') === 'light' || root.classList.contains('light');
}

export default function DavePage() {
  const { chatKey: routeChatKey } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const viewParam = searchParams.get('view');
  const activeView = viewParam === 'profile' || viewParam === 'chats' ? viewParam : 'chat';
  const [isLightMode, setIsLightMode] = useState(isLightThemeActive);
  const [apiKey, setApiKey] = useState(getSavedDaveApiKey);
  const [keyDrawerOpen, setKeyDrawerOpen] = useState(false);
  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const [activeChatMeta, setActiveChatMeta] = useState(null);
  const [missingChatKey, setMissingChatKey] = useState(false);
  const [isLoadingChat, setIsLoadingChat] = useState(Boolean(routeChatKey));
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [stormLevel, setStormLevel] = useState(() =>
    typeof window !== 'undefined' ? Number(window.__daveStormLevel || 0) : 0
  );
  const [stormTick, setStormTick] = useState(0);
  const {
    attachments,
    setAttachments,
    isUploading,
    handleAttachFiles,
    handleRemoveAttachment,
  } = useDaveAttachments({ apiKey, setErrorMsg });
  const { thinkingLevel, changeThinkingLevel, daveMode, changeDaveMode } = useDaveModel();
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);

  const abortRef = useRef(null);
  const moodTimerRef = useRef(null);
  const msgSeqRef = useRef(0);
  const activeKeyRef = useRef(routeChatKey || null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const moreMenuRef = useRef(null);

  // Sync theme
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const syncTheme = () => setIsLightMode(isLightThemeActive());
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    });
    return () => {
      observer.disconnect();
    };
  }, []);

  // Sync Custom API Key
  useEffect(() => {
    const syncKey = () => setApiKey(getSavedDaveApiKey());
    window.addEventListener('apiKeyUpdated', syncKey);
    window.addEventListener('storage', syncKey);
    return () => {
      window.removeEventListener('apiKeyUpdated', syncKey);
      window.removeEventListener('storage', syncKey);
    };
  }, []);

  // Sync Temporal Storm state with DaveAssistant global controller
  useEffect(() => {
    const onStormUpdated = (e) => {
      const next = Number(e?.detail?.stormLevel || 0);
      setStormLevel(next);
    };
    window.addEventListener('daveStormUpdated', onStormUpdated);
    return () => window.removeEventListener('daveStormUpdated', onStormUpdated);
  }, []);

  useEffect(() => {
    if (stormLevel <= 0 || messages.length > 0) return;
    const id = setInterval(() => {
      setStormTick((t) => (t + 1) % 100);
    }, 180);
    return () => clearInterval(id);
  }, [stormLevel, messages.length]);

  const refreshChats = useCallback(async () => {
    const list = await listDaveChats();
    setChats(list);
    return list;
  }, []);

  // Load saved chat whenever /dave/:chatKey changes
  useEffect(() => {
    let active = true;
    activeKeyRef.current = routeChatKey || null;

    (async () => {
      const list = await listDaveChats();
      if (!active) return;
      setChats(list);

      if (!routeChatKey) {
        setMessages([]);
        setActiveChatMeta(null);
        setMissingChatKey(false);
        setIsLoadingChat(false);
        return;
      }

      setIsLoadingChat(true);
      setMissingChatKey(false);
      const found = await getDaveChat(routeChatKey);
      if (!active) return;
      if (found) {
        setMessages(found.messages);
        setActiveChatMeta(found);
        setMissingChatKey(false);
      } else {
        setMessages([]);
        setActiveChatMeta(null);
        setMissingChatKey(true);
      }
      setIsLoadingChat(false);
    })();

    return () => {
      active = false;
    };
  }, [routeChatKey]);

  // Listen to storage updates from sidepanel
  useEffect(() => {
    const unsub = subscribeDaveChats(async (detail) => {
      await refreshChats();
      if (detail?.key && detail.key === activeKeyRef.current) {
        if (detail.action === 'delete') {
          setMessages([]);
          setActiveChatMeta(null);
          navigate('/dave', { replace: true });
        } else if (detail.source !== 'page') {
          const updated = await getDaveChat(detail.key);
          if (updated) {
            setMessages(updated.messages);
            setActiveChatMeta(updated);
            setMissingChatKey(false);
          }
        }
      }
    });
    return unsub;
  }, [refreshChats, navigate]);

  // Close three-dot menu on Escape / outside click
  useEffect(() => {
    if (!moreMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMoreMenuOpen(false);
    };
    const onMouseDown = (e) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(e.target)) {
        setMoreMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onMouseDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onMouseDown);
    };
  }, [moreMenuOpen]);

  // Auto scroll feed
  useEffect(() => {
    if (activeView === 'chat') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, status, activeView]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    };
  }, []);

  const triggerTemporalStorm = () => {
    setStormTick((t) => t + 1);
    window.dispatchEvent(new CustomEvent('daveStormCommand', { detail: { action: 'escalate' } }));
  };

  const handleOpenCustomKey = () => {
    setMoreMenuOpen(false);
    setKeyDrawerOpen(true);
  };

  const handleStop = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setStatus('idle');
  };

  const switchView = (nextView) => {
    setMoreMenuOpen(false);
    if (nextView === 'profile' || nextView === 'chats') {
      setSearchParams({ view: nextView }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleNewChat = () => {
    handleStop();
    setMoreMenuOpen(false);
    setErrorMsg('');
    setStatus('idle');
    setMessages([]);
    setActiveChatMeta(null);
    setMissingChatKey(false);
    activeKeyRef.current = null;
    navigate('/dave');
    setTimeout(() => inputRef.current?.focus(), 60);
  };

  const handleSelectChat = (chat) => {
    if (!chat?.key) return;
    handleStop();
    setErrorMsg('');
    setStatus('idle');
    navigate(`/dave/${chat.key}`);
  };

  const handleDeleteChat = async (targetKey) => {
    const clean = targetKey || activeKeyRef.current;
    if (!clean) return;
    setMoreMenuOpen(false);
    await deleteDaveChat(clean);
    if (activeKeyRef.current === clean) {
      handleNewChat();
    }
  };

  const persistPageChat = async (chatKey, nextMessages) => {
    if (!chatKey || !Array.isArray(nextMessages) || nextMessages.length === 0) return null;
    const saved = await saveDaveChat(chatKey, nextMessages, { pathname, source: 'page' });
    if (saved) setActiveChatMeta(saved);
    return saved;
  };

  const handleForkFromMessage = async (upToIndex) => {
    if (isBusy) return;
    const forked = await forkDaveChat(messages, upToIndex, {
      pathname,
      source: 'page',
      baseTitle: activeChatMeta?.title,
    });
    if (forked?.key) {
      await refreshChats();
      navigate(`/dave/${forked.key}`);
    }
  };

  const sendQuery = async (rawText) => {
    const query = String(rawText || input).trim();
    const pendingAttachments = typeof rawText === 'string' ? [] : attachments;
    if (
      (!query && pendingAttachments.length === 0) ||
      status === 'thinking' ||
      status === 'speaking' ||
      pendingAttachments.some((a) => a.uploading)
    ) {
      return;
    }

    if (activeView !== 'chat') {
      setSearchParams({}, { replace: true });
    }
    setMissingChatKey(false);
    setInput('');
    if (typeof rawText !== 'string') setAttachments([]);
    setErrorMsg('');
    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);

    let chatKey = activeKeyRef.current;
    let isBrandNewKey = false;
    if (!chatKey || missingChatKey) {
      chatKey = generateDaveChatKey();
      activeKeyRef.current = chatKey;
      isBrandNewKey = true;
    }

    msgSeqRef.current += 1;
    const seq = msgSeqRef.current;
    const userMessage = {
      id: `u_${seq}`,
      role: 'user',
      content: query,
      ...(pendingAttachments.length > 0 ? { attachments: pendingAttachments } : {}),
    };
    const assistantId = `a_${seq}`;
    const nextHistory = [...messages, userMessage];

    // Check Temporal Storm clear keywords
    const normalizedCmd = query.toLowerCase().replace(/[^\w\s]/g, '').trim();
    const shouldCalm =
      ((stormLevel === 1 || stormLevel === 2) && normalizedCmd.includes('chill dave')) ||
      (stormLevel >= 3 && normalizedCmd.includes('sorry dave'));
    if (shouldCalm) {
      window.dispatchEvent(new CustomEvent('daveStormCommand', { detail: { action: 'calm' } }));
      const settled = [
        ...nextHistory,
        {
          id: assistantId,
          role: 'assistant',
          content: "Alright, alright... storm's passing. Temporal stability restored.",
        },
      ];
      setMessages(settled);
      setStatus('happy');
      moodTimerRef.current = setTimeout(() => setStatus('idle'), 1400);
      await persistPageChat(chatKey, settled);
      if (isBrandNewKey) navigate(`/dave/${chatKey}`, { replace: true });
      return;
    }

    if (daveMode === 'offline' || !apiKey) {
      const localAnswer = searchLocalDocsFallback(query, {
        reason: daveMode === 'offline' ? 'manual' : 'no_key',
      });
      const settled = [
        ...nextHistory,
        { id: assistantId, role: 'assistant', content: localAnswer },
      ];
      setMessages(settled);
      setStatus('happy');
      moodTimerRef.current = setTimeout(() => setStatus('idle'), 1400);
      await persistPageChat(chatKey, settled);
      if (isBrandNewKey) navigate(`/dave/${chatKey}`, { replace: true });
      return;
    }

    setMessages([...nextHistory, { id: assistantId, role: 'assistant', content: '' }]);
    setStatus('thinking');
    await persistPageChat(chatKey, nextHistory);
    if (isBrandNewKey) navigate(`/dave/${chatKey}`, { replace: true });

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const finalReply = await streamDaveReply({
        messages: nextHistory,
        pathname,
        theme: isLightMode ? 'light' : 'dark',
        apiKey,
        thinkingLevel,
        signal: controller.signal,
        onDelta: (partialText) => {
          setStatus('speaking');
          setMessages((prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, content: partialText } : m))
          );
        },
      });

      const resolvedText = finalReply || "Hmm, I didn't get a response back. Try asking again.";
      const settled = [
        ...nextHistory,
        { id: assistantId, role: 'assistant', content: resolvedText },
      ];
      setMessages(settled);
      setStatus('happy');
      moodTimerRef.current = setTimeout(() => setStatus('idle'), 1400);
      await persistPageChat(chatKey, settled);
    } catch (err) {
      if (err?.name === 'AbortError') {
        setMessages((prev) => {
          const filtered = prev.filter((m) => m.id !== assistantId || Boolean(m.content.trim()));
          persistPageChat(chatKey, filtered);
          return filtered;
        });
        setStatus('idle');
        return;
      }

      const msg =
        err?.message === 'MISSING_API_KEY'
          ? 'No Custom API Key found. Set your key in the Custom API Key panel.'
          : err?.message || 'Could not reach Gemini API.';
      const offlineAnswer = searchLocalDocsFallback(query, {
        reason: err?.message === 'MISSING_API_KEY' ? 'no_key' : 'error',
      });
      const settled = [
        ...nextHistory,
        { id: assistantId, role: 'assistant', content: offlineAnswer },
      ];
      setErrorMsg(msg);
      setMessages(settled);
      await persistPageChat(chatKey, settled);
      setStatus('alert');
      moodTimerRef.current = setTimeout(() => setStatus('idle'), 2200);
    } finally {
      abortRef.current = null;
    }
  };

  const handleFormKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendQuery();
    }
  };

  const handleFeedClick = (e) => {
    const anchor = e.target?.closest?.('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href) return;
    if (href.startsWith('/')) {
      e.preventDefault();
      navigate(href);
    } else if (href.startsWith('http://') || href.startsWith('https://')) {
      anchor.setAttribute('target', '_blank');
      anchor.setAttribute('rel', 'noopener noreferrer');
    }
  };

  const isBusy = status === 'thinking' || status === 'speaking';
  const isStorming = stormLevel > 0;
  const dividerBorder = isLightMode ? 'border-zinc-200' : 'border-white/[0.06]';
  const pageBg = isLightMode ? 'bg-white text-zinc-900' : 'bg-[#121212] text-zinc-100';
  const currentKey = routeChatKey || activeChatMeta?.key || null;

  return (
    <div
      style={stormLevel >= 1 && stormLevel < 3 ? { filter: 'url(#dave-temporal-warp)' } : undefined}
      onDragOver={(e) => {
        if (!e.dataTransfer?.types?.includes('Files') || isBusy || isUploading) return;
        e.preventDefault();
        e.stopPropagation();
        if (!isDraggingFiles) setIsDraggingFiles(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsDraggingFiles(false);
        }
      }}
      onDrop={(e) => {
        if (!e.dataTransfer?.files?.length || isBusy || isUploading) {
          setIsDraggingFiles(false);
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingFiles(false);
        handleAttachFiles(Array.from(e.dataTransfer.files));
      }}
      className={`relative h-[calc(100dvh-64px)] min-h-[420px] overflow-hidden flex ${pageBg} ${stormLevel >= 2 ? 'dave-panel-storm' : ''}`}
    >
      <DaveDropOverlay visible={isDraggingFiles} isLightMode={isLightMode} />
      {/* Rust World atmospheric wash & glitch tears across ALL storm levels (1..3) */}
      {stormLevel >= 1 && (
        <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: stormLevel === 1 ? 0.55 : stormLevel === 2 ? 0.8 : 1,
              background:
                'linear-gradient(180deg, rgba(127, 29, 29, 0.28) 0%, rgba(154, 52, 18, 0.16) 48%, rgba(69, 10, 10, 0.32) 100%)',
            }}
          />
          <div className="dave-rust-tear absolute inset-x-0 top-0 h-1.5 bg-[#D97757]/35" />
          {stormLevel >= 2 && (
            <div className="dave-rust-tear absolute inset-x-0 top-1/3 h-0.5 bg-[#2dd4bf]/30" />
          )}
        </div>
      )}
      {/* Desktop Left Chats Sidebar */}
      <aside
        className={`hidden md:flex md:w-72 shrink-0 flex-col border-r ${dividerBorder} ${
          isLightMode ? 'bg-white' : 'bg-[#121212]'
        }`}
      >
        <div className="px-3 pt-3.5 pb-2 space-y-2.5 shrink-0">
          <div className="flex items-center justify-between px-1.5">
            <span className={`text-sm font-bold tracking-tight ${isLightMode ? 'text-zinc-900' : 'text-white'}`}>
              Ask Dave
            </span>
          </div>
          <button
            type="button"
            onClick={handleNewChat}
            className={`w-full inline-flex items-center justify-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
              isLightMode
                ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                : 'bg-[#1c1c1c] text-zinc-100 hover:bg-[#232327]'
            }`}
          >
            <MessageSquarePlus className="w-3.5 h-3.5" />
            <span>New chat</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-2.5 py-2 custom-scrollbar">
          <DaveChatsList
            isLightMode={isLightMode}
            chats={chats}
            activeChatKey={currentKey}
            onSelectChat={handleSelectChat}
            onDeleteChat={handleDeleteChat}
          />
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Header with Upper-Right Three-Dot Menu */}
        <header className={`px-4 md:px-6 py-3.5 border-b flex items-center justify-between gap-3 shrink-0 ${dividerBorder}`}>
          <div className="min-w-0 flex items-center gap-2.5">
            <h1 className={`text-sm md:text-base font-bold tracking-tight truncate ${isLightMode ? 'text-zinc-900' : 'text-white'}`}>
              {activeView === 'profile'
                ? 'Dave Profile'
                : activeView === 'chats'
                  ? 'Saved Chats'
                  : activeChatMeta?.title || 'Ask Dave'}
            </h1>
            {isBusy && (
              <span className="text-xs text-zinc-400 shrink-0">
                {status === 'thinking' ? 'Thinking...' : 'Replying...'}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 relative" ref={moreMenuRef}>
            <button
              type="button"
              onClick={handleNewChat}
              title="New chat"
              aria-label="New chat"
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                isLightMode
                  ? 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              <MessageSquarePlus className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMoreMenuOpen((prev) => !prev)}
              aria-label="More options"
              aria-expanded={moreMenuOpen}
              title="Options"
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                isLightMode
                  ? 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {moreMenuOpen && (
              <div
                role="menu"
                aria-label="Dave page options"
                className={`absolute right-0 top-full mt-1.5 z-40 w-48 rounded-2xl border p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] animate-in fade-in duration-150 ${
                  isLightMode
                    ? 'bg-white text-zinc-900 border-zinc-200 shadow-lg'
                    : 'bg-[#0d0d12] text-zinc-100 border-white/[0.08]'
                }`}
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => switchView('chat')}
                  className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                    isLightMode ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.06]'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span>Open chat view</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    refreshChats();
                    switchView('chats');
                  }}
                  className={`w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                    isLightMode ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <History className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <span>Chats</span>
                  </span>
                  {chats.length > 0 && (
                    <span className="font-mono text-[10px] text-zinc-500">{chats.length}</span>
                  )}
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    refreshChats();
                    switchView('profile');
                  }}
                  className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                    isLightMode ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.06]'
                  }`}
                >
                  <User className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span>View profile</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleOpenCustomKey}
                  className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                    isLightMode ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.06]'
                  }`}
                >
                  <Key className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span>Custom API Key</span>
                </button>

                {currentKey && !missingChatKey && (
                  <>
                    <div className={`my-1 border-t ${dividerBorder}`} />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleDeleteChat(currentKey)}
                      className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                        isLightMode
                          ? 'text-rose-600 hover:bg-rose-50'
                          : 'text-red-400 hover:bg-red-500/10'
                      }`}
                    >
                      <Trash2 className="w-3.5 h-3.5 shrink-0" />
                      <span>Delete chat</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </header>

        {/* Scrollable Content Feed */}
        <div
          onClick={handleFeedClick}
          className="flex-1 overflow-y-auto custom-scrollbar"
        >
          <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 space-y-5">
            {activeView === 'profile' ? (
              <DaveProfileView
                isLightMode={isLightMode}
                chatsCount={chats.length}
                stormLevel={stormLevel}
                onOpenChats={() => {
                  refreshChats();
                  switchView('chats');
                }}
                onBackToChat={() => switchView('chat')}
              />
            ) : activeView === 'chats' ? (
              <DaveChatsList
                isLightMode={isLightMode}
                chats={chats}
                activeChatKey={currentKey}
                onSelectChat={handleSelectChat}
                onNewChat={handleNewChat}
                onDeleteChat={handleDeleteChat}
                onBackToChat={() => switchView('chat')}
              />
            ) : isLoadingChat ? (
              <div className="py-16 flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              </div>
            ) : missingChatKey ? (
              <div className={`py-12 border-t border-b text-center space-y-3 ${dividerBorder}`}>
                <p className={`text-sm font-semibold ${isLightMode ? 'text-zinc-900' : 'text-white'}`}>
                  Chat not found for /dave/{routeChatKey}
                </p>
                <p className={`text-xs ${isLightMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
                  It may have been deleted from local browser storage or was saved in another browser.
                </p>
                <button
                  type="button"
                  onClick={handleNewChat}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    isLightMode
                      ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                      : 'bg-white text-zinc-950 hover:bg-zinc-200'
                  }`}
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  <span>Start a new chat</span>
                </button>
              </div>
            ) : messages.length === 0 ? (
              <div className="flex flex-col pt-6 pb-2">
                <div className="flex flex-col items-center text-center px-2">
                  <button
                    type="button"
                    onClick={triggerTemporalStorm}
                    aria-label="Trigger Temporal Storm Easter Egg"
                    title="Click Dave"
                    className={`bg-transparent border-0 p-0 rounded-2xl cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 transition-transform duration-200 ${
                      stormLevel >= 3
                        ? 'scale-115'
                        : stormLevel === 2
                          ? 'scale-105'
                          : 'active:scale-95'
                    }`}
                  >
                    <DaveMascot
                      size={76}
                      mood={stormLevel >= 2 ? 'alert' : 'idle'}
                      morphed={false}
                      popping={stormLevel > 0}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => switchView('profile')}
                    className={`mt-2.5 inline-flex items-center rounded-full border-0 px-3 py-1 text-xs font-semibold transition-colors cursor-pointer active:scale-95 ${
                      isLightMode
                        ? 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900'
                        : 'bg-[#262626] hover:bg-[#303030] text-zinc-100'
                    }`}
                  >
                    View profile
                  </button>

                  <h2
                    className={`mt-3 text-lg font-bold tracking-tight transition-colors duration-150 ${
                      isStorming
                        ? 'text-[#D97757]'
                        : isLightMode
                          ? 'text-zinc-900'
                          : 'text-white'
                    }`}
                  >
                    {isStorming
                      ? corruptTemporalText(
                          TEMPORAL_STORM_LINES[Math.min(stormLevel, TEMPORAL_STORM_LINES.length) - 1],
                          stormTick,
                          stormLevel
                        )
                      : "Relax, that's just Dave"}
                  </h2>

                  {stormLevel === 1 || stormLevel === 2 ? (
                    <p
                      className={`mt-1.5 max-w-sm text-sm font-bold tracking-tight uppercase ${
                        isLightMode ? 'text-zinc-900' : 'text-white'
                      }`}
                    >
                      {stormLevel === 2
                        ? corruptTemporalText('DO NOT TOUCH DAVE', stormTick, stormLevel)
                        : 'DO NOT TOUCH DAVE'}
                    </p>
                  ) : (
                    <p
                      className={`mt-1.5 max-w-md text-xs leading-relaxed ${
                        isLightMode ? 'text-zinc-600' : 'text-zinc-400'
                      }`}
                    >
                      {stormLevel >= 3
                        ? 'Type "sorry dave" below to stabilize.'
                        : 'Ask about OpenLearn features, study flow, or JEE and NEET doubts.'}
                    </p>
                  )}
                </div>

                <div className="mt-6">
                  <p
                    className={`mb-2 ${
                      stormLevel >= 2
                        ? 'text-xs font-bold tracking-tight uppercase text-[#D97757]'
                        : 'text-xs font-semibold text-zinc-500'
                    }`}
                  >
                    {stormLevel >= 2
                      ? corruptTemporalText('DO NOT TOUCH DAVE AGAIN', stormTick, stormLevel)
                      : 'Try asking'}
                  </p>
                  <div className={`divide-y border-t border-b ${dividerBorder} ${isLightMode ? 'divide-zinc-200' : 'divide-white/[0.06]'}`}>
                    {STARTER_QUERIES.map((q) => {
                      const rowText = stormLevel >= 2 ? 'DO NOT TOUCH DAVE AGAIN' : q;
                      return (
                        <button
                          key={q}
                          type="button"
                          onClick={() => (stormLevel >= 2 ? triggerTemporalStorm() : sendQuery(q))}
                          className={`group w-full flex items-center justify-between gap-3 py-3 px-1 text-left text-[13px] transition-colors cursor-pointer ${
                            stormLevel >= 2
                              ? 'font-bold tracking-tight uppercase text-[#D97757]'
                              : isLightMode
                                ? 'font-medium text-zinc-800 hover:bg-zinc-200/50'
                                : 'font-medium text-zinc-200 hover:bg-white/[0.02]'
                          }`}
                        >
                          <span>
                            {stormLevel >= 1 ? corruptTemporalText(rowText, stormTick, stormLevel) : rowText}
                          </span>
                          {stormLevel < 2 && (
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <DaveMessageItem
                  key={msg.id}
                  msg={msg}
                  index={idx}
                  isLightMode={isLightMode}
                  isBusy={isBusy}
                  onFork={handleForkFromMessage}
                />
              ))
            )}

            {errorMsg && (
              <div className="flex items-start gap-2 py-2.5 border-t border-white/[0.06] text-xs text-red-400">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p>{errorMsg}</p>
                  {!apiKey || errorMsg.toLowerCase().includes('api key') ? (
                    <button
                      type="button"
                      onClick={handleOpenCustomKey}
                      className="text-blue-400 hover:underline underline-offset-4 font-semibold cursor-pointer"
                    >
                      Open Custom API Key
                    </button>
                  ) : (
                    <p className={isLightMode ? 'text-zinc-600' : 'text-zinc-400'}>
                      Try changing thinking level below.
                    </p>
                  )}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Bottom Composer (chat view only) */}
        {activeView === 'chat' && !missingChatKey && !isLoadingChat && (
          <DaveComposer
            inputRef={inputRef}
            value={input}
            onChange={setInput}
            onKeyDown={handleFormKeyDown}
            onSend={() => sendQuery()}
            onStop={handleStop}
            isBusy={isBusy}
            isLightMode={isLightMode}
            stormLevel={stormLevel}
            attachments={attachments}
            onAttachFiles={handleAttachFiles}
            onRemoveAttachment={handleRemoveAttachment}
            isUploading={isUploading}
            onOpenApiKey={!apiKey ? handleOpenCustomKey : undefined}
            thinkingLevel={thinkingLevel}
            onThinkingChange={changeThinkingLevel}
            mode={daveMode}
            onModeChange={changeDaveMode}
            containerClassName="px-4 md:px-6 py-3 border-t shrink-0"
            innerClassName="max-w-3xl mx-auto"
          />
        )}
      </div>

      <CustomApiKeyDrawer
        isOpen={keyDrawerOpen}
        onClose={() => setKeyDrawerOpen(false)}
        isLightMode={isLightMode}
      />
    </div>
  );
}
