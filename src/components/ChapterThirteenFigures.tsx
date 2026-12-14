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
import { complexZeta, type Complex } from '../utils/complexZeta';
import { MathInline } from './Math';
import './ChapterThirteenFigures.css';

/* ============================================================================
 * 共通定数・数値データ・補助関数
 * ============================================================================ */

const TWO_PI = 2 * Math.PI;
const LOG_PI = Math.log(Math.PI);

/**
 * 独立に 48 桁精度の mpmath で求めた ζ(s) の最初の 10 個の非自明零点の虚部
 * （すべて臨界線 Re(s) = 1/2 上の単零点。参照：https://www.lmfdb.org/zeros/zeta/）。
 * 11 番目の零点虚部は γ_11 ≈ 52.97032147771446 > 50 であるため、
 * 0 < T ≤ 50 にはこれら 10 個がちょうど含まれる。
 * JavaScript の倍精度浮動小数点数として保持される近似値である。
 */
export const FIRST_TEN_ZEROS: readonly number[] = [
  14.13472514173469379,
  21.02203963877155499,
  25.01085758014568876,
  30.42487612585951321,
  32.93506158773918969,
  37.58617815882567126,
  40.91871901214749519,
  43.32707328091499952,
  48.00515088116715973,
  49.77383247767230218
];

/** 0 ≤ t ≤ 35 に含まれる最初の 5 個の非自明零点の虚部（近似データ） */
const ZEROS_UP_TO_35: readonly number[] = FIRST_TEN_ZEROS.slice(0, 5);

const SUBSCRIPT_DIGITS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'] as const;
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

function toSubscript(n: number): string {
  return String(n)
    .split('')
    .map((ch) => {
      const idx = Number(ch);
      return Number.isInteger(idx) && idx >= 0 && idx <= 9 ? SUBSCRIPT_DIGITS[idx] : ch;
    })
    .join('');
}

function toSuperscript(n: number): string {
  return String(n)
    .split('')
    .map((ch) => SUPERSCRIPT_MAP[ch] ?? ch)
    .join('');
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function snapValue(v: number, step: number, lo: number, hi: number, decimals: number): number {
  const safe = Number.isFinite(v) ? clamp(v, lo, hi) : lo;
  const snapped = Math.round(safe / step) * step;
  const clamped = clamp(Number(snapped.toFixed(decimals)), lo, hi);
  return Math.abs(clamped) < 1e-12 ? 0 : clamped;
}

function formatSigned(val: number, digits = 4): string {
  if (!Number.isFinite(val)) return '—';
  const thresh = 0.5 * Math.pow(10, -digits);
  const clean = Math.abs(val) < thresh ? 0 : val;
  const sign = clean < 0 ? '−' : '';
  return `${sign}${Math.abs(clean).toFixed(digits)}`;
}

function formatSignedWithPlus(val: number, digits = 4): string {
  if (!Number.isFinite(val)) return '—';
  const thresh = 0.5 * Math.pow(10, -digits);
  const clean = Math.abs(val) < thresh ? 0 : val;
  const sign = clean < 0 ? '−' : clean > 0 ? '+' : '';
  return `${sign}${Math.abs(clean).toFixed(digits)}`;
}

function formatAxisTick(v: number): string {
  if (Math.abs(v) < 1e-9) return '0';
  const sign = v < 0 ? '−' : '';
  const av = Math.abs(v);
  if (Math.abs(av - Math.round(av)) < 1e-6) return `${sign}${Math.round(av)}`;
  if (Math.abs(av * 10 - Math.round(av * 10)) < 1e-5) return `${sign}${av.toFixed(1)}`;
  return `${sign}${av.toFixed(2)}`;
}

function formatSmallResidual(val: number): string {
  if (!Number.isFinite(val)) return '—';
  if (val === 0) return '0';
  if (val < 1e-14) return '< 10⁻¹⁴';
  if (val < 1e-4) {
    const exp = Math.floor(Math.log10(val));
    const mant = (val / Math.pow(10, exp)).toFixed(2);
    return `${mant} × 10${toSuperscript(exp)}`;
  }
  return val.toFixed(6);
}

function formatComplexCompact(c: Complex | null, digits = 4): string {
  if (c === null || !Number.isFinite(c.re) || !Number.isFinite(c.im)) return '—';
  const thresh = 0.5 * Math.pow(10, -digits);
  const reClean = Math.abs(c.re) < thresh ? 0 : c.re;
  const imClean = Math.abs(c.im) < thresh ? 0 : c.im;
  const reStr = `${reClean < 0 ? '−' : ''}${Math.abs(reClean).toFixed(digits)}`;
  const op = imClean < 0 ? ' − ' : ' + ';
  const imStr = `${Math.abs(imClean).toFixed(digits)}i`;
  return `${reStr}${op}${imStr}`;
}

function formatCoordPoint(re: number, im: number): string {
  const reStr = formatSigned(re, 2);
  const op = im < 0 ? ' − ' : ' + ';
  return `${reStr}${op}${Math.abs(im).toFixed(2)}i`;
}

function useElementWidth(
  ref: RefObject<HTMLElement>,
  fallbackWidth: number,
  active = true
): number {
  const [width, setWidth] = useState<number>(fallbackWidth);

  useEffect(() => {
    if (!active) return;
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
  }, [ref, active]);

  return width;
}

/* ============================================================================
 * 対話型図解 13.1：非自明零点の4つ組対称性と臨界線への退化
 *   仮想の零点候補 ρ = β + iγ (0 ≤ β ≤ 1, 1 ≤ γ ≤ 20) に対する
 *   {ρ, 1 − ρ̄, ρ̄, 1 − ρ} の対称配置と β = 1/2 での2点対退化（thm-13-1）。
 * ============================================================================ */

const QUAD_BETA_MIN = 0.0;
const QUAD_BETA_MAX = 1.0;
const QUAD_BETA_STEP = 0.01;
const QUAD_GAMMA_MIN = 1.0;
const QUAD_GAMMA_MAX = 20.0;
const QUAD_GAMMA_STEP = 0.05;
const DEFAULT_QUAD_BETA = 0.75;
const DEFAULT_QUAD_GAMMA = 12.0;

interface QuadPreset {
  readonly id: string;
  readonly label: string;
  readonly beta: number;
  readonly gamma: number;
}

const QUAD_PRESETS: readonly QuadPreset[] = [
  { id: 'general', label: '仮想4つ組 (0.75, 12.0)', beta: 0.75, gamma: 12.0 },
  { id: 'critical', label: '臨界線へ退化 (0.50, 12.0)', beta: 0.5, gamma: 12.0 },
  { id: 'left', label: '左寄り仮想点 (0.20, 15.0)', beta: 0.2, gamma: 15.0 },
  { id: 'boundary', label: '閉帯境界 (1.00, 10.0)', beta: 1.0, gamma: 10.0 },
  { id: 'near-line', label: '臨界線近く (0.56, 8.0)', beta: 0.56, gamma: 8.0 }
];

export function ZeroQuadrupletSymmetryFigure() {
  const uid = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const draggingRef = useRef<boolean>(false);

  const width = useElementWidth(wrapRef, 560);
  const isCompact = width < 400;

  const [beta, setBeta] = useState<number>(DEFAULT_QUAD_BETA);
  const [gamma, setGamma] = useState<number>(DEFAULT_QUAD_GAMMA);

  const onCriticalLine = Math.abs(beta - 0.5) < 1e-9;
  const onStripBoundary = Math.abs(beta) < 1e-9 || Math.abs(beta - 1) < 1e-9;
  const mirrorBeta = Number((1 - beta).toFixed(4));
  const horizGap = Math.abs(1 - 2 * beta);
  const distinctCount = onCriticalLine ? 2 : 4;

  const handleReset = useCallback(() => {
    setBeta(DEFAULT_QUAD_BETA);
    setGamma(DEFAULT_QUAD_GAMMA);
  }, []);

  const applyPreset = useCallback((p: QuadPreset) => {
    setBeta(p.beta);
    setGamma(p.gamma);
  }, []);

  const isPresetActive = useCallback(
    (p: QuadPreset) => Math.abs(beta - p.beta) < 1e-4 && Math.abs(gamma - p.gamma) < 1e-3,
    [beta, gamma]
  );

  const geom = useMemo(() => {
    const dims = isCompact
      ? { W: 300, H: 284, padL: 42, padR: 16, padT: 20, padB: 38, tickFs: 11, labelFs: 11.5 }
      : { W: 620, H: 316, padL: 52, padR: 22, padT: 22, padB: 42, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const minX = -0.35;
    const maxX = 1.35;
    const minY = -22;
    const maxY = 22;

    const mapX = (x: number) => dims.padL + ((x - minX) / (maxX - minX)) * plotW;
    const mapY = (y: number) => dims.padT + ((maxY - y) / (maxY - minY)) * plotH;

    const xTicks = isCompact ? [0, 0.5, 1] : [-0.25, 0, 0.25, 0.5, 0.75, 1, 1.25];
    const yTicks = [-20, -10, 0, 10, 20];

    const pRho = { x: mapX(beta), y: mapY(gamma) };
    const pMirror = { x: mapX(1 - beta), y: mapY(gamma) };
    const pConj = { x: mapX(beta), y: mapY(-gamma) };
    const pPointSym = { x: mapX(1 - beta), y: mapY(-gamma) };
    const pCenter = { x: mapX(0.5), y: mapY(0) };

    return {
      dims,
      plotW,
      plotH,
      minX,
      maxX,
      minY,
      maxY,
      mapX,
      mapY,
      xTicks,
      yTicks,
      pRho,
      pMirror,
      pConj,
      pPointSym,
      pCenter
    };
  }, [isCompact, beta, gamma]);

  const updateFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const vx = ((clientX - rect.left) / rect.width) * geom.dims.W;
      const vy = ((clientY - rect.top) / rect.height) * geom.dims.H;
      const wx = geom.minX + ((vx - geom.dims.padL) / geom.plotW) * (geom.maxX - geom.minX);
      const wy = geom.maxY - ((vy - geom.dims.padT) / geom.plotH) * (geom.maxY - geom.minY);
      setBeta(snapValue(wx, QUAD_BETA_STEP, QUAD_BETA_MIN, QUAD_BETA_MAX, 2));
      setGamma(snapValue(Math.abs(wy), QUAD_GAMMA_STEP, QUAD_GAMMA_MIN, QUAD_GAMMA_MAX, 2));
    },
    [geom]
  );

  const handlePointerDown = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      draggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateFromPointer(e.clientX, e.clientY);
    },
    [updateFromPointer]
  );

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      if (!draggingRef.current) return;
      updateFromPointer(e.clientX, e.clientY);
    },
    [updateFromPointer]
  );

  const handlePointerUp = useCallback((e: ReactPointerEvent<SVGSVGElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  const handleKeyDown = useCallback((e: ReactKeyboardEvent<SVGSVGElement>) => {
    const stepB = e.shiftKey ? 0.01 : 0.05;
    const stepG = e.shiftKey ? 0.1 : 0.5;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setBeta((prev) => snapValue(prev + stepB, QUAD_BETA_STEP, QUAD_BETA_MIN, QUAD_BETA_MAX, 2));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setBeta((prev) => snapValue(prev - stepB, QUAD_BETA_STEP, QUAD_BETA_MIN, QUAD_BETA_MAX, 2));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setGamma((prev) =>
        snapValue(prev + stepG, QUAD_GAMMA_STEP, QUAD_GAMMA_MIN, QUAD_GAMMA_MAX, 2)
      );
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setGamma((prev) =>
        snapValue(prev - stepG, QUAD_GAMMA_STEP, QUAD_GAMMA_MIN, QUAD_GAMMA_MAX, 2)
      );
    } else if (e.key === 'Home') {
      e.preventDefault();
      setBeta(0.5);
    }
  }, []);

  const betaSliderId = `${uid}-quad-beta`;
  const gammaSliderId = `${uid}-quad-gamma`;
  const clipId = `${uid}-quad-clip`;

  const statusTone = onCriticalLine ? 'is-ok' : onStripBoundary ? 'is-amber' : 'is-info';
  const statusLabel = onCriticalLine
    ? '仮想点：臨界線上（2点対に退化）'
    : onStripBoundary
      ? '仮想点：閉帯境界上（開帯の外縁・4つ組）'
      : '仮想点：臨界帯内の仮定4つ組（思考実験）';

  const rhoIsRight = beta > 0.5;
  const rhoAnchor = onCriticalLine ? 'start' : rhoIsRight ? 'start' : 'end';
  const rhoDx = onCriticalLine ? 10 : rhoIsRight ? 10 : -10;
  const mirrorAnchor = rhoIsRight ? 'end' : 'start';
  const mirrorDx = rhoIsRight ? -10 : 10;

  const pxVertGap = Math.abs(geom.pConj.y - geom.pRho.y);
  const pxHorizGap = Math.abs(geom.pRho.x - geom.pMirror.x);
  const labelDy = Math.max(0, (20 - pxVertGap) / 2);
  const upperLabelY = clamp(
    geom.pRho.y + 4 - labelDy,
    geom.dims.padT + 14,
    geom.dims.padT + geom.plotH - 6
  );
  const lowerLabelY = clamp(
    geom.pConj.y + 4 + labelDy,
    geom.dims.padT + 14,
    geom.dims.padT + geom.plotH - 6
  );
  const isNearCritical = !onCriticalLine && (horizGap <= 0.06 || pxHorizGap < 18);
  const isCrowdedMarkers = !onCriticalLine && (pxHorizGap < 18 || pxVertGap < 18);
  const critOuterR = pxVertGap < 20 ? 5.0 : 8.5;
  const critInnerR = pxVertGap < 20 ? 2.5 : 4.2;
  const rhoR = isCrowdedMarkers ? 4.2 : 6.5;
  const diamondR = isCrowdedMarkers ? 4.8 : 7;
  const sqHalf = isCrowdedMarkers ? 3.8 : 5.5;
  const dblOuterR = isCrowdedMarkers ? 4.8 : 7.2;
  const dblInnerR = isCrowdedMarkers ? 2.0 : 3;

  return (
    <section
      className="ch13-fig"
      aria-label="対話型図解 13.1：非自明零点の4つ組対称性と臨界線への退化"
    >
      <div className="ch13-head">
        <h4 className="ch13-title">
          対話型図解 13.1：非自明零点の4つ組対称性と臨界線への退化
        </h4>
        <p className="ch13-sub">
          関数等式 <MathInline tex="\xi(s) = \xi(1 - s)" /> と共役対称性{' '}
          <MathInline tex="\xi(\overline{s}) = \overline{\xi(s)}" /> が課す幾何学的制約を確認する<strong>思考実験</strong>です。
          仮想の零点候補 <MathInline tex="\rho = \beta + i\gamma" /> を動かして、もし臨界線外に零点があれば4つ組{' '}
          <MathInline tex="\{\rho, 1-\overline{\rho}, \overline{\rho}, 1-\rho\}" /> が必ず揃うことと、
          <MathInline tex="\beta = \frac{1}{2}" /> で2点対へ退化する様子を観察しましょう（実在の臨界線外零点を示すものではありません）。
        </p>
      </div>

      <div className="ch13-toolbar">
        <div className="ch13-toolbar-top">
          <span className="ch13-toolbar-label">すぐ試せる例</span>
          <div className="ch13-toolbar-actions">
            <span className={`ch13-status-pill ${statusTone}`}>{statusLabel}</span>
            <button type="button" className="ch13-chip-btn is-reset" onClick={handleReset}>
              初期値へ戻す
            </button>
          </div>
        </div>
        <div className="ch13-btn-row" role="group" aria-label="仮想零点配置の代表例">
          {QUAD_PRESETS.map((preset) => {
            const active = isPresetActive(preset);
            return (
              <button
                key={preset.id}
                type="button"
                className={`ch13-chip-btn${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 複素 s 平面プロット */}
      <div className="ch13-single-panel">
        <div className="ch13-plot-card">
          <div className="ch13-plot-head">
            <span className="ch13-plot-heading">
              複素 <MathInline tex="s = \sigma + it" /> 平面：閉帯{' '}
              <MathInline tex="0 \le \sigma \le 1" /> と仮想4つ組
            </span>
            <span className="ch13-plot-note">
              図内ドラッグ／矢印キー（Shiftで微調整・Homeで臨界線へ）
            </span>
          </div>

          <div ref={wrapRef} className="ch13-svg-wrap">
            <svg
              ref={svgRef}
              className="ch13-svg is-interactive"
              viewBox={`0 0 ${geom.dims.W} ${geom.dims.H}`}
              tabIndex={0}
              role="application"
              aria-label={`仮想零点候補 ρ = ${formatCoordPoint(beta, gamma)} の対称配置。現在 ${distinctCount} 点（${statusLabel}）。ドラッグまたは矢印キーで実部 β と虚部 γ を変更できます。`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleKeyDown}
            >
              <defs>
                <clipPath id={clipId}>
                  <rect
                    x={geom.dims.padL}
                    y={geom.dims.padT}
                    width={geom.plotW}
                    height={geom.plotH}
                  />
                </clipPath>
              </defs>

              {/* 背景 */}
              <rect
                x={geom.dims.padL}
                y={geom.dims.padT}
                width={geom.plotW}
                height={geom.plotH}
                fill="var(--bg-sub)"
              />

              {/* 非自明零点の存在しない左右領域（σ < 0 および σ > 1） */}
              <rect
                x={geom.dims.padL}
                y={geom.dims.padT}
                width={Math.max(0, geom.mapX(0) - geom.dims.padL)}
                height={geom.plotH}
                fill="var(--ch13-forbid-fill)"
              />
              <rect
                x={geom.mapX(1)}
                y={geom.dims.padT}
                width={Math.max(0, geom.dims.padL + geom.plotW - geom.mapX(1))}
                height={geom.plotH}
                fill="var(--ch13-forbid-fill)"
              />

              {/* 臨界帯（開帯 0 < σ < 1） */}
              <rect
                x={geom.mapX(0)}
                y={geom.dims.padT}
                width={geom.mapX(1) - geom.mapX(0)}
                height={geom.plotH}
                fill="var(--ch13-strip-fill)"
              />

              {/* X グリッド・目盛り */}
              {geom.xTicks.map((xv) => {
                const px = geom.mapX(xv);
                const isBound = Math.abs(xv) < 1e-6 || Math.abs(xv - 1) < 1e-6;
                const isCrit = Math.abs(xv - 0.5) < 1e-6;
                return (
                  <g key={`x-${xv}`}>
                    <line
                      x1={px}
                      y1={geom.dims.padT}
                      x2={px}
                      y2={geom.dims.padT + geom.plotH}
                      stroke={
                        isCrit
                          ? 'var(--ch13-secondary)'
                          : isBound
                            ? 'var(--ch13-axis)'
                            : 'var(--ch13-grid)'
                      }
                      strokeWidth={isCrit ? 1.8 : isBound ? 1.3 : 1}
                      strokeDasharray={isCrit ? '6 3' : isBound ? '4 3' : undefined}
                    />
                    <text
                      x={px}
                      y={geom.dims.padT + geom.plotH + 16}
                      textAnchor="middle"
                      fontSize={geom.dims.tickFs}
                      fill={isCrit ? 'var(--ch13-secondary)' : 'var(--text-sub)'}
                      fontWeight={isCrit ? 700 : 500}
                    >
                      {formatAxisTick(xv)}
                    </text>
                  </g>
                );
              })}

              {/* Y グリッド・目盛り */}
              {geom.yTicks.map((yv) => {
                const py = geom.mapY(yv);
                const isRealAxis = yv === 0;
                return (
                  <g key={`y-${yv}`}>
                    <line
                      x1={geom.dims.padL}
                      y1={py}
                      x2={geom.dims.padL + geom.plotW}
                      y2={py}
                      stroke={isRealAxis ? 'var(--ch13-axis)' : 'var(--ch13-grid)'}
                      strokeWidth={isRealAxis ? 1.3 : 1}
                    />
                    <text
                      x={geom.dims.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={geom.dims.tickFs}
                      fill="var(--text-sub)"
                    >
                      {yv === 0 ? '0' : `${formatAxisTick(yv)}i`}
                    </text>
                  </g>
                );
              })}

              {/* クリップ領域内の対称図形 */}
              <g clipPath={`url(#${clipId})`}>
                {/* 中心 s = 1/2 の目印 */}
                <g stroke="var(--ch13-secondary)" strokeWidth={1.6}>
                  <line
                    x1={geom.pCenter.x - 5}
                    y1={geom.pCenter.y}
                    x2={geom.pCenter.x + 5}
                    y2={geom.pCenter.y}
                  />
                  <line
                    x1={geom.pCenter.x}
                    y1={geom.pCenter.y - 5}
                    x2={geom.pCenter.x}
                    y2={geom.pCenter.y + 5}
                  />
                </g>

                {onCriticalLine ? (
                  <>
                    {/* 臨界線上への退化：2点を結ぶ鉛直線分 */}
                    <line
                      x1={geom.pRho.x}
                      y1={geom.pRho.y}
                      x2={geom.pConj.x}
                      y2={geom.pConj.y}
                      stroke="var(--ch13-secondary)"
                      strokeWidth={2.2}
                    />
                    {/* 上点 ρ = 1 − ρ̄ */}
                    <circle
                      cx={geom.pRho.x}
                      cy={geom.pRho.y}
                      r={critOuterR}
                      fill="var(--bg-main)"
                      stroke="var(--ch13-secondary)"
                      strokeWidth={2.2}
                    />
                    <circle
                      cx={geom.pRho.x}
                      cy={geom.pRho.y}
                      r={critInnerR}
                      fill="var(--ch13-primary)"
                    />
                    {/* 下点 ρ̄ = 1 − ρ */}
                    <circle
                      cx={geom.pConj.x}
                      cy={geom.pConj.y}
                      r={critOuterR}
                      fill="var(--bg-main)"
                      stroke="var(--ch13-amber)"
                      strokeWidth={2.2}
                    />
                    <circle
                      cx={geom.pConj.x}
                      cy={geom.pConj.y}
                      r={critInnerR}
                      fill="var(--ch13-rose)"
                    />
                    <text
                      x={geom.pRho.x + 12}
                      y={upperLabelY}
                      textAnchor="start"
                      fontSize={geom.dims.labelFs}
                      fontWeight={700}
                      fill="var(--text-main)"
                      className="ch13-svg-math"
                    >
                      ρ = 1 − ρ̄
                    </text>
                    <text
                      x={geom.pConj.x + 12}
                      y={lowerLabelY}
                      textAnchor="start"
                      fontSize={geom.dims.labelFs}
                      fontWeight={700}
                      fill="var(--text-main)"
                      className="ch13-svg-math"
                    >
                      ρ̄ = 1 − ρ
                    </text>
                  </>
                ) : (
                  <>
                    {/* 4つ組の長方形（水平：臨界線鏡映、鉛直：実軸鏡映） */}
                    <line
                      x1={geom.pRho.x}
                      y1={geom.pRho.y}
                      x2={geom.pMirror.x}
                      y2={geom.pMirror.y}
                      stroke="var(--ch13-secondary)"
                      strokeWidth={1.6}
                      strokeDasharray="5 3"
                    />
                    <line
                      x1={geom.pConj.x}
                      y1={geom.pConj.y}
                      x2={geom.pPointSym.x}
                      y2={geom.pPointSym.y}
                      stroke="var(--ch13-secondary)"
                      strokeWidth={1.6}
                      strokeDasharray="5 3"
                    />
                    <line
                      x1={geom.pRho.x}
                      y1={geom.pRho.y}
                      x2={geom.pConj.x}
                      y2={geom.pConj.y}
                      stroke="var(--ch13-rose)"
                      strokeWidth={1.5}
                      strokeDasharray="2 3"
                    />
                    <line
                      x1={geom.pMirror.x}
                      y1={geom.pMirror.y}
                      x2={geom.pPointSym.x}
                      y2={geom.pPointSym.y}
                      stroke="var(--ch13-rose)"
                      strokeWidth={1.5}
                      strokeDasharray="2 3"
                    />
                    {/* 中心 1/2 を通る対角線（関数等式による点対称） */}
                    <line
                      x1={geom.pRho.x}
                      y1={geom.pRho.y}
                      x2={geom.pPointSym.x}
                      y2={geom.pPointSym.y}
                      stroke="var(--ch13-amber)"
                      strokeWidth={1.5}
                      opacity={0.85}
                    />
                    <line
                      x1={geom.pMirror.x}
                      y1={geom.pMirror.y}
                      x2={geom.pConj.x}
                      y2={geom.pConj.y}
                      stroke="var(--ch13-amber)"
                      strokeWidth={1.2}
                      opacity={0.45}
                    />

                    {/* 点 1：ρ（塗りつぶし円） */}
                    <circle
                      cx={geom.pRho.x}
                      cy={geom.pRho.y}
                      r={rhoR}
                      fill="var(--ch13-primary)"
                      stroke="var(--bg-main)"
                      strokeWidth={1.8}
                    />
                    {/* 点 2：1 − ρ̄（菱形） */}
                    <polygon
                      points={`${geom.pMirror.x},${geom.pMirror.y - diamondR} ${geom.pMirror.x + diamondR},${geom.pMirror.y} ${geom.pMirror.x},${geom.pMirror.y + diamondR} ${geom.pMirror.x - diamondR},${geom.pMirror.y}`}
                      fill="var(--ch13-secondary)"
                      stroke="var(--bg-main)"
                      strokeWidth={1.5}
                    />
                    {/* 点 3：ρ̄（白抜き四角） */}
                    <rect
                      x={geom.pConj.x - sqHalf}
                      y={geom.pConj.y - sqHalf}
                      width={sqHalf * 2}
                      height={sqHalf * 2}
                      fill="var(--bg-main)"
                      stroke="var(--ch13-rose)"
                      strokeWidth={2.2}
                    />
                    {/* 点 4：1 − ρ（二重円） */}
                    <circle
                      cx={geom.pPointSym.x}
                      cy={geom.pPointSym.y}
                      r={dblOuterR}
                      fill="var(--bg-main)"
                      stroke="var(--ch13-amber)"
                      strokeWidth={2.2}
                    />
                    <circle
                      cx={geom.pPointSym.x}
                      cy={geom.pPointSym.y}
                      r={dblInnerR}
                      fill="var(--ch13-amber)"
                    />

                    {/* ラベル（重ならないよう左右・上下に振り分け） */}
                    <text
                      x={geom.pRho.x + rhoDx}
                      y={upperLabelY}
                      textAnchor={rhoAnchor}
                      fontSize={geom.dims.labelFs}
                      fontWeight={700}
                      fill="var(--ch13-primary)"
                      className="ch13-svg-math"
                    >
                      ρ
                    </text>
                    <text
                      x={geom.pMirror.x + mirrorDx}
                      y={upperLabelY}
                      textAnchor={mirrorAnchor}
                      fontSize={geom.dims.labelFs}
                      fontWeight={700}
                      fill="var(--ch13-secondary)"
                      className="ch13-svg-math"
                    >
                      1 − ρ̄
                    </text>
                    <text
                      x={geom.pConj.x + rhoDx}
                      y={lowerLabelY}
                      textAnchor={rhoAnchor}
                      fontSize={geom.dims.labelFs}
                      fontWeight={700}
                      fill="var(--ch13-rose)"
                      className="ch13-svg-math"
                    >
                      ρ̄
                    </text>
                    <text
                      x={geom.pPointSym.x + mirrorDx}
                      y={lowerLabelY}
                      textAnchor={mirrorAnchor}
                      fontSize={geom.dims.labelFs}
                      fontWeight={700}
                      fill="var(--ch13-amber)"
                      className="ch13-svg-math"
                    >
                      1 − ρ
                    </text>
                  </>
                )}
              </g>

              {/* 外枠・軸ラベル */}
              <rect
                x={geom.dims.padL}
                y={geom.dims.padT}
                width={geom.plotW}
                height={geom.plotH}
                fill="none"
                stroke="var(--border)"
              />
              <text
                x={geom.dims.padL + geom.plotW * 0.5}
                y={geom.dims.H - 6}
                textAnchor="middle"
                fontSize={geom.dims.labelFs}
                fill="var(--text-sub)"
              >
                実部 σ = Re(s)
              </text>
              <text
                x={14}
                y={geom.dims.padT + geom.plotH * 0.5}
                textAnchor="middle"
                fontSize={geom.dims.labelFs}
                fill="var(--text-sub)"
                transform={`rotate(-90 14 ${geom.dims.padT + geom.plotH * 0.5})`}
              >
                虚部 t = Im(s)
              </text>
            </svg>
          </div>

          <div className="ch13-legend">
            <span className="ch13-legend-item">
              <span className="ch13-swatch-dot" style={{ backgroundColor: 'var(--ch13-primary)' }} />
              仮想点 <MathInline tex="\rho" />
            </span>
            <span className="ch13-legend-item">
              <span
                className="ch13-swatch-diamond"
                style={{ backgroundColor: 'var(--ch13-secondary)' }}
              />
              臨界線鏡映 <MathInline tex="1 - \overline{\rho}" />
            </span>
            <span className="ch13-legend-item">
              <span className="ch13-swatch-square" style={{ color: 'var(--ch13-rose)' }} />
              共役 <MathInline tex="\overline{\rho}" />
            </span>
            <span className="ch13-legend-item">
              <span className="ch13-swatch-double" style={{ color: 'var(--ch13-amber)' }} />
              点対称 <MathInline tex="1 - \rho" />
            </span>
            <span className="ch13-legend-item">
              <span
                className="ch13-swatch-box"
                style={{ backgroundColor: 'var(--ch13-strip-fill)', color: 'var(--ch13-axis)' }}
              />
              臨界帯（開帯 <MathInline tex="0 < \sigma < 1" />）
            </span>
            <span className="ch13-legend-item">
              <span className="ch13-swatch-dashed" style={{ color: 'var(--ch13-secondary)' }} />
              臨界線 <MathInline tex="\sigma = \frac{1}{2}" />
            </span>
          </div>
          {isNearCritical && (
            <p className="ch13-help-note" style={{ marginTop: 6 }}>
              ※ 臨界線近くでは図上の記号が重なって見えても異なる4点であり、下の座標欄で正確に区別できます。
            </p>
          )}
        </div>
      </div>

      {/* 下段：操作＋読み取り */}
      <div className="ch13-bottom-grid">
        <div className="ch13-card">
          <h5 className="ch13-card-title">仮想の零点候補を動かす</h5>

          <div className="ch13-control-block">
            <label htmlFor={betaSliderId} className="ch13-control-label">
              <span>
                仮想実部 <MathInline tex="\beta = \operatorname{Re}(\rho)" />
              </span>
              <span className="ch13-mono">{beta.toFixed(2)}</span>
            </label>
            <input
              id={betaSliderId}
              className="ch13-slider"
              type="range"
              min={QUAD_BETA_MIN}
              max={QUAD_BETA_MAX}
              step={QUAD_BETA_STEP}
              value={beta}
              onChange={(e) =>
                setBeta(
                  snapValue(Number(e.target.value), QUAD_BETA_STEP, QUAD_BETA_MIN, QUAD_BETA_MAX, 2)
                )
              }
            />
            <div className="ch13-btn-row">
              <button
                type="button"
                className={`ch13-chip-btn is-sm${onCriticalLine ? ' is-active' : ''}`}
                aria-pressed={onCriticalLine}
                onClick={() => setBeta(0.5)}
              >
                臨界線 β = 0.50 へ揃える
              </button>
              <button
                type="button"
                className={`ch13-chip-btn is-sm${Math.abs(beta) < 1e-9 ? ' is-active' : ''}`}
                aria-pressed={Math.abs(beta) < 1e-9}
                onClick={() => setBeta(0)}
              >
                境界 β = 0
              </button>
              <button
                type="button"
                className={`ch13-chip-btn is-sm${Math.abs(beta - 1) < 1e-9 ? ' is-active' : ''}`}
                aria-pressed={Math.abs(beta - 1) < 1e-9}
                onClick={() => setBeta(1)}
              >
                境界 β = 1
              </button>
            </div>
          </div>

          <div className="ch13-control-block">
            <label htmlFor={gammaSliderId} className="ch13-control-label">
              <span>
                仮想虚部 <MathInline tex="\gamma = \operatorname{Im}(\rho)" />
              </span>
              <span className="ch13-mono">{gamma.toFixed(2)}</span>
            </label>
            <input
              id={gammaSliderId}
              className="ch13-slider"
              type="range"
              min={QUAD_GAMMA_MIN}
              max={QUAD_GAMMA_MAX}
              step={QUAD_GAMMA_STEP}
              value={gamma}
              onChange={(e) =>
                setGamma(
                  snapValue(
                    Number(e.target.value),
                    QUAD_GAMMA_STEP,
                    QUAD_GAMMA_MIN,
                    QUAD_GAMMA_MAX,
                    2
                  )
                )
              }
            />
            <p className="ch13-help-note">
              実区間 <MathInline tex="[0, 1]" /> 上には非自明零点が存在しない（<MathInline tex="\xi(\sigma) > 0" />）ため、仮想点は <MathInline tex="\gamma > 0" /> に限定しています。
            </p>
          </div>

          <div className={`ch13-insight-box${onStripBoundary ? ' is-amber' : ''}`}>
            {onCriticalLine ? (
              <>
                <strong>臨界線への退化：</strong>
                <MathInline tex="\beta = \frac{1}{2}" /> では{' '}
                <MathInline tex="1 - \overline{\rho} = \rho" /> かつ{' '}
                <MathInline tex="1 - \rho = \overline{\rho}" /> となるため、4つ組が2点対に縮退します。対称変換は零点の重複度を保ちますが、臨界線上で2点に合流しても「二重零点になる」という意味ではありません。リーマン予想はすべての非自明零点がこの退化配置にあるという主張です。
              </>
            ) : onStripBoundary ? (
              <>
                <strong>開帯（臨界帯）と閉帯の区別：</strong>
                <MathInline tex="\sigma > 1" />（オイラー積）と <MathInline tex="\sigma < 0" />（関数等式）を除外して得られるのは閉帯{' '}
                <MathInline tex="0 \le \sigma \le 1" /> です。<MathInline tex="s = 1" /> は{' '}
                <MathInline tex="\zeta(s)" /> の極で <MathInline tex="\xi(0) = \xi(1) = \frac{1}{2}" /> であり、境界線{' '}
                <MathInline tex="\sigma = 0, 1" /> 上の非自明零点を除外する証明（<MathInline tex="t \in \mathbb{R} \setminus \{0\}" /> に限る{' '}
                <MathInline tex="\zeta(1 + it) \ne 0" />）は後章に委ねられます。
              </>
            ) : (
              <>
                <strong>仮定の4つ組（思考実験）：</strong>
                もし <MathInline tex="\beta \ne \frac{1}{2}" /> に零点があれば、臨界線から等距離{' '}
                <MathInline tex="\lvert\beta - \frac{1}{2}\rvert" /> だけ左右に開いた4頂点がすべて同じ重複度の零点になります。これは対称性の帰結であり、臨界線外に零点が存在する証拠ではありません。
              </>
            )}
          </div>
        </div>

        <div className="ch13-card">
          <h5 className="ch13-card-title">対称点の座標と退化の読み取り</h5>

          <div className="ch13-subhead">
            <span>仮想配置の要約</span>
            <span className={`ch13-kind-tag ${onCriticalLine ? 'is-exact' : 'is-approx'}`}>
              {onCriticalLine ? '2点対（退化）' : '4点組（仮想）'}
            </span>
          </div>

          <dl className="ch13-readout-list">
            <div className="ch13-readout-row">
              <dt className="ch13-readout-key">
                仮想点 <MathInline tex="\rho = \beta + i\gamma" />
              </dt>
              <dd className="ch13-readout-val is-primary">{formatCoordPoint(beta, gamma)}</dd>
            </div>
            <div className="ch13-readout-row">
              <dt className="ch13-readout-key">
                臨界線鏡映 <MathInline tex="1 - \overline{\rho}" />
              </dt>
              <dd className="ch13-readout-val is-secondary">
                {formatCoordPoint(mirrorBeta, gamma)}
              </dd>
              {onCriticalLine && (
                <dd className="ch13-readout-sub">
                  <MathInline tex="\rho" /> と一致
                </dd>
              )}
            </div>
            <div className="ch13-readout-row">
              <dt className="ch13-readout-key">
                実軸鏡映（共役） <MathInline tex="\overline{\rho}" />
              </dt>
              <dd className="ch13-readout-val is-rose">{formatCoordPoint(beta, -gamma)}</dd>
            </div>
            <div className="ch13-readout-row">
              <dt className="ch13-readout-key">
                中心点対称 <MathInline tex="1 - \rho" />
              </dt>
              <dd className="ch13-readout-val is-amber">
                {formatCoordPoint(mirrorBeta, -gamma)}
              </dd>
              {onCriticalLine && (
                <dd className="ch13-readout-sub">
                  <MathInline tex="\overline{\rho}" /> と一致
                </dd>
              )}
            </div>
            <div className="ch13-readout-row is-highlight">
              <dt className="ch13-readout-key">異なる点の個数・横幅</dt>
              <dd className="ch13-readout-val">
                {distinctCount} 点（横幅 <MathInline tex="\lvert 1 - 2\beta\rvert" /> ={' '}
                {horizGap.toFixed(2)}）
              </dd>
              {isNearCritical && (
                <dd className="ch13-readout-sub">
                  図上の点が近接して重なって見えても、上の4座標のとおり相異なる4点です
                </dd>
              )}
            </div>
            <div className="ch13-readout-row">
              <dt className="ch13-readout-key">所属領域</dt>
              <dd className="ch13-readout-val">
                {onCriticalLine
                  ? '臨界線上（σ = 1/2）'
                  : onStripBoundary
                    ? '閉帯の境界（σ = 0 または 1）'
                    : '臨界帯（開帯 0 < σ < 1）内'}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="ch13-questions-box">
        <p className="ch13-questions-title">数式と照らし合わせて観察してみよう</p>
        <ol className="ch13-questions-list">
          <li>
            <MathInline tex="\beta = 0.75" /> から <MathInline tex="0.50" /> へ近づけると、長方形の横幅{' '}
            <MathInline tex="\lvert 1 - 2\beta\rvert" /> が縮み、ちょうど{' '}
            <MathInline tex="\beta = 0.50" /> で4頂点が2点対に合流する様子を確かめよう。
          </li>
          <li>
            <MathInline tex="\beta = 0.75" /> と <MathInline tex="\beta = 0.25" /> で4点全体の集合が一致すること、また関数等式（点対称{' '}
            <MathInline tex="1 - \rho" />）と共役対称性（<MathInline tex="\overline{\rho}" />）の2つが揃って初めて臨界線鏡映{' '}
            <MathInline tex="1 - \overline{\rho}" /> が生じることを確かめよう。
          </li>
        </ol>
      </div>

      <p className="ch13-disclaimer">
        ※ 本図は定理（関数等式と共役対称性による零点の対称性）の幾何学的内容を示す思考実験です。対称性は零点の重複度を保ちますが、臨界線 <MathInline tex="\beta = \frac{1}{2}" /> 上で4点が2点に合流しても二重零点を意味するわけではありません。スライダーで臨界線外（<MathInline tex="\beta \ne \frac{1}{2}" />）の点を選べるのは「仮に零点があればどう並ぶか」を可視化するためであり、臨界線外の零点の存在を示すものではありません。
      </p>
    </section>
  );
}

/* ============================================================================
 * 対話型図解 13.2：零点個数 N(T) の階段と理論主部
 *   0 < T ≤ 50 で実測 N(T)（中点規約）と滑らかな主部
 *   M(T) = (T / 2π) log(T / 2π) − T / (2π) + 7/8 の比較（thm-13-3）。
 * ============================================================================ */

const COUNT_T_MIN = 0.5;
const COUNT_T_MAX = 50.0;
const COUNT_T_STEP = 0.01;
const DEFAULT_COUNT_T = 35.0;

export interface ZeroCountingEvaluation {
  readonly T: number;
  /** データ零点 γ_k に厳密一致するときのみ 0..9、それ以外は null */
  readonly matchedZeroIndex: number | null;
  /** 中点規約による N(T) */
  readonly nValue: number;
  /** 左極限 N(T−) */
  readonly nLeft: number;
  /** 右極限 N(T+) */
  readonly nRight: number;
  /** 理論主部 M(T) = (T/2π)log(T/2π) - T/(2π) + 7/8（T ≤ 0 では null） */
  readonly smoothMain: number | null;
  /** 残差 N(T) - M(T)（T ≤ 0 では null） */
  readonly residual: number | null;
  /** 主部の導関数 (1/2π) log(T/2π)（T ≤ 0 では null） */
  readonly mainSlope: number | null;
  /** 最も近いデータ零点の添字 0..9 */
  readonly nearestZeroIndex: number;
}

export function computeSmoothMainN(T: number): number | null {
  if (!Number.isFinite(T) || T <= 0) return null;
  const u = T / TWO_PI;
  return u * Math.log(u) - u + 0.875;
}

export function evaluateZeroCounting(rawT: number): ZeroCountingEvaluation {
  const T = Number.isFinite(rawT) ? clamp(rawT, 0, COUNT_T_MAX) : DEFAULT_COUNT_T;
  const exactIdx = FIRST_TEN_ZEROS.findIndex((g) => T === g);
  const matchedZeroIndex = exactIdx >= 0 ? exactIdx : null;

  let nLeft: number;
  let nRight: number;
  let nValue: number;

  if (matchedZeroIndex !== null) {
    nLeft = matchedZeroIndex;
    nRight = matchedZeroIndex + 1;
    nValue = matchedZeroIndex + 0.5;
  } else {
    let count = 0;
    for (let i = 0; i < FIRST_TEN_ZEROS.length; i += 1) {
      if (FIRST_TEN_ZEROS[i] < T) {
        count += 1;
      }
    }
    nLeft = count;
    nRight = count;
    nValue = count;
  }

  let nearestZeroIndex = 0;
  let bestDist = Number.POSITIVE_INFINITY;
  for (let i = 0; i < FIRST_TEN_ZEROS.length; i += 1) {
    const d = Math.abs(T - FIRST_TEN_ZEROS[i]);
    if (d < bestDist) {
      bestDist = d;
      nearestZeroIndex = i;
    }
  }

  const smoothMain = computeSmoothMainN(T);
  const residual = smoothMain !== null ? nValue - smoothMain : null;
  const mainSlope = T > 0 ? Math.log(T / TWO_PI) / TWO_PI : null;

  return {
    T,
    matchedZeroIndex,
    nValue,
    nLeft,
    nRight,
    smoothMain,
    residual,
    mainSlope,
    nearestZeroIndex
  };
}

interface CountPreset {
  readonly id: string;
  readonly label: string;
  readonly T: number;
  readonly isExactZero?: boolean;
}

const COUNT_PRESETS: readonly CountPreset[] = [
  { id: 'default', label: '基本（T = 35.00）', T: DEFAULT_COUNT_T },
  { id: 'neg-dip', label: '主部が負（T = 6.28 ≈ 2π）', T: 6.28 },
  { id: 'before-z1', label: '零点手前（T = 14.13）', T: 14.13 },
  { id: 'on-z1', label: 'γ₁ 上（中点 0.5）', T: FIRST_TEN_ZEROS[0], isExactZero: true },
  { id: 'on-z10', label: 'γ₁₀ 上（中点 9.5）', T: FIRST_TEN_ZEROS[9], isExactZero: true },
  { id: 'max-T', label: '上限（T = 50.00）', T: 50.0 }
];

interface SmoothSample {
  readonly T: number;
  readonly mainVal: number;
}

const SMOOTH_MAIN_SAMPLES: readonly SmoothSample[] = (() => {
  // T = 0 では関数値なし（computeSmoothMainN(0) === null）だが、描画のみ右極限 M(0+) = 7/8 を始点にする
  const pts: SmoothSample[] = [{ T: 0, mainVal: 0.875 }];
  const nearZeroTs: readonly number[] = [1e-4, 5e-4, 2e-3, 8e-3, 0.025, 0.06];
  for (const tSmall of nearZeroTs) {
    const mVal = computeSmoothMainN(tSmall);
    if (mVal !== null) {
      pts.push({ T: tSmall, mainVal: mVal });
    }
  }
  const startT = 0.12;
  const steps = 250;
  for (let i = 0; i <= steps; i += 1) {
    const tVal = startT + ((COUNT_T_MAX - startT) * i) / steps;
    const mVal = computeSmoothMainN(tVal);
    if (mVal !== null) {
      pts.push({ T: tVal, mainVal: mVal });
    }
  }
  return pts;
})();

/** 0 < T ≤ 50 の各連続区間 (0, γ₁), (γ₁, γ₂), ..., (γ₁₀, 50] 上での残差 N(T) − M(T) 枝列 */
const RESIDUAL_SEGMENTS: readonly (readonly { readonly T: number; readonly r: number }[])[] = (() => {
  const bounds: readonly number[] = [0, ...FIRST_TEN_ZEROS, COUNT_T_MAX];
  const nearZeroTs: readonly number[] = [1e-4, 5e-4, 2e-3, 8e-3, 0.025, 0.06, 0.12];
  const segments: { T: number; r: number }[][] = [];
  for (let segIdx = 0; segIdx < bounds.length - 1; segIdx += 1) {
    const tStart = bounds[segIdx];
    const tEnd = bounds[segIdx + 1];
    const nConst = segIdx;
    const branch: { T: number; r: number }[] = [];
    if (segIdx === 0) {
      // T = 0 では関数値なしだが、描画のみ右極限 N(0+) − M(0+) = −7/8 を始点にする
      branch.push({ T: 0, r: -0.875 });
      for (const tSmall of nearZeroTs) {
        const mVal = computeSmoothMainN(tSmall);
        if (mVal !== null) {
          branch.push({ T: tSmall, r: nConst - mVal });
        }
      }
    }
    const gridStart = segIdx === 0 ? 0.15 : tStart;
    const subSteps = Math.max(12, Math.ceil((tEnd - gridStart) * 5));
    for (let k = 0; k <= subSteps; k += 1) {
      const tVal = gridStart + ((tEnd - gridStart) * k) / subSteps;
      const mVal = computeSmoothMainN(tVal);
      if (mVal !== null) {
        branch.push({ T: tVal, r: nConst - mVal });
      }
    }
    segments.push(branch);
  }
  return segments;
})();

export function ZeroCountingStaircaseFigure() {
  const uid = useId();
  const mainWrapRef = useRef<HTMLDivElement>(null);
  const resWrapRef = useRef<HTMLDivElement>(null);
  const mainSvgRef = useRef<SVGSVGElement>(null);
  const draggingRef = useRef<boolean>(false);

  const mainWidth = useElementWidth(mainWrapRef, 360);
  const resWidth = useElementWidth(resWrapRef, 360);
  const isMainCompact = mainWidth < 360;
  const isResCompact = resWidth < 360;

  const [T, setT] = useState<number>(DEFAULT_COUNT_T);
  const data = useMemo(() => evaluateZeroCounting(T), [T]);

  // スライダー表示だけは 0.01 刻みへ丸め、状態 T はデータ通りの値を保持する
  const sliderDisplayT = clamp(Number(T.toFixed(2)), COUNT_T_MIN, COUNT_T_MAX);

  const handleReset = useCallback(() => {
    setT(DEFAULT_COUNT_T);
  }, []);

  const applyPreset = useCallback((p: CountPreset) => {
    setT(p.T);
  }, []);

  const isPresetActive = useCallback(
    (p: CountPreset) => {
      if (p.isExactZero) return T === p.T;
      return data.matchedZeroIndex === null && Math.abs(T - p.T) < 1e-6;
    },
    [T, data.matchedZeroIndex]
  );

  const focusZeroIdx = data.matchedZeroIndex !== null ? data.matchedZeroIndex : data.nearestZeroIndex;
  const focusZeroVal = FIRST_TEN_ZEROS[focusZeroIdx];
  const beforeFocusT = clamp(Number((focusZeroVal - 0.05).toFixed(2)), COUNT_T_MIN, COUNT_T_MAX);
  const afterFocusT = clamp(Number((focusZeroVal + 0.05).toFixed(2)), COUNT_T_MIN, COUNT_T_MAX);

  /* 左パネル：N(T) 階段と滑らかな主部 M(T) */
  const mainGeom = useMemo(() => {
    const dims = isMainCompact
      ? { W: 300, H: 256, padL: 40, padR: 12, padT: 16, padB: 36, tickFs: 11, labelFs: 11.5 }
      : { W: 400, H: 286, padL: 44, padR: 14, padT: 18, padB: 38, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const minX = 0;
    const maxX = COUNT_T_MAX;
    const minY = -1.0;
    const maxY = 11.0;

    const mapX = (x: number) => dims.padL + ((x - minX) / (maxX - minX)) * plotW;
    const mapY = (y: number) => dims.padT + ((maxY - y) / (maxY - minY)) * plotH;

    const smoothPath = SMOOTH_MAIN_SAMPLES.map(
      (pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.T).toFixed(2)} ${mapY(pt.mainVal).toFixed(2)}`
    ).join(' ');

    const xTicks = [0, 10, 20, 30, 40, 50];
    const yTicks = [0, 2, 4, 6, 8, 10];

    return { dims, plotW, plotH, minX, maxX, mapX, mapY, smoothPath, xTicks, yTicks };
  }, [isMainCompact]);

  /* 右パネル：残差 N(T) − M(T) */
  const resGeom = useMemo(() => {
    const dims = isResCompact
      ? { W: 300, H: 256, padL: 42, padR: 12, padT: 16, padB: 36, tickFs: 11, labelFs: 11.5 }
      : { W: 400, H: 286, padL: 46, padR: 14, padT: 18, padB: 38, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const minX = 0;
    const maxX = COUNT_T_MAX;
    const minY = -1.15;
    const maxY = 1.15;

    const mapX = (x: number) => dims.padL + ((x - minX) / (maxX - minX)) * plotW;
    const mapY = (y: number) => dims.padT + ((maxY - y) / (maxY - minY)) * plotH;

    const branchPaths = RESIDUAL_SEGMENTS.map((seg) =>
      seg
        .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.T).toFixed(2)} ${mapY(pt.r).toFixed(2)}`)
        .join(' ')
    );

    const xTicks = [0, 10, 20, 30, 40, 50];
    const yTicks = [-1, -0.5, 0, 0.5, 1];

    return { dims, plotW, plotH, mapX, mapY, branchPaths, xTicks, yTicks };
  }, [isResCompact]);

  const updateTFromPointer = useCallback(
    (clientX: number) => {
      const svg = mainSvgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0) return;
      const vx = ((clientX - rect.left) / rect.width) * mainGeom.dims.W;
      const wx =
        mainGeom.minX +
        ((vx - mainGeom.dims.padL) / mainGeom.plotW) * (mainGeom.maxX - mainGeom.minX);
      setT(snapValue(wx, COUNT_T_STEP, COUNT_T_MIN, COUNT_T_MAX, 2));
    },
    [mainGeom]
  );

  const handleMainPointerDown = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      draggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateTFromPointer(e.clientX);
    },
    [updateTFromPointer]
  );

  const handleMainPointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      if (!draggingRef.current) return;
      updateTFromPointer(e.clientX);
    },
    [updateTFromPointer]
  );

  const handleMainPointerUp = useCallback((e: ReactPointerEvent<SVGSVGElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  const handleMainKeyDown = useCallback((e: ReactKeyboardEvent<SVGSVGElement>) => {
    const step = e.shiftKey ? 0.01 : 0.5;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setT((prev) => snapValue(prev + step, COUNT_T_STEP, COUNT_T_MIN, COUNT_T_MAX, 2));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setT((prev) => snapValue(prev - step, COUNT_T_STEP, COUNT_T_MIN, COUNT_T_MAX, 2));
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      setT((prev) => snapValue(prev + 5, COUNT_T_STEP, COUNT_T_MIN, COUNT_T_MAX, 2));
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      setT((prev) => snapValue(prev - 5, COUNT_T_STEP, COUNT_T_MIN, COUNT_T_MAX, 2));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setT(COUNT_T_MIN);
    } else if (e.key === 'End') {
      e.preventDefault();
      setT(COUNT_T_MAX);
    }
  }, []);

  const tSliderId = `${uid}-count-t`;
  const mainClipId = `${uid}-count-main-clip`;
  const resClipId = `${uid}-count-res-clip`;

  const statusTone =
    data.matchedZeroIndex !== null
      ? 'is-amber'
      : data.smoothMain !== null && data.smoothMain < 0
        ? 'is-info'
        : 'is-ok';

  const statusLabel =
    data.matchedZeroIndex !== null
      ? `零点の高さ γ${toSubscript(data.matchedZeroIndex + 1)}（中点規約 N = ${data.nValue.toFixed(1)}）`
      : data.smoothMain !== null && data.smoothMain < 0
        ? '2π 付近（理論主部がわずかに負）'
        : `非零点高さ（N(T) = ${data.nValue}）`;

  const stairsBounds: readonly number[] = [0, ...FIRST_TEN_ZEROS, COUNT_T_MAX];

  return (
    <section
      className="ch13-fig"
      aria-label="対話型図解 13.2：零点個数 N(T) の階段と理論主部"
    >
      <div className="ch13-head">
        <h4 className="ch13-title">
          対話型図解 13.2：零点個数 <MathInline tex="N(T)" /> の階段と理論主部
        </h4>
        <p className="ch13-sub">
          <MathInline tex="0 < T \le 50" /> における実測の階段関数 <MathInline tex="N(T)" /> と、リーマン＝フォン・マンゴルトの公式の滑らかな主部{' '}
          <MathInline tex="\frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi} + \frac{7}{8}" /> を比較します。
          零点の高さ <MathInline tex="\gamma_k" />（近似データ値）へ直接移ると中点規約{' '}
          <MathInline tex="N(\gamma_k) = \frac{1}{2}(N(\gamma_k-) + N(\gamma_k+))" /> の値と前後の段差を比べられます。
        </p>
      </div>

      <div className="ch13-toolbar">
        <div className="ch13-toolbar-top">
          <span className="ch13-toolbar-label">すぐ試せる例</span>
          <div className="ch13-toolbar-actions">
            <span className={`ch13-status-pill ${statusTone}`}>{statusLabel}</span>
            <button type="button" className="ch13-chip-btn is-reset" onClick={handleReset}>
              初期値へ戻す
            </button>
          </div>
        </div>
        <div className="ch13-btn-row" role="group" aria-label="高さ T の代表例">
          {COUNT_PRESETS.map((preset) => {
            const active = isPresetActive(preset);
            return (
              <button
                key={preset.id}
                type="button"
                className={`ch13-chip-btn${preset.isExactZero ? ' is-zero' : ''}${active ? ' is-active' : ''}`}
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
      <div className="ch13-panels-grid">
        {/* 左パネル：階段 N(T) と滑らかな主部 */}
        <div className="ch13-plot-card">
          <div className="ch13-plot-head">
            <span className="ch13-plot-heading">
              階段 <MathInline tex="N(T)" /> と滑らかな主部
            </span>
            <span className="ch13-plot-note">ドラッグ／矢印キーで T を移動</span>
          </div>

          <div ref={mainWrapRef} className="ch13-svg-wrap">
            <svg
              ref={mainSvgRef}
              className="ch13-svg is-interactive"
              viewBox={`0 0 ${mainGeom.dims.W} ${mainGeom.dims.H}`}
              tabIndex={0}
              role="application"
              aria-label={`0 < T ≤ 50 の零点個数 N(T) と理論主部。現在 T = ${data.matchedZeroIndex !== null ? data.T.toFixed(6) : data.T.toFixed(2)}、N(T) = ${data.nValue}。`}
              onPointerDown={handleMainPointerDown}
              onPointerMove={handleMainPointerMove}
              onPointerUp={handleMainPointerUp}
              onPointerCancel={handleMainPointerUp}
              onKeyDown={handleMainKeyDown}
            >
              <defs>
                <clipPath id={mainClipId}>
                  <rect
                    x={mainGeom.dims.padL}
                    y={mainGeom.dims.padT}
                    width={mainGeom.plotW}
                    height={mainGeom.plotH}
                  />
                </clipPath>
              </defs>

              <rect
                x={mainGeom.dims.padL}
                y={mainGeom.dims.padT}
                width={mainGeom.plotW}
                height={mainGeom.plotH}
                fill="var(--bg-sub)"
              />

              {/* X グリッド・目盛り */}
              {mainGeom.xTicks.map((xv) => {
                const px = mainGeom.mapX(xv);
                return (
                  <g key={`mx-${xv}`}>
                    <line
                      x1={px}
                      y1={mainGeom.dims.padT}
                      x2={px}
                      y2={mainGeom.dims.padT + mainGeom.plotH}
                      stroke="var(--ch13-grid)"
                      strokeWidth={1}
                    />
                    <text
                      x={px}
                      y={mainGeom.dims.padT + mainGeom.plotH + 16}
                      textAnchor="middle"
                      fontSize={mainGeom.dims.tickFs}
                      fill="var(--text-sub)"
                    >
                      {xv}
                    </text>
                  </g>
                );
              })}

              {/* Y グリッド・目盛り */}
              {mainGeom.yTicks.map((yv) => {
                const py = mainGeom.mapY(yv);
                const isZero = yv === 0;
                return (
                  <g key={`my-${yv}`}>
                    <line
                      x1={mainGeom.dims.padL}
                      y1={py}
                      x2={mainGeom.dims.padL + mainGeom.plotW}
                      y2={py}
                      stroke={isZero ? 'var(--ch13-axis)' : 'var(--ch13-grid)'}
                      strokeWidth={isZero ? 1.3 : 1}
                    />
                    <text
                      x={mainGeom.dims.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={mainGeom.dims.tickFs}
                      fill="var(--text-sub)"
                    >
                      {yv}
                    </text>
                  </g>
                );
              })}

              <g clipPath={`url(#${mainClipId})`}>
                {/* T = 2π のガイド線（主部が極小値 −1/8 をとる位置） */}
                <line
                  x1={mainGeom.mapX(TWO_PI)}
                  y1={mainGeom.dims.padT}
                  x2={mainGeom.mapX(TWO_PI)}
                  y2={mainGeom.dims.padT + mainGeom.plotH}
                  stroke="var(--ch13-muted)"
                  strokeWidth={1}
                  strokeDasharray="2 3"
                />
                <text
                  x={mainGeom.mapX(TWO_PI) + 4}
                  y={mainGeom.dims.padT + 14}
                  fontSize={10.5}
                  fill="var(--text-sub)"
                  className="ch13-svg-math"
                >
                  2π
                </text>

                {/* 現在高さ T の縦カーソル */}
                <line
                  x1={mainGeom.mapX(data.T)}
                  y1={mainGeom.dims.padT}
                  x2={mainGeom.mapX(data.T)}
                  y2={mainGeom.dims.padT + mainGeom.plotH}
                  stroke="var(--ch13-amber)"
                  strokeWidth={1.5}
                  strokeDasharray="4 2"
                />

                {/* 滑らかな理論主部 M(T) */}
                <path
                  d={mainGeom.smoothPath}
                  fill="none"
                  stroke="var(--ch13-secondary)"
                  strokeWidth={2.2}
                  strokeDasharray="6 3"
                />

                {/* 実測階段 N(T) の水平線分 */}
                {stairsBounds.slice(0, -1).map((x0, idx) => {
                  const x1 = stairsBounds[idx + 1];
                  const py = mainGeom.mapY(idx);
                  return (
                    <line
                      key={`step-${idx}`}
                      x1={mainGeom.mapX(x0)}
                      y1={py}
                      x2={mainGeom.mapX(x1)}
                      y2={py}
                      stroke="var(--ch13-primary)"
                      strokeWidth={2.2}
                    />
                  );
                })}

                {/* 各零点での縦跳び点線と中点規約マーカー */}
                {FIRST_TEN_ZEROS.map((g, idx) => {
                  const px = mainGeom.mapX(g);
                  const pyLow = mainGeom.mapY(idx);
                  const pyMid = mainGeom.mapY(idx + 0.5);
                  const pyHigh = mainGeom.mapY(idx + 1);
                  const isSelected = data.matchedZeroIndex === idx;
                  return (
                    <g key={`jmp-${idx}`}>
                      <line
                        x1={px}
                        y1={pyLow}
                        x2={px}
                        y2={pyHigh}
                        stroke="var(--ch13-primary)"
                        strokeWidth={1}
                        strokeDasharray="2 2"
                        opacity={0.55}
                      />
                      <circle
                        cx={px}
                        cy={pyLow}
                        r={2.5}
                        fill="var(--bg-main)"
                        stroke="var(--ch13-primary)"
                        strokeWidth={1.3}
                      />
                      <circle
                        cx={px}
                        cy={pyHigh}
                        r={2.5}
                        fill="var(--bg-main)"
                        stroke="var(--ch13-primary)"
                        strokeWidth={1.3}
                      />
                      <circle
                        cx={px}
                        cy={pyMid}
                        r={isSelected ? 4.8 : 2.9}
                        fill={isSelected ? 'var(--ch13-amber)' : 'var(--ch13-primary)'}
                        stroke="var(--bg-main)"
                        strokeWidth={isSelected ? 1.5 : 0.8}
                      />
                    </g>
                  );
                })}

              </g>

              <rect
                x={mainGeom.dims.padL}
                y={mainGeom.dims.padT}
                width={mainGeom.plotW}
                height={mainGeom.plotH}
                fill="none"
                stroke="var(--border)"
              />

              {/* T = 0 の右極限を示す白丸（T = 0 は未定義） */}
              <circle
                cx={mainGeom.mapX(0)}
                cy={mainGeom.mapY(0)}
                r={2.6}
                fill="var(--bg-main)"
                stroke="var(--ch13-primary)"
                strokeWidth={1.4}
              />
              <circle
                cx={mainGeom.mapX(0)}
                cy={mainGeom.mapY(0.875)}
                r={2.6}
                fill="var(--bg-main)"
                stroke="var(--ch13-secondary)"
                strokeWidth={1.4}
              />

              {/* 現在点マーカー（階段側・主部側：T = 50 で半切れしないようクリップ外に描画） */}
              <circle
                cx={mainGeom.mapX(data.T)}
                cy={mainGeom.mapY(data.nValue)}
                r={5.2}
                fill="var(--ch13-amber)"
                stroke="var(--bg-main)"
                strokeWidth={1.6}
              />
              {data.smoothMain !== null && (
                <polygon
                  points={`${mainGeom.mapX(data.T)},${mainGeom.mapY(data.smoothMain) - 5.5} ${mainGeom.mapX(data.T) + 5.5},${mainGeom.mapY(data.smoothMain)} ${mainGeom.mapX(data.T)},${mainGeom.mapY(data.smoothMain) + 5.5} ${mainGeom.mapX(data.T) - 5.5},${mainGeom.mapY(data.smoothMain)}`}
                  fill="var(--ch13-secondary)"
                  stroke="var(--bg-main)"
                  strokeWidth={1.3}
                />
              )}
              <text
                x={mainGeom.dims.padL + mainGeom.plotW * 0.5}
                y={mainGeom.dims.H - 6}
                textAnchor="middle"
                fontSize={mainGeom.dims.labelFs}
                fill="var(--text-sub)"
              >
                高さ T（0 &lt; T ≤ 50）
              </text>
            </svg>
          </div>

          <div className="ch13-legend">
            <span className="ch13-legend-item">
              <span className="ch13-swatch-line" style={{ backgroundColor: 'var(--ch13-primary)' }} />
              実測階段 <MathInline tex="N(T)" />
            </span>
            <span className="ch13-legend-item">
              <span className="ch13-swatch-dot" style={{ backgroundColor: 'var(--ch13-primary)' }} />
              中点値（<MathInline tex="T = \gamma_k" />）
            </span>
            <span className="ch13-legend-item">
              <span className="ch13-swatch-dashed" style={{ color: 'var(--ch13-secondary)' }} />
              理論主部
            </span>
          </div>
        </div>

        {/* 右パネル：残差 N(T) − 主部 */}
        <div className="ch13-plot-card">
          <div className="ch13-plot-head">
            <span className="ch13-plot-heading">
              差 <MathInline tex="N(T) - \bigl(\frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi} + \frac{7}{8}\bigr)" />
            </span>
            <span className="ch13-plot-note">
              <MathInline tex="T \to \infty" /> で <MathInline tex="S(T) + O(T^{-1})" />
            </span>
          </div>

          <div ref={resWrapRef} className="ch13-svg-wrap">
            <svg
              className="ch13-svg"
              viewBox={`0 0 ${resGeom.dims.W} ${resGeom.dims.H}`}
              role="img"
              aria-label="N(T) と理論主部の差のグラフ。0 を挟んでおよそ ±1 の範囲で振動します。"
            >
              <defs>
                <clipPath id={resClipId}>
                  <rect
                    x={resGeom.dims.padL}
                    y={resGeom.dims.padT}
                    width={resGeom.plotW}
                    height={resGeom.plotH}
                  />
                </clipPath>
              </defs>

              <rect
                x={resGeom.dims.padL}
                y={resGeom.dims.padT}
                width={resGeom.plotW}
                height={resGeom.plotH}
                fill="var(--bg-sub)"
              />

              {resGeom.xTicks.map((xv) => {
                const px = resGeom.mapX(xv);
                return (
                  <g key={`rx-${xv}`}>
                    <line
                      x1={px}
                      y1={resGeom.dims.padT}
                      x2={px}
                      y2={resGeom.dims.padT + resGeom.plotH}
                      stroke="var(--ch13-grid)"
                      strokeWidth={1}
                    />
                    <text
                      x={px}
                      y={resGeom.dims.padT + resGeom.plotH + 16}
                      textAnchor="middle"
                      fontSize={resGeom.dims.tickFs}
                      fill="var(--text-sub)"
                    >
                      {xv}
                    </text>
                  </g>
                );
              })}

              {resGeom.yTicks.map((yv) => {
                const py = resGeom.mapY(yv);
                const isZero = yv === 0;
                return (
                  <g key={`ry-${yv}`}>
                    <line
                      x1={resGeom.dims.padL}
                      y1={py}
                      x2={resGeom.dims.padL + resGeom.plotW}
                      y2={py}
                      stroke={isZero ? 'var(--ch13-axis)' : 'var(--ch13-grid)'}
                      strokeWidth={isZero ? 1.4 : 1}
                    />
                    <text
                      x={resGeom.dims.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={resGeom.dims.tickFs}
                      fill="var(--text-sub)"
                    >
                      {formatAxisTick(yv)}
                    </text>
                  </g>
                );
              })}

              <g clipPath={`url(#${resClipId})`}>
                <line
                  x1={resGeom.mapX(data.T)}
                  y1={resGeom.dims.padT}
                  x2={resGeom.mapX(data.T)}
                  y2={resGeom.dims.padT + resGeom.plotH}
                  stroke="var(--ch13-amber)"
                  strokeWidth={1.5}
                  strokeDasharray="4 2"
                />

                {resGeom.branchPaths.map((d, idx) => (
                  <path
                    key={`rbr-${idx}`}
                    d={d}
                    fill="none"
                    stroke="var(--ch13-rose)"
                    strokeWidth={2}
                  />
                ))}

                {FIRST_TEN_ZEROS.map((g, idx) => {
                  const mVal = computeSmoothMainN(g);
                  if (mVal === null) return null;
                  const px = resGeom.mapX(g);
                  const pyMid = resGeom.mapY(idx + 0.5 - mVal);
                  const isSelected = data.matchedZeroIndex === idx;
                  return (
                    <circle
                      key={`rmid-${idx}`}
                      cx={px}
                      cy={pyMid}
                      r={isSelected ? 4.8 : 2.6}
                      fill={isSelected ? 'var(--ch13-amber)' : 'var(--ch13-rose)'}
                      stroke="var(--bg-main)"
                      strokeWidth={isSelected ? 1.4 : 0.8}
                    />
                  );
                })}

              </g>

              <rect
                x={resGeom.dims.padL}
                y={resGeom.dims.padT}
                width={resGeom.plotW}
                height={resGeom.plotH}
                fill="none"
                stroke="var(--border)"
              />

              {/* T = 0 の右極限（差 → −7/8）を示す白丸（T = 0 は未定義） */}
              <circle
                cx={resGeom.mapX(0)}
                cy={resGeom.mapY(-0.875)}
                r={2.6}
                fill="var(--bg-main)"
                stroke="var(--ch13-rose)"
                strokeWidth={1.4}
              />

              {/* 現在点マーカー（T = 50 で半切れしないようクリップ外に描画） */}
              {data.residual !== null && (
                <circle
                  cx={resGeom.mapX(data.T)}
                  cy={resGeom.mapY(data.residual)}
                  r={5}
                  fill="var(--ch13-amber)"
                  stroke="var(--bg-main)"
                  strokeWidth={1.6}
                />
              )}
              <text
                x={resGeom.dims.padL + resGeom.plotW * 0.5}
                y={resGeom.dims.H - 6}
                textAnchor="middle"
                fontSize={resGeom.dims.labelFs}
                fill="var(--text-sub)"
              >
                高さ T（0 &lt; T ≤ 50）
              </text>
            </svg>
          </div>

          <div className="ch13-legend">
            <span className="ch13-legend-item">
              <span className="ch13-swatch-line" style={{ backgroundColor: 'var(--ch13-rose)' }} />
              差 <MathInline tex="N(T)" /> − 主部
            </span>
            <span className="ch13-legend-item">
              <span className="ch13-swatch-dot" style={{ backgroundColor: 'var(--ch13-amber)' }} />
              現在点（<MathInline tex="T" />）
            </span>
          </div>
        </div>
      </div>

      {/* 下段：操作＋読み取り */}
      <div className="ch13-bottom-grid">
        <div className="ch13-card">
          <h5 className="ch13-card-title">高さ T の調整と零点への移動</h5>

          <div className="ch13-control-block">
            <label htmlFor={tSliderId} className="ch13-control-label">
              <span>
                高さ <MathInline tex="T" />
              </span>
              <span className="ch13-mono">
                {data.matchedZeroIndex !== null
                  ? `γ${toSubscript(data.matchedZeroIndex + 1)} ≈ ${data.T.toFixed(6)}`
                  : data.T.toFixed(2)}
              </span>
            </label>
            <input
              id={tSliderId}
              className="ch13-slider"
              type="range"
              min={COUNT_T_MIN}
              max={COUNT_T_MAX}
              step={COUNT_T_STEP}
              value={sliderDisplayT}
              onChange={(e) =>
                setT(snapValue(Number(e.target.value), COUNT_T_STEP, COUNT_T_MIN, COUNT_T_MAX, 2))
              }
            />
            <p className="ch13-help-note">
              スライダーは 0.01 刻み（例：<MathInline tex="T = 14.13" /> は第1零点の高さ{' '}
              <MathInline tex="\gamma_1 \approx 14.134725" /> より小さく一致しません）。下の零点ボタンは掲載近似データをそのまま状態に保持します。
            </p>
          </div>

          <div className="ch13-control-block">
            <span className="ch13-toolbar-label">
              零点の高さへ直接移動（最初の10個・近似データ）
            </span>
            <div className="ch13-btn-row" role="group" aria-label="最初の10個の零点へ移動">
              {FIRST_TEN_ZEROS.map((g, idx) => {
                const active = data.matchedZeroIndex === idx;
                return (
                  <button
                    key={`zero-btn-${idx}`}
                    type="button"
                    className={`ch13-chip-btn is-sm is-zero${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setT(g)}
                  >
                    γ{toSubscript(idx + 1)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ch13-control-block">
            <span className="ch13-toolbar-label">
              零点の高さ γ{toSubscript(focusZeroIdx + 1)}（≈ {focusZeroVal.toFixed(4)}）の前後を比較
            </span>
            <div className="ch13-btn-row" role="group" aria-label="零点の直前・零点上・直後の比較">
              <button
                type="button"
                className={`ch13-chip-btn is-sm${data.matchedZeroIndex === null && Math.abs(T - beforeFocusT) < 1e-6 ? ' is-active' : ''}`}
                aria-pressed={data.matchedZeroIndex === null && Math.abs(T - beforeFocusT) < 1e-6}
                onClick={() => setT(beforeFocusT)}
              >
                直前（{beforeFocusT.toFixed(2)}）
              </button>
              <button
                type="button"
                className={`ch13-chip-btn is-sm is-zero${data.matchedZeroIndex === focusZeroIdx ? ' is-active' : ''}`}
                aria-pressed={data.matchedZeroIndex === focusZeroIdx}
                onClick={() => setT(focusZeroVal)}
              >
                零点上（中点）
              </button>
              <button
                type="button"
                className={`ch13-chip-btn is-sm${data.matchedZeroIndex === null && Math.abs(T - afterFocusT) < 1e-6 ? ' is-active' : ''}`}
                aria-pressed={data.matchedZeroIndex === null && Math.abs(T - afterFocusT) < 1e-6}
                onClick={() => setT(afterFocusT)}
              >
                直後（{afterFocusT.toFixed(2)}）
              </button>
            </div>
          </div>
        </div>

        <div className="ch13-card">
          <h5 className="ch13-card-title">現在高さの読み取り</h5>

          <div className="ch13-subhead">
            <span>実測階段と理論主部の照合</span>
            <span className={`ch13-kind-tag ${data.matchedZeroIndex !== null ? 'is-amber' : 'is-approx'}`}>
              {data.matchedZeroIndex !== null ? '中点規約・近似データ' : '数値データ比較'}
            </span>
          </div>

          <dl className="ch13-readout-list">
            <div className="ch13-readout-row">
              <dt className="ch13-readout-key">
                高さ <MathInline tex="T" />
              </dt>
              <dd className="ch13-readout-val">
                {data.matchedZeroIndex !== null
                  ? `${data.T.toFixed(6)}（γ${toSubscript(data.matchedZeroIndex + 1)} 近似値）`
                  : data.T.toFixed(2)}
              </dd>
              {data.matchedZeroIndex === null && Math.abs(data.T - focusZeroVal) < 0.25 && (
                <dd className="ch13-readout-sub">
                  最も近い零点の高さ γ{toSubscript(focusZeroIdx + 1)} ≈ {focusZeroVal.toFixed(6)}{' '}
                  {data.T < focusZeroVal ? 'より小さい' : 'より大きい'}
                </dd>
              )}
            </div>

            <div className="ch13-readout-row is-highlight">
              <dt className="ch13-readout-key">
                実測個数 <MathInline tex="N(T)" />
              </dt>
              <dd className="ch13-readout-val is-primary">
                {data.matchedZeroIndex !== null ? data.nValue.toFixed(1) : String(data.nValue)}
              </dd>
              {data.matchedZeroIndex !== null && (
                <dd className="ch13-readout-sub">
                  中点規約：左極限 {data.nLeft}・右極限 {data.nRight} の平均
                </dd>
              )}
            </div>

            <div className="ch13-readout-row">
              <dt className="ch13-readout-key">
                理論主部 <MathInline tex="\frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi} + \frac{7}{8}" />
              </dt>
              <dd className="ch13-readout-val is-secondary">
                {data.smoothMain !== null ? formatSigned(data.smoothMain, 4) : '未定義（T ≤ 0）'}
              </dd>
            </div>

            <div className="ch13-readout-row">
              <dt className="ch13-readout-key">
                差 <MathInline tex="N(T)" /> − 主部
              </dt>
              <dd className="ch13-readout-val is-rose">
                {data.residual !== null ? formatSignedWithPlus(data.residual, 4) : '—'}
              </dd>
              <dd className="ch13-readout-sub">
                T → ∞ で S(T) + O(1/T)（S(T) そのものではなく O(1/T) の誤差項を含みます）
              </dd>
            </div>

            <div className="ch13-readout-row">
              <dt className="ch13-readout-key">
                主部の傾き <MathInline tex="\frac{1}{2\pi}\log\frac{T}{2\pi}" />
              </dt>
              <dd className="ch13-readout-val">
                {data.mainSlope !== null ? formatSigned(data.mainSlope, 4) : '—'}
              </dd>
              {data.mainSlope !== null && data.mainSlope <= 0 && (
                <dd className="ch13-readout-sub">
                  0 &lt; T &lt; 2π で主部は減少（傾き負）、T = 2π で傾き 0・最小値 −1/8 をとります（大 T の局所密度として読む領域ではありません）
                </dd>
              )}
            </div>
          </dl>

          <div className="ch13-insight-box">
            <strong>データ範囲と境界：</strong>
            11 番目の非自明零点の高さは <MathInline tex="\gamma_{11} \approx 52.9703" /> にあるため、本図の描画範囲{' '}
            <MathInline tex="0 < T \le 50" /> には最初の 10 個がすべて収まります。<MathInline tex="T = 0" /> では{' '}
            <MathInline tex="\log(T/(2\pi))" /> が未定義のため関数値はありませんが、グラフ左端は右極限（<MathInline tex="M \to \frac{7}{8}" />、<MathInline tex="N \to 0" />、差 <MathInline tex="\to -\frac{7}{8}" />）を白丸で示して描画しています。
          </div>
        </div>
      </div>

      <div className="ch13-questions-box">
        <p className="ch13-questions-title">数式と照らし合わせて観察してみよう</p>
        <ol className="ch13-questions-list">
          <li>
            <MathInline tex="T = 6.28" /> を選び、理論主部が負になる様子を見よう。主部{' '}
            <MathInline tex="M(6.28) \approx -0.12499987" /> は表示上 <MathInline tex="-0.1250" /> に丸められる。最小値{' '}
            <MathInline tex="-\frac{1}{8}" /> をとるのは <MathInline tex="T = 2\pi" /> のときだけだ。<MathInline tex="T = 6.28" /> での傾きと{' '}
            <MathInline tex="N(T)" /> はそれぞれどうなっているだろう。
          </li>
          <li>
            <MathInline tex="T = 14.13" />（<MathInline tex="N = 0" />）、第1零点の高さ <MathInline tex="\gamma_1" />（中点{' '}
            <MathInline tex="N = 0.5" />）、直後 <MathInline tex="T = 14.18" />（<MathInline tex="N = 1" />）を切り替えて、階段の跳びと中点規約を確かめよう。
          </li>
          <li>
            右パネルで、差 <MathInline tex="N(T) - M(T)" /> が <MathInline tex="0" /> の周りを小さな振幅で振動していることを観察しよう（この差は{' '}
            <MathInline tex="T \to \infty" /> で <MathInline tex="S(T) + O(1/T)" /> であり、特に小さい <MathInline tex="T" /> では{' '}
            <MathInline tex="S(T)" /> そのものと混同しないよう注意。一般の漸近挙動の証明は本編の定理によります）。
          </li>
        </ol>
      </div>

      <p className="ch13-disclaimer">
        ※ 零点の虚部データは 48 桁精度の数値計算（mpmath、参照：LMFDB）を倍精度浮動小数点数として保持した近似値であり、厳密な記号値ではありません。<MathInline tex="0 < T \le 50" /> の範囲での一致は数値確認であり、リーマン＝フォン・マンゴルトの公式（<MathInline tex="T \to \infty" /> の漸近評価）の証明は本編の偏角原理による議論に基づきます。
      </p>
    </section>
  );
}

/* ============================================================================
 * 対話型図解 13.3：ハーディの Z(t) 関数のグラフと臨界線上の符号変化
 *   0 ≤ t ≤ 35 で Z(t) = e^{i ϑ_RS(t)} ζ(1/2 + it) を評価。
 *   ϑ_RS(t) = Im Log Γ(1/4 + it/2) − (t/2) log π は正の実軸で実数に正規化した連続な枝を
 *   漸化式シフト（M = 12）とスターリング展開（6 項）で直接評価する。
 * ============================================================================ */

const HARDY_T_MIN = 0.0;
const HARDY_T_MAX = 35.0;
const HARDY_T_STEP = 0.01;
const DEFAULT_HARDY_T = 14.0;

/** スターリング展開のベルヌーイ係数 B_{2m} / (2m(2m - 1))（m = 1..6） */
const STIRLING_LOG_GAMMA_COEFFS: readonly number[] = [
  1 / 12,
  -1 / 360,
  1 / 1260,
  -1 / 1680,
  1 / 1188,
  -691 / 360360
];

/**
 * 正の実軸で実数に正規化した連続な対数ガンマの枝を用いて
 * リーマン・ジーゲルのテータ関数 ϑ_RS(t) = Im Log Γ(1/4 + it/2) − (t/2) log π を計算する。
 * 主値 Arg Γ のような 2π の跳びは生じない。
 */
export function computeRiemannSiegelTheta(t: number): number {
  const x0 = 0.25;
  const y = 0.5 * t;
  const shiftCount = 12;

  let shiftArgSum = 0;
  for (let k = 0; k < shiftCount; k += 1) {
    shiftArgSum += Math.atan2(y, x0 + k);
  }

  const u = x0 + shiftCount;
  const r2 = u * u + y * y;
  const logR = 0.5 * Math.log(r2);
  const phi = Math.atan2(y, u);

  let imLogGammaShifted = (u - 0.5) * phi + y * logR - y;

  const invWRe = u / r2;
  const invWIm = -y / r2;
  const invW2Re = invWRe * invWRe - invWIm * invWIm;
  const invW2Im = 2 * invWRe * invWIm;

  let powRe = invWRe;
  let powIm = invWIm;
  for (let idx = 0; idx < STIRLING_LOG_GAMMA_COEFFS.length; idx += 1) {
    imLogGammaShifted += STIRLING_LOG_GAMMA_COEFFS[idx] * powIm;
    if (idx + 1 < STIRLING_LOG_GAMMA_COEFFS.length) {
      const nextRe = powRe * invW2Re - powIm * invW2Im;
      const nextIm = powRe * invW2Im + powIm * invW2Re;
      powRe = nextRe;
      powIm = nextIm;
    }
  }

  return imLogGammaShifted - shiftArgSum - 0.5 * t * LOG_PI;
}

export interface HardyZEvaluation {
  readonly t: number;
  readonly theta: number;
  readonly zeta: Complex | null;
  readonly zValue: number | null;
  readonly imagResidual: number | null;
  readonly absZeta: number | null;
}

export function evaluateHardyZ(t: number): HardyZEvaluation {
  const theta = computeRiemannSiegelTheta(t);
  const zeta = complexZeta(0.5, t);
  if (zeta === null) {
    return { t, theta, zeta: null, zValue: null, imagResidual: null, absZeta: null };
  }
  const cosTh = Math.cos(theta);
  const sinTh = Math.sin(theta);
  const zValue = cosTh * zeta.re - sinTh * zeta.im;
  const imagResidual = Math.abs(sinTh * zeta.re + cosTh * zeta.im);
  const absZeta = Math.hypot(zeta.re, zeta.im);
  return { t, theta, zeta, zValue, imagResidual, absZeta };
}

interface HardyCurveSample {
  readonly t: number;
  readonly zVal: number;
  readonly theta: number;
}

function buildHardyCurveSamples(): readonly HardyCurveSample[] {
  const ts: number[] = [];
  const steps = 350;
  for (let i = 0; i <= steps; i += 1) {
    ts.push(Number(((HARDY_T_MAX * i) / steps).toFixed(4)));
  }
  for (const g of ZEROS_UP_TO_35) {
    ts.push(g);
  }
  ts.sort((a, b) => a - b);

  const out: HardyCurveSample[] = [];
  for (let i = 0; i < ts.length; i += 1) {
    if (i > 0 && ts[i] - ts[i - 1] < 1e-6) continue;
    const ev = evaluateHardyZ(ts[i]);
    if (ev.zValue !== null) {
      out.push({ t: ev.t, zVal: ev.zValue, theta: ev.theta });
    }
  }
  return out;
}

/** 符号ごとに Z(t) と y = 0 の間を塗る SVG パスを生成 */
function buildSignedAreaPaths(
  samples: readonly HardyCurveSample[],
  mapX: (x: number) => number,
  mapY: (y: number) => number
): { posPath: string; negPath: string } {
  const posCmds: string[] = [];
  const negCmds: string[] = [];
  const y0 = mapY(0);

  for (let i = 0; i < samples.length - 1; i += 1) {
    const a = samples[i];
    const b = samples[i + 1];
    const xa = mapX(a.t);
    const xb = mapX(b.t);
    const ya = mapY(a.zVal);
    const yb = mapY(b.zVal);

    if (a.zVal >= 0 && b.zVal >= 0) {
      posCmds.push(
        `M ${xa.toFixed(2)} ${y0.toFixed(2)} L ${xa.toFixed(2)} ${ya.toFixed(2)} L ${xb.toFixed(2)} ${yb.toFixed(2)} L ${xb.toFixed(2)} ${y0.toFixed(2)} Z`
      );
    } else if (a.zVal <= 0 && b.zVal <= 0) {
      negCmds.push(
        `M ${xa.toFixed(2)} ${y0.toFixed(2)} L ${xa.toFixed(2)} ${ya.toFixed(2)} L ${xb.toFixed(2)} ${yb.toFixed(2)} L ${xb.toFixed(2)} ${y0.toFixed(2)} Z`
      );
    } else {
      const ratio = a.zVal / (a.zVal - b.zVal);
      const tCross = a.t + ratio * (b.t - a.t);
      const xc = mapX(tCross);
      if (a.zVal > 0) {
        posCmds.push(
          `M ${xa.toFixed(2)} ${y0.toFixed(2)} L ${xa.toFixed(2)} ${ya.toFixed(2)} L ${xc.toFixed(2)} ${y0.toFixed(2)} Z`
        );
        negCmds.push(
          `M ${xc.toFixed(2)} ${y0.toFixed(2)} L ${xb.toFixed(2)} ${yb.toFixed(2)} L ${xb.toFixed(2)} ${y0.toFixed(2)} Z`
        );
      } else {
        negCmds.push(
          `M ${xa.toFixed(2)} ${y0.toFixed(2)} L ${xa.toFixed(2)} ${ya.toFixed(2)} L ${xc.toFixed(2)} ${y0.toFixed(2)} Z`
        );
        posCmds.push(
          `M ${xc.toFixed(2)} ${y0.toFixed(2)} L ${xb.toFixed(2)} ${yb.toFixed(2)} L ${xb.toFixed(2)} ${y0.toFixed(2)} Z`
        );
      }
    }
  }

  return { posPath: posCmds.join(' '), negPath: negCmds.join(' ') };
}

interface HardyPreset {
  readonly id: string;
  readonly label: string;
  readonly t: number;
  readonly isApproxZero?: boolean;
}

const HARDY_PRESETS: readonly HardyPreset[] = [
  { id: 't0', label: 't = 0（Z(0) < 0）', t: 0 },
  { id: 't14', label: 't = 14（Z < 0）', t: 14 },
  { id: 'z1', label: 'γ₁ 近似（≈ 14.135）', t: ZEROS_UP_TO_35[0], isApproxZero: true },
  { id: 't15', label: 't = 15（Z > 0）', t: 15 },
  { id: 't23', label: 't = 23（負の谷）', t: 23 },
  { id: 't35', label: 't = 35（右端）', t: 35 }
];

type HardyViewTab = 'z-graph' | 'theta-rot';

export function HardyZFunctionFigure() {
  const uid = useId();
  const zWrapRef = useRef<HTMLDivElement>(null);
  const thetaWrapRef = useRef<HTMLDivElement>(null);
  const rotWrapRef = useRef<HTMLDivElement>(null);
  const zSvgRef = useRef<SVGSVGElement>(null);
  const draggingRef = useRef<boolean>(false);

  const [t, setT] = useState<number>(DEFAULT_HARDY_T);
  const [viewTab, setViewTab] = useState<HardyViewTab>('z-graph');

  const isZTab = viewTab === 'z-graph';
  const isThetaRotTab = viewTab === 'theta-rot';

  const zWidth = useElementWidth(zWrapRef, 600, isZTab);
  const thetaWidth = useElementWidth(thetaWrapRef, 360, isThetaRotTab);
  const rotWidth = useElementWidth(rotWrapRef, 360, isThetaRotTab);
  const isZCompact = zWidth < 400;
  const isThetaCompact = thetaWidth < 360;
  const isRotCompact = rotWidth < 360;

  const curveSamples = useMemo(() => buildHardyCurveSamples(), []);
  const current = useMemo(() => evaluateHardyZ(t), [t]);

  const matchedZeroIdxRaw = ZEROS_UP_TO_35.findIndex((g) => t === g);
  const matchedZeroIdx = matchedZeroIdxRaw >= 0 ? matchedZeroIdxRaw : null;
  const sliderDisplayT = clamp(Number(t.toFixed(2)), HARDY_T_MIN, HARDY_T_MAX);

  const handleReset = useCallback(() => {
    setT(DEFAULT_HARDY_T);
    setViewTab('z-graph');
  }, []);

  const applyPreset = useCallback((p: HardyPreset) => {
    setT(p.t);
  }, []);

  const isPresetActive = useCallback(
    (p: HardyPreset) => {
      if (p.isApproxZero) return t === p.t;
      return matchedZeroIdx === null && Math.abs(t - p.t) < 1e-6;
    },
    [t, matchedZeroIdx]
  );

  /* Z(t) メイングラフの幾何計算 */
  const zGeom = useMemo(() => {
    const dims = isZCompact
      ? { W: 300, H: 248, padL: 40, padR: 12, padT: 16, padB: 36, tickFs: 11, labelFs: 11.5 }
      : { W: 640, H: 274, padL: 46, padR: 18, padT: 18, padB: 38, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    let minVal = -2.0;
    let maxVal = 3.2;
    for (const pt of curveSamples) {
      if (pt.zVal < minVal) minVal = pt.zVal;
      if (pt.zVal > maxVal) maxVal = pt.zVal;
    }
    const minY = Math.floor((minVal - 0.35) * 2) / 2;
    const maxY = Math.ceil((maxVal + 0.35) * 2) / 2;

    const mapX = (x: number) => dims.padL + (x / HARDY_T_MAX) * plotW;
    const mapY = (y: number) => dims.padT + ((maxY - y) / (maxY - minY)) * plotH;

    const linePath = curveSamples
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.t).toFixed(2)} ${mapY(pt.zVal).toFixed(2)}`)
      .join(' ');
    const { posPath, negPath } = buildSignedAreaPaths(curveSamples, mapX, mapY);

    const xTicks = isZCompact ? [0, 7, 14, 21, 28, 35] : [0, 5, 10, 15, 20, 25, 30, 35];
    const yTicks: number[] = [];
    for (let y = Math.ceil(minY); y <= Math.floor(maxY); y += 1) {
      yTicks.push(y);
    }

    return { dims, plotW, plotH, mapX, mapY, linePath, posPath, negPath, xTicks, yTicks };
  }, [isZCompact, curveSamples]);

  /* ϑ_RS(t) 連続グラフの幾何計算 */
  const thetaGeom = useMemo(() => {
    const dims = isThetaCompact
      ? { W: 300, H: 242, padL: 42, padR: 12, padT: 16, padB: 36, tickFs: 11, labelFs: 11.5 }
      : { W: 390, H: 266, padL: 46, padR: 14, padT: 18, padB: 38, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    let minY = -4.5;
    let maxY = 13.0;
    for (const pt of curveSamples) {
      if (pt.theta < minY) minY = pt.theta - 0.8;
      if (pt.theta > maxY) maxY = pt.theta + 0.8;
    }

    const mapX = (x: number) => dims.padL + (x / HARDY_T_MAX) * plotW;
    const mapY = (y: number) => dims.padT + ((maxY - y) / (maxY - minY)) * plotH;
    const linePath = curveSamples
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.t).toFixed(2)} ${mapY(pt.theta).toFixed(2)}`)
      .join(' ');

    const xTicks = [0, 7, 14, 21, 28, 35];
    const yTicks = [-4, 0, 4, 8, 12];

    return { dims, plotW, plotH, mapX, mapY, linePath, xTicks, yTicks };
  }, [isThetaCompact, curveSamples]);

  /* 複素平面の回転 ζ(1/2 + it) → Z(t) の幾何計算 */
  const rotGeom = useMemo(() => {
    const dims = isRotCompact
      ? { W: 300, H: 242, padL: 38, padR: 14, padT: 16, padB: 36, tickFs: 11, labelFs: 11.5 }
      : { W: 390, H: 266, padL: 42, padR: 14, padT: 18, padB: 38, tickFs: 11.5, labelFs: 12 };
    const plotW = dims.W - dims.padL - dims.padR;
    const plotH = dims.H - dims.padT - dims.padB;

    const r = current.absZeta !== null ? Math.max(0.25, current.absZeta) : 1.0;
    const halfSpan = r * 1.35;
    const scale = Math.min(plotW, plotH) / (2 * halfSpan);
    const cx = dims.padL + plotW * 0.5;
    const cy = dims.padT + plotH * 0.5;
    const mapX = (x: number) => cx + x * scale;
    const mapY = (y: number) => cy - y * scale;

    return { dims, plotW, plotH, cx, cy, scale, mapX, mapY };
  }, [isRotCompact, current.absZeta]);

  const updateTFromPointer = useCallback(
    (clientX: number) => {
      const svg = zSvgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0) return;
      const vx = ((clientX - rect.left) / rect.width) * zGeom.dims.W;
      const wx = ((vx - zGeom.dims.padL) / zGeom.plotW) * HARDY_T_MAX;
      setT(snapValue(wx, HARDY_T_STEP, HARDY_T_MIN, HARDY_T_MAX, 2));
    },
    [zGeom]
  );

  const handleZPointerDown = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      draggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateTFromPointer(e.clientX);
    },
    [updateTFromPointer]
  );

  const handleZPointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      if (!draggingRef.current) return;
      updateTFromPointer(e.clientX);
    },
    [updateTFromPointer]
  );

  const handleZPointerUp = useCallback((e: ReactPointerEvent<SVGSVGElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  const handleZKeyDown = useCallback((e: ReactKeyboardEvent<SVGSVGElement>) => {
    const step = e.shiftKey ? 0.01 : 0.25;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setT((prev) => snapValue(prev + step, HARDY_T_STEP, HARDY_T_MIN, HARDY_T_MAX, 2));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setT((prev) => snapValue(prev - step, HARDY_T_STEP, HARDY_T_MIN, HARDY_T_MAX, 2));
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      setT((prev) => snapValue(prev + 2, HARDY_T_STEP, HARDY_T_MIN, HARDY_T_MAX, 2));
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      setT((prev) => snapValue(prev - 2, HARDY_T_STEP, HARDY_T_MIN, HARDY_T_MAX, 2));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setT(HARDY_T_MIN);
    } else if (e.key === 'End') {
      e.preventDefault();
      setT(HARDY_T_MAX);
    }
  }, []);

  const tSliderId = `${uid}-hardy-t`;
  const zClipId = `${uid}-hardy-z-clip`;
  const negHatchId = `${uid}-hardy-neg-hatch`;
  const thetaClipId = `${uid}-hardy-th-clip`;
  const rotClipId = `${uid}-hardy-rot-clip`;

  const signTone =
    matchedZeroIdx !== null
      ? 'is-amber'
      : current.zValue !== null && current.zValue > 0
        ? 'is-info'
        : 'is-warn';

  const signLabel =
    matchedZeroIdx !== null
      ? `近似零点 γ${toSubscript(matchedZeroIdx + 1)}（厳密零点では Z = 0）`
      : current.zValue === null
        ? '未評価'
        : current.zValue > 0
          ? '現在点：Z(t) > 0（正）'
          : current.zValue < 0
            ? '現在点：Z(t) < 0（負）'
            : '現在点：数値評価 ≈ 0';

  return (
    <section
      className="ch13-fig"
      aria-label="対話型図解 13.3：ハーディの Z(t) 関数のグラフと臨界線上の符号変化"
    >
      <div className="ch13-head">
        <h4 className="ch13-title">
          対話型図解 13.3：ハーディの <MathInline tex="Z(t)" /> 関数のグラフと臨界線上の符号変化
        </h4>
        <p className="ch13-sub">
          <MathInline tex="0 \le t \le 35" /> における連続な実数値関数{' '}
          <MathInline tex="Z(t) = e^{i\vartheta_{\mathrm{RS}}(t)}\zeta(\frac{1}{2} + it)" />（<MathInline tex="\lvert Z(t)\rvert = \lvert\zeta(\frac{1}{2} + it)\rvert" />）を数値計算して描画します。
          <MathInline tex="t = 14" /> と <MathInline tex="15" /> を切り替えて、グラフが横軸を横切る場所を探しましょう。
        </p>
      </div>

      <div className="ch13-toolbar">
        <div className="ch13-toolbar-top">
          <span className="ch13-toolbar-label">すぐ試せる例</span>
          <div className="ch13-toolbar-actions">
            <span className={`ch13-status-pill ${signTone}`}>{signLabel}</span>
            <button type="button" className="ch13-chip-btn is-reset" onClick={handleReset}>
              初期値へ戻す
            </button>
          </div>
        </div>
        <div className="ch13-btn-row" role="group" aria-label="ハーディ Z(t) の代表点">
          {HARDY_PRESETS.map((preset) => {
            const active = isPresetActive(preset);
            return (
              <button
                key={preset.id}
                type="button"
                className={`ch13-chip-btn${preset.isApproxZero ? ' is-zero' : ''}${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 表示モード切替 + グラフパネル */}
      <div className="ch13-single-panel">
        <div className="ch13-plot-card">
          <div className="ch13-plot-head">
            <span className="ch13-plot-heading">
              {viewTab === 'z-graph' ? (
                <>
                  実数値関数 <MathInline tex="Z(t)" /> の波形と符号（<MathInline tex="0 \le t \le 35" />）
                </>
              ) : (
                <>
                  連続な位相 <MathInline tex="\vartheta_{\mathrm{RS}}(t)" /> と実軸への回転
                </>
              )}
            </span>
            <div className="ch13-segmented" role="group" aria-label="グラフ表示切替">
              <button
                type="button"
                className={`ch13-segmented-btn${viewTab === 'z-graph' ? ' is-active' : ''}`}
                aria-pressed={viewTab === 'z-graph'}
                onClick={() => setViewTab('z-graph')}
              >
                Z(t) グラフ
              </button>
              <button
                type="button"
                className={`ch13-segmented-btn${viewTab === 'theta-rot' ? ' is-active' : ''}`}
                aria-pressed={viewTab === 'theta-rot'}
                onClick={() => setViewTab('theta-rot')}
              >
                連続位相 <MathInline tex="\vartheta_{\mathrm{RS}}" /> と回転
              </button>
            </div>
          </div>

          {viewTab === 'z-graph' ? (
            <>
              <div ref={zWrapRef} className="ch13-svg-wrap">
                <svg
                  ref={zSvgRef}
                  className="ch13-svg is-interactive"
                  viewBox={`0 0 ${zGeom.dims.W} ${zGeom.dims.H}`}
                  tabIndex={0}
                  role="application"
                  aria-label={`0 ≤ t ≤ 35 におけるハーディ Z(t) のグラフ。現在 t = ${matchedZeroIdx !== null ? t.toFixed(6) : t.toFixed(2)}、Z(t) ≈ ${current.zValue !== null ? formatSigned(current.zValue, 5) : '未評価'}。ドラッグまたは矢印キーで移動できます。`}
                  onPointerDown={handleZPointerDown}
                  onPointerMove={handleZPointerMove}
                  onPointerUp={handleZPointerUp}
                  onPointerCancel={handleZPointerUp}
                  onKeyDown={handleZKeyDown}
                >
                  <defs>
                    <clipPath id={zClipId}>
                      <rect
                        x={zGeom.dims.padL}
                        y={zGeom.dims.padT}
                        width={zGeom.plotW}
                        height={zGeom.plotH}
                      />
                    </clipPath>
                    <pattern
                      id={negHatchId}
                      width="7"
                      height="7"
                      patternUnits="userSpaceOnUse"
                      patternTransform="rotate(45)"
                    >
                      <rect width="7" height="7" fill="var(--ch13-neg-fill)" />
                      <line
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="7"
                        stroke="var(--ch13-rose)"
                        strokeWidth="1"
                        opacity="0.32"
                      />
                    </pattern>
                  </defs>

                  <rect
                    x={zGeom.dims.padL}
                    y={zGeom.dims.padT}
                    width={zGeom.plotW}
                    height={zGeom.plotH}
                    fill="var(--bg-sub)"
                  />

                  {zGeom.xTicks.map((xv) => {
                    const px = zGeom.mapX(xv);
                    return (
                      <g key={`zx-${xv}`}>
                        <line
                          x1={px}
                          y1={zGeom.dims.padT}
                          x2={px}
                          y2={zGeom.dims.padT + zGeom.plotH}
                          stroke="var(--ch13-grid)"
                          strokeWidth={1}
                        />
                        <text
                          x={px}
                          y={zGeom.dims.padT + zGeom.plotH + 16}
                          textAnchor="middle"
                          fontSize={zGeom.dims.tickFs}
                          fill="var(--text-sub)"
                        >
                          {xv}
                        </text>
                      </g>
                    );
                  })}

                  {zGeom.yTicks.map((yv) => {
                    const py = zGeom.mapY(yv);
                    const isZero = yv === 0;
                    return (
                      <g key={`zy-${yv}`}>
                        <line
                          x1={zGeom.dims.padL}
                          y1={py}
                          x2={zGeom.dims.padL + zGeom.plotW}
                          y2={py}
                          stroke={isZero ? 'var(--ch13-axis)' : 'var(--ch13-grid)'}
                          strokeWidth={isZero ? 1.5 : 1}
                        />
                        <text
                          x={zGeom.dims.padL - 7}
                          y={py + 4}
                          textAnchor="end"
                          fontSize={zGeom.dims.tickFs}
                          fill="var(--text-sub)"
                        >
                          {formatAxisTick(yv)}
                        </text>
                      </g>
                    );
                  })}

                  <g clipPath={`url(#${zClipId})`}>
                    {/* 正・負領域の塗り分け（負側は斜線パターンも併用） */}
                    <path d={zGeom.posPath} fill="var(--ch13-pos-fill)" />
                    <path d={zGeom.negPath} fill={`url(#${negHatchId})`} />

                    {/* Z(t) 曲線 */}
                    <path
                      d={zGeom.linePath}
                      fill="none"
                      stroke="var(--ch13-primary)"
                      strokeWidth={2.2}
                    />

                    {/* 最初の5零点の近似位置マーカー */}
                    {ZEROS_UP_TO_35.map((g, idx) => {
                      const px = zGeom.mapX(g);
                      const py = zGeom.mapY(0);
                      const isSel = matchedZeroIdx === idx;
                      return (
                        <g key={`hz-${idx}`}>
                          <polygon
                            points={`${px},${py - (isSel ? 6.5 : 5)} ${px + (isSel ? 6.5 : 5)},${py} ${px},${py + (isSel ? 6.5 : 5)} ${px - (isSel ? 6.5 : 5)},${py}`}
                            fill={isSel ? 'var(--ch13-amber)' : 'var(--bg-main)'}
                            stroke={isSel ? 'var(--ch13-amber)' : 'var(--ch13-secondary)'}
                            strokeWidth={2}
                          />
                          {!isZCompact && (
                            <text
                              x={px}
                              y={idx % 2 === 0 ? py + 19 : py - 11}
                              textAnchor="middle"
                              fontSize={11}
                              fontWeight={isSel ? 700 : 600}
                              fill={isSel ? 'var(--ch13-amber)' : 'var(--ch13-secondary)'}
                              className="ch13-svg-math"
                            >
                              γ{toSubscript(idx + 1)}
                            </text>
                          )}
                        </g>
                      );
                    })}

                    {/* 現在点 t の縦線と点 */}
                    <line
                      x1={zGeom.mapX(t)}
                      y1={zGeom.dims.padT}
                      x2={zGeom.mapX(t)}
                      y2={zGeom.dims.padT + zGeom.plotH}
                      stroke="var(--ch13-amber)"
                      strokeWidth={1.6}
                      strokeDasharray="4 2"
                    />
                    {current.zValue !== null && (
                      <circle
                        cx={zGeom.mapX(t)}
                        cy={zGeom.mapY(current.zValue)}
                        r={5.5}
                        fill="var(--ch13-amber)"
                        stroke="var(--bg-main)"
                        strokeWidth={1.8}
                      />
                    )}
                  </g>

                  <rect
                    x={zGeom.dims.padL}
                    y={zGeom.dims.padT}
                    width={zGeom.plotW}
                    height={zGeom.plotH}
                    fill="none"
                    stroke="var(--border)"
                  />
                  <text
                    x={zGeom.dims.padL + zGeom.plotW * 0.5}
                    y={zGeom.dims.H - 6}
                    textAnchor="middle"
                    fontSize={zGeom.dims.labelFs}
                    fill="var(--text-sub)"
                  >
                    虚部 t（0 ≤ t ≤ 35）
                  </text>
                </svg>
              </div>

              <div className="ch13-legend">
                <span className="ch13-legend-item">
                  <span className="ch13-swatch-line" style={{ backgroundColor: 'var(--ch13-primary)' }} />
                  <MathInline tex="Z(t)" />（数値近似）
                </span>
                <span className="ch13-legend-item">
                  <span
                    className="ch13-swatch-box"
                    style={{ backgroundColor: 'var(--ch13-pos-fill)', color: 'var(--ch13-primary)' }}
                  />
                  <MathInline tex="Z(t) > 0" />
                </span>
                <span className="ch13-legend-item">
                  <span
                    className="ch13-swatch-box"
                    style={{ backgroundColor: 'var(--ch13-neg-fill)', color: 'var(--ch13-rose)' }}
                  />
                  <MathInline tex="Z(t) < 0" />（斜線）
                </span>
                <span className="ch13-legend-item">
                  <span
                    className="ch13-swatch-diamond"
                    style={{ backgroundColor: 'var(--ch13-secondary)' }}
                  />
                  近似零点位置 <MathInline tex="\gamma_1,\dots,\gamma_5" />
                </span>
              </div>
            </>
          ) : (
            <div className="ch13-panels-grid" style={{ marginBottom: 0 }}>
              {/* 連続位相 ϑ_RS(t) グラフ */}
              <div>
                <div ref={thetaWrapRef} className="ch13-svg-wrap">
                  <svg
                    className="ch13-svg"
                    viewBox={`0 0 ${thetaGeom.dims.W} ${thetaGeom.dims.H}`}
                    role="img"
                    aria-label="0 ≤ t ≤ 35 におけるリーマン・ジーゲルのテータ関数 ϑ_RS(t) の連続グラフ。2π の跳びなく滑らかに変化します。"
                  >
                    <defs>
                      <clipPath id={thetaClipId}>
                        <rect
                          x={thetaGeom.dims.padL}
                          y={thetaGeom.dims.padT}
                          width={thetaGeom.plotW}
                          height={thetaGeom.plotH}
                        />
                      </clipPath>
                    </defs>

                    <rect
                      x={thetaGeom.dims.padL}
                      y={thetaGeom.dims.padT}
                      width={thetaGeom.plotW}
                      height={thetaGeom.plotH}
                      fill="var(--bg-sub)"
                    />

                    {thetaGeom.xTicks.map((xv) => {
                      const px = thetaGeom.mapX(xv);
                      return (
                        <g key={`tx-${xv}`}>
                          <line
                            x1={px}
                            y1={thetaGeom.dims.padT}
                            x2={px}
                            y2={thetaGeom.dims.padT + thetaGeom.plotH}
                            stroke="var(--ch13-grid)"
                          />
                          <text
                            x={px}
                            y={thetaGeom.dims.padT + thetaGeom.plotH + 16}
                            textAnchor="middle"
                            fontSize={thetaGeom.dims.tickFs}
                            fill="var(--text-sub)"
                          >
                            {xv}
                          </text>
                        </g>
                      );
                    })}

                    {thetaGeom.yTicks.map((yv) => {
                      const py = thetaGeom.mapY(yv);
                      return (
                        <g key={`ty-${yv}`}>
                          <line
                            x1={thetaGeom.dims.padL}
                            y1={py}
                            x2={thetaGeom.dims.padL + thetaGeom.plotW}
                            y2={py}
                            stroke={yv === 0 ? 'var(--ch13-axis)' : 'var(--ch13-grid)'}
                            strokeWidth={yv === 0 ? 1.4 : 1}
                          />
                          <text
                            x={thetaGeom.dims.padL - 7}
                            y={py + 4}
                            textAnchor="end"
                            fontSize={thetaGeom.dims.tickFs}
                            fill="var(--text-sub)"
                          >
                            {formatAxisTick(yv)}
                          </text>
                        </g>
                      );
                    })}

                    <g clipPath={`url(#${thetaClipId})`}>
                      <line
                        x1={thetaGeom.mapX(t)}
                        y1={thetaGeom.dims.padT}
                        x2={thetaGeom.mapX(t)}
                        y2={thetaGeom.dims.padT + thetaGeom.plotH}
                        stroke="var(--ch13-amber)"
                        strokeWidth={1.5}
                        strokeDasharray="4 2"
                      />
                      <path
                        d={thetaGeom.linePath}
                        fill="none"
                        stroke="var(--ch13-secondary)"
                        strokeWidth={2.2}
                      />
                      <circle
                        cx={thetaGeom.mapX(t)}
                        cy={thetaGeom.mapY(current.theta)}
                        r={5}
                        fill="var(--ch13-amber)"
                        stroke="var(--bg-main)"
                        strokeWidth={1.6}
                      />
                    </g>

                    <rect
                      x={thetaGeom.dims.padL}
                      y={thetaGeom.dims.padT}
                      width={thetaGeom.plotW}
                      height={thetaGeom.plotH}
                      fill="none"
                      stroke="var(--border)"
                    />
                    <text
                      x={thetaGeom.dims.padL + thetaGeom.plotW * 0.5}
                      y={thetaGeom.dims.H - 6}
                      textAnchor="middle"
                      fontSize={thetaGeom.dims.labelFs}
                      fill="var(--text-sub)"
                    >
                      連続枝 ϑ<tspan dy="3" fontSize={9}>RS</tspan><tspan dy="-3">(t)（rad）</tspan>
                    </text>
                  </svg>
                </div>
              </div>

              {/* 複素平面での回転 ζ(1/2+it) → Z(t) */}
              <div>
                <div ref={rotWrapRef} className="ch13-svg-wrap">
                  <svg
                    className="ch13-svg"
                    viewBox={`0 0 ${rotGeom.dims.W} ${rotGeom.dims.H}`}
                    role="img"
                    aria-label="複素平面上で ζ(1/2 + it) が回転因子 e^{i ϑ_RS(t)} により実軸上の Z(t) へ回転する様子。"
                  >
                    <defs>
                      <clipPath id={rotClipId}>
                        <rect
                          x={rotGeom.dims.padL}
                          y={rotGeom.dims.padT}
                          width={rotGeom.plotW}
                          height={rotGeom.plotH}
                        />
                      </clipPath>
                    </defs>

                    <rect
                      x={rotGeom.dims.padL}
                      y={rotGeom.dims.padT}
                      width={rotGeom.plotW}
                      height={rotGeom.plotH}
                      fill="var(--bg-sub)"
                    />

                    {/* 実軸・虚軸 */}
                    <line
                      x1={rotGeom.dims.padL}
                      y1={rotGeom.cy}
                      x2={rotGeom.dims.padL + rotGeom.plotW}
                      y2={rotGeom.cy}
                      stroke="var(--ch13-axis)"
                      strokeWidth={1.3}
                    />
                    <line
                      x1={rotGeom.cx}
                      y1={rotGeom.dims.padT}
                      x2={rotGeom.cx}
                      y2={rotGeom.dims.padT + rotGeom.plotH}
                      stroke="var(--ch13-axis)"
                      strokeWidth={1.3}
                    />

                    <g clipPath={`url(#${rotClipId})`}>
                      {current.absZeta !== null && current.absZeta > 1e-6 && (
                        <circle
                          cx={rotGeom.cx}
                          cy={rotGeom.cy}
                          r={current.absZeta * rotGeom.scale}
                          fill="none"
                          stroke="var(--ch13-grid)"
                          strokeWidth={1.4}
                          strokeDasharray="4 3"
                        />
                      )}

                      {current.zeta !== null && (
                        <>
                          <line
                            x1={rotGeom.cx}
                            y1={rotGeom.cy}
                            x2={rotGeom.mapX(current.zeta.re)}
                            y2={rotGeom.mapY(current.zeta.im)}
                            stroke="var(--ch13-muted)"
                            strokeWidth={2}
                            strokeDasharray="4 2"
                          />
                          <circle
                            cx={rotGeom.mapX(current.zeta.re)}
                            cy={rotGeom.mapY(current.zeta.im)}
                            r={5}
                            fill="var(--bg-main)"
                            stroke="var(--ch13-muted)"
                            strokeWidth={2.2}
                          />
                        </>
                      )}

                      {current.zValue !== null && (
                        <>
                          <line
                            x1={rotGeom.cx}
                            y1={rotGeom.cy}
                            x2={rotGeom.mapX(current.zValue)}
                            y2={rotGeom.cy}
                            stroke="var(--ch13-primary)"
                            strokeWidth={2.6}
                          />
                          <polygon
                            points={`${rotGeom.mapX(current.zValue)},${rotGeom.cy - 6} ${rotGeom.mapX(current.zValue) + 6},${rotGeom.cy} ${rotGeom.mapX(current.zValue)},${rotGeom.cy + 6} ${rotGeom.mapX(current.zValue) - 6},${rotGeom.cy}`}
                            fill="var(--ch13-primary)"
                            stroke="var(--bg-main)"
                            strokeWidth={1.4}
                          />
                        </>
                      )}
                    </g>

                    <rect
                      x={rotGeom.dims.padL}
                      y={rotGeom.dims.padT}
                      width={rotGeom.plotW}
                      height={rotGeom.plotH}
                      fill="none"
                      stroke="var(--border)"
                    />
                    <text
                      x={rotGeom.dims.padL + rotGeom.plotW * 0.5}
                      y={rotGeom.dims.H - 6}
                      textAnchor="middle"
                      fontSize={rotGeom.dims.labelFs}
                      fill="var(--text-sub)"
                    >
                      ζ(1/2+it)（破線）→ Z(t)（実軸上）
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 下段：操作＋読み取り */}
      <div className="ch13-bottom-grid">
        <div className="ch13-card">
          <h5 className="ch13-card-title">高さ t の操作と近似零点</h5>

          <div className="ch13-control-block">
            <label htmlFor={tSliderId} className="ch13-control-label">
              <span>
                臨界線上の高さ <MathInline tex="t" />
              </span>
              <span className="ch13-mono">
                {matchedZeroIdx !== null
                  ? `γ${toSubscript(matchedZeroIdx + 1)} ≈ ${t.toFixed(6)}`
                  : t.toFixed(2)}
              </span>
            </label>
            <input
              id={tSliderId}
              className="ch13-slider"
              type="range"
              min={HARDY_T_MIN}
              max={HARDY_T_MAX}
              step={HARDY_T_STEP}
              value={sliderDisplayT}
              onChange={(e) =>
                setT(snapValue(Number(e.target.value), HARDY_T_STEP, HARDY_T_MIN, HARDY_T_MAX, 2))
              }
            />
          </div>

          <div className="ch13-control-block">
            <span className="ch13-toolbar-label">
              区間内の近似零点（0 ≤ t ≤ 35 の 5 個）
            </span>
            <div className="ch13-btn-row" role="group" aria-label="最初の5個の近似零点へ移動">
              {ZEROS_UP_TO_35.map((g, idx) => {
                const active = matchedZeroIdx === idx;
                return (
                  <button
                    key={`hz-btn-${idx}`}
                    type="button"
                    className={`ch13-chip-btn is-sm is-zero${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setT(g)}
                  >
                    γ{toSubscript(idx + 1)}
                  </button>
                );
              })}
            </div>
            <p className="ch13-help-note">
              零点ボタンは近似データ値を入力します。丸め誤差と打ち切り誤差があるため、数値評価の{' '}
              <MathInline tex="Z(\gamma_k^{\mathrm{approx}})" /> は厳密な <MathInline tex="0" /> ではなく微小な誤差を含み得ます。
            </p>
          </div>

          <div className="ch13-insight-box is-amber">
            <strong>近似計算・有限個の確認と RH の区別：</strong>
            誤差を考慮して両端で異符号だと確定できれば、中間値の定理で区間内の零点が保証されます。図の近似値は{' '}
            <MathInline tex="(14, 15)" /> にある零点を示唆します。有限区間の符号変化だけでは偶数位の零点を見落とすことがあり、臨界線外の零点の有無や、すべての非自明零点について述べるリーマン予想までは判定できません。
          </div>
        </div>

        <div className="ch13-card">
          <h5 className="ch13-card-title">現在点の数値評価</h5>

          <div className="ch13-subhead">
            <span>
              <MathInline tex="Z(t) = e^{i\vartheta_{\mathrm{RS}}(t)}\zeta(\frac{1}{2} + it)" />
            </span>
            <span className="ch13-kind-tag is-approx">数値近似</span>
          </div>

          <dl className="ch13-readout-list">
            <div className="ch13-readout-row is-highlight">
              <dt className="ch13-readout-key">
                ハーディ関数 <MathInline tex="Z(t)" />
              </dt>
              <dd
                className={`ch13-readout-val ${
                  matchedZeroIdx !== null
                    ? 'is-amber'
                    : current.zValue !== null && current.zValue > 0
                      ? 'is-primary'
                      : 'is-rose'
                }`}
              >
                {current.zValue !== null ? formatSigned(current.zValue, 6) : '—'}
              </dd>
              {matchedZeroIdx !== null && (
                <dd className="ch13-readout-sub">
                  数学的な厳密零点では Z(γ{toSubscript(matchedZeroIdx + 1)}) = 0（表示値は近似入力・数値評価による値）
                </dd>
              )}
            </div>

            <div className="ch13-readout-row">
              <dt className="ch13-readout-key">
                連続位相 <MathInline tex="\vartheta_{\mathrm{RS}}(t)" />
              </dt>
              <dd className="ch13-readout-val is-secondary">
                {formatSigned(current.theta, 6)} rad
              </dd>
              <dd className="ch13-readout-sub">
                正の実軸で実数に正規化した連続な対数ガンマの枝（主値による 2π 跳びなし）
              </dd>
            </div>

            <div className="ch13-readout-row">
              <dt className="ch13-readout-key">
                回転前 <MathInline tex="\zeta(\frac{1}{2} + it)" />
              </dt>
              <dd className="ch13-readout-val">{formatComplexCompact(current.zeta, 5)}</dd>
            </div>

            <div className="ch13-readout-row">
              <dt className="ch13-readout-key">
                絶対値 <MathInline tex="\lvert Z(t)\rvert = \lvert\zeta(\frac{1}{2} + it)\rvert" />
              </dt>
              <dd className="ch13-readout-val">
                {current.absZeta !== null ? current.absZeta.toFixed(6) : '—'}
              </dd>
            </div>

            <div className="ch13-readout-row">
              <dt className="ch13-readout-key">
                虚部の数値残差 <MathInline tex="\lvert\operatorname{Im}(e^{i\vartheta_{\mathrm{RS}}(t)}\zeta(\frac{1}{2} + it))\rvert" />
              </dt>
              <dd className="ch13-readout-val">
                {current.imagResidual !== null ? formatSmallResidual(current.imagResidual) : '—'}
              </dd>
              <dd className="ch13-readout-sub">
                理論上は厳密に 0（虚部のずれの目安であり、Z(t) の誤差上界ではありません）
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="ch13-questions-box">
        <p className="ch13-questions-title">数式と照らし合わせて観察してみよう</p>
        <ol className="ch13-questions-list">
          <li>
            <MathInline tex="t = 0" /> で <MathInline tex="\vartheta_{\mathrm{RS}}(0) = 0" />、
            <MathInline tex="Z(0) = \zeta(\frac{1}{2}) \approx -1.46035 < 0" /> となることを確かめよう。
          </li>
          <li>
            <MathInline tex="t = 14" />（数値近似 <MathInline tex="Z(14) \approx -0.10563" />）と{' '}
            <MathInline tex="t = 15" />（数値近似 <MathInline tex="Z(15) \approx +0.71994" />）を切り替えて比べよう。2つの近似値は異符号だ。両端の誤差がそれぞれ{' '}
            <MathInline tex="0.01" /> 未満だと保証されたら、区間 <MathInline tex="(14, 15)" /> について何が言えるだろうか。
          </li>
          <li>
            「連続位相 <MathInline tex="\vartheta_{\mathrm{RS}}" /> と回転」タブへ切り替え、<MathInline tex="\vartheta_{\mathrm{RS}}(t)" /> が{' '}
            <MathInline tex="2\pi" /> の不連続な跳びなしに滑らかに変化し、<MathInline tex="\zeta(\frac{1}{2} + it)" /> を同じ半径のまま実軸上へ回している様子を観察しよう。
          </li>
        </ol>
      </div>

      <p className="ch13-disclaimer">
        ※ <MathInline tex="\zeta(\frac{1}{2} + it)" /> はオイラー＝マクローリンの和公式（打ち切り{' '}
        <MathInline tex="N = 40" />・補正 8 項）、<MathInline tex="\vartheta_{\mathrm{RS}}(t)" /> は漸化式シフト（12 回）とスターリング展開（6 項）による倍精度浮動小数点近似です。虚部のずれは{' '}
        <MathInline tex="Z(t)" /> の誤差上界ではなく、表示した近似値だけでは符号は保証されません。
      </p>
    </section>
  );
}
