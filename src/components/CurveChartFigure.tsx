import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { MathInline } from './Math';
import { PartThreeColumns, PartThreeFigure, PartThreePlotCard, clamp, type LegendItem } from './PartThreePlot';
import './CurveChartFigure.css';

/* ============================================================================
 * 定数・型定義・有限体 F_{p^n} 算術と二枚チャート列挙（buildChartModel）
 * ============================================================================ */

const ALLOWED_P = [3, 5, 7] as const;
type AllowedP = (typeof ALLOWED_P)[number];
const ALLOWED_N = [1, 2] as const;
type AllowedN = (typeof ALLOWED_N)[number];
const ALL_DEGREES = [2, 3, 4, 6] as const;
type AllowedD = (typeof ALL_DEGREES)[number];

const DEFAULT_P: AllowedP = 5;
const DEFAULT_N: AllowedN = 1;
const DEFAULT_D: AllowedD = 4;
const DEFAULT_A = 1;
const SUB_DIGITS = '₀₁₂₃₄₅₆₇₈₉';
const toSubscript = (n: number): string =>
  String(Math.trunc(n)).split('').map((c) => (c >= '0' && c <= '9' ? SUB_DIGITS[Number(c)] : c)).join('');

export type ChartPointKind = 'overlap' | 'affine-only' | 'infinity-only';
export interface ChartCoord { readonly u: number; readonly v: number; }

export interface ProjectiveChartPoint {
  readonly index: number; readonly id: string; readonly kind: ChartPointKind;
  readonly affine: { readonly x: number; readonly y: number } | null;
  readonly infinity: { readonly w: number; readonly z: number } | null;
  readonly affineLabel: string | null; readonly infinityLabel: string | null;
  readonly affineTex: string | null; readonly infinityTex: string | null;
  readonly noPartnerReason: string | null;
}

export interface CurveChartModel {
  readonly p: AllowedP; readonly n: AllowedN; readonly d: AllowedD; readonly a: number;
  readonly q: number; readonly m: number; readonly g: number; readonly wExp: number; readonly h: number;
  readonly aIsSquareInK: boolean; readonly minusAIsSquareInK: boolean;
  readonly affinePoints: readonly ProjectiveChartPoint[];
  readonly infinityChartPoints: readonly ProjectiveChartPoint[];
  readonly projectivePoints: readonly ProjectiveChartPoint[];
  readonly affineCount: number; readonly infinityChartCount: number; readonly overlapCount: number;
  readonly affineOnlyCount: number; readonly infinityPointCount: number;
  readonly projectiveCount: number; readonly bijectionVerified: boolean;
}

const modP = (val: number, p: number): number => { const r = val % p; return r < 0 ? r + p : r; };
const sanitizeP = (raw: number): AllowedP => { for (const c of ALLOWED_P) if (raw === c) return c; return DEFAULT_P; };
const sanitizeN = (raw: number): AllowedN => (raw === 2 ? 2 : 1);
const sanitizeD = (raw: number, p: AllowedP): AllowedD => {
  for (const c of ALL_DEGREES) if (raw === c && c % p !== 0) return c;
  return DEFAULT_D % p !== 0 ? DEFAULT_D : 2;
};
const sanitizeA = (raw: number, p: AllowedP): number =>
  Number.isFinite(raw) ? clamp(Math.trunc(raw), 1, p - 1) : DEFAULT_A;

function findSmallestNonSquare(p: number): number {
  const squares = new Set<number>();
  for (let y = 1; y < p; y += 1) squares.add((y * y) % p);
  for (let cand = 1; cand < p; cand += 1) if (!squares.has(cand)) return cand;
  return 2;
}

function modInvPrime(x: number, p: number): number {
  const r = modP(x, p);
  for (let k = 1; k < p; k += 1) if ((r * k) % p === 1) return k;
  return 0;
}

/** K = F_{p^n} の元 id（n=2 では id = i + jp ↔ i + ju）を整形 */
function formatFieldElem(id: number, p: number, n: AllowedN, asTex: boolean): string {
  if (n === 1) return String(id);
  const i = id % p;
  const j = Math.floor(id / p);
  if (j === 0) return String(i);
  const uTerm = j === 1 ? 'u' : `${j}u`;
  if (i === 0) return uTerm;
  return asTex ? `${i} + ${uTerm}` : `${i}+${uTerm}`;
}

export function buildChartModel(pInput: number, nInput: number, dInput: number, aInput: number): CurveChartModel {
  const p = sanitizeP(pInput);
  const n = sanitizeN(nInput);
  const d = sanitizeD(dInput, p);
  const a = sanitizeA(aInput, p);

  const q = n === 1 ? p : p * p;
  const m = Math.ceil(d / 2);
  const g = m - 1;
  const wExp = 2 * m - d;
  const h = findSmallestNonSquare(p);

  const kSub = (u: number, v: number): number =>
    n === 1 ? modP(u - v, p) : modP((u % p) - (v % p), p) + modP(Math.floor(u / p) - Math.floor(v / p), p) * p;
  const kMul = (u: number, v: number): number => {
    if (n === 1) return modP(u * v, p);
    const i1 = u % p; const j1 = Math.floor(u / p); const i2 = v % p; const j2 = Math.floor(v / p);
    return modP(i1 * i2 + h * j1 * j2, p) + modP(i1 * j2 + j1 * i2, p) * p;
  };
  const kInv = (u: number): number => {
    if (u === 0) return 0;
    if (n === 1) return modInvPrime(u, p);
    const i = u % p; const j = Math.floor(u / p);
    const invNorm = modInvPrime(modP(i * i - h * j * j, p), p);
    return modP(i * invNorm, p) + modP(-j * invNorm, p) * p;
  };
  // 冪 0 では 0^0 = 1 を厳密に返す
  const kPow = (base: number, exp: number): number => {
    if (exp === 0) return 1;
    let res = 1; let cur = base;
    for (let e = exp; e > 0; e >>= 1) { if ((e & 1) === 1) res = kMul(res, cur); cur = kMul(cur, cur); }
    return res;
  };

  const sqRoots: number[][] = Array.from({ length: q }, () => []);
  for (let y = 0; y < q; y += 1) sqRoots[kMul(y, y)].push(y);

  const fmtPair = (c1: number, c2: number, asTex: boolean) =>
    `(${formatFieldElem(c1, p, n, asTex)}, ${formatFieldElem(c2, p, n, asTex)})`;

  const affineOnlyRaw: Omit<ProjectiveChartPoint, 'index'>[] = [];
  const overlapRaw: Omit<ProjectiveChartPoint, 'index'>[] = [];
  const infinityOnlyRaw: Omit<ProjectiveChartPoint, 'index'>[] = [];

  // アフィンチャート U_0: y^2 = a (x^d - 1)
  const expectedInfOverlap = new Map<string, string>();
  for (let x = 0; x < q; x += 1) {
    const rhs = kMul(a, kSub(kPow(x, d), 1));
    for (const y of sqRoots[rhs]) {
      if (x === 0) {
        affineOnlyRaw.push({
          id: `aff-${x}-${y}`, kind: 'affine-only', affine: { x, y }, infinity: null,
          affineLabel: fmtPair(x, y, false), infinityLabel: null,
          affineTex: fmtPair(x, y, true), infinityTex: null,
          noPartnerReason: 'x = 0 のため w = 1/x が定まらず無限遠チャートに現れない'
        });
      } else {
        const w = kInv(x);
        const z = kMul(y, kPow(w, m));
        expectedInfOverlap.set(`${w}:${z}`, `${x}:${y}`);
        overlapRaw.push({
          id: `ov-${x}-${y}`, kind: 'overlap', affine: { x, y }, infinity: { w, z },
          affineLabel: fmtPair(x, y, false), infinityLabel: fmtPair(w, z, false),
          affineTex: fmtPair(x, y, true), infinityTex: fmtPair(w, z, true),
          noPartnerReason: null
        });
      }
    }
  }

  // 無限遠チャート U_∞: z^2 = a w^{2m-d} (1 - w^d)
  let infOverlapMatched = 0; let infOverlapTotal = 0; let bijectionOk = true;
  for (let w = 0; w < q; w += 1) {
    const rhs = kMul(a, kMul(kPow(w, wExp), kSub(1, kPow(w, d))));
    for (const z of sqRoots[rhs]) {
      if (w === 0) {
        infinityOnlyRaw.push({
          id: `inf-${w}-${z}`, kind: 'infinity-only', affine: null, infinity: { w, z },
          affineLabel: null, infinityLabel: fmtPair(w, z, false),
          affineTex: null, infinityTex: fmtPair(w, z, true),
          noPartnerReason: 'w = 0 のため x = 1/w が定まらずアフィンチャートに現れない（無限遠点）'
        });
      } else {
        infOverlapTotal += 1;
        const xBack = kInv(w); const yBack = kMul(z, kPow(xBack, m));
        if (expectedInfOverlap.get(`${w}:${z}`) === `${xBack}:${yBack}`) infOverlapMatched += 1;
        else bijectionOk = false;
      }
    }
  }

  const projectivePoints: ProjectiveChartPoint[] = [...affineOnlyRaw, ...overlapRaw, ...infinityOnlyRaw].map((pt, idx) => ({ ...pt, index: idx }));
  const affinePoints = projectivePoints.filter((pt) => pt.affine !== null);
  const infinityChartPoints = projectivePoints
    .filter((pt) => pt.infinity !== null)
    .sort((p1, p2) => (p1.infinity!.w !== p2.infinity!.w ? p1.infinity!.w - p2.infinity!.w : p1.infinity!.z - p2.infinity!.z));

  return {
    p, n, d, a, q, m, g, wExp, h,
    aIsSquareInK: sqRoots[a].length > 0,
    minusAIsSquareInK: sqRoots[kSub(0, a)].length > 0,
    affinePoints, infinityChartPoints, projectivePoints,
    affineCount: affinePoints.length, infinityChartCount: infinityChartPoints.length,
    overlapCount: overlapRaw.length, affineOnlyCount: affineOnlyRaw.length,
    infinityPointCount: infinityOnlyRaw.length,
    projectiveCount: affinePoints.length + infinityChartPoints.length - overlapRaw.length,
    bijectionVerified: bijectionOk && infOverlapTotal === overlapRaw.length && infOverlapMatched === overlapRaw.length
  };
}

function makeAxisTicks(p: AllowedP, n: AllowedN): readonly number[] {
  if (n === 1) return Array.from({ length: p }, (_, i) => i);
  const ticks: number[] = [];
  for (let j = 0; j < p; j += 1) ticks.push(j * p);
  const last = p * p - 1;
  if (ticks[ticks.length - 1] !== last) ticks.push(last);
  return ticks;
}

/* ============================================================================
 * 共通チャート SVG（左：アフィン U_0、右：無限遠 U_∞、厳密同縮尺）
 * ============================================================================ */

function ChartPlaneSvg({
  chart, model, selectedPoint, onSelectIndex
}: {
  readonly chart: 'affine' | 'infinity'; readonly model: CurveChartModel;
  readonly selectedPoint: ProjectiveChartPoint | null; readonly onSelectIndex: (idx: number) => void;
}) {
  const ptRefs = useRef<Record<string, SVGGElement | null>>({});
  const { p, n, q } = model;
  const isAff = chart === 'affine';
  const points = isAff ? model.affinePoints : model.infinityChartPoints;

  const W = 388; const H = 388; const plotX = 52; const plotY = 24; const plotSize = 294;
  const step = plotSize / q;
  const mapX = (u: number) => plotX + (u + 0.5) * step;
  const mapY = (v: number) => plotY + plotSize - (v + 0.5) * step;
  const dotR = clamp(step * 0.34, 2.3, 7.2);
  const hitR = Math.max(dotR + 3.5, 7);
  const ticks = useMemo(() => makeAxisTicks(p, n), [p, n]);

  const getCoord = (pt: ProjectiveChartPoint): ChartCoord =>
    isAff ? { u: pt.affine!.x, v: pt.affine!.y } : { u: pt.infinity!.w, v: pt.infinity!.z };

  const selPos = selectedPoint ? points.findIndex((pt) => pt.id === selectedPoint.id) : -1;
  const rovingPos = selPos >= 0 ? selPos : 0;

  const selectAndFocus = (pos: number) => {
    if (points.length === 0) return;
    const target = points[((pos % points.length) + points.length) % points.length];
    onSelectIndex(target.index);
    ptRefs.current[target.id]?.focus();
  };

  const handlePtKey = (e: KeyboardEvent<SVGGElement>, pos: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); selectAndFocus(pos + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); selectAndFocus(pos - 1); }
    else if (e.key === 'Home') { e.preventDefault(); selectAndFocus(0); }
    else if (e.key === 'End') { e.preventDefault(); selectAndFocus(points.length - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectAndFocus(pos); }
  };

  const selCoord = selectedPoint && ((isAff && selectedPoint.affine) || (!isAff && selectedPoint.infinity)) ? getCoord(selectedPoint) : null;
  const fpSub = `F${toSubscript(p)}`;
  const horizLabel = isAff ? (n === 1 ? `x ∈ ${fpSub}` : `x 添字 i+jp ↔ i+ju (0≤i,j<${p})`) : (n === 1 ? `w ∈ ${fpSub}` : `w 添字 i+jp ↔ i+ju (0≤i,j<${p})`);
  const vertLabel = isAff ? (n === 1 ? `y ∈ ${fpSub}` : 'y 添字') : (n === 1 ? `z ∈ ${fpSub}` : 'z 添字');

  return (
    <div className="p3-svg-wrap">
      <svg className="p3-svg" viewBox={`0 0 ${W} ${H}`} role={points.length > 0 ? 'group' : 'img'} aria-label={isAff ? `アフィンチャート (x, y) 上の有理点 ${points.length} 個（同縮尺 ${q}×${q}）` : `無限遠チャート (w, z) 上の有理点 ${points.length} 個（同縮尺 ${q}×${q}）`}>
        <rect x={plotX} y={plotY} width={plotSize} height={plotSize} fill="var(--bg-sub)" />
        <rect x={plotX} y={plotY} width={Math.max(step, 5)} height={plotSize} fill={isAff ? 'var(--p3-secondary-soft)' : 'var(--p3-violet-soft)'} opacity={0.75} />

        {q <= 25
          ? Array.from({ length: q }, (_, k) => {
              const px = mapX(k); const py = mapY(k); const isBlock = n === 2 && k % p === 0;
              const sw = k === 0 ? 1.1 : isBlock ? 0.9 : 0.55;
              return (
                <g key={`g-${k}`} opacity={k === 0 || isBlock ? 0.9 : 0.55}>
                  <line x1={px} y1={plotY} x2={px} y2={plotY + plotSize} stroke="var(--p3-grid)" strokeWidth={sw} />
                  <line x1={plotX} y1={py} x2={plotX + plotSize} y2={py} stroke="var(--p3-grid)" strokeWidth={sw} />
                </g>
              );
            })
          : Array.from({ length: p }, (_, j) => {
              const b = plotX + j * p * step; const by = plotY + plotSize - j * p * step;
              return (
                <g key={`blk-${j}`}>
                  <line x1={b} y1={plotY} x2={b} y2={plotY + plotSize} stroke="var(--p3-grid)" strokeWidth={0.95} />
                  <line x1={plotX} y1={by} x2={plotX + plotSize} y2={by} stroke="var(--p3-grid)" strokeWidth={0.95} />
                </g>
              );
            })}

        {selCoord ? (
          <g>
            <line x1={mapX(selCoord.u)} y1={plotY} x2={mapX(selCoord.u)} y2={plotY + plotSize} stroke="var(--p3-amber)" strokeWidth={1.3} strokeDasharray="3 3" opacity={0.85} />
            <line x1={plotX} y1={mapY(selCoord.v)} x2={plotX + plotSize} y2={mapY(selCoord.v)} stroke="var(--p3-amber)" strokeWidth={1.3} strokeDasharray="3 3" opacity={0.85} />
          </g>
        ) : null}

        {points.length === 0 ? (
          <text x={plotX + plotSize / 2} y={plotY + plotSize / 2} textAnchor="middle" fontSize={12} fill="var(--text-sub)">このチャート上に K-有理点はありません</text>
        ) : null}

        {points.map((pt, pos) => {
          const { u, v } = getCoord(pt);
          const cx = mapX(u); const cy = mapY(v);
          const isSel = selectedPoint?.id === pt.id;
          const r = isSel ? dotR + 1.2 : dotR;
          const color = pt.kind === 'overlap' ? 'var(--p3-primary)' : pt.kind === 'affine-only' ? 'var(--p3-secondary)' : 'var(--p3-violet)';
          const coordText = isAff ? pt.affineLabel : pt.infinityLabel;
          const kindText = pt.kind === 'overlap' ? '共通部分' : pt.kind === 'affine-only' ? '左のみ x=0' : '無限遠点 w=0';
          return (
            <g
              key={pt.id} ref={(el) => { ptRefs.current[pt.id] = el; }}
              className="cc-svg-hit" role="button" tabIndex={pos === rovingPos ? 0 : -1} aria-pressed={isSel}
              aria-label={`${isAff ? 'アフィン' : '無限遠'}チャート ${coordText}（${kindText}）`}
              onClick={() => selectAndFocus(pos)} onKeyDown={(e) => handlePtKey(e, pos)}
            >
              <circle cx={cx} cy={cy} r={hitR} fill="transparent" />
              {isSel ? <circle cx={cx} cy={cy} r={r + 4.2} fill="none" stroke="var(--p3-amber)" strokeWidth={2.2} /> : null}
              {pt.kind === 'overlap' ? (
                <circle cx={cx} cy={cy} r={r} fill={color} stroke="var(--bg-main)" strokeWidth={1.1} />
              ) : pt.kind === 'affine-only' ? (
                <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} rx={1.2} fill={color} stroke="var(--bg-main)" strokeWidth={1.1} />
              ) : (
                <polygon points={`${cx},${cy - r - 1.2} ${cx + r + 1.2},${cy} ${cx},${cy + r + 1.2} ${cx - r - 1.2},${cy}`} fill={color} stroke="var(--bg-main)" strokeWidth={1.1} />
              )}
              <circle className="cc-svg-focus-ring" cx={cx} cy={cy} r={r + 7} fill="none" stroke="var(--accent)" strokeWidth={2} />
            </g>
          );
        })}

        <rect x={plotX} y={plotY} width={plotSize} height={plotSize} fill="none" stroke="var(--border)" strokeWidth={1.1} />
        <text x={plotX} y={15} fontSize={10.2} fontWeight={700} fill={isAff ? 'var(--p3-secondary)' : 'var(--p3-violet)'}>{isAff ? '帯：x = 0（左のみ）' : '帯：w = 0（無限遠点）'}</text>
        <text x={plotX + plotSize} y={15} textAnchor="end" fontSize={10} fill="var(--text-sub)" className="p3-mono">{q}×{q} 同縮尺</text>

        {ticks.map((tv) => (
          <g key={`tk-${tv}`}>
            <text x={mapX(tv)} y={plotY + plotSize + 17} textAnchor="middle" fontSize={9.8} fill={selCoord?.u === tv ? 'var(--p3-amber)' : 'var(--text-sub)'} fontWeight={selCoord?.u === tv ? 700 : 400} className="p3-mono">{tv}</text>
            <text x={plotX - 7} y={mapY(tv) + 3.4} textAnchor="end" fontSize={9.8} fill={selCoord?.v === tv ? 'var(--p3-amber)' : 'var(--text-sub)'} fontWeight={selCoord?.v === tv ? 700 : 400} className="p3-mono">{tv}</text>
          </g>
        ))}

        <text x={plotX + plotSize / 2} y={H - 7} textAnchor="middle" fontSize={10.5} fill="var(--text-sub)" className="p3-svg-math">{horizLabel}</text>
        <text x={14} y={plotY + plotSize / 2} textAnchor="middle" fontSize={10.5} fill="var(--text-sub)" className="p3-svg-math" transform={`rotate(-90 14 ${plotY + plotSize / 2})`}>{vertLabel}</text>
      </svg>
    </div>
  );
}

/* ============================================================================
 * メインコンポーネント（fig-30-01）
 * ============================================================================ */

export function CurveChartFigure() {
  const selectPtId = useId();
  const [p, setP] = useState<AllowedP>(DEFAULT_P);
  const [n, setN] = useState<AllowedN>(DEFAULT_N);
  const [d, setD] = useState<AllowedD>(DEFAULT_D);
  const [a, setA] = useState<number>(DEFAULT_A);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const model = useMemo(() => buildChartModel(p, n, d, a), [p, n, d, a]);
  const ptCount = model.projectivePoints.length;
  const safeIdx = ptCount > 0 ? clamp(selectedIndex, 0, ptCount - 1) : -1;
  const selectedPoint = safeIdx >= 0 ? model.projectivePoints[safeIdx] : null;

  const handleSelectP = (nextP: AllowedP) => { setP(nextP); setD((prev) => sanitizeD(prev, nextP)); setA((prev) => sanitizeA(prev, nextP)); setSelectedIndex(0); };
  const handleSelectN = (nextN: AllowedN) => { setN(nextN); setSelectedIndex(0); };
  const handleSelectD = (nextD: AllowedD) => { if (nextD % model.p !== 0) { setD(nextD); setSelectedIndex(0); } };
  const handleSelectA = (nextA: number) => { setA(sanitizeA(nextA, model.p)); setSelectedIndex(0); };
  const applyPreset = (np: AllowedP, nn: AllowedN, nd: AllowedD, na: number) => {
    setP(np); setN(nn); setD(sanitizeD(nd, np)); setA(sanitizeA(na, np)); setSelectedIndex(0);
  };
  const stepPoint = (delta: number) => {
    if (ptCount > 0) setSelectedIndex(((safeIdx + delta) % ptCount + ptCount) % ptCount);
  };

  const affOnlyFirst = model.projectivePoints.findIndex((pt) => pt.kind === 'affine-only');
  const overlapFirst = model.projectivePoints.findIndex((pt) => pt.kind === 'overlap');
  const infOnlyFirst = model.projectivePoints.findIndex((pt) => pt.kind === 'infinity-only');

  const commonLegend: readonly LegendItem[] = [
    { id: 'ov', kind: 'dot', color: 'primary', label: <>● 共通（<MathInline tex="x\ne 0 \leftrightarrow w\ne 0" />）</> },
    { id: 'aff', kind: 'bar', color: 'secondary', label: <>■ 左のみ（<MathInline tex="x=0" />）</> },
    { id: 'inf', kind: 'dot', color: 'violet', label: <>◆ 右のみ（無限遠 <MathInline tex="w=0" />）</> },
    { id: 'sel', kind: 'ring', color: 'amber', label: '○ 選択点（両図同期）' }
  ];

  const kTex = model.n === 1 ? `\\mathbb{F}_{${model.p}}` : `\\mathbb{F}_{${model.p}^2}`;
  const aCoeffTex = model.a === 1 ? '' : `${model.a}`;
  const affEqTex = `y^2 = ${aCoeffTex}(x^{${model.d}} - 1)`;
  const infEqTex = `z^2 = ${aCoeffTex}${model.wExp === 0 ? '' : 'w'}(1 - w^{${model.d}})`;
  const isCompareP5D4A2 = model.p === 5 && model.d === 4 && model.a === 2;
  const fpSub = `F${toSubscript(model.p)}`;

  return (
    <PartThreeFigure
      ariaLabel="図30.1 二枚の座標と無限遠点 対話図解"
      title={<>図 30.1　二枚の座標と無限遠点（<MathInline tex={`K = ${kTex},\\; ${affEqTex}`} />）</>}
      subtitle={<>アフィンチャート <MathInline tex="(x,y)" /> と無限遠チャート <MathInline tex="(w,z)" /> の全有理点を同縮尺で並べ、張り合わせ <MathInline tex={`(w,z)=(1/x,\\,y/x^{${model.m}})`} /> と無限遠点の個数（0・1・2）を確かめます。</>}
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">現在：<MathInline tex={`p=${model.p},\\; n=${model.n},\\; d=${model.d},\\; a=${model.a},\\; m=${model.m},\\; g=${model.g}`} /></span>
            <div className="p3-toolbar-actions">
              <span className={`p3-status-pill ${model.infinityPointCount === 0 ? 'is-amber' : 'is-ok'}`}>無限遠点 {model.infinityPointCount} 個・射影点数 {model.projectiveCount}</span>
              <button type="button" className="p3-chip-btn is-sm is-reset" onClick={() => applyPreset(DEFAULT_P, DEFAULT_N, DEFAULT_D, DEFAULT_A)}>初期化</button>
            </div>
          </div>
        </div>
      }
      disclaimer="注意：本図は表示範囲（p ∈ {3,5,7}、n ∈ {1,2}、p ∤ d なる d ∈ {2,3,4,6}、f(X)=a(X^d−1)）の全点列挙による具体例確認であり、一般の証明の代わりにはなりません。"
    >
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard heading={<>アフィンチャート <MathInline tex={affEqTex} /></>} note={`${model.affineCount} 点（左のみ ${model.affineOnlyCount}・共通 ${model.overlapCount}）`} legend={commonLegend}>
          <ChartPlaneSvg chart="affine" model={model} selectedPoint={selectedPoint} onSelectIndex={setSelectedIndex} />
          <div className="cc-inspect-bar" aria-live="polite">
            <span className="p3-mono">{selectedPoint?.affineLabel ? `(x, y) = ${selectedPoint.affineLabel}` : '左チャートに対応点なし'}</span>
            <span className={`cc-inspect-detail ${selectedPoint?.kind === 'affine-only' ? 'is-secondary' : selectedPoint?.kind === 'overlap' ? 'is-primary' : 'is-violet'}`}>
              {selectedPoint ? (selectedPoint.kind === 'overlap' ? `共通（右 ${selectedPoint.infinityLabel} と対応）` : selectedPoint.kind === 'affine-only' ? 'x = 0（左のみ）' : 'w = 0（無限遠点のため左に不在）') : '点なし'}
            </span>
          </div>
        </PartThreePlotCard>

        <PartThreePlotCard heading={<>無限遠チャート <MathInline tex={infEqTex} /></>} note={`${model.infinityChartCount} 点（共通 ${model.overlapCount}・無限遠 ${model.infinityPointCount}）`} legend={commonLegend}>
          <ChartPlaneSvg chart="infinity" model={model} selectedPoint={selectedPoint} onSelectIndex={setSelectedIndex} />
          <div className="cc-inspect-bar" aria-live="polite">
            <span className="p3-mono">{selectedPoint?.infinityLabel ? `(w, z) = ${selectedPoint.infinityLabel}` : '右チャートに対応点なし'}</span>
            <span className={`cc-inspect-detail ${selectedPoint?.kind === 'infinity-only' ? 'is-violet' : selectedPoint?.kind === 'overlap' ? 'is-primary' : 'is-secondary'}`}>
              {selectedPoint ? (selectedPoint.kind === 'overlap' ? `共通（左 ${selectedPoint.affineLabel} と対応）` : selectedPoint.kind === 'infinity-only' ? 'w = 0（無限遠点・右のみ）' : 'x = 0（w=1/x 未定義のため右に不在）') : '点なし'}
            </span>
          </div>
        </PartThreePlotCard>
      </PartThreeColumns>

      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作：体・曲線パラメータと点の選択</h5>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>標数 <MathInline tex="p" /> と拡大次数 <MathInline tex="n" /></span>
              <span className="p3-mono">|K| = {model.q}</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="標数 p の選択">
              {ALLOWED_P.map((pVal) => (
                <button key={pVal} type="button" className={`p3-chip-btn is-sm${pVal === model.p ? ' is-active' : ''}`} aria-pressed={pVal === model.p} onClick={() => handleSelectP(pVal)}>p={pVal}</button>
              ))}
            </div>
            <div className="p3-btn-row" role="group" aria-label="拡大次数 n の選択">
              {ALLOWED_N.map((nVal) => (
                <button key={nVal} type="button" className={`p3-chip-btn is-sm${nVal === model.n ? ' is-active' : ''}`} aria-pressed={nVal === model.n} onClick={() => handleSelectN(nVal)}>n={nVal}（{fpSub}{nVal === 2 ? '²' : ''}）</button>
              ))}
            </div>
          </div>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>次数 <MathInline tex="d" />（単根条件 <MathInline tex="p \nmid d" />）</span>
              <span className="p3-mono">m={model.m}, g={model.g}</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="次数 d の選択">
              {ALL_DEGREES.map((dVal) => {
                const blocked = dVal % model.p === 0;
                return (
                  <button key={dVal} type="button" disabled={blocked} className={`p3-chip-btn is-sm cc-btn${dVal === model.d ? ' is-active' : ''}`} aria-pressed={dVal === model.d} title={blocked ? `${model.p} | ${dVal} のため重根となり除外` : undefined} onClick={() => handleSelectD(dVal)}>
                    d={dVal}{blocked ? '（除外）' : ''}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>先頭係数 <MathInline tex="a \in \{1,\dots,p-1\}" /></span>
              <span className="p3-mono">a = {model.a}</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="係数 a の選択">
              {Array.from({ length: model.p - 1 }, (_, idx) => idx + 1).map((aVal) => (
                <button key={aVal} type="button" className={`p3-chip-btn is-sm${aVal === model.a ? ' is-active' : ''}`} aria-pressed={aVal === model.a} onClick={() => handleSelectA(aVal)}>a={aVal}</button>
              ))}
            </div>
          </div>

          <div className="p3-control-block">
            <div className="p3-control-label"><span>無限遠点 0 個 → 2 個の比較（<MathInline tex="p=5, d=4, a=2" />）</span></div>
            <div className="p3-btn-row" role="group" aria-label="p=5, d=4, a=2 の n=1 と n=2 比較">
              <button type="button" className={`p3-chip-btn is-sm${isCompareP5D4A2 && model.n === 1 ? ' is-active' : ''}`} aria-pressed={isCompareP5D4A2 && model.n === 1} onClick={() => applyPreset(5, 1, 4, 2)}>p=5, d=4, a=2（n=1）</button>
              <button type="button" className={`p3-chip-btn is-sm${isCompareP5D4A2 && model.n === 2 ? ' is-active' : ''}`} aria-pressed={isCompareP5D4A2 && model.n === 2} onClick={() => applyPreset(5, 2, 4, 2)}>p=5, d=4, a=2（n=2）</button>
            </div>
          </div>

          <div className="p3-control-block">
            <label htmlFor={selectPtId} className="p3-control-label">
              <span>対応点の選択（両図同時強調）</span>
              <span className="p3-mono">{ptCount > 0 ? `${safeIdx + 1} / ${ptCount}` : '0 / 0'}</span>
            </label>
            <div className="cc-point-nav">
              <button type="button" className="p3-chip-btn is-sm cc-btn" aria-label="前の点へ" disabled={ptCount <= 1} onClick={() => stepPoint(-1)}>◀ 前へ</button>
              <select id={selectPtId} className="cc-select" disabled={ptCount === 0} value={safeIdx} onChange={(e) => { const v = Number.parseInt(e.target.value, 10); if (Number.isFinite(v) && ptCount > 0) setSelectedIndex(clamp(v, 0, ptCount - 1)); }}>
                {ptCount === 0 ? <option value={-1}>点なし</option> : model.projectivePoints.map((pt) => {
                  const tag = pt.kind === 'overlap' ? '共通' : pt.kind === 'affine-only' ? '左のみ' : '無限遠';
                  const text = pt.kind === 'overlap' ? `${pt.affineLabel} ↔ ${pt.infinityLabel}` : pt.kind === 'affine-only' ? `${pt.affineLabel}` : `${pt.infinityLabel}`;
                  return <option key={pt.id} value={pt.index}>[{tag}] {text}</option>;
                })}
              </select>
              <button type="button" className="p3-chip-btn is-sm cc-btn" aria-label="次の点へ" disabled={ptCount <= 1} onClick={() => stepPoint(1)}>次へ ▶</button>
            </div>
            <div className="p3-btn-row" role="group" aria-label="区分ごとの先頭点へ移動">
              <button type="button" className="p3-chip-btn is-sm cc-btn" disabled={affOnlyFirst < 0} onClick={() => { if (affOnlyFirst >= 0) setSelectedIndex(affOnlyFirst); }}>左のみ ({model.affineOnlyCount})</button>
              <button type="button" className="p3-chip-btn is-sm cc-btn" disabled={overlapFirst < 0} onClick={() => { if (overlapFirst >= 0) setSelectedIndex(overlapFirst); }}>共通 ({model.overlapCount})</button>
              <button type="button" className="p3-chip-btn is-sm cc-btn" disabled={infOnlyFirst < 0} onClick={() => { if (infOnlyFirst >= 0) setSelectedIndex(infOnlyFirst); }}>無限遠点 ({model.infinityPointCount})</button>
            </div>
          </div>

          {model.n === 2 ? (
            <p className="p3-help-note">
              <MathInline tex={`\\mathbb{F}_{${model.p}^2} = \\mathbb{F}_{${model.p}}[u]/(u^2 - ${model.h})`} />（最小正の非平方元 <MathInline tex={`h=${model.h}`} />）。横縦の添字 <MathInline tex={`i + ${model.p}j`} /> は <MathInline tex="i + ju" />（<MathInline tex={`0\\le i,j < ${model.p}`} />）を表し、整数の <MathInline tex={`\\bmod ${model.p * model.p}`} /> とは別です。
            </p>
          ) : (
            <p className="p3-help-note">
              <MathInline tex={`m=\\lceil d/2\\rceil=${model.m}`} />、<MathInline tex={`g=m-1=${model.g}`} />。冪 0 の項は <MathInline tex="0^0=1" /> として計算します。
            </p>
          )}
        </div>

        <div className="p3-card">
          <div className="p3-subhead">
            <span>チャート点数と貼り合わせの読取</span>
            <span className="p3-kind-tag is-exact">{model.bijectionVerified ? '順逆対応 検算済' : '確認'}</span>
          </div>

          <div className="cc-table-wrap">
            <table className="cc-table" aria-label="各チャートの点数・重複分・無限遠点と射影点数">
              <thead><tr><th>区分</th><th>条件</th><th>点数</th></tr></thead>
              <tbody>
                <tr><td>アフィンチャート</td><td>U₀(K)</td><td>{model.affineCount}</td></tr>
                <tr><td>無限遠チャート</td><td>U_∞(K)</td><td>{model.infinityChartCount}</td></tr>
                <tr><td>重複分（共通部分）</td><td>x≠0 ↔ w≠0</td><td>{model.overlapCount}</td></tr>
                <tr><td>左のみ（アフィン固有）</td><td>x = 0</td><td>{model.affineOnlyCount}</td></tr>
                <tr><td>右のみ（無限遠点）</td><td>w = 0</td><td>{model.infinityPointCount}</td></tr>
                <tr className="is-total"><td>射影点数 #C(K)</td><td>U₀ + U_∞ − 重複</td><td>{model.projectiveCount}</td></tr>
              </tbody>
            </table>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">貼り合わせ計数（選択中の <MathInline tex={`(${model.p},${model.n},${model.d},${model.a})`} />）</dt>
              <dd className="cc-math-flow is-primary">
                <MathInline tex="\#C(K)" /><MathInline tex={`= ${model.affineCount}`} /><MathInline tex={`+ ${model.infinityChartCount}`} /><MathInline tex={`- ${model.overlapCount}`} /><MathInline tex={`= ${model.projectiveCount}`} />
              </dd>
              <dd className="cc-math-flow">
                <MathInline tex={`= ${model.affineCount}`} /><MathInline tex={`+ ${model.infinityPointCount}`} /><span>（アフィン + 無限遠点）</span>
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">無限遠点の個数判定（<MathInline tex="w=0" />）</dt>
              {model.d % 2 === 1 ? (
                <dd className="cc-math-flow is-violet">
                  <MathInline tex={`d=${model.d}`} /><span>（奇数）</span><MathInline tex="\Rightarrow z^2 = 0" /><span>→ 無限遠点 1 個</span>
                </dd>
              ) : (
                <>
                  <dd className="cc-math-flow is-violet">
                    <MathInline tex={`d=${model.d}`} /><span>（偶数）</span><MathInline tex={`\\Rightarrow z^2 = ${model.a}`} /><span>（<MathInline tex={kTex} /> で{model.aIsSquareInK ? '平方' : '非平方'}）</span>
                  </dd>
                  <dd className="p3-readout-sub">
                    {model.n === 2 ? (
                      <><MathInline tex="n = 2" /> では <MathInline tex="a \ne 0" /> はすべて <MathInline tex={kTex} /> の平方となるため、無限遠点は常に 2 個です。</>
                    ) : model.aIsSquareInK ? (
                      <><MathInline tex={`a = ${model.a}`} /> は <MathInline tex={kTex} /> の平方なので、<MathInline tex="w = 0" /> 上に 2 個の無限遠点が現れます。</>
                    ) : (
                      <><MathInline tex={`a = ${model.a}`} /> は <MathInline tex={kTex} /> の非平方なので、<MathInline tex="w = 0" /> 上の無限遠点は 0 個です。</>
                    )}
                  </dd>
                </>
              )}
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">選択中の点と順逆対応</dt>
              {selectedPoint ? (
                selectedPoint.kind === 'overlap' ? (
                  <>
                    <dd className="cc-math-flow is-amber">
                      <MathInline tex={`(x,y) = ${selectedPoint.affineTex}`} /><MathInline tex="\longleftrightarrow" /><MathInline tex={`(w,z) = ${selectedPoint.infinityTex}`} />
                    </dd>
                    <dd className="p3-readout-sub">
                      <MathInline tex={`w = 1/x,\\; z = y/x^{${model.m}}`} /> および逆変換 <MathInline tex={`x = 1/w,\\; y = z/w^{${model.m}}`} /> で 1 対 1 に対応します。
                    </dd>
                  </>
                ) : (
                  <>
                    <dd className={`cc-math-flow ${selectedPoint.kind === 'affine-only' ? 'is-secondary' : 'is-violet'}`}>
                      <MathInline tex={selectedPoint.kind === 'affine-only' ? `(x,y) = ${selectedPoint.affineTex}` : `(w,z) = ${selectedPoint.infinityTex}`} />
                      <span>（片側チャートのみ）</span>
                    </dd>
                    <dd className="p3-readout-sub">{selectedPoint.noPartnerReason}</dd>
                  </>
                )
              ) : (
                <dd className="p3-readout-sub">選択可能な点がありません。</dd>
              )}
            </div>
          </dl>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
