export const GUIDE_FIELDS = {
  arith: '初等整数論',
  prime: '素数分布と篩',
  analysis: '実解析と無限級数',
  complex: '複素解析と特殊関数',
  harmonic: 'フーリエ解析と超関数',
  zeta: 'ゼータ関数と零点',
  dirichlet: '指標とL関数',
  algebra: '群・環と有限体',
  curve: '代数曲線と関数体',
  number: '代数的整数論',
  lattice: '格子とモジュラー形式',
  auto: '保型形式とテータリフト',
  linear: '線形代数と幾何',
  comb: '組合せ論',
  logic: '数理論理と形式検証'
} as const;

export type GuideField = keyof typeof GUIDE_FIELDS;

export type GuideRole = 'book' | 'source' | 'mixed' | 'conditional';

export type LinkKind = 'use' | 'idea' | 'compare' | 'apply' | 'verify';

export type GuideEdge = [to: string, kind: LinkKind, why: string];

export interface GuideEntry {
  id: string;
  pageId: string;
  title: string;
  label: string;
  field: GuideField;
  short: string;
  summary: string;
  role: GuideRole;
  links: GuideEdge[];
  aliases: string[];
}
