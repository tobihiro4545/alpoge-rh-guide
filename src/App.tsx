import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chapter02Page } from './components/Chapter02Page';
import { FeedbackHelpModal } from './components/FeedbackHelpModal';
import { FeedbackModal } from './components/FeedbackModal';
import { Header } from './components/Header';
import { LeftTocSidebar } from './components/LeftTocSidebar';
import type { CommentLaunchPayload } from './components/MathBlocks';
import { SelectionFeedbackButton } from './components/SelectionFeedbackButton';
import { siteConfig } from './config/siteConfig';
import { CHAPTERS } from './data/chapters';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTextSelection } from './hooks/useTextSelection';
import { useTheme } from './hooks/useTheme';
import type { FeedbackTarget } from './types/content';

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
  const [activeChapterId, setActiveChapterId] = useState<string>('ch02');
  const [tocCollapsed, setTocCollapsed] = useState<boolean>(getInitialTocCollapsed);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [feedbackTarget, setFeedbackTarget] = useState<FeedbackTarget | null>(null);
  const [helpOpen, setHelpOpen] = useState<boolean>(false);

  const proseRef = useRef<HTMLElement>(null);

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

  const chapterContext = useMemo(
    () => ({
      chapterId: activeChapter.id,
      chapterTitle: `第${activeChapter.number}章 ${activeChapter.title}`,
      sectionTitles: sectionTitlesMap
    }),
    [activeChapter, sectionTitlesMap]
  );

  const { selectionState, clearSelection } = useTextSelection(
    proseRef,
    chapterContext,
    Boolean(feedbackTarget) || helpOpen
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(siteConfig.storageKeys.tocCollapsed, String(tocCollapsed));
    } catch {
      // ignore storage errors
    }
  }, [tocCollapsed]);

  const handleSelectChapter = useCallback((chapterId: string) => {
    setActiveChapterId(chapterId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRequestBlockComment = useCallback(
    (payload: CommentLaunchPayload) => {
      setFeedbackTarget({
        quotedText: payload.excerpt,
        chapterId: activeChapter.id,
        chapterTitle: `第${activeChapter.number}章 ${activeChapter.title}`,
        sectionId: payload.sectionId,
        sectionTitle: sectionTitlesMap[payload.sectionId] ?? payload.sectionId,
        blockId: payload.blockId,
        blockLabel: payload.blockLabel,
        pageUrl: window.location.href
      });
    },
    [activeChapter, sectionTitlesMap]
  );

  const currentSectionTitle = sectionTitlesMap[activeSectionId];

  return (
    <>
      <Header
        siteTitle={siteConfig.siteTitle}
        chapterLabel={`第${activeChapter.number}章 ${activeChapter.title}`}
        sectionTitle={activeChapterId === 'ch02' ? currentSectionTitle : undefined}
        progressPercent={activeChapterId === 'ch02' ? progressPercent : 0}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenHelp={() => setHelpOpen(true)}
        onOpenMobileDrawer={() => setMobileDrawerOpen((prev) => !prev)}
        onSelectHomeChapter={() => handleSelectChapter('ch02')}
      />

      <div className={`app-shell${tocCollapsed ? ' toc-collapsed' : ''}`}>
        <LeftTocSidebar
          chapters={CHAPTERS}
          activeChapterId={activeChapterId}
          activeSectionId={activeSectionId}
          collapsed={tocCollapsed}
          mobileDrawerOpen={mobileDrawerOpen}
          onSelectChapter={handleSelectChapter}
          onToggleCollapse={() => setTocCollapsed((prev) => !prev)}
          onCloseMobileDrawer={() => setMobileDrawerOpen(false)}
        />

        <main className="main-workspace">
          {activeChapterId === 'ch02' ? (
            <Chapter02Page proseRef={proseRef} onRequestComment={handleRequestBlockComment} />
          ) : (
            <article ref={proseRef} className="prose-column" style={{ width: '100%' }}>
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
                  現在のプロトタイプでは、第2章「リーマンの関数等式と完備化ゼータ関数」の完全な解説ページ、折りたたみ式詳細計算、前提知識展開ボックス、右マージンノート、対話型複素平面、および非公開コメント送信機能を体験いただけます。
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
      </div>

      {selectionState && (
        <SelectionFeedbackButton
          x={selectionState.x}
          y={selectionState.y}
          onClick={() => {
            setFeedbackTarget(selectionState.target);
            clearSelection();
          }}
        />
      )}

      {feedbackTarget && (
        <FeedbackModal target={feedbackTarget} onClose={() => setFeedbackTarget(null)} />
      )}

      {helpOpen && <FeedbackHelpModal onClose={() => setHelpOpen(false)} />}
    </>
  );
}

export default App;
