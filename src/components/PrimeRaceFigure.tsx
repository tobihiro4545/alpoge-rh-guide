import { useId, useMemo, useRef, useState } from 'react';
import { MathInline } from './Math';
import {
  CartesianPlot, PartThreeColumns, PartThreeFigure, PartThreePlotCard, clamp, useContainerWidth,
  type LegendItem, type PlotGuideLine, type PlotMarker, type PlotSeries
} from './PartThreePlot';
import './PrimeRaceFigure.css';

/* ============================================================================
 * 定数・型定義
 * ============================================================================ */

export const PRIME_RACE_X_MIN = 2;
export const PRIME_RACE_X_MAX = 100_000;
export const PRIME_RACE_DEFAULT_Q = 4 as const;
export const PRIME_RACE_DEFAULT_X = 1_000;
export const PRIME_RACE_LOCAL_HALF_WINDOW = 200;
export const PRIME_RACE_GLOBAL_BUCKETS = 400;

export type PrimeRaceModulus = 4 | 3;
export type PrimeRaceViewScope = 'local' | 'global';

export interface SieveResult {
  readonly limit: number;
  readonly isPrime: Uint8Array;
  readonly primes: readonly number[];
}

export interface PrimeRaceTable {
  readonly q: PrimeRaceModulus;
  readonly maxX: number;
  readonly isPrime: Uint8Array;
  readonly primes: readonly number[];
  readonly pMinus: Int32Array;
  readonly pPlus: Int32Array;
  readonly pExcluded: Uint8Array;
  readonly piTotal: Int32Array;
  readonly delta: Int32Array;
  readonly firstNegativeX: number | null;
  readonly negativeCount: number;
  readonly minDelta: number;
  readonly minDeltaX: number;
}

export interface PrimeRaceSnapshot {
  readonly q: PrimeRaceModulus;
  readonly x: number;
  readonly isPrimeX: boolean;
  readonly pMinus: number;
  readonly pPlus: number;
  readonly pExcluded: number;
  readonly piTotal: number;
  readonly delta: number;
  readonly countsMatchTotal: boolean;
}

export interface NearbyPrimeRow {
  readonly p: number;
  readonly residue: number;
  readonly chi: -1 | 0 | 1;
  readonly deltaStep: -1 | 0 | 1;
  readonly deltaAfter: number;
  readonly isExcluded: boolean;
  readonly isCurrent: boolean;
  readonly isFloorPrime: boolean;
  readonly isAfterX: boolean;
}

export interface PrimeRacePlotData {
  readonly viewLo: number;
  readonly viewHi: number;
  readonly isDecimated: boolean;
  readonly xDomain: readonly [number, number];
  readonly xTicks: readonly number[];
  readonly pMinusPoints: readonly (readonly [number, number])[];
  readonly pPlusPoints: readonly (readonly [number, number])[];
  readonly deltaPoints: readonly (readonly [number, number])[];
  readonly countYDomain: readonly [number, number];
  readonly countYTicks: readonly number[];
  readonly deltaYDomain: readonly [number, number];
  readonly deltaYTicks: readonly number[];
}

/* ============================================================================
 * 検算用純関数：篩・非主実指標・計数・階段描画データ生成
 * ============================================================================ */

const sanitizeX = (v: number, maxX: number, fallback = PRIME_RACE_DEFAULT_X): number =>
  clamp(Math.trunc(Number.isFinite(v) ? v : fallback), PRIME_RACE_X_MIN, maxX);

/** 法 q ∈ {4, 3} の非主実ディリクレ指標 χ（χ(−1) = −1, p|q で 0） */
export function nonPrincipalRealChi(n: number, q: PrimeRaceModulus): -1 | 0 | 1 {
  const r = ((n % q) + q) % q;
  return r === 1 ? 1 : r === q - 1 ? -1 : 0;
}

/** エラトステネスの篩で 2 ≤ p ≤ limit の全素数を厳密算出 */
export function sievePrimesUpTo(limitInput: number): SieveResult {
  const limit = Math.max(PRIME_RACE_X_MIN, Math.trunc(Number.isFinite(limitInput) ? limitInput : PRIME_RACE_X_MAX));
  const isPrime = new Uint8Array(limit + 1);
  isPrime.fill(1, 2);
  for (let i = 2; i * i <= limit; i += 1) {
    if (isPrime[i] === 1) for (let j = i * i; j <= limit; j += i) isPrime[j] = 0;
  }
  const primes: number[] = [];
  for (let n = 2; n <= limit; n += 1) if (isPrime[n] === 1) primes.push(n);
  return { limit, isPrime, primes };
}

/** 2 ≤ n ≤ maxX の真の累積個数 P_−, P_+, P_0, π, Δ = −Σ_{p≤n} χ(p) を構築 */
export function buildPrimeRaceTable(
  q: PrimeRaceModulus,
  maxXInput: number = PRIME_RACE_X_MAX,
  precomputedSieve?: SieveResult
): PrimeRaceTable {
  const maxX = Math.max(PRIME_RACE_X_MIN, Math.trunc(Number.isFinite(maxXInput) ? maxXInput : PRIME_RACE_X_MAX));
  const sieve = precomputedSieve && precomputedSieve.limit === maxX ? precomputedSieve : sievePrimesUpTo(maxX);
  const pMinus = new Int32Array(maxX + 1);
  const pPlus = new Int32Array(maxX + 1);
  const pExcluded = new Uint8Array(maxX + 1);
  const piTotal = new Int32Array(maxX + 1);
  const delta = new Int32Array(maxX + 1);

  let cMinus = 0;
  let cPlus = 0;
  let cExcl = 0;
  let cTotal = 0;
  let firstNegativeX: number | null = null;
  let negativeCount = 0;
  let minDelta = Number.POSITIVE_INFINITY;
  let minDeltaX = PRIME_RACE_X_MIN;

  for (let n = 2; n <= maxX; n += 1) {
    if (sieve.isPrime[n] === 1) {
      cTotal += 1;
      const chi = nonPrincipalRealChi(n, q);
      if (chi === -1) cMinus += 1;
      else if (chi === 1) cPlus += 1;
      else cExcl += 1;
    }
    const d = cMinus - cPlus;
    pMinus[n] = cMinus;
    pPlus[n] = cPlus;
    pExcluded[n] = cExcl;
    piTotal[n] = cTotal;
    delta[n] = d;
    if (d < 0) {
      negativeCount += 1;
      if (firstNegativeX === null) firstNegativeX = n;
    }
    if (d < minDelta) { minDelta = d; minDeltaX = n; }
  }

  return {
    q, maxX, isPrime: sieve.isPrime, primes: sieve.primes,
    pMinus, pPlus, pExcluded, piTotal, delta,
    firstNegativeX, negativeCount, minDelta, minDeltaX
  };
}

export function getPrimeRaceSnapshot(table: PrimeRaceTable, xInput: number): PrimeRaceSnapshot {
  const x = sanitizeX(xInput, table.maxX);
  const pMinus = table.pMinus[x];
  const pPlus = table.pPlus[x];
  const pExcluded = table.pExcluded[x];
  const piTotal = table.piTotal[x];
  return {
    q: table.q, x, isPrimeX: table.isPrime[x] === 1,
    pMinus, pPlus, pExcluded, piTotal, delta: table.delta[x],
    countsMatchTotal: pMinus + pPlus + pExcluded === piTotal
  };
}

/** 整数 x の直前の素数（p < x 最大）と直後の素数（p > x 最小）を二分探索で返す */
export function findAdjacentPrimes(
  xInput: number,
  primes: readonly number[]
): { readonly prev: number | null; readonly next: number | null } {
  if (primes.length === 0) return { prev: null, next: null };
  const x = Math.trunc(Number.isFinite(xInput) ? xInput : PRIME_RACE_DEFAULT_X);
  let lo = 0;
  let hi = primes.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (primes[mid] < x) lo = mid + 1; else hi = mid;
  }
  let lo2 = lo;
  let hi2 = primes.length;
  while (lo2 < hi2) {
    const mid = (lo2 + hi2) >>> 1;
    if (primes[mid] <= x) lo2 = mid + 1; else hi2 = mid;
  }
  return { prev: lo > 0 ? primes[lo - 1] : null, next: lo2 < primes.length ? primes[lo2] : null };
}

/** 現在位置 x の前後にある素数一覧を返す（剰余類・χ・増分・累積 Δ 付き） */
export function getNearbyPrimes(table: PrimeRaceTable, xInput: number, halfCount = 4): readonly NearbyPrimeRow[] {
  const x = sanitizeX(xInput, table.maxX);
  const { primes } = table;
  const totalWanted = Math.max(1, halfCount * 2 + 1);
  const countLe = table.piTotal[x];
  const start = clamp(countLe - halfCount - 1, 0, Math.max(0, primes.length - totalWanted));
  const end = Math.min(primes.length, start + totalWanted);
  const floorPrime = countLe > 0 ? primes[countLe - 1] : -1;

  const rows: NearbyPrimeRow[] = [];
  for (let i = start; i < end; i += 1) {
    const p = primes[i];
    const chi = nonPrincipalRealChi(p, table.q);
    rows.push({
      p, residue: p % table.q, chi, deltaStep: (chi === 0 ? 0 : -chi) as -1 | 0 | 1,
      deltaAfter: table.delta[p], isExcluded: chi === 0,
      isCurrent: p === x, isFloorPrime: table.isPrime[x] === 0 && p === floorPrime, isAfterX: p > x
    });
  }
  return rows;
}

/** 視野（手元 ±200・端調整 / 全域）に応じた表示区間 [viewLo, viewHi] を算出 */
export function computeViewRange(
  xInput: number,
  scope: PrimeRaceViewScope,
  maxX: number = PRIME_RACE_X_MAX,
  halfWindow: number = PRIME_RACE_LOCAL_HALF_WINDOW
): readonly [number, number] {
  if (scope === 'global') return [PRIME_RACE_X_MIN, maxX];
  const x = sanitizeX(xInput, maxX);
  const span = Math.min(maxX - PRIME_RACE_X_MIN, halfWindow * 2);
  let lo = x - halfWindow;
  let hi = x + halfWindow;
  if (lo < PRIME_RACE_X_MIN) { lo = PRIME_RACE_X_MIN; hi = lo + span; }
  else if (hi > maxX) { hi = maxX; lo = hi - span; }
  return [lo, hi];
}

/** 小区間向け：整数点での跳躍を厳密に再現する右連続階段の頂点列を生成 */
export function buildExactStepPoints(
  values: ArrayLike<number>,
  xMinInput: number,
  xMaxInput: number
): readonly (readonly [number, number])[] {
  const maxIdx = values.length - 1;
  if (maxIdx < 0) return [];
  const lo = clamp(Math.trunc(Number.isFinite(xMinInput) ? xMinInput : 0), 0, maxIdx);
  const hi = clamp(Math.trunc(Number.isFinite(xMaxInput) ? xMaxInput : maxIdx), lo, maxIdx);
  const pts: Array<readonly [number, number]> = [[lo, values[lo]]];
  let prevVal = values[lo];
  for (let n = lo + 1; n <= hi; n += 1) {
    const v = values[n];
    if (v !== prevVal) { pts.push([n, prevVal], [n, v]); prevVal = v; }
  }
  if (pts[pts.length - 1][0] < hi) pts.push([hi, prevVal]);
  return pts;
}

/** 全域表示向け：全域を bucketCount 区間に分けて各区間の先頭・最小・最大・末尾を時系列順で抽出する縮約頂点列 */
export function buildDecimatedEnvelopePoints(
  values: ArrayLike<number>,
  xMinInput: number,
  xMaxInput: number,
  bucketCount: number = PRIME_RACE_GLOBAL_BUCKETS
): readonly (readonly [number, number])[] {
  const maxIdx = values.length - 1;
  if (maxIdx < 0) return [];
  const lo = clamp(Math.trunc(Number.isFinite(xMinInput) ? xMinInput : 0), 0, maxIdx);
  const hi = clamp(Math.trunc(Number.isFinite(xMaxInput) ? xMaxInput : maxIdx), lo, maxIdx);
  const totalCount = hi - lo + 1;
  const rawBuckets = Number.isFinite(bucketCount) ? Math.trunc(bucketCount) : PRIME_RACE_GLOBAL_BUCKETS;
  const buckets = Math.max(1, Math.min(rawBuckets, totalCount));
  if (buckets >= totalCount) return buildExactStepPoints(values, lo, hi);

  const pts: Array<readonly [number, number]> = [];
  for (let b = 0; b < buckets; b += 1) {
    const start = lo + Math.floor((b * totalCount) / buckets);
    const end = lo + Math.floor(((b + 1) * totalCount) / buckets) - 1;
    let minVal = values[start];
    let minIdx = start;
    let maxVal = values[start];
    let maxIdx = start;
    for (let n = start + 1; n <= end; n += 1) {
      const v = values[n];
      if (v < minVal) { minVal = v; minIdx = n; }
      if (v > maxVal) { maxVal = v; maxIdx = n; }
    }
    const firstEx = minIdx <= maxIdx ? minIdx : maxIdx;
    const secondEx = minIdx <= maxIdx ? maxIdx : minIdx;
    let lastPushed = -1;
    for (const idx of [start, firstEx, secondEx, end]) {
      if (idx > lastPushed) { pts.push([idx, values[idx]]); lastPushed = idx; }
    }
  }
  return pts;
}

function buildNiceScale(
  rawLo: number,
  rawHi: number,
  clampMinZero: boolean,
  forceAroundZero: boolean,
  compactTicks = false
) {
  const baseLo = clampMinZero ? Math.max(0, forceAroundZero ? Math.min(0, rawLo) : rawLo) : forceAroundZero ? Math.min(0, rawLo) : rawLo;
  const baseHi = forceAroundZero ? Math.max(0, rawHi) : rawHi;
  const pad = Math.max(1, Math.max(2, baseHi - baseLo) * 0.1);
  const paddedLo = clampMinZero && !forceAroundZero ? Math.max(0, baseLo - pad) : baseLo - pad;
  const paddedHi = Math.max(baseHi + pad, paddedLo + 4);
  const targetDiv = compactTicks ? (forceAroundZero ? 3.5 : 3) : 4;
  const maxTicks = compactTicks ? (forceAroundZero ? 5 : 4) : 5;
  const roughStep = (paddedHi - paddedLo) / targetDiv;
  let pow10 = Math.pow(10, Math.floor(Math.log10(Math.max(1, roughStep))));
  const norm = roughStep / pow10;
  let stepIdx = norm <= 1 ? 0 : norm <= 2 ? 1 : norm <= 5 ? 2 : 3;
  const multipliers = [1, 2, 5, 10] as const;

  const computeForStep = (step: number) => {
    let yMin = Math.floor(paddedLo / step) * step;
    if (clampMinZero && yMin < 0) yMin = 0;
    if (forceAroundZero && yMin >= 0) yMin = -step;
    let yMax = Math.ceil(paddedHi / step) * step;
    if (forceAroundZero && yMax <= 0) yMax = step;

    const yTicks: number[] = [];
    for (let v = yMin; v <= yMax + step * 1e-6; v += step) yTicks.push(Math.round(v));
    return { yMin, yMax, yTicks };
  };

  let step = Math.max(1, multipliers[stepIdx] * pow10);
  let scale = computeForStep(step);
  while (scale.yTicks.length > maxTicks) {
    stepIdx += 1;
    if (stepIdx >= multipliers.length) {
      pow10 *= 10;
      stepIdx = 1;
    }
    step = Math.max(1, multipliers[stepIdx] * pow10);
    scale = computeForStep(step);
  }
  return { yDomain: [scale.yMin, scale.yMax] as const, yTicks: scale.yTicks };
}

function buildXTicksForRange(
  viewLo: number,
  viewHi: number,
  scope: PrimeRaceViewScope,
  compactTicks = false
): readonly number[] {
  if (scope === 'global') {
    if (compactTicks) {
      const mid = Math.round(viewHi / 2);
      const raw = mid > viewLo && mid < viewHi ? [viewLo, mid, viewHi] : [viewLo, viewHi];
      return raw.filter((v, idx, arr) => v >= viewLo && v <= viewHi && (idx === 0 || v > arr[idx - 1]));
    }
    const step = Math.round(viewHi / 4);
    const raw = step > viewLo ? [viewLo, step, step * 2, step * 3, viewHi] : [viewLo, Math.round((viewLo + viewHi) / 2), viewHi];
    return raw.filter((v, idx, arr) => v >= viewLo && v <= viewHi && (idx === 0 || v > arr[idx - 1]));
  }
  const span = Math.max(1, viewHi - viewLo);
  const step = compactTicks ? (span <= 200 ? 100 : 200) : (span <= 200 ? 50 : 100);
  const ticks: number[] = [];
  const firstMult = Math.ceil(viewLo / step) * step;
  for (let v = firstMult; v <= viewHi; v += step) ticks.push(v);
  if (compactTicks) {
    if (ticks.length < 3) {
      const leftGap = ticks.length > 0 ? ticks[0] - viewLo : span;
      const rightGap = ticks.length > 0 ? viewHi - ticks[ticks.length - 1] : span;
      if (leftGap >= rightGap && leftGap >= step * 0.5) ticks.unshift(viewLo);
      else if (rightGap >= step * 0.5) ticks.push(viewHi);
    }
    if (ticks.length === 0) return viewLo < viewHi ? [viewLo, viewHi] : [viewLo];
    return ticks;
  }
  if (ticks.length === 0) return viewLo < viewHi ? [viewLo, viewHi] : [viewLo];
  if (ticks[0] - viewLo >= step * 0.85) ticks.unshift(viewLo);
  if (viewHi - ticks[ticks.length - 1] >= step * 0.85) ticks.push(viewHi);
  return ticks;
}

/** 現在の (table, x, scope) から左右 2 図の描画データと軸スケールをまとめて算出 */
export function buildPrimeRacePlotData(
  table: PrimeRaceTable,
  xInput: number,
  scope: PrimeRaceViewScope,
  bucketCount: number = PRIME_RACE_GLOBAL_BUCKETS,
  compactTicks = false
): PrimeRacePlotData {
  const [viewLo, viewHi] = computeViewRange(xInput, scope, table.maxX);
  const isDecimated = scope === 'global' && viewHi - viewLo + 1 > bucketCount;
  const sample = (arr: ArrayLike<number>) =>
    isDecimated ? buildDecimatedEnvelopePoints(arr, viewLo, viewHi, bucketCount) : buildExactStepPoints(arr, viewLo, viewHi);

  const countMin = scope === 'global' ? 0 : Math.min(table.pMinus[viewLo], table.pPlus[viewLo]);
  const countScale = buildNiceScale(countMin, Math.max(table.pMinus[viewHi], table.pPlus[viewHi]), true, false, compactTicks);
  let dMin = table.delta[viewLo];
  let dMax = table.delta[viewLo];
  for (let n = viewLo + 1; n <= viewHi; n += 1) {
    const v = table.delta[n];
    if (v < dMin) dMin = v;
    if (v > dMax) dMax = v;
  }
  const deltaScale = buildNiceScale(dMin, dMax, false, true, compactTicks);
  const span = Math.max(1, viewHi - viewLo);
  const padRight = span * 0.04;
  const padLeft = viewLo > 20 ? Math.min(viewLo - 1, span * 0.04) : 0;

  return {
    viewLo, viewHi, isDecimated,
    xDomain: [viewLo - padLeft, viewHi + padRight],
    xTicks: buildXTicksForRange(viewLo, viewHi, scope, compactTicks),
    pMinusPoints: sample(table.pMinus),
    pPlusPoints: sample(table.pPlus),
    deltaPoints: sample(table.delta),
    countYDomain: countScale.yDomain, countYTicks: countScale.yTicks,
    deltaYDomain: deltaScale.yDomain, deltaYTicks: deltaScale.yTicks
  };
}

/* ============================================================================
 * 数値整形・入力検証・モジュールキャッシュ
 * ============================================================================ */

const groupInt = (val: number, sep: string, minus: string): string => {
  if (!Number.isFinite(val)) return minus === '-' ? '\\text{—}' : '—';
  const r = Math.trunc(val);
  const absStr = Math.abs(r).toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  return r < 0 ? `${minus}${absStr}` : absStr;
};
const formatInt = (val: number) => groupInt(val, ',', '−');
const formatSignedInt = (val: number) => (Number.isFinite(val) && Math.trunc(val) > 0 ? `+${formatInt(val)}` : formatInt(val));
const formatIntTex = (val: number) => groupInt(val, '{,}', '-');
const formatSignedIntTex = (val: number) => (Number.isFinite(val) && Math.trunc(val) > 0 ? `+${formatIntTex(val)}` : formatIntTex(val));

const formatCompactTick = (v: number): string => {
  if (!Number.isFinite(v)) return '';
  if (Math.abs(v) < 1e-9) return '0';
  const r = Math.round(v);
  const sign = r < 0 ? '−' : '';
  const av = Math.abs(r);
  if (Math.abs(v - r) < 1e-6 && av >= 1_000) {
    if (av % 1_000 === 0) return `${sign}${av / 1_000}k`;
    if (av % 100 === 0) return `${sign}${(av / 1_000).toFixed(1)}k`;
  }
  return `${sign}${av}`;
};
const formatPlainXTick = (v: number): string => {
  if (!Number.isFinite(v)) return '';
  const r = Math.round(v);
  if (r === 0) return '0';
  return r < 0 ? `−${Math.abs(r)}` : String(r);
};

const normalizeDigits = (raw: string): string =>
  raw.replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0)).replace(/[\s,_]/g, '');

function parseStrictXInRange(raw: string): number | null {
  const cleaned = normalizeDigits(raw);
  if (!/^\d+$/.test(cleaned)) return null;
  const n = Number.parseInt(cleaned, 10);
  return Number.isSafeInteger(n) && n >= PRIME_RACE_X_MIN && n <= PRIME_RACE_X_MAX ? n : null;
}

const parseClampedX = (raw: string, fallback: number): number =>
  sanitizeX(Number.parseInt(normalizeDigits(raw), 10), PRIME_RACE_X_MAX, fallback);

let cachedSieve: SieveResult | null = null;
const TABLE_CACHE = new Map<PrimeRaceModulus, PrimeRaceTable>();

function getCachedPrimeRaceTable(q: PrimeRaceModulus): PrimeRaceTable {
  const cached = TABLE_CACHE.get(q);
  if (cached) return cached;
  if (!cachedSieve) cachedSieve = sievePrimesUpTo(PRIME_RACE_X_MAX);
  const table = buildPrimeRaceTable(q, PRIME_RACE_X_MAX, cachedSieve);
  TABLE_CACHE.set(q, table);
  return table;
}

/* ============================================================================
 * メイン図解コンポーネント：fig-37-01（法4・法3の素数レース）
 * ============================================================================ */

export function PrimeRaceFigure() {
  const sliderXId = useId();
  const inputXId = useId();
  const plotWidthRef = useRef<HTMLDivElement>(null);
  const plotWidth = useContainerWidth(plotWidthRef, 420);
  const isNarrowPlot = plotWidth < 360;
  const [q, setQ] = useState<PrimeRaceModulus>(PRIME_RACE_DEFAULT_Q);
  const [x, setX] = useState<number>(PRIME_RACE_DEFAULT_X);
  const [xDraft, setXDraft] = useState<string>(String(PRIME_RACE_DEFAULT_X));
  const [scope, setScope] = useState<PrimeRaceViewScope>('local');

  const safeX = sanitizeX(x, PRIME_RACE_X_MAX);
  const table = useMemo(() => getCachedPrimeRaceTable(q), [q]);
  const firstNegQ4 = useMemo(() => getCachedPrimeRaceTable(4).firstNegativeX, []);
  const snap = useMemo(() => getPrimeRaceSnapshot(table, safeX), [table, safeX]);
  const adjacent = useMemo(() => findAdjacentPrimes(safeX, table.primes), [safeX, table.primes]);
  const nearbyRows = useMemo(() => getNearbyPrimes(table, safeX, 4), [table, safeX]);
  const plotData = useMemo(
    () => buildPrimeRacePlotData(table, safeX, scope, PRIME_RACE_GLOBAL_BUCKETS, isNarrowPlot),
    [table, safeX, scope, isNarrowPlot]
  );

  const setExactX = (nextX: number) => {
    const clamped = sanitizeX(nextX, PRIME_RACE_X_MAX, safeX);
    setX(clamped);
    setXDraft(String(clamped));
  };
  const handleDraftChange = (raw: string) => {
    setXDraft(raw);
    const valid = parseStrictXInRange(raw);
    if (valid !== null) setX(valid);
  };
  const commitDraft = () => setExactX(parseClampedX(xDraft, safeX));
  const handleJumpFirstNegQ4 = () => { if (firstNegQ4 !== null) { setQ(4); setExactX(firstNegQ4); } };
  const handleReset = () => { setQ(PRIME_RACE_DEFAULT_Q); setScope('local'); setExactX(PRIME_RACE_DEFAULT_X); };

  const leadClass = q - 1;
  const excludedPrime = q === 4 ? 2 : 3;
  const xTex = formatIntTex(safeX);
  const xLineLabel = `x=${formatInt(safeX)}`;
  const showFirstNegDiamond =
    table.firstNegativeX !== null && table.firstNegativeX !== safeX &&
    table.firstNegativeX >= plotData.viewLo && table.firstNegativeX <= plotData.viewHi;

  const leftSeries: readonly PlotSeries[] = [
    { id: 'p-minus', points: plotData.pMinusPoints, color: 'primary', strokeWidth: 2.2 },
    { id: 'p-plus', points: plotData.pPlusPoints, color: 'rose', strokeWidth: 2.0, dash: '5 3' }
  ];
  const rightSeries: readonly PlotSeries[] = [
    { id: 'delta-curve', points: plotData.deltaPoints, color: 'secondary', strokeWidth: 2.1, areaToZero: true }
  ];
  const leftVLines: readonly PlotGuideLine[] = [{ id: 'x-cur-l', value: safeX, color: 'amber', strokeWidth: 1.5, dash: '4 3', label: xLineLabel }];
  const rightVLines: readonly PlotGuideLine[] = [{ id: 'x-cur-r', value: safeX, color: 'amber', strokeWidth: 1.5, dash: '4 3', label: xLineLabel }];
  const rightHLines: readonly PlotGuideLine[] = [{ id: 'delta-zero', value: 0, color: 'muted', strokeWidth: 1.35, dash: '4 3', opacity: 0.92, label: 'Δ = 0' }];
  const leftMarkers: readonly PlotMarker[] = [
    { id: 'cur-pminus', x: safeX, y: snap.pMinus, color: 'primary', kind: 'dot', radius: 4.3 },
    { id: 'cur-pplus', x: safeX, y: snap.pPlus, color: 'rose', kind: 'ring', radius: 4.3 }
  ];
  const rightMarkers: readonly PlotMarker[] = [
    ...(showFirstNegDiamond && table.firstNegativeX !== null
      ? [{ id: 'first-neg-pt', x: table.firstNegativeX, y: table.delta[table.firstNegativeX], color: 'warn' as const, kind: 'diamond' as const, radius: 4.6 }]
      : []),
    { id: 'cur-delta', x: safeX, y: snap.delta, color: snap.delta < 0 ? 'warn' : 'amber', kind: 'dot', radius: 4.6 }
  ];

  const leftLegend: readonly LegendItem[] = [
    { id: 'pm', kind: 'line', color: 'primary', label: <MathInline tex={`P_-(x)=\\pi(x;${q},${leadClass})`} /> },
    { id: 'pp', kind: 'dashed', color: 'rose', label: <MathInline tex={`P_+(x)=\\pi(x;${q},1)`} /> },
    { id: 'xl', kind: 'dashed', color: 'amber', label: <>現在位置 <MathInline tex={`x=${xTex}`} /></> }
  ];
  const rightLegend: readonly LegendItem[] = [
    { id: 'dl', kind: 'line', color: 'secondary', label: <MathInline tex="\Delta(x)=P_-(x)-P_+(x)" /> },
    { id: 'zr', kind: 'dashed', color: 'muted', label: <>ゼロ線 <MathInline tex="\Delta=0" /></> },
    { id: 'xr', kind: 'dashed', color: 'amber', label: <>現在位置 <MathInline tex={`x=${xTex}`} /></> },
    ...(showFirstNegDiamond && table.firstNegativeX !== null
      ? [{ id: 'fn', kind: 'dot' as const, color: 'warn' as const, label: <>初逆転 <MathInline tex={`x=${formatIntTex(table.firstNegativeX)}`} />（ひし形）</> }]
      : [])
  ];

  const deltaPill =
    snap.delta < 0
      ? { cls: 'is-warn', text: `Δ(${formatInt(safeX)}) = ${formatSignedInt(snap.delta)}（1 mod ${q} が優勢・逆転）` }
      : snap.delta === 0
        ? { cls: 'is-amber', text: `Δ(${formatInt(safeX)}) = 0（同数）` }
        : { cls: 'is-ok', text: `Δ(${formatInt(safeX)}) = ${formatSignedInt(snap.delta)}（${leadClass} mod ${q} がリード）` };
  const plotModeNote = plotData.isDecimated
    ? `全域を${PRIME_RACE_GLOBAL_BUCKETS}区間に分けて各区間の先頭・最小・最大・末尾を時系列順で表示`
    : `正確な右連続階段（${formatInt(plotData.viewLo)}..${formatInt(plotData.viewHi)}）`;
  const xTickFormatter = scope === 'global' ? formatCompactTick : formatPlainXTick;
  const yTickFormatter = scope === 'global' ? formatCompactTick : formatPlainXTick;

  return (
    <PartThreeFigure
      ariaLabel="図37.1 法4・法3の素数レース対話図解"
      title={<>図 37.1　法 4・法 3 の素数レース（<MathInline tex={`q=${q},\\; 2\\le x\\le 100{,}000`} />）</>}
      subtitle={
        <>
          非主実指標 <MathInline tex="\chi(-1)=-1" /> に対し、<MathInline tex={`P_-(x)=\\pi(x;${q},${leadClass})`} />・
          <MathInline tex={`P_+(x)=\\pi(x;${q},1)`} /> と符号付き差{' '}
          <MathInline tex="\Delta(x)=P_-(x)-P_+(x)=-\sum_{p\le x}\chi(p)" /> をエラトステネスの篩で厳密算出します（
          <MathInline tex={`p\\mid ${q}`} /> の <MathInline tex={`p=${excludedPrime}`} /> は両陣営から除外）。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">
              現在：<MathInline tex={`q=${q},\\; x=${xTex}`} />（{snap.isPrimeX ? '素数' : '合成数'}・{scope === 'global' ? '全域縮約' : '手元 ±200 厳密階段'}）
            </span>
            <div className="p3-toolbar-actions"><span className={`p3-status-pill ${deltaPill.cls}`}>{deltaPill.text}</span></div>
          </div>
        </div>
      }
      disclaimer={
        <>
          注意：本図は表示範囲 <MathInline tex="2\le x\le 100{,}000" /> に限るエラトステネスの篩による具体値の観察であり、一般的な証明の代わりにはなりません。特に <MathInline tex="q=3" /> で <MathInline tex="x\le 100{,}000" /> に <MathInline tex="\Delta(x)<0" /> が現れないことから無限先の符号を結論することはできません。厳密な議論は本文の定理37.1と第39章の算術級数定理を参照してください。
        </>
      }
    >
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard heading={<>剰余類ごとの素数階段 <MathInline tex="P_-(x), P_+(x)" /></>} note={plotModeNote} legend={leftLegend}>
          <div ref={plotWidthRef} className="pr-plot-frame">
            <CartesianPlot
              ariaLabel={`法 ${q}、区間 ${plotData.viewLo} から ${plotData.viewHi} における P_-(x) と P_+(x) の階段グラフ`}
              xDomain={plotData.xDomain} yDomain={plotData.countYDomain} xTicks={plotData.xTicks} yTicks={plotData.countYTicks}
              formatXTick={xTickFormatter} formatYTick={yTickFormatter}
              xLabel={`x（${formatInt(plotData.viewLo)} .. ${formatInt(plotData.viewHi)}）`} yLabel="個数 P₋, P₊"
              vLines={leftVLines} series={leftSeries} markers={leftMarkers}
            />
          </div>
          <div className="pr-inspect-bar" aria-live="polite">
            <span className="p3-mono">x={formatInt(safeX)}：P₋={formatInt(snap.pMinus)} / P₊={formatInt(snap.pPlus)}</span>
            <span className={`pr-inspect-detail ${snap.delta < 0 ? 'is-rose' : 'is-primary'}`}>
              π(x)={formatInt(snap.piTotal)}（除外 p|{q}：{snap.pExcluded}）
            </span>
          </div>
        </PartThreePlotCard>

        <PartThreePlotCard heading={<>符号付き差 <MathInline tex="\Delta(x)=P_-(x)-P_+(x)" /> とゼロ線</>} note={plotModeNote} legend={rightLegend}>
          <CartesianPlot
            ariaLabel={`法 ${q}、区間 ${plotData.viewLo} から ${plotData.viewHi} における符号付き差 Δ(x) とゼロ線のグラフ`}
            xDomain={plotData.xDomain} yDomain={plotData.deltaYDomain} xTicks={plotData.xTicks} yTicks={plotData.deltaYTicks}
            formatXTick={xTickFormatter} formatYTick={yTickFormatter}
            xLabel={`x（${formatInt(plotData.viewLo)} .. ${formatInt(plotData.viewHi)}）`} yLabel="差 Δ(x)"
            hLines={rightHLines} vLines={rightVLines} series={rightSeries} markers={rightMarkers}
          />
          <div className="pr-inspect-bar" aria-live="polite">
            <span className="p3-mono">Δ({formatInt(safeX)}) = {formatSignedInt(snap.delta)}</span>
            <span className={`pr-inspect-detail ${snap.delta < 0 ? 'is-warn' : snap.delta > 0 ? 'is-secondary' : ''}`}>
              {table.firstNegativeX !== null
                ? `範囲内初逆転 x=${formatInt(table.firstNegativeX)}（Δ=${formatSignedInt(table.delta[table.firstNegativeX])}）`
                : 'x ≤ 100,000 で Δ < 0 なし（無限先は未結論）'}
            </span>
          </div>
        </PartThreePlotCard>
      </PartThreeColumns>

      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作：法 <MathInline tex="q" />・整数 <MathInline tex="x" />・表示視野</h5>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>法 <MathInline tex="q" /> の選択</span>
              <span className="p3-mono">q = {q}（χ({leadClass})=−1, χ(1)=+1）</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="法 q の選択">
              <button type="button" className={`p3-chip-btn is-sm${q === 4 ? ' is-active' : ''}`} aria-pressed={q === 4} onClick={() => setQ(4)}>q = 4（3 vs 1 mod 4）</button>
              <button type="button" className={`p3-chip-btn is-sm${q === 3 ? ' is-active' : ''}`} aria-pressed={q === 3} onClick={() => setQ(3)}>q = 3（2 vs 1 mod 3）</button>
            </div>
          </div>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>表示視野の切替</span>
              <span className="p3-mono">{scope === 'local' ? '手元 ±200（厳密階段）' : '全域（縮約表示）'}</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="表示視野の切替">
              <button type="button" className={`p3-chip-btn is-sm${scope === 'local' ? ' is-active' : ''}`} aria-pressed={scope === 'local'} onClick={() => setScope('local')}>手元（±200・右連続厳密）</button>
              <button type="button" className={`p3-chip-btn is-sm${scope === 'global' ? ' is-active' : ''}`} aria-pressed={scope === 'global'} onClick={() => setScope('global')}>全域（2..100,000・最小最大縮約）</button>
            </div>
          </div>

          <div className="p3-control-block">
            <label htmlFor={sliderXId} className="p3-control-label">
              <span>上限整数 <MathInline tex="x" />（<MathInline tex="2\le x\le 100{,}000" />）</span>
              <span className="p3-mono">x = {formatInt(safeX)}</span>
            </label>
            <input id={sliderXId} type="range" className="p3-slider" min={PRIME_RACE_X_MIN} max={PRIME_RACE_X_MAX} step={1} value={safeX} onChange={(e) => setExactX(parseClampedX(e.target.value, safeX))} />
            <div className="p3-slider-scale">
              <span>2</span>
              <span>{q === 4 && firstNegQ4 !== null ? `初逆転 ${formatInt(firstNegQ4)}` : '50,000'}</span>
              <span>100,000</span>
            </div>
          </div>

          <div className="p3-control-block">
            <label htmlFor={inputXId} className="p3-control-label">
              <span>1 刻み調整・直接入力（整数）</span>
              <span className="p3-mono">範囲 2..100,000</span>
            </label>
            <div className="pr-x-input-row">
              <button type="button" className="p3-chip-btn is-sm pr-action-btn" disabled={safeX <= PRIME_RACE_X_MIN} aria-label="x を 1 減らす" onClick={() => setExactX(safeX - 1)}>−1</button>
              <input
                id={inputXId} type="text" inputMode="numeric" className="pr-x-input"
                value={xDraft} aria-label="整数 x を直接入力（2 から 100000）"
                onChange={(e) => handleDraftChange(e.target.value)} onBlur={commitDraft}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') { e.preventDefault(); commitDraft(); }
                  else if (e.key === 'Escape') setXDraft(String(safeX));
                }}
              />
              <button type="button" className="p3-chip-btn is-sm pr-action-btn" disabled={safeX >= PRIME_RACE_X_MAX} aria-label="x を 1 増やす" onClick={() => setExactX(safeX + 1)}>+1</button>
              <button type="button" className="p3-chip-btn is-sm" onClick={commitDraft}>移動</button>
            </div>
          </div>

          <div className="p3-control-block">
            <div className="p3-btn-row" role="group" aria-label="素数ジャンプと代表点">
              <button type="button" className="p3-chip-btn is-sm pr-action-btn" disabled={adjacent.prev === null} onClick={() => { if (adjacent.prev !== null) setExactX(adjacent.prev); }}>
                前の素数{adjacent.prev !== null ? `（${formatInt(adjacent.prev)}）` : '（なし）'}
              </button>
              <button type="button" className="p3-chip-btn is-sm pr-action-btn" disabled={adjacent.next === null} onClick={() => { if (adjacent.next !== null) setExactX(adjacent.next); }}>
                次の素数{adjacent.next !== null ? `（${formatInt(adjacent.next)}）` : '（なし）'}
              </button>
              <button type="button" className={`p3-chip-btn is-sm pr-action-btn${q === 4 && safeX === firstNegQ4 ? ' is-active' : ''}`} disabled={firstNegQ4 === null} onClick={handleJumpFirstNegQ4}>
                q=4 最初の Δ&lt;0{firstNegQ4 !== null ? `（x=${formatInt(firstNegQ4)}）` : ''}
              </button>
              <button type="button" className={`p3-chip-btn is-sm${safeX === PRIME_RACE_X_MAX ? ' is-active' : ''}`} onClick={() => setExactX(PRIME_RACE_X_MAX)}>上限 x=100,000</button>
              <button type="button" className="p3-chip-btn is-sm is-reset" onClick={handleReset}>既定（q=4, x=1,000）</button>
            </div>
          </div>

          <p className="p3-help-note">
            手元視野は <MathInline tex="x\pm 200" />（端では幅 400 を保つよう調整）で正確な右連続階段を描きます。全域視野は全域を{PRIME_RACE_GLOBAL_BUCKETS}区間に分けて各区間の先頭・最小・最大・末尾を時系列順で表示します（最初の逆転を印で示し、正確な位置は手元表示で確認）。
          </p>
        </div>

        <div className="p3-card">
          <div className="p3-subhead">
            <span>計数と指標和の読取（<MathInline tex={`q=${q},\\; x=${xTex}`} />）</span>
            <span className={`p3-kind-tag ${snap.delta < 0 ? 'is-warn' : snap.delta === 0 ? 'is-amber' : 'is-exact'}`}>
              {snap.delta < 0 ? 'Δ < 0（逆転）' : snap.delta === 0 ? 'Δ = 0' : 'Δ > 0'}
            </span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">非主実指標 <MathInline tex="\chi" />（<MathInline tex="\chi(-1)=-1" />）</dt>
              <dd className="pr-math-flow">
                <MathInline tex={`\\chi(${leadClass})=-1,`} />
                <MathInline tex="\chi(1)=+1," />
                <MathInline tex={`\\chi(${excludedPrime})=0`} />
              </dd>
              <dd className="p3-readout-sub">
                素数 <MathInline tex={`p\\mid ${q}`} />（<MathInline tex={`p=${excludedPrime}`} />）は <MathInline tex="P_-" />・<MathInline tex="P_+" /> のどちらにも数えません。
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">両陣営の素数個数</dt>
              <dd className="pr-math-flow is-primary">
                <MathInline tex={`P_-(${xTex})`} />
                <MathInline tex={`=\\pi(${xTex};${q},${leadClass})`} />
                <MathInline tex={`=${formatIntTex(snap.pMinus)}`} />
              </dd>
              <dd className="pr-math-flow is-rose">
                <MathInline tex={`P_+(${xTex})`} />
                <MathInline tex={`=\\pi(${xTex};${q},1)`} />
                <MathInline tex={`=${formatIntTex(snap.pPlus)}`} />
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">符号付き差 <MathInline tex="\Delta(x)" /></dt>
              <dd className={`pr-math-flow ${snap.delta < 0 ? 'is-warn' : snap.delta > 0 ? 'is-secondary' : ''}`}>
                <MathInline tex={`\\Delta(${xTex})`} />
                <MathInline tex="=P_--P_+" />
                <MathInline tex="=-\sum_{p\le x}\chi(p)" />
                <MathInline tex={`=${formatSignedIntTex(snap.delta)}`} />
              </dd>
              <dd className="p3-readout-sub">
                {snap.delta > 0
                  ? `p ≡ ${leadClass} (mod ${q}) が ${formatInt(snap.delta)} 個リード`
                  : snap.delta < 0
                    ? `p ≡ 1 (mod ${q}) が ${formatInt(-snap.delta)} 個リード（逆転）`
                    : `両陣営が同数（P_− = P_+ = ${formatInt(snap.pMinus)}）`}
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">全素数 <MathInline tex="\pi(x)" /> との照合（篩の真値）</dt>
              <dd className="pr-math-flow">
                <MathInline tex={`\\pi(${xTex})`} />
                <MathInline tex={`=${formatIntTex(snap.pMinus)}`} />
                <MathInline tex={`+${formatIntTex(snap.pPlus)}`} />
                <MathInline tex={`+${formatIntTex(snap.pExcluded)}`} />
                <MathInline tex={`=${formatIntTex(snap.piTotal)}`} />
              </dd>
              <dd className="p3-readout-sub">
                除外素数（<MathInline tex={`p\\mid ${q}`} />）：{snap.pExcluded} 個（
                {snap.pExcluded > 0 ? `p = ${excludedPrime}` : `該当なし、${excludedPrime} > x`}
                ）・検算{snap.countsMatchTotal ? '一致' : '不一致'}（表示範囲 <MathInline tex="2\le x\le 100{,}000" />）
              </dd>
            </div>
          </dl>

          <div className="p3-insight-box is-amber">
            <strong>範囲 2 ≤ x ≤ 100,000 の観察（q = {q}）：</strong>
            {table.firstNegativeX !== null ? (
              <>
                最初の <MathInline tex="\Delta(x)<0" /> は <MathInline tex={`x=${formatIntTex(table.firstNegativeX)}`} />（
                <MathInline tex={`P_-=${formatIntTex(table.pMinus[table.firstNegativeX])},`} />{' '}
                <MathInline tex={`P_+=${formatIntTex(table.pPlus[table.firstNegativeX])},`} />{' '}
                <MathInline tex={`\\Delta=${formatSignedIntTex(table.delta[table.firstNegativeX])}`} />）。範囲内最小は{' '}
                <MathInline tex={`\\Delta=${formatSignedIntTex(table.minDelta)}`} />（<MathInline tex={`x=${formatIntTex(table.minDeltaX)}`} />）、
                <MathInline tex="\Delta<0" /> の整数は {formatInt(table.negativeCount)} 個です。
              </>
            ) : (
              <>
                <MathInline tex="x\le 100{,}000" /> では <MathInline tex="\Delta(x)<0" /> は一度も現れません（範囲内最小{' '}
                <MathInline tex={`\\Delta=${formatSignedIntTex(table.minDelta)}`} />、<MathInline tex={`x=${formatIntTex(table.minDeltaX)}`} />
                ）。ただし有限範囲の観察から無限先の符号は結論できません。
              </>
            )}
          </div>

          <div className="p3-subhead">
            <span>x = {formatInt(safeX)} 付近の素数（行の素数押下で移動）</span>
            <span className="p3-kind-tag is-approx">前後 {nearbyRows.length} 個</span>
          </div>

          <div className="pr-table-wrap" role="region" aria-label={`x = ${safeX} 付近の素数と剰余類・指標・差の増分`}>
            <table className="pr-table">
              <thead>
                <tr>
                  <th scope="col">素数 p</th>
                  <th scope="col">p mod {q}</th>
                  <th scope="col">χ(p)</th>
                  <th scope="col">Δ増分</th>
                  <th scope="col">累積 Δ(p)</th>
                </tr>
              </thead>
              <tbody>
                {nearbyRows.map((row) => {
                  const rowCls = row.isCurrent ? 'is-current' : row.isFloorPrime ? 'is-floor' : row.isAfterX ? 'is-after' : undefined;
                  const stepCls = row.deltaStep > 0 ? 'pr-cell-pos' : row.deltaStep < 0 ? 'pr-cell-neg' : 'pr-cell-zero';
                  return (
                    <tr key={row.p} className={rowCls}>
                      <td>
                        <button type="button" className="pr-row-btn" onClick={() => setExactX(row.p)} aria-label={`x を素数 ${row.p} へ移動`}>
                          {formatInt(row.p)}
                        </button>
                        {row.isCurrent ? <span className="pr-mark-tag">現在</span> : null}
                        {row.isFloorPrime ? <span className="pr-mark-tag">直前</span> : null}
                      </td>
                      <td>{row.isExcluded ? `${row.residue} (p|${q})` : row.residue}</td>
                      <td>{formatSignedInt(row.chi)}</td>
                      <td className={stepCls}>{formatSignedInt(row.deltaStep)}</td>
                      <td className={row.deltaAfter < 0 ? 'pr-cell-warn' : undefined}>{formatSignedInt(row.deltaAfter)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
