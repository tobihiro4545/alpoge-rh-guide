import type { PrerequisiteItem, RichSegment, SupplementItem } from '../types/content';

const t = (value: string): RichSegment => ({ type: 'text', value });
const m = (tex: string): RichSegment => ({ type: 'math', tex });
const s = (value: string): RichSegment => ({ type: 'strong', value });

export const CHAPTER02_PREREQUISITES: PrerequisiteItem[] = [
  {
    id: 'pre-2-1-dirichlet',
    sectionId: 'sec-2-1',
    sectionLabel: '§2.1',
    title: 'ゼータ関数のディリクレ級数とオイラー積',
    summary: '1 < Re(s) での絶対収束と素数積',
    formulaTex:
      '\\zeta(s) = \\sum_{n=1}^{\\infty} \\frac{1}{n^s} = \\prod_{p\\in\\mathcal{P}} \\left(1 - p^{-s}\\right)^{-1} \\qquad (1 < \\operatorname{Re}(s))',
    detailParagraphs: [
      [
        t('実部が '),
        m('1'),
        t(' より真に大きい半平面 '),
        m('1 < \\operatorname{Re}(s)'),
        t(' では級数が広義一様絶対収束するため、項の並べ替えや正則な微分・積分が自由に許されます。')
      ],
      [
        t('この収束域では各素数因子 '),
        m('(1 - p^{-s})^{-1}'),
        t(' がゼロにならないため、'),
        m('1 < \\operatorname{Re}(s)'),
        t(' にはゼータ関数の零点が一切存在しません。')
      ]
    ]
  },
  {
    id: 'pre-2-1-gamma',
    sectionId: 'sec-2-1',
    sectionLabel: '§2.1',
    title: 'ガンマ関数の積分定義と極の位置',
    summary: '階乗の解析延長と 0 以下の整数極',
    formulaTex:
      '\\Gamma(z) = \\int_0^{\\infty} e^{-t} t^{z-1}\\,dt \\qquad (0 < \\operatorname{Re}(z))',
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
    ]
  },
  {
    id: 'pre-2-2-fourier',
    sectionId: 'sec-2-2',
    sectionLabel: '§2.2',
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
    ]
  },
  {
    id: 'pre-2-2-poisson',
    sectionId: 'sec-2-2',
    sectionLabel: '§2.2',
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
    ]
  },
  {
    id: 'pre-2-3-uniform',
    sectionId: 'sec-2-3',
    sectionLabel: '§2.3〜§2.4',
    title: 'パラメータ積分の正則性と一致の定理',
    summary: '一様収束が保証する全平面解析接続',
    formulaTex:
      'F(s) = \\int_1^{\\infty} \\phi(u)\\,u^{s/2 - 1}\\,du',
    detailParagraphs: [
      [
        t('被積分関数の絶対値が任意の有界領域上で '),
        m('s'),
        t(' に依らない可積分関数 '),
        m('C\\,e^{-\\pi u}'),
        t(' で抑えられるとき、積分 '),
        m('F(s)'),
        t(' は複素平面全体で正則な整関数になります。')
      ],
      [
        t('開集合 '),
        m('1 < \\operatorname{Re}(s)'),
        t(' 上で元の定義と一致すれば、一致の定理により全平面への解析接続は一意に確定します。')
      ]
    ]
  },
  {
    id: 'pre-2-5-schwarz',
    sectionId: 'sec-2-5',
    sectionLabel: '§2.5',
    title: 'シュワルツの鏡像原理と 4 つ組対称性',
    summary: '実軸上の実数値性から生まれる複素共役の対称性',
    formulaTex:
      '\\xi(\\overline{s}) = \\overline{\\xi(s)}',
    detailParagraphs: [
      [
        t('実軸上で '),
        m('\\xi(\\sigma)'),
        t(' が実数値をとるため、複素共役をとった点 '),
        m('\\overline{s}'),
        t(' でも '),
        m('\\xi(\\overline{s}) = \\overline{\\xi(s)}'),
        t(' が成り立ちます。関数等式 '),
        m('\\xi(s) = \\xi(1-s)'),
        t(' と合わせると、臨界線から外れた零点は '),
        m('4'),
        t(' つ組で現れます。')
      ]
    ]
  }
];

export const CHAPTER02_SUPPLEMENTS: SupplementItem[] = [
  {
    id: 'note-infinite-prime',
    sectionId: 'sec-2-1',
    badge: '注 1',
    category: 'intuition',
    categoryLabel: '直感的イメージ',
    title: 'なぜガンマ因子を「無限素数」と呼ぶのか',
    blocks: [
      {
        kind: 'paragraph',
        segments: [
          t('ゼータ関数を素数の積 '),
          m('\\prod_{p\\in\\mathcal{P}} (1 - p^{-s})^{-1}'),
          t(' だけで眺めていると、'),
          m('s'),
          t(' と '),
          m('1 - s'),
          t(' を結ぶ対称性は見えません。ところが、実数直線上の解析から生まれる因子 '),
          m('\\pi^{-s/2}\\Gamma(s/2)'),
          t(' を掛けた瞬間に、鏡の対称性がぴたりと閉じます。')
        ]
      },
      {
        kind: 'paragraph',
        segments: [
          t('現代の数論では、各素数 '),
          m('p'),
          t(' に対応する '),
          m('p'),
          t(' 進世界と、実数 '),
          m('\\mathbb{R}'),
          t(' の世界（'),
          m('\\infty'),
          t(' の場）を対等な「素点」として扱い、このガンマ因子を'),
          s('無限素数に対応するオイラー因子'),
          t('と位置づけます。')
        ]
      }
    ]
  },
  {
    id: 'calc-2-1',
    sectionId: 'sec-2-1',
    badge: '計算補足 1',
    category: 'calculation',
    categoryLabel: '詳細計算',
    title: '式 (2.1) の変数変換を一行ずつ追う',
    blocks: [
      {
        kind: 'paragraph',
        segments: [
          t('ガンマ関数の定義 '),
          m('\\Gamma(z) = \\int_0^{\\infty} e^{-t} t^{z-1}\\,dt'),
          t('（'),
          m('0 < \\operatorname{Re}(z)'),
          t('）において '),
          m('z = \\frac{s}{2}'),
          t(' とおき、変数変換 '),
          m('t = \\pi n^2 u'),
          t('（'),
          m('dt = \\pi n^2\\,du'),
          t('）を施します。')
        ]
      },
      {
        kind: 'math',
        tex: '\\begin{aligned}\n\\Gamma\\!\\left(\\frac{s}{2}\\right) &= \\int_0^{\\infty} e^{-t}\\,t^{\\frac{s}{2}-1}\\,dt \\\\\n&= \\int_0^{\\infty} e^{-\\pi n^2 u}\\,\\bigl(\\pi n^2 u\\bigr)^{\\frac{s}{2}-1}\\cdot \\pi n^2\\,du \\\\\n&= \\pi^{s/2}\\,n^s \\int_0^{\\infty} e^{-\\pi n^2 u}\\,u^{\\frac{s}{2}-1}\\,du.\n\\end{aligned}'
      },
      {
        kind: 'paragraph',
        segments: [
          t('両辺をゼロでない '),
          m('\\pi^{s/2} n^s'),
          t(' で割れば、直ちに式 (2.1) を得ます。')
        ]
      }
    ]
  },
  {
    id: 'note-theta-inversion',
    sectionId: 'sec-2-2',
    badge: '注 2',
    category: 'intuition',
    categoryLabel: '視覚的意味',
    title: '反転 u ↦ 1/u がつくる「両端の急減衰」',
    blocks: [
      {
        kind: 'paragraph',
        segments: [
          t('式 (2.2) の積分では、'),
          m('u \\to 0^{+}'),
          t(' のとき '),
          m('\\theta(u) - 1'),
          t(' が '),
          m('u^{-1/2}'),
          t(' の速さで発散するため、'),
          m('\\operatorname{Re}(s) \\le 1'),
          t(' ではそのまま積分が収束しません。')
        ]
      },
      {
        kind: 'paragraph',
        segments: [
          t('しかし区間 '),
          m('(0, 1]'),
          t(' だけを '),
          m('u \\mapsto 1/u'),
          t(' で '),
          m('[1, \\infty)'),
          t(' へ折り返すと、発散の原因が境界項 '),
          m('1/(s-1) - 1/s'),
          t(' として分離され、残りの積分は '),
          m('e^{-\\pi u}'),
          t(' で急減少するため全平面で収束します（「対話図解」タブの図 2.1 も参照）。')
        ]
      }
    ]
  },
  {
    id: 'calc-2-2',
    sectionId: 'sec-2-2',
    badge: '計算補足 2',
    category: 'calculation',
    categoryLabel: '詳細計算',
    title: '式 (2.2) の無限和と積分の順序交換',
    blocks: [
      {
        kind: 'paragraph',
        segments: [
          m('1 < \\sigma := \\operatorname{Re}(s)'),
          t(' とし、各項の絶対値をとって和と積分を計算します。')
        ]
      },
      {
        kind: 'math',
        tex: '\\sum_{n=1}^{\\infty} \\int_0^{\\infty} \\bigl\\lvert e^{-\\pi n^2 u} u^{\\frac{s}{2}-1} \\bigr\\rvert\\,du = \\sum_{n=1}^{\\infty} \\int_0^{\\infty} e^{-\\pi n^2 u} u^{\\frac{\\sigma}{2}-1}\\,du = \\pi^{-\\sigma/2}\\Gamma\\!\\left(\\frac{\\sigma}{2}\\right)\\sum_{n=1}^{\\infty} n^{-\\sigma} < \\infty.'
      },
      {
        kind: 'paragraph',
        segments: [
          t('絶対値和の積分が有限となるため、広義積分の優収束定理（または非負単調収束性を用いた評価）によって無限和と広義積分を安全に交換できます。')
        ]
      }
    ]
  },
  {
    id: 'note-euler-riemann',
    sectionId: 'sec-2-3',
    badge: '注 3',
    category: 'history',
    categoryLabel: '歴史的余白コラム',
    title: '1749年オイラーの発散級数と1859年リーマン論文',
    blocks: [
      {
        kind: 'paragraph',
        segments: [
          t('リーマンより 110 年前の 1749 年、レオンハルト・オイラーは '),
          m('1 - 2 + 3 - 4 + \\cdots'),
          t(' のような発散級数の大胆な総和計算から、ゼータ関数の関数等式に等価な関係式をすでに予見していました。')
        ]
      },
      {
        kind: 'paragraph',
        segments: [
          t('しかし厳密な証明は 1859 年のリーマンによるわずか 8 ページの原論文まで待たねばなりませんでした。リーマンは同じ論文の中で、複素周回積分（ハンケル路）を使う方法と、このテータ関数を使う方法の 2 通りを示しています。')
        ]
      }
    ]
  },
  {
    id: 'calc-2-3',
    sectionId: 'sec-2-3',
    badge: '計算補足 3',
    category: 'calculation',
    categoryLabel: '詳細計算',
    title: '境界項 (√u − 1)/2 の積分と定数 1/2 の出現',
    blocks: [
      {
        kind: 'paragraph',
        segments: [
          m('1 < \\operatorname{Re}(s)'),
          t(' のもとで '),
          m('\\operatorname{Re}((1-s)/2) < 0'),
          t(' かつ '),
          m('\\operatorname{Re}(-s/2) < -\\frac{1}{2}'),
          t(' であるため、'),
          m('u \\to \\infty'),
          t(' の境界項は '),
          m('0'),
          t(' に消えます。')
        ]
      },
      {
        kind: 'math',
        tex: '\\begin{aligned}\n\\int_1^{\\infty} \\frac{\\sqrt{u} - 1}{2}\\,u^{-\\frac{s}{2}-1}\\,du &= \\frac{1}{2}\\int_1^{\\infty} \\left(u^{-\\frac{s+1}{2}} - u^{-\\frac{s}{2}-1}\\right)du \\\\\n&= \\frac{1}{2}\\left[\\frac{u^{\\frac{1-s}{2}}}{\\frac{1-s}{2}} - \\frac{u^{-\\frac{s}{2}}}{-\\frac{s}{2}}\\right]_1^{\\infty} = \\frac{1}{s - 1} - \\frac{1}{s}.\n\\end{aligned}'
      },
      {
        kind: 'paragraph',
        segments: [
          t('両辺に因子 '),
          m('\\frac{1}{2}s(s - 1)'),
          t(' を掛けると、極を持つ分数が互いに相殺して定数になります：')
        ]
      },
      {
        kind: 'math',
        tex: '\\frac{1}{2}s(s - 1)\\left(\\frac{1}{s - 1} - \\frac{1}{s}\\right) = \\frac{s}{2} - \\frac{s - 1}{2} = \\frac{1}{2}.'
      }
    ]
  },
  {
    id: 'note-alpoge-foreshadow',
    sectionId: 'sec-2-4',
    badge: '注 4',
    category: 'foreshadowing',
    categoryLabel: '後の章への伏線',
    title: '1859年のテータ関数から2026年のテータリフトへ',
    blocks: [
      {
        kind: 'paragraph',
        segments: [
          t('ここで関数等式を生み出した「整数格子 '),
          m('\\mathbb{Z}'),
          t(' 上のガウス和（テータ関数）」は、第 2 章限りの計算技巧ではありません。')
        ]
      },
      {
        kind: 'paragraph',
        segments: [
          t('後半（第 10 章〜第 12 章）で学ぶレヴェント・アルポゲ（Levent Alpöge）らの証明では、虚二次体・CM 体上の高次元エルミート格子におけるテータ関数と'),
          s('「テータリフトの連鎖」'),
          t('へと発展し、そのグラム行列式の評価がリーマン予想の証明を完結させる決定的な役割を果たします。')
        ]
      }
    ]
  }
];
