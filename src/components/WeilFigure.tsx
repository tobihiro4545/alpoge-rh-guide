import { useCallback, useId, useMemo, useRef, useState } from 'react';
import { MathInline } from './Math';
import {
  CartesianPlot,
  PartThreeColumns,
  PartThreeFigure,
  PartThreePlotCard,
  clamp,
  formatAxisTick,
  formatScientific,
  formatSigned,
  toSuperscript,
  useContainerWidth,
  type LegendItem,
  type PartThreeColorToken,
  type PlotBand,
  type PlotGuideLine,
  type PlotMarker,
  type PlotSeries
} from './PartThreePlot';
import {
  ZERO_HEIGHTS,
  primePowers,
  wave,
  weilTerms,
  type PrimePower,
  type WeilWindowKind
} from './explicitFormulaMath';

const DEFAULT_KIND: WeilWindowKind = 'gaussian';
const DEFAULT_U0 = 2.0;
const DEFAULT_W = 0.45;
const DEFAULT_K = 20;

const K_PRESETS: readonly number[] = [0, 5, 20, 50, 100];
const MAX_K = ZERO_HEIGHTS.length; // 100
const LOG_TWO_PI = Math.log(2 * Math.PI);
const LOG_ERR_FLOOR = -14;
const SPIKE_VIEW_MAX_U = 6;
const REL_DENOM_EPS = 1e-12;

/** 切りの良い目盛り上限を返す補助関数 */
function niceCeiling(v: number, minVal = 0.5): number {
  const safe = Math.max(minVal, Number.isFinite(v) ? v : minVal);
  const exp = Math.pow(10, Math.floor(Math.log10(safe)));
  const frac = safe / exp;
  if (frac <= 1.0) return 1.0 * exp;
  if (frac <= 1.25) return 1.25 * exp;
  if (frac <= 1.5) return 1.5 * exp;
  if (frac <= 2.0) return 2.0 * exp;
  if (frac <= 2.5) return 2.5 * exp;
  if (frac <= 3.0) return 3.0 * exp;
  if (frac <= 4.0) return 4.0 * exp;
  if (frac <= 5.0) return 5.0 * exp;
  if (frac <= 6.0) return 6.0 * exp;
  if (frac <= 8.0) return 8.0 * exp;
  return 10.0 * exp;
}

function makeLinearTicks(lo: number, hi: number, count = 4): number[] {
  const safeLo = Number.isFinite(lo) ? lo : 0;
  const safeHi = Number.isFinite(hi) && hi > safeLo ? hi : safeLo + 1;
  const step = (safeHi - safeLo) / count;
  const out: number[] = [];
  for (let i = 0; i <= count; i += 1) {
    const v = safeLo + step * i;
    out.push(Math.abs(v) < 1e-11 ? 0 : Number(v.toFixed(6)));
  }
  return out;
}

/** 零点対個数 K に応じた重なりにくい整数目盛り列と横軸範囲を作る */
function makeKAxis(K: number): { domain: readonly [number, number]; ticks: number[] } {
  if (K <= 0) {
    return { domain: [0, 5], ticks: [0, 1, 2, 3, 4, 5] };
  }
  if (K === 1) {
    return { domain: [0, 2], ticks: [0, 1, 2] };
  }
  if (K <= 5) {
    const ticks: number[] = [];
    for (let k = 0; k <= K; k += 1) ticks.push(k);
    return { domain: [0, K], ticks };
  }
  let step = 1;
  if (K <= 12) step = 2;
  else if (K <= 25) step = 5;
  else if (K <= 60) step = 10;
  else step = 20;

  const ticks: number[] = [0];
  for (let k = step; k < K; k += step) {
    ticks.push(k);
  }
  if (K - ticks[ticks.length - 1] < step * 0.45 && ticks.length > 1) {
    ticks[ticks.length - 1] = K;
  } else {
    ticks.push(K);
  }
  return { domain: [0, K], ticks };
}

/** 試験窓関数 h(u) の単体評価（左パネルの連続曲線描画用） */
function evalTestWindow(kind: WeilWindowKind, u0: number, w: number, u: number): number {
  const z = (u - u0) / Math.max(w, 1e-9);
  if (kind === 'gaussian') {
    return Math.exp(-z * z);
  }
  const z2 = z * z;
  if (z2 >= 1) return 0;
  return Math.exp(-1 / (1 - z2));
}

/** 中点規約に従う生のチェビシェフ階段関数 ψ₀(x) の厳密評価（x < 2 では 0） */
function evalExactPsi0(x: number, powers: readonly PrimePower[]): number {
  if (!(x > 0) || !Number.isFinite(x)) return 0;
  let sum = 0;
  for (let i = 0; i < powers.length; i += 1) {
    const { n, lambda } = powers[i];
    if (n < x - 1e-11) {
      sum += lambda;
    } else if (Math.abs(n - x) <= 1e-11) {
      sum += 0.5 * lambda;
      break;
    } else {
      break;
    }
  }
  return sum;
}

/** 各項の内訳を比較する符号付き横棒グラフ（SVG・テーマトークン対応） */
interface BreakdownBarItem {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly color: PartThreeColorToken;
}

const TOKEN_COLOR: Record<PartThreeColorToken, string> = {
  primary: 'var(--p3-primary)',
  secondary: 'var(--p3-secondary)',
  rose: 'var(--p3-rose)',
  amber: 'var(--p3-amber)',
  violet: 'var(--p3-violet)',
  warn: 'var(--p3-warn)',
  muted: 'var(--p3-muted)'
};

function SignedBreakdownChart({
  ariaLabel,
  items
}: {
  readonly ariaLabel: string;
  readonly items: readonly BreakdownBarItem[];
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const width = useContainerWidth(wrapRef, 420);
  const isCompact = width < 340;

  const geom = useMemo(() => {
    const W = isCompact ? 310 : 450;
    const rowH = isCompact ? 42 : 40;
    const padL = 12;
    const padR = 12;
    const padT = 10;
    const padB = 26;
    const H = padT + items.length * rowH + padB;
    const plotW = W - padL - padR;

    let maxAbs = 0;
    for (const item of items) {
      if (Number.isFinite(item.value)) {
        const av = Math.abs(item.value);
        if (av > maxAbs) maxAbs = av;
      }
    }
    const lim = maxAbs < 1e-12 ? 1 : niceCeiling(maxAbs * 1.12, 0.1);
    const hasNeg = items.some((it) => it.value < -1e-12);
    const lo = hasNeg ? -lim : 0;
    const hi = lim;
    const span = Math.max(1e-12, hi - lo);
    const mapX = (v: number) => padL + ((clamp(v, lo, hi) - lo) / span) * plotW;
    const ticks = hasNeg ? [-lim, -lim / 2, 0, lim / 2, lim] : [0, lim / 4, lim / 2, (3 * lim) / 4, lim];
    const labelFs = isCompact ? 10.4 : 11.2;
    const valFs = isCompact ? 10.2 : 11.0;
    const tickFs = isCompact ? 9.8 : 10.4;

    return { W, H, rowH, padL, padR, padT, padB, plotW, lo, hi, mapX, ticks, labelFs, valFs, tickFs };
  }, [isCompact, items]);

  const zeroX = geom.mapX(0);
  const axisY = geom.padT + items.length * geom.rowH + 4;

  return (
    <div ref={wrapRef} className="p3-svg-wrap">
      <svg
        className="p3-svg"
        viewBox={`0 0 ${geom.W} ${geom.H}`}
        role="img"
        aria-label={ariaLabel}
      >
        <rect
          x={0}
          y={0}
          width={geom.W}
          height={geom.H}
          fill="var(--bg-sub)"
        />

        {/* 縦グリッド */}
        {geom.ticks.map((tv, idx) => {
          const px = geom.mapX(tv);
          const isZero = Math.abs(tv) < 1e-10;
          return (
            <g key={`bg-${idx}`}>
              <line
                x1={px}
                y1={geom.padT}
                x2={px}
                y2={axisY}
                stroke={isZero ? 'var(--p3-axis)' : 'var(--p3-grid)'}
                strokeWidth={isZero ? 1.3 : 1}
                strokeDasharray={isZero ? undefined : '2 3'}
              />
              <text
                x={px}
                y={axisY + 14}
                textAnchor={idx === 0 ? 'start' : idx === geom.ticks.length - 1 ? 'end' : 'middle'}
                fontSize={geom.tickFs}
                fill="var(--text-sub)"
              >
                {formatAxisTick(tv)}
              </text>
            </g>
          );
        })}

        {/* 各項目のラベル・数値・符号付き棒 */}
        {items.map((item, idx) => {
          const rowTop = geom.padT + idx * geom.rowH;
          const barY = rowTop + 20;
          const barH = 12;
          const valX = geom.mapX(item.value);
          const barLeft = Math.min(zeroX, valX);
          const barW = Math.abs(valX - zeroX);
          const color = TOKEN_COLOR[item.color];

          return (
            <g key={item.id}>
              <text
                x={geom.padL}
                y={rowTop + 13}
                textAnchor="start"
                fontSize={geom.labelFs}
                fontWeight={600}
                fill="var(--text-main)"
              >
                {item.label}
              </text>
              <text
                x={geom.W - geom.padR}
                y={rowTop + 13}
                textAnchor="end"
                fontSize={geom.valFs}
                fontWeight={700}
                fill={color}
                className="p3-mono"
              >
                {formatSigned(item.value, 5)}
              </text>
              <rect
                x={geom.padL}
                y={barY}
                width={geom.plotW}
                height={barH}
                rx={3}
                fill="var(--bg-main)"
                stroke="var(--border)"
                strokeWidth={0.8}
              />
              {barW > 0.4 ? (
                <rect
                  x={barLeft}
                  y={barY + 1}
                  width={Math.max(1.5, barW)}
                  height={barH - 2}
                  rx={2}
                  fill={color}
                  opacity={0.88}
                />
              ) : null}
            </g>
          );
        })}

        {/* 0 基準軸を最前面に重ねる */}
        <line
          x1={zeroX}
          y1={geom.padT}
          x2={zeroX}
          y2={axisY}
          stroke="var(--p3-axis)"
          strokeWidth={1.35}
        />
      </svg>
    </div>
  );
}

export function WeilFigure() {
  const uid = useId();
  const [kind, setKind] = useState<WeilWindowKind>(DEFAULT_KIND);
  const [u0, setU0] = useState<number>(DEFAULT_U0);
  const [w, setW] = useState<number>(DEFAULT_W);
  const [K, setK] = useState<number>(DEFAULT_K);
  const [showBreakdown, setShowBreakdown] = useState<boolean>(false);
  const [showRawComparison, setShowRawComparison] = useState<boolean>(false);

  const handleReset = useCallback(() => {
    setKind(DEFAULT_KIND);
    setU0(DEFAULT_U0);
    setW(DEFAULT_W);
    setK(DEFAULT_K);
    setShowBreakdown(false);
    setShowRawComparison(false);
  }, []);

  // パラメータ (kind, u0, w) からヴェイユ明示公式の素数和・極・ガンマ・100 対の波を一括メモ化
  const weil = useMemo(() => weilTerms(kind, u0, w), [kind, u0, w]);

  const xCenter = Math.exp(u0);
  const gaussA = 1 / (w * w);

  // 現在の K（0〜100 対）に対応する右辺・零点寄与・誤差
  const metrics = useMemo(() => {
    const rhsK = weil.partial[K];
    let zeroSumK = 0;
    for (let k = 0; k < K; k += 1) {
      zeroSumK += weil.waves[k];
    }
    const absError = Math.abs(weil.prime - rhsK);
    const relError = Math.abs(weil.prime) > REL_DENOM_EPS ? absError / Math.abs(weil.prime) : null;
    const gammaMax = K > 0 ? ZERO_HEIGHTS[K - 1] : null;
    const nextWaveMag = K < MAX_K ? Math.abs(weil.waves[K]) : null;
    return {
      rhsK,
      zeroSumK,
      absError,
      relError,
      gammaMax,
      nextWaveMag
    };
  }, [weil, K]);

  // 左パネル：素数冪スパイク列 Λ(n)/√n と対称窓 h(u) + h(-u)、重み付き積
  const primePanelData = useMemo(() => {
    const windowPts: Array<readonly [number, number]> = [];
    const steps = 320;
    let maxWindow = 0;
    for (let i = 0; i <= steps; i += 1) {
      const u = (SPIKE_VIEW_MAX_U * i) / steps;
      const val = evalTestWindow(kind, u0, w, u) + evalTestWindow(kind, u0, w, -u);
      windowPts.push([u, val]);
      if (val > maxWindow) maxWindow = val;
    }

    const rawSpikePts: Array<readonly [number, number] | null> = [];
    const weightedSpikePts: Array<readonly [number, number] | null> = [];
    const weightedMarkers: PlotMarker[] = [];

    let maxRaw = 0;
    let maxWeighted = 0;
    let activeSpikeCount = 0;

    for (let i = 0; i < weil.spikes.length; i += 1) {
      const sp = weil.spikes[i];
      const u = Math.log(sp.n);
      if (u > SPIKE_VIEW_MAX_U) continue;
      rawSpikePts.push([u, 0], [u, sp.weight], null);
      if (sp.weight > maxRaw) maxRaw = sp.weight;

      const prod = sp.weight * sp.window;
      if (prod > 1e-6) {
        activeSpikeCount += 1;
        weightedSpikePts.push([u, 0], [u, prod], null);
        if (prod > maxWeighted) maxWeighted = prod;
      }
    }

    // 重み付き積が大きい上位点のみ先端ドットを打って視認性を保つ
    const markerThreshold = maxWeighted > 0 ? maxWeighted * 0.08 : 1;
    let markerCount = 0;
    for (let i = 0; i < weil.spikes.length && markerCount < 28; i += 1) {
      const sp = weil.spikes[i];
      const u = Math.log(sp.n);
      if (u > SPIKE_VIEW_MAX_U) continue;
      const prod = sp.weight * sp.window;
      if (prod >= markerThreshold) {
        weightedMarkers.push({
          id: `sp-${sp.n}`,
          x: u,
          y: prod,
          color: 'rose',
          kind: 'dot',
          radius: 3.1
        });
        markerCount += 1;
      }
    }

    const yTop = niceCeiling(Math.max(maxWindow, maxRaw, maxWeighted, 0.5) * 1.14, 0.5);

    const series: PlotSeries[] = [
      {
        id: 'raw-spikes',
        points: rawSpikePts,
        color: 'muted',
        strokeWidth: 1.1,
        opacity: 0.52
      },
      {
        id: 'window-curve',
        points: windowPts,
        color: 'secondary',
        strokeWidth: 2.0,
        areaToZero: true
      }
    ];
    if (weightedSpikePts.length > 0) {
      series.push({
        id: 'weighted-spikes',
        points: weightedSpikePts,
        color: 'rose',
        strokeWidth: 2.3
      });
    }

    const bands: PlotBand[] = [];
    if (kind === 'bump') {
      const b0 = clamp(u0 - w, 0, SPIKE_VIEW_MAX_U);
      const b1 = clamp(u0 + w, 0, SPIKE_VIEW_MAX_U);
      if (b1 > b0) {
        bands.push({
          id: 'bump-support',
          x0: b0,
          x1: b1,
          color: 'secondary'
        });
      }
    }

    const vLines: PlotGuideLine[] = [
      {
        id: 'u0-line',
        value: u0,
        color: 'amber',
        dash: '4 3',
        strokeWidth: 1.25,
        label: `u₀ = ${u0.toFixed(2)}`
      }
    ];

    let hasPrimeInBumpNonzero = false;
    if (kind === 'bump') {
      for (let i = 0; i < weil.spikes.length; i += 1) {
        const u = Math.log(weil.spikes[i].n);
        if (Math.abs(u - u0) < w || Math.abs(-u - u0) < w) {
          hasPrimeInBumpNonzero = true;
          break;
        }
      }
    }
    const hasNoPrimeInBump = kind === 'bump' && !hasPrimeInBumpNonzero;
    const truncatedOutsideView = weil.cutoff > Math.floor(Math.exp(SPIKE_VIEW_MAX_U));

    return {
      series,
      bands,
      vLines,
      markers: weightedMarkers,
      yDomain: [0, yTop] as readonly [number, number],
      yTicks: makeLinearTicks(0, yTop, 4),
      activeSpikeCount,
      hasNoPrimeInBump,
      truncatedOutsideView
    };
  }, [kind, u0, w, weil]);

  // 右パネル：スペクトル部分和 RHS_k（k = 0..K）と左辺真値（水平破線）
  const convergencePanelData = useMemo(() => {
    const kAxis = makeKAxis(K);
    const pts: Array<readonly [number, number]> = [];
    let minY = weil.prime;
    let maxY = weil.prime;

    for (let k = 0; k <= K; k += 1) {
      const val = weil.partial[k];
      pts.push([k, val]);
      if (val < minY) minY = val;
      if (val > maxY) maxY = val;
    }

    const rawSpan = maxY - minY;
    const scaleRef = Math.max(Math.abs(weil.prime), Math.abs(weil.partial[0]), 0.1);
    const minHalfSpan = Math.max(scaleRef * 0.012, 0.004);
    const pad = Math.max(rawSpan * 0.18, minHalfSpan);
    const yLo = minY - pad;
    const yHi = maxY + pad;

    const series: PlotSeries[] =
      K >= 1
        ? [
            {
              id: 'rhs-partial',
              points: pts,
              color: 'primary',
              strokeWidth: 2.2
            }
          ]
        : [];

    const hLines: PlotGuideLine[] = [
      {
        id: 'lhs-truth',
        value: weil.prime,
        color: 'rose',
        dash: '5 3',
        strokeWidth: 1.4,
        label: `左辺 = ${formatSigned(weil.prime, 4)}`
      }
    ];

    const markers: PlotMarker[] = [
      {
        id: 'rhs-current',
        x: K,
        y: weil.partial[K],
        color: 'primary',
        kind: 'dot',
        radius: 4.3
      }
    ];
    if (K > 0) {
      markers.push({
        id: 'rhs-zero',
        x: 0,
        y: weil.partial[0],
        color: 'violet',
        kind: 'ring',
        radius: 3.6
      });
    }

    return {
      xDomain: kAxis.domain,
      xTicks: kAxis.ticks,
      yDomain: [yLo, yHi] as readonly [number, number],
      yTicks: makeLinearTicks(yLo, yHi, 4),
      series,
      hLines,
      markers
    };
  }, [weil, K]);

  // トグル：生の階段 ψ₀(x) − x の K 項打切り誤差 vs ヴェイユ平滑化誤差の対比
  const rawComparisonData = useMemo(() => {
    const kAxis = makeKAxis(K);
    const isOutOfDomain = u0 <= 1e-9 || xCenter <= 1 + 1e-9;

    const weilLogPts: Array<readonly [number, number]> = [];
    for (let k = 0; k <= K; k += 1) {
      const err = Math.abs(weil.prime - weil.partial[k]);
      const logE = Math.max(LOG_ERR_FLOOR, Math.log10(Math.max(err, 1e-16)));
      weilLogPts.push([k, logE]);
    }

    if (isOutOfDomain) {
      const series: PlotSeries[] =
        K >= 1
          ? [
              {
                id: 'weil-err-only',
                points: weilLogPts,
                color: 'primary',
                strokeWidth: 2.2
              }
            ]
          : [];
      const markers: PlotMarker[] = [
        {
          id: 'weil-err-pt',
          x: K,
          y: weilLogPts[K][1],
          color: 'primary',
          kind: 'dot',
          radius: 4.1
        }
      ];
      return {
        isOutOfDomain: true as const,
        xDomain: kAxis.domain,
        xTicks: kAxis.ticks,
        yDomain: [LOG_ERR_FLOOR, 2] as readonly [number, number],
        yTicks: [-14, -10, -6, -2, 2],
        series,
        markers,
        psi0Exact: null,
        rawFluctExact: null,
        rawApproxK: null,
        rawAbsErrorK: null,
        isBelowTwo: true
      };
    }

    const powers = primePowers(Math.ceil(xCenter) + 1);
    const psi0Exact = evalExactPsi0(xCenter, powers);
    const rawFluctExact = psi0Exact - xCenter;
    // 1 - x^{-2} = 1 - e^{-2u0} = -expm1(-2u0) で x → 1+ の桁落ちを防ぐ
    const oneMinusInvX2 = -Math.expm1(-2 * u0);
    const rawBase = -LOG_TWO_PI - 0.5 * Math.log(oneMinusInvX2);

    const rawLogPts: Array<readonly [number, number]> = [];
    let runningRaw = rawBase;
    let rawAbsErrorK = Math.abs(rawFluctExact - runningRaw);
    let maxLog = Math.max(weilLogPts[0][1], Math.max(LOG_ERR_FLOOR, Math.log10(Math.max(rawAbsErrorK, 1e-16))));

    rawLogPts.push([0, Math.max(LOG_ERR_FLOOR, Math.log10(Math.max(rawAbsErrorK, 1e-16)))]);

    for (let k = 1; k <= K; k += 1) {
      runningRaw += wave(xCenter, 0.5, ZERO_HEIGHTS[k - 1]);
      const err = Math.abs(rawFluctExact - runningRaw);
      const logE = Math.max(LOG_ERR_FLOOR, Math.log10(Math.max(err, 1e-16)));
      rawLogPts.push([k, logE]);
      if (logE > maxLog) maxLog = logE;
      if (weilLogPts[k][1] > maxLog) maxLog = weilLogPts[k][1];
      if (k === K) rawAbsErrorK = err;
    }

    const yTop = Math.max(2, Math.ceil(maxLog + 0.6));
    const yTicks: number[] = [];
    const tickSpan = yTop - LOG_ERR_FLOOR;
    const tickStep = tickSpan > 16 ? 5 : 4;
    for (let v = LOG_ERR_FLOOR; v <= yTop; v += tickStep) {
      yTicks.push(v);
    }
    if (yTop - yTicks[yTicks.length - 1] < tickStep * 0.45 && yTicks.length > 1) {
      yTicks[yTicks.length - 1] = yTop;
    } else if (yTicks[yTicks.length - 1] !== yTop) {
      yTicks.push(yTop);
    }

    const series: PlotSeries[] =
      K >= 1
        ? [
            {
              id: 'raw-err-curve',
              points: rawLogPts,
              color: 'amber',
              strokeWidth: 2.0,
              dash: '5 3'
            },
            {
              id: 'weil-err-curve',
              points: weilLogPts,
              color: 'primary',
              strokeWidth: 2.2
            }
          ]
        : [];

    const markers: PlotMarker[] = [
      {
        id: 'raw-err-cur',
        x: K,
        y: rawLogPts[K][1],
        color: 'amber',
        kind: 'diamond',
        radius: 4.1
      },
      {
        id: 'weil-err-cur',
        x: K,
        y: weilLogPts[K][1],
        color: 'primary',
        kind: 'dot',
        radius: 4.1
      }
    ];

    return {
      isOutOfDomain: false as const,
      xDomain: kAxis.domain,
      xTicks: kAxis.ticks,
      yDomain: [LOG_ERR_FLOOR, yTop] as readonly [number, number],
      yTicks,
      series,
      markers,
      psi0Exact,
      rawFluctExact,
      rawApproxK: runningRaw,
      rawAbsErrorK,
      isBelowTwo: xCenter < 2
    };
  }, [weil, u0, xCenter, K]);

  const breakdownItems = useMemo<BreakdownBarItem[]>(
    () => [
      { id: 'lhs', label: '左辺（素数冪和）', value: weil.prime, color: 'rose' },
      { id: 'poles', label: '極項 Φ(1) + Φ(0)', value: weil.poles, color: 'secondary' },
      { id: 'zeros', label: `零点寄与（${K} 対）`, value: metrics.zeroSumK, color: 'primary' },
      { id: 'gamma', label: 'ガンマ項 I_Γ(h)', value: weil.gamma, color: 'violet' },
      { id: 'rhs', label: `右辺合計 RHS_${K}`, value: metrics.rhsK, color: 'amber' }
    ],
    [weil.prime, weil.poles, weil.gamma, metrics.zeroSumK, metrics.rhsK, K]
  );

  const primeLegend: LegendItem[] = [
    {
      id: 'lg-win',
      kind: 'line',
      color: 'secondary',
      label: <MathInline tex="h(u) + h(-u)" />
    },
    {
      id: 'lg-raw',
      kind: 'bar',
      color: 'muted',
      label: (
        <>
          素数冪の重み <MathInline tex="\frac{\Lambda(n)}{\sqrt{n}}" />
        </>
      )
    },
    {
      id: 'lg-prod',
      kind: 'dot',
      color: 'rose',
      label: (
        <>
          窓との積 <MathInline tex="\frac{\Lambda(n)}{\sqrt{n}}(h(\log n)+h(-\log n))" />
        </>
      )
    },
    ...(kind === 'bump'
      ? [
          {
            id: 'lg-supp',
            kind: 'band' as const,
            color: 'secondary' as const,
            label: (
              <>
                コンパクト台 <MathInline tex="[u_0 - w,\, u_0 + w]" />
              </>
            )
          }
        ]
      : [])
  ];

  const convLegend: LegendItem[] = [
    {
      id: 'lg-lhs',
      kind: 'dashed',
      color: 'rose',
      label: '左辺（素数冪和）'
    },
    {
      id: 'lg-rhs',
      kind: 'line',
      color: 'primary',
      label: (
        <>
          右辺部分和 <MathInline tex="\mathrm{RHS}_k" />（極＋ガンマ＋<MathInline tex="k" /> 対の零点）
        </>
      )
    },
    ...(K > 0
      ? [
          {
            id: 'lg-k0',
            kind: 'ring' as const,
            color: 'violet' as const,
            label: (
              <>
                <MathInline tex="k = 0" />（極項＋ガンマ項のみ）
              </>
            )
          }
        ]
      : [])
  ];

  const rawCompLegend: LegendItem[] = [
    {
      id: 'lg-sm-err',
      kind: 'line',
      color: 'primary',
      label: (
        <>
          ヴェイユ平滑化の絶対誤差 <MathInline tex="|\mathrm{LHS}-\mathrm{RHS}_k|" />
        </>
      )
    },
    ...(!rawComparisonData.isOutOfDomain
      ? [
          {
            id: 'lg-raw-err',
            kind: 'dashed' as const,
            color: 'amber' as const,
            label: (
              <>
                生の階段 <MathInline tex="\psi_0(x)-x" /> の <MathInline tex="k" /> 対打切り絶対誤差
              </>
            )
          }
        ]
      : [])
  ];

  const u0SliderId = `${uid}-u0`;
  const wSliderId = `${uid}-w`;
  const kSliderId = `${uid}-k`;
  const breakdownToggleId = `${uid}-breakdown`;
  const rawCompToggleId = `${uid}-rawcomp`;

  const bothExtrasOpen = showBreakdown && showRawComparison;
  const anyExtraOpen = showBreakdown || showRawComparison;

  const liveAnnouncement = useMemo(() => {
    const parts = [
      `窓種別 ${kind === 'gaussian' ? 'ガウス窓' : 'コンパクト台バンプ窓'}`,
      `中心 u0 = ${u0.toFixed(2)}（x = ${xCenter.toFixed(2)}）`,
      `窓幅 w = ${w.toFixed(2)}`,
      `使用零点対 K = ${K}`,
      `左辺 = ${formatSigned(weil.prime, 6)}`,
      `右辺 = ${formatSigned(metrics.rhsK, 6)}`,
      `絶対誤差 = ${formatScientific(metrics.absError, 2)}`
    ];
    if (metrics.relError !== null) {
      parts.push(`相対誤差 = ${formatScientific(metrics.relError, 2)}`);
    }
    return parts.join('、') + '。';
  }, [kind, u0, xCenter, w, K, weil.prime, metrics]);

  return (
    <PartThreeFigure
      ariaLabel="対話型図解 21.1：ヴェイユ型平滑化明示公式の両辺数値一致とスペクトル収束"
      title="対話型図解 21.1：ヴェイユ型平滑化明示公式の両辺数値一致とスペクトル収束"
      subtitle={
        <>
          試験窓関数 <MathInline tex="h" /> を用いたヴェイユ型明示公式（定理 21.3 (2)・問題 21.3）
          <MathInline tex="\sum_{n\ge 2}\frac{\Lambda(n)}{\sqrt{n}}(h(\log n)+h(-\log n)) = \Phi(1)+\Phi(0)-\sum_{\rho}\Phi(\rho)+I_\Gamma(h)" />{' '}
          の両辺を独立に計算し、上半平面の最初の <MathInline tex="K" /> 個とその共役からなる{' '}
          <MathInline tex="K" /> 対の非自明零点{' '}
          <MathInline tex="\frac{1}{2}\pm i\gamma_k" /> の和が急速に素数側の和へ収束する様子を観察します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">試験窓関数タイプ</span>
            <div className="p3-toolbar-actions">
              <span className={`p3-status-pill ${kind === 'bump' ? 'is-ok' : 'is-info'}`}>
                {kind === 'bump'
                  ? `コンパクト台・有限素数和（n ≤ ${weil.cutoff.toLocaleString()}）`
                  : `ガウス窓・無限和を n ≤ ${weil.cutoff.toLocaleString()} で数値打切り`}
              </span>
              <button
                type="button"
                className="p3-chip-btn is-reset"
                aria-label="パラメータを初期値へ戻す"
                onClick={handleReset}
              >
                初期値へ戻す
              </button>
            </div>
          </div>
          <div className="p3-btn-row" role="group" aria-label="窓関数タイプ切替">
            <button
              type="button"
              className={`p3-chip-btn${kind === 'gaussian' ? ' is-active' : ''}`}
              aria-pressed={kind === 'gaussian'}
              aria-label="ガウス窓を選択"
              onClick={() => setKind('gaussian')}
            >
              ガウス窓 <MathInline tex="h(u)=e^{-a(u-u_0)^2}" />
            </button>
            <button
              type="button"
              className={`p3-chip-btn${kind === 'bump' ? ' is-active' : ''}`}
              aria-pressed={kind === 'bump'}
              aria-label="コンパクト台バンプ窓を選択"
              onClick={() => setKind('bump')}
            >
              コンパクト台バンプ窓 <MathInline tex="h(u)=\beta((u-u_0)/w)" />
            </button>
          </div>
        </div>
      }
      questions={[
        <>
          <strong>ガウス窓とバンプ窓</strong>を切り替え、窓幅 <MathInline tex="w" /> を小さく（
          <MathInline tex="w = 0.15" /> 付近へ）すると空間側が鋭く局在する一方、周波数側の減衰が遅くなって一致に必要な零点対数{' '}
          <MathInline tex="K" /> が増える不確定性関係を観察しましょう。
        </>,
        <>
          <strong>生の階段と平滑化誤差の対比表示</strong>をオンにし、両者は対象と尺度の異なる 2 量である点に留意しつつ、同じ零点対数{' '}
          <MathInline tex="K" /> でヴェイユ平滑化の絶対誤差と生の階段{' '}
          <MathInline tex="\psi_0(x)-x" /> の打切り誤差（ギブズ振動が残る緩慢な収束）の桁の減衰傾向を比べましょう。
        </>,
        <>
          バンプ窓で <MathInline tex="u_0 = 0.0,\; w = 0.15" /> のように台に素数冪が 1 つも含まれない設定（左辺{' '}
          <MathInline tex="= 0" />）にしても、極項・ガンマ項・零点波の総和が互いに打ち消し合って{' '}
          <MathInline tex="0" /> へ近づくことを確かめましょう。
        </>
      ]}
      disclaimer={
        <>
          <strong>数値計算と証明の区別：</strong>
          本図解は LMFDB 準拠の上半平面の最初の 100 個の非自明零点虚部（<MathInline tex="\gamma_1,\dots,\gamma_{100}" />
          ）とその共役からなる 100 対と、有限桁の数値求積・打切り和を用いた探索的実験です。ガウス窓では左辺の無限素数冪和を{' '}
          <MathInline tex="n \le \lfloor e^{|u_0|+6w}\rfloor" /> で打ち切り、ガンマ項{' '}
          <MathInline tex="I_\Gamma(h)" /> を 32 点 Gauss-Legendre 求積等の数値積分で近似しています（バンプ窓では{' '}
          <MathInline tex="\Phi" /> も複合 Gauss-Legendre 求積で近似）。また生の階段{' '}
          <MathInline tex="\psi_0(x)-x" /> との対比は対象関数・尺度の異なる 2 量の絶対誤差を並べた参考比較であり、部分和の誤差は{' '}
          <MathInline tex="K" /> に対して必ずしも単調に減少しません。数値の一致は直感的理解のための確認であり、定理 21.3 の厳密な証明や精度保証を代替するものではありません。
        </>
      }
    >
      {/* 上段：2列グラフ（1:1・gap 14px） */}
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={
            <>
              素数側スパイクと窓 <MathInline tex="h(\log n)+h(-\log n)" />
            </>
          }
          note={
            primePanelData.hasNoPrimeInBump
              ? '窓の非零域に素数冪なし（左辺 = 0）'
              : primePanelData.truncatedOutsideView
                ? `描画 u ∈ [0, 6]（和の打切り n ≤ ${weil.cutoff.toLocaleString()}）`
                : `描画 u ∈ [0, 6]（積 > 10⁻⁶ のスパイク ${primePanelData.activeSpikeCount} 本）`
          }
          legend={primeLegend}
        >
          <CartesianPlot
            ariaLabel={`素数冪スパイク Λ(n)/√n と対称窓 h(u)+h(-u) の配置（u0 = ${u0.toFixed(2)}, w = ${w.toFixed(2)}）。積が 10⁻⁶ を超えるスパイクは ${primePanelData.activeSpikeCount} 本、左辺合計は ${formatSigned(weil.prime, 4)}。`}
            xDomain={[0, SPIKE_VIEW_MAX_U]}
            yDomain={primePanelData.yDomain}
            xTicks={[0, 1, 2, 3, 4, 5, 6]}
            yTicks={primePanelData.yTicks}
            xLabel="対数座標 u = log n"
            yLabel="重み / 窓値"
            bands={primePanelData.bands}
            vLines={primePanelData.vLines}
            series={primePanelData.series}
            markers={primePanelData.markers}
          />
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={
            <>
              スペクトル収束：部分和 <MathInline tex="\mathrm{RHS}_k" /> の推移
            </>
          }
          note={
            K === 0
              ? 'K = 0（極項＋ガンマ項のみ）'
              : `k = 0 〜 ${K} 対（γ_${K} ≈ ${ZERO_HEIGHTS[K - 1].toFixed(2)}）`
          }
          legend={convLegend}
        >
          <CartesianPlot
            ariaLabel={`ヴェイユ明示公式の右辺部分和 RHS_k の収束グラフ（k = 0 から ${K}）。左辺 ${formatSigned(weil.prime, 5)} に対し RHS_${K} = ${formatSigned(metrics.rhsK, 5)}、絶対誤差 ${formatScientific(metrics.absError, 2)}。`}
            xDomain={convergencePanelData.xDomain}
            yDomain={convergencePanelData.yDomain}
            xTicks={convergencePanelData.xTicks}
            yTicks={convergencePanelData.yTicks}
            xLabel="使用した共役零点対の個数 k"
            yLabel="RHS_k"
            series={convergencePanelData.series}
            hLines={convergencePanelData.hLines}
            markers={convergencePanelData.markers}
          />
        </PartThreePlotCard>
      </PartThreeColumns>

      {/* オプション比較パネル（トグル ON 時のみ表示・上下と整合する列比率） */}
      {anyExtraOpen ? (
        <PartThreeColumns placement="top" ratio={bothExtrasOpen ? '1:1' : '1:0'}>
          {showBreakdown ? (
            <PartThreePlotCard
              heading={
                <>
                  各項の内訳比較（<MathInline tex="\Phi(1)+\Phi(0)" /> / 零点寄与 / ガンマ項）
                </>
              }
              note={`K = ${K} 対使用（極項 + 零点寄与 + ガンマ項 = RHS_${K}）`}
            >
              <SignedBreakdownChart
                ariaLabel={`ヴェイユ明示公式の各項内訳棒グラフ。左辺 ${formatSigned(weil.prime, 4)}、極項 ${formatSigned(weil.poles, 4)}、零点寄与 ${formatSigned(metrics.zeroSumK, 4)}、ガンマ項 ${formatSigned(weil.gamma, 4)}、右辺合計 ${formatSigned(metrics.rhsK, 4)}。`}
                items={breakdownItems}
              />
            </PartThreePlotCard>
          ) : null}

          {showRawComparison ? (
            <PartThreePlotCard
              heading="生の階段と平滑化誤差の対比（絶対誤差の常用対数）"
              note={
                rawComparisonData.isOutOfDomain
                  ? 'x = e^{u₀} = 1 は生公式対象外'
                  : `同一の ${K} 対で尺度の異なる2量の誤差減衰を対比（x = e^{u₀} ≈ ${xCenter.toFixed(2)}）`
              }
              legend={rawCompLegend}
            >
              {rawComparisonData.isOutOfDomain ? (
                <div className="p3-insight-box is-amber" style={{ marginTop: 0, marginBottom: 10 }}>
                  <strong>生の明示公式の対象外（x = 1）：</strong>
                  <MathInline tex="u_0 = 0" />（<MathInline tex="x = e^{u_0} = 1" />）では自明零点項{' '}
                  <MathInline tex="-\frac{1}{2}\log(1-x^{-2})" /> が発散するため、生の階段{' '}
                  <MathInline tex="\psi_0(x)-x" /> の明示公式（<MathInline tex="x > 1" />）は定義されません。
                  <MathInline tex="u_0 > 0" /> へ動かすと比較曲線が表示されます（下図は平滑化誤差のみ表示）。
                </div>
              ) : null}
              <CartesianPlot
                ariaLabel={
                  rawComparisonData.isOutOfDomain
                    ? `u0 = 0（x = 1）のため生公式は対象外。ヴェイユ平滑化の絶対誤差推移のみ表示（K = ${K}、絶対誤差 ${formatScientific(metrics.absError, 2)}）。`
                    : `x = ${xCenter.toFixed(2)} におけるヴェイユ平滑化誤差（${formatScientific(metrics.absError, 2)}）と生の階段 ψ₀(x)−x の K = ${K} 対打切り誤差（${formatScientific(rawComparisonData.rawAbsErrorK, 2)}）の常用対数比較。`
                }
                xDomain={rawComparisonData.xDomain}
                yDomain={rawComparisonData.yDomain}
                xTicks={rawComparisonData.xTicks}
                yTicks={rawComparisonData.yTicks}
                formatYTick={(v) => `10${toSuperscript(Math.round(v))}`}
                xLabel="使用した共役零点対の個数 k"
                yLabel="絶対誤差（対数）"
                height={224}
                series={rawComparisonData.series}
                markers={rawComparisonData.markers}
              />
            </PartThreePlotCard>
          ) : null}
        </PartThreeColumns>
      ) : null}

      {/* 下段：操作パネル & 数値読み取りカード（上段と同一 1:1・gap 14px） */}
      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作コントロール</h5>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={u0SliderId}>
              <span>
                中心位置 <MathInline tex="u_0 = \log x" />
              </span>
              <span className="p3-mono">
                u₀ = {u0.toFixed(2)}（x ≈ {xCenter.toFixed(2)}）
              </span>
            </label>
            <input
              id={u0SliderId}
              type="range"
              className="p3-slider"
              aria-label="窓の中心位置 u0"
              min={0.0}
              max={4.5}
              step={0.05}
              value={u0}
              onChange={(e) => setU0(Number(e.target.value))}
            />
            <div className="p3-slider-scale">
              <span>0.0 (x=1)</span>
              <span>2.0 (x≈7.4)</span>
              <span>4.5 (x≈90)</span>
            </div>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={wSliderId}>
              <span>
                窓幅 <MathInline tex={kind === 'gaussian' ? 'w = 1/\\sqrt{a}' : 'w'} />
              </span>
              <span className="p3-mono">
                w = {w.toFixed(2)}
                {kind === 'gaussian' ? `（a ≈ ${gaussA.toFixed(2)}）` : ''}
              </span>
            </label>
            <input
              id={wSliderId}
              type="range"
              className="p3-slider"
              aria-label="窓幅パラメータ w"
              min={0.15}
              max={1.5}
              step={0.05}
              value={w}
              onChange={(e) => setW(Number(e.target.value))}
            />
            <div className="p3-slider-scale">
              <span>0.15</span>
              <span>0.45</span>
              <span>1.00</span>
              <span>1.50</span>
            </div>
            <p className="p3-help-note">
              {kind === 'gaussian'
                ? 'ガウス窓では h(u) = exp(−((u−u₀)/w)²) を用い、w が大きいほど Φ(1/2+iγ) の縦方向減衰が急峻になります。'
                : 'コンパクト台バンプ窓では |u−u₀| < w の内部のみで非零（β(v) = exp(−1/(1−v²))）となり、左辺は理論上有限和です（数値計算は倍精度）。'}
            </p>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={kSliderId}>
              <span>
                使用する共役零点対数 <MathInline tex="K" />
              </span>
              <span className="p3-mono">
                K = {K} 対（零点 {2 * K} 個）
              </span>
            </label>
            <input
              id={kSliderId}
              type="range"
              className="p3-slider"
              aria-label="上半平面の最初の K 個とその共役からなる共役零点対の個数 K"
              min={0}
              max={MAX_K}
              step={1}
              value={K}
              onChange={(e) => setK(Number(e.target.value))}
            />
            <div className="p3-slider-scale">
              <span>0</span>
              <span>25</span>
              <span>50</span>
              <span>75</span>
              <span>100</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="零点対数 K のプリセット">
              {K_PRESETS.map((presetK) => {
                const active = K === presetK;
                return (
                  <button
                    key={presetK}
                    type="button"
                    className={`p3-chip-btn is-sm${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    aria-label={`零点対数 K を ${presetK} に設定`}
                    onClick={() => setK(presetK)}
                  >
                    K = {presetK}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p3-control-block">
            <span className="p3-control-label">表示オプション</span>
            <label
              className={`p3-toggle-label${showBreakdown ? ' is-checked' : ''}`}
              htmlFor={breakdownToggleId}
            >
              <input
                id={breakdownToggleId}
                type="checkbox"
                className="p3-toggle-input"
                aria-label="各項の内訳を棒グラフで比較"
                checked={showBreakdown}
                onChange={(e) => setShowBreakdown(e.target.checked)}
              />
              <span>
                各項の内訳（<MathInline tex="\Phi(1)+\Phi(0)" /> / 零点寄与 / ガンマ項）を棒グラフで比較
              </span>
            </label>

            <label
              className={`p3-toggle-label${showRawComparison ? ' is-checked' : ''}`}
              htmlFor={rawCompToggleId}
            >
              <input
                id={rawCompToggleId}
                type="checkbox"
                className="p3-toggle-input"
                aria-label="生の階段と平滑化誤差の対比表示"
                checked={showRawComparison}
                onChange={(e) => setShowRawComparison(e.target.checked)}
              />
              <span>生の階段と平滑化誤差の対比表示</span>
            </label>
          </div>
        </div>

        <div className="p3-card" aria-live="polite" aria-atomic="false">
          <h5 className="p3-card-title">両辺数値と寄与内訳の読み取り</h5>

          <div className="p3-subhead">
            <span>両辺の一致度（絶対誤差優先）</span>
            <span className={`p3-kind-tag ${kind === 'bump' ? 'is-exact' : 'is-approx'}`}>
              {kind === 'bump' ? '有限台和' : '無限和打切り'}
            </span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">左辺合計値（素数冪和）</dt>
              <dd className="p3-readout-val is-rose">{formatSigned(weil.prime, 6)}</dd>
              <dd className="p3-readout-sub">
                {kind === 'gaussian'
                  ? `無限和の数値打切り上限：n ≤ ${weil.cutoff.toLocaleString()}（⌊e^(|u₀|+6w)⌋）`
                  : primePanelData.hasNoPrimeInBump
                    ? `台内上限 n ≤ ${weil.cutoff.toLocaleString()}（窓の非零域に素数冪なし・左辺 = 0）`
                    : weil.prime === 0
                      ? `有限台の上限：n ≤ ${weil.cutoff.toLocaleString()}（非零域端付近で倍精度アンダーフロー）`
                      : `有限台の上限：n ≤ ${weil.cutoff.toLocaleString()}（有限台の素数冪和）`}
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                右辺合計値 <MathInline tex={`\\mathrm{RHS}_{${K}}`} />（{K} 対使用）
              </dt>
              <dd className="p3-readout-val is-primary">{formatSigned(metrics.rhsK, 6)}</dd>
              <dd className="p3-readout-sub">
                {metrics.gammaMax !== null
                  ? `最大使用虚部 γ_${K} = ${metrics.gammaMax.toFixed(4)}（共役対 ${K} 組 = 零点 ${2 * K} 個）`
                  : '零点波未使用（極項＋ガンマ項のみ）'}
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">
                絶対誤差 <MathInline tex={`|\\mathrm{LHS} - \\mathrm{RHS}_{${K}}|`} />
              </dt>
              <dd className="p3-readout-val is-primary">{formatScientific(metrics.absError, 3)}</dd>
              <dd className="p3-readout-sub">
                {metrics.relError !== null
                  ? `参考・相対誤差：${formatScientific(metrics.relError, 2)}`
                  : '左辺の絶対値が 10⁻¹² 以下のため相対誤差は非表示'}
                {metrics.nextWaveMag !== null
                  ? ` ／ 次項 |−2 Re Φ(ρ_${K + 1})| ≈ ${formatScientific(metrics.nextWaveMag, 2)}`
                  : ''}
              </dd>
            </div>
          </dl>

          <div className="p3-subhead">
            <span>右辺の寄与別内訳</span>
            <span className="p3-kind-tag is-approx">独立評価</span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                極項 <MathInline tex="\Phi(1) + \Phi(0)" />
              </dt>
              <dd className="p3-readout-val is-secondary">{formatSigned(weil.poles, 6)}</dd>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                零点寄与 <MathInline tex={`-\\sum_{k=1}^{${K}}(\\Phi(\\rho_k)+\\Phi(\\overline{\\rho_k}))`} />
              </dt>
              <dd className="p3-readout-val is-primary">{formatSigned(metrics.zeroSumK, 6)}</dd>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                ガンマ項 <MathInline tex="I_\Gamma(h)" />
              </dt>
              <dd className="p3-readout-val">{formatSigned(weil.gamma, 6)}</dd>
            </div>
          </dl>

          {showRawComparison ? (
            <>
              <div className="p3-subhead">
                <span>
                  生の階段 <MathInline tex="\psi_0(x)-x" />（<MathInline tex={`x = e^{${u0.toFixed(2)}}`} />）との比較
                </span>
                <span className={`p3-kind-tag ${rawComparisonData.isOutOfDomain ? 'is-amber' : 'is-approx'}`}>
                  {rawComparisonData.isOutOfDomain ? '対象外' : `同一 K = ${K} 対`}
                </span>
              </div>
              {rawComparisonData.isOutOfDomain ? (
                <p className="p3-help-note">
                  <MathInline tex="x = e^{u_0} = 1" /> は生の明示公式（<MathInline tex="x > 1" />）の対象外です。
                </p>
              ) : (
                <dl className="p3-readout-list">
                  <div className="p3-readout-row">
                    <dt className="p3-readout-key">
                      正確な <MathInline tex="\psi_0(x)-x" />
                    </dt>
                    <dd className="p3-readout-val">{formatSigned(rawComparisonData.rawFluctExact, 5)}</dd>
                    <dd className="p3-readout-sub">
                      {rawComparisonData.isBelowTwo
                        ? `x ≈ ${xCenter.toFixed(3)} < 2 のため素数冪なし（ψ₀(x) = 0）`
                        : `正確な ψ₀(${xCenter.toFixed(3)}) = ${formatSigned(rawComparisonData.psi0Exact, 5)}`}
                    </dd>
                  </div>
                  <div className="p3-readout-row">
                    <dt className="p3-readout-key">
                      生公式の <MathInline tex={`K = ${K}`} /> 対打切り絶対誤差
                    </dt>
                    <dd className="p3-readout-val is-amber">
                      {formatScientific(rawComparisonData.rawAbsErrorK, 3)}
                    </dd>
                    <dd className="p3-readout-sub">
                      打切り値：{formatSigned(rawComparisonData.rawApproxK, 5)}（平滑化誤差{' '}
                      {formatScientific(metrics.absError, 2)} とは対象・尺度が異なる参考対比）
                    </dd>
                  </div>
                </dl>
              )}
            </>
          ) : null}

          <div className="p3-insight-box is-info">
            <strong>読み取りの要点：</strong>
            {liveAnnouncement} 零点対を増やしても誤差は各 <MathInline tex="K" /> で単調には減りませんが、滑らかな窓{' '}
            <MathInline tex="h" /> により高周波成分 <MathInline tex="\Phi(\rho_k)" /> が急減衰するため、ギブズ振動を起こさず少ない対数で両辺が急接近します。
          </div>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
