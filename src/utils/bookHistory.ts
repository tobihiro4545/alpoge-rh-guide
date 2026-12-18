import { bookHref, bookPageMeta } from './shareLink';

export interface BookHistoryState {
  __rhBook: true;
  entryKey: string;
  pageId: string;
  anchorId?: string;
  savedScrollY?: number;
}

const LEGACY_SHARE_QUERY_KEYS = ['page', 'section', 'edition', 'cite', 'item'] as const;

let historyEntrySeq = 0;

export function hasLegacyShareQueryParams(search: string): boolean {
  if (!search) return false;
  const params = new URLSearchParams(search);
  return LEGACY_SHARE_QUERY_KEYS.some((key) => params.has(key));
}

export function buildBookLocationUrl(
  pageId: string,
  anchorId?: string,
  preserveNonShareSearch?: string
): string {
  const cleanAnchor = anchorId?.trim() || undefined;
  const rawHref = bookHref(pageId, cleanAnchor);
  if (!rawHref || rawHref === '#') {
    return '';
  }

  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://example.invalid';

  try {
    const targetUrl = new URL(rawHref, origin);
    if (preserveNonShareSearch) {
      const preserved = new URLSearchParams(preserveNonShareSearch);
      for (const key of LEGACY_SHARE_QUERY_KEYS) {
        preserved.delete(key);
      }
      const nextSearch = preserved.toString();
      targetUrl.search = nextSearch ? `?${nextSearch}` : '';
    }
    return `${targetUrl.pathname}${targetUrl.search}${targetUrl.hash}`;
  } catch {
    return rawHref;
  }
}

export function getCurrentRelativeUrl(): string {
  if (typeof window === 'undefined') return '/';
  return `${window.location.pathname}${window.location.search}${window.location.hash}`;
}

export function normalizeRelativeUrl(url: string): string {
  if (typeof window === 'undefined' || !url) return url;
  try {
    const parsed = new URL(url, window.location.origin);
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return url;
  }
}

export function createBookHistoryState(
  pageId: string,
  anchorId?: string,
  savedScrollY?: number
): BookHistoryState {
  historyEntrySeq += 1;
  const cleanAnchor = anchorId?.trim() || undefined;
  return {
    __rhBook: true,
    entryKey: `${Date.now().toString(36)}-${historyEntrySeq}`,
    pageId,
    ...(cleanAnchor ? { anchorId: cleanAnchor } : {}),
    ...(typeof savedScrollY === 'number' && Number.isFinite(savedScrollY)
      ? { savedScrollY: Math.max(0, Math.round(savedScrollY)) }
      : {})
  };
}

export function readBookHistoryState(raw: unknown): BookHistoryState | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (
    obj.__rhBook !== true ||
    typeof obj.entryKey !== 'string' ||
    !obj.entryKey ||
    typeof obj.pageId !== 'string' ||
    !obj.pageId
  ) {
    return null;
  }
  const anchorId = typeof obj.anchorId === 'string' && obj.anchorId.trim() ? obj.anchorId.trim() : undefined;
  const savedScrollY =
    typeof obj.savedScrollY === 'number' && Number.isFinite(obj.savedScrollY)
      ? Math.max(0, Math.round(obj.savedScrollY))
      : undefined;

  return {
    __rhBook: true,
    entryKey: obj.entryKey,
    pageId: obj.pageId,
    ...(anchorId ? { anchorId } : {}),
    ...(savedScrollY !== undefined ? { savedScrollY } : {})
  };
}

export function replaceBookHistoryState(state: BookHistoryState, url?: string): void {
  if (typeof window === 'undefined' || !window.history?.replaceState) {
    return;
  }
  try {
    window.history.replaceState(state, '', url ?? getCurrentRelativeUrl());
  } catch {
    // ignore history errors
  }
}

export function pushBookHistoryState(state: BookHistoryState, url: string): void {
  if (typeof window === 'undefined' || !window.history?.pushState) {
    return;
  }
  try {
    window.history.pushState(state, '', url);
  } catch {
    // ignore history errors
  }
}

function upsertHeadMeta(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function syncDocumentHeadMeta(pageId: string): void {
  if (typeof document === 'undefined' || !document.head) {
    return;
  }
  const meta = bookPageMeta(pageId);
  document.title = meta.title;
  upsertHeadMeta('meta[name="description"]', 'name', 'description', meta.description);
  upsertHeadMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  upsertHeadMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  upsertHeadMeta('meta[property="og:url"]', 'property', 'og:url', meta.canonical);
  upsertCanonicalLink(meta.canonical);
}
