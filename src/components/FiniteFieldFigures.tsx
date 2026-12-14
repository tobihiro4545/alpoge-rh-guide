import { useId, useMemo, useState, type KeyboardEvent, type ReactNode } from 'react';
import { MathInline } from './Math';
import {
  PartThreeFigure,
  PartThreePlotCard,
  clamp,
  toSuperscript,
  type LegendItem
} from './PartThreePlot';
import './FiniteFieldFigures.css';

/* ============================================================================
 * 厳密な有限体・多項式算術（F_p[T] の剰余係数配列と多項式除算）
 * 係数配列は低次から高次: c[i] が T^i の係数、末尾の 0 を除いた正規化形（0 は []）
 * ============================================================================ */

type Poly = readonly number[];

function modP(a: number, p: number): number {
  const r = a % p;
  return r < 0 ? r + p : r;
}

function invModP(a: number, p: number): number {
  const x = modP(a, p);
  if (x === 0) return 0;
  for (let k = 1; k < p; k += 1) {
    if ((x * k) % p === 1) return k;
  }
  return 1;
}

function polyTrim(coeffs: readonly number[], p: number): number[] {
  const out = coeffs.map((c) => modP(c, p));
  while (out.length > 0 && out[out.length - 1] === 0) {
    out.pop();
  }
  return out;
}

function polyDeg(a: Poly): number {
  return a.length - 1;
}

function polyIsZero(a: Poly): boolean {
  return a.length === 0;
}

function polyIsOne(a: Poly): boolean {
  return a.length === 1 && a[0] === 1;
}

function polyEq(a: Poly, b: Poly): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function polyAdd(a: Poly, b: Poly, p: number): number[] {
  const len = Math.max(a.length, b.length);
  const out = new Array<number>(len);
  for (let i = 0; i < len; i += 1) {
    out[i] = modP((a[i] ?? 0) + (b[i] ?? 0), p);
  }
  return polyTrim(out, p);
}

function polySub(a: Poly, b: Poly, p: number): number[] {
  const len = Math.max(a.length, b.length);
  const out = new Array<number>(len);
  for (let i = 0; i < len; i += 1) {
    out[i] = modP((a[i] ?? 0) - (b[i] ?? 0), p);
  }
  return polyTrim(out, p);
}

function polyScale(a: Poly, scalar: number, p: number): number[] {
  const s = modP(scalar, p);
  if (s === 0 || a.length === 0) return [];
  return polyTrim(
    a.map((c) => modP(c * s, p)),
    p
  );
}

function polyMul(a: Poly, b: Poly, p: number): number[] {
  if (a.length === 0 || b.length === 0) return [];
  const out = new Array<number>(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] === 0) continue;
    for (let j = 0; j < b.length; j += 1) {
      out[i + j] = modP(out[i + j] + a[i] * b[j], p);
    }
  }
  return polyTrim(out, p);
}

function polyDivMod(a: Poly, b: Poly, p: number): { quot: number[]; rem: number[] } {
  const rem = polyTrim(a, p);
  const div = polyTrim(b, p);
  if (div.length === 0) {
    return { quot: [], rem };
  }
  const db = div.length - 1;
  const invLcB = invModP(div[db], p);
  if (rem.length - 1 < db) {
    return { quot: [], rem };
  }
  const quot = new Array<number>(rem.length - db).fill(0);
  while (rem.length > 0 && rem.length - 1 >= db) {
    const shift = rem.length - 1 - db;
    const factor = modP(rem[rem.length - 1] * invLcB, p);
    quot[shift] = factor;
    for (let i = 0; i <= db; i += 1) {
      rem[shift + i] = modP(rem[shift + i] - factor * div[i], p);
    }
    while (rem.length > 0 && rem[rem.length - 1] === 0) {
      rem.pop();
    }
  }
  return { quot: polyTrim(quot, p), rem };
}

function polyMod(a: Poly, modulus: Poly, p: number): number[] {
  return polyDivMod(a, modulus, p).rem;
}

function polyToId(a: Poly, p: number): number {
  let id = 0;
  let base = 1;
  for (let i = 0; i < a.length; i += 1) {
    id += modP(a[i], p) * base;
    base *= p;
  }
  return id;
}

function idToPoly(id: number, p: number, degree: number): number[] {
  const out: number[] = [];
  let v = id;
  for (let i = 0; i < degree; i += 1) {
    out.push(v % p);
    v = Math.floor(v / p);
  }
  return polyTrim(out, p);
}

function formatPolyText(a: Poly, variable = 'T', compact = false): string {
  if (a.length === 0) return '0';
  const terms: string[] = [];
  for (let deg = a.length - 1; deg >= 0; deg -= 1) {
    const c = a[deg];
    if (c === 0) continue;
    if (deg === 0) {
      terms.push(String(c));
    } else if (deg === 1) {
      terms.push(c === 1 ? variable : `${c}${variable}`);
    } else {
      const pow = `${variable}${toSuperscript(deg)}`;
      terms.push(c === 1 ? pow : `${c}${pow}`);
    }
  }
  return terms.length === 0 ? '0' : terms.join(compact ? '+' : ' + ');
}

function formatPolyTex(a: Poly, variable = 'T'): string {
  if (a.length === 0) return '0';
  const terms: string[] = [];
  for (let deg = a.length - 1; deg >= 0; deg -= 1) {
    const c = a[deg];
    if (c === 0) continue;
    if (deg === 0) {
      terms.push(String(c));
    } else if (deg === 1) {
      terms.push(c === 1 ? variable : `${c}${variable}`);
    } else {
      const pow = `${variable}^{${deg}}`;
      terms.push(c === 1 ? pow : `${c}${pow}`);
    }
  }
  return terms.length === 0 ? '0' : terms.join(' + ');
}

function polyTermCount(a: Poly): number {
  let cnt = 0;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== 0) cnt += 1;
  }
  return cnt;
}

function formatPolyFactorTex(a: Poly, variable = 'T'): string {
  const s = formatPolyTex(a, variable);
  return polyTermCount(a) >= 2 ? `(${s})` : s;
}

interface EuclidStep {
  readonly dividend: number[];
  readonly divisor: number[];
  readonly quot: number[];
  readonly rem: number[];
}

interface ExtGcdResult {
  readonly kind: 'zero' | 'unit' | 'zero-divisor';
  readonly steps: readonly EuclidStep[];
  readonly rawGcd: number[];
  readonly monicGcd: number[];
  readonly scaleInv: number;
  readonly u: number[];
  readonly v: number[];
  readonly inverse: number[] | null;
  readonly zeroPartner: number[] | null;
}

function polyExtGcd(g: Poly, f: Poly, p: number): ExtGcdResult {
  const fNorm = polyTrim(f, p);
  const gNorm = polyTrim(g, p);

  if (polyIsZero(gNorm)) {
    const lcF = fNorm[fNorm.length - 1] ?? 1;
    const invF = invModP(lcF, p);
    const monicF = polyScale(fNorm, invF, p);
    return {
      kind: 'zero',
      steps: [],
      rawGcd: fNorm,
      monicGcd: monicF,
      scaleInv: invF,
      u: [],
      v: [invF],
      inverse: null,
      zeroPartner: null
    };
  }

  let r0: number[] = fNorm;
  let r1: number[] = gNorm;
  let u0: number[] = [];
  let u1: number[] = [1];
  let v0: number[] = [1];
  let v1: number[] = [];
  const steps: EuclidStep[] = [];

  while (!polyIsZero(r1)) {
    const { quot, rem } = polyDivMod(r0, r1, p);
    steps.push({ dividend: r0, divisor: r1, quot, rem });
    const u2 = polySub(u0, polyMul(quot, u1, p), p);
    const v2 = polySub(v0, polyMul(quot, v1, p), p);
    r0 = r1;
    r1 = rem;
    u0 = u1;
    u1 = u2;
    v0 = v1;
    v1 = v2;
  }

  const lc = r0[r0.length - 1] ?? 1;
  const scaleInv = invModP(lc, p);
  const monicGcd = polyScale(r0, scaleInv, p);
  const u = polyScale(u0, scaleInv, p);
  const v = polyScale(v0, scaleInv, p);

  if (polyIsOne(monicGcd)) {
    const inverse = polyMod(u, fNorm, p);
    return {
      kind: 'unit',
      steps,
      rawGcd: r0,
      monicGcd,
      scaleInv,
      u,
      v,
      inverse,
      zeroPartner: null
    };
  }

  const zeroPartner = polyDivMod(fNorm, monicGcd, p).quot;
  return {
    kind: 'zero-divisor',
    steps,
    rawGcd: r0,
    monicGcd,
    scaleInv,
    u,
    v,
    inverse: null,
    zeroPartner
  };
}

function divisorsOf(n: number): number[] {
  const out: number[] = [];
  for (let d = 1; d <= n; d += 1) {
    if (n % d === 0) out.push(d);
  }
  return out;
}

function gcdInt(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

function eulerPhi(n: number): number {
  let count = 0;
  for (let k = 1; k <= n; k += 1) {
    if (gcdInt(k, n) === 1) count += 1;
  }
  return count;
}

/* ============================================================================
 * 対話型図解 26.1：既約な法と可約な法の商環・演算表と拡張互除法（fig-26-01）
 * ============================================================================ */

type Fig2601PresetId = 'f2-d2-split' | 'f2-d2-sq' | 'f2-d3' | 'f3-d2';
type Fig2601Op = 'mul' | 'add';

interface QuotientPreset {
  readonly id: Fig2601PresetId;
  readonly chipLabel: string;
  readonly p: number;
  readonly degree: number;
  readonly irrModulus: Poly;
  readonly redModulus: Poly;
  readonly redFactorTex: string;
  readonly redSummary: string;
}

const FIG2601_PRESETS: readonly QuotientPreset[] = [
  {
    id: 'f2-d2-split',
    chipLabel: 'F₂: T²+T+1 対 T²+T',
    p: 2,
    degree: 2,
    irrModulus: [1, 1, 1],
    redModulus: [0, 1, 1],
    redFactorTex: 'T(T + 1)',
    redSummary: '直積型（異なる1次因子の積）'
  },
  {
    id: 'f2-d2-sq',
    chipLabel: 'F₂: T²+T+1 対 T²+1',
    p: 2,
    degree: 2,
    irrModulus: [1, 1, 1],
    redModulus: [1, 0, 1],
    redFactorTex: '(T + 1)^2',
    redSummary: '重根型（冪零元 T+1 を含む）'
  },
  {
    id: 'f2-d3',
    chipLabel: 'F₂: T³+T+1 対 T³+1',
    p: 2,
    degree: 3,
    irrModulus: [1, 1, 0, 1],
    redModulus: [1, 0, 0, 1],
    redFactorTex: '(T + 1)(T^2 + T + 1)',
    redSummary: '位数 8 の可約な法による剰余環（F₂ × F₄ と同型）'
  },
  {
    id: 'f3-d2',
    chipLabel: 'F₃: T²+1 対 T²+2',
    p: 3,
    degree: 2,
    irrModulus: [1, 0, 1],
    redModulus: [2, 0, 1],
    redFactorTex: '(T + 1)(T + 2)',
    redSummary: '位数 9 の可約な法による剰余環（F₃ × F₃ と同型）'
  }
];

const FIG2601_DEFAULT_PRESET: Fig2601PresetId = 'f2-d2-split';
const FIG2601_DEFAULT_OP: Fig2601Op = 'mul';

interface QuotientRingData {
  readonly p: number;
  readonly degree: number;
  readonly modulus: Poly;
  readonly elements: readonly number[][];
  readonly compactLabels: readonly string[];
  readonly texLabels: readonly string[];
  readonly addTable: readonly (readonly number[])[];
  readonly mulTable: readonly (readonly number[])[];
  readonly analysis: readonly ExtGcdResult[];
  readonly unitCount: number;
  readonly zeroDivisorCount: number;
}

function buildQuotientRing(p: number, modulus: Poly): QuotientRingData {
  const degree = polyDeg(modulus);
  const size = Math.pow(p, degree);
  const elements: number[][] = [];
  const compactLabels: string[] = [];
  const texLabels: string[] = [];

  for (let id = 0; id < size; id += 1) {
    const poly = idToPoly(id, p, degree);
    elements.push(poly);
    compactLabels.push(formatPolyText(poly, 'T', true));
    texLabels.push(formatPolyTex(poly, 'T'));
  }

  const addTable: number[][] = [];
  const mulTable: number[][] = [];
  for (let i = 0; i < size; i += 1) {
    const addRow = new Array<number>(size);
    const mulRow = new Array<number>(size);
    for (let j = 0; j < size; j += 1) {
      addRow[j] = polyToId(polyAdd(elements[i], elements[j], p), p);
      mulRow[j] = polyToId(polyMod(polyMul(elements[i], elements[j], p), modulus, p), p);
    }
    addTable.push(addRow);
    mulTable.push(mulRow);
  }

  const analysis: ExtGcdResult[] = [];
  let unitCount = 0;
  let zeroDivisorCount = 0;
  for (let i = 0; i < size; i += 1) {
    const res = polyExtGcd(elements[i], modulus, p);
    analysis.push(res);
    if (res.kind === 'unit') unitCount += 1;
    else if (res.kind === 'zero-divisor') zeroDivisorCount += 1;
  }

  return {
    p,
    degree,
    modulus,
    elements,
    compactLabels,
    texLabels,
    addTable,
    mulTable,
    analysis,
    unitCount,
    zeroDivisorCount
  };
}

function RingOperationTable({
  ring,
  op,
  selectedId,
  onSelect,
  titleLabel
}: {
  readonly ring: QuotientRingData;
  readonly op: Fig2601Op;
  readonly selectedId: number;
  readonly onSelect: (id: number) => void;
  readonly titleLabel: string;
}) {
  const table = op === 'mul' ? ring.mulTable : ring.addTable;
  const isDense = ring.elements.length >= 8;
  const opSym = op === 'mul' ? '×' : '+';

  return (
    <div className="ff-table-scroll" role="region" aria-label={`${titleLabel}の${op === 'mul' ? '乗法表' : '加法表'}`}>
      <table className={`ff-cayley${isDense ? ' is-dense' : ''}`}>
        <thead>
          <tr>
            <th scope="col" className="ff-cayley-corner" aria-label={op === 'mul' ? '乗法' : '加法'}>
              {opSym}
            </th>
            {ring.compactLabels.map((lbl, j) => {
              const isSelected = j === selectedId;
              return (
                <th key={`col-${j}`} scope="col">
                  <button
                    type="button"
                    className={`ff-cayley-head-btn${isSelected ? ' is-selected' : ''}`}
                    aria-pressed={isSelected}
                    aria-label={`元 g = ${lbl} を選択`}
                    onClick={() => onSelect(j)}
                  >
                    {lbl}
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {ring.compactLabels.map((rowLbl, i) => {
            const isRowSelected = i === selectedId;
            return (
              <tr key={`row-${i}`}>
                <th scope="row">
                  <button
                    type="button"
                    className={`ff-cayley-head-btn${isRowSelected ? ' is-selected' : ''}`}
                    aria-pressed={isRowSelected}
                    aria-label={`元 g = ${rowLbl} を選択`}
                    onClick={() => onSelect(i)}
                  >
                    {rowLbl}
                  </button>
                </th>
                {table[i].map((valId, j) => {
                  const isColSelected = j === selectedId;
                  const isLineHit = isRowSelected || isColSelected;
                  const isCross = isRowSelected && isColSelected;
                  const isUnitOne = op === 'mul' && valId === 1;
                  const isZeroDiv = op === 'mul' && i !== 0 && j !== 0 && valId === 0;
                  const isZeroTrivial = op === 'mul' && (i === 0 || j === 0) && valId === 0;
                  const isAddZero = op === 'add' && valId === 0;

                  const classes = ['ff-cayley-cell-btn'];
                  if (isLineHit) classes.push('is-line-hit');
                  if (isCross) classes.push('is-cross-hit');
                  if (isUnitOne) classes.push('is-unit-one');
                  else if (isZeroDiv) classes.push('is-zero-div');
                  else if (isZeroTrivial) classes.push('is-zero-trivial');
                  else if (isAddZero) classes.push('is-add-zero');

                  const colLbl = ring.compactLabels[j];
                  const valLbl = ring.compactLabels[valId];
                  const nextSelect = i === selectedId ? j : i;
                  const extraStatus = isUnitOne
                    ? '（積が 1：逆元ペア）'
                    : isZeroDiv
                      ? '（非零同士で積が 0：零因子ペア）'
                      : isAddZero
                        ? '（和が 0：加法逆元ペア）'
                        : '';

                  return (
                    <td key={`c-${i}-${j}`}>
                      <button
                        type="button"
                        className={classes.join(' ')}
                        aria-label={`(${rowLbl}) ${opSym} (${colLbl}) = ${valLbl}${extraStatus}。クリックで元 ${ring.compactLabels[nextSelect]} を選択`}
                        title={`(${rowLbl}) ${opSym} (${colLbl}) = ${valLbl}${extraStatus}`}
                        onClick={() => onSelect(nextSelect)}
                      >
                        {valLbl}
                      </button>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function RingAnalysisCard({
  heading,
  isIrreducible,
  factorTex,
  ring,
  selectedId
}: {
  readonly heading: ReactNode;
  readonly isIrreducible: boolean;
  readonly factorTex?: string;
  readonly ring: QuotientRingData;
  readonly selectedId: number;
}) {
  const gPoly = ring.elements[selectedId] ?? [];
  const gTex = ring.texLabels[selectedId] ?? '0';
  const fTex = formatPolyTex(ring.modulus, 'T');
  const info = ring.analysis[selectedId] ?? ring.analysis[0];

  const statusPill =
    info.kind === 'zero' ? (
      <span className="p3-kind-tag is-amber">零元（g = 0）</span>
    ) : info.kind === 'unit' ? (
      <span className="p3-kind-tag is-exact">単元（逆元あり）</span>
    ) : (
      <span className="p3-kind-tag is-warn">非零の零因子</span>
    );

  const bezoutTex = `${formatPolyFactorTex(info.u, 'T')}\\cdot ${formatPolyFactorTex(gPoly, 'T')} + ${formatPolyFactorTex(info.v, 'T')}\\cdot (${fTex}) = ${formatPolyTex(info.monicGcd, 'T')}`;

  return (
    <div className="p3-card">
      <div className="p3-subhead">
        <span>{heading}</span>
        {statusPill}
      </div>

      <dl className="p3-readout-list">
        <div className="p3-readout-row">
          <dt className="p3-readout-key">法の性質と元の内訳</dt>
          <dd className="p3-readout-val">
            単元 {ring.unitCount} ／ 非零零因子 {ring.zeroDivisorCount}（全 {ring.elements.length} 元）
          </dd>
          <dd className="p3-readout-sub">
            {isIrreducible ? (
              <>
                既約多項式 <MathInline tex={`f(T)=${fTex}`} /> なので商環は体 <MathInline tex={`\\mathbb{F}_{${ring.elements.length}}`} />
              </>
            ) : (
              <>
                可約：<MathInline tex={`f(T)=${fTex}=${factorTex ?? fTex}`} />（零元1個、単元{ring.unitCount}個、非零の零因子{ring.zeroDivisorCount}個）
              </>
            )}
          </dd>
        </div>

        <div className="p3-readout-row is-highlight">
          <dt className="p3-readout-key">選択元</dt>
          <dd className="p3-readout-val is-primary">
            <MathInline tex={`g(T) = ${gTex}`} />
          </dd>
        </div>

        <div className="p3-readout-row">
          <dt className="p3-readout-key">モニック化した最大公約式</dt>
          <dd className={`p3-readout-val ${info.kind === 'unit' ? 'is-secondary' : info.kind === 'zero-divisor' ? 'is-warn' : 'is-amber'}`}>
            <MathInline tex={`\\gcd(g, f) = ${formatPolyTex(info.monicGcd, 'T')}`} />
          </dd>
          {info.scaleInv !== 1 && info.kind !== 'zero' ? (
            <dd className="p3-readout-sub">
              最終非零剰余 <MathInline tex={formatPolyTex(info.rawGcd, 'T')} /> に <MathInline tex={String(info.scaleInv)} /> を掛けてモニック化
            </dd>
          ) : null}
        </div>

        <div className="p3-readout-row">
          <dt className="p3-readout-key">Bézout の係数と等式</dt>
          <dd className="p3-readout-val">
            <MathInline tex={`u=${formatPolyTex(info.u, 'T')},\\; v=${formatPolyTex(info.v, 'T')}`} />
          </dd>
          <dd className="p3-readout-sub">
            <MathInline tex={bezoutTex} />
          </dd>
        </div>

        {info.kind === 'unit' && info.inverse !== null ? (
          <div className="p3-readout-row">
            <dt className="p3-readout-key">乗法逆元（<MathInline tex="u \bmod f" />）</dt>
            <dd className="p3-readout-val is-secondary">
              <MathInline tex={`g^{-1} = ${formatPolyTex(info.inverse, 'T')}`} />
            </dd>
            <dd className="p3-readout-sub">
              検算：<MathInline tex={`${formatPolyFactorTex(gPoly, 'T')}\\cdot ${formatPolyFactorTex(info.inverse, 'T')} \\equiv 1 \\pmod{${fTex}}`} />
            </dd>
          </div>
        ) : info.kind === 'zero-divisor' && info.zeroPartner !== null ? (
          <div className="p3-readout-row">
            <dt className="p3-readout-key">零因子の相棒（<MathInline tex="f/\gcd(g,f)" />）</dt>
            <dd className="p3-readout-val is-warn">
              <MathInline tex={`h(T) = ${formatPolyTex(info.zeroPartner, 'T')}`} />
            </dd>
            <dd className="p3-readout-sub">
              検算：<MathInline tex={`${formatPolyFactorTex(gPoly, 'T')}\\cdot ${formatPolyFactorTex(info.zeroPartner, 'T')} \\equiv 0 \\pmod{${fTex}}`} />（ともに非零）
            </dd>
          </div>
        ) : (
          <div className="p3-readout-row">
            <dt className="p3-readout-key">零元の位置づけ</dt>
            <dd className="p3-readout-val is-amber">逆元なし・非零零因子ではない</dd>
            <dd className="p3-readout-sub">
              すべての元 <MathInline tex="x" /> で <MathInline tex="0 \cdot x = 0" /> となる加法単位元であり、非零の零因子とは区別します。
            </dd>
          </div>
        )}
      </dl>

      <div className="p3-subhead">
        <span>拡張ユークリッド互除法の除算列（<MathInline tex={`\\mathbb{F}_{${ring.p}}[T]`} />）</span>
      </div>
      {info.steps.length === 0 ? (
        <div className="p3-insight-box is-amber">
          <MathInline tex="g(T) = 0" /> のため除算ステップは不要で、モニックな最大公約式は法そのもの{' '}
          <MathInline tex={`\\gcd(0, f) = ${formatPolyTex(info.monicGcd, 'T')}`} /> になります。
        </div>
      ) : (
        <ol className="ff-euclid-list">
          {info.steps.map((st, idx) => (
            <li key={idx} className="ff-euclid-step">
              <span className="ff-step-tag">式 {idx + 1}</span>
              <span>
                <MathInline
                  tex={`${formatPolyTex(st.dividend, 'T')} = ${formatPolyFactorTex(st.quot, 'T')}\\cdot ${formatPolyFactorTex(st.divisor, 'T')} + ${formatPolyTex(st.rem, 'T')}`}
                />
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export function QuotientRingTableFigure() {
  const uid = useId();
  const [presetId, setPresetId] = useState<Fig2601PresetId>(FIG2601_DEFAULT_PRESET);
  const [op, setOp] = useState<Fig2601Op>(FIG2601_DEFAULT_OP);
  const [selectedId, setSelectedId] = useState<number>(2); // 既定 F2 の T は id = 2

  const preset = useMemo(
    () => FIG2601_PRESETS.find((item) => item.id === presetId) ?? FIG2601_PRESETS[0],
    [presetId]
  );

  const irrRing = useMemo(
    () => buildQuotientRing(preset.p, preset.irrModulus),
    [preset.p, preset.irrModulus]
  );
  const redRing = useMemo(
    () => buildQuotientRing(preset.p, preset.redModulus),
    [preset.p, preset.redModulus]
  );

  const safeSelectedId = useMemo(() => {
    if (selectedId >= 0 && selectedId < irrRing.elements.length) return selectedId;
    return preset.p; // T
  }, [selectedId, irrRing.elements.length, preset.p]);

  const handlePresetChange = (nextId: Fig2601PresetId) => {
    const nextPreset = FIG2601_PRESETS.find((item) => item.id === nextId);
    if (!nextPreset) return;
    const sameBase = nextPreset.p === preset.p && nextPreset.degree === preset.degree;
    setPresetId(nextId);
    if (!sameBase) {
      setSelectedId(nextPreset.p); // 各プリセットの既定元 T
    }
  };

  const handleSelectChange = (rawVal: string) => {
    const parsed = Number(rawVal);
    if (!Number.isInteger(parsed)) return;
    setSelectedId(clamp(parsed, 0, irrRing.elements.length - 1));
  };

  const handleReset = () => {
    setPresetId(FIG2601_DEFAULT_PRESET);
    setOp(FIG2601_DEFAULT_OP);
    setSelectedId(2);
  };

  const tableLegend: LegendItem[] =
    op === 'mul'
      ? [
          { id: 'l-sel', kind: 'band', color: 'primary', label: '選んだ元 g の行・列' },
          { id: 'l-one', kind: 'bar', color: 'secondary', label: '積が 1（逆元ペア）' },
          { id: 'l-zd', kind: 'bar-soft', color: 'warn', label: '非零同士で積が 0（零因子ペア）' }
        ]
      : [
          { id: 'l-sel', kind: 'band', color: 'primary', label: '選んだ元 g の行・列' },
          { id: 'l-az', kind: 'bar', color: 'primary', label: '和が 0（加法逆元ペア）' }
        ];

  const selectId = `${uid}-f2601-elem`;
  const irrModTex = formatPolyTex(preset.irrModulus, 'T');
  const redModTex = formatPolyTex(preset.redModulus, 'T');

  return (
    <PartThreeFigure
      ariaLabel="対話型図解 26.1：既約な法と可約な法による多項式商環の演算表と拡張互除法の比較"
      title={
        <>
          対話型図解 26.1：既約な法と可約な法による商環 <MathInline tex="\mathbb{F}_p[T]/(f)" /> の演算表と拡張互除法
        </>
      }
      subtitle={
        <>
          同じ基底体・同じ次数の剰余類環 <MathInline tex="\mathbb{F}_p[T]/(f)" /> について、法 <MathInline tex="f(T)" />{' '}
          が既約な場合（左：有限体）と可約な場合（右：零因子を含む環）を並べて比較します。元 <MathInline tex="g" />{' '}
          を表または選択欄から選ぶと、左右の行・列と拡張互除法（Bézout 係数・逆元・零因子の相棒）が連動します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">プリセット（既約な法 対 可約な法）</span>
            <div className="p3-toolbar-actions">
              <div className="p3-segmented" role="group" aria-label="演算表の種類">
                <button
                  type="button"
                  className={`p3-segmented-btn${op === 'mul' ? ' is-active' : ''}`}
                  aria-pressed={op === 'mul'}
                  onClick={() => setOp('mul')}
                >
                  乗法表（×）
                </button>
                <button
                  type="button"
                  className={`p3-segmented-btn${op === 'add' ? ' is-active' : ''}`}
                  aria-pressed={op === 'add'}
                  onClick={() => setOp('add')}
                >
                  加法表（+）
                </button>
              </div>
              <button type="button" className="p3-chip-btn is-reset" onClick={handleReset}>
                初期値へ戻す
              </button>
            </div>
          </div>

          <div className="p3-btn-row" role="group" aria-label="商環プリセット選択">
            {FIG2601_PRESETS.map((item) => {
              const active = item.id === preset.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`p3-chip-btn${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => handlePresetChange(item.id)}
                >
                  {item.chipLabel}
                </button>
              );
            })}
          </div>

          <div className="ff-select-row">
            <label htmlFor={selectId} className="p3-toolbar-label">
              注目する元 <MathInline tex="g(T)" />：
            </label>
            <select
              id={selectId}
              className="ff-select"
              value={String(safeSelectedId)}
              onChange={(e) => handleSelectChange(e.target.value)}
            >
              {irrRing.elements.map((poly, idx) => {
                const label = formatPolyText(poly, 'T', false);
                const redKind = redRing.analysis[idx]?.kind;
                const note =
                  idx === 0
                    ? '零元'
                    : redKind === 'zero-divisor'
                      ? '右で零因子'
                      : '左右とも単元';
                return (
                  <option key={idx} value={String(idx)}>
                    g = {label}（{note}）
                  </option>
                );
              })}
            </select>
            <span className="p3-help-note">
              表の見出し・セルをクリック（または Enter）しても左右連動して選択できます。
            </span>
          </div>
        </div>
      }
      questions={[
        <>
          既定の <MathInline tex="\mathbb{F}_2" /> 上 <MathInline tex="T^2+T+1" /> 対 <MathInline tex="T^2+T" /> で{' '}
          <MathInline tex="g=T" /> を選んだとき、左の乗法表では <MathInline tex="T" /> の行に 1 が現れて逆元{' '}
          <MathInline tex="T+1" /> を持つのに対し、右では <MathInline tex="T \cdot (T+1)=0" /> の零因子ペアが生じることを確かめましょう。
        </>,
        <>
          「加法表（+）」へ切り替えると左右の表が完全に一致し、既約性と可約性の差が乗法構造（単元と零因子の分裂）にのみ現れることを確認しましょう。
        </>,
        <>
          <MathInline tex="\mathbb{F}_2: T^2+T+1" /> 対 <MathInline tex="T^2+1=(T+1)^2" /> で{' '}
          <MathInline tex="g=T" /> と <MathInline tex="g=T+1" /> を切り替え、重根型の可約法では <MathInline tex="T" /> は単元のまま{' '}
          <MathInline tex="T+1" /> が二乗が零になる非零元（冪零元）になる様子を観察しましょう。
        </>
      ]}
      disclaimer="注記：本図解は小規模な有限体・多項式剰余環に対する厳密計算の結果を可視化した直感補助であり、既約多項式による商環が体であることや一般の代数的証明の代わりにはなりません。"
    >
      {/* 上段：既約な法 対 可約な法 の演算表（1:1、実幅 720px 未満で 1 列） */}
      <div className="ff-grid is-top is-ratio-1-1">
        <PartThreePlotCard
          heading={
            <>
              既約な法：<MathInline tex={`\\mathbb{F}_{${preset.p}}[T]/(${irrModTex})`} />
            </>
          }
          note={
            <>
              体 <MathInline tex={`\\mathbb{F}_{${irrRing.elements.length}}`} />
            </>
          }
          legend={tableLegend}
        >
          <div className="ff-summary-pills">
            <span className="p3-status-pill is-ok">単元 {irrRing.unitCount} 個</span>
            <span className="p3-status-pill is-info">非零零因子 {irrRing.zeroDivisorCount} 個</span>
          </div>
          <RingOperationTable
            ring={irrRing}
            op={op}
            selectedId={safeSelectedId}
            onSelect={setSelectedId}
            titleLabel={`既約な法 ${formatPolyText(preset.irrModulus, 'T', true)}`}
          />
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={
            <>
              可約な法：<MathInline tex={`\\mathbb{F}_{${preset.p}}[T]/(${redModTex})`} />
            </>
          }
          note={preset.redSummary}
          legend={tableLegend}
        >
          <div className="ff-summary-pills">
            <span className="p3-status-pill is-ok">単元 {redRing.unitCount} 個</span>
            <span className="p3-status-pill is-warn">非零零因子 {redRing.zeroDivisorCount} 個</span>
          </div>
          <RingOperationTable
            ring={redRing}
            op={op}
            selectedId={safeSelectedId}
            onSelect={setSelectedId}
            titleLabel={`可約な法 ${formatPolyText(preset.redModulus, 'T', true)}`}
          />
        </PartThreePlotCard>
      </div>

      {/* 下段：左右それぞれに対応する拡張互除法・逆元/零因子解析（上段と同じ 1:1） */}
      <div className="ff-grid is-bottom is-ratio-1-1">
        <RingAnalysisCard
          heading={
            <>
              既約側の解析（法 <MathInline tex={irrModTex} />）
            </>
          }
          isIrreducible={true}
          ring={irrRing}
          selectedId={safeSelectedId}
        />

        <RingAnalysisCard
          heading={
            <>
              可約側の解析（法 <MathInline tex={redModTex} />）
            </>
          }
          isIrreducible={false}
          factorTex={preset.redFactorTex}
          ring={redRing}
          selectedId={safeSelectedId}
        />
      </div>
    </PartThreeFigure>
  );
}

/* ============================================================================
 * 対話型図解 26.2：有限体の乗法群 F_q^× の巡回軌道・位数分布と最小多項式（fig-26-02）
 * ============================================================================ */

type Fig2602FieldId = 'F4' | 'F5' | 'F7' | 'F8' | 'F9';

interface FiniteFieldSpec {
  readonly id: Fig2602FieldId;
  readonly label: string;
  readonly p: number;
  readonly n: number;
  readonly q: number;
  readonly modulus: Poly | null; // null は素体直接
  readonly primitive: Poly;
  readonly primitiveLabel: string;
  readonly defaultBeta: Poly;
}

const FIG2602_FIELDS: readonly FiniteFieldSpec[] = [
  {
    id: 'F4',
    label: 'F₄（法 T²+T+1）',
    p: 2,
    n: 2,
    q: 4,
    modulus: [1, 1, 1],
    primitive: [0, 1],
    primitiveLabel: 'T',
    defaultBeta: [0, 1]
  },
  {
    id: 'F5',
    label: 'F₅（素体）',
    p: 5,
    n: 1,
    q: 5,
    modulus: null,
    primitive: [2],
    primitiveLabel: '2',
    defaultBeta: [2]
  },
  {
    id: 'F7',
    label: 'F₇（素体）',
    p: 7,
    n: 1,
    q: 7,
    modulus: null,
    primitive: [3],
    primitiveLabel: '3',
    defaultBeta: [3]
  },
  {
    id: 'F8',
    label: 'F₈（法 T³+T+1）',
    p: 2,
    n: 3,
    q: 8,
    modulus: [1, 1, 0, 1],
    primitive: [0, 1],
    primitiveLabel: 'T',
    defaultBeta: [0, 1]
  },
  {
    id: 'F9',
    label: 'F₉（法 T²+1）',
    p: 3,
    n: 2,
    q: 9,
    modulus: [1, 0, 1],
    primitive: [1, 1],
    primitiveLabel: '1+T',
    defaultBeta: [1, 1]
  }
];

const FIG2602_DEFAULT_FIELD: Fig2602FieldId = 'F9';

function fieldAdd(a: Poly, b: Poly, spec: FiniteFieldSpec): number[] {
  return polyAdd(a, b, spec.p);
}

function fieldSub(a: Poly, b: Poly, spec: FiniteFieldSpec): number[] {
  return polySub(a, b, spec.p);
}

function fieldMul(a: Poly, b: Poly, spec: FiniteFieldSpec): number[] {
  if (spec.modulus === null) {
    const prod = modP((a[0] ?? 0) * (b[0] ?? 0), spec.p);
    return prod === 0 ? [] : [prod];
  }
  return polyMod(polyMul(a, b, spec.p), spec.modulus, spec.p);
}

function fieldPow(base: Poly, exp: number, spec: FiniteFieldSpec): number[] {
  let result: number[] = [1];
  let b = polyTrim(base, spec.p);
  let e = exp;
  while (e > 0) {
    if ((e & 1) === 1) {
      result = fieldMul(result, b, spec);
    }
    b = fieldMul(b, b, spec);
    e >>= 1;
  }
  return result;
}

/**
 * β ∈ F_q の F_p 上のモニック最小多項式 m_β(X) ∈ F_p[X] を
 * フロベニウス軌道 ∏_{j=0}^{r-1} (X - β^{p^j}) の厳密展開で計算する。
 */
function computeMinimalPolynomial(beta: Poly, spec: FiniteFieldSpec): number[] {
  const conjugates: number[][] = [];
  let cur = polyTrim(beta, spec.p);
  for (let step = 0; step < spec.n; step += 1) {
    if (conjugates.some((c) => polyEq(c, cur))) break;
    conjugates.push(cur);
    cur = fieldPow(cur, spec.p, spec);
  }

  // F_q[X] 上で ∏ (X - γ) を展開
  let polyOverField: number[][] = [[1]];
  for (const gamma of conjugates) {
    const next: number[][] = new Array<number[]>(polyOverField.length + 1);
    for (let i = 0; i < next.length; i += 1) {
      next[i] = [];
    }
    for (let i = 0; i < polyOverField.length; i += 1) {
      // + X * coeff[i]
      next[i + 1] = fieldAdd(next[i + 1], polyOverField[i], spec);
      // - gamma * coeff[i]
      const term = fieldMul(gamma, polyOverField[i], spec);
      next[i] = fieldSub(next[i], term, spec);
    }
    polyOverField = next;
  }

  // 係数はすべて F_p（定数多項式）に落ちる
  return polyTrim(
    polyOverField.map((coeff) => coeff[0] ?? 0),
    spec.p
  );
}

interface CycleElement {
  readonly expIdx: number; // α^expIdx としての位置（0 .. q-2）
  readonly poly: number[];
  readonly compactLabel: string;
  readonly texLabel: string;
  readonly order: number;
  readonly isPrimitive: boolean;
  readonly minPoly: number[];
  readonly minPolyTex: string;
}

interface OrderStat {
  readonly d: number;
  readonly actualCount: number;
  readonly phiCount: number;
}

interface FiniteFieldCycleData {
  readonly spec: FiniteFieldSpec;
  readonly groupOrder: number; // q - 1
  readonly elements: readonly CycleElement[];
  readonly orderStats: readonly OrderStat[];
}

function buildFiniteFieldCycleData(spec: FiniteFieldSpec): FiniteFieldCycleData {
  const groupOrder = spec.q - 1;
  const elements: CycleElement[] = [];

  let cur: number[] = [1];
  for (let e = 0; e < groupOrder; e += 1) {
    // 実際にべき乗を掛けて位数を厳密計算
    let pow = polyTrim(cur, spec.p);
    let order = 1;
    while (!polyIsOne(pow) && order <= groupOrder) {
      pow = fieldMul(pow, cur, spec);
      order += 1;
    }
    const minPoly = computeMinimalPolynomial(cur, spec);
    elements.push({
      expIdx: e,
      poly: cur,
      compactLabel: formatPolyText(cur, 'T', true),
      texLabel: formatPolyTex(cur, 'T'),
      order,
      isPrimitive: order === groupOrder,
      minPoly,
      minPolyTex: formatPolyTex(minPoly, 'X')
    });
    cur = fieldMul(cur, spec.primitive, spec);
  }

  const divs = divisorsOf(groupOrder);
  const orderStats: OrderStat[] = divs.map((d) => ({
    d,
    actualCount: elements.filter((el) => el.order === d).length,
    phiCount: eulerPhi(d)
  }));

  return {
    spec,
    groupOrder,
    elements,
    orderStats
  };
}

function handleSvgButtonKeyDown(e: KeyboardEvent<SVGGElement>, onActivate: () => void) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onActivate();
  }
}

interface CycleEdge {
  readonly stepIndex: number;
  readonly fromIdx: number;
  readonly toIdx: number;
  readonly isLatest: boolean;
  readonly isRepeat: boolean;
}

export function MultiplicativeCycleFigure() {
  const uid = useId();
  const [fieldId, setFieldId] = useState<Fig2602FieldId>(FIG2602_DEFAULT_FIELD);
  const [selectedExpIdx, setSelectedExpIdx] = useState<number>(1); // 既定 F9 で α^1 = 1+T
  const [orderFilter, setOrderFilter] = useState<number | null>(null);
  const [stepK, setStepK] = useState<number>(8); // 既定で一周期 ord(1+T) = 8

  const fieldSpec = useMemo(
    () => FIG2602_FIELDS.find((f) => f.id === fieldId) ?? FIG2602_FIELDS[0],
    [fieldId]
  );

  const data = useMemo(() => buildFiniteFieldCycleData(fieldSpec), [fieldSpec]);

  const safeExpIdx = useMemo(() => {
    if (selectedExpIdx >= 0 && selectedExpIdx < data.elements.length) return selectedExpIdx;
    return 1 % data.elements.length;
  }, [selectedExpIdx, data.elements.length]);

  const selectedEl = data.elements[safeExpIdx];
  const maxK = data.spec.q - 1;
  const safeK = clamp(stepK, 0, maxK);

  // β^0, β^1, ..., β^k の厳密なべき乗列
  const powerSeq = useMemo(() => {
    const seq: Array<{ k: number; expIdx: number; el: CycleElement }> = [];
    let cur: number[] = [1];
    for (let k = 0; k <= safeK; k += 1) {
      const idx = data.elements.findIndex((item) => polyEq(item.poly, cur));
      const matchedIdx = idx >= 0 ? idx : 0;
      seq.push({ k, expIdx: matchedIdx, el: data.elements[matchedIdx] });
      cur = fieldMul(cur, selectedEl.poly, data.spec);
    }
    return seq;
  }, [data, selectedEl, safeK]);

  const currentPower = powerSeq[powerSeq.length - 1];
  const visitedSet = useMemo(() => new Set(powerSeq.map((item) => item.expIdx)), [powerSeq]);

  const edges = useMemo<CycleEdge[]>(() => {
    const out: CycleEdge[] = [];
    const seen = new Set<string>();
    for (let s = 0; s < powerSeq.length - 1; s += 1) {
      const fromIdx = powerSeq[s].expIdx;
      const toIdx = powerSeq[s + 1].expIdx;
      const key = `${fromIdx}->${toIdx}`;
      const isRepeat = seen.has(key);
      seen.add(key);
      out.push({
        stepIndex: s,
        fromIdx,
        toIdx,
        isLatest: s === powerSeq.length - 2,
        isRepeat
      });
    }
    return out;
  }, [powerSeq]);

  const handleFieldChange = (nextFieldId: Fig2602FieldId) => {
    const nextSpec = FIG2602_FIELDS.find((f) => f.id === nextFieldId);
    if (!nextSpec) return;
    const nextData = buildFiniteFieldCycleData(nextSpec);
    const defaultIdx = nextData.elements.findIndex((el) => polyEq(el.poly, nextSpec.defaultBeta));
    const idx = defaultIdx >= 0 ? defaultIdx : 1 % nextData.elements.length;
    setFieldId(nextFieldId);
    setOrderFilter(null);
    setSelectedExpIdx(idx);
    setStepK(nextData.elements[idx].order);
  };

  const selectElementByExpIdx = (nextIdx: number) => {
    const clamped = clamp(nextIdx, 0, data.elements.length - 1);
    const chosen = data.elements[clamped];
    if (orderFilter !== null && chosen.order !== orderFilter) {
      setOrderFilter(null);
    }
    setSelectedExpIdx(clamped);
    setStepK(chosen.order);
  };

  const handleSelectDropdown = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isInteger(parsed)) return;
    selectElementByExpIdx(parsed);
  };

  const handleOrderFilter = (d: number | null) => {
    setOrderFilter(d);
    if (d !== null && selectedEl.order !== d) {
      const firstMatch = data.elements.find((el) => el.order === d);
      if (firstMatch) {
        setSelectedExpIdx(firstMatch.expIdx);
        setStepK(firstMatch.order);
      }
    }
  };

  const handleStepSlider = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    setStepK(clamp(Math.round(parsed), 0, maxK));
  };

  const handleReset = () => {
    const defSpec = FIG2602_FIELDS.find((f) => f.id === FIG2602_DEFAULT_FIELD) ?? FIG2602_FIELDS[0];
    const defData = buildFiniteFieldCycleData(defSpec);
    const idx = defData.elements.findIndex((el) => polyEq(el.poly, defSpec.defaultBeta));
    const safeIdx = idx >= 0 ? idx : 1;
    setFieldId(FIG2602_DEFAULT_FIELD);
    setOrderFilter(null);
    setSelectedExpIdx(safeIdx);
    setStepK(defData.elements[safeIdx].order);
  };

  // F9 の ω = T（位数 4）と 1 + ω = 1 + T（位数 8）インデックス
  const f9OmegaIdx = useMemo(() => {
    if (fieldSpec.id !== 'F9') return -1;
    return data.elements.findIndex((el) => polyEq(el.poly, [0, 1]));
  }, [fieldSpec.id, data.elements]);

  const f9OnePlusOmegaIdx = useMemo(() => {
    if (fieldSpec.id !== 'F9') return -1;
    return data.elements.findIndex((el) => polyEq(el.poly, [1, 1]));
  }, [fieldSpec.id, data.elements]);

  // 円周 SVG の幾何座標
  const circleGeom = useMemo(() => {
    const W = 420;
    const H = 340;
    const cx = 210;
    const cy = 166;
    const R = 94;
    const nodeR = 16.5;
    const m = data.groupOrder;

    const nodes = data.elements.map((el, i) => {
      const theta = -Math.PI / 2 + (2 * Math.PI * i) / m;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const x = cx + R * cosT;
      const y = cy + R * sinT;

      const isTopOrBottom = Math.abs(cosT) < 0.22;
      const labelDist = isTopOrBottom ? R + 29 : R + 25;
      const lx = cx + labelDist * cosT;
      const ly = cy + labelDist * sinT + (isTopOrBottom ? (sinT < 0 ? -2 : 10) : 4);
      const anchor: 'start' | 'middle' | 'end' = isTopOrBottom
        ? 'middle'
        : cosT > 0
          ? 'start'
          : 'end';

      return { el, x, y, lx, ly, anchor, theta };
    });

    return { W, H, cx, cy, R, nodeR, nodes };
  }, [data]);

  // 棒グラフ SVG の幾何座標
  const barGeom = useMemo(() => {
    const W = 320;
    const H = 340;
    const padL = 42;
    const padR = 16;
    const padT = 34;
    const padB = 56;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxVal = Math.max(
      4,
      ...data.orderStats.map((st) => Math.max(st.actualCount, st.phiCount))
    );
    const yMax = maxVal + 1;
    const yTicks: number[] = [];
    for (let v = 0; v <= yMax; v += 1) {
      yTicks.push(v);
    }
    const mapY = (v: number) => padT + ((yMax - v) / yMax) * plotH;
    return { W, H, padL, padR, padT, padB, plotW, plotH, yMax, yTicks, mapY };
  }, [data.orderStats]);

  const arrowTrailId = `${uid}-arr-trail`;
  const arrowActiveId = `${uid}-arr-active`;
  const arrowRepeatId = `${uid}-arr-repeat`;
  const selectBetaId = `${uid}-f2602-beta`;
  const sliderKId = `${uid}-f2602-k`;

  const cycleLegend: LegendItem[] = [
    { id: 'c-beta', kind: 'dot', color: 'secondary', label: '選んだ元 β' },
    { id: 'c-cur', kind: 'ring', color: 'rose', label: '現在位置 βᵏ' },
    { id: 'c-trail', kind: 'line', color: 'primary', label: '1周期内の矢印' },
    { id: 'c-last', kind: 'line', color: 'rose', label: '最終ステップ' },
    { id: 'c-rep', kind: 'dashed', color: 'amber', label: '2周目以降の重複' }
  ];

  const barLegend: LegendItem[] = [
    { id: 'b-act', kind: 'bar', color: 'primary', label: '実個数 #{ord(x)=d}' },
    { id: 'b-phi', kind: 'bar-soft', color: 'amber', label: '理論値 φ(d)' },
    { id: 'b-sel', kind: 'band', color: 'secondary', label: '現在の ord(β)' }
  ];

  const isPrimeField = fieldSpec.modulus === null;
  const fieldHeaderTex =
    fieldSpec.modulus === null
      ? `\\mathbb{F}_{${fieldSpec.q}}^{\\times}`
      : `\\mathbb{F}_{${fieldSpec.q}}^{\\times} \\cong \\bigl(\\mathbb{F}_{${fieldSpec.p}}[T]/(${formatPolyTex(fieldSpec.modulus, 'T')})\\bigr)^{\\times}`;

  const betaSelectOptions = useMemo(() => {
    if (orderFilter === null) return data.elements;
    const filtered = data.elements.filter((el) => el.order === orderFilter);
    if (filtered.length === 0) return data.elements;
    if (filtered.some((el) => el.expIdx === selectedEl.expIdx)) return filtered;
    return [selectedEl, ...filtered];
  }, [data.elements, orderFilter, selectedEl]);

  return (
    <PartThreeFigure
      ariaLabel="対話型図解 26.2：有限体の乗法群の巡回軌道、位数ごとの個数と φ(d)、および最小多項式"
      title={
        <>
          対話型図解 26.2：乗法群 <MathInline tex="\mathbb{F}_q^{\times}" /> の巡回軌道、位数分布 <MathInline tex="\varphi(d)" />、および最小多項式
        </>
      }
      subtitle={
        <>
          原始元 <MathInline tex="\alpha" /> のべき順に非零全元を円周上へ並べ、選んだ元 <MathInline tex="\beta" /> のべき列{' '}
          <MathInline tex="\beta^0, \beta^1, \dots, \beta^k" /> を矢印で辿ります。右の棒グラフでは、各約数 <MathInline tex="d \mid (q-1)" />{' '}
          について実際の個数とオイラーの <MathInline tex="\varphi(d)" /> が一致することを確かめられます（<MathInline tex="0" /> は乗法群外）。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">有限体 <MathInline tex="\mathbb{F}_q" /> の選択（原始元 <MathInline tex="\alpha" /> 順に配置）</span>
            <div className="p3-toolbar-actions">
              <span className="p3-status-pill is-info">
                <MathInline tex={`|\\mathbb{F}_{${fieldSpec.q}}^{\\times}| = ${data.groupOrder}`} />（原始元 <MathInline tex={`\\alpha=${fieldSpec.primitiveLabel}`} />）
              </span>
              <button type="button" className="p3-chip-btn is-reset" onClick={handleReset}>
                初期値へ戻す
              </button>
            </div>
          </div>

          <div className="p3-btn-row" role="group" aria-label="有限体セレクタ">
            {FIG2602_FIELDS.map((spec) => {
              const active = spec.id === fieldSpec.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  className={`p3-chip-btn${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => handleFieldChange(spec.id)}
                >
                  {spec.label}
                </button>
              );
            })}
          </div>
        </div>
      }
      questions={[
        <>
          <MathInline tex="\mathbb{F}_9" /> で「<MathInline tex="\omega=T" />（位数 4）」と「
          <MathInline tex="1+\omega=1+T" />（位数 8・原始元）」を切り替え、同じ拡大体でも前者は 4 元しか巡回せず後者は非零 8 元すべてを巡回することを見比べましょう。
        </>,
        <>
          位数 1（<MathInline tex="\beta=1" />）の自己ループや、位数 2（<MathInline tex="\mathbb{F}_5" /> の 4、<MathInline tex="\mathbb{F}_7" /> の 6、
          <MathInline tex="\mathbb{F}_9" /> の 2）の往復矢印を確認し、スライダー <MathInline tex="k" /> を一周期より大きくして 2 周目の重なりを追いましょう。
        </>,
        <>
          各体で位数絞り込みや棒グラフを切り替え、どの約数 <MathInline tex="d \mid (q-1)" /> でも実個数が必ず <MathInline tex="\varphi(d)" /> に一致することと、
          <MathInline tex="\deg m_\beta(X)" /> が拡大次数 <MathInline tex="n" /> の約数になることを確かめましょう。
        </>
      ]}
      disclaimer="注記：本図解は 5 つの小規模有限体に対する直接計算に基づく可視化であり、任意の有限体 F_q の乗法群が巡回群であることの一般証明を代替するものではありません。"
    >
      {/* 上段：1.15 : 0.85（実幅 720px 未満で 1 列） */}
      <div className="ff-grid is-top is-ratio-115-85">
        <PartThreePlotCard
          heading={<MathInline tex={fieldHeaderTex} />}
          note={`時計回りに α⁰, α¹, …, α${toSuperscript(data.groupOrder - 1)}（頂点クリック可）`}
          legend={cycleLegend}
        >
          <div className="p3-svg-wrap">
            <svg
              className="p3-svg"
              viewBox={`0 0 ${circleGeom.W} ${circleGeom.H}`}
              role="img"
              aria-label={`有限体 ${fieldSpec.id} の乗法群の巡回円周グラフ。選択元 β = ${selectedEl.compactLabel}、位数 ${selectedEl.order}、ステップ k = ${safeK}`}
            >
              <defs>
                <marker
                  id={arrowTrailId}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto"
                >
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--p3-primary)" />
                </marker>
                <marker
                  id={arrowActiveId}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="7.2"
                  markerHeight="7.2"
                  orient="auto"
                >
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--p3-rose)" />
                </marker>
                <marker
                  id={arrowRepeatId}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto"
                >
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--p3-amber)" />
                </marker>
              </defs>

              {/* 背景フレーム */}
              <rect
                x={2}
                y={2}
                width={circleGeom.W - 4}
                height={circleGeom.H - 4}
                rx={6}
                fill="var(--bg-sub)"
                stroke="var(--border)"
                strokeWidth={1}
              />

              {/* 基準円 */}
              <circle
                cx={circleGeom.cx}
                cy={circleGeom.cy}
                r={circleGeom.R}
                fill="none"
                stroke="var(--p3-grid)"
                strokeWidth={1.4}
                strokeDasharray="4 4"
              />

              {/* 左上・右上の現在状態ラベル（円内の矢印と非干渉） */}
              <g pointerEvents="none">
                <text
                  x={12}
                  y={21}
                  textAnchor="start"
                  fontSize={11}
                  fontWeight={700}
                  fill="var(--text-sub)"
                  className="p3-svg-math"
                >
                  ord(β) = {selectedEl.order}
                </text>
                <text
                  x={circleGeom.W - 12}
                  y={21}
                  textAnchor="end"
                  fontSize={10.8}
                  fontWeight={600}
                  fill="var(--text-sub)"
                >
                  k = {safeK}：β{toSuperscript(safeK)} = {currentPower.el.compactLabel}
                </text>
              </g>

              {/* べき列の有向矢印 */}
              {edges.map((edge) => {
                const p1 = circleGeom.nodes[edge.fromIdx];
                const p2 = circleGeom.nodes[edge.toIdx];
                const strokeColor = edge.isLatest
                  ? 'var(--p3-rose)'
                  : edge.isRepeat
                    ? 'var(--p3-amber)'
                    : 'var(--p3-primary)';
                const markerEnd = edge.isLatest
                  ? `url(#${arrowActiveId})`
                  : edge.isRepeat
                    ? `url(#${arrowRepeatId})`
                    : `url(#${arrowTrailId})`;
                const strokeWidth = edge.isLatest ? 2.6 : 1.9;
                const dash = edge.isRepeat ? '5 3.5' : undefined;

                // 位数 1 の自己ループ（12時ノードから内側へ張り出すループ）
                if (edge.fromIdx === edge.toIdx) {
                  const sx = p1.x - 10;
                  const sy = p1.y + circleGeom.nodeR - 1;
                  const ex = p1.x + 11;
                  const ey = p1.y + circleGeom.nodeR + 1;
                  const loopDepth = edge.isRepeat ? 62 : 52;
                  const spread = edge.isRepeat ? 34 : 26;
                  const dPath = `M ${sx.toFixed(1)},${sy.toFixed(1)} C ${(p1.x - spread).toFixed(1)},${(p1.y + loopDepth).toFixed(1)} ${(p1.x + spread).toFixed(1)},${(p1.y + loopDepth).toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`;
                  return (
                    <g key={`edge-${edge.stepIndex}`}>
                      <path
                        d={dPath}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth={strokeWidth}
                        strokeDasharray={dash}
                        markerEnd={markerEnd}
                      />
                      {edge.isLatest ? (
                        <text
                          x={p1.x}
                          y={p1.y + loopDepth + 12}
                          textAnchor="middle"
                          fontSize={10.2}
                          fontWeight={700}
                          fill={strokeColor}
                        >
                          自己ループ (1 → 1)
                        </text>
                      ) : null}
                    </g>
                  );
                }

                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;
                const dist = Math.hypot(dx, dy) || 1;
                const ux = dx / dist;
                const uy = dy / dist;
                // 進行方向に対して右手側の単位法線
                const nx = uy;
                const ny = -ux;

                const isOrderTwo = selectedEl.order === 2;
                const bow = isOrderTwo
                  ? edge.isRepeat
                    ? 66
                    : 48
                  : edge.isRepeat
                    ? 22
                    : 0;

                if (bow === 0) {
                  const startX = p1.x + ux * (circleGeom.nodeR + 2);
                  const startY = p1.y + uy * (circleGeom.nodeR + 2);
                  const endX = p2.x - ux * (circleGeom.nodeR + 5.5);
                  const endY = p2.y - uy * (circleGeom.nodeR + 5.5);
                  return (
                    <line
                      key={`edge-${edge.stepIndex}`}
                      x1={startX}
                      y1={startY}
                      x2={endX}
                      y2={endY}
                      stroke={strokeColor}
                      strokeWidth={strokeWidth}
                      strokeDasharray={dash}
                      markerEnd={markerEnd}
                    />
                  );
                }

                const midX = (p1.x + p2.x) * 0.5 + nx * bow;
                const midY = (p1.y + p2.y) * 0.5 + ny * bow;
                const d1Len = Math.hypot(midX - p1.x, midY - p1.y) || 1;
                const d2Len = Math.hypot(p2.x - midX, p2.y - midY) || 1;
                const startX = p1.x + ((midX - p1.x) / d1Len) * (circleGeom.nodeR + 2);
                const startY = p1.y + ((midY - p1.y) / d1Len) * (circleGeom.nodeR + 2);
                const endX = p2.x - ((p2.x - midX) / d2Len) * (circleGeom.nodeR + 5.5);
                const endY = p2.y - ((p2.y - midY) / d2Len) * (circleGeom.nodeR + 5.5);

                return (
                  <path
                    key={`edge-${edge.stepIndex}`}
                    d={`M ${startX.toFixed(1)},${startY.toFixed(1)} Q ${midX.toFixed(1)},${midY.toFixed(1)} ${endX.toFixed(1)},${endY.toFixed(1)}`}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                    strokeDasharray={dash}
                    markerEnd={markerEnd}
                  />
                );
              })}

              {/* 円周上の非零全元ノード */}
              {circleGeom.nodes.map((node) => {
                const { el, x, y, lx, ly, anchor } = node;
                const isSelectedBeta = el.expIdx === selectedEl.expIdx;
                const isCurrentPos = el.expIdx === currentPower.expIdx;
                const isVisited = visitedSet.has(el.expIdx);
                const matchesFilter = orderFilter === null || el.order === orderFilter;
                const dimmed = !matchesFilter && !isSelectedBeta && !isCurrentPos;

                const innerLabel = isPrimeField
                  ? el.compactLabel
                  : el.expIdx === 0
                    ? '1'
                    : el.expIdx === 1
                      ? 'α'
                      : `α${toSuperscript(el.expIdx)}`;
                const outerLabel = isPrimeField
                  ? el.expIdx === 0
                    ? 'α⁰ = 1'
                    : `α${toSuperscript(el.expIdx)}`
                  : el.compactLabel;

                const nodeFill = isSelectedBeta
                  ? 'var(--p3-secondary)'
                  : isVisited
                    ? 'var(--p3-primary-soft)'
                    : 'var(--bg-main)';
                const nodeStroke = isSelectedBeta
                  ? 'var(--p3-secondary)'
                  : matchesFilter && orderFilter !== null
                    ? 'var(--p3-amber)'
                    : isVisited
                      ? 'var(--p3-primary)'
                      : 'var(--border)';
                const innerTextColor = isSelectedBeta ? 'var(--bg-main)' : 'var(--text-main)';

                return (
                  <g
                    key={`node-${el.expIdx}`}
                    className="ff-svg-interactive"
                    role="button"
                    tabIndex={0}
                    aria-label={`元 ${el.compactLabel}（αの${el.expIdx}乗、位数 ${el.order}${el.isPrimitive ? '、原始元' : ''}）を選択`}
                    aria-pressed={isSelectedBeta}
                    opacity={dimmed ? 0.34 : 1}
                    onClick={() => selectElementByExpIdx(el.expIdx)}
                    onKeyDown={(e) => handleSvgButtonKeyDown(e, () => selectElementByExpIdx(el.expIdx))}
                  >
                    {/* キーボードフォーカスリング */}
                    <circle
                      className="ff-svg-focus-ring"
                      cx={x}
                      cy={y}
                      r={circleGeom.nodeR + 6.5}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth={2}
                    />
                    {/* 現在位置 β^k の外リング */}
                    {isCurrentPos ? (
                      <circle
                        cx={x}
                        cy={y}
                        r={circleGeom.nodeR + 4}
                        fill="none"
                        stroke="var(--p3-rose)"
                        strokeWidth={2.2}
                      />
                    ) : null}
                    <circle
                      cx={x}
                      cy={y}
                      r={circleGeom.nodeR}
                      fill={nodeFill}
                      stroke={nodeStroke}
                      strokeWidth={isSelectedBeta || (matchesFilter && orderFilter !== null) ? 2.2 : 1.5}
                    />
                    <text
                      x={x}
                      y={y + 4}
                      textAnchor="middle"
                      fontSize={11.5}
                      fontWeight={700}
                      fill={innerTextColor}
                      className="p3-svg-math"
                    >
                      {innerLabel}
                    </text>
                    <text
                      x={lx}
                      y={ly}
                      textAnchor={anchor}
                      fontSize={11}
                      fontWeight={isSelectedBeta || isCurrentPos ? 700 : 600}
                      fill={isSelectedBeta ? 'var(--p3-secondary)' : 'var(--text-main)'}
                      className="p3-svg-math"
                    >
                      {outerLabel}
                    </text>
                  </g>
                );
              })}

              {/* 0 は乗法群外の明示バッジ（左下隅・頂点ラベルと非干渉） */}
              <g pointerEvents="none">
                <rect
                  x={10}
                  y={circleGeom.H - 30}
                  width={156}
                  height={22}
                  rx={5}
                  fill="var(--bg-main)"
                  stroke="var(--border)"
                  strokeDasharray="3 2"
                  strokeWidth={1}
                />
                <text
                  x={88}
                  y={circleGeom.H - 15}
                  textAnchor="middle"
                  fontSize={10.2}
                  fontWeight={600}
                  fill="var(--text-sub)"
                >
                  0 ∉ F{toSuperscript(fieldSpec.q)}×（乗法群外）
                </text>
              </g>
            </svg>
          </div>
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={
            <>
              各位数の実個数と <MathInline tex="\varphi(d)" />
            </>
          }
          note={`Σ φ(d) = ${data.groupOrder}（棒クリックで絞込）`}
          legend={barLegend}
        >
          <div className="p3-svg-wrap">
            <svg
              className="p3-svg"
              viewBox={`0 0 ${barGeom.W} ${barGeom.H}`}
              role="img"
              aria-label={`${fieldSpec.id} の乗法群における各位数の実個数とオイラー関数 φ(d) の比較棒グラフ`}
            >
              {/* 背景 */}
              <rect
                x={barGeom.padL}
                y={barGeom.padT}
                width={barGeom.plotW}
                height={barGeom.plotH}
                fill="var(--bg-sub)"
              />

              {/* 横グリッドと Y 目盛（整数） */}
              {barGeom.yTicks.map((yv) => {
                const py = barGeom.mapY(yv);
                const isZero = yv === 0;
                return (
                  <g key={`yt-${yv}`}>
                    <line
                      x1={barGeom.padL}
                      y1={py}
                      x2={barGeom.padL + barGeom.plotW}
                      y2={py}
                      stroke={isZero ? 'var(--p3-axis)' : 'var(--p3-grid)'}
                      strokeWidth={isZero ? 1.3 : 1}
                    />
                    <text
                      x={barGeom.padL - 7}
                      y={py + 4}
                      textAnchor="end"
                      fontSize={10.8}
                      fill="var(--text-sub)"
                    >
                      {yv}
                    </text>
                  </g>
                );
              })}

              {/* 棒グループ（約数 d ごと） */}
              {data.orderStats.map((st, idx) => {
                const count = data.orderStats.length;
                const slotW = barGeom.plotW / count;
                const slotLeft = barGeom.padL + idx * slotW;
                const center = slotLeft + slotW * 0.5;
                const barW = Math.min(22, Math.max(12, slotW * 0.28));
                const gap = 4;

                const actX = center - barW - gap * 0.5;
                const phiX = center + gap * 0.5;
                const zeroY = barGeom.mapY(0);
                const actY = barGeom.mapY(st.actualCount);
                const phiY = barGeom.mapY(st.phiCount);

                const isCurrentOrder = st.d === selectedEl.order;
                const isFilteredOrder = orderFilter === st.d;
                const nextFilter = orderFilter === st.d ? null : st.d;

                return (
                  <g
                    key={`ord-${st.d}`}
                    className="ff-svg-interactive"
                    role="button"
                    tabIndex={0}
                    aria-label={`位数 d = ${st.d}：実個数 ${st.actualCount}、φ(${st.d}) = ${st.phiCount}。クリックで絞り込み切替`}
                    aria-pressed={isFilteredOrder}
                    onClick={() => handleOrderFilter(nextFilter)}
                    onKeyDown={(e) => handleSvgButtonKeyDown(e, () => handleOrderFilter(nextFilter))}
                  >
                    {/* 現在の ord(β) ハイライト帯 */}
                    {isCurrentOrder ? (
                      <rect
                        x={slotLeft + 4}
                        y={barGeom.padT + 2}
                        width={Math.max(0, slotW - 8)}
                        height={barGeom.plotH - 4}
                        rx={4}
                        fill="var(--p3-secondary-soft)"
                        stroke="var(--p3-secondary)"
                        strokeWidth={1.1}
                        strokeDasharray="3 2"
                      />
                    ) : null}

                    {/* フォーカス枠 */}
                    <rect
                      className="ff-svg-focus-ring"
                      x={slotLeft + 2}
                      y={barGeom.padT + 1}
                      width={Math.max(0, slotW - 4)}
                      height={barGeom.plotH + 22}
                      rx={4}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth={2}
                    />

                    {/* 実個数の棒 */}
                    <rect
                      x={actX}
                      y={actY}
                      width={barW}
                      height={Math.max(1, zeroY - actY)}
                      rx={2}
                      fill={isCurrentOrder ? 'var(--p3-secondary)' : 'var(--p3-primary)'}
                      opacity={orderFilter !== null && !isFilteredOrder ? 0.35 : 0.92}
                    />
                    <text
                      x={actX + barW * 0.5}
                      y={actY - 5}
                      textAnchor="middle"
                      fontSize={10.8}
                      fontWeight={700}
                      fill={isCurrentOrder ? 'var(--p3-secondary)' : 'var(--p3-primary)'}
                    >
                      {st.actualCount}
                    </text>

                    {/* φ(d) の棒 */}
                    <rect
                      x={phiX}
                      y={phiY}
                      width={barW}
                      height={Math.max(1, zeroY - phiY)}
                      rx={2}
                      fill="var(--p3-amber-soft)"
                      stroke="var(--p3-amber)"
                      strokeWidth={1.4}
                      strokeDasharray="3 2"
                      opacity={orderFilter !== null && !isFilteredOrder ? 0.35 : 0.95}
                    />
                    <text
                      x={phiX + barW * 0.5}
                      y={phiY - 5}
                      textAnchor="middle"
                      fontSize={10.8}
                      fontWeight={700}
                      fill="var(--p3-amber)"
                    >
                      {st.phiCount}
                    </text>

                    {/* X 軸ラベル */}
                    <text
                      x={center}
                      y={barGeom.padT + barGeom.plotH + 19}
                      textAnchor="middle"
                      fontSize={11.2}
                      fontWeight={isCurrentOrder || isFilteredOrder ? 700 : 600}
                      fill={isCurrentOrder ? 'var(--p3-secondary)' : 'var(--text-main)'}
                    >
                      d={st.d}
                    </text>
                  </g>
                );
              })}

              {/* 外枠 */}
              <rect
                x={barGeom.padL}
                y={barGeom.padT}
                width={barGeom.plotW}
                height={barGeom.plotH}
                fill="none"
                stroke="var(--border)"
                strokeWidth={1}
              />

              {/* 軸タイトル */}
              <text
                x={barGeom.padL + 4}
                y={barGeom.padT - 10}
                textAnchor="start"
                fontSize={11}
                fill="var(--text-sub)"
              >
                元の個数
              </text>
              <text
                x={barGeom.padL + barGeom.plotW * 0.5}
                y={barGeom.H - 8}
                textAnchor="middle"
                fontSize={11.2}
                fill="var(--text-sub)"
                className="p3-svg-math"
              >
                位数 d（{data.groupOrder} の正の約数）
              </text>
            </svg>
          </div>
        </PartThreePlotCard>
      </div>

      {/* 下段：上段と同じ 1.15 : 0.85（実幅 720px 未満で同時 1 列） */}
      <div className="ff-grid is-bottom is-ratio-115-85">
        {/* 下段左：操作コントロール */}
        <div className="p3-card">
          <h5 className="p3-card-title">操作：元 <MathInline tex="\beta" />・位数絞込・べき乗ステップ <MathInline tex="k" /></h5>

          <div className="p3-control-block">
            <label htmlFor={selectBetaId} className="p3-control-label">
              <span>
                元 <MathInline tex="\beta \in \mathbb{F}_q^{\times}" /> を選ぶ
              </span>
              <span className="p3-mono">
                <MathInline tex={`\\beta = ${selectedEl.texLabel}`} />
              </span>
            </label>
            <select
              id={selectBetaId}
              className="ff-select"
              value={String(selectedEl.expIdx)}
              onChange={(e) => handleSelectDropdown(e.target.value)}
            >
              {betaSelectOptions.map((el) => (
                <option key={el.expIdx} value={String(el.expIdx)}>
                  β = {el.compactLabel}（α^{el.expIdx}、位数 {el.order}{el.isPrimitive ? '・原始元' : ''}）
                </option>
              ))}
            </select>
          </div>

          {fieldSpec.id === 'F9' && f9OmegaIdx >= 0 && f9OnePlusOmegaIdx >= 0 ? (
            <div className="p3-control-block">
              <div className="p3-control-label">
                <span>
                  <MathInline tex="\mathbb{F}_9" /> クイック比較（<MathInline tex="\omega = T" /> 対 <MathInline tex="1+\omega" />）
                </span>
              </div>
              <div className="p3-btn-row" role="group" aria-label="F9のωと1+ωのクイック比較">
                <button
                  type="button"
                  className={`p3-chip-btn${selectedEl.expIdx === f9OmegaIdx ? ' is-active' : ''}`}
                  aria-pressed={selectedEl.expIdx === f9OmegaIdx}
                  onClick={() => {
                    setOrderFilter(null);
                    selectElementByExpIdx(f9OmegaIdx);
                  }}
                >
                  ω = T（位数 4）
                </button>
                <button
                  type="button"
                  className={`p3-chip-btn${selectedEl.expIdx === f9OnePlusOmegaIdx ? ' is-active' : ''}`}
                  aria-pressed={selectedEl.expIdx === f9OnePlusOmegaIdx}
                  onClick={() => {
                    setOrderFilter(null);
                    selectElementByExpIdx(f9OnePlusOmegaIdx);
                  }}
                >
                  1 + ω = 1 + T（位数 8・原始元）
                </button>
              </div>
            </div>
          ) : null}

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>位数による絞り込み</span>
              <span className="p3-mono">
                {orderFilter === null ? `全 ${data.groupOrder} 元` : `d = ${orderFilter}`}
              </span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="位数による絞り込み">
              <button
                type="button"
                className={`p3-chip-btn is-sm${orderFilter === null ? ' is-active' : ''}`}
                aria-pressed={orderFilter === null}
                onClick={() => handleOrderFilter(null)}
              >
                すべて（{data.groupOrder}）
              </button>
              {data.orderStats.map((st) => {
                const active = orderFilter === st.d;
                return (
                  <button
                    key={st.d}
                    type="button"
                    className={`p3-chip-btn is-sm${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => handleOrderFilter(st.d)}
                  >
                    d = {st.d}（{st.actualCount} 個）
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p3-control-block">
            <label htmlFor={sliderKId} className="p3-control-label">
              <span>
                軌跡の長さ <MathInline tex="k" />（<MathInline tex="\beta^0" /> から <MathInline tex="\beta^k" /> まで）
              </span>
              <span className="p3-mono">
                k = {safeK} / {maxK}
              </span>
            </label>
            <input
              id={sliderKId}
              type="range"
              className="p3-slider"
              min={0}
              max={maxK}
              step={1}
              value={safeK}
              onChange={(e) => handleStepSlider(e.target.value)}
            />
            <div className="p3-slider-scale">
              <span>0</span>
              <span>一周期: {selectedEl.order}</span>
              <span>{maxK}</span>
            </div>
            <div className="p3-btn-row">
              <button
                type="button"
                className="p3-chip-btn is-sm"
                disabled={safeK <= 0}
                onClick={() => setStepK(clamp(safeK - 1, 0, maxK))}
              >
                k − 1
              </button>
              <button
                type="button"
                className="p3-chip-btn is-sm"
                disabled={safeK >= maxK}
                onClick={() => setStepK(clamp(safeK + 1, 0, maxK))}
              >
                k + 1
              </button>
              <button
                type="button"
                className={`p3-chip-btn is-sm${safeK === selectedEl.order ? ' is-active' : ''}`}
                onClick={() => setStepK(selectedEl.order)}
              >
                一周期（k = {selectedEl.order}）
              </button>
            </div>
          </div>
        </div>

        {/* 下段右：読み取り・厳密計算結果 */}
        <div className="p3-card">
          <div className="p3-subhead">
            <span>選択元 <MathInline tex="\beta" /> の計算結果</span>
            {selectedEl.isPrimitive ? (
              <span className="p3-kind-tag is-exact">原始元（生成元）</span>
            ) : selectedEl.order === 1 ? (
              <span className="p3-kind-tag is-amber">単位元（位数 1）</span>
            ) : (
              <span className="p3-kind-tag is-approx">非原始元（真の約数）</span>
            )}
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">選択元（多項式・原始元べき）</dt>
              <dd className="p3-readout-val is-secondary">
                <MathInline tex={`\\beta = ${selectedEl.texLabel} = \\alpha^{${selectedEl.expIdx}}`} />
              </dd>
              {fieldSpec.id === 'F9' && (selectedEl.expIdx === f9OmegaIdx || selectedEl.expIdx === f9OnePlusOmegaIdx) ? (
                <dd className="p3-readout-sub">
                  {selectedEl.expIdx === f9OmegaIdx ? (
                    <>
                      <MathInline tex="\omega = T" />（<MathInline tex="\omega^2 = 2 = -1" />、位数 4 の元）
                    </>
                  ) : (
                    <>
                      <MathInline tex="1+\omega = 1+T" />（非零 8 元すべてを生成する原始元）
                    </>
                  )}
                </dd>
              ) : null}
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">位数と原始元判定</dt>
              <dd className={`p3-readout-val ${selectedEl.isPrimitive ? 'is-secondary' : 'is-primary'}`}>
                <MathInline tex={`\\operatorname{ord}(\\beta) = ${selectedEl.order}`} />（<MathInline tex={`q-1=${data.groupOrder}`} />）
              </dd>
              <dd className="p3-readout-sub">
                {selectedEl.isPrimitive
                  ? `ord(β) = q − 1 なので乗法群全体を生成する原始元です。`
                  : `${selectedEl.order} は ${data.groupOrder} の真の約数なので原始元ではありません。`}
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">現在のべき乗 <MathInline tex={`\\beta^{${safeK}}`} /></dt>
              <dd className="p3-readout-val is-rose">
                <MathInline tex={`\\beta^{${safeK}} = ${currentPower.el.texLabel}`} />
              </dd>
              <dd className="p3-readout-sub">
                円周上の位置：<MathInline tex={`\\alpha^{${currentPower.expIdx}}`} />
                {safeK > 0 && safeK === selectedEl.order ? '（ちょうど一周期で 1 に帰還）' : ''}
                {safeK > selectedEl.order ? '（一周期を超えて同じ軌道を再周回中）' : ''}
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                モニック最小多項式（<MathInline tex={`\\mathbb{F}_{${fieldSpec.p}}[X]`} /> 上）
              </dt>
              <dd className="p3-readout-val is-primary">
                <MathInline tex={`m_{\\beta}(X) = ${selectedEl.minPolyTex}`} />
              </dd>
              <dd className="p3-readout-sub">
                次数 <MathInline tex={`\\deg m_{\\beta} = ${polyDeg(selectedEl.minPoly)} \\mid ${fieldSpec.n}`} />
                （<MathInline tex="m_{\beta}(\beta) = 0" />）
              </dd>
            </div>
          </dl>

          <div className="p3-subhead">
            <span>べき乗列（<MathInline tex={`k=0 \\dots ${safeK}`} />）</span>
          </div>
          <div className="ff-power-seq" aria-label="べき乗列の一覧">
            {powerSeq.map((item) => {
              const isCur = item.k === safeK;
              const isCycleEnd = item.k > 0 && item.k === selectedEl.order;
              const cls = `ff-power-chip${isCur ? ' is-current' : isCycleEnd ? ' is-cycle-end' : ''}`;
              return (
                <span key={item.k} className={cls}>
                  β{toSuperscript(item.k)}={item.el.compactLabel}
                </span>
              );
            })}
          </div>

          <div className="p3-insight-box">
            <strong>乗法群の境界：</strong>
            <MathInline tex="0" /> は乗法逆元を持たないため <MathInline tex={`\\mathbb{F}_{${fieldSpec.q}}^{\\times}`} />{' '}
            には含まれません。非零元はちょうど <MathInline tex={`${data.groupOrder}`} /> 個あり、各約数{' '}
            <MathInline tex="d" /> を位数とする元の個数を合計すると{' '}
            <MathInline
              tex={`${data.orderStats.map((s) => `\\varphi(${s.d})`).join('+')} = ${data.orderStats.map((s) => String(s.phiCount)).join('+')} = ${data.groupOrder}`}
            />{' '}
            となります。
          </div>
        </div>
      </div>
    </PartThreeFigure>
  );
}
