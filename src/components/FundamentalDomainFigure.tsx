import { useId } from 'react';
import { MathInline } from './Math';
import { PartThreeFigure } from './PartThreePlot';
import './FundamentalDomainFigure.css';

/* ============================================================================
 * 定数・厳密幾何計算（縦横完全 1:1 等縮尺）
 * ============================================================================ */

export interface ComplexCoord {
  readonly re: number;
  readonly im: number;
}

export interface SvgPoint {
  readonly x: number;
  readonly y: number;
}

export const SQRT3_OVER_2 = Math.sqrt(3) / 2;

export const FUNDAMENTAL_DOMAIN_POINTS = {
  rho: { re: -0.5, im: SQRT3_OVER_2 } as ComplexCoord,
  i: { re: 0, im: 1 } as ComplexCoord,
  rhoPlusOne: { re: 0.5, im: SQRT3_OVER_2 } as ComplexCoord
} as const;

const X_MIN = -1.25;
const X_MAX = 1.25;
const Y_MIN = 0;
const Y_MAX = 2.25;
const PX_PER_UNIT = 126; // X・Y 共通の厳密 1:1 縮尺

const PAD_L = 52;
const PAD_R = 23;
const PAD_T = 27;
const PAD_B = 45.5;
const PLOT_W = (X_MAX - X_MIN) * PX_PER_UNIT; // 315
const PLOT_H = (Y_MAX - Y_MIN) * PX_PER_UNIT; // 283.5
const SVG_W = PAD_L + PLOT_W + PAD_R; // 390
const SVG_H = PAD_T + PLOT_H + PAD_B; // 356

const ORIGIN_X = PAD_L + (0 - X_MIN) * PX_PER_UNIT; // 209.5
const ORIGIN_Y = PAD_T + (Y_MAX - 0) * PX_PER_UNIT; // 310.5
const UNIT_R = PX_PER_UNIT; // 126（中心 (0,0)、半径 1 の厳密円）

const Y_FADE_START = 1.82;
const ANGLE_MARK_R = 17;

export function mapDomainToSvg(re: number, im: number): SvgPoint {
  return {
    x: ORIGIN_X + re * PX_PER_UNIT,
    y: ORIGIN_Y - im * PX_PER_UNIT
  };
}

function fmt(n: number): string {
  return n.toFixed(2);
}

/**
 * 中心 (cx, cy)・単位方向 (ux, uy) に対する塗りつぶし矢じりのポリゴン頂点列を返す。
 * tipFwd = 0 とすれば先端がちょうど (cx, cy) に一致する。
 */
export function buildArrowPolygon(
  cx: number,
  cy: number,
  ux: number,
  uy: number,
  tipFwd: number,
  wingBack: number,
  halfWidth: number,
  notchBack: number
): string {
  const len = Math.hypot(ux, uy);
  if (len < 1e-9) return '';
  const dx = ux / len;
  const dy = uy / len;
  const nx = -dy;
  const ny = dx;

  const tipX = cx + dx * tipFwd;
  const tipY = cy + dy * tipFwd;
  const leftX = cx - dx * wingBack + nx * halfWidth;
  const leftY = cy - dy * wingBack + ny * halfWidth;
  const notchX = cx - dx * notchBack;
  const notchY = cy - dy * notchBack;
  const rightX = cx - dx * wingBack - nx * halfWidth;
  const rightY = cy - dy * wingBack - ny * halfWidth;

  return `${fmt(tipX)},${fmt(tipY)} ${fmt(leftX)},${fmt(leftY)} ${fmt(notchX)},${fmt(notchY)} ${fmt(rightX)},${fmt(rightY)}`;
}

/** 単位円上の偏角 theta（rad）における点と、正の向き（theta 減少：ρ → i → ρ+1）の SVG 単位接線 */
function unitCircleArrowAt(thetaRad: number): string {
  const pt = mapDomainToSvg(Math.cos(thetaRad), Math.sin(thetaRad));
  // 数学座標で -d/dθ (cosθ, sinθ) = (sinθ, -cosθ) → SVG (y 反転) では (sinθ, +cosθ)
  return buildArrowPolygon(pt.x, pt.y, Math.sin(thetaRad), Math.cos(thetaRad), 3.8, 3.4, 4.2, 1.4);
}

/* ============================================================================
 * 事前計算パス・座標（完全静止図のためモジュール定数として厳密計算）
 * ============================================================================ */

const PT_RHO = mapDomainToSvg(FUNDAMENTAL_DOMAIN_POINTS.rho.re, FUNDAMENTAL_DOMAIN_POINTS.rho.im);
const PT_I = mapDomainToSvg(FUNDAMENTAL_DOMAIN_POINTS.i.re, FUNDAMENTAL_DOMAIN_POINTS.i.im);
const PT_RHO1 = mapDomainToSvg(
  FUNDAMENTAL_DOMAIN_POINTS.rhoPlusOne.re,
  FUNDAMENTAL_DOMAIN_POINTS.rhoPlusOne.im
);
const PT_MINUS_ONE = mapDomainToSvg(-1, 0);
const PT_PLUS_ONE = mapDomainToSvg(1, 0);
const Y_TOP_PX = mapDomainToSvg(0, Y_MAX).y;
const Y_FADE_START_PX = mapDomainToSvg(0, Y_FADE_START).y;

// 基本領域 F の塗りつぶし領域（上端閉じ線なし・stroke="none" でグラデーション塗り）
const DOMAIN_FILL_PATH = [
  `M ${fmt(PT_RHO.x)},${fmt(Y_TOP_PX)}`,
  `L ${fmt(PT_RHO.x)},${fmt(PT_RHO.y)}`,
  `A ${UNIT_R} ${UNIT_R} 0 0 1 ${fmt(PT_I.x)},${fmt(PT_I.y)}`,
  `A ${UNIT_R} ${UNIT_R} 0 0 1 ${fmt(PT_RHO1.x)},${fmt(PT_RHO1.y)}`,
  `L ${fmt(PT_RHO1.x)},${fmt(Y_TOP_PX)}`,
  'Z'
].join(' ');

// 単位円 |τ| = 1 の左右補助弧（|x| > 1/2）
const AUX_CIRCLE_LEFT_PATH = `M ${fmt(PT_MINUS_ONE.x)},${fmt(PT_MINUS_ONE.y)} A ${UNIT_R} ${UNIT_R} 0 0 1 ${fmt(PT_RHO.x)},${fmt(PT_RHO.y)}`;
const AUX_CIRCLE_RIGHT_PATH = `M ${fmt(PT_RHO1.x)},${fmt(PT_RHO1.y)} A ${UNIT_R} ${UNIT_R} 0 0 1 ${fmt(PT_PLUS_ONE.x)},${fmt(PT_PLUS_ONE.y)}`;

// 基本領域底の2本の正確な SVG 円弧（中心 (0,0), 半径 1, 虚軸 i で接続）
const ARC_LEFT_PATH = `M ${fmt(PT_RHO.x)},${fmt(PT_RHO.y)} A ${UNIT_R} ${UNIT_R} 0 0 1 ${fmt(PT_I.x)},${fmt(PT_I.y)}`;
const ARC_RIGHT_PATH = `M ${fmt(PT_I.x)},${fmt(PT_I.y)} A ${UNIT_R} ${UNIT_R} 0 0 1 ${fmt(PT_RHO1.x)},${fmt(PT_RHO1.y)}`;

// 端点 ρ, ρ+1 の内角 π/3 を示す小扇形マーク（単位円弧と縦辺に厳密に接する）
const ANGLE_DELTA = 2 * Math.asin(ANGLE_MARK_R / (2 * UNIT_R));
const RHO_ARC_END = mapDomainToSvg(
  Math.cos((2 * Math.PI) / 3 - ANGLE_DELTA),
  Math.sin((2 * Math.PI) / 3 - ANGLE_DELTA)
);
const RHO1_ARC_START = mapDomainToSvg(
  Math.cos(Math.PI / 3 + ANGLE_DELTA),
  Math.sin(Math.PI / 3 + ANGLE_DELTA)
);

const RHO_ANGLE_FILL = [
  `M ${fmt(PT_RHO.x)},${fmt(PT_RHO.y)}`,
  `L ${fmt(PT_RHO.x)},${fmt(PT_RHO.y - ANGLE_MARK_R)}`,
  `A ${ANGLE_MARK_R} ${ANGLE_MARK_R} 0 0 1 ${fmt(RHO_ARC_END.x)},${fmt(RHO_ARC_END.y)}`,
  `A ${UNIT_R} ${UNIT_R} 0 0 0 ${fmt(PT_RHO.x)},${fmt(PT_RHO.y)}`,
  'Z'
].join(' ');
const RHO_ANGLE_STROKE = `M ${fmt(PT_RHO.x)},${fmt(PT_RHO.y - ANGLE_MARK_R)} A ${ANGLE_MARK_R} ${ANGLE_MARK_R} 0 0 1 ${fmt(RHO_ARC_END.x)},${fmt(RHO_ARC_END.y)}`;

const RHO1_ANGLE_FILL = [
  `M ${fmt(PT_RHO1.x)},${fmt(PT_RHO1.y)}`,
  `A ${UNIT_R} ${UNIT_R} 0 0 0 ${fmt(RHO1_ARC_START.x)},${fmt(RHO1_ARC_START.y)}`,
  `A ${ANGLE_MARK_R} ${ANGLE_MARK_R} 0 0 1 ${fmt(PT_RHO1.x)},${fmt(PT_RHO1.y - ANGLE_MARK_R)}`,
  'Z'
].join(' ');
const RHO1_ANGLE_STROKE = `M ${fmt(RHO1_ARC_START.x)},${fmt(RHO1_ARC_START.y)} A ${ANGLE_MARK_R} ${ANGLE_MARK_R} 0 0 1 ${fmt(PT_RHO1.x)},${fmt(PT_RHO1.y - ANGLE_MARK_R)}`;

// 正の向きの境界矢印（L_- 下向き、L_+ 上向き：一重矢羽根／C_- 右上がり、C_+ 右下がり：二重矢羽根）
const VERT_ARROW_Y = mapDomainToSvg(0, 1.54).y;
const LEFT_VERT_ARROW = buildArrowPolygon(PT_RHO.x, VERT_ARROW_Y, 0, 1, 5.4, 4.6, 4.6, 2.0);
const RIGHT_VERT_ARROW = buildArrowPolygon(PT_RHO1.x, VERT_ARROW_Y, 0, -1, 5.4, 4.6, 4.6, 2.0);

const DEG = Math.PI / 180;
const LEFT_ARC_ARROWS = [unitCircleArrowAt(106.8 * DEG), unitCircleArrowAt(103.2 * DEG)] as const;
const RIGHT_ARC_ARROWS = [unitCircleArrowAt(76.8 * DEG), unitCircleArrowAt(73.2 * DEG)] as const;

// 写像 T: L_- → L_+（領域をまたぐ破線曲線矢印、縦辺から少し離す）
const T_P0 = mapDomainToSvg(-0.43, 1.24);
const T_P1 = mapDomainToSvg(0, 1.35);
const T_P2 = mapDomainToSvg(0.43, 1.24);
const T_END_LEN = Math.hypot(T_P2.x - T_P1.x, T_P2.y - T_P1.y);
const T_LINE_END: SvgPoint = {
  x: T_P2.x - ((T_P2.x - T_P1.x) / T_END_LEN) * 3.2,
  y: T_P2.y - ((T_P2.y - T_P1.y) / T_END_LEN) * 3.2
};
const T_CURVE_PATH = `M ${fmt(T_P0.x)},${fmt(T_P0.y)} Q ${fmt(T_P1.x)},${fmt(T_P1.y)} ${fmt(T_LINE_END.x)},${fmt(T_LINE_END.y)}`;
const T_CURVE_HEAD = buildArrowPolygon(T_P2.x, T_P2.y, T_P2.x - T_P1.x, T_P2.y - T_P1.y, 0, 8.2, 3.9, 6.0);

// 写像 S: C_- → C_+（円弧下側をまたぐ破線曲線矢印、円弧から少し離す）
const S_P0 = mapDomainToSvg(-0.29, 0.85);
const S_P1 = mapDomainToSvg(0, 0.65);
const S_P2 = mapDomainToSvg(0.29, 0.85);
const S_END_LEN = Math.hypot(S_P2.x - S_P1.x, S_P2.y - S_P1.y);
const S_LINE_END: SvgPoint = {
  x: S_P2.x - ((S_P2.x - S_P1.x) / S_END_LEN) * 3.2,
  y: S_P2.y - ((S_P2.y - S_P1.y) / S_END_LEN) * 3.2
};
const S_CURVE_PATH = `M ${fmt(S_P0.x)},${fmt(S_P0.y)} Q ${fmt(S_P1.x)},${fmt(S_P1.y)} ${fmt(S_LINE_END.x)},${fmt(S_LINE_END.y)}`;
const S_CURVE_HEAD = buildArrowPolygon(S_P2.x, S_P2.y, S_P2.x - S_P1.x, S_P2.y - S_P1.y, 0, 8.2, 3.9, 6.0);

// 上方へ無限に開くことを示す中央の点線矢印（境界から離して 1 本のみ）
const INF_ARROW_START = mapDomainToSvg(0, 1.79);
const INF_ARROW_END = mapDomainToSvg(0, 2.04);
const INF_ARROW_HEAD = buildArrowPolygon(INF_ARROW_END.x, INF_ARROW_END.y, 0, -1, 0, 7.2, 3.4, 5.2);

// 実軸右端の小さな矢印
const X_AXIS_END_X = PAD_L + PLOT_W;
const X_AXIS_HEAD = buildArrowPolygon(X_AXIS_END_X, ORIGIN_Y, 1, 0, 0, 6.6, 3.0, 4.8);

const X_TICKS = [
  { val: -1, label: '−1' },
  { val: -0.5, label: '−1/2' },
  { val: 0, label: '0' },
  { val: 0.5, label: '1/2' },
  { val: 1, label: '1' }
] as const;

const Y_TICKS = [
  { val: 0, label: '0', dy: 0 },
  { val: SQRT3_OVER_2, label: '√3/2', dy: 2.6 },
  { val: 1, label: '1', dy: -2.0 },
  { val: 2, label: '2', dy: 0 }
] as const;

/* ============================================================================
 * メイン静止図コンポーネント：fig-59-01（基本領域の辺はどこと重なるか）
 * ============================================================================ */

export function FundamentalDomainFigure() {
  const uid = useId();
  const clipId = `${uid}-fd-clip`;
  const domainGradId = `${uid}-fd-domain-fade`;
  const vertFadeId = `${uid}-fd-vert-fade`;

  const svgAriaLabel =
    '上半平面の閉基本領域 F（|x| ≤ 1/2、|τ| ≥ 1、縦横同縮尺）と正の向き境界の対応図。' +
    '左縦辺 L_-（下向き）は破線矢印 T により右縦辺 L_+（上向き）へ逆向きに重なり、' +
    '底の左半弧 C_-（ρ から i へ右上がり）は破線矢印 S により右半弧 C_+（i から ρ+1 へ右下がり）へ逆向きに重なる。' +
    '上端は閉じ線がなく中央の点線矢印で i∞ へ無限に開く。特別な点は ρ = −1/2 + i√3/2、i = (0, 1)、ρ+1 = 1/2 + i√3/2。';

  return (
    <PartThreeFigure
      ariaLabel="静止図 59.1 基本領域の辺はどこと重なるか"
      title="静止図 59.1　基本領域の辺はどこと重なるか"
      subtitle={
        <>
          基本領域 <MathInline tex="\mathcal{F}=\{\tau=x+iy\in\mathbb{H}:|x|\le\tfrac{1}{2},\ |\tau|\ge 1\}" />{' '}
          の境界を正の向き（内部を左に見る反時計回り）にたどるとき、
          <MathInline tex="T" /> と <MathInline tex="S" /> が移す辺と向きを比べます。
        </>
      }
      disclaimer={
        <>
          縦横同縮尺（円は原点中心・半径 <MathInline tex="1" />）。
          <MathInline tex="T,S" /> 自体は正則写像で上半平面の向きを保ちますが、隣接領域{' '}
          <MathInline tex="T(\mathcal{F}),S(\mathcal{F})" /> の内部が境界の反対側にあるため、
          <MathInline tex="\partial\mathcal{F}" /> の進行方向とは逆向きに重なります（定理 59.1・定理 60.1）。
        </>
      }
    >
      <div className="fd-panel">
        <div className="fd-svg-stage">
          <svg
            className="p3-svg"
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={svgAriaLabel}
          >
            <defs>
              <clipPath id={clipId}>
                <rect x={PAD_L} y={PAD_T} width={PLOT_W} height={PLOT_H} />
              </clipPath>
              <linearGradient
                id={domainGradId}
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1={Y_TOP_PX}
                x2="0"
                y2={PT_RHO.y}
              >
                <stop offset="0%" stopColor="var(--p3-primary)" stopOpacity="0" />
                <stop offset="28%" stopColor="var(--p3-primary)" stopOpacity="0.15" />
                <stop offset="100%" stopColor="var(--p3-primary)" stopOpacity="0.18" />
              </linearGradient>
              <linearGradient
                id={vertFadeId}
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1={Y_TOP_PX}
                x2="0"
                y2={Y_FADE_START_PX}
              >
                <stop offset="0%" stopColor="var(--p3-primary)" stopOpacity="0" />
                <stop offset="100%" stopColor="var(--p3-primary)" stopOpacity="1" />
              </linearGradient>
            </defs>

            {/* プロット背景（上半平面領域） */}
            <rect x={PAD_L} y={PAD_T} width={PLOT_W} height={PLOT_H} fill="var(--bg-sub)" />

            {/* クリップ領域内の幾何要素 */}
            <g clipPath={`url(#${clipId})`}>
              {/* 座標補助ガイド（控えめな破線） */}
              <line
                x1={PT_RHO.x}
                y1={PT_RHO.y}
                x2={PT_RHO.x}
                y2={ORIGIN_Y}
                stroke="var(--p3-axis)"
                strokeWidth={1}
                strokeDasharray="2.5 3"
                opacity={0.34}
              />
              <line
                x1={PT_RHO1.x}
                y1={PT_RHO1.y}
                x2={PT_RHO1.x}
                y2={ORIGIN_Y}
                stroke="var(--p3-axis)"
                strokeWidth={1}
                strokeDasharray="2.5 3"
                opacity={0.34}
              />
              <line
                x1={PAD_L}
                y1={PT_RHO.y}
                x2={PT_RHO.x}
                y2={PT_RHO.y}
                stroke="var(--p3-axis)"
                strokeWidth={1}
                strokeDasharray="2.5 3"
                opacity={0.34}
              />
              <line
                x1={PAD_L}
                y1={PT_I.y}
                x2={PT_I.x}
                y2={PT_I.y}
                stroke="var(--p3-axis)"
                strokeWidth={1}
                strokeDasharray="2.5 3"
                opacity={0.34}
              />

              {/* 虚軸 x = 0（中央の i∞ 点線矢印より下で止めて重なりを回避） */}
              <line
                x1={ORIGIN_X}
                y1={ORIGIN_Y}
                x2={ORIGIN_X}
                y2={mapDomainToSvg(0, 1.72).y}
                stroke="var(--p3-axis)"
                strokeWidth={1.1}
                opacity={0.58}
              />

              {/* 基本領域 F の淡い塗りつぶし（上端は透明へフェード、閉じ線なし） */}
              <path d={DOMAIN_FILL_PATH} fill={`url(#${domainGradId})`} stroke="none" />

              {/* 端点 ρ, ρ+1 の内角 π/3 を示す小扇形マーク（数字重複なし） */}
              <path d={RHO_ANGLE_FILL} fill="var(--p3-secondary-soft)" stroke="none" />
              <path d={RHO_ANGLE_STROKE} fill="none" stroke="var(--p3-secondary)" strokeWidth={1.4} />
              <path d={RHO1_ANGLE_FILL} fill="var(--p3-secondary-soft)" stroke="none" />
              <path d={RHO1_ANGLE_STROKE} fill="none" stroke="var(--p3-secondary)" strokeWidth={1.4} />

              {/* 単位円 |τ| = 1 の補助弧（|x| > 1/2、原点中心・半径 1） */}
              <path
                d={AUX_CIRCLE_LEFT_PATH}
                fill="none"
                stroke="var(--p3-axis)"
                strokeWidth={1.3}
                strokeDasharray="4 3.5"
                opacity={0.68}
              />
              <path
                d={AUX_CIRCLE_RIGHT_PATH}
                fill="none"
                stroke="var(--p3-axis)"
                strokeWidth={1.3}
                strokeDasharray="4 3.5"
                opacity={0.68}
              />

              {/* 左右の垂直辺 L_-, L_+（色ペア A：実線＋上端フェード、一重矢羽根） */}
              <line
                x1={PT_RHO.x}
                y1={Y_TOP_PX}
                x2={PT_RHO.x}
                y2={Y_FADE_START_PX}
                stroke={`url(#${vertFadeId})`}
                strokeWidth={2.8}
              />
              <line
                x1={PT_RHO.x}
                y1={Y_FADE_START_PX}
                x2={PT_RHO.x}
                y2={PT_RHO.y}
                stroke="var(--p3-primary)"
                strokeWidth={2.8}
                strokeLinecap="round"
              />
              <line
                x1={PT_RHO1.x}
                y1={Y_TOP_PX}
                x2={PT_RHO1.x}
                y2={Y_FADE_START_PX}
                stroke={`url(#${vertFadeId})`}
                strokeWidth={2.8}
              />
              <line
                x1={PT_RHO1.x}
                y1={Y_FADE_START_PX}
                x2={PT_RHO1.x}
                y2={PT_RHO1.y}
                stroke="var(--p3-primary)"
                strokeWidth={2.8}
                strokeLinecap="round"
              />

              {/* 左縦辺：下向き、右縦辺：上向き（一重矢羽根） */}
              <polygon points={LEFT_VERT_ARROW} fill="var(--p3-primary)" />
              <polygon points={RIGHT_VERT_ARROW} fill="var(--p3-primary)" />

              {/* 底の単位円弧 C_-, C_+（色ペア B：虚軸 i で接する 2 本の正確な SVG 円弧、二重矢羽根） */}
              <path
                d={ARC_LEFT_PATH}
                fill="none"
                stroke="var(--p3-amber)"
                strokeWidth={2.8}
                strokeLinecap="round"
              />
              <path
                d={ARC_RIGHT_PATH}
                fill="none"
                stroke="var(--p3-amber)"
                strokeWidth={2.8}
                strokeLinecap="round"
              />

              {/* 左半弧：ρ → i（右上がり）、右半弧：i → ρ+1（右下がり）の二重矢羽根 */}
              {LEFT_ARC_ARROWS.map((pts, idx) => (
                <polygon key={`lc-${idx}`} points={pts} fill="var(--p3-amber)" />
              ))}
              {RIGHT_ARC_ARROWS.map((pts, idx) => (
                <polygon key={`rc-${idx}`} points={pts} fill="var(--p3-amber)" />
              ))}

              {/* 写像 T の対応（領域をまたぐ破線曲線矢印：L_- → L_+） */}
              <path
                d={T_CURVE_PATH}
                fill="none"
                stroke="var(--p3-primary)"
                strokeWidth={1.8}
                strokeDasharray="5 3.5"
              />
              <polygon points={T_CURVE_HEAD} fill="var(--p3-primary)" />

              {/* 写像 S の対応（円弧下側をまたぐ破線曲線矢印：C_- → C_+） */}
              <path
                d={S_CURVE_PATH}
                fill="none"
                stroke="var(--p3-amber)"
                strokeWidth={1.8}
                strokeDasharray="5 3.5"
              />
              <polygon points={S_CURVE_HEAD} fill="var(--p3-amber)" />

              {/* 上方へ無限に開くことを示す中央の上向き点線矢印（1 本のみ、境界上から離す） */}
              <line
                x1={INF_ARROW_START.x}
                y1={INF_ARROW_START.y}
                x2={INF_ARROW_END.x}
                y2={INF_ARROW_END.y + 3}
                stroke="var(--p3-primary)"
                strokeWidth={1.55}
                strokeDasharray="2.6 3"
                opacity={0.85}
              />
              <polygon points={INF_ARROW_HEAD} fill="var(--p3-primary)" opacity={0.88} />

              {/* 特別な点 ρ, i, ρ+1 */}
              <circle
                cx={PT_RHO.x}
                cy={PT_RHO.y}
                r={4.2}
                fill="var(--text-main)"
                stroke="var(--bg-sub)"
                strokeWidth={1.6}
              />
              <circle
                cx={PT_I.x}
                cy={PT_I.y}
                r={4.2}
                fill="var(--text-main)"
                stroke="var(--bg-sub)"
                strokeWidth={1.6}
              />
              <circle
                cx={PT_RHO1.x}
                cy={PT_RHO1.y}
                r={4.2}
                fill="var(--text-main)"
                stroke="var(--bg-sub)"
                strokeWidth={1.6}
              />

              {/* 図内ラベル（必須記号 ρ, i, ρ+1, S, T と辺名・領域名・i∞） */}
              <text
                x={ORIGIN_X}
                y={41.5}
                textAnchor="middle"
                fontSize={15}
                fill="var(--p3-primary)"
                className="fd-svg-label"
              >
                <tspan className="fd-svg-math-it">i</tspan>
                <tspan className="fd-svg-math">∞</tspan>
              </text>

              <text
                x={ORIGIN_X}
                y={108}
                textAnchor="middle"
                fontSize={20}
                fontWeight={700}
                fill="var(--p3-primary)"
                className="fd-svg-label fd-svg-cal"
              >
                F
              </text>

              <text
                x={PT_RHO.x - 12}
                y={VERT_ARROW_Y + 4.5}
                textAnchor="end"
                fontSize={15.5}
                fontWeight={700}
                fill="var(--p3-primary)"
                className="fd-svg-label"
              >
                <tspan className="fd-svg-math-it">L</tspan>
                <tspan className="fd-svg-math" dy="3.4" fontSize={11.5}>
                  −
                </tspan>
              </text>

              <text
                x={PT_RHO1.x + 12}
                y={VERT_ARROW_Y + 4.5}
                textAnchor="start"
                fontSize={15.5}
                fontWeight={700}
                fill="var(--p3-primary)"
                className="fd-svg-label"
              >
                <tspan className="fd-svg-math-it">L</tspan>
                <tspan className="fd-svg-math" dy="3.4" fontSize={11.5}>
                  +
                </tspan>
              </text>

              <text
                x={ORIGIN_X}
                y={136}
                textAnchor="middle"
                fontSize={16}
                fontWeight={700}
                fill="var(--p3-primary)"
                className="fd-svg-label fd-svg-math-it"
              >
                T
              </text>

              <text
                x={ORIGIN_X}
                y={170.5}
                textAnchor="middle"
                fontSize={16}
                fontWeight={700}
                fill="var(--text-main)"
                className="fd-svg-label fd-svg-math-it"
              >
                i
              </text>

              <text
                x={169}
                y={174}
                textAnchor="middle"
                fontSize={15}
                fontWeight={700}
                fill="var(--p3-amber)"
                className="fd-svg-label"
              >
                <tspan className="fd-svg-math-it">C</tspan>
                <tspan className="fd-svg-math" dy="3.2" fontSize={11.2}>
                  −
                </tspan>
              </text>

              <text
                x={250}
                y={174}
                textAnchor="middle"
                fontSize={15}
                fontWeight={700}
                fill="var(--p3-amber)"
                className="fd-svg-label"
              >
                <tspan className="fd-svg-math-it">C</tspan>
                <tspan className="fd-svg-math" dy="3.2" fontSize={11.2}>
                  +
                </tspan>
              </text>

              <text
                x={PT_RHO.x - 11.5}
                y={PT_RHO.y - 4}
                textAnchor="end"
                fontSize={16}
                fontWeight={700}
                fill="var(--text-main)"
                className="fd-svg-label fd-svg-math-it"
              >
                ρ
              </text>

              <text
                x={PT_RHO1.x + 11.5}
                y={PT_RHO1.y - 4}
                textAnchor="start"
                fontSize={15.5}
                fontWeight={700}
                fill="var(--text-main)"
                className="fd-svg-label"
              >
                <tspan className="fd-svg-math-it">ρ</tspan>
                <tspan className="fd-svg-math">+1</tspan>
              </text>

              <text
                x={ORIGIN_X}
                y={233.5}
                textAnchor="middle"
                fontSize={16}
                fontWeight={700}
                fill="var(--p3-amber)"
                className="fd-svg-label fd-svg-math-it"
              >
                S
              </text>
            </g>

            {/* 実軸 y = 0（上半平面 H の下端境界）と左・右枠線（上端には閉じ線を描かない） */}
            <line
              x1={PAD_L}
              y1={PAD_T}
              x2={PAD_L}
              y2={ORIGIN_Y}
              stroke="var(--border)"
              strokeWidth={1}
            />
            <line
              x1={X_AXIS_END_X}
              y1={PAD_T}
              x2={X_AXIS_END_X}
              y2={ORIGIN_Y}
              stroke="var(--border)"
              strokeWidth={1}
            />
            <line
              x1={PAD_L}
              y1={ORIGIN_Y}
              x2={X_AXIS_END_X - 2}
              y2={ORIGIN_Y}
              stroke="var(--p3-axis)"
              strokeWidth={1.45}
            />
            <polygon points={X_AXIS_HEAD} fill="var(--p3-axis)" />

            {/* x 軸目盛り */}
            {X_TICKS.map((tk) => {
              const px = mapDomainToSvg(tk.val, 0).x;
              return (
                <g key={`xt-${tk.val}`}>
                  <line
                    x1={px}
                    y1={ORIGIN_Y - 3}
                    x2={px}
                    y2={ORIGIN_Y + 3.5}
                    stroke="var(--p3-axis)"
                    strokeWidth={1.1}
                  />
                  <text
                    x={px}
                    y={ORIGIN_Y + 17.5}
                    textAnchor="middle"
                    fontSize={13.2}
                    fill="var(--text-sub)"
                    className="fd-svg-math"
                  >
                    {tk.label}
                  </text>
                </g>
              );
            })}

            {/* y 軸目盛り（プロット左枠外） */}
            {Y_TICKS.map((tk) => {
              const py = mapDomainToSvg(0, tk.val).y;
              return (
                <g key={`yt-${tk.label}`}>
                  <line
                    x1={PAD_L - 3.5}
                    y1={py}
                    x2={PAD_L + 3}
                    y2={py}
                    stroke="var(--p3-axis)"
                    strokeWidth={1.1}
                  />
                  <text
                    x={PAD_L - 7}
                    y={py + 4 + tk.dy}
                    textAnchor="end"
                    fontSize={13}
                    fill="var(--text-sub)"
                    className="fd-svg-math"
                  >
                    {tk.label}
                  </text>
                </g>
              );
            })}

            {/* 軸ラベル（本文 τ = x + iy と一致） */}
            <text
              x={ORIGIN_X}
              y={SVG_H - 6}
              textAnchor="middle"
              fontSize={13.5}
              fill="var(--text-sub)"
            >
              <tspan className="fd-svg-math-it">x</tspan>
              <tspan className="fd-svg-math"> = Re(</tspan>
              <tspan className="fd-svg-math-it">τ</tspan>
              <tspan className="fd-svg-math">)</tspan>
            </text>
            <text
              x={PAD_L}
              y={PAD_T - 9.5}
              textAnchor="start"
              fontSize={13.5}
              fill="var(--text-sub)"
            >
              <tspan className="fd-svg-math-it">y</tspan>
              <tspan className="fd-svg-math"> = Im(</tspan>
              <tspan className="fd-svg-math-it">τ</tspan>
              <tspan className="fd-svg-math">)</tspan>
            </text>
          </svg>
        </div>
      </div>

      {/* 図外の簡潔な凡例（色・線種・矢羽根と数式の負号を対応付け） */}
      <div className="fd-legend-box" aria-label="凡例">
        <div className="fd-legend-item">
          <svg className="fd-swatch-svg" viewBox="0 0 24 16" aria-hidden="true">
            <line x1="2" y1="8" x2="22" y2="8" stroke="var(--p3-primary)" strokeWidth="2.6" strokeLinecap="round" />
            <polygon points="15.5,8 9.2,4.2 10.8,8 9.2,11.8" fill="var(--p3-primary)" />
          </svg>
          <span className="fd-legend-text">
            <span className="fd-legend-strong">垂直辺（一重矢羽根）：</span>
            <MathInline tex="L_-" />（下向き）と <MathInline tex="L_+" />（上向き）。
            <MathInline tex="T(\tau)=\tau+1" /> は <MathInline tex="T(L_-)=-L_+" /> と逆向きに重ねる。
          </span>
        </div>

        <div className="fd-legend-item">
          <svg className="fd-swatch-svg" viewBox="0 0 24 16" aria-hidden="true">
            <line x1="2" y1="8" x2="22" y2="8" stroke="var(--p3-amber)" strokeWidth="2.6" strokeLinecap="round" />
            <polygon points="11.5,8 6.2,4.4 7.6,8 6.2,11.6" fill="var(--p3-amber)" />
            <polygon points="18.2,8 12.9,4.4 14.3,8 12.9,11.6" fill="var(--p3-amber)" />
          </svg>
          <span className="fd-legend-text">
            <span className="fd-legend-strong">単位円弧（二重矢羽根）：</span>
            <MathInline tex="C_-" />（<MathInline tex="\rho\to i" />）と{' '}
            <MathInline tex="C_+" />（<MathInline tex="i\to\rho+1" />）。
            <MathInline tex="S(\tau)=-1/\tau" /> は <MathInline tex="S(C_-)=-C_+" />（
            <MathInline tex="\rho+1\to i" />）と逆向きに重ねる。
          </span>
        </div>

        <div className="fd-legend-item">
          <svg className="fd-swatch-svg" viewBox="0 0 24 16" aria-hidden="true">
            <line
              x1="2"
              y1="8"
              x2="18"
              y2="8"
              stroke="var(--p3-primary)"
              strokeWidth="1.8"
              strokeDasharray="4 2.5"
            />
            <polygon points="22.5,8 15.8,4.6 17.2,8 15.8,11.4" fill="var(--p3-primary)" />
          </svg>
          <span className="fd-legend-text">
            <span className="fd-legend-strong">破線・点線矢印：</span>
            領域をまたぐ破線は辺の対応 <MathInline tex="T,S" />、中央上部の点線は{' '}
            <MathInline tex="\mathcal{F}" /> が <MathInline tex="i\infty" /> へ開くことを表す。
          </span>
        </div>

        <div className="fd-legend-item">
          <svg className="fd-swatch-svg" viewBox="0 0 24 16" aria-hidden="true">
            <path d="M 6,13 L 6,3 A 10 10 0 0 1 14.66,8 Z" fill="var(--p3-secondary-soft)" />
            <path d="M 6,3 A 10 10 0 0 1 14.66,8" fill="none" stroke="var(--p3-secondary)" strokeWidth="1.5" />
            <circle cx="6" cy="13" r="2.2" fill="var(--text-main)" />
          </svg>
          <span className="fd-legend-text">
            <span className="fd-legend-strong">特別な点と内角：</span>
            <MathInline tex="\rho=-\tfrac{1}{2}+i\tfrac{\sqrt{3}}{2}" />、
            <MathInline tex="\rho+1=\tfrac{1}{2}+i\tfrac{\sqrt{3}}{2}" />（内角{' '}
            <MathInline tex="\tfrac{\pi}{3}" />）、<MathInline tex="i=(0,1)" />（内角{' '}
            <MathInline tex="\pi" />）。
          </span>
        </div>
      </div>
    </PartThreeFigure>
  );
}
