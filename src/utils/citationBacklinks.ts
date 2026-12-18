import type { PrerequisiteItem } from '../types/content';
import {
  extractPageMarginData,
  inlineTokensToPlainText,
  parseMarkdownBlocks,
  type InlineToken,
  type MarkdownBlock
} from './markdownParser';
import { assignSearchAnchorsToPreparedBlocks } from './searchAnchors';

export type CitationContainerKind =
  | 'prose'
  | 'exercise'
  | 'hint'
  | 'answer'
  | 'details'
  | 'margin'
  | 'column'
  | 'table'
  | 'prereq';

export interface BibBacklinkEntry {
  id: string;
  bibId: string;
  pageId: string;
  locationLabel: string;
  occurrenceInLocation?: number;
  citeText?: string;
  containerKind: CitationContainerKind;
}

export type BibBacklinksMap = Record<string, BibBacklinkEntry[]>;

export interface SplitChapterBlocks {
  beforeExercises: MarkdownBlock[];
  exercisesSectionHeading: Extract<MarkdownBlock, { type: 'heading' }> | null;
  exercisesIntro: MarkdownBlock[];
  afterExercises: MarkdownBlock[];
}

export interface PreparedPageBlocks {
  parsedMain: MarkdownBlock[];
  parsedExercises: MarkdownBlock[];
  splitContent: SplitChapterBlocks | null;
  citations: BibBacklinkEntry[];
}

const BIB_ANCHOR_RE = /^bib-[A-Za-z0-9_-]+$/;

/**
 * Markdown リンク先 href が参考文献の個別項目 (#bib-...) を指している場合、その bibId を返す。
 * 外部URL・セクション見出し (#sec-bib-...)・参考文献ページ自身の同一ページリンク (#bib-...) は対象外とする。
 */
export function extractBibIdFromHref(href: string): string | undefined {
  const trimmed = href.trim();
  if (!trimmed || /^https?:\/\//i.test(trimmed)) {
    return undefined;
  }
  const hashIdx = trimmed.indexOf('#');
  if (hashIdx === -1) {
    return undefined;
  }
  const rawPath = trimmed.slice(0, hashIdx);
  const rawAnchor = trimmed.slice(hashIdx + 1).trim();
  if (!BIB_ANCHOR_RE.test(rawAnchor)) {
    return undefined;
  }
  const cleanPath = rawPath.replace(/^(\.\.\/)+/, '').replace(/^\.\//, '');
  if (cleanPath === 'references/bibliography.md' || cleanPath === 'bibliography.md') {
    return rawAnchor;
  }
  return undefined;
}

export function splitChapterForIntegratedExercises(blocks: MarkdownBlock[]): SplitChapterBlocks {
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

function compactPlainText(text: string, maxLen: number): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, Math.max(1, maxLen - 1)).trimEnd()}…`;
}

function formatSectionHeadingLabel(tokens: InlineToken[]): string {
  const plain = inlineTokensToPlainText(tokens).replace(/\s+/g, ' ').trim();
  const secMatch = plain.match(/^(§[0-9A-Z]+\.[0-9]+)/);
  if (secMatch) {
    return secMatch[1];
  }
  const alphaMatch = plain.match(/^([A-Z])\.\s*(.+)$/);
  if (alphaMatch) {
    return `${alphaMatch[1]}. ${compactPlainText(alphaMatch[2], 12)}`;
  }
  const stripped = plain.replace(/——.*$/, '').trim();
  return compactPlainText(stripped || plain, 14);
}

function formatExerciseHeadingLabel(tokens: InlineToken[]): string {
  const plain = inlineTokensToPlainText(tokens).replace(/\s+/g, ' ').trim();
  const m = plain.match(/^(問題\s*[0-9A-Z]+(?:\.[0-9]+)?)/);
  if (m) {
    return m[1].replace(/\s+/g, ' ');
  }
  const stripped = plain.replace(/（.*$/, '').trim();
  return compactPlainText(stripped || plain, 14);
}

function classifyDetailsLabel(summary: string): {
  label: string;
  kind: 'hint' | 'answer' | 'details';
} {
  const trimmed = summary.replace(/\s+/g, ' ').trim();
  if (trimmed.includes('ヒント')) {
    return { label: 'ヒント', kind: 'hint' };
  }
  if (trimmed.includes('解答')) {
    return { label: '解答', kind: 'answer' };
  }
  return { label: '詳細', kind: 'details' };
}

interface WalkContext {
  hasSectionHeadings: boolean;
  sectionLabel: string;
  exerciseLabel: string;
  inColumn: boolean;
  inExercises: boolean;
  detailsLabel: string;
  detailsKind?: 'hint' | 'answer' | 'details';
  marginMarkerNumber?: number;
  inPrereq: boolean;
  inTable: boolean;
}

function buildLocationLabel(ctx: WalkContext): {
  locationLabel: string;
  containerKind: CitationContainerKind;
} {
  if (ctx.marginMarkerNumber !== undefined) {
    const base = ctx.inColumn
      ? '余白コラム'
      : ctx.exerciseLabel
        ? ctx.exerciseLabel
        : ctx.sectionLabel;
    const noteLabel = `注${ctx.marginMarkerNumber}`;
    return {
      locationLabel: base ? `${base} ${noteLabel}` : noteLabel,
      containerKind: 'margin'
    };
  }

  if (ctx.inPrereq) {
    return {
      locationLabel: ctx.sectionLabel ? `${ctx.sectionLabel} 前提知識` : '前提知識',
      containerKind: 'prereq'
    };
  }

  if (ctx.inColumn) {
    const label = ctx.detailsLabel ? `余白コラム ${ctx.detailsLabel}` : '余白コラム';
    return {
      locationLabel: label,
      containerKind: ctx.detailsKind ?? 'column'
    };
  }

  if (ctx.inExercises) {
    const base = ctx.exerciseLabel || (ctx.sectionLabel ? `${ctx.sectionLabel} 演習` : '演習');
    if (ctx.detailsLabel && ctx.detailsKind) {
      return {
        locationLabel: `${base} ${ctx.detailsLabel}`,
        containerKind: ctx.detailsKind
      };
    }
    return {
      locationLabel: base,
      containerKind: 'exercise'
    };
  }

  const base = ctx.sectionLabel || (ctx.hasSectionHeadings ? '冒頭' : '本文');
  if (ctx.detailsLabel && ctx.detailsKind) {
    return {
      locationLabel: `${base} ${ctx.detailsLabel}`,
      containerKind: ctx.detailsKind
    };
  }

  if (ctx.inTable) {
    return {
      locationLabel: base,
      containerKind: 'table'
    };
  }

  return {
    locationLabel: base,
    containerKind: 'prose'
  };
}

/**
 * 公開ページの本文・演習 Markdown をパースし、画面表示と同じ走査順で
 * すべての文献引用リンクへ一意な戻り先ID (citationId) を付与しつつ逆参照一覧を収集する。
 * ビルド時（Vite 仮想モジュール生成）とクライアント描画時で完全に同一の手順を共有する。
 */
export function preparePageMarkdownWithCitations(
  pageId: string,
  rawMarkdown?: string,
  rawExerciseMarkdown?: string
): PreparedPageBlocks {
  const parsedMain = rawMarkdown ? parseMarkdownBlocks(rawMarkdown, { stripTopH1: true }) : [];
  const parsedExercises = rawExerciseMarkdown
    ? parseMarkdownBlocks(rawExerciseMarkdown, { stripTopH1: true })
    : [];
  const splitContent = rawExerciseMarkdown
    ? splitChapterForIntegratedExercises(parsedMain)
    : null;

  if (pageId === 'bibliography') {
    assignSearchAnchorsToPreparedBlocks(pageId, parsedMain, parsedExercises, splitContent);
    return {
      parsedMain,
      parsedExercises,
      splitContent,
      citations: []
    };
  }

  const groupsForMargin = splitContent
    ? [
        splitContent.beforeExercises,
        splitContent.exercisesIntro,
        parsedExercises,
        splitContent.afterExercises
      ]
    : [parsedMain];

  const { marginNotesById } = extractPageMarginData(groupsForMargin);

  const citations: BibBacklinkEntry[] = [];
  let seq = 0;

  const visitTokens = (tokens: InlineToken[], ctx: WalkContext): void => {
    for (const tok of tokens) {
      if (tok.type === 'link') {
        const bibId = extractBibIdFromHref(tok.href);
        if (bibId) {
          seq += 1;
          const citationId = `cit-${pageId}-${seq}`;
          tok.citationId = citationId;
          tok.bibTargetId = bibId;

          const { locationLabel, containerKind } = buildLocationLabel(ctx);
          const citeText = inlineTokensToPlainText(tok.children).replace(/\s+/g, ' ').trim();
          citations.push({
            id: citationId,
            bibId,
            pageId,
            locationLabel,
            ...(citeText ? { citeText } : {}),
            containerKind
          });
        }
      } else if (tok.type === 'strong' || tok.type === 'em') {
        visitTokens(tok.children, ctx);
      }
    }
  };

  const visitBlocks = (blocks: MarkdownBlock[], ctx: WalkContext): void => {
    for (const blk of blocks) {
      switch (blk.type) {
        case 'heading': {
          if (blk.level === 2 && !ctx.inExercises) {
            ctx.sectionLabel = formatSectionHeadingLabel(blk.tokens);
          } else if (blk.level === 3 && ctx.inExercises) {
            ctx.exerciseLabel = formatExerciseHeadingLabel(blk.tokens);
          }
          visitTokens(blk.tokens, ctx);
          break;
        }
        case 'paragraph': {
          visitTokens(blk.tokens, ctx);
          break;
        }
        case 'mathCard': {
          visitTokens(blk.titleTokens, ctx);
          visitBlocks(blk.blocks, ctx);
          break;
        }
        case 'proof':
        case 'blockquote': {
          visitBlocks(blk.blocks, ctx);
          break;
        }
        case 'callout': {
          const nextCtx: WalkContext = blk.isHistoricalColumn
            ? { ...ctx, inColumn: true, inExercises: false, exerciseLabel: '' }
            : { ...ctx };
          visitTokens(blk.titleTokens, nextCtx);
          visitBlocks(blk.blocks, nextCtx);
          break;
        }
        case 'details': {
          const info = classifyDetailsLabel(blk.summary);
          const nextCtx: WalkContext = {
            ...ctx,
            detailsLabel: info.label,
            detailsKind: info.kind
          };
          visitTokens(blk.summaryTokens, ctx);
          visitBlocks(blk.blocks, nextCtx);
          break;
        }
        case 'figureWidget': {
          visitTokens(blk.titleTokens, ctx);
          visitTokens(blk.captionTokens, ctx);
          break;
        }
        case 'table': {
          const tableCtx: WalkContext = { ...ctx, inTable: true };
          for (const hCell of blk.headers) {
            visitTokens(hCell, tableCtx);
          }
          for (const row of blk.rows) {
            for (const cell of row) {
              visitTokens(cell, tableCtx);
            }
          }
          break;
        }
        case 'list': {
          for (const item of blk.items) {
            visitBlocks(item.blocks, ctx);
          }
          break;
        }
        case 'marginBlock': {
          const markerNumber = marginNotesById[blk.noteId]?.markerNumber;
          const marginCtx: WalkContext = {
            ...ctx,
            marginMarkerNumber: markerNumber ?? 1
          };
          visitTokens(blk.quoteTokens, marginCtx);
          visitBlocks(blk.blocks, marginCtx);
          break;
        }
        case 'prereqBlock': {
          const prereqCtx: WalkContext = { ...ctx, inPrereq: true };
          for (const item of blk.items) {
            visitTokens(item.titleTokens, prereqCtx);
            visitBlocks(item.blocks, prereqCtx);
          }
          break;
        }
        case 'mathDisplay':
        case 'svgFigure':
        case 'codeBlock':
        case 'dagMap':
        case 'hr':
          break;
      }
    }
  };

  const hasSectionHeadings = parsedMain.some((b) => b.type === 'heading' && b.level === 2);
  const rootCtx: WalkContext = {
    hasSectionHeadings,
    sectionLabel: '',
    exerciseLabel: '',
    inColumn: false,
    inExercises: false,
    detailsLabel: '',
    inPrereq: false,
    inTable: false
  };

  if (splitContent) {
    visitBlocks(splitContent.beforeExercises, rootCtx);
    if (splitContent.exercisesSectionHeading) {
      visitBlocks([splitContent.exercisesSectionHeading], rootCtx);
      const exIntroCtx: WalkContext = { ...rootCtx, inExercises: true, exerciseLabel: '' };
      visitBlocks(splitContent.exercisesIntro, exIntroCtx);
      const exBodyCtx: WalkContext = { ...rootCtx, inExercises: true, exerciseLabel: '' };
      visitBlocks(parsedExercises, exBodyCtx);
    }
    visitBlocks(splitContent.afterExercises, rootCtx);
  } else {
    visitBlocks(parsedMain, rootCtx);
  }

  // 同じ文献・同じ章・同じ位置ラベルに複数回引用がある場合、出現順の連番を付与して区別する
  const groupCounts = new Map<string, number>();
  for (const entry of citations) {
    const key = `${entry.bibId}\0${entry.locationLabel}`;
    groupCounts.set(key, (groupCounts.get(key) ?? 0) + 1);
  }
  const groupSeen = new Map<string, number>();
  for (const entry of citations) {
    const key = `${entry.bibId}\0${entry.locationLabel}`;
    if ((groupCounts.get(key) ?? 0) > 1) {
      const next = (groupSeen.get(key) ?? 0) + 1;
      groupSeen.set(key, next);
      entry.occurrenceInLocation = next;
    }
  }

  assignSearchAnchorsToPreparedBlocks(pageId, parsedMain, parsedExercises, splitContent);

  return {
    parsedMain,
    parsedExercises,
    splitContent,
    citations
  };
}

export function collectPageBibBacklinks(
  pageId: string,
  rawMarkdown: string,
  rawExerciseMarkdown?: string
): BibBacklinkEntry[] {
  return preparePageMarkdownWithCitations(pageId, rawMarkdown, rawExerciseMarkdown).citations;
}

function tokensContainTargetAnchor(tokens: InlineToken[], anchorId: string): boolean {
  for (const tok of tokens) {
    if (tok.type === 'link') {
      if (tok.citationId === anchorId) {
        return true;
      }
      if (tokensContainTargetAnchor(tok.children, anchorId)) {
        return true;
      }
    } else if (tok.type === 'anchor') {
      if (tok.id === anchorId) {
        return true;
      }
    } else if (tok.type === 'strong' || tok.type === 'em') {
      if (tokensContainTargetAnchor(tok.children, anchorId)) {
        return true;
      }
    }
  }
  return false;
}

function blocksContainTargetAnchor(blocks: MarkdownBlock[], anchorId: string): boolean {
  for (const blk of blocks) {
    if (('id' in blk && blk.id === anchorId) || blk.searchId === anchorId) {
      return true;
    }
    switch (blk.type) {
      case 'heading':
      case 'paragraph':
        if (tokensContainTargetAnchor(blk.tokens, anchorId)) {
          return true;
        }
        break;
      case 'mathCard':
      case 'callout':
        if (
          tokensContainTargetAnchor(blk.titleTokens, anchorId) ||
          blocksContainTargetAnchor(blk.blocks, anchorId)
        ) {
          return true;
        }
        break;
      case 'proof':
      case 'blockquote':
        if (blocksContainTargetAnchor(blk.blocks, anchorId)) {
          return true;
        }
        break;
      case 'details':
        if (
          tokensContainTargetAnchor(blk.summaryTokens, anchorId) ||
          blocksContainTargetAnchor(blk.blocks, anchorId)
        ) {
          return true;
        }
        break;
      case 'figureWidget':
        if (
          tokensContainTargetAnchor(blk.titleTokens, anchorId) ||
          tokensContainTargetAnchor(blk.captionTokens, anchorId)
        ) {
          return true;
        }
        break;
      case 'table':
        for (const hCell of blk.headers) {
          if (tokensContainTargetAnchor(hCell, anchorId)) return true;
        }
        for (const row of blk.rows) {
          for (const cell of row) {
            if (tokensContainTargetAnchor(cell, anchorId)) return true;
          }
        }
        break;
      case 'list':
        for (const item of blk.items) {
          if (blocksContainTargetAnchor(item.blocks, anchorId)) return true;
        }
        break;
      case 'marginBlock':
        if (
          tokensContainTargetAnchor(blk.quoteTokens, anchorId) ||
          blocksContainTargetAnchor(blk.blocks, anchorId)
        ) {
          return true;
        }
        break;
      case 'prereqBlock':
        for (const item of blk.items) {
          if (
            tokensContainTargetAnchor(item.titleTokens, anchorId) ||
            blocksContainTargetAnchor(item.blocks, anchorId)
          ) {
            return true;
          }
        }
        break;
      case 'mathDisplay':
      case 'svgFigure':
      case 'codeBlock':
      case 'dagMap':
      case 'hr':
        break;
    }
  }
  return false;
}

/**
 * 前提知識リストのうち、指定された citationId / anchorId を折り畳み本文内に含む項目IDを返す。
 */
export function findPrerequisiteItemIdByAnchor(
  items: PrerequisiteItem[],
  anchorId: string
): string | undefined {
  if (!anchorId) return undefined;
  for (const item of items) {
    if (item.id === anchorId || blocksContainTargetAnchor(item.blocks, anchorId)) {
      return item.id;
    }
  }
  return undefined;
}
