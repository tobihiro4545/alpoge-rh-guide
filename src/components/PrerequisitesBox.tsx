import { useState } from 'react';
import { BOOK_PAGE_MAP, resolveBookHref } from '../data/bookCatalog';
import type { PrerequisiteItem, PrerequisiteSourceRef } from '../types/content';
import { inlineTokensToPlainText } from '../utils/markdownParser';
import { getPageStatusMeta, isPublicStatus } from '../utils/pageStatus';
import { renderCompactBlocks, renderInlineTokens } from './MarkdownRenderer';

interface PrerequisitesBoxProps {
  items: PrerequisiteItem[];
  currentPageId: string;
  onNavigateInternal: (pageId: string, anchorId?: string, targetDesc?: string) => void;
  onNavigateSource?: (ref: PrerequisiteSourceRef) => void;
  onExpandChange?: () => void;
}

export function PrerequisitesBox({
  items,
  currentPageId,
  onNavigateInternal,
  onNavigateSource,
  onExpandChange
}: PrerequisitesBoxProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  if (items.length === 0) return null;

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
    if (onExpandChange) {
      window.setTimeout(onExpandChange, 20);
    }
  };

  return (
    <div className="prereq-card" role="region" aria-label="必要な前提知識">
      <div className="prereq-card-header">
        <h3 className="prereq-card-title">必要な前提知識</h3>
        <span className="prereq-card-hint">クリックで展開</span>
      </div>
      <ul className="prereq-list">
        {items.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          const resolved = item.sourceHref ? resolveBookHref(item.sourceHref, currentPageId) : null;
          const targetPage = resolved?.pageId ? BOOK_PAGE_MAP[resolved.pageId] : undefined;
          const canJump = Boolean(targetPage && isPublicStatus(targetPage.status) && onNavigateSource);
          const sourceLabel = item.sourceLabelTokens
            ? inlineTokensToPlainText(item.sourceLabelTokens)
            : targetPage?.label ?? '';

          return (
            <li key={item.id} className="prereq-item">
              <button
                type="button"
                className="prereq-item-btn"
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
              >
                <span className="prereq-item-name">
                  {renderInlineTokens(item.titleTokens, currentPageId, onNavigateInternal)}
                </span>
                <span className="prereq-item-toggle" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && (
                <div className="prereq-item-body">
                  {renderCompactBlocks(item.blocks, currentPageId, onNavigateInternal)}
                  {canJump && targetPage && onNavigateSource && (
                    <button
                      type="button"
                      className="prereq-source-link"
                      aria-label={`${sourceLabel}（${getPageStatusMeta(targetPage.status).label}）へ移動`}
                      onClick={() =>
                        onNavigateSource({
                          pageId: targetPage.id,
                          anchorId: resolved?.anchorId,
                          label: sourceLabel
                        })
                      }
                    >
                      <span>
                        {item.sourceLabelTokens
                          ? renderInlineTokens(item.sourceLabelTokens, currentPageId, onNavigateInternal)
                          : sourceLabel}
                      </span>
                      <span aria-hidden="true">→</span>
                    </button>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
