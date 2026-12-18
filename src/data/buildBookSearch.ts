import type { BookPageNavItem, LoadedBookPageContent } from '../types/content';
import { preparePageMarkdownWithCitations } from '../utils/citationBacklinks';
import {
  extractPageMarginData,
  inlineTokensToPlainText,
  parseInlineTokens,
  type InlineToken,
  type MarkdownBlock
} from '../utils/markdownParser';
import { isPublicStatus } from '../utils/pageStatus';
import {
  extractBibAnchorIdFromParagraph,
  getSelfContainedBibListItemId
} from '../utils/searchAnchors';

export type BookSearchRow = [pageId: string, anchorId: string, location: string, text: string];

const GENERIC_DETAILS_SUMMARIES = new Set(['ヒント', '解答', '詳細', '詳細を表示']);

function normalizeWhitespace(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim();
}

function stripHtmlComments(raw: string): string {
  return raw.replace(/<!--[\s\S]*?-->/g, '');
}

function appendInlineSegment(current: string, next: string): string {
  if (!next) return current;
  if (!current) return next;
  if (current.endsWith('$') && next.startsWith('$')) {
    return `${current} ${next}`;
  }
  return `${current}${next}`;
}

function inlineTokensToSearchText(tokens: InlineToken[]): string {
  let out = '';
  for (const tok of tokens) {
    let piece = '';
    switch (tok.type) {
      case 'text':
        piece = stripHtmlComments(tok.value);
        break;
      case 'code':
        piece = tok.value;
        break;
      case 'math': {
        const tex = normalizeWhitespace(tok.tex);
        piece = tex ? `$${tex}$` : '';
        break;
      }
      case 'strong':
      case 'em':
        piece = inlineTokensToSearchText(tok.children);
        break;
      case 'link': {
        const label = inlineTokensToSearchText(tok.children);
        // 裸URLリンク（表示文字列そのものが http(s)://...）は URL 除外方針に従い収録しない
        piece = /^https?:\/\/\S+$/i.test(label.trim()) ? '' : label;
        break;
      }
      case 'anchor':
      case 'marginRef':
        piece = '';
        break;
    }
    out = appendInlineSegment(out, piece);
  }
  return out;
}

function cleanSearchText(raw: string): string {
  return normalizeWhitespace(
    raw
      .replace(/（\s*(?:[:：；;・、,]\s*)?）/g, '')
      .replace(/（\s*([^（）]*?)[:：]\s*）/g, (_match, inner: string) => {
        const trimmed = inner.trim();
        return trimmed ? `（${trimmed}）` : '';
      })
  );
}

function joinTextParts(parts: readonly string[]): string {
  const cleaned: string[] = [];
  for (const part of parts) {
    const text = cleanSearchText(part);
    if (text) cleaned.push(text);
  }
  return cleaned.join(' ');
}

function compactPlainText(text: string, maxLen: number): string {
  const cleaned = normalizeWhitespace(text);
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, Math.max(1, maxLen - 1)).trimEnd()}…`;
}

function formatSectionLabel(tokens: InlineToken[], isBibliography: boolean): string {
  const plain = normalizeWhitespace(inlineTokensToPlainText(tokens));
  const secMatch = plain.match(/^(§[0-9A-Z]+\.[0-9]+)/);
  if (secMatch) {
    return secMatch[1];
  }
  const alphaMatch = plain.match(/^([A-Z])\.\s*(.+)$/);
  if (alphaMatch) {
    return isBibliography ? alphaMatch[1] : `${alphaMatch[1]}. ${compactPlainText(alphaMatch[2], 12)}`;
  }
  const stripped = plain.replace(/——.*$/, '').trim();
  return compactPlainText(stripped || plain, 14);
}

function formatBibSubSectionLabel(tokens: InlineToken[]): string | undefined {
  const plain = normalizeWhitespace(inlineTokensToPlainText(tokens));
  const m = plain.match(/^([A-Z]-[0-9]+)\./);
  return m ? m[1] : undefined;
}

function formatExerciseLabel(tokens: InlineToken[]): string {
  const plain = normalizeWhitespace(inlineTokensToPlainText(tokens));
  const m = plain.match(/^(?:問題|演習)\s*([0-9A-Z]+(?:\.[0-9]+)?)/);
  if (m) {
    return `演習${m[1]}`;
  }
  const stripped = plain.replace(/（.*$/, '').trim();
  return compactPlainText(stripped || plain, 14);
}

function classifyDetailsLabel(summary: string): string {
  const trimmed = normalizeWhitespace(summary);
  if (trimmed.includes('ヒント')) return 'ヒント';
  if (trimmed.includes('解答')) return '解答';
  return '詳細';
}

function formatMathCardShortLabel(title: string): string {
  const trimmed = normalizeWhitespace(title);
  const m = trimmed.match(/^(定義|補題|定理|命題|系)\s*([0-9A-Z]+(?:\.[0-9]+)?)/);
  if (m) {
    return `${m[1]} ${m[2]}`;
  }
  return compactPlainText(trimmed.replace(/（.*$/, '').trim() || trimmed, 14);
}

function formatFigureShortLabel(title: string, figureId: string): string | undefined {
  const trimmed = normalizeWhitespace(title);
  if (!trimmed || trimmed === figureId) return undefined;
  const prefix = trimmed.split(/[：:]/)[0]?.trim();
  if (!prefix || prefix === figureId) return undefined;
  return compactPlainText(prefix, 14);
}

function extractBibKeyFromTokens(tokens: InlineToken[]): string | undefined {
  for (const tok of tokens) {
    if (tok.type === 'code' && /^\[[^\]]+\]$/.test(tok.value.trim())) {
      return tok.value.trim();
    }
    if (tok.type === 'strong' || tok.type === 'em') {
      const inner = extractBibKeyFromTokens(tok.children);
      if (inner) return inner;
    }
  }
  return undefined;
}

function formatPageTitleSearchText(page: BookPageNavItem): string {
  const label = normalizeWhitespace(page.label);
  const titleText = cleanSearchText(inlineTokensToSearchText(parseInlineTokens(page.title)));
  if (!titleText) return label;
  if (!label || titleText === label || titleText.startsWith(label)) {
    return titleText;
  }
  return `${label} ${titleText}`;
}

function extractTableSearchText(blk: Extract<MarkdownBlock, { type: 'table' }>): string {
  const parts: string[] = [];
  for (const cell of blk.headers) {
    parts.push(inlineTokensToSearchText(cell));
  }
  for (const row of blk.rows) {
    for (const cell of row) {
      parts.push(inlineTokensToSearchText(cell));
    }
  }
  return joinTextParts(parts);
}

function collectAllBlocksSearchText(blocks: MarkdownBlock[]): string {
  const parts: string[] = [];

  const visit = (blks: MarkdownBlock[]): void => {
    for (const blk of blks) {
      switch (blk.type) {
        case 'heading':
        case 'paragraph':
          parts.push(inlineTokensToSearchText(blk.tokens));
          break;
        case 'mathDisplay': {
          const tex = normalizeWhitespace(blk.tex);
          if (tex) parts.push(`$${tex}$`);
          break;
        }
        case 'codeBlock':
          parts.push(blk.code);
          break;
        case 'list':
          for (const item of blk.items) {
            visit(item.blocks);
          }
          break;
        case 'blockquote':
        case 'proof':
          visit(blk.blocks);
          break;
        case 'mathCard':
        case 'callout':
          parts.push(inlineTokensToSearchText(blk.titleTokens));
          visit(blk.blocks);
          break;
        case 'details': {
          const summary = cleanSearchText(inlineTokensToSearchText(blk.summaryTokens));
          if (summary && !GENERIC_DETAILS_SUMMARIES.has(summary)) {
            parts.push(summary);
          }
          visit(blk.blocks);
          break;
        }
        case 'table':
          parts.push(extractTableSearchText(blk));
          break;
        case 'figureWidget': {
          parts.push(inlineTokensToSearchText(blk.titleTokens));
          if (blk.captionLines && blk.captionLines.length > 0) {
            for (const line of blk.captionLines) {
              parts.push(inlineTokensToSearchText(line));
            }
          } else {
            parts.push(inlineTokensToSearchText(blk.captionTokens));
          }
          break;
        }
        case 'svgFigure':
          parts.push(blk.alt);
          break;
        case 'dagMap':
          for (const node of blk.nodes) {
            parts.push(`${node.code} ${node.label}`);
          }
          break;
        case 'marginBlock':
        case 'prereqBlock':
        case 'hr':
          break;
      }
    }
  };

  visit(blocks);
  return joinTextParts(parts);
}

interface SearchWalkContext {
  hasSectionHeadings: boolean;
  isBibliography: boolean;
  sectionLabel: string;
  bibSubSectionLabel: string;
  exerciseLabel: string;
  inColumn: boolean;
  inExercises: boolean;
  inCallout: boolean;
  proofLabel: string;
  detailsLabel: string;
  lastProvedCardLabel: string;
}

function formatBaseLocation(ctx: SearchWalkContext): string {
  if (ctx.inColumn) {
    return '余白コラム';
  }
  if (ctx.inExercises) {
    return ctx.exerciseLabel || (ctx.sectionLabel ? `${ctx.sectionLabel} 演習` : '演習');
  }
  if (ctx.isBibliography) {
    return (
      ctx.bibSubSectionLabel ||
      ctx.sectionLabel ||
      (ctx.hasSectionHeadings ? '冒頭' : '参考文献')
    );
  }
  return ctx.sectionLabel || (ctx.hasSectionHeadings ? '冒頭' : '本文');
}

function formatContentLocation(ctx: SearchWalkContext): string {
  const base = formatBaseLocation(ctx);
  const parts: string[] = [base];
  if (ctx.inCallout && !ctx.inColumn) {
    parts.push('コラム');
  }
  if (ctx.proofLabel) {
    parts.push(ctx.proofLabel);
  }
  if (ctx.detailsLabel) {
    parts.push(ctx.detailsLabel);
  }
  return parts.join(' ');
}

function isGuidePage(page: BookPageNavItem): boolean {
  return page.id === 'theorem-map' || page.id === 'theorem-index' || page.kind === 'guide';
}

/**
 * 公開済み1ページから本文検索用レコード配列を構築する。
 * 非公開（writing）ページは一切取り込まず空配列を返す。
 */
export function buildPageSearchRows(
  page: BookPageNavItem,
  content: LoadedBookPageContent
): BookSearchRow[] {
  if (!isPublicStatus(page.status)) {
    return [];
  }

  const rows: BookSearchRow[] = [];
  const pushRow = (anchorId: string, location: string, text: string, allowEmptyAnchor = false): void => {
    const cleanText = cleanSearchText(text);
    if (!cleanText) return;
    const cleanAnchor = anchorId.trim();
    if (!allowEmptyAnchor && !cleanAnchor) return;
    rows.push([page.id, cleanAnchor, normalizeWhitespace(location) || page.label, cleanText]);
  };

  // 章タイトル（章番号・ラベル込み）
  pushRow('', page.label, formatPageTitleSearchText(page), true);

  // 案内ページ（theorem-map / theorem-index）はページラベル＋タイトルのみ
  if (isGuidePage(page)) {
    return rows;
  }

  const rawMarkdown = content.rawMarkdown ?? '';
  if (!rawMarkdown.trim()) {
    return rows;
  }

  const isBibliography = page.id === 'bibliography';
  const { parsedMain, parsedExercises, splitContent } = preparePageMarkdownWithCitations(
    page.id,
    rawMarkdown,
    content.rawExerciseMarkdown
  );

  const groupsForMargin = splitContent
    ? [
        splitContent.beforeExercises,
        splitContent.exercisesIntro,
        parsedExercises,
        splitContent.afterExercises
      ]
    : [parsedMain];

  const { marginNotesById } = extractPageMarginData(groupsForMargin);
  const seenMarginNoteIds = new Set<string>();
  const seenPrereqItemIds = new Set<string>();

  const collectMathCardBody = (
    blocks: MarkdownBlock[],
    textParts: string[],
    deferredBlocks: MarkdownBlock[]
  ): void => {
    for (const blk of blocks) {
      switch (blk.type) {
        case 'marginBlock':
        case 'prereqBlock':
        case 'details':
          deferredBlocks.push(blk);
          break;
        case 'table':
          if (blk.id) {
            deferredBlocks.push(blk);
          } else {
            textParts.push(extractTableSearchText(blk));
          }
          break;
        case 'heading':
        case 'paragraph':
          textParts.push(inlineTokensToSearchText(blk.tokens));
          break;
        case 'mathDisplay': {
          const tex = normalizeWhitespace(blk.tex);
          if (tex) textParts.push(`$${tex}$`);
          break;
        }
        case 'codeBlock':
          textParts.push(blk.code);
          break;
        case 'list':
          for (const item of blk.items) {
            collectMathCardBody(item.blocks, textParts, deferredBlocks);
          }
          break;
        case 'blockquote':
        case 'proof':
          collectMathCardBody(blk.blocks, textParts, deferredBlocks);
          break;
        case 'callout':
        case 'mathCard':
          textParts.push(inlineTokensToSearchText(blk.titleTokens));
          collectMathCardBody(blk.blocks, textParts, deferredBlocks);
          break;
        case 'figureWidget':
          deferredBlocks.push(blk);
          break;
        case 'svgFigure':
          textParts.push(blk.alt);
          break;
        case 'dagMap':
          for (const node of blk.nodes) {
            textParts.push(`${node.code} ${node.label}`);
          }
          break;
        case 'hr':
          break;
      }
    }
  };

  const visitBlocks = (
    blocks: MarkdownBlock[],
    ctx: SearchWalkContext,
    prependProofLead = false
  ): void => {
    let pendingProofLead = prependProofLead;

    for (const blk of blocks) {
      switch (blk.type) {
        case 'heading': {
          ctx.lastProvedCardLabel = '';
          if (blk.level === 2 && !ctx.inExercises) {
            ctx.sectionLabel = formatSectionLabel(blk.tokens, ctx.isBibliography);
            ctx.bibSubSectionLabel = '';
          } else if (blk.level === 3 && ctx.inExercises) {
            ctx.exerciseLabel = formatExerciseLabel(blk.tokens);
          } else if (blk.level === 3 && ctx.isBibliography) {
            const bibSub = formatBibSubSectionLabel(blk.tokens);
            if (bibSub) {
              ctx.bibSubSectionLabel = bibSub;
            }
          }
          const anchorId = blk.id ?? blk.searchId;
          if (anchorId) {
            pushRow(anchorId, formatContentLocation(ctx), inlineTokensToSearchText(blk.tokens));
          }
          break;
        }
        case 'paragraph': {
          const bibAnchorId = ctx.isBibliography ? extractBibAnchorIdFromParagraph(blk) : undefined;
          const anchorId = bibAnchorId ?? blk.id ?? blk.searchId;
          if (anchorId) {
            let text = inlineTokensToSearchText(blk.tokens);
            if (pendingProofLead && cleanSearchText(text)) {
              text = `証明. ${text}`;
              pendingProofLead = false;
            }
            const location = bibAnchorId
              ? (() => {
                  const base = formatBaseLocation(ctx);
                  const bibKey = extractBibKeyFromTokens(blk.tokens);
                  return bibKey ? `${base} ${bibKey}` : base;
                })()
              : formatContentLocation(ctx);
            pushRow(anchorId, location, text);
          }
          break;
        }
        case 'mathDisplay': {
          if (blk.searchId) {
            const tex = normalizeWhitespace(blk.tex);
            if (tex) {
              const prefix = pendingProofLead ? '証明. ' : '';
              pendingProofLead = false;
              pushRow(blk.searchId, formatContentLocation(ctx), `${prefix}$${tex}$`);
            }
          }
          break;
        }
        case 'mathCard': {
          const shortCard = formatMathCardShortLabel(blk.title);
          const base = formatBaseLocation(ctx);
          const location = `${base} ${shortCard}`;
          const textParts: string[] = [inlineTokensToSearchText(blk.titleTokens)];
          const deferredBlocks: MarkdownBlock[] = [];
          collectMathCardBody(blk.blocks, textParts, deferredBlocks);

          pushRow(blk.id, location, joinTextParts(textParts));

          ctx.lastProvedCardLabel = blk.kind === 'definition' ? '' : shortCard;

          if (deferredBlocks.length > 0) {
            visitBlocks(deferredBlocks, { ...ctx, lastProvedCardLabel: '' });
          }
          break;
        }
        case 'proof': {
          const proofLabel = ctx.lastProvedCardLabel
            ? `${ctx.lastProvedCardLabel} 証明`
            : '証明';
          ctx.lastProvedCardLabel = '';
          const proofCtx: SearchWalkContext = {
            ...ctx,
            proofLabel,
            lastProvedCardLabel: ''
          };
          visitBlocks(blk.blocks, proofCtx, true);
          break;
        }
        case 'callout': {
          ctx.lastProvedCardLabel = '';
          const nextCtx: SearchWalkContext = blk.isHistoricalColumn
            ? {
                ...ctx,
                inColumn: true,
                inCallout: false,
                inExercises: false,
                exerciseLabel: '',
                proofLabel: '',
                detailsLabel: '',
                lastProvedCardLabel: ''
              }
            : {
                ...ctx,
                inCallout: true,
                lastProvedCardLabel: ''
              };
          const titleAnchor = blk.id ?? blk.searchId;
          const titleText = inlineTokensToSearchText(blk.titleTokens);
          if (titleAnchor && cleanSearchText(titleText)) {
            pushRow(titleAnchor, formatContentLocation(nextCtx), titleText);
          }
          visitBlocks(blk.blocks, nextCtx);
          break;
        }
        case 'details': {
          const detailsLabel = classifyDetailsLabel(blk.summary);
          const nextCtx: SearchWalkContext = {
            ...ctx,
            detailsLabel,
            lastProvedCardLabel: ''
          };
          const summaryAnchor = blk.id ?? blk.searchId;
          const summaryText = cleanSearchText(inlineTokensToSearchText(blk.summaryTokens));
          if (summaryAnchor && summaryText && !GENERIC_DETAILS_SUMMARIES.has(summaryText)) {
            pushRow(summaryAnchor, formatContentLocation(nextCtx), summaryText);
          }
          visitBlocks(blk.blocks, nextCtx);
          break;
        }
        case 'figureWidget': {
          ctx.lastProvedCardLabel = '';
          const base = formatBaseLocation(ctx);
          const shortFig = formatFigureShortLabel(blk.title, blk.figureId);
          const location = shortFig ? `${base} ${shortFig}` : `${base} 図`;
          const parts: string[] = [inlineTokensToSearchText(blk.titleTokens)];
          if (blk.captionLines && blk.captionLines.length > 0) {
            for (const line of blk.captionLines) {
              parts.push(inlineTokensToSearchText(line));
            }
          } else {
            parts.push(inlineTokensToSearchText(blk.captionTokens));
          }
          pushRow(blk.id, location, joinTextParts(parts));
          break;
        }
        case 'svgFigure': {
          ctx.lastProvedCardLabel = '';
          if (blk.searchId) {
            pushRow(blk.searchId, `${formatBaseLocation(ctx)} 図`, blk.alt);
          }
          break;
        }
        case 'blockquote': {
          const passProofLead = pendingProofLead;
          pendingProofLead = false;
          visitBlocks(blk.blocks, { ...ctx, lastProvedCardLabel: '' }, passProofLead);
          break;
        }
        case 'table': {
          const anchorId = blk.id ?? blk.searchId;
          if (anchorId) {
            pushRow(
              anchorId,
              `${formatContentLocation(ctx)} 表`,
              extractTableSearchText(blk)
            );
          }
          break;
        }
        case 'list': {
          for (const item of blk.items) {
            if (ctx.isBibliography) {
              const bibId = getSelfContainedBibListItemId(item);
              if (bibId) {
                const base = formatBaseLocation(ctx);
                const firstBlk = item.blocks[0];
                const bibKey =
                  firstBlk && firstBlk.type === 'paragraph'
                    ? extractBibKeyFromTokens(firstBlk.tokens)
                    : undefined;
                const location = bibKey ? `${base} ${bibKey}` : base;
                pushRow(bibId, location, collectAllBlocksSearchText(item.blocks));
                continue;
              }
            }
            const passProofLead = pendingProofLead;
            pendingProofLead = false;
            visitBlocks(item.blocks, { ...ctx, lastProvedCardLabel: '' }, passProofLead);
          }
          break;
        }
        case 'codeBlock': {
          if (blk.searchId) {
            pushRow(blk.searchId, formatContentLocation(ctx), blk.code);
          }
          break;
        }
        case 'dagMap': {
          if (blk.searchId && blk.nodes.length > 0) {
            const text = joinTextParts(blk.nodes.map((node) => `${node.code} ${node.label}`));
            pushRow(blk.searchId, formatContentLocation(ctx), text);
          }
          break;
        }
        case 'marginBlock': {
          if (seenMarginNoteIds.has(blk.noteId)) break;
          const note = marginNotesById[blk.noteId];
          if (!note) break;
          seenMarginNoteIds.add(blk.noteId);

          const base = formatBaseLocation(ctx);
          const location = `${base} 注${note.markerNumber}`;
          const categoryText = inlineTokensToSearchText(parseInlineTokens(note.categoryLabel));
          const quoteText = inlineTokensToSearchText(note.quoteTokens);
          const bodyText = collectAllBlocksSearchText(note.blocks);
          pushRow(`inline-${note.id}`, location, joinTextParts([categoryText, quoteText, bodyText]));
          break;
        }
        case 'prereqBlock': {
          const location = ctx.sectionLabel ? `${ctx.sectionLabel} 前提知識` : '前提知識';
          for (const item of blk.items) {
            if (seenPrereqItemIds.has(item.id)) continue;
            seenPrereqItemIds.add(item.id);
            const titleText = inlineTokensToSearchText(item.titleTokens);
            const bodyText = collectAllBlocksSearchText(item.blocks);
            pushRow(item.id, location, joinTextParts([titleText, bodyText]));
          }
          break;
        }
        case 'hr': {
          ctx.lastProvedCardLabel = '';
          break;
        }
      }
    }
  };

  const hasSectionHeadings = parsedMain.some((b) => b.type === 'heading' && b.level === 2);
  const rootCtx: SearchWalkContext = {
    hasSectionHeadings,
    isBibliography,
    sectionLabel: '',
    bibSubSectionLabel: '',
    exerciseLabel: '',
    inColumn: false,
    inExercises: false,
    inCallout: false,
    proofLabel: '',
    detailsLabel: '',
    lastProvedCardLabel: ''
  };

  if (splitContent) {
    visitBlocks(splitContent.beforeExercises, rootCtx);
    if (splitContent.exercisesSectionHeading) {
      visitBlocks([splitContent.exercisesSectionHeading], rootCtx);
      visitBlocks(splitContent.exercisesIntro, {
        ...rootCtx,
        inExercises: true,
        exerciseLabel: '',
        lastProvedCardLabel: ''
      });
      visitBlocks(parsedExercises, {
        ...rootCtx,
        inExercises: true,
        exerciseLabel: '',
        lastProvedCardLabel: ''
      });
    }
    visitBlocks(splitContent.afterExercises, { ...rootCtx, lastProvedCardLabel: '' });
  } else {
    visitBlocks(parsedMain, rootCtx);
  }

  return rows;
}
