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
import './JensenFigure.css';

/* ============================================================================
 * 型定義・定数（検算可能な純関数群）
 *
 * モデル多項式（f_m(0) = 2 ≠ 0）：
 *   f_m(z) = 2 (1 - z / a_1) (1 - z / a_2)^m (1 - z / a_3)
 * ここで
 *   a_1 = 0.8             （|a_1| = 0.80, 重複度 1, Arg = 0）
 *   a_2 = -0.9 + 1.2i     （|a_2| = 1.50, 重複度 m ∈ {1, 2, 3}, Arg = atan2(1.2, -0.9)）
 *   a_3 = 2.5i            （|a_3| = 2.50, 重複度 1, Arg = π/2）
 * ============================================================================ */

export type MultiplicityOption = 1 | 2 | 3;
type RightTabId = 'growth' | 'integrand';

interface ZeroSpec {
  readonly id: 'a1' | 'a2' | 'a3';
  readonly symbol: string;
  readonly symbolTex: string;
  readonly coordTex: string;
  readonly re: number;
  readonly im: number;
  readonly abs: number;
  readonly arg: number;
  readonly argTex: string;
  readonly multiplicity: number;
}

interface PresetItem {
  readonly id: string;
  readonly label: string;
  readonly R: number;
  readonly m: MultiplicityOption;
}

interface QuickRadiusItem {
  readonly label: string;
  readonly value: number;
  readonly isZeroRadius?: boolean;
}

interface ZeroContribution {
  readonly spec: ZeroSpec;
  readonly relation: 'inside' | 'on' | 'outside';
  readonly contribution: number | null;
}

interface GrowthSample {
  readonly R: number;
  readonly jensenExact: number;
  readonly jensenBaseM1: number;
  readonly maxModExcess: number;
}

interface Point2D {
  readonly x: number;
  readonly y: number;
}

export interface JensenEvaluation {
  readonly R: number;
  readonly m: MultiplicityOption;
  readonly zeros: readonly ZeroSpec[];
  readonly logAbsF0: number;
  readonly hitZero: ZeroSpec | null;
  readonly nearZeroPause: ZeroSpec | null;
  readonly distToNearestZeroRadius: number;
  /** 通常時・近傍休止時のみ定義（半径一致時は null） */
  readonly enclosedCount: number | null;
  /** 通常時・近傍休止時のみ定義（半径一致時は null） */
  readonly analyticLogSum: number | null;
  /** 通常時・近傍休止時のみ定義（log|f(0)| + analyticLogSum） */
  readonly analyticMean: number | null;
  /** 左極限 R -> r- の円内零点個数（半径一致時用） */
  readonly leftLimitCount: number;
  /** 右極限 R -> r+ の円内零点個数（半径一致時用） */
  readonly rightLimitCount: number;
  /** 対数和 Σ_{|a_k| < R} log(R/|a_k|)（境界上でも一般形(2)の対数和・左右極限と一致） */
  readonly continuousLimitLogSum: number;
  /** 数値積分（4096 点等間隔台形則）による円周対数平均（半径一致・近傍休止時は null） */
  readonly numericMean: number | null;
  /** 数値積分による左辺 I_num(R) - log|f(0)|（半径一致・近傍休止時は null） */
  readonly numericLhs: number | null;
  /** 数値積分による左辺と解析式の絶対差（半径一致・近傍休止時は null） */
  readonly numericGap: number | null;
  /** 円周上サンプル最大値による log M(R) - log|f(0)|（上界の数値近似） */
  readonly maxModExcess: number;
  /** 各零点の配置と寄与 */
  readonly contributions: readonly ZeroContribution[];
}

export const R_MIN = 0.2;
export const R_MAX = 4.0;
export const R_STEP = 0.01;
export const DEFAULT_R = 2.0;
export const DEFAULT_M: MultiplicityOption = 2;

const F0_VALUE = 2;
const LOG_F0 = Math.log(F0_VALUE);
const TWO_PI = 2 * Math.PI;

/** 厳密に零点半径と一致するとみなす閾値 */
const EXACT_ZERO_RADIUS_EPS = 1e-12;
/** 零点半径の近傍で通常の数値積分のみを休止する距離閾値（定理 14.2 基本形(1)は有効） */
const NEAR_ZERO_PAUSE_EPS = 0.015;
/** 円周対数平均の等間隔台形則分割数 */
const QUAD_POINTS = 4096;
/** 円周最大値サンプル数（現在点表示用） */
const MAX_MOD_SAMPLES = 720;
/** 成長曲線上の最大値サンプル数 */
const CURVE_MAX_SAMPLES = 360;
/** 被積分関数プロットの縦軸下限クリップ */
const INTEGRAND_Y_MIN = -4.5;

const PRESETS: readonly PresetItem[] = [
  { id: 'default', label: '基本（R = 2.00, m = 2）', R: DEFAULT_R, m: 2 },
  { id: 'no-zeros', label: '零点なし（R = 0.50）', R: 0.5, m: 2 },
  { id: 'before-dup', label: 'a₂ の手前（R = 1.20）', R: 1.2, m: 2 },
  { id: 'on-a2', label: '重複零点上（R = 1.50）', R: 1.5, m: 2 },
  { id: 'near-a2', label: '重複零点直後（R = 1.51）', R: 1.51, m: 2 },
  { id: 'high-mult', label: '3重零点と増大（R = 3.50, m = 3）', R: 3.5, m: 3 }
];

const QUICK_RADII: readonly QuickRadiusItem[] = [
  { label: '0.50', value: 0.5 },
  { label: '0.80（|a₁|）', value: 0.8, isZeroRadius: true },
  { label: '1.20', value: 1.2 },
  { label: '1.50（|a₂|）', value: 1.5, isZeroRadius: true },
  { label: '2.00', value: 2.0 },
  { label: '2.50（|a₃|）', value: 2.5, isZeroRadius: true },
  { label: '3.50', value: 3.5 }
];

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

function snapR(raw: number, step = R_STEP): number {
  const safe = Number.isFinite(raw) ? clamp(raw, R_MIN, R_MAX) : DEFAULT_R;
  const snapped = Math.round(safe / step) * step;
  return clamp(Number(snapped.toFixed(2)), R_MIN, R_MAX);
}

function buildZeros(m: MultiplicityOption): readonly ZeroSpec[] {
  const argA2 = Math.atan2(1.2, -0.9);
  return [
    {
      id: 'a1',
      symbol: 'a₁',
      symbolTex: 'a_1',
      coordTex: '0.8',
      re: 0.8,
      im: 0,
      abs: 0.8,
      arg: 0,
      argTex: '= 0',
      multiplicity: 1
    },
    {
      id: 'a2',
      symbol: 'a₂',
      symbolTex: 'a_2',
      coordTex: '-0.9 + 1.2i',
      re: -0.9,
      im: 1.2,
      abs: 1.5,
      arg: argA2,
      argTex: '\\approx 2.21',
      multiplicity: m
    },
    {
      id: 'a3',
      symbol: 'a₃',
      symbolTex: 'a_3',
      coordTex: '2.5i',
      re: 0,
      im: 2.5,
      abs: 2.5,
      arg: Math.PI * 0.5,
      argTex: '= \\pi/2',
      multiplicity: 1
    }
  ];
}

/** log |f_m(R e^{iθ})| を評価。零点上では null を返す */
function evalLogAbsPoly(
  R: number,
  theta: number,
  zeros: readonly ZeroSpec[]
): number | null {
  const x = R * Math.cos(theta);
  const y = R * Math.sin(theta);
  let total = LOG_F0;
  for (const z of zeros) {
    const dist = Math.hypot(z.re - x, z.im - y);
    if (dist <= 1e-14) return null;
    total += z.multiplicity * Math.log(dist / z.abs);
  }
  return total;
}

/** 離散角度サンプルによる log M(R) - log|f(0)| の数値近似 */
function estimateMaxModExcess(
  R: number,
  zeros: readonly ZeroSpec[],
  samples: number
): number {
  let maxVal = Number.NEGATIVE_INFINITY;
  for (let k = 0; k < samples; k += 1) {
    const theta = (TWO_PI * k) / samples;
    const val = evalLogAbsPoly(R, theta, zeros);
    if (val !== null && val > maxVal) {
      maxVal = val;
    }
  }
  return Number.isFinite(maxVal) ? maxVal - LOG_F0 : 0;
}

/** 4096 点等間隔台形則による円周対数平均 (1/2π) ∫_0^{2π} log|f(R e^{iθ})| dθ */
function computeTrapezoidalLogMean(
  R: number,
  zeros: readonly ZeroSpec[]
): number | null {
  let sum = 0;
  for (let k = 0; k < QUAD_POINTS; k += 1) {
    const theta = (TWO_PI * k) / QUAD_POINTS;
    const val = evalLogAbsPoly(R, theta, zeros);
    if (val === null || !Number.isFinite(val)) return null;
    sum += val;
  }
  return sum / QUAD_POINTS;
}

/** 解析式による対数和 Σ_{|a_k| < R} log(R / |a_k|)（連続極限にも一致） */
function computeAnalyticLogSum(R: number, zeros: readonly ZeroSpec[]): number {
  let sum = 0;
  for (const z of zeros) {
    if (R > z.abs + EXACT_ZERO_RADIUS_EPS) {
      sum += z.multiplicity * Math.log(R / z.abs);
    }
  }
  return sum;
}

export function evaluateJensenState(rawR: number, m: MultiplicityOption): JensenEvaluation {
  const R = snapR(rawR);
  const zeros = buildZeros(m);

  let hitZero: ZeroSpec | null = null;
  let nearZeroPause: ZeroSpec | null = null;
  let minDist = Number.POSITIVE_INFINITY;

  for (const z of zeros) {
    const d = Math.abs(R - z.abs);
    if (d < minDist) minDist = d;
    if (d < EXACT_ZERO_RADIUS_EPS) {
      hitZero = z;
    } else if (d < NEAR_ZERO_PAUSE_EPS && nearZeroPause === null) {
      nearZeroPause = z;
    }
  }

  let leftLimitCount = 0;
  let rightLimitCount = 0;
  const contributions: ZeroContribution[] = [];

  for (const z of zeros) {
    const diff = R - z.abs;
    if (Math.abs(diff) < EXACT_ZERO_RADIUS_EPS) {
      rightLimitCount += z.multiplicity;
      contributions.push({
        spec: z,
        relation: 'on',
        contribution: null
      });
    } else if (diff > 0) {
      leftLimitCount += z.multiplicity;
      rightLimitCount += z.multiplicity;
      contributions.push({
        spec: z,
        relation: 'inside',
        contribution: z.multiplicity * Math.log(R / z.abs)
      });
    } else {
      contributions.push({
        spec: z,
        relation: 'outside',
        contribution: 0
      });
    }
  }

  const continuousLimitLogSum = computeAnalyticLogSum(R, zeros);
  const maxModExcess = estimateMaxModExcess(R, zeros, MAX_MOD_SAMPLES);

  if (hitZero !== null) {
    return {
      R,
      m,
      zeros,
      logAbsF0: LOG_F0,
      hitZero,
      nearZeroPause: null,
      distToNearestZeroRadius: minDist,
      enclosedCount: null,
      analyticLogSum: null,
      analyticMean: null,
      leftLimitCount,
      rightLimitCount,
      continuousLimitLogSum,
      numericMean: null,
      numericLhs: null,
      numericGap: null,
      maxModExcess,
      contributions
    };
  }

  const enclosedCount = leftLimitCount;
  const analyticLogSum = continuousLimitLogSum;
  const analyticMean = LOG_F0 + analyticLogSum;

  if (nearZeroPause !== null) {
    return {
      R,
      m,
      zeros,
      logAbsF0: LOG_F0,
      hitZero: null,
      nearZeroPause,
      distToNearestZeroRadius: minDist,
      enclosedCount,
      analyticLogSum,
      analyticMean,
      leftLimitCount,
      rightLimitCount,
      continuousLimitLogSum,
      numericMean: null,
      numericLhs: null,
      numericGap: null,
      maxModExcess,
      contributions
    };
  }

  const numericMean = computeTrapezoidalLogMean(R, zeros);
  const numericLhs = numericMean !== null ? numericMean - LOG_F0 : null;
  const numericGap = numericLhs !== null ? Math.abs(numericLhs - analyticLogSum) : null;

  return {
    R,
    m,
    zeros,
    logAbsF0: LOG_F0,
    hitZero: null,
    nearZeroPause: null,
    distToNearestZeroRadius: minDist,
    enclosedCount,
    analyticLogSum,
    analyticMean,
    leftLimitCount,
    rightLimitCount,
    continuousLimitLogSum,
    numericMean,
    numericLhs,
    numericGap,
    maxModExcess,
    contributions
  };
}

/** 成長曲線サンプル列（m が変わったときのみ計算） */
function buildGrowthSamples(m: MultiplicityOption): readonly GrowthSample[] {
  const zerosM = buildZeros(m);
  const zerosM1 = buildZeros(1);
  const rs: number[] = [];
  const steps = 95;
  for (let i = 0; i <= steps; i += 1) {
    rs.push(Number((R_MIN + ((R_MAX - R_MIN) * i) / steps).toFixed(4)));
  }
  for (const special of [0.8, 1.5, 2.5]) {
    rs.push(special);
  }
  rs.sort((a, b) => a - b);

  const result: GrowthSample[] = [];
  for (let i = 0; i < rs.length; i += 1) {
    if (i > 0 && rs[i] - rs[i - 1] < 1e-4) continue;
    const r = rs[i];
    result.push({
      R: r,
      jensenExact: computeAnalyticLogSum(r, zerosM),
      jensenBaseM1: computeAnalyticLogSum(r, zerosM1),
      maxModExcess: estimateMaxModExcess(r, zerosM, CURVE_MAX_SAMPLES)
    });
  }
  return result;
}

/** 円周上の被積分関数 θ -> log|f_m(R e^{iθ})| の枝列（各零点の偏角を含め、境界一致時は特異点で分割） */
function buildIntegrandBranches(
  R: number,
  zeros: readonly ZeroSpec[],
  hitZero: ZeroSpec | null
): { branches: Point2D[][]; rawMax: number } {
  const thetas: number[] = [];
  const baseSteps = 240;
  for (let i = 0; i <= baseSteps; i += 1) {
    thetas.push((TWO_PI * i) / baseSteps);
  }
  const nearOffsets = [0.0008, 0.002, 0.005, 0.012, 0.028, 0.06, 0.12];
  for (const z of zeros) {
    const baseAngs = z.arg === 0 ? [0, TWO_PI] : [z.arg];
    for (const ang of baseAngs) {
      thetas.push(ang);
      for (const off of nearOffsets) {
        if (ang - off > 0 && ang - off < TWO_PI) thetas.push(ang - off);
        if (ang + off > 0 && ang + off < TWO_PI) thetas.push(ang + off);
      }
    }
  }
  thetas.sort((a, b) => a - b);

  const singularAngles: number[] =
    hitZero === null ? [] : hitZero.arg === 0 ? [0, TWO_PI] : [hitZero.arg];

  const branches: Point2D[][] = [];
  let current: Point2D[] = [];
  let rawMax = LOG_F0 + 1.5;

  for (let i = 0; i < thetas.length; i += 1) {
    if (i > 0 && thetas[i] - thetas[i - 1] < 1e-6) continue;
    const th = thetas[i];
    const onSing = singularAngles.some((sa) => Math.abs(th - sa) < 5e-4);
    if (onSing) {
      if (current.length >= 2) branches.push(current);
      current = [];
      continue;
    }
    const y = evalLogAbsPoly(R, th, zeros);
    if (y === null || !Number.isFinite(y)) {
      if (current.length >= 2) branches.push(current);
      current = [];
      continue;
    }
    if (y > rawMax) rawMax = y;
    current.push({ x: th, y });
  }
  if (current.length >= 2) branches.push(current);

  return { branches, rawMax };
}

/** 1次元下限クリップ付きポリライン生成（下端に抜けた位置の x も返す） */
function buildBottomClippedPath(
  branches: readonly (readonly Point2D[])[],
  yMin: number,
  mapX: (x: number) => number,
  mapY: (y: number) => number
): { pathD: string; bottomExits: number[] } {
  const cmds: string[] = [];
  const rawExits: number[] = [];

  for (const pts of branches) {
    let penDown = false;
    for (let i = 0; i < pts.length - 1; i += 1) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const in0 = p0.y >= yMin;
      const in1 = p1.y >= yMin;

      if (!in0 && !in1) {
        penDown = false;
        continue;
      }

      let c0 = p0;
      let c1 = p1;

      if (!in0 && in1) {
        const t = (yMin - p0.y) / (p1.y - p0.y);
        c0 = { x: p0.x + t * (p1.x - p0.x), y: yMin };
        rawExits.push(c0.x);
        penDown = false;
      } else if (in0 && !in1) {
        const t = (yMin - p0.y) / (p1.y - p0.y);
        c1 = { x: p0.x + t * (p1.x - p0.x), y: yMin };
        rawExits.push(c1.x);
      }

      const sx0 = mapX(c0.x);
      const sy0 = mapY(c0.y);
      const sx1 = mapX(c1.x);
      const sy1 = mapY(c1.y);
      if (!penDown) {
        cmds.push(`M ${sx0.toFixed(2)} ${sy0.toFixed(2)}`);
      }
      cmds.push(`L ${sx1.toFixed(2)} ${sy1.toFixed(2)}`);
      penDown = in1;
    }
  }

  const bottomExits: number[] = [];
  for (const x of rawExits) {
    const px = mapX(x);
    if (bottomExits.every((ex) => Math.abs(mapX(ex) - px) >= 10)) {
      bottomExits.push(x);
    }
  }

  return { pathD: cmds.join(' '), bottomExits };
}

/* ============================================================================
 * フォーマット・目盛り・レスポンシブ幅ユーティリティ
 * ============================================================================ */

function formatSigned(val: number, digits = 5): string {
  if (!Number.isFinite(val)) return '—';
  const thresh = 0.5 * Math.pow(10, -digits);
  const clean = Math.abs(val) < thresh ? 0 : val;
  const sign = clean < 0 ? '−' : '';
  return `${sign}${Math.abs(clean).toFixed(digits)}`;
}

function formatSmallError(val: number): string {
  if (!Number.isFinite(val)) return '—';
  if (val === 0) return '0';
  if (val < 1e-14) return '< 10⁻¹⁴';
  if (val < 1e-4) {
    const exp = Math.floor(Math.log10(val));
    const mant = (val / Math.pow(10, exp)).toFixed(2);
    return `${mant} × 10${toSuperscript(exp)}`;
  }
  return val.toFixed(5);
}

function formatAxisTick(v: number): string {
  if (Math.abs(v) < 1e-9) return '0';
  const sign = v < 0 ? '−' : '';
  const av = Math.abs(v);
  if (Math.abs(av - Math.round(av)) < 1e-6) return `${sign}${Math.round(av)}`;
  return `${sign}${av.toFixed(1)}`;
}

function formatAngleDeg(rad: number): string {
  const deg = (rad * 180) / Math.PI;
  if (Math.abs(deg - Math.round(deg)) < 1e-6) return `${Math.round(deg)}°`;
  return `${deg.toFixed(1)}°`;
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
    ticks.push(Math.abs(v) < step * 1e-6 ? 0 : Number(v.toFixed(6)));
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
  if (hasZero !== undefined) kept.push(hasZero);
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
 * メインコンポーネント：対話型図解 14.1
 * ============================================================================ */

export function JensenFigure() {
  const uid = useId();
  const planeWrapRef = useRef<HTMLDivElement>(null);
  const chartWrapRef = useRef<HTMLDivElement>(null);
  const planeSvgRef = useRef<SVGSVGElement>(null);
  const draggingRef = useRef<boolean>(false);

  const planeWidth = useElementWidth(planeWrapRef, 360);
  const chartWidth = useElementWidth(chartWrapRef, 360);
  const isPlaneCompact = planeWidth < 360;
  const isChartCompact = chartWidth < 360;

  const [R, setR] = useState<number>(DEFAULT_R);
  const [m, setM] = useState<MultiplicityOption>(DEFAULT_M);
  const [rightTab, setRightTab] = useState<RightTabId>('growth');

  const data = useMemo(() => evaluateJensenState(R, m), [R, m]);
  const growthSamples = useMemo(() => buildGrowthSamples(m), [m]);

  const handleReset = useCallback(() => {
    setR(DEFAULT_R);
    setM(DEFAULT_M);
    setRightTab('growth');
  }, []);

  const applyPreset = useCallback((p: PresetItem) => {
    setR(p.R);
    setM(p.m);
  }, []);

  const isPresetActive = useCallback(
    (p: PresetItem) => Math.abs(R - p.R) < 1e-6 && m === p.m,
    [R, m]
  );

  /* 左パネル：複素 z 平面 */
  const planeGeom = useMemo(() => {
    const dims = isPlaneCompact
      ? { W: 300, H: 274, padL: 38, padR: 14, padT: 16, padB: 34, tickFs: 11, labelFs: 11.5 }
      : { W: 396, H: 326, padL: 44, padR: 16, padT: 18, padB: 38, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const halfSpan = 4.35;
    const scale = Math.min(plotW, plotH) / (2 * halfSpan);
    const worldHalfX = plotW / (2 * scale);
    const worldHalfY = plotH / (2 * scale);
    const minX = -worldHalfX;
    const maxY = worldHalfY;

    const mapX = (x: number) => dims.padL + (x - minX) * scale;
    const mapY = (y: number) => dims.padT + (maxY - y) * scale;

    const xTicks = filterSpacedTicks(
      [-4, -3, -2, -1, 0, 1, 2, 3, 4],
      mapX,
      isPlaneCompact ? 34 : 42,
      dims.padL + 8,
      dims.padL + plotW - 8
    );
    const yTicks = filterSpacedTicks(
      [-4, -3, -2, -1, 0, 1, 2, 3, 4],
      mapY,
      isPlaneCompact ? 28 : 34,
      dims.padT + 8,
      dims.padT + plotH - 8
    );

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
      cx: mapX(0),
      cy: mapY(0),
      rPx: data.R * scale
    };
  }, [isPlaneCompact, data.R]);

  const updateRFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const svg = planeSvgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const vx = ((clientX - rect.left) / rect.width) * planeGeom.dims.W;
      const vy = ((clientY - rect.top) / rect.height) * planeGeom.dims.H;
      const wx = planeGeom.minX + (vx - planeGeom.dims.padL) / planeGeom.scale;
      const wy = planeGeom.maxY - (vy - planeGeom.dims.padT) / planeGeom.scale;
      setR(snapR(Math.hypot(wx, wy), 0.02));
    },
    [planeGeom]
  );

  const handlePlanePointerDown = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      draggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateRFromPointer(e.clientX, e.clientY);
    },
    [updateRFromPointer]
  );

  const handlePlanePointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      if (!draggingRef.current) return;
      updateRFromPointer(e.clientX, e.clientY);
    },
    [updateRFromPointer]
  );

  const handlePlanePointerUp = useCallback((e: ReactPointerEvent<SVGSVGElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  const handlePlaneKeyDown = useCallback((e: ReactKeyboardEvent<SVGSVGElement>) => {
    const step = e.shiftKey ? 0.01 : 0.05;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setR((prev) => snapR(prev + step));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setR((prev) => snapR(prev - step));
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      setR((prev) => snapR(prev + 0.5));
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      setR((prev) => snapR(prev - 0.5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setR(R_MIN);
    } else if (e.key === 'End') {
      e.preventDefault();
      setR(R_MAX);
    }
  }, []);

  /* 右パネル A：R に対するイェンセン差・増大度曲線 */
  const growthGeom = useMemo(() => {
    const dims = isChartCompact
      ? { W: 300, H: 256, padL: 44, padR: 14, padT: 18, padB: 36, tickFs: 11, labelFs: 11.5 }
      : { W: 396, H: 310, padL: 50, padR: 16, padT: 20, padB: 40, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    let maxYVal = 5.5;
    for (const s of growthSamples) {
      if (s.maxModExcess > maxYVal) maxYVal = s.maxModExcess;
      if (s.jensenExact > maxYVal) maxYVal = s.jensenExact;
    }
    const yMin = -0.3;
    const yMax = Math.ceil(maxYVal + 0.5);

    const mapX = (rVal: number) => dims.padL + ((rVal - R_MIN) / (R_MAX - R_MIN)) * plotW;
    const mapY = (yVal: number) => dims.padT + ((yMax - yVal) / (yMax - yMin)) * plotH;

    const xTicks = filterSpacedTicks(
      [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4],
      mapX,
      isChartCompact ? 34 : 42,
      dims.padL + 6,
      dims.padL + plotW - 6
    );
    const yTicks = filterSpacedTicks(
      niceTicks(0, yMax, isChartCompact ? 5 : 6),
      mapY,
      26,
      dims.padT + 8,
      dims.padT + plotH - 8
    );

    const jensenPath = growthSamples
      .map((s, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(s.R).toFixed(2)} ${mapY(s.jensenExact).toFixed(2)}`)
      .join(' ');
    const baseM1Path = growthSamples
      .map((s, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(s.R).toFixed(2)} ${mapY(s.jensenBaseM1).toFixed(2)}`)
      .join(' ');
    const maxModPath = growthSamples
      .map((s, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(s.R).toFixed(2)} ${mapY(s.maxModExcess).toFixed(2)}`)
      .join(' ');

    return {
      dims,
      plotW,
      plotH,
      yMin,
      yMax,
      mapX,
      mapY,
      xTicks,
      yTicks,
      jensenPath,
      baseM1Path,
      maxModPath
    };
  }, [isChartCompact, growthSamples]);

  /* 右パネル B：円周上の被積分関数 θ -> log|f_m(R e^{iθ})| */
  const integrandGeom = useMemo(() => {
    const dims = isChartCompact
      ? { W: 300, H: 256, padL: 44, padR: 14, padT: 18, padB: 36, tickFs: 11, labelFs: 11.5 }
      : { W: 396, H: 310, padL: 50, padR: 16, padT: 20, padB: 40, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const { branches, rawMax } = buildIntegrandBranches(data.R, data.zeros, data.hitZero);
    const yMin = INTEGRAND_Y_MIN;
    const yMax = Math.max(3.5, Math.ceil(rawMax + 0.6));

    const mapX = (th: number) => dims.padL + (th / TWO_PI) * plotW;
    const mapY = (yVal: number) => dims.padT + ((yMax - yVal) / (yMax - yMin)) * plotH;

    const yTicks = filterSpacedTicks(
      niceTicks(yMin, yMax, isChartCompact ? 5 : 6),
      mapY,
      26,
      dims.padT + 8,
      dims.padT + plotH - 8
    );

    const { pathD, bottomExits } = buildBottomClippedPath(branches, yMin, mapX, mapY);

    return {
      dims,
      plotW,
      plotH,
      yMin,
      yMax,
      mapX,
      mapY,
      yTicks,
      pathD,
      bottomExits
    };
  }, [isChartCompact, data.R, data.zeros, data.hitZero]);

  const planeClipId = `${uid}-jf-plane`;
  const growthClipId = `${uid}-jf-growth`;
  const integrandClipId = `${uid}-jf-integrand`;
  const rSliderId = `${uid}-jf-r`;

  const statusTone =
    data.hitZero !== null ? 'is-warn' : data.nearZeroPause !== null ? 'is-amber' : 'is-ok';

  const statusLabel =
    data.hitZero !== null
      ? `境界上 R = ${data.hitZero.abs.toFixed(2)}（${data.hitZero.symbol} 上・一般形(2)）`
      : data.nearZeroPause !== null && data.enclosedCount !== null
        ? `${data.nearZeroPause.symbol} 近傍（数値積分休止・円内 ${data.enclosedCount} 個）`
        : data.enclosedCount !== null
          ? `円内零点 ${data.enclosedCount} 個（重複度込み・通常評価）`
          : '計算不可';

  const polyTex =
    m === 1
      ? 'f_1(z) = 2\\left(1 - \\frac{z}{0.8}\\right)\\left(1 - \\frac{z}{-0.9+1.2i}\\right)\\left(1 - \\frac{z}{2.5i}\\right)'
      : `f_${m}(z) = 2\\left(1 - \\frac{z}{0.8}\\right)\\left(1 - \\frac{z}{-0.9+1.2i}\\right)^${m}\\left(1 - \\frac{z}{2.5i}\\right)`;

  return (
    <section
      className="jf-fig"
      aria-label="対話型図解 14.1：イェンセンの公式と零点密度・増大度の釣り合い"
    >
      <div className="jf-head">
        <h4 className="jf-title">
          対話型図解 14.1：イェンセンの公式と零点密度・増大度の釣り合い
        </h4>
        <p className="jf-sub">
          重複度を変更できる零点 <MathInline tex="a_2" /> を持つ多項式 <MathInline tex="f = f_m" />（
          <MathInline tex="f_m(0) = 2 \ne 0" />）で、円周 <MathInline tex="\lvert z\rvert = R" /> を広げながらイェンセンの公式（定理 14.2）と上界{' '}
          <MathInline tex="\log M(R) - \log\lvert f(0)\rvert" />（
          <MathInline tex="M(R) = \max_{\lvert z\rvert = R}\lvert f_m(z)\rvert" />）を観察します。この図では定理 14.2 の式を移項し、左辺を（円周対数平均）<MathInline tex="-\log\lvert f(0)\rvert" />、右辺を円内の零点（重複度込み）の対数和{' '}
          <MathInline tex="\sum_{\lvert a_k\rvert < R}\log(R/\lvert a_k\rvert)" /> とします。
        </p>
      </div>

      {/* 上部プリセット・状態バー */}
      <div className="jf-toolbar">
        <div className="jf-toolbar-top">
          <span className="jf-toolbar-label">すぐ試せる例</span>
          <div className="jf-toolbar-actions">
            <span className={`jf-status-pill ${statusTone}`}>{statusLabel}</span>
            <button type="button" className="jf-chip-btn is-reset" onClick={handleReset}>
              初期値へ戻す
            </button>
          </div>
        </div>
        <div className="jf-btn-row" role="group" aria-label="イェンセンの公式の代表例">
          {PRESETS.map((preset) => {
            const active = isPresetActive(preset);
            return (
              <button
                key={preset.id}
                type="button"
                className={`jf-chip-btn${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 上段 2 パネル */}
      <div className="jf-panels-grid">
        {/* 左パネル：複素 z 平面 */}
        <div className="jf-plot-card">
          <div className="jf-plot-head">
            <span className="jf-plot-heading">
              複素 <MathInline tex="z" /> 平面：零点配置と円周 <MathInline tex="\lvert z\rvert = R" />
            </span>
            <span className="jf-plot-note">ドラッグ／矢印キーで半径調整</span>
          </div>

          <div ref={planeWrapRef} className="jf-svg-wrap">
            <svg
              ref={planeSvgRef}
              className="jf-svg is-interactive"
              viewBox={`0 0 ${planeGeom.dims.W} ${planeGeom.dims.H}`}
              tabIndex={0}
              role="application"
              aria-label={`複素 z 平面上の零点配置と半径 R = ${data.R.toFixed(2)} の円周。${data.hitZero !== null ? `円周が零点 ${data.hitZero.symbol}（重複度 ${data.hitZero.multiplicity}）上を通ります。基本形(1)の仮定外ですが、広義積分を用いる一般形(2)が有効です（通常の数値積分は行いません）。` : data.nearZeroPause !== null && data.enclosedCount !== null ? `零点 ${data.nearZeroPause.symbol} の近傍のため通常の数値積分のみ休止していますが、基本形(1)は有効で円内零点は重複度込みで ${data.enclosedCount} 個です。` : data.enclosedCount !== null ? `円内の零点は重複度込みで ${data.enclosedCount} 個です。` : ''}ドラッグまたは矢印キー（Shift で 0.01、PageUp・PageDown で 0.50、Home・End）で半径 R を変更できます。`}
              onPointerDown={handlePlanePointerDown}
              onPointerMove={handlePlanePointerMove}
              onPointerUp={handlePlanePointerUp}
              onPointerCancel={handlePlanePointerUp}
              onKeyDown={handlePlaneKeyDown}
            >
              <defs>
                <clipPath id={planeClipId}>
                  <rect
                    x={planeGeom.dims.padL}
                    y={planeGeom.dims.padT}
                    width={planeGeom.plotW}
                    height={planeGeom.plotH}
                  />
                </clipPath>
              </defs>

              <rect
                x={planeGeom.dims.padL}
                y={planeGeom.dims.padT}
                width={planeGeom.plotW}
                height={planeGeom.plotH}
                fill="var(--bg-sub)"
              />

              {/* 格子・目盛り */}
              {planeGeom.xTicks.map((xv) => {
                const px = planeGeom.mapX(xv);
                const isAxis = xv === 0;
                return (
                  <g key={`px-${xv}`}>
                    <line
                      x1={px}
                      y1={planeGeom.dims.padT}
                      x2={px}
                      y2={planeGeom.dims.padT + planeGeom.plotH}
                      stroke={isAxis ? 'var(--jf-axis)' : 'var(--jf-grid)'}
                      strokeWidth={isAxis ? '1.2' : '1'}
                    />
                    <text
                      x={px}
                      y={planeGeom.dims.padT + planeGeom.plotH + 15}
                      textAnchor="middle"
                      fontSize={planeGeom.dims.tickFs}
                      className="jf-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(xv)}
                    </text>
                  </g>
                );
              })}

              {planeGeom.yTicks.map((yv) => {
                const py = planeGeom.mapY(yv);
                const isAxis = yv === 0;
                return (
                  <g key={`py-${yv}`}>
                    <line
                      x1={planeGeom.dims.padL}
                      y1={py}
                      x2={planeGeom.dims.padL + planeGeom.plotW}
                      y2={py}
                      stroke={isAxis ? 'var(--jf-axis)' : 'var(--jf-grid)'}
                      strokeWidth={isAxis ? '1.2' : '1'}
                    />
                    <text
                      x={planeGeom.dims.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={planeGeom.dims.tickFs}
                      className="jf-svg-math"
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(yv)}
                    </text>
                  </g>
                );
              })}

              <g clipPath={`url(#${planeClipId})`}>
                {/* 零点半径の補助円（|z| = 0.80, 1.50, 2.50） */}
                {data.zeros.map((z) => (
                  <circle
                    key={`ref-${z.id}`}
                    cx={planeGeom.cx}
                    cy={planeGeom.cy}
                    r={z.abs * planeGeom.scale}
                    fill="none"
                    stroke="var(--jf-muted)"
                    strokeWidth="1"
                    strokeDasharray="2,3"
                    opacity="0.55"
                  />
                ))}

                {/* 開円板 D(0, R) と円周 |z| = R */}
                <circle
                  cx={planeGeom.cx}
                  cy={planeGeom.cy}
                  r={planeGeom.rPx}
                  fill={
                    data.hitZero !== null
                      ? 'var(--jf-warn-soft)'
                      : data.nearZeroPause !== null
                        ? 'var(--jf-amber-soft)'
                        : 'var(--jf-primary-soft)'
                  }
                  stroke={
                    data.hitZero !== null
                      ? 'var(--jf-warn)'
                      : data.nearZeroPause !== null
                        ? 'var(--jf-amber)'
                        : 'var(--jf-primary)'
                  }
                  strokeWidth="2.3"
                  strokeDasharray={data.hitZero !== null ? '6,4' : undefined}
                />

                {/* 原点 z = 0（f(0) = 2 ≠ 0） */}
                <circle
                  cx={planeGeom.cx}
                  cy={planeGeom.cy}
                  r="3.5"
                  fill="var(--bg-main)"
                  stroke="var(--text-main)"
                  strokeWidth="1.8"
                />

                {/* 零点マーカーと重ならない簡潔ラベル */}
                {data.contributions.map(({ spec, relation }) => {
                  const zx = planeGeom.mapX(spec.re);
                  const zy = planeGeom.mapY(spec.im);
                  const isDup = spec.multiplicity >= 2;
                  const isOn = relation === 'on';
                  const isInside = relation === 'inside';

                  const labelX =
                    spec.id === 'a1'
                      ? zx + 8
                      : spec.id === 'a2'
                        ? zx - 11
                        : zx + 10;
                  const labelY =
                    spec.id === 'a1'
                      ? zy - 9
                      : spec.id === 'a2'
                        ? zy - 9
                        : zy + 4;
                  const labelAnchor = spec.id === 'a2' ? 'end' : 'start';
                  const labelText =
                    isDup && !isPlaneCompact
                      ? `${spec.symbol} (×${spec.multiplicity})`
                      : spec.symbol;

                  return (
                    <g key={`zero-${spec.id}`}>
                      {isOn ? (
                        <>
                          <circle
                            cx={zx}
                            cy={zy}
                            r={isDup ? '11.5' : '9.5'}
                            fill="var(--jf-warn-soft)"
                            stroke="var(--jf-warn)"
                            strokeWidth="1.7"
                            strokeDasharray="3,2"
                          />
                          <line
                            x1={zx - 4.8}
                            y1={zy - 4.8}
                            x2={zx + 4.8}
                            y2={zy + 4.8}
                            stroke="var(--jf-warn)"
                            strokeWidth="2.3"
                            strokeLinecap="round"
                          />
                          <line
                            x1={zx - 4.8}
                            y1={zy + 4.8}
                            x2={zx + 4.8}
                            y2={zy - 4.8}
                            stroke="var(--jf-warn)"
                            strokeWidth="2.3"
                            strokeLinecap="round"
                          />
                        </>
                      ) : (
                        <>
                          {isDup && (
                            <circle
                              cx={zx}
                              cy={zy}
                              r="8.5"
                              fill="none"
                              stroke={isInside ? 'var(--jf-secondary)' : 'var(--jf-muted)'}
                              strokeWidth={isInside ? '1.8' : '1.4'}
                              strokeDasharray={spec.multiplicity === 3 ? '3,2' : undefined}
                            />
                          )}
                          <circle
                            cx={zx}
                            cy={zy}
                            r="4.6"
                            fill={isInside ? 'var(--jf-secondary)' : 'var(--bg-main)'}
                            stroke={isInside ? 'var(--jf-secondary)' : 'var(--jf-muted)'}
                            strokeWidth="2"
                          />
                        </>
                      )}
                      <text
                        x={labelX}
                        y={labelY}
                        textAnchor={labelAnchor}
                        fontSize={isPlaneCompact ? 11 : 11.5}
                        fontWeight="700"
                        className="jf-svg-math"
                        fill={
                          isOn
                            ? 'var(--jf-warn)'
                            : isInside
                              ? 'var(--jf-secondary)'
                              : 'var(--text-sub)'
                        }
                      >
                        {labelText}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* 外枠・軸名 */}
              <rect
                x={planeGeom.dims.padL}
                y={planeGeom.dims.padT}
                width={planeGeom.plotW}
                height={planeGeom.plotH}
                fill="none"
                stroke="var(--text-sub)"
                strokeWidth="1.1"
              />
              <text
                x={planeGeom.dims.padL + planeGeom.plotW * 0.5}
                y={planeGeom.dims.H - 4}
                textAnchor="middle"
                fontSize={planeGeom.dims.labelFs}
                className="jf-svg-math"
                fill="var(--text-sub)"
              >
                Re(z)
              </text>
              <text
                x={12}
                y={planeGeom.dims.padT + planeGeom.plotH * 0.5}
                textAnchor="middle"
                fontSize={planeGeom.dims.labelFs}
                className="jf-svg-math"
                fill="var(--text-sub)"
                transform={`rotate(-90 12 ${planeGeom.dims.padT + planeGeom.plotH * 0.5})`}
              >
                Im(z)
              </text>
            </svg>
          </div>

          <p
            className={`jf-mini-hint${
              data.hitZero !== null ? ' is-warn' : data.nearZeroPause !== null ? '' : ' is-info'
            }`}
          >
            {data.hitZero !== null ? (
              <>
                円周が零点 <MathInline tex={data.hitZero.symbolTex} />（重複度{' '}
                <MathInline tex={`${data.hitZero.multiplicity}`} />）上を通ります。基本形(1)の仮定外ですが、偏角{' '}
                <MathInline tex={`\\theta ${data.hitZero.argTex}`} />（
                {formatAngleDeg(data.hitZero.arg)}）での対数特異性は可積分で、広義積分を用いる一般形(2)が有効です（通常の数値積分は行いません）。
              </>
            ) : data.nearZeroPause !== null && data.enclosedCount !== null ? (
              <>
                零点 <MathInline tex={data.nearZeroPause.symbolTex} />（
                <MathInline tex={`\\lvert ${data.nearZeroPause.symbolTex}\\rvert = ${data.nearZeroPause.abs.toFixed(2)}`} />
                ）に近接（差 <MathInline tex={data.distToNearestZeroRadius.toFixed(2)} />）しているため、誤差を避けて通常の数値積分のみを休止しています。境界上ではないため定理 14.2 の基本形(1)はそのまま有効です。
              </>
            ) : (
              <>
                点線円は零点半径 <MathInline tex="0.80,\ 1.50,\ 2.50" /> です。
                <MathInline tex="a_2 = -0.9 + 1.2i" /> は現在{' '}
                {m >= 2 ? (
                  <>
                    <MathInline tex={`m = ${m}`} /> 重零点（二重リング表示）
                  </>
                ) : (
                  <>
                    単零点（<MathInline tex="m = 1" />）
                  </>
                )}
                で、原点では <MathInline tex="f(0) = 2 \ne 0" /> です。
              </>
            )}
          </p>

          <div className="jf-legend" aria-label="複素 z 平面の凡例">
            <span className="jf-legend-item">
              <span className="jf-swatch-line" style={{ backgroundColor: 'var(--jf-primary)' }} aria-hidden="true" />
              <span>円周 <MathInline tex="\lvert z\rvert = R" /></span>
            </span>
            <span className="jf-legend-item">
              <span className="jf-swatch-dot" style={{ backgroundColor: 'var(--jf-secondary)' }} aria-hidden="true" />
              <span>円内の零点</span>
            </span>
            <span className="jf-legend-item">
              <span className="jf-swatch-double" style={{ color: 'var(--jf-secondary)' }} aria-hidden="true" />
              <span>重複零点（<MathInline tex="m \ge 2" />）</span>
            </span>
            <span className="jf-legend-item">
              <span className="jf-swatch-ring" style={{ color: 'var(--jf-muted)' }} aria-hidden="true" />
              <span>円外の零点</span>
            </span>
            <span className="jf-legend-item">
              <span className="jf-swatch-cross" aria-hidden="true">×</span>
              <span>円周上の零点（対数特異点）</span>
            </span>
          </div>
        </div>

        {/* 右パネル：成長グラフ／被積分関数グラフ切替 */}
        <div className="jf-plot-card">
          <div className="jf-plot-head">
            <span className="jf-plot-heading">
              {rightTab === 'growth' ? (
                <>
                  半径 <MathInline tex="R" /> と対数和・増大度の比較
                </>
              ) : (
                <>
                  円周上の被積分関数 <MathInline tex="\log\lvert f(Re^{i\theta})\rvert" />
                </>
              )}
            </span>
            <div className="jf-segmented" role="group" aria-label="右グラフの表示切替">
              <button
                type="button"
                className={`jf-segmented-btn${rightTab === 'growth' ? ' is-active' : ''}`}
                aria-pressed={rightTab === 'growth'}
                onClick={() => setRightTab('growth')}
              >
                増大と対数和
              </button>
              <button
                type="button"
                className={`jf-segmented-btn${rightTab === 'integrand' ? ' is-active' : ''}`}
                aria-pressed={rightTab === 'integrand'}
                onClick={() => setRightTab('integrand')}
              >
                円周の被積分関数
              </button>
            </div>
          </div>

          <div ref={chartWrapRef} className="jf-svg-wrap">
            {rightTab === 'growth' ? (
              <svg
                className="jf-svg"
                viewBox={`0 0 ${growthGeom.dims.W} ${growthGeom.dims.H}`}
                role="img"
                aria-label={`半径 R に対するイェンセンの公式の右辺対数和、標本最大値による対数和の上界の近似、および現在半径 R = ${data.R.toFixed(2)} の位置を示すグラフ。`}
              >
                <defs>
                  <clipPath id={growthClipId}>
                    <rect
                      x={growthGeom.dims.padL}
                      y={growthGeom.dims.padT}
                      width={growthGeom.plotW}
                      height={growthGeom.plotH}
                    />
                  </clipPath>
                </defs>

                <rect
                  x={growthGeom.dims.padL}
                  y={growthGeom.dims.padT}
                  width={growthGeom.plotW}
                  height={growthGeom.plotH}
                  fill="var(--bg-sub)"
                />

                {/* 目盛り・格子 */}
                {growthGeom.xTicks.map((xv) => {
                  const px = growthGeom.mapX(xv);
                  return (
                    <g key={`gx-${xv}`}>
                      <line
                        x1={px}
                        y1={growthGeom.dims.padT}
                        x2={px}
                        y2={growthGeom.dims.padT + growthGeom.plotH}
                        stroke="var(--jf-grid)"
                        strokeWidth="1"
                      />
                      <text
                        x={px}
                        y={growthGeom.dims.padT + growthGeom.plotH + 15}
                        textAnchor="middle"
                        fontSize={growthGeom.dims.tickFs}
                        className="jf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(xv)}
                      </text>
                    </g>
                  );
                })}

                {growthGeom.yTicks.map((yv) => {
                  const py = growthGeom.mapY(yv);
                  const isZero = yv === 0;
                  return (
                    <g key={`gy-${yv}`}>
                      <line
                        x1={growthGeom.dims.padL}
                        y1={py}
                        x2={growthGeom.dims.padL + growthGeom.plotW}
                        y2={py}
                        stroke={isZero ? 'var(--jf-axis)' : 'var(--jf-grid)'}
                        strokeWidth={isZero ? '1.2' : '1'}
                      />
                      <text
                        x={growthGeom.dims.padL - 7}
                        y={py + 4}
                        textAnchor="end"
                        fontSize={growthGeom.dims.tickFs}
                        className="jf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(yv)}
                      </text>
                    </g>
                  );
                })}

                <g clipPath={`url(#${growthClipId})`}>
                  {/* 零点半径 R = 0.80, 1.50, 2.50 の縦ガイド */}
                  {data.zeros.map((z) => {
                    const gx = growthGeom.mapX(z.abs);
                    const isHit = data.hitZero !== null && data.hitZero.id === z.id;
                    return (
                      <line
                        key={`gz-${z.id}`}
                        x1={gx}
                        y1={growthGeom.dims.padT}
                        x2={gx}
                        y2={growthGeom.dims.padT + growthGeom.plotH}
                        stroke={isHit ? 'var(--jf-warn)' : 'var(--jf-muted)'}
                        strokeWidth={isHit ? '1.6' : '1.1'}
                        strokeDasharray="3,3"
                        opacity={isHit ? '0.95' : '0.65'}
                      />
                    );
                  })}

                  {/* 比較用：m = 1（単零点）の対数和曲線（m >= 2 時のみ薄く表示） */}
                  {m > 1 && (
                    <path
                      d={growthGeom.baseM1Path}
                      fill="none"
                      stroke="var(--jf-muted)"
                      strokeWidth="1.6"
                      strokeDasharray="2,3"
                    />
                  )}

                  {/* 最大値による対数和の上界の近似：log M(R) - log|f(0)|（360点標本最大値） */}
                  <path
                    d={growthGeom.maxModPath}
                    fill="none"
                    stroke="var(--jf-primary)"
                    strokeWidth="2"
                    strokeDasharray="6,4"
                  />

                  {/* 解析式（右辺の対数和）：Σ_{|a_k| < R} log(R / |a_k|) */}
                  <path
                    d={growthGeom.jensenPath}
                    fill="none"
                    stroke="var(--jf-secondary)"
                    strokeWidth="2.5"
                  />

                  {/* 現在半径 R の縦プローブ線 */}
                  <line
                    x1={growthGeom.mapX(data.R)}
                    y1={growthGeom.dims.padT}
                    x2={growthGeom.mapX(data.R)}
                    y2={growthGeom.dims.padT + growthGeom.plotH}
                    stroke={
                      data.hitZero !== null
                        ? 'var(--jf-warn)'
                        : data.nearZeroPause !== null
                          ? 'var(--jf-amber)'
                          : 'var(--jf-rose)'
                    }
                    strokeWidth="1.5"
                    strokeDasharray="4,3"
                  />

                  {/* 現在の log M(R) - log|f(0)| の近似マーカー（720点標本最大値・四角） */}
                  <rect
                    x={growthGeom.mapX(data.R) - 3.8}
                    y={growthGeom.mapY(data.maxModExcess) - 3.8}
                    width="7.6"
                    height="7.6"
                    fill="var(--bg-main)"
                    stroke="var(--jf-primary)"
                    strokeWidth="2"
                  />

                  {/* 現在点マーカー：通常時は数値積分（菱形）、境界一致時は中抜き赤丸（一般形(2)・数値積分なし） */}
                  {data.hitZero !== null ? (
                    <circle
                      cx={growthGeom.mapX(data.R)}
                      cy={growthGeom.mapY(data.continuousLimitLogSum)}
                      r="5.5"
                      fill="var(--bg-main)"
                      stroke="var(--jf-warn)"
                      strokeWidth="2.3"
                    />
                  ) : data.numericLhs !== null ? (
                    <polygon
                      points={`${growthGeom.mapX(data.R)},${growthGeom.mapY(data.numericLhs) - 6} ${growthGeom.mapX(data.R) + 6},${growthGeom.mapY(data.numericLhs)} ${growthGeom.mapX(data.R)},${growthGeom.mapY(data.numericLhs) + 6} ${growthGeom.mapX(data.R) - 6},${growthGeom.mapY(data.numericLhs)}`}
                      fill="var(--jf-rose)"
                      stroke="var(--bg-main)"
                      strokeWidth="1.4"
                    />
                  ) : (
                    data.analyticLogSum !== null && (
                      <circle
                        cx={growthGeom.mapX(data.R)}
                        cy={growthGeom.mapY(data.analyticLogSum)}
                        r="4.8"
                        fill="var(--jf-amber)"
                        stroke="var(--bg-main)"
                        strokeWidth="1.5"
                      />
                    )
                  )}
                </g>

                {/* 外枠・軸名 */}
                <rect
                  x={growthGeom.dims.padL}
                  y={growthGeom.dims.padT}
                  width={growthGeom.plotW}
                  height={growthGeom.plotH}
                  fill="none"
                  stroke="var(--text-sub)"
                  strokeWidth="1.1"
                />
                <text
                  x={growthGeom.dims.padL + growthGeom.plotW * 0.5}
                  y={growthGeom.dims.H - 4}
                  textAnchor="middle"
                  fontSize={growthGeom.dims.labelFs}
                  className="jf-svg-math"
                  fill="var(--text-sub)"
                >
                  半径 R
                </text>
                <text
                  x={12}
                  y={growthGeom.dims.padT + growthGeom.plotH * 0.5}
                  textAnchor="middle"
                  fontSize={growthGeom.dims.labelFs}
                  className="jf-svg-math"
                  fill="var(--text-sub)"
                  transform={`rotate(-90 12 ${growthGeom.dims.padT + growthGeom.plotH * 0.5})`}
                >
                  対数差
                </text>
              </svg>
            ) : (
              <svg
                className="jf-svg"
                viewBox={`0 0 ${integrandGeom.dims.W} ${integrandGeom.dims.H}`}
                role="img"
                aria-label={`半径 R = ${data.R.toFixed(2)} の円周上における被積分関数 log|f(R e^{iθ})| と水平基準線 log|f(0)| のグラフ。${data.hitZero !== null ? `零点 ${data.hitZero.symbol} の偏角で負の無限大へ発散する対数特異性がありますが、広義積分は絶対収束します（通常の数値積分は行いません）。` : data.nearZeroPause !== null ? `零点 ${data.nearZeroPause.symbol} の近傍のため通常の数値積分と緑の平均線を休止しています。` : ''}`}
              >
                <defs>
                  <clipPath id={integrandClipId}>
                    <rect
                      x={integrandGeom.dims.padL}
                      y={integrandGeom.dims.padT}
                      width={integrandGeom.plotW}
                      height={integrandGeom.plotH}
                    />
                  </clipPath>
                </defs>

                <rect
                  x={integrandGeom.dims.padL}
                  y={integrandGeom.dims.padT}
                  width={integrandGeom.plotW}
                  height={integrandGeom.plotH}
                  fill="var(--bg-sub)"
                />

                {/* 横軸目盛り：0, π/2, π, 3π/2, 2π */}
                {[
                  { val: 0, label: '0' },
                  { val: Math.PI * 0.5, label: 'π/2' },
                  { val: Math.PI, label: 'π' },
                  { val: Math.PI * 1.5, label: '3π/2' },
                  { val: TWO_PI, label: '2π' }
                ].map((tk) => {
                  const px = integrandGeom.mapX(tk.val);
                  return (
                    <g key={`tx-${tk.label}`}>
                      <line
                        x1={px}
                        y1={integrandGeom.dims.padT}
                        x2={px}
                        y2={integrandGeom.dims.padT + integrandGeom.plotH}
                        stroke="var(--jf-grid)"
                        strokeWidth="1"
                      />
                      <text
                        x={px}
                        y={integrandGeom.dims.padT + integrandGeom.plotH + 15}
                        textAnchor="middle"
                        fontSize={integrandGeom.dims.tickFs}
                        className="jf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {tk.label}
                      </text>
                    </g>
                  );
                })}

                {/* 縦軸目盛り */}
                {integrandGeom.yTicks.map((yv) => {
                  const py = integrandGeom.mapY(yv);
                  const isZero = yv === 0;
                  return (
                    <g key={`ty-${yv}`}>
                      <line
                        x1={integrandGeom.dims.padL}
                        y1={py}
                        x2={integrandGeom.dims.padL + integrandGeom.plotW}
                        y2={py}
                        stroke={isZero ? 'var(--jf-axis)' : 'var(--jf-grid)'}
                        strokeWidth={isZero ? '1.2' : '1'}
                      />
                      <text
                        x={integrandGeom.dims.padL - 7}
                        y={py + 4}
                        textAnchor="end"
                        fontSize={integrandGeom.dims.tickFs}
                        className="jf-svg-math"
                        fill="var(--text-sub)"
                      >
                        {formatAxisTick(yv)}
                      </text>
                    </g>
                  );
                })}

                <g clipPath={`url(#${integrandClipId})`}>
                  {/* 半径一致時の特異点偏角の縦漸近線 */}
                  {data.hitZero !== null &&
                    (data.hitZero.arg === 0 ? [0, TWO_PI] : [data.hitZero.arg]).map((sa, idx) => (
                      <line
                        key={`sing-${idx}`}
                        x1={integrandGeom.mapX(sa)}
                        y1={integrandGeom.dims.padT}
                        x2={integrandGeom.mapX(sa)}
                        y2={integrandGeom.dims.padT + integrandGeom.plotH}
                        stroke="var(--jf-warn)"
                        strokeWidth="1.7"
                        strokeDasharray="4,3"
                      />
                    ))}

                  {/* 基準線：log|f(0)| = log 2 */}
                  <line
                    x1={integrandGeom.dims.padL}
                    y1={integrandGeom.mapY(data.logAbsF0)}
                    x2={integrandGeom.dims.padL + integrandGeom.plotW}
                    y2={integrandGeom.mapY(data.logAbsF0)}
                    stroke="var(--jf-muted)"
                    strokeWidth="1.8"
                    strokeDasharray="5,4"
                  />

                  {/* 円周対数平均 I_num(R)（通常時のみ描画） */}
                  {data.numericMean !== null && (
                    <line
                      x1={integrandGeom.dims.padL}
                      y1={integrandGeom.mapY(data.numericMean)}
                      x2={integrandGeom.dims.padL + integrandGeom.plotW}
                      y2={integrandGeom.mapY(data.numericMean)}
                      stroke="var(--jf-secondary)"
                      strokeWidth="2.1"
                    />
                  )}

                  {/* 被積分関数曲線 log|f(R e^{iθ})| */}
                  <path
                    d={integrandGeom.pathD}
                    fill="none"
                    stroke="var(--jf-primary)"
                    strokeWidth="2.2"
                  />

                  {/* 下端クリップ（対数特異点・深い谷）の下向き三角マーカー */}
                  {integrandGeom.bottomExits.map((ex, idx) => {
                    const px = integrandGeom.mapX(ex);
                    const py = integrandGeom.dims.padT + integrandGeom.plotH - 2;
                    return (
                      <polygon
                        key={`bex-${idx}`}
                        points={`${px.toFixed(1)},${py.toFixed(1)} ${(px - 4.5).toFixed(1)},${(py - 7).toFixed(1)} ${(px + 4.5).toFixed(1)},${(py - 7).toFixed(1)}`}
                        fill="var(--jf-warn)"
                      />
                    );
                  })}
                </g>

                {/* 外枠・軸名 */}
                <rect
                  x={integrandGeom.dims.padL}
                  y={integrandGeom.dims.padT}
                  width={integrandGeom.plotW}
                  height={integrandGeom.plotH}
                  fill="none"
                  stroke="var(--text-sub)"
                  strokeWidth="1.1"
                />
                <text
                  x={integrandGeom.dims.padL + integrandGeom.plotW * 0.5}
                  y={integrandGeom.dims.H - 4}
                  textAnchor="middle"
                  fontSize={integrandGeom.dims.labelFs}
                  className="jf-svg-math"
                  fill="var(--text-sub)"
                >
                  偏角 θ
                </text>
                <text
                  x={12}
                  y={integrandGeom.dims.padT + integrandGeom.plotH * 0.5}
                  textAnchor="middle"
                  fontSize={integrandGeom.dims.labelFs}
                  className="jf-svg-math"
                  fill="var(--text-sub)"
                  transform={`rotate(-90 12 ${integrandGeom.dims.padT + integrandGeom.plotH * 0.5})`}
                >
                  log |f|
                </text>
              </svg>
            )}
          </div>

          <p
            className={`jf-mini-hint${
              rightTab === 'integrand'
                ? data.hitZero !== null
                  ? ' is-warn'
                  : data.nearZeroPause !== null
                    ? ''
                    : ' is-info'
                : ' is-info'
            }`}
          >
            {rightTab === 'growth' ? (
              <>
                実線（解析式の対数和）の傾きは <MathInline tex="R" /> 軸では <MathInline tex="n/R" />、
                <MathInline tex="\log R" /> に対しては円内零点数 <MathInline tex="n" />（重複度込み、零点半径を除き閉円板と一致）です。零点半径{' '}
                <MathInline tex="0.80,\ 1.50,\ 2.50" /> を跨ぐごとに、<MathInline tex="\log R" /> での傾きが重複度（
                <MathInline tex={`1,\\ ${m},\\ 1`} />）だけ段階的に跳びます。破線は最大値による対数和の上界{' '}
                <MathInline tex="\log M(R) - \log\lvert f(0)\rvert" /> の近似（360 点標本最大値）です。
              </>
            ) : data.hitZero !== null ? (
              <>
                零点 <MathInline tex={data.hitZero.symbolTex} /> の偏角{' '}
                <MathInline tex={`\\theta ${data.hitZero.argTex}`} />（
                {formatAngleDeg(data.hitZero.arg)}）でのみ{' '}
                <MathInline tex="\log\lvert f(Re^{i\theta})\rvert \to -\infty" /> となります（下向き三角は表示枠外）。この対数特異点は広義可積分で一般形(2)が成り立ちますが、円周上では通常の数値積分を行わず緑の平均線も非表示です。
              </>
            ) : data.nearZeroPause !== null ? (
              <>
                零点 <MathInline tex={data.nearZeroPause.symbolTex} /> の偏角付近に鋭い負の谷が現れています。誤差を避けて通常の数値積分を休止しているため緑の平均線も休止していますが、基本形(1)は有効で、理論上の 1 周平均と破線{' '}
                <MathInline tex="\log\lvert f(0)\rvert" /> の差は右辺の対数和に一致します。
              </>
            ) : (
              <>
                理論上、青い波の 1 周平均と破線 <MathInline tex="\log\lvert f(0)\rvert = \log 2" />{' '}
                の差が右辺の対数和に一致します。緑の実線は 4096 点台形則による円周対数平均の数値近似です。
              </>
            )}
          </p>

          <div className="jf-legend" aria-label="右グラフの凡例">
            {rightTab === 'growth' ? (
              <>
                <span className="jf-legend-item">
                  <span className="jf-swatch-line" style={{ backgroundColor: 'var(--jf-secondary)' }} aria-hidden="true" />
                  <span>対数和（解析式）</span>
                </span>
                <span className="jf-legend-item">
                  <span className="jf-swatch-dashed" style={{ color: 'var(--jf-primary)' }} aria-hidden="true" />
                  <span>上界の近似 <MathInline tex="\log M(R)-\log\lvert f(0)\rvert" />（標本最大値）</span>
                </span>
                {data.hitZero !== null ? (
                  <span className="jf-legend-item">
                    <span className="jf-swatch-ring" style={{ color: 'var(--jf-warn)' }} aria-hidden="true" />
                    <span>対数和（一般形・数値積分なし）</span>
                  </span>
                ) : data.nearZeroPause !== null ? (
                  <span className="jf-legend-item">
                    <span className="jf-swatch-dot" style={{ backgroundColor: 'var(--jf-amber)' }} aria-hidden="true" />
                    <span>解析式（通常の数値積分を休止）</span>
                  </span>
                ) : (
                  <span className="jf-legend-item">
                    <span className="jf-swatch-diamond" style={{ backgroundColor: 'var(--jf-rose)' }} aria-hidden="true" />
                    <span>現在の数値積分（通常時）</span>
                  </span>
                )}
                {m > 1 && (
                  <span className="jf-legend-item">
                    <span className="jf-swatch-dotted" style={{ color: 'var(--jf-muted)' }} aria-hidden="true" />
                    <span>比較：<MathInline tex="m = 1" /> の対数和</span>
                  </span>
                )}
              </>
            ) : (
              <>
                <span className="jf-legend-item">
                  <span className="jf-swatch-line" style={{ backgroundColor: 'var(--jf-primary)' }} aria-hidden="true" />
                  <span><MathInline tex="\log\lvert f(Re^{i\theta})\rvert" /></span>
                </span>
                <span className="jf-legend-item">
                  <span className="jf-swatch-line" style={{ backgroundColor: 'var(--jf-secondary)' }} aria-hidden="true" />
                  <span>円周対数平均（数値積分・通常時）</span>
                </span>
                <span className="jf-legend-item">
                  <span className="jf-swatch-dashed" style={{ color: 'var(--jf-muted)' }} aria-hidden="true" />
                  <span>基準 <MathInline tex="\log\lvert f(0)\rvert" /></span>
                </span>
                <span className="jf-legend-item">
                  <span className="jf-swatch-tri" style={{ color: 'var(--jf-warn)' }} aria-hidden="true">▼</span>
                  <span>枠外（<MathInline tex="y < -4.5" />／発散）</span>
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 下段 2 カラム（左：操作と各零点の内訳 / 右：イェンセンの公式の読み取り） */}
      <div className="jf-bottom-grid">
        {/* 操作パネル */}
        <div className="jf-card">
          <h5 className="jf-card-title">パラメータ操作と零点ごとの寄与</h5>

          <div className="jf-control-block">
            <label htmlFor={rSliderId} className="jf-control-label">
              <span>円周の半径 <MathInline tex="R" /></span>
              <span className="jf-mono">R = {data.R.toFixed(2)}</span>
            </label>
            <input
              id={rSliderId}
              type="range"
              className="jf-slider"
              min={R_MIN}
              max={R_MAX}
              step={R_STEP}
              value={data.R}
              onChange={(e) => setR(snapR(Number(e.target.value)))}
            />
            <div className="jf-btn-row" role="group" aria-label="半径 R のクイック選択">
              {QUICK_RADII.map((q) => {
                const active = Math.abs(data.R - q.value) < 1e-6;
                return (
                  <button
                    key={q.label}
                    type="button"
                    className={`jf-chip-btn is-sm${active ? ' is-active' : ''}${q.isZeroRadius ? ' is-boundary' : ''}`}
                    aria-pressed={active}
                    onClick={() => setR(q.value)}
                  >
                    {q.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="jf-control-block">
            <div className="jf-control-label">
              <span>零点 <MathInline tex="a_2 = -0.9 + 1.2i" /> の重複度 <MathInline tex="m" /></span>
              <span className="jf-mono">m = {m}（総次数 {2 + m}）</span>
            </div>
            <div className="jf-segmented" role="group" aria-label="零点 a2 の重複度選択">
              {([1, 2, 3] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`jf-segmented-btn${m === opt ? ' is-active' : ''}`}
                  aria-pressed={m === opt}
                  onClick={() => setM(opt)}
                >
                  {opt === 1 ? 'm = 1（単零点）' : opt === 2 ? 'm = 2（2重・標準）' : 'm = 3（3重）'}
                </button>
              ))}
            </div>
          </div>

          <div className="jf-poly-box">
            <div className="jf-poly-label">対象多項式（<MathInline tex="f_m(0) = 2" />）</div>
            <div className="jf-poly-formula">
              <MathInline tex={polyTex} />
            </div>
          </div>

          <div className="jf-zero-list" aria-label="各零点の配置と対数寄与">
            {data.contributions.map(({ spec, relation, contribution }) => (
              <div
                key={`row-${spec.id}`}
                className={`jf-zero-row${relation === 'on' ? ' is-warn' : relation === 'inside' ? ' is-inside' : ''}`}
              >
                <div className="jf-zero-meta">
                  <span className="jf-zero-name">
                    <MathInline tex={`${spec.symbolTex} = ${spec.coordTex}`} />
                  </span>
                  <span className="jf-zero-sub">
                    <MathInline tex={`\\lvert ${spec.symbolTex}\\rvert = ${spec.abs.toFixed(2)}`} />・重複度{' '}
                    {spec.multiplicity}
                  </span>
                </div>
                <div className="jf-zero-contrib">
                  <span
                    className={`jf-kind-tag ${
                      relation === 'on' ? 'is-warn' : relation === 'inside' ? 'is-exact' : 'is-muted'
                    }`}
                  >
                    {relation === 'on' ? '円周上' : relation === 'inside' ? '円内' : '円外'}
                  </span>
                  <span className="jf-mono">
                    {relation === 'on'
                      ? '項の極限 0'
                      : contribution !== null
                        ? `${formatSigned(contribution, 5)}`
                        : '—'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 読み取り・数値積分と解析式の比較カード */}
        <div className="jf-card">
          <h5 className="jf-card-title">イェンセンの公式の読み取りと検算</h5>

          <div className="jf-subhead">
            <span>左辺の分離（円周対数平均と <MathInline tex="\log\lvert f(0)\rvert" />）</span>
            <span
              className={`jf-kind-tag ${
                data.hitZero !== null
                  ? 'is-warn'
                  : data.nearZeroPause !== null
                    ? 'is-amber'
                    : 'is-approx'
              }`}
            >
              {data.hitZero !== null
                ? '一般形・数値積分なし'
                : data.nearZeroPause !== null
                  ? '通常の数値積分を休止'
                  : '4096点台形則'}
            </span>
          </div>

          <dl className="jf-readout-list">
            <div className="jf-readout-row">
              <dt className="jf-readout-key">
                原点の対数 <MathInline tex="\log\lvert f(0)\rvert = \log 2" />（解析式）
              </dt>
              <dd className="jf-readout-val">{formatSigned(data.logAbsF0, 5)}</dd>
            </div>

            <div className="jf-readout-row">
              <dt className="jf-readout-key">
                円周対数平均 <MathInline tex="\frac{1}{2\pi}\int_0^{2\pi}\log\lvert f(Re^{i\theta})\rvert\,d\theta" />
              </dt>
              <dd
                className={`jf-readout-val${
                  data.hitZero !== null
                    ? ' is-warn'
                    : data.nearZeroPause !== null
                      ? ' is-amber'
                      : ' is-primary'
                }`}
              >
                {data.hitZero !== null
                  ? '未評価（広義積分）'
                  : data.nearZeroPause !== null
                    ? '休止（零点近傍）'
                    : data.numericMean !== null
                      ? formatSigned(data.numericMean, 5)
                      : '—'}
              </dd>
            </div>

            <div className="jf-readout-row is-highlight">
              <dt className="jf-readout-key">
                左辺の差（数値積分 − <MathInline tex="\log\lvert f(0)\rvert" />）
              </dt>
              <dd
                className={`jf-readout-val${
                  data.hitZero !== null
                    ? ' is-warn'
                    : data.nearZeroPause !== null
                      ? ' is-amber'
                      : ' is-rose'
                }`}
              >
                {data.hitZero !== null
                  ? '未評価（一般形(2)）'
                  : data.nearZeroPause !== null
                    ? '休止（零点近傍）'
                    : data.numericLhs !== null
                      ? formatSigned(data.numericLhs, 5)
                      : '—'}
              </dd>
            </div>
          </dl>

          {data.hitZero !== null ? (
            <>
              <div className="jf-subhead">
                <span>境界上（<MathInline tex={`R = ${data.hitZero.abs.toFixed(2)}`} />）の一般形(2)と左右極限</span>
                <span className="jf-kind-tag is-warn">境界上・一般形(2)</span>
              </div>

              <dl className="jf-readout-list">
                <div className="jf-readout-row">
                  <dt className="jf-readout-key">
                    左極限（<MathInline tex={`R \\to ${data.hitZero.abs.toFixed(2)}-`} />）：円内零点数（重複度込み）・対数和の <MathInline tex="\log R" /> に対する傾き
                  </dt>
                  <dd className="jf-readout-val">
                    {data.leftLimitCount} 個（傾き {data.leftLimitCount}）
                  </dd>
                </div>

                <div className="jf-readout-row">
                  <dt className="jf-readout-key">
                    右極限（<MathInline tex={`R \\to ${data.hitZero.abs.toFixed(2)}+`} />）：円内零点数（重複度込み）・対数和の <MathInline tex="\log R" /> に対する傾き
                  </dt>
                  <dd className="jf-readout-val is-warn">
                    {data.rightLimitCount} 個（傾き {data.rightLimitCount}）
                  </dd>
                </div>

                <div className="jf-readout-row">
                  <dt className="jf-readout-key">
                    一般形(2)の対数和（極限と一致）
                  </dt>
                  <dd className="jf-readout-val is-secondary">
                    {formatSigned(data.continuousLimitLogSum, 5)}
                  </dd>
                  <dd className="jf-readout-sub">
                    対数和に <MathInline tex="\log 2" /> を足すと、広義積分による円周対数平均{' '}
                    <span className="jf-mono">
                      {formatSigned(data.logAbsF0 + data.continuousLimitLogSum, 5)}
                    </span>{' '}
                    を得ます。左右から近づけた円周対数平均の極限もこの値です。境界零点の項の寄与は極限 0 で、円周上では通常の数値積分を行いません。偏角での対数特異性とは別に広義積分は絶対収束し、対数和の{' '}
                    <MathInline tex="\log R" /> に対する傾きは +{data.hitZero.multiplicity} 跳びます。
                  </dd>
                </div>
              </dl>

              <div className="jf-subhead">
                <span>最大値による対数和の上界（数値近似）</span>
                <span className="jf-kind-tag is-approx">720点標本最大値</span>
              </div>

              <dl className="jf-readout-list">
                <div className="jf-readout-row">
                  <dt className="jf-readout-key">
                    上界の近似 <MathInline tex="\log M(R) - \log\lvert f(0)\rvert" />
                  </dt>
                  <dd className="jf-readout-val is-primary">
                    {formatSigned(data.maxModExcess, 5)}
                  </dd>
                  <dd className="jf-readout-sub">
                    余裕幅（上界の近似値 − 一般形(2)の対数和）={' '}
                    <span className="jf-mono">
                      {formatSigned(data.maxModExcess - data.continuousLimitLogSum, 5)}
                    </span>{' '}
                    （真の最大値を使えば 0 以上）
                  </dd>
                </div>
              </dl>
            </>
          ) : (
            <>
              <div className="jf-subhead">
                <span>右辺の対数和（零点から計算する解析式）</span>
                <span className="jf-kind-tag is-exact">解析式（厳密）</span>
              </div>

              <dl className="jf-readout-list">
                <div className="jf-readout-row">
                  <dt className="jf-readout-key">
                    円内の零点個数 <MathInline tex="n" />（重複度込み、零点半径を除き閉円板と一致）
                  </dt>
                  <dd className="jf-readout-val">
                    {data.enclosedCount !== null ? `${data.enclosedCount} 個` : '—'}
                  </dd>
                </div>

                <div className="jf-readout-row is-highlight">
                  <dt className="jf-readout-key">
                    右辺の対数和 <MathInline tex="\sum_{\lvert a_k\rvert < R}\log(R/\lvert a_k\rvert)" />
                  </dt>
                  <dd className="jf-readout-val is-secondary">
                    {data.analyticLogSum !== null ? formatSigned(data.analyticLogSum, 5) : '—'}
                  </dd>
                  {data.analyticMean !== null && (
                    <dd className="jf-readout-sub">
                      理論対数平均 <MathInline tex="\log\lvert f(0)\rvert + \text{右辺}" /> ={' '}
                      <span className="jf-mono">{formatSigned(data.analyticMean, 5)}</span>
                    </dd>
                  )}
                </div>

                <div className="jf-readout-row">
                  <dt className="jf-readout-key">
                    数値積分左辺と解析式右辺の絶対差
                  </dt>
                  <dd className="jf-readout-val">
                    {data.numericGap !== null
                      ? formatSmallError(data.numericGap)
                      : '—（通常の数値積分を休止）'}
                  </dd>
                </div>
              </dl>

              <div className="jf-subhead">
                <span>最大値による対数和の上界（数値近似）</span>
                <span className="jf-kind-tag is-approx">720点標本最大値</span>
              </div>

              <dl className="jf-readout-list">
                <div className="jf-readout-row">
                  <dt className="jf-readout-key">
                    上界の近似 <MathInline tex="\log M(R) - \log\lvert f(0)\rvert" />
                  </dt>
                  <dd className="jf-readout-val is-primary">
                    {formatSigned(data.maxModExcess, 5)}
                  </dd>
                  {data.analyticLogSum !== null && (
                    <dd className="jf-readout-sub">
                      余裕幅（上界の近似値 − 対数和）={' '}
                      <span className="jf-mono">
                        {formatSigned(data.maxModExcess - data.analyticLogSum, 5)}
                      </span>{' '}
                      （真の最大値を使えば 0 以上）
                    </dd>
                  )}
                </div>
              </dl>
            </>
          )}

          {/* 動的解説ボックス */}
          <div
            className={`jf-insight-box${
              data.hitZero !== null ? ' is-warn' : data.nearZeroPause !== null ? ' is-amber' : ''
            }`}
          >
            {data.hitZero !== null ? (
              <>
                <strong>境界上での一般形(2)と対数特異性：</strong>
                半径 <MathInline tex={`R = ${data.hitZero.abs.toFixed(2)}`} /> の円周が零点{' '}
                <MathInline tex={data.hitZero.symbolTex} /> を通るため基本形(1)は使えません。一般形(2)では、広義積分による円周対数平均は対数和に{' '}
                <MathInline tex="\log 2" /> を足した値です。通常の数値積分は休止します。零点の重複度だけ、円内零点数と対数和の{' '}
                <MathInline tex="\log R" /> に対する傾きは左極限 {data.leftLimitCount} から右極限{' '}
                {data.rightLimitCount} へ跳びます。
              </>
            ) : data.nearZeroPause !== null ? (
              <>
                <strong>零点近傍での数値積分休止：</strong>
                半径 <MathInline tex={`R = ${data.R.toFixed(2)}`} /> は境界上ではないため定理 14.2 の基本形(1)はそのまま有効であり、右辺の対数和と理論対数平均も確定しています。被積分関数の鋭い負の谷による誤差を避けるため、通常の数値積分のみを休止しています。
              </>
            ) : data.R < 0.8 ? (
              <>
                <strong>零点が円内にない領域（<MathInline tex="R < 0.80" />）：</strong>
                開円板内に零点がないため右辺は厳密に <MathInline tex="0" /> となり、円周対数平均は{' '}
                <MathInline tex="\log\lvert f(0)\rvert = \log 2" /> に一致します（調和関数の平均値性質）。
              </>
            ) : data.R < 1.5 ? (
              <>
                <strong>零点 <MathInline tex="a_2" /> の手前（<MathInline tex="0.80 < R < 1.50" />）：</strong>
                円内にあるのは単零点 <MathInline tex="a_1" /> のみで、対数和の <MathInline tex="\log R" /> に対する傾きは{' '}
                <MathInline tex="1" /> です。円外にある <MathInline tex="a_2" /> の重複度{' '}
                <MathInline tex="m" /> を変えても、対数和と円周対数平均は変わりません（波形自体は変化します）。
              </>
            ) : data.R < 2.5 ? (
              <>
                <strong>零点 <MathInline tex="a_2" /> を取り込んだ領域（<MathInline tex="1.50 < R < 2.50" />）：</strong>
                <MathInline tex="R = 1.50" /> を越えて零点 <MathInline tex="a_2" />（重複度{' '}
                <MathInline tex={`m = ${m}`} />）を取り込んだため、対数和の <MathInline tex="\log R" /> に対する傾きは{' '}
                <MathInline tex="1" /> から {data.enclosedCount !== null ? `${data.enclosedCount}` : ''} へ段階的に増します。この例では{' '}
                <MathInline tex="m" /> を増やすと最大値による対数和の上界の近似も大きくなります。
              </>
            ) : (
              <>
                <strong>すべての零点を取り込んだ領域（<MathInline tex="R > 2.50" />）：</strong>
                <MathInline tex="R = 1.50" /> で零点 <MathInline tex="a_2" />（重複度{' '}
                <MathInline tex={`m = ${m}`} />）、さらに <MathInline tex="R = 2.50" /> で最後の単零点{' '}
                <MathInline tex="a_3" /> の寄与も加わり、対数和の <MathInline tex="\log R" /> に対する傾きは段階的に{' '}
                {data.enclosedCount !== null ? `${data.enclosedCount}` : ''} となります。この例では{' '}
                <MathInline tex="m" /> を増やすと、対数和とともに最大値による対数和の上界の近似も大きくなる様子が観察できます。
              </>
            )}
          </div>
        </div>
      </div>

      {/* 観察の問い */}
      <div className="jf-questions-box">
        <p className="jf-questions-title">観察の問い（数式との対応を確かめる）</p>
        <ol className="jf-questions-list">
          <li>
            <MathInline tex="R = 1.20" />（<MathInline tex="a_2" /> の手前）のまま重複度 <MathInline tex="m" /> を{' '}
            <MathInline tex="1 \to 2 \to 3" /> と変えたとき、「円周の被積分関数」タブの波形は変化するのに、円周対数平均と右辺の対数和が変わらない理由を確かめてください。
          </li>
          <li>
            <MathInline tex="R = 3.50" /> で <MathInline tex="m = 1, 2, 3" /> を切り替えると、対数和の{' '}
            <MathInline tex="\log R" /> に対する傾きと最大値による対数和の上界の近似{' '}
            <MathInline tex="\log M(R) - \log\lvert f(0)\rvert" /> がこの例でどれだけ広がるか比較してください（零点個数が円周上の最大値で上から縛られる仕組み）。
          </li>
          <li>
            クイックボタンで <MathInline tex="R = 1.50" /> に合わせて「円周の被積分関数」タブを開き、角度{' '}
            <MathInline tex="\theta \approx 2.21" />（<MathInline tex="126.9^\circ" />）に現れる対数特異性と広義積分による一般形(2)の収束、および左右（<MathInline tex="1.48" /> と <MathInline tex="1.52" />）での対数和の{' '}
            <MathInline tex="\log R" /> に対する傾きの変化を見比べてください。
          </li>
        </ol>
      </div>

      {/* 数値実験と証明の区別 */}
      <p className="jf-disclaimer">
        ※ 本図解では <MathInline tex="f = f_m" />、<MathInline tex="M(R) = \max_{\lvert z\rvert = R}\lvert f_m(z)\rvert" /> とおき、定理 14.2 の式を移項して左辺を（円周対数平均）<MathInline tex="-\log\lvert f(0)\rvert" />、右辺を零点（重複度込み）の対数和としています。円周対数平均（通常時の 4096 点等間隔台形則、境界上・零点近傍では通常の数値積分を行わない）および最大値による対数和の上界の近似（グラフ曲線は 360 点、読み取り欄は 720 点の標本最大値）は、有限個の評価点と倍精度浮動小数点演算による<strong>数値実験</strong>であり、零点から厳密に計算する右辺の対数和（解析式）とは区別しています。標本最大値は真の最大値 <MathInline tex="M(R)" /> を下回り得るため、表示値は保証された上界そのものではありません。特定多項式での数値的な一致は直感的理解のための確認であり、一般の正則関数に対するイェンセンの公式（定理 14.2）やアダマール分解定理（第15章 定理 15.1）の厳密な証明を代替するものではありません。
      </p>
    </section>
  );
}
