import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookPageView } from './components/BookPageView';
import { Header } from './components/Header';
import { LeftTocSidebar } from './components/LeftTocSidebar';
import { PageFiguresProvider } from './components/MarkdownRenderer';
import { siteConfig } from './config/siteConfig';
import {
  BOOK_PAGES,
  BOOK_PAGE_MAP,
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

interface ReturnLocationState {
  pageId: string;
  label: string;
  scrollY: number;
  targetLabel: string;
}

type PendingScrollAction =
  | { kind: 'top'; pageId: string }
  | { kind: 'anchor'; pageId: string; anchorId: string }
  | { kind: 'scrollY'; pageId: string; scrollY: number };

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
  const [activePageId, setActivePageId] = useState<string>('preface');
  const [fontSize, setFontSize] = useState<FontSizeScale>(getInitialFontSize);
  const [tocCollapsed, setTocCollapsed] = useState<boolean>(getInitialTocCollapsed);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [returnLocation, setReturnLocation] = useState<ReturnLocationState | null>(null);
  const [reloadToken, setReloadToken] = useState<number>(0);
  const [pendingScroll, setPendingScroll] = useState<PendingScrollAction | null>(null);
  const [loadStatus, setLoadStatus] = useState<{ pageId: string; error: boolean } | null>(null);

  const proseRef = useRef<HTMLElement>(null);

  const activePage = useMemo(
    () => BOOK_PAGE_MAP[activePageId] ?? BOOK_PAGES[0],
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
      const prefix = /^[0-9]+\.[0-9]+$/.test(s.label) ? `§${s.label} ` : '';
      map[s.id] = `${prefix}${s.tocTitle}`;
    }
    return map;
  }, [activePage]);

  const activeSectionId = useScrollSpy(
    sectionIds,
    isPageContentReady && activePage.sections.length > 0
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
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setPendingScroll(null);
      return;
    }

    let raf1 = 0;
    let raf2 = 0;
    let timer = 0;

    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        timer = window.setTimeout(() => {
          if (pendingScroll.kind === 'anchor') {
            const target = document.getElementById(pendingScroll.anchorId);
            if (target) {
              if (target instanceof HTMLDetailsElement) {
                target.open = true;
              }
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          } else {
            window.scrollTo({ top: pendingScroll.scrollY, behavior: 'smooth' });
          }
          setPendingScroll(null);
        }, 40);
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(timer);
    };
  }, [pendingScroll, activePage.id, isPageContentReady]);

  const handleNavigatePage = useCallback(
    (
      pageId: string,
      anchorId?: string,
      recordReturn = false,
      targetDesc?: string
    ) => {
      const targetPage = BOOK_PAGE_MAP[pageId] ?? BOOK_PAGES[0];
      const nextPageId = targetPage.id;

      if (recordReturn && (nextPageId !== activePage.id || anchorId || window.scrollY > 120)) {
        const activeSec = activePage.sections.find((s) => s.id === activeSectionId);
        const fromLabel = activeSec
          ? /^[0-9]+\.[0-9]+$/.test(activeSec.label)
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
    [activePage, activeSectionId]
  );

  const handleSelectSection = useCallback((pageId: string, sectionId: string) => {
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

  const currentSectionTitle = sectionTitlesMap[activeSectionId];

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
        theme={theme}
        fontSize={fontSize}
        onToggleTheme={toggleTheme}
        onChangeFontSize={setFontSize}
        onOpenMobileDrawer={() => setMobileDrawerOpen((prev) => !prev)}
        onSelectHomeChapter={() => handleNavigatePage('preface')}
      />

      <div className={`app-shell${tocCollapsed ? ' toc-collapsed' : ''}`}>
        <LeftTocSidebar
          pages={BOOK_PAGES}
          activePageId={activePage.id}
          activeSectionId={activeSectionId}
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
