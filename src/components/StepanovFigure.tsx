import { useId, useMemo, useState } from 'react';
import { MathInline } from './Math';
import {
  CartesianPlot,
  PartThreeColumns,
  PartThreeFigure,
  PartThreePlotCard,
  clamp,
  type LegendItem,
  type PlotBand,
  type PlotGuideLine,
  type PlotMarker,
  type PlotSeries
} from './PartThreePlot';
import './StepanovFigure.css';

/* ============================================================================
 * ステパノフ法のパラメータ計算・有限体 F_q 上の二次指標和の精確計算
 * ============================================================================ */

const ODD_PRIMES = [11, 31, 101, 229, 1009, 4001, 10007, 65537] as const;
type OddPrime = (typeof ODD_PRIMES)[number];
const DEGREES = [1, 2, 3, 4, 5, 6, 7, 8] as const;
type DegreeD = (typeof DEGREES)[number];

const DEFAULT_Q: OddPrime = 1009;
const DEFAULT_D: DegreeD = 3;

const recommendedM = (q: OddPrime) => Math.floor(Math.sqrt(q));
const recommendedB = (m: number, d: DegreeD) => Math.ceil(m / 2) + 2 * d + 2;
const maxMForQ = (q: OddPrime) => 2 * Math.floor(Math.sqrt(q));
const maxBForMD = (m: number, d: DegreeD) => m + 4 * d + 8;

const parseClampedInt = (raw: string, fallback: number, lo: number, hi: number): number => {
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) ? clamp(Math.trunc(n), lo, hi) : clamp(Math.trunc(fallback), lo, hi);
};

function formatInt(val: number): string {
  if (!Number.isFinite(val)) return '—';
  const r = Math.trunc(val);
  const absStr = Math.abs(r).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return r < 0 ? `−${absStr}` : absStr;
}

const formatSignedInt = (val: number): string => {
  if (!Number.isFinite(val)) return '—';
  const r = Math.trunc(val);
  return r === 0 ? '0' : r > 0 ? `+${formatInt(r)}` : formatInt(r);
};

function formatIntTex(val: number): string {
  if (!Number.isFinite(val)) return '\\text{—}';
  const r = Math.trunc(val);
  const absStr = Math.abs(r).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '{,}');
  return r < 0 ? `-${absStr}` : absStr;
}

const formatSignedIntTex = (val: number): string => {
  if (!Number.isFinite(val)) return '\\text{—}';
  const r = Math.trunc(val);
  return r === 0 ? '0' : r > 0 ? `+${formatIntTex(r)}` : formatIntTex(r);
};

function formatCompactTick(v: number): string {
  if (!Number.isFinite(v)) return '';
  if (Math.abs(v) < 1e-9) return '0';
  const sign = v < 0 ? '−' : '';
  const av = Math.abs(v);
  if (av >= 1_000_000) {
    const m = av / 1_000_000;
    return `${sign}${Math.abs(m - Math.round(m)) < 1e-6 ? Math.round(m) : Number(m.toFixed(1))}M`;
  }
  if (av >= 1_000) {
    const k = av / 1_000;
    return `${sign}${Math.abs(k - Math.round(k)) < 1e-6 ? Math.round(k) : Number(k.toFixed(1))}k`;
  }
  return `${sign}${Math.round(av)}`;
}

function buildNiceYScale(rawMax: number): { readonly yDomain: readonly [number, number]; readonly yTicks: readonly number[] } {
  const safeMax = Math.max(1, Number.isFinite(rawMax) ? rawMax : 1);
  const roughStep = safeMax / 4;
  const pow10 = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const norm = roughStep / pow10;
  const niceNorm = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  const step = niceNorm * pow10;
  const yMax = Math.ceil(safeMax / step) * step;
  const ticks: number[] = [];
  for (let v = 0; v <= yMax + step * 1e-6; v += step) ticks.push(Math.round(v * 1e6) / 1e6);
  return { yDomain: [0, yMax], yTicks: ticks };
}

function buildIntXTicks(bMax: number): readonly number[] {
  const candidates = [1, 2, 5, 10, 20, 25, 50, 100, 150, 200] as const;
  const step = candidates.find((c) => c >= bMax / 4.8) ?? 200;
  const ticks: number[] = [1];
  for (let v = step; v <= bMax; v += step) {
    if (v - 1 >= step * 0.6) ticks.push(v);
  }
  if (bMax - ticks[ticks.length - 1] >= step * 0.6) ticks.push(bMax);
  return ticks;
}

interface CharSumResult {
  readonly sum: number;
  readonly absSum: number;
  readonly nPlus: number;
  readonly nMinus: number;
  readonly zRoots: number;
}

const CHAR_SUM_CACHE = new Map<string, CharSumResult>();

/** 奇素数 q の平方集合を列挙し、x^d mod q を逐次整数計算して S = Σ χ_2(x^d + 1) を厳密算出 */
function computeCharSum(q: OddPrime, d: DegreeD): CharSumResult {
  const key = `${q}:${d}`;
  const cached = CHAR_SUM_CACHE.get(key);
  if (cached) return cached;

  const isSquare = new Uint8Array(q);
  const half = (q - 1) / 2;
  for (let y = 1; y <= half; y += 1) isSquare[(y * y) % q] = 1;

  let nPlus = 0;
  let nMinus = 0;
  let zRoots = 0;
  for (let x = 0; x < q; x += 1) {
    let pow = 1;
    for (let step = 0; step < d; step += 1) pow = (pow * x) % q;
    const val = (pow + 1) % q;
    if (val === 0) zRoots += 1;
    else if (isSquare[val] === 1) nPlus += 1;
    else nMinus += 1;
  }

  const sum = nPlus - nMinus;
  const result: CharSumResult = { sum, absSum: Math.abs(sum), nPlus, nMinus, zRoots };
  CHAR_SUM_CACHE.set(key, result);
  return result;
}

interface StepanovMetrics {
  readonly a: number;
  readonly U: number;
  readonly E: number;
  readonly diff: number;
  readonly feasible: boolean;
  readonly D: number;
  readonly floorDByM: number;
  readonly B: number;
  readonly bOverSqrtQ: number;
  readonly exceedsTrivial: boolean;
}

function computeStepanovMetrics(q: OddPrime, d: DegreeD, m: number, b: number): StepanovMetrics {
  const safeM = Math.max(1, m);
  const a = (q - 1) / 2;
  const U = 2 * a * b;
  const E = safeM * (a + b - 1) + ((d - 1) * safeM * (safeM - 1)) / 2;
  const diff = U - E;
  const D = a - 1 + q * (b - 1) + a * d;
  const floorDByM = Math.floor(D / safeM);
  const B = 2 * floorDByM - q + d;
  return { a, U, E, diff, feasible: U > E, D, floorDByM, B, bOverSqrtQ: B / Math.sqrt(q), exceedsTrivial: B > q };
}

/* ============================================================================
 * メイン図解コンポーネント（fig-35-01）
 * ============================================================================ */

export function StepanovFigure() {
  const sliderMId = useId();
  const sliderBId = useId();

  const [q, setQ] = useState<OddPrime>(DEFAULT_Q);
  const [d, setD] = useState<DegreeD>(DEFAULT_D);
  const [m, setM] = useState<number>(() => recommendedM(DEFAULT_Q));
  const [b, setB] = useState<number>(() => recommendedB(recommendedM(DEFAULT_Q), DEFAULT_D));

  const sqrtQ = Math.sqrt(q);
  const sqrtQFloor = Math.floor(sqrtQ);
  const mMax = maxMForQ(q);
  const safeM = clamp(Math.trunc(m), 1, mMax);
  const bMax = maxBForMD(safeM, d);
  const safeB = clamp(Math.trunc(b), 1, bMax);
  const recM = recommendedM(q);
  const recB = recommendedB(recM, d);

  // (q, d) のみでメモ化した真の指標和 S と N_+, N_-, Z
  const charSum = useMemo(() => computeCharSum(q, d), [q, d]);
  const current = useMemo(() => computeStepanovMetrics(q, d, safeM, safeB), [q, d, safeM, safeB]);

  const handleSelectQ = (nextQ: OddPrime) => {
    const nextM = recommendedM(nextQ);
    setQ(nextQ);
    setM(nextM);
    setB(recommendedB(nextM, d));
  };

  const handleSelectD = (nextD: DegreeD) => {
    const nextM = recommendedM(q);
    setD(nextD);
    setM(nextM);
    setB(recommendedB(nextM, nextD));
  };

  const handleChangeM = (nextM: number) => {
    const clampedM = clamp(Math.trunc(nextM), 1, mMax);
    setM(clampedM);
    setB((prev) => clamp(Math.trunc(prev), 1, maxBForMD(clampedM, d)));
  };

  const handleChangeB = (nextB: number) => setB(clamp(Math.trunc(nextB), 1, bMax));
  const handleRestoreRecommended = () => { setM(recM); setB(recB); };
  const handleResetDefault = () => {
    const defM = recommendedM(DEFAULT_Q);
    setQ(DEFAULT_Q);
    setD(DEFAULT_D);
    setM(defM);
    setB(recommendedB(defM, DEFAULT_D));
  };

  // b に依らないグラフ曲線・成立区間・軸スケールを算出
  const curveData = useMemo(() => {
    const a = (q - 1) / 2;
    const uPoints: Array<readonly [number, number]> = [];
    const ePoints: Array<readonly [number, number]> = [];
    const bFeasiblePoints: Array<readonly [number, number]> = [];
    let minFeasibleB: number | null = null;
    let maxU = 0;
    let maxE = 0;
    let maxFeasibleB = 0;

    for (let k = 1; k <= bMax; k += 1) {
      const mtr = computeStepanovMetrics(q, d, safeM, k);
      uPoints.push([k, mtr.U]);
      ePoints.push([k, mtr.E]);
      if (mtr.U > maxU) maxU = mtr.U;
      if (mtr.E > maxE) maxE = mtr.E;
      if (mtr.feasible) {
        if (minFeasibleB === null) minFeasibleB = k;
        bFeasiblePoints.push([k, mtr.B]);
        if (mtr.B > maxFeasibleB) maxFeasibleB = mtr.B;
      }
    }

    const slopeDiff = 2 * a - safeM;
    const interceptC = safeM * (a - 1) + ((d - 1) * safeM * (safeM - 1)) / 2;
    const bCross = slopeDiff > 0 ? interceptC / slopeDiff : Number.POSITIVE_INFINITY;
    const xPad = Math.max(0.6, (bMax - 1) * 0.03);
    const xDomain: readonly [number, number] = [Math.max(0.4, 1 - xPad), bMax + xPad];
    const xTicks = buildIntXTicks(bMax);

    const bands: PlotBand[] = [];
    if (minFeasibleB === null) {
      bands.push({ id: 'zone-fail', x0: xDomain[0], x1: xDomain[1], color: 'rose' });
    } else {
      const splitX = clamp(bCross, xDomain[0], xDomain[1]);
      if (splitX > xDomain[0]) bands.push({ id: 'zone-fail', x0: xDomain[0], x1: splitX, color: 'rose' });
      if (xDomain[1] > splitX) bands.push({ id: 'zone-ok', x0: splitX, x1: xDomain[1], color: 'secondary' });
    }

    const leftScale = buildNiceYScale(Math.max(maxU, maxE, 10) * 1.1);
    const leftSeries: PlotSeries[] = [
      { id: 'u-line', points: uPoints, color: 'primary', strokeWidth: 2.3 },
      { id: 'e-line', points: ePoints, color: 'rose', strokeWidth: 2.1, dash: '6 3' }
    ];

    const rightScale = buildNiceYScale(Math.max(maxFeasibleB, charSum.absSum, q, 10) * 1.12);
    const rightYMax = rightScale.yDomain[1];
    const showQLabel = q / rightYMax <= 0.84 && (q - charSum.absSum) / rightYMax >= 0.14;
    const rightSeries: PlotSeries[] =
      bFeasiblePoints.length >= 2 ? [{ id: 'b-curve', points: bFeasiblePoints, color: 'primary', strokeWidth: 2.3 }] : [];
    const rightHLines: PlotGuideLine[] = [
      { id: 'abs-s', value: charSum.absSum, color: 'violet', strokeWidth: 1.85, dash: '6 3', opacity: 0.92, label: `|S|=${formatInt(charSum.absSum)}` },
      { id: 'trivial-q', value: q, color: 'muted', strokeWidth: 1.3, dash: '2.5 3', opacity: 0.8, ...(showQLabel ? { label: `q=${formatInt(q)}` } : {}) }
    ];

    return {
      minFeasibleB,
      feasibleCount: bFeasiblePoints.length,
      singleFeasiblePt: bFeasiblePoints.length === 1 ? bFeasiblePoints[0] : null,
      xDomain,
      xTicks,
      bands,
      leftScale,
      leftSeries,
      rightScale,
      rightSeries,
      rightHLines
    };
  }, [q, d, safeM, bMax, charSum.absSum]);

  const selVLineLeft: readonly PlotGuideLine[] = [{ id: 'sel-b-l', value: safeB, color: 'amber', strokeWidth: 1.5, dash: '4 3', label: `b=${safeB}` }];
  const selVLineRight: readonly PlotGuideLine[] = [{ id: 'sel-b-r', value: safeB, color: 'amber', strokeWidth: 1.5, dash: '4 3', label: `b=${safeB}` }];
  const leftMarkers: readonly PlotMarker[] = [
    { id: 'u-cur', x: safeB, y: current.U, color: 'primary', kind: 'dot', radius: 4.5 },
    { id: 'e-cur', x: safeB, y: current.E, color: 'rose', kind: 'ring', radius: 4.5 }
  ];
  const rightMarkers: PlotMarker[] = [];
  if (curveData.singleFeasiblePt && curveData.singleFeasiblePt[0] !== safeB) {
    rightMarkers.push({ id: 'b-single', x: curveData.singleFeasiblePt[0], y: curveData.singleFeasiblePt[1], color: 'primary', kind: 'dot', radius: 4.5 });
  }
  if (current.feasible) {
    rightMarkers.push({ id: 'b-cur', x: safeB, y: current.B, color: current.exceedsTrivial ? 'amber' : 'primary', kind: 'diamond', radius: 4.8 });
  }

  const leftLegend: readonly LegendItem[] = [
    { id: 'u', kind: 'line', color: 'primary', label: <MathInline tex="U = 2ab" /> },
    { id: 'e', kind: 'dashed', color: 'rose', label: <>方程式上限 <MathInline tex="E" /></> },
    { id: 'ok', kind: 'band', color: 'secondary', label: <>成立域 <MathInline tex="U > E" /></> },
    { id: 'ng', kind: 'band', color: 'rose', label: <>非成立域 <MathInline tex="U \le E" /></> },
    { id: 'cur', kind: 'dashed', color: 'amber', label: <>選択 <MathInline tex={`b = ${safeB}`} /></> }
  ];
  const rightLegend: readonly LegendItem[] = [
    { id: 'b', kind: 'line', color: 'primary', label: <>上界 <MathInline tex="B(b)" />（成立域のみ）</> },
    { id: 's', kind: 'dashed', color: 'violet', label: <>実測 <MathInline tex={`|S| = ${formatIntTex(charSum.absSum)}`} /></> },
    { id: 'q', kind: 'dotted', color: 'muted', label: <>自明界 <MathInline tex={`q = ${formatIntTex(q)}`} /></> },
    { id: 'ok', kind: 'band', color: 'secondary', label: <>成立域 <MathInline tex="U > E" /></> },
    { id: 'ng', kind: 'band', color: 'rose', label: <>保証なし <MathInline tex="U \le E" /></> }
  ];

  const bOverSqrtQStr = current.bOverSqrtQ.toFixed(2);
  const absSOverSqrtQStr = (charSum.absSum / sqrtQ).toFixed(2);
  const sqrtQStr = sqrtQ.toFixed(2);

  return (
    <PartThreeFigure
      ariaLabel="図35.1 ステパノフ法のパラメータの釣り合い対話図解"
      title={<>図 35.1　ステパノフ法のパラメータの釣り合い（<MathInline tex={`\\mathbb{F}_{${q}},\\; f(X)=X^{${d}}+1`} />）</>}
      subtitle={
        <>
          奇素数 <MathInline tex={`q = ${q}`} />・無平方多項式 <MathInline tex={`f(X) = X^{${d}} + 1`} />（<MathInline tex={`a = e = ${current.a}`} /> 固定）で重複度 <MathInline tex="m" /> と次数パラメータ <MathInline tex="b" /> を動かし、線形系の存在条件 <MathInline tex="U > E" /> と指標和の上界 <MathInline tex="B" /> の釣り合いを実測値 <MathInline tex="|S|" /> と比較します。
        </>
      }
      toolbar={
        <div className="p3-toolbar">
          <div className="p3-toolbar-top">
            <span className="p3-toolbar-label">
              現在：<MathInline tex={`q = ${q},\\; d = ${d},\\; m = ${safeM},\\; b = ${safeB}`} />
            </span>
            <div className="p3-toolbar-actions">
              {!current.feasible ? (
                <span className="p3-status-pill is-warn">U ≤ E（この方法では非零解の保証なし）</span>
              ) : current.exceedsTrivial ? (
                <span className="p3-status-pill is-amber">U &gt; E 成立・ただし B &gt; q（自明界超え）</span>
              ) : (
                <span className="p3-status-pill is-ok">U &gt; E 成立・自明界以下（B ≤ q）</span>
              )}
            </div>
          </div>
        </div>
      }
      disclaimer="注意：本図は有限個の奇素数 q と f(X) = X^d + 1（1 ≤ d ≤ 8）に対する具体例の数値確認であり、一般的な証明の代わりにはなりません。厳密な証明は本文の定理 34.2・定理 35.1 を参照してください。"
    >
      <PartThreeColumns placement="top" ratio="1:1">
        <PartThreePlotCard
          heading={<>未知数 <MathInline tex="U" /> と方程式上限 <MathInline tex="E" />（横軸 <MathInline tex="b" />）</>}
          note={curveData.minFeasibleB !== null ? `成立域：b = ${curveData.minFeasibleB}..${bMax}（${curveData.feasibleCount} 点）` : `1..${bMax} 内に成立点なし`}
          legend={leftLegend}
        >
          <CartesianPlot
            ariaLabel={`横軸 b（1 から ${bMax}）に対する未知数 U と方程式上限 E の直線比較`}
            xDomain={curveData.xDomain}
            yDomain={curveData.leftScale.yDomain}
            xTicks={curveData.xTicks}
            yTicks={curveData.leftScale.yTicks}
            formatYTick={formatCompactTick}
            xLabel={`次数パラメータ b（1 .. ${bMax}）`}
            yLabel="個数 U, E"
            bands={curveData.bands}
            vLines={selVLineLeft}
            series={curveData.leftSeries}
            markers={leftMarkers}
          />
          <div className="st-inspect-bar" aria-live="polite">
            <span className="p3-mono">b={safeB}：U={formatInt(current.U)} / E={formatInt(current.E)}</span>
            <span className={`st-inspect-detail ${current.feasible ? 'is-ok' : 'is-warn'}`}>
              {current.feasible ? `U−E = ${formatSignedInt(current.diff)}（成立）` : `U−E = ${formatSignedInt(current.diff)}（保証なし）`}
            </span>
          </div>
        </PartThreePlotCard>

        <PartThreePlotCard
          heading={<>指標和の上界 <MathInline tex="B" /> と実測 <MathInline tex="|S|" />（横軸 <MathInline tex="b" />）</>}
          note={
            curveData.feasibleCount === 0
              ? '表示域内に成立点なし（B 未描画）'
              : curveData.feasibleCount === 1
                ? `成立点は b = ${curveData.minFeasibleB} の 1 点のみ`
                : `B は成立域 b ≥ ${curveData.minFeasibleB} のみ描画`
          }
          legend={rightLegend}
        >
          <CartesianPlot
            ariaLabel={`横軸 b（1 から ${bMax}）に対する指標和の上界 B（成立域のみ）と実測 |S| および自明界 q の比較`}
            xDomain={curveData.xDomain}
            yDomain={curveData.rightScale.yDomain}
            xTicks={curveData.xTicks}
            yTicks={curveData.rightScale.yTicks}
            formatYTick={formatCompactTick}
            xLabel={`次数パラメータ b（1 .. ${bMax}）`}
            yLabel="値 B, |S|, q"
            bands={curveData.bands}
            hLines={curveData.rightHLines}
            vLines={selVLineRight}
            series={curveData.rightSeries}
            markers={rightMarkers}
          />
          <div className="st-inspect-bar" aria-live="polite">
            <span className="p3-mono">
              {current.feasible ? `b=${safeB}：B=${formatInt(current.B)}（|S|=${formatInt(charSum.absSum)}）` : `b=${safeB}：U ≤ E のため B 未適用`}
            </span>
            <span className={`st-inspect-detail ${!current.feasible ? 'is-warn' : current.exceedsTrivial ? 'is-amber' : 'is-ok'}`}>
              {!current.feasible ? 'この方法では保証なし' : current.exceedsTrivial ? 'B > q（自明界超え）' : `|S| ≤ B ≤ q（B/√q ≈ ${bOverSqrtQStr}）`}
            </span>
          </div>
        </PartThreePlotCard>
      </PartThreeColumns>

      <PartThreeColumns placement="bottom" ratio="1:1">
        <div className="p3-card">
          <h5 className="p3-card-title">
            操作：奇素数 <MathInline tex="q" />・次数 <MathInline tex="d" />・パラメータ <MathInline tex="m, b" />
          </h5>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>奇素数 <MathInline tex="q" />（<MathInline tex={`a = e = (q-1)/2 = ${current.a}`} />）</span>
              <span className="p3-mono">q = {formatInt(q)}</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="奇素数 q の選択">
              {ODD_PRIMES.map((qVal) => (
                <button key={qVal} type="button" className={`p3-chip-btn is-sm${qVal === q ? ' is-active' : ''}`} aria-pressed={qVal === q} onClick={() => handleSelectQ(qVal)}>
                  {qVal}
                </button>
              ))}
            </div>
          </div>

          <div className="p3-control-block">
            <div className="p3-control-label">
              <span>多項式 <MathInline tex="f(X) = X^d + 1" /> の次数 <MathInline tex="d" />（<MathInline tex="d < q" /> で無平方）</span>
              <span className="p3-mono">d = {d}</span>
            </div>
            <div className="p3-btn-row" role="group" aria-label="次数 d の選択">
              {DEGREES.map((dVal) => (
                <button key={dVal} type="button" className={`p3-chip-btn is-sm${dVal === d ? ' is-active' : ''}`} aria-pressed={dVal === d} onClick={() => handleSelectD(dVal)}>
                  d={dVal}
                </button>
              ))}
            </div>
          </div>

          <div className="p3-control-block">
            <label htmlFor={sliderMId} className="p3-control-label">
              <span>重複度 <MathInline tex="m" />（<MathInline tex={`1 \\le m \\le 2\\lfloor\\sqrt{q}\\rfloor = ${mMax}`} />）</span>
              <span className="p3-mono">m = {safeM}</span>
            </label>
            <input id={sliderMId} type="range" className="p3-slider" min={1} max={mMax} step={1} value={safeM} onChange={(e) => handleChangeM(parseClampedInt(e.target.value, safeM, 1, mMax))} />
            <div className="p3-slider-scale"><span>1</span><span>推奨 {recM}</span><span>{mMax}</span></div>
          </div>

          <div className="p3-control-block">
            <label htmlFor={sliderBId} className="p3-control-label">
              <span>次数パラメータ <MathInline tex="b" />（<MathInline tex={`1 \\le b \\le m+4d+8 = ${bMax}`} />）</span>
              <span className="p3-mono">b = {safeB}</span>
            </label>
            <input id={sliderBId} type="range" className="p3-slider" min={1} max={bMax} step={1} value={safeB} onChange={(e) => handleChangeB(parseClampedInt(e.target.value, safeB, 1, bMax))} />
            <div className="p3-slider-scale"><span>1</span><span>最小成立 {curveData.minFeasibleB ?? 'なし'}</span><span>{bMax}</span></div>
          </div>

          <div className="p3-control-block">
            <div className="p3-btn-row">
              <button type="button" className="p3-chip-btn is-sm" onClick={handleRestoreRecommended}>
                推奨値へ戻す（m={recM}, b={recB}）
              </button>
              <button
                type="button"
                className="p3-chip-btn is-sm st-action-btn"
                disabled={curveData.minFeasibleB === null}
                onClick={() => { if (curveData.minFeasibleB !== null) handleChangeB(curveData.minFeasibleB); }}
              >
                最小成立 b へ移動（{curveData.minFeasibleB !== null ? `b=${curveData.minFeasibleB}` : '範囲外'}）
              </button>
              <button type="button" className="p3-chip-btn is-sm is-reset" onClick={handleResetDefault}>
                既定例（q=1009, d=3）
              </button>
            </div>
          </div>

          <p className="p3-help-note">
            <MathInline tex="q, d" /> を変えると推奨値 <MathInline tex="m = \lfloor\sqrt{q}\rfloor" />・<MathInline tex="b = \lceil m/2\rceil + 2d + 2" /> に戻り、<MathInline tex="m" /> を変えると <MathInline tex="b" /> は有効範囲内に保たれます。
          </p>
        </div>

        <div className="p3-card">
          <div className="p3-subhead">
            <span>線形系・次数上界の読取</span>
            <span className={`p3-kind-tag ${!current.feasible ? 'is-warn' : current.exceedsTrivial ? 'is-amber' : 'is-exact'}`}>
              {!current.feasible ? 'U ≤ E 保証なし' : current.exceedsTrivial ? '成立（B > q）' : '成立（B ≤ q）'}
            </span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row">
              <dt className="p3-readout-key">固定値・基準</dt>
              <dd className="st-math-flow">
                <MathInline tex="a = e" />
                <MathInline tex="= (q-1)/2" />
                <MathInline tex={`= ${formatIntTex(current.a)},`} />
                <MathInline tex={`\\lfloor\\sqrt{q}\\rfloor = ${sqrtQFloor}`} />
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">未知数 <MathInline tex="U" /> と方程式上限 <MathInline tex="E" /></dt>
              <dd className="st-math-flow is-primary">
                <MathInline tex="U = 2ab" />
                <MathInline tex={`= ${formatIntTex(current.U)}`} />
              </dd>
              <dd className="st-math-flow">
                <MathInline tex="E = m(a+b-1)" />
                <MathInline tex="+ (d-1)m(m-1)/2" />
                <MathInline tex={`= ${formatIntTex(current.E)}`} />
              </dd>
              <dd className={`st-math-flow ${current.feasible ? 'is-secondary' : 'is-warn'}`}>
                <MathInline tex="U - E" />
                <MathInline tex={`= ${formatSignedIntTex(current.diff)}`} />
              </dd>
              <dd className="p3-readout-sub">
                {current.feasible
                  ? '次元比較で非零の係数組が存在します。本文の不消滅の証明と合わせて補助多項式も非零と分かります。'
                  : 'U ≤ E です。非零多項式が不存在とは言えませんが、この方法の次元比較だけでは存在を保証できません。'}
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">多項式の次数上界 <MathInline tex="D" /></dt>
              <dd className="st-math-flow">
                <MathInline tex="D = a-1" />
                <MathInline tex="+ q(b-1)" />
                <MathInline tex="+ ed" />
                <MathInline tex={`= ${formatIntTex(current.D)}`} />
              </dd>
              <dd className="p3-readout-sub">
                <MathInline tex={`\\lfloor D/m\\rfloor = ${formatIntTex(current.floorDByM)}`} />（<MathInline tex={`m = ${safeM}`} />）
              </dd>
            </div>

            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">指標和の上界 <MathInline tex="B" /> と <MathInline tex="B/\sqrt{q}" /></dt>
              {current.feasible ? (
                <>
                  <dd className={`st-math-flow ${current.exceedsTrivial ? 'is-amber' : 'is-secondary'}`}>
                    <MathInline tex="B = 2\lfloor D/m\rfloor" />
                    <MathInline tex="- q + d" />
                    <MathInline tex={`= ${formatIntTex(current.B)},`} />
                    <MathInline tex="B/\sqrt{q}" />
                    <MathInline tex={`\\approx ${bOverSqrtQStr}`} />
                  </dd>
                  <dd className="p3-readout-sub">
                    {current.exceedsTrivial
                      ? `選択中の組で B = ${formatInt(current.B)} > q = ${formatInt(q)}（自明界超え）。m を固定すると、条件を満たす最小の b で B が最小になります。それでも q を超える場合があります。`
                      : `選択中の組で |S| = ${formatInt(charSum.absSum)} ≤ B = ${formatInt(current.B)} ≤ q = ${formatInt(q)}（自明界 q 以下）。`}
                  </dd>
                </>
              ) : (
                <>
                  <dd className="p3-readout-val is-warn">保証なし（U ≤ E）</dd>
                  <dd className="p3-readout-sub">
                    U ≤ E のため上界 B は適用できません（参考式値 2⌊D/m⌋−q+d = {formatInt(current.B)}）。
                  </dd>
                </>
              )}
            </div>
          </dl>

          <div className="p3-subhead">
            <span><MathInline tex={`\\mathbb{F}_{${q}}`} /> 上の直接計算（<MathInline tex={`f(X)=X^{${d}}+1`} />）</span>
            <span className="p3-kind-tag is-approx">全 {formatInt(q)} 元で精確算出</span>
          </div>

          <dl className="p3-readout-list">
            <div className="p3-readout-row is-highlight">
              <dt className="p3-readout-key">真の指標和 <MathInline tex="S" /> と <MathInline tex="|S|" /></dt>
              <dd className="st-math-flow is-primary">
                <MathInline tex={`S = \\sum_{x\\in\\mathbb{F}_{${q}}}`} />
                <MathInline tex={`\\chi_2(x^{${d}}+1)`} />
                <MathInline tex={`= ${formatSignedIntTex(charSum.sum)}`} />
                <MathInline tex={`(|S| = ${formatIntTex(charSum.absSum)})`} />
              </dd>
              <dd className="p3-readout-sub">
                <MathInline tex={`|S|/\\sqrt{q} \\approx ${absSOverSqrtQStr}`} />（<MathInline tex={`\\sqrt{q} \\approx ${sqrtQStr}`} />）
              </dd>
            </div>

            <div className="p3-readout-row">
              <dt className="p3-readout-key">内訳（平方 <MathInline tex="N_+" />・非平方 <MathInline tex="N_-" />・根数 <MathInline tex="Z" />）</dt>
              <dd className="st-math-flow">
                <MathInline tex={`N_+ = ${formatIntTex(charSum.nPlus)},`} />
                <MathInline tex={`N_- = ${formatIntTex(charSum.nMinus)},`} />
                <MathInline tex={`Z = ${formatIntTex(charSum.zRoots)}`} />
              </dd>
              <dd className="st-math-flow">
                <MathInline tex="N_+ + N_- + Z" />
                <MathInline tex={`= ${formatIntTex(charSum.nPlus + charSum.nMinus + charSum.zRoots)}`} />
                <MathInline tex="= q," />
                <MathInline tex="N_+ - N_-" />
                <MathInline tex={`= ${formatSignedIntTex(charSum.nPlus - charSum.nMinus)}`} />
                <MathInline tex="= S" />
              </dd>
              <dd className="p3-readout-sub">
                表示中の組 <MathInline tex={`(q, d) = (${q}, ${d})`} /> の検算
                {current.feasible ? (
                  <>
                    ・選択 <MathInline tex={`(m, b) = (${safeM}, ${safeB})`} /> で{' '}
                    <MathInline tex={`|S| = ${formatIntTex(charSum.absSum)}`} />{' '}
                    <MathInline tex={`\\le B = ${formatIntTex(current.B)}`} />
                  </>
                ) : null}
              </dd>
            </div>
          </dl>
        </div>
      </PartThreeColumns>
    </PartThreeFigure>
  );
}
