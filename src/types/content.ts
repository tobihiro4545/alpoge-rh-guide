export type ThemeMode = 'light' | 'dark';

export type FontSizeScale = 'sm' | 'md' | 'lg';

export type PageKind = 'preface' | 'chapter' | 'epilogue' | 'appendix' | 'reference';

export type PageStatus = 'published' | 'writing';

export type TocGroupKey =
  | 'intro'
  | 'part-1'
  | 'part-2'
  | 'part-3'
  | 'part-4'
  | 'part-5'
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

export type RichSegment =
  | { type: 'text'; value: string }
  | { type: 'math'; tex: string }
  | { type: 'strong'; value: string }
  | { type: 'link'; label: string; pageId: string; anchorId?: string };

export interface PrerequisiteSourceRef {
  pageId: string;
  anchorId?: string;
  label: string;
}

export interface PrerequisiteItem {
  id: string;
  title: string;
  summary: string;
  formulaTex?: string;
  detailParagraphs: RichSegment[][];
  sourceRef?: PrerequisiteSourceRef;
}

export interface MarginNoteItem {
  id: string;
  anchorId: string;
  markerNumber: number;
  category: 'intuition' | 'figure' | 'history' | 'foreshadowing' | 'verification';
  categoryLabel: string;
  quoteSegments: RichSegment[];
  paragraphs: RichSegment[][];
}
