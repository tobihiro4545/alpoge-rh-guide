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
import { complexZeta, regularZeta, type Complex } from '../utils/complexZeta';
import { MathInline } from './Math';
import './ChapterElevenFigures.css';

/* ============================================================================
 * 共通複素演算・フォーマット・SVG 補助ユーティリティ
 * ============================================================================ */

const TWO_PI = 2 * Math.PI;
const LOG_PI = Math.log(Math.PI);
const SQRT_TWO_PI = Math.sqrt(TWO_PI);
const ZERO_TOL = 1e-12;

/** Lanczos 近似係数（g = 7、9 係数、Re(w) >= 0.5 向け） */
const LANCZOS_G = 7;
const LANCZOS_COEFFS: readonly number[] = [
  0.99999999999980993,
  676.5203681218851,
  -1259.1392167224028,
  771.32342877765313,
  -176.61502916214059,
  12.507343278686905,
  -0.13857109526572012,
  9.9843695780195716e-6,
  1.5056327351493116e-7
];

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

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function snapValue(v: number, step: number, lo: number, hi: number, decimals: number): number {
  const safe = Number.isFinite(v) ? clamp(v, lo, hi) : lo;
  const snapped = Math.round(safe / step) * step;
  const clamped = clamp(Number(snapped.toFixed(decimals)), lo, hi);
  return Math.abs(clamped) < ZERO_TOL ? 0 : clamped;
}

function cAdd(a: Complex, b: Complex): Complex {
  return { re: a.re + b.re, im: a.im + b.im };
}

function cSub(a: Complex, b: Complex): Complex {
  return { re: a.re - b.re, im: a.im - b.im };
}

function cMul(a: Complex, b: Complex): Complex {
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re
  };
}

function cDiv(a: Complex, b: Complex): Complex | null {
  const absRe = Math.abs(b.re);
  const absIm = Math.abs(b.im);
  if (absRe === 0 && absIm === 0) return null;
  if (absRe >= absIm) {
    const r = b.im / b.re;
    const denom = b.re + b.im * r;
    if (!Number.isFinite(denom) || denom === 0) return null;
    return {
      re: (a.re + a.im * r) / denom,
      im: (a.im - a.re * r) / denom
    };
  }
  const r = b.re / b.im;
  const denom = b.im + b.re * r;
  if (!Number.isFinite(denom) || denom === 0) return null;
  return {
    re: (a.re * r + a.im) / denom,
    im: (a.im * r - a.re) / denom
  };
}

function cAbs(z: Complex): number {
  return Math.hypot(z.re, z.im);
}

function cExp(z: Complex): Complex {
  const eRe = Math.exp(z.re);
  return {
    re: eRe * Math.cos(z.im),
    im: eRe * Math.sin(z.im)
  };
}

/** 整数点で厳密に 0 を返す sin(πx) */
function sinPiReal(x: number): number {
  const k = Math.round(x);
  const r = x - k;
  if (Math.abs(r) < ZERO_TOL) return 0;
  return (k % 2 === 0 ? 1 : -1) * Math.sin(Math.PI * r);
}

/** 半整数点で厳密に 0 を返す cos(πx) */
function cosPiReal(x: number): number {
  const k = Math.round(x);
  const r = x - k;
  if (Math.abs(Math.abs(r) - 0.5) < ZERO_TOL) return 0;
  return (k % 2 === 0 ? 1 : -1) * Math.cos(Math.PI * r);
}

/** 複素数 s に対する sin(π s) */
function complexSinPi(sigma: number, t: number): Complex {
  const sRe = sinPiReal(sigma);
  const cRe = cosPiReal(sigma);
  const piT = Math.PI * t;
  return {
    re: sRe * Math.cosh(piT),
    im: cRe * Math.sinh(piT)
  };
}

/** 複素数 s に対する sin(π s / 2) */
function complexSinPiHalf(sigma: number, t: number): Complex {
  return complexSinPi(0.5 * sigma, 0.5 * t);
}

/** 複素値関数の複合 Simpson 求積（nEven は 2 以上の偶数へ正規化） */
function compositeSimpsonComplex(
  a: number,
  b: number,
  nEven: number,
  fn: (u: number) => Complex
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

/** オーバーフローを抑えた 1 / (e^z - 1) の評価（極 2πik 近傍では null） */
function invExpMinusOne(re: number, im: number): Complex | null {
  if (re > 0) {
    const em = Math.exp(-re);
    const numRe = em * Math.cos(-im);
    const numIm = em * Math.sin(-im);
    const denRe = 1 - numRe;
    const denIm = -numIm;
    if (denRe * denRe + denIm * denIm < 1e-24) return null;
    return cDiv({ re: numRe, im: numIm }, { re: denRe, im: denIm });
  }
  const ep = Math.exp(re);
  const denRe = ep * Math.cos(im) - 1;
  const denIm = ep * Math.sin(im);
  if (denRe * denRe + denIm * denIm < 1e-24) return null;
  return cDiv({ re: 1, im: 0 }, { re: denRe, im: denIm });
}

function formatAxisTick(v: number): string {
  if (Math.abs(v) < 1e-9) return '0';
  const sign = v < 0 ? '−' : '';
  const av = Math.abs(v);
  if (Math.abs(av - Math.round(av)) < 1e-6) return `${sign}${Math.round(av)}`;
  if (Math.abs(av * 10 - Math.round(av * 10)) < 1e-5) return `${sign}${av.toFixed(1)}`;
  return `${sign}${av.toFixed(2)}`;
}

function formatRealShort(v: number, maxDecimals = 2): string {
  if (!Number.isFinite(v)) return '—';
  if (Math.abs(v) < ZERO_TOL) return '0';
  const sign = v < 0 ? '−' : '';
  const s = Math.abs(v).toFixed(maxDecimals).replace(/\.?0+$/, '');
  return `${sign}${s}`;
}

function formatRealCompact(val: number, digits = 5): string {
  if (!Number.isFinite(val)) return '—';
  const av = Math.abs(val);
  if (av < 1e-15) return '0';
  const sign = val < 0 ? '−' : '';
  if (av >= 1e5 || av < 1e-4) {
    const exp = Math.floor(Math.log10(av));
    const mant = (av / Math.pow(10, exp)).toFixed(3);
    return `${sign}${mant} × 10${toSuperscript(exp)}`;
  }
  return `${sign}${av.toFixed(digits)}`;
}

function formatSmallError(val: number): string {
  if (!Number.isFinite(val)) return '—';
  if (val === 0) return '0';
  if (val < 1e-14) return '< 10⁻¹⁴';
  if (val < 1e-4 || val >= 1e5) {
    const exp = Math.floor(Math.log10(val));
    const mant = (val / Math.pow(10, exp)).toFixed(2);
    return `${mant} × 10${toSuperscript(exp)}`;
  }
  return val.toFixed(5);
}

function formatComplexCompact(c: Complex | null, digits = 5): string {
  if (c === null || !Number.isFinite(c.re) || !Number.isFinite(c.im)) return '—';
  const mag = cAbs(c);
  if (mag < 1e-15) return '0';
  if (mag < 1e-4 || mag >= 1e5) {
    const rePart = Math.abs(c.re) < mag * 1e-12 ? '0' : formatRealCompact(c.re, 3);
    const absIm = Math.abs(c.im);
    if (absIm < mag * 1e-12) return rePart;
    const imPart = formatRealCompact(absIm, 3);
    const op = c.im < 0 ? ' − ' : ' + ';
    return `${rePart}${op}${imPart}i`;
  }
  const thresh = 0.5 * Math.pow(10, -digits);
  const reClean = Math.abs(c.re) < thresh ? 0 : c.re;
  const imClean = Math.abs(c.im) < thresh ? 0 : c.im;
  const reStr = `${reClean < 0 ? '−' : ''}${Math.abs(reClean).toFixed(digits)}`;
  const op = imClean < 0 ? ' − ' : ' + ';
  const imStr = `${Math.abs(imClean).toFixed(digits)}i`;
  return `${reStr}${op}${imStr}`;
}

function formatPointShort(sigma: number, t: number): string {
  const sStr = formatRealShort(sigma, 2);
  if (Math.abs(t) < ZERO_TOL) return sStr;
  const op = t < 0 ? ' − ' : ' + ';
  return `${sStr}${op}${formatRealShort(Math.abs(t), 3)}i`;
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

function buildArrowPolygon(
  tipX: number,
  tipY: number,
  ux: number,
  uy: number,
  length = 8,
  halfWidth = 3.8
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
 * 対話型図解 13.1：ハンケル路の変形と極 ±2πin の拾い上げ
 *
 * 規約（第7章・第13章本文に厳密準拠）：
 *   F(z) = (-z)^{s-1} / (e^z - 1)   （切断 [0, +∞), Arg(-z) ∈ (-π, π)）
 *   上岸：内向き (Arg(-z) = -π)、小円 C_r^+：反時計回り、下岸：外向き (Arg(-z) = +π)
 *   H_R(s) := -(2πi)^{-1} ∫_{H_{r,R}} F(z) dz
 *   R ∉ 2πN に対し（N = floor(R / (2π))）：
 *     H_R(s) = Σ_{n=1}^{N} 2(2πn)^{s-1} sin(πs/2) - (2πi)^{-1} ∫_{C_R^+} F(z) dz
 * ============================================================================ */

const HANKEL_SMALL_R = 1.5;
const HANKEL_R_MIN = 2.5;
const HANKEL_R_MAX = 29.0;
const HANKEL_R_STEP = 0.01;
const HANKEL_SIGMA_MIN = -3.0;
const HANKEL_SIGMA_MAX = 1.5;
const HANKEL_T_MIN = -2.0;
const HANKEL_T_MAX = 2.0;
const HANKEL_MAX_PAIRS = 4;
/** 厳密に極 ±2πin 上とみなす半径誤差の閾値 */
const HANKEL_EXACT_POLE_EPS = 1e-12;
/** 極近傍で外円の数値求積を休止する距離閾値（極上ではない） */
const HANKEL_NEAR_POLE_PAUSE_EPS = 0.08;

/** 複合シンプソン則の分割数（小円・両岸・尾部は 4096、外円 5 区間は計 13312） */
const HANKEL_SIMPSON_SMALL_CIRCLE_N = 4096;
const HANKEL_SIMPSON_BANK_N = 4096;
const HANKEL_SIMPSON_OUTER_SEG_N = [1536, 4096, 2048, 4096, 1536] as const;

const DEFAULT_HANKEL_R = 9.42;
const DEFAULT_HANKEL_SIGMA = -1.5;
const DEFAULT_HANKEL_T = 0;

interface HankelPreset {
  id: string;
  label: string;
  R: number;
  sigma: number;
  t: number;
  exactPole?: boolean;
}

const HANKEL_PRESETS: readonly HankelPreset[] = [
  { id: 'default', label: '基本（s = −1.5, R ≈ 3π）', R: DEFAULT_HANKEL_R, sigma: -1.5, t: 0 },
  { id: 'neg-one', label: 's = −1（−1/12 に近づく）', R: 15.71, sigma: -1.0, t: 0 },
  { id: 'trivial-zero', label: '自明零点 s = −2（留数対 0）', R: 15.71, sigma: -2.0, t: 0 },
  { id: 'complex-neg', label: '複素 s = −1.2 + 0.8i', R: 21.99, sigma: -1.2, t: 0.8 },
  { id: 'on-pole', label: '極上 R = 2π（適用不可）', R: TWO_PI, sigma: -1.5, t: 0, exactPole: true },
  { id: 'pos-sigma', label: '比較：Re(s) > 0（s = 0.5）', R: 15.71, sigma: 0.5, t: 0 },
  { id: 'small-R', label: '切断の差（R = 2.6, s = 0.5）', R: 2.6, sigma: 0.5, t: 0 }
];

const HANKEL_R_QUICK: readonly { label: string; value: number; exactPole?: boolean }[] = [
  { label: '≈ π', value: 3.14 },
  { label: '2π（極）', value: TWO_PI, exactPole: true },
  { label: '≈ 3π', value: 9.42 },
  { label: '≈ 5π', value: 15.71 },
  { label: '≈ 7π', value: 21.99 },
  { label: '≈ 9π', value: 28.27 }
];

export interface HankelEvaluation {
  R: number;
  sigma: number;
  t: number;
  /** 厳密に極 ±2πin 上にあるか（|R - 2πn| < 10^{-12}） */
  hitsPole: boolean;
  /** 極上ではないが極に近く、外円の数値求積を休止するか（10^{-12} <= |R - 2πn| < 0.08） */
  nearPolePause: boolean;
  nearestPoleN: number;
  distToPole: number;
  /** 小円と外円の間の非零極の対の個数 N（極上では null） */
  enclosedPairs: number | null;
  /** k = 0..4 までの有限留数和 S_k(s) = Σ_{n=1}^{k} 2(2πn)^{s-1} sin(πs/2) */
  partialSums: readonly Complex[];
  /** 単一対の留数和 R_n(s)（n = 1..4） */
  pairResidues: readonly Complex[];
  /** 打切りハンケル路積分 H_R(s) = -(2πi)^{-1} ∫_{H_{r,R}} F(z) dz */
  hankelTruncated: Complex;
  /** 無限遠極限 H(s) = lim_{R→∞} H_R(s) の数値近似 */
  hankelLimit: Complex;
  /** 切断尾部の差 H(s) - H_R(s) = (sin(πs)/π) ∫_R^∞ x^{s-1}/(e^x-1) dx */
  cutTailDiff: Complex;
  /** 小円と外円の間の非零極の留数和 Σ_{n=1}^N R_n(s)（極上では null） */
  residueSum: Complex | null;
  /** 外円積分項 (2πi)^{-1} ∫_{C_R^+} F(z) dz（極上・近傍休止時は null） */
  outerCircleTerm: Complex | null;
  /** 留数定理の右辺 Σ_{n=1}^N R_n(s) - (2πi)^{-1} ∫_{C_R^+} F(z) dz（極上・近傍休止時は null） */
  rhsCombined: Complex | null;
  /** 数値検算の差 |H_R(s) - rhsCombined|（極上・近傍休止時は null） */
  identityGap: number | null;
}

/** 対 ±2πin の留数和 R_n(s) = 2 (2πn)^{s-1} sin(πs/2) */
function evalPolePairResidue(n: number, sigma: number, t: number): Complex {
  const sinHalf = complexSinPiHalf(sigma, t);
  const logBase = Math.log(TWO_PI * n);
  const mag = 2 * Math.exp((sigma - 1) * logBase);
  const ang = t * logBase;
  const powTerm: Complex = {
    re: mag * Math.cos(ang),
    im: mag * Math.sin(ang)
  };
  return cMul(powTerm, sinHalf);
}

/**
 * 半径 ρ の反時計回り円周 C_ρ^+ に沿う (2πi)^{-1} ∫_{C_ρ^+} F(z) dz の直接数値求積。
 * z = ρ e^{iθ} (θ ∈ [0, 2π]), Arg(-z) = θ - π, dz = -i(-z) dθ より
 *   (2πi)^{-1} ∫_{C_ρ^+} (-z)^{s-1}/(e^z-1) dz = -(2π)^{-1} ∫_0^{2π} (-z)^s / (e^z - 1) dθ。
 * 小円は 4096 分割、外円は虚軸近傍を細分した 5 区間（1536, 4096, 2048, 4096, 1536、計 13312 分割）
 * の複合シンプソン則で直接計算する（留数和からの逆算は行わない）。
 */
function evalCircleIntegralDiv2PiI(
  rho: number,
  sigma: number,
  t: number,
  refineImagAxis: boolean
): Complex | null {
  const logRho = Math.log(rho);
  let invalid = false;

  const integrand = (theta: number): Complex => {
    const u = rho * Math.cos(theta);
    const v = rho * Math.sin(theta);
    const invDen = invExpMinusOne(u, v);
    if (invDen === null) {
      invalid = true;
      return { re: 0, im: 0 };
    }
    const argNegZ = theta - Math.PI;
    const expArg: Complex = {
      re: sigma * logRho - t * argNegZ,
      im: t * logRho + sigma * argNegZ
    };
    const num = cExp(expArg);
    return cMul(num, invDen);
  };

  let rawInt: Complex;
  if (!refineImagAxis) {
    rawInt = compositeSimpsonComplex(0, TWO_PI, HANKEL_SIMPSON_SMALL_CIRCLE_N, integrand);
  } else {
    const halfBand = clamp(3.2 / rho, 0.14, 0.48);
    const p1 = Math.PI * 0.5 - halfBand;
    const p2 = Math.PI * 0.5 + halfBand;
    const p3 = Math.PI * 1.5 - halfBand;
    const p4 = Math.PI * 1.5 + halfBand;
    const s1 = compositeSimpsonComplex(0, p1, HANKEL_SIMPSON_OUTER_SEG_N[0], integrand);
    const s2 = compositeSimpsonComplex(p1, p2, HANKEL_SIMPSON_OUTER_SEG_N[1], integrand);
    const s3 = compositeSimpsonComplex(p2, p3, HANKEL_SIMPSON_OUTER_SEG_N[2], integrand);
    const s4 = compositeSimpsonComplex(p3, p4, HANKEL_SIMPSON_OUTER_SEG_N[3], integrand);
    const s5 = compositeSimpsonComplex(p4, TWO_PI, HANKEL_SIMPSON_OUTER_SEG_N[4], integrand);
    rawInt = cAdd(cAdd(cAdd(s1, s2), cAdd(s3, s4)), s5);
  }

  if (invalid || !Number.isFinite(rawInt.re) || !Number.isFinite(rawInt.im)) {
    return null;
  }
  return {
    re: -rawInt.re / TWO_PI,
    im: -rawInt.im / TWO_PI
  };
}

/** 正実軸の両岸の和 (sin(πs)/π) ∫_a^b x^{s-1}/(e^x-1) dx（4096 分割複合シンプソン則） */
function evalRealBankContribution(a: number, b: number, sigma: number, t: number): Complex {
  const sinPiS = complexSinPi(sigma, t);
  if (Math.abs(sinPiS.re) < 1e-15 && Math.abs(sinPiS.im) < 1e-15) {
    return { re: 0, im: 0 };
  }
  const factor: Complex = {
    re: sinPiS.re / Math.PI,
    im: sinPiS.im / Math.PI
  };
  const evalX = (x: number): Complex => {
    const logX = Math.log(x);
    const weight = Math.exp(-x) / (1 - Math.exp(-x));
    const mag = Math.exp((sigma - 1) * logX) * weight;
    const ang = t * logX;
    return {
      re: mag * Math.cos(ang),
      im: mag * Math.sin(ang)
    };
  };
  const raw = compositeSimpsonComplex(a, b, HANKEL_SIMPSON_BANK_N, evalX);
  return cMul(factor, raw);
}

export function evaluateHankelState(rawR: number, rawSigma: number, rawT: number): HankelEvaluation {
  const R = clamp(Number.isFinite(rawR) ? rawR : DEFAULT_HANKEL_R, HANKEL_R_MIN, HANKEL_R_MAX);
  const sigma = snapValue(rawSigma, 0.1, HANKEL_SIGMA_MIN, HANKEL_SIGMA_MAX, 1);
  const t = snapValue(rawT, 0.1, HANKEL_T_MIN, HANKEL_T_MAX, 1);

  const nearestPoleN = clamp(Math.round(R / TWO_PI), 1, HANKEL_MAX_PAIRS);
  const distToPole = Math.abs(R - nearestPoleN * TWO_PI);
  const hitsPole = distToPole < HANKEL_EXACT_POLE_EPS;
  const nearPolePause = !hitsPole && distToPole < HANKEL_NEAR_POLE_PAUSE_EPS;

  // 各対の留数和 R_n(s) と部分和 S_k(s) (k = 0..4)
  const pairResidues: Complex[] = [];
  const partialSums: Complex[] = [{ re: 0, im: 0 }];
  let acc: Complex = { re: 0, im: 0 };
  for (let n = 1; n <= HANKEL_MAX_PAIRS; n += 1) {
    const rn = evalPolePairResidue(n, sigma, t);
    pairResidues.push(rn);
    acc = cAdd(acc, rn);
    partialSums.push(acc);
  }

  // 小円 C_r^+ の寄与 -(2πi)^{-1} ∫_{C_r^+} F(z) dz（極上・近傍でも定義）
  const smallDiv = evalCircleIntegralDiv2PiI(HANKEL_SMALL_R, sigma, t, false);
  const smallContrib: Complex =
    smallDiv !== null ? { re: -smallDiv.re, im: -smallDiv.im } : { re: Number.NaN, im: Number.NaN };

  // 打切り両岸 [r, R] と切断尾部 [R, R + 42]（極上・近傍でも定義）
  const bankTrunc = evalRealBankContribution(HANKEL_SMALL_R, R, sigma, t);
  const cutTailDiff = evalRealBankContribution(R, R + 42, sigma, t);

  const hankelTruncated = cAdd(smallContrib, bankTrunc);
  const hankelLimit = cAdd(hankelTruncated, cutTailDiff);

  if (hitsPole) {
    return {
      R,
      sigma,
      t,
      hitsPole: true,
      nearPolePause: false,
      nearestPoleN,
      distToPole,
      enclosedPairs: null,
      partialSums,
      pairResidues,
      hankelTruncated,
      hankelLimit,
      cutTailDiff,
      residueSum: null,
      outerCircleTerm: null,
      rhsCombined: null,
      identityGap: null
    };
  }

  const enclosedPairs = clamp(Math.floor(R / TWO_PI), 0, HANKEL_MAX_PAIRS);
  const residueSum = partialSums[enclosedPairs];

  if (nearPolePause) {
    return {
      R,
      sigma,
      t,
      hitsPole: false,
      nearPolePause: true,
      nearestPoleN,
      distToPole,
      enclosedPairs,
      partialSums,
      pairResidues,
      hankelTruncated,
      hankelLimit,
      cutTailDiff,
      residueSum,
      outerCircleTerm: null,
      rhsCombined: null,
      identityGap: null
    };
  }

  const outerCircleTerm = evalCircleIntegralDiv2PiI(R, sigma, t, true);
  const rhsCombined = outerCircleTerm !== null ? cSub(residueSum, outerCircleTerm) : null;
  const identityGap = rhsCombined !== null ? cAbs(cSub(hankelTruncated, rhsCombined)) : null;

  return {
    R,
    sigma,
    t,
    hitsPole: false,
    nearPolePause: false,
    nearestPoleN,
    distToPole,
    enclosedPairs,
    partialSums,
    pairResidues,
    hankelTruncated,
    hankelLimit,
    cutTailDiff,
    residueSum,
    outerCircleTerm,
    rhsCombined,
    identityGap
  };
}

export function HankelContourPolesFigure() {
  const uid = useId();
  const planeWrapRef = useRef<HTMLDivElement>(null);
  const chartWrapRef = useRef<HTMLDivElement>(null);
  const planeSvgRef = useRef<SVGSVGElement>(null);
  const draggingRef = useRef<boolean>(false);

  const planeWidth = useElementWidth(planeWrapRef, 360);
  const chartWidth = useElementWidth(chartWrapRef, 360);
  const isPlaneCompact = planeWidth < 360;
  const isChartCompact = chartWidth < 360;

  const [R, setR] = useState<number>(DEFAULT_HANKEL_R);
  const [sigma, setSigma] = useState<number>(DEFAULT_HANKEL_SIGMA);
  const [t, setT] = useState<number>(DEFAULT_HANKEL_T);
  const [planeZoom, setPlaneZoom] = useState<'auto' | 'full'>('auto');

  const data = useMemo(() => evaluateHankelState(R, sigma, t), [R, sigma, t]);

  const handleReset = useCallback(() => {
    setR(DEFAULT_HANKEL_R);
    setSigma(DEFAULT_HANKEL_SIGMA);
    setT(DEFAULT_HANKEL_T);
    setPlaneZoom('auto');
  }, []);

  const applyPreset = useCallback((p: HankelPreset) => {
    setR(p.R);
    setSigma(p.sigma);
    setT(p.t);
  }, []);

  const isPresetActive = useCallback(
    (p: HankelPreset) => {
      const rTol = p.exactPole ? HANKEL_EXACT_POLE_EPS : 0.005;
      return (
        Math.abs(R - p.R) < rTol &&
        Math.abs(sigma - p.sigma) < 1e-4 &&
        Math.abs(t - p.t) < 1e-4
      );
    },
    [R, sigma, t]
  );

  /* 左パネル：複素 z 平面（ハンケル路・外円・虚軸上の極 ±2πin） */
  const planeGeom = useMemo(() => {
    const dims = isPlaneCompact
      ? { W: 300, H: 274, padL: 40, padR: 14, padT: 18, padB: 36, tickFs: 11, labelFs: 11.5 }
      : { W: 400, H: 332, padL: 46, padR: 16, padT: 20, padB: 40, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const halfSpan = planeZoom === 'full' ? 31.5 : Math.max(8.5, Math.min(31.5, data.R + 4.2));
    const scale = Math.min(plotW, plotH) / (2 * halfSpan);
    const worldHalfX = plotW / (2 * scale);
    const worldHalfY = plotH / (2 * scale);
    const minX = -worldHalfX;
    const maxY = worldHalfY;

    const mapX = (x: number) => dims.padL + (x - minX) * scale;
    const mapY = (y: number) => dims.padT + (maxY - y) * scale;

    const xTicks = filterSpacedTicks(
      niceTicks(-worldHalfX, worldHalfX, isPlaneCompact ? 5 : 7),
      mapX,
      isPlaneCompact ? 42 : 48,
      dims.padL + 10,
      dims.padL + plotW - 10
    );
    const yTicks = filterSpacedTicks(
      niceTicks(-worldHalfY, worldHalfY, isPlaneCompact ? 5 : 7),
      mapY,
      26,
      dims.padT + 10,
      dims.padT + plotH - 10
    );

    const cx = mapX(0);
    const cy = mapY(0);
    const rBigPx = data.R * scale;
    const rSmallPx = Math.min(Math.max(10, HANKEL_SMALL_R * scale), Math.max(4.5, rBigPx - 4));
    const bankGapPx = Math.min(5.2, Math.max(2.2, rSmallPx * 0.34));
    const smallJoinDx = Math.sqrt(Math.max(4, rSmallPx * rSmallPx - bankGapPx * bankGapPx));
    const bigJoinDx = Math.sqrt(Math.max(4, rBigPx * rBigPx - bankGapPx * bankGapPx));

    // 小円 C_r^+（反時計回り：上岸接続点から負実軸側を通って下岸接続点へ）
    const smallStartX = cx + smallJoinDx;
    const smallStartY = cy - bankGapPx;
    const smallEndX = cx + smallJoinDx;
    const smallEndY = cy + bankGapPx;
    const smallArcPath = `M ${smallStartX.toFixed(2)} ${smallStartY.toFixed(2)} A ${rSmallPx.toFixed(2)} ${rSmallPx.toFixed(2)} 0 1 0 ${smallEndX.toFixed(2)} ${smallEndY.toFixed(2)}`;

    // 外円 C_R^+（反時計回り）
    const bigStartX = cx + bigJoinDx;
    const bigStartY = cy - bankGapPx;
    const bigEndX = cx + bigJoinDx;
    const bigEndY = cy + bankGapPx;
    const bigArcPath = `M ${bigStartX.toFixed(2)} ${bigStartY.toFixed(2)} A ${rBigPx.toFixed(2)} ${rBigPx.toFixed(2)} 0 1 0 ${bigEndX.toFixed(2)} ${bigEndY.toFixed(2)}`;

    // 上岸（内向き：R → r）と下岸（外向き：r → R）の矢印位置
    const bankMidX = (smallStartX + bigStartX) * 0.5;
    const upArrow = buildArrowPolygon(bankMidX - 4, smallStartY, -1, 0, 7.5, 3.6);
    const downArrow = buildArrowPolygon(bankMidX + 4, smallEndY, 1, 0, 7.5, 3.6);
    // 小円の左端（反時計回り＝下向き）
    const smallArrow = buildArrowPolygon(cx - rSmallPx, cy + 4, 0, 1, 7, 3.3);
    // 外円の左端・上端（反時計回り）
    const bigArrowTop = buildArrowPolygon(cx - 4, cy - rBigPx, -1, 0, 8, 3.8);
    const bigArrowLeft = buildArrowPolygon(cx - rBigPx, cy + 4, 0, 1, 8, 3.8);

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
      cx,
      cy,
      rSmallPx,
      rBigPx,
      bankGapPx,
      smallStartX,
      smallStartY,
      smallEndX,
      smallEndY,
      bigStartX,
      bigStartY,
      bigEndX,
      bigEndY,
      smallArcPath,
      bigArcPath,
      upArrow,
      downArrow,
      smallArrow,
      bigArrowTop,
      bigArrowLeft
    };
  }, [isPlaneCompact, planeZoom, data.R]);

  const updateRFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const svg = planeSvgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const vx = ((clientX - rect.left) / rect.width) * planeGeom.dims.W;
      const vy = ((clientY - rect.top) / rect.height) * planeGeom.dims.H;
      const wx = planeGeom.minX + (vx - planeGeom.dims.padL) / planeGeom.scale;
      const wy = planeGeom.maxY - (vy - planeGeom.dims.padT) / planeGeom.scale;
      const rad = Math.hypot(wx, wy);
      setR(snapValue(rad, 0.05, HANKEL_R_MIN, HANKEL_R_MAX, 2));
    },
    [planeGeom]
  );

  const handlePlanePointerDown = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      draggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateRFromPointer(e.clientX, e.clientY);
    },
    [updateRFromPointer]
  );

  const handlePlanePointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      if (!draggingRef.current) return;
      updateRFromPointer(e.clientX, e.clientY);
    },
    [updateRFromPointer]
  );

  const handlePlanePointerUp = useCallback((e: ReactPointerEvent<SVGSVGElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  const handlePlaneKeyDown = useCallback((e: ReactKeyboardEvent<SVGSVGElement>) => {
    const step = e.shiftKey ? 0.05 : 0.5;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setR((prev) => snapValue(prev + step, HANKEL_R_STEP, HANKEL_R_MIN, HANKEL_R_MAX, 2));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setR((prev) => snapValue(prev - step, HANKEL_R_STEP, HANKEL_R_MIN, HANKEL_R_MAX, 2));
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      setR((prev) => snapValue(prev + TWO_PI, HANKEL_R_STEP, HANKEL_R_MIN, HANKEL_R_MAX, 2));
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      setR((prev) => snapValue(prev - TWO_PI, HANKEL_R_STEP, HANKEL_R_MIN, HANKEL_R_MAX, 2));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setR(HANKEL_R_MIN);
    } else if (e.key === 'End') {
      e.preventDefault();
      setR(HANKEL_R_MAX);
    }
  }, []);

  /* 右パネル：有限留数和 S_k(s) と打切り値 H_R(s)・無限遠極限 H(s) の比較 */
  const chartGeom = useMemo(() => {
    const dims = isChartCompact
      ? { W: 300, H: 256, padL: 52, padR: 16, padT: 20, padB: 38, tickFs: 11, labelFs: 11.5 }
      : { W: 400, H: 312, padL: 58, padR: 18, padT: 22, padB: 42, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const showIm = Math.abs(data.t) > ZERO_TOL;
    const ys: number[] = [0, data.hankelTruncated.re, data.hankelLimit.re];
    if (showIm) {
      ys.push(data.hankelTruncated.im, data.hankelLimit.im);
    }
    for (const sVal of data.partialSums) {
      ys.push(sVal.re);
      if (showIm) ys.push(sVal.im);
    }

    let rawMin = Math.min(...ys);
    let rawMax = Math.max(...ys);
    const span = rawMax - rawMin;
    const pad = span < 1e-6 ? 0.1 : span * 0.18;
    rawMin -= pad;
    rawMax += pad;

    const mapX = (k: number) => dims.padL + (k / HANKEL_MAX_PAIRS) * plotW;
    const mapY = (y: number) => dims.padT + ((rawMax - y) / (rawMax - rawMin)) * plotH;

    const yTicks = filterSpacedTicks(
      niceTicks(rawMin, rawMax, isChartCompact ? 5 : 6),
      mapY,
      28,
      dims.padT + 8,
      dims.padT + plotH - 8
    );

    const rePath = data.partialSums
      .map((v, k) => `${k === 0 ? 'M' : 'L'} ${mapX(k).toFixed(2)} ${mapY(v.re).toFixed(2)}`)
      .join(' ');
    const imPath = showIm
      ? data.partialSums
          .map((v, k) => `${k === 0 ? 'M' : 'L'} ${mapX(k).toFixed(2)} ${mapY(v.im).toFixed(2)}`)
          .join(' ')
      : '';

    return {
      dims,
      plotW,
      plotH,
      showIm,
      rawMin,
      rawMax,
      mapX,
      mapY,
      yTicks,
      rePath,
      imPath
    };
  }, [isChartCompact, data.t, data.hankelTruncated, data.hankelLimit, data.partialSums]);

  const planeClipId = `${uid}-hankel-plane`;
  const chartClipId = `${uid}-hankel-chart`;
  const rSliderId = `${uid}-hankel-r`;
  const sigmaSliderId = `${uid}-hankel-sigma`;
  const tSliderId = `${uid}-hankel-t`;

  const statusTone = data.hitsPole
    ? 'is-warn'
    : data.nearPolePause
      ? 'is-amber'
      : data.sigma < 0
        ? 'is-ok'
        : 'is-amber';

  const statusLabel = data.hitsPole
    ? `外円が極 ±${2 * data.nearestPoleN}πi 上（R = ${2 * data.nearestPoleN}π・留数定理は適用不可）`
    : data.nearPolePause
      ? `極 ±${2 * data.nearestPoleN}πi 近傍（外円求積を休止・定理は適用可能）`
      : data.enclosedPairs !== null
        ? `小円と外円の間の非零極：${data.enclosedPairs} 対（${2 * data.enclosedPairs} 個）／${data.sigma < 0 ? 'Re(s) < 0' : 'Re(s) ≥ 0'}`
        : '計算不可';

  const rInPi = data.R / Math.PI;
  const sliderRValue = snapValue(data.R, HANKEL_R_STEP, HANKEL_R_MIN, HANKEL_R_MAX, 2);
  const rDisplayLabel = data.hitsPole
    ? `R = ${2 * data.nearestPoleN}π（約 ${data.R.toFixed(2)}）`
    : `${data.R.toFixed(2)}（約 ${rInPi.toFixed(2)}π）`;
  const tailMag = cAbs(data.cutTailDiff);
  const isIntegerS =
    Math.abs(data.t) < ZERO_TOL && Math.abs(data.sigma - Math.round(data.sigma)) < ZERO_TOL;

  const latestPairIndex =
    !data.hitsPole && data.enclosedPairs !== null && data.enclosedPairs > 0
      ? data.enclosedPairs
      : null;
  const latestPairResidue =
    latestPairIndex !== null ? (data.pairResidues[latestPairIndex - 1] ?? null) : null;

  const outerContribArrow =
    !data.hitsPole &&
    !data.nearPolePause &&
    data.enclosedPairs !== null &&
    data.residueSum !== null &&
    data.outerCircleTerm !== null &&
    data.rhsCombined !== null
      ? {
          px: chartGeom.mapX(data.enclosedPairs),
          yFrom: chartGeom.mapY(data.residueSum.re),
          yTo: chartGeom.mapY(data.rhsCombined.re),
          dy: chartGeom.mapY(data.rhsCombined.re) - chartGeom.mapY(data.residueSum.re)
        }
      : null;

  return (
    <section
      className="ch11-fig"
      aria-label="対話型図解 13.1：ハンケル路の変形と極 ±2πin の拾い上げ"
    >
      <div className="ch11-head">
        <h4 className="ch11-title">
          対話型図解 13.1：ハンケル路の変形と極 <MathInline tex="\pm 2\pi i n" /> の拾い上げ
        </h4>
        <p className="ch11-sub">
          正の実軸 <MathInline tex="[0, +\infty)" /> に切断を入れた領域で、被積分関数{' '}
          <MathInline tex="F(z) = \frac{(-z)^{s-1}}{e^z - 1}" />（上岸は内向きで{' '}
          <MathInline tex="\operatorname{Arg}(-z) = -\pi" />、小円は反時計回り、下岸は外向きで{' '}
          <MathInline tex="\operatorname{Arg}(-z) = +\pi" />）を考えます。外円半径{' '}
          <MathInline tex="R" /> をスライダーや図のドラッグで広げ、極{' '}
          <MathInline tex="\pm 2\pi i n" /> を 1 対ずつ内側へ取り込むたびに留数和と外円積分の内訳がどう変わるか観察してください。
        </p>
      </div>

      {/* 上部プリセット・状態バー */}
      <div className="ch11-toolbar">
        <div className="ch11-toolbar-top">
          <span className="ch11-toolbar-label">すぐ試せる例</span>
          <div className="ch11-toolbar-actions">
            <span className={`ch11-status-pill ${statusTone}`}>{statusLabel}</span>
            <button type="button" className="ch11-chip-btn is-reset" onClick={handleReset}>
              初期値へ戻す
            </button>
          </div>
        </div>
        <div className="ch11-btn-row" role="group" aria-label="ハンケル路の代表例">
          {HANKEL_PRESETS.map((preset) => {
            const active = isPresetActive(preset);
            return (
              <button
                key={preset.id}
                type="button"
                className={`ch11-chip-btn${active ? ' is-active' : ''}`}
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
      <div className="ch11-panels-grid">
        {/* 左パネル：複素 z 平面 */}
        <div className="ch11-plot-card">
          <div className="ch11-plot-head">
            <span className="ch11-plot-heading">
              複素 <MathInline tex="z" /> 平面：打切りハンケル路と外円 <MathInline tex="C_R^+" />
            </span>
            <div className="ch11-segmented" role="group" aria-label="表示範囲の切替">
              <button
                type="button"
                className={`ch11-segmented-btn${planeZoom === 'auto' ? ' is-active' : ''}`}
                aria-pressed={planeZoom === 'auto'}
                onClick={() => setPlaneZoom('auto')}
              >
                自動縮尺
              </button>
              <button
                type="button"
                className={`ch11-segmented-btn${planeZoom === 'full' ? ' is-active' : ''}`}
                aria-pressed={planeZoom === 'full'}
                onClick={() => setPlaneZoom('full')}
              >
                全体表示
              </button>
            </div>
          </div>

          <div ref={planeWrapRef} className="ch11-svg-wrap">
            <svg
              ref={planeSvgRef}
              className="ch11-svg is-interactive"
              viewBox={`0 0 ${planeGeom.dims.W} ${planeGeom.dims.H}`}
              tabIndex={0}
              role="application"
              aria-label={`複素 z 平面上の打切りハンケル路と外円 C_R^+。現在 ${data.hitsPole ? `R = ${2 * data.nearestPoleN}π（約 ${data.R.toFixed(2)}）、外円が極 ±${2 * data.nearestPoleN}πi 上を通るため留数定理は適用不可` : data.nearPolePause && data.enclosedPairs !== null ? `R = ${data.R.toFixed(2)}（約 ${rInPi.toFixed(2)}π）、小円と外円の間の非零極は ${data.enclosedPairs} 対。極 ±${2 * data.nearestPoleN}πi 近傍のため外円の数値求積を休止していますが、極上ではないため留数定理は適用可能です` : data.enclosedPairs !== null ? `R = ${data.R.toFixed(2)}（約 ${rInPi.toFixed(2)}π）、小円と外円の間の非零極は ${data.enclosedPairs} 対` : `R = ${data.R.toFixed(2)}（約 ${rInPi.toFixed(2)}π）`}。ドラッグまたは矢印キー（Shiftで 0.05、PageUp・PageDownで 2π、Home・End）で半径 R を変更できます。`}
              onPointerDown={handlePlanePointerDown}
              onPointerMove={handlePlanePointerMove}
              onPointerUp={handlePlanePointerUp}
              onPointerCancel={handlePlanePointerUp}
              onKeyDown={handlePlaneKeyDown}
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

              {/* 格子・目盛り */}
              {planeGeom.xTicks.map((xv) => {
                const px = planeGeom.mapX(xv);
                const isAxis = xv === 0;
                return (
                  <g key={`hx-${xv}`}>
                    <line
                      x1={px}
                      y1={planeGeom.dims.padT}
                      x2={px}
                      y2={planeGeom.dims.padT + planeGeom.plotH}
                      stroke={isAxis ? 'var(--ch11-axis)' : 'var(--ch11-grid)'}
                      strokeWidth={isAxis ? '1.2' : '1'}
                    />
                    <text
                      x={px}
                      y={planeGeom.dims.padT + planeGeom.plotH + 16}
                      textAnchor="middle"
                      fontSize={planeGeom.dims.tickFs}
                      className="ch11-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(xv)}
                    </text>
                  </g>
                );
              })}

              {planeGeom.yTicks.map((yv) => {
                const py = planeGeom.mapY(yv);
                const isAxis = yv === 0;
                return (
                  <g key={`hy-${yv}`}>
                    <line
                      x1={planeGeom.dims.padL}
                      y1={py}
                      x2={planeGeom.dims.padL + planeGeom.plotW}
                      y2={py}
                      stroke={isAxis ? 'var(--ch11-axis)' : 'var(--ch11-grid)'}
                      strokeWidth={isAxis ? '1.2' : '1'}
                    />
                    <text
                      x={planeGeom.dims.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={planeGeom.dims.tickFs}
                      className="ch11-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(yv)}
                    </text>
                  </g>
                );
              })}

              <g clipPath={`url(#${planeClipId})`}>
                {/* 分岐切断 [0, +∞)：打切り内と無限遠尾部 [R, +∞) を区別 */}
                <line
                  x1={planeGeom.cx}
                  y1={planeGeom.cy}
                  x2={planeGeom.bigStartX}
                  y2={planeGeom.cy}
                  stroke="var(--ch11-amber)"
                  strokeWidth="2.2"
                  strokeDasharray="4,3"
                />
                <line
                  x1={planeGeom.bigStartX}
                  y1={planeGeom.cy}
                  x2={planeGeom.dims.padL + planeGeom.plotW}
                  y2={planeGeom.cy}
                  stroke="var(--ch11-muted)"
                  strokeWidth="1.8"
                  strokeDasharray="2,4"
                />

                {/* 外円 C_R^+（反時計回り）：極近傍でも境界自体は実線・矢印付きで明確に表示 */}
                <path
                  d={planeGeom.bigArcPath}
                  fill="none"
                  stroke={
                    data.hitsPole
                      ? 'var(--ch11-pole)'
                      : data.nearPolePause
                        ? 'var(--ch11-amber)'
                        : 'var(--ch11-secondary)'
                  }
                  strokeWidth={data.hitsPole ? '2.5' : '2.3'}
                  strokeDasharray={data.hitsPole ? '6,4' : undefined}
                />
                {!data.hitsPole && (
                  <>
                    <polygon
                      points={planeGeom.bigArrowTop}
                      fill={data.nearPolePause ? 'var(--ch11-amber)' : 'var(--ch11-secondary)'}
                    />
                    <polygon
                      points={planeGeom.bigArrowLeft}
                      fill={data.nearPolePause ? 'var(--ch11-amber)' : 'var(--ch11-secondary)'}
                    />
                  </>
                )}

                {/* 打切りハンケル路：上岸（内向き）、小円（反時計回り）、下岸（外向き） */}
                <line
                  x1={planeGeom.bigStartX}
                  y1={planeGeom.smallStartY}
                  x2={planeGeom.smallStartX}
                  y2={planeGeom.smallStartY}
                  stroke="var(--ch11-primary)"
                  strokeWidth="2.4"
                />
                <polygon points={planeGeom.upArrow} fill="var(--ch11-primary)" />

                <path
                  d={planeGeom.smallArcPath}
                  fill="none"
                  stroke="var(--ch11-amber)"
                  strokeWidth="2.4"
                />
                <polygon points={planeGeom.smallArrow} fill="var(--ch11-amber)" />

                <line
                  x1={planeGeom.smallEndX}
                  y1={planeGeom.smallEndY}
                  x2={planeGeom.bigEndX}
                  y2={planeGeom.smallEndY}
                  stroke="var(--ch11-rose)"
                  strokeWidth="2.4"
                />
                <polygon points={planeGeom.downArrow} fill="var(--ch11-rose)" />

                {/* 原点 z = 0（小円の内側・閉路の外側） */}
                <circle
                  cx={planeGeom.cx}
                  cy={planeGeom.cy}
                  r="3.4"
                  fill="var(--bg-main)"
                  stroke="var(--text-main)"
                  strokeWidth="1.7"
                />

                {/* 虚軸上の非零極 ±2πin (n = 1..4) */}
                {[1, 2, 3, 4].map((n) => {
                  const yVal = TWO_PI * n;
                  const isHit = data.hitsPole && data.nearestPoleN === n;
                  const isNear = data.nearPolePause && data.nearestPoleN === n;
                  const isInside = !data.hitsPole && data.enclosedPairs !== null && n <= data.enclosedPairs;
                  const strokeCol = isHit || isInside ? 'var(--ch11-pole)' : 'var(--ch11-muted)';
                  const crossR = isHit ? 5.2 : isInside ? 4.4 : 3.6;

                  return (
                    <g key={`pole-pair-${n}`}>
                      {[yVal, -yVal].map((yp, idx) => {
                        const py = planeGeom.mapY(yp);
                        return (
                          <g key={`p-${n}-${idx}`}>
                            {isHit && (
                              <circle
                                cx={planeGeom.cx}
                                cy={py}
                                r="10.5"
                                fill="var(--ch11-pole-halo)"
                                stroke="var(--ch11-pole)"
                                strokeWidth="1.6"
                                strokeDasharray="3,2"
                              />
                            )}
                            {isNear && !isHit && (
                              <circle
                                cx={planeGeom.cx}
                                cy={py}
                                r="10.5"
                                fill="var(--ch11-amber-soft)"
                                stroke="var(--ch11-amber)"
                                strokeWidth="1.5"
                                strokeDasharray="3,2"
                              />
                            )}
                            {isInside && !isHit && !isNear && (
                              <circle
                                cx={planeGeom.cx}
                                cy={py}
                                r="8"
                                fill="var(--ch11-pole-halo)"
                              />
                            )}
                            <line
                              x1={planeGeom.cx - crossR}
                              y1={py - crossR}
                              x2={planeGeom.cx + crossR}
                              y2={py + crossR}
                              stroke={strokeCol}
                              strokeWidth={isInside || isHit ? '2.2' : '1.6'}
                              strokeLinecap="round"
                            />
                            <line
                              x1={planeGeom.cx - crossR}
                              y1={py + crossR}
                              x2={planeGeom.cx + crossR}
                              y2={py - crossR}
                              stroke={strokeCol}
                              strokeWidth={isInside || isHit ? '2.2' : '1.6'}
                              strokeLinecap="round"
                            />
                          </g>
                        );
                      })}
                    </g>
                  );
                })}
              </g>

              {/* 外枠・軸名 */}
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
                y={planeGeom.dims.H - 5}
                textAnchor="middle"
                fontSize={planeGeom.dims.labelFs}
                className="ch11-svg-math"
                fill="var(--text-sub)"
              >
                Re(z)
              </text>
              <text
                x={12}
                y={planeGeom.dims.padT + planeGeom.plotH * 0.5}
                textAnchor="middle"
                fontSize={planeGeom.dims.labelFs}
                className="ch11-svg-math"
                fill="var(--text-sub)"
                transform={`rotate(-90 12 ${planeGeom.dims.padT + planeGeom.plotH * 0.5})`}
              >
                Im(z)
              </text>
            </svg>
          </div>

          <p
            className={`ch11-mini-hint${
              data.hitsPole ? ' is-warn' : data.nearPolePause ? '' : ' is-info'
            }`}
          >
            {data.hitsPole ? (
              <>
                外円 <MathInline tex="C_R^+" /> が厳密に極{' '}
                <MathInline tex={`\\pm ${2 * data.nearestPoleN}\\pi i`} /> 上（
                <MathInline tex={`R = ${2 * data.nearestPoleN}\\pi`} />）を通るため、この半径では留数定理の閉路条件を満たさず適用不可です。
              </>
            ) : data.nearPolePause && data.enclosedPairs !== null ? (
              <>
                外円 <MathInline tex="C_R^+" /> が極{' '}
                <MathInline tex={`\\pm ${2 * data.nearestPoleN}\\pi i`} /> に近接（
                <MathInline tex={`\\lvert R - ${2 * data.nearestPoleN}\\pi\\rvert < 0.08`} />
                ）しているため、数値誤差を避けて外円の数値求積を休止しています。極上ではないため留数定理自体は適用可能であり、
                <MathInline tex={`N = ${data.enclosedPairs}`} /> と有限留数和は定義されています。
              </>
            ) : (
              <>
                上岸は内向き（<MathInline tex="\operatorname{Arg}(-z)=-\pi" />）、下岸は外向き（
                <MathInline tex="+\pi" />）。図では視認のため上下岸をわずかに離して描いていますが、極限では正実軸{' '}
                <MathInline tex="[r, R]" /> の両岸に一致します。点線部 <MathInline tex="[R, +\infty)" />{' '}
                が打切りと無限遠極限の差を生む尾部です。
              </>
            )}
          </p>

          <div className="ch11-legend" aria-label="複素 z 平面の凡例">
            <span className="ch11-legend-item">
              <span className="ch11-swatch-line" style={{ backgroundColor: 'var(--ch11-primary)' }} aria-hidden="true" />
              <span>上岸（内向き、<MathInline tex="-\pi" />）</span>
            </span>
            <span className="ch11-legend-item">
              <span className="ch11-swatch-line" style={{ backgroundColor: 'var(--ch11-amber)' }} aria-hidden="true" />
              <span>小円（反時計回り）</span>
            </span>
            <span className="ch11-legend-item">
              <span className="ch11-swatch-line" style={{ backgroundColor: 'var(--ch11-rose)' }} aria-hidden="true" />
              <span>下岸（外向き、<MathInline tex="+\pi" />）</span>
            </span>
            <span className="ch11-legend-item">
              <span className="ch11-swatch-line" style={{ backgroundColor: 'var(--ch11-secondary)' }} aria-hidden="true" />
              <span>外円 <MathInline tex="C_R^+" />（反時計回り）</span>
            </span>
            <span className="ch11-legend-item">
              <span className="ch11-swatch-pole" aria-hidden="true">×</span>
              <span>小円と外円の間の極 <MathInline tex="\pm 2\pi i n" /></span>
            </span>
            <span className="ch11-legend-item">
              <span className="ch11-swatch-dotted" style={{ color: 'var(--ch11-muted)' }} aria-hidden="true" />
              <span>切断尾部 <MathInline tex="[R, +\infty)" /></span>
            </span>
          </div>
        </div>

        {/* 右パネル：有限留数和 S_k(s) と H_R(s)・H(s) の比較 */}
        <div className="ch11-plot-card">
          <div className="ch11-plot-head">
            <span className="ch11-plot-heading">
              有限留数和 <MathInline tex="S_k(s)" /> と <MathInline tex="H_R(s)" />・<MathInline tex="H(s)" /> の比較
            </span>
            <span className="ch11-plot-note">
              {chartGeom.showIm ? '実部（実線）と虚部（破線）' : '実数値（t = 0）'}
            </span>
          </div>

          <div ref={chartWrapRef} className="ch11-svg-wrap">
            <svg
              className="ch11-svg"
              viewBox={`0 0 ${chartGeom.dims.W} ${chartGeom.dims.H}`}
              role="img"
              aria-label={`極の対の数 k = 0 から 4 に対する有限留数和 S_k(s) と打切りハンケル路積分 H_R(s)、無限遠極限 H(s) の比較グラフ。現在 s = ${formatPointShort(data.sigma, data.t)}。`}
            >
              <defs>
                <clipPath id={chartClipId}>
                  <rect
                    x={chartGeom.dims.padL}
                    y={chartGeom.dims.padT}
                    width={chartGeom.plotW}
                    height={chartGeom.plotH}
                  />
                </clipPath>
              </defs>

              <rect
                x={chartGeom.dims.padL}
                y={chartGeom.dims.padT}
                width={chartGeom.plotW}
                height={chartGeom.plotH}
                fill="var(--bg-sub)"
              />

              {/* Y 目盛り */}
              {chartGeom.yTicks.map((yv) => {
                const py = chartGeom.mapY(yv);
                const isAxis = yv === 0;
                return (
                  <g key={`cy-${yv}`}>
                    <line
                      x1={chartGeom.dims.padL}
                      y1={py}
                      x2={chartGeom.dims.padL + chartGeom.plotW}
                      y2={py}
                      stroke={isAxis ? 'var(--ch11-axis)' : 'var(--ch11-grid)'}
                      strokeWidth={isAxis ? '1.25' : '1'}
                    />
                    <text
                      x={chartGeom.dims.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={chartGeom.dims.tickFs}
                      className="ch11-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(yv)}
                    </text>
                  </g>
                );
              })}

              {/* X 目盛り k = 0..4 */}
              {[0, 1, 2, 3, 4].map((k) => {
                const px = chartGeom.mapX(k);
                return (
                  <g key={`cx-${k}`}>
                    <line
                      x1={px}
                      y1={chartGeom.dims.padT}
                      x2={px}
                      y2={chartGeom.dims.padT + chartGeom.plotH}
                      stroke="var(--ch11-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x={px}
                      y={chartGeom.dims.padT + chartGeom.plotH + 17}
                      textAnchor="middle"
                      fontSize={chartGeom.dims.tickFs}
                      className="ch11-svg-math"
                      fill="var(--text-sub)"
                    >
                      {k}
                    </text>
                  </g>
                );
              })}

              <g clipPath={`url(#${chartClipId})`}>
                {/* 基準線：無限遠極限 Re H(s) */}
                <line
                  x1={chartGeom.dims.padL}
                  y1={chartGeom.mapY(data.hankelLimit.re)}
                  x2={chartGeom.dims.padL + chartGeom.plotW}
                  y2={chartGeom.mapY(data.hankelLimit.re)}
                  stroke="var(--ch11-secondary)"
                  strokeWidth="1.9"
                  strokeDasharray="6,4"
                />

                {/* 基準線：打切り積分 Re H_R(s) */}
                <line
                  x1={chartGeom.dims.padL}
                  y1={chartGeom.mapY(data.hankelTruncated.re)}
                  x2={chartGeom.dims.padL + chartGeom.plotW}
                  y2={chartGeom.mapY(data.hankelTruncated.re)}
                  stroke="var(--ch11-amber)"
                  strokeWidth="1.7"
                  strokeDasharray="2,3"
                />

                {/* 複素 s のとき虚部基準線 */}
                {chartGeom.showIm && (
                  <line
                    x1={chartGeom.dims.padL}
                    y1={chartGeom.mapY(data.hankelLimit.im)}
                    x2={chartGeom.dims.padL + chartGeom.plotW}
                    y2={chartGeom.mapY(data.hankelLimit.im)}
                    stroke="var(--ch11-rose)"
                    strokeWidth="1.4"
                    strokeDasharray="4,4"
                    opacity="0.8"
                  />
                )}

                {/* 有限留数和の折れ線（実部・虚部） */}
                <path
                  d={chartGeom.rePath}
                  fill="none"
                  stroke="var(--ch11-primary)"
                  strokeWidth="2.3"
                />
                {chartGeom.showIm && (
                  <path
                    d={chartGeom.imPath}
                    fill="none"
                    stroke="var(--ch11-rose)"
                    strokeWidth="2.0"
                    strokeDasharray="5,3"
                  />
                )}

                {/* 現在の N における外円寄与（実部の縦矢印：S_N から S_N − 外円積分へ） */}
                {outerContribArrow !== null && (
                  <g>
                    <line
                      x1={outerContribArrow.px}
                      y1={outerContribArrow.yFrom}
                      x2={outerContribArrow.px}
                      y2={outerContribArrow.yTo}
                      stroke="var(--ch11-pole)"
                      strokeWidth="2.3"
                    />
                    {Math.abs(outerContribArrow.dy) >= 9 && (
                      <polygon
                        points={buildArrowPolygon(
                          outerContribArrow.px,
                          outerContribArrow.yTo,
                          0,
                          outerContribArrow.dy > 0 ? 1 : -1,
                          7.5,
                          3.6
                        )}
                        fill="var(--ch11-pole)"
                      />
                    )}
                  </g>
                )}

                {/* 標本点マーカー */}
                {data.partialSums.map((v, k) => {
                  const px = chartGeom.mapX(k);
                  const pyRe = chartGeom.mapY(v.re);
                  const isCurrent = !data.hitsPole && data.enclosedPairs === k;
                  return (
                    <g key={`pt-${k}`}>
                      {isCurrent && (
                        <circle
                          cx={px}
                          cy={pyRe}
                          r="8.5"
                          fill="var(--ch11-primary-soft)"
                          stroke="var(--ch11-primary)"
                          strokeWidth="1.5"
                        />
                      )}
                      <circle
                        cx={px}
                        cy={pyRe}
                        r={isCurrent ? '4.8' : '3.6'}
                        fill="var(--ch11-primary)"
                        stroke="var(--bg-main)"
                        strokeWidth="1.4"
                      />
                      {chartGeom.showIm && (
                        <rect
                          x={px - 3.4}
                          y={chartGeom.mapY(v.im) - 3.4}
                          width="6.8"
                          height="6.8"
                          transform={`rotate(45 ${px.toFixed(2)} ${chartGeom.mapY(v.im).toFixed(2)})`}
                          fill="var(--ch11-rose)"
                          stroke="var(--bg-main)"
                          strokeWidth="1.2"
                        />
                      )}
                    </g>
                  );
                })}
              </g>

              {/* 外枠・軸ラベル */}
              <rect
                x={chartGeom.dims.padL}
                y={chartGeom.dims.padT}
                width={chartGeom.plotW}
                height={chartGeom.plotH}
                fill="none"
                stroke="var(--text-sub)"
                strokeWidth="1.1"
              />
              <text
                x={chartGeom.dims.padL + chartGeom.plotW * 0.5}
                y={chartGeom.dims.H - 5}
                textAnchor="middle"
                fontSize={chartGeom.dims.labelFs}
                className="ch11-svg-math"
                fill="var(--text-sub)"
              >
                取り込んだ極の対の数 k
              </text>
              <text
                x={12}
                y={chartGeom.dims.padT + chartGeom.plotH * 0.5}
                textAnchor="middle"
                fontSize={chartGeom.dims.labelFs}
                className="ch11-svg-math"
                fill="var(--text-sub)"
                transform={`rotate(-90 12 ${chartGeom.dims.padT + chartGeom.plotH * 0.5})`}
              >
                値
              </text>
            </svg>
          </div>

          <div className="ch11-legend" aria-label="比較グラフの凡例">
            <span className="ch11-legend-item">
              <span className="ch11-swatch-dot" style={{ backgroundColor: 'var(--ch11-primary)' }} aria-hidden="true" />
              <span><MathInline tex="\operatorname{Re} S_k(s)" /></span>
            </span>
            {chartGeom.showIm && (
              <span className="ch11-legend-item">
                <span className="ch11-swatch-diamond" style={{ backgroundColor: 'var(--ch11-rose)' }} aria-hidden="true" />
                <span><MathInline tex="\operatorname{Im} S_k(s)" /></span>
              </span>
            )}
            <span className="ch11-legend-item">
              <span className="ch11-swatch-dashed" style={{ color: 'var(--ch11-secondary)' }} aria-hidden="true" />
              <span>無限遠極限 <MathInline tex="\operatorname{Re} H(s)" /></span>
            </span>
            <span className="ch11-legend-item">
              <span className="ch11-swatch-dotted" style={{ color: 'var(--ch11-amber)' }} aria-hidden="true" />
              <span>打切り <MathInline tex="\operatorname{Re} H_R(s)" /></span>
            </span>
            <span className="ch11-legend-item">
              <span className="ch11-swatch-line" style={{ backgroundColor: 'var(--ch11-pole)' }} aria-hidden="true" />
              <span>外円寄与の実部</span>
            </span>
          </div>
        </div>
      </div>

      {/* 下段 2 カラム：操作 / 数値読み取り */}
      <div className="ch11-bottom-grid">
        {/* 操作カード */}
        <div className="ch11-card">
          <h5 className="ch11-card-title">パラメータ操作</h5>

          <div className="ch11-control-block">
            <label htmlFor={rSliderId} className="ch11-control-label">
              <span>外円半径 <MathInline tex="R" /></span>
              <span className="ch11-mono">{rDisplayLabel}</span>
            </label>
            <input
              id={rSliderId}
              type="range"
              className="ch11-slider"
              min={HANKEL_R_MIN}
              max={HANKEL_R_MAX}
              step={HANKEL_R_STEP}
              value={sliderRValue}
              aria-valuetext={rDisplayLabel}
              onChange={(e) => setR(Number(e.target.value))}
            />
            <div className="ch11-btn-row" role="group" aria-label="外円半径のクイック選択">
              {HANKEL_R_QUICK.map((item) => {
                const active =
                  Math.abs(data.R - item.value) <
                  (item.exactPole ? HANKEL_EXACT_POLE_EPS : 0.005);
                return (
                  <button
                    key={item.label}
                    type="button"
                    className={`ch11-chip-btn is-sm${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setR(item.value)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <p className="ch11-help-note">
              小円半径は <MathInline tex="r = 1.5" /> に固定しています（<MathInline tex="0 < r < 2\pi" /> の範囲では積分の値は <MathInline tex="r" /> に依りません）。
            </p>
          </div>

          <div className="ch11-control-block">
            <label htmlFor={sigmaSliderId} className="ch11-control-label">
              <span>実部 <MathInline tex="\sigma = \operatorname{Re}(s)" /></span>
              <span className="ch11-mono">{formatRealShort(data.sigma, 1)}</span>
            </label>
            <input
              id={sigmaSliderId}
              type="range"
              className="ch11-slider"
              min={HANKEL_SIGMA_MIN}
              max={HANKEL_SIGMA_MAX}
              step={0.1}
              value={data.sigma}
              onChange={(e) => setSigma(Number(e.target.value))}
            />
          </div>

          <div className="ch11-control-block">
            <label htmlFor={tSliderId} className="ch11-control-label">
              <span>虚部 <MathInline tex="t = \operatorname{Im}(s)" /></span>
              <span className="ch11-mono">{formatRealShort(data.t, 1)}</span>
            </label>
            <input
              id={tSliderId}
              type="range"
              className="ch11-slider"
              min={HANKEL_T_MIN}
              max={HANKEL_T_MAX}
              step={0.1}
              value={data.t}
              onChange={(e) => setT(Number(e.target.value))}
            />
          </div>

          <div
            className={`ch11-insight-box${
              data.hitsPole
                ? ' is-warn'
                : data.nearPolePause || data.sigma >= 0
                  ? ' is-amber'
                  : ''
            }`}
          >
            {data.hitsPole ? (
              <>
                <strong>
                  極上（<MathInline tex={`R = ${2 * data.nearestPoleN}\\pi`} />・適用不可）：
                </strong>
                半径 <MathInline tex="R = 2\pi n" /> の外円上に 1 位の極{' '}
                <MathInline tex="\pm 2\pi i n" /> があり、外円積分が定義できないため留数定理を適用できません。この図では{' '}
                <MathInline tex="N" /> と有限留数和の表示も休みます。打切り積分{' '}
                <MathInline tex="H_R(s)" />・無限遠極限 <MathInline tex="H(s)" />・切断尾部は引き続き定義されています。半径を動かし、極を通る前後を比べてください。
              </>
            ) : data.nearPolePause ? (
              <>
                <strong>極近傍（外円の数値求積を休止）：</strong>
                極 <MathInline tex={`\\pm ${2 * data.nearestPoleN}\\pi i`} /> に近いため外円の数値求積を休止していますが、厳密な極上ではないため留数定理自体は適用可能です。<MathInline tex="N = \lfloor R/(2\pi)\rfloor" /> と有限留数和、および{' '}
                <MathInline tex="H_R(s)" />・<MathInline tex="H(s)" />・尾部はそのまま定義されています。
              </>
            ) : data.sigma < 0 ? (
              <>
                <strong><MathInline tex="\operatorname{Re}(s) < 0" /> の領域：</strong>
                極の中間の半径列 <MathInline tex="R_N = (2N + 1)\pi" /> に沿って広げると、外円積分項が小さくなり、有限留数和{' '}
                <MathInline tex="\sum_{n=1}^{N} 2(2\pi n)^{s-1}\sin(\pi s/2)" /> が無限遠極限{' '}
                <MathInline tex="H(s)" /> へ近づく様子が観察できます。
              </>
            ) : (
              <>
                <strong><MathInline tex="\operatorname{Re}(s) \ge 0" /> の比較：</strong>
                有限半径 <MathInline tex="R" /> の留数定理{' '}
                <MathInline tex="H_R = S_N - (2\pi i)^{-1}\int_{C_R^+} F\,dz" /> 自体は成り立ちますが、本文の外円評価{' '}
                <MathInline tex="O_s(R^\sigma)" /> だけからは外円積分が <MathInline tex="0" /> に収束するとは言えません（有限の数値例は証明ではありません）。関数等式の導出でまず{' '}
                <MathInline tex="\operatorname{Re}(s) < 0" /> に制限する理由を観察できます。
              </>
            )}
          </div>
        </div>

        {/* 数値読み取りカード */}
        <div className="ch11-card">
          <h5 className="ch11-card-title">
            数値読み取り（<MathInline tex={`s = ${formatPointShort(data.sigma, data.t).replace(/−/g, '-')}`} />）
          </h5>

          <div className="ch11-subhead">
            <span>
              閉路恒等式 <MathInline tex="H_R(s) = \sum_{n=1}^{N} R_n(s) - \frac{1}{2\pi i}\int_{C_R^+} F\,dz" />
            </span>
            <span
              className={`ch11-kind-tag ${
                data.hitsPole ? 'is-warn' : data.nearPolePause ? 'is-amber' : 'is-approx'
              }`}
            >
              {data.hitsPole
                ? '極上・適用不可'
                : data.nearPolePause
                  ? '極近傍・求積休止'
                  : '数値求積'}
            </span>
          </div>

          <dl className="ch11-readout-list">
            <div className="ch11-readout-row">
              <dt className="ch11-readout-key">
                小円と外円の間の非零極の対の数 <MathInline tex="N" />
              </dt>
              <dd className="ch11-readout-val">
                {data.hitsPole || data.enclosedPairs === null
                  ? '未定義（極上・適用不可）'
                  : `${data.enclosedPairs} 対（${2 * data.enclosedPairs} 個）`}
              </dd>
            </div>
            <div className="ch11-readout-row">
              <dt className="ch11-readout-key">
                有限留数和 <MathInline tex="\sum_{n=1}^{N} 2(2\pi n)^{s-1}\sin(\pi s/2)" />
              </dt>
              <dd className="ch11-readout-val is-primary">
                {data.hitsPole || data.residueSum === null
                  ? '未定義（極上・適用不可）'
                  : formatComplexCompact(data.residueSum, 5)}
              </dd>
            </div>
            <div className="ch11-readout-row">
              <dt className="ch11-readout-key">
                外円積分 <MathInline tex="\frac{1}{2\pi i}\int_{C_R^+} F(z)\,dz" />
              </dt>
              <dd className="ch11-readout-val is-pole">
                {data.hitsPole
                  ? '未定義（極上・適用不可）'
                  : data.nearPolePause
                    ? '休止（極近傍のため未評価）'
                    : data.outerCircleTerm !== null
                      ? formatComplexCompact(data.outerCircleTerm, 5)
                      : '未評価'}
              </dd>
            </div>
            <div className="ch11-readout-row is-highlight">
              <dt className="ch11-readout-key">
                打切りハンケル路 <MathInline tex="H_R(s) = -\frac{1}{2\pi i}\int_{\mathcal{H}_{r,R}} F\,dz" />
              </dt>
              <dd className="ch11-readout-val is-amber">
                {formatComplexCompact(data.hankelTruncated, 5)}
              </dd>
              {data.hitsPole ? (
                <dd className="ch11-readout-sub">
                  極上のため右辺（留数和 − 外円積分）と数値差は未定義
                </dd>
              ) : data.nearPolePause ? (
                <dd className="ch11-readout-sub">
                  極近傍のため外円の数値求積を休止（右辺数値・差は未評価。極上でなければ定理は適用可能）
                </dd>
              ) : data.rhsCombined !== null && data.identityGap !== null ? (
                <dd className="ch11-readout-sub">
                  右辺（留数和 − 外円積分）との数値差：{formatSmallError(data.identityGap)}
                </dd>
              ) : (
                <dd className="ch11-readout-sub">右辺数値・差は未評価</dd>
              )}
            </div>
          </dl>

          <div className="ch11-subhead">
            <span>打切り <MathInline tex="H_R(s)" /> と無限遠極限 <MathInline tex="H(s)" /> の区別</span>
            <span className="ch11-kind-tag is-approx">尾部評価</span>
          </div>

          <dl className="ch11-readout-list">
            <div className="ch11-readout-row">
              <dt className="ch11-readout-key">
                無限遠極限 <MathInline tex="H(s) = -\frac{1}{2\pi i}\int_{\mathcal{H}} F(z)\,dz" />
              </dt>
              <dd className="ch11-readout-val is-secondary">
                {formatComplexCompact(data.hankelLimit, 5)}
              </dd>
            </div>
            <div className="ch11-readout-row">
              <dt className="ch11-readout-key">
                切断尾部 <MathInline tex="H(s) - H_R(s) = \frac{\sin\pi s}{\pi}\int_R^\infty \frac{x^{s-1}}{e^x-1}\,dx" />
              </dt>
              <dd className="ch11-readout-val">
                {isIntegerS
                  ? '0（整数 s で両岸相殺）'
                  : tailMag < 1e-15
                    ? '数値上ほぼ 0'
                    : formatComplexCompact(data.cutTailDiff, 5)}
              </dd>
            </div>
            {latestPairIndex !== null && latestPairResidue !== null && (
              <div className="ch11-readout-row">
                <dt className="ch11-readout-key">
                  最新に取り込んだ第 <MathInline tex={String(latestPairIndex)} /> 対の留数和{' '}
                  <MathInline tex={`R_{${latestPairIndex}}(s)`} />
                </dt>
                <dd className="ch11-readout-val">
                  {formatComplexCompact(latestPairResidue, 5)}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {/* 観察の問い */}
      <div className="ch11-questions-box">
        <p className="ch11-questions-title">数式と照らし合わせて観察してみよう</p>
        <ol className="ch11-questions-list">
          <li>
            <MathInline tex="s = -1" /> を選び、クイック選択などで <MathInline tex="R" /> を{' '}
            <MathInline tex="3\pi, 5\pi, 7\pi, 9\pi" /> に近い値へと増やすと、有限留数和が{' '}
            <MathInline tex="-\frac{1}{2\pi^2}\sum_{n=1}^{N}\frac{1}{n^2}" /> に一致し、
            <MathInline tex="H(-1) = \zeta(-1) = -1/12 \approx -0.08333" /> へ近づく一方、外円積分が小さくなる様子を観察してみよう。
          </li>
          <li>
            自明零点 <MathInline tex="s = -2" /> では因子 <MathInline tex="\sin(\pi s/2) = \sin(-\pi) = 0" />{' '}
            のためにすべての対の留数和 <MathInline tex="R_n(-2)" /> が <MathInline tex="0" /> となり、切断尾部も{' '}
            <MathInline tex="0" /> になることを確かめてみよう。
          </li>
          <li>
            <MathInline tex="s = 0.5" />（<MathInline tex="\operatorname{Re}(s) > 0" />）と{' '}
            <MathInline tex="R = 2.6" /> では、有限半径の留数定理は成り立つものの、
            <MathInline tex="H_R(s)" /> と <MathInline tex="H(s)" /> の間に切断尾部の差があることを確かめ、さらに{' '}
            <MathInline tex="R" /> を <MathInline tex="3\pi, 5\pi, 7\pi, 9\pi" />{' '}
            に近い値へ順に動かして、留数和と外円積分の大きさを比較しよう（
            <MathInline tex="\operatorname{Re}(s) \ge 0" /> では本文の外円評価{' '}
            <MathInline tex="O_s(R^\sigma)" /> だけからは <MathInline tex="0" /> に収束するとは言えません）。
          </li>
        </ol>
      </div>

      <p className="ch11-disclaimer">
        ※ 表示される積分値は有限分割の複合シンプソン則および有限区間打切り（尾部 <MathInline tex="[R, R+42]" />）による倍精度数値実験であり、
        ハンケル積分による全平面接続・自明な零点・関数等式の厳密な証明を代替するものではありません。
      </p>
    </section>
  );
}

/* ============================================================================
 * 対話型図解 14.1：ξ(s) = ξ(1 - s) の鏡像対称性マップ
 *
 * 規約（NOTATION.md 準拠）：
 *   ξ(s) = (1/2) s (s - 1) π^{-s/2} Γ(s/2) ζ(s)
 *   Ξ(t) = ξ(1/2 + it)
 *   臨界帯は開帯 0 < Re(s) < 1（閉帯 0 ≤ Re(s) ≤ 1 と明確に区別）
 *
 * 独立評価アルゴリズム：
 *   s と 1 - s（および共役 s̄, 1 - s̄）のそれぞれに対し、
 *   関数等式を使わずに直接式
 *     ξ(w) = π^{-w/2} Γ(w/2 + 1) (1 + (w - 1) g(w))
 *   （g(w) = ζ(w) - 1/(w-1) は src/utils/complexZeta.ts の regularZeta、
 *    Γ(w/2 + 1) は Re(w/2 + 1) ≥ 0.75 上での複素 Lanczos 近似）
 *   を独立に計算する。w = 0, 1 では ξ 自体は極を持たず、直接式の極と零の相殺による極限値 1/2 を明示する。
 * ============================================================================ */

const XI_SIGMA_MIN = -0.5;
const XI_SIGMA_MAX = 1.5;
const XI_T_MIN = -15.0;
const XI_T_MAX = 15.0;
const XI_SIGMA_STEP = 0.05;
const XI_T_STEP = 0.01;

const DEFAULT_XI_SIGMA = 0.25;
const DEFAULT_XI_T = 1.8;

interface XiPreset {
  id: string;
  label: string;
  sigma: number;
  t: number;
}

const XI_PRESETS: readonly XiPreset[] = [
  { id: 'general', label: '臨界帯内の一般点（0.25 + 1.80i）', sigma: 0.25, t: 1.8 },
  { id: 'crit-line', label: '臨界線上（0.50 + 3.00i：実数性）', sigma: 0.5, t: 3.0 },
  { id: 'first-zero', label: '第1零点付近（0.50 + 14.13i）', sigma: 0.5, t: 14.13 },
  { id: 'center', label: '中心点（0.50 + 0i：4点一致）', sigma: 0.5, t: 0 },
  { id: 'real-axis', label: '実軸上（0.20 + 0i）', sigma: 0.2, t: 0 },
  { id: 'removable-1', label: '境界での極相殺（s = 1, 1 − s = 0）', sigma: 1.0, t: 0 },
  { id: 'outside', label: '臨界帯外（1.30 + 1.20i）', sigma: 1.3, t: 1.2 }
];

/**
 * Re(w) >= 0.5 における π^{-s/2} Γ(s/2 + 1) の複素 Lanczos 直接評価。
 * w = s/2 + 1 に対し Re(w) = σ/2 + 1 ≥ 0.75 (σ ∈ [-0.5, 1.5])。
 */
function evalPiGammaHalfPlusOne(sigma: number, t: number): Complex | null {
  const wRe = 0.5 * sigma + 1;
  const wIm = 0.5 * t;
  const zRe = wRe - 1;
  const zIm = wIm;

  let sumRe = LANCZOS_COEFFS[0];
  let sumIm = 0;
  for (let k = 1; k < LANCZOS_COEFFS.length; k += 1) {
    const denRe = zRe + k;
    const denIm = zIm;
    const denSq = denRe * denRe + denIm * denIm;
    if (denSq === 0) return null;
    const c = LANCZOS_COEFFS[k];
    sumRe += (c * denRe) / denSq;
    sumIm += (-c * denIm) / denSq;
  }

  const uRe = zRe + LANCZOS_G + 0.5;
  const uIm = zIm;
  const logURe = 0.5 * Math.log(uRe * uRe + uIm * uIm);
  const logUIm = Math.atan2(uIm, uRe);

  const pRe = zRe + 0.5;
  const pIm = zIm;

  // 指数部 = -(s/2) log π + (z + 0.5) Log(u) - u
  const expRe = -0.5 * sigma * LOG_PI + (pRe * logURe - pIm * logUIm) - uRe;
  const expIm = -0.5 * t * LOG_PI + (pRe * logUIm + pIm * logURe) - uIm;

  const pref = cExp({ re: expRe, im: expIm });
  const prod = cMul(pref, { re: sumRe, im: sumIm });
  const outRe = SQRT_TWO_PI * prod.re;
  const outIm = SQRT_TWO_PI * prod.im;
  if (!Number.isFinite(outRe) || !Number.isFinite(outIm)) return null;
  return {
    re: Math.abs(outRe) < 1e-16 ? 0 : outRe,
    im: Math.abs(outIm) < 1e-16 ? 0 : outIm
  };
}

export interface XiPointEval {
  sigma: number;
  t: number;
  isRemovableZero: boolean;
  isRemovableOne: boolean;
  zetaVal: Complex | null;
  xiVal: Complex | null;
}

/** 関数等式を使わずに単一点 w = σ + it で ξ(w) を直接評価する */
export function evaluateXiDirect(sigma: number, t: number): XiPointEval {
  const isRemovableZero = Math.abs(sigma) < 1e-9 && Math.abs(t) < 1e-9;
  const isRemovableOne = Math.abs(sigma - 1) < 1e-9 && Math.abs(t) < 1e-9;

  if (isRemovableZero) {
    return {
      sigma: 0,
      t: 0,
      isRemovableZero: true,
      isRemovableOne: false,
      zetaVal: { re: -0.5, im: 0 },
      xiVal: { re: 0.5, im: 0 }
    };
  }
  if (isRemovableOne) {
    return {
      sigma: 1,
      t: 0,
      isRemovableZero: false,
      isRemovableOne: true,
      zetaVal: null,
      xiVal: { re: 0.5, im: 0 }
    };
  }

  const reg = regularZeta(sigma, t);
  const zetaVal = complexZeta(sigma, t);
  const piGamma = evalPiGammaHalfPlusOne(sigma, t);
  if (reg === null || piGamma === null) {
    return {
      sigma,
      t,
      isRemovableZero: false,
      isRemovableOne: false,
      zetaVal,
      xiVal: null
    };
  }

  // (w - 1) ζ(w) = 1 + (w - 1) g(w)（w = 1 近傍での極と零の桁落ち回避）
  const wMinus1: Complex = { re: sigma - 1, im: t };
  const sMinus1Zeta = cAdd({ re: 1, im: 0 }, cMul(wMinus1, reg));
  const xiVal = cMul(piGamma, sMinus1Zeta);

  return {
    sigma,
    t,
    isRemovableZero: false,
    isRemovableOne: false,
    zetaVal,
    xiVal: Number.isFinite(xiVal.re) && Number.isFinite(xiVal.im) ? xiVal : null
  };
}

type SymmetryCase = 'center' | 'critical' | 'real' | 'general';

export function XiSymmetryMapFigure() {
  const uid = useId();
  const sWrapRef = useRef<HTMLDivElement>(null);
  const wWrapRef = useRef<HTMLDivElement>(null);
  const sSvgRef = useRef<SVGSVGElement>(null);
  const draggingRef = useRef<boolean>(false);

  const sWidth = useElementWidth(sWrapRef, 360);
  const wWidth = useElementWidth(wWrapRef, 360);
  const isSCompact = sWidth < 360;
  const isWCompact = wWidth < 360;

  const [sigma, setSigma] = useState<number>(DEFAULT_XI_SIGMA);
  const [t, setT] = useState<number>(DEFAULT_XI_T);
  const [tZoom, setTZoom] = useState<'near' | 'wide'>('near');

  // |t| > 4.2 の点を選んだ場合は自動で広域表示にして迷子を防ぐ
  const effectiveZoom: 'near' | 'wide' = Math.abs(t) > 4.2 ? 'wide' : tZoom;

  const evalS = useMemo(() => evaluateXiDirect(sigma, t), [sigma, t]);
  const evalPointSym = useMemo(() => evaluateXiDirect(1 - sigma, -t), [sigma, t]);
  const evalConj = useMemo(() => evaluateXiDirect(sigma, -t), [sigma, t]);
  const evalCritMirror = useMemo(() => evaluateXiDirect(1 - sigma, t), [sigma, t]);

  const onCritical = Math.abs(sigma - 0.5) < 1e-9;
  const onReal = Math.abs(t) < 1e-9;
  const symmetryCase: SymmetryCase =
    onCritical && onReal ? 'center' : onCritical ? 'critical' : onReal ? 'real' : 'general';

  const inOpenStrip = sigma > ZERO_TOL && sigma < 1 - ZERO_TOL;
  const onStripBoundary = Math.abs(sigma) < ZERO_TOL || Math.abs(sigma - 1) < ZERO_TOL;

  const funcEqDiff: number | null =
    evalS.xiVal !== null && evalPointSym.xiVal !== null
      ? cAbs(cSub(evalS.xiVal, evalPointSym.xiVal))
      : null;

  const conjDiff: number | null =
    evalS.xiVal !== null && evalConj.xiVal !== null
      ? cAbs(cSub(evalConj.xiVal, { re: evalS.xiVal.re, im: -evalS.xiVal.im }))
      : null;

  const critMirrorDiff: number | null =
    evalS.xiVal !== null && evalCritMirror.xiVal !== null
      ? cAbs(cSub(evalCritMirror.xiVal, { re: evalS.xiVal.re, im: -evalS.xiVal.im }))
      : null;

  const handleReset = useCallback(() => {
    setSigma(DEFAULT_XI_SIGMA);
    setT(DEFAULT_XI_T);
    setTZoom('near');
  }, []);

  const applyPreset = useCallback((p: XiPreset) => {
    setSigma(p.sigma);
    setT(p.t);
    setTZoom(Math.abs(p.t) > 4.2 ? 'wide' : 'near');
  }, []);

  const isPresetActive = useCallback(
    (p: XiPreset) => Math.abs(sigma - p.sigma) < 1e-4 && Math.abs(t - p.t) < 1e-4,
    [sigma, t]
  );

  /* 左パネル：複素 s 平面（臨界帯・臨界線・4 点の対称性） */
  const sGeom = useMemo(() => {
    const dims = isSCompact
      ? { W: 300, H: 274, padL: 42, padR: 14, padT: 18, padB: 36, tickFs: 11, labelFs: 11.5 }
      : { W: 400, H: 332, padL: 48, padR: 16, padT: 20, padB: 40, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const minX = -0.65;
    const maxX = 1.65;
    const maxY = effectiveZoom === 'wide' ? 16.0 : 4.6;
    const minY = -maxY;

    const mapX = (x: number) => dims.padL + ((x - minX) / (maxX - minX)) * plotW;
    const mapY = (y: number) => dims.padT + ((maxY - y) / (maxY - minY)) * plotH;

    const xTicks = [-0.5, 0, 0.5, 1, 1.5];
    const yTicks =
      effectiveZoom === 'wide'
        ? [-15, -10, -5, 0, 5, 10, 15]
        : [-4, -2, 0, 2, 4];

    const pS = { x: mapX(sigma), y: mapY(t) };
    const pOneMinusS = { x: mapX(1 - sigma), y: mapY(-t) };
    const pConj = { x: mapX(sigma), y: mapY(-t) };
    const pCritMirror = { x: mapX(1 - sigma), y: mapY(t) };
    const pCenter = { x: mapX(0.5), y: mapY(0) };

    return {
      dims,
      plotW,
      plotH,
      minX,
      maxX,
      minY,
      maxY,
      mapX,
      mapY,
      xTicks,
      yTicks,
      pS,
      pOneMinusS,
      pConj,
      pCritMirror,
      pCenter
    };
  }, [isSCompact, effectiveZoom, sigma, t]);

  const updateSFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const svg = sSvgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const vx = ((clientX - rect.left) / rect.width) * sGeom.dims.W;
      const vy = ((clientY - rect.top) / rect.height) * sGeom.dims.H;
      const wx = sGeom.minX + ((vx - sGeom.dims.padL) / sGeom.plotW) * (sGeom.maxX - sGeom.minX);
      const wy = sGeom.maxY - ((vy - sGeom.dims.padT) / sGeom.plotH) * (sGeom.maxY - sGeom.minY);
      setSigma(snapValue(wx, XI_SIGMA_STEP, XI_SIGMA_MIN, XI_SIGMA_MAX, 2));
      setT(snapValue(wy, 0.05, XI_T_MIN, XI_T_MAX, 2));
    },
    [sGeom]
  );

  const handleSPointerDown = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      draggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateSFromPointer(e.clientX, e.clientY);
    },
    [updateSFromPointer]
  );

  const handleSPointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      if (!draggingRef.current) return;
      updateSFromPointer(e.clientX, e.clientY);
    },
    [updateSFromPointer]
  );

  const handleSPointerUp = useCallback((e: ReactPointerEvent<SVGSVGElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  const handleSKeyDown = useCallback((e: ReactKeyboardEvent<SVGSVGElement>) => {
    const stepX = e.shiftKey ? 0.05 : 0.1;
    const stepY = e.shiftKey ? 0.01 : 0.25;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSigma((prev) => snapValue(prev + stepX, XI_SIGMA_STEP, XI_SIGMA_MIN, XI_SIGMA_MAX, 2));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSigma((prev) => snapValue(prev - stepX, XI_SIGMA_STEP, XI_SIGMA_MIN, XI_SIGMA_MAX, 2));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setT((prev) => snapValue(prev + stepY, XI_T_STEP, XI_T_MIN, XI_T_MAX, 2));
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setT((prev) => snapValue(prev - stepY, XI_T_STEP, XI_T_MIN, XI_T_MAX, 2));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSigma(0.5);
      setT(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSigma(0.5);
    }
  }, []);

  /* 右パネル：複素 ξ 値平面（独立評価された 4 点の像の合流・共役対称を可視化） */
  const wGeom = useMemo(() => {
    const dims = isWCompact
      ? { W: 300, H: 274, padL: 52, padR: 14, padT: 18, padB: 36, tickFs: 10.5, labelFs: 11.5 }
      : { W: 400, H: 332, padL: 58, padR: 16, padT: 20, padB: 40, tickFs: 11, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const vals: Complex[] = [];
    if (evalS.xiVal !== null) vals.push(evalS.xiVal);
    if (evalPointSym.xiVal !== null) vals.push(evalPointSym.xiVal);
    if (evalConj.xiVal !== null) vals.push(evalConj.xiVal);
    if (evalCritMirror.xiVal !== null) vals.push(evalCritMirror.xiVal);

    let maxCoord = 0;
    for (const v of vals) {
      maxCoord = Math.max(maxCoord, Math.abs(v.re), Math.abs(v.im));
    }
    const halfSpan = maxCoord < 1e-7 ? 1e-4 : maxCoord * 1.38;

    const scale = Math.min(plotW, plotH) / (2 * halfSpan);
    const worldHalfX = plotW / (2 * scale);
    const worldHalfY = plotH / (2 * scale);
    const minX = -worldHalfX;
    const maxY = worldHalfY;

    const mapX = (x: number) => dims.padL + (x - minX) * scale;
    const mapY = (y: number) => dims.padT + (maxY - y) * scale;

    const xTicks = filterSpacedTicks(
      niceTicks(-worldHalfX, worldHalfX, isWCompact ? 3 : 5),
      mapX,
      isWCompact ? 56 : 64,
      dims.padL + 16,
      dims.padL + plotW - 16
    );
    const yTicks = filterSpacedTicks(
      niceTicks(-worldHalfY, worldHalfY, isWCompact ? 5 : 5),
      mapY,
      30,
      dims.padT + 10,
      dims.padT + plotH - 10
    );

    return {
      dims,
      plotW,
      plotH,
      halfSpan,
      mapX,
      mapY,
      xTicks,
      yTicks
    };
  }, [isWCompact, evalS.xiVal, evalPointSym.xiVal, evalConj.xiVal, evalCritMirror.xiVal]);

  const sClipId = `${uid}-xi-s-clip`;
  const wClipId = `${uid}-xi-w-clip`;
  const sigmaSliderId = `${uid}-xi-sigma`;
  const tSliderId = `${uid}-xi-t`;

  const formatWTick = (v: number): string => {
    if (Math.abs(v) < wGeom.halfSpan * 1e-6) return '0';
    const av = Math.abs(v);
    if (av < 1e-3 || av >= 1e4) {
      const exp = Math.floor(Math.log10(av));
      const mant = (av / Math.pow(10, exp)).toFixed(1);
      return `${v < 0 ? '−' : ''}${mant}e${exp}`;
    }
    if (av < 0.1) return `${v < 0 ? '−' : ''}${av.toFixed(3)}`;
    return formatAxisTick(v);
  };

  const isRemovablePair =
    evalS.isRemovableZero ||
    evalS.isRemovableOne ||
    evalPointSym.isRemovableZero ||
    evalPointSym.isRemovableOne;

  const statusTone = isRemovablePair
    ? 'is-amber'
    : symmetryCase === 'critical' || symmetryCase === 'center'
      ? 'is-ok'
      : 'is-info';

  const statusLabel = isRemovablePair
    ? 's = 0, 1（直接式の極を相殺・ξ(0) = ξ(1) = 1/2）'
    : symmetryCase === 'center'
      ? '中心点 s = 1/2（4 点が 1 点に一致）'
      : symmetryCase === 'critical'
        ? '臨界線上（1 − s = s̄ が一致・Ξ(t) ∈ R）'
        : symmetryCase === 'real'
          ? '実軸上（s = s̄、1 − s = 1 − s̄ が一致）'
          : inOpenStrip
            ? '臨界帯（開帯 0 < σ < 1）内の 4 点対称'
            : onStripBoundary
              ? '臨界帯の境界（σ = 0 または 1）上の 4 点'
              : '臨界帯の閉包外（両側独立評価）';

  return (
    <section
      className="ch11-fig"
      aria-label="対話型図解 14.1：ξ(s) = ξ(1 − s) の鏡像対称性マップ"
    >
      <div className="ch11-head">
        <h4 className="ch11-title">
          対話型図解 14.1：<MathInline tex="\xi(s) = \xi(1 - s)" /> の鏡像対称性マップ
        </h4>
        <p className="ch11-sub">
          複素平面上の点 <MathInline tex="s = \sigma + it" /> を動かして、中心{' '}
          <MathInline tex="s = \frac{1}{2}" /> に関する<strong>点対称</strong>{' '}
          <MathInline tex="1 - s" />、臨界線 <MathInline tex="\sigma = \frac{1}{2}" /> に関する<strong>鏡映</strong>{' '}
          <MathInline tex="1 - \overline{s}" />、実軸に関する<strong>鏡映</strong>{' '}
          <MathInline tex="\overline{s}" /> の幾何学的な違いを区別し、関数等式を使わずに両側を独立評価した{' '}
          <MathInline tex="\xi(s)" /> と <MathInline tex="\xi(1 - s)" /> の値を比較します。
        </p>
      </div>

      {/* 上部プリセット・状態バー */}
      <div className="ch11-toolbar">
        <div className="ch11-toolbar-top">
          <span className="ch11-toolbar-label">すぐ試せる例</span>
          <div className="ch11-toolbar-actions">
            <span className={`ch11-status-pill ${statusTone}`}>{statusLabel}</span>
            <button type="button" className="ch11-chip-btn is-reset" onClick={handleReset}>
              初期値へ戻す
            </button>
          </div>
        </div>
        <div className="ch11-btn-row" role="group" aria-label="対称点の代表例">
          {XI_PRESETS.map((preset) => {
            const active = isPresetActive(preset);
            return (
              <button
                key={preset.id}
                type="button"
                className={`ch11-chip-btn${active ? ' is-active' : ''}`}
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
      <div className="ch11-panels-grid">
        {/* 左パネル：複素 s 平面 */}
        <div className="ch11-plot-card">
          <div className="ch11-plot-head">
            <span className="ch11-plot-heading">
              複素 <MathInline tex="s" /> 平面：点対称と 2 つの鏡映
            </span>
            <div className="ch11-segmented" role="group" aria-label="虚軸ズーム切替">
              <button
                type="button"
                className={`ch11-segmented-btn${effectiveZoom === 'near' ? ' is-active' : ''}`}
                aria-pressed={effectiveZoom === 'near'}
                disabled={Math.abs(t) > 4.2}
                onClick={() => setTZoom('near')}
              >
                近域 |t| ≤ 4.5
              </button>
              <button
                type="button"
                className={`ch11-segmented-btn${effectiveZoom === 'wide' ? ' is-active' : ''}`}
                aria-pressed={effectiveZoom === 'wide'}
                onClick={() => setTZoom('wide')}
              >
                広域 |t| ≤ 16
              </button>
            </div>
          </div>

          <div ref={sWrapRef} className="ch11-svg-wrap">
            <svg
              ref={sSvgRef}
              className="ch11-svg is-interactive"
              viewBox={`0 0 ${sGeom.dims.W} ${sGeom.dims.H}`}
              tabIndex={0}
              role="application"
              aria-label={`複素 s 平面上の点 s = ${formatPointShort(sigma, t)} と対称点 1 − s, s̄, 1 − s̄。ドラッグまたは矢印キー（Shift併用で σ は 0.05、t は 0.01 微調整、Homeで中心 1/2、Endで臨界線上へ射影）で s を移動できます。`}
              onPointerDown={handleSPointerDown}
              onPointerMove={handleSPointerMove}
              onPointerUp={handleSPointerUp}
              onPointerCancel={handleSPointerUp}
              onKeyDown={handleSKeyDown}
            >
              <defs>
                <clipPath id={sClipId}>
                  <rect
                    x={sGeom.dims.padL}
                    y={sGeom.dims.padT}
                    width={sGeom.plotW}
                    height={sGeom.plotH}
                  />
                </clipPath>
              </defs>

              <rect
                x={sGeom.dims.padL}
                y={sGeom.dims.padT}
                width={sGeom.plotW}
                height={sGeom.plotH}
                fill="var(--bg-sub)"
              />

              {/* 臨界帯（開帯 0 < σ < 1）の淡い網掛け */}
              <rect
                x={sGeom.mapX(0)}
                y={sGeom.dims.padT}
                width={sGeom.mapX(1) - sGeom.mapX(0)}
                height={sGeom.plotH}
                fill="var(--ch11-strip-fill)"
              />

              {/* X 目盛り */}
              {sGeom.xTicks.map((xv) => {
                const px = sGeom.mapX(xv);
                const isZeroOrOne = xv === 0 || xv === 1;
                const isCrit = Math.abs(xv - 0.5) < 1e-6;
                return (
                  <g key={`sx-${xv}`}>
                    <line
                      x1={px}
                      y1={sGeom.dims.padT}
                      x2={px}
                      y2={sGeom.dims.padT + sGeom.plotH}
                      stroke={
                        isCrit
                          ? 'var(--ch11-secondary)'
                          : isZeroOrOne
                            ? 'var(--ch11-axis)'
                            : 'var(--ch11-grid)'
                      }
                      strokeWidth={isCrit ? '1.6' : isZeroOrOne ? '1.2' : '1'}
                      strokeDasharray={isCrit ? '6,3,2,3' : isZeroOrOne ? '4,3' : undefined}
                    />
                    <text
                      x={px}
                      y={sGeom.dims.padT + sGeom.plotH + 16}
                      textAnchor="middle"
                      fontSize={sGeom.dims.tickFs}
                      className="ch11-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(xv)}
                    </text>
                  </g>
                );
              })}

              {/* Y 目盛り */}
              {sGeom.yTicks.map((yv) => {
                const py = sGeom.mapY(yv);
                const isAxis = yv === 0;
                return (
                  <g key={`sy-${yv}`}>
                    <line
                      x1={sGeom.dims.padL}
                      y1={py}
                      x2={sGeom.dims.padL + sGeom.plotW}
                      y2={py}
                      stroke={isAxis ? 'var(--ch11-axis)' : 'var(--ch11-grid)'}
                      strokeWidth={isAxis ? '1.3' : '1'}
                    />
                    <text
                      x={sGeom.dims.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={sGeom.dims.tickFs}
                      className="ch11-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(yv)}
                    </text>
                  </g>
                );
              })}

              <g clipPath={`url(#${sClipId})`}>
                {/* 幾何対称のガイド線（一般点では長方形＋対角線） */}
                {symmetryCase === 'general' && (
                  <>
                    {/* 臨界線鏡映（水平） */}
                    <line
                      x1={sGeom.pS.x}
                      y1={sGeom.pS.y}
                      x2={sGeom.pCritMirror.x}
                      y2={sGeom.pCritMirror.y}
                      stroke="var(--ch11-amber)"
                      strokeWidth="1.4"
                      strokeDasharray="3,3"
                    />
                    <line
                      x1={sGeom.pConj.x}
                      y1={sGeom.pConj.y}
                      x2={sGeom.pOneMinusS.x}
                      y2={sGeom.pOneMinusS.y}
                      stroke="var(--ch11-amber)"
                      strokeWidth="1.1"
                      strokeDasharray="3,3"
                      opacity="0.65"
                    />
                    {/* 実軸鏡映（垂直） */}
                    <line
                      x1={sGeom.pS.x}
                      y1={sGeom.pS.y}
                      x2={sGeom.pConj.x}
                      y2={sGeom.pConj.y}
                      stroke="var(--ch11-rose)"
                      strokeWidth="1.4"
                      strokeDasharray="2,3"
                    />
                    <line
                      x1={sGeom.pCritMirror.x}
                      y1={sGeom.pCritMirror.y}
                      x2={sGeom.pOneMinusS.x}
                      y2={sGeom.pOneMinusS.y}
                      stroke="var(--ch11-rose)"
                      strokeWidth="1.1"
                      strokeDasharray="2,3"
                      opacity="0.65"
                    />
                  </>
                )}

                {/* 点対称の結び線 s ↔ 1 - s（中心 1/2 を通る） */}
                {symmetryCase !== 'center' && (
                  <line
                    x1={sGeom.pS.x}
                    y1={sGeom.pS.y}
                    x2={sGeom.pOneMinusS.x}
                    y2={sGeom.pOneMinusS.y}
                    stroke="var(--ch11-secondary)"
                    strokeWidth="1.8"
                    strokeDasharray="5,3"
                  />
                )}

                {/* 中心点 1/2 の十字印 */}
                <line
                  x1={sGeom.pCenter.x - 4.5}
                  y1={sGeom.pCenter.y}
                  x2={sGeom.pCenter.x + 4.5}
                  y2={sGeom.pCenter.y}
                  stroke="var(--ch11-secondary)"
                  strokeWidth="1.6"
                />
                <line
                  x1={sGeom.pCenter.x}
                  y1={sGeom.pCenter.y - 4.5}
                  x2={sGeom.pCenter.x}
                  y2={sGeom.pCenter.y + 4.5}
                  stroke="var(--ch11-secondary)"
                  strokeWidth="1.6"
                />

                {/* 直接式の極が相殺される点 s = 0, 1 の小白丸 */}
                {[0, 1].map((rx) => (
                  <circle
                    key={`rem-${rx}`}
                    cx={sGeom.mapX(rx)}
                    cy={sGeom.mapY(0)}
                    r="3.2"
                    fill="var(--bg-main)"
                    stroke="var(--ch11-muted)"
                    strokeWidth="1.4"
                  />
                ))}

                {/* 4 点マーカー（重なっても識別できるよう外枠・サイズを階層化） */}
                {/* 1 - s̄（臨界線鏡映：四角枠） */}
                <rect
                  x={sGeom.pCritMirror.x - 10}
                  y={sGeom.pCritMirror.y - 10}
                  width="20"
                  height="20"
                  fill="none"
                  stroke="var(--ch11-amber)"
                  strokeWidth="2.0"
                />
                {/* s̄（実軸鏡映：外リング） */}
                <circle
                  cx={sGeom.pConj.x}
                  cy={sGeom.pConj.y}
                  r="8.8"
                  fill="none"
                  stroke="var(--ch11-rose)"
                  strokeWidth="2.1"
                />
                {/* 1 - s（点対称：ひし形） */}
                <rect
                  x={sGeom.pOneMinusS.x - 5.2}
                  y={sGeom.pOneMinusS.y - 5.2}
                  width="10.4"
                  height="10.4"
                  transform={`rotate(45 ${sGeom.pOneMinusS.x.toFixed(2)} ${sGeom.pOneMinusS.y.toFixed(2)})`}
                  fill="var(--ch11-secondary)"
                  stroke="var(--bg-main)"
                  strokeWidth="1.3"
                />
                {/* s（選択点：塗り潰し円） */}
                <circle
                  cx={sGeom.pS.x}
                  cy={sGeom.pS.y}
                  r="4.6"
                  fill="var(--ch11-primary)"
                  stroke="var(--bg-main)"
                  strokeWidth="1.5"
                />
              </g>

              {/* 外枠・軸名 */}
              <rect
                x={sGeom.dims.padL}
                y={sGeom.dims.padT}
                width={sGeom.plotW}
                height={sGeom.plotH}
                fill="none"
                stroke="var(--text-sub)"
                strokeWidth="1.1"
              />
              <text
                x={sGeom.dims.padL + sGeom.plotW * 0.5}
                y={sGeom.dims.H - 5}
                textAnchor="middle"
                fontSize={sGeom.dims.labelFs}
                className="ch11-svg-math"
                fill="var(--text-sub)"
              >
                σ = Re(s)
              </text>
              <text
                x={12}
                y={sGeom.dims.padT + sGeom.plotH * 0.5}
                textAnchor="middle"
                fontSize={sGeom.dims.labelFs}
                className="ch11-svg-math"
                fill="var(--text-sub)"
                transform={`rotate(-90 12 ${sGeom.dims.padT + sGeom.plotH * 0.5})`}
              >
                t = Im(s)
              </text>
            </svg>
          </div>

          <div className="ch11-legend" aria-label="複素 s 平面の凡例">
            <span className="ch11-legend-item">
              <span className="ch11-swatch-dot" style={{ backgroundColor: 'var(--ch11-primary)' }} aria-hidden="true" />
              <span><MathInline tex="s" />（選択点）</span>
            </span>
            <span className="ch11-legend-item">
              <span className="ch11-swatch-diamond" style={{ backgroundColor: 'var(--ch11-secondary)' }} aria-hidden="true" />
              <span><MathInline tex="1 - s" />（中心 <MathInline tex="\frac{1}{2}" /> 点対称）</span>
            </span>
            <span className="ch11-legend-item">
              <span className="ch11-swatch-ring" style={{ color: 'var(--ch11-rose)' }} aria-hidden="true" />
              <span><MathInline tex="\overline{s}" />（実軸鏡映）</span>
            </span>
            <span className="ch11-legend-item">
              <span className="ch11-swatch-square" style={{ color: 'var(--ch11-amber)' }} aria-hidden="true" />
              <span><MathInline tex="1 - \overline{s}" />（臨界線鏡映）</span>
            </span>
            <span className="ch11-legend-item">
              <span className="ch11-swatch-box" style={{ color: 'var(--ch11-primary)', backgroundColor: 'var(--ch11-strip-fill)' }} aria-hidden="true" />
              <span>臨界帯（開帯 <MathInline tex="0 < \sigma < 1" />）</span>
            </span>
          </div>
        </div>

        {/* 右パネル：複素 ξ 値平面 */}
        <div className="ch11-plot-card">
          <div className="ch11-plot-head">
            <span className="ch11-plot-heading">
              複素 <MathInline tex="w = \xi" /> 値平面（両側の独立評価結果）
            </span>
            <span className="ch11-plot-note">自動縮尺・原点を含む</span>
          </div>

          <div ref={wWrapRef} className="ch11-svg-wrap">
            <svg
              className="ch11-svg"
              viewBox={`0 0 ${wGeom.dims.W} ${wGeom.dims.H}`}
              role="img"
              aria-label={`複素 ξ 値平面。独立評価された ξ(s) ≈ ${formatComplexCompact(evalS.xiVal, 4)} と ξ(1 − s) ≈ ${formatComplexCompact(evalPointSym.xiVal, 4)} が同じ位置に重なり、共役点 ξ(s̄) と ξ(1 − s̄) はその複素共役の位置に重なります（像が実数のときは 4 つすべてが実軸上の同じ点に一致します）。`}
            >
              <defs>
                <clipPath id={wClipId}>
                  <rect
                    x={wGeom.dims.padL}
                    y={wGeom.dims.padT}
                    width={wGeom.plotW}
                    height={wGeom.plotH}
                  />
                </clipPath>
              </defs>

              <rect
                x={wGeom.dims.padL}
                y={wGeom.dims.padT}
                width={wGeom.plotW}
                height={wGeom.plotH}
                fill="var(--bg-sub)"
              />

              {/* X 目盛り */}
              {wGeom.xTicks.map((xv) => {
                const px = wGeom.mapX(xv);
                const isAxis = Math.abs(xv) < wGeom.halfSpan * 1e-6;
                return (
                  <g key={`wx-${xv}`}>
                    <line
                      x1={px}
                      y1={wGeom.dims.padT}
                      x2={px}
                      y2={wGeom.dims.padT + wGeom.plotH}
                      stroke={isAxis ? 'var(--ch11-axis)' : 'var(--ch11-grid)'}
                      strokeWidth={isAxis ? '1.25' : '1'}
                    />
                    <text
                      x={px}
                      y={wGeom.dims.padT + wGeom.plotH + 16}
                      textAnchor="middle"
                      fontSize={wGeom.dims.tickFs}
                      className="ch11-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatWTick(xv)}
                    </text>
                  </g>
                );
              })}

              {/* Y 目盛り */}
              {wGeom.yTicks.map((yv) => {
                const py = wGeom.mapY(yv);
                const isAxis = Math.abs(yv) < wGeom.halfSpan * 1e-6;
                return (
                  <g key={`wy-${yv}`}>
                    <line
                      x1={wGeom.dims.padL}
                      y1={py}
                      x2={wGeom.dims.padL + wGeom.plotW}
                      y2={py}
                      stroke={isAxis ? 'var(--ch11-axis)' : 'var(--ch11-grid)'}
                      strokeWidth={isAxis ? '1.25' : '1'}
                    />
                    <text
                      x={wGeom.dims.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={wGeom.dims.tickFs}
                      className="ch11-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatWTick(yv)}
                    </text>
                  </g>
                );
              })}

              <g clipPath={`url(#${wClipId})`}>
                {/* 原点から ξ(s) および ξ(s̄) へのベクトルと共役結び線 */}
                {evalS.xiVal !== null && evalConj.xiVal !== null && (
                  <>
                    <line
                      x1={wGeom.mapX(evalS.xiVal.re)}
                      y1={wGeom.mapY(evalS.xiVal.im)}
                      x2={wGeom.mapX(evalConj.xiVal.re)}
                      y2={wGeom.mapY(evalConj.xiVal.im)}
                      stroke="var(--ch11-rose)"
                      strokeWidth="1.4"
                      strokeDasharray="3,3"
                    />
                    <line
                      x1={wGeom.mapX(0)}
                      y1={wGeom.mapY(0)}
                      x2={wGeom.mapX(evalS.xiVal.re)}
                      y2={wGeom.mapY(evalS.xiVal.im)}
                      stroke="var(--ch11-primary)"
                      strokeWidth="1.8"
                      opacity="0.7"
                    />
                    <line
                      x1={wGeom.mapX(0)}
                      y1={wGeom.mapY(0)}
                      x2={wGeom.mapX(evalConj.xiVal.re)}
                      y2={wGeom.mapY(evalConj.xiVal.im)}
                      stroke="var(--ch11-rose)"
                      strokeWidth="1.5"
                      strokeDasharray="4,3"
                      opacity="0.7"
                    />
                  </>
                )}

                {/* 像マーカー（重なっても見える同心サイズ） */}
                {evalCritMirror.xiVal !== null && (
                  <rect
                    x={wGeom.mapX(evalCritMirror.xiVal.re) - 10.5}
                    y={wGeom.mapY(evalCritMirror.xiVal.im) - 10.5}
                    width="21"
                    height="21"
                    fill="none"
                    stroke="var(--ch11-amber)"
                    strokeWidth="2.0"
                  />
                )}
                {evalPointSym.xiVal !== null && (
                  <rect
                    x={wGeom.mapX(evalPointSym.xiVal.re) - 7.1}
                    y={wGeom.mapY(evalPointSym.xiVal.im) - 7.1}
                    width="14.2"
                    height="14.2"
                    transform={`rotate(45 ${wGeom.mapX(evalPointSym.xiVal.re).toFixed(2)} ${wGeom.mapY(evalPointSym.xiVal.im).toFixed(2)})`}
                    fill="none"
                    stroke="var(--ch11-secondary)"
                    strokeWidth="2.1"
                  />
                )}
                {evalConj.xiVal !== null && (
                  <circle
                    cx={wGeom.mapX(evalConj.xiVal.re)}
                    cy={wGeom.mapY(evalConj.xiVal.im)}
                    r="7.2"
                    fill="none"
                    stroke="var(--ch11-rose)"
                    strokeWidth="2.1"
                  />
                )}
                {evalS.xiVal !== null && (
                  <circle
                    cx={wGeom.mapX(evalS.xiVal.re)}
                    cy={wGeom.mapY(evalS.xiVal.im)}
                    r="4.5"
                    fill="var(--ch11-primary)"
                    stroke="var(--bg-main)"
                    strokeWidth="1.5"
                  />
                )}
              </g>

              {/* 外枠・軸名 */}
              <rect
                x={wGeom.dims.padL}
                y={wGeom.dims.padT}
                width={wGeom.plotW}
                height={wGeom.plotH}
                fill="none"
                stroke="var(--text-sub)"
                strokeWidth="1.1"
              />
              <text
                x={wGeom.dims.padL + wGeom.plotW * 0.5}
                y={wGeom.dims.H - 5}
                textAnchor="middle"
                fontSize={wGeom.dims.labelFs}
                className="ch11-svg-math"
                fill="var(--text-sub)"
              >
                Re(ξ)
              </text>
              <text
                x={12}
                y={wGeom.dims.padT + wGeom.plotH * 0.5}
                textAnchor="middle"
                fontSize={wGeom.dims.labelFs}
                className="ch11-svg-math"
                fill="var(--text-sub)"
                transform={`rotate(-90 12 ${wGeom.dims.padT + wGeom.plotH * 0.5})`}
              >
                Im(ξ)
              </text>
            </svg>
          </div>

          <p className="ch11-mini-hint is-info">
            <MathInline tex="\xi(s)" />（青丸）と独立評価した <MathInline tex="\xi(1 - s)" />（緑ひし形枠）が常に同じ点へ重なり、
            <MathInline tex="\xi(\overline{s})" /> と <MathInline tex="\xi(1 - \overline{s})" />{' '}
            はその複素共役の位置に重なります（<MathInline tex="\xi(s)" /> が実数のときは実軸上で 4 つすべてが同じ 1 点に重なり、非実数のときは実軸の反対側に現れます）。
          </p>

          <div className="ch11-legend" aria-label="値平面の凡例">
            <span className="ch11-legend-item">
              <span className="ch11-swatch-dot" style={{ backgroundColor: 'var(--ch11-primary)' }} aria-hidden="true" />
              <span><MathInline tex="\xi(s)" /></span>
            </span>
            <span className="ch11-legend-item">
              <span className="ch11-swatch-diamond" style={{ backgroundColor: 'var(--ch11-secondary)' }} aria-hidden="true" />
              <span><MathInline tex="\xi(1 - s)" />（一致）</span>
            </span>
            <span className="ch11-legend-item">
              <span className="ch11-swatch-ring" style={{ color: 'var(--ch11-rose)' }} aria-hidden="true" />
              <span><MathInline tex="\xi(\overline{s}) = \overline{\xi(s)}" /></span>
            </span>
            <span className="ch11-legend-item">
              <span className="ch11-swatch-square" style={{ color: 'var(--ch11-amber)' }} aria-hidden="true" />
              <span><MathInline tex="\xi(1 - \overline{s}) = \overline{\xi(s)}" /></span>
            </span>
          </div>
        </div>
      </div>

      {/* 下段 2 カラム：操作 / 数値比較カード */}
      <div className="ch11-bottom-grid">
        {/* 操作カード */}
        <div className="ch11-card">
          <h5 className="ch11-card-title">選択点 <MathInline tex="s = \sigma + it" /> の操作</h5>

          <div className="ch11-control-block">
            <label htmlFor={sigmaSliderId} className="ch11-control-label">
              <span>実部 <MathInline tex="\sigma = \operatorname{Re}(s)" /></span>
              <span className="ch11-mono">{formatRealShort(sigma, 2)}</span>
            </label>
            <input
              id={sigmaSliderId}
              type="range"
              className="ch11-slider"
              min={XI_SIGMA_MIN}
              max={XI_SIGMA_MAX}
              step={XI_SIGMA_STEP}
              value={sigma}
              onChange={(e) => setSigma(Number(e.target.value))}
            />
            <p className="ch11-help-note">
              臨界帯は開帯 <MathInline tex="0 < \sigma < 1" /> です。境界{' '}
              <MathInline tex="\sigma = 0, 1" /> や閉帯の外側 <MathInline tex="[-0.5, 0), (1, 1.5]" /> まで動かして比較できます。
            </p>
          </div>

          <div className="ch11-control-block">
            <label htmlFor={tSliderId} className="ch11-control-label">
              <span>虚部 <MathInline tex="t = \operatorname{Im}(s)" /></span>
              <span className="ch11-mono">{formatRealShort(t, 3)}</span>
            </label>
            <input
              id={tSliderId}
              type="range"
              className="ch11-slider"
              min={XI_T_MIN}
              max={XI_T_MAX}
              step={XI_T_STEP}
              value={t}
              onChange={(e) => setT(Number(e.target.value))}
            />
          </div>

          <div className={`ch11-insight-box${isRemovablePair ? ' is-amber' : ''}`}>
            {isRemovablePair ? (
              <>
                <strong>直接式の極の相殺（<MathInline tex="s = 0, 1" />）：</strong>
                <MathInline tex="\xi(s)" /> 自体は整関数であり極を持ちません。直接の積表示{' '}
                <MathInline tex="\frac{1}{2}s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)" /> では{' '}
                <MathInline tex="s = 1" /> で <MathInline tex="\zeta(s)" /> が、<MathInline tex="s = 0" /> で{' '}
                <MathInline tex="\Gamma(s/2)" /> が 1 位の極を持ちますが、因子 <MathInline tex="s(s-1)" />{' '}
                がそれらを正確に打ち消すため、極限値として{' '}
                <MathInline tex="\xi(0) = \xi(1) = \frac{1}{2}" /> が定まります。
              </>
            ) : symmetryCase === 'center' ? (
              <>
                <strong>中心点 <MathInline tex="s = \frac{1}{2}" />（4 点すべて一致）：</strong>
                <MathInline tex="s = 1 - s = \overline{s} = 1 - \overline{s} = \frac{1}{2}" /> が 1 点に重なり、
                <MathInline tex="\xi(\frac{1}{2}) = \Xi(0) \in \mathbb{R}" /> となります。
              </>
            ) : symmetryCase === 'critical' ? (
              <>
                <strong>臨界線上の実数性：</strong>
                <MathInline tex="\sigma = \frac{1}{2}" /> では点対称 <MathInline tex="1 - s" /> と実軸鏡映{' '}
                <MathInline tex="\overline{s}" /> が一致するため、
                <MathInline tex="\xi(\frac{1}{2}+it) = \xi(\frac{1}{2}-it) = \overline{\xi(\frac{1}{2}+it)}" />{' '}
                より <MathInline tex="\Xi(t) := \xi(\frac{1}{2}+it)" /> は実数値をとります。
              </>
            ) : symmetryCase === 'real' ? (
              <>
                <strong>実軸上の縮退：</strong>
                <MathInline tex="t = 0" /> では <MathInline tex="s = \overline{s}" /> および{' '}
                <MathInline tex="1 - s = 1 - \overline{s}" /> が重なり、実軸上の対称性{' '}
                <MathInline tex="\xi(\sigma) = \xi(1 - \sigma) \in \mathbb{R}" /> が現れます。
              </>
            ) : (
              <>
                <strong>4 点の対称性：</strong>
                <MathInline tex="1 - s" /> は中心 <MathInline tex="\frac{1}{2}" /> に関する<strong>点対称</strong>（値が等しい）、
                <MathInline tex="1 - \overline{s}" /> は臨界線に関する<strong>鏡映</strong>（値が複素共役）です。
                万一臨界線外に零点があれば、この 4 点すべてが同時に零点になります。
              </>
            )}
          </div>
        </div>

        {/* 数値読み取り・比較カード */}
        <div className="ch11-card">
          <h5 className="ch11-card-title">両側独立評価と対称関係の照合</h5>

          <div className="ch11-subhead">
            <span>
              関数等式 <MathInline tex="\xi(s) = \xi(1 - s)" />（点対称）
            </span>
            <span className={`ch11-kind-tag ${isRemovablePair ? 'is-amber' : 'is-approx'}`}>
              {isRemovablePair ? '直接式の極相殺' : '両側独立評価'}
            </span>
          </div>

          <dl className="ch11-readout-list">
            <div className="ch11-readout-row">
              <dt className="ch11-readout-key">
                <MathInline tex={`s = ${formatPointShort(sigma, t).replace(/−/g, '-')}`} /> の{' '}
                <MathInline tex="\xi(s)" />
              </dt>
              <dd className="ch11-readout-val is-primary">
                {evalS.isRemovableZero || evalS.isRemovableOne
                  ? '0.50000（極相殺の極限値 1/2）'
                  : formatComplexCompact(evalS.xiVal, 5)}
              </dd>
              <dd className="ch11-readout-sub">
                {evalS.isRemovableOne
                  ? '直接式の ζ(s) は s = 1 で 1 位の極（(s − 1)ζ(s) → 1 で相殺）'
                  : evalS.isRemovableZero
                    ? '直接式の Γ(s/2) は s = 0 で 1 位の極、ζ(0) = −1/2（sΓ(s/2) → 2 で相殺）'
                    : `直接式の ζ(s) ≈ ${formatComplexCompact(evalS.zetaVal, 4)}`}
              </dd>
            </div>

            <div className="ch11-readout-row">
              <dt className="ch11-readout-key">
                <MathInline tex={`1 - s = ${formatPointShort(1 - sigma, -t).replace(/−/g, '-')}`} /> の{' '}
                <MathInline tex="\xi(1 - s)" />
              </dt>
              <dd className="ch11-readout-val is-secondary">
                {evalPointSym.isRemovableZero || evalPointSym.isRemovableOne
                  ? '0.50000（極相殺の極限値 1/2）'
                  : formatComplexCompact(evalPointSym.xiVal, 5)}
              </dd>
              <dd className="ch11-readout-sub">
                {evalPointSym.isRemovableOne
                  ? '直接式の ζ(1 − s) は 1 − s = 1 で 1 位の極（因子で相殺）'
                  : evalPointSym.isRemovableZero
                    ? '直接式の Γ((1 − s)/2) は 1 − s = 0 で 1 位の極、ζ(0) = −1/2（因子で相殺）'
                    : `直接式の ζ(1 − s) ≈ ${formatComplexCompact(evalPointSym.zetaVal, 4)}`}
              </dd>
            </div>

            <div className="ch11-readout-row is-highlight">
              <dt className="ch11-readout-key">
                独立評価の差 <MathInline tex="\lvert \xi(s) - \xi(1 - s)\rvert" />
              </dt>
              <dd className="ch11-readout-val">
                {funcEqDiff !== null ? formatSmallError(funcEqDiff) : '—'}
              </dd>
            </div>
          </dl>

          <div className="ch11-subhead">
            <span>共役対称・臨界線鏡映・実数性</span>
            <span className="ch11-kind-tag is-approx">数値照合</span>
          </div>

          <dl className="ch11-readout-list">
            <div className="ch11-readout-row">
              <dt className="ch11-readout-key">
                実軸鏡映 <MathInline tex="\xi(\overline{s})" />
              </dt>
              <dd className="ch11-readout-val is-rose">
                {evalConj.isRemovableZero || evalConj.isRemovableOne
                  ? '0.50000（極相殺の極限値 1/2）'
                  : formatComplexCompact(evalConj.xiVal, 5)}
              </dd>
              {conjDiff !== null && (
                <dd className="ch11-readout-sub">
                  <MathInline tex="\lvert \xi(\overline{s}) - \overline{\xi(s)}\rvert" />：{formatSmallError(conjDiff)}
                </dd>
              )}
            </div>

            <div className="ch11-readout-row">
              <dt className="ch11-readout-key">
                臨界線鏡映 <MathInline tex="\xi(1 - \overline{s})" />
              </dt>
              <dd className="ch11-readout-val is-amber">
                {evalCritMirror.isRemovableZero || evalCritMirror.isRemovableOne
                  ? '0.50000（極相殺の極限値 1/2）'
                  : formatComplexCompact(evalCritMirror.xiVal, 5)}
              </dd>
              {critMirrorDiff !== null && (
                <dd className="ch11-readout-sub">
                  <MathInline tex="\lvert \xi(1 - \overline{s}) - \overline{\xi(s)}\rvert" />：{formatSmallError(critMirrorDiff)}
                </dd>
              )}
            </div>

            {onCritical && evalS.xiVal !== null && (
              <div className="ch11-readout-row is-highlight">
                <dt className="ch11-readout-key">
                  臨界線上の実数性 <MathInline tex="\lvert \operatorname{Im}\Xi(t)\rvert" />
                </dt>
                <dd className="ch11-readout-val is-secondary">
                  {formatSmallError(Math.abs(evalS.xiVal.im))}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {/* 観察の問い */}
      <div className="ch11-questions-box">
        <p className="ch11-questions-title">数式と照らし合わせて観察してみよう</p>
        <ol className="ch11-questions-list">
          <li>
            一般点 <MathInline tex="s = 0.25 + 1.80i" /> で、
            <MathInline tex="1 - s = 0.75 - 1.80i" />（中心 <MathInline tex="\frac{1}{2}" /> での点対称）では値が一致し、
            <MathInline tex="1 - \overline{s} = 0.75 + 1.80i" />（臨界線での鏡映）では虚部の符号が反転する（複素共役になる）ことを確かめてみよう。
          </li>
          <li>
            <MathInline tex="\sigma = 0.50" /> に合わせて臨界線上を上下に動かし、
            <MathInline tex="1 - s" /> と <MathInline tex="\overline{s}" /> が重なる結果として{' '}
            <MathInline tex="\Xi(t) = \xi(\frac{1}{2} + it)" /> の虚部が数値誤差の範囲で <MathInline tex="0" />{' '}
            になることを観察しよう。
          </li>
          <li>
            <MathInline tex="s = 1" /> と <MathInline tex="1 - s = 0" /> では、直接式に現れる{' '}
            <MathInline tex="\zeta(s)" /> と <MathInline tex="\Gamma(s/2)" /> がそれぞれ極を持つにもかかわらず、
            <MathInline tex="\frac{1}{2}s(s - 1)" /> によって極が相殺されるため <MathInline tex="\xi(s)" /> 自体は極を持たず、両側とも極限値 <MathInline tex="1/2" />{' '}
            へ滑らかに繋がることを観察しよう。
          </li>
        </ol>
      </div>

      <p className="ch11-disclaimer">
        ※ <MathInline tex="\xi(s)" /> と <MathInline tex="\xi(1 - s)" /> は関数等式を用いず、
        Euler–Maclaurin 和公式による <MathInline tex="g(w) = \zeta(w) - \frac{1}{w-1}" /> の近似と複素 Lanczos 近似による{' '}
        <MathInline tex="\Gamma(\frac{w}{2}+1)" /> を両側で独立に計算した数値実験です（<MathInline tex="\lvert t\rvert" />{' '}
        が大きくなると <MathInline tex="\Gamma" /> 因子の指数減衰により絶対値が急速に小さくなります）。関数等式そのものの証明は本編の定理によります。
      </p>
    </section>
  );
}
