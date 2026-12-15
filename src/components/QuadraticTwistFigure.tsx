import { useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { MathInline } from './Math';
import {
  PartThreeColumns, PartThreeFigure, PartThreePlotCard,
  clamp, toSuperscript, type LegendItem
} from './PartThreePlot';
import './QuadraticTwistFigure.css';

/* ============================================================================
 * 定数・型定義・有限体算術（定理 33.1 の n = 1 直接列挙モデル）
 * ============================================================================ */

export const TWIST_PRIMES = [5, 7, 11, 13, 17, 19, 23, 29, 31] as const;
export const TWIST_DEGREES = [1, 2, 3, 4] as const;
export type TwistPrime = (typeof TWIST_PRIMES)[number];
export type TwistDegree = (typeof TWIST_DEGREES)[number];
export type TwistChiVal = -1 | 0 | 1;
export type TwistSliceClass = 'zero' | 'plus' | 'minus';

export const TWIST_DEFAULT_P: TwistPrime = 7;
export const TWIST_DEFAULT_D: TwistDegree = 3;
export const TWIST_DEFAULT_A = 1;
export const TWIST_DEFAULT_C = 3;
export const TWIST_DEFAULT_X = 0;

export interface TwistXSlice {
  readonly x: number;
  readonly fx: number;
  readonly eulerFx: number;
  readonly chiFx: TwistChiVal;
  readonly origClass: TwistSliceClass;
  readonly ys: readonly number[];
  readonly cfx: number;
  readonly eulerCfx: number;
  readonly chiCfx: TwistChiVal;
  readonly twistClass: TwistSliceClass;
  readonly twistedYs: readonly number[];
}

export interface TwistModel {
  readonly p: TwistPrime;
  readonly d: TwistDegree;
  readonly a: number;
  readonly c: number;
  readonly caModP: number;
  readonly nonSquares: readonly number[];
  readonly slices: readonly TwistXSlice[];
  readonly affinePoints: readonly (readonly [number, number])[];
  readonly twistAffinePoints: readonly (readonly [number, number])[];
  readonly x0: readonly number[];
  readonly xPlus: readonly number[];
  readonly xMinus: readonly number[];
  readonly countZero: number;
  readonly countPlus: number;
  readonly countMinus: number;
  readonly twistCountZero: number;
  readonly twistCountPlus: number;
  readonly twistCountMinus: number;
  readonly s1: number;
  readonly s1Twist: number;
  readonly nAff: number;
  readonly nAffTwist: number;
  readonly chiA: TwistChiVal;
  readonly chiCA: TwistChiVal;
  readonly nInf: number;
  readonly nInfTwist: number;
  readonly nTotal: number;
  readonly nTotalTwist: number;
  readonly pairSum: number;
  readonly expectedPairSum: number;
}

const SUB_DIGITS = '₀₁₂₃₄₅₆₇₈₉';
const toSub = (n: number) =>
  String(Math.trunc(n)).split('').map((ch) => (ch >= '0' && ch <= '9' ? SUB_DIGITS[Number(ch)] : ch)).join('');
const modP = (v: number, p: number) => ((v % p) + p) % p;
const parseIntClamped = (raw: string, fb: number, lo: number, hi: number) => {
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) ? clamp(Math.trunc(n), lo, hi) : clamp(Math.trunc(fb), lo, hi);
};

function modPow(base: number, exp: number, mod: number): number {
  let res = 1 % mod;
  let b = modP(base, mod);
  for (let e = exp; e > 0; e >>>= 1) {
    if ((e & 1) === 1) res = (res * b) % mod;
    b = (b * b) % mod;
  }
  return res;
}

function sanitizePrime(pInput: number): TwistPrime {
  for (const p of TWIST_PRIMES) if (pInput === p) return p;
  return TWIST_DEFAULT_P;
}

function sanitizeDegree(dInput: number): TwistDegree {
  for (const d of TWIST_DEGREES) if (dInput === d) return d;
  return TWIST_DEFAULT_D;
}

/** 素体 F_p のオイラー規準：0 は 0、平方元は 1 (+1)、非平方元は p−1 (−1) */
function eulerPowerAndChi(v: number, p: number): { readonly euler: number; readonly chi: TwistChiVal } {
  const r = modP(v, p);
  if (r === 0) return { euler: 0, chi: 0 };
  const euler = modPow(r, (p - 1) >>> 1, p);
  return { euler, chi: euler === 1 ? 1 : -1 };
}

const classOfChi = (chi: TwistChiVal): TwistSliceClass => (chi === 0 ? 'zero' : chi === 1 ? 'plus' : 'minus');
const fmtChiPlain = (chi: TwistChiVal) => (chi === 1 ? '+1' : chi === -1 ? '−1' : '0');
const fmtChiTex = (chi: TwistChiVal) => (chi === 1 ? '+1' : chi === -1 ? '-1' : '0');
const fmtAddTex = (v: number) => (v >= 0 ? `+${v}` : `-${-v}`);
const fmtRootsPlain = (ys: readonly number[]) => (ys.length === 0 ? '∅' : `{${ys.join(', ')}}`);
const fmtRootsTex = (ys: readonly number[]) => (ys.length === 0 ? '\\varnothing' : `\\{${ys.join(', ')}\\}`);
const fmtPolyTex = (lead: number, d: TwistDegree) => {
  const xp = d === 1 ? 'x' : `x^${d}`;
  return lead === 1 ? `${xp}+1` : `${lead}(${xp}+1)`;
};
const fmtPolyPlain = (lead: number, d: TwistDegree) => {
  const xp = d === 1 ? 'x' : `x${toSuperscript(d)}`;
  return lead === 1 ? `${xp} + 1` : `${lead}(${xp} + 1)`;
};
const colorForClass = (cls: TwistSliceClass) =>
  cls === 'plus' ? 'var(--p3-primary)' : cls === 'minus' ? 'var(--p3-rose)' : 'var(--p3-secondary)';
const classTone = (cls: TwistSliceClass) =>
  cls === 'plus' ? 'primary' : cls === 'minus' ? 'rose' : 'secondary';

function makeCoordTicks(p: TwistPrime): number[] {
  const step = p <= 11 ? 1 : p <= 19 ? 2 : p === 23 ? 3 : 5;
  const out: number[] = [];
  for (let v = 0; v < p; v += step) out.push(v);
  if (out[out.length - 1] !== p - 1 && p - 1 - out[out.length - 1] >= Math.ceil(step * 0.6)) out.push(p - 1);
  return out;
}

/** 検算・UI 共用の純関数：F_p 上の f(X)=a(X^d+1) と二次ひねり c f(X) の全有理点を列挙 */
export function buildTwistModel(pInput: number, dInput: number, aInput: number, cInput: number): TwistModel {
  const p = sanitizePrime(pInput);
  const d = sanitizeDegree(dInput);
  const a = Number.isFinite(aInput) ? clamp(Math.trunc(aInput), 1, p - 1) : TWIST_DEFAULT_A;

  const sqRoots = new Map<number, number[]>();
  for (let y = 0; y < p; y += 1) {
    const sq = (y * y) % p;
    const list = sqRoots.get(sq);
    if (list) list.push(y);
    else sqRoots.set(sq, [y]);
  }
  const nonSquares: number[] = [];
  for (let u = 1; u < p; u += 1) if (!sqRoots.has(u)) nonSquares.push(u);
  const c = Number.isFinite(cInput) && nonSquares.includes(Math.trunc(cInput)) ? Math.trunc(cInput) : nonSquares[0];

  const slices: TwistXSlice[] = [];
  const affinePoints: Array<readonly [number, number]> = [];
  const twistAffinePoints: Array<readonly [number, number]> = [];
  const x0: number[] = [];
  const xPlus: number[] = [];
  const xMinus: number[] = [];
  let twistCountZero = 0;
  let twistCountPlus = 0;
  let twistCountMinus = 0;
  let s1 = 0;
  let s1Twist = 0;

  for (let x = 0; x < p; x += 1) {
    const fx = modP(a * (modPow(x, d, p) + 1), p);
    const { euler: eulerFx, chi: chiFx } = eulerPowerAndChi(fx, p);
    const ys = sqRoots.get(fx) ?? [];
    const cfx = modP(c * fx, p);
    const { euler: eulerCfx, chi: chiCfx } = eulerPowerAndChi(cfx, p);
    const twistedYs = sqRoots.get(cfx) ?? [];

    if (chiFx === 0) x0.push(x);
    else if (chiFx === 1) xPlus.push(x);
    else xMinus.push(x);

    if (chiCfx === 0) twistCountZero += 1;
    else if (chiCfx === 1) twistCountPlus += 1;
    else twistCountMinus += 1;

    s1 += chiFx;
    s1Twist += chiCfx;
    for (const y of ys) affinePoints.push([x, y]);
    for (const y of twistedYs) twistAffinePoints.push([x, y]);

    slices.push({
      x, fx, eulerFx, chiFx, origClass: classOfChi(chiFx), ys,
      cfx, eulerCfx, chiCfx, twistClass: classOfChi(chiCfx), twistedYs
    });
  }

  const caModP = modP(c * a, p);
  const chiA = eulerPowerAndChi(a, p).chi;
  const chiCA = eulerPowerAndChi(caModP, p).chi;
  const nInf = d % 2 === 1 ? 1 : 1 + chiA;
  const nInfTwist = d % 2 === 1 ? 1 : 1 + chiCA;
  const nAff = affinePoints.length;
  const nAffTwist = twistAffinePoints.length;
  const nTotal = nAff + nInf;
  const nTotalTwist = nAffTwist + nInfTwist;

  return {
    p, d, a, c, caModP, nonSquares, slices, affinePoints, twistAffinePoints,
    x0, xPlus, xMinus, countZero: x0.length, countPlus: xPlus.length, countMinus: xMinus.length,
    twistCountZero, twistCountPlus, twistCountMinus, s1, s1Twist, nAff, nAffTwist,
    chiA, chiCA, nInf, nInfTwist, nTotal, nTotalTwist,
    pairSum: nTotal + nTotalTwist, expectedPairSum: 2 * (p + 1)
  };
}

/* ============================================================================
 * 補助部品：整数スライダー・有限アフィン格子 SVG（左右同縮尺・同列強調）
 * ============================================================================ */

function IntStepSlider({
  id, label, valueText, min, max, value, ariaPrefix, onChange
}: {
  readonly id: string; readonly label: ReactNode; readonly valueText: string;
  readonly min: number; readonly max: number; readonly value: number;
  readonly ariaPrefix: string; readonly onChange: (next: number) => void;
}) {
  return (
    <div className="p3-control-block">
      <label htmlFor={id} className="p3-control-label">
        <span>{label}</span>
        <span className="p3-mono">{valueText}</span>
      </label>
      <div className="qt-slider-row">
        <button
          type="button" className="p3-chip-btn is-sm qt-step-btn"
          aria-label={`${ariaPrefix} を 1 減らす`} disabled={value <= min}
          onClick={() => onChange(clamp(value - 1, min, max))}
        >
          −1
        </button>
        <input
          id={id} type="range" className="p3-slider" min={min} max={max} step={1} value={value}
          onChange={(e) => onChange(parseIntClamped(e.target.value, value, min, max))}
        />
        <button
          type="button" className="p3-chip-btn is-sm qt-step-btn"
          aria-label={`${ariaPrefix} を 1 増やす`} disabled={value >= max}
          onClick={() => onChange(clamp(value + 1, min, max))}
        >
          +1
        </button>
      </div>
    </div>
  );
}

function AffineTwistSvg({
  model, twisted, selectedX, onSelectX
}: {
  readonly model: TwistModel; readonly twisted: boolean;
  readonly selectedX: number; readonly onSelectX: (x: number) => void;
}) {
  const colRefs = useRef<Array<SVGGElement | null>>([]);
  const { p, slices } = model;
  const W = 400;
  const H = 418;
  const plotX = 52;
  const plotY = 50;
  const plotSize = 298; // 左右・縦横同縮尺
  const step = plotSize / p;
  const mapX = (x: number) => plotX + (x + 0.5) * step;
  const mapY = (y: number) => plotY + plotSize - (y + 0.5) * step;
  const dotR = clamp(step * 0.29, 2.7, 7.0);
  const ticks = useMemo(() => makeCoordTicks(p), [p]);
  const fpLabel = `F${toSub(p)}`;

  const points = twisted ? model.twistAffinePoints : model.affinePoints;
  const nInf = twisted ? model.nInfTwist : model.nInf;
  const nTotal = twisted ? model.nTotalTwist : model.nTotal;
  const nAff = twisted ? model.nAffTwist : model.nAff;
  const selSlice = slices[selectedX] ?? slices[0];
  const selYs = twisted ? selSlice.twistedYs : selSlice.ys;
  const selCx = mapX(selSlice.x);
  const symAxisY = plotY + plotSize - (p / 2 + 0.5) * step;
  const stripY = plotY + plotSize + 4;
  const stripH = 7;

  const selectAndFocus = (nextX: number) => {
    const clamped = clamp(nextX, 0, p - 1);
    onSelectX(clamped);
    colRefs.current[clamped]?.focus();
  };

  const handleColKey = (e: KeyboardEvent<SVGGElement>, x: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); selectAndFocus((x + 1) % p); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); selectAndFocus((x - 1 + p) % p); }
    else if (e.key === 'Home') { e.preventDefault(); selectAndFocus(0); }
    else if (e.key === 'End') { e.preventDefault(); selectAndFocus(p - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectAndFocus(x); }
  };

  const eqText = twisted
    ? `y² = ${model.c}f(x) ≡ ${fmtPolyPlain(model.caModP, model.d)}`
    : `y² = f(x) = ${fmtPolyPlain(model.a, model.d)}`;

  return (
    <div className="p3-svg-wrap">
      <svg
        className="p3-svg" viewBox={`0 0 ${W} ${H}`} role="group"
        aria-label={`${fpLabel} 上の ${eqText} のアフィン格子点 ${nAff} 個と図外の無限遠点 ${nInf} 個`}
      >
        {/* 図外：無限遠点の別枠 */}
        <g aria-label={`無限遠点 ${nInf} 個（アフィン平面の外）`}>
          <rect
            x={plotX} y={8} width={plotSize} height={32} rx={6}
            fill="var(--bg-sub)" stroke="var(--p3-violet)" strokeWidth={1.25} strokeDasharray="4 3"
          />
          {nInf === 0 ? (
            <circle cx={plotX + 18} cy={24} r={5.2} fill="none" stroke="var(--p3-muted)" strokeWidth={1.5} strokeDasharray="2 2" />
          ) : (
            Array.from({ length: nInf }, (_, idx) => {
              const dx = plotX + 16 + idx * 14;
              return (
                <polygon
                  key={`inf-${idx}`} points={`${dx},18 ${dx + 6},24 ${dx},30 ${dx - 6},24`}
                  fill="var(--p3-violet)" stroke="var(--bg-main)" strokeWidth={1.2}
                />
              );
            })
          )}
          <text x={plotX + (nInf === 2 ? 42 : 30)} y={28} fontSize={10.5} fontWeight={700} fill="var(--text-main)">
            図外の無限遠点：{twisted ? 'N∞⁽ᶜ⁾' : 'N∞'} = {nInf}
          </text>
          <text x={plotX + plotSize - 8} y={28} textAnchor="end" fontSize={10.4} fontWeight={700} fill="var(--p3-violet)" className="p3-mono">
            {twisted ? 'N⁽ᶜ⁾' : 'N'}={nTotal}
          </text>
        </g>

        {/* 正方形アフィン格子 F_p × F_p */}
        <rect x={plotX} y={plotY} width={plotSize} height={plotSize} fill="var(--bg-sub)" />
        {Array.from({ length: p }, (_, k) => {
          const px = mapX(k);
          const py = mapY(k);
          const sw = k === 0 ? 1.15 : p <= 19 ? 0.8 : 0.55;
          return (
            <g key={`g-${k}`}>
              <line x1={px} y1={plotY} x2={px} y2={plotY + plotSize} stroke="var(--p3-grid)" strokeWidth={sw} />
              <line x1={plotX} y1={py} x2={plotX + plotSize} y2={py} stroke="var(--p3-grid)" strokeWidth={sw} />
            </g>
          );
        })}
        <line x1={plotX} y1={symAxisY} x2={plotX + plotSize} y2={symAxisY} stroke="var(--p3-axis)" strokeWidth={0.9} strokeDasharray="2 4" opacity={0.45} />

        {/* 選択 x 列の強調帯と 2 根連結線 */}
        <rect x={selCx - step * 0.48} y={plotY} width={step * 0.96} height={plotSize} fill="var(--p3-amber-soft)" />
        <line x1={selCx} y1={plotY} x2={selCx} y2={plotY + plotSize} stroke="var(--p3-amber)" strokeWidth={1.3} strokeDasharray="3 3" opacity={0.85} />
        {selYs.length === 2 ? (
          <line x1={selCx} y1={mapY(selYs[0])} x2={selCx} y2={mapY(selYs[1])} stroke="var(--p3-amber)" strokeWidth={2} opacity={0.8} />
        ) : null}

        {/* アフィン格子点 */}
        {points.map(([pxCoord, pyCoord]) => {
          const sl = slices[pxCoord];
          const cls = twisted ? sl.twistClass : sl.origClass;
          const isSel = pxCoord === selSlice.x;
          const cx = mapX(pxCoord);
          const cy = mapY(pyCoord);
          return (
            <g key={`pt-${pxCoord}-${pyCoord}`}>
              {isSel ? <circle cx={cx} cy={cy} r={dotR + 3} fill="none" stroke="var(--p3-amber)" strokeWidth={1.8} /> : null}
              <circle cx={cx} cy={cy} r={isSel ? dotR + 0.9 : dotR} fill={colorForClass(cls)} stroke="var(--bg-main)" strokeWidth={isSel ? 1.5 : 1.05} />
            </g>
          );
        })}

        {/* x 列ごとの X_0 / X_+ / X_- 3 色帯（0 根の列も色で識別） */}
        {slices.map((sl) => {
          const cls = twisted ? sl.twistClass : sl.origClass;
          const isCur = sl.x === selSlice.x;
          const colLeft = plotX + sl.x * step;
          const barW = Math.max(2, step - 1.6);
          return (
            <rect
              key={`cls-${sl.x}`} x={colLeft + (step - barW) / 2} y={stripY} width={barW} height={stripH} rx={1.4}
              fill={colorForClass(cls)} stroke={isCur ? 'var(--p3-amber)' : 'none'} strokeWidth={isCur ? 1.5 : 0}
            />
          );
        })}

        {/* 列選択ヒット領域（roving tabIndex + focus() で矢印連打対応） */}
        {slices.map((sl) => {
          const isCur = sl.x === selSlice.x;
          const colLeft = plotX + sl.x * step;
          const val = twisted ? sl.cfx : sl.fx;
          const chi = twisted ? sl.chiCfx : sl.chiFx;
          const ys = twisted ? sl.twistedYs : sl.ys;
          return (
            <g
              key={`hit-${sl.x}`} ref={(el) => { colRefs.current[sl.x] = el; }}
              className="qt-svg-hit" role="button" tabIndex={isCur ? 0 : -1} aria-pressed={isCur}
              aria-label={`${twisted ? 'ひねり曲線' : '元の曲線'} x=${sl.x}、右辺 ${val} mod ${p}、χ₂=${fmtChiPlain(chi)}、根 ${ys.length} 個`}
              onClick={() => selectAndFocus(sl.x)} onKeyDown={(e) => handleColKey(e, sl.x)}
            >
              <rect x={colLeft} y={plotY} width={step} height={plotSize + stripH + 6} fill="transparent" />
              <rect
                className="qt-svg-focus-ring" x={colLeft + 1} y={plotY + 1}
                width={Math.max(2, step - 2)} height={plotSize - 2}
                fill="none" stroke="var(--accent)" strokeWidth={2} rx={2}
              />
            </g>
          );
        })}

        <rect x={plotX} y={plotY} width={plotSize} height={plotSize} fill="none" stroke="var(--border)" strokeWidth={1.1} />

        {ticks.map((yv) => (
          <text key={`yt-${yv}`} x={plotX - 7} y={mapY(yv) + 3.4} textAnchor="end" fontSize={10.2} fill="var(--text-sub)" className="p3-mono">{yv}</text>
        ))}
        {ticks.map((xv) => (
          <text
            key={`xt-${xv}`} x={mapX(xv)} y={stripY + stripH + 15} textAnchor="middle" fontSize={10.2}
            fontWeight={xv === selSlice.x ? 700 : 400} fill={xv === selSlice.x ? 'var(--p3-amber)' : 'var(--text-sub)'} className="p3-mono"
          >
            {xv}
          </text>
        ))}
        <text x={plotX + plotSize / 2} y={H - 6} textAnchor="middle" fontSize={11} fill="var(--text-sub)" className="p3-svg-math">
          x ∈ {fpLabel}（クリック・矢印キーで同列選択）
        </text>
        <text
          x={14} y={plotY + plotSize / 2} textAnchor="middle" fontSize={11} fill="var(--text-sub)" className="p3-svg-math"
          transform={`rotate(-90 14 ${plotY + plotSize / 2})`}
        >
          y ∈ {fpLabel}（同縮尺）
        </text>
      </svg>
    </div>
  );
}

/* ============================================================================
 * メイン図解コンポーネント（fig-33-01）
 * ============================================================================ */

export function QuadraticTwistFigure() {
  const sliderAId = useId();
  const sliderXId = useId();

  const [prime, setPrime] = useState<TwistPrime>(TWIST_DEFAULT_P);
  const [degree, setDegree] = useState<TwistDegree>(TWIST_DEFAULT_D);
  const [coeffA, setCoeffA] = useState<number>(TWIST_DEFAULT_A);
  const [twistC, setTwistC] = useState<number>(TWIST_DEFAULT_C);
  const [selectedX, setSelectedX] = useState<number>(TWIST_DEFAULT_X);

  const model = useMemo(() => buildTwistModel(prime, degree, coeffA, twistC), [prime, degree, coeffA, twistC]);
  const safeX = clamp(Math.trunc(selectedX), 0, model.p - 1);
  const curSlice = model.slices[safeX] ?? model.slices[0];

  const handlePrimeChange = (nextP: TwistPrime) => {
    const nextA = clamp(Math.trunc(coeffA), 1, nextP - 1);
    const probe = buildTwistModel(nextP, degree, nextA, -1);
    setPrime(nextP);
    setCoeffA(nextA);
    setTwistC(probe.nonSquares[0]);
    setSelectedX((prev) => clamp(Math.trunc(prev), 0, nextP - 1));
  };

  const handleReset = () => {
    setPrime(TWIST_DEFAULT_P);
    setDegree(TWIST_DEFAULT_D);
    setCoeffA(TWIST_DEFAULT_A);
    setTwistC(TWIST_DEFAULT_C);
    setSelectedX(TWIST_DEFAULT_X);
  };

  const origLegend: readonly LegendItem[] = [
    { id: 'xp', kind: 'dot', color: 'primary', label: <><MathInline tex="X_+" />（<MathInline tex="\chi_2=+1" />, 2根）</> },
    { id: 'xm', kind: 'bar', color: 'rose', label: <><MathInline tex="X_-" />（<MathInline tex="\chi_2=-1" />, 0根）</> },
    { id: 'x0', kind: 'dot', color: 'secondary', label: <><MathInline tex="X_0" />（<MathInline tex="\chi_2=0" />, 1根）</> },
    { id: 'sel', kind: 'ring', color: 'amber', label: <>選択列 <MathInline tex={`x=${safeX}`} /></> }
  ];
  const twistLegend: readonly LegendItem[] = [
    { id: 'txp', kind: 'dot', color: 'primary', label: <><MathInline tex="X_+^{(c)}=X_-" />（2根）</> },
    { id: 'txm', kind: 'bar', color: 'rose', label: <><MathInline tex="X_-^{(c)}=X_+" />（0根）</> },
    { id: 'tx0', kind: 'dot', color: 'secondary', label: <><MathInline tex="X_0^{(c)}=X_0" />（1根）</> },
    { id: 'tsel', kind: 'ring', color: 'amber', label: <>同列 <MathInline tex={`x=${safeX}`} /></> }
  ];
  const classTex = (cls: TwistSliceClass, twisted: boolean) => {
    const sup = twisted ? '^{(c)}' : '';
    return cls === 'plus' ? `X_+${sup}` : cls === 'minus' ? `X_-${sup}` : `X_0${sup}`;
  };

  return (
    <PartThreeFigure
      ariaLabel="図33.1 二次ひねりで有理点を数える"
      title={<>図 33.1　二次ひねりで有理点を数える（<MathInline tex={`\\mathbb{F}_{${model.p}}`} />）</>}
      subtitle={
        <>
          無平方多項式 <MathInline tex={`f(X)=${fmtPolyTex(model.a, model.d)}`} /> と非平方元{' '}
          <MathInline tex={`c=${model.c}`} /> による二次ひねり <MathInline tex="y^2=cf(x)" /> の{' '}
          <MathInline tex={`\\mathbb{F}_{${model.p}}`} /> 有理点を同縮尺で比較します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">
              <MathInline tex={`p=${model.p},\\; d=${model.d},\\; a=${model.a},\\; c=${model.c}`} />（非平方）・選択列 <MathInline tex={`x=${safeX}`} />
            </span>
            <div className="p3-toolbar-actions">
              <span className="p3-status-pill is-info">N = {model.nTotal} ／ N⁽ᶜ⁾ = {model.nTotalTwist}</span>
              <span className="p3-status-pill is-ok">N + N⁽ᶜ⁾ = {model.pairSum} = 2(p+1)</span>
            </div>
          </div>
        </div>
      }
      disclaimer={
        <>
          注意：本図は定理 33.1 の <MathInline tex="n=1" />（素体 <MathInline tex="\mathbb{F}_p" />、表示範囲{' '}
          <MathInline tex="p\le 31,\; d\le 4" />）に限った直接列挙の実験であり、一般の拡大体{' '}
          <MathInline tex="\mathbb{F}_{p^n}" /> や任意の無平方多項式に対する証明の代わりにはなりません。
        </>
      }
    >
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={<>元の曲線 <MathInline tex={`y^2=f(x)=${fmtPolyTex(model.a, model.d)}`} /></>}
          note={`アフィン ${model.nAff} + 無限遠 ${model.nInf} = ${model.nTotal}`}
          legend={origLegend}
        >
          <AffineTwistSvg model={model} twisted={false} selectedX={safeX} onSelectX={setSelectedX} />
          <div className="qt-inspect-bar" aria-live="polite">
            <span className="p3-mono">x={safeX}: f({safeX})≡{curSlice.fx}, χ₂={fmtChiPlain(curSlice.chiFx)}</span>
            <span className={`qt-inspect-detail is-${classTone(curSlice.origClass)}`}>
              y∈{fmtRootsPlain(curSlice.ys)}（{curSlice.ys.length} 個）
            </span>
          </div>
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={<>二次ひねり <MathInline tex={`y^2=${model.c}f(x)\\equiv ${fmtPolyTex(model.caModP, model.d)}`} /></>}
          note={`アフィン ${model.nAffTwist} + 無限遠 ${model.nInfTwist} = ${model.nTotalTwist}`}
          legend={twistLegend}
        >
          <AffineTwistSvg model={model} twisted selectedX={safeX} onSelectX={setSelectedX} />
          <div className="qt-inspect-bar" aria-live="polite">
            <span className="p3-mono">x={safeX}: cf({safeX})≡{curSlice.cfx}, χ₂={fmtChiPlain(curSlice.chiCfx)}</span>
            <span className={`qt-inspect-detail is-${classTone(curSlice.twistClass)}`}>
              y∈{fmtRootsPlain(curSlice.twistedYs)}（{curSlice.twistedYs.length} 個）
            </span>
          </div>
        </PartThreePlotCard>
      </PartThreeColumns>

      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作：<MathInline tex="p,\,d,\,a,\,c" /> と列 <MathInline tex="x" /></h5>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>素数 <MathInline tex="p" /></span>
              <span className="p3-mono">p = {model.p}（−1 ≡ {model.p - 1} mod {model.p}）</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="素数 p の選択">
              {TWIST_PRIMES.map((pv) => (
                <button
                  key={pv} type="button" className={`p3-chip-btn is-sm${model.p === pv ? ' is-active' : ''}`}
                  aria-pressed={model.p === pv} onClick={() => handlePrimeChange(pv)}
                >
                  {pv}
                </button>
              ))}
            </div>
          </div>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>次数 <MathInline tex="d" />（<MathInline tex="f(X)=a(X^d+1)" />）</span>
              <span className="p3-mono">d = {model.d}（{model.d % 2 === 1 ? '奇数' : '偶数'}）</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="次数 d の選択">
              {TWIST_DEGREES.map((dv) => (
                <button
                  key={dv} type="button" className={`p3-chip-btn is-sm${model.d === dv ? ' is-active' : ''}`}
                  aria-pressed={model.d === dv} onClick={() => setDegree(dv)}
                >
                  d = {dv}
                </button>
              ))}
              <button type="button" className="p3-chip-btn is-sm is-reset" onClick={handleReset}>既定に戻す</button>
            </div>
          </div>

          <IntStepSlider
            id={sliderAId} label={<>先頭係数 <MathInline tex={`a\\in\\{1,\\dots,${model.p - 1}\\}`} /></>}
            valueText={`a = ${model.a}（χ₂(a) = ${fmtChiPlain(model.chiA)}）`}
            min={1} max={model.p - 1} value={model.a} ariaPrefix="係数 a" onChange={setCoeffA}
          />

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>非平方元 <MathInline tex="c" />（<MathInline tex="\chi_2(c)=-1" />）</span>
              <span className="p3-mono">c = {model.c}（最小 {model.nonSquares[0]}）</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="非平方元 c の選択">
              {model.nonSquares.map((cv) => (
                <button
                  key={cv} type="button" className={`p3-chip-btn is-sm${model.c === cv ? ' is-active' : ''}`}
                  aria-pressed={model.c === cv} onClick={() => setTwistC(cv)}
                >
                  {cv}
                </button>
              ))}
            </div>
          </div>

          <IntStepSlider
            id={sliderXId} label={<>検査する列 <MathInline tex={`x\\in\\{0,\\dots,${model.p - 1}\\}`} /></>}
            valueText={`x = ${safeX}（根 ${curSlice.ys.length} 個／ひねり ${curSlice.twistedYs.length} 個）`}
            min={0} max={model.p - 1} value={safeX} ariaPrefix="列 x" onChange={setSelectedX}
          />

          <div className="p3-subhead">
            <span>全 <MathInline tex="x" /> の直接列挙（x 押下で選択）</span>
            <span className="p3-kind-tag is-exact">n = 1 全列挙</span>
          </div>
          <div className="qt-table-wrap" role="region" aria-label={`F_${model.p} の全 x に対する f(x), cf(x) と根の列挙表`}>
            <table className="qt-table">
              <thead>
                <tr>
                  <th scope="col">x</th><th scope="col">f(x)</th><th scope="col">χ₂(f)</th><th scope="col">根 y</th>
                  <th scope="col">cf(x)</th><th scope="col">χ₂(cf)</th><th scope="col">根 y⁽ᶜ⁾</th>
                </tr>
              </thead>
              <tbody>
                {model.slices.map((sl) => (
                  <tr key={sl.x} className={sl.x === safeX ? 'is-active' : undefined}>
                    <td>
                      <button type="button" className="qt-row-btn" aria-label={`x = ${sl.x} を選択`} onClick={() => setSelectedX(sl.x)}>
                        {sl.x}
                      </button>
                    </td>
                    <td>{sl.fx}</td>
                    <td className={`qt-cell-${sl.origClass}`}>{fmtChiPlain(sl.chiFx)}</td>
                    <td>{fmtRootsPlain(sl.ys)}</td>
                    <td>{sl.cfx}</td>
                    <td className={`qt-cell-${sl.twistClass}`}>{fmtChiPlain(sl.chiCfx)}</td>
                    <td>{fmtRootsPlain(sl.twistedYs)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="p3-card">
          <div className="p3-subhead">
            <span>数値読取（<MathInline tex={`p=${model.p},\\; x=${safeX}`} />）</span>
            <span className="p3-kind-tag is-exact">厳密整数値</span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">選択列 <MathInline tex={`x=${safeX}`} />：元の曲線</dt>
              <dd className={`qt-math-flow is-${classTone(curSlice.origClass)}`}>
                <MathInline tex={`f(${safeX})\\equiv ${curSlice.fx}\\pmod{${model.p}},`} />
                <MathInline tex={`f(${safeX})^{${(model.p - 1) >>> 1}}\\equiv ${curSlice.eulerFx}`} />
                <MathInline tex={`\\Rightarrow\\chi_2(f(${safeX}))=${fmtChiTex(curSlice.chiFx)}`} />
              </dd>
              <dd className="qt-math-flow">
                <MathInline tex={`x\\in ${classTex(curSlice.origClass, false)},`} />
                <MathInline tex={`y\\in ${fmtRootsTex(curSlice.ys)}`} />
                <span>（{curSlice.ys.length} 個）</span>
              </dd>
              <dd className="p3-readout-sub">
                <MathInline tex={`\\mathbb{F}_{${model.p}}`} /> では <MathInline tex="0" /> が零元（<MathInline tex="\chi_2=0" />）、
                <MathInline tex={`-1\\equiv ${model.p - 1}`} /> は非零元（オイラー規準で <MathInline tex="\chi_2=-1" />）。
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">選択列 <MathInline tex={`x=${safeX}`} />：二次ひねり</dt>
              <dd className={`qt-math-flow is-${classTone(curSlice.twistClass)}`}>
                <MathInline tex={`cf(${safeX})\\equiv ${curSlice.cfx}\\pmod{${model.p}},`} />
                <MathInline tex={`\\chi_2(cf(${safeX}))=${fmtChiTex(curSlice.chiCfx)}`} />
              </dd>
              <dd className="qt-math-flow">
                <MathInline tex={`x\\in ${classTex(curSlice.twistClass, true)},`} />
                <MathInline tex={`y\\in ${fmtRootsTex(curSlice.twistedYs)}`} />
                <span>（{curSlice.twistedYs.length} 個・正負が交換）</span>
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">0 / ± 分割と指標和 <MathInline tex="S_1" /></dt>
              <dd className="qt-math-flow">
                <MathInline tex={`|X_0|=${model.countZero},`} />
                <MathInline tex={`|X_+|=${model.countPlus},`} />
                <MathInline tex={`|X_-|=${model.countMinus}`} />
                <MathInline tex={`\\;(\\text{計 }${model.p})`} />
              </dd>
              <dd className="qt-math-flow">
                <MathInline tex={`|X_0^{(c)}|=${model.twistCountZero},`} />
                <MathInline tex={`|X_+^{(c)}|=${model.twistCountPlus},`} />
                <MathInline tex={`|X_-^{(c)}|=${model.twistCountMinus}`} />
              </dd>
              <dd className="qt-math-flow is-primary">
                <MathInline tex="S_1(f)" />
                <MathInline tex={`=|X_+|-|X_-|=${model.s1},`} />
                <MathInline tex="S_1(cf)" />
                <MathInline tex={`=${model.s1Twist}=-S_1(f)`} />
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">アフィン点数 <MathInline tex="N_{\mathrm{aff}}" /> と無限遠点 <MathInline tex="N_\infty" /></dt>
              <dd className="qt-math-flow">
                <MathInline tex="N_{\mathrm{aff}}" />
                <MathInline tex="=p+S_1(f)" />
                <MathInline tex={`=${model.p}${fmtAddTex(model.s1)}`} />
                <MathInline tex={`=${model.nAff}`} />
              </dd>
              <dd className="qt-math-flow">
                <MathInline tex="N_{\mathrm{aff}}^{(c)}" />
                <MathInline tex="=p+S_1(cf)" />
                <MathInline tex={`=${model.p}${fmtAddTex(model.s1Twist)}`} />
                <MathInline tex={`=${model.nAffTwist}`} />
              </dd>
              <dd className="qt-math-flow">
                {model.d % 2 === 1 ? (
                  <>
                    <MathInline tex={`d=${model.d}`} /><span>（奇数）：</span>
                    <MathInline tex={`N_\\infty=${model.nInf},`} />
                    <MathInline tex={`N_\\infty^{(c)}=${model.nInfTwist}`} />
                  </>
                ) : (
                  <>
                    <MathInline tex={`d=${model.d}`} /><span>（偶数）：</span>
                    <MathInline tex={`N_\\infty=1+\\chi_2(${model.a})=${model.nInf},`} />
                    <MathInline tex={`N_\\infty^{(c)}=1+\\chi_2(${model.caModP})=${model.nInfTwist}`} />
                  </>
                )}
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">総点数と補完関係（全列挙で一致）</dt>
              <dd className="qt-math-flow is-primary">
                <MathInline tex={`N=${model.nAff}+${model.nInf}=${model.nTotal},`} />
                <MathInline tex={`N^{(c)}=${model.nAffTwist}+${model.nInfTwist}=${model.nTotalTwist}`} />
              </dd>
              <dd className="qt-math-flow is-secondary">
                <MathInline tex="N+N^{(c)}" />
                <MathInline tex={`=${model.nTotal}+${model.nTotalTwist}`} />
                <MathInline tex={`=${model.pairSum}`} />
                <MathInline tex={`=2(${model.p}+1)`} />
              </dd>
              <dd className="p3-readout-sub">
                各 <MathInline tex="x" /> でアフィン解の和が <MathInline tex="2" />（<MathInline tex="X_0" /> は{' '}
                <MathInline tex="1+1" />、<MathInline tex="X_\pm" /> は <MathInline tex="2+0" />）、無限遠点の和も{' '}
                <MathInline tex={`${model.nInf}+${model.nInfTwist}=2`} />。
              </dd>
            </div>
          </dl>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
