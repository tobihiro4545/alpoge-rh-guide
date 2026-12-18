import chaptersJson from '../../macros/chapters.json';
import type {
  MarginNoteItem,
  MarginSlotItem,
  PrerequisiteItem,
  PrerequisiteSourceLink
} from '../types/content';

export type InlineToken =
  | { type: 'text'; value: string }
  | { type: 'math'; tex: string }
  | { type: 'code'; value: string }
  | { type: 'strong'; children: InlineToken[] }
  | { type: 'em'; children: InlineToken[] }
  | {
      type: 'link';
      href: string;
      children: InlineToken[];
      citationId?: string;
      bibTargetId?: string;
    }
  | { type: 'anchor'; id: string }
  | { type: 'marginRef'; noteId: string; markerNumber: number };

export interface DagNode {
  code: string;
  chapterId: string;
  label: string;
}

type MarkdownBlockBase =
  | { type: 'heading'; level: 1 | 2 | 3 | 4; id?: string; tokens: InlineToken[] }
  | {
      type: 'paragraph';
      id?: string;
      marginAnchorId?: string;
      marginAnchorIds?: string[];
      tokens: InlineToken[];
    }
  | { type: 'mathDisplay'; tex: string }
  | {
      type: 'mathCard';
      id: string;
      kind: 'definition' | 'lemma' | 'theorem' | 'proposition' | 'corollary';
      title: string;
      titleTokens: InlineToken[];
      marginAnchorId?: string;
      marginAnchorIds?: string[];
      blocks: MarkdownBlock[];
    }
  | { type: 'proof'; id: string; blocks: MarkdownBlock[] }
  | {
      type: 'callout';
      id?: string;
      variant: 'tip' | 'info' | 'important' | 'note' | 'warning';
      title: string;
      titleTokens: InlineToken[];
      isHistoricalColumn?: boolean;
      marginAnchorId?: string;
      marginAnchorIds?: string[];
      blocks: MarkdownBlock[];
    }
  | {
      type: 'details';
      id?: string;
      summary: string;
      summaryTokens: InlineToken[];
      blocks: MarkdownBlock[];
    }
  | {
      type: 'figureWidget';
      id: string;
      figureId: string;
      title: string;
      titleTokens: InlineToken[];
      captionTokens: InlineToken[];
      captionLines?: InlineToken[][];
    }
  | { type: 'svgFigure'; figureKey: 'ch01-log-integral'; alt: string }
  | { type: 'blockquote'; blocks: MarkdownBlock[] }
  | { type: 'table'; id?: string; headers: InlineToken[][]; rows: InlineToken[][][] }
  | { type: 'list'; ordered: boolean; start?: number; items: ListItemAst[] }
  | { type: 'codeBlock'; lang: string; code: string }
  | { type: 'dagMap'; nodes: DagNode[] }
  | { type: 'prereqBlock'; id: string; sectionId?: string; items: PrerequisiteItem[] }
  | {
      type: 'marginBlock';
      noteId: string;
      categoryLabel: string;
      quoteTokens: InlineToken[];
      blocks: MarkdownBlock[];
    }
  | { type: 'hr' };

export type MarkdownBlock = MarkdownBlockBase & { searchId?: string };

export interface ListItemAst {
  marginAnchorId?: string;
  blocks: MarkdownBlock[];
}

export interface ParseOptions {
  stripTopH1?: boolean;
  refSectionPrefix?: 'roadmap' | 'notation' | 'bib';
}

interface ChapterCatalogEntry {
  readonly id: string;
  readonly kind: string;
  readonly code?: string;
}

function buildDagNodeToId(entries: readonly ChapterCatalogEntry[]): Record<string, string> {
  const map: Record<string, string> = {};
  const totalChapters = entries.filter((entry) => entry.kind === 'chapter').length;
  let chapterNum = 0;

  for (const entry of entries) {
    if (entry.kind === 'preface') {
      map.C0 = entry.id;
    } else if (entry.kind === 'chapter') {
      chapterNum += 1;
      map[`C${chapterNum}`] = entry.id;
    } else if (entry.kind === 'epilogue') {
      map[`C${totalChapters + 1}`] = entry.id;
    } else if (entry.kind === 'appendix') {
      map[`C${entry.code || 'A'}`] = entry.id;
    }
  }

  return map;
}

const DAG_NODE_TO_ID: Record<string, string> = buildDagNodeToId(chaptersJson);

function stripSyncComments(input: string): string {
  return input
    .replace(/<!--\/?(?:ch|chtext|chnum|ref|ex)(?:[:|][^>]*)?-->/g, '')
    .replace(/<!--\/(?:ch|chtext|chnum|ref|ex)-->/g, '');
}

export function extractMarginIds(tokens: InlineToken[]): string[] {
  const ids: string[] = [];
  for (const tok of tokens) {
    if (tok.type === 'marginRef') {
      ids.push(tok.noteId);
    } else if (tok.type === 'strong' || tok.type === 'em' || tok.type === 'link') {
      ids.push(...extractMarginIds(tok.children));
    }
  }
  return ids;
}

function findAllMarginIdsInBlocks(blocks: MarkdownBlock[]): string[] {
  const seen = new Set<string>();
  const collect = (blks: MarkdownBlock[]) => {
    for (const b of blks) {
      if (b.type === 'paragraph' || b.type === 'heading') {
        if ('marginAnchorIds' in b && b.marginAnchorIds) {
          for (const id of b.marginAnchorIds) seen.add(id);
        } else if ('marginAnchorId' in b && b.marginAnchorId) {
          seen.add(b.marginAnchorId);
        }
        for (const id of extractMarginIds(b.tokens)) seen.add(id);
      } else if (b.type === 'list') {
        for (const item of b.items) {
          if (item.marginAnchorId) seen.add(item.marginAnchorId);
          collect(item.blocks);
        }
      } else if (b.type === 'figureWidget') {
        for (const id of extractMarginIds(b.titleTokens)) seen.add(id);
        for (const id of extractMarginIds(b.captionTokens)) seen.add(id);
      } else if (b.type === 'mathCard' || b.type === 'callout') {
        for (const id of extractMarginIds(b.titleTokens)) seen.add(id);
        collect(b.blocks);
      } else if (b.type === 'details') {
        for (const id of extractMarginIds(b.summaryTokens)) seen.add(id);
        collect(b.blocks);
      } else if (b.type === 'proof' || b.type === 'blockquote') {
        collect(b.blocks);
      }
    }
  };
  collect(blocks);
  return Array.from(seen);
}

function findFirstMarginIdInBlocks(blocks: MarkdownBlock[]): string | undefined {
  return findAllMarginIdsInBlocks(blocks)[0];
}

function parseNoteNumber(noteId: string): number {
  const m = noteId.match(/-(\d+)$/);
  return m ? Number(m[1]) : 1;
}

function findClosingDelimiter(str: string, openIdx: number, delim: string): number {
  let i = openIdx + delim.length;
  while (i < str.length) {
    if (str[i] === '\\') {
      i += 2;
      continue;
    }
    if (str[i] === '$' && str[i + 1] !== '$') {
      const endMath = findInlineMathEnd(str, i);
      if (endMath !== -1) {
        i = endMath + 1;
        continue;
      }
    }
    if (str[i] === '`') {
      const endCode = str.indexOf('`', i + 1);
      if (endCode !== -1) {
        i = endCode + 1;
        continue;
      }
    }
    if (str.startsWith(delim, i)) {
      return i;
    }
    i += 1;
  }
  return -1;
}

function findInlineMathEnd(str: string, startDollar: number): number {
  let i = startDollar + 1;
  while (i < str.length) {
    if (str[i] === '\\') {
      i += 2;
      continue;
    }
    if (str[i] === '\n' || str[i] === '\r') return -1;
    if (str[i] === '$') {
      return i;
    }
    i += 1;
  }
  return -1;
}

export function parseInlineTokens(raw: string): InlineToken[] {
  const text = stripSyncComments(raw);
  const tokens: InlineToken[] = [];
  let pos = 0;
  let textBuf = '';

  const flushText = () => {
    if (textBuf) {
      tokens.push({ type: 'text', value: textBuf });
      textBuf = '';
    }
  };

  while (pos < text.length) {
    // Escaped dollar or backslash
    if (text[pos] === '\\' && text[pos + 1] === '$') {
      textBuf += '$';
      pos += 2;
      continue;
    }

    // Margin note anchor comment: <!--mn:mn-0-1-->
    if (text.startsWith('<!--mn:', pos)) {
      const end = text.indexOf('-->', pos);
      if (end !== -1) {
        const noteId = text.slice(pos + 7, end).trim();
        flushText();
        tokens.push({
          type: 'marginRef',
          noteId,
          markerNumber: parseNoteNumber(noteId)
        });
        pos = end + 3;
        continue;
      }
    }

    // Preserve inline <a id="..."></a> anchor targets; skip empty anchors without id
    if (text.startsWith('<a ', pos)) {
      const m = text.slice(pos).match(/^<a\s+([^>]*)><\/a>/i);
      if (m) {
        const idMatch = m[1].match(/id=["']([^"']+)["']/i);
        if (idMatch) {
          flushText();
          tokens.push({ type: 'anchor', id: idMatch[1] });
        }
        pos += m[0].length;
        continue;
      }
    }

    // Inline math $...$ (not $$)
    if (text[pos] === '$' && text[pos + 1] !== '$') {
      const end = findInlineMathEnd(text, pos);
      if (end !== -1 && end > pos + 1) {
        flushText();
        tokens.push({ type: 'math', tex: text.slice(pos + 1, end) });
        pos = end + 1;
        continue;
      }
    }

    // Inline code `...`
    if (text[pos] === '`') {
      const end = text.indexOf('`', pos + 1);
      if (end !== -1) {
        flushText();
        tokens.push({ type: 'code', value: text.slice(pos + 1, end) });
        pos = end + 1;
        continue;
      }
    }

    // Markdown link [label](url)
    if (text[pos] === '[') {
      let bracketDepth = 0;
      let closeBracket = -1;
      for (let j = pos; j < text.length; j += 1) {
        if (text[j] === '\\') {
          j += 1;
          continue;
        }
        if (text[j] === '[') bracketDepth += 1;
        else if (text[j] === ']') {
          bracketDepth -= 1;
          if (bracketDepth === 0) {
            closeBracket = j;
            break;
          }
        }
      }
      if (closeBracket !== -1 && text[closeBracket + 1] === '(') {
        const closeParen = text.indexOf(')', closeBracket + 2);
        if (closeParen !== -1) {
          const labelRaw = text.slice(pos + 1, closeBracket);
          const href = text.slice(closeBracket + 2, closeParen).trim();
          flushText();
          tokens.push({
            type: 'link',
            href,
            children: parseInlineTokens(labelRaw)
          });
          pos = closeParen + 1;
          continue;
        }
      }
    }

    // Bare URL https://...
    if (text.startsWith('https://', pos) || text.startsWith('http://', pos)) {
      const m = text.slice(pos).match(/^https?:\/\/[^\s<>)」』）。、]+/);
      if (m) {
        flushText();
        const url = m[0];
        tokens.push({
          type: 'link',
          href: url,
          children: [{ type: 'text', value: url }]
        });
        pos += url.length;
        continue;
      }
    }

    // Bold **...**
    if (text.startsWith('**', pos)) {
      const end = findClosingDelimiter(text, pos, '**');
      if (end !== -1 && end > pos + 2) {
        flushText();
        tokens.push({
          type: 'strong',
          children: parseInlineTokens(text.slice(pos + 2, end))
        });
        pos = end + 2;
        continue;
      }
    }

    // Italic *...* (avoid matching standalone * operators like 1 * \Lambda)
    if (text[pos] === '*' && text[pos + 1] !== '*' && text[pos + 1] !== ' ') {
      const end = findClosingDelimiter(text, pos, '*');
      if (end !== -1 && end > pos + 1 && text[end - 1] !== ' ') {
        flushText();
        tokens.push({
          type: 'em',
          children: parseInlineTokens(text.slice(pos + 1, end))
        });
        pos = end + 1;
        continue;
      }
    }

    textBuf += text[pos];
    pos += 1;
  }

  flushText();
  return tokens;
}

function splitTableCells(line: string): string[] {
  let trimmed = stripSyncComments(line).trim();
  if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
  if (trimmed.endsWith('|') && !trimmed.endsWith('\\|')) trimmed = trimmed.slice(0, -1);

  const cells: string[] = [];
  let cur = '';
  let inMath = false;

  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    if (ch === '\\' && i + 1 < trimmed.length) {
      cur += ch + trimmed[i + 1];
      i += 1;
      continue;
    }
    if (ch === '$') {
      inMath = !inMath;
      cur += ch;
      continue;
    }
    if (ch === '|' && !inMath) {
      cells.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  cells.push(cur.trim());
  return cells;
}

function isTableSeparatorLine(line: string): boolean {
  return /^\s*\|?(?:\s*:?-+:?\s*\|)+\s*:?-+:?\s*\|?\s*$/.test(line);
}

function parseBlockquote(bqLines: string[], pendingAnchor?: string): MarkdownBlock {
  const first = (bqLines[0] ?? '').trim();

  // 定理・定義・補題・命題・系カード判定
  const cardHeaderMatch = stripSyncComments(first).match(
    /^\*\*(定義|補題|定理|命題|系)\s*([0-9A-Z]+(?:\.[0-9]+)?(?:（.+）)?)\*\*\s*$/
  );
  if (cardHeaderMatch) {
    const kindMap = {
      定義: 'definition',
      補題: 'lemma',
      定理: 'theorem',
      命題: 'proposition',
      系: 'corollary'
    } as const;
    const labelWord = cardHeaderMatch[1] as keyof typeof kindMap;
    const rawTitle = `${cardHeaderMatch[1]} ${cardHeaderMatch[2]}`;
    const titleTokens = parseInlineTokens(rawTitle);
    const title = inlineTokensToPlainText(titleTokens);
    const inner = parseMarkdownBlocks(bqLines.slice(1).join('\n'));
    const marginAnchorIds = Array.from(
      new Set([...extractMarginIds(titleTokens), ...findAllMarginIdsInBlocks(inner)])
    );
    return {
      type: 'mathCard',
      id: pendingAnchor ?? `card-${title}`,
      kind: kindMap[labelWord],
      title,
      titleTokens,
      marginAnchorId: marginAnchorIds[0],
      marginAnchorIds,
      blocks: inner
    };
  }

  // GitHub alert ([!IMPORTANT], [!NOTE], etc.)
  const alertMatch = first.match(/^\[!(IMPORTANT|NOTE|TIP|WARNING|CAUTION)\]\s*(.*)$/i);
  if (alertMatch) {
    const tag = alertMatch[1].toLowerCase();
    const variant =
      tag === 'important'
        ? 'important'
        : tag === 'warning' || tag === 'caution'
          ? 'warning'
          : tag === 'tip'
            ? 'tip'
            : 'note';
    const rawTitle = alertMatch[2].trim() || alertMatch[1].toUpperCase();
    const titleTokens = parseInlineTokens(rawTitle);
    const title = inlineTokensToPlainText(titleTokens);
    const inner = parseMarkdownBlocks(bqLines.slice(1).join('\n'));
    const marginAnchorIds = Array.from(
      new Set([...extractMarginIds(titleTokens), ...findAllMarginIdsInBlocks(inner)])
    );
    return {
      type: 'callout',
      id: pendingAnchor,
      variant,
      title,
      titleTokens,
      marginAnchorId: marginAnchorIds[0],
      marginAnchorIds,
      blocks: inner
    };
  }

  return {
    type: 'blockquote',
    blocks: parseMarkdownBlocks(bqLines.join('\n'))
  };
}

function isBlockStarter(line: string): boolean {
  const t = line.trim();
  if (!t) return true;
  if (/^#{1,4}\s+/.test(t)) return true;
  if (/^>\s?/.test(t)) return true;
  if (/^:::\s*\w+/.test(t)) return true;
  if (t === '$$') return true;
  if (t === '---') return true;
  if (/^```/.test(t)) return true;
  if (/^!\[.*\]\(.*\)$/.test(t)) return true;
  if (/^(?:-|\*)\s+/.test(t)) return true;
  if (/^\d+\.\s+/.test(t)) return true;
  if (/^<a\s+id=["'][^"']+["']\s*><\/a>$/i.test(t)) return true;
  return false;
}

export function inlineTokensToPlainText(tokens: InlineToken[]): string {
  return tokens
    .map((tok) => {
      switch (tok.type) {
        case 'text':
        case 'code':
          return tok.value;
        case 'math':
          return tok.tex;
        case 'strong':
        case 'em':
        case 'link':
          return inlineTokensToPlainText(tok.children);
        default:
          return '';
      }
    })
    .join('');
}

function splitOutsideMathByPipe(raw: string, maxSplits: number): string[] {
  const parts: string[] = [];
  let cur = '';
  let i = 0;

  while (i < raw.length) {
    if (parts.length >= maxSplits) {
      cur += raw.slice(i);
      break;
    }
    const ch = raw[i];
    if (ch === '\\' && i + 1 < raw.length) {
      cur += ch + raw[i + 1];
      i += 2;
      continue;
    }
    if (ch === '$' && raw[i + 1] !== '$') {
      const endMath = findInlineMathEnd(raw, i);
      if (endMath !== -1) {
        cur += raw.slice(i, endMath + 1);
        i = endMath + 1;
        continue;
      }
    }
    if (ch === '`') {
      const endCode = raw.indexOf('`', i + 1);
      if (endCode !== -1) {
        cur += raw.slice(i, endCode + 1);
        i = endCode + 1;
        continue;
      }
    }
    if (ch === '|') {
      parts.push(cur.trim());
      cur = '';
      i += 1;
      continue;
    }
    cur += ch;
    i += 1;
  }
  parts.push(cur.trim());
  return parts;
}

function parsePrereqItems(
  innerLines: string[],
  sectionId?: string,
  prereqSeq = 1
): PrerequisiteItem[] {
  const rawItems: { header: string; bodyLines: string[] }[] = [];
  for (const line of innerLines) {
    const h3 = line.trim().match(/^###\s+(.+)$/);
    if (h3) {
      rawItems.push({ header: h3[1].trim(), bodyLines: [] });
    } else if (rawItems.length > 0) {
      rawItems[rawItems.length - 1].bodyLines.push(line);
    }
  }

  return rawItems.map((entry, idx) => {
    const parts = splitOutsideMathByPipe(entry.header, 1);
    const titleRaw = parts[0] ?? entry.header;
    const sourceRaw = parts[1] ?? '';
    const titleTokens = parseInlineTokens(titleRaw);

    const sources: PrerequisiteSourceLink[] = [];
    if (sourceRaw) {
      const sourceTokens = parseInlineTokens(sourceRaw);
      const collectLinks = (toks: InlineToken[]) => {
        for (const t of toks) {
          if (t.type === 'link') {
            sources.push({ href: t.href, labelTokens: t.children });
          } else if (t.type === 'strong' || t.type === 'em') {
            collectLinks(t.children);
          }
        }
      };
      collectLinks(sourceTokens);
    }

    const baseId = sectionId ?? `sec-${prereqSeq}`;
    return {
      id: `${baseId}-prereq-${idx + 1}`,
      titleTokens,
      blocks: parseMarkdownBlocks(entry.bodyLines.join('\n')),
      sources
    };
  });
}

export function extractPageMarginData(blockGroups: MarkdownBlock[][]): {
  marginNotesById: Record<string, MarginNoteItem>;
  marginSlots: MarginSlotItem[];
} {
  const refOrderMap = new Map<string, number>();
  const rawMarginMap = new Map<
    string,
    Extract<MarkdownBlock, { type: 'marginBlock' }>
  >();

  const registerRefIds = (ids: string[]) => {
    for (const id of ids) {
      if (!refOrderMap.has(id)) {
        refOrderMap.set(id, refOrderMap.size + 1);
      }
    }
  };

  const scanPass1 = (blocks: MarkdownBlock[]) => {
    for (const b of blocks) {
      if (b.type === 'marginBlock') {
        if (!rawMarginMap.has(b.noteId)) {
          rawMarginMap.set(b.noteId, b);
        }
        continue;
      }
      if (b.type === 'prereqBlock') {
        continue;
      }
      if (b.type === 'paragraph' || b.type === 'heading') {
        registerRefIds(extractMarginIds(b.tokens));
      } else if (b.type === 'figureWidget') {
        registerRefIds(extractMarginIds(b.titleTokens));
        registerRefIds(extractMarginIds(b.captionTokens));
      } else if (b.type === 'table') {
        for (const h of b.headers) registerRefIds(extractMarginIds(h));
        for (const row of b.rows) {
          for (const cell of row) registerRefIds(extractMarginIds(cell));
        }
      } else if (b.type === 'list') {
        for (const item of b.items) scanPass1(item.blocks);
      } else if (b.type === 'mathCard' || b.type === 'callout') {
        registerRefIds(extractMarginIds(b.titleTokens));
        scanPass1(b.blocks);
      } else if (b.type === 'details') {
        registerRefIds(extractMarginIds(b.summaryTokens));
        scanPass1(b.blocks);
      } else if (b.type === 'proof' || b.type === 'blockquote') {
        scanPass1(b.blocks);
      }
    }
  };

  for (const grp of blockGroups) scanPass1(grp);

  let fallbackSeq = refOrderMap.size;
  const marginNotesById: Record<string, MarginNoteItem> = {};
  for (const [noteId, blk] of rawMarginMap.entries()) {
    const markerNumber = refOrderMap.get(noteId) ?? (fallbackSeq += 1);
    marginNotesById[noteId] = {
      id: noteId,
      anchorId: noteId,
      markerNumber,
      categoryLabel: blk.categoryLabel,
      quoteTokens: blk.quoteTokens,
      blocks: blk.blocks
    };
  }

  const marginSlots: MarginSlotItem[] = [];
  const seenSlotIds = new Set<string>();

  const pushNoteSlots = (ids: string[]) => {
    for (const id of ids) {
      const note = marginNotesById[id];
      if (note && !seenSlotIds.has(note.id)) {
        seenSlotIds.add(note.id);
        marginSlots.push({ kind: 'note', id: note.id, anchorId: note.anchorId, note });
      }
    }
  };

  const scanPass2 = (blocks: MarkdownBlock[]) => {
    for (const b of blocks) {
      if (b.type === 'prereqBlock') {
        if (b.items.length > 0 && !seenSlotIds.has(b.id)) {
          seenSlotIds.add(b.id);
          marginSlots.push({
            kind: 'prereq',
            id: b.id,
            anchorId: b.sectionId ?? b.id,
            items: b.items
          });
        }
        continue;
      }
      if (b.type === 'marginBlock') {
        continue;
      }
      if (b.type === 'paragraph' || b.type === 'heading') {
        pushNoteSlots(extractMarginIds(b.tokens));
      } else if (b.type === 'figureWidget') {
        pushNoteSlots(extractMarginIds(b.titleTokens));
        pushNoteSlots(extractMarginIds(b.captionTokens));
      } else if (b.type === 'table') {
        for (const h of b.headers) pushNoteSlots(extractMarginIds(h));
        for (const row of b.rows) {
          for (const cell of row) pushNoteSlots(extractMarginIds(cell));
        }
      } else if (b.type === 'list') {
        for (const item of b.items) scanPass2(item.blocks);
      } else if (b.type === 'mathCard' || b.type === 'callout') {
        pushNoteSlots(extractMarginIds(b.titleTokens));
        scanPass2(b.blocks);
      } else if (b.type === 'details') {
        pushNoteSlots(extractMarginIds(b.summaryTokens));
        scanPass2(b.blocks);
      } else if (b.type === 'proof' || b.type === 'blockquote') {
        scanPass2(b.blocks);
      }
    }
  };

  for (const grp of blockGroups) scanPass2(grp);

  return { marginNotesById, marginSlots };
}

const QED_REGEX = /\\(?:blacksquare|qed)\b/;

function lineEndsWithQED(line: string): boolean {
  return /\$(?:[^$]*\\(?:blacksquare|qed)\b[^$]*)\$\*{0,2}\s*$/.test(line.trim());
}

function isProofStartParagraph(blk: MarkdownBlock): boolean {
  return (
    blk.type === 'paragraph' &&
    blk.tokens[0]?.type === 'strong' &&
    blk.tokens[0].children[0]?.type === 'text' &&
    /^証明[.:：]?$/.test(blk.tokens[0].children[0].value.trim())
  );
}

function isProofHardBoundary(blk: MarkdownBlock): boolean {
  if (
    blk.type === 'mathCard' ||
    blk.type === 'hr' ||
    blk.type === 'prereqBlock' ||
    blk.type === 'figureWidget' ||
    blk.type === 'svgFigure' ||
    blk.type === 'callout' ||
    blk.type === 'dagMap'
  ) {
    return true;
  }
  if (blk.type === 'heading' && blk.level <= 3) {
    return true;
  }
  return isProofStartParagraph(blk);
}

function tokensHaveQED(tokens: InlineToken[]): boolean {
  for (const tok of tokens) {
    if (tok.type === 'math' && QED_REGEX.test(tok.tex)) {
      return true;
    }
    if (
      (tok.type === 'strong' || tok.type === 'em' || tok.type === 'link') &&
      tokensHaveQED(tok.children)
    ) {
      return true;
    }
  }
  return false;
}

function blockListHasQED(blocks: MarkdownBlock[]): boolean {
  for (const b of blocks) {
    if (b.type === 'paragraph' && tokensHaveQED(b.tokens)) return true;
    if (b.type === 'mathDisplay' && QED_REGEX.test(b.tex)) return true;
    if (b.type === 'list') {
      for (const item of b.items) {
        if (blockListHasQED(item.blocks)) return true;
      }
    }
    if (b.type === 'blockquote' && blockListHasQED(b.blocks)) return true;
  }
  return false;
}

function stripQEDFromTex(tex: string): string {
  return tex
    .replace(/(?:\\(?:q?quad|,|;|:|!|enspace|thinspace)\s*)*\\(?:blacksquare|qed)\b\s*/g, '')
    .trim();
}

function stripQEDFromTokens(tokens: InlineToken[]): { tokens: InlineToken[]; found: boolean } {
  let found = false;
  const out: InlineToken[] = [];
  for (const tok of tokens) {
    if (tok.type === 'math' && QED_REGEX.test(tok.tex)) {
      found = true;
      const cleanedTex = stripQEDFromTex(tok.tex);
      if (cleanedTex) {
        out.push({ type: 'math', tex: cleanedTex });
      }
      continue;
    }
    if (tok.type === 'strong' || tok.type === 'em') {
      const res = stripQEDFromTokens(tok.children);
      if (res.found) {
        found = true;
        if (res.tokens.length > 0) {
          out.push({ ...tok, children: res.tokens });
        }
        continue;
      }
    }
    out.push(tok);
  }
  if (found && out.length > 0) {
    const last = out[out.length - 1];
    if (last.type === 'text') {
      const trimmedVal = last.value.replace(/\s+$/, '');
      if (trimmedVal) {
        out[out.length - 1] = { type: 'text', value: trimmedVal };
      } else {
        out.pop();
      }
    }
  }
  return { tokens: out, found };
}

function stripQEDFromBlocks(blocks: MarkdownBlock[]): {
  blocks: MarkdownBlock[];
  found: boolean;
  trailingBlocks: MarkdownBlock[];
} {
  const kept: MarkdownBlock[] = [];
  for (let k = 0; k < blocks.length; k += 1) {
    const res = stripQEDFromBlock(blocks[k]);
    if (res.block) {
      kept.push(res.block);
    }
    if (res.found) {
      return {
        blocks: kept,
        found: true,
        trailingBlocks: [...res.trailingBlocks, ...blocks.slice(k + 1)]
      };
    }
  }
  return { blocks: kept, found: false, trailingBlocks: [] };
}

function stripQEDFromBlock(blk: MarkdownBlock): {
  block: MarkdownBlock | null;
  found: boolean;
  trailingBlocks: MarkdownBlock[];
} {
  if (blk.type === 'paragraph') {
    const res = stripQEDFromTokens(blk.tokens);
    if (!res.found) return { block: blk, found: false, trailingBlocks: [] };
    if (res.tokens.length === 0) return { block: null, found: true, trailingBlocks: [] };
    return { block: { ...blk, tokens: res.tokens }, found: true, trailingBlocks: [] };
  }

  if (blk.type === 'mathDisplay') {
    if (!QED_REGEX.test(blk.tex)) return { block: blk, found: false, trailingBlocks: [] };
    const cleanedTex = stripQEDFromTex(blk.tex);
    if (!cleanedTex) return { block: null, found: true, trailingBlocks: [] };
    return { block: { ...blk, tex: cleanedTex }, found: true, trailingBlocks: [] };
  }

  if (blk.type === 'list') {
    const keptItems: ListItemAst[] = [];
    for (let j = 0; j < blk.items.length; j += 1) {
      const item = blk.items[j];
      const res = stripQEDFromBlocks(item.blocks);
      if (res.found) {
        if (res.blocks.length > 0) {
          keptItems.push({
            ...item,
            marginAnchorId: findFirstMarginIdInBlocks(res.blocks),
            blocks: res.blocks
          });
        }
        const trailing: MarkdownBlock[] = [...res.trailingBlocks];
        const remainingItems = blk.items.slice(j + 1);
        if (remainingItems.length > 0) {
          trailing.push({
            ...blk,
            start: blk.ordered ? (blk.start ?? 1) + j + 1 : undefined,
            items: remainingItems
          });
        }
        return {
          block: keptItems.length > 0 ? { ...blk, items: keptItems } : null,
          found: true,
          trailingBlocks: trailing
        };
      }
      keptItems.push(item);
    }
    return { block: blk, found: false, trailingBlocks: [] };
  }

  if (blk.type === 'blockquote') {
    const res = stripQEDFromBlocks(blk.blocks);
    if (!res.found) return { block: blk, found: false, trailingBlocks: [] };
    return {
      block: res.blocks.length > 0 ? { ...blk, blocks: res.blocks } : null,
      found: true,
      trailingBlocks: res.trailingBlocks
    };
  }

  return { block: blk, found: false, trailingBlocks: [] };
}

export function parseMarkdownBlocks(rawMd: string, options: ParseOptions = {}): MarkdownBlock[] {
  const lines = rawMd.replace(/\r\n/g, '\n').split('\n');
  const rawBlocks: MarkdownBlock[] = [];
  let pendingAnchor: string | undefined;
  let currentSectionId: string | undefined;
  let prereqCounter = 0;
  let marginCounter = 0;
  let h1Stripped = false;
  let bibSecCounter = 0;

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Standalone anchor <a id="..."></a>
    const anchorOnly = trimmed.match(/^<a\s+id=["']([^"']+)["']\s*><\/a>$/i);
    if (anchorOnly) {
      pendingAnchor = anchorOnly[1];
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(trimmed)) {
      pendingAnchor = undefined;
      rawBlocks.push({ type: 'hr' });
      i += 1;
      continue;
    }

    // Headings # .. ####
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3 | 4;
      const content = headingMatch[2].trim();
      if (level === 1 && options.stripTopH1 && !h1Stripped) {
        h1Stripped = true;
        pendingAnchor = undefined;
        i += 1;
        continue;
      }

      let id = pendingAnchor;
      pendingAnchor = undefined;

      if (!id && level === 2) {
        const secMatch = content.match(/^§([0-9]+\.[0-9]+)/);
        if (secMatch) {
          id = `sec-${secMatch[1].replace(/\./g, '-')}`;
        } else if (options.refSectionPrefix === 'roadmap') {
          const rm = content.match(/^([0-9]+)\./);
          if (rm) id = `sec-roadmap-${rm[1]}`;
        } else if (options.refSectionPrefix === 'notation') {
          const nm = content.match(/^([0-9]+)\./);
          if (nm) id = `sec-notation-${nm[1]}`;
        } else if (options.refSectionPrefix === 'bib') {
          bibSecCounter += 1;
          id = `sec-bib-${bibSecCounter}`;
        }
      }

      if (level === 2) {
        currentSectionId = id;
      }

      rawBlocks.push({
        type: 'heading',
        level,
        id,
        tokens: parseInlineTokens(content)
      });
      i += 1;
      continue;
    }

    // Fenced code blocks & Mermaid DAG
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim().toLowerCase();
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== '```') {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1; // skip closing ```

      const codeText = codeLines.join('\n');
      if (lang === 'mermaid' && /flowchart\s+(?:TD|LR)/i.test(codeText)) {
        const nodes: DagNode[] = [];
        for (const cl of codeLines) {
          const nm = cl.match(/^\s*(C[0-9A-B]+)\["([^"]+)"\]\s*$/);
          if (nm && DAG_NODE_TO_ID[nm[1]]) {
            nodes.push({
              code: nm[1],
              chapterId: DAG_NODE_TO_ID[nm[1]],
              label: nm[2]
            });
          }
        }
        rawBlocks.push({ type: 'dagMap', nodes });
      } else {
        rawBlocks.push({ type: 'codeBlock', lang, code: codeText });
      }
      pendingAnchor = undefined;
      continue;
    }

    // Container blocks ::: type title
    const containerOpen = trimmed.match(/^:::\s*(tip|info|details|figure|margin|prereq)\b\s*(.*)$/);
    if (containerOpen) {
      const kind = containerOpen[1] as 'tip' | 'info' | 'details' | 'figure' | 'margin' | 'prereq';
      const rest = containerOpen[2].trim();
      const innerLines: string[] = [];
      let depth = 1;
      i += 1;
      while (i < lines.length) {
        const cur = lines[i];
        const curTrim = cur.trim();
        if (/^:::\s*(tip|info|details|figure|margin|prereq)\b/.test(curTrim)) {
          depth += 1;
        } else if (curTrim === ':::') {
          depth -= 1;
          if (depth === 0) {
            i += 1; // skip closing :::
            break;
          }
        }
        innerLines.push(cur);
        i += 1;
      }

      const anchorId = pendingAnchor;
      pendingAnchor = undefined;

      if (kind === 'figure') {
        const spaceIdx = rest.indexOf(' ');
        const figureId = spaceIdx === -1 ? rest : rest.slice(0, spaceIdx);
        const rawTitle = spaceIdx === -1 ? rest : rest.slice(spaceIdx + 1).trim();
        const titleTokens = parseInlineTokens(rawTitle);
        const captionLines = innerLines
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l) => parseInlineTokens(l))
          .filter((toks) => toks.some((tok) => tok.type !== 'text' || tok.value.trim().length > 0));
        const captionTokens: InlineToken[] = [];
        captionLines.forEach((lineTokens, lineIdx) => {
          if (lineIdx > 0) {
            captionTokens.push({ type: 'text', value: ' ' });
          }
          captionTokens.push(...lineTokens);
        });
        rawBlocks.push({
          type: 'figureWidget',
          id: anchorId ?? figureId,
          figureId,
          title: inlineTokensToPlainText(titleTokens),
          titleTokens,
          captionTokens,
          captionLines
        });
      } else if (kind === 'details') {
        const rawSummary = rest || '詳細を表示';
        const summaryTokens = parseInlineTokens(rawSummary);
        rawBlocks.push({
          type: 'details',
          id: anchorId,
          summary: inlineTokensToPlainText(summaryTokens),
          summaryTokens,
          blocks: parseMarkdownBlocks(innerLines.join('\n'))
        });
      } else if (kind === 'prereq') {
        prereqCounter += 1;
        const items = parsePrereqItems(innerLines, currentSectionId, prereqCounter);
        rawBlocks.push({
          type: 'prereqBlock',
          id: anchorId ?? (currentSectionId ? `prereq-${currentSectionId}` : `prereq-auto-${prereqCounter}`),
          sectionId: currentSectionId,
          items
        });
      } else if (kind === 'margin') {
        marginCounter += 1;
        const parts = splitOutsideMathByPipe(rest, 2);
        let noteId = `mn-auto-${marginCounter}`;
        let categoryLabel = '補足';
        let quoteRaw = '';
        if (parts.length >= 3) {
          noteId = parts[0] || noteId;
          categoryLabel = parts[1] || '補足';
          quoteRaw = parts[2];
        } else if (parts.length === 2) {
          noteId = parts[0] || noteId;
          quoteRaw = parts[1];
        } else if (parts.length === 1 && parts[0]) {
          noteId = parts[0];
        }
        rawBlocks.push({
          type: 'marginBlock',
          noteId,
          categoryLabel,
          quoteTokens: parseInlineTokens(quoteRaw),
          blocks: parseMarkdownBlocks(innerLines.join('\n'))
        });
      } else {
        const titleTokens = rest ? parseInlineTokens(rest) : [];
        const title = inlineTokensToPlainText(titleTokens);
        const inner = parseMarkdownBlocks(innerLines.join('\n'));
        const marginAnchorIds = Array.from(
          new Set([...extractMarginIds(titleTokens), ...findAllMarginIdsInBlocks(inner)])
        );
        rawBlocks.push({
          type: 'callout',
          id: anchorId,
          variant: kind,
          title,
          titleTokens,
          isHistoricalColumn: title.includes('章末余白コラム'),
          marginAnchorId: marginAnchorIds[0],
          marginAnchorIds,
          blocks: inner
        });
      }
      continue;
    }

    // Standalone image line ![alt](src)
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      pendingAnchor = undefined;
      if (imgMatch[2].includes('ch01-log-integral.svg')) {
        rawBlocks.push({
          type: 'svgFigure',
          figureKey: 'ch01-log-integral',
          alt: imgMatch[1]
        });
      }
      i += 1;
      continue;
    }

    // Display math $$ ... $$
    if (trimmed === '$$') {
      const mathLines: string[] = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== '$$') {
        mathLines.push(lines[i]);
        i += 1;
      }
      i += 1; // skip closing $$
      pendingAnchor = undefined;
      rawBlocks.push({ type: 'mathDisplay', tex: mathLines.join('\n').trim() });
      continue;
    }

    // Blockquote > ...
    if (trimmed.startsWith('>')) {
      const bqLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        bqLines.push(lines[i].replace(/^\s*>\s?/, ''));
        i += 1;
      }
      const bqAnchor = pendingAnchor;
      pendingAnchor = undefined;
      rawBlocks.push(parseBlockquote(bqLines, bqAnchor));
      continue;
    }

    // GFM Table
    if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1])) {
      const headers = splitTableCells(trimmed).map((cell) => parseInlineTokens(cell));
      i += 2; // skip header & separator
      const rows: InlineToken[][][] = [];
      while (i < lines.length && lines[i].trim() && lines[i].trim().includes('|')) {
        rows.push(splitTableCells(lines[i]).map((cell) => parseInlineTokens(cell)));
        i += 1;
      }
      const tableId = pendingAnchor;
      pendingAnchor = undefined;
      rawBlocks.push({ type: 'table', id: tableId, headers, rows });
      continue;
    }

    // Ordered or Unordered List (supporting multi-line, loose items & indented $$ blocks)
    const olStart = line.match(/^(\s*)(\d+)\.\s+(.*)$/);
    const ulStart = line.match(/^(\s*)(-|\*)\s+(.*)$/);
    if (olStart || ulStart) {
      const baseIndent = (olStart ? olStart[1] : ulStart![1]).length;
      const ordered = Boolean(olStart);
      const startNum = olStart ? Number(olStart[2]) : undefined;
      const items: ListItemAst[] = [];

      while (i < lines.length) {
        const curLine = lines[i];
        const matchSame = ordered
          ? curLine.match(/^(\s*)(\d+)\.\s+(.*)$/)
          : curLine.match(/^(\s*)(-|\*)\s+(.*)$/);

        if (!matchSame || matchSame[1].length !== baseIndent) {
          break;
        }

        const itemMarkerWidth = ordered ? matchSame[2].length + 2 : 2;
        const itemLines: string[] = [matchSame[3]];
        let hasIndentedOrBlank = false;
        let inMathBlock = false;
        let containerDepth = 0;
        i += 1;

        while (i < lines.length) {
          const nextLine = lines[i];
          const nextTrimmed = nextLine.trim();

          if (!nextTrimmed) {
            // Check whether list item continues after blank line with indented content
            let lookAhead = i + 1;
            while (lookAhead < lines.length && !lines[lookAhead].trim()) {
              lookAhead += 1;
            }
            if (lookAhead >= lines.length) break;
            const laLine = lines[lookAhead];
            const laIndent = laLine.length - laLine.trimStart().length;
            if (laIndent >= baseIndent + 2) {
              hasIndentedOrBlank = true;
              itemLines.push('');
              i += 1;
              continue;
            }
            break;
          }

          const nextIndent = nextLine.length - nextLine.trimStart().length;

          if ((inMathBlock || containerDepth > 0) && nextIndent >= baseIndent + 2) {
            const cut = Math.min(nextIndent, baseIndent + itemMarkerWidth);
            const dedented = nextLine.slice(cut);
            const dt = dedented.trim();
            if (dt === '$$') {
              inMathBlock = !inMathBlock;
            } else if (/^:::\s*(tip|info|details|figure|margin|prereq)\b/.test(dt)) {
              containerDepth += 1;
            } else if (dt === ':::' && containerDepth > 0) {
              containerDepth -= 1;
            }
            itemLines.push(dedented);
            i += 1;
            continue;
          }

          const nextSame = ordered
            ? nextLine.match(/^(\s*)(\d+)\.\s+(.*)$/)
            : nextLine.match(/^(\s*)(-|\*)\s+(.*)$/);
          if (nextSame && nextSame[1].length === baseIndent) {
            break;
          }

          if (nextIndent >= baseIndent + 2) {
            hasIndentedOrBlank = true;
            const cut = Math.min(nextIndent, baseIndent + itemMarkerWidth);
            const dedented = nextLine.slice(cut);
            const dt = dedented.trim();
            if (dt === '$$') {
              inMathBlock = !inMathBlock;
            } else if (/^:::\s*(tip|info|details|figure|margin|prereq)\b/.test(dt)) {
              containerDepth += 1;
            } else if (dt === ':::' && containerDepth > 0) {
              containerDepth -= 1;
            }
            itemLines.push(dedented);
            i += 1;
            continue;
          }

          const prevLine = itemLines[itemLines.length - 1] ?? '';
          if (
            nextIndent < baseIndent ||
            hasIndentedOrBlank ||
            lineEndsWithQED(prevLine) ||
            isBlockStarter(nextLine)
          ) {
            break;
          }

          // Tight line wrap within same item
          itemLines.push(nextTrimmed);
          i += 1;
        }

        const itemBlocks = parseMarkdownBlocks(itemLines.join('\n'));
        items.push({
          marginAnchorId: findFirstMarginIdInBlocks(itemBlocks),
          blocks: itemBlocks
        });

        if (blockListHasQED(itemBlocks)) {
          break;
        }

        // Loose list: skip blank line(s) when followed by another item of the same list at baseIndent
        if (i < lines.length && !lines[i].trim()) {
          let lookAhead = i + 1;
          while (lookAhead < lines.length && !lines[lookAhead].trim()) {
            lookAhead += 1;
          }
          if (lookAhead < lines.length) {
            const laLine = lines[lookAhead];
            const laSame = ordered
              ? laLine.match(/^(\s*)(\d+)\.\s+(.*)$/)
              : laLine.match(/^(\s*)(-|\*)\s+(.*)$/);
            if (laSame && laSame[1].length === baseIndent) {
              i = lookAhead;
              continue;
            }
          }
          break;
        }
      }

      pendingAnchor = undefined;
      rawBlocks.push({
        type: 'list',
        ordered,
        ...(ordered && startNum !== undefined && startNum !== 1 ? { start: startNum } : {}),
        items
      });
      continue;
    }

    // Paragraph (gather lines until blank line or next block starter)
    const isStandaloneBoldHeading = /^\*\*[^*].*\*\*(?:（[^）]*）)?$/.test(
      stripSyncComments(trimmed)
    );
    const paraLines: string[] = [trimmed];
    i += 1;
    if (!isStandaloneBoldHeading && !lineEndsWithQED(trimmed)) {
      while (i < lines.length) {
        const next = lines[i];
        if (!next.trim() || isBlockStarter(next)) break;
        if (trimmed.includes('|') && isTableSeparatorLine(next)) break;
        const nextTrimmed = next.trim();
        paraLines.push(nextTrimmed);
        i += 1;
        if (lineEndsWithQED(nextTrimmed)) break;
      }
    }

    const tokens = parseInlineTokens(paraLines.join(' '));
    const marginIds = Array.from(new Set(extractMarginIds(tokens)));
    const id = pendingAnchor;
    pendingAnchor = undefined;

    rawBlocks.push({
      type: 'paragraph',
      id,
      marginAnchorId: marginIds[0],
      marginAnchorIds: marginIds,
      tokens
    });
  }

  // Post-process: group "**証明.** ... $\blacksquare$" sequences into ProofBlock
  const finalBlocks: MarkdownBlock[] = [];
  let idx = 0;
  let proofCounter = 0;

  while (idx < rawBlocks.length) {
    const blk = rawBlocks[idx];
    if (isProofStartParagraph(blk)) {
      proofCounter += 1;
      const proofBlocks: MarkdownBlock[] = [];
      const afterProofBlocks: MarkdownBlock[] = [];
      let endIdx = idx;

      while (endIdx < rawBlocks.length) {
        let cur = rawBlocks[endIdx];
        if (endIdx > idx && isProofHardBoundary(cur)) {
          break;
        }

        if (endIdx === idx && cur.type === 'paragraph') {
          // 先頭の **証明.** と直後の空白を除去
          const restTokens = cur.tokens.slice(1);
          if (restTokens[0]?.type === 'text') {
            const stripped = restTokens[0].value.replace(/^\s+/, '');
            if (stripped) {
              restTokens[0] = { type: 'text', value: stripped };
            } else {
              restTokens.shift();
            }
          }
          cur = { ...cur, tokens: restTokens };
        }

        const qedRes = stripQEDFromBlock(cur);
        if (qedRes.found) {
          if (
            qedRes.block &&
            (qedRes.block.type !== 'paragraph' || qedRes.block.tokens.length > 0)
          ) {
            proofBlocks.push(qedRes.block);
          }
          afterProofBlocks.push(...qedRes.trailingBlocks);
          endIdx += 1;
          break;
        }

        if (cur.type !== 'paragraph' || cur.tokens.length > 0) {
          proofBlocks.push(cur);
        }
        endIdx += 1;
      }

      finalBlocks.push({
        type: 'proof',
        id: `proof-auto-${proofCounter}`,
        blocks: proofBlocks
      });
      for (const trailing of afterProofBlocks) {
        finalBlocks.push(trailing);
      }
      idx = endIdx;
      continue;
    }

    finalBlocks.push(blk);
    idx += 1;
  }

  return finalBlocks;
}
