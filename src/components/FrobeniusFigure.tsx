import { useId, useMemo, useState, type KeyboardEvent } from 'react';
import { MathInline } from './Math';
import {
  PartThreeFigure,
  PartThreePlotCard,
  clamp,
  toSuperscript,
  type LegendItem,
  type PartThreeColorToken
} from './PartThreePlot';
import './FrobeniusFigure.css';

/* ============================================================================
 * 厳密な有限体算術（すべて F_p[T]/(f(T)) の整数演算で導出）
 * ============================================================================ */

type ModelId = 'F4_F2' | 'F9_F3' | 'F8_F2' | 'F16_F2' | 'F16_F4';

interface FieldModelSpec {
  readonly id: ModelId;
  readonly chipLabel: string;
  readonly shortName: string;
  readonly p: number;
  readonly q: number;
  readonly n: number; // F_q 上の拡大次数 [F_{q^n} : F_q]
  readonly m: number; // 素体 F_p 上の次数 [F_{q^n} : F_p]
  readonly size: number; // q^n = p^m
  readonly modulus: readonly number[]; // 低次から高次（モニック）
  readonly varText: string;
  readonly varTex: string;
  readonly relTex: string;
  readonly primId: number;
  readonly primText: string;
  readonly primTex: string;
  readonly primBaseTex: string;
  readonly defaultElemId: number;
  readonly isF16: boolean;
}

const MODELS: readonly FieldModelSpec[] = [
  {
    id: 'F4_F2',
    chipLabel: 'F₄/F₂ (ω²=ω+1)',
    shortName: 'F₄ / F₂',
    p: 2,
    q: 2,
    n: 2,
    m: 2,
    size: 4,
    modulus: [1, 1, 1],
    varText: 'ω',
    varTex: '\\omega',
    relTex: '\\omega^2 = \\omega + 1',
    primId: 2,
    primText: 'ω',
    primTex: '\\omega',
    primBaseTex: '\\omega',
    defaultElemId: 2,
    isF16: false
  },
  {
    id: 'F9_F3',
    chipLabel: 'F₉/F₃ (j²=−1)',
    shortName: 'F₉ / F₃',
    p: 3,
    q: 3,
    n: 2,
    m: 2,
    size: 9,
    modulus: [1, 0, 1],
    varText: 'j',
    varTex: 'j',
    relTex: 'j^2 = -1',
    primId: 4, // 1 + j
    primText: '(1+j)',
    primTex: '(1+j)',
    primBaseTex: '1 + j',
    defaultElemId: 3, // j
    isF16: false
  },
  {
    id: 'F8_F2',
    chipLabel: 'F₈/F₂ (α³=α+1)',
    shortName: 'F₈ / F₂',
    p: 2,
    q: 2,
    n: 3,
    m: 3,
    size: 8,
    modulus: [1, 1, 0, 1],
    varText: 'α',
    varTex: '\\alpha',
    relTex: '\\alpha^3 = \\alpha + 1',
    primId: 2,
    primText: 'α',
    primTex: '\\alpha',
    primBaseTex: '\\alpha',
    defaultElemId: 2,
    isF16: false
  },
  {
    id: 'F16_F2',
    chipLabel: 'F₁₆/F₂ (β⁴=β+1)',
    shortName: 'F₁₆ / F₂',
    p: 2,
    q: 2,
    n: 4,
    m: 4,
    size: 16,
    modulus: [1, 1, 0, 0, 1],
    varText: 'β',
    varTex: '\\beta',
    relTex: '\\beta^4 = \\beta + 1,\\; \\omega = \\beta^5',
    primId: 2,
    primText: 'β',
    primTex: '\\beta',
    primBaseTex: '\\beta',
    defaultElemId: 2,
    isF16: true
  },
  {
    id: 'F16_F4',
    chipLabel: 'F₁₆/F₄ (β⁴=β+1, ω=β⁵)',
    shortName: 'F₁₆ / F₄',
    p: 2,
    q: 4,
    n: 2,
    m: 4,
    size: 16,
    modulus: [1, 1, 0, 0, 1],
    varText: 'β',
    varTex: '\\beta',
    relTex: '\\beta^4 = \\beta + 1,\\; \\omega = \\beta^5',
    primId: 2,
    primText: 'β',
    primTex: '\\beta',
    primBaseTex: '\\beta',
    defaultElemId: 2,
    isF16: true
  }
];

const DEFAULT_MODEL_ID: ModelId = 'F16_F2';
const DEFAULT_K = 1;

const SUBSCRIPT_MAP: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉'
};

function toSubscript(n: number | string): string {
  return String(n)
    .split('')
    .map((ch) => SUBSCRIPT_MAP[ch] ?? ch)
    .join('');
}

function modP(a: number, p: number): number {
  const r = a % p;
  return r < 0 ? r + p : r;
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

function divisorsOf(n: number): number[] {
  const out: number[] = [];
  for (let d = 1; d <= n; d += 1) {
    if (n % d === 0) out.push(d);
  }
  return out;
}

function idToCoeffs(id: number, p: number, m: number): number[] {
  const out = new Array<number>(m);
  let v = id;
  for (let i = 0; i < m; i += 1) {
    out[i] = v % p;
    v = Math.floor(v / p);
  }
  return out;
}

function coeffsToId(coeffs: readonly number[], p: number): number {
  let id = 0;
  let base = 1;
  for (let i = 0; i < coeffs.length; i += 1) {
    id += modP(coeffs[i], p) * base;
    base *= p;
  }
  return id;
}

function addId(a: number, b: number, spec: FieldModelSpec): number {
  const ca = idToCoeffs(a, spec.p, spec.m);
  const cb = idToCoeffs(b, spec.p, spec.m);
  const out = new Array<number>(spec.m);
  for (let i = 0; i < spec.m; i += 1) {
    out[i] = modP(ca[i] + cb[i], spec.p);
  }
  return coeffsToId(out, spec.p);
}

function subId(a: number, b: number, spec: FieldModelSpec): number {
  const ca = idToCoeffs(a, spec.p, spec.m);
  const cb = idToCoeffs(b, spec.p, spec.m);
  const out = new Array<number>(spec.m);
  for (let i = 0; i < spec.m; i += 1) {
    out[i] = modP(ca[i] - cb[i], spec.p);
  }
  return coeffsToId(out, spec.p);
}

function mulId(a: number, b: number, spec: FieldModelSpec): number {
  if (a === 0 || b === 0) return 0;
  const ca = idToCoeffs(a, spec.p, spec.m);
  const cb = idToCoeffs(b, spec.p, spec.m);
  const prod = new Array<number>(spec.m * 2 - 1).fill(0);
  for (let i = 0; i < spec.m; i += 1) {
    if (ca[i] === 0) continue;
    for (let j = 0; j < spec.m; j += 1) {
      prod[i + j] = modP(prod[i + j] + ca[i] * cb[j], spec.p);
    }
  }
  for (let deg = prod.length - 1; deg >= spec.m; deg -= 1) {
    const lead = prod[deg];
    if (lead === 0) continue;
    const shift = deg - spec.m;
    for (let k = 0; k <= spec.m; k += 1) {
      prod[shift + k] = modP(prod[shift + k] - lead * spec.modulus[k], spec.p);
    }
  }
  return coeffsToId(prod.slice(0, spec.m), spec.p);
}

function powId(a: number, exp: number, spec: FieldModelSpec): number {
  if (exp === 0) return 1;
  if (a === 0) return 0;
  let res = 1;
  let base = a;
  let e = exp;
  while (e > 0) {
    if ((e & 1) === 1) res = mulId(res, base, spec);
    base = mulId(base, base, spec);
    e >>= 1;
  }
  return res;
}

/** 素体 F_p 上の多項式表示（基底表示、高次または定数項から見やすく整形） */
function formatPrimeBasis(
  coeffs: readonly number[],
  varSym: string,
  asTex: boolean,
  compact = false
): string {
  const terms: string[] = [];
  // 定数項から昇順にするか降順にするか：1+j, ω+1 等に揃え、F9 は a + bj、他は降べき（β²+β 等）
  const ascending = varSym === 'j';
  const indices: number[] = [];
  if (ascending) {
    for (let i = 0; i < coeffs.length; i += 1) indices.push(i);
  } else {
    for (let i = coeffs.length - 1; i >= 0; i -= 1) indices.push(i);
  }
  for (const deg of indices) {
    const c = coeffs[deg];
    if (c === 0) continue;
    if (deg === 0) {
      terms.push(String(c));
    } else if (deg === 1) {
      terms.push(c === 1 ? varSym : `${c}${varSym}`);
    } else {
      const pow = asTex ? `${varSym}^{${deg}}` : `${varSym}${toSuperscript(deg)}`;
      terms.push(c === 1 ? pow : `${c}${pow}`);
    }
  }
  if (terms.length === 0) return '0';
  return terms.join(compact ? '+' : ' + ');
}

interface BaseCoeffFormat {
  readonly text: string;
  readonly tex: string;
  readonly isMultiTerm: boolean;
}

function formatBaseCoeff(
  coeffId: number,
  spec: FieldModelSpec,
  omegaId: number | null,
  omegaPlus1Id: number | null
): BaseCoeffFormat {
  if (coeffId === 0) return { text: '0', tex: '0', isMultiTerm: false };
  if (coeffId === 1) return { text: '1', tex: '1', isMultiTerm: false };
  if (spec.q === 4 && omegaId !== null && omegaPlus1Id !== null) {
    if (coeffId === omegaId) return { text: 'ω', tex: '\\omega', isMultiTerm: false };
    if (coeffId === omegaPlus1Id) return { text: 'ω+1', tex: '\\omega + 1', isMultiTerm: true };
  }
  // 素体 F_p の定数（p=3 の 2 など）
  const c0 = coeffId % spec.p;
  return { text: String(c0), tex: String(c0), isMultiTerm: false };
}

/** 拡大体上で展開されたモニック最小多項式（係数配列は低次から高次の要素 ID）を整形 */
function formatMinPoly(
  coeffIds: readonly number[],
  spec: FieldModelSpec,
  omegaId: number | null,
  omegaPlus1Id: number | null
): { tex: string; factorTex: string; text: string; termTexs: string[] } {
  const texTerms: string[] = [];
  const textTerms: string[] = [];
  for (let deg = coeffIds.length - 1; deg >= 0; deg -= 1) {
    const cid = coeffIds[deg];
    if (cid === 0) continue;
    const cf = formatBaseCoeff(cid, spec, omegaId, omegaPlus1Id);
    if (deg === 0) {
      if (cf.isMultiTerm && texTerms.length > 0) {
        texTerms.push(`(${cf.tex})`);
        textTerms.push(`(${cf.text})`);
      } else {
        texTerms.push(cf.tex);
        textTerms.push(cf.text);
      }
    } else if (deg === 1) {
      if (cid === 1) {
        texTerms.push('X');
        textTerms.push('X');
      } else if (cf.isMultiTerm) {
        texTerms.push(`(${cf.tex})X`);
        textTerms.push(`(${cf.text})X`);
      } else {
        texTerms.push(`${cf.tex} X`);
        textTerms.push(`${cf.text}X`);
      }
    } else {
      const xPowTex = `X^{${deg}}`;
      const xPowText = `X${toSuperscript(deg)}`;
      if (cid === 1) {
        texTerms.push(xPowTex);
        textTerms.push(xPowText);
      } else if (cf.isMultiTerm) {
        texTerms.push(`(${cf.tex})${xPowTex}`);
        textTerms.push(`(${cf.text})${xPowText}`);
      } else {
        texTerms.push(`${cf.tex} ${xPowTex}`);
        textTerms.push(`${cf.text}${xPowText}`);
      }
    }
  }
  const tex = texTerms.length === 0 ? '0' : texTerms.join(' + ');
  const text = textTerms.length === 0 ? '0' : textTerms.join(' + ');
  const factorTex = texTerms.length >= 2 ? `(${tex})` : tex;
  const termTexs = texTerms.length === 0 ? ['0'] : texTerms;
  return { tex, factorTex, text, termTexs };
}

interface FieldElementInfo {
  readonly id: number;
  readonly frobId: number;
  readonly powerExp: number | null; // 0 は null（乗法群外）
  readonly nodeLabel: string;
  readonly shortTex: string;
  readonly primeBasisTex: string;
  readonly primeBasisText: string;
  readonly f4BasisTex: string | null; // F16/F4 用の F4-基底表示 c0 + c1*β
  readonly f4AliasTex: string | null; // F16 の ω = β⁵, ω+1 = β¹⁰ 注記
  readonly powerTex: string | null;
  readonly powerText: string | null;
  readonly orbitIndex: number;
}

interface OrbitInfo {
  readonly index: number;
  readonly ids: readonly number[];
  readonly length: number; // d | n
  readonly minPolyCoeffs: readonly number[];
  readonly minPolyTex: string;
  readonly minPolyFactorTex: string;
  readonly minPolyText: string;
  readonly minPolyTermTexs: readonly string[];
  readonly rootProductTex: string;
  readonly rootFactorTexs: readonly string[];
}

interface DegreeStat {
  readonly d: number;
  readonly orbitCount: number; // I_q(d)
  readonly elemCount: number; // d * I_q(d)
  readonly color: PartThreeColorToken;
}

interface FrobeniusModelData {
  readonly spec: FieldModelSpec;
  readonly elements: readonly FieldElementInfo[];
  readonly orbits: readonly OrbitInfo[];
  readonly divisors: readonly number[];
  readonly degreeStats: readonly DegreeStat[];
  readonly totalElemsFromSum: number;
  readonly sigmaNIsIdentity: boolean;
}

function colorForDegree(d: number, n: number): PartThreeColorToken {
  if (d === 1) return 'amber';
  if (d === n) return 'primary';
  return 'violet';
}

function buildFrobeniusModelData(spec: FieldModelSpec): FrobeniusModelData {
  const omegaId = spec.isF16 ? powId(2, 5, spec) : null; // β⁵ を整数演算で導出
  const omegaPlus1Id = omegaId !== null ? addId(omegaId, 1, spec) : null;

  // 原始元のべき指数テーブルを厳密計算
  const powerExpById = new Map<number, number>();
  let pCur = 1;
  for (let e = 0; e < spec.size - 1; e += 1) {
    powerExpById.set(pCur, e);
    pCur = mulId(pCur, spec.primId, spec);
  }

  // 各元のフロベニウス像 σ(x) = x^q を計算
  const frobMap = new Array<number>(spec.size);
  for (let id = 0; id < spec.size; id += 1) {
    frobMap[id] = id === 0 ? 0 : powId(id, spec.q, spec);
  }

  // σ^n = id の厳密検証
  let sigmaNIsIdentity = true;
  for (let id = 0; id < spec.size; id += 1) {
    let x = id;
    for (let step = 0; step < spec.n; step += 1) {
      x = frobMap[x];
    }
    if (x !== id) {
      sigmaNIsIdentity = false;
      break;
    }
  }

  // F16/F4 用の F4-基底 {1, β} 展開を厳密探索で導出
  const f4BasisMap = new Map<number, string>();
  if (spec.q === 4 && omegaId !== null && omegaPlus1Id !== null) {
    const f4Elems = [0, 1, omegaId, omegaPlus1Id];
    for (const c0 of f4Elems) {
      for (const c1 of f4Elems) {
        const val = addId(c0, mulId(c1, 2, spec), spec);
        const f0 = formatBaseCoeff(c0, spec, omegaId, omegaPlus1Id);
        const f1 = formatBaseCoeff(c1, spec, omegaId, omegaPlus1Id);
        let tex: string;
        if (c1 === 0) {
          tex = f0.tex;
        } else {
          const betaTerm =
            c1 === 1 ? '\\beta' : f1.isMultiTerm ? `(${f1.tex})\\beta` : `${f1.tex}\\beta`;
          if (c0 === 0) {
            tex = betaTerm;
          } else {
            tex = `${f0.tex} + ${betaTerm}`;
          }
        }
        f4BasisMap.set(val, tex);
      }
    }
  }

  // まず要素の基本ラベルを構築
  const rawElems = new Array<{
    id: number;
    frobId: number;
    powerExp: number | null;
    nodeLabel: string;
    shortTex: string;
    primeBasisTex: string;
    primeBasisText: string;
    f4BasisTex: string | null;
    f4AliasTex: string | null;
    powerTex: string | null;
    powerText: string | null;
  }>(spec.size);

  for (let id = 0; id < spec.size; id += 1) {
    const coeffs = idToCoeffs(id, spec.p, spec.m);
    const powerExp = powerExpById.get(id) ?? null;
    const primeBasisTex = formatPrimeBasis(coeffs, spec.varTex, true, false);
    const primeBasisText = formatPrimeBasis(coeffs, spec.varText, false, true);

    const isOmega = omegaId !== null && id === omegaId;
    const isOmegaPlus1 = omegaPlus1Id !== null && id === omegaPlus1Id;

    let nodeLabel: string;
    let shortTex: string;
    if (id === 0) {
      nodeLabel = '0';
      shortTex = '0';
    } else if (id === 1) {
      nodeLabel = '1';
      shortTex = '1';
    } else if (spec.id === 'F4_F2' || spec.id === 'F9_F3') {
      nodeLabel = primeBasisText;
      shortTex = primeBasisTex;
    } else if (isOmega) {
      nodeLabel = 'ω';
      shortTex = '\\omega';
    } else if (isOmegaPlus1) {
      nodeLabel = 'ω+1';
      shortTex = '\\omega + 1';
    } else if (powerExp !== null) {
      nodeLabel = powerExp === 1 ? spec.varText : `${spec.varText}${toSuperscript(powerExp)}`;
      shortTex = powerExp === 1 ? spec.varTex : `${spec.varTex}^{${powerExp}}`;
    } else {
      nodeLabel = primeBasisText;
      shortTex = primeBasisTex;
    }

    let powerTex: string | null = null;
    let powerText: string | null = null;
    if (powerExp !== null) {
      powerTex = `${spec.primTex}^{${powerExp}}`;
      powerText = `${spec.primText}${toSuperscript(powerExp)}`;
    }

    const f4AliasTex = isOmega ? '\\omega' : isOmegaPlus1 ? '\\omega + 1' : null;
    const f4BasisTex = spec.q === 4 ? (f4BasisMap.get(id) ?? null) : null;

    rawElems[id] = {
      id,
      frobId: frobMap[id],
      powerExp,
      nodeLabel,
      shortTex,
      primeBasisTex,
      primeBasisText,
      f4BasisTex,
      f4AliasTex,
      powerTex,
      powerText
    };
  }

  // 全軌道の分解（重複除去）
  const visited = new Set<number>();
  const rawOrbits: number[][] = [];
  for (let id = 0; id < spec.size; id += 1) {
    if (visited.has(id)) continue;
    const cycle: number[] = [];
    let cur = id;
    while (!visited.has(cur)) {
      visited.add(cur);
      cycle.push(cur);
      cur = frobMap[cur];
    }
    rawOrbits.push(cycle);
  }

  // 各軌道内の先頭を代表元（最小べきまたは最小ID）に正規化
  const rankInOrbit = (id: number): number => {
    if (id === 0) return -3;
    if (id === 1) return -2;
    if (spec.id === 'F9_F3') return id;
    if (omegaId !== null && id === omegaId) return -1;
    if (omegaPlus1Id !== null && id === omegaPlus1Id) return 0;
    return rawElems[id].powerExp ?? id + 100;
  };

  const normalizedOrbits = rawOrbits.map((cycle) => {
    let bestIdx = 0;
    let bestRank = rankInOrbit(cycle[0]);
    for (let i = 1; i < cycle.length; i += 1) {
      const r = rankInOrbit(cycle[i]);
      if (r < bestRank) {
        bestRank = r;
        bestIdx = i;
      }
    }
    return [...cycle.slice(bestIdx), ...cycle.slice(0, bestIdx)];
  });

  // 軌道一覧を長さ d 昇順 → 代表元ランク昇順に整列
  normalizedOrbits.sort((a, b) => {
    if (a.length !== b.length) return a.length - b.length;
    return rankInOrbit(a[0]) - rankInOrbit(b[0]);
  });

  // 拡大体上で ∏_{γ ∈ orbit} (X - γ) を厳密展開して最小多項式を導出
  const orbitIndexByElem = new Array<number>(spec.size).fill(0);
  const orbits: OrbitInfo[] = normalizedOrbits.map((ids, oIdx) => {
    for (const id of ids) {
      orbitIndexByElem[id] = oIdx;
    }

    let poly: number[] = [1];
    for (const rootId of ids) {
      const next = new Array<number>(poly.length + 1).fill(0);
      for (let i = 0; i < poly.length; i += 1) {
        next[i + 1] = addId(next[i + 1], poly[i], spec);
        const prod = mulId(rootId, poly[i], spec);
        next[i] = subId(next[i], prod, spec);
      }
      poly = next;
    }

    const fmt = formatMinPoly(poly, spec, omegaId, omegaPlus1Id);
    const rootFactors = ids.map((rid) => {
      if (rid === 0) return 'X';
      const el = rawElems[rid];
      const needsParen = el.shortTex.includes('+');
      const rTex = needsParen ? `(${el.shortTex})` : el.shortTex;
      return `(X - ${rTex})`;
    });

    return {
      index: oIdx,
      ids,
      length: ids.length,
      minPolyCoeffs: poly,
      minPolyTex: fmt.tex,
      minPolyFactorTex: fmt.factorTex,
      minPolyText: fmt.text,
      minPolyTermTexs: fmt.termTexs,
      rootProductTex: rootFactors.join(''),
      rootFactorTexs: rootFactors
    };
  });

  const elements: FieldElementInfo[] = rawElems.map((el) => ({
    ...el,
    orbitIndex: orbitIndexByElem[el.id]
  }));

  const divisors = divisorsOf(spec.n);
  const degreeStats: DegreeStat[] = divisors.map((d) => {
    const orbitCount = orbits.filter((o) => o.length === d).length;
    return {
      d,
      orbitCount,
      elemCount: d * orbitCount,
      color: colorForDegree(d, spec.n)
    };
  });

  const totalElemsFromSum = degreeStats.reduce((acc, st) => acc + st.elemCount, 0);

  return {
    spec,
    elements,
    orbits,
    divisors,
    degreeStats,
    totalElemsFromSum,
    sigmaNIsIdentity
  };
}

/* ============================================================================
 * 左 SVG：フロベニウス各軌道の有向グラフ配置（モデル別に文字被りゼロ設計）
 * ============================================================================ */

interface NodePos {
  readonly id: number;
  readonly x: number;
  readonly y: number;
  readonly r: number;
}

interface ZoneBox {
  readonly id: string;
  readonly label: string;
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

interface FixFrame {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

interface OrbitGraphLayout {
  readonly W: number;
  readonly H: number;
  readonly nodeMap: ReadonlyMap<number, NodePos>;
  readonly zones: readonly ZoneBox[];
  readonly fixFrame: FixFrame;
  readonly twoCycleVertical: boolean;
}

function buildOrbitGraphLayout(data: FrobeniusModelData, g: number): OrbitGraphLayout {
  const W = 440;
  const H = 376;
  const nodeMap = new Map<number, NodePos>();
  const zones: ZoneBox[] = [];
  let fixFrame: FixFrame = { x: 16, y: 38, w: 408, h: 124 };
  let twoCycleVertical = false;

  const byLen = (len: number) => data.orbits.filter((o) => o.length === len);

  if (data.spec.id === 'F4_F2') {
    const o1 = byLen(1);
    const o2 = byLen(2);
    zones.push(
      { id: 'z1', label: '長さ d=1（基礎体 F₂ の固定点）', x: 20, y: 42, w: 400, h: 120 },
      { id: 'z2', label: '長さ d=2（軌道 1 本）', x: 20, y: 182, w: 400, h: 170 }
    );
    const x1 = [150, 290];
    o1.forEach((o, i) => nodeMap.set(o.ids[0], { id: o.ids[0], x: x1[i], y: 116, r: 20 }));
    if (o2[0]) {
      nodeMap.set(o2[0].ids[0], { id: o2[0].ids[0], x: 150, y: 274, r: 22 });
      nodeMap.set(o2[0].ids[1], { id: o2[0].ids[1], x: 290, y: 274, r: 22 });
    }
    fixFrame = g === 1 ? { x: 16, y: 38, w: 408, h: 128 } : { x: 16, y: 38, w: 408, h: 318 };
  } else if (data.spec.id === 'F9_F3') {
    twoCycleVertical = true;
    const o1 = byLen(1);
    const o2 = byLen(2);
    zones.push(
      { id: 'z1', label: '長さ d=1（基礎体 F₃ の固定点）', x: 20, y: 42, w: 400, h: 120 },
      { id: 'z2', label: '長さ d=2（軌道 3 本）', x: 20, y: 180, w: 400, h: 178 }
    );
    const x1 = [100, 220, 340];
    o1.forEach((o, i) => nodeMap.set(o.ids[0], { id: o.ids[0], x: x1[i], y: 116, r: 19 }));
    const cols = [88, 220, 352];
    o2.forEach((o, i) => {
      const cx = cols[i];
      nodeMap.set(o.ids[0], { id: o.ids[0], x: cx, y: 234, r: 19 });
      nodeMap.set(o.ids[1], { id: o.ids[1], x: cx, y: 318, r: 19 });
    });
    fixFrame = g === 1 ? { x: 16, y: 38, w: 408, h: 128 } : { x: 16, y: 38, w: 408, h: 324 };
  } else if (data.spec.id === 'F8_F2') {
    const o1 = byLen(1);
    const o3 = byLen(3);
    zones.push(
      { id: 'z1', label: '長さ d=1（基礎体 F₂ の固定点）', x: 20, y: 42, w: 400, h: 114 },
      { id: 'z3', label: '長さ d=3（軌道 2 本）', x: 20, y: 174, w: 400, h: 184 }
    );
    const x1 = [150, 290];
    o1.forEach((o, i) => nodeMap.set(o.ids[0], { id: o.ids[0], x: x1[i], y: 112, r: 19 }));
    const centers = [122, 318];
    const cy = 284;
    const R = 48;
    const angles = [-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6];
    o3.forEach((o, i) => {
      const cx = centers[i];
      o.ids.forEach((id, j) => {
        const a = angles[j];
        nodeMap.set(id, { id, x: cx + R * Math.cos(a), y: cy + R * Math.sin(a), r: 19 });
      });
    });
    fixFrame = g === 1 ? { x: 16, y: 38, w: 408, h: 122 } : { x: 16, y: 38, w: 408, h: 324 };
  } else if (data.spec.id === 'F16_F2') {
    const o1 = byLen(1);
    const o2 = byLen(2);
    const o4 = byLen(4);
    zones.push(
      { id: 'z1', label: 'd=1（F₂）', x: 20, y: 42, w: 190, h: 114 },
      { id: 'z2', label: 'd=2（F₄ \\ F₂）', x: 222, y: 42, w: 198, h: 114 },
      { id: 'z4', label: '長さ d=4（軌道 3 本：F₁₆ \\ F₄）', x: 20, y: 172, w: 400, h: 186 }
    );
    const x1 = [72, 158];
    o1.forEach((o, i) => nodeMap.set(o.ids[0], { id: o.ids[0], x: x1[i], y: 112, r: 17.5 }));
    if (o2[0]) {
      nodeMap.set(o2[0].ids[0], { id: o2[0].ids[0], x: 274, y: 108, r: 17.5 });
      nodeMap.set(o2[0].ids[1], { id: o2[0].ids[1], x: 368, y: 108, r: 17.5 });
    }
    const cols = [88, 220, 352];
    const cy = 276;
    const dx = 34;
    const dy = 34;
    const offsets: readonly (readonly [number, number])[] = [
      [-dx, -dy],
      [dx, -dy],
      [dx, dy],
      [-dx, dy]
    ];
    o4.forEach((o, i) => {
      const cx = cols[i];
      o.ids.forEach((id, j) => {
        const [ox, oy] = offsets[j];
        nodeMap.set(id, { id, x: cx + ox, y: cy + oy, r: 16.5 });
      });
    });
    if (g === 1) {
      fixFrame = { x: 16, y: 38, w: 198, h: 122 };
    } else if (g === 2) {
      fixFrame = { x: 16, y: 38, w: 408, h: 122 };
    } else {
      fixFrame = { x: 16, y: 38, w: 408, h: 324 };
    }
  } else {
    // F16_F4
    const o1 = byLen(1);
    const o2 = byLen(2);
    zones.push(
      { id: 'z1', label: '長さ d=1（基礎体 F₄ の固定点 4 元）', x: 20, y: 42, w: 400, h: 108 },
      { id: 'z2', label: '長さ d=2（軌道 6 本：F₁₆ \\ F₄）', x: 20, y: 164, w: 400, h: 194 }
    );
    const x1 = [72, 170, 268, 366];
    o1.forEach((o, i) => nodeMap.set(o.ids[0], { id: o.ids[0], x: x1[i], y: 108, r: 17.5 }));
    const cols = [88, 220, 352];
    const rows = [224, 314];
    o2.forEach((o, i) => {
      const cx = cols[i % 3];
      const cy = rows[Math.floor(i / 3)];
      nodeMap.set(o.ids[0], { id: o.ids[0], x: cx - 33, y: cy, r: 16.5 });
      nodeMap.set(o.ids[1], { id: o.ids[1], x: cx + 33, y: cy, r: 16.5 });
    });
    fixFrame = g === 1 ? { x: 16, y: 38, w: 408, h: 116 } : { x: 16, y: 38, w: 408, h: 324 };
  }

  return { W, H, nodeMap, zones, fixFrame, twoCycleVertical };
}

function handleSvgKeyDown(e: KeyboardEvent<SVGGElement>, onActivate: () => void) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onActivate();
  }
}

const DEGREE_COLOR_VAR: Record<PartThreeColorToken, string> = {
  primary: 'var(--p3-primary)',
  secondary: 'var(--p3-secondary)',
  rose: 'var(--p3-rose)',
  amber: 'var(--p3-amber)',
  violet: 'var(--p3-violet)',
  warn: 'var(--p3-warn)',
  muted: 'var(--p3-muted)'
};

const DEGREE_SOFT_VAR: Record<PartThreeColorToken, string> = {
  primary: 'var(--p3-primary-soft)',
  secondary: 'var(--p3-secondary-soft)',
  rose: 'var(--p3-rose-soft)',
  amber: 'var(--p3-amber-soft)',
  violet: 'var(--p3-violet-soft)',
  warn: 'var(--p3-rose-soft)',
  muted: 'var(--p3-muted-soft)'
};

/* ============================================================================
 * 対話型図解 29.1：フロベニウス軌道・固定体・最小多項式（fig-29-01）
 * ============================================================================ */

export function FrobeniusFigure() {
  const uid = useId();
  const [modelId, setModelId] = useState<ModelId>(DEFAULT_MODEL_ID);
  const [selectedElemId, setSelectedElemId] = useState<number>(2); // 既定 F16/F2 の β
  const [stepK, setStepK] = useState<number>(DEFAULT_K);

  const spec = useMemo(
    () => MODELS.find((m) => m.id === modelId) ?? MODELS[0],
    [modelId]
  );

  const data = useMemo(() => buildFrobeniusModelData(spec), [spec]);

  const safeElemId = useMemo(() => {
    if (Number.isInteger(selectedElemId) && selectedElemId >= 0 && selectedElemId < spec.size) {
      return selectedElemId;
    }
    return spec.defaultElemId;
  }, [selectedElemId, spec.size, spec.defaultElemId]);

  const safeK = clamp(Math.round(Number.isFinite(stepK) ? stepK : 1), 1, spec.n);
  const g = gcdInt(safeK, spec.n);

  // σ^k の固定点を実際に k 回合成して厳密に抽出
  const fixedSet = useMemo(() => {
    const out = new Set<number>();
    for (const el of data.elements) {
      let cur = el.id;
      for (let step = 0; step < safeK; step += 1) {
        cur = data.elements[cur].frobId;
      }
      if (cur === el.id) out.add(el.id);
    }
    return out;
  }, [data.elements, safeK]);

  const selectedEl = data.elements[safeElemId];
  const selectedOrbit = data.orbits[selectedEl.orbitIndex];
  const nextEl = data.elements[selectedEl.frobId];
  const fixedOrder = fixedSet.size; // 厳密一致：q^gcd(k, n)
  const genSubfieldOrder = Math.pow(spec.q, selectedOrbit.length);

  // 選択中の元を起点にした軌道列（1周）
  const orderedOrbitElems = useMemo(() => {
    const pos = selectedOrbit.ids.indexOf(selectedEl.id);
    const start = pos >= 0 ? pos : 0;
    const seq: FieldElementInfo[] = [];
    for (let i = 0; i < selectedOrbit.length; i += 1) {
      const id = selectedOrbit.ids[(start + i) % selectedOrbit.length];
      seq.push(data.elements[id]);
    }
    return seq;
  }, [selectedOrbit, selectedEl.id, data.elements]);

  const graphLayout = useMemo(() => buildOrbitGraphLayout(data, g), [data, g]);

  const handleModelChange = (nextId: ModelId) => {
    const nextSpec = MODELS.find((m) => m.id === nextId);
    if (!nextSpec) return;
    const keepElemInF16 = spec.isF16 && nextSpec.isF16;
    setModelId(nextId);
    if (!keepElemInF16) {
      setSelectedElemId(nextSpec.defaultElemId);
    }
    setStepK(1);
  };

  const handleSelectElem = (rawId: number) => {
    if (!Number.isInteger(rawId)) return;
    setSelectedElemId(clamp(rawId, 0, spec.size - 1));
  };

  const handleSelectDropdown = (rawVal: string) => {
    const parsed = Number(rawVal);
    if (!Number.isInteger(parsed)) return;
    handleSelectElem(parsed);
  };

  const handleStepSlider = (rawVal: string) => {
    const parsed = Number(rawVal);
    if (!Number.isFinite(parsed)) return;
    setStepK(clamp(Math.round(parsed), 1, spec.n));
  };

  const handleStepForward = () => {
    setSelectedElemId(selectedEl.frobId);
  };

  const handleReset = () => {
    const defSpec = MODELS.find((m) => m.id === DEFAULT_MODEL_ID) ?? MODELS[0];
    setModelId(DEFAULT_MODEL_ID);
    setSelectedElemId(defSpec.defaultElemId);
    setStepK(DEFAULT_K);
  };

  const arrMutedId = `${uid}-arr-muted`;
  const arrOrbitId = `${uid}-arr-orbit`;
  const arrNextId = `${uid}-arr-next`;
  const sliderKId = `${uid}-k-slider`;
  const selectElemId = `${uid}-elem-select`;

  const leftLegend: LegendItem[] = [
    { id: 'lg-sel', kind: 'dot', color: 'secondary', label: '選択中の元 x' },
    { id: 'lg-orb', kind: 'line', color: 'primary', label: '選択中の軌道（σ）' },
    { id: 'lg-nxt', kind: 'line', color: 'rose', label: '次の1歩 x → σ(x)' },
    { id: 'lg-fix', kind: 'band', color: 'amber', label: `σ${toSuperscript(safeK)} の固定点（${fixedOrder} 個）` }
  ];

  const rightLegend: LegendItem[] = [
    { id: 'rg-fix', kind: 'band', color: 'amber', label: `固定体 Fix(σ${toSuperscript(safeK)})` },
    { id: 'rg-gen', kind: 'dot', color: 'secondary', label: '選択元の生成体・最小多項式' }
  ];

  // 部分体の包含図の段データ（下：基礎体 d=1 → 上：拡大体 d=n）
  const subfieldNodes = useMemo(() => {
    const W = 440;
    const H = 162;
    const divs = data.divisors; // 昇順: [1, 2], [1, 3], [1, 2, 4]
    const count = divs.length;
    const boxW = 122;
    const boxH = count === 3 ? 32 : 36;
    const cx = 112;
    const ys = count === 3 ? [138, 82, 26] : [124, 42];
    const items = divs.map((d, idx) => ({
      d,
      order: Math.pow(spec.q, d),
      cx,
      cy: ys[idx],
      x: cx - boxW / 2,
      y: ys[idx] - boxH / 2,
      w: boxW,
      h: boxH,
      isFixed: d === g,
      isGenerated: d === selectedOrbit.length,
      stepRatio: idx > 0 ? d / divs[idx - 1] : null
    }));
    return { W, H, items };
  }, [data.divisors, spec.q, g, selectedOrbit.length]);

  // 次数内訳の帯グラフ幾何
  const bandGeom = useMemo(() => {
    const W = 440;
    const H = 72;
    const padL = 14;
    const padR = 14;
    const barW = W - padL - padR;
    const barY = 22;
    const barH = 26;
    let cursor = 0;
    const segments = data.degreeStats.map((st) => {
      const start = cursor;
      cursor += st.elemCount;
      const x = padL + (start / spec.size) * barW;
      const w = (st.elemCount / spec.size) * barW;
      return { ...st, start, end: cursor, x, w };
    });
    return { W, H, padL, barW, barY, barH, segments };
  }, [data.degreeStats, spec.size]);

  const sumFormula = useMemo(() => {
    const lhsTex = `${spec.q}^{${spec.n}}`;
    const symbolicTerms = data.degreeStats.map((st, idx) =>
      idx === 0
        ? `${st.d}\\cdot I_{${spec.q}}(${st.d})`
        : `{}+ ${st.d}\\cdot I_{${spec.q}}(${st.d})`
    );
    const numericTerms = data.degreeStats.map((st, idx) =>
      idx === 0 ? `${st.d}\\cdot ${st.orbitCount}` : `{}+ ${st.d}\\cdot ${st.orbitCount}`
    );
    const totalTex = String(data.totalElemsFromSum);
    return { lhsTex, symbolicTerms, numericTerms, totalTex };
  }, [data.degreeStats, data.totalElemsFromSum, spec.q, spec.n]);

  return (
    <PartThreeFigure
      ariaLabel="対話型図解 29.1：フロベニウス写像の軌道分解、固定体と部分体束、および最小多項式の対応"
      title={
        <>
          対話型図解 29.1：フロベニウス写像 <MathInline tex="\sigma(x)=x^q" /> の軌道・固定体・最小多項式
        </>
      }
      subtitle={
        <>
          拡大体 <MathInline tex={`\\mathbb{F}_{${spec.size}}/\\mathbb{F}_{${spec.q}}`} />（拡大次数{' '}
          <MathInline tex={`n = ${spec.n}`} />、関係式 <MathInline tex={spec.relTex} />）において、
          フロベニウス写像 <MathInline tex={`\\sigma(x)=x^{${spec.q}}`} /> の各軌道がモニック既約多項式と 1 対 1 に対応し、
          <MathInline tex={`\\sigma^{${safeK}}`} /> の固定点が部分体{' '}
          <MathInline tex={`\\mathbb{F}_{${fixedOrder}}`} /> を成す様子を観察します。
        </>
      }
      questions={[
        <>
          <MathInline tex="\mathbb{F}_{16}/\mathbb{F}_2" /> でスライダー <MathInline tex="k" /> を{' '}
          <MathInline tex="1 \to 2 \to 3 \to 4" /> と動かし、<MathInline tex="\gcd(k, 4)" /> に応じて固定体が{' '}
          <MathInline tex="\mathbb{F}_2 \to \mathbb{F}_4 \to \mathbb{F}_2 \to \mathbb{F}_{16}" /> と切り替わり、
          <MathInline tex="k=4" /> で <MathInline tex="\sigma^4=\mathrm{id}" /> となることを確かめましょう。
        </>,
        <>
          <MathInline tex="\mathbb{F}_{16}" /> で元 <MathInline tex="\beta" /> を選んだまま写像を{' '}
          <MathInline tex="x\mapsto x^2" /> から <MathInline tex="x\mapsto x^4" /> へ切り替え、長さ 4 の軌道が長さ 2 の 2 軌道へ分裂し、
          <MathInline tex="\mathbb{F}_2" /> 上の 4 次既約多項式 <MathInline tex="X^4+X+1" /> が{' '}
          <MathInline tex="\mathbb{F}_4" /> 上で <MathInline tex="(X^2+X+\omega)(X^2+X+\omega+1)" /> に分解される様子を見比べましょう。
        </>,
        <>
          各モデルで右の既約因子をクリックして軌道長 <MathInline tex="d" /> と次数 <MathInline tex="\deg m_x" /> の一致を確認し、
          全因子の次数和が必ず <MathInline tex="q^n = \sum_{d\mid n} d\, I_q(d)" /> となることを確かめましょう。
        </>
      ]}
      disclaimer="注記：本図解は 5 つの小規模有限体拡大に対する厳密な有限体演算の結果を可視化した直感補助であり、フロベニウス自己同型による部分体対応や既約多項式の個数公式などの一般証明の代わりにはなりません。"
    >
      {/* 上段：1:1（左：フロベニウス軌道の有向グラフ、右：部分体の包含図・帯グラフ・因子一覧） */}
      <div className="frob-grid is-top">
        <PartThreePlotCard
          heading={
            <>
              フロベニウス軌道 <MathInline tex={`\\sigma(x)=x^{${spec.q}}`} />
            </>
          }
          note="全ノードクリック可（自己ループ＝固定点）"
          legend={leftLegend}
        >
          <div className="p3-svg-wrap">
            <svg
              className="p3-svg"
              viewBox={`0 0 ${graphLayout.W} ${graphLayout.H}`}
              role="img"
              aria-label={`${spec.shortName} のフロベニウス写像 σ(x)=x^${spec.q} の有向グラフ。選択元 ${selectedEl.nodeLabel}、軌道長 ${selectedOrbit.length}、k=${safeK} の固定点数 ${fixedOrder}`}
            >
              <defs>
                <marker
                  id={arrMutedId}
                  viewBox="0 0 10 10"
                  refX="8.4"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1.4 L 9 5 L 0 8.6 z" fill="var(--p3-muted)" />
                </marker>
                <marker
                  id={arrOrbitId}
                  viewBox="0 0 10 10"
                  refX="8.4"
                  refY="5"
                  markerWidth="6.6"
                  markerHeight="6.6"
                  orient="auto"
                >
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--p3-primary)" />
                </marker>
                <marker
                  id={arrNextId}
                  viewBox="0 0 10 10"
                  refX="8.4"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto"
                >
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--p3-rose)" />
                </marker>
              </defs>

              {/* 外枠背景 */}
              <rect
                x={2}
                y={2}
                width={graphLayout.W - 4}
                height={graphLayout.H - 4}
                rx={6}
                fill="var(--bg-sub)"
                stroke="var(--border)"
                strokeWidth={1}
              />

              {/* 上部ステータス行 */}
              <g pointerEvents="none">
                <text
                  x={14}
                  y={22}
                  textAnchor="start"
                  fontSize={11.5}
                  fontWeight={700}
                  fill="var(--text-main)"
                  className="p3-svg-math"
                >
                  σ(x) = x{toSuperscript(spec.q)}（{spec.shortName}, n={spec.n}）
                </text>
                <text
                  x={graphLayout.W - 14}
                  y={22}
                  textAnchor="end"
                  fontSize={11}
                  fontWeight={700}
                  fill="var(--p3-amber)"
                  className="p3-svg-math"
                >
                  Fix(σ{toSuperscript(safeK)}) = F{toSubscript(fixedOrder)}（{fixedOrder}元）
                </text>
              </g>

              {/* 軌道長ゾーンの背景枠 */}
              {graphLayout.zones.map((z) => (
                <g key={z.id} pointerEvents="none">
                  <rect
                    x={z.x}
                    y={z.y}
                    width={z.w}
                    height={z.h}
                    rx={7}
                    fill="var(--bg-main)"
                    stroke="var(--border-subtle)"
                    strokeWidth={1}
                  />
                  <text
                    x={z.x + 10}
                    y={z.y + 15}
                    textAnchor="start"
                    fontSize={10.2}
                    fontWeight={600}
                    fill="var(--text-sub)"
                  >
                    {z.label}
                  </text>
                </g>
              ))}

              {/* σ^k の固定体（固定点集合）を囲むアンバー強調枠 */}
              <rect
                x={graphLayout.fixFrame.x}
                y={graphLayout.fixFrame.y}
                width={graphLayout.fixFrame.w}
                height={graphLayout.fixFrame.h}
                rx={9}
                fill="var(--p3-amber-soft)"
                fillOpacity={0.32}
                stroke="var(--p3-amber)"
                strokeWidth={2}
                strokeDasharray="6 3.5"
                pointerEvents="none"
              />

              {/* 各軌道の有向辺（常に σ: x → x^q、固定点は自己ループ） */}
              {data.orbits.map((orbit) => {
                const isSelOrbit = orbit.index === selectedOrbit.index;
                return orbit.ids.map((fromId) => {
                  const toId = data.elements[fromId].frobId;
                  const p1 = graphLayout.nodeMap.get(fromId);
                  const p2 = graphLayout.nodeMap.get(toId);
                  if (!p1 || !p2) return null;

                  const isNextEdge = fromId === selectedEl.id;
                  const strokeColor = isNextEdge
                    ? 'var(--p3-rose)'
                    : isSelOrbit
                      ? 'var(--p3-primary)'
                      : 'var(--p3-muted)';
                  const markerEnd = isNextEdge
                    ? `url(#${arrNextId})`
                    : isSelOrbit
                      ? `url(#${arrOrbitId})`
                      : `url(#${arrMutedId})`;
                  const strokeWidth = isNextEdge ? 2.5 : isSelOrbit ? 2.1 : 1.35;
                  const opacity = isNextEdge || isSelOrbit ? 1 : 0.72;

                  // 自己ループ（軌道長 1：固定点）
                  if (fromId === toId) {
                    const r = p1.r;
                    const sx = p1.x - r * 0.52;
                    const sy = p1.y - r * 0.85;
                    const ex = p1.x + r * 0.64;
                    const ey = p1.y - r * 0.94;
                    const c1x = p1.x - r * 1.32;
                    const c1y = p1.y - r * 2.42;
                    const c2x = p1.x + r * 1.32;
                    const c2y = p1.y - r * 2.42;
                    return (
                      <path
                        key={`e-${fromId}`}
                        d={`M ${sx.toFixed(1)},${sy.toFixed(1)} C ${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth={strokeWidth}
                        opacity={opacity}
                        markerEnd={markerEnd}
                      />
                    );
                  }

                  const dx = p2.x - p1.x;
                  const dy = p2.y - p1.y;
                  const dist = Math.hypot(dx, dy) || 1;
                  const ux = dx / dist;
                  const uy = dy / dist;

                  // 2-cycle は往復弧が重ならないよう法線側へ曲げる
                  if (orbit.length === 2) {
                    const nx = uy;
                    const ny = -ux;
                    const bow =
                      spec.id === 'F4_F2'
                        ? 42
                        : graphLayout.twoCycleVertical
                          ? 28
                          : spec.id === 'F16_F2'
                            ? 26
                            : 24;
                    const midX = (p1.x + p2.x) * 0.5 + nx * bow;
                    const midY = (p1.y + p2.y) * 0.5 + ny * bow;
                    const d1 = Math.hypot(midX - p1.x, midY - p1.y) || 1;
                    const d2 = Math.hypot(p2.x - midX, p2.y - midY) || 1;
                    const sx = p1.x + ((midX - p1.x) / d1) * (p1.r + 1.5);
                    const sy = p1.y + ((midY - p1.y) / d1) * (p1.r + 1.5);
                    const ex = p2.x - ((p2.x - midX) / d2) * (p2.r + 5);
                    const ey = p2.y - ((p2.y - midY) / d2) * (p2.r + 5);
                    return (
                      <path
                        key={`e-${fromId}`}
                        d={`M ${sx.toFixed(1)},${sy.toFixed(1)} Q ${midX.toFixed(1)},${midY.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth={strokeWidth}
                        opacity={opacity}
                        markerEnd={markerEnd}
                      />
                    );
                  }

                  // 3-cycle, 4-cycle は直線矢印
                  const sx = p1.x + ux * (p1.r + 1.5);
                  const sy = p1.y + uy * (p1.r + 1.5);
                  const ex = p2.x - ux * (p2.r + 5);
                  const ey = p2.y - uy * (p2.r + 5);
                  return (
                    <line
                      key={`e-${fromId}`}
                      x1={sx}
                      y1={sy}
                      x2={ex}
                      y2={ey}
                      stroke={strokeColor}
                      strokeWidth={strokeWidth}
                      opacity={opacity}
                      markerEnd={markerEnd}
                    />
                  );
                });
              })}

              {/* 全要素ノード（クリック・キーボード選択可） */}
              {data.elements.map((el) => {
                const pos = graphLayout.nodeMap.get(el.id);
                if (!pos) return null;
                const isSelected = el.id === selectedEl.id;
                const isInSelOrbit = el.orbitIndex === selectedOrbit.index;
                const isFixed = fixedSet.has(el.id);

                const fill = isSelected
                  ? 'var(--p3-secondary)'
                  : isInSelOrbit
                    ? 'var(--p3-primary-soft)'
                    : 'var(--bg-main)';
                const stroke = isSelected
                  ? 'var(--p3-secondary)'
                  : isInSelOrbit
                    ? 'var(--p3-primary)'
                    : isFixed
                      ? 'var(--p3-amber)'
                      : 'var(--border)';
                const textFill = isSelected ? 'var(--bg-main)' : 'var(--text-main)';
                const fs =
                  el.nodeLabel.length >= 4 ? 10.2 : el.nodeLabel.length === 3 ? 10.8 : 12;

                return (
                  <g
                    key={`n-${el.id}`}
                    className="frob-svg-interactive"
                    role="button"
                    tabIndex={0}
                    aria-label={`元 ${el.nodeLabel}（軌道長 ${data.orbits[el.orbitIndex].length}${isFixed ? `、σの${safeK}乗の固定点` : ''}）を選択`}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectElem(el.id)}
                    onKeyDown={(e) => handleSvgKeyDown(e, () => handleSelectElem(el.id))}
                  >
                    {/* キーボードフォーカスリング */}
                    <circle
                      className="frob-svg-focus-ring"
                      cx={pos.x}
                      cy={pos.y}
                      r={pos.r + 5.5}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth={2}
                    />
                    {/* 固定点ノードの薄い外リング */}
                    {isFixed ? (
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={pos.r + 3}
                        fill="none"
                        stroke="var(--p3-amber)"
                        strokeWidth={1.3}
                        strokeDasharray="2.5 2"
                      />
                    ) : null}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={pos.r}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isSelected || isInSelOrbit ? 2.1 : 1.4}
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 4}
                      textAnchor="middle"
                      fontSize={fs}
                      fontWeight={isSelected || isInSelOrbit ? 700 : 600}
                      fill={textFill}
                      className="p3-svg-math"
                    >
                      {el.nodeLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </PartThreePlotCard>

        {/* 上段右：部分体の包含図 ＋ 次数内訳の帯グラフ ＋ 既約因子一覧 */}
        <PartThreePlotCard
          heading="部分体の包含図・次数内訳・既約因子"
          note="部分体・因子クリック連動"
          legend={rightLegend}
        >
          {/* (1) 基礎体を含む部分体の包含図 */}
          <div className="frob-section-head">
            <span>基礎体を含む部分体の包含図（<MathInline tex={`d \\mid ${spec.n}`} />）</span>
            <span className="frob-section-sub">クリックで固定体切替</span>
          </div>
          <div className="p3-svg-wrap">
            <svg
              className="p3-svg"
              viewBox={`0 0 ${subfieldNodes.W} ${subfieldNodes.H}`}
              role="img"
              aria-label={`${spec.shortName} の基礎体を含む部分体の包含図。固定体は F_${fixedOrder}、選択元の生成体は F_${genSubfieldOrder}`}
            >
              <rect
                x={2}
                y={2}
                width={subfieldNodes.W - 4}
                height={subfieldNodes.H - 4}
                rx={6}
                fill="var(--bg-sub)"
                stroke="var(--border)"
                strokeWidth={1}
              />

              {/* 包含線 */}
              {subfieldNodes.items.map((node, idx) => {
                if (idx === 0) return null;
                const prev = subfieldNodes.items[idx - 1];
                const yTop = node.y + node.h;
                const yBot = prev.y;
                const yMid = (yTop + yBot) * 0.5;
                return (
                  <g key={`sub-edge-${node.d}`} pointerEvents="none">
                    <line
                      x1={node.cx}
                      y1={yBot}
                      x2={node.cx}
                      y2={yTop}
                      stroke="var(--p3-axis)"
                      strokeWidth={1.8}
                    />
                    {node.stepRatio !== null ? (
                      <text
                        x={node.cx - 10}
                        y={yMid + 4}
                        textAnchor="end"
                        fontSize={10.5}
                        fontWeight={600}
                        fill="var(--text-sub)"
                        className="p3-svg-math"
                      >
                        次数 {node.stepRatio}
                      </text>
                    ) : null}
                  </g>
                );
              })}

              {/* 各部分体ボックスと右横のバッジ */}
              {subfieldNodes.items.map((node) => {
                const fill = node.isGenerated ? 'var(--p3-secondary-soft)' : 'var(--bg-main)';
                const stroke = node.isGenerated ? 'var(--p3-secondary)' : 'var(--border)';
                const orderTextX = node.x + node.w + 14;
                const fixPillX = orderTextX + 60;
                const genPillX = node.isFixed ? fixPillX + 86 : orderTextX + 60;

                return (
                  <g
                    key={`sub-${node.d}`}
                    className="frob-svg-interactive"
                    role="button"
                    tabIndex={0}
                    aria-label={`部分体 F_${node.order}（拡大次数 d=${node.d}、位数 ${node.order}${node.isFixed ? '、現在の固定体' : ''}${node.isGenerated ? '、選択元の生成部分体' : ''}）。クリックで k=${node.d} に切替`}
                    aria-pressed={node.isFixed}
                    onClick={() => setStepK(node.d)}
                    onKeyDown={(e) => handleSvgKeyDown(e, () => setStepK(node.d))}
                  >
                    <rect
                      className="frob-svg-focus-ring"
                      x={node.x - 6}
                      y={node.y - 6}
                      width={node.w + 12}
                      height={node.h + 12}
                      rx={9}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth={2}
                    />
                    {/* 固定体 Fix(σ^k) のアンバー外枠 */}
                    {node.isFixed ? (
                      <rect
                        x={node.x - 4}
                        y={node.y - 4}
                        width={node.w + 8}
                        height={node.h + 8}
                        rx={8}
                        fill="var(--p3-amber-soft)"
                        fillOpacity={0.35}
                        stroke="var(--p3-amber)"
                        strokeWidth={2}
                        strokeDasharray="5 3"
                      />
                    ) : null}
                    <rect
                      x={node.x}
                      y={node.y}
                      width={node.w}
                      height={node.h}
                      rx={6}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={node.isGenerated ? 2 : 1.3}
                    />
                    <text
                      x={node.cx}
                      y={node.cy + 4.5}
                      textAnchor="middle"
                      fontSize={12.2}
                      fontWeight={700}
                      fill={node.isGenerated ? 'var(--p3-secondary)' : 'var(--text-main)'}
                      className="p3-svg-math"
                    >
                      F{toSubscript(node.order)}（d={node.d}）
                    </text>

                    {/* 右横の位数と状態ラベル */}
                    <text
                      x={orderTextX}
                      y={node.cy + 4}
                      textAnchor="start"
                      fontSize={11}
                      fontWeight={600}
                      fill="var(--text-sub)"
                    >
                      {node.order} 元
                    </text>
                    {node.isFixed ? (
                      <g pointerEvents="none">
                        <rect
                          x={fixPillX}
                          y={node.cy - 10}
                          width={78}
                          height={20}
                          rx={10}
                          fill="var(--p3-badge-amber-bg)"
                          stroke="var(--p3-badge-amber-border)"
                          strokeWidth={1}
                        />
                        <text
                          x={fixPillX + 39}
                          y={node.cy + 3.8}
                          textAnchor="middle"
                          fontSize={10}
                          fontWeight={700}
                          fill="var(--p3-badge-amber-text)"
                        >
                          Fix(σ{toSuperscript(safeK)})
                        </text>
                      </g>
                    ) : null}
                    {node.isGenerated ? (
                      <g pointerEvents="none">
                        <rect
                          x={genPillX}
                          y={node.cy - 10}
                          width={84}
                          height={20}
                          rx={10}
                          fill="var(--p3-badge-ok-bg)"
                          stroke="var(--p3-badge-ok-border)"
                          strokeWidth={1}
                        />
                        <text
                          x={genPillX + 42}
                          y={node.cy + 3.8}
                          textAnchor="middle"
                          fontSize={10}
                          fontWeight={700}
                          fill="var(--p3-badge-ok-text)"
                        >
                          生成体 F{toSubscript(spec.q)}(x)
                        </text>
                      </g>
                    ) : null}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* (2) 次数内訳の帯グラフ */}
          <div className="frob-section-head">
            <span>次数内訳の帯グラフ（<MathInline tex={`q^n = \\sum_{d\\mid n} d\\,I_q(d)`} />）</span>
            <span className="frob-section-sub">計 {spec.size} 元</span>
          </div>
          <div className="p3-svg-wrap">
            <svg
              className="p3-svg"
              viewBox={`0 0 ${bandGeom.W} ${bandGeom.H}`}
              role="img"
              aria-label={`次数内訳の帯グラフ：合計 ${spec.size} 元`}
            >
              {/* 目盛（0・各境界・q^n） */}
              <text
                x={bandGeom.padL}
                y={14}
                textAnchor="start"
                fontSize={10.2}
                fill="var(--text-sub)"
              >
                0
              </text>
              {bandGeom.segments.map((seg, idx) => {
                const isLast = idx === bandGeom.segments.length - 1;
                const endX = seg.x + seg.w;
                return (
                  <g key={`tick-${seg.d}`}>
                    <line
                      x1={endX}
                      y1={17}
                      x2={endX}
                      y2={bandGeom.barY + bandGeom.barH + 4}
                      stroke="var(--p3-grid)"
                      strokeWidth={1}
                    />
                    <text
                      x={endX}
                      y={14}
                      textAnchor={isLast ? 'end' : 'middle'}
                      fontSize={10.2}
                      fontWeight={isLast ? 700 : 500}
                      fill="var(--text-sub)"
                    >
                      {seg.end}
                    </text>
                  </g>
                );
              })}

              {/* 帯セグメント */}
              {bandGeom.segments.map((seg) => {
                const isCurDeg = seg.d === selectedOrbit.length;
                const c = DEGREE_COLOR_VAR[seg.color];
                const soft = DEGREE_SOFT_VAR[seg.color];
                const label =
                  seg.w >= 96
                    ? `d=${seg.d}（${seg.d}×${seg.orbitCount}=${seg.elemCount}）`
                    : seg.w >= 40
                      ? `d=${seg.d}`
                      : '';
                return (
                  <g key={`seg-${seg.d}`}>
                    <rect
                      x={seg.x + 1}
                      y={bandGeom.barY}
                      width={Math.max(2, seg.w - 2)}
                      height={bandGeom.barH}
                      rx={4}
                      fill={isCurDeg ? c : soft}
                      stroke={isCurDeg ? 'var(--p3-secondary)' : c}
                      strokeWidth={isCurDeg ? 2.2 : 1.3}
                    />
                    {label ? (
                      <text
                        x={seg.x + seg.w * 0.5}
                        y={bandGeom.barY + bandGeom.barH * 0.5 + 4}
                        textAnchor="middle"
                        fontSize={10.8}
                        fontWeight={700}
                        fill={isCurDeg ? 'var(--bg-main)' : 'var(--text-main)'}
                      >
                        {label}
                      </text>
                    ) : null}
                  </g>
                );
              })}

              <text
                x={bandGeom.W * 0.5}
                y={bandGeom.H - 7}
                textAnchor="middle"
                fontSize={10}
                fill="var(--text-sub)"
              >
                各次数の既約因子が占める元の個数 d·I{toSubscript(spec.q)}(d)（合計 {spec.size}）
              </text>
            </svg>
          </div>
          <div className="frob-band-chips" aria-label="次数ごとの内訳">
            {data.degreeStats.map((st) => {
              const isCurDeg = st.d === selectedOrbit.length;
              return (
                <span key={st.d} className={`frob-band-chip${isCurDeg ? ' is-current' : ''}`}>
                  <span
                    className="p3-swatch-bar"
                    style={{ backgroundColor: DEGREE_COLOR_VAR[st.color] }}
                  />
                  <span>
                    d={st.d}: {st.d}×{st.orbitCount}={st.elemCount}（I={st.orbitCount}）
                  </span>
                </span>
              );
            })}
          </div>

          {/* (3) 既約因子一覧（選択中の軌道の最小多項式と連動強調） */}
          <div className="frob-section-head">
            <span>既約因子一覧（<MathInline tex={`\\mathbb{F}_{${spec.q}}[X]`} />、計 {data.orbits.length} 個）</span>
            <span className="frob-section-sub">軌道と 1 対 1 対応</span>
          </div>
          <div className="frob-factor-grid" role="group" aria-label="最小多項式（既約因子）の一覧">
            {data.orbits.map((orbit) => {
              const isActive = orbit.index === selectedOrbit.index;
              const isInFix = orbit.ids.every((id) => fixedSet.has(id));
              return (
                <button
                  key={orbit.index}
                  type="button"
                  className={`frob-factor-btn${isActive ? ' is-active' : ''}${isInFix ? ' is-fixed' : ''}`}
                  aria-pressed={isActive}
                  aria-label={`次数 ${orbit.length} の既約因子 ${orbit.minPolyText}${isInFix ? '（固定体に含まれる）' : ''}を選択`}
                  onClick={() => handleSelectElem(orbit.ids[0])}
                >
                  <span className="frob-deg-tag">d={orbit.length}</span>
                  <MathInline tex={orbit.minPolyTex} />
                </button>
              );
            })}
          </div>
        </PartThreePlotCard>
      </div>

      {/* 下段：上段と同じ 1:1（左：操作、右：読取） */}
      <div className="frob-grid is-bottom">
        {/* 下段左：操作パネル */}
        <div className="p3-card">
          <h5 className="p3-card-title">操作：モデル・写像・反復回数 <MathInline tex="k" />・元 <MathInline tex="x" /></h5>

          {/* モデル切替 */}
          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>拡大モデル <MathInline tex="\mathbb{F}_{q^n}/\mathbb{F}_q" /></span>
              <span className="p3-mono">
                q={spec.q}, n={spec.n}
              </span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="拡大モデル選択">
              {MODELS.map((m) => {
                const active = m.id === spec.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    className={`p3-chip-btn is-sm${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => handleModelChange(m.id)}
                  >
                    {m.chipLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* F16 での写像切替（今の元を維持） */}
          {spec.isF16 ? (
            <div className="p3-control-block">
              <div className="p3-control-label">
                <span>
                  <MathInline tex="\mathbb{F}_{16}" /> のフロベニウス写像切替（選択元を維持）
                </span>
              </div>
              <div className="p3-segmented" role="group" aria-label="F16の写像切替">
                <button
                  type="button"
                  className={`p3-segmented-btn${spec.id === 'F16_F2' ? ' is-active' : ''}`}
                  aria-pressed={spec.id === 'F16_F2'}
                  onClick={() => handleModelChange('F16_F2')}
                >
                  x → x²（F₁₆/F₂, n=4）
                </button>
                <button
                  type="button"
                  className={`p3-segmented-btn${spec.id === 'F16_F4' ? ' is-active' : ''}`}
                  aria-pressed={spec.id === 'F16_F4'}
                  onClick={() => handleModelChange('F16_F4')}
                >
                  x → x⁴（F₁₆/F₄, n=2）
                </button>
              </div>
              <p className="p3-help-note">
                同じ元 <MathInline tex={selectedEl.shortTex} /> を保ったまま、基礎体を{' '}
                <MathInline tex="\mathbb{F}_2" /> と <MathInline tex="\mathbb{F}_4" /> で切り替えられます。
              </p>
            </div>
          ) : null}

          {/* k = 1..n スライダー */}
          <div className="p3-control-block">
            <label htmlFor={sliderKId} className="p3-control-label">
              <span>
                反復回数 <MathInline tex="k" />（<MathInline tex="\sigma^k" /> の固定点と固定体）
              </span>
              <span className="p3-mono">
                k = {safeK} / {spec.n}（gcd={g}, {fixedOrder} 個）
              </span>
            </label>
            <input
              id={sliderKId}
              type="range"
              className="p3-slider"
              min={1}
              max={spec.n}
              step={1}
              value={safeK}
              onChange={(e) => handleStepSlider(e.target.value)}
            />
            <div className="p3-slider-scale">
              {Array.from({ length: spec.n }, (_, i) => i + 1).map((v) => (
                <span key={v}>{v === spec.n ? `${v} (id)` : String(v)}</span>
              ))}
            </div>
            <div className="p3-btn-row">
              <button
                type="button"
                className="p3-chip-btn is-sm"
                disabled={safeK <= 1}
                onClick={() => setStepK(clamp(safeK - 1, 1, spec.n))}
              >
                k − 1
              </button>
              <button
                type="button"
                className="p3-chip-btn is-sm"
                disabled={safeK >= spec.n}
                onClick={() => setStepK(clamp(safeK + 1, 1, spec.n))}
              >
                k + 1
              </button>
              <button
                type="button"
                className={`p3-chip-btn is-sm${safeK === spec.n ? ' is-active' : ''}`}
                onClick={() => setStepK(spec.n)}
              >
                k = n（σ{toSuperscript(spec.n)} = id）
              </button>
            </div>
          </div>

          {/* 元選択セレクト・1ステップ進む・リセット */}
          <div className="p3-control-block">
            <label htmlFor={selectElemId} className="p3-control-label">
              <span>
                注目する元 <MathInline tex={`x \\in \\mathbb{F}_{${spec.size}}`} />
              </span>
              <span className="p3-mono">
                x = {selectedEl.nodeLabel}
              </span>
            </label>
            <select
              id={selectElemId}
              className="frob-select"
              value={String(selectedEl.id)}
              onChange={(e) => handleSelectDropdown(e.target.value)}
            >
              {data.elements.map((el) => {
                const d = data.orbits[el.orbitIndex].length;
                const powNote = el.powerText ? `べき ${el.powerText}` : '零元・べき表示なし';
                return (
                  <option key={el.id} value={String(el.id)}>
                    {el.nodeLabel}（基底: {el.primeBasisText}／{powNote}／軌道長 {d}）
                  </option>
                );
              })}
            </select>
            <div className="p3-btn-row">
              <button
                type="button"
                className="p3-chip-btn is-active"
                onClick={handleStepForward}
              >
                1ステップ進む（x → σ(x) = {nextEl.nodeLabel}）
              </button>
              <button
                type="button"
                className="p3-chip-btn is-reset"
                onClick={handleReset}
              >
                リセット
              </button>
            </div>
            <p className="p3-help-note">
              左図の全ノードまたは右の既約因子をクリック（Enter / Space）しても選択できます。
            </p>
          </div>
        </div>

        {/* 下段右：読取パネル */}
        <div className="p3-card">
          <div className="p3-subhead">
            <span>選択元と最小多項式の読取</span>
            {selectedOrbit.length === 1 ? (
              <span className="p3-kind-tag is-amber">固定点（d = 1）</span>
            ) : fixedSet.has(selectedEl.id) ? (
              <span className="p3-kind-tag is-amber">
                <MathInline tex={`\\sigma^{${safeK}}`} /> の固定点（d = {selectedOrbit.length}）
              </span>
            ) : (
              <span className="p3-kind-tag is-exact">軌道長 d = {selectedOrbit.length}</span>
            )}
          </div>

          <dl className="p3-readout-list">
            {/* 基底表示・べき表示 */}
            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">基底表示・べき表示</dt>
              <dd className="p3-readout-val is-secondary">
                {spec.q === 4 && selectedEl.f4BasisTex !== null ? (
                  <MathInline tex={`x = ${selectedEl.f4BasisTex}`} />
                ) : (
                  <MathInline tex={`x = ${selectedEl.primeBasisTex}`} />
                )}
              </dd>
              <dd className="p3-readout-sub">
                {spec.q === 4 && selectedEl.f4BasisTex !== null ? (
                  <>
                    <MathInline tex="\mathbb{F}_4" />-基底 <MathInline tex="\{1,\beta\}" /> 表示／
                    <MathInline tex="\mathbb{F}_2" />-基底：
                    <MathInline tex={selectedEl.primeBasisTex} />
                    {selectedEl.f4AliasTex ? (
                      <>
                        （<MathInline tex={`= ${selectedEl.f4AliasTex} \\in \\mathbb{F}_4`} />）
                      </>
                    ) : null}
                    <br />
                  </>
                ) : selectedEl.f4AliasTex ? (
                  <>
                    中間体 <MathInline tex="\mathbb{F}_4" /> の元：
                    <MathInline tex={`${selectedEl.f4AliasTex} = ${selectedEl.primeBasisTex}`} />
                    <br />
                  </>
                ) : null}
                べき表示：
                {selectedEl.powerTex !== null ? (
                  <>
                    <MathInline tex={`x = ${selectedEl.powerTex}`} />（原始元{' '}
                    <MathInline tex={spec.primBaseTex} />）
                  </>
                ) : (
                  <>
                    <MathInline tex="0" /> は乗法群{' '}
                    <MathInline tex={`\\mathbb{F}_{${spec.size}}^{\\times}`} /> 外（べき表示対象外）
                  </>
                )}
              </dd>
            </div>

            {/* 軌道列 */}
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                フロベニウス軌道列（<MathInline tex={`\\sigma(x)=x^{${spec.q}}`} />）
              </dt>
              <dd className="p3-readout-sub" style={{ textAlign: 'left' }}>
                <div className="frob-orbit-seq" aria-label="選択元のフロベニウス軌道列">
                  {orderedOrbitElems.map((el, idx) => (
                    <span key={`oc-${el.id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <span
                        className={`frob-orbit-chip${idx === 0 ? ' is-current' : idx === 1 ? ' is-next' : ''}`}
                      >
                        <MathInline tex={el.shortTex} />
                      </span>
                      <span className="frob-orbit-arrow">→</span>
                    </span>
                  ))}
                  <span className="frob-orbit-chip is-current">
                    <MathInline tex={selectedEl.shortTex} />
                  </span>
                </div>
              </dd>
            </div>

            {/* 軌道長 d・生成部分体の位数 q^d */}
            <div className="p3-readout-row">
              <dt className="p3-readout-key">軌道長・生成部分体</dt>
              <dd className="p3-readout-val is-primary">
                <MathInline tex={`d = ${selectedOrbit.length},\\; |\\mathbb{F}_{${spec.q}}(x)| = ${spec.q}^{${selectedOrbit.length}} = ${genSubfieldOrder}`} />
              </dd>
              <dd className="p3-readout-sub">
                <MathInline
                  tex={`d = ${selectedOrbit.length} \\mid n = ${spec.n}`}
                />
                、生成部分体 <MathInline tex={`\\mathbb{F}_{${spec.q}}(x) = \\mathbb{F}_{${genSubfieldOrder}}`} />
              </dd>
            </div>

            {/* 最小多項式 */}
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                最小多項式（<MathInline tex={`\\mathbb{F}_{${spec.q}}[X]`} /> 上）
              </dt>
              <dd className="p3-readout-val is-secondary frob-poly-val">
                <MathInline tex="m_x(X)" />
                {selectedOrbit.minPolyTermTexs.map((termTex, idx) => (
                  <MathInline
                    key={`mval-${idx}`}
                    tex={idx === 0 ? `{}= ${termTex}` : `{}+ ${termTex}`}
                  />
                ))}
              </dd>
              <dd className="p3-readout-sub frob-root-expand">
                <div className="frob-root-expand-label">軌道上の共役根展開：</div>
                <div className="frob-root-expand-body">
                  <div className="frob-root-product">
                    {selectedOrbit.rootFactorTexs.map((factorTex, idx) => (
                      <MathInline key={`rf-${idx}`} tex={factorTex} />
                    ))}
                  </div>
                  <div className="frob-root-minpoly">
                    <span className="frob-eq-op">
                      <MathInline tex="=" />
                    </span>
                    <div className="frob-poly-terms">
                      {selectedOrbit.minPolyTermTexs.map((termTex, idx) => (
                        <MathInline
                          key={`mp-${idx}`}
                          tex={idx === 0 ? termTex : `{}+ ${termTex}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </dd>
            </div>

            {/* σ^k の固定点・固定体・σ^n = id */}
            <div className="p3-readout-row">
              <dt className="p3-readout-key">
                <MathInline tex={`\\sigma^{${safeK}}`} /> の固定体と <MathInline tex={`\\sigma^{${spec.n}}=\\mathrm{id}`} />
              </dt>
              <dd className="p3-readout-val is-amber">
                <MathInline
                  tex={`|\\operatorname{Fix}(\\sigma^{${safeK}})| = ${spec.q}^{\\gcd(${safeK},${spec.n})} = ${spec.q}^{${g}} = ${fixedOrder}`}
                />
              </dd>
              <dd className="p3-readout-sub">
                固定体 <MathInline tex={`\\operatorname{Fix}(\\sigma^{${safeK}}) = \\mathbb{F}_{${fixedOrder}}`} />
                。拡大次数 <MathInline tex={`n = [\\mathbb{F}_{${spec.size}}:\\mathbb{F}_{${spec.q}}] = ${spec.n}`} /> で常に{' '}
                <MathInline tex={`\\sigma^{${spec.n}} = \\mathrm{id}`} />
                {data.sigmaNIsIdentity ? '（全元で検証済）' : ''}。
              </dd>
            </div>
          </dl>

          {/* 全因子の和と X^{q^n} - X の既約因子分解 */}
          <div className="p3-subhead">
            <span>全因子の和と <MathInline tex={`X^{${spec.size}} - X`} /> の既約因子分解</span>
          </div>
          <div className="p3-insight-box" style={{ marginTop: 0 }}>
            <div className="frob-sum-identity">
              <div className="frob-sum-head">
                <strong>個数恒等式：</strong>
                <MathInline tex={sumFormula.lhsTex} />
              </div>
              <div className="frob-sum-steps" aria-label="個数恒等式の展開">
                <div className="frob-sum-step">
                  <span className="frob-eq-op">
                    <MathInline tex="=" />
                  </span>
                  <div className="frob-poly-terms">
                    {sumFormula.symbolicTerms.map((termTex, idx) => (
                      <MathInline key={`sym-${idx}`} tex={termTex} />
                    ))}
                  </div>
                </div>
                <div className="frob-sum-step">
                  <span className="frob-eq-op">
                    <MathInline tex="=" />
                  </span>
                  <div className="frob-poly-terms">
                    {sumFormula.numericTerms.map((termTex, idx) => (
                      <MathInline key={`num-${idx}`} tex={termTex} />
                    ))}
                  </div>
                </div>
                <div className="frob-sum-step">
                  <span className="frob-eq-op">
                    <MathInline tex="=" />
                  </span>
                  <div className="frob-poly-terms">
                    <MathInline tex={sumFormula.totalTex} />
                  </div>
                </div>
              </div>
            </div>
            <div className="frob-factor-eq" aria-label={`Xの${spec.size}乗引くXの既約因子分解`}>
              <MathInline tex={`X^{${spec.size}} - X =`} />
              {data.orbits.map((orbit) => {
                const isActive = orbit.index === selectedOrbit.index;
                const terms = orbit.minPolyTermTexs;
                return (
                  <span
                    key={`feq-${orbit.index}`}
                    className={`frob-factor-term${isActive ? ' is-active' : ''}`}
                  >
                    {terms.length >= 2 ? (
                      terms.map((termTex, idx) => {
                        const isFirst = idx === 0;
                        const isLast = idx === terms.length - 1;
                        const segTex = isFirst
                          ? `(${termTex}`
                          : isLast
                            ? `{}+ ${termTex})`
                            : `{}+ ${termTex}`;
                        return <MathInline key={`ft-${idx}`} tex={segTex} />;
                      })
                    ) : (
                      <MathInline tex={orbit.minPolyFactorTex} />
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </PartThreeFigure>
  );
}
