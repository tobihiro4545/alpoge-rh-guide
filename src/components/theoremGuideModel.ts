import { BOOK_PAGES, BOOK_PAGE_MAP } from '../data/bookCatalog';
import {
  GUIDE_FIELDS,
  type GuideEntry,
  type GuideField,
  type GuideRole,
  type LinkKind
} from '../data/theoremGuide';
import { isPublicStatus } from '../utils/pageStatus';

export type EntryKind = 'thm' | 'lem' | 'prop' | 'cor' | 'def';

export interface ResolvedGuideEdge {
  from: GuideEntry;
  to: GuideEntry;
  kind: LinkKind;
  why: string;
}

export interface LinkKindMeta {
  kind: LinkKind;
  label: string;
}

export const GUIDE_FIELD_KEYS = Object.keys(GUIDE_FIELDS) as GuideField[];

export const LINK_KIND_ORDER: readonly LinkKind[] = [
  'use',
  'apply',
  'idea',
  'compare',
  'verify'
];

export const LINK_KIND_META: Readonly<Record<LinkKind, LinkKindMeta>> = {
  use: { kind: 'use', label: '証明に使う' },
  idea: { kind: 'idea', label: '発想' },
  compare: { kind: 'compare', label: '比較・別の表し方' },
  apply: { kind: 'apply', label: '応用' },
  verify: { kind: 'verify', label: '照合' }
};

const ROLE_LABELS: Readonly<Record<GuideRole, string>> = {
  book: '本書で示す',
  source: '文献から使う',
  mixed: '文献の結果を併用',
  conditional: '仮定を置いた比較'
};

const ENTRY_KIND_PRIORITY: Readonly<Record<EntryKind, number>> = {
  thm: 0,
  prop: 1,
  cor: 2,
  lem: 3,
  def: 4
};

const DEFAULT_MAP_CANDIDATE_IDS: readonly string[] = [
  'thm-4-3',
  'thm-31-1',
  'thm-1-1'
];

const PAGE_ORDER_MAP = new Map<string, number>(
  BOOK_PAGES.map((page, index) => [page.id, index])
);

export function getEntryKind(id: string): EntryKind {
  if (id.startsWith('thm-')) return 'thm';
  if (id.startsWith('lem-')) return 'lem';
  if (id.startsWith('prop-')) return 'prop';
  if (id.startsWith('cor-')) return 'cor';
  return 'def';
}

export function isDefEntry(entry: Pick<GuideEntry, 'id'>): boolean {
  return entry.id.startsWith('def-');
}

export function isTheoremEntry(entry: Pick<GuideEntry, 'id'>): boolean {
  return entry.id.startsWith('thm-');
}

export function getRoleDisplayLabel(entry: Pick<GuideEntry, 'id' | 'role'>): string {
  return isDefEntry(entry) ? '予想の定式化' : ROLE_LABELS[entry.role];
}

export function getEntryPageLabel(pageId: string): string {
  return BOOK_PAGE_MAP[pageId]?.label ?? '';
}

function parseIdNumberParts(id: string): {
  chapterCode: string;
  numCode: string;
} {
  const match = id.match(/^(?:thm|lem|prop|cor|def)-([0-9]+|A)-([0-9]+)$/i);
  if (!match) {
    return { chapterCode: '', numCode: '' };
  }
  const chapterCode = match[1].toLowerCase();
  return {
    chapterCode,
    numCode: `${chapterCode}.${match[2]}`
  };
}

const GREEK_TO_LATIN: Readonly<Record<string, string>> = {
  α: 'alpha',
  β: 'beta',
  γ: 'gamma',
  δ: 'delta',
  ε: 'epsilon',
  ζ: 'zeta',
  η: 'eta',
  θ: 'theta',
  ι: 'iota',
  κ: 'kappa',
  λ: 'lambda',
  μ: 'mu',
  ν: 'nu',
  ξ: 'xi',
  π: 'pi',
  ρ: 'rho',
  σ: 'sigma',
  τ: 'tau',
  υ: 'upsilon',
  φ: 'phi',
  χ: 'chi',
  ψ: 'psi',
  ω: 'omega',
  '∞': 'infty',
  '★': 'star'
};

const TEX_SYMBOL_EXTRA: Readonly<Record<string, string>> = {
  varepsilon: 'ε',
  vartheta: 'θ',
  varrho: 'ρ',
  varphi: 'φ',
  le: '≤',
  leq: '≤',
  ge: '≥',
  geq: '≥',
  ne: '≠',
  neq: '≠',
  times: '×',
  cdot: '·',
  pm: '±',
  re: 're',
  im: 'im',
  ell: 'l'
};

const TEX_SYMBOL_MAP: Readonly<Record<string, string>> = {
  ...Object.fromEntries(
    Object.entries(GREEK_TO_LATIN).map(([sym, name]) => [name, sym])
  ),
  ...TEX_SYMBOL_EXTRA
};

const TEX_IGNORED_COMMANDS = new Set(
  'left right bigl bigr biggl biggr big bigg quad qquad displaystyle textstyle limits nolimits allowbreak'.split(
    ' '
  )
);

const GREEK_LATIN_RE = /[αβγδεζηθικλμνξπρστυφχψω∞★]/g;

function unwrapTexFormatting(input: string): string {
  let out = input;
  const wrapperRe =
    /\\(?:operatorname\*?|text|mathrm|mathbf|mathit|mathsf|mathcal|mathbb|mathfrak|tilde|widetilde|hat|widehat|bar|overline|underline|vec|sqrt)\{([^{}]*)\}/g;
  for (let i = 0; i < 3; i += 1) {
    const next = out.replace(wrapperRe, '$1');
    if (next === out) break;
    out = next;
  }
  return out;
}

export function normalizeSearchText(raw: string): string {
  const nfkc = raw.normalize('NFKC').replace(/⋆/g, '★');
  const unwrapped = unwrapTexFormatting(nfkc)
    .replace(/\$/g, ' ')
    .replace(/\\([a-zA-Z]+)/g, (_, cmd: string) => {
      const lower = cmd.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(TEX_SYMBOL_MAP, lower)) {
        return TEX_SYMBOL_MAP[lower];
      }
      if (TEX_IGNORED_COMMANDS.has(lower)) {
        return ' ';
      }
      return lower;
    })
    .replace(/\\[,;:! ]/g, ' ')
    .toLowerCase();

  return unwrapped
    .replace(/[{}()[\]'"`*_~^\\]/g, ' ')
    .replace(/[=＝・\-‐–—−/:,、。！？!?「」『』<>〈〉《》【】]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function toCompactSearchText(normalized: string): string {
  return normalized.replace(/\s+/g, '');
}

function toLatinizedSearchText(normalized: string): string {
  return normalized
    .replace(GREEK_LATIN_RE, (ch) => ` ${GREEK_TO_LATIN[ch] ?? ch} `)
    .replace(/\s+/g, ' ')
    .trim();
}

function isAsciiWordChar(ch: string | undefined): boolean {
  if (!ch) return false;
  const code = ch.charCodeAt(0);
  return (code >= 48 && code <= 57) || (code >= 97 && code <= 122) || ch === '.';
}

function hasBoundedMatch(haystack: string, needle: string): boolean {
  if (!needle || !haystack) return false;
  const needLeft = isAsciiWordChar(needle[0]);
  const needRight = isAsciiWordChar(needle[needle.length - 1]);
  let from = 0;
  while (from <= haystack.length - needle.length) {
    const idx = haystack.indexOf(needle, from);
    if (idx === -1) return false;
    const leftOk = !needLeft || !isAsciiWordChar(idx > 0 ? haystack[idx - 1] : undefined);
    const rightOk =
      !needRight ||
      !isAsciiWordChar(idx + needle.length < haystack.length ? haystack[idx + needle.length] : undefined);
    if (leftOk && rightOk) {
      return true;
    }
    from = idx + 1;
  }
  return false;
}

interface SearchFieldText {
  norm: string;
  compact: string;
  latin?: string;
  latinCompact?: string;
}

function makeSearchField(raw: string, withLatin = false): SearchFieldText {
  const norm = normalizeSearchText(raw);
  const compact = toCompactSearchText(norm);
  if (!withLatin) {
    return { norm, compact };
  }
  const latin = toLatinizedSearchText(norm);
  return { norm, compact, latin, latinCompact: toCompactSearchText(latin) };
}

interface IndexedGuideEntry {
  entry: GuideEntry;
  orderIndex: number;
  kind: EntryKind;
  chapterCode: string;
  numCode: string;
  idNorm: string;
  label: SearchFieldText;
  title: SearchFieldText;
  aliases: SearchFieldText[];
  short: SearchFieldText;
  summary: SearchFieldText;
  field: SearchFieldText;
  page: SearchFieldText;
}

export interface GuideGraph {
  allEntries: GuideEntry[];
  indexEntries: GuideEntry[];
  defEntries: GuideEntry[];
  byId: Map<string, GuideEntry>;
  outgoingById: Map<string, ResolvedGuideEdge[]>;
  incomingById: Map<string, ResolvedGuideEdge[]>;
  indexByField: Record<GuideField, GuideEntry[]>;
  defaultMapId: string | undefined;
  thmCount: number;
  indexTotalCount: number;
  indexedAll: IndexedGuideEntry[];
  indexedNonDef: IndexedGuideEntry[];
}

function buildIndexedEntry(entry: GuideEntry, orderIndex: number): IndexedGuideEntry {
  const kind = getEntryKind(entry.id);
  const { chapterCode, numCode } = parseIdNumberParts(entry.id);
  const page = BOOK_PAGE_MAP[entry.pageId];
  const pageExtra =
    page?.kind === 'epilogue'
      ? '終章'
      : page?.kind === 'appendix'
        ? '巻末補遺 補遺 付録 補遺a 巻末補遺a'
        : '';
  const pageRaw = `${page?.label ?? ''} ${page?.title ?? ''} ${page?.tocTitle ?? ''} ${pageExtra}`;

  return {
    entry,
    orderIndex,
    kind,
    chapterCode,
    numCode,
    idNorm: entry.id.toLowerCase(),
    label: makeSearchField(entry.label),
    title: makeSearchField(entry.title, true),
    aliases: (entry.aliases ?? [])
      .map((alias) => makeSearchField(alias, true))
      .filter((alias) => alias.norm.length > 0),
    short: makeSearchField(entry.short),
    summary: makeSearchField(entry.summary, true),
    field: makeSearchField(GUIDE_FIELDS[entry.field]),
    page: makeSearchField(pageRaw)
  };
}

export function buildGuideGraph(results: readonly GuideEntry[]): GuideGraph {
  const publishedEntries: GuideEntry[] = [];
  const seenIds = new Set<string>();

  for (const raw of results) {
    if (!raw || !raw.id || seenIds.has(raw.id)) continue;
    const page = BOOK_PAGE_MAP[raw.pageId];
    if (!page || !isPublicStatus(page.status)) continue;
    seenIds.add(raw.id);
    publishedEntries.push(raw);
  }

  const allEntries = [...publishedEntries].sort(
    (a, b) =>
      (PAGE_ORDER_MAP.get(a.pageId) ?? Number.MAX_SAFE_INTEGER) -
      (PAGE_ORDER_MAP.get(b.pageId) ?? Number.MAX_SAFE_INTEGER)
  );

  const byId = new Map<string, GuideEntry>(allEntries.map((entry) => [entry.id, entry]));
  const orderMap = new Map<string, number>(allEntries.map((entry, idx) => [entry.id, idx]));

  const outgoingById = new Map<string, ResolvedGuideEdge[]>();
  const incomingById = new Map<string, ResolvedGuideEdge[]>();
  for (const entry of allEntries) {
    outgoingById.set(entry.id, []);
    incomingById.set(entry.id, []);
  }

  const edgeDedup = new Set<string>();
  for (const entry of allEntries) {
    for (const [toId, kind, why] of entry.links ?? []) {
      const target = byId.get(toId);
      if (!target || target.id === entry.id) continue;
      const dedupKey = `${entry.id}|${target.id}|${kind}|${why}`;
      if (edgeDedup.has(dedupKey)) continue;
      edgeDedup.add(dedupKey);
      const edge: ResolvedGuideEdge = { from: entry, to: target, kind, why };
      outgoingById.get(entry.id)?.push(edge);
      incomingById.get(target.id)?.push(edge);
    }
  }

  const compareEdges = (
    a: ResolvedGuideEdge,
    b: ResolvedGuideEdge,
    peerKey: 'from' | 'to'
  ): number => {
    const kindDiff = LINK_KIND_ORDER.indexOf(a.kind) - LINK_KIND_ORDER.indexOf(b.kind);
    if (kindDiff !== 0) return kindDiff;
    return (orderMap.get(a[peerKey].id) ?? 0) - (orderMap.get(b[peerKey].id) ?? 0);
  };

  for (const edges of outgoingById.values()) {
    edges.sort((a, b) => compareEdges(a, b, 'to'));
  }
  for (const edges of incomingById.values()) {
    edges.sort((a, b) => compareEdges(a, b, 'from'));
  }

  const indexEntries: GuideEntry[] = [];
  const defEntries: GuideEntry[] = [];
  const indexByField = {} as Record<GuideField, GuideEntry[]>;
  for (const field of GUIDE_FIELD_KEYS) {
    indexByField[field] = [];
  }

  let thmCount = 0;
  for (const entry of allEntries) {
    if (isDefEntry(entry)) {
      defEntries.push(entry);
    } else {
      indexEntries.push(entry);
      indexByField[entry.field]?.push(entry);
      if (isTheoremEntry(entry)) {
        thmCount += 1;
      }
    }
  }

  const defaultMapId =
    DEFAULT_MAP_CANDIDATE_IDS.find((id) => byId.has(id)) ??
    allEntries.find((entry) => isTheoremEntry(entry))?.id ??
    allEntries[0]?.id;

  const indexedAll = allEntries.map((entry, idx) => buildIndexedEntry(entry, idx));
  const indexedNonDef = indexedAll.filter((item) => item.kind !== 'def');

  return {
    allEntries,
    indexEntries,
    defEntries,
    byId,
    outgoingById,
    incomingById,
    indexByField,
    defaultMapId,
    thmCount,
    indexTotalCount: indexEntries.length,
    indexedAll,
    indexedNonDef
  };
}

type TextQueryToken = {
  kind: 'text';
  value: string;
  compact: string;
  latin: string;
  latinCompact: string;
  bounded: boolean;
};

type ParsedQueryToken =
  | { kind: 'id'; raw: string; entryKind: EntryKind; numCode: string }
  | { kind: 'num'; numCode: string }
  | { kind: 'chapter'; chapterCode: string }
  | { kind: 'int'; value: string }
  | { kind: 'entryKind'; entryKind: EntryKind; raw: string }
  | TextQueryToken;

const KIND_WORD_MAP: Readonly<Record<string, EntryKind>> = {
  定理: 'thm',
  thm: 'thm',
  補題: 'lem',
  lem: 'lem',
  命題: 'prop',
  prop: 'prop',
  系: 'cor',
  cor: 'cor',
  定義: 'def',
  def: 'def'
};

const THEOREM_LETTER_ALIAS_RE = /^(?:定理|thm|theorem)([a-z])$/;
const BOUNDED_TEXT_TOKEN_RE =
  /^(?:[a-z]|(?:定理|補題|命題|系|定義|thm|lem|prop|cor|def)[a-z])$/;

function formatNumCode(chapterRaw: string, seqRaw: string): string {
  const ch = chapterRaw === 'a' ? 'a' : String(Number.parseInt(chapterRaw, 10));
  const seq = String(Number.parseInt(seqRaw, 10));
  return `${ch}.${seq}`;
}

function makeTextToken(norm: string): TextQueryToken {
  const compact = toCompactSearchText(norm);
  const latin = toLatinizedSearchText(norm);
  return {
    kind: 'text',
    value: norm,
    compact,
    latin,
    latinCompact: toCompactSearchText(latin),
    bounded: BOUNDED_TEXT_TOKEN_RE.test(compact)
  };
}

function parseQueryTokens(rawQuery: string): ParsedQueryToken[] {
  const nfkc = rawQuery.normalize('NFKC').trim();
  if (!nfkc) return [];

  const separated = nfkc
    .replace(
      /(定理|補題|命題|定義|系|(?:巻末)?(?:補遺|付録))\s*((?:[0-9]{1,2}|[Aa])[.\-][0-9]{1,3})/g,
      '$1 $2'
    )
    .replace(/(定理|補題|命題|定義|系)\s+([A-Za-z])(?![.\-−‐0-9A-Za-z])/g, '$1$2')
    .replace(/((?:巻末)?(?:補遺|付録))\s+([Aa])(?![.\-−‐0-9A-Za-z])/g, '$1$2')
    .replace(/第\s*([0-9]{1,2})\s*章/g, '第$1章');

  const tokens: ParsedQueryToken[] = [];

  for (const rawPart of separated.split(/[\s　]+/)) {
    const part = rawPart.replace(/^[「」『』()[\]（）【】]+|[「」『』()[\]（）【】]+$/g, '');
    if (!part) continue;
    const lowerPart = part.toLowerCase();

    const idMatch = lowerPart.match(/^(thm|lem|prop|cor|def)-([0-9]{1,2}|a)-([0-9]{1,3})$/);
    if (idMatch) {
      tokens.push({
        kind: 'id',
        raw: lowerPart,
        entryKind: idMatch[1] as EntryKind,
        numCode: formatNumCode(idMatch[2], idMatch[3])
      });
      continue;
    }

    if (/^(?:巻末)?(?:補遺|付録)a$/.test(lowerPart)) {
      tokens.push({ kind: 'chapter', chapterCode: 'a' });
      continue;
    }

    const chapterMatch = lowerPart.match(/^第?([0-9]{1,2})章$/);
    if (chapterMatch) {
      tokens.push({ kind: 'chapter', chapterCode: String(Number.parseInt(chapterMatch[1], 10)) });
      continue;
    }

    const numMatch = lowerPart.match(/^([0-9]{1,2}|a)[.\-]([0-9]{1,3})$/);
    if (numMatch) {
      tokens.push({ kind: 'num', numCode: formatNumCode(numMatch[1], numMatch[2]) });
      continue;
    }

    if (Object.prototype.hasOwnProperty.call(KIND_WORD_MAP, lowerPart)) {
      tokens.push({
        kind: 'entryKind',
        entryKind: KIND_WORD_MAP[lowerPart],
        raw: lowerPart
      });
      continue;
    }

    if (/^[0-9]{1,3}$/.test(lowerPart)) {
      tokens.push({ kind: 'int', value: String(Number.parseInt(lowerPart, 10)) });
      continue;
    }

    const norm = normalizeSearchText(part);
    if (!norm) continue;

    const subNumMatch = norm.match(/^([0-9]{1,2}|a)\.([0-9]{1,3})$/);
    if (subNumMatch) {
      tokens.push({ kind: 'num', numCode: formatNumCode(subNumMatch[1], subNumMatch[2]) });
      continue;
    }

    tokens.push(makeTextToken(norm));
  }

  return tokens;
}

function matchTextInField(
  field: SearchFieldText,
  token: TextQueryToken
): 'exact' | 'prefix' | 'contains' | null {
  if (!field.norm) return null;
  if (field.norm === token.value || field.compact === token.compact) {
    return 'exact';
  }
  if (token.bounded) {
    if (
      (field.norm.startsWith(token.value) && !isAsciiWordChar(field.norm[token.value.length])) ||
      (field.compact.startsWith(token.compact) &&
        !isAsciiWordChar(field.compact[token.compact.length]))
    ) {
      return 'prefix';
    }
    if (
      hasBoundedMatch(field.norm, token.value) ||
      hasBoundedMatch(field.compact, token.compact)
    ) {
      return 'contains';
    }
    return null;
  }
  if (field.norm.startsWith(token.value) || field.compact.startsWith(token.compact)) {
    return 'prefix';
  }
  if (field.norm.includes(token.value) || field.compact.includes(token.compact)) {
    return 'contains';
  }
  if (
    field.latin &&
    token.latin &&
    (field.latin.includes(token.latin) ||
      (field.latinCompact !== undefined && field.latinCompact.includes(token.latinCompact)))
  ) {
    return 'contains';
  }
  return null;
}

function scoreTextField(
  field: SearchFieldText,
  token: TextQueryToken,
  [exact, prefix, contains]: readonly [number, number, number]
): number {
  const match = matchTextInField(field, token);
  if (match === 'exact') return exact;
  if (match === 'prefix') return prefix;
  if (match === 'contains') return contains;
  return 0;
}

function scoreBoundedReference(
  item: IndexedGuideEntry,
  needle: string,
  titleWeight: number,
  bodyWeight: number
): number {
  if (
    hasBoundedMatch(item.title.norm, needle) ||
    item.aliases.some((alias) => hasBoundedMatch(alias.norm, needle))
  ) {
    return titleWeight;
  }
  if (hasBoundedMatch(item.short.norm, needle) || hasBoundedMatch(item.summary.norm, needle)) {
    return bodyWeight;
  }
  return 0;
}

const TEXT_FIELD_WEIGHTS: ReadonlyArray<{
  key: 'title' | 'label' | 'short' | 'field' | 'page' | 'summary';
  weights: readonly [number, number, number];
}> = [
  { key: 'title', weights: [720, 460, 330] },
  { key: 'label', weights: [700, 400, 240] },
  { key: 'short', weights: [420, 280, 220] },
  { key: 'field', weights: [340, 220, 170] },
  { key: 'page', weights: [165, 165, 165] },
  { key: 'summary', weights: [100, 100, 100] }
];

function scoreEntryAgainstTokens(
  item: IndexedGuideEntry,
  tokens: readonly ParsedQueryToken[],
  fullNorm: string,
  fullCompact: string
): number | null {
  let score = 0;
  const hasNumOrChapterToken = tokens.some(
    (t) => t.kind === 'num' || t.kind === 'chapter' || t.kind === 'int' || t.kind === 'id'
  );

  for (const token of tokens) {
    if (token.kind === 'id') {
      if (item.idNorm === token.raw) {
        score += 1200;
        continue;
      }
      return null;
    }

    if (token.kind === 'num') {
      if (item.numCode === token.numCode) {
        score += 850;
        continue;
      }
      const fallback = scoreBoundedReference(item, token.numCode, 240, 110);
      if (fallback > 0) {
        score += fallback;
        continue;
      }
      return null;
    }

    if (token.kind === 'chapter') {
      if (item.chapterCode === token.chapterCode) {
        score += 600;
        continue;
      }
      return null;
    }

    if (token.kind === 'int') {
      if (item.chapterCode === token.value) {
        score += 380;
        continue;
      }
      const fallback = scoreBoundedReference(item, token.value, 220, 90);
      if (fallback > 0) {
        score += fallback;
        continue;
      }
      return null;
    }

    if (token.kind === 'entryKind') {
      if (item.kind === token.entryKind) {
        score += hasNumOrChapterToken ? 300 : 220;
        continue;
      }
      if (
        !hasNumOrChapterToken &&
        (item.title.norm.includes(token.raw) ||
          item.aliases.some((a) => a.norm.includes(token.raw)) ||
          item.short.norm.includes(token.raw) ||
          item.summary.norm.includes(token.raw))
      ) {
        score += 70;
        continue;
      }
      return null;
    }

    let bestTokenScore = 0;
    for (const alias of item.aliases) {
      bestTokenScore = Math.max(bestTokenScore, scoreTextField(alias, token, [760, 480, 360]));
    }
    for (const { key, weights } of TEXT_FIELD_WEIGHTS) {
      bestTokenScore = Math.max(bestTokenScore, scoreTextField(item[key], token, weights));
    }

    if (bestTokenScore === 0) {
      return null;
    }
    score += bestTokenScore;
  }

  if (fullNorm) {
    if (item.label.norm === fullNorm || item.label.compact === fullCompact) {
      score += 500;
    }
    if (item.aliases.some((a) => a.norm === fullNorm || a.compact === fullCompact)) {
      score += 420;
    }
    if (item.title.norm === fullNorm || item.title.compact === fullCompact) {
      score += 380;
    }
  }

  return score;
}

export function searchGuideEntries(
  graph: GuideGraph,
  rawQuery: string,
  options: { includeDefs: boolean }
): GuideEntry[] {
  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return [];
  }

  const fullNorm = normalizeSearchText(trimmed);
  const fullCompact = toCompactSearchText(fullNorm);
  const pool = options.includeDefs ? graph.indexedAll : graph.indexedNonDef;

  const letterAliasMatch = fullCompact.match(THEOREM_LETTER_ALIAS_RE);
  if (letterAliasMatch) {
    const letter = letterAliasMatch[1];
    const targetAliases = new Set([`定理${letter}`, `thm${letter}`, `theorem${letter}`]);
    const officialMatches = pool.filter((item) =>
      item.aliases.some((alias) => targetAliases.has(alias.compact))
    );
    if (officialMatches.length > 0) {
      return officialMatches.map((item) => item.entry);
    }
  }

  const tokens = parseQueryTokens(trimmed);
  if (tokens.length === 0) {
    return [];
  }

  const scored: Array<{ item: IndexedGuideEntry; score: number }> = [];
  for (const item of pool) {
    const score = scoreEntryAgainstTokens(item, tokens, fullNorm, fullCompact);
    if (score !== null) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const kindDiff = ENTRY_KIND_PRIORITY[a.item.kind] - ENTRY_KIND_PRIORITY[b.item.kind];
    if (kindDiff !== 0 && a.item.numCode === b.item.numCode) {
      return kindDiff;
    }
    return a.item.orderIndex - b.item.orderIndex;
  });

  return scored.map((s) => s.item.entry);
}

// ============================================================================
// ページ別モジュール内状態メモリ（戻り復帰時の選択・検索・開閉状態を復元）
// ============================================================================

export interface SavedMapState {
  selectedId: string | undefined;
  history: string[];
  query: string;
  showAllSearchResults: boolean;
}

export interface SavedIndexState {
  query: string;
  userIncludeSubTypes: boolean;
  userOpenFields: GuideField[];
  searchCollapsedFields: GuideField[];
}

let savedMapState: SavedMapState | null = null;
let savedIndexState: SavedIndexState | null = null;

export function loadSavedMapState(): SavedMapState | null {
  return savedMapState;
}

export function persistMapState(state: SavedMapState): void {
  savedMapState = {
    selectedId: state.selectedId,
    history: [...state.history],
    query: state.query,
    showAllSearchResults: state.showAllSearchResults
  };
}

export function loadSavedIndexState(): SavedIndexState | null {
  return savedIndexState;
}

export function persistIndexState(state: SavedIndexState): void {
  savedIndexState = {
    query: state.query,
    userIncludeSubTypes: state.userIncludeSubTypes,
    userOpenFields: [...state.userOpenFields],
    searchCollapsedFields: [...state.searchCollapsedFields]
  };
}
