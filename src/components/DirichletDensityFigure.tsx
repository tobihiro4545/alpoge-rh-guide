import { useId, useMemo, useState } from 'react';
import { MathInline } from './Math';
import {
  CartesianPlot, PartThreeColumns, PartThreeFigure, PartThreePlotCard,
  clamp, formatAxisTick, formatScientific,
  type LegendItem, type PlotGuideLine, type PlotMarker, type PlotSeries
} from './PartThreePlot';
import './DirichletDensityFigure.css';

/* ============================================================================
 * 定数・型定義
 * ============================================================================ */

export const DIRICHLET_MODULI = [4, 3] as const;
export const DIRICHLET_N_OPTIONS = [100, 1_000, 10_000, 100_000] as const;
export const DIRICHLET_T_MIN = 0;
export const DIRICHLET_T_MAX = 4;
export const DIRICHLET_T_STEP = 0.05;
export const DIRICHLET_DEFAULT_Q = 4 as const;
export const DIRICHLET_DEFAULT_T = 1;
export const DIRICHLET_DEFAULT_N = 1_000 as const;
export const DIRICHLET_CHI_PERIODS_K = 1_000;
export const DIRICHLET_ZETA_TERMS_M = 1_000;
export const DIRICHLET_PRIME_MAX_N = 100_000;

export type DirichletModulus = (typeof DIRICHLET_MODULI)[number];
export type PrimeCutoffN = (typeof DIRICHLET_N_OPTIONS)[number];

export interface ModulusTheory {
  readonly q: DirichletModulus;
  readonly excludedPrime: 2 | 3;
  readonly negResidue: 3 | 2;
  readonly phiOverQ: number;
  readonly phiOverQTex: string;
  readonly l1ChiLimit: number;
  readonly l1ChiLimitTex: string;
}

export interface NonPrincipalLEval {
  readonly partialSum: number;
  readonly errorBound: number;
  readonly termUpperN: number;
  readonly nextNonzeroN: number;
}

export interface PrincipalLEval {
  readonly zetaApprox: number;
  readonly zetaErrorBound: number;
  readonly eulerFactor: number;
  readonly lChi0Approx: number;
  readonly lChi0ErrorBound: number;
  readonly scaledLChi0Approx: number;
  readonly scaledLChi0ErrorBound: number;
}

export interface LSeriesPoint extends NonPrincipalLEval, PrincipalLEval {
  readonly t: number;
  readonly delta: number;
  readonly s: number;
}

export interface PrimeWeightPoint {
  readonly t: number;
  readonly delta: number;
  readonly s: number;
  readonly cutoffN: PrimeCutoffN;
  readonly weightMinus: number;
  readonly weightPlus: number;
  readonly weightTotal: number;
  readonly ratioMinus: number;
  readonly ratioPlus: number;
  readonly countMinus: number;
  readonly countPlus: number;
  readonly excludedPrimeCount: number;
}

/* ============================================================================
 * 数値計算の純関数（検証・単体利用向けに分離）
 * ============================================================================ */

export function clampT(tInput: number, fallback = DIRICHLET_DEFAULT_T): number {
  return clamp(Number.isFinite(tInput) ? tInput : fallback, DIRICHLET_T_MIN, DIRICHLET_T_MAX);
}

export function snapT(tInput: number, fallback = DIRICHLET_DEFAULT_T): number {
  const clamped = clampT(tInput, fallback);
  return Math.round(clamped * 20) / 20;
}

export function sanitizeCutoffN(nInput: number): PrimeCutoffN {
  for (const opt of DIRICHLET_N_OPTIONS) if (nInput === opt) return opt;
  return DIRICHLET_DEFAULT_N;
}

/** 法 q ∈ {4, 3} の非主実指標 χ（χ(1)=1, χ(q−1)=−1, p₀|n で 0） */
export function nonPrincipalRealChi(n: number, q: DirichletModulus): -1 | 0 | 1 {
  const r = ((n % q) + q) % q;
  return r === 1 ? 1 : r === q - 1 ? -1 : 0;
}

/** 法 q ∈ {4, 3} の主指標 χ₀（gcd(n,q)=1 で 1, それ以外で 0） */
export function principalChi0(n: number, q: DirichletModulus): 0 | 1 {
  const p0 = q === 4 ? 2 : 3;
  return n % p0 === 0 ? 0 : 1;
}

/** 法 q ∈ {4, 3} に対する s → 1⁺ の理論極限と除外素数 p₀ */
export function getModulusTheory(q: DirichletModulus): ModulusTheory {
  if (q === 4) {
    return {
      q: 4, excludedPrime: 2, negResidue: 3,
      phiOverQ: 0.5, phiOverQTex: '\\frac{1}{2}',
      l1ChiLimit: Math.PI / 4, l1ChiLimitTex: '\\frac{\\pi}{4}'
    };
  }
  return {
    q: 3, excludedPrime: 3, negResidue: 2,
    phiOverQ: 2 / 3, phiOverQTex: '\\frac{2}{3}',
    l1ChiLimit: Math.PI / (3 * Math.sqrt(3)), l1ChiLimitTex: '\\frac{\\pi}{3\\sqrt{3}}'
  };
}

/** エラトステネスの篩で 2 ≤ p ≤ limit の全素数を算出 */
export function sievePrimesUpTo(limitInput: number): readonly number[] {
  const limit = Math.max(2, Math.trunc(Number.isFinite(limitInput) ? limitInput : DIRICHLET_PRIME_MAX_N));
  const isPrime = new Uint8Array(limit + 1);
  isPrime.fill(1, 2);
  for (let i = 2; i * i <= limit; i += 1) {
    if (isPrime[i] === 1) for (let j = i * i; j <= limit; j += i) isPrime[j] = 0;
  }
  const primes: number[] = [];
  for (let n = 2; n <= limit; n += 1) if (isPrime[n] === 1) primes.push(n);
  return primes;
}

let cachedIntLogs: Float64Array | null = null;
const INT_LOG_CACHE_MAX = DIRICHLET_CHI_PERIODS_K * 4 + 2;

function getLnInt(n: number): number {
  if (n <= INT_LOG_CACHE_MAX) {
    if (!cachedIntLogs) {
      cachedIntLogs = new Float64Array(INT_LOG_CACHE_MAX + 1);
      for (let i = 1; i <= INT_LOG_CACHE_MAX; i += 1) cachedIntLogs[i] = Math.log(i);
    }
    return cachedIntLogs[n];
  }
  return Math.log(n);
}

/**
 * 非主指標 L(s, χ) の n=1..qK 部分和と交代級数誤差上界 (qK+1)^{-s}。
 * 法 3, 4 の非零項は厳密に減少する交代級数を成すため、各周期の正負 2 項をつなげて評価する。
 */
export function evaluateNonPrincipalL(
  q: DirichletModulus,
  tInput: number,
  periodsK = DIRICHLET_CHI_PERIODS_K
): NonPrincipalLEval {
  const t = clampT(tInput);
  const delta = Math.pow(10, -t);
  const K = Math.max(1, Math.trunc(Number.isFinite(periodsK) ? periodsK : DIRICHLET_CHI_PERIODS_K));

  let partialSum = 0;
  for (let k = K - 1; k >= 0; k -= 1) {
    const nPos = q * k + 1;
    const nNeg = q * (k + 1) - 1;
    partialSum += Math.exp(-delta * getLnInt(nPos)) / nPos - Math.exp(-delta * getLnInt(nNeg)) / nNeg;
  }
  const termUpperN = q * K;
  const nextNonzeroN = termUpperN + 1;
  const errorBound = Math.exp(-delta * getLnInt(nextNonzeroN)) / nextNonzeroN;
  return { partialSum, errorBound, termUpperN, nextNonzeroN };
}

/**
 * 主指標 L(s, χ₀) = ζ(s)(1 − p₀^{-s}) の積分尾部近似と誤差上界。
 * ζ(s) ≈ Σ_{n=1}^{M} n^{-s} + M^{1−s}/(s−1) は単調減少性より誤差 ≤ M^{-s} を満たす。
 */
export function evaluatePrincipalL(
  q: DirichletModulus,
  tInput: number,
  termsM = DIRICHLET_ZETA_TERMS_M
): PrincipalLEval {
  const t = clampT(tInput);
  const delta = Math.pow(10, -t);
  const M = Math.max(1, Math.trunc(Number.isFinite(termsM) ? termsM : DIRICHLET_ZETA_TERMS_M));
  const p0 = q === 4 ? 2 : 3;

  let partialZeta = 0;
  for (let n = M; n >= 1; n -= 1) partialZeta += Math.exp(-delta * getLnInt(n)) / n;
  const lnM = getLnInt(M);
  const zetaApprox = partialZeta + Math.exp(-delta * lnM) / delta;
  const zetaErrorBound = Math.exp(-delta * lnM) / M;

  const eulerFactor = 1 - Math.exp(-delta * Math.log(p0)) / p0;
  const lChi0Approx = zetaApprox * eulerFactor;
  const lChi0ErrorBound = zetaErrorBound * eulerFactor;
  return {
    zetaApprox, zetaErrorBound, eulerFactor,
    lChi0Approx, lChi0ErrorBound,
    scaledLChi0Approx: delta * lChi0Approx,
    scaledLChi0ErrorBound: delta * lChi0ErrorBound
  };
}

export function evaluateLSeriesPoint(
  q: DirichletModulus,
  tInput: number,
  periodsK = DIRICHLET_CHI_PERIODS_K,
  termsM = DIRICHLET_ZETA_TERMS_M
): LSeriesPoint {
  const t = clampT(tInput);
  const delta = Math.pow(10, -t);
  return { t, delta, s: 1 + delta, ...evaluateNonPrincipalL(q, t, periodsK), ...evaluatePrincipalL(q, t, termsM) };
}

interface PrimeCacheData {
  readonly primes: readonly number[];
  readonly lnPrimes: Float64Array;
}

let cachedPrimeData: PrimeCacheData | null = null;

function getCachedPrimeData(): PrimeCacheData {
  if (!cachedPrimeData) {
    const primes = sievePrimesUpTo(DIRICHLET_PRIME_MAX_N);
    const lnPrimes = new Float64Array(primes.length);
    for (let i = 0; i < primes.length; i += 1) lnPrimes[i] = Math.log(primes[i]);
    cachedPrimeData = { primes, lnPrimes };
  }
  return cachedPrimeData;
}

function upperBoundIndex(sorted: readonly number[], limit: number): number {
  let lo = 0;
  let hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (sorted[mid] <= limit) lo = mid + 1;
    else hi = mid;
  }
  return lo - 1;
}

/**
 * 有限範囲 p ≤ N, p ∤ q に限定した 2 組（p ≡ q−1, p ≡ 1 mod q）の Σ p^{-s} と比率。
 * 分母は 2 組の和 W_− + W_+（p | q の素数は両組・分母から除外）。
 */
export function evaluatePrimeWeights(
  q: DirichletModulus,
  tInput: number,
  cutoffNInput: PrimeCutoffN,
  primesInput?: readonly number[]
): PrimeWeightPoint {
  const t = clampT(tInput);
  const delta = Math.pow(10, -t);
  const cutoffN = sanitizeCutoffN(cutoffNInput);
  const cache = primesInput === undefined ? getCachedPrimeData() : null;
  const primes = cache ? cache.primes : (primesInput ?? []);
  const lnPrimes = cache ? cache.lnPrimes : null;

  const endIdx = upperBoundIndex(primes, cutoffN);
  let weightMinus = 0;
  let weightPlus = 0;
  let countMinus = 0;
  let countPlus = 0;
  let excludedPrimeCount = 0;

  for (let i = endIdx; i >= 0; i -= 1) {
    const p = primes[i];
    if (p > cutoffN) continue;
    const chi = nonPrincipalRealChi(p, q);
    if (chi === 0) { excludedPrimeCount += 1; continue; }
    const w = Math.exp(-delta * (lnPrimes ? lnPrimes[i] : Math.log(p))) / p;
    if (chi === -1) { weightMinus += w; countMinus += 1; }
    else { weightPlus += w; countPlus += 1; }
  }

  const weightTotal = weightMinus + weightPlus;
  return {
    t, delta, s: 1 + delta, cutoffN,
    weightMinus, weightPlus, weightTotal,
    ratioMinus: weightTotal > 0 ? weightMinus / weightTotal : 0,
    ratioPlus: weightTotal > 0 ? weightPlus / weightTotal : 0,
    countMinus, countPlus, excludedPrimeCount
  };
}

export function buildTGrid(step = DIRICHLET_T_STEP): readonly number[] {
  const safeStep = Number.isFinite(step) && step > 0 ? step : DIRICHLET_T_STEP;
  const count = Math.round((DIRICHLET_T_MAX - DIRICHLET_T_MIN) / safeStep);
  const grid: number[] = [];
  for (let i = 0; i <= count; i += 1) {
    grid.push(Math.round((DIRICHLET_T_MIN + i * safeStep) * 1e6) / 1e6);
  }
  return grid;
}

export function buildLSeriesCurve(q: DirichletModulus, tGrid: readonly number[] = buildTGrid()): readonly LSeriesPoint[] {
  return tGrid.map((t) => evaluateLSeriesPoint(q, t));
}

export function buildPrimeWeightCurve(
  q: DirichletModulus,
  cutoffN: PrimeCutoffN,
  tGrid: readonly number[] = buildTGrid(),
  primesInput?: readonly number[]
): readonly PrimeWeightPoint[] {
  return tGrid.map((t) => evaluatePrimeWeights(q, t, cutoffN, primesInput));
}

/* ============================================================================
 * 曲線キャッシュ・整形ユーティリティ
 * ============================================================================ */

const DEFAULT_T_GRID = buildTGrid();
const L_CURVE_CACHE = new Map<DirichletModulus, readonly LSeriesPoint[]>();
const WEIGHT_CURVE_CACHE = new Map<string, readonly PrimeWeightPoint[]>();

function getCachedLCurve(q: DirichletModulus): readonly LSeriesPoint[] {
  let curve = L_CURVE_CACHE.get(q);
  if (!curve) { curve = buildLSeriesCurve(q, DEFAULT_T_GRID); L_CURVE_CACHE.set(q, curve); }
  return curve;
}

function getCachedWeightCurve(q: DirichletModulus, cutoffN: PrimeCutoffN): readonly PrimeWeightPoint[] {
  const key = `${q}:${cutoffN}`;
  let curve = WEIGHT_CURVE_CACHE.get(key);
  if (!curve) { curve = buildPrimeWeightCurve(q, cutoffN, DEFAULT_T_GRID); WEIGHT_CURVE_CACHE.set(key, curve); }
  return curve;
}

const formatInt = (val: number) =>
  Number.isFinite(val) ? Math.trunc(val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') : '—';
const formatIntTex = (val: number) =>
  Number.isFinite(val) ? Math.trunc(val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '{,}') : '\\text{—}';
const formatFixed = (val: number, digits = 6) =>
  Number.isFinite(val) ? `${val < 0 ? '−' : ''}${Math.abs(val).toFixed(digits)}` : '—';
const formatFixedTex = (val: number, digits = 6) =>
  Number.isFinite(val) ? `${val < 0 ? '-' : ''}${Math.abs(val).toFixed(digits)}` : '\\text{—}';
const formatSignedDiff = (val: number, digits = 6) =>
  Number.isFinite(val) ? `${val > 0 ? '+' : val < 0 ? '−' : ''}${Math.abs(val).toFixed(digits)}` : '—';
const formatSignedDiffTex = (val: number, digits = 6) =>
  Number.isFinite(val) ? `${val > 0 ? '+' : val < 0 ? '-' : ''}${Math.abs(val).toFixed(digits)}` : '\\text{—}';

function formatSciTex(val: number, digits = 2): string {
  if (!Number.isFinite(val)) return '\\text{—}';
  if (val === 0) return '0';
  const sign = val < 0 ? '-' : '';
  const av = Math.abs(val);
  let exp = Math.floor(Math.log10(av));
  let mant = av / Math.pow(10, exp);
  if (Number(mant.toFixed(digits)) >= 10) { mant /= 10; exp += 1; }
  return `${sign}${mant.toFixed(digits)}\\times 10^{${exp}}`;
}

function formatSDisplay(t: number, delta: number): { readonly exact: boolean; readonly text: string } {
  if (Math.abs(t - Math.round(t)) < 1e-9) {
    const k = Math.round(t);
    return { exact: true, text: k === 0 ? '2' : `1.${'0'.repeat(k - 1)}1` };
  }
  return { exact: false, text: (1 + delta).toFixed(6) };
}

/* ============================================================================
 * メイン図解コンポーネント：fig-33-01（s→1⁺ の指標と素数の重み）
 * ============================================================================ */

export function DirichletDensityFigure() {
  const sliderTId = useId();
  const [q, setQ] = useState<DirichletModulus>(DIRICHLET_DEFAULT_Q);
  const [t, setT] = useState<number>(DIRICHLET_DEFAULT_T);
  const [cutoffN, setCutoffN] = useState<PrimeCutoffN>(DIRICHLET_DEFAULT_N);

  const safeT = snapT(t);
  const safeN = sanitizeCutoffN(cutoffN);
  const theory = useMemo(() => getModulusTheory(q), [q]);
  const lCurve = useMemo(() => getCachedLCurve(q), [q]);
  const weightCurve = useMemo(() => getCachedWeightCurve(q, safeN), [q, safeN]);
  const currentL = useMemo(() => evaluateLSeriesPoint(q, safeT), [q, safeT]);
  const currentW = useMemo(() => evaluatePrimeWeights(q, safeT, safeN), [q, safeT, safeN]);
  const comparisonRows = useMemo(() => DIRICHLET_N_OPTIONS.map((opt) => evaluatePrimeWeights(q, safeT, opt)), [q, safeT]);

  const stepT = (dt: number) => setT((prev) => snapT(prev + dt, safeT));
  const handleReset = () => { setQ(DIRICHLET_DEFAULT_Q); setT(DIRICHLET_DEFAULT_T); setCutoffN(DIRICHLET_DEFAULT_N); };

  const sInfo = formatSDisplay(safeT, currentL.delta);
  const tFixed = safeT.toFixed(2);
  const lnInvDelta = safeT * Math.LN10;
  const lChiDiff = currentL.partialSum - theory.l1ChiLimit;
  const scaledChi0Diff = currentL.scaledLChi0Approx - theory.phiOverQ;
  const ratioMinusDiff = currentW.ratioMinus - 0.5;

  const leftYDomain: readonly [number, number] = q === 4 ? [0.35, 1.45] : [0.4, 1.7];
  const leftYTicks: readonly number[] = q === 4 ? [0.4, 0.6, 0.8, 1.0, 1.2, 1.4] : [0.4, 0.6, 0.8, 1.0, 1.2, 1.4, 1.6];

  const leftSeries: readonly PlotSeries[] = useMemo(() => [
    { id: 'l-chi', points: lCurve.map((pt) => [pt.t, pt.partialSum] as const), color: 'primary', strokeWidth: 2.2 },
    { id: 'scaled-l-chi0', points: lCurve.map((pt) => [pt.t, pt.scaledLChi0Approx] as const), color: 'secondary', strokeWidth: 2.2 }
  ], [lCurve]);

  const rightSeries: readonly PlotSeries[] = useMemo(() => [
    { id: 'ratio-minus', points: weightCurve.map((pt) => [pt.t, pt.ratioMinus] as const), color: 'primary', strokeWidth: 2.2 },
    { id: 'ratio-plus', points: weightCurve.map((pt) => [pt.t, pt.ratioPlus] as const), color: 'rose', strokeWidth: 2.0, dash: '6 3' }
  ], [weightCurve]);

  const leftHLines: readonly PlotGuideLine[] = [
    { id: 'lim-chi', value: theory.l1ChiLimit, color: 'primary', dash: '5 3', strokeWidth: 1.3, opacity: 0.86 },
    { id: 'lim-chi0', value: theory.phiOverQ, color: 'secondary', dash: '5 3', strokeWidth: 1.3, opacity: 0.86 }
  ];
  const rightHLines: readonly PlotGuideLine[] = [
    { id: 'density-half', value: 0.5, color: 'muted', dash: '4 3', strokeWidth: 1.35, opacity: 0.92, label: '理論極限 1/2' }
  ];
  const sharedVLines: readonly PlotGuideLine[] = [
    { id: 'cur-t', value: safeT, color: 'amber', dash: '4 3', strokeWidth: 1.45, label: `t=${tFixed}` }
  ];
  const leftMarkers: readonly PlotMarker[] = [
    { id: 'pt-chi', x: safeT, y: currentL.partialSum, color: 'primary', kind: 'dot', radius: 4.3 },
    { id: 'pt-chi0', x: safeT, y: currentL.scaledLChi0Approx, color: 'secondary', kind: 'ring', radius: 4.3 }
  ];
  const rightMarkers: readonly PlotMarker[] = [
    { id: 'pt-rminus', x: safeT, y: currentW.ratioMinus, color: 'primary', kind: 'dot', radius: 4.3 },
    { id: 'pt-rplus', x: safeT, y: currentW.ratioPlus, color: 'rose', kind: 'ring', radius: 4.3 }
  ];

  const leftLegend: readonly LegendItem[] = [
    { id: 'lchi', kind: 'line', color: 'primary', label: <><MathInline tex={`S_{${formatIntTex(currentL.termUpperN)}}(s,\\chi)`} />（部分和）</> },
    { id: 'limchi', kind: 'dashed', color: 'primary', label: <>極限 <MathInline tex={`L(1,\\chi)=${theory.l1ChiLimitTex}`} /></> },
    { id: 'lchi0', kind: 'line', color: 'secondary', label: <MathInline tex="(s-1)\tilde{L}_M(s,\chi_0)" /> },
    { id: 'limchi0', kind: 'dashed', color: 'secondary', label: <>極限 <MathInline tex={`\\varphi(${q})/${q}=${theory.phiOverQTex}`} /></> },
    { id: 'tcur', kind: 'dashed', color: 'amber', label: <>現在 <MathInline tex={`t=${tFixed}`} /></> }
  ];
  const rightLegend: readonly LegendItem[] = [
    { id: 'rmin', kind: 'line', color: 'primary', label: <><MathInline tex="R_-(s;N)" />（<MathInline tex={`p\\equiv ${theory.negResidue}`} />）</> },
    { id: 'rpls', kind: 'dashed', color: 'rose', label: <><MathInline tex="R_+(s;N)" />（<MathInline tex="p\equiv 1" />）</> },
    { id: 'half', kind: 'dashed', color: 'muted', label: <>理論極限 <MathInline tex="1/2" />（<MathInline tex="N\to\infty" /> 先、<MathInline tex="s\to 1^+" /> 後）</> },
    { id: 'tcur-r', kind: 'dashed', color: 'amber', label: <>現在 <MathInline tex={`t=${tFixed}`} /></> }
  ];

  return (
    <PartThreeFigure
      ariaLabel="図33.1 s が 1 に近づくときの指標と素数の重み"
      title={<>図 33.1　<MathInline tex="s" /> が <MathInline tex="1" /> に近づくときの指標と素数の重み（<MathInline tex={`q=${q}`} />）</>}
      subtitle={
        <>
          <MathInline tex="s=1+10^{-t}" />（横軸は常用対数 <MathInline tex="t=\log_{10}\!\bigl(\frac{1}{s-1}\bigr)" />）に沿い、非主{' '}
          <MathInline tex="L(s,\chi)" /> の有限和と極を打ち消した <MathInline tex="(s-1)L(s,\chi_0)" />、および{' '}
          <MathInline tex={`p\\le N,\\; p\\nmid ${q}`} />（<MathInline tex={`p=${theory.excludedPrime}`} /> 除外）の素数重み比率を連動表示します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">
              現在：<MathInline tex={`q=${q}`} />（除外 <MathInline tex={`p_0=${theory.excludedPrime}`} />）・
              <MathInline tex={`t=${tFixed}`} />（<MathInline tex={sInfo.exact ? `s=${sInfo.text}` : `s\\approx ${sInfo.text}`} />）・
              <MathInline tex={`N=${formatIntTex(safeN)}`} />
            </span>
            <div className="p3-toolbar-actions">
              <span className="p3-status-pill is-info">(s−1) を掛ける前の L̃(s,χ₀) ≈ {formatFixed(currentL.lChi0Approx, 4)}</span>
              <span className="p3-status-pill is-amber">R₋ ≈ {formatFixed(currentW.ratioMinus, 4)} / R₊ ≈ {formatFixed(currentW.ratioPlus, 4)}</span>
            </div>
          </div>
        </div>
      }
      disclaimer={
        <>
          注意：本図は <MathInline tex="q\in\{4,3\}" />、<MathInline tex="0\le t\le 4" />、有限の打切り（
          <MathInline tex="K=1{,}000" /> 周期・<MathInline tex="M=1{,}000" />・<MathInline tex="N\le 100{,}000" />
          ）における数値近似の観察であり、<MathInline tex="L(1,\chi)\neq 0" /> やディリクレ密度 <MathInline tex="1/2" /> の証明の代わりにはなりません。主張の証明は本文の定理 33.2 を参照してください。
        </>
      }
    >
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={<>非主 <MathInline tex="L(s,\chi)" /> と <MathInline tex="(s-1)L(s,\chi_0)" /></>}
          note={`K=${formatInt(DIRICHLET_CHI_PERIODS_K)} 周期・M=${formatInt(DIRICHLET_ZETA_TERMS_M)}`}
          legend={leftLegend}
        >
          <CartesianPlot
            ariaLabel={`法 ${q} における t = log10(1/(s-1)) に対する非主 L(s, χ) 部分和と (s-1)L(s, χ0) 近似および理論極限のグラフ`}
            xDomain={[DIRICHLET_T_MIN, DIRICHLET_T_MAX]} yDomain={leftYDomain}
            xTicks={[0, 1, 2, 3, 4]} yTicks={leftYTicks}
            formatXTick={formatAxisTick} formatYTick={formatAxisTick}
            xLabel="t = log₁₀(1/(s−1))" yLabel="値"
            hLines={leftHLines} vLines={sharedVLines} series={leftSeries} markers={leftMarkers}
          />
          <div className="dd-inspect-bar" aria-live="polite">
            <span className="p3-mono">部分和 S(s,χ) ≈ {formatFixed(currentL.partialSum, 6)}</span>
            <span className="dd-inspect-detail is-secondary">(s−1)L̃(s,χ₀) ≈ {formatFixed(currentL.scaledLChi0Approx, 6)}</span>
          </div>
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={<>有限 <MathInline tex="N" /> の素数重み比率（<MathInline tex={`p\\le N,\\; p\\nmid ${q}`} />）</>}
          note={`N=${formatInt(safeN)}・p=${theory.excludedPrime} は除外`}
          legend={rightLegend}
        >
          <CartesianPlot
            ariaLabel={`法 ${q}、素数上限 N=${safeN} における t = log10(1/(s-1)) に対する p≡${theory.negResidue} と p≡1 の Σ p^(-s) 比率と理論極限 1/2 のグラフ`}
            xDomain={[DIRICHLET_T_MIN, DIRICHLET_T_MAX]} yDomain={[0, 1.08]}
            xTicks={[0, 1, 2, 3, 4]} yTicks={[0, 0.25, 0.5, 0.75, 1]}
            formatXTick={formatAxisTick} formatYTick={formatAxisTick}
            xLabel="t = log₁₀(1/(s−1))" yLabel="比率"
            hLines={rightHLines} vLines={sharedVLines} series={rightSeries} markers={rightMarkers}
          />
          <div className="dd-inspect-bar" aria-live="polite">
            <span className="p3-mono">R₋ ≈ {formatFixed(currentW.ratioMinus, 6)} / R₊ ≈ {formatFixed(currentW.ratioPlus, 6)}</span>
            <span className="dd-inspect-detail is-amber">有限 N 固定の s↓1 は 1/2 を保証しない</span>
          </div>
        </PartThreePlotCard>
      </PartThreeColumns>

      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作：法 <MathInline tex="q" />・接近度 <MathInline tex="t" />・上限 <MathInline tex="N" /></h5>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>法 <MathInline tex="q" /> の選択</span>
              <span className="p3-mono">χ(1)=+1, χ({theory.negResidue})=−1, χ({theory.excludedPrime})=0</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="法 q の選択">
              <button type="button" className={`p3-chip-btn is-sm${q === 4 ? ' is-active' : ''}`} aria-pressed={q === 4} onClick={() => setQ(4)}>q = 4（p=2 除外）</button>
              <button type="button" className={`p3-chip-btn is-sm${q === 3 ? ' is-active' : ''}`} aria-pressed={q === 3} onClick={() => setQ(3)}>q = 3（p=3 除外）</button>
            </div>
          </div>

          <div className="p3-control-block">
            <label htmlFor={sliderTId} className="p3-control-label">
              <span>常用対数 <MathInline tex="t=\log_{10}\!\bigl(\frac{1}{s-1}\bigr)" /></span>
              <span className="p3-mono">t = {tFixed}（s {sInfo.exact ? '=' : '≈'} {sInfo.text}）</span>
            </label>
            <input
              id={sliderTId} type="range" className="p3-slider"
              min={DIRICHLET_T_MIN} max={DIRICHLET_T_MAX} step={DIRICHLET_T_STEP} value={safeT}
              onChange={(e) => setT(snapT(Number.parseFloat(e.target.value), safeT))}
            />
            <div className="p3-slider-scale">
              <span>0 (s=2)</span><span>1 (s=1.1)</span><span>2</span><span>4 (s=1+10⁻⁴)</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="t の微調整と代表点">
              <button type="button" className="p3-chip-btn is-sm dd-action-btn" disabled={safeT <= DIRICHLET_T_MIN} aria-label="t を 0.05 減らす" onClick={() => stepT(-DIRICHLET_T_STEP)}>−0.05</button>
              <button type="button" className="p3-chip-btn is-sm dd-action-btn" disabled={safeT >= DIRICHLET_T_MAX} aria-label="t を 0.05 増やす" onClick={() => stepT(DIRICHLET_T_STEP)}>+0.05</button>
              {([0, 1, 2, 4] as const).map((preset) => (
                <button key={preset} type="button" className={`p3-chip-btn is-sm${Math.abs(safeT - preset) < 1e-9 ? ' is-active' : ''}`} onClick={() => setT(preset)}>t = {preset}</button>
              ))}
              <button type="button" className="p3-chip-btn is-sm is-reset" onClick={handleReset}>既定</button>
            </div>
          </div>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>素数上限 <MathInline tex="N" />（右図の打切り）</span>
              <span className="p3-mono">N = {formatInt(safeN)}（p∤{q} 計 {formatInt(currentW.countMinus + currentW.countPlus)} 個）</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="素数上限 N の選択">
              {DIRICHLET_N_OPTIONS.map((opt) => (
                <button key={opt} type="button" className={`p3-chip-btn is-sm${safeN === opt ? ' is-active' : ''}`} aria-pressed={safeN === opt} onClick={() => setCutoffN(opt)}>
                  N = {formatInt(opt)}
                </button>
              ))}
            </div>
          </div>

          <div className="p3-insight-box is-amber">
            <strong>極限の順序に注意：</strong>
            <MathInline tex="W_\pm(s;N)" />{' '}
            <MathInline tex="=\sum_{\substack{p\le N\\ p\equiv\pm 1\,(\mathrm{mod}\,q)}} p^{-s}" />（素数だけを合計）、
            <MathInline tex="R_\pm" />{' '}
            <MathInline tex="=W_\pm/(W_-+W_+)" /> とします。定理 33.2 は{' '}
            <strong><MathInline tex="N\to\infty" /> を先にとり <MathInline tex="s\downarrow 1" /></strong> で比率の極限が{' '}
            <MathInline tex="1/2" />（<MathInline tex="\lim_{s\downarrow 1}\lim_{N\to\infty} R_\pm(s;N)" />{' '}
            <MathInline tex="=1/2" />）となることを示します。有限 <MathInline tex="N" /> を固定して{' '}
            <MathInline tex="s\downarrow 1" /> とした比率の極限は <MathInline tex="R_\pm(1;N)" /> であり、
            <MathInline tex="1/2" /> とは限りません。
          </div>

          <div className="p3-subhead">
            <span>同一 <MathInline tex={`t=${tFixed}`} /> での <MathInline tex="N" /> 比較（行の N 押下で切替）</span>
            <span className="p3-kind-tag is-approx">p ∤ {q}</span>
          </div>
          <div className="dd-table-wrap" role="region" aria-label={`t = ${tFixed} における N ごとの素数重み和と比率の比較表`}>
            <table className="dd-table">
              <thead>
                <tr>
                  <th scope="col">N</th><th scope="col">素数の個数</th><th scope="col">W₋</th><th scope="col">W₊</th><th scope="col">R₋</th><th scope="col">R₊</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.cutoffN} className={row.cutoffN === safeN ? 'is-active' : undefined}>
                    <td>
                      <button type="button" className="dd-row-btn" onClick={() => setCutoffN(row.cutoffN)} aria-label={`素数上限 N を ${formatInt(row.cutoffN)} に切替`}>
                        {formatInt(row.cutoffN)}
                      </button>
                    </td>
                    <td>{formatInt(row.countMinus + row.countPlus)}</td>
                    <td>{formatFixed(row.weightMinus, 4)}</td>
                    <td>{formatFixed(row.weightPlus, 4)}</td>
                    <td className="dd-cell-primary">{formatFixed(row.ratioMinus, 5)}</td>
                    <td className="dd-cell-rose">{formatFixed(row.ratioPlus, 5)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="p3-card">
          <div className="p3-subhead">
            <span>数値読取（<MathInline tex={`q=${q},\\; t=${tFixed},\\; N=${formatIntTex(safeN)}`} />）</span>
            <span className="p3-kind-tag is-approx">誤差上界付き</span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">パラメータと対数の基数・除外素数</dt>
              <dd className="dd-math-flow">
                <MathInline tex={`s=1+10^{-${tFixed}}`} />
                <MathInline tex={sInfo.exact ? `=${sInfo.text},` : `\\approx ${sInfo.text},`} />
                <MathInline tex={`\\log_{10}\\!\\bigl(\\tfrac{1}{s-1}\\bigr)=${tFixed}`} />
              </dd>
              <dd className="dd-math-flow">
                <MathInline tex="\ln\!\bigl(\tfrac{1}{s-1}\bigr)" />
                <MathInline tex={`=${tFixed}\\ln 10`} />
                <MathInline tex={`\\approx ${formatFixedTex(lnInvDelta, 5)}`} />
              </dd>
              <dd className="p3-readout-sub">
                <MathInline tex={`p_0=${theory.excludedPrime}\\mid ${q}`} /> は{' '}
                <MathInline tex={`\\chi(${theory.excludedPrime})=\\chi_0(${theory.excludedPrime})=0`} />。
                主指標のオイラー積では <MathInline tex="\zeta(s)" /> に{' '}
                <MathInline tex={`1-${theory.excludedPrime}^{-s}`} /> を掛けて主指標の{' '}
                <MathInline tex="L(s,\chi_0)" /> を得ます（右図では{' '}
                <MathInline tex={`p_0=${theory.excludedPrime}`} /> は分母・分子のいずれにも入りません）。
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                非主 <MathInline tex="L(s,\chi)" /> の部分和 <MathInline tex="S_{qK}" />（<MathInline tex={`n=1\\dots ${formatIntTex(currentL.termUpperN)}`} />・交代級数評価）
              </dt>
              <dd className="dd-math-flow is-primary">
                <MathInline tex={`S_{${formatIntTex(currentL.termUpperN)}}(s,\\chi)`} />
                <MathInline tex={`\\approx ${formatFixedTex(currentL.partialSum, 6)}`} />
              </dd>
              <dd className="dd-math-flow">
                <MathInline tex="0<L(s,\chi)-S_{qK}(s,\chi)" />
                <MathInline tex={`\\le (${formatIntTex(currentL.nextNonzeroN)})^{-s}`} />
                <MathInline tex={`\\approx ${formatSciTex(currentL.errorBound, 2)}`} />
              </dd>
              <dd className="dd-math-flow">
                <MathInline tex={`L(1,\\chi)=${theory.l1ChiLimitTex}`} />
                <MathInline tex={`\\approx ${formatFixedTex(theory.l1ChiLimit, 6)}`} />
              </dd>
              <dd className="dd-math-flow">
                <span>部分和との差：</span>
                <MathInline tex="S_{qK}-L(1,\chi)" />
                <MathInline tex={`\\approx ${formatSignedDiffTex(lChiDiff, 6)}`} />
              </dd>
              <dd className="p3-readout-sub">
                非零項を交代に並べた部分和（<MathInline tex="K=1{,}000" /> 周期）。<MathInline tex="S_{qK}" /> はあくまで部分和であり{' '}
                <MathInline tex="L(s,\chi)" /> そのものではありません。誤差上界（約 {formatScientific(currentL.errorBound, 2)}）より小さな差（符号を含む）を真値の差とは判定しません。
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                主指標 <MathInline tex="(s-1)L(s,\chi_0)" />（<MathInline tex="M=1{,}000" /> + 積分尾部）
              </dt>
              <dd className="dd-math-flow is-secondary">
                <MathInline tex="(s-1)\tilde{L}_M(s,\chi_0)" />
                <MathInline tex={`\\approx ${formatFixedTex(currentL.scaledLChi0Approx, 6)}`} />
              </dd>
              <dd className="dd-math-flow">
                <MathInline tex="|(s-1)(\tilde{L}_M-L)|" />
                <MathInline tex={`\\le (s-1)(1-${theory.excludedPrime}^{-s})`} />
                <MathInline tex="M^{-s}" />
                <MathInline tex={`\\approx ${formatSciTex(currentL.scaledLChi0ErrorBound, 2)}`} />
              </dd>
              <dd className="dd-math-flow">
                <MathInline tex={`\\varphi(${q})/${q}=${theory.phiOverQTex}`} />
                <MathInline tex={q === 4 ? '=0.500000,' : `\\approx ${formatFixedTex(theory.phiOverQ, 6)},`} />
                <MathInline tex={`\\text{差}\\approx ${formatSignedDiffTex(scaledChi0Diff, 6)}`} />
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">
                <MathInline tex="(s-1)" /> を掛ける前の主指標の <MathInline tex="L" /> 関数 <MathInline tex="L(s,\chi_0)" /> と <MathInline tex="\zeta(s)" />（別掲）
              </dt>
              <dd className="dd-math-flow">
                <MathInline tex="\tilde{\zeta}_M(s)" />
                <MathInline tex="=\sum_{n=1}^{M}n^{-s}" />
                <MathInline tex="+\frac{M^{1-s}}{s-1}" />
                <MathInline tex={`\\approx ${formatFixedTex(currentL.zetaApprox, 5)}`} />
              </dd>
              <dd className="dd-math-flow is-secondary">
                <MathInline tex="\tilde{L}_M(s,\chi_0)" />
                <MathInline tex={`=\\tilde{\\zeta}_M(s)(1-${theory.excludedPrime}^{-s})`} />
                <MathInline tex={`\\approx ${formatFixedTex(currentL.lChi0Approx, 5)}`} />
              </dd>
              <dd className="p3-readout-sub">
                誤差上界：<MathInline tex="|\tilde{\zeta}_M-\zeta|" />{' '}
                <MathInline tex="\le M^{-s}" /> ≈ {formatScientific(currentL.zetaErrorBound, 2)}、
                <MathInline tex="|\tilde{L}_M-L|" />{' '}
                <MathInline tex="\le (1-p_0^{-s})M^{-s}" /> ≈ {formatScientific(currentL.lChi0ErrorBound, 2)}（
                <MathInline tex={`1-${theory.excludedPrime}^{-s}`} />{' '}
                <MathInline tex={`\\approx ${formatFixedTex(currentL.eulerFactor, 6)}`} />）。
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">素数重み比率（<MathInline tex={`p\\le ${formatIntTex(safeN)},\\; p\\nmid ${q}`} />）</dt>
              <dd className="dd-math-flow is-primary">
                <MathInline tex="R_{-}(s;N)" />
                <MathInline tex="=\frac{W_-}{W_-+W_+}" />
                <MathInline tex={`\\approx ${formatFixedTex(currentW.ratioMinus, 6)}`} />
              </dd>
              <dd className="dd-math-flow is-primary">
                <span>比率と <MathInline tex="1/2" /> との差：</span>
                <MathInline tex="R_{-}-\tfrac{1}{2}" />
                <MathInline tex={`\\approx ${formatSignedDiffTex(ratioMinusDiff, 6)}`} />
              </dd>
              <dd className="dd-math-flow is-rose">
                <MathInline tex="R_+(s;N)" />
                <MathInline tex="=\frac{W_+}{W_-+W_+}" />
                <MathInline tex={`\\approx ${formatFixedTex(currentW.ratioPlus, 6)}`} />
              </dd>
              <dd className="p3-readout-sub">
                <MathInline tex={`p\\equiv ${theory.negResidue}`} />：{formatInt(currentW.countMinus)} 個（
                <MathInline tex={`W_-\\approx ${formatFixedTex(currentW.weightMinus, 6)}`} />）／
                <MathInline tex="p\equiv 1" />：{formatInt(currentW.countPlus)} 個（
                <MathInline tex={`W_+\\approx ${formatFixedTex(currentW.weightPlus, 6)}`} />）・除外 {currentW.excludedPrimeCount} 個（
                <MathInline tex={`p_0=${theory.excludedPrime}`} />）。比率と <MathInline tex="1/2" /> との差（
                <MathInline tex="R_{-}-\tfrac{1}{2}" /> ≈ {formatSignedDiff(ratioMinusDiff, 6)}）は表示範囲の有限和の値。
              </dd>
            </div>
          </dl>

          <div className="p3-insight-box is-info">
            <strong>精度の扱い：</strong>
            表示桁は差の比較が丸めで等号に見えないよう確保していますが、真値への保証は打切り・積分誤差上界（
            <MathInline tex="(qK+1)^{-s}" />・<MathInline tex="M^{-s}" />）までで、誤差上界より小さな差を真値の差とは判定しません（倍精度浮動小数点の丸め誤差は別途生じます）。
          </div>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
