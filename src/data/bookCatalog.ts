import {
  PUBLISHED_CHAPTER_FILES,
  PUBLISHED_EXERCISE_FILES
} from 'virtual:published-book-content';
import chaptersJson from '../../macros/chapters.json';
import bibliographyRaw from '../../references/bibliography.md?raw';
import type { BookPageNavItem, SectionNavItem, TocGroupKey } from '../types/content';
import { isPublicStatus, parsePageStatus } from '../utils/pageStatus';

interface RawChapterMeta {
  id: string;
  kind: 'preface' | 'chapter' | 'epilogue' | 'appendix';
  stem?: string;
  label?: string;
  code?: string;
  file?: string;
  exFile?: string;
  status?: string;
  title: string;
}

// 左目次で 15px 表示・幅 308px において折り返しや「...」省略を出さない短縮タイトル（全角13文字以内）
const TOC_TITLES: Record<string, string> = {
  preface: 'なぜ素数に惹かれるのか',
  'arithmetic-abel': '算術の基本定理と部分和分',
  'prime-map': '素数階段と誤差という問い',
  'zeta-euler': 'ゼータの誕生とオイラー積',
  'zeta-wall': '対数微分と実数s=1の壁',
  'complex-powers': '複素微分とべき級数・対数',
  'cauchy-integral': 'コーシーの積分定理と公式',
  'identity-continuation': '一致の定理と臨界帯への接続',
  residues: 'ローラン展開と留数定理',
  'argument-products': '偏角の原理と無限積',
  'gamma-function': 'ガンマ関数と相補公式',
  continuation: '解析接続と関数等式',
  'hadamard-product': 'スターリングとアダマール積',
  zeros: '臨界帯の零点とリーマン予想',
  fourier: 'フーリエ変換と反転公式',
  'poisson-theta': 'ポアソン和とテータ反転',
  mellin: 'メリン変換と平滑化素数和',
  'perron-distributions': 'ペロン公式と超関数',
  'explicit-formula': '明示公式と零点スペクトル',
  'riemann-1859': '1859年リーマン原論文',
  pnt: '素数定理と古典的手法の壁',
  'finite-fields': '有限体とフロベニウス写像',
  'congruence-zeta': '合同ゼータと曲線版RH',
  'hasse-derivatives': '指標和とハッセ微分作用素',
  stepanov: 'ステパノフ法の完全証明',
  'smoothed-reduction': '重みつき素数和と片側帰着',
  'dirichlet-characters': 'ディリクレ指標と算術級数',
  'dirichlet-grh': 'ガウス和とディリクレGRH',
  'number-fields': '数体の素数分解と不活性素数',
  'dedekind-hecke': 'デデキントゼータとヘッケL',
  'hermitian-lattices': 'エルミート格子とユニタリ群',
  'cm-theta-behrend': 'CMテータ可除性とベーレント',
  'theta-lifts': '連鎖テータリフトと解析上界',
  'arithmetic-lower-bound': 'ラリス内積公式と算術下界',
  'main-inequality': '主要不等式と証明の完結',
  'lean-verification': 'Lean検証と証明の意味',
  epilogue: 'リーマン予想のその先の数学',
  appendix: '基礎定理と標準的定義',
  bibliography: '参考文献一覧'
};

// 節目次用の短縮タイトル
const SECTION_TOC_TITLES: Record<string, string> = {
  'sec-0-1': '数の原子と素数の無限性',
  'sec-0-2': 'ミクロのカオスと秩序',
  'sec-0-3': 'ゼータの意義と登山地図',
  'sec-0-4': '演習問題（全5問）',
  'col-00-01': '数学者たちの発見の軌跡',
  'sec-1-1': '算術の基本定理',
  'sec-1-2': '数論的関数と畳み込み',
  'sec-1-3': '漸近記号と部分和分',
  'sec-1-4': '演習問題（全4問）',
  'col-01-01': 'メビウスとアーベル',
  'sec-2-1': '三つの素数階段の同値性',
  'sec-2-2': 'チェビシェフの不等式',
  'sec-2-3': 'メルテンスの初等評価',
  'sec-2-4': '平均の先の誤差という問い',
  'sec-2-5': '演習問題（全4問）',
  'col-02-01': 'チェビシェフの軌跡',
  'sec-3-1': 'ゼータ級数と一様収束',
  'sec-3-2': '項別微分と畳み込み',
  'sec-3-3': 'オイラー積と素因数分解',
  'sec-3-4': 'バーゼル問題と円周率',
  'sec-3-5': '演習問題（全4問）',
  'col-03-01': 'オイラーの発見の軌跡',
  'sec-4-1': 'ゼータの逆数と対数微分',
  'sec-4-2': '対数微分のメリン積分表示',
  'sec-4-3': 's>0への延長とs=1の極',
  'sec-4-4': 'チェビシェフの極限定理',
  'sec-4-5': '演習問題（全4問）',
  'col-04-01': 'ディリクレと実軸の壁',
  'sec-5-1': '複素平面の領域と複素微分',
  'sec-5-2': 'コーシー＝リーマン方程式',
  'sec-5-3': 'べき級数と複素指数関数',
  'sec-5-4': '複素対数の枝と複素べき',
  'sec-5-5': '演習問題（全4問）',
  'col-05-01': 'リーマンの1851年論文',
  'sec-6-1': '複素線積分とグルサの補題',
  'sec-6-2': 'コーシーの積分定理',
  'sec-6-3': 'コーシーの積分公式',
  'sec-6-4': 'べき級数とリュービル',
  'sec-6-5': '演習問題（全4問）',
  'col-06-01': 'コーシーとグルサの軌跡',
  'sec-7-1': '一致の定理と最大値の原理',
  'sec-7-2': 'モレラの定理と一様極限',
  'sec-7-3': '広義積分の正則性',
  'sec-7-4': '臨界帯への一意的解析接続',
  'sec-7-5': '演習問題（全4問）',
  'col-07-01': '解析接続と二人の飛躍',
  'sec-8-1': '円環領域のローラン展開',
  'sec-8-2': '孤立特異点と極の位数',
  'sec-8-3': '巻き数と留数定理',
  'sec-8-4': '鍵穴周回路と実積分',
  'sec-8-5': '演習問題（全4問）',
  'col-08-01': 'コーシーの留数計算',
  'sec-bib-a': '古典原典と1859年論文',
  'sec-bib-b': '標準教科書と解析基礎',
  'sec-bib-c': '2026年証明と検証資料'
};

function getPartGroupInfo(
  kind: RawChapterMeta['kind'],
  chapterNumber: number
): { groupKey: TocGroupKey; groupLabel: string; groupTitle: string } {
  if (kind === 'preface') {
    return { groupKey: 'intro', groupLabel: '導入', groupTitle: '素数の謎への招待' };
  }
  if (kind === 'chapter') {
    if (chapterNumber <= 4) {
      return { groupKey: 'part-1', groupLabel: '第I部', groupTitle: '素数の階段とゼータの誕生' };
    }
    if (chapterNumber <= 13) {
      return { groupKey: 'part-2', groupLabel: '第II部', groupTitle: '複素平面への船出と零点の姿' };
    }
    if (chapterNumber <= 20) {
      return { groupKey: 'part-3', groupLabel: '第III部', groupTitle: '明示公式と1859年原論文' };
    }
    if (chapterNumber <= 27) {
      return { groupKey: 'part-4', groupLabel: '第IV部', groupTitle: '別世界からの設計図と帰着' };
    }
    return { groupKey: 'part-5', groupLabel: '第V部', groupTitle: '2026年の証明完結と形式検証' };
  }
  return { groupKey: 'closing', groupLabel: '終章・補遺', groupTitle: 'その先の数学と資料' };
}

function stripInlineMathForPlainTitle(text: string): string {
  return text.replace(/\$([^$]+)\$/g, '$1').trim();
}

function buildCompactSectionTitle(raw: string): string {
  const plain = stripInlineMathForPlainTitle(raw)
    .replace(/^§[0-9.]+\s*/, '')
    .replace(/^[0-9]+\.\s*/, '')
    .replace(/——.*$/, '')
    .replace(/（.*$/, '')
    .trim();
  return plain.length <= 12 ? plain : `${plain.slice(0, 11)}…`;
}

function extractPublishedSections(rawMd: string): SectionNavItem[] {
  const items: SectionNavItem[] = [];
  const lines = rawMd.split(/\r?\n/);
  let pendingSecAnchor: string | undefined;
  let marginOrPrereqDepth = 0;

  for (const line of lines) {
    const trimmed = line.trim();
    if (/^:::\s*(margin|prereq)\b/.test(trimmed)) {
      marginOrPrereqDepth += 1;
      continue;
    }
    if (marginOrPrereqDepth > 0) {
      if (/^:::\s*(tip|info|details|figure|margin|prereq)\b/.test(trimmed)) {
        marginOrPrereqDepth += 1;
      } else if (trimmed === ':::') {
        marginOrPrereqDepth -= 1;
      }
      continue;
    }

    const secAnchorMatch = trimmed.match(/^<a\s+id=["'](sec-[^"']+)["']\s*><\/a>$/i);
    if (secAnchorMatch) {
      pendingSecAnchor = secAnchorMatch[1];
      continue;
    }

    const h2 = trimmed.match(/^##\s+(.+)$/);
    if (h2) {
      const heading = h2[1].trim();
      const secMatch = heading.match(/^§([0-9A-Z]+\.[0-9]+)\s*(.*)$/);
      if (secMatch) {
        const label = secMatch[1];
        const title = secMatch[2].trim();
        const id = pendingSecAnchor ?? `sec-${label.replace(/\./g, '-')}`;
        items.push({
          id,
          label,
          title,
          tocTitle: SECTION_TOC_TITLES[id] ?? buildCompactSectionTitle(title)
        });
      } else if (pendingSecAnchor) {
        const alphaMatch = heading.match(/^([A-Z])\.\s*(.+)$/);
        const label = alphaMatch ? alphaMatch[1] : '節';
        const title = alphaMatch ? alphaMatch[2].trim() : heading;
        const id = pendingSecAnchor;
        items.push({
          id,
          label,
          title,
          tocTitle: SECTION_TOC_TITLES[id] ?? buildCompactSectionTitle(title)
        });
      }
      pendingSecAnchor = undefined;
      continue;
    }

    if (trimmed) {
      pendingSecAnchor = undefined;
    }

    const colMatch = trimmed.match(/<a\s+id=["'](col-[0-9-]+)["']\s*>/);
    if (colMatch) {
      const id = colMatch[1];
      items.push({
        id,
        label: '余白',
        title: '章末余白コラム：数学者たちはどうこの発想に辿り着いたか',
        tocTitle: SECTION_TOC_TITLES[id] ?? '章末余白コラム'
      });
    }
  }
  return items;
}

function buildBookPages(): BookPageNavItem[] {
  const rawList = chaptersJson as RawChapterMeta[];
  const totalChapters = rawList.filter((c) => c.kind === 'chapter').length;
  let chapterNum = 0;

  const pages: BookPageNavItem[] = rawList.map((entry) => {
    let badge = '';
    let label = '';
    let fileName = '';
    let exFileName = '';

    if (entry.kind === 'preface') {
      badge = '序';
      label = entry.label || '序文';
      fileName = `ch00-${entry.stem}.md`;
      exFileName = 'ex00.md';
    } else if (entry.kind === 'chapter') {
      chapterNum += 1;
      const pad = String(chapterNum).padStart(2, '0');
      badge = pad;
      label = `第${chapterNum}章`;
      fileName = `ch${pad}-${entry.stem}.md`;
      exFileName = `ex${pad}.md`;
    } else if (entry.kind === 'epilogue') {
      const idx = totalChapters + 1;
      const pad = String(idx).padStart(2, '0');
      badge = '終';
      label = entry.label || '終章';
      fileName = `ch${pad}-${entry.stem}.md`;
      exFileName = `ex${pad}.md`;
    } else {
      badge = '補';
      label = entry.label || '巻末補遺';
      fileName = entry.file || '';
      exFileName = entry.exFile || '';
    }

    const { groupKey, groupLabel, groupTitle } = getPartGroupInfo(entry.kind, chapterNum);
    const status = parsePageStatus(entry.status, entry.id);
    const isPublic = isPublicStatus(status);
    const chapterMd = isPublic ? PUBLISHED_CHAPTER_FILES[fileName] : undefined;
    const exMd = isPublic ? PUBLISHED_EXERCISE_FILES[exFileName] : undefined;

    if (isPublic && !chapterMd) {
      throw new Error(
        `Missing bundled markdown for public page "${entry.id}" (status: "${status}")`
      );
    }

    return {
      id: entry.id,
      kind: entry.kind,
      badge,
      label,
      groupKey,
      groupLabel,
      groupTitle,
      title: entry.title,
      tocTitle: TOC_TITLES[entry.id] ?? stripInlineMathForPlainTitle(entry.title).slice(0, 13),
      status,
      filePath: fileName ? `chapters/${fileName}` : undefined,
      exerciseFilePath: exFileName ? `exercises/${exFileName}` : undefined,
      rawMarkdown: isPublic ? chapterMd : undefined,
      rawExerciseMarkdown: isPublic ? exMd : undefined,
      sections: isPublic && chapterMd ? extractPublishedSections(chapterMd) : []
    };
  });

  pages.push({
    id: 'bibliography',
    kind: 'reference',
    badge: '参',
    label: '参考文献',
    groupKey: 'closing',
    groupLabel: '終章・補遺',
    groupTitle: 'その先の数学と資料',
    title: '参考文献・一次資料一覧',
    tocTitle: TOC_TITLES.bibliography,
    status: 'verified',
    filePath: 'references/bibliography.md',
    rawMarkdown: bibliographyRaw,
    sections: extractPublishedSections(bibliographyRaw)
  });

  return pages;
}

export const BOOK_PAGES: BookPageNavItem[] = buildBookPages();

export const BOOK_PAGE_MAP: Record<string, BookPageNavItem> = Object.fromEntries(
  BOOK_PAGES.map((p) => [p.id, p])
);

const FILE_STEM_TO_PAGE_ID: Record<string, string> = {};
for (const page of BOOK_PAGES) {
  if (page.filePath) {
    FILE_STEM_TO_PAGE_ID[page.filePath] = page.id;
    FILE_STEM_TO_PAGE_ID[page.filePath.split('/').pop() ?? page.filePath] = page.id;
  }
  if (page.exerciseFilePath) {
    FILE_STEM_TO_PAGE_ID[page.exerciseFilePath] = page.id;
    FILE_STEM_TO_PAGE_ID[page.exerciseFilePath.split('/').pop() ?? page.exerciseFilePath] = page.id;
  }
}

export interface ResolvedHref {
  kind: 'external' | 'internal';
  url?: string;
  pageId?: string;
  anchorId?: string;
}

export function resolveBookHref(href: string, currentPageId: string): ResolvedHref {
  const trimmed = href.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return { kind: 'external', url: trimmed };
  }

  const [rawPath, rawAnchor] = trimmed.split('#');
  const cleanPath = rawPath.replace(/^(\.\.\/)+/, '').replace(/^\.\//, '');

  // 同ページアンカー
  if (!cleanPath) {
    if (rawAnchor?.startsWith('ch-')) {
      const targetId = rawAnchor.slice(3);
      if (BOOK_PAGE_MAP[targetId]) {
        return { kind: 'internal', pageId: targetId };
      }
    }
    return { kind: 'internal', pageId: currentPageId, anchorId: rawAnchor || undefined };
  }

  // outline.md#ch-slug → 対象章へ解決（writing なら MarkdownRenderer 側でリンク無効化される）
  if (cleanPath === 'outline.md') {
    if (rawAnchor?.startsWith('ch-')) {
      const targetId = rawAnchor.slice(3);
      if (BOOK_PAGE_MAP[targetId]) {
        return { kind: 'internal', pageId: targetId };
      }
    }
    return { kind: 'internal', pageId: undefined };
  }

  if (cleanPath === 'references/bibliography.md' || cleanPath === 'bibliography.md') {
    return { kind: 'internal', pageId: 'bibliography', anchorId: rawAnchor || undefined };
  }

  // chapters/... or exercises/...
  const getExAnchor = (pageId: string) =>
    BOOK_PAGE_MAP[pageId]?.sections.find((s) => s.title.includes('演習問題'))?.id;

  const byFull = FILE_STEM_TO_PAGE_ID[cleanPath];
  if (byFull) {
    const defaultExAnchor =
      cleanPath.startsWith('exercises/ex') && !rawAnchor ? getExAnchor(byFull) : rawAnchor || undefined;
    return { kind: 'internal', pageId: byFull, anchorId: defaultExAnchor };
  }

  const fileNameOnly = cleanPath.split('/').pop() ?? cleanPath;
  const byFile = FILE_STEM_TO_PAGE_ID[fileNameOnly];
  if (byFile) {
    const defaultExAnchor =
      fileNameOnly.startsWith('ex') && !rawAnchor ? getExAnchor(byFile) : rawAnchor || undefined;
    return { kind: 'internal', pageId: byFile, anchorId: defaultExAnchor };
  }

  const exNumMatch = fileNameOnly.match(/^ex(\d\d)\.md$/);
  if (exNumMatch) {
    const idx = Number(exNumMatch[1]);
    const matched = BOOK_PAGES[idx];
    if (matched) return { kind: 'internal', pageId: matched.id, anchorId: rawAnchor || undefined };
  }
  const chSlugMatch = fileNameOnly.match(/^ch\d\d-(.+)\.md$/);
  if (chSlugMatch) {
    const found = BOOK_PAGES.find((p) => p.filePath?.endsWith(fileNameOnly));
    if (found) return { kind: 'internal', pageId: found.id, anchorId: rawAnchor || undefined };
  }

  return { kind: 'internal', pageId: undefined };
}
