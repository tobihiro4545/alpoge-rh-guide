import type { MarginNoteItem, PrerequisiteItem } from '../types/content';

export const PREFACE_PREREQUISITES: Record<string, PrerequisiteItem[]> = {
  'sec-0-1': [
    {
      id: 'pre-well-ordering',
      title: '自然数の整列性と整除記号',
      summary: '空でない自然数の部分集合には最小元が存在する。',
      formulaTex: '\\emptyset \\neq A \\subset \\mathbb{N} \\implies \\exists\\, \\min A',
      detailParagraphs: [
        [
          { type: 'text', value: '自然数全体の集合 ' },
          { type: 'math', tex: '\\mathbb{N} = \\{1, 2, 3, \\dots\\}' },
          { type: 'text', value: ' の空でない部分集合に必ず最小元がとれること（整列性）を、' },
          { type: 'math', tex: 'D_n' },
          { type: 'text', value: ' に適用して素因数の存在を導きます。整除 ' },
          { type: 'math', tex: 'a \\mid b' },
          { type: 'text', value: ' は「' },
          { type: 'math', tex: 'b = ak' },
          { type: 'text', value: ' となる整数 ' },
          { type: 'math', tex: 'k' },
          { type: 'text', value: ' が存在する」という意味です。' }
        ]
      ],
      sourceRef: {
        pageId: 'notation',
        anchorId: 'sec-notation-1',
        label: '記号一覧（基本集合と整数論）へ'
      }
    }
  ],
  'sec-0-2': [
    {
      id: 'pre-log-calculus',
      title: '自然対数 log t の微積分と部分積分',
      summary: '(log t)′ = 1/t と部分積分により対数積分を評価する。',
      formulaTex: '\\int u\\,dv = [uv] - \\int v\\,du,\\qquad \\log t \\le t - 1\\ (t > 0)',
      detailParagraphs: [
        [
          { type: 'text', value: '接線の不等式 ' },
          { type: 'math', tex: '\\log t \\le t - 1\\ (t > 1)' },
          { type: 'text', value: ' から ' },
          { type: 'math', tex: '\\frac{1}{\\log t} \\ge \\frac{1}{t-1}' },
          { type: 'text', value: ' となり、' },
          { type: 'math', tex: 't = 1' },
          { type: 'text', value: ' の近くで積分が発散することが分かります。部分積分で ' },
          { type: 'math', tex: '\\operatorname{Li}(x)' },
          { type: 'text', value: ' と ' },
          { type: 'math', tex: '\\frac{x}{\\log x}' },
          { type: 'text', value: ' を比べる計算は演習問題 0.5 で詳しく確認します。' }
        ]
      ],
      sourceRef: {
        pageId: 'preface',
        anchorId: 'exr-0-5',
        label: '序文 演習問題 0.5（Li(x) の部分積分）へ'
      }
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
    title: 'なぜ 1 を素数に含めないのか？',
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
    title: '素因数分解の一意性はまだ使っていない',
    paragraphs: [
      [
        { type: 'text', value: '補題 0.1 で示したのは「どんな ' },
        { type: 'math', tex: 'n \\ge 2' },
        { type: 'text', value: ' にも' },
        { type: 'strong', value: '少なくとも 1 つ' },
        { type: 'text', value: '素因数が存在すること」だけで、分解の一意性はまだ使っていません。' }
      ],
      [
        { type: 'text', value: '算術の基本定理（素因数分解の一意性）は、第1章でユークリッドの補題とともに改めて厳密に証明します。' }
      ]
    ]
  },
  {
    id: 'mn-0-3',
    anchorId: 'mn-0-3',
    markerNumber: 3,
    category: 'foreshadowing',
    categoryLabel: '計算例',
    title: 'k = 5 まで素数が続くユークリッド数の罠',
    paragraphs: [
      [
        { type: 'text', value: '最初の 5 個の素数までは ' },
        { type: 'math', tex: 'p_1\\cdots p_k + 1' },
        { type: 'text', value: ' 自身が素数になります（' },
        { type: 'math', tex: '3,\\ 7,\\ 31,\\ 211,\\ 2311' },
        { type: 'text', value: ' はすべて素数）。' }
      ],
      [
        { type: 'text', value: 'しかし ' },
        { type: 'math', tex: 'k = 6' },
        { type: 'text', value: ' で初めて ' },
        { type: 'math', tex: '30031 = 59 \\times 509' },
        { type: 'text', value: ' と割れ、以降も合成数が頻繁に現れます。それでも「新しい素因数」は必ずリストの外に見つかります。' }
      ]
    ]
  },
  {
    id: 'mn-0-4',
    anchorId: 'mn-0-4',
    markerNumber: 4,
    category: 'intuition',
    categoryLabel: '記号の整理',
    title: 'オフセット付き Li(x) と主値積分 li(x)',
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
    category: 'history',
    categoryLabel: '数値実験の戒め',
    title: 'スキューズ数と最初の逆転の遠さ',
    paragraphs: [
      [
        { type: 'text', value: '初めて ' },
        { type: 'math', tex: '\\pi(x) > \\operatorname{Li}(x)' },
        { type: 'text', value: ' となる場所は極めて巨大で、現代の上界でもおよそ ' },
        { type: 'math', tex: '1.397 \\times 10^{316}' },
        { type: 'text', value: ' 付近以下と評価されています。' }
      ],
      [
        { type: 'text', value: 'どれほど高速な計算機で ' },
        { type: 'math', tex: '10^{20}' },
        { type: 'text', value: ' まで調べても逆転に出会えないため、「表の見た目だけでは決して証明にならない」象徴的な例です。' }
      ]
    ]
  },
  {
    id: 'mn-0-6',
    anchorId: 'mn-0-6',
    markerNumber: 6,
    category: 'foreshadowing',
    categoryLabel: '記号の先取り',
    title: '漸近記号 O(·) と ~ の意味',
    paragraphs: [
      [
        { type: 'text', value: '記号 ' },
        { type: 'math', tex: 'f(x) \\sim g(x)' },
        { type: 'text', value: ' は極限 ' },
        { type: 'math', tex: '\\lim_{x\\to\\infty} f(x)/g(x) = 1' },
        { type: 'text', value: ' を、' },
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
        { type: 'text', value: '第1章で導入し、詳細は記号一覧 §3 にまとめています。' }
      ]
    ]
  },
  {
    id: 'mn-0-7',
    anchorId: 'mn-0-7',
    markerNumber: 7,
    category: 'verification',
    categoryLabel: '検証区分',
    title: '形式検証と人間による散文解読の現在地',
    paragraphs: [
      [
        { type: 'text', value: '2026年11月の発表では、' },
        { type: 'strong', value: '計算機による形式検証' },
        { type: 'text', value: '（Lean FRO・Mathlib Initiative や Andrew Sutherland らによる独立カーネルと標準公理上での証明検証）が完了しています。' }
      ],
      [
        { type: 'text', value: 'これとは別に、Michael Rubinstein の解説ノート、Leonidas Askianakis による構造監査論文（arXiv:2612.00887）、Luke Sernau による圧縮版（lsernau/grh-lean）など、' },
        { type: 'strong', value: '人間の数学者による解読・整理' },
        { type: 'text', value: 'が現在進行形で進められています。' }
      ]
    ]
  }
];
