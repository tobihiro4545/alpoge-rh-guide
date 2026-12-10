import type { MarginNoteItem, PrerequisiteItem, RichSegment } from '../types/content';

const t = (value: string): RichSegment => ({ type: 'text', value });
const m = (tex: string): RichSegment => ({ type: 'math', tex });
const s = (value: string): RichSegment => ({ type: 'strong', value });

export const CHAPTER02_PREREQUISITES: Record<string, PrerequisiteItem[]> = {
  'sec-2-1': [
    {
      id: 'pre-2-1-dirichlet',
      title: 'ゼータ関数のディリクレ級数とオイラー積',
      summary: 'Re(s) > 1 での絶対収束と素数積',
      formulaTex:
        '\\zeta(s) = \\sum_{n=1}^{\\infty} \\frac{1}{n^s} = \\prod_{p\\in\\mathcal{P}} \\left(1 - p^{-s}\\right)^{-1} \\qquad (\\operatorname{Re}(s) > 1)',
      detailParagraphs: [
        [
          t('実部が '),
          m('1'),
          t(' より真に大きい半平面 '),
          m('\\operatorname{Re}(s) > 1'),
          t(' では級数が広義一様絶対収束するため、項の並べ替えや正則な微分・積分が自由に許されます。')
        ],
        [
          t('この収束域では各素数因子 '),
          m('(1 - p^{-s})^{-1}'),
          t(' がゼロにならないため、'),
          m('\\operatorname{Re}(s) > 1'),
          t(' にゼータ関数の零点は一切存在しません。')
        ]
      ],
      sourceRef: {
        chapterId: 'ch01',
        anchorId: 'sec-1-2',
        label: '第1章 §1.2 オイラー積の解説ページへ'
      }
    },
    {
      id: 'pre-2-1-gamma',
      title: 'ガンマ関数の積分定義と極の位置',
      summary: '階乗の解析延長と 0 以下の整数極',
      formulaTex:
        '\\Gamma(z) = \\int_0^{\\infty} e^{-t} t^{z-1}\\,dt \\qquad (\\operatorname{Re}(z) > 0)',
      detailParagraphs: [
        [
          t('部分積分による漸化式 '),
          m('\\Gamma(z + 1) = z\\Gamma(z)'),
          t(' を繰り返し用いることで、ガンマ関数は複素平面全体へ有理型に解析接続されます。')
        ],
        [
          t('特異点は '),
          m('z = 0, -1, -2, \\dots'),
          t(' の '),
          m('1'),
          t(' 位の極のみであり、すべての複素数に対して '),
          m('\\Gamma(z) \\neq 0'),
          t(' が成り立ちます。')
        ]
      ],
      sourceRef: {
        chapterId: 'ch02',
        anchorId: 'def-2-1',
        label: '本章 §2.1 定義 2.1（ガンマ因子）へ'
      }
    },
    {
      id: 'pre-2-1-tonelli',
      title: '正項級数と広義積分の順序交換',
      summary: '無限和と積分を交換するための条件',
      formulaTex:
        '\\sum_{n=1}^{\\infty} \\int_0^{\\infty} \\lvert f_n(u)\\rvert\\,du < \\infty \\implies \\int_0^{\\infty} \\sum_{n=1}^{\\infty} f_n(u)\\,du = \\sum_{n=1}^{\\infty} \\int_0^{\\infty} f_n(u)\\,du',
      detailParagraphs: [
        [
          t('第2章で扱う被積分関数は指数減衰 '),
          m('e^{-\\pi n^2 u}'),
          t(' を含むため、絶対値和の積分が有限であることが容易に確かめられ、和と積分の交換が正当化されます。')
        ]
      ],
      sourceRef: {
        chapterId: 'ch02',
        anchorId: 'calc-2-2',
        label: '本章 §2.2 詳細計算（順序交換の正当化）へ'
      }
    }
  ],
  'sec-2-2': [
    {
      id: 'pre-2-2-fourier',
      title: '標準フーリエ変換とガウス関数の自己双対性',
      summary: '2π を指数肩に置く正規化',
      formulaTex:
        '\\widehat{f}(y) = \\int_{-\\infty}^{\\infty} f(x)e^{-2\\pi i x y}\\,dx,\\qquad f(x)=e^{-\\pi x^2} \\implies \\widehat{f}(y)=e^{-\\pi y^2}',
      detailParagraphs: [
        [
          t('本書ではフーリエ変換の指数に '),
          m('2\\pi'),
          t(' を入れる規約を採用しているため、定数倍なしでガウス関数 '),
          m('e^{-\\pi x^2}'),
          t(' が自分自身のフーリエ変換になります。')
        ],
        [
          t('スケール変換 '),
          m('x \\mapsto \\sqrt{t}\\,x'),
          t(' を行うと、'),
          m('f_t(x) = e^{-\\pi t x^2}'),
          t(' のフーリエ変換は '),
          m('t^{-1/2} e^{-\\pi y^2 / t}'),
          t(' となります。')
        ]
      ],
      sourceRef: {
        chapterId: 'ch04',
        label: '第4章（フーリエ・メリン変換）へ'
      }
    },
    {
      id: 'pre-2-2-poisson',
      title: 'ポアソンの和公式',
      summary: '格子点上の和とフーリエ変換の和の一致',
      formulaTex:
        '\\sum_{n\\in\\mathbb{Z}} f(n) = \\sum_{m\\in\\mathbb{Z}} \\widehat{f}(m)',
      detailParagraphs: [
        [
          t('関数 '),
          m('f'),
          t(' とそのフーリエ変換 '),
          m('\\widehat{f}'),
          t(' がともに無限遠で十分速く減衰するとき、'),
          m('1'),
          t(' 周期化した関数 '),
          m('\\sum_{k\\in\\mathbb{Z}} f(x+k)'),
          t(' をフーリエ級数展開して '),
          m('x = 0'),
          t(' を代入することで得られます。')
        ]
      ],
      sourceRef: {
        chapterId: 'ch02',
        anchorId: 'proof-2-1',
        label: '本章 §2.2 補題 2.1 の証明へ'
      }
    }
  ],
  'sec-2-3': [
    {
      id: 'pre-2-3-theta',
      title: 'テータ関数の反転公式（補題 2.1）',
      summary: '前節で証明した基本対称性',
      formulaTex:
        '\\theta\\!\\left(\\frac{1}{u}\\right) = \\sqrt{u}\\,\\theta(u) \\qquad (u > 0)',
      detailParagraphs: [
        [
          t('区間 '),
          m('(0, 1]'),
          t(' の積分を変数変換 '),
          m('t = 1/u'),
          t(' で '),
          m('[1, \\infty)'),
          t(' へ折り返す際に、この反転公式が積分の核を再利用可能な形へ整えます。')
        ]
      ],
      sourceRef: {
        chapterId: 'ch02',
        anchorId: 'lem-2-1',
        label: '本章 §2.2 補題 2.1（反転公式）へ'
      }
    },
    {
      id: 'pre-2-3-uniform',
      title: 'パラメータ積分の正則性',
      summary: '一様収束が保証する解析接続',
      formulaTex:
        'F(s) = \\int_1^{\\infty} \\phi(u)\\,u^{s/2 - 1}\\,du',
      detailParagraphs: [
        [
          t('被積分関数の絶対値が任意の有界領域上で '),
          m('s'),
          t(' に依らない指数減衰関数 '),
          m('C\\,e^{-\\pi u}'),
          t(' で抑えられるとき、積分 '),
          m('F(s)'),
          t(' は複素平面全体で正則な整関数になります。')
        ]
      ],
      sourceRef: {
        chapterId: 'ch02',
        anchorId: 'proof-2-3',
        label: '本章 §2.4 定理 2.1 の証明へ'
      }
    }
  ],
  'sec-2-4': [
    {
      id: 'pre-2-4-identity',
      title: '解析接続の一意性（一致の定理）',
      summary: '開領域で一致する正則関数は接続先でも一致する',
      detailParagraphs: [
        [
          t('式 (2.6) の右辺が複素平面全体で整関数であり、かつ半平面 '),
          m('\\operatorname{Re}(s) > 1'),
          t(' 上で完備化ゼータ関数 '),
          m('\\xi(s)'),
          t(' と一致するため、右辺こそが全平面への唯一の解析接続を与えます。')
        ]
      ],
      sourceRef: {
        chapterId: 'ch02',
        anchorId: 'lem-2-2',
        label: '本章 §2.3 補題 2.2（対称積分表示）へ'
      }
    },
    {
      id: 'pre-2-4-gamma-pole',
      title: 'Γ(s/2) の極とゼータの自明零点',
      summary: '負の偶数における特異点の打ち消し',
      formulaTex:
        '\\frac{1}{\\Gamma(s/2)} = 0 \\iff \\frac{s}{2} \\in \\{0, -1, -2, \\dots\\}',
      detailParagraphs: [
        [
          t('定理 2.1 で '),
          m('\\xi(s)'),
          t(' が全平面で正則であることが分かると、'),
          m('\\zeta(s)'),
          t(' の表示の分子側に '),
          m('1/\\Gamma(s/2)'),
          t(' が現れるため、'),
          m('s = -2, -4, -6, \\dots'),
          t(' で強制的に '),
          m('\\zeta(s) = 0'),
          t(' となります。')
        ]
      ],
      sourceRef: {
        chapterId: 'ch02',
        anchorId: 'thm-2-1',
        label: '本章 §2.4 定理 2.1（自明零点）へ'
      }
    }
  ],
  'sec-2-5': [
    {
      id: 'pre-2-5-euler-nonvanishing',
      title: 'オイラー積による無零点域',
      summary: 'Re(s) > 1 には零点が存在しない',
      detailParagraphs: [
        [
          m('\\operatorname{Re}(s) > 1'),
          t(' ではゼータ関数が収束する無限積 '),
          m('\\prod_{p\\in\\mathcal{P}} (1 - p^{-s})^{-1}'),
          t(' で書けるため、どの因子もゼロにならず '),
          m('\\zeta(s) \\neq 0'),
          t(' が確定します。')
        ]
      ],
      sourceRef: {
        chapterId: 'ch01',
        anchorId: 'sec-1-2',
        label: '第1章 §1.2 オイラー積の解説ページへ'
      }
    },
    {
      id: 'pre-2-5-schwarz',
      title: '複素共役の対称性（シュワルツの鏡像原理）',
      summary: '実軸上で実数値をとる整関数の対称性',
      formulaTex: '\\xi(\\overline{s}) = \\overline{\\xi(s)}',
      detailParagraphs: [
        [
          t('実軸上で '),
          m('\\xi(\\sigma)'),
          t(' が実数値をとるため、複素共役 '),
          m('\\overline{s}'),
          t(' も零点になり、関数等式 '),
          m('s \\leftrightarrow 1 - s'),
          t(' と合わせて原則として '),
          m('4'),
          t(' つ組の対称性が生じます。')
        ]
      ],
      sourceRef: {
        chapterId: 'ch02',
        anchorId: 'fig-2-1',
        label: '本章 §2.5 図 2.1（4つ組対称性）へ'
      }
    }
  ]
};

export const CHAPTER02_MARGIN_NOTES: MarginNoteItem[] = [
  {
    id: 'mn-2-1',
    anchorId: 'anchor-mn-2-1',
    markerNumber: 1,
    category: 'intuition',
    categoryLabel: '直感的イメージ',
    title: 'なぜガンマ因子を「無限素数」と呼ぶのか',
    paragraphs: [
      [
        t('ゼータ関数を素数の積 '),
        m('\\prod_{p\\in\\mathcal{P}} (1 - p^{-s})^{-1}'),
        t(' だけで眺めていると、非対称な式に見えます。ところが実数直線上の解析から生まれる因子 '),
        m('\\pi^{-s/2}\\Gamma(s/2)'),
        t(' を掛けた瞬間に鏡の対称性が閉じます。')
      ],
      [
        t('現代の数論では、各素数 '),
        m('p'),
        t(' の世界と実数の世界（'),
        m('\\infty'),
        t(' に対応する場）を対等に扱うため、この因子を'),
        s('「無限素数のオイラー因子」'),
        t('と位置づけます。')
      ]
    ]
  },
  {
    id: 'mn-2-2',
    anchorId: 'anchor-mn-2-2',
    markerNumber: 2,
    category: 'figure',
    categoryLabel: '補助図解',
    title: '反転 u ↦ 1/u がつくる「両端の急減衰」',
    paragraphs: [
      [
        t('元の積分は '),
        m('u \\to 0^{+}'),
        t(' で '),
        m('\\theta(u) - 1'),
        t(' が '),
        m('u^{-1/2}'),
        t(' の速さで発散し、そのままでは '),
        m('\\operatorname{Re}(s) \\le 1'),
        t(' で収束しません。しかし '),
        m('(0, 1]'),
        t(' だけを '),
        m('u \\mapsto 1/u'),
        t(' で '),
        m('[1, \\infty)'),
        t(' へ折り返すと、発散の核が穏やかな指数減衰へ姿を変えます。')
      ]
    ],
    hasThetaInversionFigure: true
  },
  {
    id: 'mn-2-3',
    anchorId: 'anchor-mn-2-3',
    markerNumber: 3,
    category: 'history',
    categoryLabel: '歴史的余白コラム',
    title: 'オイラーの発散級数とリーマン1859年の8ページ',
    paragraphs: [
      [
        t('リーマンより 110 年前の 1749 年、レオンハルト・オイラーは '),
        m('1 - 2 + 3 - 4 + \\cdots'),
        t(' のような発散級数の大胆な総和計算から、関数等式に等価な関係式をすでに予見していました。')
      ],
      [
        t('厳密な証明は 1859 年のリーマンによるわずか 8 ページの論文まで待たねばならず、リーマンはその論文の中でハンケル積分を使う方法とこのテータ関数を使う方法の 2 通りを示しています。')
      ]
    ]
  },
  {
    id: 'mn-2-4',
    anchorId: 'anchor-mn-2-4',
    markerNumber: 4,
    category: 'foreshadowing',
    categoryLabel: '後の章への伏線',
    title: '1859年のテータ関数から2026年のテータリフトへ',
    paragraphs: [
      [
        t('ここで登場した「整数格子 '),
        m('\\mathbb{Z}'),
        t(' 上のガウス和の反転（テータ関数）」という仕組みは、決して第 2 章限りの技巧ではありません。')
      ],
      [
        t('後半（第 10 章〜第 12 章）で学ぶレヴェント・アルポゲ（Levent Alpöge）らの証明では、虚二次体・CM 体上の高次元エルミート格子におけるテータ関数と'),
        s('「テータリフトの連鎖」'),
        t('へと一般化され、リーマン予想の証明を完結させる決定的な役割を果たします。')
      ]
    ]
  }
];
