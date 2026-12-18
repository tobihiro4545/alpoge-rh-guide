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
import '../styles/HadamardFigure.css';

/* ============================================================================
 * 型定義・定数・安定計算用の純関数群
 *
 * 零点モデル（各 n = 1, ..., N を 1 組として扱う）：
 *   1. gamma-inv : a_n = -n                       （組あたり 1 個・位数 1）
 *   2. sine      : a = +n, -n                     （組あたり 2 個・位数 1）
 *   3. order2    : a = +√n, -√n, +i√n, -i√n       （組あたり 4 個・位数 2）
 *
 * 一次標準因子：
 *   E_0(w) = 1 - w
 *   E_1(w) = (1 - w) e^w
 * ============================================================================ */

export type ZeroModelId = 'gamma-inv' | 'sine' | 'order2';
export type FactorKind = 'E0' | 'E1';
type LeftTabId = 'convergence' | 'cancel';
type RightTabId = 'valley' | 'plane';

interface Complex {
  readonly re: number;
  readonly im: number;
}

interface Point2D {
  readonly x: number;
  readonly y: number;
}

interface ModelMeta {
  readonly id: ZeroModelId;
  readonly shortLabel: string;
  readonly title: string;
  readonly groupSize: 1 | 2 | 4;
  readonly orderLabel: string;
  readonly isOrderLe1: boolean;
  readonly zerosTex: string;
  readonly groupedProductTex: string;
  readonly limitAtHalfLogAbs: number | null;
  readonly limitAtHalfFormulaTex: string;
  readonly e0GroupedConverges: boolean;
  readonly e1FactorAbsConverges: boolean;
}

interface PresetItem {
  readonly id: string;
  readonly label: string;
  readonly model: ZeroModelId;
  readonly factor: FactorKind;
  readonly N: number;
  readonly R: number;
}

interface ConvergenceStep {
  readonly n: number;
  readonly devSumE0: number;
  readonly devSumE1: number;
  readonly logProdE0: number;
  readonly logProdE1: number;
}

export interface AvoidanceEvaluation {
  readonly R: number;
  readonly r: number;
  readonly gapStart: number;
  readonly gapEnd: number;
  readonly gapWidth: number;
  readonly zeroRadiiInInterval: readonly number[];
  readonly distinctRadiiInInterval: number;
  readonly totalZerosInInterval: number;
  readonly totalZerosUpTo2R: number;
  readonly nearestZeroDist: number;
  readonly nearestZeroRadius: number;
  readonly thresholdRInv2: number;
  readonly meetsThresholdNumerically: boolean;
  readonly isOrderLe1Model: boolean;
}

interface CancelSample {
  readonly label: string;
  readonly wTex: string;
  readonly absW: number;
  readonly devE0: number;
  readonly devE1: number;
  readonly boundW2: number;
}

interface PlaneDragSnapshot {
  readonly pointerId: number;
  readonly rectLeft: number;
  readonly rectTop: number;
  readonly rectWidth: number;
  readonly rectHeight: number;
  readonly viewW: number;
  readonly viewH: number;
  readonly padL: number;
  readonly padT: number;
  readonly minX: number;
  readonly maxY: number;
  readonly scale: number;
  lastClientX: number;
  lastClientY: number;
}

export const N_MIN = 2;
export const N_MAX = 60;
export const DEFAULT_N = 20;

export const R_MIN = 1.5;
export const R_MAX = 10.0;
export const R_STEP = 0.05;
export const DEFAULT_R = 3.0;

export const DEFAULT_MODEL: ZeroModelId = 'gamma-inv';
export const DEFAULT_FACTOR: FactorKind = 'E1';

const FIXED_Z: Complex = { re: 0.5, im: 0 };
const EULER_GAMMA = 0.5772156649015329;
const LOG_SQRT_PI_OVER_2 = Math.log(Math.sqrt(Math.PI) / 2);
const LOG_GAMMA_INV_HALF = -0.5 * EULER_GAMMA - LOG_SQRT_PI_OVER_2;
const LOG_SINE_HALF = Math.log(2 / Math.PI);
const LOG_ORDER2_HALF = Math.log((2 * Math.SQRT2) / Math.PI);

const ZERO_TOL = 1e-12;
const QUICK_NS: readonly number[] = [5, 10, 20, 40, 60];
const QUICK_RS: readonly number[] = [1.5, 2.0, 3.0, 5.0, 8.0, 10.0];

const MODELS: Record<ZeroModelId, ModelMeta> = {
  'gamma-inv': {
    id: 'gamma-inv',
    shortLabel: '1/Γ型 (-n)',
    title: '1/Γ 型（a_n = −n）',
    groupSize: 1,
    orderLabel: '位数 1',
    isOrderLe1: true,
    zerosTex: 'a_n = -n\\quad (n = 1, \\dots, N)',
    groupedProductTex: 'P_N(z) = \\prod_{n=1}^{N} E_j\\!\\left(-\\frac{z}{n}\\right)',
    limitAtHalfLogAbs: LOG_GAMMA_INV_HALF,
    limitAtHalfFormulaTex: '\\log\\frac{e^{-\\gamma_{\\mathrm{E}}/2}}{\\Gamma(3/2)}',
    e0GroupedConverges: false,
    e1FactorAbsConverges: true
  },
  sine: {
    id: 'sine',
    shortLabel: '正弦型 (±n)',
    title: '正弦型（a = ±n）',
    groupSize: 2,
    orderLabel: '位数 1',
    isOrderLe1: true,
    zerosTex: 'a_{n,\\pm} = \\pm n\\quad (n = 1, \\dots, N)',
    groupedProductTex:
      'P_N(z) = \\prod_{n=1}^{N} E_j\\!\\left(\\frac{z}{n}\\right)E_j\\!\\left(-\\frac{z}{n}\\right) = \\prod_{n=1}^{N}\\left(1 - \\frac{z^2}{n^2}\\right)',
    limitAtHalfLogAbs: LOG_SINE_HALF,
    limitAtHalfFormulaTex: '\\log\\frac{\\sin(\\pi/2)}{\\pi/2} = \\log\\frac{2}{\\pi}',
    e0GroupedConverges: true,
    e1FactorAbsConverges: true
  },
  order2: {
    id: 'order2',
    shortLabel: '位数2 (±√n, ±i√n)',
    title: '位数 2 モデル（±√n, ±i√n の 4 点組）',
    groupSize: 4,
    orderLabel: '位数 2',
    isOrderLe1: false,
    zerosTex: 'a_{n,\\varepsilon} = \\varepsilon\\sqrt{n}\\quad (\\varepsilon \\in \\{\\pm 1, \\pm i\\},\\; n = 1, \\dots, N)',
    groupedProductTex:
      'P_N(z) = \\prod_{n=1}^{N}\\prod_{\\varepsilon \\in \\{\\pm 1,\\pm i\\}} E_j\\!\\left(\\frac{z}{\\varepsilon\\sqrt{n}}\\right) = \\prod_{n=1}^{N}\\left(1 - \\frac{z^4}{n^2}\\right)',
    limitAtHalfLogAbs: LOG_ORDER2_HALF,
    limitAtHalfFormulaTex: '\\log\\frac{\\sin(\\pi/4)}{\\pi/4} = \\log\\frac{2\\sqrt{2}}{\\pi}',
    e0GroupedConverges: true,
    e1FactorAbsConverges: false
  }
};

const MODEL_ORDER: readonly ZeroModelId[] = ['gamma-inv', 'sine', 'order2'];

const PRESETS: readonly PresetItem[] = [
  { id: 'gamma-e1', label: '1/Γ型・E₁（基本）', model: 'gamma-inv', factor: 'E1', N: 20, R: 3.0 },
  { id: 'gamma-e0', label: '1/Γ型・E₀（発散比較）', model: 'gamma-inv', factor: 'E0', N: 20, R: 3.0 },
  { id: 'sine-e0', label: '正弦型・E₀（対称組は収束）', model: 'sine', factor: 'E0', N: 20, R: 3.0 },
  { id: 'ord2-small', label: '位数2・E₁（R = 2.0）', model: 'order2', factor: 'E1', N: 25, R: 2.0 },
  { id: 'ord2-large', label: '位数2・E₁（N = 60, R = 6.0）', model: 'order2', factor: 'E1', N: 60, R: 6.0 }
];

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function snapN(raw: number): number {
  const safe = Number.isFinite(raw) ? raw : DEFAULT_N;
  return clamp(Math.round(safe), N_MIN, N_MAX);
}

function snapR(raw: number, step = R_STEP): number {
  const safe = Number.isFinite(raw) ? clamp(raw, R_MIN, R_MAX) : DEFAULT_R;
  const snapped = Math.round(safe / step) * step;
  return clamp(Number(snapped.toFixed(2)), R_MIN, R_MAX);
}

/** 安定計算：|E_0(w) - 1| = |w| */
function absE0Minus1(w: Complex): number {
  return Math.hypot(w.re, w.im);
}

/**
 * 安定計算：|E_1(w) - 1| = |(1 - w)e^w - 1|
 * |w| <= 0.6 では桁落ちを防ぐため exact 級数 -Σ_{m=2}^∞ ((m - 1)/m!) w^m を直接計算する。
 */
export function absE1Minus1(w: Complex): number {
  const r = Math.hypot(w.re, w.im);
  if (r === 0) return 0;
  if (r <= 0.6) {
    let sumRe = 0;
    let sumIm = 0;
    let powRe = w.re * w.re - w.im * w.im;
    let powIm = 2 * w.re * w.im;
    let fact = 2;
    for (let m = 2; m <= 28; m += 1) {
      const coeff = (m - 1) / fact;
      const tRe = coeff * powRe;
      const tIm = coeff * powIm;
      sumRe -= tRe;
      sumIm -= tIm;
      const termMag = Math.hypot(tRe, tIm);
      const sumMag = Math.hypot(sumRe, sumIm);
      if (termMag <= 1e-18 * Math.max(1e-30, sumMag)) {
        break;
      }
      const nextRe = powRe * w.re - powIm * w.im;
      const nextIm = powRe * w.im + powIm * w.re;
      powRe = nextRe;
      powIm = nextIm;
      fact *= m + 1;
    }
    return Math.hypot(sumRe, sumIm);
  }
  const eu = Math.exp(w.re);
  if (!Number.isFinite(eu)) return Number.POSITIVE_INFINITY;
  const cv = Math.cos(w.im);
  const sv = Math.sin(w.im);
  const a = 1 - w.re;
  const b = -w.im;
  const re = eu * (a * cv - b * sv) - 1;
  const im = eu * (a * sv + b * cv);
  return Math.hypot(re, im);
}

/** 安定計算：log|E_0(w)| = log|1 - w|（w = 1 で null） */
function logAbsE0(w: Complex): number | null {
  const dist = Math.hypot(1 - w.re, -w.im);
  if (dist <= ZERO_TOL) return null;
  const r = Math.hypot(w.re, w.im);
  if (r === 0) return 0;
  if (r <= 0.5) {
    return 0.5 * Math.log1p(-2 * w.re + w.re * w.re + w.im * w.im);
  }
  return Math.log(dist);
}

/**
 * 安定計算：log|E_1(w)| = log|1 - w| + Re(w)（w = 1 で null）
 * |w| <= 0.5 では Re(Log(1 - w) + w) = -Σ_{m=2}^∞ Re(w^m)/m で桁落ちを回避する。
 */
export function logAbsE1(w: Complex): number | null {
  const dist = Math.hypot(1 - w.re, -w.im);
  if (dist <= ZERO_TOL) return null;
  const r = Math.hypot(w.re, w.im);
  if (r === 0) return 0;
  if (r <= 0.5) {
    let sum = 0;
    let powRe = w.re * w.re - w.im * w.im;
    let powIm = 2 * w.re * w.im;
    for (let m = 2; m <= 52; m += 1) {
      sum -= powRe / m;
      const mag = Math.hypot(powRe, powIm) / m;
      if (mag <= 1e-18 * Math.max(1e-30, Math.abs(sum))) {
        break;
      }
      const nextRe = powRe * w.re - powIm * w.im;
      const nextIm = powRe * w.im + powIm * w.re;
      powRe = nextRe;
      powIm = nextIm;
    }
    return sum;
  }
  return Math.log(dist) + w.re;
}

/** 安定計算：log|1 - q|（実数 q >= 0 の対称群化因子用、q = 1 で null） */
function logAbsOneMinusReal(q: number): number | null {
  const diff = Math.abs(1 - q);
  if (diff <= ZERO_TOL) return null;
  if (q >= -0.5 && q <= 0.5) {
    return Math.log1p(-q);
  }
  return Math.log(diff);
}

/** 第 n 組の因子ごとの偏差の絶対値和 Σ_{a ∈ G_n} |E_j(z/a) - 1|（z は実数 x） */
function groupDeviationSumAtReal(
  model: ZeroModelId,
  factor: FactorKind,
  n: number,
  x: number
): number {
  const evalDev = factor === 'E0' ? absE0Minus1 : absE1Minus1;
  if (model === 'gamma-inv') {
    return evalDev({ re: -x / n, im: 0 });
  }
  if (model === 'sine') {
    return evalDev({ re: x / n, im: 0 }) + evalDev({ re: -x / n, im: 0 });
  }
  const rn = Math.sqrt(n);
  return (
    evalDev({ re: x / rn, im: 0 }) +
    evalDev({ re: -x / rn, im: 0 }) +
    evalDev({ re: 0, im: -x / rn }) +
    evalDev({ re: 0, im: x / rn })
  );
}

/**
 * 第 n 組の積の対数絶対値 log|∏_{a ∈ G_n} E_j(z/a)|（z は実数 x、真の零点では null）
 * 正弦型では 1 - x^2/n^2、4点組では 1 - x^4/n^2 の群化恒等式を用いて桁落ちなく評価する。
 */
function groupLogAbsAtReal(
  model: ZeroModelId,
  factor: FactorKind,
  n: number,
  x: number
): number | null {
  if (model === 'gamma-inv') {
    if (Math.abs(x + n) <= ZERO_TOL) return null;
    const w: Complex = { re: -x / n, im: 0 };
    return factor === 'E0' ? logAbsE0(w) : logAbsE1(w);
  }
  if (model === 'sine') {
    if (Math.abs(Math.abs(x) - n) <= ZERO_TOL) return null;
    return logAbsOneMinusReal((x * x) / (n * n));
  }
  const rn = Math.sqrt(n);
  if (Math.abs(Math.abs(x) - rn) <= ZERO_TOL) return null;
  const x2 = x * x;
  return logAbsOneMinusReal((x2 * x2) / (n * n));
}

/** 負の実軸上 z = -t（t > 0）における有限積 log|P_N(-t)|（P_N の真の零点で null） */
export function evalLogAbsPNOnNegAxis(
  model: ZeroModelId,
  factor: FactorKind,
  N: number,
  t: number
): number | null {
  if (!Number.isFinite(t) || t < 0) return null;
  let total = 0;
  for (let n = 1; n <= N; n += 1) {
    const term = groupLogAbsAtReal(model, factor, n, -t);
    if (term === null || !Number.isFinite(term)) return null;
    total += term;
  }
  return Number.isFinite(total) ? total : null;
}

/** 固定点 z = 1/2 における n = 1..N の偏差累積和と組単位有限積の推移 */
function buildConvergenceSeries(model: ZeroModelId, N: number): readonly ConvergenceStep[] {
  const steps: ConvergenceStep[] = [];
  let devE0 = 0;
  let devE1 = 0;
  let logE0 = 0;
  let logE1 = 0;
  const x = FIXED_Z.re;

  for (let n = 1; n <= N; n += 1) {
    devE0 += groupDeviationSumAtReal(model, 'E0', n, x);
    devE1 += groupDeviationSumAtReal(model, 'E1', n, x);
    const t0 = groupLogAbsAtReal(model, 'E0', n, x);
    const t1 = groupLogAbsAtReal(model, 'E1', n, x);
    if (t0 !== null) logE0 += t0;
    if (t1 !== null) logE1 += t1;
    steps.push({
      n,
      devSumE0: devE0,
      devSumE1: devE1,
      logProdE0: logE0,
      logProdE1: logE1
    });
  }
  return steps;
}

/**
 * 区間 [R, 2R] 内の隙間中点 r の厳密決定（打切り N と独立に全無限零点列と端点 R, 2R を考慮）。
 * 最近距離 d_min(r) = inf_{k >= 1} |r - |a_k|| も上下端の外側を含めて判定する。
 */
export function evaluateAvoidanceRadius(
  model: ZeroModelId,
  rawR: number
): AvoidanceEvaluation {
  const R = snapR(rawR);
  const R2 = 2 * R;
  const meta = MODELS[model];
  const eps = 1e-11;

  const radiiInInterval: number[] = [];
  let totalZerosUpTo2R = 0;

  if (model === 'gamma-inv' || model === 'sine') {
    const kStart = Math.max(1, Math.ceil(R - eps));
    const kEnd = Math.floor(R2 + eps);
    for (let k = kStart; k <= kEnd; k += 1) {
      if (k >= R - eps && k <= R2 + eps) {
        radiiInInterval.push(k);
      }
    }
    totalZerosUpTo2R = Math.floor(R2 + eps) * meta.groupSize;
  } else {
    const nStart = Math.max(1, Math.ceil(R * R - 1e-9));
    const nEnd = Math.floor(R2 * R2 + 1e-9);
    for (let n = nStart; n <= nEnd; n += 1) {
      const rn = Math.sqrt(n);
      if (rn >= R - eps && rn <= R2 + eps) {
        radiiInInterval.push(rn);
      }
    }
    totalZerosUpTo2R = Math.floor(R2 * R2 + 1e-9) * meta.groupSize;
  }

  const pts: number[] = [R];
  for (const rho of radiiInInterval) {
    if (rho > R + eps && rho < R2 - eps) {
      pts.push(rho);
    }
  }
  pts.push(R2);

  let gapStart = pts[0];
  let gapEnd = pts[1];
  let gapWidth = gapEnd - gapStart;
  for (let i = 1; i < pts.length - 1; i += 1) {
    const w = pts[i + 1] - pts[i];
    if (w > gapWidth + 1e-12) {
      gapWidth = w;
      gapStart = pts[i];
      gapEnd = pts[i + 1];
    }
  }

  const r = 0.5 * (gapStart + gapEnd);

  let nearestZeroRadius: number;
  let nearestZeroDist: number;
  if (model === 'gamma-inv' || model === 'sine') {
    const kLo = Math.max(1, Math.floor(r));
    const kHi = Math.max(1, Math.ceil(r));
    const dLo = Math.abs(r - kLo);
    const dHi = Math.abs(r - kHi);
    if (dLo <= dHi) {
      nearestZeroRadius = kLo;
      nearestZeroDist = dLo;
    } else {
      nearestZeroRadius = kHi;
      nearestZeroDist = dHi;
    }
  } else {
    const nLo = Math.max(1, Math.floor(r * r));
    const nHi = Math.max(1, Math.ceil(r * r));
    const rLo = Math.sqrt(nLo);
    const rHi = Math.sqrt(nHi);
    const dLo = Math.abs(r - rLo);
    const dHi = Math.abs(r - rHi);
    if (dLo <= dHi) {
      nearestZeroRadius = rLo;
      nearestZeroDist = dLo;
    } else {
      nearestZeroRadius = rHi;
      nearestZeroDist = dHi;
    }
  }

  const thresholdRInv2 = 1 / (R * R);

  return {
    R,
    r,
    gapStart,
    gapEnd,
    gapWidth,
    zeroRadiiInInterval: radiiInInterval,
    distinctRadiiInInterval: radiiInInterval.length,
    totalZerosInInterval: radiiInInterval.length * meta.groupSize,
    totalZerosUpTo2R,
    nearestZeroDist,
    nearestZeroRadius,
    thresholdRInv2,
    meetsThresholdNumerically: nearestZeroDist >= thresholdRInv2 - 1e-12,
    isOrderLe1Model: meta.isOrderLe1
  };
}

/** P_N(-t) の真の零点（t = n または t = √n, n = 1..N）のうち [tMin, tMax] に含まれるもの */
function getTrueZerosInWindow(
  model: ZeroModelId,
  N: number,
  tMin: number,
  tMax: number
): number[] {
  const zeros: number[] = [];
  if (model === 'gamma-inv' || model === 'sine') {
    const k0 = Math.max(1, Math.ceil(tMin - 1e-9));
    const k1 = Math.min(N, Math.floor(tMax + 1e-9));
    for (let k = k0; k <= k1; k += 1) {
      zeros.push(k);
    }
  } else {
    const n0 = Math.max(1, Math.ceil(tMin * tMin - 1e-9));
    const n1 = Math.min(N, Math.floor(tMax * tMax + 1e-9));
    for (let n = n0; n <= n1; n += 1) {
      const rn = Math.sqrt(n);
      if (rn >= tMin - 1e-9 && rn <= tMax + 1e-9) {
        zeros.push(rn);
      }
    }
  }
  return zeros;
}

/** 全無限列の零点半径のうち [tMin, tMax] に入り、かつ P_N 未収録（n > N）のもの */
function getTruncatedRadiiInWindow(
  model: ZeroModelId,
  N: number,
  tMin: number,
  tMax: number
): number[] {
  const radii: number[] = [];
  if (model === 'gamma-inv' || model === 'sine') {
    const k0 = Math.max(N + 1, Math.ceil(tMin - 1e-9));
    const k1 = Math.floor(tMax + 1e-9);
    for (let k = k0; k <= k1; k += 1) {
      radii.push(k);
    }
  } else {
    const n0 = Math.max(N + 1, Math.ceil(tMin * tMin - 1e-9));
    const n1 = Math.floor(tMax * tMax + 1e-9);
    for (let n = n0; n <= n1; n += 1) {
      const rn = Math.sqrt(n);
      if (rn >= tMin - 1e-9 && rn <= tMax + 1e-9) {
        radii.push(rn);
      }
    }
  }
  return radii;
}

/**
 * 負の実軸上の log|P_N(-t)| を、真の零点ごとに完全に切断した枝列として構築する。
 * 零点を跨ぐ偽の接続線や非数座標を一切生成しない。
 */
function buildNegAxisBranches(
  model: ZeroModelId,
  factor: FactorKind,
  N: number,
  tMin: number,
  tMax: number,
  rHighlight: number
): {
  branches: Point2D[][];
  trueZeros: number[];
  truncatedRadii: number[];
  finiteSamples: number[];
} {
  const trueZeros = getTrueZerosInWindow(model, N, tMin, tMax);
  const truncatedRadii = getTruncatedRadiiInWindow(model, N, tMin, tMax);

  const cuts: number[] = [tMin];
  for (const z of trueZeros) {
    if (z > tMin + 1e-7 && z < tMax - 1e-7) {
      cuts.push(z);
    }
  }
  cuts.push(tMax);

  const branches: Point2D[][] = [];
  const finiteSamples: number[] = [];
  const nearFracs = [1e-7, 1e-6, 5e-6, 2e-5, 1e-4, 5e-4, 0.002, 0.007, 0.02, 0.055, 0.12];
  const interiorSteps = Math.max(8, Math.min(26, Math.round(220 / Math.max(1, cuts.length - 1))));

  for (let seg = 0; seg < cuts.length - 1; seg += 1) {
    const a = cuts[seg];
    const b = cuts[seg + 1];
    const width = b - a;
    if (width <= 1e-6) continue;

    const leftIsZero = trueZeros.some((z) => Math.abs(z - a) < 1e-6);
    const rightIsZero = trueZeros.some((z) => Math.abs(z - b) < 1e-6);

    const ts: number[] = [];
    if (!leftIsZero) ts.push(a);
    if (!rightIsZero) ts.push(b);

    for (let i = 1; i < interiorSteps; i += 1) {
      ts.push(a + (width * i) / interiorSteps);
    }
    if (leftIsZero) {
      for (const f of nearFracs) {
        ts.push(a + width * f);
      }
    }
    if (rightIsZero) {
      for (const f of nearFracs) {
        ts.push(b - width * f);
      }
    }
    if (rHighlight > a + 1e-6 && rHighlight < b - 1e-6) {
      ts.push(rHighlight);
    }

    ts.sort((u, v) => u - v);

    let current: Point2D[] = [];
    for (let i = 0; i < ts.length; i += 1) {
      if (i > 0 && ts[i] - ts[i - 1] < 1e-9) continue;
      const t = ts[i];
      if (trueZeros.some((z) => Math.abs(z - t) < 1e-10)) {
        if (current.length >= 2) branches.push(current);
        current = [];
        continue;
      }
      const y = evalLogAbsPNOnNegAxis(model, factor, N, t);
      if (y === null || !Number.isFinite(y)) {
        if (current.length >= 2) branches.push(current);
        current = [];
        continue;
      }
      current.push({ x: t, y });
      const farFromLeft = !leftIsZero || t - a >= width * 0.05;
      const farFromRight = !rightIsZero || b - t >= width * 0.05;
      if (farFromLeft && farFromRight) {
        finiteSamples.push(y);
      }
    }
    if (current.length >= 2) {
      branches.push(current);
    }
  }

  return { branches, trueZeros, truncatedRadii, finiteSamples };
}

/** 縦軸上下クリップ付き SVG パス生成（下端への抜け位置も返す） */
function buildClippedBranchPath(
  branches: readonly (readonly Point2D[])[],
  yMin: number,
  yMax: number,
  mapX: (x: number) => number,
  mapY: (y: number) => number
): { pathD: string; bottomExits: number[] } {
  const cmds: string[] = [];
  const rawExits: number[] = [];

  for (const pts of branches) {
    let penDown = false;
    for (let i = 0; i < pts.length - 1; i += 1) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      if (
        !Number.isFinite(p0.x) ||
        !Number.isFinite(p0.y) ||
        !Number.isFinite(p1.x) ||
        !Number.isFinite(p1.y)
      ) {
        penDown = false;
        continue;
      }

      // Liang-Barsky 1D clipping along y ∈ [yMin, yMax]
      const dy = p1.y - p0.y;
      let t0 = 0;
      let t1 = 1;

      if (Math.abs(dy) < 1e-15) {
        if (p0.y < yMin || p0.y > yMax) {
          penDown = false;
          continue;
        }
      } else {
        const tLow = (yMin - p0.y) / dy;
        const tHigh = (yMax - p0.y) / dy;
        const tEnter = Math.min(tLow, tHigh);
        const tExit = Math.max(tLow, tHigh);
        t0 = Math.max(0, tEnter);
        t1 = Math.min(1, tExit);
        if (t0 > t1) {
          penDown = false;
          continue;
        }
      }

      const cx0 = p0.x + t0 * (p1.x - p0.x);
      const cy0 = p0.y + t0 * dy;
      const cx1 = p0.x + t1 * (p1.x - p0.x);
      const cy1 = p0.y + t1 * dy;

      if (p0.y < yMin && p1.y >= yMin) {
        rawExits.push(cx0);
        penDown = false;
      } else if (p0.y >= yMin && p1.y < yMin) {
        rawExits.push(cx1);
      } else if (t0 > 0) {
        penDown = false;
      }

      const sx0 = mapX(cx0);
      const sy0 = mapY(cy0);
      const sx1 = mapX(cx1);
      const sy1 = mapY(cy1);
      if (
        !Number.isFinite(sx0) ||
        !Number.isFinite(sy0) ||
        !Number.isFinite(sx1) ||
        !Number.isFinite(sy1)
      ) {
        penDown = false;
        continue;
      }
      if (!penDown) {
        cmds.push(`M ${sx0.toFixed(2)} ${sy0.toFixed(2)}`);
      }
      cmds.push(`L ${sx1.toFixed(2)} ${sy1.toFixed(2)}`);
      penDown = t1 >= 1 - 1e-12;
    }
  }

  const bottomExits: number[] = [];
  for (const x of rawExits) {
    const px = mapX(x);
    if (Number.isFinite(px) && bottomExits.every((ex) => Math.abs(mapX(ex) - px) >= 9)) {
      bottomExits.push(x);
    }
  }

  return { pathD: cmds.join(' '), bottomExits };
}

/* ============================================================================
 * フォーマット・目盛り・要素幅フック
 * ============================================================================ */

function formatSigned(val: number | null, digits = 4): string {
  if (val === null || !Number.isFinite(val)) return '—';
  const thresh = 0.5 * Math.pow(10, -digits);
  const clean = Math.abs(val) < thresh ? 0 : val;
  const sign = clean < 0 ? '−' : '';
  return `${sign}${Math.abs(clean).toFixed(digits)}`;
}

function formatAxisTick(v: number): string {
  if (!Number.isFinite(v)) return '';
  if (Math.abs(v) < 1e-9) return '0';
  const sign = v < 0 ? '−' : '';
  const av = Math.abs(v);
  if (av >= 100) return `${sign}${Math.round(av)}`;
  if (Math.abs(av - Math.round(av)) < 1e-6) return `${sign}${Math.round(av)}`;
  if (av < 0.1) return `${sign}${av.toFixed(2)}`;
  return `${sign}${av.toFixed(1)}`;
}

function niceTicks(minVal: number, maxVal: number, targetCount: number): number[] {
  const span = maxVal - minVal;
  if (span <= 0 || !Number.isFinite(span)) return [0];
  const roughStep = span / Math.max(2, targetCount - 1);
  const mag = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const norm = roughStep / mag;
  let step: number;
  if (norm <= 1.2) step = 1 * mag;
  else if (norm <= 2.2) step = 2 * mag;
  else if (norm <= 3.5) step = 2.5 * mag;
  else if (norm <= 7) step = 5 * mag;
  else step = 10 * mag;

  const start = Math.ceil(minVal / step - 1e-9) * step;
  const ticks: number[] = [];
  for (let v = start; v <= maxVal + step * 1e-6; v += step) {
    ticks.push(Math.abs(v) < step * 1e-6 ? 0 : Number(v.toFixed(6)));
  }
  return ticks;
}

function filterSpacedTicks(
  ticks: readonly number[],
  mapPos: (v: number) => number,
  minPxGap: number,
  pxMin: number,
  pxMax: number
): number[] {
  const inRange = ticks.filter((v) => {
    const p = mapPos(v);
    return Number.isFinite(p) && p >= pxMin && p <= pxMax;
  });
  const kept: number[] = [];
  const hasZero = inRange.find((v) => Math.abs(v) < 1e-9);
  if (hasZero !== undefined) kept.push(hasZero);
  for (const v of inRange) {
    if (hasZero !== undefined && Math.abs(v) < 1e-9) continue;
    const p = mapPos(v);
    if (kept.every((kv) => Math.abs(mapPos(kv) - p) >= minPxGap)) {
      kept.push(v);
    }
  }
  kept.sort((a, b) => a - b);
  return kept;
}

function useElementWidth(ref: RefObject<HTMLElement>, fallbackWidth: number): number {
  const [width, setWidth] = useState<number>(fallbackWidth);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = (w: number) => {
      if (w > 0) setWidth(w);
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
  }, [ref]);

  return width;
}

/* ============================================================================
 * メインコンポーネント：対話型図解 16.1
 * ============================================================================ */

export function HadamardFigure() {
  const uid = useId();
  const leftWrapRef = useRef<HTMLDivElement>(null);
  const rightWrapRef = useRef<HTMLDivElement>(null);
  const planeSvgRef = useRef<SVGSVGElement>(null);
  const planeDragRef = useRef<PlaneDragSnapshot | null>(null);

  const leftWidth = useElementWidth(leftWrapRef, 360);
  const rightWidth = useElementWidth(rightWrapRef, 360);
  const isLeftCompact = leftWidth < 360;
  const isRightCompact = rightWidth < 360;

  const [model, setModel] = useState<ZeroModelId>(DEFAULT_MODEL);
  const [factor, setFactor] = useState<FactorKind>(DEFAULT_FACTOR);
  const [N, setN] = useState<number>(DEFAULT_N);
  const [R, setR] = useState<number>(DEFAULT_R);
  const [dragLockedR, setDragLockedR] = useState<number | null>(null);
  const [leftTab, setLeftTab] = useState<LeftTabId>('convergence');
  const [rightTab, setRightTab] = useState<RightTabId>('valley');

  const meta = MODELS[model];
  const totalFactors = N * meta.groupSize;
  const maxZeroRadiusInPN = model === 'order2' ? Math.sqrt(N) : N;

  const convSeries = useMemo(() => buildConvergenceSeries(model, N), [model, N]);
  const lastConv = convSeries[convSeries.length - 1];
  const avoidance = useMemo(() => evaluateAvoidanceRadius(model, R), [model, R]);
  const logAbsAtAvoidR = useMemo(
    () => evalLogAbsPNOnNegAxis(model, factor, N, avoidance.r),
    [model, factor, N, avoidance.r]
  );

  /* 1次打消しの実例（|w| <= 1 条件を満たす z = 1/2 の代表因子） */
  const cancelSamples = useMemo<readonly CancelSample[]>(() => {
    const w1 = model === 'gamma-inv' ? { re: -0.5, im: 0 } : { re: 0.5, im: 0 };
    const w1Tex = model === 'gamma-inv' ? 'w_1 = -\\tfrac{1}{2}' : 'w_1 = \\tfrac{1}{2}';
    const rhoN = model === 'order2' ? Math.sqrt(N) : N;
    const wNRe = model === 'gamma-inv' ? -0.5 / rhoN : 0.5 / rhoN;
    const wN = { re: wNRe, im: 0 };
    const wNTex =
      model === 'gamma-inv'
        ? `w_{${N}} = -\\tfrac{1}{${2 * N}}`
        : model === 'sine'
          ? `w_{${N}} = \\tfrac{1}{${2 * N}}`
          : `w_{${N}} = \\tfrac{1}{2\\sqrt{${N}}}`;

    const list: CancelSample[] = [
      {
        label: '第1組',
        wTex: w1Tex,
        absW: Math.hypot(w1.re, w1.im),
        devE0: absE0Minus1(w1),
        devE1: absE1Minus1(w1),
        boundW2: w1.re * w1.re + w1.im * w1.im
      }
    ];
    if (model === 'order2') {
      const wi = { re: 0, im: -0.5 };
      list.push({
        label: '第1組（虚軸）',
        wTex: 'w_{1,i} = -\\tfrac{i}{2}',
        absW: 0.5,
        devE0: absE0Minus1(wi),
        devE1: absE1Minus1(wi),
        boundW2: 0.25
      });
    }
    list.push({
      label: `第${N}組`,
      wTex: wNTex,
      absW: Math.hypot(wN.re, wN.im),
      devE0: absE0Minus1(wN),
      devE1: absE1Minus1(wN),
      boundW2: wN.re * wN.re + wN.im * wN.im
    });
    return list;
  }, [model, N]);

  const clearPlaneDrag = useCallback(() => {
    planeDragRef.current = null;
    setDragLockedR(null);
  }, []);

  useEffect(() => {
    if (rightTab !== 'plane') {
      clearPlaneDrag();
    }
  }, [rightTab, clearPlaneDrag]);

  const handleReset = useCallback(() => {
    clearPlaneDrag();
    setModel(DEFAULT_MODEL);
    setFactor(DEFAULT_FACTOR);
    setN(DEFAULT_N);
    setR(DEFAULT_R);
    setLeftTab('convergence');
    setRightTab('valley');
  }, [clearPlaneDrag]);

  const applyPreset = useCallback(
    (p: PresetItem) => {
      clearPlaneDrag();
      setModel(p.model);
      setFactor(p.factor);
      setN(p.N);
      setR(p.R);
    },
    [clearPlaneDrag]
  );

  const isPresetActive = useCallback(
    (p: PresetItem) =>
      model === p.model && factor === p.factor && N === p.N && Math.abs(R - p.R) < 1e-6,
    [model, factor, N, R]
  );

  /* 左パネル A：z = 1/2 の収束比較（上：因子別偏差累積和 / 下：組単位有限積の対数絶対値） */
  const convGeom = useMemo(() => {
    const dims = isLeftCompact
      ? { W: 300, H: 292, padL: 44, padR: 12, padT: 22, gapY: 32, padB: 32, tickFs: 10, labelFs: 10.5 }
      : { W: 396, H: 326, padL: 50, padR: 16, padT: 22, gapY: 34, padB: 34, tickFs: 11, labelFs: 11.5 };
    const plotW = dims.W - dims.padL - dims.padR;
    const availH = dims.H - dims.padT - dims.gapY - dims.padB;
    const topH = Math.floor(availH * 0.5);
    const botH = availH - topH;
    const topY0 = dims.padT;
    const botY0 = dims.padT + topH + dims.gapY;

    const mapX = (nVal: number) =>
      dims.padL + (N > 1 ? ((nVal - 1) / (N - 1)) * plotW : 0.5 * plotW);

    let devMax = 0.6;
    for (const s of convSeries) {
      if (s.devSumE0 > devMax) devMax = s.devSumE0;
      if (s.devSumE1 > devMax) devMax = s.devSumE1;
    }
    const devYMin = 0;
    const devYMax = devMax * 1.12;
    const mapTopY = (v: number) => topY0 + ((devYMax - v) / (devYMax - devYMin)) * topH;

    let logMin = Number.POSITIVE_INFINITY;
    let logMax = Number.NEGATIVE_INFINITY;
    for (const s of convSeries) {
      logMin = Math.min(logMin, s.logProdE0, s.logProdE1);
      logMax = Math.max(logMax, s.logProdE0, s.logProdE1);
    }
    if (meta.limitAtHalfLogAbs !== null) {
      logMin = Math.min(logMin, meta.limitAtHalfLogAbs);
      logMax = Math.max(logMax, meta.limitAtHalfLogAbs);
    }
    if (!Number.isFinite(logMin) || !Number.isFinite(logMax)) {
      logMin = -1;
      logMax = 1;
    }
    const logSpan = Math.max(0.4, logMax - logMin);
    const botYMin = logMin - logSpan * 0.14;
    const botYMax = logMax + logSpan * 0.14;
    const mapBotY = (v: number) => botY0 + ((botYMax - v) / (botYMax - botYMin)) * botH;

    const xCandidates = niceTicks(1, N, isLeftCompact ? 5 : 6).filter((v) => v >= 1 && v <= N);
    if (!xCandidates.includes(1)) xCandidates.unshift(1);
    if (!xCandidates.includes(N)) xCandidates.push(N);
    const xTicks = filterSpacedTicks(
      xCandidates,
      mapX,
      isLeftCompact ? 34 : 44,
      dims.padL,
      dims.padL + plotW
    );

    const topYTicks = filterSpacedTicks(
      niceTicks(devYMin, devYMax, 4),
      mapTopY,
      22,
      topY0 + 6,
      topY0 + topH - 4
    );
    const botYTicks = filterSpacedTicks(
      niceTicks(botYMin, botYMax, 4),
      mapBotY,
      22,
      botY0 + 6,
      botY0 + botH - 4
    );

    const pathDevE0 = convSeries
      .map((s, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(s.n).toFixed(2)} ${mapTopY(s.devSumE0).toFixed(2)}`)
      .join(' ');
    const pathDevE1 = convSeries
      .map((s, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(s.n).toFixed(2)} ${mapTopY(s.devSumE1).toFixed(2)}`)
      .join(' ');
    const pathLogE0 = convSeries
      .map((s, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(s.n).toFixed(2)} ${mapBotY(s.logProdE0).toFixed(2)}`)
      .join(' ');
    const pathLogE1 = convSeries
      .map((s, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(s.n).toFixed(2)} ${mapBotY(s.logProdE1).toFixed(2)}`)
      .join(' ');

    return {
      dims,
      plotW,
      topH,
      botH,
      topY0,
      botY0,
      mapX,
      mapTopY,
      mapBotY,
      xTicks,
      topYTicks,
      botYTicks,
      pathDevE0,
      pathDevE1,
      pathLogE0,
      pathLogE1
    };
  }, [isLeftCompact, convSeries, N, meta.limitAtHalfLogAbs]);

  /* 左パネル B：1次打消し（|w| <= 1 における |E_0(w) - 1| と |E_1(w) - 1| <= |w|^2） */
  const cancelGeom = useMemo(() => {
    const dims = isLeftCompact
      ? { W: 300, H: 292, padL: 42, padR: 14, padT: 20, padB: 36, tickFs: 10.5, labelFs: 11 }
      : { W: 396, H: 326, padL: 48, padR: 16, padT: 20, padB: 40, tickFs: 11, labelFs: 11.5 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const mapX = (r: number) => dims.padL + r * plotW;
    const mapY = (y: number) => dims.padT + (1.06 - y) / 1.06 * plotH;

    const steps = 80;
    const e0Pts: string[] = [];
    const w2Pts: string[] = [];
    const e1PosPts: string[] = [];
    const e1NegPts: string[] = [];
    const e1ImagPts: string[] = [];

    for (let i = 0; i <= steps; i += 1) {
      const r = i / steps;
      const sx = mapX(r).toFixed(2);
      const cmd = i === 0 ? 'M' : 'L';
      e0Pts.push(`${cmd} ${sx} ${mapY(r).toFixed(2)}`);
      w2Pts.push(`${cmd} ${sx} ${mapY(r * r).toFixed(2)}`);
      e1PosPts.push(`${cmd} ${sx} ${mapY(absE1Minus1({ re: r, im: 0 })).toFixed(2)}`);
      e1NegPts.push(`${cmd} ${sx} ${mapY(absE1Minus1({ re: -r, im: 0 })).toFixed(2)}`);
      e1ImagPts.push(`${cmd} ${sx} ${mapY(absE1Minus1({ re: 0, im: r })).toFixed(2)}`);
    }

    const xTicks = [0, 0.25, 0.5, 0.75, 1.0];
    const yTicks = [0, 0.25, 0.5, 0.75, 1.0];

    return {
      dims,
      plotW,
      plotH,
      mapX,
      mapY,
      xTicks,
      yTicks,
      pathE0: e0Pts.join(' '),
      pathW2: w2Pts.join(' '),
      pathE1Pos: e1PosPts.join(' '),
      pathE1Neg: e1NegPts.join(' '),
      pathE1Imag: e1ImagPts.join(' ')
    };
  }, [isLeftCompact]);

  /* 右パネル A：負の実軸上 z = -t の log|P_N(-t)|（対数的な谷と回避半径 r ∈ [R, 2R]） */
  const valleyGeom = useMemo(() => {
    const dims = isRightCompact
      ? { W: 300, H: 292, padL: 55, padR: 12, padT: 20, padB: 36, tickFs: 10, labelFs: 10.5 }
      : { W: 396, H: 326, padL: 58, padR: 16, padT: 20, padB: 40, tickFs: 11, labelFs: 11.5 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const marginT = Math.max(0.35, 0.1 * R);
    const tMin = Math.max(0.2, Number((R - marginT).toFixed(3)));
    const tMax = Number((2 * R + marginT).toFixed(3));

    const { branches, trueZeros, truncatedRadii, finiteSamples } = buildNegAxisBranches(
      model,
      factor,
      N,
      tMin,
      tMax,
      avoidance.r
    );

    let yMin = -10;
    let yMax = 4;
    if (finiteSamples.length > 0) {
      const sorted = [...finiteSamples].sort((a, b) => a - b);
      const peak = sorted[sorted.length - 1];
      const q25 = sorted[Math.floor(sorted.length * 0.25)];
      const q05 = sorted[Math.floor(sorted.length * 0.05)];
      const anchorHigh =
        logAbsAtAvoidR !== null && Number.isFinite(logAbsAtAvoidR)
          ? Math.max(peak, logAbsAtAvoidR)
          : peak;
      const anchorLow =
        logAbsAtAvoidR !== null && Number.isFinite(logAbsAtAvoidR)
          ? Math.min(q25, logAbsAtAvoidR)
          : q25;

      if (trueZeros.length > 0) {
        const coreSpan = Math.max(4, anchorHigh - anchorLow);
        yMax = anchorHigh + Math.max(1.2, coreSpan * 0.16);
        yMin = Math.min(anchorLow - Math.max(4.5, coreSpan * 0.65), q05 - 1.0);
        // 極端に縦軸が広がって谷が見えなくなるのを防ぐ
        const maxSpan = Math.max(18, coreSpan * 2.4 + 8);
        if (yMax - yMin > maxSpan) {
          yMin = yMax - maxSpan;
        }
        if (logAbsAtAvoidR !== null && Number.isFinite(logAbsAtAvoidR) && logAbsAtAvoidR - 2 < yMin) {
          yMin = logAbsAtAvoidR - 2;
        }
      } else {
        const rawMin = sorted[0];
        const span = Math.max(3, peak - rawMin);
        yMax = peak + span * 0.15;
        yMin = rawMin - span * 0.15;
      }
    }

    const mapX = (t: number) => dims.padL + ((t - tMin) / (tMax - tMin)) * plotW;
    const mapY = (y: number) => dims.padT + ((yMax - y) / (yMax - yMin)) * plotH;

    const xTicks = filterSpacedTicks(
      niceTicks(tMin, tMax, isRightCompact ? 5 : 6),
      mapX,
      isRightCompact ? 38 : 46,
      dims.padL + 6,
      dims.padL + plotW - 6
    );
    const yTicks = filterSpacedTicks(
      niceTicks(yMin, yMax, isRightCompact ? 5 : 6),
      mapY,
      26,
      dims.padT + 8,
      dims.padT + plotH - 8
    );

    const { pathD, bottomExits } = buildClippedBranchPath(branches, yMin, yMax, mapX, mapY);

    return {
      dims,
      plotW,
      plotH,
      tMin,
      tMax,
      yMin,
      yMax,
      mapX,
      mapY,
      xTicks,
      yTicks,
      pathD,
      bottomExits,
      trueZeros,
      truncatedRadii
    };
  }, [isRightCompact, model, factor, N, R, avoidance.r, logAbsAtAvoidR]);

  /* 右パネル B：複素 z 平面（零点配置・評価帯 [R, 2R]・回避円周 |z| = r） */
  const planeViewR = dragLockedR ?? R;
  const planeGeom = useMemo(() => {
    const dims = isRightCompact
      ? { W: 300, H: 292, padL: 40, padR: 12, padT: 18, padB: 36, tickFs: 10.5, labelFs: 11 }
      : { W: 396, H: 326, padL: 46, padR: 16, padT: 18, padB: 40, tickFs: 11, labelFs: 11.5 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const halfSpan = Math.max(3.6, 2 * planeViewR + 0.75);
    const scale = Math.min(plotW, plotH) / (2 * halfSpan);
    const worldHalfX = plotW / (2 * scale);
    const worldHalfY = plotH / (2 * scale);
    const minX = -worldHalfX;
    const maxY = worldHalfY;

    const mapX = (x: number) => dims.padL + (x - minX) * scale;
    const mapY = (y: number) => dims.padT + (maxY - y) * scale;

    const xTicks = filterSpacedTicks(
      niceTicks(-worldHalfX, worldHalfX, isRightCompact ? 5 : 7),
      mapX,
      isRightCompact ? 38 : 44,
      dims.padL + 8,
      dims.padL + plotW - 8
    );
    const yTicks = filterSpacedTicks(
      niceTicks(-worldHalfY, worldHalfY, isRightCompact ? 5 : 7),
      mapY,
      28,
      dims.padT + 8,
      dims.padT + plotH - 8
    );

    const inPNZeros: Complex[] = [];
    const beyondPNZeros: Complex[] = [];

    // 零点は実軸・虚軸上に並ぶため、表示矩形の横・縦半幅（点半径分の余白込み）から必要な組数を算出する
    const padWorld = 4 / scale;
    const boundX = worldHalfX + padWorld;
    const boundY = worldHalfY + padWorld;

    if (model === 'gamma-inv') {
      const maxGroupX = Math.min(500, Math.floor(boundX));
      for (let n = 1; n <= maxGroupX; n += 1) {
        const target = n <= N ? inPNZeros : beyondPNZeros;
        target.push({ re: -n, im: 0 });
      }
    } else if (model === 'sine') {
      const maxGroupX = Math.min(500, Math.floor(boundX));
      for (let n = 1; n <= maxGroupX; n += 1) {
        const target = n <= N ? inPNZeros : beyondPNZeros;
        target.push({ re: n, im: 0 }, { re: -n, im: 0 });
      }
    } else {
      const maxGroupX = Math.min(2000, Math.floor(boundX * boundX));
      const maxGroupY = Math.min(2000, Math.floor(boundY * boundY));
      const maxGroup = Math.max(maxGroupX, maxGroupY);
      for (let n = 1; n <= maxGroup; n += 1) {
        const target = n <= N ? inPNZeros : beyondPNZeros;
        const rn = Math.sqrt(n);
        if (n <= maxGroupX) {
          target.push({ re: rn, im: 0 }, { re: -rn, im: 0 });
        }
        if (n <= maxGroupY) {
          target.push({ re: 0, im: rn }, { re: 0, im: -rn });
        }
      }
    }

    return {
      dims,
      plotW,
      plotH,
      minX,
      maxY,
      scale,
      mapX,
      mapY,
      xTicks,
      yTicks,
      cx: mapX(0),
      cy: mapY(0),
      inPNZeros,
      beyondPNZeros
    };
  }, [isRightCompact, model, N, planeViewR]);

  /* 複素平面のドラッグ操作（押下時の座標変換と目盛りをドラッグ中だけ固定） */
  const applyPointerWithSnapshot = useCallback(
    (snap: PlaneDragSnapshot, clientX: number, clientY: number) => {
      if (snap.rectWidth <= 0 || snap.rectHeight <= 0) return;
      const vx = ((clientX - snap.rectLeft) / snap.rectWidth) * snap.viewW;
      const vy = ((clientY - snap.rectTop) / snap.rectHeight) * snap.viewH;
      const wx = snap.minX + (vx - snap.padL) / snap.scale;
      const wy = snap.maxY - (vy - snap.padT) / snap.scale;
      setR(snapR(Math.hypot(wx, wy), R_STEP));
    },
    []
  );

  const handlePlanePointerDown = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (planeDragRef.current !== null) return;

      const svg = planeSvgRef.current ?? e.currentTarget;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const snap: PlaneDragSnapshot = {
        pointerId: e.pointerId,
        rectLeft: rect.left,
        rectTop: rect.top,
        rectWidth: rect.width,
        rectHeight: rect.height,
        viewW: planeGeom.dims.W,
        viewH: planeGeom.dims.H,
        padL: planeGeom.dims.padL,
        padT: planeGeom.dims.padT,
        minX: planeGeom.minX,
        maxY: planeGeom.maxY,
        scale: planeGeom.scale,
        lastClientX: e.clientX,
        lastClientY: e.clientY
      };
      planeDragRef.current = snap;
      setDragLockedR(R);

      try {
        if (typeof e.currentTarget.setPointerCapture === 'function') {
          e.currentTarget.setPointerCapture(e.pointerId);
        }
      } catch {
        // 合成イベント等でキャプチャ不可の場合は続行
      }

      applyPointerWithSnapshot(snap, e.clientX, e.clientY);
    },
    [R, planeGeom, applyPointerWithSnapshot]
  );

  const handlePlanePointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      const snap = planeDragRef.current;
      if (!snap || snap.pointerId !== e.pointerId) return;
      if (e.clientX === snap.lastClientX && e.clientY === snap.lastClientY) return;
      snap.lastClientX = e.clientX;
      snap.lastClientY = e.clientY;
      applyPointerWithSnapshot(snap, e.clientX, e.clientY);
    },
    [applyPointerWithSnapshot]
  );

  const finishPlaneDrag = useCallback((e: ReactPointerEvent<SVGSVGElement>, releaseCapture: boolean) => {
    const snap = planeDragRef.current;
    if (!snap || snap.pointerId !== e.pointerId) return;
    planeDragRef.current = null;
    setDragLockedR(null);
    if (releaseCapture) {
      try {
        if (
          typeof e.currentTarget.hasPointerCapture === 'function' &&
          e.currentTarget.hasPointerCapture(e.pointerId)
        ) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // すでに解放済みの場合は無視
      }
    }
  }, []);

  const handlePlanePointerUp = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      finishPlaneDrag(e, true);
    },
    [finishPlaneDrag]
  );

  const handlePlaneLostPointerCapture = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      finishPlaneDrag(e, false);
    },
    [finishPlaneDrag]
  );

  const handleRKeyDown = useCallback((e: ReactKeyboardEvent<SVGSVGElement>) => {
    const step = e.shiftKey ? 0.05 : 0.25;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setR((prev) => snapR(prev + step));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setR((prev) => snapR(prev - step));
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      setR((prev) => snapR(prev + 1.0));
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      setR((prev) => snapR(prev - 1.0));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setR(R_MIN);
    } else if (e.key === 'End') {
      e.preventDefault();
      setR(R_MAX);
    }
  }, []);

  const handleNKeyDown = useCallback((e: ReactKeyboardEvent<SVGSVGElement>) => {
    const step = e.shiftKey ? 5 : 1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setN((prev) => snapN(prev + step));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setN((prev) => snapN(prev - step));
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      setN((prev) => snapN(prev + 10));
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      setN((prev) => snapN(prev - 10));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setN(N_MIN);
    } else if (e.key === 'End') {
      e.preventDefault();
      setN(N_MAX);
    }
  }, []);

  const convTopClipId = `${uid}-hf-conv-top`;
  const convBotClipId = `${uid}-hf-conv-bot`;
  const cancelClipId = `${uid}-hf-cancel`;
  const valleyClipId = `${uid}-hf-valley`;
  const planeClipId = `${uid}-hf-plane`;
  const nSliderId = `${uid}-hf-n`;
  const rSliderId = `${uid}-hf-r`;

  const factorAbsConverges = factor === 'E1' && meta.e1FactorAbsConverges;
  const groupedConverges = factor === 'E1' ? true : meta.e0GroupedConverges;

  const statusTone = factorAbsConverges ? 'is-ok' : groupedConverges ? 'is-amber' : 'is-warn';
  const statusLabel = factorAbsConverges
    ? `${meta.shortLabel}・E₁：因子別絶対収束`
    : groupedConverges
      ? `${meta.shortLabel}・${factor === 'E0' ? 'E₀' : 'E₁'}：偏差和発散／組ごとの積は収束`
      : `${meta.shortLabel}・E₀：偏差和・部分積列とも発散`;

  const selectedDevSum = factor === 'E0' ? lastConv.devSumE0 : lastConv.devSumE1;
  const otherDevSum = factor === 'E0' ? lastConv.devSumE1 : lastConv.devSumE0;
  const selectedLogProd = factor === 'E0' ? lastConv.logProdE0 : lastConv.logProdE1;
  const otherLogProd = factor === 'E0' ? lastConv.logProdE1 : lastConv.logProdE0;

  return (
    <section
      className="hf-fig"
      aria-label="対話型図解 16.1：一次標準因子 E_1(w) とアダマール標準積の収束・下界挙動"
    >
      <div className="hf-head">
        <h4 className="hf-title">
          対話型図解 16.1：一次標準因子 <MathInline tex="E_1(w)" /> とアダマール標準積の収束・下界挙動
        </h4>
        <p className="hf-sub">
          単純因子 <MathInline tex="E_0(w) = 1 - w" /> と一次標準因子{' '}
          <MathInline tex="E_1(w) = (1 - w)e^w" /> を比べながら、3 種類の零点モデルで「因子ごとの偏差の絶対値の累積和{' '}
          <MathInline tex="\sum\lvert E_j(z/a) - 1\rvert" />」と「組単位の有限積の対数絶対値{' '}
          <MathInline tex="\log\lvert P_N(z)\rvert" />」の違い、および区間{' '}
          <MathInline tex="[R, 2R]" /> における零点回避半径 <MathInline tex="r" /> と負の実軸上の対数的な谷を観察します（打ち切り{' '}
          <MathInline tex="N" /> は各 <MathInline tex="n" /> の<strong>組単位</strong>です）。
        </p>
      </div>

      {/* 上部プリセット・状態バー */}
      <div className="hf-toolbar">
        <div className="hf-toolbar-top">
          <span className="hf-toolbar-label">代表設定（すぐ試せる比較）</span>
          <div className="hf-toolbar-actions">
            <span className={`hf-status-pill ${statusTone}`}>{statusLabel}</span>
            <button type="button" className="hf-chip-btn is-reset" onClick={handleReset}>
              初期値へ戻す
            </button>
          </div>
        </div>
        <div className="hf-btn-row" role="group" aria-label="アダマール標準積の代表プリセット">
          {PRESETS.map((preset) => {
            const active = isPresetActive(preset);
            return (
              <button
                key={preset.id}
                type="button"
                className={`hf-chip-btn${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 上段 2 パネル */}
      <div className="hf-panels-grid">
        {/* 左パネル：収束比較（z = 1/2） / 1次打消し（|w| <= 1） */}
        <div className="hf-plot-card">
          <div className="hf-plot-head">
            <span className="hf-plot-heading">
              {leftTab === 'convergence' ? (
                <>
                  固定点 <MathInline tex="z = \tfrac{1}{2}" /> での偏差和と有限積
                </>
              ) : (
                <>
                  1 次打消し（<MathInline tex="\lvert w\rvert \le 1" />）の比較
                </>
              )}
            </span>
            <div className="hf-segmented" role="group" aria-label="左グラフの表示切替">
              <button
                type="button"
                className={`hf-segmented-btn${leftTab === 'convergence' ? ' is-active' : ''}`}
                aria-pressed={leftTab === 'convergence'}
                onClick={() => setLeftTab('convergence')}
              >
                収束比較
              </button>
              <button
                type="button"
                className={`hf-segmented-btn${leftTab === 'cancel' ? ' is-active' : ''}`}
                aria-pressed={leftTab === 'cancel'}
                onClick={() => setLeftTab('cancel')}
              >
                1次打消し
              </button>
            </div>
          </div>

          <div ref={leftWrapRef} className="hf-svg-wrap">
            {leftTab === 'convergence' ? (
              <svg
                className="hf-svg"
                viewBox={`0 0 ${convGeom.dims.W} ${convGeom.dims.H}`}
                tabIndex={0}
                role="application"
                aria-label={`固定点 z = 1/2 における ${meta.title} の組数 n = 1 から ${N} までの比較グラフ。上段は因子ごとの偏差の絶対値の累積和、下段は組単位の有限積の対数絶対値です。矢印キーで組数 N を変更できます。`}
                onKeyDown={handleNKeyDown}
              >
                <defs>
                  <clipPath id={convTopClipId}>
                    <rect
                      x={convGeom.dims.padL}
                      y={convGeom.topY0}
                      width={convGeom.plotW}
                      height={convGeom.topH}
                    />
                  </clipPath>
                  <clipPath id={convBotClipId}>
                    <rect
                      x={convGeom.dims.padL}
                      y={convGeom.botY0}
                      width={convGeom.plotW}
                      height={convGeom.botH}
                    />
                  </clipPath>
                </defs>

                {/* 上段小見出し */}
                <text
                  x={convGeom.dims.padL}
                  y={convGeom.topY0 - 7}
                  fontSize={convGeom.dims.labelFs - 0.5}
                  fontWeight="700"
                  fill="var(--text-main)"
                >
                  上：因子別偏差の累積和 Σ|Eⱼ(z/a) − 1|
                </text>

                {/* 上段プロット背景 */}
                <rect
                  x={convGeom.dims.padL}
                  y={convGeom.topY0}
                  width={convGeom.plotW}
                  height={convGeom.topH}
                  fill="var(--bg-sub)"
                />

                {/* 下段小見出し */}
                <text
                  x={convGeom.dims.padL}
                  y={convGeom.botY0 - 7}
                  fontSize={convGeom.dims.labelFs - 0.5}
                  fontWeight="700"
                  fill="var(--text-main)"
                >
                  下：組単位の部分積の対数 log|Pₙ(1/2)|
                </text>

                {/* 下段プロット背景 */}
                <rect
                  x={convGeom.dims.padL}
                  y={convGeom.botY0}
                  width={convGeom.plotW}
                  height={convGeom.botH}
                  fill="var(--bg-sub)"
                />

                {/* 共通 X 格子・目盛り */}
                {convGeom.xTicks.map((xv) => {
                  const px = convGeom.mapX(xv);
                  return (
                    <g key={`cx-${xv}`}>
                      <line
                        x1={px}
                        y1={convGeom.topY0}
                        x2={px}
                        y2={convGeom.topY0 + convGeom.topH}
                        stroke="var(--hf-grid)"
                        strokeWidth="1"
                      />
                      <line
                        x1={px}
                        y1={convGeom.botY0}
                        x2={px}
                        y2={convGeom.botY0 + convGeom.botH}
                        stroke="var(--hf-grid)"
                        strokeWidth="1"
                      />
                      <text
                        x={px}
                        y={convGeom.botY0 + convGeom.botH + 14}
                        textAnchor="middle"
                        fontSize={convGeom.dims.tickFs}
                        className="hf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {Math.round(xv)}
                      </text>
                    </g>
                  );
                })}

                {/* 上段 Y 目盛り */}
                {convGeom.topYTicks.map((yv) => {
                  const py = convGeom.mapTopY(yv);
                  return (
                    <g key={`cty-${yv}`}>
                      <line
                        x1={convGeom.dims.padL}
                        y1={py}
                        x2={convGeom.dims.padL + convGeom.plotW}
                        y2={py}
                        stroke={yv === 0 ? 'var(--hf-axis)' : 'var(--hf-grid)'}
                        strokeWidth={yv === 0 ? '1.1' : '1'}
                      />
                      <text
                        x={convGeom.dims.padL - 6}
                        y={py + 3.5}
                        textAnchor="end"
                        fontSize={convGeom.dims.tickFs}
                        className="hf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(yv)}
                      </text>
                    </g>
                  );
                })}

                {/* 下段 Y 目盛り */}
                {convGeom.botYTicks.map((yv) => {
                  const py = convGeom.mapBotY(yv);
                  return (
                    <g key={`cby-${yv}`}>
                      <line
                        x1={convGeom.dims.padL}
                        y1={py}
                        x2={convGeom.dims.padL + convGeom.plotW}
                        y2={py}
                        stroke={yv === 0 ? 'var(--hf-axis)' : 'var(--hf-grid)'}
                        strokeWidth={yv === 0 ? '1.1' : '1'}
                      />
                      <text
                        x={convGeom.dims.padL - 6}
                        y={py + 3.5}
                        textAnchor="end"
                        fontSize={convGeom.dims.tickFs}
                        className="hf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(yv)}
                      </text>
                    </g>
                  );
                })}

                {/* 上段曲線（偏差累積和） */}
                <g clipPath={`url(#${convTopClipId})`}>
                  <path
                    d={convGeom.pathDevE0}
                    fill="none"
                    stroke="var(--hf-rose)"
                    strokeWidth={factor === 'E0' ? '2.4' : '1.6'}
                    strokeDasharray={factor === 'E0' ? undefined : '5,3'}
                    opacity={factor === 'E0' ? '1' : '0.8'}
                  />
                  <path
                    d={convGeom.pathDevE1}
                    fill="none"
                    stroke="var(--hf-secondary)"
                    strokeWidth={factor === 'E1' ? '2.4' : '1.6'}
                    strokeDasharray={factor === 'E1' ? undefined : '5,3'}
                    opacity={factor === 'E1' ? '1' : '0.8'}
                  />
                  <circle
                    cx={convGeom.mapX(N)}
                    cy={convGeom.mapTopY(selectedDevSum)}
                    r="4"
                    fill={factor === 'E0' ? 'var(--hf-rose)' : 'var(--hf-secondary)'}
                    stroke="var(--bg-main)"
                    strokeWidth="1.4"
                  />
                </g>

                {/* 下段曲線（組単位有限積の対数絶対値） */}
                <g clipPath={`url(#${convBotClipId})`}>
                  {meta.limitAtHalfLogAbs !== null && (
                    <line
                      x1={convGeom.dims.padL}
                      y1={convGeom.mapBotY(meta.limitAtHalfLogAbs)}
                      x2={convGeom.dims.padL + convGeom.plotW}
                      y2={convGeom.mapBotY(meta.limitAtHalfLogAbs)}
                      stroke="var(--hf-muted)"
                      strokeWidth="1.4"
                      strokeDasharray="3,3"
                    />
                  )}
                  <path
                    d={convGeom.pathLogE0}
                    fill="none"
                    stroke="var(--hf-rose)"
                    strokeWidth={factor === 'E0' ? '2.4' : '1.6'}
                    strokeDasharray={factor === 'E0' ? undefined : '5,3'}
                    opacity={factor === 'E0' ? '1' : '0.8'}
                  />
                  <path
                    d={convGeom.pathLogE1}
                    fill="none"
                    stroke="var(--hf-secondary)"
                    strokeWidth={factor === 'E1' ? '2.4' : '1.6'}
                    strokeDasharray={
                      model !== 'gamma-inv'
                        ? '6,3'
                        : factor === 'E1'
                          ? undefined
                          : '5,3'
                    }
                    opacity={factor === 'E1' ? '1' : '0.85'}
                  />
                  <circle
                    cx={convGeom.mapX(N)}
                    cy={convGeom.mapBotY(selectedLogProd)}
                    r="4"
                    fill={factor === 'E0' ? 'var(--hf-rose)' : 'var(--hf-secondary)'}
                    stroke="var(--bg-main)"
                    strokeWidth="1.4"
                  />
                </g>

                {/* 外枠と横軸名 */}
                <rect
                  x={convGeom.dims.padL}
                  y={convGeom.topY0}
                  width={convGeom.plotW}
                  height={convGeom.topH}
                  fill="none"
                  stroke="var(--text-sub)"
                  strokeWidth="1.1"
                />
                <rect
                  x={convGeom.dims.padL}
                  y={convGeom.botY0}
                  width={convGeom.plotW}
                  height={convGeom.botH}
                  fill="none"
                  stroke="var(--text-sub)"
                  strokeWidth="1.1"
                />
                <text
                  x={convGeom.dims.padL + convGeom.plotW * 0.5}
                  y={convGeom.dims.H - 4}
                  textAnchor="middle"
                  fontSize={convGeom.dims.labelFs}
                  className="hf-svg-math"
                  fill="var(--text-sub)"
                >
                  組数 n（1 組 = {meta.groupSize} 因子）
                </text>
              </svg>
            ) : (
              <svg
                className="hf-svg"
                viewBox={`0 0 ${cancelGeom.dims.W} ${cancelGeom.dims.H}`}
                role="img"
                aria-label="絶対値 |w| が 1 以下の範囲における |E_0(w) - 1| = |w|、上界 |w|^2、および |E_1(w) - 1| の比較グラフ。"
              >
                <defs>
                  <clipPath id={cancelClipId}>
                    <rect
                      x={cancelGeom.dims.padL}
                      y={cancelGeom.dims.padT}
                      width={cancelGeom.plotW}
                      height={cancelGeom.plotH}
                    />
                  </clipPath>
                </defs>

                <rect
                  x={cancelGeom.dims.padL}
                  y={cancelGeom.dims.padT}
                  width={cancelGeom.plotW}
                  height={cancelGeom.plotH}
                  fill="var(--bg-sub)"
                />

                {cancelGeom.xTicks.map((xv) => {
                  const px = cancelGeom.mapX(xv);
                  return (
                    <g key={`kx-${xv}`}>
                      <line
                        x1={px}
                        y1={cancelGeom.dims.padT}
                        x2={px}
                        y2={cancelGeom.dims.padT + cancelGeom.plotH}
                        stroke={xv === 0 ? 'var(--hf-axis)' : 'var(--hf-grid)'}
                        strokeWidth={xv === 0 ? '1.1' : '1'}
                      />
                      <text
                        x={px}
                        y={cancelGeom.dims.padT + cancelGeom.plotH + 15}
                        textAnchor="middle"
                        fontSize={cancelGeom.dims.tickFs}
                        className="hf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {xv === 0 || xv === 1 ? String(xv) : xv.toFixed(2)}
                      </text>
                    </g>
                  );
                })}

                {cancelGeom.yTicks.map((yv) => {
                  const py = cancelGeom.mapY(yv);
                  return (
                    <g key={`ky-${yv}`}>
                      <line
                        x1={cancelGeom.dims.padL}
                        y1={py}
                        x2={cancelGeom.dims.padL + cancelGeom.plotW}
                        y2={py}
                        stroke={yv === 0 ? 'var(--hf-axis)' : 'var(--hf-grid)'}
                        strokeWidth={yv === 0 ? '1.1' : '1'}
                      />
                      <text
                        x={cancelGeom.dims.padL - 6}
                        y={py + 4}
                        textAnchor="end"
                        fontSize={cancelGeom.dims.tickFs}
                        className="hf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {yv === 0 || yv === 1 ? String(yv) : yv.toFixed(2)}
                      </text>
                    </g>
                  );
                })}

                <g clipPath={`url(#${cancelClipId})`}>
                  {/* |E_0(w) - 1| = |w| */}
                  <path
                    d={cancelGeom.pathE0}
                    fill="none"
                    stroke="var(--hf-rose)"
                    strokeWidth="2"
                    strokeDasharray="6,4"
                  />
                  {/* 上界 |w|^2（|w| <= 1） */}
                  <path
                    d={cancelGeom.pathW2}
                    fill="none"
                    stroke="var(--hf-amber)"
                    strokeWidth="1.9"
                    strokeDasharray="3,3"
                  />
                  {/* |E_1(r) - 1|（正の実数） */}
                  <path
                    d={cancelGeom.pathE1Pos}
                    fill="none"
                    stroke="var(--hf-secondary)"
                    strokeWidth="2.4"
                  />
                  {/* |E_1(-r) - 1|（負の実数） */}
                  <path
                    d={cancelGeom.pathE1Neg}
                    fill="none"
                    stroke="var(--hf-primary)"
                    strokeWidth="2"
                  />
                  {/* |E_1(ir) - 1|（純虚数） */}
                  <path
                    d={cancelGeom.pathE1Imag}
                    fill="none"
                    stroke="var(--hf-muted)"
                    strokeWidth="1.6"
                    strokeDasharray="4,2"
                  />

                  {/* 現在モデル z = 1/2 の第1組・第N組のサンプル点 */}
                  {cancelSamples.map((s) => (
                    <g key={s.label}>
                      <circle
                        cx={cancelGeom.mapX(s.absW)}
                        cy={cancelGeom.mapY(s.devE0)}
                        r="3.8"
                        fill="var(--bg-main)"
                        stroke="var(--hf-rose)"
                        strokeWidth="1.8"
                      />
                      <circle
                        cx={cancelGeom.mapX(s.absW)}
                        cy={cancelGeom.mapY(s.devE1)}
                        r="4.2"
                        fill="var(--hf-secondary)"
                        stroke="var(--bg-main)"
                        strokeWidth="1.3"
                      />
                    </g>
                  ))}
                </g>

                <rect
                  x={cancelGeom.dims.padL}
                  y={cancelGeom.dims.padT}
                  width={cancelGeom.plotW}
                  height={cancelGeom.plotH}
                  fill="none"
                  stroke="var(--text-sub)"
                  strokeWidth="1.1"
                />
                <text
                  x={cancelGeom.dims.padL + cancelGeom.plotW * 0.5}
                  y={cancelGeom.dims.H - 4}
                  textAnchor="middle"
                  fontSize={cancelGeom.dims.labelFs}
                  className="hf-svg-math"
                  fill="var(--text-sub)"
                >
                  |w|（範囲 |w| ≤ 1）
                </text>
                <text
                  x={12}
                  y={cancelGeom.dims.padT + cancelGeom.plotH * 0.5}
                  textAnchor="middle"
                  fontSize={cancelGeom.dims.labelFs}
                  className="hf-svg-math"
                  fill="var(--text-sub)"
                  transform={`rotate(-90 12 ${cancelGeom.dims.padT + cancelGeom.plotH * 0.5})`}
                >
                  |Eⱼ(w) − 1|
                </text>
              </svg>
            )}
          </div>

          <p
            className={`hf-mini-hint${
              leftTab === 'cancel'
                ? ' is-info'
                : factorAbsConverges
                  ? ' is-ok'
                  : groupedConverges
                    ? ''
                    : ' is-warn'
            }`}
          >
            {leftTab === 'cancel' ? (
              <>
                <MathInline tex="\lvert w\rvert \le 1" /> に限れば <MathInline tex="\lvert E_1(w) - 1\rvert \le \lvert w\rvert^2" />（補題 16.2 (3)）がすべての偏角で成り立ち、<MathInline tex="w \to 0" /> で <MathInline tex="\lvert E_0(w) - 1\rvert = \lvert w\rvert" /> より速く 2 次で 0 へ潰れます。<MathInline tex="\lvert w\rvert > 1" /> では一般には成り立ちません（例：<MathInline tex="w = 2" /> で <MathInline tex="\lvert E_1(2) - 1\rvert = e^2 + 1 \approx 8.39 > 4" />）。
              </>
            ) : model === 'gamma-inv' ? (
              <>
                <MathInline tex="1/\Gamma" /> 型では <MathInline tex="N \to \infty" /> で <MathInline tex="E_0" /> の偏差の絶対値和も部分積列 <MathInline tex="P_N(1/2)" />（および <MathInline tex="\log\lvert P_N(1/2)\rvert" />）も発散しますが、<MathInline tex="E_1" /> では 1 次打消しにより偏差の絶対値和が収束し、部分積列の対数絶対値 <MathInline tex="\log\lvert P_N(1/2)\rvert" /> も極限 <MathInline tex="\log\lvert P(1/2)\rvert \approx -0.1678" /> へ収束します。
              </>
            ) : model === 'sine' ? (
              <>
                正弦型（<MathInline tex="\pm n" />）では <MathInline tex="E_0" /> の<strong>因子別偏差の絶対値和</strong>は <MathInline tex="N \to \infty" /> で発散しますが、<MathInline tex="\pm n" /> を組にすると <MathInline tex="1 - z^2/n^2" /> となり、<strong>組単位の部分積列</strong>の対数絶対値 <MathInline tex="\log\lvert P_N(1/2)\rvert" /> は <MathInline tex="E_0,\ E_1" /> ともに一致して <MathInline tex="\log(2/\pi) \approx -0.4516" /> へ収束します。
              </>
            ) : (
              <>
                4 点組（位数 2）では <MathInline tex="E_1(w) - 1 = -w^2/2 + O(\lvert w\rvert^3)" /> より <MathInline tex="z = 1/2" /> で 1 因子当たり <MathInline tex="\sim 1/(8n)" />（各組 <MathInline tex="\sim 1/(2n)" />）となるため、<strong><MathInline tex="E_1" /> でも因子別偏差の絶対値和が対数的に発散</strong>します（<MathInline tex="E_0" /> は各組 <MathInline tex="2/\sqrt{n}" /> でより速く増大）。一方、4 点群化した組単位の部分積列の対数絶対値 <MathInline tex="\log\lvert P_N(1/2)\rvert" /> は組ごとの積が <MathInline tex="1 - z^4/n^2" /> となるため <MathInline tex="N \to \infty" /> で <MathInline tex="E_0,\ E_1" /> ともに <MathInline tex="\log(2\sqrt{2}/\pi) \approx -0.1050" /> へ収束します。
              </>
            )}
          </p>

          <div className="hf-legend" aria-label="左グラフの凡例">
            {leftTab === 'convergence' ? (
              <>
                <span className="hf-legend-item">
                  <span
                    className={factor === 'E1' ? 'hf-swatch-line' : 'hf-swatch-dashed'}
                    style={
                      factor === 'E1'
                        ? { backgroundColor: 'var(--hf-secondary)' }
                        : { color: 'var(--hf-secondary)' }
                    }
                    aria-hidden="true"
                  />
                  <span><MathInline tex="E_1" /> 因子（{factor === 'E1' ? '選択中' : '比較用'}）</span>
                </span>
                <span className="hf-legend-item">
                  <span
                    className={factor === 'E0' ? 'hf-swatch-line' : 'hf-swatch-dashed'}
                    style={
                      factor === 'E0'
                        ? { backgroundColor: 'var(--hf-rose)' }
                        : { color: 'var(--hf-rose)' }
                    }
                    aria-hidden="true"
                  />
                  <span><MathInline tex="E_0" /> 因子（{factor === 'E0' ? '選択中' : '比較用'}）</span>
                </span>
                {meta.limitAtHalfLogAbs !== null && (
                  <span className="hf-legend-item">
                    <span className="hf-swatch-dotted" style={{ color: 'var(--hf-muted)' }} aria-hidden="true" />
                    <span>
                      {model === 'gamma-inv'
                        ? 'E₁ 部分積列の対数絶対値の極限'
                        : '組単位部分積列の対数絶対値の極限（E₀, E₁ 共通）'}
                    </span>
                  </span>
                )}
              </>
            ) : (
              <>
                <span className="hf-legend-item">
                  <span className="hf-swatch-dashed" style={{ color: 'var(--hf-rose)' }} aria-hidden="true" />
                  <span><MathInline tex="\lvert E_0(w) - 1\rvert = \lvert w\rvert" /></span>
                </span>
                <span className="hf-legend-item">
                  <span className="hf-swatch-dotted" style={{ color: 'var(--hf-amber)' }} aria-hidden="true" />
                  <span>上界 <MathInline tex="\lvert w\rvert^2" />（<MathInline tex="\lvert w\rvert \le 1" />）</span>
                </span>
                <span className="hf-legend-item">
                  <span className="hf-swatch-line" style={{ backgroundColor: 'var(--hf-secondary)' }} aria-hidden="true" />
                  <span><MathInline tex="\lvert E_1(+\lvert w\rvert) - 1\rvert" /></span>
                </span>
                <span className="hf-legend-item">
                  <span className="hf-swatch-line" style={{ backgroundColor: 'var(--hf-primary)' }} aria-hidden="true" />
                  <span><MathInline tex="\lvert E_1(-\lvert w\rvert) - 1\rvert" /></span>
                </span>
                <span className="hf-legend-item">
                  <span className="hf-swatch-dashed" style={{ color: 'var(--hf-muted)' }} aria-hidden="true" />
                  <span><MathInline tex="\lvert E_1(i\lvert w\rvert) - 1\rvert" /></span>
                </span>
              </>
            )}
          </div>
        </div>

        {/* 右パネル：負の実軸の谷と回避半径（log|P_N(-t)|） / 複素 z 平面 */}
        <div className="hf-plot-card">
          <div className="hf-plot-head">
            <span className="hf-plot-heading">
              {rightTab === 'valley' ? (
                <>
                  負の実軸 <MathInline tex="\log\lvert P_N(-t)\rvert" /> と回避半径 <MathInline tex="r" />
                </>
              ) : (
                <>
                  複素 <MathInline tex="z" /> 平面：区間 <MathInline tex="[R, 2R]" /> と円周 <MathInline tex="\lvert z\rvert = r" />
                </>
              )}
            </span>
            <div className="hf-segmented" role="group" aria-label="右グラフの表示切替">
              <button
                type="button"
                className={`hf-segmented-btn${rightTab === 'valley' ? ' is-active' : ''}`}
                aria-pressed={rightTab === 'valley'}
                onClick={() => setRightTab('valley')}
              >
                負の実軸の谷
              </button>
              <button
                type="button"
                className={`hf-segmented-btn${rightTab === 'plane' ? ' is-active' : ''}`}
                aria-pressed={rightTab === 'plane'}
                onClick={() => setRightTab('plane')}
              >
                複素 z 平面
              </button>
            </div>
          </div>

          <div ref={rightWrapRef} className="hf-svg-wrap">
            {rightTab === 'valley' ? (
              <svg
                className="hf-svg"
                viewBox={`0 0 ${valleyGeom.dims.W} ${valleyGeom.dims.H}`}
                tabIndex={0}
                role="application"
                aria-label={`負の実軸 z = -t 上における有限積 log|P_N(-t)| のグラフ。評価区間 [${avoidance.R.toFixed(2)}, ${(2 * avoidance.R).toFixed(2)}] における全零点半径の最大隙間の中点は r = ${avoidance.r.toFixed(4)}、全零点への最近距離は ${avoidance.nearestZeroDist.toFixed(4)} です。矢印キーで半径 R を変更できます。`}
                onKeyDown={handleRKeyDown}
              >
                <defs>
                  <clipPath id={valleyClipId}>
                    <rect
                      x={valleyGeom.dims.padL}
                      y={valleyGeom.dims.padT}
                      width={valleyGeom.plotW}
                      height={valleyGeom.plotH}
                    />
                  </clipPath>
                </defs>

                <rect
                  x={valleyGeom.dims.padL}
                  y={valleyGeom.dims.padT}
                  width={valleyGeom.plotW}
                  height={valleyGeom.plotH}
                  fill="var(--bg-sub)"
                />

                {/* 格子・目盛り */}
                {valleyGeom.xTicks.map((xv) => {
                  const px = valleyGeom.mapX(xv);
                  return (
                    <g key={`vx-${xv}`}>
                      <line
                        x1={px}
                        y1={valleyGeom.dims.padT}
                        x2={px}
                        y2={valleyGeom.dims.padT + valleyGeom.plotH}
                        stroke="var(--hf-grid)"
                        strokeWidth="1"
                      />
                      <text
                        x={px}
                        y={valleyGeom.dims.padT + valleyGeom.plotH + 15}
                        textAnchor="middle"
                        fontSize={valleyGeom.dims.tickFs}
                        className="hf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(xv)}
                      </text>
                    </g>
                  );
                })}

                {valleyGeom.yTicks.map((yv) => {
                  const py = valleyGeom.mapY(yv);
                  return (
                    <g key={`vy-${yv}`}>
                      <line
                        x1={valleyGeom.dims.padL}
                        y1={py}
                        x2={valleyGeom.dims.padL + valleyGeom.plotW}
                        y2={py}
                        stroke={yv === 0 ? 'var(--hf-axis)' : 'var(--hf-grid)'}
                        strokeWidth={yv === 0 ? '1.1' : '1'}
                      />
                      <text
                        x={valleyGeom.dims.padL - 6}
                        y={py + 4}
                        textAnchor="end"
                        fontSize={valleyGeom.dims.tickFs}
                        className="hf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(yv)}
                      </text>
                    </g>
                  );
                })}

                <g clipPath={`url(#${valleyClipId})`}>
                  {/* 評価区間 [R, 2R] の背景帯 */}
                  <rect
                    x={valleyGeom.mapX(avoidance.R)}
                    y={valleyGeom.dims.padT}
                    width={Math.max(0, valleyGeom.mapX(2 * avoidance.R) - valleyGeom.mapX(avoidance.R))}
                    height={valleyGeom.plotH}
                    fill="var(--hf-primary-soft)"
                  />

                  {/* 最大隙間 [gapStart, gapEnd] のハイライト帯 */}
                  <rect
                    x={valleyGeom.mapX(avoidance.gapStart)}
                    y={valleyGeom.dims.padT}
                    width={Math.max(0, valleyGeom.mapX(avoidance.gapEnd) - valleyGeom.mapX(avoidance.gapStart))}
                    height={valleyGeom.plotH}
                    fill="var(--hf-secondary-soft)"
                  />

                  {/* 区間端点 R, 2R */}
                  <line
                    x1={valleyGeom.mapX(avoidance.R)}
                    y1={valleyGeom.dims.padT}
                    x2={valleyGeom.mapX(avoidance.R)}
                    y2={valleyGeom.dims.padT + valleyGeom.plotH}
                    stroke="var(--hf-primary)"
                    strokeWidth="1.3"
                    strokeDasharray="4,3"
                  />
                  <line
                    x1={valleyGeom.mapX(2 * avoidance.R)}
                    y1={valleyGeom.dims.padT}
                    x2={valleyGeom.mapX(2 * avoidance.R)}
                    y2={valleyGeom.dims.padT + valleyGeom.plotH}
                    stroke="var(--hf-primary)"
                    strokeWidth="1.3"
                    strokeDasharray="4,3"
                  />

                  {/* P_N の真の零点位置（t = n または √n）の縦漸近ガイド */}
                  {valleyGeom.trueZeros.map((tz) => {
                    const zx = valleyGeom.mapX(tz);
                    return (
                      <line
                        key={`tz-${tz.toFixed(5)}`}
                        x1={zx}
                        y1={valleyGeom.dims.padT}
                        x2={zx}
                        y2={valleyGeom.dims.padT + valleyGeom.plotH}
                        stroke="var(--hf-warn)"
                        strokeWidth="1"
                        strokeDasharray="2,3"
                        opacity="0.65"
                      />
                    );
                  })}

                  {/* P_N 未収録（n > N）の全無限列零点半径の上部ティック */}
                  {valleyGeom.truncatedRadii.map((tr) => {
                    const tx = valleyGeom.mapX(tr);
                    return (
                      <line
                        key={`tr-${tr.toFixed(5)}`}
                        x1={tx}
                        y1={valleyGeom.dims.padT}
                        x2={tx}
                        y2={valleyGeom.dims.padT + 9}
                        stroke="var(--hf-muted)"
                        strokeWidth="1.3"
                        opacity="0.85"
                      />
                    );
                  })}

                  {/* log|P_N(-t)| 曲線（真の零点で切断済み） */}
                  {valleyGeom.pathD && (
                    <path
                      d={valleyGeom.pathD}
                      fill="none"
                      stroke="var(--hf-primary)"
                      strokeWidth="2.1"
                    />
                  )}

                  {/* 下端クリップ（対数の谷 −∞）の下向き三角マーカー */}
                  {valleyGeom.bottomExits.map((ex, idx) => {
                    const px = valleyGeom.mapX(ex);
                    const py = valleyGeom.dims.padT + valleyGeom.plotH - 2;
                    return (
                      <polygon
                        key={`vex-${idx}`}
                        points={`${px.toFixed(1)},${py.toFixed(1)} ${(px - 4).toFixed(1)},${(py - 6.5).toFixed(1)} ${(px + 4).toFixed(1)},${(py - 6.5).toFixed(1)}`}
                        fill="var(--hf-warn)"
                      />
                    );
                  })}

                  {/* 回避半径 t = r の縦線と点 */}
                  <line
                    x1={valleyGeom.mapX(avoidance.r)}
                    y1={valleyGeom.dims.padT}
                    x2={valleyGeom.mapX(avoidance.r)}
                    y2={valleyGeom.dims.padT + valleyGeom.plotH}
                    stroke="var(--hf-secondary)"
                    strokeWidth="1.9"
                  />
                  {logAbsAtAvoidR !== null &&
                    Number.isFinite(logAbsAtAvoidR) &&
                    logAbsAtAvoidR >= valleyGeom.yMin &&
                    logAbsAtAvoidR <= valleyGeom.yMax && (
                      <circle
                        cx={valleyGeom.mapX(avoidance.r)}
                        cy={valleyGeom.mapY(logAbsAtAvoidR)}
                        r="4.8"
                        fill="var(--hf-secondary)"
                        stroke="var(--bg-main)"
                        strokeWidth="1.6"
                      />
                    )}
                </g>

                <rect
                  x={valleyGeom.dims.padL}
                  y={valleyGeom.dims.padT}
                  width={valleyGeom.plotW}
                  height={valleyGeom.plotH}
                  fill="none"
                  stroke="var(--text-sub)"
                  strokeWidth="1.1"
                />

                {/* 上部ラベル：R, r, 2R */}
                <text
                  x={clamp(valleyGeom.mapX(avoidance.R), valleyGeom.dims.padL + 10, valleyGeom.dims.padL + valleyGeom.plotW - 22)}
                  y={valleyGeom.dims.padT - 5}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  className="hf-svg-math"
                  fill="var(--hf-primary)"
                >
                  R
                </text>
                <text
                  x={clamp(valleyGeom.mapX(2 * avoidance.R), valleyGeom.dims.padL + 20, valleyGeom.dims.padL + valleyGeom.plotW - 10)}
                  y={valleyGeom.dims.padT - 5}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  className="hf-svg-math"
                  fill="var(--hf-primary)"
                >
                  2R
                </text>
                {Math.abs(valleyGeom.mapX(avoidance.r) - valleyGeom.mapX(avoidance.R)) > 16 &&
                  Math.abs(valleyGeom.mapX(avoidance.r) - valleyGeom.mapX(2 * avoidance.R)) > 16 && (
                    <text
                      x={valleyGeom.mapX(avoidance.r)}
                      y={valleyGeom.dims.padT - 5}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      className="hf-svg-math"
                      fill="var(--hf-secondary)"
                    >
                      r
                    </text>
                  )}

                <text
                  x={valleyGeom.dims.padL + valleyGeom.plotW * 0.5}
                  y={valleyGeom.dims.H - 4}
                  textAnchor="middle"
                  fontSize={valleyGeom.dims.labelFs}
                  className="hf-svg-math"
                  fill="var(--text-sub)"
                >
                  負の実軸 z = −t の位置 t
                </text>
                <text
                  x={isRightCompact ? 11 : 12}
                  y={valleyGeom.dims.padT + valleyGeom.plotH * 0.5}
                  textAnchor="middle"
                  fontSize={valleyGeom.dims.labelFs}
                  className="hf-svg-math"
                  fill="var(--text-sub)"
                  transform={`rotate(-90 ${isRightCompact ? 11 : 12} ${valleyGeom.dims.padT + valleyGeom.plotH * 0.5})`}
                >
                  log |Pₙ(−t)|
                </text>
              </svg>
            ) : (
              <svg
                ref={planeSvgRef}
                className="hf-svg is-interactive"
                viewBox={`0 0 ${planeGeom.dims.W} ${planeGeom.dims.H}`}
                tabIndex={0}
                role="application"
                aria-label={`複素 z 平面上の零点配置と評価帯 [${avoidance.R.toFixed(2)}, ${(2 * avoidance.R).toFixed(2)}]、回避円周 |z| = ${avoidance.r.toFixed(4)}。ドラッグまたは矢印キーで半径 R を変更できます。`}
                onPointerDown={handlePlanePointerDown}
                onPointerMove={handlePlanePointerMove}
                onPointerUp={handlePlanePointerUp}
                onPointerCancel={handlePlanePointerUp}
                onLostPointerCapture={handlePlaneLostPointerCapture}
                onKeyDown={handleRKeyDown}
              >
                <defs>
                  <clipPath id={planeClipId}>
                    <rect
                      x={planeGeom.dims.padL}
                      y={planeGeom.dims.padT}
                      width={planeGeom.plotW}
                      height={planeGeom.plotH}
                    />
                  </clipPath>
                </defs>

                <rect
                  x={planeGeom.dims.padL}
                  y={planeGeom.dims.padT}
                  width={planeGeom.plotW}
                  height={planeGeom.plotH}
                  fill="var(--bg-sub)"
                />

                {planeGeom.xTicks.map((xv) => {
                  const px = planeGeom.mapX(xv);
                  return (
                    <g key={`px-${xv}`}>
                      <line
                        x1={px}
                        y1={planeGeom.dims.padT}
                        x2={px}
                        y2={planeGeom.dims.padT + planeGeom.plotH}
                        stroke={xv === 0 ? 'var(--hf-axis)' : 'var(--hf-grid)'}
                        strokeWidth={xv === 0 ? '1.1' : '1'}
                      />
                      <text
                        x={px}
                        y={planeGeom.dims.padT + planeGeom.plotH + 15}
                        textAnchor="middle"
                        fontSize={planeGeom.dims.tickFs}
                        className="hf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(xv)}
                      </text>
                    </g>
                  );
                })}

                {planeGeom.yTicks.map((yv) => {
                  const py = planeGeom.mapY(yv);
                  return (
                    <g key={`py-${yv}`}>
                      <line
                        x1={planeGeom.dims.padL}
                        y1={py}
                        x2={planeGeom.dims.padL + planeGeom.plotW}
                        y2={py}
                        stroke={yv === 0 ? 'var(--hf-axis)' : 'var(--hf-grid)'}
                        strokeWidth={yv === 0 ? '1.1' : '1'}
                      />
                      <text
                        x={planeGeom.dims.padL - 6}
                        y={py + 4}
                        textAnchor="end"
                        fontSize={planeGeom.dims.tickFs}
                        className="hf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(yv)}
                      </text>
                    </g>
                  );
                })}

                <g clipPath={`url(#${planeClipId})`}>
                  {/* アニュラス R <= |z| <= 2R */}
                  <circle
                    cx={planeGeom.cx}
                    cy={planeGeom.cy}
                    r={2 * avoidance.R * planeGeom.scale}
                    fill="var(--hf-primary-soft)"
                    stroke="var(--hf-primary)"
                    strokeWidth="1.2"
                    strokeDasharray="4,3"
                  />
                  <circle
                    cx={planeGeom.cx}
                    cy={planeGeom.cy}
                    r={avoidance.R * planeGeom.scale}
                    fill="var(--bg-sub)"
                    stroke="var(--hf-primary)"
                    strokeWidth="1.2"
                    strokeDasharray="4,3"
                  />

                  {/* 回避円周 |z| = r */}
                  <circle
                    cx={planeGeom.cx}
                    cy={planeGeom.cy}
                    r={avoidance.r * planeGeom.scale}
                    fill="none"
                    stroke="var(--hf-secondary)"
                    strokeWidth="2.2"
                  />

                  {/* 負の実軸の評価線分 [-2R, -R] */}
                  <line
                    x1={planeGeom.mapX(-2 * avoidance.R)}
                    y1={planeGeom.cy}
                    x2={planeGeom.mapX(-avoidance.R)}
                    y2={planeGeom.cy}
                    stroke="var(--hf-amber)"
                    strokeWidth="2.4"
                    opacity="0.7"
                  />

                  {/* P_N 未収録の全無限列零点（薄いリング） */}
                  {planeGeom.beyondPNZeros.map((z, idx) => (
                    <circle
                      key={`bz-${idx}`}
                      cx={planeGeom.mapX(z.re)}
                      cy={planeGeom.mapY(z.im)}
                      r="2.4"
                      fill="var(--bg-main)"
                      stroke="var(--hf-muted)"
                      strokeWidth="1.1"
                      opacity="0.8"
                    />
                  ))}

                  {/* P_N に含まれる零点（塗り潰し丸） */}
                  {planeGeom.inPNZeros.map((z, idx) => (
                    <circle
                      key={`iz-${idx}`}
                      cx={planeGeom.mapX(z.re)}
                      cy={planeGeom.mapY(z.im)}
                      r={model === 'order2' && N > 25 ? '2.4' : '3.1'}
                      fill="var(--hf-rose)"
                      stroke="var(--bg-main)"
                      strokeWidth="0.8"
                    />
                  ))}

                  {/* 固定比較点 z = 1/2 */}
                  <rect
                    x={planeGeom.mapX(0.5) - 3.5}
                    y={planeGeom.cy - 3.5}
                    width="7"
                    height="7"
                    fill="var(--hf-amber)"
                    stroke="var(--bg-main)"
                    strokeWidth="1.2"
                  />
                </g>

                <rect
                  x={planeGeom.dims.padL}
                  y={planeGeom.dims.padT}
                  width={planeGeom.plotW}
                  height={planeGeom.plotH}
                  fill="none"
                  stroke="var(--text-sub)"
                  strokeWidth="1.1"
                />
                <text
                  x={planeGeom.dims.padL + planeGeom.plotW * 0.5}
                  y={planeGeom.dims.H - 4}
                  textAnchor="middle"
                  fontSize={planeGeom.dims.labelFs}
                  className="hf-svg-math"
                  fill="var(--text-sub)"
                >
                  Re(z)（ドラッグ／矢印キーで R 調整）
                </text>
                <text
                  x={12}
                  y={planeGeom.dims.padT + planeGeom.plotH * 0.5}
                  textAnchor="middle"
                  fontSize={planeGeom.dims.labelFs}
                  className="hf-svg-math"
                  fill="var(--text-sub)"
                  transform={`rotate(-90 12 ${planeGeom.dims.padT + planeGeom.plotH * 0.5})`}
                >
                  Im(z)
                </text>
              </svg>
            )}
          </div>

          <p
            className={`hf-mini-hint${
              !avoidance.isOrderLe1Model
                ? avoidance.meetsThresholdNumerically
                  ? ''
                  : ' is-warn'
                : ' is-info'
            }`}
          >
            {rightTab === 'valley' ? (
              <>
                真の零点（{model === 'order2' ? <MathInline tex="t = \sqrt{n}" /> : <MathInline tex="t = n" />}）では <MathInline tex="\log\lvert P_N(-t)\rvert \to -\infty" /> のため線を切断しています。
                {valleyGeom.truncatedRadii.length > 0 && (
                  <>
                    {' '}
                    現在の <MathInline tex="P_N" />（第 <MathInline tex={`N = ${N}`} /> 組まで・最大零点半径 <MathInline tex={maxZeroRadiusInPN.toFixed(2)} />）に未収録な <MathInline tex="n > N" /> の全零点列の半径は上端目盛りで示し、回避半径 <MathInline tex="r" /> は <MathInline tex="N" /> と独立に全零点列から決定しています。
                  </>
                )}
                {!avoidance.isOrderLe1Model && !avoidance.meetsThresholdNumerically && (
                  <>
                    {' '}
                    現在の位数 2 モデル・<MathInline tex={`R = ${avoidance.R.toFixed(2)}`} /> では最近距離 <MathInline tex={avoidance.nearestZeroDist.toFixed(4)} /> が <MathInline tex={`R^{-2} = ${avoidance.thresholdRInv2.toFixed(4)}`} /> を下回ります。
                  </>
                )}
              </>
            ) : (
              <>
                水色の円環が <MathInline tex="R \le \lvert z\rvert \le 2R" />、緑の実線円が最大隙間の中点円周 <MathInline tex={`\\lvert z\\rvert = r \\approx ${avoidance.r.toFixed(3)}`} />、橙の四角が固定比較点 <MathInline tex="z = 1/2" /> です。ドラッグまたは矢印キーで <MathInline tex="R" /> を変更できます。
              </>
            )}
          </p>

          <div className="hf-legend" aria-label="右グラフの凡例">
            {rightTab === 'valley' ? (
              <>
                <span className="hf-legend-item">
                  <span className="hf-swatch-line" style={{ backgroundColor: 'var(--hf-primary)' }} aria-hidden="true" />
                  <span><MathInline tex="\log\lvert P_N(-t)\rvert" /></span>
                </span>
                <span className="hf-legend-item">
                  <span className="hf-swatch-line" style={{ backgroundColor: 'var(--hf-secondary)' }} aria-hidden="true" />
                  <span>回避半径 <MathInline tex="r" /></span>
                </span>
                <span className="hf-legend-item">
                  <span className="hf-swatch-band" aria-hidden="true" />
                  <span>区間 <MathInline tex="[R, 2R]" /></span>
                </span>
                <span className="hf-legend-item">
                  <span className="hf-swatch-tri" style={{ color: 'var(--hf-warn)' }} aria-hidden="true">▼</span>
                  <span>真の零点の谷（<MathInline tex="-\infty" />・切断）</span>
                </span>
              </>
            ) : (
              <>
                <span className="hf-legend-item">
                  <span className="hf-swatch-line" style={{ backgroundColor: 'var(--hf-secondary)' }} aria-hidden="true" />
                  <span>回避円周 <MathInline tex="\lvert z\rvert = r" /></span>
                </span>
                <span className="hf-legend-item">
                  <span className="hf-swatch-dot" style={{ backgroundColor: 'var(--hf-rose)' }} aria-hidden="true" />
                  <span><MathInline tex="P_N" /> の零点（<MathInline tex="n \le N" />）</span>
                </span>
                <span className="hf-legend-item">
                  <span className="hf-swatch-ring" style={{ color: 'var(--hf-muted)' }} aria-hidden="true" />
                  <span>全列の零点（<MathInline tex="n > N" />）</span>
                </span>
                <span className="hf-legend-item">
                  <span className="hf-swatch-band" aria-hidden="true" />
                  <span>評価円環 <MathInline tex="[R, 2R]" /></span>
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 下段 2 列（左：パラメータ操作 / 右：数値読み取りと理論保証の区別） */}
      <div className="hf-bottom-grid">
        {/* 操作カード */}
        <div className="hf-card">
          <h5 className="hf-card-title">パラメータ操作とモデル仕様</h5>

          <div className="hf-control-block">
            <div className="hf-control-label">
              <span>零点モデル（3 種）</span>
              <span className="hf-mono">{meta.orderLabel}・1 組 {meta.groupSize} 個</span>
            </div>
            <div className="hf-segmented" role="group" aria-label="零点モデルの選択">
              {MODEL_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`hf-segmented-btn${model === id ? ' is-active' : ''}`}
                  aria-pressed={model === id}
                  onClick={() => setModel(id)}
                >
                  {MODELS[id].shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="hf-control-block">
            <div className="hf-control-label">
              <span>標準因子タイプ</span>
              <span className="hf-mono">{factor === 'E0' ? 'E₀(w) = 1 − w' : 'E₁(w) = (1 − w)e^w'}</span>
            </div>
            <div className="hf-segmented" role="group" aria-label="標準因子タイプの切替">
              <button
                type="button"
                className={`hf-segmented-btn${factor === 'E0' ? ' is-active' : ''}`}
                aria-pressed={factor === 'E0'}
                onClick={() => setFactor('E0')}
              >
                E₀(w) = 1 − w
              </button>
              <button
                type="button"
                className={`hf-segmented-btn${factor === 'E1' ? ' is-active' : ''}`}
                aria-pressed={factor === 'E1'}
                onClick={() => setFactor('E1')}
              >
                E₁(w) = (1 − w)e^w
              </button>
            </div>
          </div>

          <div className="hf-control-block">
            <label htmlFor={nSliderId} className="hf-control-label">
              <span>打ち切り組数 <MathInline tex="N" />（各 <MathInline tex="n" /> の組単位）</span>
              <span className="hf-mono">
                N = {N} 組（因子 {totalFactors} 個）
              </span>
            </label>
            <input
              id={nSliderId}
              type="range"
              className="hf-slider"
              min={N_MIN}
              max={N_MAX}
              step={1}
              value={N}
              onChange={(e) => setN(snapN(Number(e.target.value)))}
            />
            <div className="hf-btn-row" role="group" aria-label="打ち切り組数 N のクイック選択">
              {QUICK_NS.map((qn) => (
                <button
                  key={qn}
                  type="button"
                  className={`hf-chip-btn is-sm${N === qn ? ' is-active' : ''}`}
                  aria-pressed={N === qn}
                  onClick={() => setN(qn)}
                >
                  N = {qn}
                </button>
              ))}
            </div>
          </div>

          <div className="hf-control-block">
            <label htmlFor={rSliderId} className="hf-control-label">
              <span>評価半径 <MathInline tex="R" />（区間 <MathInline tex="[R, 2R]" />）</span>
              <span className="hf-mono">
                R = {avoidance.R.toFixed(2)}（[{avoidance.R.toFixed(2)}, {(2 * avoidance.R).toFixed(2)}]）
              </span>
            </label>
            <input
              id={rSliderId}
              type="range"
              className="hf-slider"
              min={R_MIN}
              max={R_MAX}
              step={R_STEP}
              value={avoidance.R}
              onChange={(e) => setR(snapR(Number(e.target.value)))}
            />
            <div className="hf-btn-row" role="group" aria-label="評価半径 R のクイック選択">
              {QUICK_RS.map((qr) => (
                <button
                  key={qr}
                  type="button"
                  className={`hf-chip-btn is-sm${Math.abs(avoidance.R - qr) < 1e-6 ? ' is-active' : ''}`}
                  aria-pressed={Math.abs(avoidance.R - qr) < 1e-6}
                  onClick={() => setR(qr)}
                >
                  {qr.toFixed(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="hf-formula-box">
            <div className="hf-formula-label">
              選択中のモデル（{meta.title}・{factor === 'E0' ? 'j = 0' : 'j = 1'}）
            </div>
            <div className="hf-formula-body">
              <MathInline tex={meta.zerosTex} />
              <br />
              <MathInline tex={meta.groupedProductTex} />
            </div>
            <p className="hf-formula-note">
              {model === 'gamma-inv' ? (
                <>
                  各組 <MathInline tex="n" /> に零点 <MathInline tex="-n" /> が 1 個。指数因子が相殺しないため、<MathInline tex="E_0" /> と <MathInline tex="E_1" /> で部分積列 <MathInline tex="P_N(z)" /> の挙動が大きく異なります。
                </>
              ) : model === 'sine' ? (
                <>
                  各組 <MathInline tex="n" /> に <MathInline tex="\pm n" /> の 2 個の零点。組内で指数因子どうしが打ち消し合い <MathInline tex="e^{z/n}e^{-z/n} = 1" /> となるため、組単位の有限積は <MathInline tex="E_0,\ E_1" /> ともに <MathInline tex="\prod_{n=1}^N (1 - z^2/n^2)" /> に一致します。
                </>
              ) : (
                <>
                  各組 <MathInline tex="n" /> に <MathInline tex="\pm\sqrt{n},\ \pm i\sqrt{n}" /> の 4 点組。組内で指数の和が <MathInline tex="0" /> で指数因子の積が <MathInline tex="1" /> になるため、4 点ずつ組にした部分積列は <MathInline tex="E_0,\ E_1" /> ともに <MathInline tex="\prod_{n=1}^N (1 - z^4/n^2)" /> に一致し <MathInline tex="N \to \infty" /> で収束します（一方、固定した <MathInline tex="z \neq 0" /> に対する因子別の偏差の絶対値和は <MathInline tex="E_1" /> でも発散します）。
                </>
              )}
            </p>
          </div>
        </div>

        {/* 数値読み取り・比較カード */}
        <div className="hf-card">
          <h5 className="hf-card-title">数値読み取りと理論の区別</h5>

          <div className="hf-subhead">
            <span>固定点 <MathInline tex="z = \tfrac{1}{2}" /> での収束比較（{N} 組・{totalFactors} 因子）</span>
            <span className={`hf-kind-tag ${factorAbsConverges ? 'is-ok' : groupedConverges ? 'is-amber' : 'is-warn'}`}>
              {factorAbsConverges
                ? '因子別絶対収束'
                : groupedConverges
                  ? '偏差和発散・組ごとの積は収束'
                  : '偏差和・部分積列とも発散'}
            </span>
          </div>

          <dl className="hf-readout-list">
            <div className="hf-readout-row">
              <dt className="hf-readout-key">
                1 次打消しの実例（<MathInline tex="\lvert w\rvert \le 1" />・第 1 組／第 {N} 組）
              </dt>
              <dd className="hf-readout-val is-secondary">
                {formatSigned(cancelSamples[0].devE1, 5)} / {formatSigned(cancelSamples[cancelSamples.length - 1].devE1, 6)}
              </dd>
              <dd className="hf-readout-sub">
                第 1 組（<MathInline tex={cancelSamples[0].wTex} />）：
                <MathInline tex="\lvert E_0 - 1\rvert" /> = <span className="hf-mono">{cancelSamples[0].devE0.toFixed(5)}</span>、
                <MathInline tex="\lvert E_1 - 1\rvert" /> = <span className="hf-mono">{cancelSamples[0].devE1.toFixed(5)}</span>{' '}
                ≤ <MathInline tex="\lvert w\rvert^2" /> = <span className="hf-mono">{cancelSamples[0].boundW2.toFixed(5)}</span>。第 {N} 組（
                <MathInline tex={`\\lvert w_{${N}}\\rvert = ${cancelSamples[cancelSamples.length - 1].absW.toFixed(4)}`} />）：
                <MathInline tex="\lvert E_0 - 1\rvert" /> = <span className="hf-mono">{cancelSamples[cancelSamples.length - 1].devE0.toFixed(5)}</span> vs{' '}
                <MathInline tex="\lvert E_1 - 1\rvert" /> = <span className="hf-mono">{cancelSamples[cancelSamples.length - 1].devE1.toFixed(6)}</span>
              </dd>
            </div>

            <div className="hf-readout-row is-highlight">
              <dt className="hf-readout-key">
                因子別偏差の累積和 <MathInline tex="\sum \lvert E_j(\frac{1}{2a}) - 1\rvert" />（選択：{factor === 'E0' ? 'E₀' : 'E₁'}）
              </dt>
              <dd className={`hf-readout-val ${factorAbsConverges ? 'is-secondary' : 'is-warn'}`}>
                {formatSigned(selectedDevSum, 5)}
              </dd>
              <dd className="hf-readout-sub">
                比較（{factor === 'E0' ? 'E₁' : 'E₀'}）：<span className="hf-mono">{formatSigned(otherDevSum, 5)}</span>
                {model === 'order2' ? (
                  <>
                    （位数 2 モデルでは <MathInline tex="E_1(w) - 1 = -w^2/2 + O(\lvert w\rvert^3)" /> より <MathInline tex="z = 1/2" /> で 1 因子当たり <MathInline tex="\sim 1/(8n)" /> となり <MathInline tex="E_1" /> の偏差和は対数発散、<MathInline tex="E_0" /> は各組 <MathInline tex="2/\sqrt{n}" /> でより速く増大）
                  </>
                ) : (
                  <>
                    （この図の位数 1 の 2 例では <MathInline tex="N \to \infty" /> で <MathInline tex="E_0" /> の偏差和は発散、<MathInline tex="E_1" /> の偏差和は収束）
                  </>
                )}
              </dd>
            </div>

            <div className="hf-readout-row">
              <dt className="hf-readout-key">
                組単位の部分積の対数絶対値 <MathInline tex="\log\lvert P_N(\tfrac{1}{2})\rvert" />（選択：{factor === 'E0' ? 'E₀' : 'E₁'}）
              </dt>
              <dd className={`hf-readout-val ${groupedConverges ? 'is-primary' : 'is-warn'}`}>
                {formatSigned(selectedLogProd, 5)}
              </dd>
              <dd className="hf-readout-sub">
                比較（{factor === 'E0' ? 'E₁' : 'E₀'}）：<span className="hf-mono">{formatSigned(otherLogProd, 5)}</span>
                {model === 'gamma-inv' && factor === 'E0' ? (
                  <>
                    （<MathInline tex="N \to \infty" /> で <MathInline tex="E_0" /> の部分積列 <MathInline tex="P_N(\tfrac{1}{2})" />・<MathInline tex="\log\lvert P_N(\tfrac{1}{2})\rvert" /> ともに <MathInline tex="+\infty" /> へ発散）
                  </>
                ) : (
                  <>
                    ・<MathInline tex="N \to \infty" /> での{model === 'gamma-inv' ? ' E₁ 部分積列の対数絶対値の極限' : '組単位部分積列の対数絶対値の極限'}{' '}
                    <MathInline tex={meta.limitAtHalfFormulaTex} /> ≈{' '}
                    <span className="hf-mono">{formatSigned(meta.limitAtHalfLogAbs, 5)}</span>
                  </>
                )}
              </dd>
            </div>
          </dl>

          <div className="hf-subhead">
            <span>区間 <MathInline tex="[R, 2R]" /> の回避半径 <MathInline tex="r" /> と最近距離</span>
            <span className="hf-kind-tag is-info">全零点列（N 非依存）</span>
          </div>

          <dl className="hf-readout-list">
            <div className="hf-readout-row">
              <dt className="hf-readout-key">
                最大隙間と中点半径 <MathInline tex="r \in [R, 2R]" />
              </dt>
              <dd className="hf-readout-val is-secondary">
                r = {avoidance.r.toFixed(4)}
              </dd>
              <dd className="hf-readout-sub">
                隙間 [{avoidance.gapStart.toFixed(4)}, {avoidance.gapEnd.toFixed(4)}]（幅{' '}
                <span className="hf-mono">{avoidance.gapWidth.toFixed(4)}</span>）・区間内の全零点{' '}
                <span className="hf-mono">{avoidance.totalZerosInInterval}</span> 個（異なる半径{' '}
                <span className="hf-mono">{avoidance.distinctRadiiInInterval}</span> 個、
                <MathInline tex="\lvert a\rvert \le 2R" /> 計{' '}
                <span className="hf-mono">{avoidance.totalZerosUpTo2R}</span> 個）
              </dd>
            </div>

            <div className="hf-readout-row is-highlight">
              <dt className="hf-readout-key">
                全零点列への最近距離 <MathInline tex="d_{\min}(r)" /> vs <MathInline tex="R^{-2}" />
              </dt>
              <dd
                className={`hf-readout-val ${
                  avoidance.meetsThresholdNumerically ? 'is-secondary' : 'is-warn'
                }`}
              >
                {avoidance.nearestZeroDist.toFixed(4)}{' '}
                {avoidance.meetsThresholdNumerically ? '≥' : '<'}{' '}
                {avoidance.thresholdRInv2.toFixed(4)}
              </dd>
              <dd className="hf-readout-sub">
                最近零点半径 <MathInline tex={`\\rho_{\\text{near}} = ${avoidance.nearestZeroRadius.toFixed(4)}`} />（区間上下端の外側も含めて判定）。
                {avoidance.isOrderLe1Model
                  ? '定理 16.1 の R⁻² 下界保証は位数 1 以下かつ十分大きい R で成立（小さい R では無条件保証ではない）。'
                  : '位数 2 モデルでは定理 16.1 のステップ 2 保証の対象外（数値観察と証明を区別）。'}
              </dd>
            </div>

            <div className="hf-readout-row">
              <dt className="hf-readout-key">
                回避点 <MathInline tex="z = -r" /> での値 <MathInline tex="\log\lvert P_N(-r)\rvert" />
              </dt>
              <dd className="hf-readout-val is-primary">
                {formatSigned(logAbsAtAvoidR, 4)}
              </dd>
              <dd className="hf-readout-sub">
                現在の <MathInline tex="P_N" />（第 <MathInline tex={`N = ${N}`} /> 組まで）の最大零点半径は{' '}
                <span className="hf-mono">{maxZeroRadiusInPN.toFixed(3)}</span>
                {avoidance.r > maxZeroRadiusInPN ? (
                  <>（<MathInline tex="n > N" /> の零点は有限積 <MathInline tex="P_N" /> に未収録）</>
                ) : (
                  '（真の零点の対数谷から離れた有限値）'
                )}
              </dd>
            </div>
          </dl>

          {/* 動的解説ボックス */}
          <div
            className={`hf-insight-box${
              !factorAbsConverges ? (groupedConverges ? ' is-amber' : ' is-warn') : ''
            }`}
          >
            {model === 'gamma-inv' && factor === 'E1' ? (
              <>
                <strong>1/Γ 型 × <MathInline tex="E_1" />（定理 16.1 の標準状況）：</strong>
                <MathInline tex="\sum \lvert a_n\rvert^{-1} = \sum 1/n = \infty" /> でも、任意のコンパクト集合 <MathInline tex="\lvert z\rvert \le M" /> 上では <MathInline tex="n \ge \max(1, M)" /> で <MathInline tex="\lvert -z/n\rvert \le 1" /> となり、1 次打消し <MathInline tex="\lvert E_1(w) - 1\rvert \le \lvert w\rvert^2" />（<MathInline tex="\lvert w\rvert \le 1" />）から尾部の各項が <MathInline tex="\lvert E_1(-z/n) - 1\rvert \le M^2/n^2" /> で抑えられ <MathInline tex="\sum M^2/n^2 < \infty" /> となるため、標準積は絶対・広義一様収束します。
              </>
            ) : model === 'gamma-inv' && factor === 'E0' ? (
              <>
                <strong>1/Γ 型 × <MathInline tex="E_0" />（指数調整なしの破綻）：</strong>
                零点が負の実軸の片側だけに並ぶため 1 次項が相殺せず、<MathInline tex="z = 1/2" /> では <MathInline tex="N \to \infty" /> で因子別偏差の絶対値和 <MathInline tex="\sum_{n=1}^{N} \frac{1}{2n}" /> も部分積列 <MathInline tex="P_N(\tfrac{1}{2}) = \prod_{n=1}^{N} (1 + \frac{1}{2n})" />（および対数絶対値 <MathInline tex="\log\lvert P_N(\tfrac{1}{2})\rvert" />）もともに <MathInline tex="+\infty" /> へ発散します。
              </>
            ) : model === 'sine' && factor === 'E0' ? (
              <>
                <strong>正弦型 × <MathInline tex="E_0" />（偏差和の発散と組にした部分積の収束の違い）：</strong>
                固定された <MathInline tex="z \neq 0" /> に対し、因子ごとの偏差の絶対値和 <MathInline tex="\sum_{n=1}^{N} (\lvert \frac{z}{n}\rvert + \lvert -\frac{z}{n}\rvert) = 2\lvert z\rvert H_N" /> は <MathInline tex="N \to \infty" /> で発散し絶対収束しません。しかし <MathInline tex="\pm n" /> を組で掛けると <MathInline tex="1 - z^2/n^2" /> となるため、組単位の部分積列 <MathInline tex="P_N(z)" /> は <MathInline tex="N \to \infty" /> で <MathInline tex="\sin(\pi z)/(\pi z)" /> へ収束します（固定比較点 <MathInline tex="z = 1/2" /> では対数絶対値が <MathInline tex="\log(2/\pi)" /> へ収束。位数 1 以下で対称な組に頼らず因子ごとの絶対収束を保証するには <MathInline tex="E_1" /> を使えます）。
              </>
            ) : model === 'sine' && factor === 'E1' ? (
              <>
                <strong>正弦型 × <MathInline tex="E_1" />（対称な組での一致と絶対収束）：</strong>
                <MathInline tex="E_1" /> により因子ごとの偏差の絶対値和も収束し、標準積は絶対収束します（並べ替えても極限が変わらない）。各組 <MathInline tex="\pm n" /> では指数因子どうしが打ち消し合い <MathInline tex="e^{z/n}e^{-z/n} = 1" /> となるため、各 <MathInline tex="N" /> での組単位の部分積 <MathInline tex="P_N(z)" /> の値は <MathInline tex="E_0" /> と一致します。
              </>
            ) : (
              <>
                <strong>位数 2 の 4 点組（<MathInline tex="\pm\sqrt{n},\ \pm i\sqrt{n}" />）：</strong>
                <MathInline tex="E_1(w) - 1 = -w^2/2 + O(\lvert w\rvert^3)" /> より <MathInline tex="z = 1/2" /> では 1 因子当たり <MathInline tex="\sim 1/(8n)" />（各組 <MathInline tex="\sim 1/(2n)" />）となるため、<strong><MathInline tex="E_1" /> でも因子別偏差の絶対値和は <MathInline tex="N \to \infty" /> で対数的に発散</strong>します（<MathInline tex="E_0" /> は各組 <MathInline tex="2/\sqrt{n}" /> でより速く増大）。一方で各 <MathInline tex="n" /> の 4 点を組にして掛けると指数の和が <MathInline tex="0" />（指数因子の積が <MathInline tex="1" />）となって <MathInline tex="j = 0, 1" /> に対し <MathInline tex="\prod_{\varepsilon \in \{\pm 1, \pm i\}} E_j(z/(\varepsilon\sqrt{n})) = 1 - z^4/n^2" /> を満たすため、組単位の部分積列 <MathInline tex="P_N(z)" /> は <MathInline tex="N \to \infty" /> で <MathInline tex="E_0,\ E_1" /> ともに <MathInline tex="\sin(\pi z^2)/(\pi z^2)" />（<MathInline tex="z = 0" /> では値 <MathInline tex="1" /> に延長）へ収束します（固定比較点 <MathInline tex="z = 1/2" /> では対数絶対値が <MathInline tex="\log(2\sqrt{2}/\pi)" /> へ収束）。また半径 <MathInline tex="R" /> 以下の零点数 <MathInline tex="4\lfloor R^2\rfloor" /> は補題 16.2 の位数 1 以下での上界 <MathInline tex="O(R^{3/2})" /> と両立しないため、定理 16.1 の位数 1 以下を仮定する下界・回避証明は適用できません。
              </>
            )}
          </div>
        </div>
      </div>

      {/* 観察の問い */}
      <div className="hf-questions-box">
        <p className="hf-questions-title">観察の問い（数式との対応を確かめる）</p>
        <ol className="hf-questions-list">
          <li>
            「1/Γ型」で <MathInline tex="E_0" /> と <MathInline tex="E_1" /> を切り替え、さらに左パネルの「1次打消し」タブで <MathInline tex="\lvert w\rvert \le 1" /> における <MathInline tex="\lvert E_1(w) - 1\rvert \le \lvert w\rvert^2" /> と <MathInline tex="\lvert E_0(w) - 1\rvert = \lvert w\rvert" /> の差を確かめてください。
          </li>
          <li>
            「正弦型・<MathInline tex="E_0" />」と「位数2・<MathInline tex="E_1" />」で、上段の<strong>因子別偏差の累積和</strong>は <MathInline tex="N" /> とともに増え続けるのに、下段の<strong>組単位の部分積列の対数絶対値</strong>は <MathInline tex="N \to \infty" /> で収束する理由を、組ごとの積 <MathInline tex="1 - z^2/n^2" /> および <MathInline tex="1 - z^4/n^2" /> と結びつけて確かめてください。
          </li>
          <li>
            「位数2」モデルで <MathInline tex="R = 1.5,\ 2.0,\ 3.0,\ 6.0" /> と動かし、区間 <MathInline tex="[R, 2R]" /> の最大隙間の中点 <MathInline tex="r" /> の最近距離 <MathInline tex="d_{\min}(r)" /> が小さい <MathInline tex="R" /> では <MathInline tex="R^{-2}" /> を下回ること、そして定理 16.1 の結論が「位数 1 以下かつ十分大きい <MathInline tex="R" />」でのみ保証されることを確認してください。
          </li>
        </ol>
      </div>

      {/* 数値観察と証明の区別 */}
      <p className="hf-disclaimer">
        ※ 本図解のグラフと読み取り値は、有限組数 <MathInline tex="N \in [2, 60]" />・評価半径 <MathInline tex="R \in [1.5, 10.0]" /> に対する倍精度浮動小数点演算（小引数領域での級数展開・<MathInline tex="\operatorname{log1p}" /> を用いた安定計算）による<strong>有限の数値観察</strong>です。区間 <MathInline tex="[R, 2R]" /> の隙間中点 <MathInline tex="r" /> と最近距離 <MathInline tex="d_{\min}(r)" /> は打切り <MathInline tex="N" /> と独立に全無限零点列と区間端点（および区間上下端の外側）から算出しています。特定の有限例や対称配置で <MathInline tex="d_{\min}(r) \ge R^{-2}" /> や群化積の収束が観察されても、それは一般の位数 1 以下整関数に対する補題 16.2・定理 16.1（位数 1 以下かつ十分大きい <MathInline tex="R" /> での零点回避と標準積の下界・分解）の厳密な証明を代替するものではありません。
      </p>
    </section>
  );
}
