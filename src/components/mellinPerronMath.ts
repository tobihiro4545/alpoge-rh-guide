/**
 * 第IV部・第V部（第23章 図23.1・第26章 図26.1）共通数値計算モジュール
 *
 * - Gauss-Legendre 求積則（64点：軟化子CDF・メリン変換／14〜16点：打ち切りペロン積分）
 * - von Mangoldt 関数 Λ(n) とチェビシェフ階段 ψ(x), ψ₀(x)
 * - 対称 C^∞ バンプ軟化子 ρ_ε と平滑化チェビシェフ関数 ψ_ε(x)、メリン核 κ̃_ε(s), w̃_ε(s)
 * - Euler-Maclaurin（N=120, B₂〜B₁₈）による ζ(s), ζ'(s) 評価と
 *   打ち切りペロン積分 P_T(x) の直接数値求積および定理 26.1(1) 理論上界の近似評価
 */

export interface GaussLegendreRule {
  readonly nodes: Float64Array;
  readonly weights: Float64Array;
}

export interface PrimePowerEntry {
  readonly n: number;
  readonly lambda: number;
  readonly psiBefore: number;
  readonly psiMid: number;
  readonly psiAfter: number;
}

export interface ChebyshevTable {
  readonly maxN: number;
  readonly lambda: Float64Array;
  readonly psi: Float64Array;
  readonly primePowers: readonly PrimePowerEntry[];
}

export interface ComplexValue {
  readonly re: number;
  readonly im: number;
  readonly abs: number;
}

export interface PerronQuadratureTable {
  readonly c: number;
  readonly tNodes: Float64Array;
  readonly coeffRe: Float64Array;
  readonly coeffIm: Float64Array;
  readonly countByT5: Int32Array;
}

export interface PerronConvergenceSeries {
  readonly x: number;
  readonly psiMid: number;
  readonly tValues: readonly number[];
  readonly pValues: readonly number[];
  readonly absErrors: readonly number[];
}

export interface PerronBoundBreakdown {
  readonly finiteSum: number;
  readonly atXTerm: number;
  readonly tailBound: number;
  readonly total: number;
}

export const PERRON_T_MIN = 5;
export const PERRON_T_MAX = 250;
export const PERRON_T_STEP = 5;
export const PERRON_BOUND_N = 128;

/* ============================================================================
 * 1. Gauss-Legendre 求積則（[-1, 1] 上、キャッシュ付き）
 * ============================================================================ */

const GL_CACHE = new Map<number, GaussLegendreRule>();

export function getGaussLegendreRule(order: number): GaussLegendreRule {
  const cached = GL_CACHE.get(order);
  if (cached) return cached;

  const n = Math.max(1, Math.floor(order));
  const nodes = new Float64Array(n);
  const weights = new Float64Array(n);
  const half = Math.floor((n + 1) / 2);

  for (let i = 0; i < half; i += 1) {
    let z = Math.cos((Math.PI * (i + 0.75)) / (n + 0.5));
    let pp = 1;
    for (let iter = 0; iter < 32; iter += 1) {
      let p1 = 1;
      let p2 = 0;
      for (let j = 1; j <= n; j += 1) {
        const p3 = p2;
        p2 = p1;
        p1 = ((2 * j - 1) * z * p2 - (j - 1) * p3) / j;
      }
      pp = (n * (z * p1 - p2)) / (z * z - 1);
      const dz = p1 / pp;
      z -= dz;
      if (Math.abs(dz) <= 1e-15) break;
    }
    const w = 2 / ((1 - z * z) * pp * pp);
    nodes[i] = -z;
    nodes[n - 1 - i] = z;
    weights[i] = w;
    weights[n - 1 - i] = w;
  }

  const rule: GaussLegendreRule = { nodes, weights };
  GL_CACHE.set(order, rule);
  return rule;
}

const GL64 = getGaussLegendreRule(64);
const GL16 = getGaussLegendreRule(16);
const GL14 = getGaussLegendreRule(14);

/* ============================================================================
 * 2. von Mangoldt 関数・チェビシェフ関数 ψ(x), ψ₀(x) と階段プロット生成
 * ============================================================================ */

export function buildChebyshevTable(maxN: number): ChebyshevTable {
  const limit = Math.max(2, Math.floor(maxN));
  const lambda = new Float64Array(limit + 1);
  const psi = new Float64Array(limit + 1);
  const primePowers: PrimePowerEntry[] = [];

  let running = 0;
  for (let n = 2; n <= limit; n += 1) {
    let m = n;
    let factor = 0;
    for (let p = 2; p * p <= m; p += 1) {
      if (m % p === 0) {
        factor = p;
        while (m % p === 0) {
          m = Math.floor(m / p);
        }
        break;
      }
    }
    if (factor === 0) {
      factor = n;
      m = 1;
    }
    if (m === 1) {
      const lam = Math.log(factor);
      const psiBefore = running;
      running += lam;
      lambda[n] = lam;
      primePowers.push({
        n,
        lambda: lam,
        psiBefore,
        psiMid: psiBefore + 0.5 * lam,
        psiAfter: running
      });
    }
    psi[n] = running;
  }

  return { maxN: limit, lambda, psi, primePowers };
}

export const SHARED_CHEBYSHEV_TABLE = buildChebyshevTable(220);

export function evaluatePsiRight(x: number, table: ChebyshevTable = SHARED_CHEBYSHEV_TABLE): number {
  if (x < 2) return 0;
  const idx = Math.min(table.maxN, Math.floor(x + 1e-12));
  return table.psi[idx];
}

export function evaluatePsiMid(x: number, table: ChebyshevTable = SHARED_CHEBYSHEV_TABLE): number {
  if (x < 2 - 1e-12) return 0;
  const nearest = Math.round(x);
  if (nearest >= 2 && nearest <= table.maxN && Math.abs(x - nearest) <= 1e-12) {
    const lam = table.lambda[nearest];
    if (lam > 0) {
      return table.psi[nearest - 1] + 0.5 * lam;
    }
  }
  return evaluatePsiRight(x, table);
}

export function getPrimePowersInRange(
  xMin: number,
  xMax: number,
  table: ChebyshevTable = SHARED_CHEBYSHEV_TABLE
): PrimePowerEntry[] {
  const out: PrimePowerEntry[] = [];
  for (let i = 0; i < table.primePowers.length; i += 1) {
    const entry = table.primePowers[i];
    if (entry.n > xMax + 1e-12) break;
    if (entry.n >= xMin - 1e-12) {
      out.push(entry);
    }
  }
  return out;
}

/**
 * 区間 [xMin, xMax] 上の階段関数 ψ(x) の折れ線点列を構築する。
 * 端点 xMin, xMax が素数冪（例：x = 2 や x = 16）の場合も垂直跳びを含める。
 */
export function buildPsiStaircasePoints(
  xMin: number,
  xMax: number,
  table: ChebyshevTable = SHARED_CHEBYSHEV_TABLE
): Array<readonly [number, number]> {
  const pts: Array<readonly [number, number]> = [];
  const startIdx = Math.max(0, Math.min(table.maxN, Math.ceil(xMin - 1e-12) - 1));
  let curY = table.psi[startIdx];
  pts.push([xMin, curY]);

  for (let i = 0; i < table.primePowers.length; i += 1) {
    const entry = table.primePowers[i];
    if (entry.n < xMin - 1e-12) continue;
    if (entry.n > xMax + 1e-12) break;
    if (entry.n > xMin + 1e-12) {
      pts.push([entry.n, curY]);
    }
    curY = entry.psiAfter;
    pts.push([entry.n, curY]);
  }

  if (pts[pts.length - 1][0] < xMax - 1e-12) {
    pts.push([xMax, curY]);
  }
  return pts;
}

export function safeLog10(value: number, floor = -8): number {
  if (!Number.isFinite(value) || value <= 0) return floor;
  const lg = Math.log10(value);
  return lg < floor ? floor : lg;
}

/* ============================================================================
 * 3. 図 23.1：バンプ軟化子 ρ_ε・平滑化 ψ_ε(x)・メリン像 κ̃_ε(s), w̃_ε(s)
 * ============================================================================ */

export function bumpBeta(u: number): number {
  const d = 1 - u * u;
  if (d <= 0) return 0;
  const inv = 1 / d;
  if (inv > 700) return 0;
  return Math.exp(-inv);
}

function computeBumpNorm(): number {
  let sum = 0;
  for (let j = 0; j < GL64.nodes.length; j += 1) {
    sum += GL64.weights[j] * bumpBeta(GL64.nodes[j]);
  }
  return sum;
}

export const BUMP_NORM_CONST = computeBumpNorm();

const GL64_RHO_WEIGHTS = (() => {
  const arr = new Float64Array(GL64.nodes.length);
  for (let j = 0; j < GL64.nodes.length; j += 1) {
    arr[j] = (GL64.weights[j] * bumpBeta(GL64.nodes[j])) / BUMP_NORM_CONST;
  }
  return arr;
})();

/**
 * 対称バンプ軟化子 ρ(v) = β(v)/I_β の累積分布関数 Φ(z) = ∫_{-1}^{z} ρ(v) dv を
 * 64 点 Gauss-Legendre 求積法と偶対称性 Φ(z) = 1 − Φ(−z) で評価する。
 */
export function mollifierCdf(z: number): number {
  if (z <= -1) return 0;
  if (z >= 1) return 1;
  if (z === 0) return 0.5;
  if (z > 0) return 1 - mollifierCdf(-z);

  // z ∈ (-1, 0): [-1, 1] → [-1, z] へ変数変換して 64 点 GL 求積
  const halfLen = 0.5 * (z + 1);
  const mid = 0.5 * (z - 1);
  let acc = 0;
  for (let j = 0; j < GL64.nodes.length; j += 1) {
    const v = halfLen * GL64.nodes[j] + mid;
    acc += GL64.weights[j] * bumpBeta(v);
  }
  const val = (halfLen * acc) / BUMP_NORM_CONST;
  return val < 0 ? 0 : val > 0.5 ? 0.5 : val;
}

/**
 * 平滑化チェビシェフ関数 ψ_ε(x) = ∑_{n ≤ x e^ε} Λ(n) Φ(log(x/n) / ε) を評価する。
 */
export function evaluateSmoothedPsi(
  x: number,
  eps: number,
  table: ChebyshevTable = SHARED_CHEBYSHEV_TABLE
): number {
  if (x <= 0 || eps <= 0) return 0;
  const upper = x * Math.exp(eps);
  if (upper < 2) return 0;
  const lower = x * Math.exp(-eps);
  const invEps = 1 / eps;

  let total = 0;
  for (let i = 0; i < table.primePowers.length; i += 1) {
    const entry = table.primePowers[i];
    if (entry.n > upper) break;
    if (entry.n <= lower) {
      total += entry.lambda;
    } else {
      const z = Math.log(x / entry.n) * invEps;
      total += entry.lambda * mollifierCdf(z);
    }
  }
  return total;
}

/**
 * ε が最小値（0.005）のときも各素数冪ジャンプ p^k の遷移帯 [p^k e^{-ε}, p^k e^{ε}] を
 * 滑らかに解像できるよう、基本等間隔点にジャンプ近傍の密な標本点を合成する。
 */
export function buildMellinSampleGrid(
  xMin: number,
  xMax: number,
  eps: number,
  focusX: number,
  table: ChebyshevTable = SHARED_CHEBYSHEV_TABLE
): number[] {
  const raw: number[] = [];
  const baseCount = 260;
  for (let i = 0; i <= baseCount; i += 1) {
    raw.push(xMin + ((xMax - xMin) * i) / baseCount);
  }

  const localOffsets = [-1, -0.78, -0.56, -0.36, -0.18, 0, 0.18, 0.36, 0.56, 0.78, 1];
  const minCandidate = xMin * Math.exp(-eps);
  const maxCandidate = xMax * Math.exp(eps);

  for (let i = 0; i < table.primePowers.length; i += 1) {
    const q = table.primePowers[i].n;
    if (q > maxCandidate) break;
    if (q < minCandidate) continue;
    for (let k = 0; k < localOffsets.length; k += 1) {
      const x = q * Math.exp(localOffsets[k] * eps);
      if (x >= xMin && x <= xMax) {
        raw.push(x);
      }
    }
  }

  const focusCandidates = [focusX * Math.exp(-eps), focusX, focusX * Math.exp(eps)];
  for (const fx of focusCandidates) {
    if (fx >= xMin && fx <= xMax) raw.push(fx);
  }

  raw.sort((a, b) => a - b);
  const unique: number[] = [];
  for (let i = 0; i < raw.length; i += 1) {
    const v = raw[i];
    if (unique.length === 0 || v - unique[unique.length - 1] > 1e-9) {
      unique.push(v);
    }
  }
  return unique;
}

/**
 * 1/s を掛ける前の軟化子メリン像 κ̃_ε(c + it) = ∫_{-ε}^{ε} ρ_ε(u) e^{(c+it)u} du
 * = ∫_{-1}^{1} ρ(v) e^{ε(c+it)v} dv を 64 点 GL 求積で評価する。
 */
export function evaluateKappaTilde(c: number, t: number, eps: number): ComplexValue {
  const ec = eps * c;
  const et = eps * t;
  let re = 0;
  let im = 0;
  for (let j = 0; j < GL64.nodes.length; j += 1) {
    const v = GL64.nodes[j];
    const w = GL64_RHO_WEIGHTS[j] * Math.exp(ec * v);
    const phase = et * v;
    re += w * Math.cos(phase);
    im += w * Math.sin(phase);
  }
  return { re, im, abs: Math.hypot(re, im) };
}

/**
 * 平滑化切断重みのメリン核 w̃_ε(c + it) = κ̃_ε(c + it) / (c + it) を評価する。
 */
export function evaluateMellinWeight(c: number, t: number, eps: number): ComplexValue {
  const kappa = evaluateKappaTilde(c, t, eps);
  const norm2 = c * c + t * t;
  if (norm2 <= 0) return { re: 0, im: 0, abs: 0 };
  const re = (kappa.re * c + kappa.im * t) / norm2;
  const im = (kappa.im * c - kappa.re * t) / norm2;
  return { re, im, abs: kappa.abs / Math.sqrt(norm2) };
}

export function rawPerronKernelAbs(c: number, t: number): number {
  const mag = Math.hypot(c, t);
  return mag > 0 ? 1 / mag : 0;
}

/* ============================================================================
 * 4. 図 26.1：Euler-Maclaurin による ζ, ζ' 評価と打ち切りペロン積分の直接求積
 * ============================================================================ */

const EM_N = 120;
const EM_LOG_N = Math.log(EM_N);
const EM_INV_N = 1 / EM_N;

const LOG_INT_TABLE = (() => {
  const arr = new Float64Array(EM_N + 1);
  for (let n = 2; n <= EM_N; n += 1) {
    arr[n] = Math.log(n);
  }
  return arr;
})();

/** B_{2k} / (2k)! （k = 1..9 すなわち B₂ 〜 B₁₈） */
const BERNOULLI_OVER_FACT: readonly number[] = [
  1 / 12,
  -1 / 720,
  1 / 30240,
  -1 / 1209600,
  5 / (66 * 3628800),
  -691 / (2730 * 479001600),
  7 / (6 * 87178291200),
  -3617 / (510 * 20922789888000),
  43867 / (798 * 6402373705728000)
];

/**
 * Euler-Maclaurin 公式（N = 120, B₂〜B₁₈）とその解析微分により
 * s = c + it（c > 1, |t| ≤ 250）における ζ(s) および ζ'(s) を高精度評価する。
 */
function evaluateZetaAndDerivEM(
  c: number,
  t: number,
  nPowMinusC: Float64Array,
  nPowMinusCLog: Float64Array
): { zRe: number; zIm: number; zpRe: number; zpIm: number } {
  // n = 1 項（1^{-s} = 1, 微分 = 0）
  let zRe = 1;
  let zIm = 0;
  let zpRe = 0;
  let zpIm = 0;

  // n = 2 .. N - 1 の有限和
  for (let n = 2; n < EM_N; n += 1) {
    const theta = t * LOG_INT_TABLE[n];
    const co = Math.cos(theta);
    const si = Math.sin(theta);
    const mag = nPowMinusC[n];
    const magLog = nPowMinusCLog[n];
    zRe += mag * co;
    zIm -= mag * si;
    zpRe -= magLog * co;
    zpIm += magLog * si;
  }

  // N^{-s} = N^{-c} (cos(t log N) - i sin(t log N))
  const thetaN = t * EM_LOG_N;
  const nPow = nPowMinusC[EM_N];
  const nRe = nPow * Math.cos(thetaN);
  const nIm = -nPow * Math.sin(thetaN);

  // 端点 1/2 N^{-s} とその微分 -(1/2)(log N) N^{-s}
  zRe += 0.5 * nRe;
  zIm += 0.5 * nIm;
  zpRe -= 0.5 * EM_LOG_N * nRe;
  zpIm -= 0.5 * EM_LOG_N * nIm;

  // 極項 g(s) = N^{1-s}/(s - 1) とその微分 -g(s)(log N + 1/(s - 1))
  const sm1Re = c - 1;
  const sm1Im = t;
  const sm1Norm2 = sm1Re * sm1Re + sm1Im * sm1Im;
  const rRe = sm1Re / sm1Norm2;
  const rIm = -sm1Im / sm1Norm2;

  const gRe = EM_N * (nRe * rRe - nIm * rIm);
  const gIm = EM_N * (nRe * rIm + nIm * rRe);
  zRe += gRe;
  zIm += gIm;

  const factorRe = EM_LOG_N + rRe;
  const factorIm = rIm;
  zpRe -= gRe * factorRe - gIm * factorIm;
  zpIm -= gRe * factorIm + gIm * factorRe;

  // ベルヌーイ補正和 ∑_{k=1}^{9} (B_{2k}/(2k)!) N^{-s} U_k(s) と解析微分
  let uRe = c * EM_INV_N;
  let uIm = t * EM_INV_N;
  let upRe = EM_INV_N;
  let upIm = 0;

  let sumBRe = 0;
  let sumBIm = 0;
  let sumBpRe = 0;
  let sumBpIm = 0;

  for (let k = 0; k < BERNOULLI_OVER_FACT.length; k += 1) {
    const bCoeff = BERNOULLI_OVER_FACT[k];
    sumBRe += bCoeff * uRe;
    sumBIm += bCoeff * uIm;
    sumBpRe += bCoeff * (upRe - EM_LOG_N * uRe);
    sumBpIm += bCoeff * (upIm - EM_LOG_N * uIm);

    if (k + 1 < BERNOULLI_OVER_FACT.length) {
      const m1 = 2 * k + 1;
      const f1Re = (c + m1) * EM_INV_N;
      const f1Im = t * EM_INV_N;
      const u1Re = uRe * f1Re - uIm * f1Im;
      const u1Im = uRe * f1Im + uIm * f1Re;
      const up1Re = upRe * f1Re - upIm * f1Im + uRe * EM_INV_N;
      const up1Im = upRe * f1Im + upIm * f1Re + uIm * EM_INV_N;

      const m2 = 2 * k + 2;
      const f2Re = (c + m2) * EM_INV_N;
      const f2Im = t * EM_INV_N;
      uRe = u1Re * f2Re - u1Im * f2Im;
      uIm = u1Re * f2Im + u1Im * f2Re;
      upRe = up1Re * f2Re - up1Im * f2Im + u1Re * EM_INV_N;
      upIm = up1Re * f2Im + up1Im * f2Re + u1Im * EM_INV_N;
    }
  }

  zRe += nRe * sumBRe - nIm * sumBIm;
  zIm += nRe * sumBIm + nIm * sumBRe;
  zpRe += nRe * sumBpRe - nIm * sumBpIm;
  zpIm += nRe * sumBpIm + nIm * sumBpRe;

  return { zRe, zIm, zpRe, zpIm };
}

/** 0〜1 の細分区間境界（c = 1.05 で s = 1 極に近い t ≈ 0 を高精度解像） */
const PERRON_LOW_T_EDGES: readonly number[] = [0, 0.05, 0.1, 0.2, 0.4, 0.7, 1.0];

/**
 * 固定した横座標 c > 1 に対して、t ∈ [0, 250] 上の求積節点と
 * 重み付き複素係数 w_j · ((-ζ'/ζ)(c + it_j) / (c + it_j)) を前計算する。
 */
export function buildPerronQuadratureTable(c: number): PerronQuadratureTable {
  const nPowMinusC = new Float64Array(EM_N + 1);
  const nPowMinusCLog = new Float64Array(EM_N + 1);
  for (let n = 1; n <= EM_N; n += 1) {
    const p = Math.pow(n, -c);
    nPowMinusC[n] = p;
    nPowMinusCLog[n] = p * LOG_INT_TABLE[n];
  }

  const lowSegments = PERRON_LOW_T_EDGES.length - 1;
  const highSegments = PERRON_T_MAX - 1; // [1, 2], ..., [249, 250]
  const totalNodes = lowSegments * GL16.nodes.length + highSegments * GL14.nodes.length;

  const tNodes = new Float64Array(totalNodes);
  const coeffRe = new Float64Array(totalNodes);
  const coeffIm = new Float64Array(totalNodes);
  const countByT5 = new Int32Array(Math.floor(PERRON_T_MAX / PERRON_T_STEP));

  let cursor = 0;

  const fillSegment = (a: number, b: number, rule: GaussLegendreRule) => {
    const half = 0.5 * (b - a);
    const mid = 0.5 * (a + b);
    for (let j = 0; j < rule.nodes.length; j += 1) {
      const t = mid + half * rule.nodes[j];
      const w = half * rule.weights[j];
      const { zRe, zIm, zpRe, zpIm } = evaluateZetaAndDerivEM(c, t, nPowMinusC, nPowMinusCLog);
      const zNorm2 = zRe * zRe + zIm * zIm;
      const qRe = -(zpRe * zRe + zpIm * zIm) / zNorm2;
      const qIm = -(zpIm * zRe - zpRe * zIm) / zNorm2;
      const sNorm2 = c * c + t * t;
      const valRe = (qRe * c + qIm * t) / sNorm2;
      const valIm = (qIm * c - qRe * t) / sNorm2;

      tNodes[cursor] = t;
      coeffRe[cursor] = w * valRe;
      coeffIm[cursor] = w * valIm;
      cursor += 1;
    }
  };

  for (let seg = 0; seg < lowSegments; seg += 1) {
    fillSegment(PERRON_LOW_T_EDGES[seg], PERRON_LOW_T_EDGES[seg + 1], GL16);
  }

  for (let m = 1; m < PERRON_T_MAX; m += 1) {
    fillSegment(m, m + 1, GL14);
    const rightEnd = m + 1;
    if (rightEnd % PERRON_T_STEP === 0) {
      countByT5[rightEnd / PERRON_T_STEP - 1] = cursor;
    }
  }

  return { c, tNodes, coeffRe, coeffIm, countByT5 };
}

function getNodeCountForT(quad: PerronQuadratureTable, T: number): number {
  const stepIdx = Math.max(
    0,
    Math.min(quad.countByT5.length - 1, Math.round(T / PERRON_T_STEP) - 1)
  );
  return quad.countByT5[stepIdx];
}

/**
 * 単一点 x における打ち切りペロン積分 P_T(x) を評価する。
 */
export function evaluatePerronAtPoint(
  quad: PerronQuadratureTable,
  x: number,
  T: number
): number {
  const count = getNodeCountForT(quad, T);
  const logX = Math.log(x);
  const { tNodes, coeffRe, coeffIm } = quad;
  let acc = 0;
  for (let i = 0; i < count; i += 1) {
    const phase = tNodes[i] * logX;
    acc += coeffRe[i] * Math.cos(phase) - coeffIm[i] * Math.sin(phase);
  }
  return (Math.pow(x, quad.c) / Math.PI) * acc;
}

/**
 * 対数等間隔グリッド（既定 1200 点）上で P_T(x) を一括評価する。
 * 各 t 節点ごとに log x の等差ステップに対する回転漸化式（128 ステップごとに再同期）を用い、
 * 高精度かつ高速に描画点列を生成する。
 */
export function evaluatePerronOnLogGrid(
  quad: PerronQuadratureTable,
  xMin: number,
  xMax: number,
  numPoints: number,
  T: number
): { xs: Float64Array; ys: Float64Array } {
  const mCount = Math.max(2, Math.floor(numPoints));
  const logMin = Math.log(xMin);
  const logMax = Math.log(xMax);
  const dLog = (logMax - logMin) / (mCount - 1);

  const xs = new Float64Array(mCount);
  const logXs = new Float64Array(mCount);
  const acc = new Float64Array(mCount);

  for (let m = 0; m < mCount; m += 1) {
    const lx = logMin + m * dLog;
    logXs[m] = lx;
    xs[m] = Math.exp(lx);
  }

  const count = getNodeCountForT(quad, T);
  const { tNodes, coeffRe, coeffIm } = quad;

  for (let i = 0; i < count; i += 1) {
    const t = tNodes[i];
    const a = coeffRe[i];
    const b = coeffIm[i];
    const dPhase = t * dLog;
    const dCos = Math.cos(dPhase);
    const dSin = Math.sin(dPhase);
    let cVal = Math.cos(t * logMin);
    let sVal = Math.sin(t * logMin);

    for (let m = 0; m < mCount; m += 1) {
      if ((m & 127) === 0 && m > 0) {
        const p = t * logXs[m];
        cVal = Math.cos(p);
        sVal = Math.sin(p);
      }
      acc[m] += a * cVal - b * sVal;
      const nextC = cVal * dCos - sVal * dSin;
      const nextS = sVal * dCos + cVal * dSin;
      cVal = nextC;
      sVal = nextS;
    }
  }

  const ys = new Float64Array(mCount);
  const invPi = 1 / Math.PI;
  for (let m = 0; m < mCount; m += 1) {
    ys[m] = Math.exp(quad.c * logXs[m]) * invPi * acc[m];
  }

  return { xs, ys };
}

/**
 * 固定点 x について、T = 5, 10, ..., 250 に対する P_T(x) と実誤差 |P_T(x) − ψ₀(x)| を
 * 5 刻み累積和の 1 パスで算出する。
 */
export function buildPerronConvergenceSeries(
  quad: PerronQuadratureTable,
  x: number,
  table: ChebyshevTable = SHARED_CHEBYSHEV_TABLE
): PerronConvergenceSeries {
  const psiMid = evaluatePsiMid(x, table);
  const logX = Math.log(x);
  const scale = Math.pow(x, quad.c) / Math.PI;
  const { tNodes, coeffRe, coeffIm, countByT5 } = quad;

  const tValues: number[] = [];
  const pValues: number[] = [];
  const absErrors: number[] = [];

  let acc = 0;
  let prevCount = 0;

  for (let k = 0; k < countByT5.length; k += 1) {
    const endCount = countByT5[k];
    for (let i = prevCount; i < endCount; i += 1) {
      const phase = tNodes[i] * logX;
      acc += coeffRe[i] * Math.cos(phase) - coeffIm[i] * Math.sin(phase);
    }
    prevCount = endCount;

    const T = (k + 1) * PERRON_T_STEP;
    const pVal = scale * acc;
    tValues.push(T);
    pValues.push(pVal);
    absErrors.push(Math.abs(pVal - psiMid));
  }

  return { x, psiMid, tValues, pValues, absErrors };
}

/**
 * 定理 26.1(1) の無限和理論上界を、n ≤ N（既定 N = 128）の Λ(n) 和（n = x のみ別扱い）と
 * n > N の積分尾部上界
 *   x^c / (π T log(N/x)) · N^{1-c} (log N + 1/(c - 1)) / (c - 1)
 * の和として浮動小数点で近似評価する（検証済み保証ではなく理論上界の近似表示）。
 */
export function evaluatePerronTheoremBound(
  x: number,
  c: number,
  T: number,
  table: ChebyshevTable = SHARED_CHEBYSHEV_TABLE,
  cutoffN: number = PERRON_BOUND_N
): PerronBoundBreakdown {
  if (x <= 0 || c <= 1 || T <= 0) {
    return { finiteSum: Number.NaN, atXTerm: Number.NaN, tailBound: Number.NaN, total: Number.NaN };
  }
  const N = Math.max(Math.floor(cutoffN), Math.floor(x) + 2, 4);
  const xPowC = Math.pow(x, c);
  const invPiT = 1 / (Math.PI * T);

  let finiteSum = 0;
  let atXTerm = 0;

  for (let i = 0; i < table.primePowers.length; i += 1) {
    const entry = table.primePowers[i];
    if (entry.n > N) break;
    if (Math.abs(x - entry.n) <= 1e-12) {
      atXTerm += entry.lambda * Math.min(0.5, c * invPiT);
    } else {
      const absLog = Math.abs(Math.log(x / entry.n));
      const factor = absLog > 0 ? Math.min(1, invPiT / absLog) : 1;
      finiteSum += entry.lambda * (xPowC / Math.pow(entry.n, c)) * factor;
    }
  }

  const cm1 = c - 1;
  const logN = Math.log(N);
  const logRatio = Math.log(N / x);
  const tailBound =
    logRatio > 0
      ? ((xPowC * invPiT) / logRatio) * (Math.pow(N, -cm1) / cm1) * (logN + 1 / cm1)
      : Number.POSITIVE_INFINITY;

  return {
    finiteSum,
    atXTerm,
    tailBound,
    total: finiteSum + atXTerm + tailBound
  };
}
