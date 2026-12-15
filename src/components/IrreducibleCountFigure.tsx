import { useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { MathInline } from './Math';
import { PartThreeColumns, PartThreeFigure, PartThreePlotCard, clamp, toSuperscript, type LegendItem } from './PartThreePlot';
import './IrreducibleCountFigure.css';

/* ============================================================================
 * 定数・型定義・厳密整数計算（buildIrreducibleModel）
 * ============================================================================ */

const ALLOWED_Q = [2, 3, 4, 5, 7, 8, 9, 11, 13] as const;
type AllowedQ = (typeof ALLOWED_Q)[number];
const MAX_DEGREE = 12;
const EXP_MIN = -3;
const EXP_MAX = 3;
const DEFAULT_Q: AllowedQ = 2;
const DEFAULT_D = 4;
const DEFAULT_A = 2;
const DEFAULT_B = -1;
const DEFAULT_C = 1;

export interface IrreducibleDivisorTerm {
  readonly k: number; readonly mu: number; readonly quotient: number;
  readonly qPowQuot: number; readonly signedTerm: number;
}

export interface IrreducibleDegreeEntry {
  readonly j: number; readonly qPow: number; readonly jTimesI: number; readonly iq: number;
  readonly errorNum: number; readonly mainTerm: number; readonly realDiff: number;
  readonly normErr: number; readonly normErrDen: number | null;
  readonly normErrIsExactInt: boolean; readonly mainTermIsExactInt: boolean;
  readonly realDiffIsExactInt: boolean; readonly normErrIsRational: boolean;
}

export interface SumIdentityTerm {
  readonly m: number; readonly iq: number; readonly contribution: number;
}

export interface ValuationPlaceEntry {
  readonly id: 'T' | 'T-1' | 'P' | 'inf';
  readonly label: string; readonly tex: string;
  readonly deg: number; readonly val: number; readonly weighted: number; readonly absExponent: number;
}

export interface IrreducibleModel {
  readonly q: AllowedQ; readonly d: number; readonly a: number; readonly b: number; readonly c: number;
  readonly degrees: readonly IrreducibleDegreeEntry[];
  readonly selected: IrreducibleDegreeEntry;
  readonly mobiusTerms: readonly IrreducibleDivisorTerm[];
  readonly sumIdentityTerms: readonly SumIdentityTerm[];
  readonly sumIdentityTotal: number; readonly sumIdentityMatches: boolean;
  readonly deg2IrreducibleCount: number;
  readonly places: readonly ValuationPlaceEntry[];
  readonly weightedSum: number; readonly absExponentSum: number;
  readonly productEqualsOne: boolean; readonly allZeroExponents: boolean;
}

const sanitizeQ = (raw: number): AllowedQ => {
  for (const cand of ALLOWED_Q) if (raw === cand) return cand;
  return DEFAULT_Q;
};
const sanitizeInt = (raw: number, fb: number, lo: number, hi: number): number =>
  Number.isFinite(raw) ? clamp(Math.trunc(raw), lo, hi) : clamp(fb, lo, hi);
const parseIntClamped = (raw: string, fb: number, lo: number, hi: number): number => {
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) ? clamp(Math.trunc(n), lo, hi) : clamp(fb, lo, hi);
};

function mobius(n: number): number {
  let rem = n;
  let factors = 0;
  for (let p = 2; p * p <= rem; p += 1) {
    if (rem % p === 0) {
      rem = Math.trunc(rem / p);
      if (rem % p === 0) return 0;
      factors += 1;
    }
  }
  if (rem > 1) factors += 1;
  return factors % 2 === 0 ? 1 : -1;
}

function divisorsOf(n: number): number[] {
  const out: number[] = [];
  for (let k = 1; k <= n; k += 1) if (n % k === 0) out.push(k);
  return out;
}

function intPow(base: number, exp: number): number {
  let res = 1;
  for (let i = 0; i < exp; i += 1) res *= base;
  return res;
}

function gcdInt(x: number, y: number): number {
  let a = Math.abs(x);
  let b = Math.abs(y);
  while (b !== 0) { const r = a % b; a = b; b = r; }
  return a;
}

export function buildIrreducibleModel(
  qInput: number, dInput: number, aInput: number, bInput: number, cInput: number
): IrreducibleModel {
  const q = sanitizeQ(qInput);
  const d = sanitizeInt(dInput, DEFAULT_D, 1, MAX_DEGREE);
  const a = sanitizeInt(aInput, DEFAULT_A, EXP_MIN, EXP_MAX);
  const b = sanitizeInt(bInput, DEFAULT_B, EXP_MIN, EXP_MAX);
  const c = sanitizeInt(cInput, DEFAULT_C, EXP_MIN, EXP_MAX);

  const sqrtQInt = Math.round(Math.sqrt(q));
  const qIsSquare = sqrtQInt * sqrtQInt === q;
  const degrees: IrreducibleDegreeEntry[] = [];
  let mobiusTerms: IrreducibleDivisorTerm[] = [];

  for (let j = 1; j <= MAX_DEGREE; j += 1) {
    const terms: IrreducibleDivisorTerm[] = [];
    let jTimesI = 0;
    for (const k of divisorsOf(j)) {
      const mu = mobius(k);
      const quotient = j / k;
      const qPowQuot = intPow(q, quotient);
      const signedTerm = mu * qPowQuot;
      jTimesI += signedTerm;
      terms.push({ k, mu, quotient, qPowQuot, signedTerm });
    }
    if (j === d) mobiusTerms = terms;

    const qPow = intPow(q, j);
    const iq = jTimesI / j;
    const errorNum = qPow - jTimesI;
    const mainTerm = qPow / j;
    const realDiff = errorNum / j;
    const normErrDen =
      errorNum === 0 ? 1 : j % 2 === 0 ? intPow(q, j / 2) : qIsSquare ? intPow(sqrtQInt, j) : null;
    const normErr = normErrDen !== null ? errorNum / normErrDen : errorNum / Math.pow(q, j / 2);

    degrees.push({
      j, qPow, jTimesI, iq, errorNum, mainTerm, realDiff, normErr, normErrDen,
      normErrIsExactInt: normErrDen !== null && errorNum % normErrDen === 0,
      mainTermIsExactInt: qPow % j === 0,
      realDiffIsExactInt: errorNum % j === 0,
      normErrIsRational: normErrDen !== null
    });
  }

  const selected = degrees[d - 1];
  const sumIdentityTerms: SumIdentityTerm[] = divisorsOf(d).map((m) => ({
    m, iq: degrees[m - 1].iq, contribution: m * degrees[m - 1].iq
  }));
  const sumIdentityTotal = sumIdentityTerms.reduce((acc, t) => acc + t.contribution, 0);

  const vInf = -(a + b + 2 * c);
  const places: ValuationPlaceEntry[] = [
    { id: 'T', label: 'T', tex: 'T', deg: 1, val: a, weighted: a, absExponent: -a },
    { id: 'T-1', label: 'T−1', tex: 'T - 1', deg: 1, val: b, weighted: b, absExponent: -b },
    { id: 'P', label: 'P', tex: 'P', deg: 2, val: c, weighted: 2 * c, absExponent: -2 * c },
    { id: 'inf', label: '∞', tex: '\\infty', deg: 1, val: vInf, weighted: vInf, absExponent: -vInf }
  ];
  const weightedSum = places.reduce((acc, p) => acc + p.weighted, 0);
  const absExponentSum = places.reduce((acc, p) => acc + p.absExponent, 0);

  return {
    q, d, a, b, c, degrees, selected, mobiusTerms, sumIdentityTerms, sumIdentityTotal,
    sumIdentityMatches: sumIdentityTotal === selected.qPow,
    deg2IrreducibleCount: degrees[1].iq,
    places, weightedSum, absExponentSum,
    productEqualsOne: absExponentSum === 0,
    allZeroExponents: a === 0 && b === 0 && c === 0
  };
}

/* ============================================================================
 * 数値・式整形ユーティリティ
 * ============================================================================ */

function formatInt(n: number): string {
  if (!Number.isFinite(n)) return '—';
  const r = Math.trunc(n);
  const body = Math.abs(r).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return r < 0 ? `−${body}` : body;
}

const formatSignedInt = (n: number): string => {
  if (!Number.isFinite(n)) return '—';
  const r = Math.trunc(n);
  return r === 0 ? '0' : r > 0 ? `+${formatInt(r)}` : formatInt(r);
};

function formatIntTex(n: number): string {
  if (!Number.isFinite(n)) return '\\text{—}';
  const r = Math.trunc(n);
  const body = Math.abs(r).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '{,}');
  return r < 0 ? `-${body}` : body;
}

/** 丸めで 0 や 1 に誤認されないよう、十分桁（6桁または有効4桁指数表記）で表示 */
function formatRealPrecise(val: number, asTex: boolean): string {
  if (!Number.isFinite(val)) return asTex ? '\\text{—}' : '—';
  if (val === 0) return '0';
  const av = Math.abs(val);
  const sign = val < 0 ? (asTex ? '-' : '−') : '';
  if (av < 1e-4) {
    const exp = Math.floor(Math.log10(av));
    const mant = av / Math.pow(10, exp);
    return asTex ? `${sign}${mant.toFixed(3)} \\times 10^{${exp}}` : `${sign}${mant.toFixed(3)}×10${toSuperscript(exp)}`;
  }
  return `${sign}${av.toFixed(6)}`;
}

function formatReducedFractionTex(num: number, den: number): string {
  const g = gcdInt(num, den);
  const rn = num / g;
  const rd = den / g;
  return rd === 1 ? formatIntTex(rn) : `\\frac{${formatIntTex(rn)}}{${formatIntTex(rd)}}`;
}

function formatRationalFunctionTex(a: number, b: number, c: number): string {
  const parts: string[] = [];
  if (a !== 0) parts.push(a === 1 ? 'T' : `T^{${a}}`);
  if (b !== 0) parts.push(b === 1 ? '(T-1)' : `(T-1)^{${b}}`);
  if (c !== 0) parts.push(c === 1 ? 'P' : `P^{${c}}`);
  return parts.length === 0 ? '1' : parts.join('\\,');
}

/* ============================================================================
 * 補助部品：整数スライダー＋±1ボタン
 * ============================================================================ */

function IntStepSlider({
  id, label, valueText, value, min, max, ariaPrefix, onChange
}: {
  readonly id: string; readonly label: ReactNode; readonly valueText: string;
  readonly value: number; readonly min: number; readonly max: number;
  readonly ariaPrefix: string; readonly onChange: (next: number) => void;
}) {
  return (
    <div className="p3-control-block">
      <label htmlFor={id} className="p3-control-label">
        <span>{label}</span>
        <span className="p3-mono">{valueText}</span>
      </label>
      <div className="ic-slider-row">
        <button type="button" className="p3-chip-btn is-sm ic-step-btn" aria-label={`${ariaPrefix} を 1 減らす`} disabled={value <= min} onClick={() => onChange(clamp(value - 1, min, max))}>−1</button>
        <input id={id} type="range" className="p3-slider" min={min} max={max} step={1} value={value} onChange={(e) => onChange(parseIntClamped(e.target.value, value, min, max))} />
        <button type="button" className="p3-chip-btn is-sm ic-step-btn" aria-label={`${ariaPrefix} を 1 増やす`} disabled={value >= max} onClick={() => onChange(clamp(value + 1, min, max))}>+1</button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 上段左 SVG：各次数 j = 1..12 の正規化誤差 (q^j − j I_q(j)) / q^{j/2}
 * ============================================================================ */

function IrreducibleErrorSvg({ model, onSelectD }: { readonly model: IrreducibleModel; readonly onSelectD: (nextD: number) => void }) {
  const barRefs = useRef<Record<number, SVGGElement | null>>({});
  const W = 420; const H = 264; const padL = 44; const padR = 14; const padT = 26; const padB = 42;
  const plotW = W - padL - padR; const plotH = H - padT - padB;
  const yMax = 2.25; const slotW = plotW / MAX_DEGREE; const barW = Math.min(20, slotW * 0.62);
  const mapX = (j: number) => padL + (j - 0.5) * slotW;
  const mapY = (v: number) => padT + ((yMax - clamp(v, 0, yMax)) / yMax) * plotH;
  const zeroY = mapY(0); const topBandY = mapY(2);

  const selectAndFocus = (nextD: number) => {
    const clamped = clamp(nextD, 1, MAX_DEGREE);
    onSelectD(clamped);
    barRefs.current[clamped]?.focus();
  };

  const handleBarKey = (e: KeyboardEvent<SVGGElement>, j: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); selectAndFocus(j === MAX_DEGREE ? 1 : j + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); selectAndFocus(j === 1 ? MAX_DEGREE : j - 1); }
    else if (e.key === 'Home') { e.preventDefault(); selectAndFocus(1); }
    else if (e.key === 'End') { e.preventDefault(); selectAndFocus(MAX_DEGREE); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectAndFocus(j); }
  };

  return (
    <div className="p3-svg-wrap">
      <svg className="p3-svg" viewBox={`0 0 ${W} ${H}`} role="group" aria-label={`q = ${model.q} における次数 j = 1 から 12 の正規化誤差 (q^j − j I_q(j)) / q^{j/2}。選択中 d = ${model.d}`}>
        <text x={padL} y={16} fontSize={10.8} fontWeight={600} fill="var(--text-sub)" className="p3-svg-math">(qʲ − j I_q(j)) / q^(j/2)</text>
        <rect x={padL} y={padT} width={plotW} height={plotH} fill="var(--bg-sub)" />
        <rect x={padL} y={topBandY} width={plotW} height={zeroY - topBandY} fill="var(--p3-secondary-soft)" opacity={0.5} />

        {[0, 0.5, 1, 1.5, 2].map((yv) => {
          const py = mapY(yv); const isTop = yv === 2;
          return (
            <g key={`yg-${yv}`}>
              <line x1={padL} y1={py} x2={padL + plotW} y2={py} stroke={isTop ? 'var(--p3-secondary)' : yv === 0 ? 'var(--p3-axis)' : 'var(--p3-grid)'} strokeWidth={isTop ? 1.5 : yv === 0 ? 1.3 : 1} strokeDasharray={isTop ? '6 3' : undefined} />
              <text x={padL - 7} y={py + 3.5} textAnchor="end" fontSize={10.2} fill={isTop ? 'var(--p3-secondary)' : 'var(--text-sub)'} fontWeight={isTop ? 700 : 400} className="p3-mono">{yv.toFixed(yv % 1 === 0 ? 0 : 1)}</text>
            </g>
          );
        })}

        <text x={padL + plotW - 6} y={topBandY - 5} textAnchor="end" fontSize={10.2} fontWeight={700} fill="var(--p3-secondary)">理論上界 2（帯 0〜2）</text>

        {model.degrees.map((entry) => {
          const cx = mapX(entry.j); const isSel = entry.j === model.d;
          const drawH = entry.errorNum === 0 ? 0 : Math.max(1.4, zeroY - mapY(entry.normErr));
          const barColor = isSel ? 'var(--p3-amber)' : entry.j % 2 === 0 ? 'var(--p3-primary)' : 'var(--p3-violet)';
          return (
            <g
              key={`deg-${entry.j}`} ref={(el) => { barRefs.current[entry.j] = el; }}
              className="ic-svg-hit" role="button" tabIndex={isSel ? 0 : -1} aria-pressed={isSel}
              aria-label={`次数 j = ${entry.j}、I_${model.q}(${entry.j}) = ${formatInt(entry.iq)}、正規化誤差 ${
                entry.normErrIsExactInt
                  ? formatInt(entry.errorNum / (entry.normErrDen ?? 1))
                  : `約 ${formatRealPrecise(entry.normErr, false)}`
              }`}
              onClick={() => selectAndFocus(entry.j)} onKeyDown={(e) => handleBarKey(e, entry.j)}
            >
              {isSel ? <rect x={cx - slotW * 0.46} y={padT} width={slotW * 0.92} height={plotH} fill="var(--p3-amber-soft)" /> : null}
              <rect x={cx - slotW / 2} y={padT} width={slotW} height={plotH} fill="transparent" />
              {drawH > 0 ? (
                <rect x={cx - barW / 2} y={zeroY - drawH} width={barW} height={drawH} rx={2} fill={barColor} opacity={isSel ? 0.96 : 0.82} stroke={isSel ? 'var(--text-main)' : 'none'} strokeWidth={isSel ? 1.1 : 0} />
              ) : (
                <circle cx={cx} cy={zeroY - 1.5} r={2.8} fill={barColor} />
              )}
              <rect className="ic-svg-focus-ring" x={cx - slotW * 0.44} y={padT + 1.5} width={slotW * 0.88} height={plotH - 3} rx={2} fill="none" stroke="var(--accent)" strokeWidth={2} />
              <text x={cx} y={padT + plotH + 17} textAnchor="middle" fontSize={10.4} fontWeight={isSel ? 700 : 400} fill={isSel ? 'var(--p3-amber)' : 'var(--text-sub)'} className="p3-mono">{entry.j}</text>
            </g>
          );
        })}

        <rect x={padL} y={padT} width={plotW} height={plotH} fill="none" stroke="var(--border)" strokeWidth={1.1} />
        <text x={padL + plotW / 2} y={H - 6} textAnchor="middle" fontSize={10.8} fill="var(--text-sub)" className="p3-svg-math">次数 j（クリック・矢印で d を選択）</text>
      </svg>
    </div>
  );
}

/* ============================================================================
 * 上段右 SVG：有理関数 R = T^a (T-1)^b P^c の重み付き付値 deg(v) ν_v(R)
 * ============================================================================ */

function ValuationBarsSvg({ model }: { readonly model: IrreducibleModel }) {
  const W = 420; const H = 294; const padL = 44; const padR = 14; const padT = 26; const padB = 76;
  const plotW = W - padL - padR; const plotH = H - padT - padB;
  const maxAbs = Math.max(4, ...model.places.map((p) => Math.abs(p.weighted)));
  const yLimit = maxAbs <= 4 ? 4 : maxAbs <= 6 ? 6 : maxAbs <= 8 ? 8 : 12;
  const yStep = yLimit <= 6 ? 2 : 4;
  const yTicks: number[] = [];
  for (let v = -yLimit; v <= yLimit; v += yStep) yTicks.push(v);

  const yDomainMax = yLimit + yStep * 0.45;
  const mapY = (v: number) => padT + ((yDomainMax - clamp(v, -yDomainMax, yDomainMax)) / (2 * yDomainMax)) * plotH;
  const zeroY = mapY(0); const slotW = plotW / model.places.length; const barW = Math.min(46, slotW * 0.5);

  return (
    <div className="p3-svg-wrap">
      <svg className="p3-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`有理関数 R の重み付き付値：T で ${model.places[0].weighted}、T-1 で ${model.places[1].weighted}、P で ${model.places[2].weighted}、無限遠で ${model.places[3].weighted}、合計 0`}>
        <text x={padL} y={16} fontSize={10.8} fontWeight={600} fill="var(--text-sub)" className="p3-svg-math">重み付き付値 deg(v)·ν_v(R)（和 = 0）</text>
        <rect x={padL} y={padT} width={plotW} height={plotH} fill="var(--bg-sub)" />
        <rect x={padL + 3 * slotW + 4} y={padT + 2} width={slotW - 8} height={plotH - 4} rx={4} fill="var(--p3-amber-soft)" opacity={0.45} />

        {yTicks.map((yv) => {
          const py = mapY(yv);
          return (
            <g key={`vy-${yv}`}>
              <line x1={padL} y1={py} x2={padL + plotW} y2={py} stroke={yv === 0 ? 'var(--p3-axis)' : 'var(--p3-grid)'} strokeWidth={yv === 0 ? 1.5 : 1} />
              <text x={padL - 7} y={py + 3.5} textAnchor="end" fontSize={10.2} fill="var(--text-sub)" className="p3-mono">{yv > 0 ? `+${yv}` : yv < 0 ? `−${-yv}` : '0'}</text>
            </g>
          );
        })}

        {model.places.map((pl, idx) => {
          const cx = padL + (idx + 0.5) * slotW;
          const vy = mapY(pl.weighted); const topY = Math.min(zeroY, vy); const h = Math.abs(vy - zeroY);
          const isInf = pl.id === 'inf';
          const fill = pl.weighted > 0 ? 'var(--p3-primary)' : pl.weighted < 0 ? 'var(--p3-rose)' : 'var(--p3-muted)';
          const labelY = pl.weighted > 0 ? Math.max(padT + 12, topY - 5) : pl.weighted < 0 ? Math.min(padT + plotH - 5, topY + h + 13) : zeroY - 7;
          return (
            <g key={pl.id}>
              {pl.weighted !== 0 ? (
                <rect x={cx - barW / 2} y={topY} width={barW} height={Math.max(2, h)} rx={2.5} fill={fill} opacity={0.9} stroke={isInf ? 'var(--p3-amber)' : 'none'} strokeWidth={isInf ? 1.6 : 0} />
              ) : (
                <g>
                  <line x1={cx - barW / 2} y1={zeroY} x2={cx + barW / 2} y2={zeroY} stroke={isInf ? 'var(--p3-amber)' : 'var(--p3-muted)'} strokeWidth={3} strokeLinecap="round" />
                  <circle cx={cx} cy={zeroY} r={3.5} fill="var(--bg-main)" stroke={isInf ? 'var(--p3-amber)' : 'var(--p3-muted)'} strokeWidth={1.8} />
                </g>
              )}
              <text x={cx} y={labelY} textAnchor="middle" fontSize={10.8} fontWeight={700} fill={pl.weighted > 0 ? 'var(--p3-primary)' : pl.weighted < 0 ? 'var(--p3-rose)' : 'var(--text-sub)'} className="p3-mono">{formatSignedInt(pl.weighted)}</text>
              <text x={cx} y={padT + plotH + 18} textAnchor="middle" fontSize={11.2} fontWeight={700} fill={isInf ? 'var(--p3-amber)' : 'var(--text-main)'} className="p3-svg-math">{pl.label}</text>
              <text x={cx} y={padT + plotH + 43} textAnchor="middle" fontSize={9.6} fill="var(--text-sub)" className="p3-mono">deg={pl.deg}</text>
            </g>
          );
        })}

        <rect x={padL} y={padT} width={plotW} height={plotH} fill="none" stroke="var(--border)" strokeWidth={1.1} />
        <text x={padL + plotW / 2} y={padT + plotH + 67} textAnchor="middle" fontSize={10.4} fill="var(--text-sub)">場所 v（deg(P)=2 に注意）</text>
      </svg>
    </div>
  );
}

/* ============================================================================
 * メインコンポーネント（fig-29-01）
 * ============================================================================ */

export function IrreducibleCountFigure() {
  const sliderDId = useId(); const sliderAId = useId(); const sliderBId = useId(); const sliderCId = useId();
  const [q, setQ] = useState<AllowedQ>(DEFAULT_Q);
  const [d, setD] = useState<number>(DEFAULT_D);
  const [a, setA] = useState<number>(DEFAULT_A);
  const [b, setB] = useState<number>(DEFAULT_B);
  const [c, setC] = useState<number>(DEFAULT_C);

  const model = useMemo(() => buildIrreducibleModel(q, d, a, b, c), [q, d, a, b, c]);
  const sel = model.selected;
  const handleReset = () => { setQ(DEFAULT_Q); setD(DEFAULT_D); setA(DEFAULT_A); setB(DEFAULT_B); setC(DEFAULT_C); };

  const leftLegend: readonly LegendItem[] = [
    { id: 'even', kind: 'bar', color: 'primary', label: '偶数次 j' },
    { id: 'odd', kind: 'bar', color: 'violet', label: '奇数次 j' },
    { id: 'sel', kind: 'bar', color: 'amber', label: <>選択 <MathInline tex={`d = ${model.d}`} /></> },
    { id: 'band', kind: 'band', color: 'secondary', label: '理論帯 0〜2' }
  ];
  const rightLegend: readonly LegendItem[] = [
    { id: 'pos', kind: 'bar', color: 'primary', label: <>零点側（<MathInline tex="> 0" />）</> },
    { id: 'neg', kind: 'bar', color: 'rose', label: <>極側（<MathInline tex="< 0" />）</> },
    { id: 'inf', kind: 'band', color: 'amber', label: <>無限遠 <MathInline tex="\infty" /> 列</> }
  ];

  const rTex = formatRationalFunctionTex(model.a, model.b, model.c);
  const ratioSummary = sel.normErrIsExactInt
    ? `= ${formatInt(sel.errorNum / (sel.normErrDen ?? 1))}`
    : `≈ ${formatRealPrecise(sel.normErr, false)}`;

  return (
    <PartThreeFigure
      ariaLabel="図29.1 既約多項式の個数と無限遠の付値 対話図解"
      title={<>図 29.1　既約多項式の個数と無限遠の付値（<MathInline tex={`\\mathbb{F}_{${model.q}}[T]`} />）</>}
      subtitle={<>有限体 <MathInline tex={`\\mathbb{F}_{${model.q}}`} /> 上のモニック既約多項式の個数 <MathInline tex="I_q(d)" /> の誤差帯と、有理関数 <MathInline tex="R = T^a(T-1)^b P^c" /> の各場所の付値・積公式を連動して確かめます。</>}
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">現在：<MathInline tex={`q=${model.q},\\; d=${model.d},\\; (a,b,c)=(${model.a},${model.b},${model.c})`} /></span>
            <div className="p3-toolbar-actions">
              <span className="p3-status-pill is-ok">和 <MathInline tex="\sum_v \deg(v)\nu_v(R)=0" /></span>
              <button type="button" className="p3-chip-btn is-sm is-reset" onClick={handleReset}>初期化</button>
            </div>
          </div>
        </div>
      }
      disclaimer="注意：本図は表示範囲（q ∈ {2,3,4,5,7,8,9,11,13}、1 ≤ d ≤ 12、a,b,c ∈ [−3,3]）の具体例確認であり、一般の証明の代わりにはなりません。個数 I_q(d)・約数和・分数・付値などの整数計算は厳密ですが、主項や正規化誤差などの実数・小数表示（≈）は丸めを伴う近似値です。"
    >
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={<>既約多項式数の正規化誤差（<MathInline tex="j = 1,\dots,12" />）</>}
          note={<>選択 <MathInline tex={`d=${model.d}`} />：<MathInline tex={`I_{${model.q}}(${model.d})=${formatIntTex(sel.iq)}`} /></>}
          legend={leftLegend}
        >
          <IrreducibleErrorSvg model={model} onSelectD={setD} />
          <div className="ic-inspect-bar" aria-live="polite">
            <span className="p3-mono">d={model.d}：誤差分子 q^d−dI = {formatInt(sel.errorNum)}</span>
            <span className="ic-inspect-detail is-amber">比 {ratioSummary}</span>
          </div>
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={<>重み付き付値 <MathInline tex="\deg(v)\nu_v(R)" />（<MathInline tex={`R=${rTex}`} />）</>}
          note={<>2次既約 <MathInline tex="P" /> は <MathInline tex={`I_{${model.q}}(2)=${model.deg2IrreducibleCount}`} /> 個存在</>}
          legend={rightLegend}
        >
          <ValuationBarsSvg model={model} />
          <div className="ic-inspect-bar" aria-live="polite">
            <span className="p3-mono">ν_∞(R) = −({model.a})−({model.b})−2({model.c}) = {formatSignedInt(model.places[3].val)}</span>
            <span className="ic-inspect-detail is-ok">{model.allZeroExponents ? '全付値 0（R = 1）' : '全場所の和 = 0'}</span>
          </div>
        </PartThreePlotCard>
      </PartThreeColumns>

      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作・読取（左）：<MathInline tex="q, d" /> とメビウス反転</h5>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>有限体の位数 <MathInline tex="q" />（左右共通）</span>
              <span className="p3-mono">q = {model.q}</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="位数 q の選択">
              {ALLOWED_Q.map((qVal) => (
                <button key={qVal} type="button" className={`p3-chip-btn is-sm${qVal === model.q ? ' is-active' : ''}`} aria-pressed={qVal === model.q} onClick={() => setQ(qVal)}>{qVal}</button>
              ))}
            </div>
          </div>

          <IntStepSlider id={sliderDId} label={<>次数 <MathInline tex="d" />（<MathInline tex="1 \le d \le 12" />）</>} valueText={`d = ${model.d}`} value={model.d} min={1} max={MAX_DEGREE} ariaPrefix="次数 d" onChange={setD} />

          <div className="p3-subhead">
            <span><MathInline tex={`d = ${model.d}`} /> の約数・メビウス符号・冪</span>
            <span className="p3-kind-tag is-exact">厳密整数計算</span>
          </div>

          <div className="ic-table-wrap">
            <table className="ic-table" aria-label={`次数 d = ${model.d} の約数とメビウス項`}>
              <thead><tr><th>約数 k</th><th>μ(k)</th><th>d/k</th><th>q^(d/k)</th><th>μ(k)q^(d/k)</th></tr></thead>
              <tbody>
                {model.mobiusTerms.map((t) => (
                  <tr key={t.k}>
                    <td>{t.k}</td><td>{formatSignedInt(t.mu)}</td><td>{t.quotient}</td><td>{formatInt(t.qPowQuot)}</td>
                    <td className={t.signedTerm > 0 ? 'ic-cell-pos' : t.signedTerm < 0 ? 'ic-cell-neg' : undefined}>{formatSignedInt(t.signedTerm)}</td>
                  </tr>
                ))}
                <tr className="is-total"><td colSpan={4}>和 d·I_q(d)</td><td>{formatInt(sel.jTimesI)}</td></tr>
              </tbody>
            </table>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">既約多項式の個数 <MathInline tex={`I_{${model.q}}(${model.d})`} /></dt>
              <dd className="ic-math-flow is-primary">
                <MathInline tex={`I_{${model.q}}(${model.d})`} />
                <MathInline tex={`= \\frac{${formatIntTex(sel.jTimesI)}}{${model.d}}`} />
                <MathInline tex={`= ${formatIntTex(sel.iq)}`} />
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">主項 <MathInline tex="q^d/d" /> と実数差・正規化誤差</dt>
              <dd className="ic-math-flow">
                <MathInline tex={`\\frac{${model.q}^{${model.d}}}{${model.d}}`} />
                <MathInline tex={`= ${formatReducedFractionTex(sel.qPow, model.d)}`} />
                {sel.mainTermIsExactInt ? <span className="p3-kind-tag is-exact">厳密整数</span> : (
                  <><MathInline tex={`\\approx ${formatRealPrecise(sel.mainTerm, true)}`} /><span className="p3-kind-tag is-approx">小数近似</span></>
                )}
              </dd>
              <dd className="ic-math-flow">
                <MathInline tex={`\\frac{q^d}{d} - I_q(d)`} />
                <MathInline tex={`= ${formatReducedFractionTex(sel.errorNum, model.d)}`} />
                {!sel.realDiffIsExactInt ? <MathInline tex={`\\approx ${formatRealPrecise(sel.realDiff, true)}`} /> : null}
              </dd>
              <dd className="ic-math-flow is-amber">
                <MathInline tex={`\\frac{q^d - d I_q(d)}{q^{d/2}}`} />
                {sel.normErrIsExactInt ? (
                  <><MathInline tex={`= ${formatIntTex(sel.errorNum / (sel.normErrDen ?? 1))}`} /><span className="p3-kind-tag is-exact">厳密整数</span></>
                ) : sel.normErrDen !== null ? (
                  <><MathInline tex={`= ${formatReducedFractionTex(sel.errorNum, sel.normErrDen)}`} /><MathInline tex={`\\approx ${formatRealPrecise(sel.normErr, true)}`} /><span className="p3-kind-tag is-approx">有理比（小数近似）</span></>
                ) : (
                  <><MathInline tex={`= \\frac{${formatIntTex(sel.errorNum)}}{${model.q}^{${model.d}/2}}`} /><MathInline tex={`\\approx ${formatRealPrecise(sel.normErr, true)}`} /><span className="p3-kind-tag is-approx">奇数次・近似</span></>
                )}
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">個数恒等式（表示中の <MathInline tex={`d=${model.d}`} /> 検算）</dt>
              <dd className="ic-math-flow is-secondary">
                <MathInline tex={`\\sum_{m\\mid ${model.d}} m I_{${model.q}}(m)`} />
                {model.sumIdentityTerms.map((t, idx) => (
                  <MathInline key={t.m} tex={`${idx === 0 ? '= ' : '+ '}${t.m}\\cdot ${formatIntTex(t.iq)}`} />
                ))}
                <MathInline tex={`= ${formatIntTex(model.sumIdentityTotal)}`} />
                <MathInline tex={`= ${model.q}^{${model.d}}`} />
              </dd>
            </div>
          </dl>
        </div>

        <div className="p3-card">
          <h5 className="p3-card-title">操作・読取（右）：付値と積公式</h5>

          <IntStepSlider id={sliderAId} label={<>指数 <MathInline tex="a = \nu_T(R)" /></>} valueText={`a = ${formatSignedInt(model.a)}`} value={model.a} min={EXP_MIN} max={EXP_MAX} ariaPrefix="指数 a" onChange={setA} />
          <IntStepSlider id={sliderBId} label={<>指数 <MathInline tex="b = \nu_{T-1}(R)" /></>} valueText={`b = ${formatSignedInt(model.b)}`} value={model.b} min={EXP_MIN} max={EXP_MAX} ariaPrefix="指数 b" onChange={setB} />
          <IntStepSlider id={sliderCId} label={<>指数 <MathInline tex="c = \nu_P(R)" />（<MathInline tex="\deg P = 2" />）</>} valueText={`c = ${formatSignedInt(model.c)}`} value={model.c} min={EXP_MIN} max={EXP_MAX} ariaPrefix="指数 c" onChange={setC} />

          <div className="p3-control-block">
            <div className="p3-btn-row">
              <button type="button" className={`p3-chip-btn is-sm${model.allZeroExponents ? ' is-active' : ''}`} aria-pressed={model.allZeroExponents} onClick={() => { setA(0); setB(0); setC(0); }}>全指数 0（R = 1）</button>
              <button type="button" className="p3-chip-btn is-sm is-reset" onClick={() => { setA(DEFAULT_A); setB(DEFAULT_B); setC(DEFAULT_C); }}>既定 (2, −1, 1)</button>
            </div>
          </div>

          <div className="p3-subhead">
            <span>各場所の付値と絶対値 <MathInline tex="|R|_v = q^{-\deg(v)\nu_v(R)}" /></span>
            <span className="p3-kind-tag is-exact">和 0・積 1</span>
          </div>

          <div className="ic-table-wrap">
            <table className="ic-table" aria-label="各場所の次数、付値、重み付き付値、絶対値">
              <thead><tr><th>場所 v</th><th>deg(v)</th><th>ν_v(R)</th><th>deg·ν_v</th><th>|R|_v</th></tr></thead>
              <tbody>
                {model.places.map((pl) => (
                  <tr key={pl.id} className={pl.id === 'inf' ? 'is-inf' : undefined}>
                    <td>{pl.label}</td><td>{pl.deg}</td><td>{formatSignedInt(pl.val)}</td>
                    <td className={pl.weighted > 0 ? 'ic-cell-pos' : pl.weighted < 0 ? 'ic-cell-neg' : undefined}>{formatSignedInt(pl.weighted)}</td>
                    <td>{pl.absExponent === 0 ? '1' : `${model.q}${toSuperscript(pl.absExponent)}`}</td>
                  </tr>
                ))}
                <tr className="is-total"><td colSpan={3}>合計 / 積</td><td>{model.weightedSum}</td><td>{model.q}⁰ = 1</td></tr>
              </tbody>
            </table>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">重み付き付値の和</dt>
              <dd className="ic-math-flow">
                <MathInline tex="\sum_v \deg(v)\nu_v(R)" />
                <MathInline tex={`= (${model.a})`} /><MathInline tex={`+ (${model.b})`} />
                <MathInline tex={`+ 2(${model.c})`} /><MathInline tex={`+ (${model.places[3].val})`} />
                <MathInline tex={`= ${model.weightedSum}`} />
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">積公式（指数の足し算）</dt>
              <dd className="ic-math-flow">
                <span>指数和：</span>
                {model.places.map((pl, idx) => <MathInline key={`e-${pl.id}`} tex={`${idx === 0 ? '' : '+ '}(${pl.absExponent})`} />)}
                <MathInline tex={`= ${model.absExponentSum}`} />
              </dd>
              <dd className="ic-math-flow is-secondary">
                <MathInline tex="\prod_v |R|_v" />
                {model.places.map((pl, idx) => <MathInline key={pl.id} tex={`${idx === 0 ? '= ' : '\\cdot '}${model.q}^{${pl.absExponent}}`} />)}
                <MathInline tex={`= ${model.q}^{${model.absExponentSum}}`} /><MathInline tex="= 1" />
              </dd>
              <dd className="p3-readout-sub">
                任意のモニック 2 次既約多項式 <MathInline tex="P" />（<MathInline tex={`I_{${model.q}}(2) = ${model.deg2IrreducibleCount} \\ge 1`} />）で同じ付値表になります。
              </dd>
            </div>
          </dl>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
