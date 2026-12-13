import { Fragment, useCallback, useMemo, useRef, type RefObject } from 'react';
import { BOOK_PAGES } from '../data/bookCatalog';
import { useMarginNotesLayout, type MarginSlotDescriptor } from '../hooks/useMarginNotesLayout';
import type {
  BookPageNavItem,
  MarginSlotItem,
  PrerequisiteSourceRef
} from '../types/content';
import {
  extractPageMarginData,
  inlineTokensToPlainText,
  parseInlineTokens,
  parseMarkdownBlocks,
  type MarkdownBlock
} from '../utils/markdownParser';
import { getPageStatusMeta, isPublicStatus } from '../utils/pageStatus';
import { MarginNoteCard } from './MarginNoteCard';
import { MarkdownRenderer, renderInlineTokens } from './MarkdownRenderer';
import { PrerequisitesBox } from './PrerequisitesBox';
import { StatusBadge } from './StatusBadge';

interface BookPageViewProps {
  page: BookPageNavItem;
  proseRef: RefObject<HTMLElement>;
  onNavigatePage: (pageId: string, anchorId?: string, recordReturn?: boolean, targetDesc?: string) => void;
  onNavigateSource: (ref: PrerequisiteSourceRef) => void;
}

function splitChapterForIntegratedExercises(blocks: MarkdownBlock[]): {
  beforeExercises: MarkdownBlock[];
  exercisesSectionHeading: Extract<MarkdownBlock, { type: 'heading' }> | null;
  exercisesIntro: MarkdownBlock[];
  afterExercises: MarkdownBlock[];
} {
  const exIdx = blocks.findIndex(
    (b) =>
      b.type === 'heading' &&
      b.level === 2 &&
      inlineTokensToPlainText(b.tokens).includes('演習問題')
  );
  if (exIdx === -1) {
    return {
      beforeExercises: blocks,
      exercisesSectionHeading: null,
      exercisesIntro: [],
      afterExercises: []
    };
  }

  let endExIdx = blocks.length;
  for (let i = exIdx + 1; i < blocks.length; i += 1) {
    const b = blocks[i];
    if (
      b.type === 'hr' ||
      (b.type === 'callout' && b.isHistoricalColumn) ||
      (b.type === 'heading' && b.level === 2)
    ) {
      endExIdx = i;
      break;
    }
  }

  return {
    beforeExercises: blocks.slice(0, exIdx),
    exercisesSectionHeading: blocks[exIdx] as Extract<MarkdownBlock, { type: 'heading' }>,
    exercisesIntro: blocks.slice(exIdx + 1, endExIdx),
    afterExercises: blocks.slice(endExIdx)
  };
}

export function BookPageView({
  page,
  proseRef,
  onNavigatePage,
  onNavigateSource
}: BookPageViewProps) {
  const marginRef = useRef<HTMLDivElement>(null);
  const isPublic = isPublicStatus(page.status);
  const statusMeta = getPageStatusMeta(page.status);

  const parsedMain = useMemo(() => {
    if (!page.rawMarkdown || !isPublic) return [];
    return parseMarkdownBlocks(page.rawMarkdown, { stripTopH1: true });
  }, [page.rawMarkdown, isPublic]);

  const parsedExercises = useMemo(() => {
    if (!page.rawExerciseMarkdown || !isPublic) return [];
    return parseMarkdownBlocks(page.rawExerciseMarkdown, { stripTopH1: true });
  }, [page.rawExerciseMarkdown, isPublic]);

  const splitContent = useMemo(
    () =>
      isPublic && page.rawExerciseMarkdown
        ? splitChapterForIntegratedExercises(parsedMain)
        : null,
    [isPublic, page.rawExerciseMarkdown, parsedMain]
  );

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
    (targetPageId: string, anchorId?: string, targetDesc?: string) => {
      onNavigatePage(targetPageId, anchorId, true, targetDesc);
    },
    [onNavigatePage]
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
            className={`chapter-pager-btn is-prev is-${prevPage.status}`}
            aria-label={`前の章へ：${prevPage.label} ${prevPage.tocTitle}（${getPageStatusMeta(prevPage.status).label}）`}
            onClick={() => onNavigatePage(prevPage.id)}
          >
            <span className="chapter-pager-dir">
              <span>← 前の章へ</span>
              <span className={`chapter-pager-status is-${prevPage.status}`} aria-hidden="true">
                {getPageStatusMeta(prevPage.status).label}
              </span>
            </span>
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
            className={`chapter-pager-btn is-next is-${nextPage.status}`}
            aria-label={`次の章へ：${nextPage.label} ${nextPage.tocTitle}（${getPageStatusMeta(nextPage.status).label}）`}
            onClick={() => onNavigatePage(nextPage.id)}
          >
            <span className="chapter-pager-dir">
              <span className={`chapter-pager-status is-${nextPage.status}`} aria-hidden="true">
                {getPageStatusMeta(nextPage.status).label}
              </span>
              <span>次の章へ →</span>
            </span>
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
        <article ref={proseRef} className="prose-column" aria-label={`${page.label}（${statusMeta.label}）`}>
          <header className="chapter-header">
            <div className="chapter-eyebrow">
              <span>
                {page.groupLabel} {page.groupTitle} ／ {page.label}
              </span>
              <StatusBadge status={page.status} pageId={page.id} />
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
      <article ref={proseRef} className="prose-column" aria-label={`${page.label} 本文（${statusMeta.label}）`}>
        <header className="chapter-header">
          <div className="chapter-eyebrow">
            <span>
              {page.groupLabel} {page.groupTitle} ／ {page.label}
            </span>
            <StatusBadge status={page.status} pageId={page.id} />
          </div>
          <h1 className="chapter-title">
            {renderInlineTokens(titleTokens, page.id, handleLinkNavigate)}
          </h1>
        </header>

        {splitContent ? (
          <>
            <MarkdownRenderer
              blocks={splitContent.beforeExercises}
              currentPageId={page.id}
              marginNotesById={marginNotesById}
              onJumpMarginNote={jumpToMarginNote}
              onNavigateInternal={handleLinkNavigate}
              onNavigateSourceRef={onNavigateSource}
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
                />
                <MarkdownRenderer
                  blocks={parsedExercises}
                  currentPageId={page.id}
                  marginNotesById={marginNotesById}
                  onJumpMarginNote={jumpToMarginNote}
                  onNavigateInternal={handleLinkNavigate}
                  onNavigateSourceRef={onNavigateSource}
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
            />
          </>
        ) : (
          <MarkdownRenderer
            blocks={parsedMain}
            currentPageId={page.id}
            marginNotesById={marginNotesById}
            onJumpMarginNote={jumpToMarginNote}
            onNavigateInternal={handleLinkNavigate}
            onNavigateSourceRef={onNavigateSource}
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
        {hasMarginContent &&
          marginSlots.map((slot) => (
            <div
              key={slot.id}
              data-margin-card={slot.id}
              className="margin-item-positioned"
              style={{ top: positions[slot.id] ?? 0 }}
            >
              {slot.kind === 'prereq' ? (
                <PrerequisitesBox
                  items={slot.items}
                  currentPageId={page.id}
                  onNavigateInternal={handleLinkNavigate}
                  onNavigateSource={onNavigateSource}
                  onExpandChange={recalculate}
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
      </aside>
    </div>
  );
}
