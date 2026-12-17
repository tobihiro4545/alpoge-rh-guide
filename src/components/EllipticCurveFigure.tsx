import { useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { MathInline } from './Math';
import {
  PartThreeColumns,
  PartThreeFigure,
  PartThreePlotCard,
  clamp,
  formatSigned,
  toSuperscript,
  type LegendItem
} from './PartThreePlot';
import './EllipticCurveFigure.css';

/* ============================================================================
 * 有限体算術・楕円曲線点数計算（F_p 直接計数・F_{p²} 直接計数・漸化式）
 * ============================================================================ */

const PRIMES = [5, 7, 11, 13, 17, 19, 23] as const;
type PrimeP = (typeof PRIMES)[number];

const MAX_N = 8;
const DEFAULT_P: PrimeP = 5;
const DEFAULT_A = 1;
const DEFAULT_B = 1;
const DEFAULT_X = 0;
const DEFAULT_N = 2;

const SUBSCRIPT_DIGITS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'] as const;

function toSubscript(n: number): string {
  return String(n)
    .split('')
    .map((ch) => SUBSCRIPT_DIGITS[Number(ch)] ?? ch)
    .join('');
}

function modP(val: number, p: number): number {
  const r = val % p;
  return r < 0 ? r + p : r;
}

function parseIntClamped(raw: string, fallback: number, lo: number, hi: number): number {
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) ? clamp(Math.trunc(n), lo, hi) : clamp(fallback, lo, hi);
}

function formatBigInt(v: bigint): string {
  const neg = v < 0n;
  const grouped = (neg ? -v : v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return neg ? `−${grouped}` : grouped;
}

function formatSignedBigInt(v: bigint): string {
  return v === 0n ? '0' : v > 0n ? `+${formatBigInt(v)}` : formatBigInt(v);
}

function formatBigIntTex(v: bigint): string {
  const neg = v < 0n;
  const grouped = (neg ? -v : v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '{,}');
  return neg ? `-${grouped}` : grouped;
}

function formatWeierstrass(a: number, b: number, asTex: boolean): string {
  let rhs = asTex ? 'x^3' : 'x³';
  if (a === 1) rhs += ' + x';
  else if (a > 1) rhs += ` + ${a}x`;
  if (b > 0) rhs += ` + ${b}`;
  return `${asTex ? 'y^2' : 'y²'} = ${rhs}`;
}

function formatZetaPolyTex(t: number, p: number): string {
  const tTerm =
    t === 0 ? '' : t === 1 ? ' - u' : t === -1 ? ' + u' : t > 0 ? ` - ${t}u` : ` + ${-t}u`;
  return `1${tTerm} + ${p}u^2`;
}

interface XSliceInfo {
  readonly x: number;
  readonly rhs: number;
  readonly ys: readonly number[];
  readonly isSingularX: boolean;
}

interface ExtensionEntry {
  readonly n: number;
  readonly origin: 'direct-1' | 'direct-2' | 'recurrence';
  readonly mainTerm: bigint; // p^n + 1
  readonly sN: bigint;
  readonly nRecurrence: bigint; // p^n + 1 - s_n
  readonly errFromMain: bigint; // N_n - (p^n + 1) = -s_n
  readonly sNSq: bigint;
  readonly boundSq: bigint; // 4 p^n
  readonly hasseOk: boolean;
  readonly normErr: number; // (N_n - (p^n + 1)) / p^{n/2} = -s_n / p^{n/2}
}

interface CurveModel {
  readonly p: PrimeP;
  readonly a: number;
  readonly b: number;
  readonly rawDisc: number;
  readonly discModP: number;
  readonly isSmooth: boolean;
  readonly slices: readonly XSliceInfo[];
  readonly affinePoints: readonly (readonly [number, number])[];
  readonly singularXs: readonly number[];
  readonly nAff: number;
  readonly n1: number;
  readonly nonSquareD: number;
  readonly t: number | null;
  readonly n2Direct: number | null;
  readonly n2DirectMatches: boolean;
  readonly extensions: readonly ExtensionEntry[];
  readonly allHasseOk: boolean;
  readonly rootRe: number | null;
  readonly rootIm: number | null;
}

function computeCurveModel(p: PrimeP, a: number, b: number): CurveModel {
  const rawDisc = -16 * (4 * a * a * a + 27 * b * b);
  const discModP = modP(rawDisc, p);
  const isSmooth = discModP !== 0;

  // F_p の平方根テーブルと最小正非平方 d
  const sqRoots = new Map<number, number[]>();
  for (let y = 0; y < p; y += 1) {
    const sq = (y * y) % p;
    const list = sqRoots.get(sq);
    if (list) list.push(y);
    else sqRoots.set(sq, [y]);
  }
  let nonSquareD = 2;
  for (let cand = 1; cand < p; cand += 1) {
    if (!sqRoots.has(cand)) {
      nonSquareD = cand;
      break;
    }
  }

  // n = 1: 整数演算で全アフィン点を直接列挙
  const slices: XSliceInfo[] = [];
  const affinePoints: Array<readonly [number, number]> = [];
  const singularXs: number[] = [];
  for (let x = 0; x < p; x += 1) {
    const rhs = modP(x * x * x + a * x + b, p);
    const ys = sqRoots.get(rhs) ?? [];
    const isSingularX = !isSmooth && rhs === 0 && modP(3 * x * x + a, p) === 0;
    if (isSingularX) singularXs.push(x);
    slices.push({ x, rhs, ys, isSingularX });
    for (const y of ys) affinePoints.push([x, y]);
  }
  const nAff = affinePoints.length;
  const n1 = nAff + 1;

  // 特異曲線ではハッセ境界・楕円曲線のゼータ・漸化式を必ず無効化
  if (!isSmooth) {
    return {
      p, a, b, rawDisc, discModP, isSmooth: false, slices, affinePoints, singularXs,
      nAff, n1, nonSquareD, t: null, n2Direct: null, n2DirectMatches: false,
      extensions: [], allHasseOk: false, rootRe: null, rootIm: null
    };
  }

  // n = 2: F_{p²} = F_p[w]/(w² - d) の全 x と平方の個数から直接点数を計算
  const sqCountF2 = new Uint8Array(p * p);
  for (let u = 0; u < p; u += 1) {
    const uu = u * u;
    for (let v = 0; v < p; v += 1) {
      const u2 = (uu + nonSquareD * v * v) % p;
      const v2 = (2 * u * v) % p;
      sqCountF2[u2 * p + v2] += 1;
    }
  }
  let aff2Direct = 0;
  for (let u = 0; u < p; u += 1) {
    const uu = u * u;
    for (let v = 0; v < p; v += 1) {
      const x2u = (uu + nonSquareD * v * v) % p;
      const x2v = (2 * u * v) % p;
      const x3u = (x2u * u + nonSquareD * x2v * v) % p;
      const x3v = (x2u * v + x2v * u) % p;
      aff2Direct += sqCountF2[((x3u + a * u + b) % p) * p + ((x3v + a * v) % p)];
    }
  }
  const n2Direct = aff2Direct + 1;

  // 漸化式 s_0 = 2, s_1 = t, s_n = t s_{n-1} - p s_{n-2} と整数境界判定 s_n² ≤ 4 p^n
  const t = p + 1 - n1;
  const pBig = BigInt(p);
  const tBig = BigInt(t);
  let sPrev2 = 2n;
  let sPrev1 = tBig;
  let pPow = 1n;
  const extensions: ExtensionEntry[] = [];

  for (let n = 1; n <= MAX_N; n += 1) {
    pPow *= pBig;
    const sN = n === 1 ? sPrev1 : tBig * sPrev1 - pBig * sPrev2;
    if (n >= 2) {
      sPrev2 = sPrev1;
      sPrev1 = sN;
    }
    const mainTerm = pPow + 1n;
    const nRecurrence = mainTerm - sN;
    const errFromMain = -sN;
    const sNSq = sN * sN;
    const boundSq = 4n * pPow;
    extensions.push({
      n,
      origin: n === 1 ? 'direct-1' : n === 2 ? 'direct-2' : 'recurrence',
      mainTerm,
      sN,
      nRecurrence,
      errFromMain,
      sNSq,
      boundSq,
      hasseOk: sNSq <= boundSq,
      normErr: Number(errFromMain) / Math.pow(p, n / 2)
    });
  }

  const radicand = Math.max(0, 4 * p - t * t);
  return {
    p, a, b, rawDisc, discModP, isSmooth: true, slices, affinePoints, singularXs,
    nAff, n1, nonSquareD, t, n2Direct,
    n2DirectMatches: BigInt(n2Direct) === extensions[1].nRecurrence,
    extensions,
    allHasseOk: extensions.every((e) => e.hasseOk),
    rootRe: t / 2,
    rootIm: Math.sqrt(radicand) / 2
  };
}

function makeCoordTicks(p: PrimeP): number[] {
  const step = p <= 11 ? 1 : p <= 17 ? 2 : p === 19 ? 3 : 4;
  const out: number[] = [];
  for (let v = 0; v < p; v += step) out.push(v);
  if (p - 1 - out[out.length - 1] >= Math.ceil(step * 0.5) && out[out.length - 1] !== p - 1) {
    out.push(p - 1);
  }
  return out;
}

/* ============================================================================
 * 補助部品：数値スライダー＋±1ステップボタン（a, b, x 共通）
 * ============================================================================ */

function StepSlider({
  id,
  label,
  valueText,
  value,
  max,
  ariaPrefix,
  onChange
}: {
  readonly id: string;
  readonly label: ReactNode;
  readonly valueText: string;
  readonly value: number;
  readonly max: number;
  readonly ariaPrefix: string;
  readonly onChange: (next: number) => void;
}) {
  return (
    <div className="p3-control-block">
      <label htmlFor={id} className="p3-control-label">
        <span>{label}</span>
        <span className="p3-mono">{valueText}</span>
      </label>
      <div className="ec-slider-row">
        <button
          type="button"
          className="p3-chip-btn is-sm ec-step-btn"
          aria-label={`${ariaPrefix} を 1 減らす`}
          disabled={value <= 0}
          onClick={() => onChange(clamp(value - 1, 0, max))}
        >
          −1
        </button>
        <input
          id={id}
          type="range"
          className="p3-slider"
          min={0}
          max={max}
          step={1}
          value={value}
          onChange={(e) => onChange(parseIntClamped(e.target.value, value, 0, max))}
        />
        <button
          type="button"
          className="p3-chip-btn is-sm ec-step-btn"
          aria-label={`${ariaPrefix} を 1 増やす`}
          disabled={value >= max}
          onClick={() => onChange(clamp(value + 1, 0, max))}
        >
          +1
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 上段左 SVG：F_p × F_p 上のアフィン有理点（同縮尺）＋ 無限遠点 O 別枠
 * ============================================================================ */

function AffinePointsSvg({
  model,
  selectedX,
  onSelectX
}: {
  readonly model: CurveModel;
  readonly selectedX: number;
  readonly onSelectX: (x: number) => void;
}) {
  const { p, affinePoints, slices, singularXs } = model;
  const colRefs = useRef<Array<SVGGElement | null>>([]);
  const W = 400;
  const H = 398;
  const plotX = 54;
  const plotY = 50;
  const plotSize = 304; // 厳密正方形（X, Y 同縮尺）
  const step = plotSize / p;
  const mapX = (x: number) => plotX + (x + 0.5) * step;
  const mapY = (y: number) => plotY + plotSize - (y + 0.5) * step;
  const dotR = clamp(step * 0.27, 3.3, 7.2);
  const ticks = useMemo(() => makeCoordTicks(p), [p]);
  const selectedSlice = slices[selectedX] ?? slices[0];
  const singularSet = useMemo(() => new Set(singularXs), [singularXs]);
  const fpLabel = `F${toSubscript(p)}`;

  const selectAndFocusX = (nextX: number) => {
    const clamped = clamp(nextX, 0, p - 1);
    onSelectX(clamped);
    colRefs.current[clamped]?.focus();
  };

  const handleColKey = (e: KeyboardEvent<SVGGElement>, x: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); selectAndFocusX((x + 1) % p); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); selectAndFocusX((x - 1 + p) % p); }
    else if (e.key === 'Home') { e.preventDefault(); selectAndFocusX(0); }
    else if (e.key === 'End') { e.preventDefault(); selectAndFocusX(p - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectAndFocusX(x); }
  };

  const selCx = mapX(selectedSlice.x);
  const symAxisY = plotY + plotSize - (p / 2 + 0.5) * step;

  return (
    <div className="p3-svg-wrap">
      <svg
        className="p3-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="group"
        aria-label={`素体 ${fpLabel} 上の ${formatWeierstrass(model.a, model.b, false)} のアフィン有理点 ${model.nAff} 個と無限遠点 O`}
      >
        {/* 無限遠点 O の別枠（F_p × F_p アフィン平面の外） */}
        <g aria-label="無限遠点 O（射影閉包の +1 点）">
          <rect
            x={plotX} y={8} width={plotSize} height={32} rx={6}
            fill="var(--bg-sub)" stroke="var(--p3-violet)" strokeWidth={1.3} strokeDasharray="4 3"
          />
          <polygon
            points={`${plotX + 18},17 ${plotX + 25},24 ${plotX + 18},31 ${plotX + 11},24`}
            fill="var(--p3-violet)" stroke="var(--bg-main)" strokeWidth={1.3}
          />
          <text x={plotX + 33} y={28} fontSize={10.8} fontWeight={700} fill="var(--text-main)">
            無限遠点 O（{fpLabel}×{fpLabel} 外：+1）
          </text>
          <text
            x={plotX + plotSize - 9} y={28} textAnchor="end"
            fontSize={10.5} fontWeight={700} fill="var(--p3-violet)" className="p3-mono"
          >
            N₁={model.n1}
          </text>
        </g>

        {/* 正方形アフィン平面 F_p × F_p */}
        <rect x={plotX} y={plotY} width={plotSize} height={plotSize} fill="var(--bg-sub)" />
        {Array.from({ length: p }, (_, k) => {
          const px = mapX(k);
          const py = mapY(k);
          const sw = k === 0 ? 1.2 : 0.85;
          return (
            <g key={`g-${k}`}>
              <line x1={px} y1={plotY} x2={px} y2={plotY + plotSize} stroke="var(--p3-grid)" strokeWidth={sw} />
              <line x1={plotX} y1={py} x2={plotX + plotSize} y2={py} stroke="var(--p3-grid)" strokeWidth={sw} />
            </g>
          );
        })}

        {/* 対称軸 y = p/2（y と p - y の上下対称ガイド） */}
        <line
          x1={plotX} y1={symAxisY} x2={plotX + plotSize} y2={symAxisY}
          stroke="var(--p3-axis)" strokeWidth={0.9} strokeDasharray="2 4" opacity={0.45}
        />

        {/* 選択 x 列の強調帯と 2 解連結線 */}
        <rect x={selCx - step * 0.48} y={plotY} width={step * 0.96} height={plotSize} fill="var(--p3-amber-soft)" />
        <line
          x1={selCx} y1={plotY} x2={selCx} y2={plotY + plotSize}
          stroke="var(--p3-amber)" strokeWidth={1.3} strokeDasharray="3 3" opacity={0.85}
        />
        {selectedSlice.ys.length === 2 ? (
          <line
            x1={selCx} y1={mapY(selectedSlice.ys[0])} x2={selCx} y2={mapY(selectedSlice.ys[1])}
            stroke="var(--p3-amber)" strokeWidth={2.2} opacity={0.78}
          />
        ) : null}

        {/* 全アフィン有理点 */}
        {affinePoints.map(([pxCoord, pyCoord]) => {
          const cx = mapX(pxCoord);
          const cy = mapY(pyCoord);
          const isSel = pxCoord === selectedSlice.x;
          const isSing = pyCoord === 0 && singularSet.has(pxCoord);
          return (
            <g key={`pt-${pxCoord}-${pyCoord}`}>
              {isSing ? (
                <circle
                  cx={cx} cy={cy} r={dotR + 4.2} fill="none"
                  stroke="var(--p3-warn)" strokeWidth={2} strokeDasharray="3 2"
                />
              ) : null}
              <circle
                cx={cx} cy={cy} r={isSel ? dotR + 1.6 : dotR}
                fill={isSing ? 'var(--p3-warn)' : isSel ? 'var(--p3-amber)' : 'var(--p3-primary)'}
                stroke="var(--bg-main)" strokeWidth={isSel ? 1.7 : 1.15}
              />
            </g>
          );
        })}

        {/* x 列選択ヒット領域（roving tabIndex） */}
        {slices.map((sl) => {
          const isCur = sl.x === selectedSlice.x;
          const colLeft = plotX + sl.x * step;
          return (
            <g
              key={`hit-${sl.x}`}
              ref={(el) => { colRefs.current[sl.x] = el; }}
              className="ec-svg-hit"
              role="button"
              tabIndex={isCur ? 0 : -1}
              aria-label={`x = ${sl.x}、右辺 ${sl.rhs} mod ${p}、解 y は ${sl.ys.length} 個${sl.isSingularX ? `、特異点 (${sl.x}, 0)` : ''}`}
              aria-pressed={isCur}
              onClick={() => selectAndFocusX(sl.x)}
              onKeyDown={(e) => handleColKey(e, sl.x)}
            >
              <rect x={colLeft} y={plotY} width={step} height={plotSize} fill="transparent" />
              <rect
                className="ec-svg-focus-ring"
                x={colLeft + 1} y={plotY + 1} width={Math.max(2, step - 2)} height={plotSize - 2}
                fill="none" stroke="var(--accent)" strokeWidth={2} rx={2}
              />
            </g>
          );
        })}

        <rect x={plotX} y={plotY} width={plotSize} height={plotSize} fill="none" stroke="var(--border)" strokeWidth={1.1} />

        {/* 目盛り・軸ラベル */}
        {ticks.map((yv) => (
          <text key={`yt-${yv}`} x={plotX - 8} y={mapY(yv) + 3.6} textAnchor="end" fontSize={10.4} fill="var(--text-sub)" className="p3-mono">
            {yv}
          </text>
        ))}
        {ticks.map((xv) => (
          <text
            key={`xt-${xv}`} x={mapX(xv)} y={plotY + plotSize + 18} textAnchor="middle"
            fontSize={10.4} fontWeight={xv === selectedSlice.x ? 700 : 400}
            fill={xv === selectedSlice.x ? 'var(--p3-amber)' : 'var(--text-sub)'} className="p3-mono"
          >
            {xv}
          </text>
        ))}
        <text x={plotX + plotSize / 2} y={H - 6} textAnchor="middle" fontSize={11.2} fill="var(--text-sub)" className="p3-svg-math">
          x ∈ {fpLabel}（クリック・矢印で選択）
        </text>
        <text
          x={14} y={plotY + plotSize / 2} textAnchor="middle" fontSize={11.2}
          fill="var(--text-sub)" className="p3-svg-math" transform={`rotate(-90 14 ${plotY + plotSize / 2})`}
        >
          y ∈ {fpLabel}（同縮尺）
        </text>
      </svg>
    </div>
  );
}

/* ============================================================================
 * 上段右 SVG：拡大次数 n = 1..8 の正規化誤差とハッセ境界（特異時は無効表示）
 * ============================================================================ */

function HasseErrorSvg({
  model,
  selectedN,
  onSelectN
}: {
  readonly model: CurveModel;
  readonly selectedN: number;
  readonly onSelectN: (n: number) => void;
}) {
  const pointRefs = useRef<Record<number, SVGGElement | null>>({});
  const W = 400;
  const H = 398;
  const padL = 48;
  const padR = 16;
  const padT = 36;
  const padB = 46;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yMin = -2.55;
  const yMax = 2.55;
  const mapX = (n: number) => padL + ((n - 0.5) / MAX_N) * plotW;
  const mapY = (v: number) => padT + ((yMax - clamp(v, yMin, yMax)) / (yMax - yMin)) * plotH;
  const zeroY = mapY(0);
  const topBoundY = mapY(2);
  const botBoundY = mapY(-2);
  const topLabelY = 48;
  const botLabelY = 347;

  const selectAndFocusN = (nextN: number) => {
    if (!model.isSmooth) return;
    const clamped = clamp(nextN, 1, MAX_N);
    onSelectN(clamped);
    pointRefs.current[clamped]?.focus();
  };

  const handlePointKey = (e: KeyboardEvent<SVGGElement>, n: number) => {
    if (!model.isSmooth) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); selectAndFocusN(n === MAX_N ? 1 : n + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); selectAndFocusN(n === 1 ? MAX_N : n - 1); }
    else if (e.key === 'Home') { e.preventDefault(); selectAndFocusN(1); }
    else if (e.key === 'End') { e.preventDefault(); selectAndFocusN(MAX_N); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectAndFocusN(n); }
  };

  const polyPoints = model.isSmooth
    ? model.extensions.map((e) => `${mapX(e.n).toFixed(1)},${mapY(e.normErr).toFixed(1)}`).join(' ')
    : '';

  return (
    <div className="p3-svg-wrap">
      <svg
        className="p3-svg"
        viewBox={`0 0 ${W} ${H}`}
        role={model.isSmooth ? 'group' : 'img'}
        aria-label={
          model.isSmooth
            ? '拡大次数 n = 1 から 8 の正規化誤差とハッセ境界 [−2, +2]'
            : `特異曲線（Δ ≡ 0 mod ${model.p}）のためハッセ境界と楕円曲線のゼータは適用外`
        }
      >
        <text x={padL} y={21} fontSize={11} fontWeight={600} fill="var(--text-sub)" className="p3-svg-math">
          正規化誤差 (Nₙ − (pⁿ + 1)) / √(pⁿ)
        </text>
        <rect x={padL} y={padT} width={plotW} height={plotH} fill="var(--bg-sub)" />

        {/* 横グリッドと Y 目盛り */}
        {[-2, -1, 0, 1, 2].map((yv) => {
          const py = mapY(yv);
          return (
            <g key={`hy-${yv}`}>
              <line
                x1={padL} y1={py} x2={padL + plotW} y2={py}
                stroke={yv === 0 ? 'var(--p3-axis)' : 'var(--p3-grid)'} strokeWidth={yv === 0 ? 1.3 : 1}
              />
              <text x={padL - 8} y={py + 3.6} textAnchor="end" fontSize={10.5} fill="var(--text-sub)" className="p3-mono">
                {yv > 0 ? `+${yv}` : yv < 0 ? `−${-yv}` : '0'}
              </text>
            </g>
          );
        })}

        {/* 縦ガイド（−2〜+2 の範囲に限定）と X 目盛り（n = 1..8） */}
        {Array.from({ length: MAX_N }, (_, i) => i + 1).map((n) => {
          const px = mapX(n);
          const isSel = model.isSmooth && n === selectedN;
          return (
            <g key={`hx-${n}`}>
              <line
                x1={px} y1={topBoundY} x2={px} y2={botBoundY}
                stroke={isSel ? 'var(--p3-amber)' : 'var(--p3-grid)'}
                strokeWidth={isSel ? 1.4 : 0.9} strokeDasharray={isSel ? '3 3' : undefined}
              />
              <line
                x1={px} y1={padT + plotH} x2={px} y2={padT + plotH + 4}
                stroke={isSel ? 'var(--p3-amber)' : 'var(--border)'} strokeWidth={isSel ? 1.4 : 1}
              />
              <text
                x={px} y={padT + plotH + 19} textAnchor="middle" fontSize={10.8}
                fontWeight={isSel ? 700 : 400} fill={isSel ? 'var(--p3-amber)' : 'var(--text-sub)'} className="p3-mono"
              >
                {n}
              </text>
            </g>
          );
        })}

        {model.isSmooth ? (
          <>
            {/* ハッセ許容帯 [−2, +2] と外側余白の短い境界ラベル（縦ガイド非貫通） */}
            <rect x={padL} y={topBoundY} width={plotW} height={botBoundY - topBoundY} fill="var(--p3-secondary-soft)" opacity={0.48} />
            <line x1={padL} y1={topBoundY} x2={padL + plotW} y2={topBoundY} stroke="var(--p3-secondary)" strokeWidth={1.6} strokeDasharray="6 3" />
            <line x1={padL} y1={botBoundY} x2={padL + plotW} y2={botBoundY} stroke="var(--p3-secondary)" strokeWidth={1.6} strokeDasharray="6 3" />
            <text x={padL + plotW - 8} y={topLabelY} textAnchor="end" fontSize={11} fontWeight={700} fill="var(--p3-secondary)">
              ハッセ上界 +2
            </text>
            <text x={padL + plotW - 8} y={botLabelY} textAnchor="end" fontSize={11} fontWeight={700} fill="var(--p3-secondary)">
              ハッセ下界 −2
            </text>

            <polyline points={polyPoints} fill="none" stroke="var(--p3-muted)" strokeWidth={1.3} strokeDasharray="3 3" opacity={0.75} />

            {/* n = 1..8 のデータ点（由来ごとに形状・色を区別） */}
            {model.extensions.map((ext) => {
              const cx = mapX(ext.n);
              const cy = mapY(ext.normErr);
              const isSel = ext.n === selectedN;
              const col =
                ext.origin === 'direct-1'
                  ? 'var(--p3-primary)'
                  : ext.origin === 'direct-2'
                    ? 'var(--p3-secondary)'
                    : 'var(--p3-violet)';
              return (
                <g
                  key={`ext-${ext.n}`}
                  ref={(el) => { pointRefs.current[ext.n] = el; }}
                  className="ec-svg-hit"
                  role="button"
                  tabIndex={isSel ? 0 : -1}
                  aria-label={`拡大次数 n=${ext.n}、正規化誤差 ${formatSigned(ext.normErr, 3)}、N${toSubscript(ext.n)}=${formatBigInt(ext.nRecurrence)}`}
                  aria-pressed={isSel}
                  onClick={() => selectAndFocusN(ext.n)}
                  onKeyDown={(e) => handlePointKey(e, ext.n)}
                >
                  <rect x={cx - plotW / (MAX_N * 2)} y={padT} width={plotW / MAX_N} height={plotH} fill="transparent" />
                  <line x1={cx} y1={zeroY} x2={cx} y2={cy} stroke={isSel ? 'var(--p3-amber)' : col} strokeWidth={isSel ? 3 : 2} opacity={isSel ? 0.95 : 0.72} />
                  {isSel ? <circle cx={cx} cy={cy} r={10} fill="none" stroke="var(--p3-amber)" strokeWidth={2} /> : null}
                  {ext.origin === 'direct-1' ? (
                    <circle cx={cx} cy={cy} r={6} fill={col} stroke="var(--bg-main)" strokeWidth={1.6} />
                  ) : ext.origin === 'direct-2' ? (
                    <polygon points={`${cx},${cy - 7} ${cx + 7},${cy} ${cx},${cy + 7} ${cx - 7},${cy}`} fill={col} stroke="var(--bg-main)" strokeWidth={1.6} />
                  ) : (
                    <circle cx={cx} cy={cy} r={5.4} fill="var(--bg-main)" stroke={col} strokeWidth={2.2} />
                  )}
                  <circle className="ec-svg-focus-ring" cx={cx} cy={cy} r={13} fill="none" stroke="var(--accent)" strokeWidth={2} />
                </g>
              );
            })}
          </>
        ) : (
          <g>
            <rect
              x={padL + 16} y={padT + plotH / 2 - 52} width={plotW - 32} height={104} rx={8}
              fill="var(--p3-badge-warn-bg)" stroke="var(--p3-badge-warn-border)" strokeWidth={1.4}
            />
            <text x={padL + plotW / 2} y={padT + plotH / 2 - 20} textAnchor="middle" fontSize={12.4} fontWeight={700} fill="var(--p3-badge-warn-text)">
              特異曲線（Δ ≡ 0 mod {model.p}）のため適用外
            </text>
            <text x={padL + plotW / 2} y={padT + plotH / 2 + 6} textAnchor="middle" fontSize={10.8} fill="var(--p3-badge-warn-text)">
              楕円曲線ではないため、ハッセ境界・
            </text>
            <text x={padL + plotW / 2} y={padT + plotH / 2 + 26} textAnchor="middle" fontSize={10.8} fill="var(--p3-badge-warn-text)">
              ゼータ分子 P(u) および漸化式 Nₙ は無効です
            </text>
          </g>
        )}

        <rect x={padL} y={padT} width={plotW} height={plotH} fill="none" stroke="var(--border)" strokeWidth={1.1} />
        <text x={padL + plotW / 2} y={H - 6} textAnchor="middle" fontSize={11.2} fill="var(--text-sub)" className="p3-svg-math">
          拡大次数 n（クリック・矢印で選択）
        </text>
      </svg>
    </div>
  );
}

/* ============================================================================
 * 下段右ミニ SVG：複素平面上の半径 √p の円と逆根の共役対（同縮尺・非特異時のみ）
 * ============================================================================ */

function InverseRootsMiniSvg({
  p,
  t,
  rootRe,
  rootIm
}: {
  readonly p: PrimeP;
  readonly t: number;
  readonly rootRe: number;
  readonly rootIm: number;
}) {
  const W = 144;
  const H = 132;
  const cx = 72;
  const cy = 66;
  const circleR = 38;
  const sqrtP = Math.sqrt(p);
  const px = cx + (rootRe / sqrtP) * circleR;
  const dy = (rootIm / sqrtP) * circleR;
  const pyTop = cy - dy;
  const pyBot = cy + dy;

  const side = t < 0 ? -1 : 1;
  const labelX = t === 0 ? cx + 9 : px + side * 8;
  const labelAnchor = side < 0 ? 'end' : 'start';
  const topLabelY = pyTop - 4;
  const botLabelY = pyBot + 11;
  const barX1 = side < 0 ? labelX - 6.5 : labelX;
  const barX2 = side < 0 ? labelX : labelX + 6.5;

  return (
    <svg
      className="ec-roots-svg"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`複素平面上の半径 √${p} の円と逆根の共役対 (${formatSigned(rootRe, 3)}, ±${rootIm.toFixed(3)})`}
    >
      {/* 実軸・虚軸 */}
      <line x1={18} y1={cy} x2={124} y2={cy} stroke="var(--p3-axis)" strokeWidth={1} />
      <line x1={cx} y1={18} x2={cx} y2={116} stroke="var(--p3-axis)" strokeWidth={1} />
      <text x={127} y={cy + 3.5} textAnchor="start" fontSize={9.5} fill="var(--text-sub)" className="p3-svg-math-it">
        Re
      </text>
      <text x={cx} y={12} textAnchor="middle" fontSize={9.5} fill="var(--text-sub)" className="p3-svg-math-it">
        Im
      </text>

      {/* 半径 √p の円（X・Y 同縮尺） */}
      <circle
        cx={cx} cy={cy} r={circleR}
        fill="var(--p3-secondary-soft)" fillOpacity={0.34}
        stroke="var(--p3-secondary)" strokeWidth={1.4} strokeDasharray="3 2"
      />

      {/* 原点〜α の半径線と共役対の垂線 */}
      <line x1={cx} y1={cy} x2={px} y2={pyTop} stroke="var(--p3-secondary)" strokeWidth={0.95} opacity={0.5} />
      <line x1={px} y1={pyTop} x2={px} y2={pyBot} stroke="var(--p3-primary)" strokeWidth={1} strokeDasharray="2 2" opacity={0.68} />
      <line x1={px} y1={cy - 3} x2={px} y2={cy + 3} stroke="var(--p3-primary)" strokeWidth={1.2} />
      <circle cx={cx} cy={cy} r={1.8} fill="var(--p3-axis)" />

      {/* 共役対 2 点：(t/2, ±√(4p−t²)/2) */}
      <circle cx={px} cy={pyTop} r={3.8} fill="var(--p3-primary)" stroke="var(--bg-main)" strokeWidth={1.2} />
      <circle cx={px} cy={pyBot} r={3.8} fill="var(--p3-primary)" stroke="var(--bg-main)" strokeWidth={1.2} />

      {/* 重なりを避けた最小直接ラベル（座標詳細は欄外テキスト） */}
      <text x={labelX} y={topLabelY} textAnchor={labelAnchor} fontSize={10.5} fontWeight={700} fill="var(--p3-primary)" className="p3-svg-math-it">
        α
      </text>
      <g>
        <text x={labelX} y={botLabelY} textAnchor={labelAnchor} fontSize={10.5} fontWeight={700} fill="var(--p3-primary)" className="p3-svg-math-it">
          α
        </text>
        <line x1={barX1} y1={botLabelY - 8.2} x2={barX2} y2={botLabelY - 8.2} stroke="var(--p3-primary)" strokeWidth={1} />
      </g>
    </svg>
  );
}

/* ============================================================================
 * メイン図解コンポーネント（fig-32-01）
 * ============================================================================ */

export function EllipticCurveFigure() {
  const sliderAId = useId();
  const sliderBId = useId();
  const sliderXId = useId();
  const rowBtnRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const [prime, setPrime] = useState<PrimeP>(DEFAULT_P);
  const [coeffA, setCoeffA] = useState<number>(DEFAULT_A);
  const [coeffB, setCoeffB] = useState<number>(DEFAULT_B);
  const [selectedX, setSelectedX] = useState<number>(DEFAULT_X);
  const [selectedN, setSelectedN] = useState<number>(DEFAULT_N);

  const safeA = clamp(Math.trunc(coeffA), 0, prime - 1);
  const safeB = clamp(Math.trunc(coeffB), 0, prime - 1);
  const safeX = clamp(Math.trunc(selectedX), 0, prime - 1);
  const safeN = clamp(Math.trunc(selectedN), 1, MAX_N);

  const model = useMemo(() => computeCurveModel(prime, safeA, safeB), [prime, safeA, safeB]);
  const xSlice = model.slices[safeX] ?? model.slices[0];
  const extSelected = model.isSmooth ? model.extensions[safeN - 1] ?? model.extensions[0] : null;
  const extN2 = model.isSmooth ? model.extensions[1] : null;

  const handlePrimeChange = (nextP: PrimeP) => {
    setPrime(nextP);
    setCoeffA((prev) => clamp(Math.trunc(prev), 0, nextP - 1));
    setCoeffB((prev) => clamp(Math.trunc(prev), 0, nextP - 1));
    setSelectedX((prev) => clamp(Math.trunc(prev), 0, nextP - 1));
  };

  const handleReset = () => {
    setPrime(DEFAULT_P);
    setCoeffA(DEFAULT_A);
    setCoeffB(DEFAULT_B);
    setSelectedX(DEFAULT_X);
    setSelectedN(DEFAULT_N);
  };

  const selectAndFocusRowN = (nextN: number) => {
    if (!model.isSmooth) return;
    const clamped = clamp(nextN, 1, MAX_N);
    setSelectedN(clamped);
    rowBtnRefs.current[clamped]?.focus();
  };

  const handleRowKey = (e: KeyboardEvent<HTMLButtonElement>, n: number) => {
    if (!model.isSmooth) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); selectAndFocusRowN(n === MAX_N ? 1 : n + 1); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); selectAndFocusRowN(n === 1 ? MAX_N : n - 1); }
    else if (e.key === 'Home') { e.preventDefault(); selectAndFocusRowN(1); }
    else if (e.key === 'End') { e.preventDefault(); selectAndFocusRowN(MAX_N); }
  };

  const eqTex = formatWeierstrass(safeA, safeB, true);
  const radicand = model.t !== null ? Math.max(0, 4 * prime - model.t * model.t) : 0;
  const rootsExactTex =
    model.t === null
      ? ''
      : model.t === 0
        ? `\\pm i\\sqrt{${prime}}`
        : `\\frac{${model.t} \\pm i\\sqrt{${radicand}}}{2}`;

  const leftLegend: readonly LegendItem[] = [
    { id: 'pt', kind: 'dot', color: 'primary', label: 'アフィン有理点 (x, y)' },
    { id: 'sel', kind: 'dot', color: 'amber', label: `選択 x = ${safeX} 上の解` },
    { id: 'inf', kind: 'dot', color: 'violet', label: '無限遠点 O（◆ 別枠 +1）' },
    ...(model.isSmooth ? [] : [{ id: 'sing', kind: 'ring' as const, color: 'warn' as const, label: '特異点 (x, 0)（f=f′=0）' }])
  ];

  const rightLegend: readonly LegendItem[] = [
    { id: 'band', kind: 'band', color: 'secondary', label: 'ハッセ帯 [−2, +2]' },
    { id: 'd1', kind: 'dot', color: 'primary', label: 'n=1 直接計数' },
    { id: 'd2', kind: 'dot', color: 'secondary', label: 'n=2 直接計数・照合（◆）' },
    { id: 'rec', kind: 'ring', color: 'violet', label: 'n≥3 漸化式由来' }
  ];

  const xMeaning =
    xSlice.ys.length === 0
      ? '平方非剰余 → 解 y は 0 個'
      : xSlice.ys.length === 1
        ? xSlice.isSingularX
          ? `右辺 0 かつ f′(x) ≡ 0 → 特異点 (${xSlice.x}, 0)（解は y = 0 の1個）`
          : '右辺 0 → 解は y = 0 の1個'
        : `平方剰余 → 対称対 y ∈ {${xSlice.ys[0]}, ${xSlice.ys[1]}}（2 個、和 = ${prime}）`;

  return (
    <PartThreeFigure
      ariaLabel="図32.1 有限体上の楕円曲線とハッセ境界の対話型図解"
      title={
        <>
          図 32.1　有限体 <MathInline tex={`\\mathbb{F}_{${prime}}`} /> 上の楕円曲線とハッセ境界
        </>
      }
      subtitle={
        <>
          <MathInline tex={`E: ${eqTex}`} /> の <MathInline tex={`\\mathbb{F}_{${prime}} \\times \\mathbb{F}_{${prime}}`} /> アフィン点と無限遠点{' '}
          <MathInline tex="\mathcal{O}" /> を直接数え、非特異時に拡大次数 <MathInline tex="n = 1 \dots 8" /> の正規化誤差とハッセ境界{' '}
          <MathInline tex="\pm 2p^{n/2}" /> を連動観察します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">
              曲線：<MathInline tex={`${eqTex} \\pmod{${prime}}`} />（
              <MathInline tex={`\\Delta \\equiv ${model.discModP} \\pmod{${prime}}`} />）
            </span>
            <div className="p3-toolbar-actions">
              {model.isSmooth ? (
                <span className="p3-status-pill is-ok">非特異（楕円曲線：ハッセ境界・ゼータ有効）</span>
              ) : (
                <span className="p3-status-pill is-warn">特異曲線（Δ ≡ 0：ハッセ境界・ゼータ適用外）</span>
              )}
            </div>
          </div>
        </div>
      }
      disclaimer="注意：本図で扱う素数 p ∈ {5, 7, 11, 13, 17, 19, 23}・拡大次数 n ≤ 8 の小さな計算例の確認は、定理 32.1・定理 32.2 や曲線版リーマン予想の厳密な証明の代替にはなりません。"
    >
      {/* 上段：共有 1:1 グリッド（gap: 14px、狭幅時は上下同時一列化） */}
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={
            <>
              <MathInline tex={`\\mathbb{F}_{${prime}} \\times \\mathbb{F}_{${prime}}`} /> のアフィン有理点と無限遠点 <MathInline tex="\mathcal{O}" />
            </>
          }
          note={`N_aff = ${model.nAff}、N₁ = ${model.n1}`}
          legend={leftLegend}
        >
          <AffinePointsSvg model={model} selectedX={safeX} onSelectX={setSelectedX} />
          <div className="ec-inspect-bar" aria-live="polite">
            <span>
              <MathInline tex={`x = ${xSlice.x}`} />{' '}
              <MathInline tex={`\\implies y^2 \\equiv ${xSlice.rhs} \\pmod{${prime}}`} />
            </span>
            <span className="ec-inspect-detail">{xMeaning}</span>
          </div>
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={
            <>
              拡大次数 <MathInline tex="n = 1 \dots 8" /> の正規化誤差とハッセ境界
            </>
          }
          note={model.isSmooth ? (model.allHasseOk ? 'n=1〜8 で sₙ² ≤ 4pⁿ（整数判定）' : '境界外あり') : '特異曲線のため適用外'}
          legend={rightLegend}
        >
          <HasseErrorSvg model={model} selectedN={safeN} onSelectN={setSelectedN} />
          {model.isSmooth && extSelected ? (
            <div className="ec-inspect-bar" aria-live="polite">
              <span>
                <MathInline tex={`n = ${extSelected.n}`} />：
                <MathInline tex={`N_{${extSelected.n}}`} />{' '}
                <MathInline tex={`= ${formatBigIntTex(extSelected.nRecurrence)}`} />
              </span>
              <span className="ec-inspect-detail">
                誤差 {formatSignedBigInt(extSelected.errFromMain)}（正規化 {formatSigned(extSelected.normErr, 3)}）
              </span>
            </div>
          ) : (
            <div className="ec-inspect-bar is-warn" aria-live="polite">
              <span>適用無効（Δ ≡ 0 mod {prime}）</span>
              <span className="ec-inspect-detail">非特異条件を満たさないため、楕円曲線ゼータとハッセ境界は適用しません。</span>
            </div>
          )}
        </PartThreePlotCard>
      </PartThreeColumns>

      {/* 下段：上段と同じ 1:1 グリッド（左：操作、右：数値読取） */}
      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">
            操作：素数 <MathInline tex="p" />・係数 <MathInline tex="a, b" />・座標 <MathInline tex="x" />・拡大次数 <MathInline tex="n" />
          </h5>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>素体 <MathInline tex="\mathbb{F}_p" /> の標数 <MathInline tex="p" /></span>
              <span className="p3-mono">p = {prime}</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="素体の標数 p の選択">
              {PRIMES.map((pVal) => (
                <button
                  key={pVal}
                  type="button"
                  className={`p3-chip-btn is-sm${pVal === prime ? ' is-active' : ''}`}
                  aria-pressed={pVal === prime}
                  onClick={() => handlePrimeChange(pVal)}
                >
                  p={pVal}
                </button>
              ))}
            </div>
          </div>

          <StepSlider
            id={sliderAId}
            label={<>係数 <MathInline tex="a" />（<MathInline tex={`0 \\le a \\le ${prime - 1}`} />）</>}
            valueText={`a = ${safeA}`}
            value={safeA}
            max={prime - 1}
            ariaPrefix="係数 a"
            onChange={setCoeffA}
          />
          <StepSlider
            id={sliderBId}
            label={<>係数 <MathInline tex="b" />（<MathInline tex={`0 \\le b \\le ${prime - 1}`} />）</>}
            valueText={`b = ${safeB}`}
            value={safeB}
            max={prime - 1}
            ariaPrefix="係数 b"
            onChange={setCoeffB}
          />
          <StepSlider
            id={sliderXId}
            label={<>注目する <MathInline tex="x \in \mathbb{F}_p" />（左図の縦列）</>}
            valueText={`x = ${safeX} → f(x) ≡ ${xSlice.rhs}`}
            value={safeX}
            max={prime - 1}
            ariaPrefix="座標 x"
            onChange={setSelectedX}
          />

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>拡大次数 <MathInline tex="n" />（右図・詳細読取）</span>
              <span className="p3-mono">{model.isSmooth ? `n = ${safeN}` : '特異時は無効'}</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="拡大次数 n の選択">
              {Array.from({ length: MAX_N }, (_, i) => i + 1).map((nVal) => {
                const active = model.isSmooth && nVal === safeN;
                return (
                  <button
                    key={nVal}
                    type="button"
                    className={`p3-chip-btn is-sm ec-n-btn${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    disabled={!model.isSmooth}
                    onClick={() => setSelectedN(nVal)}
                  >
                    n={nVal}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p3-control-block">
            <div className="p3-btn-row">
              <button type="button" className="p3-chip-btn is-reset" onClick={handleReset}>
                既定へ戻す（p=5, a=b=1）
              </button>
              <button
                type="button"
                className="p3-chip-btn is-sm"
                onClick={() => { setCoeffA(0); setCoeffB(0); setSelectedX(0); }}
              >
                特異例を確認（a=0, b=0）
              </button>
              <button
                type="button"
                className="p3-chip-btn is-sm"
                onClick={() => {
                  setPrime(7);
                  setCoeffA(6);
                  setCoeffB(0);
                  setSelectedX(0);
                  setSelectedN(2);
                }}
              >
                問題32.1（p=7, a=6, b=0）
              </button>
            </div>
            <p className="p3-help-note">
              左図の縦列・右図の各点・右表の行はクリックとキーボード矢印で操作できます。
            </p>
          </div>
        </div>

        {/* 下段右：数値読取パネル */}
        <div className="p3-card">
          <div className="p3-subhead">
            <span>判別式・有理点数・ゼータ読取</span>
            <span className={`p3-kind-tag ${model.isSmooth ? 'is-exact' : 'is-warn'}`}>
              {model.isSmooth ? '非特異（Δ ≢ 0）' : '特異（Δ ≡ 0）'}
            </span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">判別式 <MathInline tex="\Delta = -16(4a^3 + 27b^2)" /></dt>
              <dd className={`p3-readout-val ${model.isSmooth ? 'is-secondary' : 'is-warn'}`}>
                <MathInline tex="\Delta" />{' '}
                <MathInline tex={`\\equiv ${model.discModP} \\pmod{${prime}}`} />
              </dd>
              <dd className="p3-readout-sub">
                整数値 {formatBigInt(BigInt(model.rawDisc))} →{' '}
                {model.isSmooth
                  ? '非零のため非特異（楕円曲線）'
                  : `0 (mod ${prime}) のため特異（特異点 ${model.singularXs.map((sx) => `(${sx}, 0)`).join(', ')}）`}
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key"><MathInline tex="\mathbb{F}_p" /> 直接計数（アフィン / 射影）</dt>
              <dd className="p3-readout-val is-primary">
                <span className="ec-eq-group">
                  <span className="ec-eq-item">
                    <MathInline tex="N_{\mathrm{aff}}" />{' '}
                    <MathInline tex={`= ${model.nAff}`} />
                  </span>
                  <span className="ec-eq-item">
                    <MathInline tex="N_1" />{' '}
                    <MathInline tex={`= ${model.n1}`} />
                  </span>
                </span>
              </dd>
              <dd className="p3-readout-sub">
                <MathInline tex="N_1" />{' '}
                <MathInline tex="= N_{\mathrm{aff}} + 1" />{' '}
                <MathInline tex={`= ${model.nAff} + 1`} />{' '}
                <MathInline tex={`= ${model.n1}`} />
                （無限遠点 <MathInline tex="\mathcal{O}" /> の +1 を明示区別）
              </dd>
            </div>

            {model.isSmooth && model.t !== null && model.rootRe !== null && model.rootIm !== null ? (
              <>
                <div className="p3-readout-row">
                  <dt className="p3-readout-key">
                    トレース <MathInline tex="t = p + 1 - N_1" />・<MathInline tex="P(u)" />
                  </dt>
                  <dd className="p3-readout-val is-primary">
                    <MathInline tex="t" />{' '}
                    <MathInline tex={`= ${model.t}`} />
                  </dd>
                  <dd className="p3-readout-sub">
                    <MathInline tex="P(u)" />{' '}
                    <MathInline tex="= 1 - tu + pu^2" />{' '}
                    <MathInline tex={`= ${formatZetaPolyTex(model.t, prime)}`} />
                  </dd>
                </div>

                <div className="p3-readout-row">
                  <dt className="p3-readout-key">
                    逆根 <MathInline tex="\alpha, \bar{\alpha}" />（<MathInline tex="P(u)=(1-\alpha u)(1-\bar{\alpha}u)" />）
                  </dt>
                  <dd className="p3-readout-val is-secondary">
                    <MathInline tex="\alpha,\bar{\alpha}" />{' '}
                    <MathInline tex={`= ${rootsExactTex}`} />
                  </dd>
                  <dd className="p3-readout-sub ec-roots-box">
                    <InverseRootsMiniSvg
                      p={prime}
                      t={model.t}
                      rootRe={model.rootRe}
                      rootIm={model.rootIm}
                    />
                    <div className="ec-roots-meta">
                      <div>
                        半径 <MathInline tex={`\\sqrt{${prime}}`} />{' '}
                        <MathInline tex={`\\approx ${Math.sqrt(prime).toFixed(4)}`} /> の円上（同縮尺）
                      </div>
                      <div>
                        共役対 <MathInline tex="\left(\tfrac{t}{2},\,\pm\tfrac{\sqrt{4p-t^2}}{2}\right)" />：
                        <span className="p3-mono">{formatSigned(model.rootRe, 3)} ± {model.rootIm.toFixed(3)}i</span>
                      </div>
                      <div>
                        <MathInline tex="P(u)" /> の零点は <MathInline tex="|u| = p^{-1/2}" />
                      </div>
                    </div>
                  </dd>
                </div>

                {extN2 && model.n2Direct !== null ? (
                  <div className="p3-readout-row">
                    <dt className="p3-readout-key">二次拡大体 <MathInline tex="\mathbb{F}_{p^2}" /> 直接計数と漸化式の照合</dt>
                    <dd className="p3-readout-val is-secondary">
                      直接 <MathInline tex="N_2" />{' '}
                      <MathInline tex={`= ${model.n2Direct}`} />（{model.n2DirectMatches ? '一致' : '不一致'}）
                    </dd>
                    <dd className="p3-readout-sub">
                      <MathInline tex="\mathbb{F}_{p^2}" />{' '}
                      <MathInline tex={`= \\mathbb{F}_{${prime}}[w]/(w^2 - ${model.nonSquareD})`} />
                      （最小正非平方 <MathInline tex={`d = ${model.nonSquareD}`} />）の全 {prime * prime} 個の{' '}
                      <MathInline tex="x" /> を走査 → 漸化式{' '}
                      <MathInline tex="p^2 + 1 - s_2" />{' '}
                      <MathInline tex={`= ${formatBigIntTex(extN2.nRecurrence)}`} /> と照合済
                    </dd>
                  </div>
                ) : null}

                {extSelected ? (
                  <div className="p3-readout-row is-highlight">
                    <dt className="p3-readout-key">
                      選択 <MathInline tex={`n = ${extSelected.n}`} /> の整数判定（<MathInline tex="s_n^2 \le 4p^n" />）
                    </dt>
                    <dd className={`p3-readout-val ${extSelected.hasseOk ? 'is-secondary' : 'is-warn'}`}>
                      {extSelected.hasseOk ? '成立（境界内）' : '不成立'}
                    </dd>
                    <dd className="p3-readout-sub">
                      <span className="ec-eq-group">
                        <span className="ec-eq-item">
                          <MathInline tex={`p^{${extSelected.n}} + 1`} />{' '}
                          <MathInline tex={`= ${formatBigIntTex(extSelected.mainTerm)}`} />
                        </span>
                        <span className="ec-eq-item">
                          <MathInline tex={`s_{${extSelected.n}}`} />{' '}
                          <MathInline tex={`= ${formatBigIntTex(extSelected.sN)}`} />
                        </span>
                        <span className="ec-eq-item">
                          <MathInline tex={`N_{${extSelected.n}}`} />{' '}
                          <MathInline tex={`= ${formatBigIntTex(extSelected.nRecurrence)}`} />
                        </span>
                      </span>
                      <br />
                      整数比較：{formatBigInt(extSelected.sNSq)} ≤ {formatBigInt(extSelected.boundSq)}（4×{prime}
                      {toSuperscript(extSelected.n)}）
                    </dd>
                  </div>
                ) : null}
              </>
            ) : null}
          </dl>

          {!model.isSmooth ? (
            <div className="p3-insight-box is-amber" style={{ marginTop: '8px' }}>
              <strong>特異曲線のため適用外：</strong>
              <MathInline tex={`\\Delta \\equiv 0 \\pmod{${prime}}`} /> のため、トレース <MathInline tex="t" />・楕円曲線ゼータ分子{' '}
              <MathInline tex="P(u)" />・逆根・漸化式 <MathInline tex="N_n = p^n + 1 - s_n" />・ハッセ境界判定{' '}
              <MathInline tex="s_n^2 \le 4p^n" /> は無効化しています。
            </div>
          ) : null}

          {model.isSmooth ? (
            <>
              <div className="p3-subhead">
                <span>
                  拡大次数 <MathInline tex="n = 1 \dots 8" />（<MathInline tex="s_0=2, s_1=t, s_n=ts_{n-1}-ps_{n-2}" />）
                </span>
              </div>
              <div className="ec-table-wrap">
                <table className="ec-table" aria-label="拡大次数 n = 1 から 8 の有理点数とハッセ境界判定">
                  <thead>
                    <tr>
                      <th scope="col">n</th>
                      <th scope="col">由来</th>
                      <th scope="col">Nₙ</th>
                      <th scope="col">pⁿ+1</th>
                      <th scope="col">sₙ</th>
                      <th scope="col">境界</th>
                    </tr>
                  </thead>
                  <tbody>
                    {model.extensions.map((ext) => {
                      const isSel = ext.n === safeN;
                      const originLabel =
                        ext.origin === 'direct-1' ? '直接' : ext.origin === 'direct-2' ? '直接・照合' : '漸化式';
                      const originClass =
                        ext.origin === 'direct-1' ? 'is-direct1' : ext.origin === 'direct-2' ? 'is-direct2' : '';
                      return (
                        <tr key={ext.n} className={isSel ? 'is-selected' : undefined} onClick={() => selectAndFocusRowN(ext.n)}>
                          <td>
                            <button
                              ref={(el) => { rowBtnRefs.current[ext.n] = el; }}
                              type="button"
                              className="ec-row-btn"
                              tabIndex={isSel ? 0 : -1}
                              aria-label={`拡大次数 n = ${ext.n} を選択`}
                              aria-pressed={isSel}
                              onClick={(e) => { e.stopPropagation(); selectAndFocusRowN(ext.n); }}
                              onKeyDown={(e) => handleRowKey(e, ext.n)}
                            >
                              {ext.n}
                            </button>
                          </td>
                          <td><span className={`ec-origin-badge ${originClass}`}>{originLabel}</span></td>
                          <td className="p3-mono">{formatBigInt(ext.nRecurrence)}</td>
                          <td className="p3-mono">{formatBigInt(ext.mainTerm)}</td>
                          <td className="p3-mono">{formatBigInt(ext.sN)}</td>
                          <td className="p3-mono">{ext.hasseOk ? '✓' : '×'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          ) : null}
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
