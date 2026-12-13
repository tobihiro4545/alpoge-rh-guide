import { Fragment, type ReactNode } from 'react';
import { BOOK_PAGE_MAP, resolveBookHref } from '../data/bookCatalog';
import type { MarginNoteItem, PrerequisiteSourceRef } from '../types/content';
import type { InlineToken, ListItemAst, MarkdownBlock } from '../utils/markdownParser';
import { getPageStatusMeta, isPublicStatus } from '../utils/pageStatus';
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
  onJumpMarginNote?: (noteId: string) => void,
  marginNotesById?: Record<string, MarginNoteItem>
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
              marginNotesById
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
              marginNotesById
            )}
          </em>
        );
      case 'anchor':
        return <span key={idx} id={tok.id} className="inline-anchor-target" />;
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
                marginNotesById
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
                marginNotesById
              )}
            </span>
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
            {renderInlineTokens(
              tok.children,
              currentPageId,
              onNavigateInternal,
              onJumpMarginNote,
              marginNotesById
            )}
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
  onNavigateInternal: (pageId: string, anchorId?: string, targetDesc?: string) => void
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
        const Tag = blk.ordered ? 'ol' : 'ul';
        return (
          <Tag key={idx} className="md-list">
            {blk.items.map((item, iIdx) => (
              <li key={iIdx}>
                {renderCompactBlocks(item.blocks, currentPageId, onNavigateInternal)}
              </li>
            ))}
          </Tag>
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
  groupExercises = false
}: MarkdownRendererProps) {
  const renderListItems = (items: ListItemAst[], ordered: boolean) => {
    const ListTag = ordered ? 'ol' : 'ul';
    return (
      <ListTag className="md-list">
        {items.map((item, idx) => (
          <li key={idx}>
            <MarkdownRenderer
              blocks={item.blocks}
              currentPageId={currentPageId}
              marginNotesById={marginNotesById}
              onJumpMarginNote={onJumpMarginNote}
              onNavigateInternal={onNavigateInternal}
              onNavigateSourceRef={onNavigateSourceRef}
            />
          </li>
        ))}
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
                <PrerequisitesBox
                  items={blk.items}
                  currentPageId={currentPageId}
                  onNavigateInternal={onNavigateInternal}
                  onNavigateSource={onNavigateSourceRef}
                />
              </div>
            );
          }

          case 'marginBlock': {
            const note = marginNotesById?.[blk.noteId];
            if (!note) return null;
            return (
              <div key={idx} id={`inline-${note.id}`} className="inline-margin-only">
                <MarginNoteCard
                  note={note}
                  inline
                  currentPageId={currentPageId}
                  onNavigate={onNavigateInternal}
                />
              </div>
            );
          }

          case 'mathDisplay':
            return <MathBlock key={idx} tex={blk.tex} />;

          case 'mathCard': {
            return (
              <MathCard key={idx} id={blk.id} kind={blk.kind} title={blk.title}>
                <MarkdownRenderer
                  blocks={blk.blocks}
                  currentPageId={currentPageId}
                  marginNotesById={marginNotesById}
                  onJumpMarginNote={onJumpMarginNote}
                  onNavigateInternal={onNavigateInternal}
                  onNavigateSourceRef={onNavigateSourceRef}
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
                />
              </ProofBlock>
            );

          case 'callout': {
            return (
              <CalloutNote
                key={idx}
                id={blk.id}
                title={blk.title}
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
                />
              </CalloutNote>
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
                        onJumpMarginNote,
                        marginNotesById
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
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>
                            {renderInlineTokens(
                              cell,
                              currentPageId,
                              onNavigateInternal,
                              onJumpMarginNote,
                              marginNotesById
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
                          aria-label={`${node.code} ${node.label}（執筆中）`}
                        >
                          <span className="dag-node-code">{node.code}</span>
                          <span className="dag-node-label">{node.label}</span>
                        </div>
                      );
                    }
                    const statusLabel = getPageStatusMeta(page.status).label;
                    return (
                      <button
                        key={node.code}
                        type="button"
                        className={`dag-node-btn is-public is-${page.status}`}
                        aria-label={`${node.code} ${node.label}（${statusLabel}）`}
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
