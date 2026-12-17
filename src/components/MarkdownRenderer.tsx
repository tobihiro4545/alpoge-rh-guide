import {
  createContext,
  Fragment,
  useContext,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode
} from 'react';
import { BOOK_PAGE_MAP, resolveBookHref } from '../data/bookCatalog';
import type {
  FigureComponentMap,
  MarginNoteItem,
  PrerequisiteSourceRef
} from '../types/content';
import {
  inlineTokensToPlainText,
  type InlineToken,
  type ListItemAst,
  type MarkdownBlock
} from '../utils/markdownParser';
import { isPublicStatus } from '../utils/pageStatus';
import { buildCitationRelativeHref, isPlainNavigationClick } from '../utils/shareLink';
import {
  BibBacklinksInline,
  BibBacklinksPanel,
  extractBibKeyFromTokens
} from './BibBacklinks';
import { MarginNoteCard } from './MarginNoteCard';
import { MathBlock, MathInline } from './Math';
import { CalculationAccordion, CalloutNote, MathCard, ProofBlock } from './MathBlocks';
import { PrerequisitesBox } from './PrerequisitesBox';
import '../styles/md-table.css';

export interface NavigationOriginMeta {
  citationId?: string;
  bibTargetId?: string;
  citeText?: string;
}

export interface AutoExpandAnchorRequest {
  anchorId: string;
  token: number;
}

export type InternalNavigateHandler = (
  pageId: string,
  anchorId?: string,
  targetDesc?: string,
  originMeta?: NavigationOriginMeta
) => void;

export type CitationRenderScope =
  | 'prose'
  | 'margin-desktop'
  | 'margin-inline'
  | 'table-cell-label';

const CitationRenderScopeContext = createContext<CitationRenderScope>('prose');

export function CitationRenderScopeProvider({
  scope,
  children
}: {
  scope: CitationRenderScope;
  children: ReactNode;
}) {
  return (
    <CitationRenderScopeContext.Provider value={scope}>
      {children}
    </CitationRenderScopeContext.Provider>
  );
}

const EMPTY_FIGURES: FigureComponentMap = {};
const PageFiguresContext = createContext<FigureComponentMap>(EMPTY_FIGURES);

export function PageFiguresProvider({
  figures,
  children
}: {
  figures?: FigureComponentMap;
  children: ReactNode;
}) {
  return (
    <PageFiguresContext.Provider value={figures ?? EMPTY_FIGURES}>
      {children}
    </PageFiguresContext.Provider>
  );
}

interface CitationRefLinkProps {
  citationId: string;
  bibTargetId?: string;
  targetPageId: string;
  anchorId?: string;
  citeText: string;
  onNavigateInternal: InternalNavigateHandler;
  children: ReactNode;
}

function CitationRefLink({
  citationId,
  bibTargetId,
  targetPageId,
  anchorId,
  citeText,
  onNavigateInternal,
  children
}: CitationRefLinkProps) {
  const scope = useContext(CitationRenderScopeContext);
  const href = buildCitationRelativeHref(targetPageId, anchorId ?? bibTargetId);

  const handleClick = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    if (!isPlainNavigationClick(e)) {
      return;
    }
    e.preventDefault();
    onNavigateInternal(targetPageId, anchorId, citeText || undefined, {
      citationId,
      bibTargetId,
      citeText: citeText || undefined
    });
  };

  if (scope === 'table-cell-label') {
    return (
      <a href={href} onClick={handleClick}>
        {children}
      </a>
    );
  }

  const domAnchorId = scope === 'margin-inline' ? `${citationId}--inline` : citationId;

  return (
    <>
      <span
        id={domAnchorId}
        className="citation-anchor-target"
        data-citation-anchor={citationId}
        data-citation-scope={scope}
        aria-hidden="true"
      />
      <a
        href={href}
        className="citation-ref-link"
        data-citation-link={citationId}
        data-citation-scope={scope}
        data-bib-target={bibTargetId}
        onClick={handleClick}
      >
        {children}
      </a>
    </>
  );
}

function InlineAnchorTarget({ id }: { id: string }) {
  const scope = useContext(CitationRenderScopeContext);
  if (scope === 'table-cell-label') {
    return null;
  }
  const domId = scope === 'margin-inline' ? `${id}--inline` : id;
  return <span id={domId} className="inline-anchor-target" />;
}

interface BibEntryParagraphProps {
  block: Extract<MarkdownBlock, { type: 'paragraph' }>;
  bibAnchorIds: string[];
  currentPageId: string;
  onNavigateInternal: InternalNavigateHandler;
  onJumpMarginNote?: (noteId: string) => void;
  marginNotesById?: Record<string, MarginNoteItem>;
}

function BibEntryParagraph({
  block,
  bibAnchorIds,
  currentPageId,
  onNavigateInternal,
  onJumpMarginNote,
  marginNotesById
}: BibEntryParagraphProps) {
  const [expandedBibIds, setExpandedBibIds] = useState<Record<string, boolean>>({});
  const bibKey = extractBibKeyFromTokens(block.tokens);
  const primaryBibId = bibAnchorIds[0];

  const toggleBibPanel = (bibId: string) => {
    setExpandedBibIds((prev) => ({ ...prev, [bibId]: !prev[bibId] }));
  };

  const closeBibPanel = (bibId: string) => {
    setExpandedBibIds((prev) => (prev[bibId] ? { ...prev, [bibId]: false } : prev));
  };

  const blockBibId = block.id?.startsWith('bib-') ? block.id : undefined;

  return (
    <div
      id={block.id}
      className="prose-block bib-entry-block"
      data-bib-entry={primaryBibId}
    >
      <p>
        {blockBibId && (
          <BibBacklinksInline
            bibId={blockBibId}
            bibKey={bibKey}
            panelId={`bib-panel-${blockBibId}`}
            isExpanded={Boolean(expandedBibIds[blockBibId])}
            onToggleExpand={() => toggleBibPanel(blockBibId)}
            onClose={() => closeBibPanel(blockBibId)}
          />
        )}
        {renderInlineTokens(
          block.tokens,
          currentPageId,
          onNavigateInternal,
          onJumpMarginNote,
          marginNotesById,
          (bibId) =>
            bibId === blockBibId ? null : (
              <BibBacklinksInline
                bibId={bibId}
                bibKey={bibKey}
                panelId={`bib-panel-${bibId}`}
                isExpanded={Boolean(expandedBibIds[bibId])}
                onToggleExpand={() => toggleBibPanel(bibId)}
                onClose={() => closeBibPanel(bibId)}
              />
            )
        )}
      </p>
      {bibAnchorIds.map(
        (bibId) =>
          expandedBibIds[bibId] && (
            <BibBacklinksPanel
              key={bibId}
              bibId={bibId}
              bibKey={bibKey}
              panelId={`bib-panel-${bibId}`}
              onClose={() => closeBibPanel(bibId)}
            />
          )
      )}
    </div>
  );
}

function collectBibAnchorIdsFromTokens(tokens: InlineToken[], out: string[]): void {
  for (const tok of tokens) {
    if (tok.type === 'anchor' && tok.id.startsWith('bib-')) {
      if (!out.includes(tok.id)) {
        out.push(tok.id);
      }
    } else if (tok.type === 'strong' || tok.type === 'em' || tok.type === 'link') {
      collectBibAnchorIdsFromTokens(tok.children, out);
    }
  }
}

interface MarkdownRendererProps {
  blocks: MarkdownBlock[];
  currentPageId: string;
  marginNotesById?: Record<string, MarginNoteItem>;
  onJumpMarginNote?: (noteId: string) => void;
  onNavigateInternal: InternalNavigateHandler;
  onNavigateSourceRef?: (ref: PrerequisiteSourceRef) => void;
  autoExpandAnchor?: AutoExpandAnchorRequest | null;
  groupExercises?: boolean;
}

export function renderInlineTokens(
  tokens: InlineToken[],
  currentPageId: string,
  onNavigateInternal: InternalNavigateHandler,
  onJumpMarginNote?: (noteId: string) => void,
  marginNotesById?: Record<string, MarginNoteItem>,
  renderBibAnchorSuffix?: (bibId: string) => ReactNode
): ReactNode {
  return tokens.map((tok, idx) => {
    switch (tok.type) {
      case 'text':
        return <Fragment key={idx}>{tok.value}</Fragment>;
      case 'math':
        return <MathInline key={idx} tex={tok.tex} />;
      case 'code':
        return (
          <code key={idx} className="inline-code">
            {tok.value}
          </code>
        );
      case 'strong':
        return (
          <strong key={idx}>
            {renderInlineTokens(
              tok.children,
              currentPageId,
              onNavigateInternal,
              onJumpMarginNote,
              marginNotesById,
              renderBibAnchorSuffix
            )}
          </strong>
        );
      case 'em':
        return (
          <em key={idx}>
            {renderInlineTokens(
              tok.children,
              currentPageId,
              onNavigateInternal,
              onJumpMarginNote,
              marginNotesById,
              renderBibAnchorSuffix
            )}
          </em>
        );
      case 'anchor':
        if (renderBibAnchorSuffix && tok.id.startsWith('bib-')) {
          return (
            <Fragment key={idx}>
              <span id={tok.id} className="inline-anchor-target" />
              {renderBibAnchorSuffix(tok.id)}
            </Fragment>
          );
        }
        return <InlineAnchorTarget key={idx} id={tok.id} />;
      case 'marginRef': {
        const num = marginNotesById?.[tok.noteId]?.markerNumber ?? tok.markerNumber;
        return (
          <button
            key={idx}
            type="button"
            className="margin-marker"
            data-margin-anchor={tok.noteId}
            onClick={() => onJumpMarginNote?.(tok.noteId)}
            aria-label={`マージンノート 注${num} を表示`}
          >
            注{num}
          </button>
        );
      }
      case 'link': {
        const resolved = resolveBookHref(tok.href, currentPageId);
        if (resolved.kind === 'external' && resolved.url) {
          return (
            <a key={idx} href={resolved.url} target="_blank" rel="noopener noreferrer">
              {renderInlineTokens(
                tok.children,
                currentPageId,
                onNavigateInternal,
                onJumpMarginNote,
                marginNotesById,
                renderBibAnchorSuffix
              )}
            </a>
          );
        }
        const targetPage = resolved.pageId ? BOOK_PAGE_MAP[resolved.pageId] : undefined;
        // 未執筆（writing）の章・ページへの本文内・演習内・注釈内リンクは無効化し、通常のテキストとして表示する
        if (!targetPage || !isPublicStatus(targetPage.status)) {
          return (
            <span key={idx}>
              {renderInlineTokens(
                tok.children,
                currentPageId,
                onNavigateInternal,
                onJumpMarginNote,
                marginNotesById,
                renderBibAnchorSuffix
              )}
            </span>
          );
        }
        const renderedChildren = renderInlineTokens(
          tok.children,
          currentPageId,
          onNavigateInternal,
          onJumpMarginNote,
          marginNotesById,
          renderBibAnchorSuffix
        );
        if (tok.citationId) {
          const citeText = inlineTokensToPlainText(tok.children).replace(/\s+/g, ' ').trim();
          return (
            <CitationRefLink
              key={idx}
              citationId={tok.citationId}
              bibTargetId={tok.bibTargetId ?? resolved.anchorId}
              targetPageId={targetPage.id}
              anchorId={resolved.anchorId}
              citeText={citeText}
              onNavigateInternal={onNavigateInternal}
            >
              {renderedChildren}
            </CitationRefLink>
          );
        }
        return (
          <a
            key={idx}
            href={`#${resolved.anchorId ?? targetPage.id}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigateInternal(targetPage.id, resolved.anchorId);
            }}
          >
            {renderedChildren}
          </a>
        );
      }
      default:
        return null;
    }
  });
}

export function renderCompactBlocks(
  blocks: MarkdownBlock[],
  currentPageId: string,
  onNavigateInternal: InternalNavigateHandler
): ReactNode {
  return blocks.map((blk, idx) => {
    switch (blk.type) {
      case 'paragraph':
        return (
          <p key={idx}>
            {renderInlineTokens(blk.tokens, currentPageId, onNavigateInternal)}
          </p>
        );
      case 'mathDisplay':
        return (
          <div key={idx} className="prereq-formula-wrap">
            <MathInline tex={blk.tex} />
          </div>
        );
      case 'list': {
        const listChildren = blk.items.map((item, iIdx) => (
          <li key={iIdx}>
            {renderCompactBlocks(item.blocks, currentPageId, onNavigateInternal)}
          </li>
        ));
        if (blk.ordered) {
          return (
            <ol
              key={idx}
              className="md-list"
              start={blk.start && blk.start !== 1 ? blk.start : undefined}
            >
              {listChildren}
            </ol>
          );
        }
        return (
          <ul key={idx} className="md-list">
            {listChildren}
          </ul>
        );
      }
      case 'blockquote':
        return (
          <blockquote key={idx} className="md-blockquote">
            {renderCompactBlocks(blk.blocks, currentPageId, onNavigateInternal)}
          </blockquote>
        );
      case 'codeBlock':
        return (
          <pre key={idx} className="md-code-block">
            <code>{blk.code}</code>
          </pre>
        );
      case 'hr':
        return <hr key={idx} className="section-divider" />;
      default:
        return null;
    }
  });
}

function splitIntoExerciseCards(blocks: MarkdownBlock[]): {
  intro: MarkdownBlock[];
  cards: { heading: Extract<MarkdownBlock, { type: 'heading' }>; body: MarkdownBlock[] }[];
} {
  const intro: MarkdownBlock[] = [];
  const cards: { heading: Extract<MarkdownBlock, { type: 'heading' }>; body: MarkdownBlock[] }[] = [];

  for (const blk of blocks) {
    if (blk.type === 'hr') continue;
    if (blk.type === 'heading' && blk.level === 3) {
      cards.push({ heading: blk, body: [] });
    } else if (cards.length > 0) {
      cards[cards.length - 1].body.push(blk);
    } else {
      intro.push(blk);
    }
  }
  return { intro, cards };
}

export function MarkdownRenderer({
  blocks,
  currentPageId,
  marginNotesById,
  onJumpMarginNote,
  onNavigateInternal,
  onNavigateSourceRef,
  autoExpandAnchor,
  groupExercises = false
}: MarkdownRendererProps) {
  const pageFigures = useContext(PageFiguresContext);

  const renderListItems = (items: ListItemAst[], ordered: boolean, start?: number) => {
    const listItems = items.map((item, idx) => (
      <li key={idx}>
        <MarkdownRenderer
          blocks={item.blocks}
          currentPageId={currentPageId}
          marginNotesById={marginNotesById}
          onJumpMarginNote={onJumpMarginNote}
          onNavigateInternal={onNavigateInternal}
          onNavigateSourceRef={onNavigateSourceRef}
          autoExpandAnchor={autoExpandAnchor}
        />
      </li>
    ));
    if (ordered) {
      return (
        <ol className="md-list" start={start && start !== 1 ? start : undefined}>
          {listItems}
        </ol>
      );
    }
    return <ul className="md-list">{listItems}</ul>;
  };

  if (groupExercises) {
    const { intro, cards } = splitIntoExerciseCards(blocks);
    return (
      <>
        {intro.length > 0 && (
          <div className="exercises-intro-box">
            <MarkdownRenderer
              blocks={intro}
              currentPageId={currentPageId}
              marginNotesById={marginNotesById}
              onJumpMarginNote={onJumpMarginNote}
              onNavigateInternal={onNavigateInternal}
              onNavigateSourceRef={onNavigateSourceRef}
              autoExpandAnchor={autoExpandAnchor}
            />
          </div>
        )}
        <div className="exercise-cards-stack">
          {cards.map((card, cIdx) => (
            <section
              key={card.heading.id ?? cIdx}
              id={card.heading.id}
              className="exercise-card"
              aria-label="演習問題"
            >
              <h3 className="exercise-card-title">
                {renderInlineTokens(
                  card.heading.tokens,
                  currentPageId,
                  onNavigateInternal,
                  onJumpMarginNote,
                  marginNotesById
                )}
              </h3>
              <div className="exercise-card-body">
                <MarkdownRenderer
                  blocks={card.body}
                  currentPageId={currentPageId}
                  marginNotesById={marginNotesById}
                  onJumpMarginNote={onJumpMarginNote}
                  onNavigateInternal={onNavigateInternal}
                  onNavigateSourceRef={onNavigateSourceRef}
                  autoExpandAnchor={autoExpandAnchor}
                />
              </div>
            </section>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      {blocks.map((blk, idx) => {
        switch (blk.type) {
          case 'hr':
            return <hr key={idx} className="section-divider" />;

          case 'heading': {
            if (blk.level === 2) {
              return (
                <h2
                  key={idx}
                  id={blk.id}
                  className="section-heading"
                  data-margin-anchor={blk.id}
                >
                  {renderInlineTokens(
                    blk.tokens,
                    currentPageId,
                    onNavigateInternal,
                    onJumpMarginNote,
                    marginNotesById
                  )}
                </h2>
              );
            }
            if (blk.level === 3) {
              return (
                <h3 key={idx} id={blk.id} className="subsection-heading">
                  {renderInlineTokens(
                    blk.tokens,
                    currentPageId,
                    onNavigateInternal,
                    onJumpMarginNote,
                    marginNotesById
                  )}
                </h3>
              );
            }
            return (
              <h4 key={idx} id={blk.id} className="minor-heading">
                {renderInlineTokens(
                  blk.tokens,
                  currentPageId,
                  onNavigateInternal,
                  onJumpMarginNote,
                  marginNotesById
                )}
              </h4>
            );
          }

          case 'paragraph': {
            if (currentPageId === 'bibliography') {
              const bibAnchorIds: string[] = [];
              if (blk.id?.startsWith('bib-')) {
                bibAnchorIds.push(blk.id);
              }
              collectBibAnchorIdsFromTokens(blk.tokens, bibAnchorIds);
              if (bibAnchorIds.length > 0) {
                return (
                  <BibEntryParagraph
                    key={idx}
                    block={blk}
                    bibAnchorIds={bibAnchorIds}
                    currentPageId={currentPageId}
                    onNavigateInternal={onNavigateInternal}
                    onJumpMarginNote={onJumpMarginNote}
                    marginNotesById={marginNotesById}
                  />
                );
              }
            }
            return (
              <div key={idx} id={blk.id} className="prose-block">
                <p>
                  {renderInlineTokens(
                    blk.tokens,
                    currentPageId,
                    onNavigateInternal,
                    onJumpMarginNote,
                    marginNotesById
                  )}
                </p>
              </div>
            );
          }

          case 'prereqBlock': {
            if (blk.items.length === 0) return null;
            return (
              <div
                key={idx}
                className="inline-margin-only"
                data-margin-anchor={!blk.sectionId ? blk.id : undefined}
              >
                <CitationRenderScopeProvider scope="margin-inline">
                  <PrerequisitesBox
                    items={blk.items}
                    currentPageId={currentPageId}
                    onNavigateInternal={onNavigateInternal}
                    onNavigateSource={onNavigateSourceRef}
                    autoExpandAnchorId={autoExpandAnchor?.anchorId}
                    autoExpandToken={autoExpandAnchor?.token}
                  />
                </CitationRenderScopeProvider>
              </div>
            );
          }

          case 'marginBlock': {
            const note = marginNotesById?.[blk.noteId];
            if (!note) return null;
            return (
              <div key={idx} id={`inline-${note.id}`} className="inline-margin-only">
                <CitationRenderScopeProvider scope="margin-inline">
                  <MarginNoteCard
                    note={note}
                    inline
                    currentPageId={currentPageId}
                    onNavigate={onNavigateInternal}
                  />
                </CitationRenderScopeProvider>
              </div>
            );
          }

          case 'mathDisplay':
            return <MathBlock key={idx} tex={blk.tex} />;

          case 'mathCard': {
            return (
              <MathCard
                key={idx}
                id={blk.id}
                kind={blk.kind}
                title={renderInlineTokens(
                  blk.titleTokens,
                  currentPageId,
                  onNavigateInternal,
                  onJumpMarginNote,
                  marginNotesById
                )}
                ariaLabel={inlineTokensToPlainText(blk.titleTokens)}
              >
                <MarkdownRenderer
                  blocks={blk.blocks}
                  currentPageId={currentPageId}
                  marginNotesById={marginNotesById}
                  onJumpMarginNote={onJumpMarginNote}
                  onNavigateInternal={onNavigateInternal}
                  onNavigateSourceRef={onNavigateSourceRef}
                  autoExpandAnchor={autoExpandAnchor}
                />
              </MathCard>
            );
          }

          case 'proof':
            return (
              <ProofBlock key={idx} id={blk.id}>
                <MarkdownRenderer
                  blocks={blk.blocks}
                  currentPageId={currentPageId}
                  marginNotesById={marginNotesById}
                  onJumpMarginNote={onJumpMarginNote}
                  onNavigateInternal={onNavigateInternal}
                  onNavigateSourceRef={onNavigateSourceRef}
                  autoExpandAnchor={autoExpandAnchor}
                />
              </ProofBlock>
            );

          case 'callout': {
            const hasTitle = blk.titleTokens.length > 0;
            return (
              <CalloutNote
                key={idx}
                id={blk.id}
                title={
                  hasTitle
                    ? renderInlineTokens(
                        blk.titleTokens,
                        currentPageId,
                        onNavigateInternal,
                        onJumpMarginNote,
                        marginNotesById
                      )
                    : undefined
                }
                ariaLabel={hasTitle ? inlineTokensToPlainText(blk.titleTokens) : undefined}
                variant={blk.variant}
                isHistoricalColumn={blk.isHistoricalColumn}
              >
                <MarkdownRenderer
                  blocks={blk.blocks}
                  currentPageId={currentPageId}
                  marginNotesById={marginNotesById}
                  onJumpMarginNote={onJumpMarginNote}
                  onNavigateInternal={onNavigateInternal}
                  onNavigateSourceRef={onNavigateSourceRef}
                  autoExpandAnchor={autoExpandAnchor}
                />
              </CalloutNote>
            );
          }

          case 'details':
            return (
              <CalculationAccordion
                key={idx}
                id={blk.id}
                summary={renderInlineTokens(
                  blk.summaryTokens,
                  currentPageId,
                  onNavigateInternal,
                  onJumpMarginNote,
                  marginNotesById
                )}
              >
                <MarkdownRenderer
                  blocks={blk.blocks}
                  currentPageId={currentPageId}
                  marginNotesById={marginNotesById}
                  onJumpMarginNote={onJumpMarginNote}
                  onNavigateInternal={onNavigateInternal}
                  onNavigateSourceRef={onNavigateSourceRef}
                  autoExpandAnchor={autoExpandAnchor}
                />
              </CalculationAccordion>
            );

          case 'figureWidget': {
            const hasTitle = blk.titleTokens.length > 0;
            const FigureComponent = Object.prototype.hasOwnProperty.call(pageFigures, blk.figureId)
              ? pageFigures[blk.figureId]
              : undefined;
            return (
              <div key={idx} id={blk.id}>
                {FigureComponent ? (
                  <FigureComponent />
                ) : (
                  <CalloutNote
                    title={
                      hasTitle
                        ? renderInlineTokens(
                            blk.titleTokens,
                            currentPageId,
                            onNavigateInternal,
                            onJumpMarginNote,
                            marginNotesById
                          )
                        : undefined
                    }
                    ariaLabel={hasTitle ? inlineTokensToPlainText(blk.titleTokens) : undefined}
                    variant="tip"
                  >
                    <p>
                      {renderInlineTokens(
                        blk.captionTokens,
                        currentPageId,
                        onNavigateInternal,
                        onJumpMarginNote,
                        marginNotesById
                      )}
                    </p>
                  </CalloutNote>
                )}
              </div>
            );
          }

          case 'svgFigure': {
            const SvgFigureComponent = Object.prototype.hasOwnProperty.call(
              pageFigures,
              blk.figureKey
            )
              ? pageFigures[blk.figureKey]
              : undefined;
            return SvgFigureComponent ? <SvgFigureComponent key={idx} /> : null;
          }

          case 'blockquote':
            return (
              <blockquote key={idx} className="md-blockquote">
                <MarkdownRenderer
                  blocks={blk.blocks}
                  currentPageId={currentPageId}
                  marginNotesById={marginNotesById}
                  onJumpMarginNote={onJumpMarginNote}
                  onNavigateInternal={onNavigateInternal}
                  onNavigateSourceRef={onNavigateSourceRef}
                  autoExpandAnchor={autoExpandAnchor}
                />
              </blockquote>
            );

          case 'table':
            return (
              <div key={idx} id={blk.id} className="md-table-wrap">
                <table className="md-table">
                  <thead>
                    <tr>
                      {blk.headers.map((cell, cIdx) => (
                        <th key={cIdx} scope="col">
                          {renderInlineTokens(
                            cell,
                            currentPageId,
                            onNavigateInternal,
                            onJumpMarginNote,
                            marginNotesById
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {blk.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => {
                          const headerTokens = blk.headers[cIdx];
                          const isEmptyCell =
                            cIdx > 0 &&
                            cell.every((tok) => tok.type === 'text' && tok.value.trim() === '');
                          return (
                            <td
                              key={cIdx}
                              className={isEmptyCell ? 'md-table-cell-empty' : undefined}
                            >
                              {headerTokens && headerTokens.length > 0 && (
                                <span className="md-table-cell-label">
                                  <CitationRenderScopeProvider scope="table-cell-label">
                                    {renderInlineTokens(
                                      headerTokens,
                                      currentPageId,
                                      onNavigateInternal,
                                      onJumpMarginNote,
                                      marginNotesById
                                    )}
                                  </CitationRenderScopeProvider>
                                </span>
                              )}
                              <span className="md-table-cell-value">
                                {renderInlineTokens(
                                  cell,
                                  currentPageId,
                                  onNavigateInternal,
                                  onJumpMarginNote,
                                  marginNotesById
                                )}
                              </span>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'list':
            return (
              <Fragment key={idx}>
                {renderListItems(blk.items, blk.ordered, blk.start)}
              </Fragment>
            );

          case 'codeBlock':
            return (
              <pre key={idx} className="md-code-block">
                <code>{blk.code}</code>
              </pre>
            );

          case 'dagMap':
            return (
              <div key={idx} className="dag-card" role="region" aria-label="全体の論理依存マップ">
                <div className="dag-card-title">論理依存マップ（公開済みの章をクリックで移動）</div>
                <div className="dag-grid">
                  {blk.nodes.map((node) => {
                    const page = BOOK_PAGE_MAP[node.chapterId];
                    const isPub = page ? isPublicStatus(page.status) : false;
                    if (!page || !isPub) {
                      return (
                        <div
                          key={node.code}
                          className="dag-node-btn is-writing"
                          aria-label={`${node.code} ${node.label}`}
                        >
                          <span className="dag-node-code">{node.code}</span>
                          <span className="dag-node-label">{node.label}</span>
                        </div>
                      );
                    }
                    return (
                      <button
                        key={node.code}
                        type="button"
                        className="dag-node-btn is-public"
                        aria-label={`${node.code} ${node.label}`}
                        onClick={() => onNavigateInternal(node.chapterId)}
                      >
                        <span className="dag-node-code">{node.code}</span>
                        <span className="dag-node-label">{node.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );

          default:
            return null;
        }
      })}
    </>
  );
}
