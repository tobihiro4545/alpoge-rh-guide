import { useId, useMemo } from 'react';
import { MathInline } from './Math';
import { PartThreeFigure } from './PartThreePlot';
import './QuadraticLatticeFigure.css';

/* ============================================================================
 * 定数・型定義（検証用純関数の入出力型）
 * ============================================================================ */

export const QUADRATIC_LATTICE_EXTENT = 2.8;
export const QUADRATIC_DISCRIMINANTS = [-1, -3, -5] as const;
export type QuadraticD = (typeof QUADRATIC_DISCRIMINANTS)[number];

export interface ComplexPoint {
  readonly re: number;
  readonly im: number;
}

export interface QuadraticRingSpec {
  readonly D: QuadraticD;
  readonly discriminant: number;
  readonly ringTex: string;
  readonly omegaTex: string;
  readonly omegaPlain: string;
  readonly omega: ComplexPoint;
  readonly hasHalfIntegerRows: boolean;
}

export interface QuadraticLatticePoint {
  readonly a: number;
  readonly b: number;
  readonly re: number;
  readonly im: number;
  readonly norm: number;
  readonly rowParity: 'even' | 'odd';
  readonly isOrigin: boolean;
  readonly isBasisOne: boolean;
  readonly isBasisOmega: boolean;
  readonly isNorm6Circle: boolean;
  readonly isNorm6Primary: boolean;
}

export interface QuadraticNormCircle {
  readonly norm: number;
  readonly radius: number;
  readonly latticePointCount: number;
  readonly style: 'dashed' | 'dotted' | 'solid';
  readonly labelText: string;
  readonly labelPos: ComplexPoint;
}

export interface QuadraticLatticePanelData {
  readonly spec: QuadraticRingSpec;
  readonly extent: number;
  readonly points: readonly QuadraticLatticePoint[];
  readonly parallelogram: readonly [ComplexPoint, ComplexPoint, ComplexPoint, ComplexPoint];
  readonly horizontalRows: readonly { readonly b: number; readonly im: number; readonly rowParity: 'even' | 'odd' }[];
  readonly normCircles: readonly QuadraticNormCircle[];
}

/* ============================================================================
 * 純関数：虚2次体の整基底・格子点・ノルム円の厳密計算
 * ============================================================================ */

/** 無平方負整数 D ∈ {-1, -3, -5} に対する虚2次体 Q(√D) の整数環仕様を返す */
export function getQuadraticRingSpec(D: QuadraticD): QuadraticRingSpec {
  if (D === -1) {
    return {
      D,
      discriminant: -4,
      ringTex: '\\mathbb{Z}[i]',
      omegaTex: 'i',
      omegaPlain: 'i',
      omega: { re: 0, im: 1 },
      hasHalfIntegerRows: false
    };
  }
  if (D === -3) {
    return {
      D,
      discriminant: -3,
      ringTex: '\\mathbb{Z}[\\omega]',
      omegaTex: '\\tfrac{1+i\\sqrt{3}}{2}',
      omegaPlain: '(1+i√3)/2',
      omega: { re: 0.5, im: Math.sqrt(3) / 2 },
      hasHalfIntegerRows: true
    };
  }
  return {
    D,
    discriminant: -20,
    ringTex: '\\mathbb{Z}[\\sqrt{-5}]',
    omegaTex: 'i\\sqrt{5}',
    omegaPlain: 'i√5',
    omega: { re: 0, im: Math.sqrt(5) },
    hasHalfIntegerRows: false
  };
}

/** 整数係数 (a, b) に対する元 z = a + bω の厳密整数ノルム N(z) を返す */
export function computeQuadraticElementNorm(D: QuadraticD, a: number, b: number): number {
  if (D === -1) return a * a + b * b;
  if (D === -3) return a * a + a * b + b * b;
  return a * a + 5 * b * b;
}

/**
 * 表示範囲 [-extent, extent] × [-extent, extent] 内に収まる O_K = Z ⊕ Zω の全格子点を
 * 整数組 (a, b) の有限探索で生成する（図外の点は座標生成段階で除外）。
 * extent = 2.8 のとき D=-1 で 25 点、D=-3 で 39 点、D=-5 で 15 点となる。
 */
export function computeQuadraticLatticePoints(
  D: QuadraticD,
  extent: number = QUADRATIC_LATTICE_EXTENT
): readonly QuadraticLatticePoint[] {
  const spec = getQuadraticRingSpec(D);
  const safeExtent = Number.isFinite(extent) && extent > 0 ? extent : QUADRATIC_LATTICE_EXTENT;
  const eps = 1e-9;
  const maxB = Math.floor((safeExtent + eps) / spec.omega.im);
  const points: QuadraticLatticePoint[] = [];

  for (let b = -maxB; b <= maxB; b += 1) {
    const im = b * spec.omega.im;
    if (Math.abs(im) > safeExtent + eps) continue;

    const shiftRe = b * spec.omega.re;
    const minA = Math.ceil(-safeExtent - shiftRe - eps);
    const maxA = Math.floor(safeExtent - shiftRe + eps);

    for (let a = minA; a <= maxA; a += 1) {
      const re = a + shiftRe;
      if (Math.abs(re) > safeExtent + eps) continue;
      const norm = computeQuadraticElementNorm(D, a, b);
      const isNorm6Circle = D === -5 && norm === 6;
      const isNorm6Primary = D === -5 && a === 1 && (b === 1 || b === -1);
      points.push({
        a,
        b,
        re,
        im,
        norm,
        rowParity: Math.abs(b) % 2 === 0 ? 'even' : 'odd',
        isOrigin: a === 0 && b === 0,
        isBasisOne: a === 1 && b === 0,
        isBasisOmega: a === 0 && b === 1,
        isNorm6Circle,
        isNorm6Primary
      });
    }
  }

  return points;
}

/** 小図 1 枚分の格子点・基本平行四辺形・補助行・ノルム円データをまとめて算出 */
export function computeQuadraticLatticePanelData(
  D: QuadraticD,
  extent: number = QUADRATIC_LATTICE_EXTENT
): QuadraticLatticePanelData {
  const spec = getQuadraticRingSpec(D);
  const safeExtent = Number.isFinite(extent) && extent > 0 ? extent : QUADRATIC_LATTICE_EXTENT;
  const points = computeQuadraticLatticePoints(D, safeExtent);
  const parallelogram: readonly [ComplexPoint, ComplexPoint, ComplexPoint, ComplexPoint] = [
    { re: 0, im: 0 },
    { re: 1, im: 0 },
    { re: 1 + spec.omega.re, im: spec.omega.im },
    { re: spec.omega.re, im: spec.omega.im }
  ];

  const rowMap = new Map<number, { readonly b: number; readonly im: number; readonly rowParity: 'even' | 'odd' }>();
  for (const pt of points) {
    if (!rowMap.has(pt.b)) {
      rowMap.set(pt.b, { b: pt.b, im: pt.im, rowParity: pt.rowParity });
    }
  }
  const horizontalRows = Array.from(rowMap.values()).sort((x, y) => x.b - y.b);

  const normCircles: QuadraticNormCircle[] = [];
  if (D === -5) {
    const defs: readonly { readonly norm: number; readonly style: 'dashed' | 'dotted' | 'solid'; readonly labelPos: ComplexPoint }[] = [
      { norm: 2, style: 'dashed', labelPos: { re: -0.96, im: -0.82 } },
      { norm: 3, style: 'dotted', labelPos: { re: 1.24, im: -1.32 } },
      { norm: 6, style: 'solid', labelPos: { re: -1.96, im: -1.56 } }
    ];
    for (const def of defs) {
      const radius = Math.sqrt(def.norm);
      if (radius <= safeExtent + 1e-9) {
        const count = points.filter((pt) => pt.norm === def.norm).length;
        normCircles.push({
          norm: def.norm,
          radius,
          latticePointCount: count,
          style: def.style,
          labelText: `N=${def.norm}`,
          labelPos: def.labelPos
        });
      }
    }
  }

  return {
    spec,
    extent: safeExtent,
    points,
    parallelogram,
    horizontalRows,
    normCircles
  };
}

/* ============================================================================
 * 静止 SVG 座標系・矢印・小図パネル
 * ============================================================================ */

const SVG_W = 280;
const SVG_H = 280;
const PAD_L = 34;
const PAD_R = 16;
const PAD_T = 20;
const PAD_B = 30;
const PLOT_SIZE = 230; // SVG_W - PAD_L - PAD_R = SVG_H - PAD_T - PAD_B = 230（厳密な 1:1 等縮尺）
const ORIGIN_X = PAD_L + PLOT_SIZE / 2;
const ORIGIN_Y = PAD_T + PLOT_SIZE / 2;
const AXIS_TICKS = [-2, -1, 1, 2] as const;

function buildArrowHead(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  tipBack = 4.6,
  headLen = 7.2,
  halfWidth = 3.4
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return '';
  const ux = dx / len;
  const uy = dy / len;
  const tx = x2 - ux * tipBack;
  const ty = y2 - uy * tipBack;
  const bx = tx - ux * headLen;
  const by = ty - uy * headLen;
  return `${tx.toFixed(2)},${ty.toFixed(2)} ${(bx - uy * halfWidth).toFixed(2)},${(by + ux * halfWidth).toFixed(2)} ${(bx + uy * halfWidth).toFixed(2)},${(by - ux * halfWidth).toFixed(2)}`;
}

function formatImagTick(v: number): string {
  if (v === 1) return 'i';
  if (v === -1) return '−i';
  return v < 0 ? `−${Math.abs(v)}i` : `${v}i`;
}

function formatRealTick(v: number): string {
  return v < 0 ? `−${Math.abs(v)}` : String(v);
}

function QuadraticLatticePanel({ data }: { readonly data: QuadraticLatticePanelData }) {
  const clipId = `${useId()}-ql-clip`;
  const pxPerUnit = PLOT_SIZE / (2 * data.extent);
  const mapX = (re: number) => ORIGIN_X + re * pxPerUnit;
  const mapY = (im: number) => ORIGIN_Y - im * pxPerUnit;

  const polyPoints = data.parallelogram
    .map((p) => `${mapX(p.re).toFixed(2)},${mapY(p.im).toFixed(2)}`)
    .join(' ');

  const x1 = mapX(1);
  const y1 = mapY(0);
  const xW = mapX(data.spec.omega.re);
  const yW = mapY(data.spec.omega.im);
  const headOne = buildArrowHead(ORIGIN_X, ORIGIN_Y, x1, y1);
  const headOmega = buildArrowHead(ORIGIN_X, ORIGIN_Y, xW, yW);

  const omegaLabelPos =
    data.spec.D === -1
      ? { x: mapX(-0.34), y: mapY(1.04), anchor: 'end' as const, text: 'ω=i' }
      : data.spec.D === -3
        ? { x: mapX(0.56), y: mapY(1.22), anchor: 'middle' as const, text: 'ω' }
        : { x: mapX(-0.32), y: mapY(1.98), anchor: 'end' as const, text: 'ω' };

  const panelAria =
    data.spec.D === -1
      ? 'D = −1 の虚2次体の整数環 Z[i] の正方格子（表示範囲 ±2.8、25点）'
      : data.spec.D === -3
        ? 'D = −3 の虚2次体の整数環 Z[ω] の正三角格子（偶数行と半整数奇数行が交互にずれる、表示範囲 ±2.8、39点）'
        : 'D = −5 の虚2次体の整数環 Z[√−5] の長方形格子とノルム 2, 3, 6 の円（表示範囲 ±2.8、15点）';

  return (
    <div className="ql-panel">
      <div className="ql-panel-head">
        <div className="ql-panel-title-row">
          <h5 className="ql-panel-title">
            <MathInline tex={`D=${data.spec.D}`} />
          </h5>
          <span className="ql-panel-disc">
            <MathInline tex={`\\Delta=${data.spec.discriminant}`} />
          </span>
        </div>
        <div className="ql-panel-basis">
          <MathInline tex={`\\mathcal{O}_K=${data.spec.ringTex}`} />
          <MathInline tex={`\\omega=${data.spec.omegaTex}`} />
        </div>
      </div>

      <div className="p3-svg-wrap">
        <svg
          className="p3-svg"
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          role="img"
          aria-label={panelAria}
        >
          <defs>
            <clipPath id={clipId}>
              <rect x={PAD_L} y={PAD_T} width={PLOT_SIZE} height={PLOT_SIZE} />
            </clipPath>
          </defs>

          {/* プロット背景 */}
          <rect x={PAD_L} y={PAD_T} width={PLOT_SIZE} height={PLOT_SIZE} fill="var(--bg-sub)" />

          {/* 整数グリッドと枠外目盛り（Re, Im 共通 1:1 等縮尺） */}
          {AXIS_TICKS.map((tv) => {
            const px = mapX(tv);
            const py = mapY(tv);
            return (
              <g key={`tk-${tv}`}>
                <line
                  x1={px}
                  y1={PAD_T}
                  x2={px}
                  y2={PAD_T + PLOT_SIZE}
                  stroke="var(--p3-grid)"
                  strokeWidth={0.9}
                />
                <line
                  x1={PAD_L}
                  y1={py}
                  x2={PAD_L + PLOT_SIZE}
                  y2={py}
                  stroke="var(--p3-grid)"
                  strokeWidth={0.9}
                />
                <text
                  x={px}
                  y={PAD_T + PLOT_SIZE + 13}
                  textAnchor="middle"
                  fontSize={9.6}
                  fill="var(--text-sub)"
                >
                  {formatRealTick(tv)}
                </text>
                <text
                  x={PAD_L - 5}
                  y={py + 3.2}
                  textAnchor="end"
                  fontSize={9.6}
                  fill="var(--text-sub)"
                >
                  {formatImagTick(tv)}
                </text>
              </g>
            );
          })}

          {/* 座標軸（Re 軸・Im 軸） */}
          <line
            x1={PAD_L}
            y1={ORIGIN_Y}
            x2={PAD_L + PLOT_SIZE}
            y2={ORIGIN_Y}
            stroke="var(--p3-axis)"
            strokeWidth={1.25}
          />
          <line
            x1={ORIGIN_X}
            y1={PAD_T}
            x2={ORIGIN_X}
            y2={PAD_T + PLOT_SIZE}
            stroke="var(--p3-axis)"
            strokeWidth={1.25}
          />

          <g clipPath={`url(#${clipId})`}>
            {/* D = -3：偶数行（整数実部）と奇数行（半整数実部）の水平補助線・1/2 ずれガイド */}
            {data.spec.hasHalfIntegerRows ? (
              <g>
                {data.horizontalRows.map((row) => {
                  if (row.b === 0) return null;
                  const py = mapY(row.im);
                  const isOdd = row.rowParity === 'odd';
                  return (
                    <line
                      key={`row-${row.b}`}
                      x1={PAD_L}
                      y1={py}
                      x2={PAD_L + PLOT_SIZE}
                      y2={py}
                      stroke={isOdd ? 'var(--p3-amber)' : 'var(--p3-primary)'}
                      strokeWidth={isOdd ? 0.95 : 0.75}
                      strokeDasharray={isOdd ? '3.5 3' : undefined}
                      opacity={isOdd ? 0.42 : 0.28}
                    />
                  );
                })}
                <line
                  x1={mapX(0.5)}
                  y1={ORIGIN_Y}
                  x2={mapX(0.5)}
                  y2={yW}
                  stroke="var(--p3-amber)"
                  strokeWidth={1}
                  strokeDasharray="2.5 2.5"
                  opacity={0.72}
                />
              </g>
            ) : null}

            {/* 基本平行四辺形（0, 1, 1+ω, ω） */}
            <polygon
              points={polyPoints}
              fill="var(--p3-primary-soft)"
              stroke="var(--p3-primary)"
              strokeWidth={1.1}
              strokeDasharray="3 2.5"
            />

            {/* D = -5：ノルム 2, 3（格子点なし）およびノルム 6（1 ± i√5）の円 */}
            {data.normCircles.map((circle) => {
              const rPx = circle.radius * pxPerUnit;
              const stroke =
                circle.norm === 6
                  ? 'var(--p3-rose)'
                  : circle.norm === 3
                    ? 'var(--p3-amber)'
                    : 'var(--p3-secondary)';
              const dash =
                circle.style === 'dashed'
                  ? '5 3'
                  : circle.style === 'dotted'
                    ? '2.4 2.6'
                    : undefined;
              return (
                <g key={`nc-${circle.norm}`}>
                  <circle
                    cx={ORIGIN_X}
                    cy={ORIGIN_Y}
                    r={rPx}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={circle.norm === 6 ? 1.6 : 1.35}
                    strokeDasharray={dash}
                    opacity={circle.norm === 6 ? 0.92 : 0.88}
                  />
                  <text
                    x={mapX(circle.labelPos.re)}
                    y={mapY(circle.labelPos.im)}
                    textAnchor="middle"
                    fontSize={9.2}
                    fontWeight={700}
                    fill={stroke}
                    className="ql-svg-label p3-svg-math"
                  >
                    {circle.labelText}
                  </text>
                </g>
              );
            })}

            {/* 基底ベクトル 1 と ω */}
            <line
              x1={ORIGIN_X}
              y1={ORIGIN_Y}
              x2={x1}
              y2={y1}
              stroke="var(--p3-primary)"
              strokeWidth={2.1}
              strokeLinecap="round"
            />
            {headOne ? <polygon points={headOne} fill="var(--p3-primary)" /> : null}
            <line
              x1={ORIGIN_X}
              y1={ORIGIN_Y}
              x2={xW}
              y2={yW}
              stroke="var(--p3-secondary)"
              strokeWidth={2.1}
              strokeLinecap="round"
            />
            {headOmega ? <polygon points={headOmega} fill="var(--p3-secondary)" /> : null}

            {/* 格子点（表示範囲内の点のみ） */}
            {data.points.map((pt) => {
              const px = mapX(pt.re);
              const py = mapY(pt.im);
              if (pt.isOrigin) {
                return (
                  <circle
                    key={`pt-${pt.a}-${pt.b}`}
                    cx={px}
                    cy={py}
                    r={3.5}
                    fill="var(--bg-main)"
                    stroke="var(--text-main)"
                    strokeWidth={1.6}
                  />
                );
              }
              if (pt.isNorm6Primary) {
                return (
                  <g key={`pt-${pt.a}-${pt.b}`}>
                    <circle
                      cx={px}
                      cy={py}
                      r={7.2}
                      fill="none"
                      stroke="var(--p3-rose)"
                      strokeWidth={1.55}
                    />
                    <circle
                      cx={px}
                      cy={py}
                      r={4.2}
                      fill="var(--p3-rose)"
                      stroke="var(--bg-main)"
                      strokeWidth={1.25}
                    />
                  </g>
                );
              }
              if (pt.isNorm6Circle) {
                return (
                  <g key={`pt-${pt.a}-${pt.b}`}>
                    <circle
                      cx={px}
                      cy={py}
                      r={5.4}
                      fill="none"
                      stroke="var(--p3-rose)"
                      strokeWidth={1.15}
                      strokeDasharray="2 1.8"
                      opacity={0.78}
                    />
                    <circle
                      cx={px}
                      cy={py}
                      r={3.1}
                      fill="var(--p3-primary)"
                      stroke="var(--bg-main)"
                      strokeWidth={1.1}
                    />
                  </g>
                );
              }
              if (data.spec.hasHalfIntegerRows && pt.rowParity === 'odd') {
                const r = pt.isBasisOmega ? 4.4 : 3.5;
                const color = pt.isBasisOmega ? 'var(--p3-secondary)' : 'var(--p3-amber)';
                return (
                  <polygon
                    key={`pt-${pt.a}-${pt.b}`}
                    points={`${px},${py - r} ${px + r},${py} ${px},${py + r} ${px - r},${py}`}
                    fill={color}
                    stroke="var(--bg-main)"
                    strokeWidth={1.15}
                  />
                );
              }
              const fill = pt.isBasisOmega ? 'var(--p3-secondary)' : 'var(--p3-primary)';
              const r = pt.isBasisOne || pt.isBasisOmega ? 3.8 : 3.1;
              return (
                <circle
                  key={`pt-${pt.a}-${pt.b}`}
                  cx={px}
                  cy={py}
                  r={r}
                  fill={fill}
                  stroke="var(--bg-main)"
                  strokeWidth={1.1}
                />
              );
            })}

            {/* 原点・基底ベクトルラベル */}
            <text
              x={mapX(-0.22)}
              y={mapY(-0.34)}
              textAnchor="end"
              fontSize={9.6}
              fontWeight={700}
              fill="var(--text-sub)"
              className="ql-svg-label"
            >
              0
            </text>
            <text
              x={mapX(1.02)}
              y={mapY(-0.34)}
              textAnchor="middle"
              fontSize={10}
              fontWeight={700}
              fill="var(--p3-primary)"
              className="ql-svg-label p3-svg-math"
            >
              1
            </text>
            <text
              x={omegaLabelPos.x}
              y={omegaLabelPos.y}
              textAnchor={omegaLabelPos.anchor}
              fontSize={10}
              fontWeight={700}
              fill="var(--p3-secondary)"
              className="ql-svg-label p3-svg-math"
            >
              {omegaLabelPos.text}
            </text>

            {/* D = -5：ノルム 6 の主強調点 1 ± i√5 の座標ラベル（目盛りと重ならない位置） */}
            {data.spec.D === -5 ? (
              <g>
                <text
                  x={mapX(1.08)}
                  y={mapY(2.53)}
                  textAnchor="middle"
                  fontSize={9.3}
                  fontWeight={700}
                  fill="var(--p3-rose)"
                  className="ql-svg-label p3-svg-math"
                >
                  1+i√5
                </text>
                <text
                  x={mapX(1.08)}
                  y={mapY(-2.68)}
                  textAnchor="middle"
                  fontSize={9.3}
                  fontWeight={700}
                  fill="var(--p3-rose)"
                  className="ql-svg-label p3-svg-math"
                >
                  1−i√5
                </text>
              </g>
            ) : null}
          </g>

          {/* プロット外枠と軸名 */}
          <rect
            x={PAD_L}
            y={PAD_T}
            width={PLOT_SIZE}
            height={PLOT_SIZE}
            fill="none"
            stroke="var(--border)"
            strokeWidth={1}
          />
          <text
            x={ORIGIN_X}
            y={SVG_H - 4}
            textAnchor="middle"
            fontSize={10}
            fill="var(--text-sub)"
            className="p3-svg-math"
          >
            Re
          </text>
          <text
            x={PAD_L + 4}
            y={PAD_T - 5}
            textAnchor="start"
            fontSize={10}
            fill="var(--text-sub)"
            className="p3-svg-math"
          >
            Im
          </text>
        </svg>
      </div>
    </div>
  );
}

/* ============================================================================
 * メイン静止図コンポーネント：fig-42-01（虚2次体の整数環を格子で見る）
 * ============================================================================ */

export function QuadraticLatticeFigure() {
  const panels = useMemo(
    () => QUADRATIC_DISCRIMINANTS.map((D) => computeQuadraticLatticePanelData(D, QUADRATIC_LATTICE_EXTENT)),
    []
  );

  return (
    <PartThreeFigure
      ariaLabel="静止図 42.1 虚2次体の整数環を格子で見る"
      title={<>静止図 42.1　虚2次体の整数環を格子で見る（<MathInline tex="D=-1,-3,-5" />）</>}
      subtitle={
        <>
          虚2次体 <MathInline tex="K=\mathbb{Q}(\sqrt{D})" /> の整数環{' '}
          <MathInline tex="\mathcal{O}_K=\mathbb{Z}\oplus\mathbb{Z}\omega" /> を、同一の単位長・等縮尺の複素平面（表示範囲{' '}
          <MathInline tex="[-2.8,2.8]^2" />）で並べた静止図です。
        </>
      }
      disclaimer={
        <>
          注記：本図は <MathInline tex="D=-1,-3,-5" /> の有限範囲を座標計算で描いた視覚補助であり、数学的証明の代わりにはなりません。整基底 <MathInline tex="(1,\omega)" /> の導出は本文 §42.2 を、<MathInline tex="D=-5" /> でノルム <MathInline tex="2,3" /> の元がないことから{' '}
          <MathInline tex="6=2\cdot 3=(1+\sqrt{-5})(1-\sqrt{-5})" /> の両分解が実際に異なる既約分解となる証明は本文 §42.3 を参照してください。
        </>
      }
    >
      <div className="ql-grid">
        {panels.map((panel) => (
          <QuadraticLatticePanel key={panel.spec.D} data={panel} />
        ))}
      </div>

      {/* パネル外の短い凡例 */}
      <div className="ql-legend-box" aria-label="凡例">
        <span className="ql-legend-item">
          <svg className="ql-swatch-svg" viewBox="0 0 16 14" aria-hidden="true">
            <polygon points="2,11 10,11 14,3 6,3" fill="var(--p3-primary-soft)" stroke="var(--p3-primary)" strokeWidth="1.2" strokeDasharray="2.5 2" />
          </svg>
          <span>基底 <MathInline tex="1,\omega" /> と基本平行四辺形</span>
        </span>
        <span className="ql-legend-item">
          <svg className="ql-swatch-svg" viewBox="0 0 16 14" aria-hidden="true">
            <circle cx="8" cy="7" r="3.6" fill="var(--p3-primary)" />
          </svg>
          <span>格子点（<MathInline tex="D=-3" /> は整数行）</span>
        </span>
        <span className="ql-legend-item">
          <svg className="ql-swatch-svg" viewBox="0 0 16 14" aria-hidden="true">
            <polygon points="8,2.6 12.4,7 8,11.4 3.6,7" fill="var(--p3-amber)" />
          </svg>
          <span><MathInline tex="D=-3" /> の半整数行（<MathInline tex="\frac{1}{2}" /> ずれ）</span>
        </span>
        <span className="ql-legend-item">
          <svg className="ql-swatch-svg" viewBox="0 0 16 14" aria-hidden="true">
            <line x1="1" y1="5" x2="15" y2="5" stroke="var(--p3-secondary)" strokeWidth="1.8" strokeDasharray="4 2.5" />
            <line x1="1" y1="10" x2="15" y2="10" stroke="var(--p3-amber)" strokeWidth="1.8" strokeDasharray="2 2.2" />
          </svg>
          <span><MathInline tex="D=-5" /> のノルム <MathInline tex="2,3" /> の円（格子点なし）</span>
        </span>
        <span className="ql-legend-item">
          <svg className="ql-swatch-svg" viewBox="0 0 16 14" aria-hidden="true">
            <circle cx="8" cy="7" r="5.3" fill="none" stroke="var(--p3-rose)" strokeWidth="1.4" />
            <circle cx="8" cy="7" r="2.7" fill="var(--p3-rose)" />
          </svg>
          <span><MathInline tex="D=-5" /> のノルム <MathInline tex="6" /> の円と <MathInline tex="1\pm i\sqrt{5}" /></span>
        </span>
      </div>
    </PartThreeFigure>
  );
}
