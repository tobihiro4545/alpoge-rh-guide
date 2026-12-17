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
import './GammaPolesFigure.css';

/* ============================================================================
 * 型定義・定数（検算可能な純関数群）
 * ============================================================================ */

interface Point2D {
  x: number;
  y: number;
}

interface ExitMarker {
  x: number;
  side: 'top' | 'bottom';
}

interface PlotDims {
  W: number;
  H: number;
  padL: number;
  padR: number;
  padT: number;
  padB: number;
  tickFs: number;
  labelFs: number;
}

interface PresetItem {
  id: string;
  label: string;
  x: number;
}

export interface ProbeEvaluation {
  x: number;
  nearestPoleN: number;
  offsetH: number;
  isAtPole: boolean;
  isPositiveInt: boolean;
  posIntK: number | null;
  gammaVal: number | null;
  invGammaVal: number;
  isGammaClipped: boolean;
  isInvClipped: boolean;
  productVal: number | null;
  residueExact: number;
  residueGap: number | null;
  invSlopeAtPoleExact: number;
}

export const X_MIN = -4.5;
export const X_MAX = 4.5;
export const GAMMA_Y_MIN = -6;
export const GAMMA_Y_MAX = 6;
export const INV_Y_MIN = -5;
export const INV_Y_MAX = 5;
export const DEFAULT_X = -0.25;

const X_STEP = 0.001;
const POLE_TOL = 1e-12;

const POLE_NS = [0, 1, 2, 3, 4] as const;
const FACTORIALS = [1, 1, 2, 6, 24, 120] as const;
const RESIDUE_TEX: readonly string[] = ['1', '-1', '\\frac{1}{2}', '-\\frac{1}{6}', '\\frac{1}{24}'];
const OFFSET_STEPS = [-0.1, -0.01, -0.001, 0, 0.001, 0.01, 0.1] as const;
const FACTORIAL_POINTS: readonly { x: number; y: number }[] = [
  { x: 1, y: 1 },
  { x: 2, y: 1 },
  { x: 3, y: 2 },
  { x: 4, y: 6 }
];

const GAMMA_BRANCH_INTERVALS: readonly (readonly [number, number])[] = [
  [-4.5, -4],
  [-4, -3],
  [-3, -2],
  [-2, -1],
  [-1, 0],
  [0, 4.5]
];

const POLE_APPROACH_DELTAS: readonly number[] = [
  1e-4, 3e-4, 8e-4, 2e-3, 5e-3, 0.01, 0.02, 0.035, 0.055, 0.08
];

const PRESETS: readonly PresetItem[] = [
  { id: 'default', label: '基本（x = −0.25）', x: DEFAULT_X },
  { id: 'pole-0', label: '極 x = 0（未定義 / 0）', x: 0 },
  { id: 'near-1', label: '極 −1 左（x = −1.01）', x: -1.01 },
  { id: 'near-2', label: '極 −2 近傍（x = −2.005）', x: -2.005 },
  { id: 'half', label: '半整数 x = 0.5（√π）', x: 0.5 },
  { id: 'fact-4', label: '階乗点 x = 4（3! = 6）', x: 4 }
];

/** Lanczos 近似係数（g = 7、9 係数、Re(z) >= 0.5 向け） */
const LANCZOS_G = 7;
const LANCZOS_COEFFS: readonly number[] = [
  0.99999999999980993,
  676.5203681218851,
  -1259.1392167224028,
  771.32342877765313,
  -176.61502916214059,
  12.507343278686905,
  -0.13857109526572012,
  9.9843695780195716e-6,
  1.5056327351493116e-7
];
const SQRT_TWO_PI = Math.sqrt(2 * Math.PI);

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

function snapX(v: number, step = X_STEP): number {
  const safe = Number.isFinite(v) ? clamp(v, X_MIN, X_MAX) : DEFAULT_X;
  const snapped = Math.round(safe / step) * step;
  const clamped = clamp(Number(snapped.toFixed(3)), X_MIN, X_MAX);
  return Math.abs(clamped) < 1e-12 ? 0 : clamped;
}

export function isNonPositiveInteger(x: number): boolean {
  if (!Number.isFinite(x) || x > POLE_TOL) return false;
  const rounded = Math.round(x);
  return rounded <= 0 && Math.abs(x - rounded) < POLE_TOL;
}

function gammaPositiveLanczos(u: number): number {
  const z = u - 1;
  let sum = LANCZOS_COEFFS[0];
  for (let k = 1; k < LANCZOS_COEFFS.length; k += 1) {
    sum += LANCZOS_COEFFS[k] / (z + k);
  }
  const t = z + LANCZOS_G + 0.5;
  return SQRT_TWO_PI * Math.pow(t, z + 0.5) * Math.exp(-t) * sum;
}

/**
 * 実変数 x に対する Γ(x) の評価。
 * 非正整数では未定義（null）、x < 0.5 では漸化式 Γ(x) = Γ(x + 1)/x で正側へ移してから Lanczos 近似を適用する。
 */
export function gammaReal(x: number): number | null {
  if (!Number.isFinite(x) || isNonPositiveInteger(x)) return null;
  const nearestInt = Math.round(x);
  if (nearestInt >= 1 && nearestInt <= 5 && Math.abs(x - nearestInt) < POLE_TOL) {
    return FACTORIALS[nearestInt - 1];
  }
  if (x >= 0.5) {
    return gammaPositiveLanczos(x);
  }
  const shift = Math.ceil(0.5 - x);
  let denom = 1;
  for (let j = 0; j < shift; j += 1) {
    denom *= x + j;
  }
  if (Math.abs(denom) < 1e-15) return null;
  return gammaPositiveLanczos(x + shift) / denom;
}

/**
 * 実変数 x に対する 1/Γ(x) の評価。
 * 非正整数では厳密に 0 を返し、x < 0.5 では漸化式の逆数形 ∏(x + j) / Γ(x + m) で安定に評価する。
 */
export function invGammaReal(x: number): number {
  if (!Number.isFinite(x)) return Number.NaN;
  if (isNonPositiveInteger(x)) return 0;
  const nearestInt = Math.round(x);
  if (nearestInt >= 1 && nearestInt <= 5 && Math.abs(x - nearestInt) < POLE_TOL) {
    return 1 / FACTORIALS[nearestInt - 1];
  }
  if (x >= 0.5) {
    return 1 / gammaPositiveLanczos(x);
  }
  const shift = Math.ceil(0.5 - x);
  let numer = 1;
  for (let j = 0; j < shift; j += 1) {
    numer *= x + j;
  }
  return numer / gammaPositiveLanczos(x + shift);
}

/** 1 位の極 s = -n における厳密留数 (-1)^n / n! */
export function poleResidueExact(n: number): number {
  const idx = clamp(Math.round(n), 0, 4);
  return (idx % 2 === 0 ? 1 : -1) / FACTORIALS[idx];
}

/**
 * 積 (x + n)Γ(x) の評価。
 * 極（非正整数）では直接代入が未定義のため null を返す。
 * 極近傍では漸化式で因子 (x + n) を約分した Γ(x + n + 1) / ∏_{j=0}^{n-1}(x + j) を用いて桁落ちを抑える。
 */
export function evalPoleProduct(x: number, n: number): number | null {
  if (!Number.isFinite(x) || isNonPositiveInteger(x)) return null;
  const idx = clamp(Math.round(n), 0, 4);
  if (x + idx + 1 >= 0.5) {
    const shiftedGamma = gammaReal(x + idx + 1);
    if (shiftedGamma === null) return null;
    let denom = 1;
    for (let j = 0; j < idx; j += 1) {
      denom *= x + j;
    }
    if (Math.abs(denom) < 1e-15) return null;
    return shiftedGamma / denom;
  }
  const g = gammaReal(x);
  return g !== null ? (x + idx) * g : null;
}

export function evaluateProbe(rawX: number): ProbeEvaluation {
  const x = snapX(rawX);
  const nearestPoleN = x <= 0.5 ? clamp(Math.round(-x), 0, 4) : 0;
  const rawH = x + nearestPoleN;
  const offsetH = Math.abs(rawH) < POLE_TOL ? 0 : Number(rawH.toFixed(6));
  const isAtPole = isNonPositiveInteger(x);

  const roundedPos = Math.round(x);
  const isPositiveInt = roundedPos >= 1 && roundedPos <= 4 && Math.abs(x - roundedPos) < POLE_TOL;
  const posIntK = isPositiveInt ? roundedPos : null;

  const gammaVal = gammaReal(x);
  const invGammaVal = invGammaReal(x);
  const isGammaClipped =
    gammaVal !== null && (gammaVal > GAMMA_Y_MAX || gammaVal < GAMMA_Y_MIN);
  const isInvClipped = invGammaVal > INV_Y_MAX || invGammaVal < INV_Y_MIN;

  const productVal = evalPoleProduct(x, nearestPoleN);
  const residueExact = poleResidueExact(nearestPoleN);
  const residueGap = productVal !== null ? Math.abs(productVal - residueExact) : null;
  const invSlopeAtPoleExact = (nearestPoleN % 2 === 0 ? 1 : -1) * FACTORIALS[nearestPoleN];

  return {
    x,
    nearestPoleN,
    offsetH,
    isAtPole,
    isPositiveInt,
    posIntK,
    gammaVal,
    invGammaVal,
    isGammaClipped,
    isInvClipped,
    productVal,
    residueExact,
    residueGap,
    invSlopeAtPoleExact
  };
}

/* ============================================================================
 * フォーマット・サンプリング・厳密クリッピング
 * ============================================================================ */

function formatAxisTick(v: number): string {
  if (Math.abs(v) < 1e-9) return '0';
  const sign = v < 0 ? '−' : '';
  const av = Math.abs(v);
  if (Math.abs(av - Math.round(av)) < 1e-6) return `${sign}${Math.round(av)}`;
  return `${sign}${av.toFixed(1)}`;
}

function formatXShort(x: number): string {
  if (Math.abs(x) < 1e-12) return '0';
  const sign = x < 0 ? '−' : '';
  const ax = Math.abs(x);
  const s = ax.toFixed(3).replace(/\.?0+$/, '');
  return `${sign}${s}`;
}

function formatSignedOffset(h: number): string {
  if (Math.abs(h) < 1e-12) return '0';
  const sign = h > 0 ? '+' : '−';
  const ah = Math.abs(h);
  const s = ah.toFixed(3).replace(/\.?0+$/, '');
  return `${sign}${s}`;
}

function formatValue(val: number, digits = 5): string {
  if (!Number.isFinite(val)) return '—';
  const av = Math.abs(val);
  if (av === 0) return '0';
  const sign = val < 0 ? '−' : '';
  if (av >= 1e5 || (av > 0 && av < 1e-4)) {
    const exp = Math.floor(Math.log10(av));
    const mant = (av / Math.pow(10, exp)).toFixed(2);
    return `${sign}${mant} × 10${toSuperscript(exp)}`;
  }
  return `${sign}${av.toFixed(digits)}`;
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

function buildGammaBranchPolylines(): Point2D[][] {
  const branches: Point2D[][] = [];

  for (const [a, b] of GAMMA_BRANCH_INTERVALS) {
    const leftIsPole = isNonPositiveInteger(a);
    const rightIsPole = isNonPositiveInteger(b);
    const xs: number[] = [];

    if (leftIsPole) {
      for (const d of POLE_APPROACH_DELTAS) {
        if (a + d < b - 1e-4) xs.push(a + d);
      }
    } else {
      xs.push(a);
    }

    const innerStart = leftIsPole ? a + 0.08 : a;
    const innerEnd = rightIsPole ? b - 0.08 : b;
    const span = innerEnd - innerStart;
    if (span > 0) {
      const steps = Math.max(16, Math.round(span / 0.02));
      for (let i = 0; i <= steps; i += 1) {
        xs.push(innerStart + (span * i) / steps);
      }
    }

    if (rightIsPole) {
      for (const d of POLE_APPROACH_DELTAS) {
        if (b - d > a + 1e-4) xs.push(b - d);
      }
    } else {
      xs.push(b);
    }

    xs.sort((u, v) => u - v);
    const pts: Point2D[] = [];
    for (let i = 0; i < xs.length; i += 1) {
      if (i > 0 && xs[i] - xs[i - 1] < 1e-7) continue;
      const g = gammaReal(xs[i]);
      if (g !== null && Number.isFinite(g)) {
        pts.push({ x: xs[i], y: g });
      }
    }
    if (pts.length >= 2) {
      branches.push(pts);
    }
  }

  return branches;
}

function buildInvGammaPolyline(): Point2D[] {
  const xs: number[] = [];
  const totalSteps = 540;
  for (let i = 0; i <= totalSteps; i += 1) {
    xs.push(X_MIN + ((X_MAX - X_MIN) * i) / totalSteps);
  }
  for (let k = -4; k <= 4; k += 1) {
    xs.push(k);
  }
  xs.sort((u, v) => u - v);

  const pts: Point2D[] = [];
  for (let i = 0; i < xs.length; i += 1) {
    if (i > 0 && xs[i] - xs[i - 1] < 1e-7) continue;
    const y = invGammaReal(xs[i]);
    if (Number.isFinite(y)) {
      pts.push({ x: xs[i], y });
    }
  }
  return pts;
}

/** 曲線枝列（静的に 1 回のみ算出） */
const STATIC_GAMMA_BRANCHES: readonly (readonly Point2D[])[] = buildGammaBranchPolylines();
const STATIC_INV_BRANCHES: readonly (readonly Point2D[])[] = [buildInvGammaPolyline()];

function buildClippedPaths(
  branches: readonly (readonly Point2D[])[],
  yMin: number,
  yMax: number,
  mapX: (x: number) => number,
  mapY: (y: number) => number
): { pathD: string; exits: ExitMarker[] } {
  const cmds: string[] = [];
  const rawExits: ExitMarker[] = [];

  for (const pts of branches) {
    let penDown = false;
    let lastX = Number.NaN;
    let lastY = Number.NaN;

    for (let i = 0; i < pts.length - 1; i += 1) {
      const p0 = pts[i];
      const p1 = pts[i + 1];

      const p0OutTop = p0.y > yMax;
      const p0OutBot = p0.y < yMin;
      const p1OutTop = p1.y > yMax;
      const p1OutBot = p1.y < yMin;

      const seg = clipSegmentToBox(p0, p1, X_MIN, X_MAX, yMin, yMax);
      if (!seg) {
        penDown = false;
        continue;
      }

      const [c0, c1] = seg;
      if (p0OutTop && !p1OutTop) rawExits.push({ x: c0.x, side: 'top' });
      if (p0OutBot && !p1OutBot) rawExits.push({ x: c0.x, side: 'bottom' });
      if (!p0OutTop && p1OutTop) rawExits.push({ x: c1.x, side: 'top' });
      if (!p0OutBot && p1OutBot) rawExits.push({ x: c1.x, side: 'bottom' });

      const sx0 = mapX(c0.x);
      const sy0 = mapY(c0.y);
      const sx1 = mapX(c1.x);
      const sy1 = mapY(c1.y);

      const continuous =
        penDown && Math.hypot(sx0 - lastX, sy0 - lastY) < 0.75;
      if (!continuous) {
        cmds.push(`M ${sx0.toFixed(2)} ${sy0.toFixed(2)}`);
      }
      cmds.push(`L ${sx1.toFixed(2)} ${sy1.toFixed(2)}`);
      penDown = true;
      lastX = sx1;
      lastY = sy1;
    }
  }

  // 近接する同側クリップ端マーカーを間引く
  const exits: ExitMarker[] = [];
  for (const cand of rawExits) {
    const cx = mapX(cand.x);
    const duplicate = exits.some(
      (ex) => ex.side === cand.side && Math.abs(mapX(ex.x) - cx) < 9
    );
    if (!duplicate) {
      exits.push(cand);
    }
  }

  return { pathD: cmds.join(' '), exits };
}

function getPlotDims(isCompact: boolean): PlotDims {
  if (isCompact) {
    return {
      W: 310,
      H: 226,
      padL: 42,
      padR: 14,
      padT: 16,
      padB: 32,
      tickFs: 11,
      labelFs: 11.5
    };
  }
  return {
    W: 410,
    H: 256,
    padL: 46,
    padR: 16,
    padT: 16,
    padB: 34,
    tickFs: 11.5,
    labelFs: 12
  };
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
 * メインコンポーネント
 * ============================================================================ */

export function GammaPolesFigure() {
  const uid = useId();
  const leftWrapRef = useRef<HTMLDivElement>(null);
  const rightWrapRef = useRef<HTMLDivElement>(null);
  const leftSvgRef = useRef<SVGSVGElement>(null);
  const rightSvgRef = useRef<SVGSVGElement>(null);
  const draggingRef = useRef<'left' | 'right' | null>(null);

  const leftWidth = useElementWidth(leftWrapRef, 380);
  const rightWidth = useElementWidth(rightWrapRef, 380);
  const isLeftCompact = leftWidth < 360;
  const isRightCompact = rightWidth < 360;

  const [x, setX] = useState<number>(DEFAULT_X);

  const evalData = useMemo(() => evaluateProbe(x), [x]);

  const leftChart = useMemo(() => {
    const dims = getPlotDims(isLeftCompact);
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;
    const mapX = (xv: number) => dims.padL + ((xv - X_MIN) / (X_MAX - X_MIN)) * plotW;
    const mapY = (yv: number) =>
      dims.padT + ((GAMMA_Y_MAX - yv) / (GAMMA_Y_MAX - GAMMA_Y_MIN)) * plotH;

    const xTicks = filterSpacedTicks(
      [-4, -3, -2, -1, 0, 1, 2, 3, 4],
      mapX,
      isLeftCompact ? 24 : 30,
      dims.padL + 6,
      dims.padL + plotW - 6
    );
    const yTicks = isLeftCompact ? [-6, -3, 0, 3, 6] : [-6, -4, -2, 0, 2, 4, 6];
    const { pathD, exits } = buildClippedPaths(
      STATIC_GAMMA_BRANCHES,
      GAMMA_Y_MIN,
      GAMMA_Y_MAX,
      mapX,
      mapY
    );

    return { dims, plotW, plotH, mapX, mapY, xTicks, yTicks, pathD, exits };
  }, [isLeftCompact]);

  const rightChart = useMemo(() => {
    const dims = getPlotDims(isRightCompact);
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;
    const mapX = (xv: number) => dims.padL + ((xv - X_MIN) / (X_MAX - X_MIN)) * plotW;
    const mapY = (yv: number) =>
      dims.padT + ((INV_Y_MAX - yv) / (INV_Y_MAX - INV_Y_MIN)) * plotH;

    const xTicks = filterSpacedTicks(
      [-4, -3, -2, -1, 0, 1, 2, 3, 4],
      mapX,
      isRightCompact ? 24 : 30,
      dims.padL + 6,
      dims.padL + plotW - 6
    );
    const yTicks = [-4, -2, 0, 2, 4];
    const { pathD, exits } = buildClippedPaths(
      STATIC_INV_BRANCHES,
      INV_Y_MIN,
      INV_Y_MAX,
      mapX,
      mapY
    );

    return { dims, plotW, plotH, mapX, mapY, xTicks, yTicks, pathD, exits };
  }, [isRightCompact]);

  const updateFromClientX = useCallback(
    (side: 'left' | 'right', clientX: number) => {
      const svg = side === 'left' ? leftSvgRef.current : rightSvgRef.current;
      const chart = side === 'left' ? leftChart : rightChart;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0) return;
      const vx = ((clientX - rect.left) / rect.width) * chart.dims.W;
      const frac = (vx - chart.dims.padL) / chart.plotW;
      const worldX = X_MIN + frac * (X_MAX - X_MIN);
      setX(snapX(worldX, 0.01));
    },
    [leftChart, rightChart]
  );

  const handleSvgPointerDown = useCallback(
    (side: 'left' | 'right') => (e: ReactPointerEvent<SVGSVGElement>) => {
      draggingRef.current = side;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateFromClientX(side, e.clientX);
    },
    [updateFromClientX]
  );

  const handleSvgPointerMove = useCallback(
    (side: 'left' | 'right') => (e: ReactPointerEvent<SVGSVGElement>) => {
      if (draggingRef.current !== side) return;
      updateFromClientX(side, e.clientX);
    },
    [updateFromClientX]
  );

  const handleSvgPointerUp = useCallback((e: ReactPointerEvent<SVGSVGElement>) => {
    draggingRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  const handleSvgKeyDown = useCallback((e: ReactKeyboardEvent<SVGSVGElement>) => {
    const step = e.shiftKey ? 0.01 : 0.05;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setX((prev) => snapX(prev + step, 0.001));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setX((prev) => snapX(prev - step, 0.001));
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      setX((prev) => snapX(prev + 0.5, 0.001));
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      setX((prev) => snapX(prev - 0.5, 0.001));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setX(X_MIN);
    } else if (e.key === 'End') {
      e.preventDefault();
      setX(X_MAX);
    }
  }, []);

  const handleReset = useCallback(() => {
    setX(DEFAULT_X);
  }, []);

  const leftClipId = `${uid}-gamma-clip`;
  const rightClipId = `${uid}-inv-clip`;

  const leftProbePxX = leftChart.mapX(evalData.x);
  const rightProbePxX = rightChart.mapX(evalData.x);

  const gammaDotY: number | null =
    evalData.gammaVal !== null && !evalData.isGammaClipped
      ? leftChart.mapY(evalData.gammaVal)
      : null;
  const gammaClippedSide: 'top' | 'bottom' | null =
    evalData.gammaVal !== null && evalData.isGammaClipped
      ? evalData.gammaVal > GAMMA_Y_MAX
        ? 'top'
        : 'bottom'
      : null;

  const invDotY: number | null = !evalData.isInvClipped
    ? rightChart.mapY(evalData.invGammaVal)
    : null;
  const invClippedSide: 'top' | 'bottom' | null = evalData.isInvClipped
    ? evalData.invGammaVal > INV_Y_MAX
      ? 'top'
      : 'bottom'
    : null;

  const poleN = evalData.nearestPoleN;
  const residueTex = RESIDUE_TEX[poleN];
  const productExprTex = poleN === 0 ? 'x\\Gamma(x)' : `(x + ${poleN})\\Gamma(x)`;
  const poleXText = poleN === 0 ? '0' : `−${poleN}`;
  const poleXTex = poleN === 0 ? '0' : `-${poleN}`;

  const statusTone = evalData.isAtPole
    ? 'is-warn'
    : evalData.isGammaClipped || evalData.isInvClipped
      ? 'is-amber'
      : evalData.isPositiveInt
        ? 'is-ok'
        : 'is-info';

  const statusLabel = evalData.isAtPole
    ? `極 x = ${poleXText}（Γ 未定義・1/Γ = 0 厳密）`
    : evalData.isPositiveInt && evalData.posIntK !== null
      ? `階乗点 x = ${evalData.posIntK}（Γ(${evalData.posIntK}) = ${evalData.posIntK - 1}! 厳密）`
      : evalData.isGammaClipped && evalData.isInvClipped
        ? '両グラフ表示枠外（クリップ中）'
        : evalData.isGammaClipped
          ? 'Γ(x) が表示枠外（|y| > 6）'
          : evalData.isInvClipped
            ? '1/Γ(x) が表示枠外（|y| > 5）'
            : `通常点 x = ${formatXShort(evalData.x)}（枠内）`;

  return (
    <section
      className="gpf-fig"
      aria-label="対話型図解 12.1：実軸上のガンマ関数と逆数 1/Γ(x) の極・零点構造"
    >
      <div className="gpf-head">
        <h4 className="gpf-title">
          対話型図解 12.1：実軸上のガンマ関数と逆数 <MathInline tex="1/\Gamma(x)" /> の極・零点構造
        </h4>
        <p className="gpf-sub">
          実区間 <MathInline tex="x \in [-4.5, 4.5]" /> 上で <MathInline tex="\Gamma(x)" />（縦軸{' '}
          <MathInline tex="[-6, 6]" /> 固定）と逆数 <MathInline tex="1/\Gamma(x)" />（極の位置では{' '}
          <MathInline tex="0" /> と補完した正則延長値、縦軸 <MathInline tex="[-5, 5]" /> 固定）を比較します。
          スライダーや各極ボタンで <MathInline tex="x = -n\ (n = 0, 1, 2, 3, 4)" /> の周囲を動かし、極で{' '}
          <MathInline tex="\Gamma(x)" /> が発散して未定義となる一方、<MathInline tex="1/\Gamma(x)" /> は厳密に{' '}
          <MathInline tex="0" /> を滑らかに横切ること、そして近くの積 <MathInline tex="(x + n)\Gamma(x)" /> が留数{' '}
          <MathInline tex="(-1)^n / n!" /> へ近づく様子を観察してください。
        </p>
      </div>

      {/* 上部プリセット・状態バー */}
      <div className="gpf-toolbar">
        <div className="gpf-toolbar-top">
          <span className="gpf-toolbar-label">すぐ試せる代表点</span>
          <div className="gpf-toolbar-actions">
            <span className={`gpf-status-pill ${statusTone}`}>{statusLabel}</span>
            <button
              type="button"
              className="gpf-chip-btn is-reset"
              onClick={handleReset}
            >
              初期値へ戻す
            </button>
          </div>
        </div>
        <div className="gpf-btn-row" role="group" aria-label="代表点のプリセット">
          {PRESETS.map((preset) => {
            const active = Math.abs(evalData.x - preset.x) < 1e-9;
            return (
              <button
                key={preset.id}
                type="button"
                className={`gpf-chip-btn${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => setX(preset.x)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 上段 2 パネル（左：Γ(x) / 右：1/Γ(x)） */}
      <div className="gpf-panels-grid">
        {/* 左パネル：Γ(x) */}
        <div className="gpf-plot-card">
          <div className="gpf-plot-head">
            <span className="gpf-plot-heading">
              <MathInline tex="y = \Gamma(x)" />（縦軸 <MathInline tex="[-6, 6]" /> クリップ）
            </span>
            <span className="gpf-plot-note">ドラッグ／矢印キーで x を移動</span>
          </div>

          <div ref={leftWrapRef} className="gpf-svg-wrap">
            <svg
              ref={leftSvgRef}
              className="gpf-svg"
              viewBox={`0 0 ${leftChart.dims.W} ${leftChart.dims.H}`}
              tabIndex={0}
              role="application"
              aria-label={`実軸区間 [-4.5, 4.5]、縦軸 [-6, 6] 固定のガンマ関数 Γ(x) のグラフ。現在点 x = ${formatXShort(evalData.x)}、${evalData.gammaVal === null ? 'Γ(x) は 1 位の極のため未定義' : `Γ(x) ≈ ${formatValue(evalData.gammaVal, 4)}` }。ドラッグまたは矢印キー（Shift併用で 0.01 微調整、PageUp・PageDown、Home・End）で x を操作できます。`}
              onPointerDown={handleSvgPointerDown('left')}
              onPointerMove={handleSvgPointerMove('left')}
              onPointerUp={handleSvgPointerUp}
              onPointerCancel={handleSvgPointerUp}
              onKeyDown={handleSvgKeyDown}
            >
              <defs>
                <clipPath id={leftClipId}>
                  <rect
                    x={leftChart.dims.padL}
                    y={leftChart.dims.padT}
                    width={leftChart.plotW}
                    height={leftChart.plotH}
                  />
                </clipPath>
              </defs>

              <rect
                x={leftChart.dims.padL}
                y={leftChart.dims.padT}
                width={leftChart.plotW}
                height={leftChart.plotH}
                fill="var(--bg-sub)"
              />

              {/* Y 目盛り */}
              {leftChart.yTicks.map((yv) => {
                const py = leftChart.mapY(yv);
                const isAxis = yv === 0;
                return (
                  <g key={`gy-${yv}`}>
                    <line
                      x1={leftChart.dims.padL}
                      y1={py}
                      x2={leftChart.dims.padL + leftChart.plotW}
                      y2={py}
                      stroke={isAxis ? 'var(--gpf-axis)' : 'var(--gpf-grid)'}
                      strokeWidth={isAxis ? '1.3' : '1'}
                    />
                    <text
                      x={leftChart.dims.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={leftChart.dims.tickFs}
                      className="gpf-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(yv)}
                    </text>
                  </g>
                );
              })}

              {/* X 目盛り */}
              {leftChart.xTicks.map((xv) => {
                const px = leftChart.mapX(xv);
                const isAxis = xv === 0;
                return (
                  <g key={`gx-${xv}`}>
                    <line
                      x1={px}
                      y1={leftChart.dims.padT}
                      x2={px}
                      y2={leftChart.dims.padT + leftChart.plotH}
                      stroke={isAxis ? 'var(--gpf-axis)' : 'var(--gpf-grid)'}
                      strokeWidth={isAxis ? '1.2' : '1'}
                    />
                    <text
                      x={px}
                      y={leftChart.dims.padT + leftChart.plotH + 17}
                      textAnchor="middle"
                      fontSize={leftChart.dims.tickFs}
                      className="gpf-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(xv)}
                    </text>
                  </g>
                );
              })}

              {/* クリップ領域内：漸近線・枝ごとの Γ(x)・極 ×・正整数点・現在点 */}
              <g clipPath={`url(#${leftClipId})`}>
                {/* 極 x = 0, -1, -2, -3, -4 の垂直漸近線 */}
                {POLE_NS.map((n) => {
                  const px = leftChart.mapX(-n);
                  const isTarget = n === poleN && evalData.x <= 0.5;
                  return (
                    <line
                      key={`pole-line-${n}`}
                      x1={px}
                      y1={leftChart.dims.padT}
                      x2={px}
                      y2={leftChart.dims.padT + leftChart.plotH}
                      stroke="var(--gpf-pole-line)"
                      strokeWidth={isTarget ? '1.6' : '1.15'}
                      strokeDasharray="4,3"
                    />
                  );
                })}

                {/* 各開区間ごとに分割された Γ(x) の曲線（極を跨がない） */}
                <path
                  d={leftChart.pathD}
                  fill="none"
                  stroke="var(--gpf-gamma)"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />

                {/* 正整数点 (k, (k-1)!) の補助点 */}
                {FACTORIAL_POINTS.map((pt) => (
                  <circle
                    key={`fact-${pt.x}`}
                    cx={leftChart.mapX(pt.x)}
                    cy={leftChart.mapY(pt.y)}
                    r="3.2"
                    fill="var(--bg-main)"
                    stroke="var(--gpf-fact)"
                    strokeWidth="1.6"
                  />
                ))}

                {/* 極マーカー（y = 0 上の ×） */}
                {POLE_NS.map((n) => {
                  const px = leftChart.mapX(-n);
                  const py = leftChart.mapY(0);
                  const isActivePole = evalData.isAtPole && n === poleN;
                  return (
                    <g key={`pole-x-${n}`}>
                      {isActivePole && (
                        <circle
                          cx={px}
                          cy={py}
                          r="9"
                          fill="var(--gpf-pole-halo)"
                          stroke="var(--gpf-pole)"
                          strokeWidth="1.4"
                        />
                      )}
                      <line
                        x1={px - 4.2}
                        y1={py - 4.2}
                        x2={px + 4.2}
                        y2={py + 4.2}
                        stroke="var(--gpf-pole)"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                      <line
                        x1={px - 4.2}
                        y1={py + 4.2}
                        x2={px + 4.2}
                        y2={py - 4.2}
                        stroke="var(--gpf-pole)"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                    </g>
                  );
                })}

                {/* 現在点 x の垂直ガイド */}
                <line
                  x1={leftProbePxX}
                  y1={leftChart.dims.padT}
                  x2={leftProbePxX}
                  y2={leftChart.dims.padT + leftChart.plotH}
                  stroke="var(--gpf-probe)"
                  strokeWidth="1.3"
                  strokeDasharray="3,3"
                  opacity="0.85"
                />

                {/* 現在点マーカー（枠内かつ極でないとき） */}
                {gammaDotY !== null && (
                  <circle
                    cx={leftProbePxX}
                    cy={gammaDotY}
                    r="5.2"
                    fill="var(--gpf-probe)"
                    stroke="var(--bg-main)"
                    strokeWidth="1.8"
                  />
                )}
              </g>

              {/* クリップ境界の ▲ / ▼ マーカー */}
              {leftChart.exits.map((ex, idx) => {
                const px = leftChart.mapX(ex.x);
                const isTop = ex.side === 'top';
                const tipY = isTop
                  ? leftChart.dims.padT + 2
                  : leftChart.dims.padT + leftChart.plotH - 2;
                const baseY = isTop
                  ? leftChart.dims.padT + 8.5
                  : leftChart.dims.padT + leftChart.plotH - 8.5;
                return (
                  <polygon
                    key={`gex-${idx}`}
                    points={`${px.toFixed(2)},${tipY.toFixed(2)} ${(px - 3.8).toFixed(2)},${baseY.toFixed(2)} ${(px + 3.8).toFixed(2)},${baseY.toFixed(2)}`}
                    fill="var(--gpf-gamma)"
                    opacity="0.86"
                  />
                );
              })}

              {/* 現在点 Γ(x) が枠外のときの強調矢印 */}
              {gammaClippedSide !== null && (
                <polygon
                  points={
                    gammaClippedSide === 'top'
                      ? `${leftProbePxX.toFixed(2)},${(leftChart.dims.padT - 1).toFixed(2)} ${(leftProbePxX - 5.2).toFixed(2)},${(leftChart.dims.padT + 8.5).toFixed(2)} ${(leftProbePxX + 5.2).toFixed(2)},${(leftChart.dims.padT + 8.5).toFixed(2)}`
                      : `${leftProbePxX.toFixed(2)},${(leftChart.dims.padT + leftChart.plotH + 1).toFixed(2)} ${(leftProbePxX - 5.2).toFixed(2)},${(leftChart.dims.padT + leftChart.plotH - 8.5).toFixed(2)} ${(leftProbePxX + 5.2).toFixed(2)},${(leftChart.dims.padT + leftChart.plotH - 8.5).toFixed(2)}`
                  }
                  fill="var(--gpf-probe)"
                  stroke="var(--bg-main)"
                  strokeWidth="1.2"
                />
              )}

              {/* 外枠・軸ラベル */}
              <rect
                x={leftChart.dims.padL}
                y={leftChart.dims.padT}
                width={leftChart.plotW}
                height={leftChart.plotH}
                fill="none"
                stroke="var(--text-sub)"
                strokeWidth="1.1"
              />
              <text
                x={leftChart.dims.padL + leftChart.plotW * 0.5}
                y={leftChart.dims.H - 5}
                textAnchor="middle"
                fontSize={leftChart.dims.labelFs}
                className="gpf-svg-math-it"
                fill="var(--text-sub)"
              >
                x
              </text>
              <text
                x={12}
                y={leftChart.dims.padT + leftChart.plotH * 0.5}
                textAnchor="middle"
                fontSize={leftChart.dims.labelFs}
                className="gpf-svg-math"
                fill="var(--text-sub)"
                transform={`rotate(-90 12 ${leftChart.dims.padT + leftChart.plotH * 0.5})`}
              >
                Γ(x)
              </text>
            </svg>
          </div>

          <p className="gpf-clip-note">
            縦軸は <MathInline tex="[-6, 6]" /> でクリップ（▲・▼ は枠外への逸脱端）。各極{' '}
            <MathInline tex="x = -n" /> の左右は別々の枝として描き、極をまたぐ線は結んでいません。
          </p>

          <div className="gpf-legend" aria-label="Γ(x) グラフの凡例">
            <span className="gpf-legend-item">
              <span className="gpf-swatch-line" style={{ backgroundColor: 'var(--gpf-gamma)' }} aria-hidden="true" />
              <span><MathInline tex="\Gamma(x)" />（枝別描画）</span>
            </span>
            <span className="gpf-legend-item">
              <span className="gpf-swatch-pole" aria-hidden="true">×</span>
              <span>1 位の極（未定義）</span>
            </span>
            <span className="gpf-legend-item">
              <span className="gpf-swatch-dashed" style={{ color: 'var(--gpf-pole)' }} aria-hidden="true" />
              <span>漸近線 <MathInline tex="x = -n" /></span>
            </span>
            <span className="gpf-legend-item">
              <span className="gpf-swatch-tri" style={{ color: 'var(--gpf-gamma)' }} aria-hidden="true">▲</span>
              <span><MathInline tex="\lvert \Gamma(x)\rvert > 6" /> クリップ</span>
            </span>
          </div>
        </div>

        {/* 右パネル：1/Γ(x) */}
        <div className="gpf-plot-card">
          <div className="gpf-plot-head">
            <span className="gpf-plot-heading">
              <MathInline tex="y = 1/\Gamma(x)" />（縦軸 <MathInline tex="[-5, 5]" /> クリップ）
            </span>
            <span className="gpf-plot-note">ドラッグ／矢印キーで連動移動</span>
          </div>

          <div ref={rightWrapRef} className="gpf-svg-wrap">
            <svg
              ref={rightSvgRef}
              className="gpf-svg"
              viewBox={`0 0 ${rightChart.dims.W} ${rightChart.dims.H}`}
              tabIndex={0}
              role="application"
              aria-label={`実軸区間 [-4.5, 4.5]、縦軸 [-5, 5] 固定の逆数 1/Γ(x) のグラフ。現在点 x = ${formatXShort(evalData.x)}、${evalData.isAtPole ? '1/Γ(x) = 0（厳密な零点）' : `1/Γ(x) ≈ ${formatValue(evalData.invGammaVal, 4)}` }。ドラッグまたは矢印キーで x を操作できます。`}
              onPointerDown={handleSvgPointerDown('right')}
              onPointerMove={handleSvgPointerMove('right')}
              onPointerUp={handleSvgPointerUp}
              onPointerCancel={handleSvgPointerUp}
              onKeyDown={handleSvgKeyDown}
            >
              <defs>
                <clipPath id={rightClipId}>
                  <rect
                    x={rightChart.dims.padL}
                    y={rightChart.dims.padT}
                    width={rightChart.plotW}
                    height={rightChart.plotH}
                  />
                </clipPath>
              </defs>

              <rect
                x={rightChart.dims.padL}
                y={rightChart.dims.padT}
                width={rightChart.plotW}
                height={rightChart.plotH}
                fill="var(--bg-sub)"
              />

              {/* Y 目盛り */}
              {rightChart.yTicks.map((yv) => {
                const py = rightChart.mapY(yv);
                const isAxis = yv === 0;
                return (
                  <g key={`iy-${yv}`}>
                    <line
                      x1={rightChart.dims.padL}
                      y1={py}
                      x2={rightChart.dims.padL + rightChart.plotW}
                      y2={py}
                      stroke={isAxis ? 'var(--gpf-axis)' : 'var(--gpf-grid)'}
                      strokeWidth={isAxis ? '1.3' : '1'}
                    />
                    <text
                      x={rightChart.dims.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={rightChart.dims.tickFs}
                      className="gpf-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(yv)}
                    </text>
                  </g>
                );
              })}

              {/* X 目盛り */}
              {rightChart.xTicks.map((xv) => {
                const px = rightChart.mapX(xv);
                const isAxis = xv === 0;
                return (
                  <g key={`ix-${xv}`}>
                    <line
                      x1={px}
                      y1={rightChart.dims.padT}
                      x2={px}
                      y2={rightChart.dims.padT + rightChart.plotH}
                      stroke={isAxis ? 'var(--gpf-axis)' : 'var(--gpf-grid)'}
                      strokeWidth={isAxis ? '1.2' : '1'}
                    />
                    <text
                      x={px}
                      y={rightChart.dims.padT + rightChart.plotH + 17}
                      textAnchor="middle"
                      fontSize={rightChart.dims.tickFs}
                      className="gpf-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(xv)}
                    </text>
                  </g>
                );
              })}

              {/* クリップ領域内：滑らかな 1/Γ(x) と零点 ●・現在点 */}
              <g clipPath={`url(#${rightClipId})`}>
                <path
                  d={rightChart.pathD}
                  fill="none"
                  stroke="var(--gpf-inv)"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />

                {/* 零点マーカー（x = 0, -1, -2, -3, -4 の塗り丸） */}
                {POLE_NS.map((n) => {
                  const px = rightChart.mapX(-n);
                  const py = rightChart.mapY(0);
                  const isActiveZero = evalData.isAtPole && n === poleN;
                  return (
                    <g key={`zero-${n}`}>
                      {isActiveZero && (
                        <circle
                          cx={px}
                          cy={py}
                          r="9"
                          fill="var(--gpf-zero-halo)"
                          stroke="var(--gpf-zero)"
                          strokeWidth="1.4"
                        />
                      )}
                      <circle
                        cx={px}
                        cy={py}
                        r="4.2"
                        fill="var(--gpf-zero)"
                        stroke="var(--bg-main)"
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}

                {/* 現在点 x の垂直ガイド */}
                <line
                  x1={rightProbePxX}
                  y1={rightChart.dims.padT}
                  x2={rightProbePxX}
                  y2={rightChart.dims.padT + rightChart.plotH}
                  stroke="var(--gpf-probe)"
                  strokeWidth="1.3"
                  strokeDasharray="3,3"
                  opacity="0.85"
                />

                {/* 現在点マーカー（枠内のとき） */}
                {invDotY !== null && (
                  <circle
                    cx={rightProbePxX}
                    cy={invDotY}
                    r="5.2"
                    fill="var(--gpf-probe)"
                    stroke="var(--bg-main)"
                    strokeWidth="1.8"
                  />
                )}
              </g>

              {/* クリップ境界の ▲ / ▼ マーカー */}
              {rightChart.exits.map((ex, idx) => {
                const px = rightChart.mapX(ex.x);
                const isTop = ex.side === 'top';
                const tipY = isTop
                  ? rightChart.dims.padT + 2
                  : rightChart.dims.padT + rightChart.plotH - 2;
                const baseY = isTop
                  ? rightChart.dims.padT + 8.5
                  : rightChart.dims.padT + rightChart.plotH - 8.5;
                return (
                  <polygon
                    key={`iex-${idx}`}
                    points={`${px.toFixed(2)},${tipY.toFixed(2)} ${(px - 3.8).toFixed(2)},${baseY.toFixed(2)} ${(px + 3.8).toFixed(2)},${baseY.toFixed(2)}`}
                    fill="var(--gpf-inv)"
                    opacity="0.86"
                  />
                );
              })}

              {/* 現在点 1/Γ(x) が枠外のときの強調矢印 */}
              {invClippedSide !== null && (
                <polygon
                  points={
                    invClippedSide === 'top'
                      ? `${rightProbePxX.toFixed(2)},${(rightChart.dims.padT - 1).toFixed(2)} ${(rightProbePxX - 5.2).toFixed(2)},${(rightChart.dims.padT + 8.5).toFixed(2)} ${(rightProbePxX + 5.2).toFixed(2)},${(rightChart.dims.padT + 8.5).toFixed(2)}`
                      : `${rightProbePxX.toFixed(2)},${(rightChart.dims.padT + rightChart.plotH + 1).toFixed(2)} ${(rightProbePxX - 5.2).toFixed(2)},${(rightChart.dims.padT + rightChart.plotH - 8.5).toFixed(2)} ${(rightProbePxX + 5.2).toFixed(2)},${(rightChart.dims.padT + rightChart.plotH - 8.5).toFixed(2)}`
                  }
                  fill="var(--gpf-probe)"
                  stroke="var(--bg-main)"
                  strokeWidth="1.2"
                />
              )}

              {/* 外枠・軸ラベル */}
              <rect
                x={rightChart.dims.padL}
                y={rightChart.dims.padT}
                width={rightChart.plotW}
                height={rightChart.plotH}
                fill="none"
                stroke="var(--text-sub)"
                strokeWidth="1.1"
              />
              <text
                x={rightChart.dims.padL + rightChart.plotW * 0.5}
                y={rightChart.dims.H - 5}
                textAnchor="middle"
                fontSize={rightChart.dims.labelFs}
                className="gpf-svg-math-it"
                fill="var(--text-sub)"
              >
                x
              </text>
              <text
                x={12}
                y={rightChart.dims.padT + rightChart.plotH * 0.5}
                textAnchor="middle"
                fontSize={rightChart.dims.labelFs}
                className="gpf-svg-math"
                fill="var(--text-sub)"
                transform={`rotate(-90 12 ${rightChart.dims.padT + rightChart.plotH * 0.5})`}
              >
                1/Γ(x)
              </text>
            </svg>
          </div>

          <p className="gpf-clip-note">
            縦軸は <MathInline tex="[-5, 5]" /> でクリップ（<MathInline tex="x < -4" /> の急降下部分を▼で明示）。
            <MathInline tex="1/\Gamma(x)" /> は極を持たず、<MathInline tex="x = -n" /> で厳密に{' '}
            <MathInline tex="0" /> を滑らかに通ります。
          </p>

          <div className="gpf-legend" aria-label="1/Γ(x) グラフの凡例">
            <span className="gpf-legend-item">
              <span className="gpf-swatch-line" style={{ backgroundColor: 'var(--gpf-inv)' }} aria-hidden="true" />
              <span><MathInline tex="1/\Gamma(x)" />（整関数の実軸制限）</span>
            </span>
            <span className="gpf-legend-item">
              <span className="gpf-swatch-dot" style={{ backgroundColor: 'var(--gpf-zero)' }} aria-hidden="true" />
              <span>厳密零点 <MathInline tex="x = -n" /></span>
            </span>
            <span className="gpf-legend-item">
              <span className="gpf-swatch-dot" style={{ backgroundColor: 'var(--gpf-probe)' }} aria-hidden="true" />
              <span>選択点 <MathInline tex="x" /></span>
            </span>
            <span className="gpf-legend-item">
              <span className="gpf-swatch-tri" style={{ color: 'var(--gpf-inv)' }} aria-hidden="true">▼</span>
              <span><MathInline tex="\lvert 1/\Gamma(x)\rvert > 5" /> クリップ</span>
            </span>
          </div>
        </div>
      </div>

      {/* 下段 2 カラム：操作カード / 読み取り・留数比較カード */}
      <div className="gpf-bottom-grid">
        <div className="gpf-card">
          <h5 className="gpf-card-title">点 x と各極 −n 付近の探索</h5>

          <div className="gpf-control-block">
            <label className="gpf-control-label" htmlFor={`${uid}-x-slider`}>
              <span>
                実変数 <MathInline tex="x \in [-4.5, 4.5]" />
              </span>
              <span className="gpf-mono">x = {formatXShort(evalData.x)}</span>
            </label>
            <input
              id={`${uid}-x-slider`}
              type="range"
              className="gpf-slider"
              min={X_MIN}
              max={X_MAX}
              step={X_STEP}
              value={evalData.x}
              aria-valuetext={`x = ${formatXShort(evalData.x)}`}
              onChange={(e) => setX(snapX(Number(e.target.value), X_STEP))}
            />
          </div>

          <div className="gpf-control-block">
            <span className="gpf-control-label">
              <span>各極 <MathInline tex="x = -n" /> へ移動</span>
              <span className="gpf-mono">最寄り極：n = {poleN}（x = {poleXText}）</span>
            </span>
            <div className="gpf-btn-row" role="group" aria-label="各極への移動ボタン">
              {POLE_NS.map((n) => {
                const targetX = n === 0 ? 0 : -n;
                const active = evalData.isAtPole && poleN === n;
                return (
                  <button
                    key={n}
                    type="button"
                    className={`gpf-chip-btn${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setX(targetX)}
                  >
                    {n === 0 ? 'x = 0（n=0）' : `x = −${n}（n=${n}）`}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="gpf-control-block">
            <span className="gpf-control-label">
              <span>
                注目極 <MathInline tex={`x = ${poleXTex}`} /> からのずれ{' '}
                <MathInline tex={`h = x ${poleN === 0 ? '' : `+ ${poleN}`}`} />
              </span>
              <span className="gpf-mono">h = {formatSignedOffset(evalData.offsetH)}</span>
            </span>
            <div className="gpf-btn-row" role="group" aria-label="極からのずれの微調整ボタン">
              {OFFSET_STEPS.map((h) => {
                const nextX = snapX(-poleN + h, X_STEP);
                const active = Math.abs(evalData.x - nextX) < 1e-9;
                return (
                  <button
                    key={h}
                    type="button"
                    className={`gpf-chip-btn${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setX(nextX)}
                  >
                    {h === 0 ? 'h = 0（極上）' : `h = ${formatSignedOffset(h)}`}
                  </button>
                );
              })}
            </div>
            <p className="gpf-help-note">
              極ボタンで <MathInline tex="n" /> を選んだあと、<MathInline tex="h = \pm 0.1, \pm 0.01, \pm 0.001" />{' '}
              と <MathInline tex="h = 0" /> を切り替えると、左右からの発散と極限（留数）の差を直接比べられます。
            </p>
          </div>
        </div>

        <div className="gpf-card">
          <h5 className="gpf-card-title">選択点の読み取り値と留数の比較</h5>

          <div className="gpf-subhead">
            <span>
              点 <MathInline tex={`x = ${formatXShort(evalData.x).replace('−', '-')}`} /> における値
            </span>
            <span
              className={`gpf-kind-tag ${
                evalData.isAtPole
                  ? 'is-warn'
                  : evalData.isPositiveInt
                    ? 'is-exact'
                    : 'is-approx'
              }`}
            >
              {evalData.isAtPole
                ? '極（未定義 / 厳密 0）'
                : evalData.isPositiveInt
                  ? '整数点（厳密値）'
                  : '倍精度数値近似'}
            </span>
          </div>

          <dl className="gpf-readout-list">
            <div className="gpf-readout-row">
              <dt className="gpf-readout-key">
                <MathInline tex="\Gamma(x)" />
              </dt>
              {evalData.gammaVal !== null ? (
                <>
                  <dd className={`gpf-readout-val${evalData.isGammaClipped ? ' is-pole' : ' is-gamma'}`}>
                    {evalData.isPositiveInt && evalData.posIntK !== null
                      ? `${evalData.gammaVal}（${evalData.posIntK - 1}! 厳密）`
                      : formatValue(evalData.gammaVal, 5)}
                  </dd>
                  {evalData.isGammaClipped && (
                    <dd className="gpf-readout-sub">
                      Γのグラフの表示範囲 [−6, 6] の外側にあります
                    </dd>
                  )}
                </>
              ) : (
                <>
                  <dd className="gpf-readout-val is-pole">未定義（1 位の極）</dd>
                  <dd className="gpf-readout-sub">
                    x = {poleXText} は非正整数のため Γ(x) の定義域外です
                  </dd>
                </>
              )}
            </div>

            <div className="gpf-readout-row">
              <dt className="gpf-readout-key">
                <MathInline tex="1/\Gamma(x)" />
              </dt>
              <dd className={`gpf-readout-val${evalData.isInvClipped ? ' is-pole' : ' is-inv'}`}>
                {evalData.isAtPole
                  ? '0（厳密）'
                  : evalData.isPositiveInt && evalData.posIntK !== null
                    ? evalData.posIntK <= 2
                      ? '1（厳密）'
                      : evalData.posIntK === 3
                        ? '0.5（1/2 厳密）'
                        : `1/6 ≈ ${formatValue(evalData.invGammaVal, 5)}`
                    : formatValue(evalData.invGammaVal, 5)}
              </dd>
              {evalData.isAtPole && (
                <dd className="gpf-readout-sub">
                  零点での傾き (1/Γ)&apos;({poleXText}) = {evalData.invSlopeAtPoleExact < 0 ? `−${Math.abs(evalData.invSlopeAtPoleExact)}` : `${evalData.invSlopeAtPoleExact}`}（留数の逆数・厳密）
                </dd>
              )}
              {evalData.isInvClipped && (
                <dd className="gpf-readout-sub">
                  逆数のグラフの表示範囲 [−5, 5] の外側にあります
                </dd>
              )}
            </div>
          </dl>

          <div className="gpf-subhead">
            <span>
              極 <MathInline tex={`x = ${poleXTex}`} /> での積と留数の比較
            </span>
            <span className={`gpf-kind-tag ${evalData.isAtPole ? 'is-amber' : 'is-exact'}`}>
              {evalData.isAtPole
                ? '直接値未定義／極限は厳密'
                : evalData.isPositiveInt
                  ? '整数点値 vs 厳密極限'
                  : '近傍近似 vs 厳密極限'}
            </span>
          </div>

          <dl className="gpf-readout-list">
            <div className="gpf-readout-row">
              <dt className="gpf-readout-key">
                点 <MathInline tex="x" /> の積 <MathInline tex={productExprTex} />
                {evalData.isAtPole ? '' : evalData.isPositiveInt ? '（厳密値）' : '（数値近似）'}
              </dt>
              {evalData.productVal !== null ? (
                <dd className="gpf-readout-val is-gamma">
                  {evalData.isPositiveInt && evalData.posIntK !== null
                    ? `${evalData.productVal}（${evalData.posIntK}! 厳密）`
                    : formatValue(evalData.productVal, 6)}
                </dd>
              ) : (
                <>
                  <dd className="gpf-readout-val is-pole">未定義（x = {poleXText} 上）</dd>
                  <dd className="gpf-readout-sub">
                    x = {poleXText} では 0 × 未定義 となるため直接の値は定まりません
                  </dd>
                </>
              )}
            </div>

            <div className="gpf-readout-row is-highlight">
              <dt className="gpf-readout-key">
                厳密極限（留数）{' '}
                <MathInline
                  tex={`\\lim_{s \\to ${poleXTex}} ${poleN === 0 ? 's\\Gamma(s)' : `(s + ${poleN})\\Gamma(s)`} = \\frac{(-1)^{${poleN}}}{${poleN}!}`}
                />
              </dt>
              <dd className="gpf-readout-val is-inv">
                {poleN <= 1 ? (
                  <MathInline tex={residueTex} />
                ) : (
                  <>
                    <MathInline tex={residueTex} />（{formatValue(evalData.residueExact, 6)}）
                  </>
                )}
              </dd>
            </div>

            <div className="gpf-readout-row">
              <dt className="gpf-readout-key">
                極限との差{' '}
                <MathInline tex={`\\lvert ${productExprTex} - (-1)^{${poleN}}/${poleN}!\\rvert`} />
              </dt>
              {evalData.residueGap !== null ? (
                <dd className="gpf-readout-val">
                  {formatValue(evalData.residueGap, 6)}
                </dd>
              ) : (
                <dd className="gpf-readout-val">—（極上では直接積が未定義）</dd>
              )}
            </div>
          </dl>

          <div className={`gpf-insight-box${evalData.isAtPole ? ' is-warn' : ''}`}>
            <strong>いま起きていること：</strong>
            {evalData.isAtPole ? (
              <>
                <MathInline tex={`x = ${poleXTex}`} /> は <MathInline tex="\Gamma(s)" /> の 1 位の極であり、
                点 <MathInline tex={`x = ${poleXTex}`} /> そのものでは <MathInline tex="\Gamma(x)" /> も積{' '}
                <MathInline tex={productExprTex} /> も未定義です。しかし極限（留数）は{' '}
                <MathInline tex={`(-1)^{${poleN}}/${poleN}! = ${residueTex}`} /> として厳密に存在し、
                逆数 <MathInline tex="1/\Gamma(x)" /> はこの点で厳密に <MathInline tex="0" /> となります。
                <MathInline tex="h = \pm 0.001" /> ボタンで極のすぐ両側を確かめてください。
              </>
            ) : evalData.x > 0.5 ? (
              <>
                正の実軸上（<MathInline tex="x > 0" />）では <MathInline tex="\Gamma(x) > 0" /> かつ{' '}
                <MathInline tex="1/\Gamma(x) > 0" /> で極も零点も現れません。また{' '}
                <MathInline tex="x\Gamma(x) = \Gamma(x + 1)" /> がそのまま漸化式を表しています。
                負の側へ動かして各極 <MathInline tex="x = 0, -1, -2, -3, -4" /> の近傍を観察してみてください。
              </>
            ) : (
              <>
                注目極 <MathInline tex={`x = ${poleXTex}`} /> から{' '}
                <MathInline tex={`h = ${formatSignedOffset(evalData.offsetH).replace('−', '-')}`} /> だけ離れた点です。
                <MathInline tex="h \to 0" /> のとき{' '}
                <MathInline tex={poleN === 0 ? '\\Gamma(h)' : `\\Gamma(-${poleN} + h)`} /> の絶対値は発散し、左右（
                <MathInline tex="h < 0" /> と <MathInline tex="h > 0" />）で符号は反対になりますが、
                <MathInline
                  tex={
                    poleN === 0
                      ? 'h\\Gamma(h) = x\\Gamma(x)'
                      : `h\\Gamma(-${poleN} + h) = (x + ${poleN})\\Gamma(x)`
                  }
                />{' '}
                はどちらから近づけても同じ留数 <MathInline tex={residueTex} /> へ収束します。
              </>
            )}
          </div>
        </div>
      </div>

      {/* 観察の問い */}
      <div className="gpf-questions-box">
        <p className="gpf-questions-title">観察の問い（定理 12.1・定理 12.2 との照合）</p>
        <ol className="gpf-questions-list">
          <li>
            各極 <MathInline tex="x = 0, -1, -2, -3, -4" /> を選び、<MathInline tex="h = \pm 0.1, \pm 0.01, \pm 0.001" />{' '}
            と <MathInline tex="|h|" /> を小さくしながら符号も切り替えてみよう。
            <MathInline tex="h \to 0" /> のとき <MathInline tex="\Gamma(-n + h)" /> の絶対値は発散し左右（
            <MathInline tex="h < 0" /> と <MathInline tex="h > 0" />）で符号は反対になる一方、積{' '}
            <MathInline tex="h\Gamma(-n + h) = (x + n)\Gamma(x)" /> は左右どちらから近づけても同じ留数{' '}
            <MathInline tex="(-1)^n / n!" /> へ収束していくことを確かめよう（定理 12.1）。
          </li>
          <li>
            <MathInline tex="h = 0" />（極上）にしたとき、<MathInline tex="\Gamma(-n)" /> と積{' '}
            <MathInline tex="(x + n)\Gamma(x)" /> の直接の値は未定義であるのに対し、極限値（留数）と{' '}
            <MathInline tex="1/\Gamma(-n) = 0" /> がそれぞれ厳密に定まることを区別して確認しよう。
          </li>
          <li>
            逆数のグラフ（<MathInline tex="1/\Gamma(x)" />）を見渡し、正の側 <MathInline tex="x > 0" /> に零点がないこと、
            および各零点 <MathInline tex="x = -n" /> での傾き{' '}
            <MathInline tex="(1/\Gamma)'(-n) = (-1)^n n!" />（留数の逆数）が{' '}
            <MathInline tex="n = 0, 1, 2, 3, 4" /> で符号を交互に変えながら、絶対値{' '}
            <MathInline tex="1, 1, 2, 6, 24" /> をとる様子を確かめよう（定理 12.2）。
          </li>
        </ol>
      </div>

      <p className="gpf-disclaimer">
        ※ グラフ曲線および非整数点での数値は、<MathInline tex="x \ge 0.5" /> での Lanczos 近似と漸化式{' '}
        <MathInline tex="\Gamma(x) = \Gamma(x + 1)/x" /> に基づく倍精度浮動小数点計算による数値実験です
        （非正整数での <MathInline tex="1/\Gamma(-n) = 0" />、正整数での <MathInline tex="\Gamma(k) = (k - 1)!" />、
        および留数 <MathInline tex="(-1)^n/n!" /> は定義・定理による厳密値）。
        <MathInline tex="\Gamma(s)" /> の有理型解析接続・極の留数・無零点性と、逆数 <MathInline tex="1/\Gamma(s)" /> の正則な延長が非正整数だけを単純零点とする整関数になることの厳密な証明は、本文 §12.1〜§12.2（定理 12.1・定理 12.2）によります。
      </p>
    </section>
  );
}
