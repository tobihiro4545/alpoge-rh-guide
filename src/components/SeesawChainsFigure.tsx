import { useRef, type ReactNode } from 'react';
import { MathInline } from './Math';
import { PartThreeFigure, useContainerWidth } from './PartThreePlot';
import './SeesawChainsFigure.css';

const COLORS = {
  upper: 'var(--p3-primary)',
  upperSoft: 'var(--p3-primary-soft)',
  lower: 'var(--p3-amber)',
  lowerSoft: 'var(--p3-amber-soft)',
  end: 'var(--p3-rose)',
  endSoft: 'var(--p3-rose-soft)'
} as const;

type PillTone = 'neutral' | 'upper' | 'lower' | 'end';

const PILL_STYLES: Record<
  PillTone,
  {
    readonly fill: string;
    readonly stroke: string;
    readonly text: string;
    readonly strokeOpacity?: number;
  }
> = {
  neutral: {
    fill: 'var(--bg-main)',
    stroke: 'var(--border)',
    text: 'var(--text-main)'
  },
  upper: {
    fill: COLORS.upperSoft,
    stroke: COLORS.upper,
    text: COLORS.upper,
    strokeOpacity: 0.6
  },
  lower: {
    fill: COLORS.lowerSoft,
    stroke: COLORS.lower,
    text: COLORS.lower,
    strokeOpacity: 0.8
  },
  end: {
    fill: COLORS.endSoft,
    stroke: COLORS.end,
    text: COLORS.end,
    strokeOpacity: 0.75
  }
};

function fmt(n: number): string {
  return n.toFixed(2);
}

function buildArrowHead(
  tipX: number,
  tipY: number,
  dx: number,
  dy: number,
  size = 9.2
): string {
  const len = Math.hypot(dx, dy);
  if (len < 1e-9) return '';
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;

  const wingBack = size;
  const halfWidth = size * 0.48;
  const notchBack = size * 0.72;

  const lx = tipX - ux * wingBack + nx * halfWidth;
  const ly = tipY - uy * wingBack + ny * halfWidth;
  const mx = tipX - ux * notchBack;
  const my = tipY - uy * notchBack;
  const rx = tipX - ux * wingBack - nx * halfWidth;
  const ry = tipY - uy * wingBack - ny * halfWidth;

  return `${fmt(tipX)},${fmt(tipY)} ${fmt(lx)},${fmt(ly)} ${fmt(mx)},${fmt(my)} ${fmt(rx)},${fmt(ry)}`;
}

interface SpaceNodeProps {
  readonly cx: number;
  readonly cy: number;
  readonly width: number;
  readonly height: number;
  readonly symbol: 'X' | 'Y';
  readonly sub: string;
  readonly subItalic?: boolean;
  readonly tone: 'upper' | 'lower' | 'start' | 'end';
  readonly fontSize: number;
  readonly subFontSize: number;
}

function SpaceNode({
  cx,
  cy,
  width,
  height,
  symbol,
  sub,
  subItalic = false,
  tone,
  fontSize,
  subFontSize
}: SpaceNodeProps) {
  const x = cx - width / 2;
  const y = cy - height / 2;
  const isEnd = tone === 'end';
  const strokeColor =
    tone === 'end'
      ? COLORS.end
      : tone === 'upper'
        ? COLORS.upper
        : tone === 'lower'
          ? COLORS.lower
          : 'var(--text-main)';
  const fillColor = isEnd ? COLORS.endSoft : 'var(--bg-main)';
  const strokeWidth = isEnd ? 2.4 : tone === 'start' ? 2.1 : 1.75;

  return (
    <g>
      {isEnd ? (
        <rect
          x={x - 5}
          y={y - 5}
          width={width + 10}
          height={height + 10}
          rx={14}
          fill={COLORS.endSoft}
          fillOpacity={0.55}
          stroke={COLORS.end}
          strokeWidth={1.3}
          strokeOpacity={0.65}
        />
      ) : null}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={10}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
      />
      <text
        x={cx}
        y={cy + fontSize * 0.28}
        textAnchor="middle"
        fontSize={fontSize}
        fontWeight={700}
        fill={isEnd ? COLORS.end : 'var(--text-main)'}
      >
        <tspan className="ssc-svg-math-it">{symbol}</tspan>
        <tspan
          className={subItalic ? 'ssc-svg-math-it' : 'ssc-svg-math'}
          dy={subFontSize * 0.32}
          fontSize={subFontSize}
        >
          {sub}
        </tspan>
      </text>
    </g>
  );
}

interface PathArrowProps {
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
  readonly color: string;
  readonly dashed?: boolean;
  readonly strokeWidth?: number;
  readonly headSize?: number;
  readonly dashPattern?: string;
}

function PathArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  dashed = false,
  strokeWidth = 2.8,
  headSize = 9.2,
  dashPattern = '7 4'
}: PathArrowProps) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return null;
  const ux = dx / len;
  const uy = dy / len;
  const shaftEndX = x2 - ux * (headSize * 0.65);
  const shaftEndY = y2 - uy * (headSize * 0.65);

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={shaftEndX}
        y2={shaftEndY}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? dashPattern : undefined}
        strokeLinecap="round"
      />
      <polygon points={buildArrowHead(x2, y2, dx, dy, headSize)} fill={color} />
    </g>
  );
}

interface SvgPillProps {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly tone: PillTone;
  readonly dashed?: boolean;
  readonly fontSize?: number;
  readonly children: ReactNode;
}

function SvgPill({
  x,
  y,
  width,
  height,
  tone,
  dashed = false,
  fontSize = 14,
  children
}: SvgPillProps) {
  const style = PILL_STYLES[tone];
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={height / 2}
        fill={style.fill}
        stroke={style.stroke}
        strokeWidth={1.25}
        strokeDasharray={dashed ? '5 3' : undefined}
        strokeOpacity={style.strokeOpacity}
      />
      <text
        x={x + width / 2}
        y={y + height / 2 + fontSize * 0.34}
        textAnchor="middle"
        fontSize={fontSize}
        fontWeight={700}
        fill={style.text}
        className="ssc-svg-text"
      >
        {children}
      </text>
    </g>
  );
}

function LegendSwatch({
  color,
  dashed = false
}: {
  readonly color: string;
  readonly dashed?: boolean;
}) {
  return (
    <svg
      className="ssc-swatch-svg"
      viewBox="0 0 28 16"
      aria-hidden="true"
      focusable="false"
    >
      <line
        x1="2"
        y1="8"
        x2="21"
        y2="8"
        stroke={color}
        strokeWidth="2.6"
        strokeDasharray={dashed ? '4.8 3' : undefined}
        strokeLinecap="round"
      />
      <polygon points="26,8 19,4.2 21,8 19,11.8" fill={color} />
    </svg>
  );
}

function FullChainsSvg({ ariaLabel }: { readonly ariaLabel: string }) {
  const yTop = 114;
  const yBot = 242;
  const nodeW = 80;
  const nodeH = 48;

  const x0 = 112;
  const x1 = 258;
  const x2 = 404;
  const xDotsTop = 512;
  const xDotsBot = 438;
  const xm = 620;

  return (
    <svg
      className="ssc-svg"
      viewBox="0 0 740 326"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={ariaLabel}
    >
      <rect x={6} y={6} width={728} height={314} rx={10} fill="var(--bg-sub)" />

      {/* 左上：出発 φ */}
      <SvgPill x={64} y={16} width={96} height={28} tone="neutral">
        <tspan>出発 </tspan>
        <tspan className="ssc-svg-math-it" fontSize={15.5}>
          φ
        </tspan>
      </SvgPill>
      <line
        x1={x0}
        y1={44}
        x2={x0}
        y2={86}
        stroke="var(--text-sub)"
        strokeWidth={1.3}
        strokeDasharray="3 3"
      />
      <circle cx={x0} cy={86} r={2.8} fill="var(--text-sub)" />

      {/* 右上：上の道 */}
      <SvgPill x={496} y={16} width={216} height={28} tone="upper">
        上の道（総正定値）
      </SvgPill>

      {/* 2段ずつ組にする弧（X₀→X₁→X₂） */}
      <g>
        <path
          d="M 142,87 L 142,74 Q 142,68 148,68 L 398,68 Q 404,68 404,74 L 404,87"
          fill="none"
          stroke={COLORS.upper}
          strokeWidth={1.5}
          strokeDasharray="4 3"
          strokeOpacity={0.85}
        />
        <text
          x={273}
          y={58}
          textAnchor="middle"
          fontSize={14}
          fontWeight={700}
          fill={COLORS.upper}
          className="ssc-svg-text ssc-svg-halo"
        >
          2段ずつ組にする
        </text>
      </g>

      {/* 上段水平矢印（実線） */}
      <PathArrow x1={x0 + 44} y1={yTop} x2={x1 - 45} y2={yTop} color={COLORS.upper} />
      <PathArrow x1={x1 + 44} y1={yTop} x2={x2 - 45} y2={yTop} color={COLORS.upper} />
      <PathArrow x1={x2 + 44} y1={yTop} x2={xDotsTop - 20} y2={yTop} color={COLORS.upper} />
      <text
        x={xDotsTop}
        y={yTop + 6}
        textAnchor="middle"
        fontSize={22}
        fontWeight={700}
        fill={COLORS.upper}
        className="ssc-svg-math"
      >
        …
      </text>
      <PathArrow x1={xDotsTop + 20} y1={yTop} x2={xm - 45} y2={yTop} color={COLORS.upper} />

      {/* 左端縦矢印：X₀ → Y₀（Π、破線） */}
      <PathArrow
        x1={x0}
        y1={yTop + 28}
        x2={x0}
        y2={yBot - 29}
        color={COLORS.lower}
        dashed
      />
      <text
        x={x0 + 18}
        y={184}
        textAnchor="start"
        fontSize={22}
        fontWeight={700}
        fill={COLORS.lower}
        className="ssc-svg-math ssc-svg-halo"
      >
        Π
      </text>

      {/* 右端縦矢印：Xₘ → Yₘ（制限、実線） */}
      <PathArrow
        x1={xm}
        y1={yTop + 28}
        x2={xm}
        y2={yBot - 36}
        color={COLORS.upper}
      />
      <text
        x={xm + 16}
        y={182}
        textAnchor="start"
        fontSize={16.5}
        fontWeight={700}
        fill={COLORS.upper}
        className="ssc-svg-text ssc-svg-halo"
      >
        制限
      </text>

      {/* 下段水平矢印（破線） */}
      <PathArrow
        x1={x0 + 44}
        y1={yBot}
        x2={x1 - 45}
        y2={yBot}
        color={COLORS.lower}
        dashed
      />
      <PathArrow
        x1={x1 + 44}
        y1={yBot}
        x2={xDotsBot - 22}
        y2={yBot}
        color={COLORS.lower}
        dashed
      />
      <text
        x={xDotsBot}
        y={yBot + 6}
        textAnchor="middle"
        fontSize={22}
        fontWeight={700}
        fill={COLORS.lower}
        className="ssc-svg-math"
      >
        …
      </text>
      <PathArrow
        x1={xDotsBot + 22}
        y1={yBot}
        x2={xm - 54}
        y2={yBot}
        color={COLORS.lower}
        dashed
      />

      <text
        x={xDotsBot}
        y={yBot - 25}
        textAnchor="middle"
        fontSize={20}
        fontWeight={700}
        fill={COLORS.lower}
        className="ssc-svg-halo"
      >
        <tspan className="ssc-svg-math-it">ι</tspan>
        <tspan className="ssc-svg-math-it" dy="3.8" fontSize={14}>
          ξ
        </tspan>
      </text>

      {/* 上段ノード */}
      <SpaceNode
        cx={x0}
        cy={yTop}
        width={nodeW}
        height={nodeH}
        symbol="X"
        sub="0"
        tone="start"
        fontSize={22}
        subFontSize={14.5}
      />
      <SpaceNode
        cx={x1}
        cy={yTop}
        width={nodeW}
        height={nodeH}
        symbol="X"
        sub="1"
        tone="upper"
        fontSize={22}
        subFontSize={14.5}
      />
      <SpaceNode
        cx={x2}
        cy={yTop}
        width={nodeW}
        height={nodeH}
        symbol="X"
        sub="2"
        tone="upper"
        fontSize={22}
        subFontSize={14.5}
      />
      <SpaceNode
        cx={xm}
        cy={yTop}
        width={nodeW}
        height={nodeH}
        symbol="X"
        sub="m"
        subItalic
        tone="upper"
        fontSize={22}
        subFontSize={14.5}
      />

      {/* 下段ノード */}
      <SpaceNode
        cx={x0}
        cy={yBot}
        width={nodeW}
        height={nodeH}
        symbol="Y"
        sub="0"
        tone="lower"
        fontSize={22}
        subFontSize={14.5}
      />
      <SpaceNode
        cx={x1}
        cy={yBot}
        width={nodeW}
        height={nodeH}
        symbol="Y"
        sub="1"
        tone="lower"
        fontSize={22}
        subFontSize={14.5}
      />
      <SpaceNode
        cx={xm}
        cy={yBot}
        width={88}
        height={52}
        symbol="Y"
        sub="m"
        subItalic
        tone="end"
        fontSize={23}
        subFontSize={15}
      />

      {/* 下段注記 */}
      <text
        x={x0}
        y={300}
        textAnchor="middle"
        fontSize={13.5}
        fontWeight={600}
        fill="var(--text-sub)"
        className="ssc-svg-text"
      >
        不定値
      </text>
      <SvgPill x={302} y={282} width={136} height={28} tone="lower" dashed>
        下の道
      </SvgPill>
      <SvgPill x={522} y={282} width={196} height={28} tone="end" fontSize={13.5}>
        共通の終点（標準正定値）
      </SvgPill>
    </svg>
  );
}

function CompactChainsSvg({ ariaLabel }: { readonly ariaLabel: string }) {
  const xLeft = 54;
  const xMid = 140;
  const xRight = 224;
  const yTop = 92;
  const yBot = 198;
  const nodeW = 68;
  const nodeH = 44;

  return (
    <svg
      className="ssc-svg"
      viewBox="0 0 280 268"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={ariaLabel}
    >
      <rect x={3} y={3} width={274} height={262} rx={10} fill="var(--bg-sub)" />

      {/* 上端ピル */}
      <SvgPill x={12} y={12} width={90} height={26} tone="neutral" fontSize={14}>
        <tspan>出発 </tspan>
        <tspan className="ssc-svg-math-it" fontSize={15}>
          φ
        </tspan>
      </SvgPill>
      <SvgPill x={152} y={12} width={116} height={26} tone="upper" fontSize={14}>
        上の道
      </SvgPill>

      <text
        x={xMid}
        y={58}
        textAnchor="middle"
        fontSize={14}
        fontWeight={700}
        fill={COLORS.upper}
        className="ssc-svg-text"
      >
        総正定値・2段ずつの組
      </text>

      {/* 上段水平矢印（実線） */}
      <PathArrow
        x1={xLeft + 37}
        y1={yTop}
        x2={xMid - 15}
        y2={yTop}
        color={COLORS.upper}
        strokeWidth={2.7}
        headSize={8.4}
      />
      <text
        x={xMid}
        y={yTop + 6}
        textAnchor="middle"
        fontSize={20}
        fontWeight={700}
        fill={COLORS.upper}
        className="ssc-svg-math"
      >
        …
      </text>
      <PathArrow
        x1={xMid + 15}
        y1={yTop}
        x2={xRight - 38}
        y2={yTop}
        color={COLORS.upper}
        strokeWidth={2.7}
        headSize={8.4}
      />

      {/* 左端縦矢印：X₀ → Y₀（Π、破線） */}
      <PathArrow
        x1={xLeft}
        y1={yTop + 25}
        x2={xLeft}
        y2={yBot - 25}
        color={COLORS.lower}
        dashed
        strokeWidth={2.7}
        headSize={8.4}
        dashPattern="6 3.5"
      />
      <text
        x={xLeft + 14}
        y={151}
        textAnchor="start"
        fontSize={20}
        fontWeight={700}
        fill={COLORS.lower}
        className="ssc-svg-math ssc-svg-halo"
      >
        Π
      </text>

      {/* 右端縦矢印：Xₘ → Yₘ（制限、実線） */}
      <PathArrow
        x1={xRight}
        y1={yTop + 25}
        x2={xRight}
        y2={yBot - 31}
        color={COLORS.upper}
        strokeWidth={2.7}
        headSize={8.4}
      />
      <text
        x={xRight - 14}
        y={150}
        textAnchor="end"
        fontSize={16}
        fontWeight={700}
        fill={COLORS.upper}
        className="ssc-svg-text ssc-svg-halo"
      >
        制限
      </text>

      {/* 下段水平矢印（破線） */}
      <PathArrow
        x1={xLeft + 37}
        y1={yBot}
        x2={xMid - 15}
        y2={yBot}
        color={COLORS.lower}
        dashed
        strokeWidth={2.7}
        headSize={8.4}
        dashPattern="6 3.5"
      />
      <text
        x={xMid}
        y={yBot + 6}
        textAnchor="middle"
        fontSize={20}
        fontWeight={700}
        fill={COLORS.lower}
        className="ssc-svg-math"
      >
        …
      </text>
      <PathArrow
        x1={xMid + 15}
        y1={yBot}
        x2={xRight - 44}
        y2={yBot}
        color={COLORS.lower}
        dashed
        strokeWidth={2.7}
        headSize={8.4}
        dashPattern="6 3.5"
      />

      <text
        x={xMid}
        y={179}
        textAnchor="middle"
        fontSize={19}
        fontWeight={700}
        fill={COLORS.lower}
        className="ssc-svg-halo"
      >
        <tspan className="ssc-svg-math-it">ι</tspan>
        <tspan className="ssc-svg-math-it" dy="3.4" fontSize={13}>
          ξ
        </tspan>
      </text>

      {/* 上段ノード */}
      <SpaceNode
        cx={xLeft}
        cy={yTop}
        width={nodeW}
        height={nodeH}
        symbol="X"
        sub="0"
        tone="start"
        fontSize={21}
        subFontSize={14}
      />
      <SpaceNode
        cx={xRight}
        cy={yTop}
        width={nodeW}
        height={nodeH}
        symbol="X"
        sub="m"
        subItalic
        tone="upper"
        fontSize={21}
        subFontSize={14}
      />

      {/* 下段ノード */}
      <SpaceNode
        cx={xLeft}
        cy={yBot}
        width={nodeW}
        height={nodeH}
        symbol="Y"
        sub="0"
        tone="lower"
        fontSize={21}
        subFontSize={14}
      />
      <SpaceNode
        cx={xRight}
        cy={yBot}
        width={72}
        height={46}
        symbol="Y"
        sub="m"
        subItalic
        tone="end"
        fontSize={21.5}
        subFontSize={14}
      />

      {/* 下端ピル */}
      <SvgPill x={12} y={234} width={114} height={26} tone="lower" dashed fontSize={14}>
        下の道
      </SvgPill>
      <SvgPill x={136} y={234} width={132} height={26} tone="end" fontSize={14}>
        共通の終点
      </SvgPill>
    </svg>
  );
}

export function SeesawChainsFigure() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const containerWidth = useContainerWidth(wrapRef, 680);
  const isCompact = containerWidth < 600;

  const svgAriaLabel =
    '分岐出発形式 φ の出発点 X0 から共通の終点 Ym へ向かう二本の道の比較図。' +
    '実線の上の道は総正定値の上段 X0→…→Xm（2段ずつ組にする）を進み右端で Ym へ制限する。' +
    '破線の下の道は左端 Π で X0 から Y0 へ降り、下段 Y0→…→Ym を ι_ξ で進む。';

  return (
    <PartThreeFigure
      ariaLabel="静止図 53.1 二本のテータリフト鎖と終点での比較"
      title="静止図 53.1　二本のテータリフト鎖と終点での比較"
      subtitle={
        <>
          分岐出発形式 <MathInline tex="\varphi" /> から二本の道をたどり、共通の終点{' '}
          <MathInline tex="Y_m" /> で比べます（<MathInline tex="X_j, Y_j" /> は対応する形式空間の略記）。
        </>
      }
      disclaimer="二本の道の構成を比較するための模式図です。"
    >
      <div ref={wrapRef} className="ssc-wrap">
        <div className="ssc-panel">
          {isCompact ? (
            <CompactChainsSvg ariaLabel={svgAriaLabel} />
          ) : (
            <FullChainsSvg ariaLabel={svgAriaLabel} />
          )}
        </div>

        <div className="ssc-summary">
          <ul className="ssc-legend-list">
            <li className="ssc-legend-item">
              <LegendSwatch color={COLORS.upper} />
              <span className="ssc-legend-body">
                <span className="ssc-legend-strong">
                  上の道 <MathInline tex="B_{\xi,\Psi_\xi}" />（実線）：
                </span>
                上段を進んで右端で制限します。<MathInline tex="\Psi_\xi" /> は上の鎖全体で使う係数です。
              </span>
            </li>
            <li className="ssc-legend-item">
              <LegendSwatch color={COLORS.lower} dashed />
              <span className="ssc-legend-body">
                <span className="ssc-legend-strong">下の道（破線）：</span>
                左端 <MathInline tex="\Pi = \Pi_{g,t_0}" /> で <MathInline tex="X_0 \to Y_0" />{' '}
                へ降り、下段を <MathInline tex="\iota_\xi" /> で <MathInline tex="Y_0 \to \dots \to Y_m" />{' '}
                へ進みます。
              </span>
            </li>
          </ul>

          <div className="ssc-compare-box">
            <div className="ssc-compare-eq">
              <span className="ssc-eq-term is-lower">
                <MathInline tex="\iota_\xi(\Pi_{g,t_0}\varphi)" />
              </span>
              <span className="ssc-eq-op">
                <MathInline tex="=" />
              </span>
              <span className="ssc-eq-term is-upper">
                <MathInline tex="c_{\mathrm{ss}}\,B_{\xi,\Psi_\xi}\varphi" />
              </span>
            </div>
            <p className="ssc-compare-cond">
              定理 53.2：<MathInline tex="\xi" /> を固定した <MathInline tex="Y_m" /> の形式空間で比較し、
              <MathInline tex="g, t_0" /> を固定すると定数 <MathInline tex="c_{\mathrm{ss}} \neq 0" />{' '}
              は <MathInline tex="\xi, \varphi" /> に依りません。
            </p>
          </div>
        </div>
      </div>
    </PartThreeFigure>
  );
}
