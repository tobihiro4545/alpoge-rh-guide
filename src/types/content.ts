export type ThemeMode = 'light' | 'dark';

export type FontSizeScale = 'sm' | 'md' | 'lg';

export type ChapterStatus = 'published' | 'draft' | 'planned';

export type WorkbenchTab = 'figures' | 'supplements' | 'prerequisites';

export interface SectionNavItem {
  id: string;
  label: string;
  title: string;
}

export interface ChapterNavItem {
  number: number;
  id: string;
  title: string;
  subtitle: string;
  status: ChapterStatus;
  sections: SectionNavItem[];
}

export type RichSegment =
  | { type: 'text'; value: string }
  | { type: 'math'; tex: string }
  | { type: 'strong'; value: string };

export interface SupplementBlock {
  kind: 'paragraph' | 'math';
  segments?: RichSegment[];
  tex?: string;
}

export interface PrerequisiteItem {
  id: string;
  sectionId: string;
  sectionLabel: string;
  title: string;
  summary: string;
  formulaTex?: string;
  detailParagraphs: RichSegment[][];
}

export interface SupplementItem {
  id: string;
  sectionId: string;
  badge: string;
  category: 'intuition' | 'calculation' | 'history' | 'foreshadowing';
  categoryLabel: string;
  title: string;
  blocks: SupplementBlock[];
}
