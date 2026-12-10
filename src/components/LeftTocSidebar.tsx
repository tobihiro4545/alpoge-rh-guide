import type { ChapterNavItem, ChapterStatus } from '../types/content';

interface LeftTocSidebarProps {
  chapters: ChapterNavItem[];
  activeChapterId: string;
  activeSectionId: string;
  open: boolean;
  onSelectChapter: (chapterId: string) => void;
  onClose: () => void;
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
  open,
  onSelectChapter,
  onClose
}: LeftTocSidebarProps) {
  return (
    <>
      {open && <div className="toc-drawer-backdrop" onClick={onClose} aria-hidden="true" />}

      <aside
        className={`toc-drawer${open ? ' is-open' : ''}`}
        aria-label="全体の章構成と節目次"
        aria-hidden={!open}
      >
        <div className="toc-drawer-header">
          <h2 className="toc-heading">全体の構成（全12章）</h2>
          <button
            type="button"
            className="toc-close-btn"
            onClick={onClose}
            aria-label="目次を閉じる"
          >
            ×
          </button>
        </div>

        <div className="toc-scroll">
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
                      onClose();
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
                              onClick={onClose}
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
      </aside>
    </>
  );
}
