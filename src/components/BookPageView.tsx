import { Fragment, useCallback, useMemo, useRef, type RefObject } from 'react';
import { BOOK_PAGES } from '../data/bookCatalog';
import { PREFACE_MARGIN_NOTES, PREFACE_PREREQUISITES } from '../data/prefaceSidecar';
import { useMarginNotesLayout, type MarginSlotDescriptor } from '../hooks/useMarginNotesLayout';
import type {
  BookPageNavItem,
  MarginNoteItem,
  PrerequisiteItem,
  PrerequisiteSourceRef
} from '../types/content';
import { parseInlineTokens, parseMarkdownBlocks, type MarkdownBlock } from '../utils/markdownParser';
import { MarginNoteCard } from './MarginNoteCard';
import { MarkdownRenderer, renderInlineTokens } from './MarkdownRenderer';
import { PrerequisitesBox } from './PrerequisitesBox';

interface BookPageViewProps {
  page: BookPageNavItem;
  proseRef: RefObject<HTMLElement>;
  onNavigatePage: (pageId: string, anchorId?: string, recordReturn?: boolean, targetDesc?: string) => void;
  onNavigateSource: (ref: PrerequisiteSourceRef) => void;
}

type MarginSlot =
  | { kind: 'prereq'; id: string; anchorId: string; items: PrerequisiteItem[] }
  | { kind: 'note'; id: string; anchorId: string; note: MarginNoteItem };

function splitChapterForIntegratedExercises(blocks: MarkdownBlock[]): {
  beforeExercises: MarkdownBlock[];
  exercisesSectionHeading: Extract<MarkdownBlock, { type: 'heading' }> | null;
  exercisesIntro: MarkdownBlock[];
  afterExercises: MarkdownBlock[];
} {
  const exIdx = blocks.findIndex(
    (b) => b.type === 'heading' && b.level === 2 && b.id === 'sec-0-4'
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

  const isPreface = page.id === 'preface' && page.status === 'published';

  const parsedMain = useMemo(() => {
    if (!page.rawMarkdown || page.status !== 'published') return [];
    return parseMarkdownBlocks(page.rawMarkdown, { stripTopH1: true });
  }, [page.rawMarkdown, page.status]);

  const parsedExercises = useMemo(() => {
    if (!page.rawExerciseMarkdown || page.status !== 'published') return [];
    return parseMarkdownBlocks(page.rawExerciseMarkdown, { stripTopH1: true });
  }, [page.rawExerciseMarkdown, page.status]);

  const titleTokens = useMemo(() => parseInlineTokens(page.title), [page.title]);

  const marginNotesById = useMemo(() => {
    if (!isPreface) return {};
    return Object.fromEntries(PREFACE_MARGIN_NOTES.map((n) => [n.id, n]));
  }, [isPreface]);

  const marginSlots = useMemo<MarginSlot[]>(() => {
    if (!isPreface) return [];
    return [
      { kind: 'prereq', id: 'prereq-sec-0-1', anchorId: 'sec-0-1', items: PREFACE_PREREQUISITES['sec-0-1'] },
      { kind: 'note', id: 'mn-0-1', anchorId: 'mn-0-1', note: PREFACE_MARGIN_NOTES[0] },
      { kind: 'note', id: 'mn-0-2', anchorId: 'mn-0-2', note: PREFACE_MARGIN_NOTES[1] },
      { kind: 'note', id: 'mn-0-3', anchorId: 'mn-0-3', note: PREFACE_MARGIN_NOTES[2] },
      { kind: 'prereq', id: 'prereq-sec-0-2', anchorId: 'sec-0-2', items: PREFACE_PREREQUISITES['sec-0-2'] },
      { kind: 'note', id: 'mn-0-4', anchorId: 'mn-0-4', note: PREFACE_MARGIN_NOTES[3] },
      { kind: 'note', id: 'mn-0-5', anchorId: 'mn-0-5', note: PREFACE_MARGIN_NOTES[4] },
      { kind: 'note', id: 'mn-0-6', anchorId: 'mn-0-6', note: PREFACE_MARGIN_NOTES[5] },
      { kind: 'note', id: 'mn-0-7', anchorId: 'mn-0-7', note: PREFACE_MARGIN_NOTES[6] },
      { kind: 'note', id: 'mn-0-8', anchorId: 'mn-0-8', note: PREFACE_MARGIN_NOTES[7] }
    ];
  }, [isPreface]);

  const layoutDescriptors = useMemo<MarginSlotDescriptor[]>(
    () => marginSlots.map((s) => ({ id: s.id, anchorId: s.anchorId })),
    [marginSlots]
  );

  const { positions, totalHeight, recalculate } = useMarginNotesLayout(
    proseRef,
    marginRef,
    layoutDescriptors,
    isPreface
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

  const splitContent = useMemo(
    () =>
      page.status === 'published' && page.rawExerciseMarkdown
        ? splitChapterForIntegratedExercises(parsedMain)
        : null,
    [page.status, page.rawExerciseMarkdown, parsedMain]
  );

  const renderPager = () => (
    <nav className="chapter-pager" aria-label="前後の章への移動">
      {prevPage ? (
        prevPage.status === 'published' ? (
          <button
            type="button"
            className="chapter-pager-btn is-prev"
            onClick={() => onNavigatePage(prevPage.id)}
          >
            <span className="chapter-pager-dir">← 前の章へ</span>
            <span className="chapter-pager-name">
              {prevPage.label}：{prevPage.tocTitle}
            </span>
          </button>
        ) : (
          <div className="chapter-pager-btn is-prev is-writing" aria-label="前の章（執筆中）">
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
        nextPage.status === 'published' ? (
          <button
            type="button"
            className="chapter-pager-btn is-next"
            onClick={() => onNavigatePage(nextPage.id)}
          >
            <span className="chapter-pager-dir">次の章へ →</span>
            <span className="chapter-pager-name">
              {nextPage.label}：{nextPage.tocTitle}
            </span>
          </button>
        ) : (
          <div className="chapter-pager-btn is-next is-writing" aria-label="次の章（執筆中）">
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

  if (page.status !== 'published') {
    return (
      <div className="tufte-grid">
        <article ref={proseRef} className="prose-column" aria-label={`${page.label} 執筆中`}>
          <header className="chapter-header">
            <p className="chapter-eyebrow">
              {page.groupLabel} {page.groupTitle} ／ {page.label}
              <span className="status-pill is-writing">執筆中</span>
            </p>
            <h1 className="chapter-title">
              {renderInlineTokens(titleTokens, page.id, handleLinkNavigate)}
            </h1>
          </header>

          <div className="draft-chapter-card">
            <p style={{ marginTop: 0, fontWeight: 700 }}>このページは現在執筆中です。</p>
            <p style={{ color: 'var(--text-sub)', marginBottom: 20 }}>
              現在公開しているのは「序文 なぜ数学者は素数に惹かれるのか」です。以降の章・補遺・参考文献は、執筆が整い次第順次公開していきます。
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigatePage('preface')}
            >
              ← 公開中の「序文」へ戻る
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
          <p className="chapter-eyebrow">
            {page.groupLabel} {page.groupTitle} ／ {page.label}
            <span className="status-pill is-published">公開中</span>
          </p>
          <h1 className="chapter-title">
            {renderInlineTokens(titleTokens, page.id, handleLinkNavigate)}
          </h1>
        </header>

        {splitContent ? (
          <>
            <MarkdownRenderer
              blocks={splitContent.beforeExercises}
              currentPageId={page.id}
              prerequisitesBySection={isPreface ? PREFACE_PREREQUISITES : undefined}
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
                    jumpToMarginNote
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
              prerequisitesBySection={isPreface ? PREFACE_PREREQUISITES : undefined}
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
            prerequisitesBySection={isPreface ? PREFACE_PREREQUISITES : undefined}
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
        style={isPreface && totalHeight > 0 ? { minHeight: totalHeight } : undefined}
      >
        {isPreface &&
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
                  onNavigateSource={onNavigateSource}
                  onExpandChange={recalculate}
                />
              ) : (
                <MarginNoteCard note={slot.note} />
              )}
            </div>
          ))}
      </aside>
    </div>
  );
}
