import { Fragment, useCallback, useEffect, useMemo, useRef, type RefObject } from 'react';
import { BOOK_PAGES } from '../data/bookCatalog';
import { useMarginNotesLayout, type MarginSlotDescriptor } from '../hooks/useMarginNotesLayout';
import type {
  BookPageNavItem,
  MarginSlotItem,
  PrerequisiteSourceRef
} from '../types/content';
import {
  extractPageMarginData,
  parseInlineTokens
} from '../utils/markdownParser';
import {
  preparePageMarkdownWithCitations,
  type BibBacklinkEntry,
  type BibBacklinksMap
} from '../utils/citationBacklinks';
import { isPublicStatus } from '../utils/pageStatus';
import { BibBacklinksProvider, type ActiveBibOrigin } from './BibBacklinks';
import { MarginNoteCard } from './MarginNoteCard';
import {
  CitationRenderScopeProvider,
  MarkdownRenderer,
  renderInlineTokens,
  type AutoExpandAnchorRequest,
  type NavigationOriginMeta
} from './MarkdownRenderer';
import { PrerequisitesBox } from './PrerequisitesBox';
import { StatusBadge } from './StatusBadge';

interface BookPageViewProps {
  page: BookPageNavItem;
  proseRef: RefObject<HTMLElement>;
  bibBacklinks?: BibBacklinksMap;
  activeBibOrigin?: ActiveBibOrigin | null;
  autoExpandAnchor?: AutoExpandAnchorRequest | null;
  onNavigatePage: (
    pageId: string,
    anchorId?: string,
    recordReturn?: boolean,
    targetDesc?: string,
    originMeta?: NavigationOriginMeta
  ) => void;
  onNavigateSource: (ref: PrerequisiteSourceRef) => void;
  onNavigateFromBibliography?: (
    entry: BibBacklinkEntry,
    bibKey?: string,
    focusTarget?: boolean
  ) => void;
}

export function BookPageView({
  page,
  proseRef,
  bibBacklinks,
  activeBibOrigin = null,
  autoExpandAnchor = null,
  onNavigatePage,
  onNavigateSource,
  onNavigateFromBibliography
}: BookPageViewProps) {
  const marginRef = useRef<HTMLDivElement>(null);
  const isPublic = isPublicStatus(page.status);
  const isBibliography = page.id === 'bibliography';

  const { parsedMain, parsedExercises, splitContent } = useMemo(() => {
    if (!isPublic || !page.rawMarkdown) {
      return {
        parsedMain: [],
        parsedExercises: [],
        splitContent: null
      };
    }
    return preparePageMarkdownWithCitations(
      page.id,
      page.rawMarkdown,
      page.rawExerciseMarkdown
    );
  }, [page.id, page.rawMarkdown, page.rawExerciseMarkdown, isPublic]);

  const titleTokens = useMemo(() => parseInlineTokens(page.title), [page.title]);

  const { marginNotesById, marginSlots } = useMemo(() => {
    if (!isPublic) {
      return { marginNotesById: {}, marginSlots: [] as MarginSlotItem[] };
    }
    const groups = splitContent
      ? [
          splitContent.beforeExercises,
          splitContent.exercisesIntro,
          parsedExercises,
          splitContent.afterExercises
        ]
      : [parsedMain];
    return extractPageMarginData(groups);
  }, [isPublic, splitContent, parsedMain, parsedExercises]);

  const hasMarginContent = isPublic && marginSlots.length > 0;

  const layoutDescriptors = useMemo<MarginSlotDescriptor[]>(
    () => marginSlots.map((s) => ({ id: s.id, anchorId: s.anchorId })),
    [marginSlots]
  );

  const { positions, totalHeight, recalculate } = useMarginNotesLayout(
    proseRef,
    marginRef,
    layoutDescriptors,
    hasMarginContent
  );

  useEffect(() => {
    if (!hasMarginContent) return;
    if (typeof document === 'undefined' || typeof document.fonts?.ready?.then !== 'function') {
      return;
    }
    let cancelled = false;
    let rafId = 0;
    document.fonts.ready.then(
      () => {
        if (cancelled) return;
        rafId = window.requestAnimationFrame(() => {
          if (!cancelled) {
            recalculate();
          }
        });
      },
      () => {
        // ignore font loading rejection
      }
    );
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [hasMarginContent, recalculate]);

  const jumpToMarginNote = useCallback((noteId: string) => {
    const inlineEl = document.getElementById(`inline-${noteId}`);
    if (inlineEl && inlineEl.offsetParent !== null) {
      const details =
        inlineEl instanceof HTMLDetailsElement ? inlineEl : inlineEl.querySelector('details');
      if (details) details.open = true;
      inlineEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const desktopEl = document.querySelector(`[data-margin-card="${noteId}"]`);
    if (desktopEl) {
      desktopEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  const handleLinkNavigate = useCallback(
    (
      targetPageId: string,
      anchorId?: string,
      targetDesc?: string,
      originMeta?: NavigationOriginMeta
    ) => {
      onNavigatePage(targetPageId, anchorId, true, targetDesc, originMeta);
    },
    [onNavigatePage]
  );

  const handleBacklinkJump = useCallback(
    (entry: BibBacklinkEntry, bibKey?: string, focusTarget?: boolean) => {
      if (onNavigateFromBibliography) {
        onNavigateFromBibliography(entry, bibKey, focusTarget);
        return;
      }
      onNavigatePage(entry.pageId, entry.id, true, bibKey);
    },
    [onNavigateFromBibliography, onNavigatePage]
  );

  const currentIdx = BOOK_PAGES.findIndex((p) => p.id === page.id);
  const prevPage = currentIdx > 0 ? BOOK_PAGES[currentIdx - 1] : null;
  const nextPage = currentIdx >= 0 && currentIdx < BOOK_PAGES.length - 1 ? BOOK_PAGES[currentIdx + 1] : null;
  const publicPages = useMemo(() => BOOK_PAGES.filter((p) => isPublicStatus(p.status)), []);
  const firstPublicPage = publicPages[0] ?? BOOK_PAGES[0];

  const renderPager = () => (
    <nav className="chapter-pager" aria-label="前後の章への移動">
      {prevPage ? (
        isPublicStatus(prevPage.status) ? (
          <button
            type="button"
            className="chapter-pager-btn is-prev"
            aria-label={`前の章へ：${prevPage.label} ${prevPage.tocTitle}`}
            onClick={() => onNavigatePage(prevPage.id)}
          >
            <span className="chapter-pager-dir">← 前の章へ</span>
            <span className="chapter-pager-name">
              {prevPage.label}：{prevPage.tocTitle}
            </span>
          </button>
        ) : (
          <div
            className="chapter-pager-btn is-prev is-writing"
            aria-label={`前の章（執筆中）：${prevPage.label} ${prevPage.tocTitle}`}
          >
            <span className="chapter-pager-dir">前の章（執筆中）</span>
            <span className="chapter-pager-name">
              {prevPage.label}：{prevPage.tocTitle}
            </span>
          </div>
        )
      ) : (
        <div />
      )}

      {nextPage ? (
        isPublicStatus(nextPage.status) ? (
          <button
            type="button"
            className="chapter-pager-btn is-next"
            aria-label={`次の章へ：${nextPage.label} ${nextPage.tocTitle}`}
            onClick={() => onNavigatePage(nextPage.id)}
          >
            <span className="chapter-pager-dir">次の章へ →</span>
            <span className="chapter-pager-name">
              {nextPage.label}：{nextPage.tocTitle}
            </span>
          </button>
        ) : (
          <div
            className="chapter-pager-btn is-next is-writing"
            aria-label={`次の章（執筆中）：${nextPage.label} ${nextPage.tocTitle}`}
          >
            <span className="chapter-pager-dir">次の章（執筆中）</span>
            <span className="chapter-pager-name">
              {nextPage.label}：{nextPage.tocTitle}
            </span>
          </div>
        )
      ) : (
        <div />
      )}
    </nav>
  );

  if (!isPublic) {
    return (
      <div className="tufte-grid">
        <article ref={proseRef} className="prose-column" aria-label={page.label}>
          <header className="chapter-header">
            <div className="chapter-eyebrow">
              <span>
                {page.groupLabel} {page.groupTitle} ／ {page.label}
              </span>
              <StatusBadge status={page.status} />
            </div>
            <h1 className="chapter-title">
              {renderInlineTokens(titleTokens, page.id, handleLinkNavigate)}
            </h1>
          </header>

          <div className="draft-chapter-card">
            <p style={{ marginTop: 0, fontWeight: 700 }}>このページは現在執筆中です。</p>
            <p style={{ color: 'var(--text-sub)', marginBottom: 20 }}>
              現在公開しているのは「
              {publicPages.map((p) => p.label).join('・')}
              」です。未公開の各章および巻末補遺は、執筆と査読が整い次第順次公開していきます。
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigatePage(firstPublicPage.id)}
            >
              ← 公開中の「{firstPublicPage.label}」へ戻る
            </button>
          </div>

          {renderPager()}
        </article>
        <aside ref={marginRef} className="margin-column" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="tufte-grid">
      <article ref={proseRef} className="prose-column" aria-label={`${page.label} 本文`}>
        <header className="chapter-header">
          <div className="chapter-eyebrow">
            <span>
              {page.groupLabel} {page.groupTitle} ／ {page.label}
            </span>
            <StatusBadge status={page.status} />
          </div>
          <h1 className="chapter-title">
            {renderInlineTokens(titleTokens, page.id, handleLinkNavigate)}
          </h1>
        </header>

        {isBibliography && (
          <p className="bib-backlinks-guide" data-bib-backlinks-guide="true">
            各文献の引用先が1か所なら<strong>↑</strong>と章名から直接移動でき、複数なら件数のボタンを開いて章・節ごとの<strong>a, b, c…</strong>から選べます。本文から移動してきた場合は、横の<strong>↩ 元の箇所</strong>からすぐ戻れます。
          </p>
        )}

        {splitContent ? (
          <>
            <MarkdownRenderer
              blocks={splitContent.beforeExercises}
              currentPageId={page.id}
              marginNotesById={marginNotesById}
              onJumpMarginNote={jumpToMarginNote}
              onNavigateInternal={handleLinkNavigate}
              onNavigateSourceRef={onNavigateSource}
              autoExpandAnchor={autoExpandAnchor}
            />

            {splitContent.exercisesSectionHeading && (
              <Fragment>
                <h2 id={splitContent.exercisesSectionHeading.id} className="section-heading">
                  {renderInlineTokens(
                    splitContent.exercisesSectionHeading.tokens,
                    page.id,
                    handleLinkNavigate,
                    jumpToMarginNote,
                    marginNotesById
                  )}
                </h2>
                <MarkdownRenderer
                  blocks={splitContent.exercisesIntro}
                  currentPageId={page.id}
                  marginNotesById={marginNotesById}
                  onJumpMarginNote={jumpToMarginNote}
                  onNavigateInternal={handleLinkNavigate}
                  onNavigateSourceRef={onNavigateSource}
                  autoExpandAnchor={autoExpandAnchor}
                />
                <MarkdownRenderer
                  blocks={parsedExercises}
                  currentPageId={page.id}
                  marginNotesById={marginNotesById}
                  onJumpMarginNote={jumpToMarginNote}
                  onNavigateInternal={handleLinkNavigate}
                  onNavigateSourceRef={onNavigateSource}
                  autoExpandAnchor={autoExpandAnchor}
                  groupExercises
                />
              </Fragment>
            )}

            <MarkdownRenderer
              blocks={splitContent.afterExercises}
              currentPageId={page.id}
              marginNotesById={marginNotesById}
              onJumpMarginNote={jumpToMarginNote}
              onNavigateInternal={handleLinkNavigate}
              onNavigateSourceRef={onNavigateSource}
              autoExpandAnchor={autoExpandAnchor}
            />
          </>
        ) : isBibliography ? (
          <BibBacklinksProvider
            backlinksByBibId={bibBacklinks}
            activeOrigin={activeBibOrigin}
            onJumpToCitation={handleBacklinkJump}
          >
            <MarkdownRenderer
              blocks={parsedMain}
              currentPageId={page.id}
              marginNotesById={marginNotesById}
              onJumpMarginNote={jumpToMarginNote}
              onNavigateInternal={handleLinkNavigate}
              onNavigateSourceRef={onNavigateSource}
              autoExpandAnchor={autoExpandAnchor}
            />
          </BibBacklinksProvider>
        ) : (
          <MarkdownRenderer
            blocks={parsedMain}
            currentPageId={page.id}
            marginNotesById={marginNotesById}
            onJumpMarginNote={jumpToMarginNote}
            onNavigateInternal={handleLinkNavigate}
            onNavigateSourceRef={onNavigateSource}
            autoExpandAnchor={autoExpandAnchor}
          />
        )}

        {renderPager()}
      </article>

      <aside
        ref={marginRef}
        className="margin-column"
        aria-label="前提知識とマージンノート"
        style={hasMarginContent && totalHeight > 0 ? { minHeight: totalHeight } : undefined}
      >
        <CitationRenderScopeProvider scope="margin-desktop">
          {hasMarginContent &&
            marginSlots.map((slot) => (
              <div
                key={slot.id}
                data-margin-card={slot.id}
                className="margin-item-positioned"
                style={{
                  top: positions[slot.id],
                  visibility: positions[slot.id] === undefined ? 'hidden' : undefined
                }}
              >
                {slot.kind === 'prereq' ? (
                  <PrerequisitesBox
                    items={slot.items}
                    currentPageId={page.id}
                    onNavigateInternal={handleLinkNavigate}
                    onNavigateSource={onNavigateSource}
                    onExpandChange={recalculate}
                    autoExpandAnchorId={autoExpandAnchor?.anchorId}
                    autoExpandToken={autoExpandAnchor?.token}
                  />
                ) : (
                  <MarginNoteCard
                    note={slot.note}
                    currentPageId={page.id}
                    onNavigate={handleLinkNavigate}
                  />
                )}
              </div>
            ))}
        </CitationRenderScopeProvider>
      </aside>
    </div>
  );
}
