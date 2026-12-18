import {
  inlineTokensToPlainText,
  type InlineToken,
  type ListItemAst,
  type MarkdownBlock
} from './markdownParser';

export interface SearchAnchorBlockGroups {
  beforeExercises: MarkdownBlock[];
  exercisesSectionHeading: Extract<MarkdownBlock, { type: 'heading' }> | null;
  exercisesIntro: MarkdownBlock[];
  afterExercises: MarkdownBlock[];
}

function normalizeFingerprint(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim();
}

function fnv1a32Hex(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function sanitizeScopeSlug(raw: string): string {
  const slug = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug.slice(0, 48) || 'body';
}

function allocateSearchId(scopeId: string, fingerprint: string, usedIds: Set<string>): string {
  const scopeSlug = sanitizeScopeSlug(scopeId);
  const hash = fnv1a32Hex(fingerprint);
  const base = `search-${scopeSlug}-${hash}`;
  if (!usedIds.has(base)) {
    usedIds.add(base);
    return base;
  }
  let seq = 2;
  while (usedIds.has(`${base}-${seq}`)) {
    seq += 1;
  }
  const uniqueId = `${base}-${seq}`;
  usedIds.add(uniqueId);
  return uniqueId;
}

function findFirstBibAnchorInTokens(tokens: InlineToken[]): string | undefined {
  for (const tok of tokens) {
    if (tok.type === 'anchor' && tok.id.startsWith('bib-')) {
      return tok.id;
    }
    if (tok.type === 'strong' || tok.type === 'em' || tok.type === 'link') {
      const nested = findFirstBibAnchorInTokens(tok.children);
      if (nested) return nested;
    }
  }
  return undefined;
}

export function extractBibAnchorIdFromParagraph(blk: MarkdownBlock): string | undefined {
  if (blk.type !== 'paragraph') return undefined;
  if (blk.id?.startsWith('bib-')) return blk.id;
  return findFirstBibAnchorInTokens(blk.tokens);
}

function blocksContainAnyBibAnchor(blocks: MarkdownBlock[]): boolean {
  for (const blk of blocks) {
    if ('id' in blk && blk.id?.startsWith('bib-')) {
      return true;
    }
    switch (blk.type) {
      case 'heading':
      case 'paragraph':
        if (findFirstBibAnchorInTokens(blk.tokens)) return true;
        break;
      case 'mathCard':
      case 'callout':
        if (
          findFirstBibAnchorInTokens(blk.titleTokens) ||
          blocksContainAnyBibAnchor(blk.blocks)
        ) {
          return true;
        }
        break;
      case 'proof':
      case 'blockquote':
        if (blocksContainAnyBibAnchor(blk.blocks)) return true;
        break;
      case 'details':
        if (
          findFirstBibAnchorInTokens(blk.summaryTokens) ||
          blocksContainAnyBibAnchor(blk.blocks)
        ) {
          return true;
        }
        break;
      case 'list':
        for (const item of blk.items) {
          if (blocksContainAnyBibAnchor(item.blocks)) return true;
        }
        break;
      case 'figureWidget':
        if (
          findFirstBibAnchorInTokens(blk.titleTokens) ||
          findFirstBibAnchorInTokens(blk.captionTokens)
        ) {
          return true;
        }
        break;
      case 'table':
        for (const cell of blk.headers) {
          if (findFirstBibAnchorInTokens(cell)) return true;
        }
        for (const row of blk.rows) {
          for (const cell of row) {
            if (findFirstBibAnchorInTokens(cell)) return true;
          }
        }
        break;
      case 'marginBlock':
      case 'prereqBlock':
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
 * 参考文献リスト項目が先頭段落に単一の bib-... アンカーを持ち、後続ブロックに別の bib-... を含まない場合、
 * その項目全体の代表アンカー bib-... を返す。
 */
export function getSelfContainedBibListItemId(item: ListItemAst): string | undefined {
  if (item.blocks.length === 0) return undefined;
  const firstBibId = extractBibAnchorIdFromParagraph(item.blocks[0]);
  if (!firstBibId) return undefined;
  if (blocksContainAnyBibAnchor(item.blocks.slice(1))) return undefined;
  return firstBibId;
}

function collectTokenIds(tokens: InlineToken[], usedIds: Set<string>): void {
  for (const tok of tokens) {
    if (tok.type === 'anchor') {
      usedIds.add(tok.id);
    } else if (tok.type === 'link') {
      if (tok.citationId) {
        usedIds.add(tok.citationId);
      }
      collectTokenIds(tok.children, usedIds);
    } else if (tok.type === 'strong' || tok.type === 'em') {
      collectTokenIds(tok.children, usedIds);
    }
  }
}

function collectExistingBlockIds(blocks: MarkdownBlock[], usedIds: Set<string>): void {
  for (const blk of blocks) {
    if ('id' in blk && blk.id) {
      usedIds.add(blk.id);
    }
    switch (blk.type) {
      case 'heading':
      case 'paragraph':
        collectTokenIds(blk.tokens, usedIds);
        break;
      case 'mathCard':
      case 'callout':
        collectTokenIds(blk.titleTokens, usedIds);
        collectExistingBlockIds(blk.blocks, usedIds);
        break;
      case 'proof':
      case 'blockquote':
        collectExistingBlockIds(blk.blocks, usedIds);
        break;
      case 'details':
        collectTokenIds(blk.summaryTokens, usedIds);
        collectExistingBlockIds(blk.blocks, usedIds);
        break;
      case 'figureWidget':
        collectTokenIds(blk.titleTokens, usedIds);
        collectTokenIds(blk.captionTokens, usedIds);
        break;
      case 'table':
        for (const cell of blk.headers) {
          collectTokenIds(cell, usedIds);
        }
        for (const row of blk.rows) {
          for (const cell of row) {
            collectTokenIds(cell, usedIds);
          }
        }
        break;
      case 'list':
        for (const item of blk.items) {
          collectExistingBlockIds(item.blocks, usedIds);
        }
        break;
      case 'marginBlock':
        usedIds.add(blk.noteId);
        usedIds.add(`inline-${blk.noteId}`);
        collectTokenIds(blk.quoteTokens, usedIds);
        collectExistingBlockIds(blk.blocks, usedIds);
        break;
      case 'prereqBlock':
        for (const item of blk.items) {
          usedIds.add(item.id);
          collectTokenIds(item.titleTokens, usedIds);
          collectExistingBlockIds(item.blocks, usedIds);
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
}

function classifyDetailsScopeSuffix(summary: string): string {
  const trimmed = normalizeFingerprint(summary);
  if (trimmed.includes('ヒント')) return 'hint';
  if (trimmed.includes('解答')) return 'ans';
  return 'det';
}

function blocksFingerprintHead(blocks: MarkdownBlock[], maxLen = 160): string {
  const parts: string[] = [];
  let total = 0;

  const pushPart = (raw: string): boolean => {
    const clean = normalizeFingerprint(raw);
    if (!clean) return false;
    parts.push(clean);
    total += clean.length;
    return total >= maxLen;
  };

  const visit = (blks: MarkdownBlock[]): boolean => {
    for (const blk of blks) {
      switch (blk.type) {
        case 'heading':
        case 'paragraph':
          if (pushPart(inlineTokensToPlainText(blk.tokens))) return true;
          break;
        case 'mathDisplay':
          if (pushPart(blk.tex)) return true;
          break;
        case 'codeBlock':
          if (pushPart(blk.code)) return true;
          break;
        case 'list':
          for (const item of blk.items) {
            if (visit(item.blocks)) return true;
          }
          break;
        case 'blockquote':
        case 'proof':
          if (visit(blk.blocks)) return true;
          break;
        case 'callout':
        case 'mathCard':
          if (pushPart(inlineTokensToPlainText(blk.titleTokens))) return true;
          if (visit(blk.blocks)) return true;
          break;
        case 'details':
          if (pushPart(blk.summary)) return true;
          if (visit(blk.blocks)) return true;
          break;
        case 'table':
          for (const cell of blk.headers) {
            if (pushPart(inlineTokensToPlainText(cell))) return true;
          }
          for (const row of blk.rows) {
            for (const cell of row) {
              if (pushPart(inlineTokensToPlainText(cell))) return true;
            }
          }
          break;
        case 'figureWidget':
          if (pushPart(inlineTokensToPlainText(blk.titleTokens))) return true;
          break;
        case 'svgFigure':
          if (pushPart(blk.alt)) return true;
          break;
        case 'dagMap':
          for (const node of blk.nodes) {
            if (pushPart(`${node.code} ${node.label}`)) return true;
          }
          break;
        case 'marginBlock':
        case 'prereqBlock':
        case 'hr':
          break;
      }
    }
    return false;
  };

  visit(blocks);
  return parts.join(' ').slice(0, maxLen);
}

function tableFingerprint(blk: Extract<MarkdownBlock, { type: 'table' }>): string {
  const parts: string[] = [];
  for (const cell of blk.headers) {
    const t = normalizeFingerprint(inlineTokensToPlainText(cell));
    if (t) parts.push(t);
  }
  for (const row of blk.rows) {
    for (const cell of row) {
      const t = normalizeFingerprint(inlineTokensToPlainText(cell));
      if (t) parts.push(t);
    }
  }
  return parts.join(' | ');
}

interface AnchorWalkContext {
  scopeId: string;
  inExercises: boolean;
  isBibliography: boolean;
}

/**
 * 共通 AST のブロックに、検索遷移用の決定的かつ一意な searchId を付与する。
 * 既存 id は変更せず、注釈（marginBlock）と前提知識（prereqBlock）の内部には付与しない。
 */
export function assignSearchAnchorsToPreparedBlocks(
  pageId: string,
  parsedMain: MarkdownBlock[],
  parsedExercises: MarkdownBlock[],
  splitContent: SearchAnchorBlockGroups | null
): void {
  const usedIds = new Set<string>();

  if (splitContent) {
    collectExistingBlockIds(splitContent.beforeExercises, usedIds);
    if (splitContent.exercisesSectionHeading) {
      collectExistingBlockIds([splitContent.exercisesSectionHeading], usedIds);
      collectExistingBlockIds(splitContent.exercisesIntro, usedIds);
      collectExistingBlockIds(parsedExercises, usedIds);
    }
    collectExistingBlockIds(splitContent.afterExercises, usedIds);
  } else {
    collectExistingBlockIds(parsedMain, usedIds);
  }

  const assignNestedDetailsOnly = (blocks: MarkdownBlock[], ctx: AnchorWalkContext): void => {
    for (const blk of blocks) {
      switch (blk.type) {
        case 'details':
          assignInBlocks([blk], ctx);
          break;
        case 'list':
          for (const item of blk.items) {
            assignNestedDetailsOnly(item.blocks, ctx);
          }
          break;
        case 'blockquote':
        case 'proof':
        case 'callout':
          assignNestedDetailsOnly(blk.blocks, ctx);
          break;
        default:
          break;
      }
    }
  };

  const assignInBlocks = (blocks: MarkdownBlock[], ctx: AnchorWalkContext): void => {
    for (const blk of blocks) {
      switch (blk.type) {
        case 'heading': {
          if (!blk.id) {
            const text = normalizeFingerprint(inlineTokensToPlainText(blk.tokens));
            if (text) {
              const headingScope = blk.level === 2 && !ctx.inExercises ? 'sec' : ctx.scopeId;
              blk.searchId = allocateSearchId(headingScope, `h${blk.level}:${text}`, usedIds);
            }
          }
          const effectiveId = blk.id ?? blk.searchId;
          if (blk.level === 2 && !ctx.inExercises && effectiveId) {
            ctx.scopeId = effectiveId.replace(/^search-/, '');
          } else if (blk.level === 3 && ctx.inExercises && effectiveId) {
            ctx.scopeId = effectiveId.replace(/^search-/, '');
          }
          break;
        }
        case 'paragraph': {
          if (blk.id) break;
          if (ctx.isBibliography && extractBibAnchorIdFromParagraph(blk)) break;
          const text = normalizeFingerprint(inlineTokensToPlainText(blk.tokens));
          if (text) {
            blk.searchId = allocateSearchId(ctx.scopeId, `p:${text}`, usedIds);
          }
          break;
        }
        case 'mathDisplay': {
          const tex = normalizeFingerprint(blk.tex);
          if (tex) {
            blk.searchId = allocateSearchId(ctx.scopeId, `m:${tex}`, usedIds);
          }
          break;
        }
        case 'mathCard': {
          // 定理カード自体は明示的 id（def-/lem-/thm-/prop-/cor-）で検索するため、
          // 通常の内部ブロックには searchId を増やさず、万一内包された details のみ処理する。
          assignNestedDetailsOnly(blk.blocks, { ...ctx, scopeId: blk.id });
          break;
        }
        case 'proof': {
          // 証明ブロックの自動連番 id (proof-auto-N) は別節の増減でずれるため、節の scopeId を引き継ぐ。
          assignInBlocks(blk.blocks, { ...ctx });
          break;
        }
        case 'callout': {
          if (!blk.id) {
            const titleText = normalizeFingerprint(inlineTokensToPlainText(blk.titleTokens));
            if (titleText) {
              blk.searchId = allocateSearchId(
                ctx.scopeId,
                `c:${blk.variant}:${titleText}`,
                usedIds
              );
            }
          }
          const childScope = blk.id ?? ctx.scopeId;
          assignInBlocks(blk.blocks, {
            ...ctx,
            scopeId: childScope,
            inExercises: blk.isHistoricalColumn ? false : ctx.inExercises
          });
          break;
        }
        case 'details': {
          const suffix = classifyDetailsScopeSuffix(blk.summary);
          const detailsScope = blk.id ?? `${ctx.scopeId}-${suffix}`;
          if (!blk.id) {
            const summaryText = normalizeFingerprint(blk.summary);
            const headText = blocksFingerprintHead(blk.blocks);
            if (summaryText || headText) {
              blk.searchId = allocateSearchId(
                detailsScope,
                `d:${summaryText}:${headText}`,
                usedIds
              );
            }
          }
          assignInBlocks(blk.blocks, { ...ctx, scopeId: detailsScope });
          break;
        }
        case 'figureWidget':
          break;
        case 'svgFigure': {
          const altText = normalizeFingerprint(blk.alt);
          blk.searchId = allocateSearchId(
            ctx.scopeId,
            `svg:${blk.figureKey}:${altText}`,
            usedIds
          );
          break;
        }
        case 'blockquote': {
          assignInBlocks(blk.blocks, { ...ctx });
          break;
        }
        case 'table': {
          if (!blk.id) {
            const fp = tableFingerprint(blk);
            if (fp) {
              blk.searchId = allocateSearchId(ctx.scopeId, `t:${fp}`, usedIds);
            }
          }
          break;
        }
        case 'list': {
          for (const item of blk.items) {
            if (ctx.isBibliography && getSelfContainedBibListItemId(item)) {
              continue;
            }
            assignInBlocks(item.blocks, { ...ctx });
          }
          break;
        }
        case 'codeBlock': {
          const codeText = normalizeFingerprint(blk.code);
          if (codeText) {
            blk.searchId = allocateSearchId(ctx.scopeId, `code:${blk.lang}:${codeText}`, usedIds);
          }
          break;
        }
        case 'dagMap': {
          if (blk.nodes.length > 0) {
            const fp = blk.nodes.map((node) => `${node.code}:${node.chapterId}`).join(',');
            blk.searchId = allocateSearchId(ctx.scopeId, `dag:${fp}`, usedIds);
          }
          break;
        }
        case 'marginBlock':
        case 'prereqBlock':
        case 'hr':
          break;
      }
    }
  };

  const rootCtx: AnchorWalkContext = {
    scopeId: 'top',
    inExercises: false,
    isBibliography: pageId === 'bibliography'
  };

  if (splitContent) {
    assignInBlocks(splitContent.beforeExercises, rootCtx);
    if (splitContent.exercisesSectionHeading) {
      assignInBlocks([splitContent.exercisesSectionHeading], rootCtx);
      assignInBlocks(splitContent.exercisesIntro, { ...rootCtx, inExercises: true });
      assignInBlocks(parsedExercises, { ...rootCtx, inExercises: true });
    }
    assignInBlocks(splitContent.afterExercises, rootCtx);
  } else {
    assignInBlocks(parsedMain, rootCtx);
  }
}
