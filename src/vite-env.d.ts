/// <reference types="vite/client" />

declare module 'virtual:published-book-content' {
  type PageContent = import('./types/content').LoadedBookPageContent;
  type PageSection = import('./types/content').SectionNavItem;

  export const PUBLISHED_PAGE_SECTIONS: Record<string, PageSection[]>;
  export const PRELOADED_PAGE_CONTENTS: Partial<Record<string, PageContent>>;
  export const PUBLISHED_PAGE_LOADERS: Partial<Record<string, () => Promise<PageContent>>>;
}

declare module 'virtual:published-bib-backlinks' {
  type BibBacklinksMap = import('./utils/citationBacklinks').BibBacklinksMap;

  export const BIB_BACKLINKS: BibBacklinksMap;
  export const BIB_BACKLINK_TOTAL: number;
}

declare module 'virtual:theorem-guide' {
  type GuideEntry = import('./data/theoremGuide').GuideEntry;

  export const RESULTS: GuideEntry[];
}
