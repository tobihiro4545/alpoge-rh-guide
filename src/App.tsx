import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent
} from 'react';
import type { ActiveBibOrigin } from './components/BibBacklinks';
import { BookPageView } from './components/BookPageView';
import { Header } from './components/Header';
import { LeftTocSidebar } from './components/LeftTocSidebar';
import {
  PageFiguresProvider,
  type AutoExpandAnchorRequest,
  type NavigationOriginMeta
} from './components/MarkdownRenderer';
import { siteConfig } from './config/siteConfig';
import {
  BOOK_PAGES,
  BOOK_PAGE_MAP,
  DEFAULT_HOME_PAGE_ID,
  getLoadedBookPageContent,
  isTheoremGuidePageId,
  loadBookPageContent
} from './data/bookCatalog';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';
import type {
  BookPageNavItem,
  FontSizeScale,
  PrerequisiteSourceRef,
  TheoremGuidePageId
} from './types/content';
import type { BibBacklinkEntry, BibBacklinksMap } from './utils/citationBacklinks';
import { isPublicStatus } from './utils/pageStatus';
import {
  buildItemRelativeHref,
  clearShareQueryParams,
  isValidItemAnchorForPage,
  isValidTheoremItemId,
  parseInitialShareTarget
} from './utils/shareLink';

type ReturnToastKind = 'reading' | 'prose-to-bib' | 'bibliography' | 'guide';

interface ReturnLocationBase {
  pageId: string;
  label: string;
  scrollY: number;
  anchorId?: string;
  guideReturnHref?: string;
  guideReturnViewportTop?: number;
  targetLabel: string;
  kind: ReturnToastKind;
}

interface ReturnLocationState extends ReturnLocationBase {
  previousGuideReturn?: ReturnLocationBase;
}

function getPreservedPreviousGuideReturn(
  prev: ReturnLocationState | null,
  fromPageId: string,
  targetPage: BookPageNavItem,
  isCitationToBib: boolean
): ReturnLocationBase | undefined {
  if (
    !prev ||
    prev.kind !== 'guide' ||
    prev.anchorId ||
    !isTheoremGuidePageId(fromPageId) ||
    !isTheoremGuidePageId(prev.pageId) ||
    prev.pageId === fromPageId
  ) {
    return undefined;
  }

  const isTargetNormalProse =
    targetPage.id !== fromPageId &&
    !isTheoremGuidePageId(targetPage.id) &&
    targetPage.id !== 'bibliography' &&
    targetPage.kind !== 'guide' &&
    targetPage.kind !== 'reference' &&
    !isCitationToBib &&
    isPublicStatus(targetPage.status);

  if (!isTargetNormalProse) {
    return undefined;
  }

  return {
    pageId: prev.pageId,
    label: prev.label,
    scrollY: prev.scrollY,
    anchorId: prev.anchorId,
    guideReturnHref: prev.guideReturnHref,
    guideReturnViewportTop: prev.guideReturnViewportTop,
    targetLabel: prev.targetLabel,
    kind: prev.kind
  };
}

type PendingScrollAction =
  | { kind: 'top'; pageId: string; instant?: boolean; requestId: number }
  | {
      kind: 'anchor';
      pageId: string;
      anchorId: string;
      instant?: boolean;
      highlight?: boolean;
      isResizeResync?: boolean;
      focusTarget?: boolean;
      requestId: number;
    }
  | {
      kind: 'scrollY';
      pageId: string;
      scrollY: number;
      instant?: boolean;
      guideReturnHref?: string;
      guideReturnViewportTop?: number;
      focusGuideLink?: boolean;
      requestId: number;
    };

interface ActiveCitationSession {
  pageId: string;
  anchorId: string;
  element: HTMLElement | null;
  lastWidth: number;
  lastTargetScrollY: number | null;
  suppressScrollUntil: number;
  awaitingResyncScroll: boolean;
  shouldFocus: boolean;
  resizeTimerId: number | null;
  cleanupListeners: (() => void) | null;
  onCancelScroll: (() => void) | null;
}

const INTERACTION_EVENTS: ReadonlyArray<keyof WindowEventMap> = [
  'wheel',
  'touchstart',
  'touchmove',
  'pointerdown',
  'keydown',
  'click'
];

const MODIFIER_KEYS = new Set(['Control', 'Meta', 'Shift', 'Alt', 'AltGraph', 'OS']);
const ZOOM_KEYS = new Set(['+', '=', '-', '_', '0', ';']);
const ZOOM_CODES = new Set([
  'Equal',
  'Minus',
  'Digit0',
  'NumpadAdd',
  'NumpadSubtract',
  'Numpad0'
]);

function isNonNavigationInteraction(event: Event): boolean {
  if (event.type === 'keydown') {
    const e = event as KeyboardEvent;
    if (MODIFIER_KEYS.has(e.key)) return true;
    return (
      (e.ctrlKey || e.metaKey) &&
      !e.altKey &&
      (ZOOM_KEYS.has(e.key) || ZOOM_CODES.has(e.code))
    );
  }
  if (event.type === 'wheel') {
    return (event as WheelEvent).ctrlKey;
  }
  return false;
}

function addInteractionListeners(onInteract: (event: Event) => void): () => void {
  for (const ev of INTERACTION_EVENTS) {
    window.addEventListener(ev, onInteract, { passive: true, capture: true });
  }
  return () => {
    for (const ev of INTERACTION_EVENTS) {
      window.removeEventListener(ev, onInteract, { capture: true });
    }
  };
}

let cachedBibBacklinks: BibBacklinksMap | null = null;
let inFlightBibBacklinks: Promise<BibBacklinksMap> | null = null;

function loadBibBacklinks(): Promise<BibBacklinksMap> {
  if (cachedBibBacklinks) {
    return Promise.resolve(cachedBibBacklinks);
  }
  if (inFlightBibBacklinks) {
    return inFlightBibBacklinks;
  }
  const promise = import('virtual:published-bib-backlinks')
    .then((mod) => {
      cachedBibBacklinks = mod.BIB_BACKLINKS ?? {};
      return cachedBibBacklinks;
    })
    .catch(() => {
      return {};
    })
    .finally(() => {
      inFlightBibBacklinks = null;
    });
  inFlightBibBacklinks = promise;
  return promise;
}

function escapeAttrSelectorValue(value: string): string {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
    return CSS.escape(value);
  }
  return value.replace(/["\\]/g, '\\$&');
}

function isLayoutContainerVisible(el: HTMLElement): boolean {
  if (!el.isConnected) return false;
  const inlineMargin = el.closest<HTMLElement>('.inline-margin-only');
  if (inlineMargin) {
    return window.getComputedStyle(inlineMargin).display !== 'none';
  }
  const marginColumn = el.closest<HTMLElement>('.margin-column');
  if (marginColumn) {
    return window.getComputedStyle(marginColumn).display !== 'none';
  }
  return true;
}

interface ResolvedAnchorTarget {
  scrollTarget: HTMLElement;
  highlightTarget: HTMLElement;
  highlightKind: 'citation' | 'bib' | 'item' | 'none';
  inMarginDesktop: boolean;
}

function resolveAnchorTargets(anchorId: string): ResolvedAnchorTarget | null {
  if (anchorId.startsWith('cit-')) {
    const escaped = escapeAttrSelectorValue(anchorId);
    const linkCandidates = Array.from(
      document.querySelectorAll<HTMLElement>(`[data-citation-link="${escaped}"]`)
    );
    const chosenLink = linkCandidates.find((el) => isLayoutContainerVisible(el));
    if (chosenLink) {
      const scope = chosenLink.getAttribute('data-citation-scope');
      return {
        scrollTarget: chosenLink,
        highlightTarget: chosenLink,
        highlightKind: 'citation',
        inMarginDesktop: scope === 'margin-desktop'
      };
    }
    const anchorCandidates = Array.from(
      document.querySelectorAll<HTMLElement>(`[data-citation-anchor="${escaped}"]`)
    );
    const chosenAnchor = anchorCandidates.find((el) => isLayoutContainerVisible(el));
    if (chosenAnchor) {
      const scope = chosenAnchor.getAttribute('data-citation-scope');
      return {
        scrollTarget: chosenAnchor,
        highlightTarget: chosenAnchor,
        highlightKind: 'citation',
        inMarginDesktop: scope === 'margin-desktop' || Boolean(chosenAnchor.closest('.margin-column'))
      };
    }
    const anchorEl = document.getElementById(anchorId);
    if (anchorEl && isLayoutContainerVisible(anchorEl)) {
      return {
        scrollTarget: anchorEl,
        highlightTarget: anchorEl,
        highlightKind: 'citation',
        inMarginDesktop: Boolean(anchorEl.closest('.margin-column'))
      };
    }
    return null;
  }

  const el = document.getElementById(anchorId);
  if (!el) return null;

  if (anchorId.startsWith('bib-')) {
    const bibBlock =
      el.closest<HTMLElement>('[data-bib-entry]') ??
      el.closest<HTMLElement>('.prose-block') ??
      el;
    return {
      scrollTarget: bibBlock,
      highlightTarget: bibBlock,
      highlightKind: 'bib',
      inMarginDesktop: false
    };
  }

  if (isValidTheoremItemId(anchorId)) {
    return {
      scrollTarget: el,
      highlightTarget: el,
      highlightKind: 'item',
      inMarginDesktop: Boolean(el.closest('.margin-column'))
    };
  }

  return {
    scrollTarget: el,
    highlightTarget: el,
    highlightKind: 'none',
    inMarginDesktop: Boolean(el.closest('.margin-column'))
  };
}

function openAncestorDetails(target: HTMLElement): boolean {
  let openedAny = false;
  let cur: HTMLElement | null = target;
  while (cur) {
    if (cur instanceof HTMLDetailsElement && !cur.open) {
      cur.open = true;
      openedAny = true;
    }
    cur = cur.parentElement;
  }
  return openedAny;
}

function isMarginItemPendingPosition(target: HTMLElement): boolean {
  const positioned = target.closest<HTMLElement>('.margin-item-positioned');
  return Boolean(positioned && positioned.style.visibility === 'hidden');
}

function getFixedHeaderHeight(): number {
  const headerEl = document.querySelector<HTMLElement>('.site-header');
  return headerEl ? Math.round(headerEl.getBoundingClientRect().height) : 56;
}

function getFixedHeaderOffset(): number {
  return getFixedHeaderHeight() + 24;
}

function findGuideLinkByHref(
  container: HTMLElement | null,
  href: string,
  preferActive = false
): HTMLAnchorElement | null {
  if (!container || !href) return null;
  if (preferActive) {
    const activeEl = document.activeElement;
    if (
      activeEl instanceof HTMLAnchorElement &&
      container.contains(activeEl) &&
      activeEl.getAttribute('href') === href &&
      isLayoutContainerVisible(activeEl) &&
      activeEl.getClientRects().length > 0
    ) {
      return activeEl;
    }
  }
  const escapedHref = escapeAttrSelectorValue(href);
  const candidates = Array.from(
    container.querySelectorAll<HTMLAnchorElement>(`a[href="${escapedHref}"]`)
  );
  return (
    candidates.find((el) => isLayoutContainerVisible(el) && el.getClientRects().length > 0) ?? null
  );
}

function getGuideLinkRestoreScrollY(
  linkEl: HTMLAnchorElement,
  savedViewportTop?: number
): number {
  const rect = linkEl.getBoundingClientRect();
  const minTop = getFixedHeaderHeight() + 8;
  const linkHeight = Math.max(Math.round(rect.height), 24);
  const maxTop = Math.max(minTop, window.innerHeight - linkHeight - 8);
  const rawDesiredTop =
    typeof savedViewportTop === 'number' && Number.isFinite(savedViewportTop)
      ? savedViewportTop
      : getFixedHeaderOffset();
  const desiredTop = Math.min(maxTop, Math.max(minTop, rawDesiredTop));
  return Math.max(0, Math.round(rect.top + window.scrollY - desiredTop));
}

function scrollWindowTo(top: number, instant: boolean): void {
  const clampedTop = Math.max(0, Math.round(top));
  if (!instant) {
    window.scrollTo({ top: clampedTop, behavior: 'smooth' });
    return;
  }
  const root = document.documentElement;
  const prevBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  try {
    window.scrollTo({ top: clampedTop, left: 0, behavior: 'instant' as ScrollBehavior });
  } catch {
    window.scrollTo(0, clampedTop);
  }
  root.style.scrollBehavior = prevBehavior;
}

function getDesiredAnchorOffset(highlightKind: ResolvedAnchorTarget['highlightKind']): number {
  const baseOffset = getFixedHeaderOffset();
  return highlightKind === 'citation' ? baseOffset + 28 : baseOffset;
}

function getResolvedTargetTop(resolved: ResolvedAnchorTarget): number {
  const offset = getDesiredAnchorOffset(resolved.highlightKind);
  return Math.max(0, Math.round(resolved.scrollTarget.getBoundingClientRect().top + window.scrollY - offset));
}

function scrollToResolvedTarget(resolved: ResolvedAnchorTarget, instant: boolean): number {
  const targetTop = getResolvedTargetTop(resolved);
  scrollWindowTo(targetTop, instant);
  return targetTop;
}

function getInitialFontSize(): FontSizeScale {
  if (typeof window === 'undefined') return 'md';
  try {
    const saved = window.localStorage.getItem(siteConfig.storageKeys.fontSize);
    if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved;
  } catch {
    // ignore storage errors
  }
  return 'md';
}

function getInitialTocCollapsed(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(siteConfig.storageKeys.tocCollapsed) === 'true';
  } catch {
    return false;
  }
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [initialShareTarget] = useState(() =>
    parseInitialShareTarget(typeof window !== 'undefined' ? window.location.search : '')
  );
  const [activePageId, setActivePageId] = useState<string>(initialShareTarget.pageId);
  const [guideInitialItem, setGuideInitialItem] = useState<{
    pageId: TheoremGuidePageId;
    itemId: string;
  } | null>(() =>
    initialShareTarget.itemId && isTheoremGuidePageId(initialShareTarget.pageId)
      ? { pageId: initialShareTarget.pageId, itemId: initialShareTarget.itemId }
      : null
  );
  const [fontSize, setFontSize] = useState<FontSizeScale>(getInitialFontSize);
  const [tocCollapsed, setTocCollapsed] = useState<boolean>(getInitialTocCollapsed);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [returnLocation, setReturnLocation] = useState<ReturnLocationState | null>(null);
  const [activeBibOrigin, setActiveBibOrigin] = useState<ActiveBibOrigin | null>(null);
  const [bibBacklinks, setBibBacklinks] = useState<BibBacklinksMap | undefined>(
    () => cachedBibBacklinks ?? undefined
  );
  const [reloadToken, setReloadToken] = useState<number>(0);
  const scrollRequestIdRef = useRef<number>(1);
  const nextScrollRequestId = useCallback(() => {
    scrollRequestIdRef.current += 1;
    return scrollRequestIdRef.current;
  }, []);
  const [pendingScroll, setPendingScroll] = useState<PendingScrollAction | null>(() => {
    if (initialShareTarget.sectionId) {
      return {
        kind: 'anchor',
        pageId: initialShareTarget.pageId,
        anchorId: initialShareTarget.sectionId,
        instant: true,
        requestId: 1
      };
    }
    if (initialShareTarget.citeId) {
      return {
        kind: 'anchor',
        pageId: initialShareTarget.pageId,
        anchorId: initialShareTarget.citeId,
        instant: true,
        highlight: true,
        focusTarget: initialShareTarget.citeId.startsWith('cit-'),
        requestId: 1
      };
    }
    if (initialShareTarget.itemId) {
      return {
        kind: 'anchor',
        pageId: initialShareTarget.pageId,
        anchorId: initialShareTarget.itemId,
        instant: true,
        highlight: true,
        focusTarget: true,
        requestId: 1
      };
    }
    return null;
  });
  const [loadStatus, setLoadStatus] = useState<{ pageId: string; error: boolean } | null>(null);

  const proseRef = useRef<HTMLElement>(null);
  const returnToastBtnRef = useRef<HTMLButtonElement>(null);
  const highlightCleanupRef = useRef<(() => void) | null>(null);
  const activeCitationSessionRef = useRef<ActiveCitationSession | null>(null);

  const endCitationSession = useCallback((cancelPendingScroll = false) => {
    const session = activeCitationSessionRef.current;
    if (!session) return;
    if (session.resizeTimerId !== null) {
      window.clearTimeout(session.resizeTimerId);
      session.resizeTimerId = null;
    }
    session.cleanupListeners?.();
    session.cleanupListeners = null;
    const cancelScroll = session.onCancelScroll;
    session.onCancelScroll = null;
    activeCitationSessionRef.current = null;
    if (cancelPendingScroll) {
      cancelScroll?.();
      setPendingScroll((prev) => (prev?.kind === 'anchor' && prev.isResizeResync ? null : prev));
    }
  }, []);

  const ensureCitationSession = useCallback(
    (
      pageId: string,
      anchorId: string,
      reuseExisting: boolean,
      shouldFocus = false
    ): ActiveCitationSession => {
      const existing = activeCitationSessionRef.current;
      if (reuseExisting && existing && existing.pageId === pageId && existing.anchorId === anchorId) {
        return existing;
      }

      endCitationSession();

      const session: ActiveCitationSession = {
        pageId,
        anchorId,
        element: null,
        lastWidth: window.innerWidth,
        lastTargetScrollY: null,
        suppressScrollUntil: 0,
        awaitingResyncScroll: true,
        shouldFocus,
        resizeTimerId: null,
        cleanupListeners: null,
        onCancelScroll: null
      };

      const onUserInteract = (event: Event) => {
        if (activeCitationSessionRef.current !== session) return;
        if (isNonNavigationInteraction(event)) return;
        endCitationSession(true);
      };

      const onScroll = () => {
        if (activeCitationSessionRef.current !== session) return;
        if (window.innerWidth !== session.lastWidth) return;
        if (session.awaitingResyncScroll) return;
        if (performance.now() < session.suppressScrollUntil) return;
        if (session.lastTargetScrollY === null) return;
        const maxScrollY = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const expectedY = Math.min(session.lastTargetScrollY, maxScrollY);
        if (Math.abs(window.scrollY - expectedY) <= 48) {
          return;
        }
        const el = session.element;
        if (
          el &&
          isLayoutContainerVisible(el) &&
          el.getClientRects().length > 0 &&
          !isMarginItemPendingPosition(el)
        ) {
          const currentTop = el.getBoundingClientRect().top;
          const desiredOffset = getDesiredAnchorOffset('citation');
          const elDocTop = currentTop + window.scrollY;
          const clampedTargetScrollY = Math.min(
            maxScrollY,
            Math.max(0, elDocTop - desiredOffset)
          );
          const expectedTop = elDocTop - clampedTargetScrollY;
          if (Math.abs(currentTop - expectedTop) <= 32) {
            session.lastTargetScrollY = Math.round(clampedTargetScrollY);
            return;
          }
        }
        endCitationSession(true);
      };

      const onWidthMaybeChanged = () => {
        if (activeCitationSessionRef.current !== session) return;
        const nextWidth = window.innerWidth;
        if (nextWidth === session.lastWidth) return;
        session.lastWidth = nextWidth;
        session.awaitingResyncScroll = true;

        if (session.element && !isLayoutContainerVisible(session.element)) {
          highlightCleanupRef.current?.();
          highlightCleanupRef.current = null;
          session.element = null;
        }

        if (session.resizeTimerId !== null) {
          window.clearTimeout(session.resizeTimerId);
        }
        session.resizeTimerId = window.setTimeout(() => {
          session.resizeTimerId = null;
          if (activeCitationSessionRef.current !== session) return;
          setPendingScroll({
            kind: 'anchor',
            pageId: session.pageId,
            anchorId: session.anchorId,
            instant: true,
            highlight: true,
            isResizeResync: true,
            focusTarget: session.shouldFocus,
            requestId: nextScrollRequestId()
          });
        }, 80);
      };

      const removeInteraction = addInteractionListeners(onUserInteract);
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onWidthMaybeChanged, { passive: true });
      window.addEventListener('orientationchange', onWidthMaybeChanged, { passive: true });

      session.cleanupListeners = () => {
        removeInteraction();
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onWidthMaybeChanged);
        window.removeEventListener('orientationchange', onWidthMaybeChanged);
      };

      activeCitationSessionRef.current = session;
      return session;
    },
    [endCitationSession, nextScrollRequestId]
  );

  const flashHighlight = useCallback(
    (
      target: HTMLElement,
      kind: ResolvedAnchorTarget['highlightKind'],
      onExpire?: () => void
    ) => {
      if (kind === 'none') return;
      highlightCleanupRef.current?.();
      highlightCleanupRef.current = null;

      const cls =
        kind === 'citation'
          ? 'is-citation-highlight'
          : kind === 'bib'
            ? 'is-bib-entry-highlight'
            : 'is-item-highlight';
      const highlightAttr =
        kind === 'item' ? 'data-item-highlighted' : 'data-citation-highlighted';
      target.classList.remove(cls);
      void target.offsetWidth;
      target.classList.add(cls);
      target.setAttribute(highlightAttr, 'true');

      const timeoutId = window.setTimeout(() => {
        target.classList.remove(cls);
        target.removeAttribute(highlightAttr);
        highlightCleanupRef.current = null;
        onExpire?.();
      }, 2800);

      highlightCleanupRef.current = () => {
        window.clearTimeout(timeoutId);
        target.classList.remove(cls);
        target.removeAttribute(highlightAttr);
      };
    },
    []
  );

  useEffect(() => {
    return () => {
      endCitationSession();
      highlightCleanupRef.current?.();
      highlightCleanupRef.current = null;
    };
  }, [endCitationSession]);

  const activePage = useMemo(
    () =>
      Object.prototype.hasOwnProperty.call(BOOK_PAGE_MAP, activePageId)
        ? BOOK_PAGE_MAP[activePageId]
        : (BOOK_PAGE_MAP[DEFAULT_HOME_PAGE_ID] ?? BOOK_PAGES[0]),
    [activePageId]
  );
  const isActivePagePublic = isPublicStatus(activePage.status);
  const isBibliographyPage = activePage.id === 'bibliography';

  const resolvedContent = isActivePagePublic ? getLoadedBookPageContent(activePage.id) : undefined;
  const isActivePageError =
    isActivePagePublic &&
    !resolvedContent &&
    loadStatus?.pageId === activePage.id &&
    loadStatus.error;
  const isBibBacklinksReady = !isBibliographyPage || bibBacklinks !== undefined;
  const isPageContentReady =
    (!isActivePagePublic || Boolean(resolvedContent)) && isBibBacklinksReady;

  useEffect(() => {
    if (!isBibliographyPage || bibBacklinks !== undefined) {
      return;
    }
    let cancelled = false;
    loadBibBacklinks().then((data) => {
      if (!cancelled) {
        setBibBacklinks(data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isBibliographyPage, bibBacklinks]);

  useEffect(() => {
    const targetPageId = activePage.id;
    if (!isActivePagePublic || getLoadedBookPageContent(targetPageId)) {
      return;
    }

    let cancelled = false;
    setLoadStatus((prev) => (prev?.pageId === targetPageId && prev.error ? null : prev));

    loadBookPageContent(targetPageId).then(
      () => {
        if (!cancelled) {
          setLoadStatus({ pageId: targetPageId, error: false });
        }
      },
      () => {
        if (!cancelled) {
          setLoadStatus({ pageId: targetPageId, error: true });
        }
      }
    );

    return () => {
      cancelled = true;
    };
  }, [activePage.id, isActivePagePublic, reloadToken]);

  const hydratedActivePage = useMemo<BookPageNavItem>(() => {
    if (!isActivePagePublic || !resolvedContent) return activePage;
    return {
      ...activePage,
      rawMarkdown: resolvedContent.rawMarkdown,
      rawExerciseMarkdown: resolvedContent.rawExerciseMarkdown
    };
  }, [activePage, isActivePagePublic, resolvedContent]);

  const sectionIds = useMemo(
    () => activePage.sections.map((s) => s.id),
    [activePage]
  );

  const sectionTitlesMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const s of activePage.sections) {
      const prefix = /^[0-9A-Z]+\.[0-9]+$/.test(s.label) ? `§${s.label} ` : '';
      map[s.id] = `${prefix}${s.tocTitle}`;
    }
    return map;
  }, [activePage]);

  const activeSectionId = useScrollSpy(
    sectionIds,
    isPageContentReady && activePage.sections.length > 0
  );

  const resolvedActiveSectionId = useMemo(() => {
    if (
      pendingScroll?.kind === 'anchor' &&
      pendingScroll.pageId === activePage.id &&
      activePage.sections.some((s) => s.id === pendingScroll.anchorId)
    ) {
      return pendingScroll.anchorId;
    }
    if (activePage.sections.some((s) => s.id === activeSectionId)) {
      return activeSectionId;
    }
    return isActivePagePublic ? (activePage.sections[0]?.id ?? '') : '';
  }, [activePage, activeSectionId, isActivePagePublic, pendingScroll]);

  const activeSection = useMemo(
    () =>
      isActivePagePublic
        ? activePage.sections.find((s) => s.id === resolvedActiveSectionId)
        : undefined,
    [activePage.sections, isActivePagePublic, resolvedActiveSectionId]
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-font-size', fontSize);
    try {
      window.localStorage.setItem(siteConfig.storageKeys.fontSize, fontSize);
    } catch {
      // ignore storage errors
    }
  }, [fontSize]);

  useEffect(() => {
    try {
      window.localStorage.setItem(siteConfig.storageKeys.tocCollapsed, String(tocCollapsed));
    } catch {
      // ignore storage errors
    }
  }, [tocCollapsed]);

  useEffect(() => {
    const session = activeCitationSessionRef.current;
    if (session && session.pageId !== activePage.id) {
      endCitationSession();
    }
  }, [activePage.id, endCitationSession]);

  useEffect(() => {
    if (!pendingScroll) return;
    const currentRequestId = pendingScroll.requestId;
    if (pendingScroll.pageId !== activePage.id) {
      setPendingScroll((prev) => (prev?.requestId === currentRequestId ? null : prev));
      return;
    }
    if (!isPageContentReady) {
      if (pendingScroll.kind === 'anchor' && pendingScroll.focusTarget) {
        const pendingRequestId = pendingScroll.requestId;
        return addInteractionListeners((event) => {
          if (isNonNavigationInteraction(event)) return;
          setPendingScroll((prev) =>
            prev &&
            prev.kind === 'anchor' &&
            prev.requestId === pendingRequestId &&
            prev.focusTarget
              ? { ...prev, focusTarget: false }
              : prev
          );
        });
      }
      if (
        pendingScroll.kind === 'scrollY' &&
        (pendingScroll.guideReturnHref || pendingScroll.focusGuideLink)
      ) {
        const pendingRequestId = pendingScroll.requestId;
        return addInteractionListeners((event) => {
          if (isNonNavigationInteraction(event)) return;
          setPendingScroll((prev) =>
            prev && prev.kind === 'scrollY' && prev.requestId === pendingRequestId ? null : prev
          );
        });
      }
      return;
    }

    const isCitationTrackable =
      pendingScroll.kind === 'anchor' &&
      Boolean(pendingScroll.highlight) &&
      pendingScroll.anchorId.startsWith('cit-');

    if (!isCitationTrackable) {
      endCitationSession();
    }

    if (pendingScroll.kind === 'anchor' && pendingScroll.isResizeResync) {
      const existing = activeCitationSessionRef.current;
      if (
        !existing ||
        existing.pageId !== activePage.id ||
        existing.anchorId !== pendingScroll.anchorId
      ) {
        setPendingScroll(null);
        return;
      }
    }

    if (pendingScroll.kind === 'top') {
      scrollWindowTo(0, Boolean(pendingScroll.instant));
      setPendingScroll(null);
      return;
    }

    const session = isCitationTrackable
      ? ensureCitationSession(
          activePage.id,
          pendingScroll.anchorId,
          Boolean(pendingScroll.isResizeResync),
          Boolean(pendingScroll.focusTarget)
        )
      : null;

    let cancelled = false;
    let userInteracted = false;
    let raf1 = 0;
    let raf2 = 0;
    let timer = 0;
    let settleTimer = 0;
    let fontTimeout = 0;
    let settleCleanup: (() => void) | undefined;
    let removeInteractionListeners: (() => void) | undefined;
    let sessionCancelRef: (() => void) | null = null;

    const isAborted = () =>
      cancelled ||
      userInteracted ||
      Boolean(session && activeCitationSessionRef.current !== session);

    const detachActiveListeners = () => {
      settleCleanup?.();
      settleCleanup = undefined;
      removeInteractionListeners?.();
      removeInteractionListeners = undefined;
      if (session && session.onCancelScroll === sessionCancelRef) {
        session.onCancelScroll = null;
      }
    };

    const cleanupAll = () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(timer);
      window.clearTimeout(settleTimer);
      window.clearTimeout(fontTimeout);
      detachActiveListeners();
    };

    const finish = () => {
      if (cancelled) return;
      detachActiveListeners();
      setPendingScroll((prev) => (prev?.requestId === currentRequestId ? null : prev));
    };

    if (session) {
      sessionCancelRef = () => {
        userInteracted = true;
        finish();
      };
      session.onCancelScroll = sessionCancelRef;
    }

    const onUserInteract = (event: Event) => {
      if (isNonNavigationInteraction(event)) return;
      userInteracted = true;
      finish();
    };

    const attachInteractionListeners = () => {
      if (session || removeInteractionListeners) return;
      removeInteractionListeners = addInteractionListeners(onUserInteract);
    };

    if (pendingScroll.kind === 'anchor') {
      const { anchorId, highlight, isResizeResync, focusTarget } = pendingScroll;
      const useInstant = Boolean(pendingScroll.instant);
      let retries = 0;
      let everOpenedDetails = false;
      let prevMarginTop: string | null = null;

      const applyFocusForResolved = (resolved: ResolvedAnchorTarget) => {
        if (!focusTarget || isAborted()) return;
        const target = resolved.highlightTarget;
        const isCitationLink =
          target instanceof HTMLAnchorElement && target.hasAttribute('data-citation-link');
        const isItemTarget = resolved.highlightKind === 'item';
        if (!isCitationLink && !isItemTarget) {
          return;
        }
        if (
          isItemTarget &&
          (target instanceof HTMLInputElement ||
            target instanceof HTMLTextAreaElement ||
            target instanceof HTMLSelectElement)
        ) {
          return;
        }
        if (
          !isLayoutContainerVisible(target) ||
          target.getClientRects().length === 0 ||
          (resolved.inMarginDesktop && isMarginItemPendingPosition(target))
        ) {
          return;
        }
        const activeEl = document.activeElement;
        if (activeEl === target) return;
        const isBodyOrNone =
          !activeEl ||
          activeEl === document.body ||
          activeEl === document.documentElement;
        const isHiddenActive =
          activeEl instanceof HTMLElement &&
          (!activeEl.isConnected ||
            !isLayoutContainerVisible(activeEl) ||
            activeEl.getClientRects().length === 0);
        if (!isBodyOrNone && !isHiddenActive) {
          return;
        }
        if (isItemTarget) {
          const isNativelyFocusable = target.matches(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]'
          );
          if (!isNativelyFocusable) {
            target.setAttribute('tabindex', '-1');
            target.setAttribute('data-item-focus-target', 'true');
            target.addEventListener(
              'blur',
              () => {
                if (target.getAttribute('data-item-focus-target') === 'true') {
                  target.removeAttribute('tabindex');
                  target.removeAttribute('data-item-focus-target');
                }
              },
              { once: true }
            );
          }
        }
        target.focus({ preventScroll: true });
      };

      let highlightedElement: HTMLElement | null = null;

      const applyHighlightForResolved = (
        resolved: ResolvedAnchorTarget,
        preserveIfSame: boolean
      ) => {
        if (!highlight || resolved.highlightKind === 'none') return;
        if (
          preserveIfSame &&
          ((session && session.element === resolved.highlightTarget) ||
            highlightedElement === resolved.highlightTarget)
        ) {
          return;
        }
        flashHighlight(
          resolved.highlightTarget,
          resolved.highlightKind,
          session
            ? () => {
                if (activeCitationSessionRef.current === session) {
                  endCitationSession();
                }
              }
            : undefined
        );
        highlightedElement = resolved.highlightTarget;
        if (session) {
          session.element = resolved.highlightTarget;
        }
      };

      const recordProgrammaticScroll = (targetTop: number, instant: boolean) => {
        if (!session || activeCitationSessionRef.current !== session) return;
        session.lastTargetScrollY = instant ? window.scrollY : targetTop;
        session.awaitingResyncScroll = false;
        session.suppressScrollUntil = performance.now() + (instant ? 60 : 700);
      };

      const runAnchorJump = () => {
        if (isAborted()) return;
        const resolved = resolveAnchorTargets(anchorId);
        if (!resolved) {
          if (retries < 20) {
            retries += 1;
            raf2 = window.requestAnimationFrame(runAnchorJump);
            return;
          }
          if (!isResizeResync) {
            scrollWindowTo(0, useInstant);
          }
          if (session && activeCitationSessionRef.current === session) {
            endCitationSession();
          }
          finish();
          return;
        }

        const openedDetails = openAncestorDetails(resolved.scrollTarget);
        if (openedDetails) {
          everOpenedDetails = true;
        }

        const marginPending =
          resolved.inMarginDesktop && isMarginItemPendingPosition(resolved.scrollTarget);
        const boxMissing = resolved.scrollTarget.getClientRects().length === 0;

        if ((openedDetails || marginPending || boxMissing) && retries < 24) {
          retries += 1;
          prevMarginTop = null;
          raf2 = window.requestAnimationFrame(runAnchorJump);
          return;
        }

        if (resolved.inMarginDesktop && retries < 24) {
          const positioned = resolved.scrollTarget.closest<HTMLElement>('.margin-item-positioned');
          const curTop = positioned ? positioned.style.top : '';
          if (prevMarginTop === null || prevMarginTop !== curTop) {
            prevMarginTop = curTop;
            retries += 1;
            raf2 = window.requestAnimationFrame(runAnchorJump);
            return;
          }
        }

        const initialTargetTop = scrollToResolvedTarget(resolved, useInstant);
        recordProgrammaticScroll(initialTargetTop, useInstant);
        applyHighlightForResolved(resolved, Boolean(isResizeResync));
        applyFocusForResolved(resolved);

        const needsSettle =
          useInstant ||
          resolved.highlightKind !== 'none' ||
          everOpenedDetails ||
          resolved.inMarginDesktop;

        if (!needsSettle) {
          finish();
          return;
        }

        attachInteractionListeners();

        if (!useInstant) {
          settleTimer = window.setTimeout(() => {
            if (isAborted()) return;
            if (session?.awaitingResyncScroll) return;
            const fresh = resolveAnchorTargets(anchorId);
            if (fresh && fresh.scrollTarget.getClientRects().length > 0) {
              const freshTargetTop = getResolvedTargetTop(fresh);
              if (Math.abs(freshTargetTop - initialTargetTop) > 12) {
                const updatedTop = scrollToResolvedTarget(fresh, true);
                recordProgrammaticScroll(updatedTop, true);
              }
              applyHighlightForResolved(fresh, true);
              applyFocusForResolved(fresh);
            }
            finish();
          }, 280);
          return;
        }

        let fontsDone = typeof document.fonts?.ready?.then !== 'function';
        let quietTimer = 0;
        let maxTimer = 0;
        let adjustRaf = 0;
        let resizeObserver: ResizeObserver | undefined;
        let marginObserver: MutationObserver | undefined;

        const stopSettling = () => {
          window.clearTimeout(quietTimer);
          window.clearTimeout(maxTimer);
          window.cancelAnimationFrame(adjustRaf);
          resizeObserver?.disconnect();
          marginObserver?.disconnect();
          resizeObserver = undefined;
          marginObserver = undefined;
        };
        settleCleanup = stopSettling;

        const recheckTarget = (): boolean => {
          if (isAborted()) return false;
          if (session?.awaitingResyncScroll) return false;
          const fresh = resolveAnchorTargets(anchorId);
          if (!fresh) return false;
          if (openAncestorDetails(fresh.scrollTarget)) {
            return true;
          }
          if (fresh.inMarginDesktop && isMarginItemPendingPosition(fresh.scrollTarget)) {
            return false;
          }
          if (fresh.scrollTarget.getClientRects().length === 0) {
            return false;
          }
          applyHighlightForResolved(fresh, true);
          applyFocusForResolved(fresh);
          const desiredOffset = getDesiredAnchorOffset(fresh.highlightKind);
          const currentTop = fresh.scrollTarget.getBoundingClientRect().top;
          const targetScrollTop = getResolvedTargetTop(fresh);
          const maxScrollY = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight
          );
          const clampedTarget = Math.min(targetScrollTop, maxScrollY);
          const scrollDelta = Math.abs(window.scrollY - clampedTarget);
          const rectDrift = Math.abs(currentTop - desiredOffset);

          if (rectDrift > 4 && scrollDelta > 4) {
            const updatedTop = scrollToResolvedTarget(fresh, true);
            recordProgrammaticScroll(updatedTop, true);
          }
          return false;
        };

        const scheduleQuietFinish = () => {
          window.clearTimeout(quietTimer);
          if (!fontsDone) return;
          quietTimer = window.setTimeout(() => {
            if (isAborted()) return;
            recheckTarget();
            finish();
          }, 220);
        };

        const scheduleRecheck = () => {
          if (isAborted()) return;
          window.cancelAnimationFrame(adjustRaf);
          adjustRaf = window.requestAnimationFrame(() => {
            if (isAborted()) return;
            adjustRaf = window.requestAnimationFrame(() => {
              if (isAborted()) return;
              const opened = recheckTarget();
              if (opened) {
                scheduleRecheck();
                return;
              }
              scheduleQuietFinish();
            });
          });
        };

        const marginCard = resolved.scrollTarget.closest<HTMLElement>('.margin-item-positioned');
        if (typeof ResizeObserver === 'function') {
          resizeObserver = new ResizeObserver(() => {
            scheduleRecheck();
          });
          if (proseRef.current) {
            resizeObserver.observe(proseRef.current);
          }
          if (marginCard?.parentElement) {
            resizeObserver.observe(marginCard.parentElement);
          }
        }

        if (marginCard && typeof MutationObserver === 'function') {
          marginObserver = new MutationObserver(() => {
            scheduleRecheck();
          });
          marginObserver.observe(marginCard, {
            attributes: true,
            attributeFilter: ['style']
          });
        }

        maxTimer = window.setTimeout(() => {
          if (isAborted()) return;
          recheckTarget();
          finish();
        }, 1400);

        if (!fontsDone && typeof document.fonts?.ready?.then === 'function') {
          const onFontsReady = () => {
            if (isAborted() || fontsDone) return;
            fontsDone = true;
            window.clearTimeout(fontTimeout);
            scheduleRecheck();
          };
          fontTimeout = window.setTimeout(onFontsReady, 900);
          document.fonts.ready.then(onFontsReady, onFontsReady);
        } else {
          scheduleRecheck();
        }
      };

      raf1 = window.requestAnimationFrame(() => {
        if (isAborted()) return;
        raf2 = window.requestAnimationFrame(() => {
          if (isAborted()) return;
          if (useInstant) {
            runAnchorJump();
          } else {
            timer = window.setTimeout(runAnchorJump, 24);
          }
        });
      });

      return cleanupAll;
    }

    const targetScrollY = pendingScroll.scrollY;
    const useInstantScrollY = Boolean(pendingScroll.instant);
    const guideReturnHref = pendingScroll.guideReturnHref;
    const guideReturnViewportTop = pendingScroll.guideReturnViewportTop;
    const focusGuideLink = Boolean(pendingScroll.focusGuideLink);
    const shouldObserveGuideHeight = isTheoremGuidePageId(activePage.id);
    let focusedGuideLink = false;

    const resolveGuideLink = (): HTMLAnchorElement | null =>
      guideReturnHref ? findGuideLinkByHref(proseRef.current, guideReturnHref) : null;

    const computeRestoreScrollY = (linkEl: HTMLAnchorElement | null): number =>
      linkEl ? getGuideLinkRestoreScrollY(linkEl, guideReturnViewportTop) : targetScrollY;

    const applyGuideLinkFocus = (linkEl: HTMLAnchorElement | null) => {
      if (!focusGuideLink || focusedGuideLink || isAborted() || !linkEl) return;
      if (!isLayoutContainerVisible(linkEl) || linkEl.getClientRects().length === 0) return;
      const activeEl = document.activeElement;
      if (activeEl === linkEl) {
        focusedGuideLink = true;
        return;
      }
      const isBodyOrNone =
        !activeEl ||
        activeEl === document.body ||
        activeEl === document.documentElement;
      const isHiddenActive =
        activeEl instanceof HTMLElement &&
        (!activeEl.isConnected ||
          !isLayoutContainerVisible(activeEl) ||
          activeEl.getClientRects().length === 0);
      const isReturnToastBtn =
        returnToastBtnRef.current !== null && activeEl === returnToastBtnRef.current;
      if (!isBodyOrNone && !isHiddenActive && !isReturnToastBtn) {
        return;
      }
      linkEl.focus({ preventScroll: true });
      focusedGuideLink = true;
    };

    if (guideReturnHref || focusGuideLink) {
      attachInteractionListeners();
    }

    raf1 = window.requestAnimationFrame(() => {
      if (isAborted()) return;
      raf2 = window.requestAnimationFrame(() => {
        if (isAborted()) return;
        if (!useInstantScrollY) {
          timer = window.setTimeout(() => {
            if (isAborted()) return;
            const linkEl = resolveGuideLink();
            scrollWindowTo(computeRestoreScrollY(linkEl), false);
            applyGuideLinkFocus(linkEl);
            finish();
          }, 40);
          return;
        }

        const initialLinkEl = resolveGuideLink();
        const initialTargetY = computeRestoreScrollY(initialLinkEl);
        scrollWindowTo(initialTargetY, true);
        applyGuideLinkFocus(initialLinkEl);
        if (
          !shouldObserveGuideHeight ||
          initialTargetY <= 0 ||
          Math.abs(window.scrollY - initialTargetY) <= 4 ||
          typeof ResizeObserver !== 'function' ||
          !proseRef.current
        ) {
          finish();
          return;
        }

        attachInteractionListeners();

        let maxTimer = 0;
        let adjustRaf = 0;
        let resizeObserver: ResizeObserver | undefined;

        const stopScrollYSettle = () => {
          window.clearTimeout(maxTimer);
          window.cancelAnimationFrame(adjustRaf);
          resizeObserver?.disconnect();
          resizeObserver = undefined;
        };
        settleCleanup = stopScrollYSettle;

        const tryRestoreScrollY = () => {
          if (isAborted()) return;
          const linkEl = resolveGuideLink();
          const nextTargetY = computeRestoreScrollY(linkEl);
          scrollWindowTo(nextTargetY, true);
          applyGuideLinkFocus(linkEl);
          if (Math.abs(window.scrollY - nextTargetY) <= 4) {
            finish();
          }
        };

        resizeObserver = new ResizeObserver(() => {
          if (isAborted()) return;
          window.cancelAnimationFrame(adjustRaf);
          adjustRaf = window.requestAnimationFrame(tryRestoreScrollY);
        });
        resizeObserver.observe(proseRef.current);

        maxTimer = window.setTimeout(() => {
          if (isAborted()) return;
          const linkEl = resolveGuideLink();
          scrollWindowTo(computeRestoreScrollY(linkEl), true);
          applyGuideLinkFocus(linkEl);
          finish();
        }, 600);
      });
    });

    return cleanupAll;
  }, [
    pendingScroll,
    activePage.id,
    isPageContentReady,
    flashHighlight,
    endCitationSession,
    ensureCitationSession
  ]);

  const handleNavigatePage = useCallback(
    (
      pageId: string,
      anchorId?: string,
      recordReturn = false,
      targetDesc?: string,
      originMeta?: NavigationOriginMeta
    ) => {
      const targetPage = Object.prototype.hasOwnProperty.call(BOOK_PAGE_MAP, pageId)
        ? BOOK_PAGE_MAP[pageId]
        : (BOOK_PAGE_MAP[DEFAULT_HOME_PAGE_ID] ?? BOOK_PAGES[0]);
      const nextPageId = targetPage.id;

      clearShareQueryParams();

      const isCitationToBib =
        nextPageId === 'bibliography' &&
        Boolean(anchorId?.startsWith('bib-')) &&
        Boolean(originMeta?.citationId);

      if (isCitationToBib && originMeta?.citationId && anchorId) {
        setActiveBibOrigin({
          bibId: originMeta.bibTargetId ?? anchorId,
          citationId: originMeta.citationId,
          pageId: activePage.id
        });
      } else {
        setActiveBibOrigin(null);
      }

      const isCrossPage = nextPageId !== activePage.id;
      const isItemJump = Boolean(anchorId && isValidItemAnchorForPage(nextPageId, anchorId));

      if (recordReturn && (isCrossPage || anchorId || window.scrollY > 120)) {
        const activeSec = activePage.sections.find((s) => s.id === resolvedActiveSectionId);
        const fromLabel = activeSec
          ? /^[0-9A-Z]+\.[0-9]+$/.test(activeSec.label)
            ? `${activePage.label} §${activeSec.label}`
            : `${activePage.label} ${activeSec.label}`
          : activePage.label;

        const isFromGuide = isTheoremGuidePageId(activePage.id);
        let guideReturnHref: string | undefined;
        let guideReturnViewportTop: number | undefined;
        if (isFromGuide && !isCitationToBib && anchorId && isItemJump) {
          const candidateHref = buildItemRelativeHref(nextPageId, anchorId);
          const originLink = findGuideLinkByHref(proseRef.current, candidateHref, true);
          if (originLink) {
            guideReturnHref = candidateHref;
            guideReturnViewportTop = originLink.getBoundingClientRect().top;
          }
        }

        const nextReturnBase: ReturnLocationBase = {
          pageId: activePage.id,
          label: fromLabel,
          scrollY: window.scrollY,
          anchorId: isCitationToBib ? originMeta?.citationId : undefined,
          guideReturnHref,
          guideReturnViewportTop,
          targetLabel: targetDesc ?? targetPage.label,
          kind: isCitationToBib ? 'prose-to-bib' : isFromGuide ? 'guide' : 'reading'
        };

        setReturnLocation((prev) => {
          const previousGuideReturn = getPreservedPreviousGuideReturn(
            prev,
            activePage.id,
            targetPage,
            isCitationToBib
          );
          return previousGuideReturn
            ? { ...nextReturnBase, previousGuideReturn }
            : nextReturnBase;
        });
      } else if (!recordReturn) {
        setReturnLocation(null);
      }

      if (isCrossPage) {
        if (isTheoremGuidePageId(nextPageId) && anchorId && isItemJump) {
          setGuideInitialItem({ pageId: nextPageId, itemId: anchorId });
        } else {
          setGuideInitialItem(null);
        }
        setLoadStatus((prev) => (prev?.error ? null : prev));
        setActivePageId(nextPageId);
      } else if (isTheoremGuidePageId(nextPageId)) {
        setGuideInitialItem(
          anchorId && isItemJump ? { pageId: nextPageId, itemId: anchorId } : null
        );
      }

      const shouldHighlight = Boolean(
        anchorId && (anchorId.startsWith('cit-') || anchorId.startsWith('bib-') || isItemJump)
      );

      setPendingScroll(
        anchorId
          ? {
              kind: 'anchor',
              pageId: nextPageId,
              anchorId,
              instant: isCrossPage,
              highlight: shouldHighlight,
              focusTarget: isItemJump,
              requestId: nextScrollRequestId()
            }
          : {
              kind: 'top',
              pageId: nextPageId,
              instant: isCrossPage,
              requestId: nextScrollRequestId()
            }
      );
    },
    [activePage, nextScrollRequestId, resolvedActiveSectionId]
  );

  const handleNavigateFromBibliography = useCallback(
    (entry: BibBacklinkEntry, bibKey?: string, focusTarget?: boolean) => {
      const targetPage = BOOK_PAGE_MAP[entry.pageId];
      if (!targetPage || !isPublicStatus(targetPage.status)) {
        return;
      }

      clearShareQueryParams();

      setActiveBibOrigin({
        bibId: entry.bibId,
        citationId: entry.id,
        pageId: entry.pageId
      });

      setReturnLocation({
        pageId: 'bibliography',
        label: bibKey ?? entry.citeText ?? '',
        scrollY: window.scrollY,
        anchorId: entry.bibId,
        targetLabel: targetPage.label,
        kind: 'bibliography'
      });

      const isCrossPage = targetPage.id !== activePage.id;
      if (isCrossPage) {
        setGuideInitialItem(null);
        setLoadStatus((prev) => (prev?.error ? null : prev));
        setActivePageId(targetPage.id);
      }

      setPendingScroll({
        kind: 'anchor',
        pageId: targetPage.id,
        anchorId: entry.id,
        instant: isCrossPage,
        highlight: true,
        focusTarget: Boolean(focusTarget),
        requestId: nextScrollRequestId()
      });
    },
    [activePage.id, nextScrollRequestId]
  );

  const handleSelectSection = useCallback(
    (pageId: string, sectionId: string) => {
      clearShareQueryParams();
      setPendingScroll({
        kind: 'anchor',
        pageId,
        anchorId: sectionId,
        instant: pageId !== activePage.id,
        requestId: nextScrollRequestId()
      });
    },
    [activePage.id, nextScrollRequestId]
  );

  const handleNavigateSource = useCallback(
    (ref: PrerequisiteSourceRef) => {
      handleNavigatePage(ref.pageId, ref.anchorId, true, ref.label);
    },
    [handleNavigatePage]
  );

  const handleReturnToReading = useCallback(
    (e: ReactMouseEvent<HTMLButtonElement>) => {
      if (!returnLocation) return;
      const saved = returnLocation;
      const nextReturnLocation =
        saved.previousGuideReturn &&
        saved.kind === 'guide' &&
        isTheoremGuidePageId(saved.pageId) &&
        saved.previousGuideReturn.kind === 'guide' &&
        isTheoremGuidePageId(saved.previousGuideReturn.pageId) &&
        saved.previousGuideReturn.pageId !== saved.pageId
          ? saved.previousGuideReturn
          : null;
      setReturnLocation(nextReturnLocation);
      if (nextReturnLocation && e.detail > 0) {
        e.currentTarget.blur();
      }
      clearShareQueryParams();

      const isCrossPage = saved.pageId !== activePage.id;
      if (isCrossPage) {
        setGuideInitialItem(null);
        setLoadStatus((prev) => (prev?.error ? null : prev));
        setActivePageId(saved.pageId);
      } else if (saved.kind === 'guide') {
        setGuideInitialItem(null);
      }

      if (saved.anchorId) {
        const focusTarget = saved.anchorId.startsWith('cit-') && e.detail === 0;
        setPendingScroll({
          kind: 'anchor',
          pageId: saved.pageId,
          anchorId: saved.anchorId,
          instant: isCrossPage,
          highlight: saved.anchorId.startsWith('cit-') || saved.anchorId.startsWith('bib-'),
          focusTarget,
          requestId: nextScrollRequestId()
        });
      } else {
        const isGuideLinkReturn = saved.kind === 'guide' && Boolean(saved.guideReturnHref);
        setPendingScroll({
          kind: 'scrollY',
          pageId: saved.pageId,
          scrollY: saved.scrollY,
          instant: isCrossPage,
          guideReturnHref: isGuideLinkReturn ? saved.guideReturnHref : undefined,
          guideReturnViewportTop: isGuideLinkReturn ? saved.guideReturnViewportTop : undefined,
          focusGuideLink: isGuideLinkReturn && e.detail === 0,
          requestId: nextScrollRequestId()
        });
      }
    },
    [activePage.id, nextScrollRequestId, returnLocation]
  );

  const handleRetryLoad = useCallback(() => {
    setLoadStatus(null);
    setReloadToken((prev) => prev + 1);
  }, []);

  const currentSectionTitle = sectionTitlesMap[resolvedActiveSectionId];

  const headerChapterLabel = useMemo(() => {
    const plainTitle = activePage.title.replace(/\$([^$]+)\$/g, '$1').trim();
    const displayTitle = plainTitle.length <= 24 ? plainTitle : activePage.tocTitle.trim();
    if (!displayTitle || displayTitle === activePage.label) {
      return activePage.label;
    }
    if (displayTitle.startsWith(activePage.label)) {
      return displayTitle;
    }
    return `${activePage.label} ${displayTitle}`;
  }, [activePage]);

  const autoExpandAnchor = useMemo<AutoExpandAnchorRequest | null>(() => {
    if (pendingScroll?.kind === 'anchor' && pendingScroll.pageId === hydratedActivePage.id) {
      return { anchorId: pendingScroll.anchorId, token: pendingScroll.requestId };
    }
    return null;
  }, [pendingScroll, hydratedActivePage.id]);

  const isActiveGuidePage = isTheoremGuidePageId(activePage.id);
  const activeGuideInitialItemId =
    guideInitialItem && guideInitialItem.pageId === hydratedActivePage.id
      ? guideInitialItem.itemId
      : undefined;

  return (
    <>
      <Header
        siteTitle={siteConfig.siteTitle}
        chapterLabel={headerChapterLabel}
        sectionTitle={currentSectionTitle}
        activePage={activePage}
        activeSection={activeSection}
        theme={theme}
        fontSize={fontSize}
        onToggleTheme={toggleTheme}
        onChangeFontSize={setFontSize}
        onOpenMobileDrawer={() => setMobileDrawerOpen((prev) => !prev)}
        onSelectHomeChapter={() => handleNavigatePage(DEFAULT_HOME_PAGE_ID)}
      />

      <div className={`app-shell${tocCollapsed ? ' toc-collapsed' : ''}`}>
        <LeftTocSidebar
          pages={BOOK_PAGES}
          activePageId={activePage.id}
          activeSectionId={resolvedActiveSectionId}
          collapsed={tocCollapsed}
          mobileDrawerOpen={mobileDrawerOpen}
          onSelectPage={(id) => handleNavigatePage(id)}
          onSelectSection={handleSelectSection}
          onToggleCollapse={() => setTocCollapsed((prev) => !prev)}
          onCloseMobileDrawer={() => setMobileDrawerOpen(false)}
        />

        <main className="main-workspace">
          {isPageContentReady ? (
            <PageFiguresProvider figures={resolvedContent?.figures}>
              <BookPageView
                key={hydratedActivePage.id}
                page={hydratedActivePage}
                proseRef={proseRef}
                guideComponent={resolvedContent?.Guide}
                guideInitialItemId={activeGuideInitialItemId}
                bibBacklinks={isBibliographyPage ? bibBacklinks : undefined}
                activeBibOrigin={isBibliographyPage ? activeBibOrigin : null}
                autoExpandAnchor={autoExpandAnchor}
                onNavigatePage={handleNavigatePage}
                onNavigateSource={handleNavigateSource}
                onNavigateFromBibliography={handleNavigateFromBibliography}
              />
            </PageFiguresProvider>
          ) : (
            <div className={`tufte-grid${isActiveGuidePage ? ' is-single-column' : ''}`}>
              <div className="prose-column">
                <div
                  className="draft-chapter-card"
                  role={isActivePageError ? 'alert' : 'status'}
                  aria-live="polite"
                >
                  <p style={{ marginTop: 0, fontWeight: 700, marginBottom: isActivePageError ? 12 : 0 }}>
                    {isActivePageError
                      ? `${activePage.label}の読み込みに失敗しました。`
                      : `${activePage.label}を読み込んでいます…`}
                  </p>
                  {isActivePageError && (
                    <>
                      <p style={{ color: 'var(--text-sub)', marginTop: 0, marginBottom: 16 }}>
                        通信状況をご確認のうえ、再読み込みしてください。
                      </p>
                      <button type="button" className="btn-primary" onClick={handleRetryLoad}>
                        再読み込み
                      </button>
                    </>
                  )}
                </div>
              </div>
              {!isActiveGuidePage && <aside className="margin-column" aria-hidden="true" />}
            </div>
          )}
        </main>
      </div>

      {returnLocation && (
        <div
          className="return-toast"
          role="status"
          aria-live="polite"
          data-return-kind={returnLocation.kind}
        >
          <button
            ref={returnToastBtnRef}
            type="button"
            className="return-toast-btn"
            onClick={handleReturnToReading}
          >
            {returnLocation.kind === 'bibliography'
              ? returnLocation.label
                ? `↩ 参考文献へ戻る（${returnLocation.label}）`
                : '↩ 参考文献へ戻る'
              : returnLocation.kind === 'prose-to-bib'
                ? `↩ 本文へ戻る（${returnLocation.label}）`
                : returnLocation.kind === 'guide'
                  ? `↩ ${returnLocation.label}へ戻る`
                  : `↩ 読んでいた箇所（${returnLocation.label}）へ戻る`}
          </button>
          <button
            type="button"
            className="return-toast-close"
            onClick={() => setReturnLocation(null)}
            aria-label="戻るボタンを閉じる"
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}

export default App;
