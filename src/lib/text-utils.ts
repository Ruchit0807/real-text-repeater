export interface TextStats {
  words: number;
  chars: number;
  charsNoSpaces: number;
  graphemes: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  utf8Bytes: number;
  readSeconds: number;
  speakSeconds: number;
  tokensEst: number;
  pagesSingle: number;
  pagesDouble: number;
}

export interface PlatformLimit {
  id: string;
  label: string;
  maxChars: number;
}

export const PLATFORM_LIMITS: PlatformLimit[] = [
  { id: 'seo-title', label: 'SEO Title', maxChars: 60 },
  { id: 'ig-bio', label: 'IG Bio', maxChars: 150 },
  { id: 'sms', label: 'SMS', maxChars: 160 },
  { id: 'x', label: 'Twitter / X Post', maxChars: 280 },
  { id: 'discord', label: 'Discord', maxChars: 2000 },
  { id: 'ig-caption', label: 'IG Caption', maxChars: 2200 },
  { id: 'linkedin', label: 'LinkedIn', maxChars: 3000 },
  { id: 'whatsapp', label: 'WhatsApp', maxChars: 65536 },
];

const numberFormatter = new Intl.NumberFormat('en-US');

export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

const segmenter =
  typeof Intl !== 'undefined' && 'Segmenter' in Intl
    ? new Intl.Segmenter('en', { granularity: 'grapheme' })
    : null;

export function splitGraphemes(text: string): string[] {
  if (!text) return [];
  if (segmenter) {
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

export function countGraphemes(text: string): number {
  if (!text) return 0;
  if (segmenter) {
    let count = 0;
    for (const _ of segmenter.segment(text)) count++;
    return count;
  }
  return Array.from(text).length;
}

const textEncoder = new TextEncoder();

export function analyzeText(text: string): TextStats {
  if (!text) {
    return {
      words: 0,
      chars: 0,
      charsNoSpaces: 0,
      graphemes: 0,
      sentences: 0,
      paragraphs: 0,
      lines: 0,
      utf8Bytes: 0,
      readSeconds: 0,
      speakSeconds: 0,
      tokensEst: 0,
      pagesSingle: 0,
      pagesDouble: 0,
    };
  }

  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpaces = text.replace(/\s/g, '').length;
  const graphemes = chars <= 150_000 ? countGraphemes(text) : chars;
  const lines = text.split(/\r?\n/).length;
  const paragraphs = trimmed ? trimmed.split(/\r?\n\s*\r?\n+/).filter((p) => p.trim().length > 0).length : 0;

  let sentences = 0;
  if (trimmed) {
    const matches = trimmed.match(/[.!?]+(?=\s|$)/g);
    sentences = matches ? matches.length : 1;
  }

  const utf8Bytes = textEncoder.encode(text).length;
  const readSeconds = words > 0 ? Math.max(1, Math.round((words / 200) * 60)) : 0;
  const speakSeconds = words > 0 ? Math.max(1, Math.round((words / 130) * 60)) : 0;
  const tokensEst = chars > 0 ? Math.max(1, Math.ceil(chars / 4)) : 0;
  const pagesSingle = Number((words / 500).toFixed(1));
  const pagesDouble = Number((words / 250).toFixed(1));

  return {
    words,
    chars,
    charsNoSpaces,
    graphemes,
    sentences,
    paragraphs,
    lines,
    utf8Bytes,
    readSeconds,
    speakSeconds,
    tokensEst,
    pagesSingle,
    pagesDouble,
  };
}

export function formatDuration(totalSeconds: number): string {
  if (totalSeconds <= 0) return '0s';
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${formatNumber(bytes)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

const STOP_WORDS = new Set([
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i', 'it', 'for', 'not', 'on', 'with',
  'he', 'as', 'you', 'do', 'at', 'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her',
  'she', 'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what', 'so', 'up',
  'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me', 'is', 'are', 'was', 'were', 'has',
  'had', 'been', 'can', 'just', 'your', 'its', 'our', 'more', 'no', 'yes',
]);

export function getTopKeywords(text: string, limit = 8): Array<{ word: string; count: number; pct: number }> {
  const tokens = text
    .toLowerCase()
    .match(/[a-z0-9']+/g);
  if (!tokens || tokens.length === 0) return [];

  const counts = new Map<string, number>();
  let totalMeaningful = 0;

  for (const raw of tokens) {
    const word = raw.replace(/^'+|'+$/g, '');
    if (word.length < 2 || STOP_WORDS.has(word)) continue;
    totalMeaningful++;
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([word, count]) => ({
      word,
      count,
      pct: totalMeaningful > 0 ? Math.round((count / totalMeaningful) * 100) : 0,
    }));
}

let toastTimer: number | undefined;

export function showToast(message: string): void {
  const el = document.getElementById('global-toast');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('opacity-0', 'translate-y-2');
  el.classList.add('opacity-100', 'translate-y-0');

  if (toastTimer) {
    window.clearTimeout(toastTimer);
  }
  toastTimer = window.setTimeout(() => {
    el.classList.add('opacity-0', 'translate-y-2');
    el.classList.remove('opacity-100', 'translate-y-0');
  }, 2400);
}

export async function copyToClipboard(text: string, toastMessage = 'Copied to clipboard'): Promise<boolean> {
  if (!text) {
    showToast('Nothing to copy yet');
    return false;
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      showToast(toastMessage);
      return true;
    }
  } catch {
    // Fall through to legacy textarea selection copy
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    if (ok) {
      showToast(toastMessage);
      return true;
    }
  } catch {
    // Ignored
  }

  showToast('Copy failed — select text manually');
  return false;
}

export function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`Downloaded ${filename}`);
}

export function shareToWhatsApp(text: string): void {
  if (!text) {
    showToast('Generate or enter text before sharing');
    return;
  }
  const safeSlice = text.length > 4000 ? text.slice(0, 4000) : text;
  if (text.length > 4000) {
    showToast('WhatsApp share URLs truncate long messages — copied full text or trim first');
  }
  const url = `https://wa.me/?text=${encodeURIComponent(safeSlice)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export async function shareNative(title: string, text: string, url?: string): Promise<boolean> {
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return true;
    } catch (error) {
      if ((error as Error)?.name === 'AbortError') return false;
    }
  }
  return copyToClipboard(url ?? text, 'Copied shareable output to clipboard');
}

const HANDOFF_STORAGE_KEY = 'rtr:handoff:v1';

export interface HandoffPayload {
  text: string;
  from: string;
  ts: number;
}

export function sendToTool(targetHref: string, text: string, sourceName: string): void {
  try {
    const payload: HandoffPayload = {
      text,
      from: sourceName,
      ts: Date.now(),
    };
    sessionStorage.setItem(HANDOFF_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors on huge payloads
  }

  const targetUrl = new URL(targetHref, window.location.origin);
  if (text && text.length <= 1500) {
    targetUrl.searchParams.set('text', text);
    targetUrl.searchParams.set('from', sourceName);
  }
  window.location.href = targetUrl.toString();
}

export function consumeIncomingText(): { text: string; from: string } | null {
  const params = new URLSearchParams(window.location.search);
  const urlText = params.get('text');
  const urlFrom = params.get('from');

  try {
    const raw = sessionStorage.getItem(HANDOFF_STORAGE_KEY);
    if (raw) {
      sessionStorage.removeItem(HANDOFF_STORAGE_KEY);
      const parsed = JSON.parse(raw) as HandoffPayload;
      if (parsed && typeof parsed.text === 'string' && Date.now() - parsed.ts < 5 * 60 * 1000) {
        return { text: parsed.text, from: parsed.from || urlFrom || 'previous tool' };
      }
    }
  } catch {
    // Ignore parse errors
  }

  if (urlText !== null) {
    return { text: urlText, from: urlFrom || 'shared link' };
  }

  return null;
}

export function formatCount(n: number, singular: string, plural = `${singular}s`): string {
  return `${formatNumber(n)} ${n === 1 ? singular : plural}`;
}

export function resolveEscapeSequences(input: string): string {
  return input
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .replace(/\\r/g, '\r');
}
