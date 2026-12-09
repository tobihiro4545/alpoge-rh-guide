<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'

interface NodeInfo {
  id: number
  short: string
  title: string
  prereq: string
  summary: string
  diagramIdea: string
  link: string
  x: number
  y: number
  group: 'prereq' | 'classical' | 'breakthrough' | 'end'
}

const nodes: NodeInfo[] = [
  {
    id: 0,
    short: '前提知識',
    title: '微積・線形代数・集合位相',
    prereq: '学部1〜2年次の基礎',
    summary: '無限級数・フーリエ解析の感覚・内積空間・直交性・位相空間の収束を土台としてスタートします。',
    diagramIdea: '全体依存関係マップ（この図）',
    link: '/glossary',
    x: 90,
    y: 70,
    group: 'prereq',
  },
  {
    id: 1,
    short: '第1章',
    title: '素数分布とオイラー積',
    prereq: '微積分の無限級数',
    summary: '素数計数関数 π(x) とチェビシェフ関数 ψ(x)、および素数と積・和を結ぶオイラー積を導入します。',
    diagramIdea: '零点の重ね合わせで素数階段が浮かぶシミュレータ',
    link: '/chapters/01-primes-and-analysis',
    x: 270,
    y: 70,
    group: 'classical',
  },
  {
    id: 2,
    short: '第2章',
    title: '複素解析と ζ(s)',
    prereq: '第1章 ＋ 位相・微分',
    summary: '解析接続・関数等式・臨界帯 0 < Re(s) < 1 と、リーマン予想の主張を幾何的に理解します。',
    diagramIdea: '臨界帯・対称性 s ↔ 1-s・零点マップ',
    link: '/chapters/02-complex-analysis-and-zeta',
    x: 450,
    y: 70,
    group: 'classical',
  },
  {
    id: 3,
    short: '第3章',
    title: 'ディリクレ指標と GRH',
    prereq: '第2章 ＋ 線形代数（直交性）',
    summary: '有限群の指標の直交性から L(s, χ) を導入し、一般化リーマン予想（GRH）の枠組みを整えます。',
    diagramIdea: '単位円上の指標と mod q 素数分布ビジュアライザ',
    link: '/chapters/03-dirichlet-and-grh',
    x: 630,
    y: 70,
    group: 'classical',
  },
  {
    id: 4,
    short: '第4章',
    title: '関数体と Stepanov 法',
    prereq: '第3章 ＋ 多項式環の直観',
    summary: '有限体上の曲線では「微分と重複度」で証明できる一方、整数 ℤ ではなぜ同じ手が通用しないのかを見ます。',
    diagramIdea: 'F_q[t] の重根 vs 整数 ℤ の桁上がり比較図',
    link: '/chapters/04-function-field-analogy',
    x: 630,
    y: 195,
    group: 'breakthrough',
  },
  {
    id: 5,
    short: '第5章',
    title: '2次形式・テータリフト',
    prereq: '線形代数（2次形式）＋ フーリエ感覚',
    summary: '定値ユニタリ群上のテータ級数とテータリフトを、内積空間・格子の対称性から橋渡しします。',
    diagramIdea: '格子とテータ級数の双対変換図',
    link: '/chapters/05-theta-series-and-lifts',
    x: 450,
    y: 195,
    group: 'breakthrough',
  },
  {
    id: 6,
    short: '第6章',
    title: 'テータリフトの連鎖',
    prereq: '第4章 ＋ 第5章',
    summary: 'Alpöge の核心。リフトを鎖のように合成し微分行列積を作ることで、整数上に擬似的な重複度を生み出します。',
    diagramIdea: '連鎖リフトと行列積のステップ送り図解',
    link: '/chapters/06-chained-theta-lifts',
    x: 270,
    y: 195,
    group: 'breakthrough',
  },
  {
    id: 7,
    short: '第7章',
    title: '素数冪和の評価と背理法',
    prereq: '第6章',
    summary: '得られた評価を重み付き素数冪和へ落とし込み、臨界線外の零点仮定から矛盾を導きます。',
    diagramIdea: '背理法の上界・下界ウィンドウ視覚化',
    link: '/chapters/07-bounds-and-contradiction',
    x: 90,
    y: 195,
    group: 'end',
  },
  {
    id: 8,
    short: '第8章',
    title: 'Lean 4 / Mathlib 形式化',
    prereq: '第7章（全体俯瞰）',
    summary: 'AI 支援によって Lean 4 で形式検証された 1,700 万行超の証明構造と、今後の展望をまとめます。',
    diagramIdea: '形式証明の検証パイプライン図',
    link: '/chapters/08-lean-formalization',
    x: 90,
    y: 300,
    group: 'end',
  },
]

const edges: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [4, 6],
  [5, 6],
  [6, 7],
  [7, 8],
]

const selectedId = ref(6)
const selectedNode = computed(() => nodes.find((n) => n.id === selectedId.value) ?? nodes[0])

const groupColors: Record<NodeInfo['group'], string> = {
  prereq: '#64748b',
  classical: '#2563eb',
  breakthrough: '#059669',
  end: '#7c3aed',
}
</script>

<template>
  <div class="diagram-card">
    <div class="diagram-card-header">
      <div class="diagram-card-title">証明の全体マップ（各ノードをクリックして詳細を確認）</div>
      <span class="diagram-badge">インタラクティブ図解（基盤）</span>
    </div>

    <div class="roadmap-svg-wrap">
      <svg viewBox="0 0 720 350" class="roadmap-svg" role="img" aria-label="Alpöge の証明ロードマップ">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.5" />
          </marker>
        </defs>

        <line
          v-for="[fromId, toId] in edges"
          :key="`${fromId}-${toId}`"
          :x1="nodes[fromId].x"
          :y1="nodes[fromId].y"
          :x2="nodes[toId].x"
          :y2="nodes[toId].y"
          stroke="currentColor"
          stroke-opacity="0.3"
          stroke-width="2"
          stroke-dasharray="4 3"
        />

        <g
          v-for="node in nodes"
          :key="node.id"
          class="roadmap-node"
          @click="selectedId = node.id"
        >
          <rect
            :x="node.x - 74"
            :y="node.y - 26"
            width="148"
            height="52"
            rx="10"
            :fill="selectedId === node.id ? groupColors[node.group] : 'var(--vp-c-bg)'"
            :stroke="groupColors[node.group]"
            :stroke-width="selectedId === node.id ? 3 : 1.75"
          />
          <text
            :x="node.x"
            :y="node.y - 5"
            text-anchor="middle"
            font-size="11"
            font-weight="700"
            :fill="selectedId === node.id ? '#ffffff' : groupColors[node.group]"
          >
            {{ node.short }}
          </text>
          <text
            :x="node.x"
            :y="node.y + 13"
            text-anchor="middle"
            font-size="11.5"
            font-weight="600"
            :fill="selectedId === node.id ? '#ffffff' : 'var(--vp-c-text-1)'"
          >
            {{ node.title }}
          </text>
        </g>
      </svg>
    </div>

    <div class="roadmap-detail">
      <div class="roadmap-detail-top">
        <strong>{{ selectedNode.short }}：{{ selectedNode.title }}</strong>
        <span class="roadmap-prereq">前提：{{ selectedNode.prereq }}</span>
      </div>
      <p class="roadmap-summary">{{ selectedNode.summary }}</p>
      <div class="roadmap-meta">
        <span>予定図解：{{ selectedNode.diagramIdea }}</span>
        <a :href="withBase(selectedNode.link)" class="roadmap-link">このページを開く →</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.roadmap-svg-wrap {
  width: 100%;
  overflow-x: auto;
}

.roadmap-svg {
  width: 100%;
  min-width: 580px;
  height: auto;
  display: block;
}

.roadmap-node {
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.roadmap-node:hover {
  opacity: 0.9;
}

.roadmap-detail {
  margin-top: 0.85rem;
  padding: 0.9rem 1rem;
  border-radius: 8px;
  background-color: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}

.roadmap-detail-top {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.4rem;
}

.roadmap-prereq {
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}

.roadmap-summary {
  margin: 0.25rem 0 0.6rem;
  font-size: 0.92rem;
  line-height: 1.6;
}

.roadmap-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.roadmap-link {
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.roadmap-link:hover {
  text-decoration: underline;
}
</style>
