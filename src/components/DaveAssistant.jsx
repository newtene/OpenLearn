import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  X,
  RotateCcw,
  AlertCircle,
  ArrowUpRight,
  Eye,
  EyeOff,
  MessageSquare,
  Key,
  MoreVertical,
  User,
  History,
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
  getActiveSidepanelChatKey,
  setActiveSidepanelChatKey,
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

function getSavedBool(key) {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(key) === 'true';
  } catch {
    return false;
  }
}

function shouldSkipGlobalMenu(target) {
  if (!target || !(target instanceof Element)) return true;
  if (
    target.closest(
      'mjx-container, .mathjax-inline-wrapper, .mathjax-display-wrapper, .CtxtMenu_Menu, .CtxtMenu_ContextMenu'
    )
  ) {
    return true;
  }
  if (target.closest('input, textarea, select, [contenteditable="true"]')) {
    return true;
  }
  if (
    target.closest(
      '[data-longpress-functional="true"], [data-no-dave-menu="true"], canvas, .ReactCrop, [role="slider"]'
    )
  ) {
    return true;
  }
  try {
    if (window.getSelection && window.getSelection().toString().trim().length > 0) {
      return true;
    }
  } catch {
    // ignore
  }
  return false;
}

function getClampedMenuPos(clientX, clientY) {
  if (typeof window === 'undefined') return { x: clientX, y: clientY };
  const menuW = 220;
  const menuH = 240;
  const pad = 10;
  const maxX = Math.max(pad, window.innerWidth - menuW - pad);
  const maxY = Math.max(pad, window.innerHeight - menuH - pad);
  return {
    x: Math.min(Math.max(pad, clientX), maxX),
    y: Math.min(Math.max(pad, clientY), maxY),
  };
}

export default function DaveAssistant() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [panelView, setPanelView] = useState('chat'); // 'chat' | 'chats' | 'profile'
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [isPopping, setIsPopping] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isLightMode, setIsLightMode] = useState(isLightThemeActive);
  const [isHidden, setIsHidden] = useState(() => getSavedBool('newtlearn_hide_dave'));
  const [contextMenu, setContextMenu] = useState({ open: false, x: 0, y: 0 });
  const [hiddenToast, setHiddenToast] = useState(false);

  const [apiKey, setApiKey] = useState(getSavedDaveApiKey);
  const [fallbackKeyDrawerOpen, setFallbackKeyDrawerOpen] = useState(false);
  const [activeChatKey, setActiveChatKey] = useState(() => getActiveSidepanelChatKey());
  const [savedChats, setSavedChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'thinking' | 'speaking' | 'happy' | 'alert'
  const [errorMsg, setErrorMsg] = useState('');

  // Permanent Vintage Story Temporal Storm state (0 = calm, 1 = light, 2 = medium, 3 = heavy global + sidepanel)
  const [stormLevel, setStormLevel] = useState(0);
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
  const popTimerRef = useRef(null);
  const moodTimerRef = useRef(null);
  const stormRafRef = useRef(null);
  const turbulenceRef = useRef(null);
  const dispRef = useRef(null);
  const msgSeqRef = useRef(0);
  const activeChatKeyRef = useRef(activeChatKey);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const contextMenuRef = useRef(null);
  const moreMenuRef = useRef(null);
  const hiddenToastTimerRef = useRef(null);
  const longPressTimerRef = useRef(null);
  const touchStartPosRef = useRef(null);
  const lastContextMenuAtRef = useRef(0);
  const suppressNextClickRef = useRef(false);

  useEffect(() => {
    activeChatKeyRef.current = activeChatKey;
    setActiveSidepanelChatKey(activeChatKey);
  }, [activeChatKey]);

  // Hydrate saved chats list & active sidepanel thread from local Dave storage
  const refreshSavedChats = useCallback(async () => {
    const list = await listDaveChats();
    setSavedChats(list);
    return list;
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const list = await listDaveChats();
      if (!mounted) return;
      setSavedChats(list);
      const initialKey = getActiveSidepanelChatKey();
      if (initialKey && mounted) {
        const saved = await getDaveChat(initialKey);
        if (saved && mounted) {
          setMessages(saved.messages);
        } else if (mounted) {
          setActiveChatKey(null);
        }
      }
    })();

    const unsub = subscribeDaveChats(async (detail) => {
      await refreshSavedChats();
      if (
        detail?.key &&
        detail.key === activeChatKeyRef.current &&
        detail.action === 'delete'
      ) {
        setActiveChatKey(null);
        setMessages([]);
      } else if (
        detail?.key &&
        detail.key === activeChatKeyRef.current &&
        detail.source === 'page'
      ) {
        const refreshed = await getDaveChat(detail.key);
        if (refreshed) {
          setMessages(refreshed.messages);
        }
      }
    });

    return () => {
      mounted = false;
      unsub();
    };
  }, [refreshSavedChats]);

  // Sync theme changes across dark/light modes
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

  // Share the exact same `newtlearn_custom_key` with the Custom API Key drawer
  useEffect(() => {
    const syncKey = () => setApiKey(getSavedDaveApiKey());
    const openFallback = () => {
      setFallbackKeyDrawerOpen(true);
    };
    window.addEventListener('apiKeyUpdated', syncKey);
    window.addEventListener('storage', syncKey);
    window.addEventListener('openDaveFallbackApiKeySlide', openFallback);
    return () => {
      window.removeEventListener('apiKeyUpdated', syncKey);
      window.removeEventListener('storage', syncKey);
      window.removeEventListener('openDaveFallbackApiKeySlide', openFallback);
    };
  }, []);

  // Sync Dave visibility settings and opening from Header, Settings, or shortcuts
  useEffect(() => {
    const syncVisibility = () => {
      setIsHidden(getSavedBool('newtlearn_hide_dave'));
    };
    const handleOpenDave = () => {
      if (window.location.pathname === '/dave' || window.location.pathname.startsWith('/dave/')) {
        document.querySelector('[aria-label="Ask Dave a question"]')?.focus();
        return;
      }
      setContextMenu((prev) => ({ ...prev, open: false }));
      if (hiddenToastTimerRef.current) {
        clearTimeout(hiddenToastTimerRef.current);
        hiddenToastTimerRef.current = null;
      }
      setHiddenToast(false);
      setIsHidden(false);
      try {
        localStorage.setItem('newtlearn_hide_dave', 'false');
        window.dispatchEvent(new Event('daveVisibilityUpdated'));
      } catch {
        // ignore
      }
      setIsOpen(true);
    };
    window.addEventListener('daveVisibilityUpdated', syncVisibility);
    window.addEventListener('openDaveAssistant', handleOpenDave);
    window.addEventListener('storage', syncVisibility);
    return () => {
      window.removeEventListener('daveVisibilityUpdated', syncVisibility);
      window.removeEventListener('openDaveAssistant', handleOpenDave);
      window.removeEventListener('storage', syncVisibility);
    };
  }, []);

  // Close panel, three-dot menu, or right-click menu on Escape / outside click
  useEffect(() => {
    if (!isOpen && !contextMenu.open && !moreMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (contextMenu.open) {
          setContextMenu((prev) => ({ ...prev, open: false }));
        } else if (moreMenuOpen) {
          setMoreMenuOpen(false);
        } else {
          setIsOpen(false);
        }
      }
    };
    const onMouseDown = (e) => {
      if (contextMenu.open && contextMenuRef.current && !contextMenuRef.current.contains(e.target)) {
        setContextMenu((prev) => ({ ...prev, open: false }));
      }
      if (moreMenuOpen && moreMenuRef.current && !moreMenuRef.current.contains(e.target)) {
        setMoreMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('touchstart', onMouseDown, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('touchstart', onMouseDown);
    };
  }, [isOpen, contextMenu.open, moreMenuOpen]);

  // Global right-click + mobile long-press accessibility menu (skips MathJax, inputs, selection, functional long-press)
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const openAt = (x, y) => {
      const clamped = getClampedMenuPos(x, y);
      setContextMenu({ open: true, x: clamped.x, y: clamped.y });
    };

    const onContextMenu = (e) => {
      if (e.defaultPrevented) return;
      if (shouldSkipGlobalMenu(e.target)) return;
      e.preventDefault();
      lastContextMenuAtRef.current = Date.now();
      openAt(e.clientX, e.clientY);
    };

    const clearLongPress = () => {
      if (longPressTimerRef.current) {
        clearTimeout(longPressTimerRef.current);
        longPressTimerRef.current = null;
      }
      touchStartPosRef.current = null;
    };

    const onTouchStart = (e) => {
      const target = e.target;
      if (contextMenuRef.current && contextMenuRef.current.contains(target)) {
        return;
      }
      if (e.touches.length !== 1) {
        clearLongPress();
        return;
      }
      if (shouldSkipGlobalMenu(target)) return;
      // Avoid hijacking links or functional buttons unless it's Dave's own trigger
      if (
        target instanceof Element &&
        !target.closest('[data-dave-trigger="true"]') &&
        target.closest('a[href]')
      ) {
        return;
      }

      const touch = e.touches[0];
      touchStartPosRef.current = { x: touch.clientX, y: touch.clientY };
      if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = setTimeout(() => {
        longPressTimerRef.current = null;
        if (Date.now() - lastContextMenuAtRef.current < 650) return;
        if (shouldSkipGlobalMenu(target)) return;
        suppressNextClickRef.current = true;
        setTimeout(() => {
          suppressNextClickRef.current = false;
        }, 400);
        openAt(touch.clientX, touch.clientY);
      }, 520);
    };

    const onTouchMove = (e) => {
      if (!touchStartPosRef.current || e.touches.length !== 1) {
        clearLongPress();
        return;
      }
      const touch = e.touches[0];
      const dx = Math.abs(touch.clientX - touchStartPosRef.current.x);
      const dy = Math.abs(touch.clientY - touchStartPosRef.current.y);
      if (dx > 10 || dy > 10) {
        clearLongPress();
      }
    };

    const onClickCapture = (e) => {
      if (suppressNextClickRef.current) {
        suppressNextClickRef.current = false;
        e.preventDefault();
        e.stopPropagation();
      }
    };

    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('touchend', clearLongPress, { passive: true });
    document.addEventListener('touchcancel', clearLongPress, { passive: true });
    document.addEventListener('click', onClickCapture, true);

    return () => {
      clearLongPress();
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('touchend', clearLongPress);
      document.removeEventListener('touchcancel', clearLongPress);
      document.removeEventListener('click', onClickCapture, true);
    };
  }, []);

  // Focus input when opening sidepanel
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 180);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Keep latest message scrolled into view
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, status]);

  // Clean up timers & active request on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (popTimerRef.current) clearTimeout(popTimerRef.current);
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
      if (stormRafRef.current) cancelAnimationFrame(stormRafRef.current);
      if (hiddenToastTimerRef.current) clearTimeout(hiddenToastTimerRef.current);
    };
  }, []);

  // Continuous SVG warp shader loop (DOM-ref driven for zero React re-renders per frame)
  useEffect(() => {
    if (stormLevel < 1) {
      if (stormRafRef.current) cancelAnimationFrame(stormRafRef.current);
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const maxScale = stormLevel >= 3 ? 16 : stormLevel === 2 ? 8.5 : 3.5;
    let lastFrame = 0;

    const animate = (now) => {
      if (now - lastFrame >= 45) {
        lastFrame = now;
        const wave = 0.55 + 0.45 * Math.sin(now * 0.008);
        const burst = stormLevel >= 2 && Math.sin(now * 0.0023) > 0.65 ? 1.35 : 0.9;
        const scale = (maxScale * wave * burst).toFixed(1);
        const fy = (0.024 + 0.02 * Math.sin(now * 0.005)).toFixed(4);
        const seed = (Math.floor(now / 140) % 16) + 1;

        if (turbulenceRef.current) {
          turbulenceRef.current.setAttribute('baseFrequency', `0.011 ${fy}`);
          turbulenceRef.current.setAttribute('seed', String(seed));
        }
        if (dispRef.current) {
          dispRef.current.setAttribute('scale', scale);
        }
      }
      stormRafRef.current = requestAnimationFrame(animate);
    };

    stormRafRef.current = requestAnimationFrame(animate);
    return () => {
      if (stormRafRef.current) cancelAnimationFrame(stormRafRef.current);
    };
  }, [stormLevel]);

  // Apply Heavy (Level 3) full-app Temporal Storm across every page (`#root`) until "chill dave"
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const rootEl = document.getElementById('root');
    const htmlEl = document.documentElement;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (stormLevel >= 3) {
      htmlEl.classList.add('dave-global-storm');
      if (rootEl && !reducedMotion) {
        rootEl.style.filter = 'url(#dave-temporal-warp)';
      }
    } else {
      htmlEl.classList.remove('dave-global-storm');
      if (rootEl) {
        rootEl.style.filter = '';
      }
    }

    return () => {
      htmlEl.classList.remove('dave-global-storm');
      if (rootEl) {
        rootEl.style.filter = '';
      }
    };
  }, [stormLevel]);

  // Periodic `▯` text corruption tick while storm is active on welcome screen
  useEffect(() => {
    if (stormLevel <= 0 || !isOpen || messages.length > 0) {
      return;
    }
    const id = setInterval(() => {
      setStormTick((t) => (t + 1) % 100);
    }, 180);
    return () => clearInterval(id);
  }, [stormLevel, isOpen, messages.length]);

  const triggerTemporalStorm = useCallback(() => {
    setStormLevel((prev) => Math.min(3, prev + 1));
    setStormTick((t) => t + 1);
  }, []);

  const calmStorm = useCallback(() => {
    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    setStormLevel(0);
    setStormTick(0);
    setStatus('happy');
    moodTimerRef.current = setTimeout(() => setStatus('idle'), 1600);
  }, []);

  // Broadcast live storm state & accept commands from /dave page
  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.__daveStormLevel = stormLevel;
    window.dispatchEvent(new CustomEvent('daveStormUpdated', { detail: { stormLevel } }));
  }, [stormLevel]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onStormCmd = (e) => {
      const action = e?.detail?.action;
      if (action === 'escalate') triggerTemporalStorm();
      else if (action === 'calm') calmStorm();
    };
    window.addEventListener('daveStormCommand', onStormCmd);
    return () => window.removeEventListener('daveStormCommand', onStormCmd);
  }, [triggerTemporalStorm, calmStorm]);

  const triggerPop = useCallback(() => {
    if (popTimerRef.current) clearTimeout(popTimerRef.current);
    setIsPopping(false);
    requestAnimationFrame(() => {
      setIsPopping(true);
      popTimerRef.current = setTimeout(() => setIsPopping(false), 380);
    });
  }, []);

  const handleDotClick = () => {
    setContextMenu((prev) => ({ ...prev, open: false }));
    triggerPop();
    setIsOpen((prev) => !prev);
  };

  const handleDotContextMenu = (e) => {
    e.preventDefault();
    e.stopPropagation();
    lastContextMenuAtRef.current = Date.now();
    const clamped = getClampedMenuPos(e.clientX, e.clientY);
    setContextMenu({ open: true, x: clamped.x, y: clamped.y });
  };

  const handleShowDave = () => {
    setContextMenu((prev) => ({ ...prev, open: false }));
    setHiddenToast(false);
    setIsHidden(false);
    try {
      localStorage.setItem('newtlearn_hide_dave', 'false');
      window.dispatchEvent(new Event('daveVisibilityUpdated'));
    } catch {
      // ignore
    }
  };

  const handleHideDave = () => {
    if (stormLevel > 0) return;
    setContextMenu((prev) => ({ ...prev, open: false }));
    setIsOpen(false);
    setIsHidden(true);
    try {
      localStorage.setItem('newtlearn_hide_dave', 'true');
      window.dispatchEvent(new Event('daveVisibilityUpdated'));
    } catch {
      // ignore
    }
    if (hiddenToastTimerRef.current) clearTimeout(hiddenToastTimerRef.current);
    setHiddenToast(true);
    hiddenToastTimerRef.current = setTimeout(() => setHiddenToast(false), 3200);
  };

  const handleOpenCustomKeyPanel = () => {
    setIsOpen(false);
    setMoreMenuOpen(false);
    setFallbackKeyDrawerOpen(true);
  };

  const handleStop = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setStatus('idle');
  };

  const handleClearChat = () => {
    handleStop();
    setMessages([]);
    setActiveChatKey(null);
    setPanelView('chat');
    setErrorMsg('');
    setStatus('idle');
  };

  const handleOpenDavePage = (overrideKey) => {
    setMoreMenuOpen(false);
    setContextMenu((prev) => ({ ...prev, open: false }));
    setIsOpen(false);
    const targetKey = typeof overrideKey === 'string' && overrideKey ? overrideKey : activeChatKeyRef.current;
    navigate(targetKey ? `/dave/${targetKey}` : '/dave');
  };

  const handleSelectSavedChat = (chat) => {
    if (!chat) return;
    handleStop();
    setActiveChatKey(chat.key);
    setMessages(Array.isArray(chat.messages) ? chat.messages : []);
    setErrorMsg('');
    setStatus('idle');
    setPanelView('chat');
  };

  const handleDeleteSavedChat = async (chatKey) => {
    await deleteDaveChat(chatKey);
    if (activeChatKeyRef.current === chatKey) {
      setActiveChatKey(null);
      setMessages([]);
    }
  };

  const persistConversation = async (chatKey, nextMessages) => {
    if (!chatKey || !Array.isArray(nextMessages) || nextMessages.length === 0) return;
    await saveDaveChat(chatKey, nextMessages, { pathname, source: 'assistant' });
  };

  const handleForkFromMessage = async (upToIndex) => {
    if (isBusy) return;
    const forked = await forkDaveChat(messages, upToIndex, {
      pathname,
      source: 'assistant',
    });
    if (forked?.key) {
      activeChatKeyRef.current = forked.key;
      setActiveChatKey(forked.key);
      setActiveSidepanelChatKey(forked.key);
      setMessages(forked.messages);
      setInput('');
      setAttachments([]);
      setErrorMsg('');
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

    setPanelView('chat');
    setMoreMenuOpen(false);
    setInput('');
    if (typeof rawText !== 'string') setAttachments([]);
    setErrorMsg('');
    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);

    let chatKey = activeChatKeyRef.current;
    if (!chatKey) {
      chatKey = generateDaveChatKey();
      activeChatKeyRef.current = chatKey;
      setActiveChatKey(chatKey);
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

    // Easter egg stop commands: Level 1 & 2 -> "chill dave", Level 3 -> "sorry dave"
    const normalizedCmd = query.toLowerCase().replace(/[^\w\s]/g, '').trim();
    const shouldCalm =
      ((stormLevel === 1 || stormLevel === 2) && normalizedCmd.includes('chill dave')) ||
      (stormLevel >= 3 && normalizedCmd.includes('sorry dave'));
    if (shouldCalm) {
      calmStorm();
      const settled = [
        ...nextHistory,
        {
          id: assistantId,
          role: 'assistant',
          content: "Alright, alright... storm's passing. Temporal stability restored.",
        },
      ];
      setMessages(settled);
      persistConversation(chatKey, settled);
      return;
    }

    // Offline docs search when Offline search mode is selected or no Custom API Key is saved
    if (daveMode === 'offline' || !apiKey) {
      const localAnswer = searchLocalDocsFallback(query, {
        reason: daveMode === 'offline' ? 'manual' : 'no_key',
      });
      const settled = [
        ...nextHistory,
        {
          id: assistantId,
          role: 'assistant',
          content: localAnswer,
        },
      ];
      setMessages(settled);
      setStatus('happy');
      moodTimerRef.current = setTimeout(() => setStatus('idle'), 1400);
      persistConversation(chatKey, settled);
      return;
    }

    setMessages([
      ...nextHistory,
      {
        id: assistantId,
        role: 'assistant',
        content: '',
      },
    ]);
    setStatus('thinking');
    persistConversation(chatKey, nextHistory);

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
        {
          id: assistantId,
          role: 'assistant',
          content: resolvedText,
        },
      ];
      setMessages(settled);
      setStatus('happy');
      moodTimerRef.current = setTimeout(() => setStatus('idle'), 1400);
      persistConversation(chatKey, settled);
    } catch (err) {
      if (err?.name === 'AbortError') {
        setMessages((prev) => {
          const filtered = prev.filter((m) => m.id !== assistantId || Boolean(m.content.trim()));
          persistConversation(chatKey, filtered);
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
        {
          id: assistantId,
          role: 'assistant',
          content: offlineAnswer,
        },
      ];
      setErrorMsg(msg);
      setMessages(settled);
      persistConversation(chatKey, settled);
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

  const handleMessageClick = (e) => {
    const anchor = e.target?.closest?.('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href) return;
    if (href.startsWith('/')) {
      e.preventDefault();
      navigate(href);
      setIsOpen(false);
    } else if (href.startsWith('http://') || href.startsWith('https://')) {
      anchor.setAttribute('target', '_blank');
      anchor.setAttribute('rel', 'noopener noreferrer');
    }
  };

  const buttonPosClass = 'bottom-[70px] right-3 lg:bottom-4 lg:right-4';
  const isBusy = status === 'thinking' || status === 'speaking';
  const isStorming = stormLevel > 0;
  const applyPanelWarp = stormLevel >= 1;
  const isDaveRoute = pathname === '/dave' || pathname.startsWith('/dave/');
  const shouldHideWidget = isHidden;

  const content = (
    <>
      {hiddenToast && (
        <div
          role="status"
          data-no-dave-menu="true"
          className={`no-print fixed bottom-[84px] right-4 lg:bottom-5 lg:right-5 z-[215] flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium shadow-xl ${
            isLightMode
              ? 'bg-white text-zinc-800 border-zinc-200'
              : 'bg-[#1c1c1c] text-zinc-200 border-white/[0.08]'
          }`}
        >
          <span>Dave hidden. Right-click anywhere or check Settings to restore.</span>
          <button
            type="button"
            onClick={handleShowDave}
            className="text-blue-400 hover:underline font-semibold cursor-pointer"
          >
            Undo
          </button>
        </div>
      )}

      {/* Global Right-Click / Mobile Long-Press Accessibility Menu */}
      {contextMenu.open && (() => {
        const menuItemClass = `w-full flex items-center gap-2.5 rounded-[4px] px-2.5 py-2 text-left text-xs font-medium transition-colors ${
          isLightMode
            ? 'text-[#1f1f1f] hover:bg-[#f3f3f3] hover:text-black'
            : 'text-[#e5e5e5] hover:bg-[#262626] hover:text-white'
        }`;
        return (
          <div
            ref={contextMenuRef}
            role="menu"
            aria-label="Dave accessibility menu"
            data-no-dave-menu="true"
            style={{ left: `${contextMenu.x}px`, top: `${contextMenu.y}px` }}
            className={`no-print fixed z-[220] w-52 rounded-[6px] border p-1 animate-in fade-in duration-150 ${
              isLightMode
                ? 'bg-white text-[#1f1f1f] border-[#e2e2e2] shadow-[0_8px_24px_rgba(0,0,0,0.10)]'
                : 'bg-[#1c1c1c] text-[#e5e5e5] border-[#2a2a2a] shadow-[0_12px_32px_rgba(0,0,0,0.65)]'
            }`}
          >
            {isHidden ? (
              <button
                type="button"
                role="menuitem"
                onClick={handleShowDave}
                className={`${menuItemClass} cursor-pointer`}
              >
                <Eye className="w-3.5 h-3.5 shrink-0" />
                <span>Show Dave</span>
              </button>
            ) : !isDaveRoute ? (
              <button
                type="button"
                role="menuitem"
                onClick={handleDotClick}
                className={`${menuItemClass} cursor-pointer`}
              >
                <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                <span>{isOpen ? 'Close Ask Dave' : 'Open Ask Dave'}</span>
              </button>
            ) : null}

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setContextMenu((prev) => ({ ...prev, open: false }));
                handleOpenCustomKeyPanel();
              }}
              className={`${menuItemClass} cursor-pointer`}
            >
              <Key className="w-3.5 h-3.5 shrink-0" />
              <span>Custom API Key</span>
            </button>

            {messages.length > 0 && (
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  if (isHidden) handleShowDave();
                  else setContextMenu((prev) => ({ ...prev, open: false }));
                  handleClearChat();
                  setIsOpen(true);
                }}
                className={`${menuItemClass} cursor-pointer`}
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>New chat</span>
              </button>
            )}

            {!isHidden && (
              <>
                <div className={`my-1 border-t ${isLightMode ? 'border-[#ebebeb]' : 'border-[#2a2a2a]'}`} />
                <button
                  type="button"
                  role="menuitem"
                  disabled={stormLevel > 0}
                  onClick={handleHideDave}
                  className={`${menuItemClass} ${
                    stormLevel > 0 ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer'
                  }`}
                >
                  <EyeOff className="w-3.5 h-3.5 shrink-0" />
                  <span>{stormLevel > 0 ? 'Stabilize storm first' : 'Hide Dave'}</span>
                </button>
              </>
            )}
          </div>
        );
      })()}

      <CustomApiKeyDrawer
        isOpen={fallbackKeyDrawerOpen}
        onClose={() => setFallbackKeyDrawerOpen(false)}
        isLightMode={isLightMode}
        onKeyUpdated={(next) => setApiKey(next)}
      />

      {!shouldHideWidget && (
        <>
      {/* SVG Temporal Storm warp shader filter mounted outside #root */}
      {stormLevel >= 1 && (
        <svg className="pointer-events-none fixed w-0 h-0 overflow-hidden" aria-hidden="true">
          <defs>
            <filter id="dave-temporal-warp" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence
                ref={turbulenceRef}
                type="fractalNoise"
                baseFrequency="0.011 0.032"
                numOctaves="1"
                seed="1"
                result="warpNoise"
              />
              <feDisplacementMap
                ref={dispRef}
                in="SourceGraphic"
                in2="warpNoise"
                scale={stormLevel >= 3 ? '15' : stormLevel === 2 ? '8' : '3.5'}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      {/* Full-viewport Rust World atmosphere on every page at Heavy (Level 3) */}
      {stormLevel >= 3 && (
        <div className="no-print pointer-events-none fixed inset-0 z-[175] overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 80% 80%, rgba(154, 52, 18, 0.24) 0%, rgba(127, 29, 29, 0.22) 55%, rgba(69, 10, 10, 0.36) 100%)',
            }}
          />
          <div className="dave-rust-tear absolute inset-x-0 top-0 h-2 bg-[#D97757]/30" />
          <div className="dave-rust-tear absolute inset-x-0 top-1/2 h-1 bg-[#2dd4bf]/25" />
        </div>
      )}

      {/* Bottom-right floating Emblem Dave trigger (hidden on /dave pages) */}
      {!isDaveRoute && (
      <div className={`no-print fixed z-[185] ${buttonPosClass}`}>
        <button
          type="button"
          data-dave-trigger="true"
          onClick={handleDotClick}
          onContextMenu={handleDotContextMenu}
          onPointerDown={() => setIsPressed(true)}
          onPointerUp={() => setIsPressed(false)}
          onPointerLeave={() => setIsPressed(false)}
          aria-label={isOpen ? 'Close Ask Dave' : 'Need help? Ask Dave'}
          aria-expanded={isOpen}
          title="Need help? Ask Dave"
          className="dave-trigger group relative flex flex-col items-center bg-transparent border-0 p-0 rounded-2xl cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          <DaveMascot
            size={68}
            mood={stormLevel >= 2 ? 'alert' : isBusy ? status : 'idle'}
            morphed={false}
            popping={isPopping}
            pressed={isPressed}
            className={`w-[58px] h-[58px] md:w-[68px] md:h-[68px] ${
              isLightMode
                ? 'drop-shadow-[0_6px_16px_rgba(0,0,0,0.2)]'
                : 'drop-shadow-[0_10px_22px_rgba(0,0,0,0.6)]'
            }`}
          />

          {/* Pure floating text under Dave (no box/pill) */}
          {!isOpen && (
            <span
              className={`-mt-1 text-[10px] md:text-[11px] font-semibold leading-none tracking-tight whitespace-nowrap transition-colors ${
                stormLevel >= 3
                  ? 'text-[#D97757]'
                  : isLightMode
                    ? 'text-zinc-700 group-hover:text-zinc-950 drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]'
                    : 'text-zinc-300 group-hover:text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]'
              }`}
            >
              {stormLevel >= 3 ? 'sorry dave...' : 'Need help?'}
            </span>
          )}
        </button>
      </div>
      )}

      {/* Backdrop Scrim */}
      {isOpen && !isDaveRoute && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="no-print fixed inset-0 z-[205] bg-black/65 transition-opacity duration-200 cursor-pointer"
        />
      )}

      {/* Right-hand Chat Sidepanel */}
      {isOpen && !isDaveRoute && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ask Dave Chat"
          data-no-dave-menu="true"
          style={applyPanelWarp ? { filter: 'url(#dave-temporal-warp)' } : undefined}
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
          className={`no-print fixed top-0 right-0 z-[210] flex h-[100dvh] w-full sm:w-[440px] md:w-[460px] max-w-full flex-col border-l transition-transform duration-200 ease-out animate-in slide-in-from-right ${
            stormLevel >= 2 ? 'dave-panel-storm' : ''
          } ${
            isLightMode
              ? 'bg-white text-zinc-900 border-zinc-200'
              : 'bg-[#121212] text-zinc-100 border-white/[0.08]'
          }`}
        >
          {/* Rust World atmospheric wash & glitch tears inside sidepanel across ALL storm levels (1..3) */}
          <DaveDropOverlay visible={isDraggingFiles} isLightMode={isLightMode} />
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

          {/* Header */}
          <div
            className={`flex items-center justify-between gap-3 px-5 py-3.5 border-b shrink-0 ${
              isLightMode ? 'bg-white border-zinc-200' : 'bg-[#121212] border-white/[0.06]'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <h2
                className={`text-base font-bold tracking-tight truncate ${
                  isLightMode ? 'text-zinc-900' : 'text-white'
                }`}
              >
                {stormLevel >= 3 ? corruptTemporalText('Ask Dave', stormTick, stormLevel) : 'Ask Dave'}
              </h2>
              {isBusy && (
                <span className="text-xs text-zinc-400">
                  {status === 'thinking' ? 'Thinking...' : 'Replying...'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1 shrink-0 relative" ref={moreMenuRef}>
              {messages.length > 0 && panelView === 'chat' && (
                <button
                  type="button"
                  onClick={handleClearChat}
                  title="New chat"
                  aria-label="Clear conversation"
                  className={`p-2 rounded-xl border-0 transition-colors cursor-pointer ${
                    isLightMode
                      ? 'bg-transparent text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'
                      : 'bg-transparent text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setMoreMenuOpen((prev) => !prev)}
                aria-label="More options"
                aria-expanded={moreMenuOpen}
                title="Options"
                className={`p-2 rounded-xl border-0 transition-colors cursor-pointer ${
                  isLightMode
                    ? 'bg-transparent text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'
                    : 'bg-transparent text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                <MoreVertical className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Ask Dave"
                className={`p-2 rounded-xl border-0 transition-colors cursor-pointer ${
                  isLightMode
                    ? 'bg-transparent text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'
                    : 'bg-transparent text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                <X className="w-4 h-4" />
              </button>

              {moreMenuOpen && (
                <div
                  role="menu"
                  aria-label="Ask Dave options"
                  className={`absolute right-0 top-full mt-1.5 z-40 w-48 rounded-2xl border p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] animate-in fade-in duration-150 ${
                    isLightMode
                      ? 'bg-white text-zinc-900 border-zinc-200 shadow-lg'
                      : 'bg-[#0d0d12] text-zinc-100 border-white/[0.08]'
                  }`}
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleOpenDavePage()}
                    className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                      isLightMode ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.06]'
                    }`}
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <span>Open Dave page</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMoreMenuOpen(false);
                      refreshSavedChats();
                      setPanelView('chats');
                    }}
                    className={`w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                      isLightMode ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.06]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <History className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                      <span>Chats</span>
                    </span>
                    {savedChats.length > 0 && (
                      <span className="font-mono text-[10px] text-zinc-500">{savedChats.length}</span>
                    )}
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMoreMenuOpen(false);
                      refreshSavedChats();
                      setPanelView('profile');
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
                    onClick={handleOpenCustomKeyPanel}
                    className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                      isLightMode ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.06]'
                    }`}
                  >
                    <Key className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <span>Custom API Key</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Flat Borderless Canvas Chat Feed / Chats / Profile */}
          <div
            onClick={handleMessageClick}
            className="flex-1 overflow-y-auto px-5 py-5 space-y-5 custom-scrollbar"
          >
            {panelView === 'chats' ? (
              <DaveChatsList
                isLightMode={isLightMode}
                chats={savedChats}
                activeChatKey={activeChatKey}
                onSelectChat={handleSelectSavedChat}
                onOpenChatPage={(k) => handleOpenDavePage(k)}
                onNewChat={handleClearChat}
                onDeleteChat={handleDeleteSavedChat}
                onBackToChat={() => setPanelView('chat')}
              />
            ) : panelView === 'profile' ? (
              <DaveProfileView
                isLightMode={isLightMode}
                edgeToEdge={true}
                chatsCount={savedChats.length}
                stormLevel={stormLevel}
                onOpenChats={() => {
                  refreshSavedChats();
                  setPanelView('chats');
                }}
                onOpenDavePage={() => handleOpenDavePage()}
                onBackToChat={() => setPanelView('chat')}
              />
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
                        ? 'scale-110'
                        : stormLevel === 2
                          ? 'scale-105'
                          : 'active:scale-95'
                    }`}
                  >
                    <DaveMascot
                      size={68}
                      mood={stormLevel >= 2 ? 'alert' : 'idle'}
                      morphed={false}
                      popping={stormLevel > 0}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setPanelView('profile')}
                    className={`mt-2.5 inline-flex items-center rounded-full border-0 px-3 py-1 text-xs font-semibold transition-colors cursor-pointer active:scale-95 ${
                      isLightMode
                        ? 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900'
                        : 'bg-[#262626] hover:bg-[#303030] text-zinc-100'
                    }`}
                  >
                    View profile
                  </button>

                  <h3
                    className={`mt-3 text-base font-bold tracking-tight transition-colors duration-150 ${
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
                  </h3>
                  {stormLevel === 1 || stormLevel === 2 ? (
                    <p
                      className={`mt-1.5 max-w-xs text-sm font-bold tracking-tight uppercase ${
                        isLightMode ? 'text-zinc-900' : 'text-white'
                      }`}
                    >
                      {stormLevel === 2
                        ? corruptTemporalText('DO NOT TOUCH DAVE', stormTick, stormLevel)
                        : 'DO NOT TOUCH DAVE'}
                    </p>
                  ) : (
                    <p
                      className={`mt-1.5 max-w-xs text-xs leading-relaxed ${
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
                  <div
                    className={`divide-y border-t border-b ${
                      isLightMode
                        ? 'divide-zinc-200 border-zinc-200'
                        : 'divide-white/[0.06] border-white/[0.06]'
                    }`}
                  >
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
                  compact={true}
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
                      onClick={handleOpenCustomKeyPanel}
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

          {/* Footer Input (chat view only) */}
          {panelView === 'chat' && (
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
              onOpenApiKey={!apiKey ? handleOpenCustomKeyPanel : undefined}
              thinkingLevel={thinkingLevel}
              onThinkingChange={changeThinkingLevel}
              mode={daveMode}
              onModeChange={changeDaveMode}
            />
          )}
        </div>
      )}
        </>
      )}
    </>
  );

  if (typeof document === 'undefined') return content;
  return createPortal(content, document.body);
}
