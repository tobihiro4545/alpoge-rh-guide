import type { MarginNoteItem, PrerequisiteItem } from '../types/content';

export const PREFACE_PREREQUISITES: Record<string, PrerequisiteItem[]> = {
  'sec-0-1': [
    {
      id: 'pre-well-ordering',
      title: '自然数の整列性',
      summary: '空でない自然数の部分集合には最小元が存在する。',
      formulaTex: '\\emptyset \\neq A \\subset \\mathbb{N} \\implies \\exists\\, \\min A',
      detailParagraphs: [
        [
          { type: 'text', value: '自然数全体の集合 ' },
          { type: 'math', tex: '\\mathbb{N} = \\{1, 2, 3, \\dots\\}' },
          { type: 'text', value: ' の空でない部分集合には必ず最小の元が存在する、という基本性質（数学的帰納法の原理と同値）です。補題 0.1 では ' },
          { type: 'math', tex: 'D_n' },
          { type: 'text', value: ' の最小元として素因数を取り出します。' }
        ]
      ]
    },
    {
      id: 'pre-divisibility',
      title: '整除関係 a | b の基本性質',
      summary: '割り切ることの推移律と線形結合への保存。',
      formulaTex: 'a \\mid p,\\ p \\mid n \\implies a \\mid n \\qquad q \\mid N,\\ q \\mid M \\implies q \\mid (N - M)',
      detailParagraphs: [
        [
          { type: 'text', value: '整数 ' },
          { type: 'math', tex: 'a, b' },
          { type: 'text', value: ' について ' },
          { type: 'math', tex: 'a \\mid b' },
          { type: 'text', value: ' は「' },
          { type: 'math', tex: 'b = ak' },
          { type: 'text', value: ' を満たす整数 ' },
          { type: 'math', tex: 'k' },
          { type: 'text', value: ' が存在する」という意味です。' },
          { type: 'math', tex: 'N = q u,\\ M = q v' },
          { type: 'text', value: ' なら ' },
          { type: 'math', tex: 'N - M = q(u - v)' },
          { type: 'text', value: ' となるため、補題 0.1 と定理 0.1 の証明でそのまま使われます。' }
        ]
      ]
    }
  ],
  'sec-0-2': [
    {
      id: 'pre-log-inequality',
      title: '自然対数の不等式と広義積分の発散',
      summary: 't > 1 で 1/log t ≥ 1/(t−1) が成り立つことと面積の発散。',
      formulaTex: '0 < \\log t < t - 1\\quad (t > 1),\\qquad \\int_{1+\\varepsilon}^{2} \\frac{dt}{t - 1} = -\\log\\varepsilon \\xrightarrow{\\varepsilon\\to 0+} +\\infty',
      detailParagraphs: [
        [
          { type: 'text', value: '関数 ' },
          { type: 'math', tex: 'f(t) = t - 1 - \\log t' },
          { type: 'text', value: ' は ' },
          { type: 'math', tex: 'f(1) = 0' },
          { type: 'text', value: ' かつ ' },
          { type: 'math', tex: "f'(t) = 1 - \\frac{1}{t} > 0\\ (t > 1)" },
          { type: 'text', value: ' より、' },
          { type: 'math', tex: 't > 1' },
          { type: 'text', value: ' で ' },
          { type: 'math', tex: '0 < \\log t < t - 1' },
          { type: 'text', value: ' を満たします。逆数をとった比較評価 ' },
          { type: 'math', tex: '\\frac{1}{\\log t} > \\frac{1}{t - 1}' },
          { type: 'text', value: ' から、定義 0.2 の直後に述べた「区間 ' },
          { type: 'math', tex: '(1, 2]' },
          { type: 'text', value: ' の面積が無限大に発散すること」が導かれます。' }
        ]
      ]
    }
  ]
};

export const PREFACE_MARGIN_NOTES: MarginNoteItem[] = [
  {
    id: 'mn-0-1',
    anchorId: 'mn-0-1',
    markerNumber: 1,
    category: 'intuition',
    categoryLabel: '定義の背景',
    quoteSegments: [{ type: 'math', tex: '1' }, { type: 'text', value: 'は素数にも合成数にも含めない' }],
    paragraphs: [
      [
        { type: 'text', value: 'もし ' },
        { type: 'math', tex: '1' },
        { type: 'text', value: ' を素数に入れてしまうと、' },
        { type: 'math', tex: '6 = 2 \\times 3 = 1 \\times 2 \\times 3 = 1^2 \\times 2 \\times 3' },
        { type: 'text', value: ' のように分解の仕方が無限通りになり、「素因数分解の一意性」が壊れてしまいます。' }
      ],
      [
        { type: 'text', value: '素数とは「掛け算の単位元 ' },
        { type: 'math', tex: '1' },
        { type: 'text', value: ' を除いた最小の原子ブロック」と定めるのが現代の約束です。' }
      ]
    ]
  },
  {
    id: 'mn-0-2',
    anchorId: 'mn-0-2',
    markerNumber: 2,
    category: 'intuition',
    categoryLabel: '論理構造',
    quoteSegments: [{ type: 'text', value: 'まだ素因数分解の一意性すら使っていない' }],
    paragraphs: [
      [
        { type: 'text', value: '補題 0.1 で示したのは「どんな ' },
        { type: 'math', tex: 'n \\ge 2' },
        { type: 'text', value: ' にも' },
        { type: 'strong', value: '少なくとも 1 つ' },
        { type: 'text', value: '素因数が存在すること」だけです。' }
      ],
      [
        { type: 'text', value: '分解が順番を除いてただ 1 通りに決まること（算術の基本定理）は第1章でユークリッドの補題から証明しますが、ユークリッドの定理自体はそれよりずっと弱い仮定だけで完結します。' }
      ]
    ]
  },
  {
    id: 'mn-0-3',
    anchorId: 'mn-0-3',
    markerNumber: 3,
    category: 'foreshadowing',
    categoryLabel: '計算例',
    quoteSegments: [
      { type: 'math', tex: 'N = p_1\\cdots p_k + 1' },
      { type: 'text', value: 'そのものが常に素数になるとは限らない' }
    ],
    paragraphs: [
      [
        { type: 'text', value: '最初の 5 個の素数までは ' },
        { type: 'math', tex: '3,\\ 7,\\ 31,\\ 211,\\ 2311' },
        { type: 'text', value: ' といずれも素数になるため誤解しがちですが、' },
        { type: 'math', tex: 'k = 6' },
        { type: 'text', value: ' で初めて ' },
        { type: 'math', tex: '30031 = 59 \\times 509' },
        { type: 'text', value: ' と割れ、以降も合成数が頻繁に現れます。' }
      ],
      [
        { type: 'text', value: 'それでも「' },
        { type: 'math', tex: 'N' },
        { type: 'text', value: ' を割り切る新しい素因数 ' },
        { type: 'math', tex: 'q' },
        { type: 'text', value: ' が元のリストの外に見つかる」という論法にはまったく傷が付きません。' }
      ]
    ]
  },
  {
    id: 'mn-0-4',
    anchorId: 'mn-0-4',
    markerNumber: 4,
    category: 'intuition',
    categoryLabel: '記号の整理',
    quoteSegments: [
      { type: 'text', value: '最小の素数である' },
      { type: 'math', tex: 't = 2' },
      { type: 'text', value: 'から始めれば特異点を避けられ' }
    ],
    paragraphs: [
      [
        { type: 'text', value: '下端 ' },
        { type: 'math', tex: '0' },
        { type: 'text', value: ' から ' },
        { type: 'math', tex: 't = 1' },
        { type: 'text', value: ' のコーシー主値をとる狭義の対数積分 ' },
        { type: 'math', tex: '\\operatorname{li}(x)' },
        { type: 'text', value: ' とは定数 ' },
        { type: 'math', tex: '\\operatorname{li}(2) \\approx 1.04516' },
        { type: 'text', value: ' だけ異なり、' },
        { type: 'math', tex: '\\operatorname{Li}(x) = \\operatorname{li}(x) - \\operatorname{li}(2)' },
        { type: 'text', value: ' の関係にあります。' }
      ],
      [
        { type: 'text', value: '第10章でリーマン原論文の近似式 ' },
        { type: 'math', tex: 'R(x)' },
        { type: 'text', value: ' を扱うまでは、この滑らかな定積分 ' },
        { type: 'math', tex: '\\operatorname{Li}(x)' },
        { type: 'text', value: ' を用います。' }
      ]
    ]
  },
  {
    id: 'mn-0-5',
    anchorId: 'mn-0-5',
    markerNumber: 5,
    category: 'intuition',
    categoryLabel: '確率モデルの直観',
    quoteSegments: [
      { type: 'text', value: '標準偏差のスケールはおよそ' },
      { type: 'math', tex: '\\sqrt{x}' },
      { type: 'text', value: 'のオーダーになる' }
    ],
    paragraphs: [
      [
        { type: 'text', value: 'まず公平なコインを ' },
        { type: 'math', tex: 'x' },
        { type: 'text', value: ' 回投げる場面を考えます。表の回数の期待値は ' },
        { type: 'math', tex: '\\frac{1}{2}x' },
        { type: 'text', value: '（大数の法則）ですが、各回のブレがプラスとマイナスに互いに打ち消し合うため、分散は試行回数 ' },
        { type: 'math', tex: 'x' },
        { type: 'text', value: ' に比例して ' },
        { type: 'math', tex: '\\frac{1}{4}x' },
        { type: 'text', value: ' となり、その平方根である標準偏差は ' },
        { type: 'math', tex: '\\frac{1}{2}\\sqrt{x}' },
        { type: 'text', value: ' に縮みます（中心極限定理・平方根キャンセル）。' }
      ],
      [
        { type: 'text', value: '同様に、各整数 ' },
        { type: 'math', tex: '2 \\le n \\le x' },
        { type: 'text', value: ' が独立に確率 ' },
        { type: 'math', tex: 'p_n = \\frac{1}{\\log n}' },
        { type: 'text', value: ' で「素数」になるランダム模型（クラメールのモデル）を考えると、平均個数は ' },
        { type: 'math', tex: '\\sum_{n\\le x} p_n \\approx \\operatorname{Li}(x)' },
        { type: 'text', value: '、分散は ' },
        { type: 'math', tex: '\\sum_{n\\le x} p_n(1-p_n) \\approx \\frac{x}{\\log x}' },
        { type: 'text', value: ' となるため、典型的なズレの幅（標準偏差）は ' },
        { type: 'math', tex: '\\sqrt{x / \\log x}' },
        { type: 'text', value: '、すなわち対数因子を除けば ' },
        { type: 'math', tex: 'x^{1/2} = \\sqrt{x}' },
        { type: 'text', value: ' のオーダーに収まります。' }
      ]
    ]
  },
  {
    id: 'mn-0-6',
    anchorId: 'mn-0-6',
    markerNumber: 6,
    category: 'history',
    categoryLabel: '数値実験の戒め',
    quoteSegments: [
      { type: 'math', tex: '\\operatorname{Li}(x) < \\pi(x)' },
      { type: 'text', value: 'と逆転する場所が無限回出現する' }
    ],
    paragraphs: [
      [
        { type: 'text', value: '初めて ' },
        { type: 'math', tex: '\\pi(x) > \\operatorname{Li}(x)' },
        { type: 'text', value: ' となる場所は極めて巨大で、現代の精密化された上界（スキューズ数の改良評価）でもおよそ ' },
        { type: 'math', tex: '1.397 \\times 10^{316}' },
        { type: 'text', value: ' 付近以下としか抑えられていません。' }
      ],
      [
        { type: 'text', value: 'どれほど高速な計算機で ' },
        { type: 'math', tex: '10^{20}' },
        { type: 'text', value: ' まで調べても逆転に出会えないため、「表の見た目だけでは決して証明にならない」象徴的な例です。' }
      ]
    ]
  },
  {
    id: 'mn-0-7',
    anchorId: 'mn-0-7',
    markerNumber: 7,
    category: 'foreshadowing',
    categoryLabel: '記号の先取り',
    quoteSegments: [{ type: 'math', tex: '\\lvert\\pi(x)-\\operatorname{Li}(x)\\rvert = O(\\sqrt{x}\\log x)' }],
    paragraphs: [
      [
        { type: 'text', value: '直前の ' },
        { type: 'math', tex: 'f(x) \\sim g(x)' },
        { type: 'text', value: ' は極限 ' },
        { type: 'math', tex: '\\lim_{x\\to\\infty} f(x)/g(x) = 1' },
        { type: 'text', value: ' を意味し、' },
        { type: 'math', tex: 'f(x) = O(g(x))' },
        { type: 'text', value: ' は十分大きい ' },
        { type: 'math', tex: 'x' },
        { type: 'text', value: ' に対して定数 ' },
        { type: 'math', tex: 'C > 0' },
        { type: 'text', value: ' で ' },
        { type: 'math', tex: '\\lvert f(x)\\rvert \\le C g(x)' },
        { type: 'text', value: ' と抑えられることを表します。' }
      ],
      [
        { type: 'text', value: 'これらの漸近記号の厳密な定義と使い方は第1章で改めて導入します。' }
      ]
    ]
  },
  {
    id: 'mn-0-8',
    anchorId: 'mn-0-8',
    markerNumber: 8,
    category: 'verification',
    categoryLabel: '検証区分',
    quoteSegments: [{ type: 'text', value: '現在は人間の数学者による散文での解読・査読整理が進んでいる' }],
    paragraphs: [
      [
        { type: 'text', value: '2026年11月の発表では、' },
        { type: 'strong', value: '計算機による形式検証' },
        { type: 'text', value: '（Lean FRO・Mathlib Initiative や Andrew Sutherland らによる独立カーネルと標準公理上での証明検証）が完了しています。' }
      ],
      [
        { type: 'text', value: 'これとは別に、Michael Rubinstein の解説ノート、Leonidas Askianakis による構造監査論文（arXiv:2612.00887）、Luke Sernau による圧縮版（lsernau/grh-lean）など、' },
        { type: 'strong', value: '人間の数学者による解読・整理' },
        { type: 'text', value: 'が現在進行形で進められています（出典の詳細は巻末の「参考文献」へ整理予定）。' }
      ]
    ]
  }
];
