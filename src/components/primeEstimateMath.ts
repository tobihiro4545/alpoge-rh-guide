/**
 * 第III部（第25章・第26章）対話型図解 共通数値計算モジュール
 *
 * - fig-25-01（RiemannRFigure）と fig-26-02（PrimeErrorFigure）で
 *   x ≤ 10^6 の素数篩・π(x)・ψ(x) テーブルを共有し、初回参照時に遅延初期化する。
 * - li(x)（小文字・コーシー主値、x > 1）、2項近似 li(x) − (1/2)li(√x)（x > 1）、
 *   リーマンのグラム級数 R(x)（x > 0 で定義、R(1) = 1）はすべて 45 項打切りで評価する。
 */

import { clamp } from './PartThreePlot';

export const MAX_SIEVE_X = 1_000_000;
export const SERIES_TERMS = 45;

/** オイラー・マスケローニ定数 γ_E */
export const EULER_GAMMA = 0.5772156649015329;

const LN10 = Math.LN10;
const LOG10_E = Math.LOG10E;

/**
 * ζ(2) から ζ(46) までの 45 項数表（添字 k-1 が ζ(k+1) に対応）。
 * Euler–Maclaurin の和公式で再計算した定数であり、45 項の数値表示は丸めと打切りを含む。
 */
export const ZETA_K_PLUS_1: readonly number[] = [
  1.6449340668482264,
  1.2020569031595942,
  1.0823232337111381,
  1.03692775514337,
  1.0173430619844492,
  1.008349277381923,
  1.0040773561979444,
  1.0020083928260821,
  1.000994575127818,
  1.0004941886041194,
  1.000246086553308,
  1.0001227133475785,
  1.0000612481350588,
  1.000030588236307,
  1.0000152822594086,
  1.0000076371976379,
  1.000003817293265,
  1.0000019082127165,
  1.0000009539620338,
  1.0000004769329869,
  1.0000002384505027,
  1.000000119219926,
  1.000000059608189,
  1.0000000298035034,
  1.0000000149015549,
  1.0000000074507118,
  1.000000003725334,
  1.0000000018626598,
  1.0000000009313275,
  1.0000000004656628,
  1.000000000232831,
  1.0000000001164155,
  1.0000000000582077,
  1.0000000000291038,
  1.000000000014552,
  1.000000000007276,
  1.000000000003638,
  1.000000000001819,
  1.0000000000009095,
  1.0000000000004547,
  1.0000000000002274,
  1.0000000000001137,
  1.0000000000000568,
  1.0000000000000284,
  1.0000000000000142
];

/* ============================================================================
 * 遅延初期化される素数・素数冪テーブル（x ≤ 10^6）
 * ============================================================================ */

export interface PrimeTableData {
  readonly limit: number;
  readonly primes: Int32Array;
  readonly thetaPrefix: Float64Array;
  readonly higherPowerVals: Int32Array;
  readonly higherPowerPrefix: Float64Array;
}

let cachedPrimeTable: PrimeTableData | null = null;

function upperBound(arr: Int32Array, target: number): number {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (arr[mid] <= target) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }
  return lo;
}

function buildPrimeTable(limit: number): PrimeTableData {
  const isComposite = new Uint8Array(limit + 1);
  isComposite[0] = 1;
  isComposite[1] = 1;
  const sqrtLimit = Math.floor(Math.sqrt(limit));

  for (let p = 2; p <= sqrtLimit; p += 1) {
    if (isComposite[p] === 0) {
      for (let m = p * p; m <= limit; m += p) {
        isComposite[m] = 1;
      }
    }
  }

  let primeCount = 0;
  for (let n = 2; n <= limit; n += 1) {
    if (isComposite[n] === 0) {
      primeCount += 1;
    }
  }

  const primes = new Int32Array(primeCount);
  const thetaPrefix = new Float64Array(primeCount + 1);
  let idx = 0;
  let thetaSum = 0;
  let thetaComp = 0;

  for (let n = 2; n <= limit; n += 1) {
    if (isComposite[n] === 0) {
      primes[idx] = n;
      const y = Math.log(n) - thetaComp;
      const t = thetaSum + y;
      thetaComp = t - thetaSum - y;
      thetaSum = t;
      idx += 1;
      thetaPrefix[idx] = thetaSum;
    }
  }

  // k ≥ 2 の素数冪 p^k ≤ limit を収集して ψ(x) を厳密評価できるようにする
  const rawPowers: Array<{ readonly n: number; readonly logP: number }> = [];
  for (let i = 0; i < primes.length; i += 1) {
    const p = primes[i];
    if (p > sqrtLimit) break;
    const logP = Math.log(p);
    let pk = p * p;
    while (pk <= limit) {
      rawPowers.push({ n: pk, logP });
      if (pk > Math.floor(limit / p)) break;
      pk *= p;
    }
  }
  rawPowers.sort((a, b) => a.n - b.n);

  const higherPowerVals = new Int32Array(rawPowers.length);
  const higherPowerPrefix = new Float64Array(rawPowers.length + 1);
  let hSum = 0;
  let hComp = 0;
  for (let i = 0; i < rawPowers.length; i += 1) {
    higherPowerVals[i] = rawPowers[i].n;
    const y = rawPowers[i].logP - hComp;
    const t = hSum + y;
    hComp = t - hSum - y;
    hSum = t;
    higherPowerPrefix[i + 1] = hSum;
  }

  return {
    limit,
    primes,
    thetaPrefix,
    higherPowerVals,
    higherPowerPrefix
  };
}

export function getPrimeTable(): PrimeTableData {
  if (cachedPrimeTable === null) {
    cachedPrimeTable = buildPrimeTable(MAX_SIEVE_X);
  }
  return cachedPrimeTable;
}

/** 素数計数関数 π(x)（0 ≤ x ≤ 10^6） */
export function primePi(x: number): number {
  if (x < 2) return 0;
  const table = getPrimeTable();
  const n = Math.floor(clamp(x, 0, table.limit));
  return upperBound(table.primes, n);
}

/** チェビシェフの第2関数 ψ(x) = Σ_{p^k ≤ x} log p（0 ≤ x ≤ 10^6） */
export function chebyshevPsi(x: number): number {
  if (x < 2) return 0;
  const table = getPrimeTable();
  const n = Math.floor(clamp(x, 0, table.limit));
  const pIdx = upperBound(table.primes, n);
  const hIdx = upperBound(table.higherPowerVals, n);
  return table.thetaPrefix[pIdx] + table.higherPowerPrefix[hIdx];
}

/** 開半閉区間 (lo, hi] に含まれる素数列を返す */
export function getPrimesInHalfOpen(lo: number, hi: number): number[] {
  const table = getPrimeTable();
  const loInt = Math.floor(clamp(lo, 0, table.limit));
  const hiInt = Math.floor(clamp(hi, 0, table.limit));
  if (hiInt <= loInt) return [];
  const start = upperBound(table.primes, loInt);
  const end = upperBound(table.primes, hiInt);
  const out: number[] = [];
  for (let i = start; i < end; i += 1) {
    out.push(table.primes[i]);
  }
  return out;
}

/* ============================================================================
 * 対数積分 li(x)（小文字・主値）、2項近似、リーマン R(x)（すべて 45 項）
 * ============================================================================ */

/**
 * 対数積分 li(x)（コーシー主値）を指数積分 Ei(log x) の級数展開 45 項で評価する（x > 1）。
 * li(x) = γ_E + log(log x) + Σ_{k=1}^{45} (log x)^k / (k · k!)
 */
export function liPrincipalValue(x: number): number {
  if (x <= 1) return Number.NaN;
  const u = Math.log(x);
  let term = 1;
  let sum = EULER_GAMMA + Math.log(u);
  for (let k = 1; k <= SERIES_TERMS; k += 1) {
    term = (term * u) / k;
    sum += term / k;
  }
  return sum;
}

/**
 * 有限反転の 2 項近似 li(x) − (1/2) li(√x)（各 li は 45 項・主値）
 */
export function liTwoTermApprox(x: number): number {
  if (x <= 1) return Number.NaN;
  return liPrincipalValue(x) - 0.5 * liPrincipalValue(Math.sqrt(x));
}

/**
 * リーマンの近似関数 R(x) をグラム級数 45 項で評価する（x > 0 で定義、R(1) = 1）。
 * R(x) = 1 + Σ_{k=1}^{45} (log x)^k / (k · k! · ζ(k+1))
 */
export function riemannR(x: number): number {
  if (x <= 0) return Number.NaN;
  const u = Math.log(x);
  let term = 1;
  let sum = 1;
  for (let k = 1; k <= SERIES_TERMS; k += 1) {
    term = (term * u) / k;
    sum += term / (k * ZETA_K_PLUS_1[k - 1]);
  }
  return sum;
}

/* ============================================================================
 * fig-26-01：非負三角多項式と古典的無零点領域の数値模型
 * ============================================================================ */

export const FEJER_ORDER = 20;
export const FEJER_MAX_RATIO = 1.9; // 2 * (1 - 1 / 20)

export interface CosinePolyComponents {
  readonly c0: number;
  readonly c1: number;
  readonly firstHarmonic: number;
  readonly higherHarmonics: number;
  readonly constantPlusHigher: number;
  readonly total: number;
}

/** メルテンス標準多項式 P(θ) = 3 + 4 cos θ + cos 2θ */
export function evalMertensPoly(theta: number): CosinePolyComponents {
  const c0 = 3;
  const c1 = 4;
  const firstHarmonic = 4 * Math.cos(theta);
  const higherHarmonics = Math.cos(2 * theta);
  const constantPlusHigher = c0 + higherHarmonics;
  return {
    c0,
    c1,
    firstHarmonic,
    higherHarmonics,
    constantPlusHigher,
    total: constantPlusHigher + firstHarmonic
  };
}

/**
 * フェイェール核型非負多項式
 * P_r(θ) = (r / 1.9) F_20(θ) + (1 − r / 1.9)（r ∈ [1.0, 1.9], c_0 = 1, c_1 = r）
 * F_20(θ) = 1 + 2 Σ_{k=1}^{19} (1 − k / 20) cos(kθ) ≥ 0
 */
export function evalFejerPoly(theta: number, ratio: number): CosinePolyComponents {
  const r = clamp(ratio, 1.0, FEJER_MAX_RATIO);
  const weight = r / FEJER_MAX_RATIO;
  const c0 = 1;
  const c1 = r;
  const firstHarmonic = r * Math.cos(theta);
  let higherSum = 0;
  for (let k = 2; k < FEJER_ORDER; k += 1) {
    higherSum += 2 * (1 - k / FEJER_ORDER) * Math.cos(k * theta);
  }
  const higherHarmonics = weight * higherSum;
  const constantPlusHigher = c0 + higherHarmonics;
  return {
    c0,
    c1,
    firstHarmonic,
    higherHarmonics,
    constantPlusHigher,
    total: constantPlusHigher + firstHarmonic
  };
}

export interface ZeroFreeModelResult {
  readonly c0: number;
  readonly c1: number;
  readonly cP: number;
  readonly logHeight: number;
  readonly dConst: number;
  readonly boundaryBeta: number;
  readonly isDegenerateRatio: boolean;
  readonly uniformSigma: number | null;
  readonly valueAtUniformSigma: number | null;
  readonly infimumOverSigmaGt1: number;
  readonly argminSigmaForBeta: number | null;
  readonly isModelExcluded: boolean;
}

/**
 * 数値定数 C_P = c_0、L = log(γ + 2) を仮置きした古典的無零点模型
 * 0 ≤ Φ(σ) := c_0 / (σ − 1) − c_1 / (σ − β) + C_P L
 */
export function evalZeroFreeModel(
  c0: number,
  c1: number,
  beta: number,
  gamma: number
): ZeroFreeModelResult {
  const cP = c0;
  const logHeight = Math.log(Math.max(0, gamma) + 2);
  const sqrtC0 = Math.sqrt(c0);
  const sqrtC1 = Math.sqrt(c1);
  const diffSqrt = Math.max(0, sqrtC1 - sqrtC0);
  const isDegenerateRatio = diffSqrt < 1e-12;
  const dConst = isDegenerateRatio ? 0 : (diffSqrt * diffSqrt) / cP;
  const boundaryBeta = 1 - dConst / logHeight;

  const uniformSigma = isDegenerateRatio
    ? null
    : 1 + (sqrtC0 * sqrtC1 - c0) / (cP * logHeight);
  const valueAtUniformSigma =
    uniformSigma === null
      ? null
      : c0 / (uniformSigma - 1) - c1 / (uniformSigma - beta) + cP * logHeight;

  const delta = Math.max(1e-9, 1 - beta);
  const infimumOverSigmaGt1 = isDegenerateRatio
    ? cP * logHeight
    : cP * logHeight - (diffSqrt * diffSqrt) / delta;
  const argminSigmaForBeta = isDegenerateRatio
    ? null
    : 1 + (sqrtC0 / diffSqrt) * delta;

  return {
    c0,
    c1,
    cP,
    logHeight,
    dConst,
    boundaryBeta,
    isDegenerateRatio,
    uniformSigma,
    valueAtUniformSigma,
    infimumOverSigmaGt1,
    argminSigmaForBeta,
    isModelExcluded: !isDegenerateRatio && infimumOverSigmaGt1 < 0
  };
}

/* ============================================================================
 * fig-26-02：漸近誤差オーダー（数値例）の対数評価
 * ============================================================================ */

/** 漸近オーダー比較用の定数例（実際の上界を保証するものではない） */
export const ERROR_EXAMPLE_C_CLASSICAL = 0.3;
export const ERROR_EXAMPLE_C_VK = 0.3;
/** 右パネルの古典的無零点境界模式図 1 − c_0 / log(t + 2) の例示定数 */
export const SCHEMATIC_ZERO_FREE_C0 = 0.25;

export type PrimeErrorMode = 'psi_rel' | 'pi_abs';

export interface ErrorOrderLog10Set {
  readonly classical: number;
  readonly vk: number;
  readonly quasiRH: number;
  readonly rh: number;
}

/**
 * log10(x) = u（x ≥ 10）における各漸近オーダー数値例の常用対数を返す。
 * 非自明零点の実部の上限 Θ = sup Re(ρ)（固定値）に対する任意の固定実数 Θ₀ ∈ [1/2, 1) の仮定 Θ ≤ Θ₀（定理 26.3）を用いる。
 * - psi_rel：無条件 exp(−c√log x), exp(−c'(log x)^{3/5}(log log x)^{-1/5})、条件付き x^{Θ₀−1} (log x)^2
 * - pi_abs ：無条件は上式の x 倍、条件付きは x^{Θ₀} log x
 */
export function evalErrorOrdersLog10(
  log10X: number,
  theta0: number,
  mode: PrimeErrorMode
): ErrorOrderLog10Set {
  const lnX = Math.max(LN10, log10X * LN10);
  const lnLnX = Math.log(lnX);
  const log10LnX = Math.log10(lnX);

  const classicalRelLog10 = -ERROR_EXAMPLE_C_CLASSICAL * Math.sqrt(lnX) * LOG10_E;
  const vkExponent = Math.pow(lnX, 0.6) * Math.pow(lnLnX, -0.2);
  const vkRelLog10 = -ERROR_EXAMPLE_C_VK * vkExponent * LOG10_E;

  if (mode === 'psi_rel') {
    return {
      classical: classicalRelLog10,
      vk: vkRelLog10,
      quasiRH: (theta0 - 1) * log10X + 2 * log10LnX,
      rh: -0.5 * log10X + 2 * log10LnX
    };
  }

  return {
    classical: log10X + classicalRelLog10,
    vk: log10X + vkRelLog10,
    quasiRH: theta0 * log10X + log10LnX,
    rh: 0.5 * log10X + log10LnX
  };
}

export interface EmpiricalErrorSample {
  readonly x: number;
  readonly log10X: number;
  readonly absValue: number;
  readonly log10Value: number;
}

/**
 * x ≤ min(maxX, 10^6) の範囲で対数等間隔の整数標本点を生成し、
 * 実測誤差（誤差 0 の対数評価は回避）を返す。
 */
export function sampleEmpiricalErrors(
  minLog10X: number,
  maxLog10X: number,
  mode: PrimeErrorMode,
  count = 38
): { readonly samples: readonly EmpiricalErrorSample[]; readonly skippedZeroCount: number } {
  const hiLog = Math.min(maxLog10X, 6);
  const loLog = Math.max(1, minLog10X);
  if (hiLog < loLog) {
    return { samples: [], skippedZeroCount: 0 };
  }

  const seen = new Set<number>();
  const xs: number[] = [];
  const steps = Math.max(2, count);
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const lx = loLog + (hiLog - loLog) * t;
    const xInt = clamp(Math.round(Math.pow(10, lx)), 10, MAX_SIEVE_X);
    if (!seen.has(xInt)) {
      seen.add(xInt);
      xs.push(xInt);
    }
  }

  const samples: EmpiricalErrorSample[] = [];
  let skippedZeroCount = 0;
  for (const x of xs) {
    const absVal =
      mode === 'psi_rel'
        ? Math.abs(chebyshevPsi(x) - x) / x
        : Math.abs(primePi(x) - liPrincipalValue(x));
    if (!Number.isFinite(absVal) || absVal <= 1e-15) {
      skippedZeroCount += 1;
      continue;
    }
    samples.push({
      x,
      log10X: Math.log10(x),
      absValue: absVal,
      log10Value: Math.log10(absVal)
    });
  }

  return { samples, skippedZeroCount };
}

/* ============================================================================
 * 共通プロット補助（目盛り・フォーマット）
 * ============================================================================ */

export function niceCeiling(v: number, minVal = 1): number {
  const safe = Math.max(minVal, v);
  const exp = Math.pow(10, Math.floor(Math.log10(safe)));
  const frac = safe / exp;
  if (frac <= 1.0) return 1.0 * exp;
  if (frac <= 1.25) return 1.25 * exp;
  if (frac <= 1.5) return 1.5 * exp;
  if (frac <= 2.0) return 2.0 * exp;
  if (frac <= 2.5) return 2.5 * exp;
  if (frac <= 3.0) return 3.0 * exp;
  if (frac <= 4.0) return 4.0 * exp;
  if (frac <= 5.0) return 5.0 * exp;
  if (frac <= 6.0) return 6.0 * exp;
  if (frac <= 8.0) return 8.0 * exp;
  return 10.0 * exp;
}

export function makeLinearTicks(lo: number, hi: number, count = 4): number[] {
  const step = (hi - lo) / count;
  const out: number[] = [];
  for (let i = 0; i <= count; i += 1) {
    const v = lo + step * i;
    out.push(Math.abs(v) < 1e-10 ? 0 : Number(v.toFixed(6)));
  }
  return out;
}

export function formatInteger(n: number): string {
  return Math.round(n).toLocaleString('en-US');
}
