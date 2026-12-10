import type { ChapterNavItem } from '../types/content';

/**
 * 全12章構成のナビゲーションデータ（デザイン仕様書 4.B 準拠）。
 * 第2章をプロトタイプ公開章として収録し、他章は段階公開のステータスを表示する。
 */
export const CHAPTERS: ChapterNavItem[] = [
  {
    number: 1,
    id: 'ch01',
    title: '素数の分布とゼータ関数の誕生',
    subtitle: '素数計数関数、対数積分、オイラー積とディリクレ級数の収束領域',
    status: 'draft',
    sections: [
      { id: 'sec-1-1', label: '§1.1', title: '素数の階段と対数積分による近似' },
      { id: 'sec-1-2', label: '§1.2', title: 'オイラー積と素因数分解の一意性' },
      { id: 'sec-1-3', label: '§1.3', title: '収束軸の壁と複素解析への招待' }
    ]
  },
  {
    number: 2,
    id: 'ch02',
    title: 'リーマンの関数等式と完備化ゼータ関数',
    subtitle: 'ガンマ因子・テータ関数の反転公式・臨界帯の鏡像対称性',
    status: 'published',
    sections: [
      { id: 'sec-2-1', label: '§2.1', title: '解析接続の壁と「無限素数」としてのガンマ因子' },
      { id: 'sec-2-2', label: '§2.2', title: 'ヤコビのテータ関数と反転公式' },
      { id: 'sec-2-3', label: '§2.3', title: '完備化ゼータ関数の構成とリーマンの積分表示' },
      { id: 'sec-2-4', label: '§2.4', title: '関数等式の完全証明と自明零点' },
      { id: 'sec-2-5', label: '§2.5', title: '臨界帯と複素平面上の鏡像対称性' }
    ]
  },
  {
    number: 3,
    id: 'ch03',
    title: '零点の配置とアダマール積分解',
    subtitle: '臨界帯の零点個数公式とリーマン予想の厳密な定式化',
    status: 'planned',
    sections: []
  },
  {
    number: 4,
    id: 'ch04',
    title: '平滑化・超関数と明示公式',
    subtitle: 'フーリエ変換・メリン変換が結ぶ素数と零点のスペクトル',
    status: 'planned',
    sections: []
  },
  {
    number: 5,
    id: 'ch05',
    title: '1859年リーマン原論文の完全読解',
    subtitle: '8ページの設計図と、167年間残された課題の所在',
    status: 'planned',
    sections: []
  },
  {
    number: 6,
    id: 'ch06',
    title: '素数定理と古典的解析手法の限界',
    subtitle: '零点不存在領域の証明と「臨界線に届かない壁」',
    status: 'planned',
    sections: []
  },
  {
    number: 7,
    id: 'ch07',
    title: '有限体上の曲線とステパノフ法',
    subtitle: '合同ゼータ関数のリーマン予想を初等的多項式構成で証明する',
    status: 'planned',
    sections: []
  },
  {
    number: 8,
    id: 'ch08',
    title: '重み付き素数和と零点評価への帰着',
    subtitle: '境界の平滑化とディリクレL関数の一般化リーマン予想',
    status: 'planned',
    sections: []
  },
  {
    number: 9,
    id: 'ch09',
    title: '数体における素数の分解と不活性素数',
    subtitle: '虚二次体・CM体とデデキントゼータ関数による舞台設定',
    status: 'planned',
    sections: []
  },
  {
    number: 10,
    id: 'ch10',
    title: 'エルミート格子と総定値ユニタリ群',
    subtitle: '整数上の有限次元保型形式とCMテータ関数の構成',
    status: 'planned',
    sections: []
  },
  {
    number: 11,
    id: 'ch11',
    title: 'テータリフトの連鎖と主要不等式の証明',
    subtitle: 'グラム行列式の上界と下界の衝突によるリーマン予想の完結',
    status: 'planned',
    sections: []
  },
  {
    number: 12,
    id: 'ch12',
    title: '形式検証（Lean）とリーマン予想以降の数学',
    subtitle: 'レヴェント・アルポゲらの形式証明の検証構造と新たな展望',
    status: 'planned',
    sections: []
  }
];
