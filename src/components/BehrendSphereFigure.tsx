import { useId } from 'react';
import { MathInline } from './Math';
import { PartThreeFigure } from './PartThreePlot';
import './BehrendSphereFigure.css';

/* ============================================================================
 * 定数・厳密幾何計算（正方形 1:1 等縮尺・整数格子座標）
 * ============================================================================ */

export interface LatticePoint {
  readonly x1: number;
  readonly x2: number;
}

export interface SvgPoint {
  readonly x: number;
  readonly y: number;
}

export const BEHREND_SPHERE_RADIUS = 5;
export const BEHREND_SPHERE_RADIUS_SQ = 25;

export const BEHREND_SPHERE_POINTS = {
  O: { x1: 0, x2: 0 } as LatticePoint,
  U: { x1: 3, x2: 4 } as LatticePoint,
  W: { x1: -3, x2: 4 } as LatticePoint,
  V: { x1: 0, x2: 4 } as LatticePoint
} as const;

/** 円周 x₁² + x₂² = 25 上の全 12 個の整数格子点 */
export const BEHREND_CIRCLE_LATTICE_POINTS: readonly LatticePoint[] = [
  { x1: 5, x2: 0 },
  { x1: 4, x2: 3 },
  { x1: 3, x2: 4 },
  { x1: 0, x2: 5 },
  { x1: -3, x2: 4 },
  { x1: -4, x2: 3 },
  { x1: -5, x2: 0 },
  { x1: -4, x2: -3 },
  { x1: -3, x2: -4 },
  { x1: 0, x2: -5 },
  { x1: 3, x2: -4 },
  { x1: 4, x2: -3 }
] as const;

const COORD_MIN = -6.2;
const COORD_MAX = 6.2;
const PX_PER_UNIT = 25; // x₁・x₂ 共通の厳密 1:1 縮尺
const PLOT_SIZE = (COORD_MAX - COORD_MIN) * PX_PER_UNIT; // 310

const PAD_L = 40;
const PAD_R = 30;
const PAD_T = 30;
const SVG_SIZE = PAD_L + PLOT_SIZE + PAD_R; // 380（厳密正方形 380×380；下余白も 40）

const PLOT_LEFT = PAD_L; // 40
const PLOT_RIGHT = PAD_L + PLOT_SIZE; // 350
const PLOT_TOP = PAD_T; // 30
const PLOT_BOTTOM = PAD_T + PLOT_SIZE; // 340

const ORIGIN_X = PLOT_LEFT + (0 - COORD_MIN) * PX_PER_UNIT; // 195
const ORIGIN_Y = PLOT_TOP + (COORD_MAX - 0) * PX_PER_UNIT; // 185
const CIRCLE_R_PX = BEHREND_SPHERE_RADIUS * PX_PER_UNIT; // 125

export function mapSphereToSvg(x1: number, x2: number): SvgPoint {
  return {
    x: ORIGIN_X + x1 * PX_PER_UNIT,
    y: ORIGIN_Y - x2 * PX_PER_UNIT
  };
}

function fmt(n: number): string {
  return n.toFixed(2);
}

function formatSignedInt(n: number): string {
  return n < 0 ? `−${Math.abs(n)}` : String(n);
}

/** 先端が (cx, cy) に一致する塗りつぶし矢じりポリゴン */
function buildAxisArrow(cx: number, cy: number, dx: number, dy: number): string {
  const len = Math.hypot(dx, dy);
  if (len < 1e-9) return '';
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;

  const wingBack = 7.2;
  const halfWidth = 3.2;
  const notchBack = 5.2;

  const leftX = cx - ux * wingBack + nx * halfWidth;
  const leftY = cy - uy * wingBack + ny * halfWidth;
  const notchX = cx - ux * notchBack;
  const notchY = cy - uy * notchBack;
  const rightX = cx - ux * wingBack - nx * halfWidth;
  const rightY = cy - uy * wingBack - ny * halfWidth;

  return `${fmt(cx)},${fmt(cy)} ${fmt(leftX)},${fmt(leftY)} ${fmt(notchX)},${fmt(notchY)} ${fmt(rightX)},${fmt(rightY)}`;
}

/* ============================================================================
 * 事前計算座標（完全静止図のためモジュール定数として厳密計算）
 * ============================================================================ */

const PT_O = mapSphereToSvg(BEHREND_SPHERE_POINTS.O.x1, BEHREND_SPHERE_POINTS.O.x2); // (195, 185)
const PT_U = mapSphereToSvg(BEHREND_SPHERE_POINTS.U.x1, BEHREND_SPHERE_POINTS.U.x2); // (270, 85)
const PT_W = mapSphereToSvg(BEHREND_SPHERE_POINTS.W.x1, BEHREND_SPHERE_POINTS.W.x2); // (120, 85)
const PT_V = mapSphereToSvg(BEHREND_SPHERE_POINTS.V.x1, BEHREND_SPHERE_POINTS.V.x2); // (195, 85)

/** U, W 以外の円周上格子点 10 個（U, W と合わせて全 12 点） */
const OTHER_CIRCLE_POINTS = BEHREND_CIRCLE_LATTICE_POINTS.filter(
  (pt) =>
    !(pt.x1 === BEHREND_SPHERE_POINTS.U.x1 && pt.x2 === BEHREND_SPHERE_POINTS.U.x2) &&
    !(pt.x1 === BEHREND_SPHERE_POINTS.W.x1 && pt.x2 === BEHREND_SPHERE_POINTS.W.x2)
).map((pt) => ({
  ...pt,
  svg: mapSphereToSvg(pt.x1, pt.x2)
}));

const GRID_VALUES = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6] as const;
const AXIS_TICKS = [-6, -4, -2, 0, 2, 4, 6] as const;

const X1_AXIS_HEAD = buildAxisArrow(PLOT_RIGHT, ORIGIN_Y, 1, 0);
const X2_AXIS_HEAD = buildAxisArrow(ORIGIN_X, PLOT_TOP, 0, -1);

// 弦 UW と垂線 OV の直交を示す小直角記号（V の右下 10×10 px）
const RIGHT_ANGLE_SIZE = 10;
const RIGHT_ANGLE_FILL = [
  `M ${fmt(PT_V.x)},${fmt(PT_V.y)}`,
  `L ${fmt(PT_V.x + RIGHT_ANGLE_SIZE)},${fmt(PT_V.y)}`,
  `L ${fmt(PT_V.x + RIGHT_ANGLE_SIZE)},${fmt(PT_V.y + RIGHT_ANGLE_SIZE)}`,
  `L ${fmt(PT_V.x)},${fmt(PT_V.y + RIGHT_ANGLE_SIZE)}`,
  'Z'
].join(' ');
const RIGHT_ANGLE_STROKE = [
  `M ${fmt(PT_V.x)},${fmt(PT_V.y + RIGHT_ANGLE_SIZE)}`,
  `L ${fmt(PT_V.x + RIGHT_ANGLE_SIZE)},${fmt(PT_V.y + RIGHT_ANGLE_SIZE)}`,
  `L ${fmt(PT_V.x + RIGHT_ANGLE_SIZE)},${fmt(PT_V.y)}`
].join(' ');

/* ============================================================================
 * メイン静止図コンポーネント：fig-52-01（球面の狭義凸性と弦の内分点）
 * ============================================================================ */

export function BehrendSphereFigure() {
  const uid = useId();
  const clipId = `${uid}-bs-clip`;

  const svgAriaLabel =
    '直交座標系 x1, x2 の等縮尺正方形プロット。原点 O=(0,0) を中心とする半径 5 の円周 x1の2乗+x2の2乗=25 を実線で、' +
    '内部の開円板 x1の2乗+x2の2乗<25 を淡い塗りつぶしで示し、円周上の12個の整数格子点すべてを配置している。' +
    '円周上の相異なる2点 U=(3,4) と W=(−3,4) を太い実線の弦 UW で結び、その中点 V=(0,4) を別色で強調している。' +
    '破線の半径 OU と OW の長さはともに 5、短破線の垂線 OV の長さは 4 で弦 UW と点 V で直交し、' +
    '弦の両端を除くどの点も開円板に入る。';

  return (
    <PartThreeFigure
      ariaLabel="静止図 52.1 球面の狭義凸性と弦の内分点"
      title="静止図 52.1　球面の狭義凸性と弦の内分点"
      subtitle={
        <>
          円周 <MathInline tex="x_1^2+x_2^2=25" /> 上の2点 <MathInline tex="U,W" /> を結ぶと、弦の両端を除くどの点も開円板に入ります。
        </>
      }
      disclaimer="一般の場合は補題 52.1 で証明します。"
    >
      <div className="bs-panel">
        <div className="bs-svg-stage">
          <svg
            className="p3-svg bs-svg"
            viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={svgAriaLabel}
          >
            <defs>
              <clipPath id={clipId}>
                <rect x={PLOT_LEFT} y={PLOT_TOP} width={PLOT_SIZE} height={PLOT_SIZE} />
              </clipPath>
            </defs>

            {/* プロット背景 */}
            <rect
              x={PLOT_LEFT}
              y={PLOT_TOP}
              width={PLOT_SIZE}
              height={PLOT_SIZE}
              fill="var(--bg-sub)"
            />

            {/* クリップ領域内の幾何要素 */}
            <g clipPath={`url(#${clipId})`}>
              {/* 間隔 1 の薄い補助格子線（[-6, 6] × [-6, 6]） */}
              {GRID_VALUES.map((v) => {
                if (v === 0) return null;
                const px = mapSphereToSvg(v, 0).x;
                const py = mapSphereToSvg(0, v).y;
                return (
                  <g key={`grid-${v}`}>
                    <line
                      x1={px}
                      y1={PLOT_TOP}
                      x2={px}
                      y2={PLOT_BOTTOM}
                      stroke="var(--p3-grid)"
                      strokeWidth={0.9}
                    />
                    <line
                      x1={PLOT_LEFT}
                      y1={py}
                      x2={PLOT_RIGHT}
                      y2={py}
                      stroke="var(--p3-grid)"
                      strokeWidth={0.9}
                    />
                  </g>
                );
              })}

              {/* 開円板 x₁² + x₂² < 25 の淡い塗り分け */}
              <circle
                cx={PT_O.x}
                cy={PT_O.y}
                r={CIRCLE_R_PX}
                fill="var(--p3-primary)"
                fillOpacity={0.11}
                stroke="none"
              />

              {/* 座標軸 x₁, x₂（OV 区間は垂線と重ならないよう分割して視認性を確保） */}
              <line
                x1={PLOT_LEFT}
                y1={ORIGIN_Y}
                x2={PLOT_RIGHT - 3}
                y2={ORIGIN_Y}
                stroke="var(--p3-axis)"
                strokeWidth={1.35}
              />
              <polygon points={X1_AXIS_HEAD} fill="var(--p3-axis)" />

              <line
                x1={ORIGIN_X}
                y1={PLOT_BOTTOM}
                x2={ORIGIN_X}
                y2={PT_O.y}
                stroke="var(--p3-axis)"
                strokeWidth={1.35}
              />
              <line
                x1={ORIGIN_X}
                y1={PT_V.y}
                x2={ORIGIN_X}
                y2={PLOT_TOP + 3}
                stroke="var(--p3-axis)"
                strokeWidth={1.35}
              />
              <polygon points={X2_AXIS_HEAD} fill="var(--p3-axis)" />

              {/* 境界の円周 x₁² + x₂² = 25（実線） */}
              <circle
                cx={PT_O.x}
                cy={PT_O.y}
                r={CIRCLE_R_PX}
                fill="none"
                stroke="var(--p3-primary)"
                strokeWidth={2.0}
              />

              {/* 円周上の整数格子点（U, W 以外の 10 点；U, W と合わせて全 12 点） */}
              {OTHER_CIRCLE_POINTS.map((pt) => (
                <circle
                  key={`lat-${pt.x1}-${pt.x2}`}
                  cx={pt.svg.x}
                  cy={pt.svg.y}
                  r={3.2}
                  fill="var(--p3-primary)"
                  stroke="var(--bg-sub)"
                  strokeWidth={1.2}
                />
              ))}

              {/* 半径 OU, OW（長さ 5：破線） */}
              <line
                x1={PT_O.x}
                y1={PT_O.y}
                x2={PT_U.x}
                y2={PT_U.y}
                stroke="var(--p3-primary)"
                strokeWidth={1.85}
                strokeDasharray="6 4"
                strokeLinecap="round"
              />
              <line
                x1={PT_O.x}
                y1={PT_O.y}
                x2={PT_W.x}
                y2={PT_W.y}
                stroke="var(--p3-primary)"
                strokeWidth={1.85}
                strokeDasharray="6 4"
                strokeLinecap="round"
              />

              {/* 垂線 OV（長さ 4 < 5：短破線・別色）と直交マーク */}
              <path d={RIGHT_ANGLE_FILL} fill="var(--p3-rose-soft)" stroke="none" />
              <path
                d={RIGHT_ANGLE_STROKE}
                fill="none"
                stroke="var(--p3-rose)"
                strokeWidth={1.4}
              />
              <line
                x1={PT_O.x}
                y1={PT_O.y}
                x2={PT_V.x}
                y2={PT_V.y}
                stroke="var(--p3-rose)"
                strokeWidth={2.4}
                strokeDasharray="3.2 3.2"
                strokeLinecap="round"
              />

              {/* 弦 UW（視覚的焦点：太い実線） */}
              <line
                x1={PT_W.x}
                y1={PT_W.y}
                x2={PT_U.x}
                y2={PT_U.y}
                stroke="var(--p3-amber)"
                strokeWidth={3.2}
                strokeLinecap="round"
              />

              {/* 原点 O=(0,0) */}
              <circle
                cx={PT_O.x}
                cy={PT_O.y}
                r={3.8}
                fill="var(--text-main)"
                stroke="var(--bg-sub)"
                strokeWidth={1.5}
              />

              {/* 弦の端点 U=(3,4), W=(−3,4)（円周上の 12 格子点のうち強調 2 点） */}
              <circle
                cx={PT_U.x}
                cy={PT_U.y}
                r={5.6}
                fill="var(--p3-amber)"
                stroke="var(--bg-sub)"
                strokeWidth={2.0}
              />
              <circle
                cx={PT_W.x}
                cy={PT_W.y}
                r={5.6}
                fill="var(--p3-amber)"
                stroke="var(--bg-sub)"
                strokeWidth={2.0}
              />

              {/* 弦の中点 V=(0,4)（開円板内の強調点：別色＋二重輪郭） */}
              <circle
                cx={PT_V.x}
                cy={PT_V.y}
                r={9.0}
                fill="var(--p3-rose)"
                fillOpacity={0.18}
                stroke="var(--p3-rose)"
                strokeWidth={1.1}
                strokeOpacity={0.55}
              />
              <circle
                cx={PT_V.x}
                cy={PT_V.y}
                r={5.2}
                fill="var(--p3-rose)"
                stroke="var(--bg-sub)"
                strokeWidth={1.9}
              />

              {/* 点名ラベル（図上は大きく簡潔に O, U, W, V のみ） */}
              <text
                x={PT_U.x + 11}
                y={PT_U.y - 9}
                textAnchor="start"
                fontSize={19}
                fontWeight={700}
                fill="var(--p3-amber)"
                className="bs-svg-label bs-svg-math-it"
              >
                U
              </text>
              <text
                x={PT_W.x - 11}
                y={PT_W.y - 9}
                textAnchor="end"
                fontSize={19}
                fontWeight={700}
                fill="var(--p3-amber)"
                className="bs-svg-label bs-svg-math-it"
              >
                W
              </text>
              <text
                x={PT_V.x - 17}
                y={PT_V.y + 23}
                textAnchor="middle"
                fontSize={19}
                fontWeight={700}
                fill="var(--p3-rose)"
                className="bs-svg-label bs-svg-math-it"
              >
                V
              </text>
              <text
                x={PT_O.x - 16}
                y={PT_O.y + 22}
                textAnchor="middle"
                fontSize={19}
                fontWeight={700}
                fill="var(--text-main)"
                className="bs-svg-label bs-svg-math-it"
              >
                O
              </text>

              {/* 長さ比較ラベル（OU = OW = 5, OV = 4） */}
              <text
                x={250}
                y={151}
                textAnchor="middle"
                fontSize={18}
                fontWeight={700}
                fill="var(--p3-primary)"
                className="bs-svg-label bs-svg-math"
              >
                5
              </text>
              <text
                x={140}
                y={151}
                textAnchor="middle"
                fontSize={18}
                fontWeight={700}
                fill="var(--p3-primary)"
                className="bs-svg-label bs-svg-math"
              >
                5
              </text>
              <text
                x={211}
                y={138}
                textAnchor="middle"
                fontSize={18}
                fontWeight={700}
                fill="var(--p3-rose)"
                className="bs-svg-label bs-svg-math"
              >
                4
              </text>

              {/* 境界円周の半径ラベル */}
              <text
                x={290}
                y={300}
                textAnchor="start"
                fontSize={16.5}
                fontWeight={600}
                fill="var(--p3-primary)"
                className="bs-svg-label"
              >
                <tspan className="bs-svg-math-it">r</tspan>
                <tspan className="bs-svg-math"> = 5</tspan>
              </text>
            </g>

            {/* プロット外枠 */}
            <rect
              x={PLOT_LEFT}
              y={PLOT_TOP}
              width={PLOT_SIZE}
              height={PLOT_SIZE}
              fill="none"
              stroke="var(--border)"
              strokeWidth={1}
            />

            {/* x₁ 軸目盛り（等間隔、プロット下枠外） */}
            {AXIS_TICKS.map((v) => {
              const px = mapSphereToSvg(v, 0).x;
              return (
                <g key={`x1t-${v}`}>
                  <line
                    x1={px}
                    y1={PLOT_BOTTOM - 2.5}
                    x2={px}
                    y2={PLOT_BOTTOM + 3.5}
                    stroke="var(--p3-axis)"
                    strokeWidth={1.05}
                  />
                  <text
                    x={px}
                    y={PLOT_BOTTOM + 23}
                    textAnchor="middle"
                    fontSize={16.5}
                    fill="var(--text-sub)"
                    className="bs-svg-math"
                  >
                    {formatSignedInt(v)}
                  </text>
                </g>
              );
            })}

            {/* x₂ 軸目盛り（等間隔、プロット左枠外） */}
            {AXIS_TICKS.map((v) => {
              const py = mapSphereToSvg(0, v).y;
              return (
                <g key={`x2t-${v}`}>
                  <line
                    x1={PLOT_LEFT - 3.5}
                    y1={py}
                    x2={PLOT_LEFT + 2.5}
                    y2={py}
                    stroke="var(--p3-axis)"
                    strokeWidth={1.05}
                  />
                  <text
                    x={PLOT_LEFT - 7}
                    y={py + 5.5}
                    textAnchor="end"
                    fontSize={16.5}
                    fill="var(--text-sub)"
                    className="bs-svg-math"
                  >
                    {formatSignedInt(v)}
                  </text>
                </g>
              );
            })}

            {/* 軸名ラベル x₁, x₂ */}
            <text
              x={PLOT_RIGHT + 6}
              y={ORIGIN_Y + 5}
              textAnchor="start"
              fontSize={17}
              fill="var(--text-main)"
            >
              <tspan className="bs-svg-math-it">x</tspan>
              <tspan className="bs-svg-math" dy="3.5" fontSize={12.5}>
                1
              </tspan>
            </text>
            <text
              x={ORIGIN_X}
              y={PLOT_TOP - 10}
              textAnchor="middle"
              fontSize={17}
              fill="var(--text-main)"
            >
              <tspan className="bs-svg-math-it">x</tspan>
              <tspan className="bs-svg-math" dy="3.5" fontSize={12.5}>
                2
              </tspan>
            </text>
          </svg>
        </div>
      </div>

      {/* 図下の短い折り返せる凡例（正確な座標・長さ・線種の対応） */}
      <div className="bs-legend-box" aria-label="凡例">
        <div className="bs-legend-item">
          <svg className="bs-swatch-svg" viewBox="0 0 24 16" aria-hidden="true">
            <line
              x1="4"
              y1="8"
              x2="20"
              y2="8"
              stroke="var(--p3-amber)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="4" cy="8" r="3.2" fill="var(--p3-amber)" />
            <circle cx="20" cy="8" r="3.2" fill="var(--p3-amber)" />
          </svg>
          <span className="bs-legend-text">
            <span className="bs-legend-strong">弦（実線）と端点：</span>
            <MathInline tex="U=(3,4)" />、<MathInline tex="W=(-3,4)" />
          </span>
        </div>

        <div className="bs-legend-item">
          <svg className="bs-swatch-svg" viewBox="0 0 24 16" aria-hidden="true">
            <line
              x1="2"
              y1="8"
              x2="13"
              y2="8"
              stroke="var(--p3-rose)"
              strokeWidth="2.2"
              strokeDasharray="2.8 2.4"
              strokeLinecap="round"
            />
            <circle
              cx="18"
              cy="8"
              r="5.2"
              fill="var(--p3-rose)"
              fillOpacity="0.18"
              stroke="var(--p3-rose)"
              strokeWidth="1"
              strokeOpacity="0.6"
            />
            <circle cx="18" cy="8" r="2.9" fill="var(--p3-rose)" />
          </svg>
          <span className="bs-legend-text">
            <span className="bs-legend-strong">中点と垂線（短破線）：</span>
            <MathInline tex="V=(0,4)" />、<MathInline tex="OV=4" />
          </span>
        </div>

        <div className="bs-legend-item">
          <svg className="bs-swatch-svg" viewBox="0 0 24 16" aria-hidden="true">
            <circle cx="4" cy="8" r="2.5" fill="var(--text-main)" />
            <line
              x1="7.5"
              y1="8"
              x2="22"
              y2="8"
              stroke="var(--p3-primary)"
              strokeWidth="1.9"
              strokeDasharray="5 3"
              strokeLinecap="round"
            />
          </svg>
          <span className="bs-legend-text">
            <span className="bs-legend-strong">半径（破線）：</span>
            <MathInline tex="O=(0,0)" />、<MathInline tex="OU=OW=5" />
          </span>
        </div>

        <div className="bs-legend-item">
          <svg className="bs-swatch-svg" viewBox="0 0 24 16" aria-hidden="true">
            <circle
              cx="12"
              cy="8"
              r="5.8"
              fill="var(--p3-primary)"
              fillOpacity="0.14"
              stroke="var(--p3-primary)"
              strokeWidth="1.6"
            />
            <circle cx="17.8" cy="8" r="1.8" fill="var(--p3-primary)" />
            <circle cx="12" cy="2.2" r="1.8" fill="var(--p3-primary)" />
          </svg>
          <span className="bs-legend-text">
            <span className="bs-legend-strong">円周と開円板：</span>
            <MathInline tex="x_1^2+x_2^2=25" /> と <MathInline tex="x_1^2+x_2^2<25" />
          </span>
        </div>
      </div>
    </PartThreeFigure>
  );
}
