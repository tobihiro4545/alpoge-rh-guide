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
import { MathInline } from './Math';
import './ChapterNineFigures.css';

/* ============================================================================
 * 共通型・ユーティリティ（検算可能な純関数群）
 * ============================================================================ */

export interface Complex {
  re: number;
  im: number;
}

interface Point2D {
  x: number;
  y: number;
}

const TWO_PI = 2 * Math.PI;
const BOUNDARY_EPS = 1e-6;
const ZERO_TOL = 1e-12;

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

function finiteOr(v: number, fallback: number): number {
  return Number.isFinite(v) ? v : fallback;
}

function snapToStep(v: number, step: number, lo: number, hi: number, decimals: number): number {
  const clamped = clamp(finiteOr(v, lo), lo, hi);
  const snapped = Math.round(clamped / step) * step;
  return Number(clamp(snapped, lo, hi).toFixed(decimals));
}

function formatAxisTick(v: number): string {
  if (Math.abs(v) < 1e-9) return '0';
  const sign = v < 0 ? '−' : '';
  const av = Math.abs(v);
  if (Math.abs(av - Math.round(av)) < 1e-6) return `${sign}${Math.round(av)}`;
  if (Math.abs(av * 10 - Math.round(av * 10)) < 1e-5) return `${sign}${av.toFixed(1)}`;
  return `${sign}${av.toFixed(2)}`;
}

function formatSigned(val: number, digits = 3): string {
  if (!Number.isFinite(val)) return '—';
  const thresh = 0.5 * Math.pow(10, -digits);
  const clean = Math.abs(val) < thresh ? 0 : val;
  const sign = clean < 0 ? '−' : '';
  return `${sign}${Math.abs(clean).toFixed(digits)}`;
}

function formatSignedWithPlus(val: number, digits = 3): string {
  if (!Number.isFinite(val)) return '—';
  const thresh = 0.5 * Math.pow(10, -digits);
  const clean = Math.abs(val) < thresh ? 0 : val;
  const sign = clean < 0 ? '−' : clean > 0 ? '+' : '';
  return `${sign}${Math.abs(clean).toFixed(digits)}`;
}

function formatRepresentativeArg(arg: number): string {
  if (!Number.isFinite(arg)) return '—';
  if (Math.abs(Math.abs(arg) - Math.PI) < 1e-9) {
    return 'π（−π と mod 2π で同値、負の実軸上）';
  }
  if (Math.abs(Number(arg.toFixed(3))) > Math.PI) {
    return arg > 0
      ? '約 π（π 未満、3 桁丸め 3.142）'
      : '約 −π（−π 超、3 桁丸め −3.142）';
  }
  return `${formatSigned(arg, 3)}（区間 (−π, π] 内の代表値）`;
}

function formatCompactValue(val: number, digits = 4): string {
  if (!Number.isFinite(val)) return '—';
  const av = Math.abs(val);
  if (av === 0) return (0).toFixed(digits);
  const sign = val < 0 ? '−' : '';
  if (av >= 1e5 || (av > 0 && av < 1e-4)) {
    const exp = Math.floor(Math.log10(av));
    const mant = (av / Math.pow(10, exp)).toFixed(2);
    return `${sign}${mant} × 10${toSuperscript(exp)}`;
  }
  return `${sign}${av.toFixed(digits)}`;
}

function formatComplex(c: Complex | null, digits = 3): string {
  if (!c || !Number.isFinite(c.re) || !Number.isFinite(c.im)) return '—';
  const thresh = 0.5 * Math.pow(10, -digits);
  const reClean = Math.abs(c.re) < thresh ? 0 : c.re;
  const imClean = Math.abs(c.im) < thresh ? 0 : c.im;
  const reStr = `${reClean < 0 ? '−' : ''}${Math.abs(reClean).toFixed(digits)}`;
  const op = imClean < 0 ? ' − ' : ' + ';
  const imStr = `${Math.abs(imClean).toFixed(digits)}i`;
  return `${reStr}${op}${imStr}`;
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
    const rounded = Math.abs(v) < step * 1e-6 ? 0 : Number(v.toFixed(6));
    ticks.push(rounded);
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
  if (hasZero !== undefined) {
    kept.push(hasZero);
  }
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
  length = 8.5,
  halfWidth = 4.2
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

/** Liang-Barsky による 2 次元線分と矩形領域の厳密クリッピング */
function clipSegmentToBox(
  p0: Point2D,
  p1: Point2D,
  minX: number,
  maxX: number,
  minY: number,
  maxY: number
): [Point2D, Point2D] | null {
  if (
    !Number.isFinite(p0.x) ||
    !Number.isFinite(p0.y) ||
    !Number.isFinite(p1.x) ||
    !Number.isFinite(p1.y)
  ) {
    return null;
  }
  const dx = p1.x - p0.x;
  const dy = p1.y - p0.y;
  let t0 = 0;
  let t1 = 1;

  const checks: readonly [number, number][] = [
    [-dx, p0.x - minX],
    [dx, maxX - p0.x],
    [-dy, p0.y - minY],
    [dy, maxY - p0.y]
  ];

  for (const [p, q] of checks) {
    if (Math.abs(p) < 1e-15) {
      if (q < 0) return null;
    } else {
      const r = q / p;
      if (p < 0) {
        if (r > t1) return null;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return null;
        if (r < t1) t1 = r;
      }
    }
  }

  return [
    { x: p0.x + t0 * dx, y: p0.y + t0 * dy },
    { x: p0.x + t1 * dx, y: p0.y + t1 * dy }
  ];
}

function buildClippedPolyline2D(
  branches: readonly (readonly Point2D[])[],
  minX: number,
  maxX: number,
  minY: number,
  maxY: number,
  mapX: (x: number) => number,
  mapY: (y: number) => number
): { pathD: string; clipped: boolean } {
  const cmds: string[] = [];
  let clipped = false;

  for (const pts of branches) {
    let lastEnd: Point2D | null = null;
    for (let i = 0; i < pts.length; i += 1) {
      const pt = pts[i];
      if (pt.x < minX || pt.x > maxX || pt.y < minY || pt.y > maxY) {
        clipped = true;
      }
      if (i === 0) continue;
      const seg = clipSegmentToBox(pts[i - 1], pt, minX, maxX, minY, maxY);
      if (!seg) {
        lastEnd = null;
        continue;
      }
      const [c0, c1] = seg;
      const sx0 = mapX(c0.x);
      const sy0 = mapY(c0.y);
      const sx1 = mapX(c1.x);
      const sy1 = mapY(c1.y);
      const continues =
        lastEnd !== null &&
        Math.hypot(sx0 - lastEnd.x, sy0 - lastEnd.y) < 0.75;
      if (!continues) {
        cmds.push(`M ${sx0.toFixed(2)} ${sy0.toFixed(2)}`);
      }
      cmds.push(`L ${sx1.toFixed(2)} ${sy1.toFixed(2)}`);
      lastEnd = { x: sx1, y: sy1 };
    }
  }

  return { pathD: cmds.join(' '), clipped };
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
 * 対話型図解 10.1：偏角の原理の巻き数カウンタ
 *   f(z) = (z - a)^2 / (z - b),  a ∈ [0.20, 1.80], b ∈ [-1.80, -0.20], |z| = 1
 * ============================================================================ */

type WPlaneScaleMode = 'auto' | 'origin' | 'log';

export interface RationalPointEval {
  t: number;
  z: Complex;
  w: Complex | null;
  absW: number;
  isAtZero: boolean;
  isAtPole: boolean;
}

interface ArgPreset {
  id: string;
  label: string;
  a: number;
  b: number;
  deg: number;
  scaleMode?: WPlaneScaleMode;
}

const A_MIN = 0.2;
const A_MAX = 1.8;
const B_MIN = -1.8;
const B_MAX = -0.2;
const DEFAULT_A = 0.4;
const DEFAULT_B = -1.6;
const DEFAULT_DEG = 60;
const AUTO_W_CAP = 12;
const LOG_RADIAL_GAIN = 2.0;

const ARG_PRESETS: readonly ArgPreset[] = [
  { id: 'both-default', label: '基本（a=0.40, b=−1.60 → +2）', a: 0.4, b: -1.6, deg: 60 },
  { id: 'pole-in', label: '極を中へ（a=0.40, b=−0.50 → +1）', a: 0.4, b: -0.5, deg: 60 },
  { id: 'zero-out', label: '零点を外へ（a=1.60, b=−0.50 → −1）', a: 1.6, b: -0.5, deg: 60 },
  { id: 'both-out', label: '両方外側（a=1.60, b=−1.60 → 0）', a: 1.6, b: -1.6, deg: 60 },
  { id: 'pole-bdry', label: '境界：極 b=−1（未定義）', a: 0.4, b: -1.0, deg: 120 },
  { id: 'zero-bdry', label: '境界：零点 a=1（未定義）', a: 1.0, b: -1.6, deg: 60 }
];

/** 単位円上の点 z = e^{it} に対する f(z) = (z - a)^2 / (z - b) の厳密評価（NaN を出さない） */
export function evaluateRationalOnUnitCircle(
  a: number,
  b: number,
  t: number
): RationalPointEval {
  const cosT = Math.cos(t);
  const sinT = Math.sin(t);
  const z: Complex = { re: cosT, im: sinT };

  const denRe = cosT - b;
  const denIm = sinT;
  const denSq = denRe * denRe + denIm * denIm;
  if (denSq < 1e-18) {
    return {
      t,
      z,
      w: null,
      absW: Number.POSITIVE_INFINITY,
      isAtZero: false,
      isAtPole: true
    };
  }

  const dzRe = cosT - a;
  const dzIm = sinT;
  const dzSq = dzRe * dzRe + dzIm * dzIm;
  if (dzSq < 1e-18) {
    return {
      t,
      z,
      w: { re: 0, im: 0 },
      absW: 0,
      isAtZero: true,
      isAtPole: false
    };
  }

  const numRe = dzRe * dzRe - dzIm * dzIm;
  const numIm = 2 * dzRe * dzIm;
  const w: Complex = {
    re: (numRe * denRe + numIm * denIm) / denSq,
    im: (numIm * denRe - numRe * denIm) / denSq
  };

  return {
    t,
    z,
    w,
    absW: Math.hypot(w.re, w.im),
    isAtZero: false,
    isAtPole: false
  };
}

/**
 * |c| ≠ 1 の実数 c に対し、e^{it} - c の滑らかな連続偏角持ち上げ α_c(t) を解析的に返す。
 * |c| < 1 なら α_c(2π) - α_c(0) = 2π、|c| > 1 なら α_c(2π) - α_c(0) = 0。
 */
function smoothFactorArg(c: number, t: number): number {
  const cosT = Math.cos(t);
  const sinT = Math.sin(t);
  if (Math.abs(c) < 1) {
    return t + Math.atan2(c * sinT, 1 - c * cosT);
  }
  if (c > 1) {
    return Math.PI + Math.atan2(-sinT, c - cosT);
  }
  return Math.atan2(sinT, -c + cosT);
}

/**
 * 境界上に零点も極もない場合（a ≠ 1 かつ b ≠ -1）に、
 * θ(0) = 0 に規格化した厳密連続偏角 θ(t) - θ(0) を返す。
 * 境界特異ケースでは全周連続持ち上げが存在しないため null を返す。
 */
export function evaluateExactCumulativeArg(a: number, b: number, t: number): number | null {
  if (Math.abs(a - 1) < BOUNDARY_EPS || Math.abs(b + 1) < BOUNDARY_EPS) {
    return null;
  }
  const alphaA0 = a > 1 ? Math.PI : 0;
  const alphaA = smoothFactorArg(a, t) - alphaA0;
  const alphaB = smoothFactorArg(b, t);
  return 2 * alphaA - alphaB;
}

/**
 * 境界特異ケース（a = 1 または b = -1）で、特異点を除いた開区間ごとの局所連続偏角（可視化用）を返す。
 */
function evaluateOpenBranchArg(a: number, b: number, t: number): number | null {
  const zeroOn = Math.abs(a - 1) < BOUNDARY_EPS;
  const poleOn = Math.abs(b + 1) < BOUNDARY_EPS;

  let aTerm: number;
  if (zeroOn) {
    if (t <= 1e-6 || t >= TWO_PI - 1e-6) return null;
    aTerm = Math.PI + t;
  } else {
    const alphaA0 = a > 1 ? Math.PI : 0;
    aTerm = 2 * (smoothFactorArg(a, t) - alphaA0);
  }

  let bTerm: number;
  if (poleOn) {
    if (Math.abs(t - Math.PI) <= 1e-6) return null;
    bTerm = t < Math.PI ? 0.5 * t : 0.5 * t - Math.PI;
  } else {
    bTerm = smoothFactorArg(b, t);
  }

  return aTerm - bTerm;
}

/** 極・零点の単位円近傍で自動的に刻みを細分化する角度グリッドを生成 */
function buildAdaptiveAngleGrid(a: number, b: number, currentT: number): number[] {
  const raw: number[] = [0, TWO_PI, clamp(currentT, 0, TWO_PI)];
  const baseN = 240;
  for (let i = 1; i < baseN; i += 1) {
    raw.push((TWO_PI * i) / baseN);
  }

  // 零点 a ≈ 1 近傍（t ≈ 0, 2π）を細分化
  if (Math.abs(a - 1) < 0.35) {
    const span = 0.55;
    const steps = 28;
    for (let i = 1; i <= steps; i += 1) {
      const u = i / steps;
      const dt = span * u * u;
      raw.push(dt);
      raw.push(TWO_PI - dt);
    }
  }

  // 極 b ≈ -1 近傍（t ≈ π）を細分化
  if (Math.abs(b + 1) < 0.35) {
    const span = 0.65;
    const steps = 40;
    for (let i = 1; i <= steps; i += 1) {
      const u = i / steps;
      const dt = Math.max(0.0025, span * u * u);
      raw.push(Math.PI - dt);
      raw.push(Math.PI + dt);
    }
  }

  raw.sort((u, v) => u - v);
  const out: number[] = [];
  for (let i = 0; i < raw.length; i += 1) {
    if (i === 0 || raw[i] - out[out.length - 1] > 1e-6) {
      out.push(raw[i]);
    }
  }
  return out;
}

function mapRadialLogPoint(w: Complex): Point2D {
  const r = Math.hypot(w.re, w.im);
  if (r < 1e-15) return { x: 0, y: 0 };
  const mappedR = Math.log1p(LOG_RADIAL_GAIN * r);
  const ratio = mappedR / r;
  return { x: w.re * ratio, y: w.im * ratio };
}

export function ArgumentPrincipleFigure() {
  const uid = useId();
  const zWrapRef = useRef<HTMLDivElement>(null);
  const wWrapRef = useRef<HTMLDivElement>(null);
  const argWrapRef = useRef<HTMLDivElement>(null);
  const zSvgRef = useRef<SVGSVGElement>(null);
  const zDraggingRef = useRef<boolean>(false);

  const zWidth = useElementWidth(zWrapRef, 360);
  const wWidth = useElementWidth(wWrapRef, 360);
  const argWidth = useElementWidth(argWrapRef, 600);
  const isZCompact = zWidth < 360;
  const isWCompact = wWidth < 360;
  const isArgCompact = argWidth < 430;

  const [a, setA] = useState<number>(DEFAULT_A);
  const [b, setB] = useState<number>(DEFAULT_B);
  const [deg, setDeg] = useState<number>(DEFAULT_DEG);
  const [wScaleMode, setWScaleMode] = useState<WPlaneScaleMode>('auto');

  const currentT = (deg * Math.PI) / 180;
  const isZeroOnBoundary = Math.abs(a - 1) < BOUNDARY_EPS;
  const isPoleOnBoundary = Math.abs(b + 1) < BOUNDARY_EPS;
  const isBoundaryCase = isZeroOnBoundary || isPoleOnBoundary;

  const zeroInside = !isZeroOnBoundary && a < 1;
  const poleInside = !isPoleOnBoundary && b > -1;
  const zeroOrderContribution = isZeroOnBoundary ? null : zeroInside ? 2 : 0;
  const poleOrderContribution = isPoleOnBoundary ? null : poleInside ? 1 : 0;
  const windingNumber =
    isBoundaryCase || zeroOrderContribution === null || poleOrderContribution === null
      ? null
      : zeroOrderContribution - poleOrderContribution;

  const currentEval = useMemo(
    () => evaluateRationalOnUnitCircle(a, b, currentT),
    [a, b, currentT]
  );

  const currentCumArg = useMemo(
    () => evaluateExactCumulativeArg(a, b, currentT),
    [a, b, currentT]
  );

  const currentPrincipalArg = useMemo(() => {
    if (!currentEval.w || currentEval.isAtZero || currentEval.isAtPole) return null;
    return Math.atan2(currentEval.w.im, currentEval.w.re);
  }, [currentEval]);

  const handleReset = useCallback(() => {
    setA(DEFAULT_A);
    setB(DEFAULT_B);
    setDeg(DEFAULT_DEG);
    setWScaleMode('auto');
  }, []);

  const applyPreset = useCallback((preset: ArgPreset) => {
    setA(preset.a);
    setB(preset.b);
    setDeg(preset.deg);
    if (preset.scaleMode) setWScaleMode(preset.scaleMode);
  }, []);

  const isPresetActive = useCallback(
    (preset: ArgPreset) =>
      Math.abs(a - preset.a) < 1e-4 && Math.abs(b - preset.b) < 1e-4,
    [a, b]
  );

  /* --------------------------------------------------------------------------
   * 左パネル：複素 z 平面（単位円 C(0, 1)、零点 a、極 b、現在点 z(t)）
   * -------------------------------------------------------------------------- */
  const zGeometry = useMemo(() => {
    const dims = isZCompact
      ? { W: 300, H: 274, padL: 40, padR: 14, padT: 20, padB: 38, tickFs: 11.5, labelFs: 12 }
      : { W: 400, H: 336, padL: 46, padR: 16, padT: 22, padB: 42, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const halfSpan = 2.08;
    const scale = Math.min(plotW, plotH) / (2 * halfSpan);
    const worldHalfX = plotW / (2 * scale);
    const worldHalfY = plotH / (2 * scale);
    const minX = -worldHalfX;
    const maxY = worldHalfY;

    const mapX = (x: number) => dims.padL + (x - minX) * scale;
    const mapY = (y: number) => dims.padT + (maxY - y) * scale;

    const xTicks = filterSpacedTicks(
      [-2, -1, 0, 1, 2],
      mapX,
      isZCompact ? 38 : 44,
      dims.padL + 8,
      dims.padL + plotW - 8
    );
    const yTicks = filterSpacedTicks(
      [-2, -1, 0, 1, 2],
      mapY,
      26,
      dims.padT + 8,
      dims.padT + plotH - 8
    );

    const cx = mapX(0);
    const cy = mapY(0);
    const rPx = scale;
    const curX = mapX(currentEval.z.re);
    const curY = mapY(currentEval.z.im);

    // 辿った円弧 [0, t]（π で分割して 0° や 360° でも縮退しない）
    let tracedArcPath = '';
    if (deg >= 360) {
      tracedArcPath = `M ${(cx + rPx).toFixed(2)} ${cy.toFixed(2)} A ${rPx.toFixed(2)} ${rPx.toFixed(2)} 0 1 0 ${(cx - rPx).toFixed(2)} ${cy.toFixed(2)} A ${rPx.toFixed(2)} ${rPx.toFixed(2)} 0 1 0 ${(cx + rPx).toFixed(2)} ${cy.toFixed(2)}`;
    } else if (deg > 0) {
      const startX = cx + rPx;
      const startY = cy;
      if (deg <= 180) {
        tracedArcPath = `M ${startX.toFixed(2)} ${startY.toFixed(2)} A ${rPx.toFixed(2)} ${rPx.toFixed(2)} 0 0 0 ${curX.toFixed(2)} ${curY.toFixed(2)}`;
      } else {
        tracedArcPath = `M ${startX.toFixed(2)} ${startY.toFixed(2)} A ${rPx.toFixed(2)} ${rPx.toFixed(2)} 0 0 0 ${(cx - rPx).toFixed(2)} ${cy.toFixed(2)} A ${rPx.toFixed(2)} ${rPx.toFixed(2)} 0 0 0 ${curX.toFixed(2)} ${curY.toFixed(2)}`;
      }
    }

    // 単位円の反時計回り向き矢印（θ = π/2 と θ = 3π/2）
    const arrowTop = buildArrowPolygon(cx, cy - rPx, -1, 0, 8, 3.8);
    const arrowBottom = buildArrowPolygon(cx, cy + rPx, 1, 0, 8, 3.8);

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
      rPx,
      curX,
      curY,
      tracedArcPath,
      arrowTop,
      arrowBottom,
      aX: mapX(a),
      bX: mapX(b)
    };
  }, [isZCompact, currentEval.z.re, currentEval.z.im, deg, a, b]);

  const updateAngleFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const svg = zSvgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const vx = ((clientX - rect.left) / rect.width) * zGeometry.dims.W;
      const vy = ((clientY - rect.top) / rect.height) * zGeometry.dims.H;
      const wx = zGeometry.minX + (vx - zGeometry.dims.padL) / zGeometry.scale;
      const wy = zGeometry.maxY - (vy - zGeometry.dims.padT) / zGeometry.scale;
      let rad = Math.atan2(wy, wx);
      if (rad < 0) rad += TWO_PI;
      setDeg(Math.round((rad * 180) / Math.PI) % 360);
    },
    [zGeometry]
  );

  const handleZPointerDown = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      zDraggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateAngleFromPointer(e.clientX, e.clientY);
    },
    [updateAngleFromPointer]
  );

  const handleZPointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      if (!zDraggingRef.current) return;
      updateAngleFromPointer(e.clientX, e.clientY);
    },
    [updateAngleFromPointer]
  );

  const handleZPointerUp = useCallback((e: ReactPointerEvent<SVGSVGElement>) => {
    zDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  const handleZKeyDown = useCallback((e: ReactKeyboardEvent<SVGSVGElement>) => {
    const step = e.shiftKey ? 1 : 5;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setDeg((d) => clamp(d + step, 0, 360));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setDeg((d) => clamp(d - step, 0, 360));
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      setDeg((d) => clamp(d + 30, 0, 360));
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      setDeg((d) => clamp(d - 30, 0, 360));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setDeg(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setDeg(360);
    }
  }, []);

  /* --------------------------------------------------------------------------
   * 右パネル：像平面 w = f(z)（極近傍の適応刻み・3 段階縮尺・厳密クリップ）
   * -------------------------------------------------------------------------- */
  const wGeometry = useMemo(() => {
    const dims = isWCompact
      ? { W: 300, H: 274, padL: 42, padR: 14, padT: 20, padB: 38, tickFs: 11.5, labelFs: 12 }
      : { W: 400, H: 336, padL: 48, padR: 16, padT: 22, padB: 42, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const tGrid = buildAdaptiveAngleGrid(a, b, currentT);

    // 極が単位円上（b = -1）のときは t = π の前後で枝を明示的に分断し、曲線飛び越しを防ぐ
    const poleCutHalf = isPoleOnBoundary ? 0.008 : 0;
    const fullBranchesRaw: { t: number; w: Complex }[][] = [];
    let activeBranch: { t: number; w: Complex }[] = [];

    let maxAbsFinite = 0;
    let minAbsNonZero = Number.POSITIVE_INFINITY;

    for (const t of tGrid) {
      if (isPoleOnBoundary && Math.abs(t - Math.PI) < poleCutHalf) {
        if (activeBranch.length > 0) {
          fullBranchesRaw.push(activeBranch);
          activeBranch = [];
        }
        continue;
      }
      const ev = evaluateRationalOnUnitCircle(a, b, t);
      if (!ev.w || !Number.isFinite(ev.w.re) || !Number.isFinite(ev.w.im)) {
        if (activeBranch.length > 0) {
          fullBranchesRaw.push(activeBranch);
          activeBranch = [];
        }
        continue;
      }
      if (ev.absW > maxAbsFinite) maxAbsFinite = ev.absW;
      if (ev.absW > 1e-6 && ev.absW < minAbsNonZero) minAbsNonZero = ev.absW;
      activeBranch.push({ t, w: ev.w });
    }
    if (activeBranch.length > 0) {
      fullBranchesRaw.push(activeBranch);
    }

    const toDisplayPt = (w: Complex): Point2D =>
      wScaleMode === 'log' ? mapRadialLogPoint(w) : { x: w.re, y: w.im };

    const fullBranchesDisp: Point2D[][] = fullBranchesRaw.map((br) =>
      br.map((item) => toDisplayPt(item.w))
    );

    // [0, currentT] の辿った部分の枝
    const tracedBranchesDisp: Point2D[][] = [];
    for (const br of fullBranchesRaw) {
      const sub: Point2D[] = [];
      for (const item of br) {
        if (item.t <= currentT + 1e-7) {
          sub.push(toDisplayPt(item.w));
        }
      }
      if (sub.length > 1) {
        tracedBranchesDisp.push(sub);
      }
    }

    // 縮尺モードごとの表示窓を決定（すべて縦横 1:1・原点を含む）
    let vMinX: number;
    let vMaxX: number;
    let vMinY: number;
    let vMaxY: number;
    let scale: number;

    if (wScaleMode === 'log') {
      const maxLogR = Math.max(
        1.1,
        Math.min(Math.log1p(LOG_RADIAL_GAIN * Math.min(maxAbsFinite, 60)), 5.0)
      );
      const halfSpan = maxLogR * 1.15;
      scale = Math.min(plotW, plotH) / (2 * halfSpan);
      const wxHalf = plotW / (2 * scale);
      const wyHalf = plotH / (2 * scale);
      vMinX = -wxHalf;
      vMaxX = wxHalf;
      vMinY = -wyHalf;
      vMaxY = wyHalf;
    } else if (wScaleMode === 'origin') {
      const baseRef = Number.isFinite(minAbsNonZero) ? minAbsNonZero : 0.4;
      const halfSpan = isZeroOnBoundary
        ? 1.15
        : clamp(Math.max(baseRef * 3.4, 0.42), 0.42, 2.2);
      scale = Math.min(plotW, plotH) / (2 * halfSpan);
      const wxHalf = plotW / (2 * scale);
      const wyHalf = plotH / (2 * scale);
      vMinX = -wxHalf;
      vMaxX = wxHalf;
      vMinY = -wyHalf;
      vMaxY = wyHalf;
    } else {
      // 'auto': 線形全体表示（極近傍・境界発散時は上限 AUTO_W_CAP でクリップ）
      let bMinX = 0;
      let bMaxX = 0;
      let bMinY = 0;
      let bMaxY = 0;
      for (const br of fullBranchesDisp) {
        for (const p of br) {
          if (Math.hypot(p.x, p.y) > AUTO_W_CAP) continue;
          if (p.x < bMinX) bMinX = p.x;
          if (p.x > bMaxX) bMaxX = p.x;
          if (p.y < bMinY) bMinY = p.y;
          if (p.y > bMaxY) bMaxY = p.y;
        }
      }
      const needsCap = isPoleOnBoundary || maxAbsFinite > AUTO_W_CAP;
      if (needsCap) {
        const halfSpan = Math.min(AUTO_W_CAP, Math.max(4.5, Math.max(Math.abs(bMinX), Math.abs(bMaxX), Math.abs(bMinY), Math.abs(bMaxY))));
        scale = Math.min(plotW, plotH) / (2 * halfSpan);
        const wxHalf = plotW / (2 * scale);
        const wyHalf = plotH / (2 * scale);
        vMinX = -wxHalf;
        vMaxX = wxHalf;
        vMinY = -wyHalf;
        vMaxY = wyHalf;
      } else {
        const cx = 0.5 * (bMinX + bMaxX);
        const cy = 0.5 * (bMinY + bMaxY);
        const spanX = Math.max(bMaxX - bMinX, 1.2) * 1.24;
        const spanY = Math.max(bMaxY - bMinY, 1.2) * 1.24;
        scale = Math.min(plotW / spanX, plotH / spanY);
        const wxHalf = plotW / (2 * scale);
        const wyHalf = plotH / (2 * scale);
        vMinX = cx - wxHalf;
        vMaxX = cx + wxHalf;
        vMinY = cy - wyHalf;
        vMaxY = cy + wyHalf;
      }
    }

    const mapX = (x: number) => dims.padL + (x - vMinX) * scale;
    const mapY = (y: number) => dims.padT + (vMaxY - y) * scale;

    const fullPath = buildClippedPolyline2D(
      fullBranchesDisp,
      vMinX,
      vMaxX,
      vMinY,
      vMaxY,
      mapX,
      mapY
    );
    const tracedPath = buildClippedPolyline2D(
      tracedBranchesDisp,
      vMinX,
      vMaxX,
      vMinY,
      vMaxY,
      mapX,
      mapY
    );

    // 辿った曲線の先端付近に進行方向矢印を 1 つ付ける（枠内かつ十分な長さがあるとき）
    let tracedArrow: string | null = null;
    if (tracedBranchesDisp.length > 0) {
      const lastBr = tracedBranchesDisp[tracedBranchesDisp.length - 1];
      for (let i = lastBr.length - 1; i >= 1; i -= 1) {
        const p2 = lastBr[i];
        const p1 = lastBr[i - 1];
        if (
          p2.x >= vMinX &&
          p2.x <= vMaxX &&
          p2.y >= vMinY &&
          p2.y <= vMaxY
        ) {
          const sx1 = mapX(p1.x);
          const sy1 = mapY(p1.y);
          const sx2 = mapX(p2.x);
          const sy2 = mapY(p2.y);
          const d = Math.hypot(sx2 - sx1, sy2 - sy1);
          if (d >= 3.5) {
            tracedArrow = buildArrowPolygon(
              sx2,
              sy2,
              (sx2 - sx1) / d,
              (sy2 - sy1) / d,
              8.5,
              4.0
            );
            break;
          }
        }
      }
    }

    // 現在点 w(t) の表示座標と枠外インジケータ
    let curPt: { x: number; y: number } | null = null;
    let curOutOfView = false;
    let curEdgeArrow: string | null = null;
    if (currentEval.w && Number.isFinite(currentEval.w.re) && Number.isFinite(currentEval.w.im)) {
      const dp = toDisplayPt(currentEval.w);
      const inside =
        dp.x >= vMinX && dp.x <= vMaxX && dp.y >= vMinY && dp.y <= vMaxY;
      if (inside) {
        curPt = { x: mapX(dp.x), y: mapY(dp.y) };
      } else {
        curOutOfView = true;
        const raySeg = clipSegmentToBox(
          { x: 0, y: 0 },
          dp,
          vMinX,
          vMaxX,
          vMinY,
          vMaxY
        );
        if (raySeg) {
          const edgeEnd = raySeg[1];
          const ex = mapX(edgeEnd.x);
          const ey = mapY(edgeEnd.y);
          const ox = mapX(0);
          const oy = mapY(0);
          const d = Math.hypot(ex - ox, ey - oy);
          if (d > 2) {
            curEdgeArrow = buildArrowPolygon(
              ex,
              ey,
              (ex - ox) / d,
              (ey - oy) / d,
              9,
              4.6
            );
          }
        }
      }
    }

    const xTicks =
      wScaleMode === 'log'
        ? []
        : filterSpacedTicks(
            niceTicks(vMinX, vMaxX, isWCompact ? 4 : 5),
            mapX,
            isWCompact ? 42 : 48,
            dims.padL + 10,
            dims.padL + plotW - 10
          );
    const yTicks =
      wScaleMode === 'log'
        ? []
        : filterSpacedTicks(
            niceTicks(vMinY, vMaxY, isWCompact ? 4 : 5),
            mapY,
            26,
            dims.padT + 10,
            dims.padT + plotH - 10
          );

    // 対数動径モード用の同心円目盛り
    const logCircles =
      wScaleMode === 'log'
        ? [0.2, 1, 5, 25]
            .map((rVal) => ({
              rVal,
              rPx: Math.log1p(LOG_RADIAL_GAIN * rVal) * scale
            }))
            .filter((item) => item.rPx >= 14 && item.rPx <= Math.min(plotW, plotH) * 0.49)
        : [];

    const dynamicRatio =
      Number.isFinite(minAbsNonZero) && minAbsNonZero > 1e-6
        ? maxAbsFinite / minAbsNonZero
        : 1;
    const isInnerLoopTiny =
      wScaleMode === 'auto' && !isZeroOnBoundary && dynamicRatio > 14;

    return {
      dims,
      plotW,
      plotH,
      mapX,
      mapY,
      ox: mapX(0),
      oy: mapY(0),
      xTicks,
      yTicks,
      logCircles,
      fullPathD: fullPath.pathD,
      tracedPathD: tracedPath.pathD,
      tracedArrow,
      isClipped: fullPath.clipped,
      curPt,
      curOutOfView,
      curEdgeArrow,
      isInnerLoopTiny
    };
  }, [isWCompact, a, b, currentT, isPoleOnBoundary, isZeroOnBoundary, wScaleMode, currentEval.w]);

  /* --------------------------------------------------------------------------
   * 中段パネル：偏角の累積推移 θ(t) - θ(0)（単位：2π 回転）
   * -------------------------------------------------------------------------- */
  const argChart = useMemo(() => {
    const dims = isArgCompact
      ? { W: 310, H: 156, padL: 46, padR: 16, padT: 16, padB: 34, tickFs: 11, labelFs: 11.5 }
      : { W: 640, H: 168, padL: 56, padR: 22, padT: 16, padB: 36, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const tGrid = buildAdaptiveAngleGrid(a, b, currentT);

    // 縦軸は「回転数 = (θ(t) - θ(0)) / (2π)」
    const branches: Point2D[][] = [];
    const openDots: Point2D[] = [];
    let currentBranch: Point2D[] = [];

    for (const t of tGrid) {
      const rawTheta = isBoundaryCase
        ? evaluateOpenBranchArg(a, b, t)
        : evaluateExactCumulativeArg(a, b, t);
      if (rawTheta === null || !Number.isFinite(rawTheta)) {
        if (currentBranch.length > 0) {
          branches.push(currentBranch);
          currentBranch = [];
        }
        continue;
      }
      // 境界ケースで t = π を跨ぐ不連続ジャンプがあれば枝を切る
      const turns = rawTheta / TWO_PI;
      if (
        currentBranch.length > 0 &&
        Math.abs(turns - currentBranch[currentBranch.length - 1].y) > 0.35
      ) {
        branches.push(currentBranch);
        currentBranch = [];
      }
      currentBranch.push({ x: t, y: turns });
    }
    if (currentBranch.length > 0) {
      branches.push(currentBranch);
    }

    if (isBoundaryCase) {
      for (const br of branches) {
        if (br.length === 0) continue;
        const first = br[0];
        const last = br[br.length - 1];
        if (isZeroOnBoundary && first.x < 0.05) openDots.push(first);
        if (isZeroOnBoundary && last.x > TWO_PI - 0.05) openDots.push(last);
        if (isPoleOnBoundary && Math.abs(first.x - Math.PI) < 0.05) openDots.push(first);
        if (isPoleOnBoundary && Math.abs(last.x - Math.PI) < 0.05) openDots.push(last);
      }
    }

    let yMin = -1.25;
    let yMax = 2.25;
    for (const br of branches) {
      for (const pt of br) {
        if (pt.y - 0.25 < yMin) yMin = Math.floor(pt.y - 0.15) - 0.25;
        if (pt.y + 0.25 > yMax) yMax = Math.ceil(pt.y + 0.15) + 0.25;
      }
    }

    const mapX = (t: number) => dims.padL + (t / TWO_PI) * plotW;
    const mapY = (turns: number) => dims.padT + (1 - (turns - yMin) / (yMax - yMin)) * plotH;

    const toSvgPath = (pts: readonly Point2D[]): string =>
      pts
        .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(p.x).toFixed(2)} ${mapY(p.y).toFixed(2)}`)
        .join(' ');

    const fullPathD = branches.map(toSvgPath).join(' ');

    const tracedBranches: Point2D[][] = [];
    for (const br of branches) {
      const sub = br.filter((p) => p.x <= currentT + 1e-7);
      if (sub.length > 1) tracedBranches.push(sub);
    }
    const tracedPathD = tracedBranches.map(toSvgPath).join(' ');

    const curTurnsRaw = isBoundaryCase
      ? evaluateOpenBranchArg(a, b, currentT)
      : currentCumArg;
    const curDot =
      curTurnsRaw !== null && Number.isFinite(curTurnsRaw)
        ? { x: mapX(currentT), y: mapY(curTurnsRaw / TWO_PI) }
        : null;

    const intYTicks: number[] = [];
    for (let k = Math.ceil(yMin); k <= Math.floor(yMax); k += 1) {
      intYTicks.push(k);
    }
    const yTicks = filterSpacedTicks(
      intYTicks,
      mapY,
      20,
      dims.padT + 6,
      dims.padT + plotH - 6
    );

    const xTicks: readonly { val: number; label: string }[] = [
      { val: 0, label: '0' },
      { val: Math.PI * 0.5, label: 'π/2' },
      { val: Math.PI, label: 'π' },
      { val: Math.PI * 1.5, label: '3π/2' },
      { val: TWO_PI, label: '2π' }
    ];

    return {
      dims,
      plotW,
      plotH,
      mapX,
      mapY,
      yTicks,
      xTicks,
      fullPathD,
      tracedPathD,
      curDot,
      openDots
    };
  }, [isArgCompact, a, b, currentT, isBoundaryCase, isZeroOnBoundary, isPoleOnBoundary, currentCumArg]);

  const zClipId = `${uid}-z-clip`;
  const wClipId = `${uid}-w-clip`;
  const argClipId = `${uid}-arg-clip`;

  const statusText = useMemo(() => {
    if (isZeroOnBoundary && isPoleOnBoundary) {
      return '! 零点・極ともに境界上：巻き数未定義';
    }
    if (isZeroOnBoundary) {
      return '! 零点 a = 1 が境界上：巻き数未定義';
    }
    if (isPoleOnBoundary) {
      return '! 極 b = −1 が境界上：巻き数未定義';
    }
    const n = windingNumber ?? 0;
    const dir =
      n > 0
        ? `反時計回りに ${n} 周`
        : n < 0
          ? `時計回りに ${Math.abs(n)} 周`
          : '原点を囲まない（0 周）';
    return `全周巻き数 = ${n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : '0'}（${dir}）`;
  }, [isZeroOnBoundary, isPoleOnBoundary, windingNumber]);

  return (
    <section
      className="ch9-fig"
      aria-label="対話型図解 10.1：偏角の原理の巻き数カウンタ"
    >
      <div className="ch9-fig-head">
        <h4 className="ch9-fig-title">対話型図解 10.1：偏角の原理の巻き数カウンタ</h4>
        <p className="ch9-fig-sub">
          有理関数 <MathInline tex="f(z) = \frac{(z - a)^2}{z - b}" />（
          <MathInline tex="a > 0,\ b < 0" /> のため <MathInline tex="a \ne b" />）について、
          <MathInline tex="z(t) = e^{it}" /> が単位円 <MathInline tex="C(0, 1)" /> を反時計回りに
          1 周するときの像曲線 <MathInline tex="w = f(z)" /> と偏角の推移を観察します。
          2 位の零点 <MathInline tex="a" /> と 1 位の極 <MathInline tex="b" /> を単位円の内外へ独立に動かし、
          途中までの累積偏角（および <MathInline tex="2\pi" /> で割った回転数）と、
          境界に零点・極がないときの全周の整数巻き数 <MathInline tex="N_0 - N_\infty" /> の違い、
          および境界上（<MathInline tex="a = 1" /> または <MathInline tex="b = -1" />）での未定義性を確かめてください。
        </p>
      </div>

      {/* 上部プリセット・状態バー */}
      <div className="ch9-toolbar">
        <div className="ch9-toolbar-top">
          <span className="ch9-toolbar-label">すぐ試せる代表ケース</span>
          <div className="ch9-toolbar-actions">
            <span className={`ch9-status-pill ${isBoundaryCase ? 'is-warn' : 'is-ok'}`}>
              {statusText}
            </span>
            <button
              type="button"
              className="ch9-chip-btn is-sm is-reset"
              onClick={handleReset}
            >
              初期値へ戻す
            </button>
          </div>
        </div>
        <div className="ch9-preset-row" role="group" aria-label="代表パラメータのプリセット">
          {ARG_PRESETS.map((preset) => {
            const active = isPresetActive(preset);
            return (
              <button
                key={preset.id}
                type="button"
                className={`ch9-chip-btn is-sm${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 上段 2 パネル（左：z 平面 / 右：w = f(z) 平面） */}
      <div className="ch9-panels-grid">
        {/* 左：z 平面 */}
        <div className="ch9-plot-card">
          <div className="ch9-plot-head">
            <span className="ch9-plot-heading">
              複素 <MathInline tex="z" /> 平面：単位円 <MathInline tex="C(0, 1)" />
            </span>
            <span className="ch9-plot-note">ドラッグ／矢印キーで周回</span>
          </div>

          <div ref={zWrapRef} className="ch9-svg-wrap">
            <svg
              ref={zSvgRef}
              className="ch9-svg is-interactive"
              viewBox={`0 0 ${zGeometry.dims.W} ${zGeometry.dims.H}`}
              tabIndex={0}
              role="application"
              aria-label={`単位円 C(0, 1) と零点 a = ${a.toFixed(2)}、極 b = ${b.toFixed(2)}、現在点 t = ${deg}°。ドラッグまたは矢印キー（Shift併用で1°微調整、PageUp・PageDown、Home・End）で周回位置を動かせます。`}
              onPointerDown={handleZPointerDown}
              onPointerMove={handleZPointerMove}
              onPointerUp={handleZPointerUp}
              onPointerCancel={handleZPointerUp}
              onKeyDown={handleZKeyDown}
            >
              <defs>
                <clipPath id={zClipId}>
                  <rect
                    x={zGeometry.dims.padL}
                    y={zGeometry.dims.padT}
                    width={zGeometry.plotW}
                    height={zGeometry.plotH}
                  />
                </clipPath>
              </defs>

              <rect
                x={zGeometry.dims.padL}
                y={zGeometry.dims.padT}
                width={zGeometry.plotW}
                height={zGeometry.plotH}
                fill="var(--bg-sub)"
              />

              {/* X グリッド・目盛り */}
              {zGeometry.xTicks.map((xv) => {
                const px = zGeometry.mapX(xv);
                const isAxis = xv === 0;
                return (
                  <g key={`zx-${xv}`}>
                    <line
                      x1={px}
                      y1={zGeometry.dims.padT}
                      x2={px}
                      y2={zGeometry.dims.padT + zGeometry.plotH}
                      stroke={isAxis ? 'var(--ch9-axis)' : 'var(--ch9-grid)'}
                      strokeWidth={isAxis ? '1.2' : '1'}
                    />
                    <text
                      x={px}
                      y={zGeometry.dims.padT + zGeometry.plotH + 16}
                      textAnchor="middle"
                      fontSize={zGeometry.dims.tickFs}
                      className="ch9-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(xv)}
                    </text>
                  </g>
                );
              })}

              {/* Y グリッド・目盛り */}
              {zGeometry.yTicks.map((yv) => {
                const py = zGeometry.mapY(yv);
                const isAxis = yv === 0;
                return (
                  <g key={`zy-${yv}`}>
                    <line
                      x1={zGeometry.dims.padL}
                      y1={py}
                      x2={zGeometry.dims.padL + zGeometry.plotW}
                      y2={py}
                      stroke={isAxis ? 'var(--ch9-axis)' : 'var(--ch9-grid)'}
                      strokeWidth={isAxis ? '1.2' : '1'}
                    />
                    <text
                      x={zGeometry.dims.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={zGeometry.dims.tickFs}
                      className="ch9-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(yv)}
                    </text>
                  </g>
                );
              })}

              <g clipPath={`url(#${zClipId})`}>
                {/* 単位円板内部 D(0, 1) */}
                <circle
                  cx={zGeometry.cx}
                  cy={zGeometry.cy}
                  r={zGeometry.rPx}
                  fill="var(--ch9-disk-fill)"
                  stroke="var(--ch9-rest)"
                  strokeWidth="1.8"
                  strokeDasharray="5,4"
                />

                {/* 反時計回り矢印 */}
                <polygon points={zGeometry.arrowTop} fill="var(--ch9-rest)" />
                <polygon points={zGeometry.arrowBottom} fill="var(--ch9-rest)" />

                {/* 辿った円弧 [0, t] */}
                {zGeometry.tracedArcPath && (
                  <path
                    d={zGeometry.tracedArcPath}
                    fill="none"
                    stroke="var(--ch9-traced)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                )}

                {/* 動径ベクトル 0 → z(t) */}
                <line
                  x1={zGeometry.cx}
                  y1={zGeometry.cy}
                  x2={zGeometry.curX}
                  y2={zGeometry.curY}
                  stroke="var(--ch9-traced)"
                  strokeWidth="1.2"
                  strokeDasharray="3,3"
                  opacity="0.7"
                />

                {/* 2 位零点 a（二重丸） */}
                <g transform={`translate(${zGeometry.aX.toFixed(2)}, ${zGeometry.cy.toFixed(2)})`}>
                  {isZeroOnBoundary && (
                    <circle
                      r="12"
                      fill="var(--ch9-pole-halo)"
                      stroke="var(--ch9-pole)"
                      strokeWidth="1.4"
                      strokeDasharray="3,2"
                    />
                  )}
                  <circle r="7.5" fill="var(--ch9-zero-halo)" stroke="var(--ch9-zero)" strokeWidth="2" />
                  <circle r="3.4" fill="var(--ch9-zero)" />
                  <text
                    x="0"
                    y="-12"
                    textAnchor="middle"
                    fontSize={zGeometry.dims.tickFs}
                    fontWeight="700"
                    className="ch9-svg-math-it"
                    fill="var(--ch9-zero)"
                    stroke="var(--bg-sub)"
                    strokeWidth="3.2"
                    paintOrder="stroke"
                  >
                    a
                  </text>
                </g>

                {/* 1 位極 b（太い × 印） */}
                <g transform={`translate(${zGeometry.bX.toFixed(2)}, ${zGeometry.cy.toFixed(2)})`}>
                  <circle
                    r={isPoleOnBoundary ? '12' : '8'}
                    fill="var(--ch9-pole-halo)"
                    stroke={isPoleOnBoundary ? 'var(--ch9-pole)' : 'none'}
                    strokeWidth="1.4"
                    strokeDasharray="3,2"
                  />
                  <line x1="-5" y1="-5" x2="5" y2="5" stroke="var(--ch9-pole)" strokeWidth="2.4" strokeLinecap="round" />
                  <line x1="5" y1="-5" x2="-5" y2="5" stroke="var(--ch9-pole)" strokeWidth="2.4" strokeLinecap="round" />
                  <text
                    x="0"
                    y="-12"
                    textAnchor="middle"
                    fontSize={zGeometry.dims.tickFs}
                    fontWeight="700"
                    className="ch9-svg-math-it"
                    fill="var(--ch9-pole)"
                    stroke="var(--bg-sub)"
                    strokeWidth="3.2"
                    paintOrder="stroke"
                  >
                    b
                  </text>
                </g>

                {/* 現在点 z(t) */}
                <circle
                  cx={zGeometry.curX}
                  cy={zGeometry.curY}
                  r="5.6"
                  fill="var(--ch9-traced)"
                  stroke="var(--bg-main)"
                  strokeWidth="2.1"
                />
              </g>

              <rect
                x={zGeometry.dims.padL}
                y={zGeometry.dims.padT}
                width={zGeometry.plotW}
                height={zGeometry.plotH}
                fill="none"
                stroke="var(--text-sub)"
                strokeWidth="1.1"
              />
              <text
                x={zGeometry.dims.padL + zGeometry.plotW * 0.5}
                y={zGeometry.dims.H - 6}
                textAnchor="middle"
                fontSize={zGeometry.dims.labelFs}
                className="ch9-svg-math"
                fill="var(--text-sub)"
              >
                Re(<tspan className="ch9-svg-math-it">z</tspan>)
              </text>
              <text
                x={13}
                y={zGeometry.dims.padT + zGeometry.plotH * 0.5}
                textAnchor="middle"
                fontSize={zGeometry.dims.labelFs}
                className="ch9-svg-math"
                fill="var(--text-sub)"
                transform={`rotate(-90 13 ${zGeometry.dims.padT + zGeometry.plotH * 0.5})`}
              >
                Im(<tspan className="ch9-svg-math-it">z</tspan>)
              </text>
            </svg>
          </div>

          <div className="ch9-legend" aria-label="z 平面の凡例">
            <span className="ch9-legend-item">
              <span className="ch9-swatch-double-ring" aria-hidden="true" />
              <span>2 位零点 <MathInline tex="a" /></span>
            </span>
            <span className="ch9-legend-item">
              <span className="ch9-swatch-pole" aria-hidden="true">×</span>
              <span>1 位極 <MathInline tex="b" /></span>
            </span>
            <span className="ch9-legend-item">
              <span className="ch9-swatch-line" style={{ backgroundColor: 'var(--ch9-traced)' }} aria-hidden="true" />
              <span>辿った弧 <MathInline tex="[0, t]" /></span>
            </span>
            <span className="ch9-legend-item">
              <span className="ch9-swatch-dashed" style={{ color: 'var(--ch9-rest)' }} aria-hidden="true" />
              <span>単位円残り</span>
            </span>
          </div>
        </div>

        {/* 右：w = f(z) 平面 */}
        <div className="ch9-plot-card">
          <div className="ch9-plot-head">
            <span className="ch9-plot-heading">
              像平面 <MathInline tex="w = f(z)" />：原点の周りの周回
            </span>
            <span className="ch9-plot-note">
              {wScaleMode === 'log'
                ? '動径対数圧縮（偏角保存）'
                : wScaleMode === 'origin'
                  ? '原点周辺を線形拡大'
                  : '縦横 1:1（線形）'}
            </span>
          </div>

          <div ref={wWrapRef} className="ch9-svg-wrap">
            <svg
              className="ch9-svg"
              viewBox={`0 0 ${wGeometry.dims.W} ${wGeometry.dims.H}`}
              role="img"
              aria-label={`像曲線 w = f(e^{it}) の複素平面図。表示モードは${wScaleMode === 'log' ? '対数動径（偏角保存）' : wScaleMode === 'origin' ? '原点拡大' : '全体表示'}。${isBoundaryCase ? '零点または極が単位円周上にあるため、像曲線が原点を通過または無限遠へ発散し巻き数は未定義です。' : `全周の巻き数は ${windingNumber} です。`}`}
            >
              <defs>
                <clipPath id={wClipId}>
                  <rect
                    x={wGeometry.dims.padL}
                    y={wGeometry.dims.padT}
                    width={wGeometry.plotW}
                    height={wGeometry.plotH}
                  />
                </clipPath>
              </defs>

              <rect
                x={wGeometry.dims.padL}
                y={wGeometry.dims.padT}
                width={wGeometry.plotW}
                height={wGeometry.plotH}
                fill="var(--bg-sub)"
              />

              {/* 線形モードのグリッド・目盛り */}
              {wScaleMode !== 'log' && (
                <>
                  {wGeometry.xTicks.map((xv) => {
                    const px = wGeometry.mapX(xv);
                    const isAxis = Math.abs(xv) < 1e-9;
                    return (
                      <g key={`wx-${xv}`}>
                        <line
                          x1={px}
                          y1={wGeometry.dims.padT}
                          x2={px}
                          y2={wGeometry.dims.padT + wGeometry.plotH}
                          stroke={isAxis ? 'var(--ch9-axis)' : 'var(--ch9-grid)'}
                          strokeWidth={isAxis ? '1.2' : '1'}
                        />
                        <text
                          x={px}
                          y={wGeometry.dims.padT + wGeometry.plotH + 16}
                          textAnchor="middle"
                          fontSize={wGeometry.dims.tickFs}
                          className="ch9-svg-math"
                          fill="var(--text-sub)"
                        >
                          {formatAxisTick(xv)}
                        </text>
                      </g>
                    );
                  })}

                  {wGeometry.yTicks.map((yv) => {
                    const py = wGeometry.mapY(yv);
                    const isAxis = Math.abs(yv) < 1e-9;
                    return (
                      <g key={`wy-${yv}`}>
                        <line
                          x1={wGeometry.dims.padL}
                          y1={py}
                          x2={wGeometry.dims.padL + wGeometry.plotW}
                          y2={py}
                          stroke={isAxis ? 'var(--ch9-axis)' : 'var(--ch9-grid)'}
                          strokeWidth={isAxis ? '1.2' : '1'}
                        />
                        <text
                          x={wGeometry.dims.padL - 7}
                          y={py + 4}
                          textAnchor="end"
                          fontSize={wGeometry.dims.tickFs}
                          className="ch9-svg-math"
                          fill="var(--text-sub)"
                        >
                          {formatAxisTick(yv)}
                        </text>
                      </g>
                    );
                  })}
                </>
              )}

              {/* 対数動径モードの軸と同心円目盛り */}
              {wScaleMode === 'log' && (
                <g clipPath={`url(#${wClipId})`}>
                  <line
                    x1={wGeometry.dims.padL}
                    y1={wGeometry.oy}
                    x2={wGeometry.dims.padL + wGeometry.plotW}
                    y2={wGeometry.oy}
                    stroke="var(--ch9-axis)"
                    strokeWidth="1.1"
                  />
                  <line
                    x1={wGeometry.ox}
                    y1={wGeometry.dims.padT}
                    x2={wGeometry.ox}
                    y2={wGeometry.dims.padT + wGeometry.plotH}
                    stroke="var(--ch9-axis)"
                    strokeWidth="1.1"
                  />
                  {wGeometry.logCircles.map((c) => (
                    <g key={`lc-${c.rVal}`}>
                      <circle
                        cx={wGeometry.ox}
                        cy={wGeometry.oy}
                        r={c.rPx}
                        fill="none"
                        stroke="var(--ch9-grid)"
                        strokeWidth="1"
                        strokeDasharray="3,3"
                      />
                      <text
                        x={wGeometry.ox + c.rPx * 0.707 + 3}
                        y={wGeometry.oy - c.rPx * 0.707 - 2}
                        fontSize={wGeometry.dims.tickFs - 1}
                        className="ch9-svg-math"
                        fill="var(--text-sub)"
                      >
                        |w|={c.rVal}
                      </text>
                    </g>
                  ))}
                </g>
              )}

              <g clipPath={`url(#${wClipId})`}>
                {/* 像曲線全体（破線） */}
                {wGeometry.fullPathD && (
                  <path
                    d={wGeometry.fullPathD}
                    fill="none"
                    stroke="var(--ch9-rest)"
                    strokeWidth="1.8"
                    strokeDasharray="5,4"
                    strokeLinejoin="round"
                  />
                )}

                {/* 辿った像曲線 f(γ([0, t]))（実線） */}
                {wGeometry.tracedPathD && (
                  <path
                    d={wGeometry.tracedPathD}
                    fill="none"
                    stroke="var(--ch9-traced)"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                )}

                {/* 進行方向矢印 */}
                {wGeometry.tracedArrow && (
                  <polygon points={wGeometry.tracedArrow} fill="var(--ch9-traced)" />
                )}

                {/* 原点 w = 0 からの動径ベクトル */}
                {wGeometry.curPt && !currentEval.isAtZero && (
                  <line
                    x1={wGeometry.ox}
                    y1={wGeometry.oy}
                    x2={wGeometry.curPt.x}
                    y2={wGeometry.curPt.y}
                    stroke="var(--ch9-traced)"
                    strokeWidth="1.35"
                    strokeDasharray="3,3"
                    opacity="0.78"
                  />
                )}

                {/* 原点 w = 0 のマーカー（巻き数の中心） */}
                <g transform={`translate(${wGeometry.ox.toFixed(2)}, ${wGeometry.oy.toFixed(2)})`}>
                  {isZeroOnBoundary && (
                    <circle
                      r="11"
                      fill="var(--ch9-pole-halo)"
                      stroke="var(--ch9-pole)"
                      strokeWidth="1.4"
                      strokeDasharray="3,2"
                    />
                  )}
                  <polygon
                    points="0,-5.2 5.2,0 0,5.2 -5.2,0"
                    fill="var(--bg-main)"
                    stroke={isZeroOnBoundary ? 'var(--ch9-pole)' : 'var(--ch9-warn)'}
                    strokeWidth="2"
                  />
                  <text
                    x="8"
                    y="13"
                    fontSize={wGeometry.dims.tickFs}
                    fontWeight="700"
                    className="ch9-svg-math"
                    fill={isZeroOnBoundary ? 'var(--ch9-pole)' : 'var(--ch9-warn)'}
                    stroke="var(--bg-sub)"
                    strokeWidth="3.2"
                    paintOrder="stroke"
                  >
                    0
                  </text>
                </g>

                {/* 現在の像点 w(t) */}
                {wGeometry.curPt && (
                  <circle
                    cx={wGeometry.curPt.x}
                    cy={wGeometry.curPt.y}
                    r="5.6"
                    fill="var(--ch9-traced)"
                    stroke="var(--bg-main)"
                    strokeWidth="2.1"
                  />
                )}

                {/* 枠外の像点方向インジケータ */}
                {wGeometry.curOutOfView && wGeometry.curEdgeArrow && (
                  <polygon points={wGeometry.curEdgeArrow} fill="var(--ch9-pole)" />
                )}
              </g>

              <rect
                x={wGeometry.dims.padL}
                y={wGeometry.dims.padT}
                width={wGeometry.plotW}
                height={wGeometry.plotH}
                fill="none"
                stroke="var(--text-sub)"
                strokeWidth="1.1"
              />
              <text
                x={wGeometry.dims.padL + wGeometry.plotW * 0.5}
                y={wGeometry.dims.H - 6}
                textAnchor="middle"
                fontSize={wGeometry.dims.labelFs}
                className="ch9-svg-math"
                fill="var(--text-sub)"
              >
                Re(<tspan className="ch9-svg-math-it">w</tspan>)
              </text>
              <text
                x={13}
                y={wGeometry.dims.padT + wGeometry.plotH * 0.5}
                textAnchor="middle"
                fontSize={wGeometry.dims.labelFs}
                className="ch9-svg-math"
                fill="var(--text-sub)"
                transform={`rotate(-90 13 ${wGeometry.dims.padT + wGeometry.plotH * 0.5})`}
              >
                Im(<tspan className="ch9-svg-math-it">w</tspan>)
              </text>
            </svg>
          </div>

          <div className="ch9-plot-subbar">
            <div className="ch9-segmented" role="group" aria-label="像平面の縮尺切り替え">
              {(
                [
                  { id: 'auto', label: '全体表示' },
                  { id: 'origin', label: '原点拡大' },
                  { id: 'log', label: '対数動径（偏角保存）' }
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`ch9-segmented-btn${wScaleMode === opt.id ? ' is-active' : ''}`}
                  aria-pressed={wScaleMode === opt.id}
                  onClick={() => setWScaleMode(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {(wGeometry.isClipped || wGeometry.isInnerLoopTiny || wGeometry.curOutOfView) && (
            <p className={`ch9-mini-hint${isPoleOnBoundary ? ' is-warn' : ''}`}>
              {isPoleOnBoundary
                ? '極 b = −1 が単位円上にあるため、t → π で |f(z)| → ∞ と枠外へ発散します（t = π を境に枝を分断して描画しています）。'
                : wGeometry.isClipped
                  ? '極近傍で像が大きく広がる（または原点拡大中の）ため、枠外部分をクリップしています。全体と原点周りを同時に見るには「対数動径（偏角保存）」を使ってください。'
                  : '原点付近の小ループと遠方ループの半径比が大きいため、原点周りの巻き方は「原点拡大」または「対数動径（偏角保存）」で見やすくなります。'}
            </p>
          )}

          <div className="ch9-legend" aria-label="w 平面の凡例">
            <span className="ch9-legend-item">
              <span className="ch9-swatch-line" style={{ backgroundColor: 'var(--ch9-traced)' }} aria-hidden="true" />
              <span>辿った像 <MathInline tex="f(\gamma([0, t]))" /></span>
            </span>
            <span className="ch9-legend-item">
              <span className="ch9-swatch-dashed" style={{ color: 'var(--ch9-rest)' }} aria-hidden="true" />
              <span>像曲線全体</span>
            </span>
            <span className="ch9-legend-item">
              <span className="ch9-swatch-hollow-diamond" aria-hidden="true" />
              <span>原点 <MathInline tex="w = 0" /></span>
            </span>
          </div>
        </div>
      </div>

      {/* 中段：偏角の累積推移グラフ */}
      <div className="ch9-plot-card is-full">
        <div className="ch9-plot-head">
          <span className="ch9-plot-heading">
            {isBoundaryCase ? (
              <>
                開区間上の局所回転数の推移（偏角の <MathInline tex="2\pi" /> 換算、全周{' '}
                <MathInline tex="\Delta\arg f" /> は未定義）
              </>
            ) : (
              <>
                累積偏角の回転数推移（<MathInline tex="\frac{\theta(t) - \theta(0)}{2\pi}" />）
              </>
            )}
          </span>
          <span className="ch9-plot-note">
            {isBoundaryCase
              ? '境界特異点のため不連続・全周の巻き数は未定義'
              : `t = 2π で回転数が整数 ${
                  windingNumber !== null && windingNumber > 0
                    ? `+${windingNumber}`
                    : windingNumber !== null && windingNumber < 0
                      ? `−${Math.abs(windingNumber)}`
                      : '0'
                } に着地`}
          </span>
        </div>

        <div ref={argWrapRef} className="ch9-svg-wrap">
          <svg
            className="ch9-svg"
            viewBox={`0 0 ${argChart.dims.W} ${argChart.dims.H}`}
            role="img"
            aria-label={`角度 t ∈ [0, 2π] に沿った累積偏角の回転数推移グラフ。${isBoundaryCase ? '境界上に零点または極があるため不連続となり、全周の偏角変化と巻き数は未定義です。' : `途中の t では連続的に変化し、t = 2π で回転数が厳密に整数 ${windingNumber} に到達します。`}`}
          >
            <defs>
              <clipPath id={argClipId}>
                <rect
                  x={argChart.dims.padL}
                  y={argChart.dims.padT}
                  width={argChart.plotW}
                  height={argChart.plotH}
                />
              </clipPath>
            </defs>

            <rect
              x={argChart.dims.padL}
              y={argChart.dims.padT}
              width={argChart.plotW}
              height={argChart.plotH}
              fill="var(--bg-sub)"
            />

            {/* 整数回転ライン（水平線） */}
            {argChart.yTicks.map((yv) => {
              const py = argChart.mapY(yv);
              const isZeroLine = yv === 0;
              return (
                <g key={`ay-${yv}`}>
                  <line
                    x1={argChart.dims.padL}
                    y1={py}
                    x2={argChart.dims.padL + argChart.plotW}
                    y2={py}
                    stroke={isZeroLine ? 'var(--ch9-axis)' : 'var(--ch9-grid)'}
                    strokeWidth={isZeroLine ? '1.2' : '1'}
                    strokeDasharray={isZeroLine ? undefined : '4,3'}
                  />
                  <text
                    x={argChart.dims.padL - 7}
                    y={py + 4}
                    textAnchor="end"
                    fontSize={argChart.dims.tickFs}
                    className="ch9-svg-math"
                    fill="var(--text-sub)"
                  >
                    {yv > 0 ? `+${yv}` : formatAxisTick(yv)}
                  </text>
                </g>
              );
            })}

            {/* 横軸 t 目盛り */}
            {argChart.xTicks.map((xt) => {
              const px = argChart.mapX(xt.val);
              return (
                <g key={`ax-${xt.label}`}>
                  <line
                    x1={px}
                    y1={argChart.dims.padT}
                    x2={px}
                    y2={argChart.dims.padT + argChart.plotH}
                    stroke="var(--ch9-grid)"
                  />
                  <text
                    x={px}
                    y={argChart.dims.padT + argChart.plotH + 16}
                    textAnchor="middle"
                    fontSize={argChart.dims.tickFs}
                    className="ch9-svg-math"
                    fill="var(--text-sub)"
                  >
                    {xt.label}
                  </text>
                </g>
              );
            })}

            <g clipPath={`url(#${argClipId})`}>
              {/* 境界特異点の垂直破線 */}
              {isZeroOnBoundary && (
                <>
                  <line
                    x1={argChart.mapX(0)}
                    y1={argChart.dims.padT}
                    x2={argChart.mapX(0)}
                    y2={argChart.dims.padT + argChart.plotH}
                    stroke="var(--ch9-pole)"
                    strokeWidth="2"
                    strokeDasharray="4,3"
                  />
                  <line
                    x1={argChart.mapX(TWO_PI)}
                    y1={argChart.dims.padT}
                    x2={argChart.mapX(TWO_PI)}
                    y2={argChart.dims.padT + argChart.plotH}
                    stroke="var(--ch9-pole)"
                    strokeWidth="2"
                    strokeDasharray="4,3"
                  />
                </>
              )}
              {isPoleOnBoundary && (
                <line
                  x1={argChart.mapX(Math.PI)}
                  y1={argChart.dims.padT}
                  x2={argChart.mapX(Math.PI)}
                  y2={argChart.dims.padT + argChart.plotH}
                  stroke="var(--ch9-pole)"
                  strokeWidth="2"
                  strokeDasharray="4,3"
                />
              )}

              {/* 全体の曲線 */}
              {argChart.fullPathD && (
                <path
                  d={argChart.fullPathD}
                  fill="none"
                  stroke={isBoundaryCase ? 'var(--ch9-warn)' : 'var(--ch9-rest)'}
                  strokeWidth="1.9"
                  strokeDasharray="5,4"
                />
              )}

              {/* 現在 t までの累積部分 */}
              {!isBoundaryCase && argChart.tracedPathD && (
                <path
                  d={argChart.tracedPathD}
                  fill="none"
                  stroke="var(--ch9-traced)"
                  strokeWidth="2.8"
                />
              )}

              {/* 境界不連続点の白丸 */}
              {argChart.openDots.map((od, idx) => (
                <circle
                  key={`od-${idx}`}
                  cx={argChart.mapX(od.x)}
                  cy={argChart.mapY(od.y)}
                  r="4.2"
                  fill="var(--bg-main)"
                  stroke="var(--ch9-pole)"
                  strokeWidth="2"
                />
              ))}

              {/* 現在位置カーソル */}
              <line
                x1={argChart.mapX(currentT)}
                y1={argChart.dims.padT}
                x2={argChart.mapX(currentT)}
                y2={argChart.dims.padT + argChart.plotH}
                stroke="var(--ch9-traced)"
                strokeWidth="1.2"
                strokeDasharray="3,3"
                opacity="0.7"
              />
              {argChart.curDot && (
                <circle
                  cx={argChart.curDot.x}
                  cy={argChart.curDot.y}
                  r="4.8"
                  fill={isBoundaryCase ? 'var(--ch9-warn)' : 'var(--ch9-traced)'}
                  stroke="var(--bg-main)"
                  strokeWidth="1.8"
                />
              )}
            </g>

            <rect
              x={argChart.dims.padL}
              y={argChart.dims.padT}
              width={argChart.plotW}
              height={argChart.plotH}
              fill="none"
              stroke="var(--text-sub)"
              strokeWidth="1.1"
            />
            <text
              x={argChart.dims.padL + argChart.plotW * 0.5}
              y={argChart.dims.H - 5}
              textAnchor="middle"
              fontSize={argChart.dims.labelFs}
              className="ch9-svg-math"
              fill="var(--text-sub)"
            >
              周回角 <tspan className="ch9-svg-math-it">t</tspan>
            </text>
            <text
              x={13}
              y={argChart.dims.padT + argChart.plotH * 0.5}
              textAnchor="middle"
              fontSize={argChart.dims.labelFs - 0.5}
              className="ch9-svg-math"
              fill="var(--text-sub)"
              transform={`rotate(-90 13 ${argChart.dims.padT + argChart.plotH * 0.5})`}
            >
              回転数
            </text>
          </svg>
        </div>
      </div>

      {/* 下段 2 カラム：操作パネル + 読み取り・照合パネル */}
      <div className="ch9-bottom-grid">
        <div className="ch9-card">
          <h5 className="ch9-card-title">零点・極の位置と周回角の操作</h5>

          <div className="ch9-slider-block">
            <label className="ch9-slider-label" htmlFor={`${uid}-a`}>
              <span>
                2 位零点 <MathInline tex="a \in [0.20, 1.80]" />（<MathInline tex="\operatorname{ord}_a(f) = +2" />）
              </span>
              <span className="ch9-mono">
                a = {a.toFixed(2)}（{isZeroOnBoundary ? '境界上' : zeroInside ? '内側' : '外側'}）
              </span>
            </label>
            <input
              id={`${uid}-a`}
              type="range"
              className="ch9-slider"
              min={A_MIN}
              max={A_MAX}
              step={0.05}
              value={a}
              aria-valuetext={`2位零点 a = ${a.toFixed(2)}、単位円の${isZeroOnBoundary ? '境界上' : zeroInside ? '内側' : '外側'}`}
              onChange={(e) => setA(snapToStep(Number(e.target.value), 0.05, A_MIN, A_MAX, 2))}
            />
            <div className="ch9-preset-row">
              {[0.4, 0.5, 1.0, 1.6].map((val) => {
                const active = Math.abs(a - val) < 1e-4;
                return (
                  <button
                    key={val}
                    type="button"
                    className={`ch9-chip-btn is-sm${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setA(val)}
                  >
                    {val === 1 ? 'a = 1.00（境界）' : `a = ${val.toFixed(2)}`}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ch9-slider-block">
            <label className="ch9-slider-label" htmlFor={`${uid}-b`}>
              <span>
                1 位極 <MathInline tex="b \in [-1.80, -0.20]" />（<MathInline tex="\operatorname{ord}_b(f) = -1" />）
              </span>
              <span className="ch9-mono">
                b = {formatSigned(b, 2)}（{isPoleOnBoundary ? '境界上' : poleInside ? '内側' : '外側'}）
              </span>
            </label>
            <input
              id={`${uid}-b`}
              type="range"
              className="ch9-slider"
              min={B_MIN}
              max={B_MAX}
              step={0.05}
              value={b}
              aria-valuetext={`1位極 b = ${formatSigned(b, 2)}、単位円の${isPoleOnBoundary ? '境界上' : poleInside ? '内側' : '外側'}`}
              onChange={(e) => setB(snapToStep(Number(e.target.value), 0.05, B_MIN, B_MAX, 2))}
            />
            <div className="ch9-preset-row">
              {[-1.6, -1.5, -1.0, -0.5].map((val) => {
                const active = Math.abs(b - val) < 1e-4;
                return (
                  <button
                    key={val}
                    type="button"
                    className={`ch9-chip-btn is-sm${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setB(val)}
                  >
                    {val === -1 ? 'b = −1.00（境界）' : `b = ${formatSigned(val, 2)}`}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ch9-slider-block">
            <label className="ch9-slider-label" htmlFor={`${uid}-deg`}>
              <span>
                周回角 <MathInline tex="t \in [0, 2\pi]" />（<MathInline tex="z = e^{it}" />）
              </span>
              <span className="ch9-mono">
                {deg}°（{currentT.toFixed(2)} rad）
              </span>
            </label>
            <input
              id={`${uid}-deg`}
              type="range"
              className="ch9-slider"
              min={0}
              max={360}
              step={1}
              value={deg}
              aria-valuetext={`周回角 ${deg}度、${currentT.toFixed(2)}ラジアン`}
              onChange={(e) => setDeg(clamp(Math.round(Number(e.target.value)), 0, 360))}
            />
            <div className="ch9-preset-row">
              {[0, 90, 180, 270, 360].map((val) => {
                const active = deg === val;
                return (
                  <button
                    key={val}
                    type="button"
                    className={`ch9-chip-btn is-sm${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setDeg(val)}
                  >
                    {val}°
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="ch9-card">
          <h5 className="ch9-card-title">読み取り値と偏角の原理の照合</h5>

          <div className="ch9-section-subhead">
            <span>現在の周回位置 <MathInline tex="t" />（途中の累積値）</span>
            <span className="ch9-kind-tag is-approx">実数値</span>
          </div>

          <dl className="ch9-readout-list">
            <div className="ch9-readout-row">
              <dt className="ch9-readout-key">
                単位円上の点 <MathInline tex="z(t) = e^{it}" />
              </dt>
              <dd className="ch9-readout-val">{formatComplex(currentEval.z, 3)}</dd>
            </div>
            <div className="ch9-readout-row">
              <dt className="ch9-readout-key">
                像の値 <MathInline tex="w(t) = f(z(t))" />
              </dt>
              <dd
                className={`ch9-readout-val${
                  currentEval.isAtPole ? ' is-pole' : currentEval.isAtZero ? ' is-zero' : ' is-accent'
                }`}
              >
                {currentEval.isAtPole
                  ? '発散（1 位極・未定義）'
                  : currentEval.isAtZero
                    ? '0（2 位零点）'
                    : formatComplex(currentEval.w, 3)}
              </dd>
              {!currentEval.isAtPole && !currentEval.isAtZero && (
                <dd className="ch9-readout-sub">
                  |w(t)| = {formatCompactValue(currentEval.absW, 3)}
                </dd>
              )}
            </div>
            <div className="ch9-readout-row">
              <dt className="ch9-readout-key">
                途中までの累積偏角 <MathInline tex="\theta(t) - \theta(0)" />
              </dt>
              <dd className={`ch9-readout-val${isBoundaryCase ? ' is-warn' : ''}`}>
                {currentCumArg !== null
                  ? `${formatSignedWithPlus(currentCumArg, 3)} rad`
                  : '全周持ち上げ未定義'}
              </dd>
              <dd className="ch9-readout-sub">
                {currentCumArg !== null
                  ? `回転数換算：${formatSignedWithPlus(currentCumArg / TWO_PI, 3)} 周（途中は一般に非整数）`
                  : currentPrincipalArg !== null
                    ? `参考・現在点の偏角の一つ（rad）：${formatRepresentativeArg(currentPrincipalArg)}`
                    : '現在点は零点または極のため偏角も未定義'}
              </dd>
            </div>
          </dl>

          <div className="ch9-section-subhead">
            <span>全周 <MathInline tex="C(0, 1)" /> の整数計数（定理 10.1）</span>
            <span className={`ch9-kind-tag ${isBoundaryCase ? 'is-warn' : 'is-exact'}`}>
              {isBoundaryCase ? '仮定不成立' : '厳密整数'}
            </span>
          </div>

          <dl className="ch9-readout-list">
            <div className="ch9-readout-row">
              <dt className="ch9-readout-key">
                <span>内部の零点数（重複度込み）</span>
                <MathInline tex="N_0 = 2[\lvert a\rvert < 1]" />
              </dt>
              <dd className={`ch9-readout-val${isZeroOnBoundary ? ' is-warn' : ' is-zero'}`}>
                {isZeroOnBoundary ? '0（境界上なので除外）' : `${zeroOrderContribution}`}
              </dd>
            </div>
            <div className="ch9-readout-row">
              <dt className="ch9-readout-key">
                <span>内部の極数（位数込み）</span>
                <MathInline tex="N_\infty = [\lvert b\rvert < 1]" />
              </dt>
              <dd className={`ch9-readout-val${isPoleOnBoundary ? ' is-warn' : ''}`}>
                {isPoleOnBoundary ? '0（境界上なので除外）' : `${poleOrderContribution}`}
              </dd>
            </div>
            <div className="ch9-readout-row is-highlight">
              <dt className="ch9-readout-key">
                <span>全周巻き数</span>
                <MathInline tex="\operatorname{Ind}(f\circ C(0,1), 0)" />
                {!isBoundaryCase && <MathInline tex="= N_0 - N_\infty" />}
              </dt>
              <dd className={`ch9-readout-val${isBoundaryCase ? ' is-pole' : ' is-accent'}`}>
                {windingNumber === null
                  ? '未定義'
                  : windingNumber > 0
                    ? `+${windingNumber}`
                    : windingNumber < 0
                      ? `−${Math.abs(windingNumber)}`
                      : '0'}
              </dd>
              {windingNumber !== null ? (
                <dd className="ch9-readout-sub">
                  全周偏角変化 Δ arg f ={' '}
                  {windingNumber === 0
                    ? '0'
                    : windingNumber > 0
                      ? `+${windingNumber * 2}π`
                      : `−${Math.abs(windingNumber * 2)}π`}{' '}
                  rad
                </dd>
              ) : (
                <dd className="ch9-readout-sub">
                  全周の偏角増分・線積分も未定義（N₀ − N∞ との等号は不成立）
                </dd>
              )}
            </div>
          </dl>

          <div className={`ch9-insight-box${isBoundaryCase ? ' is-warn' : ''}`}>
            <strong>いま起きていること：</strong>
            {isZeroOnBoundary && isPoleOnBoundary ? (
              <>
                2 位零点 <MathInline tex="z = 1" /> と 1 位極 <MathInline tex="z = -1" /> がともに単位円周上に乗っているため、
                開単位円板内部の個数は <MathInline tex="N_0 = 0" />・<MathInline tex="N_\infty = 0" />（境界上なので除外）ですが、
                像曲線は原点を通過し、さらに <MathInline tex="t \to \pi" /> で無限遠へ発散します。
                線積分 <MathInline tex="\int_{C(0,1)} \frac{f'}{f}\,dz" /> も全周の偏角増分・巻き数も定義できません。
              </>
            ) : isZeroOnBoundary ? (
              <>
                2 位零点 <MathInline tex="a = 1" /> が単位円周上に達し、像曲線が原点 <MathInline tex="w = 0" /> を通過するため、
                開単位円板内部の零点数は <MathInline tex="N_0 = 0" />（境界上なので除外）と数えられる一方、
                全周巻き数・全周偏角増分・線積分は未定義です。現在の極 <MathInline tex={`b = ${b.toFixed(2)}`} />（境界上ではない）を固定して{' '}
                <MathInline tex="a = 0.95" /> と <MathInline tex="a = 1.05" /> を比べると、
                重複度 2 の寄与が丸ごと消えて巻き数が一気に 2 だけ跳びます。
              </>
            ) : isPoleOnBoundary ? (
              <>
                1 位極 <MathInline tex="b = -1" /> が単位円周上に達し、<MathInline tex="z \to -1" /> で像が無限遠へ発散するため、
                開単位円板内部の極数は <MathInline tex="N_\infty = 0" />（境界上なので除外）と数えられる一方、
                全周巻き数・全周偏角増分・線積分は未定義です。現在の零点 <MathInline tex={`a = ${a.toFixed(2)}`} />（境界上ではない）を固定して{' '}
                <MathInline tex="b = -1.05" /> と <MathInline tex="b = -0.95" /> を比べると、
                極の寄与 −1 の有無で巻き数が 1 だけ跳びます。
              </>
            ) : (
              <>
                単位円上に零点も極もないため、途中の <MathInline tex="t" /> では累積偏角{' '}
                <MathInline tex="\theta(t) - \theta(0)" /> が滑らかに増減しつつも、
                1 周終えた <MathInline tex="t = 2\pi" /> では <MathInline tex="2\pi" /> で割った回転数{' '}
                <MathInline tex="\frac{\theta(t) - \theta(0)}{2\pi}" /> が必ず整数{' '}
                <MathInline tex="N_0 - N_\infty" />（<MathInline tex={`${zeroOrderContribution} - ${poleOrderContribution} = ${windingNumber}`} />）に着地します。
                全周の偏角増分はこの整数の <MathInline tex="2\pi" /> 倍です。
              </>
            )}
          </div>
        </div>
      </div>

      {/* 本文 §10.2 に対応する観察の問い */}
      <div className="ch9-questions-box">
        <p className="ch9-questions-title">観察の問い（定理 10.1 との照合）</p>
        <ol className="ch9-questions-list">
          <li>
            まず <MathInline tex="a = 0.40" />（内側）・<MathInline tex="b = -1.60" />（外側）で{' '}
            <MathInline tex="t" /> を <MathInline tex="0^\circ" /> から <MathInline tex="360^\circ" /> まで動かし、
            像曲線が原点を反時計回りに 2 周（回転数 <MathInline tex="+2" />、全周偏角変化{' '}
            <MathInline tex="\Delta\arg f = 4\pi" />）することを確かめよう。
          </li>
          <li>
            <MathInline tex="a = 0.40" />（内側）に固定したまま極 <MathInline tex="b" /> を{' '}
            <MathInline tex="-1.60" /> から <MathInline tex="-0.50" /> へ引き入れると、
            境界 <MathInline tex="b = -1" /> では <MathInline tex="N_\infty = 0" />（境界上なので除外）となる一方で全周巻き数・線積分は未定義となり、
            通過後に巻き数が <MathInline tex="+2" /> から <MathInline tex="+1" /> へちょうど 1 だけ減る理由を像曲線の動きから追ってみよう。
          </li>
          <li>
            次に <MathInline tex="b = -0.50" />（内側）に固定したまま零点 <MathInline tex="a" /> を{' '}
            <MathInline tex="0.40" /> から <MathInline tex="1.60" /> へ外側へ出し、
            境界 <MathInline tex="a = 1" /> では <MathInline tex="N_0 = 0" />（境界上なので除外）かつ巻き数未定義となって、
            跨いだ前後で巻き数が <MathInline tex="+1" /> から <MathInline tex="-1" /> へ一気に 2 跳ぶ様子を{' '}
            <MathInline tex="N_0 - N_\infty" /> と照合してみよう（外側の <MathInline tex="b = -1.60" /> のままだと{' '}
            <MathInline tex="+2" /> から <MathInline tex="0" /> へ跳ぶことも確かめよう）。
          </li>
        </ol>
      </div>

      <p className="ch9-disclaimer">
        ※ 像曲線の描画は極・零点近傍を細分化した有限サンプル点の折れ線近似であり、数値表示は倍精度浮動小数点による丸め値です。
        偏角の原理（定理 10.1）の厳密な成立は、数値実験や図の観察ではなく本文 §10.2 の留数定理と偏角持ち上げによる証明に基づきます。
      </p>
    </section>
  );
}

/* ============================================================================
 * 対話型図解 11.1：正弦関数と有限積の実軸上の比較と零点
 *   sin(πx) vs P_N(x) = πx Π_{n=1}^N (1 - x^2 / n^2)
 * ============================================================================ */

interface SinePreset {
  id: string;
  label: string;
  N: number;
  R: number;
  x0: number;
}

interface BorderExit {
  x: number;
  side: 'top' | 'bottom';
}

const SINE_N_MIN = 1;
const SINE_N_MAX = 20;
const SINE_R_MIN = 2;
const SINE_R_MAX = 8;
const SINE_Y_MIN = -2.5;
const SINE_Y_MAX = 2.5;
const DEFAULT_SINE_N = 2;
const DEFAULT_SINE_R = 3;
const DEFAULT_SINE_X0 = 2.5;

const SINE_PRESETS: readonly SinePreset[] = [
  { id: 'init', label: '初期比較（R = 3, N = 2）', N: 2, R: 3, x0: 2.5 },
  { id: 'match-zeros', label: '零点捕捉（R = 3, N = 3）', N: 3, R: 3, x0: 2.5 },
  { id: 'converge', label: '区間収束（R = 3, N = 12）', N: 12, R: 3, x0: 2.5 },
  { id: 'peel-off', label: '広域の剥離（R = 6, N = 5）', N: 5, R: 6, x0: 5.5 },
  { id: 'wallis', label: 'ウォリス点（x = 0.5, N = 8）', N: 8, R: 3, x0: 0.5 }
];

/** 整数点で厳密に 0 を返す sin(πx) の評価 */
export function evalSinPi(x: number): number {
  const k = Math.round(x);
  const r = x - k;
  if (r === 0) return 0;
  const s = Math.sin(Math.PI * r);
  return Math.abs(k) % 2 === 0 ? s : -s;
}

/**
 * 正弦関数の有限積 P_N(x) = πx Π_{n=1}^N (1 - x^2 / n^2)。
 * (n - x)(n + x) / n^2 として計算し、整数零点近傍での桁落ちを防ぐ。
 */
export function evalSinePartialProduct(x: number, N: number): number {
  if (x === 0) return 0;
  let prod = Math.PI * x;
  for (let n = 1; n <= N; n += 1) {
    const factor = ((n - x) * (n + x)) / (n * n);
    prod *= factor;
    if (prod === 0) return 0;
  }
  return prod;
}

/**
 * 固定した縦軸範囲 [yMin, yMax] 内で y = f(x) の曲線を厳密にクリップし、
 * 枠外への逸脱・再進入位置（▲ / ▼ マーカー用）も抽出する。
 */
function buildClippedGraphPath(
  samples: readonly Point2D[],
  yMin: number,
  yMax: number,
  mapX: (x: number) => number,
  mapY: (y: number) => number
): { pathD: string; exits: BorderExit[]; hasClipped: boolean } {
  const segments: Point2D[][] = [];
  const rawExits: BorderExit[] = [];
  let current: Point2D[] = [];
  let hasClipped = false;

  const inRange = (y: number) => y >= yMin && y <= yMax;

  const intersectBorder = (p1: Point2D, p2: Point2D, borderY: number): Point2D => {
    const dy = p2.y - p1.y;
    const t = Math.abs(dy) < 1e-15 ? 0.5 : (borderY - p1.y) / dy;
    return {
      x: p1.x + t * (p2.x - p1.x),
      y: borderY
    };
  };

  for (let i = 0; i < samples.length; i += 1) {
    const pt = samples[i];
    if (!Number.isFinite(pt.x) || !Number.isFinite(pt.y)) {
      if (current.length > 0) {
        segments.push(current);
        current = [];
      }
      continue;
    }

    const inside = inRange(pt.y);
    if (!inside) hasClipped = true;

    if (i === 0) {
      if (inside) current.push(pt);
      continue;
    }

    const prev = samples[i - 1];
    if (!Number.isFinite(prev.x) || !Number.isFinite(prev.y)) {
      if (inside) current = [pt];
      continue;
    }
    const prevInside = inRange(prev.y);

    if (prevInside && inside) {
      current.push(pt);
    } else if (prevInside && !inside) {
      const side: 'top' | 'bottom' = pt.y > yMax ? 'top' : 'bottom';
      const borderY = side === 'top' ? yMax : yMin;
      const hit = intersectBorder(prev, pt, borderY);
      current.push(hit);
      segments.push(current);
      current = [];
      rawExits.push({ x: hit.x, side });
    } else if (!prevInside && inside) {
      const side: 'top' | 'bottom' = prev.y > yMax ? 'top' : 'bottom';
      const borderY = side === 'top' ? yMax : yMin;
      const hit = intersectBorder(prev, pt, borderY);
      current = [hit, pt];
      rawExits.push({ x: hit.x, side });
    } else if ((prev.y < yMin && pt.y > yMax) || (prev.y > yMax && pt.y < yMin)) {
      // 枠外の下から上（または上から下）へ 1 区間で一気に突き抜けるケースも取りこぼさない
      const firstSide: 'top' | 'bottom' = prev.y > yMax ? 'top' : 'bottom';
      const secondSide: 'top' | 'bottom' = firstSide === 'top' ? 'bottom' : 'top';
      const hit1 = intersectBorder(prev, pt, firstSide === 'top' ? yMax : yMin);
      const hit2 = intersectBorder(prev, pt, secondSide === 'top' ? yMax : yMin);
      segments.push([hit1, hit2]);
      rawExits.push({ x: hit1.x, side: firstSide });
      rawExits.push({ x: hit2.x, side: secondSide });
    }
  }

  if (current.length > 0) {
    segments.push(current);
  }

  const pathD = segments
    .filter((seg) => seg.length >= 2)
    .map((seg) =>
      seg
        .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(p.x).toFixed(2)} ${mapY(p.y).toFixed(2)}`)
        .join(' ')
    )
    .join(' ');

  // 枠端マーカーが近接して重ならないようピクセル間隔で間引く
  const exits: BorderExit[] = [];
  for (const ex of rawExits) {
    const px = mapX(ex.x);
    if (
      exits.every(
        (kept) => kept.side !== ex.side || Math.abs(mapX(kept.x) - px) >= 16
      )
    ) {
      exits.push(ex);
    }
  }

  return { pathD, exits, hasClipped };
}

export function SineInfiniteProductFigure() {
  const uid = useId();
  const plotWrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const draggingRef = useRef<boolean>(false);

  const plotWrapWidth = useElementWidth(plotWrapRef, 620);
  const isCompact = plotWrapWidth < 430;

  const [N, setN] = useState<number>(DEFAULT_SINE_N);
  const [R, setR] = useState<number>(DEFAULT_SINE_R);
  const [rawProbeX, setRawProbeX] = useState<number>(DEFAULT_SINE_X0);

  const probeX = clamp(rawProbeX, -R, R);

  const handleChangeR = useCallback((nextR: number) => {
    const cleanR = snapToStep(nextR, 0.5, SINE_R_MIN, SINE_R_MAX, 1);
    setR(cleanR);
    setRawProbeX((prev) => snapToStep(prev, 0.05, -cleanR, cleanR, 2));
  }, []);

  const handleReset = useCallback(() => {
    setN(DEFAULT_SINE_N);
    setR(DEFAULT_SINE_R);
    setRawProbeX(DEFAULT_SINE_X0);
  }, []);

  const applyPreset = useCallback((preset: SinePreset) => {
    setN(preset.N);
    setR(preset.R);
    setRawProbeX(preset.x0);
  }, []);

  const isPresetActive = useCallback(
    (preset: SinePreset) =>
      N === preset.N &&
      Math.abs(R - preset.R) < 1e-6 &&
      Math.abs(probeX - preset.x0) < 0.026,
    [N, R, probeX]
  );

  /* 選択点 x0 での厳密・数値評価 */
  const probeEval = useMemo(() => {
    const sinVal = evalSinPi(probeX);
    const prodVal = evalSinePartialProduct(probeX, N);
    const absErr = Math.abs(prodVal - sinVal);
    const isProdClipped = prodVal > SINE_Y_MAX || prodVal < SINE_Y_MIN;
    const isInteger = Math.abs(probeX - Math.round(probeX)) < ZERO_TOL;
    const intVal = Math.round(probeX);
    const isTrueZero = isInteger;
    const isProdZero = isInteger && Math.abs(intVal) <= N;
    return {
      sinVal,
      prodVal,
      absErr,
      isProdClipped,
      isTrueZero,
      isProdZero,
      intVal
    };
  }, [probeX, N]);

  /* グラフ曲線・零点・区間 [-R, R] の標本誤差計算 */
  const chartData = useMemo(() => {
    const dims = isCompact
      ? { W: 310, H: 256, padL: 44, padR: 14, padT: 22, padB: 40, tickFs: 11.5, labelFs: 12 }
      : { W: 640, H: 316, padL: 52, padR: 20, padT: 24, padB: 44, tickFs: 12, labelFs: 12.5 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const mapX = (x: number) => dims.padL + ((x + R) / (2 * R)) * plotW;
    const mapY = (y: number) =>
      dims.padT + (1 - (y - SINE_Y_MIN) / (SINE_Y_MAX - SINE_Y_MIN)) * plotH;

    // 500 分割＋全整数点を含む固定標本グリッド（probeX 移動で再計算しない）
    const xsRaw: number[] = [-R, R];
    const gridN = 500;
    for (let i = 1; i < gridN; i += 1) {
      xsRaw.push(-R + (2 * R * i) / gridN);
    }
    const maxInt = Math.floor(R + 1e-9);
    for (let m = -maxInt; m <= maxInt; m += 1) {
      xsRaw.push(m);
    }
    xsRaw.sort((u, v) => u - v);
    const xs: number[] = [];
    for (let i = 0; i < xsRaw.length; i += 1) {
      if (i === 0 || xsRaw[i] - xs[xs.length - 1] > 1e-9) {
        xs.push(xsRaw[i]);
      }
    }

    const sinSamples: Point2D[] = [];
    const prodSamples: Point2D[] = [];
    let maxErr = 0;
    let maxErrX = 0;
    let maxAbsProd = 0;

    for (const x of xs) {
      const sv = evalSinPi(x);
      const pv = evalSinePartialProduct(x, N);
      sinSamples.push({ x, y: sv });
      prodSamples.push({ x, y: pv });
      const err = Math.abs(pv - sv);
      if (err > maxErr) {
        maxErr = err;
        maxErrX = x;
      }
      const ap = Math.abs(pv);
      if (ap > maxAbsProd) {
        maxAbsProd = ap;
      }
    }

    const sinPathD = sinSamples
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(p.x).toFixed(2)} ${mapY(p.y).toFixed(2)}`)
      .join(' ');
    const prodClipped = buildClippedGraphPath(prodSamples, SINE_Y_MIN, SINE_Y_MAX, mapX, mapY);

    // 表示区間内の整数零点（共有零点 vs 未捕捉の真の零点）
    const zeros: { m: number; matched: boolean; px: number }[] = [];
    for (let m = -maxInt; m <= maxInt; m += 1) {
      zeros.push({
        m,
        matched: Math.abs(m) <= N,
        px: mapX(m)
      });
    }

    const xTickCandidates: number[] = [];
    const stepX = R <= 4 ? 1 : R <= 6 ? (isCompact ? 2 : 1) : 2;
    for (let v = -Math.floor(R / stepX) * stepX; v <= Math.floor(R / stepX) * stepX; v += stepX) {
      xTickCandidates.push(v);
    }
    const xTicks = filterSpacedTicks(
      xTickCandidates,
      mapX,
      isCompact ? 34 : 40,
      dims.padL + 8,
      dims.padL + plotW - 8
    );
    const yTicks = [-2, -1, 0, 1, 2];

    const sharedMax = Math.min(N, maxInt);
    const trueZeroCount = 2 * maxInt + 1;
    const sharedZeroCount = 2 * sharedMax + 1;
    const missedZeroCount = trueZeroCount - sharedZeroCount;

    return {
      dims,
      plotW,
      plotH,
      mapX,
      mapY,
      sinPathD,
      prodPathD: prodClipped.pathD,
      exits: prodClipped.exits,
      hasClipped: prodClipped.hasClipped,
      zeros,
      xTicks,
      yTicks,
      maxErr,
      maxErrX,
      maxAbsProd,
      maxInt,
      sharedMax,
      trueZeroCount,
      sharedZeroCount,
      missedZeroCount,
      sampleCount: xs.length
    };
  }, [isCompact, R, N]);

  const updateProbeFromPointer = useCallback(
    (clientX: number) => {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0) return;
      const vx = ((clientX - rect.left) / rect.width) * chartData.dims.W;
      const frac = (vx - chartData.dims.padL) / chartData.plotW;
      const xWorld = -R + frac * (2 * R);
      setRawProbeX(snapToStep(xWorld, 0.05, -R, R, 2));
    },
    [chartData.dims.W, chartData.dims.padL, chartData.plotW, R]
  );

  const handleSvgPointerDown = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      draggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateProbeFromPointer(e.clientX);
    },
    [updateProbeFromPointer]
  );

  const handleSvgPointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      if (!draggingRef.current) return;
      updateProbeFromPointer(e.clientX);
    },
    [updateProbeFromPointer]
  );

  const handleSvgPointerUp = useCallback((e: ReactPointerEvent<SVGSVGElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  const handleSvgKeyDown = useCallback(
    (e: ReactKeyboardEvent<SVGSVGElement>) => {
      const step = e.shiftKey ? 0.05 : 0.25;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        setRawProbeX((prev) => snapToStep(prev + step, 0.05, -R, R, 2));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        setRawProbeX((prev) => snapToStep(prev - step, 0.05, -R, R, 2));
      } else if (e.key === 'PageUp') {
        e.preventDefault();
        setRawProbeX((prev) => snapToStep(prev + 1, 0.05, -R, R, 2));
      } else if (e.key === 'PageDown') {
        e.preventDefault();
        setRawProbeX((prev) => snapToStep(prev - 1, 0.05, -R, R, 2));
      } else if (e.key === 'Home') {
        e.preventDefault();
        setRawProbeX(-R);
      } else if (e.key === 'End') {
        e.preventDefault();
        setRawProbeX(R);
      }
    },
    [R]
  );

  const clipId = `${uid}-sine-clip`;
  const probePxX = chartData.mapX(probeX);
  const probeSinY = chartData.mapY(probeEval.sinVal);
  const probeProdY = probeEval.isProdClipped
    ? null
    : chartData.mapY(probeEval.prodVal);
  const probeClippedSide: 'top' | 'bottom' | null = probeEval.isProdClipped
    ? probeEval.prodVal > SINE_Y_MAX
      ? 'top'
      : 'bottom'
    : null;

  const xQuickCandidates = [0.5, 1.5, 2.5, 3.0, 5.5].filter((v) => v <= R + 1e-9);

  return (
    <section
      className="ch9-fig"
      aria-label="対話型図解 11.1：正弦関数と有限積の実軸上の比較と零点"
    >
      <div className="ch9-fig-head">
        <h4 className="ch9-fig-title">
          対話型図解 11.1：正弦関数と有限積の実軸上の比較と零点
        </h4>
        <p className="ch9-fig-sub">
          実軸の区間 <MathInline tex="[-R, R]" /> と固定した縦軸範囲{' '}
          <MathInline tex="y \in [-2.5, 2.5]" /> の中で、
          <MathInline tex="\sin(\pi x)" /> と有限積{' '}
          <MathInline tex="P_N(x) = \pi x \prod_{n=1}^{N}\left(1 - \frac{x^2}{n^2}\right)" />{' '}
          を重ねて比較します。項数 <MathInline tex="N" /> や表示幅 <MathInline tex="R" />、
          調べたい点 <MathInline tex="x_0" /> を動かし、各 <MathInline tex="N" /> を固定して{' '}
          <MathInline tex="\lvert x\rvert \to \infty" /> とすると多項式 <MathInline tex="P_N(x)" /> が有界でなく{' '}
          <MathInline tex="\lvert P_N(x)\rvert \to \infty" /> となる一方、固定区間 <MathInline tex="[-R, R]" /> 上では{' '}
          <MathInline tex="N \to \infty" /> で一様に <MathInline tex="\sin(\pi x)" /> へ近づく様子（広義一様収束と{' '}
          <MathInline tex="\mathbb{R}" /> 全体での一様収束の違い）を確かめてください。
        </p>
      </div>

      {/* 上部プリセット・状態バー */}
      <div className="ch9-toolbar">
        <div className="ch9-toolbar-top">
          <span className="ch9-toolbar-label">すぐ試せる代表ケース</span>
          <div className="ch9-toolbar-actions">
            <span
              className={`ch9-status-pill ${
                chartData.hasClipped
                  ? 'is-amber'
                  : chartData.missedZeroCount > 0
                    ? 'is-info'
                    : 'is-ok'
              }`}
            >
              {chartData.hasClipped
                ? chartData.missedZeroCount > 0
                  ? `表示枠外あり（|y| > 2.5・未捕捉零点 ${chartData.missedZeroCount} 個）`
                  : '表示枠外あり（|y| > 2.5・区間内の全零点一致）'
                : chartData.missedZeroCount > 0
                  ? `未捕捉の真の零点が ${chartData.missedZeroCount} 個`
                  : `区間 [−${formatAxisTick(R)}, ${formatAxisTick(R)}] の全零点が一致（枠内）`}
            </span>
            <button
              type="button"
              className="ch9-chip-btn is-sm is-reset"
              onClick={handleReset}
            >
              初期値へ戻す
            </button>
          </div>
        </div>
        <div className="ch9-preset-row" role="group" aria-label="代表パラメータのプリセット">
          {SINE_PRESETS.map((preset) => {
            const active = isPresetActive(preset);
            return (
              <button
                key={preset.id}
                type="button"
                className={`ch9-chip-btn is-sm${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* メイングラフパネル */}
      <div className="ch9-plot-card is-full">
        <div className="ch9-plot-head">
          <span className="ch9-plot-heading">
            <MathInline tex="\sin(\pi x)" /> と有限積 <MathInline tex={`P_{${N}}(x)`} />（
            <MathInline tex={`x \\in [-${formatAxisTick(R)}, ${formatAxisTick(R)}]`} />、
            <MathInline tex="y \in [-2.5, 2.5]" /> 固定）
          </span>
          <span className="ch9-plot-note">クリック・ドラッグ／矢印キーで点 x₀ を選択</span>
        </div>

        <div ref={plotWrapRef} className="ch9-svg-wrap">
          <svg
            ref={svgRef}
            className="ch9-svg is-interactive"
            viewBox={`0 0 ${chartData.dims.W} ${chartData.dims.H}`}
            tabIndex={0}
            role="application"
            aria-label={`区間 [-${R}, ${R}]、縦軸 [-2.5, 2.5] 固定での sin(πx) と有限積 P_${N}(x) の比較グラフ。選択点 x₀ = ${formatSigned(probeX, 2)}、絶対誤差 ${formatCompactValue(probeEval.absErr, 4)}。クリック・ドラッグまたは矢印キー（Shift併用で 0.05 微調整、PageUp・PageDown、Home・End）で x₀ を動かせます。`}
            onPointerDown={handleSvgPointerDown}
            onPointerMove={handleSvgPointerMove}
            onPointerUp={handleSvgPointerUp}
            onPointerCancel={handleSvgPointerUp}
            onKeyDown={handleSvgKeyDown}
          >
            <defs>
              <clipPath id={clipId}>
                <rect
                  x={chartData.dims.padL}
                  y={chartData.dims.padT}
                  width={chartData.plotW}
                  height={chartData.plotH}
                />
              </clipPath>
            </defs>

            <rect
              x={chartData.dims.padL}
              y={chartData.dims.padT}
              width={chartData.plotW}
              height={chartData.plotH}
              fill="var(--bg-sub)"
            />

            {/* |x| > N の零点不足領域（薄い網掛け帯） */}
            {R > N && (
              <g clipPath={`url(#${clipId})`}>
                <rect
                  x={chartData.dims.padL}
                  y={chartData.dims.padT}
                  width={Math.max(0, chartData.mapX(-N) - chartData.dims.padL)}
                  height={chartData.plotH}
                  fill="var(--ch9-outer-band)"
                />
                <rect
                  x={chartData.mapX(N)}
                  y={chartData.dims.padT}
                  width={Math.max(0, chartData.dims.padL + chartData.plotW - chartData.mapX(N))}
                  height={chartData.plotH}
                  fill="var(--ch9-outer-band)"
                />
                <line
                  x1={chartData.mapX(-N)}
                  y1={chartData.dims.padT}
                  x2={chartData.mapX(-N)}
                  y2={chartData.dims.padT + chartData.plotH}
                  stroke="var(--ch9-outer-line)"
                  strokeWidth="1.2"
                  strokeDasharray="4,3"
                />
                <line
                  x1={chartData.mapX(N)}
                  y1={chartData.dims.padT}
                  x2={chartData.mapX(N)}
                  y2={chartData.dims.padT + chartData.plotH}
                  stroke="var(--ch9-outer-line)"
                  strokeWidth="1.2"
                  strokeDasharray="4,3"
                />
              </g>
            )}

            {/* Y グリッド・目盛り */}
            {chartData.yTicks.map((yv) => {
              const py = chartData.mapY(yv);
              const isAxis = yv === 0;
              const isAmp = Math.abs(yv) === 1;
              return (
                <g key={`sy-${yv}`}>
                  <line
                    x1={chartData.dims.padL}
                    y1={py}
                    x2={chartData.dims.padL + chartData.plotW}
                    y2={py}
                    stroke={isAxis ? 'var(--ch9-axis)' : 'var(--ch9-grid)'}
                    strokeWidth={isAxis ? '1.3' : '1'}
                    strokeDasharray={isAmp ? '3,3' : undefined}
                  />
                  <text
                    x={chartData.dims.padL - 7}
                    y={py + 4}
                    textAnchor="end"
                    fontSize={chartData.dims.tickFs}
                    className="ch9-svg-math"
                    fill="var(--text-sub)"
                  >
                    {formatAxisTick(yv)}
                  </text>
                </g>
              );
            })}

            {/* X グリッド・目盛り */}
            {chartData.xTicks.map((xv) => {
              const px = chartData.mapX(xv);
              const isAxis = xv === 0;
              return (
                <g key={`sx-${xv}`}>
                  <line
                    x1={px}
                    y1={chartData.dims.padT}
                    x2={px}
                    y2={chartData.dims.padT + chartData.plotH}
                    stroke={isAxis ? 'var(--ch9-axis)' : 'var(--ch9-grid)'}
                    strokeWidth={isAxis ? '1.2' : '1'}
                  />
                  <text
                    x={px}
                    y={chartData.dims.padT + chartData.plotH + 17}
                    textAnchor="middle"
                    fontSize={chartData.dims.tickFs}
                    className="ch9-svg-math"
                    fill="var(--text-sub)"
                  >
                    {formatAxisTick(xv)}
                  </text>
                </g>
              );
            })}

            {/* クリップされた曲線群・零点・選択点 */}
            <g clipPath={`url(#${clipId})`}>
              {/* 有限積 P_N(x)（実線・下層） */}
              {chartData.prodPathD && (
                <path
                  d={chartData.prodPathD}
                  fill="none"
                  stroke="var(--ch9-prod)"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
              )}

              {/* 真の関数 sin(πx)（破線・上層：重なっても見分けられる） */}
              <path
                d={chartData.sinPathD}
                fill="none"
                stroke="var(--ch9-sin)"
                strokeWidth="2.1"
                strokeDasharray="6,4"
                strokeLinejoin="round"
              />

              {/* 零点マーカー（y = 0 上） */}
              {chartData.zeros.map((zItem) => {
                const cy = chartData.mapY(0);
                if (zItem.matched) {
                  return (
                    <circle
                      key={`z-${zItem.m}`}
                      cx={zItem.px}
                      cy={cy}
                      r="4.2"
                      fill="var(--ch9-zero)"
                      stroke="var(--bg-main)"
                      strokeWidth="1.5"
                    />
                  );
                }
                return (
                  <polygon
                    key={`z-${zItem.m}`}
                    points={`${zItem.px.toFixed(2)},${(cy - 5).toFixed(2)} ${(zItem.px + 5).toFixed(2)},${cy.toFixed(2)} ${zItem.px.toFixed(2)},${(cy + 5).toFixed(2)} ${(zItem.px - 5).toFixed(2)},${cy.toFixed(2)}`}
                    fill="var(--bg-main)"
                    stroke="var(--ch9-warn)"
                    strokeWidth="2"
                  />
                );
              })}

              {/* 選択点 x0 の垂直ガイドラインと誤差線分 */}
              <line
                x1={probePxX}
                y1={chartData.dims.padT}
                x2={probePxX}
                y2={chartData.dims.padT + chartData.plotH}
                stroke="var(--text-sub)"
                strokeWidth="1.1"
                strokeDasharray="3,3"
                opacity="0.7"
              />

              {probeProdY !== null && (
                <line
                  x1={probePxX}
                  y1={probeSinY}
                  x2={probePxX}
                  y2={probeProdY}
                  stroke="var(--ch9-pole)"
                  strokeWidth="2.2"
                />
              )}

              {/* sin(πx0) の丸点 */}
              <circle
                cx={probePxX}
                cy={probeSinY}
                r="4.8"
                fill="var(--ch9-sin)"
                stroke="var(--bg-main)"
                strokeWidth="1.8"
              />

              {/* P_N(x0) の四角点（枠内のとき） */}
              {probeProdY !== null && (
                <rect
                  x={probePxX - 4.4}
                  y={probeProdY - 4.4}
                  width="8.8"
                  height="8.8"
                  rx="1.5"
                  fill="var(--ch9-prod)"
                  stroke="var(--bg-main)"
                  strokeWidth="1.7"
                />
              )}
            </g>

            {/* 枠外へ逸脱した曲線の端マーカー（▲ / ▼） */}
            {chartData.exits.map((ex, idx) => {
              const px = chartData.mapX(ex.x);
              const isTop = ex.side === 'top';
              const tipY = isTop ? chartData.dims.padT + 2 : chartData.dims.padT + chartData.plotH - 2;
              const baseY = isTop ? chartData.dims.padT + 9 : chartData.dims.padT + chartData.plotH - 9;
              return (
                <polygon
                  key={`ex-${idx}`}
                  points={`${px.toFixed(2)},${tipY.toFixed(2)} ${(px - 4.2).toFixed(2)},${baseY.toFixed(2)} ${(px + 4.2).toFixed(2)},${baseY.toFixed(2)}`}
                  fill="var(--ch9-prod)"
                  opacity="0.88"
                />
              );
            })}

            {/* 選択点 P_N(x0) が枠外にある場合の強調矢印 */}
            {probeClippedSide && (
              <polygon
                points={
                  probeClippedSide === 'top'
                    ? `${probePxX.toFixed(2)},${(chartData.dims.padT - 1).toFixed(2)} ${(probePxX - 5.5).toFixed(2)},${(chartData.dims.padT + 9).toFixed(2)} ${(probePxX + 5.5).toFixed(2)},${(chartData.dims.padT + 9).toFixed(2)}`
                    : `${probePxX.toFixed(2)},${(chartData.dims.padT + chartData.plotH + 1).toFixed(2)} ${(probePxX - 5.5).toFixed(2)},${(chartData.dims.padT + chartData.plotH - 9).toFixed(2)} ${(probePxX + 5.5).toFixed(2)},${(chartData.dims.padT + chartData.plotH - 9).toFixed(2)}`
                }
                fill="var(--ch9-pole)"
                stroke="var(--bg-main)"
                strokeWidth="1.2"
              />
            )}

            {/* 外枠と軸ラベル */}
            <rect
              x={chartData.dims.padL}
              y={chartData.dims.padT}
              width={chartData.plotW}
              height={chartData.plotH}
              fill="none"
              stroke="var(--text-sub)"
              strokeWidth="1.1"
            />
            <text
              x={chartData.dims.padL + chartData.plotW * 0.5}
              y={chartData.dims.H - 6}
              textAnchor="middle"
              fontSize={chartData.dims.labelFs}
              className="ch9-svg-math-it"
              fill="var(--text-sub)"
            >
              x
            </text>
            <text
              x={13}
              y={chartData.dims.padT + chartData.plotH * 0.5}
              textAnchor="middle"
              fontSize={chartData.dims.labelFs}
              className="ch9-svg-math-it"
              fill="var(--text-sub)"
              transform={`rotate(-90 13 ${chartData.dims.padT + chartData.plotH * 0.5})`}
            >
              y
            </text>
          </svg>
        </div>

        {chartData.hasClipped && (
          <p className="ch9-mini-hint">
            ▲・▼ 印は <MathInline tex={`P_{${N}}(x)`} /> が固定縦軸範囲{' '}
            <MathInline tex="[-2.5, 2.5]" /> の外へ抜けた境界位置です（有限の各 <MathInline tex="x" /> で値は有限ですが、
            <MathInline tex="\lvert P_N(x)\rvert > 2.5" /> の部分をクリップしています）。
            {R > N ? (
              <>
                網掛け帯 <MathInline tex={`\\lvert x\\rvert > ${N}`} /> は <MathInline tex={`P_{${N}}(x)`} /> の零点が存在しない範囲であり、
                この外側に限らず <MathInline tex={`\\lvert x\\rvert \\le ${N}`} /> の内側でも絶対値が <MathInline tex="2.5" /> を超えれば枠外になります。
              </>
            ) : (
              <>
                現在は <MathInline tex={`R \\le N = ${N}`} /> のため区間内の整数零点はすべて揃っていますが、
                振幅が大きい箇所では <MathInline tex={`\\lvert x\\rvert \\le ${N}`} /> の内側でも{' '}
                <MathInline tex="[-2.5, 2.5]" /> をはみ出します。
              </>
            )}
          </p>
        )}

        <div className="ch9-legend" aria-label="グラフの凡例">
          <span className="ch9-legend-item">
            <span className="ch9-swatch-line" style={{ backgroundColor: 'var(--ch9-prod)' }} aria-hidden="true" />
            <span>有限積 <MathInline tex="P_N(x)" /></span>
          </span>
          <span className="ch9-legend-item">
            <span className="ch9-swatch-dashed" style={{ color: 'var(--ch9-sin)' }} aria-hidden="true" />
            <span>真の関数 <MathInline tex="\sin(\pi x)" /></span>
          </span>
          <span className="ch9-legend-item">
            <span className="ch9-swatch-dot" style={{ backgroundColor: 'var(--ch9-zero)' }} aria-hidden="true" />
            <span>一致する零点（<MathInline tex="\lvert m\rvert \le N" />）</span>
          </span>
          <span className="ch9-legend-item">
            <span className="ch9-swatch-hollow-diamond" aria-hidden="true" />
            <span>真の零点のみ（<MathInline tex="\lvert m\rvert > N" />）</span>
          </span>
          {R > N && (
            <span className="ch9-legend-item">
              <span
                className="ch9-swatch-box"
                style={{ backgroundColor: 'var(--ch9-outer-band)', color: 'var(--ch9-warn)' }}
                aria-hidden="true"
              />
              <span>零点不足域 <MathInline tex="\lvert x\rvert > N" /></span>
            </span>
          )}
          {chartData.hasClipped && (
            <span className="ch9-legend-item">
              <span className="ch9-swatch-tri" aria-hidden="true">▲</span>
              <span>表示枠外へ逸脱</span>
            </span>
          )}
        </div>
      </div>

      {/* 下段 2 カラム：操作パネル + 数値・零点読み取り */}
      <div className="ch9-bottom-grid">
        <div className="ch9-card">
          <h5 className="ch9-card-title">打ち切り項数・表示幅・選択点の操作</h5>

          <div className="ch9-slider-block">
            <label className="ch9-slider-label" htmlFor={`${uid}-n`}>
              <span>
                有限積の項数 <MathInline tex="N \in [1, 20]" />（多項式次数 <MathInline tex="2N + 1" />）
              </span>
              <span className="ch9-mono">N = {N}（{2 * N + 1} 次）</span>
            </label>
            <input
              id={`${uid}-n`}
              type="range"
              className="ch9-slider"
              min={SINE_N_MIN}
              max={SINE_N_MAX}
              step={1}
              value={N}
              aria-valuetext={`有限積の項数 N = ${N}、多項式次数 ${2 * N + 1}`}
              onChange={(e) => setN(clamp(Math.round(Number(e.target.value)), SINE_N_MIN, SINE_N_MAX))}
            />
            <div className="ch9-preset-row">
              {[1, 2, 3, 4, 5, 8, 12, 20].map((val) => {
                const active = N === val;
                return (
                  <button
                    key={val}
                    type="button"
                    className={`ch9-chip-btn is-sm${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setN(val)}
                  >
                    N = {val}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ch9-slider-block">
            <label className="ch9-slider-label" htmlFor={`${uid}-r`}>
              <span>
                表示幅 <MathInline tex="R \in [2, 8]" />（区間 <MathInline tex="[-R, R]" />）
              </span>
              <span className="ch9-mono">
                [−{formatAxisTick(R)}, {formatAxisTick(R)}]
              </span>
            </label>
            <input
              id={`${uid}-r`}
              type="range"
              className="ch9-slider"
              min={SINE_R_MIN}
              max={SINE_R_MAX}
              step={0.5}
              value={R}
              aria-valuetext={`表示幅 R = ${formatAxisTick(R)}、区間マイナス${formatAxisTick(R)}から${formatAxisTick(R)}`}
              onChange={(e) => handleChangeR(Number(e.target.value))}
            />
            <div className="ch9-preset-row">
              {[2, 3, 4, 6, 8].map((val) => {
                const active = Math.abs(R - val) < 1e-6;
                return (
                  <button
                    key={val}
                    type="button"
                    className={`ch9-chip-btn is-sm${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => handleChangeR(val)}
                  >
                    R = {val}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ch9-slider-block">
            <label className="ch9-slider-label" htmlFor={`${uid}-x0`}>
              <span>
                数値比較する点 <MathInline tex="x_0 \in [-R, R]" />
              </span>
              <span className="ch9-mono">x₀ = {formatSigned(probeX, 2)}</span>
            </label>
            <input
              id={`${uid}-x0`}
              type="range"
              className="ch9-slider"
              min={-R}
              max={R}
              step={0.05}
              value={probeX}
              aria-valuetext={`選択点 x₀ = ${formatSigned(probeX, 2)}`}
              onChange={(e) => setRawProbeX(snapToStep(Number(e.target.value), 0.05, -R, R, 2))}
            />
            <div className="ch9-preset-row">
              {xQuickCandidates.map((val) => {
                const active = Math.abs(probeX - val) < 0.026;
                return (
                  <button
                    key={val}
                    type="button"
                    className={`ch9-chip-btn is-sm${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setRawProbeX(val)}
                  >
                    {val === 0.5 ? 'x₀ = 0.5（ウォリス）' : `x₀ = ${val.toFixed(1)}`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="ch9-card">
          <h5 className="ch9-card-title">選択点の値・絶対誤差と零点の対照</h5>

          <div className="ch9-section-subhead">
            <span>選択点 <MathInline tex={`x_0 = ${formatSigned(probeX, 2)}`} /> での比較</span>
            <span className={`ch9-kind-tag ${probeEval.isProdClipped ? 'is-amber' : 'is-approx'}`}>
              {probeEval.isProdClipped ? '枠外（|y| > 2.5）' : '倍精度計算'}
            </span>
          </div>

          <dl className="ch9-readout-list">
            <div className="ch9-readout-row">
              <dt className="ch9-readout-key">
                真の値 <MathInline tex="\sin(\pi x_0)" />
              </dt>
              <dd className="ch9-readout-val">{formatCompactValue(probeEval.sinVal, 6)}</dd>
            </div>
            <div className="ch9-readout-row">
              <dt className="ch9-readout-key">
                有限積 <MathInline tex={`P_{${N}}(x_0)`} />
              </dt>
              <dd className={`ch9-readout-val${probeEval.isProdClipped ? ' is-pole' : ' is-accent'}`}>
                {formatCompactValue(probeEval.prodVal, 6)}
              </dd>
              {probeEval.isProdClipped && (
                <dd className="ch9-readout-sub">
                  固定表示範囲 [−2.5, 2.5] の外側にあります
                </dd>
              )}
            </div>
            <div className="ch9-readout-row is-highlight">
              <dt className="ch9-readout-key">
                絶対誤差 <MathInline tex={`\\lvert P_{${N}}(x_0) - \\sin(\\pi x_0)\\rvert`} />
              </dt>
              <dd className={`ch9-readout-val${probeEval.absErr > 0.5 ? ' is-pole' : ' is-zero'}`}>
                {formatCompactValue(probeEval.absErr, 6)}
              </dd>
              {probeEval.isTrueZero && (
                <dd className="ch9-readout-sub">
                  {probeEval.isProdZero
                    ? `x₀ = ${probeEval.intVal} は sin(πx) と P_${N}(x) の共通零点`
                    : `x₀ = ${probeEval.intVal} は sin(πx) の真の零点だが |${probeEval.intVal}| > ${N} のため P_${N} は非零`}
                </dd>
              )}
            </div>
          </dl>

          <div className="ch9-section-subhead">
            <span>表示区間 <MathInline tex={`[-${formatAxisTick(R)}, ${formatAxisTick(R)}]`} /> の零点と標本誤差</span>
            <span className="ch9-kind-tag is-approx">離散標本近似</span>
          </div>

          <dl className="ch9-readout-list">
            <div className="ch9-readout-row">
              <dt className="ch9-readout-key">
                真の零点（<MathInline tex="\mathbb{Z} \cap [-R, R]" />）
              </dt>
              <dd className="ch9-readout-val">
                {chartData.trueZeroCount} 個（0, ±1, …, ±{chartData.maxInt}）
              </dd>
            </div>
            <div className="ch9-readout-row">
              <dt className="ch9-readout-key">
                有限積 <MathInline tex={`P_{${N}}`} /> と一致する零点
              </dt>
              <dd className="ch9-readout-val is-zero">
                {chartData.sharedZeroCount} 個（|m| ≤ {chartData.sharedMax}）
              </dd>
              <dd className="ch9-readout-sub">
                未捕捉の真の零点：
                {chartData.missedZeroCount === 0
                  ? 'なし（区間内はすべて一致）'
                  : `${chartData.missedZeroCount} 個（${chartData.sharedMax + 1} ≤ |m| ≤ ${chartData.maxInt}）`}
              </dd>
            </div>
            <div className="ch9-readout-row">
              <dt className="ch9-readout-key">
                区間標本最大誤差（{chartData.sampleCount} 点）
              </dt>
              <dd className={`ch9-readout-val${chartData.maxErr > 0.5 ? ' is-warn' : ' is-accent'}`}>
                {formatCompactValue(chartData.maxErr, 5)}
              </dd>
              <dd className="ch9-readout-sub">
                標本最大点 x ≈ {formatSigned(chartData.maxErrX, 2)} ／ 標本最大 |P_{N}| ≈{' '}
                {formatCompactValue(chartData.maxAbsProd, 3)}
              </dd>
            </div>
          </dl>

          <div className={`ch9-insight-box${chartData.hasClipped ? ' is-amber' : ''}`}>
            <strong>いま起きていること：</strong>
            {R > N ? (
              <>
                表示幅 <MathInline tex={`R = ${formatAxisTick(R)}`} /> が項数{' '}
                <MathInline tex={`N = ${N}`} /> を超えており、網掛け帯{' '}
                <MathInline tex={`\\lvert x\\rvert > ${N}`} /> には <MathInline tex={`P_{${N}}(x)`} /> の零点がなく、
                各因子 <MathInline tex="1 - x^2/n^2" /> がすべて負となって <MathInline tex="\lvert x\rvert" /> が増えるほど絶対値が大きくなります。
                有限の各 <MathInline tex="x" /> で <MathInline tex={`P_{${N}}(x)`} /> の値は有限ですが、
                <MathInline tex={`N = ${N}`} /> を固定したまま <MathInline tex="\lvert x\rvert \to \infty" /> とすると{' '}
                <MathInline tex={`${2 * N + 1}`} /> 次多項式ゆえ <MathInline tex={`\\lvert P_{${N}}(x)\\rvert \\to \\infty`} /> となる一方、
                <MathInline tex="\sin(\pi x)" /> は有界（<MathInline tex="\lvert \sin(\pi x)\rvert \le 1" />）なので、
                <MathInline tex="\mathbb{R}" /> 全体では一様収束しません。
              </>
            ) : chartData.hasClipped ? (
              <>
                区間 <MathInline tex={`[-${formatAxisTick(R)}, ${formatAxisTick(R)}]`} /> 内の全整数零点が{' '}
                <MathInline tex={`P_{${N}}(x)`} /> に取り込まれていますが、
                区間端付近ではまだ波形が大きくずれて表示枠 <MathInline tex="[-2.5, 2.5]" /> をはみ出す箇所があります。
                有界区間 <MathInline tex={`[-${formatAxisTick(R)}, ${formatAxisTick(R)}]`} /> を固定したまま{' '}
                <MathInline tex="N" /> をさらに増やすと、この区間上では一様に <MathInline tex="\sin(\pi x)" /> へ近づきます（広義一様収束）。
              </>
            ) : (
              <>
                区間 <MathInline tex={`[-${formatAxisTick(R)}, ${formatAxisTick(R)}]`} /> 内の全整数零点が{' '}
                <MathInline tex={`P_{${N}}(x)`} /> に取り込まれ、波形も表示枠 <MathInline tex="[-2.5, 2.5]" /> 内に収まっています。
                固定区間 <MathInline tex={`[-${formatAxisTick(R)}, ${formatAxisTick(R)}]`} /> 上では{' '}
                <MathInline tex="N" /> を増やすと一様に <MathInline tex="\sin(\pi x)" /> へ近づきますが、
                各 <MathInline tex="N" /> を固定して <MathInline tex="\lvert x\rvert \to \infty" /> とすると多項式ゆえ{' '}
                <MathInline tex="\lvert P_N(x)\rvert \to \infty" /> となり、実軸全体では一様収束しません。
              </>
            )}
          </div>
        </div>
      </div>

      {/* 本文 §11.3 に対応する観察の問い */}
      <div className="ch9-questions-box">
        <p className="ch9-questions-title">観察の問い（定理 11.2・系 11.1 との照合）</p>
        <ol className="ch9-questions-list">
          <li>
            表示幅を <MathInline tex="R = 3" /> に固定し、<MathInline tex="N = 1, 2, 3, 4, 8, 12" /> と増やしてみよう。
            区間標本最大誤差は単調に減るだろうか（<MathInline tex="N = 1 \to 2" /> では約 <MathInline tex="75.40 \to 94.25" /> と一度増え、
            <MathInline tex="N = 3" /> で約 <MathInline tex="7.53" /> へ落ちる）。また <MathInline tex="N = 3" /> で区間{' '}
            <MathInline tex="[-3, 3]" /> の全整数零点が揃っても波形まで一致するだろうか。<MathInline tex="x_0 = 2.5" /> の値（枠外）を読み、
            さらに <MathInline tex="N" /> を増やして固定区間上で一様に近づく様子を確かめよう。
          </li>
          <li>
            <MathInline tex="N = 5" /> に固定したまま表示幅 <MathInline tex="R" /> を 4 から 6、8 へと広げ、
            <MathInline tex="\lvert x\rvert" /> を大きくしていくと 11 次多項式 <MathInline tex="P_5(x)" /> の振幅が際限なく増大し（<MathInline tex="\lvert P_5(x)\rvert \to \infty" />）、
            有界な <MathInline tex="\sin(\pi x)" /> から大きく離れていく様子を観察しよう。
            各 <MathInline tex="N" /> を固定した <MathInline tex="\lvert x\rvert \to \infty" /> の挙動と、
            固定区間上で <MathInline tex="N \to \infty" /> とする挙動（広義一様収束）の違いを確認しよう。
          </li>
          <li>
            <MathInline tex="x_0 = 0.5" /> を選び <MathInline tex="N" /> を増やすと、
            <MathInline tex="P_N(1/2) \to \sin(\pi/2) = 1" /> となる様子がウォリスの積公式（系 11.1 (1)）に対応していることを確かめよう。
          </li>
        </ol>
      </div>

      <p className="ch9-disclaimer">
        ※ グラフ曲線および区間標本最大誤差は有限個の離散標本点上の倍精度浮動小数点計算による数値実験であり、
        有限打ち切り <MathInline tex="P_N(x)" /> の振る舞いを視覚化したものです。
        無限積表示 <MathInline tex="\sin(\pi z) = \pi z \prod_{n=1}^{\infty}(1 - z^2/n^2)" /> の広義一様収束の厳密な証明は本文 §11.3（定理 11.2）によります。
      </p>
    </section>
  );
}
