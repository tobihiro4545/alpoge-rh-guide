import type { ChapterNavItem, ChapterStatus } from '../types/content';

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

const STATUS_LABELS: Record<ChapterStatus, string> = {
  published: '公開済',
  draft: '執筆中',
  planned: '準備中'
};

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
          <h2 className="toc-heading">全体の構成（全12章）</h2>

          <ul className="toc-chapter-list">
            {chapters.map((chapter) => {
              const isActive = chapter.id === activeChapterId;
              return (
                <li key={chapter.id}>
                  <button
                    type="button"
                    className={`toc-chapter-btn${isActive ? ' is-active' : ''}`}
                    onClick={() => {
                      onSelectChapter(chapter.id);
                      onCloseMobileDrawer();
                    }}
                  >
                    <div className="toc-chapter-top">
                      <span className="toc-chapter-num">第{chapter.number}章</span>
                      <span className={`toc-status-badge ${chapter.status}`}>
                        {STATUS_LABELS[chapter.status]}
                      </span>
                    </div>
                    <span className="toc-chapter-title">{chapter.title}</span>
                  </button>

                  {isActive && chapter.sections.length > 0 && (
                    <ul className="toc-section-list">
                      {chapter.sections.map((sec) => {
                        const isCurrent = sec.id === activeSectionId;
                        return (
                          <li key={sec.id}>
                            <a
                              href={`#${sec.id}`}
                              className={`toc-section-link${isCurrent ? ' is-current' : ''}`}
                              onClick={onCloseMobileDrawer}
                            >
                              {sec.label} {sec.title}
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
