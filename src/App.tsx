import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookPageView } from './components/BookPageView';
import { Header } from './components/Header';
import { LeftTocSidebar } from './components/LeftTocSidebar';
import { siteConfig } from './config/siteConfig';
import { BOOK_PAGES, BOOK_PAGE_MAP } from './data/bookCatalog';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';
import type { FontSizeScale, PrerequisiteSourceRef } from './types/content';

interface ReturnLocationState {
  pageId: string;
  label: string;
  scrollY: number;
  targetLabel: string;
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
  const [activePageId, setActivePageId] = useState<string>('preface');
  const [fontSize, setFontSize] = useState<FontSizeScale>(getInitialFontSize);
  const [tocCollapsed, setTocCollapsed] = useState<boolean>(getInitialTocCollapsed);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [returnLocation, setReturnLocation] = useState<ReturnLocationState | null>(null);

  const proseRef = useRef<HTMLElement>(null);

  const activePage = useMemo(
    () => BOOK_PAGE_MAP[activePageId] ?? BOOK_PAGES[0],
    [activePageId]
  );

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

  const activeSectionId = useScrollSpy(sectionIds, activePage.sections.length > 0);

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

  const scrollToAnchorAfterRender = useCallback((anchorId?: string) => {
    if (!anchorId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.setTimeout(() => {
      const target = document.getElementById(anchorId);
      if (target) {
        if (target instanceof HTMLDetailsElement) {
          target.open = true;
        }
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  }, []);

  const handleNavigatePage = useCallback(
    (
      pageId: string,
      anchorId?: string,
      recordReturn = false,
      targetDesc?: string
    ) => {
      if (recordReturn && (pageId !== activePageId || anchorId || window.scrollY > 120)) {
        const activeSec = activePage.sections.find((s) => s.id === activeSectionId);
        const fromLabel = activeSec
          ? /^[0-9]+\.[0-9]+$/.test(activeSec.label)
            ? `${activePage.label} §${activeSec.label}`
            : `${activePage.label} ${activeSec.label}`
          : activePage.label;

        setReturnLocation({
          pageId: activePageId,
          label: fromLabel,
          scrollY: window.scrollY,
          targetLabel: targetDesc ?? (BOOK_PAGE_MAP[pageId]?.label || pageId)
        });
      } else if (!recordReturn) {
        setReturnLocation(null);
      }

      if (pageId !== activePageId) {
        setActivePageId(pageId);
      }
      scrollToAnchorAfterRender(anchorId);
    },
    [activePage, activePageId, activeSectionId, scrollToAnchorAfterRender]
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

    if (saved.pageId !== activePageId) {
      setActivePageId(saved.pageId);
      window.setTimeout(() => {
        window.scrollTo({ top: saved.scrollY, behavior: 'smooth' });
      }, 80);
      return;
    }

    window.scrollTo({ top: saved.scrollY, behavior: 'smooth' });
  }, [activePageId, returnLocation]);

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
          activePageId={activePageId}
          activeSectionId={activeSectionId}
          collapsed={tocCollapsed}
          mobileDrawerOpen={mobileDrawerOpen}
          onSelectPage={(id) => handleNavigatePage(id)}
          onToggleCollapse={() => setTocCollapsed((prev) => !prev)}
          onCloseMobileDrawer={() => setMobileDrawerOpen(false)}
        />

        <main className="main-workspace">
          <BookPageView
            page={activePage}
            proseRef={proseRef}
            onNavigatePage={handleNavigatePage}
            onNavigateSource={handleNavigateSource}
          />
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
