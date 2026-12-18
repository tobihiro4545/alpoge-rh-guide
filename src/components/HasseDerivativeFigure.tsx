import { useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { MathInline } from './Math';
import {
  PartThreeColumns,
  PartThreeFigure,
  PartThreePlotCard,
  clamp,
  toSuperscript,
  type LegendItem
} from './PartThreePlot';
import './HasseDerivativeFigure.css';

/* ============================================================================
 * 素体 F_p 上の多項式算術（整数展開・独立な通常反復微分とハッセ微分）
 * ============================================================================ */

const PRIMES = [2, 3, 5, 7, 11] as const;
type PrimeP = (typeof PRIMES)[number];
type PresetId = 'pow' | 'pow-shift' | 'xp' | 'xp-x' | 'x2p';

const PRESETS: readonly { readonly id: PresetId; readonly chip: string; readonly usesA: boolean; readonly usesM: boolean }[] = [
  { id: 'pow', chip: '(X−a)ᵐ', usesA: true, usesM: true },
  { id: 'pow-shift', chip: '(X−a)ᵖ(X−a−1)', usesA: true, usesM: false },
  { id: 'xp', chip: 'Xᵖ', usesA: false, usesM: false },
  { id: 'xp-x', chip: 'Xᵖ − X', usesA: false, usesM: false },
  { id: 'x2p', chip: 'X²ᵖ − 2Xᵖ + 1', usesA: false, usesM: false }
];

const DEFAULT_P: PrimeP = 3;
const DEFAULT_PRESET: PresetId = 'pow';
const DEFAULT_A = 1;
const DEFAULT_M = 3;
const DEFAULT_C = 1;
const DEFAULT_K = 3;
const SUB_DIGITS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'] as const;

const toSub = (n: number) => String(n).split('').map((ch) => SUB_DIGITS[Number(ch)] ?? ch).join('');
const modP = (v: number, p: number) => ((v % p) + p) % p;
const parseClamped = (raw: string, fb: number, lo: number, hi: number) => {
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) ? clamp(Math.trunc(n), lo, hi) : clamp(fb, lo, hi);
};

function trimPoly(coeffs: readonly number[], p: number): number[] {
  const out = coeffs.map((v) => modP(v, p));
  while (out.length > 0 && out[out.length - 1] === 0) out.pop();
  return out;
}

function polyMulMod(a: readonly number[], b: readonly number[], p: number): number[] {
  if (a.length === 0 || b.length === 0) return [];
  const out = new Array<number>(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] === 0) continue;
    for (let j = 0; j < b.length; j += 1) out[i + j] = (out[i + j] + a[i] * b[j]) % p;
  }
  return trimPoly(out, p);
}

function polyPowMod(base: readonly number[], exp: number, p: number): number[] {
  let acc: number[] = [1];
  for (let i = 0; i < exp; i += 1) acc = polyMulMod(acc, base, p);
  return acc;
}

function buildPresetPoly(preset: PresetId, p: PrimeP, a: number, m: number): number[] {
  if (preset === 'pow') return polyPowMod([modP(-a, p), 1], m, p);
  if (preset === 'pow-shift') return polyMulMod(polyPowMod([modP(-a, p), 1], p, p), [modP(-a - 1, p), 1], p);
  if (preset === 'xp' || preset === 'xp-x') {
    const coeffs = new Array<number>(p + 1).fill(0);
    coeffs[p] = 1;
    if (preset === 'xp-x') coeffs[1] = modP(-1, p);
    return trimPoly(coeffs, p);
  }
  // X^{2p} - 2X^p + 1（p = 2 では -2 ≡ 0 mod 2 のため X^4 + 1）
  const coeffs = new Array<number>(2 * p + 1).fill(0);
  coeffs[2 * p] = 1;
  coeffs[p] = modP(-2, p);
  coeffs[0] = 1;
  return trimPoly(coeffs, p);
}

/** 独立計算 1：F_p[X] の形式微分を実際に j 回反復し X = c を評価 */
function computeOrdinaryDerivatives(poly: readonly number[], c: number, p: number, deg: number): number[] {
  const vals: number[] = [];
  let cur: readonly number[] = poly;
  for (let j = 0; j <= deg; j += 1) {
    let acc = 0;
    for (let i = cur.length - 1; i >= 0; i -= 1) acc = modP(acc * c + cur[i], p);
    vals.push(acc);
    if (cur.length <= 1) {
      cur = [];
    } else {
      const next = new Array<number>(cur.length - 1).fill(0);
      for (let i = 1; i < cur.length; i += 1) next[i - 1] = modP(i * cur[i], p);
      cur = trimPoly(next, p);
    }
  }
  return vals;
}

/** 独立計算 2：F(c + T) を F_p[T] で直接展開し係数 [T^j]F(c + T) を取得 */
function computeHasseDerivatives(poly: readonly number[], c: number, p: number, deg: number): number[] {
  const lin: readonly number[] = [modP(c, p), 1];
  let shifted: number[] = [];
  for (let i = poly.length - 1; i >= 0; i -= 1) {
    shifted = polyMulMod(shifted, lin, p);
    if (shifted.length === 0) {
      if (poly[i] !== 0) shifted = [modP(poly[i], p)];
    } else {
      shifted[0] = modP(shifted[0] + poly[i], p);
    }
  }
  return Array.from({ length: deg + 1 }, (_, j) => shifted[j] ?? 0);
}

function polyTermTexs(coeffs: readonly number[], varName: string, ascending: boolean): string[] {
  const terms: string[] = [];
  const start = ascending ? 0 : coeffs.length - 1;
  const end = ascending ? coeffs.length : -1;
  const step = ascending ? 1 : -1;
  for (let d = start; d !== end; d += step) {
    const v = coeffs[d];
    if (v === 0) continue;
    const body = d === 0 ? String(v) : d === 1 ? (v === 1 ? varName : `${v}${varName}`) : v === 1 ? `${varName}^{${d}}` : `${v}${varName}^{${d}}`;
    terms.push(terms.length === 0 ? body : `+ ${body}`);
  }
  return terms.length === 0 ? ['0'] : terms;
}

function presetLabel(preset: PresetId, p: PrimeP, a: number, m: number, tex: boolean): string {
  if (preset === 'pow') return tex ? `(X - ${a})^{${m}}` : `(X − ${a})${toSuperscript(m)}`;
  if (preset === 'pow-shift') return tex ? `(X - ${a})^{${p}}(X - ${a} - 1)` : `(X − ${a})${toSuperscript(p)}(X − ${a} − 1)`;
  if (preset === 'xp') return tex ? `X^{${p}}` : `X${toSuperscript(p)}`;
  if (preset === 'xp-x') return tex ? `X^{${p}} - X` : `X${toSuperscript(p)} − X`;
  return tex ? `X^{${2 * p}} - 2X^{${p}} + 1` : `X${toSuperscript(2 * p)} − 2X${toSuperscript(p)} + 1`;
}

interface DerivativeRow {
  readonly j: number;
  readonly factMod: number;
  readonly ordinary: number;
  readonly hasse: number;
  readonly rhsProd: number;
  readonly matches: boolean;
}

interface HasseModel {
  readonly p: PrimeP;
  readonly deg: number;
  readonly rows: readonly DerivativeRow[];
  readonly allMatches: boolean;
  readonly firstHasseNonZero: number;
  readonly firstOrdNonZero: number;
  readonly multiplicity: number;
  readonly polyTermsX: readonly string[];
  readonly shiftTermsT: readonly string[];
}

function buildHasseModel(preset: PresetId, p: PrimeP, a: number, m: number, c: number): HasseModel {
  const coeffs = buildPresetPoly(preset, p, a, m);
  const deg = Math.max(0, coeffs.length - 1);
  const ordinary = computeOrdinaryDerivatives(coeffs, c, p, deg);
  const hasse = computeHasseDerivatives(coeffs, c, p, deg);
  const rows: DerivativeRow[] = [];
  let fact = 1;
  for (let j = 0; j <= deg; j += 1) {
    if (j > 0) fact = (fact * j) % p;
    const rhsProd = (fact * hasse[j]) % p;
    rows.push({ j, factMod: fact, ordinary: ordinary[j], hasse: hasse[j], rhsProd, matches: ordinary[j] === rhsProd });
  }
  const firstHasseNonZero = hasse.findIndex((v) => v !== 0);
  const firstOrdNonZero = ordinary.findIndex((v) => v !== 0);
  return {
    p, deg, rows, allMatches: rows.every((r) => r.matches),
    firstHasseNonZero, firstOrdNonZero, multiplicity: firstHasseNonZero >= 0 ? firstHasseNonZero : 0,
    polyTermsX: polyTermTexs(coeffs, 'X', false), shiftTermsT: polyTermTexs(hasse, 'T', true)
  };
}

function StepSlider({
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
      <div className="hd-slider-row">
        <button type="button" className="p3-chip-btn is-sm hd-step-btn" aria-label={`${ariaPrefix} を 1 減らす`} disabled={value <= min} onClick={() => onChange(clamp(value - 1, min, max))}>−1</button>
        <input id={id} type="range" className="p3-slider" min={min} max={max} step={1} value={value} onChange={(e) => onChange(parseClamped(e.target.value, value, min, max))} />
        <button type="button" className="p3-chip-btn is-sm hd-step-btn" aria-label={`${ariaPrefix} を 1 増やす`} disabled={value >= max} onClick={() => onChange(clamp(value + 1, min, max))}>+1</button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 上段左右 共通 SVG：同縮尺の剰余棒グラフ（矢印連打フォーカス追従対応）
 * ============================================================================ */

function DerivativeBarSvg({
  kind, model, selectedK, c, onSelectK
}: {
  readonly kind: 'ordinary' | 'hasse';
  readonly model: HasseModel;
  readonly selectedK: number;
  readonly c: number;
  readonly onSelectK: (k: number) => void;
}) {
  const hitRefs = useRef<Array<SVGGElement | null>>([]);
  const { p, deg, rows, firstHasseNonZero, firstOrdNonZero } = model;
  const count = rows.length;
  const W = 420, H = 266, padL = 42, padR = 14, padT = 36, padB = 46;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const colW = plotW / Math.max(1, count);
  const barW = clamp(colW * 0.56, 5.5, 28);
  const yAxisTop = (p - 1) * 1.18;
  const baseY = padT + plotH;
  const mapX = (j: number) => padL + (j + 0.5) * colW;
  const mapY = (v: number) => padT + ((yAxisTop - v) / Math.max(1e-9, yAxisTop)) * plotH;

  const yTicks = useMemo(() => {
    const step = p <= 7 ? 1 : 2;
    const out: number[] = [];
    for (let v = 0; v < p; v += step) out.push(v);
    if (out[out.length - 1] !== p - 1) out.push(p - 1);
    return out;
  }, [p]);

  const xTicks = useMemo(() => {
    const step = count <= 12 ? 1 : count <= 19 ? 2 : 3;
    const out: number[] = [];
    for (let j = 0; j <= deg; j += step) out.push(j);
    if (deg - out[out.length - 1] >= Math.ceil(step * 0.65) && out[out.length - 1] !== deg) out.push(deg);
    return out;
  }, [count, deg]);

  const labeledJs = useMemo(() => {
    const set = new Set<number>();
    const firstIdx = kind === 'ordinary' ? firstOrdNonZero : firstHasseNonZero;
    if (count <= 13) {
      for (const r of rows) if ((kind === 'ordinary' ? r.ordinary : r.hasse) !== 0 || r.j === selectedK) set.add(r.j);
      return set;
    }
    set.add(selectedK);
    if (firstIdx >= 0) set.add(firstIdx);
    let lastShown = -99;
    for (const r of rows) {
      if ((kind === 'ordinary' ? r.ordinary : r.hasse) === 0) continue;
      if (Math.abs(r.j - selectedK) === 1 || (firstIdx >= 0 && Math.abs(r.j - firstIdx) === 1)) continue;
      if (r.j - lastShown >= 2) { set.add(r.j); lastShown = r.j; }
    }
    return set;
  }, [count, rows, kind, selectedK, firstOrdNonZero, firstHasseNonZero]);

  const moveFocusTo = (nextJ: number) => {
    const clamped = clamp(nextJ, 0, deg);
    onSelectK(clamped);
    hitRefs.current[clamped]?.focus();
  };

  const handleColKey = (e: KeyboardEvent<SVGGElement>, j: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); moveFocusTo(j === deg ? 0 : j + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); moveFocusTo(j === 0 ? deg : j - 1); }
    else if (e.key === 'Home') { e.preventDefault(); moveFocusTo(0); }
    else if (e.key === 'End') { e.preventDefault(); moveFocusTo(deg); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); moveFocusTo(j); }
  };

  const hasCollapseZone = deg >= p;
  const splitX = padL + p * colW;
  const barToken = kind === 'ordinary' ? 'var(--p3-primary)' : 'var(--p3-secondary)';
  const firstIdx = kind === 'ordinary' ? firstOrdNonZero : firstHasseNonZero;
  const missedMultInOrd = kind === 'ordinary' && firstOrdNonZero < 0 && firstHasseNonZero >= p;

  return (
    <div className="p3-svg-wrap">
      <svg
        className="p3-svg" viewBox={`0 0 ${W} ${H}`} role="group"
        aria-label={kind === 'ordinary' ? `通常の反復微分 F^{(j)}(${c}) の mod ${p} 剰余（j = 0 から ${deg}）` : `ハッセ微分 D^{(j)}F(${c}) の mod ${p} 剰余（j = 0 から ${deg}）`}
      >
        <text x={padL} y={22} fontSize={10.4} fontWeight={600} fill="var(--text-sub)">剰余 0..{p - 1}（F{toSub(p)}）</text>
        <text x={padL + plotW} y={22} textAnchor="end" fontSize={10.1} fontWeight={700} fill={hasCollapseZone && kind === 'ordinary' ? 'var(--p3-rose)' : 'var(--text-sub)'}>
          {hasCollapseZone ? (kind === 'ordinary' ? `j ≥ ${p}：${p}! ≡ 0 で常に 0` : `j ≥ ${p}：ハッセは非零可`) : `全次数 j < ${p}（j! ≢ 0）`}
        </text>

        <rect x={padL} y={padT} width={plotW} height={plotH} fill="var(--bg-sub)" />
        {hasCollapseZone ? (
          <g>
            <rect x={splitX} y={padT} width={Math.max(0, padL + plotW - splitX)} height={plotH} fill={kind === 'ordinary' ? 'var(--p3-rose-soft)' : 'var(--p3-muted-soft)'} opacity={kind === 'ordinary' ? 0.72 : 0.45} />
            <line x1={splitX} y1={padT} x2={splitX} y2={baseY} stroke={kind === 'ordinary' ? 'var(--p3-rose)' : 'var(--p3-muted)'} strokeWidth={1.5} strokeDasharray="4 3" />
          </g>
        ) : null}

        {yTicks.map((yv) => {
          const py = mapY(yv);
          return (
            <g key={`y-${yv}`}>
              <line x1={padL} y1={py} x2={padL + plotW} y2={py} stroke={yv === 0 ? 'var(--p3-axis)' : 'var(--p3-grid)'} strokeWidth={yv === 0 ? 1.3 : 0.9} />
              <text x={padL - 8} y={py + 3.5} textAnchor="end" fontSize={10.4} fill="var(--text-sub)" className="p3-mono">{yv}</text>
            </g>
          );
        })}

        <rect x={padL + selectedK * colW} y={padT} width={colW} height={plotH} fill="var(--p3-amber-soft)" />
        <line x1={mapX(selectedK)} y1={padT} x2={mapX(selectedK)} y2={baseY} stroke="var(--p3-amber)" strokeWidth={1.2} strokeDasharray="3 3" opacity={0.8} />

        {rows.map((row) => {
          const val = kind === 'ordinary' ? row.ordinary : row.hasse;
          const cx = mapX(row.j), vy = mapY(val);
          const isSel = row.j === selectedK, isFirst = row.j === firstIdx;
          const isMissedMult = missedMultInOrd && row.j === firstHasseNonZero;
          const labelY = val === 0 ? baseY - 10 : Math.max(padT + 11, vy - (isFirst ? 10 : 6));
          return (
            <g
              key={`col-${row.j}`} ref={(el) => { hitRefs.current[row.j] = el; }}
              className="hd-svg-hit" role="button" tabIndex={isSel ? 0 : -1} aria-pressed={isSel}
              aria-label={kind === 'ordinary'
                ? `次数 j = ${row.j}、通常微分 F^{(${row.j})}(${c}) = ${val} mod ${p}${row.j >= p ? '（j が p 以上）' : ''}`
                : `次数 j = ${row.j}、ハッセ微分 D^{(${row.j})}F(${c}) = ${val} mod ${p}${isFirst ? '（最初の非零係数）' : ''}`}
              onClick={() => moveFocusTo(row.j)} onKeyDown={(e) => handleColKey(e, row.j)}
            >
              <rect x={padL + row.j * colW} y={padT} width={colW} height={plotH} fill="transparent" />
              {val > 0 ? (
                <rect
                  x={cx - barW / 2} y={vy} width={barW} height={Math.max(0, baseY - vy)} rx={2}
                  fill={isSel ? 'var(--p3-amber)' : barToken}
                  stroke={isFirst ? 'var(--p3-violet)' : isSel ? 'var(--p3-amber)' : 'none'}
                  strokeWidth={isFirst ? 1.8 : isSel ? 1.2 : 0} opacity={isSel ? 0.96 : 0.88}
                />
              ) : (
                <circle
                  cx={cx} cy={baseY} r={isSel ? 4.3 : 3.2} fill="var(--bg-main)"
                  stroke={row.j >= p && kind === 'ordinary' ? 'var(--p3-rose)' : isSel ? 'var(--p3-amber)' : 'var(--p3-muted)'}
                  strokeWidth={isSel ? 2 : 1.4}
                />
              )}
              {isMissedMult ? <circle cx={cx} cy={baseY} r={8} fill="none" stroke="var(--p3-warn)" strokeWidth={1.8} strokeDasharray="3 2" /> : null}
              {isFirst ? <polygon points={`${cx},${vy - 5.5} ${cx + 5.5},${vy} ${cx},${vy + 5.5} ${cx - 5.5},${vy}`} fill="var(--p3-violet)" stroke="var(--bg-main)" strokeWidth={1.4} /> : null}
              {labeledJs.has(row.j) ? (
                <text x={cx} y={labelY} textAnchor="middle" fontSize={count > 16 ? 9.2 : 10.2} fontWeight={isSel || isFirst ? 700 : 600} fill={isFirst ? 'var(--p3-violet)' : isSel ? 'var(--p3-amber)' : 'var(--text-main)'} className="p3-mono">
                  {val}
                </text>
              ) : null}
              <rect className="hd-svg-focus-ring" x={padL + row.j * colW + 1} y={padT + 1} width={Math.max(2, colW - 2)} height={plotH - 2} fill="none" stroke="var(--accent)" strokeWidth={2} rx={2} />
            </g>
          );
        })}

        <polygon points={`${mapX(selectedK)},${baseY + 2} ${mapX(selectedK) - 4},${baseY + 8} ${mapX(selectedK) + 4},${baseY + 8}`} fill="var(--p3-amber)" />
        <rect x={padL} y={padT} width={plotW} height={plotH} fill="none" stroke="var(--border)" strokeWidth={1.1} />

        {xTicks.map((j) => (
          <text key={`x-${j}`} x={mapX(j)} y={baseY + 22} textAnchor="middle" fontSize={10.2} fontWeight={j === selectedK ? 700 : 400} fill={j === selectedK ? 'var(--p3-amber)' : 'var(--text-sub)'} className="p3-mono">
            {j}
          </text>
        ))}
        <text x={padL + plotW / 2} y={H - 5} textAnchor="middle" fontSize={11} fill="var(--text-sub)" className="p3-svg-math">
          微分次数 j = 0 .. {deg}（クリック・矢印キーで k を切替）
        </text>
      </svg>
    </div>
  );
}

/* ============================================================================
 * メイン図解コンポーネント（fig-39-01）
 * ============================================================================ */

export function HasseDerivativeFigure() {
  const sliderMId = useId(), sliderAId = useId(), sliderCId = useId(), sliderKId = useId();
  const rowBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [prime, setPrime] = useState<PrimeP>(DEFAULT_P);
  const [preset, setPreset] = useState<PresetId>(DEFAULT_PRESET);
  const [paramA, setParamA] = useState<number>(DEFAULT_A);
  const [paramM, setParamM] = useState<number>(DEFAULT_M);
  const [pointC, setPointC] = useState<number>(DEFAULT_C);
  const [orderK, setOrderK] = useState<number>(DEFAULT_K);

  const safeA = clamp(Math.trunc(paramA), 0, prime - 1);
  const safeM = clamp(Math.trunc(paramM), 1, 2 * prime);
  const safeC = clamp(Math.trunc(pointC), 0, prime - 1);
  const model = useMemo(() => buildHasseModel(preset, prime, safeA, safeM, safeC), [preset, prime, safeA, safeM, safeC]);
  const safeK = clamp(Math.trunc(orderK), 0, model.deg);
  const activeRow = model.rows[safeK] ?? model.rows[0];
  const presetMeta = PRESETS.find((item) => item.id === preset) ?? PRESETS[0];

  const handlePrimeChange = (nextP: PrimeP) => {
    const nextM = preset === 'pow' ? clamp(Math.trunc(paramM), 1, 2 * nextP) : nextP;
    const nextDeg = preset === 'pow' ? nextM : preset === 'pow-shift' ? nextP + 1 : preset === 'x2p' ? 2 * nextP : nextP;
    setPrime(nextP);
    setParamA((prev) => clamp(Math.trunc(prev), 0, nextP - 1));
    setPointC((prev) => clamp(Math.trunc(prev), 0, nextP - 1));
    setParamM(nextM);
    setOrderK((prev) => clamp(Math.trunc(prev), 0, nextDeg));
  };

  const handlePresetChange = (nextPreset: PresetId) => {
    const nextDeg = nextPreset === 'pow' ? safeM : nextPreset === 'pow-shift' ? prime + 1 : nextPreset === 'x2p' ? 2 * prime : prime;
    setPreset(nextPreset);
    setOrderK((prev) => clamp(Math.trunc(prev), 0, nextDeg));
  };

  const handleMChange = (nextM: number) => {
    const clampedM = clamp(Math.trunc(nextM), 1, 2 * prime);
    setParamM(clampedM);
    setOrderK((prev) => clamp(Math.trunc(prev), 0, clampedM));
  };

  const handleReset = () => {
    setPrime(DEFAULT_P); setPreset(DEFAULT_PRESET); setParamA(DEFAULT_A);
    setParamM(DEFAULT_M); setPointC(DEFAULT_C); setOrderK(DEFAULT_K);
  };

  const moveRowFocusTo = (nextJ: number) => {
    const clamped = clamp(nextJ, 0, model.deg);
    setOrderK(clamped);
    rowBtnRefs.current[clamped]?.focus();
  };

  const handleRowKey = (e: KeyboardEvent<HTMLButtonElement>, j: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); moveRowFocusTo(j === model.deg ? 0 : j + 1); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); moveRowFocusTo(j === 0 ? model.deg : j - 1); }
    else if (e.key === 'Home') { e.preventDefault(); moveRowFocusTo(0); }
    else if (e.key === 'End') { e.preventDefault(); moveRowFocusTo(model.deg); }
  };

  const isRoot = model.multiplicity >= 1;
  const ordCanDetect = model.firstOrdNonZero >= 0;
  const isP2X2p = prime === 2 && preset === 'x2p';

  const leftLegend: readonly LegendItem[] = [
    { id: 'ord', kind: 'bar', color: 'primary', label: '通常微分 F⁽ʲ⁾(c)' },
    { id: 'sel', kind: 'bar', color: 'amber', label: `選択 k=${safeK}` },
    { id: 'first', kind: 'dot', color: 'violet', label: '最初の非零（◆）' },
    ...(model.deg >= prime ? [{ id: 'col', kind: 'band' as const, color: 'rose' as const, label: `j≥${prime}（常に 0）` }] : []),
    ...(model.firstOrdNonZero < 0 && model.firstHasseNonZero >= prime
      ? [{ id: 'miss', kind: 'ring' as const, color: 'warn' as const, label: `重複度 r=${model.multiplicity} が 0 化` }] : [])
  ];

  const rightLegend: readonly LegendItem[] = [
    { id: 'hasse', kind: 'bar', color: 'secondary', label: 'ハッセ微分 D⁽ʲ⁾F(c)' },
    { id: 'sel', kind: 'bar', color: 'amber', label: `選択 k=${safeK}` },
    { id: 'first', kind: 'dot', color: 'violet', label: isRoot ? `最初の非零 = 重複度 r=${model.multiplicity}（◆）` : '最初の非零 j=0（非根・◆）' },
    ...(model.deg >= prime ? [{ id: 'hi', kind: 'band' as const, color: 'muted' as const, label: `j≥${prime} も非零可` }] : [])
  ];

  return (
    <PartThreeFigure
      ariaLabel="図39.1 通常の反復微分とハッセ微分の比較対話図解"
      title={<>図 39.1　通常の反復微分とハッセ微分（<MathInline tex={`\\mathbb{F}_{${prime}}[X]`} />）</>}
      subtitle={
        <>
          素体 <MathInline tex={`\\mathbb{F}_{${prime}}`} /> 上で多項式 <MathInline tex="F(X)" /> を展開し、通常の反復微分{' '}
          <MathInline tex="F^{(j)}(c)" /> とハッセ微分 <MathInline tex="D^{(j)}F(c)=[T^j]F(c+T)" /> を同縮尺で比較して、定理 39.1 の関係式と定理 39.2 の重複度判定を確認します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">
              対象：<MathInline tex={`F(X) = ${presetLabel(preset, prime, safeA, safeM, true)}`} />、評価点{' '}
              <MathInline tex={`c = ${safeC}`} />、選択次数 <MathInline tex={`k = ${safeK}`} />
            </span>
            <div className="p3-toolbar-actions">
              {!isRoot ? <span className="p3-status-pill is-info">c={safeC} は根でない（重複度 0）</span>
                : ordCanDetect ? <span className="p3-status-pill is-ok">重複度 r={model.multiplicity}（r &lt; p：両微分で検出）</span>
                : <span className="p3-status-pill is-warn">重複度 r={model.multiplicity} ≥ p（通常微分は全 0・ハッセで検出）</span>}
            </div>
          </div>
        </div>
      }
      disclaimer="注意：本図は選択した素数 p ∈ {2, 3, 5, 7, 11}・プリセット多項式・表示次数 0 ≤ j ≤ deg F の具体例であり、定理 39.1・定理 39.2 の厳密な証明の代替にはなりません。"
    >
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={<>通常の反復微分 <MathInline tex={`F^{(j)}(${safeC}) \\pmod{${prime}}`} /></>}
          note={ordCanDetect ? `最初の非零 j = ${model.firstOrdNonZero}` : `全 j (0..${model.deg}) で 0`}
          legend={leftLegend}
        >
          <DerivativeBarSvg kind="ordinary" model={model} selectedK={safeK} c={safeC} onSelectK={setOrderK} />
          <div className="hd-inspect-bar" aria-live="polite">
            <span><MathInline tex={`F^{(${safeK})}(${safeC}) = ${activeRow.ordinary}`} /></span>
            <span className="hd-inspect-detail">
              {safeK >= prime ? `${safeK}! ≡ 0 (mod ${prime}) により必ず 0` : `${safeK}! ≡ ${activeRow.factMod} (mod ${prime})`}
            </span>
          </div>
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={<>ハッセ微分 <MathInline tex={`D^{(j)}F(${safeC}) = [T^j]F(${safeC}+T)`} /></>}
          note={isRoot ? `最初の非零 j = ${model.multiplicity}（重複度）` : 'j = 0 が非零（非根）'}
          legend={rightLegend}
        >
          <DerivativeBarSvg kind="hasse" model={model} selectedK={safeK} c={safeC} onSelectK={setOrderK} />
          <div className="hd-inspect-bar" aria-live="polite">
            <span><MathInline tex={`D^{(${safeK})}F(${safeC}) = ${activeRow.hasse}`} /></span>
            <span className="hd-inspect-detail">
              {safeK === model.firstHasseNonZero
                ? isRoot ? `最初の非零係数 → 重複度 r = ${model.multiplicity}` : '定数項が非零 → c は根でない（重複度 0）'
                : activeRow.hasse === 0 ? `T${toSuperscript(safeK)} の係数は 0` : `T${toSuperscript(safeK)} の係数は ${activeRow.hasse} (mod ${prime})`}
            </span>
          </div>
        </PartThreePlotCard>
      </PartThreeColumns>

      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">操作：素数 <MathInline tex="p" />・多項式 <MathInline tex="F(X)" />・パラメータ <MathInline tex="a, c, k" /></h5>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>素体 <MathInline tex="\mathbb{F}_p" /> の標数 <MathInline tex="p" /></span>
              <span className="p3-mono">p = {prime}</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="素数 p の選択">
              {PRIMES.map((pVal) => (
                <button key={pVal} type="button" className={`p3-chip-btn is-sm${pVal === prime ? ' is-active' : ''}`} aria-pressed={pVal === prime} onClick={() => handlePrimeChange(pVal)}>
                  p={pVal}
                </button>
              ))}
            </div>
          </div>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>多項式プリセット <MathInline tex="F(X)" /></span>
              <span className="p3-mono">deg F = {model.deg}</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="多項式プリセットの選択">
              {PRESETS.map((item) => (
                <button key={item.id} type="button" className={`p3-chip-btn is-sm${item.id === preset ? ' is-active' : ''}`} aria-pressed={item.id === preset} onClick={() => handlePresetChange(item.id)}>
                  {item.chip}
                </button>
              ))}
            </div>
          </div>

          {presetMeta.usesM ? (
            <StepSlider id={sliderMId} label={<>指数 <MathInline tex="m" />（<MathInline tex={`1 \\le m \\le ${2 * prime}`} />）</>} valueText={`m = ${safeM}`} value={safeM} min={1} max={2 * prime} ariaPrefix="指数 m" onChange={handleMChange} />
          ) : null}

          <StepSlider
            id={sliderAId}
            label={<>パラメータ <MathInline tex="a" />（<MathInline tex={`0 \\le a \\le ${prime - 1}`} />）{!presetMeta.usesA ? <span className="hd-note-inline">（現式では不使用）</span> : null}</>}
            valueText={`a = ${safeA}`} value={safeA} min={0} max={prime - 1} ariaPrefix="パラメータ a" onChange={setParamA}
          />

          <StepSlider id={sliderCId} label={<>評価点 <MathInline tex="c" />（<MathInline tex={`0 \\le c \\le ${prime - 1}`} />）</>} valueText={`c = ${safeC}`} value={safeC} min={0} max={prime - 1} ariaPrefix="評価点 c" onChange={setPointC} />

          <div className="p3-control-block">
            <div className="p3-btn-row">
              <button type="button" className={`p3-chip-btn is-sm${safeC === safeA ? ' is-active' : ''}`} aria-pressed={safeC === safeA} onClick={() => setPointC(safeA)}>
                c = a（{safeA}）で検査
              </button>
              <button type="button" className="p3-chip-btn is-sm is-reset" onClick={handleReset}>既定へ戻す（p=3, (X−1)³）</button>
            </div>
          </div>

          <StepSlider id={sliderKId} label={<>微分次数 <MathInline tex="k" />（<MathInline tex={`0 \\le k \\le ${model.deg}`} />）</>} valueText={`k = ${safeK}`} value={safeK} min={0} max={model.deg} ariaPrefix="微分次数 k" onChange={setOrderK} />
          <p className="p3-help-note">上段の棒グラフの各列と右の比較表は、クリックおよびキーボード矢印キー（連打対応）でも次数 k を切り替えられます。</p>
        </div>

        <div className="p3-card">
          <div className="p3-subhead">
            <span>選択次数 k = {safeK} の読取・展開</span>
            <span className={`p3-kind-tag ${model.allMatches ? 'is-exact' : 'is-warn'}`}>
              {model.allMatches ? `0≤j≤${model.deg} 照合一致` : '不一致あり'}
            </span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">通常微分・ハッセ微分・階乗（k = {safeK}）</dt>
              <dd className="hd-math-flow">
                <MathInline tex={`F^{(${safeK})}(${safeC}) = ${activeRow.ordinary},`} />
                <MathInline tex={`D^{(${safeK})}F(${safeC}) = ${activeRow.hasse},`} />
                <MathInline tex={`${safeK}! \\equiv ${activeRow.factMod}`} />
                <MathInline tex={`\\pmod{${prime}}`} />
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">定理 39.1 の関係式（k = {safeK}）</dt>
              <dd className="hd-math-flow is-primary">
                <MathInline tex={`F^{(${safeK})}(${safeC})`} />
                <MathInline tex={`= ${safeK}!\\,D^{(${safeK})}F(${safeC})`} />
                <MathInline tex={`\\equiv ${activeRow.factMod} \\cdot ${activeRow.hasse}`} />
                <MathInline tex={`\\equiv ${activeRow.rhsProd}`} />
                <MathInline tex={`\\pmod{${prime}}`} />
              </dd>
              <dd className="p3-readout-sub">
                独立計算した表示範囲 <MathInline tex={`0 \\le j \\le ${model.deg}`} />（選択中の <MathInline tex="p, F, c" />）で全項一致を確認
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key"><MathInline tex={`\\mathbb{F}_{${prime}}[X]`} /> での展開</dt>
              <dd className="hd-math-flow">
                <MathInline tex="F(X) =" />
                {model.polyTermsX.map((term, idx) => <MathInline key={`fx-${idx}`} tex={term} />)}
              </dd>
              <dd className="p3-readout-sub">
                定義式：{presetLabel(preset, prime, safeA, safeM, false)}
                {isP2X2p ? '（p=2 では −2 ≡ 0 mod 2 のため X² の項が消えて X⁴ + 1）' : ''}
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">テイラー展開 <MathInline tex={`F(${safeC}+T)`} /></dt>
              <dd className="hd-math-flow is-secondary">
                <MathInline tex={`F(${safeC}+T) =`} />
                {model.shiftTermsT.map((term, idx) => <MathInline key={`ft-${idx}`} tex={term} />)}
              </dd>
              <dd className="p3-readout-sub"><MathInline tex="T^j" /> の係数がそのまま <MathInline tex={`D^{(j)}F(${safeC})`} /></dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">定理 39.2：c = {safeC} の根の重複度</dt>
              <dd className={`p3-readout-val ${isRoot ? (ordCanDetect ? 'is-secondary' : 'is-warn') : 'is-primary'}`}>
                {isRoot ? `重複度 r = ${model.multiplicity}` : '重複度 0（根でない）'}
              </dd>
              <dd className="p3-readout-sub">
                {!isRoot ? (
                  <>
                    <MathInline tex={`F(${safeC})`} /> <MathInline tex={`= D^{(0)}F(${safeC})`} />{' '}
                    <MathInline tex={`= ${model.rows[0].hasse} \\ne 0`} /> のため根ではありません。
                  </>
                ) : ordCanDetect ? (
                  <>
                    最小非零次数 <MathInline tex={`r = ${model.multiplicity} < ${prime}`} />：
                    <MathInline tex={`D^{(${model.multiplicity})}F(${safeC}) = ${model.rows[model.multiplicity].hasse}`} />、通常微分でも検出可能。
                  </>
                ) : (
                  <>
                    最小非零次数 <MathInline tex={`r = ${model.multiplicity} \\ge ${prime}`} />：通常微分は{' '}
                    <MathInline tex={`0 \\le j \\le ${model.deg}`} /> で全 0、ハッセ微分{' '}
                    <MathInline tex={`D^{(${model.multiplicity})}F(${safeC}) = ${model.rows[model.multiplicity].hasse} \\ne 0`} /> が重複度を特定します。
                  </>
                )}
              </dd>
            </div>
          </dl>

          <div className="p3-subhead">
            <span>次数 <MathInline tex={`j = 0 \\dots ${model.deg}`} /> の比較表（<MathInline tex={`\\bmod ${prime}`} />）</span>
          </div>
          <div className="hd-table-wrap">
            <table className="hd-table" aria-label={`次数 j = 0 から ${model.deg} の通常微分とハッセ微分の比較表`}>
              <thead>
                <tr>
                  <th scope="col">j</th><th scope="col">j!</th><th scope="col">F⁽ʲ⁾(c)</th><th scope="col">D⁽ʲ⁾F(c)</th><th scope="col">判定・注記</th>
                </tr>
              </thead>
              <tbody>
                {model.rows.map((row) => {
                  const isSel = row.j === safeK, isFirst = row.j === model.firstHasseNonZero;
                  return (
                    <tr key={row.j} className={isSel ? 'is-selected' : undefined} onClick={() => setOrderK(row.j)}>
                      <td>
                        <button
                          ref={(el) => { rowBtnRefs.current[row.j] = el; }}
                          type="button"
                          className="hd-row-btn"
                          aria-label={`微分次数 k = ${row.j} を選択`}
                          aria-pressed={isSel}
                          onClick={(e) => { e.stopPropagation(); setOrderK(row.j); }}
                          onKeyDown={(e) => handleRowKey(e, row.j)}
                        >
                          {row.j}
                        </button>
                      </td>
                      <td className="p3-mono">{row.factMod}</td>
                      <td className="p3-mono">{row.ordinary}</td>
                      <td className="p3-mono">{row.hasse}</td>
                      <td>
                        {isFirst ? <span className="hd-tag is-mult">{isRoot ? `r=${row.j}` : '非根'}</span> : null}
                        {row.j >= prime ? <span className="hd-tag is-collapse">j≥p</span> : null}
                        <span className="p3-mono">{row.matches ? '✓' : '×'}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
