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
import './KeyholeResidueFigure.css';

/* ============================================================================
 * 型定義・定数（検算可能な純関数モジュール）
 * ============================================================================ */

export interface Complex {
  re: number;
  im: number;
}

export type KeyholeSegmentId = 'up' | 'out' | 'down' | 'in';
export type PlaneZoomMode = 'full' | 'pole' | 'inner';
export type RightPanelMode = 'vectors' | 'real-tail';

export interface KeyholeParams {
  /** 実指数 s ∈ [0.20, 0.80] */
  s: number;
  /** 内円半径 r ∈ [0.02, 0.80]（0 < r < 1） */
  r: number;
  /** 外円半径 R ∈ [1.25, 20.00]（R > 1） */
  R: number;
  /** 切れ込みの半開角 δ ∈ [0.01, 1.00] rad（0 < δ < π/2） */
  delta: number;
}

export interface ContourPointSample {
  segment: KeyholeSegmentId;
  progress: number;
  z: Complex;
  radius: number;
  arg: number;
  powerVal: Complex;
  integrandVal: Complex;
}

export interface KeyholeEvaluation {
  params: KeyholeParams;
  /** ① 上岸 L_+(δ): r → R, arg z = δ（複合 Simpson 数値近似） */
  integralUp: Complex;
  /** ② 外円 C_R(δ): 反時計回り δ → 2π − δ（複合 Simpson 数値近似） */
  integralOut: Complex;
  /** ③ 下岸 L_-(δ): R → r, arg z = 2π − δ（複合 Simpson 数値近似） */
  integralDown: Complex;
  /** ④ 内円 C_r(δ): 時計回り 2π − δ → δ（複合 Simpson 数値近似） */
  integralIn: Complex;
  /** 閉路 4 区間の和 I_up + I_out + I_down + I_in（数値近似） */
  closedSum: Complex;
  /** 厳密留数 Res_{z=-1} f(z) = e^{iπ(s-1)} = −e^{iπs} */
  exactResidue: Complex;
  /** 留数定理の厳密値 2πi Res_{z=-1} f(z) = −2πi e^{iπs} */
  exactTwoPiIRes: Complex;
  /** 閉路数値和と厳密留数項の絶対差 |I_total − 2πi Res| */
  closedResidualError: number;
  /** 周回指数因子 e^{2πi(s-1)} = e^{2πis}（厳密式） */
  phaseFactor: Complex;
  /** 両岸結合係数 1 − e^{2πis}（厳密式） */
  bankFactor: Complex;
  /** 両岸の数値和 I_up + I_down */
  bankSum: Complex;
  /** 固定 (r, R) での δ → 0+ 両岸極限 (1 − e^{2πis}) ∫_r^R x^{s-1}/(1+x) dx */
  bankLimitDeltaZero: Complex;
  /** 両岸の和と δ → 0+ 極限の絶対差 */
  bankDeltaGap: number;
  /** 両岸の商 (I_up + I_down) / (1 − e^{2πis})（数値近似） */
  bankQuotient: Complex;
  /** 有限区間実積分 ∫_r^R x^{s-1}/(1+x) dx（u = log x 複合 Simpson 数値近似） */
  finiteRealIntegral: number;
  /** 全区間公式の厳密値 π / sin(πs) */
  exactFullRealIntegral: number;
  /** 欠損した両裾野の和 π/sin(πs) − ∫_r^R */
  realTailGap: number;
  /** 左裾野の近似値 ∫_0^r x^{s-1}/(1+x) dx = Re(I_in(δ=0)/(1−e^{2πis})) に相当する実積分評価 */
  innerTailRatio: number;
  /** 外円弧の ML 上界 (2π − 2δ) R^s / (R − 1) */
  mlBoundOut: number;
  /** 内円弧の ML 上界 (2π − 2δ) r^s / (1 − r) */
  mlBoundIn: number;
  /** 極 z = −1 までの厳密最小距離 min(1 − r, R − 1) */
  minDistToPole: number;
}

interface ScenarioPreset {
  id: string;
  label: string;
  params: KeyholeParams;
  progress: number;
  zoom?: PlaneZoomMode;
}

export const S_MIN = 0.2;
export const S_MAX = 0.8;
export const R_IN_MIN = 0.02;
export const R_IN_MAX = 0.8;
export const R_OUT_MIN = 1.25;
export const R_OUT_MAX = 20.0;
export const DELTA_MIN = 0.01;
export const DELTA_MAX = 1.0;
export const POLE_PROXIMITY_WARN = 0.3;

export const DEFAULT_PARAMS: KeyholeParams = {
  s: 0.5,
  r: 0.35,
  R: 3.2,
  delta: 0.22
};

export const DEFAULT_PROGRESS = 0.12;
const PROGRESS_STEP = 0.005;

const TWO_PI = 2 * Math.PI;
const U_PLOT_MIN = -6;
const U_PLOT_MAX = 6;
const REAL_CURVE_Y_MAX = 0.72;

const SCENARIO_PRESETS: readonly ScenarioPreset[] = [
  {
    id: 'default',
    label: '基本（s = 0.50）',
    params: DEFAULT_PARAMS,
    progress: 0.12,
    zoom: 'full'
  },
  {
    id: 'stage1',
    label: '① δ → 0+（両岸を閉じる）',
    params: { s: 0.35, r: 0.35, R: 3.2, delta: 0.01 },
    progress: 0.62,
    zoom: 'full'
  },
  {
    id: 'stage2',
    label: '② 両端極限（r 小・R 大）',
    params: { s: 0.5, r: 0.02, R: 20.0, delta: 0.01 },
    progress: 0.12,
    zoom: 'full'
  },
  {
    id: 'slow-r',
    label: 's = 0.20（小 r の消失が遅い）',
    params: { s: 0.2, r: 0.02, R: 12.0, delta: 0.02 },
    progress: 0.875,
    zoom: 'inner'
  },
  {
    id: 'slow-R',
    label: 's = 0.80（大 R の減衰が遅い）',
    params: { s: 0.8, r: 0.08, R: 20.0, delta: 0.02 },
    progress: 0.375,
    zoom: 'full'
  },
  {
    id: 'near-pole',
    label: '極に近づける（r = 0.78, R = 1.28）',
    params: { s: 0.5, r: 0.78, R: 1.28, delta: 0.16 },
    progress: 0.375,
    zoom: 'pole'
  }
];

const SEGMENT_META: Record<
  KeyholeSegmentId,
  { badge: string; tex: string; direction: string; colorVar: string }
> = {
  up: {
    badge: '① 上岸',
    tex: 'L_+(\\delta)',
    direction: 'r → R（外向き）',
    colorVar: 'var(--krf-up)'
  },
  out: {
    badge: '② 外円',
    tex: 'C_R(\\delta)',
    direction: 'δ → 2π − δ（反時計回り）',
    colorVar: 'var(--krf-out)'
  },
  down: {
    badge: '③ 下岸',
    tex: 'L_-(\\delta)',
    direction: 'R → r（内向き）',
    colorVar: 'var(--krf-down)'
  },
  in: {
    badge: '④ 内円',
    tex: 'C_r(\\delta)',
    direction: '2π − δ → δ（時計回り）',
    colorVar: 'var(--krf-in)'
  }
};

/* ============================================================================
 * 純粋な複素演算・複合 Simpson 求積・幾何投影
 * ============================================================================ */

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function finiteOr(v: number, fallback: number): number {
  return Number.isFinite(v) ? v : fallback;
}

function snapProgressToStep(p: number): number {
  const clamped = clamp(finiteOr(p, DEFAULT_PROGRESS), 0, 1);
  return Number((Math.round(clamped / PROGRESS_STEP) * PROGRESS_STEP).toFixed(3));
}

export function sanitizeKeyholeParams(raw: KeyholeParams): KeyholeParams {
  return {
    s: clamp(finiteOr(raw.s, DEFAULT_PARAMS.s), S_MIN, S_MAX),
    r: clamp(finiteOr(raw.r, DEFAULT_PARAMS.r), R_IN_MIN, R_IN_MAX),
    R: clamp(finiteOr(raw.R, DEFAULT_PARAMS.R), R_OUT_MIN, R_OUT_MAX),
    delta: clamp(finiteOr(raw.delta, DEFAULT_PARAMS.delta), DELTA_MIN, DELTA_MAX)
  };
}

function complexAdd(a: Complex, b: Complex): Complex {
  return { re: a.re + b.re, im: a.im + b.im };
}

function complexSub(a: Complex, b: Complex): Complex {
  return { re: a.re - b.re, im: a.im - b.im };
}

function complexDiv(a: Complex, b: Complex): Complex {
  const denom = b.re * b.re + b.im * b.im;
  if (!Number.isFinite(denom) || denom <= 0) {
    return { re: Number.NaN, im: Number.NaN };
  }
  return {
    re: (a.re * b.re + a.im * b.im) / denom,
    im: (a.im * b.re - a.re * b.im) / denom
  };
}

function complexAbs(z: Complex): number {
  return Math.hypot(z.re, z.im);
}

/** 複素値関数の複合 Simpson 求積（nEven は 2 以上の偶数に正規化） */
function compositeSimpsonComplex(
  a: number,
  b: number,
  nEven: number,
  fn: (t: number) => Complex
): Complex {
  if (a === b) return { re: 0, im: 0 };
  const n = Math.max(2, nEven % 2 === 0 ? nEven : nEven + 1);
  const h = (b - a) / n;
  const f0 = fn(a);
  const fN = fn(b);
  let sumRe = f0.re + fN.re;
  let sumIm = f0.im + fN.im;
  for (let k = 1; k < n; k += 1) {
    const val = fn(a + k * h);
    const w = k % 2 === 0 ? 2 : 4;
    sumRe += w * val.re;
    sumIm += w * val.im;
  }
  return {
    re: (sumRe * h) / 3,
    im: (sumIm * h) / 3
  };
}

/** 実値関数の複合 Simpson 求積 */
function compositeSimpsonReal(
  a: number,
  b: number,
  nEven: number,
  fn: (t: number) => number
): number {
  if (a === b) return 0;
  const n = Math.max(2, nEven % 2 === 0 ? nEven : nEven + 1);
  const h = (b - a) / n;
  let sum = fn(a) + fn(b);
  for (let k = 1; k < n; k += 1) {
    sum += (k % 2 === 0 ? 2 : 4) * fn(a + k * h);
  }
  return (sum * h) / 3;
}

/** 対数変数 u = log x に対する実被積分関数 e^{su} / (1 + e^u) */
export function realIntegrandLogU(s: number, u: number): number {
  if (u >= 0) {
    const inv = Math.exp(-u);
    return Math.exp((s - 1) * u) / (1 + inv);
  }
  const eu = Math.exp(u);
  return Math.exp(s * u) / (1 + eu);
}

/** 放射部 u = log x の複素積分 ∫_{log r}^{log R} e^{su} e^{isα} / (1 + e^u e^{iα}) du */
function integrateRayLogU(s: number, r: number, R: number, angle: number): Complex {
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const cosSA = Math.cos(s * angle);
  const sinSA = Math.sin(s * angle);
  const uMin = Math.log(r);
  const uMax = Math.log(R);

  const evalRay = (u: number): Complex => {
    const eu = Math.exp(u);
    const esu = Math.exp(s * u);
    const numRe = esu * cosSA;
    const numIm = esu * sinSA;
    const denRe = 1 + eu * cosA;
    const denIm = eu * sinA;
    const denSq = denRe * denRe + denIm * denIm;
    return {
      re: (numRe * denRe + numIm * denIm) / denSq,
      im: (numIm * denRe - numRe * denIm) / denSq
    };
  };

  // log r < 0 < log R より u = 0（x = 1）で 2 分割して複合 Simpson を適用
  const left = compositeSimpsonComplex(uMin, 0, 320, evalRay);
  const right = compositeSimpsonComplex(0, uMax, 320, evalRay);
  return complexAdd(left, right);
}

/** 円弧部 θ ∈ [δ, 2π − δ] の反時計回り複素積分 ∫ i ρ^s e^{isθ} / (1 + ρ e^{iθ}) dθ */
function integrateArcCCW(s: number, rho: number, delta: number): Complex {
  const rhoS = Math.pow(rho, s);
  const evalArc = (theta: number): Complex => {
    const sTheta = s * theta;
    const numRe = -rhoS * Math.sin(sTheta);
    const numIm = rhoS * Math.cos(sTheta);
    const denRe = 1 + rho * Math.cos(theta);
    const denIm = rho * Math.sin(theta);
    const denSq = denRe * denRe + denIm * denIm;
    return {
      re: (numRe * denRe + numIm * denIm) / denSq,
      im: (numIm * denRe - numRe * denIm) / denSq
    };
  };

  // 極 z = −1（θ = π）近傍を重点細分するため 3 区間に分割して複合 Simpson を適用
  const distToPole = Math.abs(1 - rho);
  const halfNear = Math.min(1.0, Math.max(0.16, 2.5 * distToPole));
  const t1 = Math.PI - halfNear;
  const t2 = Math.PI + halfNear;
  const thetaEnd = TWO_PI - delta;

  const part1 = compositeSimpsonComplex(delta, t1, 256, evalArc);
  const part2 = compositeSimpsonComplex(t1, t2, 512, evalArc);
  const part3 = compositeSimpsonComplex(t2, thetaEnd, 256, evalArc);
  return complexAdd(complexAdd(part1, part2), part3);
}

/** 鍵穴周回路の 4 区間複素積分と留数定理・2 段階極限の完全評価 */
export function evaluateKeyholeIntegrals(raw: KeyholeParams): KeyholeEvaluation {
  const params = sanitizeKeyholeParams(raw);
  const { s, r, R, delta } = params;

  // ① 上岸 L_+(δ): r → R, arg z = δ
  const integralUp = integrateRayLogU(s, r, R, delta);

  // ② 外円 C_R(δ): 反時計回り δ → 2π − δ
  const integralOut = integrateArcCCW(s, R, delta);

  // ③ 下岸 L_-(δ): R → r, arg z = 2π − δ（r → R 積分を反転）
  const downForward = integrateRayLogU(s, r, R, TWO_PI - delta);
  const integralDown: Complex = { re: -downForward.re, im: -downForward.im };

  // ④ 内円 C_r(δ): 時計回り 2π − δ → δ（反時計回り積分を反転）
  const inCCW = integrateArcCCW(s, r, delta);
  const integralIn: Complex = { re: -inCCW.re, im: -inCCW.im };

  const bankSum = complexAdd(integralUp, integralDown);
  const closedSum = complexAdd(bankSum, complexAdd(integralOut, integralIn));

  // 厳密留数：Res_{z=-1} z^{s-1}/(1+z) = e^{iπ(s-1)} = −e^{iπs}
  const cosPiS = Math.cos(Math.PI * s);
  const sinPiS = Math.sin(Math.PI * s);
  const exactResidue: Complex = { re: -cosPiS, im: -sinPiS };
  // 2πi Res = −2πi(cos πs + i sin πs) = 2π sin(πs) − 2πi cos(πs)
  const exactTwoPiIRes: Complex = {
    re: TWO_PI * sinPiS,
    im: -TWO_PI * cosPiS
  };
  const closedResidualError = complexAbs(complexSub(closedSum, exactTwoPiIRes));

  // 周回指数因子 e^{2πis} と両岸結合係数 1 − e^{2πis}
  const phaseFactor: Complex = {
    re: Math.cos(TWO_PI * s),
    im: Math.sin(TWO_PI * s)
  };
  const bankFactor: Complex = {
    re: 1 - phaseFactor.re,
    im: -phaseFactor.im
  };

  // 有限区間の実積分 ∫_r^R x^{s-1}/(1+x) dx（u = log x 複合 Simpson）
  const uMin = Math.log(r);
  const uMax = Math.log(R);
  const finiteRealIntegral =
    compositeSimpsonReal(uMin, 0, 320, (u) => realIntegrandLogU(s, u)) +
    compositeSimpsonReal(0, uMax, 320, (u) => realIntegrandLogU(s, u));

  const bankLimitDeltaZero: Complex = {
    re: bankFactor.re * finiteRealIntegral,
    im: bankFactor.im * finiteRealIntegral
  };
  const bankDeltaGap = complexAbs(complexSub(bankSum, bankLimitDeltaZero));
  const bankQuotient = complexDiv(bankSum, bankFactor);

  const exactFullRealIntegral = Math.PI / sinPiS;
  const realTailGap = Math.max(0, exactFullRealIntegral - finiteRealIntegral);

  // 左裾野 ∫_0^r が全区間 ∫_0^∞ に占める比率（小 r の消失の遅さを示す補助指標）
  // s > 0 で x = r t^{1/s} と置換すると ∫_0^r x^{s-1}/(1+x) dx = (r^s/s) ∫_0^1 dt/(1 + r t^{1/s})
  const innerRealTail =
    (Math.pow(r, s) / s) *
    compositeSimpsonReal(0, 1, 256, (t) => {
      if (t <= 0) return 1;
      return 1 / (1 + r * Math.pow(t, 1 / s));
    });
  const innerTailRatio = clamp(innerRealTail / exactFullRealIntegral, 0, 1);

  // 円弧の ML 上界
  const arcAngle = TWO_PI - 2 * delta;
  const mlBoundOut = (arcAngle * Math.pow(R, s)) / (R - 1);
  const mlBoundIn = (arcAngle * Math.pow(r, s)) / (1 - r);
  const minDistToPole = Math.min(1 - r, R - 1);

  return {
    params,
    integralUp,
    integralOut,
    integralDown,
    integralIn,
    closedSum,
    exactResidue,
    exactTwoPiIRes,
    closedResidualError,
    phaseFactor,
    bankFactor,
    bankSum,
    bankLimitDeltaZero,
    bankDeltaGap,
    bankQuotient,
    finiteRealIntegral,
    exactFullRealIntegral,
    realTailGap,
    innerTailRatio,
    mlBoundOut,
    mlBoundIn,
    minDistToPole
  };
}

/** 巡回パラメータ progress ∈ [0, 1] から鍵穴周回路上の点と枝値を計算 */
export function evaluateContourPoint(
  raw: KeyholeParams,
  rawProgress: number
): ContourPointSample {
  const { s, r, R, delta } = sanitizeKeyholeParams(raw);
  const p = clamp(finiteOr(rawProgress, DEFAULT_PROGRESS), 0, 1);
  const arcSpan = TWO_PI - 2 * delta;

  let segment: KeyholeSegmentId;
  let radius: number;
  let arg: number;

  if (p < 0.25) {
    segment = 'up';
    const tau = p / 0.25;
    radius = r + (R - r) * tau;
    arg = delta;
  } else if (p < 0.5) {
    segment = 'out';
    const tau = (p - 0.25) / 0.25;
    radius = R;
    arg = delta + arcSpan * tau;
  } else if (p < 0.75) {
    segment = 'down';
    const tau = (p - 0.5) / 0.25;
    radius = R - (R - r) * tau;
    arg = TWO_PI - delta;
  } else {
    segment = 'in';
    const tau = (p - 0.75) / 0.25;
    radius = r;
    arg = TWO_PI - delta - arcSpan * tau;
  }

  const z: Complex = {
    re: radius * Math.cos(arg),
    im: radius * Math.sin(arg)
  };
  const powMag = Math.pow(radius, s - 1);
  const powAngle = (s - 1) * arg;
  const powerVal: Complex = {
    re: powMag * Math.cos(powAngle),
    im: powMag * Math.sin(powAngle)
  };
  const integrandVal = complexDiv(powerVal, { re: 1 + z.re, im: z.im });

  return {
    segment,
    progress: p,
    z,
    radius,
    arg,
    powerVal,
    integrandVal
  };
}

/** 複素平面の点 (wx, wy) から鍵穴周回路上の最近接巡回位置 p ∈ [0, 1] を求める */
export function projectPointToKeyholeProgress(
  raw: KeyholeParams,
  wx: number,
  wy: number
): number {
  const { r, R, delta } = sanitizeKeyholeParams(raw);
  if (!Number.isFinite(wx) || !Number.isFinite(wy)) return DEFAULT_PROGRESS;

  const cosD = Math.cos(delta);
  const sinD = Math.sin(delta);
  const arcSpan = TWO_PI - 2 * delta;
  let bestDist = Number.POSITIVE_INFINITY;
  let bestP = DEFAULT_PROGRESS;

  // ① 上岸 L_+(δ)
  {
    const x = clamp(wx * cosD + wy * sinD, r, R);
    const d = Math.hypot(wx - x * cosD, wy - x * sinD);
    if (d < bestDist) {
      bestDist = d;
      bestP = 0.25 * ((x - r) / (R - r));
    }
  }

  // ③ 下岸 L_-(δ)
  {
    const x = clamp(wx * cosD - wy * sinD, r, R);
    const d = Math.hypot(wx - x * cosD, wy + x * sinD);
    if (d < bestDist) {
      bestDist = d;
      bestP = 0.5 + 0.25 * ((R - x) / (R - r));
    }
  }

  const rawPhi = Math.atan2(wy, wx);
  const phi = rawPhi < 0 ? rawPhi + TWO_PI : rawPhi;
  const clampedTheta = clamp(phi, delta, TWO_PI - delta);

  // ② 外円 C_R(δ)
  {
    const d = Math.hypot(wx - R * Math.cos(clampedTheta), wy - R * Math.sin(clampedTheta));
    if (d < bestDist) {
      bestDist = d;
      bestP = 0.25 + 0.25 * ((clampedTheta - delta) / arcSpan);
    }
  }

  // ④ 内円 C_r(δ)
  {
    const d = Math.hypot(wx - r * Math.cos(clampedTheta), wy - r * Math.sin(clampedTheta));
    if (d < bestDist) {
      bestDist = d;
      bestP = 0.75 + 0.25 * ((TWO_PI - delta - clampedTheta) / arcSpan);
    }
  }

  return clamp(bestP, 0, 1);
}

/* ============================================================================
 * フォーマット・目盛り・SVG 描画ユーティリティ
 * ============================================================================ */

const SUPERSCRIPT_MAP: Record<string, string> = {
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
    .map((ch) => SUPERSCRIPT_MAP[ch] ?? ch)
    .join('');
}

function formatSigned(val: number, digits = 4): string {
  if (!Number.isFinite(val)) return '—';
  const thresh = 0.5 * Math.pow(10, -digits);
  const clean = Math.abs(val) < thresh ? 0 : val;
  const sign = clean < 0 ? '−' : '';
  return `${sign}${Math.abs(clean).toFixed(digits)}`;
}

function formatComplex(c: Complex, digits = 4): string {
  if (!Number.isFinite(c.re) || !Number.isFinite(c.im)) return '—';
  const thresh = 0.5 * Math.pow(10, -digits);
  const reClean = Math.abs(c.re) < thresh ? 0 : c.re;
  const imClean = Math.abs(c.im) < thresh ? 0 : c.im;
  const reStr = `${reClean < 0 ? '−' : ''}${Math.abs(reClean).toFixed(digits)}`;
  const op = imClean < 0 ? ' − ' : ' + ';
  const imStr = `${Math.abs(imClean).toFixed(digits)}i`;
  return `${reStr}${op}${imStr}`;
}

function formatSmallError(val: number): string {
  if (!Number.isFinite(val)) return '—';
  if (val < 1e-13) return '< 10⁻¹³';
  if (val < 1e-4) {
    const exp = Math.floor(Math.log10(val));
    const mant = (val / Math.pow(10, exp)).toFixed(1);
    return `${mant} × 10${toSuperscript(exp)}`;
  }
  return val.toFixed(4);
}

function formatRadDeg(rad: number): string {
  if (!Number.isFinite(rad)) return '—';
  const deg = (rad * 180) / Math.PI;
  return `${rad.toFixed(2)} rad（${deg.toFixed(1)}°）`;
}

function formatAxisTick(v: number): string {
  if (Math.abs(v) < 1e-9) return '0';
  const sign = v < 0 ? '−' : '';
  const av = Math.abs(v);
  if (Math.abs(av - Math.round(av)) < 1e-6) return `${sign}${Math.round(av)}`;
  if (Math.abs(av * 10 - Math.round(av * 10)) < 1e-5) return `${sign}${av.toFixed(1)}`;
  return `${sign}${av.toFixed(2)}`;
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
    const rounded = Math.abs(v) < step * 1e-6 ? 0 : Number(v.toFixed(6));
    ticks.push(rounded);
  }
  return ticks;
}

/** 隣接ラベル同士や枠端と重ならない目盛りだけを抽出 */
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
  if (hasZero !== undefined) {
    kept.push(hasZero);
  }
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

/** SVG 座標系の先端 (tipX, tipY) と単位進行方向 (ux, uy) から三角形矢印の頂点列を生成 */
function buildArrowPolygon(
  tipX: number,
  tipY: number,
  ux: number,
  uy: number,
  length = 8.5,
  halfWidth = 4.2
): string {
  const bx = tipX - ux * length;
  const by = tipY - uy * length;
  const nx = -uy;
  const ny = ux;
  const p1x = bx + nx * halfWidth;
  const p1y = by + ny * halfWidth;
  const p2x = bx - nx * halfWidth;
  const p2y = by - ny * halfWidth;
  return `${tipX.toFixed(2)},${tipY.toFixed(2)} ${p1x.toFixed(2)},${p1y.toFixed(2)} ${p2x.toFixed(2)},${p2y.toFixed(2)}`;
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
 * メインコンポーネント
 * ============================================================================ */

export function KeyholeResidueFigure() {
  const uid = useId();
  const leftWrapRef = useRef<HTMLDivElement>(null);
  const rightWrapRef = useRef<HTMLDivElement>(null);
  const planeSvgRef = useRef<SVGSVGElement>(null);
  const planeDraggingRef = useRef<boolean>(false);

  const leftWidth = useElementWidth(leftWrapRef, 360);
  const rightWidth = useElementWidth(rightWrapRef, 360);
  const isLeftCompact = leftWidth < 380;
  const isRightCompact = rightWidth < 380;

  const [params, setParams] = useState<KeyholeParams>(DEFAULT_PARAMS);
  const [progress, setProgress] = useState<number>(DEFAULT_PROGRESS);
  const [zoomMode, setZoomMode] = useState<PlaneZoomMode>('full');
  const [rightMode, setRightMode] = useState<RightPanelMode>('vectors');

  const evalData = useMemo(() => evaluateKeyholeIntegrals(params), [params]);
  const currentSample = useMemo(
    () => evaluateContourPoint(params, progress),
    [params, progress]
  );

  const updateParam = useCallback(
    <K extends keyof KeyholeParams>(key: K, value: KeyholeParams[K]) => {
      setParams((prev) => sanitizeKeyholeParams({ ...prev, [key]: value }));
    },
    []
  );

  const handleReset = useCallback(() => {
    setParams(DEFAULT_PARAMS);
    setProgress(DEFAULT_PROGRESS);
    setZoomMode('full');
    setRightMode('vectors');
  }, []);

  const applyPreset = useCallback((preset: ScenarioPreset) => {
    setParams(sanitizeKeyholeParams(preset.params));
    setProgress(preset.progress);
    if (preset.zoom) {
      setZoomMode(preset.zoom);
    }
  }, []);

  const isPresetActive = useCallback(
    (preset: ScenarioPreset): boolean =>
      Math.abs(params.s - preset.params.s) < 1e-4 &&
      Math.abs(params.r - preset.params.r) < 1e-4 &&
      Math.abs(params.R - preset.params.R) < 1e-4 &&
      Math.abs(params.delta - preset.params.delta) < 1e-4,
    [params]
  );

  /* --------------------------------------------------------------------------
   * 左パネル：複素 z 平面（厳密 1:1 SVG）の座標計算と経路生成
   * -------------------------------------------------------------------------- */
  const leftGeometry = useMemo(() => {
    const dims = isLeftCompact
      ? { W: 300, H: 276, padL: 42, padR: 14, padT: 20, padB: 38, tickFs: 11, labelFs: 11.5 }
      : { W: 420, H: 356, padL: 48, padR: 16, padT: 22, padB: 42, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    let centerX = 0;
    let halfSpanY: number;
    if (zoomMode === 'full') {
      centerX = 0;
      halfSpanY = params.R * 1.18;
    } else if (zoomMode === 'pole') {
      centerX = -0.22;
      halfSpanY = 1.42;
    } else {
      centerX = 0;
      halfSpanY = Math.max(0.06, params.r * 2.45);
    }

    const scale = Math.min(plotW, plotH) / (2 * halfSpanY);
    const worldHalfX = plotW / (2 * scale);
    const worldHalfY = plotH / (2 * scale);
    const minX = centerX - worldHalfX;
    const maxX = centerX + worldHalfX;
    const minY = -worldHalfY;
    const maxY = worldHalfY;

    const mapX = (x: number) => dims.padL + (x - minX) * scale;
    const mapY = (y: number) => dims.padT + (maxY - y) * scale;

    const xTicks = filterSpacedTicks(
      niceTicks(minX, maxX, isLeftCompact ? 5 : 6),
      mapX,
      isLeftCompact ? 42 : 48,
      dims.padL + 10,
      dims.padL + plotW - 10
    );
    const yTicks = filterSpacedTicks(
      niceTicks(minY, maxY, isLeftCompact ? 5 : 6),
      mapY,
      26,
      dims.padT + 10,
      dims.padT + plotH - 10
    );

    const { r, R, delta } = params;
    const cosD = Math.cos(delta);
    const sinD = Math.sin(delta);

    // 4 端点と θ = π 中点（円弧は θ = π で 2 分割し、微小 r・微小 δ でも絶対に縮退させない）
    const pInUp = { x: mapX(r * cosD), y: mapY(r * sinD) };
    const pOutUp = { x: mapX(R * cosD), y: mapY(R * sinD) };
    const pOutMid = { x: mapX(-R), y: mapY(0) };
    const pOutDown = { x: mapX(R * cosD), y: mapY(-R * sinD) };
    const pInDown = { x: mapX(r * cosD), y: mapY(-r * sinD) };
    const pInMid = { x: mapX(-r), y: mapY(0) };

    const rPx = r * scale;
    const RPx = R * scale;

    const pathUp = `M ${pInUp.x.toFixed(3)} ${pInUp.y.toFixed(3)} L ${pOutUp.x.toFixed(3)} ${pOutUp.y.toFixed(3)}`;
    const pathOut = `M ${pOutUp.x.toFixed(3)} ${pOutUp.y.toFixed(3)} A ${RPx.toFixed(3)} ${RPx.toFixed(3)} 0 0 0 ${pOutMid.x.toFixed(3)} ${pOutMid.y.toFixed(3)} A ${RPx.toFixed(3)} ${RPx.toFixed(3)} 0 0 0 ${pOutDown.x.toFixed(3)} ${pOutDown.y.toFixed(3)}`;
    const pathDown = `M ${pOutDown.x.toFixed(3)} ${pOutDown.y.toFixed(3)} L ${pInDown.x.toFixed(3)} ${pInDown.y.toFixed(3)}`;
    const pathIn = `M ${pInDown.x.toFixed(3)} ${pInDown.y.toFixed(3)} A ${rPx.toFixed(3)} ${rPx.toFixed(3)} 0 0 1 ${pInMid.x.toFixed(3)} ${pInMid.y.toFixed(3)} A ${rPx.toFixed(3)} ${rPx.toFixed(3)} 0 0 1 ${pInUp.x.toFixed(3)} ${pInUp.y.toFixed(3)}`;

    // 向き矢印（拡大時も含め X・Y 両軸で表示窓内に収まる範囲へ制限）
    const rayMarginW = 9 / scale;
    const safeMinX = minX + rayMarginW;
    const safeMaxX = maxX - rayMarginW;
    const safeMinY = minY + rayMarginW;
    const safeMaxY = maxY - rayMarginW;

    const upStart = Math.max(r, safeMinX / cosD, safeMinY / sinD);
    const upEnd = Math.min(R, safeMaxX / cosD, safeMaxY / sinD);
    const upSpan = Math.max(0, upEnd - upStart);
    const showUpArrow = upSpan * scale >= 24;
    const upArrowRadius = upStart + upSpan * 0.42;

    const downStart = Math.max(r, safeMinX / cosD, -safeMaxY / sinD);
    const downEnd = Math.min(R, safeMaxX / cosD, -safeMinY / sinD);
    const downSpan = Math.max(0, downEnd - downStart);
    const showDownArrow = downSpan * scale >= 24;
    const downArrowRadius = downStart + downSpan * 0.68;

    const arrowUp = showUpArrow
      ? buildArrowPolygon(
          mapX(upArrowRadius * cosD),
          mapY(upArrowRadius * sinD),
          cosD,
          -sinD
        )
      : null;
    const arrowDown = showDownArrow
      ? buildArrowPolygon(
          mapX(downArrowRadius * cosD),
          mapY(-downArrowRadius * sinD),
          -cosD,
          -sinD
        )
      : null;

    // 外円・内円の矢印も X・Y 両軸の表示窓内に収まる場合のみ描画
    const arcMarginX = 9 / scale;
    const arcMarginY = 5.5 / scale;
    const arcZeroInX = 0 >= minX + arcMarginX && 0 <= maxX - arcMarginX;

    // 外円：θ = π/2（上端・左向き）と θ = 3π/2（下端・右向き）
    const outTopVisible =
      RPx >= 18 && arcZeroInX && R >= minY + arcMarginY && R <= maxY - arcMarginY;
    const outBottomVisible =
      RPx >= 18 && arcZeroInX && -R >= minY + arcMarginY && -R <= maxY - arcMarginY;
    const arrowOutTop = outTopVisible
      ? buildArrowPolygon(mapX(0), mapY(R), -1, 0)
      : null;
    const arrowOutBottom = outBottomVisible
      ? buildArrowPolygon(mapX(0), mapY(-R), 1, 0)
      : null;

    // 内円：θ = π/2（上端・右向き＝時計回り）
    const arrowInTop =
      rPx >= 13 && arcZeroInX && r >= minY + arcMarginY && r <= maxY - arcMarginY
        ? buildArrowPolygon(mapX(0), mapY(r), 1, 0, 7.5, 3.6)
        : null;

    // 現在点の偏角アーク（原点から十分離れて表示される場合のみ）
    const curX = mapX(currentSample.z.re);
    const curY = mapY(currentSample.z.im);
    const curPadPx = 6.7;
    const isCurrentPointOutOfView =
      zoomMode !== 'full' &&
      (curX < dims.padL - curPadPx ||
        curX > dims.padL + plotW + curPadPx ||
        curY < dims.padT - curPadPx ||
        curY > dims.padT + plotH + curPadPx);
    const curDistPx = Math.hypot(curX - mapX(0), curY - mapY(0));
    let argArcPath = '';
    if (curDistPx >= 20) {
      const arcR = Math.min(20, curDistPx * 0.48);
      const ox = mapX(0);
      const oy = mapY(0);
      const a0x = ox + arcR;
      const a0y = oy;
      const theta = currentSample.arg;
      if (theta <= Math.PI) {
        const endX = ox + arcR * Math.cos(theta);
        const endY = oy - arcR * Math.sin(theta);
        argArcPath = `M ${a0x.toFixed(2)} ${a0y.toFixed(2)} A ${arcR.toFixed(2)} ${arcR.toFixed(2)} 0 0 0 ${endX.toFixed(2)} ${endY.toFixed(2)}`;
      } else {
        const midX = ox - arcR;
        const midY = oy;
        const endX = ox + arcR * Math.cos(theta);
        const endY = oy - arcR * Math.sin(theta);
        argArcPath = `M ${a0x.toFixed(2)} ${a0y.toFixed(2)} A ${arcR.toFixed(2)} ${arcR.toFixed(2)} 0 0 0 ${midX.toFixed(2)} ${midY.toFixed(2)} A ${arcR.toFixed(2)} ${arcR.toFixed(2)} 0 0 0 ${endX.toFixed(2)} ${endY.toFixed(2)}`;
      }
    }

    const poleVisible = -1 >= minX - 0.02 && -1 <= maxX + 0.02;
    const unitCircleRadiusPx = 1 * scale;
    const isInnerTiny = zoomMode === 'full' && rPx < 4;
    const isPoleOriginCrowded = zoomMode === 'full' && unitCircleRadiusPx < 16;
    const isPoleOriginVeryCrowded = zoomMode === 'full' && unitCircleRadiusPx < 11;
    const visibleRayMaxT = Math.min(R, Math.max(0, maxX) / cosD, Math.max(0, maxY) / sinD);
    const bankCutMaxGapPx = visibleRayMaxT > r ? visibleRayMaxT * sinD * scale : 0;
    const isBanksCrowded = visibleRayMaxT > r && bankCutMaxGapPx < 3.5;

    return {
      dims,
      plotW,
      plotH,
      minX,
      maxX,
      minY,
      maxY,
      scale,
      mapX,
      mapY,
      xTicks,
      yTicks,
      pathUp,
      pathOut,
      pathDown,
      pathIn,
      arrowUp,
      arrowDown,
      arrowOutTop,
      arrowOutBottom,
      arrowInTop,
      curX,
      curY,
      isCurrentPointOutOfView,
      argArcPath,
      poleVisible,
      unitCircleRadiusPx,
      rPx,
      isInnerTiny,
      isPoleOriginCrowded,
      isPoleOriginVeryCrowded,
      isBanksCrowded
    };
  }, [isLeftCompact, zoomMode, params, currentSample]);

  // 左パネルのポインタ・キーボード操作（巡回位置 p を変更）
  const updateProgressFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const svg = planeSvgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const vx = ((clientX - rect.left) / rect.width) * leftGeometry.dims.W;
      const vy = ((clientY - rect.top) / rect.height) * leftGeometry.dims.H;
      const wx = leftGeometry.minX + (vx - leftGeometry.dims.padL) / leftGeometry.scale;
      const wy = leftGeometry.maxY - (vy - leftGeometry.dims.padT) / leftGeometry.scale;
      setProgress(snapProgressToStep(projectPointToKeyholeProgress(params, wx, wy)));
    },
    [leftGeometry, params]
  );

  const handlePlanePointerDown = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      planeDraggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateProgressFromPointer(e.clientX, e.clientY);
    },
    [updateProgressFromPointer]
  );

  const handlePlanePointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      if (!planeDraggingRef.current) return;
      updateProgressFromPointer(e.clientX, e.clientY);
    },
    [updateProgressFromPointer]
  );

  const handlePlanePointerUp = useCallback((e: ReactPointerEvent<SVGSVGElement>) => {
    planeDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  const handlePlaneKeyDown = useCallback((e: ReactKeyboardEvent<SVGSVGElement>) => {
    const step = e.shiftKey ? PROGRESS_STEP : 0.01;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setProgress((p) => snapProgressToStep((((p + step) % 1) + 1) % 1));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setProgress((p) => snapProgressToStep((((p - step) % 1) + 1) % 1));
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      setProgress((p) => snapProgressToStep((((p + 0.125) % 1) + 1) % 1));
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      setProgress((p) => snapProgressToStep((((p - 0.125) % 1) + 1) % 1));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setProgress(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setProgress(1);
    }
  }, []);

  /* --------------------------------------------------------------------------
   * 右パネル（表示 1）：4 区間の複素積分ベクトル和（厳密 1:1 複素 w 平面）
   * -------------------------------------------------------------------------- */
  const vectorChart = useMemo(() => {
    const dims = isRightCompact
      ? { W: 300, H: 276, padL: 44, padR: 14, padT: 20, padB: 38, tickFs: 11, labelFs: 11.5 }
      : { W: 420, H: 356, padL: 50, padR: 16, padT: 22, padB: 42, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    // 両岸の和 (I_up + I_down) を中間頂点として見せる順：0 → I_up → I_up+I_down → +I_out → +I_in
    const p0: Complex = { re: 0, im: 0 };
    const p1 = evalData.integralUp;
    const p2 = evalData.bankSum;
    const p3 = complexAdd(p2, evalData.integralOut);
    const p4 = evalData.closedSum;
    const target = evalData.exactTwoPiIRes;
    const bankLim = evalData.bankLimitDeltaZero;

    const allPts = [p0, p1, p2, p3, p4, target, bankLim];
    let minX = 0;
    let maxX = 0;
    let minY = 0;
    let maxY = 0;
    for (const pt of allPts) {
      if (!Number.isFinite(pt.re) || !Number.isFinite(pt.im)) continue;
      if (pt.re < minX) minX = pt.re;
      if (pt.re > maxX) maxX = pt.re;
      if (pt.im < minY) minY = pt.im;
      if (pt.im > maxY) maxY = pt.im;
    }

    const cx = 0.5 * (minX + maxX);
    const cy = 0.5 * (minY + maxY);
    const span = Math.max(maxX - minX, maxY - minY, 2.4) * 1.28;
    const scale = Math.min(plotW, plotH) / span;
    const worldHalfX = plotW / (2 * scale);
    const worldHalfY = plotH / (2 * scale);
    const vMinX = cx - worldHalfX;
    const vMaxX = cx + worldHalfX;
    const vMinY = cy - worldHalfY;
    const vMaxY = cy + worldHalfY;

    const mapX = (x: number) => dims.padL + (x - vMinX) * scale;
    const mapY = (y: number) => dims.padT + (vMaxY - y) * scale;

    const xTicks = filterSpacedTicks(
      niceTicks(vMinX, vMaxX, isRightCompact ? 4 : 5),
      mapX,
      isRightCompact ? 42 : 48,
      dims.padL + 10,
      dims.padL + plotW - 10
    );
    const yTicks = filterSpacedTicks(
      niceTicks(vMinY, vMaxY, isRightCompact ? 4 : 5),
      mapY,
      26,
      dims.padT + 10,
      dims.padT + plotH - 10
    );

    const vectors: {
      id: KeyholeSegmentId;
      from: Complex;
      to: Complex;
      colorVar: string;
      sx1: number;
      sy1: number;
      sx2: number;
      sy2: number;
      arrow: string | null;
    }[] = (
      [
        { id: 'up', from: p0, to: p1, colorVar: 'var(--krf-up)' },
        { id: 'down', from: p1, to: p2, colorVar: 'var(--krf-down)' },
        { id: 'out', from: p2, to: p3, colorVar: 'var(--krf-out)' },
        { id: 'in', from: p3, to: p4, colorVar: 'var(--krf-in)' }
      ] as const
    ).map((v) => {
      const sx1 = mapX(v.from.re);
      const sy1 = mapY(v.from.im);
      const sx2 = mapX(v.to.re);
      const sy2 = mapY(v.to.im);
      const len = Math.hypot(sx2 - sx1, sy2 - sy1);
      const arrow =
        len >= 10 ? buildArrowPolygon(sx2, sy2, (sx2 - sx1) / len, (sy2 - sy1) / len, 8, 3.8) : null;
      return { ...v, sx1, sy1, sx2, sy2, arrow };
    });

    const tx = mapX(target.re);
    const ty = mapY(target.im);
    const targetOnRight = tx > dims.padL + plotW * 0.62;
    const targetLabelX = targetOnRight ? tx - 9 : tx + 9;
    const targetLabelY = clamp(ty - 9, dims.padT + 15, dims.padT + plotH - 8);
    const targetLabelAnchor: 'start' | 'end' = targetOnRight ? 'end' : 'start';

    return {
      dims,
      plotW,
      plotH,
      mapX,
      mapY,
      xTicks,
      yTicks,
      vectors,
      p2,
      bankLim,
      target,
      tx,
      ty,
      targetLabelX,
      targetLabelY,
      targetLabelAnchor
    };
  }, [isRightCompact, evalData]);

  /* --------------------------------------------------------------------------
   * 右パネル（表示 2）：対数座標 u = log x 上の実被積分関数と両裾野
   * -------------------------------------------------------------------------- */
  const realTailChart = useMemo(() => {
    const dims = isRightCompact
      ? { W: 300, H: 276, padL: 44, padR: 14, padT: 24, padB: 38, tickFs: 11, labelFs: 11.5 }
      : { W: 420, H: 356, padL: 50, padR: 16, padT: 26, padB: 42, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const mapX = (u: number) =>
      dims.padL + ((u - U_PLOT_MIN) / (U_PLOT_MAX - U_PLOT_MIN)) * plotW;
    const mapY = (y: number) => dims.padT + (1 - y / REAL_CURVE_Y_MAX) * plotH;

    const uIn = Math.log(params.r);
    const uOut = Math.log(params.R);
    const baseY = mapY(0);

    const buildAreaPath = (uStart: number, uEnd: number, steps: number): string => {
      if (uEnd <= uStart) return '';
      const pts: string[] = [`M ${mapX(uStart).toFixed(2)} ${baseY.toFixed(2)}`];
      for (let i = 0; i <= steps; i += 1) {
        const u = uStart + ((uEnd - uStart) * i) / steps;
        const y = realIntegrandLogU(params.s, u);
        pts.push(`L ${mapX(u).toFixed(2)} ${mapY(y).toFixed(2)}`);
      }
      pts.push(`L ${mapX(uEnd).toFixed(2)} ${baseY.toFixed(2)} Z`);
      return pts.join(' ');
    };

    const curveCmds: string[] = [];
    const totalSteps = 180;
    for (let i = 0; i <= totalSteps; i += 1) {
      const u = U_PLOT_MIN + ((U_PLOT_MAX - U_PLOT_MIN) * i) / totalSteps;
      const y = realIntegrandLogU(params.s, u);
      curveCmds.push(`${i === 0 ? 'M' : 'L'} ${mapX(u).toFixed(2)} ${mapY(y).toFixed(2)}`);
    }

    const xTicks = isRightCompact ? [-6, -3, 0, 3, 6] : [-6, -4, -2, 0, 2, 4, 6];
    const yTicks = [0, 0.2, 0.4, 0.6];

    return {
      dims,
      plotW,
      plotH,
      mapX,
      mapY,
      uIn,
      uOut,
      xIn: mapX(uIn),
      xOut: mapX(uOut),
      leftAreaPath: buildAreaPath(U_PLOT_MIN, uIn, 48),
      midAreaPath: buildAreaPath(uIn, uOut, 96),
      rightAreaPath: buildAreaPath(uOut, U_PLOT_MAX, 48),
      curvePath: curveCmds.join(' '),
      xTicks,
      yTicks
    };
  }, [isRightCompact, params.s, params.r, params.R]);

  const isNearPole = evalData.minDistToPole <= POLE_PROXIMITY_WARN + 1e-9;
  const activeSegMeta = SEGMENT_META[currentSample.segment];

  // パラメータに応じた動的インサイト（図の外に簡潔に表示）
  const dynamicInsight = useMemo(() => {
    if (isNearPole) {
      return {
        warn: true,
        node: (
          <>
            極 <MathInline tex="z = -1" /> までの最小距離が{' '}
            <span className="krf-mono">{evalData.minDistToPole.toFixed(2)}</span>{' '}
            まで縮まり、円弧の ML 上界の分母が小さくなって評価が緩みます。それでも極を囲む限り、4 区間の複素積分の和は厳密値{' '}
            <MathInline tex="2\pi i\operatorname{Res}_{z=-1} f(z)" /> に一致し続けます。
          </>
        )
      };
    }
    if (params.s <= 0.3 && params.r <= 0.08) {
      return {
        warn: false,
        node: (
          <>
            <MathInline tex={`r = ${params.r.toFixed(2)}`} /> は見た目にはごく小さいのに、
            <MathInline tex={`s = ${params.s.toFixed(2)}`} /> では{' '}
            <MathInline tex={`r^s \\approx ${Math.pow(params.r, params.s).toFixed(3)}`} />{' '}
            の減衰が緩やかなため内円積分 <MathInline tex="I_{\mathrm{in}}" /> と左裾野（全体の約{' '}
            <span className="krf-mono">{(evalData.innerTailRatio * 100).toFixed(0)}%</span>
            ）が大きく残ります。
          </>
        )
      };
    }
    if (params.s >= 0.7 && params.R >= 10) {
      return {
        warn: false,
        node: (
          <>
            <MathInline tex={`s = ${params.s.toFixed(2)}`} /> では{' '}
            <MathInline tex={`R^{s-1} \\approx ${Math.pow(params.R, params.s - 1).toFixed(3)}`} />{' '}
            の減衰が遅いため、<MathInline tex={`R = ${params.R.toFixed(2)}`} /> でも外円積分{' '}
            <MathInline tex="I_{\mathrm{out}}" /> と右裾野がはっきりと残ります。
          </>
        )
      };
    }
    if (params.delta <= 0.03) {
      return {
        warn: false,
        node: (
          <>
            第 1 段階（固定した <MathInline tex="r, R" /> で{' '}
            <MathInline tex="\delta \to 0+" />）に近づいています。両岸の和{' '}
            <MathInline tex="I_{\mathrm{up}} + I_{\mathrm{down}}" /> は{' '}
            <MathInline tex="(1 - e^{2\pi i s})\int_r^R \frac{x^{s-1}}{1+x}\,dx" />{' '}
            に近づきますが、有限の <MathInline tex="\delta > 0" /> ではまだ両岸の極限値とのずれがあります。両岸の和と留数定理で得る閉路全体の和との差は、内円{' '}
            <MathInline tex="I_{\mathrm{in}}" /> と外円 <MathInline tex="I_{\mathrm{out}}" />{' '}
            の 2 本の円弧の寄与が埋めており、全区間実積分との差である両裾野は第 2 段階の{' '}
            <MathInline tex="r \to 0+,\ R \to \infty" /> で縮みます。
          </>
        )
      };
    }
    return {
      warn: false,
      node: (
        <>
          まず <MathInline tex="r, R" /> を固定したまま <MathInline tex="\delta" />{' '}
          を小さくすると両岸が <MathInline tex="(1 - e^{2\pi i s})\int_r^R \frac{x^{s-1}}{1+x}\,dx" />{' '}
          に収束し（第 1 段階）、続いて <MathInline tex="r" /> を小さく・
          <MathInline tex="R" /> を大きくすると両円弧が <MathInline tex="0" />{' '}
          へ縮んで全区間公式 <MathInline tex="\frac{\pi}{\sin\pi s}" /> が現れます（第 2 段階）。
        </>
      )
    };
  }, [isNearPole, evalData.minDistToPole, evalData.innerTailRatio, params.s, params.r, params.R, params.delta]);

  const leftClipId = `${uid}-left-clip`;
  const rightVecClipId = `${uid}-rvec-clip`;
  const rightRealClipId = `${uid}-rreal-clip`;

  return (
    <section className="krf-fig" aria-label="対話型図解 8.1：鍵穴周回路と極の留数">
      <div className="krf-fig-head">
        <h4 className="krf-fig-title">
          対話型図解 8.1：鍵穴周回路と極 <MathInline tex="z = -1" /> の留数
        </h4>
        <p className="krf-fig-sub">
          正実軸 <MathInline tex="[0, +\infty)" /> を切断して{' '}
          <MathInline tex="0 < \arg z < 2\pi" /> の枝を選び、4 区間の複素積分を実測して留数定理と実積分公式{' '}
          <MathInline tex="\int_0^\infty \frac{x^{s-1}}{1+x}\,dx = \frac{\pi}{\sin\pi s}" />{' '}
          の繋がりを確かめます（定理は <MathInline tex="0 < \operatorname{Re}(s) < 1" />{' '}
          の複素 <MathInline tex="s" /> で成り立ち、本図では実数{' '}
          <MathInline tex="s \in [0.20, 0.80]" /> を動かします）。
        </p>
      </div>

      {/* プリセット・リセット・状態バー */}
      <div className="krf-toolbar">
        <div className="krf-toolbar-top">
          <span className="krf-toolbar-label">観察プリセット（予想 → 操作）</span>
          <div className="krf-toolbar-actions">
            <span
              className={`krf-status-pill ${isNearPole ? 'is-amber' : 'is-ok'}`}
              role="status"
              aria-live="polite"
            >
              {isNearPole
                ? `極 −1 に接近（最小距離 ${evalData.minDistToPole.toFixed(2)}）`
                : `閉路和と 2πi Res の差 ${formatSmallError(evalData.closedResidualError)}`}
            </span>
            <button
              type="button"
              className="krf-chip-btn is-sm is-reset"
              onClick={handleReset}
            >
              リセット
            </button>
          </div>
        </div>
        <div className="krf-preset-row" role="group" aria-label="観察プリセット">
          {SCENARIO_PRESETS.map((preset) => {
            const active = isPresetActive(preset);
            return (
              <button
                key={preset.id}
                type="button"
                className={`krf-chip-btn is-sm${active ? ' is-active' : ''}`}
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
      <div className="krf-panels-grid">
        {/* 左パネル：複素 z 平面の鍵穴周回路 */}
        <div className="krf-plot-card">
          <div className="krf-plot-head">
            <span className="krf-plot-heading">
              複素 <MathInline tex="z" /> 平面：鍵穴周回路{' '}
              <MathInline tex="\Gamma_{r,R,\delta}" />
            </span>
            <span className="krf-plot-note">縦横 1:1・ドラッグ／矢印キーで巡回</span>
          </div>

          <div ref={leftWrapRef} className="krf-svg-wrap">
            <svg
              ref={planeSvgRef}
              className="krf-svg is-interactive"
              viewBox={`0 0 ${leftGeometry.dims.W} ${leftGeometry.dims.H}`}
              tabIndex={0}
              role="application"
              aria-label={`鍵穴周回路の複素平面図。現在 ${activeSegMeta.badge}、半径 ${currentSample.radius.toFixed(2)}、偏角 ${formatRadDeg(currentSample.arg)}。${leftGeometry.isCurrentPointOutOfView ? '現在点は拡大表示範囲の外にあります。' : ''}ドラッグまたは矢印キー（Shift併用で微調整、PageUp・PageDown、Home・End）で巡回位置を移動できます。`}
              onPointerDown={handlePlanePointerDown}
              onPointerMove={handlePlanePointerMove}
              onPointerUp={handlePlanePointerUp}
              onPointerCancel={handlePlanePointerUp}
              onKeyDown={handlePlaneKeyDown}
            >
              <defs>
                <clipPath id={leftClipId}>
                  <rect
                    x={leftGeometry.dims.padL}
                    y={leftGeometry.dims.padT}
                    width={leftGeometry.plotW}
                    height={leftGeometry.plotH}
                  />
                </clipPath>
              </defs>

              <rect
                x={leftGeometry.dims.padL}
                y={leftGeometry.dims.padT}
                width={leftGeometry.plotW}
                height={leftGeometry.plotH}
                fill="var(--bg-sub)"
              />

              {/* X グリッド・目盛り */}
              {leftGeometry.xTicks.map((xv) => {
                const px = leftGeometry.mapX(xv);
                const isAxis = Math.abs(xv) < 1e-9;
                return (
                  <g key={`lx-${xv}`}>
                    <line
                      x1={px}
                      y1={leftGeometry.dims.padT}
                      x2={px}
                      y2={leftGeometry.dims.padT + leftGeometry.plotH}
                      stroke={isAxis ? 'var(--krf-axis)' : 'var(--krf-grid)'}
                      strokeWidth={isAxis ? '1.2' : '1'}
                    />
                    <text
                      x={px}
                      y={leftGeometry.dims.padT + leftGeometry.plotH + 16}
                      textAnchor="middle"
                      fontSize={leftGeometry.dims.tickFs}
                      className="krf-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(xv)}
                    </text>
                  </g>
                );
              })}

              {/* Y グリッド・目盛り */}
              {leftGeometry.yTicks.map((yv) => {
                const py = leftGeometry.mapY(yv);
                const isAxis = Math.abs(yv) < 1e-9;
                return (
                  <g key={`ly-${yv}`}>
                    <line
                      x1={leftGeometry.dims.padL}
                      y1={py}
                      x2={leftGeometry.dims.padL + leftGeometry.plotW}
                      y2={py}
                      stroke={isAxis ? 'var(--krf-axis)' : 'var(--krf-grid)'}
                      strokeWidth={isAxis ? '1.2' : '1'}
                    />
                    <text
                      x={leftGeometry.dims.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={leftGeometry.dims.tickFs}
                      className="krf-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(yv)}
                    </text>
                  </g>
                );
              })}

              {/* クリップ内の幾何要素 */}
              <g clipPath={`url(#${leftClipId})`}>
                {/* 単位円 |z| = 1 の補助破線（r < 1 < R の目印） */}
                {leftGeometry.unitCircleRadiusPx >= 8 &&
                  leftGeometry.unitCircleRadiusPx <= leftGeometry.plotW * 2.5 && (
                    <circle
                      cx={leftGeometry.mapX(0)}
                      cy={leftGeometry.mapY(0)}
                      r={leftGeometry.unitCircleRadiusPx}
                      fill="none"
                      stroke="var(--text-sub)"
                      strokeOpacity="0.28"
                      strokeWidth="1"
                      strokeDasharray="3,3"
                    />
                  )}

                {/* 正実軸の切断 [0, +∞) */}
                <line
                  x1={leftGeometry.mapX(0)}
                  y1={leftGeometry.mapY(0)}
                  x2={leftGeometry.dims.padL + leftGeometry.plotW}
                  y2={leftGeometry.mapY(0)}
                  stroke="var(--krf-cut)"
                  strokeWidth={leftGeometry.isBanksCrowded ? '1.6' : '2.4'}
                  strokeDasharray="6,4"
                />

                {/* 全体表示で内円が極小のときの原点位置インジケータ（極と近接時は接触回避のため省略） */}
                {leftGeometry.isInnerTiny && !leftGeometry.isPoleOriginCrowded && (
                  <circle
                    cx={leftGeometry.mapX(0)}
                    cy={leftGeometry.mapY(0)}
                    r="6.5"
                    fill="none"
                    stroke="var(--krf-in)"
                    strokeWidth="1.3"
                    strokeDasharray="2,2"
                    opacity="0.85"
                  />
                )}

                {/* 鍵穴周回路の 4 区間（選択中区間をわずかに強調） */}
                <path
                  d={leftGeometry.pathOut}
                  fill="none"
                  stroke="var(--krf-out)"
                  strokeWidth={currentSample.segment === 'out' ? '3.4' : '2.3'}
                  strokeLinecap="round"
                />
                <path
                  d={leftGeometry.pathUp}
                  fill="none"
                  stroke="var(--krf-up)"
                  strokeWidth={currentSample.segment === 'up' ? '3.4' : '2.3'}
                  strokeLinecap="round"
                />
                <path
                  d={leftGeometry.pathDown}
                  fill="none"
                  stroke="var(--krf-down)"
                  strokeWidth={currentSample.segment === 'down' ? '3.4' : '2.3'}
                  strokeLinecap="round"
                />
                <path
                  d={leftGeometry.pathIn}
                  fill="none"
                  stroke="var(--krf-in)"
                  strokeWidth={currentSample.segment === 'in' ? '3.4' : '2.3'}
                  strokeLinecap="round"
                />

                {/* 4 区間の向き矢印 */}
                {leftGeometry.arrowUp && (
                  <polygon points={leftGeometry.arrowUp} fill="var(--krf-up)" />
                )}
                {leftGeometry.arrowOutTop && (
                  <polygon points={leftGeometry.arrowOutTop} fill="var(--krf-out)" />
                )}
                {leftGeometry.arrowOutBottom && (
                  <polygon points={leftGeometry.arrowOutBottom} fill="var(--krf-out)" />
                )}
                {leftGeometry.arrowDown && (
                  <polygon points={leftGeometry.arrowDown} fill="var(--krf-down)" />
                )}
                {leftGeometry.arrowInTop && (
                  <polygon points={leftGeometry.arrowInTop} fill="var(--krf-in)" />
                )}

                {/* 現在点までの動径線と偏角アーク arg z ∈ (0, 2π) */}
                <line
                  x1={leftGeometry.mapX(0)}
                  y1={leftGeometry.mapY(0)}
                  x2={leftGeometry.curX}
                  y2={leftGeometry.curY}
                  stroke={activeSegMeta.colorVar}
                  strokeWidth="1.2"
                  strokeDasharray="3,2.5"
                  opacity="0.72"
                />
                {leftGeometry.argArcPath && (
                  <path
                    d={leftGeometry.argArcPath}
                    fill="none"
                    stroke={activeSegMeta.colorVar}
                    strokeWidth="1.5"
                    opacity="0.88"
                  />
                )}

                {/* 原点 0（分岐点：極と近接時のみ小さく簡略化し真値座標のまま分離） */}
                <circle
                  cx={leftGeometry.mapX(0)}
                  cy={leftGeometry.mapY(0)}
                  r={
                    leftGeometry.isPoleOriginVeryCrowded
                      ? '1.2'
                      : leftGeometry.isPoleOriginCrowded
                        ? '1.9'
                        : '2.8'
                  }
                  fill={leftGeometry.isPoleOriginVeryCrowded ? 'var(--krf-cut)' : 'var(--bg-main)'}
                  stroke={leftGeometry.isPoleOriginVeryCrowded ? 'none' : 'var(--krf-cut)'}
                  strokeWidth={leftGeometry.isPoleOriginCrowded ? '1.2' : '1.6'}
                />

                {/* 極 z = −1（× 印：真値座標維持、極と原点の強近接時のみ記号サイズを縮小） */}
                {leftGeometry.poleVisible && (
                  <g
                    transform={`translate(${leftGeometry.mapX(-1).toFixed(2)}, ${leftGeometry.mapY(0).toFixed(2)})`}
                  >
                    <circle
                      r={
                        leftGeometry.isPoleOriginVeryCrowded
                          ? '4.2'
                          : isNearPole
                            ? '11.5'
                            : '7.5'
                      }
                      fill="var(--krf-pole-halo)"
                      stroke={isNearPole ? 'var(--krf-pole)' : 'none'}
                      strokeWidth="1.2"
                      strokeDasharray="2.5,2"
                    />
                    <line
                      x1={leftGeometry.isPoleOriginVeryCrowded ? '-2.6' : '-4.8'}
                      y1={leftGeometry.isPoleOriginVeryCrowded ? '-2.6' : '-4.8'}
                      x2={leftGeometry.isPoleOriginVeryCrowded ? '2.6' : '4.8'}
                      y2={leftGeometry.isPoleOriginVeryCrowded ? '2.6' : '4.8'}
                      stroke="var(--krf-pole)"
                      strokeWidth={leftGeometry.isPoleOriginVeryCrowded ? '1.8' : '2.3'}
                      strokeLinecap="round"
                    />
                    <line
                      x1={leftGeometry.isPoleOriginVeryCrowded ? '2.6' : '4.8'}
                      y1={leftGeometry.isPoleOriginVeryCrowded ? '-2.6' : '-4.8'}
                      x2={leftGeometry.isPoleOriginVeryCrowded ? '-2.6' : '-4.8'}
                      y2={leftGeometry.isPoleOriginVeryCrowded ? '2.6' : '4.8'}
                      stroke="var(--krf-pole)"
                      strokeWidth={leftGeometry.isPoleOriginVeryCrowded ? '1.8' : '2.3'}
                      strokeLinecap="round"
                    />
                    <text
                      x={leftGeometry.isPoleOriginVeryCrowded ? '-5' : '-7'}
                      y={leftGeometry.isPoleOriginVeryCrowded ? '15' : '17'}
                      textAnchor="end"
                      fontSize={leftGeometry.dims.tickFs}
                      fontWeight="700"
                      className="krf-svg-math"
                      fill="var(--krf-pole)"
                      stroke="var(--bg-sub)"
                      strokeWidth="3.2"
                      paintOrder="stroke"
                    >
                      −1
                    </text>
                  </g>
                )}

                {/* 現在の巡回点 z(p) */}
                <circle
                  cx={leftGeometry.curX}
                  cy={leftGeometry.curY}
                  r="5.6"
                  fill={activeSegMeta.colorVar}
                  stroke="var(--bg-main)"
                  strokeWidth="2.1"
                />
              </g>

              {/* 外枠と軸タイトル */}
              <rect
                x={leftGeometry.dims.padL}
                y={leftGeometry.dims.padT}
                width={leftGeometry.plotW}
                height={leftGeometry.plotH}
                fill="none"
                stroke="var(--text-sub)"
                strokeWidth="1.1"
              />
              <text
                x={leftGeometry.dims.padL + leftGeometry.plotW * 0.5}
                y={leftGeometry.dims.H - 6}
                textAnchor="middle"
                fontSize={leftGeometry.dims.labelFs}
                className="krf-svg-math"
                fill="var(--text-sub)"
              >
                Re(
                <tspan className="krf-svg-math-it">z</tspan>)
              </text>
              <text
                x={13}
                y={leftGeometry.dims.padT + leftGeometry.plotH * 0.5}
                textAnchor="middle"
                fontSize={leftGeometry.dims.labelFs}
                className="krf-svg-math"
                fill="var(--text-sub)"
                transform={`rotate(-90 13 ${leftGeometry.dims.padT + leftGeometry.plotH * 0.5})`}
              >
                Im(
                <tspan className="krf-svg-math-it">z</tspan>)
              </text>
            </svg>
          </div>

          <div className="krf-plot-subbar">
            <div className="krf-segmented" role="group" aria-label="複素平面の表示範囲">
              {(
                [
                  { id: 'full', label: '全体表示' },
                  { id: 'pole', label: '極 −1・内円' },
                  { id: 'inner', label: '原点・内円拡大' }
                ] as const
              ).map((zOpt) => (
                <button
                  key={zOpt.id}
                  type="button"
                  className={`krf-segmented-btn${zoomMode === zOpt.id ? ' is-active' : ''}`}
                  aria-pressed={zoomMode === zOpt.id}
                  onClick={() => setZoomMode(zOpt.id)}
                >
                  {zOpt.label}
                </button>
              ))}
            </div>
          </div>

          {leftGeometry.isCurrentPointOutOfView && (
            <div className="krf-mini-hint is-info krf-mini-hint-row" role="status">
              <span>
                拡大表示中のため、現在の巡回点 <MathInline tex="z(p)" />（{activeSegMeta.badge}・
                <MathInline tex={`\\lvert z\\rvert = ${currentSample.radius.toFixed(2)}`} />
                ）は表示範囲の外にあります。「全体表示」へ切り替えると現在点を確認できます。
              </span>
              <button
                type="button"
                className="krf-chip-btn is-sm"
                onClick={() => setZoomMode('full')}
              >
                全体表示へ
              </button>
            </div>
          )}

          {(leftGeometry.isInnerTiny ||
            leftGeometry.isPoleOriginCrowded ||
            leftGeometry.isBanksCrowded) && (
            <p className="krf-mini-hint">
              座標は真値のまま描画しているため、現在の縮尺では
              {leftGeometry.isPoleOriginCrowded ? (
                <>
                  原点・内円 <MathInline tex="C_r" />（半径 {params.r.toFixed(2)}）と極{' '}
                  <MathInline tex="z = -1" /> が近接
                  {leftGeometry.isBanksCrowded ? (
                    <>
                      し、角 <MathInline tex={`\\delta = ${params.delta.toFixed(2)}`} /> rad の上下岸{' '}
                      <MathInline tex="L_\pm" /> が切断と重なって見えます。上の「極 −1・内円」で極と内円の分離を、「原点・内円拡大」や{' '}
                      <MathInline tex="\delta" /> を広げる操作で内円の向きと上下岸の開きを確認できます。
                    </>
                  ) : (
                    <>
                      して見えます。上の「極 −1・内円」で極と内円の分離を、「原点・内円拡大」で内円の向きと角{' '}
                      <MathInline tex="\delta" /> を確認できます。
                    </>
                  )}
                </>
              ) : leftGeometry.isInnerTiny ? (
                <>
                  内円 <MathInline tex="C_r" />（半径 {params.r.toFixed(2)}）が原点周りの点線位置に小さく収まり
                  {leftGeometry.isBanksCrowded ? (
                    <>
                      、角 <MathInline tex={`\\delta = ${params.delta.toFixed(2)}`} /> rad の上下岸{' '}
                      <MathInline tex="L_\pm" /> も切断と重なって見えます。上の「原点・内円拡大」や{' '}
                      <MathInline tex="\delta" /> を広げる操作で内円の向きと上下岸の開きを確認できます。
                    </>
                  ) : (
                    <>
                      ます。上の「原点・内円拡大」で時計回りの向きと角 <MathInline tex="\delta" />{' '}
                      を拡大確認できます。
                    </>
                  )}
                </>
              ) : (
                <>
                  角 <MathInline tex={`\\delta = ${params.delta.toFixed(2)}`} /> rad の上下岸{' '}
                  <MathInline tex="L_\pm" /> が切断 <MathInline tex="[0, +\infty)" />{' '}
                  に重なって見えます。
                  {zoomMode === 'inner' ? (
                    <>
                      <MathInline tex="\delta" /> を少し広げると上下岸と切断の分離を確認できます。
                    </>
                  ) : (
                    <>
                      上の「原点・内円拡大」や <MathInline tex="\delta" />{' '}
                      を広げる操作で上下岸と切断の分離を確認できます。
                    </>
                  )}
                </>
              )}
            </p>
          )}

          <div className="krf-legend" aria-label="鍵穴周回路の凡例">
            <span className="krf-legend-item">
              <span className="krf-swatch-line" style={{ backgroundColor: 'var(--krf-up)' }} aria-hidden="true" />
              <span>① 上岸 <MathInline tex="L_+" />（外向き）</span>
            </span>
            <span className="krf-legend-item">
              <span className="krf-swatch-line" style={{ backgroundColor: 'var(--krf-out)' }} aria-hidden="true" />
              <span>② 外円 <MathInline tex="C_R" />（反時計）</span>
            </span>
            <span className="krf-legend-item">
              <span className="krf-swatch-line" style={{ backgroundColor: 'var(--krf-down)' }} aria-hidden="true" />
              <span>③ 下岸 <MathInline tex="L_-" />（内向き）</span>
            </span>
            <span className="krf-legend-item">
              <span className="krf-swatch-line" style={{ backgroundColor: 'var(--krf-in)' }} aria-hidden="true" />
              <span>④ 内円 <MathInline tex="C_r" />（時計）</span>
            </span>
            <span className="krf-legend-item">
              <span className="krf-swatch-pole" aria-hidden="true">×</span>
              <span>極 <MathInline tex="z = -1" /></span>
            </span>
            <span className="krf-legend-item">
              <span className="krf-swatch-dashed" style={{ color: 'var(--krf-cut)' }} aria-hidden="true" />
              <span>切断 <MathInline tex="[0, +\infty)" /></span>
            </span>
          </div>
        </div>

        {/* 右パネル：積分ベクトル和 / 実積分と裾野 */}
        <div className="krf-plot-card">
          <div className="krf-plot-head">
            <span className="krf-plot-heading">
              {rightMode === 'vectors' ? (
                <>4 区間の複素積分ベクトル和</>
              ) : (
                <>
                  実積分の密度 <MathInline tex="\frac{e^{su}}{1+e^u}" />（
                  <MathInline tex="u = \log x" />）
                </>
              )}
            </span>
            <div className="krf-segmented" role="group" aria-label="右パネルの表示切替">
              <button
                type="button"
                className={`krf-segmented-btn${rightMode === 'vectors' ? ' is-active' : ''}`}
                aria-pressed={rightMode === 'vectors'}
                onClick={() => setRightMode('vectors')}
              >
                積分ベクトル和
              </button>
              <button
                type="button"
                className={`krf-segmented-btn${rightMode === 'real-tail' ? ' is-active' : ''}`}
                aria-pressed={rightMode === 'real-tail'}
                onClick={() => setRightMode('real-tail')}
              >
                実積分と裾野
              </button>
            </div>
          </div>

          <div ref={rightWrapRef} className="krf-svg-wrap">
            {rightMode === 'vectors' ? (
              <svg
                className="krf-svg"
                viewBox={`0 0 ${vectorChart.dims.W} ${vectorChart.dims.H}`}
                role="img"
                aria-label={`4 区間の複素積分ベクトルを原点から繋いだ図。数値近似の閉路和の終点が厳密値 2πi Res = ${formatComplex(evalData.exactTwoPiIRes, 4)} に重なっています（絶対差 ${formatSmallError(evalData.closedResidualError)}）。`}
              >
                <defs>
                  <clipPath id={rightVecClipId}>
                    <rect
                      x={vectorChart.dims.padL}
                      y={vectorChart.dims.padT}
                      width={vectorChart.plotW}
                      height={vectorChart.plotH}
                    />
                  </clipPath>
                </defs>

                <rect
                  x={vectorChart.dims.padL}
                  y={vectorChart.dims.padT}
                  width={vectorChart.plotW}
                  height={vectorChart.plotH}
                  fill="var(--bg-sub)"
                />

                {vectorChart.xTicks.map((xv) => {
                  const px = vectorChart.mapX(xv);
                  const isAxis = Math.abs(xv) < 1e-9;
                  return (
                    <g key={`vx-${xv}`}>
                      <line
                        x1={px}
                        y1={vectorChart.dims.padT}
                        x2={px}
                        y2={vectorChart.dims.padT + vectorChart.plotH}
                        stroke={isAxis ? 'var(--krf-axis)' : 'var(--krf-grid)'}
                        strokeWidth={isAxis ? '1.2' : '1'}
                      />
                      <text
                        x={px}
                        y={vectorChart.dims.padT + vectorChart.plotH + 16}
                        textAnchor="middle"
                        fontSize={vectorChart.dims.tickFs}
                        className="krf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(xv)}
                      </text>
                    </g>
                  );
                })}

                {vectorChart.yTicks.map((yv) => {
                  const py = vectorChart.mapY(yv);
                  const isAxis = Math.abs(yv) < 1e-9;
                  return (
                    <g key={`vy-${yv}`}>
                      <line
                        x1={vectorChart.dims.padL}
                        y1={py}
                        x2={vectorChart.dims.padL + vectorChart.plotW}
                        y2={py}
                        stroke={isAxis ? 'var(--krf-axis)' : 'var(--krf-grid)'}
                        strokeWidth={isAxis ? '1.2' : '1'}
                      />
                      <text
                        x={vectorChart.dims.padL - 7}
                        y={py + 4}
                        textAnchor="end"
                        fontSize={vectorChart.dims.tickFs}
                        className="krf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(yv)}
                      </text>
                    </g>
                  );
                })}

                <g clipPath={`url(#${rightVecClipId})`}>
                  {/* 原点 0 → 両岸の和への補助破線 */}
                  <line
                    x1={vectorChart.mapX(0)}
                    y1={vectorChart.mapY(0)}
                    x2={vectorChart.mapX(vectorChart.p2.re)}
                    y2={vectorChart.mapY(vectorChart.p2.im)}
                    stroke="var(--krf-limit)"
                    strokeWidth="1.2"
                    strokeDasharray="4,3"
                    opacity="0.7"
                  />

                  {/* 4 区間ベクトル連鎖（上岸 → 下岸 → 外円 → 内円） */}
                  {vectorChart.vectors.map((vec) => {
                    const isActive = currentSample.segment === vec.id;
                    return (
                      <g key={vec.id}>
                        <line
                          x1={vec.sx1}
                          y1={vec.sy1}
                          x2={vec.sx2}
                          y2={vec.sy2}
                          stroke={vec.colorVar}
                          strokeWidth={isActive ? '3.4' : '2.4'}
                          strokeLinecap="round"
                        />
                        {vec.arrow && <polygon points={vec.arrow} fill={vec.colorVar} />}
                      </g>
                    );
                  })}

                  {/* 原点 0 */}
                  <circle
                    cx={vectorChart.mapX(0)}
                    cy={vectorChart.mapY(0)}
                    r="3.2"
                    fill="var(--bg-main)"
                    stroke="var(--text-main)"
                    strokeWidth="1.5"
                  />

                  {/* 固定 (r, R) の δ → 0+ 両岸極限 (1 − e^{2πis})∫_r^R */}
                  <circle
                    cx={vectorChart.mapX(vectorChart.bankLim.re)}
                    cy={vectorChart.mapY(vectorChart.bankLim.im)}
                    r="5.2"
                    fill="none"
                    stroke="var(--krf-limit)"
                    strokeWidth="2"
                  />

                  {/* 厳密値 2πi Res_{z=-1} f(z)（ひし形マーカー） */}
                  <polygon
                    points={`${vectorChart.tx.toFixed(2)},${(vectorChart.ty - 6.5).toFixed(2)} ${(vectorChart.tx + 6.5).toFixed(2)},${vectorChart.ty.toFixed(2)} ${vectorChart.tx.toFixed(2)},${(vectorChart.ty + 6.5).toFixed(2)} ${(vectorChart.tx - 6.5).toFixed(2)},${vectorChart.ty.toFixed(2)}`}
                    fill="var(--krf-pole)"
                    stroke="var(--bg-main)"
                    strokeWidth="1.5"
                  />
                  <text
                    x={vectorChart.targetLabelX}
                    y={vectorChart.targetLabelY}
                    textAnchor={vectorChart.targetLabelAnchor}
                    fontSize={vectorChart.dims.tickFs}
                    fontWeight="700"
                    className="krf-svg-math"
                    fill="var(--krf-pole)"
                    stroke="var(--bg-sub)"
                    strokeWidth="3.4"
                    paintOrder="stroke"
                  >
                    2πi Res
                  </text>
                </g>

                <rect
                  x={vectorChart.dims.padL}
                  y={vectorChart.dims.padT}
                  width={vectorChart.plotW}
                  height={vectorChart.plotH}
                  fill="none"
                  stroke="var(--text-sub)"
                  strokeWidth="1.1"
                />
                <text
                  x={vectorChart.dims.padL + vectorChart.plotW * 0.5}
                  y={vectorChart.dims.H - 6}
                  textAnchor="middle"
                  fontSize={vectorChart.dims.labelFs}
                  className="krf-svg-math"
                  fill="var(--text-sub)"
                >
                  Re(∫)
                </text>
                <text
                  x={13}
                  y={vectorChart.dims.padT + vectorChart.plotH * 0.5}
                  textAnchor="middle"
                  fontSize={vectorChart.dims.labelFs}
                  className="krf-svg-math"
                  fill="var(--text-sub)"
                  transform={`rotate(-90 13 ${vectorChart.dims.padT + vectorChart.plotH * 0.5})`}
                >
                  Im(∫)
                </text>
              </svg>
            ) : (
              <svg
                className="krf-svg"
                viewBox={`0 0 ${realTailChart.dims.W} ${realTailChart.dims.H}`}
                role="img"
                aria-label={`対数座標 u = log x の表示窓 [-6, 6] 上の実被積分関数 e^(su)/(1+e^u) のグラフ。有限区間 u ∈ [log r, log R]（x ∈ [r, R]）と表示窓内の左右の裾野を色分け表示しています。裾野は図外（u < -6, u > 6）にも続いており、全区間 (-∞, +∞) の面積が厳密値 π/sin(πs) に一致します。`}
              >
                <defs>
                  <clipPath id={rightRealClipId}>
                    <rect
                      x={realTailChart.dims.padL}
                      y={realTailChart.dims.padT}
                      width={realTailChart.plotW}
                      height={realTailChart.plotH}
                    />
                  </clipPath>
                </defs>

                <rect
                  x={realTailChart.dims.padL}
                  y={realTailChart.dims.padT}
                  width={realTailChart.plotW}
                  height={realTailChart.plotH}
                  fill="var(--bg-sub)"
                />

                {realTailChart.xTicks.map((xv) => {
                  const px = realTailChart.mapX(xv);
                  const isAxis = xv === 0;
                  return (
                    <g key={`rx-${xv}`}>
                      <line
                        x1={px}
                        y1={realTailChart.dims.padT}
                        x2={px}
                        y2={realTailChart.dims.padT + realTailChart.plotH}
                        stroke={isAxis ? 'var(--krf-axis)' : 'var(--krf-grid)'}
                        strokeWidth={isAxis ? '1.1' : '1'}
                      />
                      <text
                        x={px}
                        y={realTailChart.dims.padT + realTailChart.plotH + 16}
                        textAnchor="middle"
                        fontSize={realTailChart.dims.tickFs}
                        className="krf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(xv)}
                      </text>
                    </g>
                  );
                })}

                {realTailChart.yTicks.map((yv) => {
                  const py = realTailChart.mapY(yv);
                  return (
                    <g key={`ry-${yv}`}>
                      <line
                        x1={realTailChart.dims.padL}
                        y1={py}
                        x2={realTailChart.dims.padL + realTailChart.plotW}
                        y2={py}
                        stroke="var(--krf-grid)"
                      />
                      <text
                        x={realTailChart.dims.padL - 7}
                        y={py + 4}
                        textAnchor="end"
                        fontSize={realTailChart.dims.tickFs}
                        className="krf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(yv)}
                      </text>
                    </g>
                  );
                })}

                <g clipPath={`url(#${rightRealClipId})`}>
                  <path d={realTailChart.leftAreaPath} fill="var(--krf-area-in)" />
                  <path d={realTailChart.midAreaPath} fill="var(--krf-area-mid)" />
                  <path d={realTailChart.rightAreaPath} fill="var(--krf-area-out)" />

                  <path
                    d={realTailChart.curvePath}
                    fill="none"
                    stroke="var(--text-main)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />

                  <line
                    x1={realTailChart.xIn}
                    y1={realTailChart.dims.padT}
                    x2={realTailChart.xIn}
                    y2={realTailChart.dims.padT + realTailChart.plotH}
                    stroke="var(--krf-in)"
                    strokeWidth="1.8"
                    strokeDasharray="4,3"
                  />
                  <line
                    x1={realTailChart.xOut}
                    y1={realTailChart.dims.padT}
                    x2={realTailChart.xOut}
                    y2={realTailChart.dims.padT + realTailChart.plotH}
                    stroke="var(--krf-out)"
                    strokeWidth="1.8"
                    strokeDasharray="4,3"
                  />
                </g>

                {/* 上部余白の log r / log R 境界ラベル（左右に分けて重なり防止） */}
                <text
                  x={Math.max(realTailChart.dims.padL + 30, realTailChart.xIn - 4)}
                  y={realTailChart.dims.padT - 6}
                  textAnchor="end"
                  fontSize={realTailChart.dims.tickFs - 0.5}
                  fontWeight="700"
                  className="krf-svg-math"
                  fill="var(--krf-in)"
                >
                  log <tspan className="krf-svg-math-it">r</tspan>
                </text>
                <text
                  x={Math.min(
                    realTailChart.dims.padL + realTailChart.plotW - 30,
                    realTailChart.xOut + 4
                  )}
                  y={realTailChart.dims.padT - 6}
                  textAnchor="start"
                  fontSize={realTailChart.dims.tickFs - 0.5}
                  fontWeight="700"
                  className="krf-svg-math"
                  fill="var(--krf-out)"
                >
                  log <tspan className="krf-svg-math-it">R</tspan>
                </text>

                <rect
                  x={realTailChart.dims.padL}
                  y={realTailChart.dims.padT}
                  width={realTailChart.plotW}
                  height={realTailChart.plotH}
                  fill="none"
                  stroke="var(--text-sub)"
                  strokeWidth="1.1"
                />
                <text
                  x={realTailChart.dims.padL + realTailChart.plotW * 0.5}
                  y={realTailChart.dims.H - 6}
                  textAnchor="middle"
                  fontSize={realTailChart.dims.labelFs}
                  className="krf-svg-math"
                  fill="var(--text-sub)"
                >
                  <tspan className="krf-svg-math-it">u</tspan> = log{' '}
                  <tspan className="krf-svg-math-it">x</tspan>
                </text>
                <text
                  x={13}
                  y={realTailChart.dims.padT + realTailChart.plotH * 0.5}
                  textAnchor="middle"
                  fontSize={realTailChart.dims.labelFs}
                  className="krf-svg-math"
                  fill="var(--text-sub)"
                  transform={`rotate(-90 13 ${realTailChart.dims.padT + realTailChart.plotH * 0.5})`}
                >
                  密度
                </text>
              </svg>
            )}
          </div>

          {rightMode === 'vectors' ? (
            <div className="krf-legend" aria-label="積分ベクトル和の凡例">
              <span className="krf-legend-item">
                <span className="krf-swatch-line" style={{ backgroundColor: 'var(--krf-up)' }} aria-hidden="true" />
                <span><MathInline tex="I_{\mathrm{up}}" /></span>
              </span>
              <span className="krf-legend-item">
                <span className="krf-swatch-line" style={{ backgroundColor: 'var(--krf-down)' }} aria-hidden="true" />
                <span><MathInline tex="I_{\mathrm{down}}" /></span>
              </span>
              <span className="krf-legend-item">
                <span className="krf-swatch-line" style={{ backgroundColor: 'var(--krf-out)' }} aria-hidden="true" />
                <span><MathInline tex="I_{\mathrm{out}}" /></span>
              </span>
              <span className="krf-legend-item">
                <span className="krf-swatch-line" style={{ backgroundColor: 'var(--krf-in)' }} aria-hidden="true" />
                <span><MathInline tex="I_{\mathrm{in}}" /></span>
              </span>
              <span className="krf-legend-item">
                <span className="krf-swatch-ring" style={{ color: 'var(--krf-limit)' }} aria-hidden="true" />
                <span>両岸極限（<MathInline tex="\delta \to 0+" />）</span>
              </span>
              <span className="krf-legend-item">
                <span className="krf-swatch-diamond" style={{ backgroundColor: 'var(--krf-pole)' }} aria-hidden="true" />
                <span>厳密値 <MathInline tex="2\pi i\operatorname{Res}" /></span>
              </span>
            </div>
          ) : (
            <>
              <div className="krf-legend" aria-label="実積分と裾野の凡例">
                <span className="krf-legend-item">
                  <span
                    className="krf-swatch-box"
                    style={{ backgroundColor: 'var(--krf-area-mid)', color: 'var(--krf-up)' }}
                    aria-hidden="true"
                  />
                  <span>
                    有限区間 <MathInline tex="u \in [\log r, \log R]" />（
                    <MathInline tex="x \in [r, R]" />）
                  </span>
                </span>
                <span className="krf-legend-item">
                  <span
                    className="krf-swatch-box"
                    style={{ backgroundColor: 'var(--krf-area-in)', color: 'var(--krf-in)' }}
                    aria-hidden="true"
                  />
                  <span>
                    左裾野（図内 <MathInline tex="u \in [-6, \log r]" />、全体{' '}
                    <MathInline tex="x \in (0, r]" />）
                  </span>
                </span>
                <span className="krf-legend-item">
                  <span
                    className="krf-swatch-box"
                    style={{ backgroundColor: 'var(--krf-area-out)', color: 'var(--krf-out)' }}
                    aria-hidden="true"
                  />
                  <span>
                    右裾野（図内 <MathInline tex="u \in [\log R, 6]" />、全体{' '}
                    <MathInline tex="x \in [R, \infty)" />）
                  </span>
                </span>
              </div>
              <p className="krf-plot-caption-note">
                ※ 着色は表示窓 <MathInline tex="u \in [-6, 6]" /> 内のみです。裾野は図外（
                <MathInline tex="u < -6,\ u > 6" />）にも続き、全区間公式{' '}
                <MathInline tex="\frac{\pi}{\sin\pi s}" /> および数値欄の裾野の残りは図外を含む{' '}
                <MathInline tex="u \in (-\infty, \infty)" />（<MathInline tex="x \in (0, \infty)" />）上の積分値です。
              </p>
            </>
          )}
        </div>
      </div>

      {/* 下段 2 カラム：操作パネル + 数値読み取り・比較パネル */}
      <div className="krf-bottom-grid">
        {/* 左カード：パラメータと巡回位置 */}
        <div className="krf-card">
          <h5 className="krf-card-title">パラメータと巡回位置の操作</h5>

          <div className="krf-slider-block">
            <label className="krf-slider-label" htmlFor={`${uid}-s`}>
              <span>
                実指数 <MathInline tex="s \in [0.20, 0.80]" />
              </span>
              <span className="krf-mono">s = {params.s.toFixed(2)}</span>
            </label>
            <input
              id={`${uid}-s`}
              type="range"
              className="krf-slider"
              min={S_MIN}
              max={S_MAX}
              step={0.01}
              value={params.s}
              aria-valuetext={`s = ${params.s.toFixed(2)}`}
              onChange={(e) => updateParam('s', Number(e.target.value))}
            />
            <div className="krf-preset-row">
              {[0.2, 0.35, 0.5, 0.65, 0.8].map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`krf-chip-btn is-sm${Math.abs(params.s - val) < 1e-5 ? ' is-active' : ''}`}
                  onClick={() => updateParam('s', val)}
                >
                  {val.toFixed(2)}
                </button>
              ))}
            </div>
          </div>

          <div className="krf-slider-block">
            <label className="krf-slider-label" htmlFor={`${uid}-r`}>
              <span>
                内円半径 <MathInline tex="r \in [0.02, 0.80]" />（<MathInline tex="r < 1" />）
              </span>
              <span className="krf-mono">r = {params.r.toFixed(2)}</span>
            </label>
            <input
              id={`${uid}-r`}
              type="range"
              className="krf-slider"
              min={R_IN_MIN}
              max={R_IN_MAX}
              step={0.01}
              value={params.r}
              aria-valuetext={`内円半径 r = ${params.r.toFixed(2)}`}
              onChange={(e) => updateParam('r', Number(e.target.value))}
            />
            <div className="krf-preset-row">
              {[0.02, 0.1, 0.35, 0.75].map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`krf-chip-btn is-sm${Math.abs(params.r - val) < 1e-5 ? ' is-active' : ''}`}
                  onClick={() => updateParam('r', val)}
                >
                  r = {val.toFixed(2)}
                </button>
              ))}
            </div>
          </div>

          <div className="krf-slider-block">
            <label className="krf-slider-label" htmlFor={`${uid}-big-r`}>
              <span>
                外円半径 <MathInline tex="R \in [1.25, 20.00]" />（<MathInline tex="R > 1" />）
              </span>
              <span className="krf-mono">R = {params.R.toFixed(2)}</span>
            </label>
            <input
              id={`${uid}-big-r`}
              type="range"
              className="krf-slider"
              min={R_OUT_MIN}
              max={R_OUT_MAX}
              step={0.01}
              value={params.R}
              aria-valuetext={`外円半径 R = ${params.R.toFixed(2)}`}
              onChange={(e) => updateParam('R', Number(e.target.value))}
            />
            <div className="krf-preset-row">
              {[1.3, 3.2, 8.0, 20.0].map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`krf-chip-btn is-sm${Math.abs(params.R - val) < 1e-5 ? ' is-active' : ''}`}
                  onClick={() => updateParam('R', val)}
                >
                  R = {val.toFixed(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="krf-slider-block">
            <label className="krf-slider-label" htmlFor={`${uid}-delta`}>
              <span>
                切れ込み半開角 <MathInline tex="\delta \in [0.01, 1.00]" />
              </span>
              <span className="krf-mono">{formatRadDeg(params.delta)}</span>
            </label>
            <input
              id={`${uid}-delta`}
              type="range"
              className="krf-slider"
              min={DELTA_MIN}
              max={DELTA_MAX}
              step={0.01}
              value={params.delta}
              aria-valuetext={`切れ込み角 δ = ${formatRadDeg(params.delta)}`}
              onChange={(e) => updateParam('delta', Number(e.target.value))}
            />
            <div className="krf-preset-row">
              {[0.01, 0.05, 0.22, 0.6].map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`krf-chip-btn is-sm${Math.abs(params.delta - val) < 1e-5 ? ' is-active' : ''}`}
                  onClick={() => updateParam('delta', val)}
                >
                  δ = {val.toFixed(2)}
                </button>
              ))}
            </div>
          </div>

          <div className="krf-slider-block">
            <label className="krf-slider-label" htmlFor={`${uid}-pos`}>
              <span>巡回位置（1 周を 4 区間均等割）</span>
              <span className="krf-mono">{(progress * 100).toFixed(1)}%</span>
            </label>
            <input
              id={`${uid}-pos`}
              type="range"
              className="krf-slider"
              min={0}
              max={1}
              step={0.005}
              value={progress}
              aria-valuetext={`巡回位置 ${(progress * 100).toFixed(1)}%、${activeSegMeta.badge}`}
              onChange={(e) => setProgress(Number(e.target.value))}
            />
            <div className="krf-preset-row">
              {(
                [
                  { label: '上岸中点', p: 0.125 },
                  { label: '外円 θ=π', p: 0.375 },
                  { label: '下岸対向', p: 0.625 },
                  { label: '内円 θ=π', p: 0.875 }
                ] as const
              ).map((jump) => (
                <button
                  key={jump.label}
                  type="button"
                  className={`krf-chip-btn is-sm${Math.abs(progress - jump.p) < 0.0025 ? ' is-active' : ''}`}
                  onClick={() => setProgress(jump.p)}
                >
                  {jump.label}
                </button>
              ))}
            </div>
          </div>

          {/* 現在点の枝表示 */}
          <div className="krf-branch-box">
            <div className="krf-branch-head">
              <span className="krf-branch-title">現在点の枝（<MathInline tex="0 < \arg z < 2\pi" />）</span>
              <span className="krf-seg-tag">
                <span
                  className="krf-swatch-dot"
                  style={{ backgroundColor: activeSegMeta.colorVar }}
                  aria-hidden="true"
                />
                <span>
                  {activeSegMeta.badge} <MathInline tex={activeSegMeta.tex} />
                </span>
              </span>
            </div>
            <dl className="krf-readout-list">
              <div className="krf-readout-row">
                <dt className="krf-readout-key">向き・位置</dt>
                <dd className="krf-readout-val">{activeSegMeta.direction}</dd>
              </div>
              <div className="krf-readout-row">
                <dt className="krf-readout-key">
                  極座標（<MathInline tex="\lvert z\rvert,\ \arg z" />）
                </dt>
                <dd className="krf-readout-val">
                  {currentSample.radius.toFixed(2)}、{formatRadDeg(currentSample.arg)}
                </dd>
              </div>
              <div className="krf-readout-row">
                <dt className="krf-readout-key">
                  枝の値 <MathInline tex="z^{s-1}" />
                </dt>
                <dd className="krf-readout-val">{formatComplex(currentSample.powerVal, 3)}</dd>
              </div>
              <div className="krf-readout-row">
                <dt className="krf-readout-key">
                  被積分関数 <MathInline tex="f(z) = \frac{z^{s-1}}{1+z}" />
                </dt>
                <dd className="krf-readout-val">{formatComplex(currentSample.integrandVal, 3)}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* 右カード：4 区間複素積分・留数定理・2 段階極限の読み取り */}
        <div className="krf-card">
          <h5 className="krf-card-title">有限路の数値積分と厳密式の比較</h5>

          <div className="krf-section-subhead">
            <span>4 区間の複素積分と留数定理</span>
            <span className="krf-kind-tag is-approx">複合 Simpson 近似</span>
          </div>

          <dl className="krf-readout-list">
            <div className="krf-readout-row">
              <dt className="krf-readout-key">
                ① 上岸 <MathInline tex="I_{\mathrm{up}}" />
              </dt>
              <dd className="krf-readout-val is-up">{formatComplex(evalData.integralUp, 4)}</dd>
            </div>
            <div className="krf-readout-row">
              <dt className="krf-readout-key">
                ② 外円 <MathInline tex="I_{\mathrm{out}}" />
              </dt>
              <dd className="krf-readout-val is-out">{formatComplex(evalData.integralOut, 4)}</dd>
              <dd className="krf-readout-sub">
                <MathInline tex="\lvert I_{\mathrm{out}}\rvert" /> ≈{' '}
                {complexAbs(evalData.integralOut).toFixed(3)} ≤ {evalData.mlBoundOut.toFixed(3)}（ML 上界）
              </dd>
            </div>
            <div className="krf-readout-row">
              <dt className="krf-readout-key">
                ③ 下岸 <MathInline tex="I_{\mathrm{down}}" />
              </dt>
              <dd className="krf-readout-val is-down">{formatComplex(evalData.integralDown, 4)}</dd>
            </div>
            <div className="krf-readout-row">
              <dt className="krf-readout-key">
                ④ 内円 <MathInline tex="I_{\mathrm{in}}" />
              </dt>
              <dd className="krf-readout-val is-in">{formatComplex(evalData.integralIn, 4)}</dd>
              <dd className="krf-readout-sub">
                <MathInline tex="\lvert I_{\mathrm{in}}\rvert" /> ≈{' '}
                {complexAbs(evalData.integralIn).toFixed(3)} ≤ {evalData.mlBoundIn.toFixed(3)}（ML 上界）
              </dd>
            </div>
            <div className="krf-readout-row is-highlight">
              <dt className="krf-readout-key">
                閉路の和 <MathInline tex="I_{\mathrm{total}}" />
                <span className="krf-kind-tag is-approx">数値近似</span>
              </dt>
              <dd className="krf-readout-val">{formatComplex(evalData.closedSum, 4)}</dd>
            </div>
            <div className="krf-readout-row is-highlight">
              <dt className="krf-readout-key">
                <MathInline tex="2\pi i\operatorname{Res}_{z=-1} f(z) = -2\pi i e^{i\pi s}" />
                <span className="krf-kind-tag is-exact">厳密式</span>
              </dt>
              <dd className="krf-readout-val is-exact">
                {formatComplex(evalData.exactTwoPiIRes, 4)}
              </dd>
            </div>
            <div className="krf-readout-row">
              <dt className="krf-readout-key">
                絶対差 <MathInline tex="\lvert I_{\mathrm{total}} - 2\pi i\operatorname{Res}\rvert" />
              </dt>
              <dd className="krf-readout-val">{formatSmallError(evalData.closedResidualError)}</dd>
            </div>
          </dl>

          <div className="krf-section-subhead">
            <span>両岸の極限（<MathInline tex="\delta \to 0+" />）と全区間実積分</span>
            <span className="krf-kind-tag is-exact">厳密式と対比</span>
          </div>

          <dl className="krf-readout-list">
            <div className="krf-readout-row">
              <dt className="krf-readout-key">
                周回因子 <MathInline tex="e^{2\pi i s}" />・係数 <MathInline tex="1 - e^{2\pi i s}" />
                <span className="krf-kind-tag is-exact">厳密式</span>
              </dt>
              <dd className="krf-readout-val">{formatComplex(evalData.bankFactor, 4)}</dd>
              <dd className="krf-readout-sub">
                <MathInline tex="e^{2\pi i s}" /> = {formatComplex(evalData.phaseFactor, 4)}
              </dd>
            </div>
            <div className="krf-readout-row">
              <dt className="krf-readout-key">
                両岸の和 <MathInline tex="I_{\mathrm{up}} + I_{\mathrm{down}}" />
                <span className="krf-kind-tag is-approx">数値近似</span>
              </dt>
              <dd className="krf-readout-val">{formatComplex(evalData.bankSum, 4)}</dd>
              <dd className="krf-readout-sub">
                <MathInline tex="\delta \to 0+" /> 極限{' '}
                <MathInline tex="(1 - e^{2\pi i s})\int_r^R \frac{x^{s-1}}{1+x}\,dx" /> ≈{' '}
                {formatComplex(evalData.bankLimitDeltaZero, 4)}（差{' '}
                {formatSmallError(evalData.bankDeltaGap)}）
              </dd>
            </div>
            <div className="krf-readout-row">
              <dt className="krf-readout-key">
                両岸の商 <MathInline tex="\frac{I_{\mathrm{up}} + I_{\mathrm{down}}}{1 - e^{2\pi i s}}" />
                <span className="krf-kind-tag is-approx">数値近似</span>
              </dt>
              <dd className="krf-readout-val">{formatComplex(evalData.bankQuotient, 4)}</dd>
            </div>
            <div className="krf-readout-row">
              <dt className="krf-readout-key">
                有限実積分 <MathInline tex="I_{\mathrm{real}}(r, R) := \int_r^R \frac{x^{s-1}}{1+x}\,dx" />
                <span className="krf-kind-tag is-approx">数値近似</span>
              </dt>
              <dd className="krf-readout-val is-up">{formatSigned(evalData.finiteRealIntegral, 4)}</dd>
            </div>
            <div className="krf-readout-row is-highlight">
              <dt className="krf-readout-key">
                全区間公式 <MathInline tex="\frac{\pi}{\sin\pi s}" />
                <span className="krf-kind-tag is-exact">厳密式</span>
              </dt>
              <dd className="krf-readout-val is-exact">
                {formatSigned(evalData.exactFullRealIntegral, 4)}
              </dd>
              <dd className="krf-readout-sub">
                両裾野の残り <MathInline tex="\frac{\pi}{\sin\pi s} - I_{\mathrm{real}}(r, R)" /> ≈{' '}
                {formatSigned(evalData.realTailGap, 4)}
              </dd>
            </div>
          </dl>

          <div className={`krf-insight-box${dynamicInsight.warn ? ' is-amber' : ''}`}>
            <strong>いま起きていること：</strong>
            {dynamicInsight.node}
          </div>
        </div>
      </div>

      <p className="krf-disclaimer">
        ※ 4 区間の複素積分および有限実積分 <MathInline tex="I_{\mathrm{real}}(r, R) = \int_r^R \frac{x^{s-1}}{1+x}\,dx" /> は、倍精度浮動小数点による複合 Simpson 求積（放射部は <MathInline tex="u = \log x" />、円弧部は偏角 <MathInline tex="\theta" /> で分割）を用いた数値近似です。厳密式 <MathInline tex="-2\pi i e^{i\pi s}" />・<MathInline tex="\frac{\pi}{\sin\pi s}" /> も小数第 4 位までの表示値であり、本図の数値検証は留数定理と 2 段階極限（<MathInline tex="\delta \to 0+" /> の後に <MathInline tex="r \to 0+,\ R \to \infty" />）による厳密な証明を代替するものではありません。
      </p>
    </section>
  );
}
