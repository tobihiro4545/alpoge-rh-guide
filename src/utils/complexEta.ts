/**
 * 第7章 図7.1のためのディリクレのイータ関数（交代ゼータ関数）η(s) および
 * 交代ゼータ商 η(s) / (1 - 2^{1-s}) の数値近似ユーティリティ。
 *
 * 【原理（オイラー加速変換と交代ゼータ商）】
 * 交代級数
 *
 *   η(s) = Σ_{n=1}^{∞} (-1)^{n-1} n^{-s}
 *
 * に対し、初期列 u_j^{(0)} = (j + 1)^{-s}（j = 0, 1, ..., M - 1, M = 150）から
 * 有限差分
 *
 *   u_j^{(k+1)} = (u_j^{(k)} - u_{j+1}^{(k)}) / 2
 *
 * を順に反復し、各段の先頭要素の半分 u_0^{(k)} / 2 を足し上げる
 * オイラー加速変換（Hasse の大域収束級数表示の有限打ち切り）
 *
 *   η(s) ≈ Σ_{k=0}^{M-1} (1 / 2) u_0^{(k)}
 *        = Σ_{k=0}^{M-1} 2^{-(k+1)} Σ_{r=0}^{k} (-1)^r C(k, r) (r + 1)^{-s}
 *
 * により η(s) を評価する。
 * また etaQuotient は関係式 ζ(s) = η(s) / (1 - 2^{1-s}) に基づき、
 * Euler–Maclaurin 近似（complexZeta）を用いずに独立に商を計算する。
 *
 * 【誤差評価（η(s) の打ち切り誤差）】
 * Re(s) > 0 において、M 項打ち切りの厳密な剰余は積分表示
 *
 *   R_M(s) = (1 / Γ(s)) ∫_0^{∞} ((1 - e^{-x}) / 2)^M (x^{s-1} / (e^x + 1)) dx
 *
 * で与えられる。M ≥ 1 かつ x > 0 で (1 - e^{-x})^M ≤ x および 1 / (e^x + 1) ≤ e^{-x}
 * が成り立つため、
 *
 *   |R_M(s)| ≤ 2^{-M} Γ(σ + 1) / |Γ(s)|
 *
 * が従う。さらにガンマ関数のオイラー積表示より、0 < σ ≤ 2.5, |t| ≤ 35 で
 *
 *   Γ(1 + σ) / |Γ(s)| = |s| ∏_{n≥1} √(1 + t² / (n + σ)²)
 *                     ≤ √(2.5² + 35²) ∏_{n≥1} √(1 + 35² / n²)
 *                     = √(2.5² + 35²) / (35 |Γ(35i)|)
 *
 * となる。ここで |Γ(35i)| = √(π / (35 sinh(35π))) ≈ 5.6295 × 10^{-25}、
 * M = 150 で 2^{-150} ≈ 7.01 × 10^{-46} であるから、η(s) の打ち切り誤差 |R_{150}(s)|
 * は適用範囲全域で 1.25 × 10^{-21} 未満となる（これは η(s) 自体の打ち切り誤差の
 * 上界であり、実際の浮動小数点丸め誤差や商 η(s) / (1 - 2^{1-s}) の誤差とは別である）。
 *
 * 【丸め誤差・桁落ち・オーバーフローの回避】
 * 1. 二項係数 C(k, r) を直接計算して最後に 2^{k+1} で割る方式（大きな係数の増大と
 *    正負相殺による桁落ち・オーバーフローを招く）を採らず、各反復で 1/2 を掛ける
 *    有限差分 (u_j - u_{j+1}) / 2 を用いる。σ ≥ 0 では |u_j^{(0)}| ≤ 1 より
 *    すべての段で |u_j^{(k)}| ≤ 1（重みの絶対値和も常に 1）が保たれ、中間値の
 *    オーバーフローや誤差の指数増幅が起きない。2進浮動小数点での 0.5 倍はアンダーフローを
 *    除き指数部減算のみで新たな丸めを生じない。
 * 2. 各段の項 u_0^{(k)} / 2 の総和には Neumaier 補償和（Kahan 補償和の改良版）を
 *    用い、累積和の打ち消しによる丸め誤差の蓄積を抑える。
 * 3. 分母 1 - 2^{1-s} は a = (1 - σ) ln 2, θ = t ln 2 とおいて
 *      Re(1 - 2^{1-s}) = -expm1(a) + 2 e^a sin²(θ / 2)
 *      Im(1 - 2^{1-s}) = e^a sin(θ)
 *    と書くことで、分母の零点 s = 1 + 2kπi / ln 2（k ∈ Z）近傍での
 *    1 - e^a cos(θ) の桁落ちを回避する。
 * 4. 複素除算は絶対値の大きい成分で正規化する Smith 方式を用い、分母の大きさ判定は
 *    Math.hypot を用いてオーバーフロー・アンダーフローを防ぐ。
 *
 * 【適用範囲・注意】
 * 本実装は可視化・数値確認用の倍精度浮動小数点近似であり、厳密計算・任意精度計算
 * ではない。実用上の高精度な適用範囲は 0 < σ ≤ 2.5, |t| ≤ 35 である
 * （範囲外でも有限値が得られる点では近似値を返すが、特に |t| > 35 や σ が大きく
 * 負の領域では打ち切り誤差や丸め誤差が急速に増大する）。
 * etaQuotient は |1 - 2^{1-s}| < 10^{-5} の領域（極 s = 1、および k ∈ Z, k ≠ 0 に
 * 対する可除特異点 s = 1 + 2kπi / ln 2 の近傍）で null を返し、UI 側で Euler–Maclaurin 近似へ
 * 切り替える前提となっている。入力が非有限値の場合や計算途中で非有限値となった
 * 場合も null を返す。
 */

import type { Complex } from './complexZeta';

/** オイラー加速変換の反復段数（係数の個数） */
const EULER_TERMS = 150;

/** etaQuotient で分母 1 - 2^{1-s} を零点近傍とみなして null を返す大きさの閾値 */
const DENOM_MIN_MAG = 1e-5;

/** ln(j + 1) の事前計算テーブル（j = 0, ..., EULER_TERMS - 1） */
const LOG_TABLE = new Float64Array(EULER_TERMS);
for (let j = 0; j < EULER_TERMS; j += 1) {
  LOG_TABLE[j] = Math.log(j + 1);
}

/** 有限差分反復用の再利用バッファ（同期処理専用のため再入なし） */
const WORK_RE = new Float64Array(EULER_TERMS);
const WORK_IM = new Float64Array(EULER_TERMS);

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
 * 複素数 s = σ + it におけるディリクレのイータ関数
 * η(s) = Σ_{n=1}^{∞} (-1)^{n-1} n^{-s} をオイラー加速変換で数値近似する。
 * 入力または計算結果が非有限値の場合は null を返す。
 * 実用上の高精度範囲は 0 < σ ≤ 2.5, |t| ≤ 35。
 */
export function complexEta(sigma: number, t: number): Complex | null {
  if (!isValidInput(sigma, t)) {
    return null;
  }

  // 初期列 u_j^{(0)} = (j + 1)^{-s}（j = 0, ..., EULER_TERMS - 1）
  WORK_RE[0] = 1;
  WORK_IM[0] = 0;
  for (let j = 1; j < EULER_TERMS; j += 1) {
    const ln = LOG_TABLE[j];
    const mag = Math.exp(-sigma * ln);
    if (!Number.isFinite(mag)) {
      return null;
    }
    const phase = -t * ln;
    WORK_RE[j] = mag * Math.cos(phase);
    WORK_IM[j] = mag * Math.sin(phase);
  }

  // 有限差分 u_j <- (u_j - u_{j+1}) / 2 を反復し、毎回先頭要素の半分を
  // Neumaier 補償和で加算する
  let sumRe = 0;
  let compRe = 0;
  let sumIm = 0;
  let compIm = 0;

  for (let k = 0; k < EULER_TERMS; k += 1) {
    const termRe = 0.5 * WORK_RE[0];
    const nextSumRe = sumRe + termRe;
    if (Math.abs(sumRe) >= Math.abs(termRe)) {
      compRe += sumRe - nextSumRe + termRe;
    } else {
      compRe += termRe - nextSumRe + sumRe;
    }
    sumRe = nextSumRe;

    const termIm = 0.5 * WORK_IM[0];
    const nextSumIm = sumIm + termIm;
    if (Math.abs(sumIm) >= Math.abs(termIm)) {
      compIm += sumIm - nextSumIm + termIm;
    } else {
      compIm += termIm - nextSumIm + sumIm;
    }
    sumIm = nextSumIm;

    const nextLen = EULER_TERMS - 1 - k;
    for (let j = 0; j < nextLen; j += 1) {
      WORK_RE[j] = 0.5 * (WORK_RE[j] - WORK_RE[j + 1]);
      WORK_IM[j] = 0.5 * (WORK_IM[j] - WORK_IM[j + 1]);
    }
  }

  return finalizeComplex(sumRe + compRe, sumIm + compIm);
}

/**
 * 複素数 s = σ + it における交代ゼータ商 η(s) / (1 - 2^{1-s}) を
 * Euler–Maclaurin 近似に依存せず独立に数値計算する。
 * 分母の大きさ |1 - 2^{1-s}| が 10^{-5} 未満の場合（s = 1、および k ∈ Z, k ≠ 0 に
 * 対する可除特異点 s = 1 + 2kπi / ln 2 の近傍）、または数値不正・非有限値の場合は null を返す
 * （UI 側では null 時に Euler–Maclaurin 近似へ切り替える）。
 * 実用上の高精度範囲は 0 < σ ≤ 2.5, |t| ≤ 35。
 */
export function etaQuotient(sigma: number, t: number): Complex | null {
  if (!isValidInput(sigma, t)) {
    return null;
  }

  // 分母 1 - 2^{1-s} = 1 - e^{(1-σ)ln 2} e^{-i t ln 2} の桁落ち回避計算
  const a = (1 - sigma) * Math.LN2;
  const theta = t * Math.LN2;
  const expA = Math.exp(a);
  if (!Number.isFinite(expA)) {
    return null;
  }

  const halfSin = Math.sin(0.5 * theta);
  const denomRe = -Math.expm1(a) + 2 * expA * halfSin * halfSin;
  const denomIm = expA * Math.sin(theta);
  const denomMag = Math.hypot(denomRe, denomIm);
  if (!Number.isFinite(denomMag) || denomMag < DENOM_MIN_MAG) {
    return null;
  }

  const eta = complexEta(sigma, t);
  if (eta === null) {
    return null;
  }

  const quotient = complexDiv(eta.re, eta.im, denomRe, denomIm);
  return finalizeComplex(quotient.re, quotient.im);
}
