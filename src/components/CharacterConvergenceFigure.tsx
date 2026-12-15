import { useId, useMemo, useRef, useState } from 'react';
import { MathInline } from './Math';
import {
  PartThreeColumns, PartThreeFigure, PartThreePlotCard,
  clamp, formatAxisTick, toSuperscript, useContainerWidth,
  type LegendItem
} from './PartThreePlot';
import './CharacterConvergenceFigure.css';

/* ============================================================================
 * 定数・型定義・純計算（ディリクレ指標の部分和 B(n) と L 級数部分和 S_M）
 * ============================================================================ */

export const CHAR_MODULI = [3, 4, 5, 8] as const;
export type CharModulus = (typeof CHAR_MODULI)[number];

export const CHAR_DEFAULT_Q: CharModulus = 5;
export const CHAR_SIGMA_MIN = 0.25;
export const CHAR_SIGMA_MAX = 2;
export const CHAR_SIGMA_STEP = 0.05;
export const CHAR_DEFAULT_SIGMA = 0.75;
export const CHAR_T_MIN = -6;
export const CHAR_T_MAX = 6;
export const CHAR_T_STEP = 0.25;
export const CHAR_DEFAULT_T = 1;
export const CHAR_N_MIN = 1;
export const CHAR_N_MAX = 240;
export const CHAR_DEFAULT_N = 60;

export interface ComplexVal {
  readonly re: number;
  readonly im: number;
}

export interface PeriodEntry {
  readonly r: number;
  readonly chi: ComplexVal;
  readonly bSum: ComplexVal;
  readonly bAbs: number;
}

export interface CharacterModel {
  readonly q: CharModulus;
  readonly isReal: boolean;
  readonly sigma: number;
  readonly t: number;
  readonly absS: number;
  readonly N: number;
  readonly maxM: number;
  readonly nModQ: number;
  readonly periodEntries: readonly PeriodEntry[];
  readonly bValues: readonly ComplexVal[];
  readonly bAtN: ComplexVal;
  readonly bAtNAbs: number;
  readonly maxB: number;
  readonly maxBTex: string;
  readonly partialSums: readonly ComplexVal[];
  readonly sN: ComplexVal;
  readonly s240: ComplexVal;
  readonly diff: ComplexVal;
  readonly diffAbs: number;
  readonly errorBoundN: number;
  readonly errorBound240: number;
}

const SUB_DIGITS = '₀₁₂₃₄₅₆₇₈₉';
const toSub = (n: number) =>
  String(Math.trunc(n)).split('').map((ch) => (ch >= '0' && ch <= '9' ? SUB_DIGITS[Number(ch)] : ch)).join('');

function sanitizeModulus(qInput: number): CharModulus {
  for (const q of CHAR_MODULI) if (qInput === q) return q;
  return CHAR_DEFAULT_Q;
}

function snapStep(v: number, min: number, max: number, step: number, fallback: number): number {
  const raw = Number.isFinite(v) ? clamp(v, min, max) : fallback;
  return clamp(Math.round(Math.round(raw / step) * step * 1e6) / 1e6, min, max);
}

const clampInt = (v: number, min: number, max: number, fallback: number) =>
  Number.isFinite(v) ? clamp(Math.trunc(v), min, max) : fallback;

/** 指標 χ(m) の厳密評価（q=5 は χ(2)=i の非実指標、非単元は 0） */
export function evalDirichletChi(q: CharModulus, m: number): ComplexVal {
  const r = ((m % q) + q) % q;
  if (q === 3) return r === 1 ? { re: 1, im: 0 } : r === 2 ? { re: -1, im: 0 } : { re: 0, im: 0 };
  if (q === 4) return r === 1 ? { re: 1, im: 0 } : r === 3 ? { re: -1, im: 0 } : { re: 0, im: 0 };
  if (q === 5) {
    if (r === 1) return { re: 1, im: 0 };
    if (r === 2) return { re: 0, im: 1 };
    if (r === 3) return { re: 0, im: -1 };
    if (r === 4) return { re: -1, im: 0 };
    return { re: 0, im: 0 };
  }
  if (r === 1 || r === 7) return { re: 1, im: 0 };
  if (r === 3 || r === 5) return { re: -1, im: 0 };
  return { re: 0, im: 0 };
}

/** 検算・UI 共用の純関数：B(n) (0..3q)、S_M (0..240)、部分和分による誤差上界 E_N を計算 */
export function buildCharacterModel(qInput: number, sigmaInput: number, tInput: number, nInput: number): CharacterModel {
  const q = sanitizeModulus(qInput);
  const sigma = Number.isFinite(sigmaInput) ? clamp(sigmaInput, CHAR_SIGMA_MIN, CHAR_SIGMA_MAX) : CHAR_DEFAULT_SIGMA;
  const t = Number.isFinite(tInput) ? clamp(tInput, CHAR_T_MIN, CHAR_T_MAX) : CHAR_DEFAULT_T;
  const N = clampInt(nInput, CHAR_N_MIN, CHAR_N_MAX, CHAR_DEFAULT_N);
  const isReal = q !== 5;

  const bValues: ComplexVal[] = [{ re: 0, im: 0 }];
  let bRe = 0;
  let bIm = 0;
  for (let n = 1; n <= 3 * q; n += 1) {
    const chi = evalDirichletChi(q, n);
    bRe += chi.re;
    bIm += chi.im;
    bValues.push({ re: bRe, im: bIm });
  }

  let maxB = 0;
  const periodEntries: PeriodEntry[] = [];
  for (let r = 0; r < q; r += 1) {
    const bSum = bValues[r];
    const bAbs = Math.hypot(bSum.re, bSum.im);
    if (bAbs > maxB) maxB = bAbs;
    periodEntries.push({ r, chi: evalDirichletChi(q, r), bSum, bAbs });
  }

  const nModQ = N % q;
  const bAtN = bValues[nModQ];
  const partialSums: ComplexVal[] = [{ re: 0, im: 0 }];
  let sRe = 0;
  let sIm = 0;
  for (let m = 1; m <= CHAR_N_MAX; m += 1) {
    const chi = evalDirichletChi(q, m);
    if (chi.re !== 0 || chi.im !== 0) {
      const lnM = Math.log(m);
      const mag = Math.exp(-sigma * lnM);
      const ang = t * lnM;
      const u = mag * Math.cos(ang);
      const v = -mag * Math.sin(ang);
      sRe += chi.re * u - chi.im * v;
      sIm += chi.re * v + chi.im * u;
    }
    partialSums.push({ re: sRe, im: sIm });
  }

  const sN = partialSums[N];
  const s240 = partialSums[CHAR_N_MAX];
  const diff: ComplexVal = { re: s240.re - sN.re, im: s240.im - sN.im };
  const diffAbs = Math.hypot(diff.re, diff.im);
  const absS = Math.hypot(sigma, t);
  const factor = maxB * (1 + absS / sigma);

  return {
    q, isReal, sigma, t, absS, N, maxM: CHAR_N_MAX, nModQ, periodEntries, bValues, bAtN,
    bAtNAbs: Math.hypot(bAtN.re, bAtN.im), maxB, maxBTex: q === 5 ? '\\sqrt{2}' : '1',
    partialSums, sN, s240, diff, diffAbs,
    errorBoundN: factor * Math.pow(N, -sigma),
    errorBound240: factor * Math.pow(CHAR_N_MAX, -sigma)
  };
}

/* ============================================================================
 * 書式整形ユーティリティ（丸めで等号に見えない十分桁数＋科学記法）
 * ============================================================================ */

function fmtIntComplex(z: ComplexVal, tex: boolean): string {
  const r = Math.round(z.re);
  const im = Math.round(z.im);
  if (im === 0) return r < 0 ? `${tex ? '-' : '−'}${-r}` : `${r}`;
  if (r === 0) return im === 1 ? 'i' : im === -1 ? `${tex ? '-' : '−'}i` : `${im}i`;
  const reStr = r < 0 ? `${tex ? '-' : '−'}${-r}` : `${r}`;
  const imAbs = Math.abs(im) === 1 ? 'i' : `${Math.abs(im)}i`;
  return `${reStr}${tex ? (im < 0 ? '-' : '+') : im < 0 ? ' − ' : ' + '}${imAbs}`;
}

function fmtReal(v: number, digits = 6, tex = false): string {
  if (!Number.isFinite(v)) return tex ? '\\text{—}' : '—';
  const c = Object.is(v, -0) ? 0 : v;
  return c < 0 ? `${tex ? '-' : '−'}${Math.abs(c).toFixed(digits)}` : c.toFixed(digits);
}

function fmtImTermTex(im: number, digits = 6): string {
  if (!Number.isFinite(im)) return '\\text{—}';
  const c = Object.is(im, -0) ? 0 : im;
  return `${c < 0 ? '-' : '+'}${Math.abs(c).toFixed(digits)}i`;
}

function fmtMag(v: number, tex = false): string {
  if (!Number.isFinite(v)) return tex ? '\\text{—}' : '—';
  if (v === 0) return '0';
  const av = Math.abs(v);
  if (av >= 1e-4 && av < 1e4) return fmtReal(v, 6, tex);
  let exp = Math.floor(Math.log10(av));
  let mant = av / Math.pow(10, exp);
  if (Number(mant.toFixed(3)) >= 10) { mant /= 10; exp += 1; }
  const sign = v < 0 ? (tex ? '-' : '−') : '';
  return tex ? `${sign}${mant.toFixed(3)}\\times 10^{${exp}}` : `${sign}${mant.toFixed(3)}×10${toSuperscript(exp)}`;
}

const fmtSTex = (sigma: number, t: number) =>
  Math.abs(t) < 1e-9 ? sigma.toFixed(2) : `${sigma.toFixed(2)}${t < 0 ? '-' : '+'}${Math.abs(t).toFixed(2)}i`;
const fmtSPlain = (sigma: number, t: number) =>
  Math.abs(t) < 1e-9 ? sigma.toFixed(2) : `${sigma.toFixed(2)} ${t < 0 ? '−' : '+'} ${Math.abs(t).toFixed(2)}i`;

/* ============================================================================
 * 上段左 SVG：周期的部分和 B(n)（左右に選択リング半径分の余裕・塗りなし選択輪）
 * ============================================================================ */

function PartialSumPeriodSvg({ model }: { readonly model: CharacterModel }) {
  const uid = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const isCompact = useContainerWidth(wrapRef, 420) < 330;

  const { geom, rePath, imPath, xTicks, visibleXTicks } = useMemo(() => {
    const W = isCompact ? 310 : 450;
    const H = isCompact ? 234 : 254;
    const padL = isCompact ? 42 : 48;
    const padR = isCompact ? 14 : 18;
    const padT = 18;
    const padB = 44;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const innerPadX = 11; // 選択リング（r=8.2 + 線幅余裕）が clip 左右端で切れない余白
    const maxN = 3 * model.q;
    const mapX = (x: number) => padL + innerPadX + (x / maxN) * (plotW - 2 * innerPadX);
    const mapY = (y: number) => padT + ((1.4 - y) / 2.8) * plotH;

    const reSegs: string[] = [];
    const imSegs: string[] = [];
    for (let n = 0; n <= maxN; n += 1) {
      const b = model.bValues[n];
      const x0 = mapX(n).toFixed(2);
      const yRe = mapY(b.re).toFixed(2);
      const yIm = mapY(b.im).toFixed(2);
      reSegs.push(`${reSegs.length === 0 ? 'M' : 'L'}${x0},${yRe}`);
      imSegs.push(`${imSegs.length === 0 ? 'M' : 'L'}${x0},${yIm}`);
      if (n < maxN) {
        const x1 = mapX(n + 1).toFixed(2);
        reSegs.push(`L${x1},${yRe}`);
        imSegs.push(`L${x1},${yIm}`);
      }
    }

    const ticks = model.q === 8 ? [0, 4, 8, 12, 16, 20, 24] : [0, model.q, 2 * model.q, 3 * model.q];
    const visTicks =
      !isCompact || ticks.length <= 5
        ? ticks
        : ticks.filter((_, idx) => idx === 0 || idx === ticks.length - 1 || idx % 2 === 0);

    return {
      geom: {
        W, H, padL, padT, plotW, plotH, mapX, mapY,
        tickFs: isCompact ? 10 : 10.8, labelFs: isCompact ? 10.5 : 11.4
      },
      rePath: reSegs.join(' '),
      imPath: imSegs.join(' '),
      xTicks: ticks,
      visibleXTicks: visTicks
    };
  }, [isCompact, model.q, model.bValues]);

  const clipId = `${uid}-period`;
  const r = model.nModQ;
  const rx0 = geom.mapX(r);
  const rx1 = geom.mapX(r + model.q);
  const rx2 = geom.mapX(r + 2 * model.q);
  const yRe = geom.mapY(model.bAtN.re);
  const yIm = geom.mapY(model.bAtN.im);
  const sameHeight = model.bAtN.re === model.bAtN.im;
  const bandX0 = geom.mapX(0);
  const bandX1 = geom.mapX(model.q);
  const diamondPts = (cx: number, cy: number, rad: number) =>
    `${cx},${cy - rad} ${cx + rad},${cy} ${cx},${cy + rad} ${cx - rad},${cy}`;

  return (
    <div ref={wrapRef} className="p3-svg-wrap">
      <svg
        className="p3-svg" viewBox={`0 0 ${geom.W} ${geom.H}`} role="img"
        aria-label={`法 ${model.q} の部分和 B(n) の実部と虚部（n=0 から ${3 * model.q}、N mod ${model.q} = ${r} を強調）`}
      >
        <defs>
          <clipPath id={clipId}><rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} /></clipPath>
        </defs>

        <rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} fill="var(--bg-sub)" />

        {xTicks.map((xv, i) => {
          const px = geom.mapX(xv);
          const isZero = Math.abs(xv) < 1e-9;
          return (
            <line
              key={`xg-${i}`} x1={px} y1={geom.padT} x2={px} y2={geom.padT + geom.plotH}
              stroke={isZero ? 'var(--p3-axis)' : 'var(--p3-grid)'} strokeWidth={isZero ? 1.25 : 1}
            />
          );
        })}

        {[-1, 0, 1].map((yv) => {
          const py = geom.mapY(yv);
          const isZero = yv === 0;
          return (
            <g key={`yg-${yv}`}>
              <line
                x1={geom.padL} y1={py} x2={geom.padL + geom.plotW} y2={py}
                stroke={isZero ? 'var(--p3-axis)' : 'var(--p3-grid)'} strokeWidth={isZero ? 1.25 : 1}
              />
              <text x={geom.padL - 6} y={py + 3.5} textAnchor="end" fontSize={geom.tickFs} fill="var(--text-sub)">
                {formatAxisTick(yv)}
              </text>
            </g>
          );
        })}

        <g clipPath={`url(#${clipId})`}>
          <rect x={bandX0} y={geom.padT} width={Math.max(0, bandX1 - bandX0)} height={geom.plotH} fill="var(--p3-secondary-soft)" />
          <line x1={bandX0} y1={geom.padT} x2={bandX0} y2={geom.padT + geom.plotH} stroke="var(--p3-secondary)" strokeWidth={1} strokeDasharray="3 3" opacity={0.7} />
          <line x1={bandX1} y1={geom.padT} x2={bandX1} y2={geom.padT + geom.plotH} stroke="var(--p3-secondary)" strokeWidth={1} strokeDasharray="3 3" opacity={0.7} />

          <line x1={geom.padL} y1={geom.mapY(0)} x2={geom.padL + geom.plotW} y2={geom.mapY(0)} stroke="var(--p3-axis)" strokeWidth={1.25} />
          <line x1={geom.mapX(0)} y1={geom.padT} x2={geom.mapX(0)} y2={geom.padT + geom.plotH} stroke="var(--p3-axis)" strokeWidth={1.25} />

          {[model.q, 2 * model.q, 3 * model.q].map((qv) => (
            <line
              key={`per-${qv}`} x1={geom.mapX(qv)} y1={geom.padT} x2={geom.mapX(qv)} y2={geom.padT + geom.plotH}
              stroke="var(--p3-muted)" strokeWidth={1.1} strokeDasharray="3 3" opacity={0.7}
            />
          ))}

          <line x1={rx0} y1={geom.padT} x2={rx0} y2={geom.padT + geom.plotH} stroke="var(--p3-amber)" strokeWidth={1.5} strokeDasharray="4 2" opacity={0.85} />
          <text
            x={clamp(rx0 + 5, geom.padL + 4, geom.padL + geom.plotW - 4)} y={geom.padT + 12}
            textAnchor="start" fontSize={geom.tickFs - 0.6} fontWeight={600} fill="var(--p3-amber)"
          >
            N mod {model.q} = {r}
          </text>

          <path d={rePath} fill="none" stroke="var(--p3-primary)" strokeWidth={2.3} strokeLinejoin="round" strokeLinecap="round" />
          <path d={imPath} fill="none" stroke="var(--p3-rose)" strokeWidth={1.9} strokeDasharray="5 3" strokeLinejoin="round" strokeLinecap="round" />

          {/* 周期一致点 r+q, r+2q（選択輪は塗りなしで菱形・線を隠さない） */}
          {[rx1, rx2].map((px, idx) => (
            <g key={`rep-${idx}`}>
              {!model.isReal ? (
                <polygon points={diamondPts(px, yIm, 3.8)} fill="var(--p3-rose)" stroke="var(--bg-main)" strokeWidth={1.1} />
              ) : null}
              <circle cx={px} cy={yRe} r={!model.isReal && sameHeight ? 5.6 : 4.8} fill="none" stroke="var(--p3-amber)" strokeWidth={1.7} />
            </g>
          ))}

          {/* 選択点 r（同高さでは菱形の上に小点を重ね、外輪は塗りなし） */}
          {sameHeight ? (
            <g>
              <polygon points={diamondPts(rx0, yIm, 6.0)} fill="var(--p3-rose)" stroke="var(--bg-main)" strokeWidth={1.2} />
              <circle cx={rx0} cy={yRe} r={3.3} fill="var(--p3-primary)" stroke="var(--bg-main)" strokeWidth={1.1} />
              <circle cx={rx0} cy={yRe} r={8.2} fill="none" stroke="var(--p3-amber)" strokeWidth={1.9} />
            </g>
          ) : (
            <g>
              <circle cx={rx0} cy={yRe} r={4.3} fill="var(--p3-primary)" stroke="var(--bg-main)" strokeWidth={1.3} />
              <polygon points={diamondPts(rx0, yIm, 4.8)} fill="var(--p3-rose)" stroke="var(--bg-main)" strokeWidth={1.2} />
              <circle cx={rx0} cy={yRe} r={7.8} fill="none" stroke="var(--p3-amber)" strokeWidth={1.9} />
            </g>
          )}
        </g>

        <rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} fill="none" stroke="var(--border)" strokeWidth={1} />

        {visibleXTicks.map((xv, i) => (
          <text
            key={`xl-${i}`} x={geom.mapX(xv)} y={geom.padT + geom.plotH + 21}
            textAnchor="middle" fontSize={geom.tickFs} fill="var(--text-sub)"
          >
            {formatAxisTick(xv)}
          </text>
        ))}

        <text x={geom.padL + geom.plotW / 2} y={geom.H - 5} textAnchor="middle" fontSize={geom.labelFs} fill="var(--text-sub)" className="p3-svg-math">
          n（破線は周期 q の区切り）
        </text>
        <text x={geom.padL + 6} y={geom.padT - 5} textAnchor="start" fontSize={geom.labelFs - 0.4} fill="var(--text-sub)" className="p3-svg-math">
          Re B(n), Im B(n)
        </text>
      </svg>
    </div>
  );
}

/* ============================================================================
 * 上段右 SVG＋状態欄：複素平面上の部分和軌道 S_1..S_240（同縮尺・原点包含・E_N 円）
 * ============================================================================ */

interface LabelRect { readonly x0: number; readonly y0: number; readonly x1: number; readonly y1: number; }

function buildNiceTicks(lo: number, hi: number, maxTicks: number): number[] {
  const span = Math.max(1e-6, hi - lo);
  const step = [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 5].find((s) => span / s <= maxTicks) ?? 5;
  const out: number[] = [];
  for (let v = Math.ceil((lo + 1e-6) / step) * step; v <= hi - 1e-6; v += step) {
    out.push(Math.abs(v) < 1e-9 ? 0 : Math.round(v * 1e6) / 1e6);
  }
  return out;
}

function toSvgPath(pts: readonly ComplexVal[], mapX: (re: number) => number, mapY: (im: number) => number): string {
  return pts.map((pt, i) => `${i === 0 ? 'M' : 'L'}${mapX(pt.re).toFixed(2)},${mapY(pt.im).toFixed(2)}`).join(' ');
}

function ComplexTrajectoryPanel({ model }: { readonly model: CharacterModel }) {
  const uid = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const isCompact = useContainerWidth(wrapRef, 420) < 330;

  const { geom, xTicks, yTicks, trajSamples } = useMemo(() => {
    const W = isCompact ? 310 : 450;
    const H = isCompact ? 234 : 254;
    const padL = isCompact ? 42 : 48;
    const padT = 18;
    const plotW = W - padL - (isCompact ? 14 : 18);
    const plotH = H - padT - 44;

    let minRe = 0;
    let maxRe = 0;
    let minIm = 0;
    let maxIm = 0;
    for (const pt of model.partialSums) {
      if (pt.re < minRe) minRe = pt.re;
      if (pt.re > maxRe) maxRe = pt.re;
      if (pt.im < minIm) minIm = pt.im;
      if (pt.im > maxIm) maxIm = pt.im;
    }
    const spanRe = Math.max(0.45, maxRe - minRe);
    const spanIm = Math.max(0.45, maxIm - minIm);
    const midRe = (minRe + maxRe) / 2;
    const midIm = (minIm + maxIm) / 2;
    const pxPerUnit = Math.min(plotW / (spanRe * 1.28), plotH / (spanIm * 1.28));
    const mapX = (re: number) => padL + plotW / 2 + (re - midRe) * pxPerUnit;
    const mapY = (im: number) => padT + plotH / 2 - (im - midIm) * pxPerUnit;

    const samples: Array<readonly [number, number]> = [];
    for (let i = 0; i < model.partialSums.length; i += 1) {
      const sx = mapX(model.partialSums[i].re);
      const sy = mapY(model.partialSums[i].im);
      samples.push([sx, sy]);
      if (i > 0) {
        const prev = model.partialSums[i - 1];
        samples.push([(sx + mapX(prev.re)) / 2, (sy + mapY(prev.im)) / 2]);
      }
    }

    return {
      geom: {
        W, H, padL, padT, plotW, plotH, pxPerUnit, mapX, mapY,
        tickFs: isCompact ? 9.8 : 10.6, labelFs: isCompact ? 10.4 : 11.2
      },
      xTicks: buildNiceTicks(midRe - plotW / (2 * pxPerUnit), midRe + plotW / (2 * pxPerUnit), isCompact ? 4 : 6),
      yTicks: buildNiceTicks(midIm - plotH / (2 * pxPerUnit), midIm + plotH / (2 * pxPerUnit), isCompact ? 4 : 5),
      trajSamples: samples
    };
  }, [isCompact, model.partialSums]);

  const isAtEnd = model.N === model.maxM;
  const diffExactZero = model.diff.re === 0 && model.diff.im === 0;

  const activePath = useMemo(
    () => toSvgPath(model.partialSums.slice(0, model.N + 1), geom.mapX, geom.mapY),
    [model.partialSums, model.N, geom]
  );
  const tailPath = useMemo(
    () => (!isAtEnd && !diffExactZero ? toSvgPath(model.partialSums.slice(model.N), geom.mapX, geom.mapY) : ''),
    [model.partialSums, model.N, isAtEnd, diffExactZero, geom]
  );

  const ox = geom.mapX(0);
  const oy = geom.mapY(0);
  const snx = geom.mapX(model.sN.re);
  const sny = geom.mapY(model.sN.im);
  const s240x = geom.mapX(model.s240.re);
  const s240y = geom.mapY(model.s240.im);
  const errRadiusPx = model.errorBoundN * geom.pxPerUnit;
  const subN = toSub(model.N);

  const maxCornerDistPx = Math.max(
    Math.hypot(snx - geom.padL, sny - geom.padT),
    Math.hypot(snx - (geom.padL + geom.plotW), sny - geom.padT),
    Math.hypot(snx - geom.padL, sny - (geom.padT + geom.plotH)),
    Math.hypot(snx - (geom.padL + geom.plotW), sny - (geom.padT + geom.plotH))
  );
  const circleOutOfView = errRadiusPx > maxCornerDistPx;
  const isTinyCircle = !circleOutOfView && errRadiusPx < 4.5;

  const pixelDist = Math.hypot(snx - s240x, sny - s240y);
  const isOverlapPixel = !isAtEnd && !diffExactZero && pixelDist < 3;
  const isNearPixel = !isAtEnd && !diffExactZero && pixelDist < 15;
  const isRoundedSame =
    !isAtEnd && !diffExactZero &&
    fmtReal(model.sN.re, 6) === fmtReal(model.s240.re, 6) &&
    fmtReal(model.sN.im, 6) === fmtReal(model.s240.im, 6);

  const labels = useMemo(() => {
    const out: Array<{ id: string; x: number; y: number; anchor: 'start' | 'end'; text: string; color: string }> = [];
    const placed: LabelRect[] = [];
    const bounds: LabelRect = { x0: geom.padL + 3, y0: geom.padT + 3, x1: geom.padL + geom.plotW - 3, y1: geom.padT + geom.plotH - 3 };
    const fs = geom.tickFs;
    const hitsTrajectory = (r: LabelRect) =>
      trajSamples.some(([tx, ty]) => tx >= r.x0 - 2.5 && tx <= r.x1 + 2.5 && ty >= r.y0 - 2.5 && ty <= r.y1 + 2.5);

    const place = (id: string, px: number, py: number, text: string, color: string) => {
      const estW = text.length * fs * 0.68 + 6;
      const estH = fs + 4;
      const tries: readonly (readonly [number, number, 'start' | 'end'])[] = [
        [11, -9, 'start'], [-11, -9, 'end'], [11, 15, 'start'], [-11, 15, 'end'],
        [13, 3, 'start'], [-13, 3, 'end'], [14, -18, 'start'], [-14, -18, 'end'],
        [14, 22, 'start'], [-14, 22, 'end']
      ];
      for (const [dx, dy, anchor] of tries) {
        const cx = px + dx;
        const cy = py + dy;
        const x0 = anchor === 'start' ? cx : cx - estW;
        const r: LabelRect = { x0, y0: cy - estH * 0.78, x1: x0 + estW, y1: cy + estH * 0.25 };
        if (r.x0 < bounds.x0 || r.x1 > bounds.x1 || r.y0 < bounds.y0 || r.y1 > bounds.y1) continue;
        if (placed.some((b) => r.x0 < b.x1 + 3 && r.x1 > b.x0 - 3 && r.y0 < b.y1 + 3 && r.y1 > b.y0 - 3)) continue;
        if (hitsTrajectory(r)) continue;
        placed.push(r);
        out.push({ id, x: cx, y: cy, anchor, text, color });
        return;
      }
    };

    // 近接点・同位置の複合ラベルは白フチが軌道を消すため SVG 内に出さず、直下の注記欄で説明する
    if (isAtEnd) {
      place('s240-end', snx, sny, 'S₂₄₀', 'var(--p3-amber)');
    } else if (!diffExactZero && !isNearPixel) {
      place('sn', snx, sny, `S${subN}`, 'var(--p3-amber)');
      place('s240', s240x, s240y, 'S₂₄₀', 'var(--p3-rose)');
    }
    if (Math.hypot(ox - snx, oy - sny) > 18 && Math.hypot(ox - s240x, oy - s240y) > 18) {
      place('origin', ox, oy, '0', 'var(--text-sub)');
    }
    return out;
  }, [geom, trajSamples, snx, sny, s240x, s240y, ox, oy, isAtEnd, diffExactZero, isNearPixel, subN]);

  const clipId = `${uid}-traj`;
  const boundNote = circleOutOfView
    ? '（円周は表示範囲外）'
    : isTinyCircle
      ? `（極小円・中心 S${subN} 付近）`
      : '';

  const pointRelationNote = !isAtEnd && diffExactZero
    ? `同位置：S${subN} = S₂₄₀（残り項の寄与が 0 のため ◎ S${subN} と ◆ S₂₄₀ は完全に同位置）`
    : !isAtEnd && !diffExactZero && (isNearPixel || isRoundedSame)
      ? `近接（別点）：S${subN} ≠ S₂₄₀（${
          isOverlapPixel
            ? `図上では ◎ S${subN} と ◆ S₂₄₀ が同一点に見えるほど近接${isRoundedSame ? '・6桁丸め同値' : ''}`
            : isNearPixel
              ? `図上で ◎ S${subN} と ◆ S₂₄₀ が近接${isRoundedSame ? '・6桁丸め同値' : ''}`
              : '6桁丸め表示は同値だが差あり'
        }、差 ≈ ${fmtMag(model.diffAbs, false)}）`
      : null;

  return (
    <>
      <div ref={wrapRef} className="p3-svg-wrap">
        <svg
          className="p3-svg" viewBox={`0 0 ${geom.W} ${geom.H}`} role="img"
          aria-label={`法 ${model.q}、s=${fmtSPlain(model.sigma, model.t)} の部分和軌道 S_1 から S_240、現在の S_${model.N}、打切り誤差上界円 E_${model.N}${boundNote}`}
        >
          <defs>
            <clipPath id={clipId}><rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} /></clipPath>
          </defs>
          <rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} fill="var(--bg-sub)" />

          {xTicks.map((xv, i) => {
            const px = geom.mapX(xv);
            const z = Math.abs(xv) < 1e-9;
            return (
              <g key={`tx-${i}`}>
                <line x1={px} y1={geom.padT} x2={px} y2={geom.padT + geom.plotH} stroke={z ? 'var(--p3-axis)' : 'var(--p3-grid)'} strokeWidth={z ? 1.25 : 1} />
                <text x={px} y={geom.padT + geom.plotH + 20} textAnchor="middle" fontSize={geom.tickFs} fill="var(--text-sub)">{formatAxisTick(xv)}</text>
              </g>
            );
          })}
          {yTicks.map((yv, i) => {
            const py = geom.mapY(yv);
            const z = Math.abs(yv) < 1e-9;
            return (
              <g key={`ty-${i}`}>
                <line x1={geom.padL} y1={py} x2={geom.padL + geom.plotW} y2={py} stroke={z ? 'var(--p3-axis)' : 'var(--p3-grid)'} strokeWidth={z ? 1.25 : 1} />
                <text x={geom.padL - 6} y={py + 3.5} textAnchor="end" fontSize={geom.tickFs} fill="var(--text-sub)">{formatAxisTick(yv)}</text>
              </g>
            );
          })}

          <g clipPath={`url(#${clipId})`}>
            <line x1={geom.padL} y1={oy} x2={geom.padL + geom.plotW} y2={oy} stroke="var(--p3-axis)" strokeWidth={1.25} />
            <line x1={ox} y1={geom.padT} x2={ox} y2={geom.padT + geom.plotH} stroke="var(--p3-axis)" strokeWidth={1.25} />

            {circleOutOfView ? (
              <rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} fill="var(--p3-secondary-soft)" fillOpacity={0.22} />
            ) : isTinyCircle ? (
              <g>
                <circle cx={snx} cy={sny} r={10.5} fill="var(--p3-secondary-soft)" fillOpacity={0.3} />
                <line x1={snx - 15.5} y1={sny} x2={snx - 10.5} y2={sny} stroke="var(--p3-secondary)" strokeWidth={1.5} strokeLinecap="round" />
                <line x1={snx + 10.5} y1={sny} x2={snx + 15.5} y2={sny} stroke="var(--p3-secondary)" strokeWidth={1.5} strokeLinecap="round" />
                <line x1={snx} y1={sny - 15.5} x2={snx} y2={sny - 10.5} stroke="var(--p3-secondary)" strokeWidth={1.5} strokeLinecap="round" />
                <line x1={snx} y1={sny + 10.5} x2={snx} y2={sny + 15.5} stroke="var(--p3-secondary)" strokeWidth={1.5} strokeLinecap="round" />
                {errRadiusPx >= 0.8 ? (
                  <circle cx={snx} cy={sny} r={errRadiusPx} fill="var(--p3-secondary-soft)" fillOpacity={0.35} stroke="var(--p3-secondary)" strokeWidth={1.1} />
                ) : null}
              </g>
            ) : (
              <circle
                cx={snx} cy={sny} r={errRadiusPx}
                fill="var(--p3-secondary-soft)" fillOpacity={0.34}
                stroke="var(--p3-secondary)" strokeWidth={1.35} strokeDasharray="5 3"
              />
            )}

            {tailPath ? <path d={tailPath} fill="none" stroke="var(--p3-muted)" strokeWidth={1.35} strokeDasharray="3 3" opacity={0.76} /> : null}
            <path d={activePath} fill="none" stroke="var(--p3-primary)" strokeWidth={1.95} strokeLinejoin="round" strokeLinecap="round" />

            <circle cx={ox} cy={oy} r={2.8} fill="var(--p3-axis)" />
            {!isAtEnd ? (
              <polygon
                points={`${s240x},${s240y - 6.0} ${s240x + 6.0},${s240y} ${s240x},${s240y + 6.0} ${s240x - 6.0},${s240y}`}
                fill="var(--p3-rose)" stroke="var(--bg-main)" strokeWidth={1.2}
              />
            ) : null}
            <circle cx={snx} cy={sny} r={8.4} fill="none" stroke="var(--p3-amber)" strokeWidth={1.8} />
            <circle cx={snx} cy={sny} r={isAtEnd ? 4.4 : 3.5} fill="var(--p3-amber)" stroke="var(--bg-main)" strokeWidth={1.2} />

            {labels.map((lb) => (
              <text key={lb.id} x={lb.x} y={lb.y} textAnchor={lb.anchor} fontSize={geom.tickFs} fontWeight={700} fill={lb.color} className="lconv-svg-label">
                {lb.text}
              </text>
            ))}
          </g>

          <rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} fill="none" stroke="var(--border)" strokeWidth={1} />
          <text x={geom.padL + geom.plotW / 2} y={geom.H - 5} textAnchor="middle" fontSize={geom.labelFs} fill="var(--text-sub)" className="p3-svg-math">
            Re（同縮尺・原点を含む）
          </text>
          <text x={geom.padL + 6} y={geom.padT - 5} textAnchor="start" fontSize={geom.labelFs - 0.4} fill="var(--text-sub)" className="p3-svg-math">Im</text>
        </svg>
      </div>

      <div className="lconv-inspect-bar" aria-live="polite">
        <span className="p3-mono">
          {isAtEnd
            ? 'N = 240（終端：現在点＝参考有限和 S₂₄₀）'
            : `|S₂₄₀ − S${subN}| ${diffExactZero ? '= 0（同位置）' : `≈ ${fmtMag(model.diffAbs, false)}`}`}
        </span>
        <span className="lconv-inspect-detail is-amber">
          理論上界 E{subN} ≈ {fmtMag(model.errorBoundN, false)}{boundNote}
        </span>
      </div>
      {pointRelationNote ? (
        <p className="lconv-status-note" aria-live="polite">{pointRelationNote}</p>
      ) : null}
    </>
  );
}

/* ============================================================================
 * メイン図解コンポーネント（fig-38-01）
 * ============================================================================ */

export function CharacterConvergenceFigure() {
  const sigmaId = useId();
  const tId = useId();
  const nId = useId();

  const [q, setQ] = useState<CharModulus>(CHAR_DEFAULT_Q);
  const [sigma, setSigma] = useState<number>(CHAR_DEFAULT_SIGMA);
  const [t, setT] = useState<number>(CHAR_DEFAULT_T);
  const [nVal, setNVal] = useState<number>(CHAR_DEFAULT_N);

  const safeSigma = snapStep(sigma, CHAR_SIGMA_MIN, CHAR_SIGMA_MAX, CHAR_SIGMA_STEP, CHAR_DEFAULT_SIGMA);
  const safeT = snapStep(t, CHAR_T_MIN, CHAR_T_MAX, CHAR_T_STEP, CHAR_DEFAULT_T);
  const safeN = clampInt(nVal, CHAR_N_MIN, CHAR_N_MAX, CHAR_DEFAULT_N);
  const model = useMemo(() => buildCharacterModel(q, safeSigma, safeT, safeN), [q, safeSigma, safeT, safeN]);

  const handleReset = () => { setQ(CHAR_DEFAULT_Q); setSigma(CHAR_DEFAULT_SIGMA); setT(CHAR_DEFAULT_T); setNVal(CHAR_DEFAULT_N); };
  const handleNextPeriod = () => setNVal((prev) => clampInt(prev + q, CHAR_N_MIN, CHAR_N_MAX, CHAR_DEFAULT_N));
  const jumpToResidue = (r: number) => {
    let target = Math.floor(safeN / q) * q + r;
    if (target < CHAR_N_MIN) target += q;
    if (target > CHAR_N_MAX) target -= q;
    setNVal(clampInt(target, CHAR_N_MIN, CHAR_N_MAX, safeN));
  };

  const subN = toSub(model.N);
  const isAtEnd = model.N === model.maxM;
  const diffExactZero = model.diff.re === 0 && model.diff.im === 0;
  const diffDigits = model.diffAbs > 0 && model.diffAbs < 1e-4 ? 8 : 6;

  const leftLegend: readonly LegendItem[] = [
    { id: 'reb', kind: 'line', color: 'primary', label: <MathInline tex="\operatorname{Re} B(n)" /> },
    { id: 'imb', kind: 'dashed', color: 'rose', label: <MathInline tex="\operatorname{Im} B(n)" /> },
    { id: 'per', kind: 'band', color: 'secondary', label: <>基本周期 <MathInline tex={`0\\le n\\le ${model.q}`} /></> },
    { id: 'mod', kind: 'ring', color: 'amber', label: <><MathInline tex={`N\\bmod ${model.q}=${model.nModQ}`} />（周期一致）</> }
  ];
  const rightLegend: readonly LegendItem[] = isAtEnd
    ? [
        { id: 'pref', kind: 'line', color: 'primary', label: <><MathInline tex="S_1\dots S_{240}" />（全区間）</> },
        { id: 'sn', kind: 'ring', color: 'amber', label: <><MathInline tex="S_{240}" />（現在・参考有限和）</> },
        { id: 'en', kind: 'band', color: 'secondary', label: <>上界円 <MathInline tex="E_{240}" /></> }
      ]
    : [
        { id: 'pref', kind: 'line', color: 'primary', label: <><MathInline tex={`S_1\\dots S_{${model.N}}`} />（現在まで）</> },
        ...(!diffExactZero
          ? [{ id: 'tail', kind: 'dashed' as const, color: 'muted' as const, label: <><MathInline tex={`S_{${model.N}}\\dots S_{240}`} />（残り参考）</> }]
          : []),
        { id: 'sn', kind: 'ring', color: 'amber', label: <><MathInline tex={`S_{${model.N}}`} />（現在）</> },
        { id: 's240', kind: 'dot', color: 'rose', label: <span className="lconv-ref-key"><MathInline tex="S_{240}" />（参考有限和）</span> },
        { id: 'en', kind: 'band', color: 'secondary', label: <>上界円 <MathInline tex={`E_{${model.N}}`} /></> }
      ];

  const chiSummary =
    model.q === 3 ? '実指標：χ(1,2)=1, −1'
      : model.q === 4 ? '実指標：χ(1,3)=1, −1'
        : model.q === 5 ? '非実指標：χ(1,2,3,4)=1, i, −i, −1'
          : '実指標：χ(1,3,5,7)=1, −1, −1, 1';

  return (
    <PartThreeFigure
      ariaLabel="図38.1 部分和の周期と L 関数の収束"
      title={<>図 38.1　部分和の周期と <MathInline tex="L" /> 関数の収束（<MathInline tex={`q=${model.q}`} />）</>}
      subtitle={
        <>
          非主指標 <MathInline tex="\chi" /> の部分和 <MathInline tex="B(n)=\sum_{m\le n}\chi(m)" /> の周期性・有界性と、
          ディリクレ級数の有限和 <MathInline tex="S_M=\sum_{m=1}^{M}\chi(m)m^{-s}" /> の軌道および部分和分による誤差上界{' '}
          <MathInline tex="E_N" /> を比較します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">
              <MathInline tex={`q=${model.q}`} />（{model.isReal ? '実指標' : '非実指標'}）・
              <MathInline tex={`s=${fmtSTex(model.sigma, model.t)}`} />・<MathInline tex={`N=${model.N}`} />
            </span>
            <div className="p3-toolbar-actions">
              <span className="p3-status-pill is-info">
                B({model.N}) = {fmtIntComplex(model.bAtN, false)}（max|B| = {model.q === 5 ? '√2' : '1'}）
              </span>
              <span className="p3-status-pill is-amber">E{subN} ≈ {fmtMag(model.errorBoundN, false)}</span>
            </div>
          </div>
        </div>
      }
      disclaimer={
        <>
          注意：本図は <MathInline tex="q\in\{3,4,5,8\}" />、<MathInline tex="0.25\le\sigma\le 2,\;|t|\le 6,\;M\le 240" />{' '}
          の有限計算の観察です。<MathInline tex="S_{240}" /> は近似用の有限和であり、
          <MathInline tex="E_N" /> は無限級数の残り <MathInline tex="|L(s,\chi)-S_N|" /> に対する部分和分の上界です（倍精度の丸め誤差は別）。
          <MathInline tex="\operatorname{Re}(s)>0" /> での収束の証明は本文を参照してください。
        </>
      }
    >
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={<>周期的部分和 <MathInline tex="B(n)=\sum_{m\le n}\chi(m)" />（<MathInline tex={`0\\le n\\le ${3 * model.q}`} />）</>}
          note={chiSummary}
          legend={leftLegend}
        >
          <PartialSumPeriodSvg model={model} />
          <div className="lconv-inspect-bar" aria-live="polite">
            <span className="p3-mono">
              N mod {model.q} = {model.nModQ} ⇒ B({model.N}) = B({model.nModQ}) = {fmtIntComplex(model.bAtN, false)}
            </span>
            <span className="lconv-inspect-detail is-secondary">
              max|B| = {model.q === 5 ? `√2 ≈ ${model.maxB.toFixed(6)}` : '1'}
            </span>
          </div>
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={<>複素平面上の部分和軌道 <MathInline tex="S_M" />（<MathInline tex="M=1\dots 240" />）</>}
          note={`s = ${fmtSPlain(model.sigma, model.t)}`}
          legend={rightLegend}
        >
          <ComplexTrajectoryPanel model={model} />
        </PartThreePlotCard>
      </PartThreeColumns>

      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作：法 <MathInline tex="q" />・点 <MathInline tex="s=\sigma+it" />・打切り <MathInline tex="N" /></h5>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>法 <MathInline tex="q" /> と指標 <MathInline tex="\chi" /></span>
              <span className="p3-mono">{model.isReal ? '実指標' : '非実指標（複素値）'}</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="法 q の選択">
              {CHAR_MODULI.map((qv) => (
                <button
                  key={qv} type="button" className={`p3-chip-btn is-sm${model.q === qv ? ' is-active' : ''}`}
                  aria-pressed={model.q === qv} onClick={() => setQ(qv)}
                >
                  q = {qv}（{qv === 5 ? '非実' : '実'}）
                </button>
              ))}
            </div>
          </div>

          <div className="p3-control-block">
            <label htmlFor={sigmaId} className="p3-control-label">
              <span>実部 <MathInline tex="\sigma=\operatorname{Re}(s)" /></span>
              <span className="p3-mono">σ = {model.sigma.toFixed(2)}</span>
            </label>
            <input
              id={sigmaId} type="range" className="p3-slider" min={CHAR_SIGMA_MIN} max={CHAR_SIGMA_MAX} step={CHAR_SIGMA_STEP} value={model.sigma}
              onChange={(e) => setSigma(snapStep(Number.parseFloat(e.target.value), CHAR_SIGMA_MIN, CHAR_SIGMA_MAX, CHAR_SIGMA_STEP, model.sigma))}
            />
            <div className="p3-btn-row" role="group" aria-label="σ の微調整">
              <button
                type="button" className="p3-chip-btn is-sm lconv-action-btn" disabled={model.sigma <= CHAR_SIGMA_MIN} aria-label="σ を 0.05 減らす"
                onClick={() => setSigma(snapStep(model.sigma - CHAR_SIGMA_STEP, CHAR_SIGMA_MIN, CHAR_SIGMA_MAX, CHAR_SIGMA_STEP, model.sigma))}
              >
                −0.05
              </button>
              <button
                type="button" className="p3-chip-btn is-sm lconv-action-btn" disabled={model.sigma >= CHAR_SIGMA_MAX} aria-label="σ を 0.05 増やす"
                onClick={() => setSigma(snapStep(model.sigma + CHAR_SIGMA_STEP, CHAR_SIGMA_MIN, CHAR_SIGMA_MAX, CHAR_SIGMA_STEP, model.sigma))}
              >
                +0.05
              </button>
            </div>
          </div>

          <div className="p3-control-block">
            <label htmlFor={tId} className="p3-control-label">
              <span>虚部 <MathInline tex="t=\operatorname{Im}(s)" /></span>
              <span className="p3-mono">t = {fmtReal(model.t, 2, false)}</span>
            </label>
            <input
              id={tId} type="range" className="p3-slider" min={CHAR_T_MIN} max={CHAR_T_MAX} step={CHAR_T_STEP} value={model.t}
              onChange={(e) => setT(snapStep(Number.parseFloat(e.target.value), CHAR_T_MIN, CHAR_T_MAX, CHAR_T_STEP, model.t))}
            />
            <div className="p3-btn-row" role="group" aria-label="t の微調整">
              <button
                type="button" className="p3-chip-btn is-sm lconv-action-btn" disabled={model.t <= CHAR_T_MIN} aria-label="t を 0.25 減らす"
                onClick={() => setT(snapStep(model.t - CHAR_T_STEP, CHAR_T_MIN, CHAR_T_MAX, CHAR_T_STEP, model.t))}
              >
                −0.25
              </button>
              <button
                type="button" className="p3-chip-btn is-sm lconv-action-btn" disabled={model.t >= CHAR_T_MAX} aria-label="t を 0.25 増やす"
                onClick={() => setT(snapStep(model.t + CHAR_T_STEP, CHAR_T_MIN, CHAR_T_MAX, CHAR_T_STEP, model.t))}
              >
                +0.25
              </button>
              <button type="button" className={`p3-chip-btn is-sm${Math.abs(model.t) < 1e-9 ? ' is-active' : ''}`} onClick={() => setT(0)}>t = 0</button>
            </div>
          </div>

          <div className="p3-control-block">
            <label htmlFor={nId} className="p3-control-label">
              <span>項数 <MathInline tex="N\in\{1,\dots,240\}" /></span>
              <span className="p3-mono">N = {model.N}（mod {model.q} = {model.nModQ}）</span>
            </label>
            <input
              id={nId} type="range" className="p3-slider" min={CHAR_N_MIN} max={CHAR_N_MAX} step={1} value={model.N}
              onChange={(e) => setNVal(clampInt(Number.parseInt(e.target.value, 10), CHAR_N_MIN, CHAR_N_MAX, model.N))}
            />
            <div className="p3-btn-row" role="group" aria-label="N の操作">
              <button
                type="button" className="p3-chip-btn is-sm lconv-action-btn" disabled={model.N <= CHAR_N_MIN} aria-label="N を 1 減らす"
                onClick={() => setNVal(clampInt(model.N - 1, CHAR_N_MIN, CHAR_N_MAX, model.N))}
              >
                −1
              </button>
              <button
                type="button" className="p3-chip-btn is-sm lconv-action-btn" disabled={model.N >= CHAR_N_MAX} aria-label="N を 1 増やす"
                onClick={() => setNVal(clampInt(model.N + 1, CHAR_N_MIN, CHAR_N_MAX, model.N))}
              >
                +1
              </button>
              <button type="button" className="p3-chip-btn is-sm lconv-action-btn" disabled={model.N + model.q > CHAR_N_MAX} onClick={handleNextPeriod}>
                次の周期へ (+{model.q})
              </button>
              <button type="button" className="p3-chip-btn is-sm is-reset" onClick={handleReset}>既定に戻す</button>
            </div>
          </div>

          <div className="p3-subhead">
            <span>1 周期の指標と部分和（剰余 r 押下で移動）</span>
            <span className="p3-kind-tag is-exact">周期 {model.q}</span>
          </div>
          <div className="lconv-table-wrap" role="region" aria-label={`法 ${model.q} の 1 周期における χ(r) と B(r) の一覧表`}>
            <table className="lconv-table">
              <thead>
                <tr>
                  <th scope="col">r (mod {model.q})</th><th scope="col">χ(r)</th><th scope="col">B(r)</th><th scope="col">|B(r)|</th>
                </tr>
              </thead>
              <tbody>
                {model.periodEntries.map((row) => (
                  <tr key={row.r} className={row.r === model.nModQ ? 'is-active' : undefined}>
                    <td>
                      <button type="button" className="lconv-row-btn" aria-label={`N mod ${model.q} = ${row.r} に移動`} onClick={() => jumpToResidue(row.r)}>
                        {row.r}
                      </button>
                    </td>
                    <td>{fmtIntComplex(row.chi, false)}</td>
                    <td>{fmtIntComplex(row.bSum, false)}</td>
                    <td>{row.bAbs === 0 ? '0' : row.bAbs === 1 ? '1' : `√2 ≈ ${row.bAbs.toFixed(4)}`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="p3-card">
          <div className="p3-subhead">
            <span>数値読取（<MathInline tex={`q=${model.q},\\; N=${model.N}`} />）</span>
            <span className="p3-kind-tag is-approx">部分和分上界</span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">入力パラメータ</dt>
              <dd className="lconv-math-flow">
                <MathInline tex={`q=${model.q}`} /><span>（{model.isReal ? '実指標' : '非実指標'}）,</span>
                <MathInline tex={`s=${fmtSTex(model.sigma, model.t)},`} />
                <MathInline tex={`|s|\\approx ${fmtReal(model.absS, 6, true)}`} />
              </dd>
              <dd className="lconv-math-flow">
                <MathInline tex={`N=${model.N},`} />
                <MathInline tex={`N\\bmod ${model.q}=${model.nModQ}`} />
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">部分和 <MathInline tex="B(N)" /> と上界 <MathInline tex="\max |B|" /></dt>
              <dd className="lconv-math-flow is-primary">
                <MathInline tex={`B(${model.N})`} />
                <MathInline tex={`=B(${model.nModQ})`} />
                <MathInline tex={`=${fmtIntComplex(model.bAtN, true)}`} />
              </dd>
              <dd className="lconv-math-flow is-secondary">
                <MathInline tex="\max_{n}|B(n)|" />
                <MathInline tex={`=${model.maxBTex}`} />
                {model.q === 5 ? <MathInline tex={`\\approx ${fmtReal(model.maxB, 6, true)}`} /> : null}
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">現在の部分和 <MathInline tex="S_N" /> と参考有限和 <MathInline tex="S_{240}" /></dt>
              <dd className="lconv-math-flow is-amber">
                <MathInline tex={`S_{${model.N}}`} />
                <MathInline tex={`\\approx ${fmtReal(model.sN.re, 6, true)}`} />
                <MathInline tex={fmtImTermTex(model.sN.im, 6)} />
              </dd>
              <dd className="lconv-math-flow is-rose">
                <MathInline tex="S_{240}" />
                <MathInline tex={`\\approx ${fmtReal(model.s240.re, 6, true)}`} />
                <MathInline tex={fmtImTermTex(model.s240.im, 6)} />
                <span>（参考用の有限和）</span>
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">参考和との差 <MathInline tex="S_{240}-S_N" /></dt>
              <dd className="lconv-math-flow">
                <MathInline tex={`S_{240}-S_{${model.N}}`} />
                {diffExactZero ? (
                  <MathInline tex="=0" />
                ) : (
                  <>
                    <MathInline tex={`\\approx ${fmtReal(model.diff.re, diffDigits, true)}`} />
                    <MathInline tex={fmtImTermTex(model.diff.im, diffDigits)} />
                  </>
                )}
              </dd>
              <dd className="lconv-math-flow">
                <MathInline tex={`|S_{240}-S_{${model.N}}|`} />
                <MathInline tex={diffExactZero ? '=0' : `\\approx ${fmtMag(model.diffAbs, true)}`} />
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">打切り誤差の厳密上界 <MathInline tex="E_N" />（部分和分）</dt>
              <dd className="lconv-math-flow is-secondary">
                <MathInline tex="E_N" />
                <MathInline tex="=(\max |B|)" />
                <MathInline tex="\bigl(1+\tfrac{|s|}{\sigma}\bigr)" />
                <MathInline tex="N^{-\sigma}" />
              </dd>
              <dd className="lconv-math-flow is-secondary">
                <MathInline tex={`|L(s,\\chi)-S_{${model.N}}|`} />
                <MathInline tex={`\\le E_{${model.N}}`} />
                <MathInline tex={`\\approx ${fmtMag(model.errorBoundN, true)}`} />
              </dd>
              <dd className="p3-readout-sub">
                <MathInline tex="E_N" /> は無限級数の残り（理論上界）で、倍精度の丸め誤差は別。参考：
                <MathInline tex={`E_{240}\\approx ${fmtMag(model.errorBound240, true)}`} />。
              </dd>
            </div>
          </dl>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
