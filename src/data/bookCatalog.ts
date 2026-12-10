import chaptersJson from '../../macros/chapters.json';
import outlineRaw from '../../outline.md?raw';
import notationRaw from '../../NOTATION.md?raw';
import bibliographyRaw from '../../references/bibliography.md?raw';
import type { BookPageNavItem, SectionNavItem, TocGroupKey } from '../types/content';

interface RawChapterMeta {
  id: string;
  kind: 'preface' | 'chapter' | 'epilogue' | 'appendix';
  stem?: string;
  label?: string;
  code?: string;
  file?: string;
  exFile?: string;
  title: string;
}

const chapterRawGlob = import.meta.glob('../../chapters/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
}) as Record<string, string>;

const exerciseRawGlob = import.meta.glob('../../exercises/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
}) as Record<string, string>;

function normalizeFileMap(globObj: Record<string, string>): Record<string, string> {
  const map: Record<string, string> = {};
  for (const [key, val] of Object.entries(globObj)) {
    const fileName = key.split('/').pop() ?? key;
    map[fileName] = val;
  }
  return map;
}

const CHAPTER_FILES = normalizeFileMap(chapterRawGlob);
const EXERCISE_FILES = normalizeFileMap(exerciseRawGlob);

// 左目次で 15px 表示・幅 308px において折り返しや「...」省略を出さない短縮タイトル（全角13文字以内）
const TOC_TITLES: Record<string, string> = {
  preface: 'なぜ素数に惹かれるのか',
  'prime-map': '素数分布の地図と誤差の問い',
  'zeta-euler': 'ゼータの誕生とオイラー積',
  holomorphic: '正則関数と一致の定理',
  residues: '留数定理・偏角原理・無限積',
  continuation: '解析接続と関数等式',
  zeros: '零点の配置とアダマール積',
  fourier: 'フーリエ変換とポアソン和',
  mellin: 'メリン変換・平滑化と超関数',
  'explicit-formula': '明示公式と零点のスペクトル',
  'riemann-1859': '1859年リーマン原論文読解',
  pnt: '素数定理と古典的手法の壁',
  'finite-fields': '有限体と合同ゼータ関数',
  stepanov: 'ステパノフ法の完全証明',
  'smoothed-reduction': '重みつき素数和と片側帰着',
  'dirichlet-grh': 'ディリクレL関数とGRH',
  'number-fields': '数体の素数分解と不活性素数',
  'hermitian-lattices': 'エルミート格子とユニタリ群',
  'theta-lifts': '連鎖テータリフトと上下界',
  'main-inequality': '主要不等式と証明の完結',
  'lean-verification': 'Lean形式検証と証明の意味',
  epilogue: 'リーマン予想のその先の数学',
  'app-a': '広義積分の極限交換定理',
  'app-b': 'ルベーグ積分と標準定義',
  roadmap: '全体アウトライン・依存図',
  notation: '数学記号と表記の統一規則',
  bibliography: '参考文献・一次資料一覧'
};

// 節目次用の短縮タイトル
const SECTION_TOC_TITLES: Record<string, string> = {
  'sec-0-1': '数の原子と素数の無限性',
  'sec-0-2': 'ミクロのカオスと秩序',
  'sec-0-3': 'ゼータの意義と登山地図',
  'sec-0-4': '演習問題（全5問）',
  'col-00-01': '数学者たちの発見の軌跡',
  'sec-roadmap-1': '基本方針と本の背骨',
  'sec-roadmap-2': 'なぜゼータ関数が主役か',
  'sec-roadmap-3': '階段・平滑化・超関数',
  'sec-roadmap-4': '章構成と論理依存図',
  'sec-roadmap-6': '論理依存の自己チェック',
  'sec-notation-1': '基本集合・整数論記号',
  'sec-notation-2': '複素変数と解析記号',
  'sec-notation-3': '漸近記号（O, ≪, ~）',
  'sec-notation-4': '整数論的関数・計数関数',
  'sec-notation-5': 'ゼータ関数と零点',
  'sec-notation-6': 'ディリクレ指標とL関数',
  'sec-notation-7': 'フーリエ・メリン・超関数',
  'sec-notation-8': '数体・有限体上の曲線',
  'sec-notation-9': '保型形式・テータ対応',
  'sec-notation-10': '結果の前提仮定の明示',
  'sec-notation-11': '日英用語対訳表',
  'sec-notation-12': '日本語表記・管理ルール',
  'sec-bib-1': 'A. 1859年リーマン原論文',
  'sec-bib-2': 'B. 標準教科書・基礎解析',
  'sec-bib-3': 'C. 2026年証明と検証状況',
  'sec-bib-4': '調査範囲の限定に関する注記'
};

function getPartGroupInfo(
  kind: RawChapterMeta['kind'],
  chapterNumber: number
): { groupKey: TocGroupKey; groupLabel: string; groupTitle: string } {
  if (kind === 'preface') {
    return { groupKey: 'intro', groupLabel: '導入', groupTitle: '素数の謎への招待' };
  }
  if (kind === 'chapter') {
    if (chapterNumber <= 2) {
      return { groupKey: 'part-1', groupLabel: '第I部', groupTitle: '素数の階段とゼータの誕生' };
    }
    if (chapterNumber <= 6) {
      return { groupKey: 'part-2', groupLabel: '第II部', groupTitle: '複素平面への船出と零点' };
    }
    if (chapterNumber <= 11) {
      return { groupKey: 'part-3', groupLabel: '第III部', groupTitle: '明示公式と1859年原論文' };
    }
    if (chapterNumber <= 15) {
      return { groupKey: 'part-4', groupLabel: '第IV部', groupTitle: '有限体とステパノフ法' };
    }
    return { groupKey: 'part-5', groupLabel: '第V部', groupTitle: '2026年の証明と形式検証' };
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

  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      const heading = h2[1].trim();
      const secMatch = heading.match(/^§([0-9]+\.[0-9]+)\s*(.*)$/);
      if (secMatch) {
        const label = secMatch[1];
        const title = secMatch[2].trim();
        const id = `sec-${label.replace(/\./g, '-')}`;
        items.push({
          id,
          label,
          title,
          tocTitle: SECTION_TOC_TITLES[id] ?? buildCompactSectionTitle(title)
        });
      }
    }
    const colMatch = line.match(/<a\s+id=["'](col-[0-9-]+)["']\s*>/);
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

function extractRefSections(rawMd: string, prefix: 'roadmap' | 'notation' | 'bib'): SectionNavItem[] {
  const items: SectionNavItem[] = [];
  const lines = rawMd.split(/\r?\n/);
  let bibCounter = 0;

  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (!h2) continue;
    const full = h2[1].trim();

    if (prefix === 'roadmap') {
      const m = full.match(/^([0-9]+)\.\s*(.+)$/);
      if (!m) continue;
      const num = m[1];
      if (num === '5') continue; // §5 個別章シラバスは目次から直接各章へ飛ぶ
      const id = `sec-roadmap-${num}`;
      items.push({
        id,
        label: num,
        title: m[2].trim(),
        tocTitle: SECTION_TOC_TITLES[id] ?? buildCompactSectionTitle(m[2])
      });
    } else if (prefix === 'notation') {
      const m = full.match(/^([0-9]+)\.\s*(.+)$/);
      if (!m) continue;
      const num = m[1];
      const id = `sec-notation-${num}`;
      items.push({
        id,
        label: num,
        title: m[2].trim(),
        tocTitle: SECTION_TOC_TITLES[id] ?? buildCompactSectionTitle(m[2])
      });
    } else {
      bibCounter += 1;
      const id = `sec-bib-${bibCounter}`;
      const labelMatch = full.match(/^([A-C])\./);
      items.push({
        id,
        label: labelMatch ? labelMatch[1] : '注',
        title: full,
        tocTitle: SECTION_TOC_TITLES[id] ?? buildCompactSectionTitle(full)
      });
    }
  }
  return items;
}

function buildRoadmapMarkdown(): string {
  // outline.md の管理ヘッダを除き、§1〜§4 + §6 を読みやすく整形（§4.1表の予定ファイル列も非表示化）
  const idxSec1 = outlineRaw.indexOf('## 1. 基本方針と本の背骨');
  const idxSec5 = outlineRaw.indexOf('\n## 5. 各章の詳細シラバス');
  const idxSec6 = outlineRaw.indexOf('\n## 6. 論理依存と構成の自己チェック');
  if (idxSec1 === -1 || idxSec5 === -1 || idxSec6 === -1) return outlineRaw;

  let head = outlineRaw.slice(idxSec1, idxSec5).trimEnd();
  // §4.1 の表から「予定ファイル」列を落とし、章名をそのままクリック可能な章リンクにする
  head = head
    .replace('| 部 | 章 | タイトル | 予定ファイル |\n| :--- | :--- | :--- | :--- |', '| 部 | 章 | タイトル |\n| :--- | :--- | :--- |')
    .replace(
      /^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*`([^`]+)`\s*\|$/gm,
      (_, part, ch, title, file) => {
        const cleanFile = file.replace(/^chapters\//, '');
        const matchEntry = (chaptersJson as RawChapterMeta[]).find((e) => {
          if (e.kind === 'preface') return cleanFile === `ch00-${e.stem}.md`;
          if (e.kind === 'epilogue') return cleanFile.endsWith(`-${e.stem}.md`);
          if (e.kind === 'appendix') return cleanFile === e.file;
          return cleanFile.endsWith(`-${e.stem}.md`);
        });
        const linkedCh = matchEntry ? `[${ch}](#ch-${matchEntry.id})` : ch;
        return `| ${part} | ${linkedCh} | ${title} |`;
      }
    );

  const tail = outlineRaw.slice(idxSec6).trimStart();
  const bridge = [
    '',
    '## 5. 各章の詳細シラバスについて',
    '',
    '序文・第1章〜第20章・終章・巻末補遺A/Bの個別シラバスや本編は、左目次または上の構成表・依存マップからそれぞれの章を選択してご覧いただけます。',
    '',
    '---',
    ''
  ].join('\n');

  return `${head}\n${bridge}${tail}`;
}

function parseOutlineSyllabi(): {
  slices: Record<string, string>;
  prereqs: Record<string, string>;
  dependents: Record<string, string[]>;
} {
  const slices: Record<string, string> = {};
  const prereqs: Record<string, string> = {};
  const anchorRegex = /<a\s+id="ch-([a-z0-9-]+)"><\/a>/g;
  const matches = [...outlineRaw.matchAll(anchorRegex)];

  for (let i = 0; i < matches.length; i += 1) {
    const id = matches[i][1];
    const startIdx = matches[i].index ?? 0;
    let endIdx =
      i + 1 < matches.length
        ? (matches[i + 1].index ?? outlineRaw.length)
        : outlineRaw.indexOf('\n## 6. 論理依存と構成の自己チェック');
    if (endIdx === -1 || endIdx < startIdx) endIdx = outlineRaw.length;

    let rawSlice = outlineRaw.slice(startIdx, endIdx).trim();
    rawSlice = rawSlice.replace(/\n---\s*$/, '').trim();

    // 「#### 前提とする前章の道具」を抽出し、右カラム用へ渡す
    const prereqMatch = rawSlice.match(/####\s+前提とする前章の道具\r?\n([\s\S]*?)(?=\r?\n####|\r?\n---|$)/);
    if (prereqMatch) {
      prereqs[id] = prereqMatch[1].trim();
    }

    // 先頭の <a id="ch-..."></a> と ### 章見出し行・状態/ファイルメタ行はページヘッダー側で表示するため取り除く
    let cleaned = rawSlice
      .replace(/^<a\s+id="ch-[a-z0-9-]+"><\/a>\r?\n/, '')
      .replace(/^###\s+.+\r?\n/, '')
      .replace(/^(?:\r?\n)*-\s+(?:\*\*)?状態(?:\*\*)?:\s*.+\r?\n(?:-\s+(?:\*\*)?ファイル(?:\*\*)?:\s*.+\r?\n)?/, '')
      .replace(/####\s+前提とする前章の道具\r?\n[\s\S]*?(?=\r?\n####|$)/, '')
      .trim();

    // 巻末補遺A・Bの「- **目的**：...」を見出し付きで読みやすく整形
    cleaned = cleaned
      .replace(/^- \*\*目的\*\*：(.+)$/m, '#### 目的と扱う内容\n$1')
      .replace(/^  (\d+)\.\s+/gm, '$1. ');

    slices[id] = cleaned;
  }

  // §4.2 Mermaid DAG から依存関係を抽出
  const nodeToId: Record<string, string> = {
    C0: 'preface',
    C1: 'prime-map',
    C2: 'zeta-euler',
    C3: 'holomorphic',
    C4: 'residues',
    C5: 'continuation',
    C6: 'zeros',
    C7: 'fourier',
    C8: 'mellin',
    C9: 'explicit-formula',
    C10: 'riemann-1859',
    C11: 'pnt',
    C12: 'finite-fields',
    C13: 'stepanov',
    C14: 'smoothed-reduction',
    C15: 'dirichlet-grh',
    C16: 'number-fields',
    C17: 'hermitian-lattices',
    C18: 'theta-lifts',
    C19: 'main-inequality',
    C20: 'lean-verification',
    C21: 'epilogue',
    CA: 'app-a',
    CB: 'app-b'
  };

  const dependents: Record<string, string[]> = {};
  const edgeRegex = /^\s*(C[0-9A-B]+)\s+(?:-->|-\.->)\s+(C[0-9A-B]+)\s*$/gm;
  let edgeMatch: RegExpExecArray | null;
  while ((edgeMatch = edgeRegex.exec(outlineRaw)) !== null) {
    const src = nodeToId[edgeMatch[1]];
    const dst = nodeToId[edgeMatch[2]];
    if (src && dst) {
      if (!dependents[src]) dependents[src] = [];
      if (!dependents[src].includes(dst)) dependents[src].push(dst);
    }
  }

  return { slices, prereqs, dependents };
}

const OUTLINE_DATA = parseOutlineSyllabi();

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
      badge = `補${entry.code}`;
      label = entry.label || `巻末補遺${entry.code}`;
      fileName = entry.file || '';
      exFileName = entry.exFile || '';
    }

    const { groupKey, groupLabel, groupTitle } = getPartGroupInfo(entry.kind, chapterNum);
    const chapterMd = CHAPTER_FILES[fileName];
    const exMd = EXERCISE_FILES[exFileName];
    const isPublished = Boolean(chapterMd);

    const rawMarkdown = chapterMd ?? OUTLINE_DATA.slices[entry.id] ?? '';
    const sections = chapterMd ? extractPublishedSections(chapterMd) : [];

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
      status: isPublished ? 'published' : 'syllabus',
      filePath: fileName ? `chapters/${fileName}` : undefined,
      exerciseFilePath: exMd ? `exercises/${exFileName}` : undefined,
      rawMarkdown,
      rawExerciseMarkdown: exMd,
      syllabusPrereqs: OUTLINE_DATA.prereqs[entry.id],
      syllabusDependents: OUTLINE_DATA.dependents[entry.id] ?? [],
      sections
    };
  });

  const roadmapMd = buildRoadmapMarkdown();
  pages.push(
    {
      id: 'roadmap',
      kind: 'reference',
      badge: '図',
      label: '全体構成',
      groupKey: 'closing',
      groupLabel: '終章・補遺',
      groupTitle: 'その先の数学と資料',
      title: '全体アウトライン・論理依存マップ',
      tocTitle: TOC_TITLES.roadmap,
      status: 'published',
      filePath: 'outline.md',
      rawMarkdown: roadmapMd,
      sections: extractRefSections(outlineRaw, 'roadmap')
    },
    {
      id: 'notation',
      kind: 'reference',
      badge: '記',
      label: '記号一覧',
      groupKey: 'closing',
      groupLabel: '終章・補遺',
      groupTitle: 'その先の数学と資料',
      title: '数学記号と表記の統一規則',
      tocTitle: TOC_TITLES.notation,
      status: 'published',
      filePath: 'NOTATION.md',
      rawMarkdown: notationRaw,
      sections: extractRefSections(notationRaw, 'notation')
    },
    {
      id: 'bibliography',
      kind: 'reference',
      badge: '参',
      label: '参考文献',
      groupKey: 'closing',
      groupLabel: '終章・補遺',
      groupTitle: 'その先の数学と資料',
      title: '参考文献・一次資料・検証区分',
      tocTitle: TOC_TITLES.bibliography,
      status: 'published',
      filePath: 'references/bibliography.md',
      rawMarkdown: bibliographyRaw,
      sections: extractRefSections(bibliographyRaw, 'bib')
    }
  );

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

  // outline.md#ch-slug
  if (cleanPath === 'outline.md') {
    if (rawAnchor?.startsWith('ch-')) {
      const targetId = rawAnchor.slice(3);
      if (BOOK_PAGE_MAP[targetId]) {
        return { kind: 'internal', pageId: targetId };
      }
    }
    return { kind: 'internal', pageId: 'roadmap', anchorId: rawAnchor || undefined };
  }

  if (cleanPath === 'NOTATION.md') {
    return { kind: 'internal', pageId: 'notation', anchorId: rawAnchor || undefined };
  }

  if (cleanPath === 'references/bibliography.md' || cleanPath === 'bibliography.md') {
    return { kind: 'internal', pageId: 'bibliography', anchorId: rawAnchor || undefined };
  }

  // chapters/... or exercises/...
  const byFull = FILE_STEM_TO_PAGE_ID[cleanPath];
  if (byFull) {
    const defaultExAnchor =
      cleanPath.startsWith('exercises/ex00') && !rawAnchor ? 'sec-0-4' : rawAnchor || undefined;
    return { kind: 'internal', pageId: byFull, anchorId: defaultExAnchor };
  }

  const fileNameOnly = cleanPath.split('/').pop() ?? cleanPath;
  const byFile = FILE_STEM_TO_PAGE_ID[fileNameOnly];
  if (byFile) {
    const defaultExAnchor =
      fileNameOnly.startsWith('ex00') && !rawAnchor ? 'sec-0-4' : rawAnchor || undefined;
    return { kind: 'internal', pageId: byFile, anchorId: defaultExAnchor };
  }

  // 未作成 chapters/chXX-...md や exercises/exXX.md をパターンから推測解決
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

  if (cleanPath === 'AGENTS.md') {
    return { kind: 'internal', pageId: 'roadmap', anchorId: 'sec-roadmap-1' };
  }

  return { kind: 'external', url: trimmed };
}
