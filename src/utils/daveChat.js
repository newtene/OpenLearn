import daveContextRaw from '../../dave-context.txt?raw';
import { DAVE_OFFLINE_GUIDES } from '@/utils/daveOfflineGuides';
import { getOpenLearnBaseUrl } from '@/features/content/manifest.js';

export const DAVE_CUSTOM_KEY_STORAGE = 'newtlearn_custom_key';
export const DAVE_THINKING_STORAGE = 'newtlearn_dave_thinking';
export const DAVE_THINKING_UPDATED_EVENT = 'daveThinkingUpdated';
export const DAVE_MODE_STORAGE = 'newtlearn_dave_mode';
export const DAVE_MODE_UPDATED_EVENT = 'daveModeUpdated';

export const DAVE_PRIMARY_MODEL = 'gemini-3.5-flash-lite';
export const DAVE_FALLBACK_MODEL = 'gemini-3.1-flash-lite';
export const DAVE_DEFAULT_MODEL = DAVE_PRIMARY_MODEL;

export const DAVE_THINKING_OPTIONS = ['low', 'medium', 'high'];
export const DAVE_THINKING_LABELS = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};
export const DAVE_DEFAULT_THINKING = 'medium';

export const DAVE_MODE_OPTIONS = ['chat', 'offline'];
export const DAVE_MODE_LABELS = {
  chat: 'Chat mode',
  offline: 'Offline search',
};
export const DAVE_DEFAULT_MODE = 'chat';

export function getSavedDaveMode() {
  if (typeof window === 'undefined') return DAVE_DEFAULT_MODE;
  try {
    const raw = (localStorage.getItem(DAVE_MODE_STORAGE) || '').trim().toLowerCase();
    return DAVE_MODE_OPTIONS.includes(raw) ? raw : DAVE_DEFAULT_MODE;
  } catch {
    return DAVE_DEFAULT_MODE;
  }
}

export function saveDaveMode(mode) {
  const validMode = DAVE_MODE_OPTIONS.includes(mode) ? mode : DAVE_DEFAULT_MODE;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(DAVE_MODE_STORAGE, validMode);
      window.dispatchEvent(
        new CustomEvent(DAVE_MODE_UPDATED_EVENT, {
          detail: { mode: validMode },
        })
      );
    } catch {
      // ignore storage errors
    }
  }
  return validMode;
}

export function getSavedDaveThinking() {
  if (typeof window === 'undefined') return DAVE_DEFAULT_THINKING;
  try {
    const raw = (localStorage.getItem(DAVE_THINKING_STORAGE) || '').trim().toLowerCase();
    return DAVE_THINKING_OPTIONS.includes(raw) ? raw : DAVE_DEFAULT_THINKING;
  } catch {
    return DAVE_DEFAULT_THINKING;
  }
}

export function saveDaveThinkingLevel(thinkingLevel) {
  const validThinking = DAVE_THINKING_OPTIONS.includes(thinkingLevel)
    ? thinkingLevel
    : DAVE_DEFAULT_THINKING;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(DAVE_THINKING_STORAGE, validThinking);
      window.dispatchEvent(
        new CustomEvent(DAVE_THINKING_UPDATED_EVENT, {
          detail: { thinkingLevel: validThinking },
        })
      );
    } catch {
      // ignore storage errors
    }
  }
  return validThinking;
}

export function getSavedDaveApiKey() {
  if (typeof window === 'undefined') return '';
  try {
    return (localStorage.getItem(DAVE_CUSTOM_KEY_STORAGE) || '').trim();
  } catch {
    return '';
  }
}

export function buildDaveSystemPrompt({ pathname = '/', theme = 'dark' } = {}) {
  return `${daveContextRaw.trim()}

================================================================================
RUNTIME MODE & CURRENT CONTEXT (FRONTEND QUERIES-ONLY V1)
================================================================================
- Current Mode: **Queries-Only Q&A Mode** (UI automation/tool-calling workflows are not enabled yet).
- IMPORTANT HONESTY RULE: You CANNOT directly change themes, navigate routes, toggle settings, filter questions, or modify user data right now. Never claim that you switched modes, opened a page, or changed a setting — instead, tell the user clearly which page, tab, button, or setting to click.
- Current User Page Route: \`${pathname || '/'}\`
- Current UI Theme: \`${theme === 'light' ? 'light' : 'dark'}\`
- Formatting: Keep replies concise, chill, and scannable. Use markdown links like \`[Library](/library)\`, \`[Review](/review)\`, \`[Settings](/settings)\`, or \`[Progress](/progress)\` for NewtLearn pages when helpful, and use \`$...$\` / \`$$...$$\` for math or chemical formulas. Never use middle-dot (\`·\`) separators in headings or labels.`;
}

/**
 * Uploads a file to the Gemini Files API using the user's BYOK key and returns its file_uri metadata.
 */
export async function uploadDaveFile(file, apiKey) {
  const effectiveKey = (apiKey || getSavedDaveApiKey()).trim();
  if (!effectiveKey) {
    throw new Error('MISSING_API_KEY');
  }
  const mimeType = file.type || 'application/octet-stream';
  const url = `https://generativelanguage.googleapis.com/upload/v1beta/files?uploadType=media&key=${encodeURIComponent(
    effectiveKey
  )}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': mimeType,
      'X-Goog-Upload-File-Name': encodeURIComponent(file.name || 'attachment'),
    },
    body: file,
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`FILE_UPLOAD_FAILED:${res.status}:${errText.slice(0, 200)}`);
  }
  const data = await res.json();
  const uploaded = data?.file || data;
  if (!uploaded?.uri) {
    throw new Error('FILE_UPLOAD_NO_URI');
  }
  return {
    uri: uploaded.uri,
    name: file.name || uploaded.displayName || 'attachment',
    mimeType: uploaded.mimeType || mimeType,
    size: file.size || Number(uploaded.sizeBytes || 0),
    file,
  };
}

async function streamWithDaveModel({
  targetModel,
  effectiveKey,
  systemText,
  contents,
  thinkingLevel,
  signal,
  onDelta,
}) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    targetModel
  )}:streamGenerateContent?alt=sse&key=${encodeURIComponent(effectiveKey)}`;

  const payload = {
    system_instruction: {
      parts: [{ text: systemText }],
    },
    contents,
    generationConfig: {
      thinkingConfig: {
        thinkingLevel,
      },
    },
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    let parsedMsg = errText;
    try {
      const parsed = JSON.parse(errText);
      parsedMsg = parsed?.error?.message || errText;
    } catch {
      // keep raw text
    }
    const err = new Error(
      res.status === 400 || res.status === 401 || res.status === 403
        ? parsedMsg || 'Invalid or unauthorized Gemini API key.'
        : res.status === 429
          ? 'Gemini API rate limit hit. Give it a few seconds and try again.'
          : parsedMsg || `Gemini API error (${res.status}).`
    );
    err.status = res.status;
    throw err;
  }

  if (!res.body) {
    throw new Error('Streaming response body unavailable.');
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';
  let fullText = '';

  const processEventBlock = (block) => {
    const lines = block.split(/\r?\n/);
    for (const line of lines) {
      if (!line.startsWith('data:')) continue;
      const jsonStr = line.slice(5).trim();
      if (!jsonStr || jsonStr === '[DONE]') continue;
      try {
        const chunk = JSON.parse(jsonStr);
        const parts = chunk?.candidates?.[0]?.content?.parts || [];
        for (const part of parts) {
          if (part?.thought) continue;
          if (typeof part?.text === 'string' && part.text.length > 0) {
            fullText += part.text;
            onDelta?.(fullText);
          }
        }
      } catch {
        // Ignore partial/malformed SSE chunk
      }
    }
  };

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const blocks = buffer.split(/\r?\n\r?\n/);
      buffer = blocks.pop() || '';
      for (const block of blocks) {
        processEventBlock(block);
      }
    }

    if (buffer.trim()) {
      processEventBlock(buffer);
    }
  } catch (err) {
    if (fullText.length > 0) err.hasStreamed = true;
    throw err;
  }

  return fullText.trim();
}

/**
 * Streams a multi-turn Gemini response directly from the browser using the user's BYOK key.
 * Uses Gemini 3.5 Flash Lite first and falls back to Gemini 3.1 Flash Lite on failure.
 */
export async function streamDaveReply({
  messages,
  pathname,
  theme,
  apiKey,
  thinkingLevel = DAVE_DEFAULT_THINKING,
  signal,
  onDelta,
}) {
  const effectiveKey = (apiKey || getSavedDaveApiKey()).trim();
  if (!effectiveKey) {
    throw new Error('MISSING_API_KEY');
  }

  const contents = messages
    .filter(
      (m) =>
        m &&
        (m.role === 'user' || m.role === 'assistant') &&
        (String(m.content || '').trim() || (Array.isArray(m.attachments) && m.attachments.length > 0))
    )
    .slice(-16)
    .map((m) => {
      const parts = [];
      if (Array.isArray(m.attachments)) {
        for (const att of m.attachments) {
          if (att?.uri) {
            parts.push({
              file_data: {
                file_uri: att.uri,
                mime_type: att.mimeType || 'application/octet-stream',
              },
            });
          }
        }
      }
      const text = String(m.content || '').trim();
      if (text) {
        parts.push({ text });
      }
      return {
        role: m.role === 'assistant' ? 'model' : 'user',
        parts,
      };
    });

  const effectiveThinking = DAVE_THINKING_OPTIONS.includes(thinkingLevel)
    ? thinkingLevel
    : DAVE_DEFAULT_THINKING;
  const systemText = buildDaveSystemPrompt({ pathname, theme });

  try {
    return await streamWithDaveModel({
      targetModel: DAVE_PRIMARY_MODEL,
      effectiveKey,
      systemText,
      contents,
      thinkingLevel: effectiveThinking,
      signal,
      onDelta,
    });
  } catch (err) {
    if (
      err?.name === 'AbortError' ||
      signal?.aborted ||
      err?.hasStreamed ||
      err?.status === 401 ||
      err?.status === 403
    ) {
      throw err;
    }
    return streamWithDaveModel({
      targetModel: DAVE_FALLBACK_MODEL,
      effectiveKey,
      systemText,
      contents,
      thinkingLevel: effectiveThinking,
      signal,
      onDelta,
    });
  }
}

function readCachedLessonManifest() {
  if (typeof window === 'undefined') return [];
  try {
    const base = getOpenLearnBaseUrl();
    const key = `newtlearn_manifest_cache_v2::${base}`;
    const parsed = JSON.parse(window.sessionStorage.getItem(key) || 'null');
    if (parsed && Array.isArray(parsed.data)) return parsed.data;
  } catch {
    // ignore missing or corrupt manifest cache
  }
  return [];
}

function makeLessonEntries() {
  return readCachedLessonManifest()
    .filter((lesson) => lesson && typeof lesson === 'object' && lesson.id)
    .map((lesson) => {
      const subject = lesson.subject || 'Study';
      const chapter = lesson.chapter || '';
      const title = lesson.title || lesson.id;
      const summary = lesson.summary || '';
      return {
        route: `/learn/${lesson.id}`,
        title,
        summary: summary || `${subject} lesson in ${chapter || 'the library'}.`,
        headingText: `${subject} ${chapter} ${lesson.exam || 'JEE'}`,
        snippets: [summary, `${subject} in ${chapter}`].filter(Boolean),
        fullText: `${title} ${subject} ${chapter} ${lesson.exam || 'JEE'} ${summary}`.toLowerCase(),
      };
    });
}

function makeGuideEntries() {
  return DAVE_OFFLINE_GUIDES.map((guide) => ({
    route: guide.route,
    title: guide.title,
    summary: guide.summary,
    headingText: guide.keywords,
    snippets: guide.snippets,
    fullText: `${guide.title} ${guide.keywords} ${guide.summary} ${guide.snippets.join(' ')}`.toLowerCase(),
  }));
}

function formatSearchSnippet(text, tokens, maxLength = 140, clean = '') {
  const raw = String(text || '').replace(/\s+/g, ' ').trim();
  if (!raw) return '';
  if (raw.length <= maxLength) return raw;
  const lower = raw.toLowerCase();
  let matchIndex = clean ? lower.indexOf(clean) : -1;
  if (matchIndex < 0) {
    for (const token of tokens) {
      const idx = lower.indexOf(token);
      if (idx >= 0 && (matchIndex < 0 || idx < matchIndex)) matchIndex = idx;
    }
  }
  if (matchIndex < 0) return `${raw.slice(0, maxLength - 1).trim()}…`;
  const start = Math.max(0, matchIndex - Math.floor(maxLength / 3));
  const slice = raw.slice(start, start + maxLength).trim();
  return `${start > 0 ? '…' : ''}${slice}${start + maxLength < raw.length ? '…' : ''}`;
}

/**
 * Zero-cost local search over built-in NewtLearn help guides plus the cached
 * lesson manifest when offline search mode is active, no API key is saved, or Gemini fails.
 */
export function searchLocalDocsFallback(query, { reason = 'no_key' } = {}) {
  const clean = String(query || '').toLowerCase().trim();
  if (!clean) {
    if (reason === 'error') {
      return 'Connection with Dave failed, hence showing offline search results.\n\nNo text query was provided to search offline NewtLearn help. Browse lessons in [Library](/library) or open [Settings](/settings).';
    }
    if (reason === 'manual') {
      return 'Offline search mode searches local NewtLearn help and lesson titles by text. Enter keywords or switch to **Chat mode**.';
    }
    return null;
  }

  const stopWords = new Set([
    'how',
    'what',
    'why',
    'where',
    'when',
    'does',
    'the',
    'and',
    'for',
    'with',
    'can',
    'use',
    'is',
    'are',
    'my',
    'on',
    'in',
    'to',
    'a',
    'an',
    'of',
    'it',
    'this',
    'that',
    'dave',
    'newtlearn',
    'do',
    'i',
  ]);
  const tokens = clean
    .replace(/[^a-z0-9./:\s_-]/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^[.:/-]+|[.:/-]+$/g, ''))
    .filter((t) => t.length >= 2 && !stopWords.has(t));

  if (tokens.length === 0) {
    if (reason === 'error') {
      return [
        'Connection with Dave failed, hence showing offline search results.',
        '',
        'You can browse lessons in [Library](/library) or check [Settings](/settings).',
      ].join('\n');
    }
    if (reason === 'manual') {
      return [
        'Running in offline search mode.',
        '',
        'Ask a NewtLearn question with specific keywords, or browse lessons in [Library](/library).',
      ].join('\n');
    }
    return [
      "I'm running in local offline search mode right now because no Gemini API key is saved in your browser.",
      '',
      'You can browse lessons in [Library](/library), open [Settings](/settings), or click **Add Gemini API key** above the message box to unlock full AI chat with Dave.',
    ].join('\n');
  }

  const entries = [...makeGuideEntries(), ...makeLessonEntries()];

  const scored = entries
    .map((entry) => {
      const titleLower = entry.title.toLowerCase();
      const summaryLower = entry.summary.toLowerCase();
      const headingLower = entry.headingText.toLowerCase();
      const fullLower = entry.fullText;

      let score = 0;
      if (clean.length >= 2) {
        if (titleLower.includes(clean)) score += 12;
        if (summaryLower.includes(clean)) score += 8;
        if (headingLower.includes(clean)) score += 6;
        if (fullLower.includes(clean)) score += 6;
      }

      let matchedTokenCount = 0;
      for (const token of tokens) {
        let hit = false;
        if (titleLower.includes(token)) {
          score += 5;
          hit = true;
        }
        if (summaryLower.includes(token)) {
          score += 3;
          hit = true;
        }
        if (headingLower.includes(token)) {
          score += 3;
          hit = true;
        }
        if (fullLower.includes(token)) {
          score += 1;
          hit = true;
        }
        if (hit) matchedTokenCount += 1;
      }

      if (tokens.length > 1 && matchedTokenCount === tokens.length) {
        score += 6;
      }

      let excerpt = entry.summary;
      const bodyMatch =
        entry.snippets.find((s) => clean.length >= 2 && s.toLowerCase().includes(clean)) ||
        entry.snippets.find((s) => tokens.every((tok) => s.toLowerCase().includes(tok))) ||
        entry.snippets.find((s) => tokens.some((tok) => s.toLowerCase().includes(tok)));

      if (bodyMatch && !titleLower.includes(clean) && !summaryLower.includes(clean)) {
        excerpt = formatSearchSnippet(bodyMatch, tokens, 140, clean);
      }

      return { ...entry, excerpt, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (scored.length === 0) {
    if (reason === 'error') {
      return [
        'Connection with Dave failed, hence showing offline search results.',
        '',
        "I couldn't find an exact match in NewtLearn help or lesson titles for that. Check [Library](/library) or [Settings](/settings).",
      ].join('\n');
    }
    if (reason === 'manual') {
      return [
        "I couldn't find an exact match in NewtLearn help or lesson titles for that.",
        '',
        'Try different keywords, check [Library](/library), or switch back to **Chat mode**.',
      ].join('\n');
    }
    return [
      "No Gemini API key is saved yet, and I couldn't find an exact match in NewtLearn help or lesson titles for that.",
      '',
      'Click **Add Gemini API key** above the message box (free from Google AI Studio) to ask Dave anything directly, or check [Library](/library) and [Settings](/settings).',
    ].join('\n');
  }

  const heading =
    reason === 'error'
      ? 'Connection with Dave failed, hence showing offline search results:'
      : reason === 'manual'
        ? 'Offline search results:'
        : 'No Gemini API key is saved yet, so here are the closest local matches:';

  const lines = [
    heading,
    '',
    ...scored.map((item) => `- **[${item.title}](${item.route})**: ${item.excerpt}`),
    ...(reason === 'no_key'
      ? ['', 'Click **Add Gemini API key** above the message box to chat with Dave directly.']
      : []),
  ];

  return lines.join('\n');
}
