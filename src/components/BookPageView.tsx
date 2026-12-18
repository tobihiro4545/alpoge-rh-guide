import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type ComponentType,
  type RefObject
} from 'react';
import { BOOK_PAGES, isTheoremGuidePageId } from '../data/bookCatalog';
import { useMarginNotesLayout, type MarginSlotDescriptor } from '../hooks/useMarginNotesLayout';
import type {
  BookPageNavItem,
  MarginSlotItem,
  PrerequisiteSourceRef,
  TheoremGuideProps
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
import { bookHref, isPlainNavigationClick } from '../utils/shareLink';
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
  guideComponent?: ComponentType<TheoremGuideProps>;
  guideInitialItemId?: string;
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

function formatPagerPageName(target: BookPageNavItem): string {
  const shortTitle = target.tocTitle.trim();
  if (!shortTitle || shortTitle === target.label) {
    return target.label;
  }
  return `${target.label}：${shortTitle}`;
}

function getPagerDirectionLabel(target: BookPageNavItem, dir: 'prev' | 'next'): string {
  const unit = target.kind === 'guide' ? 'ページ' : '章';
  return dir === 'prev' ? `前の${unit}へ` : `次の${unit}へ`;
}

export function BookPageView({
  page,
  proseRef,
  guideComponent: GuideComponent,
  guideInitialItemId,
  bibBacklinks,
  activeBibOrigin = null,
  autoExpandAnchor = null,
  onNavigatePage,
  onNavigateSource,
  onNavigateFromBibliography
}: BookPageViewProps) {
  const marginRef = useRef<HTMLDivElement>(null);
  const isSsr = import.meta.env.SSR;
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

  const hasMarginContent = !isSsr && isPublic && marginSlots.length > 0;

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

  const handleGuideNavigatePage = useCallback(
    (targetPageId: string, anchorId?: string, recordReturn?: boolean, targetDesc?: string) => {
      onNavigatePage(targetPageId, anchorId, recordReturn, targetDesc);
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
          <a
            href={bookHref(prevPage.id)}
            className="chapter-pager-btn is-prev"
            aria-label={`${getPagerDirectionLabel(prevPage, 'prev')}：${formatPagerPageName(prevPage)}`}
            onClick={(e) => {
              if (!isPlainNavigationClick(e)) return;
              e.preventDefault();
              onNavigatePage(prevPage.id);
            }}
          >
            <span className="chapter-pager-dir">← {getPagerDirectionLabel(prevPage, 'prev')}</span>
            <span className="chapter-pager-name">{formatPagerPageName(prevPage)}</span>
          </a>
        ) : (
          <div
            className="chapter-pager-btn is-prev is-writing"
            aria-label={`前の章（執筆中）：${formatPagerPageName(prevPage)}`}
          >
            <span className="chapter-pager-dir">前の章（執筆中）</span>
            <span className="chapter-pager-name">{formatPagerPageName(prevPage)}</span>
          </div>
        )
      ) : (
        <div />
      )}

      {nextPage ? (
        isPublicStatus(nextPage.status) ? (
          <a
            href={bookHref(nextPage.id)}
            className="chapter-pager-btn is-next"
            aria-label={`${getPagerDirectionLabel(nextPage, 'next')}：${formatPagerPageName(nextPage)}`}
            onClick={(e) => {
              if (!isPlainNavigationClick(e)) return;
              e.preventDefault();
              onNavigatePage(nextPage.id);
            }}
          >
            <span className="chapter-pager-dir">{getPagerDirectionLabel(nextPage, 'next')} →</span>
            <span className="chapter-pager-name">{formatPagerPageName(nextPage)}</span>
          </a>
        ) : (
          <div
            className="chapter-pager-btn is-next is-writing"
            aria-label={`次の章（執筆中）：${formatPagerPageName(nextPage)}`}
          >
            <span className="chapter-pager-dir">次の章（執筆中）</span>
            <span className="chapter-pager-name">{formatPagerPageName(nextPage)}</span>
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

  if (isTheoremGuidePageId(page.id) && GuideComponent) {
    return (
      <div className="tufte-grid is-single-column">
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

          <GuideComponent
            pageId={page.id}
            initialItemId={guideInitialItemId}
            onNavigatePage={handleGuideNavigatePage}
          />

          {renderPager()}
        </article>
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
            引用先が1か所なら<strong>↑章名</strong>から、複数なら件数ボタンを開いて章ごとの節名から移動できます。本文から来た場合は<strong>↩ 元の箇所</strong>で戻れます。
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
                <h2
                  id={
                    splitContent.exercisesSectionHeading.id ??
                    splitContent.exercisesSectionHeading.searchId
                  }
                  className="section-heading"
                >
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

      {!isSsr && (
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
      )}
    </div>
  );
}
