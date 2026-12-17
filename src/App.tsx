import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookPageView } from './components/BookPageView';
import { Header } from './components/Header';
import { LeftTocSidebar } from './components/LeftTocSidebar';
import { PageFiguresProvider } from './components/MarkdownRenderer';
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
import { isPublicStatus } from './utils/pageStatus';
import {
  clearShareQueryParams,
  parseInitialShareTarget
} from './utils/shareLink';

interface ReturnLocationState {
  pageId: string;
  label: string;
  scrollY: number;
  targetLabel: string;
}

type PendingScrollAction =
  | { kind: 'top'; pageId: string; instant?: boolean }
  | { kind: 'anchor'; pageId: string; anchorId: string; instant?: boolean }
  | { kind: 'scrollY'; pageId: string; scrollY: number };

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
  window.scrollTo(0, clampedTop);
  root.style.scrollBehavior = prevBehavior;
}

function scrollToAnchorElement(target: HTMLElement, instant: boolean): void {
  if (target instanceof HTMLDetailsElement) {
    target.open = true;
  }
  const offset = getFixedHeaderOffset();
  const targetTop = target.getBoundingClientRect().top + window.scrollY - offset;
  scrollWindowTo(targetTop, instant);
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
  const [reloadToken, setReloadToken] = useState<number>(0);
  const [pendingScroll, setPendingScroll] = useState<PendingScrollAction | null>(() =>
    initialShareTarget.sectionId
      ? {
          kind: 'anchor',
          pageId: initialShareTarget.pageId,
          anchorId: initialShareTarget.sectionId,
          instant: true
        }
      : null
  );
  const [loadStatus, setLoadStatus] = useState<{ pageId: string; error: boolean } | null>(null);

  const proseRef = useRef<HTMLElement>(null);

  const activePage = useMemo(
    () =>
      Object.prototype.hasOwnProperty.call(BOOK_PAGE_MAP, activePageId)
        ? BOOK_PAGE_MAP[activePageId]
        : (BOOK_PAGE_MAP[DEFAULT_HOME_PAGE_ID] ?? BOOK_PAGES[0]),
    [activePageId]
  );
  const isActivePagePublic = isPublicStatus(activePage.status);

  const resolvedContent = isActivePagePublic ? getLoadedBookPageContent(activePage.id) : undefined;
  const isActivePageError =
    isActivePagePublic &&
    !resolvedContent &&
    loadStatus?.pageId === activePage.id &&
    loadStatus.error;
  const isPageContentReady = !isActivePagePublic || Boolean(resolvedContent);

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
    let raf3 = 0;
    let timer = 0;
    let fontTimeout = 0;
    let removeInteractionListeners: (() => void) | undefined;

    const finish = () => {
      if (cancelled) return;
      removeInteractionListeners?.();
      removeInteractionListeners = undefined;
      setPendingScroll(null);
    };

    if (pendingScroll.kind === 'anchor' && pendingScroll.instant) {
      const { anchorId } = pendingScroll;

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

      raf1 = window.requestAnimationFrame(() => {
        if (cancelled) return;
        raf2 = window.requestAnimationFrame(() => {
          if (cancelled) return;
          const target = document.getElementById(anchorId);
          if (!target) {
            scrollWindowTo(0, true);
            finish();
            return;
          }

          scrollToAnchorElement(target, true);
          attachInteractionListeners();

          const settleAfterFonts = () => {
            if (cancelled || userInteracted) return;
            raf3 = window.requestAnimationFrame(() => {
              if (cancelled || userInteracted) return;
              const freshTarget = document.getElementById(anchorId);
              if (freshTarget) {
                const drift = Math.abs(
                  freshTarget.getBoundingClientRect().top - getFixedHeaderOffset()
                );
                if (drift > 4) {
                  scrollToAnchorElement(freshTarget, true);
                }
              }
              finish();
            });
          };

          if (typeof document.fonts?.ready?.then === 'function') {
            let settled = false;
            const doneOnce = () => {
              if (settled) return;
              settled = true;
              window.clearTimeout(fontTimeout);
              settleAfterFonts();
            };
            fontTimeout = window.setTimeout(doneOnce, 800);
            document.fonts.ready.then(doneOnce, doneOnce);
          } else {
            timer = window.setTimeout(settleAfterFonts, 80);
          }
        });
      });

      return () => {
        cancelled = true;
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
        window.cancelAnimationFrame(raf3);
        window.clearTimeout(timer);
        window.clearTimeout(fontTimeout);
        removeInteractionListeners?.();
      };
    }

    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        timer = window.setTimeout(() => {
          if (cancelled) return;
          if (pendingScroll.kind === 'anchor') {
            const target = document.getElementById(pendingScroll.anchorId);
            if (target) {
              scrollToAnchorElement(target, false);
            } else {
              scrollWindowTo(0, false);
            }
          } else {
            scrollWindowTo(pendingScroll.scrollY, false);
          }
          setPendingScroll(null);
        }, 40);
      });
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.cancelAnimationFrame(raf3);
      window.clearTimeout(timer);
      window.clearTimeout(fontTimeout);
      removeInteractionListeners?.();
    };
  }, [pendingScroll, activePage.id, isPageContentReady]);

  const handleNavigatePage = useCallback(
    (
      pageId: string,
      anchorId?: string,
      recordReturn = false,
      targetDesc?: string
    ) => {
      const targetPage = Object.prototype.hasOwnProperty.call(BOOK_PAGE_MAP, pageId)
        ? BOOK_PAGE_MAP[pageId]
        : (BOOK_PAGE_MAP[DEFAULT_HOME_PAGE_ID] ?? BOOK_PAGES[0]);
      const nextPageId = targetPage.id;

      clearShareQueryParams();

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
          targetLabel: targetDesc ?? targetPage.label
        });
      } else if (!recordReturn) {
        setReturnLocation(null);
      }

      if (nextPageId !== activePage.id) {
        setLoadStatus((prev) => (prev?.error ? null : prev));
        setActivePageId(nextPageId);
      }

      setPendingScroll(
        anchorId
          ? { kind: 'anchor', pageId: nextPageId, anchorId }
          : { kind: 'top', pageId: nextPageId }
      );
    },
    [activePage, resolvedActiveSectionId]
  );

  const handleSelectSection = useCallback((pageId: string, sectionId: string) => {
    clearShareQueryParams();
    setPendingScroll({ kind: 'anchor', pageId, anchorId: sectionId });
  }, []);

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

    if (saved.pageId !== activePage.id) {
      setLoadStatus((prev) => (prev?.error ? null : prev));
      setActivePageId(saved.pageId);
    }

    setPendingScroll({
      kind: 'scrollY',
      pageId: saved.pageId,
      scrollY: saved.scrollY
    });
  }, [activePage.id, returnLocation]);

  const handleRetryLoad = useCallback(() => {
    setLoadStatus(null);
    setReloadToken((prev) => prev + 1);
  }, []);

  const currentSectionTitle = sectionTitlesMap[resolvedActiveSectionId];

  const headerChapterLabel = useMemo(() => {
    const plainTitle = activePage.title.replace(/\$([^$]+)\$/g, '$1');
    return plainTitle.length <= 24 ? `${activePage.label} ${plainTitle}` : `${activePage.label} ${activePage.tocTitle}`;
  }, [activePage]);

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
                page={hydratedActivePage}
                proseRef={proseRef}
                onNavigatePage={handleNavigatePage}
                onNavigateSource={handleNavigateSource}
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
        <div className="return-toast" role="status" aria-live="polite">
          <button
            type="button"
            className="return-toast-btn"
            onClick={handleReturnToReading}
          >
            ↩ 読んでいた箇所（{returnLocation.label}）へ戻る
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
