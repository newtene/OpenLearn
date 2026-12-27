import {
  daveKvGet,
  daveKvSet,
  daveKvDelete,
  daveKvGetAll,
} from '@/lib/daveKv.js';

export const DAVE_CHAT_UPDATED_EVENT = 'daveChatsUpdated';
const ACTIVE_SIDEPANEL_KEY_STORAGE = 'newtlearn_dave_active_chat_key';
const RESERVED_CHAT_KEYS = new Set(['profile', 'chats', 'new']);
const KEY_ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';

/**
 * Generates a short random URL-safe key for storing a Dave chat in the local key-value store.
 */
export function generateDaveChatKey(length = 10) {
  let candidate = '';
  for (let attempt = 0; attempt < 4; attempt += 1) {
    let out = '';
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const bytes = new Uint8Array(length);
      crypto.getRandomValues(bytes);
      for (let i = 0; i < length; i += 1) {
        out += KEY_ALPHABET[bytes[i] % KEY_ALPHABET.length];
      }
    } else {
      for (let i = 0; i < length; i += 1) {
        out += KEY_ALPHABET[Math.floor(Math.random() * KEY_ALPHABET.length)];
      }
    }
    if (!RESERVED_CHAT_KEYS.has(out)) {
      candidate = out;
      break;
    }
  }
  return candidate || `d${Date.now().toString(36)}`;
}

export function deriveDaveChatTitle(messages = []) {
  const firstUser = (messages || []).find((m) => m?.role === 'user' && m?.content?.trim());
  if (!firstUser) return 'New Ask Dave chat';
  const collapsed = firstUser.content.trim().replace(/\s+/g, ' ');
  return collapsed.length > 58 ? `${collapsed.slice(0, 55)}...` : collapsed;
}

function normalizeMessages(messages = []) {
  return (Array.isArray(messages) ? messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant'))
    .map((m, idx) => {
      const base = {
        id: m.id || `msg-${idx + 1}`,
        role: m.role,
        content: typeof m.content === 'string' ? m.content : '',
      };
      if (Array.isArray(m.attachments) && m.attachments.length > 0) {
        base.attachments = m.attachments
          .filter((a) => a && (a.uri || a.name))
          .map((a) => ({
            uri: a.uri || '',
            name: a.name || 'attachment',
            mimeType: a.mimeType || 'application/octet-stream',
            size: Number(a.size || 0),
          }));
      }
      return base;
    });
}

export function notifyDaveChatsUpdated(detail = {}) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(DAVE_CHAT_UPDATED_EVENT, { detail }));
}

export function subscribeDaveChats(listener) {
  if (typeof window === 'undefined') return () => {};
  const handler = (e) => listener(e?.detail || {});
  window.addEventListener(DAVE_CHAT_UPDATED_EVENT, handler);
  return () => window.removeEventListener(DAVE_CHAT_UPDATED_EVENT, handler);
}

/**
 * Saves or updates a chat thread inside the local key-value store under its random key.
 */
export async function saveDaveChat(chatKey, messages, meta = {}) {
  const cleanKey = String(chatKey || '').trim();
  const cleanMessages = normalizeMessages(messages);
  if (!cleanKey || RESERVED_CHAT_KEYS.has(cleanKey) || cleanMessages.length === 0) {
    return null;
  }

  const existing = await daveKvGet(cleanKey);
  const now = new Date().toISOString();
  const record = {
    type: 'dave_chat',
    id: cleanKey,
    key: cleanKey,
    title: meta.title || existing?.title || deriveDaveChatTitle(cleanMessages),
    messages: cleanMessages,
    pathname: meta.pathname || existing?.pathname || '/',
    pinned: Boolean(meta.pinned ?? existing?.pinned),
    createdAt: existing?.createdAt || meta.createdAt || now,
    updatedAt: now,
  };

  await daveKvSet(cleanKey, record);
  notifyDaveChatsUpdated({ key: cleanKey, action: 'save', source: meta.source || 'app' });
  return record;
}

/**
 * Fetches a single chat thread from the local key-value store by its key.
 */
export async function getDaveChat(chatKey) {
  const cleanKey = String(chatKey || '').trim();
  if (!cleanKey || RESERVED_CHAT_KEYS.has(cleanKey)) return null;
  const val = await daveKvGet(cleanKey);
  if (!val || typeof val !== 'object' || !Array.isArray(val.messages)) return null;
  if (val.type && val.type !== 'dave_chat') return null;
  return {
    ...val,
    id: val.id || cleanKey,
    key: val.key || cleanKey,
    title: val.title || deriveDaveChatTitle(val.messages),
    pinned: Boolean(val.pinned),
    messages: normalizeMessages(val.messages),
  };
}

/**
 * Lists all saved Dave chats stored in the local key-value store, newest first.
 */
export async function listDaveChats() {
  const map = await daveKvGetAll();
  const chats = [];
  for (const [k, val] of Object.entries(map || {})) {
    if (
      val &&
      typeof val === 'object' &&
      val.type === 'dave_chat' &&
      Array.isArray(val.messages)
    ) {
      const cleanMessages = normalizeMessages(val.messages);
      if (cleanMessages.length === 0) continue;
      chats.push({
        ...val,
        id: val.id || k,
        key: val.key || k,
        title: val.title || deriveDaveChatTitle(cleanMessages),
        pinned: Boolean(val.pinned),
        messages: cleanMessages,
      });
    }
  }
  chats.sort((a, b) => {
    const pinDiff = Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
    if (pinDiff !== 0) return pinDiff;
    return String(b.updatedAt || b.createdAt || '').localeCompare(String(a.updatedAt || a.createdAt || ''));
  });
  return chats;
}

export async function forkDaveChat(messages, upToIndex, meta = {}) {
  const sliced = (Array.isArray(messages) ? messages : []).slice(0, upToIndex + 1);
  const cleanMessages = normalizeMessages(sliced);
  if (cleanMessages.length === 0) return null;
  const newKey = generateDaveChatKey();
  const baseTitle = meta.baseTitle || deriveDaveChatTitle(cleanMessages);
  const title = baseTitle.endsWith(' (Fork)') ? baseTitle : `${baseTitle} (Fork)`;
  return saveDaveChat(newKey, cleanMessages, { ...meta, title });
}

export async function togglePinDaveChat(chatKey) {
  const cleanKey = String(chatKey || '').trim();
  if (!cleanKey || RESERVED_CHAT_KEYS.has(cleanKey)) return null;
  const existing = await daveKvGet(cleanKey);
  if (!existing || typeof existing !== 'object') return null;
  const updated = {
    ...existing,
    pinned: !existing.pinned,
  };
  await daveKvSet(cleanKey, updated);
  notifyDaveChatsUpdated({ key: cleanKey, action: 'pin' });
  return updated;
}

export async function renameDaveChat(chatKey, newTitle) {
  const cleanKey = String(chatKey || '').trim();
  const cleanTitle = String(newTitle || '').trim();
  if (!cleanKey || !cleanTitle || RESERVED_CHAT_KEYS.has(cleanKey)) return null;
  const existing = await daveKvGet(cleanKey);
  if (!existing || typeof existing !== 'object') return null;
  const updated = {
    ...existing,
    title: cleanTitle,
    updatedAt: new Date().toISOString(),
  };
  await daveKvSet(cleanKey, updated);
  notifyDaveChatsUpdated({ key: cleanKey, action: 'rename' });
  return updated;
}

export async function deleteDaveChat(chatKey) {
  const cleanKey = String(chatKey || '').trim();
  if (!cleanKey) return false;
  const ok = await daveKvDelete(cleanKey);
  if (getActiveSidepanelChatKey() === cleanKey) {
    setActiveSidepanelChatKey(null);
  }
  notifyDaveChatsUpdated({ key: cleanKey, action: 'delete' });
  return ok;
}

export function getActiveSidepanelChatKey() {
  if (typeof window === 'undefined') return null;
  try {
    return sessionStorage.getItem(ACTIVE_SIDEPANEL_KEY_STORAGE) || null;
  } catch {
    return null;
  }
}

export function setActiveSidepanelChatKey(chatKey) {
  if (typeof window === 'undefined') return;
  try {
    if (chatKey) {
      sessionStorage.setItem(ACTIVE_SIDEPANEL_KEY_STORAGE, String(chatKey));
    } else {
      sessionStorage.removeItem(ACTIVE_SIDEPANEL_KEY_STORAGE);
    }
  } catch {
    // ignore
  }
}

export function formatDaveChatTime(isoString) {
  if (!isoString) return 'Just now';
  try {
    const date = new Date(isoString);
    const diffMs = Date.now() - date.getTime();
    if (Number.isNaN(diffMs)) return '';
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  } catch {
    return '';
  }
}
