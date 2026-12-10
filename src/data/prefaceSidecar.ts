import type { MarginNoteItem, PrerequisiteItem } from '../types/content';

export const PREFACE_PREREQUISITES: Record<string, PrerequisiteItem[]> = {
  'sec-0-1': [
    {
      id: 'pre-natural-divisibility',
      title: '自然数・約数と整列性',
      summary: '空でない自然数の部分集合には必ず最小元が存在する。',
      formulaTex: 'a \\mid b \\iff \\exists k\\in\\mathbb{Z},\\ b = ak',
      detailParagraphs: [
        [
          { type: 'text', value: '本書では ' },
          { type: 'math', tex: '\\mathbb{N} = \\{1, 2, 3, \\dots\\}' },
          { type: 'text', value: '（正の整数）と規約します。' },
          { type: 'math', tex: 'D_n' },
          { type: 'text', value: ' のような自然数の非空集合に最小元がとれること（整列性）だけで素因数の存在が証明できます。' }
        ]
      ],
      sourceRef: {
        pageId: 'notation',
        anchorId: 'sec-notation-1',
        label: '記号一覧 §1（基本集合と整数論）へ'
      }
    },
    {
      id: 'pre-uniqueness-later',
      title: '素因数分解の一意性はまだ使わない',
      summary: '序文では存在のみを証明し、一意性は第1章で扱う。',
      formulaTex: 'n = p_1^{e_1} p_2^{e_2} \\cdots p_r^{e_r}',
      detailParagraphs: [
        [
          { type: 'text', value: 'ユークリッドの定理は「少なくとも1つの素因数がある」ことだけで十分です。' },
          { type: 'strong', value: '分解の一意性' },
          { type: 'text', value: 'はユークリッドの補題を経て次章で厳密に証明します。' }
        ]
      ],
      sourceRef: {
        pageId: 'prime-map',
        label: '第1章の予定（算術の基本定理）を見る'
      }
    }
  ],
  'sec-0-2': [
    {
      id: 'pre-factorial-desert',
      title: '階乗と素数砂漠の構成',
      summary: '(N+1)!+k は k で必ず割り切れる。',
      formulaTex: '(N+1)! + k \\equiv 0 \\pmod{k} \\quad (2 \\le k \\le N+1)',
      detailParagraphs: [
        [
          { type: 'text', value: '階乗を使うと長さ ' },
          { type: 'math', tex: 'N' },
          { type: 'text', value: ' の合成数区間を簡単に作れますが、最小公倍数を使うともっと小さな数から作れます。' }
        ]
      ],
      sourceRef: {
        pageId: 'preface',
        anchorId: 'exr-0-4',
        label: '序文 演習問題 0.4（最小公倍数での改良）へ'
      }
    },
    {
      id: 'pre-log-integral',
      title: '自然対数と積分による近似 Li(x)',
      summary: '密度 1/log t を t=2 から x まで積み上げる。',
      formulaTex: '\\operatorname{Li}(x) = \\frac{x}{\\log x} - \\frac{2}{\\log 2} + \\int_2^x \\frac{dt}{(\\log t)^2}',
      detailParagraphs: [
        [
          { type: 'text', value: '部分積分で展開すると、' },
          { type: 'math', tex: '\\operatorname{Li}(x)' },
          { type: 'text', value: ' が単純近似 ' },
          { type: 'math', tex: 'x/\\log x' },
          { type: 'text', value: ' よりはるかに精密である理由がはっきり見えます。' }
        ]
      ],
      sourceRef: {
        pageId: 'preface',
        anchorId: 'exr-0-5',
        label: '序文 演習問題 0.5（Li(x) の漸近評価）へ'
      }
    },
    {
      id: 'pre-asymptotic-big-o',
      title: '漸近記号 O(·) の読み方',
      summary: '誤差が √x log x の定数倍で抑えられるという意味。',
      formulaTex: 'f(x) = O(g(x)) \\iff \\lvert f(x)\\rvert \\le C g(x)',
      detailParagraphs: [
        [
          { type: 'text', value: '十分大きな ' },
          { type: 'math', tex: 'x' },
          { type: 'text', value: ' に対して共通の定数 ' },
          { type: 'math', tex: 'C > 0' },
          { type: 'text', value: ' が存在することを表します。詳細は第1章で改めて厳密化します。' }
        ]
      ],
      sourceRef: {
        pageId: 'notation',
        anchorId: 'sec-notation-3',
        label: '記号一覧 §3（漸近記号）へ'
      }
    }
  ],
  'sec-0-3': [
    {
      id: 'pre-complex-plane-var',
      title: '複素変数 s = σ + it と臨界帯',
      summary: 'ゼータ関数の変数 s は実部 σ と虚部 t に分けて書く。',
      formulaTex: 's = \\sigma + it,\\quad 0 < \\operatorname{Re}(s) < 1',
      detailParagraphs: [
        [
          { type: 'text', value: '本書では、非自明零点を ' },
          { type: 'math', tex: '\\rho = \\beta + i\\gamma' },
          { type: 'text', value: '、オイラー定数を ' },
          { type: 'math', tex: '\\gamma_{\\mathrm{E}}' },
          { type: 'text', value: ' と書き分けて記号衝突を防ぎます。' }
        ]
      ],
      sourceRef: {
        pageId: 'notation',
        anchorId: 'sec-notation-2',
        label: '記号一覧 §2・§5（複素変数とゼータ）へ'
      }
    },
    {
      id: 'pre-roadmap-logic',
      title: '本書全体の依存ルート（循環ゼロ）',
      summary: '複素解析・関数等式を明示公式より必ず前に配置する。',
      formulaTex: '\\text{序文} \\to \\text{第I〜II部} \\to \\text{第III部} \\to \\text{第IV〜V部}',
      detailParagraphs: [
        [
          { type: 'text', value: '全20章＋終章＋補遺A・Bの論理依存関係は全体アウトラインの有向非巡回グラフ（DAG）で確認できます。' }
        ]
      ],
      sourceRef: {
        pageId: 'roadmap',
        anchorId: 'sec-roadmap-4',
        label: '全体構成・論理依存図（outline）へ'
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
        { type: 'text', value: ' を除いた、最小の原子ブロック」と定義するのが現代の約束です。' }
      ]
    ]
  },
  {
    id: 'mn-0-2',
    anchorId: 'mn-0-2',
    markerNumber: 2,
    category: 'foreshadowing',
    categoryLabel: '計算例',
    title: 'ユークリッド数の最初の分解（k = 6）',
    paragraphs: [
      [
        { type: 'text', value: '最初の5個の素数まではすべて素数になります（' },
        { type: 'math', tex: '3, 7, 31, 211, 2311' },
        { type: 'text', value: ' はいずれも素数）。' }
      ],
      [
        { type: 'text', value: 'しかし ' },
        { type: 'math', tex: 'k=6' },
        { type: 'text', value: ' で初めて ' },
        { type: 'math', tex: '30031 = 59 \\times 509' },
        { type: 'text', value: ' と割れ、以降も合成数が頻繁に現れます。それでも「新しい素因数」は必ずリストの外に現れます。' }
      ]
    ]
  },
  {
    id: 'mn-0-3',
    anchorId: 'mn-0-3',
    markerNumber: 3,
    category: 'intuition',
    categoryLabel: '記号の整理',
    title: 'オフセット付き Li(x) と主値 li(x)',
    paragraphs: [
      [
        { type: 'text', value: '下端 ' },
        { type: 'math', tex: '0' },
        { type: 'text', value: ' から ' },
        { type: 'math', tex: 't=1' },
        { type: 'text', value: ' のコーシー主値で定義する狭義の対数積分 ' },
        { type: 'math', tex: '\\operatorname{li}(x)' },
        { type: 'text', value: ' とは定数 ' },
        { type: 'math', tex: '\\operatorname{li}(2) \\approx 1.04516' },
        { type: 'text', value: ' だけ異なります。' }
      ],
      [
        { type: 'text', value: 'すなわち ' },
        { type: 'math', tex: '\\operatorname{Li}(x) = \\operatorname{li}(x) - \\operatorname{li}(2)' },
        { type: 'text', value: ' です。' }
      ]
    ]
  },
  {
    id: 'mn-0-4',
    anchorId: 'mn-0-4',
    markerNumber: 4,
    category: 'history',
    categoryLabel: '数値実験の戒め',
    title: 'スキューズ数と最初の逆転',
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
        { type: 'text', value: ' まで調べても逆転に出会えないため、「表の見た目だけでは決して証明にならない」象徴的な例として知られています。' }
      ]
    ]
  },
  {
    id: 'mn-0-5',
    anchorId: 'mn-0-5',
    markerNumber: 5,
    category: 'verification',
    categoryLabel: '検証区分',
    title: '「形式検証」と「人間による査読」の区別',
    paragraphs: [
      [
        { type: 'text', value: '2026年11月の成果については、' },
        { type: 'strong', value: '計算機による形式検証' },
        { type: 'text', value: '（Lean カーネルおよび独立チェッカー群による標準公理上での証明検証完了）と、' },
        { type: 'strong', value: '人間による散文での理解・査読整理' },
        { type: 'text', value: '（解説ノートや構造監査論文の継続）を明確に区別して記述します。' }
      ]
    ]
  }
];
