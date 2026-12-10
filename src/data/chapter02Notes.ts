import type { MarginNoteItem, PrerequisiteItem } from '../types/content';

export const CHAPTER02_PREREQUISITES: Record<string, PrerequisiteItem[]> = {
  'sec-2-1': [
    {
      id: 'pre-2-1-dirichlet',
      title: 'ゼータ関数のディリクレ級数とオイラー積',
      summary: 'Re(s) > 1 での絶対収束と素数積',
      formulaTex:
        '\\zeta(s) = \\sum_{n=1}^{\\infty} \\frac{1}{n^s} = \\prod_{p\\in\\mathcal{P}} \\left(1 - p^{-s}\\right)^{-1} \\qquad (1 < \\operatorname{Re}(s))',
      detailParagraphs: [
        '実部が 1 より真に大きい半平面では級数が広義一様絶対収束するため、項の並べ替えや正則な微分・積分が自由に許されます。',
        'この絶対収束域では各項 (1 - p^{-s})^{-1} がゼロにならないため、1 < Re(s) にゼータ関数の零点は一切存在しません。'
      ]
    },
    {
      id: 'pre-2-1-gamma',
      title: 'ガンマ関数の積分定義と極の位置',
      summary: '階乗の解析延長と 0 以下の整数極',
      formulaTex:
        '\\Gamma(z) = \\int_0^{\\infty} e^{-t} t^{z-1}\\,dt \\qquad (0 < \\operatorname{Re}(z))',
      detailParagraphs: [
        '部分積分による漸化式 Γ(z + 1) = z Γ(z) を繰り返し用いることで、ガンマ関数は複素平面全体へ有理型に解析接続されます。',
        '特異点は z = 0, -1, -2, ... の 1 位の極のみであり、すべての複素数に対して Γ(z) ≠ 0 が成り立ちます。'
      ]
    },
    {
      id: 'pre-2-1-tonelli',
      title: '正項級数と広義積分の順序交換',
      summary: '無限和と積分を交換するための条件',
      formulaTex:
        '\\sum_{n=1}^{\\infty} \\int_1^{\\infty} \\lvert f_n(u)\\rvert\\,du < \\infty \\implies \\int_1^{\\infty} \\sum_{n=1}^{\\infty} f_n(u)\\,du = \\sum_{n=1}^{\\infty} \\int_1^{\\infty} f_n(u)\\,du',
      detailParagraphs: [
        '本書では第2章の段階で指数減衰 e^{-π n^2 u} を扱うため、絶対値の積分和が有限であること（ワイエルシュトラスの M 判定法および広義積分の優収束条件）が容易に確かめられます。'
      ]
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
        '本書ではフーリエ変換の指数に 2π を入れる規約を採用しているため、正規化定数なしでガウス関数 e^{-π x^2} が自分自身のフーリエ変換になります。',
        'スケール変換 x ↦ √t · x を行うと、f_t(x) = e^{-π t x^2} のフーリエ変換は t^{-1/2} e^{-π y^2 / t} となります。'
      ]
    },
    {
      id: 'pre-2-2-poisson',
      title: 'ポアソンの和公式',
      summary: '格子点上の和とフーリエ変換の和の一致',
      formulaTex:
        '\\sum_{n\\in\\mathbb{Z}} f(n) = \\sum_{m\\in\\mathbb{Z}} \\widehat{f}(m)',
      detailParagraphs: [
        '関数 f とそのフーリエ変換がともに無限遠で十分速く減衰するとき（ガウス関数では成り立ちます）、1 周期化した関数 ∑_{k∈ℤ} f(x + k) をフーリエ級数展開して x = 0 を代入することで得られます。'
      ]
    }
  ],
  'sec-2-3': [
    {
      id: 'pre-2-3-theta',
      title: 'テータ関数の反転公式（補題 2.1）',
      summary: '前節で証明したばかりの基本対称性',
      formulaTex:
        '\\theta\\!\\left(\\frac{1}{u}\\right) = \\sqrt{u}\\,\\theta(u) \\qquad (0 < u)',
      detailParagraphs: [
        '区間 (0, 1] の積分を変数変換 t = 1/u で [1, ∞) へ折り返す際に、この反転公式が積分の核をそのまま再利用可能な形へ整えてくれます。'
      ]
    },
    {
      id: 'pre-2-3-uniform',
      title: 'パラメータを含む広義積分の正則性',
      summary: '一様収束が保証する解析接続',
      formulaTex:
        'F(s) = \\int_1^{\\infty} \\phi(u)\\,u^{s/2 - 1}\\,du',
      detailParagraphs: [
        '被積分関数の絶対値が任意のコンパクト集合上で指数減衰関数 C · e^{-π u} に抑えられるとき、積分 F(s) は複素平面全体で微分可能（すなわち整関数）になります。'
      ]
    }
  ],
  'sec-2-4': [
    {
      id: 'pre-2-4-identity',
      title: '解析接続の一意性（一致の定理）',
      summary: '開領域で一致する正則関数は接続先でも一致する',
      detailParagraphs: [
        '式 (2.6) の右辺が複素平面全体で整関数であり、かつ半平面 1 < Re(s) 上で左辺の完備化ゼータ関数 ξ(s) と一致するため、右辺こそが ξ(s) の全平面への唯一の解析接続を与えます。'
      ]
    },
    {
      id: 'pre-2-4-gamma-pole',
      title: 'Γ(s/2) の極とゼータの自明零点',
      summary: '負の偶数における特異点の打ち消し',
      formulaTex:
        '\\frac{1}{\\Gamma(s/2)} = 0 \\iff \\frac{s}{2} \\in \\{0, -1, -2, \\dots\\}',
      detailParagraphs: [
        '定理 2.1 で ξ(s) が全平面で正則であることが分かると、ζ(s) = 2 ξ(s) π^{s/2} / (s(s-1) Γ(s/2)) の右辺に分母 1/Γ(s/2) が現れるため、s = -2, -4, -6, ... で強制的に ζ(s) = 0 となります。'
      ]
    }
  ],
  'sec-2-5': [
    {
      id: 'pre-2-5-euler-nonvanishing',
      title: 'オイラー積による無零点域',
      summary: '1 < Re(s) には零点が存在しない',
      detailParagraphs: [
        '1 < Re(s) ではゼータ関数が収束する無限積 ∏_p (1 - p^{-s})^{-1} で書けるため、1 つも因子がゼロにならず、ζ(s) ≠ 0 が確定します。'
      ]
    },
    {
      id: 'pre-2-5-schwarz',
      title: '複素共役の対称性（シュワルツの鏡像原理）',
      summary: '実軸上で実数値をとる整関数の対称性',
      formulaTex:
        '\\xi(\\overline{s}) = \\overline{\\xi(s)}',
      detailParagraphs: [
        '実軸上で ξ(σ) が実数値をとるため、複素共役をとった点 s̄ も零点になり、関数等式 s ↔ 1 - s と合わせて原則として 4 つ組の対称性が生じます。'
      ]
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
      'ゼータ関数を素数の積 ∏_p (1 - p^{-s})^{-1} だけで眺めていると、非対称な式に見えます。ところが実数直線上の解析から生まれる因子 π^{-s/2} Γ(s/2) を掛けた瞬間に鏡の対称性が閉じます。',
      '現代の数論では、各素数 p の世界（p 進数）と実数の世界（∞ に対応するアルキメデス的な場）を対等に扱うため、この因子を「無限素数のオイラー因子」と位置づけます。'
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
      '元の積分は u → 0⁺ で θ(u) - 1 が 1/√u 程度に発散し、そのままでは s の実部が小さいとき収束しません。しかし (0, 1] だけを u ↦ 1/u で [1, ∞) へ折り返すと、発散の核が穏やかな指数減衰へ姿を変えます。'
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
      '実はリーマンより110年前の1749年、レオンハルト・オイラーは 1 - 2 + 3 - 4 + … のような発散級数の大胆な計算から、ゼータ関数の関数等式に等価な関係式をすでに予見していました。',
      'しかし厳密な証明は1859年のリーマンによるわずか8ページの論文まで待たねばなりませんでした。リーマンは同じ論文の中で、ハンケル積分を使う方法とこのテータ関数を使う方法の 2 通りを示しています。'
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
      'ここで登場した「整数格子 ℤ 上のガウス和の反転（テータ関数）」という仕組みは、決して第2章限りの技巧ではありません。',
      '後半（第10章〜第12章）で学ぶレヴェント・アルポゲらの証明では、虚二次体・CM体上の高次元エルミート格子におけるテータ関数と「テータリフトの連鎖」へと一般化され、その値がリーマン予想を完結させる決定的な役割を果たします。'
    ]
  }
];
