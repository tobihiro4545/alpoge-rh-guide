export type ThemeMode = 'light' | 'dark';

export type FontSizeScale = 'sm' | 'md' | 'lg';

export type ChapterStatus = 'published' | 'draft' | 'planned';

export type PartRoman = 'I' | 'II' | 'III' | 'IV' | 'V';

export interface SectionNavItem {
  id: string;
  label: string;
  title: string;
  tocTitle: string;
}

export interface ChapterNavItem {
  number: number;
  id: string;
  partNumber: PartRoman;
  partTitle: string;
  title: string;
  tocTitle: string;
  subtitle: string;
  status: ChapterStatus;
  sections: SectionNavItem[];
}

export type RichSegment =
  | { type: 'text'; value: string }
  | { type: 'math'; tex: string }
  | { type: 'strong'; value: string };

export interface PrerequisiteSourceRef {
  chapterId: string;
  anchorId?: string;
  label: string;
}

export interface PrerequisiteItem {
  id: string;
  title: string;
  summary: string;
  formulaTex?: string;
  detailParagraphs: RichSegment[][];
  sourceRef: PrerequisiteSourceRef;
}

export interface MarginNoteItem {
  id: string;
  anchorId: string;
  markerNumber: number;
  category: 'intuition' | 'figure' | 'history' | 'foreshadowing';
  categoryLabel: string;
  title: string;
  paragraphs: RichSegment[][];
  hasThetaInversionFigure?: boolean;
}
