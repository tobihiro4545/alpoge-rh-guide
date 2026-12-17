import { siteConfig } from '../config/siteConfig';
import {
  BOOK_PAGES,
  DEFAULT_HOME_PAGE_ID,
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
}

const MAX_SHARE_TEXT_LENGTH = 110;

const PUBLIC_BOOK_PAGE_MAP = new Map<string, BookPageNavItem>(
  BOOK_PAGES.filter((page) => isPublicStatus(page.status)).map((page) => [page.id, page])
);

const LEGACY_SECTION_SHARE_ALIASES = new Map<
  string,
  ReadonlyMap<string, { pageId: string; sectionId: string }>
>([
  [
    'finite-fields',
    new Map([
      ['sec-26-1', { pageId: 'polynomial-rings', sectionId: 'sec-27-1' }],
      ['sec-26-2', { pageId: 'polynomial-rings', sectionId: 'sec-27-2' }],
      ['sec-26-3', { pageId: 'polynomial-rings', sectionId: 'sec-27-3' }],
      ['sec-26-4', { pageId: 'polynomial-rings', sectionId: 'sec-27-4' }],
      ['sec-26-5', { pageId: 'finite-fields', sectionId: 'sec-28-1' }],
      ['sec-26-6', { pageId: 'finite-fields', sectionId: 'sec-28-2' }],
      ['sec-26-7', { pageId: 'finite-fields', sectionId: 'sec-28-3' }],
      ['sec-26-8', { pageId: 'finite-fields', sectionId: 'sec-28-4' }],
      ['col-26-01', { pageId: 'finite-fields', sectionId: 'col-28-01' }]
    ])
  ],
  [
    'frobenius-function-field',
    new Map([
      ['sec-27-1', { pageId: 'frobenius-orbits', sectionId: 'sec-29-1' }],
      ['sec-27-2', { pageId: 'frobenius-orbits', sectionId: 'sec-29-2' }],
      ['sec-27-3', { pageId: 'frobenius-function-field', sectionId: 'sec-30-1' }],
      ['sec-27-4', { pageId: 'frobenius-orbits', sectionId: 'sec-29-3' }],
      ['sec-27-5', { pageId: 'frobenius-function-field', sectionId: 'sec-30-3' }],
      ['sec-27-6', { pageId: 'frobenius-function-field', sectionId: 'sec-30-4' }],
      ['sec-27-7', { pageId: 'frobenius-function-field', sectionId: 'sec-30-5' }],
      ['col-27-01', { pageId: 'frobenius-function-field', sectionId: 'col-30-01' }]
    ])
  ],
  [
    'congruence-zeta',
    new Map([
      ['sec-28-1', { pageId: 'curve-models-zeta', sectionId: 'sec-31-1' }],
      ['sec-28-2', { pageId: 'curve-models-zeta', sectionId: 'sec-31-3' }],
      ['sec-28-3', { pageId: 'congruence-zeta', sectionId: 'sec-32-1' }],
      ['sec-28-4', { pageId: 'congruence-zeta', sectionId: 'sec-32-3' }],
      ['sec-28-5', { pageId: 'congruence-zeta', sectionId: 'sec-32-4' }],
      ['col-28-01', { pageId: 'congruence-zeta', sectionId: 'col-32-01' }]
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

function resolveShiftedV52SectionId(
  page: BookPageNavItem,
  rawSection: string
): string | undefined {
  const currentChapterNum = getCurrentNumericChapter(page);
  if (currentChapterNum === undefined) {
    return undefined;
  }
  const previousChapterNum = currentChapterNum - 1;

  const secMatch = rawSection.match(/^sec-(\d+)-(\d+)$/);
  if (secMatch && secMatch[1] === String(previousChapterNum)) {
    const shiftedId = `sec-${currentChapterNum}-${secMatch[2]}`;
    if (page.sections.some((s) => s.id === shiftedId)) {
      return shiftedId;
    }
    return undefined;
  }

  const colMatch = rawSection.match(/^col-(\d{2,})-(\d+)$/);
  if (colMatch && colMatch[1] === String(previousChapterNum).padStart(2, '0')) {
    const shiftedId = `col-${String(currentChapterNum).padStart(2, '0')}-${colMatch[2]}`;
    if (page.sections.some((s) => s.id === shiftedId)) {
      return shiftedId;
    }
  }

  return undefined;
}

const TEX_SYMBOL_MAP = new Map<string, string>([
  ['zeta', 'ζ'],
  ['xi', 'ξ'],
  ['Xi', 'Ξ'],
  ['Gamma', 'Γ'],
  ['gamma', 'γ'],
  ['pi', 'π'],
  ['psi', 'ψ'],
  ['theta', 'θ'],
  ['Theta', 'Θ'],
  ['Lambda', 'Λ'],
  ['lambda', 'λ'],
  ['chi', 'χ'],
  ['mu', 'μ'],
  ['sigma', 'σ'],
  ['rho', 'ρ'],
  ['infty', '∞'],
  ['le', '≤'],
  ['leq', '≤'],
  ['ge', '≥'],
  ['geq', '≥'],
  ['ne', '≠'],
  ['neq', '≠'],
  ['times', '×'],
  ['cdot', '·']
]);

function sanitizeSharePlainText(raw: string): string {
  return stripInlineMathForPlainTitle(raw)
    .replace(/\$/g, '')
    .replace(/\\(?:operatorname|text|mathrm|mathbf|mathcal|mathbb)\{([^}]+)\}/g, '$1')
    .replace(/\\([a-zA-Z]+)/g, (_, cmd: string) => TEX_SYMBOL_MAP.get(cmd) ?? cmd)
    .replace(/[{}]/g, '')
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
  return base.toString();
}

export function buildPublicShareUrl(pageId?: string, sectionId?: string): string {
  const baseUrl = getNormalizedBasePublicUrl();
  if (!pageId) {
    return baseUrl;
  }

  const page = PUBLIC_BOOK_PAGE_MAP.get(pageId);
  if (!page) {
    return baseUrl;
  }

  if (sectionId) {
    const validSection = page.sections.find((s) => s.id === sectionId);
    if (validSection) {
      return `${baseUrl}?page=${encodeURIComponent(page.id)}&section=${encodeURIComponent(validSection.id)}`;
    }
  }

  if (page.id === PREFERRED_HOME_PAGE_ID) {
    return baseUrl;
  }

  return `${baseUrl}?page=${encodeURIComponent(page.id)}`;
}

export function parseInitialShareTarget(search: string): InitialShareTarget {
  const params = new URLSearchParams(search);
  const rawPage = params.get('page')?.trim() ?? '';
  if (!rawPage) {
    return { pageId: DEFAULT_HOME_PAGE_ID };
  }

  const page = PUBLIC_BOOK_PAGE_MAP.get(rawPage);
  if (!page) {
    return { pageId: DEFAULT_HOME_PAGE_ID };
  }

  const rawSection = params.get('section')?.trim() ?? '';
  if (rawSection) {
    if (page.sections.some((s) => s.id === rawSection)) {
      return { pageId: page.id, sectionId: rawSection };
    }

    const shiftedSectionId = resolveShiftedV52SectionId(page, rawSection);
    if (shiftedSectionId) {
      return { pageId: page.id, sectionId: shiftedSectionId };
    }

    const legacyTarget = LEGACY_SECTION_SHARE_ALIASES.get(page.id)?.get(rawSection);
    if (legacyTarget) {
      const targetPage = PUBLIC_BOOK_PAGE_MAP.get(legacyTarget.pageId);
      if (targetPage && targetPage.sections.some((s) => s.id === legacyTarget.sectionId)) {
        return { pageId: targetPage.id, sectionId: legacyTarget.sectionId };
      }
    }
  }

  return { pageId: page.id };
}

export function clearShareQueryParams(): void {
  if (typeof window === 'undefined' || !window.history?.replaceState) {
    return;
  }
  try {
    const url = new URL(window.location.href);
    if (!url.searchParams.has('page') && !url.searchParams.has('section')) {
      return;
    }
    url.searchParams.delete('page');
    url.searchParams.delete('section');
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

function getSectionScopeLabels(
  page: BookPageNavItem,
  section: SectionNavItem
): { selectorLabel: string; copyButtonLabel: string } {
  const isColumn = section.id.startsWith('col-') || section.label === '余白';
  if (isColumn) {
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
  const isExercise =
    section.tocTitle.includes('演習問題') || section.title.includes('演習問題');
  if (isExercise) {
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
    default:
      return {
        selectorLabel: 'ページの先頭',
        contextLabel: 'ページの先頭',
        copyButtonLabel: 'このページのURLをコピー'
      };
  }
}

function buildTopShareOption(isUnpublishedCurrent: boolean): ShareOption {
  const topPage =
    PUBLIC_BOOK_PAGE_MAP.get(PREFERRED_HOME_PAGE_ID) ??
    PUBLIC_BOOK_PAGE_MAP.get(DEFAULT_HOME_PAGE_ID);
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
  const publicPage = PUBLIC_BOOK_PAGE_MAP.get(activePage.id);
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
