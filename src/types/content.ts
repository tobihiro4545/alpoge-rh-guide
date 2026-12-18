import type { ComponentType } from 'react';
import type { InlineToken, MarkdownBlock } from '../utils/markdownParser';

export type FigureComponentMap = Record<string, ComponentType>;

export interface TheoremGuideProps {
  pageId: 'theorem-map' | 'theorem-index';
  initialItemId?: string;
  onNavigatePage: (
    pageId: string,
    anchorId?: string,
    recordReturn?: boolean,
    targetDesc?: string
  ) => void;
}

export type TheoremGuidePageId = TheoremGuideProps['pageId'];

export interface LoadedBookPageContent {
  rawMarkdown: string;
  rawExerciseMarkdown?: string;
  figures: FigureComponentMap;
  Guide?: ComponentType<TheoremGuideProps>;
}

export type ThemeMode = 'light' | 'dark';

export type FontSizeScale = 'sm' | 'md' | 'lg';

export type PageKind = 'preface' | 'chapter' | 'epilogue' | 'appendix' | 'reference' | 'guide';

export type PublicPageStatus = 'verified' | 'ai-reviewed';

export type PageStatus = PublicPageStatus | 'writing';

export type TocGroupKey =
  | 'intro'
  | 'part-1'
  | 'part-2'
  | 'part-3'
  | 'part-4'
  | 'part-5'
  | 'part-6'
  | 'part-7'
  | 'part-8'
  | 'part-9'
  | 'part-10'
  | 'part-11'
  | 'part-12'
  | 'part-13'
  | 'part-14'
  | 'part-15'
  | 'part-16'
  | 'part-17'
  | 'closing';

export interface SectionNavItem {
  id: string;
  label: string;
  title: string;
  tocTitle: string;
}

export interface BookPageNavItem {
  id: string;
  kind: PageKind;
  badge: string;
  label: string;
  groupKey: TocGroupKey;
  groupLabel: string;
  groupTitle: string;
  title: string;
  tocTitle: string;
  status: PageStatus;
  filePath?: string;
  exerciseFilePath?: string;
  rawMarkdown?: string;
  rawExerciseMarkdown?: string;
  sections: SectionNavItem[];
}

export interface PrerequisiteSourceRef {
  pageId: string;
  anchorId?: string;
  label: string;
}

export interface PrerequisiteSourceLink {
  href: string;
  labelTokens: InlineToken[];
}

export interface PrerequisiteItem {
  id: string;
  titleTokens: InlineToken[];
  blocks: MarkdownBlock[];
  sources: PrerequisiteSourceLink[];
}

export interface MarginNoteItem {
  id: string;
  anchorId: string;
  markerNumber: number;
  categoryLabel: string;
  quoteTokens: InlineToken[];
  blocks: MarkdownBlock[];
}

export type MarginSlotItem =
  | { kind: 'prereq'; id: string; anchorId: string; items: PrerequisiteItem[] }
  | { kind: 'note'; id: string; anchorId: string; note: MarginNoteItem };
