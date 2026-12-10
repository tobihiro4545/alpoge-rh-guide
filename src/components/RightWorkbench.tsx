import { useEffect, useRef } from 'react';
import { CHAPTER02_PREREQUISITES, CHAPTER02_SUPPLEMENTS } from '../data/chapter02Notes';
import type { WorkbenchTab } from '../types/content';
import { InteractiveComplexPlane } from './InteractiveComplexPlane';
import { MathBlock } from './Math';
import { RichText } from './MathBlocks';
import { PrerequisitesBox } from './PrerequisitesBox';
import { ThetaInversionLab } from './ThetaInversionLab';

interface RightWorkbenchProps {
  activeTab: WorkbenchTab;
  highlightedTargetId: string | null;
  activeSectionId: string;
  mobileOpen: boolean;
  onChangeTab: (tab: WorkbenchTab) => void;
  onCloseMobile: () => void;
}

export function RightWorkbench({
  activeTab,
  highlightedTargetId,
  activeSectionId,
  mobileOpen,
  onChangeTab,
  onCloseMobile
}: RightWorkbenchProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!highlightedTargetId) return;
    const timer = window.setTimeout(() => {
      const container = scrollRef.current;
      if (!container) return;
      const targetEl = container.querySelector(`#${CSS.escape(highlightedTargetId)}`);
      if (targetEl instanceof HTMLElement) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
    return () => window.clearTimeout(timer);
  }, [activeTab, highlightedTargetId]);

  return (
    <>
      {mobileOpen && (
        <div
          className="wb-mobile-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`workbench-pane${mobileOpen ? ' is-mobile-open' : ''}`}
        aria-label="右ワークベンチ：対話図解・補足・前提知識"
      >
        <div className="workbench-tabs-bar">
          <div className="workbench-tabs" role="tablist" aria-label="ワークベンチ表示切替">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'figures'}
              className={`wb-tab-btn${activeTab === 'figures' ? ' is-active' : ''}`}
              onClick={() => onChangeTab('figures')}
            >
              対話図解 ({2})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'supplements'}
              className={`wb-tab-btn${activeTab === 'supplements' ? ' is-active' : ''}`}
              onClick={() => onChangeTab('supplements')}
            >
              補足・途中計算 ({CHAPTER02_SUPPLEMENTS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'prerequisites'}
              className={`wb-tab-btn${activeTab === 'prerequisites' ? ' is-active' : ''}`}
              onClick={() => onChangeTab('prerequisites')}
            >
              前提知識 ({CHAPTER02_PREREQUISITES.length})
            </button>
          </div>

          <button
            type="button"
            className="wb-mobile-close-btn"
            onClick={onCloseMobile}
            aria-label="ワークベンチを閉じる"
          >
            閉じる ×
          </button>
        </div>

        <div ref={scrollRef} className="workbench-scroll-area">
          {activeTab === 'figures' && (
            <div className="wb-stack">
              <div
                className={
                  highlightedTargetId === 'fig-2-2' ? 'wb-highlight-wrap' : undefined
                }
              >
                <InteractiveComplexPlane />
              </div>
              <div
                className={
                  highlightedTargetId === 'fig-2-1' ? 'wb-highlight-wrap' : undefined
                }
              >
                <ThetaInversionLab />
              </div>
            </div>
          )}

          {activeTab === 'supplements' && (
            <div className="wb-stack">
              <p className="wb-panel-intro">
                本文の流れを妨げないよう、技術的な途中計算・直感的補足・歴史的余白コラムをこちらにまとめています。
              </p>
              {CHAPTER02_SUPPLEMENTS.map((item) => {
                const isHighlighted = highlightedTargetId === item.id;
                const isCurrentSec = activeSectionId === item.sectionId;
                return (
                  <article
                    key={item.id}
                    id={item.id}
                    className={`wb-supp-card is-${item.category}${isHighlighted ? ' is-highlighted' : ''}${isCurrentSec ? ' is-current-sec' : ''}`}
                  >
                    <div className="wb-supp-meta">
                      <span className="wb-supp-badge">{item.badge}</span>
                      <span className="wb-supp-cat">{item.categoryLabel}</span>
                    </div>
                    <h3 className="wb-supp-title">{item.title}</h3>
                    <div className="wb-supp-body">
                      {item.blocks.map((blk, idx) =>
                        blk.kind === 'math' && blk.tex ? (
                          <MathBlock key={idx} tex={blk.tex} />
                        ) : blk.segments ? (
                          <p key={idx}>
                            <RichText segments={blk.segments} />
                          </p>
                        ) : null
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {activeTab === 'prerequisites' && (
            <PrerequisitesBox
              items={CHAPTER02_PREREQUISITES}
              highlightedSectionId={activeSectionId}
            />
          )}
        </div>
      </aside>
    </>
  );
}
