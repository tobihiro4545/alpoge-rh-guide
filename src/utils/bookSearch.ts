import { BOOK_PAGES, BOOK_PAGE_MAP } from '../data/bookCatalog';
import type { BookSearchRow } from '../data/buildBookSearch';
import type { BookPageNavItem } from '../types/content';

export interface SearchTerm {
  raw: string;
  variants: readonly string[];
}

export interface BookSearchMatch {
  rowIndex: number;
  pageId: string;
  anchorId: string;
  pageDisplay: string;
  location: string;
  rawText: string;
  isPageTitle: boolean;
  tier: number;
}

export interface BookSearchResult {
  total: number;
  matches: BookSearchMatch[];
  terms: readonly SearchTerm[];
}

export interface SnippetSegment {
  text: string;
  highlighted: boolean;
}

interface IndexedBookRow {
  rowIndex: number;
  pageOrder: number;
  pageId: string;
  anchorId: string;
  pageDisplay: string;
  location: string;
  rawText: string;
  isPageTitle: boolean;
  tier: number;
  textNorm: string;
  locationNorm: string;
  pageNorm: string;
}

export interface PreparedBookSearchIndex {
  rows: readonly IndexedBookRow[];
}

const PAGE_ORDER_MAP = new Map<string, number>(
  BOOK_PAGES.map((page, index) => [page.id, index])
);

const TEX_DISPLAY_SYMBOLS: Readonly<Record<string, string>> = {
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  Gamma: 'Γ',
  delta: 'δ',
  Delta: 'Δ',
  epsilon: 'ε',
  varepsilon: 'ε',
  zeta: 'ζ',
  eta: 'η',
  theta: 'θ',
  vartheta: 'θ',
  Theta: 'Θ',
  iota: 'ι',
  kappa: 'κ',
  lambda: 'λ',
  Lambda: 'Λ',
  mu: 'μ',
  nu: 'ν',
  xi: 'ξ',
  Xi: 'Ξ',
  pi: 'π',
  varpi: 'π',
  Pi: 'Π',
  rho: 'ρ',
  varrho: 'ρ',
  sigma: 'σ',
  varsigma: 'σ',
  Sigma: 'Σ',
  tau: 'τ',
  upsilon: 'υ',
  Upsilon: 'Υ',
  phi: 'φ',
  varphi: 'φ',
  Phi: 'Φ',
  chi: 'χ',
  psi: 'ψ',
  Psi: 'Ψ',
  omega: 'ω',
  Omega: 'Ω',
  infty: '∞',
  le: '≤',
  leq: '≤',
  leqslant: '≤',
  ge: '≥',
  geq: '≥',
  geqslant: '≥',
  ne: '≠',
  neq: '≠',
  approx: '≈',
  simeq: '≃',
  cong: '≅',
  ncong: '≇',
  equiv: '≡',
  nequiv: '≢',
  sim: '∼',
  nsim: '≁',
  asymp: '≍',
  coloneqq: '≔',
  eqqcolon: '≕',
  propto: '∝',
  ll: '≪',
  gg: '≫',
  times: '×',
  rtimes: '⋊',
  ltimes: '⋉',
  cdot: '·',
  cdotp: '·',
  cdots: '…',
  ldots: '…',
  dots: '…',
  dotsb: '…',
  dotsc: '…',
  dotsi: '…',
  dotsm: '…',
  dotso: '…',
  vdots: '⋮',
  ddots: '⋱',
  pm: '±',
  mp: '∓',
  to: '→',
  rightarrow: '→',
  longrightarrow: '→',
  leftarrow: '←',
  longleftarrow: '←',
  leftrightarrow: '↔',
  longleftrightarrow: '↔',
  mapsto: '↦',
  longmapsto: '↦',
  Rightarrow: '⇒',
  Longrightarrow: '⇒',
  implies: '⇒',
  Leftarrow: '⇐',
  Longleftarrow: '⇐',
  impliedby: '⇐',
  Leftrightarrow: '⇔',
  Longleftrightarrow: '⇔',
  iff: '⇔',
  hookrightarrow: '↪',
  hookleftarrow: '↩',
  twoheadrightarrow: '↠',
  uparrow: '↑',
  downarrow: '↓',
  Uparrow: '⇑',
  Downarrow: '⇓',
  updownarrow: '↕',
  Updownarrow: '⇕',
  nearrow: '↗',
  searrow: '↘',
  swarrow: '↙',
  nwarrow: '↖',
  curvearrowright: '↷',
  curvearrowleft: '↶',
  nrightarrow: '↛',
  nleftarrow: '↚',
  nleftrightarrow: '↮',
  in: '∈',
  notin: '∉',
  ni: '∋',
  subset: '⊂',
  subseteq: '⊆',
  subsetneq: '⊊',
  subsetneqq: '⫋',
  nsubseteq: '⊈',
  supset: '⊃',
  supseteq: '⊇',
  supsetneq: '⊋',
  supsetneqq: '⫌',
  nsupseteq: '⊉',
  cup: '∪',
  bigcup: '⋃',
  cap: '∩',
  bigcap: '⋂',
  sqcup: '⊔',
  bigsqcup: '⨆',
  sqcap: '⊓',
  setminus: '\\',
  backslash: '\\',
  emptyset: '∅',
  varnothing: '∅',
  sum: '∑',
  prod: '∏',
  coprod: '∐',
  int: '∫',
  iint: '∬',
  oint: '∮',
  partial: '∂',
  nabla: '∇',
  forall: '∀',
  exists: '∃',
  neg: '¬',
  land: '∧',
  wedge: '∧',
  bigwedge: '⋀',
  lor: '∨',
  vee: '∨',
  bigvee: '⋁',
  vdash: '⊢',
  dashv: '⊣',
  models: '⊨',
  top: '⊤',
  bot: '⊥',
  oplus: '⊕',
  bigoplus: '⨁',
  otimes: '⊗',
  bigotimes: '⨂',
  circ: '∘',
  bullet: '•',
  star: '★',
  ast: '*',
  dagger: '†',
  mid: '|',
  nmid: '∤',
  lvert: '|',
  rvert: '|',
  vert: '|',
  lVert: '‖',
  rVert: '‖',
  Vert: '‖',
  parallel: '‖',
  perp: '⊥',
  angle: '∠',
  colon: ':',
  sharp: '♯',
  flat: '♭',
  natural: '♮',
  square: '□',
  blacksquare: '■',
  ell: 'ℓ',
  Re: 'Re',
  Im: 'Im',
  aleph: 'ℵ',
  wp: '℘',
  hbar: 'ℏ',
  prime: '′',
  degree: '°',
  langle: '⟨',
  rangle: '⟩',
  llbracket: '⟦',
  rrbracket: '⟧',
  lfloor: '⌊',
  rfloor: '⌋',
  lceil: '⌈',
  rceil: '⌉',
  bmod: ' mod '
};

const TEX_NOT_SYMBOLS: Readonly<Record<string, string>> = {
  '=': '≠',
  '<': '≮',
  '>': '≯',
  '|': '∤',
  equiv: '≢',
  to: '↛',
  rightarrow: '↛',
  longrightarrow: '↛',
  leftarrow: '↚',
  longleftarrow: '↚',
  leftrightarrow: '↮',
  longleftrightarrow: '↮',
  Rightarrow: '⇏',
  Longrightarrow: '⇏',
  Leftarrow: '⇍',
  Longleftarrow: '⇍',
  Leftrightarrow: '⇎',
  Longleftrightarrow: '⇎',
  sim: '≁',
  simeq: '≄',
  approx: '≉',
  cong: '≇',
  asymp: '≭',
  in: '∉',
  ni: '∌',
  subset: '⊄',
  subseteq: '⊈',
  supset: '⊅',
  supseteq: '⊉',
  le: '≰',
  leq: '≰',
  leqslant: '≰',
  ge: '≱',
  geq: '≱',
  geqslant: '≱',
  mid: '∤',
  parallel: '∦',
  vdash: '⊬',
  models: '⊭'
};

const BLACKBOARD_BOLD_MAP: Readonly<Record<string, string>> = {
  R: 'ℝ',
  C: 'ℂ',
  Z: 'ℤ',
  Q: 'ℚ',
  N: 'ℕ'
};

const TEX_IGNORED_COMMANDS = new Set([
  'left',
  'right',
  'bigl',
  'bigr',
  'Bigl',
  'Bigr',
  'biggl',
  'biggr',
  'Biggl',
  'Biggr',
  'big',
  'Big',
  'bigg',
  'Bigg',
  'middle',
  'displaystyle',
  'textstyle',
  'scriptstyle',
  'scriptscriptstyle',
  'limits',
  'nolimits',
  'allowbreak',
  'nonumber',
  'notag',
  'quad',
  'qquad',
  'enspace',
  'thinspace',
  'medspace',
  'thickspace',
  'cr',
  'newline'
]);

const TEX_UNWRAP_MACROS = new Set([
  'text',
  'textrm',
  'textbf',
  'textit',
  'texttt',
  'mathrm',
  'mathbf',
  'mathit',
  'mathsf',
  'mathcal',
  'mathfrak',
  'mathscr',
  'boldsymbol',
  'bm',
  'operatorname',
  'operatorname*',
  'tilde',
  'widetilde',
  'hat',
  'widehat',
  'bar',
  'overline',
  'underline',
  'underbrace',
  'overbrace',
  'vec',
  'dot',
  'ddot',
  'check',
  'breve',
  'acute',
  'grave',
  'boxed',
  'substack',
  'mathrel',
  'mathop',
  'mathbin',
  'mathord',
  'mathopen',
  'mathclose'
]);

const TEX_DROP_ARG_MACROS = new Set([
  'begin',
  'end',
  'label',
  'tag',
  'hspace',
  'vspace',
  'phantom',
  'hphantom',
  'vphantom',
  'color'
]);

const GREEK_QUERY_ALIASES: Readonly<Record<string, string>> = {
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  epsilon: 'ε',
  zeta: 'ζ',
  eta: 'η',
  theta: 'θ',
  iota: 'ι',
  kappa: 'κ',
  lambda: 'λ',
  mu: 'μ',
  nu: 'ν',
  xi: 'ξ',
  pi: 'π',
  rho: 'ρ',
  sigma: 'σ',
  tau: 'τ',
  upsilon: 'υ',
  phi: 'φ',
  chi: 'χ',
  psi: 'ψ',
  omega: 'ω'
};

const COMPACT_OPERATOR_CHARS = new Set([
  '=',
  '<',
  '>',
  '≤',
  '≥',
  '≠',
  '/',
  '+',
  '×',
  '·',
  '±',
  '(',
  ')',
  '[',
  ']',
  '|',
  '‖'
]);

const OPERATOR_SPACE_RE = /\s*([=<>≤≥≠/+×·±()[\]|‖])\s*/g;
const QUERY_BINARY_OP_SPACE_RE = /\s*([=<>≤≥≠/])\s*/g;
const QUERY_DELIMITER_AFTER_CLOSE_RE = /[\s,.;:、。！？!?)\]}⟩⌋⌉=<>≤≥≠/+\-×·±_^'′]/;
const SIMPLE_SCRIPT_RE = /^[A-Za-z0-9α-ωΑ-Ω∞′'*]{1,3}$/;
const LBRACE_PLACEHOLDER = '\uE001';
const RBRACE_PLACEHOLDER = '\uE002';
const LVERT_PLACEHOLDER = '\uE003';
const RVERT_PLACEHOLDER = '\uE004';
const LDOUBLE_VERT_PLACEHOLDER = '\uE005';
const RDOUBLE_VERT_PLACEHOLDER = '\uE006';
const LBRACE_PLACEHOLDER_RE = /\uE001/g;
const RBRACE_PLACEHOLDER_RE = /\uE002/g;
const LVERT_PLACEHOLDER_RE = /\uE003/g;
const RVERT_PLACEHOLDER_RE = /\uE004/g;
const LDOUBLE_VERT_PLACEHOLDER_RE = /\uE005/g;
const RDOUBLE_VERT_PLACEHOLDER_RE = /\uE006/g;
const TEX_DELIMITER_PLACEHOLDERS: Readonly<Record<string, string>> = {
  lvert: LVERT_PLACEHOLDER,
  rvert: RVERT_PLACEHOLDER,
  lVert: LDOUBLE_VERT_PLACEHOLDER,
  rVert: RDOUBLE_VERT_PLACEHOLDER
};

function readBracedGroup(
  src: string,
  startIdx: number
): { content: string; endIdx: number } | null {
  let i = startIdx;
  while (i < src.length && (src[i] === ' ' || src[i] === '\t')) {
    i += 1;
  }
  if (i >= src.length) return null;

  if (src[i] !== '{') {
    if (src[i] === '\\') {
      let j = i + 1;
      while (j < src.length && /[a-zA-Z]/.test(src[j])) {
        j += 1;
      }
      if (j === i + 1 && j < src.length) j += 1;
      return { content: src.slice(i, j), endIdx: j };
    }
    return { content: src[i], endIdx: i + 1 };
  }

  let depth = 1;
  let j = i + 1;
  while (j < src.length && depth > 0) {
    if (src[j] === '\\' && j + 1 < src.length) {
      j += 2;
      continue;
    }
    if (src[j] === '{') depth += 1;
    else if (src[j] === '}') depth -= 1;
    j += 1;
  }
  if (depth !== 0) return null;
  return { content: src.slice(i + 1, j - 1), endIdx: j };
}

function readOptionalBracketGroup(
  src: string,
  startIdx: number
): { content: string; endIdx: number } | null {
  let i = startIdx;
  while (i < src.length && (src[i] === ' ' || src[i] === '\t')) {
    i += 1;
  }
  if (i >= src.length || src[i] !== '[') return null;
  let depth = 1;
  let j = i + 1;
  while (j < src.length && depth > 0) {
    if (src[j] === '[') depth += 1;
    else if (src[j] === ']') depth -= 1;
    j += 1;
  }
  if (depth !== 0) return null;
  return { content: src.slice(i + 1, j - 1), endIdx: j };
}

function wrapMathPartIfCompound(part: string): string {
  const trimmed = part.trim();
  if (trimmed.length <= 1) return trimmed;
  let parenDepth = 0;
  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    if (ch === '(' || ch === '[') {
      parenDepth += 1;
    } else if (ch === ')' || ch === ']') {
      parenDepth = Math.max(0, parenDepth - 1);
    } else if (parenDepth === 0) {
      if (ch === '+' || ch === '/' || ch === ' ') {
        return `(${trimmed})`;
      }
      if (ch === '-' && i > 0) {
        return `(${trimmed})`;
      }
    }
  }
  return trimmed;
}

function tryConsumeNegatedSymbol(
  src: string,
  startIdx: number
): { symbol: string; endIdx: number } | null {
  const token = readBracedGroup(src, startIdx);
  if (!token) return null;

  const inner = token.content.trim();
  const key = /^\\[a-zA-Z]+$/.test(inner) ? inner.slice(1) : inner;
  if (Object.prototype.hasOwnProperty.call(TEX_NOT_SYMBOLS, key)) {
    return { symbol: TEX_NOT_SYMBOLS[key], endIdx: token.endIdx };
  }
  return null;
}

function trimTexDelimiterInnerSpaces(src: string): string {
  return src
    .replace(/([\uE003\uE005])\s+/g, '$1')
    .replace(/\s+([\uE004\uE006])/g, '$1');
}

function expandStructuredTex(src: string, depth = 0): string {
  if (depth > 4 || !src.includes('\\')) return src;

  let out = '';
  let i = 0;
  while (i < src.length) {
    if (src[i] !== '\\') {
      out += src[i];
      i += 1;
      continue;
    }

    const nextCh = src[i + 1];
    if (!nextCh) {
      i += 1;
      continue;
    }
    if (nextCh === '{') {
      out += LBRACE_PLACEHOLDER;
      i += 2;
      continue;
    }
    if (nextCh === '}') {
      out += RBRACE_PLACEHOLDER;
      i += 2;
      continue;
    }
    if (nextCh === '|') {
      out += '‖';
      i += 2;
      continue;
    }
    if (nextCh === '\\') {
      out += ' ';
      i += 2;
      continue;
    }
    if (nextCh === ',' || nextCh === ';' || nextCh === ':' || nextCh === ' ') {
      out += ' ';
      i += 2;
      continue;
    }
    if (nextCh === '!') {
      i += 2;
      continue;
    }
    if (nextCh === '$' || nextCh === '%' || nextCh === '_' || nextCh === '&' || nextCh === '#') {
      out += nextCh;
      i += 2;
      continue;
    }

    if (!/[a-zA-Z]/.test(nextCh)) {
      out += nextCh;
      i += 2;
      continue;
    }

    let j = i + 1;
    while (j < src.length && /[a-zA-Z]/.test(src[j])) {
      j += 1;
    }
    let cmd = src.slice(i + 1, j);
    if (cmd === 'operatorname' && src[j] === '*') {
      cmd = 'operatorname*';
      j += 1;
    }

    if (cmd === 'not') {
      const negated = tryConsumeNegatedSymbol(src, j);
      if (negated) {
        out += negated.symbol;
        i = negated.endIdx;
        continue;
      }
    }

    if (cmd === 'xrightarrow' || cmd === 'xleftarrow') {
      const arrow = cmd === 'xrightarrow' ? '→' : '←';
      const opt = readOptionalBracketGroup(src, j);
      const argStart = opt ? opt.endIdx : j;
      const body = readBracedGroup(src, argStart);
      if (body) {
        const above = expandStructuredTex(body.content, depth + 1).trim();
        const below = opt ? expandStructuredTex(opt.content, depth + 1).trim() : '';
        const label = above && below ? `${above}; ${below}` : above || below;
        out += label ? ` ${arrow}[${label}] ` : ` ${arrow} `;
        i = body.endIdx;
        continue;
      }
    }

    if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac' || cmd === 'cfrac') {
      const num = readBracedGroup(src, j);
      if (num) {
        const den = readBracedGroup(src, num.endIdx);
        if (den) {
          const numPlain = expandStructuredTex(num.content, depth + 1).trim();
          const denPlain = expandStructuredTex(den.content, depth + 1).trim();
          out += `${wrapMathPartIfCompound(numPlain)}/${wrapMathPartIfCompound(denPlain)}`;
          i = den.endIdx;
          continue;
        }
      }
    }

    if (cmd === 'binom' || cmd === 'tbinom' || cmd === 'dbinom') {
      const top = readBracedGroup(src, j);
      if (top) {
        const bot = readBracedGroup(src, top.endIdx);
        if (bot) {
          const topPlain = expandStructuredTex(top.content, depth + 1).trim();
          const botPlain = expandStructuredTex(bot.content, depth + 1).trim();
          out += `C(${topPlain},${botPlain})`;
          i = bot.endIdx;
          continue;
        }
      }
    }

    if (cmd === 'sqrt') {
      const opt = readOptionalBracketGroup(src, j);
      const argStart = opt ? opt.endIdx : j;
      const body = readBracedGroup(src, argStart);
      if (body) {
        const inner = expandStructuredTex(body.content, depth + 1).trim();
        const rootPrefix = opt ? `${expandStructuredTex(opt.content, depth + 1).trim()}√` : '√';
        const formatted = SIMPLE_SCRIPT_RE.test(inner) ? inner : `(${inner})`;
        out += `${rootPrefix}${formatted}`;
        i = body.endIdx;
        continue;
      }
    }

    if (cmd === 'pmod') {
      const arg = readBracedGroup(src, j);
      if (arg) {
        const inner = expandStructuredTex(arg.content, depth + 1).trim();
        out += ` (mod ${inner})`;
        i = arg.endIdx;
        continue;
      }
    }

    if (cmd === 'mathbb') {
      const arg = readBracedGroup(src, j);
      if (arg) {
        const inner = expandStructuredTex(arg.content, depth + 1).trim();
        out += Object.prototype.hasOwnProperty.call(BLACKBOARD_BOLD_MAP, inner)
          ? BLACKBOARD_BOLD_MAP[inner]
          : inner;
        i = arg.endIdx;
        continue;
      }
    }

    if (TEX_UNWRAP_MACROS.has(cmd)) {
      const arg = readBracedGroup(src, j);
      if (arg) {
        out += expandStructuredTex(arg.content, depth + 1);
        i = arg.endIdx;
        continue;
      }
    }

    if (TEX_DROP_ARG_MACROS.has(cmd)) {
      const arg = readBracedGroup(src, j);
      if (arg) {
        out += ' ';
        i = arg.endIdx;
        continue;
      }
      out += ' ';
      i = j;
      continue;
    }

    if (TEX_IGNORED_COMMANDS.has(cmd)) {
      out += ' ';
      i = j;
      continue;
    }

    if (Object.prototype.hasOwnProperty.call(TEX_DELIMITER_PLACEHOLDERS, cmd)) {
      out += TEX_DELIMITER_PLACEHOLDERS[cmd];
      i = j;
      continue;
    }

    if (Object.prototype.hasOwnProperty.call(TEX_DISPLAY_SYMBOLS, cmd)) {
      out += TEX_DISPLAY_SYMBOLS[cmd];
      i = j;
      continue;
    }

    out += cmd;
    i = j;
  }

  return trimTexDelimiterInnerSpaces(out);
}

function simplifyScriptBraces(src: string): string {
  if (!src.includes('{')) return src;

  let out = '';
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if ((ch === '_' || ch === '^') && src[i + 1] === '{') {
      const grp = readBracedGroup(src, i + 1);
      if (grp) {
        const inner = simplifyScriptBraces(grp.content).trim();
        if (!inner) {
          i = grp.endIdx;
          continue;
        }
        out += SIMPLE_SCRIPT_RE.test(inner) ? `${ch}${inner}` : `${ch}(${inner})`;
        i = grp.endIdx;
        continue;
      }
    }
    if (ch === '{' || ch === '}') {
      i += 1;
      continue;
    }
    out += ch;
    i += 1;
  }
  return out;
}

/**
 * $...$ や TeX コマンドを含む文字列を、検索結果の抜粋向けに読みやすいプレーン表記へ変換する。
 */
export function formatMathPlainText(raw: string): string {
  if (!raw) return '';
  if (!raw.includes('$') && !raw.includes('\\') && !raw.includes('{') && !raw.includes('}')) {
    return raw.replace(/\s+/g, ' ').trim();
  }

  const expanded = expandStructuredTex(raw.replace(/\$/g, ''));
  const cleanedScripts = simplifyScriptBraces(expanded);

  return trimTexDelimiterInnerSpaces(
    cleanedScripts
      .replace(/&/g, ' ')
      .replace(LBRACE_PLACEHOLDER_RE, '{')
      .replace(RBRACE_PLACEHOLDER_RE, '}')
      .replace(/\s+/g, ' ')
  )
    .replace(LVERT_PLACEHOLDER_RE, '|')
    .replace(RVERT_PLACEHOLDER_RE, '|')
    .replace(LDOUBLE_VERT_PLACEHOLDER_RE, '‖')
    .replace(RDOUBLE_VERT_PLACEHOLDER_RE, '‖')
    .replace(/\s+([,.;:、。！？!?])/g, '$1')
    .replace(/([（(「『【])\s+/g, '$1')
    .replace(/\s+([）)」』】])/g, '$1')
    .trim();
}

export function normalizeSearchString(plain: string): string {
  if (!plain) return '';
  return plain
    .normalize('NFKC')
    .toLowerCase()
    .replace(/_/g, '')
    .replace(OPERATOR_SPACE_RE, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

interface NormalizedCharMap {
  norm: string;
  starts: number[];
  ends: number[];
}

function normalizePlainWithCharMap(plain: string): NormalizedCharMap {
  const rawChars: string[] = [];
  const rawStarts: number[] = [];
  const rawEnds: number[] = [];

  for (let i = 0; i < plain.length; ) {
    const cp = plain.codePointAt(i);
    if (cp === undefined) break;
    const step = cp > 0xffff ? 2 : 1;
    const slice = plain.slice(i, i + step);
    const folded = slice.normalize('NFKC').toLowerCase();
    for (let k = 0; k < folded.length; k += 1) {
      const ch = folded[k];
      if (ch === '_') continue;
      rawChars.push(/\s/.test(ch) ? ' ' : ch);
      rawStarts.push(i);
      rawEnds.push(i + step);
    }
    i += step;
  }

  // normalizeSearchString と同じ空白畳み込み規則を適用
  const outChars: string[] = [];
  const starts: number[] = [];
  const ends: number[] = [];

  const nextNonSpaceChar = (fromIdx: number): string | undefined => {
    for (let j = fromIdx; j < rawChars.length; j += 1) {
      if (rawChars[j] !== ' ') return rawChars[j];
    }
    return undefined;
  };

  for (let i = 0; i < rawChars.length; i += 1) {
    const ch = rawChars[i];
    if (ch === ' ') {
      if (outChars.length === 0) continue;
      const prev = outChars[outChars.length - 1];
      if (prev === ' ' || COMPACT_OPERATOR_CHARS.has(prev)) continue;
      const next = nextNonSpaceChar(i + 1);
      if (!next || COMPACT_OPERATOR_CHARS.has(next)) continue;
      outChars.push(' ');
      starts.push(rawStarts[i]);
      ends.push(rawEnds[i]);
      continue;
    }

    outChars.push(ch);
    starts.push(rawStarts[i]);
    ends.push(rawEnds[i]);
  }

  return {
    norm: outChars.join(''),
    starts,
    ends
  };
}

function isAsciiLetter(ch: string | undefined): boolean {
  if (!ch) return false;
  const code = ch.charCodeAt(0);
  return code >= 97 && code <= 122;
}

function buildGreekAliasVariant(normToken: string): string | null {
  let out = '';
  let changed = false;
  let i = 0;
  while (i < normToken.length) {
    if (!isAsciiLetter(normToken[i])) {
      out += normToken[i];
      i += 1;
      continue;
    }
    let j = i;
    while (j < normToken.length && isAsciiLetter(normToken[j])) {
      j += 1;
    }
    const word = normToken.slice(i, j);
    if (Object.prototype.hasOwnProperty.call(GREEK_QUERY_ALIASES, word)) {
      out += GREEK_QUERY_ALIASES[word];
      changed = true;
    } else {
      out += word;
    }
    i = j;
  }
  return changed && out !== normToken ? out : null;
}

function compactQueryDelimiterSpaces(query: string, delimiter: '|' | '‖'): string {
  if (!query.includes(delimiter)) return query;

  const positions: number[] = [];
  for (let i = 0; i < query.length; i += 1) {
    if (query[i] === delimiter) positions.push(i);
  }

  if (positions.length === 1) {
    const pos = positions[0];
    let left = pos - 1;
    while (left >= 0 && /\s/.test(query[left])) left -= 1;
    let right = pos + 1;
    while (right < query.length && /\s/.test(query[right])) right += 1;
    if (right < query.length && right > pos + 1) {
      return left >= 0
        ? `${query.slice(0, left + 1)}${delimiter}${query.slice(right)}`
        : `${delimiter}${query.slice(right)}`;
    }
    return query;
  }

  const roles: Array<'open' | 'close'> = new Array(positions.length);
  let depth = 0;

  for (let idx = 0; idx < positions.length; idx += 1) {
    const pos = positions[idx];
    const remaining = positions.length - idx - 1;
    const prevCh = pos > 0 ? query[pos - 1] : undefined;
    const nextCh = pos + 1 < query.length ? query[pos + 1] : undefined;
    const prevIsSpaceOrBoundary = !prevCh || /\s/.test(prevCh);

    if (depth === 0) {
      roles[idx] = 'open';
      depth = 1;
    } else if (
      prevIsSpaceOrBoundary &&
      nextCh !== undefined &&
      !QUERY_DELIMITER_AFTER_CLOSE_RE.test(nextCh) &&
      remaining > depth
    ) {
      roles[idx] = 'open';
      depth += 1;
    } else {
      roles[idx] = 'close';
      depth -= 1;
    }
  }

  let out = '';
  let cursor = 0;
  for (let idx = 0; idx < positions.length; idx += 1) {
    const pos = positions[idx];
    if (roles[idx] === 'close') {
      let beforeEnd = pos;
      while (beforeEnd > cursor && /\s/.test(query[beforeEnd - 1])) {
        beforeEnd -= 1;
      }
      out += query.slice(cursor, beforeEnd);
      out += delimiter;
      cursor = pos + 1;
    } else {
      out += query.slice(cursor, pos);
      out += delimiter;
      let afterStart = pos + 1;
      while (afterStart < query.length && /\s/.test(query[afterStart])) {
        afterStart += 1;
      }
      cursor = afterStart;
    }
  }
  out += query.slice(cursor);
  return out;
}

export function parseSearchQuery(rawQuery: string): SearchTerm[] {
  const trimmed = rawQuery.trim();
  if (!trimmed) return [];

  const formatted = formatMathPlainText(trimmed).normalize('NFKC');
  const plainQuery = compactQueryDelimiterSpaces(
    compactQueryDelimiterSpaces(formatted, '‖'),
    '|'
  ).replace(QUERY_BINARY_OP_SPACE_RE, '$1');

  const rawTokens = plainQuery.split(/\s+/).filter(Boolean);
  const terms: SearchTerm[] = [];
  const seen = new Set<string>();

  for (const rawTok of rawTokens) {
    const norm = normalizeSearchString(rawTok);
    if (!norm || seen.has(norm)) continue;
    seen.add(norm);

    const variants = [norm];
    const greekAlias = buildGreekAliasVariant(norm);
    if (greekAlias && greekAlias !== norm) {
      variants.push(greekAlias);
    }
    terms.push({ raw: rawTok, variants });
  }

  return terms;
}

function formatChapterDisplay(page: BookPageNavItem | undefined, pageId: string): string {
  if (!page) return pageId;
  const shortTitle = page.tocTitle.trim();
  if (!shortTitle || shortTitle === page.label) {
    return page.label;
  }
  if (shortTitle.startsWith(page.label)) {
    return shortTitle;
  }
  return `${page.label} ${shortTitle}`;
}

function classifyRowTier(anchorId: string): number {
  if (!anchorId) return 0; // 章・ページ題名
  if (/^(?:thm|def|lem|prop|cor)-/.test(anchorId)) return 1; // 定理・定義・補題・命題・系
  if (/^(?:sec|col)-/.test(anchorId)) return 2; // 節・余白コラム見出し
  return 3; // 本文・演習・注釈・図・文献（読書順）
}

function buildPageMetaNorm(page: BookPageNavItem | undefined): string {
  if (!page) return '';
  const extra =
    page.kind === 'appendix'
      ? '補遺 補遺a 巻末補遺a'
      : page.kind === 'epilogue'
        ? '終章'
        : page.kind === 'preface'
          ? '序章'
          : '';
  return normalizeSearchString(`${page.label} ${extra}`);
}

export function prepareBookSearchIndex(rows: readonly BookSearchRow[]): PreparedBookSearchIndex {
  const indexed: IndexedBookRow[] = [];

  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    if (!Array.isArray(row) || row.length < 4) continue;
    const [pageId, anchorId, location, text] = row;
    if (typeof pageId !== 'string' || typeof text !== 'string') continue;

    const cleanAnchor = typeof anchorId === 'string' ? anchorId : '';
    const cleanLocation = typeof location === 'string' ? location : '';
    const page = BOOK_PAGE_MAP[pageId];
    const plain = formatMathPlainText(text);
    const textNorm = normalizeSearchString(plain);
    if (!textNorm) continue;

    indexed.push({
      rowIndex: i,
      pageOrder: PAGE_ORDER_MAP.get(pageId) ?? Number.MAX_SAFE_INTEGER,
      pageId,
      anchorId: cleanAnchor,
      pageDisplay: formatChapterDisplay(page, pageId),
      location: cleanLocation,
      rawText: text,
      isPageTitle: cleanAnchor === '',
      tier: classifyRowTier(cleanAnchor),
      textNorm,
      locationNorm: normalizeSearchString(cleanLocation),
      pageNorm: buildPageMetaNorm(page)
    });
  }

  return { rows: indexed };
}

function matchesTermInField(field: string, term: SearchTerm): boolean {
  if (!field) return false;
  for (let i = 0; i < term.variants.length; i += 1) {
    if (field.indexOf(term.variants[i]) !== -1) {
      return true;
    }
  }
  return false;
}

export function searchBookIndex(
  index: PreparedBookSearchIndex,
  rawQuery: string
): BookSearchResult {
  const terms = parseSearchQuery(rawQuery);
  if (terms.length === 0) {
    return { total: 0, matches: [], terms };
  }

  const singleTerm = terms.length === 1;
  // バケット分類: [tier 0..3] x [text内全一致 / location・章ラベル補助一致]
  // 元の rows は読書順で並んでいるため、各バケット内の順序を維持しつつソートコストを抑える
  const buckets: BookSearchMatch[][] = Array.from({ length: 8 }, () => []);
  let needsOrderSort = false;
  let prevPageOrder = -1;

  for (let i = 0; i < index.rows.length; i += 1) {
    const row = index.rows[i];

    let allInText = true;
    let anyInText = false;
    let matchedAll = true;

    for (let t = 0; t < terms.length; t += 1) {
      const term = terms[t];
      const inText = matchesTermInField(row.textNorm, term);
      if (inText) {
        anyInText = true;
        continue;
      }
      allInText = false;

      const inLocation = matchesTermInField(row.locationNorm, term);
      if (inLocation) {
        continue;
      }

      if (!singleTerm && matchesTermInField(row.pageNorm, term)) {
        continue;
      }

      matchedAll = false;
      break;
    }

    if (!matchedAll) continue;
    // 複数語で章ラベルだけに全語が一致して本文・位置に一切出てこない行は除外
    if (!singleTerm && !anyInText && row.tier >= 3) {
      const anyInLoc = terms.some((term) => matchesTermInField(row.locationNorm, term));
      if (!anyInLoc) continue;
    }

    if (row.pageOrder < prevPageOrder) {
      needsOrderSort = true;
    }
    prevPageOrder = row.pageOrder;

    const bucketIndex = row.tier * 2 + (allInText ? 0 : 1);
    buckets[bucketIndex].push({
      rowIndex: row.rowIndex,
      pageId: row.pageId,
      anchorId: row.anchorId,
      pageDisplay: row.pageDisplay,
      location: row.location,
      rawText: row.rawText,
      isPageTitle: row.isPageTitle,
      tier: row.tier
    });
  }

  const matches: BookSearchMatch[] = [];
  for (let b = 0; b < buckets.length; b += 1) {
    const bucket = buckets[b];
    if (needsOrderSort && bucket.length > 1) {
      bucket.sort((a, bItem) => {
        const pDiff =
          (PAGE_ORDER_MAP.get(a.pageId) ?? Number.MAX_SAFE_INTEGER) -
          (PAGE_ORDER_MAP.get(bItem.pageId) ?? Number.MAX_SAFE_INTEGER);
        if (pDiff !== 0) return pDiff;
        return a.rowIndex - bItem.rowIndex;
      });
    }
    for (let k = 0; k < bucket.length; k += 1) {
      matches.push(bucket[k]);
    }
  }

  return {
    total: matches.length,
    matches,
    terms
  };
}

interface TextRange {
  start: number;
  end: number;
  termIndex: number;
}

function findPlainMatchRanges(plain: string, terms: readonly SearchTerm[]): TextRange[] {
  if (!plain || terms.length === 0) return [];
  const mapped = normalizePlainWithCharMap(plain);
  if (!mapped.norm) return [];

  const ranges: TextRange[] = [];
  const maxMatchesPerTerm = 12;

  for (let t = 0; t < terms.length; t += 1) {
    const term = terms[t];
    let foundForTerm = 0;
    for (let v = 0; v < term.variants.length; v += 1) {
      const needle = term.variants[v];
      if (!needle) continue;
      let from = 0;
      while (from <= mapped.norm.length - needle.length && foundForTerm < maxMatchesPerTerm) {
        const idx = mapped.norm.indexOf(needle, from);
        if (idx === -1) break;
        const origStart = mapped.starts[idx];
        const origEnd = mapped.ends[idx + needle.length - 1];
        if (origStart !== undefined && origEnd !== undefined && origEnd > origStart) {
          ranges.push({ start: origStart, end: origEnd, termIndex: t });
          foundForTerm += 1;
        }
        from = idx + Math.max(1, needle.length);
      }
    }
  }

  return ranges;
}

function mergeHighlightRanges(ranges: readonly TextRange[]): Array<{ start: number; end: number }> {
  if (ranges.length === 0) return [];
  const sorted = [...ranges].sort((a, b) => a.start - b.start || a.end - b.end);
  const merged: Array<{ start: number; end: number }> = [
    { start: sorted[0].start, end: sorted[0].end }
  ];
  for (let i = 1; i < sorted.length; i += 1) {
    const last = merged[merged.length - 1];
    if (sorted[i].start <= last.end) {
      last.end = Math.max(last.end, sorted[i].end);
    } else {
      merged.push({ start: sorted[i].start, end: sorted[i].end });
    }
  }
  return merged;
}

function clampBoundarySafe(text: string, idx: number, direction: 'left' | 'right'): number {
  let pos = Math.max(0, Math.min(text.length, idx));
  if (pos > 0 && pos < text.length) {
    const code = text.charCodeAt(pos);
    // サロゲートペアの途中を避ける
    if (code >= 0xdc00 && code <= 0xdfff) {
      pos = direction === 'left' ? pos - 1 : pos + 1;
    }
  }
  return pos;
}

function sliceSegments(
  plain: string,
  winStart: number,
  winEnd: number,
  mergedHighlights: readonly { start: number; end: number }[]
): SnippetSegment[] {
  const segments: SnippetSegment[] = [];
  let cursor = winStart;

  for (let i = 0; i < mergedHighlights.length; i += 1) {
    const h = mergedHighlights[i];
    if (h.end <= winStart) continue;
    if (h.start >= winEnd) break;

    const segStart = Math.max(winStart, h.start);
    const segEnd = Math.min(winEnd, h.end);
    if (segStart > cursor) {
      segments.push({ text: plain.slice(cursor, segStart), highlighted: false });
    }
    if (segEnd > segStart) {
      segments.push({ text: plain.slice(segStart, segEnd), highlighted: true });
    }
    cursor = Math.max(cursor, segEnd);
  }

  if (cursor < winEnd) {
    segments.push({ text: plain.slice(cursor, winEnd), highlighted: false });
  }

  return segments;
}

export function highlightPlainText(
  plainText: string,
  terms: readonly SearchTerm[]
): SnippetSegment[] {
  if (!plainText) return [];
  const merged = mergeHighlightRanges(findPlainMatchRanges(plainText, terms));
  if (merged.length === 0) {
    return [{ text: plainText, highlighted: false }];
  }
  return sliceSegments(plainText, 0, plainText.length, merged);
}

/**
 * 読みやすいプレーン表記へ整形したうえで、一致語の前後の文脈（離れていれば2窓）を切り出し強調区間を返す。
 */
export function buildHighlightedSnippet(
  rawText: string,
  terms: readonly SearchTerm[],
  maxLength = 152
): SnippetSegment[] {
  const plain = formatMathPlainText(rawText);
  if (!plain) return [];

  const rawRanges = findPlainMatchRanges(plain, terms);
  const merged = mergeHighlightRanges(rawRanges);

  if (plain.length <= maxLength) {
    return merged.length > 0
      ? sliceSegments(plain, 0, plain.length, merged)
      : [{ text: plain, highlighted: false }];
  }

  if (merged.length === 0) {
    const end = clampBoundarySafe(plain, maxLength - 1, 'left');
    return [{ text: `${plain.slice(0, end).trimEnd()}…`, highlighted: false }];
  }

  // 複数語が離れて一致している場合、最初の2つの異なる語をそれぞれ文脈付きで見せる
  const firstByTerm = new Map<number, TextRange>();
  for (let i = 0; i < rawRanges.length; i += 1) {
    const r = rawRanges[i];
    const existing = firstByTerm.get(r.termIndex);
    if (!existing || r.start < existing.start) {
      firstByTerm.set(r.termIndex, r);
    }
  }
  const termAnchors = Array.from(firstByTerm.values()).sort((a, b) => a.start - b.start);
  const firstAnchor = termAnchors[0];
  const distantAnchor = termAnchors.find((a) => a.start - firstAnchor.start > maxLength - 28);

  if (distantAnchor) {
    const halfBudget = Math.max(48, Math.floor((maxLength - 5) / 2));
    const lead = Math.floor(halfBudget * 0.3);

    const w1Start = clampBoundarySafe(plain, firstAnchor.start - lead, 'left');
    const w1End = clampBoundarySafe(
      plain,
      Math.min(plain.length, Math.max(w1Start + halfBudget, firstAnchor.end + 12)),
      'right'
    );

    const w2Start = clampBoundarySafe(
      plain,
      Math.max(w1End + 4, distantAnchor.start - lead),
      'left'
    );
    const w2End = clampBoundarySafe(
      plain,
      Math.min(plain.length, Math.max(w2Start + halfBudget, distantAnchor.end + 12)),
      'right'
    );

    const out: SnippetSegment[] = [];
    if (w1Start > 0) out.push({ text: '…', highlighted: false });
    out.push(...sliceSegments(plain, w1Start, w1End, merged));
    out.push({ text: ' … ', highlighted: false });
    out.push(...sliceSegments(plain, w2Start, w2End, merged));
    if (w2End < plain.length) out.push({ text: '…', highlighted: false });
    return out;
  }

  const lead = Math.min(42, Math.floor(maxLength * 0.28));
  let winStart = clampBoundarySafe(plain, firstAnchor.start - lead, 'left');
  let winEnd = clampBoundarySafe(plain, winStart + maxLength, 'right');

  if (winEnd === plain.length && plain.length > maxLength) {
    winStart = clampBoundarySafe(plain, plain.length - maxLength, 'left');
  }
  if (firstAnchor.end > winEnd) {
    winEnd = clampBoundarySafe(plain, firstAnchor.end + 16, 'right');
  }

  const out: SnippetSegment[] = [];
  if (winStart > 0) out.push({ text: '…', highlighted: false });
  out.push(...sliceSegments(plain, winStart, winEnd, merged));
  if (winEnd < plain.length) out.push({ text: '…', highlighted: false });
  return out;
}

export function getBookSearchIndexUrl(): string | null {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return null;
  }
  const meta = document.querySelector<HTMLMetaElement>('meta[name="book-search-index"]');
  const content = meta?.getAttribute('content')?.trim() ?? '';
  if (!content) return null;

  if (content.startsWith('/') && !content.startsWith('//')) {
    return content;
  }

  try {
    const resolved = new URL(content, window.location.href);
    if (resolved.origin !== window.location.origin) {
      return null;
    }
    if (resolved.protocol !== 'http:' && resolved.protocol !== 'https:') {
      return null;
    }
    return `${resolved.pathname}${resolved.search}`;
  } catch {
    return null;
  }
}

let cachedIndex: PreparedBookSearchIndex | null = null;
let inFlightIndexLoad: Promise<PreparedBookSearchIndex> | null = null;

export function getCachedBookSearchIndex(): PreparedBookSearchIndex | null {
  return cachedIndex;
}

export function loadBookSearchIndex(): Promise<PreparedBookSearchIndex> {
  if (cachedIndex) {
    return Promise.resolve(cachedIndex);
  }
  if (inFlightIndexLoad) {
    return inFlightIndexLoad;
  }

  const indexUrl = getBookSearchIndexUrl();
  if (!indexUrl) {
    return Promise.reject(new Error('検索インデックスの参照先が見つかりません。'));
  }

  const promise = fetch(indexUrl, { credentials: 'same-origin' })
    .then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      return res.json() as Promise<unknown>;
    })
    .then((raw) => {
      if (!Array.isArray(raw)) {
        throw new Error('検索データの形式が不正です。');
      }
      const prepared = prepareBookSearchIndex(raw as BookSearchRow[]);
      cachedIndex = prepared;
      return prepared;
    })
    .finally(() => {
      inFlightIndexLoad = null;
    });

  inFlightIndexLoad = promise;
  return promise;
}
