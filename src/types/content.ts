export type ThemeMode = 'light' | 'dark';

export type ChapterStatus = 'published' | 'draft' | 'planned';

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

export interface PrerequisiteItem {
  id: string;
  title: string;
  summary: string;
  formulaTex?: string;
  detailParagraphs: string[];
}

export interface MarginNoteItem {
  id: string;
  anchorId: string;
  markerNumber: number;
  category: 'intuition' | 'figure' | 'history' | 'foreshadowing';
  categoryLabel: string;
  title: string;
  paragraphs: string[];
  formulaTex?: string;
  hasThetaInversionFigure?: boolean;
}

export type FeedbackCategory =
  | '誤植・表記の指摘'
  | '数式・変形の疑問'
  | '説明が難しい箇所'
  | 'その他';

export interface FeedbackTarget {
  quotedText: string;
  chapterId: string;
  chapterTitle: string;
  sectionId: string;
  sectionTitle: string;
  blockId: string;
  blockLabel?: string;
  pageUrl: string;
}

export interface FeedbackPayload extends FeedbackTarget {
  category: FeedbackCategory;
  comment: string;
  replyEmail?: string;
  submittedAt: string;
}
