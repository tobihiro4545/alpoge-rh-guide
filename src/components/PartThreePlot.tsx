import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject
} from 'react';
import './PartThreePlot.css';

/* ============================================================================
 * 第IV部以降 共通数値ユーティリティ
 * ============================================================================ */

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

export function toSuperscript(n: number | string): string {
  return String(n)
    .split('')
    .map((ch) => SUPERSCRIPT_MAP[ch] ?? ch)
    .join('');
}

export function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/**
 * 正規化 sinc 関数 sin(πu)/(πu)。u ≈ 0 では 4 次テイラー展開で 0/0 除算を回避する。
 */
export function normalizedSinc(u: number): number {
  const au = Math.abs(u);
  if (au < 1e-4) {
    const z2 = Math.PI * Math.PI * u * u;
    return 1 - z2 / 6 + (z2 * z2) / 120;
  }
  const pu = Math.PI * u;
  return Math.sin(pu) / pu;
}

/**
 * 誤差関数 erf(x) の有理近似（Abramowitz & Stegun 7.1.26、最大絶対誤差 < 1.5×10⁻⁷）。
 */
export function erfApprox(x: number): number {
  if (!Number.isFinite(x)) return x > 0 ? 1 : x < 0 ? -1 : Number.NaN;
  if (x === 0) return 0;
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  if (ax > 6) return sign;
  const t = 1 / (1 + 0.3275911 * ax);
  const poly =
    t *
    (0.254829592 +
      t *
        (-0.284496736 +
          t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  return sign * (1 - poly * Math.exp(-ax * ax));
}

export function formatSigned(val: number, digits = 4): string {
  if (val === Number.POSITIVE_INFINITY) return '+∞';
  if (val === Number.NEGATIVE_INFINITY) return '−∞';
  if (!Number.isFinite(val)) return '—';
  const thresh = 0.5 * Math.pow(10, -digits);
  const clean = Math.abs(val) < thresh ? 0 : val;
  const sign = clean < 0 ? '−' : '';
  return `${sign}${Math.abs(clean).toFixed(digits)}`;
}

export function formatAxisTick(v: number): string {
  if (!Number.isFinite(v)) return '';
  if (Math.abs(v) < 1e-9) return '0';
  const sign = v < 0 ? '−' : '';
  const av = Math.abs(v);
  if (Math.abs(av - Math.round(av)) < 1e-6) return `${sign}${Math.round(av)}`;
  if (Math.abs(av * 10 - Math.round(av * 10)) < 1e-5) return `${sign}${av.toFixed(1)}`;
  if (Math.abs(av * 100 - Math.round(av * 100)) < 1e-4) return `${sign}${av.toFixed(2)}`;
  return `${sign}${av.toFixed(3)}`;
}

export function formatScientific(val: number, digits = 2): string {
  if (val === Number.POSITIVE_INFINITY) return '∞';
  if (val === Number.NEGATIVE_INFINITY) return '−∞';
  if (!Number.isFinite(val)) return '—';
  if (val === 0) return '0';
  const av = Math.abs(val);
  const sign = val < 0 ? '−' : '';
  if (av < 1e-14) return '< 10⁻¹⁴';
  if (av >= 1e-3 && av < 1e4) {
    return `${sign}${av.toFixed(Math.max(digits, 4))}`;
  }
  const exp = Math.floor(Math.log10(av));
  const mant = av / Math.pow(10, exp);
  return `${sign}${mant.toFixed(digits)} × 10${toSuperscript(exp)}`;
}

/**
 * 倍精度浮動小数点でアンダーフローする理論尾部（例：2 t^{-1/2} e^{-20π}）を
 * 常用対数 log10Val から指数表記へ整形する。
 */
export function formatLog10Magnitude(log10Val: number, digits = 2): string {
  if (!Number.isFinite(log10Val)) return '—';
  const exp = Math.floor(log10Val);
  const mant = Math.pow(10, log10Val - exp);
  return `${mant.toFixed(digits)} × 10${toSuperscript(exp)}`;
}

export function useContainerWidth(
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
 * 共通レイアウト・カード・凡例部品
 * ============================================================================ */

export type PartThreeColumnRatio = '1:1' | '3:2' | '1:0';
export type PartThreeColorToken =
  | 'primary'
  | 'secondary'
  | 'rose'
  | 'amber'
  | 'violet'
  | 'warn'
  | 'muted';

const COLOR_VAR: Record<PartThreeColorToken, string> = {
  primary: 'var(--p3-primary)',
  secondary: 'var(--p3-secondary)',
  rose: 'var(--p3-rose)',
  amber: 'var(--p3-amber)',
  violet: 'var(--p3-violet)',
  warn: 'var(--p3-warn)',
  muted: 'var(--p3-muted)'
};

const SOFT_COLOR_VAR: Record<PartThreeColorToken, string> = {
  primary: 'var(--p3-primary-soft)',
  secondary: 'var(--p3-secondary-soft)',
  rose: 'var(--p3-rose-soft)',
  amber: 'var(--p3-amber-soft)',
  violet: 'var(--p3-violet-soft)',
  warn: 'var(--p3-rose-soft)',
  muted: 'var(--p3-muted-soft)'
};

export interface LegendItem {
  readonly id: string;
  readonly kind: 'line' | 'dashed' | 'dotted' | 'bar' | 'bar-soft' | 'dot' | 'ring' | 'band';
  readonly color: PartThreeColorToken;
  readonly label: ReactNode;
}

export function PartThreeLegend({ items }: { readonly items: readonly LegendItem[] }) {
  if (items.length === 0) return null;
  return (
    <div className="p3-legend" aria-label="凡例">
      {items.map((item) => {
        const strokeColor = COLOR_VAR[item.color];
        const softColor = SOFT_COLOR_VAR[item.color];
        let swatch: ReactNode;
        if (item.kind === 'line') {
          swatch = <span className="p3-swatch-line" style={{ backgroundColor: strokeColor }} />;
        } else if (item.kind === 'dashed') {
          swatch = <span className="p3-swatch-dashed" style={{ color: strokeColor }} />;
        } else if (item.kind === 'dotted') {
          swatch = <span className="p3-swatch-dotted" style={{ color: strokeColor }} />;
        } else if (item.kind === 'bar') {
          swatch = <span className="p3-swatch-bar" style={{ backgroundColor: strokeColor }} />;
        } else if (item.kind === 'bar-soft') {
          swatch = (
            <span
              className="p3-swatch-bar-soft"
              style={{ color: strokeColor, backgroundColor: softColor }}
            />
          );
        } else if (item.kind === 'dot') {
          swatch = <span className="p3-swatch-dot" style={{ backgroundColor: strokeColor }} />;
        } else if (item.kind === 'ring') {
          swatch = <span className="p3-swatch-ring" style={{ color: strokeColor }} />;
        } else {
          swatch = (
            <span
              className="p3-swatch-band"
              style={{ color: strokeColor, backgroundColor: softColor }}
            />
          );
        }
        return (
          <span key={item.id} className="p3-legend-item">
            {swatch}
            <span>{item.label}</span>
          </span>
        );
      })}
    </div>
  );
}

export function PartThreeColumns({
  placement,
  ratio,
  children
}: {
  readonly placement: 'top' | 'bottom';
  readonly ratio: PartThreeColumnRatio;
  readonly children: ReactNode;
}) {
  const ratioClass =
    ratio === '1:1' ? 'is-ratio-1-1' : ratio === '3:2' ? 'is-ratio-3-2' : 'is-ratio-1-0';
  return <div className={`p3-grid is-${placement} ${ratioClass}`}>{children}</div>;
}

export function PartThreePlotCard({
  heading,
  note,
  legend,
  children
}: {
  readonly heading: ReactNode;
  readonly note?: ReactNode;
  readonly legend?: readonly LegendItem[];
  readonly children: ReactNode;
}) {
  return (
    <div className="p3-plot-card">
      <div className="p3-plot-head">
        <span className="p3-plot-heading">{heading}</span>
        {note ? <span className="p3-plot-note">{note}</span> : null}
      </div>
      {children}
      {legend ? <PartThreeLegend items={legend} /> : null}
    </div>
  );
}

export function PartThreeFigure({
  ariaLabel,
  title,
  subtitle,
  toolbar,
  disclaimer,
  questions,
  children
}: {
  readonly ariaLabel: string;
  readonly title: ReactNode;
  readonly subtitle: ReactNode;
  readonly toolbar?: ReactNode;
  readonly disclaimer: ReactNode;
  readonly questions?: readonly ReactNode[];
  readonly children: ReactNode;
}) {
  return (
    <section className="p3-fig" aria-label={ariaLabel}>
      <div className="p3-head">
        <h4 className="p3-title">{title}</h4>
        <p className="p3-sub">{subtitle}</p>
      </div>
      {toolbar}
      {children}
      {questions && questions.length > 0 ? (
        <div className="p3-questions-box">
          <p className="p3-questions-title">観察のポイント</p>
          <ol className="p3-questions-list">
            {questions.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ol>
        </div>
      ) : null}
      <p className="p3-disclaimer">{disclaimer}</p>
    </section>
  );
}

/* ============================================================================
 * 共通 2D 連続曲線プロット（CartesianPlot）
 * ============================================================================ */

export interface PlotSeries {
  readonly id: string;
  readonly points: readonly (readonly [number, number] | null)[];
  readonly color: PartThreeColorToken;
  readonly strokeWidth?: number;
  readonly dash?: string;
  readonly opacity?: number;
  readonly areaToZero?: boolean;
}

export interface PlotGuideLine {
  readonly id: string;
  readonly value: number;
  readonly color: PartThreeColorToken;
  readonly dash?: string;
  readonly strokeWidth?: number;
  readonly opacity?: number;
  readonly label?: string;
}

export interface PlotBand {
  readonly id: string;
  readonly x0: number;
  readonly x1: number;
  readonly color: PartThreeColorToken;
  readonly label?: string;
}

export interface PlotMarker {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly color: PartThreeColorToken;
  readonly kind: 'dot' | 'ring' | 'diamond';
  readonly radius?: number;
  readonly label?: string;
  readonly labelDx?: number;
  readonly labelDy?: number;
}

function buildPolylinePaths(
  points: readonly (readonly [number, number] | null)[],
  mapX: (x: number) => number,
  mapY: (y: number) => number,
  yMin: number,
  yMax: number
): string[] {
  const paths: string[] = [];
  let current: string[] = [];
  const ySpan = Math.max(1e-9, yMax - yMin);
  const clipLo = yMin - ySpan * 2.5;
  const clipHi = yMax + ySpan * 2.5;

  const flush = () => {
    if (current.length >= 2) {
      paths.push(current.join(' '));
    }
    current = [];
  };

  for (const pt of points) {
    if (pt === null || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) {
      flush();
      continue;
    }
    const cx = mapX(pt[0]);
    const cy = mapY(clamp(pt[1], clipLo, clipHi));
    const cmd = current.length === 0 ? 'M' : 'L';
    current.push(`${cmd}${cx.toFixed(2)},${cy.toFixed(2)}`);
  }
  flush();
  return paths;
}

function buildAreaPaths(
  points: readonly (readonly [number, number] | null)[],
  mapX: (x: number) => number,
  mapY: (y: number) => number,
  yMin: number,
  yMax: number
): string[] {
  const baselineY = mapY(clamp(0, yMin, yMax));
  const ySpan = Math.max(1e-9, yMax - yMin);
  const clipLo = yMin - ySpan * 2.5;
  const clipHi = yMax + ySpan * 2.5;
  const areas: string[] = [];
  let seg: Array<[number, number]> = [];

  const flush = () => {
    if (seg.length >= 2) {
      const firstX = seg[0][0];
      const lastX = seg[seg.length - 1][0];
      const cmds = [
        `M${firstX.toFixed(2)},${baselineY.toFixed(2)}`,
        ...seg.map(([px, py]) => `L${px.toFixed(2)},${py.toFixed(2)}`),
        `L${lastX.toFixed(2)},${baselineY.toFixed(2)}`,
        'Z'
      ];
      areas.push(cmds.join(' '));
    }
    seg = [];
  };

  for (const pt of points) {
    if (pt === null || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) {
      flush();
      continue;
    }
    seg.push([mapX(pt[0]), mapY(clamp(pt[1], clipLo, clipHi))]);
  }
  flush();
  return areas;
}

export function CartesianPlot({
  ariaLabel,
  xDomain,
  yDomain,
  xTicks,
  yTicks,
  formatXTick = formatAxisTick,
  formatYTick = formatAxisTick,
  xLabel,
  yLabel,
  height = 248,
  bands,
  hLines,
  vLines,
  series,
  markers
}: {
  readonly ariaLabel: string;
  readonly xDomain: readonly [number, number];
  readonly yDomain: readonly [number, number];
  readonly xTicks: readonly number[];
  readonly yTicks: readonly number[];
  readonly formatXTick?: (v: number) => string;
  readonly formatYTick?: (v: number) => string;
  readonly xLabel?: string;
  readonly yLabel?: string;
  readonly height?: number;
  readonly bands?: readonly PlotBand[];
  readonly hLines?: readonly PlotGuideLine[];
  readonly vLines?: readonly PlotGuideLine[];
  readonly series: readonly PlotSeries[];
  readonly markers?: readonly PlotMarker[];
}) {
  const uid = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const width = useContainerWidth(wrapRef, 420);
  const isCompact = width < 330;

  const geom = useMemo(() => {
    const W = isCompact ? 310 : 450;
    const H = (isCompact ? Math.round(height * 0.92) : height) + 6;
    const padL = isCompact ? 42 : 48;
    const padR = isCompact ? 14 : 18;
    const padT = 18;
    const padB = xLabel ? 44 : 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const [xMin, xMax] = xDomain;
    const [yMin, yMax] = yDomain;
    const xSpan = Math.max(1e-12, xMax - xMin);
    const ySpan = Math.max(1e-12, yMax - yMin);
    const mapX = (x: number) => padL + ((x - xMin) / xSpan) * plotW;
    const mapY = (y: number) => padT + ((yMax - y) / ySpan) * plotH;
    const tickFs = isCompact ? 10 : 10.8;
    const labelFs = isCompact ? 10.5 : 11.4;
    return { W, H, padL, padR, padT, padB, plotW, plotH, xMin, xMax, yMin, yMax, mapX, mapY, tickFs, labelFs };
  }, [isCompact, height, xDomain, yDomain, xLabel]);

  const clipId = `${uid}-cplot`;
  const showXAxisLine = geom.yMin <= 0 && geom.yMax >= 0;
  const showYAxisLine = geom.xMin <= 0 && geom.xMax >= 0;

  // 狭幅時は X 目盛りを間引いて重なりを防ぐ
  const visibleXTicks = useMemo(() => {
    if (!isCompact || xTicks.length <= 5) return xTicks;
    return xTicks.filter((_, idx) => idx === 0 || idx === xTicks.length - 1 || idx % 2 === 0);
  }, [isCompact, xTicks]);

  return (
    <div ref={wrapRef} className="p3-svg-wrap">
      <svg
        className="p3-svg"
        viewBox={`0 0 ${geom.W} ${geom.H}`}
        role="img"
        aria-label={ariaLabel}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} />
          </clipPath>
        </defs>

        {/* プロット背景 */}
        <rect
          x={geom.padL}
          y={geom.padT}
          width={geom.plotW}
          height={geom.plotH}
          fill="var(--bg-sub)"
        />

        {/* 縦グリッド・X 目盛り */}
        {xTicks.map((xv, i) => {
          const px = geom.mapX(xv);
          if (px < geom.padL - 1 || px > geom.padL + geom.plotW + 1) return null;
          const isZero = Math.abs(xv) < 1e-9;
          return (
            <line
              key={`xg-${i}`}
              x1={px}
              y1={geom.padT}
              x2={px}
              y2={geom.padT + geom.plotH}
              stroke={isZero ? 'var(--p3-axis)' : 'var(--p3-grid)'}
              strokeWidth={isZero ? 1.25 : 1}
            />
          );
        })}

        {/* 横グリッド・Y 目盛り */}
        {yTicks.map((yv, i) => {
          const py = geom.mapY(yv);
          if (py < geom.padT - 1 || py > geom.padT + geom.plotH + 1) return null;
          const isZero = Math.abs(yv) < 1e-9;
          return (
            <g key={`yg-${i}`}>
              <line
                x1={geom.padL}
                y1={py}
                x2={geom.padL + geom.plotW}
                y2={py}
                stroke={isZero ? 'var(--p3-axis)' : 'var(--p3-grid)'}
                strokeWidth={isZero ? 1.25 : 1}
              />
              <text
                x={geom.padL - 6}
                y={py + 3.5}
                textAnchor="end"
                fontSize={geom.tickFs}
                fill="var(--text-sub)"
              >
                {formatYTick(yv)}
              </text>
            </g>
          );
        })}

        {/* クリップ領域内の要素 */}
        <g clipPath={`url(#${clipId})`}>
          {/* 帯（標準偏差区間・拡大領域など） */}
          {bands?.map((band) => {
            const x0 = geom.mapX(Math.min(band.x0, band.x1));
            const x1 = geom.mapX(Math.max(band.x0, band.x1));
            const bw = Math.max(0, x1 - x0);
            return (
              <g key={band.id}>
                <rect
                  x={x0}
                  y={geom.padT}
                  width={bw}
                  height={geom.plotH}
                  fill={SOFT_COLOR_VAR[band.color]}
                />
                <line
                  x1={x0}
                  y1={geom.padT}
                  x2={x0}
                  y2={geom.padT + geom.plotH}
                  stroke={COLOR_VAR[band.color]}
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  opacity={0.7}
                />
                <line
                  x1={x1}
                  y1={geom.padT}
                  x2={x1}
                  y2={geom.padT + geom.plotH}
                  stroke={COLOR_VAR[band.color]}
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  opacity={0.7}
                />
              </g>
            );
          })}

          {/* 0 基準軸（目盛りに 0 がない場合も明示） */}
          {showXAxisLine ? (
            <line
              x1={geom.padL}
              y1={geom.mapY(0)}
              x2={geom.padL + geom.plotW}
              y2={geom.mapY(0)}
              stroke="var(--p3-axis)"
              strokeWidth={1.25}
            />
          ) : null}
          {showYAxisLine ? (
            <line
              x1={geom.mapX(0)}
              y1={geom.padT}
              x2={geom.mapX(0)}
              y2={geom.padT + geom.plotH}
              stroke="var(--p3-axis)"
              strokeWidth={1.25}
            />
          ) : null}

          {/* 水平ガイドライン */}
          {hLines?.map((hl) => {
            const py = geom.mapY(hl.value);
            return (
              <g key={hl.id}>
                <line
                  x1={geom.padL}
                  y1={py}
                  x2={geom.padL + geom.plotW}
                  y2={py}
                  stroke={COLOR_VAR[hl.color]}
                  strokeWidth={hl.strokeWidth ?? 1.2}
                  strokeDasharray={hl.dash ?? '5 3'}
                  opacity={hl.opacity ?? 0.82}
                />
                {hl.label ? (
                  <text
                    x={geom.padL + geom.plotW - 5}
                    y={clamp(py - 4, geom.padT + 11, geom.padT + geom.plotH - 4)}
                    textAnchor="end"
                    fontSize={geom.tickFs - 0.6}
                    fontWeight={600}
                    fill={COLOR_VAR[hl.color]}
                  >
                    {hl.label}
                  </text>
                ) : null}
              </g>
            );
          })}

          {/* 垂直ガイドライン */}
          {vLines?.map((vl) => {
            const px = geom.mapX(vl.value);
            return (
              <g key={vl.id}>
                <line
                  x1={px}
                  y1={geom.padT}
                  x2={px}
                  y2={geom.padT + geom.plotH}
                  stroke={COLOR_VAR[vl.color]}
                  strokeWidth={vl.strokeWidth ?? 1.2}
                  strokeDasharray={vl.dash ?? '4 3'}
                  opacity={vl.opacity ?? 0.8}
                />
                {vl.label ? (
                  <text
                    x={clamp(px + 4, geom.padL + 4, geom.padL + geom.plotW - 4)}
                    y={geom.padT + 12}
                    textAnchor={px > geom.padL + geom.plotW * 0.72 ? 'end' : 'start'}
                    fontSize={geom.tickFs - 0.6}
                    fontWeight={600}
                    fill={COLOR_VAR[vl.color]}
                  >
                    {vl.label}
                  </text>
                ) : null}
              </g>
            );
          })}

          {/* 面積塗り（areaToZero 指定系列） */}
          {series.map((s) => {
            if (!s.areaToZero) return null;
            const areas = buildAreaPaths(s.points, geom.mapX, geom.mapY, geom.yMin, geom.yMax);
            return areas.map((d, idx) => (
              <path
                key={`${s.id}-area-${idx}`}
                d={d}
                fill={SOFT_COLOR_VAR[s.color]}
                stroke="none"
              />
            ));
          })}

          {/* 折れ線曲線 */}
          {series.map((s) => {
            const paths = buildPolylinePaths(s.points, geom.mapX, geom.mapY, geom.yMin, geom.yMax);
            return paths.map((d, idx) => (
              <path
                key={`${s.id}-path-${idx}`}
                d={d}
                fill="none"
                stroke={COLOR_VAR[s.color]}
                strokeWidth={s.strokeWidth ?? 2.1}
                strokeDasharray={s.dash}
                strokeLinejoin="round"
                strokeLinecap="round"
                opacity={s.opacity ?? 1}
              />
            ));
          })}

          {/* マーカー（中点・左右極限の白丸・現在点など） */}
          {markers?.map((m) => {
            const px = geom.mapX(m.x);
            const py = geom.mapY(m.y);
            const r = m.radius ?? 4.2;
            const c = COLOR_VAR[m.color];
            return (
              <g key={m.id}>
                {m.kind === 'dot' ? (
                  <circle cx={px} cy={py} r={r} fill={c} stroke="var(--bg-main)" strokeWidth={1.4} />
                ) : m.kind === 'ring' ? (
                  <circle cx={px} cy={py} r={r} fill="var(--bg-main)" stroke={c} strokeWidth={1.9} />
                ) : (
                  <polygon
                    points={`${px},${py - r - 0.8} ${px + r + 0.8},${py} ${px},${py + r + 0.8} ${px - r - 0.8},${py}`}
                    fill={c}
                    stroke="var(--bg-main)"
                    strokeWidth={1.3}
                  />
                )}
                {m.label ? (
                  <text
                    x={px + (m.labelDx ?? 7)}
                    y={py + (m.labelDy ?? -6)}
                    fontSize={geom.tickFs - 0.4}
                    fontWeight={700}
                    fill={c}
                  >
                    {m.label}
                  </text>
                ) : null}
              </g>
            );
          })}
        </g>

        {/* プロット外枠 */}
        <rect
          x={geom.padL}
          y={geom.padT}
          width={geom.plotW}
          height={geom.plotH}
          fill="none"
          stroke="var(--border)"
          strokeWidth={1}
        />

        {/* X 目盛りラベル */}
        {visibleXTicks.map((xv, i) => {
          const px = geom.mapX(xv);
          if (px < geom.padL - 1 || px > geom.padL + geom.plotW + 1) return null;
          return (
            <text
              key={`xl-${i}`}
              x={px}
              y={geom.padT + geom.plotH + 21}
              textAnchor="middle"
              fontSize={geom.tickFs}
              fill="var(--text-sub)"
            >
              {formatXTick(xv)}
            </text>
          );
        })}

        {/* 軸ラベル */}
        {xLabel ? (
          <text
            x={geom.padL + geom.plotW / 2}
            y={geom.H - 5}
            textAnchor="middle"
            fontSize={geom.labelFs}
            fill="var(--text-sub)"
            className="p3-svg-math"
          >
            {xLabel}
          </text>
        ) : null}
        {yLabel ? (
          <text
            x={geom.padL + 6}
            y={geom.padT - 5}
            textAnchor="start"
            fontSize={geom.labelFs - 0.4}
            fill="var(--text-sub)"
            className="p3-svg-math"
          >
            {yLabel}
          </text>
        ) : null}
      </svg>
    </div>
  );
}

/* ============================================================================
 * 共通 離散格子棒グラフ（DiscreteBarPlot）
 * ============================================================================ */

export interface DiscreteBarItem {
  readonly index: number;
  readonly value: number;
  readonly highlighted: boolean;
  readonly color: PartThreeColorToken;
}

export function DiscreteBarPlot({
  ariaLabel,
  bars,
  yDomain,
  yTicks,
  xLabel,
  yLabel,
  cutoffRadius,
  height = 248,
  formatYTick = formatAxisTick
}: {
  readonly ariaLabel: string;
  readonly bars: readonly DiscreteBarItem[];
  readonly yDomain: readonly [number, number];
  readonly yTicks: readonly number[];
  readonly xLabel?: string;
  readonly yLabel?: string;
  readonly cutoffRadius?: number;
  readonly height?: number;
  readonly formatYTick?: (v: number) => string;
}) {
  const uid = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const width = useContainerWidth(wrapRef, 420);
  const isCompact = width < 330;

  const geom = useMemo(() => {
    const W = isCompact ? 310 : 450;
    const H = (isCompact ? Math.round(height * 0.92) : height) + 6;
    const padL = isCompact ? 42 : 48;
    const padR = isCompact ? 14 : 18;
    const padT = 18;
    const padB = xLabel ? 44 : 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const minIdx = bars.length > 0 ? bars[0].index : -10;
    const maxIdx = bars.length > 0 ? bars[bars.length - 1].index : 10;
    const xMin = minIdx - 0.7;
    const xMax = maxIdx + 0.7;
    const [yMin, yMax] = yDomain;
    const mapX = (x: number) => padL + ((x - xMin) / Math.max(1e-9, xMax - xMin)) * plotW;
    const mapY = (y: number) => padT + ((yMax - y) / Math.max(1e-9, yMax - yMin)) * plotH;
    const tickFs = isCompact ? 10 : 10.8;
    const labelFs = isCompact ? 10.5 : 11.4;
    const barW = Math.max(2.6, Math.min(14, (plotW / Math.max(1, bars.length)) * 0.72));
    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      minIdx,
      maxIdx,
      yMin,
      yMax,
      mapX,
      mapY,
      tickFs,
      labelFs,
      barW
    };
  }, [isCompact, height, bars, yDomain, xLabel]);

  const clipId = `${uid}-dbar`;
  const zeroY = geom.mapY(clamp(0, geom.yMin, geom.yMax));
  const xTickStep = useMemo(() => {
    const span = geom.maxIdx - geom.minIdx;
    if (isCompact) return span >= 24 ? 10 : 5;
    return span >= 24 ? 5 : 2;
  }, [isCompact, geom.minIdx, geom.maxIdx]);

  const xTickValues = useMemo(() => {
    const out: number[] = [];
    for (let k = geom.minIdx; k <= geom.maxIdx; k += 1) {
      if (k === 0 || k % xTickStep === 0) out.push(k);
    }
    return out;
  }, [geom.minIdx, geom.maxIdx, xTickStep]);

  return (
    <div ref={wrapRef} className="p3-svg-wrap">
      <svg
        className="p3-svg"
        viewBox={`0 0 ${geom.W} ${geom.H}`}
        role="img"
        aria-label={ariaLabel}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={geom.padL} y={geom.padT} width={geom.plotW} height={geom.plotH} />
          </clipPath>
        </defs>

        <rect
          x={geom.padL}
          y={geom.padT}
          width={geom.plotW}
          height={geom.plotH}
          fill="var(--bg-sub)"
        />

        {/* 横グリッド・Y 目盛り */}
        {yTicks.map((yv, i) => {
          const py = geom.mapY(yv);
          if (py < geom.padT - 1 || py > geom.padT + geom.plotH + 1) return null;
          const isZero = Math.abs(yv) < 1e-9;
          return (
            <g key={`yg-${i}`}>
              <line
                x1={geom.padL}
                y1={py}
                x2={geom.padL + geom.plotW}
                y2={py}
                stroke={isZero ? 'var(--p3-axis)' : 'var(--p3-grid)'}
                strokeWidth={isZero ? 1.3 : 1}
              />
              <text
                x={geom.padL - 6}
                y={py + 3.5}
                textAnchor="end"
                fontSize={geom.tickFs}
                fill="var(--text-sub)"
              >
                {formatYTick(yv)}
              </text>
            </g>
          );
        })}

        <g clipPath={`url(#${clipId})`}>
          {/* 打ち切り半径 |n| ≤ N の帯 */}
          {cutoffRadius !== undefined ? (
            <>
              <rect
                x={geom.mapX(-cutoffRadius - 0.5)}
                y={geom.padT}
                width={Math.max(
                  0,
                  geom.mapX(cutoffRadius + 0.5) - geom.mapX(-cutoffRadius - 0.5)
                )}
                height={geom.plotH}
                fill="var(--p3-primary-soft)"
                opacity={0.45}
              />
              <line
                x1={geom.mapX(-cutoffRadius - 0.5)}
                y1={geom.padT}
                x2={geom.mapX(-cutoffRadius - 0.5)}
                y2={geom.padT + geom.plotH}
                stroke="var(--p3-primary)"
                strokeWidth={1.1}
                strokeDasharray="4 3"
                opacity={0.7}
              />
              <line
                x1={geom.mapX(cutoffRadius + 0.5)}
                y1={geom.padT}
                x2={geom.mapX(cutoffRadius + 0.5)}
                y2={geom.padT + geom.plotH}
                stroke="var(--p3-primary)"
                strokeWidth={1.1}
                strokeDasharray="4 3"
                opacity={0.7}
              />
            </>
          ) : null}

          {/* 0 基準線 */}
          <line
            x1={geom.padL}
            y1={zeroY}
            x2={geom.padL + geom.plotW}
            y2={zeroY}
            stroke="var(--p3-axis)"
            strokeWidth={1.3}
          />

          {/* 棒本体 */}
          {bars.map((bar) => {
            const cx = geom.mapX(bar.index);
            const vy = geom.mapY(clamp(bar.value, geom.yMin, geom.yMax));
            const topY = Math.min(zeroY, vy);
            const h = Math.abs(vy - zeroY);
            if (h < 0.25) return null;
            const c = COLOR_VAR[bar.color];
            const soft = SOFT_COLOR_VAR[bar.color];
            return (
              <rect
                key={`b-${bar.index}`}
                x={cx - geom.barW / 2}
                y={topY}
                width={geom.barW}
                height={Math.max(0.8, h)}
                rx={1.2}
                fill={bar.highlighted ? c : soft}
                stroke={c}
                strokeWidth={bar.highlighted ? 0.6 : 1.1}
                strokeDasharray={bar.highlighted ? undefined : '2.5 2'}
                opacity={bar.highlighted ? 0.92 : 0.82}
              />
            );
          })}
        </g>

        {/* 外枠 */}
        <rect
          x={geom.padL}
          y={geom.padT}
          width={geom.plotW}
          height={geom.plotH}
          fill="none"
          stroke="var(--border)"
          strokeWidth={1}
        />

        {/* X 目盛りラベル */}
        {xTickValues.map((k) => {
          const px = geom.mapX(k);
          return (
            <text
              key={`xl-${k}`}
              x={px}
              y={geom.padT + geom.plotH + 21}
              textAnchor="middle"
              fontSize={geom.tickFs}
              fill="var(--text-sub)"
            >
              {formatAxisTick(k)}
            </text>
          );
        })}

        {xLabel ? (
          <text
            x={geom.padL + geom.plotW / 2}
            y={geom.H - 5}
            textAnchor="middle"
            fontSize={geom.labelFs}
            fill="var(--text-sub)"
            className="p3-svg-math"
          >
            {xLabel}
          </text>
        ) : null}
        {yLabel ? (
          <text
            x={geom.padL + 6}
            y={geom.padT - 5}
            textAnchor="start"
            fontSize={geom.labelFs - 0.4}
            fill="var(--text-sub)"
            className="p3-svg-math"
          >
            {yLabel}
          </text>
        ) : null}
      </svg>
    </div>
  );
}
