import { useEffect, useId, useMemo, useRef, useState, type RefObject } from 'react';
import { MathInline } from './Math';
import './ChapterTwoFigures.css';

/* ============================================================================
 * 数値計算ユーティリティ（第3章・第4章 対話型図解用）
 * ============================================================================ */

const EULER_MASCHERONI = 0.5772156649015329;
const EXP_GAMMA_E = Math.exp(EULER_MASCHERONI);
const MAX_CUTOFF = 2000;
const MIN_CUTOFF = 2;

const EM_M = 16;
const LOG_EM_M = Math.log(EM_M);
const BERNOULLI_EVEN = [
  1 / 6, // B_2
  -1 / 30, // B_4
  1 / 42, // B_6
  -1 / 30, // B_8
  5 / 66, // B_10
  -691 / 2730, // B_12
  7 / 6 // B_14
] as const;

interface PrimeTables {
  isPrime: Uint8Array;
  primes: number[];
  pi: Int32Array;
  logInt: Float64Array;
}

let cachedPrimeTables: PrimeTables | null = null;

function getPrimeTables(): PrimeTables {
  if (cachedPrimeTables) return cachedPrimeTables;

  const isPrime = new Uint8Array(MAX_CUTOFF + 1);
  isPrime.fill(1);
  isPrime[0] = 0;
  isPrime[1] = 0;

  const limit = Math.floor(Math.sqrt(MAX_CUTOFF));
  for (let p = 2; p <= limit; p += 1) {
    if (isPrime[p] === 1) {
      for (let m = p * p; m <= MAX_CUTOFF; m += p) {
        isPrime[m] = 0;
      }
    }
  }

  const primes: number[] = [];
  const pi = new Int32Array(MAX_CUTOFF + 1);
  const logInt = new Float64Array(MAX_CUTOFF + 1);
  let count = 0;
  for (let n = 0; n <= MAX_CUTOFF; n += 1) {
    if (n >= 1) logInt[n] = Math.log(n);
    if (isPrime[n] === 1) {
      primes.push(n);
      count += 1;
    }
    pi[n] = count;
  }

  cachedPrimeTables = { isPrime, primes, pi, logInt };
  return cachedPrimeTables;
}

/**
 * 実数 s > 0 に対し、正則部 g(s) = ζ(s) - 1/(s - 1) を
 * オイラー・マクローリン公式（M = 16, B_2 〜 B_14）により桁落ちなく高精度計算する。
 * s = 1 では極限値 γ_E = 0.5772156649015329... を直接与える。
 */
function zetaRegularPart(s: number): number {
  let sum = 0;
  for (let n = EM_M - 1; n >= 1; n -= 1) {
    sum += Math.pow(n, -s);
  }

  // (M^(1-s) - 1) / (s - 1) = -log(M) * (exp(u) - 1) / u,  u = -(s - 1) * log(M)
  const u = -(s - 1) * LOG_EM_M;
  const phi =
    Math.abs(u) < 1e-4
      ? 1 + u * (0.5 + u * (1 / 6 + u * (1 / 24 + u * (1 / 120 + u / 720))))
      : Math.expm1(u) / u;
  const integralMinusPole = -LOG_EM_M * phi;

  const halfTerm = 0.5 * Math.pow(EM_M, -s);

  let bernSum = 0;
  let risingOverFact = s / 2;
  let invMPow = Math.pow(EM_M, -(s + 1));
  const invM2 = 1 / (EM_M * EM_M);

  for (let k = 1; k <= BERNOULLI_EVEN.length; k += 1) {
    bernSum += BERNOULLI_EVEN[k - 1] * risingOverFact * invMPow;
    const nextK = k + 1;
    risingOverFact *=
      ((s + 2 * nextK - 3) * (s + 2 * nextK - 2)) / ((2 * nextK - 1) * (2 * nextK));
    invMPow *= invM2;
  }

  return sum + integralMinusPole + halfTerm + bernSum;
}

/**
 * 実数 s > 0 (s != 1) に対する ζ(s) = g(s) + 1/(s - 1)。
 */
function zetaReal(s: number): number {
  return zetaRegularPart(s) + 1 / (s - 1);
}

/**
 * オイラー有限積 E_P(s) = Π_{p <= P} (1 - p^{-s})^{-1}。
 * 小さい項（大きい素数）から -log1p(-p^{-s}) を Kahan 加算して丸め誤差と桁落ちを抑える。
 */
function eulerPartialProduct(limitP: number, s: number): number {
  const { primes, logInt } = getPrimeTables();
  let sum = 0;
  let comp = 0;
  for (let i = primes.length - 1; i >= 0; i -= 1) {
    const p = primes[i];
    if (p > limitP) continue;
    const term = -Math.log1p(-Math.exp(-s * logInt[p]));
    const y = term - comp;
    const t = sum + y;
    comp = t - sum - y;
    sum = t;
  }
  return Math.exp(sum);
}

/**
 * ディリクレ有限和 S_N(s) = Σ_{n=1}^{N} n^{-s}。
 * 小さい項（大きい n）から Kahan 加算して丸め誤差を抑える。
 */
function dirichletPartialSum(limitN: number, s: number): number {
  const { logInt } = getPrimeTables();
  let sum = 0;
  let comp = 0;
  for (let n = limitN; n >= 1; n -= 1) {
    const term = Math.exp(-s * logInt[n]);
    const y = term - comp;
    const t = sum + y;
    comp = t - sum - y;
    sum = t;
  }
  return sum;
}

interface Point2D {
  x: number;
  y: number;
}

function expandStepVertices(points: Point2D[]): Point2D[] {
  if (points.length <= 1) return points;
  const out: Point2D[] = [points[0]];
  for (let i = 1; i < points.length; i += 1) {
    out.push({ x: points[i].x, y: points[i - 1].y });
    out.push(points[i]);
  }
  return out;
}

function buildLineSvgPath(
  points: Point2D[],
  mapX: (x: number) => number,
  mapY: (y: number) => number
): string {
  if (points.length === 0) return '';
  return points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(pt.x).toFixed(1)} ${mapY(pt.y).toFixed(1)}`)
    .join(' ');
}

/**
 * 縦軸範囲 [yMin, yMax] 内で単調曲線（または滑らかな枝）を境界で厳密に打ち切り、
 * 枠の上端・下端まで途切れなく届く SVG パスを生成する。
 */
function buildClippedBranchPath(
  samples: Point2D[],
  yMin: number,
  yMax: number,
  mapX: (x: number) => number,
  mapY: (y: number) => number
): string {
  const segments: Point2D[][] = [];
  let current: Point2D[] = [];

  const inRange = (y: number) => y >= yMin && y <= yMax;

  const intersectBorder = (p1: Point2D, p2: Point2D, borderY: number): Point2D => {
    const dy = p2.y - p1.y;
    const t = Math.abs(dy) < 1e-12 ? 0.5 : (borderY - p1.y) / dy;
    return {
      x: p1.x + t * (p2.x - p1.x),
      y: borderY
    };
  };

  for (let i = 0; i < samples.length; i += 1) {
    const pt = samples[i];
    const inside = inRange(pt.y);

    if (i === 0) {
      if (inside) current.push(pt);
      continue;
    }

    const prev = samples[i - 1];
    const prevInside = inRange(prev.y);

    if (prevInside && inside) {
      current.push(pt);
    } else if (prevInside && !inside) {
      const borderY = pt.y > yMax ? yMax : yMin;
      current.push(intersectBorder(prev, pt, borderY));
      segments.push(current);
      current = [];
    } else if (!prevInside && inside) {
      const borderY = prev.y > yMax ? yMax : yMin;
      current = [intersectBorder(prev, pt, borderY), pt];
    }
  }

  if (current.length > 0) {
    segments.push(current);
  }

  return segments.map((seg) => buildLineSvgPath(seg, mapX, mapY)).join(' ');
}

function niceTicks(minVal: number, maxVal: number, targetCount: number): number[] {
  const span = maxVal - minVal;
  if (span <= 0) return [minVal];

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
  if (Math.abs(v - Math.round(v)) < 1e-6) return String(Math.round(v));
  if (Math.abs(v * 10 - Math.round(v * 10)) < 1e-5) return v.toFixed(1);
  return v.toFixed(2);
}

function formatDecimal(v: number, digits = 6): string {
  if (!Number.isFinite(v)) return '—';
  const sign = v < 0 ? '−' : '';
  return `${sign}${Math.abs(v).toFixed(digits)}`;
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

function formatResidual(v: number): string {
  if (!Number.isFinite(v)) return '—';
  const absV = Math.abs(v);
  if (absV === 0) return '0';
  if (absV < 1e-4) {
    const exp = Math.floor(Math.log10(absV));
    const mant = (absV / Math.pow(10, exp)).toFixed(2);
    const sign = v < 0 ? '−' : '';
    return `${sign}${mant} × 10${toSuperscript(exp)}`;
  }
  return formatDecimal(v, 6);
}

/**
 * コンテナ幅を監視し、狭いモバイル幅（320px〜459px）では
 * 極小文字や重なりを防ぐコンパクト viewBox に自動で切り替える。
 */
function useCompactSvg(containerRef: RefObject<HTMLDivElement>): boolean {
  const [compact, setCompact] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 500 : false
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = (width: number) => {
      if (width > 0) {
        setCompact(width < 460);
      }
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

/* ============================================================================
 * 対話型図解 3.1：オイラー積の部分積と ζ(s) の収束・s = 1 での破綻
 * ============================================================================ */

type EulerViewMode = 'cutoff' | 'exponent';

const EULER_S_PRESETS = [
  { label: 's = 1（発散）', value: 1 },
  { label: 's = 1.1', value: 1.1 },
  { label: 's = 1.5', value: 1.5 },
  { label: 's = 2（π²/6）', value: 2 },
  { label: 's = 3', value: 3 }
];

const CUTOFF_PRESETS = [10, 50, 200, 1000, 2000];
const LOG_MIN_CUTOFF = Math.log10(MIN_CUTOFF);
const LOG_MAX_CUTOFF = Math.log10(MAX_CUTOFF);

function logSliderToInt(logVal: number): number {
  const raw = Math.round(Math.pow(10, logVal));
  return Math.max(MIN_CUTOFF, Math.min(MAX_CUTOFF, raw));
}

export function EulerProductFigure() {
  const uid = useId();
  const svgWrapRef = useRef<HTMLDivElement>(null);
  const isCompact = useCompactSvg(svgWrapRef);

  const [viewMode, setViewMode] = useState<EulerViewMode>('cutoff');
  const [sValue, setSValue] = useState<number>(2);
  const [logP, setLogP] = useState<number>(Math.log10(100));
  const [syncNWithP, setSyncNWithP] = useState<boolean>(true);
  const [logN, setLogN] = useState<number>(Math.log10(100));

  const limitP = useMemo(() => logSliderToInt(logP), [logP]);
  const limitN = useMemo(() => (syncNWithP ? limitP : logSliderToInt(logN)), [syncNWithP, limitP, logN]);
  const s = useMemo(() => Math.round(sValue * 100) / 100, [sValue]);
  const isPoleS = Math.abs(s - 1) < 1e-9;

  const { pi } = useMemo(() => getPrimeTables(), []);
  const primeCountP = pi[limitP];

  const readouts = useMemo(() => {
    const eulerVal = eulerPartialProduct(limitP, s);
    const sumVal = dirichletPartialSum(limitN, s);
    const zetaVal = isPoleS ? null : zetaReal(s);
    const poleApprox = isPoleS ? null : 1 / (s - 1);
    const harmonicAsymp = Math.log(limitN) + EULER_MASCHERONI;
    const mertensAsymp = EXP_GAMMA_E * Math.log(limitP);
    return {
      eulerVal,
      sumVal,
      zetaVal,
      poleApprox,
      harmonicAsymp,
      mertensAsymp
    };
  }, [limitP, limitN, s, isPoleS]);

  const dims = isCompact
    ? { W: 320, H: 240, padL: 46, padR: 14, padT: 18, padB: 40, tickFs: 12.5, labelFs: 13 }
    : { W: 600, H: 315, padL: 58, padR: 22, padT: 22, padB: 44, tickFs: 12.5, labelFs: 13 };

  const plotW = dims.W - dims.padL - dims.padR;
  const plotH = dims.H - dims.padT - dims.padB;

  /* 視点1：横軸 = 打ち切り上限 x（対数スケール） */
  const cutoffChart = useMemo(() => {
    if (viewMode !== 'cutoff') return null;
    const { isPrime, logInt } = getPrimeTables();
    const maxX = Math.max(limitP, limitN);
    const logMaxX = Math.log(maxX);

    const eulerPts: Point2D[] = [{ x: 1, y: 1 }];
    const sumPts: Point2D[] = [{ x: 1, y: 1 }];

    // 1 Pass で Kahan 加算しつつサンプル点を生成
    const denseMode = maxX <= 220;
    const sampleGridSet = new Set<number>([1, limitP, limitN]);
    if (!denseMode) {
      for (let n = 2; n <= 24 && n <= maxX; n += 1) {
        sampleGridSet.add(n);
      }
      const steps = 160;
      for (let i = 1; i <= steps; i += 1) {
        const val = Math.round(Math.exp((logMaxX * i) / steps));
        if (val >= 2 && val <= maxX) sampleGridSet.add(val);
      }
    }

    let sAcc = 1;
    let sComp = 0;
    let logEAcc = 0;
    let logEComp = 0;

    for (let n = 2; n <= maxX; n += 1) {
      if (n <= limitN) {
        const term = Math.exp(-s * logInt[n]);
        const y = term - sComp;
        const t = sAcc + y;
        sComp = t - sAcc - y;
        sAcc = t;
        if (denseMode || sampleGridSet.has(n)) {
          sumPts.push({ x: n, y: sAcc });
        }
      }

      if (n <= limitP) {
        if (isPrime[n] === 1) {
          const term = -Math.log1p(-Math.exp(-s * logInt[n]));
          const y = term - logEComp;
          const t = logEAcc + y;
          logEComp = t - logEAcc - y;
          logEAcc = t;
          if (denseMode || sampleGridSet.has(n)) {
            eulerPts.push({ x: n, y: Math.exp(logEAcc) });
          }
        } else if (n === limitP || (!denseMode && sampleGridSet.has(n))) {
          eulerPts.push({ x: n, y: Math.exp(logEAcc) });
        }
      }
    }

    // 端点の精密値を反映
    if (sumPts.length > 0) sumPts[sumPts.length - 1] = { x: limitN, y: readouts.sumVal };
    if (eulerPts.length > 0) eulerPts[eulerPts.length - 1] = { x: limitP, y: readouts.eulerVal };

    const finiteMax = Math.max(readouts.eulerVal, readouts.sumVal, 1.05);
    const zetaFits =
      readouts.zetaVal !== null && readouts.zetaVal <= finiteMax * 2.5;
    const rawYMax = zetaFits && readouts.zetaVal !== null ? readouts.zetaVal : finiteMax;
    const yMin = 1;
    const ySpan = Math.max(0.12, rawYMax - yMin);
    const yMax = yMin + ySpan * 1.18;

    const mapX = (x: number) => dims.padL + (Math.log(Math.max(1, x)) / logMaxX) * plotW;
    const mapY = (y: number) => dims.padT + (1 - (y - yMin) / (yMax - yMin)) * plotH;

    const eulerVertices = denseMode ? expandStepVertices(eulerPts) : eulerPts;
    const sumVertices = denseMode ? expandStepVertices(sumPts) : sumPts;

    const eulerPath = buildLineSvgPath(eulerVertices, mapX, mapY);
    const sumPath = buildLineSvgPath(sumVertices, mapX, mapY);

    // N = P のとき S_x <= E_x の挟み込み帯を階段形状そのまま薄く塗る
    let bandPath = '';
    if (syncNWithP && eulerVertices.length > 1 && sumVertices.length > 1) {
      const upper = buildLineSvgPath(eulerVertices, mapX, mapY);
      const lower = [...sumVertices]
        .reverse()
        .map((pt) => `L ${mapX(pt.x).toFixed(1)} ${mapY(pt.y).toFixed(1)}`)
        .join(' ');
      bandPath = `${upper} ${lower} Z`;
    }

    // 重ならない x 軸目盛りを動的に選定
    const candidateXTicks = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000].filter(
      (v) => v <= maxX
    );
    const minPxGap = isCompact ? 42 : 52;
    const xTicks: number[] = [];
    let lastPx = -Infinity;
    for (const v of candidateXTicks) {
      const px = mapX(v);
      if (px - lastPx >= minPxGap) {
        xTicks.push(v);
        lastPx = px;
      }
    }
    const endPx = mapX(maxX);
    if (xTicks.length > 0 && maxX !== xTicks[xTicks.length - 1] && endPx - lastPx >= minPxGap * 0.85) {
      xTicks.push(maxX);
    }

    const yTicks = niceTicks(yMin, yMax, isCompact ? 4 : 5);

    return {
      maxX,
      yMin,
      yMax,
      zetaFits,
      mapX,
      mapY,
      eulerPath,
      sumPath,
      bandPath,
      xTicks,
      yTicks
    };
  }, [viewMode, limitP, limitN, s, readouts, syncNWithP, dims.padL, dims.padT, plotW, plotH, isCompact]);

  /* 視点2：横軸 = 指数 s ∈ [1, 3]（固定した P, N で s → 1⁺ の挙動比較） */
  const exponentChart = useMemo(() => {
    if (viewMode !== 'exponent') return null;
    const sMin = 1;
    const sMax = 3;
    const eulerAtOne = eulerPartialProduct(limitP, 1);
    const sumAtOne = dirichletPartialSum(limitN, 1);

    const rawTop = Math.max(6, Math.max(eulerAtOne, sumAtOne) * 1.18);
    const yMin = 0;
    const yMax = Math.ceil(rawTop / 2) * 2;

    const mapX = (sv: number) => dims.padL + ((sv - sMin) / (sMax - sMin)) * plotW;
    const mapY = (y: number) => dims.padT + (1 - (y - yMin) / (yMax - yMin)) * plotH;

    // 1 近傍を密にサンプリング
    const sGridFinite: number[] = [1];
    for (let sv = 1.01; sv <= 1.15 + 1e-9; sv += 0.01) sGridFinite.push(Number(sv.toFixed(4)));
    for (let sv = 1.18; sv <= 1.6 + 1e-9; sv += 0.03) sGridFinite.push(Number(sv.toFixed(4)));
    for (let sv = 1.65; sv <= 3.0 + 1e-9; sv += 0.05) sGridFinite.push(Number(sv.toFixed(4)));

    const eulerCurve = sGridFinite.map((sv) => ({ x: sv, y: eulerPartialProduct(limitP, sv) }));
    const sumCurve = sGridFinite.map((sv) => ({ x: sv, y: dirichletPartialSum(limitN, sv) }));

    const sGridSing: number[] = [];
    for (let sv = 1.005; sv < 1.05; sv += 0.003) sGridSing.push(sv);
    for (let sv = 1.05; sv < 1.25; sv += 0.01) sGridSing.push(sv);
    for (let sv = 1.25; sv <= 3.0001; sv += 0.03) sGridSing.push(Math.min(3, sv));

    const zetaCurve = sGridSing.map((sv) => ({ x: sv, y: zetaReal(sv) }));
    const poleCurve = sGridSing.map((sv) => ({ x: sv, y: 1 / (sv - 1) }));

    const xTicks = [1, 1.5, 2, 2.5, 3];
    const yTicks = niceTicks(yMin, yMax, isCompact ? 4 : 5);

    return {
      yMin,
      yMax,
      eulerAtOne,
      sumAtOne,
      mapX,
      mapY,
      eulerPath: buildClippedBranchPath(eulerCurve, yMin, yMax, mapX, mapY),
      sumPath: buildClippedBranchPath(sumCurve, yMin, yMax, mapX, mapY),
      zetaPath: buildClippedBranchPath(zetaCurve, yMin, yMax, mapX, mapY),
      polePath: buildClippedBranchPath(poleCurve, yMin, yMax, mapX, mapY),
      xTicks,
      yTicks
    };
  }, [viewMode, limitP, limitN, dims.padL, dims.padT, plotW, plotH, isCompact]);

  const clipId = `${uid}-euler-clip`;

  return (
    <section
      className="ch2-fig"
      aria-label="対話型図解 3.1：オイラー積の部分積とゼータ関数の収束・s = 1 での破綻"
    >
      <div className="ch2-fig-head">
        <h4 className="ch2-fig-title">
          対話型図解 3.1：オイラー積の部分積と <MathInline tex="\zeta(s)" /> の収束・
          <MathInline tex="s = 1" /> での破綻
        </h4>
        <p className="ch2-fig-sub">
          実数 <MathInline tex="s \ge 1" /> と打ち切り上限 <MathInline tex="P, N" /> を動かして、
          オイラー有限積 <MathInline tex="E_P(s) = \prod_{p \le P}(1 - p^{-s})^{-1}" /> とディリクレ有限和{' '}
          <MathInline tex="S_N(s) = \sum_{n=1}^{N} n^{-s}" /> を比較できます。
          <MathInline tex="s > 1" /> では両者とも <MathInline tex="\zeta(s)" /> へ収束する一方、
          <MathInline tex="s = 1" /> でも有限の打ち切り値は有限にとどまりつつ、上限を増やすにつれて果てしなく発散します。
        </p>
      </div>

      <div className="ch2-toolbar">
        <div className="ch2-segmented" role="tablist" aria-label="グラフ表示の切り替え">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'cutoff'}
            className={`ch2-segmented-btn${viewMode === 'cutoff' ? ' is-active' : ''}`}
            onClick={() => setViewMode('cutoff')}
          >
            上限 x での収束・発散
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'exponent'}
            className={`ch2-segmented-btn${viewMode === 'exponent' ? ' is-active' : ''}`}
            onClick={() => setViewMode('exponent')}
          >
            s → 1⁺ での挙動比較
          </button>
        </div>

        <span className={`ch2-status-pill ${isPoleS ? 'is-warn' : 'is-ok'}`}>
          {isPoleS
            ? 's = 1：有限打ち切りは有限・極限は発散'
            : `s = ${s.toFixed(2)} > 1：ζ(s) に収束`}
        </span>
      </div>

      <div className="ch2-plot-card">
        <div className="ch2-plot-caption-row">
          <span className="ch2-plot-heading">
            {viewMode === 'cutoff' ? (
              <>
                横軸：打ち切り上限 <MathInline tex="x" />（対数スケール）／ 固定{' '}
                <MathInline tex={`s = ${s.toFixed(2)}`} />
              </>
            ) : (
              <>
                横軸：実数 <MathInline tex="s \in [1, 3]" /> ／ 固定{' '}
                <MathInline tex={`P = ${limitP},\\ N = ${limitN}`} />
              </>
            )}
          </span>
          <span className="ch2-plot-note">
            {viewMode === 'cutoff' ? (
              isPoleS ? (
                '対数軸上で直線的に増え続け、水平な上限を持たない'
              ) : (
                <>
                  <MathInline tex="N = P" /> では常に <MathInline tex="S_x(s) \le E_x(s) \le \zeta(s)" />
                </>
              )
            ) : (
              '有限の P, N では s = 1 でも有限値で止まる'
            )}
          </span>
        </div>

        <div className="ch2-svg-wrap" ref={svgWrapRef}>
          {viewMode === 'cutoff' && cutoffChart ? (
            <svg
              className="ch2-svg"
              viewBox={`0 0 ${dims.W} ${dims.H}`}
              role="img"
              aria-label={`s = ${s.toFixed(2)} における打ち切り上限 1 から ${cutoffChart.maxX} までのオイラー有限積とディリクレ有限和の比較グラフ`}
            >
              <defs>
                <clipPath id={clipId}>
                  <rect x={dims.padL} y={dims.padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              <rect x="0" y="0" width={dims.W} height={dims.H} rx="6" fill="var(--bg-main)" />

              {/* 補助グリッド */}
              {cutoffChart.yTicks.map((yv) => {
                const py = cutoffChart.mapY(yv);
                return (
                  <g key={`gy-${yv}`}>
                    <line
                      x1={dims.padL}
                      y1={py}
                      x2={dims.W - dims.padR}
                      y2={py}
                      stroke="var(--ch2-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x={dims.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={dims.tickFs}
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(yv)}
                    </text>
                  </g>
                );
              })}

              {cutoffChart.xTicks.map((xv) => {
                const px = cutoffChart.mapX(xv);
                return (
                  <g key={`gx-${xv}`}>
                    <line
                      x1={px}
                      y1={dims.padT}
                      x2={px}
                      y2={dims.H - dims.padB}
                      stroke="var(--ch2-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x={px}
                      y={dims.H - dims.padB + 16}
                      textAnchor="middle"
                      fontSize={dims.tickFs}
                      fill="var(--text-sub)"
                    >
                      {xv}
                    </text>
                  </g>
                );
              })}

              {/* 座標軸 */}
              <line
                x1={dims.padL}
                y1={dims.H - dims.padB}
                x2={dims.W - dims.padR}
                y2={dims.H - dims.padB}
                stroke="var(--text-sub)"
                strokeWidth="1.3"
              />
              <line
                x1={dims.padL}
                y1={dims.padT}
                x2={dims.padL}
                y2={dims.H - dims.padB}
                stroke="var(--text-sub)"
                strokeWidth="1.3"
              />

              {/* 軸ラベル */}
              <text
                x={dims.padL + plotW / 2}
                y={dims.H - 6}
                textAnchor="middle"
                fontSize={dims.labelFs}
                fill="var(--text-sub)"
              >
                打ち切り上限 x（対数スケール）
              </text>

              {/* 曲線群（プロット領域でクリップ） */}
              <g clipPath={`url(#${clipId})`}>
                {cutoffChart.bandPath && (
                  <path d={cutoffChart.bandPath} fill="var(--ch2-gap-fill)" />
                )}

                {cutoffChart.zetaFits && readouts.zetaVal !== null && (
                  <line
                    x1={dims.padL}
                    y1={cutoffChart.mapY(readouts.zetaVal)}
                    x2={dims.W - dims.padR}
                    y2={cutoffChart.mapY(readouts.zetaVal)}
                    stroke="var(--critical-line-stroke)"
                    strokeWidth="2"
                    strokeDasharray="6,4"
                  />
                )}

                <path
                  d={cutoffChart.sumPath}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path
                  d={cutoffChart.eulerPath}
                  fill="none"
                  stroke="var(--point-sym)"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
              </g>

              {/* 端点マーカー */}
              <circle
                cx={cutoffChart.mapX(limitN)}
                cy={cutoffChart.mapY(readouts.sumVal)}
                r="4"
                fill="var(--accent)"
                stroke="var(--bg-main)"
                strokeWidth="1.5"
              />
              <circle
                cx={cutoffChart.mapX(limitP)}
                cy={cutoffChart.mapY(readouts.eulerVal)}
                r="4.2"
                fill="var(--point-sym)"
                stroke="var(--bg-main)"
                strokeWidth="1.5"
              />

              {/* ζ(s) が上端より大きく外れるときの注記 */}
              {!isPoleS && !cutoffChart.zetaFits && readouts.zetaVal !== null && (
                <g>
                  <rect
                    x={dims.W - dims.padR - (isCompact ? 132 : 168)}
                    y={dims.padT + 4}
                    width={isCompact ? 130 : 164}
                    height="22"
                    rx="4"
                    fill="var(--bg-sub)"
                    stroke="var(--critical-line-stroke)"
                    strokeWidth="1"
                  />
                  <text
                    x={dims.W - dims.padR - (isCompact ? 67 : 86)}
                    y={dims.padT + 19}
                    textAnchor="middle"
                    fontSize={dims.tickFs - 0.5}
                    fontWeight="bold"
                    fill="var(--critical-line-stroke)"
                  >
                    ↑ ζ(s) ≈ {readouts.zetaVal.toFixed(2)}
                  </text>
                </g>
              )}

              {/* ζ(s) 水平線ラベル */}
              {cutoffChart.zetaFits && readouts.zetaVal !== null && (
                <text
                  x={dims.padL + 6}
                  y={Math.max(dims.padT + 14, cutoffChart.mapY(readouts.zetaVal) - 6)}
                  fontSize={dims.tickFs - 0.5}
                  fontWeight="bold"
                  fill="var(--critical-line-stroke)"
                >
                  ζ({s.toFixed(2)}) ≈ {readouts.zetaVal.toFixed(4)}
                </text>
              )}
            </svg>
          ) : exponentChart ? (
            <svg
              className="ch2-svg"
              viewBox={`0 0 ${dims.W} ${dims.H}`}
              role="img"
              aria-label={`P = ${limitP}, N = ${limitN} に対する s = 1 から 3 までの有限積・有限和・ゼータ関数・1/(s-1) の比較グラフ`}
            >
              <defs>
                <clipPath id={clipId}>
                  <rect x={dims.padL} y={dims.padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              <rect x="0" y="0" width={dims.W} height={dims.H} rx="6" fill="var(--bg-main)" />

              {/* 補助グリッド */}
              {exponentChart.yTicks.map((yv) => {
                const py = exponentChart.mapY(yv);
                return (
                  <g key={`ey-${yv}`}>
                    <line
                      x1={dims.padL}
                      y1={py}
                      x2={dims.W - dims.padR}
                      y2={py}
                      stroke="var(--ch2-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x={dims.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={dims.tickFs}
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(yv)}
                    </text>
                  </g>
                );
              })}

              {exponentChart.xTicks.map((sv) => {
                const px = exponentChart.mapX(sv);
                return (
                  <g key={`ex-${sv}`}>
                    <line
                      x1={px}
                      y1={dims.padT}
                      x2={px}
                      y2={dims.H - dims.padB}
                      stroke={sv === 1 ? 'var(--ch2-pole)' : 'var(--ch2-grid)'}
                      strokeWidth={sv === 1 ? '1.5' : '1'}
                      strokeDasharray={sv === 1 ? '5,4' : undefined}
                    />
                    <text
                      x={px}
                      y={dims.H - dims.padB + 16}
                      textAnchor="middle"
                      fontSize={dims.tickFs}
                      fontWeight={sv === 1 ? 'bold' : undefined}
                      fill={sv === 1 ? 'var(--ch2-pole)' : 'var(--text-sub)'}
                    >
                      {formatAxisTick(sv)}
                    </text>
                  </g>
                );
              })}

              {/* 座標軸 */}
              <line
                x1={dims.padL}
                y1={dims.H - dims.padB}
                x2={dims.W - dims.padR}
                y2={dims.H - dims.padB}
                stroke="var(--text-sub)"
                strokeWidth="1.3"
              />
              <line
                x1={dims.padL}
                y1={dims.padT}
                x2={dims.padL}
                y2={dims.H - dims.padB}
                stroke="var(--text-sub)"
                strokeWidth="1.3"
              />

              <text
                x={dims.padL + plotW / 2}
                y={dims.H - 6}
                textAnchor="middle"
                fontSize={dims.labelFs}
                fill="var(--text-sub)"
              >
                実変数 s（1 ≤ s ≤ 3）
              </text>

              {/* 曲線群 */}
              <g clipPath={`url(#${clipId})`}>
                <path
                  d={exponentChart.polePath}
                  fill="none"
                  stroke="var(--point-conj)"
                  strokeWidth="1.8"
                  strokeDasharray="3,4"
                />
                <path
                  d={exponentChart.zetaPath}
                  fill="none"
                  stroke="var(--critical-line-stroke)"
                  strokeWidth="2.1"
                  strokeDasharray="6,4"
                />
                <path
                  d={exponentChart.sumPath}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                />
                <path
                  d={exponentChart.eulerPath}
                  fill="none"
                  stroke="var(--point-sym)"
                  strokeWidth="2.6"
                />

                {/* 現在の s の縦カーソル（s = 1 では極線と重複させない） */}
                {!isPoleS && (
                  <line
                    x1={exponentChart.mapX(s)}
                    y1={dims.padT}
                    x2={exponentChart.mapX(s)}
                    y2={dims.H - dims.padB}
                    stroke="var(--text-sub)"
                    strokeWidth="1.2"
                    strokeDasharray="3,3"
                  />
                )}
              </g>

              {/* s = 1 での有限打ち切り端点 */}
              <circle
                cx={exponentChart.mapX(1)}
                cy={exponentChart.mapY(exponentChart.sumAtOne)}
                r="3.8"
                fill="var(--accent)"
                stroke="var(--bg-main)"
                strokeWidth="1.3"
              />
              <circle
                cx={exponentChart.mapX(1)}
                cy={exponentChart.mapY(exponentChart.eulerAtOne)}
                r="4"
                fill="var(--point-sym)"
                stroke="var(--bg-main)"
                strokeWidth="1.3"
              />

              {/* 現在の s のマーカー */}
              {readouts.sumVal <= exponentChart.yMax && (
                <circle
                  cx={exponentChart.mapX(s)}
                  cy={exponentChart.mapY(readouts.sumVal)}
                  r="4.2"
                  fill="var(--accent)"
                  stroke="var(--bg-main)"
                  strokeWidth="1.5"
                />
              )}
              {readouts.eulerVal <= exponentChart.yMax && (
                <circle
                  cx={exponentChart.mapX(s)}
                  cy={exponentChart.mapY(readouts.eulerVal)}
                  r="4.5"
                  fill="var(--point-sym)"
                  stroke="var(--bg-main)"
                  strokeWidth="1.5"
                />
              )}
              {readouts.zetaVal !== null && readouts.zetaVal <= exponentChart.yMax && (
                <circle
                  cx={exponentChart.mapX(s)}
                  cy={exponentChart.mapY(readouts.zetaVal)}
                  r="4"
                  fill="var(--critical-line-stroke)"
                  stroke="var(--bg-main)"
                  strokeWidth="1.5"
                />
              )}
            </svg>
          ) : null}
        </div>

        <div className="ch2-legend" aria-label="グラフ凡例">
          <span className="ch2-legend-item">
            <span
              className="ch2-swatch ch2-swatch-solid"
              style={{ backgroundColor: 'var(--point-sym)' }}
              aria-hidden="true"
            />
            <span>
              オイラー有限積 <MathInline tex="E_P(s)" />
            </span>
          </span>
          <span className="ch2-legend-item">
            <span
              className="ch2-swatch ch2-swatch-solid"
              style={{ backgroundColor: 'var(--accent)' }}
              aria-hidden="true"
            />
            <span>
              ディリクレ有限和 <MathInline tex="S_N(s)" />
            </span>
          </span>
          {(viewMode === 'exponent' || !isPoleS) && (
            <span className="ch2-legend-item">
              <span
                className="ch2-swatch ch2-swatch-dashed"
                style={{ color: 'var(--critical-line-stroke)' }}
                aria-hidden="true"
              />
              <span>
                極限 <MathInline tex="\zeta(s)" />
              </span>
            </span>
          )}
          {viewMode === 'exponent' && (
            <span className="ch2-legend-item">
              <span
                className="ch2-swatch ch2-swatch-dotted"
                style={{ color: 'var(--point-conj)' }}
                aria-hidden="true"
              />
              <span>
                発散基準 <MathInline tex="\frac{1}{s-1}" />
              </span>
            </span>
          )}
        </div>
      </div>

      <div className="ch2-bottom-grid">
        {/* 操作パネル */}
        <div className="ch2-card">
          <h5 className="ch2-card-title">パラメータ操作</h5>

          <div className="ch2-slider-block">
            <label className="ch2-slider-label" htmlFor={`${uid}-euler-s`}>
              <span>
                実数 <MathInline tex="s" />（<MathInline tex="1 \le s \le 3" />）
              </span>
              <span className="ch2-mono">s = {s.toFixed(2)}</span>
            </label>
            <input
              id={`${uid}-euler-s`}
              className="ch2-slider"
              type="range"
              min={1}
              max={3}
              step={0.01}
              value={s}
              onChange={(e) => setSValue(Number(e.target.value))}
            />
            <div className="ch2-preset-row">
              {EULER_S_PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  className={`ch2-preset-btn${Math.abs(s - preset.value) < 1e-6 ? ' is-active' : ''}`}
                  onClick={() => setSValue(preset.value)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ch2-slider-block">
            <label className="ch2-slider-label" htmlFor={`${uid}-euler-p`}>
              <span>
                素数の上限 <MathInline tex="P" />（対数スケール）
              </span>
              <span className="ch2-mono">
                P = {limitP.toLocaleString('ja-JP')}（素数 {primeCountP} 個）
              </span>
            </label>
            <input
              id={`${uid}-euler-p`}
              className="ch2-slider"
              type="range"
              min={LOG_MIN_CUTOFF}
              max={LOG_MAX_CUTOFF}
              step={0.005}
              value={logP}
              onChange={(e) => setLogP(Number(e.target.value))}
            />
            <div className="ch2-preset-row">
              {CUTOFF_PRESETS.map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`ch2-preset-btn${limitP === val ? ' is-active' : ''}`}
                  onClick={() => setLogP(Math.log10(val))}
                >
                  P = {val}
                </button>
              ))}
            </div>
          </div>

          <div className="ch2-toggles">
            <label className="ch2-toggle-row">
              <input
                type="checkbox"
                checked={syncNWithP}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setSyncNWithP(checked);
                  if (!checked) setLogN(Math.log10(limitP));
                }}
              />
              <span>
                部分和の上限を <MathInline tex="N = P" /> に連動させる
              </span>
            </label>
          </div>

          {!syncNWithP && (
            <div className="ch2-slider-block" style={{ marginTop: 10 }}>
              <label className="ch2-slider-label" htmlFor={`${uid}-euler-n`}>
                <span>
                  部分和の上限 <MathInline tex="N" />（独立操作）
                </span>
                <span className="ch2-mono">N = {limitN.toLocaleString('ja-JP')}</span>
              </label>
              <input
                id={`${uid}-euler-n`}
                className="ch2-slider"
                type="range"
                min={LOG_MIN_CUTOFF}
                max={LOG_MAX_CUTOFF}
                step={0.005}
                value={logN}
                onChange={(e) => setLogN(Number(e.target.value))}
              />
              <div className="ch2-preset-row">
                {CUTOFF_PRESETS.map((val) => (
                  <button
                    key={val}
                    type="button"
                    className={`ch2-preset-btn${limitN === val ? ' is-active' : ''}`}
                    onClick={() => setLogN(Math.log10(val))}
                  >
                    N = {val}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 読み取り値パネル */}
        <div className="ch2-card">
          <h5 className="ch2-card-title">
            現在の読み取り値（<MathInline tex={`s = ${s.toFixed(2)}`} />）
          </h5>

          <dl className="ch2-readout-list">
            <div className="ch2-readout-row">
              <dt className="ch2-readout-key">
                素数の個数 <MathInline tex="\pi(P)" />
              </dt>
              <dd className="ch2-readout-val">{primeCountP.toLocaleString('ja-JP')} 個</dd>
            </div>
            <div className="ch2-readout-row">
              <dt className="ch2-readout-key">
                オイラー有限積 <MathInline tex="E_P(s)" />
              </dt>
              <dd className="ch2-readout-val is-teal">{formatDecimal(readouts.eulerVal, 6)}</dd>
            </div>
            <div className="ch2-readout-row">
              <dt className="ch2-readout-key">
                ディリクレ有限和 <MathInline tex="S_N(s)" />
              </dt>
              <dd className="ch2-readout-val is-accent">{formatDecimal(readouts.sumVal, 6)}</dd>
            </div>
            <div className="ch2-readout-row">
              <dt className="ch2-readout-key">
                極限値 <MathInline tex="\zeta(s)" />
              </dt>
              <dd className={`ch2-readout-val ${isPoleS ? 'is-pole' : 'is-amber'}`}>
                {isPoleS || readouts.zetaVal === null
                  ? '+∞（発散）'
                  : formatDecimal(readouts.zetaVal, 6)}
              </dd>
            </div>

            {!isPoleS && readouts.zetaVal !== null && readouts.poleApprox !== null ? (
              <>
                <div className="ch2-readout-row">
                  <dt className="ch2-readout-key">
                    残差 <MathInline tex="\zeta(s) - E_P(s)" />
                  </dt>
                  <dd className="ch2-readout-val">
                    {formatResidual(readouts.zetaVal - readouts.eulerVal)}
                  </dd>
                </div>
                <div className="ch2-readout-row">
                  <dt className="ch2-readout-key">
                    残差 <MathInline tex="\zeta(s) - S_N(s)" />
                  </dt>
                  <dd className="ch2-readout-val">
                    {formatResidual(readouts.zetaVal - readouts.sumVal)}
                  </dd>
                </div>
                <div className="ch2-readout-row">
                  <dt className="ch2-readout-key">
                    参考：発散の主項 <MathInline tex="\frac{1}{s-1}" />
                  </dt>
                  <dd className="ch2-readout-val">{formatDecimal(readouts.poleApprox, 4)}</dd>
                </div>
              </>
            ) : (
              <>
                <div className="ch2-readout-row">
                  <dt className="ch2-readout-key">
                    参考：<MathInline tex="e^{\gamma_{\mathrm{E}}}\log P" />（メルテンス漸近）
                  </dt>
                  <dd className="ch2-readout-val">{formatDecimal(readouts.mertensAsymp, 4)}</dd>
                </div>
                <div className="ch2-readout-row">
                  <dt className="ch2-readout-key">
                    参考：<MathInline tex="\log N + \gamma_{\mathrm{E}}" />（調和数の漸近）
                  </dt>
                  <dd className="ch2-readout-val">{formatDecimal(readouts.harmonicAsymp, 4)}</dd>
                </div>
              </>
            )}
          </dl>

          <div className="ch2-insight-box">
            {isPoleS ? (
              <>
                <strong>観察ポイント：</strong>
                <MathInline tex="s = 1" /> でも有限の打ち切り <MathInline tex="E_P(1)" /> や{' '}
                <MathInline tex="S_N(1)" /> 自体は有限値ですが、上限を大きくすると際限なく増え続けます。メルテンスの積の漸近式{' '}
                <MathInline tex="e^{\gamma_{\mathrm{E}}}\log P" /> は参考の比較曲線（ここでは証明しません）であり、
                <MathInline tex="\log N + \gamma_{\mathrm{E}}" /> とあわせて増え方の目安を見比べられます。
              </>
            ) : Math.abs(s - 2) < 1e-6 ? (
              <>
                <strong>観察ポイント：</strong>
                <MathInline tex="s = 2" /> の収束先はバーゼル問題の値{' '}
                <MathInline tex="\pi^2/6 \approx 1.644934" /> です。
                <MathInline tex="E_P(2)" /> は <MathInline tex="P" /> 以下の素因数からなる自然数を無限個ぶん先取りしているため（<MathInline tex="S_P(2) \le E_P(2) \le \zeta(2)" />）、同じ上限なら有限和{' '}
                <MathInline tex="S_P(2)" /> よりも極限値 <MathInline tex="\zeta(2)" /> に近くなります。
              </>
            ) : s <= 1.2 ? (
              <>
                <strong>観察ポイント：</strong>
                <MathInline tex="s" /> が <MathInline tex="1" /> に近づくと{' '}
                <MathInline tex="\zeta(s)" /> は <MathInline tex="\frac{1}{s-1}" /> の勢いで急上昇し、有限打ち切りとの差が縮まるのにも大きな上限が必要になります。
              </>
            ) : (
              <>
                <strong>観察ポイント：</strong>
                <MathInline tex="N = P" /> では定理 3.3 の証明どおり{' '}
                <MathInline tex="S_P(s) \le E_P(s) \le \zeta(s)" /> が保たれます。
                <MathInline tex="N" /> の連動を外すと、同じ精度に達するために有限和がどれだけ多くの項を要するかも確認できます。
              </>
            )}
          </div>
        </div>
      </div>

      <p className="ch2-disclaimer">
        ※ 本図の数値例は対数領域での補償加算（<MathInline tex="\operatorname{log1p}" /> と Kahan 加算）およびオイラー・マクローリン公式による高精度数値計算であり、直感を得るための実験です。
        <MathInline tex="s > 1" /> におけるオイラー積の等式は本文の定理 3.3 に拠ります。また <MathInline tex="s = 1" /> での有限積 <MathInline tex="E_P(1)" /> の発散は、固定した <MathInline tex="P" /> に対して定理 3.3 の証明中の有限和と有限積の不等式 <MathInline tex="S_P(s) \le E_P(s)" />（<MathInline tex="s > 1" />）に <MathInline tex="s \to 1^+" /> を適用すると、両辺が有限かつ連続であることから <MathInline tex="S_P(1) \le E_P(1)" /> が得られ、補題 3.1 により調和和 <MathInline tex="S_P(1)" /> が発散することから従います。
      </p>
    </section>
  );
}

/* ============================================================================
 * 対話型図解 4.1：ζ(s) - 1/(s - 1) の滑らかな接続と区間 (0, 1) での負値
 * ============================================================================ */

const ZETA_S_PRESETS = [
  { label: '0.25', value: 0.25 },
  { label: '0.5', value: 0.5 },
  { label: '0.9', value: 0.9 },
  { label: '1（極）', value: 1 },
  { label: '1.1', value: 1.1 },
  { label: '2', value: 2 },
  { label: '2.5', value: 2.5 }
];

const Y_ZOOM_OPTIONS = [
  { label: '±3（拡大）', value: 3 },
  { label: '±6（標準）', value: 6 },
  { label: '±12（広域）', value: 12 }
] as const;

export function ZetaFigure() {
  const uid = useId();
  const svgWrapRef = useRef<HTMLDivElement>(null);
  const isCompact = useCompactSvg(svgWrapRef);

  const [sValue, setSValue] = useState<number>(0.5);
  const [yRange, setYRange] = useState<number>(6);
  const [showZeta, setShowZeta] = useState<boolean>(true);
  const [showPole, setShowPole] = useState<boolean>(true);
  const [showDiff, setShowDiff] = useState<boolean>(true);
  const [showNegShade, setShowNegShade] = useState<boolean>(true);

  const s = useMemo(() => Math.round(sValue * 100) / 100, [sValue]);
  const isPole = Math.abs(s - 1) < 1e-9;
  const isNegZone = s < 1 - 1e-9;

  const probe = useMemo(() => {
    const diffVal = isPole ? EULER_MASCHERONI : zetaRegularPart(s);
    const poleVal = isPole ? null : 1 / (s - 1);
    const zetaVal = isPole || poleVal === null ? null : diffVal + poleVal;
    const sIntegralTerm = 1 - diffVal; // 定理 4.3: ζ(s) - 1/(s-1) = 1 - s I(s)
    const devFromGamma = Math.abs(diffVal - EULER_MASCHERONI);
    return {
      zetaVal,
      poleVal,
      diffVal,
      sIntegralTerm,
      devFromGamma
    };
  }, [s, isPole]);

  const dims = isCompact
    ? { W: 320, H: 255, padL: 44, padR: 14, padT: 20, padB: 40, tickFs: 12.5, labelFs: 13 }
    : { W: 600, H: 330, padL: 54, padR: 22, padT: 22, padB: 44, tickFs: 12.5, labelFs: 13 };

  const plotW = dims.W - dims.padL - dims.padR;
  const plotH = dims.H - dims.padT - dims.padB;

  const chart = useMemo(() => {
    const sMin = 0;
    const sMax = 3;
    const yMin = -yRange;
    const yMax = yRange;

    const mapX = (sv: number) => dims.padL + ((sv - sMin) / (sMax - sMin)) * plotW;
    const mapY = (y: number) => dims.padT + (1 - (y - yMin) / (yMax - yMin)) * plotH;

    // 左枝 (0, 1)：s = 1 付近を高密度にサンプリングし、極をまたがない独立配列にする
    const leftS: number[] = [];
    for (let sv = 0.002; sv < 0.85; sv += 0.015) leftS.push(sv);
    for (let sv = 0.85; sv < 0.98; sv += 0.004) leftS.push(sv);
    for (let sv = 0.98; sv <= 0.999; sv += 0.001) leftS.push(sv);

    // 右枝 (1, 3)：s = 1 付近を高密度にサンプリングし、極をまたがない独立配列にする
    const rightS: number[] = [];
    for (let sv = 1.001; sv < 1.02; sv += 0.001) rightS.push(sv);
    for (let sv = 1.02; sv < 1.15; sv += 0.004) rightS.push(sv);
    for (let sv = 1.15; sv <= 3.0001; sv += 0.015) rightS.push(Math.min(3, sv));

    // 差 g(s) = ζ(s) - 1/(s - 1) は (0, 3) 全体で滑らかに繋がる（s = 1 を明示的に含む）
    const diffS: number[] = [0.002];
    for (let sv = 0.04; sv < 0.96; sv += 0.04) diffS.push(Number(sv.toFixed(4)));
    diffS.push(0.98, 1.0, 1.02);
    for (let sv = 1.04; sv <= 3.0001; sv += 0.04) diffS.push(Math.min(3, Number(sv.toFixed(4))));

    const zetaLeftPts = leftS.map((sv) => ({ x: sv, y: zetaReal(sv) }));
    const zetaRightPts = rightS.map((sv) => ({ x: sv, y: zetaReal(sv) }));
    const poleLeftPts = leftS.map((sv) => ({ x: sv, y: 1 / (sv - 1) }));
    const poleRightPts = rightS.map((sv) => ({ x: sv, y: 1 / (sv - 1) }));
    const diffPts = diffS.map((sv) => ({
      x: sv,
      y: Math.abs(sv - 1) < 1e-12 ? EULER_MASCHERONI : zetaRegularPart(sv)
    }));

    const yTicks = niceTicks(yMin, yMax, isCompact ? 5 : 7);
    const xTicks = isCompact ? [0, 1, 2, 3] : [0, 0.5, 1, 1.5, 2, 2.5, 3];

    return {
      yMin,
      yMax,
      mapX,
      mapY,
      zetaLeftPath: buildClippedBranchPath(zetaLeftPts, yMin, yMax, mapX, mapY),
      zetaRightPath: buildClippedBranchPath(zetaRightPts, yMin, yMax, mapX, mapY),
      poleLeftPath: buildClippedBranchPath(poleLeftPts, yMin, yMax, mapX, mapY),
      poleRightPath: buildClippedBranchPath(poleRightPts, yMin, yMax, mapX, mapY),
      diffPath: buildLineSvgPath(diffPts, mapX, mapY),
      xTicks,
      yTicks
    };
  }, [yRange, dims.padL, dims.padT, plotW, plotH, isCompact]);

  const clipId = `${uid}-zeta-clip`;
  const zeroY = chart.mapY(0);
  const poleX = chart.mapX(1);
  const gammaY = chart.mapY(EULER_MASCHERONI);
  const probeX = chart.mapX(s);

  const canDrawGapBracket =
    !isPole &&
    showZeta &&
    showPole &&
    probe.zetaVal !== null &&
    probe.poleVal !== null &&
    probe.zetaVal >= chart.yMin &&
    probe.zetaVal <= chart.yMax &&
    probe.poleVal >= chart.yMin &&
    probe.poleVal <= chart.yMax;

  // γ_E 注記ラベルは常に曲線が存在しない右下象限（s > 1, y < 0）へ配置し重なりを完全に防ぐ
  const gammaLabelX = poleX + (isCompact ? 18 : 26);
  const gammaLabelY = Math.min(dims.H - dims.padB - 14, zeroY + (isCompact ? 26 : 30));

  return (
    <section
      className="ch2-fig"
      aria-label="対話型図解 4.1：ζ(s) - 1/(s - 1) の滑らかな接続と区間 (0, 1) での負値"
    >
      <div className="ch2-fig-head">
        <h4 className="ch2-fig-title">
          対話型図解 4.1：<MathInline tex="\zeta(s) - \frac{1}{s-1}" /> の滑らかな接続と区間{' '}
          <MathInline tex="(0, 1)" /> での負値
        </h4>
        <p className="ch2-fig-sub">
          実軸 <MathInline tex="0 < s < 3" /> 上で <MathInline tex="\zeta(s)" />、特異項{' '}
          <MathInline tex="\frac{1}{s-1}" />、および両者の差{' '}
          <MathInline tex="\zeta(s) - \frac{1}{s-1}" /> を同時に描きます。
          <MathInline tex="s = 1" /> では <MathInline tex="\zeta(s)" /> と{' '}
          <MathInline tex="\frac{1}{s-1}" /> がともに <MathInline tex="\mp\infty" /> へ分断されますが、
          差をとると発散が打ち消し合い <MathInline tex="(1, \gamma_{\mathrm{E}})" />（
          <MathInline tex="\gamma_{\mathrm{E}} \approx 0.5772" />）を通って滑らかに繋がります。
          また <MathInline tex="0 < s < 1" /> では常に <MathInline tex="\zeta(s) < 0" /> です。
        </p>
      </div>

      <div className="ch2-toolbar">
        <div className="ch2-segmented is-three" role="group" aria-label="縦軸の表示範囲">
          {Y_ZOOM_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`ch2-segmented-btn${yRange === opt.value ? ' is-active' : ''}`}
              aria-pressed={yRange === opt.value}
              onClick={() => setYRange(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <span className={`ch2-status-pill ${isPole ? 'is-warn' : isNegZone ? 'is-neg' : 'is-ok'}`}>
          {isPole ? (
            <>
              s = 1：極（差の極限は γ<sub>E</sub> ≈ 0.5772）
            </>
          ) : isNegZone ? (
            `s = ${s.toFixed(2)} ∈ (0, 1)：ζ(s) < 0`
          ) : (
            `s = ${s.toFixed(2)} > 1：ζ(s) > 1`
          )}
        </span>
      </div>

      <div className="ch2-plot-card">
        <div className="ch2-plot-caption-row">
          <span className="ch2-plot-heading">
            実軸 <MathInline tex="0 < s < 3" /> 上の同時プロット（縦軸{' '}
            <MathInline tex={`[-${yRange},\\ ${yRange}]`} />）
          </span>
          <span className="ch2-plot-note">
            極 <MathInline tex="s = 1" /> の左右は接続せず独立に描画
          </span>
        </div>

        <div className="ch2-svg-wrap" ref={svgWrapRef}>
          <svg
            className="ch2-svg"
            viewBox={`0 0 ${dims.W} ${dims.H}`}
            role="img"
            aria-label={`実数 0 < s < 3 における ζ(s)、1/(s-1)、および差 ζ(s) - 1/(s-1) のグラフ（観測点 s = ${s.toFixed(2)}）`}
          >
            <defs>
              <clipPath id={clipId}>
                <rect x={dims.padL} y={dims.padT} width={plotW} height={plotH} />
              </clipPath>
            </defs>

            <rect x="0" y="0" width={dims.W} height={dims.H} rx="6" fill="var(--bg-main)" />

            {/* 0 < s < 1 かつ y < 0 の負領域シェーディング */}
            {showNegShade && (
              <rect
                x={dims.padL}
                y={zeroY}
                width={poleX - dims.padL}
                height={dims.H - dims.padB - zeroY}
                fill="var(--ch2-neg-band)"
              />
            )}

            {/* 補助グリッド */}
            {chart.yTicks.map((yv) => {
              const py = chart.mapY(yv);
              const isZero = Math.abs(yv) < 1e-9;
              return (
                <g key={`zy-${yv}`}>
                  <line
                    x1={dims.padL}
                    y1={py}
                    x2={dims.W - dims.padR}
                    y2={py}
                    stroke={isZero ? 'var(--ch2-zero-axis)' : 'var(--ch2-grid)'}
                    strokeWidth={isZero ? '1.3' : '1'}
                  />
                  <text
                    x={dims.padL - 7}
                    y={py + 4}
                    textAnchor="end"
                    fontSize={dims.tickFs}
                    fill="var(--text-sub)"
                  >
                    {formatAxisTick(yv)}
                  </text>
                </g>
              );
            })}

            {chart.xTicks.map((sv) => {
              const px = chart.mapX(sv);
              const isOne = Math.abs(sv - 1) < 1e-9;
              return (
                <g key={`zx-${sv}`}>
                  {!isOne && (
                    <line
                      x1={px}
                      y1={dims.padT}
                      x2={px}
                      y2={dims.H - dims.padB}
                      stroke="var(--ch2-grid)"
                      strokeWidth="1"
                    />
                  )}
                  <text
                    x={px}
                    y={dims.H - dims.padB + 16}
                    textAnchor="middle"
                    fontSize={dims.tickFs}
                    fontWeight={isOne ? 'bold' : undefined}
                    fill={isOne ? 'var(--ch2-pole)' : 'var(--text-sub)'}
                  >
                    {formatAxisTick(sv)}
                  </text>
                </g>
              );
            })}

            {/* 枠と軸 */}
            <rect
              x={dims.padL}
              y={dims.padT}
              width={plotW}
              height={plotH}
              fill="none"
              stroke="var(--border)"
              strokeWidth="1.2"
            />
            <line
              x1={dims.padL}
              y1={dims.padT}
              x2={dims.padL}
              y2={dims.H - dims.padB}
              stroke="var(--text-sub)"
              strokeWidth="1.2"
            />

            <text
              x={dims.padL + plotW / 2}
              y={dims.H - 6}
              textAnchor="middle"
              fontSize={dims.labelFs}
              fill="var(--text-sub)"
            >
              実変数 s（0 &lt; s &lt; 3）
            </text>

            {/* s = 1 の極の漸近線 */}
            <line
              x1={poleX}
              y1={dims.padT}
              x2={poleX}
              y2={dims.H - dims.padB}
              stroke="var(--ch2-pole)"
              strokeWidth="1.8"
              strokeDasharray="5,4"
            />

            {/* 曲線群（極の左右は完全に独立した path） */}
            <g clipPath={`url(#${clipId})`}>
              {/* 観測点 s の縦ライン */}
              {!isPole && (
                <line
                  x1={probeX}
                  y1={dims.padT}
                  x2={probeX}
                  y2={dims.H - dims.padB}
                  stroke="var(--text-sub)"
                  strokeWidth="1.1"
                  strokeDasharray="3,3"
                />
              )}

              {/* 観測点における ζ(s) と 1/(s-1) の縦の差（長さ = g(s)） */}
              {canDrawGapBracket && probe.zetaVal !== null && probe.poleVal !== null && (
                <line
                  x1={probeX}
                  y1={chart.mapY(probe.poleVal)}
                  x2={probeX}
                  y2={chart.mapY(probe.zetaVal)}
                  stroke="var(--point-sym)"
                  strokeWidth="4.2"
                  strokeOpacity="0.38"
                />
              )}

              {/* 1/(s - 1) の左枝と右枝（s = 1 を繋がずに独立描画） */}
              {showPole && (
                <>
                  <path
                    d={chart.poleLeftPath}
                    fill="none"
                    stroke="var(--critical-line-stroke)"
                    strokeWidth="2.1"
                    strokeDasharray="6,4"
                  />
                  <path
                    d={chart.poleRightPath}
                    fill="none"
                    stroke="var(--critical-line-stroke)"
                    strokeWidth="2.1"
                    strokeDasharray="6,4"
                  />
                </>
              )}

              {/* ζ(s) の左枝と右枝（s = 1 を繋がずに独立描画） */}
              {showZeta && (
                <>
                  <path
                    d={chart.zetaLeftPath}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.6"
                  />
                  <path
                    d={chart.zetaRightPath}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.6"
                  />
                </>
              )}

              {/* 差 ζ(s) - 1/(s - 1) は (0, 3) 全体で滑らかな 1 本の曲線 */}
              {showDiff && (
                <path
                  d={chart.diffPath}
                  fill="none"
                  stroke="var(--point-sym)"
                  strokeWidth="2.8"
                />
              )}
            </g>

            {/* s → 0⁺ の白抜き端点（開区間 0 < s < 3 の明示） */}
            {showZeta && (
              <circle
                cx={dims.padL}
                cy={chart.mapY(-0.5)}
                r="3.2"
                fill="var(--bg-main)"
                stroke="var(--accent)"
                strokeWidth="1.8"
              />
            )}
            {showPole && (
              <circle
                cx={dims.padL}
                cy={chart.mapY(-1)}
                r="3.2"
                fill="var(--bg-main)"
                stroke="var(--critical-line-stroke)"
                strokeWidth="1.8"
              />
            )}
            {showDiff && (
              <circle
                cx={dims.padL}
                cy={chart.mapY(0.5)}
                r="3.2"
                fill="var(--bg-main)"
                stroke="var(--point-sym)"
                strokeWidth="1.8"
              />
            )}

            {/* 常に表示する (1, γ_E) マーカーと右下空き領域への引き出しラベル */}
            {showDiff && (
              <g>
                <line
                  x1={poleX + 4}
                  y1={gammaY + 4}
                  x2={gammaLabelX - 2}
                  y2={gammaLabelY - 6}
                  stroke="var(--point-sym)"
                  strokeWidth="1.3"
                />
                <circle
                  cx={poleX}
                  cy={gammaY}
                  r={isPole ? 6 : 4.8}
                  fill="var(--point-sym)"
                  stroke="var(--bg-main)"
                  strokeWidth="2"
                />
                <text
                  x={gammaLabelX}
                  y={gammaLabelY}
                  fontSize={dims.tickFs}
                  fontWeight="bold"
                  fill="var(--point-sym)"
                >
                  γ
                  <tspan dy="3" fontSize={dims.tickFs - 2.5}>
                    E
                  </tspan>
                  <tspan dy="-3"> ≈ 0.577</tspan>
                </text>
              </g>
            )}

            {/* 極の注記（左上空き領域） */}
            <text
              x={poleX - 6}
              y={dims.padT + 15}
              textAnchor="end"
              fontSize={dims.tickFs - 0.5}
              fontWeight="bold"
              fill="var(--ch2-pole)"
            >
              s = 1（極）
            </text>

            {/* 観測点 s のドット */}
            {!isPole &&
              showPole &&
              probe.poleVal !== null &&
              probe.poleVal >= chart.yMin &&
              probe.poleVal <= chart.yMax && (
                <circle
                  cx={probeX}
                  cy={chart.mapY(probe.poleVal)}
                  r="4"
                  fill="var(--critical-line-stroke)"
                  stroke="var(--bg-main)"
                  strokeWidth="1.5"
                />
              )}
            {!isPole &&
              showZeta &&
              probe.zetaVal !== null &&
              probe.zetaVal >= chart.yMin &&
              probe.zetaVal <= chart.yMax && (
                <circle
                  cx={probeX}
                  cy={chart.mapY(probe.zetaVal)}
                  r="4.5"
                  fill="var(--accent)"
                  stroke="var(--bg-main)"
                  strokeWidth="1.5"
                />
              )}
            {!isPole && showDiff && (
              <circle
                cx={probeX}
                cy={chart.mapY(probe.diffVal)}
                r="4.5"
                fill="var(--point-sym)"
                stroke="var(--bg-main)"
                strokeWidth="1.5"
              />
            )}
          </svg>
        </div>

        <div className="ch2-legend" aria-label="グラフ凡例">
          {showZeta && (
            <span className="ch2-legend-item">
              <span
                className="ch2-swatch ch2-swatch-solid"
                style={{ backgroundColor: 'var(--accent)' }}
                aria-hidden="true"
              />
              <span>
                <MathInline tex="\zeta(s)" />
              </span>
            </span>
          )}
          {showPole && (
            <span className="ch2-legend-item">
              <span
                className="ch2-swatch ch2-swatch-dashed"
                style={{ color: 'var(--critical-line-stroke)' }}
                aria-hidden="true"
              />
              <span>
                <MathInline tex="\frac{1}{s-1}" />
              </span>
            </span>
          )}
          {showDiff && (
            <span className="ch2-legend-item">
              <span
                className="ch2-swatch ch2-swatch-solid"
                style={{ backgroundColor: 'var(--point-sym)' }}
                aria-hidden="true"
              />
              <span>
                差 <MathInline tex="\zeta(s) - \frac{1}{s-1}" />
              </span>
            </span>
          )}
          <span className="ch2-legend-item">
            <span className="ch2-swatch ch2-swatch-pole" aria-hidden="true" />
            <span>
              極 <MathInline tex="s = 1" />
            </span>
          </span>
          {showDiff && (
            <span className="ch2-legend-item">
              <span className="ch2-swatch ch2-swatch-dot" aria-hidden="true" />
              <span>
                <MathInline tex="(1, \gamma_{\mathrm{E}})" />
              </span>
            </span>
          )}
          {showNegShade && (
            <span className="ch2-legend-item">
              <span className="ch2-swatch ch2-swatch-band" aria-hidden="true" />
              <span>
                <MathInline tex="0 < s < 1" /> の負値領域（<MathInline tex="y < 0" />）
              </span>
            </span>
          )}
        </div>
      </div>

      <div className="ch2-bottom-grid">
        {/* 操作パネル */}
        <div className="ch2-card">
          <h5 className="ch2-card-title">観測点と表示の操作</h5>

          <div className="ch2-slider-block">
            <label className="ch2-slider-label" htmlFor={`${uid}-zeta-s`}>
              <span>
                観測点 <MathInline tex="s" />（<MathInline tex="0 < s < 3" />）
              </span>
              <span className="ch2-mono">s = {s.toFixed(2)}</span>
            </label>
            <input
              id={`${uid}-zeta-s`}
              className="ch2-slider"
              type="range"
              min={0.02}
              max={2.98}
              step={0.01}
              value={s}
              onChange={(e) => setSValue(Number(e.target.value))}
            />
            <div className="ch2-preset-row">
              {ZETA_S_PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  className={`ch2-preset-btn${Math.abs(s - preset.value) < 1e-6 ? ' is-active' : ''}`}
                  onClick={() => setSValue(preset.value)}
                >
                  s = {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ch2-toggles">
            <label className="ch2-toggle-row">
              <input
                type="checkbox"
                checked={showZeta}
                onChange={(e) => setShowZeta(e.target.checked)}
              />
              <span>
                <MathInline tex="\zeta(s)" />（青実線）を表示
              </span>
            </label>
            <label className="ch2-toggle-row">
              <input
                type="checkbox"
                checked={showPole}
                onChange={(e) => setShowPole(e.target.checked)}
              />
              <span>
                特異項 <MathInline tex="\frac{1}{s-1}" />（橙破線）を表示
              </span>
            </label>
            <label className="ch2-toggle-row">
              <input
                type="checkbox"
                checked={showDiff}
                onChange={(e) => setShowDiff(e.target.checked)}
              />
              <span>
                差 <MathInline tex="\zeta(s) - \frac{1}{s-1}" />（緑実線）を表示
              </span>
            </label>
            <label className="ch2-toggle-row">
              <input
                type="checkbox"
                checked={showNegShade}
                onChange={(e) => setShowNegShade(e.target.checked)}
              />
              <span>
                区間 <MathInline tex="(0, 1)" /> の負値領域（<MathInline tex="y < 0" />）を網掛け表示
              </span>
            </label>
          </div>
        </div>

        {/* 読み取り値パネル */}
        <div className="ch2-card">
          <h5 className="ch2-card-title">
            観測点 <MathInline tex={`s = ${s.toFixed(2)}`} /> での値
          </h5>

          <dl className="ch2-readout-list">
            <div className="ch2-readout-row">
              <dt className="ch2-readout-key">
                <MathInline tex="\zeta(s)" />
              </dt>
              <dd className={`ch2-readout-val ${isPole ? 'is-pole' : 'is-accent'}`}>
                {isPole || probe.zetaVal === null
                  ? '未定義（s → 1∓ で ∓∞）'
                  : `${formatDecimal(probe.zetaVal, 6)}${isNegZone ? '（負）' : ''}`}
              </dd>
            </div>
            <div className="ch2-readout-row">
              <dt className="ch2-readout-key">
                <MathInline tex="\frac{1}{s-1}" />
              </dt>
              <dd className={`ch2-readout-val ${isPole ? 'is-pole' : 'is-amber'}`}>
                {isPole || probe.poleVal === null
                  ? '未定義（s → 1∓ で ∓∞）'
                  : formatDecimal(probe.poleVal, 6)}
              </dd>
            </div>
            <div className="ch2-readout-row">
              <dt className="ch2-readout-key">
                {isPole ? (
                  <>
                    極限 <MathInline tex="\lim_{s\to 1}\bigl(\zeta(s) - \frac{1}{s-1}\bigr)" />
                  </>
                ) : (
                  <>
                    差 <MathInline tex="\zeta(s) - \frac{1}{s-1}" />
                  </>
                )}
              </dt>
              <dd className="ch2-readout-val is-teal">
                {isPole ? (
                  <>
                    <MathInline tex="\gamma_{\mathrm{E}}" /> ≈ {formatDecimal(EULER_MASCHERONI, 6)}
                  </>
                ) : (
                  formatDecimal(probe.diffVal, 6)
                )}
              </dd>
            </div>
            <div className="ch2-readout-row">
              <dt className="ch2-readout-key">
                積分項 <MathInline tex="s\int_1^\infty \frac{\{x\}}{x^{s+1}}\,dx" />
              </dt>
              <dd className="ch2-readout-val">{formatDecimal(probe.sIntegralTerm, 6)}</dd>
            </div>
            <div className="ch2-readout-row">
              <dt className="ch2-readout-key">
                <MathInline tex="\gamma_{\mathrm{E}}" /> との差の絶対値
              </dt>
              <dd className="ch2-readout-val">
                {isPole ? '0（一致）' : formatResidual(probe.devFromGamma)}
              </dd>
            </div>
          </dl>

          <div className="ch2-insight-box">
            {isPole ? (
              <>
                <strong>観察ポイント：</strong>
                <MathInline tex="s = 1" /> では <MathInline tex="\zeta(s)" /> も{' '}
                <MathInline tex="\frac{1}{s-1}" /> も左右から逆向きに無限大へ発散し値が定まりません。
                しかし差の曲線は途切れずに点 <MathInline tex="(1, \gamma_{\mathrm{E}})" />（高さ約{' '}
                <MathInline tex="0.577216" />）を通過します。
              </>
            ) : isNegZone ? (
              <>
                <strong>観察ポイント：</strong>
                <MathInline tex="0 < s < 1" /> では第1項 <MathInline tex="\frac{s}{s-1} < 0" /> からさらに正の積分項{' '}
                <MathInline tex="s I(s) > 0" /> を引くため、常に <MathInline tex="\zeta(s) < 0" /> です（とくに実軸上の{' '}
                <MathInline tex="(0, 1)" /> に零点はありません）。
              </>
            ) : (
              <>
                <strong>観察ポイント：</strong>
                <MathInline tex="s > 1" /> では <MathInline tex="\zeta(s) > 1" /> であり、
                <MathInline tex="s" /> を <MathInline tex="1^+" /> に近づけると{' '}
                <MathInline tex="\zeta(s)" /> と <MathInline tex="\frac{1}{s-1}" /> の縦の間隔は滑らかに{' '}
                <MathInline tex="\gamma_{\mathrm{E}} \approx 0.5772" /> へ収束します。
              </>
            )}
          </div>
        </div>
      </div>

      <p className="ch2-disclaimer">
        ※ 本図の曲線と読み取り値は、正則部 <MathInline tex="\zeta(s) - \frac{1}{s-1}" /> をオイラー・マクローリン公式（<MathInline tex="M = 16" />、ベルヌーイ数 <MathInline tex="B_2" />〜<MathInline tex="B_{14}" />）で直接計算して桁落ちを防いだ数値例です。数値グラフは視覚的な理解を助けるものであり、定理 4.3 の厳密な証明の代わりにはなりません。
      </p>
    </section>
  );
}
