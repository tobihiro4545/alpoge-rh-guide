import { useEffect, useMemo, useRef } from 'react';
import type { BookPageNavItem, TocGroupKey } from '../types/content';

interface LeftTocSidebarProps {
  pages: BookPageNavItem[];
  activePageId: string;
  activeSectionId: string;
  collapsed: boolean;
  mobileDrawerOpen: boolean;
  onSelectPage: (pageId: string) => void;
  onToggleCollapse: () => void;
  onCloseMobileDrawer: () => void;
}

interface TocGroup {
  groupKey: TocGroupKey;
  groupLabel: string;
  groupTitle: string;
  pages: BookPageNavItem[];
}

export function LeftTocSidebar({
  pages,
  activePageId,
  activeSectionId,
  collapsed,
  mobileDrawerOpen,
  onSelectPage,
  onToggleCollapse,
  onCloseMobileDrawer
}: LeftTocSidebarProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const tocGroups = useMemo<TocGroup[]>(() => {
    const groups: TocGroup[] = [];
    for (const page of pages) {
      const last = groups[groups.length - 1];
      if (last && last.groupKey === page.groupKey) {
        last.pages.push(page);
      } else {
        groups.push({
          groupKey: page.groupKey,
          groupLabel: page.groupLabel,
          groupTitle: page.groupTitle,
          pages: [page]
        });
      }
    }
    return groups;
  }, [pages]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const activeSec = container.querySelector('.toc-section-link.is-current') as HTMLElement | null;
    if (activeSec) {
      activeSec.scrollIntoView({ block: 'nearest' });
      return;
    }
    const activeBtn = container.querySelector('.toc-chapter-btn.is-active') as HTMLElement | null;
    if (activeBtn) {
      activeBtn.scrollIntoView({ block: 'nearest' });
    }
  }, [activePageId, activeSectionId]);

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
        <div className="toc-top-bar">
          <button
            type="button"
            className="toc-collapse-btn"
            onClick={mobileDrawerOpen ? onCloseMobileDrawer : onToggleCollapse}
            aria-label="目次を折りたたむ"
          >
            ◀ 目次を折りたたむ
          </button>

          <div className="toc-legend" aria-label="公開状況の凡例">
            <span className="toc-legend-item">
              <span className="toc-dot published" aria-hidden="true" />
              公開中
            </span>
          </div>
        </div>

        <div ref={scrollContainerRef} className="toc-scroll">
          {tocGroups.map((group) => {
            const hasActive = group.pages.some((p) => p.id === activePageId);
            return (
              <section key={group.groupKey} className="toc-part-group">
                <h2
                  className={`toc-part-header${hasActive ? ' is-current-part' : ''}`}
                  title={`${group.groupLabel} ${group.groupTitle}`}
                >
                  <span className="toc-part-num">{group.groupLabel}</span>
                  <span className="toc-part-title">{group.groupTitle}</span>
                </h2>

                <ul className="toc-chapter-list">
                  {group.pages.map((page) => {
                    const isActive = page.id === activePageId;
                    return (
                      <li key={page.id} className="toc-chapter-item">
                        <button
                          type="button"
                          className={`toc-chapter-btn is-${page.status}${isActive ? ' is-active' : ''}`}
                          title={
                            page.status === 'published'
                              ? `${page.label} ${page.title}`
                              : `${page.label} ${page.title}（執筆中）`
                          }
                          onClick={() => {
                            onSelectPage(page.id);
                            onCloseMobileDrawer();
                          }}
                        >
                          <span className="toc-chapter-num">{page.badge}</span>
                          <span className="toc-chapter-title">{page.tocTitle}</span>
                          {page.status === 'published' && (
                            <span className="toc-dot published" title="執筆済み" aria-label="執筆済み" />
                          )}
                        </button>

                        {isActive && page.sections.length > 0 && (
                          <ul className="toc-section-list">
                            {page.sections.map((sec) => {
                              const isCurrent = sec.id === activeSectionId;
                              return (
                                <li key={sec.id}>
                                  <a
                                    href={`#${sec.id}`}
                                    title={`${sec.label} ${sec.title}`}
                                    className={`toc-section-link${isCurrent ? ' is-current' : ''}`}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      onCloseMobileDrawer();
                                      document
                                        .getElementById(sec.id)
                                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                    }}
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
              </section>
            );
          })}
        </div>
      </aside>
    </>
  );
}
