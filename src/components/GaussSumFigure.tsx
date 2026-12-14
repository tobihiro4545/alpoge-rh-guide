import { useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { MathInline } from './Math';
import {
  PartThreeColumns, PartThreeFigure, PartThreePlotCard,
  clamp, formatAxisTick, toSuperscript, useContainerWidth,
  type LegendItem
} from './PartThreePlot';
import './GaussSumFigure.css';

/* ============================================================================
 * 定数・型定義
 * ============================================================================ */

export const GAUSS_MODULI = [3, 5, 7, 11, 13, 17] as const;
export type GaussModulus = (typeof GAUSS_MODULI)[number];
export const GAUSS_DEFAULT_Q: GaussModulus = 5;
export const GAUSS_DEFAULT_J = 1;
export const GAUSS_DEFAULT_T = 1;

export interface Complex { readonly re: number; readonly im: number; }

export interface GaussTermRow {
  readonly a: number; readonly k: number; readonly chi: Complex;
  readonly chiShortPlain: string; readonly chiTurns: number;
  readonly term: Complex; readonly partialAfter: Complex;
}

export interface NonZeroTCheck {
  readonly kt: number; readonly chiT: Complex; readonly chiTExactTex: string | null;
  readonly conjChiT: Complex; readonly conjChiTExactTex: string | null;
  readonly chiTIsReal: boolean; readonly predictedGt: Complex;
  readonly conjResidual: number; readonly altResidual: number;
}

export interface GaussSumData {
  readonly q: GaussModulus; readonly g: number; readonly j: number; readonly t: number; readonly M: number;
  readonly isPrincipal: boolean; readonly isQuadratic: boolean; readonly charOrder: number;
  readonly rows: readonly GaussTermRow[]; readonly partialSums: readonly Complex[];
  readonly currentPartial: Complex; readonly currentPartialAbs: number; readonly selectedRow: GaussTermRow | null;
  readonly fullSum: Complex; readonly fullSumAbs: number; readonly g1: Complex; readonly g1Abs: number;
  readonly sqrtQ: number; readonly sqrtCircleApplies: boolean;
  readonly tCheck: NonZeroTCheck | null; readonly absSqrtDiff: number; readonly partialToFullDiff: number;
}

/* ============================================================================
 * 純関数：原始根探索・単位根・ガウス和計算・書式整形
 * ============================================================================ */

const SUB_DIGITS = '₀₁₂₃₄₅₆₇₈₉';
const toSubscript = (n: number): string =>
  String(Math.trunc(n)).split('').map((c) => (c >= '0' && c <= '9' ? SUB_DIGITS[Number(c)] : c)).join('');
const clampInt = (v: number, lo: number, hi: number, fb: number): number =>
  Number.isFinite(v) ? clamp(Math.trunc(v), lo, hi) : clamp(Math.trunc(fb), lo, hi);

export function sanitizeGaussModulus(v: number): GaussModulus {
  for (const q of GAUSS_MODULI) if (v === q) return q;
  return GAUSS_DEFAULT_Q;
}

function gcdInt(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) { const r = x % y; x = y; y = r; }
  return x;
}

function modPow(base: number, exp: number, mod: number): number {
  let res = 1 % mod;
  let b = ((base % mod) + mod) % mod;
  for (let e = exp; e > 0; e >>>= 1) {
    if ((e & 1) === 1) res = (res * b) % mod;
    b = (b * b) % mod;
  }
  return res;
}

/** 奇素数 q に対する最小の正の原始根 g を探索して返す */
export function findSmallestPrimitiveRoot(q: number): number {
  const phi = q - 1;
  const factors: number[] = [];
  let x = phi;
  for (let p = 2; p * p <= x; p += 1) {
    if (x % p === 0) { factors.push(p); while (x % p === 0) x = Math.trunc(x / p); }
  }
  if (x > 1) factors.push(x);
  for (let g = 2; g < q; g += 1) {
    if (factors.every((p) => modPow(g, phi / p, q) !== 1)) return g;
  }
  return 1;
}

function exactCardinalTex(num: number, den: number): string | null {
  if (!Number.isFinite(num) || !Number.isFinite(den) || den <= 0) return null;
  const r = ((num % den) + den) % den;
  return r === 0 ? '1' : 2 * r === den ? '-1' : 4 * r === den ? 'i' : 4 * r === 3 * den ? '-i' : null;
}

/** e(num / den) = exp(2πi num / den)。軸上の単位根 ±1, ±i は厳密値を返す */
export function unitRootFromRational(num: number, den: number): Complex {
  if (!Number.isFinite(num) || !Number.isFinite(den) || den <= 0) return { re: 1, im: 0 };
  const r = ((num % den) + den) % den;
  if (r === 0) return { re: 1, im: 0 };
  if (2 * r === den) return { re: -1, im: 0 };
  if (4 * r === den) return { re: 0, im: 1 };
  if (4 * r === 3 * den) return { re: 0, im: -1 };
  const angle = (2 * Math.PI * r) / den;
  return { re: Math.cos(angle), im: Math.sin(angle) };
}

const cAdd = (a: Complex, b: Complex): Complex => ({ re: a.re + b.re, im: a.im + b.im });
const cSub = (a: Complex, b: Complex): Complex => ({ re: a.re - b.re, im: a.im - b.im });
const cMul = (a: Complex, b: Complex): Complex => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re });
const cAbs = (z: Complex): number => Math.hypot(z.re, z.im);
const cleanZero = (v: number, digits: number): number =>
  !Number.isFinite(v) ? Number.NaN : Math.abs(v) < 0.5 * Math.pow(10, -digits) ? 0 : v;

function fmtReal(v: number, digits: number, tex: boolean): string {
  if (!Number.isFinite(v)) return tex ? '\\text{—}' : '—';
  const c = cleanZero(v, digits);
  return c < 0 ? `${tex ? '-' : '−'}${Math.abs(c).toFixed(digits)}` : c.toFixed(digits);
}

function fmtComplex(z: Complex, digits: number, tex: boolean): string {
  if (!Number.isFinite(z.re) || !Number.isFinite(z.im)) return tex ? '\\text{—}' : '—';
  const r = cleanZero(z.re, digits);
  const im = cleanZero(z.im, digits);
  const reStr = r < 0 ? `${tex ? '-' : '−'}${Math.abs(r).toFixed(digits)}` : r.toFixed(digits);
  const sep = tex ? (im < 0 ? '-' : '+') : (im < 0 ? ' − ' : ' + ');
  return `${reStr}${sep}${Math.abs(im).toFixed(digits)}i`;
}

function formatSciTex(val: number, digits = 2): string {
  if (!Number.isFinite(val)) return '\\text{—}';
  const av = Math.abs(val);
  if (av === 0) return '0';
  let exp = Math.floor(Math.log10(av));
  let mant = av / Math.pow(10, exp);
  if (Number(mant.toFixed(digits)) >= 10) { mant /= 10; exp += 1; }
  return `${val < 0 ? '-' : ''}${mant.toFixed(digits)}\\times 10^{${exp}}`;
}

export function computeGaussSumData(qInput: number, jInput: number, tInput: number, mInput: number): GaussSumData {
  const q = sanitizeGaussModulus(qInput);
  const phi = q - 1;
  const g = findSmallestPrimitiveRoot(q);
  const j = clampInt(jInput, 0, q - 2, GAUSS_DEFAULT_J);
  const t = clampInt(tInput, 0, q - 1, GAUSS_DEFAULT_T);
  const M = clampInt(mInput, 0, q - 1, q - 1);

  const dlog = new Int32Array(q);
  dlog[0] = -1;
  for (let k = 0, pow = 1; k < phi; k += 1, pow = (pow * g) % q) dlog[pow] = k;

  const rows: GaussTermRow[] = [];
  const partialSums: Complex[] = [{ re: 0, im: 0 }];
  let acc: Complex = { re: 0, im: 0 };
  let g1: Complex = { re: 0, im: 0 };
  const den = phi * q;

  for (let a = 1; a < q; a += 1) {
    const k = dlog[a];
    const chiNum = j * k;
    const chi = unitRootFromRational(chiNum, phi);
    const chiExact = exactCardinalTex(chiNum, phi);
    const chiShortPlain = chiExact ? chiExact.replace('-', '−') : fmtComplex(chi, 4, false);
    const term = unitRootFromRational(j * k * q + a * t * phi, den);
    acc = cAdd(acc, term);
    partialSums.push(acc);
    rows.push({ a, k, chi, chiShortPlain, chiTurns: (((chiNum % phi) + phi) % phi) / phi, term, partialAfter: acc });
    g1 = cAdd(g1, unitRootFromRational(j * k * q + a * phi, den));
  }

  const isPrincipal = j === 0;
  const currentPartial = partialSums[M];
  const fullSum = partialSums[q - 1];
  const fullSumAbs = cAbs(fullSum);
  const sqrtQ = Math.sqrt(q);

  let tCheck: NonZeroTCheck | null = null;
  if (t !== 0) {
    const kt = dlog[t];
    const chiT = unitRootFromRational(j * kt, phi);
    const conjChiT: Complex = { re: chiT.re, im: chiT.im === 0 ? 0 : -chiT.im };
    const chiTIsReal = Math.abs(chiT.im) < 1e-12;
    const predictedGt = cMul(conjChiT, g1);
    const altTarget = chiTIsReal ? { re: -predictedGt.re, im: -predictedGt.im } : cMul(chiT, g1);
    tCheck = {
      kt, chiT, chiTExactTex: exactCardinalTex(j * kt, phi),
      conjChiT, conjChiTExactTex: exactCardinalTex(-j * kt, phi), chiTIsReal, predictedGt,
      conjResidual: cAbs(cSub(fullSum, predictedGt)),
      altResidual: cAbs(cSub(fullSum, altTarget))
    };
  }

  return {
    q, g, j, t, M, isPrincipal, isQuadratic: 2 * j === phi, charOrder: phi / gcdInt(j, phi),
    rows, partialSums, currentPartial, currentPartialAbs: cAbs(currentPartial),
    selectedRow: M >= 1 ? rows[M - 1] : null, fullSum, fullSumAbs, g1, g1Abs: cAbs(g1),
    sqrtQ, sqrtCircleApplies: !isPrincipal && t !== 0, tCheck,
    absSqrtDiff: Math.abs(fullSumAbs - sqrtQ), partialToFullDiff: cAbs(cSub(currentPartial, fullSum))
  };
}

/* ============================================================================
 * SVG 共通：同縮尺複素平面枠・ラベル衝突回避・操作ブロック
 * ============================================================================ */

interface LabelBox { readonly x0: number; readonly y0: number; readonly x1: number; readonly y1: number; }
interface PlacedLabel {
  readonly id: string; readonly x: number; readonly y: number;
  readonly anchor: 'start' | 'middle' | 'end'; readonly text: string; readonly color: string; readonly bold?: boolean;
}
interface PlaneGeom {
  readonly W: number; readonly H: number; readonly padL: number; readonly padT: number;
  readonly plotW: number; readonly plotH: number; readonly pxPerUnit: number;
  readonly originX: number; readonly originY: number; readonly fs: number;
  readonly mapX: (re: number) => number; readonly mapY: (im: number) => number;
}

function makePlaneGeom(isCompact: boolean, pxPerUnit: number, originX: number): PlaneGeom {
  const W = isCompact ? 310 : 450;
  const H = isCompact ? 264 : 284;
  const padL = isCompact ? 38 : 44;
  const padT = 18;
  const plotW = W - padL - (isCompact ? 14 : 18);
  const plotH = H - padT - 40;
  const originY = padT + plotH / 2;
  return {
    W, H, padL, padT, plotW, plotH, pxPerUnit, originX, originY, fs: isCompact ? 9.8 : 10.6,
    mapX: (re) => originX + re * pxPerUnit, mapY: (im) => originY - im * pxPerUnit
  };
}

function tryPlaceLabel(
  candX: number, candY: number, text: string, fontSize: number,
  anchor: 'start' | 'middle' | 'end', placed: LabelBox[], bounds: LabelBox, allowClamp = true
): { readonly x: number; readonly y: number; readonly anchor: 'start' | 'middle' | 'end' } | null {
  const estW = text.length * fontSize * 0.62 + 6;
  const estH = fontSize + 4;
  let x = candX;
  let y = candY;
  const boxOf = (px: number, py: number): LabelBox => {
    const x0 = anchor === 'start' ? px : anchor === 'end' ? px - estW : px - estW / 2;
    return { x0, y0: py - estH * 0.78, x1: x0 + estW, y1: py + estH * 0.28 };
  };
  let b = boxOf(x, y);
  if (!allowClamp && (b.x0 < bounds.x0 || b.x1 > bounds.x1 || b.y0 < bounds.y0 || b.y1 > bounds.y1)) return null;
  if (b.x0 < bounds.x0) x += bounds.x0 - b.x0;
  if (b.x1 > bounds.x1) x -= b.x1 - bounds.x1;
  if (b.y0 < bounds.y0) y += bounds.y0 - b.y0;
  if (b.y1 > bounds.y1) y -= b.y1 - bounds.y1;
  b = boxOf(x, y);
  for (const prev of placed) {
    if (b.x0 < prev.x1 + 2 && b.x1 > prev.x0 - 2 && b.y0 < prev.y1 + 2 && b.y1 > prev.y0 - 2) return null;
  }
  placed.push(b);
  return { x, y, anchor };
}

function buildNiceAxisTicks(lo: number, hi: number, maxTicks: number): number[] {
  const span = Math.max(1e-6, hi - lo);
  const step = [0.5, 1, 2, 4, 5].find((s) => span / s <= maxTicks) ?? 5;
  const ticks: number[] = [];
  for (let v = Math.ceil((lo + 1e-6) / step) * step; v <= hi - 1e-6; v += step) {
    ticks.push(Math.abs(v) < 1e-9 ? 0 : Math.round(v * 1e6) / 1e6);
  }
  return ticks;
}

function ComplexPlaneFrame({ ariaLabel, geom, xTicks, yTicks, children }: {
  readonly ariaLabel: string; readonly geom: PlaneGeom;
  readonly xTicks: readonly number[]; readonly yTicks: readonly number[]; readonly children: ReactNode;
}) {
  const clipId = `${useId()}-clip`;
  return (
    <svg className="p3-svg" viewBox={`0 0 ${geom.W} ${geom.H}`} role="img" aria-label={ariaLabel}>
      <defs><clipPath id={clipId}><rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} /></clipPath></defs>
      <rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} fill="var(--bg-sub)" />
      {xTicks.map((xv, i) => {
        const px = geom.mapX(xv);
        const z = Math.abs(xv) < 1e-9;
        return (
          <g key={`x-${i}`}>
            <line x1={px} y1={geom.padT} x2={px} y2={geom.padT + geom.plotH} stroke={z ? 'var(--p3-axis)' : 'var(--p3-grid)'} strokeWidth={z ? 1.25 : 1} />
            <text x={px} y={geom.padT + geom.plotH + 17} textAnchor="middle" fontSize={geom.fs} fill="var(--text-sub)">{formatAxisTick(xv)}</text>
          </g>
        );
      })}
      {yTicks.map((yv, i) => {
        const py = geom.mapY(yv);
        const z = Math.abs(yv) < 1e-9;
        return (
          <g key={`y-${i}`}>
            <line x1={geom.padL} y1={py} x2={geom.padL + geom.plotW} y2={py} stroke={z ? 'var(--p3-axis)' : 'var(--p3-grid)'} strokeWidth={z ? 1.25 : 1} />
            <text x={geom.padL - 6} y={py + 3.5} textAnchor="end" fontSize={geom.fs} fill="var(--text-sub)">{formatAxisTick(yv)}</text>
          </g>
        );
      })}
      <g clipPath={`url(#${clipId})`}>{children}</g>
      <rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} fill="none" stroke="var(--border)" strokeWidth={1} />
      <text x={geom.padL + geom.plotW / 2} y={geom.H - 6} textAnchor="middle" fontSize={geom.fs + 0.4} fill="var(--text-sub)" className="p3-svg-math">Re</text>
      <text x={geom.padL + 6} y={geom.padT - 5} textAnchor="start" fontSize={geom.fs + 0.2} fill="var(--text-sub)" className="p3-svg-math">Im</text>
    </svg>
  );
}

function IntSliderBlock({ label, valueText, min, max, value, decLabel, incLabel, groupLabel, onChange, extraButtons }: {
  readonly label: ReactNode; readonly valueText: string; readonly min: number; readonly max: number; readonly value: number;
  readonly decLabel: string; readonly incLabel: string; readonly groupLabel: string;
  readonly onChange: (next: number) => void; readonly extraButtons: ReactNode;
}) {
  const id = useId();
  return (
    <div className="p3-control-block">
      <label htmlFor={id} className="p3-control-label"><span>{label}</span><span className="p3-mono">{valueText}</span></label>
      <input id={id} type="range" className="p3-slider" min={min} max={max} step={1} value={value} onChange={(e) => onChange(clampInt(Number.parseInt(e.target.value, 10), min, max, value))} />
      <div className="p3-btn-row" role="group" aria-label={groupLabel}>
        <button type="button" className="p3-chip-btn is-sm gs-action-btn" disabled={value <= min} aria-label={decLabel} onClick={() => onChange(clampInt(value - 1, min, max, value))}>−1</button>
        <button type="button" className="p3-chip-btn is-sm gs-action-btn" disabled={value >= max} aria-label={incLabel} onClick={() => onChange(clampInt(value + 1, min, max, value))}>+1</button>
        {extraButtons}
      </div>
    </div>
  );
}

/* ============================================================================
 * 上段左 SVG：単位円上の χ_j(a) と χ_j(a)e(at/q) の比較
 * ============================================================================ */

interface UnitCluster {
  readonly key: string; readonly pos: Complex; readonly items: readonly GaussTermRow[];
  readonly hasSelected: boolean; readonly hasIncluded: boolean;
}

function groupUnitClusters(rows: readonly GaussTermRow[], getPos: (r: GaussTermRow) => Complex, M: number): UnitCluster[] {
  const map = new Map<string, { pos: Complex; items: GaussTermRow[] }>();
  for (const r of rows) {
    const p = getPos(r);
    const key = `${Math.round(p.re * 1e4)}:${Math.round(p.im * 1e4)}`;
    const entry = map.get(key);
    if (entry) entry.items.push(r); else map.set(key, { pos: p, items: [r] });
  }
  return Array.from(map.entries()).map(([key, { pos, items }]) => ({
    key, pos, items, hasSelected: M >= 1 && items.some((r) => r.a === M), hasIncluded: M >= 1 && items.some((r) => r.a <= M)
  }));
}

function UnitCircleComparisonSvg({ data, onSelectM }: { readonly data: GaussSumData; readonly onSelectM: (a: number) => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const isCompact = useContainerWidth(wrapRef, 420) < 330;

  const geom = useMemo(() => {
    const padL = isCompact ? 38 : 44;
    const plotW = (isCompact ? 310 : 450) - padL - (isCompact ? 14 : 18);
    const plotH = (isCompact ? 264 : 284) - 58;
    return makePlaneGeom(isCompact, Math.min(plotH, plotW) / (2 * 1.48), padL + plotW / 2);
  }, [isCompact]);

  const chiClusters = useMemo(() => groupUnitClusters(data.rows, (r) => r.chi, data.M), [data.rows, data.M]);
  const termClusters = useMemo(() => groupUnitClusters(data.rows, (r) => r.term, data.M), [data.rows, data.M]);
  const sel = data.selectedRow;

  const labels = useMemo(() => {
    const out: PlacedLabel[] = [];
    const placed: LabelBox[] = [];
    const bounds: LabelBox = { x0: geom.padL + 3, y0: geom.padT + 3, x1: geom.padL + geom.plotW - 3, y1: geom.padT + geom.plotH - 3 };
    const samePos = sel !== null && cAbs(cSub(sel.chi, sel.term)) < 1e-4;

    const placeRadial = (id: string, pos: Complex, tries: readonly (readonly [number, number])[], text: string, color: string, bold = false) => {
      const baseAng = Math.atan2(pos.im, pos.re);
      for (const [rad, dAng] of tries) {
        const ang = baseAng + dAng;
        const anc: 'start' | 'middle' | 'end' = Math.cos(ang) > 0.35 ? 'start' : Math.cos(ang) < -0.35 ? 'end' : 'middle';
        const hit = tryPlaceLabel(
          geom.originX + Math.cos(ang) * rad * geom.pxPerUnit,
          geom.originY - Math.sin(ang) * rad * geom.pxPerUnit + 3.5,
          text, geom.fs, anc, placed, bounds, dAng !== 0
        );
        if (hit) { out.push({ id, ...hit, text, color, bold }); return; }
      }
    };

    const outerTries: readonly (readonly [number, number])[] = [[1.21, 0], [1.26, 0.32], [1.26, -0.32], [1.33, 0.15]];
    const innerTries: readonly (readonly [number, number])[] = [[0.64, 0], [0.54, 0], [0.72, 0.28]];

    if (sel) {
      const cnt = termClusters.find((c) => c.hasSelected)?.items.length ?? 1;
      const selText = cnt > 1 ? `a=${sel.a} (×${cnt})` : samePos ? `a=${sel.a} (χ=z)` : `a=${sel.a}`;
      placeRadial('sel-z', sel.term, outerTries, selText, 'var(--p3-amber)', true);
      if (!samePos) placeRadial('sel-chi', sel.chi, innerTries, `χ(${sel.a})`, 'var(--p3-secondary)', true);
    }
    for (const c of termClusters) {
      if (c.hasSelected) continue;
      const text = c.items.length === 1 ? `${c.items[0].a}` : c.items.length === 2 ? `${c.items[0].a},${c.items[1].a}` : `×${c.items.length}`;
      placeRadial(`z-${c.key}`, c.pos, [[1.21, 0], [1.26, 0.26], [1.26, -0.26]], text, c.hasIncluded ? 'var(--p3-primary)' : 'var(--p3-muted)');
    }
    if (chiClusters.length <= 4) {
      for (const c of chiClusters) {
        if (c.items.length > 1) placeRadial(`chi-${c.key}`, c.pos, [[0.68, 0], [0.56, 0]], `χ×${c.items.length}`, 'var(--p3-secondary)');
      }
    }
    return out;
  }, [geom, sel, termClusters, chiClusters]);

  const twistArcPath = useMemo(() => {
    if (!sel || data.t === 0) return null;
    const delta = ((sel.a * data.t) % data.q) / data.q;
    if (delta <= 1e-6 || delta >= 1 - 1e-6) return null;
    const r = 0.36 * geom.pxPerUnit;
    const a1 = 2 * Math.PI * sel.chiTurns;
    const a2 = a1 + 2 * Math.PI * delta;
    return `M${(geom.originX + r * Math.cos(a1)).toFixed(2)},${(geom.originY - r * Math.sin(a1)).toFixed(2)} A${r.toFixed(2)},${r.toFixed(2)} 0 ${delta > 0.5 ? 1 : 0} 0 ${(geom.originX + r * Math.cos(a2)).toFixed(2)},${(geom.originY - r * Math.sin(a2)).toFixed(2)}`;
  }, [sel, data.t, data.q, geom]);

  return (
    <div ref={wrapRef} className="p3-svg-wrap">
      <ComplexPlaneFrame ariaLabel={`法 ${data.q}、j=${data.j}、t=${data.t} の単位円上の χ_j(a) と χ_j(a)e(at/q) の比較図`} geom={geom} xTicks={[-1, 0, 1]} yTicks={[-1, 0, 1]}>
        <circle cx={geom.originX} cy={geom.originY} r={geom.pxPerUnit} fill="none" stroke="var(--p3-axis)" strokeWidth={1.15} strokeDasharray="4 3" />
        {sel ? (
          <>
            <line x1={geom.originX} y1={geom.originY} x2={geom.mapX(sel.chi.re)} y2={geom.mapY(sel.chi.im)} stroke="var(--p3-secondary)" strokeWidth={1.35} strokeDasharray="3 3" opacity={0.78} />
            {twistArcPath ? <path d={twistArcPath} fill="none" stroke="var(--p3-amber)" strokeWidth={1.55} opacity={0.85} /> : null}
            <line x1={geom.originX} y1={geom.originY} x2={geom.mapX(sel.term.re)} y2={geom.mapY(sel.term.im)} stroke="var(--p3-amber)" strokeWidth={2.2} />
          </>
        ) : null}
        {chiClusters.map((c) => (
          <circle key={`cr-${c.key}`} cx={geom.mapX(c.pos.re)} cy={geom.mapY(c.pos.im)} r={c.hasSelected ? 7.2 : c.items.length > 1 ? 6.2 : 5.4} fill="none" stroke="var(--p3-secondary)" strokeWidth={c.hasSelected ? 2.4 : 1.65} />
        ))}
        {termClusters.map((c) => {
          const px = geom.mapX(c.pos.re);
          const py = geom.mapY(c.pos.im);
          const targetA = c.items[c.items.length - 1].a;
          const fill = c.hasSelected ? 'var(--p3-amber)' : c.hasIncluded ? 'var(--p3-primary)' : 'var(--p3-muted)';
          return (
            <g key={`td-${c.key}`} className="gs-svg-hit" onClick={() => onSelectM(targetA)}>
              <title>{`a=${c.items.map((r) => r.a).join(',')}（クリックで M=${targetA}）`}</title>
              {c.hasSelected ? <circle cx={px} cy={py} r={8.6} fill="none" stroke="var(--p3-amber)" strokeWidth={1.5} opacity={0.75} /> : null}
              <circle cx={px} cy={py} r={c.hasSelected ? 4.8 : c.hasIncluded ? 3.8 : 3.2} fill={fill} stroke="var(--bg-main)" strokeWidth={1.3} opacity={c.hasSelected || c.hasIncluded ? 1 : 0.65} />
            </g>
          );
        })}
        {labels.map((lb) => (
          <text key={lb.id} x={lb.x} y={lb.y} textAnchor={lb.anchor} fontSize={geom.fs} fontWeight={lb.bold ? 700 : 600} fill={lb.color}>{lb.text}</text>
        ))}
      </ComplexPlaneFrame>
    </div>
  );
}

/* ============================================================================
 * 上段右 SVG：部分和折れ線 S_0 -> ... -> S_M と終点・半径 √q 円（同縮尺）
 * ============================================================================ */

function PartialSumPathSvg({ data }: { readonly data: GaussSumData }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const isCompact = useContainerWidth(wrapRef, 420) < 330;

  const { geom, xTicks, yTicks } = useMemo(() => {
    const padL = isCompact ? 38 : 44;
    const plotW = (isCompact ? 310 : 450) - padL - (isCompact ? 14 : 18);
    const plotH = (isCompact ? 264 : 284) - 58;
    let pxPerUnit: number;
    let originX: number;
    if (data.isPrincipal && data.t === 0) {
      pxPerUnit = Math.min(plotW / (data.q + 1.5), plotH / 4.2);
      originX = padL + 1.1 * pxPerUnit;
    } else {
      let maxExt = 1.35;
      if (data.sqrtCircleApplies) maxExt = Math.max(maxExt, data.sqrtQ);
      if (data.t !== 0) maxExt = Math.max(maxExt, data.g1Abs);
      for (const s of data.partialSums) maxExt = Math.max(maxExt, Math.abs(s.re), Math.abs(s.im));
      pxPerUnit = Math.min(plotW, plotH) / (2 * maxExt * 1.24);
      originX = padL + plotW / 2;
    }
    const gObj = makePlaneGeom(isCompact, pxPerUnit, originX);
    return {
      geom: gObj,
      xTicks: buildNiceAxisTicks((gObj.padL - originX) / pxPerUnit, (gObj.padL + plotW - originX) / pxPerUnit, isCompact ? 5 : 7),
      yTicks: buildNiceAxisTicks((gObj.originY - (gObj.padT + plotH)) / pxPerUnit, (gObj.originY - gObj.padT) / pxPerUnit, isCompact ? 4 : 5)
    };
  }, [isCompact, data.isPrincipal, data.t, data.q, data.sqrtCircleApplies, data.sqrtQ, data.g1Abs, data.partialSums]);

  const toPath = (pts: readonly Complex[]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${geom.mapX(p.re).toFixed(2)},${geom.mapY(p.im).toFixed(2)}`).join(' ');
  const activePoly = data.M >= 1 ? toPath(data.partialSums.slice(0, data.M + 1)) : '';
  const remainPoly = data.M < data.q - 1 ? toPath(data.partialSums.slice(data.M)) : '';

  const lastArrow = useMemo(() => {
    if (data.M < 1) return null;
    const x1 = geom.mapX(data.partialSums[data.M - 1].re);
    const y1 = geom.mapY(data.partialSums[data.M - 1].im);
    const x2 = geom.mapX(data.partialSums[data.M].re);
    const y2 = geom.mapY(data.partialSums[data.M].im);
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (len < 10) return { x1, y1, x2, y2, head: null };
    const ux = (x2 - x1) / len;
    const uy = (y2 - y1) / len;
    const tx = x2 - ux * 5.2;
    const ty = y2 - uy * 5.2;
    const bx = tx - ux * 7.5;
    const by = ty - uy * 7.5;
    return { x1, y1, x2, y2, head: `${tx.toFixed(2)},${ty.toFixed(2)} ${(bx - uy * 3.8).toFixed(2)},${(by + ux * 3.8).toFixed(2)} ${(bx + uy * 3.8).toFixed(2)},${(by - ux * 3.8).toFixed(2)}` };
  }, [data.partialSums, data.M, geom]);

  const showG1Marker = !data.isPrincipal && data.t >= 2;
  const isAtFull = data.M === data.q - 1;
  const subM = toSubscript(data.M);
  const subT = toSubscript(data.t);

  const labels = useMemo(() => {
    const out: PlacedLabel[] = [];
    const placed: LabelBox[] = [];
    const bounds: LabelBox = { x0: geom.padL + 4, y0: geom.padT + 4, x1: geom.padL + geom.plotW - 4, y1: geom.padT + geom.plotH - 4 };
    const placeNear = (id: string, z: Complex, text: string, color: string, bold = false) => {
      const px = geom.mapX(z.re);
      const py = geom.mapY(z.im);
      const dx = z.re >= 0 ? 10 : -10;
      const dy = z.im >= 0 ? -10 : 12;
      for (const [ox, oy, anc] of [[dx, dy, dx > 0 ? 'start' : 'end'], [dx, -dy, dx > 0 ? 'start' : 'end'], [-dx, dy, dx > 0 ? 'end' : 'start'], [-dx, -dy, dx > 0 ? 'end' : 'start']] as const) {
        const hit = tryPlaceLabel(px + ox, py + oy, text, geom.fs, anc, placed, bounds);
        if (hit) { out.push({ id, ...hit, text, color, bold }); return; }
      }
    };

    const sameAsFull = cAbs(cSub(data.fullSum, data.currentPartial)) <= 1e-4;
    const smLabel = data.M === 0 ? (sameAsFull ? `S₀=G${subT}=0` : 'S₀=0') : isAtFull ? `S${subM}=G${subT}` : `S${subM}`;
    placeNear('sm', data.currentPartial, smLabel, data.M === 0 ? 'var(--p3-muted)' : 'var(--p3-amber)', true);
    if (!isAtFull && !sameAsFull) placeNear('gt', data.fullSum, `G${subT}`, 'var(--p3-rose)', true);
    if (showG1Marker && cAbs(cSub(data.g1, data.fullSum)) > 1e-4) placeNear('g1', data.g1, 'G₁', 'var(--p3-violet)');

    if (data.sqrtCircleApplies) {
      const r = data.sqrtQ;
      for (const [rx, ry] of [[0.72 * r, 0.72 * r], [-0.72 * r, 0.72 * r], [0.72 * r, -0.72 * r], [-0.72 * r, -0.72 * r]] as const) {
        const hit = tryPlaceLabel(geom.mapX(rx) + (rx >= 0 ? 6 : -6), geom.mapY(ry) + (ry >= 0 ? -4 : 12), `|z|=√${data.q}`, geom.fs - 0.3, rx >= 0 ? 'start' : 'end', placed, bounds);
        if (hit) { out.push({ id: 'sqrt-r', ...hit, text: `|z|=√${data.q}`, color: 'var(--p3-secondary)', bold: true }); break; }
      }
    }
    return out;
  }, [geom, data.M, data.q, data.currentPartial, data.fullSum, data.g1, data.sqrtCircleApplies, data.sqrtQ, isAtFull, showG1Marker, subM, subT]);

  const g1x = geom.mapX(data.g1.re);
  const g1y = geom.mapY(data.g1.im);

  return (
    <div ref={wrapRef} className="p3-svg-wrap">
      <ComplexPlaneFrame ariaLabel={`法 ${data.q}、j=${data.j}、t=${data.t} の部分和折れ線 S_0 から S_${data.M} および全和 G_${data.t} の複素平面図`} geom={geom} xTicks={xTicks} yTicks={yTicks}>
        {data.sqrtCircleApplies ? <circle cx={geom.originX} cy={geom.originY} r={data.sqrtQ * geom.pxPerUnit} fill="none" stroke="var(--p3-secondary)" strokeWidth={1.45} strokeDasharray="5 3" opacity={0.9} /> : null}
        {showG1Marker ? (
          <>
            <line x1={geom.originX} y1={geom.originY} x2={g1x} y2={g1y} stroke="var(--p3-violet)" strokeWidth={1.15} strokeDasharray="2.5 3" opacity={0.75} />
            <polygon points={`${g1x},${g1y - 4.8} ${g1x + 4.8},${g1y} ${g1x},${g1y + 4.8} ${g1x - 4.8},${g1y}`} fill="var(--p3-violet)" stroke="var(--bg-main)" strokeWidth={1.2} />
          </>
        ) : null}
        {remainPoly ? <path d={remainPoly} fill="none" stroke="var(--p3-muted)" strokeWidth={1.45} strokeDasharray="4 3" opacity={0.58} /> : null}
        {activePoly ? <path d={activePoly} fill="none" stroke="var(--p3-primary)" strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" /> : null}
        {data.partialSums.slice(1, data.M).map((pt, idx) => (
          <circle key={`v-${idx + 1}`} cx={geom.mapX(pt.re)} cy={geom.mapY(pt.im)} r={2.6} fill="var(--p3-primary)" stroke="var(--bg-main)" strokeWidth={1} />
        ))}
        {lastArrow ? (
          <>
            <line x1={lastArrow.x1} y1={lastArrow.y1} x2={lastArrow.x2} y2={lastArrow.y2} stroke="var(--p3-amber)" strokeWidth={2.7} strokeLinecap="round" />
            {lastArrow.head ? <polygon points={lastArrow.head} fill="var(--p3-amber)" /> : null}
          </>
        ) : null}
        <circle cx={geom.originX} cy={geom.originY} r={3.4} fill="var(--bg-main)" stroke="var(--p3-axis)" strokeWidth={1.6} />
        {!isAtFull ? <circle cx={geom.mapX(data.fullSum.re)} cy={geom.mapY(data.fullSum.im)} r={5.2} fill="var(--bg-main)" stroke="var(--p3-rose)" strokeWidth={2} /> : null}
        {isAtFull ? <circle cx={geom.mapX(data.currentPartial.re)} cy={geom.mapY(data.currentPartial.im)} r={7.8} fill="none" stroke="var(--p3-rose)" strokeWidth={1.7} /> : null}
        <circle cx={geom.mapX(data.currentPartial.re)} cy={geom.mapY(data.currentPartial.im)} r={5} fill={data.M === 0 ? 'var(--p3-muted)' : 'var(--p3-amber)'} stroke="var(--bg-main)" strokeWidth={1.5} />
        {labels.map((lb) => (
          <text key={lb.id} x={lb.x} y={lb.y} textAnchor={lb.anchor} fontSize={geom.fs} fontWeight={lb.bold ? 700 : 600} fill={lb.color}>{lb.text}</text>
        ))}
      </ComplexPlaneFrame>
    </div>
  );
}

/* ============================================================================
 * メイン図解コンポーネント：fig-34-01（ガウス和を複素平面で足す）
 * ============================================================================ */

export function GaussSumFigure() {
  const [q, setQ] = useState<GaussModulus>(GAUSS_DEFAULT_Q);
  const [j, setJ] = useState<number>(GAUSS_DEFAULT_J);
  const [t, setT] = useState<number>(GAUSS_DEFAULT_T);
  const [m, setM] = useState<number>(GAUSS_DEFAULT_Q - 1);

  const data = useMemo(() => computeGaussSumData(q, j, t, m), [q, j, t, m]);
  const quadJ = (data.q - 1) / 2;
  const isAtFull = data.M === data.q - 1;
  const subM = toSubscript(data.M);
  const subT = toSubscript(data.t);

  const handleSelectQ = (nextQ: GaussModulus) => {
    setQ(nextQ);
    setJ((prev) => clampInt(prev, 0, nextQ - 2, GAUSS_DEFAULT_J));
    setT((prev) => clampInt(prev, 0, nextQ - 1, GAUSS_DEFAULT_T));
    setM((prev) => (prev === data.q - 1 ? nextQ - 1 : clampInt(prev, 0, nextQ - 1, nextQ - 1)));
  };

  const handleReset = () => { setQ(GAUSS_DEFAULT_Q); setJ(GAUSS_DEFAULT_J); setT(GAUSS_DEFAULT_T); setM(GAUSS_DEFAULT_Q - 1); };

  const regimeBadge = data.isPrincipal
    ? { cls: 'is-amber', text: data.t === 0 ? `主指標（非原始）・t=0 → G₀=${data.q - 1}` : '主指標（非原始）・t≠0 → Gₜ=−1' }
    : data.t === 0
      ? { cls: 'is-info', text: '非主指標（原始）・t=0 → G₀=0' }
      : { cls: 'is-ok', text: `原始・t≠0 → |G${subT}|=|G₁|=√${data.q}` };

  const charKindLabel = data.isPrincipal ? '主指標・非原始' : data.isQuadratic ? '二次指標・原始（実）' : `非主・原始（位数 ${data.charOrder}）`;

  const leftLegend: readonly LegendItem[] = [
    { id: 'chi', kind: 'ring', color: 'secondary', label: <MathInline tex="\chi_j(a)" /> },
    { id: 'in', kind: 'dot', color: 'primary', label: <><MathInline tex="\chi_j(a)e(at/q)" />（<MathInline tex="a\le M" />）</> },
    { id: 'out', kind: 'dot', color: 'muted', label: <>未加算（<MathInline tex="a>M" />）</> },
    { id: 'sel', kind: 'dot', color: 'amber', label: data.M === 0 ? '未選択（M=0）' : <>選択項 <MathInline tex={`a=${data.M}`} /></> }
  ];

  const rightLegend: readonly LegendItem[] = [
    { id: 'path', kind: 'line', color: 'primary', label: <>部分和 <MathInline tex={`S_0\\to S_{${data.M}}`} /></> },
    { id: 'step', kind: 'line', color: 'amber', label: data.M === 0 ? <>空和 <MathInline tex="S_0=0" /></> : <>最終項 <MathInline tex={`z_{${data.M}}`} /></> },
    { id: 'full', kind: 'ring', color: 'rose', label: <>全和 <MathInline tex={`G_{${data.t}}`} /></> },
    ...(data.sqrtCircleApplies ? [{ id: 'sqrt', kind: 'dashed' as const, color: 'secondary' as const, label: <>半径 <MathInline tex={`\\sqrt{${data.q}}`} /> 円</> }] : []),
    ...(!data.isPrincipal && data.t >= 2 ? [{ id: 'g1', kind: 'dot' as const, color: 'violet' as const, label: <>基準 <MathInline tex="G_1" /></> }] : [])
  ];

  return (
    <PartThreeFigure
      ariaLabel="図34.1 ガウス和を複素平面で足す"
      title={<>図 34.1　ガウス和を複素平面で足す（奇素数法 <MathInline tex={`q=${data.q}`} />）</>}
      subtitle={
        <>
          最小の正の原始根 <MathInline tex={`g=${data.g}`} /> から <MathInline tex="\chi_j(g^k)=e(jk/(q-1))" />（<MathInline tex="\chi_j(0)=0" />）を作り、単位円上の各項と部分和{' '}
          <MathInline tex="S_M=\sum_{a=1}^{M}\chi_j(a)e(at/q)" />、全和 <MathInline tex="G_t=S_{q-1}" /> を連動表示します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">
              現在：<MathInline tex={`q=${data.q}`} />（<MathInline tex={`g=${data.g}`} />）・<MathInline tex={`j=${data.j}`} />・<MathInline tex={`t=${data.t}`} />・<MathInline tex={`M=${data.M}`} />/{data.q - 1}
            </span>
            <div className="p3-toolbar-actions">
              <span className={`p3-status-pill ${regimeBadge.cls}`}>{regimeBadge.text}</span>
              <span className={`p3-status-pill ${isAtFull ? 'is-ok' : 'is-amber'}`}>
                {data.M === 0 ? 'M=0（未選択・空和）' : isAtFull ? `全和到達 (M=${data.q - 1})` : `途中部分和 (M<${data.q - 1})`}
              </span>
            </div>
          </div>
        </div>
      }
      disclaimer={
        <>
          注意：本図は表示範囲の奇素数法 <MathInline tex="q\in\{3,5,7,11,13,17\}" /> に対する倍精度近似の観察であり、すべての法や指標に対する一般の証明の代わりにはなりません。厳密な証明は本文の定理 34.1 を参照してください。
        </>
      }
    >
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={<>単位円上の <MathInline tex="\chi_j(a)" /> と <MathInline tex="\chi_j(a)e(at/q)" /></>}
          note={data.M === 0 ? 'M=0：項未選択' : `選択 a=${data.M}（${data.g}${toSuperscript(data.selectedRow?.k ?? 0)} ≡ ${data.M}）`}
          legend={leftLegend}
        >
          <UnitCircleComparisonSvg data={data} onSelectM={setM} />
          <div className="gs-inspect-bar" aria-live="polite">
            {data.selectedRow ? (
              <>
                <span className="p3-mono">a={data.selectedRow.a} ({data.g}{toSuperscript(data.selectedRow.k)}): χ={data.selectedRow.chiShortPlain}</span>
                <span className="gs-inspect-detail is-amber">z{toSubscript(data.selectedRow.a)} ≈ {fmtComplex(data.selectedRow.term, 4, false)}</span>
              </>
            ) : (
              <>
                <span className="p3-mono">M = 0（項未選択）</span>
                <span className="gs-inspect-detail">M を増やすか表の a を押すと選択項を強調</span>
              </>
            )}
          </div>
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={<>部分和折れ線 <MathInline tex="S_M" /> と全和 <MathInline tex={`G_{${data.t}}`} /></>}
          note={data.sqrtCircleApplies ? `同縮尺・半径 √${data.q} ≈ ${fmtReal(data.sqrtQ, 4, false)}` : '同縮尺・√q 円は適用外'}
          legend={rightLegend}
        >
          <PartialSumPathSvg data={data} />
          <div className="gs-inspect-bar" aria-live="polite">
            <span className="p3-mono">{data.M === 0 ? 'S₀ = 0' : `S${subM} ≈ ${fmtComplex(data.currentPartial, 4, false)}`}</span>
            <span className={`gs-inspect-detail ${isAtFull ? 'is-secondary' : 'is-rose'}`}>
              {isAtFull ? `|G${subT}| ≈ ${fmtReal(data.fullSumAbs, 5, false)}` : `|S${subM}| ≈ ${fmtReal(data.currentPartialAbs, 4, false)}（全和 G${subT} と別）`}
            </span>
          </div>
        </PartThreePlotCard>
      </PartThreeColumns>

      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作と各項一覧（<MathInline tex="q,j,t,M" />）</h5>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>奇素数法 <MathInline tex="q" /></span>
              <span className="p3-mono">最小原始根 g = {data.g}（φ({data.q}) = {data.q - 1}）</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="奇素数法 q の選択">
              {GAUSS_MODULI.map((mod) => (
                <button key={mod} type="button" className={`p3-chip-btn is-sm${data.q === mod ? ' is-active' : ''}`} aria-pressed={data.q === mod} onClick={() => handleSelectQ(mod)}>q = {mod}</button>
              ))}
            </div>
          </div>

          <IntSliderBlock
            label={<>指標番号 <MathInline tex={`j\\in\\{0,\\dots,${data.q - 2}\\}`} /></>}
            valueText={`j = ${data.j}（${charKindLabel}）`}
            min={0} max={data.q - 2} value={data.j} decLabel="j を 1 減らす" incLabel="j を 1 増やす" groupLabel="指標 j の切替" onChange={setJ}
            extraButtons={
              <>
                <button type="button" className={`p3-chip-btn is-sm${data.isPrincipal ? ' is-active' : ''}`} aria-pressed={data.isPrincipal} onClick={() => setJ(0)}>主指標 (j=0)</button>
                <button type="button" className={`p3-chip-btn is-sm${data.isQuadratic ? ' is-active' : ''}`} aria-pressed={data.isQuadratic} onClick={() => setJ(quadJ)}>二次指標 (j={quadJ})</button>
                <button type="button" className="p3-chip-btn is-sm is-reset" onClick={handleReset}>既定</button>
              </>
            }
          />

          <IntSliderBlock
            label={<>周波数 <MathInline tex={`t\\in\\{0,\\dots,${data.q - 1}\\}`} /></>}
            valueText={`t = ${data.t}${data.tCheck ? `（${data.g}${toSuperscript(data.tCheck.kt)} ≡ ${data.t}）` : '（零周波数）'}`}
            min={0} max={data.q - 1} value={data.t} decLabel="t を 1 減らす" incLabel="t を 1 増やす" groupLabel="周波数 t の切替" onChange={setT}
            extraButtons={
              <>
                <button type="button" className={`p3-chip-btn is-sm${data.t === 0 ? ' is-active' : ''}`} aria-pressed={data.t === 0} onClick={() => setT(0)}>t = 0</button>
                <button type="button" className={`p3-chip-btn is-sm${data.t === 1 ? ' is-active' : ''}`} aria-pressed={data.t === 1} onClick={() => setT(1)}>t = 1</button>
                <button type="button" className={`p3-chip-btn is-sm${data.t === data.g ? ' is-active' : ''}`} aria-pressed={data.t === data.g} onClick={() => setT(data.g)}>t = g ({data.g})</button>
              </>
            }
          />

          <IntSliderBlock
            label={<>部分和の終端 <MathInline tex={`M\\in\\{0,\\dots,${data.q - 1}\\}`} /></>}
            valueText={`M = ${data.M}${data.M === 0 ? '（未選択・空和）' : isAtFull ? '（全和）' : '（部分和）'}`}
            min={0} max={data.q - 1} value={data.M} decLabel="M を 1 減らす" incLabel="M を 1 増やす" groupLabel="部分和終端 M の切替" onChange={setM}
            extraButtons={
              <>
                <button type="button" className={`p3-chip-btn is-sm${data.M === 0 ? ' is-active' : ''}`} aria-pressed={data.M === 0} onClick={() => setM(0)}>M = 0 (空和)</button>
                <button type="button" className={`p3-chip-btn is-sm${isAtFull ? ' is-active' : ''}`} aria-pressed={isAtFull} onClick={() => setM(data.q - 1)}>M = {data.q - 1} (全和)</button>
              </>
            }
          />

          <div className="p3-subhead">
            <span>各項の追跡（行の a 押下で M を移動）</span>
            <span className="p3-kind-tag is-approx">a = 1..{data.q - 1}</span>
          </div>
          <div className="gs-table-wrap" role="region" aria-label={`法 ${data.q}、j=${data.j}、t=${data.t} における各項と部分和の一覧表`}>
            <table className="gs-table">
              <thead><tr><th scope="col">a</th><th scope="col">{data.g}ᵏ</th><th scope="col">χⱼ(a)</th><th scope="col">χⱼ(a)e(at/q)</th><th scope="col">Sₐ</th></tr></thead>
              <tbody>
                {data.rows.map((row) => (
                  <tr key={row.a} className={row.a === data.M ? 'is-active' : row.a > data.M ? 'is-after' : undefined}>
                    <td><button type="button" className="gs-row-btn" onClick={() => setM(row.a)} aria-label={`部分和終端 M を ${row.a} に設定`}>{row.a}</button></td>
                    <td>{data.g}{toSuperscript(row.k)}</td>
                    <td className="gs-cell-secondary">{row.chiShortPlain}</td>
                    <td className="gs-cell-primary">{fmtComplex(row.term, 4, false)}</td>
                    <td>{fmtComplex(row.partialAfter, 4, false)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="p3-card">
          <div className="p3-subhead"><span>数値読取・定理 34.1 の照合</span><span className="p3-kind-tag is-approx">倍精度近似</span></div>
          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">条件区分（原始性・周波数）</dt>
              <dd className="gs-math-flow">
                <MathInline tex={`q=${data.q},`} /><MathInline tex={`g=${data.g},`} /><MathInline tex={`j=${data.j},`} /><MathInline tex={`t=${data.t},`} /><MathInline tex="\chi_j(0)=0" />
              </dd>
              <dd className="p3-readout-sub">
                {data.isPrincipal
                  ? data.t === 0
                    ? `主指標 χ₀ は非原始・t=0 のため全和 G₀ = q−1 = ${data.q - 1}（|G₁|=√q は対象外）。`
                    : `主指標 χ₀ は非原始・t≠0 のため全和 G${subT} = −1（|G${subT}|=1 ≠ √${data.q}、原始条件外）。`
                  : data.t === 0
                    ? '非主指標 χⱼ は原始ですが t=0 のため直交性で全和 G₀ = 0（|Gₜ|=√q は t≠0 の主張）。'
                    : `非主指標 χⱼ は原始かつ t≠0 のため定理 34.1 より全和で |G${subT}| = |G₁| = √${data.q}。`}
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">現在の部分和 <MathInline tex={`S_{${data.M}}`} />（{data.M === 0 ? '空和・未選択' : isAtFull ? '全和と一致' : '途中経過'}）</dt>
              {data.M === 0 ? (
                <dd className="gs-math-flow"><MathInline tex="S_0=0," /><MathInline tex="|S_0|=0" /></dd>
              ) : (
                <>
                  <dd className="gs-math-flow is-amber"><MathInline tex={`S_{${data.M}}`} /><MathInline tex={`\\approx ${fmtComplex(data.currentPartial, 6, true)}`} /></dd>
                  <dd className="gs-math-flow">
                    <MathInline tex={`|S_{${data.M}}|`} /><MathInline tex={`\\approx ${fmtReal(data.currentPartialAbs, 6, true)}`} />
                    {!isAtFull ? (<><MathInline tex={`,\\; |S_{${data.M}}-G_{${data.t}}|`} /><MathInline tex={`\\approx ${fmtReal(data.partialToFullDiff, 6, true)}`} /></>) : null}
                  </dd>
                </>
              )}
              <dd className="p3-readout-sub">
                {data.selectedRow
                  ? `選択項 a=${data.selectedRow.a} (${data.g}${toSuperscript(data.selectedRow.k)}): χⱼ(${data.selectedRow.a})=${data.selectedRow.chiShortPlain}、z${toSubscript(data.selectedRow.a)} ≈ ${fmtComplex(data.selectedRow.term, 4, false)}。`
                  : 'M=0 のため各項は未選択。全和 Gₜ は a=1..q−1 すべての和です。'}
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">全和 <MathInline tex={`G_{${data.t}}=S_{${data.q - 1}}`} /> と絶対値の照合</dt>
              <dd className="gs-math-flow is-rose"><MathInline tex={`G_{${data.t}}`} /><MathInline tex={`\\approx ${fmtComplex(data.fullSum, 6, true)}`} /></dd>
              <dd className="gs-math-flow"><MathInline tex={`|G_{${data.t}}|`} /><MathInline tex={`\\approx ${fmtReal(data.fullSumAbs, 6, true)}`} /></dd>
              {data.sqrtCircleApplies ? (
                <>
                  <dd className="gs-math-flow is-secondary">
                    <MathInline tex="|G_1|" /><MathInline tex={`=|G_{${data.t}}|`} /><MathInline tex={`=\\sqrt{${data.q}}`} /><MathInline tex={`\\approx ${fmtReal(data.sqrtQ, 6, true)}`} />
                  </dd>
                  <dd className="gs-math-flow"><MathInline tex={`\\bigl||G_{${data.t}}|-\\sqrt{${data.q}}\\bigr|`} /><MathInline tex={`\\approx ${formatSciTex(data.absSqrtDiff, 2)}`} /></dd>
                </>
              ) : (
                <dd className="gs-math-flow is-secondary">
                  {data.isPrincipal ? (
                    data.t === 0 ? (
                      <><span>理論</span><MathInline tex="G_0" /><MathInline tex={`=q-1=${data.q - 1},`} /><MathInline tex="|G_0-(q-1)|" /><MathInline tex={`\\approx ${formatSciTex(cAbs(cSub(data.fullSum, { re: data.q - 1, im: 0 })), 2)}`} /></>
                    ) : (
                      <><span>理論</span><MathInline tex={`G_{${data.t}}=-1,`} /><MathInline tex={`|G_{${data.t}}+1|`} /><MathInline tex={`\\approx ${formatSciTex(cAbs(cSub(data.fullSum, { re: -1, im: 0 })), 2)}`} /></>
                    )
                  ) : (
                    <><span>理論</span><MathInline tex="G_0=0," /><MathInline tex="|G_0|" /><MathInline tex={`\\approx ${formatSciTex(data.fullSumAbs, 2)}`} /></>
                  )}
                </dd>
              )}
              <dd className="p3-readout-sub">
                {isAtFull
                  ? 'M=q−1 のため部分和終点と全和が一致（理論値は =、倍精度の丸め値は ≈ で表記）。'
                  : `途中部分和 S${subM} は全和 G${subT} と異なります。定理 34.1 は全和（M=${data.q - 1}）の性質です。`}
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">共役変換 <MathInline tex="G_t=\overline{\chi_j(t)}\,G_1" /> と符号照合</dt>
              {data.tCheck ? (
                <>
                  <dd className="gs-math-flow">
                    <MathInline tex={`\\chi_{${data.j}}(${data.t})`} />
                    <MathInline tex={data.tCheck.chiTExactTex ? `=${data.tCheck.chiTExactTex},` : `\\approx ${fmtComplex(data.tCheck.chiT, 6, true)},`} />
                    <MathInline tex={`\\overline{\\chi_{${data.j}}(${data.t})}`} />
                    <MathInline tex={data.tCheck.conjChiTExactTex ? `=${data.tCheck.conjChiTExactTex}` : `\\approx ${fmtComplex(data.tCheck.conjChiT, 6, true)}`} />
                  </dd>
                  <dd className="gs-math-flow"><MathInline tex="G_1" /><MathInline tex={`\\approx ${fmtComplex(data.g1, 6, true)}`} /></dd>
                  <dd className="gs-math-flow is-primary"><MathInline tex={`\\overline{\\chi_{${data.j}}(${data.t})}\\,G_1`} /><MathInline tex={`\\approx ${fmtComplex(data.tCheck.predictedGt, 6, true)}`} /></dd>
                  <dd className="gs-math-flow"><MathInline tex={`|G_{${data.t}}-\\overline{\\chi_{${data.j}}(${data.t})}G_1|`} /><MathInline tex={`\\approx ${formatSciTex(data.tCheck.conjResidual, 2)}`} /></dd>
                  <dd className="gs-math-flow is-amber">
                    <MathInline tex={data.tCheck.chiTIsReal ? `|G_{${data.t}}-(-\\chi_{${data.j}}(${data.t}))G_1|` : `|G_{${data.t}}-\\chi_{${data.j}}(${data.t})G_1|`} />
                    <MathInline tex={`\\approx ${fmtReal(data.tCheck.altResidual, 6, true)}`} />
                  </dd>
                  <dd className="p3-readout-sub">
                    {data.tCheck.chiTIsReal
                      ? `χⱼ(${data.t}) は実数値（符号 ${data.tCheck.chiT.re > 0 ? '+1' : '−1'}）のため共役も同値。反対符号では差 ${fmtReal(data.tCheck.altResidual, 4, false)}。`
                      : `虚部の符号が反転した共役 χ̄ⱼ(${data.t}) が一致（非共役 χⱼ(${data.t})G₁ とは差 ${fmtReal(data.tCheck.altResidual, 4, false)}）。`}
                  </dd>
                </>
              ) : (
                <dd className="p3-readout-sub">t = 0（χⱼ(0)=0）のため Gₜ = χ̄ⱼ(t)G₁ の適用外。主指標では G₀ = q−1、非主指標では直交性より G₀ = 0。</dd>
              )}
            </div>
          </dl>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
