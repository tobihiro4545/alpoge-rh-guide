/**
 * 第5章・第7章の図で共用する複素リーマンゼータ関数 ζ(s) および
 * 極を除いた正則部分 g(s) = ζ(s) - 1/(s - 1) の数値近似ユーティリティ。
 *
 * 【計算方式（Euler–Maclaurin の和公式による数値近似）】
 * 複素変数 s = σ + it に対し、打ち切り整数 N = 40・補正項数 K = 8 として
 *
 *   ζ(s) ≈ Σ_{n=1}^{N-1} n^{-s}
 *          + N^{1-s} / (s - 1)
 *          + (1/2) N^{-s}
 *          + Σ_{k=1}^{K} (B_{2k} / (2k)!) (s)_{2k-1} N^{1-s-2k}
 *
 * を用いる（(s)_m = s(s+1)…(s+m-1) は上昇階乗、B_{2k} はベルヌーイ数）。
 * 正則部分 g(s) = ζ(s) - 1/(s - 1) では、極項 N^{1-s}/(s - 1) の代わりに
 * (N^{1-s} - 1)/(s - 1) を expm1 および cos(b) - 1 = -2 sin²(b/2) による
 * 桁落ち回避式（|s - 1| 極小域ではテイラー展開）で安定に評価する。
 *
 * また、(1 - 2^{1-s}) による除算（交代ゼータ経由の計算）を使わないため、
 * s = 1 の1位の極を除き、特に s = 1 + 2kπi / log 2 (k ∈ Z \ {0}) を含む
 * すべての点で特別な分岐なしに通常通り評価できる。
 *
 * 【注意（近似であること・適用範囲）】
 * 本実装は可視化・数値確認用の有限打ち切り近似（倍精度浮動小数点）であり、
 * 厳密な記号計算や任意精度計算ではない。
 * 実用上の高精度な適用範囲は 0 < σ ≤ 2.5, |t| ≤ 35 である
 * （範囲外でも有限値が得られる点では近似値を返すが、特に |t| が大きい領域や
 * σ が大きく負の領域では漸近展開の打ち切り誤差が急速に増大する）。
 */

export type Complex = { re: number; im: number };

/** Euler–Maclaurin の分割点 N */
const EM_N = 40;

/** 1 / N および 1 / N^2 */
const INV_N = 1 / EM_N;
const INV_N2 = INV_N * INV_N;

/** オイラー・マスケローニ定数 γ_E = lim_{s -> 1} (ζ(s) - 1/(s - 1)) */
const EULER_MASCHERONI = 0.5772156649015329;

/**
 * ベルヌーイ補正係数 B_{2k} / (2k)! （k = 1, ..., 8）。
 * B_2 = 1/6, B_4 = -1/30, B_6 = 1/42, B_8 = -1/30,
 * B_10 = 5/66, B_12 = -691/2730, B_14 = 7/6, B_16 = -3617/510。
 */
const BERNOULLI_DIV_FACTORIAL: readonly number[] = [
  1 / 6 / 2,
  -1 / 30 / 24,
  1 / 42 / 720,
  -1 / 30 / 40320,
  5 / 66 / 3628800,
  -691 / 2730 / 479001600,
  7 / 6 / 87178291200,
  -3617 / 510 / 20922789888000,
];

/** ln(n) の事前計算テーブル（インデックス 0..EM_N） */
const LOG_TABLE: readonly number[] = Array.from(
  { length: EM_N + 1 },
  (_, n) => (n > 0 ? Math.log(n) : 0),
);

/** ln(N) */
const LOG_N = LOG_TABLE[EM_N];

/** (e^z - 1) / z でテイラー展開へ切り替える |z|^2 の閾値（|z| < 10^{-6}） */
const SMALL_Z_SQ_THRESHOLD = 1e-12;

function isValidInput(sigma: number, t: number): boolean {
  return Number.isFinite(sigma) && Number.isFinite(t);
}

/** 桁あふれ・桁落ちを抑えた複素除算 (x1 + i y1) / (x2 + i y2) */
function complexDiv(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): Complex {
  if (Math.abs(x2) >= Math.abs(y2)) {
    const r = y2 / x2;
    const denom = x2 + y2 * r;
    return {
      re: (x1 + y1 * r) / denom,
      im: (y1 - x1 * r) / denom,
    };
  }
  const r = x2 / y2;
  const denom = y2 + x2 * r;
  return {
    re: (x1 * r + y1) / denom,
    im: (y1 * r - x1) / denom,
  };
}

/**
 * Euler–Maclaurin 和の共通部分：
 *   base(s) = Σ_{n=1}^{N-1} n^{-s}
 *             + (1/2) N^{-s}
 *             + Σ_{k=1}^{8} (B_{2k}/(2k)!) (s)_{2k-1} N^{1-s-2k}
 * と端点値 N^{-s} を同時に計算する。
 */
function computeEulerMaclaurinBase(
  sigma: number,
  t: number,
): { baseRe: number; baseIm: number; nPowNegSRe: number; nPowNegSIm: number } {
  // n = 1 の項は 1^{-s} = 1
  let sumRe = 1;
  let sumIm = 0;

  // 有限和 Σ_{n=2}^{N-1} n^{-s}
  for (let n = 2; n < EM_N; n += 1) {
    const ln = LOG_TABLE[n];
    const mag = Math.exp(-sigma * ln);
    const phase = -t * ln;
    sumRe += mag * Math.cos(phase);
    sumIm += mag * Math.sin(phase);
  }

  // N^{-s} および端点補正 (1/2) N^{-s}
  const nMag = Math.exp(-sigma * LOG_N);
  const nPhase = -t * LOG_N;
  const nPowNegSRe = nMag * Math.cos(nPhase);
  const nPowNegSIm = nMag * Math.sin(nPhase);
  sumRe += 0.5 * nPowNegSRe;
  sumIm += 0.5 * nPowNegSIm;

  // ベルヌーイ補正項 Σ_{k=1}^{8} (B_{2k}/(2k)!) (s)_{2k-1} N^{1-s-2k}
  // k = 1 の基本項 T_1 = (s)_1 N^{-s-1} = (s / N) N^{-s}
  let termRe = (sigma * nPowNegSRe - t * nPowNegSIm) * INV_N;
  let termIm = (sigma * nPowNegSIm + t * nPowNegSRe) * INV_N;

  for (let idx = 0; idx < BERNOULLI_DIV_FACTORIAL.length; idx += 1) {
    if (idx > 0) {
      // k = idx + 1 に対し T_k = T_{k-1} * (s + 2k - 3)(s + 2k - 2) / N^2
      const p1 = sigma + (2 * idx - 1);
      const p2 = sigma + 2 * idx;
      const factorRe = (p1 * p2 - t * t) * INV_N2;
      const factorIm = t * (p1 + p2) * INV_N2;
      const nextRe = termRe * factorRe - termIm * factorIm;
      const nextIm = termRe * factorIm + termIm * factorRe;
      termRe = nextRe;
      termIm = nextIm;
    }

    const coeff = BERNOULLI_DIV_FACTORIAL[idx];
    sumRe += coeff * termRe;
    sumIm += coeff * termIm;
  }

  return { baseRe: sumRe, baseIm: sumIm, nPowNegSRe, nPowNegSIm };
}

/**
 * 正則化された積分項 (N^{1-s} - 1) / (s - 1) を安定に計算する。
 * z = (1 - s) ln(N) = a + ib とおくと、
 *   e^z - 1 = (expm1(a) - 2 e^a sin²(b/2)) + i (e^a sin(b))
 * により s ≈ 1 付近での桁落ちを回避する。
 * さらに |z| < 10^{-6} では (e^z - 1)/z の 3 次テイラー展開を用いる。
 */
function computeRegularIntegralTerm(ds: number, t: number): Complex {
  const a = -ds * LOG_N;
  const b = -t * LOG_N;

  if (a * a + b * b < SMALL_Z_SQ_THRESHOLD) {
    // 1 + z * (1/2 + z * (1/6 + z / 24))
    const w1Re = 1 / 6 + a / 24;
    const w1Im = b / 24;

    const w2Re = 0.5 + (a * w1Re - b * w1Im);
    const w2Im = a * w1Im + b * w1Re;

    const w3Re = 1 + (a * w2Re - b * w2Im);
    const w3Im = a * w2Im + b * w2Re;

    return {
      re: -LOG_N * w3Re,
      im: -LOG_N * w3Im,
    };
  }

  const expA = Math.exp(a);
  const halfSin = Math.sin(0.5 * b);
  const numRe = Math.expm1(a) - 2 * expA * halfSin * halfSin;
  const numIm = expA * Math.sin(b);
  return complexDiv(numRe, numIm, ds, t);
}

function finalizeComplex(re: number, im: number): Complex | null {
  if (!Number.isFinite(re) || !Number.isFinite(im)) {
    return null;
  }
  return {
    re: re === 0 ? 0 : re,
    im: im === 0 ? 0 : im,
  };
}

/**
 * 複素数 s = σ + it におけるリーマンゼータ関数 ζ(s) の数値近似を返す。
 * 1位の極 s = 1（σ = 1 かつ t = 0）、および不正値・非有限値では null を返す。
 * 実用上の高精度範囲は 0 < σ ≤ 2.5, |t| ≤ 35。
 */
export function complexZeta(sigma: number, t: number): Complex | null {
  if (!isValidInput(sigma, t)) {
    return null;
  }

  const ds = sigma - 1;
  if (ds === 0 && t === 0) {
    return null;
  }

  const { baseRe, baseIm, nPowNegSRe, nPowNegSIm } =
    computeEulerMaclaurinBase(sigma, t);

  // 極項 N^{1-s} / (s - 1) = (N * N^{-s}) / (s - 1)
  const poleTerm = complexDiv(EM_N * nPowNegSRe, EM_N * nPowNegSIm, ds, t);
  return finalizeComplex(baseRe + poleTerm.re, baseIm + poleTerm.im);
}

/**
 * 複素数 s = σ + it における正則部分 g(s) = ζ(s) - 1/(s - 1) の数値近似を返す。
 * s = 1（σ = 1 かつ t = 0）では極限値であるオイラー・マスケローニ定数 γ_E を返し、
 * 不正値・非有限値では null を返す。
 * 実用上の高精度範囲は 0 < σ ≤ 2.5, |t| ≤ 35。
 */
export function regularZeta(sigma: number, t: number): Complex | null {
  if (!isValidInput(sigma, t)) {
    return null;
  }

  const ds = sigma - 1;
  if (ds === 0 && t === 0) {
    return { re: EULER_MASCHERONI, im: 0 };
  }

  const { baseRe, baseIm } = computeEulerMaclaurinBase(sigma, t);
  const regTerm = computeRegularIntegralTerm(ds, t);
  return finalizeComplex(baseRe + regTerm.re, baseIm + regTerm.im);
}
