import { useEffect, useMemo, useRef } from 'react';
import type { BookPageNavItem, TocGroupKey } from '../types/content';
import { getPageStatusMeta, isPublicStatus, PAGE_STATUS_ORDER } from '../utils/pageStatus';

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
                    const isPublic = isPublicStatus(page.status);
                    const statusMeta = getPageStatusMeta(page.status);
                    const fullStatusLabel = `${page.label} ${page.title}（${statusMeta.label}）`;
                    return (
                      <li key={page.id} className="toc-chapter-item">
                        <button
                          type="button"
                          className={`toc-chapter-btn is-${page.status}${isPublic ? ' is-public' : ''}${isActive ? ' is-active' : ''}`}
                          title={fullStatusLabel}
                          aria-label={fullStatusLabel}
                          aria-current={isActive ? 'page' : undefined}
                          onClick={() => {
                            onSelectPage(page.id);
                            onCloseMobileDrawer();
                          }}
                        >
                          <span className="toc-chapter-num">{page.badge}</span>
                          <span className="toc-chapter-title">{page.tocTitle}</span>
                          {isPublic && (
                            <span
                              className={`toc-status-badge is-${page.status}`}
                              aria-hidden="true"
                            >
                              {statusMeta.label}
                            </span>
                          )}
                        </button>

                        {isActive && isPublic && page.sections.length > 0 && (
                          <ul className="toc-section-list">
                            {page.sections.map((sec) => {
                              const isCurrent = sec.id === activeSectionId;
                              return (
                                <li key={sec.id}>
                                  <a
                                    href={`#${sec.id}`}
                                    title={`${sec.label} ${sec.title}`}
                                    className={`toc-section-link${isCurrent ? ' is-current' : ''}`}
                                    aria-current={isCurrent ? 'location' : undefined}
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

          <section className="toc-status-legend" aria-label="公開区分の見方">
            <h3 className="toc-legend-title">公開区分</h3>
            <dl className="toc-legend-list">
              {PAGE_STATUS_ORDER.map((st) => {
                const item = getPageStatusMeta(st);
                return (
                  <div key={st} className="toc-legend-row">
                    <dt>
                      <span className={`toc-status-badge is-${st}`}>{item.label}</span>
                    </dt>
                    <dd>{item.shortDescription}</dd>
                  </div>
                );
              })}
            </dl>
          </section>

          <footer className="toc-disclaimer" aria-label="免責事項">
              <div className="toc-disclaimer-title">免責事項</div>
              <p className="toc-disclaimer-text">
                本サイトは学習・研究を目的とした非公式の数学解説であり、内容の正確性・完全性を保証するものではありません。2026年公開の証明に関する記述は公開資料に基づく独自の整理であり、原著者や関係機関とは無関係です（人間が読める形への書き直しと数学的検証・学術誌での査読は進行中であり、ミレニアム懸賞問題の正式認定も未了です）。本サイトの利用により生じたいかなる損害についても作成者は責任を負いかねます。
              </p>
            </footer>
          </div>
        </aside>
    </>
  );
}
