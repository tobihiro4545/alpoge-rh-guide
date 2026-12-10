import type { ChapterNavItem } from '../types/content';

/**
 * 全12章構成（第I部〜第V部）のナビゲーションデータ。
 * 正式タイトル (title) に加え、左目次で改行せず1行で収まる tocTitle を持つ。
 */
export const CHAPTERS: ChapterNavItem[] = [
  {
    number: 1,
    id: 'ch01',
    partNumber: 'I',
    partTitle: '素数の階段とゼータの誕生',
    title: '素数の分布とゼータ関数の誕生',
    tocTitle: '素数の分布とゼータの誕生',
    subtitle: '素数計数関数、対数積分、オイラー積とディリクレ級数の収束領域',
    status: 'draft',
    sections: [
      { id: 'sec-1-1', label: '1.1', title: '素数の階段と対数積分による近似', tocTitle: '素数の階段と対数積分' },
      { id: 'sec-1-2', label: '1.2', title: 'オイラー積と素因数分解の一意性', tocTitle: 'オイラー積と素因数分解' },
      { id: 'sec-1-3', label: '1.3', title: '収束軸の壁と複素解析への招待', tocTitle: '収束軸の壁と複素解析' }
    ]
  },
  {
    number: 2,
    id: 'ch02',
    partNumber: 'II',
    partTitle: '複素平面と関数等式・零点',
    title: 'リーマンの関数等式と完備化ゼータ関数',
    tocTitle: '関数等式と完備化ゼータ関数',
    subtitle: 'ガンマ因子・テータ関数の反転公式・臨界帯の鏡像対称性',
    status: 'published',
    sections: [
      {
        id: 'sec-2-1',
        label: '2.1',
        title: '解析接続の壁と「無限素数」としてのガンマ因子',
        tocTitle: 'ガンマ因子と無限素数'
      },
      {
        id: 'sec-2-2',
        label: '2.2',
        title: 'ヤコビのテータ関数と反転公式',
        tocTitle: 'テータ関数と反転公式'
      },
      {
        id: 'sec-2-3',
        label: '2.3',
        title: '完備化ゼータ関数の構成とリーマンの積分表示',
        tocTitle: '完備化ゼータの積分表示'
      },
      {
        id: 'sec-2-4',
        label: '2.4',
        title: '関数等式の完全証明と自明零点',
        tocTitle: '関数等式の証明と自明零点'
      },
      {
        id: 'sec-2-5',
        label: '2.5',
        title: '臨界帯と複素平面上の鏡像対称性',
        tocTitle: '臨界帯と鏡像対称性'
      }
    ]
  },
  {
    number: 3,
    id: 'ch03',
    partNumber: 'II',
    partTitle: '複素平面と関数等式・零点',
    title: '零点の配置とアダマール積分解',
    tocTitle: '零点の配置とアダマール積',
    subtitle: '臨界帯の零点個数公式とリーマン予想の厳密な定式化',
    status: 'planned',
    sections: []
  },
  {
    number: 4,
    id: 'ch04',
    partNumber: 'III',
    partTitle: '明示公式と1859年原論文',
    title: '平滑化・超関数と明示公式',
    tocTitle: '平滑化・超関数と明示公式',
    subtitle: 'フーリエ変換・メリン変換が結ぶ素数と零点のスペクトル',
    status: 'planned',
    sections: []
  },
  {
    number: 5,
    id: 'ch05',
    partNumber: 'III',
    partTitle: '明示公式と1859年原論文',
    title: '1859年リーマン原論文の完全読解',
    tocTitle: 'リーマン原論文の完全読解',
    subtitle: '8ページの設計図と、167年間残された課題の所在',
    status: 'planned',
    sections: []
  },
  {
    number: 6,
    id: 'ch06',
    partNumber: 'III',
    partTitle: '明示公式と1859年原論文',
    title: '素数定理と古典的解析手法の限界',
    tocTitle: '素数定理と古典的手法の壁',
    subtitle: '零点不存在領域の証明と「臨界線に届かない壁」',
    status: 'planned',
    sections: []
  },
  {
    number: 7,
    id: 'ch07',
    partNumber: 'IV',
    partTitle: '有限体とステパノフ法',
    title: '有限体上の曲線とステパノフ法',
    tocTitle: '有限体の曲線とステパノフ法',
    subtitle: '合同ゼータ関数のリーマン予想を初等的多項式構成で証明する',
    status: 'planned',
    sections: []
  },
  {
    number: 8,
    id: 'ch08',
    partNumber: 'IV',
    partTitle: '有限体とステパノフ法',
    title: '重み付き素数和と零点評価への帰着',
    tocTitle: '重み付き素数和と零点帰着',
    subtitle: '境界の平滑化とディリクレL関数の一般化リーマン予想',
    status: 'planned',
    sections: []
  },
  {
    number: 9,
    id: 'ch09',
    partNumber: 'V',
    partTitle: '2026年の証明と形式検証',
    title: '数体の素数分解と不活性素数',
    tocTitle: '数体の素数分解と不活性素数',
    subtitle: '虚二次体・CM体とデデキントゼータ関数による舞台設定',
    status: 'planned',
    sections: []
  },
  {
    number: 10,
    id: 'ch10',
    partNumber: 'V',
    partTitle: '2026年の証明と形式検証',
    title: 'エルミート格子と総定値ユニタリ群',
    tocTitle: 'エルミート格子とユニタリ群',
    subtitle: '整数上の有限次元保型形式とCMテータ関数の構成',
    status: 'planned',
    sections: []
  },
  {
    number: 11,
    id: 'ch11',
    partNumber: 'V',
    partTitle: '2026年の証明と形式検証',
    title: 'テータリフトの連鎖と主要不等式の証明',
    tocTitle: 'テータリフトと主要不等式',
    subtitle: 'グラム行列式の上界と下界の衝突によるリーマン予想の完結',
    status: 'planned',
    sections: []
  },
  {
    number: 12,
    id: 'ch12',
    partNumber: 'V',
    partTitle: '2026年の証明と形式検証',
    title: '形式検証（Lean）とリーマン予想以降の数学',
    tocTitle: '形式検証とその先の数学',
    subtitle: 'レヴェント・アルポゲらの形式証明の検証構造と新たな展望',
    status: 'planned',
    sections: []
  }
];
