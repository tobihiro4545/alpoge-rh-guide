import {
  PRELOADED_PAGE_CONTENTS,
  PUBLISHED_PAGE_LOADERS,
  PUBLISHED_PAGE_SECTIONS
} from 'virtual:published-book-content';
import chaptersJson from '../../macros/chapters.json';
import type {
  BookPageNavItem,
  LoadedBookPageContent,
  TocGroupKey
} from '../types/content';
import { isPublicStatus, parsePageStatus } from '../utils/pageStatus';
import { stripInlineMathForPlainTitle } from './extractSections';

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
  prologue: 'なぜこの本を作ったのか',
  preface: 'なぜ素数に惹かれるのか',
  'arithmetic-abel': '算術の基本定理と部分和分',
  'prime-map': '素数階段と誤差という問い',
  'zeta-euler': 'ゼータの誕生とオイラー積',
  'zeta-wall': '対数微分と実数s=1の壁',
  'complex-powers': '複素微分とべき級数・対数',
  'cauchy-integral': 'コーシーの積分定理と公式',
  'identity-continuation': '一致の定理と臨界帯への接続',
  residues: 'ローラン展開と留数定理',
  'argument-products': '偏角の原理とルーシェの定理',
  'infinite-products': '無限積と正弦関数の積表示',
  'gamma-function': 'ガンマ関数と相補公式',
  continuation: 'ハンケル路とゼータ解析接続',
  'functional-equation': '関数等式と完備化クシー関数',
  'stirling-jensen': 'スターリングとイェンセン',
  'hadamard-product': '整関数の種数とアダマール積',
  zeros: '臨界帯の零点とリーマン予想',
  'improper-schwartz': '広義積分とシュワルツ空間',
  fourier: 'フーリエ変換と反転公式',
  'poisson-theta': 'ポアソン和とテータ反転',
  mellin: 'メリン変換と平滑化素数和',
  'distributions-weil': 'シュワルツ超関数と明示公式',
  'perron-distributions': 'ペロン公式と複素線積分',
  'explicit-formula': '明示公式と零点スペクトル',
  'riemann-1859': '1859年リーマン原論文',
  pnt: '素数定理と古典的手法の壁',
  'polynomial-rings': '環とイデアル・多項式環',
  'finite-fields': '有限体の構造と存在一意性',
  'frobenius-orbits': 'フロベニウスと軌道分解',
  'frobenius-function-field': '関数体のゼータと関数等式',
  'curve-models-zeta': '射影モデルと合同ゼータ',
  'congruence-zeta': '合同ゼータと曲線版RH',
  'hasse-derivatives': 'ハッセ微分と重複度評価',
  'quadratic-twists-auxiliary': '二次ひねりと補助多項式',
  stepanov: 'ステパノフ法と平方根評価',
  'landau-positivity': 'ランダウの定理と振動',
  'smoothed-reduction': '平滑化と長い窓の上界',
  'dirichlet-characters': 'ディリクレ指標と直交性',
  'dirichlet-l-continuation': 'ディリクレL関数の接続',
  'primes-in-progressions': '算術級数定理の完全証明',
  'gauss-sums-functional-eq': 'ガウス和と関数等式',
  'dirichlet-grh': 'ディリクレGRHと片側帰着',
  'number-fields': '数体の整数環とイデアル',
  'cm-fields-inert-primes': 'CM体と相対不活性素数',
  'dedekind-hecke': 'デデキントゼータとヘッケL',
  'lattice-poisson-theta': '格子とテータ級数',
  'modular-forms-theta': '基本領域と零点公式',
  'lattice-theta-poincare': 'E₈の点数と係数の抽出',
  'hermitian-lattices': 'エルミート格子と類数',
  'algebraic-automorphic-forms': '代数的保型形式と内積',
  'cm-theta-behrend': 'CMテータと可除性',
  'behrend-iwasawa-tower': 'ベーレントの球面',
  'seesaw-theta-chains': '二本のテータリフト鎖',
  'theta-lifts': '二次モーメントと独立性',
  'gram-upper-bound': '行列式の上界と定理A',
  'doubling-rallis': 'ラリス内積公式',
  'arithmetic-lower-bound': '行列式の下界と定理C',
  'main-inequality': '主要不等式とGRH',
  'long-window-comparison': '原版との比較と全体像',
  'lean-verification': 'Leanと命題の定義',
  'verification-stages': '形式証明の公開検証',
  'unconditional-consequences': '素数分布の平方根誤差',
  'least-nonresidue-primality': '最小非剰余と素数判定',
  epilogue: 'その先の数学',
  appendix: '現代数学への四つの架け橋',
  bibliography: '参考文献一覧'
};

function getPartGroupInfo(
  kind: RawChapterMeta['kind'],
  chapterNumber: number
): { groupKey: TocGroupKey; groupLabel: string; groupTitle: string } {
  if (kind === 'preface') {
    return { groupKey: 'intro', groupLabel: '導入', groupTitle: '制作の動機' };
  }
  if (kind === 'chapter') {
    if (chapterNumber <= 5) {
      return { groupKey: 'part-1', groupLabel: '第I部', groupTitle: '素数の階段とゼータの誕生' };
    }
    if (chapterNumber <= 17) {
      return { groupKey: 'part-2', groupLabel: '第II部', groupTitle: '複素平面への船出と零点の姿' };
    }
    if (chapterNumber <= 26) {
      return { groupKey: 'part-3', groupLabel: '第III部', groupTitle: '明示公式と1859年原論文' };
    }
    if (chapterNumber <= 35) {
      return { groupKey: 'part-4', groupLabel: '第IV部', groupTitle: '有限体と曲線上のリーマン予想' };
    }
    if (chapterNumber <= 42) {
      return { groupKey: 'part-5', groupLabel: '第V部', groupTitle: '片側帰着とディリクレL関数' };
    }
    if (chapterNumber <= 45) {
      return { groupKey: 'part-6', groupLabel: '第VI部', groupTitle: '数体・CM体とヘッケL関数' };
    }
    if (chapterNumber <= 50) {
      return { groupKey: 'part-7', groupLabel: '第VII部', groupTitle: '格子テータ級数と二つの保型形式' };
    }
    if (chapterNumber <= 59) {
      return { groupKey: 'part-8', groupLabel: '第VIII部', groupTitle: '連鎖テータリフトと主要不等式' };
    }
    return { groupKey: 'part-9', groupLabel: '第IX部', groupTitle: '形式検証とリーマン予想のその先' };
  }
  if (kind === 'epilogue') {
    return { groupKey: 'part-9', groupLabel: '第IX部', groupTitle: '形式検証とリーマン予想のその先' };
  }
  return { groupKey: 'closing', groupLabel: '巻末', groupTitle: '補遺と参考文献' };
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
      label = entry.label || '序章';
      fileName = `ch00-${entry.stem}.md`;
      exFileName = entry.exFile || '';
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

    if (isPublic && !PUBLISHED_PAGE_LOADERS[entry.id]) {
      throw new Error(
        `Missing bundled loader for public page "${entry.id}" (status: "${status}")`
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
      sections: isPublic ? (PUBLISHED_PAGE_SECTIONS[entry.id] ?? []) : []
    };
  });

  if (!PUBLISHED_PAGE_LOADERS.bibliography) {
    throw new Error('Missing bundled loader for public page "bibliography"');
  }

  pages.push({
    id: 'bibliography',
    kind: 'reference',
    badge: '参',
    label: '参考文献',
    groupKey: 'closing',
    groupLabel: '巻末',
    groupTitle: '補遺と参考文献',
    title: '参考文献・一次資料一覧',
    tocTitle: TOC_TITLES.bibliography,
    status: 'verified',
    filePath: 'references/bibliography.md',
    sections: PUBLISHED_PAGE_SECTIONS.bibliography ?? []
  });

  return pages;
}

export const BOOK_PAGES: BookPageNavItem[] = buildBookPages();

export const BOOK_PAGE_MAP: Record<string, BookPageNavItem> = Object.fromEntries(
  BOOK_PAGES.map((p) => [p.id, p])
);

export const PREFERRED_HOME_PAGE_ID = 'prologue';

export const DEFAULT_HOME_PAGE_ID: string =
  (BOOK_PAGE_MAP[PREFERRED_HOME_PAGE_ID] &&
  isPublicStatus(BOOK_PAGE_MAP[PREFERRED_HOME_PAGE_ID].status)
    ? PREFERRED_HOME_PAGE_ID
    : BOOK_PAGES.find((p) => isPublicStatus(p.status))?.id) ??
  BOOK_PAGES[0]?.id ??
  PREFERRED_HOME_PAGE_ID;

const loadedPageCache = new Map<string, LoadedBookPageContent>();
for (const [pageId, content] of Object.entries(PRELOADED_PAGE_CONTENTS)) {
  if (content) {
    loadedPageCache.set(pageId, content);
  }
}

const inFlightPageLoads = new Map<string, Promise<LoadedBookPageContent>>();

export function getLoadedBookPageContent(pageId: string): LoadedBookPageContent | undefined {
  return loadedPageCache.get(pageId);
}

export function loadBookPageContent(pageId: string): Promise<LoadedBookPageContent> {
  const cached = loadedPageCache.get(pageId);
  if (cached) {
    return Promise.resolve(cached);
  }

  const inFlight = inFlightPageLoads.get(pageId);
  if (inFlight) {
    return inFlight;
  }

  const loader = PUBLISHED_PAGE_LOADERS[pageId];
  if (!loader) {
    return Promise.reject(new Error(`No published page loader for "${pageId}"`));
  }

  const promise = loader()
    .then((mod) => {
      const content: LoadedBookPageContent = {
        rawMarkdown: mod.rawMarkdown,
        rawExerciseMarkdown: mod.rawExerciseMarkdown,
        figures: mod.figures ?? {}
      };
      loadedPageCache.set(pageId, content);
      return content;
    })
    .finally(() => {
      inFlightPageLoads.delete(pageId);
    });

  inFlightPageLoads.set(pageId, promise);
  return promise;
}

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
    if (matched?.exerciseFilePath) {
      return {
        kind: 'internal',
        pageId: matched.id,
        anchorId: rawAnchor || getExAnchor(matched.id)
      };
    }
  }
  const chSlugMatch = fileNameOnly.match(/^ch\d\d-(.+)\.md$/);
  if (chSlugMatch) {
    const found = BOOK_PAGES.find((p) => p.filePath?.endsWith(fileNameOnly));
    if (found) return { kind: 'internal', pageId: found.id, anchorId: rawAnchor || undefined };
  }

  return { kind: 'internal', pageId: undefined };
}
