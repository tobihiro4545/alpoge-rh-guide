import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { MathInline } from './Math';
import {
  PartThreeColumns,
  PartThreeFigure,
  PartThreePlotCard,
  clamp
} from './PartThreePlot';
import './GaussianPrimesFigure.css';

/* ============================================================================
 * 定数・型定義（検証用純関数の入出力型）
 * ============================================================================ */

export const GAUSSIAN_PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41] as const;
export type GaussianPrimeModulus = (typeof GAUSSIAN_PRIMES)[number];
export const GAUSSIAN_DEFAULT_P: GaussianPrimeModulus = 5;

export type GaussianSplittingKind = 'split' | 'ramified' | 'inert';
export type GaussianOrbitId = 'primary' | 'conjugate' | 'ramified';

export interface GaussianInt {
  readonly x: number;
  readonly y: number;
}

export interface GaussianResiduePoint {
  readonly t: number;
  readonly value: number;
  readonly isRoot: boolean;
  readonly orbitId: GaussianOrbitId | null;
}

export interface GaussianCirclePoint {
  readonly key: string;
  readonly x: number;
  readonly y: number;
  readonly angle: number;
  readonly norm: number;
  readonly rootT: number;
  readonly orbitId: GaussianOrbitId;
  readonly isOrbitRep: boolean;
  readonly isNonNegRep: boolean;
  readonly plainLabel: string;
  readonly texLabel: string;
}

export interface GaussianOrbitGroup {
  readonly orbitId: GaussianOrbitId;
  readonly rootT: number;
  readonly rep: GaussianCirclePoint;
  readonly points: readonly GaussianCirclePoint[];
}

export interface GaussianPrimeAnalysis {
  readonly p: GaussianPrimeModulus;
  readonly kind: GaussianSplittingKind;
  readonly e: number;
  readonly f: number;
  readonly g: number;
  readonly efgSum: number;
  readonly radius: number;
  readonly residues: readonly GaussianResiduePoint[];
  readonly roots: readonly number[];
  readonly circlePoints: readonly GaussianCirclePoint[];
  readonly orbits: readonly GaussianOrbitGroup[];
  readonly primaryRep: GaussianCirclePoint | null;
  readonly conjugateRep: GaussianCirclePoint | null;
  readonly circleEmptyMatchesInert: boolean;
}

export interface GaussianSelectionState {
  readonly selectedPointKey: string | null;
  readonly selectedT: number;
}

/* ============================================================================
 * 純関数：表記整形・剰余曲線・円上格子点・根対応・分解判定
 * ============================================================================ */

export function sanitizeGaussianPrime(p: number): GaussianPrimeModulus {
  for (const cand of GAUSSIAN_PRIMES) {
    if (p === cand) return cand;
  }
  return GAUSSIAN_DEFAULT_P;
}

export function gaussianPointKey(x: number, y: number): string {
  return `${x},${y}`;
}

/** ガウス整数 x + iy のプレーンテキスト表記（Unicode マイナス、±1i の 1 省略） */
export function formatGaussianIntPlain(x: number, y: number): string {
  const reStr = x < 0 ? `−${Math.abs(x)}` : String(x);
  if (y === 0) return reStr;
  const absY = Math.abs(y);
  const imMag = absY === 1 ? 'i' : `${absY}i`;
  if (x === 0) return y < 0 ? `−${imMag}` : imMag;
  return `${reStr}${y < 0 ? '−' : '+'}${imMag}`;
}

/** ガウス整数 x + iy の TeX 表記 */
export function formatGaussianIntTex(x: number, y: number): string {
  if (y === 0) return String(x);
  const absY = Math.abs(y);
  const imMag = absY === 1 ? 'i' : `${absY}i`;
  if (x === 0) return y < 0 ? `-${imMag}` : imMag;
  return `${x}${y < 0 ? '-' : '+'}${imMag}`;
}

/** イデアル pZ[i] + (i - t)Z[i] の生成元 (i - t) の TeX 表記 */
export function formatIdealGenTex(t: number): string {
  return t === 0 ? 'i' : `i-${t}`;
}

/** F_p 上の写像 t ↦ (t² + 1) mod p を t = 0..p-1 すべてについて計算 */
export function computeResidueCurve(p: number): readonly { readonly t: number; readonly value: number; readonly isRoot: boolean }[] {
  const out: { readonly t: number; readonly value: number; readonly isRoot: boolean }[] = [];
  for (let t = 0; t < p; t += 1) {
    const value = (t * t + 1) % p;
    out.push({ t, value, isRoot: value === 0 });
  }
  return out;
}

/** 整数格子 Z[i] 上で x² + y² = p を満たす全点を偏角順（[0, 2π)）で探索 */
export function findGaussianNormPoints(p: number): readonly GaussianInt[] {
  const limit = Math.floor(Math.sqrt(p));
  const pts: GaussianInt[] = [];
  for (let x = -limit; x <= limit; x += 1) {
    const rem = p - x * x;
    if (rem < 0) continue;
    const y = Math.round(Math.sqrt(rem));
    if (y * y !== rem) continue;
    if (y === 0) {
      pts.push({ x, y: 0 });
    } else {
      pts.push({ x, y });
      pts.push({ x, y: -y });
    }
  }
  pts.sort((a, b) => {
    const angA = (Math.atan2(a.y, a.x) + 2 * Math.PI) % (2 * Math.PI);
    const angB = (Math.atan2(b.y, b.x) + 2 * Math.PI) % (2 * Math.PI);
    return angA - angB;
  });
  return pts;
}

/**
 * 円上の格子点 x + iy に対し、(p, i - t) の法のもとで x + t y ≡ 0 (mod p)
 * かつ t² + 1 ≡ 0 (mod p) を満たす根 t ∈ {0..p-1} を実計算で求める。
 */
export function findRootForGaussianPoint(x: number, y: number, p: number): number | null {
  for (let t = 0; t < p; t += 1) {
    if ((t * t + 1) % p !== 0) continue;
    const cong = ((x + t * y) % p + p) % p;
    if (cong === 0) return t;
  }
  return null;
}

/**
 * 素数 p について F_p 上の t² + 1 mod p の根の計算と Z[i] 上の x² + y² = p の探索を
 * ともに実行し、分解型・(e,f,g)・単元軌道・根との対応を純関数として組み立てる。
 */
export function analyzeGaussianPrime(pInput: number): GaussianPrimeAnalysis {
  const p = sanitizeGaussianPrime(pInput);
  const rawResidues = computeResidueCurve(p);
  const roots = rawResidues.filter((r) => r.isRoot).map((r) => r.t);
  const rawPoints = findGaussianNormPoints(p);

  // 分解型は F_p 上の t² + 1 の根の個数（デデキント=クンマーの分解原理）から実計算で判定
  const kind: GaussianSplittingKind =
    roots.length === 2 ? 'split' : roots.length === 1 ? 'ramified' : 'inert';

  const e = kind === 'ramified' ? 2 : 1;
  const f = kind === 'inert' ? 2 : 1;
  const g = kind === 'split' ? 2 : 1;
  const efgSum = e * f * g;

  // 非負代表 x ≥ y ≥ 0 を探索（分解・分岐では一意）
  const nonNegRaw = rawPoints.find((pt) => pt.x >= pt.y && pt.y >= 0) ?? null;
  const primaryRoot = nonNegRaw ? findRootForGaussianPoint(nonNegRaw.x, nonNegRaw.y, p) : null;
  const conjugateRoot =
    kind === 'split' && nonNegRaw
      ? findRootForGaussianPoint(nonNegRaw.x, -nonNegRaw.y, p)
      : null;

  const rootToOrbit = new Map<number, GaussianOrbitId>();
  if (kind === 'ramified' && primaryRoot !== null) {
    rootToOrbit.set(primaryRoot, 'ramified');
  } else if (kind === 'split' && primaryRoot !== null && conjugateRoot !== null) {
    rootToOrbit.set(primaryRoot, 'primary');
    rootToOrbit.set(conjugateRoot, 'conjugate');
  }

  const circlePoints: GaussianCirclePoint[] = [];
  for (const pt of rawPoints) {
    const rootT = findRootForGaussianPoint(pt.x, pt.y, p);
    if (rootT === null) continue;
    const orbitId = rootToOrbit.get(rootT) ?? 'primary';
    const isNonNegRep = nonNegRaw !== null && pt.x === nonNegRaw.x && pt.y === nonNegRaw.y;
    const isConjRep =
      kind === 'split' && nonNegRaw !== null && pt.x === nonNegRaw.x && pt.y === -nonNegRaw.y;
    const isOrbitRep = isNonNegRep || isConjRep;
    circlePoints.push({
      key: gaussianPointKey(pt.x, pt.y),
      x: pt.x,
      y: pt.y,
      angle: (Math.atan2(pt.y, pt.x) + 2 * Math.PI) % (2 * Math.PI),
      norm: pt.x * pt.x + pt.y * pt.y,
      rootT,
      orbitId,
      isOrbitRep,
      isNonNegRep,
      plainLabel: formatGaussianIntPlain(pt.x, pt.y),
      texLabel: formatGaussianIntTex(pt.x, pt.y)
    });
  }

  const orbits: GaussianOrbitGroup[] = [];
  const orbitOrder: readonly GaussianOrbitId[] =
    kind === 'split' ? ['primary', 'conjugate'] : kind === 'ramified' ? ['ramified'] : [];

  for (const oid of orbitOrder) {
    const pts = circlePoints.filter((cp) => cp.orbitId === oid);
    if (pts.length === 0) continue;
    const rep = pts.find((cp) => cp.isOrbitRep) ?? pts[0];
    orbits.push({
      orbitId: oid,
      rootT: rep.rootT,
      rep,
      points: pts
    });
  }

  const residues: GaussianResiduePoint[] = rawResidues.map((r) => ({
    t: r.t,
    value: r.value,
    isRoot: r.isRoot,
    orbitId: r.isRoot ? (rootToOrbit.get(r.t) ?? null) : null
  }));

  const primaryRep = circlePoints.find((cp) => cp.isNonNegRep) ?? null;
  const conjugateRep =
    kind === 'split' ? (circlePoints.find((cp) => cp.orbitId === 'conjugate' && cp.isOrbitRep) ?? null) : null;

  return {
    p,
    kind,
    e,
    f,
    g,
    efgSum,
    radius: Math.sqrt(p),
    residues,
    roots,
    circlePoints,
    orbits,
    primaryRep,
    conjugateRep,
    circleEmptyMatchesInert: (rawPoints.length === 0) === (kind === 'inert')
  };
}

/** 素数切替後・初期値の選択状態（分解・分岐は x ≥ y ≥ 0 代表と対応根 t、不活性は点なし・t=0） */
export function getDefaultSelectionForPrime(analysis: GaussianPrimeAnalysis): GaussianSelectionState {
  if (analysis.primaryRep) {
    return {
      selectedPointKey: analysis.primaryRep.key,
      selectedT: analysis.primaryRep.rootT
    };
  }
  return {
    selectedPointKey: null,
    selectedT: 0
  };
}

/**
 * 剰余 t を変更した後の選択状態を解決する。
 * t が根以外なら格子点選択を解除（null）し、根なら現在点が同軌道なら維持、
 * そうでなければ対応軌道の代表点を選択する。
 */
export function resolveSelectionAfterTChange(
  analysis: GaussianPrimeAnalysis,
  nextTInput: number,
  currentPointKey: string | null
): GaussianSelectionState {
  const nextT = ((Math.trunc(nextTInput) % analysis.p) + analysis.p) % analysis.p;
  const residue = analysis.residues[nextT];
  if (!residue || !residue.isRoot || residue.orbitId === null) {
    return { selectedPointKey: null, selectedT: nextT };
  }
  const currentPt = currentPointKey
    ? (analysis.circlePoints.find((cp) => cp.key === currentPointKey) ?? null)
    : null;
  if (currentPt && currentPt.rootT === nextT) {
    return { selectedPointKey: currentPt.key, selectedT: nextT };
  }
  const targetOrbit = analysis.orbits.find((o) => o.rootT === nextT) ?? null;
  return {
    selectedPointKey: targetOrbit ? targetOrbit.rep.key : null,
    selectedT: nextT
  };
}

/** 剰余グラフ（0..p-1）の目盛りを p=41 でも重ならない刻みで生成 */
export function buildResidueAxisTicks(p: number): readonly number[] {
  const step = p <= 7 ? 1 : p <= 13 ? 2 : p <= 23 ? 5 : 10;
  const ticks: number[] = [];
  for (let v = 0; v < p; v += step) {
    ticks.push(v);
  }
  return ticks;
}

/** 左パネル（複素平面格子）の整数目盛りを生成 */
export function buildLatticeAxisTicks(maxCoord: number): readonly number[] {
  const step = maxCoord <= 3 ? 1 : 2;
  const ticks: number[] = [];
  const start = Math.floor(maxCoord / step) * step;
  for (let v = -start; v <= start; v += step) {
    ticks.push(v);
  }
  return ticks;
}

/* ============================================================================
 * 軌道の色・形ヘルパー（左右パネルおよび凡例・ボタンで完全統一）
 * ============================================================================ */

function orbitColorVar(orbitId: GaussianOrbitId): string {
  if (orbitId === 'primary') return 'var(--p3-primary)';
  if (orbitId === 'conjugate') return 'var(--p3-rose)';
  return 'var(--p3-amber)';
}

function OrbitMarkerShape({
  orbitId,
  cx,
  cy,
  size,
  fill,
  stroke = 'var(--bg-main)',
  strokeWidth = 1.3
}: {
  readonly orbitId: GaussianOrbitId;
  readonly cx: number;
  readonly cy: number;
  readonly size: number;
  readonly fill: string;
  readonly stroke?: string;
  readonly strokeWidth?: number;
}) {
  if (orbitId === 'conjugate') {
    const r = size + 0.9;
    return (
      <polygon
        points={`${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    );
  }
  if (orbitId === 'ramified') {
    const h = size * 0.92;
    return (
      <rect
        x={cx - h}
        y={cy - h}
        width={h * 2}
        height={h * 2}
        rx={1.1}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    );
  }
  return <circle cx={cx} cy={cy} r={size} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />;
}

function LegendSwatch({ kind, color }: { readonly kind: 'circle' | 'diamond' | 'square' | 'ring' | 'dashed'; readonly color: string }) {
  return (
    <svg className="gp-swatch-svg" viewBox="0 0 14 12" aria-hidden="true">
      {kind === 'circle' ? (
        <circle cx="7" cy="6" r="3.8" fill={color} />
      ) : kind === 'diamond' ? (
        <polygon points="7,1.5 11.5,6 7,10.5 2.5,6" fill={color} />
      ) : kind === 'square' ? (
        <rect x="3.2" y="2.2" width="7.6" height="7.6" rx="1" fill={color} />
      ) : kind === 'ring' ? (
        <circle cx="7" cy="6" r="4.2" fill="none" stroke={color} strokeWidth="1.7" />
      ) : (
        <line x1="1" y1="6" x2="13" y2="6" stroke={color} strokeWidth="1.8" strokeDasharray="3.5 2.2" />
      )}
    </svg>
  );
}

/* ============================================================================
 * 上段左 SVG：ガウス整数格子 Z[i] と円 x² + y² = p（1:1 同縮尺・キーボード対応）
 * ============================================================================ */

const SVG_W = 300;
const SVG_H = 300;
const PAD_L = 36;
const PAD_R = 16;
const PAD_T = 18;
const PAD_B = 36;
const PLOT_W = SVG_W - PAD_L - PAD_R; // 248
const PLOT_H = SVG_H - PAD_T - PAD_B; // 246
const SQUARE_SIZE = Math.min(PLOT_W, PLOT_H); // 246
const SQ_X = PAD_L + (PLOT_W - SQUARE_SIZE) / 2;
const SQ_Y = PAD_T;
const ORIGIN_X = SQ_X + SQUARE_SIZE / 2;
const ORIGIN_Y = SQ_Y + SQUARE_SIZE / 2;

function GaussianLatticeSvg({
  analysis,
  selectedPoint,
  activeOrbitId,
  onSelectPoint
}: {
  readonly analysis: GaussianPrimeAnalysis;
  readonly selectedPoint: GaussianCirclePoint | null;
  readonly activeOrbitId: GaussianOrbitId | null;
  readonly onSelectPoint: (pt: GaussianCirclePoint) => void;
}) {
  const clipId = `${useId()}-gp-lat-clip`;
  const nodeRefs = useRef<Map<string, SVGGElement>>(new Map());

  const maxCoord = Math.max(2, Math.ceil(analysis.radius));
  const extent = maxCoord + 0.55;
  const pxPerUnit = SQUARE_SIZE / (2 * extent);
  const mapX = (re: number) => ORIGIN_X + re * pxPerUnit;
  const mapY = (im: number) => ORIGIN_Y - im * pxPerUnit;
  const ticks = useMemo(() => buildLatticeAxisTicks(maxCoord), [maxCoord]);

  // 背景の整数格子点（円上の点は前面に別描画）
  const bgPoints = useMemo(() => {
    const circleSet = new Set(analysis.circlePoints.map((cp) => cp.key));
    const pts: { readonly x: number; readonly y: number }[] = [];
    for (let x = -maxCoord; x <= maxCoord; x += 1) {
      for (let y = -maxCoord; y <= maxCoord; y += 1) {
        if (circleSet.has(gaussianPointKey(x, y))) continue;
        pts.push({ x, y });
      }
    }
    return pts;
  }, [maxCoord, analysis.circlePoints]);

  const bgDotR = maxCoord <= 3 ? 2.1 : maxCoord <= 5 ? 1.75 : 1.4;

  const handlePointKeyDown = (e: KeyboardEvent<SVGGElement>, idx: number) => {
    const total = analysis.circlePoints.length;
    if (total === 0) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectPoint(analysis.circlePoints[idx]);
      return;
    }
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      nextIdx = (idx + 1) % total;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      nextIdx = (idx - 1 + total) % total;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = total - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const target = analysis.circlePoints[nextIdx];
      onSelectPoint(target);
      nodeRefs.current.get(target.key)?.focus();
    }
  };

  const tabStopKey =
    selectedPoint && analysis.circlePoints.some((cp) => cp.key === selectedPoint.key)
      ? selectedPoint.key
      : (analysis.circlePoints[0]?.key ?? null);

  const ariaLabel =
    analysis.kind === 'inert'
      ? `ガウス整数格子と半径 √${analysis.p} の円（円上に格子点なし・不活性）`
      : `ガウス整数格子と半径 √${analysis.p} の円（円上の格子点 ${analysis.circlePoints.length} 個、矢印キーと Enter で選択可能）`;

  return (
    <div className="p3-svg-wrap">
      <svg className="p3-svg" viewBox={`0 0 ${SVG_W} ${SVG_H}`} role="group" aria-label={ariaLabel}>
        <defs>
          <clipPath id={clipId}>
            <rect x={SQ_X} y={SQ_Y} width={SQUARE_SIZE} height={SQUARE_SIZE} />
          </clipPath>
        </defs>

        <rect x={SQ_X} y={SQ_Y} width={SQUARE_SIZE} height={SQUARE_SIZE} fill="var(--bg-sub)" />

        {/* グリッド線と枠外目盛り */}
        {ticks.map((tv) => {
          const px = mapX(tv);
          const py = mapY(tv);
          const isZero = tv === 0;
          const labelRe = tv < 0 ? `−${Math.abs(tv)}` : String(tv);
          const labelIm = tv === 0 ? '0' : tv === 1 ? 'i' : tv === -1 ? '−i' : tv < 0 ? `−${Math.abs(tv)}i` : `${tv}i`;
          return (
            <g key={`gt-${tv}`}>
              <line
                x1={px}
                y1={SQ_Y}
                x2={px}
                y2={SQ_Y + SQUARE_SIZE}
                stroke={isZero ? 'var(--p3-axis)' : 'var(--p3-grid)'}
                strokeWidth={isZero ? 1.2 : 0.85}
              />
              <line
                x1={SQ_X}
                y1={py}
                x2={SQ_X + SQUARE_SIZE}
                y2={py}
                stroke={isZero ? 'var(--p3-axis)' : 'var(--p3-grid)'}
                strokeWidth={isZero ? 1.2 : 0.85}
              />
              <text x={px} y={SQ_Y + SQUARE_SIZE + 15} textAnchor="middle" fontSize={9.8} fill="var(--text-sub)">
                {labelRe}
              </text>
              <text x={SQ_X - 6} y={py + 3.4} textAnchor="end" fontSize={9.8} fill="var(--text-sub)">
                {labelIm}
              </text>
            </g>
          );
        })}

        <g clipPath={`url(#${clipId})`}>
          {/* 背景格子点 */}
          <g pointerEvents="none">
            {bgPoints.map((pt) => (
              <circle
                key={`bg-${pt.x}-${pt.y}`}
                cx={mapX(pt.x)}
                cy={mapY(pt.y)}
                r={pt.x === 0 && pt.y === 0 ? bgDotR + 0.9 : bgDotR}
                fill={pt.x === 0 && pt.y === 0 ? 'var(--bg-main)' : 'var(--p3-muted)'}
                stroke={pt.x === 0 && pt.y === 0 ? 'var(--p3-axis)' : 'none'}
                strokeWidth={pt.x === 0 && pt.y === 0 ? 1.4 : 0}
                opacity={pt.x === 0 && pt.y === 0 ? 1 : 0.42}
              />
            ))}

            {/* 半径 √p の円 */}
            <circle
              cx={ORIGIN_X}
              cy={ORIGIN_Y}
              r={analysis.radius * pxPerUnit}
              fill="none"
              stroke={analysis.kind === 'inert' ? 'var(--p3-secondary)' : 'var(--p3-axis)'}
              strokeWidth={analysis.kind === 'inert' ? 1.65 : 1.35}
              strokeDasharray={analysis.kind === 'inert' ? '5 3' : '4 3'}
              opacity={0.92}
            />

            {/* 単元倍軌道の正方形ガイド（±1, ±i 回転の 4 点を結ぶ） */}
            {analysis.orbits.map((orbit) => {
              const isActive = activeOrbitId === orbit.orbitId;
              const poly = orbit.points
                .map((cp) => `${mapX(cp.x).toFixed(2)},${mapY(cp.y).toFixed(2)}`)
                .join(' ');
              return (
                <polygon
                  key={`orb-${orbit.orbitId}`}
                  points={poly}
                  fill="none"
                  stroke={orbitColorVar(orbit.orbitId)}
                  strokeWidth={isActive ? 1.45 : 1.0}
                  strokeDasharray="3 2.5"
                  opacity={activeOrbitId === null ? 0.45 : isActive ? 0.72 : 0.24}
                />
              );
            })}

            {/* 選択中の格子点への動径線と選択リング（全マーカーの背面に描画） */}
            {selectedPoint ? (
              <>
                <line
                  x1={ORIGIN_X}
                  y1={ORIGIN_Y}
                  x2={mapX(selectedPoint.x)}
                  y2={mapY(selectedPoint.y)}
                  stroke={orbitColorVar(selectedPoint.orbitId)}
                  strokeWidth={1.65}
                  opacity={0.78}
                />
                <circle
                  cx={mapX(selectedPoint.x)}
                  cy={mapY(selectedPoint.y)}
                  r={8.4}
                  fill="none"
                  stroke={orbitColorVar(selectedPoint.orbitId)}
                  strokeWidth={1.7}
                  opacity={0.88}
                />
              </>
            ) : null}
          </g>

          {/* 円上の格子点（クリック・キーボード選択可能、roving tabIndex） */}
          {analysis.circlePoints.map((cp, idx) => {
            const px = mapX(cp.x);
            const py = mapY(cp.y);
            const isSelected = selectedPoint?.key === cp.key;
            const isActiveOrbit = activeOrbitId === cp.orbitId;
            const color = orbitColorVar(cp.orbitId);
            const baseSize = isSelected ? 5.1 : isActiveOrbit ? 4.3 : 3.7;
            const opacity = activeOrbitId === null ? 0.88 : isActiveOrbit ? 1 : 0.52;
            const orbitName =
              cp.orbitId === 'primary'
                ? '代表軌道'
                : cp.orbitId === 'conjugate'
                  ? '共役軌道'
                  : '分岐軌道';
            return (
              <g
                key={cp.key}
                ref={(el) => {
                  if (el) nodeRefs.current.set(cp.key, el);
                  else nodeRefs.current.delete(cp.key);
                }}
                className="gp-svg-hit"
                role="button"
                tabIndex={cp.key === tabStopKey ? 0 : -1}
                aria-label={`格子点 ${cp.plainLabel}（${orbitName}、対応根 t=${cp.rootT}）`}
                aria-pressed={isSelected}
                onClick={() => onSelectPoint(cp)}
                onKeyDown={(e) => handlePointKeyDown(e, idx)}
              >
                <title>{`${cp.plainLabel}（t=${cp.rootT}）`}</title>
                <circle cx={px} cy={py} r={10} fill="transparent" />
                <circle
                  className="gp-focus-ring"
                  cx={px}
                  cy={py}
                  r={10.5}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={2}
                  pointerEvents="none"
                />
                <g opacity={opacity}>
                  <OrbitMarkerShape orbitId={cp.orbitId} cx={px} cy={py} size={baseSize} fill={color} />
                </g>
              </g>
            );
          })}
        </g>

        <rect x={SQ_X} y={SQ_Y} width={SQUARE_SIZE} height={SQUARE_SIZE} fill="none" stroke="var(--border)" strokeWidth={1} />
        <text x={ORIGIN_X} y={SVG_H - 5} textAnchor="middle" fontSize={10.4} fill="var(--text-sub)" className="p3-svg-math">
          Re
        </text>
        <text x={SQ_X + 4} y={SQ_Y - 5} textAnchor="start" fontSize={10.4} fill="var(--text-sub)" className="p3-svg-math">
          Im
        </text>
      </svg>
    </div>
  );
}

/* ============================================================================
 * 上段右 SVG：F_p 上の t ↦ (t² + 1) mod p の剰余点列（p=41 対応・キーボード対応）
 * ============================================================================ */

const RES_X_INSET = 14;
const RES_INNER_W = PLOT_W - RES_X_INSET * 2; // 220
const RES_Y_INSET_TOP = 15;
const RES_Y_INSET_BOTTOM = 28;
const RES_INNER_H = PLOT_H - RES_Y_INSET_TOP - RES_Y_INSET_BOTTOM; // 203

function ResidueModPSvg({
  analysis,
  selectedT,
  onSelectT
}: {
  readonly analysis: GaussianPrimeAnalysis;
  readonly selectedT: number;
  readonly onSelectT: (t: number) => void;
}) {
  const clipId = `${useId()}-gp-res-clip`;
  const nodeRefs = useRef<Map<number, SVGGElement>>(new Map());

  const p = analysis.p;
  const span = Math.max(1, p - 1);

  const mapX = (t: number) => PAD_L + RES_X_INSET + (t / span) * RES_INNER_W;
  const mapY = (v: number) => PAD_T + RES_Y_INSET_TOP + ((span - v) / span) * RES_INNER_H;

  const ticks = useMemo(() => buildResidueAxisTicks(p), [p]);
  const stepPx = RES_INNER_W / span;
  const hitHalfW = Math.min(11, stepPx * 0.49);
  const normalDotR = p <= 13 ? 3.5 : p <= 23 ? 2.8 : 2.15;
  const rootSize = p <= 17 ? 5.0 : 4.4;
  const zeroY = mapY(0);
  const tabStopT = selectedT >= 0 && selectedT < p ? selectedT : 0;

  const handleResidueKeyDown = (e: KeyboardEvent<SVGGElement>, t: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectT(t);
      return;
    }
    let nextT: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      nextT = (t + 1) % p;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      nextT = (t - 1 + p) % p;
    } else if (e.key === 'Home') {
      nextT = 0;
    } else if (e.key === 'End') {
      nextT = p - 1;
    }
    if (nextT !== null) {
      e.preventDefault();
      onSelectT(nextT);
      nodeRefs.current.get(nextT)?.focus();
    }
  };

  // 根ラベルのみをゼロ行の下（フォーカス輪と下枠の間の独立領域）に配置
  const rootLabels = useMemo(() => {
    const roots = analysis.residues.filter((r) => r.isRoot && r.orbitId !== null);
    return roots.map((r) => {
      const px = mapX(r.t);
      const text = `t=${r.t}`;
      const estHalf = text.length * 2.9 + 3;
      const x = clamp(px, PAD_L + estHalf + 2, PAD_L + PLOT_W - estHalf - 2);
      return {
        t: r.t,
        x,
        y: zeroY + 21,
        text,
        color: orbitColorVar(r.orbitId as GaussianOrbitId)
      };
    });
  }, [analysis.residues, span, zeroY]);

  const selectedRes = analysis.residues[selectedT];

  return (
    <div className="p3-svg-wrap">
      <svg
        className="p3-svg"
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        role="group"
        aria-label={`F_${p} 上の t ↦ (t² + 1) mod ${p} の全 ${p} 点グラフ（クリックおよび矢印キーで t を選択可能）`}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={PAD_L} y={PAD_T} width={PLOT_W} height={PLOT_H} />
          </clipPath>
        </defs>

        <rect x={PAD_L} y={PAD_T} width={PLOT_W} height={PLOT_H} fill="var(--bg-sub)" />

        {/* グリッド線と枠外目盛り */}
        {ticks.map((tv) => {
          const px = mapX(tv);
          const py = mapY(tv);
          const isZero = tv === 0;
          return (
            <g key={`rt-${tv}`} pointerEvents="none">
              <line
                x1={px}
                y1={PAD_T}
                x2={px}
                y2={PAD_T + PLOT_H}
                stroke="var(--p3-grid)"
                strokeWidth={0.85}
              />
              {!isZero ? (
                <line
                  x1={PAD_L}
                  y1={py}
                  x2={PAD_L + PLOT_W}
                  y2={py}
                  stroke="var(--p3-grid)"
                  strokeWidth={0.85}
                />
              ) : null}
              <text x={px} y={PAD_T + PLOT_H + 15} textAnchor="middle" fontSize={9.8} fill="var(--text-sub)">
                {tv}
              </text>
              <text
                x={PAD_L - 6}
                y={py + 3.4}
                textAnchor="end"
                fontSize={9.8}
                fontWeight={isZero ? 700 : 400}
                fill={isZero ? 'var(--text-main)' : 'var(--text-sub)'}
              >
                {tv}
              </text>
            </g>
          );
        })}

        <g clipPath={`url(#${clipId})`}>
          {/* 値が 0 の水平基準線（強調表示） */}
          <line
            x1={PAD_L}
            y1={zeroY}
            x2={PAD_L + PLOT_W}
            y2={zeroY}
            stroke="var(--text-sub)"
            strokeWidth={1.85}
            opacity={0.82}
            pointerEvents="none"
          />

          {/* 装飾・ガイド層（すべて pointerEvents="none"） */}
          <g pointerEvents="none">
            {/* 選択中の t の垂直ガイド線 */}
            <line
              x1={mapX(selectedT)}
              y1={PAD_T}
              x2={mapX(selectedT)}
              y2={PAD_T + PLOT_H}
              stroke={
                selectedRes && selectedRes.orbitId
                  ? orbitColorVar(selectedRes.orbitId)
                  : 'var(--p3-violet)'
              }
              strokeWidth={1.35}
              strokeDasharray="3.5 3"
              opacity={0.78}
            />

            {/* 非根点の薄い垂直ステム（p ≤ 23 のみで軽快さを維持） */}
            {p <= 23
              ? analysis.residues.map((r) => {
                  if (r.isRoot) return null;
                  const px = mapX(r.t);
                  return (
                    <line
                      key={`st-${r.t}`}
                      x1={px}
                      y1={zeroY}
                      x2={px}
                      y2={mapY(r.value)}
                      stroke="var(--p3-muted)"
                      strokeWidth={0.85}
                      opacity={r.t === selectedT ? 0.55 : 0.22}
                    />
                  );
                })
              : null}

            {/* 選択中の輪（全点の背面に描画し隣接点の中心・形・色を妨げない） */}
            {selectedRes ? (
              <circle
                cx={mapX(selectedRes.t)}
                cy={mapY(selectedRes.value)}
                r={selectedRes.isRoot ? 7.8 : p > 23 ? 6.2 : 7.5}
                fill="none"
                stroke={selectedRes.orbitId ? orbitColorVar(selectedRes.orbitId) : 'var(--p3-violet)'}
                strokeWidth={1.65}
                opacity={0.88}
              />
            ) : null}
          </g>

          {/* 全剰余点 t = 0..p-1（クリック・キーボード選択可能、roving tabIndex） */}
          {analysis.residues.map((r) => {
            const px = mapX(r.t);
            const py = mapY(r.value);
            const isSelected = r.t === selectedT;
            const color = r.orbitId ? orbitColorVar(r.orbitId) : isSelected ? 'var(--p3-violet)' : 'var(--p3-muted)';
            const statusText = r.isRoot ? '根（≡ 0）' : `非根（≡ ${r.value}）`;
            return (
              <g
                key={`res-${r.t}`}
                ref={(el) => {
                  if (el) nodeRefs.current.set(r.t, el);
                  else nodeRefs.current.delete(r.t);
                }}
                className="gp-svg-hit"
                role="button"
                tabIndex={r.t === tabStopT ? 0 : -1}
                aria-label={`t=${r.t}、t²+1 ≡ ${r.value} (mod ${p})、${statusText}`}
                aria-pressed={isSelected}
                onClick={() => onSelectT(r.t)}
                onKeyDown={(e) => handleResidueKeyDown(e, r.t)}
              >
                <title>{`t=${r.t}: t²+1 ≡ ${r.value} (mod ${p})`}</title>
                <rect
                  x={px - hitHalfW}
                  y={Math.min(py, zeroY) - 10}
                  width={hitHalfW * 2}
                  height={Math.max(20, Math.abs(zeroY - py) + 20)}
                  fill="transparent"
                />
                <circle
                  className="gp-focus-ring"
                  cx={px}
                  cy={py}
                  r={9.2}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={1.9}
                  pointerEvents="none"
                />
                {r.isRoot && r.orbitId ? (
                  <OrbitMarkerShape
                    orbitId={r.orbitId}
                    cx={px}
                    cy={py}
                    size={isSelected ? rootSize + 0.5 : rootSize}
                    fill={color}
                  />
                ) : (
                  <circle
                    cx={px}
                    cy={py}
                    r={isSelected ? normalDotR + 0.9 : normalDotR}
                    fill={color}
                    stroke="var(--bg-main)"
                    strokeWidth={isSelected ? 1.2 : 0.75}
                    opacity={isSelected ? 1 : 0.8}
                  />
                )}
              </g>
            );
          })}

          {/* 根のラベル（ゼロ行の下の独立帯） */}
          {rootLabels.map((lb) => (
            <text
              key={`rl-${lb.t}`}
              x={lb.x}
              y={lb.y}
              textAnchor="middle"
              fontSize={9.2}
              fontWeight={700}
              fill={lb.color}
              className="gp-svg-label p3-svg-math"
              pointerEvents="none"
            >
              {lb.text}
            </text>
          ))}
        </g>

        <rect x={PAD_L} y={PAD_T} width={PLOT_W} height={PLOT_H} fill="none" stroke="var(--border)" strokeWidth={1} />
        <text x={PAD_L + PLOT_W / 2} y={SVG_H - 5} textAnchor="middle" fontSize={10.2} fill="var(--text-sub)" className="p3-svg-math">
          t ∈ &#123;0,…,p−1&#125;
        </text>
        <text x={PAD_L + 4} y={PAD_T - 5} textAnchor="start" fontSize={10.0} fill="var(--text-sub)" className="p3-svg-math">
          (t²+1) mod p
        </text>
      </svg>
    </div>
  );
}

/* ============================================================================
 * メイン対話図コンポーネント：fig-43-01（ガウス整数で素数はどう分かれるか）
 * ============================================================================ */

export function GaussianPrimesFigure() {
  const sliderTId = useId();
  const [p, setP] = useState<GaussianPrimeModulus>(GAUSSIAN_DEFAULT_P);
  const initialAnalysis = useMemo(() => analyzeGaussianPrime(GAUSSIAN_DEFAULT_P), []);
  const initialSel = useMemo(() => getDefaultSelectionForPrime(initialAnalysis), [initialAnalysis]);

  const [selectedPointKey, setSelectedPointKey] = useState<string | null>(initialSel.selectedPointKey);
  const [selectedT, setSelectedT] = useState<number>(initialSel.selectedT);

  const analysis = useMemo(() => analyzeGaussianPrime(p), [p]);
  const selectedPoint = useMemo(
    () =>
      selectedPointKey
        ? (analysis.circlePoints.find((cp) => cp.key === selectedPointKey) ?? null)
        : null,
    [analysis.circlePoints, selectedPointKey]
  );
  const selectedResidue = analysis.residues[selectedT] ?? analysis.residues[0];
  const activeOrbitId: GaussianOrbitId | null = selectedPoint
    ? selectedPoint.orbitId
    : selectedResidue.orbitId;

  const handleSelectPrime = (nextP: GaussianPrimeModulus) => {
    setP(nextP);
    const nextAnalysis = analyzeGaussianPrime(nextP);
    const nextSel = getDefaultSelectionForPrime(nextAnalysis);
    setSelectedPointKey(nextSel.selectedPointKey);
    setSelectedT(nextSel.selectedT);
  };

  const handleSelectPoint = (cp: GaussianCirclePoint) => {
    setSelectedPointKey(cp.key);
    setSelectedT(cp.rootT);
  };

  const handleSelectT = (nextT: number) => {
    const resolved = resolveSelectionAfterTChange(analysis, nextT, selectedPointKey);
    setSelectedPointKey(resolved.selectedPointKey);
    setSelectedT(resolved.selectedT);
  };

  const handleReset = () => {
    setP(GAUSSIAN_DEFAULT_P);
    setSelectedPointKey(initialSel.selectedPointKey);
    setSelectedT(initialSel.selectedT);
  };

  const kindLabel =
    analysis.kind === 'split'
      ? '分解'
      : analysis.kind === 'ramified'
        ? '分岐'
        : '不活性';
  const kindTagClass =
    analysis.kind === 'split'
      ? 'is-exact'
      : analysis.kind === 'ramified'
        ? 'is-amber'
        : 'is-approx';

  const activeOrbit = activeOrbitId
    ? (analysis.orbits.find((o) => o.orbitId === activeOrbitId) ?? null)
    : null;

  const congValue = selectedPoint ? selectedPoint.x + selectedT * selectedPoint.y : null;

  return (
    <div className="gp-root">
      <PartThreeFigure
        ariaLabel="図 43.1 ガウス整数で素数はどう分かれるか"
        title={<>図 43.1　ガウス整数で素数はどう分かれるか（<MathInline tex={`p=${analysis.p}`} />）</>}
        subtitle="点を選ぶと、対応する根と単元倍の4点が一緒に光ります。"
        toolbar={
          <div className="p3-toolbar">
            <div className="p3-toolbar-top">
              <span className="p3-toolbar-label">
                素数 <MathInline tex="p" />
              </span>
              <div className="p3-toolbar-actions">
                <span className={`p3-kind-tag ${kindTagClass}`}>{kindLabel}</span>
                <button
                  type="button"
                  className="p3-chip-btn is-sm is-reset"
                  aria-label="リセット（p=5, 2+i, t=3）"
                  title="初期状態（p=5, 2+i, t=3）に戻す"
                  onClick={handleReset}
                >
                  リセット
                </button>
              </div>
            </div>
            <div className="p3-btn-row" role="group" aria-label="素数 p の選択">
              {GAUSSIAN_PRIMES.map((prime) => (
                <button
                  key={prime}
                  type="button"
                  className={`p3-chip-btn is-sm${analysis.p === prime ? ' is-active' : ''}`}
                  aria-pressed={analysis.p === prime}
                  onClick={() => handleSelectPrime(prime)}
                >
                  {prime}
                </button>
              ))}
            </div>
          </div>
        }
        disclaimer={
          <>
            注記：本図は <MathInline tex="p\le 41" /> の具体計算の観察であり、証明の代わりにはなりません（分解法則の証明は本文 §43.1〜43.2）。ここで円上の点がないときに不活性といえるのは、ガウス整数環 <MathInline tex="\mathbb{Z}[i]" /> のイデアルがすべて単項だからです。一方、<MathInline tex="\mathbb{Z}[\sqrt{-5}]" /> では <MathInline tex="3" /> は分解しますが、ノルム <MathInline tex="3" /> の元はありません（本文 §43.2）。
          </>
        }
      >
        <PartThreeColumns placement="top" ratio="1:1">
          <PartThreePlotCard
            heading={<>格子 <MathInline tex="\mathbb{Z}[i]" /> と円 <MathInline tex={`x^2+y^2=${analysis.p}`} /></>}
            note={`同縮尺・${analysis.circlePoints.length} 点`}
          >
            <GaussianLatticeSvg
              analysis={analysis}
              selectedPoint={selectedPoint}
              activeOrbitId={activeOrbitId}
              onSelectPoint={handleSelectPoint}
            />
            <div className="gp-inspect-bar" aria-live="polite">
              {selectedPoint ? (
                <>
                  <span className="p3-mono">
                    選択：{selectedPoint.plainLabel}（N={selectedPoint.norm}）
                  </span>
                  <span
                    className={`gp-inspect-detail ${
                      selectedPoint.orbitId === 'primary'
                        ? 'is-primary'
                        : selectedPoint.orbitId === 'conjugate'
                          ? 'is-rose'
                          : 'is-amber'
                    }`}
                  >
                    対応根 t={selectedPoint.rootT}
                  </span>
                </>
              ) : (
                <>
                  <span className="p3-mono">格子点：未選択</span>
                  <span className="gp-inspect-detail is-violet">
                    {analysis.kind === 'inert'
                      ? `x²+y²=${analysis.p} の整数解なし`
                      : `t=${selectedT} は非根`}
                  </span>
                </>
              )}
            </div>
            <div className="gp-legend-custom" aria-label="左図の凡例">
              {analysis.kind === 'split' && analysis.primaryRep && analysis.conjugateRep ? (
                <>
                  <span className="gp-legend-item">
                    <LegendSwatch kind="circle" color="var(--p3-primary)" />
                    <span><MathInline tex={analysis.primaryRep.texLabel} /> 系（4点）</span>
                  </span>
                  <span className="gp-legend-item">
                    <LegendSwatch kind="diamond" color="var(--p3-rose)" />
                    <span><MathInline tex={analysis.conjugateRep.texLabel} /> 系（4点）</span>
                  </span>
                </>
              ) : analysis.kind === 'ramified' ? (
                <span className="gp-legend-item">
                  <LegendSwatch kind="square" color="var(--p3-amber)" />
                  <span><MathInline tex="1+i" /> 系（4点）</span>
                </span>
              ) : (
                <span className="gp-legend-item">
                  <LegendSwatch kind="circle" color="var(--p3-muted)" />
                  <span><MathInline tex="\mathbb{Z}[i]" /> の格子点</span>
                </span>
              )}
              <span className="gp-legend-item">
                <LegendSwatch
                  kind="dashed"
                  color={analysis.kind === 'inert' ? 'var(--p3-secondary)' : 'var(--p3-axis)'}
                />
                <span>円 <MathInline tex={`|z|=\\sqrt{${analysis.p}}`} /></span>
              </span>
            </div>
          </PartThreePlotCard>

          <PartThreePlotCard
            heading={<><MathInline tex={`\\mathbb{F}_{${analysis.p}}`} /> 上の <MathInline tex={`t\\mapsto t^2+1\\bmod ${analysis.p}`} /></>}
            note={
              analysis.roots.length === 2
                ? '2 根'
                : analysis.roots.length === 1
                  ? '重根 1 つ'
                  : '根なし'
            }
          >
            <ResidueModPSvg
              analysis={analysis}
              selectedT={selectedT}
              onSelectT={handleSelectT}
            />
            <div className="gp-inspect-bar" aria-live="polite">
              <span className="p3-mono">
                t={selectedT}：{selectedT}²+1 ≡ {selectedResidue.value} (mod {analysis.p})
              </span>
              <span
                className={`gp-inspect-detail ${
                  selectedResidue.orbitId === 'primary'
                    ? 'is-primary'
                    : selectedResidue.orbitId === 'conjugate'
                      ? 'is-rose'
                      : selectedResidue.orbitId === 'ramified'
                        ? 'is-amber'
                        : 'is-violet'
                }`}
              >
                {selectedResidue.isRoot ? '根（≡ 0）' : '非根（≠ 0）'}
              </span>
            </div>
            <div className="gp-legend-custom" aria-label="右図の凡例">
              {analysis.kind === 'split' && analysis.primaryRep && analysis.conjugateRep ? (
                <>
                  <span className="gp-legend-item">
                    <LegendSwatch kind="circle" color="var(--p3-primary)" />
                    <span>根 <MathInline tex={`t=${analysis.primaryRep.rootT}`} /></span>
                  </span>
                  <span className="gp-legend-item">
                    <LegendSwatch kind="diamond" color="var(--p3-rose)" />
                    <span>根 <MathInline tex={`t=${analysis.conjugateRep.rootT}`} /></span>
                  </span>
                </>
              ) : analysis.kind === 'ramified' ? (
                <span className="gp-legend-item">
                  <LegendSwatch kind="square" color="var(--p3-amber)" />
                  <span>重根 <MathInline tex="t=1" /></span>
                </span>
              ) : null}
              <span className="gp-legend-item">
                <LegendSwatch kind="circle" color="var(--p3-muted)" />
                <span>非根</span>
              </span>
              <span className="gp-legend-item">
                <LegendSwatch
                  kind="ring"
                  color={
                    selectedResidue.orbitId
                      ? orbitColorVar(selectedResidue.orbitId)
                      : 'var(--p3-violet)'
                  }
                />
                <span>選択中</span>
              </span>
            </div>
          </PartThreePlotCard>
        </PartThreeColumns>

        <PartThreeColumns placement="bottom" ratio="1:1">
          {/* 下段左：点と剰余 t の選択カード */}
          <div className="p3-card">
            <div className="p3-subhead">
              <span>格子点と剰余 <MathInline tex="t" /> の選択</span>
            </div>

            <div className="p3-control-block">
              <div className="p3-control-label">
                <span>円上の格子点</span>
                <span className="p3-mono">
                  {selectedPoint ? selectedPoint.plainLabel : '未選択'}
                </span>
              </div>
              {analysis.orbits.length > 0 ? (
                analysis.orbits.map((orbit) => {
                  const chipCls =
                    orbit.orbitId === 'primary'
                      ? 'gp-chip-primary'
                      : orbit.orbitId === 'conjugate'
                        ? 'gp-chip-rose'
                        : 'gp-chip-amber';
                  const labelCls =
                    orbit.orbitId === 'primary'
                      ? 'is-primary'
                      : orbit.orbitId === 'conjugate'
                        ? 'is-rose'
                        : 'is-amber';
                  const swatchKind =
                    orbit.orbitId === 'primary'
                      ? 'circle'
                      : orbit.orbitId === 'conjugate'
                        ? 'diamond'
                        : 'square';
                  return (
                    <div key={orbit.orbitId} className="gp-orbit-group">
                      <span className={`gp-orbit-label ${labelCls}`}>
                        <LegendSwatch kind={swatchKind} color={orbitColorVar(orbit.orbitId)} />
                        <span>t={orbit.rootT}</span>
                      </span>
                      <div
                        className="p3-btn-row"
                        role="group"
                        aria-label={`軌道 ${orbit.rep.plainLabel} の格子点選択`}
                      >
                        {orbit.points.map((cp) => {
                          const isSel = selectedPoint?.key === cp.key;
                          return (
                            <button
                              key={cp.key}
                              type="button"
                              className={`p3-chip-btn is-sm ${chipCls}${isSel ? ' is-active' : ''}`}
                              aria-pressed={isSel}
                              onClick={() => handleSelectPoint(cp)}
                            >
                              {cp.plainLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="p3-help-note">
                  <MathInline tex={`x^2+y^2=${analysis.p}`} /> の整数格子点はありません（0 点）。
                </p>
              )}
            </div>

            <div className="p3-control-block">
              <label htmlFor={sliderTId} className="p3-control-label">
                <span>剰余 <MathInline tex={`t\\in\\{0,\\dots,${analysis.p - 1}\\}`} /></span>
                <span className="p3-mono">
                  t = {selectedT}（{selectedResidue.isRoot ? '根' : '非根'}）
                </span>
              </label>
              <input
                id={sliderTId}
                type="range"
                className="p3-slider"
                min={0}
                max={analysis.p - 1}
                step={1}
                value={selectedT}
                onChange={(e) => handleSelectT(Number.parseInt(e.target.value, 10))}
              />
              <div className="p3-btn-row" role="group" aria-label="剰余 t の増減と代表選択">
                <button
                  type="button"
                  className="p3-chip-btn is-sm gp-action-btn"
                  disabled={selectedT <= 0}
                  aria-label="t を 1 減らす"
                  onClick={() => handleSelectT(selectedT - 1)}
                >
                  −1
                </button>
                <button
                  type="button"
                  className="p3-chip-btn is-sm gp-action-btn"
                  disabled={selectedT >= analysis.p - 1}
                  aria-label="t を 1 増やす"
                  onClick={() => handleSelectT(selectedT + 1)}
                >
                  +1
                </button>
                <button
                  type="button"
                  className={`p3-chip-btn is-sm${selectedT === 0 ? ' is-active' : ''}`}
                  aria-pressed={selectedT === 0}
                  onClick={() => handleSelectT(0)}
                >
                  t=0（非根）
                </button>
                {analysis.orbits.map((orbit) => {
                  const chipCls =
                    orbit.orbitId === 'primary'
                      ? 'gp-chip-primary'
                      : orbit.orbitId === 'conjugate'
                        ? 'gp-chip-rose'
                        : 'gp-chip-amber';
                  return (
                    <button
                      key={`rtbtn-${orbit.rootT}`}
                      type="button"
                      className={`p3-chip-btn is-sm ${chipCls}${selectedT === orbit.rootT ? ' is-active' : ''}`}
                      aria-pressed={selectedT === orbit.rootT}
                      onClick={() => handleSelectT(orbit.rootT)}
                    >
                      t={orbit.rootT}（{analysis.kind === 'ramified' ? '重根' : '根'}）
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 下段右：主要結果カード */}
          <div className="p3-card">
            <div className="p3-subhead">
              <span>分解結果（<MathInline tex="R=\mathbb{Z}[i]" />）</span>
              <span className={`p3-kind-tag ${kindTagClass}`}>{kindLabel}</span>
            </div>

            <dl className="p3-readout-list">
              <div className="p3-readout-row">
                <dt className="p3-readout-key">指数と個数 <MathInline tex="(e,f,g)" /></dt>
                <dd className="gp-math-flow">
                  <MathInline tex={`(e,f,g)=(${analysis.e},${analysis.f},${analysis.g}),`} />
                  {analysis.kind === 'split' ? (
                    <>
                      <MathInline tex="\sum_{i=1}^{2}e_i f_i" />
                      <MathInline tex={`=1\\cdot 1+1\\cdot 1=${analysis.efgSum}`} />
                    </>
                  ) : (
                    <>
                      <MathInline tex="\sum_{i=1}^{1}e_i f_i" />
                      <MathInline tex={`=${analysis.e}\\cdot ${analysis.f}=${analysis.efgSum}`} />
                    </>
                  )}
                </dd>
              </div>

              <div className="p3-readout-row">
                <dt className="p3-readout-key">剰余環の分解</dt>
                {analysis.kind === 'split' ? (
                  <dd className="gp-math-flow">
                    <MathInline tex={`\\mathbb{Z}[i]/${analysis.p}\\mathbb{Z}[i]`} />
                    <MathInline tex={`\\cong \\mathbb{F}_{${analysis.p}}[T]/(T^2+1)`} />
                    <MathInline tex={`\\cong \\mathbb{F}_{${analysis.p}}\\times\\mathbb{F}_{${analysis.p}}`} />
                  </dd>
                ) : analysis.kind === 'ramified' ? (
                  <dd className="gp-math-flow is-amber">
                    <MathInline tex="\mathbb{Z}[i]/2\mathbb{Z}[i]" />
                    <MathInline tex="\cong \mathbb{F}_2[T]/((T-1)^2)" />
                    <MathInline tex="\cong \mathbb{F}_2[\varepsilon]/(\varepsilon^2)" />
                  </dd>
                ) : (
                  <dd className="gp-math-flow">
                    <MathInline tex={`\\mathbb{Z}[i]/${analysis.p}\\mathbb{Z}[i]`} />
                    <MathInline tex={`\\cong \\mathbb{F}_{${analysis.p}}[T]/(T^2+1)`} />
                    <MathInline tex={`\\cong \\mathbb{F}_{${analysis.p}^2}`} />
                  </dd>
                )}
              </div>

              <div className="p3-readout-row">
                <dt className="p3-readout-key">イデアル・元・ノルム</dt>
                {analysis.kind === 'split' && analysis.primaryRep && analysis.conjugateRep ? (
                  <>
                    <dd className="gp-math-flow">
                      <MathInline tex={`${analysis.p}R=(${analysis.primaryRep.texLabel})R`} />
                      <MathInline tex={`\\cdot(${analysis.conjugateRep.texLabel})R`} />
                    </dd>
                    <dd className="gp-math-flow">
                      <MathInline tex={`${analysis.p}=(${analysis.primaryRep.texLabel})(${analysis.conjugateRep.texLabel}),`} />
                      <MathInline tex={`\\mathrm{N}(${analysis.p}R)=${analysis.p * analysis.p},`} />
                      <MathInline tex={`\\mathrm{N}(\\mathfrak{p}_i)=${analysis.p}`} />
                    </dd>
                  </>
                ) : analysis.kind === 'ramified' ? (
                  <>
                    <dd className="gp-math-flow is-amber">
                      <MathInline tex="2R=\bigl((1+i)R\bigr)^2" />
                    </dd>
                    <dd className="gp-math-flow">
                      <MathInline tex="2=-i(1+i)^2," />
                      <MathInline tex="\mathrm{N}(2R)=4," />
                      <MathInline tex="\mathrm{N}\bigl((1+i)R\bigr)=2" />
                    </dd>
                    <dd className="gp-readout-note">
                      イデアルの等式では単元が吸収されますが、元の分解には単元 <MathInline tex="-i" /> が付きます。
                    </dd>
                  </>
                ) : (
                  <>
                    <dd className="gp-math-flow">
                      <MathInline tex={`${analysis.p}R`} />
                      <span>は素イデアル（<MathInline tex={`${analysis.p}`} /> は素元）</span>
                    </dd>
                    <dd className="gp-math-flow">
                      <MathInline tex={`\\mathrm{N}(${analysis.p}R)=${analysis.p}^2=${analysis.p * analysis.p}`} />
                    </dd>
                  </>
                )}
              </div>

              <div className="p3-readout-row is-highlight">
                <dt className="p3-readout-key">
                  選択中の対応 <MathInline tex={`(${analysis.p},${formatIdealGenTex(selectedT)})`} />
                </dt>
                {selectedPoint && activeOrbit ? (
                  <>
                    <dd
                      className={`gp-math-flow ${
                        activeOrbit.orbitId === 'primary'
                          ? 'is-primary'
                          : activeOrbit.orbitId === 'conjugate'
                            ? 'is-rose'
                            : 'is-amber'
                      }`}
                    >
                      <MathInline
                        tex={`${selectedPoint.x}+${selectedT}\\cdot${selectedPoint.y < 0 ? `(${selectedPoint.y})` : selectedPoint.y}=${congValue}`}
                      />
                      <MathInline tex={`\\equiv 0\\pmod{${analysis.p}}`} />
                    </dd>
                    <dd className="gp-math-flow">
                      <MathInline tex={`\\mathfrak{p}_{${selectedT}}=(${analysis.p},${formatIdealGenTex(selectedT)})`} />
                      <MathInline tex={`=(${selectedPoint.texLabel})`} />
                      {selectedPoint.key !== activeOrbit.rep.key ? (
                        <MathInline tex={`=(${activeOrbit.rep.texLabel})`} />
                      ) : null}
                    </dd>
                    <dd className="gp-readout-note">
                      対応代表 <MathInline tex={activeOrbit.rep.texLabel} />。<MathInline tex={`i\\equiv ${selectedT}`} /> が成り立つのは素イデアル <MathInline tex={`\\mathfrak{p}_{${selectedT}}`} /> の剰余体 <MathInline tex={`R/\\mathfrak{p}_{${selectedT}}\\cong\\mathbb{F}_{${analysis.p}}`} /> です。
                    </dd>
                  </>
                ) : (
                  <>
                    <dd className="gp-math-flow is-violet">
                      <MathInline tex={`(${analysis.p},${formatIdealGenTex(selectedT)})`} />
                      <span>は単位イデアル <MathInline tex="R" /> です。</span>
                    </dd>
                    {analysis.kind === 'inert' ? (
                      <dd className="gp-readout-note">
                        不活性な素イデアル <MathInline tex={`(${analysis.p})`} /> とは異なります。
                      </dd>
                    ) : null}
                  </>
                )}
              </div>
            </dl>
          </div>
        </PartThreeColumns>
      </PartThreeFigure>
    </div>
  );
}
