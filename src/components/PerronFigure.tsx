import { useId, useMemo, useState } from 'react';
import { MathInline } from './Math';
import {
  CartesianPlot,
  PartThreeColumns,
  PartThreeFigure,
  PartThreePlotCard,
  formatAxisTick,
  formatScientific,
  toSuperscript,
  type LegendItem,
  type PlotGuideLine,
  type PlotMarker,
  type PlotSeries
} from './PartThreePlot';
import {
  PERRON_BOUND_N,
  PERRON_T_MAX,
  PERRON_T_MIN,
  PERRON_T_STEP,
  SHARED_CHEBYSHEV_TABLE,
  buildPerronConvergenceSeries,
  buildPerronQuadratureTable,
  buildPsiStaircasePoints,
  evaluatePerronOnLogGrid,
  evaluatePerronTheoremBound,
  evaluatePsiMid,
  getPrimePowersInRange,
  safeLog10
} from './mellinPerronMath';

type ViewPreset = 'wide' | 'zoom13';
type ProbeXOption = 12.5 | 13 | 13.02;
type RightAxisScale = 'linear' | 'log';

const INITIAL_T = 35;
const INITIAL_C = 1.3;
const C_MIN = 1.05;
const C_MAX = 2.5;
const C_STEP = 0.05;
const LEFT_GRID_POINTS = 1200;
const RIGHT_LOG_MIN = -4;
const RIGHT_LOG_MAX = 1.2;
const WIDE_RANGE: readonly [number, number] = [1.5, 16.4];
const ZOOM13_RANGE: readonly [number, number] = [11.5, 14.5];

/** x = 13.02 の振動尺度 1/|log(13.02/13)| ≈ 650.5（定理 26.1(1) の min 切替は 1/(π|log(13.02/13)|) ≈ 207） */
const SCALE_1302 = 1 / Math.abs(Math.log(13.02 / 13));

const PROBE_OPTIONS: readonly { readonly x: ProbeXOption; readonly label: string; readonly role: string }[] = [
  { x: 12.5, label: 'x = 12.5', role: '連続・半整数点' },
  { x: 13, label: 'x = 13.0', role: '素数跳び点（中点収束）' },
  { x: 13.02, label: 'x = 13.02', role: '跳び直近点（上界が緩い）' }
];

function formatLogPowerTick(v: number): string {
  const rounded = Math.round(v);
  if (Math.abs(v - rounded) > 1e-6) return '';
  return `10${toSuperscript(rounded)}`;
}

function buildNiceLinearAxis(rawMax: number): { domain: readonly [number, number]; ticks: number[] } {
  const target = Math.max(0.4, rawMax);
  const roughStep = target / 4;
  const mag = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const norm = roughStep / mag;
  let step = mag;
  if (norm > 5) step = 10 * mag;
  else if (norm > 2) step = 5 * mag;
  else if (norm > 1) step = 2 * mag;

  const top = Math.ceil(target / step) * step;
  const ticks: number[] = [];
  const count = Math.round(top / step);
  for (let i = 0; i <= count; i += 1) {
    ticks.push(Math.round(i * step * 1e6) / 1e6);
  }
  return { domain: [0, top], ticks };
}

function buildSpanTicks(yMin: number, yMax: number, targetCount: number): number[] {
  const span = Math.max(1e-6, yMax - yMin);
  const rough = span / targetCount;
  const mag = Math.pow(10, Math.floor(Math.log10(rough)));
  const norm = rough / mag;
  let step = mag;
  if (norm > 5) step = 10 * mag;
  else if (norm > 2.5) step = 5 * mag;
  else if (norm > 1.2) step = 2 * mag;

  const first = Math.ceil(yMin / step) * step;
  const ticks: number[] = [];
  for (let v = first; v <= yMax + step * 1e-6; v += step) {
    ticks.push(Math.round(v * 1e6) / 1e6);
  }
  return ticks;
}

export function PerronFigure() {
  const uid = useId();
  const [heightT, setHeightT] = useState<number>(INITIAL_T);
  const [abscissaC, setAbscissaC] = useState<number>(INITIAL_C);
  const [viewPreset, setViewPreset] = useState<ViewPreset>('wide');
  const [probeX, setProbeX] = useState<ProbeXOption>(13);
  const [showStaircase, setShowStaircase] = useState<boolean>(true);
  const [showBound, setShowBound] = useState<boolean>(false);
  const [rightScale, setRightScale] = useState<RightAxisScale>('linear');

  // c ごとに求積節点と重み付き複素係数を前計算して再利用
  const quadTable = useMemo(() => buildPerronQuadratureTable(abscissaC), [abscissaC]);

  // 右パネル（T = 5..250 の 5 刻み累積和を c ごとに 1 回計算して再利用）
  const convergence = useMemo(() => {
    return {
      x125: buildPerronConvergenceSeries(quadTable, 12.5, SHARED_CHEBYSHEV_TABLE),
      x13: buildPerronConvergenceSeries(quadTable, 13, SHARED_CHEBYSHEV_TABLE),
      x1302: buildPerronConvergenceSeries(quadTable, 13.02, SHARED_CHEBYSHEV_TABLE)
    };
  }, [quadTable]);

  // 左パネルの表示域（wide では x = 16 の跳びと中点が枠端で欠けないよう 16.4 まで確保）
  const leftRange = viewPreset === 'wide' ? WIDE_RANGE : ZOOM13_RANGE;

  // 左パネル：対数等間隔 1200 点で P_T(x) を直接数値求積
  const leftPerronGrid = useMemo(
    () => evaluatePerronOnLogGrid(quadTable, leftRange[0], leftRange[1], LEFT_GRID_POINTS, heightT),
    [quadTable, leftRange, heightT]
  );

  const currentTIdx = Math.max(
    0,
    Math.min(convergence.x13.tValues.length - 1, Math.round(heightT / PERRON_T_STEP) - 1)
  );
  const activeProbeSeries =
    probeX === 12.5 ? convergence.x125 : probeX === 13 ? convergence.x13 : convergence.x1302;
  const currentProbePVal = activeProbeSeries.pValues[currentTIdx];

  // 左パネルの構築
  const leftPlot = useMemo(() => {
    const [xMin, xMax] = leftRange;
    const staircasePts = buildPsiStaircasePoints(xMin, xMax, SHARED_CHEBYSHEV_TABLE);
    const perronPts: Array<readonly [number, number]> = [];
    let pMin = Number.POSITIVE_INFINITY;
    let pMax = Number.NEGATIVE_INFINITY;

    for (let i = 0; i < leftPerronGrid.xs.length; i += 1) {
      const xv = leftPerronGrid.xs[i];
      const yv = leftPerronGrid.ys[i];
      perronPts.push([xv, yv]);
      if (yv < pMin) pMin = yv;
      if (yv > pMax) pMax = yv;
    }

    // 主曲線（ψ₀ と P_T）だけで縦軸範囲を決定し、上界トグルで主曲線が潰れないようにする
    let yMin: number;
    let yMax: number;
    if (viewPreset === 'wide') {
      yMin = Math.floor(Math.min(-0.8, pMin - 0.5));
      yMax = Math.ceil(Math.max(14.5, pMax + 0.7));
    } else {
      yMin = Math.floor(Math.min(9.6, pMin - 0.35) * 2) / 2;
      yMax = Math.ceil(Math.max(13.6, pMax + 0.35) * 2) / 2;
    }

    const series: PlotSeries[] = [];
    let envelopeClipped = false;

    if (showBound) {
      const upperPts: Array<readonly [number, number]> = [];
      const lowerPts: Array<readonly [number, number]> = [];
      const envSamples = 240;
      for (let i = 0; i <= envSamples; i += 1) {
        const xv = xMin + ((xMax - xMin) * i) / envSamples;
        const base = evaluatePsiMid(xv, SHARED_CHEBYSHEV_TABLE);
        const bound = evaluatePerronTheoremBound(
          xv,
          abscissaC,
          heightT,
          SHARED_CHEBYSHEV_TABLE,
          PERRON_BOUND_N
        ).total;
        const hi = base + bound;
        const lo = base - bound;
        if (hi > yMax || lo < yMin) envelopeClipped = true;
        upperPts.push([xv, hi]);
        lowerPts.push([xv, lo]);
      }
      series.push(
        {
          id: 'bound-upper',
          points: upperPts,
          color: 'amber',
          strokeWidth: 1.35,
          dash: '4 3',
          opacity: 0.85
        },
        {
          id: 'bound-lower',
          points: lowerPts,
          color: 'amber',
          strokeWidth: 1.35,
          dash: '4 3',
          opacity: 0.85
        }
      );
    }

    if (showStaircase) {
      series.push({
        id: 'psi0-staircase',
        points: staircasePts,
        color: 'muted',
        strokeWidth: 1.75
      });
    }

    series.push({
      id: 'perron-pt',
      points: perronPts,
      color: 'primary',
      strokeWidth: 2.15
    });

    const markers: PlotMarker[] = [];
    if (showStaircase) {
      const primePowers = getPrimePowersInRange(xMin, xMax, SHARED_CHEBYSHEV_TABLE);
      for (const entry of primePowers) {
        markers.push({
          id: `jump-${entry.n}`,
          x: entry.n,
          y: entry.psiMid,
          color: 'rose',
          kind: 'dot',
          radius: viewPreset === 'wide' ? 3.5 : 4.2
        });
      }
    }

    markers.push({
      id: 'probe-pt',
      x: probeX,
      y: currentProbePVal,
      color: 'violet',
      kind: 'diamond',
      radius: 4.5
    });

    const vLines: PlotGuideLine[] = [
      {
        id: 'probe-x-line',
        value: probeX,
        color: 'violet',
        dash: '3 3',
        strokeWidth: 1.15,
        opacity: 0.82,
        label: `x₀ = ${probeX}`
      }
    ];

    const xTicks =
      viewPreset === 'wide'
        ? [2, 4, 6, 8, 10, 12, 14, 16]
        : [11.5, 12, 12.5, 13, 13.5, 14, 14.5];
    const yTicks = buildSpanTicks(yMin, yMax, 5);

    const legend: LegendItem[] = [
      { id: 'lp-pt', kind: 'line', color: 'primary', label: <MathInline tex="P_T(x)" /> }
    ];
    if (showStaircase) {
      legend.push(
        { id: 'lp-psi', kind: 'line', color: 'muted', label: <MathInline tex="\psi_0(x)" /> },
        {
          id: 'lp-mid',
          kind: 'dot',
          color: 'rose',
          label: (
            <>
              跳び中点 <MathInline tex="\psi_0(p^k)" />
            </>
          )
        }
      );
    }
    if (showBound) {
      legend.push({
        id: 'lp-env',
        kind: 'dashed',
        color: 'amber',
        label: <MathInline tex="\psi_0(x) \pm B_\Lambda(x, T)" />
      });
    }
    legend.push({
      id: 'lp-probe',
      kind: 'dot',
      color: 'violet',
      label: <MathInline tex={`x_0 = ${probeX}`} />
    });

    return {
      xDomain: [xMin, xMax] as const,
      yDomain: [yMin, yMax] as const,
      xTicks,
      yTicks,
      series,
      markers,
      vLines,
      legend,
      envelopeClipped
    };
  }, [
    leftRange,
    leftPerronGrid,
    viewPreset,
    showStaircase,
    showBound,
    abscissaC,
    heightT,
    currentProbePVal,
    probeX
  ]);

  // 右パネル（T ∈ [5, 250] における 12.5, 13, 13.02 の実誤差と理論上界）
  const rightPlot = useMemo(() => {
    const tIdx = Math.max(
      0,
      Math.min(convergence.x13.tValues.length - 1, Math.round(heightT / PERRON_T_STEP) - 1)
    );

    const allErrs = [
      ...convergence.x125.absErrors,
      ...convergence.x13.absErrors,
      ...convergence.x1302.absErrors
    ];
    const maxActualErr = allErrs.reduce((acc, v) => (v > acc ? v : acc), 0.5);
    const linearAxis = buildNiceLinearAxis(maxActualErr * 1.1);

    const mapYVal = (val: number) =>
      rightScale === 'log' ? safeLog10(val, RIGHT_LOG_MIN - 0.6) : val;

    const toSeriesPts = (tVals: readonly number[], errs: readonly number[]) =>
      tVals.map((tv, idx) => [tv, mapYVal(errs[idx])] as const);

    const series: PlotSeries[] = [
      {
        id: 'err-125',
        points: toSeriesPts(convergence.x125.tValues, convergence.x125.absErrors),
        color: 'secondary',
        strokeWidth: 1.95
      },
      {
        id: 'err-13',
        points: toSeriesPts(convergence.x13.tValues, convergence.x13.absErrors),
        color: 'primary',
        strokeWidth: 2.1
      },
      {
        id: 'err-1302',
        points: toSeriesPts(convergence.x1302.tValues, convergence.x1302.absErrors),
        color: 'rose',
        strokeWidth: 2.0
      }
    ];

    let boundClipped = false;
    const yTopLimit = rightScale === 'log' ? RIGHT_LOG_MAX : linearAxis.domain[1];

    if (showBound) {
      const boundPts: Array<readonly [number, number]> = convergence.x13.tValues.map((tv) => {
        const b = evaluatePerronTheoremBound(
          probeX,
          abscissaC,
          tv,
          SHARED_CHEBYSHEV_TABLE,
          PERRON_BOUND_N
        ).total;
        const yVal = mapYVal(b);
        if (yVal > yTopLimit) boundClipped = true;
        return [tv, yVal] as const;
      });
      series.push({
        id: 'err-bound',
        points: boundPts,
        color: 'amber',
        strokeWidth: 1.55,
        dash: '5 3',
        opacity: 0.9
      });
    }

    const vLines: PlotGuideLine[] = [
      {
        id: 'current-t',
        value: heightT,
        color: 'muted',
        dash: '4 3',
        strokeWidth: 1.25,
        label: `T = ${heightT}`
      }
    ];

    const markers: PlotMarker[] = [
      {
        id: 'cur-125',
        x: heightT,
        y: mapYVal(convergence.x125.absErrors[tIdx]),
        color: 'secondary',
        kind: 'dot',
        radius: 3.8
      },
      {
        id: 'cur-13',
        x: heightT,
        y: mapYVal(convergence.x13.absErrors[tIdx]),
        color: 'primary',
        kind: 'dot',
        radius: 4.0
      },
      {
        id: 'cur-1302',
        x: heightT,
        y: mapYVal(convergence.x1302.absErrors[tIdx]),
        color: 'rose',
        kind: 'dot',
        radius: 3.8
      }
    ];

    const yDomain: readonly [number, number] =
      rightScale === 'log' ? [RIGHT_LOG_MIN, RIGHT_LOG_MAX] : linearAxis.domain;
    const yTicks = rightScale === 'log' ? [-4, -3, -2, -1, 0, 1] : linearAxis.ticks;

    const legend: LegendItem[] = [
      { id: 'r-125', kind: 'line', color: 'secondary', label: <MathInline tex="x = 12.5" /> },
      { id: 'r-13', kind: 'line', color: 'primary', label: <MathInline tex="x = 13.0" /> },
      { id: 'r-1302', kind: 'line', color: 'rose', label: <MathInline tex="x = 13.02" /> }
    ];
    if (showBound) {
      legend.push({
        id: 'r-bound',
        kind: 'dashed',
        color: 'amber',
        label: (
          <>
            理論上界 <MathInline tex={`B_\\Lambda(${probeX}, T)`} />
          </>
        )
      });
    }

    return {
      xDomain: [PERRON_T_MIN, PERRON_T_MAX] as const,
      yDomain,
      xTicks: [5, 50, 100, 150, 200, 250],
      yTicks,
      series,
      vLines,
      markers,
      legend,
      tIdx,
      boundClipped
    };
  }, [convergence, heightT, rightScale, showBound, probeX, abscissaC]);

  // 読み取り数値
  const readout = useMemo(() => {
    const idx = rightPlot.tIdx;
    const activeSeries =
      probeX === 12.5 ? convergence.x125 : probeX === 13 ? convergence.x13 : convergence.x1302;
    const pVal = activeSeries.pValues[idx];
    const psiVal = activeSeries.psiMid;
    const absErr = activeSeries.absErrors[idx];
    const bound = evaluatePerronTheoremBound(
      probeX,
      abscissaC,
      heightT,
      SHARED_CHEBYSHEV_TABLE,
      PERRON_BOUND_N
    );

    return {
      pVal,
      psiVal,
      absErr,
      bound,
      err125: convergence.x125.absErrors[idx],
      err13: convergence.x13.absErrors[idx],
      err1302: convergence.x1302.absErrors[idx]
    };
  }, [rightPlot.tIdx, probeX, convergence, abscissaC, heightT]);

  const handleReset = () => {
    setHeightT(INITIAL_T);
    setAbscissaC(INITIAL_C);
    setViewPreset('wide');
    setProbeX(13);
    setShowStaircase(true);
    setShowBound(false);
    setRightScale('linear');
  };

  const toolbar = (
    <div className="p3-toolbar">
      <div className="p3-toolbar-top">
        <span className="p3-toolbar-label">表示区間プリセット</span>
        <span className="p3-status-pill is-info">
          <span className="p3-mono">T = {heightT}</span>
          <span>・</span>
          <span className="p3-mono">c = {abscissaC.toFixed(2)}</span>
          <span>・</span>
          <span className="p3-mono">x₀ = {probeX}</span>
        </span>
      </div>
      <div className="p3-toolbar-actions" role="group" aria-label="表示区間プリセット">
        <button
          type="button"
          className={`p3-chip-btn${viewPreset === 'wide' ? ' is-active' : ''}`}
          aria-pressed={viewPreset === 'wide'}
          aria-label="低域の跳び拡大（x ∈ [1.5, 16.4]、2 から 16 の素数冪ジャンプを観察）"
          onClick={() => setViewPreset('wide')}
        >
          低域の跳び拡大（x ∈ [1.5, 16.4]）
        </button>
        <button
          type="button"
          className={`p3-chip-btn${viewPreset === 'zoom13' ? ' is-active' : ''}`}
          aria-pressed={viewPreset === 'zoom13'}
          aria-label="連続点 x = 12.5 とジャンプ点 x = 13.0 および近傍 13.02 の比較拡大"
          onClick={() => setViewPreset('zoom13')}
        >
          連続点 12.5 vs 跳び点 13.0（＋13.02）
        </button>
        <button
          type="button"
          className="p3-chip-btn is-reset"
          aria-label="図 26.1 の設定を初期値に戻す"
          onClick={handleReset}
        >
          初期値に戻す
        </button>
      </div>
    </div>
  );

  return (
    <PartThreeFigure
      ariaLabel="対話型図解 26.1：打ち切りペロン積分の高さ T による振動とギブズ現象"
      title={
        <>
          対話型図解 26.1：打ち切りペロン積分の高さ <MathInline tex="T" /> による振動とギブズ現象
        </>
      }
      subtitle={
        <>
          複素線積分{' '}
          <MathInline tex="P_T(x) = \frac{1}{2\pi i}\int_{c-iT}^{c+iT}\!\left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^s}{s}\,ds" />{' '}
          を直接数値求積し、素数冪ジャンプ（<MathInline tex="2,3,4,5,7,8,9,11,13,16" />）近傍のギブズ振動（左）と{' '}
          <MathInline tex="x = 12.5,\, 13.0,\, 13.02" /> の <MathInline tex="T" /> 依存実誤差（右）を比較します。
        </>
      }
      toolbar={toolbar}
      questions={[
        <>
          <MathInline tex="T" /> を <span className="p3-mono">15 → 80 → 250</span> と上げたとき、
          跳び点 <MathInline tex="x = 13.0" />（および <MathInline tex="x = 16 = 2^4" />）の直前・直後で
          オーバーシュートが幅を縮めながらも高さが消えない（ギブズ現象）様子を確認しよう。
        </>,
        <>
          右パネルで <MathInline tex="x = 12.5" /> と <MathInline tex="x = 13.0" /> の実誤差が非単調に振動しながら{' '}
          <MathInline tex="O(1/T)" /> 規模へ沈む一方、<MathInline tex="x = 13.02" /> は跳びに近く上界が緩い違いを比べよう。
          なお <MathInline tex="1/\lvert\log(13.02/13)\rvert \approx 650.5" /> は振動の尺度であり（定理 26.1(1) の{' '}
          <MathInline tex="\min" /> 切替自体は <MathInline tex="1/(\pi\lvert\log(13.02/13)\rvert) \approx 207" />）、
          実誤差は非単調で <MathInline tex="c = 2.3,\, T = 15" /> のように約 <span className="p3-mono">0.039</span> まで小さくなる設定もある。
        </>,
        <>
          横座標 <MathInline tex="c" /> を <span className="p3-mono">1.05</span> と{' '}
          <span className="p3-mono">2.0</span> で動かし、積分値 <MathInline tex="P_T(x)" /> 自体の振る舞いと、
          定理 26.1(1) の理論上界の尾部項（<MathInline tex="1/(c - 1)" /> を含む）の変化を対比しよう。
        </>
      ]}
      disclaimer={
        <>
          ※ <strong>数値計算・上界表示と証明の区別</strong>：本図の <MathInline tex="P_T(x)" /> は
          Euler-Maclaurin 公式（<MathInline tex="N=120,\, B_2\text{–}B_{18}" />）と Gauss-Legendre
          求積による直接数値積分であり、定理 26.1(1) の{' '}
          <MathInline tex="\lvert E_\Lambda(x, T)\rvert" /> を上から抑える理論上界{' '}
          <MathInline tex="B_\Lambda(x, T)" /> は <MathInline tex="n \le 128" /> の有限和と{' '}
          <MathInline tex="n > 128" /> の積分尾部上界を浮動小数点で近似表示したものです
          （区間演算等による検証済み保証ではなく、厳密な数学的証明を代替しません）。
        </>
      }
    >
      {/* 上段：2列グラフ（1:1、列間 14px） */}
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={
            <>
              空間側：<MathInline tex="P_T(x)" /> と階段 <MathInline tex="\psi_0(x)" />
            </>
          }
          note={
            viewPreset === 'wide'
              ? leftPlot.envelopeClipped
                ? 'x ∈ [1.5, 16.4]（16=2⁴ 跳び含む・上界は主曲線優先でクリップ）'
                : 'x ∈ [1.5, 16.4]（2,3,4,5,7,8,9,11,13,16 の跳び）'
              : leftPlot.envelopeClipped
                ? 'x = 13 近傍拡大（上界は主曲線優先でクリップ）'
                : 'x = 13 近傍拡大（12.5, 13.0, 13.02 を対比）'
          }
          legend={leftPlot.legend}
        >
          <CartesianPlot
            ariaLabel={`空間側グラフ：T=${heightT}, c=${abscissaC.toFixed(2)} での打ち切りペロン積分 P_T(x) と階段関数 ψ₀(x)（区間 [${leftRange[0]}, ${leftRange[1]}]）`}
            xDomain={leftPlot.xDomain}
            yDomain={leftPlot.yDomain}
            xTicks={leftPlot.xTicks}
            yTicks={leftPlot.yTicks}
            xLabel="x"
            yLabel="ψ₀(x), PT(x)"
            vLines={leftPlot.vLines}
            series={leftPlot.series}
            markers={leftPlot.markers}
          />
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={
            <>
              <MathInline tex="T" /> 依存性：実誤差 <MathInline tex="\lvert P_T(x) - \psi_0(x)\rvert" />
            </>
          }
          note={
            rightPlot.boundClipped
              ? '非単調振動・13.02 の振動尺度 ≈ 650.5 は T ≤ 250 の外（上界は一部クリップ）'
              : '非単調振動・13.02 の振動尺度 1/|log(13.02/13)| ≈ 650.5 は範囲外'
          }
          legend={rightPlot.legend}
        >
          <CartesianPlot
            ariaLabel={`T 依存性グラフ：T ∈ [5, 250], c=${abscissaC.toFixed(2)} における x = 12.5, 13.0, 13.02 の実誤差 |P_T(x) − ψ₀(x)|（${rightScale === 'log' ? '対数軸' : '線形軸'}）`}
            xDomain={rightPlot.xDomain}
            yDomain={rightPlot.yDomain}
            xTicks={rightPlot.xTicks}
            yTicks={rightPlot.yTicks}
            formatYTick={rightScale === 'log' ? formatLogPowerTick : formatAxisTick}
            xLabel="打ち切り高さ T"
            yLabel={rightScale === 'log' ? '|PT(x)−ψ₀(x)|（対数）' : '|PT(x) − ψ₀(x)|'}
            vLines={rightPlot.vLines}
            series={rightPlot.series}
            markers={rightPlot.markers}
          />
        </PartThreePlotCard>
      </PartThreeColumns>

      {/* 下段：左＝操作カード・右＝数値読み取りカード（上段と同じ 1:1・gap 14px） */}
      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">パラメータ操作</h5>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={`${uid}-t`}>
              <span>
                打ち切り高さ <MathInline tex="T" />
              </span>
              <span className="p3-mono">T = {heightT}</span>
            </label>
            <input
              id={`${uid}-t`}
              className="p3-slider"
              type="range"
              min={PERRON_T_MIN}
              max={PERRON_T_MAX}
              step={PERRON_T_STEP}
              value={heightT}
              aria-label="打ち切り高さ T（5 から 250、刻み 5）"
              aria-valuetext={`T = ${heightT}`}
              onChange={(e) => setHeightT(Number(e.target.value))}
            />
            <div className="p3-slider-scale" aria-hidden="true">
              <span>5</span>
              <span>125</span>
              <span>250</span>
            </div>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={`${uid}-c`}>
              <span>
                積分路の横座標 <MathInline tex="c = \operatorname{Re}(s)" />
              </span>
              <span className="p3-mono">c = {abscissaC.toFixed(2)}</span>
            </label>
            <input
              id={`${uid}-c`}
              className="p3-slider"
              type="range"
              min={C_MIN}
              max={C_MAX}
              step={C_STEP}
              value={abscissaC}
              aria-label="積分路の横座標 c（1.05 から 2.50、刻み 0.05）"
              aria-valuetext={`c = ${abscissaC.toFixed(2)}`}
              onChange={(e) => setAbscissaC(Math.round(Number(e.target.value) * 100) / 100)}
            />
            <div className="p3-slider-scale" aria-hidden="true">
              <span>1.05</span>
              <span>1.75</span>
              <span>2.50</span>
            </div>
            <p className="p3-help-note">
              低い <MathInline tex="c = 1.05" /> でも <MathInline tex="\zeta,\zeta'" /> の Euler-Maclaurin
              評価により <MathInline tex="P_T(x)" /> を直接数値積分しています。
            </p>
          </div>

          <div className="p3-control-block">
            <span className="p3-control-label">
              読み取り・上界評価点 <MathInline tex="x_0" />
            </span>
            <div className="p3-segmented" role="group" aria-label="読み取り対象点 x₀ の切替">
              {PROBE_OPTIONS.map((opt) => (
                <button
                  key={opt.x}
                  type="button"
                  className={`p3-segmented-btn${probeX === opt.x ? ' is-active' : ''}`}
                  aria-pressed={probeX === opt.x}
                  aria-label={`${opt.label}（${opt.role}）を選択`}
                  onClick={() => setProbeX(opt.x)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p3-control-block">
            <span className="p3-control-label">右パネル縦軸スケール</span>
            <div className="p3-segmented" role="group" aria-label="右パネルの縦軸スケール切替">
              <button
                type="button"
                className={`p3-segmented-btn${rightScale === 'linear' ? ' is-active' : ''}`}
                aria-pressed={rightScale === 'linear'}
                aria-label="右パネルの縦軸を線形表示にする"
                onClick={() => setRightScale('linear')}
              >
                線形（非単調振動を直視）
              </button>
              <button
                type="button"
                className={`p3-segmented-btn${rightScale === 'log' ? ' is-active' : ''}`}
                aria-pressed={rightScale === 'log'}
                aria-label="右パネルの縦軸を対数表示にする"
                onClick={() => setRightScale('log')}
              >
                対数（log₁₀）
              </button>
            </div>
          </div>

          <div className="p3-control-block">
            <label className={`p3-toggle-label${showStaircase ? ' is-checked' : ''}`}>
              <input
                type="checkbox"
                className="p3-toggle-input"
                checked={showStaircase}
                aria-label="真の階段 ψ₀(x)（跳び点の中点ドット付き）を表示"
                onChange={(e) => setShowStaircase(e.target.checked)}
              />
              <span>
                真の階段 <MathInline tex="\psi_0(x)" />（跳び点の中点ドット付き）を表示
              </span>
            </label>
            <label className={`p3-toggle-label${showBound ? ' is-checked' : ''}`}>
              <input
                type="checkbox"
                className="p3-toggle-input"
                checked={showBound}
                aria-label="補題 26.1・定理 26.1(1) の理論誤差包絡線 ±B_Λ(x, T) を表示"
                onChange={(e) => setShowBound(e.target.checked)}
              />
              <span>
                補題 26.1・定理 26.1(1) の理論誤差包絡線{' '}
                <MathInline tex="\pm B_\Lambda(x, T)" /> を表示
              </span>
            </label>
          </div>
        </div>

        <div className="p3-card" aria-live="polite">
          <h5 className="p3-card-title">数値読み取り</h5>

          <div className="p3-subhead">
            <span>
              選択点 <MathInline tex={`x_0 = ${probeX}`} />（
              {PROBE_OPTIONS.find((o) => o.x === probeX)?.role}）
            </span>
            <span className="p3-kind-tag is-approx">直接求積</span>
          </div>
          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                パラメータ (<MathInline tex="T,\, c" />)
              </dt>
              <dd className="p3-readout-val">
                T = {heightT}, c = {abscissaC.toFixed(2)}
              </dd>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                打ち切り積分 <MathInline tex={`P_T(${probeX})`} /> ／ 真値{' '}
                <MathInline tex={`\\psi_0(${probeX})`} />
              </dt>
              <dd className="p3-readout-val is-primary">
                {readout.pVal.toFixed(5)} ／ {readout.psiVal.toFixed(5)}
              </dd>
            </div>
            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">
                実誤差 <MathInline tex="\lvert P_T(x_0) - \psi_0(x_0)\rvert" />
              </dt>
              <dd className="p3-readout-val is-rose">
                {formatScientific(readout.absErr, 3)}
              </dd>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                定理 26.1(1) 理論上界 <MathInline tex="B_\Lambda(x_0, T)" />（浮動小数点近似）
              </dt>
              <dd className="p3-readout-val is-amber">
                {formatScientific(readout.bound.total, 3)}
              </dd>
              <p className="p3-readout-sub">
                内訳：<MathInline tex={`n \\le ${PERRON_BOUND_N}`} /> 和{' '}
                {formatScientific(readout.bound.finiteSum, 2)}
                {readout.bound.atXTerm > 0
                  ? ` + (n=x₀項 ${formatScientific(readout.bound.atXTerm, 2)})`
                  : ''}{' '}
                + 尾部上界 {formatScientific(readout.bound.tailBound, 2)}（近似表示・非保証）
              </p>
            </div>
          </dl>

          <div className="p3-subhead">
            <span>3 点の同時誤差比較（現在 T = {heightT}）</span>
            <span className="p3-kind-tag is-amber">非単調</span>
          </div>
          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                <MathInline tex="x = 12.5" />（連続・半整数点）
              </dt>
              <dd className="p3-readout-val is-secondary">
                {formatScientific(readout.err125, 3)}
              </dd>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                <MathInline tex="x = 13.0" />（跳び点・中点規約）
              </dt>
              <dd className="p3-readout-val is-primary">
                {formatScientific(readout.err13, 3)}
              </dd>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                <MathInline tex="x = 13.02" />（跳びに近く上界が緩い）
              </dt>
              <dd className="p3-readout-val is-rose">
                {formatScientific(readout.err1302, 3)}
              </dd>
              <p className="p3-readout-sub">
                振動の尺度 <MathInline tex="1/\lvert\log(13.02/13)\rvert" /> ≈{' '}
                {SCALE_1302.toFixed(1)}（定理 26.1(1) の <MathInline tex="\min" /> 切替は{' '}
                <MathInline tex="1/(\pi\lvert\log(13.02/13)\rvert) \approx 207" />）
              </p>
            </div>
          </dl>

          <div className="p3-insight-box is-amber">
            <strong>収束と上界の観察：</strong>
            3 曲線はいずれも <MathInline tex="T" /> に対して単調減少ではなく振動しながら収束します。
            <MathInline tex="x = 13.02" /> は跳び <MathInline tex="x = 13" /> に近く理論上界が緩くなりますが、
            <MathInline tex="1/\lvert\log(13.02/13)\rvert \approx 650.5" /> は振動の尺度であり（定理 26.1(1) の{' '}
            <MathInline tex="\min" /> 切替自体は <MathInline tex="1/(\pi\lvert\log(13.02/13)\rvert) \approx 207" />）、
            実誤差は非単調で <MathInline tex="c = 2.3,\, T = 15" /> のように約 0.039 まで小さくなる設定もあります。
            なお上界トグルをオンにしても、主曲線が見やすい縦軸範囲を保ったまま包絡線を表示します。
          </div>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
