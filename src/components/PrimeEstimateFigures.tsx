import { useCallback, useId, useMemo, useState } from 'react';
import { MathInline } from './Math';
import {
  CartesianPlot,
  PartThreeColumns,
  PartThreeFigure,
  PartThreePlotCard,
  clamp,
  formatAxisTick,
  formatLog10Magnitude,
  formatScientific,
  formatSigned,
  toSuperscript,
  type LegendItem,
  type PlotBand,
  type PlotGuideLine,
  type PlotMarker,
  type PlotSeries
} from './PartThreePlot';
import {
  ERROR_EXAMPLE_C_CLASSICAL,
  ERROR_EXAMPLE_C_VK,
  FEJER_MAX_RATIO,
  MAX_SIEVE_X,
  SCHEMATIC_ZERO_FREE_C0,
  SERIES_TERMS,
  chebyshevPsi,
  evalErrorOrdersLog10,
  evalFejerPoly,
  evalMertensPoly,
  evalZeroFreeModel,
  formatInteger,
  getPrimesInHalfOpen,
  liPrincipalValue,
  liTwoTermApprox,
  makeLinearTicks,
  niceCeiling,
  primePi,
  riemannR,
  sampleEmpiricalErrors,
  type PrimeErrorMode
} from './primeEstimateMath';

/* ============================================================================
 * 共通軸目盛り・書式ヘルパ
 * ============================================================================ */

function formatCompactLinear(v: number): string {
  if (!Number.isFinite(v)) return '';
  if (Math.abs(v) < 1e-9) return '0';
  const sign = v < 0 ? '−' : '';
  const av = Math.abs(v);
  if (av >= 1_000_000) {
    const m = av / 1_000_000;
    return `${sign}${Math.abs(m - Math.round(m)) < 1e-6 ? Math.round(m) : m.toFixed(1)}M`;
  }
  if (av >= 10_000) {
    const k = av / 1_000;
    return `${sign}${Math.abs(k - Math.round(k)) < 1e-6 ? Math.round(k) : k.toFixed(1)}k`;
  }
  return formatAxisTick(v);
}

function formatPow10Tick(exp: number): string {
  if (!Number.isFinite(exp)) return '';
  if (Math.abs(exp - Math.round(exp)) < 1e-6) {
    return `10${toSuperscript(Math.round(exp))}`;
  }
  return `10${toSuperscript(exp.toFixed(1))}`;
}

const LOG_HEIGHT_T_VALUES = [0, 10, 100, 1000, 10000] as const;
const LOG_HEIGHT_Y_TICKS = LOG_HEIGHT_T_VALUES.map((t) => Math.log10(t + 2));

function formatLogHeightTick(y: number): string {
  const t = Math.pow(10, y) - 2;
  if (t < 1) return '0';
  if (t < 30) return '10';
  if (t < 300) return `10${toSuperscript(2)}`;
  if (t < 3000) return `10${toSuperscript(3)}`;
  return `10${toSuperscript(4)}`;
}

function formatThetaTick(theta: number): string {
  const q = Math.round((theta / Math.PI) * 2);
  if (q === 0) return '0';
  if (q === 1) return 'π/2';
  if (q === 2) return 'π';
  if (q === 3) return '3π/2';
  if (q === 4) return '2π';
  return formatAxisTick(theta);
}

function formatSignedPercent(ratio: number): string {
  if (!Number.isFinite(ratio)) return '—';
  return `${formatSigned(ratio * 100, 4)}%`;
}

function formatFixed6(v: number): string {
  return Number.isFinite(v) ? v.toFixed(6) : '—';
}

/* ============================================================================
 * 対話型図解 25.1：π(x)、li(x)（主値）、およびリーマン R(x) の比較（fig-25-01）
 * ============================================================================ */

type Fig24RangeId = 'small' | 'medium' | 'log';
type Fig24AxisMode = 'value' | 'error';

interface Fig24RangeMeta {
  readonly id: Fig24RangeId;
  readonly label: string;
  readonly minX: number;
  readonly maxX: number;
  readonly defaultX0: number;
  readonly isLogX: boolean;
  readonly isExactStep: boolean;
  readonly quickPoints: readonly number[];
}

const FIG24_RANGES: readonly Fig24RangeMeta[] = [
  {
    id: 'small',
    label: '小規模 [10, 1000]（厳密ステップ）',
    minX: 10,
    maxX: 1000,
    defaultX0: 500,
    isLogX: false,
    isExactStep: true,
    quickPoints: [10, 100, 500, 1000]
  },
  {
    id: 'medium',
    label: '中規模 [10², 10⁵]（標本）',
    minX: 100,
    maxX: 100_000,
    defaultX0: 50_000,
    isLogX: false,
    isExactStep: false,
    quickPoints: [100, 10_000, 50_000, 100_000]
  },
  {
    id: 'log',
    label: '対数スケール [10², 10⁶]（既定・標本）',
    minX: 100,
    maxX: 1_000_000,
    defaultX0: 1_000_000,
    isLogX: true,
    isExactStep: false,
    quickPoints: [100, 1_000, 10_000, 100_000, 1_000_000]
  }
];

const FIG24_DEFAULT_RANGE: Fig24RangeId = 'log';
const FIG24_DEFAULT_AXIS_MODE: Fig24AxisMode = 'value';

export function RiemannRFigure() {
  const uid = useId();
  const [rangeId, setRangeId] = useState<Fig24RangeId>(FIG24_DEFAULT_RANGE);
  const [axisMode, setAxisMode] = useState<Fig24AxisMode>(FIG24_DEFAULT_AXIS_MODE);
  const [showPi, setShowPi] = useState<boolean>(true);
  const [showLi, setShowLi] = useState<boolean>(true);
  const [showLi2, setShowLi2] = useState<boolean>(true);
  const [showR, setShowR] = useState<boolean>(true);
  const [x0, setX0] = useState<number>(1_000_000);

  const rangeMeta = useMemo(
    () => FIG24_RANGES.find((r) => r.id === rangeId) ?? FIG24_RANGES[2],
    [rangeId]
  );

  const handleRangeChange = useCallback((nextId: Fig24RangeId) => {
    setRangeId(nextId);
    const nextMeta = FIG24_RANGES.find((r) => r.id === nextId) ?? FIG24_RANGES[2];
    setX0(nextMeta.defaultX0);
  }, []);

  const handleReset = useCallback(() => {
    setRangeId(FIG24_DEFAULT_RANGE);
    setAxisMode(FIG24_DEFAULT_AXIS_MODE);
    setShowPi(true);
    setShowLi(true);
    setShowLi2(true);
    setShowR(true);
    setX0(1_000_000);
  }, []);

  const safeX0 = clamp(Math.round(x0), rangeMeta.minX, rangeMeta.maxX);
  const mapCoordX = useCallback(
    (x: number) => (rangeMeta.isLogX ? Math.log10(x) : x),
    [rangeMeta.isLogX]
  );

  // 区間データ計算（小規模は全素数位置の階段・誤差は素数位置で跳ぶ折れ線近似、中規模・対数スケールは標本点 201 点）
  const plotData = useMemo(() => {
    const piPts: Array<readonly [number, number]> = [];
    const liPts: Array<readonly [number, number]> = [];
    const li2Pts: Array<readonly [number, number]> = [];
    const rPts: Array<readonly [number, number]> = [];

    const liErrPts: Array<readonly [number, number]> = [];
    const li2ErrPts: Array<readonly [number, number]> = [];
    const rErrPts: Array<readonly [number, number]> = [];
    const halfLiSqrtPts: Array<readonly [number, number]> = [];

    const liRelPts: Array<readonly [number, number]> = [];

    const pushErrorPoint = (x: number, piVal: number) => {
      const cx = rangeMeta.isLogX ? Math.log10(x) : x;
      const liV = liPrincipalValue(x);
      const li2V = liTwoTermApprox(x);
      const rV = riemannR(x);
      const halfSqrt = 0.5 * liPrincipalValue(Math.sqrt(x));

      liErrPts.push([cx, liV - piVal]);
      li2ErrPts.push([cx, li2V - piVal]);
      rErrPts.push([cx, rV - piVal]);
      halfLiSqrtPts.push([cx, halfSqrt]);

      if (piVal > 0) {
        liRelPts.push([cx, ((liV - piVal) / piVal) * 100]);
      }
    };

    if (rangeMeta.isExactStep) {
      // 小規模 [10, 1000]：素数位置 p で階段を描く（厳密な π(x) は素数では右側の値。誤差は素数位置で跳ぶ折れ線近似）
      const primes = getPrimesInHalfOpen(rangeMeta.minX, rangeMeta.maxX);
      let count = primePi(rangeMeta.minX);
      piPts.push([rangeMeta.minX, count]);
      pushErrorPoint(rangeMeta.minX, count);

      let prevX = rangeMeta.minX;
      for (const p of primes) {
        if (p - prevX > 6) {
          const mid = 0.5 * (prevX + p);
          pushErrorPoint(mid, count);
        }
        piPts.push([p, count]);
        pushErrorPoint(p, count);
        count += 1;
        piPts.push([p, count]);
        pushErrorPoint(p, count);
        prevX = p;
      }
      if (prevX < rangeMeta.maxX) {
        piPts.push([rangeMeta.maxX, count]);
        pushErrorPoint(rangeMeta.maxX, count);
      }

      // 連続近似曲線は滑らかに標本化
      const smoothSteps = 220;
      for (let i = 0; i <= smoothSteps; i += 1) {
        const x = rangeMeta.minX + ((rangeMeta.maxX - rangeMeta.minX) * i) / smoothSteps;
        liPts.push([x, liPrincipalValue(x)]);
        li2Pts.push([x, liTwoTermApprox(x)]);
        rPts.push([x, riemannR(x)]);
      }
    } else {
      // 中規模・対数スケール：標本点（両端含め 201 点）
      const sampleSteps = 200;
      const loCoord = rangeMeta.isLogX ? Math.log10(rangeMeta.minX) : rangeMeta.minX;
      const hiCoord = rangeMeta.isLogX ? Math.log10(rangeMeta.maxX) : rangeMeta.maxX;
      for (let i = 0; i <= sampleSteps; i += 1) {
        const coord = loCoord + ((hiCoord - loCoord) * i) / sampleSteps;
        const x = rangeMeta.isLogX ? Math.pow(10, coord) : coord;
        const piV = primePi(x);
        const liV = liPrincipalValue(x);
        const li2V = liTwoTermApprox(x);
        const rV = riemannR(x);
        const yTransform = (v: number) => (rangeMeta.isLogX ? Math.log10(Math.max(1, v)) : v);

        piPts.push([coord, yTransform(piV)]);
        liPts.push([coord, yTransform(liV)]);
        li2Pts.push([coord, yTransform(li2V)]);
        rPts.push([coord, yTransform(rV)]);
        pushErrorPoint(x, piV);
      }
    }

    const xLo = rangeMeta.isLogX ? Math.log10(rangeMeta.minX) : rangeMeta.minX;
    const xHi = rangeMeta.isLogX ? Math.log10(rangeMeta.maxX) : rangeMeta.maxX;
    const xPad = (xHi - xLo) * 0.025;
    const xDomain: readonly [number, number] = [xLo, xHi + xPad];
    const xTicks = rangeMeta.isLogX
      ? [2, 3, 4, 5, 6]
      : rangeMeta.id === 'small'
        ? [10, 250, 500, 750, 1000]
        : [100, 25_000, 50_000, 75_000, 100_000];

    // 個数グラフの縦軸
    let valueYDomain: readonly [number, number];
    let valueYTicks: number[];
    if (rangeMeta.isLogX) {
      valueYDomain = [1.2, 5.1];
      valueYTicks = [2, 3, 4, 5];
    } else if (rangeMeta.id === 'small') {
      valueYDomain = [0, 200];
      valueYTicks = [0, 50, 100, 150, 200];
    } else {
      valueYDomain = [0, 10_000];
      valueYTicks = [0, 2_500, 5_000, 7_500, 10_000];
    }

    return {
      xDomain,
      xTicks,
      valueYDomain,
      valueYTicks,
      piPts,
      liPts,
      li2Pts,
      rPts,
      liErrPts,
      li2ErrPts,
      rErrPts,
      halfLiSqrtPts,
      liRelPts
    };
  }, [rangeMeta]);

  // 選択点 x0 での厳密・45項評価
  const atX0 = useMemo(() => {
    const piV = primePi(safeX0);
    const liV = liPrincipalValue(safeX0);
    const halfLiSqrt = 0.5 * liPrincipalValue(Math.sqrt(safeX0));
    const li2V = liV - halfLiSqrt;
    const rV = riemannR(safeX0);
    return {
      pi: piV,
      li: liV,
      li2: li2V,
      r: rV,
      halfLiSqrt,
      diffLi: liV - piV,
      diffLi2: li2V - piV,
      diffR: rV - piV,
      relLi: piV > 0 ? (liV - piV) / piV : Number.NaN,
      relLi2: piV > 0 ? (li2V - piV) / piV : Number.NaN,
      relR: piV > 0 ? (rV - piV) / piV : Number.NaN
    };
  }, [safeX0]);

  const x0Coord = mapCoordX(safeX0);

  // 縦軸レンジ計算補助（符号付き誤差）
  const computeErrorDomain = useCallback(
    (lists: ReadonlyArray<readonly (readonly [number, number])[]>) => {
      let lo = 0;
      let hi = 0;
      for (const pts of lists) {
        for (const [, y] of pts) {
          if (y < lo) lo = y;
          if (y > hi) hi = y;
        }
      }
      const span = Math.max(2, hi - lo);
      const yMax = hi > 0 ? niceCeiling(hi + span * 0.1, 2) : Math.max(2, niceCeiling(span * 0.2, 2));
      const yMin = lo < 0 ? -niceCeiling(Math.abs(lo) + span * 0.1, 2) : -Math.max(1, yMax * 0.18);
      return {
        yDomain: [yMin, yMax] as readonly [number, number],
        yTicks: makeLinearTicks(yMin, yMax, 4)
      };
    },
    []
  );

  // 個数パネルの系列とマーカー
  const valuePanel = useMemo(() => {
    const yTransform = (v: number) => (rangeMeta.isLogX ? Math.log10(Math.max(1, v)) : v);
    const series: PlotSeries[] = [];
    const markers: PlotMarker[] = [];

    if (showLi) {
      series.push({ id: 'v-li', points: plotData.liPts, color: 'rose', strokeWidth: 1.9, dash: '5 3' });
      markers.push({ id: 'm-v-li', x: x0Coord, y: yTransform(atX0.li), color: 'rose', kind: 'ring', radius: 4 });
    }
    if (showLi2) {
      series.push({ id: 'v-li2', points: plotData.li2Pts, color: 'amber', strokeWidth: 1.8, dash: '2 3' });
      markers.push({ id: 'm-v-li2', x: x0Coord, y: yTransform(atX0.li2), color: 'amber', kind: 'diamond', radius: 3.4 });
    }
    if (showR) {
      series.push({ id: 'v-r', points: plotData.rPts, color: 'secondary', strokeWidth: 2.1 });
      markers.push({ id: 'm-v-r', x: x0Coord, y: yTransform(atX0.r), color: 'secondary', kind: 'dot', radius: 3.8 });
    }
    if (showPi) {
      series.push({ id: 'v-pi', points: plotData.piPts, color: 'primary', strokeWidth: 2.0 });
      markers.push({ id: 'm-v-pi', x: x0Coord, y: yTransform(atX0.pi), color: 'primary', kind: 'dot', radius: 4.1 });
    }
    return { series, markers };
  }, [plotData, rangeMeta.isLogX, showPi, showLi, showLi2, showR, x0Coord, atX0]);

  // 全誤差パネル（符号付き差 近似 − π）
  const fullErrorPanel = useMemo(() => {
    const series: PlotSeries[] = [];
    const markers: PlotMarker[] = [];
    const lists: Array<readonly (readonly [number, number])[]> = [];

    if (showLi) {
      series.push({
        id: 'e-half-sqrt',
        points: plotData.halfLiSqrtPts,
        color: 'muted',
        strokeWidth: 1.35,
        dash: '3 3',
        opacity: 0.85
      });
      series.push({ id: 'e-li', points: plotData.liErrPts, color: 'rose', strokeWidth: 2.0 });
      markers.push({ id: 'm-e-li', x: x0Coord, y: atX0.diffLi, color: 'rose', kind: 'dot', radius: 3.8 });
      lists.push(plotData.liErrPts, plotData.halfLiSqrtPts);
    }
    if (showLi2) {
      series.push({ id: 'e-li2', points: plotData.li2ErrPts, color: 'amber', strokeWidth: 1.8, dash: '5 3' });
      markers.push({ id: 'm-e-li2', x: x0Coord, y: atX0.diffLi2, color: 'amber', kind: 'diamond', radius: 3.5 });
      lists.push(plotData.li2ErrPts);
    }
    if (showR) {
      series.push({ id: 'e-r', points: plotData.rErrPts, color: 'secondary', strokeWidth: 2.1 });
      markers.push({ id: 'm-e-r', x: x0Coord, y: atX0.diffR, color: 'secondary', kind: 'dot', radius: 3.9 });
      lists.push(plotData.rErrPts);
    }

    const { yDomain, yTicks } =
      lists.length > 0
        ? computeErrorDomain(lists)
        : { yDomain: [-10, 10] as readonly [number, number], yTicks: [-10, -5, 0, 5, 10] };

    return { series, markers, yDomain, yTicks };
  }, [plotData, showLi, showLi2, showR, x0Coord, atX0, computeErrorDomain]);

  // 誤差モード時の右パネル：ゼロ近傍の拡大（2項近似 & R(x)）、両方オフなら相対誤差 % に切替
  const detailErrorPanel = useMemo(() => {
    const useZoomedDiff = showLi2 || showR;
    const series: PlotSeries[] = [];
    const markers: PlotMarker[] = [];
    const lists: Array<readonly (readonly [number, number])[]> = [];

    if (useZoomedDiff) {
      if (showLi2) {
        series.push({ id: 'z-li2', points: plotData.li2ErrPts, color: 'amber', strokeWidth: 1.85, dash: '5 3' });
        markers.push({ id: 'm-z-li2', x: x0Coord, y: atX0.diffLi2, color: 'amber', kind: 'diamond', radius: 3.6 });
        lists.push(plotData.li2ErrPts);
      }
      if (showR) {
        series.push({ id: 'z-r', points: plotData.rErrPts, color: 'secondary', strokeWidth: 2.15 });
        markers.push({ id: 'm-z-r', x: x0Coord, y: atX0.diffR, color: 'secondary', kind: 'dot', radius: 4.0 });
        lists.push(plotData.rErrPts);
      }
    } else if (showLi) {
      series.push({ id: 'z-rel-li', points: plotData.liRelPts, color: 'rose', strokeWidth: 2.0 });
      markers.push({ id: 'm-z-rel-li', x: x0Coord, y: atX0.relLi * 100, color: 'rose', kind: 'dot', radius: 3.9 });
      lists.push(plotData.liRelPts);
    }

    const { yDomain, yTicks } =
      lists.length > 0
        ? computeErrorDomain(lists)
        : { yDomain: [-5, 5] as readonly [number, number], yTicks: [-5, -2.5, 0, 2.5, 5] };

    return { useZoomedDiff, series, markers, yDomain, yTicks };
  }, [plotData, showLi, showLi2, showR, x0Coord, atX0, computeErrorDomain]);

  const vLines: PlotGuideLine[] = useMemo(
    () => [{ id: 'x0-guide', value: x0Coord, color: 'primary', dash: '3 3', strokeWidth: 1.15, opacity: 0.7 }],
    [x0Coord]
  );

  const samplingNote = rangeMeta.isExactStep
    ? 'π(x) 厳密階段／誤差は素数位置で跳ぶ折れ線近似'
    : rangeMeta.isLogX
      ? '対数間隔の標本点描画（両端含め201点）'
      : '等間隔の標本点描画（両端含め201点）';

  const valueLegend: LegendItem[] = [
    ...(showPi ? [{ id: 'l-pi', kind: 'line' as const, color: 'primary' as const, label: <MathInline tex="\pi(x)" /> }] : []),
    ...(showLi
      ? [{ id: 'l-li', kind: 'dashed' as const, color: 'rose' as const, label: <MathInline tex="\operatorname{li}(x)" /> }]
      : []),
    ...(showLi2
      ? [
          {
            id: 'l-li2',
            kind: 'dotted' as const,
            color: 'amber' as const,
            label: <MathInline tex="\operatorname{li}(x)-\tfrac{1}{2}\operatorname{li}(\sqrt{x})" />
          }
        ]
      : []),
    ...(showR ? [{ id: 'l-r', kind: 'line' as const, color: 'secondary' as const, label: <MathInline tex="R(x)" /> }] : [])
  ];

  const fullErrLegend: LegendItem[] = [
    ...(showLi
      ? [
          {
            id: 'le-li',
            kind: 'line' as const,
            color: 'rose' as const,
            label: <MathInline tex="\operatorname{li}(x)-\pi(x)" />
          },
          {
            id: 'le-half',
            kind: 'dotted' as const,
            color: 'muted' as const,
            label: <MathInline tex="\tfrac{1}{2}\operatorname{li}(\sqrt{x})" />
          }
        ]
      : []),
    ...(showLi2
      ? [
          {
            id: 'le-li2',
            kind: 'dashed' as const,
            color: 'amber' as const,
            label: <MathInline tex="\operatorname{li}_2(x)-\pi(x)" />
          }
        ]
      : []),
    ...(showR
      ? [{ id: 'le-r', kind: 'line' as const, color: 'secondary' as const, label: <MathInline tex="R(x)-\pi(x)" /> }]
      : [])
  ];

  const detailErrLegend: LegendItem[] = detailErrorPanel.useZoomedDiff
    ? [
        ...(showLi2
          ? [
              {
                id: 'lz-li2',
                kind: 'dashed' as const,
                color: 'amber' as const,
                label: <MathInline tex="\operatorname{li}(x)-\tfrac{1}{2}\operatorname{li}(\sqrt{x})-\pi(x)" />
              }
            ]
          : []),
        ...(showR
          ? [{ id: 'lz-r', kind: 'line' as const, color: 'secondary' as const, label: <MathInline tex="R(x)-\pi(x)" /> }]
          : [])
      ]
    : showLi
      ? [
          {
            id: 'lz-rel-li',
            kind: 'line' as const,
            color: 'rose' as const,
            label: <MathInline tex="(\operatorname{li}(x)-\pi(x))/\pi(x)\;(\%)" />
          }
        ]
      : [];

  const x0SliderId = `${uid}-f24-x0`;
  const piToggleId = `${uid}-f24-pi`;
  const liToggleId = `${uid}-f24-li`;
  const li2ToggleId = `${uid}-f24-li2`;
  const rToggleId = `${uid}-f24-r`;

  const formatXAxis = rangeMeta.isLogX ? formatPow10Tick : formatCompactLinear;
  const xAxisLabel = rangeMeta.isLogX ? 'x（常用対数スケール）' : 'x';

  return (
    <PartThreeFigure
      ariaLabel="対話型図解 25.1：π(x)、li(x)（主値）、2項近似、およびリーマンの近似関数 R(x) の比較"
      title={
        <>
          対話型図解 25.1：<MathInline tex="\pi(x)" />、<MathInline tex="\operatorname{li}(x)" />
          （主値）、およびリーマンの近似関数 <MathInline tex="R(x)" /> の比較
        </>
      }
      subtitle={
        <>
          素数計数関数 <MathInline tex="\pi(x)" /> に対し、コーシー主値 <MathInline tex="\operatorname{li}(x)" />（
          <MathInline tex="x>1" />）、2項近似{' '}
          <MathInline tex="\operatorname{li}_2(x)=\operatorname{li}(x)-\tfrac{1}{2}\operatorname{li}(\sqrt{x})" />、およびグラム級数{' '}
          <MathInline tex="R(x)" />（<MathInline tex="x>0" /> で定義、いずれも 45 項打切り）を比較します。差の符号はすべて{' '}
          <strong>
            <MathInline tex="\text{近似}(x)-\pi(x)" />
          </strong>{' '}
          で統一しています。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">比較区間と座標軸モード</span>
            <div className="p3-toolbar-actions">
              <span className="p3-status-pill is-info">{samplingNote}</span>
              <button type="button" className="p3-chip-btn is-reset" onClick={handleReset}>
                初期値へ戻す
              </button>
            </div>
          </div>
          <div className="p3-btn-row" role="group" aria-label="比較区間セレクタ">
            {FIG24_RANGES.map((item) => {
              const active = item.id === rangeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`p3-chip-btn${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => handleRangeChange(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      }
      questions={[
        <>
          既定の対数スケールで <MathInline tex="x_0 = 10^6" /> を選び、
          <MathInline tex="\pi(10^6)=78{,}498" /> に対する{' '}
          <MathInline tex="\operatorname{li}(10^6)" />、<MathInline tex="\operatorname{li}_2(10^6)" />、
          <MathInline tex="R(10^6)" /> の差（近似 − <MathInline tex="\pi" />）を比較しましょう。
        </>,
        <>
          「誤差プロット（近似 − <MathInline tex="\pi" />）」モードに切り替え、左パネルの{' '}
          <MathInline tex="\operatorname{li}(x)-\pi(x)" /> の正の偏り（
          <MathInline tex="\frac{1}{2}\operatorname{li}(\sqrt{x})" /> の水準）と、右パネルに拡大した{' '}
          <MathInline tex="R(x)-\pi(x)" /> のゼロ軸まわりの振動を対比しましょう。
        </>,
        <>
          小規模領域 <MathInline tex="[10, 1000]" /> に切り替え、素数位置ごとの階段（厳密な <MathInline tex="\pi(x)" />{' '}
          は素数では右側の値、誤差は素数位置で跳ぶ折れ線近似）上で、個々の{' '}
          <MathInline tex="x_0" /> によっては <MathInline tex="|R(x_0)-\pi(x_0)|" /> が他より大きくなる瞬間もあることを確かめましょう。
        </>
      ]}
      disclaimer={
        <>
          <strong>証明との区別：</strong>
          本図解は <MathInline tex="x \le 10^6" /> の有限範囲と 45 項打切り級数（Euler–Maclaurin で再計算した定数表を使用し、数値表示は丸めと打切りを含む）による数値実験であり、漸近的な優劣や精度改善がすべての{' '}
          <MathInline tex="x" /> で成立することを保証しません。また、観察範囲で <MathInline tex="\operatorname{li}(x) - \pi(x) > 0" />{' '}
          が続いて見えても、リトルウッドの定理により符号反転は無限回起こります。本図解は素数定理やリーマン予想の厳密な証明を代替しません。
        </>
      }
    >
      {/* 上段グラフ（左右 1:1、役割分担を明瞭化） */}
      <PartThreeColumns placement="top" ratio="1:1">
        {axisMode === 'value' ? (
          <>
            <PartThreePlotCard
              heading={
                <>
                  個数曲線の比較：<MathInline tex="\pi(x)" /> 対 各近似曲線
                </>
              }
              note={
                rangeMeta.isLogX
                  ? '縦軸は log₁₀(個数)（標本点・両端含め201点）'
                  : rangeMeta.isExactStep
                    ? '素数位置で厳密な階段描画（素数では右側の値）'
                    : '標本点描画（両端含め201点）'
              }
              legend={valueLegend}
            >
              <CartesianPlot
                ariaLabel={`個数曲線の比較：${rangeMeta.label} 上での π(x)、li(x)、2項近似、R(x) のグラフ。現在選択点 x0 = ${formatInteger(safeX0)}。`}
                xDomain={plotData.xDomain}
                yDomain={plotData.valueYDomain}
                xTicks={plotData.xTicks}
                yTicks={plotData.valueYTicks}
                formatXTick={formatXAxis}
                formatYTick={rangeMeta.isLogX ? formatPow10Tick : formatCompactLinear}
                xLabel={xAxisLabel}
                yLabel={rangeMeta.isLogX ? '個数（対数目盛り）' : '個数'}
                series={valuePanel.series}
                vLines={vLines}
                markers={valuePanel.markers}
              />
            </PartThreePlotCard>

            <PartThreePlotCard
              heading={
                <>
                  誤差比較：<MathInline tex="\text{近似}(x)-\pi(x)" />（全体）
                </>
              }
              note={
                fullErrorPanel.series.length === 0
                  ? '近似曲線を 1 つ以上オンにすると描画されます'
                  : `符号は 近似 − π（${rangeMeta.isExactStep ? '素数位置で跳ぶ折れ線近似' : '標本点・両端含め201点'}）`
              }
              legend={fullErrLegend}
            >
              <CartesianPlot
                ariaLabel={`符号付き誤差（近似 − π(x)）の比較：${rangeMeta.label} 上での li(x)−π(x)、2項近似−π(x)、R(x)−π(x)。`}
                xDomain={plotData.xDomain}
                yDomain={fullErrorPanel.yDomain}
                xTicks={plotData.xTicks}
                yTicks={fullErrorPanel.yTicks}
                formatXTick={formatXAxis}
                formatYTick={formatCompactLinear}
                xLabel={xAxisLabel}
                yLabel="近似(x) − π(x)"
                series={fullErrorPanel.series}
                hLines={[{ id: 'zero-ref', value: 0, color: 'muted', dash: '4 3', strokeWidth: 1.1 }]}
                vLines={vLines}
                markers={fullErrorPanel.markers}
              />
            </PartThreePlotCard>
          </>
        ) : (
          <>
            <PartThreePlotCard
              heading={
                <>
                  符号付き誤差（全体）：<MathInline tex="\text{近似}(x)-\pi(x)" />
                </>
              }
              note={
                fullErrorPanel.series.length === 0
                  ? '近似曲線を 1 つ以上オンにすると描画されます'
                  : 'li(x)−π(x) の偏りと ½li(√x) 水準を全曲線で対比'
              }
              legend={fullErrLegend}
            >
              <CartesianPlot
                ariaLabel={`符号付き誤差（全体）：${rangeMeta.label} 上での選択中近似曲線の 近似(x)−π(x)。`}
                xDomain={plotData.xDomain}
                yDomain={fullErrorPanel.yDomain}
                xTicks={plotData.xTicks}
                yTicks={fullErrorPanel.yTicks}
                formatXTick={formatXAxis}
                formatYTick={formatCompactLinear}
                xLabel={xAxisLabel}
                yLabel="近似(x) − π(x)"
                series={fullErrorPanel.series}
                hLines={[{ id: 'zero-ref-l', value: 0, color: 'muted', dash: '4 3', strokeWidth: 1.1 }]}
                vLines={vLines}
                markers={fullErrorPanel.markers}
              />
            </PartThreePlotCard>

            <PartThreePlotCard
              heading={
                detailErrorPanel.useZoomedDiff ? (
                  <>
                    ゼロ近傍の拡大：<MathInline tex="R(x)-\pi(x)" /> と 2項近似誤差
                  </>
                ) : (
                  <>
                    相対誤差：<MathInline tex="(\operatorname{li}(x)-\pi(x))/\pi(x)" />（%）
                  </>
                )
              }
              note={
                detailErrorPanel.series.length === 0
                  ? '近似曲線を 1 つ以上オンにすると描画されます'
                  : detailErrorPanel.useZoomedDiff
                    ? 'li(x)−π(x) を除いて縦軸を自動拡大'
                    : '2項近似・R(x) 非表示のため相対誤差 (%) を表示'
              }
              legend={detailErrLegend}
            >
              <CartesianPlot
                ariaLabel={
                  detailErrorPanel.useZoomedDiff
                    ? `ゼロ近傍の拡大誤差：${rangeMeta.label} 上での 2項近似−π(x) と R(x)−π(x) の振動。`
                    : `相対誤差プロット：${rangeMeta.label} 上での (li(x)−π(x))/π(x) (%)。`
                }
                xDomain={plotData.xDomain}
                yDomain={detailErrorPanel.yDomain}
                xTicks={plotData.xTicks}
                yTicks={detailErrorPanel.yTicks}
                formatXTick={formatXAxis}
                formatYTick={formatCompactLinear}
                xLabel={xAxisLabel}
                yLabel={detailErrorPanel.useZoomedDiff ? '近似(x) − π(x)（拡大）' : '相対誤差 (%)'}
                series={detailErrorPanel.series}
                hLines={[{ id: 'zero-ref-r', value: 0, color: 'muted', dash: '4 3', strokeWidth: 1.1 }]}
                vLines={vLines}
                markers={detailErrorPanel.markers}
              />
            </PartThreePlotCard>
          </>
        )}
      </PartThreeColumns>

      {/* 下段：操作パネル & 数値読み取り（上段と同一 1:1・gap 14px） */}
      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作コントロール</h5>

          <div className="p3-control-block">
            <span className="p3-control-label">座標軸モード</span>
            <div className="p3-segmented" role="group" aria-label="座標軸モード切替">
              <button
                type="button"
                className={`p3-segmented-btn${axisMode === 'value' ? ' is-active' : ''}`}
                aria-pressed={axisMode === 'value'}
                onClick={() => setAxisMode('value')}
              >
                絶対値グラフ（左：個数 / 右：誤差）
              </button>
              <button
                type="button"
                className={`p3-segmented-btn${axisMode === 'error' ? ' is-active' : ''}`}
                aria-pressed={axisMode === 'error'}
                onClick={() => setAxisMode('error')}
              >
                誤差プロット（左：全体 / 右：ゼロ近傍拡大）
              </button>
            </div>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={x0SliderId}>
              <span>
                調査点 <MathInline tex="x_0" />
              </span>
              <span className="p3-mono">x₀ = {formatInteger(safeX0)}</span>
            </label>
            {rangeMeta.isLogX ? (
              <input
                id={x0SliderId}
                type="range"
                className="p3-slider"
                aria-label="調査点 x0（対数スケール）"
                min={2}
                max={6}
                step={0.01}
                value={Number(Math.log10(safeX0).toFixed(4))}
                onChange={(e) => setX0(Math.round(Math.pow(10, Number(e.target.value))))}
              />
            ) : (
              <input
                id={x0SliderId}
                type="range"
                className="p3-slider"
                aria-label="調査点 x0"
                min={rangeMeta.minX}
                max={rangeMeta.maxX}
                step={rangeMeta.id === 'small' ? 1 : 100}
                value={safeX0}
                onChange={(e) => setX0(Number(e.target.value))}
              />
            )}
            <div className="p3-btn-row" role="group" aria-label="代表的な調査点プリセット">
              {rangeMeta.quickPoints.map((pt) => (
                <button
                  key={pt}
                  type="button"
                  className={`p3-chip-btn is-sm${safeX0 === pt ? ' is-active' : ''}`}
                  aria-pressed={safeX0 === pt}
                  onClick={() => setX0(pt)}
                >
                  {pt >= 1000 && Math.abs(Math.log10(pt) - Math.round(Math.log10(pt))) < 1e-9
                    ? `10${toSuperscript(Math.round(Math.log10(pt)))}`
                    : formatInteger(pt)}
                </button>
              ))}
            </div>
          </div>

          <div className="p3-control-block">
            <span className="p3-control-label">表示する曲線</span>
            <div className="p3-btn-row">
              <label className={`p3-toggle-label${showPi ? ' is-checked' : ''}`} htmlFor={piToggleId}>
                <input
                  id={piToggleId}
                  type="checkbox"
                  className="p3-toggle-input"
                  checked={showPi}
                  onChange={(e) => setShowPi(e.target.checked)}
                />
                <span>
                  <MathInline tex="\pi(x)" />（実測）
                </span>
              </label>

              <label className={`p3-toggle-label${showLi ? ' is-checked' : ''}`} htmlFor={liToggleId}>
                <input
                  id={liToggleId}
                  type="checkbox"
                  className="p3-toggle-input"
                  checked={showLi}
                  onChange={(e) => setShowLi(e.target.checked)}
                />
                <span>
                  <MathInline tex="\operatorname{li}(x)" />（主値）
                </span>
              </label>

              <label className={`p3-toggle-label${showLi2 ? ' is-checked' : ''}`} htmlFor={li2ToggleId}>
                <input
                  id={li2ToggleId}
                  type="checkbox"
                  className="p3-toggle-input"
                  checked={showLi2}
                  onChange={(e) => setShowLi2(e.target.checked)}
                />
                <span>
                  <MathInline tex="\operatorname{li}(x)-\tfrac{1}{2}\operatorname{li}(\sqrt{x})" />
                </span>
              </label>

              <label className={`p3-toggle-label${showR ? ' is-checked' : ''}`} htmlFor={rToggleId}>
                <input
                  id={rToggleId}
                  type="checkbox"
                  className="p3-toggle-input"
                  checked={showR}
                  onChange={(e) => setShowR(e.target.checked)}
                />
                <span>
                  <MathInline tex="R(x)" />（グラム級数）
                </span>
              </label>
            </div>
            <p className="p3-help-note">
              <MathInline tex="\operatorname{li}(x)" />（主値・<MathInline tex="x>1" />）・2項近似・
              <MathInline tex="R(x)" />（グラム級数・<MathInline tex="x>0" /> で定義、<MathInline tex="R(1)=1" />）はすべて {SERIES_TERMS} 項打切りで評価しています（
              <MathInline tex="\zeta(2)\dots\zeta(46)" /> は Euler–Maclaurin で再計算した定数表を使用、数値表示は丸めと打切りを含みます）。
            </p>
          </div>
        </div>

        <div className="p3-card" aria-live="polite">
          <h5 className="p3-card-title">選択点 x₀ = {formatInteger(safeX0)} の数値読み取り</h5>

          <div className="p3-subhead">
            <span>素数個数と各近似値（差の符号：近似 − π）</span>
            <span className="p3-kind-tag is-approx">{SERIES_TERMS} 項評価</span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">
                実測素数個数 <MathInline tex="\pi(x_0)" />
              </dt>
              <dd className="p3-readout-val is-primary">{formatInteger(atX0.pi)}</dd>
              <dd className="p3-readout-sub">エラトステネスの篩による厳密値（x ≤ 10⁶、素数では右側の値）</dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                <MathInline tex="\operatorname{li}(x_0)" />（コーシー主値）
              </dt>
              <dd className="p3-readout-val is-rose">{formatFixed6(atX0.li)}</dd>
              <dd className="p3-readout-sub">
                差 li − π = {formatSigned(atX0.diffLi, 4)}（相対 {formatSignedPercent(atX0.relLi)}）
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                2項近似 <MathInline tex="\operatorname{li}(x_0)-\tfrac{1}{2}\operatorname{li}(\sqrt{x_0})" />
              </dt>
              <dd className="p3-readout-val is-amber">{formatFixed6(atX0.li2)}</dd>
              <dd className="p3-readout-sub">
                差 li₂ − π = {formatSigned(atX0.diffLi2, 4)}（相対 {formatSignedPercent(atX0.relLi2)}）
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                リーマン <MathInline tex="R(x_0)" />
              </dt>
              <dd className="p3-readout-val is-secondary">{formatFixed6(atX0.r)}</dd>
              <dd className="p3-readout-sub">
                差 R − π = {formatSigned(atX0.diffR, 4)}（相対 {formatSignedPercent(atX0.relR)}）
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                補正目安 <MathInline tex="\tfrac{1}{2}\operatorname{li}(\sqrt{x_0})" /> ／ 級数項数
              </dt>
              <dd className="p3-readout-val">
                {formatSigned(atX0.halfLiSqrt, 4)} ／ {SERIES_TERMS} 項
              </dd>
            </div>
          </dl>

          <div className="p3-insight-box is-info">
            <strong>選択点での観察：</strong>
            <MathInline tex={`x_0 = ${formatInteger(safeX0)}`} /> では{' '}
            <MathInline tex={`|\\operatorname{li}-\\pi| \\approx ${Math.abs(atX0.diffLi).toFixed(2)}`} />、
            <MathInline tex={`|\\operatorname{li}_2-\\pi| \\approx ${Math.abs(atX0.diffLi2).toFixed(2)}`} />、
            <MathInline tex={`|R-\\pi| \\approx ${Math.abs(atX0.diffR).toFixed(2)}`} /> です。
            標本範囲の多くの点で <MathInline tex="R(x)-\pi(x)" /> はゼロ軸近傍に分布しますが、局所的な振動のためすべての{' '}
            <MathInline tex="x" /> で常に最小誤差や改善が保証されるわけではありません。
          </div>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}

/* ============================================================================
 * 対話型図解 26.1：非負三角多項式と古典的無零点領域の数値模型（fig-26-01）
 * ============================================================================ */

type Fig2501PolyMode = 'mertens' | 'fejer';
type Fig2501TScale = 'log' | 'linear';

const FIG2501_DEFAULT_POLY: Fig2501PolyMode = 'mertens';
const FIG2501_DEFAULT_RATIO = 1.5;
const FIG2501_DEFAULT_THETA_DEG = 180;
const FIG2501_DEFAULT_LOG10_GAMMA = 2.0; // γ = 100
const FIG2501_DEFAULT_BETA = 0.97;
const FIG2501_DEFAULT_TSCALE: Fig2501TScale = 'log';
const FIG2501_MIN_LOG10_GAMMA = Math.log10(14);
const FIG2501_MAX_LOG10_GAMMA = 4.0; // γ = 10000

export function CosineZeroFreeFigure() {
  const uid = useId();
  const [polyMode, setPolyMode] = useState<Fig2501PolyMode>(FIG2501_DEFAULT_POLY);
  const [ratio, setRatio] = useState<number>(FIG2501_DEFAULT_RATIO);
  const [thetaDeg, setThetaDeg] = useState<number>(FIG2501_DEFAULT_THETA_DEG);
  const [log10Gamma, setLog10Gamma] = useState<number>(FIG2501_DEFAULT_LOG10_GAMMA);
  const [beta, setBeta] = useState<number>(FIG2501_DEFAULT_BETA);
  const [tScale, setTScale] = useState<Fig2501TScale>(FIG2501_DEFAULT_TSCALE);

  const handleReset = useCallback(() => {
    setPolyMode(FIG2501_DEFAULT_POLY);
    setRatio(FIG2501_DEFAULT_RATIO);
    setThetaDeg(FIG2501_DEFAULT_THETA_DEG);
    setLog10Gamma(FIG2501_DEFAULT_LOG10_GAMMA);
    setBeta(FIG2501_DEFAULT_BETA);
    setTScale(FIG2501_DEFAULT_TSCALE);
  }, []);

  const theta = (thetaDeg * Math.PI) / 180;
  const gamma = clamp(Math.pow(10, log10Gamma), 14, 10_000);
  const activeRatio = polyMode === 'mertens' ? 4 / 3 : ratio;

  const evalPoly = useCallback(
    (th: number) => (polyMode === 'mertens' ? evalMertensPoly(th) : evalFejerPoly(th, ratio)),
    [polyMode, ratio]
  );

  const polyAtTheta = useMemo(() => evalPoly(theta), [evalPoly, theta]);

  const model = useMemo(
    () => evalZeroFreeModel(polyAtTheta.c0, polyAtTheta.c1, beta, gamma),
    [polyAtTheta.c0, polyAtTheta.c1, beta, gamma]
  );

  // 左パネル：三角多項式 P(θ) と成分分解
  const polyPlot = useMemo(() => {
    const steps = 280;
    const totalPts: Array<readonly [number, number]> = [];
    const firstPts: Array<readonly [number, number]> = [];
    const liftPts: Array<readonly [number, number]> = [];
    const higherPts: Array<readonly [number, number]> = [];
    let yMinRaw = 0;
    let yMaxRaw = 1;

    for (let i = 0; i <= steps; i += 1) {
      const th = (2 * Math.PI * i) / steps;
      const comp = evalPoly(th);
      totalPts.push([th, comp.total]);
      firstPts.push([th, comp.firstHarmonic]);
      liftPts.push([th, comp.constantPlusHigher]);
      higherPts.push([th, comp.higherHarmonics]);
      yMinRaw = Math.min(yMinRaw, comp.total, comp.firstHarmonic, comp.constantPlusHigher, comp.higherHarmonics);
      yMaxRaw = Math.max(yMaxRaw, comp.total, comp.firstHarmonic, comp.constantPlusHigher, comp.higherHarmonics);
    }

    const yLo =
      polyMode === 'mertens'
        ? -5
        : -niceCeiling(Math.max(2.2, Math.abs(Math.min(0, yMinRaw)) * 1.15), 2.5);
    const yDomain: readonly [number, number] =
      polyMode === 'mertens' ? [-5, 9] : [yLo, niceCeiling(yMaxRaw * 1.05, 4)];
    const yTicks =
      polyMode === 'mertens'
        ? [-4, -2, 0, 2, 4, 6, 8]
        : makeLinearTicks(yDomain[0], yDomain[1], 4);

    const series: PlotSeries[] = [
      { id: 'p-higher', points: higherPts, color: 'amber', strokeWidth: 1.4, dash: '2 3' },
      { id: 'p-first', points: firstPts, color: 'rose', strokeWidth: 1.75, dash: '5 3' },
      { id: 'p-lift', points: liftPts, color: 'secondary', strokeWidth: 1.85 },
      { id: 'p-total', points: totalPts, color: 'primary', strokeWidth: 2.25, areaToZero: true }
    ];

    const markers: PlotMarker[] = [
      { id: 'pm-first', x: theta, y: polyAtTheta.firstHarmonic, color: 'rose', kind: 'ring', radius: 3.7 },
      { id: 'pm-lift', x: theta, y: polyAtTheta.constantPlusHigher, color: 'secondary', kind: 'diamond', radius: 3.5 },
      { id: 'pm-total', x: theta, y: polyAtTheta.total, color: 'primary', kind: 'dot', radius: 4.3 }
    ];

    const vLines: PlotGuideLine[] = [
      { id: 'th-guide', value: theta, color: 'primary', dash: '3 3', strokeWidth: 1.15, opacity: 0.72 }
    ];

    return { series, markers, vLines, yDomain, yTicks };
  }, [evalPoly, polyMode, theta, polyAtTheta]);

  // 右パネル：複素平面上の模型境界曲線 σ = 1 − D / log(t + 2) と現在点 (β, γ)
  const regionPlot = useMemo(() => {
    const mapT = (t: number) => (tScale === 'log' ? Math.log10(t + 2) : t);
    const boundaryPts: Array<readonly [number, number]> = [];
    const steps = 220;

    for (let i = 0; i <= steps; i += 1) {
      const frac = i / steps;
      const t =
        tScale === 'log'
          ? Math.pow(10, Math.log10(2) + (Math.log10(10_002) - Math.log10(2)) * frac) - 2
          : 10_000 * frac;
      const safeT = Math.max(0, t);
      const sigmaB = 1 - model.dConst / Math.log(safeT + 2);
      boundaryPts.push([sigmaB, mapT(safeT)]);
    }

    const gammaY = mapT(gamma);
    const series: PlotSeries[] = [
      { id: 'zf-boundary', points: boundaryPts, color: 'rose', strokeWidth: 2.2 }
    ];

    // 仮定点 (β, γ) と一律評価点 (σ_unif, γ) を結ぶ水平線分
    if (model.uniformSigma !== null) {
      series.push({
        id: 'zf-probe-link',
        points: [
          [beta, gammaY],
          [model.uniformSigma, gammaY]
        ],
        color: 'amber',
        strokeWidth: 1.6,
        dash: '4 3'
      });
    }

    const markers: PlotMarker[] = [
      {
        id: 'm-beta-gamma',
        x: beta,
        y: gammaY,
        color: model.isModelExcluded ? 'warn' : 'secondary',
        kind: 'dot',
        radius: 4.6
      }
    ];
    if (model.uniformSigma !== null) {
      markers.push({
        id: 'm-sigma-unif',
        x: model.uniformSigma,
        y: gammaY,
        color: 'amber',
        kind: 'diamond',
        radius: 4.1
      });
    }

    const vLines: PlotGuideLine[] = [
      { id: 'v-half', value: 0.5, color: 'muted', dash: '4 3', strokeWidth: 1.2, label: 'σ = 0.5' },
      { id: 'v-one', value: 1.0, color: 'primary', dash: 'none', strokeWidth: 1.5, label: 'σ = 1' }
    ];

    const yDomain: readonly [number, number] =
      tScale === 'log' ? [Math.log10(2), Math.log10(10_002) + 0.14] : [0, 10_600];
    const yTicks = tScale === 'log' ? LOG_HEIGHT_Y_TICKS : [0, 2500, 5000, 7500, 10000];

    return { series, markers, vLines, yDomain, yTicks };
  }, [tScale, model, beta, gamma]);

  const polyLegend: LegendItem[] =
    polyMode === 'mertens'
      ? [
          { id: 'lp-tot', kind: 'line', color: 'primary', label: <MathInline tex="P(\theta)=3+4\cos\theta+\cos 2\theta" /> },
          { id: 'lp-1st', kind: 'dashed', color: 'rose', label: <MathInline tex="4\cos\theta" /> },
          { id: 'lp-lift', kind: 'line', color: 'secondary', label: <MathInline tex="3+\cos 2\theta" /> },
          { id: 'lp-2nd', kind: 'dotted', color: 'amber', label: <MathInline tex="\cos 2\theta" /> }
        ]
      : [
          {
            id: 'lp-tot',
            kind: 'line',
            color: 'primary',
            label: <MathInline tex="P_r(\theta)=\frac{r}{1.9}F_{20}(\theta)+(1-\frac{r}{1.9})" />
          },
          { id: 'lp-1st', kind: 'dashed', color: 'rose', label: <MathInline tex="r\cos\theta" /> },
          { id: 'lp-lift', kind: 'line', color: 'secondary', label: <MathInline tex="1+\sum_{k=2}^{19}c_k\cos(k\theta)" /> },
          { id: 'lp-2nd', kind: 'dotted', color: 'amber', label: <MathInline tex="\sum_{k=2}^{19}c_k\cos(k\theta)" /> }
        ];

  const regionLegend: LegendItem[] = [
    {
      id: 'lr-bd',
      kind: 'line',
      color: 'rose',
      label: <MathInline tex="\sigma = 1 - D / \log(t+2)\;(\text{模型境界})" />
    },
    {
      id: 'lr-pt',
      kind: 'dot',
      color: model.isModelExcluded ? 'warn' : 'secondary',
      label: (
        <>
          テスト点 <MathInline tex="(\beta,\gamma)" />（{model.isModelExcluded ? '模型上で矛盾' : '模型境界の内側'}）
        </>
      )
    },
    ...(model.uniformSigma !== null
      ? [
          {
            id: 'lr-unif',
            kind: 'dot' as const,
            color: 'amber' as const,
            label: <MathInline tex="(\sigma_{\mathrm{unif}},\gamma)\;(\text{一律評価点})" />
          }
        ]
      : [])
  ];

  const ratioSliderId = `${uid}-f2501-ratio`;
  const thetaSliderId = `${uid}-f2501-theta`;
  const gammaSliderId = `${uid}-f2501-gamma`;
  const betaSliderId = `${uid}-f2501-beta`;

  const statusPillClass = model.isDegenerateRatio
    ? 'is-amber'
    : model.isModelExcluded
      ? 'is-warn'
      : 'is-info';
  const statusPillText = model.isDegenerateRatio
    ? '模型：c₁ = c₀（押し出し幅 D = 0）'
    : model.isModelExcluded
      ? '模型上で矛盾（境界の外側）'
      : '模型の壁の内側（未排除領域）';

  return (
    <PartThreeFigure
      ariaLabel="対話型図解 26.1：非負三角多項式と σ = 1 の極押し出しの数値模型"
      title={
        <>
          対話型図解 26.1：3点釣り合い <MathInline tex="3+4\cos\theta+\cos 2\theta \ge 0" /> と{' '}
          <MathInline tex="\sigma = 1" /> の極押し出し（数値模型）
        </>
      }
      subtitle={
        <>
          左で非負三角多項式（標準のメルテンス多項式とフェイェール核型{' '}
          <MathInline tex="\frac{r}{1.9}F_{20}(\theta)+(1-\frac{r}{1.9})" />）の成分打ち消しを、右で数値定数{' '}
          <MathInline tex="C_P = c_0" />、<MathInline tex="L = \log(\gamma + 2)" /> を仮置きした不等式模型{' '}
          <MathInline tex="0 \le \frac{c_0}{\sigma-1}-\frac{c_1}{\sigma-\beta}+C_P L" /> の挙動を観察します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">多項式モードと模型状態（仮置き定数 C_P = c_0）</span>
            <div className="p3-toolbar-actions">
              <span className={`p3-status-pill ${statusPillClass}`}>{statusPillText}</span>
              <button type="button" className="p3-chip-btn is-reset" onClick={handleReset}>
                初期値へ戻す
              </button>
            </div>
          </div>
          <div className="p3-btn-row" role="group" aria-label="多項式プリセット切替">
            <button
              type="button"
              className={`p3-chip-btn${polyMode === 'mertens' ? ' is-active' : ''}`}
              aria-pressed={polyMode === 'mertens'}
              onClick={() => setPolyMode('mertens')}
            >
              メルテンス標準 (3, 4, 1)
            </button>
            <button
              type="button"
              className={`p3-chip-btn${polyMode === 'fejer' ? ' is-active' : ''}`}
              aria-pressed={polyMode === 'fejer'}
              onClick={() => setPolyMode('fejer')}
            >
              一般比可変プリセット（フェイェール型 r ∈ [1.0, 1.9]）
            </button>
          </div>
        </div>
      }
      questions={[
        <>
          標準モードで <MathInline tex="\theta = \pi" /> の瞬間を確認し、<MathInline tex="4\cos\pi = -4" /> の谷を{' '}
          <MathInline tex="3+\cos 2\pi = +4" /> がちょうど持ち上げて <MathInline tex="P(\pi)=0" /> に接する仕組みを確かめましょう。
        </>,
        <>
          フェイェール型モードで <MathInline tex="r = 1.00" /> と <MathInline tex="r = 1.90" /> を比べ、
          <MathInline tex="c_1 = c_0" /> では <MathInline tex="D=0" />（押し出し不能・最小値ではなく下限）になり、
          <MathInline tex="r = 1.90" /> でも <MathInline tex="\beta = 0.80" /> には全く届かないことを確かめましょう。
        </>,
        <>
          高さ <MathInline tex="\gamma" /> を <MathInline tex="14" /> から <MathInline tex="10{,}000" /> へ動かし、
          <MathInline tex="1/\log(\gamma+2)" /> の減少に伴って模型境界が <MathInline tex="\sigma = 1" /> へ貼り付く様子を観察しましょう。
        </>
      ]}
      disclaimer={
        <>
          <strong>数値模型の注意・証明との区別：</strong>
          右パネルおよび下段の矛盾判定は、背景項の定数を <MathInline tex="C_P = c_0" />、対数項を{' '}
          <MathInline tex="L = \log(\gamma + 2)" /> と仮置きした教育用の数値模型であり、実際のリーマンゼータ関数{' '}
          <MathInline tex="\zeta(s)" /> に対する厳密な零点排除や零点存在の判定ではありません。本図解は直感的理解のための実験であり、古典的無零点領域定理の厳密な証明を代替しません。
        </>
      }
    >
      {/* 上段グラフ（左右 1:1） */}
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={
            polyMode === 'mertens' ? (
              <>
                三角多項式の非負性：<MathInline tex="P(\theta)=3+4\cos\theta+\cos 2\theta" />
              </>
            ) : (
              <>
                フェイェール型非負多項式：<MathInline tex={`c_0=1,\\; c_1=r=${ratio.toFixed(2)}`} />
              </>
            )
          }
          note={`θ = ${thetaDeg}°（${theta.toFixed(3)} rad）で P(θ) = ${formatSigned(polyAtTheta.total, 4)}`}
          legend={polyLegend}
        >
          <CartesianPlot
            ariaLabel={`非負三角多項式と成分分解（θ は 0 から 2π）。現在の位相 ${thetaDeg} 度で合成値 ${formatSigned(polyAtTheta.total, 4)}。`}
            xDomain={[0, 2 * Math.PI]}
            yDomain={polyPlot.yDomain}
            xTicks={[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2, 2 * Math.PI]}
            yTicks={polyPlot.yTicks}
            formatXTick={formatThetaTick}
            xLabel="位相 θ"
            yLabel="多項式と成分の値"
            series={polyPlot.series}
            vLines={polyPlot.vLines}
            markers={polyPlot.markers}
          />
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={
            <>
              古典的無零点領域の数値模型（<MathInline tex="C_P = c_0" /> 仮置き）
            </>
          }
          note="厳密な零点排除・存在判定ではない（t ∈ [0, 10⁴]）"
          legend={regionLegend}
        >
          <CartesianPlot
            ariaLabel={`複素平面の古典的無零点領域の数値模型（σ は 0.45 から 1.15、t は 0 から 10000）。テスト点 β = ${beta.toFixed(3)}、γ = ${gamma.toFixed(1)}。${statusPillText}。`}
            xDomain={[0.45, 1.15]}
            yDomain={regionPlot.yDomain}
            xTicks={[0.5, 0.7, 0.9, 1.0, 1.1]}
            yTicks={regionPlot.yTicks}
            formatYTick={tScale === 'log' ? formatLogHeightTick : formatCompactLinear}
            xLabel="実部 σ"
            yLabel={tScale === 'log' ? '虚部 t（log₁₀(t+2) 目盛り）' : '虚部 t（線形）'}
            series={regionPlot.series}
            vLines={regionPlot.vLines}
            markers={regionPlot.markers}
          />
        </PartThreePlotCard>
      </PartThreeColumns>

      {/* 下段：操作パネル & 数値読み取り（上段と同一 1:1・gap 14px） */}
      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作コントロール</h5>

          {polyMode === 'fejer' ? (
            <div className="p3-control-block">
              <label className="p3-control-label" htmlFor={ratioSliderId}>
                <span>
                  係数比 <MathInline tex="r = c_1 / c_0" />（<MathInline tex="c_0 = 1,\; c_1 = r" />）
                </span>
                <span className="p3-mono">r = {ratio.toFixed(2)}</span>
              </label>
              <input
                id={ratioSliderId}
                type="range"
                className="p3-slider"
                aria-label="フェイェール型多項式の係数比 r"
                min={1.0}
                max={FEJER_MAX_RATIO}
                step={0.05}
                value={ratio}
                onChange={(e) => setRatio(Number(e.target.value))}
              />
              <div className="p3-btn-row" role="group" aria-label="係数比 r のプリセット">
                {[1.0, 1.35, 1.6, 1.9].map((rv) => (
                  <button
                    key={rv}
                    type="button"
                    className={`p3-chip-btn is-sm${Math.abs(ratio - rv) < 1e-6 ? ' is-active' : ''}`}
                    aria-pressed={Math.abs(ratio - rv) < 1e-6}
                    onClick={() => setRatio(rv)}
                  >
                    r = {rv.toFixed(2)}
                  </button>
                ))}
              </div>
              <p className="p3-help-note">
                <MathInline tex="F_{20}(\theta)=1+2\sum_{k=1}^{19}(1-\frac{k}{20})\cos(k\theta)\ge 0" /> の凸結合により全係数{' '}
                <MathInline tex="c_k \ge 0" /> かつ <MathInline tex="P_r(\theta)\ge 0" /> を保ちます。
              </p>
            </div>
          ) : (
            <div className="p3-control-block">
              <p className="p3-help-note">
                標準モード：<MathInline tex="c_0=3,\; c_1=4,\; c_2=1" />（比{' '}
                <MathInline tex="c_1/c_0 = 4/3 \approx 1.3333" />）。一般比可変プリセットへ切り替えると{' '}
                <MathInline tex="r \in [1.0, 1.9]" /> を操作できます。
              </p>
            </div>
          )}

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={thetaSliderId}>
              <span>
                位相 <MathInline tex="\theta \in [0, 2\pi]" />
              </span>
              <span className="p3-mono">
                {thetaDeg === 180 ? 'θ = π (180°)' : `θ = ${theta.toFixed(3)} rad (${thetaDeg}°)`}
              </span>
            </label>
            <input
              id={thetaSliderId}
              type="range"
              className="p3-slider"
              aria-label="位相 θ（0 から 2π）"
              min={0}
              max={360}
              step={1}
              value={thetaDeg}
              onChange={(e) => setThetaDeg(Number(e.target.value))}
            />
            <div className="p3-slider-scale">
              <span>0</span>
              <span>π/2</span>
              <span>π</span>
              <span>3π/2</span>
              <span>2π</span>
            </div>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={gammaSliderId}>
              <span>
                高さ <MathInline tex="\gamma \in [14, 10000]" />（対数スライダー）
              </span>
              <span className="p3-mono">γ = {gamma >= 100 ? formatInteger(gamma) : gamma.toFixed(1)}</span>
            </label>
            <input
              id={gammaSliderId}
              type="range"
              className="p3-slider"
              aria-label="高さ γ（14 から 10000、対数スケール）"
              min={0}
              max={1000}
              step={1}
              value={Math.round(
                ((log10Gamma - FIG2501_MIN_LOG10_GAMMA) /
                  (FIG2501_MAX_LOG10_GAMMA - FIG2501_MIN_LOG10_GAMMA)) *
                  1000
              )}
              onChange={(e) => {
                const frac = Number(e.target.value) / 1000;
                setLog10Gamma(
                  FIG2501_MIN_LOG10_GAMMA +
                    (FIG2501_MAX_LOG10_GAMMA - FIG2501_MIN_LOG10_GAMMA) * frac
                );
              }}
            />
            <div className="p3-btn-row" role="group" aria-label="高さ γ のプリセット">
              {[14, 100, 1000, 10_000].map((gv) => (
                <button
                  key={gv}
                  type="button"
                  className={`p3-chip-btn is-sm${Math.abs(gamma - gv) < Math.max(0.4, gv * 0.01) ? ' is-active' : ''}`}
                  aria-pressed={Math.abs(gamma - gv) < Math.max(0.4, gv * 0.01)}
                  onClick={() => setLog10Gamma(Math.log10(gv))}
                >
                  γ = {formatInteger(gv)}
                </button>
              ))}
            </div>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={betaSliderId}>
              <span>
                テスト実部 <MathInline tex="\beta \in [0.50, 0.999]" />
              </span>
              <span className="p3-mono">β = {beta.toFixed(3)}</span>
            </label>
            <input
              id={betaSliderId}
              type="range"
              className="p3-slider"
              aria-label="テスト実部 β"
              min={0.5}
              max={0.999}
              step={0.001}
              value={beta}
              onChange={(e) => setBeta(Number(e.target.value))}
            />
            <div className="p3-slider-scale">
              <span>0.500</span>
              <span>0.800</span>
              <span>0.970</span>
              <span>0.999</span>
            </div>
          </div>

          <div className="p3-control-block">
            <span className="p3-control-label">右パネル縦軸スケール</span>
            <div className="p3-segmented" role="group" aria-label="右パネル縦軸の対数・線形切替">
              <button
                type="button"
                className={`p3-segmented-btn${tScale === 'log' ? ' is-active' : ''}`}
                aria-pressed={tScale === 'log'}
                onClick={() => setTScale('log')}
              >
                対数縦軸 log₁₀(t + 2)
              </button>
              <button
                type="button"
                className={`p3-segmented-btn${tScale === 'linear' ? ' is-active' : ''}`}
                aria-pressed={tScale === 'linear'}
                onClick={() => setTScale('linear')}
              >
                線形縦軸 t ∈ [0, 10000]
              </button>
            </div>
          </div>
        </div>

        <div className="p3-card" aria-live="polite">
          <h5 className="p3-card-title">多項式値と数値模型の読み取り</h5>

          <div className="p3-subhead">
            <span>位相 θ での成分分解（比 c₁/c₀ = {activeRatio.toFixed(4)}）</span>
            <span className="p3-kind-tag is-exact">P(θ) ≥ 0</span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                定数項 <MathInline tex="c_0" /> ／ 1倍角 <MathInline tex="c_1\cos\theta" />
              </dt>
              <dd className="p3-readout-val">
                {formatSigned(polyAtTheta.c0, 3)} ／ {formatSigned(polyAtTheta.firstHarmonic, 4)}
              </dd>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                高調波{' '}
                <MathInline tex={polyMode === 'mertens' ? '\\cos 2\\theta' : '\\sum_{k=2}^{19}c_k\\cos k\\theta'} />{' '}
                ／ 持上げ <MathInline tex={polyMode === 'mertens' ? '3+\\cos 2\\theta' : 'c_0+\\text{高調波}'} />
              </dt>
              <dd className="p3-readout-val">
                {formatSigned(polyAtTheta.higherHarmonics, 4)} ／ {formatSigned(polyAtTheta.constantPlusHigher, 4)}
              </dd>
            </div>
            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">
                合成値 <MathInline tex="P(\theta)" />
              </dt>
              <dd className="p3-readout-val is-primary">{formatSigned(polyAtTheta.total, 6)}</dd>
            </div>
          </dl>

          <div className="p3-subhead">
            <span>数値模型評価（仮置き C_P = c₀、厳密判定ではない）</span>
            <span className={`p3-kind-tag ${model.isModelExcluded ? 'is-warn' : 'is-amber'}`}>
              {model.isDegenerateRatio ? '退化 (c₁ = c₀)' : model.isModelExcluded ? '模型矛盾' : '模型内未排除'}
            </span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                模型境界 <MathInline tex="\beta \le 1 - D/\log(\gamma+2)" />
              </dt>
              <dd className="p3-readout-val is-rose">{model.boundaryBeta.toFixed(6)}</dd>
              <dd className="p3-readout-sub">
                D = (√c₁ − √c₀)² / C_P = {model.dConst.toFixed(6)}、L = log(γ+2) = {model.logHeight.toFixed(4)}
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                最適な一律の評価点 <MathInline tex="\sigma_{\mathrm{unif}} = 1 + \frac{\sqrt{c_0 c_1}-c_0}{C_P L}" />
              </dt>
              <dd className="p3-readout-val is-amber">
                {model.uniformSigma === null ? '提案なし（c₁ = c₀）' : model.uniformSigma.toFixed(6)}
              </dd>
              <dd className="p3-readout-sub">
                {model.valueAtUniformSigma === null
                  ? 'c₁ = c₀ ではどの σ > 1 でも不等式が矛盾しません'
                  : `一律評価点での値 Φ(σ_unif) = ${formatSigned(model.valueAtUniformSigma, 4)}`}
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">
                {model.isDegenerateRatio ? (
                  <>
                    <MathInline tex="\sigma > 1" /> 全体の下限 <MathInline tex="\inf_{\sigma>1}\Phi(\sigma)" />
                  </>
                ) : (
                  <>
                    <MathInline tex="\sigma > 1" /> 全体の最小値{' '}
                    <MathInline tex="C_P L - \frac{(\sqrt{c_1}-\sqrt{c_0})^2}{1-\beta}" />
                  </>
                )}
              </dt>
              <dd className={`p3-readout-val ${model.isModelExcluded ? 'is-warn' : 'is-secondary'}`}>
                {formatSigned(model.infimumOverSigmaGt1, 4)}
              </dd>
              <dd className="p3-readout-sub">
                {model.argminSigmaForBeta === null
                  ? 'c₁ = c₀ のため最小値は達成されず、σ → ∞ での下限 C_P L となります（σ の提案なし）'
                  : `現在 β 専用の最小化点 σ_min(β) = ${model.argminSigmaForBeta.toFixed(6)}（一律評価点 σ_unif とは別）`}
              </dd>
            </div>
          </dl>

          <div className={`p3-insight-box ${model.isModelExcluded ? 'is-amber' : 'is-info'}`}>
            <strong>模型の解釈と限界：</strong>
            一律評価点 <MathInline tex="\sigma_{\mathrm{unif}}" /> は境界 <MathInline tex="\beta = 1 - D/L" />{' '}
            に揃えた <MathInline tex="\beta" /> 非依存の評価点であり、個別の <MathInline tex="\beta" />{' '}
            に対する <MathInline tex="\sigma > 1" /> 全体の最小値（<MathInline tex="c_1=c_0" /> 時は下限）とは区別されます。
            また、これは定数 <MathInline tex="C_P = c_0" /> を仮置きした模型であり、実際の零点の有無や厳密な排除領域を判定するものではありません。
          </div>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}

/* ============================================================================
 * 対話型図解 26.2：無条件誤差オーダーと RH / 実部上界仮定（Θ ≤ Θ₀）誤差オーダーの比較（fig-26-02）
 * ============================================================================ */

const FIG2502_DEFAULT_LOG10_X = 10;
const FIG2502_DEFAULT_THETA0 = 0.5;
const FIG2502_DEFAULT_MODE: PrimeErrorMode = 'psi_rel';

export function PrimeErrorFigure() {
  const uid = useId();
  const [log10X, setLog10X] = useState<number>(FIG2502_DEFAULT_LOG10_X);
  const [theta0, setTheta0] = useState<number>(FIG2502_DEFAULT_THETA0);
  const [mode, setMode] = useState<PrimeErrorMode>(FIG2502_DEFAULT_MODE);
  const [showClassical, setShowClassical] = useState<boolean>(true);
  const [showVK, setShowVK] = useState<boolean>(true);
  const [showRH, setShowRH] = useState<boolean>(true);
  const [showEmpirical, setShowEmpirical] = useState<boolean>(true);

  const handleReset = useCallback(() => {
    setLog10X(FIG2502_DEFAULT_LOG10_X);
    setTheta0(FIG2502_DEFAULT_THETA0);
    setMode(FIG2502_DEFAULT_MODE);
    setShowClassical(true);
    setShowVK(true);
    setShowRH(true);
    setShowEmpirical(true);
  }, []);

  const isExactRH = Math.abs(theta0 - 0.5) < 1e-6;
  // log10 X = 2 でも横軸区間が退化しないよう、log10 X ≤ 2.5 では下端を 1（x = 10）へ拡張する
  const minLog10X = log10X <= 2.5 ? 1 : 2;

  const atX = useMemo(() => evalErrorOrdersLog10(log10X, theta0, mode), [log10X, theta0, mode]);

  // 実測点（x ≤ min(X, 10^6)）：誤差 0 の対数評価は回避
  const empiricalData = useMemo(() => {
    if (!showEmpirical) {
      return { samples: [] as ReturnType<typeof sampleEmpiricalErrors>['samples'], skippedZeroCount: 0 };
    }
    return sampleEmpiricalErrors(minLog10X, log10X, mode, 38);
  }, [showEmpirical, minLog10X, log10X, mode]);

  // x = X 自体が 10^6 以下なら、その点（非整数時は四捨五入した整数 x）での実測誤差も計算
  const empiricalAtX = useMemo(() => {
    if (log10X > 6 + 1e-9) return null;
    const rawX = Math.pow(10, log10X);
    const xInt = clamp(Math.round(rawX), 10, MAX_SIEVE_X);
    const isRounded = Math.abs(rawX - xInt) > 1e-6;
    const val =
      mode === 'psi_rel'
        ? Math.abs(chebyshevPsi(xInt) - xInt) / xInt
        : Math.abs(primePi(xInt) - liPrincipalValue(xInt));
    return { xInt, isRounded, val };
  }, [log10X, mode]);

  // 左パネル：誤差オーダーの対数グラフ
  const leftPlot = useMemo(() => {
    const steps = 180;
    const classicalPts: Array<readonly [number, number]> = [];
    const vkPts: Array<readonly [number, number]> = [];
    const quasiPts: Array<readonly [number, number]> = [];
    const rhPts: Array<readonly [number, number]> = [];

    let yLo = Number.POSITIVE_INFINITY;
    let yHi = Number.NEGATIVE_INFINITY;
    const trackY = (y: number) => {
      if (Number.isFinite(y)) {
        if (y < yLo) yLo = y;
        if (y > yHi) yHi = y;
      }
    };

    for (let i = 0; i <= steps; i += 1) {
      const u = minLog10X + ((log10X - minLog10X) * i) / steps;
      const vals = evalErrorOrdersLog10(u, theta0, mode);
      classicalPts.push([u, vals.classical]);
      vkPts.push([u, vals.vk]);
      quasiPts.push([u, vals.quasiRH]);
      rhPts.push([u, vals.rh]);

      if (showClassical) trackY(vals.classical);
      if (showVK) trackY(vals.vk);
      if (!isExactRH || !showRH) trackY(vals.quasiRH);
      if (showRH) trackY(vals.rh);
    }

    for (const s of empiricalData.samples) {
      trackY(s.log10Value);
    }

    if (!Number.isFinite(yLo) || !Number.isFinite(yHi)) {
      yLo = mode === 'psi_rel' ? -6 : 0;
      yHi = mode === 'psi_rel' ? 1 : 10;
    }

    const span = Math.max(2, yHi - yLo);
    const yMin = Math.floor(yLo - span * 0.08);
    const yMax = Math.ceil(yHi + span * 0.1);
    const yTickStep = Math.max(1, Math.ceil((yMax - yMin) / 5));
    const yTicks: number[] = [];
    for (let y = yMin; y <= yMax; y += yTickStep) {
      yTicks.push(y);
    }
    if (yTicks.length === 0 || yTicks[yTicks.length - 1] < yMax - yTickStep * 0.4) {
      yTicks.push(yMax);
    }

    // X 軸目盛り（重なり回避・log10 X = 2 でも退化なし）
    let xTicks: number[];
    if (log10X <= 2.5) {
      xTicks = [1, 1.5, 2];
      if (log10X > 2.01) xTicks.push(log10X);
    } else if (log10X <= 6) {
      xTicks = [];
      for (let u = 2; u <= Math.floor(log10X); u += 1) xTicks.push(u);
      if (log10X - Math.floor(log10X) > 0.2) xTicks.push(log10X);
    } else if (log10X <= 12) {
      xTicks = [];
      for (let u = 2; u <= Math.floor(log10X); u += 2) xTicks.push(u);
      if (xTicks[xTicks.length - 1] < log10X - 0.5) xTicks.push(log10X);
    } else {
      xTicks = [];
      for (let u = 2; u <= Math.floor(log10X); u += 4) xTicks.push(u);
      if (xTicks[xTicks.length - 1] < log10X - 1) xTicks.push(log10X);
    }

    const xPad = Math.max(0.08, (log10X - minLog10X) * 0.03);
    const xDomain: readonly [number, number] = [minLog10X, log10X + xPad];

    const series: PlotSeries[] = [];
    const markers: PlotMarker[] = [];

    if (showClassical) {
      series.push({ id: 'err-cl', points: classicalPts, color: 'rose', strokeWidth: 2.0 });
      markers.push({ id: 'm-cl', x: log10X, y: atX.classical, color: 'rose', kind: 'dot', radius: 3.7 });
    }
    if (showVK) {
      series.push({ id: 'err-vk', points: vkPts, color: 'amber', strokeWidth: 1.9, dash: '5 3' });
      markers.push({ id: 'm-vk', x: log10X, y: atX.vk, color: 'amber', kind: 'diamond', radius: 3.5 });
    }
    // Θ₀ = 0.50（RH：Θ ≤ 1/2）かつ RH 表示オンのときは重複描画を避けて 1 本の曲線に統合する
    if (showRH) {
      series.push({ id: 'err-rh', points: rhPts, color: 'secondary', strokeWidth: 2.2 });
      markers.push({ id: 'm-rh', x: log10X, y: atX.rh, color: 'secondary', kind: 'dot', radius: 4.0 });
    }
    if (!isExactRH || !showRH) {
      series.push({
        id: 'err-quasi',
        points: quasiPts,
        color: 'violet',
        strokeWidth: 2.1,
        dash: showRH ? '6 3' : undefined
      });
      markers.push({ id: 'm-quasi', x: log10X, y: atX.quasiRH, color: 'violet', kind: 'ring', radius: 4.1 });
    }

    for (const s of empiricalData.samples) {
      markers.push({
        id: `emp-${s.x}`,
        x: s.log10X,
        y: s.log10Value,
        color: 'primary',
        kind: 'dot',
        radius: 2.5
      });
    }

    const vLines: PlotGuideLine[] = [
      { id: 'v-cap-x', value: log10X, color: 'muted', dash: '3 3', strokeWidth: 1.1, opacity: 0.7 }
    ];

    return { xDomain, xTicks, yDomain: [yMin, yMax] as readonly [number, number], yTicks, series, markers, vLines };
  }, [minLog10X, log10X, theta0, mode, showClassical, showVK, showRH, isExactRH, atX, empiricalData.samples]);

  // 右パネル：臨界帯 0 ≤ σ ≤ 1 と仮定上界 Θ₀（Θ ≤ Θ₀）・古典的無零点境界（模式図）
  const rightPlot = useMemo(() => {
    const boundaryPts: Array<readonly [number, number]> = [];
    const steps = 180;
    const yLo = Math.log10(2);
    const yHi = Math.log10(10_002);

    for (let i = 0; i <= steps; i += 1) {
      const y = yLo + ((yHi - yLo) * i) / steps;
      const t = Math.max(0, Math.pow(10, y) - 2);
      const sigma = 1 - SCHEMATIC_ZERO_FREE_C0 / Math.log(t + 2);
      boundaryPts.push([sigma, y]);
    }

    const bands: PlotBand[] = [
      {
        id: 'assumed-zf-strip',
        x0: theta0,
        x1: 1.0,
        color: isExactRH ? 'secondary' : 'violet'
      }
    ];

    const vLines: PlotGuideLine[] = [
      { id: 'cs-0', value: 0, color: 'muted', dash: '3 3', strokeWidth: 1.0 },
      {
        id: 'cs-half',
        value: 0.5,
        color: 'secondary',
        dash: '5 3',
        strokeWidth: 1.5,
        label: isExactRH ? 'Θ₀ = 0.50' : '0.5'
      },
      {
        id: 'cs-one',
        value: 1.0,
        color: 'primary',
        dash: 'none',
        strokeWidth: 1.4
      }
    ];

    if (!isExactRH) {
      vLines.push({
        id: 'cs-theta',
        value: theta0,
        color: 'violet',
        dash: 'none',
        strokeWidth: 2.0,
        label: theta0 >= 0.6 && theta0 <= 0.92 ? 'Θ₀' : undefined
      });
    }

    const series: PlotSeries[] = [
      { id: 'schematic-classical-zf', points: boundaryPts, color: 'rose', strokeWidth: 2.1 }
    ];

    return {
      xDomain: [-0.04, 1.06] as readonly [number, number],
      xTicks: [0, 0.25, 0.5, 0.75, 1],
      yDomain: [yLo, yHi + 0.14] as readonly [number, number],
      yTicks: LOG_HEIGHT_Y_TICKS,
      bands,
      vLines,
      series
    };
  }, [theta0, isExactRH]);

  const leftLegend: LegendItem[] = [
    ...(showClassical
      ? [
          {
            id: 'l2-cl',
            kind: 'line' as const,
            color: 'rose' as const,
            label:
              mode === 'psi_rel' ? (
                <>
                  無条件・古典 <MathInline tex="\exp(-c\sqrt{\log x})" />
                </>
              ) : (
                <>
                  無条件・古典 <MathInline tex="x\exp(-c\sqrt{\log x})" />
                </>
              )
          }
        ]
      : []),
    ...(showVK
      ? [
          {
            id: 'l2-vk',
            kind: 'dashed' as const,
            color: 'amber' as const,
            label:
              mode === 'psi_rel' ? (
                <>
                  無条件・VK <MathInline tex="\exp(-c'(\log x)^{3/5}(\log\log x)^{-1/5})" />
                </>
              ) : (
                <>
                  無条件・VK <MathInline tex="x\exp(-c'(\log x)^{3/5}(\log\log x)^{-1/5})" />
                </>
              )
          }
        ]
      : []),
    ...(showRH
      ? [
          {
            id: 'l2-rh',
            kind: 'line' as const,
            color: 'secondary' as const,
            label:
              mode === 'psi_rel' ? (
                <>
                  条件付き RH{isExactRH ? '（Θ₀=0.50 と一致）' : ''} <MathInline tex="x^{-1/2}(\log x)^2" />
                </>
              ) : (
                <>
                  条件付き RH{isExactRH ? '（Θ₀=0.50 と一致）' : ''} <MathInline tex="x^{1/2}\log x" />
                </>
              )
          }
        ]
      : []),
    ...(!isExactRH || !showRH
      ? [
          {
            id: 'l2-qrh',
            kind: showRH ? ('dashed' as const) : ('line' as const),
            color: 'violet' as const,
            label:
              mode === 'psi_rel' ? (
                <>
                  実部の上界を仮定 (<MathInline tex={`\\Theta\\le\\Theta_0=${theta0.toFixed(2)}`} />){' '}
                  <MathInline tex="x^{\Theta_0-1}(\log x)^2" />
                </>
              ) : (
                <>
                  実部の上界を仮定 (<MathInline tex={`\\Theta\\le\\Theta_0=${theta0.toFixed(2)}`} />){' '}
                  <MathInline tex="x^{\Theta_0}\log x" />
                </>
              )
          }
        ]
      : []),
    ...(showEmpirical
      ? [
          {
            id: 'l2-emp',
            kind: 'dot' as const,
            color: 'primary' as const,
            label:
              mode === 'psi_rel' ? (
                <>
                  実測点 <MathInline tex="|\psi(x)-x|/x" />（<MathInline tex="x\le 10^6" />）
                </>
              ) : (
                <>
                  実測点 <MathInline tex="|\pi(x)-\operatorname{li}(x)|" />（<MathInline tex="x\le 10^6" />）
                </>
              )
          }
        ]
      : [])
  ];

  const rightLegend: LegendItem[] = [
    {
      id: 'r2-cl',
      kind: 'line',
      color: 'rose',
      label: <MathInline tex="1 - c_0/\log(t+2)\;(\text{古典境界の模式図})" />
    },
    {
      id: 'r2-strip',
      kind: 'band',
      color: isExactRH ? 'secondary' : 'violet',
      label: (
        <>
          仮定する無零点帯 <MathInline tex={`\\sigma > \\Theta_0 = ${theta0.toFixed(2)}`} />（
          <MathInline tex="\Theta\le\Theta_0" />）
        </>
      )
    },
    {
      id: 'r2-half',
      kind: 'dashed',
      color: 'secondary',
      label: <MathInline tex="\sigma = 1/2\;(\text{RH})" />
    }
  ];

  const logXSliderId = `${uid}-f2502-logx`;
  const theta0SliderId = `${uid}-f2502-theta`;
  const clToggleId = `${uid}-f2502-cl`;
  const vkToggleId = `${uid}-f2502-vk`;
  const rhToggleId = `${uid}-f2502-rh`;
  const empToggleId = `${uid}-f2502-emp`;

  const deltaClVsRh = atX.classical - atX.rh;
  const deltaQuasiVsRh = atX.quasiRH - atX.rh;
  const xDisplayStr =
    Math.abs(log10X - Math.round(log10X)) < 1e-6
      ? `10${toSuperscript(Math.round(log10X))}`
      : `10^${log10X.toFixed(1)}`;

  return (
    <PartThreeFigure
      ariaLabel="対話型図解 26.2：無条件誤差オーダーとリーマン予想・実部の上界を仮定した誤差オーダー（Θ ≤ Θ₀）の比較"
      title="対話型図解 26.2：無条件の誤差オーダーとリーマン予想（RH）誤差オーダーの比較"
      subtitle={
        <>
          無条件の素数定理（古典・ヴィノグラードフ＝コロボフ型）と、非自明零点の実部の上限{' '}
          <MathInline tex="\Theta = \sup_\rho \operatorname{Re}\rho" />（定義 17.3 の固定値）に対し任意の固定実数{' '}
          <MathInline tex="\Theta_0 \in [1/2, 1)" /> で実部の上界 <MathInline tex="\Theta \le \Theta_0" />{' '}
          を仮定した条件付き評価（RH は <MathInline tex="\Theta_0 = 1/2" />、定理 26.3 フォン・コッホの対応）の漸近オーダー{' '}
          <MathInline tex="O(\cdot)" /> を、定数例{' '}
          <MathInline tex={`c=${ERROR_EXAMPLE_C_CLASSICAL.toFixed(2)},\\; c'=${ERROR_EXAMPLE_C_VK.toFixed(2)}`} />{' '}
          による数値例として対数スケールで比較します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">表示対象と状態（定数例によるオーダー比較）</span>
            <div className="p3-toolbar-actions">
              <span className={`p3-status-pill ${isExactRH ? 'is-ok' : 'is-info'}`}>
                {isExactRH
                  ? '現在 仮定 Θ ≤ Θ₀ = 0.50（RH と一致）'
                  : `現在 実部の上界を仮定：Θ ≤ Θ₀ = ${theta0.toFixed(2)}`}
              </span>
              <button type="button" className="p3-chip-btn is-reset" onClick={handleReset}>
                初期値へ戻す
              </button>
            </div>
          </div>
          <div className="p3-segmented" role="group" aria-label="表示対象切替">
            <button
              type="button"
              className={`p3-segmented-btn${mode === 'psi_rel' ? ' is-active' : ''}`}
              aria-pressed={mode === 'psi_rel'}
              onClick={() => setMode('psi_rel')}
            >
              相対誤差 |ψ(x) − x| / x（対数縦軸）
            </button>
            <button
              type="button"
              className={`p3-segmented-btn${mode === 'pi_abs' ? ' is-active' : ''}`}
              aria-pressed={mode === 'pi_abs'}
              onClick={() => setMode('pi_abs')}
            >
              絶対誤差 |π(x) − li(x)|（対数縦軸）
            </button>
          </div>
        </div>
      }
      questions={[
        <>
          <MathInline tex="\log_{10} X" /> を <MathInline tex="6 \to 10 \to 18" /> と伸ばし、無条件曲線（
          <MathInline tex="\psi" /> の相対誤差では緩やかに減少、<MathInline tex="\pi" /> の絶対誤差では{' '}
          <MathInline tex="x" /> を掛けるため増加）と RH 曲線（<MathInline tex="\log x" />{' '}
          因子もかかるため厳密な直線ではなく、両対数グラフでの漸近的な傾きが{' '}
          <MathInline tex="-1/2" /> または <MathInline tex="+1/2" /> の曲線）のあいだに何桁の開きが生じるか確認しましょう。
        </>,
        <>
          仮定上界 <MathInline tex="\Theta_0" /> スライダー（<MathInline tex="\Theta \le \Theta_0" />）を{' '}
          <MathInline tex="0.50" /> から <MathInline tex="0.95" />{' '}
          へ動かし、右パネルの無零点帯の縮小と左パネルの誤差曲線の漸近的な傾き変化（
          <MathInline tex="x^{\Theta_0-1}(\log x)^2" /> / <MathInline tex="x^{\Theta_0}\log x" />）が連動する様子を観察しましょう。
        </>,
        <>
          <MathInline tex="x \le 10^6" /> の実測点（青ドット）を重ね描きし、有限範囲の実測誤差がどの水準に落ちているかを確かめましょう。
        </>
      ]}
      disclaimer={
        <>
          <strong>数値例に関する注意・証明との区別：</strong>
          本図解の各曲線は漸近記法 <MathInline tex="O(\cdot)" /> の形を例示定数{' '}
          <MathInline tex={`c=${ERROR_EXAMPLE_C_CLASSICAL.toFixed(2)},\\; c'=${ERROR_EXAMPLE_C_VK.toFixed(2)}`} />{' '}
          および比例定数 1 で比較した<strong>数値例</strong>であり、厳密に証明された実際の上界（explicit upper bound）ではありません。右パネルの{' '}
          <MathInline tex="1 - c_0/\log(t+2)" /> も形状を示す模式図です。本図解は素数定理・定理 26.3・リーマン予想の証明を代替しません。
        </>
      }
    >
      {/* 上段グラフ（左右 1:1） */}
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={
            mode === 'psi_rel' ? (
              <>
                相対誤差オーダー数値例：<MathInline tex="|\psi(x)-x|/x" />
              </>
            ) : (
              <>
                絶対誤差オーダー数値例：<MathInline tex="|\pi(x)-\operatorname{li}(x)|" />
              </>
            )
          }
          note={
            log10X <= 2.5
              ? 'log₁₀ X = 2 近傍は x ∈ [10, X] で非退化表示'
              : showEmpirical && log10X > 6
                ? '実測点は x ≤ 10⁶ のみ描画'
                : `定数例 c = ${ERROR_EXAMPLE_C_CLASSICAL.toFixed(2)}, c' = ${ERROR_EXAMPLE_C_VK.toFixed(2)}`
          }
          legend={leftLegend}
        >
          <CartesianPlot
            ariaLabel={`誤差オーダー数値例の対数グラフ（${mode === 'psi_rel' ? '相対誤差 |ψ(x)-x|/x' : '絶対誤差 |π(x)-li(x)|'}、比較上限 X = ${xDisplayStr}、仮定上界 Θ₀ = ${theta0.toFixed(2)}、Θ ≤ Θ₀）。`}
            xDomain={leftPlot.xDomain}
            yDomain={leftPlot.yDomain}
            xTicks={leftPlot.xTicks}
            yTicks={leftPlot.yTicks}
            formatXTick={formatPow10Tick}
            formatYTick={formatPow10Tick}
            xLabel="x（常用対数スケール）"
            yLabel={mode === 'psi_rel' ? '相対誤差（対数目盛り）' : '絶対誤差（対数目盛り）'}
            series={leftPlot.series}
            vLines={leftPlot.vLines}
            markers={leftPlot.markers}
          />
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={
            <>
              仮定上界 <MathInline tex="\Theta_0" />（<MathInline tex="\Theta \le \Theta_0" />）と誤差指数の対応マップ
            </>
          }
          note="臨界帯 0 ≤ σ ≤ 1（Θ = sup Re ρ に対する仮定上界 Θ₀、古典境界は模式図）"
          legend={rightLegend}
        >
          <CartesianPlot
            ariaLabel={`臨界帯 0 ≤ σ ≤ 1 における仮定上界 σ = Θ₀ = ${theta0.toFixed(2)}（Θ ≤ Θ₀）と古典的無零点境界模式図 1 - c0/log(t+2) の対応マップ。`}
            xDomain={rightPlot.xDomain}
            yDomain={rightPlot.yDomain}
            xTicks={rightPlot.xTicks}
            yTicks={rightPlot.yTicks}
            formatYTick={formatLogHeightTick}
            xLabel="実部 σ（臨界帯 0 ≤ σ ≤ 1）"
            yLabel="虚部 t（log₁₀(t+2) 目盛り）"
            bands={rightPlot.bands}
            vLines={rightPlot.vLines}
            series={rightPlot.series}
          />
        </PartThreePlotCard>
      </PartThreeColumns>

      {/* 下段：操作パネル & 数値読み取り（上段と同一 1:1・gap 14px） */}
      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作コントロール</h5>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={logXSliderId}>
              <span>
                比較上限スケール <MathInline tex="\log_{10} X \in [2, 18]" />
              </span>
              <span className="p3-mono">X = {xDisplayStr}</span>
            </label>
            <input
              id={logXSliderId}
              type="range"
              className="p3-slider"
              aria-label="比較上限スケール log10 X（2 から 18）"
              min={2}
              max={18}
              step={0.5}
              value={log10X}
              onChange={(e) => setLog10X(Number(e.target.value))}
            />
            <div className="p3-btn-row" role="group" aria-label="比較上限スケールプリセット">
              {[2, 6, 10, 14, 18].map((lv) => (
                <button
                  key={lv}
                  type="button"
                  className={`p3-chip-btn is-sm${Math.abs(log10X - lv) < 1e-6 ? ' is-active' : ''}`}
                  aria-pressed={Math.abs(log10X - lv) < 1e-6}
                  onClick={() => setLog10X(lv)}
                >
                  10{toSuperscript(lv)}
                </button>
              ))}
            </div>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={theta0SliderId}>
              <span>
                実部の上界仮定 <MathInline tex="\Theta \le \Theta_0" />（<MathInline tex="\Theta_0 \in [0.50, 0.95]" />）
              </span>
              <span className="p3-mono">
                Θ₀ = {theta0.toFixed(2)}
                {isExactRH ? ' (RH)' : ''}
              </span>
            </label>
            <input
              id={theta0SliderId}
              type="range"
              className="p3-slider"
              aria-label="実部の上界仮定 Θ₀（Θ ≤ Θ₀、0.50 から 0.95）"
              min={0.5}
              max={0.95}
              step={0.01}
              value={theta0}
              onChange={(e) => setTheta0(Number(e.target.value))}
            />
            <div className="p3-btn-row" role="group" aria-label="実部の上界仮定 Θ₀ のプリセット">
              {[0.5, 0.6, 0.75, 0.9].map((tv) => (
                <button
                  key={tv}
                  type="button"
                  className={`p3-chip-btn is-sm${Math.abs(theta0 - tv) < 1e-6 ? ' is-active' : ''}`}
                  aria-pressed={Math.abs(theta0 - tv) < 1e-6}
                  onClick={() => setTheta0(tv)}
                >
                  {tv === 0.5 ? '0.50 (RH)' : tv.toFixed(2)}
                </button>
              ))}
            </div>
          </div>

          <div className="p3-control-block">
            <span className="p3-control-label">参照曲線・実測点の表示</span>
            <div className="p3-btn-row">
              <label className={`p3-toggle-label${showClassical ? ' is-checked' : ''}`} htmlFor={clToggleId}>
                <input
                  id={clToggleId}
                  type="checkbox"
                  className="p3-toggle-input"
                  checked={showClassical}
                  onChange={(e) => setShowClassical(e.target.checked)}
                />
                <span>無条件（アダマール＝ド・ラ・ヴァレ・プーサン）</span>
              </label>

              <label className={`p3-toggle-label${showVK ? ' is-checked' : ''}`} htmlFor={vkToggleId}>
                <input
                  id={vkToggleId}
                  type="checkbox"
                  className="p3-toggle-input"
                  checked={showVK}
                  onChange={(e) => setShowVK(e.target.checked)}
                />
                <span>無条件（ヴィノグラードフ＝コロボフ型）</span>
              </label>

              <label className={`p3-toggle-label${showRH ? ' is-checked' : ''}`} htmlFor={rhToggleId}>
                <input
                  id={rhToggleId}
                  type="checkbox"
                  className="p3-toggle-input"
                  checked={showRH}
                  onChange={(e) => setShowRH(e.target.checked)}
                />
                <span>条件付き（RH：Θ₀ = 0.50）</span>
              </label>

              <label className={`p3-toggle-label${showEmpirical ? ' is-checked' : ''}`} htmlFor={empToggleId}>
                <input
                  id={empToggleId}
                  type="checkbox"
                  className="p3-toggle-input"
                  checked={showEmpirical}
                  onChange={(e) => setShowEmpirical(e.target.checked)}
                />
                <span>実測点（x ≤ 10⁶）</span>
              </label>
            </div>
            {empiricalData.skippedZeroCount > 0 ? (
              <p className="p3-help-note">
                誤差が 0 に一致した標本点 {empiricalData.skippedZeroCount} 件は対数プロットから除外しています。
              </p>
            ) : null}
          </div>
        </div>

        <div className="p3-card" aria-live="polite">
          <h5 className="p3-card-title">x = {xDisplayStr} における漸近オーダー数値例比較</h5>

          <div className="p3-subhead">
            <span>{mode === 'psi_rel' ? '相対誤差オーダー（|ψ(x)−x|/x 型）' : '絶対誤差オーダー（|π(x)−li(x)| 型）'}</span>
            <span className="p3-kind-tag is-amber">O(·) の数値例</span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                無条件・古典（例 <MathInline tex={`c=${ERROR_EXAMPLE_C_CLASSICAL.toFixed(2)}`} />）
              </dt>
              <dd className="p3-readout-val is-rose">{formatLog10Magnitude(atX.classical, 2)}</dd>
              <dd className="p3-readout-sub">log₁₀ = {formatSigned(atX.classical, 3)}</dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                無条件・VK（例 <MathInline tex={`c'=${ERROR_EXAMPLE_C_VK.toFixed(2)}`} />）
              </dt>
              <dd className="p3-readout-val is-amber">{formatLog10Magnitude(atX.vk, 2)}</dd>
              <dd className="p3-readout-sub">log₁₀ = {formatSigned(atX.vk, 3)}</dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                条件付き・実部の上界を仮定（<MathInline tex={`\\Theta\\le\\Theta_0=${theta0.toFixed(2)}`} />）
              </dt>
              <dd className="p3-readout-val">{formatLog10Magnitude(atX.quasiRH, 2)}</dd>
              <dd className="p3-readout-sub">
                {isExactRH
                  ? 'Θ₀ = 0.50 のため RH 数値例と一致'
                  : `RH に対する倍率：${formatLog10Magnitude(deltaQuasiVsRh, 2)}（+${deltaQuasiVsRh.toFixed(2)} 桁）`}
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">条件付き・RH（Θ₀ = 0.50）</dt>
              <dd className="p3-readout-val is-secondary">{formatLog10Magnitude(atX.rh, 2)}</dd>
              <dd className="p3-readout-sub">
                無条件（古典）/ RH 比：{formatLog10Magnitude(deltaClVsRh, 2)}（桁差 {formatSigned(deltaClVsRh, 2)}）
              </dd>
            </div>

            {empiricalAtX !== null ? (
              <div className="p3-readout-row">
                <dt className="p3-readout-key">
                  {empiricalAtX.isRounded
                    ? `実測誤差（X を四捨五入した x = ${formatInteger(empiricalAtX.xInt)}）`
                    : `実測誤差（x = ${formatInteger(empiricalAtX.xInt)}）`}
                </dt>
                <dd className="p3-readout-val is-primary">
                  {empiricalAtX.val <= 1e-15 ? '0（対数表示外）' : formatScientific(empiricalAtX.val, 3)}
                </dd>
                <dd className="p3-readout-sub">
                  {mode === 'psi_rel' ? '|ψ(x) − x| / x の実測値' : '|π(x) − li(x)| の実測値（主値 li）'}
                  {empiricalAtX.isRounded ? `（上限 X = ${xDisplayStr} を四捨五入）` : ''}
                </dd>
              </div>
            ) : null}
          </dl>

          <div className="p3-insight-box is-info">
            <strong>指数対応（定理 26.3 の直感）：</strong>
            非自明零点の実部の上限 <MathInline tex="\Theta = \sup_\rho \operatorname{Re}\rho" />（定義 17.3 の固定値）に対し、任意の固定実数による仮定{' '}
            <MathInline tex={`\\Theta \\le \\Theta_0 = ${theta0.toFixed(2)}`} /> を置くと、
            {mode === 'psi_rel' ? (
              <>
                相対誤差オーダーは <MathInline tex={`x^{${(theta0 - 1).toFixed(2)}}(\\log x)^2`} />
              </>
            ) : (
              <>
                絶対誤差オーダーは <MathInline tex={`x^{${theta0.toFixed(2)}}\\log x`} />
              </>
            )}{' '}
            の形で変化します。ここでは比例定数・指数定数 <MathInline tex="c, c'" />{' '}
            を仮に置いたオーダー比較のみを行っており、実際の上界値そのものではありません。
          </div>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
