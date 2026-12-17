import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject
} from 'react';
import { complexZeta } from '../utils/complexZeta';
import { MathInline } from './Math';
import './ComplexPowerFigure.css';

/* ============================================================================
 * 型定義・定数
 * ============================================================================ */

type FigureMode = 'spiral' | 'coloring';
type DcFunctionId = 'z' | 'z2m1' | 'exp' | 'log' | 'zetaN';

interface ComplexNum {
  re: number;
  im: number;
}

type EvalStatus =
  | 'normal'
  | 'zero'
  | 'near-zero'
  | 'branch-point'
  | 'branch-cut'
  | 'overflow'
  | 'undefined';

interface DcEvalResult {
  status: EvalStatus;
  value: ComplexNum | null;
  abs: number | null;
  phaseRep: number | null;
  isNegativeRealValue?: boolean;
  branchLimits?: { upperIm: number; lowerIm: number; realPart: number };
}

interface SpiralPreset {
  label: string;
  sigma: number;
  t: number;
}

interface DcSamplePoint {
  label: string;
  x: number;
  y: number;
}

interface DcFunctionMeta {
  id: DcFunctionId;
  shortLabel: string;
  texLabel: string;
  varName: 'z' | 's';
  badgeText: string;
  badgeTone: 'info' | 'ok' | 'amber';
  defaultPoint: { x: number; y: number };
  samples: DcSamplePoint[];
}

const MAX_TERM_N = 200;
const OVERFLOW_LIMIT = 1e12;
const ZERO_LIMIT = 1e-12;
const INV_LN2 = 1 / Math.LN2;

const LOG_TABLE: Float64Array = (() => {
  const arr = new Float64Array(MAX_TERM_N + 1);
  for (let n = 1; n <= MAX_TERM_N; n += 1) {
    arr[n] = Math.log(n);
  }
  return arr;
})();

const SPIRAL_PRESETS: readonly SpiralPreset[] = [
  { label: '収束 1.20 + 14.1i', sigma: 1.2, t: 14.1 },
  { label: '実軸 1.50 + 0i', sigma: 1.5, t: 0 },
  { label: '極 s = 1', sigma: 1.0, t: 0 },
  { label: '第1零点付近 0.50 + 14.1i', sigma: 0.5, t: 14.1 },
  { label: '境界 1.00 + 14.1i', sigma: 1.0, t: 14.1 }
];

const SPIRAL_N_PRESETS: readonly number[] = [10, 40, 100, 200];
const DC_ZOOM_OPTIONS: readonly number[] = [1.5, 3, 6, 10];
const DC_ZETA_N_PRESETS: readonly number[] = [5, 10, 20, 40, 80];

const DC_FUNCTIONS: readonly DcFunctionMeta[] = [
  {
    id: 'z',
    shortLabel: 'z',
    texLabel: 'f(z) = z',
    varName: 'z',
    badgeText: '整関数・原点 z = 0 に1位零点',
    badgeTone: 'ok',
    defaultPoint: { x: 1.0, y: 0.6 },
    samples: [
      { label: 'z = 0（零点）', x: 0, y: 0 },
      { label: 'z = 1', x: 1, y: 0 },
      { label: 'z = i', x: 0, y: 1 },
      { label: 'z = −1', x: -1, y: 0 }
    ]
  },
  {
    id: 'z2m1',
    shortLabel: 'z² − 1',
    texLabel: 'f(z) = z^2 - 1',
    varName: 'z',
    badgeText: '整関数・z = ±1 に1位零点',
    badgeTone: 'ok',
    defaultPoint: { x: 1.0, y: 0.0 },
    samples: [
      { label: 'z = −1（零点）', x: -1, y: 0 },
      { label: 'z = 1（零点）', x: 1, y: 0 },
      { label: 'z = 0', x: 0, y: 0 },
      { label: 'z = 1 + i', x: 1, y: 1 }
    ]
  },
  {
    id: 'exp',
    shortLabel: 'exp(z)',
    texLabel: 'f(z) = e^z',
    varName: 'z',
    badgeText: '整関数・零点なし・虚軸周期 2π',
    badgeTone: 'info',
    defaultPoint: { x: 0.5, y: 1.2 },
    samples: [
      { label: 'z = 0', x: 0, y: 0 },
      { label: 'z = iπ', x: 0, y: Math.PI },
      { label: 'z = 1 + i', x: 1, y: 1 },
      { label: 'z = −2 + 0.5i', x: -2, y: 0.5 }
    ]
  },
  {
    id: 'log',
    shortLabel: 'Log z（主値）',
    texLabel: 'f(z) = \\operatorname{Log} z',
    varName: 'z',
    badgeText: '分岐切断 (−∞, 0]・z = 1 に零点',
    badgeTone: 'amber',
    defaultPoint: { x: -1.2, y: 0.2 },
    samples: [
      { label: 'z = 1（零点）', x: 1, y: 0 },
      { label: 'z = 0（分岐点）', x: 0, y: 0 },
      { label: 'z = −1（切断上）', x: -1, y: 0 },
      { label: '−1 + 0.1i（切断直上）', x: -1, y: 0.1 },
      { label: '−1 − 0.1i（切断直下）', x: -1, y: -0.1 }
    ]
  },
  {
    id: 'zetaN',
    shortLabel: '有限和 ζN(s)',
    texLabel: 'f(s) = \\zeta_N(s)',
    varName: 's',
    badgeText: '有限和 = 整関数（極はない）',
    badgeTone: 'info',
    defaultPoint: { x: 1.0, y: 0.0 },
    samples: [
      { label: 's = 1（極なし・有限値）', x: 1, y: 0 },
      { label: 's = 2', x: 2, y: 0 },
      { label: 's = 0.5 + 2i', x: 0.5, y: 2 },
      { label: 's = −1 + 2i', x: -1, y: 2 }
    ]
  }
];

/* ============================================================================
 * 数値・色空間・フォーマット用ユーティリティ
 * ============================================================================ */

/** 色相・位相表示用の代表角 θ ∈ (−π, π]（負の実軸上は +π）へ正規化する */
function normalizePhaseRep(theta: number): number {
  let a = ((theta + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
  if (a <= -Math.PI) a = Math.PI;
  return a;
}

function argToHueDeg(theta: number): number {
  const deg = ((theta / (2 * Math.PI)) * 360 + 360) % 360;
  return deg;
}

function hslToRgb(hNorm: number, s: number, l: number): [number, number, number] {
  const h = ((hNorm % 1) + 1) % 1;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const h6 = h * 6;
  const x = c * (1 - Math.abs((h6 % 2) - 1));
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (h6 < 1) {
    r1 = c;
    g1 = x;
  } else if (h6 < 2) {
    r1 = x;
    g1 = c;
  } else if (h6 < 3) {
    g1 = c;
    b1 = x;
  } else if (h6 < 4) {
    g1 = x;
    b1 = c;
  } else if (h6 < 5) {
    r1 = x;
    b1 = c;
  } else {
    r1 = c;
    b1 = x;
  }

  const m = l - c * 0.5;
  return [
    Math.round((r1 + m) * 255),
    Math.round((g1 + m) * 255),
    Math.round((b1 + m) * 255)
  ];
}

function colorizeComplexPixel(
  u: number,
  v: number,
  px: number,
  py: number,
  showContours: boolean,
  showPhaseLines: boolean
): [number, number, number] {
  if (!Number.isFinite(u) || !Number.isFinite(v)) {
    const checker = ((px >> 2) + (py >> 2)) & 1;
    return checker === 0 ? [122, 128, 138] : [164, 170, 180];
  }

  const r = Math.hypot(u, v);
  if (!Number.isFinite(r) || r > OVERFLOW_LIMIT) {
    const hatch = ((px + py) >> 2) & 1;
    return hatch === 0 ? [250, 250, 252] : [220, 224, 232];
  }

  if (r < ZERO_LIMIT) {
    return [12, 14, 18];
  }

  const theta = Math.atan2(v, u);
  const hNorm = (theta / (2 * Math.PI) + 1) % 1;
  const lnR = Math.log(r);
  let l = 0.5 + 0.39 * (2 / Math.PI) * Math.atan(0.45 * lnR);

  if (showContours) {
    const log2R = lnR * INV_LN2;
    const frac = log2R - Math.floor(log2R);
    l *= 0.89 + 0.14 * frac;
    const dist = Math.min(frac, 1 - frac);
    if (dist < 0.045) {
      const edge = 1 - (0.045 - dist) / 0.045;
      l *= 0.62 + 0.38 * edge;
    }
  }

  if (showPhaseLines) {
    const phaseStep = Math.PI / 4;
    const pFrac = ((theta / phaseStep) % 1 + 1) % 1;
    const pDist = Math.min(pFrac, 1 - pFrac);
    if (pDist < 0.04) {
      l *= 0.8;
    }
  }

  const clampedL = Math.max(0.06, Math.min(0.95, l));
  return hslToRgb(hNorm, 0.86, clampedL);
}

function evalFiniteZeta(sigma: number, t: number, termN: number): ComplexNum {
  let re = 1;
  let im = 0;
  for (let n = 2; n <= termN; n += 1) {
    const ln = LOG_TABLE[n];
    const amp = Math.exp(-sigma * ln);
    if (!Number.isFinite(amp)) {
      return { re: Number.POSITIVE_INFINITY, im: Number.POSITIVE_INFINITY };
    }
    const ang = t * ln;
    re += amp * Math.cos(ang);
    im -= amp * Math.sin(ang);
  }
  return { re, im };
}

function evaluateDcFunction(
  fnId: DcFunctionId,
  x: number,
  y: number,
  zetaN: number
): DcEvalResult {
  if (fnId === 'log') {
    // 数値判定はズームに依存させず、厳密に原点のみ分岐点、負の実軸のみ分岐切断とする
    if (x === 0 && y === 0) {
      return { status: 'branch-point', value: null, abs: null, phaseRep: null };
    }
    if (x < 0 && y === 0) {
      const realPart = Math.log(-x);
      return {
        status: 'branch-cut',
        value: null,
        abs: null,
        phaseRep: null,
        branchLimits: { upperIm: Math.PI, lowerIm: -Math.PI, realPart }
      };
    }
    const r = Math.hypot(x, y);
    const re = Math.log(r);
    const im = Math.atan2(y, x);
    const valAbs = Math.hypot(re, im);
    if (valAbs === 0) {
      return { status: 'zero', value: { re: 0, im: 0 }, abs: 0, phaseRep: null };
    }
    const isNegativeRealValue = re < 0 && im === 0;
    return {
      status: valAbs < ZERO_LIMIT ? 'near-zero' : 'normal',
      value: { re, im },
      abs: valAbs,
      phaseRep: isNegativeRealValue ? Math.PI : normalizePhaseRep(Math.atan2(im, re)),
      isNegativeRealValue
    };
  }

  let re = 0;
  let im = 0;

  switch (fnId) {
    case 'z':
      re = x;
      im = y;
      break;
    case 'z2m1':
      re = x * x - y * y - 1;
      im = 2 * x * y;
      break;
    case 'exp': {
      if (x > 30) {
        return { status: 'overflow', value: null, abs: null, phaseRep: null };
      }
      const ex = Math.exp(x);
      re = ex * Math.cos(y);
      im = ex * Math.sin(y);
      break;
    }
    case 'zetaN': {
      const w = evalFiniteZeta(x, y, zetaN);
      re = w.re;
      im = w.im;
      break;
    }
  }

  if (!Number.isFinite(re) || !Number.isFinite(im)) {
    return { status: 'overflow', value: null, abs: null, phaseRep: null };
  }

  const valAbs = Math.hypot(re, im);
  if (!Number.isFinite(valAbs) || valAbs > OVERFLOW_LIMIT) {
    return { status: 'overflow', value: null, abs: null, phaseRep: null };
  }
  if (valAbs === 0) {
    return { status: 'zero', value: { re: 0, im: 0 }, abs: 0, phaseRep: null };
  }

  const isNegativeRealValue = re < 0 && im === 0;
  return {
    status: valAbs < ZERO_LIMIT ? 'near-zero' : 'normal',
    value: { re, im },
    abs: valAbs,
    phaseRep: isNegativeRealValue ? Math.PI : normalizePhaseRep(Math.atan2(im, re)),
    isNegativeRealValue
  };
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

function formatAxisTick(v: number): string {
  if (Math.abs(v) < 1e-9) return '0';
  const sign = v < 0 ? '−' : '';
  const av = Math.abs(v);
  if (Math.abs(av - Math.round(av)) < 1e-6) return `${sign}${Math.round(av)}`;
  if (Math.abs(av * 10 - Math.round(av * 10)) < 1e-5) return `${sign}${av.toFixed(1)}`;
  return `${sign}${av.toFixed(2)}`;
}

const SUPERSCRIPT_DIGITS: Record<string, string> = {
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
    .map((ch) => SUPERSCRIPT_DIGITS[ch] ?? ch)
    .join('');
}

function formatNumber(v: number, digits = 4): string {
  if (!Number.isFinite(v)) return '—';
  const av = Math.abs(v);
  if (av === 0) return (0).toFixed(digits);
  const sign = v < 0 ? '−' : '';
  if (av >= 1e5 || (av > 0 && av < 1e-4)) {
    const exp = Math.floor(Math.log10(av));
    const mant = (av / Math.pow(10, exp)).toFixed(2);
    return `${sign}${mant} × 10${toSuperscript(exp)}`;
  }
  return `${sign}${av.toFixed(digits)}`;
}

function formatComplex(re: number, im: number, digits = 4, snapTinyToZero = true): string {
  if (!Number.isFinite(re) || !Number.isFinite(im)) return '—';
  const reVal = snapTinyToZero && Math.abs(re) < 5e-13 ? 0 : re;
  const imVal = snapTinyToZero && Math.abs(im) < 5e-13 ? 0 : im;
  const reStr = formatNumber(reVal, digits);
  const op = imVal < 0 ? ' − ' : ' + ';
  const imStr = formatNumber(Math.abs(imVal), digits);
  return `${reStr}${op}${imStr}i`;
}

function formatAngle(rad: number): string {
  const deg = (rad * 180) / Math.PI;
  const radSign = rad < 0 ? '−' : '';
  const degSign = deg < 0 ? '−' : '';
  return `${radSign}${Math.abs(rad).toFixed(3)} rad（${degSign}${Math.abs(deg).toFixed(1)}°）`;
}

function useCompactSvg(containerRef: RefObject<HTMLElement>): boolean {
  const [compact, setCompact] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 500 : false
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = (width: number) => {
      if (width > 0) setCompact(width < 480);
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
  }, [containerRef]);

  return compact;
}

function useIsDarkTheme(): boolean {
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? document.documentElement.dataset.theme === 'dark'
      : false
  );

  useEffect(() => {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
    const root = document.documentElement;
    const sync = () => setIsDark(root.dataset.theme === 'dark');
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return isDark;
}

/* ============================================================================
 * モード A：始点・終点・ζ(s) ラベルの衝突回避配置（純関数）
 * ============================================================================ */

export type SpiralLabelId = 'origin' | 'sumEnd' | 'zeta';

export interface SpiralLabelRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export type SpiralLabelBounds = SpiralLabelRect;

export interface SpiralLabelInput {
  id: SpiralLabelId;
  anchorX: number;
  anchorY: number;
  markerRadius?: number;
  width?: number;
  height?: number;
  textOffsetX?: number;
  textOffsetY?: number;
  preferredDir?: { x: number; y: number };
}

export interface SpiralLeaderLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface PlacedSpiralLabel {
  id: SpiralLabelId;
  anchorX: number;
  anchorY: number;
  x: number;
  y: number;
  rect: SpiralLabelRect;
  leaderLine: SpiralLeaderLine | null;
}

export interface SpiralLabelLayoutOptions {
  fontSize?: number;
  minGap?: number;
  leaderThreshold?: number;
  edgePad?: number;
  obstacles?: readonly SpiralLabelRect[];
}

export interface SpiralLabelMetrics {
  markerRadius: number;
  width: number;
  height: number;
  textOffsetX: number;
  textOffsetY: number;
  preferredDir: { x: number; y: number };
}

export function computeSpiralLabelMetrics(
  id: SpiralLabelId,
  fontSize = 12
): SpiralLabelMetrics {
  const haloPad = 2;
  const ascent = Math.ceil(fontSize * 0.92);
  if (id === 'origin') {
    const textW = Math.ceil(fontSize * 0.85);
    const descent = Math.ceil(fontSize * 0.25);
    return {
      markerRadius: 4.5,
      width: textW + haloPad * 2,
      height: ascent + descent + haloPad * 2,
      textOffsetX: haloPad,
      textOffsetY: ascent + haloPad,
      preferredDir: { x: -Math.SQRT1_2, y: Math.SQRT1_2 }
    };
  }
  if (id === 'sumEnd') {
    const textW = Math.ceil(fontSize * 1.55);
    const descent = Math.ceil(fontSize * 0.25) + 4;
    return {
      markerRadius: 5.2,
      width: textW + haloPad * 2,
      height: ascent + descent + haloPad * 2,
      textOffsetX: haloPad,
      textOffsetY: ascent + haloPad,
      preferredDir: { x: Math.SQRT1_2, y: -Math.SQRT1_2 }
    };
  }
  const textW = Math.ceil(fontSize * 2.45);
  const descent = Math.ceil(fontSize * 0.34);
  return {
    markerRadius: 6.5,
    width: textW + haloPad * 2,
    height: ascent + descent + haloPad * 2,
    textOffsetX: haloPad,
    textOffsetY: ascent + haloPad,
    preferredDir: { x: Math.SQRT1_2, y: Math.SQRT1_2 }
  };
}

function clampRange(v: number, lo: number, hi: number): number {
  if (lo >= hi) return (lo + hi) * 0.5;
  return Math.max(lo, Math.min(hi, v));
}

function clampRectToBounds(
  left: number,
  top: number,
  width: number,
  height: number,
  bounds: SpiralLabelBounds
): SpiralLabelRect {
  const clampedLeft = clampRange(left, bounds.left, bounds.right - width);
  const clampedTop = clampRange(top, bounds.top, bounds.bottom - height);
  return {
    left: clampedLeft,
    top: clampedTop,
    right: clampedLeft + width,
    bottom: clampedTop + height
  };
}

function closestPointOnRect(
  px: number,
  py: number,
  rect: SpiralLabelRect
): { x: number; y: number } {
  return {
    x: Math.max(rect.left, Math.min(rect.right, px)),
    y: Math.max(rect.top, Math.min(rect.bottom, py))
  };
}

function rectSeparation(a: SpiralLabelRect, b: SpiralLabelRect): number {
  const dx = Math.max(a.left - b.right, b.left - a.right);
  const dy = Math.max(a.top - b.bottom, b.top - a.bottom);
  if (dx < 0 && dy < 0) return Math.max(dx, dy);
  if (dx > 0 && dy > 0) return Math.hypot(dx, dy);
  return Math.max(dx, dy);
}

function rectOverlapArea(a: SpiralLabelRect, b: SpiralLabelRect): number {
  const ox = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
  const oy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  return ox * oy;
}

function cross2D(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number
): number {
  return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
}

function pointOnSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
): boolean {
  return (
    px >= Math.min(ax, bx) - 1e-6 &&
    px <= Math.max(ax, bx) + 1e-6 &&
    py >= Math.min(ay, by) - 1e-6 &&
    py <= Math.max(ay, by) + 1e-6
  );
}

function segmentsIntersect(
  a1x: number,
  a1y: number,
  a2x: number,
  a2y: number,
  b1x: number,
  b1y: number,
  b2x: number,
  b2y: number
): boolean {
  if (
    Math.max(a1x, a2x) < Math.min(b1x, b2x) - 1e-6 ||
    Math.max(b1x, b2x) < Math.min(a1x, a2x) - 1e-6 ||
    Math.max(a1y, a2y) < Math.min(b1y, b2y) - 1e-6 ||
    Math.max(b1y, b2y) < Math.min(a1y, a2y) - 1e-6
  ) {
    return false;
  }
  const d1 = cross2D(a1x, a1y, a2x, a2y, b1x, b1y);
  const d2 = cross2D(a1x, a1y, a2x, a2y, b2x, b2y);
  const d3 = cross2D(b1x, b1y, b2x, b2y, a1x, a1y);
  const d4 = cross2D(b1x, b1y, b2x, b2y, a2x, a2y);

  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) {
    return true;
  }
  if (Math.abs(d1) < 1e-6 && pointOnSegment(b1x, b1y, a1x, a1y, a2x, a2y)) return true;
  if (Math.abs(d2) < 1e-6 && pointOnSegment(b2x, b2y, a1x, a1y, a2x, a2y)) return true;
  if (Math.abs(d3) < 1e-6 && pointOnSegment(a1x, a1y, b1x, b1y, b2x, b2y)) return true;
  if (Math.abs(d4) < 1e-6 && pointOnSegment(a2x, a2y, b1x, b1y, b2x, b2y)) return true;
  return false;
}

function segmentIntersectsRect(line: SpiralLeaderLine, rect: SpiralLabelRect): boolean {
  const { x1, y1, x2, y2 } = line;
  const inside = (x: number, y: number) =>
    x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  if (inside(x1, y1) || inside(x2, y2)) return true;

  return (
    segmentsIntersect(x1, y1, x2, y2, rect.left, rect.top, rect.right, rect.top) ||
    segmentsIntersect(x1, y1, x2, y2, rect.right, rect.top, rect.right, rect.bottom) ||
    segmentsIntersect(x1, y1, x2, y2, rect.right, rect.bottom, rect.left, rect.bottom) ||
    segmentsIntersect(x1, y1, x2, y2, rect.left, rect.bottom, rect.left, rect.top)
  );
}

function computeLeaderLine(
  anchorX: number,
  anchorY: number,
  markerRadius: number,
  rect: SpiralLabelRect,
  leaderThreshold: number
): SpiralLeaderLine | null {
  const closest = closestPointOnRect(anchorX, anchorY, rect);
  const dx = closest.x - anchorX;
  const dy = closest.y - anchorY;
  const dist = Math.hypot(dx, dy);
  if (dist <= markerRadius + leaderThreshold || dist < 1e-6) return null;

  const startOffset = markerRadius + 2;
  const endTrim = 2;
  if (dist <= startOffset + endTrim + 2) return null;

  const ux = dx / dist;
  const uy = dy / dist;
  return {
    x1: anchorX + ux * startOffset,
    y1: anchorY + uy * startOffset,
    x2: closest.x - ux * endTrim,
    y2: closest.y - uy * endTrim
  };
}

interface ResolvedSpiralLabelSpec {
  id: SpiralLabelId;
  anchorX: number;
  anchorY: number;
  markerRadius: number;
  width: number;
  height: number;
  textOffsetX: number;
  textOffsetY: number;
  preferredDir: { x: number; y: number };
}

interface SpiralLabelCandidate {
  rect: SpiralLabelRect;
  leaderLine: SpiralLeaderLine | null;
  singleCost: number;
}

const RADIAL_DIRECTIONS_8: ReadonlyArray<readonly [number, number]> = [
  [1, -1],
  [1, 1],
  [-1, -1],
  [-1, 1],
  [1, 0],
  [-1, 0],
  [0, -1],
  [0, 1]
];

const CARDINAL_DIRECTIONS_4: ReadonlyArray<readonly [number, number]> = [
  [1, 0],
  [-1, 0],
  [0, -1],
  [0, 1]
];

function buildSpiralLabelCandidates(
  spec: ResolvedSpiralLabelSpec,
  allSpecs: readonly ResolvedSpiralLabelSpec[],
  innerBounds: SpiralLabelBounds,
  obstacles: readonly SpiralLabelRect[],
  leaderThreshold: number,
  includeGridFallback: boolean
): SpiralLabelCandidate[] {
  const baseGap = 4;
  const rings: ReadonlyArray<{
    extraGap: number;
    dirs: ReadonlyArray<readonly [number, number]>;
  }> = [
    { extraGap: 0, dirs: RADIAL_DIRECTIONS_8 },
    { extraGap: 16, dirs: RADIAL_DIRECTIONS_8 },
    { extraGap: 34, dirs: RADIAL_DIRECTIONS_8 },
    { extraGap: 54, dirs: CARDINAL_DIRECTIONS_4 }
  ];

  const seen = new Set<string>();
  const candidates: SpiralLabelCandidate[] = [];

  const pushCandidate = (rawLeft: number, rawTop: number) => {
    const rect = clampRectToBounds(rawLeft, rawTop, spec.width, spec.height, innerBounds);
    const key = `${Math.round(rect.left * 2)},${Math.round(rect.top * 2)}`;
    if (seen.has(key)) return;
    seen.add(key);

    const clampShift = Math.hypot(rect.left - rawLeft, rect.top - rawTop);
    const rcx = (rect.left + rect.right) * 0.5;
    const rcy = (rect.top + rect.bottom) * 0.5;
    const distCenter = Math.hypot(rcx - spec.anchorX, rcy - spec.anchorY);
    const leaderLine = computeLeaderLine(
      spec.anchorX,
      spec.anchorY,
      spec.markerRadius,
      rect,
      leaderThreshold
    );

    let cost = distCenter * 1.35 + clampShift * 0.45;
    if (leaderLine !== null) {
      cost += 12;
    }

    if (distCenter > 1e-6) {
      const ux = (rcx - spec.anchorX) / distCenter;
      const uy = (rcy - spec.anchorY) / distCenter;
      const dot = ux * spec.preferredDir.x + uy * spec.preferredDir.y;
      cost += (1 - dot) * 4;
    }

    for (const other of allSpecs) {
      const nearest = closestPointOnRect(other.anchorX, other.anchorY, rect);
      const dMarker = Math.hypot(nearest.x - other.anchorX, nearest.y - other.anchorY);
      const avoidR = other.markerRadius + 2.5;
      if (dMarker < avoidR) {
        cost += 600 + (avoidR - dMarker) * 80;
      }
    }

    for (const obs of obstacles) {
      const sep = rectSeparation(rect, obs);
      if (sep < 3) {
        const area = rectOverlapArea(rect, obs);
        cost += 800 + area * 4 + (3 - sep) * 40;
      }
    }

    candidates.push({ rect, leaderLine, singleCost: cost });
  };

  for (const ring of rings) {
    const dist = spec.markerRadius + baseGap + ring.extraGap;
    for (const [dirX, dirY] of ring.dirs) {
      const step = dirX !== 0 && dirY !== 0 ? dist * Math.SQRT1_2 : dist;
      const rawLeft =
        dirX > 0
          ? spec.anchorX + step
          : dirX < 0
            ? spec.anchorX - step - spec.width
            : spec.anchorX - spec.width * 0.5;
      const rawTop =
        dirY > 0
          ? spec.anchorY + step
          : dirY < 0
            ? spec.anchorY - step - spec.height
            : spec.anchorY - spec.height * 0.5;
      pushCandidate(rawLeft, rawTop);
    }
  }

  if (includeGridFallback) {
    const cols = 5;
    const rows = 5;
    const spanW = Math.max(0, innerBounds.right - innerBounds.left - spec.width);
    const spanH = Math.max(0, innerBounds.bottom - innerBounds.top - spec.height);
    for (let r = 0; r < rows; r += 1) {
      const ty = rows > 1 ? r / (rows - 1) : 0.5;
      for (let c = 0; c < cols; c += 1) {
        const tx = cols > 1 ? c / (cols - 1) : 0.5;
        pushCandidate(innerBounds.left + tx * spanW, innerBounds.top + ty * spanH);
      }
    }
  }

  candidates.sort((a, b) => a.singleCost - b.singleCost);
  return candidates;
}

function solveSpiralLabelAssignment(
  candidateLists: readonly (readonly SpiralLabelCandidate[])[],
  minGap: number,
  allowOverlapFallback: boolean
): SpiralLabelCandidate[] | null {
  const n = candidateLists.length;
  if (n === 0) return [];

  let bestCost = Number.POSITIVE_INFINITY;
  let bestChoice: SpiralLabelCandidate[] | null = null;
  const current: SpiralLabelCandidate[] = new Array(n);

  const pairPenalty = (a: SpiralLabelCandidate, b: SpiralLabelCandidate): number => {
    const sep = rectSeparation(a.rect, b.rect);
    if (!allowOverlapFallback && sep < minGap) {
      return Number.POSITIVE_INFINITY;
    }

    let cost = 0;
    if (sep < minGap) {
      const overlap = rectOverlapArea(a.rect, b.rect);
      cost += 10000 + overlap * 200 + (minGap - sep) * 500;
    } else if (sep < minGap + 6) {
      cost += (minGap + 6 - sep) * 2;
    }

    if (a.leaderLine && segmentIntersectsRect(a.leaderLine, b.rect)) {
      cost += 300;
    }
    if (b.leaderLine && segmentIntersectsRect(b.leaderLine, a.rect)) {
      cost += 300;
    }
    if (
      a.leaderLine &&
      b.leaderLine &&
      segmentsIntersect(
        a.leaderLine.x1,
        a.leaderLine.y1,
        a.leaderLine.x2,
        a.leaderLine.y2,
        b.leaderLine.x1,
        b.leaderLine.y1,
        b.leaderLine.x2,
        b.leaderLine.y2
      )
    ) {
      cost += 250;
    }

    return cost;
  };

  const dfs = (idx: number, accCost: number) => {
    if (accCost >= bestCost) return;
    if (idx === n) {
      bestCost = accCost;
      bestChoice = current.slice();
      return;
    }

    const list = candidateLists[idx];
    for (let k = 0; k < list.length; k += 1) {
      const cand = list[k];
      let nextCost = accCost + cand.singleCost;
      if (nextCost >= bestCost) break;

      let valid = true;
      for (let prevIdx = 0; prevIdx < idx; prevIdx += 1) {
        const pCost = pairPenalty(current[prevIdx], cand);
        if (!Number.isFinite(pCost)) {
          valid = false;
          break;
        }
        nextCost += pCost;
        if (nextCost >= bestCost) {
          valid = false;
          break;
        }
      }
      if (!valid) continue;

      current[idx] = cand;
      dfs(idx + 1, nextCost);
    }
  };

  dfs(0, 0);
  return bestChoice;
}

export function placeSpiralLabels(
  inputs: readonly SpiralLabelInput[],
  plotBounds: SpiralLabelBounds,
  options: SpiralLabelLayoutOptions = {}
): PlacedSpiralLabel[] {
  if (inputs.length === 0) return [];

  const fontSize = options.fontSize ?? 12;
  const minGap = options.minGap ?? 6;
  const leaderThreshold = options.leaderThreshold ?? 10;
  const edgePad = options.edgePad ?? 4;
  const obstacles = options.obstacles ?? [];

  const innerBounds: SpiralLabelBounds = {
    left: plotBounds.left + edgePad,
    top: plotBounds.top + edgePad,
    right: plotBounds.right - edgePad,
    bottom: plotBounds.bottom - edgePad
  };

  const specs: ResolvedSpiralLabelSpec[] = inputs.map((item) => {
    const defaults = computeSpiralLabelMetrics(item.id, fontSize);
    const pref = item.preferredDir ?? defaults.preferredDir;
    const prefLen = Math.hypot(pref.x, pref.y);
    return {
      id: item.id,
      anchorX: item.anchorX,
      anchorY: item.anchorY,
      markerRadius: item.markerRadius ?? defaults.markerRadius,
      width: item.width ?? defaults.width,
      height: item.height ?? defaults.height,
      textOffsetX: item.textOffsetX ?? defaults.textOffsetX,
      textOffsetY: item.textOffsetY ?? defaults.textOffsetY,
      preferredDir: prefLen > 1e-6 ? { x: pref.x / prefLen, y: pref.y / prefLen } : { x: 1, y: 0 }
    };
  });

  const baseCandidateLists = specs.map((spec) =>
    buildSpiralLabelCandidates(spec, specs, innerBounds, obstacles, leaderThreshold, false)
  );

  const initialChoice = solveSpiralLabelAssignment(baseCandidateLists, minGap, false);

  const resolvedChoice: SpiralLabelCandidate[] = (() => {
    if (initialChoice) return initialChoice;
    const fallbackLists = specs.map((spec) =>
      buildSpiralLabelCandidates(spec, specs, innerBounds, obstacles, leaderThreshold, true)
    );
    return (
      solveSpiralLabelAssignment(fallbackLists, minGap, false) ??
      solveSpiralLabelAssignment(fallbackLists, minGap, true) ??
      fallbackLists.map((list) => list[0])
    );
  })();

  return specs.map((spec, idx) => {
    const picked = resolvedChoice[idx];
    return {
      id: spec.id,
      anchorX: spec.anchorX,
      anchorY: spec.anchorY,
      x: picked.rect.left + spec.textOffsetX,
      y: picked.rect.top + spec.textOffsetY,
      rect: picked.rect,
      leaderLine: picked.leaderLine
    };
  });
}

/* ============================================================================
 * メインコンポーネント：対話型図解 6.1
 * ============================================================================ */

export function ComplexPowerFigure() {
  const uid = useId();
  const figRef = useRef<HTMLElement>(null);
  const dcCanvasRef = useRef<HTMLCanvasElement>(null);
  const dcStageRef = useRef<HTMLDivElement>(null);

  const isCompact = useCompactSvg(figRef);
  const isDark = useIsDarkTheme();

  /* モード共通 */
  const [mode, setMode] = useState<FigureMode>('spiral');

  /* モード A（回転ベクトル部分和）状態 */
  const [sigmaRaw, setSigmaRaw] = useState<number>(1.2);
  const [tRaw, setTRaw] = useState<number>(14.1);
  const [termN, setTermN] = useState<number>(40);
  const [showZeta, setShowZeta] = useState<boolean>(true);

  const sigma = useMemo(() => Math.round(sigmaRaw * 100) / 100, [sigmaRaw]);
  const t = useMemo(() => Math.round(tRaw * 10) / 10, [tRaw]);

  /* モード B（Domain Coloring 入門）状態 */
  const [dcFn, setDcFn] = useState<DcFunctionId>('z');
  const [dcRadius, setDcRadius] = useState<number>(3);
  const [dcZetaN, setDcZetaN] = useState<number>(20);
  const [showContours, setShowContours] = useState<boolean>(true);
  const [showPhaseLines, setShowPhaseLines] = useState<boolean>(false);
  const [showFeatureLabels, setShowFeatureLabels] = useState<boolean>(true);
  const [inspectPt, setInspectPt] = useState<{ x: number; y: number }>({ x: 1.0, y: 0.6 });
  const [isPinned, setIsPinned] = useState<boolean>(false);

  const currentFnMeta = useMemo(
    () => DC_FUNCTIONS.find((f) => f.id === dcFn) ?? DC_FUNCTIONS[0],
    [dcFn]
  );

  const handleSelectDcFn = useCallback((nextFn: DcFunctionId) => {
    setDcFn(nextFn);
    const meta = DC_FUNCTIONS.find((f) => f.id === nextFn);
    if (meta) {
      setInspectPt(meta.defaultPoint);
      setIsPinned(false);
    }
  }, []);

  /* --------------------------------------------------------------------------
   * モード A の計算（部分和連鎖・最終項・解析接続値・尾部上界・自動フィット）
   * -------------------------------------------------------------------------- */
  const spiralData = useMemo(() => {
    const points: ComplexNum[] = [{ re: 0, im: 0 }];
    const stepAngles: number[] = [];

    let accRe = 0;
    let accIm = 0;
    for (let n = 1; n <= termN; n += 1) {
      const ln = LOG_TABLE[n];
      const amp = Math.exp(-sigma * ln);
      const rawPhase = -t * ln;
      const dx = amp * Math.cos(rawPhase);
      const dy = amp * Math.sin(rawPhase);
      accRe += dx;
      accIm += dy;
      points.push({ re: accRe, im: accIm });
      stepAngles.push(rawPhase);
    }

    const sumEnd = points[points.length - 1];
    const sumAbs = Math.hypot(sumEnd.re, sumEnd.im);
    const sumNearZero = sumAbs > 0 && sumAbs < ZERO_LIMIT;
    const sumPhaseRep =
      sumAbs === 0
        ? null
        : sumEnd.re < 0 && sumEnd.im === 0
          ? Math.PI
          : normalizePhaseRep(Math.atan2(sumEnd.im, sumEnd.re));

    const lastLen = Math.exp(-sigma * LOG_TABLE[termN]);
    const lastPhaseRaw = -t * LOG_TABLE[termN];
    const lastPhaseRep = normalizePhaseRep(lastPhaseRaw);

    const isExactPole = Math.abs(sigma - 1) < 1e-9 && Math.abs(t) < 1e-9;
    const rawZeta = isExactPole ? null : complexZeta(sigma, t);
    const zetaVal =
      rawZeta !== null && Number.isFinite(rawZeta.re) && Number.isFinite(rawZeta.im)
        ? rawZeta
        : null;
    const isPole = isExactPole || rawZeta === null;

    const converges = sigma > 1 + 1e-9;
    const tailBound = converges ? 1 / ((sigma - 1) * Math.pow(termN, sigma - 1)) : null;
    const actualDiff =
      converges && zetaVal !== null
        ? Math.hypot(zetaVal.re - sumEnd.re, zetaVal.im - sumEnd.im)
        : null;

    return {
      points,
      stepAngles,
      sumEnd,
      sumAbs,
      sumNearZero,
      sumPhaseRep,
      lastLen,
      lastPhaseRaw,
      lastPhaseRep,
      zetaVal,
      isPole,
      converges,
      tailBound,
      actualDiff
    };
  }, [sigma, t, termN]);

  const spiralDims = isCompact
    ? { W: 320, H: 280, padL: 44, padR: 16, padT: 18, padB: 38, tickFs: 11.5, labelFs: 12.5 }
    : { W: 580, H: 360, padL: 54, padR: 22, padT: 22, padB: 42, tickFs: 12, labelFs: 13 };

  const spiralPlotW = spiralDims.W - spiralDims.padL - spiralDims.padR;
  const spiralPlotH = spiralDims.H - spiralDims.padT - spiralDims.padB;

  const spiralView = useMemo(() => {
    let minX = 0;
    let maxX = 0;
    let minY = 0;
    let maxY = 0;

    for (const pt of spiralData.points) {
      if (pt.re < minX) minX = pt.re;
      if (pt.re > maxX) maxX = pt.re;
      if (pt.im < minY) minY = pt.im;
      if (pt.im > maxY) maxY = pt.im;
    }

    if (showZeta && spiralData.zetaVal !== null) {
      const zr = spiralData.zetaVal.re;
      const zi = spiralData.zetaVal.im;
      if (zr < minX) minX = zr;
      if (zr > maxX) maxX = zr;
      if (zi < minY) minY = zi;
      if (zi > maxY) maxY = zi;
    }

    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5;
    const dataW = Math.max(maxX - minX, 0.35);
    const dataH = Math.max(maxY - minY, 0.35);

    // 回転角と長さが歪まないよう、実軸・虚軸を厳密に 1:1 スケールで自動フィット
    const padFactor = 1.28;
    const scale = Math.min(spiralPlotW / (dataW * padFactor), spiralPlotH / (dataH * padFactor));
    const halfWorldW = spiralPlotW / (2 * scale);
    const halfWorldH = spiralPlotH / (2 * scale);

    const viewMinX = cx - halfWorldW;
    const viewMaxX = cx + halfWorldW;
    const viewMinY = cy - halfWorldH;
    const viewMaxY = cy + halfWorldH;

    const mapX = (re: number) => spiralDims.padL + (re - viewMinX) * scale;
    const mapY = (im: number) => spiralDims.padT + (viewMaxY - im) * scale;

    const xTicks = niceTicks(viewMinX, viewMaxX, isCompact ? 5 : 7);
    const yTicks = niceTicks(viewMinY, viewMaxY, isCompact ? 5 : 6);

    return {
      viewMinX,
      viewMaxX,
      viewMinY,
      viewMaxY,
      scale,
      mapX,
      mapY,
      xTicks,
      yTicks
    };
  }, [
    spiralData.points,
    spiralData.zetaVal,
    showZeta,
    spiralPlotW,
    spiralPlotH,
    spiralDims.padL,
    spiralDims.padT,
    isCompact
  ]);

  // モード A：最終項の矢尻ジオメトリ
  const lastArrowPoints = useMemo(() => {
    const pts = spiralData.points;
    if (pts.length < 2) return null;
    const prev = pts[pts.length - 2];
    const curr = pts[pts.length - 1];
    const x1 = spiralView.mapX(prev.re);
    const y1 = spiralView.mapY(prev.im);
    const x2 = spiralView.mapX(curr.re);
    const y2 = spiralView.mapY(curr.im);
    const dx = x2 - x1;
    const dy = y2 - y1;
    const pxLen = Math.hypot(dx, dy);
    if (pxLen < 9) return null;

    const ux = dx / pxLen;
    const uy = dy / pxLen;
    const headLen = Math.min(9, pxLen * 0.42);
    const headW = headLen * 0.45;
    const bx = x2 - ux * headLen;
    const by = y2 - uy * headLen;
    const lx = bx - uy * headW;
    const ly = by + ux * headW;
    const rx = bx + uy * headW;
    const ry = by - ux * headW;
    return `${x2.toFixed(1)},${y2.toFixed(1)} ${lx.toFixed(1)},${ly.toFixed(1)} ${rx.toFixed(1)},${ry.toFixed(1)}`;
  }, [spiralData.points, spiralView]);

  /* --------------------------------------------------------------------------
   * モード B の高速 Canvas 描画
   * -------------------------------------------------------------------------- */
  useEffect(() => {
    if (mode !== 'coloring') return;
    const canvas = dcCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rafId = window.requestAnimationFrame(() => {
      const size = dcFn === 'zetaN' ? 220 : 280;
      if (canvas.width !== size || canvas.height !== size) {
        canvas.width = size;
        canvas.height = size;
      }

      const imageData = ctx.createImageData(size, size);
      const data = imageData.data;

      const minVal = -dcRadius;
      const maxVal = dcRadius;
      const step = (2 * dcRadius) / size;

      if (dcFn === 'zetaN') {
        // 高速化：各行 y ごとに cos(y ln n), sin(y ln n) を 1 回だけ計算し、
        // x 方向は n^{-x} の等比更新（乗算のみ）で評価する
        const nMax = dcZetaN;
        const cosRow = new Float64Array(nMax + 1);
        const sinRow = new Float64Array(nMax + 1);
        const stepFactor = new Float64Array(nMax + 1);
        const startAmp = new Float64Array(nMax + 1);
        const curAmp = new Float64Array(nMax + 1);

        const x0 = minVal + step * 0.5;
        for (let n = 2; n <= nMax; n += 1) {
          const ln = LOG_TABLE[n];
          stepFactor[n] = Math.exp(-step * ln);
          startAmp[n] = Math.exp(-x0 * ln);
        }

        let offset = 0;
        for (let py = 0; py < size; py += 1) {
          const y = maxVal - (py + 0.5) * step;
          for (let n = 2; n <= nMax; n += 1) {
            const ang = y * LOG_TABLE[n];
            cosRow[n] = Math.cos(ang);
            sinRow[n] = Math.sin(ang);
            curAmp[n] = startAmp[n];
          }

          for (let px = 0; px < size; px += 1) {
            let re = 1;
            let im = 0;
            for (let n = 2; n <= nMax; n += 1) {
              const a = curAmp[n];
              re += a * cosRow[n];
              im -= a * sinRow[n];
              curAmp[n] = a * stepFactor[n];
            }
            const [r, g, b] = colorizeComplexPixel(re, im, px, py, showContours, showPhaseLines);
            data[offset] = r;
            data[offset + 1] = g;
            data[offset + 2] = b;
            data[offset + 3] = 255;
            offset += 4;
          }
        }
      } else {
        let offset = 0;
        // 描画上の視覚的な切断強調のみ（数値読み取り判定とは分離）
        const cutBand = step * 0.65;
        for (let py = 0; py < size; py += 1) {
          const y = maxVal - (py + 0.5) * step;
          for (let px = 0; px < size; px += 1) {
            const x = minVal + (px + 0.5) * step;
            let u = 0;
            let v = 0;
            let isUndefined = false;

            switch (dcFn) {
              case 'z':
                u = x;
                v = y;
                break;
              case 'z2m1':
                u = x * x - y * y - 1;
                v = 2 * x * y;
                break;
              case 'exp': {
                const ex = Math.exp(x);
                u = ex * Math.cos(y);
                v = ex * Math.sin(y);
                break;
              }
              case 'log': {
                const rr = Math.hypot(x, y);
                if (rr <= cutBand || (x <= 0 && Math.abs(y) <= cutBand * 0.5)) {
                  isUndefined = true;
                } else {
                  u = Math.log(rr);
                  v = Math.atan2(y, x);
                }
                break;
              }
            }

            let rgb: [number, number, number];
            if (isUndefined) {
              const checker = ((px >> 2) + (py >> 2)) & 1;
              rgb = checker === 0 ? [122, 128, 138] : [164, 170, 180];
            } else {
              rgb = colorizeComplexPixel(u, v, px, py, showContours, showPhaseLines);
            }

            data[offset] = rgb[0];
            data[offset + 1] = rgb[1];
            data[offset + 2] = rgb[2];
            data[offset + 3] = 255;
            offset += 4;
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [mode, dcFn, dcRadius, dcZetaN, showContours, showPhaseLines]);

  /* モード B のポインタ読み取り処理 */
  const pointerToComplex = useCallback(
    (clientX: number, clientY: number): { x: number; y: number } | null => {
      const stage = dcStageRef.current;
      if (!stage) return null;
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;

      const u = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const v = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      const x = -dcRadius + u * 2 * dcRadius;
      const y = dcRadius - v * 2 * dcRadius;
      return { x, y };
    },
    [dcRadius]
  );

  const handleDcPointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== 'mouse' || isPinned) return;
      const pt = pointerToComplex(e.clientX, e.clientY);
      if (pt) setInspectPt(pt);
    },
    [isPinned, pointerToComplex]
  );

  const handleDcPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const pt = pointerToComplex(e.clientX, e.clientY);
      if (!pt) return;
      setInspectPt(pt);
      setIsPinned(true);
    },
    [pointerToComplex]
  );

  const dcInspection = useMemo(() => {
    const res = evaluateDcFunction(dcFn, inspectPt.x, inspectPt.y, dcZetaN);
    const clampedX = Math.max(-dcRadius, Math.min(dcRadius, inspectPt.x));
    const clampedY = Math.max(-dcRadius, Math.min(dcRadius, inspectPt.y));
    const inView =
      Math.abs(inspectPt.x) <= dcRadius + 1e-9 && Math.abs(inspectPt.y) <= dcRadius + 1e-9;
    return { res, clampedX, clampedY, inView };
  }, [dcFn, inspectPt, dcZetaN, dcRadius]);

  /* SVG オーバーレイ座標変換（400 × 400） */
  const dcMapX = useCallback((x: number) => ((x + dcRadius) / (2 * dcRadius)) * 400, [dcRadius]);
  const dcMapY = useCallback((y: number) => ((dcRadius - y) / (2 * dcRadius)) * 400, [dcRadius]);

  /* モード A 状態バッジ */
  const spiralBadge = useMemo(() => {
    if (spiralData.isPole) {
      return { tone: 'is-warn', text: 's = 1：1位の極（定義されない）・部分和は N → ∞ で発散' };
    }
    if (spiralData.converges) {
      return {
        tone: 'is-ok',
        text: `σ = ${sigma.toFixed(2)} > 1：ディリクレ級数は絶対収束`
      };
    }
    return {
      tone: 'is-amber',
      text: `σ = ${sigma.toFixed(2)} ≤ 1：級数は発散・解析接続値を別に表示`
    };
  }, [spiralData.isPole, spiralData.converges, sigma]);

  /* モード A ラベルの衝突回避配置 */
  const spiralLabels = useMemo(() => {
    const inputs: SpiralLabelInput[] = [
      {
        id: 'origin',
        anchorX: spiralView.mapX(0),
        anchorY: spiralView.mapY(0)
      },
      {
        id: 'sumEnd',
        anchorX: spiralView.mapX(spiralData.sumEnd.re),
        anchorY: spiralView.mapY(spiralData.sumEnd.im)
      }
    ];
    if (showZeta && spiralData.zetaVal !== null) {
      inputs.push({
        id: 'zeta',
        anchorX: spiralView.mapX(spiralData.zetaVal.re),
        anchorY: spiralView.mapY(spiralData.zetaVal.im)
      });
    }

    const obstacles: SpiralLabelRect[] = spiralData.isPole
      ? [
          {
            left: spiralDims.padL + 8,
            top: spiralDims.padT + 8,
            right: spiralDims.padL + 8 + (isCompact ? 206 : 244),
            bottom: spiralDims.padT + 8 + 24
          }
        ]
      : [];

    return placeSpiralLabels(
      inputs,
      {
        left: spiralDims.padL,
        top: spiralDims.padT,
        right: spiralDims.W - spiralDims.padR,
        bottom: spiralDims.H - spiralDims.padB
      },
      {
        fontSize: spiralDims.tickFs,
        minGap: 6,
        obstacles
      }
    );
  }, [
    spiralView,
    spiralData.sumEnd,
    spiralData.zetaVal,
    spiralData.isPole,
    showZeta,
    spiralDims,
    isCompact
  ]);

  const spiralClipId = `${uid}-spiral-clip`;
  const strokeLightness = isDark ? 65 : 40;

  return (
    <section
      ref={figRef}
      className="cpf-fig"
      aria-label="対話型図解 6.1：n のマイナス s 乗の回転ベクトルと Domain Coloring 入門"
    >
      <div className="cpf-fig-head">
        <h4 className="cpf-fig-title">
          対話型図解 6.1：<MathInline tex="n^{-\sigma - it}" /> の回転ベクトルと Domain Coloring 入門
        </h4>
        <p className="cpf-fig-sub">
          複素べき <MathInline tex="n^{-s} = n^{-\sigma}e^{-it\log n}" /> では、実部{' '}
          <MathInline tex="\sigma" /> が各項の伸縮を、虚部 <MathInline tex="t" /> が対数角{' '}
          <MathInline tex="-t\log n" /> の回転を担います。2つのモードを切り替えて、
          部分和 <MathInline tex="S_N(s) = \sum_{n=1}^{N} n^{-s}" /> のベクトル連鎖と、
          複素関数の値の位相代表角 <MathInline tex="\theta \in (-\pi, \pi]" /> を色相で可視化する Domain Coloring の仕組みを体験できます。
        </p>
      </div>

      {/* モード切替バー */}
      <div className="cpf-toolbar">
        <div className="cpf-segmented" role="tablist" aria-label="可視化モードの切り替え">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'spiral'}
            className={`cpf-segmented-btn${mode === 'spiral' ? ' is-active' : ''}`}
            onClick={() => setMode('spiral')}
          >
            回転ベクトル部分和
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'coloring'}
            className={`cpf-segmented-btn${mode === 'coloring' ? ' is-active' : ''}`}
            onClick={() => setMode('coloring')}
          >
            Domain Coloring 入門
          </button>
        </div>

        {mode === 'spiral' ? (
          <span className={`cpf-status-pill ${spiralBadge.tone}`}>{spiralBadge.text}</span>
        ) : (
          <span className={`cpf-status-pill is-${currentFnMeta.badgeTone}`}>
            {currentFnMeta.badgeText}
          </span>
        )}
      </div>

      {/* ====================================================================
          モード A：回転ベクトル部分和
         ==================================================================== */}
      {mode === 'spiral' ? (
        <>
          <div className="cpf-plot-card">
            <div className="cpf-plot-caption-row">
              <span className="cpf-plot-heading">
                複素平面上の部分和連鎖 <MathInline tex="S_N(s) = \sum_{n=1}^{N} n^{-s}" />
              </span>
              <span className="cpf-plot-note">
                1:1 縮尺・全点自動フィット（<MathInline tex={`s = ${sigma.toFixed(2)} + ${t.toFixed(1)}i,\\ N = ${termN}`} />）
              </span>
            </div>

            <div className="cpf-svg-wrap">
              <svg
                className="cpf-svg"
                viewBox={`0 0 ${spiralDims.W} ${spiralDims.H}`}
                role="img"
                aria-label={`s = ${sigma.toFixed(2)} + ${t.toFixed(1)}i、項数 ${termN} に対する複素平面上の部分和ベクトル連鎖`}
              >
                <defs>
                  <clipPath id={spiralClipId}>
                    <rect
                      x={spiralDims.padL}
                      y={spiralDims.padT}
                      width={spiralPlotW}
                      height={spiralPlotH}
                    />
                  </clipPath>
                </defs>

                <rect
                  x="0"
                  y="0"
                  width={spiralDims.W}
                  height={spiralDims.H}
                  rx="6"
                  fill="var(--bg-main)"
                />

                {/* 縦グリッド & 実軸目盛り */}
                {spiralView.xTicks.map((xv) => {
                  const px = spiralView.mapX(xv);
                  if (px < spiralDims.padL - 1 || px > spiralDims.W - spiralDims.padR + 1) return null;
                  const isZero = Math.abs(xv) < 1e-9;
                  return (
                    <g key={`sx-${xv}`}>
                      <line
                        x1={px}
                        y1={spiralDims.padT}
                        x2={px}
                        y2={spiralDims.H - spiralDims.padB}
                        stroke={isZero ? 'var(--cpf-axis)' : 'var(--cpf-grid)'}
                        strokeWidth={isZero ? '1.3' : '1'}
                      />
                      <text
                        x={px}
                        y={spiralDims.H - spiralDims.padB + 15}
                        textAnchor="middle"
                        fontSize={spiralDims.tickFs}
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(xv)}
                      </text>
                    </g>
                  );
                })}

                {/* 横グリッド & 虚軸目盛り */}
                {spiralView.yTicks.map((yv) => {
                  const py = spiralView.mapY(yv);
                  if (py < spiralDims.padT - 1 || py > spiralDims.H - spiralDims.padB + 1) return null;
                  const isZero = Math.abs(yv) < 1e-9;
                  return (
                    <g key={`sy-${yv}`}>
                      <line
                        x1={spiralDims.padL}
                        y1={py}
                        x2={spiralDims.W - spiralDims.padR}
                        y2={py}
                        stroke={isZero ? 'var(--cpf-axis)' : 'var(--cpf-grid)'}
                        strokeWidth={isZero ? '1.3' : '1'}
                      />
                      <text
                        x={spiralDims.padL - 7}
                        y={py + 4}
                        textAnchor="end"
                        fontSize={spiralDims.tickFs}
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(yv)}
                      </text>
                    </g>
                  );
                })}

                {/* 外枠 */}
                <rect
                  x={spiralDims.padL}
                  y={spiralDims.padT}
                  width={spiralPlotW}
                  height={spiralPlotH}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="1.2"
                />

                {/* 軸ラベル */}
                <text
                  x={spiralDims.padL + spiralPlotW / 2}
                  y={spiralDims.H - 6}
                  textAnchor="middle"
                  fontSize={spiralDims.labelFs}
                  fill="var(--text-sub)"
                >
                  実部 Re
                </text>
                <text
                  x={14}
                  y={spiralDims.padT + spiralPlotH / 2}
                  textAnchor="middle"
                  fontSize={spiralDims.labelFs}
                  fill="var(--text-sub)"
                  transform={`rotate(-90, 14, ${spiralDims.padT + spiralPlotH / 2})`}
                >
                  虚部 Im
                </text>

                {/* ベクトル連鎖 */}
                <g clipPath={`url(#${spiralClipId})`}>
                  {/* 始点 0 から終点 S_N への合成ベクトル補助線 */}
                  <line
                    x1={spiralView.mapX(0)}
                    y1={spiralView.mapY(0)}
                    x2={spiralView.mapX(spiralData.sumEnd.re)}
                    y2={spiralView.mapY(spiralData.sumEnd.im)}
                    stroke="var(--text-sub)"
                    strokeOpacity="0.45"
                    strokeWidth="1.3"
                    strokeDasharray="4,4"
                  />

                  {/* σ > 1 かつ解析接続点表示中のときのみ、S_N から ζ(s) への尾部残差線 */}
                  {showZeta && spiralData.converges && spiralData.zetaVal !== null && (
                    <line
                      x1={spiralView.mapX(spiralData.sumEnd.re)}
                      y1={spiralView.mapY(spiralData.sumEnd.im)}
                      x2={spiralView.mapX(spiralData.zetaVal.re)}
                      y2={spiralView.mapY(spiralData.zetaVal.im)}
                      stroke="var(--critical-line-stroke)"
                      strokeWidth="1.5"
                      strokeDasharray="3,3"
                    />
                  )}

                  {/* 各項ベクトル n^{-s}（位相に応じた色相） */}
                  {spiralData.stepAngles.map((angle, idx) => {
                    const p1 = spiralData.points[idx];
                    const p2 = spiralData.points[idx + 1];
                    const isLast = idx === spiralData.stepAngles.length - 1;
                    const hue = argToHueDeg(angle);
                    return (
                      <line
                        key={idx}
                        x1={spiralView.mapX(p1.re)}
                        y1={spiralView.mapY(p1.im)}
                        x2={spiralView.mapX(p2.re)}
                        y2={spiralView.mapY(p2.im)}
                        stroke={`hsl(${hue.toFixed(0)}, 80%, ${strokeLightness}%)`}
                        strokeWidth={isLast ? '3.1' : idx === 0 ? '2.4' : '1.9'}
                        strokeLinecap="round"
                      />
                    );
                  })}

                  {/* 最終項の矢尻 */}
                  {lastArrowPoints && (
                    <polygon
                      points={lastArrowPoints}
                      fill={`hsl(${argToHueDeg(spiralData.lastPhaseRaw).toFixed(0)}, 82%, ${strokeLightness}%)`}
                    />
                  )}

                  {/* 中間頂点（N ≤ 55 のとき軽やかに表示） */}
                  {termN <= 55 &&
                    spiralData.points.slice(1, -1).map((pt, idx) => (
                      <circle
                        key={idx}
                        cx={spiralView.mapX(pt.re)}
                        cy={spiralView.mapY(pt.im)}
                        r="2.1"
                        fill="var(--bg-main)"
                        stroke="var(--text-sub)"
                        strokeOpacity="0.65"
                        strokeWidth="1"
                      />
                    ))}

                  {/* 始点 0 */}
                  <circle
                    cx={spiralView.mapX(0)}
                    cy={spiralView.mapY(0)}
                    r="4.5"
                    fill="var(--bg-main)"
                    stroke="var(--text-main)"
                    strokeWidth="2"
                  />

                  {/* 解析接続値 ζ(s) マーカー（トグル ON かつ s ≠ 1） */}
                  {showZeta && spiralData.zetaVal !== null && (() => {
                    const zx = spiralView.mapX(spiralData.zetaVal.re);
                    const zy = spiralView.mapY(spiralData.zetaVal.im);
                    return (
                      <g>
                        <circle
                          cx={zx}
                          cy={zy}
                          r="9"
                          fill="none"
                          stroke="var(--critical-line-stroke)"
                          strokeOpacity="0.38"
                          strokeWidth="1.5"
                        />
                        <polygon
                          points={`${zx},${zy - 5.5} ${zx + 5.5},${zy} ${zx},${zy + 5.5} ${zx - 5.5},${zy}`}
                          fill="var(--critical-line-stroke)"
                          stroke="var(--bg-main)"
                          strokeWidth="1.4"
                        />
                      </g>
                    );
                  })()}

                  {/* 終点 S_N(s) */}
                  <circle
                    cx={spiralView.mapX(spiralData.sumEnd.re)}
                    cy={spiralView.mapY(spiralData.sumEnd.im)}
                    r="5.2"
                    fill="var(--accent)"
                    stroke="var(--bg-main)"
                    strokeWidth="1.8"
                  />
                </g>

                {/* 始点・終点・ζ(s) のラベル */}
                <g fontWeight="700" fontSize={spiralDims.tickFs}>
                  {spiralLabels.map((lbl) => {
                    const color =
                      lbl.id === 'origin'
                        ? 'var(--text-main)'
                        : lbl.id === 'sumEnd'
                          ? 'var(--accent)'
                          : 'var(--critical-line-stroke)';
                    return (
                      <g key={lbl.id} data-spiral-label={lbl.id}>
                        {lbl.leaderLine && (
                          <>
                            <line
                              x1={lbl.leaderLine.x1}
                              y1={lbl.leaderLine.y1}
                              x2={lbl.leaderLine.x2}
                              y2={lbl.leaderLine.y2}
                              stroke="var(--bg-main)"
                              strokeWidth="2.8"
                              strokeOpacity="0.85"
                              strokeLinecap="round"
                            />
                            <line
                              x1={lbl.leaderLine.x1}
                              y1={lbl.leaderLine.y1}
                              x2={lbl.leaderLine.x2}
                              y2={lbl.leaderLine.y2}
                              stroke={color}
                              strokeWidth="1.2"
                              strokeOpacity="0.78"
                              strokeLinecap="round"
                            />
                          </>
                        )}
                        <text
                          x={lbl.x}
                          y={lbl.y}
                          fill={color}
                          stroke="var(--bg-main)"
                          strokeWidth="3.5"
                          strokeLinejoin="round"
                          paintOrder="stroke"
                        >
                          {lbl.id === 'origin' ? (
                            '0'
                          ) : lbl.id === 'sumEnd' ? (
                            <>
                              S<tspan dy="3" fontSize="9.5">N</tspan>
                            </>
                          ) : (
                            'ζ(s)'
                          )}
                        </text>
                      </g>
                    );
                  })}
                </g>

                {/* s = 1 のとき極バナー */}
                {spiralData.isPole && (
                  <g>
                    <rect
                      x={spiralDims.padL + 8}
                      y={spiralDims.padT + 8}
                      width={isCompact ? 206 : 244}
                      height="24"
                      rx="4"
                      fill="var(--cpf-badge-warn-bg)"
                      stroke="var(--cpf-badge-warn-border)"
                      strokeWidth="1"
                    />
                    <text
                      x={spiralDims.padL + 16}
                      y={spiralDims.padT + 24}
                      fontSize={spiralDims.tickFs}
                      fontWeight="700"
                      fill="var(--cpf-badge-warn-text)"
                    >
                      s = 1 は極：ζ(1) は定義されない
                    </text>
                  </g>
                )}
              </svg>
            </div>

            <div className="cpf-legend" aria-label="回転ベクトル図の凡例">
              <span className="cpf-legend-item">
                <span className="cpf-swatch cpf-swatch-origin" aria-hidden="true" />
                <span>始点 <MathInline tex="0" /></span>
              </span>
              <span className="cpf-legend-item">
                <span className="cpf-swatch cpf-swatch-hue" aria-hidden="true" />
                <span>各項ベクトル <MathInline tex="n^{-s}" />（位相で色分け）</span>
              </span>
              <span className="cpf-legend-item">
                <span className="cpf-swatch cpf-swatch-end" aria-hidden="true" />
                <span>終点 <MathInline tex="S_N(s)" /></span>
              </span>
              {showZeta && !spiralData.isPole && (
                <span className="cpf-legend-item">
                  <span className="cpf-swatch cpf-swatch-zeta" aria-hidden="true" />
                  <span>
                    解析接続値 <MathInline tex="\zeta(s)" />（近似点）
                  </span>
                </span>
              )}
            </div>
          </div>

          <div className="cpf-bottom-grid">
            {/* モード A 操作パネル */}
            <div className="cpf-card">
              <h5 className="cpf-card-title">パラメータ操作</h5>

              <div className="cpf-control-group">
                <span className="cpf-group-label">観察プリセット（<MathInline tex="s = \sigma + it" />）</span>
                <div className="cpf-preset-row">
                  {SPIRAL_PRESETS.map((preset) => {
                    const active =
                      Math.abs(sigma - preset.sigma) < 1e-6 && Math.abs(t - preset.t) < 1e-6;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        className={`cpf-chip-btn is-sm${active ? ' is-active' : ''}`}
                        onClick={() => {
                          setSigmaRaw(preset.sigma);
                          setTRaw(preset.t);
                        }}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="cpf-slider-block">
                <label className="cpf-slider-label" htmlFor={`${uid}-sigma`}>
                  <span>
                    実部 <MathInline tex="\sigma" />（減衰の強さ）
                  </span>
                  <span className="cpf-mono">σ = {sigma.toFixed(2)}</span>
                </label>
                <input
                  id={`${uid}-sigma`}
                  className="cpf-slider"
                  type="range"
                  min={0.2}
                  max={2.5}
                  step={0.05}
                  value={sigma}
                  onChange={(e) => setSigmaRaw(Number(e.target.value))}
                />
              </div>

              <div className="cpf-slider-block">
                <label className="cpf-slider-label" htmlFor={`${uid}-t`}>
                  <span>
                    虚部 <MathInline tex="t" />（回転の速さ）
                  </span>
                  <span className="cpf-mono">t = {t.toFixed(1)}</span>
                </label>
                <input
                  id={`${uid}-t`}
                  className="cpf-slider"
                  type="range"
                  min={0}
                  max={30}
                  step={0.1}
                  value={t}
                  onChange={(e) => setTRaw(Number(e.target.value))}
                />
              </div>

              <div className="cpf-slider-block">
                <label className="cpf-slider-label" htmlFor={`${uid}-n`}>
                  <span>
                    項数 <MathInline tex="N" />
                  </span>
                  <span className="cpf-mono">N = {termN}</span>
                </label>
                <input
                  id={`${uid}-n`}
                  className="cpf-slider"
                  type="range"
                  min={5}
                  max={200}
                  step={1}
                  value={termN}
                  onChange={(e) => setTermN(Number(e.target.value))}
                />
                <div className="cpf-preset-row">
                  {SPIRAL_N_PRESETS.map((nVal) => (
                    <button
                      key={nVal}
                      type="button"
                      className={`cpf-chip-btn is-sm${termN === nVal ? ' is-active' : ''}`}
                      onClick={() => setTermN(nVal)}
                    >
                      N = {nVal}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cpf-toggles">
                <label className="cpf-toggle-row">
                  <input
                    type="checkbox"
                    checked={showZeta}
                    onChange={(e) => setShowZeta(e.target.checked)}
                  />
                  <span>
                    解析接続値 <MathInline tex="\zeta(s)" /> の近似点を表示（<MathInline tex="s \ne 1" />）
                  </span>
                </label>
              </div>
            </div>

            {/* モード A 読み取りパネル */}
            <div className="cpf-card">
              <h5 className="cpf-card-title">
                数値読み取り（<MathInline tex="s = \sigma + it" />）
              </h5>

              <dl className="cpf-readout-list">
                <div className="cpf-readout-row">
                  <dt className="cpf-readout-key">
                    複素変数 <MathInline tex="s" />
                  </dt>
                  <dd className="cpf-readout-val">
                    {sigma.toFixed(2)} + {t.toFixed(1)}i
                  </dd>
                </div>

                <div className="cpf-readout-row">
                  <dt className="cpf-readout-key">
                    始点 → 終点 <MathInline tex="S_N(s)" />
                  </dt>
                  <dd className="cpf-readout-val is-accent">
                    {formatComplex(spiralData.sumEnd.re, spiralData.sumEnd.im, 4)}
                  </dd>
                </div>

                <div className="cpf-readout-row">
                  <dt className="cpf-readout-key">
                    部分和の大きさ・代表角 <MathInline tex="\lvert S_N(s)\rvert,\ \theta" />
                  </dt>
                  <dd className="cpf-readout-val">
                    {formatNumber(spiralData.sumAbs, 4)}
                    {spiralData.sumNearZero ? '（零点付近）' : ''}
                    {spiralData.sumPhaseRep !== null ? ` / ${formatAngle(spiralData.sumPhaseRep)}` : ''}
                  </dd>
                </div>

                <div className="cpf-readout-row">
                  <dt className="cpf-readout-key">
                    最終項の長さ <MathInline tex="\lvert N^{-s}\rvert = N^{-\sigma}" />
                  </dt>
                  <dd className="cpf-readout-val is-teal">
                    {formatNumber(spiralData.lastLen, 5)}
                  </dd>
                </div>

                <div className="cpf-readout-row">
                  <dt className="cpf-readout-key">
                    最終項の位相 <MathInline tex="-t\log N" />（<MathInline tex="(-\pi, \pi]" /> 代表角）
                  </dt>
                  <dd className="cpf-readout-val">
                    {formatNumber(spiralData.lastPhaseRaw, 3)} rad（代表角{' '}
                    {formatAngle(spiralData.lastPhaseRep)}）
                  </dd>
                </div>

                <div className="cpf-readout-row">
                  <dt className="cpf-readout-key">
                    解析接続値 <MathInline tex="\zeta(s)" />（近似）
                  </dt>
                  <dd className={`cpf-readout-val ${spiralData.isPole ? 'is-pole' : 'is-amber'}`}>
                    {spiralData.isPole || spiralData.zetaVal === null
                      ? '1位の極（定義されない）'
                      : formatComplex(spiralData.zetaVal.re, spiralData.zetaVal.im, 4)}
                  </dd>
                </div>

                {spiralData.converges && spiralData.actualDiff !== null && (
                  <div className="cpf-readout-row">
                    <dt className="cpf-readout-key">
                      実誤差（数値近似） <MathInline tex="\lvert \zeta(s) - S_N(s)\rvert" />
                    </dt>
                    <dd className="cpf-readout-val">{formatNumber(spiralData.actualDiff, 5)}</dd>
                  </div>
                )}

                <div className="cpf-readout-row">
                  <dt className="cpf-readout-key">
                    尾部上界 <MathInline tex="\frac{1}{(\sigma - 1)N^{\sigma - 1}}" />
                  </dt>
                  <dd className="cpf-readout-val">
                    {spiralData.tailBound !== null
                      ? formatNumber(spiralData.tailBound, 5)
                      : '適用外（σ ≤ 1 で級数発散）'}
                  </dd>
                </div>
              </dl>

              <div className={`cpf-insight-box${!spiralData.converges ? ' is-warn' : ''}`}>
                {spiralData.isPole ? (
                  <>
                    <strong>注意（<MathInline tex="s = 1" /> は極）：</strong>
                    <MathInline tex="s = 1" /> は <MathInline tex="\zeta(s)" /> の1位の極であり、解析接続しても値は定義されません。
                    有限和 <MathInline tex="S_N(1) = \sum_{n=1}^{N} 1/n" /> はどの有限の <MathInline tex="N" /> でも有限値ですが、
                    <MathInline tex="N \to \infty" /> で実軸正方向へ際限なく発散します。
                  </>
                ) : spiralData.converges ? (
                  <>
                    <strong>観察ポイント（<MathInline tex="\sigma > 1" />）：</strong>
                    各項の長さ <MathInline tex="n^{-\sigma}" /> が十分に速く縮むため級数は絶対収束し、
                    渦巻きは解析接続点 <MathInline tex="\zeta(s)" /> へ吸い込まれます。
                    理論上の実誤差は常に尾部上界 <MathInline tex="\frac{1}{(\sigma - 1)N^{\sigma - 1}}" /> 以下に収まります（上表の実誤差欄は{' '}
                    <MathInline tex="\zeta(s)" /> の数値近似値を用いた近似計算です）。
                  </>
                ) : (
                  <>
                    <strong>重要（有限和と解析接続値の区別）：</strong>
                    <MathInline tex="\sigma \le 1" /> ではディリクレ級数 <MathInline tex="\sum_{n=1}^{\infty} n^{-s}" />{' '}
                    は収束しません。したがって部分和 <MathInline tex="S_N(s)" /> は{' '}
                    <MathInline tex="N \to \infty" /> で解析接続値 <MathInline tex="\zeta(s)" /> へ収束せず、
                    振動・発散し続けます。図中のひし形マーカーは級数和ではなく、
                    <MathInline tex="\operatorname{Re}(s) > 1" /> から解析接続された <MathInline tex="\zeta(s)" /> の近似点です。
                  </>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        /* ====================================================================
           モード B：Domain Coloring 入門
           ==================================================================== */
        <>
          <div className="cpf-fn-bar" role="group" aria-label="表示する複素関数の選択">
            {DC_FUNCTIONS.map((fn) => (
              <button
                key={fn.id}
                type="button"
                aria-pressed={dcFn === fn.id}
                className={`cpf-chip-btn${dcFn === fn.id ? ' is-active' : ''}`}
                onClick={() => handleSelectDcFn(fn.id)}
              >
                <MathInline tex={fn.texLabel} />
              </button>
            ))}
          </div>

          <div className="cpf-plot-card">
            <div className="cpf-plot-caption-row">
              <span className="cpf-plot-heading">
                <MathInline tex={currentFnMeta.texLabel} />
                {dcFn === 'zetaN' ? (
                  <>
                    {' '}（<MathInline tex={`N = ${dcZetaN}`} /> の有限和・整関数）
                  </>
                ) : null}
              </span>
              <span className="cpf-plot-note">
                表示領域：<MathInline tex={`[-${dcRadius}, ${dcRadius}]^2`} />
              </span>
            </div>

            <div className="cpf-dc-layout">
              <div
                ref={dcStageRef}
                className="cpf-dc-stage"
                onPointerMove={handleDcPointerMove}
                onPointerDown={handleDcPointerDown}
                role="img"
                aria-label={`${currentFnMeta.shortLabel} の Domain Coloring 表示（範囲 −${dcRadius} から +${dcRadius}）。タップまたはマウス移動で複素座標と関数値を読み取れます`}
              >
                <canvas ref={dcCanvasRef} className="cpf-dc-canvas" />

                {/* ベクターオーバーレイ（座標軸・原点・零点・分岐切断・クロスヘア） */}
                <svg className="cpf-dc-overlay" viewBox="0 0 400 400" aria-hidden="true">
                  {/* 実軸・虚軸（二重コントラスト） */}
                  <line x1="0" y1="200" x2="400" y2="200" stroke="rgba(0,0,0,0.55)" strokeWidth="2.4" />
                  <line x1="0" y1="200" x2="400" y2="200" stroke="rgba(255,255,255,0.75)" strokeWidth="1" />
                  <line x1="200" y1="0" x2="200" y2="400" stroke="rgba(0,0,0,0.55)" strokeWidth="2.4" />
                  <line x1="200" y1="0" x2="200" y2="400" stroke="rgba(255,255,255,0.75)" strokeWidth="1" />

                  {/* 関数別の特徴表示 */}
                  {dcFn === 'log' && (
                    <g>
                      {/* 負の実軸 (−∞, 0] の分岐切断強調 */}
                      <line
                        x1="0"
                        y1="200"
                        x2="200"
                        y2="200"
                        stroke="#FFFFFF"
                        strokeWidth="4.6"
                        strokeOpacity="0.9"
                      />
                      <line
                        x1="0"
                        y1="200"
                        x2="200"
                        y2="200"
                        stroke="#DC2626"
                        strokeWidth="3"
                        strokeDasharray="8,5"
                      />
                      {showFeatureLabels && (
                        <g>
                          <rect
                            x="12"
                            y="209"
                            width="156"
                            height="22"
                            rx="4"
                            fill="var(--cpf-overlay-pill-bg)"
                            stroke="var(--cpf-pole)"
                            strokeWidth="1"
                          />
                          <text
                            x="90"
                            y="224"
                            textAnchor="middle"
                            fontSize="11.5"
                            fontWeight="700"
                            fill="var(--cpf-pole)"
                          >
                            負実軸の分岐切断 (−∞, 0]
                          </text>
                        </g>
                      )}
                    </g>
                  )}

                  {dcFn === 'exp' && showFeatureLabels && dcRadius >= 3.2 && (
                    <g>
                      {[Math.PI, -Math.PI].map((yVal) => {
                        const py = dcMapY(yVal);
                        return (
                          <g key={yVal}>
                            <line
                              x1="0"
                              y1={py}
                              x2="400"
                              y2={py}
                              stroke="rgba(255,255,255,0.72)"
                              strokeWidth="1.2"
                              strokeDasharray="5,5"
                            />
                            <rect
                              x="206"
                              y={py - 11}
                              width="44"
                              height="18"
                              rx="3"
                              fill="var(--cpf-overlay-pill-bg)"
                              stroke="var(--cpf-overlay-pill-border)"
                            />
                            <text
                              x="228"
                              y={py + 2}
                              textAnchor="middle"
                              fontSize="11"
                              fontWeight="700"
                              fill="var(--cpf-overlay-pill-text)"
                            >
                              {yVal > 0 ? '+iπ' : '−iπ'}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  )}

                  {dcFn === 'zetaN' && (() => {
                    const x1 = dcMapX(1);
                    if (x1 < 0 || x1 > 400) return null;
                    return (
                      <g>
                        <line
                          x1={x1}
                          y1="0"
                          x2={x1}
                          y2="400"
                          stroke="rgba(255,255,255,0.8)"
                          strokeWidth="1.5"
                          strokeDasharray="5,4"
                        />
                        <rect
                          x={x1 - 5.5}
                          y={200 - 5.5}
                          width="11"
                          height="11"
                          fill="#FFFFFF"
                          stroke="#111827"
                          strokeWidth="2"
                        />
                        {showFeatureLabels && (
                          <g>
                            <rect
                              x={Math.min(252, x1 + 9)}
                              y="174"
                              width="136"
                              height="21"
                              rx="4"
                              fill="var(--cpf-overlay-pill-bg)"
                              stroke="var(--cpf-overlay-pill-border)"
                            />
                            <text
                              x={Math.min(252, x1 + 9) + 68}
                              y="188"
                              textAnchor="middle"
                              fontSize="11"
                              fontWeight="700"
                              fill="var(--cpf-overlay-pill-text)"
                            >
                              s = 1（有限値・極なし）
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })()}

                  {/* 原点 0 マーカー（z の零点・Log z の分岐点・通常原点で明確に区別） */}
                  {dcFn === 'log' ? (
                    <g>
                      <circle
                        cx="200"
                        cy="200"
                        r="6.5"
                        fill="#DC2626"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <g stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round">
                        <line x1="196.5" y1="196.5" x2="203.5" y2="203.5" />
                        <line x1="203.5" y1="196.5" x2="196.5" y2="203.5" />
                      </g>
                    </g>
                  ) : dcFn === 'z' ? (
                    <circle
                      cx="200"
                      cy="200"
                      r="7"
                      fill="#111827"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                  ) : (
                    <g>
                      <circle
                        cx="200"
                        cy="200"
                        r="4.5"
                        fill="#FFFFFF"
                        stroke="#111827"
                        strokeWidth="2"
                      />
                      {showFeatureLabels && (
                        <>
                          <rect
                            x="208"
                            y="206"
                            width="40"
                            height="18"
                            rx="3"
                            fill="var(--cpf-overlay-pill-bg)"
                            stroke="var(--cpf-overlay-pill-border)"
                          />
                          <text
                            x="228"
                            y="219"
                            textAnchor="middle"
                            fontSize="10.5"
                            fontWeight="700"
                            fill="var(--cpf-overlay-pill-text)"
                          >
                            原点 0
                          </text>
                        </>
                      )}
                    </g>
                  )}

                  {/* 解析的零点ラベル・マーカー */}
                  {showFeatureLabels && dcFn === 'z' && (
                    <g>
                      <rect
                        x="210"
                        y="175"
                        width="82"
                        height="20"
                        rx="4"
                        fill="var(--cpf-overlay-pill-bg)"
                        stroke="var(--cpf-overlay-pill-border)"
                      />
                      <text
                        x="251"
                        y="189"
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        fill="var(--cpf-overlay-pill-text)"
                      >
                        原点 0（零点）
                      </text>
                    </g>
                  )}

                  {showFeatureLabels &&
                    dcFn === 'z2m1' &&
                    (() => {
                      const staggerLabels = dcMapX(1) - dcMapX(-1) < 64;
                      return [-1, 1].map((zr) => {
                        const zx = dcMapX(zr);
                        if (zx < 6 || zx > 394) return null;
                        const isUpperTier = staggerLabels && zr < 0;
                        const boxY = isUpperTier ? 145 : 171;
                        return (
                          <g key={zr}>
                            {isUpperTier && (
                              <>
                                <line
                                  x1={zx}
                                  y1={boxY + 20}
                                  x2={zx}
                                  y2="193"
                                  stroke="rgba(0,0,0,0.65)"
                                  strokeWidth="2.4"
                                />
                                <line
                                  x1={zx}
                                  y1={boxY + 20}
                                  x2={zx}
                                  y2="193"
                                  stroke="#FFFFFF"
                                  strokeWidth="1.2"
                                />
                              </>
                            )}
                            <circle
                              cx={zx}
                              cy="200"
                              r="7"
                              fill="#111827"
                              stroke="#FFFFFF"
                              strokeWidth="2"
                            />
                            <rect
                              x={zx - 28}
                              y={boxY}
                              width="56"
                              height="20"
                              rx="4"
                              fill="var(--cpf-overlay-pill-bg)"
                              stroke="var(--cpf-overlay-pill-border)"
                            />
                            <text
                              x={zx}
                              y={boxY + 14}
                              textAnchor="middle"
                              fontSize="11"
                              fontWeight="700"
                              fill="var(--cpf-overlay-pill-text)"
                            >
                              {zr < 0 ? '−1 零点' : '+1 零点'}
                            </text>
                          </g>
                        );
                      });
                    })()}

                  {showFeatureLabels && dcFn === 'log' && (() => {
                    const zx = dcMapX(1);
                    if (zx < 6 || zx > 394) return null;
                    return (
                      <g>
                        <circle
                          cx={zx}
                          cy="200"
                          r="7"
                          fill="#111827"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <rect
                          x={Math.min(338, zx - 28)}
                          y="171"
                          width="56"
                          height="20"
                          rx="4"
                          fill="var(--cpf-overlay-pill-bg)"
                          stroke="var(--cpf-overlay-pill-border)"
                        />
                        <text
                          x={Math.min(338, zx - 28) + 28}
                          y="185"
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="700"
                          fill="var(--cpf-overlay-pill-text)"
                        >
                          1（零点）
                        </text>
                      </g>
                    );
                  })()}

                  {/* 四隅・軸端の座標ラベル */}
                  <g fontSize="11.5" fontWeight="700">
                    <rect x="336" y="177" width="58" height="19" rx="4" fill="var(--cpf-overlay-pill-bg)" />
                    <text x="365" y="191" textAnchor="middle" fill="var(--cpf-overlay-pill-text)">
                      Re +{dcRadius}
                    </text>

                    <rect x="6" y="177" width="58" height="19" rx="4" fill="var(--cpf-overlay-pill-bg)" />
                    <text x="35" y="191" textAnchor="middle" fill="var(--cpf-overlay-pill-text)">
                      Re −{dcRadius}
                    </text>

                    <rect x="206" y="6" width="56" height="19" rx="4" fill="var(--cpf-overlay-pill-bg)" />
                    <text x="234" y="20" textAnchor="middle" fill="var(--cpf-overlay-pill-text)">
                      Im +{dcRadius}
                    </text>

                    <rect x="206" y="375" width="56" height="19" rx="4" fill="var(--cpf-overlay-pill-bg)" />
                    <text x="234" y="389" textAnchor="middle" fill="var(--cpf-overlay-pill-text)">
                      Im −{dcRadius}
                    </text>
                  </g>

                  {/* 読み取りクロスヘア */}
                  {dcInspection.inView && (() => {
                    const cx = dcMapX(dcInspection.clampedX);
                    const cy = dcMapY(dcInspection.clampedY);
                    return (
                      <g>
                        <line x1={cx - 14} y1={cy} x2={cx + 14} y2={cy} stroke="#000000" strokeWidth="3" />
                        <line x1={cx} y1={cy - 14} x2={cx} y2={cy + 14} stroke="#000000" strokeWidth="3" />
                        <line x1={cx - 14} y1={cy} x2={cx + 14} y2={cy} stroke="#FFFFFF" strokeWidth="1.5" />
                        <line x1={cx} y1={cy - 14} x2={cx} y2={cy + 14} stroke="#FFFFFF" strokeWidth="1.5" />
                        <circle cx={cx} cy={cy} r="5.5" fill="none" stroke="#000000" strokeWidth="3" />
                        <circle cx={cx} cy={cy} r="5.5" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
                      </g>
                    );
                  })()}
                </svg>
              </div>

              <div className="cpf-dc-hint-row">
                <span>
                  {isPinned
                    ? '読み取り点を固定中（図上の別位置をタップ／クリックで移動）'
                    : '図上をホバーまたはタップして座標と値を読み取れます'}
                </span>
                {isPinned && (
                  <button
                    type="button"
                    className="cpf-chip-btn is-sm"
                    onClick={() => setIsPinned(false)}
                  >
                    固定を解除
                  </button>
                )}
              </div>
            </div>

            {/* 色相凡例バー */}
            <div className="cpf-hue-legend" aria-label="位相代表角と色相の対応">
              <div className="cpf-hue-legend-title">
                色相用の位相代表角 <MathInline tex="\theta \in (-\pi, \pi]" />（負の実軸上は <MathInline tex="\theta = \pi" />；本書の主値 <MathInline tex="\operatorname{Arg}" /> は負の実軸を除き <MathInline tex="(-\pi, \pi)" />）
              </div>
              <div className="cpf-hue-bar" role="img" aria-label="マイナスπ極限がシアン、マイナスπ/2が青紫、0が赤、プラスπ/2が黄緑、プラスπ（負実軸）がシアンに対応する色相バー" />
              <div className="cpf-hue-ticks">
                <span>−π+0</span>
                <span>−π/2</span>
                <span>0（正実軸）</span>
                <span>+π/2</span>
                <span>+π（負実軸）</span>
              </div>
            </div>

            <div className="cpf-legend" aria-label="Domain Coloring 記号凡例">
              <span className="cpf-legend-item">
                <span className="cpf-swatch cpf-swatch-origin" aria-hidden="true" />
                <span>白丸：原点 <MathInline tex="0" /></span>
              </span>
              <span className="cpf-legend-item">
                <span className="cpf-swatch cpf-swatch-zero" aria-hidden="true" />
                <span>黒・暗部：<MathInline tex="\lvert f\rvert \to 0" />（零点・零点付近）</span>
              </span>
              <span className="cpf-legend-item">
                <span className="cpf-swatch cpf-swatch-high" aria-hidden="true" />
                <span>白・明部：<MathInline tex="\lvert f\rvert \to \infty" />（増大）</span>
              </span>
              <span className="cpf-legend-item">
                <span className="cpf-swatch cpf-swatch-contour" aria-hidden="true" />
                <span>等高線：<MathInline tex="\lvert f\rvert = 2^k" /></span>
              </span>
              <span className="cpf-legend-item">
                <span className="cpf-swatch cpf-swatch-cut" aria-hidden="true" />
                <span>赤破線：負実軸の分岐切断</span>
              </span>
              <span className="cpf-legend-item">
                <span className="cpf-swatch cpf-swatch-invalid" aria-hidden="true" />
                <span>市松：定義域外・無効値</span>
              </span>
              <span className="cpf-legend-item">
                <span className="cpf-swatch cpf-swatch-overflow" aria-hidden="true" />
                <span>白斜線：超過（<MathInline tex="\lvert f\rvert > 10^{12}" />）</span>
              </span>
            </div>
          </div>

          <div className="cpf-bottom-grid">
            {/* モード B 操作パネル */}
            <div className="cpf-card">
              <h5 className="cpf-card-title">表示・ズーム・注目点</h5>

              <div className="cpf-control-group">
                <span className="cpf-group-label">表示範囲（ズーム）</span>
                <div className="cpf-preset-row" role="group" aria-label="表示範囲のズーム選択">
                  {DC_ZOOM_OPTIONS.map((rVal) => (
                    <button
                      key={rVal}
                      type="button"
                      className={`cpf-chip-btn is-sm${dcRadius === rVal ? ' is-active' : ''}`}
                      onClick={() => setDcRadius(rVal)}
                    >
                      [−{rVal}, {rVal}]²
                    </button>
                  ))}
                </div>
              </div>

              {dcFn === 'zetaN' && (
                <div className="cpf-slider-block">
                  <label className="cpf-slider-label" htmlFor={`${uid}-dc-n`}>
                    <span>
                      有限和の項数 <MathInline tex="N" />（<MathInline tex="\zeta_N(s) = \sum_{n=1}^{N} n^{-s}" />）
                    </span>
                    <span className="cpf-mono">N = {dcZetaN}</span>
                  </label>
                  <input
                    id={`${uid}-dc-n`}
                    className="cpf-slider"
                    type="range"
                    min={2}
                    max={80}
                    step={1}
                    value={dcZetaN}
                    onChange={(e) => setDcZetaN(Number(e.target.value))}
                  />
                  <div className="cpf-preset-row">
                    {DC_ZETA_N_PRESETS.map((nVal) => (
                      <button
                        key={nVal}
                        type="button"
                        className={`cpf-chip-btn is-sm${dcZetaN === nVal ? ' is-active' : ''}`}
                        onClick={() => setDcZetaN(nVal)}
                      >
                        N = {nVal}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="cpf-control-group">
                <span className="cpf-group-label">注目点へジャンプ（タップ／キーボード対応）</span>
                <div className="cpf-preset-row">
                  {currentFnMeta.samples.map((sp) => (
                    <button
                      key={sp.label}
                      type="button"
                      className="cpf-chip-btn is-sm"
                      onClick={() => {
                        setInspectPt({ x: sp.x, y: sp.y });
                        setIsPinned(true);
                        if (Math.max(Math.abs(sp.x), Math.abs(sp.y)) > dcRadius) {
                          const needed =
                            DC_ZOOM_OPTIONS.find((r) => r >= Math.max(Math.abs(sp.x), Math.abs(sp.y)) + 0.5) ??
                            10;
                          setDcRadius(needed);
                        }
                      }}
                    >
                      {sp.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cpf-toggles">
                <label className="cpf-toggle-row">
                  <input
                    type="checkbox"
                    checked={showContours}
                    onChange={(e) => setShowContours(e.target.checked)}
                  />
                  <span>
                    絶対値の等高線（<MathInline tex="\lvert f\rvert = 2^k" />）を表示
                  </span>
                </label>
                <label className="cpf-toggle-row">
                  <input
                    type="checkbox"
                    checked={showPhaseLines}
                    onChange={(e) => setShowPhaseLines(e.target.checked)}
                  />
                  <span>
                    等位相線（位相代表角 <MathInline tex="\theta = \frac{\pi k}{4}" />、<MathInline tex="\theta \in (-\pi, \pi]" />）を重ねる
                  </span>
                </label>
                <label className="cpf-toggle-row">
                  <input
                    type="checkbox"
                    checked={showFeatureLabels}
                    onChange={(e) => setShowFeatureLabels(e.target.checked)}
                  />
                  <span>零点・分岐切断・基準点の注記を表示</span>
                </label>
              </div>
            </div>

            {/* モード B 読み取りインスペクタ */}
            <div className="cpf-card">
              <h5 className="cpf-card-title">
                カーソル／タップ読み取り（<MathInline tex={currentFnMeta.varName} /> 平面）
              </h5>

              <dl className="cpf-readout-list">
                <div className="cpf-readout-row">
                  <dt className="cpf-readout-key">
                    入力座標 <MathInline tex={currentFnMeta.varName} />
                  </dt>
                  <dd className="cpf-readout-val">
                    {formatComplex(inspectPt.x, inspectPt.y, 3)}
                  </dd>
                </div>

                <div className="cpf-readout-row">
                  <dt className="cpf-readout-key">点の状態</dt>
                  <dd
                    className={`cpf-readout-val ${
                      dcInspection.res.status === 'branch-cut' ||
                      dcInspection.res.status === 'branch-point' ||
                      dcInspection.res.status === 'undefined'
                        ? 'is-pole'
                        : dcInspection.res.status === 'zero' ||
                            dcInspection.res.status === 'near-zero'
                          ? 'is-accent'
                          : dcInspection.res.status === 'overflow'
                            ? 'is-amber'
                            : 'is-teal'
                    }`}
                  >
                    {dcInspection.res.status === 'zero'
                      ? '零点（f = 0）'
                      : dcInspection.res.status === 'near-zero'
                        ? '零点付近（|f| < 10⁻¹²）'
                        : dcInspection.res.status === 'branch-point'
                          ? '原点（分岐点・定義域外）'
                          : dcInspection.res.status === 'branch-cut'
                            ? '負実軸の分岐切断上（定義域外）'
                            : dcInspection.res.status === 'overflow'
                              ? 'オーバーフロー（|f| > 10¹²）'
                              : dcInspection.res.status === 'undefined'
                                ? '未定義（無効値）'
                                : dcFn === 'zetaN' &&
                                    Math.abs(inspectPt.x - 1) < 0.03 &&
                                    Math.abs(inspectPt.y) < 0.03
                                  ? '正則点（s = 1 でも有限値・極なし）'
                                  : '正則点（通常値）'}
                  </dd>
                </div>

                <div className="cpf-readout-row">
                  <dt className="cpf-readout-key">
                    関数値 <MathInline tex={`f(${currentFnMeta.varName})`} />
                  </dt>
                  <dd className="cpf-readout-val is-accent">
                    {dcInspection.res.value !== null
                      ? formatComplex(
                          dcInspection.res.value.re,
                          dcInspection.res.value.im,
                          4,
                          dcInspection.res.status !== 'near-zero'
                        )
                      : dcInspection.res.status === 'overflow'
                        ? '計算範囲超過（> 10¹²）'
                        : '未定義'}
                  </dd>
                </div>

                <div className="cpf-readout-row">
                  <dt className="cpf-readout-key">
                    絶対値 <MathInline tex={`\\lvert f(${currentFnMeta.varName})\\rvert`} />
                  </dt>
                  <dd className="cpf-readout-val">
                    {dcInspection.res.abs !== null
                      ? formatNumber(dcInspection.res.abs, 4)
                      : '—'}
                  </dd>
                </div>

                <div className="cpf-readout-row">
                  <dt className="cpf-readout-key">
                    位相代表角 <MathInline tex="\theta \in (-\pi, \pi]" />
                  </dt>
                  <dd className="cpf-readout-val">
                    {dcInspection.res.phaseRep !== null ? (
                      <>
                        <span
                          style={{
                            display: 'inline-block',
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            marginRight: 6,
                            verticalAlign: 'middle',
                            backgroundColor: `hsl(${argToHueDeg(dcInspection.res.phaseRep).toFixed(0)}, 86%, 50%)`,
                            border: '1px solid var(--border)'
                          }}
                          aria-hidden="true"
                        />
                        {formatAngle(dcInspection.res.phaseRep)}
                        {dcInspection.res.isNegativeRealValue ? '（負実軸：θ = π）' : ''}
                      </>
                    ) : dcInspection.res.status === 'zero' ? (
                      '零点のため不定'
                    ) : (
                      '—'
                    )}
                  </dd>
                </div>

                {dcInspection.res.branchLimits && (
                  <div className="cpf-readout-row">
                    <dt className="cpf-readout-key">切断上下からの極限</dt>
                    <dd className="cpf-readout-val is-pole">
                      上側：
                      {formatComplex(
                        dcInspection.res.branchLimits.realPart,
                        dcInspection.res.branchLimits.upperIm,
                        3
                      )}{' '}
                      ／ 下側：
                      {formatComplex(
                        dcInspection.res.branchLimits.realPart,
                        dcInspection.res.branchLimits.lowerIm,
                        3
                      )}
                    </dd>
                  </div>
                )}
              </dl>

              <div className={`cpf-insight-box${dcFn === 'log' ? ' is-warn' : ''}`}>
                {dcFn === 'z' && (
                  <>
                    <strong>観察ポイント：</strong>
                    原点 <MathInline tex="z = 0" /> の周囲を反時計回りに 1 周すると、色相が赤→黄→緑→シアン→青→マゼンタ→赤とちょうど 1 周します。これが「1位の零点」の基本模様です。
                  </>
                )}
                {dcFn === 'z2m1' && (
                  <>
                    <strong>観察ポイント：</strong>
                    2つの零点 <MathInline tex="z = \pm 1" /> の各周囲では色が 1 周し、両者を大きく囲む外側の円周上では <MathInline tex="z^2" /> が支配的なため色が 2 周します。
                  </>
                )}
                {dcFn === 'exp' && (
                  <>
                    <strong>観察ポイント：</strong>
                    <MathInline tex="e^z = e^x(\cos y + i\sin y)" /> はどこにも零点（黒い点）を持たず、
                    縦方向に周期 <MathInline tex="2\pi" /> で同じ色が繰り返され、左へ行くほど暗く右へ行くほど明るくなります。
                  </>
                )}
                {dcFn === 'log' && (
                  <>
                    <strong>観察ポイント（分岐切断）：</strong>
                    主値 <MathInline tex="\operatorname{Log} z" /> はスリット平面{' '}
                    <MathInline tex="\mathbb{C} \setminus (-\infty, 0]" /> 上で正則です。
                    負の実軸を上からまたぐと虚部が <MathInline tex="+\pi" /> から{' '}
                    <MathInline tex="-\pi" /> へ <MathInline tex="2\pi" /> だけ跳ぶため、色相の鋭い不連続線（分岐切断）が現れます。
                  </>
                )}
                {dcFn === 'zetaN' && (
                  <>
                    <strong>重要（有限和に極はない）：</strong>
                    有限和 <MathInline tex="\zeta_N(s) = \sum_{n=1}^{N} n^{-s}" /> は整関数の有限和なので{' '}
                    <MathInline tex="\mathbb{C}" /> 全平面で正則な<strong>整関数</strong>であり、
                    <MathInline tex="s = 1" /> にも極を持ちません（有限値 <MathInline tex="H_N = \sum_{n=1}^{N} 1/n" /> をとります）。
                    部分和の極限 <MathInline tex="\lim_{N \to \infty} \zeta_N(s)" /> は{' '}
                    <MathInline tex="\operatorname{Re}(s) > 1" /> のみで <MathInline tex="\zeta(s)" /> を与え、
                    その正則関数を解析接続して初めて <MathInline tex="s = 1" /> の極が見えます。
                  </>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      <p className="cpf-disclaimer">
        ※ 本図解が表示する有限部分和・解析接続値の数値近似（オイラー・マクローリン公式：補正の分割点はスライダーの項数{' '}
        <MathInline tex="N" /> とは別の固定値 <MathInline tex="40" />、ベルヌーイ数 <MathInline tex="B_{16}" /> まで）・色分け描画は直感的理解のための数値実験であり、厳密な数学的証明を代替しません。
        複素対数の枝と複素べきの性質は本文の定理 6.4 および命題 6.3 に、
        <MathInline tex="\zeta(s)" /> の解析接続の厳密な証明は後の章に拠ります。
      </p>
    </section>
  );
}
