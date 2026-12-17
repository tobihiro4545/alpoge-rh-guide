import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  loadBookPageContent
} from './data/bookCatalog';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';
import type {
  BookPageNavItem,
  FontSizeScale,
  PrerequisiteSourceRef
} from './types/content';
import type { BibBacklinkEntry, BibBacklinksMap } from './utils/citationBacklinks';
import { isPublicStatus } from './utils/pageStatus';
import {
  clearShareQueryParams,
  parseInitialShareTarget
} from './utils/shareLink';

type ReturnToastKind = 'reading' | 'prose-to-bib' | 'bibliography';

interface ReturnLocationState {
  pageId: string;
  label: string;
  scrollY: number;
  anchorId?: string;
  targetLabel: string;
  kind: ReturnToastKind;
}

type PendingScrollAction =
  | { kind: 'top'; pageId: string; instant?: boolean; requestId: number }
  | {
      kind: 'anchor';
      pageId: string;
      anchorId: string;
      instant?: boolean;
      highlight?: boolean;
      requestId: number;
    }
  | { kind: 'scrollY'; pageId: string; scrollY: number; instant?: boolean; requestId: number };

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
  highlightKind: 'citation' | 'bib' | 'none';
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

function getFixedHeaderOffset(): number {
  const headerEl = document.querySelector<HTMLElement>('.site-header');
  const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 56;
  return Math.round(headerHeight) + 24;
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
        requestId: 1
      };
    }
    return null;
  });
  const [loadStatus, setLoadStatus] = useState<{ pageId: string; error: boolean } | null>(null);

  const proseRef = useRef<HTMLElement>(null);
  const highlightCleanupRef = useRef<(() => void) | null>(null);

  const flashHighlight = useCallback(
    (target: HTMLElement, kind: ResolvedAnchorTarget['highlightKind']) => {
      if (kind === 'none') return;
      highlightCleanupRef.current?.();
      highlightCleanupRef.current = null;

      const cls = kind === 'citation' ? 'is-citation-highlight' : 'is-bib-entry-highlight';
      target.classList.remove(cls);
      void target.offsetWidth;
      target.classList.add(cls);
      target.setAttribute('data-citation-highlighted', 'true');

      const timeoutId = window.setTimeout(() => {
        target.classList.remove(cls);
        target.removeAttribute('data-citation-highlighted');
        highlightCleanupRef.current = null;
      }, 2800);

      highlightCleanupRef.current = () => {
        window.clearTimeout(timeoutId);
        target.classList.remove(cls);
        target.removeAttribute('data-citation-highlighted');
      };
    },
    []
  );

  useEffect(() => {
    return () => {
      highlightCleanupRef.current?.();
      highlightCleanupRef.current = null;
    };
  }, []);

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
    if (!pendingScroll) return;
    if (pendingScroll.pageId !== activePage.id) {
      setPendingScroll(null);
      return;
    }
    if (!isPageContentReady) return;

    if (pendingScroll.kind === 'top') {
      scrollWindowTo(0, Boolean(pendingScroll.instant));
      setPendingScroll(null);
      return;
    }

    let cancelled = false;
    let userInteracted = false;
    let raf1 = 0;
    let raf2 = 0;
    let timer = 0;
    let settleTimer = 0;
    let fontTimeout = 0;
    let settleCleanup: (() => void) | undefined;
    let removeInteractionListeners: (() => void) | undefined;

    const cleanupAll = () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(timer);
      window.clearTimeout(settleTimer);
      window.clearTimeout(fontTimeout);
      settleCleanup?.();
      settleCleanup = undefined;
      removeInteractionListeners?.();
      removeInteractionListeners = undefined;
    };

    const finish = () => {
      if (cancelled) return;
      settleCleanup?.();
      settleCleanup = undefined;
      removeInteractionListeners?.();
      removeInteractionListeners = undefined;
      setPendingScroll(null);
    };

    const onUserInteract = () => {
      userInteracted = true;
      finish();
    };

    const attachInteractionListeners = () => {
      const events: Array<keyof WindowEventMap> = [
        'wheel',
        'touchstart',
        'pointerdown',
        'keydown'
      ];
      for (const ev of events) {
        window.addEventListener(ev, onUserInteract, { passive: true });
      }
      removeInteractionListeners = () => {
        for (const ev of events) {
          window.removeEventListener(ev, onUserInteract);
        }
      };
    };

    if (pendingScroll.kind === 'anchor') {
      const { anchorId, highlight } = pendingScroll;
      const useInstant = Boolean(pendingScroll.instant);
      let retries = 0;
      let everOpenedDetails = false;
      let prevMarginTop: string | null = null;

      const runAnchorJump = () => {
        if (cancelled || userInteracted) return;
        const resolved = resolveAnchorTargets(anchorId);
        if (!resolved) {
          if (retries < 20) {
            retries += 1;
            raf2 = window.requestAnimationFrame(runAnchorJump);
            return;
          }
          scrollWindowTo(0, useInstant);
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
        if (highlight) {
          flashHighlight(resolved.highlightTarget, resolved.highlightKind);
        }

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
            if (cancelled || userInteracted) return;
            const fresh = resolveAnchorTargets(anchorId);
            if (fresh && fresh.scrollTarget.getClientRects().length > 0) {
              const freshTargetTop = getResolvedTargetTop(fresh);
              if (Math.abs(freshTargetTop - initialTargetTop) > 12) {
                scrollToResolvedTarget(fresh, true);
              }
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

        const recheckTarget = () => {
          if (cancelled || userInteracted) return;
          const fresh = resolveAnchorTargets(anchorId);
          if (!fresh) return;
          openAncestorDetails(fresh.scrollTarget);
          if (fresh.inMarginDesktop && isMarginItemPendingPosition(fresh.scrollTarget)) {
            return;
          }
          if (fresh.scrollTarget.getClientRects().length === 0) {
            return;
          }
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
            scrollToResolvedTarget(fresh, true);
          }
        };

        const scheduleQuietFinish = () => {
          window.clearTimeout(quietTimer);
          if (!fontsDone) return;
          quietTimer = window.setTimeout(() => {
            if (cancelled || userInteracted) return;
            recheckTarget();
            finish();
          }, 220);
        };

        const scheduleRecheck = () => {
          if (cancelled || userInteracted) return;
          window.cancelAnimationFrame(adjustRaf);
          adjustRaf = window.requestAnimationFrame(() => {
            if (cancelled || userInteracted) return;
            adjustRaf = window.requestAnimationFrame(() => {
              if (cancelled || userInteracted) return;
              recheckTarget();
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
          if (cancelled || userInteracted) return;
          recheckTarget();
          finish();
        }, 1400);

        if (!fontsDone && typeof document.fonts?.ready?.then === 'function') {
          const onFontsReady = () => {
            if (cancelled || userInteracted || fontsDone) return;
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
        if (cancelled) return;
        raf2 = window.requestAnimationFrame(() => {
          if (cancelled) return;
          if (useInstant) {
            runAnchorJump();
          } else {
            timer = window.setTimeout(runAnchorJump, 24);
          }
        });
      });

      return cleanupAll;
    }

    raf1 = window.requestAnimationFrame(() => {
      if (cancelled) return;
      raf2 = window.requestAnimationFrame(() => {
        if (cancelled) return;
        if (pendingScroll.instant) {
          scrollWindowTo(pendingScroll.scrollY, true);
          setPendingScroll(null);
        } else {
          timer = window.setTimeout(() => {
            if (cancelled) return;
            scrollWindowTo(pendingScroll.scrollY, false);
            setPendingScroll(null);
          }, 40);
        }
      });
    });

    return cleanupAll;
  }, [pendingScroll, activePage.id, isPageContentReady, flashHighlight]);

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

      if (recordReturn && (nextPageId !== activePage.id || anchorId || window.scrollY > 120)) {
        const activeSec = activePage.sections.find((s) => s.id === resolvedActiveSectionId);
        const fromLabel = activeSec
          ? /^[0-9A-Z]+\.[0-9]+$/.test(activeSec.label)
            ? `${activePage.label} §${activeSec.label}`
            : `${activePage.label} ${activeSec.label}`
          : activePage.label;

        setReturnLocation({
          pageId: activePage.id,
          label: fromLabel,
          scrollY: window.scrollY,
          anchorId: isCitationToBib ? originMeta?.citationId : undefined,
          targetLabel: targetDesc ?? targetPage.label,
          kind: isCitationToBib ? 'prose-to-bib' : 'reading'
        });
      } else if (!recordReturn) {
        setReturnLocation(null);
      }

      const isCrossPage = nextPageId !== activePage.id;
      if (isCrossPage) {
        setLoadStatus((prev) => (prev?.error ? null : prev));
        setActivePageId(nextPageId);
      }

      const shouldHighlight = Boolean(
        anchorId && (anchorId.startsWith('cit-') || anchorId.startsWith('bib-'))
      );

      setPendingScroll(
        anchorId
          ? {
              kind: 'anchor',
              pageId: nextPageId,
              anchorId,
              instant: isCrossPage,
              highlight: shouldHighlight,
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
    (entry: BibBacklinkEntry, bibKey?: string) => {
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
        setLoadStatus((prev) => (prev?.error ? null : prev));
        setActivePageId(targetPage.id);
      }

      setPendingScroll({
        kind: 'anchor',
        pageId: targetPage.id,
        anchorId: entry.id,
        instant: isCrossPage,
        highlight: true,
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

  const handleReturnToReading = useCallback(() => {
    if (!returnLocation) return;
    const saved = returnLocation;
    setReturnLocation(null);
    clearShareQueryParams();

    const isCrossPage = saved.pageId !== activePage.id;
    if (isCrossPage) {
      setLoadStatus((prev) => (prev?.error ? null : prev));
      setActivePageId(saved.pageId);
    }

    if (saved.anchorId) {
      setPendingScroll({
        kind: 'anchor',
        pageId: saved.pageId,
        anchorId: saved.anchorId,
        instant: isCrossPage,
        highlight: saved.anchorId.startsWith('cit-') || saved.anchorId.startsWith('bib-'),
        requestId: nextScrollRequestId()
      });
    } else {
      setPendingScroll({
        kind: 'scrollY',
        pageId: saved.pageId,
        scrollY: saved.scrollY,
        instant: isCrossPage,
        requestId: nextScrollRequestId()
      });
    }
  }, [activePage.id, nextScrollRequestId, returnLocation]);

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
                bibBacklinks={isBibliographyPage ? bibBacklinks : undefined}
                activeBibOrigin={isBibliographyPage ? activeBibOrigin : null}
                autoExpandAnchor={autoExpandAnchor}
                onNavigatePage={handleNavigatePage}
                onNavigateSource={handleNavigateSource}
                onNavigateFromBibliography={handleNavigateFromBibliography}
              />
            </PageFiguresProvider>
          ) : (
            <div className="tufte-grid">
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
              <aside className="margin-column" aria-hidden="true" />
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
