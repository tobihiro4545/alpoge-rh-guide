import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chapter02Page } from './components/Chapter02Page';
import { Header } from './components/Header';
import { LeftTocSidebar } from './components/LeftTocSidebar';
import { siteConfig } from './config/siteConfig';
import { CHAPTERS } from './data/chapters';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';
import type { FontSizeScale, PrerequisiteSourceRef } from './types/content';

interface ReturnLocationState {
  chapterId: string;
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
  const [activeChapterId, setActiveChapterId] = useState<string>('ch02');
  const [fontSize, setFontSize] = useState<FontSizeScale>(getInitialFontSize);
  const [tocCollapsed, setTocCollapsed] = useState<boolean>(getInitialTocCollapsed);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [returnLocation, setReturnLocation] = useState<ReturnLocationState | null>(null);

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
      map[s.id] = `§${s.label} ${s.title}`;
    }
    return map;
  }, [activeChapter]);

  const activeSectionId = useScrollSpy(sectionIds, activeChapterId === 'ch02');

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

  const handleSelectChapter = useCallback((chapterId: string) => {
    setActiveChapterId(chapterId);
    setReturnLocation(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateSource = useCallback(
    (ref: PrerequisiteSourceRef) => {
      const activeSec = activeChapter.sections.find((s) => s.id === activeSectionId);
      const fromLabel = activeSec
        ? `第${activeChapter.number}章 §${activeSec.label}`
        : `第${activeChapter.number}章`;

      setReturnLocation({
        chapterId: activeChapterId,
        label: fromLabel,
        scrollY: window.scrollY,
        targetLabel: ref.label
      });

      if (ref.chapterId !== activeChapterId) {
        setActiveChapterId(ref.chapterId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (ref.anchorId) {
        const target = document.getElementById(ref.anchorId);
        if (target) {
          if (target instanceof HTMLDetailsElement) {
            target.open = true;
          }
          window.setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 30);
        }
      }
    },
    [activeChapter, activeChapterId, activeSectionId]
  );

  const handleReturnToReading = useCallback(() => {
    if (!returnLocation) return;
    const saved = returnLocation;
    setReturnLocation(null);

    if (saved.chapterId !== activeChapterId) {
      setActiveChapterId(saved.chapterId);
      window.setTimeout(() => {
        window.scrollTo({ top: saved.scrollY, behavior: 'smooth' });
      }, 60);
      return;
    }

    window.scrollTo({ top: saved.scrollY, behavior: 'smooth' });
  }, [activeChapterId, returnLocation]);

  const currentSectionTitle = sectionTitlesMap[activeSectionId];

  return (
    <>
      <Header
        siteTitle={siteConfig.siteTitle}
        chapterLabel={`第${activeChapter.number}章 ${activeChapter.title}`}
        sectionTitle={activeChapterId === 'ch02' ? currentSectionTitle : undefined}
        theme={theme}
        fontSize={fontSize}
        onToggleTheme={toggleTheme}
        onChangeFontSize={setFontSize}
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
            <Chapter02Page proseRef={proseRef} onNavigateSource={handleNavigateSource} />
          ) : (
            <article ref={proseRef} className="prose-column" style={{ width: '100%' }}>
              <header className="chapter-header">
                <p className="chapter-eyebrow">
                  第{activeChapter.partNumber}部 {activeChapter.partTitle} ／ 第 {activeChapter.number} 章
                </p>
                <h1 className="chapter-title">{activeChapter.title}</h1>
                <p className="chapter-lead">{activeChapter.subtitle}</p>
              </header>

              <div className="draft-chapter-card">
                <p style={{ marginTop: 0, fontWeight: 700 }}>
                  この章は現在「{activeChapter.status === 'draft' ? '執筆中' : '公開準備中'}」です。
                </p>
                {returnLocation && (
                  <p style={{ color: 'var(--accent)', fontWeight: 600 }}>
                    参照先：{returnLocation.targetLabel}（公開後に本文該当箇所へ直接ジャンプできるようになります）
                  </p>
                )}
                <p style={{ color: 'var(--text-sub)' }}>
                  現在のプロトタイプでは、第2章「リーマンの関数等式と完備化ゼータ関数」の完全な解説ページ、折りたたみ詳細計算、前提知識展開ボックス（記載ページ参照＆復帰機能付き）、右マージンノート、および本文内の対話型複素平面（図 2.1）を体験いただけます。
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {returnLocation ? (
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={handleReturnToReading}
                    >
                      ↩ 読んでいた箇所（{returnLocation.label}）へ戻る
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => handleSelectChapter('ch02')}
                    >
                      第2章のサンプルページへ戻る
                    </button>
                  )}
                </div>
              </div>
            </article>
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
