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
  'sec-9-1': '有理型関数と局所構造',
  'sec-9-2': '偏角の原理と零点の計数',
  'sec-9-3': 'ルーシェの定理と安定性',
  'sec-9-4': '演習問題（全4問）',
  'col-09-01': '境界から根を数える',
  'sec-10-1': '無限積の収束と対数の橋',
  'sec-10-2': '余接の部分分数展開',
  'sec-10-3': '正弦の無限積とバーゼル',
  'sec-10-4': '演習問題（全4問）',
  'col-10-01': 'オイラーからワイエルシュトラス',
  'sec-11-1': 'ガンマ関数と極の留数',
  'sec-11-2': '逆数の積とΓの無零点性',
  'sec-11-3': '相補公式と倍数公式',
  'sec-11-4': '演習問題（全4問）',
  'col-11-01': '階乗を補間する',
  'sec-12-1': 'メリン積分とハンケル路',
  'sec-12-2': 'ゼータの全平面有理型接続',
  'sec-12-3': '負の整数値と自明零点',
  'sec-12-4': '演習問題（全4問）',
  'col-12-01': 'ハンケル路と発散級数',
  'sec-13-1': '非対称形関数等式の導出',
  'sec-13-2': '完備化クシー関数と対称性',
  'sec-13-3': '有限素数と無限素点の調和',
  'sec-13-4': '演習問題（全4問）',
  'col-13-01': 'オイラーの予見とリーマン',
  'sec-14-1': '対数ガンマと和公式',
  'sec-14-2': '複素スターリング公式',
  'sec-14-3': 'ブラシュケ因子とイェンセン',
  'sec-14-4': '演習問題（全4問）',
  'col-14-01': 'スターリングと平衡式',
  'sec-15-1': 'ボレル＝カラテオドリ評価',
  'sec-15-2': '整関数の位数と標準積',
  'sec-15-3': 'アダマール分解と対数微分',
  'sec-15-4': '演習問題（全4問）',
  'col-15-01': '多項式因数分解の無限化',
  'sec-16-1': '非自明零点の4つ組対称性',
  'sec-16-2': 'クシー関数の積と部分分数',
  'sec-16-3': '零点の個数と局所密度',
  'sec-16-4': 'ハーディの関数と予想',
  'sec-16-5': '演習問題（全4問）',
  'col-16-01': 'リーマンの遺稿を読む',
  'sec-17-1': '広義積分の極限交換と微分',
  'sec-17-2': 'フビニ型積分順序交換',
  'sec-17-3': 'シュワルツ空間と双対性',
  'sec-17-4': '演習問題（全4問）',
  'col-17-01': '無限積分とシュワルツ空間',
  'sec-18-1': 'ガウス関数の自己双対性',
  'sec-18-2': '近似単位元とフーリエ反転',
  'sec-18-3': '内積とL²ノルムの保存',
  'sec-18-4': '演習問題（全4問）',
  'col-18-01': 'フーリエと熱伝導論文',
  'sec-19-1': 'フーリエ級数と中点収束',
  'sec-19-2': '周期化とポアソン和公式',
  'sec-19-3': 'テータ関数と反転対称性',
  'sec-19-4': '演習問題（全4問）',
  'col-19-01': 'ディリクレとヤコビの軌跡',
  'sec-20-1': 'メリン反転とパーセバル',
  'sec-20-2': 'バンプ関数と対称軟化子',
  'sec-20-3': '平滑化素数和とペロン表示',
  'sec-20-4': '演習問題（全4問）',
  'col-20-01': 'メリン変換と平滑化技法',
  'sec-21-1': 'シュワルツ超関数とデルタ',
  'sec-21-2': '緩増加超関数と素数階段',
  'sec-21-3': 'ヴェイユ型平滑化明示公式',
  'sec-21-4': '演習問題（全4問）',
  'col-21-01': 'シュワルツとヴェイユ論文',
  'sec-22-1': '打ち切りペロン公式の証明',
  'sec-22-2': '零点回避と水平路の評価',
  'sec-22-3': '打ち切り明示公式の導出',
  'sec-22-4': '演習問題（全4問）',
  'col-22-01': 'ペロンとランダウの系譜',
  'sec-23-1': '自明零点の和と原点定数',
  'sec-23-2': '明示公式と条件収束の本質',
  'sec-23-3': '零点波形のスペクトル解剖',
  'sec-23-4': '演習問題（全4問）',
  'col-23-01': 'フォン・マンゴルトの証明',
  'sec-24-1': '原論文と現代記号の対照表',
  'sec-24-2': 'テータ変換による第2証明',
  'sec-24-3': 'リーマンの明示公式とR(x)',
  'sec-24-4': '原論文の総括と167年の課題',
  'sec-24-5': '演習問題（全4問）',
  'col-24-01': '1859年論文と遺稿の発掘',
  'sec-25-1': '実部1の直線と無零点領域',
  'sec-25-2': '誤差項付き素数定理の証明',
  'sec-25-3': '条件付き評価と古典法の壁',
  'sec-25-4': '演習問題（全4問）',
  'col-25-01': '1896年の奇跡とメルテンス',
  'sec-26-1': '環とイデアル',
  'sec-26-2': '準同型と分数体',
  'sec-26-3': '多項式の割り算と根',
  'sec-26-4': '既約性と一意分解',
  'sec-26-5': '標数と分解体',
  'sec-26-6': '乗法群の巡回性',
  'sec-26-7': '有限体の存在と一意性',
  'sec-26-8': '演習問題（全4問）',
  'col-26-01': 'ガロアとムーアの有限体',
  'sec-27-1': 'p乗とq乗の写像',
  'sec-27-2': '固定体と既約分解',
  'sec-27-3': '多項式環のゼータ関数',
  'sec-27-4': '既約多項式を数える',
  'sec-27-5': '無限遠点と関数等式',
  'sec-27-6': '数体と関数体の対応',
  'sec-27-7': '演習問題（全4問）',
  'col-27-01': 'アルティンと関数体のゼータ',
  'sec-28-1': '射影モデルと無限遠点',
  'sec-28-2': '有理点と合同ゼータ',
  'sec-28-3': '分子多項式と逆根',
  'sec-28-4': '平方根誤差との同値',
  'sec-28-5': '演習問題（全4問）',
  'col-28-01': 'ヴェイユの獄中書簡',
  'sec-29-1': '二次指標と平方元',
  'sec-29-2': '有理点と二次ひねり',
  'sec-29-3': 'ハッセ微分の基本法則',
  'sec-29-4': '有理関数の展開',
  'sec-29-5': '重複度と次数の評価',
  'sec-29-6': '演習問題（全4問）',
  'col-29-01': 'ハッセとタイヒミュラー',
  'sec-30-1': '符号ごとの補助多項式',
  'sec-30-2': '方程式の本数',
  'sec-30-3': '単根での展開と非零性',
  'sec-30-4': '指標和の平方根評価',
  'sec-30-5': '拡大体と鋭い境界',
  'sec-30-6': '演習問題（全4問）',
  'col-30-01': 'ステパノフとボンビエリ',
  'sec-31-1': '収束軸とランダウの定理',
  'sec-31-2': '零点が強制する振動',
  'sec-31-3': '平滑化素数冪和',
  'sec-31-4': '長い窓と積分の集中',
  'sec-31-5': '長い窓と無零点性',
  'sec-31-6': '演習問題（全4問）',
  'col-31-01': 'ランダウとリトルウッド',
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
