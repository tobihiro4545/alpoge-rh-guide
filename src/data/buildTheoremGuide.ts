import {
  GUIDE_FIELDS,
  type GuideEdge,
  type GuideEntry,
  type GuideField,
  type GuideRole,
  type LinkKind
} from './theoremGuide';

export const THEOREM_GUIDE_DATA_FILES = [
  'foundations.json',
  'zeros.json',
  'twists.json',
  'forms.json',
  'bounds.json',
  'extensions.json'
] as const;

export interface PublishedTheoremSourcePage {
  pageId: string;
  chapterCode: string;
  relPath: string;
  rawMarkdown: string;
}

export interface RawTheoremGuideJsonFile {
  relPath: string;
  rawText: string;
}

export interface BuildTheoremGuideInput {
  publishedPages: readonly PublishedTheoremSourcePage[];
  unpublishedChapterCodes: ReadonlySet<string>;
  metadataFiles: readonly RawTheoremGuideJsonFile[];
}

type CardKindJa = '定義' | '補題' | '定理' | '命題' | '系';
type CardIdPrefix = 'def' | 'lem' | 'thm' | 'prop' | 'cor';
type MetadataFields = Pick<GuideEntry, 'field' | 'short' | 'summary' | 'role' | 'links' | 'aliases'>;

interface ExtractedTheoremItem {
  id: string;
  pageId: string;
  label: string;
  title: string;
  relPath: string;
  lineNumber: number;
}

interface ParsedMetadataRecord {
  sourceFile: string;
  value?: MetadataFields;
}

interface ParsedCardHeader {
  prefix: CardIdPrefix;
  chapterCode: string;
  expectedId: string;
  label: string;
  title: string;
}

const KIND_JA_TO_PREFIX: Readonly<Record<CardKindJa, CardIdPrefix>> = {
  定義: 'def',
  補題: 'lem',
  定理: 'thm',
  命題: 'prop',
  系: 'cor'
};

const EXTRA_GUIDE_DEFINITIONS: ReadonlyMap<string, { pageId: string; chapterCode: string }> =
  new Map([
    ['def-17-3', { pageId: 'zeros', chapterCode: '17' }],
    ['def-50-1', { pageId: 'dirichlet-grh', chapterCode: '50' }]
  ]);

const CONNECTIVITY_ROOT_ID = 'def-17-3';
const VALID_FIELDS = new Set<string>(Object.keys(GUIDE_FIELDS));
const VALID_ROLES = new Set<string>(['book', 'source', 'mixed', 'conditional']);
const VALID_LINK_KINDS = new Set<string>(['use', 'idea', 'compare', 'apply', 'verify']);

const STANDALONE_ANCHOR_RE = /^<a\s+id=["']([^"']+)["']\s*><\/a>$/i;
const ANY_ANCHOR_RE = /<a\s+[^>]*id=["']([^"']+)["'][^>]*>/gi;
const GUIDE_ID_RE = /^(thm|lem|prop|cor|def)-([0-9]+|[A-Z]+)-([0-9]+)$/;
const TRACKED_PREFIX_RE = /^(?:thm|lem|prop|cor)-/;
const CARD_HEADER_CANDIDATE_RE = /^\*\*(定義|補題|定理|命題|系)\s*(?:[0-9]+|[A-Z]+)\./;
const EXTRA_DEF_HEADER_CANDIDATE_RE = /^\*\*定義\s*(?:17\.3|50\.1)(?![0-9])/;
const CONTAINER_OPEN_RE = /^:::\s*(tip|info|details|figure|margin|prereq)\b/;
const SKIP_CONTAINER_OPEN_RE = /^:::\s*(margin|prereq)\b/;
const FENCE_OPEN_RE = /^(`{3,}|~{3,})(.*)$/;
const SYNC_COMMENT_RE = /<!--\/?(?:ch|chtext|chnum|ref|ex)(?:[:|][^>]*)?-->/g;

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

const isTrackedAnchorId = (id: string): boolean =>
  TRACKED_PREFIX_RE.test(id) || EXTRA_GUIDE_DEFINITIONS.has(id);

function parseGuideId(id: string): { prefix: CardIdPrefix; chapterCode: string } | null {
  const m = id.match(GUIDE_ID_RE);
  if (!m) return null;
  const prefix = m[1] as CardIdPrefix;
  if (prefix === 'def' && !EXTRA_GUIDE_DEFINITIONS.has(id)) return null;
  return { prefix, chapterCode: m[2] };
}

const stripSyncComments = (input: string): string => input.replace(SYNC_COMMENT_RE, '');

function validateMathAware(
  text: string,
  visitOutsideMath: (ch: string, index: number, source: string) => string | undefined
): string | undefined {
  let inMath = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === '\\' && i + 1 < text.length) {
      i += 1;
      continue;
    }
    if (ch === '$') {
      inMath = !inMath;
      continue;
    }
    if (!inMath) {
      const err = visitOutsideMath(ch, i, text);
      if (err) return err;
    }
  }
  return inMath ? '見出し内の数式 $...$ が閉じていません' : undefined;
}

function parseCardHeaderLine(rawLine: string): { parsed?: ParsedCardHeader; error?: string } {
  const cleaned = stripSyncComments(rawLine).trim();
  if (!cleaned.startsWith('**') || !cleaned.endsWith('**') || cleaned.length <= 4) {
    return { error: '見出し行全体が **...** で囲まれていません' };
  }

  const inner = cleaned.slice(2, -2).trim();
  const boldErr = validateMathAware(inner, (ch, i, s) =>
    ch === '*' && s[i + 1] === '*' ? '見出し行の途中で ** が閉じています' : undefined
  );
  if (boldErr) return { error: boldErr };

  const m = inner.match(/^(定義|補題|定理|命題|系)\s*([0-9]+|[A-Z]+)\.([0-9]+)\s*(.*)$/);
  if (!m) {
    return {
      error: `見出しの種別・番号形式が不正です（期待形式: **定理 1.1（…）**, 実際: ${JSON.stringify(cleaned)}）`
    };
  }

  const kindJa = m[1] as CardKindJa;
  const chapterCode = m[2];
  const itemNum = m[3];
  const rest = m[4].trim();
  if (!rest.startsWith('（') || !rest.endsWith('）')) {
    return {
      error: `見出しの名称は全角括弧「（…）」で囲まれている必要があります（行: ${JSON.stringify(cleaned)}）`
    };
  }

  let depth = 0;
  const parenErr = validateMathAware(rest, (ch, i, s) => {
    if (ch === '（') {
      depth += 1;
    } else if (ch === '）') {
      depth -= 1;
      if (depth < 0) return '見出しの全角括弧「（…）」の対応が不正です';
      if (depth === 0 && i < s.length - 1) {
        return '見出しの外側の全角括弧「（…）」が末尾より前で閉じています';
      }
    }
    return undefined;
  });
  if (parenErr) return { error: `${parenErr}（行: ${JSON.stringify(cleaned)}）` };
  if (depth !== 0) {
    return { error: `見出しの全角括弧「（…）」が閉じていません（行: ${JSON.stringify(cleaned)}）` };
  }

  const title = rest.slice(1, -1).trim();
  if (!title) {
    return { error: `見出しの名称（全角括弧の中身）が空です（行: ${JSON.stringify(cleaned)}）` };
  }

  const prefix = KIND_JA_TO_PREFIX[kindJa];
  return {
    parsed: {
      prefix,
      chapterCode,
      expectedId: `${prefix}-${chapterCode}-${itemNum}`,
      label: `${kindJa} ${chapterCode}.${itemNum}`,
      title
    }
  };
}

function createSkipTracker() {
  let fence: string | null = null;
  let skipDepth = 0;

  const openFence = (line: string): string | null => {
    const m = line.match(FENCE_OPEN_RE);
    return m && !(m[1][0] === '`' && m[2].includes('`')) ? m[1] : null;
  };

  return (trimmed: string): string | null => {
    if (fence !== null) {
      const closeRe = fence[0] === '`' ? /^`+$/ : /^~+$/;
      if (trimmed.length >= fence.length && closeRe.test(trimmed)) fence = null;
      return 'skipped';
    }
    if (skipDepth > 0) {
      const opened = openFence(trimmed);
      if (opened) fence = opened;
      else if (CONTAINER_OPEN_RE.test(trimmed)) skipDepth += 1;
      else if (trimmed === ':::') skipDepth -= 1;
      return 'skipped';
    }
    const opened = openFence(trimmed);
    if (opened) {
      fence = opened;
      return 'コードブロックが直後に続いています';
    }
    if (SKIP_CONTAINER_OPEN_RE.test(trimmed)) {
      skipDepth = 1;
      return 'margin/prereq コンテナが直後に続いています';
    }
    return null;
  };
}

function reportTrackedAnchorsInLine(
  text: string,
  location: string,
  formatMessage: (id: string) => string,
  errors: string[]
): void {
  for (const m of text.matchAll(ANY_ANCHOR_RE)) {
    if (isTrackedAnchorId(m[1])) {
      errors.push(`${location}: ${formatMessage(m[1])}`);
    }
  }
}

function extractTheoremsFromMarkdown(
  page: PublishedTheoremSourcePage,
  errors: string[]
): ExtractedTheoremItem[] {
  const items: ExtractedTheoremItem[] = [];
  const lines = page.rawMarkdown.split(/\r?\n/);
  const stepSkip = createSkipTracker();
  let pendingAnchor: { id: string; lineNumber: number } | null = null;

  const flushDanglingAnchor = (reason: string) => {
    if (pendingAnchor && isTrackedAnchorId(pendingAnchor.id)) {
      errors.push(
        `${page.relPath}:${pendingAnchor.lineNumber}: アンカー "${pendingAnchor.id}" の直後に正式な見出し（> **定理 ...（…）**）がありません（${reason}）`
      );
    }
    pendingAnchor = null;
  };

  let i = 0;
  while (i < lines.length) {
    const lineNumber = i + 1;
    const trimmed = lines[i].trim();
    const skipReason = stepSkip(trimmed);
    if (skipReason !== null) {
      if (skipReason !== 'skipped') flushDanglingAnchor(skipReason);
      i += 1;
      continue;
    }
    if (!trimmed) {
      i += 1;
      continue;
    }

    const standaloneAnchor = trimmed.match(STANDALONE_ANCHOR_RE);
    if (standaloneAnchor) {
      flushDanglingAnchor(`別のアンカー "${standaloneAnchor[1]}" が続いています`);
      pendingAnchor = { id: standaloneAnchor[1], lineNumber };
      i += 1;
      continue;
    }

    if (trimmed.startsWith('>')) {
      const bqStartLine = lineNumber;
      const bqLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        bqLines.push(lines[i].replace(/^\s*>\s?/, ''));
        i += 1;
      }

      const currentAnchor = pendingAnchor;
      pendingAnchor = null;

      const firstCleaned = stripSyncComments(bqLines[0] ?? '').trim();
      const anchorIsTracked = currentAnchor !== null && isTrackedAnchorId(currentAnchor.id);
      const headerIsCandidate = CARD_HEADER_CANDIDATE_RE.test(firstCleaned);

      if (anchorIsTracked || headerIsCandidate) {
        const { parsed, error } = parseCardHeaderLine(bqLines[0] ?? '');
        if (error || !parsed) {
          if (anchorIsTracked) {
            errors.push(
              `${page.relPath}:${bqStartLine}: アンカー "${currentAnchor!.id}" の見出し形式エラー: ${error}`
            );
          } else if (
            !firstCleaned.startsWith('**定義') ||
            EXTRA_DEF_HEADER_CANDIDATE_RE.test(firstCleaned)
          ) {
            errors.push(`${page.relPath}:${bqStartLine}: 見出し形式エラー: ${error}`);
          }
        } else {
          const extraDefSpec = EXTRA_GUIDE_DEFINITIONS.get(parsed.expectedId);
          const isGuideTarget = parsed.prefix !== 'def' || extraDefSpec !== undefined;

          if (isGuideTarget || anchorIsTracked) {
            if (!currentAnchor) {
              errors.push(
                `${page.relPath}:${bqStartLine}: 見出し「${parsed.label}」の直前にアンカー <a id="${parsed.expectedId}"></a> がありません`
              );
            } else if (currentAnchor.id !== parsed.expectedId) {
              errors.push(
                `${page.relPath}:${bqStartLine}: アンカーID "${currentAnchor.id}" と見出し「${parsed.label}」（期待ID: "${parsed.expectedId}"）が不一致です`
              );
            } else if (parsed.chapterCode !== page.chapterCode) {
              errors.push(
                `${page.relPath}:${bqStartLine}: ID "${parsed.expectedId}" / 見出し「${parsed.label}」の章番号 "${parsed.chapterCode}" がページ "${page.pageId}" の章番号 "${page.chapterCode}" と不一致です`
              );
            } else if (extraDefSpec && extraDefSpec.pageId !== page.pageId) {
              errors.push(
                `${page.relPath}:${bqStartLine}: 対象定義 "${parsed.expectedId}" が想定ページ "${extraDefSpec.pageId}" ではなく "${page.pageId}" に現れました`
              );
            } else {
              items.push({
                id: parsed.expectedId,
                pageId: page.pageId,
                label: parsed.label,
                title: parsed.title,
                relPath: page.relPath,
                lineNumber: bqStartLine
              });
            }
          }
        }
      }

      const stepBqSkip = createSkipTracker();
      for (let b = 1; b < bqLines.length; b += 1) {
        const bt = bqLines[b].trim();
        if (stepBqSkip(bt) !== null) continue;
        reportTrackedAnchorsInLine(
          bt,
          `${page.relPath}:${bqStartLine + b}`,
          (id) => `引用ブロック内部に独立していない対象アンカー "${id}" が埋め込まれています`,
          errors
        );
      }
      continue;
    }

    flushDanglingAnchor(
      `直後の行が引用見出しではありません: ${JSON.stringify(trimmed.slice(0, 60))}`
    );
    reportTrackedAnchorsInLine(
      trimmed,
      `${page.relPath}:${lineNumber}`,
      (id) => `対象アンカー "${id}" が単独行 <a id="..."></a> になっていません`,
      errors
    );
    i += 1;
  }

  flushDanglingAnchor('ファイル末尾に到達しました');
  return items;
}

/**
 * JSON.parse で構文検証済みのトップレベル JSON オブジェクトを走査し、
 * エスケープを考慮した文字列トークン直後のコロンから重複キーを検出する。
 */
function findDuplicateJsonKeys(rawText: string, relPath: string, errors: string[]): void {
  const seen = new Map<string, number>();
  const tokenRe = /"(?:\\.|[^"\\])*"|[{}]/g;
  let depth = 0;
  let line = 1;
  let linePos = 0;

  for (let match = tokenRe.exec(rawText); match !== null; match = tokenRe.exec(rawText)) {
    const token = match[0];
    if (token === '{') {
      depth += 1;
      continue;
    }
    if (token === '}') {
      depth -= 1;
      continue;
    }
    if (depth !== 1) continue;

    let next = tokenRe.lastIndex;
    while (next < rawText.length && /\s/.test(rawText[next])) {
      next += 1;
    }
    if (rawText[next] !== ':') continue;

    while (linePos < match.index) {
      if (rawText.charCodeAt(linePos) === 10) line += 1;
      linePos += 1;
    }
    const key = JSON.parse(token) as string;
    const prevLine = seen.get(key);
    if (prevLine !== undefined) {
      errors.push(
        `${relPath}:${line}: JSON 内で同じキー ${JSON.stringify(key)} が重複しています（最初の出現: ${prevLine} 行目）`
      );
    } else {
      seen.set(key, line);
    }
  }
}

function parseMetadataFiles(
  metadataFiles: readonly RawTheoremGuideJsonFile[],
  errors: string[]
): Map<string, ParsedMetadataRecord> {
  const records = new Map<string, ParsedMetadataRecord>();

  for (const file of metadataFiles) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(file.rawText);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      errors.push(`${file.relPath}: JSON 構文エラー: ${message}`);
      continue;
    }

    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      errors.push(`${file.relPath}: トップレベルは ID をキーとする JSON オブジェクトである必要があります`);
      continue;
    }

    findDuplicateJsonKeys(file.rawText, file.relPath, errors);

    for (const [rawKey, rawVal] of Object.entries(parsed as Record<string, unknown>)) {
      if (!parseGuideId(rawKey)) {
        errors.push(
          `${file.relPath}: 不正なIDキー ${JSON.stringify(rawKey)}（thm-/lem-/prop-/cor- または対象定義 def-17-3, def-50-1 のみ許可）`
        );
        continue;
      }

      const existing = records.get(rawKey);
      if (existing) {
        errors.push(
          `${file.relPath}: キー ${JSON.stringify(rawKey)} が重複しています（先に ${existing.sourceFile} で定義済み）`
        );
        continue;
      }
      const record: ParsedMetadataRecord = { sourceFile: file.relPath };
      records.set(rawKey, record);

      if (!Array.isArray(rawVal) || (rawVal.length !== 5 && rawVal.length !== 6)) {
        errors.push(
          `${file.relPath} [${rawKey}]: 値は [field, short, summary, role, links, aliases?] の長さ5または6の配列である必要があります`
        );
        continue;
      }

      const [rawField, rawShort, rawSummary, rawRole, rawLinks, rawAliases] = rawVal as unknown[];
      let entryValid = true;
      const fail = (msg: string) => {
        errors.push(`${file.relPath} [${rawKey}]: ${msg}`);
        entryValid = false;
      };

      if (typeof rawField !== 'string' || !VALID_FIELDS.has(rawField)) {
        fail(`不正な分野 field=${JSON.stringify(rawField)}`);
      }
      if (!isNonEmptyString(rawShort)) {
        fail('short は空でない文字列である必要があります');
      }
      if (!isNonEmptyString(rawSummary)) {
        fail('summary は空でない文字列である必要があります');
      }
      if (typeof rawRole !== 'string' || !VALID_ROLES.has(rawRole)) {
        fail(`不正な role=${JSON.stringify(rawRole)}（book|source|mixed|conditional のみ許可）`);
      } else if (EXTRA_GUIDE_DEFINITIONS.has(rawKey) && rawRole !== 'book') {
        fail(`対象定義は role="book" で分類する必要があります（実際: ${JSON.stringify(rawRole)}）`);
      }

      const links: GuideEdge[] = [];
      if (!Array.isArray(rawLinks)) {
        fail('links は配列である必要があります');
      } else {
        const seenEdges = new Set<string>();
        rawLinks.forEach((rawEdge, edgeIdx) => {
          if (!Array.isArray(rawEdge) || rawEdge.length !== 3) {
            fail(`links[${edgeIdx}] は [to, kind, why] の長さ3の配列である必要があります`);
            return;
          }
          const [rawTo, rawKind, rawWhy] = rawEdge as unknown[];
          if (typeof rawTo !== 'string' || !parseGuideId(rawTo)) {
            fail(`links[${edgeIdx}] の遷移先IDが不正です: ${JSON.stringify(rawTo)}`);
            return;
          }
          if (rawTo === rawKey) {
            fail(`links[${edgeIdx}] に自己辺（${rawKey} -> ${rawTo}）が含まれています`);
            return;
          }
          if (typeof rawKind !== 'string' || !VALID_LINK_KINDS.has(rawKind)) {
            fail(`links[${edgeIdx}] の辺種別 kind=${JSON.stringify(rawKind)} が不正です`);
            return;
          }
          if (!isNonEmptyString(rawWhy)) {
            fail(`links[${edgeIdx}] の理由 why は空でない文字列である必要があります`);
            return;
          }
          const edgeKey = `${rawTo}\0${rawKind}`;
          if (seenEdges.has(edgeKey)) {
            fail(`links[${edgeIdx}] に重複した辺 (${rawTo}, ${rawKind}) が含まれています`);
            return;
          }
          seenEdges.add(edgeKey);
          links.push([rawTo, rawKind as LinkKind, rawWhy.trim()]);
        });
      }

      const aliases: string[] = [];
      if (rawVal.length === 6) {
        if (!Array.isArray(rawAliases)) {
          fail('aliases は文字列配列である必要があります');
        } else {
          const seenAliases = new Set<string>();
          rawAliases.forEach((rawAlias, aliasIdx) => {
            if (!isNonEmptyString(rawAlias)) {
              fail(`aliases[${aliasIdx}] は空でない文字列である必要があります`);
              return;
            }
            const trimmedAlias = rawAlias.trim();
            if (seenAliases.has(trimmedAlias)) {
              fail(`aliases[${aliasIdx}] に重複した別名 ${JSON.stringify(trimmedAlias)} があります`);
              return;
            }
            seenAliases.add(trimmedAlias);
            aliases.push(trimmedAlias);
          });
        }
      }

      if (entryValid) {
        record.value = {
          field: rawField as GuideField,
          short: (rawShort as string).trim(),
          summary: (rawSummary as string).trim(),
          role: rawRole as GuideRole,
          links,
          aliases
        };
      }
    }
  }

  return records;
}

function checkGraphConnectivity(results: readonly GuideEntry[], errors: string[]): void {
  const adj = new Map<string, Set<string>>();
  for (const { id } of results) {
    adj.set(id, new Set());
  }
  for (const { id, links } of results) {
    for (const [to] of links) {
      if (!adj.has(to)) continue;
      adj.get(id)!.add(to);
      adj.get(to)!.add(id);
    }
  }

  const reachable = adj.has(CONNECTIVITY_ROOT_ID) ? new Set<string>([CONNECTIVITY_ROOT_ID]) : null;
  if (reachable) {
    for (const current of reachable) {
      for (const next of adj.get(current) ?? []) {
        reachable.add(next);
      }
    }
  }

  for (const entry of results) {
    if (adj.get(entry.id)!.size === 0) {
      errors.push(
        `孤立点: "${entry.id}"（${entry.label} / ${entry.pageId}）に入辺も出辺もありません`
      );
    } else if (reachable && !reachable.has(entry.id)) {
      errors.push(
        `非連結: "${entry.id}"（${entry.label} / ${entry.pageId}）が "${CONNECTIVITY_ROOT_ID}" の連結成分に繋がっていません`
      );
    }
  }
}

function detectUseCycles(entries: readonly GuideEntry[], errors: string[]): void {
  const useAdj = new Map<string, string[]>();
  for (const { id, links } of entries) {
    useAdj.set(id, links.filter(([, kind]) => kind === 'use').map(([to]) => to));
  }
  const state = new Map<string, 1 | 2>();
  const stack: string[] = [];

  const dfs = (id: string): void => {
    state.set(id, 1);
    stack.push(id);
    for (const next of useAdj.get(id) ?? []) {
      if (!useAdj.has(next)) continue;
      const nextState = state.get(next);
      if (nextState === 1) {
        errors.push(
          `実線 use の循環が検出されました: ${[...stack.slice(stack.indexOf(next)), next].join(' -> ')}`
        );
      } else if (nextState === undefined) {
        dfs(next);
      }
    }
    stack.pop();
    state.set(id, 2);
  };

  for (const { id } of entries) {
    if (state.get(id) === undefined) dfs(id);
  }
}

export function buildTheoremGuideResults(input: BuildTheoremGuideInput): GuideEntry[] {
  const errors: string[] = [];
  const extractedList: ExtractedTheoremItem[] = [];
  const extractedById = new Map<string, ExtractedTheoremItem>();
  const publishedPageIds = new Set<string>();

  for (const page of input.publishedPages) {
    publishedPageIds.add(page.pageId);
    for (const item of extractTheoremsFromMarkdown(page, errors)) {
      const prev = extractedById.get(item.id);
      if (prev) {
        errors.push(
          `${item.relPath}:${item.lineNumber}: ID "${item.id}" が重複しています（先に ${prev.relPath}:${prev.lineNumber} に出現）`
        );
        continue;
      }
      extractedById.set(item.id, item);
      extractedList.push(item);
    }
  }

  for (const [defId, spec] of EXTRA_GUIDE_DEFINITIONS) {
    if (
      publishedPageIds.has(spec.pageId) &&
      !input.unpublishedChapterCodes.has(spec.chapterCode) &&
      !extractedById.has(defId)
    ) {
      errors.push(
        `公開章 "${spec.pageId}"（第${spec.chapterCode}章）から必須の対象定義 "${defId}" が抽出されませんでした`
      );
    }
  }

  const metadataRecords = parseMetadataFiles(input.metadataFiles, errors);

  for (const [metaId, record] of metadataRecords) {
    if (extractedById.has(metaId)) continue;
    const parsedId = parseGuideId(metaId);
    if (parsedId && input.unpublishedChapterCodes.has(parsedId.chapterCode)) continue;
    errors.push(
      `${record.sourceFile}: 編集キー "${metaId}" に対応する公開済みの見出しが本文に存在しません`
    );
  }

  const results: GuideEntry[] = [];
  for (const item of extractedList) {
    const record = metadataRecords.get(item.id);
    if (!record) {
      errors.push(
        `未分類: 公開項目 "${item.id}"（${item.label} / ${item.pageId} / ${item.relPath}:${item.lineNumber}）が編集 JSON に登録されていません`
      );
      continue;
    }
    if (!record.value) continue;

    const filteredLinks: GuideEdge[] = [];
    for (const [to, kind, why] of record.value.links) {
      if (extractedById.has(to)) {
        filteredLinks.push([to, kind, why]);
        continue;
      }
      const parsedTarget = parseGuideId(to);
      if (parsedTarget && input.unpublishedChapterCodes.has(parsedTarget.chapterCode)) continue;
      errors.push(
        `${record.sourceFile} [${item.id}]: 参照漏れ — 遷移先 "${to}" が公開済みの定理一覧に存在しません`
      );
    }

    results.push({
      id: item.id,
      pageId: item.pageId,
      title: item.title,
      label: item.label,
      field: record.value.field,
      short: record.value.short,
      summary: record.value.summary,
      role: record.value.role,
      links: filteredLinks,
      aliases: [...record.value.aliases]
    });
  }

  if (input.unpublishedChapterCodes.size === 0) {
    checkGraphConnectivity(results, errors);
  }
  detectUseCycles(results, errors);

  if (errors.length > 0) {
    const shown = errors.slice(0, 50);
    const remaining = errors.length - shown.length;
    const suffix = remaining > 0 ? `\n  ...他 ${remaining} 件のエラー` : '';
    throw new Error(
      `[virtual:theorem-guide] 検証エラー（計 ${errors.length} 件）:\n${shown.map((e) => `  - ${e}`).join('\n')}${suffix}`
    );
  }

  return results;
}
