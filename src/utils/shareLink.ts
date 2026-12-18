import { siteConfig } from '../config/siteConfig';
import {
  BOOK_PAGES,
  DEFAULT_HOME_PAGE_ID,
  isTheoremGuidePageId,
  PREFERRED_HOME_PAGE_ID
} from '../data/bookCatalog';
import { stripInlineMathForPlainTitle } from '../data/extractSections';
import type { BookPageNavItem, SectionNavItem } from '../types/content';
import { isPublicStatus } from './pageStatus';

export type ShareScope = 'section' | 'page' | 'top';

export interface ShareOption {
  scope: ShareScope;
  selectorLabel: string;
  contextLabel: string;
  targetLabel: string;
  copyButtonLabel: string;
  url: string;
  text: string;
  nativeTitle: string;
}

export interface InitialShareTarget {
  pageId: string;
  sectionId?: string;
  citeId?: string;
  itemId?: string;
}

export interface BookLocationTarget {
  pageId: string;
  anchorId?: string;
}

export interface BookPageMeta {
  title: string;
  description: string;
  canonical: string;
}

const MAX_SHARE_TEXT_LENGTH = 110;
const MAX_ANCHOR_ID_LENGTH = 128;
const MAX_META_DESCRIPTION_LENGTH = 160;
const SAFE_ANCHOR_ID_RE = /^[A-Za-z0-9][A-Za-z0-9_.:-]*$/;
const UNSAFE_ANCHOR_SCHEME_RE = /^(?:javascript|vbscript|data):/i;

type ImportMetaWithOptionalEnv = {
  readonly env?: {
    readonly BASE_URL?: string;
  };
};

let cachedPublicBookPageMap: Map<string, BookPageNavItem> | null = null;

function getPublicBookPageMap(): Map<string, BookPageNavItem> {
  if (!cachedPublicBookPageMap) {
    cachedPublicBookPageMap = new Map<string, BookPageNavItem>(
      BOOK_PAGES.filter((page) => isPublicStatus(page.status)).map((page) => [page.id, page])
    );
  }
  return cachedPublicBookPageMap;
}

function normalizeBasePath(rawBase: string | undefined): string {
  const trimmed = rawBase?.trim() ?? '';
  if (!trimmed || trimmed === './' || trimmed === '.') {
    return '/';
  }
  let pathname = trimmed;
  if (/^https?:\/\//i.test(pathname)) {
    try {
      pathname = new URL(pathname).pathname;
    } catch {
      return '/';
    }
  }
  const stripped = pathname.replace(/^\/+/, '').replace(/\/+$/, '');
  return stripped ? `/${stripped}/` : '/';
}

function getCurrentBasePath(): string {
  return normalizeBasePath((import.meta as ImportMetaWithOptionalEnv).env?.BASE_URL);
}

function getPublicBasePath(): string {
  try {
    return normalizeBasePath(new URL(siteConfig.publicUrl).pathname);
  } catch {
    return '/';
  }
}

function safeDecodeURIComponent(raw: string): string | undefined {
  try {
    return decodeURIComponent(raw);
  } catch {
    return undefined;
  }
}

function isValidBookAnchorId(anchorId: string): boolean {
  if (!anchorId || anchorId.length > MAX_ANCHOR_ID_LENGTH) {
    return false;
  }
  if (UNSAFE_ANCHOR_SCHEME_RE.test(anchorId)) {
    return false;
  }
  return SAFE_ANCHOR_ID_RE.test(anchorId);
}

function parseHashAnchor(rawHash: string): string | undefined {
  if (!rawHash) {
    return undefined;
  }
  const stripped = rawHash.startsWith('#') ? rawHash.slice(1) : rawHash;
  if (!stripped || stripped.length > MAX_ANCHOR_ID_LENGTH * 3) {
    return undefined;
  }
  const decoded = safeDecodeURIComponent(stripped);
  if (!decoded || !isValidBookAnchorId(decoded)) {
    return undefined;
  }
  return decoded;
}

export function bookHref(pageId: string, anchorId?: string): string {
  const page = getPublicBookPageMap().get(pageId);
  if (!page) {
    return '#';
  }
  const basePath = getCurrentBasePath();
  const pagePath =
    page.id === DEFAULT_HOME_PAGE_ID ? basePath : `${basePath}${encodeURIComponent(page.id)}/`;
  if (anchorId && isValidBookAnchorId(anchorId)) {
    return `${pagePath}#${encodeURIComponent(anchorId)}`;
  }
  return pagePath;
}

const LEGACY_SECTION_SHARE_ALIASES = new Map<
  string,
  ReadonlyMap<string, { pageId: string; sectionId: string }>
>([
  [
    'finite-fields',
    new Map([
      ['sec-26-1', { pageId: 'polynomial-rings', sectionId: 'sec-32-1' }],
      ['sec-26-2', { pageId: 'polynomial-rings', sectionId: 'sec-32-2' }],
      ['sec-26-3', { pageId: 'polynomial-rings', sectionId: 'sec-32-3' }],
      ['sec-26-4', { pageId: 'polynomial-rings', sectionId: 'sec-32-4' }],
      ['sec-26-5', { pageId: 'finite-fields', sectionId: 'sec-33-1' }],
      ['sec-26-6', { pageId: 'finite-fields', sectionId: 'sec-33-2' }],
      ['sec-26-7', { pageId: 'finite-fields', sectionId: 'sec-33-3' }],
      ['sec-26-8', { pageId: 'finite-fields', sectionId: 'sec-33-4' }],
      ['col-26-01', { pageId: 'finite-fields', sectionId: 'col-33-01' }]
    ])
  ],
  [
    'frobenius-function-field',
    new Map([
      ['sec-27-1', { pageId: 'frobenius-orbits', sectionId: 'sec-34-1' }],
      ['sec-27-2', { pageId: 'frobenius-orbits', sectionId: 'sec-34-2' }],
      ['sec-27-3', { pageId: 'frobenius-function-field', sectionId: 'sec-35-1' }],
      ['sec-27-4', { pageId: 'frobenius-orbits', sectionId: 'sec-34-3' }],
      ['sec-27-5', { pageId: 'frobenius-function-field', sectionId: 'sec-35-3' }],
      ['sec-27-6', { pageId: 'frobenius-function-field', sectionId: 'sec-35-4' }],
      ['sec-27-7', { pageId: 'frobenius-function-field', sectionId: 'sec-35-5' }],
      ['col-27-01', { pageId: 'frobenius-function-field', sectionId: 'col-35-01' }]
    ])
  ],
  [
    'congruence-zeta',
    new Map([
      ['sec-28-1', { pageId: 'curve-models-zeta', sectionId: 'sec-36-1' }],
      ['sec-28-2', { pageId: 'closed-points-euler-product', sectionId: 'sec-37-1' }],
      ['sec-28-3', { pageId: 'congruence-zeta', sectionId: 'sec-38-1' }],
      ['sec-28-4', { pageId: 'congruence-zeta', sectionId: 'sec-38-3' }],
      ['sec-28-5', { pageId: 'congruence-zeta', sectionId: 'sec-38-4' }],
      ['col-28-01', { pageId: 'congruence-zeta', sectionId: 'col-38-01' }]
    ])
  ]
]);

function getCurrentNumericChapter(page: BookPageNavItem): number | undefined {
  if (page.kind === 'chapter') {
    const parsed = Number.parseInt(page.badge, 10);
    return Number.isFinite(parsed) && parsed >= 1 ? parsed : undefined;
  }
  if (page.kind === 'epilogue' && page.filePath) {
    const match = page.filePath.match(/(?:^|\/)ch(\d+)-/);
    if (match) {
      const parsed = Number.parseInt(match[1], 10);
      return Number.isFinite(parsed) && parsed >= 1 ? parsed : undefined;
    }
  }
  return undefined;
}

type LegacySectionTarget = number | readonly [pageId: string, target: number | string];
type LegacyColumnTarget = string | readonly [pageId: string, sectionId: string];

interface LegacyChapterShareEntry {
  readonly ch: number;
  readonly s: readonly LegacySectionTarget[];
  readonly col?: LegacyColumnTarget;
}

// v5.3 公開章（1..61）および v5.2（旧章番号 - 1、sec-0-* / col-00-01 を含む）の共有 URL 互換表
const LEGACY_V5_CHAPTER_SHARE_MAP: Readonly<Record<string, LegacyChapterShareEntry>> = {
  preface: { ch: 1, s: [1, 2, 3, 4] },
  'arithmetic-abel': { ch: 2, s: [1, 2, 3, 4] },
  'prime-map': { ch: 3, s: [1, 2, 3, 4, 5] },
  'zeta-euler': { ch: 4, s: [1, 2, 3, 4, 5] },
  'zeta-wall': { ch: 5, s: [1, 2, 3, 4, 5] },
  'complex-powers': { ch: 6, s: [1, 2, 3, 4, 5] },
  'cauchy-integral': { ch: 7, s: [1, 2, 3, 4, 5] },
  'identity-continuation': { ch: 8, s: [1, 2, 3, 4, 5] },
  residues: { ch: 9, s: [1, 2, 3, 4, 5] },
  'argument-products': { ch: 10, s: [1, 2, 3, 4] },
  'infinite-products': { ch: 11, s: [1, 2, 3, 4] },
  'gamma-function': { ch: 12, s: [1, 2, 3, 4] },
  continuation: { ch: 13, s: [1, 2, 3, 4] },
  'functional-equation': { ch: 14, s: [1, 2, 3, 4] },
  'stirling-jensen': { ch: 15, s: [1, 2, 3, 4] },
  'hadamard-product': { ch: 16, s: [1, 2, 3, 4] },
  zeros: { ch: 17, s: [1, 2, 3, 5, 6] },
  'improper-schwartz': { ch: 18, s: [['improper-integrals-fubini', 1], ['improper-integrals-fubini', 2], 1, 3], col: 'improper-integrals-fubini' },
  fourier: { ch: 19, s: [['improper-schwartz', 2], 1, 3, 4] },
  'poisson-theta': { ch: 20, s: [1, 2, 3, 4] },
  mellin: { ch: 21, s: [1, ['mollifiers-smoothed-primes', 1], ['mollifiers-smoothed-primes', 3], 3], col: 'mollifiers-smoothed-primes' },
  'distributions-weil': { ch: 22, s: [1, 2, ['weil-explicit-formula', 1], 4], col: 'weil-explicit-formula' },
  'perron-distributions': { ch: 23, s: [1, 2, 3, 4] },
  'explicit-formula': { ch: 24, s: [1, 2, 3, 4] },
  'riemann-1859': { ch: 25, s: [1, 2, 3, ['riemann-prime-formula', 3], 4], col: 'riemann-prime-formula' },
  pnt: { ch: 26, s: [1, 3, ['zero-free-classical-wall', 1], 4] },
  'polynomial-rings': { ch: 27, s: [1, 2, 3, 4, 6] },
  'finite-fields': { ch: 28, s: [1, 2, 3, 4] },
  'frobenius-orbits': { ch: 29, s: [1, 2, 3, 4] },
  'frobenius-function-field': { ch: 30, s: [1, 2, 3, 4, 5] },
  'curve-models-zeta': { ch: 31, s: [1, 3, ['closed-points-euler-product', 1], ['closed-points-euler-product', 2], 4], col: 'closed-points-euler-product' },
  'congruence-zeta': { ch: 32, s: [1, 2, 3, 4] },
  'hasse-derivatives': { ch: 33, s: [1, 2, 3, 5] },
  'quadratic-twists-auxiliary': { ch: 34, s: [1, 2, 3, 4, 6] },
  stepanov: { ch: 35, s: [1, 2, 3, 4, 5] },
  'landau-positivity': { ch: 36, s: [1, 2, 3, 4] },
  'smoothed-reduction': { ch: 37, s: [1, 2, 3, 4] },
  'dirichlet-characters': { ch: 38, s: [1, 2, 3, 4] },
  'dirichlet-l-continuation': { ch: 39, s: [1, 2, 3, 4, 5] },
  'primes-in-progressions': { ch: 40, s: [['l1-nonvanishing', 1], ['l1-nonvanishing', 2], 1, 2, 3], col: 'l1-nonvanishing' },
  'gauss-sums-functional-eq': { ch: 41, s: [1, 2, ['twisted-theta-functional-eq', 1], ['twisted-theta-functional-eq', 3], 4] },
  'dirichlet-grh': { ch: 42, s: [1, ['quadratic-twist-reduction', 1], ['quadratic-twist-reduction', 2], ['quadratic-twist-reduction', 3], 3], col: 'quadratic-twist-reduction' },
  'number-fields': { ch: 43, s: [1, 2, 3, ['prime-ideal-factorization', 1], ['prime-ideal-factorization', 2], 4], col: 'prime-ideal-factorization' },
  'cm-fields-inert-primes': { ch: 44, s: [['prime-splitting-quadratic', 1], ['prime-splitting-quadratic', 3], 1, 2, 3, 4] },
  'dedekind-hecke': { ch: 45, s: [1, 3, ['hecke-l-functions', 1], ['hecke-l-functions', 2], 4], col: 'hecke-l-functions' },
  'lattice-poisson-theta': { ch: 46, s: [1, 2, 4, 5, 6] },
  'modular-forms-theta': { ch: 47, s: [1, 2, 3, ['valence-formula-eisenstein', 2], 4] },
  'lattice-theta-poincare': { ch: 48, s: [['valence-formula-eisenstein', 3], 1, 2, 3, 5] },
  'hermitian-lattices': { ch: 49, s: [1, 2, 3, ['hermitian-class-finiteness', 1], 4], col: 'hermitian-class-finiteness' },
  'algebraic-automorphic-forms': { ch: 50, s: [1, 2, 4, ['mass-inner-product-theta', 1], ['mass-inner-product-theta', 2], 5], col: 'mass-inner-product-theta' },
  'cm-theta-behrend': { ch: 51, s: [1, 3, ['inert-prime-divisibility', 1], ['inert-prime-divisibility', 3], 5] },
  'behrend-iwasawa-tower': { ch: 52, s: [1, 2, 3, ['admissible-data-scales', 1], ['admissible-data-scales', 2], 4], col: 'admissible-data-scales' },
  'seesaw-theta-chains': { ch: 53, s: [['theta-kernels-seesaw', 1], ['theta-kernels-seesaw', 2], ['theta-kernels-seesaw', 3], 1, 2, 3, 4] },
  'theta-lifts': { ch: 54, s: [['second-moment-preimage', 1], ['second-moment-preimage', 2], ['second-moment-preimage', 3], ['second-moment-preimage', 4], 1, 2, 4], col: 'second-moment-preimage' },
  'gram-upper-bound': { ch: 55, s: [['covolume-simultaneous-index', 1], ['covolume-simultaneous-index', 2], ['covolume-simultaneous-index', 3], ['covolume-simultaneous-index', 4], 1, 3, 4], col: 'covolume-simultaneous-index' },
  'doubling-rallis': { ch: 56, s: [1, 2, 3, ['chain-determinant-hecke-ratios', 1], ['chain-determinant-hecke-ratios', 2], ['chain-determinant-hecke-ratios', 3], 5], col: 'chain-determinant-hecke-ratios' },
  'arithmetic-lower-bound': { ch: 57, s: [['height-product-formula', 1], ['height-product-formula', 2], ['height-product-formula', 3], 1, 2, 4, 5], col: 'height-product-formula' },
  'main-inequality': { ch: 58, s: [1, 3, 4, ['grh-rh-completion', 1], ['grh-rh-completion', 2], 5], col: 'grh-rh-completion' },
  'long-window-comparison': { ch: 59, s: [['original-main-inequality-cells', 1], ['original-main-inequality-cells', 2], ['original-main-inequality-cells', 3], 1, 2, 3, 4] },
  'lean-verification': { ch: 60, s: [1, 2, 3, ['final-theorems-statement-comparison', 1], 4] },
  'verification-stages': { ch: 61, s: [['final-theorems-statement-comparison', 3], 1, 2, 3, 4, 5] }
};

function resolveLegacyV5ShareTarget(
  page: BookPageNavItem,
  rawSection: string
): { pageId: string; sectionId: string } | undefined {
  if (!Object.prototype.hasOwnProperty.call(LEGACY_V5_CHAPTER_SHARE_MAP, page.id)) {
    return undefined;
  }
  const legacy = LEGACY_V5_CHAPTER_SHARE_MAP[page.id];
  const v53Ch = String(legacy.ch);
  const v52Ch = String(legacy.ch - 1);

  const secMatch = rawSection.match(/^sec-(\d+)-(\d+)$/);
  if (secMatch && (secMatch[1] === v53Ch || secMatch[1] === v52Ch)) {
    const oldSecNum = Number.parseInt(secMatch[2], 10);
    if (secMatch[2] !== String(oldSecNum) || oldSecNum < 1 || oldSecNum > legacy.s.length) {
      return undefined;
    }
    const target = legacy.s[oldSecNum - 1];
    const targetPageId = typeof target === 'number' ? page.id : target[0];
    const targetPage = getPublicBookPageMap().get(targetPageId);
    if (!targetPage) {
      return undefined;
    }
    const targetRef = typeof target === 'number' ? target : target[1];
    let targetSectionId: string | undefined;
    if (typeof targetRef === 'string') {
      targetSectionId = targetRef;
    } else {
      const targetCh = getCurrentNumericChapter(targetPage);
      if (targetCh !== undefined) {
        targetSectionId = `sec-${targetCh}-${targetRef}`;
      }
    }
    if (targetSectionId && targetPage.sections.some((s) => s.id === targetSectionId)) {
      return { pageId: targetPage.id, sectionId: targetSectionId };
    }
    return undefined;
  }

  const colMatch = rawSection.match(/^col-(\d{2,})-(\d+)$/);
  if (
    colMatch &&
    colMatch[2] === '01' &&
    (colMatch[1] === v53Ch.padStart(2, '0') || colMatch[1] === v52Ch.padStart(2, '0'))
  ) {
    const colTarget = legacy.col;
    const targetPageId =
      colTarget === undefined
        ? page.id
        : typeof colTarget === 'string'
          ? colTarget
          : colTarget[0];
    const targetPage = getPublicBookPageMap().get(targetPageId);
    if (!targetPage) {
      return undefined;
    }
    let targetSectionId: string | undefined;
    if (colTarget !== undefined && typeof colTarget !== 'string') {
      targetSectionId = colTarget[1];
    } else {
      const targetCh = getCurrentNumericChapter(targetPage);
      if (targetCh !== undefined) {
        targetSectionId = `col-${String(targetCh).padStart(2, '0')}-01`;
      }
    }
    if (targetSectionId && targetPage.sections.some((s) => s.id === targetSectionId)) {
      return { pageId: targetPage.id, sectionId: targetSectionId };
    }
  }

  return undefined;
}

const SHARE_EDITION_PARAM = 'edition';
const CURRENT_SHARE_EDITION = '6';
const SHARE_CITE_PARAM = 'cite';
const SHARE_ITEM_PARAM = 'item';
const MAX_CITE_ID_LENGTH = 96;
const MAX_ITEM_ID_LENGTH = 32;
const BIB_CITE_ID_RE = /^bib-[A-Za-z0-9_-]+$/;
const POSITIVE_CITE_SEQ_RE = /^[1-9][0-9]{0,5}$/;
const THEOREM_ITEM_ID_RE = /^(?:thm|lem|prop|cor)-([1-9]|[1-8][0-9]|90|A)-([1-9][0-9]{0,3})$/;
const ALLOWED_DEF_ITEM_CHAPTERS: Readonly<Record<string, string>> = {
  'def-17-3': '17',
  'def-50-1': '50'
};

function getPageItemChapterCode(page: BookPageNavItem): string | undefined {
  if (page.kind === 'appendix') {
    return 'A';
  }
  const numericChapter = getCurrentNumericChapter(page);
  return numericChapter !== undefined ? String(numericChapter) : undefined;
}

let cachedPublicChapterCodeToPageId: Map<string, string> | null = null;

function getPublicChapterCodeToPageId(): Map<string, string> {
  if (!cachedPublicChapterCodeToPageId) {
    const map = new Map<string, string>();
    for (const page of getPublicBookPageMap().values()) {
      const code = getPageItemChapterCode(page);
      if (code) {
        map.set(code, page.id);
      }
    }
    cachedPublicChapterCodeToPageId = map;
  }
  return cachedPublicChapterCodeToPageId;
}

function getItemChapterCode(itemId: string): string | undefined {
  if (!itemId || itemId.length > MAX_ITEM_ID_LENGTH) {
    return undefined;
  }
  if (Object.prototype.hasOwnProperty.call(ALLOWED_DEF_ITEM_CHAPTERS, itemId)) {
    return ALLOWED_DEF_ITEM_CHAPTERS[itemId];
  }
  const match = itemId.match(THEOREM_ITEM_ID_RE);
  return match ? match[1] : undefined;
}

export function isValidTheoremItemId(itemId: string): boolean {
  return getItemChapterCode(itemId) !== undefined;
}

export function isValidItemAnchorForPage(pageId: string, anchorId: string): boolean {
  const page = getPublicBookPageMap().get(pageId);
  if (!page) {
    return false;
  }
  const itemChapterCode = getItemChapterCode(anchorId);
  if (!itemChapterCode) {
    return false;
  }
  const ownerPageId = getPublicChapterCodeToPageId().get(itemChapterCode);
  if (!ownerPageId) {
    return false;
  }
  if (isTheoremGuidePageId(page.id)) {
    return true;
  }
  return ownerPageId === page.id;
}

export function buildItemRelativeHref(pageId: string, itemId?: string): string {
  const page = getPublicBookPageMap().get(pageId);
  if (!page) {
    return '#';
  }
  if (itemId && isValidItemAnchorForPage(page.id, itemId)) {
    return bookHref(page.id, itemId);
  }
  return bookHref(page.id);
}

export function isValidCiteAnchorForPage(pageId: string, anchorId: string): boolean {
  if (!anchorId || anchorId.length > MAX_CITE_ID_LENGTH) {
    return false;
  }
  if (!getPublicBookPageMap().has(pageId)) {
    return false;
  }
  if (pageId === 'bibliography') {
    return BIB_CITE_ID_RE.test(anchorId);
  }
  const prefix = `cit-${pageId}-`;
  if (!anchorId.startsWith(prefix)) {
    return false;
  }
  return POSITIVE_CITE_SEQ_RE.test(anchorId.slice(prefix.length));
}

export function buildCitationRelativeHref(pageId: string, anchorId?: string): string {
  const page = getPublicBookPageMap().get(pageId);
  if (!page) {
    return '#';
  }
  if (anchorId && isValidCiteAnchorForPage(page.id, anchorId)) {
    return bookHref(page.id, anchorId);
  }
  return bookHref(page.id);
}

export function isPlainNavigationClick(event: {
  defaultPrevented: boolean;
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
}): boolean {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

// v6試案（版パラメータなし）で共有された URL のうち、節追加により同一ページ内で節 ID が衝突する旧節の互換表
const LEGACY_V6_DRAFT_SECTION_SHIFTS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  'weil-explicit-formula': { 'sec-25-3': 'sec-25-4' },
  'riemann-prime-formula': { 'sec-29-2': 'sec-29-3', 'sec-29-3': 'sec-29-4' },
  'closed-points-euler-product': { 'sec-37-3': 'sec-37-4' },
  'l1-nonvanishing': { 'sec-46-4': 'sec-46-5' },
  'quadratic-twist-reduction': { 'sec-51-4': 'sec-51-5' },
  'prime-ideal-factorization': { 'sec-53-3': 'sec-53-4' },
  'prime-splitting-quadratic': { 'sec-54-4': 'sec-54-5' },
  'hermitian-class-finiteness': { 'sec-63-4': 'sec-63-5' },
  'admissible-data-scales': { 'sec-69-3': 'sec-69-4' },
  'doubling-rallis': { 'sec-76-4': 'sec-76-5' }
};

function resolveLegacyV6DraftSectionShift(
  page: BookPageNavItem,
  sectionId: string
): { pageId: string; sectionId: string } | undefined {
  if (!Object.prototype.hasOwnProperty.call(LEGACY_V6_DRAFT_SECTION_SHIFTS, page.id)) {
    return undefined;
  }
  const pageShifts = LEGACY_V6_DRAFT_SECTION_SHIFTS[page.id];
  if (!Object.prototype.hasOwnProperty.call(pageShifts, sectionId)) {
    return undefined;
  }
  const targetSectionId = pageShifts[sectionId];
  if (
    targetSectionId &&
    targetSectionId !== sectionId &&
    page.sections.some((s) => s.id === targetSectionId)
  ) {
    return { pageId: page.id, sectionId: targetSectionId };
  }
  return undefined;
}

function resolveConflictingLegacyV5ShareTarget(
  page: BookPageNavItem,
  sectionId: string
): { pageId: string; sectionId: string } | undefined {
  const legacyTarget = resolveLegacyV5ShareTarget(page, sectionId);
  if (
    legacyTarget &&
    (legacyTarget.pageId !== page.id || legacyTarget.sectionId !== sectionId)
  ) {
    return legacyTarget;
  }
  return undefined;
}

function resolveConflictingLegacyShareTarget(
  page: BookPageNavItem,
  sectionId: string,
  rawEdition = ''
): { pageId: string; sectionId: string } | undefined {
  if (rawEdition === CURRENT_SHARE_EDITION) {
    return undefined;
  }
  const legacyV5Target = resolveConflictingLegacyV5ShareTarget(page, sectionId);
  if (legacyV5Target) {
    return legacyV5Target;
  }
  if (!rawEdition) {
    return resolveLegacyV6DraftSectionShift(page, sectionId);
  }
  return undefined;
}

const TEX_SYMBOL_MAP = new Map<string, string>([
  ['zeta', 'ζ'],
  ['xi', 'ξ'],
  ['Xi', 'Ξ'],
  ['Gamma', 'Γ'],
  ['gamma', 'γ'],
  ['Pi', 'Π'],
  ['pi', 'π'],
  ['Psi', 'Ψ'],
  ['psi', 'ψ'],
  ['Phi', 'Φ'],
  ['phi', 'φ'],
  ['varphi', 'φ'],
  ['Theta', 'Θ'],
  ['theta', 'θ'],
  ['vartheta', 'ϑ'],
  ['Lambda', 'Λ'],
  ['lambda', 'λ'],
  ['Sigma', 'Σ'],
  ['sigma', 'σ'],
  ['Delta', 'Δ'],
  ['delta', 'δ'],
  ['Omega', 'Ω'],
  ['omega', 'ω'],
  ['alpha', 'α'],
  ['beta', 'β'],
  ['epsilon', 'ε'],
  ['varepsilon', 'ε'],
  ['chi', 'χ'],
  ['mu', 'μ'],
  ['nu', 'ν'],
  ['tau', 'τ'],
  ['kappa', 'κ'],
  ['rho', 'ρ'],
  ['ell', 'ℓ'],
  ['star', '⋆'],
  ['infty', '∞'],
  ['le', '≤'],
  ['leq', '≤'],
  ['ge', '≥'],
  ['geq', '≥'],
  ['ne', '≠'],
  ['neq', '≠'],
  ['sim', '∼'],
  ['approx', '≈'],
  ['equiv', '≡'],
  ['pm', '±'],
  ['mp', '∓'],
  ['times', '×'],
  ['cdot', '·'],
  ['to', '→'],
  ['mapsto', '↦'],
  ['implies', '⇒'],
  ['iff', '⇔'],
  ['mid', '∣'],
  ['nmid', '∤'],
  ['in', '∈'],
  ['notin', '∉'],
  ['subset', '⊂'],
  ['subseteq', '⊆'],
  ['emptyset', '∅'],
  ['varnothing', '∅']
]);

function sanitizeSharePlainText(raw: string): string {
  return stripInlineMathForPlainTitle(raw)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\$/g, '')
    .replace(/\\\\/g, ' ')
    .replace(/\\(?:left|right|[Bb]ig{1,2}[lr]?)\b/g, '')
    .replace(/\\(?:q?quad|enspace|thinspace|[,;:!])/g, ' ')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
    .replace(/\\sqrt(?:\[([^\]]+)\])?\{([^{}]+)\}/g, (_, deg: string | undefined, inner: string) =>
      deg ? `${deg}√${inner}` : `√${inner}`
    )
    .replace(
      /\\(?:operatorname|text|mathrm|mathbf|mathcal|mathbb|mathfrak|mathsf|mathit)\{([^{}]+)\}/g,
      '$1'
    )
    .replace(
      /\\(?:operatorname|text|mathrm|mathbf|mathcal|mathbb|mathfrak|mathsf|mathit)\{([^{}]+)\}/g,
      '$1'
    )
    .replace(
      /\\(sin|cos|tan|log|exp|det|dim|gcd|lcm|lim|sup|inf|max|min)\b(?=\s*\\|\s*[A-Za-z0-9])/g,
      '$1 '
    )
    .replace(/\\([a-zA-Z]+)/g, (_, cmd: string) => TEX_SYMBOL_MAP.get(cmd) ?? cmd)
    .replace(/\^\{([^{}]+)\}/g, (_, exp: string) => (exp.length === 1 ? `^${exp}` : `^(${exp})`))
    .replace(/_\{([^{}]+)\}/g, '_$1')
    .replace(/[{}]/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function clampPrefixWithSiteTitle(prefix: string, siteTitle: string): string {
  const separator = '｜';
  const combined = `${prefix}${separator}${siteTitle}`;
  if (combined.length <= MAX_SHARE_TEXT_LENGTH) {
    return combined;
  }
  const available = Math.max(12, MAX_SHARE_TEXT_LENGTH - separator.length - siteTitle.length - 1);
  return `${prefix.slice(0, available).trimEnd()}…${separator}${siteTitle}`;
}

function getNormalizedBasePublicUrl(): string {
  const base = new URL(siteConfig.publicUrl);
  base.search = '';
  base.hash = '';
  if (!base.pathname.endsWith('/')) {
    base.pathname = `${base.pathname}/`;
  }
  return base.toString();
}

function buildPageCanonicalUrl(pageId: string): string {
  const baseUrl = getNormalizedBasePublicUrl();
  const page = getPublicBookPageMap().get(pageId);
  if (!page || page.id === DEFAULT_HOME_PAGE_ID) {
    return baseUrl;
  }
  return `${baseUrl}${encodeURIComponent(page.id)}/`;
}

export function buildPublicShareUrl(pageId?: string, sectionId?: string): string {
  const baseUrl = getNormalizedBasePublicUrl();
  if (!pageId) {
    return baseUrl;
  }

  const page = getPublicBookPageMap().get(pageId);
  if (!page) {
    return baseUrl;
  }

  const pageUrl = buildPageCanonicalUrl(page.id);
  if (sectionId) {
    const validSection = page.sections.find((s) => s.id === sectionId);
    if (validSection && isValidBookAnchorId(validSection.id)) {
      return `${pageUrl}#${encodeURIComponent(validSection.id)}`;
    }
  }

  return pageUrl;
}

export function parseInitialShareTarget(search: string): InitialShareTarget {
  const params = new URLSearchParams(search);
  const rawPage = params.get('page')?.trim() ?? '';
  if (!rawPage) {
    return { pageId: DEFAULT_HOME_PAGE_ID };
  }

  const publicPages = getPublicBookPageMap();
  const page = publicPages.get(rawPage);
  if (!page) {
    return { pageId: DEFAULT_HOME_PAGE_ID };
  }

  const rawSection = params.get('section')?.trim() ?? '';
  if (rawSection) {
    const rawEdition = params.get(SHARE_EDITION_PARAM)?.trim() ?? '';
    if (page.sections.some((s) => s.id === rawSection)) {
      const conflictingLegacyTarget = resolveConflictingLegacyShareTarget(
        page,
        rawSection,
        rawEdition
      );
      if (conflictingLegacyTarget) {
        return conflictingLegacyTarget;
      }
      return { pageId: page.id, sectionId: rawSection };
    }

    const legacyV5Target = resolveLegacyV5ShareTarget(page, rawSection);
    if (legacyV5Target) {
      return legacyV5Target;
    }

    const legacyTarget = LEGACY_SECTION_SHARE_ALIASES.get(page.id)?.get(rawSection);
    if (legacyTarget) {
      const targetPage = publicPages.get(legacyTarget.pageId);
      if (targetPage && targetPage.sections.some((s) => s.id === legacyTarget.sectionId)) {
        return { pageId: targetPage.id, sectionId: legacyTarget.sectionId };
      }
    }
  }

  const rawCite = params.get(SHARE_CITE_PARAM) ?? '';
  if (rawCite && isValidCiteAnchorForPage(page.id, rawCite)) {
    return { pageId: page.id, citeId: rawCite };
  }

  const rawItem = params.get(SHARE_ITEM_PARAM)?.trim() ?? '';
  if (rawItem && isValidItemAnchorForPage(page.id, rawItem)) {
    return { pageId: page.id, itemId: rawItem };
  }

  return { pageId: page.id };
}

function getLegacyPageParam(search: string): string {
  if (!search) {
    return '';
  }
  try {
    return new URLSearchParams(search).get('page')?.trim() ?? '';
  } catch {
    return '';
  }
}

function stripKnownBasePath(pathname: string): string {
  const collapsed = (pathname || '/').replace(/\/{2,}/g, '/');
  const normalized = collapsed.startsWith('/') ? collapsed : `/${collapsed}`;
  const candidateBases = Array.from(
    new Set([getCurrentBasePath(), getPublicBasePath()].filter((b) => b !== '/'))
  ).sort((a, b) => b.length - a.length);

  for (const base of candidateBases) {
    const baseNoSlash = base.slice(0, -1);
    if (normalized === baseNoSlash || normalized === base) {
      return '';
    }
    if (normalized.startsWith(base)) {
      return normalized.slice(base.length);
    }
  }
  return normalized.replace(/^\/+/, '');
}

function resolvePathnamePageId(pathname: string): { pageId: string; matched: boolean } {
  const rel = stripKnownBasePath(pathname);
  if (!rel || rel === 'index.html') {
    return { pageId: DEFAULT_HOME_PAGE_ID, matched: true };
  }

  const candidate = rel.endsWith('/index.html')
    ? rel.slice(0, -'/index.html'.length)
    : rel.replace(/\/+$/, '');

  if (!candidate) {
    return { pageId: DEFAULT_HOME_PAGE_ID, matched: true };
  }
  if (candidate.includes('/')) {
    return { pageId: DEFAULT_HOME_PAGE_ID, matched: false };
  }

  const decoded = safeDecodeURIComponent(candidate);
  if (!decoded) {
    return { pageId: DEFAULT_HOME_PAGE_ID, matched: false };
  }

  const page = getPublicBookPageMap().get(decoded);
  if (!page) {
    return { pageId: DEFAULT_HOME_PAGE_ID, matched: false };
  }

  return { pageId: page.id, matched: true };
}

export function resolveBookLocation(
  loc: Pick<Location, 'pathname' | 'search' | 'hash'>
): BookLocationTarget {
  const rawLegacyPage = getLegacyPageParam(loc.search);
  if (rawLegacyPage) {
    const legacy = parseInitialShareTarget(loc.search);
    const legacyAnchor = legacy.sectionId ?? legacy.citeId ?? legacy.itemId;
    if (legacyAnchor) {
      return { pageId: legacy.pageId, anchorId: legacyAnchor };
    }
    if (getPublicBookPageMap().has(rawLegacyPage)) {
      const hashAnchor = parseHashAnchor(loc.hash);
      return hashAnchor
        ? { pageId: legacy.pageId, anchorId: hashAnchor }
        : { pageId: legacy.pageId };
    }
    return { pageId: legacy.pageId };
  }

  const resolved = resolvePathnamePageId(loc.pathname);
  if (!resolved.matched) {
    return { pageId: resolved.pageId };
  }

  const anchorId = parseHashAnchor(loc.hash);
  return anchorId ? { pageId: resolved.pageId, anchorId } : { pageId: resolved.pageId };
}

export function clearShareQueryParams(): void {
  if (typeof window === 'undefined' || !window.history?.replaceState) {
    return;
  }
  try {
    const url = new URL(window.location.href);
    if (
      !url.searchParams.has('page') &&
      !url.searchParams.has('section') &&
      !url.searchParams.has(SHARE_EDITION_PARAM) &&
      !url.searchParams.has(SHARE_CITE_PARAM) &&
      !url.searchParams.has(SHARE_ITEM_PARAM)
    ) {
      return;
    }
    url.searchParams.delete('page');
    url.searchParams.delete('section');
    url.searchParams.delete(SHARE_EDITION_PARAM);
    url.searchParams.delete(SHARE_CITE_PARAM);
    url.searchParams.delete(SHARE_ITEM_PARAM);
    const nextSearch = url.searchParams.toString();
    const nextUrl = `${url.pathname}${nextSearch ? `?${nextSearch}` : ''}${url.hash}`;
    window.history.replaceState(window.history.state, '', nextUrl);
  } catch {
    // ignore history errors
  }
}

export function formatPageShortLabel(page: BookPageNavItem): string {
  const shortTitle = sanitizeSharePlainText(page.tocTitle || page.title);
  if (!shortTitle || shortTitle === page.label) {
    return page.label;
  }
  if (shortTitle.startsWith(page.label)) {
    return shortTitle;
  }
  return `${page.label} ${shortTitle}`;
}

export function formatSectionShortLabel(page: BookPageNavItem, section: SectionNavItem): string {
  const shortTitle = sanitizeSharePlainText(section.tocTitle || section.title);
  if (section.id.startsWith('col-') || section.label === '余白') {
    if (!shortTitle || shortTitle.includes('余白コラム')) {
      return shortTitle || '章末余白コラム';
    }
    return `余白コラム ${shortTitle}`;
  }
  if (/^[0-9A-Z]+\.[0-9]+$/.test(section.label)) {
    return `§${section.label} ${shortTitle}`.trim();
  }
  if (page.kind === 'reference' && /^[A-Z]$/.test(section.label)) {
    return `${section.label}. ${shortTitle}`.trim();
  }
  return shortTitle || section.label;
}

function isColumnSection(section: SectionNavItem): boolean {
  return section.id.startsWith('col-') || section.label === '余白';
}

function isExerciseSection(section: SectionNavItem): boolean {
  return section.tocTitle.includes('演習問題') || section.title.includes('演習問題');
}

function formatPageFullLabel(page: BookPageNavItem): string {
  const fullTitle = sanitizeSharePlainText(page.title);
  if (!fullTitle || fullTitle === page.label) {
    return page.label;
  }
  if (fullTitle.startsWith(page.label)) {
    return fullTitle;
  }
  return `${page.label} ${fullTitle}`;
}

const SPECIAL_PAGE_DESCRIPTIONS: Readonly<Record<string, string>> = {
  prologue:
    'リーマン予想を自分の頭で理解するために作ったオンライン数学書。素数を数える問いが関数の零点とどう結びつくのかを、途中の計算や理由を省かず一行ずつ追う本書の動機と読み方を紹介する。',
  'theorem-map':
    'リーマン予想を頂点に、本書で扱う定義・補題・命題・定理どうしのつながりを「まとまり」図や要点図でたどる案内ページ。証明に使う関係や発想・比較・応用・照合の別を切り替えながら全体像を見渡せる。',
  'theorem-index':
    '本書に登場する定理・補題・命題・系を初等整数論・複素解析・保型形式・形式検証などの分野別に一覧し、番号や名称・別名から検索できる索引ページ。各項目から該当箇所や定理のつながりへ直接移動できる。',
  bibliography:
    '本書で参照する古典数論の原典、リーマンの1859年論文、標準的な教科書、ならびに2026年に公開された形式証明・検証関連の一次資料を整理した参考文献一覧。各文献から本文の引用箇所へ往復できる。'
};

function buildPageDescription(page: BookPageNavItem): string {
  if (Object.prototype.hasOwnProperty.call(SPECIAL_PAGE_DESCRIPTIONS, page.id)) {
    return SPECIAL_PAGE_DESCRIPTIONS[page.id];
  }

  const fullTitle = sanitizeSharePlainText(page.title);
  const leadCore =
    !fullTitle || fullTitle === page.label
      ? page.label
      : fullTitle.startsWith(page.label)
        ? fullTitle
        : `${page.label}：${fullTitle}`;
  const firstSentence = /[。？！?!]$/.test(leadCore) ? leadCore : `${leadCore}。`;

  const topicTitles: string[] = [];
  let hasExercise = false;
  let hasColumn = false;

  for (const section of page.sections) {
    if (isColumnSection(section)) {
      hasColumn = true;
      continue;
    }
    if (isExerciseSection(section)) {
      hasExercise = true;
      continue;
    }
    const plain = sanitizeSharePlainText(section.tocTitle || section.title);
    if (plain && !topicTitles.includes(plain)) {
      topicTitles.push(plain);
    }
  }

  const extras =
    hasExercise && hasColumn
      ? '演習問題と章末余白コラムを収録。'
      : hasExercise
        ? '演習問題を収録。'
        : hasColumn
          ? '章末余白コラムを収録。'
          : '';

  if (topicTitles.length === 0) {
    return extras
      ? `${firstSentence}${extras}`
      : `${firstSentence}${siteConfig.siteTitle}の一章。`;
  }

  const buildSecondSentence = (topics: string[], truncated: boolean): string => {
    const joined = topics.join('、');
    if (extras) {
      return `${joined}${truncated ? 'などを扱い' : 'を扱い'}、${extras}`;
    }
    return `${joined}${truncated ? 'などを扱う。' : 'を扱う。'}`;
  };

  let chosen = topicTitles;
  let truncated = false;
  while (
    chosen.length > 2 &&
    firstSentence.length + buildSecondSentence(chosen, truncated).length >
      MAX_META_DESCRIPTION_LENGTH
  ) {
    chosen = chosen.slice(0, -1);
    truncated = true;
  }

  return `${firstSentence}${buildSecondSentence(chosen, truncated)}`;
}

export function bookPageMeta(pageId: string): BookPageMeta {
  const publicPages = getPublicBookPageMap();
  const page = publicPages.get(pageId) ?? publicPages.get(DEFAULT_HOME_PAGE_ID);
  if (!page) {
    return {
      title: siteConfig.siteTitle,
      description: SPECIAL_PAGE_DESCRIPTIONS.prologue,
      canonical: getNormalizedBasePublicUrl()
    };
  }
  return {
    title: `${formatPageFullLabel(page)}｜${siteConfig.siteTitle}`,
    description: buildPageDescription(page),
    canonical: buildPageCanonicalUrl(page.id)
  };
}

function getSectionScopeLabels(
  page: BookPageNavItem,
  section: SectionNavItem
): { selectorLabel: string; copyButtonLabel: string } {
  if (isColumnSection(section)) {
    return {
      selectorLabel: 'このコラム',
      copyButtonLabel: 'このコラムのURLをコピー'
    };
  }
  if (page.kind === 'reference') {
    return {
      selectorLabel: 'この項目',
      copyButtonLabel: 'この項目のURLをコピー'
    };
  }
  if (isExerciseSection(section)) {
    return {
      selectorLabel: 'この演習',
      copyButtonLabel: 'この演習のURLをコピー'
    };
  }
  return {
    selectorLabel: 'この節',
    copyButtonLabel: 'この節のURLをコピー'
  };
}

function getPageScopeLabels(page: BookPageNavItem): {
  selectorLabel: string;
  contextLabel: string;
  copyButtonLabel: string;
} {
  switch (page.kind) {
    case 'chapter':
      return {
        selectorLabel: '章の先頭',
        contextLabel: '章の先頭',
        copyButtonLabel: '章の先頭URLをコピー'
      };
    case 'epilogue':
      return {
        selectorLabel: '終章の先頭',
        contextLabel: '終章の先頭',
        copyButtonLabel: '終章の先頭URLをコピー'
      };
    case 'appendix':
      return {
        selectorLabel: '補遺の先頭',
        contextLabel: '巻末補遺の先頭',
        copyButtonLabel: '補遺の先頭URLをコピー'
      };
    case 'reference':
      return {
        selectorLabel: '参考文献の先頭',
        contextLabel: 'ページの先頭',
        copyButtonLabel: '参考文献のURLをコピー'
      };
    case 'guide':
      return {
        selectorLabel: 'このページ',
        contextLabel: 'このページ',
        copyButtonLabel: 'このページのURLをコピー'
      };
    default:
      return {
        selectorLabel: 'ページの先頭',
        contextLabel: 'ページの先頭',
        copyButtonLabel: 'このページのURLをコピー'
      };
  }
}

function buildTopShareOption(isUnpublishedCurrent: boolean): ShareOption {
  const publicPages = getPublicBookPageMap();
  const topPage =
    publicPages.get(PREFERRED_HOME_PAGE_ID) ??
    publicPages.get(DEFAULT_HOME_PAGE_ID);
  const isPrologueTop = topPage?.id === PREFERRED_HOME_PAGE_ID;
  return {
    scope: 'top',
    selectorLabel: isPrologueTop ? '序章の先頭' : 'サイトトップ',
    contextLabel: isUnpublishedCurrent
      ? 'サイトトップ（表示中の章は執筆中）'
      : 'サイトトップ',
    targetLabel: topPage ? formatPageShortLabel(topPage) : '序章',
    copyButtonLabel: isPrologueTop ? '序章ページのURLをコピー' : 'トップページのURLをコピー',
    url: buildPublicShareUrl(),
    text: sanitizeSharePlainText(siteConfig.shareText),
    nativeTitle: siteConfig.siteTitle
  };
}

export function buildShareOptions(
  activePage: BookPageNavItem,
  activeSection?: SectionNavItem
): ShareOption[] {
  const publicPage = getPublicBookPageMap().get(activePage.id);
  if (!publicPage) {
    return [buildTopShareOption(true)];
  }

  const options: ShareOption[] = [];
  const pageShortLabel = formatPageShortLabel(publicPage);
  const validSection = activeSection
    ? publicPage.sections.find((s) => s.id === activeSection.id)
    : undefined;

  if (validSection) {
    const sectionShortLabel = formatSectionShortLabel(publicPage, validSection);
    const { selectorLabel, copyButtonLabel } = getSectionScopeLabels(publicPage, validSection);
    const sectionPrefix = `${publicPage.label} ${sectionShortLabel}`.trim();

    options.push({
      scope: 'section',
      selectorLabel,
      contextLabel: pageShortLabel,
      targetLabel: sectionShortLabel,
      copyButtonLabel,
      url: buildPublicShareUrl(publicPage.id, validSection.id),
      text: clampPrefixWithSiteTitle(sectionPrefix, siteConfig.siteTitle),
      nativeTitle: siteConfig.siteTitle
    });
  }

  if (publicPage.id !== PREFERRED_HOME_PAGE_ID) {
    const { selectorLabel, contextLabel, copyButtonLabel } = getPageScopeLabels(publicPage);
    options.push({
      scope: 'page',
      selectorLabel,
      contextLabel,
      targetLabel: pageShortLabel,
      copyButtonLabel,
      url: buildPublicShareUrl(publicPage.id),
      text: clampPrefixWithSiteTitle(pageShortLabel, siteConfig.siteTitle),
      nativeTitle: siteConfig.siteTitle
    });
  }

  options.push(buildTopShareOption(false));
  return options;
}
