import { Fragment, type ReactNode } from 'react';
import { BOOK_PAGE_MAP, resolveBookHref } from '../data/bookCatalog';
import type { MarginNoteItem, PrerequisiteItem, PrerequisiteSourceRef } from '../types/content';
import type { InlineToken, ListItemAst, MarkdownBlock } from '../utils/markdownParser';
import { InteractivePrimeBarcode } from './InteractivePrimeBarcode';
import { InteractivePrimeStaircase } from './InteractivePrimeStaircase';
import { LogIntegralFigure } from './LogIntegralFigure';
import { MarginNoteCard } from './MarginNoteCard';
import { MathBlock, MathInline } from './Math';
import { CalculationAccordion, CalloutNote, MathCard, ProofBlock } from './MathBlocks';
import { PrerequisitesBox } from './PrerequisitesBox';

interface MarkdownRendererProps {
  blocks: MarkdownBlock[];
  currentPageId: string;
  prerequisitesBySection?: Record<string, PrerequisiteItem[]>;
  marginNotesById?: Record<string, MarginNoteItem>;
  onJumpMarginNote?: (noteId: string) => void;
  onNavigateInternal: (pageId: string, anchorId?: string, targetDesc?: string) => void;
  onNavigateSourceRef?: (ref: PrerequisiteSourceRef) => void;
  groupExercises?: boolean;
}

export function renderInlineTokens(
  tokens: InlineToken[],
  currentPageId: string,
  onNavigateInternal: (pageId: string, anchorId?: string, targetDesc?: string) => void,
  onJumpMarginNote?: (noteId: string) => void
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
            {renderInlineTokens(tok.children, currentPageId, onNavigateInternal, onJumpMarginNote)}
          </strong>
        );
      case 'em':
        return (
          <em key={idx}>
            {renderInlineTokens(tok.children, currentPageId, onNavigateInternal, onJumpMarginNote)}
          </em>
        );
      case 'marginRef':
        return (
          <button
            key={idx}
            type="button"
            className="margin-marker"
            onClick={() => onJumpMarginNote?.(tok.noteId)}
            aria-label={`マージンノート 注${tok.markerNumber} を表示`}
          >
            注{tok.markerNumber}
          </button>
        );
      case 'link': {
        const resolved = resolveBookHref(tok.href, currentPageId);
        if (resolved.kind === 'external' && resolved.url) {
          return (
            <a key={idx} href={resolved.url} target="_blank" rel="noopener noreferrer">
              {renderInlineTokens(tok.children, currentPageId, onNavigateInternal, onJumpMarginNote)}
            </a>
          );
        }
        return (
          <a
            key={idx}
            href={`#${resolved.anchorId ?? resolved.pageId ?? ''}`}
            onClick={(e) => {
              e.preventDefault();
              if (resolved.pageId) {
                onNavigateInternal(resolved.pageId, resolved.anchorId);
              }
            }}
          >
            {renderInlineTokens(tok.children, currentPageId, onNavigateInternal, onJumpMarginNote)}
          </a>
        );
      }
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
  prerequisitesBySection,
  marginNotesById,
  onJumpMarginNote,
  onNavigateInternal,
  onNavigateSourceRef,
  groupExercises = false
}: MarkdownRendererProps) {
  const renderListItems = (items: ListItemAst[], ordered: boolean) => {
    const ListTag = ordered ? 'ol' : 'ul';
    return (
      <ListTag className="md-list">
        {items.map((item, idx) => {
          const marginNote = item.marginAnchorId ? marginNotesById?.[item.marginAnchorId] : undefined;
          return (
            <li key={idx} data-margin-anchor={item.marginAnchorId}>
              <MarkdownRenderer
                blocks={item.blocks}
                currentPageId={currentPageId}
                marginNotesById={marginNotesById}
                onJumpMarginNote={onJumpMarginNote}
                onNavigateInternal={onNavigateInternal}
                onNavigateSourceRef={onNavigateSourceRef}
              />
              {marginNote && (
                <div id={`inline-${marginNote.id}`} className="inline-margin-only">
                  <MarginNoteCard note={marginNote} inline />
                </div>
              )}
            </li>
          );
        })}
      </ListTag>
    );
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
                  onJumpMarginNote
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
            const inlinePrereqs = blk.id ? prerequisitesBySection?.[blk.id] : undefined;
            if (blk.level === 2) {
              return (
                <Fragment key={idx}>
                  <h2
                    id={blk.id}
                    className="section-heading"
                    data-margin-anchor={inlinePrereqs ? blk.id : undefined}
                  >
                    {renderInlineTokens(blk.tokens, currentPageId, onNavigateInternal, onJumpMarginNote)}
                  </h2>
                  {inlinePrereqs && inlinePrereqs.length > 0 && (
                    <div className="inline-margin-only">
                      <PrerequisitesBox
                        items={inlinePrereqs}
                        onNavigateSource={onNavigateSourceRef}
                      />
                    </div>
                  )}
                </Fragment>
              );
            }
            if (blk.level === 3) {
              return (
                <h3 key={idx} id={blk.id} className="subsection-heading">
                  {renderInlineTokens(blk.tokens, currentPageId, onNavigateInternal, onJumpMarginNote)}
                </h3>
              );
            }
            return (
              <h4 key={idx} id={blk.id} className="minor-heading">
                {renderInlineTokens(blk.tokens, currentPageId, onNavigateInternal, onJumpMarginNote)}
              </h4>
            );
          }

          case 'paragraph': {
            const marginNote = blk.marginAnchorId ? marginNotesById?.[blk.marginAnchorId] : undefined;
            return (
              <Fragment key={idx}>
                <div id={blk.id} className="prose-block" data-margin-anchor={blk.marginAnchorId}>
                  <p>
                    {renderInlineTokens(
                      blk.tokens,
                      currentPageId,
                      onNavigateInternal,
                      onJumpMarginNote
                    )}
                  </p>
                </div>
                {marginNote && (
                  <div id={`inline-${marginNote.id}`} className="inline-margin-only">
                    <MarginNoteCard note={marginNote} inline />
                  </div>
                )}
              </Fragment>
            );
          }

          case 'mathDisplay':
            return <MathBlock key={idx} tex={blk.tex} />;

          case 'mathCard': {
            const marginNote = blk.marginAnchorId ? marginNotesById?.[blk.marginAnchorId] : undefined;
            return (
              <Fragment key={idx}>
                <MathCard
                  id={blk.id}
                  kind={blk.kind}
                  title={blk.title}
                  marginAnchorId={blk.marginAnchorId}
                >
                  <MarkdownRenderer
                    blocks={blk.blocks}
                    currentPageId={currentPageId}
                    marginNotesById={marginNotesById}
                    onJumpMarginNote={onJumpMarginNote}
                    onNavigateInternal={onNavigateInternal}
                    onNavigateSourceRef={onNavigateSourceRef}
                  />
                </MathCard>
                {marginNote && (
                  <div id={`inline-${marginNote.id}`} className="inline-margin-only">
                    <MarginNoteCard note={marginNote} inline />
                  </div>
                )}
              </Fragment>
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
                />
              </ProofBlock>
            );

          case 'callout': {
            const marginNote = blk.marginAnchorId ? marginNotesById?.[blk.marginAnchorId] : undefined;
            return (
              <Fragment key={idx}>
                <CalloutNote
                  id={blk.id}
                  title={blk.title}
                  variant={blk.variant}
                  isHistoricalColumn={blk.isHistoricalColumn}
                  marginAnchorId={blk.marginAnchorId}
                >
                  <MarkdownRenderer
                    blocks={blk.blocks}
                    currentPageId={currentPageId}
                    marginNotesById={marginNotesById}
                    onJumpMarginNote={onJumpMarginNote}
                    onNavigateInternal={onNavigateInternal}
                    onNavigateSourceRef={onNavigateSourceRef}
                  />
                </CalloutNote>
                {marginNote && (
                  <div id={`inline-${marginNote.id}`} className="inline-margin-only">
                    <MarginNoteCard note={marginNote} inline />
                  </div>
                )}
              </Fragment>
            );
          }

          case 'details':
            return (
              <CalculationAccordion key={idx} id={blk.id} summary={blk.summary}>
                <MarkdownRenderer
                  blocks={blk.blocks}
                  currentPageId={currentPageId}
                  marginNotesById={marginNotesById}
                  onJumpMarginNote={onJumpMarginNote}
                  onNavigateInternal={onNavigateInternal}
                  onNavigateSourceRef={onNavigateSourceRef}
                />
              </CalculationAccordion>
            );

          case 'figureWidget':
            return (
              <div key={idx} id={blk.id}>
                {blk.figureId === 'fig-00-02' ? (
                  <InteractivePrimeBarcode />
                ) : blk.figureId === 'fig-00-01' ? (
                  <InteractivePrimeStaircase />
                ) : (
                  <CalloutNote title={blk.title} variant="tip">
                    <p>
                      {renderInlineTokens(
                        blk.captionTokens,
                        currentPageId,
                        onNavigateInternal,
                        onJumpMarginNote
                      )}
                    </p>
                  </CalloutNote>
                )}
              </div>
            );

          case 'svgFigure':
            return <LogIntegralFigure key={idx} />;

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
                        <th key={cIdx}>
                          {renderInlineTokens(
                            cell,
                            currentPageId,
                            onNavigateInternal,
                            onJumpMarginNote
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {blk.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>
                            {renderInlineTokens(
                              cell,
                              currentPageId,
                              onNavigateInternal,
                              onJumpMarginNote
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'list':
            return <Fragment key={idx}>{renderListItems(blk.items, blk.ordered)}</Fragment>;

          case 'codeBlock':
            return (
              <pre key={idx} className="md-code-block">
                <code>{blk.code}</code>
              </pre>
            );

          case 'dagMap':
            return (
              <div key={idx} className="dag-card" role="region" aria-label="全体の論理依存マップ">
                <div className="dag-card-title">論理依存マップ（クリックで各章ページへ移動）</div>
                <div className="dag-grid">
                  {blk.nodes.map((node) => {
                    const page = BOOK_PAGE_MAP[node.chapterId];
                    const isPub = page?.status === 'published';
                    return (
                      <button
                        key={node.code}
                        type="button"
                        className={`dag-node-btn${isPub ? ' is-published' : ''}`}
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
