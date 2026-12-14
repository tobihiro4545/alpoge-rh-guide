import type { SectionNavItem } from '../types/content';

// 節目次用の短縮タイトル
export const SECTION_TOC_TITLES: Record<string, string> = {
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
  'sec-6-4': 'べき級数とリウヴィル',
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
  'sec-9-1': '有理型関数と偏角の原理',
  'sec-9-2': 'ルーシェの定理と恒等式',
  'sec-9-3': '無限積と余接の部分分数',
  'sec-9-4': '正弦関数の無限積',
  'sec-9-5': '演習問題（全4問）',
  'col-09-01': '境界から根を数える',
  'sec-10-1': 'ガンマ関数と極の留数',
  'sec-10-2': '逆数の積とΓの無零点性',
  'sec-10-3': '相補公式と倍数公式',
  'sec-10-4': '演習問題（全4問）',
  'col-10-01': '階乗を補間する',
  'sec-11-1': 'ハンケル路と解析接続',
  'sec-11-2': '負の整数値と自明な零点',
  'sec-11-3': 'ゼータ関数の関数等式',
  'sec-11-4': '演習問題（全4問）',
  'col-11-01': 'オイラーとリーマン',
  'sec-12-1': '複素スターリング公式',
  'sec-12-2': 'イェンセンの公式',
  'sec-12-3': 'アダマール分解定理',
  'sec-12-4': '演習問題（全4問）',
  'col-12-01': 'アダマールと整関数',
  'sec-13-1': '非自明零点の対称性',
  'sec-13-2': 'クシー関数の積表示',
  'sec-13-3': '零点の個数と局所密度',
  'sec-13-4': 'ハーディの関数と予想',
  'sec-13-5': '演習問題（全4問）',
  'col-13-01': 'リーマンの遺稿を読む',
  'sec-bib-a': '古典原典と1859年論文',
  'sec-bib-b': '標準教科書と解析基礎',
  'sec-bib-c': '2026年証明と検証資料'
};

export function stripInlineMathForPlainTitle(text: string): string {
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

export function extractPublishedSections(rawMd: string): SectionNavItem[] {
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
