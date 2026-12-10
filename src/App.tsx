import { useCallback, useEffect, useMemo, useState } from 'react';
import { Chapter02Page } from './components/Chapter02Page';
import { Header } from './components/Header';
import { LeftTocSidebar } from './components/LeftTocSidebar';
import { RightWorkbench } from './components/RightWorkbench';
import { siteConfig } from './config/siteConfig';
import { CHAPTERS } from './data/chapters';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';
import type { FontSizeScale, WorkbenchTab } from './types/content';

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

function getInitialSplitOpen(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(siteConfig.storageKeys.splitOpen);
    if (saved === 'false') return false;
  } catch {
    // ignore storage errors
  }
  return true;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeChapterId, setActiveChapterId] = useState<string>('ch02');
  const [fontSize, setFontSize] = useState<FontSizeScale>(getInitialFontSize);
  const [splitOpen, setSplitOpen] = useState<boolean>(getInitialSplitOpen);
  const [tocDrawerOpen, setTocDrawerOpen] = useState<boolean>(false);
  const [mobileWbOpen, setMobileWbOpen] = useState<boolean>(false);
  const [workbenchTab, setWorkbenchTab] = useState<WorkbenchTab>('figures');
  const [highlightedTargetId, setHighlightedTargetId] = useState<string | null>(null);

  const activeChapter = useMemo(
    () => CHAPTERS.find((c) => c.id === activeChapterId) ?? CHAPTERS[1],
    [activeChapterId]
  );

  const sectionIds = useMemo(
    () => activeChapter.sections.map((s) => s.id),
    [activeChapter]
  );

  const sectionTitlesMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const s of activeChapter.sections) {
      map[s.id] = `${s.label} ${s.title}`;
    }
    return map;
  }, [activeChapter]);

  const { activeSectionId, progressPercent } = useScrollSpy(
    sectionIds,
    activeChapterId === 'ch02'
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
      window.localStorage.setItem(siteConfig.storageKeys.splitOpen, String(splitOpen));
    } catch {
      // ignore storage errors
    }
  }, [splitOpen]);

  const handleSelectChapter = useCallback((chapterId: string) => {
    setActiveChapterId(chapterId);
    setHighlightedTargetId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenWorkbenchTarget = useCallback((tab: WorkbenchTab, targetId: string) => {
    setSplitOpen(true);
    setWorkbenchTab(tab);
    setHighlightedTargetId(targetId);
    if (window.innerWidth < 900) {
      setMobileWbOpen(true);
    }
  }, []);

  const currentSectionTitle = sectionTitlesMap[activeSectionId];
  const isChapter02 = activeChapterId === 'ch02';

  return (
    <>
      <Header
        siteTitle={siteConfig.siteTitle}
        chapterLabel={`第${activeChapter.number}章 ${activeChapter.title}`}
        sectionTitle={isChapter02 ? currentSectionTitle : undefined}
        progressPercent={isChapter02 ? progressPercent : 0}
        theme={theme}
        fontSize={fontSize}
        splitOpen={splitOpen}
        onToggleTheme={toggleTheme}
        onChangeFontSize={setFontSize}
        onToggleSplit={() => setSplitOpen((prev) => !prev)}
        onOpenTocDrawer={() => setTocDrawerOpen((prev) => !prev)}
        onSelectHomeChapter={() => handleSelectChapter('ch02')}
      />

      <LeftTocSidebar
        chapters={CHAPTERS}
        activeChapterId={activeChapterId}
        activeSectionId={activeSectionId}
        open={tocDrawerOpen}
        onSelectChapter={handleSelectChapter}
        onClose={() => setTocDrawerOpen(false)}
      />

      <div className={`split-shell${isChapter02 && splitOpen ? ' is-split' : ' is-single'}`}>
        <main className="reading-pane">
          {isChapter02 ? (
            <Chapter02Page onOpenWorkbenchTarget={handleOpenWorkbenchTarget} />
          ) : (
            <article className="prose-column">
              <header className="chapter-header">
                <p className="chapter-eyebrow">第 {activeChapter.number} 章</p>
                <h1 className="chapter-title">{activeChapter.title}</h1>
                <p className="chapter-lead">{activeChapter.subtitle}</p>
              </header>

              <div className="draft-chapter-card">
                <p style={{ marginTop: 0, fontWeight: 700 }}>
                  この章は現在「{activeChapter.status === 'draft' ? '執筆中' : '公開準備中'}」です。
                </p>
                <p style={{ color: 'var(--text-sub)' }}>
                  現在のプロトタイプでは、第2章「リーマンの関数等式と完備化ゼータ関数」の見開き2段組レイアウト、折りたたみ詳細計算、前提知識展開、および対話型図解（図 2.1・図 2.2）を体験いただけます。
                </p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => handleSelectChapter('ch02')}
                >
                  第2章のサンプルページへ戻る
                </button>
              </div>
            </article>
          )}
        </main>

        {isChapter02 && splitOpen && (
          <RightWorkbench
            activeTab={workbenchTab}
            highlightedTargetId={highlightedTargetId}
            activeSectionId={activeSectionId}
            mobileOpen={mobileWbOpen}
            onChangeTab={(tab) => {
              setWorkbenchTab(tab);
              setHighlightedTargetId(null);
            }}
            onCloseMobile={() => setMobileWbOpen(false)}
          />
        )}
      </div>

      {isChapter02 && !mobileWbOpen && (
        <button
          type="button"
          className="wb-mobile-fab"
          onClick={() => {
            setSplitOpen(true);
            setMobileWbOpen(true);
          }}
        >
          図解・補足を開く
        </button>
      )}
    </>
  );
}

export default App;
