import { useLayoutEffect, useRef, useState } from 'react';
import { BOOK_PAGE_MAP, resolveBookHref } from '../data/bookCatalog';
import type { PrerequisiteItem, PrerequisiteSourceRef } from '../types/content';
import { findPrerequisiteItemIdByAnchor } from '../utils/citationBacklinks';
import { inlineTokensToPlainText, type InlineToken } from '../utils/markdownParser';
import { isPublicStatus } from '../utils/pageStatus';
import { bookHref, isPlainNavigationClick } from '../utils/shareLink';
import {
  renderCompactBlocks,
  renderInlineTokens,
  type InternalNavigateHandler
} from './MarkdownRenderer';

function isPrerequisitesContainerVisible(el: HTMLElement | null): boolean {
  if (!el) return false;
  const inlineMargin = el.closest<HTMLElement>('.inline-margin-only');
  if (inlineMargin) {
    return window.getComputedStyle(inlineMargin).display !== 'none';
  }
  const marginColumn = el.closest<HTMLElement>('.margin-column');
  if (marginColumn) {
    return window.getComputedStyle(marginColumn).display !== 'none';
  }
  return window.getComputedStyle(el).display !== 'none';
}

interface JumpablePrerequisiteSource {
  key: string;
  pageId: string;
  anchorId?: string;
  label: string;
  labelTokens?: InlineToken[];
}

interface PrerequisitesBoxProps {
  items: PrerequisiteItem[];
  currentPageId: string;
  onNavigateInternal: InternalNavigateHandler;
  onNavigateSource?: (ref: PrerequisiteSourceRef) => void;
  onExpandChange?: () => void;
  autoExpandAnchorId?: string;
  autoExpandToken?: number;
}

export function PrerequisitesBox({
  items,
  currentPageId,
  onNavigateInternal,
  onNavigateSource,
  onExpandChange,
  autoExpandAnchorId,
  autoExpandToken
}: PrerequisitesBoxProps) {
  const isSsr = import.meta.env.SSR;
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const cardRef = useRef<HTMLDivElement>(null);
  const lastHandledTokenRef = useRef<number | undefined>(undefined);
  const hasInteractedExpandRef = useRef(false);
  const onExpandChangeRef = useRef(onExpandChange);
  onExpandChangeRef.current = onExpandChange;

  useLayoutEffect(() => {
    if (!autoExpandAnchorId || autoExpandToken === undefined) return;
    if (lastHandledTokenRef.current === autoExpandToken) return;
    const matchedId = findPrerequisiteItemIdByAnchor(items, autoExpandAnchorId);
    if (!matchedId) return;

    const tryAutoExpand = (): boolean => {
      if (lastHandledTokenRef.current === autoExpandToken) return true;
      if (!isPrerequisitesContainerVisible(cardRef.current)) return false;

      lastHandledTokenRef.current = autoExpandToken;
      setOpenIds((prev) => (prev[matchedId] ? prev : { ...prev, [matchedId]: true }));
      onExpandChangeRef.current?.();
      return true;
    };

    if (tryAutoExpand()) return;

    const rafId = window.requestAnimationFrame(() => {
      tryAutoExpand();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [autoExpandAnchorId, autoExpandToken, items]);

  useLayoutEffect(() => {
    const hasOpenState = Object.keys(openIds).length > 0;
    if (!hasOpenState && !hasInteractedExpandRef.current) return;
    hasInteractedExpandRef.current = true;
    if (!onExpandChange) return;

    onExpandChange();
    const rafId = window.requestAnimationFrame(() => {
      onExpandChange();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [openIds, onExpandChange]);

  if (items.length === 0) return null;

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
    if (onExpandChange) {
      window.setTimeout(onExpandChange, 20);
    }
  };

  const renderItemBody = (
    item: PrerequisiteItem,
    jumpableSources: JumpablePrerequisiteSource[],
    bodyId?: string
  ) => (
    <div id={bodyId} className="prereq-item-body">
      {renderCompactBlocks(item.blocks, currentPageId, onNavigateInternal)}
      {jumpableSources.map((src) => (
        <a
          key={src.key}
          href={bookHref(src.pageId, src.anchorId)}
          className="prereq-source-link"
          aria-label={`${src.label}へ移動`}
          onClick={
            onNavigateSource
              ? (e) => {
                  if (!isPlainNavigationClick(e)) return;
                  e.preventDefault();
                  onNavigateSource({
                    pageId: src.pageId,
                    anchorId: src.anchorId,
                    label: src.label
                  });
                }
              : undefined
          }
        >
          <span>
            {src.labelTokens
              ? renderInlineTokens(src.labelTokens, currentPageId, onNavigateInternal)
              : src.label}
          </span>
          <span aria-hidden="true">→</span>
        </a>
      ))}
    </div>
  );

  return (
    <div ref={cardRef} className="prereq-card" role="region" aria-label="必要な前提知識">
      <div className="prereq-card-header">
        <h3 className="prereq-card-title">必要な前提知識</h3>
        <span className="prereq-card-hint">クリックで展開</span>
      </div>
      <ul className="prereq-list">
        {items.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          const jumpableSources: JumpablePrerequisiteSource[] =
            isSsr || onNavigateSource
              ? item.sources.flatMap((source, sourceIdx) => {
                  const resolved = source.href ? resolveBookHref(source.href, currentPageId) : null;
                  const targetPage = resolved?.pageId ? BOOK_PAGE_MAP[resolved.pageId] : undefined;
                  if (!targetPage || !isPublicStatus(targetPage.status)) {
                    return [];
                  }
                  const hasLabelTokens = source.labelTokens.length > 0;
                  const plainLabel = hasLabelTokens ? inlineTokensToPlainText(source.labelTokens) : '';
                  const sourceLabel = plainLabel || targetPage.label;
                  return [
                    {
                      key: `${item.id}-source-${sourceIdx}-${source.href}`,
                      pageId: targetPage.id,
                      anchorId: resolved?.anchorId,
                      label: sourceLabel,
                      labelTokens: hasLabelTokens && plainLabel ? source.labelTokens : undefined
                    }
                  ];
                })
              : [];
          const titleNode = renderInlineTokens(item.titleTokens, currentPageId, onNavigateInternal);

          return (
            <li
              key={item.id}
              className="prereq-item"
              data-prereq-item={item.id}
              data-prereq-id={item.id}
            >
              {isSsr ? (
                <details className="prereq-item-details">
                  <summary className="prereq-item-btn prereq-item-summary">
                    <span className="prereq-item-name">{titleNode}</span>
                    <span className="prereq-item-toggle" aria-hidden="true" />
                  </summary>
                  {renderItemBody(item, jumpableSources, item.id)}
                </details>
              ) : (
                <>
                  <button
                    type="button"
                    className="prereq-item-btn"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span className="prereq-item-name">{titleNode}</span>
                    <span className="prereq-item-toggle" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && renderItemBody(item, jumpableSources)}
                </>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
