import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject
} from 'react';
import { MathInline } from './Math';
import './ContourDeformationFigure.css';

/* ============================================================================
 * 型定義・定数（検算可能な純関数モジュール）
 * ============================================================================ */

export interface Complex {
  re: number;
  im: number;
}

export type IntegrandId = 'inv-z' | 'two-poles' | 'gauss' | 'inv-z2';
export type ContourTemplateId = 'free' | 'rectangle' | 'keyhole' | 'hankel';
export type ProximityStatus = 'safe' | 'warning' | 'blocked';
export type BranchCutKind = 'none' | 'neg-real' | 'pos-real';

export type ContourSegment =
  | {
      kind: 'line';
      from: Complex;
      to: Complex;
    }
  | {
      kind: 'arc';
      center: Complex;
      radius: number;
      startAngle: number;
      endAngle: number;
    };

export interface ContourSpec {
  segments: ContourSegment[];
  isClosed: boolean;
  startPoint: Complex;
  endPoint: Complex;
  branchCut: BranchCutKind;
}

export interface SingularityInfo {
  point: Complex;
  label: string;
}

export interface IntegrandMeta {
  id: IntegrandId;
  shortLabel: string;
  buttonTex: string;
  tex: string;
  singularities: readonly SingularityInfo[];
  hasGlobalPrimitiveOffPoles: boolean;
}

export interface WindingEntry {
  singularity: Complex;
  label: string;
  winding: number | null;
}

export interface ContourEvaluation {
  isClosed: boolean;
  startPoint: Complex;
  endPoint: Complex;
  minDistance: number;
  nearestSingularity: Complex | null;
  status: ProximityStatus;
  integral: Complex | null;
  normalized: Complex | null;
  windingNumbers: WindingEntry[] | null;
}

const TWO_PI = 2 * Math.PI;
const MAX_SUBDIV_DEPTH = 14;
const BASE_PANEL_MAX_LEN = 0.35;

export const SINGULARITY_WARN_DIST = 0.01;
export const SINGULARITY_BLOCK_DIST = 0.001;
/** 浮動小数演算の丸め誤差（例：1 − 0.99 = 0.010000000000000009）を境界上とみなす許容幅 */
export const SINGULARITY_DIST_EPS = 1e-13;
/** 鍵穴路・打切りハンケル路で実軸の切断から離す固定半幅（r 変更時もハンケル端点を固定するため定数） */
export const SLIT_HALF_GAP = 0.08;
export const MIN_RADIUS_GAP = 0.2;

/** 特異点までの最小距離に対する警告・計算停止判定（1e-13 の浮動小数誤差を境界上とみなす） */
export function classifyProximityStatus(minDistance: number): ProximityStatus {
  if (minDistance < SINGULARITY_BLOCK_DIST - SINGULARITY_DIST_EPS) {
    return 'blocked';
  }
  if (minDistance <= SINGULARITY_WARN_DIST + SINGULARITY_DIST_EPS) {
    return 'warning';
  }
  return 'safe';
}

/**
 * 8点ガウス＝ルジャンドル求積の節点と重み（[-1, 1] 上、倍精度 17 桁）
 */
export const GAUSS_LEGENDRE_8: readonly { node: number; weight: number }[] = [
  { node: -0.96028985649753623, weight: 0.10122853629037626 },
  { node: -0.79666647741362674, weight: 0.22238103445337447 },
  { node: -0.52553240991632899, weight: 0.31370664587788729 },
  { node: -0.1834346424956498, weight: 0.36268378337836198 },
  { node: 0.1834346424956498, weight: 0.36268378337836198 },
  { node: 0.52553240991632899, weight: 0.31370664587788729 },
  { node: 0.79666647741362674, weight: 0.22238103445337447 },
  { node: 0.96028985649753623, weight: 0.10122853629037626 }
];

export const INTEGRAND_METAS: readonly IntegrandMeta[] = [
  {
    id: 'inv-z',
    shortLabel: '1/z',
    buttonTex: '\\frac{1}{z}',
    tex: 'f(z) = \\frac{1}{z}',
    singularities: [{ point: { re: 0, im: 0 }, label: 'z = 0' }],
    hasGlobalPrimitiveOffPoles: false
  },
  {
    id: 'two-poles',
    shortLabel: '1/(z−1) + 1/(z+1)',
    buttonTex: '\\frac{1}{z - 1} + \\frac{1}{z + 1}',
    tex: 'f(z) = \\frac{1}{z - 1} + \\frac{1}{z + 1}',
    singularities: [
      { point: { re: -1, im: 0 }, label: 'z = −1' },
      { point: { re: 1, im: 0 }, label: 'z = +1' }
    ],
    hasGlobalPrimitiveOffPoles: false
  },
  {
    id: 'gauss',
    shortLabel: 'exp(−z²)',
    buttonTex: 'e^{-z^2}',
    tex: 'f(z) = e^{-z^2}',
    singularities: [],
    hasGlobalPrimitiveOffPoles: true
  },
  {
    id: 'inv-z2',
    shortLabel: '1/z²',
    buttonTex: '\\frac{1}{z^2}',
    tex: 'f(z) = \\frac{1}{z^2}',
    singularities: [{ point: { re: 0, im: 0 }, label: 'z = 0' }],
    hasGlobalPrimitiveOffPoles: true
  }
];

export function getIntegrandMeta(fnId: IntegrandId): IntegrandMeta {
  switch (fnId) {
    case 'inv-z':
      return INTEGRAND_METAS[0];
    case 'two-poles':
      return INTEGRAND_METAS[1];
    case 'gauss':
      return INTEGRAND_METAS[2];
    case 'inv-z2':
      return INTEGRAND_METAS[3];
  }
}

/* ============================================================================
 * 純粋な複素関数評価・幾何距離・経路構成・適応求積・巻き数計算
 * ============================================================================ */

export function evaluateIntegrand(fnId: IntegrandId, z: Complex): Complex {
  const x = z.re;
  const y = z.im;
  switch (fnId) {
    case 'inv-z': {
      const denom = x * x + y * y;
      return { re: x / denom, im: -y / denom };
    }
    case 'two-poles': {
      const x1 = x - 1;
      const d1 = x1 * x1 + y * y;
      const x2 = x + 1;
      const d2 = x2 * x2 + y * y;
      return {
        re: x1 / d1 + x2 / d2,
        im: -y / d1 - y / d2
      };
    }
    case 'gauss': {
      const expPart = Math.exp(y * y - x * x);
      const phase = -2 * x * y;
      return {
        re: expPart * Math.cos(phase),
        im: expPart * Math.sin(phase)
      };
    }
    case 'inv-z2': {
      const denom = x * x + y * y;
      const invRe = x / denom;
      const invIm = -y / denom;
      return {
        re: invRe * invRe - invIm * invIm,
        im: 2 * invRe * invIm
      };
    }
  }
}

/** 点 p から線分 [a, b] までの厳密最小距離（垂線の足および端点比較） */
export function distancePointToLineSegment(p: Complex, a: Complex, b: Complex): number {
  const vx = b.re - a.re;
  const vy = b.im - a.im;
  const lenSq = vx * vx + vy * vy;
  if (lenSq === 0) {
    return Math.hypot(p.re - a.re, p.im - a.im);
  }
  const wx = p.re - a.re;
  const wy = p.im - a.im;
  const t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / lenSq));
  const projX = a.re + t * vx;
  const projY = a.im + t * vy;
  return Math.hypot(p.re - projX, p.im - projY);
}

/** 点 p から円弧（中心 center・半径 radius・角度 startAngle → endAngle）までの厳密最小距離 */
export function distancePointToArc(
  p: Complex,
  center: Complex,
  radius: number,
  startAngle: number,
  endAngle: number
): number {
  const sx = center.re + radius * Math.cos(startAngle);
  const sy = center.im + radius * Math.sin(startAngle);
  const ex = center.re + radius * Math.cos(endAngle);
  const ey = center.im + radius * Math.sin(endAngle);
  let best = Math.min(Math.hypot(p.re - sx, p.im - sy), Math.hypot(p.re - ex, p.im - ey));

  const dx = p.re - center.re;
  const dy = p.im - center.im;
  const distCenter = Math.hypot(dx, dy);
  if (distCenter < 1e-15) {
    return radius;
  }

  const thetaMin = Math.min(startAngle, endAngle);
  const thetaMax = Math.max(startAngle, endAngle);
  const span = thetaMax - thetaMin;

  if (span >= TWO_PI - 1e-12) {
    return Math.abs(distCenter - radius);
  }

  const phi = Math.atan2(dy, dx);
  const offset = (((phi - thetaMin) % TWO_PI) + TWO_PI) % TWO_PI;
  if (offset <= span + 1e-12) {
    best = Math.min(best, Math.abs(distCenter - radius));
  }
  return best;
}

export function distancePointToSegment(p: Complex, seg: ContourSegment): number {
  if (seg.kind === 'line') {
    return distancePointToLineSegment(p, seg.from, seg.to);
  }
  return distancePointToArc(p, seg.center, seg.radius, seg.startAngle, seg.endAngle);
}

export function computeMinDistanceToSingularities(
  segments: readonly ContourSegment[],
  singularities: readonly Complex[]
): { minDistance: number; nearestSingularity: Complex | null } {
  if (singularities.length === 0 || segments.length === 0) {
    return { minDistance: Number.POSITIVE_INFINITY, nearestSingularity: null };
  }
  let minDistance = Number.POSITIVE_INFINITY;
  let nearestSingularity: Complex | null = null;
  for (const pole of singularities) {
    for (const seg of segments) {
      const d = distancePointToSegment(pole, seg);
      if (d < minDistance) {
        minDistance = d;
        nearestSingularity = pole;
      }
    }
  }
  return { minDistance, nearestSingularity };
}

/** 鍵穴路・打切りハンケル路で 0 < SLIT_HALF_GAP < r < R を保証する半径調整関数 */
export function clampRadiiPair(
  rawR: number,
  rawBigR: number,
  rMin: number,
  rMax: number,
  bigRMin: number,
  bigRMax: number,
  anchor: 'r' | 'R'
): { r: number; R: number } {
  const safeRMin = Math.max(rMin, SLIT_HALF_GAP + 0.05);
  let r = Math.max(safeRMin, Math.min(rMax, rawR));
  let R = Math.max(bigRMin, Math.min(bigRMax, rawBigR));

  if (anchor === 'r') {
    if (r > R - MIN_RADIUS_GAP + 1e-9) {
      R = Math.min(bigRMax, r + MIN_RADIUS_GAP);
      r = Math.min(r, R - MIN_RADIUS_GAP);
    }
  } else {
    if (R < safeRMin + MIN_RADIUS_GAP - 1e-9) {
      R = Math.min(bigRMax, safeRMin + MIN_RADIUS_GAP);
    }
    const maxAllowedR = Math.min(rMax, R - MIN_RADIUS_GAP);
    r = Math.max(safeRMin, Math.min(maxAllowedR, r));
  }

  return {
    r: Math.round(r * 100) / 100,
    R: Math.round(R * 100) / 100
  };
}

export function buildFreePolygonContour(vertices: readonly Complex[]): ContourSpec {
  const n = vertices.length;
  const segments: ContourSegment[] = [];
  for (let i = 0; i < n; i += 1) {
    segments.push({
      kind: 'line',
      from: vertices[i],
      to: vertices[(i + 1) % n]
    });
  }
  const start = vertices[0] ?? { re: 0, im: 0 };
  return {
    segments,
    isClosed: true,
    startPoint: start,
    endPoint: start,
    branchCut: 'none'
  };
}

/**
 * 長方形路：実軸上の [-R, R] から高さ y（正負どちらも可）へ伸びる閉路
 * (-R, 0) → (R, 0) → (R, y) → (-R, y) → (-R, 0)
 */
export function buildRectangleContour(halfWidthR: number, heightY: number): ContourSpec {
  const R = Math.max(0.1, halfWidthR);
  const p0: Complex = { re: -R, im: 0 };
  const p1: Complex = { re: R, im: 0 };
  const p2: Complex = { re: R, im: heightY };
  const p3: Complex = { re: -R, im: heightY };
  return {
    segments: [
      { kind: 'line', from: p0, to: p1 },
      { kind: 'line', from: p1, to: p2 },
      { kind: 'line', from: p2, to: p3 },
      { kind: 'line', from: p3, to: p0 }
    ],
    isClosed: true,
    startPoint: p0,
    endPoint: p0,
    branchCut: 'none'
  };
}

/**
 * 鍵穴路：負の実軸 (-∞, 0] の切断から固定幅 δ だけ離れ、
 * 外円（半径 R）反時計回り・内円（半径 r）時計回りで一周する閉路。0 < r < R を保証。
 */
export function buildKeyholeContour(rawInnerR: number, rawOuterR: number): ContourSpec {
  const { r, R } = clampRadiiPair(rawInnerR, rawOuterR, 0.25, 1.8, 0.6, 2.2, 'r');
  const delta = Math.min(SLIT_HALF_GAP, r * 0.45);
  const alphaR = Math.asin(delta / R);
  const alphaInner = Math.asin(delta / r);
  const xOut = -Math.sqrt(R * R - delta * delta);
  const xIn = -Math.sqrt(r * r - delta * delta);

  const outBottom: Complex = { re: xOut, im: -delta };
  const outTop: Complex = { re: xOut, im: delta };
  const inTop: Complex = { re: xIn, im: delta };
  const inBottom: Complex = { re: xIn, im: -delta };

  return {
    segments: [
      // 外円：反時計回り (-π + α_R → +π - α_R)
      {
        kind: 'arc',
        center: { re: 0, im: 0 },
        radius: R,
        startAngle: -Math.PI + alphaR,
        endAngle: Math.PI - alphaR
      },
      // 切断上岸：原点へ向かって右向き
      { kind: 'line', from: outTop, to: inTop },
      // 内円：時計回り (+π - α_r → -π + α_r)
      {
        kind: 'arc',
        center: { re: 0, im: 0 },
        radius: r,
        startAngle: Math.PI - alphaInner,
        endAngle: -Math.PI + alphaInner
      },
      // 切断下岸：外円へ戻る左向き
      { kind: 'line', from: inBottom, to: outBottom }
    ],
    isClosed: true,
    startPoint: outBottom,
    endPoint: outBottom,
    branchCut: 'neg-real'
  };
}

/**
 * 打切りハンケル路：正の実軸 [0, +∞) を切断とし、
 * R + iδ（上側）から出発して小円（半径 r）を反時計回りに回り、
 * 下側を通って R − iδ へ戻る有向の開路。0.60 ≤ R ≤ 2.80 に対し R を固定して
 * 0.25 ≤ r ≤ min(1.80, R − 0.20) を保証する。
 * δ は固定定数なので、r のみ変更するとき両端 R ± iδ は厳密に固定される。
 */
export function buildHankelContour(rawInnerR: number, rawCutoffR: number): ContourSpec {
  const { r, R } = clampRadiiPair(rawInnerR, rawCutoffR, 0.25, 1.8, 0.6, 2.8, 'R');
  const delta = SLIT_HALF_GAP;
  const alphaInner = Math.asin(delta / r);
  const xIn = Math.sqrt(r * r - delta * delta);

  const startPoint: Complex = { re: R, im: delta };
  const inTop: Complex = { re: xIn, im: delta };
  const inBottom: Complex = { re: xIn, im: -delta };
  const endPoint: Complex = { re: R, im: -delta };

  return {
    segments: [
      // 正の実軸の上側：R から小円へ左向き
      { kind: 'line', from: startPoint, to: inTop },
      // 原点周りの小円：反時計回り (+α_r → 2π - α_r)
      {
        kind: 'arc',
        center: { re: 0, im: 0 },
        radius: r,
        startAngle: alphaInner,
        endAngle: TWO_PI - alphaInner
      },
      // 正の実軸の下側：小円から R へ右向き
      { kind: 'line', from: inBottom, to: endPoint }
    ],
    isClosed: false,
    startPoint,
    endPoint,
    branchCut: 'pos-real'
  };
}

function gl8OnLinePanel(
  fnId: IntegrandId,
  from: Complex,
  dzRe: number,
  dzIm: number,
  t0: number,
  t1: number
): Complex {
  const mid = 0.5 * (t0 + t1);
  const half = 0.5 * (t1 - t0);
  let sumRe = 0;
  let sumIm = 0;
  for (let i = 0; i < GAUSS_LEGENDRE_8.length; i += 1) {
    const { node, weight } = GAUSS_LEGENDRE_8[i];
    const t = mid + half * node;
    const fz = evaluateIntegrand(fnId, {
      re: from.re + t * dzRe,
      im: from.im + t * dzIm
    });
    const prodRe = fz.re * dzRe - fz.im * dzIm;
    const prodIm = fz.re * dzIm + fz.im * dzRe;
    sumRe += weight * prodRe;
    sumIm += weight * prodIm;
  }
  return { re: sumRe * half, im: sumIm * half };
}

function gl8OnArcPanel(
  fnId: IntegrandId,
  center: Complex,
  radius: number,
  a0: number,
  a1: number
): Complex {
  const mid = 0.5 * (a0 + a1);
  const half = 0.5 * (a1 - a0);
  let sumRe = 0;
  let sumIm = 0;
  for (let i = 0; i < GAUSS_LEGENDRE_8.length; i += 1) {
    const { node, weight } = GAUSS_LEGENDRE_8[i];
    const th = mid + half * node;
    const cosTh = Math.cos(th);
    const sinTh = Math.sin(th);
    const fz = evaluateIntegrand(fnId, {
      re: center.re + radius * cosTh,
      im: center.im + radius * sinTh
    });
    const dzRe = -radius * sinTh;
    const dzIm = radius * cosTh;
    const prodRe = fz.re * dzRe - fz.im * dzIm;
    const prodIm = fz.re * dzIm + fz.im * dzRe;
    sumRe += weight * prodRe;
    sumIm += weight * prodIm;
  }
  return { re: sumRe * half, im: sumIm * half };
}

/**
 * 1つの線分または円弧を厳密な解析パラメータで 8点 Gauss-Legendre 分割求積する。
 * 特異点までの幾何学的最小距離と 2分割残差に応じて再帰細分する。
 */
export function integrateSegmentGL8(
  fnId: IntegrandId,
  seg: ContourSegment,
  singularities: readonly Complex[]
): Complex {
  if (seg.kind === 'line') {
    const dzRe = seg.to.re - seg.from.re;
    const dzIm = seg.to.im - seg.from.im;
    const totalLen = Math.hypot(dzRe, dzIm);
    if (totalLen === 0) return { re: 0, im: 0 };

    const minDistOnSubLine = (t0: number, t1: number): number => {
      if (singularities.length === 0) return Number.POSITIVE_INFINITY;
      const p0: Complex = { re: seg.from.re + t0 * dzRe, im: seg.from.im + t0 * dzIm };
      const p1: Complex = { re: seg.from.re + t1 * dzRe, im: seg.from.im + t1 * dzIm };
      let best = Number.POSITIVE_INFINITY;
      for (const pole of singularities) {
        const d = distancePointToLineSegment(pole, p0, p1);
        if (d < best) best = d;
      }
      return best;
    };

    const refineLine = (t0: number, t1: number, whole: Complex, depth: number): Complex => {
      const tm = 0.5 * (t0 + t1);
      const left = gl8OnLinePanel(fnId, seg.from, dzRe, dzIm, t0, tm);
      const right = gl8OnLinePanel(fnId, seg.from, dzRe, dzIm, tm, t1);
      const splitRe = left.re + right.re;
      const splitIm = left.im + right.im;

      const subLen = totalLen * (t1 - t0);
      const dPanel = minDistOnSubLine(t0, t1);
      const tooClose = dPanel < Number.POSITIVE_INFINITY && subLen > 0.45 * dPanel;
      const err = Math.hypot(splitRe - whole.re, splitIm - whole.im);
      const tol = 1e-11 * (1 + Math.hypot(splitRe, splitIm));

      if ((tooClose || err > tol) && depth < MAX_SUBDIV_DEPTH) {
        const lRes = refineLine(t0, tm, left, depth + 1);
        const rRes = refineLine(tm, t1, right, depth + 1);
        return { re: lRes.re + rRes.re, im: lRes.im + rRes.im };
      }
      return { re: splitRe, im: splitIm };
    };

    const nBase = Math.max(4, Math.min(32, Math.ceil(totalLen / BASE_PANEL_MAX_LEN)));
    let accRe = 0;
    let accIm = 0;
    for (let k = 0; k < nBase; k += 1) {
      const t0 = k / nBase;
      const t1 = (k + 1) / nBase;
      const whole = gl8OnLinePanel(fnId, seg.from, dzRe, dzIm, t0, t1);
      const res = refineLine(t0, t1, whole, 0);
      accRe += res.re;
      accIm += res.im;
    }
    return { re: accRe, im: accIm };
  }

  // 円弧セグメント
  const span = seg.endAngle - seg.startAngle;
  const totalLen = seg.radius * Math.abs(span);
  if (totalLen === 0) return { re: 0, im: 0 };

  const minDistOnSubArc = (a0: number, a1: number): number => {
    if (singularities.length === 0) return Number.POSITIVE_INFINITY;
    let best = Number.POSITIVE_INFINITY;
    for (const pole of singularities) {
      const d = distancePointToArc(pole, seg.center, seg.radius, a0, a1);
      if (d < best) best = d;
    }
    return best;
  };

  const refineArc = (a0: number, a1: number, whole: Complex, depth: number): Complex => {
    const am = 0.5 * (a0 + a1);
    const left = gl8OnArcPanel(fnId, seg.center, seg.radius, a0, am);
    const right = gl8OnArcPanel(fnId, seg.center, seg.radius, am, a1);
    const splitRe = left.re + right.re;
    const splitIm = left.im + right.im;

    const subLen = seg.radius * Math.abs(a1 - a0);
    const dPanel = minDistOnSubArc(a0, a1);
    const tooClose = dPanel < Number.POSITIVE_INFINITY && subLen > 0.45 * dPanel;
    const err = Math.hypot(splitRe - whole.re, splitIm - whole.im);
    const tol = 1e-11 * (1 + Math.hypot(splitRe, splitIm));

    if ((tooClose || err > tol) && depth < MAX_SUBDIV_DEPTH) {
      const lRes = refineArc(a0, am, left, depth + 1);
      const rRes = refineArc(am, a1, right, depth + 1);
      return { re: lRes.re + rRes.re, im: lRes.im + rRes.im };
    }
    return { re: splitRe, im: splitIm };
  };

  const nBase = Math.max(8, Math.min(48, Math.ceil(totalLen / BASE_PANEL_MAX_LEN)));
  let accRe = 0;
  let accIm = 0;
  for (let k = 0; k < nBase; k += 1) {
    const a0 = seg.startAngle + (span * k) / nBase;
    const a1 = seg.startAngle + (span * (k + 1)) / nBase;
    const whole = gl8OnArcPanel(fnId, seg.center, seg.radius, a0, a1);
    const res = refineArc(a0, a1, whole, 0);
    accRe += res.re;
    accIm += res.im;
  }
  return { re: accRe, im: accIm };
}

export function integrateContour(
  fnId: IntegrandId,
  segments: readonly ContourSegment[],
  singularities: readonly Complex[]
): Complex {
  let re = 0;
  let im = 0;
  for (const seg of segments) {
    const part = integrateSegmentGL8(fnId, seg, singularities);
    re += part.re;
    im += part.im;
  }
  return { re, im };
}

export function divideByTwoPiI(z: Complex): Complex {
  return {
    re: z.im / TWO_PI,
    im: -z.re / TWO_PI
  };
}

function deltaArgArc(
  center: Complex,
  radius: number,
  a0: number,
  a1: number,
  pole: Complex,
  depth: number
): number {
  const absSpan = Math.abs(a1 - a0);
  const subLen = radius * absSpan;
  const d = distancePointToArc(pole, center, radius, a0, a1);
  if ((absSpan > Math.PI / 4 || subLen > 0.4 * d) && depth < MAX_SUBDIV_DEPTH) {
    const am = 0.5 * (a0 + a1);
    return (
      deltaArgArc(center, radius, a0, am, pole, depth + 1) +
      deltaArgArc(center, radius, am, a1, pole, depth + 1)
    );
  }
  const ux = center.re + radius * Math.cos(a0) - pole.re;
  const uy = center.im + radius * Math.sin(a0) - pole.im;
  const vx = center.re + radius * Math.cos(a1) - pole.re;
  const vy = center.im + radius * Math.sin(a1) - pole.im;
  return Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
}

/** 閉路の極 pole 周りの巻き数 n(γ, pole) を線分・適応細分円弧の偏角増分の近似和から最近接整数へ丸めて求める数値処理 */
export function computeWindingNumber(segments: readonly ContourSegment[], pole: Complex): number {
  let totalDelta = 0;
  for (const seg of segments) {
    if (seg.kind === 'line') {
      const ux = seg.from.re - pole.re;
      const uy = seg.from.im - pole.im;
      const vx = seg.to.re - pole.re;
      const vy = seg.to.im - pole.im;
      totalDelta += Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
    } else {
      totalDelta += deltaArgArc(seg.center, seg.radius, seg.startAngle, seg.endAngle, pole, 0);
    }
  }
  const rounded = Math.round(totalDelta / TWO_PI);
  return rounded === 0 ? 0 : rounded;
}

export function evaluateContourAnalysis(
  fnId: IntegrandId,
  contour: ContourSpec
): ContourEvaluation {
  const meta = getIntegrandMeta(fnId);
  const poles = meta.singularities.map((s) => s.point);
  const { minDistance, nearestSingularity } = computeMinDistanceToSingularities(
    contour.segments,
    poles
  );

  const status = classifyProximityStatus(minDistance);

  if (status === 'blocked') {
    return {
      isClosed: contour.isClosed,
      startPoint: contour.startPoint,
      endPoint: contour.endPoint,
      minDistance,
      nearestSingularity,
      status,
      integral: null,
      normalized: null,
      windingNumbers: contour.isClosed
        ? meta.singularities.map((s) => ({
            singularity: s.point,
            label: s.label,
            winding: null
          }))
        : null
    };
  }

  const integral = integrateContour(fnId, contour.segments, poles);
  const normalized = divideByTwoPiI(integral);
  const windingNumbers: WindingEntry[] | null = contour.isClosed
    ? meta.singularities.map((s) => ({
        singularity: s.point,
        label: s.label,
        winding: computeWindingNumber(contour.segments, s.point)
      }))
    : null;

  return {
    isClosed: contour.isClosed,
    startPoint: contour.startPoint,
    endPoint: contour.endPoint,
    minDistance,
    nearestSingularity,
    status,
    integral,
    normalized,
    windingNumbers
  };
}

/* ============================================================================
 * フォーマット・描画ヘルパー
 * ============================================================================ */

const SUPERSCRIPT_DIGITS: Record<string, string> = {
  '-': '⁻',
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹'
};

function toSuperscript(n: number): string {
  return String(n)
    .split('')
    .map((ch) => SUPERSCRIPT_DIGITS[ch] ?? ch)
    .join('');
}

function formatFixedSigned(val: number, digits: number): string {
  if (!Number.isFinite(val)) return '—';
  const rounded = Math.abs(val) < 0.5 * Math.pow(10, -digits) ? 0 : val;
  const sign = rounded < 0 ? '−' : '';
  return `${sign}${Math.abs(rounded).toFixed(digits)}`;
}

function formatComplex(z: Complex, digits = 8): string {
  if (!Number.isFinite(z.re) || !Number.isFinite(z.im)) return '—';
  const thresh = 0.5 * Math.pow(10, -digits);
  const reClean = Math.abs(z.re) < thresh ? 0 : z.re;
  const imClean = Math.abs(z.im) < thresh ? 0 : z.im;
  const reStr = `${reClean < 0 ? '−' : ''}${Math.abs(reClean).toFixed(digits)}`;
  const imSign = imClean < 0 ? ' − ' : ' + ';
  const imStr = `${Math.abs(imClean).toFixed(digits)}i`;
  return `${reStr}${imSign}${imStr}`;
}

function formatCoordShort(z: Complex): string {
  const reStr = formatFixedSigned(z.re, 2);
  const imClean = Math.abs(z.im) < 0.005 ? 0 : z.im;
  const imSign = imClean < 0 ? ' − ' : ' + ';
  return `${reStr}${imSign}${Math.abs(imClean).toFixed(2)}i`;
}

function formatSciMagnitude(val: number): string {
  if (!Number.isFinite(val)) return '—';
  if (val === 0) return '0';
  if (val >= 0.001 && val < 1000) {
    return val.toFixed(8);
  }
  let exp = Math.floor(Math.log10(val));
  let mantVal = val / Math.pow(10, exp);
  if (Number(mantVal.toFixed(2)) >= 10) {
    mantVal /= 10;
    exp += 1;
  }
  return `${mantVal.toFixed(2)} × 10${toSuperscript(exp)}`;
}

function formatWarningDistance(d: number): string {
  const clamped = Math.min(SINGULARITY_WARN_DIST, Math.max(SINGULARITY_BLOCK_DIST, d));
  return clamped.toFixed(5);
}

function formatDistance(d: number): string {
  if (!Number.isFinite(d)) return '特異点なし';
  const status = classifyProximityStatus(d);
  if (status === 'blocked') {
    if (d === 0) return '0（< 0.001）';
    if (d < 1e-4) return `${formatSciMagnitude(d)}（< 0.001）`;
    let digits = 5;
    while (digits < 14 && Number(d.toFixed(digits)) >= SINGULARITY_BLOCK_DIST) {
      digits += 1;
    }
    return `${d.toFixed(digits)}（< 0.001）`;
  }
  if (status === 'warning') {
    return formatWarningDistance(d);
  }
  let digits = 4;
  while (digits < 14 && Number(d.toFixed(digits)) <= SINGULARITY_WARN_DIST) {
    digits += 1;
  }
  return d.toFixed(digits);
}

function formatWinding(n: number | null): string {
  if (n === null) return '未定義';
  if (n > 0) return `+${n}`;
  if (n < 0) return `−${Math.abs(n)}`;
  return '0';
}

function buildSegmentsSvgPath(
  segments: readonly ContourSegment[],
  mapX: (x: number) => number,
  mapY: (y: number) => number,
  scalePxPerUnit: number,
  isClosed: boolean
): string {
  const parts: string[] = [];
  for (let i = 0; i < segments.length; i += 1) {
    const seg = segments[i];
    if (seg.kind === 'line') {
      const sx1 = mapX(seg.from.re);
      const sy1 = mapY(seg.from.im);
      const sx2 = mapX(seg.to.re);
      const sy2 = mapY(seg.to.im);
      if (i === 0) {
        parts.push(`M ${sx1.toFixed(2)} ${sy1.toFixed(2)}`);
      }
      parts.push(`L ${sx2.toFixed(2)} ${sy2.toFixed(2)}`);
    } else {
      const span = seg.endAngle - seg.startAngle;
      const sweepFlag = span >= 0 ? 0 : 1; // 画面 Y 下向きのため数学的反時計回りは sweep=0
      const rPx = seg.radius * scalePxPerUnit;
      const sx0 = mapX(seg.center.re + seg.radius * Math.cos(seg.startAngle));
      const sy0 = mapY(seg.center.im + seg.radius * Math.sin(seg.startAngle));
      if (i === 0) {
        parts.push(`M ${sx0.toFixed(2)} ${sy0.toFixed(2)}`);
      }
      // 角度幅 > π の円弧は2分割して SVG 円弧描画の退化を防ぐ
      const nArcs = Math.abs(span) > Math.PI ? 2 : 1;
      for (let k = 1; k <= nArcs; k += 1) {
        const ang = seg.startAngle + (span * k) / nArcs;
        const ex = mapX(seg.center.re + seg.radius * Math.cos(ang));
        const ey = mapY(seg.center.im + seg.radius * Math.sin(ang));
        parts.push(
          `A ${rPx.toFixed(2)} ${rPx.toFixed(2)} 0 0 ${sweepFlag} ${ex.toFixed(2)} ${ey.toFixed(2)}`
        );
      }
    }
  }
  if (isClosed && parts.length > 0) {
    parts.push('Z');
  }
  return parts.join(' ');
}

interface ArrowGlyph {
  key: string;
  points: string;
}

function makeArrowPoints(cx: number, cy: number, ux: number, uy: number, size: number): string {
  const tipX = cx + size * 1.15 * ux;
  const tipY = cy + size * 1.15 * uy;
  const baseX = cx - size * 0.9 * ux;
  const baseY = cy - size * 0.9 * uy;
  const wing = size * 0.78;
  const lx = baseX - wing * uy;
  const ly = baseY + wing * ux;
  const rx = baseX + wing * uy;
  const ry = baseY - wing * ux;
  return `${tipX.toFixed(1)},${tipY.toFixed(1)} ${lx.toFixed(1)},${ly.toFixed(1)} ${rx.toFixed(1)},${ry.toFixed(1)}`;
}

function buildOrientationArrows(
  segments: readonly ContourSegment[],
  mapX: (x: number) => number,
  mapY: (y: number) => number,
  scalePxPerUnit: number,
  arrowSize: number
): ArrowGlyph[] {
  const arrows: ArrowGlyph[] = [];
  segments.forEach((seg, idx) => {
    if (seg.kind === 'line') {
      const sx1 = mapX(seg.from.re);
      const sy1 = mapY(seg.from.im);
      const sx2 = mapX(seg.to.re);
      const sy2 = mapY(seg.to.im);
      const dx = sx2 - sx1;
      const dy = sy2 - sy1;
      const len = Math.hypot(dx, dy);
      if (len < 16) return;
      const ux = dx / len;
      const uy = dy / len;
      arrows.push({
        key: `line-${idx}`,
        points: makeArrowPoints(0.5 * (sx1 + sx2), 0.5 * (sy1 + sy2), ux, uy, arrowSize)
      });
    } else {
      const span = seg.endAngle - seg.startAngle;
      const arcPx = seg.radius * Math.abs(span) * scalePxPerUnit;
      if (arcPx < 20) return;
      const dir = span >= 0 ? 1 : -1;
      const fracs = Math.abs(span) > Math.PI ? [0.25, 0.5, 0.75] : [0.5];
      fracs.forEach((frac, fIdx) => {
        const th = seg.startAngle + span * frac;
        const cx = mapX(seg.center.re + seg.radius * Math.cos(th));
        const cy = mapY(seg.center.im + seg.radius * Math.sin(th));
        // 画面座標（Y下向き）における円弧接線単位ベクトル
        const ux = -dir * Math.sin(th);
        const uy = -dir * Math.cos(th);
        arrows.push({
          key: `arc-${idx}-${fIdx}`,
          points: makeArrowPoints(cx, cy, ux, uy, arrowSize)
        });
      });
    }
  });
  return arrows;
}

function useCompactSvg(containerRef: RefObject<HTMLDivElement>): boolean {
  const [compact, setCompact] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 500 : false
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = (width: number) => {
      if (width > 0) setCompact(width < 460);
    };

    update(el.getBoundingClientRect().width);

    if (typeof ResizeObserver === 'undefined') {
      const onResize = () => update(el.getBoundingClientRect().width);
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        update(entry.contentRect.width);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);

  return compact;
}

/* ============================================================================
 * 初期値・プリセット定義
 * ============================================================================ */

const X_MIN = -3.2;
const X_MAX = 3.2;
const Y_MIN = -2.4;
const Y_MAX = 2.4;
const VERTEX_X_LIMIT = 3.0;
const VERTEX_Y_LIMIT = 2.2;

const DEFAULT_FREE_VERTICES: readonly Complex[] = [
  { re: 1.8, im: 0.0 },
  { re: 0.9, im: 1.3 },
  { re: -0.9, im: 1.3 },
  { re: -1.8, im: 0.0 },
  { re: -0.9, im: -1.3 },
  { re: 0.9, im: -1.3 }
];

const FREE_SHAPE_PRESETS: readonly { label: string; vertices: readonly Complex[] }[] = [
  {
    label: '初期形（0・±1を囲む）',
    vertices: DEFAULT_FREE_VERTICES
  },
  {
    label: '原点のみ囲む',
    vertices: [
      { re: 0.72, im: 0.0 },
      { re: 0.36, im: 0.62 },
      { re: -0.36, im: 0.62 },
      { re: -0.72, im: 0.0 },
      { re: -0.36, im: -0.62 },
      { re: 0.36, im: -0.62 }
    ]
  },
  {
    label: 'z = +1 のみ囲む',
    vertices: [
      { re: 1.65, im: 0.0 },
      { re: 1.35, im: 0.62 },
      { re: 0.65, im: 0.62 },
      { re: 0.35, im: 0.0 },
      { re: 0.65, im: -0.62 },
      { re: 1.35, im: -0.62 }
    ]
  },
  {
    label: '極の外側（上半分）',
    vertices: [
      { re: 0.7, im: 1.35 },
      { re: 0.35, im: 1.95 },
      { re: -0.35, im: 1.95 },
      { re: -0.7, im: 1.35 },
      { re: -0.35, im: 0.75 },
      { re: 0.35, im: 0.75 }
    ]
  }
];

const DEFAULT_RECT_R = 2.0;
const DEFAULT_RECT_Y = 1.0;
const DEFAULT_KEYHOLE_R = 0.45;
const DEFAULT_KEYHOLE_BIG_R = 1.9;
const DEFAULT_HANKEL_R = 0.45;
const DEFAULT_HANKEL_BIG_R = 2.4;

const TEMPLATE_TABS: readonly { id: ContourTemplateId; label: string }[] = [
  { id: 'free', label: '自由閉折れ線' },
  { id: 'rectangle', label: '長方形路' },
  { id: 'keyhole', label: '鍵穴路' },
  { id: 'hankel', label: '打切りハンケル路' }
];

interface WindingChangeNotice {
  contextKey: string;
  changes: Array<{ label: string; prev: number; next: number }>;
}

function cloneVertices(vs: readonly Complex[]): Complex[] {
  return vs.map((v) => ({ re: v.re, im: v.im }));
}

function clampVertex(z: Complex): Complex {
  return {
    re: Math.round(Math.max(-VERTEX_X_LIMIT, Math.min(VERTEX_X_LIMIT, z.re)) * 1000) / 1000,
    im: Math.round(Math.max(-VERTEX_Y_LIMIT, Math.min(VERTEX_Y_LIMIT, z.im)) * 1000) / 1000
  };
}

/* ============================================================================
 * メイン React コンポーネント：ContourDeformationFigure
 * ============================================================================ */

export function ContourDeformationFigure() {
  const uid = useId();
  const svgWrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const isCompact = useCompactSvg(svgWrapRef);

  const [templateId, setTemplateId] = useState<ContourTemplateId>('free');
  const [fnId, setFnId] = useState<IntegrandId>('inv-z');
  const [compareRef, setCompareRef] = useState<boolean>(true);
  const [resetSeq, setResetSeq] = useState<number>(0);

  // 自由閉折れ線の状態
  const [freeVertices, setFreeVertices] = useState<Complex[]>(() =>
    cloneVertices(DEFAULT_FREE_VERTICES)
  );
  const [selectedVertex, setSelectedVertex] = useState<number>(0);
  const [draggingVertex, setDraggingVertex] = useState<number | null>(null);
  const [fineNudge, setFineNudge] = useState<boolean>(false);

  // 長方形路パラメータ
  const [rectR, setRectR] = useState<number>(DEFAULT_RECT_R);
  const [rectY, setRectY] = useState<number>(DEFAULT_RECT_Y);

  // 鍵穴路パラメータ（0 < r < R を保証）
  const [keyholeRadii, setKeyholeRadii] = useState<{ r: number; R: number }>({
    r: DEFAULT_KEYHOLE_R,
    R: DEFAULT_KEYHOLE_BIG_R
  });

  // 打切りハンケル路パラメータ（0 < r < R を保証）
  const [hankelRadii, setHankelRadii] = useState<{ r: number; R: number }>({
    r: DEFAULT_HANKEL_R,
    R: DEFAULT_HANKEL_BIG_R
  });

  // 特異点通過前後の巻き数変化トラッキング
  const lastValidWindingRef = useRef<{ key: string; windings: number[] } | null>(null);
  const [windingNotice, setWindingNotice] = useState<WindingChangeNotice | null>(null);

  const integrandMeta = useMemo(() => getIntegrandMeta(fnId), [fnId]);

  const currentContour = useMemo<ContourSpec>(() => {
    switch (templateId) {
      case 'free':
        return buildFreePolygonContour(freeVertices);
      case 'rectangle':
        return buildRectangleContour(rectR, rectY);
      case 'keyhole':
        return buildKeyholeContour(keyholeRadii.r, keyholeRadii.R);
      case 'hankel':
        return buildHankelContour(hankelRadii.r, hankelRadii.R);
    }
  }, [templateId, freeVertices, rectR, rectY, keyholeRadii, hankelRadii]);

  const referenceContour = useMemo<ContourSpec>(() => {
    switch (templateId) {
      case 'free':
        return buildFreePolygonContour(DEFAULT_FREE_VERTICES);
      case 'rectangle':
        return buildRectangleContour(DEFAULT_RECT_R, DEFAULT_RECT_Y);
      case 'keyhole':
        return buildKeyholeContour(DEFAULT_KEYHOLE_R, DEFAULT_KEYHOLE_BIG_R);
      case 'hankel':
        return buildHankelContour(DEFAULT_HANKEL_R, DEFAULT_HANKEL_BIG_R);
    }
  }, [templateId]);

  const currentEval = useMemo(
    () => evaluateContourAnalysis(fnId, currentContour),
    [fnId, currentContour]
  );

  const referenceEval = useMemo(
    () => evaluateContourAnalysis(fnId, referenceContour),
    [fnId, referenceContour]
  );

  const contextKey = `${templateId}:${fnId}:${resetSeq}`;

  useEffect(() => {
    if (
      !currentEval.isClosed ||
      currentEval.status === 'blocked' ||
      !currentEval.windingNumbers ||
      currentEval.windingNumbers.length === 0
    ) {
      if (lastValidWindingRef.current && lastValidWindingRef.current.key !== contextKey) {
        lastValidWindingRef.current = null;
        setWindingNotice(null);
      }
      return;
    }

    const curr = currentEval.windingNumbers.map((w) => w.winding ?? 0);
    if (!lastValidWindingRef.current || lastValidWindingRef.current.key !== contextKey) {
      lastValidWindingRef.current = { key: contextKey, windings: curr };
      setWindingNotice(null);
      return;
    }

    const prev = lastValidWindingRef.current.windings;
    const changes: Array<{ label: string; prev: number; next: number }> = [];
    for (let i = 0; i < curr.length; i += 1) {
      if (prev[i] !== curr[i]) {
        changes.push({
          label: currentEval.windingNumbers[i].label,
          prev: prev[i],
          next: curr[i]
        });
      }
    }

    if (changes.length > 0) {
      setWindingNotice({ contextKey, changes });
      lastValidWindingRef.current = { key: contextKey, windings: curr };
    }
  }, [contextKey, currentEval]);

  const handleSelectTemplate = useCallback((nextTemplate: ContourTemplateId) => {
    setTemplateId(nextTemplate);
    setDraggingVertex(null);
    // 長方形路は下辺が実軸上にあるため、極のない整関数 exp(-z²) を初期例にする
    if (nextTemplate === 'rectangle') {
      setFnId('gauss');
    }
  }, []);

  const handleResetContour = useCallback(() => {
    setDraggingVertex(null);
    switch (templateId) {
      case 'free':
        setFreeVertices(cloneVertices(DEFAULT_FREE_VERTICES));
        setSelectedVertex(0);
        break;
      case 'rectangle':
        setRectR(DEFAULT_RECT_R);
        setRectY(DEFAULT_RECT_Y);
        break;
      case 'keyhole':
        setKeyholeRadii({ r: DEFAULT_KEYHOLE_R, R: DEFAULT_KEYHOLE_BIG_R });
        break;
      case 'hankel':
        setHankelRadii({ r: DEFAULT_HANKEL_R, R: DEFAULT_HANKEL_BIG_R });
        break;
    }
    setResetSeq((s) => s + 1);
  }, [templateId]);

  // SVG 寸法（実軸・虚軸 1:1 厳密等倍）
  const dims = isCompact
    ? {
        W: 336,
        H: 280,
        padL: 34,
        padR: 14,
        padT: 16,
        padB: 48,
        plotW: 288,
        plotH: 216,
        scale: 45,
        tickFs: 11,
        labelFs: 11.5,
        arrowSize: 4.6
      }
    : {
        W: 544,
        H: 432,
        padL: 44,
        padR: 20,
        padT: 18,
        padB: 54,
        plotW: 480,
        plotH: 360,
        scale: 75,
        tickFs: 12,
        labelFs: 12.5,
        arrowSize: 5.5
      };

  const mapX = useCallback(
    (x: number) => dims.padL + ((x - X_MIN) / (X_MAX - X_MIN)) * dims.plotW,
    [dims.padL, dims.plotW]
  );

  const mapY = useCallback(
    (y: number) => dims.padT + (1 - (y - Y_MIN) / (Y_MAX - Y_MIN)) * dims.plotH,
    [dims.padT, dims.plotH]
  );

  const clientToComplex = useCallback(
    (clientX: number, clientY: number): Complex | null => {
      const svg = svgRef.current;
      if (!svg) return null;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      const svgX = ((clientX - rect.left) / rect.width) * dims.W;
      const svgY = ((clientY - rect.top) / rect.height) * dims.H;
      const re = X_MIN + ((svgX - dims.padL) / dims.plotW) * (X_MAX - X_MIN);
      const im = Y_MIN + (1 - (svgY - dims.padT) / dims.plotH) * (Y_MAX - Y_MIN);
      return clampVertex({ re, im });
    },
    [dims.W, dims.H, dims.padL, dims.padT, dims.plotW, dims.plotH]
  );

  const updateVertexPosition = useCallback((index: number, nextPos: Complex) => {
    const clamped = clampVertex(nextPos);
    setFreeVertices((prev) => prev.map((v, idx) => (idx === index ? clamped : v)));
  }, []);

  const nudgeSelectedVertex = useCallback(
    (dRe: number, dIm: number) => {
      setFreeVertices((prev) =>
        prev.map((v, idx) =>
          idx === selectedVertex ? clampVertex({ re: v.re + dRe, im: v.im + dIm }) : v
        )
      );
    },
    [selectedVertex]
  );

  const handleVertexPointerDown = useCallback(
    (index: number, e: ReactPointerEvent<SVGGElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setSelectedVertex(index);
      setDraggingVertex(index);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // 一部テスト環境では pointerCapture 非対応の場合がある
      }
      const pos = clientToComplex(e.clientX, e.clientY);
      if (pos) updateVertexPosition(index, pos);
    },
    [clientToComplex, updateVertexPosition]
  );

  const handleVertexPointerMove = useCallback(
    (index: number, e: ReactPointerEvent<SVGGElement>) => {
      if (draggingVertex !== index) return;
      e.preventDefault();
      const pos = clientToComplex(e.clientX, e.clientY);
      if (pos) updateVertexPosition(index, pos);
    },
    [draggingVertex, clientToComplex, updateVertexPosition]
  );

  const handleVertexPointerEnd = useCallback(
    (index: number, e: ReactPointerEvent<SVGGElement>) => {
      if (draggingVertex !== index) return;
      setDraggingVertex(null);
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }
    },
    [draggingVertex]
  );

  const handleVertexKeyDown = useCallback(
    (index: number, e: ReactKeyboardEvent<SVGGElement>) => {
      const step = e.shiftKey ? 0.02 : 0.1;
      let dRe = 0;
      let dIm = 0;
      switch (e.key) {
        case 'ArrowLeft':
          dRe = -step;
          break;
        case 'ArrowRight':
          dRe = step;
          break;
        case 'ArrowUp':
          dIm = step;
          break;
        case 'ArrowDown':
          dIm = -step;
          break;
        case 'Home': {
          e.preventDefault();
          const defV = DEFAULT_FREE_VERTICES[index];
          if (defV) updateVertexPosition(index, defV);
          return;
        }
        default:
          return;
      }
      e.preventDefault();
      setSelectedVertex(index);
      setFreeVertices((prev) =>
        prev.map((v, idx) =>
          idx === index ? clampVertex({ re: v.re + dRe, im: v.im + dIm }) : v
        )
      );
    },
    [updateVertexPosition]
  );

  // SVG パスおよび向き矢印
  const currentSvgPath = useMemo(
    () =>
      buildSegmentsSvgPath(
        currentContour.segments,
        mapX,
        mapY,
        dims.scale,
        currentContour.isClosed
      ),
    [currentContour, mapX, mapY, dims.scale]
  );

  const referenceSvgPath = useMemo(
    () =>
      buildSegmentsSvgPath(
        referenceContour.segments,
        mapX,
        mapY,
        dims.scale,
        referenceContour.isClosed
      ),
    [referenceContour, mapX, mapY, dims.scale]
  );

  const orientationArrows = useMemo(
    () =>
      buildOrientationArrows(
        currentContour.segments,
        mapX,
        mapY,
        dims.scale,
        dims.arrowSize
      ),
    [currentContour.segments, mapX, mapY, dims.scale, dims.arrowSize]
  );

  // 基準路との実測差（0を決め打ちしない）
  const diffFromRef = useMemo<number | null>(() => {
    if (!currentEval.integral || !referenceEval.integral) return null;
    return Math.hypot(
      currentEval.integral.re - referenceEval.integral.re,
      currentEval.integral.im - referenceEval.integral.im
    );
  }, [currentEval.integral, referenceEval.integral]);

  // 経路の色（通常・接近警告・極近接ブロック）
  const contourStrokeColor =
    currentEval.status === 'blocked'
      ? 'var(--cdf-pole)'
      : currentEval.status === 'warning'
        ? 'var(--cdf-cut)'
        : 'var(--accent)';

  const statusPill = useMemo(() => {
    if (currentEval.status === 'blocked') {
      return {
        tone: 'is-danger',
        content: (
          <>
            特異点に極近接（<MathInline tex="d_{\min} < 0.001" />）：積分値を非表示
          </>
        )
      };
    }
    if (currentEval.status === 'warning') {
      return {
        tone: 'is-warn',
        content: (
          <>
            特異点に接近中（
            <MathInline tex={`d_{\\min} = ${formatWarningDistance(currentEval.minDistance)} \\le 0.01`} />）
          </>
        )
      };
    }
    if (!currentEval.isClosed) {
      return {
        tone: 'is-info',
        content: <>有向の開路（r のみ変更で端点固定・巻き数なし）</>
      };
    }
    if (diffFromRef === null) {
      return {
        tone: 'is-info',
        content: <>閉路・計算完了（基準路は特異点近接のため比較不可）</>
      };
    }
    if (diffFromRef < 1e-8) {
      return {
        tone: 'is-ok',
        content: <>閉路・基準路と一致（実測差 &lt; 10⁻⁸）</>
      };
    }
    return {
      tone: 'is-info',
      content: <>閉路・基準路から値が変化</>
    };
  }, [currentEval, diffFromRef]);

  const xTicks = [-3, -2, -1, 0, 1, 2, 3];
  const yTicks = [-2, -1, 0, 1, 2];
  const clipId = `${uid}-plane-clip`;
  const activeWindingNotice =
    windingNotice && windingNotice.contextKey === contextKey ? windingNotice : null;
  const windingDeltaSum = activeWindingNotice
    ? activeWindingNotice.changes.reduce((acc, c) => acc + (c.next - c.prev), 0)
    : 0;
  const hankelRMax = Math.round(Math.min(1.8, hankelRadii.R - MIN_RADIUS_GAP) * 100) / 100;

  const selectedCoord = freeVertices[selectedVertex] ?? DEFAULT_FREE_VERTICES[0];
  const nudgeStep = fineNudge ? 0.02 : 0.1;

  return (
    <section
      className="cdf-fig"
      aria-label="対話型図解 6.1：正則な領域内での積分路の連続変形"
    >
      <div className="cdf-fig-head">
        <h4 className="cdf-fig-title">
          対話型図解 6.1：正則な領域内での積分路の連続変形
        </h4>
        <p className="cdf-fig-sub">
          複素平面上の積分路 <MathInline tex="\gamma" /> を変形しながら、被積分関数{' '}
          <MathInline tex="f(z)" /> の複素線積分{' '}
          <MathInline tex="\int_\gamma f(z)\,dz" /> と{' '}
          <MathInline tex="\frac{1}{2\pi i}\int_\gamma f(z)\,dz" />{' '}
          の数値挙動を確かめます。被積分関数が正則な開集合の内部で、閉曲線を保ったまま（または開路では始点・終点を固定して）連続変形する限り積分値は不変に保たれます。長方形路・鍵穴路・打切りハンケル路の形状や開閉・向きの違いも比較できます。
        </p>
      </div>

      {/* 経路テンプレート切替 + ステータスバッジ */}
      <div className="cdf-toolbar">
        <div className="cdf-segmented" role="tablist" aria-label="積分路テンプレートの選択">
          {TEMPLATE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={templateId === tab.id}
              className={`cdf-segmented-btn${templateId === tab.id ? ' is-active' : ''}`}
              onClick={() => handleSelectTemplate(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className={`cdf-status-pill ${statusPill.tone}`} role="status">
          {statusPill.content}
        </span>
      </div>

      {/* 被積分関数セレクタ */}
      <div className="cdf-fn-bar" role="group" aria-label="被積分関数の選択">
        <span className="cdf-fn-bar-label">
          被積分関数 <MathInline tex="f(z)" />：
        </span>
        {INTEGRAND_METAS.map((meta) => (
          <button
            key={meta.id}
            type="button"
            aria-pressed={fnId === meta.id}
            className={`cdf-chip-btn${fnId === meta.id ? ' is-active' : ''}`}
            onClick={() => setFnId(meta.id)}
          >
            <MathInline tex={meta.buttonTex} />
          </button>
        ))}
      </div>

      {/* 複素平面プロットカード */}
      <div className="cdf-plot-card">
        <div className="cdf-plot-caption-row">
          <span className="cdf-plot-heading">
            複素平面 <MathInline tex="\mathbb{C}" /> 上の積分路{' '}
            <MathInline tex="\gamma" />（<MathInline tex={integrandMeta.tex} />）
          </span>
          <span className="cdf-plot-note">
            {templateId === 'free' &&
              '各頂点をドラッグ、またはフォーカスして矢印キー（Shift+矢印で微調整）で変形できます'}
            {templateId === 'rectangle' &&
              '実軸区間 [−R, R] から高さ y（正負どちらも可）へ伸びる閉じた長方形路'}
            {templateId === 'keyhole' &&
              '負の実軸 (−∞, 0] を避け、外円反時計回り・内円時計回りで一周する閉路'}
            {templateId === 'hankel' &&
              '正の実軸上岸 R+0.08i 出発 → 小円反時計回り → 下岸 R−0.08i へ戻る有向の開路'}
          </span>
        </div>

        <div className="cdf-svg-wrap" ref={svgWrapRef}>
          <svg
            ref={svgRef}
            className="cdf-svg"
            viewBox={`0 0 ${dims.W} ${dims.H}`}
            role="img"
            aria-label={`複素平面上の${TEMPLATE_TABS.find((t) => t.id === templateId)?.label ?? ''}と被積分関数 ${integrandMeta.shortLabel} の特異点配置`}
          >
            <defs>
              <clipPath id={clipId}>
                <rect x={dims.padL} y={dims.padT} width={dims.plotW} height={dims.plotH} />
              </clipPath>
            </defs>

            <rect x="0" y="0" width={dims.W} height={dims.H} rx="6" fill="var(--bg-main)" />

            {/* 補助グリッドと目盛り */}
            {xTicks.map((xv) => {
              const px = mapX(xv);
              const isAxis = xv === 0;
              return (
                <g key={`gx-${xv}`}>
                  <line
                    x1={px}
                    y1={dims.padT}
                    x2={px}
                    y2={dims.padT + dims.plotH}
                    stroke={isAxis ? 'var(--cdf-axis)' : 'var(--cdf-grid)'}
                    strokeWidth={isAxis ? '1.3' : '1'}
                  />
                  <text
                    x={px}
                    y={dims.padT + dims.plotH + 15}
                    textAnchor="middle"
                    fontSize={dims.tickFs}
                    fill="var(--text-sub)"
                  >
                    {xv < 0 ? `−${Math.abs(xv)}` : String(xv)}
                  </text>
                </g>
              );
            })}

            {yTicks.map((yv) => {
              const py = mapY(yv);
              const isAxis = yv === 0;
              return (
                <g key={`gy-${yv}`}>
                  <line
                    x1={dims.padL}
                    y1={py}
                    x2={dims.padL + dims.plotW}
                    y2={py}
                    stroke={isAxis ? 'var(--cdf-axis)' : 'var(--cdf-grid)'}
                    strokeWidth={isAxis ? '1.3' : '1'}
                  />
                  <text
                    x={dims.padL - 7}
                    y={py + 4}
                    textAnchor="end"
                    fontSize={dims.tickFs}
                    fill="var(--text-sub)"
                  >
                    {yv === 0 ? '0' : yv < 0 ? `−${Math.abs(yv)}i` : `${yv}i`}
                  </text>
                </g>
              );
            })}

            {/* 枠線と軸名 */}
            <rect
              x={dims.padL}
              y={dims.padT}
              width={dims.plotW}
              height={dims.plotH}
              fill="none"
              stroke="var(--border)"
              strokeWidth="1"
            />
            <text
              x={dims.padL + dims.plotW - 2}
              y={dims.H - (isCompact ? 9 : 10)}
              textAnchor="end"
              fontSize={dims.labelFs}
              fill="var(--text-sub)"
            >
              Re(z)
            </text>
            <text
              x={dims.padL + 6}
              y={dims.padT + 13}
              textAnchor="start"
              fontSize={dims.labelFs}
              fill="var(--text-sub)"
            >
              Im(z)
            </text>

            {/* プロット領域クリップ内 */}
            <g clipPath={`url(#${clipId})`}>
              {/* 切断の図示（鍵穴路：負の実軸、打切りハンケル路：正の実軸） */}
              {currentContour.branchCut === 'neg-real' && (
                <g>
                  <line
                    x1={mapX(X_MIN)}
                    y1={mapY(0)}
                    x2={mapX(0)}
                    y2={mapY(0)}
                    stroke="var(--cdf-cut)"
                    strokeWidth="2.4"
                    strokeDasharray="6,4"
                  />
                  <text
                    x={dims.padL + 6}
                    y={mapY(0) - (isCompact ? 16 : 20)}
                    textAnchor="start"
                    fontSize={isCompact ? 10 : 11.5}
                    fontWeight="bold"
                    fill="var(--cdf-cut)"
                  >
                    切断 (−∞, 0]（形状用）
                  </text>
                </g>
              )}

              {currentContour.branchCut === 'pos-real' && (
                <g>
                  <line
                    x1={mapX(0)}
                    y1={mapY(0)}
                    x2={mapX(X_MAX)}
                    y2={mapY(0)}
                    stroke="var(--cdf-cut)"
                    strokeWidth="2.4"
                    strokeDasharray="6,4"
                  />
                  <text
                    x={dims.padL + dims.plotW - 6}
                    y={mapY(0) - (isCompact ? 24 : 28)}
                    textAnchor="end"
                    fontSize={isCompact ? 10 : 11.5}
                    fontWeight="bold"
                    fill="var(--cdf-cut)"
                  >
                    切断 [0, +∞)（形状用）
                  </text>
                </g>
              )}

              {/* 基準路 γ₀（比較トグル ON 時） */}
              {compareRef && (
                <path
                  d={referenceSvgPath}
                  fill="none"
                  stroke="var(--cdf-ref)"
                  strokeWidth="1.8"
                  strokeDasharray="5,4"
                  opacity="0.72"
                />
              )}

              {/* 現在の積分路 γ */}
              <path
                d={currentSvgPath}
                fill="none"
                stroke={contourStrokeColor}
                strokeWidth="2.6"
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {/* 向き矢印 */}
              {orientationArrows.map((arrow) => (
                <polygon
                  key={arrow.key}
                  points={arrow.points}
                  fill={contourStrokeColor}
                />
              ))}

              {/* 打切りハンケル路（開路）の始点・終点マーカー */}
              {!currentContour.isClosed && (
                <g>
                  <circle
                    cx={mapX(currentContour.startPoint.re)}
                    cy={mapY(currentContour.startPoint.im)}
                    r={isCompact ? 4.2 : 5}
                    fill="var(--cdf-start)"
                    stroke="var(--bg-main)"
                    strokeWidth="1.6"
                  />
                  <text
                    x={Math.min(dims.padL + dims.plotW - 14, mapX(currentContour.startPoint.re) + 8)}
                    y={mapY(currentContour.startPoint.im) - 7}
                    textAnchor="start"
                    fontSize={isCompact ? 10.5 : 11.5}
                    fontWeight="bold"
                    fill="var(--cdf-start)"
                  >
                    始
                  </text>

                  <rect
                    x={mapX(currentContour.endPoint.re) - (isCompact ? 3.8 : 4.5)}
                    y={mapY(currentContour.endPoint.im) - (isCompact ? 3.8 : 4.5)}
                    width={isCompact ? 7.6 : 9}
                    height={isCompact ? 7.6 : 9}
                    rx="1.5"
                    fill="var(--cdf-end)"
                    stroke="var(--bg-main)"
                    strokeWidth="1.5"
                  />
                  <text
                    x={Math.min(dims.padL + dims.plotW - 14, mapX(currentContour.endPoint.re) + 8)}
                    y={mapY(currentContour.endPoint.im) + 15}
                    textAnchor="start"
                    fontSize={isCompact ? 10.5 : 11.5}
                    fontWeight="bold"
                    fill="var(--cdf-end)"
                  >
                    終
                  </text>
                </g>
              )}

              {/* 特異点（極）の × マーカー */}
              {integrandMeta.singularities.map((sing) => {
                const px = mapX(sing.point.re);
                const py = mapY(sing.point.im);
                const poleDist = computeMinDistanceToSingularities(
                  currentContour.segments,
                  [sing.point]
                ).minDistance;
                const isNearPole = classifyProximityStatus(poleDist) !== 'safe';
                const arm = isCompact ? 5.2 : 6.2;
                return (
                  <g key={sing.label}>
                    {isNearPole && (
                      <circle
                        cx={px}
                        cy={py}
                        r={isCompact ? 13 : 16}
                        fill="var(--cdf-pole-halo)"
                        stroke="var(--cdf-pole)"
                        strokeWidth="1.4"
                        strokeDasharray="3,2"
                      />
                    )}
                    <line
                      x1={px - arm}
                      y1={py - arm}
                      x2={px + arm}
                      y2={py + arm}
                      stroke="var(--cdf-pole)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <line
                      x1={px - arm}
                      y1={py + arm}
                      x2={px + arm}
                      y2={py - arm}
                      stroke="var(--cdf-pole)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <text
                      x={px}
                      y={py + (isCompact ? 17 : 20)}
                      textAnchor="middle"
                      fontSize={isCompact ? 10.5 : 11.5}
                      fontWeight="bold"
                      fill="var(--cdf-pole)"
                    >
                      {sing.point.re === 0
                        ? '0'
                        : sing.point.re > 0
                          ? '+1'
                          : '−1'}
                    </text>
                  </g>
                );
              })}

              {/* 自由閉折れ線のドラッグ可能頂点ハンドル */}
              {templateId === 'free' &&
                freeVertices.map((v, idx) => {
                  const px = mapX(v.re);
                  const py = mapY(v.im);
                  const isSelected = selectedVertex === idx;
                  const isDragging = draggingVertex === idx;
                  return (
                    <g
                      key={`v-${idx}`}
                      className={`cdf-vertex-handle${isDragging ? ' is-dragging' : ''}`}
                      tabIndex={0}
                      role="button"
                      aria-label={`頂点 P${idx + 1}（現在 ${formatCoordShort(v)}）：ドラッグまたは矢印キーで移動、Shift+矢印で微調整、Homeで初期位置`}
                      onPointerDown={(e) => handleVertexPointerDown(idx, e)}
                      onPointerMove={(e) => handleVertexPointerMove(idx, e)}
                      onPointerUp={(e) => handleVertexPointerEnd(idx, e)}
                      onPointerCancel={(e) => handleVertexPointerEnd(idx, e)}
                      onFocus={() => setSelectedVertex(idx)}
                      onKeyDown={(e) => handleVertexKeyDown(idx, e)}
                    >
                      {/* タッチ操作用の広い透明ヒット領域 */}
                      <circle cx={px} cy={py} r={isCompact ? 18 : 16} fill="transparent" />
                      {isSelected && (
                        <circle
                          cx={px}
                          cy={py}
                          r={isCompact ? 9.5 : 10.5}
                          fill="none"
                          stroke={contourStrokeColor}
                          strokeWidth="1.6"
                          strokeDasharray="2.5,2"
                        />
                      )}
                      <circle
                        cx={px}
                        cy={py}
                        r={isCompact ? 5.2 : 5.8}
                        fill={isSelected ? contourStrokeColor : 'var(--bg-main)'}
                        stroke={contourStrokeColor}
                        strokeWidth="2.2"
                      />
                    </g>
                  );
                })}
            </g>
          </svg>
        </div>

        {/* 凡例 */}
        <div className="cdf-legend" aria-label="グラフ凡例">
          <span className="cdf-legend-item">
            <span
              className="cdf-swatch cdf-swatch-solid"
              style={{ backgroundColor: contourStrokeColor }}
              aria-hidden="true"
            />
            <span>
              現在の積分路 <MathInline tex="\gamma" />（矢印＝向き）
            </span>
          </span>

          {compareRef && (
            <span className="cdf-legend-item">
              <span
                className="cdf-swatch cdf-swatch-dashed"
                style={{ color: 'var(--cdf-ref)' }}
                aria-hidden="true"
              />
              <span>
                初期の基準路 <MathInline tex="\gamma_0" />
              </span>
            </span>
          )}

          {integrandMeta.singularities.length > 0 && (
            <span className="cdf-legend-item">
              <span className="cdf-swatch-x" aria-hidden="true">
                ×
              </span>
              <span>
                特異点（極）
              </span>
            </span>
          )}

          {currentContour.branchCut !== 'none' && (
            <span className="cdf-legend-item">
              <span
                className="cdf-swatch cdf-swatch-dashed"
                style={{ color: 'var(--cdf-cut)' }}
                aria-hidden="true"
              />
              <span>
                切断{' '}
                <MathInline
                  tex={currentContour.branchCut === 'neg-real' ? '( -\\infty, 0 ]' : '[ 0, +\\infty )'}
                />
                （経路形状の説明用）
              </span>
            </span>
          )}

          {!currentContour.isClosed && (
            <>
              <span className="cdf-legend-item">
                <span
                  className="cdf-swatch-dot"
                  style={{ backgroundColor: 'var(--cdf-start)' }}
                  aria-hidden="true"
                />
                <span>始点</span>
              </span>
              <span className="cdf-legend-item">
                <span
                  className="cdf-swatch-dot"
                  style={{ backgroundColor: 'var(--cdf-end)', borderRadius: '2px' }}
                  aria-hidden="true"
                />
                <span>終点</span>
              </span>
            </>
          )}
        </div>
      </div>

      {/* 下段 2 カラム：操作パネル + 数値読み取りパネル */}
      <div className="cdf-bottom-grid">
        {/* 左：操作パネル */}
        <div className="cdf-card">
          <h5 className="cdf-card-title">積分路コントロール</h5>

          {templateId === 'free' && (
            <>
              <div className="cdf-slider-block">
                <span className="cdf-slider-label">
                  <span>形状プリセット（クリックで配置変更）</span>
                </span>
                <div className="cdf-preset-row">
                  {FREE_SHAPE_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      className="cdf-chip-btn is-sm"
                      onClick={() => setFreeVertices(cloneVertices(preset.vertices))}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cdf-vertex-box">
                <div className="cdf-vertex-box-head">
                  <span>選択中の頂点（スマホ・キーボード微調整）</span>
                  <span className="cdf-mono">
                    P{selectedVertex + 1} = {formatCoordShort(selectedCoord)}
                  </span>
                </div>

                <div className="cdf-preset-row" role="group" aria-label="調整する頂点の選択">
                  {freeVertices.map((_, idx) => (
                    <button
                      key={`pick-${idx}`}
                      type="button"
                      aria-pressed={selectedVertex === idx}
                      className={`cdf-chip-btn is-sm${selectedVertex === idx ? ' is-active' : ''}`}
                      onClick={() => setSelectedVertex(idx)}
                    >
                      P{idx + 1}
                    </button>
                  ))}
                </div>

                <div className="cdf-nudge-row">
                  <button
                    type="button"
                    className="cdf-nudge-btn"
                    aria-label={`頂点 P${selectedVertex + 1} を左へ ${nudgeStep} 移動`}
                    onClick={() => nudgeSelectedVertex(-nudgeStep, 0)}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="cdf-nudge-btn"
                    aria-label={`頂点 P${selectedVertex + 1} を上へ ${nudgeStep} 移動`}
                    onClick={() => nudgeSelectedVertex(0, nudgeStep)}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="cdf-nudge-btn"
                    aria-label={`頂点 P${selectedVertex + 1} を下へ ${nudgeStep} 移動`}
                    onClick={() => nudgeSelectedVertex(0, -nudgeStep)}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="cdf-nudge-btn"
                    aria-label={`頂点 P${selectedVertex + 1} を右へ ${nudgeStep} 移動`}
                    onClick={() => nudgeSelectedVertex(nudgeStep, 0)}
                  >
                    →
                  </button>
                  <label
                    className="cdf-toggle-row"
                    htmlFor={`${uid}-fine-nudge`}
                    style={{ marginLeft: 'auto' }}
                  >
                    <input
                      id={`${uid}-fine-nudge`}
                      type="checkbox"
                      checked={fineNudge}
                      onChange={(e) => setFineNudge(e.target.checked)}
                    />
                    <span>微調整（0.02刻み）</span>
                  </label>
                </div>
              </div>
            </>
          )}

          {templateId === 'rectangle' && (
            <>
              <div className="cdf-slider-block">
                <label className="cdf-slider-label" htmlFor={`${uid}-rect-r`}>
                  <span>
                    横幅の半分 <MathInline tex="R" />（<MathInline tex="0.40 \le R \le 2.60" />）
                  </span>
                  <span className="cdf-mono">R = {rectR.toFixed(2)}</span>
                </label>
                <input
                  id={`${uid}-rect-r`}
                  className="cdf-slider"
                  type="range"
                  min={0.4}
                  max={2.6}
                  step={0.05}
                  value={rectR}
                  onChange={(e) => setRectR(Number(e.target.value))}
                />
                <div className="cdf-preset-row">
                  {[0.6, 1.2, 2.0, 2.6].map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`cdf-chip-btn is-sm${Math.abs(rectR - val) < 1e-6 ? ' is-active' : ''}`}
                      onClick={() => setRectR(val)}
                    >
                      R = {val.toFixed(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cdf-slider-block">
                <label className="cdf-slider-label" htmlFor={`${uid}-rect-y`}>
                  <span>
                    高さ <MathInline tex="y" />（<MathInline tex="-1.80 \le y \le 1.80" />）
                  </span>
                  <span className="cdf-mono">y = {formatFixedSigned(rectY, 2)}</span>
                </label>
                <input
                  id={`${uid}-rect-y`}
                  className="cdf-slider"
                  type="range"
                  min={-1.8}
                  max={1.8}
                  step={0.05}
                  value={rectY}
                  onChange={(e) => setRectY(Number(e.target.value))}
                />
                <div className="cdf-preset-row">
                  {[-1.2, -0.5, 0.5, 1.0, 1.6].map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`cdf-chip-btn is-sm${Math.abs(rectY - val) < 1e-6 ? ' is-active' : ''}`}
                      onClick={() => setRectY(val)}
                    >
                      y = {val < 0 ? `−${Math.abs(val).toFixed(1)}` : `+${val.toFixed(1)}`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cdf-insight-box">
                下辺が実軸上の区間 <MathInline tex="[-R, R]" /> に乗るため、初期例には極のない整関数{' '}
                <MathInline tex="e^{-z^2}" />（問題 6.1 の <MathInline tex="e^{-\pi z^2}" /> から{' '}
                <MathInline tex="\pi" /> 係数を省いた簡明な例）を選んでいます。実軸上に極をもつ関数を選ぶと、極が下辺上に乗るため近接ガードが働きます。
              </div>
            </>
          )}

          {templateId === 'keyhole' && (
            <>
              <div className="cdf-slider-block">
                <label className="cdf-slider-label" htmlFor={`${uid}-kh-r`}>
                  <span>
                    内円半径 <MathInline tex="r" />（時計回り・<MathInline tex="0 < r < R" />）
                  </span>
                  <span className="cdf-mono">r = {keyholeRadii.r.toFixed(2)}</span>
                </label>
                <input
                  id={`${uid}-kh-r`}
                  className="cdf-slider"
                  type="range"
                  min={0.25}
                  max={1.8}
                  step={0.01}
                  value={keyholeRadii.r}
                  onChange={(e) =>
                    setKeyholeRadii((prev) =>
                      clampRadiiPair(Number(e.target.value), prev.R, 0.25, 1.8, 0.6, 2.2, 'r')
                    )
                  }
                />
                <div className="cdf-preset-row">
                  {[0.3, 0.45, 0.8, 1.3].map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`cdf-chip-btn is-sm${Math.abs(keyholeRadii.r - val) < 1e-6 ? ' is-active' : ''}`}
                      onClick={() =>
                        setKeyholeRadii((prev) =>
                          clampRadiiPair(val, prev.R, 0.25, 1.8, 0.6, 2.2, 'r')
                        )
                      }
                    >
                      r = {val.toFixed(2)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cdf-slider-block">
                <label className="cdf-slider-label" htmlFor={`${uid}-kh-big-r`}>
                  <span>
                    外円半径 <MathInline tex="R" />（反時計回り・<MathInline tex="0 < r < R" />）
                  </span>
                  <span className="cdf-mono">R = {keyholeRadii.R.toFixed(2)}</span>
                </label>
                <input
                  id={`${uid}-kh-big-r`}
                  className="cdf-slider"
                  type="range"
                  min={0.6}
                  max={2.2}
                  step={0.01}
                  value={keyholeRadii.R}
                  onChange={(e) =>
                    setKeyholeRadii((prev) =>
                      clampRadiiPair(prev.r, Number(e.target.value), 0.25, 1.8, 0.6, 2.2, 'R')
                    )
                  }
                />
                <div className="cdf-preset-row">
                  {[0.85, 1.4, 1.9, 2.2].map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`cdf-chip-btn is-sm${Math.abs(keyholeRadii.R - val) < 1e-6 ? ' is-active' : ''}`}
                      onClick={() =>
                        setKeyholeRadii((prev) =>
                          clampRadiiPair(prev.r, val, 0.25, 1.8, 0.6, 2.2, 'R')
                        )
                      }
                    >
                      R = {val.toFixed(2)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cdf-insight-box">
                常に <MathInline tex="0 < r < R" />（間隔 <MathInline tex="\ge 0.20" />）を保ちます。原点{' '}
                <MathInline tex="0" /> と負の実軸上の点（たとえば <MathInline tex="z = -1" />）は鍵穴の外側に置かれ、正の実軸上の{' '}
                <MathInline tex="r < x < R" /> にある極だけが内側に囲まれます。
              </div>
            </>
          )}

          {templateId === 'hankel' && (
            <>
              <div className="cdf-slider-block">
                <label className="cdf-slider-label" htmlFor={`${uid}-hk-r`}>
                  <span>
                    小円半径 <MathInline tex="r" />（<MathInline tex={`0.25 \\le r \\le ${hankelRMax.toFixed(2)}`} />・端点固定）
                  </span>
                  <span className="cdf-mono">r = {hankelRadii.r.toFixed(2)}</span>
                </label>
                <input
                  id={`${uid}-hk-r`}
                  className="cdf-slider"
                  type="range"
                  min={0.25}
                  max={hankelRMax}
                  step={0.01}
                  value={hankelRadii.r}
                  onChange={(e) =>
                    setHankelRadii((prev) =>
                      clampRadiiPair(Number(e.target.value), prev.R, 0.25, 1.8, 0.6, 2.8, 'R')
                    )
                  }
                />
                <div className="cdf-preset-row">
                  {[0.3, 0.45, 0.85, 1.35].map((val) => {
                    const isDisabled = val > hankelRMax + 1e-9;
                    return (
                      <button
                        key={val}
                        type="button"
                        disabled={isDisabled}
                        title={
                          isDisabled
                            ? `現在の R = ${hankelRadii.R.toFixed(2)} では上限 r ≤ ${hankelRMax.toFixed(2)} を超えるため選択できません`
                            : undefined
                        }
                        className={`cdf-chip-btn is-sm${Math.abs(hankelRadii.r - val) < 1e-6 ? ' is-active' : ''}`}
                        onClick={() =>
                          setHankelRadii((prev) =>
                            clampRadiiPair(val, prev.R, 0.25, 1.8, 0.6, 2.8, 'R')
                          )
                        }
                      >
                        r = {val.toFixed(2)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="cdf-slider-block">
                <label className="cdf-slider-label" htmlFor={`${uid}-hk-big-r`}>
                  <span>
                    打切り位置 <MathInline tex="R" />（始点・終点の位置も変化）
                  </span>
                  <span className="cdf-mono">R = {hankelRadii.R.toFixed(2)}</span>
                </label>
                <input
                  id={`${uid}-hk-big-r`}
                  className="cdf-slider"
                  type="range"
                  min={0.6}
                  max={2.8}
                  step={0.01}
                  value={hankelRadii.R}
                  onChange={(e) =>
                    setHankelRadii((prev) =>
                      clampRadiiPair(prev.r, Number(e.target.value), 0.25, 1.8, 0.6, 2.8, 'R')
                    )
                  }
                />
                <div className="cdf-preset-row">
                  {[0.9, 1.5, 2.4, 2.8].map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`cdf-chip-btn is-sm${Math.abs(hankelRadii.R - val) < 1e-6 ? ' is-active' : ''}`}
                      onClick={() =>
                        setHankelRadii((prev) =>
                          clampRadiiPair(prev.r, val, 0.25, 1.8, 0.6, 2.8, 'R')
                        )
                      }
                    >
                      R = {val.toFixed(2)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cdf-insight-box">
                <strong>開路の注意点：</strong>
                <MathInline tex="R" /> を固定したまま <MathInline tex="r" /> だけを{' '}
                <MathInline tex="0.25 \le r \le \min(1.80, R - 0.20)" /> の範囲で変えるときは始点・終点（
                <MathInline tex="R \pm 0.08i" />）が厳密に固定されるため、正則な開集合内で特異点を跨がない限り積分値は不変です。一方{' '}
                <MathInline tex="R" /> を変えると始点・終点自体が移動するため積分値は一般に不変ではありません（
                <MathInline tex="R" /> を縮めるときのみ必要に応じて <MathInline tex="r \le R - 0.20" /> へ縮みます）。
              </div>
            </>
          )}

          {/* 共通操作：リセット & 基準比較トグル */}
          <div className="cdf-actions-bar">
            <button
              type="button"
              className="cdf-action-btn"
              onClick={handleResetContour}
            >
              積分路を初期位置へリセット
            </button>

            <label className="cdf-toggle-row" htmlFor={`${uid}-compare-ref`}>
              <input
                id={`${uid}-compare-ref`}
                type="checkbox"
                checked={compareRef}
                onChange={(e) => setCompareRef(e.target.checked)}
              />
              <span>
                基準路 <MathInline tex="\gamma_0" /> と積分値を並べて比較する
              </span>
            </label>
          </div>
        </div>

        {/* 右：数値読み取り・不変性チェックパネル */}
        <div className="cdf-card">
          <h5 className="cdf-card-title">
            数値読み取り（<MathInline tex={integrandMeta.tex} />）
          </h5>

          <dl className="cdf-readout-list">
            <div className="cdf-readout-row">
              <dt className="cdf-readout-key">経路種別</dt>
              <dd className="cdf-readout-val">
                {currentEval.isClosed ? '閉路（始点＝終点）' : '有向の開路（始点≠終点）'}
              </dd>
            </div>

            {!currentEval.isClosed && (
              <div className="cdf-readout-row">
                <dt className="cdf-readout-key">経路の始点 → 終点</dt>
                <dd className="cdf-readout-val">
                  {formatCoordShort(currentEval.startPoint)} → {formatCoordShort(currentEval.endPoint)}
                </dd>
              </div>
            )}

            <div className="cdf-readout-row">
              <dt className="cdf-readout-key">
                特異点までの最小距離 <MathInline tex="d_{\min}" />
              </dt>
              <dd
                className={`cdf-readout-val${
                  currentEval.status === 'blocked'
                    ? ' is-danger'
                    : currentEval.status === 'warning'
                      ? ' is-warn'
                      : ''
                }`}
              >
                {formatDistance(currentEval.minDistance)}
              </dd>
            </div>

            <div className="cdf-readout-row">
              <dt className="cdf-readout-key">
                複素線積分 <MathInline tex="\int_\gamma f(z)\,dz" />
              </dt>
              <dd
                className={`cdf-readout-val ${
                  currentEval.integral ? 'is-accent' : 'is-danger'
                }`}
              >
                {currentEval.integral ? (
                  formatComplex(currentEval.integral, 8)
                ) : (
                  <>
                    非表示（<MathInline tex="d_{\min} < 0.001" />）
                  </>
                )}
              </dd>
            </div>

            <div className="cdf-readout-row">
              <dt className="cdf-readout-key">
                {currentEval.isClosed ? (
                  <>
                    正規化値 <MathInline tex="\frac{1}{2\pi i}\int_\gamma f(z)\,dz" />
                  </>
                ) : (
                  <>
                    参考（<MathInline tex="2\pi i" /> 割り・開路）{' '}
                    <MathInline tex="\frac{1}{2\pi i}\int_\gamma f(z)\,dz" />
                  </>
                )}
              </dt>
              <dd
                className={`cdf-readout-val ${
                  currentEval.normalized ? 'is-ok' : 'is-danger'
                }`}
              >
                {currentEval.normalized ? (
                  formatComplex(currentEval.normalized, 8)
                ) : (
                  <>
                    非表示（<MathInline tex="d_{\min} < 0.001" />）
                  </>
                )}
              </dd>
            </div>

            <div className="cdf-readout-row">
              <dt className="cdf-readout-key">
                {currentEval.isClosed ? '特異点周りの巻き数' : '巻き数'}
              </dt>
              <dd className="cdf-readout-val">
                {!currentEval.isClosed
                  ? 'なし（開路のため未定義）'
                  : integrandMeta.singularities.length === 0
                    ? '特異点なし（整関数）'
                    : currentEval.windingNumbers
                        ?.map((entry, idx) => {
                          const refW =
                            compareRef && referenceEval.windingNumbers
                              ? referenceEval.windingNumbers[idx]?.winding
                              : undefined;
                          const refSuffix =
                            refW !== undefined && refW !== null
                              ? `（基準 ${formatWinding(refW)}）`
                              : '';
                          return `${entry.label}: ${formatWinding(entry.winding)}${refSuffix}`;
                        })
                        .join(' ／ ')}
              </dd>
            </div>
          </dl>

          {/* 特異点接近・ブロック警告 */}
          {currentEval.status === 'blocked' && (
            <div className="cdf-alert-box is-danger" role="alert">
              <strong>特異点に極近接（<MathInline tex="d_{\min} < 0.001" />）：</strong>
              経路が特異点上または極めて近い位置にあるため、数値発散を避けて積分値と{' '}
              <MathInline tex="2\pi i" /> での正規化値を非表示にしています。頂点やパラメータを少し動かして特異点から離してください。
            </div>
          )}

          {currentEval.status === 'warning' && (
            <div className="cdf-alert-box is-warn" role="alert">
              <strong>特異点に接近中（<MathInline tex="0.001 \le d_{\min} \le 0.01" />）：</strong>
              特異点近傍を再帰細分して高精度に計算していますが、さらに近づくと（
              <MathInline tex="d_{\min} < 0.001" />）数値計算を停止します。
            </div>
          )}

          {/* 特異点通過による巻き数変化の通知 */}
          {activeWindingNotice && (
            <div className="cdf-alert-box is-info" role="status">
              <strong>特異点通過による巻き数の変化：</strong>
              {activeWindingNotice.changes
                .map((c) => `${c.label}（${formatWinding(c.prev)} → ${formatWinding(c.next)}）`)
                .join('、')}
              。
              {fnId === 'inv-z2' ? (
                <>
                  巻き数は変化しましたが、<MathInline tex="1/z^2" /> は{' '}
                  <MathInline tex="\mathbb{C} \setminus \{0\}" /> 上に原始関数{' '}
                  <MathInline tex="-1/z" /> をもつため、極を通らない閉路の積分は <MathInline tex="0" />{' '}
                  のまま変わりません（なお、経路が極上を通過している間は積分は未定義です）。
                </>
              ) : windingDeltaSum === 0 ? (
                <>
                  個別の極周りの巻き数は変化しましたが、巻き数の変化量の和が <MathInline tex="0" />{' '}
                  であるため、この関数では積分値は変化していません。
                </>
              ) : fnId === 'two-poles' ? (
                <>
                  2つの極の巻き数の変化量の和（{formatWinding(windingDeltaSum)}）に応じて、正規化値も{' '}
                  {formatWinding(windingDeltaSum)} だけ変化しています（和が <MathInline tex="0" />{' '}
                  になる乗り換えでは積分値は変わりません）。
                </>
              ) : (
                <>
                  巻き数の変化量（{formatWinding(windingDeltaSum)}）に応じて、この関数では正規化値も{' '}
                  {formatWinding(windingDeltaSum)} だけ変化しています（ただし{' '}
                  <MathInline tex="1/z^2" /> のように原始関数をもつ場合は、巻き数が変わっても閉路積分は跳びません）。
                </>
              )}
            </div>
          )}

          {/* 基準路との比較サブパネル */}
          {compareRef && (
            <div className="cdf-ref-box">
              <div className="cdf-ref-box-head">
                <span>
                  基準路 <MathInline tex="\gamma_0" /> との実測比較
                </span>
                {diffFromRef !== null && (
                  <span
                    className={`cdf-status-pill ${diffFromRef < 1e-8 ? 'is-ok' : 'is-warn'}`}
                  >
                    {diffFromRef < 1e-8 ? '一致（差 < 10⁻⁸）' : '値が変化'}
                  </span>
                )}
              </div>

              {referenceEval.status === 'blocked' ? (
                <p className="cdf-disclaimer" style={{ marginTop: 0 }}>
                  基準路 <MathInline tex="\gamma_0" /> も特異点に極近接（
                  <MathInline tex="d_{\min} < 0.001" />）のため、基準の積分値・正規化値・差を非表示にしています。
                </p>
              ) : (
                <dl className="cdf-readout-list">
                  <div className="cdf-readout-row">
                    <dt className="cdf-readout-key">
                      基準積分 <MathInline tex="\int_{\gamma_0} f(z)\,dz" />
                    </dt>
                    <dd className="cdf-readout-val">
                      {referenceEval.integral ? formatComplex(referenceEval.integral, 8) : '—'}
                    </dd>
                  </div>
                  <div className="cdf-readout-row">
                    <dt className="cdf-readout-key">
                      {referenceEval.isClosed ? (
                        <>
                          基準正規化値 <MathInline tex="\frac{1}{2\pi i}\int_{\gamma_0} f(z)\,dz" />
                        </>
                      ) : (
                        <>
                          基準の <MathInline tex="2\pi i" /> 割り（開路）
                        </>
                      )}
                    </dt>
                    <dd className="cdf-readout-val">
                      {referenceEval.normalized
                        ? formatComplex(referenceEval.normalized, 8)
                        : '—'}
                    </dd>
                  </div>
                  <div className="cdf-readout-row">
                    <dt className="cdf-readout-key">
                      実測差 <MathInline tex="\lvert \int_\gamma f - \int_{\gamma_0} f \rvert" />
                    </dt>
                    <dd
                      className={`cdf-readout-val ${
                        diffFromRef === null
                          ? 'is-danger'
                          : diffFromRef < 1e-8
                            ? 'is-ok'
                            : 'is-warn'
                      }`}
                    >
                      {diffFromRef !== null ? formatSciMagnitude(diffFromRef) : '比較不可（現在路が近接）'}
                    </dd>
                  </div>
                </dl>
              )}
            </div>
          )}

          {/* 選択関数ごとのポイント解説 */}
          <div className="cdf-insight-box">
            {fnId === 'inv-z' && (
              <>
                <strong>
                  <MathInline tex="f(z) = 1/z" /> の見どころ：
                </strong>
                閉路が原点 <MathInline tex="0" /> を反時計回りに 1 周する限り形をどれだけ変えても積分値は{' '}
                <MathInline tex="2\pi i" />（正規化値 <MathInline tex="1" />）に一致します。鍵穴路は原点を外すため{' '}
                <MathInline tex="0" /> になり、打切りハンケル路（開路）は <MathInline tex="R" /> を固定して{' '}
                <MathInline tex="r" /> だけ（<MathInline tex="0.25 \le r \le \min(1.80, R - 0.20)" />）を変えても一定ですが、
                <MathInline tex="R" /> を変えると端点が動き値も変わります。
              </>
            )}
            {fnId === 'two-poles' && (
              <>
                <strong>
                  <MathInline tex="f(z) = \frac{1}{z-1} + \frac{1}{z+1}" /> の見どころ：
                </strong>
                2つの極 <MathInline tex="z = \pm 1" /> を通らない閉路では、各極に対する巻き数の合計{' '}
                <MathInline tex="n(\gamma, -1) + n(\gamma, +1)" /> が正規化値に現れます。たとえば反時計回りに各 1 周で両極を囲むと{' '}
                <MathInline tex="2" />、片方だけ囲むと <MathInline tex="1" />、両方外すと <MathInline tex="0" />{' '}
                になり、時計回り（逆向き）に回れば負の値になります（打切りハンケル路のような開路では巻き数は定義されません）。鍵穴路では{' '}
                <MathInline tex="r < 1 < R" /> のとき <MathInline tex="z = +1" /> だけが内側に残ります。
              </>
            )}
            {fnId === 'gauss' && (
              <>
                <strong>
                  <MathInline tex="f(z) = e^{-z^2}" /> の見どころ：
                </strong>
                複素平面全体で正則（整関数）なので、任意の閉路（自由閉折れ線・長方形路・鍵穴路）に沿う積分は数値誤差の範囲内で{' '}
                <MathInline tex="0" /> になります。長方形路で <MathInline tex="R" /> や <MathInline tex="y" />{' '}
                （正負どちらも）を動かして確認してみてください。
              </>
            )}
            {fnId === 'inv-z2' && (
              <>
                <strong>
                  <MathInline tex="f(z) = 1/z^2" /> の見どころ（対比）：
                </strong>
                原点に特異点があるにもかかわらず、<MathInline tex="\mathbb{C} \setminus \{0\}" /> 上に原始関数{' '}
                <MathInline tex="-1/z" /> をもつため、原点を通らない閉路であれば囲んでも囲まなくても積分値は{' '}
                <MathInline tex="0" /> のままです（なお、経路が極 <MathInline tex="z = 0" /> を通過している間は積分は未定義です）。特異点を跨ぐと巻き数が変わることがありますが、閉路積分が必ず跳ぶわけではない好例です。
              </>
            )}
          </div>
        </div>
      </div>

      <p className="cdf-disclaimer">
        注記：本図解の複素線積分は、各線分・円弧の厳密なパラメータ表示に対して8点ガウス＝ルジャンドル求積法（特異点近傍での再帰細分付き）を適用した数値実験であり、閉路の巻き数も各線分・適応細分円弧の近似偏角増分の和を{' '}
        <MathInline tex="2\pi" /> で割って最近接整数を得る数値処理により求めています。また、特異点までの最小距離{' '}
        <MathInline tex="d_{\min}" /> の警告（<MathInline tex="\le 0.01" />）・計算停止（<MathInline tex="< 0.001" />）の判定では、浮動小数演算の誤差（<MathInline tex="10^{-13}" /> 程度）を境界上とみなしています。いずれもホモトピー不変性やコーシーの積分定理（定理 6.2・定理 6.3）の幾何学的挙動を体感するための補助であり、厳密な数学的証明を代替するものではありません。
      </p>
    </section>
  );
}
