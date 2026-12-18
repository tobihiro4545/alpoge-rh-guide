import {
  PRELOADED_PAGE_CONTENTS,
  PUBLISHED_PAGE_LOADERS,
  PUBLISHED_PAGE_SECTIONS
} from 'virtual:published-book-content';
import chaptersJson from '../../macros/chapters.json';
import type {
  BookPageNavItem,
  LoadedBookPageContent,
  TheoremGuidePageId,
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
  'theorem-map': '定理のつながり',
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
  'improper-integrals-fubini': '広義積分の極限と順序交換',
  'improper-schwartz': 'シュワルツ空間とガウス関数',
  fourier: 'フーリエ反転と内積の保存',
  'poisson-theta': 'ポアソン和とテータ反転',
  mellin: '対数座標とメリン反転公式',
  'mollifiers-smoothed-primes': '軟化子と平滑化ペロン表示',
  'distributions-weil': '超関数微分とディラックの櫛',
  'weil-explicit-formula': 'ヴェイユ型平滑化明示公式',
  'perron-distributions': 'ペロン公式と複素線積分',
  'explicit-formula': '明示公式と零点スペクトル',
  'riemann-1859': '1859年原論文と関数等式',
  'riemann-prime-formula': '素数計数公式とグラム級数',
  pnt: '無零点領域と素数定理の証明',
  'zero-free-classical-wall': '素数誤差同値と古典法の壁',
  'polynomial-rings': '環とイデアル・多項式環',
  'finite-fields': '有限体の構造と存在一意性',
  'frobenius-orbits': 'フロベニウスと軌道分解',
  'frobenius-function-field': '関数体のゼータと関数等式',
  'curve-models-zeta': '二重被覆の射影モデルと種数',
  'closed-points-euler-product': '合同ゼータと閉点オイラー積',
  'congruence-zeta': '合同ゼータと曲線版RH',
  'hasse-derivatives': 'ハッセ微分と重複度評価',
  'quadratic-twists-auxiliary': '二次ひねりと補助多項式',
  stepanov: 'ステパノフ法と平方根評価',
  'landau-positivity': 'ランダウの定理と振動',
  'smoothed-reduction': '平滑化と長い窓の上界',
  'dirichlet-characters': 'ディリクレ指標と直交性',
  'dirichlet-l-continuation': 'ディリクレL関数の接続',
  'l1-nonvanishing': '非主L関数のs=1非消滅',
  'primes-in-progressions': '算術級数定理と素数の密度',
  'gauss-sums-functional-eq': 'ガウス和と平方剰余相互法則',
  'twisted-theta-functional-eq': '指標テータ反転とL関数等式',
  'dirichlet-grh': 'L関数の零点とGRH定式化',
  'quadratic-twist-reduction': '二次ひねり残差と片側帰着',
  'number-fields': '代数体の整数環と2次体',
  'prime-ideal-factorization': '素イデアル分解と絶対ノルム',
  'prime-splitting-quadratic': '素数の分解法則と2次体',
  'cm-fields-inert-primes': 'CM体と相対不活性素数',
  'dedekind-hecke': 'デデキントゼータと二平方和',
  'hecke-l-functions': 'ヘッケ量指標とヘッケL関数',
  'lattice-poisson-theta': '格子とテータ級数',
  'modular-forms-theta': '基本領域とモジュラー変換則',
  'valence-formula-eisenstein': '零点公式とE₈の約数和',
  'lattice-theta-poincare': 'ポアンカレ級数と係数の抽出',
  'hermitian-lattices': 'エルミート格子の双対と属',
  'hermitian-class-finiteness': '正定値簡約と類数の有限性',
  'algebraic-automorphic-forms': '総定値群と代数的保型形式',
  'mass-inner-product-theta': '質量内積と二つの保型形式',
  'cm-theta-behrend': 'CM周期と原点微分の整性',
  'inert-prime-divisibility': '不活性可除性と衝突の損失',
  'behrend-iwasawa-tower': 'ベーレント球面と疎集合構成',
  'admissible-data-scales': '許容データの尺度と存在定理',
  'theta-kernels-seesaw': 'テータ核とシーソー双対対',
  'seesaw-theta-chains': '二本の鎖と保型シーソー等式',
  'second-moment-preimage': '二次モーメントと逆像の次元',
  'theta-lifts': '貪欲法と独立列抽出・定理B',
  'covolume-simultaneous-index': '余体積上界と同時整化指数',
  'gram-upper-bound': 'グラム行列式の上界と定理A',
  'doubling-rallis': '二重化法とラリス内積公式',
  'chain-determinant-hecke-ratios': '比較リフトと鎖の行列式比',
  'height-product-formula': '基底補充と積公式・対数高さ',
  'arithmetic-lower-bound': '正則捻り族と定理Cの下界',
  'main-inequality': '主要不等式と二尺度分解',
  'grh-rh-completion': '二尺度補間とGRHの完結',
  'original-main-inequality-cells': '原版の主要不等式とセル展開',
  'long-window-comparison': '長い窓帰着と二経路の比較',
  'lean-verification': 'Leanと関数の定義監査',
  'final-theorems-statement-comparison': '最終定理の照合と検証三条件',
  'verification-stages': '公理監査・独立検査と六段階',
  'unconditional-consequences': '算術級数の素数と平方根誤差',
  'abelian-dedekind-short-intervals': 'アーベル拡大と短区間の素数',
  'least-nonresidue-primality': '最小非剰余と素数判定',
  epilogue: 'その先の数学',
  appendix: '現代数学への四つの架け橋',
  bibliography: '参考文献一覧',
  'theorem-index': '分野別の定理索引'
};

function getPartGroupInfo(
  kind: RawChapterMeta['kind'],
  chapterNumber: number
): { groupKey: TocGroupKey; groupLabel: string; groupTitle: string } {
  if (kind === 'preface') {
    return { groupKey: 'intro', groupLabel: '導入', groupTitle: '制作の動機と見取り図' };
  }
  if (kind === 'chapter') {
    if (chapterNumber <= 5) {
      return { groupKey: 'part-1', groupLabel: '第I部', groupTitle: '数えるものを選ぶ' };
    }
    if (chapterNumber <= 11) {
      return { groupKey: 'part-2', groupLabel: '第II部', groupTitle: '複素関数の零点を読む' };
    }
    if (chapterNumber <= 17) {
      return { groupKey: 'part-3', groupLabel: '第III部', groupTitle: 'ゼータの対称性と零点' };
    }
    if (chapterNumber <= 25) {
      return { groupKey: 'part-4', groupLabel: '第IV部', groupTitle: '滑らかな窓で階段を戻す' };
    }
    if (chapterNumber <= 31) {
      return { groupKey: 'part-5', groupLabel: '第V部', groupTitle: '鋭い階段と古典論の到達点' };
    }
    if (chapterNumber <= 35) {
      return { groupKey: 'part-6', groupLabel: '第VI部', groupTitle: '有限体で素数を数え直す' };
    }
    if (chapterNumber <= 41) {
      return { groupKey: 'part-7', groupLabel: '第VII部', groupTitle: '曲線で平方根誤差を作る' };
    }
    if (chapterNumber <= 47) {
      return { groupKey: 'part-8', groupLabel: '第VIII部', groupTitle: '正値性と素数の分布' };
    }
    if (chapterNumber <= 51) {
      return { groupKey: 'part-9', groupLabel: '第IX部', groupTitle: 'ひねった和に目標を移す' };
    }
    if (chapterNumber <= 57) {
      return { groupKey: 'part-10', groupLabel: '第X部', groupTitle: '数体で素数を分ける' };
    }
    if (chapterNumber <= 61) {
      return { groupKey: 'part-11', groupLabel: '第XI部', groupTitle: '格子から係数を取り出す' };
    }
    if (chapterNumber <= 65) {
      return { groupKey: 'part-12', groupLabel: '第XII部', groupTitle: '格子の対称性と内積' };
    }
    if (chapterNumber <= 69) {
      return { groupKey: 'part-13', groupLabel: '第XIII部', groupTitle: '可除性の得と損' };
    }
    if (chapterNumber <= 75) {
      return { groupKey: 'part-14', groupLabel: '第XIV部', groupTitle: '独立な像と体積の上限' };
    }
    if (chapterNumber <= 81) {
      return { groupKey: 'part-15', groupLabel: '第XV部', groupTitle: '体積の下限から零点へ' };
    }
    if (chapterNumber <= 86) {
      return { groupKey: 'part-16', groupLabel: '第XVI部', groupTitle: '証明の版と検証' };
    }
    return { groupKey: 'part-17', groupLabel: '第XVII部', groupTitle: '素数の問いに帰る' };
  }
  if (kind === 'epilogue') {
    return { groupKey: 'part-17', groupLabel: '第XVII部', groupTitle: '素数の問いに帰る' };
  }
  return { groupKey: 'closing', groupLabel: '巻末', groupTitle: '補遺・参考文献・索引' };
}

export function isTheoremGuidePageId(pageId: string): pageId is TheoremGuidePageId {
  return pageId === 'theorem-map' || pageId === 'theorem-index';
}

function buildBookPages(): BookPageNavItem[] {
  const rawList = chaptersJson as RawChapterMeta[];
  const totalChapters = rawList.filter((c) => c.kind === 'chapter').length;
  let chapterNum = 0;

  const pages: BookPageNavItem[] = [];
  for (const entry of rawList) {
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

    pages.push({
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
    });

    if (entry.id === 'prologue') {
      pages.push({
        id: 'theorem-map',
        kind: 'guide',
        badge: '図',
        label: '定理のつながり',
        groupKey: 'intro',
        groupLabel: '導入',
        groupTitle: '制作の動機と見取り図',
        title: '定理のつながり',
        tocTitle: TOC_TITLES['theorem-map'],
        status: 'ai-reviewed',
        sections: []
      });
    }
  }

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
    groupTitle: '補遺・参考文献・索引',
    title: '参考文献・一次資料一覧',
    tocTitle: TOC_TITLES.bibliography,
    status: 'verified',
    filePath: 'references/bibliography.md',
    sections: PUBLISHED_PAGE_SECTIONS.bibliography ?? []
  });

  pages.push({
    id: 'theorem-index',
    kind: 'guide',
    badge: '索',
    label: '分野別の定理索引',
    groupKey: 'closing',
    groupLabel: '巻末',
    groupTitle: '補遺・参考文献・索引',
    title: '分野別の定理索引',
    tocTitle: TOC_TITLES['theorem-index'],
    status: 'ai-reviewed',
    sections: []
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

  if (isTheoremGuidePageId(pageId)) {
    const promise = import('./../components/TheoremGuide')
      .then((mod) => {
        if (typeof mod.TheoremGuide !== 'function') {
          throw new Error(`Missing TheoremGuide export for "${pageId}"`);
        }
        const content: LoadedBookPageContent = {
          rawMarkdown: '',
          figures: {},
          Guide: mod.TheoremGuide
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

  const exNumMatch = fileNameOnly.match(/^ex(\d+)\.md$/);
  if (exNumMatch) {
    const expectedExPath = `exercises/ex${String(Number(exNumMatch[1])).padStart(2, '0')}.md`;
    const matched = BOOK_PAGES.find((p) => p.exerciseFilePath === expectedExPath);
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
    const found = BOOK_PAGES.find(
      (p) => p.filePath === fileNameOnly || p.filePath?.endsWith(`/${fileNameOnly}`)
    );
    if (found) return { kind: 'internal', pageId: found.id, anchorId: rawAnchor || undefined };
  }

  return { kind: 'internal', pageId: undefined };
}
