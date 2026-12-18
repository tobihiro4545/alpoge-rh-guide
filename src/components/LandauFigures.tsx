import { useId, useMemo, useRef, useState } from 'react';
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
  useContainerWidth,
  type LegendItem,
  type PlotBand,
  type PlotGuideLine,
  type PlotMarker,
  type PlotSeries
} from './PartThreePlot';
import './LandauFigures.css';

/* ============================================================================
 * 共通入力検証・書式ヘルパ（純関数）
 * ============================================================================ */

function parseClampedInt(raw: string, fallback: number, lo: number, hi: number): number {
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) ? clamp(Math.trunc(n), lo, hi) : clamp(Math.trunc(fallback), lo, hi);
}

function formatSignedPlain(val: number, digits = 3): string {
  if (!Number.isFinite(val)) return '—';
  const clean = Math.abs(val) < 0.5 * Math.pow(10, -digits) ? 0 : val;
  return `${clean < 0 ? '−' : ''}${Math.abs(clean).toFixed(digits)}`;
}

function formatSignedTex(val: number, digits = 3): string {
  if (!Number.isFinite(val)) return '\\text{—}';
  const clean = Math.abs(val) < 0.5 * Math.pow(10, -digits) ? 0 : val;
  return `${clean < 0 ? '-' : ''}${Math.abs(clean).toFixed(digits)}`;
}

function formatCompactVal(val: number, digits = 3): string {
  if (!Number.isFinite(val)) return '—';
  if (val === 0) return '0';
  const av = Math.abs(val);
  return av >= 1e4 || av < 1e-3 ? formatScientific(val, 2) : formatSignedPlain(val, digits);
}

function formatCompactTex(val: number, digits = 3): string {
  if (!Number.isFinite(val)) return '\\text{—}';
  if (val === 0) return '0';
  const av = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  if (av >= 1e4 || av < 1e-3) {
    const exp = Math.floor(Math.log10(av));
    return `${sign}${(av / Math.pow(10, exp)).toFixed(2)}\\times 10^{${exp}}`;
  }
  const clean = av < 0.5 * Math.pow(10, -digits) ? 0 : av;
  return `${clean === 0 ? '' : sign}${clean.toFixed(digits)}`;
}

function formatLog10MagTex(log10Val: number, digits = 2): string {
  if (!Number.isFinite(log10Val)) return '\\text{—}';
  const exp = Math.floor(log10Val);
  return `${Math.pow(10, log10Val - exp).toFixed(digits)}\\times 10^{${exp}}`;
}

function buildLinearTicks(lo: number, hi: number, step: number): readonly number[] {
  const ticks: number[] = [];
  if (!(step > 0) || !Number.isFinite(lo) || !Number.isFinite(hi) || hi < lo) return ticks;
  const count = Math.round((hi - lo) / step);
  for (let i = 0; i <= count; i += 1) ticks.push(Math.round((lo + i * step) * 1e6) / 1e6);
  return ticks;
}

/* ============================================================================
 * fig-42-01 検算用純関数：ランダウの定理のテイラー円板と実特異点
 * ============================================================================ */

export const LANDAU_K_MAX = 60;
export const LANDAU_R_TICK_MIN = 8; // r = 0.40
export const LANDAU_R_TICK_MAX = 24; // r = 1.20
export const LANDAU_R_TICK_DEFAULT = 16; // r = 0.80
export const LANDAU_RATIO_STEP_MIN = 2; // h/r = 0.050
export const LANDAU_RATIO_STEP_MAX = 19; // h/r = 0.475
export const LANDAU_RATIO_STEP_BOUNDARY = 10; // h/r = 0.250 (h = r/4)
export const LANDAU_RATIO_STEP_DEFAULT = 15; // h/r = 0.375
export const LANDAU_J_MIN = 0;
export const LANDAU_J_MAX = 40;
export const LANDAU_J_DEFAULT = 8;

export type LandauRegime = 'convergent' | 'boundary' | 'divergent';

export interface LandauTaylorData {
  readonly r: number;
  readonly hOverR: number;
  readonly sigma: number;
  readonly R: number;
  readonly h: number;
  readonly sigmaMinusH: number;
  readonly alpha: number; // 1 - (sigma - h) = h - r/4
  readonly maxJ: number;
  readonly regime: LandauRegime;
  readonly directSums: readonly number[];
  readonly taylorSums: readonly number[];
  readonly directLog10Points: readonly (readonly [number, number])[];
  readonly taylorLog10Points: readonly (readonly [number, number])[];
  readonly directAtMaxK: number;
  readonly taylorAtMaxK: number;
  readonly log10DirectAtMaxK: number;
  readonly log10TaylorAtMaxK: number;
  readonly taylorRatioAtMaxK: number;
  readonly exactLimit: number | null;
  readonly log10ExactLimit: number | null;
  readonly yDomain: readonly [number, number];
  readonly yTicks: readonly number[];
}

/**
 * 具体例 F(s) = Σ_{k≥0} 2^{k(1-s)} について K = 0..60 の直接部分和と
 * σ = 1 + r/4 まわりの h 展開を内側 j = 0..J で切った部分和を算出する。
 * h = r/4（h/r = 0.25）は正確に判定し、等号なら直接部分和を厳密に K + 1 とする。
 */
export function computeLandauTaylorData(
  rInput: number,
  hOverRInput: number,
  maxJInput: number
): LandauTaylorData {
  const r = Number.isFinite(rInput) ? clamp(rInput, 0.4, 1.2) : 0.8;
  const hOverR = Number.isFinite(hOverRInput) ? clamp(hOverRInput, 0.05, 0.475) : 0.375;
  const maxJ = Number.isFinite(maxJInput)
    ? clamp(Math.trunc(maxJInput), LANDAU_J_MIN, LANDAU_J_MAX)
    : LANDAU_J_DEFAULT;

  const isBoundary = Math.abs(hOverR - 0.25) <= 1e-12;
  const regime: LandauRegime = isBoundary ? 'boundary' : hOverR < 0.25 ? 'convergent' : 'divergent';

  const sigma = 1 + r / 4;
  const R = r / 2;
  const h = r * hOverR;
  const alpha = isBoundary ? 0 : r * (hOverR - 0.25);
  const sigmaMinusH = isBoundary ? 1 : 1 - alpha;

  const directSums: number[] = [];
  const taylorSums: number[] = [];
  const directLog10Points: Array<readonly [number, number]> = [];
  const taylorLog10Points: Array<readonly [number, number]> = [];

  let dirAcc = 0;
  let tayAcc = 0;

  for (let k = 0; k <= LANDAU_K_MAX; k += 1) {
    dirAcc = isBoundary ? k + 1 : dirAcc + Math.pow(2, k * alpha);

    const wk = Math.pow(2, -k * r * 0.25); // 2^{k(1 - sigma)}
    const xk = k * h * Math.LN2;
    let inner = 1;
    let term = 1;
    for (let j = 1; j <= maxJ; j += 1) {
      term *= xk / j;
      inner += term;
    }
    tayAcc += wk * inner;

    directSums.push(dirAcc);
    taylorSums.push(tayAcc);
    directLog10Points.push([k, Math.log10(Math.max(1e-300, dirAcc))]);
    taylorLog10Points.push([k, Math.log10(Math.max(1e-300, tayAcc))]);
  }

  const directAtMaxK = directSums[LANDAU_K_MAX];
  const taylorAtMaxK = taylorSums[LANDAU_K_MAX];
  const log10DirectAtMaxK = directLog10Points[LANDAU_K_MAX][1];
  const log10TaylorAtMaxK = taylorLog10Points[LANDAU_K_MAX][1];
  const taylorRatioAtMaxK = directAtMaxK > 0 ? Math.min(1, taylorAtMaxK / directAtMaxK) : 0;

  let exactLimit: number | null = null;
  let log10ExactLimit: number | null = null;
  if (regime === 'convergent') {
    const denom = -Math.expm1(alpha * Math.LN2); // 1 - 2^alpha > 0
    if (denom > 0) {
      exactLimit = 1 / denom;
      log10ExactLimit = Math.log10(exactLimit);
    }
  }

  const peakLog = Math.max(log10DirectAtMaxK, log10ExactLimit ?? 0, 0.9);
  let yMax: number;
  let yStep: number;
  if (peakLog <= 1.25) {
    yMax = 1.5;
    yStep = 0.5;
  } else if (peakLog <= 2.15) {
    yMax = 2.5;
    yStep = 0.5;
  } else if (peakLog <= 3.45) {
    yMax = 4;
    yStep = 1;
  } else {
    yMax = Math.ceil(peakLog + 0.45);
    yStep = yMax > 6 ? 2 : 1;
  }

  return {
    r,
    hOverR,
    sigma,
    R,
    h,
    sigmaMinusH,
    alpha,
    maxJ,
    regime,
    directSums,
    taylorSums,
    directLog10Points,
    taylorLog10Points,
    directAtMaxK,
    taylorAtMaxK,
    log10DirectAtMaxK,
    log10TaylorAtMaxK,
    taylorRatioAtMaxK,
    exactLimit,
    log10ExactLimit,
    yDomain: [0, yMax],
    yTicks: buildLinearTicks(0, yMax, yStep)
  };
}

/* ============================================================================
 * fig-42-01 左図：複素平面の同縮尺 SVG（近接点ラベルを避け凡例へ整理）
 * ============================================================================ */

function LandauComplexPlaneSvg({
  r,
  sigma,
  R,
  sigmaMinusH,
  regime
}: {
  readonly r: number;
  readonly sigma: number;
  readonly R: number;
  readonly sigmaMinusH: number;
  readonly regime: LandauRegime;
}) {
  const uid = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const width = useContainerWidth(wrapRef, 420);
  const isCompact = width < 330;

  const geom = useMemo(() => {
    const W = isCompact ? 310 : 450;
    const H = isCompact ? 236 : 254;
    const padL = isCompact ? 40 : 46;
    const padR = isCompact ? 14 : 18;
    const padT = 18;
    const padB = 44;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    // 縦横 1 単位あたりのピクセル数を一致させる（同縮尺）
    const imHalf = 1.34;
    const pxPerUnit = plotH / (2 * imHalf);
    const reHalf = plotW / (2 * pxPerUnit);
    const reMin = 1.0 - reHalf;
    const reMax = 1.0 + reHalf;

    const mapX = (re: number) => padL + (re - reMin) * pxPerUnit;
    const mapY = (im: number) => padT + (imHalf - im) * pxPerUnit;

    const reTicks: number[] = [];
    for (let x = Math.ceil(reMin); x <= Math.floor(reMax); x += 1) reTicks.push(x);

    return {
      W,
      H,
      padL,
      padT,
      plotW,
      plotH,
      pxPerUnit,
      mapX,
      mapY,
      reTicks,
      imTicks: [-1, 0, 1] as const,
      tickFs: isCompact ? 10 : 10.8,
      labelFs: isCompact ? 10.5 : 11.4
    };
  }, [isCompact]);

  const clipId = `${uid}-cplane`;
  const xOne = geom.mapX(1);
  const yZero = geom.mapY(0);
  const xSigma = geom.mapX(sigma);
  const xTarget = geom.mapX(sigmaMinusH);
  const targetColor =
    regime === 'convergent'
      ? 'var(--p3-primary)'
      : regime === 'boundary'
        ? 'var(--p3-amber)'
        : 'var(--p3-rose)';

  return (
    <div ref={wrapRef} className="p3-svg-wrap">
      <svg
        className="p3-svg"
        viewBox={`0 0 ${geom.W} ${geom.H}`}
        role="img"
        aria-label={`複素平面の同縮尺図。Re(s)>1、中心 1 半径 ${r.toFixed(2)} の仮定円板、中心 σ=${sigma.toFixed(4)} 半径 R=${R.toFixed(3)} のテイラー円板、実点 σ−h=${sigmaMinusH.toFixed(5)}`}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} />
          </clipPath>
        </defs>

        <rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} fill="var(--bg-sub)" />

        {geom.reTicks.map((xv) => {
          const px = geom.mapX(xv);
          return (
            <line
              key={`rg-${xv}`}
              x1={px}
              y1={geom.padT}
              x2={px}
              y2={geom.padT + geom.plotH}
              stroke={xv === 0 ? 'var(--p3-axis)' : 'var(--p3-grid)'}
              strokeWidth={xv === 0 ? 1.2 : 1}
            />
          );
        })}
        {geom.imTicks.map((yv) => {
          const py = geom.mapY(yv);
          return (
            <g key={`ig-${yv}`}>
              <line
                x1={geom.padL}
                y1={py}
                x2={geom.padL + geom.plotW}
                y2={py}
                stroke={yv === 0 ? 'var(--p3-axis)' : 'var(--p3-grid)'}
                strokeWidth={yv === 0 ? 1.25 : 1}
              />
              <text x={geom.padL - 6} y={py + 3.5} textAnchor="end" fontSize={geom.tickFs} fill="var(--text-sub)">
                {formatAxisTick(yv)}
              </text>
            </g>
          );
        })}

        <g clipPath={`url(#${clipId})`}>
          {/* 収束半平面 Re(s) > 1 と収束軸 Re(s) = 1 */}
          <rect
            x={xOne}
            y={geom.padT}
            width={Math.max(0, geom.padL + geom.plotW - xOne)}
            height={geom.plotH}
            fill="var(--p3-primary-soft)"
            opacity={0.58}
          />
          <line
            x1={xOne}
            y1={geom.padT}
            x2={xOne}
            y2={geom.padT + geom.plotH}
            stroke="var(--p3-primary)"
            strokeWidth={1.55}
            strokeDasharray="5 3"
          />
          {/* 仮定円板 D(1, r)（破線）と内側テイラー円板 D(σ, R)（実線） */}
          <circle
            cx={xOne}
            cy={yZero}
            r={r * geom.pxPerUnit}
            fill="var(--p3-amber-soft)"
            stroke="var(--p3-amber)"
            strokeWidth={1.85}
            strokeDasharray="6 3"
          />
          <circle
            cx={xSigma}
            cy={yZero}
            r={R * geom.pxPerUnit}
            fill="var(--p3-secondary-soft)"
            stroke="var(--p3-secondary)"
            strokeWidth={2}
          />
          {/* 実線分 [σ−h, σ] と 3 点（文字は被せず下の凡例へ） */}
          <line x1={xSigma} y1={yZero} x2={xTarget} y2={yZero} stroke={targetColor} strokeWidth={2.5} strokeLinecap="round" />
          <circle cx={xOne} cy={yZero} r={4.2} fill="var(--bg-main)" stroke="var(--p3-primary)" strokeWidth={2} />
          <circle cx={xSigma} cy={yZero} r={4.1} fill="var(--p3-secondary)" stroke="var(--bg-main)" strokeWidth={1.3} />
          <polygon
            points={`${xTarget},${yZero - 5.4} ${xTarget + 5.4},${yZero} ${xTarget},${yZero + 5.4} ${xTarget - 5.4},${yZero}`}
            fill={targetColor}
            stroke="var(--bg-main)"
            strokeWidth={1.3}
          />
        </g>

        <rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} fill="none" stroke="var(--border)" strokeWidth={1} />
        {geom.reTicks.map((xv) => (
          <text
            key={`rl-${xv}`}
            x={geom.mapX(xv)}
            y={geom.padT + geom.plotH + 21}
            textAnchor="middle"
            fontSize={geom.tickFs}
            fill="var(--text-sub)"
          >
            {formatAxisTick(xv)}
          </text>
        ))}
        <text x={geom.padL + geom.plotW / 2} y={geom.H - 5} textAnchor="middle" fontSize={geom.labelFs} fill="var(--text-sub)" className="p3-svg-math">
          Re(s)（同縮尺）
        </text>
        <text x={geom.padL + 6} y={geom.padT - 5} textAnchor="start" fontSize={geom.labelFs - 0.4} fill="var(--text-sub)" className="p3-svg-math">
          Im(s)
        </text>
      </svg>
    </div>
  );
}

/* ============================================================================
 * 対話型図解 42.1：ランダウの定理のテイラー円板と実特異点（fig-42-01）
 * ============================================================================ */

const FIG31_1_X_TICKS = [0, 10, 20, 30, 40, 50, 60] as const;

export function LandauTaylorDiskFigure() {
  const sliderRId = useId();
  const sliderRatioId = useId();
  const sliderJId = useId();

  // 整数刻みで保持し、h = r/4（ratioStep === 10）の境界判定を厳密に保つ
  const [rTick, setRTick] = useState<number>(LANDAU_R_TICK_DEFAULT);
  const [ratioStep, setRatioStep] = useState<number>(LANDAU_RATIO_STEP_DEFAULT);
  const [maxJ, setMaxJ] = useState<number>(LANDAU_J_DEFAULT);

  const safeRTick = clamp(Math.trunc(rTick), LANDAU_R_TICK_MIN, LANDAU_R_TICK_MAX);
  const safeRatioStep = clamp(Math.trunc(ratioStep), LANDAU_RATIO_STEP_MIN, LANDAU_RATIO_STEP_MAX);
  const safeJ = clamp(Math.trunc(maxJ), LANDAU_J_MIN, LANDAU_J_MAX);

  const r = safeRTick / 20;
  const hOverR = safeRatioStep / 40;
  const data = useMemo(() => computeLandauTaylorData(r, hOverR, safeJ), [r, hOverR, safeJ]);

  const rightSeries = useMemo<readonly PlotSeries[]>(
    () => [
      { id: 'direct', points: data.directLog10Points, color: 'primary', strokeWidth: 2.3 },
      { id: 'taylor', points: data.taylorLog10Points, color: 'rose', strokeWidth: 2.1, dash: '6 3' }
    ],
    [data.directLog10Points, data.taylorLog10Points]
  );

  const rightHLines = useMemo<readonly PlotGuideLine[]>(
    () =>
      data.log10ExactLimit === null
        ? []
        : [{ id: 'exact-lim', value: data.log10ExactLimit, color: 'secondary', strokeWidth: 1.45, dash: '3 3', label: `極限 log₁₀≈${data.log10ExactLimit.toFixed(2)}` }],
    [data.log10ExactLimit]
  );

  const rightMarkers = useMemo<readonly PlotMarker[]>(
    () => [
      { id: 'dir-end', x: LANDAU_K_MAX, y: data.log10DirectAtMaxK, color: 'primary', kind: 'dot', radius: 4.3 },
      { id: 'tay-end', x: LANDAU_K_MAX, y: data.log10TaylorAtMaxK, color: 'rose', kind: 'ring', radius: 4.3 }
    ],
    [data.log10DirectAtMaxK, data.log10TaylorAtMaxK]
  );

  const targetLegendColor =
    data.regime === 'convergent' ? 'primary' : data.regime === 'boundary' ? 'amber' : 'rose';

  const leftLegend: readonly LegendItem[] = [
    { id: 'half', kind: 'band', color: 'primary', label: <>収束半平面 <MathInline tex="\operatorname{Re}(s)>1" /></> },
    { id: 'assumed', kind: 'dashed', color: 'amber', label: <>仮定円板 <MathInline tex="D(1,r)" />（仮想）</> },
    { id: 'inner', kind: 'line', color: 'secondary', label: <>テイラー円板 <MathInline tex="D(\sigma,R)" /></> },
    { id: 's1', kind: 'ring', color: 'primary', label: <>実点 <MathInline tex="s=1" /></> },
    { id: 'sigma', kind: 'dot', color: 'secondary', label: <>中心 <MathInline tex="\sigma=1+r/4" /></> },
    { id: 'target', kind: 'dot', color: targetLegendColor, label: <>評価点 <MathInline tex="\sigma-h" />（ひし形）</> }
  ];

  const rightLegend: readonly LegendItem[] = [
    { id: 'dir', kind: 'line', color: 'primary', label: <>直接部分和 <MathInline tex="\log_{10} S_{\mathrm{dir}}(K)" /></> },
    { id: 'tay', kind: 'dashed', color: 'rose', label: <>打切り <MathInline tex="h" /> 展開（<MathInline tex={`j\\le ${safeJ}`} />）</> },
    ...(data.log10ExactLimit !== null
      ? [{ id: 'lim', kind: 'dotted' as const, color: 'secondary' as const, label: <>収束極限 <MathInline tex="F(\sigma-h)" /></> }]
      : [])
  ];

  const regimePill =
    data.regime === 'convergent'
      ? { cls: 'is-ok', text: '収束側：h < r/4（σ − h > 1）' }
      : data.regime === 'boundary'
        ? { cls: 'is-amber', text: '境界：h = r/4（σ − h = 1、直接部分和 = K + 1）' }
        : { cls: 'is-warn', text: '発散側：h > r/4（σ − h < 1、仮定円板内だが発散）' };

  const handleReset = () => {
    setRTick(LANDAU_R_TICK_DEFAULT);
    setRatioStep(LANDAU_RATIO_STEP_DEFAULT);
    setMaxJ(LANDAU_J_DEFAULT);
  };

  return (
    <PartThreeFigure
      ariaLabel="図42.1 ランダウの定理のテイラー円板と実特異点の対話図解"
      title="図 42.1　ランダウの定理のテイラー円板と実特異点"
      subtitle={
        <>
          左図は収束軸 <MathInline tex="\sigma_c = 1" /> に対し、仮に <MathInline tex="1" /> の半径 <MathInline tex="r" /> 近傍へ正則延長できたとしたときの <MathInline tex="\sigma = 1 + r/4" />・半径 <MathInline tex="R = r/2" /> のテイラー円板です（右の具体例の実際の正則域ではありません）。右図は実際に <MathInline tex="s = 1" /> に極を持つ級数 <MathInline tex="F(s) = \sum_{k\ge 0} 2^{k(1-s)}" /> の <MathInline tex="K = 0..60" /> 部分和と内側 <MathInline tex="j = 0..J" /> 打切り展開を比較します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">
              現在：<MathInline tex={`r = ${r.toFixed(2)},\\; h/r = ${hOverR.toFixed(3)},\\; J = ${safeJ}`} />
            </span>
            <div className="p3-toolbar-actions">
              <span className={`p3-status-pill ${regimePill.cls}`}>{regimePill.text}</span>
            </div>
          </div>
        </div>
      }
      disclaimer={
        <>
          注意：左図の円板 <MathInline tex="D(1, r)" /> は背理法のための仮定領域であり、右図の{' '}
          <MathInline tex="F(s) = \sum_{k\ge 0} 2^{k(1-s)}" /> の実際の正則域ではありません（<MathInline tex="F(s)" /> は <MathInline tex="s = 1" /> に極を持ちます）。また右図の数値比較は表示範囲 <MathInline tex="K = 0..60" />・<MathInline tex="J \le 40" /> に限る具体例の観察であり、ランダウの定理の一般証明の代わりにはなりません。厳密な証明は本文の非負係数による二重級数の順序交換を参照してください。
        </>
      }
    >
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={<>複素平面の幾何（仮定円板 <MathInline tex="D(1,r)" /> と内側円板 <MathInline tex="D(\sigma,R)" />）</>}
          note="※仮定円板は背理法の仮想領域（実例の正則域ではない）"
          legend={leftLegend}
        >
          <LandauComplexPlaneSvg
            r={data.r}
            sigma={data.sigma}
            R={data.R}
            sigmaMinusH={data.sigmaMinusH}
            regime={data.regime}
          />
          <div className="ld-inspect-bar" aria-live="polite">
            <span className="p3-mono">
              σ={data.sigma.toFixed(4)} / R={data.R.toFixed(3)} / σ−h={data.sigmaMinusH.toFixed(5)}
            </span>
            <span
              className={`ld-inspect-detail ${
                data.regime === 'convergent' ? 'is-ok' : data.regime === 'boundary' ? 'is-amber' : 'is-rose'
              }`}
            >
              {data.regime === 'convergent'
                ? 'Re > 1（収束側）'
                : data.regime === 'boundary'
                  ? 's = 1 上（境界）'
                  : 'Re < 1 かつ D(σ,R) 内'}
            </span>
          </div>
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={<>具体例 <MathInline tex="F(s)=\sum_{k\ge 0} 2^{k(1-s)}" /> の部分和比較（<MathInline tex="K=0..60" />）</>}
          note="縦軸は常用対数 log₁₀（0→1、1→10、2→100）"
          legend={rightLegend}
        >
          <CartesianPlot
            ariaLabel={`横軸 K=0 から 60 における直接部分和と J=${safeJ} 打切り h 展開の常用対数 log10 比較`}
            xDomain={[0, LANDAU_K_MAX]}
            yDomain={data.yDomain}
            xTicks={FIG31_1_X_TICKS}
            yTicks={data.yTicks}
            xLabel="和の上限 K（0 .. 60）"
            yLabel="log₁₀(部分和)"
            hLines={rightHLines}
            series={rightSeries}
            markers={rightMarkers}
          />
          <div className="ld-inspect-bar" aria-live="polite">
            <span className="p3-mono">
              K=60：log₁₀直接≈{formatSignedPlain(data.log10DirectAtMaxK, 2)} / log₁₀展開≈{formatSignedPlain(data.log10TaylorAtMaxK, 2)}
            </span>
            <span
              className={`ld-inspect-detail ${
                data.regime === 'convergent' ? 'is-ok' : data.regime === 'boundary' ? 'is-amber' : 'is-warn'
              }`}
            >
              {data.regime === 'convergent'
                ? '上限あり（収束）'
                : data.regime === 'boundary'
                  ? '直接部分和 = K+1 = 61'
                  : 'K 増加で指数発散'}
            </span>
          </div>
        </PartThreePlotCard>
      </PartThreeColumns>

      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">
            操作：仮定半径 <MathInline tex="r" />・移動比 <MathInline tex="h/r" />・展開次数 <MathInline tex="J" />
          </h5>

          <div className="p3-control-block">
            <label htmlFor={sliderRId} className="p3-control-label">
              <span>仮定円板の半径 <MathInline tex="r" />（<MathInline tex="\sigma=1+r/4,\; R=r/2" />）</span>
              <span className="p3-mono">r = {r.toFixed(2)}</span>
            </label>
            <input
              id={sliderRId}
              type="range"
              className="p3-slider"
              min={LANDAU_R_TICK_MIN}
              max={LANDAU_R_TICK_MAX}
              step={1}
              value={safeRTick}
              onChange={(e) => setRTick(parseClampedInt(e.target.value, safeRTick, LANDAU_R_TICK_MIN, LANDAU_R_TICK_MAX))}
            />
            <div className="p3-slider-scale">
              <span>0.40</span><span>既定 0.80</span><span>1.20</span>
            </div>
          </div>

          <div className="p3-control-block">
            <label htmlFor={sliderRatioId} className="p3-control-label">
              <span>左向き幅の比 <MathInline tex="h/r" />（<MathInline tex="0 < h < R = 0.5r" />）</span>
              <span className="p3-mono">h/r = {hOverR.toFixed(3)}</span>
            </label>
            <input
              id={sliderRatioId}
              type="range"
              className="p3-slider"
              min={LANDAU_RATIO_STEP_MIN}
              max={LANDAU_RATIO_STEP_MAX}
              step={1}
              value={safeRatioStep}
              onChange={(e) =>
                setRatioStep(parseClampedInt(e.target.value, safeRatioStep, LANDAU_RATIO_STEP_MIN, LANDAU_RATIO_STEP_MAX))
              }
            />
            <div className="p3-slider-scale">
              <span>0.050</span><span>境界 0.250</span><span>0.475</span>
            </div>
          </div>

          <div className="p3-control-block">
            <label htmlFor={sliderJId} className="p3-control-label">
              <span>テイラー展開の打ち切り次数 <MathInline tex="J" />（内側 <MathInline tex="j=0..J" />）</span>
              <span className="p3-mono">J = {safeJ}</span>
            </label>
            <input
              id={sliderJId}
              type="range"
              className="p3-slider"
              min={LANDAU_J_MIN}
              max={LANDAU_J_MAX}
              step={1}
              value={safeJ}
              onChange={(e) => setMaxJ(parseClampedInt(e.target.value, safeJ, LANDAU_J_MIN, LANDAU_J_MAX))}
            />
            <div className="p3-slider-scale">
              <span>0</span><span>既定 8</span><span>40</span>
            </div>
          </div>

          <div className="p3-control-block">
            <div className="p3-btn-row" role="group" aria-label="図42.1 プリセット">
              <button
                type="button"
                className={`p3-chip-btn is-sm${safeRatioStep === 6 ? ' is-active' : ''}`}
                aria-pressed={safeRatioStep === 6}
                onClick={() => setRatioStep(6)}
              >
                収束側（h/r=0.150）
              </button>
              <button
                type="button"
                className={`p3-chip-btn is-sm${safeRatioStep === LANDAU_RATIO_STEP_BOUNDARY ? ' is-active' : ''}`}
                aria-pressed={safeRatioStep === LANDAU_RATIO_STEP_BOUNDARY}
                onClick={() => setRatioStep(LANDAU_RATIO_STEP_BOUNDARY)}
              >
                境界（h=r/4）
              </button>
              <button
                type="button"
                className={`p3-chip-btn is-sm${safeRatioStep === LANDAU_RATIO_STEP_DEFAULT && safeJ === 24 ? ' is-active' : ''}`}
                aria-pressed={safeRatioStep === LANDAU_RATIO_STEP_DEFAULT && safeJ === 24}
                onClick={() => {
                  setRatioStep(LANDAU_RATIO_STEP_DEFAULT);
                  setMaxJ(24);
                }}
              >
                発散側・高次（J=24）
              </button>
              <button type="button" className="p3-chip-btn is-sm is-reset" onClick={handleReset}>
                既定へ戻す
              </button>
            </div>
          </div>

          <p className="p3-help-note">
            <MathInline tex="h/r = 0.250" /> が収束軸 <MathInline tex="\sigma-h=1" /> 上の正確な境界です。発散側（<MathInline tex="h/r > 0.250" />）で <MathInline tex="J" /> を増やすと、非負項どうしの和である打切り展開が直接部分和を下から追い上げる様子が見えます。
          </p>
        </div>

        <div className="p3-card">
          <div className="p3-subhead">
            <span>幾何・部分和の読取（表示範囲 <MathInline tex="K=0..60" />）</span>
            <span
              className={`p3-kind-tag ${
                data.regime === 'convergent' ? 'is-exact' : data.regime === 'boundary' ? 'is-amber' : 'is-warn'
              }`}
            >
              {data.regime === 'convergent' ? '収束側' : data.regime === 'boundary' ? '境界 h=r/4' : '発散側'}
            </span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">円板の配置</dt>
              <dd className="ld-math-flow">
                <MathInline tex="\sigma = 1 + r/4" />
                <MathInline tex={`= ${data.sigma.toFixed(4)},`} />
                <MathInline tex={`R = r/2 = ${data.R.toFixed(3)}`} />
              </dd>
              <dd className="ld-math-flow">
                <MathInline tex={`h = ${data.h.toFixed(5)},`} />
                <MathInline tex={`\\sigma - h = ${data.sigmaMinusH.toFixed(5)}`} />
              </dd>
              <dd className="p3-readout-sub">
                <MathInline tex="0 < h < R" /> より <MathInline tex="\sigma-h \in D(\sigma, R) \subset D(1, r)" />（左端 <MathInline tex={`1 - r/4 = ${(1 - r / 4).toFixed(4)}`} />）
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">直接部分和（<MathInline tex="K=60" />）</dt>
              <dd className="ld-math-flow is-primary">
                <MathInline tex="S_{\mathrm{dir}}(60) =" />
                <MathInline tex="\sum_{k=0}^{60} 2^{k(1-\sigma+h)}" />
                <MathInline tex={data.regime === 'boundary' ? '= 61' : `\\approx ${formatCompactTex(data.directAtMaxK, 3)}`} />
              </dd>
              <dd className="p3-readout-sub">
                常用対数 <MathInline tex={`\\log_{10} S_{\\mathrm{dir}}(60) \\approx ${data.log10DirectAtMaxK.toFixed(3)}`} />
                {data.regime === 'boundary' ? (
                  '（境界 h = r/4 では各項が 1 なので厳密に K + 1、K = 60 で 61）'
                ) : data.exactLimit !== null ? (
                  `（収束極限 F(σ−h) ≈ ${formatCompactVal(data.exactLimit, 3)}）`
                ) : (
                  <>（公比 <MathInline tex="2^{1-\sigma+h} > 1" /> のため <MathInline tex="K \to \infty" /> で発散）</>
                )}
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">打切り <MathInline tex="h" /> 展開（<MathInline tex={`K=60,\\; J=${safeJ}`} />）</dt>
              <dd className="ld-math-flow is-rose">
                <MathInline tex="S_{\mathrm{tay}}(60,J) =" />
                <MathInline tex="\sum_{k=0}^{60} 2^{k(1-\sigma)}" />
                <MathInline tex={`\\sum_{j=0}^{${safeJ}} \\frac{(kh\\log 2)^j}{j!}`} />
                <MathInline tex={`\\approx ${formatCompactTex(data.taylorAtMaxK, 3)}`} />
              </dd>
              <dd className="p3-readout-sub">
                <MathInline tex={`\\log_{10} S_{\\mathrm{tay}} \\approx ${data.log10TaylorAtMaxK.toFixed(3)}`} />・直接和に対する比{' '}
                <MathInline tex={`S_{\\mathrm{tay}}/S_{\\mathrm{dir}} \\approx ${(data.taylorRatioAtMaxK * 100).toFixed(1)}\\%`} />
                （非負項のみのため常に <MathInline tex="S_{\mathrm{tay}} \le S_{\mathrm{dir}}" />）
              </dd>
            </div>
          </dl>

          <div className="p3-insight-box is-amber">
            <strong>仮定と実例の区別：</strong>
            左の <MathInline tex="D(1, r)" /> は「<MathInline tex="s=1" /> で正則と仮定した」仮想円板であり、右の <MathInline tex="F(s)" /> の正則域ではありません。すべての項が非負なので、もし <MathInline tex="\sigma-h < 1" /> で <MathInline tex="h" /> 展開が収束すると直接級数も収束してしまい矛盾します。
          </div>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}

/* ============================================================================
 * fig-43-01 検算用純関数：仮想の零点と片側上界（単一共役対モデル）
 * ============================================================================ */

export const ZERO_MODEL_U_MAX = 60;
export const ZERO_MODEL_BETA_TICK_MIN = 50; // β = 0.50
export const ZERO_MODEL_BETA_TICK_MAX = 90; // β = 0.90
export const ZERO_MODEL_BETA_TICK_DEFAULT = 75; // β = 0.75
export const ZERO_MODEL_TAU_TICK_MIN = 10; // τ = 1.0
export const ZERO_MODEL_TAU_TICK_MAX = 60; // τ = 6.0
export const ZERO_MODEL_TAU_TICK_DEFAULT = 30; // τ = 3.0（教材用仮値）
export const ZERO_MODEL_U_MIN = 6;
export const ZERO_MODEL_U_MAX_SLIDER = 40;
export const ZERO_MODEL_U_DEFAULT = 16;
export const ZERO_MODEL_RIGHT_Y_MIN = -1.25;
export const ZERO_MODEL_RIGHT_Y_MAX = 1.5;

export type ZeroModelPeakStatus = 'no-peak' | 'exceeds-one' | 'at-or-below-one';

export interface PhasePeakReading {
  readonly k: number;
  readonly u: number;
  readonly wValue: number;
  readonly log10W: number;
  readonly threshold: number;
  readonly cosCheck: number;
}

export interface ZeroPairModelData {
  readonly beta: number;
  readonly tau: number;
  readonly windowU: number;
  readonly windowStart: number;
  readonly windowEnd: number;
  readonly denomRe: number;
  readonly denomIm: number;
  readonly absDenom: number;
  readonly phi: number; // arg(ρ(1 - ρ))
  readonly log10AmpStart: number;
  readonly log10AmpEnd: number;
  readonly thresholdStart: number;
  readonly thresholdEnd: number;
  readonly uCrossOne: number | null;
  readonly oorInterval: readonly [number, number] | null; // 1/A(u) > 1.5 の区間
  readonly oorEntireWindow: boolean;
  readonly peaks: readonly PhasePeakReading[];
  readonly selectedPeak: PhasePeakReading | null;
  readonly peakStatus: ZeroModelPeakStatus;
  readonly leftLog10Points: readonly (readonly [number, number])[];
  readonly leftYDomain: readonly [number, number];
  readonly leftYTicks: readonly number[];
  readonly rightXTicks: readonly number[];
  readonly rightCosPoints: readonly (readonly [number, number])[];
  readonly rightThresholdPoints: readonly (readonly [number, number] | null)[];
  readonly rightOorPoints: readonly (readonly [number, number])[];
}

/**
 * 仮想の単純零点 ρ = β + iτ と共役対による寄与だけを x^{1/2} で割ったモデル
 *   W(u) = 2 exp((β - 1/2)u) Re[exp(iτu) / (ρ(1 - ρ))] = A(u) cos(τu - φ)
 * を u ∈ [0, 60] と窓 [U, 3U/2] で評価する純関数。
 */
export function computeZeroPairModelData(
  betaInput: number,
  tauInput: number,
  windowUInput: number
): ZeroPairModelData {
  const beta = Number.isFinite(betaInput) ? clamp(betaInput, 0.5, 0.9) : 0.75;
  const tau = Number.isFinite(tauInput) ? clamp(tauInput, 1, 6) : 3;
  const windowU = Number.isFinite(windowUInput)
    ? clamp(Math.round(windowUInput), ZERO_MODEL_U_MIN, ZERO_MODEL_U_MAX_SLIDER)
    : ZERO_MODEL_U_DEFAULT;

  const denomRe = beta * (1 - beta) + tau * tau;
  const denomIm = tau * (1 - 2 * beta);
  const absDenom = Math.hypot(denomRe, denomIm);
  const phi = Math.atan2(denomIm, denomRe);
  const delta = beta - 0.5;
  const lnBase = Math.log(2 / absDenom);

  const lnAmpAt = (u: number) => lnBase + delta * u;
  const log10AmpAt = (u: number) => lnAmpAt(u) / Math.LN10;
  const ampAt = (u: number) => Math.exp(lnAmpAt(u));
  const thresholdAt = (u: number) => Math.exp(-lnAmpAt(u));

  const windowStart = windowU;
  const windowEnd = 1.5 * windowU;
  const log10AmpStart = log10AmpAt(windowStart);
  const log10AmpEnd = log10AmpAt(windowEnd);
  const thresholdStart = thresholdAt(windowStart);
  const thresholdEnd = thresholdAt(windowEnd);
  const uCrossOne = delta > 1e-12 ? Math.log(absDenom / 2) / delta : null;

  // 閾値 1/A(u) が右図の上端（1.5）を超える区間を厳密に特定
  let oorInterval: readonly [number, number] | null = null;
  let uClip: number | null = null;
  if (thresholdStart > ZERO_MODEL_RIGHT_Y_MAX + 1e-12) {
    if (thresholdEnd > ZERO_MODEL_RIGHT_Y_MAX + 1e-12 || delta <= 1e-12) {
      oorInterval = [windowStart, windowEnd];
    } else {
      uClip = clamp(Math.log(absDenom / (2 * ZERO_MODEL_RIGHT_Y_MAX)) / delta, windowStart, windowEnd);
      oorInterval = [windowStart, uClip];
    }
  }
  const oorEntireWindow = oorInterval !== null && Math.abs(oorInterval[1] - windowEnd) <= 1e-9;

  // 窓 [U, 3U/2] 内の位相の山（τu - φ = 2πk）を列挙
  const twoPi = 2 * Math.PI;
  const kMin = Math.ceil((tau * windowStart - phi) / twoPi - 1e-11);
  const kMax = Math.floor((tau * windowEnd - phi) / twoPi + 1e-11);
  const peaks: PhasePeakReading[] = [];
  for (let k = kMin; k <= kMax; k += 1) {
    const rawU = (twoPi * k + phi) / tau;
    if (rawU >= windowStart - 1e-9 && rawU <= windowEnd + 1e-9) {
      const uk = clamp(rawU, windowStart, windowEnd);
      peaks.push({
        k,
        u: uk,
        wValue: ampAt(uk),
        log10W: log10AmpAt(uk),
        threshold: thresholdAt(uk),
        cosCheck: Math.cos(tau * uk - phi)
      });
    }
  }

  const selectedPeak = peaks.length > 0 ? peaks[peaks.length - 1] : null;
  const peakStatus: ZeroModelPeakStatus =
    selectedPeak === null ? 'no-peak' : selectedPeak.log10W > 1e-12 ? 'exceeds-one' : 'at-or-below-one';

  // 左図（u ∈ [0, 60]）の log10 A(u) 曲線と動的 Y 目盛
  const leftLog10Points: Array<readonly [number, number]> = [];
  for (let i = 0; i <= 120; i += 1) {
    const u = (ZERO_MODEL_U_MAX * i) / 120;
    leftLog10Points.push([u, log10AmpAt(u)]);
  }
  const leftYMin = Math.min(-1.5, Math.floor(Math.min(log10AmpAt(0), 0) - 0.3));
  const rawMax = Math.max(1.5, Math.max(log10AmpAt(ZERO_MODEL_U_MAX), 0) + 0.5);
  const leftYStep = rawMax - leftYMin > 8 ? 2 : 1;
  const leftYMinAligned = Math.floor(leftYMin / leftYStep) * leftYStep;
  const leftYMaxAligned = Math.ceil(rawMax / leftYStep) * leftYStep;

  // 右図（窓 [U, 3U/2]）の標本グリッド（全位相の山と上端交点 uClip を含む）
  const baseSamples = clamp(Math.ceil(((tau * (windowEnd - windowStart)) / twoPi) * 36), 220, 680);
  const uGrid: number[] = [];
  for (let i = 0; i <= baseSamples; i += 1) uGrid.push(windowStart + ((windowEnd - windowStart) * i) / baseSamples);
  for (const pk of peaks) uGrid.push(pk.u);
  if (uClip !== null) uGrid.push(uClip);
  uGrid.sort((a, b) => a - b);

  const rightCosPoints: Array<readonly [number, number]> = [];
  const rightThresholdPoints: Array<readonly [number, number] | null> = [];
  let prevU = Number.NEGATIVE_INFINITY;
  for (const u of uGrid) {
    if (u - prevU <= 1e-9) continue;
    prevU = u;
    rightCosPoints.push([u, Math.cos(tau * u - phi)]);
    const thr = thresholdAt(u);
    rightThresholdPoints.push(
      thr <= ZERO_MODEL_RIGHT_Y_MAX + 1e-9 ? [u, Math.min(ZERO_MODEL_RIGHT_Y_MAX, thr)] : null
    );
  }

  const rightOorPoints: Array<readonly [number, number]> =
    oorInterval !== null
      ? [[oorInterval[0], ZERO_MODEL_RIGHT_Y_MAX - 0.02], [oorInterval[1], ZERO_MODEL_RIGHT_Y_MAX - 0.02]]
      : [];

  const quarter = (windowEnd - windowStart) / 4;
  return {
    beta,
    tau,
    windowU,
    windowStart,
    windowEnd,
    denomRe,
    denomIm,
    absDenom,
    phi,
    log10AmpStart,
    log10AmpEnd,
    thresholdStart,
    thresholdEnd,
    uCrossOne,
    oorInterval,
    oorEntireWindow,
    peaks,
    selectedPeak,
    peakStatus,
    leftLog10Points,
    leftYDomain: [leftYMinAligned, leftYMaxAligned],
    leftYTicks: buildLinearTicks(leftYMinAligned, leftYMaxAligned, leftYStep),
    rightXTicks: [windowStart, windowStart + quarter, windowStart + 2 * quarter, windowStart + 3 * quarter, windowEnd],
    rightCosPoints,
    rightThresholdPoints,
    rightOorPoints
  };
}

/* ============================================================================
 * 対話型図解 43.1：仮想の零点と片側上界（fig-43-01）
 * ============================================================================ */

const FIG31_2_LEFT_X_TICKS = [0, 10, 20, 30, 40, 50, 60] as const;
const FIG31_2_RIGHT_Y_TICKS = [-1, -0.5, 0, 0.5, 1, 1.5] as const;
const ZERO_MODEL_BOUNDARY_EPS = 0.01;

function isNearZeroModelBoundary(amp: number, threshold: number): boolean {
  return (
    Math.abs(amp - 1) < ZERO_MODEL_BOUNDARY_EPS ||
    Math.abs(threshold - 1) < ZERO_MODEL_BOUNDARY_EPS ||
    Math.abs(threshold - ZERO_MODEL_RIGHT_Y_MAX) < ZERO_MODEL_BOUNDARY_EPS
  );
}

function formatClipU(uClip: number, lo: number, hi: number): string {
  const edgeDist = Math.min(Math.abs(uClip - lo), Math.abs(hi - uClip));
  if (edgeDist < 0.005) return uClip.toFixed(4);
  if (edgeDist < 0.05) return uClip.toFixed(3);
  return uClip.toFixed(2);
}

export function LandauZeroModelFigure() {
  const sliderBetaId = useId();
  const sliderTauId = useId();
  const sliderUId = useId();

  const [betaTick, setBetaTick] = useState<number>(ZERO_MODEL_BETA_TICK_DEFAULT);
  const [tauTick, setTauTick] = useState<number>(ZERO_MODEL_TAU_TICK_DEFAULT);
  const [windowU, setWindowU] = useState<number>(ZERO_MODEL_U_DEFAULT);

  const safeBetaTick = clamp(Math.trunc(betaTick), ZERO_MODEL_BETA_TICK_MIN, ZERO_MODEL_BETA_TICK_MAX);
  const safeTauTick = clamp(Math.trunc(tauTick), ZERO_MODEL_TAU_TICK_MIN, ZERO_MODEL_TAU_TICK_MAX);
  const safeU = clamp(Math.trunc(windowU), ZERO_MODEL_U_MIN, ZERO_MODEL_U_MAX_SLIDER);

  const beta = safeBetaTick / 100;
  const tau = safeTauTick / 10;
  const data = useMemo(() => computeZeroPairModelData(beta, tau, safeU), [beta, tau, safeU]);

  const leftBands = useMemo<readonly PlotBand[]>(
    () => [{ id: 'win-band', x0: data.windowStart, x1: data.windowEnd, color: 'amber' }],
    [data.windowStart, data.windowEnd]
  );

  const leftHLines = useMemo<readonly PlotGuideLine[]>(
    () => [{ id: 'amp-one', value: 0, color: 'rose', strokeWidth: 1.55, dash: '5 3', label: '振幅 1 (log₁₀=0)' }],
    []
  );

  const leftSeries = useMemo<readonly PlotSeries[]>(
    () => [{ id: 'log10-amp', points: data.leftLog10Points, color: 'primary', strokeWidth: 2.3 }],
    [data.leftLog10Points]
  );

  const leftMarkers = useMemo<readonly PlotMarker[]>(() => {
    if (!data.selectedPeak) return [];
    return [
      {
        id: 'peak-amp',
        x: data.selectedPeak.u,
        y: data.selectedPeak.log10W,
        color: data.peakStatus === 'exceeds-one' ? 'secondary' : 'amber',
        kind: 'diamond',
        radius: 4.7
      }
    ];
  }, [data.selectedPeak, data.peakStatus]);

  const rightBands = useMemo<readonly PlotBand[]>(
    () => (data.oorInterval ? [{ id: 'thr-oor', x0: data.oorInterval[0], x1: data.oorInterval[1], color: 'rose' }] : []),
    [data.oorInterval]
  );

  const rightHLines = useMemo<readonly PlotGuideLine[]>(
    () => [{ id: 'cos-top', value: 1, color: 'muted', strokeWidth: 1.2, dash: '3 3', label: '余弦の山 = 1' }],
    []
  );

  const rightVLines = useMemo<readonly PlotGuideLine[]>(
    () =>
      data.selectedPeak
        ? [{ id: 'peak-u', value: data.selectedPeak.u, color: 'amber', strokeWidth: 1.35, dash: '4 3', label: `u*≈${data.selectedPeak.u.toFixed(1)}` }]
        : [],
    [data.selectedPeak]
  );

  const rightSeries = useMemo<readonly PlotSeries[]>(() => {
    const out: PlotSeries[] = [
      { id: 'cos-wave', points: data.rightCosPoints, color: 'primary', strokeWidth: 2.05 },
      { id: 'thr-curve', points: data.rightThresholdPoints, color: 'rose', strokeWidth: 2.15, dash: '6 3' }
    ];
    if (data.rightOorPoints.length >= 2) {
      out.push({ id: 'thr-oor-edge', points: data.rightOorPoints, color: 'warn', strokeWidth: 2.4, dash: '3 3' });
    }
    return out;
  }, [data.rightCosPoints, data.rightThresholdPoints, data.rightOorPoints]);

  const rightMarkers = useMemo<readonly PlotMarker[]>(() => {
    if (!data.selectedPeak) return [];
    const list: PlotMarker[] = [
      {
        id: 'peak-cos',
        x: data.selectedPeak.u,
        y: 1,
        color: data.peakStatus === 'exceeds-one' ? 'secondary' : 'amber',
        kind: 'diamond',
        radius: 4.8
      }
    ];
    if (data.selectedPeak.threshold <= ZERO_MODEL_RIGHT_Y_MAX) {
      list.push({ id: 'peak-thr', x: data.selectedPeak.u, y: data.selectedPeak.threshold, color: 'rose', kind: 'dot', radius: 4.2 });
    }
    return list;
  }, [data.selectedPeak, data.peakStatus]);

  const peakColor: 'secondary' | 'amber' = data.peakStatus === 'exceeds-one' ? 'secondary' : 'amber';

  const leftLegend: readonly LegendItem[] = [
    { id: 'amp', kind: 'line', color: 'primary', label: <>振幅の対数 <MathInline tex="\log_{10} A(u)" /></> },
    { id: 'one', kind: 'dashed', color: 'rose', label: <>水平線 <MathInline tex="A = 1" />（<MathInline tex="\log_{10}=0" />）</> },
    { id: 'win', kind: 'band', color: 'amber', label: <>観察窓 <MathInline tex="[U, 3U/2]" /></> },
    ...(data.selectedPeak ? [{ id: 'pk', kind: 'dot' as const, color: peakColor, label: <>読取に使う位相の山 <MathInline tex="u^*" /></> }] : [])
  ];

  const rightLegend: readonly LegendItem[] = [
    { id: 'wave', kind: 'line', color: 'primary', label: <>基準化した波 <MathInline tex="W(u)/A(u)=\cos(\tau u-\phi)" /></> },
    { id: 'thr', kind: 'dashed', color: 'rose', label: <>閾値 <MathInline tex="1/A(u)" />（1 未満なら山で <MathInline tex="W>1" />）</> },
    ...(data.oorInterval ? [{ id: 'oor', kind: 'band' as const, color: 'rose' as const, label: <>閾値 <MathInline tex="1/A(u) > 1.5" />（上端外）</> }] : []),
    ...(data.selectedPeak ? [{ id: 'pk-r', kind: 'dot' as const, color: peakColor, label: <>位相の山 <MathInline tex="u^*" />（ひし形）</> }] : [])
  ];

  const statusPill =
    data.peakStatus === 'no-peak'
      ? { cls: 'is-amber', text: '窓内に位相の山なし（この窓だけでは断定しない）' }
      : data.peakStatus === 'exceeds-one'
        ? { cls: 'is-ok', text: '位相の山で W(u*) > 1（この共役対モデルのみで超過）' }
        : { cls: 'is-info', text: '位相の山で W(u*) ≤ 1（1 を超えないとは断定しない）' };

  const yLog10 = data.windowStart / Math.LN10;
  const y32Log10 = data.windowEnd / Math.LN10;

  const ampStart = Math.pow(10, data.log10AmpStart);
  const ampEnd = Math.pow(10, data.log10AmpEnd);
  const startHighPrecision = isNearZeroModelBoundary(ampStart, data.thresholdStart);
  const endHighPrecision = isNearZeroModelBoundary(ampEnd, data.thresholdEnd);
  const peakHighPrecision =
    data.selectedPeak !== null &&
    isNearZeroModelBoundary(data.selectedPeak.wValue, data.selectedPeak.threshold);

  const startLogDigits = startHighPrecision ? 6 : 3;
  const endLogDigits = endHighPrecision ? 6 : 3;
  const startThrNoteDigits = startHighPrecision ? 6 : 2;
  const endThrNoteDigits = endHighPrecision ? 6 : 2;
  const peakDigits = peakHighPrecision ? 6 : 3;
  const peakBarThrDigits = peakHighPrecision
    ? 6
    : data.selectedPeak !== null && data.selectedPeak.threshold > ZERO_MODEL_RIGHT_Y_MAX
      ? 2
      : 3;

  const handleReset = () => {
    setBetaTick(ZERO_MODEL_BETA_TICK_DEFAULT);
    setTauTick(ZERO_MODEL_TAU_TICK_DEFAULT);
    setWindowU(ZERO_MODEL_U_DEFAULT);
  };

  return (
    <PartThreeFigure
      ariaLabel="図43.1 仮想の零点と片側上界の対話図解"
      title="図 43.1　仮想の零点と片側上界（単一共役対モデル）"
      subtitle={
        <>
          定理 43.1 の <MathInline tex="G(x) = \sum \Lambda(n)(x/n - 1)_+ - x\log x + (1 + \gamma_E)x" /> のメリン変換{' '}
          <MathInline tex="-\zeta'(s)/[\zeta(s)s(s-1)] - 1/(s-1)^2 + (1+\gamma_E)/(s-1)" /> を念頭に、実際の零点を主張せず<strong>仮想の単純零点</strong> <MathInline tex="\rho = \beta + i\tau" /> と共役 <MathInline tex="\bar\rho" /> の寄与だけを <MathInline tex="x^{1/2}" /> で割ったモデル <MathInline tex="W(u) = 2e^{(\beta-1/2)u}\operatorname{Re}[e^{i\tau u}/(\rho(1-\rho))]" />（<MathInline tex="u=\log x" />）を観察します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">
              仮定値：<MathInline tex={`\\rho = ${beta.toFixed(2)} + ${tau.toFixed(1)}i`} />・窓{' '}
              <MathInline tex={`[${data.windowStart}, ${formatAxisTick(data.windowEnd)}]`} />（<MathInline tex={`Y = e^{${safeU}}`} />）
            </span>
            <div className="p3-toolbar-actions">
              <span className={`p3-status-pill ${statusPill.cls}`}>{statusPill.text}</span>
            </div>
          </div>
        </div>
      }
      disclaimer="注意：本図は実際の ζ(s) の零点の存在を主張するものではなく、仮想の単一共役対（τ は教材用仮値）だけを取り出した模型です。位相の山は cos(τu−φ)=1 の点であり W(u) 自体の極大点とは限りません。窓内で W(u*) > 1 となっても、他の零点や残余項の相殺を含む G(x) 本体の証明にはなりません。定理 43.1 の厳密な証明は本文の高階微分とコーシーの評価式を参照してください。"
    >
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={<>振幅の増加 <MathInline tex="A(u) = 2e^{(\beta-1/2)u}/|\rho(1-\rho)|" />（<MathInline tex="u \in [0, 60]" />）</>}
          note="縦軸は常用対数 log₁₀（0 が振幅 1、1 が 10）"
          legend={leftLegend}
        >
          <CartesianPlot
            ariaLabel={`横軸 u=0 から 60 に対する振幅の常用対数 log10 A(u)、水平線 0、および窓 [${data.windowStart}, ${formatAxisTick(data.windowEnd)}]`}
            xDomain={[0, ZERO_MODEL_U_MAX]}
            yDomain={data.leftYDomain}
            xTicks={FIG31_2_LEFT_X_TICKS}
            yTicks={data.leftYTicks}
            xLabel="u = log x（0 .. 60）"
            yLabel="log₁₀ A(u)"
            bands={leftBands}
            hLines={leftHLines}
            series={leftSeries}
            markers={leftMarkers}
          />
          <div className="ld-inspect-bar" aria-live="polite">
            <span className="p3-mono">
              窓端 log₁₀A ≈ {formatSignedPlain(data.log10AmpStart, startLogDigits)} → {formatSignedPlain(data.log10AmpEnd, endLogDigits)}
            </span>
            <span className={`ld-inspect-detail ${data.log10AmpEnd > 0 ? 'is-ok' : 'is-amber'}`}>
              {data.uCrossOne !== null
                ? data.uCrossOne <= 0
                  ? '全 u ≥ 0 で A(u) ≥ 1'
                  : `A(u)=1 の交点 u≈${data.uCrossOne.toFixed(1)}`
                : `β=0.50 で一定（A≈${formatCompactVal(ampStart, startHighPrecision ? 6 : 3)}）`}
            </span>
          </div>
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={<>窓 <MathInline tex="[U, 3U/2]" /> の基準化波と閾値 <MathInline tex="1/A(u)" />（線形軸）</>}
          note={
            data.oorEntireWindow
              ? Math.abs(data.thresholdStart - data.thresholdEnd) < 1e-4
                ? `閾値 1/A(u) ≈ ${formatCompactVal(data.thresholdStart, startThrNoteDigits)} > 1.5（一定・窓全体で上端外）`
                : `閾値 1/A(u) ≈ ${formatCompactVal(data.thresholdEnd, endThrNoteDigits)}..${formatCompactVal(data.thresholdStart, startThrNoteDigits)} > 1.5（窓全体で上端外）`
              : data.oorInterval
                ? `約 u = ${formatClipU(data.oorInterval[1], data.windowStart, data.windowEnd)} で上端に達し、それより左では 1/A(u) > 1.5（上端外）`
                : '表示域 [−1.25, 1.5] 内に閾値が収まる'
          }
          legend={rightLegend}
        >
          <CartesianPlot
            ariaLabel={`窓 u=[${data.windowStart}, ${formatAxisTick(data.windowEnd)}] における基準化余弦波 cos(τu-φ) と閾値 1/A(u) の線形軸比較`}
            xDomain={[data.windowStart, data.windowEnd]}
            yDomain={[ZERO_MODEL_RIGHT_Y_MIN, ZERO_MODEL_RIGHT_Y_MAX]}
            xTicks={data.rightXTicks}
            yTicks={FIG31_2_RIGHT_Y_TICKS}
            xLabel={`観察窓 u ∈ [${data.windowStart}, ${formatAxisTick(data.windowEnd)}]`}
            yLabel="波・閾値（線形）"
            bands={rightBands}
            hLines={rightHLines}
            vLines={rightVLines}
            series={rightSeries}
            markers={rightMarkers}
          />
          <div className="ld-inspect-bar" aria-live="polite">
            <span className="p3-mono">
              {data.selectedPeak
                ? `位相の山 u*≈${data.selectedPeak.u.toFixed(2)}（窓内 ${data.peaks.length} 個）`
                : '窓内に位相の山（2πの倍数）なし'}
            </span>
            <span
              className={`ld-inspect-detail ${
                data.peakStatus === 'exceeds-one' ? 'is-ok' : data.peakStatus === 'no-peak' ? 'is-amber' : 'is-rose'
              }`}
            >
              {data.selectedPeak
                ? data.selectedPeak.threshold > ZERO_MODEL_RIGHT_Y_MAX
                  ? `1/A(u*)≈${formatCompactVal(data.selectedPeak.threshold, peakBarThrDigits)}（上端外 > 1.5）`
                  : `1/A(u*)≈${formatCompactVal(data.selectedPeak.threshold, peakBarThrDigits)}`
                : 'U や τ を広げると山が現れる'}
            </span>
          </div>
        </PartThreePlotCard>
      </PartThreeColumns>

      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">
            操作：仮想零点 <MathInline tex="\rho = \beta + i\tau" /> と観察窓 <MathInline tex="U" />
          </h5>

          <div className="p3-control-block">
            <label htmlFor={sliderBetaId} className="p3-control-label">
              <span>仮想零点の実部 <MathInline tex="\beta" />（成長率 <MathInline tex="\beta - 1/2" />）</span>
              <span className="p3-mono">β = {beta.toFixed(2)}</span>
            </label>
            <input
              id={sliderBetaId}
              type="range"
              className="p3-slider"
              min={ZERO_MODEL_BETA_TICK_MIN}
              max={ZERO_MODEL_BETA_TICK_MAX}
              step={1}
              value={safeBetaTick}
              onChange={(e) =>
                setBetaTick(parseClampedInt(e.target.value, safeBetaTick, ZERO_MODEL_BETA_TICK_MIN, ZERO_MODEL_BETA_TICK_MAX))
              }
            />
            <div className="p3-slider-scale">
              <span>0.50</span><span>既定 0.75</span><span>0.90</span>
            </div>
          </div>

          <div className="p3-control-block">
            <label htmlFor={sliderTauId} className="p3-control-label">
              <span>仮想零点の虚部 <MathInline tex="\tau" />（教材用仮値・振動の速さ）</span>
              <span className="p3-mono">τ = {tau.toFixed(1)}</span>
            </label>
            <input
              id={sliderTauId}
              type="range"
              className="p3-slider"
              min={ZERO_MODEL_TAU_TICK_MIN}
              max={ZERO_MODEL_TAU_TICK_MAX}
              step={1}
              value={safeTauTick}
              onChange={(e) =>
                setTauTick(parseClampedInt(e.target.value, safeTauTick, ZERO_MODEL_TAU_TICK_MIN, ZERO_MODEL_TAU_TICK_MAX))
              }
            />
            <div className="p3-slider-scale">
              <span>1.0</span><span>既定 3.0</span><span>6.0</span>
            </div>
          </div>

          <div className="p3-control-block">
            <label htmlFor={sliderUId} className="p3-control-label">
              <span>窓の左端 <MathInline tex="U" />（窓 <MathInline tex="[U, 3U/2]" />・<MathInline tex="Y = e^U" />）</span>
              <span className="p3-mono">U = {safeU}</span>
            </label>
            <input
              id={sliderUId}
              type="range"
              className="p3-slider"
              min={ZERO_MODEL_U_MIN}
              max={ZERO_MODEL_U_MAX_SLIDER}
              step={1}
              value={safeU}
              onChange={(e) => setWindowU(parseClampedInt(e.target.value, safeU, ZERO_MODEL_U_MIN, ZERO_MODEL_U_MAX_SLIDER))}
            />
            <div className="p3-slider-scale">
              <span>6</span><span>既定 16</span><span>40</span>
            </div>
          </div>

          <div className="p3-control-block">
            <div className="p3-btn-row" role="group" aria-label="図43.1 プリセット">
              <button
                type="button"
                className={`p3-chip-btn is-sm${safeBetaTick === 50 && safeTauTick === 30 && safeU === 16 ? ' is-active' : ''}`}
                aria-pressed={safeBetaTick === 50 && safeTauTick === 30 && safeU === 16}
                onClick={() => {
                  setBetaTick(50);
                  setTauTick(30);
                  setWindowU(16);
                }}
              >
                臨界線上（β=0.50）
              </button>
              <button
                type="button"
                className={`p3-chip-btn is-sm${safeBetaTick === 75 && safeTauTick === 10 && safeU === 6 ? ' is-active' : ''}`}
                aria-pressed={safeBetaTick === 75 && safeTauTick === 10 && safeU === 6}
                onClick={() => {
                  setBetaTick(75);
                  setTauTick(10);
                  setWindowU(6);
                }}
              >
                山なし窓（τ=1, U=6）
              </button>
              <button
                type="button"
                className={`p3-chip-btn is-sm${safeBetaTick === 54 && safeTauTick === 25 && safeU === 16 ? ' is-active' : ''}`}
                aria-pressed={safeBetaTick === 54 && safeTauTick === 25 && safeU === 16}
                onClick={() => {
                  setBetaTick(54);
                  setTauTick(25);
                  setWindowU(16);
                }}
              >
                山で 1 以下（β=0.54）
              </button>
              <button type="button" className="p3-chip-btn is-sm is-reset" onClick={handleReset}>
                既定へ戻す
              </button>
            </div>
          </div>

          <p className="p3-help-note">
            <MathInline tex="W(u) = A(u)\cos(\tau u - \phi)" /> なので、<MathInline tex="W(u) > 1" /> は「基準化した波 <MathInline tex="\cos(\tau u - \phi)" /> が閾値 <MathInline tex="1/A(u)" /> を上回ること」と同じです。
          </p>
        </div>

        <div className="p3-card">
          <div className="p3-subhead">
            <span>仮想共役対モデルの読取（表示窓 <MathInline tex={`[${data.windowStart}, ${formatAxisTick(data.windowEnd)}]`} />）</span>
            <span
              className={`p3-kind-tag ${
                data.peakStatus === 'exceeds-one' ? 'is-exact' : data.peakStatus === 'no-peak' ? 'is-amber' : 'is-approx'
              }`}
            >
              {data.peakStatus === 'exceeds-one' ? '山で W > 1' : data.peakStatus === 'no-peak' ? '位相の山なし' : '山で W ≤ 1'}
            </span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">仮想零点と位相ずれ</dt>
              <dd className="ld-math-flow">
                <MathInline tex={`\\rho = ${beta.toFixed(2)} + ${tau.toFixed(1)}i,`} />
                <MathInline tex={`|\\rho(1-\\rho)| \\approx ${data.absDenom.toFixed(3)}`} />
              </dd>
              <dd className="ld-math-flow">
                <MathInline tex="\phi = \arg(\rho(1-\rho))" />
                <MathInline tex={`\\approx ${formatSignedTex(data.phi, 3)}\\,\\mathrm{rad}`} />
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">観察窓（<MathInline tex="x = e^u" />）</dt>
              <dd className="ld-math-flow">
                <MathInline tex={`u \\in [${data.windowStart}, ${formatAxisTick(data.windowEnd)}],`} />
                <MathInline tex={`Y = e^{${safeU}}`} />
                <MathInline tex={`\\approx ${formatLog10MagTex(yLog10, 2)}`} />
              </dd>
              <dd className="p3-readout-sub">
                右端 <MathInline tex={`Y^{3/2} = e^{${formatAxisTick(data.windowEnd)}} \\approx ${formatLog10MagTex(y32Log10, 2)}`} />（{formatLog10Magnitude(yLog10, 2)} .. {formatLog10Magnitude(y32Log10, 2)}）
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">窓内の位相の山（<MathInline tex="\tau u - \phi = 2\pi k" />）</dt>
              {data.selectedPeak ? (
                <>
                  <dd className={`ld-math-flow ${data.peakStatus === 'exceeds-one' ? 'is-secondary' : 'is-amber'}`}>
                    <MathInline tex={`u^* \\approx ${data.selectedPeak.u.toFixed(3)}`} />
                    <MathInline tex={`(k=${data.selectedPeak.k}),`} />
                    <MathInline tex="W(u^*) = A(u^*)" />
                    <MathInline tex={`\\approx ${formatCompactTex(data.selectedPeak.wValue, peakDigits)}`} />
                  </dd>
                  <dd className="ld-math-flow is-rose">
                    <MathInline tex="1/A(u^*)" />
                    <MathInline tex={`\\approx ${formatCompactTex(data.selectedPeak.threshold, peakDigits)},`} />
                    <MathInline tex="\log_{10} W(u^*)" />
                    <MathInline tex={`\\approx ${formatSignedTex(data.selectedPeak.log10W, peakDigits)}`} />
                  </dd>
                  <dd className="p3-readout-sub">
                    {data.peakStatus === 'exceeds-one'
                      ? `窓内 ${data.peaks.length} 個の位相の山のうち u* で W(u*) > 1（閾値 1/A(u*) < 1）。この対だけのモデルでは 1 を上回りますが、G(x) 本体の証明ではありません。`
                      : `選んだ位相の山 u* では W(u*) ≤ 1（閾値 1/A(u*) ≥ 1${data.selectedPeak.threshold > ZERO_MODEL_RIGHT_Y_MAX ? '、右図の上端 1.5 より上' : ''}）です。これだけでは窓内全体やより大きい u で 1 を超えないとは断定できません。`}
                  </dd>
                </>
              ) : (
                <>
                  <dd className="p3-readout-val is-amber">この窓には位相の山なし（0 個）</dd>
                  <dd className="p3-readout-sub">
                    位相幅 <MathInline tex={`\\tau U/2 = ${((tau * safeU) / 2).toFixed(2)} < 2\\pi`} /> のため山が入らないことがあります。山が無いことだけでは <MathInline tex="W(u) \le 1" /> とも <MathInline tex="W(u) > 1" /> とも断定できません。
                  </dd>
                </>
              )}
            </div>
          </dl>

          <div className="p3-insight-box is-info">
            <strong>読み取りの注意点：</strong>
            ここでの山は余弦が <MathInline tex="1" /> になる<strong>位相の山</strong>であり、<MathInline tex="\beta > 0.5" /> では振幅が増えるため <MathInline tex="W(u)" /> 自体の極大点とは少しずれます。また複数零点の相殺を含む定理 43.1 の証明は、単一零点の波ではなく本文の高階微分で行います。
          </div>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
