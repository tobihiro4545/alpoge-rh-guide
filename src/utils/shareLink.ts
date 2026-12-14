import { siteConfig } from '../config/siteConfig';
import { BOOK_PAGES } from '../data/bookCatalog';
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

  if (page.id === 'preface') {
    return baseUrl;
  }

  return `${baseUrl}?page=${encodeURIComponent(page.id)}`;
}

export function parseInitialShareTarget(search: string): InitialShareTarget {
  const params = new URLSearchParams(search);
  const rawPage = params.get('page')?.trim() ?? '';
  if (!rawPage) {
    return { pageId: 'preface' };
  }

  const page = PUBLIC_BOOK_PAGE_MAP.get(rawPage);
  if (!page) {
    return { pageId: 'preface' };
  }

  const rawSection = params.get('section')?.trim() ?? '';
  if (rawSection && page.sections.some((s) => s.id === rawSection)) {
    return { pageId: page.id, sectionId: rawSection };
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
  const prefacePage = PUBLIC_BOOK_PAGE_MAP.get('preface');
  return {
    scope: 'top',
    selectorLabel: '序文の先頭',
    contextLabel: isUnpublishedCurrent
      ? 'サイトトップ（表示中の章は執筆中）'
      : 'サイトトップ',
    targetLabel: prefacePage ? formatPageShortLabel(prefacePage) : '序文',
    copyButtonLabel: '序文ページのURLをコピー',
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

  if (publicPage.id !== 'preface') {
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
