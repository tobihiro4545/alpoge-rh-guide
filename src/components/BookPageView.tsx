import { Fragment, useCallback, useMemo, useRef, type RefObject } from 'react';
import { BOOK_PAGES, BOOK_PAGE_MAP } from '../data/bookCatalog';
import { PREFACE_MARGIN_NOTES, PREFACE_PREREQUISITES } from '../data/prefaceSidecar';
import { useMarginNotesLayout, type MarginSlotDescriptor } from '../hooks/useMarginNotesLayout';
import type { MarginNoteItem, PrerequisiteItem, PrerequisiteSourceRef, BookPageNavItem } from '../types/content';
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
    if (b.type === 'hr' || (b.type === 'callout' && b.isHistoricalColumn) || (b.type === 'heading' && b.level === 2)) {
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
  const refPrefix =
    page.id === 'roadmap'
      ? 'roadmap'
      : page.id === 'notation'
        ? 'notation'
        : page.id === 'bibliography'
          ? 'bib'
          : undefined;

  const parsedMain = useMemo(() => {
    if (!page.rawMarkdown) return [];
    return parseMarkdownBlocks(page.rawMarkdown, {
      stripTopH1: page.status === 'published',
      refSectionPrefix: refPrefix
    });
  }, [page.rawMarkdown, page.status, refPrefix]);

  const parsedExercises = useMemo(() => {
    if (!page.rawExerciseMarkdown) return [];
    return parseMarkdownBlocks(page.rawExerciseMarkdown, { stripTopH1: true });
  }, [page.rawExerciseMarkdown]);

  const parsedSyllabusPrereqs = useMemo(() => {
    if (!page.syllabusPrereqs) return [];
    return parseMarkdownBlocks(page.syllabusPrereqs);
  }, [page.syllabusPrereqs]);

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
      { kind: 'prereq', id: 'prereq-sec-0-2', anchorId: 'sec-0-2', items: PREFACE_PREREQUISITES['sec-0-2'] },
      { kind: 'note', id: 'mn-0-3', anchorId: 'mn-0-3', note: PREFACE_MARGIN_NOTES[2] },
      { kind: 'note', id: 'mn-0-4', anchorId: 'mn-0-4', note: PREFACE_MARGIN_NOTES[3] },
      { kind: 'prereq', id: 'prereq-sec-0-3', anchorId: 'sec-0-3', items: PREFACE_PREREQUISITES['sec-0-3'] },
      { kind: 'note', id: 'mn-0-5', anchorId: 'mn-0-5', note: PREFACE_MARGIN_NOTES[4] }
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
      page.rawExerciseMarkdown
        ? splitChapterForIntegratedExercises(parsedMain)
        : null,
    [page.rawExerciseMarkdown, parsedMain]
  );

  const dependentPages = useMemo(
    () => (page.syllabusDependents ?? []).map((id) => BOOK_PAGE_MAP[id]).filter(Boolean),
    [page.syllabusDependents]
  );

  const renderCompanionSidePanel = () => {
    if (isPreface) return null;

    if (page.status === 'syllabus') {
      return (
        <div className="companion-card">
          <div className="companion-card-section">
            <h3 className="companion-card-title">前提とする前章の道具</h3>
            {parsedSyllabusPrereqs.length > 0 ? (
              <MarkdownRenderer
                blocks={parsedSyllabusPrereqs}
                currentPageId={page.id}
                onNavigateInternal={handleLinkNavigate}
              />
            ) : (
              <p className="companion-muted">前章までの基礎事項</p>
            )}
          </div>

          {dependentPages.length > 0 && (
            <div className="companion-card-section">
              <h3 className="companion-card-title">この章が土台となる後続の章</h3>
              <ul className="companion-link-list">
                {dependentPages.map((dep) => (
                  <li key={dep.id}>
                    <button
                      type="button"
                      className="companion-chip-btn"
                      onClick={() => handleLinkNavigate(dep.id)}
                    >
                      <span className="companion-chip-badge">{dep.badge}</span>
                      <span>
                        {dep.label}：{dep.tocTitle}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {page.filePath && (
            <div className="companion-card-section">
              <h3 className="companion-card-title">本編執筆のステータス</h3>
              <p className="companion-muted">
                現在この章は <code>outline.md</code> の詳細シラバスを表示しています。本編原稿（
                <code>{page.filePath}</code>）を執筆すると自動的に本編組版へ切り替わります。
              </p>
            </div>
          )}
        </div>
      );
    }

    // Reference docs (roadmap / notation / bibliography)
    return (
      <div className="companion-card">
        <div className="companion-card-section">
          <h3 className="companion-card-title">資料ファイル案内</h3>
          <p className="companion-muted">
            ソース：<code>{page.filePath}</code>
          </p>
          <p className="companion-muted">
            本編・演習の用語や相互参照の正本としてそのまま読み込まれています。
          </p>
        </div>

        {page.sections.length > 0 && (
          <div className="companion-card-section">
            <h3 className="companion-card-title">この資料内の見出しジャンプ</h3>
            <ul className="companion-sec-jump-list">
              {page.sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className="companion-sec-jump-link">
                    <span className="companion-sec-num">{sec.label}</span>
                    <span>{sec.tocTitle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="tufte-grid">
      <article ref={proseRef} className="prose-column" aria-label={`${page.label} 本文`}>
        <header className="chapter-header">
          <p className="chapter-eyebrow">
            {page.groupLabel} {page.groupTitle} ／ {page.label}
            {page.status === 'syllabus' && (
              <span className="status-pill is-syllabus">シラバス（本編執筆予定）</span>
            )}
            {page.status === 'published' && page.kind === 'preface' && (
              <span className="status-pill is-published">本編収録済み</span>
            )}
          </p>
          <h1 className="chapter-title">
            {renderInlineTokens(titleTokens, page.id, handleLinkNavigate)}
          </h1>
          {page.status === 'syllabus' && (
            <p className="chapter-lead">
              以下は <code>outline.md</code> §5 に基づく「{page.label}」の設計シラバスです（本編{' '}
              <code>{page.filePath}</code> は未作成のため、執筆後にこの画面へ自動的に本編が反映されます）。
            </p>
          )}
        </header>

        {page.status === 'syllabus' && (
          <div className="inline-margin-only">{renderCompanionSidePanel()}</div>
        )}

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

        <nav className="chapter-pager" aria-label="前後の章への移動">
          {prevPage ? (
            <button
              type="button"
              className="chapter-pager-btn is-prev"
              onClick={() => onNavigatePage(prevPage.id)}
            >
              <span className="chapter-pager-dir">← 前へ</span>
              <span className="chapter-pager-name">
                {prevPage.label}：{prevPage.tocTitle}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextPage ? (
            <button
              type="button"
              className="chapter-pager-btn is-next"
              onClick={() => onNavigatePage(nextPage.id)}
            >
              <span className="chapter-pager-dir">次へ →</span>
              <span className="chapter-pager-name">
                {nextPage.label}：{nextPage.tocTitle}
              </span>
            </button>
          ) : (
            <div />
          )}
        </nav>
      </article>

      <aside
        ref={marginRef}
        className="margin-column"
        aria-label="前提知識とマージンノート"
        style={isPreface && totalHeight > 0 ? { minHeight: totalHeight } : undefined}
      >
        {isPreface
          ? marginSlots.map((slot) => (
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
            ))
          : renderCompanionSidePanel()}
      </aside>
    </div>
  );
}
