import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  PRELOADED_PAGE_CONTENTS,
  PUBLISHED_PAGE_LOADERS
} from 'virtual:published-book-content';
import { BookPageView } from './components/BookPageView';
import { PageFiguresProvider } from './components/MarkdownRenderer';
import { siteConfig } from './config/siteConfig';
import { BOOK_PAGES, DEFAULT_HOME_PAGE_ID } from './data/bookCatalog';
import { buildPageSearchRows, type BookSearchRow } from './data/buildBookSearch';
import type {
  BookPageNavItem,
  LoadedBookPageContent,
  SectionNavItem,
  TocGroupKey
} from './types/content';
import { isPublicStatus } from './utils/pageStatus';
import { bookHref, bookPageMeta } from './utils/shareLink';

export type StaticPageRenderMode = 'static' | 'shell';

export interface RenderedStaticPage {
  id: string;
  isHome: boolean;
  renderMode: StaticPageRenderMode;
  title: string;
  description: string;
  canonical: string;
  html: string;
}

export interface StaticBookBuildResult {
  sitePublicUrl: string;
  pages: RenderedStaticPage[];
  searchRows: BookSearchRow[];
}

interface StaticTocGroup {
  groupKey: TocGroupKey;
  groupLabel: string;
  groupTitle: string;
  pages: BookPageNavItem[];
}

const EMPTY_GUIDE_CONTENT: LoadedBookPageContent = {
  rawMarkdown: '',
  figures: {}
};

const noop = (): void => {};

function getPublicPages(): BookPageNavItem[] {
  return BOOK_PAGES.filter((page) => isPublicStatus(page.status));
}

function isStaticBodyPage(page: BookPageNavItem): boolean {
  return (
    page.kind === 'preface' ||
    page.kind === 'chapter' ||
    page.kind === 'epilogue' ||
    page.kind === 'appendix'
  );
}

function groupPublicPages(pages: readonly BookPageNavItem[]): StaticTocGroup[] {
  const groups: StaticTocGroup[] = [];
  for (const page of pages) {
    const last = groups[groups.length - 1];
    if (last && last.groupKey === page.groupKey) {
      last.pages.push(page);
    } else {
      groups.push({
        groupKey: page.groupKey,
        groupLabel: page.groupLabel,
        groupTitle: page.groupTitle,
        pages: [page]
      });
    }
  }
  return groups;
}

function formatSectionNum(section: SectionNavItem): string {
  if (/^[0-9A-Z]+\.[0-9]+$/.test(section.label)) {
    return `§${section.label}`;
  }
  return section.label;
}

async function loadPublishedMarkdownContent(page: BookPageNavItem): Promise<LoadedBookPageContent> {
  if (!isPublicStatus(page.status)) {
    throw new Error(`Requested page "${page.id}" is not a public page`);
  }

  const preloaded = Object.prototype.hasOwnProperty.call(PRELOADED_PAGE_CONTENTS, page.id)
    ? PRELOADED_PAGE_CONTENTS[page.id]
    : undefined;
  let mod = preloaded;

  if (!mod) {
    const loader = Object.prototype.hasOwnProperty.call(PUBLISHED_PAGE_LOADERS, page.id)
      ? PUBLISHED_PAGE_LOADERS[page.id]
      : undefined;
    if (!loader) {
      throw new Error(`No published page loader for "${page.id}"`);
    }
    mod = await loader();
  }

  if (!mod.rawMarkdown || mod.rawMarkdown.trim().length === 0) {
    throw new Error(`Empty rawMarkdown for public page "${page.id}"`);
  }

  return {
    rawMarkdown: mod.rawMarkdown,
    rawExerciseMarkdown: mod.rawExerciseMarkdown,
    figures: mod.figures ?? {}
  };
}

async function loadSearchContentForPublicPage(
  page: BookPageNavItem
): Promise<LoadedBookPageContent> {
  if (page.kind === 'guide') {
    return EMPTY_GUIDE_CONTENT;
  }
  return loadPublishedMarkdownContent(page);
}

function StaticBookPage({
  page,
  content,
  publicPages,
  tocGroups
}: {
  page: BookPageNavItem;
  content: LoadedBookPageContent;
  publicPages: readonly BookPageNavItem[];
  tocGroups: readonly StaticTocGroup[];
}) {
  const proseRef = createRef<HTMLElement>();
  const hydratedPage: BookPageNavItem = {
    ...page,
    rawMarkdown: content.rawMarkdown,
    rawExerciseMarkdown: content.rawExerciseMarkdown
  };

  return (
    <div className="static-book">
      <header className="static-book-header">
        <div className="static-book-bar">
          <a className="static-book-brand" href={bookHref(DEFAULT_HOME_PAGE_ID)}>
            {siteConfig.siteTitle}
          </a>
        </div>

        <details className="static-book-toc">
          <summary className="static-book-toc-summary">
            目次（全{publicPages.length}ページ）
          </summary>
          <nav className="static-book-toc-nav" aria-label="全体の目次">
            {tocGroups.map((group) => (
              <section key={group.groupKey} className="static-book-toc-group">
                <h2 className="static-book-toc-group-title">
                  {group.groupLabel} {group.groupTitle}
                </h2>
                <ul className="static-book-toc-list">
                  {group.pages.map((item) => {
                    const isCurrent = item.id === page.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={bookHref(item.id)}
                          className={
                            isCurrent ? 'static-book-toc-link is-current' : 'static-book-toc-link'
                          }
                          aria-current={isCurrent ? 'page' : undefined}
                        >
                          <span className="static-book-toc-badge">{item.badge}</span>
                          <span className="static-book-toc-title">{item.tocTitle}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </nav>
        </details>
      </header>

      {page.sections.length > 0 && (
        <nav className="static-book-sections" aria-label="このページの目次">
          <div className="static-book-sections-title">このページの目次</div>
          <ul className="static-book-sections-list">
            {page.sections.map((section) => {
              const numLabel = formatSectionNum(section);
              const showNum = Boolean(numLabel && numLabel !== section.tocTitle);
              return (
                <li key={section.id}>
                  <a href={bookHref(page.id, section.id)} className="static-book-section-link">
                    {showNum && <span className="static-book-section-num">{numLabel}</span>}
                    <span>{section.tocTitle || section.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      <main className="static-book-main">
        <PageFiguresProvider figures={{}}>
          <BookPageView
            page={hydratedPage}
            proseRef={proseRef}
            onNavigatePage={noop}
            onNavigateSource={noop}
          />
        </PageFiguresProvider>
      </main>
    </div>
  );
}

export async function buildBookSearchIndex(): Promise<BookSearchRow[]> {
  const publicPages = getPublicPages();
  const rows: BookSearchRow[] = [];

  for (const page of publicPages) {
    const content = await loadSearchContentForPublicPage(page);
    const pageRows = buildPageSearchRows(page, content);
    rows.push(...pageRows);
  }

  return rows;
}

export async function renderStaticBook(): Promise<StaticBookBuildResult> {
  if (!import.meta.env.SSR) {
    throw new Error('renderStaticBook() must be executed in an SSR build (import.meta.env.SSR === true)');
  }

  const publicPages = getPublicPages();
  const tocGroups = groupPublicPages(publicPages);
  const pages: RenderedStaticPage[] = [];
  const searchRows: BookSearchRow[] = [];

  for (const page of publicPages) {
    const content = await loadSearchContentForPublicPage(page);
    const meta = bookPageMeta(page.id);
    const isStaticBody = isStaticBodyPage(page);
    const html = isStaticBody
      ? renderToStaticMarkup(
          <StaticBookPage
            page={page}
            content={content}
            publicPages={publicPages}
            tocGroups={tocGroups}
          />
        )
      : '';
    const pageRows = buildPageSearchRows(page, content);
    searchRows.push(...pageRows);

    pages.push({
      id: page.id,
      isHome: page.id === DEFAULT_HOME_PAGE_ID,
      renderMode: isStaticBody ? 'static' : 'shell',
      title: meta.title,
      description: meta.description,
      canonical: meta.canonical,
      html
    });
  }

  return {
    sitePublicUrl: siteConfig.publicUrl,
    pages,
    searchRows
  };
}
