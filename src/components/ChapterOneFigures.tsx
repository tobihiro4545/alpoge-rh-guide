import { useMemo, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { approxLi, approxXOverLogX, exactPi } from '../utils/primeMath';
import { MathInline } from './Math';
import './ChapterOneFigures.css';

/* ============================================================================
 * 共通ユーティリティ（8点ガウス＝ルジャンドル求積・見やすい軸目盛り）
 * ========================================================================== */

const GL8_NODES = [
  -0.9602898564975363,
  -0.7966664774136267,
  -0.525532409916329,
  -0.1834346424956498,
  0.1834346424956498,
  0.525532409916329,
  0.7966664774136267,
  0.9602898564975363
];

const GL8_WEIGHTS = [
  0.1012285362903763,
  0.2223810344533745,
  0.3137066458778873,
  0.362683783378362,
  0.362683783378362,
  0.3137066458778873,
  0.2223810344533745,
  0.1012285362903763
];

function integrateGL8(fn: (t: number) => number, a: number, b: number): number {
  if (b <= a) return 0;
  const mid = 0.5 * (a + b);
  const half = 0.5 * (b - a);
  let acc = 0;
  for (let i = 0; i < GL8_NODES.length; i += 1) {
    acc += GL8_WEIGHTS[i] * fn(mid + half * GL8_NODES[i]);
  }
  return half * acc;
}

function buildNiceTicks(maxVal: number, targetCount = 4): number[] {
  if (maxVal <= 0) return [0];
  const rawStep = maxVal / targetCount;
  const exp = Math.floor(Math.log10(rawStep));
  const base = Math.pow(10, exp);
  const norm = rawStep / base;
  let niceNorm = 1;
  if (norm <= 1.2) niceNorm = 1;
  else if (norm <= 2.2) niceNorm = 2;
  else if (norm <= 3.5) niceNorm = 2.5;
  else if (norm <= 6.5) niceNorm = 5;
  else niceNorm = 10;

  const step = niceNorm * base;
  const ticks: number[] = [0];
  for (let v = step; v <= maxVal + step * 1e-6; v += step) {
    ticks.push(Number(v.toFixed(6)));
  }
  return ticks;
}

function formatTick(v: number): string {
  if (Math.abs(v) < 1e-9) return '0';
  if (Math.abs(v - Math.round(v)) < 1e-6) return String(Math.round(v));
  if (Math.abs(v * 10 - Math.round(v * 10)) < 1e-5) return v.toFixed(1);
  return v.toFixed(2);
}

/* ============================================================================
 * 対話型図解 2.1：面積分解としてのアーベルの部分和分
 * ========================================================================== */

type AbelFuncId = 'log1p' | 'linear' | 'sqrt1p' | 'quad';
type AbelSeqPresetId = 'primes' | 'ones' | 'mangoldt' | 'steps' | 'custom';

interface AbelFuncOption {
  id: AbelFuncId;
  label: string;
  tex: string;
  derivTex: string;
  evalF: (t: number) => number;
  evalFp: (t: number) => number;
}

const ABEL_FUNCTIONS: AbelFuncOption[] = [
  {
    id: 'log1p',
    label: 'log(t + 1)',
    tex: 'f(t) = \\log(t + 1)',
    derivTex: "f'(t) = \\frac{1}{t + 1}",
    evalF: (t) => Math.log(t + 1),
    evalFp: (t) => 1 / (t + 1)
  },
  {
    id: 'linear',
    label: '0.5t + 0.5',
    tex: 'f(t) = 0.5t + 0.5',
    derivTex: "f'(t) = 0.5",
    evalF: (t) => 0.5 * t + 0.5,
    evalFp: () => 0.5
  },
  {
    id: 'sqrt1p',
    label: '√(t + 1)',
    tex: 'f(t) = \\sqrt{t + 1}',
    derivTex: "f'(t) = \\frac{1}{2\\sqrt{t + 1}}",
    evalF: (t) => Math.sqrt(t + 1),
    evalFp: (t) => 1 / (2 * Math.sqrt(t + 1))
  },
  {
    id: 'quad',
    label: '0.12t² + 0.4',
    tex: 'f(t) = 0.12t^2 + 0.4',
    derivTex: "f'(t) = 0.24t",
    evalF: (t) => 0.12 * t * t + 0.4,
    evalFp: (t) => 0.24 * t
  }
];

interface AbelSeqPreset {
  id: Exclude<AbelSeqPresetId, 'custom'>;
  label: string;
  note: string;
  values: number[];
}

const ABEL_SEQ_PRESETS: AbelSeqPreset[] = [
  {
    id: 'primes',
    label: '素数の指示関数',
    note: 'A(t) = π(t)',
    values: [0, 1, 1, 0, 1, 0, 1, 0]
  },
  {
    id: 'ones',
    label: '定数列（すべて 1）',
    note: 'A(t) = ⌊t⌋',
    values: [1, 1, 1, 1, 1, 1, 1, 1]
  },
  {
    id: 'mangoldt',
    label: 'マンゴルト Λ(n)',
    note: 'A(t) = ψ(t)',
    values: [0, Math.log(2), Math.log(3), Math.log(2), Math.log(5), 0, Math.log(7), Math.log(2)]
  },
  {
    id: 'steps',
    label: '起伏のある例',
    note: '異なる段差の例',
    values: [0.5, 1.25, 0.5, 1.5, 0.75, 1.0, 1.25, 0.75]
  }
];

const ABEL_X_PRESETS = [3, 5, 5.4, 7.5, 8];
const MAX_ABEL_N = 8;

interface AbelPiece {
  id: string;
  kind: 'sum' | 'int';
  x: number;
  y: number;
  width: number;
  height: number;
  shortLabel: string;
  area: number;
  title: string;
  formulaText: string;
}

export function AbelFigure() {
  const [xVal, setXVal] = useState<number>(5.4);
  const [funcId, setFuncId] = useState<AbelFuncId>('log1p');
  const [seqPreset, setSeqPreset] = useState<AbelSeqPresetId>('primes');
  const [seq, setSeq] = useState<number[]>(() => [...ABEL_SEQ_PRESETS[0].values]);
  const [activePieceId, setActivePieceId] = useState<string | null>(null);

  const selectedFunc = useMemo(
    () => ABEL_FUNCTIONS.find((item) => item.id === funcId) ?? ABEL_FUNCTIONS[0],
    [funcId]
  );

  const handleSelectSeqPreset = (preset: AbelSeqPreset) => {
    setSeqPreset(preset.id);
    setSeq([...preset.values]);
    setActivePieceId(null);
  };

  const handleAdjustTerm = (index: number, delta: number) => {
    setSeqPreset('custom');
    setSeq((prev) =>
      prev.map((val, idx) => {
        if (idx !== index) return val;
        const next = Math.round((val + delta) * 100) / 100;
        return Math.max(0, Math.min(3, next));
      })
    );
  };

  const model = useMemo(() => {
    const N = Math.floor(xVal + 1e-9);
    const partialSums: number[] = [0];
    for (let n = 1; n <= MAX_ABEL_N; n += 1) {
      partialSums.push(partialSums[n - 1] + seq[n - 1]);
    }

    const fx = selectedFunc.evalF(xVal);
    const Ax = partialSums[N];
    const rectArea = Ax * fx;

    let sumArea = 0;
    for (let n = 1; n <= N; n += 1) {
      sumArea += seq[n - 1] * selectedFunc.evalF(n);
    }

    // 各区間 [k, k+1] と端数区間 [N, x] 上の積分 ∫ A(t) f'(t) dt を独立に8点ガウス求積で計算
    let integralNumerical = 0;
    for (let k = 1; k < N; k += 1) {
      if (partialSums[k] > 0) {
        integralNumerical += partialSums[k] * integrateGL8(selectedFunc.evalFp, k, k + 1);
      }
    }
    if (xVal > N + 1e-9 && partialSums[N] > 0) {
      integralNumerical += partialSums[N] * integrateGL8(selectedFunc.evalFp, N, xVal);
    }

    const combinedArea = sumArea + integralNumerical;
    const verifyDiff = Math.abs(combinedArea - rectArea);

    // SVG 座標設定（viewBox: 0 0 500 328）
    const plotLeft = 60;
    const plotRight = 474;
    const plotTop = 36;
    const plotBottom = 270;
    const plotW = plotRight - plotLeft;
    const plotH = plotBottom - plotTop;

    const uDomain = Math.max(fx * 1.15, 0.5);
    const vDomain = Math.max(Ax * 1.2, 1.0);

    const toX = (u: number) => plotLeft + (u / uDomain) * plotW;
    const toY = (v: number) => plotBottom - (v / vDomain) * plotH;

    const sumPieces: AbelPiece[] = [];
    for (let n = 1; n <= N; n += 1) {
      const an = seq[n - 1];
      if (an <= 1e-9) continue;
      const fn = selectedFunc.evalF(n);
      const yTop = toY(partialSums[n]);
      const yBot = toY(partialSums[n - 1]);
      const w = toX(fn) - plotLeft;
      const h = yBot - yTop;
      const pieceArea = an * fn;
      sumPieces.push({
        id: `sum-${n}`,
        kind: 'sum',
        x: plotLeft,
        y: yTop,
        width: w,
        height: h,
        shortLabel: `n=${n}`,
        area: pieceArea,
        title: `離散和の短冊（n = ${n}）`,
        formulaText: `a_${n} · f(${n}) = ${an.toFixed(3)} × ${fn.toFixed(3)} = ${pieceArea.toFixed(4)}`
      });
    }

    const intPieces: AbelPiece[] = [];
    for (let n = 1; n < N; n += 1) {
      const An = partialSums[n];
      if (An <= 1e-9) continue;
      const fStart = selectedFunc.evalF(n);
      const fEnd = selectedFunc.evalF(n + 1);
      if (fEnd <= fStart + 1e-9) continue;
      const xStart = toX(fStart);
      const xEnd = toX(fEnd);
      const yTop = toY(An);
      const pieceArea = An * integrateGL8(selectedFunc.evalFp, n, n + 1);
      intPieces.push({
        id: `int-${n}`,
        kind: 'int',
        x: xStart,
        y: yTop,
        width: xEnd - xStart,
        height: plotBottom - yTop,
        shortLabel: `A(${n})`,
        area: pieceArea,
        title: `積分の短冊（区間 [${n}, ${n + 1})）`,
        formulaText: `A(${n}) · (f(${n + 1}) − f(${n})) = ${An.toFixed(3)} × ${(fEnd - fStart).toFixed(3)} = ${pieceArea.toFixed(4)}`
      });
    }

    if (xVal > N + 1e-9 && partialSums[N] > 1e-9) {
      const AN = partialSums[N];
      const fStart = selectedFunc.evalF(N);
      if (fx > fStart + 1e-9) {
        const xStart = toX(fStart);
        const xEnd = toX(fx);
        const yTop = toY(AN);
        const pieceArea = AN * integrateGL8(selectedFunc.evalFp, N, xVal);
        intPieces.push({
          id: 'int-tail',
          kind: 'int',
          x: xStart,
          y: yTop,
          width: xEnd - xStart,
          height: plotBottom - yTop,
          shortLabel: `A(${N})`,
          area: pieceArea,
          title: `端数区間の積分短冊（区間 [${N}, ${xVal.toFixed(1)}]）`,
          formulaText: `A(${N}) · (f(${xVal.toFixed(1)}) − f(${N})) = ${AN.toFixed(3)} × ${(fx - fStart).toFixed(3)} = ${pieceArea.toFixed(4)}`
        });
      }
    }

    // 2領域を分ける階段境界線
    let boundaryPath = '';
    const firstNonZeroN = Array.from({ length: N }, (_, i) => i + 1).find(
      (n) => seq[n - 1] > 1e-9
    );
    if (firstNonZeroN !== undefined) {
      const fFirst = selectedFunc.evalF(firstNonZeroN);
      const pts: string[] = [`M ${toX(fFirst).toFixed(2)} ${plotBottom.toFixed(2)}`];
      for (let n = firstNonZeroN; n <= N; n += 1) {
        const fn = selectedFunc.evalF(n);
        const nextF = n < N ? selectedFunc.evalF(n + 1) : fx;
        const yCur = toY(partialSums[n]);
        pts.push(`L ${toX(fn).toFixed(2)} ${yCur.toFixed(2)}`);
        pts.push(`L ${toX(nextF).toFixed(2)} ${yCur.toFixed(2)}`);
      }
      boundaryPath = pts.join(' ');
    }

    const xTicks = buildNiceTicks(uDomain, 4).filter((v) => v <= uDomain * 0.98);
    const yTicks = buildNiceTicks(vDomain, 4).filter((v) => v <= vDomain * 0.98);

    const rectSvgX = plotLeft;
    const rectSvgY = toY(Ax);
    const rectSvgW = toX(fx) - plotLeft;
    const rectSvgH = plotBottom - rectSvgY;

    return {
      N,
      fx,
      Ax,
      rectArea,
      sumArea,
      integralNumerical,
      combinedArea,
      verifyDiff,
      plotLeft,
      plotRight,
      plotTop,
      plotBottom,
      toX,
      toY,
      xTicks,
      yTicks,
      sumPieces,
      intPieces,
      allPieces: [...sumPieces, ...intPieces],
      boundaryPath,
      rectSvgX,
      rectSvgY,
      rectSvgW,
      rectSvgH
    };
  }, [xVal, seq, selectedFunc]);

  const activePiece = useMemo(
    () => model.allPieces.find((p) => p.id === activePieceId) ?? null,
    [model.allPieces, activePieceId]
  );

  const cornerLabelX = Math.min(model.toX(model.fx), model.plotRight - 4);
  const cornerLabelY = Math.max(model.plotTop + 18, model.rectSvgY - 10);

  return (
    <section
      className="ch1-fig"
      aria-label="対話型図解 2.1：面積分解としてのアーベルの部分和分"
    >
      <header className="ch1-fig-head">
        <div className="ch1-fig-title-row">
          <h4 className="ch1-fig-title">
            対話型図解 2.1：面積分解としてのアーベルの部分和分
          </h4>
          <span className="ch1-interactive-badge">
            <span className="ch1-interactive-dot" aria-hidden="true" />
            操作して確かめる
          </span>
        </div>
        <p className="ch1-fig-desc">
          <MathInline tex="y = 0" />（したがって <MathInline tex="A(0) = 0" />）とし、
          <MathInline tex="a_n \ge 0" />、<MathInline tex="f(t) \ge 0" />、
          <MathInline tex="f'(t) \ge 0" /> のもとで、境界の長方形{' '}
          <MathInline tex="[0, f(x)] \times [0, A(x)]" /> が離散和{' '}
          <MathInline tex="\sum_{0 < n \le x} a_n f(n)" />（青の横短冊）と積分{' '}
          <MathInline tex="\int_0^x A(t)f'(t)\,dt" />（橙の縦短冊）の2領域に重なりも隙間もなく分割される様子を確認できます。
        </p>
      </header>

      <div className="ch1-stage">
        <div className="ch1-legend" aria-label="図解 2.1 の凡例">
          <span className="ch1-legend-item">
            <span className="ch1-swatch is-sum" aria-hidden="true" />
            <span>
              離散和 <MathInline tex="\sum_{0 < n \le x} a_n f(n)" />
            </span>
          </span>
          <span className="ch1-legend-item">
            <span className="ch1-swatch is-int" aria-hidden="true" />
            <span>
              積分 <MathInline tex="\int_0^x A(t)f'(t)\,dt" />
            </span>
          </span>
          <span className="ch1-legend-item">
            <span className="ch1-swatch is-rect" aria-hidden="true" />
            <span>
              境界長方形 <MathInline tex="A(x)f(x)" />
            </span>
          </span>
        </div>

        <div className="ch1-svg-frame">
          <svg
            className="ch1-svg"
            viewBox="0 0 500 328"
            role="img"
            aria-label={`y=0, x=${xVal.toFixed(1)} におけるアーベル部分和分の面積分解図。離散和 ${model.sumArea.toFixed(4)} と積分 ${model.integralNumerical.toFixed(4)} の和が境界長方形 ${model.rectArea.toFixed(4)} に一致する。`}
            onMouseLeave={() => setActivePieceId(null)}
          >
            {/* 背景グリッド */}
            {model.xTicks.map((tick, idx) => {
              const px = model.toX(tick);
              const isSecondary = model.xTicks.length >= 5 && idx % 2 === 1;
              return (
                <g key={`xg-${tick}`}>
                  <line
                    x1={px}
                    y1={model.plotTop}
                    x2={px}
                    y2={model.plotBottom}
                    stroke="var(--ch1-grid-minor)"
                    strokeWidth="1"
                  />
                  <text
                    className={`ch1-svg-tick${isSecondary ? ' ch1-svg-tick-secondary' : ''}`}
                    x={px}
                    y={model.plotBottom + 23}
                    textAnchor="middle"
                    fontSize="12.5"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-sub)"
                  >
                    {formatTick(tick)}
                  </text>
                </g>
              );
            })}

            {model.yTicks.map((tick, idx) => {
              const py = model.toY(tick);
              const isSecondary = model.yTicks.length >= 5 && idx % 2 === 1;
              return (
                <g key={`yg-${tick}`}>
                  <line
                    x1={model.plotLeft}
                    y1={py}
                    x2={model.plotRight}
                    y2={py}
                    stroke="var(--ch1-grid-minor)"
                    strokeWidth="1"
                  />
                  <text
                    className={`ch1-svg-tick${isSecondary ? ' ch1-svg-tick-secondary' : ''}`}
                    x={model.plotLeft - 8}
                    y={py}
                    dominantBaseline="central"
                    textAnchor="end"
                    fontSize="12.5"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-sub)"
                  >
                    {formatTick(tick)}
                  </text>
                </g>
              );
            })}

            {/* 青の横短冊：Σ a_n f(n) */}
            {model.sumPieces.map((piece) => {
              const isActive = activePieceId === piece.id;
              const isTightOnNarrow = piece.width < 56 || piece.height < 28;
              return (
                <g
                  key={piece.id}
                  className="ch1-piece"
                  onMouseEnter={() => setActivePieceId(piece.id)}
                  onClick={() =>
                    setActivePieceId((prev) => (prev === piece.id ? null : piece.id))
                  }
                >
                  <rect
                    x={piece.x}
                    y={piece.y}
                    width={piece.width}
                    height={piece.height}
                    fill={isActive ? 'var(--ch1-sum-fill-active)' : 'var(--ch1-sum-fill)'}
                    stroke="var(--ch1-sum-stroke)"
                    strokeWidth={isActive ? '1.8' : '0.9'}
                  />
                  {piece.width >= 44 && piece.height >= 20 && (
                    <text
                      className={`ch1-svg-piece-label${isTightOnNarrow ? ' ch1-svg-narrow-hide' : ''}`}
                      x={piece.x + piece.width / 2}
                      y={piece.y + piece.height / 2}
                      dominantBaseline="central"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--ch1-sum-text)"
                      pointerEvents="none"
                    >
                      {piece.shortLabel}
                    </text>
                  )}
                  <title>{`${piece.title}：${piece.formulaText}`}</title>
                </g>
              );
            })}

            {/* 橙の縦短冊：∫ A(t) f'(t) dt */}
            {model.intPieces.map((piece) => {
              const isActive = activePieceId === piece.id;
              const isTightOnNarrow = piece.width < 58 || piece.height < 28;
              return (
                <g
                  key={piece.id}
                  className="ch1-piece"
                  onMouseEnter={() => setActivePieceId(piece.id)}
                  onClick={() =>
                    setActivePieceId((prev) => (prev === piece.id ? null : piece.id))
                  }
                >
                  <rect
                    x={piece.x}
                    y={piece.y}
                    width={piece.width}
                    height={piece.height}
                    fill={isActive ? 'var(--ch1-int-fill-active)' : 'var(--ch1-int-fill)'}
                    stroke="var(--ch1-int-stroke)"
                    strokeWidth={isActive ? '1.8' : '0.9'}
                  />
                  {piece.width >= 46 && piece.height >= 22 && (
                    <text
                      className={`ch1-svg-piece-label${isTightOnNarrow ? ' ch1-svg-narrow-hide' : ''}`}
                      x={piece.x + piece.width / 2}
                      y={piece.y + piece.height / 2}
                      dominantBaseline="central"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--ch1-int-text)"
                      pointerEvents="none"
                    >
                      {piece.shortLabel}
                    </text>
                  )}
                  <title>{`${piece.title}：${piece.formulaText}`}</title>
                </g>
              );
            })}

            {/* 2領域を分ける階段曲線 */}
            {model.boundaryPath && (
              <path
                d={model.boundaryPath}
                fill="none"
                stroke="var(--ch1-rect-stroke)"
                strokeWidth="1.9"
                strokeLinejoin="miter"
                pointerEvents="none"
              />
            )}

            {/* 境界長方形 [0, f(x)] × [0, A(x)] の外枠 */}
            {model.Ax > 1e-9 ? (
              <>
                <rect
                  x={model.rectSvgX}
                  y={model.rectSvgY}
                  width={model.rectSvgW}
                  height={model.rectSvgH}
                  fill="none"
                  stroke="var(--ch1-rect-stroke)"
                  strokeWidth="2.1"
                  pointerEvents="none"
                />
                <circle
                  cx={model.toX(model.fx)}
                  cy={model.rectSvgY}
                  r="4"
                  fill="var(--ch1-rect-stroke)"
                  pointerEvents="none"
                />
                <text
                  className="ch1-svg-callout ch1-svg-narrow-hide"
                  x={cornerLabelX}
                  y={cornerLabelY}
                  textAnchor="end"
                  fontSize="12.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-main)"
                  pointerEvents="none"
                >
                  (f(x), A(x)) = ({model.fx.toFixed(2)}, {model.Ax.toFixed(2)})
                </text>
                <text
                  className="ch1-svg-callout ch1-svg-narrow-show"
                  x={cornerLabelX}
                  y={cornerLabelY}
                  textAnchor="end"
                  fontSize="12.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-main)"
                  pointerEvents="none"
                >
                  ({model.fx.toFixed(2)}, {model.Ax.toFixed(2)})
                </text>
              </>
            ) : (
              <text
                className="ch1-svg-empty"
                x={(model.plotLeft + model.plotRight) / 2}
                y={(model.plotTop + model.plotBottom) / 2}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="700"
                fill="var(--text-sub)"
              >
                A(x) = 0（面積はすべて 0）
              </text>
            )}

            {/* 座標軸 */}
            <line
              x1={model.plotLeft}
              y1={model.plotBottom}
              x2={model.plotRight + 8}
              y2={model.plotBottom}
              stroke="var(--text-sub)"
              strokeWidth="1.5"
            />
            <polygon
              points={`${model.plotRight + 14},${model.plotBottom} ${model.plotRight + 6},${model.plotBottom - 4} ${model.plotRight + 6},${model.plotBottom + 4}`}
              fill="var(--text-sub)"
            />
            <line
              x1={model.plotLeft}
              y1={model.plotBottom}
              x2={model.plotLeft}
              y2={model.plotTop - 10}
              stroke="var(--text-sub)"
              strokeWidth="1.5"
            />
            <polygon
              points={`${model.plotLeft},${model.plotTop - 16} ${model.plotLeft - 4},${model.plotTop - 8} ${model.plotLeft + 4},${model.plotTop - 8}`}
              fill="var(--text-sub)"
            />

            {/* 軸タイトル */}
            <text
              className="ch1-svg-axis-title ch1-svg-narrow-hide"
              x={(model.plotLeft + model.plotRight) / 2}
              y="320"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="var(--text-main)"
            >
              関数値 f(t)（横幅 f(x) = {model.fx.toFixed(3)}）
            </text>
            <text
              className="ch1-svg-axis-title ch1-svg-narrow-show"
              x={(model.plotLeft + model.plotRight) / 2}
              y="320"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="var(--text-main)"
            >
              関数値 f(t)
            </text>
            <text
              className="ch1-svg-axis-title"
              x={model.plotLeft + 12}
              y="22"
              textAnchor="start"
              fontSize="13.5"
              fontWeight="700"
              fill="var(--text-main)"
            >
              部分和 A(t)
            </text>
          </svg>
        </div>

        <div className="ch1-inspector" aria-live="polite">
          {activePiece ? (
            <>
              <span>
                <span className={`ch1-inspector-tag is-${activePiece.kind}`}>
                  {activePiece.title}
                </span>
              </span>
              <strong>{activePiece.formulaText}</strong>
            </>
          ) : (
            <span>
              図中の青・橙の各短冊にカーソルを合わせるかタップすると、その短冊の縦・横と面積の式を確認できます。
            </span>
          )}
        </div>
      </div>

      {/* 数値読み取りと検算 */}
      <div className="ch1-readout-grid" aria-label="面積分解の数値読み取り">
        <div className="ch1-metric is-sum">
          <span className="ch1-metric-label">
            青の面積 <MathInline tex="\sum_{0 < n \le x} a_n f(n)" />
          </span>
          <span className="ch1-metric-value">{model.sumArea.toFixed(4)}</span>
          <span className="ch1-metric-sub">
            <MathInline tex={`1 \\le n \\le ${model.N}`} /> の {model.sumPieces.length} 本の横短冊
          </span>
        </div>

        <div className="ch1-metric is-int">
          <span className="ch1-metric-label">
            橙の面積 <MathInline tex="\int_0^x A(t)f'(t)\,dt" />
          </span>
          <span className="ch1-metric-value">{model.integralNumerical.toFixed(4)}</span>
          <span className="ch1-metric-sub">
            {model.intPieces.length} 本の縦短冊（ガウス求積）
          </span>
        </div>

        <div className="ch1-metric is-total">
          <span className="ch1-metric-label">
            境界長方形 <MathInline tex="A(x)f(x)" />
          </span>
          <span className="ch1-metric-value">{model.rectArea.toFixed(4)}</span>
          <span className="ch1-metric-sub">
            {model.Ax.toFixed(3)} × {model.fx.toFixed(3)}（<MathInline tex="A(0)f(0)=0" />）
          </span>
        </div>
      </div>

      <div className="ch1-verify-bar" role="status">
        <span>検算（和 ＋ 積分 ＝ 境界長方形）：</span>
        <span className="ch1-verify-eq">
          {model.sumArea.toFixed(4)} + {model.integralNumerical.toFixed(4)} ={' '}
          {model.combinedArea.toFixed(4)} ＝ {model.rectArea.toFixed(4)}（差{' '}
          {model.verifyDiff < 1e-12 ? '< 10⁻¹²' : model.verifyDiff.toExponential(1)}）
        </span>
      </div>

      {/* 操作パネル */}
      <div className="ch1-controls-grid">
        <div className="ch1-control-card">
          <div className="ch1-field">
            <label className="ch1-field-header" htmlFor="ch1-abel-x">
              <span>
                上限 <MathInline tex="x" />（下端 <MathInline tex="y = 0" /> 固定）
              </span>
              <span className="ch1-mono-pill">
                x = {xVal.toFixed(1)}（⌊x⌋ = {model.N}）
              </span>
            </label>
            <input
              id="ch1-abel-x"
              className="ch1-range"
              type="range"
              min={1}
              max={MAX_ABEL_N}
              step={0.1}
              value={xVal}
              onChange={(e) => setXVal(Number(e.target.value))}
            />
            <div className="ch1-btn-row" role="group" aria-label="x のプリセット値">
              {ABEL_X_PRESETS.map((presetX) => (
                <button
                  key={presetX}
                  type="button"
                  className={`ch1-chip-btn${Math.abs(xVal - presetX) < 1e-6 ? ' is-active' : ''}`}
                  onClick={() => setXVal(presetX)}
                >
                  x = {presetX}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="ch1-control-card">
          <div className="ch1-field">
            <div className="ch1-field-header">
              <span>
                関数 <MathInline tex="f(t)" />（<MathInline tex="f \ge 0,\ f' \ge 0" />）
              </span>
              <span className="ch1-mono-pill">{selectedFunc.label}</span>
            </div>
            <div className="ch1-btn-row" role="group" aria-label="関数 f(t) の選択">
              {ABEL_FUNCTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`ch1-chip-btn${funcId === opt.id ? ' is-active' : ''}`}
                  onClick={() => {
                    setFuncId(opt.id);
                    setActivePieceId(null);
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <p className="ch1-hint-text">
              現在：<MathInline tex={selectedFunc.tex} />、導関数{' '}
              <MathInline tex={selectedFunc.derivTex} />（区間 <MathInline tex="[0, x]" /> 上で{' '}
              <MathInline tex="C^1" /> 級）。
            </p>
          </div>
        </div>

        <div className="ch1-control-card is-full">
          <div className="ch1-field">
            <div className="ch1-field-header">
              <span>
                数列 <MathInline tex="\{a_n\}_{n=1}^{8}" />（<MathInline tex="a_n \ge 0" />）
              </span>
              <span className="ch1-mono-pill">
                {seqPreset === 'custom'
                  ? 'カスタム値'
                  : ABEL_SEQ_PRESETS.find((p) => p.id === seqPreset)?.note ?? ''}
              </span>
            </div>
            <div className="ch1-btn-row" role="group" aria-label="数列 a_n のプリセット">
              {ABEL_SEQ_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`ch1-chip-btn${seqPreset === preset.id ? ' is-active' : ''}`}
                  onClick={() => handleSelectSeqPreset(preset)}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="ch1-seq-grid" aria-label="各項 a_n の個別調整">
              {seq.map((val, idx) => {
                const n = idx + 1;
                const outside = n > model.N;
                return (
                  <div
                    key={n}
                    className={`ch1-seq-cell${outside ? ' is-outside' : ''}`}
                  >
                    <div className="ch1-seq-top">
                      <span className="ch1-seq-name">
                        a<sub>{n}</sub>
                      </span>
                      <span className="ch1-seq-val">{val.toFixed(2)}</span>
                    </div>
                    <div className="ch1-seq-actions">
                      <button
                        type="button"
                        className="ch1-step-btn"
                        aria-label={`a_${n} を 0.25 減らす`}
                        disabled={val <= 0}
                        onClick={() => handleAdjustTerm(idx, -0.25)}
                      >
                        −
                      </button>
                      <button
                        type="button"
                        className="ch1-step-btn"
                        aria-label={`a_${n} を 0.25 増やす`}
                        disabled={val >= 3}
                        onClick={() => handleAdjustTerm(idx, 0.25)}
                      >
                        ＋
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="ch1-hint-text">
              破線の項は <MathInline tex={`n > \\lfloor x \\rfloor = ${model.N}`} />{' '}
              のため現在の和には含まれません。＋／− ボタンで各 <MathInline tex="a_n" /> を{' '}
              0.25 刻みで変更できます。
            </p>
          </div>
        </div>
      </div>

      <p className="ch1-disclaimer">
        ※ この図解は <MathInline tex="y = 0" /> および非負・単調増加の具体例（
        <MathInline tex="a_n \ge 0,\ f \ge 0,\ f' \ge 0" />
        ）を用いた数値・幾何学的な確認であり、一般の複素数列や符号が変わる関数に対する定理 2.3 の証明そのものではありません。
      </p>
    </section>
  );
}

/* ============================================================================
 * 対話型図解 3.1：π(x)、x / log x、Li(x) の精度レースとチェビシェフ帯
 * ========================================================================== */

const RACE_MIN_X = 10;
const RACE_MAX_X = 100000;
const RACE_MIN_LOG = 1;
const RACE_MAX_LOG = 5;
const RACE_PRESETS = [10, 100, 1000, 10000, 100000];

// 定理 3.2 の π(x) / (x / log x) に対する明示的チェビシェフ定数
const CHEB_C1 = Math.LN2 / 4; // ≈ 0.173287
const CHEB_C2 = 8 * Math.LN2 + 2; // ≈ 7.545177

type RaceViewMode = 'zoom' | 'band';

interface RaceSample {
  x: number;
  log10x: number;
  piRatio: number;
  liRatio: number;
}

function buildRaceSamples(): RaceSample[] {
  const xs: number[] = [];
  // 小さい x では素数ごとの階段跳びを忠実に描く
  for (let n = RACE_MIN_X; n <= 120; n += 1) {
    if (n > RACE_MIN_X) {
      xs.push(n - 1e-4);
    }
    xs.push(n);
  }
  const logStart = Math.log10(120);
  const steps = 260;
  for (let i = 1; i <= steps; i += 1) {
    const logVal = logStart + ((RACE_MAX_LOG - logStart) * i) / steps;
    const x = i === steps ? RACE_MAX_X : Math.pow(10, logVal);
    xs.push(x);
  }

  return xs.map((x) => {
    const denom = approxXOverLogX(x);
    return {
      x,
      log10x: Math.log10(x),
      piRatio: exactPi(x) / denom,
      liRatio: approxLi(x) / denom
    };
  });
}

function buildPolyline(
  points: { px: number; py: number }[]
): string {
  if (points.length === 0) return '';
  return points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.px.toFixed(2)} ${pt.py.toFixed(2)}`)
    .join(' ');
}

export function PrimeRaceFigure() {
  const [logX, setLogX] = useState<number>(4); // 初期値 x = 10,000
  const [viewMode, setViewMode] = useState<RaceViewMode>('zoom');
  const [showBand, setShowBand] = useState<boolean>(true);
  const [isScrubbing, setIsScrubbing] = useState<boolean>(false);

  const samples = useMemo(() => buildRaceSamples(), []);

  const currentX = useMemo(() => {
    const raw = Math.round(Math.pow(10, logX));
    return Math.max(RACE_MIN_X, Math.min(RACE_MAX_X, raw));
  }, [logX]);

  const chart = useMemo(() => {
    const plotLeft = 58;
    const plotRight = 486;
    const plotTop = 50;
    const plotBottom = 270;
    const plotW = plotRight - plotLeft;
    const plotH = plotBottom - plotTop;

    const yMin = viewMode === 'zoom' ? 0.8 : 0;
    const yMax = viewMode === 'zoom' ? 1.48 : 8.4;
    const yTicks =
      viewMode === 'zoom'
        ? [0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4]
        : [0, 2, 4, 6, 8];

    const mapX = (l10: number) =>
      plotLeft + ((l10 - RACE_MIN_LOG) / (RACE_MAX_LOG - RACE_MIN_LOG)) * plotW;
    const mapY = (v: number) =>
      plotBottom - ((v - yMin) / (yMax - yMin)) * plotH;

    const curLog10 = Math.log10(currentX);
    const curPi = exactPi(currentX);
    const curLi = approxLi(currentX);
    const curXLogX = approxXOverLogX(currentX);
    const curPiRatio = curPi / curXLogX;
    const curLiRatio = curLi / curXLogX;

    const curPx = mapX(curLog10);
    const curPiPy = mapY(curPiRatio);
    const curLiPy = mapY(curLiRatio);

    const activePiPts: { px: number; py: number }[] = [];
    const guidePiPts: { px: number; py: number }[] = [];
    const activeLiPts: { px: number; py: number }[] = [];
    const guideLiPts: { px: number; py: number }[] = [];

    for (const s of samples) {
      const px = mapX(s.log10x);
      const pyPi = mapY(s.piRatio);
      const pyLi = mapY(s.liRatio);
      if (s.x <= currentX) {
        activePiPts.push({ px, py: pyPi });
        activeLiPts.push({ px, py: pyLi });
      } else {
        guidePiPts.push({ px, py: pyPi });
        guideLiPts.push({ px, py: pyLi });
      }
    }

    // 分割点 x = currentX を両側の端点に正確に接続する
    activePiPts.push({ px: curPx, py: curPiPy });
    activeLiPts.push({ px: curPx, py: curLiPy });
    if (guidePiPts.length > 0) {
      guidePiPts.unshift({ px: curPx, py: curPiPy });
      guideLiPts.unshift({ px: curPx, py: curLiPy });
    }

    const bandTopY = Math.max(plotTop, Math.min(plotBottom, mapY(CHEB_C2)));
    const bandBotY = Math.max(plotTop, Math.min(plotBottom, mapY(CHEB_C1)));

    const minorLogTicks: number[] = [];
    for (let exp = 1; exp < 5; exp += 1) {
      const p10 = Math.pow(10, exp);
      minorLogTicks.push(Math.log10(2 * p10));
      minorLogTicks.push(Math.log10(5 * p10));
    }

    return {
      plotLeft,
      plotRight,
      plotTop,
      plotBottom,
      plotW,
      plotH,
      yTicks,
      mapX,
      mapY,
      minorLogTicks,
      curLog10,
      curPi,
      curLi,
      curXLogX,
      curPiRatio,
      curLiRatio,
      curPx,
      curPiPy,
      curLiPy,
      activePiPath: buildPolyline(activePiPts),
      guidePiPath: buildPolyline(guidePiPts),
      activeLiPath: buildPolyline(activeLiPts),
      guideLiPath: buildPolyline(guideLiPts),
      bandTopY,
      bandBotY,
      yOnePy: mapY(1.0),
      yC1Py: mapY(CHEB_C1),
      yC2Py: mapY(CHEB_C2)
    };
  }, [samples, currentX, viewMode]);

  const updateLogXFromPointer = (e: ReactPointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const svgX = ((e.clientX - rect.left) / rect.width) * 510;
    const ratio = Math.max(0, Math.min(1, (svgX - chart.plotLeft) / chart.plotW));
    const nextLog = RACE_MIN_LOG + ratio * (RACE_MAX_LOG - RACE_MIN_LOG);
    setLogX(nextLog);
  };

  const handlePointerDown = (e: ReactPointerEvent<SVGSVGElement>) => {
    setIsScrubbing(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateLogXFromPointer(e);
  };

  const handlePointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (!isScrubbing) return;
    updateLogXFromPointer(e);
  };

  const handlePointerUp = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (!isScrubbing) return;
    setIsScrubbing(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const cursorBadgeX = Math.max(chart.plotLeft + 62, Math.min(chart.plotRight - 62, chart.curPx));
  const piRelErrXLog = Math.abs(chart.curPiRatio - 1) * 100;
  const piRelErrLi = (Math.abs(chart.curPi - chart.curLi) / chart.curLi) * 100;

  return (
    <section
      className="ch1-fig"
      aria-label="対話型図解 3.1：π(x)、x / log x、Li(x) の精度レースとチェビシェフ帯"
    >
      <header className="ch1-fig-head">
        <div className="ch1-fig-title-row">
          <h4 className="ch1-fig-title">
            対話型図解 3.1：<MathInline tex="\pi(x)" />、<MathInline tex="x/\log x" />、
            <MathInline tex="\operatorname{Li}(x)" /> の精度レースとチェビシェフ帯
          </h4>
          <span className="ch1-interactive-badge">
            <span className="ch1-interactive-dot" aria-hidden="true" />
            スライダー・グラフ操作可
          </span>
        </div>
        <p className="ch1-fig-desc">
          対数横軸 <MathInline tex="x \in [10,\ 100{,}000]" /> に対して、
          <MathInline tex="\frac{\pi(x)}{x/\log x}" /> とオフセット付き対数積分{' '}
          <MathInline tex="\operatorname{Li}(x) = \int_2^x \frac{dt}{\log t}" /> の比{' '}
          <MathInline tex="\frac{\operatorname{Li}(x)}{x/\log x}" />{' '}
          を描きます。拡大表示と定理 3.2 のチェビシェフ帯{' '}
          <MathInline tex="\left[\frac{\log 2}{4},\ 8\log 2 + 2\right]" />{' '}
          全体表示を切り替えながら、<MathInline tex="1" /> への接近と{' '}
          <MathInline tex="\operatorname{Li}(x)" /> の精度を比較できます。
        </p>
      </header>

      <div className="ch1-stage">
        <div className="ch1-legend" aria-label="図解 3.1 の凡例">
          <span className="ch1-legend-item">
            <span className="ch1-line-swatch" aria-hidden="true" />
            <span>
              <MathInline tex="\frac{\pi(x)}{x/\log x}" />（実測）
            </span>
          </span>
          <span className="ch1-legend-item">
            <span className="ch1-line-swatch is-li" aria-hidden="true" />
            <span>
              <MathInline tex="\frac{\operatorname{Li}(x)}{x/\log x}" />（下端 2）
            </span>
          </span>
          <span className="ch1-legend-item">
            <span className="ch1-line-swatch is-ref" aria-hidden="true" />
            <span>
              基準 <MathInline tex="y = 1" />（<MathInline tex="x/\log x" />）
            </span>
          </span>
          {showBand && (
            <span className="ch1-legend-item">
              <span className="ch1-swatch is-band" aria-hidden="true" />
              <span>
                定理 3.2 チェビシェフ帯 <MathInline tex="[c_1, c_2]" />
              </span>
            </span>
          )}
        </div>

        <div className="ch1-svg-frame">
          <svg
            className="ch1-svg is-scrubbable"
            viewBox="0 0 510 328"
            role="img"
            aria-label={`x=10 から 100,000 の対数横軸上で π(x)/(x/log x) と Li(x)/(x/log x) を比較するグラフ。現在 x=${currentX.toLocaleString('en-US')}、π(x)/(x/log x)=${chart.curPiRatio.toFixed(4)}、Li(x)/(x/log x)=${chart.curLiRatio.toFixed(4)}。`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {/* チェビシェフ帯の塗りつぶし */}
            {showBand && (
              <rect
                x={chart.plotLeft}
                y={chart.bandTopY}
                width={chart.plotW}
                height={Math.max(0, chart.bandBotY - chart.bandTopY)}
                fill="var(--ch1-band-fill)"
              />
            )}

            {/* 対数副グリッド（2×10^k, 5×10^k） */}
            {chart.minorLogTicks.map((l10) => {
              const px = chart.mapX(l10);
              return (
                <line
                  key={`mx-${l10}`}
                  x1={px}
                  y1={chart.plotTop}
                  x2={px}
                  y2={chart.plotBottom}
                  stroke="var(--ch1-grid-minor)"
                  strokeWidth="1"
                />
              );
            })}

            {/* 対数主グリッド（10^1 .. 10^5） */}
            {[
              { exp: 1, label: '10' },
              { exp: 2, label: '10²' },
              { exp: 3, label: '10³' },
              { exp: 4, label: '10⁴' },
              { exp: 5, label: '10⁵' }
            ].map(({ exp, label }) => {
              const px = chart.mapX(exp);
              return (
                <g key={`x-${exp}`}>
                  <line
                    x1={px}
                    y1={chart.plotTop}
                    x2={px}
                    y2={chart.plotBottom}
                    stroke="var(--ch1-grid-major)"
                    strokeWidth="1"
                  />
                  <text
                    className="ch1-svg-tick"
                    x={px}
                    y={chart.plotBottom + 25}
                    textAnchor="middle"
                    fontSize="12.5"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-sub)"
                  >
                    {label}
                  </text>
                </g>
              );
            })}

            {/* 縦軸目盛りと水平グリッド */}
            {chart.yTicks.map((tick, idx) => {
              const py = chart.mapY(tick);
              const isSecondary = viewMode === 'zoom' && idx % 2 === 1;
              return (
                <g key={`y-${tick}`}>
                  <line
                    x1={chart.plotLeft}
                    y1={py}
                    x2={chart.plotRight}
                    y2={py}
                    stroke="var(--ch1-grid-minor)"
                    strokeWidth="1"
                  />
                  <text
                    className={`ch1-svg-tick${isSecondary ? ' ch1-svg-tick-secondary' : ''}`}
                    x={chart.plotLeft - 8}
                    y={py}
                    dominantBaseline="central"
                    textAnchor="end"
                    fontSize="12.5"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-sub)"
                  >
                    {viewMode === 'zoom' ? tick.toFixed(1) : String(tick)}
                  </text>
                </g>
              );
            })}

            {/* 定理 3.2 チェビシェフ帯の境界線と注記 */}
            {showBand && viewMode === 'band' && (
              <>
                <line
                  x1={chart.plotLeft}
                  y1={chart.yC2Py}
                  x2={chart.plotRight}
                  y2={chart.yC2Py}
                  stroke="var(--ch1-band-stroke)"
                  strokeWidth="1.7"
                  strokeDasharray="6,4"
                />
                <text
                  className="ch1-svg-note ch1-svg-narrow-hide"
                  x={chart.plotRight - 8}
                  y={chart.yC2Py + 16}
                  textAnchor="end"
                  fontSize="12"
                  fontWeight="700"
                  fill="var(--ch1-band-text)"
                >
                  上界 c₂ = 8 log 2 + 2 ≈ {CHEB_C2.toFixed(2)}
                </text>
                <text
                  className="ch1-svg-note ch1-svg-narrow-show"
                  x={chart.plotRight - 8}
                  y={chart.yC2Py + 22}
                  textAnchor="end"
                  fontSize="12"
                  fontWeight="700"
                  fill="var(--ch1-band-text)"
                >
                  上界 c₂ ≈ {CHEB_C2.toFixed(2)}
                </text>

                <line
                  x1={chart.plotLeft}
                  y1={chart.yC1Py}
                  x2={chart.plotRight}
                  y2={chart.yC1Py}
                  stroke="var(--ch1-band-stroke)"
                  strokeWidth="1.7"
                  strokeDasharray="6,4"
                />
                <text
                  className="ch1-svg-note ch1-svg-narrow-hide"
                  x={chart.plotRight - 8}
                  y={chart.yC1Py - 5}
                  textAnchor="end"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="var(--ch1-band-text)"
                >
                  下界 c₁ = (log 2)/4 ≈ {CHEB_C1.toFixed(3)}
                </text>
              </>
            )}

            {showBand && viewMode === 'zoom' && (
              <>
                <text
                  className="ch1-svg-note ch1-svg-narrow-hide"
                  x={chart.plotRight - 8}
                  y={chart.plotTop + 15}
                  textAnchor="end"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="var(--ch1-band-text)"
                >
                  ↑ 定理 3.2 上界 c₂ ≈ {CHEB_C2.toFixed(2)}（帯の内側を表示中）
                </text>
                <text
                  className="ch1-svg-note ch1-svg-narrow-hide"
                  x={chart.plotRight - 8}
                  y={chart.plotBottom - 6}
                  textAnchor="end"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="var(--ch1-band-text)"
                >
                  ↓ 定理 3.2 下界 c₁ ≈ {CHEB_C1.toFixed(3)}（枠外）
                </text>
              </>
            )}

            {/* 基準線 y = 1（x / log x） */}
            <line
              x1={chart.plotLeft}
              y1={chart.yOnePy}
              x2={chart.plotRight}
              y2={chart.yOnePy}
              stroke="var(--ch1-band-stroke)"
              strokeWidth="1.5"
              strokeDasharray="5,4"
            />
            <text
              className="ch1-svg-note ch1-svg-narrow-hide"
              x={chart.plotRight - 8}
              y={viewMode === 'zoom' ? chart.yOnePy + 15 : chart.yOnePy - 20}
              textAnchor="end"
              fontSize="12"
              fontWeight="700"
              fill="var(--ch1-band-text)"
            >
              基準 y = 1（x / log x）
            </text>
            <text
              className="ch1-svg-note ch1-svg-narrow-show"
              x={chart.plotRight - 8}
              y={viewMode === 'zoom' ? chart.yOnePy + 22 : chart.yOnePy - 24}
              textAnchor="end"
              fontSize="12"
              fontWeight="700"
              fill="var(--ch1-band-text)"
            >
              基準 y = 1
            </text>

            {/* x > currentX の薄いガイド曲線 */}
            {chart.guideLiPath && (
              <path
                d={chart.guideLiPath}
                className="ch1-guide-line"
                fill="none"
                stroke="var(--ch1-int-stroke)"
                strokeWidth="2"
              />
            )}
            {chart.guidePiPath && (
              <path
                d={chart.guidePiPath}
                className="ch1-guide-line"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
              />
            )}

            {/* 10 ≤ t ≤ currentX のアクティブ曲線 */}
            <path
              d={chart.activeLiPath}
              fill="none"
              stroke="var(--ch1-int-stroke)"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d={chart.activePiPath}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />

            {/* 現在点 x のカーソル線とマーカー */}
            <line
              x1={chart.curPx}
              y1={chart.plotTop}
              x2={chart.curPx}
              y2={chart.plotBottom}
              stroke="var(--text-main)"
              strokeOpacity="0.45"
              strokeWidth="1.4"
              strokeDasharray="3,3"
            />
            <circle
              cx={chart.curPx}
              cy={chart.curLiPy}
              r="4.5"
              fill="var(--ch1-int-stroke)"
              stroke="var(--bg-main)"
              strokeWidth="1.6"
            />
            <circle
              cx={chart.curPx}
              cy={chart.curPiPy}
              r="4.5"
              fill="var(--accent)"
              stroke="var(--bg-main)"
              strokeWidth="1.6"
            />
            <text
              className="ch1-svg-callout"
              x={cursorBadgeX}
              y={chart.plotTop - 7}
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text-main)"
            >
              x = {currentX.toLocaleString('en-US')}
            </text>

            {/* 座標軸 */}
            <line
              x1={chart.plotLeft}
              y1={chart.plotBottom}
              x2={chart.plotRight}
              y2={chart.plotBottom}
              stroke="var(--text-sub)"
              strokeWidth="1.5"
            />
            <line
              x1={chart.plotLeft}
              y1={chart.plotTop}
              x2={chart.plotLeft}
              y2={chart.plotBottom}
              stroke="var(--text-sub)"
              strokeWidth="1.5"
            />

            {/* 軸タイトル */}
            <text
              className="ch1-svg-axis-title ch1-svg-narrow-hide"
              x={(chart.plotLeft + chart.plotRight) / 2}
              y="321"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="var(--text-main)"
            >
              x（対数スケール：10 〜 100,000）
            </text>
            <text
              className="ch1-svg-axis-title ch1-svg-narrow-show"
              x={(chart.plotLeft + chart.plotRight) / 2}
              y="321"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="var(--text-main)"
            >
              x（対数スケール）
            </text>
            <text
              className="ch1-svg-axis-title-sm"
              x="10"
              y="20"
              textAnchor="start"
              fontSize="12.5"
              fontWeight="700"
              fill="var(--text-main)"
            >
              x / log x に対する比
            </text>
          </svg>
        </div>

        <div className="ch1-inspector">
          <span>
            グラフ上をクリックまたは左右ドラッグしても <MathInline tex="x" /> を直接動かせます。
          </span>
          <strong>
            現在 {viewMode === 'zoom' ? '拡大表示（0.8〜1.48）' : 'チェビシェフ帯全体表示（0〜8.4）'}
          </strong>
        </div>
      </div>

      {/* 読み取り値カード */}
      <div className="ch1-readout-grid" aria-label="現在の x における数値読み取り">
        <div className="ch1-metric is-sum">
          <span className="ch1-metric-label">
            比 <MathInline tex="\frac{\pi(x)}{x/\log x}" />
          </span>
          <span className="ch1-metric-value">{chart.curPiRatio.toFixed(4)}</span>
          <span className="ch1-metric-sub">
            <MathInline tex="\pi(x)" /> = {chart.curPi.toLocaleString('en-US')}（基準 1 との差{' '}
            {piRelErrXLog.toFixed(2)}%）
          </span>
        </div>

        <div className="ch1-metric is-int">
          <span className="ch1-metric-label">
            比 <MathInline tex="\frac{\operatorname{Li}(x)}{x/\log x}" />
          </span>
          <span className="ch1-metric-value">{chart.curLiRatio.toFixed(4)}</span>
          <span className="ch1-metric-sub">
            <MathInline tex="\operatorname{Li}(x)" /> ≈ {chart.curLi.toFixed(2)}（
            <MathInline tex="\operatorname{Li}(x)" /> 基準で <MathInline tex="\pi(x)" /> との相対差{' '}
            {piRelErrLi.toFixed(2)}%）
          </span>
        </div>

        <div className="ch1-metric is-band">
          <span className="ch1-metric-label">
            基準値 <MathInline tex="x/\log x" /> と帯判定
          </span>
          <span className="ch1-metric-value">{chart.curXLogX.toFixed(2)}</span>
          <span className="ch1-metric-sub">
            定理 3.2 帯 [{CHEB_C1.toFixed(3)}, {CHEB_C2.toFixed(2)}] の内側
          </span>
        </div>
      </div>

      {/* 操作パネル */}
      <div className="ch1-controls-grid">
        <div className="ch1-control-card">
          <div className="ch1-field">
            <label className="ch1-field-header" htmlFor="ch1-race-logx">
              <span>
                位置 <MathInline tex="x" />（対数スライダー）
              </span>
              <span className="ch1-mono-pill">x = {currentX.toLocaleString('en-US')}</span>
            </label>
            <input
              id="ch1-race-logx"
              className="ch1-range"
              type="range"
              min={RACE_MIN_LOG}
              max={RACE_MAX_LOG}
              step={0.005}
              value={logX}
              onChange={(e) => setLogX(Number(e.target.value))}
            />
            <div className="ch1-btn-row" role="group" aria-label="x のプリセット値">
              {RACE_PRESETS.map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`ch1-chip-btn${currentX === val ? ' is-active' : ''}`}
                  onClick={() => setLogX(Math.log10(val))}
                >
                  {val.toLocaleString('en-US')}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="ch1-control-card">
          <div className="ch1-field">
            <div className="ch1-field-header">
              <span>縦軸スケール切替</span>
              <span className="ch1-mono-pill">
                {viewMode === 'zoom' ? '拡大' : '帯全体'}
              </span>
            </div>
            <div className="ch1-segment" role="group" aria-label="縦軸スケールの切替">
              <button
                type="button"
                className={`ch1-segment-btn${viewMode === 'zoom' ? ' is-active' : ''}`}
                aria-pressed={viewMode === 'zoom'}
                onClick={() => setViewMode('zoom')}
              >
                拡大表示（0.8〜1.48）
              </button>
              <button
                type="button"
                className={`ch1-segment-btn${viewMode === 'band' ? ' is-active' : ''}`}
                aria-pressed={viewMode === 'band'}
                onClick={() => setViewMode('band')}
              >
                チェビシェフ帯全体（0〜8.4）
              </button>
            </div>

            <label className="ch1-toggle-row">
              <input
                type="checkbox"
                checked={showBand}
                onChange={(e) => setShowBand(e.target.checked)}
              />
              <span>
                定理 3.2 のチェビシェフ帯{' '}
                <MathInline tex="\left[\frac{\log 2}{4},\ 8\log 2 + 2\right]" /> を表示
              </span>
            </label>
          </div>
        </div>
      </div>

      <p className="ch1-disclaimer">
        ※ この図解は <MathInline tex="10 \le x \le 100{,}000" /> の有限範囲における数値計算の例であり、素数定理{' '}
        <MathInline tex="\lim_{x\to\infty}\frac{\pi(x)}{x/\log x} = 1" />{' '}
        や誤差評価の証明ではありません（定理 3.2 の上下界は本章で証明済みですが、比が極限 1 へ収束することの証明は複素解析を用いる後半の章で行います）。なお、<MathInline tex="x > 120" /> の範囲の線は代表点を結んで描画しており、選択位置では実際の素数個数 <MathInline tex="\pi(x)" /> を用いています。
      </p>
    </section>
  );
}
