import { useCallback, useId, useMemo, useState } from 'react';
import { MathInline } from './Math';
import {
  CartesianPlot,
  PartThreeColumns,
  PartThreeFigure,
  PartThreePlotCard,
  formatAxisTick,
  formatScientific,
  formatSigned,
  type LegendItem,
  type PlotMarker,
  type PlotSeries
} from './PartThreePlot';
import { ZERO_HEIGHTS, primePowers, wave, type PrimePower } from './explicitFormulaMath';

type RangeMode = 'short' | 'wide';
type DisplayMode = 'psi' | 'normalized';

const MAX_K = 50;
const DEFAULT_K = 15;
const DEFAULT_RANGE: RangeMode = 'short';
const DEFAULT_DISPLAY: DisplayMode = 'psi';
const DEFAULT_ENABLE_ANOMALY = false;
const DEFAULT_BETA_STAR = 0.72;
const DEFAULT_GAMMA_STAR = 14.13;

const K_PRESETS: readonly number[] = [0, 1, 5, 15, 30, 50];
const WIDE_LOG_TICKS: readonly number[] = [2, 5, 10, 30, 100, 300, 1000].map((v) => Math.log(v));
const SHORT_X_TICKS: readonly number[] = [2, 5, 10, 15, 20, 25, 30, 35];
const LOG_TWO_PI = Math.log(2 * Math.PI);

/** 切りの良い目盛り上限を作る補助関数 */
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
    out.push(Math.abs(v) < 1e-10 ? 0 : Number(v.toFixed(6)));
  }
  return out;
}

/**
 * 厳密な素数冪位置で跳びを切断（null 挿入）した ψ₀(x) または (ψ₀(x) − x)/√x の
 * 折れ線点列と中点規約マーカーを構築する。
 * 跳びを縦の関数線として誤認させないよう、各不連続点 x = p^k で必ず線分を切る。
 */
function buildExactStepSeries(
  powers: readonly PrimePower[],
  xMin: number,
  xMax: number,
  useLogX: boolean,
  normalized: boolean,
  includeMidpointDots: boolean
): {
  points: Array<readonly [number, number] | null>;
  markers: PlotMarker[];
  minY: number;
  maxY: number;
} {
  const points: Array<readonly [number, number] | null> = [];
  const markers: PlotMarker[] = [];
  const mapCoordX = (x: number) => (useLogX ? Math.log(x) : x);
  const evalY = (x: number, psiVal: number) => (normalized ? (psiVal - x) / Math.sqrt(x) : psiVal);

  let minY = Number.POSITIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;
  const recordY = (y: number) => {
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  };

  // xMin 時点の左極限 ψ(xMin-) と右極限 ψ(xMin+) を計算
  let cumulative = 0;
  let idx = 0;
  while (idx < powers.length && powers[idx].n < xMin - 1e-11) {
    cumulative += powers[idx].lambda;
    idx += 1;
  }

  // xMin ちょうどに素数冪がある場合（例: xMin = 2）、中点ドットを打ち右極限へ進める
  if (idx < powers.length && Math.abs(powers[idx].n - xMin) <= 1e-11) {
    const midPsi = cumulative + 0.5 * powers[idx].lambda;
    const midY = evalY(xMin, midPsi);
    recordY(midY);
    if (includeMidpointDots) {
      markers.push({
        id: `mid-${powers[idx].n}`,
        x: mapCoordX(xMin),
        y: midY,
        color: 'muted',
        kind: 'dot',
        radius: 2.7
      });
    }
    cumulative += powers[idx].lambda;
    idx += 1;
  }

  let segStart = xMin;
  while (segStart < xMax - 1e-11) {
    const hasNextJump = idx < powers.length && powers[idx].n <= xMax + 1e-11;
    const segEnd = hasNextJump ? Math.min(powers[idx].n, xMax) : xMax;

    if (segEnd > segStart + 1e-12) {
      if (!normalized) {
        const yVal = cumulative;
        recordY(yVal);
        points.push([mapCoordX(segStart), yVal], [mapCoordX(segEnd), yVal], null);
      } else {
        // 正規化モードでは (C - x)/√x が曲線になるため区間内を滑らかに補間する
        const u0 = Math.log(segStart);
        const u1 = Math.log(segEnd);
        const subSteps = Math.max(2, Math.min(12, Math.ceil((u1 - u0) / 0.035)));
        for (let s = 0; s <= subSteps; s += 1) {
          const x = Math.exp(u0 + ((u1 - u0) * s) / subSteps);
          const y = evalY(x, cumulative);
          recordY(y);
          points.push([mapCoordX(x), y]);
        }
        points.push(null);
      }
    }

    if (hasNextJump) {
      const jumpX = powers[idx].n;
      const midPsi = cumulative + 0.5 * powers[idx].lambda;
      const midY = evalY(jumpX, midPsi);
      recordY(midY);
      if (includeMidpointDots) {
        markers.push({
          id: `mid-${jumpX}`,
          x: mapCoordX(jumpX),
          y: midY,
          color: 'muted',
          kind: 'dot',
          radius: 2.7
        });
      }
      cumulative += powers[idx].lambda;
      segStart = jumpX;
      idx += 1;
    } else {
      break;
    }
  }

  if (!Number.isFinite(minY) || !Number.isFinite(maxY)) {
    minY = 0;
    maxY = 1;
  }

  return { points, markers, minY, maxY };
}

interface RangePrecompute {
  readonly xMin: number;
  readonly xMax: number;
  readonly useLogX: boolean;
  readonly sampleCount: number;
  readonly powers: readonly PrimePower[];
  readonly xs: Float64Array;
  readonly plotXs: Float64Array;
  readonly sqrtXs: Float64Array;
  readonly psi0Grid: Float64Array;
  readonly baseGrid: Float64Array;
  /** 累積波和 cumWaves[k * sampleCount + i] = Σ_{j=1}^k W_{ρ_j}(x_i) (k = 0..50) */
  readonly cumWaves: Float64Array;
  readonly w1: Float64Array;
  readonly w2: Float64Array;
  readonly w3: Float64Array;
}

export function ZeroWavesFigure() {
  const uid = useId();
  const [K, setK] = useState<number>(DEFAULT_K);
  const [rangeMode, setRangeMode] = useState<RangeMode>(DEFAULT_RANGE);
  const [displayMode, setDisplayMode] = useState<DisplayMode>(DEFAULT_DISPLAY);
  const [enableAnomaly, setEnableAnomaly] = useState<boolean>(DEFAULT_ENABLE_ANOMALY);
  const [betaStar, setBetaStar] = useState<number>(DEFAULT_BETA_STAR);
  const [gammaStar, setGammaStar] = useState<number>(DEFAULT_GAMMA_STAR);

  const handleReset = useCallback(() => {
    setK(DEFAULT_K);
    setRangeMode(DEFAULT_RANGE);
    setDisplayMode(DEFAULT_DISPLAY);
    setEnableAnomaly(DEFAULT_ENABLE_ANOMALY);
    setBetaStar(DEFAULT_BETA_STAR);
    setGammaStar(DEFAULT_GAMMA_STAR);
  }, []);

  // 区間切替時のみ格子・厳密 ψ₀(x)・50 対分の累積波和を前計算し、スライダー操作を高速化する
  const precomp = useMemo<RangePrecompute>(() => {
    const xMin = 2;
    const xMax = rangeMode === 'short' ? 35 : 1000;
    const useLogX = rangeMode === 'wide';
    // 対数等間隔格子：短区間 1001 点・長区間 1801 点で γ_50 ≈ 143.11 でも 1 周期あたり 12 点以上を確保
    const steps = rangeMode === 'short' ? 1000 : 1800;
    const sampleCount = steps + 1;
    const uMin = Math.log(xMin);
    const uMax = Math.log(xMax);

    const powers = primePowers(xMax);
    const xs = new Float64Array(sampleCount);
    const plotXs = new Float64Array(sampleCount);
    const sqrtXs = new Float64Array(sampleCount);
    const psi0Grid = new Float64Array(sampleCount);
    const baseGrid = new Float64Array(sampleCount);
    const cumWaves = new Float64Array((MAX_K + 1) * sampleCount);
    const w1 = new Float64Array(sampleCount);
    const w2 = new Float64Array(sampleCount);
    const w3 = new Float64Array(sampleCount);

    let pIdx = 0;
    let runningPsi = 0;

    for (let i = 0; i < sampleCount; i += 1) {
      const u = uMin + ((uMax - uMin) * i) / steps;
      const x = i === 0 ? xMin : i === steps ? xMax : Math.exp(u);
      xs[i] = x;
      plotXs[i] = useLogX ? u : x;
      sqrtXs[i] = Math.sqrt(x);

      while (pIdx < powers.length && powers[pIdx].n < x - 1e-11) {
        runningPsi += powers[pIdx].lambda;
        pIdx += 1;
      }
      if (pIdx < powers.length && Math.abs(powers[pIdx].n - x) <= 1e-11) {
        psi0Grid[i] = runningPsi + 0.5 * powers[pIdx].lambda;
      } else {
        psi0Grid[i] = runningPsi;
      }

      // -log(2π) - (1/2)log(1 - x^{-2})
      baseGrid[i] = -LOG_TWO_PI - 0.5 * Math.log(1 - 1 / (x * x));

      let sumW = 0;
      cumWaves[i] = 0; // k = 0
      for (let k = 1; k <= MAX_K; k += 1) {
        const wk = wave(x, 0.5, ZERO_HEIGHTS[k - 1]);
        if (k === 1) w1[i] = wk;
        else if (k === 2) w2[i] = wk;
        else if (k === 3) w3[i] = wk;
        sumW += wk;
        cumWaves[k * sampleCount + i] = sumW;
      }
    }

    return {
      xMin,
      xMax,
      useLogX,
      sampleCount,
      powers,
      xs,
      plotXs,
      sqrtXs,
      psi0Grid,
      baseGrid,
      cumWaves,
      w1,
      w2,
      w3
    };
  }, [rangeMode]);

  const normalized = displayMode === 'normalized';

  // 左パネル用の厳密階段データ（中点規約・跳びで切断）
  const stepData = useMemo(
    () =>
      buildExactStepSeries(
        precomp.powers,
        precomp.xMin,
        precomp.xMax,
        precomp.useLogX,
        normalized,
        rangeMode === 'short'
      ),
    [precomp, normalized, rangeMode]
  );

  // 左パネル波形・右パネル成分波形・離散標本上の誤差集計を一括算出
  const computed = useMemo(() => {
    const { sampleCount, xs, plotXs, sqrtXs, psi0Grid, baseGrid, cumWaves, w1, w2, w3 } = precomp;
    const kOffset = K * sampleCount;

    const psiKPts: Array<readonly [number, number]> = new Array(sampleCount);
    const psiAnomPts: Array<readonly [number, number]> = enableAnomaly ? new Array(sampleCount) : [];

    const w1Pts: Array<readonly [number, number]> = new Array(sampleCount);
    const w2Pts: Array<readonly [number, number]> = new Array(sampleCount);
    const w3Pts: Array<readonly [number, number]> = new Array(sampleCount);
    const wStarPts: Array<readonly [number, number]> = enableAnomaly ? new Array(sampleCount) : [];
    const envPosPts: Array<readonly [number, number]> = new Array(sampleCount);
    const envNegPts: Array<readonly [number, number]> = new Array(sampleCount);

    const rho1Abs = Math.hypot(0.5, ZERO_HEIGHTS[0]);
    const rhoStarAbs = Math.hypot(betaStar, gammaStar);

    let leftMin = stepData.minY;
    let leftMax = stepData.maxY;
    let rightMaxAbs = 0;

    let baseSqSum = 0;
    let baseMaxErr = 0;
    let baseMaxX = precomp.xMin;

    let activeSqSum = 0;
    let activeMaxErr = 0;
    let activeMaxX = precomp.xMin;

    for (let i = 0; i < sampleCount; i += 1) {
      const x = xs[i];
      const px = plotXs[i];
      const invSqrt = normalized ? 1 / sqrtXs[i] : 1;

      const fluctK = baseGrid[i] + cumWaves[kOffset + i];
      const approxK = normalized ? fluctK * invSqrt : x + fluctK;
      psiKPts[i] = [px, approxK];
      if (approxK < leftMin) leftMin = approxK;
      if (approxK > leftMax) leftMax = approxK;

      const truthVal = normalized ? (psi0Grid[i] - x) * invSqrt : psi0Grid[i];
      const errBase = approxK - truthVal;
      const absErrBase = Math.abs(errBase);
      baseSqSum += errBase * errBase;
      if (absErrBase > baseMaxErr) {
        baseMaxErr = absErrBase;
        baseMaxX = x;
      }

      let activeVal = approxK;
      if (enableAnomaly) {
        const ws = wave(x, betaStar, gammaStar);
        const wsDisp = ws * invSqrt;
        activeVal = approxK + wsDisp;
        psiAnomPts[i] = [px, activeVal];
        wStarPts[i] = [px, wsDisp];
        if (activeVal < leftMin) leftMin = activeVal;
        if (activeVal > leftMax) leftMax = activeVal;
        if (Math.abs(wsDisp) > rightMaxAbs) rightMaxAbs = Math.abs(wsDisp);
      }

      const errActive = activeVal - truthVal;
      const absErrActive = Math.abs(errActive);
      activeSqSum += errActive * errActive;
      if (absErrActive > activeMaxErr) {
        activeMaxErr = absErrActive;
        activeMaxX = x;
      }

      // 正規化モードでは右パネルの全ての該当波を √x で割る
      const y1 = w1[i] * invSqrt;
      const y2 = w2[i] * invSqrt;
      const y3 = w3[i] * invSqrt;
      w1Pts[i] = [px, y1];
      w2Pts[i] = [px, y2];
      w3Pts[i] = [px, y3];

      const envVal = enableAnomaly
        ? (2 * Math.pow(x, normalized ? betaStar - 0.5 : betaStar)) / rhoStarAbs
        : (2 * (normalized ? 1 : sqrtXs[i])) / rho1Abs;
      envPosPts[i] = [px, envVal];
      envNegPts[i] = [px, -envVal];

      const localRightMax = Math.max(Math.abs(y1), Math.abs(y2), Math.abs(y3), envVal);
      if (localRightMax > rightMaxAbs) rightMaxAbs = localRightMax;
    }

    const leftSpan = Math.max(1e-6, leftMax - leftMin);
    const leftNormLim = niceCeiling(Math.max(Math.abs(leftMin), Math.abs(leftMax)) * 1.12, 0.5);
    const leftYDomain: readonly [number, number] = normalized
      ? [-leftNormLim, leftNormLim]
      : [
          leftMin < 0 ? -niceCeiling(Math.abs(leftMin) * 1.15, 2) : 0,
          niceCeiling(leftMax + leftSpan * 0.08, 10)
        ];

    const rightLim = niceCeiling(rightMaxAbs * 1.12, normalized ? 0.2 : 0.5);
    const rightYDomain: readonly [number, number] = [-rightLim, rightLim];

    const leftSeries: PlotSeries[] = [
      {
        id: 'psi0-exact',
        points: stepData.points,
        color: 'muted',
        strokeWidth: 2.0
      },
      {
        id: 'psi-k',
        points: psiKPts,
        color: 'primary',
        strokeWidth: 2.0
      }
    ];
    if (enableAnomaly) {
      leftSeries.push({
        id: 'psi-k-anom',
        points: psiAnomPts,
        color: 'amber',
        strokeWidth: 2.0,
        dash: '5 3'
      });
    }

    const rightSeries: PlotSeries[] = [
      {
        id: 'wave-3',
        points: w3Pts,
        color: 'violet',
        strokeWidth: 1.4,
        opacity: enableAnomaly ? 0.52 : 0.8
      },
      {
        id: 'wave-2',
        points: w2Pts,
        color: 'secondary',
        strokeWidth: 1.5,
        opacity: enableAnomaly ? 0.56 : 0.85
      },
      {
        id: 'wave-1',
        points: w1Pts,
        color: 'primary',
        strokeWidth: enableAnomaly ? 1.5 : 1.9,
        opacity: enableAnomaly ? 0.65 : 0.95
      }
    ];

    if (enableAnomaly) {
      rightSeries.push(
        {
          id: 'wave-star',
          points: wStarPts,
          color: 'amber',
          strokeWidth: 2.1
        },
        {
          id: 'env-star-pos',
          points: envPosPts,
          color: 'rose',
          strokeWidth: 1.5,
          dash: '5 3',
          opacity: 0.9
        },
        {
          id: 'env-star-neg',
          points: envNegPts,
          color: 'rose',
          strokeWidth: 1.5,
          dash: '5 3',
          opacity: 0.9
        }
      );
    } else {
      rightSeries.push(
        {
          id: 'env-1-pos',
          points: envPosPts,
          color: 'primary',
          strokeWidth: 1.4,
          dash: '5 3',
          opacity: 0.78
        },
        {
          id: 'env-1-neg',
          points: envNegPts,
          color: 'primary',
          strokeWidth: 1.4,
          dash: '5 3',
          opacity: 0.78
        }
      );
    }

    const baseRms = Math.sqrt(baseSqSum / sampleCount);
    const activeRms = Math.sqrt(activeSqSum / sampleCount);
    const growthFactor = Math.pow(precomp.xMax, betaStar - 0.5);
    const envAtMax = (2 * Math.pow(precomp.xMax, normalized ? betaStar - 0.5 : betaStar)) / rhoStarAbs;
    const envRh1AtMax = (2 * (normalized ? 1 : Math.sqrt(precomp.xMax))) / rho1Abs;

    return {
      leftSeries,
      leftYDomain,
      leftYTicks: makeLinearTicks(leftYDomain[0], leftYDomain[1], 4),
      rightSeries,
      rightYDomain,
      rightYTicks: makeLinearTicks(rightYDomain[0], rightYDomain[1], 4),
      baseRms,
      baseMaxErr,
      baseMaxX,
      activeRms,
      activeMaxErr,
      activeMaxX,
      rhoStarAbs,
      growthFactor,
      envAtMax,
      envRh1AtMax
    };
  }, [precomp, stepData, K, normalized, enableAnomaly, betaStar, gammaStar]);

  const xDomain: readonly [number, number] = precomp.useLogX
    ? [Math.log(precomp.xMin), Math.log(precomp.xMax)]
    : [precomp.xMin, precomp.xMax];
  const xTicks: readonly number[] = precomp.useLogX ? WIDE_LOG_TICKS : SHORT_X_TICKS;
  const formatXTick = useCallback(
    (v: number) => (precomp.useLogX ? String(Math.round(Math.exp(v))) : formatAxisTick(v)),
    [precomp.useLogX]
  );

  const gammaMax = K > 0 ? ZERO_HEIGHTS[K - 1] : null;
  const scaleLabel = normalized ? '(ψ₀(x) − x)/√x' : 'ψ₀(x)';

  const leftLegend: LegendItem[] = [
    {
      id: 'lg-psi0',
      kind: 'line',
      color: 'muted',
      label: normalized ? (
        <>
          真の誤差 <MathInline tex="(\psi_0(x)-x)/\sqrt{x}" />（跳び切断）
        </>
      ) : (
        <>
          真の階段 <MathInline tex="\psi_0(x)" />（跳び切断）
        </>
      )
    },
    ...(rangeMode === 'short'
      ? [
          {
            id: 'lg-mid',
            kind: 'dot' as const,
            color: 'muted' as const,
            label: (
              <>
                素数冪 <MathInline tex="x=p^k" /> の中点値
              </>
            )
          }
        ]
      : []),
    {
      id: 'lg-psik',
      kind: 'line',
      color: 'primary',
      label: normalized ? (
        <>
          <MathInline tex={`(S_{${K}}(x)-x)/\\sqrt{x}`} />（{K} 対）
        </>
      ) : (
        <>
          <MathInline tex={`S_{${K}}(x)`} />（{K === 0 ? '0 対：主項・定数・自明零点項' : `${K} 対の和`}）
        </>
      )
    },
    ...(enableAnomaly
      ? [
          {
            id: 'lg-anom',
            kind: 'dashed' as const,
            color: 'amber' as const,
            label: normalized ? (
              <>
                仮想1対追加 <MathInline tex="(S_K+W_{\rho_*}-x)/\sqrt{x}" />
              </>
            ) : (
              <>
                仮想1対追加 <MathInline tex="S_K(x)+W_{\rho_*}(x)" />
              </>
            )
          }
        ]
      : [])
  ];

  const rightLegend: LegendItem[] = [
    {
      id: 'lg-w1',
      kind: 'line',
      color: 'primary',
      label: normalized ? (
        <>
          <MathInline tex="W_{\rho_1}(x)/\sqrt{x}" />
        </>
      ) : (
        <MathInline tex="W_{\rho_1}(x)" />
      )
    },
    {
      id: 'lg-w2',
      kind: 'line',
      color: 'secondary',
      label: normalized ? (
        <>
          <MathInline tex="W_{\rho_2}(x)/\sqrt{x}" />
        </>
      ) : (
        <MathInline tex="W_{\rho_2}(x)" />
      )
    },
    {
      id: 'lg-w3',
      kind: 'line',
      color: 'violet',
      label: normalized ? (
        <>
          <MathInline tex="W_{\rho_3}(x)/\sqrt{x}" />
        </>
      ) : (
        <MathInline tex="W_{\rho_3}(x)" />
      )
    },
    ...(enableAnomaly
      ? [
          {
            id: 'lg-wstar',
            kind: 'line' as const,
            color: 'amber' as const,
            label: normalized ? (
              <>
                仮想1対波 <MathInline tex="W_{\rho_*}(x)/\sqrt{x}" />
              </>
            ) : (
              <>
                仮想1対波 <MathInline tex="W_{\rho_*}(x)" />
              </>
            )
          },
          {
            id: 'lg-env-star',
            kind: 'dashed' as const,
            color: 'rose' as const,
            label: normalized ? (
              <>
                仮想波 <MathInline tex="W_{\rho_*}/\sqrt{x}" /> の包絡線{' '}
                <MathInline tex="\pm 2 x^{\beta_*-1/2}/|\rho_*|" />
              </>
            ) : (
              <>
                仮想波 <MathInline tex="W_{\rho_*}" /> の包絡線{' '}
                <MathInline tex="\pm 2 x^{\beta_*}/|\rho_*|" />
              </>
            )
          }
        ]
      : [
          {
            id: 'lg-env-1',
            kind: 'dashed' as const,
            color: 'primary' as const,
            label: normalized ? (
              <>
                第1零点波 <MathInline tex="W_{\rho_1}/\sqrt{x}" /> の包絡線{' '}
                <MathInline tex="\pm 2/|\rho_1|" />（定数振幅）
              </>
            ) : (
              <>
                第1零点波 <MathInline tex="W_{\rho_1}" /> の包絡線{' '}
                <MathInline tex="\pm 2\sqrt{x}/|\rho_1|" />
              </>
            )
          }
        ])
  ];

  const kSliderId = `${uid}-k`;
  const anomToggleId = `${uid}-anom`;
  const betaSliderId = `${uid}-beta`;
  const gammaSliderId = `${uid}-gamma`;

  const liveAnnouncement = useMemo(() => {
    const modeDesc = normalized ? '正規化誤差 (ψ₀(x)−x)/√x モード' : 'ψ₀(x) 本体モード';
    const rangeDesc = rangeMode === 'short' ? '区間 x ∈ [2, 35]' : '区間 x ∈ [2, 1000]（対数 x 軸）';
    const anomDesc = enableAnomaly
      ? `仮想1対波あり（β* = ${betaStar.toFixed(2)}, γ* = ${gammaStar.toFixed(2)}）`
      : '仮想1対波なし';
    const gammaDesc = gammaMax !== null ? `最大虚部 γ_${K} = ${gammaMax.toFixed(2)}` : '零点波未使用';
    return `${modeDesc}、${rangeDesc}、使用零点対 K = ${K}（${gammaDesc}）、${anomDesc}。離散標本 ${precomp.sampleCount} 点上の RMS 誤差 = ${formatSigned(computed.activeRms, 4)}、最大誤差 = ${formatSigned(computed.activeMaxErr, 4)}。`;
  }, [
    normalized,
    rangeMode,
    K,
    gammaMax,
    enableAnomaly,
    betaStar,
    gammaStar,
    precomp.sampleCount,
    computed.activeRms,
    computed.activeMaxErr
  ]);

  return (
    <PartThreeFigure
      ariaLabel="対話型図解 27.1：非自明零点の波形重ね合わせと (β, γ) のスペクトル解剖"
      title="対話型図解 27.1：非自明零点の波形重ね合わせと (β, γ) のスペクトル解剖"
      subtitle={
        <>
          フォン・マンゴルトの明示公式（定理 27.1・命題 27.1）の各共役零点ペアの波形{' '}
          <MathInline tex="W_\rho(x) = -\frac{2x^\beta}{|\rho|}\sin(\gamma\log x + \arctan(\beta/\gamma))" />{' '}
          を重ね合わせ、素数冪の跳びが浮かび上がる機構と、実部 <MathInline tex="\beta" />（振幅包絡線）および虚部{' '}
          <MathInline tex="\gamma" />（対数軸上の角周波数）の役割を観察します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">表示モード・区間</span>
            <div className="p3-toolbar-actions">
              <span className={`p3-status-pill ${enableAnomaly ? 'is-amber' : 'is-ok'}`}>
                {enableAnomaly
                  ? `仮想1対波追加中（β* = ${betaStar.toFixed(2)}, γ* = ${gammaStar.toFixed(2)}）`
                  : `臨界線上 β = 1/2 の ${K} 対のみ`}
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

          <div className="p3-toolbar-actions">
            <div className="p3-segmented" role="group" aria-label="表示モード切替">
              <button
                type="button"
                className={`p3-segmented-btn${displayMode === 'psi' ? ' is-active' : ''}`}
                aria-pressed={displayMode === 'psi'}
                aria-label="ψ₀(x) 本体と比較モードを選択"
                onClick={() => setDisplayMode('psi')}
              >
                <MathInline tex="\psi_0(x)" /> 本体と比較
              </button>
              <button
                type="button"
                className={`p3-segmented-btn${displayMode === 'normalized' ? ' is-active' : ''}`}
                aria-pressed={displayMode === 'normalized'}
                aria-label="誤差成分 (ψ₀(x)−x)/√x を拡大比較モードを選択"
                onClick={() => setDisplayMode('normalized')}
              >
                誤差成分 <MathInline tex="(\psi_0(x)-x)/\sqrt{x}" /> を拡大比較
              </button>
            </div>

            <div className="p3-segmented" role="group" aria-label="表示区間選択">
              <button
                type="button"
                className={`p3-segmented-btn${rangeMode === 'short' ? ' is-active' : ''}`}
                aria-pressed={rangeMode === 'short'}
                aria-label="区間 x ∈ [2, 35] を選択"
                onClick={() => setRangeMode('short')}
              >
                <MathInline tex="x \in [2, 35]" />（線形軸）
              </button>
              <button
                type="button"
                className={`p3-segmented-btn${rangeMode === 'wide' ? ' is-active' : ''}`}
                aria-pressed={rangeMode === 'wide'}
                aria-label="区間 x ∈ [2, 1000]（対数軸）を選択"
                onClick={() => setRangeMode('wide')}
              >
                <MathInline tex="x \in [2, 1000]" />（対数軸）
              </button>
            </div>
          </div>
        </div>
      }
      questions={[
        <>
          区間 <MathInline tex="x \in [2, 35]" /> で <MathInline tex="K" /> を{' '}
          <MathInline tex="0 \to 1 \to 5 \to 15 \to 50" /> と増やし、素数{' '}
          <MathInline tex="2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31" /> や素数冪{' '}
          <MathInline tex="4, 8, 9, 16, 25, 27, 32" /> の付近での立ち上がりと中点への近づき方を比較しましょう。
        </>,
        <>
          <strong>
            誤差成分 <MathInline tex="(\psi_0(x)-x)/\sqrt{x}" />
          </strong>{' '}
          と <MathInline tex="x \in [2, 1000]" />
          （対数軸）へ切り替え、右パネルの最初の 3 基本波{' '}
          <MathInline tex="W_{\rho_k}(x)/\sqrt{x}" /> が対数軸上で一定振幅の正弦波に揃うことを確かめましょう。
        </>,
        <>
          <strong>
            異常零点 <MathInline tex="\rho_* = \beta_* + i\gamma_*" /> を 1 対混ぜる
          </strong>
          をオンにし、
          <MathInline tex="\beta_*" /> を <MathInline tex="0.50" /> から <MathInline tex="0.80" />{' '}
          へ上げると単一波の包絡線 <MathInline tex="\pm 2x^{\beta_*-1/2}/|\rho_*|" /> が増大する一方、
          <MathInline tex="\gamma_*" /> は振動の細かさ（角周波数）と単一対の振幅係数 <MathInline tex="2/|\rho_*|" /> を変えることを確認しましょう。
        </>
      ]}
      disclaimer={
        <>
          <strong>数値計算・仮想模型と証明の区別：</strong>
          本図解は LMFDB 準拠の上半平面で虚部の小さい順に最初の 50 個の非自明零点{' '}
          <MathInline tex="\rho_k = \frac{1}{2} + i\gamma_k" />（<MathInline tex="\gamma_1,\dots,\gamma_{50}" />
          ）と各々の共役からなる最大 50 対を用いた有限近似 <MathInline tex="S_K(x)" />（
          <MathInline tex="0 \le K \le 50" />；<MathInline tex="K=0" /> でも主項・定数項・自明零点項を含む）の可視化です。仮想異常零点のトグルは単一波形 <MathInline tex="W_{\rho_*}(x)" />{' '}
          だけを追加する教育用の簡易模型であり、実際の <MathInline tex="\zeta(s)" /> の対称な 4 つ組{' '}
          <MathInline tex="\{\rho_*, \overline{\rho_*}, 1-\rho_*, 1-\overline{\rho_*}\}" />{' '}
          を構成するものではありません。また離散標本上の数値誤差は直感的確認のための指標であり、定理 27.1・命題 27.1 やリーマン予想の厳密な証明を代替しません。
        </>
      }
    >
      {/* 上段：2列グラフ（1:1・gap 14px） */}
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={
            normalized ? (
              <>
                空間領域：正規化誤差 <MathInline tex="(\psi_0(x)-x)/\sqrt{x}" /> 対{' '}
                <MathInline tex={`(S_{${K}}(x)-x)/\\sqrt{x}`} />
              </>
            ) : (
              <>
                空間領域：階段関数 <MathInline tex="\psi_0(x)" /> 対 有限近似{' '}
                <MathInline tex={`S_{${K}}(x)`} />
              </>
            )
          }
          note={
            rangeMode === 'short'
              ? '中点規約（各素数冪で跳び切断・丸印が中点値）'
              : '対数 x 軸（各素数冪で跳び切断・1801 点高解像）'
          }
          legend={leftLegend}
        >
          <CartesianPlot
            ariaLabel={`${normalized ? `正規化誤差 (ψ₀(x)−x)/√x と有限近似 (S_${K}(x)−x)/√x` : `チェビシェフ階段関数 ψ₀(x) と有限近似 S_${K}(x)`}（${K} 対の零点波の重ね合わせ）の比較（区間 x ∈ [${precomp.xMin}, ${precomp.xMax}]、${enableAnomaly ? `仮想1対波あり β* = ${betaStar.toFixed(2)}, γ* = ${gammaStar.toFixed(2)}` : '仮想波なし'}）。`}
            xDomain={xDomain}
            yDomain={computed.leftYDomain}
            xTicks={xTicks}
            yTicks={computed.leftYTicks}
            formatXTick={formatXTick}
            xLabel={precomp.useLogX ? 'x（対数軸 u = log x）' : 'x'}
            yLabel={normalized ? '(ψ₀ − x)/√x' : 'ψ₀(x)'}
            series={computed.leftSeries}
            markers={rangeMode === 'short' ? stepData.markers : undefined}
          />
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={
            normalized ? (
              <>
                スペクトル成分波（<MathInline tex="W_\rho/\sqrt{x}" />）と
                {enableAnomaly ? (
                  <>
                    仮想波 <MathInline tex="W_{\rho_*}/\sqrt{x}" /> の包絡線
                  </>
                ) : (
                  <>
                    第1零点波 <MathInline tex="W_{\rho_1}/\sqrt{x}" /> の包絡線
                  </>
                )}
              </>
            ) : (
              <>
                スペクトル成分波（<MathInline tex="W_\rho" />）と
                {enableAnomaly ? (
                  <>
                    仮想波 <MathInline tex="W_{\rho_*}" /> の包絡線
                  </>
                ) : (
                  <>
                    第1零点波 <MathInline tex="W_{\rho_1}" /> の包絡線
                  </>
                )}
              </>
            )
          }
          note={
            normalized
              ? '正規化モード：表示中の全波形を √x で除算'
              : enableAnomaly
                ? `包絡線は仮想波 W_{ρ*}（±2x^${betaStar.toFixed(2)}/|ρ*|）`
                : '包絡線は第1零点波 W_{ρ₁}（±2√x/|ρ₁|）'
          }
          legend={rightLegend}
        >
          <CartesianPlot
            ariaLabel={`最初の3個の基本零点波 ${normalized ? 'W_{ρ_k}/√x' : 'W_{ρ_k}'} と${enableAnomaly ? `仮想1対波 ${normalized ? 'W_{ρ*}/√x' : 'W_{ρ*}'} およびその包絡線` : `第1零点波 ${normalized ? 'W_{ρ_1}/√x' : 'W_{ρ_1}'} の包絡線`}のグラフ（区間 x ∈ [${precomp.xMin}, ${precomp.xMax}]）。`}
            xDomain={xDomain}
            yDomain={computed.rightYDomain}
            xTicks={xTicks}
            yTicks={computed.rightYTicks}
            formatXTick={formatXTick}
            xLabel={precomp.useLogX ? 'x（対数軸 u = log x）' : 'x'}
            yLabel={normalized ? 'W_ρ(x) / √x' : 'W_ρ(x)'}
            series={computed.rightSeries}
          />
        </PartThreePlotCard>
      </PartThreeColumns>

      {/* 下段：操作パネル & 数値読み取りカード（上段と同一 1:1・gap 14px） */}
      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作コントロール</h5>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={kSliderId}>
              <span>
                重ね合わせる零点対数 <MathInline tex="K" />
              </span>
              <span className="p3-mono">
                K = {K} 対（零点 {2 * K} 個）
              </span>
            </label>
            <input
              id={kSliderId}
              type="range"
              className="p3-slider"
              aria-label="重ね合わせる共役零点対の個数 K"
              min={0}
              max={MAX_K}
              step={1}
              value={K}
              onChange={(e) => setK(Number(e.target.value))}
            />
            <div className="p3-slider-scale">
              <span>0</span>
              <span>10</span>
              <span>25</span>
              <span>40</span>
              <span>50</span>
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
            <span className="p3-control-label">仮想異常零点（What-if 波形実験）</span>
            <label
              className={`p3-toggle-label${enableAnomaly ? ' is-checked' : ''}`}
              htmlFor={anomToggleId}
            >
              <input
                id={anomToggleId}
                type="checkbox"
                className="p3-toggle-input"
                aria-label="仮想的な異常零点 ρ* = β* + iγ* を1対混ぜる"
                checked={enableAnomaly}
                onChange={(e) => setEnableAnomaly(e.target.checked)}
              />
              <span>
                異常零点 <MathInline tex="\rho_* = \beta_* + i\gamma_*" /> を 1 対混ぜる
              </span>
            </label>
            <p className="p3-help-note">
              <strong>注意：</strong>
              この仮想 1 対は単一波形 <MathInline tex="W_{\rho_*}(x)" /> の振幅成長だけを追加して観察する簡易例であり、実際の{' '}
              <MathInline tex="\zeta(s)" /> の関数等式が要請する対称な 4 つ組{' '}
              <MathInline tex="\{\rho_*, \overline{\rho_*}, 1-\rho_*, 1-\overline{\rho_*}\}" /> ではありません。
            </p>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={betaSliderId}>
              <span>
                仮想零点の実部 <MathInline tex="\beta_*" />
              </span>
              <span className="p3-mono">
                β* = {betaStar.toFixed(2)}（RH との差 {(betaStar - 0.5).toFixed(2)}）
              </span>
            </label>
            <input
              id={betaSliderId}
              type="range"
              className="p3-slider"
              aria-label="仮想異常零点の実部 β*"
              min={0.5}
              max={0.9}
              step={0.01}
              value={betaStar}
              onChange={(e) => setBetaStar(Number(e.target.value))}
            />
            <div className="p3-slider-scale">
              <span>0.50 (RH)</span>
              <span>0.70</span>
              <span>0.90</span>
            </div>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={gammaSliderId}>
              <span>
                仮想零点の虚部 <MathInline tex="\gamma_*" />（角周波数）
              </span>
              <span className="p3-mono">γ* = {gammaStar.toFixed(2)}</span>
            </label>
            <input
              id={gammaSliderId}
              type="range"
              className="p3-slider"
              aria-label="仮想異常零点の虚部 γ*"
              min={5}
              max={50}
              step={0.01}
              value={gammaStar}
              onChange={(e) => setGammaStar(Number(e.target.value))}
            />
            <div className="p3-slider-scale">
              <span>5.00</span>
              <span>14.13 (≈γ₁)</span>
              <span>30.00</span>
              <span>50.00</span>
            </div>
          </div>
        </div>

        <div className="p3-card" aria-live="polite" aria-atomic="false">
          <h5 className="p3-card-title">スペクトル・離散標本誤差の読み取り</h5>

          <div className="p3-subhead">
            <span>使用零点と離散標本上の誤差（{scaleLabel}）</span>
            <span className={`p3-kind-tag ${enableAnomaly ? 'is-amber' : 'is-exact'}`}>
              {enableAnomaly ? '仮想1対波あり' : '仮想波なし'}
            </span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                使用零点対数 <MathInline tex="K" /> ／ 最大虚部 <MathInline tex="\gamma_K" />
              </dt>
              <dd className="p3-readout-val is-primary">
                K = {K}（{gammaMax !== null ? `γ_${K} = ${gammaMax.toFixed(4)}` : '未使用'}）
              </dd>
              <dd className="p3-readout-sub">
                表示区間 x ∈ [{precomp.xMin}, {precomp.xMax}] ／ 評価点：{precomp.sampleCount} 点（対数等間隔標本）
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">
                離散標本上の RMS 誤差（<MathInline tex="L^2" /> 標本・{enableAnomaly ? '仮想波あり' : '仮想波なし'}）
              </dt>
              <dd className={`p3-readout-val ${enableAnomaly ? 'is-amber' : 'is-primary'}`}>
                {formatSigned(computed.activeRms, 4)}
              </dd>
              <dd className="p3-readout-sub">
                {enableAnomaly
                  ? `仮想波なしの基準 RMS = ${formatSigned(computed.baseRms, 4)}（スケール：${scaleLabel}）`
                  : `連続 L² ノルムではなく ${precomp.sampleCount} 離散標本点上の RMS（スケール：${scaleLabel}）`}
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">
                離散標本上の最大誤差（{enableAnomaly ? '仮想波あり' : '仮想波なし'}）
              </dt>
              <dd className={`p3-readout-val ${enableAnomaly ? 'is-warn' : 'is-secondary'}`}>
                {formatSigned(computed.activeMaxErr, 4)}
              </dd>
              <dd className="p3-readout-sub">
                最大点 x ≈ {computed.activeMaxX.toFixed(2)}
                {enableAnomaly
                  ? ` ／ 仮想波なしの最大誤差 = ${formatSigned(computed.baseMaxErr, 4)}（x ≈ ${computed.baseMaxX.toFixed(2)}）`
                  : ''}
              </dd>
            </div>
          </dl>

          <div className="p3-subhead">
            <span>
              仮想波 <MathInline tex="\rho_* = \beta_* + i\gamma_*" /> の包絡線成長
            </span>
            <span className={`p3-kind-tag ${enableAnomaly ? 'is-amber' : 'is-approx'}`}>
              {enableAnomaly ? 'グラフに反映中' : '参考値（オフ）'}
            </span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                <MathInline tex="\beta_*" /> による成長倍率 <MathInline tex={`x_{\\max}^{\\beta_* - 1/2}`} />（
                <MathInline tex={`x_{\\max}=${precomp.xMax}`} />）
              </dt>
              <dd className={`p3-readout-val ${betaStar > 0.5 ? 'is-amber' : 'is-secondary'}`}>
                {computed.growthFactor >= 100
                  ? `${formatScientific(computed.growthFactor, 2)} 倍`
                  : `${computed.growthFactor.toFixed(3)} 倍`}
              </dd>
              <dd className="p3-readout-sub">
                {betaStar <= 0.5 + 1e-9
                  ? 'β* = 0.50 のため臨界線上と同じ定数振幅（成長なし）'
                  : `RH（β = 1/2）基準の振幅に対する右端 x = ${precomp.xMax} での倍率`}
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                右端 <MathInline tex={`x=${precomp.xMax}`} /> での包絡線振幅
              </dt>
              <dd className="p3-readout-val is-rose">
                ±{formatSigned(computed.envAtMax, 4)}
              </dd>
              <dd className="p3-readout-sub">
                仮想波 |ρ*| = {computed.rhoStarAbs.toFixed(3)}（参考：第1零点波の包絡振幅 ±
                {formatSigned(computed.envRh1AtMax, 4)}）
              </dd>
            </div>
          </dl>

          <div className={`p3-insight-box ${enableAnomaly ? 'is-amber' : 'is-info'}`}>
            <strong>観察のまとめ：</strong>
            {liveAnnouncement}
            {enableAnomaly ? (
              <>
                {' '}
                なお、ここでの仮想 1 対 <MathInline tex="W_{\rho_*}(x)" /> は単一波の包絡成長を示すための仮設であり、対称な 4 つ組ではありません。
              </>
            ) : (
              <>
                {' '}
                すべての零点が <MathInline tex="\beta = 1/2" /> 上にあるとき、正規化後の単一波{' '}
                <MathInline tex="W_{\rho_k}(x)/\sqrt{x}" /> は一定振幅 <MathInline tex="2/|\rho_k|" /> に収まります。
              </>
            )}
          </div>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
