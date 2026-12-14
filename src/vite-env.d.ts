/// <reference types="vite/client" />

declare module 'virtual:published-book-content' {
  type PageContent = import('./types/content').LoadedBookPageContent;
  type PageSection = import('./types/content').SectionNavItem;

  export const PUBLISHED_PAGE_SECTIONS: Record<string, PageSection[]>;
  export const PRELOADED_PAGE_CONTENTS: Partial<Record<string, PageContent>>;
  export const PUBLISHED_PAGE_LOADERS: Partial<Record<string, () => Promise<PageContent>>>;
}
