import type { GuideEntry, GuideField, LinkKind } from '../data/theoremGuide';
import type { GuideGraph, ResolvedGuideEdge } from './theoremGuideModel';

/** 2次元平面上の座標（SVG 論理ピクセル、左上原点、右が +x、下が +y）。 */
export interface AtlasPoint {
  x: number;
  y: number;
}

/** 展開図（アトラス）上の各定理・定義カードの配置結果。 */
export interface AtlasNode {
  id: string;
  entry: GuideEntry;
  /** カード左上の X 座標。 */
  x: number;
  /** カード左上の Y 座標。 */
  y: number;
  width: number;
  height: number;
  /** 上から 0 始まりの行添字（頂上 def-17-3 が存在するとき row = 0 に単独配置）。 */
  row: number;
  /** 左から 0 始まりの列添字。 */
  col: number;
}

/** 展開図上の有向辺（from -> to）の描画経路。 */
export interface AtlasEdge {
  /** 原則 `${from.id}>${to.id}`。同一始終点対に複数種別がある場合は種別等を補って一意化。 */
  id: string;
  edge: ResolvedGuideEdge;
  /** 角丸付き直交・直線の SVG path d 文字列。 */
  d: string;
  /** 始点（from 外周付近）から終点（to 外周付近）までの折れ点列。 */
  points: AtlasPoint[];
}

/** 展開図全体のレイアウト結果。 */
export interface AtlasLayout {
  width: number;
  height: number;
  nodes: AtlasNode[];
  edges: AtlasEdge[];
  byId: Map<string, AtlasNode>;
}

// ============================================================================
// 寸法・余白・上向き階層グリッド定数
// ============================================================================

const APEX_ID = 'def-17-3';

/** 通常カード寸法（すべて偶数）。 */
const NODE_WIDTH = 220;
const NODE_HEIGHT = 106;

/** 頂上カード（リーマン予想）の強調寸法（すべて偶数で厳密中央一致を保つ）。 */
const APEX_WIDTH = 264;
const APEX_HEIGHT = 114;

/** 列間・行間ギャップと主題間のわずかな水平区切り幅。 */
const COL_GAP = 68;
const TOPIC_GAP_EXTRA = 28;
const ROW_GAP = 96;
const APEX_ROW_GAP = 108;

/** キャンバス外周余白（上端は約 60px）。 */
const TOP_PAD = 60;
const BOTTOM_PAD = 72;
const OUTER_PAD_X = 76;
const OUTER_EDGE_INSET = 16;

/** 山型シルエットの上段幅上限（row 0..5）。すべて奇数で山頂の左右対称性を保ち、以降の段は総数に応じた最大列幅を使う。 */
const MOUNTAIN_TOP_CAPS: readonly number[] = [1, 5, 7, 11, 15, 17];

/** 帰着本筋（第81章）と原版ゼータ比較経路（第83章）の代表終点 ID。 */
const REDUCTION_SEED_ID = 'thm-81-2';
const ALT_ROUTE_SEED_ID = 'thm-83-1';
const GRH_DEF_ID = 'def-50-1';

/** 頂上直下（1段下）に優先配置・左から意味順整列する主要5節目と、その直下へ揃える第31章節目。 */
const ROW1_MILESTONE_ORDER: readonly string[] = [
  'thm-41-2',
  'thm-42-2',
  GRH_DEF_ID,
  REDUCTION_SEED_ID,
  ALT_ROUTE_SEED_ID
];
const ROW1_MILESTONE_SET: ReadonlySet<string> = new Set(ROW1_MILESTONE_ORDER);
const ROW1_ANCHOR_42_2_ID = 'thm-42-2';
const ROW2_UNDER_42_2_ID = 'thm-31-1';

/**
 * 教材で主要の節目とする少数項目（第31・41・42章の古典・比較側、中央のGRH、第79〜81・83章の帰着・比較側）の
 * 目標水平位置 [0, 1]。公開グラフに存在しない ID は無視される。
 */
const KEY_MILESTONE_ANCHOR_X: Readonly<Record<string, number>> = {
  // 左側（比較の曲線版RHと本筋の素数誤差同値・片側同値）
  'thm-41-2': 0.26,
  'thm-30-2': 0.34,
  'thm-42-2': 0.41,
  'thm-31-1': 0.41,
  // 中央（ディリクレGRH定式化と補助法帰着）
  'def-50-1': 0.5,
  'cor-51-1': 0.51,
  // 右側（第79〜81章の帰着本筋を右寄りのひとまとまりへ）
  'thm-81-2': 0.59,
  'thm-81-1': 0.62,
  'prop-81-1': 0.66,
  'thm-80-2': 0.69,
  'thm-80-1': 0.72,
  'thm-79-3': 0.75,
  // 右側比較（第83章の原版ゼータ専用経路）
  'thm-43-1': 0.72,
  'thm-83-1': 0.74
};

/** 主題の水平区切り候補となる semanticX 境界（初等解析 / 素数・ゼータ | 帰着・保型・体積 | 形式検証）。 */
const TOPIC_SPLIT_THRESHOLDS: readonly number[] = [0.29, 0.5, 0.85];

/** 通路内のカード外周クリアランス・レーン間隔・角丸半径。 */
const CORRIDOR_CLEARANCE_X = 10;
const BAND_CLEARANCE_Y = 14;
const LANE_SPACING_X = 6.5;
const TRACK_SPACING_Y = 6.5;
const CORNER_RADIUS = 9;

const PORT_EDGE_INSET_X = 20;
const PORT_EDGE_INSET_Y = 18;
const MAX_PORT_STEP_X = 26;
const MAX_PORT_STEP_Y = 20;

/** カード外周から端点までのオフセット（矢尻や compare / verify 記号の視認余白）。 */
const START_GAP_BY_KIND: Readonly<Record<LinkKind, number>> = {
  use: 2.5,
  idea: 2.5,
  apply: 2.5,
  compare: 6,
  verify: 4
};

const END_GAP_BY_KIND: Readonly<Record<LinkKind, number>> = {
  use: 6,
  idea: 6,
  apply: 6,
  compare: 6,
  verify: 7
};

/** 層化・横順序最適化で使う辺種別ごとの結びつき重み。 */
const EDGE_LINK_WEIGHT: Readonly<Record<LinkKind, number>> = {
  use: 4.5,
  apply: 2.6,
  idea: 2.2,
  compare: 1.9,
  verify: 1.9
};

/**
 * 分野ごとの基準水平位置 [0, 1]。
 * 左側（< 0.5）に初等・解析・曲線対比と素数分布・ゼータ（古典・同値側を中央左寄りへ）、
 * 右側（> 0.5）に指標/L関数・代数的整数論・格子・保型・体積評価（帰着側）と形式検証を寄せる。
 */
const FIELD_BASE_X: Readonly<Record<GuideField, number>> = {
  // 左のまとまり: 初等・解析・複素・曲線対比・フーリエ・素数分布・ゼータ
  arith: 0.08,
  analysis: 0.14,
  complex: 0.2,
  curve: 0.26,
  harmonic: 0.31,
  prime: 0.38,
  zeta: 0.43,
  // 中央左寄り: 汎用的な群・環
  algebra: 0.44,
  // 右のまとまり: 帰着・算術・格子・保型・体積評価
  dirichlet: 0.56,
  number: 0.63,
  lattice: 0.7,
  auto: 0.76,
  linear: 0.82,
  comb: 0.87,
  // 右端周辺: 形式検証・照合
  logic: 0.94
};

const FIELD_ORDER: Readonly<Record<GuideField, number>> = {
  arith: 0,
  analysis: 1,
  complex: 2,
  harmonic: 3,
  prime: 4,
  zeta: 5,
  algebra: 6,
  curve: 7,
  dirichlet: 8,
  number: 9,
  lattice: 10,
  auto: 11,
  linear: 12,
  comb: 13,
  logic: 14
};

// ============================================================================
// 内部データ構造
// ============================================================================

interface IndexedEdge {
  index: number;
  edgeId: string;
  edge: ResolvedGuideEdge;
  fromIdx: number;
  toIdx: number;
}

interface AdjacencyRef {
  peer: number;
  weight: number;
}

type PortSide = 'top' | 'bottom' | 'left' | 'right';

type RouteKind =
  | 'direct-h'
  | 'direct-v'
  | 'adj-h'
  | 'adj-v'
  | 'u-h'
  | 'u-v'
  | 'hvh'
  | 'vhv';

interface EdgeRoutePlan {
  edgeIndex: number;
  kind: RouteKind;
  fromSide: PortSide;
  toSide: PortSide;
  /** adj-h / u-h / vhv で使う水平通路番号。 */
  hb?: number;
  /** adj-v / u-v / hvh で使う垂直通路番号。 */
  vc?: number;
  /** hvh で使う始点側・終点側の水平通路番号。 */
  startHb?: number;
  endHb?: number;
  /** vhv で使う始点側・終点側の垂直通路番号。 */
  startVc?: number;
  endVc?: number;
}

interface PortRequest {
  edgeIndex: number;
  nodeIdx: number;
  side: PortSide;
  end: 'start' | 'end';
  sortKey: number;
  tieKey: number;
}

interface VerticalSegmentReq {
  id: string;
  edgeIndex: number;
  minY: number;
  maxY: number;
  sortKey: number;
}

interface HorizontalSegmentReq {
  id: string;
  edgeIndex: number;
  x1: number;
  x2: number;
  topHooks: number[];
  bottomHooks: number[];
}

// ============================================================================
// 数値ユーティリティ
// ============================================================================

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function formatCoord(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  if (Math.abs(rounded) < 0.05) return '0';
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

/** 重み付き標本列の重み付き中央値と重み付き平均を返す。 */
function weightedMedianAndMean(samples: Array<{ val: number; w: number }>): {
  median: number;
  mean: number;
} {
  if (samples.length === 1) {
    return { median: samples[0].val, mean: samples[0].val };
  }
  samples.sort((a, b) => a.val - b.val);
  let totalW = 0;
  let sumWV = 0;
  for (let i = 0; i < samples.length; i += 1) {
    totalW += samples[i].w;
    sumWV += samples[i].val * samples[i].w;
  }
  const mean = sumWV / totalW;
  const half = totalW * 0.5;
  let acc = 0;
  let median = samples[samples.length - 1].val;
  for (let i = 0; i < samples.length; i += 1) {
    acc += samples[i].w;
    if (acc >= half) {
      median = samples[i].val;
      break;
    }
  }
  return { median, mean };
}

// ============================================================================
// 1. グラフ前処理・use-DAG 解析・優先度と水平主題スコア算出
// ============================================================================

/** グラフ内の有効項目を決定的な順で収集する（公開済み集合をそのまま使う）。 */
function collectEntries(graph: GuideGraph): GuideEntry[] {
  const entries: GuideEntry[] = [];
  const seen = new Set<string>();

  for (const entry of graph.allEntries) {
    if (!entry || !entry.id || seen.has(entry.id)) continue;
    seen.add(entry.id);
    entries.push(entry);
  }
  for (const entry of graph.byId.values()) {
    if (!entry || !entry.id || seen.has(entry.id)) continue;
    seen.add(entry.id);
    entries.push(entry);
  }
  return entries;
}

/** グラフ内の有効辺を重複なく収集し、原則 `${from.id}>${to.id}` の一意 ID を振る。 */
function collectEdges(
  graph: GuideGraph,
  entries: readonly GuideEntry[],
  indexById: ReadonlyMap<string, number>
): IndexedEdge[] {
  const collected: IndexedEdge[] = [];
  const seenContent = new Set<string>();
  const usedEdgeIds = new Set<string>();

  for (const fromEntry of entries) {
    const fromIdx = indexById.get(fromEntry.id);
    if (fromIdx === undefined) continue;
    const outgoing = graph.outgoingById.get(fromEntry.id) ?? [];
    for (const edge of outgoing) {
      if (!edge || !edge.from || !edge.to) continue;
      if (edge.from.id !== fromEntry.id) continue;
      if (edge.from.id === edge.to.id) continue;
      const toIdx = indexById.get(edge.to.id);
      if (toIdx === undefined) continue;

      const contentKey = `${edge.from.id}\0${edge.to.id}\0${edge.kind}\0${edge.why}`;
      if (seenContent.has(contentKey)) continue;
      seenContent.add(contentKey);

      const baseId = `${edge.from.id}>${edge.to.id}`;
      let edgeId = baseId;
      if (usedEdgeIds.has(edgeId)) {
        edgeId = `${baseId}:${edge.kind}`;
        let suffix = 2;
        while (usedEdgeIds.has(edgeId)) {
          edgeId = `${baseId}:${edge.kind}:${suffix}`;
          suffix += 1;
        }
      }
      usedEdgeIds.add(edgeId);

      collected.push({
        index: collected.length,
        edgeId,
        edge,
        fromIdx,
        toIdx
      });
    }
  }

  return collected;
}

/**
 * use 辺の非巡回部分グラフを構築する。
 * 実データでは非巡回だが、合成テスト等に循環が含まれても破綻しないよう DFS で後退辺のみ外す。
 */
function buildAcyclicUseGraph(
  nodeCount: number,
  edges: readonly IndexedEdge[],
  excludedNodeIdx: number
): { inUse: number[][]; outUse: number[][] } {
  const rawOut: number[][] = Array.from({ length: nodeCount }, () => []);
  const seenPair = new Set<string>();

  for (const e of edges) {
    if (e.edge.kind !== 'use') continue;
    if (e.fromIdx === excludedNodeIdx || e.toIdx === excludedNodeIdx) continue;
    const pairKey = `${e.fromIdx}>${e.toIdx}`;
    if (seenPair.has(pairKey)) continue;
    seenPair.add(pairKey);
    rawOut[e.fromIdx].push(e.toIdx);
  }

  for (let i = 0; i < nodeCount; i += 1) {
    rawOut[i].sort((a, b) => a - b);
  }

  const outUse: number[][] = Array.from({ length: nodeCount }, () => []);
  const inUse: number[][] = Array.from({ length: nodeCount }, () => []);
  const state = new Uint8Array(nodeCount); // 0=unvisited, 1=visiting, 2=done

  const dfs = (u: number): void => {
    state[u] = 1;
    for (const v of rawOut[u]) {
      if (state[v] === 1) continue;
      outUse[u].push(v);
      inUse[v].push(u);
      if (state[v] === 0) {
        dfs(v);
      }
    }
    state[u] = 2;
  };

  for (let i = 0; i < nodeCount; i += 1) {
    if (i === excludedNodeIdx) continue;
    if (state[i] === 0) {
      dfs(i);
    }
  }

  return { inUse, outUse };
}

/** use-DAG 上の前提鎖長（ソースからの最長距離）と終点距離（シンクまでの最長距離）を求める。 */
function analyzeUseDag(
  nodeCount: number,
  inUse: readonly number[][],
  outUse: readonly number[][],
  excludedNodeIdx: number
): {
  longestPrereqDepth: number[];
  longestToSink: number[];
} {
  const longestPrereqDepth = new Array<number>(nodeCount).fill(0);
  const longestToSink = new Array<number>(nodeCount).fill(0);

  const inDeg = new Int32Array(nodeCount);
  const ready: number[] = [];
  for (let i = 0; i < nodeCount; i += 1) {
    if (i === excludedNodeIdx) continue;
    inDeg[i] = inUse[i].length;
    if (inDeg[i] === 0) ready.push(i);
  }

  const topo: number[] = [];
  let head = 0;
  while (head < ready.length) {
    const u = ready[head];
    head += 1;
    topo.push(u);
    for (const v of outUse[u]) {
      if (longestPrereqDepth[u] + 1 > longestPrereqDepth[v]) {
        longestPrereqDepth[v] = longestPrereqDepth[u] + 1;
      }
      inDeg[v] -= 1;
      if (inDeg[v] === 0) ready.push(v);
    }
  }

  for (let idx = topo.length - 1; idx >= 0; idx -= 1) {
    const u = topo[idx];
    let maxDist = 0;
    for (const v of outUse[u]) {
      if (longestToSink[v] + 1 > maxDist) {
        maxDist = longestToSink[v] + 1;
      }
    }
    longestToSink[u] = maxDist;
  }

  return { longestPrereqDepth, longestToSink };
}

/** 頂上ノードからの無向最短ホップ距離を BFS で求める。 */
function computeUndirectedDistances(
  nodeCount: number,
  edges: readonly IndexedEdge[],
  rootIdx: number
): number[] {
  const dist = new Array<number>(nodeCount).fill(Number.POSITIVE_INFINITY);
  if (rootIdx < 0 || rootIdx >= nodeCount) return dist;

  const adj: number[][] = Array.from({ length: nodeCount }, () => []);
  for (const e of edges) {
    adj[e.fromIdx].push(e.toIdx);
    adj[e.toIdx].push(e.fromIdx);
  }

  dist[rootIdx] = 0;
  const queue: number[] = [rootIdx];
  let head = 0;
  while (head < queue.length) {
    const u = queue[head];
    head += 1;
    const nextDist = dist[u] + 1;
    for (const v of adj[u]) {
      if (nextDist < dist[v]) {
        dist[v] = nextDist;
        queue.push(v);
      }
    }
  }

  return dist;
}

/**
 * 頂上（def-17-3）に直接つながる同値・帰着・比較と、その直近 use 先（例: 31.1 -> 42.2）へ
 * グラフ構造のみから上段優先度を付与する（定理 ID の個別固定は行わない）。
 */
function computeApexPriority(
  entries: readonly GuideEntry[],
  edges: readonly IndexedEdge[],
  inUse: readonly number[][],
  outUse: readonly number[][],
  longestPrereqDepth: readonly number[],
  longestToSink: readonly number[],
  distToApex: readonly number[],
  apexIdx: number
): number[] {
  const n = entries.length;
  const priority = new Array<number>(n).fill(0);
  if (apexIdx < 0) return priority;

  const apexPageId = entries[apexIdx].pageId;

  // 頂上との直接辺に compare / idea / use が含まれるかを記録
  const hasCoreApexLink = new Uint8Array(n);
  for (const e of edges) {
    if (e.fromIdx !== apexIdx && e.toIdx !== apexIdx) continue;
    const peer = e.fromIdx === apexIdx ? e.toIdx : e.fromIdx;
    if (e.edge.kind === 'compare' || e.edge.kind === 'use' || e.edge.kind === 'idea') {
      hasCoreApexLink[peer] = 1;
    }
  }

  const boostOutUseChain = (startIdx: number, baseBoost: number, maxHops: number): void => {
    const queue: Array<{ u: number; hop: number }> = [{ u: startIdx, hop: 0 }];
    const visited = new Set<number>([startIdx]);
    let head = 0;
    while (head < queue.length) {
      const { u, hop } = queue[head];
      head += 1;
      if (hop >= maxHops) continue;
      for (const v of outUse[u]) {
        if (v === apexIdx) continue;
        // use 先を先に上段へ解放し、頂上直結の前提をすぐ次の段に置けるようにする
        const nextBoost = baseBoost + (hop + 1) * 18;
        if (nextBoost > priority[v]) {
          priority[v] = nextBoost;
        }
        if (!visited.has(v)) {
          visited.add(v);
          queue.push({ u: v, hop: hop + 1 });
        }
      }
    }
  };

  for (let u = 0; u < n; u += 1) {
    if (u === apexIdx) continue;
    const dApex = distToApex[u];
    const toSink = longestToSink[u];
    const depth = longestPrereqDepth[u];
    const inCnt = inUse[u].length;
    const isConditional = entries[u].role === 'conditional';
    const isProofBacked = !isConditional && (depth >= 2 || inCnt >= 2);
    const supportBonus = Math.min(40, depth * 4) + Math.min(20, inCnt * 3);

    if (dApex === 1) {
      if (isProofBacked && hasCoreApexLink[u]) {
        if (toSink === 0) {
          priority[u] = Math.max(priority[u], 280 + supportBonus);
        } else if (toSink === 1) {
          const score = 275 + supportBonus;
          priority[u] = Math.max(priority[u], score);
          boostOutUseChain(u, Math.max(305, score), 1);
        } else if (toSink === 2) {
          const score = 225 + supportBonus * 0.5;
          priority[u] = Math.max(priority[u], score);
          boostOutUseChain(u, score, 2);
        } else {
          priority[u] = Math.max(priority[u], 95);
          boostOutUseChain(u, 100, 2);
        }
      } else if (!isConditional && hasCoreApexLink[u] && toSink <= 1) {
        // 定義・一般化（例: def-50-1）や関数体対比などは主たる同値・帰着の次位に上段配置
        const score = 205 + supportBonus;
        priority[u] = Math.max(priority[u], score);
        if (toSink === 1) {
          boostOutUseChain(u, score, 1);
        }
      } else if (toSink <= 1) {
        // 仮定比較・応用・照合の頂上直結項目は 2〜3 段目付近へ
        const score = 145 + Math.min(20, depth * 3);
        priority[u] = Math.max(priority[u], score);
        if (toSink === 1) {
          boostOutUseChain(u, score, 1);
        }
      } else {
        priority[u] = Math.max(priority[u], 75);
        boostOutUseChain(u, 80, 2);
      }
    } else if (dApex === 2 && toSink <= 1) {
      const score = toSink === 0 ? 32 : 26;
      priority[u] = Math.max(priority[u], score);
      if (toSink === 1) {
        boostOutUseChain(u, score + 4, 1);
      }
    }

    if (apexPageId && entries[u].pageId === apexPageId) {
      if (toSink <= 1) {
        priority[u] = Math.max(priority[u], 115);
        boostOutUseChain(u, 120, 1);
      } else {
        priority[u] = Math.max(priority[u], 48);
      }
    }

    // ディリクレGRHの定式化（def-50-1）が公開され頂上直結なら、1段下の中央枠へ確実に配置する
    if (entries[u].id === GRH_DEF_ID && dApex === 1 && toSink === 0) {
      priority[u] = Math.max(priority[u], 300);
    }
  }

  return priority;
}

/** すべての outgoing use が同じ領域フラグへ向かう専用前提へフラグを逆伝播する。 */
function propagatePrivateSupport(
  nodeCount: number,
  outUse: readonly number[][],
  flag: Uint8Array,
  apexIdx: number
): void {
  let changed = true;
  let guard = 0;
  while (changed && guard < nodeCount) {
    changed = false;
    guard += 1;
    for (let u = 0; u < nodeCount; u += 1) {
      if (u === apexIdx || flag[u]) continue;
      const outs = outUse[u];
      if (outs.length === 0) continue;
      let allMarked = true;
      for (let k = 0; k < outs.length; k += 1) {
        if (!flag[outs[k]]) {
          allMarked = false;
          break;
        }
      }
      if (allMarked) {
        flag[u] = 1;
        changed = true;
      }
    }
  }
}

/**
 * 分野・役割・専用ブランチ・隣接関係・同章のまとまりから、
 * 各項目の緩やかな目標水平位置 semanticX ∈ [0.02, 0.98] を決定的に算出する。
 */
function computeSemanticX(
  entries: readonly GuideEntry[],
  edges: readonly IndexedEdge[],
  outUse: readonly number[][],
  longestToSink: readonly number[],
  apexIdx: number
): number[] {
  const n = entries.length;
  const baseX = entries.map((entry) => FIELD_BASE_X[entry.field] ?? 0.5);

  const isCurveBranch = new Uint8Array(n);
  const isLogicBranch = new Uint8Array(n);
  const isConditionalBranch = new Uint8Array(n);
  const isReductionBranch = new Uint8Array(n);
  const isAltRouteBranch = new Uint8Array(n);
  for (let i = 0; i < n; i += 1) {
    if (i === apexIdx) continue;
    if (entries[i].field === 'curve') isCurveBranch[i] = 1;
    if (entries[i].field === 'logic') isLogicBranch[i] = 1;
    if (entries[i].role === 'conditional') isConditionalBranch[i] = 1;
    if (entries[i].id === REDUCTION_SEED_ID) isReductionBranch[i] = 1;
    if (entries[i].id === ALT_ROUTE_SEED_ID) isAltRouteBranch[i] = 1;
  }
  propagatePrivateSupport(n, outUse, isCurveBranch, apexIdx);
  propagatePrivateSupport(n, outUse, isLogicBranch, apexIdx);
  propagatePrivateSupport(n, outUse, isConditionalBranch, apexIdx);
  propagatePrivateSupport(n, outUse, isReductionBranch, apexIdx);
  propagatePrivateSupport(n, outUse, isAltRouteBranch, apexIdx);

  // 証明の終点から apply で派生する応用枝と、そのうち帰着本筋由来の応用枝を検出
  const isApplyBranch = new Uint8Array(n);
  const isReductionApplyBranch = new Uint8Array(n);
  const outAll: IndexedEdge[][] = Array.from({ length: n }, () => []);
  for (const e of edges) {
    outAll[e.fromIdx].push(e);
  }
  const applyQueue: number[] = [];
  const reductionApplyQueue: number[] = [];
  for (const e of edges) {
    if (e.edge.kind !== 'apply') continue;
    if (e.fromIdx === apexIdx || e.toIdx === apexIdx) continue;
    if (longestToSink[e.fromIdx] === 0 && !isApplyBranch[e.toIdx]) {
      isApplyBranch[e.toIdx] = 1;
      applyQueue.push(e.toIdx);
    }
    if (isReductionBranch[e.fromIdx] && !isReductionApplyBranch[e.toIdx]) {
      isReductionApplyBranch[e.toIdx] = 1;
      reductionApplyQueue.push(e.toIdx);
    }
  }
  let head = 0;
  while (head < applyQueue.length) {
    const u = applyQueue[head];
    head += 1;
    for (const e of outAll[u]) {
      const v = e.toIdx;
      if (v === apexIdx || isApplyBranch[v]) continue;
      if (e.edge.kind === 'use' || e.edge.kind === 'apply' || e.edge.kind === 'idea') {
        if (entries[v].field === 'logic' || entries[v].role === 'conditional') continue;
        isApplyBranch[v] = 1;
        applyQueue.push(v);
      }
    }
  }
  head = 0;
  while (head < reductionApplyQueue.length) {
    const u = reductionApplyQueue[head];
    head += 1;
    for (const e of outAll[u]) {
      const v = e.toIdx;
      if (v === apexIdx || isReductionApplyBranch[v]) continue;
      if (e.edge.kind === 'use' || e.edge.kind === 'apply' || e.edge.kind === 'idea') {
        if (entries[v].field === 'logic' || entries[v].role === 'conditional') continue;
        isReductionApplyBranch[v] = 1;
        reductionApplyQueue.push(v);
      }
    }
  }
  propagatePrivateSupport(n, outUse, isApplyBranch, apexIdx);
  propagatePrivateSupport(n, outUse, isReductionApplyBranch, apexIdx);

  for (let i = 0; i < n; i += 1) {
    if (i === apexIdx) {
      baseX[i] = 0.5;
      continue;
    }
    if (isLogicBranch[i]) {
      baseX[i] = 0.94;
    } else if (isCurveBranch[i] && entries[i].field !== 'curve') {
      baseX[i] = 0.26;
    } else if (isAltRouteBranch[i] && baseX[i] < 0.65) {
      // 第83章の原版ゼータ専用経路とその専用前提は右側比較帯へまとめる
      baseX[i] = 0.72;
    } else if (isReductionBranch[i] && baseX[i] < 0.5) {
      // 第81章帰着の専用前提（field が prime/zeta/analysis/arith でも役割は帰着側）を右側へ寄せる
      baseX[i] = 0.66;
    } else if (isReductionApplyBranch[i] && baseX[i] < 0.6) {
      // 帰着完結（第81章）から apply で伸びる応用群も右寄りにまとめる
      baseX[i] = 0.7;
    }

    const milestoneX = KEY_MILESTONE_ANCHOR_X[entries[i].id];
    if (milestoneX !== undefined) {
      baseX[i] = milestoneX;
    }
  }

  // 非頂上辺と同章（pageId）で 4 回緩やかに平滑化し、関連の深いまとまりを近接させる
  const neighbors: Array<Array<{ peer: number; w: number }>> = Array.from({ length: n }, () => []);
  for (const e of edges) {
    if (e.fromIdx === apexIdx || e.toIdx === apexIdx) continue;
    const w = EDGE_LINK_WEIGHT[e.edge.kind];
    neighbors[e.fromIdx].push({ peer: e.toIdx, w });
    neighbors[e.toIdx].push({ peer: e.fromIdx, w });
  }

  const pageMembers = new Map<string, number[]>();
  for (let i = 0; i < n; i += 1) {
    if (i === apexIdx) continue;
    const pid = entries[i].pageId;
    if (!pid) continue;
    const list = pageMembers.get(pid);
    if (list) list.push(i);
    else pageMembers.set(pid, [i]);
  }

  let cur = [...baseX];
  for (let iter = 0; iter < 4; iter += 1) {
    const pageMean = new Map<string, number>();
    for (const [pid, members] of pageMembers.entries()) {
      let sum = 0;
      for (const u of members) sum += cur[u];
      pageMean.set(pid, sum / members.length);
    }

    const next = new Array<number>(n);
    for (let u = 0; u < n; u += 1) {
      if (u === apexIdx) {
        next[u] = 0.5;
        continue;
      }
      const isMilestone = KEY_MILESTONE_ANCHOR_X[entries[u].id] !== undefined;
      // 主要節目は強い基準重みで意味の側を保ち、応用・仮定比較は接続先へ引き寄せやすくする
      const anchorW = isMilestone
        ? 9.0
        : isConditionalBranch[u] || isApplyBranch[u]
          ? 1.8
          : 3.0;
      let sumW = anchorW;
      let sumWX = baseX[u] * anchorW;

      let nbW = 0;
      let nbWX = 0;
      for (const nb of neighbors[u]) {
        nbW += nb.w;
        nbWX += cur[nb.peer] * nb.w;
      }
      if (nbW > 0) {
        const effNbW = Math.min(2.8, nbW * 0.32);
        sumW += effNbW;
        sumWX += (nbWX / nbW) * effNbW;
      }

      const pm = entries[u].pageId ? pageMean.get(entries[u].pageId) : undefined;
      if (pm !== undefined) {
        const pageW = isMilestone ? 0.35 : 0.85;
        sumW += pageW;
        sumWX += pm * pageW;
      }

      let val = clamp(sumWX / sumW, 0.02, 0.98);
      if ((isReductionBranch[u] || isAltRouteBranch[u]) && !isMilestone) {
        // 帰着側・原版比較側の専用前提が左側の共有基礎へ引き戻されないよう右半面に保つ
        val = Math.max(val, 0.54);
      }
      next[u] = val;
    }
    cur = next;
  }

  // 応用・仮定比較の枝を、対応する左右側のやや外縁へわずかに寄せる（主要節目は維持）
  for (let u = 0; u < n; u += 1) {
    if (u === apexIdx || isLogicBranch[u]) continue;
    if (KEY_MILESTONE_ANCHOR_X[entries[u].id] !== undefined) continue;
    if (isConditionalBranch[u] || isApplyBranch[u]) {
      cur[u] = clamp(cur[u] + (cur[u] < 0.5 ? -0.035 : 0.035), 0.02, 0.98);
    }
  }

  return cur;
}

function buildAdjacency(nodeCount: number, edges: readonly IndexedEdge[]): AdjacencyRef[][] {
  const adj: AdjacencyRef[][] = Array.from({ length: nodeCount }, () => []);
  for (const e of edges) {
    const w = EDGE_LINK_WEIGHT[e.edge.kind];
    adj[e.fromIdx].push({ peer: e.toIdx, weight: w });
    adj[e.toIdx].push({ peer: e.fromIdx, weight: w });
  }
  return adj;
}

// ============================================================================
// 2. Coffman–Graham 型の上段からの山型層化（全 use 辺 row(from) > row(to) 厳守）
// ============================================================================

function computeMaxCols(totalNodes: number): number {
  return Math.max(2, Math.min(20, Math.round(Math.sqrt(Math.max(1, totalNodes)))));
}

function getRowCapacity(rowIdx: number, hasApex: boolean, maxCols: number): number {
  if (hasApex) {
    if (rowIdx === 0) return 1;
    if (rowIdx < MOUNTAIN_TOP_CAPS.length) {
      return Math.min(MOUNTAIN_TOP_CAPS[rowIdx], maxCols);
    }
    return maxCols;
  }
  return maxCols;
}

function assignMountainRows(
  entries: readonly GuideEntry[],
  adj: readonly AdjacencyRef[][],
  inUse: readonly number[][],
  outUse: readonly number[][],
  longestPrereqDepth: readonly number[],
  apexPriority: readonly number[],
  semanticX: readonly number[],
  apexIdx: number
): { rows: number[][]; rowOf: Int32Array } {
  const n = entries.length;
  const hasApex = apexIdx >= 0;
  const maxCols = computeMaxCols(n);

  const rowOf = new Int32Array(n).fill(-1);
  const rows: number[][] = [];
  let placedCount = 0;

  if (hasApex) {
    rowOf[apexIdx] = 0;
    rows.push([apexIdx]);
    placedCount = 1;
  }

  const remainingOut = new Int32Array(n);
  const minPlacedOutRow = new Array<number>(n).fill(Number.POSITIVE_INFINITY);
  const minPlacedAnyRow = new Array<number>(n).fill(Number.POSITIVE_INFINITY);

  let ready: number[] = [];
  for (let u = 0; u < n; u += 1) {
    if (u === apexIdx) continue;
    remainingOut[u] = outUse[u].length;
    if (remainingOut[u] === 0) {
      ready.push(u);
    }
  }

  if (hasApex) {
    for (const ref of adj[apexIdx]) {
      if (ref.peer !== apexIdx) {
        minPlacedAnyRow[ref.peer] = 0;
      }
    }
  }

  // 前段で配置された章集合を記録して同章の縦方向分断を抑える
  let prevRowPages = new Set<string>();
  let r = hasApex ? 1 : 0;

  while (placedCount < n) {
    if (ready.length === 0) {
      // 防御的フォールバック（非巡回化済み use-DAG では通常到達しない）
      for (let u = 0; u < n; u += 1) {
        if (rowOf[u] === -1) ready.push(u);
      }
      if (ready.length === 0) break;
    }

    const cap = getRowCapacity(r, hasApex, maxCols);

    const urgency = new Map<number, number>();
    for (const u of ready) {
      const waitUse = Number.isFinite(minPlacedOutRow[u])
        ? Math.max(0, r - minPlacedOutRow[u] - 1)
        : 0;
      const waitAny = Number.isFinite(minPlacedAnyRow[u])
        ? Math.max(0, r - minPlacedAnyRow[u] - 1)
        : 0;
      const depthScore = longestPrereqDepth[u] * 14;
      const hubBonus = Math.min(18, inUse[u].length * 2.5);
      const pageBonus = entries[u].pageId && prevRowPages.has(entries[u].pageId) ? 5.5 : 0;
      // 上位段では直前段の主要カードが直接 use で参照する前提をすぐ下の段へ揃える
      const directPrereqBonus =
        hasApex && minPlacedOutRow[u] === r - 1 ? (r === 2 ? 260 : r === 3 ? 95 : 0) : 0;
      const score =
        apexPriority[u] +
        directPrereqBonus +
        depthScore +
        waitUse * 18 +
        waitAny * 4.5 +
        hubBonus +
        pageBonus;
      urgency.set(u, score);
    }

    const isRow1Preferred = (u: number): boolean => {
      if (!hasApex || r !== 1) return false;
      const id = entries[u].id;
      if (!ROW1_MILESTONE_SET.has(id)) return false;
      return id === GRH_DEF_ID ? minPlacedAnyRow[u] === 0 : true;
    };

    ready.sort((a, b) => {
      const prefDiff = (isRow1Preferred(b) ? 1 : 0) - (isRow1Preferred(a) ? 1 : 0);
      if (prefDiff !== 0) return prefDiff;
      const ua = urgency.get(a) ?? 0;
      const ub = urgency.get(b) ?? 0;
      if (Math.abs(ua - ub) > 1e-6) return ub - ua;
      if (Math.abs(semanticX[a] - semanticX[b]) > 1e-6) return semanticX[a] - semanticX[b];
      const fieldDiff = FIELD_ORDER[entries[a].field] - FIELD_ORDER[entries[b].field];
      if (fieldDiff !== 0) return fieldDiff;
      return a - b;
    });

    const chosen = ready.slice(0, cap);
    const chosenSet = new Set<number>(chosen);
    rows.push(chosen);

    const curPages = new Set<string>();
    for (const u of chosen) {
      rowOf[u] = r;
      placedCount += 1;
      if (entries[u].pageId) curPages.add(entries[u].pageId);
    }
    prevRowPages = curPages;

    // 今回未選択だった ready を残し、今回配置した項目の前提を「次段以降」の ready へ解放する
    const nextReady: number[] = [];
    for (const u of ready) {
      if (!chosenSet.has(u)) nextReady.push(u);
    }

    for (const u of chosen) {
      for (const ref of adj[u]) {
        const peer = ref.peer;
        if (peer === apexIdx || rowOf[peer] !== -1) continue;
        if (r < minPlacedAnyRow[peer]) {
          minPlacedAnyRow[peer] = r;
        }
      }
      for (const prereq of inUse[u]) {
        if (rowOf[prereq] !== -1) continue;
        if (r < minPlacedOutRow[prereq]) {
          minPlacedOutRow[prereq] = r;
        }
        remainingOut[prereq] -= 1;
        if (remainingOut[prereq] === 0) {
          nextReady.push(prereq);
        }
      }
    }

    ready = nextReady;
    r += 1;
  }

  // 垂直微調整: use 制約 [minRow, maxRow] と段幅上限を厳守したまま、
  // 孤立気味・非 use 接続中心のノードを接続先の近傍段へ寄せて長距離辺を短縮する
  const minMovableRow = hasApex ? 1 : 0;
  for (let pass = 0; pass < 2; pass += 1) {
    for (let u = 0; u < n; u += 1) {
      if (u === apexIdx || (hasApex && apexPriority[u] >= 140)) continue;
      const curR = rowOf[u];
      if (curR < minMovableRow || (hasApex && curR <= 2)) continue;

      let minR = minMovableRow;
      for (const v of outUse[u]) {
        if (rowOf[v] + 1 > minR) minR = rowOf[v] + 1;
      }
      let maxR = rows.length - 1;
      for (const p of inUse[u]) {
        if (rowOf[p] - 1 < maxR) maxR = rowOf[p] - 1;
      }
      if (minR >= maxR) continue;

      const samples: Array<{ val: number; w: number }> = [];
      for (const ref of adj[u]) {
        const pr = rowOf[ref.peer];
        if (pr < 0) continue;
        samples.push({ val: pr, w: ref.weight });
      }
      if (samples.length === 0) continue;

      const { median } = weightedMedianAndMean(samples);
      const desiredR = Math.round(clamp(median, minR, maxR));
      if (desiredR === curR) continue;

      // 頂上直下の 1〜2 段目は優先ノード以外が入り込まないよう保護する
      if (hasApex && desiredR <= 2 && apexPriority[u] < 140) continue;

      // 現在の行から目標行へ向かって空き容量のある最も近い行を選ぶ
      const step = desiredR > curR ? 1 : -1;
      let bestR = curR;
      const costAt = (candR: number): number => {
        let sum = 0;
        for (const ref of adj[u]) {
          const pr = rowOf[ref.peer];
          if (pr < 0) continue;
          const dr = Math.abs(candR - pr);
          sum += ref.weight * (dr + 0.08 * dr * dr);
        }
        return sum;
      };
      let bestCost = costAt(curR);

      for (let candR = curR + step; step > 0 ? candR <= maxR : candR >= minR; candR += step) {
        if (hasApex && candR <= 2 && apexPriority[u] < 140) continue;
        const cap = getRowCapacity(candR, hasApex, maxCols);
        if (rows[candR].length >= cap) continue;
        const c = costAt(candR);
        if (c < bestCost - 1e-4) {
          bestCost = c;
          bestR = candR;
        }
      }

      if (bestR !== curR) {
        const oldList = rows[curR];
        const idxInOld = oldList.indexOf(u);
        if (idxInOld >= 0) {
          oldList.splice(idxInOld, 1);
          rows[bestR].push(u);
          rowOf[u] = bestR;
        }
      }
    }
  }

  // 空行を除去して行番号を 0..rowCount-1 に詰める（単調写像なので全 use 制約は不変）
  const compactRows: number[][] = [];
  for (let rowIdx = 0; rowIdx < rows.length; rowIdx += 1) {
    if (rows[rowIdx].length === 0) continue;
    const newIdx = compactRows.length;
    compactRows.push(rows[rowIdx]);
    for (const u of rows[rowIdx]) {
      rowOf[u] = newIdx;
    }
  }

  return { rows: compactRows, rowOf };
}

// ============================================================================
// 3. 水平順序・重み付き中央値／バリセンタ掃引・PAVA 離散列割当
// ============================================================================

/**
 * 順序付き目標列配列 targets に対して、winLeft <= c_0 < ... < c_{k-1} <= winRight の
 * 最小二乗最適整数列を Pool Adjacent Violators Algorithm (O(k)) で求める。
 */
function assignColumnsPava(
  targets: readonly number[],
  winLeft: number,
  winRight: number
): number[] {
  const k = targets.length;
  if (k === 0) return [];

  const minD = winLeft;
  const maxD = winRight - (k - 1);
  const blocks: Array<{ start: number; end: number; sum: number; count: number }> = [];

  for (let i = 0; i < k; i += 1) {
    let block = { start: i, end: i, sum: targets[i] - i, count: 1 };
    while (blocks.length > 0) {
      const prev = blocks[blocks.length - 1];
      if (prev.sum / prev.count <= block.sum / block.count) break;
      blocks.pop();
      block = {
        start: prev.start,
        end: block.end,
        sum: prev.sum + block.sum,
        count: prev.count + block.count
      };
    }
    blocks.push(block);
  }

  const cols = new Array<number>(k);
  for (const block of blocks) {
    const d = Math.round(clamp(block.sum / block.count, minD, maxD));
    for (let i = block.start; i <= block.end; i += 1) {
      cols[i] = d + i;
    }
  }
  return cols;
}

/**
 * 山型上段（row 1..4）は「行の件数＋最小限の空き列」の中央対称な窓へ絞り、
 * 下段は全列 [0, colCount - 1] を使って同分野・接続先の直下に自然に並べる。
 */
function getRowColumnWindow(
  rowIdx: number,
  rowLen: number,
  colCount: number,
  hasApex: boolean
): { winLeft: number; winRight: number } {
  if (!hasApex || rowIdx === 0 || rowIdx > 4 || colCount <= rowLen) {
    return { winLeft: 0, winRight: colCount - 1 };
  }
  const extraSlack = rowIdx <= 2 ? 0 : 2;
  let desiredSpan = Math.min(colCount, rowLen + extraSlack);
  // colCount と偶奇を揃えて左右対称な山頂シルエットを保つ
  if (desiredSpan < colCount && (colCount - desiredSpan) % 2 !== 0) {
    desiredSpan += 1;
  }
  desiredSpan = clamp(desiredSpan, rowLen, colCount);
  const winLeft = Math.floor((colCount - desiredSpan) / 2);
  return { winLeft, winRight: winLeft + desiredSpan - 1 };
}

function orderRowsAndAssignColumns(
  entries: readonly GuideEntry[],
  adj: readonly AdjacencyRef[][],
  rows: number[][],
  rowOf: Int32Array,
  semanticX: readonly number[],
  apexIdx: number
): { colOf: Int32Array; colCount: number } {
  const n = entries.length;
  const hasApex = apexIdx >= 0;
  const rowCount = rows.length;
  const colCount = Math.max(1, ...rows.map((list) => list.length));
  const centerCol = (colCount - 1) / 2;

  const colOf = new Int32Array(n).fill(0);
  const posX = new Float64Array(n);

  if (hasApex) {
    colOf[apexIdx] = Math.floor(centerCol);
    posX[apexIdx] = centerCol;
  }

  // 初期位置は semanticX を列座標へ写像して各行を整列・PAVA 割当
  const startRow = hasApex ? 1 : 0;
  for (let u = 0; u < n; u += 1) {
    if (u === apexIdx) continue;
    posX[u] = semanticX[u] * Math.max(1, colCount - 1);
  }

  const placeRowByTargets = (r: number, targetByNode: Map<number, number>): void => {
    const rowNodes = rows[r];
    if (rowNodes.length === 0) return;

    rowNodes.sort((a, b) => {
      const ta = targetByNode.get(a) ?? posX[a];
      const tb = targetByNode.get(b) ?? posX[b];
      if (Math.abs(ta - tb) > 1e-6) return ta - tb;
      if (Math.abs(semanticX[a] - semanticX[b]) > 1e-6) return semanticX[a] - semanticX[b];
      return a - b;
    });

    const { winLeft, winRight } = getRowColumnWindow(r, rowNodes.length, colCount, hasApex);
    const targets = rowNodes.map((u) => targetByNode.get(u) ?? posX[u]);
    const assigned = assignColumnsPava(targets, winLeft, winRight);
    for (let i = 0; i < rowNodes.length; i += 1) {
      const u = rowNodes[i];
      colOf[u] = assigned[i];
      posX[u] = assigned[i];
    }
  };

  // 上位 2 段での左 (-1)・中央 (0)・右 (+1) 帯域判定
  const getUpperBand = (u: number): -1 | 0 | 1 => {
    const sx = semanticX[u];
    if (sx < 0.46) return -1;
    if (sx > 0.56) return 1;
    return 0;
  };

  for (let r = startRow; r < rowCount; r += 1) {
    const initTargets = new Map<number, number>();
    const { winLeft, winRight } = getRowColumnWindow(r, rows[r].length, colCount, hasApex);
    const winSpan = Math.max(1, winRight - winLeft);
    for (const u of rows[r]) {
      let t =
        hasApex && r <= 2 && colCount >= 5
          ? winLeft + semanticX[u] * winSpan
          : semanticX[u] * Math.max(1, colCount - 1);
      // 上位 2 段は左派・中央・右派を頂上中央軸に対して対称に配置する
      if (hasApex && r <= 2 && colCount >= 5) {
        const band = getUpperBand(u);
        if (band < 0) {
          t = Math.min(t, centerCol - 0.85);
        } else if (band > 0) {
          t = Math.max(t, centerCol + 0.85);
        } else {
          t = clamp(t, centerCol - 0.35, centerCol + 0.35);
        }
      }
      initTargets.set(u, t);
    }
    placeRowByTargets(r, initTargets);
  }

  // 同章の現在平均列を求める補助マップ
  const pageMembers = new Map<string, number[]>();
  for (let u = 0; u < n; u += 1) {
    if (u === apexIdx) continue;
    const pid = entries[u].pageId;
    if (!pid) continue;
    const list = pageMembers.get(pid);
    if (list) list.push(u);
    else pageMembers.set(pid, [u]);
  }

  const computePageMeans = (): Map<string, number> => {
    const means = new Map<string, number>();
    for (const [pid, members] of pageMembers.entries()) {
      let sum = 0;
      for (const u of members) sum += posX[u];
      means.set(pid, sum / members.length);
    }
    return means;
  };

  /** 隣接段（r - 1, r + 1）に対する同一段ペア (a 左, b 右) の重み付き交差数。 */
  const pairAdjacentCrossings = (a: number, b: number, r: number): number => {
    let cross = 0;
    for (const adjR of [r - 1, r + 1]) {
      if (adjR < 0 || adjR >= rowCount) continue;
      if (hasApex && adjR === 0) continue;
      const refsA = adj[a];
      const refsB = adj[b];
      for (let i = 0; i < refsA.length; i += 1) {
        const ra = refsA[i];
        if (rowOf[ra.peer] !== adjR) continue;
        const xa = posX[ra.peer];
        for (let j = 0; j < refsB.length; j += 1) {
          const rb = refsB[j];
          if (rowOf[rb.peer] !== adjR) continue;
          if (xa > posX[rb.peer] + 1e-6) {
            cross += ra.weight * rb.weight;
          }
        }
      }
    }
    return cross;
  };

  /** ノード u を列 x に置いたときの水平距離＋主題アンカー評価。 */
  const nodeHorizontalCost = (u: number, x: number, r: number, skipPeer: number): number => {
    let cost = 0;
    const refs = adj[u];
    for (let i = 0; i < refs.length; i += 1) {
      const ref = refs[i];
      if (ref.peer === skipPeer || ref.peer === apexIdx) continue;
      const pr = rowOf[ref.peer];
      const dr = Math.abs(r - pr);
      const prox = 1 / (1 + 0.35 * Math.max(0, dr - 1));
      const dx = Math.abs(x - posX[ref.peer]);
      cost += ref.weight * prox * (dx + 0.04 * dx * dx);
    }
    const { winLeft, winRight } = getRowColumnWindow(r, rows[r].length, colCount, hasApex);
    const semCol =
      hasApex && r <= 2 && colCount >= 5
        ? winLeft + semanticX[u] * Math.max(1, winRight - winLeft)
        : semanticX[u] * Math.max(1, colCount - 1);
    const semW = hasApex && r <= 2 ? 1.6 : 0.45;
    cost += Math.abs(x - semCol) * semW;

    if (hasApex && r <= 2 && colCount >= 5) {
      const band = getUpperBand(u);
      if (band < 0 && x >= centerCol - 0.25) {
        cost += 40 + (x - centerCol + 1) * 18;
      } else if (band > 0 && x <= centerCol + 0.25) {
        cost += 40 + (centerCol - x + 1) * 18;
      } else if (band === 0 && Math.abs(x - centerCol) > 0.6) {
        cost += 40 + Math.abs(x - centerCol) * 18;
      }
    }
    return cost;
  };

  /** 同一行内で隣接交換を試し、交差と水平辺長を改善する。 */
  const refineRowAdjacentSwaps = (r: number): void => {
    const rowNodes = rows[r];
    if (rowNodes.length < 2) return;
    for (let iter = 0; iter < 3; iter += 1) {
      let swappedAny = false;
      for (let i = 0; i < rowNodes.length - 1; i += 1) {
        const a = rowNodes[i];
        const b = rowNodes[i + 1];
        // 上位 2 段では左・中央・右の帯域順序の逆転を抑止
        if (hasApex && r <= 2 && getUpperBand(a) < getUpperBand(b)) {
          continue;
        }
        const colA = colOf[a];
        const colB = colOf[b];
        const crossBefore = pairAdjacentCrossings(a, b, r);
        const crossAfter = pairAdjacentCrossings(b, a, r);
        const wireBefore =
          nodeHorizontalCost(a, colA, r, b) + nodeHorizontalCost(b, colB, r, a);
        const wireAfter =
          nodeHorizontalCost(a, colB, r, b) + nodeHorizontalCost(b, colA, r, a);

        const before = crossBefore * 1.45 + wireBefore;
        const after = crossAfter * 1.45 + wireAfter;
        if (after < before - 1e-4) {
          rowNodes[i] = b;
          rowNodes[i + 1] = a;
          colOf[b] = colA;
          colOf[a] = colB;
          posX[b] = colA;
          posX[a] = colB;
          swappedAny = true;
        }
      }
      if (!swappedAny) break;
    }
  };

  // 8 パスの上下交互 重み付き中央値／バリセンタ掃引（下側層からの引き上げも含む）
  const SWEEP_PASSES = 8;
  for (let pass = 0; pass < SWEEP_PASSES; pass += 1) {
    const goingDown = pass % 2 === 0;
    const pageMeans = computePageMeans();
    const semBlend = pass < 4 ? 0.32 : 0.16;

    const rStart = goingDown ? startRow : rowCount - 1;
    const rEnd = goingDown ? rowCount : startRow - 1;
    const rStep = goingDown ? 1 : -1;

    for (let r = rStart; r !== rEnd; r += rStep) {
      const rowNodes = rows[r];
      if (rowNodes.length === 0) continue;

      const targetByNode = new Map<number, number>();
      const { winLeft, winRight } = getRowColumnWindow(r, rowNodes.length, colCount, hasApex);
      const winSpan = Math.max(1, winRight - winLeft);

      for (const u of rowNodes) {
        const samples: Array<{ val: number; w: number }> = [];
        for (const ref of adj[u]) {
          if (ref.peer === apexIdx) continue;
          const pr = rowOf[ref.peer];
          if (pr < 0) continue;
          const dr = pr - r;
          let dirFactor: number;
          if (dr === 0) {
            dirFactor = 0.22;
          } else if (goingDown) {
            dirFactor = dr < 0 ? 1.0 : 0.3;
          } else {
            // 上位 2 段では引き上げ掃引でも直上段との縦揃いを保つ
            dirFactor = dr > 0 ? 1.0 : hasApex && r <= 2 ? 0.7 : 0.3;
          }
          const prox = 1 / (1 + 0.45 * Math.max(0, Math.abs(dr) - 1));
          samples.push({ val: posX[ref.peer], w: ref.weight * dirFactor * prox });
        }

        const semTarget =
          hasApex && r <= 2 && colCount >= 5
            ? winLeft + semanticX[u] * winSpan
            : semanticX[u] * Math.max(1, colCount - 1);

        let target: number;
        if (samples.length > 0) {
          const { median, mean } = weightedMedianAndMean(samples);
          const nbTarget = 0.65 * median + 0.35 * mean;
          const effSem = hasApex && r <= 2 ? Math.max(0.45, semBlend) : semBlend;
          const pm = entries[u].pageId ? pageMeans.get(entries[u].pageId) : undefined;
          const pageW = pm !== undefined ? 0.1 : 0;
          target =
            nbTarget * (1 - effSem - pageW) +
            semTarget * effSem +
            (pm !== undefined ? pm * pageW : 0);
        } else {
          const pm = entries[u].pageId ? pageMeans.get(entries[u].pageId) : undefined;
          target = pm !== undefined ? semTarget * 0.72 + pm * 0.28 : semTarget;
        }

        if (hasApex && r <= 2 && colCount >= 5) {
          const band = getUpperBand(u);
          if (band < 0) {
            target = Math.min(target, centerCol - 0.85);
          } else if (band > 0) {
            target = Math.max(target, centerCol + 0.85);
          } else {
            target = clamp(target, centerCol - 0.35, centerCol + 0.35);
          }
        }
        targetByNode.set(u, target);
      }

      placeRowByTargets(r, targetByNode);
      refineRowAdjacentSwaps(r);
    }
  }

  // 最終仕上げ: 各段内で空き列シフトと任意ペア交換を行い、遠距離辺と局所交差をさらに詰める
  for (let pass = 0; pass < 2; pass += 1) {
    let improvedAny = false;
    for (let r = startRow; r < rowCount; r += 1) {
      const rowNodes = rows[r];
      if (rowNodes.length === 0) continue;
      const { winLeft, winRight } = getRowColumnWindow(r, rowNodes.length, colCount, hasApex);

      // 空き列への微調整シフト
      for (let i = 0; i < rowNodes.length; i += 1) {
        const u = rowNodes[i];
        const minC = i === 0 ? winLeft : colOf[rowNodes[i - 1]] + 1;
        const maxC = i === rowNodes.length - 1 ? winRight : colOf[rowNodes[i + 1]] - 1;
        if (minC >= maxC) continue;

        let bestC = colOf[u];
        let bestCost = nodeHorizontalCost(u, bestC, r, -1);
        for (let c = minC; c <= maxC; c += 1) {
          if (c === colOf[u]) continue;
          const cost = nodeHorizontalCost(u, c, r, -1);
          if (cost < bestCost - 1e-4) {
            bestCost = cost;
            bestC = c;
          }
        }
        if (bestC !== colOf[u]) {
          colOf[u] = bestC;
          posX[u] = bestC;
          improvedAny = true;
        }
      }

      // 同一段内の隣接交換再仕上げ
      const prevCols = rowNodes.map((u) => colOf[u]);
      refineRowAdjacentSwaps(r);
      for (let i = 0; i < rowNodes.length; i += 1) {
        if (colOf[rowNodes[i]] !== prevCols[i]) {
          improvedAny = true;
          break;
        }
      }
    }
    if (!improvedAny) break;
  }

  if (hasApex && rowCount > 1) {
    // 1段下の主要5節目がすべて揃っている行だけ、割当済みの5列を保持して左から意味順に整列する
    const row1 = rows[1];
    if (row1.length === ROW1_MILESTONE_ORDER.length) {
      const row1ById = new Map<string, number>();
      for (const u of row1) {
        row1ById.set(entries[u].id, u);
      }
      const orderedRow1: number[] = [];
      for (const id of ROW1_MILESTONE_ORDER) {
        const u = row1ById.get(id);
        if (u !== undefined) orderedRow1.push(u);
      }
      if (orderedRow1.length === ROW1_MILESTONE_ORDER.length) {
        const assignedCols = row1.map((u) => colOf[u]).sort((a, b) => a - b);
        for (let i = 0; i < orderedRow1.length; i += 1) {
          const u = orderedRow1[i];
          row1[i] = u;
          colOf[u] = assignedCols[i];
          posX[u] = assignedCols[i];
        }
      }
    }

    // 2段下の thm-31-1 は1段下の thm-42-2 の真下（同列）へ揃える（未掲載時は安全に退避）
    if (rowCount > 2) {
      const row2 = rows[2];
      const idx422 = rows[1].find((u) => entries[u].id === ROW1_ANCHOR_42_2_ID);
      const pos311 = row2.findIndex((u) => entries[u].id === ROW2_UNDER_42_2_ID);
      if (idx422 !== undefined && pos311 >= 0) {
        const idx311 = row2[pos311];
        const targetCol = colOf[idx422];
        if (colOf[idx311] !== targetCol) {
          const { winLeft, winRight } = getRowColumnWindow(2, row2.length, colCount, hasApex);
          let swapPos = row2.findIndex((u) => colOf[u] === targetCol);
          if (swapPos < 0 && targetCol >= winLeft && targetCol <= winRight) {
            colOf[idx311] = targetCol;
            posX[idx311] = targetCol;
            row2.sort((a, b) => colOf[a] - colOf[b]);
          } else {
            if (swapPos < 0) {
              swapPos = pos311;
              let bestDist = Math.abs(colOf[idx311] - targetCol);
              for (let i = 0; i < row2.length; i += 1) {
                const d = Math.abs(colOf[row2[i]] - targetCol);
                if (d < bestDist) {
                  bestDist = d;
                  swapPos = i;
                }
              }
            }
            if (swapPos !== pos311) {
              const other = row2[swapPos];
              const oldCol = colOf[idx311];
              const newCol = colOf[other];
              row2[swapPos] = idx311;
              row2[pos311] = other;
              colOf[idx311] = newCol;
              colOf[other] = oldCol;
              posX[idx311] = newCol;
              posX[other] = oldCol;
            }
          }
        }
      }
    }
  }

  return { colOf, colCount };
}

// ============================================================================
// 4. 直交通路ルーティング（カード非貫通・頂上上部配線ゼロ・レーン/トラック分離）
// ============================================================================

/** 縦通路内の垂直線分を非重複レーン（0, 1, ...）へ割り当てる。 */
function packVerticalLanes(segments: readonly VerticalSegmentReq[]): {
  laneOf: Map<string, number>;
  laneCount: number;
} {
  const laneOf = new Map<string, number>();
  if (segments.length === 0) {
    return { laneOf, laneCount: 0 };
  }

  const sorted = [...segments].sort((a, b) => {
    if (Math.abs(a.sortKey - b.sortKey) > 1e-4) return a.sortKey - b.sortKey;
    if (Math.abs(a.minY - b.minY) > 1e-4) return a.minY - b.minY;
    if (Math.abs(a.maxY - b.maxY) > 1e-4) return b.maxY - a.maxY;
    return a.edgeIndex - b.edgeIndex;
  });

  const PAD = 0.08;
  const lanes: Array<Array<{ minY: number; maxY: number }>> = [];
  for (const seg of sorted) {
    let placed = -1;
    for (let l = 0; l < lanes.length; l += 1) {
      let conflict = false;
      for (const used of lanes[l]) {
        if (seg.minY - PAD <= used.maxY && seg.maxY + PAD >= used.minY) {
          conflict = true;
          break;
        }
      }
      if (!conflict) {
        placed = l;
        break;
      }
    }
    if (placed === -1) {
      placed = lanes.length;
      lanes.push([]);
    }
    lanes[placed].push({ minY: seg.minY, maxY: seg.maxY });
    laneOf.set(seg.id, placed);
  }

  return { laneOf, laneCount: lanes.length };
}

/**
 * 水平通路内の線分群を、交差を減らす優先順で非重複トラック（0, 1, ...）へ割り当てる。
 * 上端フックが他線分のスパン内に入る線分を上位トラックへ、下端フックが入る線分を
 * 下位トラックへ寄せることで、通路内の不要な交差を抑える。
 */
function packHorizontalTracks(segments: readonly HorizontalSegmentReq[]): {
  trackOf: Map<string, number>;
  trackCount: number;
} {
  const trackOf = new Map<string, number>();
  if (segments.length === 0) {
    return { trackOf, trackCount: 0 };
  }

  const m = segments.length;
  const intervals = segments.map((seg) => ({
    seg,
    minX: Math.min(seg.x1, seg.x2),
    maxX: Math.max(seg.x1, seg.x2),
    priority: 0
  }));

  for (let i = 0; i < m; i += 1) {
    const a = intervals[i];
    let score = 0;
    for (let j = 0; j < m; j += 1) {
      if (i === j) continue;
      const b = intervals[j];
      for (const hx of a.seg.topHooks) {
        if (hx > b.minX + 1 && hx < b.maxX - 1) score += 1;
      }
      for (const hx of a.seg.bottomHooks) {
        if (hx > b.minX + 1 && hx < b.maxX - 1) score -= 1;
      }
    }
    a.priority = score;
  }

  const order = Array.from({ length: m }, (_, i) => i).sort((ia, ib) => {
    const a = intervals[ia];
    const b = intervals[ib];
    if (a.priority !== b.priority) return b.priority - a.priority;
    if (Math.abs(a.minX - b.minX) > 1e-4) return a.minX - b.minX;
    const lenA = a.maxX - a.minX;
    const lenB = b.maxX - b.minX;
    if (Math.abs(lenA - lenB) > 1e-4) return lenA - lenB;
    return a.seg.edgeIndex - b.seg.edgeIndex;
  });

  const PAD = 6;
  const tracks: Array<Array<{ minX: number; maxX: number }>> = [];

  for (const idx of order) {
    const item = intervals[idx];
    let placedTrack = -1;
    for (let t = 0; t < tracks.length; t += 1) {
      let conflict = false;
      for (const used of tracks[t]) {
        if (item.minX - PAD <= used.maxX && item.maxX + PAD >= used.minX) {
          conflict = true;
          break;
        }
      }
      if (!conflict) {
        placedTrack = t;
        break;
      }
    }
    if (placedTrack === -1) {
      placedTrack = tracks.length;
      tracks.push([]);
    }
    tracks[placedTrack].push({ minX: item.minX, maxX: item.maxX });
    trackOf.set(item.seg.id, placedTrack);
  }

  return { trackOf, trackCount: tracks.length };
}

/** 1辺上の複数ポートを均等に分散配置する。 */
function distributePortPositions(
  startEdge: number,
  length: number,
  inset: number,
  maxStep: number,
  count: number
): number[] {
  const center = startEdge + length / 2;
  if (count <= 0) return [];
  if (count === 1) return [center];

  const usable = Math.max(0, length - inset * 2);
  const step = Math.min(maxStep, usable / (count - 1));
  const totalSpan = step * (count - 1);
  const first = center - totalSpan / 2;
  return Array.from({ length: count }, (_, i) => first + i * step);
}

/** 連続する重複点・同一直線上の中間点を間引いて簡潔な折れ点列に整える。 */
function simplifyOrthogonalPoints(raw: readonly AtlasPoint[]): AtlasPoint[] {
  const deduped: AtlasPoint[] = [];
  for (const pt of raw) {
    const prev = deduped[deduped.length - 1];
    if (!prev || Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 0.4) {
      deduped.push({
        x: Math.round(pt.x * 10) / 10,
        y: Math.round(pt.y * 10) / 10
      });
    }
  }
  if (deduped.length <= 2) return deduped;

  const out: AtlasPoint[] = [deduped[0]];
  for (let i = 1; i < deduped.length - 1; i += 1) {
    const prev = out[out.length - 1];
    const curr = deduped[i];
    const next = deduped[i + 1];

    const sameX = Math.abs(prev.x - curr.x) < 0.4 && Math.abs(curr.x - next.x) < 0.4;
    const sameY = Math.abs(prev.y - curr.y) < 0.4 && Math.abs(curr.y - next.y) < 0.4;
    const monoY = (prev.y <= curr.y && curr.y <= next.y) || (prev.y >= curr.y && curr.y >= next.y);
    const monoX = (prev.x <= curr.x && curr.x <= next.x) || (prev.x >= curr.x && curr.x >= next.x);

    if ((sameX && monoY) || (sameY && monoX)) {
      continue;
    }
    out.push(curr);
  }
  out.push(deduped[deduped.length - 1]);
  return out;
}

/**
 * 折れ点列から角を少し丸めた SVG path d 文字列を生成する。
 * 始点・終点の直線区間を 55% 以上残すことで、矢尻がカード外周に対して垂直に保たれる。
 */
function buildRoundedPathD(points: readonly AtlasPoint[], maxRadius: number): string {
  if (points.length === 0) return '';
  if (points.length === 1) {
    return `M ${formatCoord(points[0].x)} ${formatCoord(points[0].y)}`;
  }
  if (points.length === 2) {
    return `M ${formatCoord(points[0].x)} ${formatCoord(points[0].y)} L ${formatCoord(
      points[1].x
    )} ${formatCoord(points[1].y)}`;
  }

  const cmds: string[] = [`M ${formatCoord(points[0].x)} ${formatCoord(points[0].y)}`];
  for (let i = 1; i < points.length - 1; i += 1) {
    const prev = points[i - 1];
    const curr = points[i];
    const next = points[i + 1];

    const dx1 = curr.x - prev.x;
    const dy1 = curr.y - prev.y;
    const len1 = Math.hypot(dx1, dy1);

    const dx2 = next.x - curr.x;
    const dy2 = next.y - curr.y;
    const len2 = Math.hypot(dx2, dy2);

    const r = Math.min(maxRadius, len1 * 0.45, len2 * 0.45);
    if (r < 0.8 || len1 < 1e-3 || len2 < 1e-3) {
      cmds.push(`L ${formatCoord(curr.x)} ${formatCoord(curr.y)}`);
      continue;
    }

    const ax = curr.x - (dx1 / len1) * r;
    const ay = curr.y - (dy1 / len1) * r;
    const bx = curr.x + (dx2 / len2) * r;
    const by = curr.y + (dy2 / len2) * r;
    cmds.push(
      `L ${formatCoord(ax)} ${formatCoord(ay)} Q ${formatCoord(curr.x)} ${formatCoord(
        curr.y
      )} ${formatCoord(bx)} ${formatCoord(by)}`
    );
  }

  const last = points[points.length - 1];
  cmds.push(`L ${formatCoord(last.x)} ${formatCoord(last.y)}`);
  return cmds.join(' ');
}

interface GridRoutingContext {
  nodes: readonly AtlasNode[];
  edges: readonly IndexedEdge[];
  apexIdx: number;
  rowCount: number;
  colCount: number;
  occupiedGrid: readonly Uint8Array[];
  corridorLeft: readonly number[];
  corridorRight: readonly number[];
  bandTop: readonly number[];
  bandBottom: readonly number[];
}

function routeAllEdges(ctx: GridRoutingContext): AtlasEdge[] {
  const {
    nodes,
    edges,
    apexIdx,
    rowCount,
    colCount,
    occupiedGrid,
    corridorLeft,
    corridorRight,
    bandTop,
    bandBottom
  } = ctx;

  if (edges.length === 0) return [];

  const hasApex = apexIdx >= 0;
  // 頂上 def-17-3 が存在するとき、頂上より上の水平通路 hb = 0 は一切使わない
  const minBand = hasApex ? 1 : 0;

  const corridorCenterX = (vc: number): number => (corridorLeft[vc] + corridorRight[vc]) / 2;
  const bandCenterY = (hb: number): number => (bandTop[hb] + bandBottom[hb]) / 2;

  const isHorizontalPathClear = (row: number, c1: number, c2: number): boolean => {
    const lo = Math.min(c1, c2);
    const hi = Math.max(c1, c2);
    for (let c = lo + 1; c < hi; c += 1) {
      if (occupiedGrid[row][c]) return false;
    }
    return true;
  };

  const isVerticalPathClear = (col: number, r1: number, r2: number): boolean => {
    const lo = Math.min(r1, r2);
    const hi = Math.max(r1, r2);
    for (let r = lo + 1; r < hi; r += 1) {
      if (occupiedGrid[r][col]) return false;
    }
    return true;
  };

  const vOcc: Array<Array<{ minY: number; maxY: number }>> = Array.from(
    { length: colCount + 1 },
    () => []
  );
  const hOcc: Array<Array<{ minX: number; maxX: number }>> = Array.from(
    { length: rowCount + 1 },
    () => []
  );
  const portLoad = new Map<string, number>();

  const getPortLoad = (nodeIdx: number, side: PortSide): number =>
    portLoad.get(`${nodeIdx}:${side}`) ?? 0;

  const bumpPortLoad = (nodeIdx: number, side: PortSide): void => {
    const key = `${nodeIdx}:${side}`;
    portLoad.set(key, (portLoad.get(key) ?? 0) + 1);
  };

  const portPenalty = (nodeIdx: number, side: PortSide): number => {
    const load = getPortLoad(nodeIdx, side);
    const isVertSide = side === 'left' || side === 'right';
    return load * (isVertSide ? 42 : 22);
  };

  const countVOverlap = (vc: number, minY: number, maxY: number): number => {
    let cnt = 0;
    for (const seg of vOcc[vc]) {
      if (minY <= seg.maxY && maxY >= seg.minY) cnt += 1;
    }
    return cnt;
  };

  const countHOverlap = (hb: number, minX: number, maxX: number): number => {
    let cnt = 0;
    for (const seg of hOcc[hb]) {
      if (minX <= seg.maxX && maxX >= seg.minX) cnt += 1;
    }
    return cnt;
  };

  // 短い辺から順に経路計画を決めることで、短い辺が素直な最短経路を確保できる
  const edgeOrder = edges.map((e) => e.index).sort((ia, ib) => {
    const ea = edges[ia];
    const eb = edges[ib];
    const fa = nodes[ea.fromIdx];
    const ta = nodes[ea.toIdx];
    const fb = nodes[eb.fromIdx];
    const tb = nodes[eb.toIdx];
    const distA = Math.hypot(
      fa.x + fa.width / 2 - (ta.x + ta.width / 2),
      fa.y + fa.height / 2 - (ta.y + ta.height / 2)
    );
    const distB = Math.hypot(
      fb.x + fb.width / 2 - (tb.x + tb.width / 2),
      fb.y + fb.height / 2 - (tb.y + tb.height / 2)
    );
    if (Math.abs(distA - distB) > 1e-4) return distA - distB;
    return ia - ib;
  });

  const routePlans = new Array<EdgeRoutePlan>(edges.length);

  for (const edgeIndex of edgeOrder) {
    const e = edges[edgeIndex];
    const fromNode = nodes[e.fromIdx];
    const toNode = nodes[e.toIdx];
    const c1 = fromNode.col;
    const r1 = fromNode.row;
    const c2 = toNode.col;
    const r2 = toNode.row;
    const dc = c2 - c1;
    const dr = r2 - r1;
    const absDc = Math.abs(dc);
    const absDr = Math.abs(dr);

    const fromCx = fromNode.x + fromNode.width / 2;
    const fromCy = fromNode.y + fromNode.height / 2;
    const toCx = toNode.x + toNode.width / 2;
    const toCy = toNode.y + toNode.height / 2;
    const touchesApex = e.fromIdx === apexIdx || e.toIdx === apexIdx;
    const useVerticalBias = e.edge.kind === 'use' ? -35 : 0;

    // 1. 同一行・間にカード無し -> 直接水平接続
    if (dr === 0 && isHorizontalPathClear(r1, c1, c2)) {
      const fromSide: PortSide = dc > 0 ? 'right' : 'left';
      const toSide: PortSide = dc > 0 ? 'left' : 'right';
      routePlans[edgeIndex] = { edgeIndex, kind: 'direct-h', fromSide, toSide };
      bumpPortLoad(e.fromIdx, fromSide);
      bumpPortLoad(e.toIdx, toSide);
      continue;
    }

    // 2. 同一列・間にカード無し（頂上以外）-> 直接垂直接続
    if (!touchesApex && dc === 0 && isVerticalPathClear(c1, r1, r2)) {
      const fromSide: PortSide = dr > 0 ? 'bottom' : 'top';
      const toSide: PortSide = dr > 0 ? 'top' : 'bottom';
      routePlans[edgeIndex] = { edgeIndex, kind: 'direct-v', fromSide, toSide };
      bumpPortLoad(e.fromIdx, fromSide);
      bumpPortLoad(e.toIdx, toSide);
      continue;
    }

    // 3. 一般候補（adj-h / adj-v / u-h / u-v / hvh / vhv）を統一コストで比較選択
    interface CandidateRoute {
      plan: EdgeRoutePlan;
      score: number;
      vSegs: Array<{ vc: number; minY: number; maxY: number }>;
      hSegs: Array<{ hb: number; minX: number; maxX: number }>;
    }

    const bestBox: { value: CandidateRoute | null } = { value: null };
    const consider = (cand: CandidateRoute): void => {
      if (!bestBox.value || cand.score < bestBox.value.score - 1e-6) {
        bestBox.value = cand;
      }
    };

    const minXSpan = Math.min(fromCx, toCx);
    const maxXSpan = Math.max(fromCx, toCx);
    const minRowPos = Math.min(r1, r2) + 0.5;
    const maxRowPos = Math.max(r1, r2) + 0.5;

    // 候補 A: 隣接行 Z 字 (|dr| === 1) — 頂上接続も下辺から hb = 1 を通って安全に配線
    if (absDr === 1) {
      const hb = Math.max(r1, r2);
      const fromSide: PortSide = dr > 0 ? 'bottom' : 'top';
      const toSide: PortSide = dr > 0 ? 'top' : 'bottom';
      const overlap = countHOverlap(hb, minXSpan, maxXSpan);
      const score =
        Math.abs(fromCx - toCx) +
        Math.abs(fromCy - toCy) +
        overlap * 130 +
        useVerticalBias +
        portPenalty(e.fromIdx, fromSide) +
        portPenalty(e.toIdx, toSide);
      consider({
        plan: { edgeIndex, kind: 'adj-h', fromSide, toSide, hb },
        score,
        vSegs: [],
        hSegs: [{ hb, minX: minXSpan, maxX: maxXSpan }]
      });
    }

    // 候補 B: 隣接列 Z 字 (|dc| === 1、頂上接続は下辺優先のため除外)
    if (!touchesApex && absDc === 1) {
      const vc = Math.max(c1, c2);
      const fromSide: PortSide = dc > 0 ? 'right' : 'left';
      const toSide: PortSide = dc > 0 ? 'left' : 'right';
      const overlap = countVOverlap(vc, minRowPos, maxRowPos);
      const score =
        Math.abs(fromCx - toCx) +
        Math.abs(fromCy - toCy) +
        overlap * 130 +
        portPenalty(e.fromIdx, fromSide) +
        portPenalty(e.toIdx, toSide);
      consider({
        plan: { edgeIndex, kind: 'adj-v', fromSide, toSide, vc },
        score,
        vSegs: [{ vc, minY: minRowPos, maxY: maxRowPos }],
        hSegs: []
      });
    }

    // 候補 C: 同一行の迂回 U 字 (dr === 0)
    if (dr === 0) {
      for (const useAbove of [true, false]) {
        const hb = useAbove ? r1 : r1 + 1;
        if (hb < minBand) continue;
        const fromSide: PortSide = useAbove ? 'top' : 'bottom';
        const toSide: PortSide = useAbove ? 'top' : 'bottom';
        const by = bandCenterY(hb);
        const overlap = countHOverlap(hb, minXSpan, maxXSpan);
        const outerPen = hb === 0 || hb === rowCount ? 70 : 0;
        const apexBandPen = hasApex && hb === 1 ? 80 : 0;
        const score =
          Math.abs(fromCx - toCx) +
          Math.abs(fromCy - by) * 2 +
          overlap * 135 +
          outerPen +
          apexBandPen +
          portPenalty(e.fromIdx, fromSide) +
          portPenalty(e.toIdx, toSide);
        consider({
          plan: { edgeIndex, kind: 'u-h', fromSide, toSide, hb },
          score,
          vSegs: [],
          hSegs: [{ hb, minX: minXSpan, maxX: maxXSpan }]
        });
      }
    }

    // 候補 D: 同一列の迂回 U 字 (dc === 0、頂上以外)
    if (!touchesApex && dc === 0) {
      for (const useLeft of [true, false]) {
        const vc = useLeft ? c1 : c1 + 1;
        const fromSide: PortSide = useLeft ? 'left' : 'right';
        const toSide: PortSide = useLeft ? 'left' : 'right';
        const cx = corridorCenterX(vc);
        const overlap = countVOverlap(vc, minRowPos, maxRowPos);
        const outerPen = vc === 0 || vc === colCount ? 70 : 0;
        const score =
          Math.abs(fromCy - toCy) +
          Math.abs(fromCx - cx) * 2 +
          overlap * 135 +
          outerPen +
          portPenalty(e.fromIdx, fromSide) +
          portPenalty(e.toIdx, toSide);
        consider({
          plan: { edgeIndex, kind: 'u-v', fromSide, toSide, vc },
          score,
          vSegs: [{ vc, minY: minRowPos, maxY: maxRowPos }],
          hSegs: []
        });
      }
    }

    // 候補 E: H-V-H 型 (|dr| >= 2): 上下ポート -> startHb -> vc -> endHb -> 上下ポート
    if (absDr >= 2) {
      const goingDown = dr > 0;
      const fromSide: PortSide = goingDown ? 'bottom' : 'top';
      const toSide: PortSide = goingDown ? 'top' : 'bottom';
      const startHb = goingDown ? r1 + 1 : r1;
      const endHb = goingDown ? r2 : r2 + 1;
      const minHb = Math.min(startHb, endHb);
      const maxHb = Math.max(startHb, endHb);
      const basePortPen = portPenalty(e.fromIdx, fromSide) + portPenalty(e.toIdx, toSide);
      const yDist = Math.abs(fromCy - toCy);

      for (let vc = 0; vc <= colCount; vc += 1) {
        const cx = corridorCenterX(vc);
        const detourX = Math.abs(fromCx - cx) + Math.abs(cx - toCx);
        const vOvl = countVOverlap(vc, minHb, maxHb);
        const hOvlStart = countHOverlap(startHb, Math.min(fromCx, cx), Math.max(fromCx, cx));
        const hOvlEnd = countHOverlap(endHb, Math.min(cx, toCx), Math.max(cx, toCx));
        const outerPen = vc === 0 || vc === colCount ? 85 : 0;

        const score =
          detourX +
          yDist +
          40 +
          useVerticalBias +
          vOvl * 145 +
          (hOvlStart + hOvlEnd) * 75 +
          outerPen +
          basePortPen;

        consider({
          plan: { edgeIndex, kind: 'hvh', fromSide, toSide, startHb, endHb, vc },
          score,
          vSegs: [{ vc, minY: minHb, maxY: maxHb }],
          hSegs: [
            { hb: startHb, minX: Math.min(fromCx, cx), maxX: Math.max(fromCx, cx) },
            { hb: endHb, minX: Math.min(cx, toCx), maxX: Math.max(cx, toCx) }
          ]
        });
      }
    }

    // 候補 F: V-H-V 型 (|dc| >= 2、頂上接続は下辺優先のため除外、hb >= minBand)
    if (!touchesApex && absDc >= 2) {
      const goingRight = dc > 0;
      const fromSide: PortSide = goingRight ? 'right' : 'left';
      const toSide: PortSide = goingRight ? 'left' : 'right';
      const startVc = goingRight ? c1 + 1 : c1;
      const endVc = goingRight ? c2 : c2 + 1;
      const xStartEst = corridorCenterX(startVc);
      const xEndEst = corridorCenterX(endVc);
      const minXMain = Math.min(xStartEst, xEndEst);
      const maxXMain = Math.max(xStartEst, xEndEst);
      const basePortPen = portPenalty(e.fromIdx, fromSide) + portPenalty(e.toIdx, toSide);
      const xDist =
        Math.abs(fromCx - xStartEst) + Math.abs(xStartEst - xEndEst) + Math.abs(xEndEst - toCx);

      for (let hb = minBand; hb <= rowCount; hb += 1) {
        const by = bandCenterY(hb);
        const detourY = Math.abs(fromCy - by) + Math.abs(by - toCy);
        const hOvl = countHOverlap(hb, minXMain, maxXMain);
        const vOvlStart = countVOverlap(startVc, Math.min(r1 + 0.5, hb), Math.max(r1 + 0.5, hb));
        const vOvlEnd = countVOverlap(endVc, Math.min(r2 + 0.5, hb), Math.max(r2 + 0.5, hb));
        const outerPen = hb === 0 || hb === rowCount ? 85 : 0;
        const apexBandPen = hasApex && hb === 1 ? 120 : 0;

        const score =
          xDist +
          detourY +
          40 +
          hOvl * 145 +
          (vOvlStart + vOvlEnd) * 75 +
          outerPen +
          apexBandPen +
          basePortPen;

        consider({
          plan: { edgeIndex, kind: 'vhv', fromSide, toSide, startVc, endVc, hb },
          score,
          vSegs: [
            { vc: startVc, minY: Math.min(r1 + 0.5, hb), maxY: Math.max(r1 + 0.5, hb) },
            { vc: endVc, minY: Math.min(r2 + 0.5, hb), maxY: Math.max(r2 + 0.5, hb) }
          ],
          hSegs: [{ hb, minX: minXMain, maxX: maxXMain }]
        });
      }
    }

    const chosen: CandidateRoute =
      bestBox.value ?? {
        plan: {
          edgeIndex,
          kind: 'adj-h',
          fromSide: dr >= 0 ? 'bottom' : 'top',
          toSide: dr >= 0 ? 'top' : 'bottom',
          hb: Math.max(minBand, Math.max(r1, r2))
        },
        score: 0,
        vSegs: [],
        hSegs: []
      };

    routePlans[edgeIndex] = chosen.plan;
    bumpPortLoad(e.fromIdx, chosen.plan.fromSide);
    bumpPortLoad(e.toIdx, chosen.plan.toSide);
    for (const seg of chosen.vSegs) {
      vOcc[seg.vc].push({ minY: seg.minY, maxY: seg.maxY });
    }
    for (const seg of chosen.hSegs) {
      hOcc[seg.hb].push({ minX: seg.minX, maxX: seg.maxX });
    }
  }

  // 4. すべての垂直通路内線分を収集し、非重複レーン X 座標を確定する
  const verticalReqsByCorridor: VerticalSegmentReq[][] = Array.from(
    { length: colCount + 1 },
    () => []
  );

  for (const plan of routePlans) {
    const e = edges[plan.edgeIndex];
    const fn = nodes[e.fromIdx];
    const tn = nodes[e.toIdx];
    const fCx = fn.x + fn.width / 2;
    const tCx = tn.x + tn.width / 2;

    if ((plan.kind === 'adj-v' || plan.kind === 'u-v') && plan.vc !== undefined) {
      verticalReqsByCorridor[plan.vc].push({
        id: `e-${plan.edgeIndex}`,
        edgeIndex: plan.edgeIndex,
        minY: Math.min(fn.row, tn.row) + 0.5,
        maxY: Math.max(fn.row, tn.row) + 0.5,
        sortKey: (fCx + tCx) * 0.5
      });
    } else if (
      plan.kind === 'hvh' &&
      plan.vc !== undefined &&
      plan.startHb !== undefined &&
      plan.endHb !== undefined
    ) {
      verticalReqsByCorridor[plan.vc].push({
        id: `e-${plan.edgeIndex}`,
        edgeIndex: plan.edgeIndex,
        minY: Math.min(plan.startHb, plan.endHb),
        maxY: Math.max(plan.startHb, plan.endHb),
        sortKey: (fCx + tCx) * 0.5
      });
    } else if (
      plan.kind === 'vhv' &&
      plan.startVc !== undefined &&
      plan.endVc !== undefined &&
      plan.hb !== undefined
    ) {
      verticalReqsByCorridor[plan.startVc].push({
        id: `e-${plan.edgeIndex}-s`,
        edgeIndex: plan.edgeIndex,
        minY: Math.min(fn.row + 0.5, plan.hb),
        maxY: Math.max(fn.row + 0.5, plan.hb),
        sortKey: plan.fromSide === 'right' ? fCx : tCx
      });
      verticalReqsByCorridor[plan.endVc].push({
        id: `e-${plan.edgeIndex}-e`,
        edgeIndex: plan.edgeIndex,
        minY: Math.min(tn.row + 0.5, plan.hb),
        maxY: Math.max(tn.row + 0.5, plan.hb),
        sortKey: plan.toSide === 'left' ? tCx : fCx
      });
    }
  }

  const laneXMap = new Map<string, number>();
  for (let vc = 0; vc <= colCount; vc += 1) {
    const { laneOf, laneCount } = packVerticalLanes(verticalReqsByCorridor[vc]);
    if (laneCount === 0) continue;

    const leftPad = vc === 0 ? OUTER_EDGE_INSET : CORRIDOR_CLEARANCE_X;
    const rightPad = vc === colCount ? OUTER_EDGE_INSET : CORRIDOR_CLEARANCE_X;
    const leftBound = corridorLeft[vc] + leftPad;
    const rightBound = corridorRight[vc] - rightPad;
    const center = (leftBound + rightBound) / 2;

    if (laneCount === 1 || rightBound <= leftBound) {
      for (const segId of laneOf.keys()) {
        laneXMap.set(segId, center);
      }
    } else {
      const usable = rightBound - leftBound;
      const step = Math.min(LANE_SPACING_X, usable / (laneCount - 1));
      const span = step * (laneCount - 1);
      const firstX = center - span / 2;
      for (const [segId, laneIdx] of laneOf.entries()) {
        laneXMap.set(segId, firstX + laneIdx * step);
      }
    }
  }

  // 5. 各カード 4 辺のポート座標を相手/通路方向順に並べて確定する
  const portRequestsByNodeSide = new Map<string, PortRequest[]>();
  const addPortRequest = (req: PortRequest): void => {
    const key = `${req.nodeIdx}:${req.side}`;
    const list = portRequestsByNodeSide.get(key);
    if (list) list.push(req);
    else portRequestsByNodeSide.set(key, [req]);
  };

  for (const plan of routePlans) {
    const e = edges[plan.edgeIndex];
    const fn = nodes[e.fromIdx];
    const tn = nodes[e.toIdx];
    const fCx = fn.x + fn.width / 2;
    const fCy = fn.y + fn.height / 2;
    const tCx = tn.x + tn.width / 2;
    const tCy = tn.y + tn.height / 2;

    const fromHorizontal = plan.fromSide === 'top' || plan.fromSide === 'bottom';
    const toHorizontal = plan.toSide === 'top' || plan.toSide === 'bottom';

    let startSortKey = fromHorizontal ? tCx : tCy;
    let endSortKey = toHorizontal ? fCx : fCy;

    if (plan.kind === 'hvh' && plan.vc !== undefined) {
      const lx = laneXMap.get(`e-${plan.edgeIndex}`) ?? corridorCenterX(plan.vc);
      startSortKey = lx;
      endSortKey = lx;
    } else if (plan.kind === 'vhv' && plan.hb !== undefined) {
      const by = bandCenterY(plan.hb);
      startSortKey = by;
      endSortKey = by;
    }

    addPortRequest({
      edgeIndex: plan.edgeIndex,
      nodeIdx: e.fromIdx,
      side: plan.fromSide,
      end: 'start',
      sortKey: startSortKey,
      tieKey: fromHorizontal ? tCy : tCx
    });
    addPortRequest({
      edgeIndex: plan.edgeIndex,
      nodeIdx: e.toIdx,
      side: plan.toSide,
      end: 'end',
      sortKey: endSortKey,
      tieKey: toHorizontal ? fCy : fCx
    });
  }

  const startPointOfEdge = new Array<AtlasPoint>(edges.length);
  const endPointOfEdge = new Array<AtlasPoint>(edges.length);

  for (const list of portRequestsByNodeSide.values()) {
    list.sort((a, b) => {
      if (Math.abs(a.sortKey - b.sortKey) > 1e-4) return a.sortKey - b.sortKey;
      if (Math.abs(a.tieKey - b.tieKey) > 1e-4) return a.tieKey - b.tieKey;
      return a.edgeIndex - b.edgeIndex;
    });

    const sample = list[0];
    const node = nodes[sample.nodeIdx];
    const isHorizontalSide = sample.side === 'top' || sample.side === 'bottom';
    const coords = isHorizontalSide
      ? distributePortPositions(node.x, node.width, PORT_EDGE_INSET_X, MAX_PORT_STEP_X, list.length)
      : distributePortPositions(
          node.y,
          node.height,
          PORT_EDGE_INSET_Y,
          MAX_PORT_STEP_Y,
          list.length
        );

    for (let i = 0; i < list.length; i += 1) {
      const req = list[i];
      const kind = edges[req.edgeIndex].edge.kind;
      const gap = req.end === 'start' ? START_GAP_BY_KIND[kind] : END_GAP_BY_KIND[kind];

      let pt: AtlasPoint;
      switch (req.side) {
        case 'top':
          pt = { x: coords[i], y: node.y - gap };
          break;
        case 'bottom':
          pt = { x: coords[i], y: node.y + node.height + gap };
          break;
        case 'left':
          pt = { x: node.x - gap, y: coords[i] };
          break;
        case 'right':
          pt = { x: node.x + node.width + gap, y: coords[i] };
          break;
      }

      if (req.end === 'start') {
        startPointOfEdge[req.edgeIndex] = pt;
      } else {
        endPointOfEdge[req.edgeIndex] = pt;
      }
    }
  }

  // 6. 実ポート座標・確定レーン X を用いてすべての水平通路トラック Y を一括確定する
  const horizReqsByBand: HorizontalSegmentReq[][] = Array.from({ length: rowCount + 1 }, () => []);

  for (const plan of routePlans) {
    const e = edges[plan.edgeIndex];
    const sp = startPointOfEdge[plan.edgeIndex];
    const ep = endPointOfEdge[plan.edgeIndex];
    const fn = nodes[e.fromIdx];
    const tn = nodes[e.toIdx];

    if (plan.kind === 'adj-h' && plan.hb !== undefined) {
      if (Math.abs(sp.x - ep.x) >= 1.5) {
        const goingUp = fn.row > tn.row;
        horizReqsByBand[plan.hb].push({
          id: `e-${plan.edgeIndex}`,
          edgeIndex: plan.edgeIndex,
          x1: sp.x,
          x2: ep.x,
          topHooks: [goingUp ? ep.x : sp.x],
          bottomHooks: [goingUp ? sp.x : ep.x]
        });
      }
    } else if (plan.kind === 'u-h' && plan.hb !== undefined) {
      const above = plan.fromSide === 'top';
      horizReqsByBand[plan.hb].push({
        id: `e-${plan.edgeIndex}`,
        edgeIndex: plan.edgeIndex,
        x1: sp.x,
        x2: ep.x,
        topHooks: above ? [] : [sp.x, ep.x],
        bottomHooks: above ? [sp.x, ep.x] : []
      });
    } else if (
      plan.kind === 'hvh' &&
      plan.startHb !== undefined &&
      plan.endHb !== undefined &&
      plan.vc !== undefined
    ) {
      const lx = laneXMap.get(`e-${plan.edgeIndex}`) ?? corridorCenterX(plan.vc);
      const goingUp = fn.row > tn.row;
      horizReqsByBand[plan.startHb].push({
        id: `e-${plan.edgeIndex}-s`,
        edgeIndex: plan.edgeIndex,
        x1: sp.x,
        x2: lx,
        topHooks: goingUp ? [lx] : [sp.x],
        bottomHooks: goingUp ? [sp.x] : [lx]
      });
      horizReqsByBand[plan.endHb].push({
        id: `e-${plan.edgeIndex}-e`,
        edgeIndex: plan.edgeIndex,
        x1: lx,
        x2: ep.x,
        topHooks: goingUp ? [ep.x] : [lx],
        bottomHooks: goingUp ? [lx] : [ep.x]
      });
    } else if (
      plan.kind === 'vhv' &&
      plan.hb !== undefined &&
      plan.startVc !== undefined &&
      plan.endVc !== undefined
    ) {
      const xStart = laneXMap.get(`e-${plan.edgeIndex}-s`) ?? corridorCenterX(plan.startVc);
      const xEnd = laneXMap.get(`e-${plan.edgeIndex}-e`) ?? corridorCenterX(plan.endVc);
      const by = bandCenterY(plan.hb);
      const topHooks: number[] = [];
      const bottomHooks: number[] = [];
      if (sp.y < by) topHooks.push(xStart);
      else if (sp.y > by) bottomHooks.push(xStart);
      if (ep.y < by) topHooks.push(xEnd);
      else if (ep.y > by) bottomHooks.push(xEnd);

      horizReqsByBand[plan.hb].push({
        id: `e-${plan.edgeIndex}`,
        edgeIndex: plan.edgeIndex,
        x1: xStart,
        x2: xEnd,
        topHooks,
        bottomHooks
      });
    }
  }

  const trackYMap = new Map<string, number>();
  for (let hb = 0; hb <= rowCount; hb += 1) {
    const { trackOf, trackCount } = packHorizontalTracks(horizReqsByBand[hb]);
    if (trackCount === 0) continue;

    const topPad = hb === 0 ? OUTER_EDGE_INSET : BAND_CLEARANCE_Y;
    const bottomPad = hb === rowCount ? OUTER_EDGE_INSET : BAND_CLEARANCE_Y;
    const topBound = bandTop[hb] + topPad;
    const bottomBound = bandBottom[hb] - bottomPad;
    const centerY = (topBound + bottomBound) / 2;

    if (trackCount === 1 || bottomBound <= topBound) {
      for (const segId of trackOf.keys()) {
        trackYMap.set(segId, centerY);
      }
    } else {
      const usableH = bottomBound - topBound;
      const step = Math.min(TRACK_SPACING_Y, usableH / (trackCount - 1));
      const span = step * (trackCount - 1);
      const firstY = centerY - span / 2;
      for (const [segId, tIdx] of trackOf.entries()) {
        trackYMap.set(segId, firstY + tIdx * step);
      }
    }
  }

  // 7. 折れ点列と角丸 SVG path d を生成
  const atlasEdges: AtlasEdge[] = new Array<AtlasEdge>(edges.length);
  const directHCrankCount = new Map<number, number>();
  const directVCrankCount = new Map<number, number>();

  for (const plan of routePlans) {
    const e = edges[plan.edgeIndex];
    const fn = nodes[e.fromIdx];
    const tn = nodes[e.toIdx];
    const sp = startPointOfEdge[plan.edgeIndex];
    const ep = endPointOfEdge[plan.edgeIndex];
    let rawPoints: AtlasPoint[];

    if (plan.kind === 'direct-h') {
      if (Math.abs(sp.y - ep.y) < 1.5) {
        rawPoints = [sp, ep];
      } else {
        const vc = tn.col > fn.col ? fn.col + 1 : fn.col;
        const seq = directHCrankCount.get(vc) ?? 0;
        directHCrankCount.set(vc, seq + 1);
        const offset = ((seq % 5) - 2) * 5;
        const midX = clamp(
          corridorCenterX(vc) + offset,
          corridorLeft[vc] + CORRIDOR_CLEARANCE_X,
          corridorRight[vc] - CORRIDOR_CLEARANCE_X
        );
        rawPoints = [sp, { x: midX, y: sp.y }, { x: midX, y: ep.y }, ep];
      }
    } else if (plan.kind === 'direct-v') {
      if (Math.abs(sp.x - ep.x) < 1.5) {
        rawPoints = [sp, ep];
      } else {
        const hb = tn.row > fn.row ? fn.row + 1 : fn.row;
        const seq = directVCrankCount.get(hb) ?? 0;
        directVCrankCount.set(hb, seq + 1);
        const offset = ((seq % 5) - 2) * 5;
        const midY = clamp(
          bandCenterY(hb) + offset,
          bandTop[hb] + BAND_CLEARANCE_Y,
          bandBottom[hb] - BAND_CLEARANCE_Y
        );
        rawPoints = [sp, { x: sp.x, y: midY }, { x: ep.x, y: midY }, ep];
      }
    } else if (plan.kind === 'adj-h' && plan.hb !== undefined) {
      if (Math.abs(sp.x - ep.x) < 1.5) {
        rawPoints = [sp, ep];
      } else {
        const midY = trackYMap.get(`e-${plan.edgeIndex}`) ?? bandCenterY(plan.hb);
        rawPoints = [sp, { x: sp.x, y: midY }, { x: ep.x, y: midY }, ep];
      }
    } else if (plan.kind === 'adj-v' && plan.vc !== undefined) {
      if (Math.abs(sp.y - ep.y) < 1.5) {
        rawPoints = [sp, ep];
      } else {
        const midX = laneXMap.get(`e-${plan.edgeIndex}`) ?? corridorCenterX(plan.vc);
        rawPoints = [sp, { x: midX, y: sp.y }, { x: midX, y: ep.y }, ep];
      }
    } else if (plan.kind === 'u-h' && plan.hb !== undefined) {
      const midY = trackYMap.get(`e-${plan.edgeIndex}`) ?? bandCenterY(plan.hb);
      rawPoints = [sp, { x: sp.x, y: midY }, { x: ep.x, y: midY }, ep];
    } else if (plan.kind === 'u-v' && plan.vc !== undefined) {
      const midX = laneXMap.get(`e-${plan.edgeIndex}`) ?? corridorCenterX(plan.vc);
      rawPoints = [sp, { x: midX, y: sp.y }, { x: midX, y: ep.y }, ep];
    } else if (
      plan.kind === 'hvh' &&
      plan.startHb !== undefined &&
      plan.endHb !== undefined &&
      plan.vc !== undefined
    ) {
      const lx = laneXMap.get(`e-${plan.edgeIndex}`) ?? corridorCenterX(plan.vc);
      const yStart = trackYMap.get(`e-${plan.edgeIndex}-s`) ?? bandCenterY(plan.startHb);
      const yEnd = trackYMap.get(`e-${plan.edgeIndex}-e`) ?? bandCenterY(plan.endHb);
      rawPoints = [
        sp,
        { x: sp.x, y: yStart },
        { x: lx, y: yStart },
        { x: lx, y: yEnd },
        { x: ep.x, y: yEnd },
        ep
      ];
    } else if (
      plan.kind === 'vhv' &&
      plan.hb !== undefined &&
      plan.startVc !== undefined &&
      plan.endVc !== undefined
    ) {
      const xStart = laneXMap.get(`e-${plan.edgeIndex}-s`) ?? corridorCenterX(plan.startVc);
      const xEnd = laneXMap.get(`e-${plan.edgeIndex}-e`) ?? corridorCenterX(plan.endVc);
      const midY = trackYMap.get(`e-${plan.edgeIndex}`) ?? bandCenterY(plan.hb);
      rawPoints = [
        sp,
        { x: xStart, y: sp.y },
        { x: xStart, y: midY },
        { x: xEnd, y: midY },
        { x: xEnd, y: ep.y },
        ep
      ];
    } else {
      rawPoints = [sp, ep];
    }

    const points = simplifyOrthogonalPoints(rawPoints);
    const d = buildRoundedPathD(points, CORNER_RADIUS);

    atlasEdges[plan.edgeIndex] = {
      id: e.edgeId,
      edge: e.edge,
      d,
      points
    };
  }

  return atlasEdges;
}

// ============================================================================
// メインエントリ: buildAtlasLayout
// ============================================================================

export function buildAtlasLayout(graph: GuideGraph): AtlasLayout {
  const entries = collectEntries(graph);
  const n = entries.length;
  if (n === 0) {
    return {
      width: 0,
      height: 0,
      nodes: [],
      edges: [],
      byId: new Map<string, AtlasNode>()
    };
  }

  const indexById = new Map<string, number>();
  for (let i = 0; i < n; i += 1) {
    indexById.set(entries[i].id, i);
  }

  const edges = collectEdges(graph, entries, indexById);

  // def-17-3 が存在し、外部へ出る use 辺を持たない場合は最上段中央の単独頂点に据える
  const rawApexIdx = indexById.get(APEX_ID) ?? -1;
  let apexIdx = rawApexIdx;
  if (apexIdx >= 0) {
    const apexHasOutUse = edges.some((e) => e.edge.kind === 'use' && e.fromIdx === apexIdx);
    if (apexHasOutUse) {
      apexIdx = -1;
    }
  }
  const hasApex = apexIdx >= 0;

  // 単一項目グラフの高速パス
  if (n === 1) {
    const cardW = hasApex ? APEX_WIDTH : NODE_WIDTH;
    const cardH = hasApex ? APEX_HEIGHT : NODE_HEIGHT;
    const totalWidth = Math.ceil((cardW + OUTER_PAD_X * 2) / 2) * 2;
    const totalHeight = TOP_PAD + cardH + BOTTOM_PAD;
    const node: AtlasNode = {
      id: entries[0].id,
      entry: entries[0],
      x: totalWidth / 2 - cardW / 2,
      y: TOP_PAD,
      width: cardW,
      height: cardH,
      row: 0,
      col: 0
    };
    return {
      width: totalWidth,
      height: totalHeight,
      nodes: [node],
      edges: [],
      byId: new Map<string, AtlasNode>([[node.id, node]])
    };
  }

  // 1. グラフ解析（use-DAG・頂上距離・上段優先度・水平主題位置）
  const { inUse, outUse } = buildAcyclicUseGraph(n, edges, apexIdx);
  const { longestPrereqDepth, longestToSink } = analyzeUseDag(n, inUse, outUse, apexIdx);
  const distToApex = computeUndirectedDistances(n, edges, apexIdx);
  const apexPriority = computeApexPriority(
    entries,
    edges,
    inUse,
    outUse,
    longestPrereqDepth,
    longestToSink,
    distToApex,
    apexIdx
  );
  const semanticX = computeSemanticX(entries, edges, outUse, longestToSink, apexIdx);
  const adj = buildAdjacency(n, edges);

  // 2. Coffman–Graham 型の上向き山型層化 + 重み付き中央値／バリセンタ掃引と列割当
  const { rows, rowOf } = assignMountainRows(
    entries,
    adj,
    inUse,
    outUse,
    longestPrereqDepth,
    apexPriority,
    semanticX,
    apexIdx
  );
  const { colOf, colCount } = orderRowsAndAssignColumns(
    entries,
    adj,
    rows,
    rowOf,
    semanticX,
    apexIdx
  );
  const rowCount = rows.length;

  // 3. 主題ごとのわずかな水平区切りを算出し、列座標と通路境界を確定する
  const colExtraGapBefore = new Array<number>(colCount).fill(0);
  if (colCount >= 8) {
    const colSemSum = new Float64Array(colCount);
    const colSemCnt = new Int32Array(colCount);
    for (let u = 0; u < n; u += 1) {
      if (u === apexIdx) continue;
      const c = colOf[u];
      colSemSum[c] += semanticX[u];
      colSemCnt[c] += 1;
    }
    const colMean = new Array<number>(colCount).fill(0.5);
    for (let c = 0; c < colCount; c += 1) {
      if (colSemCnt[c] > 0) {
        colMean[c] = colSemSum[c] / colSemCnt[c];
      } else if (c > 0) {
        colMean[c] = colMean[c - 1];
      }
    }

    const usedThreshold = new Set<number>();
    for (let c = 1; c < colCount; c += 1) {
      for (let ti = 0; ti < TOPIC_SPLIT_THRESHOLDS.length; ti += 1) {
        if (usedThreshold.has(ti)) continue;
        const th = TOPIC_SPLIT_THRESHOLDS[ti];
        if (colMean[c - 1] < th && colMean[c] >= th) {
          colExtraGapBefore[c] = TOPIC_GAP_EXTRA;
          usedThreshold.add(ti);
          break;
        }
      }
    }
  }

  const colLeft = new Array<number>(colCount);
  const colRight = new Array<number>(colCount);
  let cursorX = 0;
  for (let c = 0; c < colCount; c += 1) {
    if (c > 0) {
      cursorX += COL_GAP + colExtraGapBefore[c];
    }
    colLeft[c] = cursorX;
    colRight[c] = cursorX + NODE_WIDTH;
    cursorX = colRight[c];
  }
  const rawGridWidth = colRight[colCount - 1];

  // 画布幅を偶数にして頂上カード中心 totalWidth / 2 を厳密整数一致させる
  const minContentWidth = hasApex ? Math.max(rawGridWidth, APEX_WIDTH) : rawGridWidth;
  const totalWidth = Math.ceil((minContentWidth + OUTER_PAD_X * 2) / 2) * 2;
  const gridOffsetX = Math.floor((totalWidth - rawGridWidth) / 2);
  for (let c = 0; c < colCount; c += 1) {
    colLeft[c] += gridOffsetX;
    colRight[c] += gridOffsetX;
  }

  const corridorLeft = new Array<number>(colCount + 1);
  const corridorRight = new Array<number>(colCount + 1);
  corridorLeft[0] = 0;
  corridorRight[0] = colLeft[0];
  for (let vc = 1; vc < colCount; vc += 1) {
    corridorLeft[vc] = colRight[vc - 1];
    corridorRight[vc] = colLeft[vc];
  }
  corridorLeft[colCount] = colRight[colCount - 1];
  corridorRight[colCount] = totalWidth;

  // 行座標と水平通路境界（上端余白 TOP_PAD = 60px）
  const rowTop = new Array<number>(rowCount);
  const rowBottom = new Array<number>(rowCount);
  let cursorY = TOP_PAD;
  for (let r = 0; r < rowCount; r += 1) {
    const h = hasApex && r === 0 ? APEX_HEIGHT : NODE_HEIGHT;
    rowTop[r] = cursorY;
    rowBottom[r] = cursorY + h;
    cursorY = rowBottom[r] + (hasApex && r === 0 ? APEX_ROW_GAP : ROW_GAP);
  }
  const totalHeight = rowBottom[rowCount - 1] + BOTTOM_PAD;

  const bandTop = new Array<number>(rowCount + 1);
  const bandBottom = new Array<number>(rowCount + 1);
  bandTop[0] = 0;
  bandBottom[0] = rowTop[0];
  for (let hb = 1; hb < rowCount; hb += 1) {
    bandTop[hb] = rowBottom[hb - 1];
    bandBottom[hb] = rowTop[hb];
  }
  bandTop[rowCount] = rowBottom[rowCount - 1];
  bandBottom[rowCount] = totalHeight;

  // 4. AtlasNode とグリッド占有テーブルの確定
  const nodes: AtlasNode[] = new Array<AtlasNode>(n);
  const byId = new Map<string, AtlasNode>();
  const occupiedGrid: Uint8Array[] = Array.from({ length: rowCount }, () => new Uint8Array(colCount));

  for (let i = 0; i < n; i += 1) {
    const entry = entries[i];
    const isApex = i === apexIdx;
    const width = isApex ? APEX_WIDTH : NODE_WIDTH;
    const height = isApex ? APEX_HEIGHT : NODE_HEIGHT;
    const row = rowOf[i];
    const col = colOf[i];
    const x = isApex ? totalWidth / 2 - APEX_WIDTH / 2 : colLeft[col];
    const y = rowTop[row];

    occupiedGrid[row][col] = 1;

    const node: AtlasNode = {
      id: entry.id,
      entry,
      x,
      y,
      width,
      height,
      row,
      col
    };
    nodes[i] = node;
    byId.set(entry.id, node);
  }

  // 5. 全辺の直交通路ルーティング
  const atlasEdges = routeAllEdges({
    nodes,
    edges,
    apexIdx,
    rowCount,
    colCount,
    occupiedGrid,
    corridorLeft,
    corridorRight,
    bandTop,
    bandBottom
  });

  // ノード配列は行・列順で決定的に整列して返す
  const orderedNodes = [...nodes].sort((a, b) => {
    if (a.row !== b.row) return a.row - b.row;
    if (a.col !== b.col) return a.col - b.col;
    return a.id.localeCompare(b.id);
  });

  return {
    width: totalWidth,
    height: totalHeight,
    nodes: orderedNodes,
    edges: atlasEdges,
    byId
  };
}
