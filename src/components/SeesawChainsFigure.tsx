import { useRef } from 'react';
import { MathInline } from './Math';
import { PartThreeFigure, useContainerWidth } from './PartThreePlot';
import './SeesawChainsFigure.css';

/* ============================================================================
 * 幾何ヘルパー（塗りつぶし矢じりポリゴン：テーマ変数・縮尺に完全追従）
 * ============================================================================ */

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

/* ============================================================================
 * 共通ノード・矢印描画プリミティブ
 * ============================================================================ */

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
      ? 'var(--p3-rose)'
      : tone === 'upper'
        ? 'var(--p3-primary)'
        : tone === 'lower'
          ? 'var(--p3-amber)'
          : 'var(--text-main)';
  const fillColor = isEnd ? 'var(--p3-rose-soft)' : 'var(--bg-main)';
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
          fill="var(--p3-rose-soft)"
          fillOpacity={0.55}
          stroke="var(--p3-rose)"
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
        fill={isEnd ? 'var(--p3-rose)' : 'var(--text-main)'}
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

/* ============================================================================
 * 通常幅 SVG（X₀→X₁→X₂→…→Xₘ と Y₀→Y₁→…→Yₘ）
 * ============================================================================ */

function FullChainsSvg({ ariaLabel }: { readonly ariaLabel: string }) {
  const upperColor = 'var(--p3-primary)';
  const lowerColor = 'var(--p3-amber)';
  const endColor = 'var(--p3-rose)';

  const yTop = 118;
  const yBot = 252;
  const nodeW = 80;
  const nodeH = 48;

  const x0 = 112;
  const x1 = 258;
  const x2 = 404;
  const xDotsTop = 514;
  const xDotsBot = 438;
  const xm = 620;

  return (
    <svg
      className="ssc-svg"
      viewBox="0 0 740 340"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={ariaLabel}
    >
      {/* 図版背景 */}
      <rect
        x={6}
        y={6}
        width={728}
        height={328}
        rx={10}
        fill="var(--bg-sub)"
      />

      {/* 左上：出発形式 φ バッジ */}
      <g>
        <rect
          x={64}
          y={18}
          width={96}
          height={28}
          rx={14}
          fill="var(--bg-main)"
          stroke="var(--border)"
          strokeWidth={1.3}
        />
        <text
          x={112}
          y={37}
          textAnchor="middle"
          fontSize={14}
          fontWeight={700}
          fill="var(--text-main)"
          className="ssc-svg-text"
        >
          <tspan>出発 </tspan>
          <tspan className="ssc-svg-math-it" fontSize={15.5}>
            φ
          </tspan>
        </text>
        <line
          x1={112}
          y1={46}
          x2={112}
          y2={89}
          stroke="var(--text-sub)"
          strokeWidth={1.3}
          strokeDasharray="3 3"
        />
        <circle cx={112} cy={89} r={2.8} fill="var(--text-sub)" />
      </g>

      {/* 右上：上の道ピル（上水平＋右端の制限を含む） */}
      <g>
        <rect
          x={448}
          y={18}
          width={266}
          height={28}
          rx={14}
          fill="var(--p3-primary-soft)"
          stroke={upperColor}
          strokeWidth={1.2}
          strokeOpacity={0.55}
        />
        <text
          x={581}
          y={36.5}
          textAnchor="middle"
          fontSize={13.8}
          fontWeight={700}
          fill={upperColor}
          className="ssc-svg-text"
        >
          <tspan>上の道 </tspan>
          <tspan className="ssc-svg-math-it" fontSize={15}>
            B
          </tspan>
          <tspan className="ssc-svg-math-it" dy="3.5" fontSize={10.5}>
            ξ,
          </tspan>
          <tspan className="ssc-svg-math" fontSize={10.5}>
            Ψ
          </tspan>
          <tspan className="ssc-svg-math-it" dy="1.8" fontSize={8.5}>
            ξ
          </tspan>
          <tspan dy="-5.3">（総正定値）</tspan>
        </text>
      </g>

      {/* 2段をまとめる Ψ_ξ の弧（X₀→X₁→X₂） */}
      <g>
        <path
          d="M 140,91 L 140,76 Q 140,70 146,70 L 398,70 Q 404,70 404,76 L 404,91"
          fill="none"
          stroke={upperColor}
          strokeWidth={1.5}
          strokeDasharray="4 3"
          strokeOpacity={0.85}
        />
        <text
          x={272}
          y={61}
          textAnchor="middle"
          fontSize={14}
          fontWeight={700}
          fill={upperColor}
          className="ssc-svg-text ssc-svg-halo"
        >
          <tspan>2段まとめて </tspan>
          <tspan className="ssc-svg-math" fontSize={15}>
            Ψ
          </tspan>
          <tspan className="ssc-svg-math-it" dy="3.2" fontSize={11}>
            ξ
          </tspan>
        </text>
      </g>

      {/* 上段水平矢印：X₀ → X₁ → X₂ → … → Xₘ（青・実線） */}
      <PathArrow x1={x0 + 44} y1={yTop} x2={x1 - 45} y2={yTop} color={upperColor} />
      <PathArrow x1={x1 + 44} y1={yTop} x2={x2 - 45} y2={yTop} color={upperColor} />
      <PathArrow x1={x2 + 44} y1={yTop} x2={xDotsTop - 20} y2={yTop} color={upperColor} />
      <text
        x={xDotsTop}
        y={yTop + 6}
        textAnchor="middle"
        fontSize={22}
        fontWeight={700}
        fill={upperColor}
        className="ssc-svg-math"
      >
        …
      </text>
      <PathArrow x1={xDotsTop + 20} y1={yTop} x2={xm - 45} y2={yTop} color={upperColor} />

      {/* 左端の下向き縦矢印：X₀ → Y₀（Π、下の道・アンバー破線） */}
      <PathArrow
        x1={x0}
        y1={yTop + 28}
        x2={x0}
        y2={yBot - 29}
        color={lowerColor}
        dashed
      />
      <text
        x={x0 + 16}
        y={180}
        textAnchor="start"
        fontSize={21}
        fontWeight={700}
        fill={lowerColor}
        className="ssc-svg-math ssc-svg-halo"
      >
        Π
      </text>
      <text
        x={x0 + 16}
        y={200}
        textAnchor="start"
        fontSize={13}
        fill="var(--text-sub)"
        className="ssc-svg-text ssc-svg-halo"
      >
        <tspan>一般は </tspan>
        <tspan className="ssc-svg-math" fontSize={14}>
          Π
        </tspan>
        <tspan className="ssc-svg-math-it" dy="3" fontSize={10}>
          g,t
        </tspan>
        <tspan className="ssc-svg-math" dy="1.6" fontSize={8.5}>
          0
        </tspan>
      </text>

      {/* 右端の下向き縦矢印：Xₘ → Yₘ（制限、上の道・青実線） */}
      <PathArrow
        x1={xm}
        y1={yTop + 28}
        x2={xm}
        y2={yBot - 36}
        color={upperColor}
      />
      <text
        x={xm + 15}
        y={179}
        textAnchor="start"
        fontSize={16.5}
        fontWeight={700}
        fill={upperColor}
        className="ssc-svg-text ssc-svg-halo"
      >
        制限
      </text>
      <text
        x={xm + 15}
        y={198}
        textAnchor="start"
        fontSize={12.5}
        fontWeight={600}
        fill={upperColor}
        className="ssc-svg-text ssc-svg-halo"
      >
        （上の道）
      </text>

      {/* 下段水平矢印：Y₀ → Y₁ → … → Yₘ（アンバー・破線） */}
      <PathArrow
        x1={x0 + 44}
        y1={yBot}
        x2={x1 - 45}
        y2={yBot}
        color={lowerColor}
        dashed
      />
      <PathArrow
        x1={x1 + 44}
        y1={yBot}
        x2={xDotsBot - 22}
        y2={yBot}
        color={lowerColor}
        dashed
      />
      <text
        x={xDotsBot}
        y={yBot + 6}
        textAnchor="middle"
        fontSize={22}
        fontWeight={700}
        fill={lowerColor}
        className="ssc-svg-math"
      >
        …
      </text>
      <PathArrow
        x1={xDotsBot + 22}
        y1={yBot}
        x2={xm - 54}
        y2={yBot}
        color={lowerColor}
        dashed
      />

      {/* 下段水平合成ラベル ι_ξ */}
      <text
        x={xDotsBot}
        y={yBot - 25}
        textAnchor="middle"
        fontSize={20}
        fontWeight={700}
        fill={lowerColor}
        className="ssc-svg-halo"
      >
        <tspan className="ssc-svg-math-it">ι</tspan>
        <tspan className="ssc-svg-math-it" dy="3.8" fontSize={13.5}>
          ξ
        </tspan>
      </text>

      {/* 上段ノード群 */}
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

      {/* 下段ノード群（Yₘ は共通の終点として強調） */}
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

      {/* 下段注記帯 */}
      <text
        x={x0}
        y={312}
        textAnchor="middle"
        fontSize={13.5}
        fontWeight={600}
        fill="var(--text-sub)"
        className="ssc-svg-text"
      >
        不定値
      </text>

      <g>
        <rect
          x={270}
          y={294}
          width={172}
          height={28}
          rx={14}
          fill="var(--p3-amber-soft)"
          stroke={lowerColor}
          strokeWidth={1.2}
          strokeDasharray="5 3"
          strokeOpacity={0.75}
        />
        <text
          x={356}
          y={312.5}
          textAnchor="middle"
          fontSize={13.8}
          fontWeight={700}
          fill={lowerColor}
          className="ssc-svg-text"
        >
          <tspan>下の道：</tspan>
          <tspan className="ssc-svg-math" fontSize={14.8}>
            Π
          </tspan>
          <tspan> と </tspan>
          <tspan className="ssc-svg-math-it" fontSize={15}>
            ι
          </tspan>
          <tspan className="ssc-svg-math-it" dy="3.2" fontSize={10.5}>
            ξ
          </tspan>
        </text>
      </g>

      <g>
        <rect
          x={522}
          y={294}
          width={196}
          height={28}
          rx={14}
          fill="var(--p3-rose-soft)"
          stroke={endColor}
          strokeWidth={1.3}
          strokeOpacity={0.7}
        />
        <text
          x={620}
          y={312.5}
          textAnchor="middle"
          fontSize={13.5}
          fontWeight={700}
          fill={endColor}
          className="ssc-svg-text"
        >
          共通の終点（標準正定値）
        </text>
      </g>
    </svg>
  );
}

/* ============================================================================
 * 狭幅 SVG（X₀→…→Xₘ と Y₀→…→Yₘ の二端子簡略版・実幅 220px 想定）
 * ============================================================================ */

function CompactChainsSvg({ ariaLabel }: { readonly ariaLabel: string }) {
  const upperColor = 'var(--p3-primary)';
  const lowerColor = 'var(--p3-amber)';
  const endColor = 'var(--p3-rose)';

  const xLeft = 56;
  const xMid = 150;
  const xRight = 244;
  const yTop = 94;
  const yBot = 212;
  const nodeW = 72;
  const nodeH = 44;

  return (
    <svg
      className="ssc-svg"
      viewBox="0 0 300 286"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={ariaLabel}
    >
      {/* 図版背景 */}
      <rect
        x={3}
        y={3}
        width={294}
        height={280}
        rx={10}
        fill="var(--bg-sub)"
      />

      {/* 上端ピル：出発 φ / 上の道 */}
      <g>
        <rect
          x={14}
          y={13}
          width={90}
          height={26}
          rx={13}
          fill="var(--bg-main)"
          stroke="var(--border)"
          strokeWidth={1.2}
        />
        <text
          x={59}
          y={30.5}
          textAnchor="middle"
          fontSize={13.5}
          fontWeight={700}
          fill="var(--text-main)"
          className="ssc-svg-text"
        >
          <tspan>出発 </tspan>
          <tspan className="ssc-svg-math-it" fontSize={14.8}>
            φ
          </tspan>
        </text>
      </g>

      <g>
        <rect
          x={118}
          y={13}
          width={168}
          height={26}
          rx={13}
          fill="var(--p3-primary-soft)"
          stroke={upperColor}
          strokeWidth={1.2}
          strokeOpacity={0.6}
        />
        <text
          x={202}
          y={30.5}
          textAnchor="middle"
          fontSize={13.5}
          fontWeight={700}
          fill={upperColor}
          className="ssc-svg-text"
        >
          <tspan>上の道 </tspan>
          <tspan className="ssc-svg-math-it" fontSize={14.5}>
            B
          </tspan>
          <tspan className="ssc-svg-math-it" dy="3.2" fontSize={10}>
            ξ,
          </tspan>
          <tspan className="ssc-svg-math" fontSize={10}>
            Ψ
          </tspan>
          <tspan className="ssc-svg-math-it" dy="1.6" fontSize={8.2}>
            ξ
          </tspan>
        </text>
      </g>

      {/* 上段小注記：総正定値・2段で Ψ_ξ */}
      <text
        x={xMid}
        y={60}
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={700}
        fill={upperColor}
        className="ssc-svg-text"
      >
        <tspan>総正定値・2段で </tspan>
        <tspan className="ssc-svg-math" fontSize={13.5}>
          Ψ
        </tspan>
        <tspan className="ssc-svg-math-it" dy="2.8" fontSize={10}>
          ξ
        </tspan>
      </text>

      {/* 上段水平矢印：X₀ → … → Xₘ（青・実線） */}
      <PathArrow
        x1={xLeft + 39}
        y1={yTop}
        x2={xMid - 15}
        y2={yTop}
        color={upperColor}
        strokeWidth={2.7}
        headSize={8.4}
      />
      <text
        x={xMid}
        y={yTop + 6}
        textAnchor="middle"
        fontSize={20}
        fontWeight={700}
        fill={upperColor}
        className="ssc-svg-math"
      >
        …
      </text>
      <PathArrow
        x1={xMid + 15}
        y1={yTop}
        x2={xRight - 40}
        y2={yTop}
        color={upperColor}
        strokeWidth={2.7}
        headSize={8.4}
      />

      {/* 左端下向き縦矢印：X₀ → Y₀（Π、アンバー破線） */}
      <PathArrow
        x1={xLeft}
        y1={yTop + 26}
        x2={xLeft}
        y2={yBot - 26}
        color={lowerColor}
        dashed
        strokeWidth={2.7}
        headSize={8.4}
        dashPattern="6 3.5"
      />
      <text
        x={xLeft + 12}
        y={145}
        textAnchor="start"
        fontSize={19}
        fontWeight={700}
        fill={lowerColor}
        className="ssc-svg-math ssc-svg-halo"
      >
        Π
      </text>
      <text
        x={xLeft + 12}
        y={162}
        textAnchor="start"
        fontSize={11.5}
        fill="var(--text-sub)"
        className="ssc-svg-text ssc-svg-halo"
      >
        <tspan>一般は </tspan>
        <tspan className="ssc-svg-math" fontSize={12.5}>
          Π
        </tspan>
        <tspan className="ssc-svg-math-it" dy="2.8" fontSize={9}>
          g,t
        </tspan>
        <tspan className="ssc-svg-math" dy="1.4" fontSize={7.8}>
          0
        </tspan>
      </text>

      {/* 右端下向き縦矢印：Xₘ → Yₘ（制限、青実線） */}
      <PathArrow
        x1={xRight}
        y1={yTop + 26}
        x2={xRight}
        y2={yBot - 31}
        color={upperColor}
        strokeWidth={2.7}
        headSize={8.4}
      />
      <text
        x={xRight - 12}
        y={156}
        textAnchor="end"
        fontSize={15.5}
        fontWeight={700}
        fill={upperColor}
        className="ssc-svg-text ssc-svg-halo"
      >
        制限
      </text>

      {/* 下段水平矢印：Y₀ → … → Yₘ（アンバー・破線） */}
      <PathArrow
        x1={xLeft + 39}
        y1={yBot}
        x2={xMid - 15}
        y2={yBot}
        color={lowerColor}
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
        fill={lowerColor}
        className="ssc-svg-math"
      >
        …
      </text>
      <PathArrow
        x1={xMid + 15}
        y1={yBot}
        x2={xRight - 45}
        y2={yBot}
        color={lowerColor}
        dashed
        strokeWidth={2.7}
        headSize={8.4}
        dashPattern="6 3.5"
      />

      {/* 下段水平合成ラベル ι_ξ */}
      <text
        x={xMid}
        y={192}
        textAnchor="middle"
        fontSize={18}
        fontWeight={700}
        fill={lowerColor}
        className="ssc-svg-halo"
      >
        <tspan className="ssc-svg-math-it">ι</tspan>
        <tspan className="ssc-svg-math-it" dy="3.4" fontSize={12}>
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

      {/* 下段ノード（Yₘ を共通の終点として強調） */}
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
        width={74}
        height={46}
        symbol="Y"
        sub="m"
        subItalic
        tone="end"
        fontSize={21.5}
        subFontSize={14}
      />

      {/* 下端ピル：下の道 / 共通の終点 */}
      <g>
        <rect
          x={14}
          y={248}
          width={136}
          height={26}
          rx={13}
          fill="var(--p3-amber-soft)"
          stroke={lowerColor}
          strokeWidth={1.2}
          strokeDasharray="4.5 3"
          strokeOpacity={0.8}
        />
        <text
          x={82}
          y={265.5}
          textAnchor="middle"
          fontSize={12.8}
          fontWeight={700}
          fill={lowerColor}
          className="ssc-svg-text"
        >
          <tspan>下の道：</tspan>
          <tspan className="ssc-svg-math" fontSize={13.8}>
            Π
          </tspan>
          <tspan> と </tspan>
          <tspan className="ssc-svg-math-it" fontSize={14}>
            ι
          </tspan>
          <tspan className="ssc-svg-math-it" dy="3" fontSize={10}>
            ξ
          </tspan>
        </text>
      </g>

      <g>
        <rect
          x={160}
          y={248}
          width={126}
          height={26}
          rx={13}
          fill="var(--p3-rose-soft)"
          stroke={endColor}
          strokeWidth={1.25}
          strokeOpacity={0.75}
        />
        <text
          x={223}
          y={265.5}
          textAnchor="middle"
          fontSize={12.8}
          fontWeight={700}
          fill={endColor}
          className="ssc-svg-text"
        >
          共通の終点
        </text>
      </g>
    </svg>
  );
}

/* ============================================================================
 * メイン静止図コンポーネント：fig-52-01（二本のテータリフト鎖と終点での比較）
 * ============================================================================ */

export function SeesawChainsFigure() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const containerWidth = useContainerWidth(wrapRef, 680);
  const isCompact = containerWidth < 600;

  const svgAriaLabel =
    '二本のテータリフト鎖の比較図。左上の出発点 X0（分岐出発形式 φ）から二つの道が共通の終点 Ym へ向かう。' +
    '上の道 B_{ξ, Ψ_ξ} は実線で、総正定値の水平鎖 X0→X1→X2→…→Xm（2段まとめて Ψ_ξ）を進み、右端 Xm から Ym へ下向き矢印「制限」で降りる。' +
    '下の道は破線で、左端 X0 から Y0 へ下向き矢印 Π（一般は Π_{g, t0}）で降りたあと、不定値から標準正定値への水平鎖 Y0→Y1→…→Ym を ι_ξ で進む。' +
    '中間段には上下の縦矢印は一切なく、右下の Ym が共通の終点として強調されている。';

  return (
    <PartThreeFigure
      ariaLabel="静止図 52.1 二本のテータリフト鎖と終点での比較"
      title="静止図 52.1　二本のテータリフト鎖と終点での比較"
      subtitle={
        <>
          出発点 <MathInline tex="X_0" /> の分岐出発形式 <MathInline tex="\varphi" /> から二つの道をたどり、共通の終点 <MathInline tex="Y_m" /> で比べます（中間に縦矢印はありません）。
        </>
      }
      disclaimer={
        <>
          構造を比較するための模式図です。等式や定数 <MathInline tex="c_{\mathrm{ss}}" /> の存在、各像の非零性・単射性は図からは従いません。
        </>
      }
    >
      <div ref={wrapRef} className="ssc-wrap">
        <div className="ssc-panel">
          {isCompact ? (
            <CompactChainsSvg ariaLabel={svgAriaLabel} />
          ) : (
            <FullChainsSvg ariaLabel={svgAriaLabel} />
          )}
        </div>

        <div className="ssc-bottom-grid">
          {/* 左カード：記号と道の凡例 */}
          <div className="ssc-card">
            <h5 className="ssc-card-title">記号と道の見方</h5>
            <ul className="ssc-legend-list">
              <li className="ssc-legend-item">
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
                    stroke="var(--p3-primary)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <polygon points="26,8 19,4.2 21,8 19,11.8" fill="var(--p3-primary)" />
                </svg>
                <span className="ssc-legend-body">
                  <span className="ssc-legend-strong">
                    上の道 <MathInline tex="B_{\xi,\Psi_\xi}" />（実線）：
                  </span>
                  総正定値の上水平鎖（<MathInline tex="2" />段をまとめて{' '}
                  <MathInline tex="\Psi_\xi" />）と右端の制限{' '}
                  <MathInline tex="X_m \to Y_m" /> を含む。
                </span>
              </li>

              <li className="ssc-legend-item">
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
                    stroke="var(--p3-amber)"
                    strokeWidth="2.6"
                    strokeDasharray="4.8 3"
                    strokeLinecap="round"
                  />
                  <polygon points="26,8 19,4.2 21,8 19,11.8" fill="var(--p3-amber)" />
                </svg>
                <span className="ssc-legend-body">
                  <span className="ssc-legend-strong">下の道（破線）：</span>
                  左端の縦写像 <MathInline tex="\Pi" />（一般は{' '}
                  <MathInline tex="\Pi_{g,t_0}" />）と下水平鎖{' '}
                  <MathInline tex="\iota_\xi" />（不定値 <MathInline tex="Y_0" /> から標準正定値{' '}
                  <MathInline tex="Y_m" />）。
                </span>
              </li>

              <li className="ssc-legend-item">
                <svg
                  className="ssc-swatch-svg"
                  viewBox="0 0 28 16"
                  aria-hidden="true"
                  focusable="false"
                >
                  <rect
                    x="3"
                    y="1.5"
                    width="22"
                    height="13"
                    rx="4"
                    fill="var(--p3-rose-soft)"
                    stroke="var(--p3-rose)"
                    strokeWidth="1.1"
                    strokeOpacity="0.65"
                  />
                  <rect
                    x="5.5"
                    y="3.5"
                    width="17"
                    height="9"
                    rx="2.5"
                    fill="var(--p3-rose-soft)"
                    stroke="var(--p3-rose)"
                    strokeWidth="1.6"
                  />
                </svg>
                <span className="ssc-legend-body">
                  <span className="ssc-legend-strong">空間の略記と段数：</span>
                  <MathInline tex="X_j, Y_j" /> は保型形式空間の略記（出発{' '}
                  <MathInline tex="\varphi \in \mathcal{A}_0^{\mathrm{ram}}(X_0)" />、
                  <MathInline tex="Y_0" /> は <MathInline tex="\mathcal{P}(Y_0)" />、終点{' '}
                  <MathInline tex="Y_m" /> は <MathInline tex="\mathcal{A}(Y_m)" />、
                  <MathInline tex="m" /> は十分大きな正偶数）。
                </span>
              </li>
            </ul>
          </div>

          {/* 右カード：終点での比較（定理 52.2） */}
          <div className="ssc-card">
            <h5 className="ssc-card-title">終点での比較（定理 52.2）</h5>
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
                <MathInline tex="c_{\mathrm{ss}} \neq 0" />（
                <MathInline tex="\xi, \varphi" /> に依存しない定数）、
                <MathInline tex="\varphi \in \mathcal{A}_0^{\mathrm{ram}}(X_0)" />
              </p>
            </div>

            <ul className="ssc-compare-notes">
              <li>
                <span className="ssc-dot is-lower" aria-hidden="true" />
                <span>
                  左辺 <MathInline tex="\iota_\xi(\Pi_{g,t_0}\varphi)" /> は左端{' '}
                  <MathInline tex="\Pi_{g,t_0}" /> と下水平鎖 <MathInline tex="\iota_\xi" /> の合成。
                </span>
              </li>
              <li>
                <span className="ssc-dot is-upper" aria-hidden="true" />
                <span>
                  右辺 <MathInline tex="B_{\xi,\Psi_\xi}\varphi" /> は上水平鎖と右端の制限{' '}
                  <MathInline tex="X_m \to Y_m" /> までをまとめた合成。
                </span>
              </li>
              <li>
                <span className="ssc-dot is-end" aria-hidden="true" />
                <span>
                  両者は共通の終点 <MathInline tex="\mathcal{A}(Y_m)" /> で比較される。
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </PartThreeFigure>
  );
}
