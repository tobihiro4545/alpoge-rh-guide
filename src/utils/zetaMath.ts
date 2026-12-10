export interface ComplexNumber {
  re: number;
  im: number;
}

/**
 * ヤコビのテータ関数から定数項 1 を除き 2 で割った値:
 *   psi_theta(u) = (theta(u) - 1) / 2 = sum_{n=1}^{\infty} exp(-pi * n^2 * u)
 * u >= 1 では極めて速く収束する。
 */
export function halfThetaMinusOne(u: number): number {
  let sum = 0;
  for (let n = 1; n <= 12; n++) {
    const term = Math.exp(-Math.PI * n * n * u);
    if (term < 1e-17) break;
    sum += term;
  }
  return sum;
}

function cMul(a: ComplexNumber, b: ComplexNumber): ComplexNumber {
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re
  };
}

function cPowReal(u: number, exp: ComplexNumber): ComplexNumber {
  const lnU = Math.log(u);
  const mag = Math.exp(exp.re * lnU);
  const angle = exp.im * lnU;
  return {
    re: mag * Math.cos(angle),
    im: mag * Math.sin(angle)
  };
}

/**
 * リーマンの積分表示 (2.6) に基づく完備化ゼータ関数 xi(s) の数値評価:
 *   xi(s) = 1/2 - (s(1 - s)/2) * int_1^infty ((theta(u) - 1)/2) * (u^{s/2 - 1} + u^{(1-s)/2 - 1}) du
 * u in [1, 14] 上で複合シンプソン則により高精度に計算する。
 */
export function evaluateCompletedZeta(sigma: number, t: number): ComplexNumber {
  const a = 1;
  const b = 13;
  const n = 360; // 偶数分割
  const h = (b - a) / n;

  const exp1: ComplexNumber = { re: sigma / 2 - 1, im: t / 2 };
  const exp2: ComplexNumber = { re: (1 - sigma) / 2 - 1, im: -t / 2 };

  let intRe = 0;
  let intIm = 0;

  for (let i = 0; i <= n; i++) {
    const u = a + i * h;
    const weight = i === 0 || i === n ? 1 : i % 2 === 1 ? 4 : 2;
    const kernel = halfThetaMinusOne(u);
    const p1 = cPowReal(u, exp1);
    const p2 = cPowReal(u, exp2);
    intRe += weight * kernel * (p1.re + p2.re);
    intIm += weight * kernel * (p1.im + p2.im);
  }

  intRe *= h / 3;
  intIm *= h / 3;

  // s(1 - s) / 2
  const s: ComplexNumber = { re: sigma, im: t };
  const oneMinusS: ComplexNumber = { re: 1 - sigma, im: -t };
  const prod = cMul(s, oneMinusS);
  const halfProd: ComplexNumber = { re: prod.re / 2, im: prod.im / 2 };

  const correction = cMul(halfProd, { re: intRe, im: intIm });
  return {
    re: 0.5 - correction.re,
    im: -correction.im
  };
}

export function complexAbs(z: ComplexNumber): number {
  return Math.hypot(z.re, z.im);
}

export function formatComplex(z: ComplexNumber, digits = 5): string {
  const reStr = Math.abs(z.re) < 1e-8 ? '0.00000' : z.re.toFixed(digits);
  const absIm = Math.abs(z.im);
  const imStr = absIm < 1e-8 ? '0.00000' : absIm.toFixed(digits);
  const sign = z.im < -1e-8 ? '−' : '+';
  return `${reStr} ${sign} ${imStr}i`;
}
