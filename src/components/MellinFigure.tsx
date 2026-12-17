import { useId, useMemo, useState } from 'react';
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
  type LegendItem,
  type PlotBand,
  type PlotGuideLine,
  type PlotMarker,
  type PlotSeries
} from './PartThreePlot';
import {
  SHARED_CHEBYSHEV_TABLE,
  buildMellinSampleGrid,
  buildPsiStaircasePoints,
  evaluateKappaTilde,
  evaluateMellinWeight,
  evaluatePsiMid,
  evaluatePsiRight,
  evaluateSmoothedPsi,
  getPrimePowersInRange,
  rawPerronKernelAbs,
  safeLog10
} from './mellinPerronMath';

type XRangeMode = 'small' | 'medium';
type RealPartOption = 0.5 | 1.5;
type FreqYScale = 'log' | 'linear';
type FreqTRange = 'one-sided' | 'two-sided';

const EPS_MIN = 0.005;
const EPS_MAX = 0.25;
const EPS_INITIAL = 0.06;
const SLIDER_STEPS = 1000;
const LOG_EPS_RATIO = Math.log(EPS_MAX / EPS_MIN);
const T_AXIS_MAX = 120;
const LOG_Y_MIN = -8;
const LOG_Y_MAX = 0.6;

interface EpsPreset {
  readonly id: string;
  readonly label: string;
  readonly eps: number;
}

const EPS_PRESETS: readonly EpsPreset[] = [
  { id: 'strong', label: '強い平滑化（ε = 0.15）', eps: 0.15 },
  { id: 'balanced', label: 'バランス（ε = 0.05）', eps: 0.05 },
  { id: 'sharp', label: '鋭い階段（ε = 0.01）', eps: 0.01 }
];

const QUICK_X_SMALL: readonly number[] = [7, 13, 16, 25];
const QUICK_X_MEDIUM: readonly number[] = [13, 53, 89, 100];

function epsToSliderPos(eps: number): number {
  const ratio = clamp(eps, EPS_MIN, EPS_MAX) / EPS_MIN;
  return Math.round((Math.log(ratio) / LOG_EPS_RATIO) * SLIDER_STEPS);
}

function sliderPosToEps(pos: number): number {
  const raw = EPS_MIN * Math.exp((clamp(pos, 0, SLIDER_STEPS) / SLIDER_STEPS) * LOG_EPS_RATIO);
  return clamp(Math.round(raw * 10000) / 10000, EPS_MIN, EPS_MAX);
}

function formatLogPowerTick(v: number): string {
  const rounded = Math.round(v);
  if (Math.abs(v - rounded) > 1e-6) return '';
  return `10${toSuperscript(rounded)}`;
}

function formatComplex4(re: number, im: number): string {
  const cleanIm = Math.abs(im) < 5e-5 ? 0 : im;
  const sign = cleanIm < 0 ? '−' : '+';
  return `${formatSigned(re, 4)} ${sign} ${Math.abs(cleanIm).toFixed(4)}i`;
}

export function MellinFigure() {
  const uid = useId();
  const [eps, setEps] = useState<number>(EPS_INITIAL);
  const [xRangeMode, setXRangeMode] = useState<XRangeMode>('small');
  const [cVal, setCVal] = useState<RealPartOption>(0.5);
  const [showMidpoints, setShowMidpoints] = useState<boolean>(true);
  const [showRawPerron, setShowRawPerron] = useState<boolean>(true);
  const [yScale, setYScale] = useState<FreqYScale>('log');
  const [tRangeMode, setTRangeMode] = useState<FreqTRange>('one-sided');
  const [focusX, setFocusX] = useState<number>(13);

  const xMin = 2;
  const xMax = xRangeMode === 'small' ? 30 : 120;
  const safeFocusX = clamp(focusX, xMin, xMax);
  const tEff = 1 / eps;
  const isTEffInAxis = tEff <= T_AXIS_MAX;

  const handleRangeChange = (next: XRangeMode) => {
    setXRangeMode(next);
    const nextMax = next === 'small' ? 30 : 120;
    setFocusX((prev) => clamp(prev, 2, nextMax));
  };

  const handleReset = () => {
    setEps(EPS_INITIAL);
    setXRangeMode('small');
    setCVal(0.5);
    setShowMidpoints(true);
    setShowRawPerron(true);
    setYScale('log');
    setTRangeMode('one-sided');
    setFocusX(13);
  };

  // 左パネル（空間側）：階段 ψ(x) と平滑化 ψ_ε(x)
  const spatialPlot = useMemo(() => {
    const plotXMin = 1.5;
    const plotXMax = xRangeMode === 'small' ? 30.5 : 121;
    const staircasePts = buildPsiStaircasePoints(plotXMin, xMax, SHARED_CHEBYSHEV_TABLE);
    const sampleXs = buildMellinSampleGrid(plotXMin, xMax, eps, safeFocusX, SHARED_CHEBYSHEV_TABLE);
    const smoothedPts: Array<readonly [number, number]> = sampleXs.map((x) => [
      x,
      evaluateSmoothedPsi(x, eps, SHARED_CHEBYSHEV_TABLE)
    ]);

    const series: PlotSeries[] = [
      {
        id: 'psi-raw',
        points: staircasePts,
        color: 'muted',
        strokeWidth: 1.75
      }
    ];

    if (xRangeMode === 'medium') {
      series.push({
        id: 'ref-yx',
        points: [
          [xMin, xMin],
          [xMax, xMax]
        ],
        color: 'secondary',
        strokeWidth: 1.45,
        dash: '5 4',
        opacity: 0.85
      });
    }

    series.push({
      id: 'psi-smooth',
      points: smoothedPts,
      color: 'primary',
      strokeWidth: 2.25
    });

    const markers: PlotMarker[] = [];
    if (showMidpoints) {
      const primePowers = getPrimePowersInRange(xMin, xMax, SHARED_CHEBYSHEV_TABLE);
      const r = xRangeMode === 'small' ? 3.5 : 2.5;
      for (const entry of primePowers) {
        markers.push({
          id: `mid-${entry.n}`,
          x: entry.n,
          y: entry.psiMid,
          color: 'rose',
          kind: 'dot',
          radius: r
        });
      }
    }

    const focusPsiEps = evaluateSmoothedPsi(safeFocusX, eps, SHARED_CHEBYSHEV_TABLE);
    markers.push({
      id: 'focus-pt',
      x: safeFocusX,
      y: focusPsiEps,
      color: 'amber',
      kind: 'diamond',
      radius: 4.4
    });

    const bandLo = safeFocusX * Math.exp(-eps);
    const bandHi = safeFocusX * Math.exp(eps);
    const bands: PlotBand[] = [
      {
        id: 'mollifier-band',
        x0: bandLo,
        x1: bandHi,
        color: 'amber'
      }
    ];

    const vLines: PlotGuideLine[] = [
      {
        id: 'focus-x-line',
        value: safeFocusX,
        color: 'amber',
        dash: '3 3',
        strokeWidth: 1.15,
        opacity: 0.8,
        label: `x = ${formatAxisTick(safeFocusX)}`
      }
    ];

    const xTicks =
      xRangeMode === 'small' ? [2, 5, 10, 15, 20, 25, 30] : [2, 20, 40, 60, 80, 100, 120];
    const yDomain: readonly [number, number] = xRangeMode === 'small' ? [0, 32] : [0, 130];
    const yTicks = xRangeMode === 'small' ? [0, 8, 16, 24, 32] : [0, 30, 60, 90, 120];

    const legend: LegendItem[] = [
      { id: 'l-raw', kind: 'line', color: 'muted', label: <MathInline tex="\psi(x)" /> },
      { id: 'l-smooth', kind: 'line', color: 'primary', label: <MathInline tex="\psi_\varepsilon(x)" /> }
    ];
    if (xRangeMode === 'medium') {
      legend.push({ id: 'l-yx', kind: 'dashed', color: 'secondary', label: <MathInline tex="y = x" /> });
    }
    if (showMidpoints) {
      legend.push({
        id: 'l-mid',
        kind: 'dot',
        color: 'rose',
        label: (
          <>
            中点 <MathInline tex="\psi_0(p^k)" />
          </>
        )
      });
    }
    legend.push({
      id: 'l-band',
      kind: 'band',
      color: 'amber',
      label: <MathInline tex="[x e^{-\varepsilon},\, x e^{\varepsilon}]" />
    });

    return {
      xDomain: [plotXMin, plotXMax] as const,
      yDomain,
      xTicks,
      yTicks,
      series,
      markers,
      bands,
      vLines,
      legend,
      focusPsiEps,
      bandLo,
      bandHi
    };
  }, [eps, xRangeMode, xMin, xMax, safeFocusX, showMidpoints]);

  // 右パネル（周波数側）：メリン核 |w̃_ε(c + it)| と生のペロン核 1/|c + it|
  const freqPlot = useMemo(() => {
    const tMin = tRangeMode === 'one-sided' ? 0 : -T_AXIS_MAX;
    const tMax = T_AXIS_MAX;
    const samples = tRangeMode === 'one-sided' ? 360 : 480;

    const mellinPts: Array<readonly [number, number]> = [];
    const perronPts: Array<readonly [number, number]> = [];

    for (let i = 0; i <= samples; i += 1) {
      const t = tMin + ((tMax - tMin) * i) / samples;
      const wAbs = evaluateMellinWeight(cVal, t, eps).abs;
      const pAbs = rawPerronKernelAbs(cVal, t);
      if (yScale === 'log') {
        mellinPts.push([t, safeLog10(wAbs, LOG_Y_MIN - 0.8)]);
        perronPts.push([t, safeLog10(pAbs, LOG_Y_MIN - 0.8)]);
      } else {
        mellinPts.push([t, wAbs]);
        perronPts.push([t, pAbs]);
      }
    }

    const series: PlotSeries[] = [];
    if (showRawPerron) {
      series.push({
        id: 'raw-perron',
        points: perronPts,
        color: 'rose',
        strokeWidth: 1.65,
        dash: '5 4',
        opacity: 0.9
      });
    }
    series.push({
      id: 'mellin-kernel',
      points: mellinPts,
      color: 'primary',
      strokeWidth: 2.2
    });

    const vLines: PlotGuideLine[] = [];
    if (isTEffInAxis) {
      vLines.push({
        id: 'teff-pos',
        value: tEff,
        color: 'amber',
        dash: '4 3',
        strokeWidth: 1.35,
        label: `t = 1/ε`
      });
      if (tRangeMode === 'two-sided') {
        vLines.push({
          id: 'teff-neg',
          value: -tEff,
          color: 'amber',
          dash: '4 3',
          strokeWidth: 1.35
        });
      }
    }

    const xTicks =
      tRangeMode === 'one-sided' ? [0, 20, 40, 60, 80, 100, 120] : [-120, -60, 0, 60, 120];
    const yDomain: readonly [number, number] =
      yScale === 'log' ? [LOG_Y_MIN, LOG_Y_MAX] : cVal === 0.5 ? [0, 2.2] : [0, 0.8];
    const yTicks =
      yScale === 'log'
        ? [-8, -6, -4, -2, 0]
        : cVal === 0.5
          ? [0, 0.5, 1, 1.5, 2]
          : [0, 0.2, 0.4, 0.6, 0.8];

    const legend: LegendItem[] = [
      {
        id: 'f-w',
        kind: 'line',
        color: 'primary',
        label: <MathInline tex="\lvert\widetilde{w_\varepsilon}(c+it)\rvert" />
      }
    ];
    if (showRawPerron) {
      legend.push({
        id: 'f-raw',
        kind: 'dashed',
        color: 'rose',
        label: <MathInline tex="1/\lvert c+it\rvert" />
      });
    }
    if (isTEffInAxis) {
      legend.push({
        id: 'f-teff',
        kind: 'dashed',
        color: 'amber',
        label: (
          <>
            指標 <MathInline tex={tRangeMode === 'two-sided' ? 't = \\pm 1/\\varepsilon' : 't = 1/\\varepsilon'} />
          </>
        )
      });
    }

    return {
      xDomain: [tMin, tMax] as const,
      yDomain,
      xTicks,
      yTicks,
      series,
      vLines,
      legend
    };
  }, [eps, cVal, yScale, tRangeMode, showRawPerron, isTEffInAxis, tEff]);

  // 読み取り数値
  const readout = useMemo(() => {
    const psiRight = evaluatePsiRight(safeFocusX, SHARED_CHEBYSHEV_TABLE);
    const psiMid = evaluatePsiMid(safeFocusX, SHARED_CHEBYSHEV_TABLE);
    const psiEps = spatialPlot.focusPsiEps;
    const rightHalfWidth = (Math.exp(eps) - 1) * safeFocusX;
    const leftHalfWidth = (1 - Math.exp(-eps)) * safeFocusX;
    const kappaAtC = evaluateKappaTilde(cVal, tEff, eps);
    const kappaAtHalf = cVal === 0.5 ? kappaAtC : evaluateKappaTilde(0.5, tEff, eps);
    const wAtC = evaluateMellinWeight(cVal, tEff, eps);
    const rawAtC = rawPerronKernelAbs(cVal, tEff);
    const wAtHigh = evaluateMellinWeight(cVal, T_AXIS_MAX, eps);
    const rawAtHigh = rawPerronKernelAbs(cVal, T_AXIS_MAX);
    return {
      psiRight,
      psiMid,
      psiEps,
      diffFromMid: Math.abs(psiEps - psiMid),
      rightHalfWidth,
      leftHalfWidth,
      kappaAtC,
      kappaAtHalf,
      wAtC,
      rawAtC,
      wAtHigh,
      rawAtHigh
    };
  }, [safeFocusX, eps, cVal, tEff, spatialPlot.focusPsiEps]);

  const activePresetId =
    EPS_PRESETS.find((p) => Math.abs(p.eps - eps) < 5e-5)?.id ?? null;
  const quickXChoices = xRangeMode === 'small' ? QUICK_X_SMALL : QUICK_X_MEDIUM;

  const toolbar = (
    <div className="p3-toolbar">
      <div className="p3-toolbar-top">
        <span className="p3-toolbar-label">プリセット</span>
        <span className={`p3-status-pill ${isTEffInAxis ? 'is-info' : 'is-amber'}`}>
          <span className="p3-mono">ε = {eps.toFixed(4)}</span>
          <span>・</span>
          <span className="p3-mono">
            T_eff = 1/ε = {tEff.toFixed(1)}
            {isTEffInAxis ? '' : '（t 軸外）'}
          </span>
        </span>
      </div>
      <div className="p3-toolbar-actions" role="group" aria-label="軟化子幅のプリセット">
        {EPS_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={`p3-chip-btn${activePresetId === preset.id ? ' is-active' : ''}`}
            aria-pressed={activePresetId === preset.id}
            aria-label={`プリセット：${preset.label}`}
            onClick={() => setEps(preset.eps)}
          >
            {preset.label}
          </button>
        ))}
        <button
          type="button"
          className="p3-chip-btn is-reset"
          aria-label="図 21.1 の設定を初期値に戻す"
          onClick={handleReset}
        >
          初期値に戻す
        </button>
      </div>
    </div>
  );

  return (
    <PartThreeFigure
      ariaLabel="対話型図解 21.1：軟化子の空間バンド幅 ε とメリン像 w̃_ε(c+it) の急減衰双対"
      title={
        <>
          対話型図解 21.1：軟化子の空間バンド幅 <MathInline tex="\varepsilon" /> とメリン像{' '}
          <MathInline tex="\widetilde{w_\varepsilon}(c+it)" /> の急減衰双対
        </>
      }
      subtitle={
        <>
          対称な <MathInline tex="C_c^\infty" /> 級軟化子 <MathInline tex="\rho_\varepsilon" />{' '}
          で階段関数 <MathInline tex="\psi(x)" /> を乗法的に撫でた{' '}
          <MathInline tex="\psi_\varepsilon(x)" />（左）と、そのメリン核{' '}
          <MathInline tex="\widetilde{w_\varepsilon}(c+it) = \widetilde{\kappa_\varepsilon}(c+it)/(c+it)" />
          （右）の不確定性双対を比較します。
        </>
      }
      toolbar={toolbar}
      questions={[
        <>
          <MathInline tex="\varepsilon" /> を <span className="p3-mono">0.15 → 0.05 → 0.01</span>{' '}
          と縮めたとき、左の <MathInline tex="\psi_\varepsilon(x)" /> が各跳びの中点{' '}
          <MathInline tex="\psi_0(p^k)" /> へ張り付く一方、右の帯域指標{' '}
          <MathInline tex="T_{\mathrm{eff}} = 1/\varepsilon" /> が反比例して広がる様子を確かめよう。
        </>,
        <>
          右パネルを対数表示にした状態で、生のペロン核{' '}
          <MathInline tex="1/\lvert c+it\rvert" />（緩やかなべき減衰）と{' '}
          <MathInline tex="\lvert\widetilde{w_\varepsilon}(c+it)\rvert" />（
          <MathInline tex="\lvert t\rvert \gg 1/\varepsilon" /> での急落下）の開きを比較しよう。
        </>,
        <>
          比較区間を <MathInline tex="[2, 120]" /> に切り替え、<MathInline tex="\psi_\varepsilon(x)" />{' '}
          が基準線 <MathInline tex="y = x" /> に沿って滑らかに追従する様子を観察しよう。
        </>
      ]}
      disclaimer={
        <>
          ※ <strong>数値実験と証明の区別</strong>：本図の{' '}
          <MathInline tex="\psi_\varepsilon(x)" />・<MathInline tex="\widetilde{\kappa_\varepsilon}(s)" />・
          <MathInline tex="\widetilde{w_\varepsilon}(s)" /> は 64 点 Gauss-Legendre
          求積法による浮動小数点近似であり、直感的理解のための可視化です。定理 21.2・定理 21.3
          の厳密な数学的証明を代替するものではありません。また対数表示では{' '}
          <MathInline tex="\log_{10} 0" /> を避けるため下限 <MathInline tex="10^{-8}" />{' '}
          未満を切り詰めて描画しています。
        </>
      }
    >
      {/* 上段：2列グラフ（1:1、列間 14px） */}
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={
            <>
              空間側：階段 <MathInline tex="\psi(x)" /> と平滑化{' '}
              <MathInline tex="\psi_\varepsilon(x)" />
            </>
          }
          note={
            xRangeMode === 'small'
              ? '区間 [2, 30]（素数冪ジャンプを拡大）'
              : '区間 [2, 120]（y = x 基準線と比較）'
          }
          legend={spatialPlot.legend}
        >
          <CartesianPlot
            ariaLabel={`空間側グラフ：区間 [${xMin}, ${xMax}] 上の階段関数 ψ(x) と軟化子幅 ε=${eps.toFixed(4)} による平滑化 ψ_ε(x)`}
            xDomain={spatialPlot.xDomain}
            yDomain={spatialPlot.yDomain}
            xTicks={spatialPlot.xTicks}
            yTicks={spatialPlot.yTicks}
            xLabel="x"
            yLabel="ψ(x), ψε(x)"
            bands={spatialPlot.bands}
            vLines={spatialPlot.vLines}
            series={spatialPlot.series}
            markers={spatialPlot.markers}
          />
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={
            <>
              周波数側：メリン核 <MathInline tex="\lvert\widetilde{w_\varepsilon}(c+it)\rvert" />
            </>
          }
          note={
            isTEffInAxis
              ? `c = ${cVal}・指標 T_eff = 1/ε ≈ ${tEff.toFixed(1)}`
              : `c = ${cVal}・指標 1/ε ≈ ${tEff.toFixed(1)} は t 軸外（下段参照）`
          }
          legend={freqPlot.legend}
        >
          <CartesianPlot
            ariaLabel={`周波数側グラフ：Re(s)=${cVal} 上のメリン核絶対値 |w̃_ε(c+it)|（${yScale === 'log' ? '対数軸' : '線形軸'}、t ∈ [${tRangeMode === 'one-sided' ? '0' : '−120'}, 120]）`}
            xDomain={freqPlot.xDomain}
            yDomain={freqPlot.yDomain}
            xTicks={freqPlot.xTicks}
            yTicks={freqPlot.yTicks}
            formatYTick={yScale === 'log' ? formatLogPowerTick : formatAxisTick}
            xLabel="t = Im(s)"
            yLabel={yScale === 'log' ? '|w̃ε(c+it)|（対数）' : '|w̃ε(c+it)|'}
            vLines={freqPlot.vLines}
            series={freqPlot.series}
          />
        </PartThreePlotCard>
      </PartThreeColumns>

      {/* 下段：左＝操作カード・右＝数値読み取りカード（上段と同じ 1:1・gap 14px） */}
      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">パラメータ操作</h5>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={`${uid}-eps`}>
              <span>
                軟化子幅 <MathInline tex="\varepsilon" />（対数スケール）
              </span>
              <span className="p3-mono">{eps.toFixed(4)}</span>
            </label>
            <input
              id={`${uid}-eps`}
              className="p3-slider"
              type="range"
              min={0}
              max={SLIDER_STEPS}
              step={1}
              value={epsToSliderPos(eps)}
              aria-label="軟化子幅 ε（0.005 から 0.25、対数ステップ）"
              aria-valuetext={`ε = ${eps.toFixed(4)}`}
              onChange={(e) => setEps(sliderPosToEps(Number(e.target.value)))}
            />
            <div className="p3-slider-scale" aria-hidden="true">
              <span>0.005</span>
              <span>0.035</span>
              <span>0.25</span>
            </div>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={`${uid}-x`}>
              <span>
                選択点 <MathInline tex="x" />（網掛けバンド中心）
              </span>
              <span className="p3-mono">x = {formatAxisTick(safeFocusX)}</span>
            </label>
            <input
              id={`${uid}-x`}
              className="p3-slider"
              type="range"
              min={xMin}
              max={xMax}
              step={0.5}
              value={safeFocusX}
              aria-label={`選択点 x（${xMin} から ${xMax}）`}
              aria-valuetext={`x = ${formatAxisTick(safeFocusX)}`}
              onChange={(e) => setFocusX(Number(e.target.value))}
            />
            <div className="p3-btn-row" role="group" aria-label="代表的な選択点 x へ移動">
              {quickXChoices.map((qx) => (
                <button
                  key={qx}
                  type="button"
                  className={`p3-chip-btn is-sm${Math.abs(safeFocusX - qx) < 1e-6 ? ' is-active' : ''}`}
                  aria-pressed={Math.abs(safeFocusX - qx) < 1e-6}
                  aria-label={`選択点を x = ${qx} に設定`}
                  onClick={() => setFocusX(qx)}
                >
                  x = {qx}
                </button>
              ))}
            </div>
          </div>

          <div className="p3-control-block">
            <span className="p3-control-label">比較区間</span>
            <div className="p3-segmented" role="group" aria-label="比較区間の切替">
              <button
                type="button"
                className={`p3-segmented-btn${xRangeMode === 'small' ? ' is-active' : ''}`}
                aria-pressed={xRangeMode === 'small'}
                aria-label="小区間 [2, 30] を表示"
                onClick={() => handleRangeChange('small')}
              >
                小区間 [2, 30]
              </button>
              <button
                type="button"
                className={`p3-segmented-btn${xRangeMode === 'medium' ? ' is-active' : ''}`}
                aria-pressed={xRangeMode === 'medium'}
                aria-label="中区間 [2, 120] を表示"
                onClick={() => handleRangeChange('medium')}
              >
                中区間 [2, 120]
              </button>
            </div>
          </div>

          <div className="p3-control-block">
            <span className="p3-control-label">
              垂直位置 <MathInline tex="c = \operatorname{Re}(s)" />
            </span>
            <div className="p3-segmented" role="group" aria-label="垂直位置 c の切替">
              <button
                type="button"
                className={`p3-segmented-btn${cVal === 0.5 ? ' is-active' : ''}`}
                aria-pressed={cVal === 0.5}
                aria-label="c = 0.5（臨界線）を選択"
                onClick={() => setCVal(0.5)}
              >
                c = 0.5（臨界線）
              </button>
              <button
                type="button"
                className={`p3-segmented-btn${cVal === 1.5 ? ' is-active' : ''}`}
                aria-pressed={cVal === 1.5}
                aria-label="c = 1.5（絶対収束領域）を選択"
                onClick={() => setCVal(1.5)}
              >
                c = 1.5（絶対収束領域）
              </button>
            </div>
          </div>

          <div className="p3-control-block">
            <span className="p3-control-label">右パネル軸表示</span>
            <div className="p3-toolbar-actions">
              <div className="p3-segmented" role="group" aria-label="右パネル縦軸スケール切替">
                <button
                  type="button"
                  className={`p3-segmented-btn${yScale === 'log' ? ' is-active' : ''}`}
                  aria-pressed={yScale === 'log'}
                  aria-label="右パネルの縦軸を対数表示にする"
                  onClick={() => setYScale('log')}
                >
                  縦軸：対数
                </button>
                <button
                  type="button"
                  className={`p3-segmented-btn${yScale === 'linear' ? ' is-active' : ''}`}
                  aria-pressed={yScale === 'linear'}
                  aria-label="右パネルの縦軸を線形表示にする"
                  onClick={() => setYScale('linear')}
                >
                  縦軸：線形
                </button>
              </div>
              <div className="p3-segmented" role="group" aria-label="右パネル横軸範囲切替">
                <button
                  type="button"
                  className={`p3-segmented-btn${tRangeMode === 'one-sided' ? ' is-active' : ''}`}
                  aria-pressed={tRangeMode === 'one-sided'}
                  aria-label="横軸を片側 [0, 120] にする"
                  onClick={() => setTRangeMode('one-sided')}
                >
                  t ∈ [0, 120]
                </button>
                <button
                  type="button"
                  className={`p3-segmented-btn${tRangeMode === 'two-sided' ? ' is-active' : ''}`}
                  aria-pressed={tRangeMode === 'two-sided'}
                  aria-label="横軸を両側 [−120, 120] にする"
                  onClick={() => setTRangeMode('two-sided')}
                >
                  t ∈ [−120, 120]
                </button>
              </div>
            </div>
          </div>

          <div className="p3-control-block">
            <label className={`p3-toggle-label${showMidpoints ? ' is-checked' : ''}`}>
              <input
                type="checkbox"
                className="p3-toggle-input"
                checked={showMidpoints}
                aria-label="中点値 ψ₀(p^k) マーカーを表示"
                onChange={(e) => setShowMidpoints(e.target.checked)}
              />
              <span>
                中点値 <MathInline tex="\psi_0(p^k)" /> マーカーを表示
              </span>
            </label>
            <label className={`p3-toggle-label${showRawPerron ? ' is-checked' : ''}`}>
              <input
                type="checkbox"
                className="p3-toggle-input"
                checked={showRawPerron}
                aria-label="生のペロン核 1/|c+it|（非絶対収束の参照曲線）を重ねて表示"
                onChange={(e) => setShowRawPerron(e.target.checked)}
              />
              <span>
                生のペロン核 <MathInline tex="1/\lvert c+it\rvert" />
                （非絶対収束の参照曲線）を重ねて表示
              </span>
            </label>
          </div>
        </div>

        <div className="p3-card" aria-live="polite">
          <h5 className="p3-card-title">数値読み取り</h5>

          <div className="p3-subhead">
            <span>
              空間側（選択点 <MathInline tex={`x = ${formatAxisTick(safeFocusX)}`} />）
            </span>
            <span className="p3-kind-tag is-approx">64点GL評価</span>
          </div>
          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                乗法バンド <MathInline tex="[x e^{-\varepsilon},\, x e^{\varepsilon}]" />
              </dt>
              <dd className="p3-readout-val is-amber">
                [{spatialPlot.bandLo.toFixed(3)}, {spatialPlot.bandHi.toFixed(3)}]
              </dd>
            </div>
            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">
                右側バンド幅 <MathInline tex="(e^\varepsilon - 1)x" />
              </dt>
              <dd className="p3-readout-val is-amber">
                {readout.rightHalfWidth.toFixed(4)}
              </dd>
              <p className="p3-readout-sub">
                空間側の片側幅（左幅 {readout.leftHalfWidth.toFixed(4)}）の指標であり、関数値誤差{' '}
                <MathInline tex="\lvert\psi_\varepsilon(x) - \psi(x)\rvert" /> の上界ではない
              </p>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                <MathInline tex="\psi_\varepsilon(x)" /> ／ 中点 <MathInline tex="\psi_0(x)" />
              </dt>
              <dd className="p3-readout-val is-primary">
                {readout.psiEps.toFixed(4)} ／ {readout.psiMid.toFixed(4)}
              </dd>
              <p className="p3-readout-sub">
                差 <MathInline tex="\lvert\psi_\varepsilon(x) - \psi_0(x)\rvert" /> ={' '}
                {readout.diffFromMid.toFixed(4)}（右極限{' '}
                <MathInline tex="\psi(x+)" /> = {readout.psiRight.toFixed(4)}）
              </p>
            </div>
          </dl>

          <div className="p3-subhead">
            <span>周波数側（メリン変換の急減衰）</span>
            <span className="p3-kind-tag is-approx">双対指標</span>
          </div>
          <dl className="p3-readout-list">
            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">
                帯域幅指標 <MathInline tex="T_{\mathrm{eff}} = 1/\varepsilon" />
              </dt>
              <dd className="p3-readout-val is-amber">
                {tEff.toFixed(2)}
              </dd>
              <p className="p3-readout-sub">
                {isTEffInAxis
                  ? `減衰が始まる目安尺度（右パネルの縦破線 t = ${tEff.toFixed(1)}）`
                  : `t 軸上限 ${T_AXIS_MAX} の外側のため縦線を出さず数値のみ表示`}
              </p>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                <MathInline tex="\widetilde{\kappa_\varepsilon}(1/2 + i T_{\mathrm{eff}})" />
              </dt>
              <dd className="p3-readout-val is-primary">
                {formatComplex4(readout.kappaAtHalf.re, readout.kappaAtHalf.im)}
              </dd>
              <p className="p3-readout-sub">
                <MathInline tex="1/s" /> を掛ける前の積分値（絶対値{' '}
                {readout.kappaAtHalf.abs.toFixed(4)}
                {cVal !== 0.5
                  ? `；選択中 c = ${cVal} では |κ̃_ε(c + i T_eff)| = ${readout.kappaAtC.abs.toFixed(4)}`
                  : ''}
                ）
              </p>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                <MathInline tex="\lvert\widetilde{w_\varepsilon}(c + i T_{\mathrm{eff}})\rvert" />{' '}
                vs <MathInline tex="1/\lvert c + i T_{\mathrm{eff}}\rvert" />
              </dt>
              <dd className="p3-readout-val">
                {formatScientific(readout.wAtC.abs, 2)} ／ {formatScientific(readout.rawAtC, 2)}
              </dd>
              <p className="p3-readout-sub">
                軸端 <MathInline tex="t = 120" /> では{' '}
                <MathInline tex="\lvert\widetilde{w_\varepsilon}\rvert" /> ≈{' '}
                {formatScientific(readout.wAtHigh.abs, 2)} 対{' '}
                <MathInline tex="1/\lvert s\rvert" /> ≈ {formatScientific(readout.rawAtHigh, 2)}
              </p>
            </div>
          </dl>

          <div className="p3-insight-box is-info">
            <strong>不確定性双対の読み取り：</strong>
            <MathInline tex="\varepsilon" /> を小さくすると左の乗法バンド{' '}
            <MathInline tex="[x e^{-\varepsilon}, x e^\varepsilon]" />{' '}
            が狭まって階段を鋭く追従する一方、右の{' '}
            <MathInline tex="\lvert\widetilde{w_\varepsilon}(c+it)\rvert" />{' '}
            は周波数尺度 <MathInline tex="T_{\mathrm{eff}} = 1/\varepsilon" />{' '}
            付近まで <MathInline tex="1/\lvert c+it\rvert" /> に寄り添った後に急落下します。
          </div>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
