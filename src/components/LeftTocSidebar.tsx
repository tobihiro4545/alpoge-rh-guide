import type { ChapterNavItem } from '../types/content';

interface LeftTocSidebarProps {
  chapters: ChapterNavItem[];
  activeChapterId: string;
  activeSectionId: string;
  collapsed: boolean;
  mobileDrawerOpen: boolean;
  onSelectChapter: (chapterId: string) => void;
  onToggleCollapse: () => void;
  onCloseMobileDrawer: () => void;
}

export function LeftTocSidebar({
  chapters,
  activeChapterId,
  activeSectionId,
  collapsed,
  mobileDrawerOpen,
  onSelectChapter,
  onToggleCollapse,
  onCloseMobileDrawer
}: LeftTocSidebarProps) {
  return (
    <>
      {mobileDrawerOpen && (
        <div
          className="toc-drawer-backdrop"
          onClick={onCloseMobileDrawer}
          aria-hidden="true"
        />
      )}

      {collapsed && !mobileDrawerOpen && (
        <button
          type="button"
          className="toc-expand-tab"
          onClick={onToggleCollapse}
          aria-label="目次を開く"
        >
          ▶ 目次を開く
        </button>
      )}

      <aside
        className={`toc-sidebar${mobileDrawerOpen ? ' drawer-open' : ''}`}
        aria-label="全体の章構成と節目次"
      >
        <div className="toc-scroll">
          <div className="toc-header-row">
            <h2 className="toc-heading">目次（全12章）</h2>
            <div className="toc-legend" aria-label="公開状況の凡例">
              <span className="toc-legend-item">
                <span className="toc-dot published" aria-hidden="true" />
                公開
              </span>
              <span className="toc-legend-item">
                <span className="toc-dot draft" aria-hidden="true" />
                執筆
              </span>
            </div>
          </div>

          <ul className="toc-chapter-list">
            {chapters.map((chapter) => {
              const isActive = chapter.id === activeChapterId;
              const numLabel = String(chapter.number).padStart(2, '0');
              return (
                <li key={chapter.id} className="toc-chapter-item">
                  <button
                    type="button"
                    className={`toc-chapter-btn is-${chapter.status}${isActive ? ' is-active' : ''}`}
                    title={`第${chapter.number}章 ${chapter.title}`}
                    onClick={() => {
                      onSelectChapter(chapter.id);
                      onCloseMobileDrawer();
                    }}
                  >
                    <span className="toc-chapter-num">{numLabel}</span>
                    <span className="toc-chapter-title">{chapter.tocTitle}</span>
                    {chapter.status !== 'planned' && (
                      <span
                        className={`toc-dot ${chapter.status}`}
                        title={chapter.status === 'published' ? '公開済' : '執筆中'}
                        aria-label={chapter.status === 'published' ? '公開済' : '執筆中'}
                      />
                    )}
                  </button>

                  {isActive && chapter.sections.length > 0 && (
                    <ul className="toc-section-list">
                      {chapter.sections.map((sec) => {
                        const isCurrent = sec.id === activeSectionId;
                        return (
                          <li key={sec.id}>
                            <a
                              href={`#${sec.id}`}
                              title={`§${sec.label} ${sec.title}`}
                              className={`toc-section-link${isCurrent ? ' is-current' : ''}`}
                              onClick={onCloseMobileDrawer}
                            >
                              <span className="toc-sec-num">{sec.label}</span>
                              <span className="toc-sec-title">{sec.tocTitle}</span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="toc-footer">
          <button
            type="button"
            className="toc-collapse-btn"
            onClick={onToggleCollapse}
            aria-label="目次を折りたたむ"
          >
            <span aria-hidden="true">◀</span>
            <span>目次を折りたたむ</span>
          </button>
        </div>
      </aside>
    </>
  );
}
