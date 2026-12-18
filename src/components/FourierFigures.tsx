import { useCallback, useId, useMemo, useState } from 'react';
import { MathInline } from './Math';
import {
  CartesianPlot,
  DiscreteBarPlot,
  PartThreeColumns,
  PartThreeFigure,
  PartThreePlotCard,
  clamp,
  erfApprox,
  formatAxisTick,
  formatLog10Magnitude,
  formatScientific,
  formatSigned,
  normalizedSinc,
  type DiscreteBarItem,
  type LegendItem,
  type PlotBand,
  type PlotGuideLine,
  type PlotMarker,
  type PlotSeries
} from './PartThreePlot';

const TWO_PI = 2 * Math.PI;
const SQRT_PI = Math.sqrt(Math.PI);
const LOG10_E = Math.LOG10E;

/** ギブズ定数 G = (1/π) ∫_0^π (sin u)/u du − 1/2 ≈ 0.08948987223608364 */
const GIBBS_CONSTANT = 0.08948987223608364;

/** 切りの良い目盛り上限を作る補助関数 */
function niceCeiling(v: number, minVal = 1): number {
  const safe = Math.max(minVal, v);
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
  const step = (hi - lo) / count;
  const out: number[] = [];
  for (let i = 0; i <= count; i += 1) {
    const v = lo + step * i;
    out.push(Math.abs(v) < 1e-10 ? 0 : Number(v.toFixed(6)));
  }
  return out;
}

/* ============================================================================
 * 対話型図解 19.1：滑らかさと無限遠減衰のフーリエ双対性（fig-19-01）
 *   def-19-1（シュワルツ空間 S(R) とフーリエ変換）
 *   thm-19-1（微分と多項式乗算の交換則・S(R) の不変性）
 * ============================================================================ */

type Fig17PresetId = 'rect' | 'tri' | 'gauss' | 'hermite1';
type Fig17Mode = 'linear' | 'log';

interface Fig17PresetMeta {
  readonly id: Fig17PresetId;
  readonly label: string;
  readonly spaceTex: string;
  readonly freqTex: string;
  readonly regularity: string;
  readonly decayOrder: string;
  readonly inSchwartz: boolean;
  readonly isPureImaginaryFreq: boolean;
  readonly scalingRole: string;
}

const FIG17_PRESETS: readonly Fig17PresetMeta[] = [
  {
    id: 'rect',
    label: '矩形窓（不連続）',
    spaceTex: 'f(x) = \\mathbf{1}_{[-a, a]}(x)',
    freqTex: '\\widehat{f}(y) = \\frac{\\sin(2\\pi a y)}{\\pi y}',
    regularity: '区分的連続（x = ±a で不連続）',
    decayOrder: 'O(|y|⁻¹)（絶対可積分でない）',
    inSchwartz: false,
    isPureImaginaryFreq: false,
    scalingRole: 'a は半幅：a 増で空間拡幅・周波数縮小'
  },
  {
    id: 'tri',
    label: '三角窓（連続・折れ目あり）',
    spaceTex: 'f(x) = \\max\\!\\left(0,\\, 1 - \\frac{|x|}{a}\\right)',
    freqTex: '\\widehat{f}(y) = \\frac{1}{a}\\left(\\frac{\\sin(\\pi a y)}{\\pi y}\\right)^2',
    regularity: '連続・区分的 C¹（x = 0, ±a に角）',
    decayOrder: 'O(|y|⁻²)（絶対可積分）',
    inSchwartz: false,
    isPureImaginaryFreq: false,
    scalingRole: 'a は半幅：a 増で空間拡幅・周波数縮小'
  },
  {
    id: 'gauss',
    label: 'ガウス関数（S(ℝ)）',
    spaceTex: 'f(x) = e^{-\\pi a x^2}',
    freqTex: '\\widehat{f}(y) = a^{-1/2} e^{-\\pi y^2 / a}',
    regularity: 'C^∞(ℝ) かつ急減少（S(ℝ)）',
    decayOrder: 'O(e^{-πy²/a})（任意の冪より速い）',
    inSchwartz: true,
    isPureImaginaryFreq: false,
    scalingRole: 'a は指数係数：a 増で空間縮小・周波数拡幅'
  },
  {
    id: 'hermite1',
    label: '1次エルミート×ガウス（S(ℝ)）',
    spaceTex: 'f(x) = 2\\pi x\\, e^{-\\pi a x^2}',
    freqTex: '\\widehat{f}(y) = (-2\\pi i y)\\, a^{-3/2} e^{-\\pi y^2 / a}',
    regularity: 'C^∞(ℝ) かつ急減少（S(ℝ)）',
    decayOrder: 'O(|y| e^{-πy²/a})（任意の冪より速い）',
    inSchwartz: true,
    isPureImaginaryFreq: true,
    scalingRole: 'a は指数係数：a 増で空間縮小・周波数拡幅'
  }
];

const FIG17_DEFAULT_PRESET: Fig17PresetId = 'rect';
const FIG17_DEFAULT_A = 1.0;
const FIG17_DEFAULT_K = 2;
const FIG17_DEFAULT_MODE: Fig17Mode = 'linear';

/** 標準正規確率エルミート 3 次多項式 |(u^3 − 3u) e^{-u^2/2}| の厳密最大値 */
const C3_HERMITE_SUP =
  Math.sqrt(3 - Math.sqrt(6)) * Math.sqrt(6) * Math.exp(-(3 - Math.sqrt(6)) / 2);

function evalFig17Space(preset: Fig17PresetId, a: number, x: number): number {
  if (preset === 'rect') {
    return Math.abs(x) <= a ? 1 : 0;
  }
  if (preset === 'tri') {
    return Math.max(0, 1 - Math.abs(x) / a);
  }
  if (preset === 'gauss') {
    return Math.exp(-Math.PI * a * x * x);
  }
  return TWO_PI * x * Math.exp(-Math.PI * a * x * x);
}

/**
 * 正規化 sinc(u) = sin(πu)/(πu)。
 * 非零の整数引数では浮動小数点 sin(nπ) の桁落ち誤差を避けるため厳密 0 として扱う。
 */
function exactZeroSinc(u: number): number {
  const nearest = Math.round(u);
  if (nearest !== 0 && Math.abs(u - nearest) < 1e-12) {
    return 0;
  }
  return normalizedSinc(u);
}

/**
 * 周波数側のプロット対象実数値：
 * rect / tri / gauss は実関数 f̂(y)、hermite1 は純虚部 Im f̂(y) = −2πy a^{-3/2} e^{−πy²/a}。
 * rect / tri の y = 0 では連続補完値 2a, a をとる。
 */
function evalFig17FreqSigned(preset: Fig17PresetId, a: number, y: number): number {
  if (preset === 'rect') {
    return 2 * a * exactZeroSinc(2 * a * y);
  }
  if (preset === 'tri') {
    const s = exactZeroSinc(a * y);
    return a * s * s;
  }
  if (preset === 'gauss') {
    return Math.pow(a, -0.5) * Math.exp((-Math.PI * y * y) / a);
  }
  return -TWO_PI * y * Math.pow(a, -1.5) * Math.exp((-Math.PI * y * y) / a);
}

function evalFig17FreqAbs(preset: Fig17PresetId, a: number, y: number): number {
  return Math.abs(evalFig17FreqSigned(preset, a, y));
}

function evalFig17FreqSupYPower(preset: Fig17PresetId, a: number, k: number): number {
  if (preset === 'rect') {
    if (k === 0) return 2 * a;
    if (k === 1) return 1 / Math.PI;
    return Number.POSITIVE_INFINITY;
  }
  if (preset === 'tri') {
    if (k === 0) return a;
    if (k === 1) {
      // sup_{y>=0} y * a * (sin(πay)/(πay))^2 = (1/π) sup_{u>0} (sin^2 u)/u ≈ (1/π) * 0.7246113537767085
      return 0.7246113537767085 / Math.PI;
    }
    if (k === 2) return 1 / (Math.PI * Math.PI * a);
    return Number.POSITIVE_INFINITY;
  }
  if (preset === 'gauss') {
    if (k === 0) return Math.pow(a, -0.5);
    return Math.pow(a, -0.5) * Math.pow((k * a) / (TWO_PI * Math.E), k / 2);
  }
  // hermite1: 2π |y|^{k+1} a^{-3/2} e^{-π y^2 / a}
  const p = k + 1;
  return TWO_PI * Math.pow(a, -1.5) * Math.pow((p * a) / (TWO_PI * Math.E), p / 2);
}

function evalFig17SpaceDerivativeSup(
  preset: Fig17PresetId,
  a: number,
  k: number
): { readonly value: number | null; readonly note: string } {
  if (preset === 'rect') {
    if (k === 0) return { value: 1, note: '有界（x = ±a で跳び）' };
    return { value: null, note: '不連続のため古典導関数が存在しない' };
  }
  if (preset === 'tri') {
    if (k === 0) return { value: 1, note: '連続（x = 0, ±a に折れ目）' };
    if (k === 1) {
      return {
        value: null,
        note: `折れ目 x = 0, ±a で C¹ でない（0 < |x| < a で |f'| = ${(1 / a).toFixed(3)}、|x| > a で 0）`
      };
    }
    return { value: null, note: '2 階以上の導関数が存在しない' };
  }
  const s = Math.sqrt(TWO_PI * a);
  if (preset === 'gauss') {
    if (k === 0) return { value: 1, note: 'S(ℝ) 属（有限）' };
    if (k === 1) return { value: s * Math.exp(-0.5), note: 'S(ℝ) 属（有限）' };
    if (k === 2) return { value: TWO_PI * a, note: 'S(ℝ) 属（有限）' };
    return { value: C3_HERMITE_SUP * Math.pow(TWO_PI * a, 1.5), note: 'S(ℝ) 属（有限）' };
  }
  // hermite1: f(x) = 2π x e^{-π a x^2} = √(2π/a) * u e^{-u^2/2}
  const pref = Math.sqrt(TWO_PI / a);
  if (k === 0) return { value: pref * Math.exp(-0.5), note: 'S(ℝ) 属（有限）' };
  if (k === 1) return { value: TWO_PI, note: 'S(ℝ) 属（有限）' };
  if (k === 2) return { value: pref * (TWO_PI * a) * C3_HERMITE_SUP, note: 'S(ℝ) 属（有限）' };
  return { value: pref * Math.pow(TWO_PI * a, 1.5) * 3, note: 'S(ℝ) 属（有限）' };
}

export function SchwartzSmoothnessDecayFigure() {
  const uid = useId();
  const [preset, setPreset] = useState<Fig17PresetId>(FIG17_DEFAULT_PRESET);
  const [a, setA] = useState<number>(FIG17_DEFAULT_A);
  const [powerK, setPowerK] = useState<number>(FIG17_DEFAULT_K);
  const [showWeightedTail, setShowWeightedTail] = useState<boolean>(true);
  const [mode, setMode] = useState<Fig17Mode>(FIG17_DEFAULT_MODE);

  const meta = useMemo(
    () => FIG17_PRESETS.find((p) => p.id === preset) ?? FIG17_PRESETS[0],
    [preset]
  );

  const handleReset = useCallback(() => {
    setPreset(FIG17_DEFAULT_PRESET);
    setA(FIG17_DEFAULT_A);
    setPowerK(FIG17_DEFAULT_K);
    setShowWeightedTail(true);
    setMode(FIG17_DEFAULT_MODE);
  }, []);

  // 空間側データ（x ∈ [-6, 6]）
  const spaceData = useMemo(() => {
    const xMin = -6;
    const xMax = 6;
    const pts: Array<readonly [number, number] | null> = [];
    const markers: PlotMarker[] = [];

    if (preset === 'rect') {
      pts.push([xMin, 0], [-a, 0], null, [-a, 1], [a, 1], null, [a, 0], [xMax, 0]);
      markers.push(
        { id: 'r-l-in', x: -a, y: 1, color: 'primary', kind: 'dot', radius: 3.8 },
        { id: 'r-r-in', x: a, y: 1, color: 'primary', kind: 'dot', radius: 3.8 },
        { id: 'r-l-out', x: -a, y: 0, color: 'primary', kind: 'ring', radius: 3.8 },
        { id: 'r-r-out', x: a, y: 0, color: 'primary', kind: 'ring', radius: 3.8 }
      );
      return {
        points: pts,
        markers,
        yDomain: [-0.2, 1.3] as readonly [number, number],
        yTicks: [0, 0.5, 1]
      };
    }

    if (preset === 'tri') {
      pts.push([xMin, 0], [-a, 0], [0, 1], [a, 0], [xMax, 0]);
      markers.push(
        { id: 't-l', x: -a, y: 0, color: 'amber', kind: 'dot', radius: 3.4 },
        { id: 't-c', x: 0, y: 1, color: 'amber', kind: 'dot', radius: 3.6 },
        { id: 't-r', x: a, y: 0, color: 'amber', kind: 'dot', radius: 3.4 }
      );
      return {
        points: pts,
        markers,
        yDomain: [-0.2, 1.3] as readonly [number, number],
        yTicks: [0, 0.5, 1]
      };
    }

    const steps = 360;
    let maxAbs = 1;
    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      const fx = evalFig17Space(preset, a, x);
      pts.push([x, fx]);
      if (Math.abs(fx) > maxAbs) maxAbs = Math.abs(fx);
    }

    if (preset === 'gauss') {
      return {
        points: pts,
        markers,
        yDomain: [-0.2, 1.3] as readonly [number, number],
        yTicks: [0, 0.5, 1]
      };
    }

    const lim = niceCeiling(maxAbs * 1.15, 1);
    return {
      points: pts,
      markers,
      yDomain: [-lim, lim] as readonly [number, number],
      yTicks: makeLinearTicks(-lim, lim, 4)
    };
  }, [preset, a]);

  // 周波数側データ（y ∈ [-12, 12]）
  const freqData = useMemo(() => {
    const yMinX = -12;
    const yMaxX = 12;
    const steps = 600;
    const mainPts: Array<readonly [number, number]> = [];
    const weightedPts: Array<readonly [number, number]> = [];
    let peakMain = 0;
    let minMain = 0;
    let maxMain = 0;
    let peakWeighted12 = 0;

    for (let i = 0; i <= steps; i += 1) {
      const y = yMinX + ((yMaxX - yMinX) * i) / steps;
      const fy = evalFig17FreqSigned(preset, a, y);
      const wy = Math.pow(Math.abs(y), powerK) * Math.abs(fy);
      mainPts.push([y, fy]);
      weightedPts.push([y, wy]);
      if (Math.abs(fy) > peakMain) peakMain = Math.abs(fy);
      if (fy < minMain) minMain = fy;
      if (fy > maxMain) maxMain = fy;
      if (wy > peakWeighted12) peakWeighted12 = wy;
    }

    const supExact = evalFig17FreqSupYPower(preset, a, powerK);
    const isUnbounded = !Number.isFinite(supExact);
    // 非有界な |y|^k |f̂(y)| で本体波形が潰れないよう上限を制御する
    const capHi = isUnbounded
      ? niceCeiling(Math.max(peakMain * 2.2, 3.2), 1.5)
      : niceCeiling(Math.max(maxMain, showWeightedTail ? peakWeighted12 : 0) * 1.15, 1);
    const capLo =
      minMain < -1e-4 ? -niceCeiling(Math.abs(minMain) * 1.25, 0.5) : -Math.max(0.25, capHi * 0.14);
    const clippedOutOfFrame = showWeightedTail && peakWeighted12 > capHi;

    const series: PlotSeries[] = [
      {
        id: 'freq-main',
        points: mainPts,
        color: meta.isPureImaginaryFreq ? 'violet' : 'secondary',
        strokeWidth: 2.2
      }
    ];
    if (showWeightedTail) {
      series.push({
        id: 'freq-weighted',
        points: weightedPts,
        color: isUnbounded ? 'warn' : 'amber',
        strokeWidth: 1.75,
        dash: '5 3'
      });
    }

    const hLines: PlotGuideLine[] = [];
    if (showWeightedTail && Number.isFinite(supExact) && supExact <= capHi) {
      hLines.push({
        id: 'sup-line',
        value: supExact,
        color: 'amber',
        dash: '2 3',
        strokeWidth: 1.1,
        label: `sup = ${formatSigned(supExact, 3)}`
      });
    }

    return {
      series,
      hLines,
      yDomain: [capLo, capHi] as readonly [number, number],
      yTicks: makeLinearTicks(capLo, capHi, 4),
      peakWeighted12,
      supExact,
      isUnbounded,
      clippedOutOfFrame
    };
  }, [preset, a, powerK, showWeightedTail, meta.isPureImaginaryFreq]);

  // 対数減衰プロット（log|f̂(y)| vs log|y|, |y| ∈ [0.2, 12]）
  const logData = useMemo(() => {
    const yLo = 0.2;
    const yHi = 12;
    const uLo = Math.log(yLo);
    const uHi = Math.log(yHi);
    const floorLog = -18;
    const ceilLog = 3;
    const steps = 420;

    const logPts: Array<readonly [number, number] | null> = [];
    const envPts: Array<readonly [number, number] | null> = [];
    const refPts: Array<readonly [number, number] | null> = [];

    // 参照直線 −k log|y| + c0 の切片を |y|=1 の包絡値付近に合わせる
    const envAt1 =
      preset === 'rect'
        ? 1 / Math.PI
        : preset === 'tri'
          ? 1 / (Math.PI * Math.PI * a)
          : Math.max(evalFig17FreqAbs(preset, a, 1), 1e-4);
    const c0 = clamp(Math.log(envAt1) + 0.35, -6, 2.2);

    for (let i = 0; i <= steps; i += 1) {
      const u = uLo + ((uHi - uLo) * i) / steps;
      const y = Math.exp(u);
      const val = evalFig17FreqAbs(preset, a, y);
      if (val <= Math.exp(floorLog)) {
        logPts.push(null);
      } else {
        logPts.push([u, Math.log(val)]);
      }

      if (preset === 'rect') {
        envPts.push([u, Math.log(1 / (Math.PI * y))]);
      } else if (preset === 'tri') {
        envPts.push([u, Math.log(1 / (Math.PI * Math.PI * a * y * y))]);
      }

      refPts.push([u, -powerK * u + c0]);
    }

    const series: PlotSeries[] = [
      {
        id: 'log-abs-fhat',
        points: logPts,
        color: meta.isPureImaginaryFreq ? 'violet' : 'secondary',
        strokeWidth: 2.1
      },
      {
        id: 'log-ref-slope',
        points: refPts,
        color: 'amber',
        strokeWidth: 1.7,
        dash: '6 3'
      }
    ];
    if (envPts.length > 0) {
      series.push({
        id: 'log-envelope',
        points: envPts,
        color: 'rose',
        strokeWidth: 1.4,
        dash: '2 3'
      });
    }

    const tickYs = [0.25, 0.5, 1, 2, 4, 8, 12];
    const xTicks = tickYs.map((v) => Math.log(v));

    return {
      xDomain: [uLo, uHi] as readonly [number, number],
      yDomain: [floorLog, ceilLog] as readonly [number, number],
      xTicks,
      yTicks: [-18, -12, -6, 0, 3],
      series
    };
  }, [preset, a, powerK, meta.isPureImaginaryFreq]);

  const spaceDerivInfo = useMemo(
    () => evalFig17SpaceDerivativeSup(preset, a, powerK),
    [preset, a, powerK]
  );

  const atY12 = useMemo(() => {
    const fy = evalFig17FreqAbs(preset, a, 12);
    return {
      absFhat: fy,
      weighted: Math.pow(12, powerK) * fy
    };
  }, [preset, a, powerK]);

  const colRatio = mode === 'log' ? '1:0' : '1:1';
  const aSliderId = `${uid}-fig17-a`;
  const tailToggleId = `${uid}-fig17-tail`;

  const spaceLegend: LegendItem[] = [
    {
      id: 'l-fx',
      kind: 'line',
      color: 'primary',
      label: <MathInline tex={meta.spaceTex} />
    },
    ...(preset === 'rect'
      ? [
          {
            id: 'l-jump',
            kind: 'ring' as const,
            color: 'primary' as const,
            label: 'x = ±a の不連続（外側極限 0）'
          }
        ]
      : preset === 'tri'
        ? [
            {
              id: 'l-corner',
              kind: 'dot' as const,
              color: 'amber' as const,
              label: 'x = 0, ±a の折れ目（C¹ でない点）'
            }
          ]
        : [])
  ];

  const freqLegend: LegendItem[] = [
    {
      id: 'l-fhat',
      kind: 'line',
      color: meta.isPureImaginaryFreq ? 'violet' : 'secondary',
      label: meta.isPureImaginaryFreq ? (
        <>
          純虚部 <MathInline tex="\operatorname{Im}\widehat{f}(y)" />（
          <MathInline tex="\operatorname{Re}\widehat{f}\equiv 0" />）
        </>
      ) : preset === 'rect' ? (
        <>
          <MathInline tex="\widehat{f}(y)" />（<MathInline tex="y=0" /> は連続補完値{' '}
          <MathInline tex="2a" />）
        </>
      ) : preset === 'tri' ? (
        <>
          <MathInline tex="\widehat{f}(y)" />（<MathInline tex="y=0" /> は連続補完値{' '}
          <MathInline tex="a" />）
        </>
      ) : (
        <MathInline tex="\widehat{f}(y)" />
      )
    },
    ...(showWeightedTail
      ? [
          {
            id: 'l-wk',
            kind: 'dashed' as const,
            color: (freqData.isUnbounded ? 'warn' : 'amber') as 'warn' | 'amber',
            label: (
              <>
                <MathInline tex={`|y|^{${powerK}}|\\widehat{f}(y)|`} />（
                {freqData.isUnbounded ? '非有界' : '有界'}）
              </>
            )
          }
        ]
      : [])
  ];

  const logLegend: LegendItem[] = [
    {
      id: 'lg-fhat',
      kind: 'line',
      color: meta.isPureImaginaryFreq ? 'violet' : 'secondary',
      label: <MathInline tex="\log|\widehat{f}(y)|" />
    },
    {
      id: 'lg-slope',
      kind: 'dashed',
      color: 'amber',
      label: (
        <>
          参照直線 傾き <MathInline tex={`-${powerK}`} />（
          <MathInline tex={`-${powerK}\\log|y| + c`} />）
        </>
      )
    },
    ...(preset === 'rect' || preset === 'tri'
      ? [
          {
            id: 'lg-env',
            kind: 'dotted' as const,
            color: 'rose' as const,
            label:
              preset === 'rect' ? (
                <>
                  上包絡 <MathInline tex="\log(\frac{1}{\pi |y|})" />（傾き −1）
                </>
              ) : (
                <>
                  上包絡 <MathInline tex="\log(\frac{1}{\pi^2 a y^2})" />（傾き −2）
                </>
              )
          }
        ]
      : [])
  ];

  return (
    <PartThreeFigure
      ariaLabel="対話型図解 19.1：滑らかさと無限遠減衰のフーリエ双対性"
      title="対話型図解 19.1：滑らかさと無限遠減衰のフーリエ双対性"
      subtitle={
        <>
          空間側 <MathInline tex="f(x)" /> の滑らかさ（微分可能性）と周波数側{' '}
          <MathInline tex="\widehat{f}(y) = \int_{-\infty}^{\infty} f(x)e^{-2\pi i x y}\,dx" /> の無限遠減衰（定義 19.1・定理 19.1）を対比します。
          矩形窓・三角窓では <MathInline tex="a" /> を増やすと空間側が拡幅し周波数側が縮小するのに対し、ガウス系では指数係数{' '}
          <MathInline tex="e^{-\pi a x^2}" /> のため <MathInline tex="a" /> 増で空間側が縮小・周波数側が拡幅します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">関数プリセット</span>
            <div className="p3-toolbar-actions">
              <span className={`p3-status-pill ${meta.inSchwartz ? 'is-ok' : 'is-amber'}`}>
                {meta.inSchwartz ? 'S(ℝ) に属する（急減少・C∞）' : 'S(ℝ) に属さない'}
              </span>
              <button type="button" className="p3-chip-btn is-reset" onClick={handleReset}>
                初期値へ戻す
              </button>
            </div>
          </div>
          <div className="p3-btn-row" role="group" aria-label="関数プリセット選択">
            {FIG17_PRESETS.map((item) => {
              const active = item.id === preset;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`p3-chip-btn${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => setPreset(item.id)}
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
          <strong>矩形窓・三角窓・ガウス関数</strong>を順に切り替え、
          <MathInline tex="k = 2" /> や <MathInline tex="k = 3" /> で{' '}
          <MathInline tex="|y|^k|\widehat{f}(y)|" /> が有界に留まるか非有界になるか（矩形窓は{' '}
          <MathInline tex="k \ge 2" />、三角窓は <MathInline tex="k \ge 3" /> で山の列が際限なく増大する一方、零点列もあるため{' '}
          <MathInline tex="+\infty" /> への極限ではないこと）を比べましょう。
        </>,
        <>
          <strong>1次エルミート×ガウス</strong>（
          <MathInline tex="f(x)=2\pi x e^{-\pi a x^2}" />
          ）では、空間側の実奇関数が周波数側で純虚関数{' '}
          <MathInline tex="\widehat{f}(y)=(-2\pi i y)a^{-3/2}e^{-\pi y^2/a}" /> へ移り、なお{' '}
          <MathInline tex="\mathcal{S}(\mathbb{R})" /> に留まることを確かめましょう。
        </>,
        <>
          <strong>対数減衰プロット</strong>に切り替え、矩形窓の傾き −1、三角窓の傾き −2、およびガウス系の急落（両対数表示では横軸{' '}
          <MathInline tex="u=\log|y|" /> に対する放物線ではなく{' '}
          <MathInline tex="-(\pi/a)e^{2u}" /> に従う指数関数的急降下となり、あらゆる直線{' '}
          <MathInline tex="-k\log|y|" /> より下へ落ちる様子）を観察しましょう。
        </>
      ]}
      disclaimer={
        <>
          <strong>証明との区別：</strong>
          本図解は有限区間 <MathInline tex="[-12, 12]" /> 上で閉形式のフーリエ像を数値描画し、滑らかさと高周波減衰の双対性を直感的に確認するための実験です（矩形窓・三角窓の周波数式は{' '}
          <MathInline tex="y=0" /> でそれぞれ連続補完値 <MathInline tex="2a,\ a" /> をとります）。全実軸上の無限積分に対する定理 19.1（微分と多項式乗算の交換則・
          <MathInline tex="\mathcal{S}(\mathbb{R})" /> の不変性）の厳密な証明を代替するものではありません。
        </>
      }
    >
      {/* 上段グラフ */}
      {mode === 'linear' ? (
        <PartThreeColumns placement="top" ratio={colRatio}>
          <PartThreePlotCard
            heading={
              <>
                空間側 <MathInline tex={meta.spaceTex} />
              </>
            }
            note={meta.scalingRole}
            legend={spaceLegend}
          >
            <CartesianPlot
              ariaLabel={`空間側の関数 ${meta.label}、パラメータ a = ${a.toFixed(2)} のグラフ（x は -6 から 6）。${meta.regularity}。`}
              xDomain={[-6, 6]}
              yDomain={spaceData.yDomain}
              xTicks={[-6, -4, -2, 0, 2, 4, 6]}
              yTicks={spaceData.yTicks}
              xLabel="空間変数 x"
              yLabel="f(x)"
              series={[
                {
                  id: 'fx',
                  points: spaceData.points,
                  color: 'primary',
                  strokeWidth: 2.2,
                  areaToZero: preset !== 'hermite1'
                }
              ]}
              markers={spaceData.markers}
            />
          </PartThreePlotCard>

          <PartThreePlotCard
            heading={
              meta.isPureImaginaryFreq ? (
                <>
                  周波数側（純虚部） <MathInline tex="\operatorname{Im}\widehat{f}(y)" />
                </>
              ) : (
                <>
                  周波数側 <MathInline tex={meta.freqTex} />
                </>
              )
            }
            note={
              freqData.clippedOutOfFrame
                ? `|y|^${powerK}|f̂(y)| は非有界（極大の列が枠外へ増大；零点列あり）`
                : '描画区間 y ∈ [−12, 12]'
            }
            legend={freqLegend}
          >
            <CartesianPlot
              ariaLabel={`周波数側の像 ${meta.label}（${meta.isPureImaginaryFreq ? '純虚部 Im f̂(y)' : 'f̂(y)'}）と冪重み |y|^${powerK}|f̂(y)| のグラフ（y は -12 から 12）。減衰次数は ${meta.decayOrder}。`}
              xDomain={[-12, 12]}
              yDomain={freqData.yDomain}
              xTicks={[-12, -8, -4, 0, 4, 8, 12]}
              yTicks={freqData.yTicks}
              xLabel="周波数変数 y"
              yLabel={meta.isPureImaginaryFreq ? 'Im f̂(y)' : 'f̂(y)'}
              series={freqData.series}
              hLines={freqData.hLines}
            />
          </PartThreePlotCard>
        </PartThreeColumns>
      ) : (
        <PartThreeColumns placement="top" ratio="1:0">
          <PartThreePlotCard
            heading={
              <>
                対数減衰プロット：<MathInline tex="\log|\widehat{f}(y)|" /> 対{' '}
                <MathInline tex={`-${powerK}\\log|y|`} />
              </>
            }
            note="自然対数（|y| ∈ [0.2, 12]、下限 −18 で零点落ち込みを切断）"
            legend={logLegend}
          >
            <CartesianPlot
              ariaLabel={`対数減衰プロット：${meta.label}（a = ${a.toFixed(2)}）に対する log|f̂(y)| と参照直線 -${powerK} log|y| の比較。`}
              xDomain={logData.xDomain}
              yDomain={logData.yDomain}
              xTicks={logData.xTicks}
              yTicks={logData.yTicks}
              formatXTick={(u) => formatAxisTick(Math.exp(u))}
              xLabel="log |y|（目盛り数値は |y|）"
              yLabel="log |f̂(y)|"
              height={264}
              series={logData.series}
            />
          </PartThreePlotCard>
        </PartThreeColumns>
      )}

      {/* 下段：操作パネル & 数値読み取り（上段と同一列比率・gap: 14px） */}
      <PartThreeColumns placement="bottom" ratio={colRatio}>
        <div className="p3-card">
          <h5 className="p3-card-title">操作コントロール</h5>

          <div className="p3-control-block">
            <span className="p3-control-label">表示モード</span>
            <div className="p3-segmented" role="group" aria-label="表示モード切替">
              <button
                type="button"
                className={`p3-segmented-btn${mode === 'linear' ? ' is-active' : ''}`}
                aria-pressed={mode === 'linear'}
                onClick={() => setMode('linear')}
              >
                線形プロット（実関数とフーリエ像）
              </button>
              <button
                type="button"
                className={`p3-segmented-btn${mode === 'log' ? ' is-active' : ''}`}
                aria-pressed={mode === 'log'}
                onClick={() => setMode('log')}
              >
                対数減衰プロット（log|f̂| vs −k log|y|）
              </button>
            </div>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={aSliderId}>
              <span>
                幅・減衰パラメータ <MathInline tex="a" />
              </span>
              <span className="p3-mono">a = {a.toFixed(2)}</span>
            </label>
            <input
              id={aSliderId}
              type="range"
              className="p3-slider"
              min={0.25}
              max={4.0}
              step={0.05}
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
            />
            <div className="p3-slider-scale">
              <span>0.25</span>
              <span>1.00</span>
              <span>2.00</span>
              <span>4.00</span>
            </div>
            <p className="p3-help-note">{meta.scalingRole}</p>
          </div>

          <div className="p3-control-block">
            <span className="p3-control-label">
              <span>
                検証する冪指数 <MathInline tex="k" />
              </span>
              <span className="p3-mono">k = {powerK}</span>
            </span>
            <div className="p3-segmented" role="group" aria-label="検証する冪指数 k">
              {[0, 1, 2, 3].map((kv) => (
                <button
                  key={kv}
                  type="button"
                  className={`p3-segmented-btn${powerK === kv ? ' is-active' : ''}`}
                  aria-pressed={powerK === kv}
                  onClick={() => setPowerK(kv)}
                >
                  k = {kv}
                </button>
              ))}
            </div>
          </div>

          {mode === 'linear' ? (
            <div className="p3-control-block">
              <label
                className={`p3-toggle-label${showWeightedTail ? ' is-checked' : ''}`}
                htmlFor={tailToggleId}
              >
                <input
                  id={tailToggleId}
                  type="checkbox"
                  className="p3-toggle-input"
                  checked={showWeightedTail}
                  onChange={(e) => setShowWeightedTail(e.target.checked)}
                />
                <span>
                  <MathInline tex={`|y|^{${powerK}}|\\widehat{f}(y)|`} /> の裾野プロットを重ね描き
                </span>
              </label>
            </div>
          ) : null}
        </div>

        <div className="p3-card">
          <h5 className="p3-card-title">滑らかさ・半ノルム双対の読み取り</h5>

          <div className="p3-subhead">
            <span>空間側と周波数側の対応（定理 19.1）</span>
            <span className={`p3-kind-tag ${meta.inSchwartz ? 'is-exact' : 'is-amber'}`}>
              {meta.inSchwartz ? 'S(ℝ) 不変' : 'S(ℝ) 外'}
            </span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">空間側の正則性</dt>
              <dd className="p3-readout-val">{meta.regularity}</dd>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">周波数側の減衰次数</dt>
              <dd className="p3-readout-val is-secondary">{meta.decayOrder}</dd>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                空間側半ノルム <MathInline tex={`\\|f\\|_{0,${powerK}} = \\sup|f^{(${powerK})}|`} />
              </dt>
              <dd className="p3-readout-val is-primary">
                {spaceDerivInfo.value === null ? '存在しない' : formatSigned(spaceDerivInfo.value, 4)}
              </dd>
              <dd className="p3-readout-sub">{spaceDerivInfo.note}</dd>
            </div>
            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">
                周波数側 <MathInline tex={`\\sup_{y\\in\\mathbb{R}} |y|^{${powerK}}|\\widehat{f}(y)|`} />
              </dt>
              <dd
                className={`p3-readout-val ${freqData.isUnbounded ? 'is-warn' : 'is-secondary'}`}
              >
                {freqData.isUnbounded ? '∞（非有界）' : formatScientific(freqData.supExact, 3)}
              </dd>
              <dd className="p3-readout-sub">
                有限区間 |y| ≤ 12 の最大値：{formatScientific(freqData.peakWeighted12, 3)}（|y|=12 で{' '}
                {formatScientific(atY12.weighted, 2)}）
              </dd>
            </div>
          </dl>

          <div className={`p3-insight-box ${freqData.isUnbounded ? 'is-amber' : 'is-info'}`}>
            {preset === 'hermite1' ? (
              <>
                <strong>多項式乗算と微分の交換則：</strong>
                <MathInline tex="g_a(x) = e^{-\pi a x^2}" /> とおくと{' '}
                <MathInline tex="f(x) = 2\pi x g_a(x) = -\frac{1}{a}g_a'(x)" /> です。定理 19.1 の交換則により、前者から{' '}
                <MathInline tex="\widehat{f}(y) = i\,\frac{d}{dy}\widehat{g_a}(y)" />、後者から{' '}
                <MathInline tex="\widehat{f}(y) = -\frac{2\pi i y}{a}\widehat{g_a}(y)" /> を得ます。ともに純虚関数{' '}
                <MathInline tex="(-2\pi i y)a^{-3/2}e^{-\pi y^2/a}" /> に一致し、
                <MathInline tex="\mathcal{S}(\mathbb{R})" /> に留まります。
              </>
            ) : freqData.isUnbounded ? (
              preset === 'rect' ? (
                <>
                  <strong>非有界性の確認（矩形窓）：</strong>
                  <MathInline tex="|\sin(2\pi a y)| = 1" /> となる列に沿うと{' '}
                  <MathInline
                    tex={`|y|^{${powerK}}|\\widehat{f}(y)| = \\frac{${powerK - 1 === 1 ? '|y|' : `|y|^{${powerK - 1}}`}}{\\pi}`}
                  />{' '}
                  となるため <MathInline tex="k \ge 2" /> で非有界です。一方、
                  <MathInline tex="\sin(2\pi a y) = 0" /> となる零点列もあるため{' '}
                  <MathInline tex="|y|\to\infty" /> で <MathInline tex="+\infty" /> に収束する極限ではありません。
                </>
              ) : (
                <>
                  <strong>非有界性の確認（三角窓）：</strong>
                  <MathInline tex="\sin^2(\pi a y) = 1" /> となる列に沿うと{' '}
                  <MathInline
                    tex={`|y|^{${powerK}}|\\widehat{f}(y)| = \\frac{${powerK - 2 === 1 ? '|y|' : `|y|^{${powerK - 2}}`}}{\\pi^2 a}`}
                  />{' '}
                  となるため <MathInline tex="k \ge 3" /> で非有界です。一方、
                  <MathInline tex="\sin(\pi a y) = 0" /> となる零点列もあるため{' '}
                  <MathInline tex="|y|\to\infty" /> で <MathInline tex="+\infty" /> に収束する極限ではありません。
                </>
              )
            ) : (
              <>
                <strong>減衰の成立：</strong>
                現在の <MathInline tex={`k = ${powerK}`} /> では{' '}
                <MathInline tex={`|y|^{${powerK}}|\\widehat{f}(y)|`} /> は全実軸上で有界です。
                {preset === 'rect' ? (
                  <>
                    ただし <MathInline tex="k \ge 2" /> では <MathInline tex="|\sin(2\pi a y)| = 1" /> となる列に沿って{' '}
                    <MathInline tex="|y|^{k-1}/\pi" /> となり非有界になります（零点列もあるため{' '}
                    <MathInline tex="+\infty" /> への極限ではありません）。
                  </>
                ) : preset === 'tri' ? (
                  <>
                    ただし <MathInline tex="k \ge 3" /> では <MathInline tex="\sin^2(\pi a y) = 1" /> となる列に沿って{' '}
                    <MathInline tex="|y|^{k-2}/(\pi^2 a)" /> となり非有界になります（零点列もあるため{' '}
                    <MathInline tex="+\infty" /> への極限ではありません）。
                  </>
                ) : (
                  <>
                    <MathInline tex="f \in \mathcal{S}(\mathbb{R})" /> のため、あらゆる{' '}
                    <MathInline tex="k \ge 0" /> で有限に抑え込まれます。
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}

/* ============================================================================
 * 対話型図解 20.1：ガウス窓幅と周波数広がりの不確定性および反転復元（fig-20-01）
 *   thm-19-2（ガウス自己双対性・スケール変換）
 *   lem-20-1（ガウス近似単位元による収束）
 *   thm-20-1（フーリエ反転公式）
 *   thm-20-2（パーセバル・プランシュレル等式）
 * ============================================================================ */

type Fig18PresetId = 'gauss' | 'modulated' | 'tri' | 'rect';
type Fig18Mode = 'uncertainty' | 'inversion';

interface Fig18PresetMeta {
  readonly id: Fig18PresetId;
  readonly label: string;
  readonly spaceTex: string;
  readonly freqTex: string;
  readonly isComplexSpace: boolean;
  readonly isGaussianMinimum: boolean;
}

const FIG18_CARRIER_Y0 = 1.5;

const FIG18_PRESETS: readonly Fig18PresetMeta[] = [
  {
    id: 'gauss',
    label: 'ガウス関数',
    spaceTex: 'f(x) = e^{-\\pi a x^2}',
    freqTex: '\\widehat{f}(y) = a^{-1/2} e^{-\\pi y^2 / a}',
    isComplexSpace: false,
    isGaussianMinimum: true
  },
  {
    id: 'modulated',
    label: '変調ガウス波（波束）',
    spaceTex: 'f(x) = e^{2\\pi i y_0 x} e^{-\\pi a x^2}\\ (y_0 = 1.5)',
    freqTex: '\\widehat{f}(y) = a^{-1/2} e^{-\\pi (y - y_0)^2 / a}',
    isComplexSpace: true,
    isGaussianMinimum: true
  },
  {
    id: 'tri',
    label: '三角窓（連続・非滑らか）',
    spaceTex: 'f(x) = \\max\\!\\left(0,\\, 1 - \\frac{|x|}{a}\\right)',
    freqTex: '\\widehat{f}(y) = \\frac{1}{a}\\left(\\frac{\\sin(\\pi a y)}{\\pi y}\\right)^2',
    isComplexSpace: false,
    isGaussianMinimum: false
  },
  {
    id: 'rect',
    label: '矩形窓（不連続）',
    spaceTex: 'f(x) = \\mathbf{1}_{[-a, a]}(x)',
    freqTex: '\\widehat{f}(y) = \\frac{\\sin(2\\pi a y)}{\\pi y}',
    isComplexSpace: false,
    isGaussianMinimum: false
  }
];

const FIG18_DEFAULT_PRESET: Fig18PresetId = 'gauss';
const FIG18_DEFAULT_A = 1.0;
const FIG18_DEFAULT_EPS = 0.25;
const FIG18_DEFAULT_MODE: Fig18Mode = 'uncertainty';

/** 積分 J_0(alpha, beta) = ∫_alpha^beta (1/eps) e^{-π(x-t)^2/eps^2} dt */
function gaussIntJ0(x: number, alpha: number, beta: number, eps: number): number {
  const s = SQRT_PI / eps;
  return 0.5 * (erfApprox(s * (beta - x)) - erfApprox(s * (alpha - x)));
}

/** 積分 J_1(alpha, beta) = ∫_alpha^beta t (1/eps) e^{-π(x-t)^2/eps^2} dt */
function gaussIntJ1(x: number, alpha: number, beta: number, eps: number): number {
  const j0 = gaussIntJ0(x, alpha, beta, eps);
  const invEps2 = Math.PI / (eps * eps);
  const da = alpha - x;
  const db = beta - x;
  return j0 * x + (eps / TWO_PI) * (Math.exp(-invEps2 * da * da) - Math.exp(-invEps2 * db * db));
}

function evalFig18SpaceComplex(
  preset: Fig18PresetId,
  a: number,
  x: number
): { readonly re: number; readonly im: number; readonly abs: number } {
  if (preset === 'gauss') {
    const v = Math.exp(-Math.PI * a * x * x);
    return { re: v, im: 0, abs: v };
  }
  if (preset === 'modulated') {
    const env = Math.exp(-Math.PI * a * x * x);
    const phase = TWO_PI * FIG18_CARRIER_Y0 * x;
    return { re: env * Math.cos(phase), im: env * Math.sin(phase), abs: env };
  }
  if (preset === 'tri') {
    const v = Math.max(0, 1 - Math.abs(x) / a);
    return { re: v, im: 0, abs: v };
  }
  const v = Math.abs(x) <= a ? 1 : 0;
  return { re: v, im: 0, abs: v };
}

/**
 * 正則化反転積分 I_ε(x) = (f ★ K_ε)(x) の厳密閉形式（変調ガウスの複素位相も厳密に保持）。
 */
function evalFig18InversionComplex(
  preset: Fig18PresetId,
  a: number,
  eps: number,
  x: number
): { readonly re: number; readonly im: number; readonly abs: number } {
  if (preset === 'gauss') {
    const denom = 1 + a * eps * eps;
    const v = Math.pow(denom, -0.5) * Math.exp((-Math.PI * a * x * x) / denom);
    return { re: v, im: 0, abs: v };
  }
  if (preset === 'modulated') {
    const denom = 1 + a * eps * eps;
    const damp = Math.exp((-Math.PI * eps * eps * FIG18_CARRIER_Y0 * FIG18_CARRIER_Y0) / denom);
    const env = Math.pow(denom, -0.5) * damp * Math.exp((-Math.PI * a * x * x) / denom);
    const phase = (TWO_PI * FIG18_CARRIER_Y0 * x) / denom;
    return { re: env * Math.cos(phase), im: env * Math.sin(phase), abs: env };
  }
  if (preset === 'tri') {
    const v =
      gaussIntJ0(x, -a, a, eps) +
      (gaussIntJ1(x, -a, 0, eps) - gaussIntJ1(x, 0, a, eps)) / a;
    return { re: v, im: 0, abs: Math.abs(v) };
  }
  const v = gaussIntJ0(x, -a, a, eps);
  return { re: v, im: 0, abs: Math.abs(v) };
}

function evalFig18Freq(preset: Fig18PresetId, a: number, y: number): number {
  if (preset === 'gauss') {
    return Math.pow(a, -0.5) * Math.exp((-Math.PI * y * y) / a);
  }
  if (preset === 'modulated') {
    const dy = y - FIG18_CARRIER_Y0;
    return Math.pow(a, -0.5) * Math.exp((-Math.PI * dy * dy) / a);
  }
  if (preset === 'tri') {
    const s = normalizedSinc(a * y);
    return a * s * s;
  }
  return 2 * a * normalizedSinc(2 * a * y);
}

interface Fig18Metrics {
  readonly energyExact: number;
  readonly energyReg: number;
  readonly muX: number;
  readonly muY: number;
  readonly deltaX: number;
  readonly deltaY: number;
  readonly product: number;
  readonly ratioToMin: number;
  readonly effectiveCarrierY: number | null;
  readonly carrierDamping: number | null;
  readonly inversionAt0: { readonly re: number; readonly im: number };
  readonly inversionAtJump: number | null;
}

function computeFig18Metrics(preset: Fig18PresetId, a: number, eps: number): Fig18Metrics {
  const minBound = 1 / (4 * Math.PI);
  const inv0 = evalFig18InversionComplex(preset, a, eps, 0);

  if (preset === 'gauss' || preset === 'modulated') {
    const energyExact = 1 / Math.sqrt(2 * a);
    const denom = 1 + a * eps * eps;
    const damp2 =
      preset === 'modulated'
        ? Math.exp((-2 * Math.PI * eps * eps * FIG18_CARRIER_Y0 * FIG18_CARRIER_Y0) / denom)
        : 1;
    const energyReg = (1 / Math.sqrt(2 * a * denom)) * damp2;
    const deltaX = 1 / Math.sqrt(4 * Math.PI * a);
    const deltaY = Math.sqrt(a / (4 * Math.PI));
    const product = minBound;
    return {
      energyExact,
      energyReg,
      muX: 0,
      muY: preset === 'modulated' ? FIG18_CARRIER_Y0 : 0,
      deltaX,
      deltaY,
      product,
      ratioToMin: 1,
      effectiveCarrierY: preset === 'modulated' ? FIG18_CARRIER_Y0 / denom : null,
      carrierDamping:
        preset === 'modulated'
          ? Math.exp((-Math.PI * eps * eps * FIG18_CARRIER_Y0 * FIG18_CARRIER_Y0) / denom)
          : null,
      inversionAt0: { re: inv0.re, im: inv0.im },
      inversionAtJump: null
    };
  }

  if (preset === 'tri') {
    const energyExact = (2 * a) / 3;
    const deltaX = a / Math.sqrt(10);
    const deltaY = Math.sqrt(3) / (TWO_PI * a);
    const product = deltaX * deltaY;
    // I_ε の L² エネルギーは台 [-a - 5ε, a + 5ε] 上の中点則で高精度評価
    const lim = a + 5 * eps;
    const Nq = 400;
    const h = (2 * lim) / Nq;
    let sum = 0;
    for (let i = 0; i < Nq; i += 1) {
      const x = -lim + (i + 0.5) * h;
      const v = evalFig18InversionComplex('tri', a, eps, x).re;
      sum += v * v;
    }
    return {
      energyExact,
      energyReg: sum * h,
      muX: 0,
      muY: 0,
      deltaX,
      deltaY,
      product,
      ratioToMin: product / minBound,
      effectiveCarrierY: null,
      carrierDamping: null,
      inversionAt0: { re: inv0.re, im: 0 },
      inversionAtJump: null
    };
  }

  // rect：∫ |y| |f̂(y)|² dy = +∞ のため通常の平均が存在せず、対称中心 0 まわりの二次モーメント ∫ y² |f̂(y)|² dy = +∞
  const energyExact = 2 * a;
  const deltaX = a / Math.sqrt(3);
  const regArg = (Math.sqrt(TWO_PI) * a) / eps;
  const energyReg =
    2 * a * erfApprox(regArg) -
    ((Math.SQRT2 * eps) / Math.PI) * (1 - Math.exp(-regArg * regArg));
  return {
    energyExact,
    energyReg,
    muX: 0,
    muY: 0,
    deltaX,
    deltaY: Number.POSITIVE_INFINITY,
    product: Number.POSITIVE_INFINITY,
    ratioToMin: Number.POSITIVE_INFINITY,
    effectiveCarrierY: null,
    carrierDamping: null,
    inversionAt0: { re: inv0.re, im: 0 },
    inversionAtJump: evalFig18InversionComplex('rect', a, eps, a).re
  };
}

export function GaussianUncertaintyInversionFigure() {
  const uid = useId();
  const [preset, setPreset] = useState<Fig18PresetId>(FIG18_DEFAULT_PRESET);
  const [a, setA] = useState<number>(FIG18_DEFAULT_A);
  const [eps, setEps] = useState<number>(FIG18_DEFAULT_EPS);
  const [mode, setMode] = useState<Fig18Mode>(FIG18_DEFAULT_MODE);

  const meta = useMemo(
    () => FIG18_PRESETS.find((p) => p.id === preset) ?? FIG18_PRESETS[0],
    [preset]
  );
  const metrics = useMemo(() => computeFig18Metrics(preset, a, eps), [preset, a, eps]);

  const handleReset = useCallback(() => {
    setPreset(FIG18_DEFAULT_PRESET);
    setA(FIG18_DEFAULT_A);
    setEps(FIG18_DEFAULT_EPS);
    setMode(FIG18_DEFAULT_MODE);
  }, []);

  // 空間側プロット
  const spacePlot = useMemo(() => {
    const xHalf = preset === 'rect' || preset === 'tri' ? Math.max(3.0, Math.ceil(a + 1.2)) : 3.5;
    const xMin = -xHalf;
    const xMax = xHalf;
    const steps = 400;
    const series: PlotSeries[] = [];
    const bands: PlotBand[] = [];
    const markers: PlotMarker[] = [];

    if (mode === 'uncertainty') {
      bands.push({
        id: 'dx-band',
        x0: metrics.muX - metrics.deltaX,
        x1: metrics.muX + metrics.deltaX,
        color: 'primary'
      });
    }

    if (preset === 'rect') {
      const fPts: Array<readonly [number, number] | null> = [
        [xMin, 0],
        [-a, 0],
        null,
        [-a, 1],
        [a, 1],
        null,
        [a, 0],
        [xMax, 0]
      ];
      series.push({
        id: 'f-rect',
        points: fPts,
        color: 'primary',
        strokeWidth: mode === 'inversion' ? 1.8 : 2.2,
        dash: mode === 'inversion' ? '5 3' : undefined
      });
      markers.push(
        { id: 'r1', x: -a, y: 1, color: 'primary', kind: 'dot', radius: 3.4 },
        { id: 'r2', x: a, y: 1, color: 'primary', kind: 'dot', radius: 3.4 },
        { id: 'r3', x: -a, y: 0, color: 'primary', kind: 'ring', radius: 3.4 },
        { id: 'r4', x: a, y: 0, color: 'primary', kind: 'ring', radius: 3.4 }
      );
      if (mode === 'inversion') {
        const invPts: Array<readonly [number, number]> = [];
        for (let i = 0; i <= steps; i += 1) {
          const x = xMin + ((xMax - xMin) * i) / steps;
          invPts.push([x, evalFig18InversionComplex('rect', a, eps, x).re]);
        }
        series.push({ id: 'inv-rect', points: invPts, color: 'rose', strokeWidth: 2.3 });
        const midVal = evalFig18InversionComplex('rect', a, eps, a).re;
        markers.push(
          { id: 'mid-l', x: -a, y: midVal, color: 'rose', kind: 'diamond', radius: 4.0 },
          { id: 'mid-r', x: a, y: midVal, color: 'rose', kind: 'diamond', radius: 4.0 }
        );
      }
      return {
        xDomain: [xMin, xMax] as readonly [number, number],
        yDomain: [-0.2, 1.3] as readonly [number, number],
        xTicks: makeLinearTicks(xMin, xMax, 4),
        yTicks: [0, 0.5, 1],
        series,
        bands,
        markers
      };
    }

    if (preset === 'tri') {
      const fPts: Array<readonly [number, number]> = [
        [xMin, 0],
        [-a, 0],
        [0, 1],
        [a, 0],
        [xMax, 0]
      ];
      series.push({
        id: 'f-tri',
        points: fPts,
        color: 'primary',
        strokeWidth: mode === 'inversion' ? 1.8 : 2.2,
        dash: mode === 'inversion' ? '5 3' : undefined
      });
      if (mode === 'inversion') {
        const invPts: Array<readonly [number, number]> = [];
        for (let i = 0; i <= steps; i += 1) {
          const x = xMin + ((xMax - xMin) * i) / steps;
          invPts.push([x, evalFig18InversionComplex('tri', a, eps, x).re]);
        }
        series.push({ id: 'inv-tri', points: invPts, color: 'rose', strokeWidth: 2.3 });
      }
      return {
        xDomain: [xMin, xMax] as readonly [number, number],
        yDomain: [-0.2, 1.3] as readonly [number, number],
        xTicks: makeLinearTicks(xMin, xMax, 4),
        yTicks: [0, 0.5, 1],
        series,
        bands,
        markers
      };
    }

    if (preset === 'modulated') {
      const rePts: Array<readonly [number, number]> = [];
      const imPts: Array<readonly [number, number]> = [];
      const envPts: Array<readonly [number, number]> = [];
      const invRePts: Array<readonly [number, number]> = [];
      const invImPts: Array<readonly [number, number]> = [];

      for (let i = 0; i <= steps; i += 1) {
        const x = xMin + ((xMax - xMin) * i) / steps;
        const c = evalFig18SpaceComplex('modulated', a, x);
        rePts.push([x, c.re]);
        imPts.push([x, c.im]);
        envPts.push([x, c.abs]);
        if (mode === 'inversion') {
          const ci = evalFig18InversionComplex('modulated', a, eps, x);
          invRePts.push([x, ci.re]);
          invImPts.push([x, ci.im]);
        }
      }

      if (mode === 'uncertainty') {
        series.push(
          { id: 'mod-env', points: envPts, color: 'muted', strokeWidth: 1.4, dash: '3 3' },
          { id: 'mod-re', points: rePts, color: 'primary', strokeWidth: 2.2 },
          { id: 'mod-im', points: imPts, color: 'violet', strokeWidth: 1.85, dash: '5 3' }
        );
      } else {
        series.push(
          { id: 'mod-re-orig', points: rePts, color: 'primary', strokeWidth: 1.5, dash: '4 3', opacity: 0.72 },
          { id: 'mod-im-orig', points: imPts, color: 'violet', strokeWidth: 1.35, dash: '2 3', opacity: 0.65 },
          { id: 'mod-re-inv', points: invRePts, color: 'rose', strokeWidth: 2.2 },
          { id: 'mod-im-inv', points: invImPts, color: 'amber', strokeWidth: 1.85 }
        );
      }
      return {
        xDomain: [xMin, xMax] as readonly [number, number],
        yDomain: [-1.25, 1.25] as readonly [number, number],
        xTicks: [-3, -2, -1, 0, 1, 2, 3],
        yTicks: [-1, -0.5, 0, 0.5, 1],
        series,
        bands,
        markers
      };
    }

    // gauss
    const fPts: Array<readonly [number, number]> = [];
    const invPts: Array<readonly [number, number]> = [];
    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      fPts.push([x, evalFig18SpaceComplex('gauss', a, x).re]);
      if (mode === 'inversion') {
        invPts.push([x, evalFig18InversionComplex('gauss', a, eps, x).re]);
      }
    }
    series.push({
      id: 'f-gauss',
      points: fPts,
      color: 'primary',
      strokeWidth: mode === 'inversion' ? 1.8 : 2.2,
      dash: mode === 'inversion' ? '5 3' : undefined,
      areaToZero: mode === 'uncertainty'
    });
    if (mode === 'inversion') {
      series.push({ id: 'inv-gauss', points: invPts, color: 'rose', strokeWidth: 2.3 });
    }
    return {
      xDomain: [xMin, xMax] as readonly [number, number],
      yDomain: [-0.2, 1.3] as readonly [number, number],
      xTicks: [-3, -2, -1, 0, 1, 2, 3],
      yTicks: [0, 0.5, 1],
      series,
      bands,
      markers
    };
  }, [preset, a, eps, mode, metrics.muX, metrics.deltaX]);

  // 周波数側プロット
  const freqPlot = useMemo(() => {
    const ySpan = preset === 'modulated' ? 5.0 : 4.5;
    const yMinX = -ySpan;
    const yMaxX = ySpan;
    const steps = 420;
    const origPts: Array<readonly [number, number]> = [];
    const regPts: Array<readonly [number, number]> = [];
    const weightPts: Array<readonly [number, number]> = [];
    let minVal = 0;
    let maxVal = 1;

    for (let i = 0; i <= steps; i += 1) {
      const y = yMinX + ((yMaxX - yMinX) * i) / steps;
      const fh = evalFig18Freq(preset, a, y);
      const w = Math.exp(-Math.PI * eps * eps * y * y);
      const rh = fh * w;
      origPts.push([y, fh]);
      regPts.push([y, rh]);
      weightPts.push([y, w]);
      if (fh < minVal) minVal = fh;
      if (fh > maxVal) maxVal = fh;
    }

    const yHi = niceCeiling(maxVal * 1.15, 1.2);
    const yLo = minVal < -1e-4 ? -niceCeiling(Math.abs(minVal) * 1.2, 0.4) : -yHi * 0.14;

    const bands: PlotBand[] = [];
    if (mode === 'uncertainty' && Number.isFinite(metrics.deltaY)) {
      bands.push({
        id: 'dy-band',
        x0: metrics.muY - metrics.deltaY,
        x1: metrics.muY + metrics.deltaY,
        color: 'secondary'
      });
    }

    const series: PlotSeries[] = [
      {
        id: 'fh-orig',
        points: origPts,
        color: 'secondary',
        strokeWidth: mode === 'inversion' ? 1.7 : 2.2,
        dash: mode === 'inversion' ? '5 3' : undefined,
        areaToZero: mode === 'uncertainty'
      }
    ];
    if (mode === 'inversion') {
      series.push(
        { id: 'fh-weight', points: weightPts, color: 'muted', strokeWidth: 1.35, dash: '2 3' },
        { id: 'fh-reg', points: regPts, color: 'rose', strokeWidth: 2.3 }
      );
    }

    const vLines: PlotGuideLine[] =
      preset === 'modulated'
        ? [
            {
              id: 'y0-line',
              value: FIG18_CARRIER_Y0,
              color: 'violet',
              dash: '3 3',
              label: `y₀ = ${FIG18_CARRIER_Y0}`
            }
          ]
        : [];

    return {
      xDomain: [yMinX, yMaxX] as readonly [number, number],
      yDomain: [yLo, yHi] as readonly [number, number],
      xTicks: preset === 'modulated' ? [-4, -2, 0, 2, 4] : [-4, -2, 0, 2, 4],
      yTicks: makeLinearTicks(yLo, yHi, 4),
      series,
      bands,
      vLines
    };
  }, [preset, a, eps, mode, metrics.muY, metrics.deltaY]);

  const aSliderId = `${uid}-fig18-a`;
  const epsSliderId = `${uid}-fig18-eps`;

  const spaceLegend: LegendItem[] =
    preset === 'modulated'
      ? mode === 'uncertainty'
        ? [
            { id: 'm-re', kind: 'line', color: 'primary', label: <MathInline tex="\operatorname{Re} f(x)" /> },
            { id: 'm-im', kind: 'dashed', color: 'violet', label: <MathInline tex="\operatorname{Im} f(x)" /> },
            { id: 'm-env', kind: 'dotted', color: 'muted', label: <MathInline tex="|f(x)|" /> },
            { id: 'm-dx', kind: 'band', color: 'primary', label: <MathInline tex="[\pm\Delta x]" /> }
          ]
        : [
            { id: 'm-ro', kind: 'dashed', color: 'primary', label: <MathInline tex="\operatorname{Re} f" /> },
            { id: 'm-io', kind: 'dotted', color: 'violet', label: <MathInline tex="\operatorname{Im} f" /> },
            { id: 'm-ri', kind: 'line', color: 'rose', label: <MathInline tex="\operatorname{Re} I_\varepsilon(x)" /> },
            { id: 'm-ii', kind: 'line', color: 'amber', label: <MathInline tex="\operatorname{Im} I_\varepsilon(x)" /> }
          ]
      : mode === 'uncertainty'
        ? [
            { id: 's-f', kind: 'line', color: 'primary', label: <MathInline tex="f(x)" /> },
            { id: 's-dx', kind: 'band', color: 'primary', label: <MathInline tex="[-\Delta x, \Delta x]" /> }
          ]
        : [
            { id: 's-fo', kind: 'dashed', color: 'primary', label: <MathInline tex="f(x)" /> },
            { id: 's-ie', kind: 'line', color: 'rose', label: <MathInline tex="I_\varepsilon(x) = (f \star K_\varepsilon)(x)" /> },
            ...(preset === 'rect'
              ? [{ id: 's-mid', kind: 'dot' as const, color: 'rose' as const, label: '跳び点の中点収束 (→ 1/2)' }]
              : [])
          ];

  const freqLegend: LegendItem[] =
    mode === 'uncertainty'
      ? [
          { id: 'f-fh', kind: 'line', color: 'secondary', label: <MathInline tex="\widehat{f}(y)" /> },
          ...(Number.isFinite(metrics.deltaY)
            ? [
                {
                  id: 'f-dy',
                  kind: 'band' as const,
                  color: 'secondary' as const,
                  label:
                    preset === 'modulated' ? (
                      <MathInline tex="[y_0 - \Delta y,\, y_0 + \Delta y]" />
                    ) : (
                      <MathInline tex="[-\Delta y, \Delta y]" />
                    )
                }
              ]
            : [])
        ]
      : [
          { id: 'f-fho', kind: 'dashed', color: 'secondary', label: <MathInline tex="\widehat{f}(y)" /> },
          { id: 'f-reg', kind: 'line', color: 'rose', label: <MathInline tex="e^{-\pi\varepsilon^2 y^2}\widehat{f}(y)" /> },
          { id: 'f-w', kind: 'dotted', color: 'muted', label: <MathInline tex="e^{-\pi\varepsilon^2 y^2}" /> }
        ];

  const energyMaxRef = Math.max(metrics.energyExact, 1e-6);
  const regPct = clamp((metrics.energyReg / energyMaxRef) * 100, 0, 100);

  return (
    <PartThreeFigure
      ariaLabel="対話型図解 20.1：ガウス窓幅と周波数広がりの不確定性および反転復元"
      title="対話型図解 20.1：ガウス窓幅と周波数広がりの不確定性および反転復元"
      subtitle={
        <>
          ガウス関数の自己双対性 <MathInline tex="\widehat{e^{-\pi a x^2}}(y)=a^{-1/2}e^{-\pi y^2/a}" />（定理 19.2）、
          ガウス近似単位元 <MathInline tex="K_\varepsilon(x)=\varepsilon^{-1}e^{-\pi x^2/\varepsilon^2}" /> による反転復元{' '}
          <MathInline tex="I_\varepsilon = f \star K_\varepsilon" />（補題 20.1・定理 20.1）、およびプランシュレル等式{' '}
          <MathInline tex="\|f\|_2^2 = \|\widehat{f}\|_2^2" />（定理 20.2）を同時に確認します（定理 20.2・問題 20.4 は{' '}
          <MathInline tex="\mathcal{S}(\mathbb{R})" /> の関数に対する命題であり、三角窓・矩形窓は別途の計算例として並置しています）。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">試験関数プリセット</span>
            <div className="p3-toolbar-actions">
              <span
                className={`p3-status-pill ${
                  meta.isGaussianMinimum
                    ? 'is-ok'
                    : Number.isFinite(metrics.product)
                      ? 'is-info'
                      : 'is-amber'
                }`}
              >
                {meta.isGaussianMinimum
                  ? '不確定性下界 1/(4π) を厳密達成'
                  : Number.isFinite(metrics.product)
                    ? 'Δx·Δy > 1/(4π)（有限・非最小）'
                    : '0 まわり二次モーメント = ∞（不連続窓）'}
              </span>
              <button type="button" className="p3-chip-btn is-reset" onClick={handleReset}>
                初期値へ戻す
              </button>
            </div>
          </div>
          <div className="p3-btn-row" role="group" aria-label="試験関数プリセット">
            {FIG18_PRESETS.map((item) => {
              const active = item.id === preset;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`p3-chip-btn${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => setPreset(item.id)}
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
          <strong>ガウス関数</strong>で <MathInline tex="a" /> を 0.2 から 5.0 へ動かし、空間幅{' '}
          <MathInline tex="\Delta x" /> と周波数幅 <MathInline tex="\Delta y" /> が反比例しながら積{' '}
          <MathInline tex="\Delta x\cdot\Delta y = \frac{1}{4\pi}" /> を厳密に保ち続けることを確認しましょう。
        </>,
        <>
          <strong>変調ガウス波</strong>では <MathInline tex="f(x)=e^{2\pi i y_0 x}e^{-\pi a x^2}" /> の複素位相によりスペクトルが{' '}
          <MathInline tex="y_0 = 1.5" /> へシフトし、反転復元モードで <MathInline tex="\varepsilon" /> を小さくすると振幅減衰と搬送周波数ずれが消えて実部・虚部ともに復元される様子を見ましょう。
        </>,
        <>
          <strong>矩形窓</strong>で反転復元モードに切り替え、<MathInline tex="\varepsilon \to 0.04" /> で跳びの点{' '}
          <MathInline tex="x = \pm a" /> が中点 <MathInline tex="1/2" /> へ収束する一方、周波数側では{' '}
          <MathInline tex="\int |y|\,|\widehat{f}(y)|^2\,dy = \infty" /> のため通常の平均が存在せず、対称中心 0 まわりの二次モーメントも{' '}
          <MathInline tex="\int y^2|\widehat{f}(y)|^2\,dy = \infty" /> と発散する理由を確かめましょう。
        </>
      ]}
      disclaimer={
        <>
          <strong>証明との区別：</strong>
          本図解のグラフとエネルギーゲージは不確定性関係・反転復元・プランシュレル等式の直感を掴むための数値確認であり、定理 19.2・定理 20.1〜20.2 および問題 20.4 の解析的証明を代替するものではありません。定理 20.2・問題 20.4 は{' '}
          <MathInline tex="\mathcal{S}(\mathbb{R})" /> の関数に対する命題であり、三角窓・矩形窓は別途の計算例です。エネルギーの棒は空間側・周波数側とも解析式による同一の値を表示しており、正則化像{' '}
          <MathInline tex="\|I_\varepsilon\|_2^2" /> は矩形窓では誤差関数{' '}
          <MathInline tex="\operatorname{erf}" /> の有理近似を用いた解析式による近似値、三角窓では 400 点中点則による近似値です。
        </>
      }
    >
      {/* 上段二列（比率 1:1、両モードで維持） */}
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={
            mode === 'uncertainty' ? (
              <>
                空間側 <MathInline tex={meta.spaceTex} />
              </>
            ) : (
              <>
                空間側 <MathInline tex="f(x)" /> と正則化反転 <MathInline tex="I_\varepsilon(x)" />
              </>
            )
          }
          note={
            preset === 'modulated'
              ? '複素波束の実部・虚部を同時表示'
              : mode === 'uncertainty'
                ? `標準偏差 Δx = ${formatSigned(metrics.deltaX, 4)}`
                : `ガウスぼかし幅 ε = ${eps.toFixed(2)}`
          }
          legend={spaceLegend}
        >
          <CartesianPlot
            ariaLabel={`空間側プロット：${meta.label}（a = ${a.toFixed(2)}, ε = ${eps.toFixed(2)}、モード：${mode === 'uncertainty' ? '不確定性' : '反転復元'}）。`}
            xDomain={spacePlot.xDomain}
            yDomain={spacePlot.yDomain}
            xTicks={spacePlot.xTicks}
            yTicks={spacePlot.yTicks}
            xLabel="空間変数 x"
            yLabel={preset === 'modulated' ? 'Re, Im' : 'f(x), I_ε(x)'}
            series={spacePlot.series}
            bands={spacePlot.bands}
            markers={spacePlot.markers}
          />
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={
            mode === 'uncertainty' ? (
              <>
                周波数側 <MathInline tex={meta.freqTex} />
              </>
            ) : (
              <>
                周波数側 <MathInline tex="\widehat{f}(y)" /> と重み付き像{' '}
                <MathInline tex="e^{-\pi\varepsilon^2 y^2}\widehat{f}(y)" />
              </>
            )
          }
          note={
            mode === 'uncertainty'
              ? Number.isFinite(metrics.deltaY)
                ? `標準偏差 Δy = ${formatSigned(metrics.deltaY, 4)}`
                : '0 まわり二次モーメント = ∞（|y||f̂|² も発散）'
              : `重み幅 1/ε = ${(1 / eps).toFixed(2)}`
          }
          legend={freqLegend}
        >
          <CartesianPlot
            ariaLabel={`周波数側プロット：${meta.label}（a = ${a.toFixed(2)}, ε = ${eps.toFixed(2)}、モード：${mode === 'uncertainty' ? '不確定性' : '反転復元'}）。`}
            xDomain={freqPlot.xDomain}
            yDomain={freqPlot.yDomain}
            xTicks={freqPlot.xTicks}
            yTicks={freqPlot.yTicks}
            xLabel="周波数変数 y"
            yLabel="f̂(y)"
            series={freqPlot.series}
            bands={freqPlot.bands}
            vLines={freqPlot.vLines}
          />
        </PartThreePlotCard>
      </PartThreeColumns>

      {/* 下段二列（比率 1:1、上段と境目を揃える） */}
      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作コントロール</h5>

          <div className="p3-control-block">
            <span className="p3-control-label">表示モード</span>
            <div className="p3-segmented" role="group" aria-label="表示モード切替">
              <button
                type="button"
                className={`p3-segmented-btn${mode === 'uncertainty' ? ' is-active' : ''}`}
                aria-pressed={mode === 'uncertainty'}
                onClick={() => setMode('uncertainty')}
              >
                自己双対・不確定性モード
              </button>
              <button
                type="button"
                className={`p3-segmented-btn${mode === 'inversion' ? ' is-active' : ''}`}
                aria-pressed={mode === 'inversion'}
                onClick={() => setMode('inversion')}
              >
                ガウス近似単位元による反転復元モード
              </button>
            </div>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={aSliderId}>
              <span>
                {preset === 'gauss' || preset === 'modulated' ? (
                  <>
                    ガウス幅パラメータ <MathInline tex="a" />（<MathInline tex="e^{-\pi a x^2}" />）
                  </>
                ) : (
                  <>
                    窓の半幅パラメータ <MathInline tex="a" />（台 <MathInline tex="[-a, a]" />）
                  </>
                )}
              </span>
              <span className="p3-mono">a = {a.toFixed(2)}</span>
            </label>
            <input
              id={aSliderId}
              type="range"
              className="p3-slider"
              min={0.2}
              max={5.0}
              step={0.05}
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
            />
            <div className="p3-slider-scale">
              <span>0.20</span>
              <span>1.00</span>
              <span>2.50</span>
              <span>5.00</span>
            </div>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={epsSliderId}>
              <span>
                反転のガウス正則化幅 <MathInline tex="\varepsilon" />（
                <MathInline tex="K_\varepsilon" />）
              </span>
              <span className="p3-mono">ε = {eps.toFixed(2)}</span>
            </label>
            <input
              id={epsSliderId}
              type="range"
              className="p3-slider"
              min={0.04}
              max={1.0}
              step={0.01}
              value={eps}
              onChange={(e) => setEps(Number(e.target.value))}
            />
            <div className="p3-slider-scale">
              <span>0.04（鋭い復元）</span>
              <span>0.50</span>
              <span>1.00（強いぼかし）</span>
            </div>
            <p className="p3-help-note">
              {mode === 'uncertainty'
                ? '反転復元モードへ切り替えると、この ε による畳み込み I_ε = f ★ K_ε の復元過程を観察できます。'
                : 'ε を 0.04 側へ小さくするほど、周波数窓 e^{-πε²y²} → 1 かつ空間核 K_ε がデルタ的に尖り f(x) が復元されます。'}
            </p>
          </div>
        </div>

        <div className="p3-card">
          <h5 className="p3-card-title">エネルギー保存・不確定性積の読み取り</h5>

          <div className="p3-subhead">
            <span>
              プランシュレル等式（定理 20.2
              {preset === 'tri' || preset === 'rect' ? '・窓は別途計算例' : ''}）
            </span>
            <span className="p3-kind-tag is-exact">解析式一致</span>
          </div>

          <div className="p3-meter-stack" aria-label="プランシュレル等式エネルギー比較ゲージ">
            <div className="p3-meter-item">
              <div className="p3-meter-head">
                <span>
                  空間側 <MathInline tex="\|f\|_2^2 = \int |f(x)|^2\,dx" />（解析式）
                </span>
                <span className="p3-mono">{formatSigned(metrics.energyExact, 5)}</span>
              </div>
              <div className="p3-meter-track">
                <div
                  className="p3-meter-fill"
                  style={{ width: '100%', backgroundColor: 'var(--p3-primary)' }}
                />
              </div>
            </div>
            <div className="p3-meter-item">
              <div className="p3-meter-head">
                <span>
                  周波数側 <MathInline tex="\|\widehat{f}\|_2^2 = \int |\widehat{f}(y)|^2\,dy" />
                  （同一解析値）
                </span>
                <span className="p3-mono">{formatSigned(metrics.energyExact, 5)}</span>
              </div>
              <div className="p3-meter-track">
                <div
                  className="p3-meter-fill"
                  style={{ width: '100%', backgroundColor: 'var(--p3-secondary)' }}
                />
              </div>
            </div>
            {mode === 'inversion' ? (
              <div className="p3-meter-item">
                <div className="p3-meter-head">
                  <span>
                    正則化像 <MathInline tex="\|I_\varepsilon\|_2^2" />（
                    {preset === 'rect'
                      ? '解析式・erf 近似値'
                      : preset === 'tri'
                        ? '中点則近似値'
                        : '解析式値'}
                    ・保存比 {regPct.toFixed(1)}%）
                  </span>
                  <span className="p3-mono">{formatSigned(metrics.energyReg, 5)}</span>
                </div>
                <div className="p3-meter-track">
                  <div
                    className="p3-meter-fill"
                    style={{ width: `${regPct}%`, backgroundColor: 'var(--p3-rose)' }}
                  />
                </div>
              </div>
            ) : null}
          </div>

          <div className="p3-subhead">
            <span>
              {preset === 'rect'
                ? '空間標準偏差と周波数二次モーメント（問題 20.4・窓は別途計算例）'
                : preset === 'tri'
                  ? '標準偏差と不確定性積（問題 20.4・窓は別途計算例）'
                  : '標準偏差と不確定性積（問題 20.4）'}
            </span>
            <span className={`p3-kind-tag ${Number.isFinite(metrics.product) ? 'is-approx' : 'is-amber'}`}>
              {Number.isFinite(metrics.product) ? '標準偏差積' : '二次モーメント発散'}
            </span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                空間標準偏差 <MathInline tex="\Delta x" />
              </dt>
              <dd className="p3-readout-val is-primary">{formatSigned(metrics.deltaX, 5)}</dd>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                {Number.isFinite(metrics.deltaY) ? (
                  <>
                    周波数標準偏差 <MathInline tex="\Delta y" />
                    {preset === 'modulated' ? '（中心 y₀=1.5 まわり）' : ''}
                  </>
                ) : (
                  <>
                    対称中心 0 まわりの二次モーメント{' '}
                    <MathInline tex="\frac{1}{\|f\|_2^2}\int y^2|\widehat{f}(y)|^2\,dy" />
                  </>
                )}
              </dt>
              <dd
                className={`p3-readout-val ${
                  Number.isFinite(metrics.deltaY) ? 'is-secondary' : 'is-warn'
                }`}
              >
                {Number.isFinite(metrics.deltaY)
                  ? formatSigned(metrics.deltaY, 5)
                  : '∞（発散・通常平均なし）'}
              </dd>
              {!Number.isFinite(metrics.deltaY) ? (
                <dd className="p3-readout-sub">
                  <MathInline tex="\int |y|\,|\widehat{f}(y)|^2\,dy = \infty" /> のため通常の平均が存在せず、分散・標準偏差ではなく対称中心 0 まわりの二次モーメントとして表示
                </dd>
              ) : null}
            </div>
            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">
                {Number.isFinite(metrics.product) ? (
                  <>
                    不確定性積 <MathInline tex="\Delta x \cdot \Delta y" />
                  </>
                ) : (
                  <>
                    広がりの積{' '}
                    <MathInline tex="\Delta x \cdot \bigl(\frac{1}{\|f\|_2^2}\int y^2|\widehat{f}(y)|^2\,dy\bigr)^{1/2}" />
                  </>
                )}
              </dt>
              <dd
                className={`p3-readout-val ${
                  meta.isGaussianMinimum
                    ? 'is-secondary'
                    : Number.isFinite(metrics.product)
                      ? 'is-primary'
                      : 'is-warn'
                }`}
              >
                {Number.isFinite(metrics.product)
                  ? `${formatSigned(metrics.product, 5)}（下界比 ${metrics.ratioToMin.toFixed(4)}×）`
                  : '∞'}
              </dd>
              <dd className="p3-readout-sub">
                ガウス最小下界 1/(4π) ≈ {formatSigned(1 / (4 * Math.PI), 5)}
              </dd>
            </div>

            {mode === 'inversion' ? (
              <div className="p3-readout-row">
                <dt className="p3-readout-key">
                  {preset === 'rect' ? (
                    <>
                      跳び点 <MathInline tex="I_\varepsilon(\pm a)" />（中点極限 0.5000）
                    </>
                  ) : (
                    <>
                      原点値 <MathInline tex="I_\varepsilon(0)" />（目標 f(0) = 1.0000）
                    </>
                  )}
                </dt>
                <dd className="p3-readout-val is-rose">
                  {preset === 'rect' && metrics.inversionAtJump !== null
                    ? formatSigned(metrics.inversionAtJump, 5)
                    : formatSigned(metrics.inversionAt0.re, 5)}
                </dd>
                {preset === 'modulated' &&
                metrics.effectiveCarrierY !== null &&
                metrics.carrierDamping !== null ? (
                  <dd className="p3-readout-sub">
                    実効搬送周波数 y_c = {metrics.effectiveCarrierY.toFixed(4)}（元 1.5000）、位相包絡減衰{' '}
                    {metrics.carrierDamping.toFixed(4)}
                  </dd>
                ) : null}
              </div>
            ) : null}
          </dl>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}

/* ============================================================================
 * 対話型図解 21.1：フーリエ部分和のギブズ現象と不連続点における中点収束（fig-21-01）
 *   def-21-1（周期 1 関数のフーリエ係数・部分和・ディリクレ核）
 *   thm-21-1（ディリクレ＝ジョルダンの定理（中点収束））
 * ============================================================================ */

type Fig19_1PresetId = 'sawtooth' | 'square' | 'triangle';
type Fig19_1Mode = 'zoom' | 'kernel-side' | 'kernel-only';
type Fig19_1ZoomSpan = 'fixed' | 'gibbs';

interface Fig19_1PresetMeta {
  readonly id: Fig19_1PresetId;
  readonly label: string;
  readonly formulaTex: string;
  readonly coeffTex: string;
  readonly f0Minus: number;
  readonly f0Plus: number;
  readonly midpoint0: number;
  readonly jumpHeight: number;
  readonly yDomain: readonly [number, number];
  readonly yTicks: readonly number[];
}

const FIG19_1_PRESETS: readonly Fig19_1PresetMeta[] = [
  {
    id: 'sawtooth',
    label: 'のこぎり波 B̃₁(x)',
    formulaTex: '\\widetilde{B}_1(x) = \\{x\\} - \\frac{1}{2}',
    coeffTex: 'c_n = \\frac{i}{2\\pi n}\\ (n \\ne 0)',
    f0Minus: 0.5,
    f0Plus: -0.5,
    midpoint0: 0,
    jumpHeight: 1,
    yDomain: [-0.75, 0.75],
    yTicks: [-0.5, 0, 0.5]
  },
  {
    id: 'square',
    label: '矩形波（周期1）',
    formulaTex: 'F_{\\mathrm{sq}}(x) = \\operatorname{sgn}(\\sin(2\\pi x))',
    coeffTex: 'c_n = -\\frac{2i}{\\pi n}\\ (n\\text{ 奇数})',
    f0Minus: -1,
    f0Plus: 1,
    midpoint0: 0,
    jumpHeight: 2,
    yDomain: [-1.45, 1.45],
    yTicks: [-1, -0.5, 0, 0.5, 1]
  },
  {
    id: 'triangle',
    label: '三角波（連続・折れ目あり）',
    formulaTex: 'F_{\\mathrm{tri}}(x) = 1 - 4\\,\\operatorname{dist}(x, \\mathbb{Z})',
    coeffTex: 'c_n = \\frac{4}{\\pi^2 n^2}\\ (n\\text{ 奇数})',
    f0Minus: 1,
    f0Plus: 1,
    midpoint0: 1,
    jumpHeight: 0,
    yDomain: [-1.25, 1.25],
    yTicks: [-1, -0.5, 0, 0.5, 1]
  }
];

const FIG19_1_DEFAULT_PRESET: Fig19_1PresetId = 'sawtooth';
const FIG19_1_DEFAULT_N = 12;
const FIG19_1_DEFAULT_MODE: Fig19_1Mode = 'zoom';

function fracPart(x: number): number {
  return x - Math.floor(x);
}

function evalPeriodicExact(preset: Fig19_1PresetId, x: number): number {
  const f = fracPart(x);
  if (preset === 'sawtooth') {
    // 定義 B̃₁(x) = {x} − 1/2 に従い、整数点では {x} = 0 より厳密に −1/2（S_N の中点 0 と区別）
    if (f < 1e-12 || 1 - f < 1e-12) return -0.5;
    return f - 0.5;
  }
  if (preset === 'square') {
    if (f < 1e-12 || Math.abs(f - 0.5) < 1e-12 || 1 - f < 1e-12) return 0;
    return f < 0.5 ? 1 : -1;
  }
  const d = Math.min(f, 1 - f);
  return 1 - 4 * d;
}

function evalFourierPartialAndFejer(
  preset: Fig19_1PresetId,
  N: number,
  x: number
): { readonly sn: number; readonly sigma: number } {
  let sn = 0;
  let sigma = 0;
  const invNp1 = 1 / (N + 1);

  if (preset === 'sawtooth') {
    for (let n = 1; n <= N; n += 1) {
      const term = -Math.sin(TWO_PI * n * x) / (Math.PI * n);
      sn += term;
      sigma += (1 - n * invNp1) * term;
    }
    return { sn, sigma };
  }

  if (preset === 'square') {
    const scale = 4 / Math.PI;
    for (let n = 1; n <= N; n += 2) {
      const term = (scale * Math.sin(TWO_PI * n * x)) / n;
      sn += term;
      sigma += (1 - n * invNp1) * term;
    }
    return { sn, sigma };
  }

  // triangle
  const scale = 8 / (Math.PI * Math.PI);
  for (let n = 1; n <= N; n += 2) {
    const term = (scale * Math.cos(TWO_PI * n * x)) / (n * n);
    sn += term;
    sigma += (1 - n * invNp1) * term;
  }
  return { sn, sigma };
}

function evalDirichletKernel(N: number, u: number): number {
  const d = u - Math.round(u);
  const ad = Math.abs(d);
  const M = 2 * N + 1;
  if (ad < 1e-6) {
    const th2 = Math.PI * Math.PI * d * d;
    return M * (1 - ((M * M - 1) * th2) / 6);
  }
  return Math.sin(M * Math.PI * d) / Math.sin(Math.PI * d);
}

function evalFejerKernel(N: number, u: number): number {
  const d = u - Math.round(u);
  const ad = Math.abs(d);
  const M = N + 1;
  if (ad < 1e-6) {
    const th2 = Math.PI * Math.PI * d * d;
    return M * (1 - ((M * M - 1) * th2) / 3);
  }
  const ratio = Math.sin(M * Math.PI * d) / Math.sin(Math.PI * d);
  return (ratio * ratio) / M;
}

function buildExactPeriodicPolyline(
  preset: Fig19_1PresetId,
  xMin: number,
  xMax: number
): Array<readonly [number, number] | null> {
  if (preset === 'triangle') {
    const pts: Array<readonly [number, number] | null> = [];
    const kStart = Math.floor(xMin * 2) - 1;
    const kEnd = Math.ceil(xMax * 2) + 1;
    for (let k = kStart; k <= kEnd; k += 1) {
      const xv = k * 0.5;
      if (xv >= xMin && xv <= xMax) {
        pts.push([xv, evalPeriodicExact('triangle', xv)]);
      }
    }
    // 端点を明示追加してクリップ内で途切れないようにする
    pts.unshift([xMin, evalPeriodicExact('triangle', xMin)]);
    pts.push([xMax, evalPeriodicExact('triangle', xMax)]);
    return pts;
  }

  if (preset === 'sawtooth') {
    const pts: Array<readonly [number, number] | null> = [];
    const kStart = Math.floor(xMin);
    const kEnd = Math.ceil(xMax) - 1;
    for (let k = kStart; k <= kEnd; k += 1) {
      const a0 = Math.max(xMin, k);
      const b0 = Math.min(xMax, k + 1);
      if (b0 <= a0 + 1e-12) continue;
      if (pts.length > 0) pts.push(null);
      pts.push([a0, a0 - k - 0.5], [b0, b0 - k - 0.5]);
    }
    return pts;
  }

  // square: 半整数刻みで定数 +1 / -1
  const pts: Array<readonly [number, number] | null> = [];
  const jStart = Math.floor(xMin * 2);
  const jEnd = Math.ceil(xMax * 2) - 1;
  for (let j = jStart; j <= jEnd; j += 1) {
    const a0 = Math.max(xMin, j * 0.5);
    const b0 = Math.min(xMax, (j + 1) * 0.5);
    if (b0 <= a0 + 1e-12) continue;
    const val = ((j % 2) + 2) % 2 === 0 ? 1 : -1;
    if (pts.length > 0) pts.push(null);
    pts.push([a0, val], [b0, val]);
  }
  return pts;
}

export function GibbsMidpointConvergenceFigure() {
  const uid = useId();
  const [preset, setPreset] = useState<Fig19_1PresetId>(FIG19_1_DEFAULT_PRESET);
  const [N, setN] = useState<number>(FIG19_1_DEFAULT_N);
  const [showSN, setShowSN] = useState<boolean>(true);
  const [showSigma, setShowSigma] = useState<boolean>(true);
  const [mode, setMode] = useState<Fig19_1Mode>(FIG19_1_DEFAULT_MODE);
  const [zoomSpan, setZoomSpan] = useState<Fig19_1ZoomSpan>('fixed');

  const meta = useMemo(
    () => FIG19_1_PRESETS.find((p) => p.id === preset) ?? FIG19_1_PRESETS[0],
    [preset]
  );

  const handleReset = useCallback(() => {
    setPreset(FIG19_1_DEFAULT_PRESET);
    setN(FIG19_1_DEFAULT_N);
    setShowSN(true);
    setShowSigma(true);
    setMode(FIG19_1_DEFAULT_MODE);
    setZoomSpan('fixed');
  }, []);

  const zoomHalf = useMemo(() => {
    if (zoomSpan === 'fixed') return 0.16;
    return clamp(3.2 / (2 * N + 1), 0.025, 0.35);
  }, [zoomSpan, N]);

  // 左パネル：全区間 [-1, 1] の波形と S_N, σ_N
  const mainPlot = useMemo(() => {
    const xMin = -1;
    const xMax = 1;
    const steps = Math.max(480, Math.min(1100, N * 14));
    const snPts: Array<readonly [number, number]> = [];
    const sigPts: Array<readonly [number, number]> = [];
    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      const { sn, sigma } = evalFourierPartialAndFejer(preset, N, x);
      snPts.push([x, sn]);
      sigPts.push([x, sigma]);
    }
    const exactPts = buildExactPeriodicPolyline(preset, xMin, xMax);
    const series: PlotSeries[] = [
      { id: 'exact-full', points: exactPts, color: 'muted', strokeWidth: 1.7, dash: '5 3' }
    ];
    if (showSN) {
      series.push({ id: 'sn-full', points: snPts, color: 'primary', strokeWidth: 2.0 });
    }
    if (showSigma) {
      series.push({ id: 'sig-full', points: sigPts, color: 'secondary', strokeWidth: 2.0 });
    }

    const markers: PlotMarker[] =
      meta.jumpHeight > 0
        ? [
            { id: 'm0-mid', x: 0, y: meta.midpoint0, color: 'rose', kind: 'dot', radius: 4.2 },
            { id: 'm0-l', x: 0, y: meta.f0Minus, color: 'muted', kind: 'ring', radius: 3.4 },
            {
              id: 'm0-r',
              x: 0,
              y: meta.f0Plus,
              color: 'muted',
              kind: preset === 'sawtooth' ? 'dot' : 'ring',
              radius: 3.4
            }
          ]
        : [];

    const bands: PlotBand[] =
      mode === 'zoom'
        ? [{ id: 'zoom-band', x0: -zoomHalf, x1: zoomHalf, color: 'amber' }]
        : [];

    return { series, markers, bands };
  }, [preset, N, showSN, showSigma, meta, mode, zoomHalf]);

  // 右パネル（ズーム）：x = 0 近傍の拡大図
  const zoomPlot = useMemo(() => {
    const xMin = -zoomHalf;
    const xMax = zoomHalf;
    const steps = 420;
    const snPts: Array<readonly [number, number]> = [];
    const sigPts: Array<readonly [number, number]> = [];
    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      const { sn, sigma } = evalFourierPartialAndFejer(preset, N, x);
      snPts.push([x, sn]);
      sigPts.push([x, sigma]);
    }
    const exactPts = buildExactPeriodicPolyline(preset, xMin, xMax);
    const series: PlotSeries[] = [
      { id: 'exact-z', points: exactPts, color: 'muted', strokeWidth: 1.8, dash: '5 3' }
    ];
    if (showSN) {
      series.push({ id: 'sn-z', points: snPts, color: 'primary', strokeWidth: 2.2 });
    }
    if (showSigma) {
      series.push({ id: 'sig-z', points: sigPts, color: 'secondary', strokeWidth: 2.1 });
    }

    const hLines: PlotGuideLine[] = [];
    const markers: PlotMarker[] = [];
    if (meta.jumpHeight > 0) {
      const gibbsDelta = meta.jumpHeight * GIBBS_CONSTANT;
      const hiLimit = Math.max(meta.f0Minus, meta.f0Plus) + gibbsDelta;
      const loLimit = Math.min(meta.f0Minus, meta.f0Plus) - gibbsDelta;
      hLines.push(
        {
          id: 'gibbs-hi',
          value: hiLimit,
          color: 'rose',
          dash: '3 3',
          strokeWidth: 1.2,
          label: `ギブズ極限 +8.95%`
        },
        {
          id: 'gibbs-lo',
          value: loLimit,
          color: 'rose',
          dash: '3 3',
          strokeWidth: 1.2
        }
      );
      markers.push(
        {
          id: 'zm-mid',
          x: 0,
          y: meta.midpoint0,
          color: 'rose',
          kind: 'dot',
          radius: 4.6,
          label: preset === 'sawtooth' ? 'S_N 中点 0' : '中点'
        },
        { id: 'zm-l', x: 0, y: meta.f0Minus, color: 'muted', kind: 'ring', radius: 3.8 },
        {
          id: 'zm-r',
          x: 0,
          y: meta.f0Plus,
          color: 'muted',
          kind: preset === 'sawtooth' ? 'dot' : 'ring',
          radius: 3.8,
          label: preset === 'sawtooth' ? 'B̃₁(0)=−1/2' : undefined
        }
      );
    }

    return {
      xDomain: [xMin, xMax] as readonly [number, number],
      xTicks: makeLinearTicks(xMin, xMax, 4),
      series,
      hLines,
      markers
    };
  }, [preset, N, zoomHalf, showSN, showSigma, meta]);

  // 核関数プロット（D_N(u) と K_N^F(u) on [-0.5, 0.5]）
  const kernelPlot = useMemo(() => {
    const uMin = -0.5;
    const uMax = 0.5;
    const steps = Math.max(480, Math.min(1000, N * 16));
    const dPts: Array<readonly [number, number]> = [];
    const fPts: Array<readonly [number, number]> = [];
    let minD = 0;

    for (let i = 0; i <= steps; i += 1) {
      const u = uMin + ((uMax - uMin) * i) / steps;
      const dv = evalDirichletKernel(N, u);
      const fv = evalFejerKernel(N, u);
      dPts.push([u, dv]);
      fPts.push([u, fv]);
      if (dv < minD) minD = dv;
    }

    const peakD = 2 * N + 1;
    const yHi = niceCeiling(peakD * 1.08, 3);
    const yLo = -niceCeiling(Math.max(Math.abs(minD) * 1.25, peakD * 0.24), 1);

    const series: PlotSeries[] = [
      { id: 'dn', points: dPts, color: 'primary', strokeWidth: 1.9, areaToZero: true },
      { id: 'knf', points: fPts, color: 'secondary', strokeWidth: 2.1 }
    ];

    return {
      yDomain: [yLo, yHi] as readonly [number, number],
      yTicks: makeLinearTicks(yLo, yHi, 4),
      series,
      minD,
      peakD
    };
  }, [N]);

  // ギブズオーバーシュートと中点収束の数値評価
  const metrics = useMemo(() => {
    const at0 = evalFourierPartialAndFejer(preset, N, 0);
    const exactAt0 = evalPeriodicExact(preset, 0);
    if (meta.jumpHeight > 0) {
      // ギブズ超過ピーク位置（第 1 極値）を厳密式で直接評価
      const exactPeakX =
        preset === 'sawtooth' ? 1 / (2 * (N + 1)) : 1 / (4 * Math.ceil(N / 2));
      const atPeak = evalFourierPartialAndFejer(preset, N, exactPeakX);
      const overSN =
        preset === 'sawtooth' ? Math.max(0, -0.5 - atPeak.sn) : Math.max(0, atPeak.sn - 1);
      const hasOvershoot = overSN > 0;

      // フェイェール平均 σ_N の非負平均性による無超過も走査で確認
      const searchMax = preset === 'sawtooth' ? 0.45 : 0.25;
      const samples = Math.max(400, N * 24);
      let worstSigma =
        preset === 'sawtooth' ? Math.max(0, -0.5 - atPeak.sigma) : Math.max(0, atPeak.sigma - 1);

      for (let i = 1; i <= samples; i += 1) {
        const x = (searchMax * i) / samples;
        const { sigma } = evalFourierPartialAndFejer(preset, N, x);
        const overSig =
          preset === 'sawtooth' ? Math.max(0, -0.5 - sigma) : Math.max(0, sigma - 1);
        if (overSig > worstSigma) worstSigma = overSig;
      }

      return {
        exactAt0,
        sn0: at0.sn,
        sigma0: at0.sigma,
        overshootSN: overSN,
        overshootSNPct: (overSN / meta.jumpHeight) * 100,
        overshootSigma: worstSigma,
        overshootSigmaPct: (worstSigma / meta.jumpHeight) * 100,
        peakX: exactPeakX,
        snAtPeak: atPeak.sn,
        hasOvershoot,
        uniformErrSN: null as number | null,
        uniformErrSigma: null as number | null
      };
    }

    // 三角波（連続）：一様最大誤差
    const samples = 400;
    let errSN = 0;
    let errSig = 0;
    for (let i = 0; i <= samples; i += 1) {
      const x = (0.5 * i) / samples;
      const ex = evalPeriodicExact('triangle', x);
      const { sn, sigma } = evalFourierPartialAndFejer('triangle', N, x);
      errSN = Math.max(errSN, Math.abs(sn - ex));
      errSig = Math.max(errSig, Math.abs(sigma - ex));
    }
    return {
      exactAt0,
      sn0: at0.sn,
      sigma0: at0.sigma,
      overshootSN: 0,
      overshootSNPct: 0,
      overshootSigma: 0,
      overshootSigmaPct: 0,
      peakX: 0,
      snAtPeak: at0.sn,
      hasOvershoot: false,
      uniformErrSN: errSN,
      uniformErrSigma: errSig
    };
  }, [preset, N, meta.jumpHeight]);

  const colRatio = mode === 'kernel-only' ? '1:0' : '3:2';
  const nSliderId = `${uid}-fig19-1-n`;
  const snToggleId = `${uid}-fig19-1-sn`;
  const sigToggleId = `${uid}-fig19-1-sig`;

  const waveLegend: LegendItem[] = [
    { id: 'w-ex', kind: 'dashed', color: 'muted', label: <MathInline tex="F(x)" /> },
    ...(showSN
      ? [{ id: 'w-sn', kind: 'line' as const, color: 'primary' as const, label: <MathInline tex={`S_{${N}}(F; x)`} /> }]
      : []),
    ...(showSigma
      ? [
          {
            id: 'w-sg',
            kind: 'line' as const,
            color: 'secondary' as const,
            label: <MathInline tex={`\\sigma_{${N}}(F; x)`} />
          }
        ]
      : []),
    ...(meta.jumpHeight > 0
      ? [
          {
            id: 'w-mid',
            kind: 'dot' as const,
            color: 'rose' as const,
            label:
              preset === 'sawtooth'
                ? 'S_N の中点 0（関数値 B̃₁(0) = −1/2 とは別）'
                : '中点 (F(0+)+F(0−))/2'
          }
        ]
      : [])
  ];

  const kernelLegend: LegendItem[] = [
    {
      id: 'k-dn',
      kind: 'line',
      color: 'primary',
      label: (
        <>
          ディリクレ核 <MathInline tex={`D_{${N}}(u)`} />（負値あり）
        </>
      )
    },
    {
      id: 'k-knf',
      kind: 'line',
      color: 'secondary',
      label: (
        <>
          フェイェール核 <MathInline tex={`K_{${N}}^{\\mathrm{F}}(u) \\ge 0`} />（非負）
        </>
      )
    }
  ];

  return (
    <PartThreeFigure
      ariaLabel="対話型図解 21.1：フーリエ部分和のギブズ現象と不連続点における中点収束"
      title="対話型図解 21.1：フーリエ部分和のギブズ現象と不連続点における中点収束"
      subtitle={
        <>
          周期 1 の区分的 <MathInline tex="C^1" /> 級関数に対する対称部分和{' '}
          <MathInline tex="S_N(F; x)=\sum_{n=-N}^{N} c_n(F)e^{2\pi i n x}" /> とチェザロ（フェイェール）平均{' '}
          <MathInline tex="\sigma_N(F; x)=\frac{1}{N+1}\sum_{k=0}^{N} S_k(F; x)" /> を比較し、ディリクレ＝ジョルダンの定理（定理 21.1）の中点収束とギブズ現象の仕組みを観察します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">周期関数プリセット（周期 1）</span>
            <div className="p3-toolbar-actions">
              <span className={`p3-status-pill ${meta.jumpHeight > 0 ? 'is-amber' : 'is-ok'}`}>
                {meta.jumpHeight > 0
                  ? `x = 0 に跳び（幅 ${meta.jumpHeight}）・ギブズ現象あり`
                  : '連続（折れ目あり）・一様収束（ギブズなし）'}
              </span>
              <button type="button" className="p3-chip-btn is-reset" onClick={handleReset}>
                初期値へ戻す
              </button>
            </div>
          </div>
          <div className="p3-btn-row" role="group" aria-label="周期関数プリセット">
            {FIG19_1_PRESETS.map((item) => {
              const active = item.id === preset;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`p3-chip-btn${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => setPreset(item.id)}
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
          <strong>のこぎり波</strong>や<strong>矩形波</strong>で <MathInline tex="N" /> を 12 → 80 へ増やし、跳びの点{' '}
          <MathInline tex="x = 0" /> では <MathInline tex="S_N(F;0)" /> が常に中点 0 に一致する（のこぎり波自身の実際の値は{' '}
          <MathInline tex="\widetilde{B}_1(0) = \{0\} - \frac{1}{2} = -\frac{1}{2}" /> であり赤点の中点 0 とは別）一方、すぐ脇（のこぎり波は{' '}
          <MathInline tex="x = \pm\frac{1}{2(N+1)}" />、矩形波は{' '}
          <MathInline tex="x = \pm\frac{1}{4\lceil N/2\rceil}" />）に <MathInline tex="N \to \infty" /> で跳び幅の約 8.95% へ収束するオーバーシュートが消えずに残ることを確認しましょう（なお低次数では超過が生じないこともあります）。
        </>,
        <>
          同じ <MathInline tex="N" /> で<strong>フェイェール平均</strong>{' '}
          <MathInline tex="\sigma_N(F; x)" /> を比べると、オーバーシュートが完全に 0% へ消滅します。核関数比較モードに切り替え、
          <MathInline tex="D_N(u)" /> の負のサイドローブと <MathInline tex="K_N^{\mathrm{F}}(u)\ge 0" /> の非負性を見比べましょう。
        </>,
        <>
          <strong>三角波</strong>（連続・折れ目あり）では係数が <MathInline tex="O(n^{-2})" /> で減衰し、
          <MathInline tex="S_N" /> も一様収束してギブズ現象が起きないことを対比しましょう。
        </>
      ]}
      disclaimer={
        <>
          <strong>証明との区別：</strong>
          本図解の有限部分和 <MathInline tex="S_N" /> とフェイェール平均 <MathInline tex="\sigma_N" /> のグラフは中点収束とギブズ現象の直感的理解を補助する視覚確認であり、ディリクレ＝ジョルダンの定理（定理 21.1）およびフェイェールの定理（問題 21.2）の厳密な極限証明を代替するものではありません。
        </>
      }
    >
      {/* 上段グラフ（二列時は比率 3:2、ディリクレ核単独確認時は 1:0） */}
      {mode === 'kernel-only' ? (
        <PartThreeColumns placement="top" ratio="1:0">
          <PartThreePlotCard
            heading={
              <>
                核関数の波形比較：ディリクレ核 <MathInline tex={`D_{${N}}(u)`} /> vs フェイェール核{' '}
                <MathInline tex={`K_{${N}}^{\\mathrm{F}}(u)`} />
              </>
            }
            note={`ピーク D_${N}(0) = ${kernelPlot.peakD}、最小値 min D_${N} ≈ ${formatSigned(kernelPlot.minD, 2)}（標本値）`}
            legend={kernelLegend}
          >
            <CartesianPlot
              ariaLabel={`ディリクレ核 D_${N}(u) とフェイェール核 K_${N}^F(u) の比較（u は -0.5 から 0.5）。D_${N}(0) = ${kernelPlot.peakD}、標本最小値 ${formatSigned(kernelPlot.minD, 2)}。`}
              xDomain={[-0.5, 0.5]}
              yDomain={kernelPlot.yDomain}
              xTicks={[-0.5, -0.25, 0, 0.25, 0.5]}
              yTicks={kernelPlot.yTicks}
              xLabel="変位 u（周期 1）"
              yLabel="核の値"
              height={264}
              series={kernelPlot.series}
            />
          </PartThreePlotCard>
        </PartThreeColumns>
      ) : (
        <PartThreeColumns placement="top" ratio="3:2">
          <PartThreePlotCard
            heading={
              <>
                全波形比較（<MathInline tex="x \in [-1, 1]" />）：
                <MathInline tex={meta.formulaTex} />
              </>
            }
            note={<MathInline tex={meta.coeffTex} />}
            legend={waveLegend}
          >
            <CartesianPlot
              ariaLabel={`周期関数 ${meta.label} に対する N = ${N} のフーリエ部分和 S_N とフェイェール平均 σ_N の比較（x は -1 から 1）。`}
              xDomain={[-1, 1]}
              yDomain={meta.yDomain}
              xTicks={[-1, -0.5, 0, 0.5, 1]}
              yTicks={meta.yTicks}
              xLabel="x"
              yLabel="値"
              series={mainPlot.series}
              bands={mainPlot.bands}
              markers={mainPlot.markers}
            />
          </PartThreePlotCard>

          {mode === 'zoom' ? (
            <PartThreePlotCard
              heading={
                <>
                  <MathInline tex="x = 0" /> 近傍の拡大図（
                  <MathInline tex={`[-${zoomHalf.toFixed(3)},\\, ${zoomHalf.toFixed(3)}]`} />）
                </>
              }
              note={meta.jumpHeight > 0 ? '赤破線＝ギブズ理論極限 (8.95%)' : '連続点（角の丸まり）'}
              legend={
                meta.jumpHeight > 0
                  ? [
                      { id: 'z-g', kind: 'dotted', color: 'rose', label: 'ギブズ極限 (±8.95%×跳び幅)' },
                      {
                        id: 'z-m',
                        kind: 'dot',
                        color: 'rose',
                        label:
                          preset === 'sawtooth'
                            ? 'S_N の中点 0（関数値 B̃₁(0)=−1/2 と区別）'
                            : '中点収束位置'
                      }
                    ]
                  : [{ id: 'z-c', kind: 'dashed', color: 'muted', label: '元の三角波 F(x)' }]
              }
            >
              <CartesianPlot
                ariaLabel={`x = 0 近傍（-${zoomHalf.toFixed(3)} から ${zoomHalf.toFixed(3)}）の拡大プロット。${meta.label}、N = ${N}。`}
                xDomain={zoomPlot.xDomain}
                yDomain={meta.yDomain}
                xTicks={zoomPlot.xTicks}
                yTicks={meta.yTicks}
                xLabel="x（拡大）"
                yLabel="値"
                series={zoomPlot.series}
                hLines={zoomPlot.hLines}
                markers={zoomPlot.markers}
              />
            </PartThreePlotCard>
          ) : (
            <PartThreePlotCard
              heading={
                <>
                  核関数比較：<MathInline tex={`D_{${N}}(u)`} /> vs{' '}
                  <MathInline tex={`K_{${N}}^{\\mathrm{F}}(u)`} />
                </>
              }
              note={`標本最小値 min D_${N} ≈ ${formatSigned(kernelPlot.minD, 2)} < 0`}
              legend={kernelLegend}
            >
              <CartesianPlot
                ariaLabel={`ディリクレ核 D_${N}(u) と非負のフェイェール核 K_${N}^F(u) の比較（u は -0.5 から 0.5）。`}
                xDomain={[-0.5, 0.5]}
                yDomain={kernelPlot.yDomain}
                xTicks={[-0.5, -0.25, 0, 0.25, 0.5]}
                yTicks={kernelPlot.yTicks}
                xLabel="u"
                yLabel="核"
                series={kernelPlot.series}
              />
            </PartThreePlotCard>
          )}
        </PartThreeColumns>
      )}

      {/* 下段：操作と数値読み取り（上段と同一の列比率 3:2 または 1:0） */}
      <PartThreeColumns placement="bottom" ratio={colRatio}>
        <div className="p3-card">
          <h5 className="p3-card-title">操作コントロール</h5>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={nSliderId}>
              <span>
                打ち切り次数 <MathInline tex="N" />
              </span>
              <span className="p3-mono">N = {N}</span>
            </label>
            <input
              id={nSliderId}
              type="range"
              className="p3-slider"
              min={1}
              max={80}
              step={1}
              value={N}
              onChange={(e) => setN(Number(e.target.value))}
            />
            <div className="p3-btn-row" role="group" aria-label="代表的な打ち切り次数 N">
              {[3, 12, 30, 80].map((nv) => (
                <button
                  key={nv}
                  type="button"
                  className={`p3-chip-btn is-sm${N === nv ? ' is-active' : ''}`}
                  aria-pressed={N === nv}
                  onClick={() => setN(nv)}
                >
                  N = {nv}
                </button>
              ))}
            </div>
          </div>

          <div className="p3-control-block">
            <span className="p3-control-label">表示重ね合わせ</span>
            <div className="p3-btn-row">
              <label
                className={`p3-toggle-label${showSN ? ' is-checked' : ''}`}
                htmlFor={snToggleId}
              >
                <input
                  id={snToggleId}
                  type="checkbox"
                  className="p3-toggle-input"
                  checked={showSN}
                  onChange={(e) => setShowSN(e.target.checked)}
                />
                <span>
                  フーリエ部分和 <MathInline tex="S_N(x)" />
                </span>
              </label>
              <label
                className={`p3-toggle-label${showSigma ? ' is-checked' : ''}`}
                htmlFor={sigToggleId}
              >
                <input
                  id={sigToggleId}
                  type="checkbox"
                  className="p3-toggle-input"
                  checked={showSigma}
                  onChange={(e) => setShowSigma(e.target.checked)}
                />
                <span>
                  フェイェール平均 <MathInline tex="\sigma_N(x)" />
                </span>
              </label>
            </div>
          </div>

          <div className="p3-control-block">
            <span className="p3-control-label">右パネル・核関数表示モード</span>
            <div className="p3-segmented" role="group" aria-label="表示モード切替">
              <button
                type="button"
                className={`p3-segmented-btn${mode === 'zoom' ? ' is-active' : ''}`}
                aria-pressed={mode === 'zoom'}
                onClick={() => setMode('zoom')}
              >
                x = 0 近傍ズーム
              </button>
              <button
                type="button"
                className={`p3-segmented-btn${mode === 'kernel-side' ? ' is-active' : ''}`}
                aria-pressed={mode === 'kernel-side'}
                onClick={() => setMode('kernel-side')}
              >
                ディリクレ核 D_N 並置比較
              </button>
              <button
                type="button"
                className={`p3-segmented-btn${mode === 'kernel-only' ? ' is-active' : ''}`}
                aria-pressed={mode === 'kernel-only'}
                onClick={() => setMode('kernel-only')}
              >
                ディリクレ核単独確認
              </button>
            </div>
          </div>

          {mode === 'zoom' ? (
            <div className="p3-control-block">
              <span className="p3-control-label">拡大ズーム幅の切替</span>
              <div className="p3-segmented" role="group" aria-label="ズーム幅切替">
                <button
                  type="button"
                  className={`p3-segmented-btn${zoomSpan === 'fixed' ? ' is-active' : ''}`}
                  aria-pressed={zoomSpan === 'fixed'}
                  onClick={() => setZoomSpan('fixed')}
                >
                  固定幅 [−0.16, 0.16]
                </button>
                <button
                  type="button"
                  className={`p3-segmented-btn${zoomSpan === 'gibbs' ? ' is-active' : ''}`}
                  aria-pressed={zoomSpan === 'gibbs'}
                  onClick={() => setZoomSpan('gibbs')}
                >
                  ギブズ波追従 (±3/(2N+1))
                </button>
              </div>
            </div>
          ) : null}
        </div>

        <div className="p3-card">
          <h5 className="p3-card-title">中点収束・ギブズ現象の読み取り</h5>

          <div className="p3-subhead">
            <span>
              <MathInline tex="x = 0" /> における左右極限と中点
            </span>
            <span className="p3-kind-tag is-exact">定理 21.1</span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                左右極限 <MathInline tex="F(0-),\ F(0+)" />
              </dt>
              <dd className="p3-readout-val">
                {formatSigned(meta.f0Minus, 2)} / {formatSigned(meta.f0Plus, 2)}
              </dd>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                中点 <MathInline tex="\frac{1}{2}(F(0+)+F(0-))" />
              </dt>
              <dd className="p3-readout-val is-rose">{formatSigned(meta.midpoint0, 4)}</dd>
              {preset === 'sawtooth' ? (
                <dd className="p3-readout-sub">
                  元の関数値 <MathInline tex="\widetilde{B}_1(0) = \{0\} - \frac{1}{2}" /> ={' '}
                  {formatSigned(metrics.exactAt0, 2)}（中点マーカー 0 とは別）
                </dd>
              ) : preset === 'square' ? (
                <dd className="p3-readout-sub">
                  元の関数値 <MathInline tex="F_{\mathrm{sq}}(0)" /> ={' '}
                  {formatSigned(metrics.exactAt0, 2)}（中点 0 と一致）
                </dd>
              ) : null}
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                <MathInline tex={`S_{${N}}(F; 0)`} /> / <MathInline tex={`\\sigma_{${N}}(F; 0)`} />
              </dt>
              <dd className="p3-readout-val is-primary">
                {formatSigned(metrics.sn0, 4)} / {formatSigned(metrics.sigma0, 4)}
              </dd>
            </div>

            {meta.jumpHeight > 0 ? (
              <>
                <div className="p3-readout-row is-highlight">
                  <dt className="p3-readout-key">
                    <MathInline tex={`S_{${N}}`} /> のオーバーシュート（跳び幅比）
                  </dt>
                  <dd className="p3-readout-val is-amber">
                    {formatSigned(metrics.overshootSN, 4)}（{metrics.overshootSNPct.toFixed(2)}%）
                  </dd>
                  <dd className="p3-readout-sub">
                    {metrics.hasOvershoot ? (
                      <>
                        理論極限 {(GIBBS_CONSTANT * 100).toFixed(2)}%（超過ピーク位置 x = ±
                        {metrics.peakX.toFixed(4)}）
                      </>
                    ) : (
                      <>
                        この次数 N = {N} では超過なし（正側の第 1 極値 x = +{metrics.peakX.toFixed(4)} で値{' '}
                        {formatSigned(metrics.snAtPeak, 4)}、理論極限{' '}
                        {(GIBBS_CONSTANT * 100).toFixed(2)}%）
                      </>
                    )}
                  </dd>
                </div>
                <div className="p3-readout-row">
                  <dt className="p3-readout-key">
                    <MathInline tex={`\\sigma_{${N}}`} /> のオーバーシュート
                  </dt>
                  <dd className="p3-readout-val is-secondary">
                    {formatSigned(metrics.overshootSigma, 4)}（{metrics.overshootSigmaPct.toFixed(2)}%）
                  </dd>
                </div>
              </>
            ) : (
              <div className="p3-readout-row is-highlight">
                <dt className="p3-readout-key">一様最大誤差（S_N / σ_N）</dt>
                <dd className="p3-readout-val is-secondary">
                  {formatSigned(metrics.uniformErrSN ?? 0, 4)} /{' '}
                  {formatSigned(metrics.uniformErrSigma ?? 0, 4)}
                </dd>
                <dd className="p3-readout-sub">連続関数のためギブズ現象（行き過ぎ）は発生しません</dd>
              </div>
            )}

            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                核の最小値 <MathInline tex={`\\min D_{${N}}`} />（標本値） /{' '}
                <MathInline tex={`\\min K_{${N}}^{\\mathrm{F}}`} />
              </dt>
              <dd className="p3-readout-val">
                {formatSigned(kernelPlot.minD, 2)} / 0.00
              </dd>
              <dd className="p3-readout-sub">
                <MathInline tex={`\\min D_{${N}}`} /> は描画格子上の標本値（
                <MathInline tex={`K_{${N}}^{\\mathrm{F}}(u) \\ge 0`} /> は理論最小値 0）
              </dd>
            </div>
          </dl>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}

/* ============================================================================
 * 対話型図解 21.2：ポアソン和公式の双対格子和とヤコビのテータ反転（fig-21-02）
 *   thm-21-2（ポアソン和公式）
 *   def-21-2（ヤコビのテータ関数 θ(t)）
 *   thm-21-3（テータ反転対称性と漸近評価）
 * ============================================================================ */

type Fig19_2Mode = 'bars' | 'wave-curve';

interface Fig19_2Preset {
  readonly id: string;
  readonly label: string;
  readonly t: number;
  readonly x: number;
  readonly N: number;
}

const FIG19_2_T_MIN = 0.05;
const FIG19_2_T_MAX = 5.0;
const FIG19_2_LOG_RATIO = Math.log(FIG19_2_T_MAX / FIG19_2_T_MIN);
const FIG19_2_CONVERGED_RADIUS = 40;
const FIG19_2_BAR_RADIUS = 15;

const FIG19_2_PRESETS: readonly Fig19_2Preset[] = [
  { id: 'small-t', label: 't = 0.05（空間鈍・双対超速）', t: 0.05, x: 0, N: 4 },
  { id: 'text-ex', label: 't = 0.10（本文の例）', t: 0.1, x: 0, N: 3 },
  { id: 'self-dual', label: 't = 1.00（自己双対点）', t: 1.0, x: 0, N: 3 },
  { id: 'large-t', label: 't = 5.00（空間超速・双対鈍）', t: 5.0, x: 0, N: 2 },
  { id: 'shifted', label: 't = 0.25, x = 0.50（シフト交互符号）', t: 0.25, x: 0.5, N: 4 }
];

const FIG19_2_DEFAULT_T = 0.2;
const FIG19_2_DEFAULT_X = 0.0;
const FIG19_2_DEFAULT_N = 4;

function tToLogSlider(t: number): number {
  return clamp(Math.log(t / FIG19_2_T_MIN) / FIG19_2_LOG_RATIO, 0, 1);
}

function logSliderToT(u: number): number {
  const raw = FIG19_2_T_MIN * Math.exp(clamp(u, 0, 1) * FIG19_2_LOG_RATIO);
  return Number(clamp(raw, FIG19_2_T_MIN, FIG19_2_T_MAX).toFixed(4));
}

function evalSpaceSum(t: number, x: number, radius: number): number {
  let s = 0;
  for (let m = -radius; m <= radius; m += 1) {
    const d = x + m;
    s += Math.exp(-Math.PI * t * d * d);
  }
  return s;
}

/**
 * 双対格子和 (1/√t) Σ_{|n|≤R} e^{-π n^2 / t} cos(2π n x)
 * （シフト x ≠ 0 では +n と −n を組にして実部 cos(2π n x) 因子を必ず反映する）
 */
function evalDualSum(t: number, x: number, radius: number): number {
  const invSqrtT = 1 / Math.sqrt(t);
  let s = 1;
  for (let n = 1; n <= radius; n += 1) {
    s += 2 * Math.exp((-Math.PI * n * n) / t) * Math.cos(TWO_PI * n * x);
  }
  return invSqrtT * s;
}

export function PoissonThetaDualityFigure() {
  const uid = useId();
  const [t, setT] = useState<number>(FIG19_2_DEFAULT_T);
  const [shiftX, setShiftX] = useState<number>(FIG19_2_DEFAULT_X);
  const [N, setN] = useState<number>(FIG19_2_DEFAULT_N);
  const [mode, setMode] = useState<Fig19_2Mode>('bars');

  const handleReset = useCallback(() => {
    setT(FIG19_2_DEFAULT_T);
    setShiftX(FIG19_2_DEFAULT_X);
    setN(FIG19_2_DEFAULT_N);
    setMode('bars');
  }, []);

  const applyPreset = useCallback((p: Fig19_2Preset) => {
    setT(p.t);
    setShiftX(p.x);
    setN(p.N);
  }, []);

  const isExactZeroShift = Math.abs(shiftX) < 1e-9;
  const isUnitShift = Math.abs(shiftX - 1) < 1e-9;
  const isIntegerShift = isExactZeroShift || isUnitShift;

  // 有限打切り和（|m|, |n| ≤ N）と高精度収束値（|m|, |n| ≤ 40）を厳密に区別して算出
  const sums = useMemo(() => {
    const spaceTrunc = evalSpaceSum(t, shiftX, N);
    const dualTrunc = evalDualSum(t, shiftX, N);
    const spaceConv = evalSpaceSum(t, shiftX, FIG19_2_CONVERGED_RADIUS);
    const dualConv = evalDualSum(t, shiftX, FIG19_2_CONVERGED_RADIUS);
    // 収束がより速い側を基準収束値とする（両者は全範囲で倍精度一致）
    const refConv = t >= 1 ? spaceConv : dualConv;
    const errSpace = Math.abs(spaceTrunc - refConv);
    const errDual = Math.abs(dualTrunc - refConv);
    const convDiff = Math.abs(spaceConv - dualConv);
    const truncDiff = Math.abs(spaceTrunc - dualTrunc);

    // 空間側の次項対（m = ±(N+1)）の和と、双対側で cos(2π(N+1)x) を省いた次項対絶対値の上界（対数オーダー）
    const d1 = N + 1 - shiftX;
    const d2 = N + 1 + shiftX;
    const log10NextSpace =
      -Math.PI * t * d1 * d1 * LOG10_E +
      Math.log10(1 + Math.exp(-Math.PI * t * (d2 * d2 - d1 * d1)));
    const log10NextDual =
      Math.log10(2 / Math.sqrt(t)) - ((Math.PI * (N + 1) * (N + 1)) / t) * LOG10_E;

    // 主項（t < 1 で 1/√t、t ≥ 1 で 1）との差の近似（第 1 尾部対）と定理 21.3(3) の理論尾部上界
    const log10MainTailApprox =
      t >= 1
        ? Math.log10(2) - Math.PI * t * LOG10_E
        : Math.log10(2 / Math.sqrt(t)) - (Math.PI / t) * LOG10_E;
    const log10ThmBound =
      t >= 1
        ? Math.log10(2.001) - Math.PI * t * LOG10_E
        : Math.log10(2.001 / Math.sqrt(t)) - (Math.PI / t) * LOG10_E;

    return {
      spaceTrunc,
      dualTrunc,
      spaceConv,
      dualConv,
      refConv,
      errSpace,
      errDual,
      convDiff,
      truncDiff,
      log10NextSpace,
      log10NextDual,
      log10MainTailApprox,
      log10ThmBound
    };
  }, [t, shiftX, N]);

  // モード 1：左右の格子項棒グラフデータ
  const barData = useMemo(() => {
    const spaceBars: DiscreteBarItem[] = [];
    const dualBars: DiscreteBarItem[] = [];
    const invSqrtT = 1 / Math.sqrt(t);
    let maxSpace = 1;
    let minDual = 0;
    let maxDual = invSqrtT;

    for (let k = -FIG19_2_BAR_RADIUS; k <= FIG19_2_BAR_RADIUS; k += 1) {
      const sv = Math.exp(-Math.PI * t * (shiftX + k) * (shiftX + k));
      spaceBars.push({
        index: k,
        value: sv,
        highlighted: Math.abs(k) <= N,
        color: 'primary'
      });
      if (sv > maxSpace) maxSpace = sv;

      const dv = invSqrtT * Math.exp((-Math.PI * k * k) / t) * Math.cos(TWO_PI * k * shiftX);
      dualBars.push({
        index: k,
        value: dv,
        highlighted: Math.abs(k) <= N,
        color: dv < 0 ? 'rose' : 'secondary'
      });
      if (dv < minDual) minDual = dv;
      if (dv > maxDual) maxDual = dv;
    }

    const ySpaceHi = niceCeiling(maxSpace * 1.12, 1);
    const yDualHi = niceCeiling(maxDual * 1.12, 1);
    const yDualLo = minDual < -1e-4 ? -niceCeiling(Math.abs(minDual) * 1.2, 0.25) : 0;

    return {
      spaceBars,
      dualBars,
      spaceYDomain: [0, ySpaceHi] as readonly [number, number],
      spaceYTicks: makeLinearTicks(0, ySpaceHi, 4),
      dualYDomain: [yDualLo, yDualHi] as readonly [number, number],
      dualYTicks: makeLinearTicks(yDualLo, yDualHi, 4),
      hasNegativeDual: minDual < -1e-4
    };
  }, [t, shiftX, N]);

  // モード 2 左：周期化波形 F_t(x') と有限打切り（空間側・双対側）
  const waveData = useMemo(() => {
    const xMin = -0.5;
    const xMax = 1.5;
    const steps = 260;
    const convPts: Array<readonly [number, number]> = [];
    const spPts: Array<readonly [number, number]> = [];
    const duPts: Array<readonly [number, number]> = [];
    let yLo = Number.POSITIVE_INFINITY;
    let yHi = Number.NEGATIVE_INFINITY;

    for (let i = 0; i <= steps; i += 1) {
      const xp = xMin + ((xMax - xMin) * i) / steps;
      const cv =
        t >= 1
          ? evalSpaceSum(t, xp, FIG19_2_CONVERGED_RADIUS)
          : evalDualSum(t, xp, FIG19_2_CONVERGED_RADIUS);
      const sv = evalSpaceSum(t, xp, N);
      const dv = evalDualSum(t, xp, N);
      convPts.push([xp, cv]);
      spPts.push([xp, sv]);
      duPts.push([xp, dv]);
      yLo = Math.min(yLo, cv, sv, dv);
      yHi = Math.max(yHi, cv, sv, dv);
    }

    const avg = 1 / Math.sqrt(t);
    yLo = Math.min(yLo, avg);
    yHi = Math.max(yHi, avg);
    const span = Math.max(0.25, yHi - yLo);
    const domLo = Math.max(0, yLo - span * 0.2);
    const domHi = yHi + span * 0.2;

    return {
      yDomain: [domLo, domHi] as readonly [number, number],
      yTicks: makeLinearTicks(domLo, domHi, 4),
      series: [
        { id: 'ft-conv', points: convPts, color: 'primary' as const, strokeWidth: 2.3 },
        { id: 'ft-sp', points: spPts, color: 'amber' as const, strokeWidth: 1.75, dash: '5 3' },
        { id: 'ft-du', points: duPts, color: 'secondary' as const, strokeWidth: 1.85, dash: '2 3' }
      ],
      hLines: [
        {
          id: 'ft-avg',
          value: avg,
          color: 'muted' as const,
          dash: '4 3',
          label: `平均 1/√t = ${avg.toFixed(3)}`
        }
      ],
      vLines: [
        {
          id: 'cur-x',
          value: shiftX,
          color: 'rose' as const,
          dash: '3 3',
          label: `x = ${shiftX.toFixed(2)}`
        }
      ],
      markers: [
        {
          id: 'cur-fx',
          x: shiftX,
          y: sums.refConv,
          color: 'rose' as const,
          kind: 'dot' as const,
          radius: 4.4
        }
      ]
    };
  }, [t, shiftX, N, sums.refConv]);

  // モード 2 右：t 対 θ(t) 曲線（x = 0 基準）と有限打切りの乖離
  const thetaCurveData = useMemo(() => {
    const uMin = Math.log10(FIG19_2_T_MIN);
    const uMax = Math.log10(FIG19_2_T_MAX);
    const steps = 200;
    const exactPts: Array<readonly [number, number]> = [];
    const asymPts: Array<readonly [number, number]> = [];
    const spPts: Array<readonly [number, number]> = [];
    const duPts: Array<readonly [number, number]> = [];

    for (let i = 0; i <= steps; i += 1) {
      const u = uMin + ((uMax - uMin) * i) / steps;
      const sv = Math.pow(10, u);
      const ex = sv >= 1 ? evalSpaceSum(sv, 0, 30) : evalDualSum(sv, 0, 30);
      const asym = sv < 1 ? 1 / Math.sqrt(sv) : 1;
      const spN = evalSpaceSum(sv, 0, N);
      const duN = evalDualSum(sv, 0, N);
      exactPts.push([u, ex]);
      asymPts.push([u, asym]);
      spPts.push([u, spN]);
      duPts.push([u, duN]);
    }

    const curU = Math.log10(t);
    const curTheta0 = t >= 1 ? evalSpaceSum(t, 0, 30) : evalDualSum(t, 0, 30);
    const curSp0 = evalSpaceSum(t, 0, N);
    const curDu0 = evalDualSum(t, 0, N);
    const tickTs = [0.05, 0.1, 0.2, 0.5, 1, 2, 5];

    const markers: PlotMarker[] = [
      { id: 'th-ex', x: curU, y: curTheta0, color: 'primary', kind: 'dot', radius: 4.5 },
      { id: 'th-sp', x: curU, y: curSp0, color: 'amber', kind: 'ring', radius: 4.2 },
      { id: 'th-du', x: curU, y: curDu0, color: 'secondary', kind: 'diamond', radius: 4.2 }
    ];
    if (!isIntegerShift) {
      markers.push({
        id: 'th-sh',
        x: curU,
        y: sums.refConv,
        color: 'rose',
        kind: 'dot',
        radius: 4.2,
        label: 'F_t(x)'
      });
    }

    return {
      xDomain: [uMin, uMax] as readonly [number, number],
      yDomain: [0, 5.0] as readonly [number, number],
      xTicks: tickTs.map((v) => Math.log10(v)),
      yTicks: [0, 1, 2, 3, 4, 5],
      series: [
        { id: 'th-asym', points: asymPts, color: 'muted' as const, strokeWidth: 1.4, dash: '3 3' },
        { id: 'th-sp-c', points: spPts, color: 'amber' as const, strokeWidth: 1.75, dash: '5 3' },
        { id: 'th-du-c', points: duPts, color: 'secondary' as const, strokeWidth: 1.75, dash: '2 3' },
        { id: 'th-ex-c', points: exactPts, color: 'primary' as const, strokeWidth: 2.3 }
      ],
      vLines: [
        { id: 't-one', value: 0, color: 'muted' as const, dash: '2 3', label: 't=1' },
        { id: 't-cur', value: curU, color: 'rose' as const, dash: '4 3', label: `t=${t.toFixed(2)}` }
      ],
      markers
    };
  }, [t, N, isIntegerShift, sums.refConv]);

  const tSliderId = `${uid}-fig19-2-t`;
  const xSliderId = `${uid}-fig19-2-x`;
  const nSliderId = `${uid}-fig19-2-n`;

  const fasterLabel =
    t < 0.95
      ? '双対側 (1/t) が圧倒的に高速収束'
      : t > 1.05
        ? '空間側 (t) が圧倒的に高速収束'
        : 't ≈ 1：両辺が対称に高速収束';

  return (
    <PartThreeFigure
      ariaLabel="対話型図解 21.2：ポアソン和公式の双対格子和とヤコビのテータ反転"
      title="対話型図解 21.2：ポアソン和公式の双対格子和とヤコビのテータ反転"
      subtitle={
        <>
          シフト付きポアソン和公式（定理 21.2・定理 21.3）
          <MathInline tex="\sum_{m\in\mathbb{Z}} e^{-\pi t(x+m)^2} = \frac{1}{\sqrt{t}}\sum_{n\in\mathbb{Z}} e^{-\pi n^2/t}\cos(2\pi n x)" />
          （<MathInline tex="x=0" /> でヤコビのテータ反転 <MathInline tex="\theta(t)=t^{-1/2}\theta(1/t)" />）において、
          <strong>収束値の一致</strong>と<strong>有限打切り半径 N での収束速度の交換</strong>を区別して確認します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">代表例プリセット</span>
            <div className="p3-toolbar-actions">
              <span className="p3-status-pill is-info">{fasterLabel}</span>
              <button type="button" className="p3-chip-btn is-reset" onClick={handleReset}>
                初期値へ戻す
              </button>
            </div>
          </div>
          <div className="p3-btn-row" role="group" aria-label="テータ反転代表例">
            {FIG19_2_PRESETS.map((p) => {
              const active =
                Math.abs(t - p.t) < 0.004 && Math.abs(shiftX - p.x) < 0.005 && N === p.N;
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`p3-chip-btn is-sm${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => applyPreset(p)}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>
      }
      questions={[
        <>
          <strong>t = 0.05</strong>（<MathInline tex="1/t = 20" />）に合わせ、左の空間側格子では多数の棒が打ち切り範囲{' '}
          <MathInline tex="|m|\le N" /> の外まで裾を引く一方、右の双対側では <MathInline tex="n=0" /> の主項{' '}
          <MathInline tex="t^{-1/2}" /> だけで 26 桁以上確定する劇的な交換を確かめましょう。
        </>,
        <>
          <strong>シフト x = 0.50</strong> を入れると、双対側の各項に <MathInline tex="\cos(2\pi n x)=(-1)^n" /> が掛かり正負の棒が交互に現れます。この符号因子を含めて初めて両辺の収束値が一致することを確認しましょう。
        </>,
        <>
          <strong>周期化波形モード</strong>に切り替え、<MathInline tex="t" /> を小さくすると{' '}
          <MathInline tex="F_t(x)" /> がほぼ平坦な定数 <MathInline tex="1/\sqrt{t}" /> に張り付くこと、および右図で空間側・双対側の有限打切り曲線がそれぞれ{' '}
          <MathInline tex="t \ll 1,\ t \gg 1" /> で真の <MathInline tex="\theta(t)" /> から剥がれる様子を見ましょう。
        </>
      ]}
      disclaimer={
        <>
          <strong>証明との区別：</strong>
          本図解における有限打切り和（<MathInline tex="|m|,|n|\le N" />）および高精度参照和（
          <MathInline tex="|m|,|n|\le 40" />）の数値一致はポアソン和公式とテータ反転の実験的確認であり、定理 21.2 および定理 21.3 の厳密な解析的証明を代替するものではありません。
        </>
      }
    >
      {/* 上段二列（比率 1:1、両モードで維持） */}
      {mode === 'bars' ? (
        <PartThreeColumns placement="top" ratio="1:1">
          <PartThreePlotCard
            heading={
              <>
                空間側格子項 <MathInline tex="e^{-\pi t (x + m)^2}" />
              </>
            }
            note={`t = ${t.toFixed(3)}, x = ${shiftX.toFixed(2)}（帯内：|m| ≤ ${N}）`}
            legend={[
              { id: 'bs-in', kind: 'bar', color: 'primary', label: `有限和に含む項 (|m| ≤ ${N})` },
              { id: 'bs-out', kind: 'bar-soft', color: 'primary', label: `打ち切り外の残余項 (|m| > ${N})` }
            ]}
          >
            <DiscreteBarPlot
              ariaLabel={`空間側の格子項 e^{-πt(x+m)^2} の棒グラフ（t = ${t.toFixed(3)}, x = ${shiftX.toFixed(2)}, 打ち切り半径 N = ${N}）。`}
              bars={barData.spaceBars}
              yDomain={barData.spaceYDomain}
              yTicks={barData.spaceYTicks}
              xLabel="整数格子点 m"
              yLabel="項の値"
              cutoffRadius={N}
            />
          </PartThreePlotCard>

          <PartThreePlotCard
            heading={
              <>
                双対側格子項{' '}
                <MathInline tex="\frac{1}{\sqrt{t}} e^{-\pi n^2 / t}\cos(2\pi n x)" />
              </>
            }
            note={`1/t = ${(1 / t).toFixed(2)}${barData.hasNegativeDual ? '（cos 因子で負項あり）' : ''}`}
            legend={[
              { id: 'bd-pos', kind: 'bar', color: 'secondary', label: `正の双対項 (|n| ≤ ${N})` },
              ...(barData.hasNegativeDual
                ? [{ id: 'bd-neg', kind: 'bar' as const, color: 'rose' as const, label: '負の双対項 (cos(2πnx) < 0)' }]
                : []),
              { id: 'bd-out', kind: 'bar-soft', color: 'secondary', label: `打ち切り外の残余項 (|n| > ${N})` }
            ]}
          >
            <DiscreteBarPlot
              ariaLabel={`双対側の格子項 (1/√t) e^{-πn^2/t} cos(2πnx) の棒グラフ（1/t = ${(1 / t).toFixed(2)}, x = ${shiftX.toFixed(2)}, 打ち切り半径 N = ${N}）。`}
              bars={barData.dualBars}
              yDomain={barData.dualYDomain}
              yTicks={barData.dualYTicks}
              xLabel="双対格子点 n"
              yLabel="項の値（符号付）"
              cutoffRadius={N}
            />
          </PartThreePlotCard>
        </PartThreeColumns>
      ) : (
        <PartThreeColumns placement="top" ratio="1:1">
          <PartThreePlotCard
            heading={
              <>
                周期化波形 <MathInline tex="F_t(x') = \sum_{m\in\mathbb{Z}} e^{-\pi t(x'+m)^2}" />
              </>
            }
            note={`t = ${t.toFixed(3)}（t が小さいほど定数 1/√t へ平坦化）`}
            legend={[
              { id: 'w-conv', kind: 'line', color: 'primary', label: '収束値 F_t(x′)' },
              { id: 'w-sp', kind: 'dashed', color: 'amber', label: `空間側有限和 (|m|≤${N})` },
              { id: 'w-du', kind: 'dotted', color: 'secondary', label: `双対フーリエ有限和 (|n|≤${N})` }
            ]}
          >
            <CartesianPlot
              ariaLabel={`周期化波形 F_t(x') と空間側・双対側の有限打切り和（N = ${N}, t = ${t.toFixed(3)}）の比較（x' は -0.5 から 1.5）。`}
              xDomain={[-0.5, 1.5]}
              yDomain={waveData.yDomain}
              xTicks={[-0.5, 0, 0.5, 1, 1.5]}
              yTicks={waveData.yTicks}
              xLabel="シフト変数 x′（周期 1）"
              yLabel="F_t(x′)"
              series={waveData.series}
              hLines={waveData.hLines}
              vLines={waveData.vLines}
              markers={waveData.markers}
            />
          </PartThreePlotCard>

          <PartThreePlotCard
            heading={
              <>
                <MathInline tex="t" /> 対 <MathInline tex="\theta(t) = t^{-1/2}\theta(1/t)" /> 曲線と有限打切り
              </>
            }
            note="横軸は対数スケール（t ∈ [0.05, 5.0]）"
            legend={[
              { id: 'tc-ex', kind: 'line', color: 'primary', label: '収束曲線 θ(t)' },
              { id: 'tc-sp', kind: 'dashed', color: 'amber', label: `空間打切り (|m|≤${N})` },
              { id: 'tc-du', kind: 'dotted', color: 'secondary', label: `双対打切り (|n|≤${N})` },
              { id: 'tc-as', kind: 'dotted', color: 'muted', label: '主項 1/√t (t<1), 1 (t≥1)' }
            ]}
          >
            <CartesianPlot
              ariaLabel={`テータ関数 θ(t) の収束曲線と空間側・双対側の有限打切り（N = ${N}）の t 依存比較（対数横軸 t は 0.05 から 5.0）。`}
              xDomain={thetaCurveData.xDomain}
              yDomain={thetaCurveData.yDomain}
              xTicks={thetaCurveData.xTicks}
              yTicks={thetaCurveData.yTicks}
              formatXTick={(u) => formatAxisTick(Math.pow(10, u))}
              xLabel="パラメータ t（対数軸）"
              yLabel="θ(t)"
              series={thetaCurveData.series}
              vLines={thetaCurveData.vLines}
              markers={thetaCurveData.markers}
            />
          </PartThreePlotCard>
        </PartThreeColumns>
      )}

      {/* 下段二列（比率 1:1、上段と境目を揃える） */}
      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作コントロール</h5>

          <div className="p3-control-block">
            <span className="p3-control-label">表示モード</span>
            <div className="p3-segmented" role="group" aria-label="表示モード切替">
              <button
                type="button"
                className={`p3-segmented-btn${mode === 'bars' ? ' is-active' : ''}`}
                aria-pressed={mode === 'bars'}
                onClick={() => setMode('bars')}
              >
                テータ反転両辺比較（t vs 1/t）
              </button>
              <button
                type="button"
                className={`p3-segmented-btn${mode === 'wave-curve' ? ' is-active' : ''}`}
                aria-pressed={mode === 'wave-curve'}
                onClick={() => setMode('wave-curve')}
              >
                周期化波形 F_t(x) とフーリエ展開
              </button>
            </div>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={tSliderId}>
              <span>
                テータパラメータ <MathInline tex="t" />（対数スライダー）
              </span>
              <span className="p3-mono">
                t = {t.toFixed(3)} / 1/t = {(1 / t).toFixed(2)}
              </span>
            </label>
            <input
              id={tSliderId}
              type="range"
              className="p3-slider"
              min={0}
              max={1}
              step={0.005}
              value={tToLogSlider(t)}
              onChange={(e) => setT(logSliderToT(Number(e.target.value)))}
            />
            <div className="p3-slider-scale">
              <span>0.05</span>
              <span>0.20</span>
              <span>1.00</span>
              <span>5.00</span>
            </div>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={xSliderId}>
              <span>
                シフトパラメータ <MathInline tex="x" />（0 で標準 <MathInline tex="\theta(t)" />；x = 1 は無限和のみ一致）
              </span>
              <span className="p3-mono">x = {shiftX.toFixed(2)}</span>
            </label>
            <input
              id={xSliderId}
              type="range"
              className="p3-slider"
              min={0}
              max={1}
              step={0.02}
              value={shiftX}
              onChange={(e) => setShiftX(Number(e.target.value))}
            />
            <div className="p3-slider-scale">
              <span>0.00</span>
              <span>0.25</span>
              <span>0.50</span>
              <span>0.75</span>
              <span>1.00</span>
            </div>
          </div>

          <div className="p3-control-block">
            <label className="p3-control-label" htmlFor={nSliderId}>
              <span>
                打ち切り半径 <MathInline tex="N" />（<MathInline tex="|m|, |n| \le N" />）
              </span>
              <span className="p3-mono">N = {N}（合計 {2 * N + 1} 項）</span>
            </label>
            <input
              id={nSliderId}
              type="range"
              className="p3-slider"
              min={1}
              max={15}
              step={1}
              value={N}
              onChange={(e) => setN(Number(e.target.value))}
            />
            <div className="p3-slider-scale">
              <span>1</span>
              <span>5</span>
              <span>10</span>
              <span>15</span>
            </div>
          </div>
        </div>

        <div className="p3-card">
          <h5 className="p3-card-title">有限打切り和と収束値の対照表</h5>

          <div className="p3-subhead">
            <span>
              有限打切り和（<MathInline tex={`|m|, |n| \\le ${N}`} />）
            </span>
            <span className="p3-kind-tag is-amber">有限打切り</span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                空間側 有限和 <MathInline tex={`S_{\\mathrm{space},${N}}`} />
              </dt>
              <dd className="p3-readout-val is-primary">{sums.spaceTrunc.toFixed(10)}</dd>
              <dd className="p3-readout-sub">
                収束値との打切り誤差：
                {sums.errSpace < 1e-14
                  ? `< 10⁻¹⁴（倍精度丸め目安；次項対 m = ±${N + 1} の和 ≈ ${formatLog10Magnitude(sums.log10NextSpace)}）`
                  : formatScientific(sums.errSpace, 3)}
                {isUnitShift
                  ? `（x = 1 では周期性より無限和は θ(t) と等しいが、有限和は m+1 ∈ [${N === 1 ? '0' : `−${N - 1}`}, ${N + 1}] となり x = 0 の有限和とは異なる）`
                  : ''}
              </dd>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                双対側 有限和 <MathInline tex={`S_{\\mathrm{dual},${N}}`} />
              </dt>
              <dd className="p3-readout-val is-secondary">{sums.dualTrunc.toFixed(10)}</dd>
              <dd className="p3-readout-sub">
                収束値との打切り誤差：
                {sums.errDual < 1e-14
                  ? `< 10⁻¹⁴（倍精度丸め目安；cos を省いた次項対絶対値の上界の概算 ${formatLog10Magnitude(sums.log10NextDual)}）`
                  : formatScientific(sums.errDual, 3)}
              </dd>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">有限打切り同士の差 |左_N − 右_N|</dt>
              <dd className={`p3-readout-val ${sums.truncDiff > 1e-6 ? 'is-amber' : 'is-secondary'}`}>
                {sums.truncDiff < 1e-14 ? '< 10⁻¹⁴（丸め精度目安）' : formatScientific(sums.truncDiff, 3)}
              </dd>
            </div>
          </dl>

          <div className="p3-subhead">
            <span>
              高精度収束値（<MathInline tex="|m|, |n| \le 40" />）
            </span>
            <span className="p3-kind-tag is-exact">収束値一致</span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                空間側 収束値{' '}
                <MathInline
                  tex={isExactZeroShift ? '\\theta(t)' : isUnitShift ? 'F_t(1) = \\theta(t)' : 'F_t(x)'}
                />
              </dt>
              <dd className="p3-readout-val is-primary">{sums.spaceConv.toFixed(10)}</dd>
            </div>
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                双対側 収束値{' '}
                <MathInline
                  tex={
                    isIntegerShift
                      ? 't^{-1/2}\\theta(1/t)'
                      : 't^{-1/2}\\sum e^{-\\pi n^2/t}\\cos(2\\pi nx)'
                  }
                />
              </dt>
              <dd className="p3-readout-val is-secondary">{sums.dualConv.toFixed(10)}</dd>
            </div>
            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">両辺収束値の数値差</dt>
              <dd className="p3-readout-val is-secondary">
                {sums.convDiff < 1e-14 ? '< 10⁻¹⁴（丸め精度目安）' : formatScientific(sums.convDiff, 2)}
              </dd>
              <dd className="p3-readout-sub">
                {isIntegerShift
                  ? t < 1
                    ? `主項 1/√t = ${(1 / Math.sqrt(t)).toFixed(10)}、主項との差の近似 ≈ ${formatLog10Magnitude(sums.log10MainTailApprox)}、定理 21.3(3) 理論上界の概算 ${formatLog10Magnitude(sums.log10ThmBound)}${isUnitShift ? '（x = 1 は無限和のみ θ(t) と等しく、空間側有限和は x = 0 と異なる）' : ''}`
                    : `主項 1、主項との差の近似 ≈ ${formatLog10Magnitude(sums.log10MainTailApprox)}、定理 21.3(3) 理論上界の概算 ${formatLog10Magnitude(sums.log10ThmBound)}${isUnitShift ? '（x = 1 は無限和のみ θ(t) と等しく、空間側有限和は x = 0 と異なる）' : ''}`
                  : `シフト x = ${shiftX.toFixed(2)} のため cos(2πnx) 因子により双対和が F_t(x) に一致`}
              </dd>
            </div>
          </dl>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
