import { useEffect, useMemo, useRef, useState } from 'react';
import { approxLi, approxXOverLogX, isPrimeSmall } from '../utils/primeMath';
import { MathInline } from './Math';

const MIN_X = 30;
const MAX_X = 100000;
const LOG_STEP = 0.01;
const MIN_LOG_X = Math.round(Math.log10(MIN_X) * 100) / 100;
const MAX_LOG_X = Math.round(Math.log10(MAX_X) * 100) / 100;
const PRESETS = [30, 100, 1000, 10000, 100000];
const CURVE_SAMPLES = 160;
const COMPACT_PANEL_WIDTH = 540;

function xToSliderLog(x: number): number {
  const snapped = Math.round(Math.log10(x) * 100) / 100;
  return Math.max(MIN_LOG_X, Math.min(MAX_LOG_X, snapped));
}

interface PrimeLiCache {
  primes: Int32Array;
  liAtPrime: Float64Array;
}

let cachedPrimeLi: PrimeLiCache | null = null;

function getPrimeLiCache(): PrimeLiCache {
  if (cachedPrimeLi) return cachedPrimeLi;

  const primeList: number[] = [];
  for (let n = 2; n <= MAX_X; n += 1) {
    if (isPrimeSmall(n)) {
      primeList.push(n);
    }
  }

  const primes = Int32Array.from(primeList);
  const liAtPrime = new Float64Array(primes.length);
  for (let i = 0; i < primes.length; i += 1) {
    liAtPrime[i] = approxLi(primes[i]);
  }

  cachedPrimeLi = { primes, liAtPrime };
  return cachedPrimeLi;
}

function countPrimesUpTo(primes: Int32Array, limit: number): number {
  let lo = 0;
  let hi = primes.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (primes[mid] <= limit) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }
  return lo;
}

export function InteractivePrimeStaircase() {
  const [logX, setLogX] = useState<number>(xToSliderLog(1000));
  const [showLi, setShowLi] = useState<boolean>(true);
  const [showXLogX, setShowXLogX] = useState<boolean>(true);
  const [showSqrtBand, setShowSqrtBand] = useState<boolean>(true);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [isCompact, setIsCompact] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 600 : false
  );

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setIsCompact(w < COMPACT_PANEL_WIDTH);
      }
    };

    update();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(update);
      observer.observe(el);
      return () => observer.disconnect();
    }

    const mql = window.matchMedia('(max-width: 600px)');
    const onChange = (e: MediaQueryListEvent) => setIsCompact(e.matches);
    setIsCompact(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  const upperX = useMemo(() => {
    const raw = Math.round(Math.pow(10, logX));
    return Math.max(MIN_X, Math.min(MAX_X, raw));
  }, [logX]);

  const baseData = useMemo(() => {
    const { primes, liAtPrime } = getPrimeLiCache();
    const minSample = 2;
    const primeCount = countPrimesUpTo(primes, upperX);

    const xs = new Float64Array(CURVE_SAMPLES + 1);
    const lis = new Float64Array(CURVE_SAMPLES + 1);
    const xlogs = new Float64Array(CURVE_SAMPLES + 1);
    const sqrts = new Float64Array(CURVE_SAMPLES + 1);

    for (let i = 0; i <= CURVE_SAMPLES; i += 1) {
      const t =
        i === CURVE_SAMPLES ? upperX : minSample + ((upperX - minSample) * i) / CURVE_SAMPLES;
      xs[i] = t;
      lis[i] = approxLi(t);
      xlogs[i] = approxXOverLogX(t);
      sqrts[i] = Math.sqrt(t);
    }

    const endPi = primeCount;
    const endLi = lis[CURVE_SAMPLES];
    const endXLog = xlogs[CURVE_SAMPLES];
    const endSqrt = sqrts[CURVE_SAMPLES];

    let maxDiff = endLi - endPi;
    let minDiff = liAtPrime[0] - 1;
    for (let i = 1; i < primeCount; i += 1) {
      const liP = liAtPrime[i];
      const beforeJump = liP - i;
      const afterJump = liP - (i + 1);
      if (beforeJump > maxDiff) maxDiff = beforeJump;
      if (afterJump < minDiff) minDiff = afterJump;
    }

    return {
      primes,
      liAtPrime,
      primeCount,
      xs,
      lis,
      xlogs,
      sqrts,
      maxDiff,
      minDiff,
      endPi,
      endLi,
      endXLog,
      endSqrt
    };
  }, [upperX]);

  const chart = useMemo(() => {
    const minSample = 2;
    const plotLeft = isCompact ? 54 : 64;
    const plotRight = isCompact ? 274 : 734;
    const plotW = plotRight - plotLeft;
    const xSpan = Math.max(1, upperX - minSample);

    const mapX = (x: number) => plotLeft + ((x - minSample) / xSpan) * plotW;

    // 上段：階段と近似曲線（PC: y 28..208 / 狭幅: y 12..136）
    const topTopY = isCompact ? 12 : 28;
    const topZeroY = isCompact ? 136 : 208;
    const topH = topZeroY - topTopY;
    const topMax = Math.ceil(Math.max(8, baseData.endPi, baseData.endLi, baseData.endXLog) * 1.08);
    const mapTopY = (y: number) => topZeroY - (y / topMax) * topH;

    // 上段 π(x)：x=2 で右連続に 1、実際の素数位置でのみ +1 ジャンプ
    const piParts: string[] = [`M ${mapX(2).toFixed(2)} ${mapTopY(1).toFixed(2)}`];
    for (let i = 1; i < baseData.primeCount; i += 1) {
      piParts.push(`H ${mapX(baseData.primes[i]).toFixed(2)} V ${mapTopY(i + 1).toFixed(2)}`);
    }
    if (baseData.primes[baseData.primeCount - 1] < upperX) {
      piParts.push(`H ${mapX(upperX).toFixed(2)}`);
    }
    const piStepPath = piParts.join(' ');

    const buildLinePath = (arr: Float64Array, mapY: (v: number) => number) => {
      const parts: string[] = new Array(CURVE_SAMPLES + 1);
      for (let i = 0; i <= CURVE_SAMPLES; i += 1) {
        parts[i] = `${i === 0 ? 'M' : 'L'} ${mapX(baseData.xs[i]).toFixed(2)} ${mapY(arr[i]).toFixed(2)}`;
      }
      return parts.join(' ');
    };

    // 下段：誤差 Li(x) - pi(x) と sqrt(x)（負の領域を含む。PC: y 250..372 / 狭幅: y 12..130）
    const errTopY = isCompact ? 12 : 250;
    const errBottomY = isCompact ? 130 : 372;
    const errTotalH = errBottomY - errTopY;
    const errMax = Math.ceil(
      Math.max(3, baseData.maxDiff, showSqrtBand ? baseData.endSqrt : 0) * 1.15
    );
    const errMin = -Math.max(
      Math.ceil(Math.max(1, -baseData.minDiff) * 1.2),
      Math.ceil(errMax * 0.18)
    );
    const errSpan = errMax - errMin;
    const mapErrY = (v: number) => errTopY + ((errMax - v) / errSpan) * errTotalH;
    const errZeroY = mapErrY(0);

    // 下段 Li(x) - pi(x)：x=2 で -1、曲線サンプルと素数点での -1 ジャンプを合成
    const diffParts: string[] = [
      `M ${mapX(2).toFixed(2)} ${mapErrY(baseData.liAtPrime[0] - 1).toFixed(2)}`
    ];
    let curPi = 1;
    let pIdx = 1;
    let sIdx = 1;

    while (pIdx < baseData.primeCount || sIdx <= CURVE_SAMPLES) {
      const nextP = pIdx < baseData.primeCount ? baseData.primes[pIdx] : Infinity;
      const nextS = sIdx <= CURVE_SAMPLES ? baseData.xs[sIdx] : Infinity;

      if (nextS < nextP) {
        const v = baseData.lis[sIdx] - curPi;
        diffParts.push(`L ${mapX(nextS).toFixed(2)} ${mapErrY(v).toFixed(2)}`);
        sIdx += 1;
      } else {
        const liP = baseData.liAtPrime[pIdx];
        const px = mapX(nextP).toFixed(2);
        const yBefore = mapErrY(liP - curPi).toFixed(2);
        curPi = pIdx + 1;
        const yAfter = mapErrY(liP - curPi).toFixed(2);
        diffParts.push(`L ${px} ${yBefore} V ${yAfter}`);
        pIdx += 1;
        if (nextS === nextP) {
          sIdx += 1;
        }
      }
    }
    const diffPath = diffParts.join(' ');

    return {
      topMax,
      errMax,
      errMin,
      topTopY,
      topZeroY,
      errTopY,
      errZeroY,
      errBottomY,
      plotLeft,
      plotRight,
      piStepPath,
      liPath: buildLinePath(baseData.lis, mapTopY),
      xLogXPath: buildLinePath(baseData.xlogs, mapTopY),
      diffPath,
      sqrtPath: buildLinePath(baseData.sqrts, mapErrY),
      endPi: baseData.endPi,
      endLi: baseData.endLi,
      endXLog: baseData.endXLog,
      endSqrt: baseData.endSqrt
    };
  }, [baseData, upperX, showSqrtBand, isCompact]);

  return (
    <div
      className="complex-lab prime-fig-lab"
      role="region"
      aria-label="対話型図解 0.2：ズームアウトする素数の階段と誤差の揺らぎ"
    >
      <div className="complex-lab-head">
        <div>
          <h4 className="complex-lab-title">
            対話型図解 0.2：ズームアウトする素数の階段と誤差の揺らぎ
          </h4>
          <p className="complex-lab-sub">
            上限 <MathInline tex={`X = ${upperX.toLocaleString('en-US')}`} /> まで表示範囲を変えながら、不連続な階段{' '}
            <MathInline tex="\pi(x)" /> が <MathInline tex="\operatorname{Li}(x)" />{' '}
            に吸い寄せられる様子と、誤差 <MathInline tex="\operatorname{Li}(x)-\pi(x)" /> の大きさを{' '}
            <MathInline tex="\sqrt{x}" /> と比較できます。
          </p>
        </div>
      </div>

      <div ref={panelRef} className="barcode-panel">
        {isCompact ? (
          <div className="staircase-compact-stack">
            <div className="staircase-compact-section">
              <p className="staircase-compact-title">上段：素数の階段 π(x) と連続近似曲線</p>
              <div className="staircase-compact-legend">
                <span className="staircase-compact-legend-item is-main">
                  <span className="staircase-compact-line" aria-hidden="true" />
                  π(x)
                </span>
                {showLi && (
                  <span className="staircase-compact-legend-item is-main">
                    <span className="staircase-compact-line is-li" aria-hidden="true" />
                    Li(x)
                  </span>
                )}
                {showXLogX && (
                  <span className="staircase-compact-legend-item">
                    <span className="staircase-compact-line is-xlogx" aria-hidden="true" />
                    x / log x
                  </span>
                )}
              </div>
              <svg
                className="complex-svg prime-static-svg"
                viewBox="0 0 280 148"
                role="img"
                aria-label={`x=2 から ${upperX} までの素数計数関数と近似曲線`}
              >
                <rect x="0" y="0" width="280" height="148" rx="6" fill="var(--bg-main)" />
                <line
                  x1={chart.plotLeft}
                  y1={chart.topZeroY}
                  x2={chart.plotRight}
                  y2={chart.topZeroY}
                  stroke="var(--text-sub)"
                  strokeWidth="1"
                />
                <line
                  x1={chart.plotLeft}
                  y1={chart.topTopY}
                  x2={chart.plotLeft}
                  y2={chart.topZeroY}
                  stroke="var(--text-sub)"
                  strokeWidth="1"
                />
                <line
                  x1={chart.plotLeft - 4}
                  y1={chart.topTopY}
                  x2={chart.plotLeft}
                  y2={chart.topTopY}
                  stroke="var(--text-sub)"
                  strokeWidth="1"
                />
                <line
                  x1={chart.plotLeft - 4}
                  y1={chart.topZeroY}
                  x2={chart.plotLeft}
                  y2={chart.topZeroY}
                  stroke="var(--text-sub)"
                  strokeWidth="1"
                />
                <text
                  x={chart.plotLeft - 6}
                  y={chart.topTopY}
                  dy="0.35em"
                  textAnchor="end"
                  fontSize="12.5"
                  fill="var(--text-sub)"
                >
                  {chart.topMax.toLocaleString('ja-JP')}
                </text>
                <text
                  x={chart.plotLeft - 6}
                  y={chart.topZeroY}
                  dy="0.35em"
                  textAnchor="end"
                  fontSize="12.5"
                  fill="var(--text-sub)"
                >
                  0
                </text>
                {showXLogX && (
                  <path
                    d={chart.xLogXPath}
                    fill="none"
                    stroke="var(--point-conj)"
                    strokeWidth="1.7"
                    strokeDasharray="4,3"
                  />
                )}
                {showLi && (
                  <path
                    d={chart.liPath}
                    fill="none"
                    stroke="var(--critical-line-stroke)"
                    strokeWidth="1.9"
                  />
                )}
                <path d={chart.piStepPath} fill="none" stroke="var(--accent)" strokeWidth="2" />
              </svg>
            </div>

            <div className="staircase-compact-section">
              <p className="staircase-compact-title">下段：誤差 Li(x) − π(x) と基準スケール √x の比較</p>
              <div className="staircase-compact-legend">
                <span className="staircase-compact-legend-item is-main">
                  <span className="staircase-compact-line" aria-hidden="true" />
                  Li(x) − π(x)
                </span>
                {showSqrtBand && (
                  <span className="staircase-compact-legend-item">
                    <span className="staircase-compact-line is-sqrt" aria-hidden="true" />
                    √x
                  </span>
                )}
              </div>
              <svg
                className="complex-svg prime-static-svg"
                viewBox="0 0 280 162"
                role="img"
                aria-label={`x=2 から ${upperX} までの誤差 Li(x) − π(x) と √x の比較`}
              >
                <rect x="0" y="0" width="280" height="162" rx="6" fill="var(--bg-main)" />
                <line
                  x1={chart.plotLeft}
                  y1={chart.errBottomY}
                  x2={chart.plotRight}
                  y2={chart.errBottomY}
                  stroke="var(--border-subtle)"
                  strokeWidth="0.9"
                  strokeDasharray="2.5,2.5"
                />
                <line
                  x1={chart.plotLeft}
                  y1={chart.errZeroY}
                  x2={chart.plotRight}
                  y2={chart.errZeroY}
                  stroke="var(--text-sub)"
                  strokeWidth="1"
                />
                <line
                  x1={chart.plotLeft}
                  y1={chart.errTopY}
                  x2={chart.plotLeft}
                  y2={chart.errBottomY}
                  stroke="var(--text-sub)"
                  strokeWidth="1"
                />
                <line
                  x1={chart.plotLeft - 4}
                  y1={chart.errTopY}
                  x2={chart.plotLeft}
                  y2={chart.errTopY}
                  stroke="var(--text-sub)"
                  strokeWidth="1"
                />
                <line
                  x1={chart.plotLeft - 4}
                  y1={chart.errZeroY}
                  x2={chart.plotLeft}
                  y2={chart.errZeroY}
                  stroke="var(--text-sub)"
                  strokeWidth="1"
                />
                <line
                  x1={chart.plotLeft - 4}
                  y1={chart.errBottomY}
                  x2={chart.plotLeft}
                  y2={chart.errBottomY}
                  stroke="var(--text-sub)"
                  strokeWidth="1"
                />
                <text
                  x={chart.plotLeft - 6}
                  y={chart.errTopY}
                  dy="0.35em"
                  textAnchor="end"
                  fontSize="12.5"
                  fill="var(--text-sub)"
                >
                  {chart.errMax.toLocaleString('ja-JP')}
                </text>
                <text
                  x={chart.plotLeft - 6}
                  y={chart.errZeroY}
                  dy="0.35em"
                  textAnchor="end"
                  fontSize="12.5"
                  fill="var(--text-sub)"
                >
                  0
                </text>
                <text
                  x={chart.plotLeft - 6}
                  y={chart.errBottomY}
                  dy="0.35em"
                  textAnchor="end"
                  fontSize="12.5"
                  fill="var(--text-sub)"
                >
                  {`−${Math.abs(chart.errMin).toLocaleString('ja-JP')}`}
                </text>
                {showSqrtBand && (
                  <path
                    d={chart.sqrtPath}
                    fill="none"
                    stroke="var(--point-sym)"
                    strokeWidth="1.7"
                    strokeDasharray="5,3"
                  />
                )}
                <path
                  d={chart.diffPath}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <text x={chart.plotLeft} y="152" fontSize="12.5" fill="var(--text-sub)">
                  x = 2
                </text>
                <text
                  x={chart.plotRight}
                  y="152"
                  textAnchor="end"
                  fontSize="12.5"
                  fill="var(--text-sub)"
                >
                  X = {upperX.toLocaleString('ja-JP')}
                </text>
              </svg>
            </div>
          </div>
        ) : (
          <svg
            className="complex-svg prime-static-svg"
            viewBox="0 0 760 400"
            role="img"
            aria-label={`x=2 から ${upperX} までの素数計数関数と誤差比較グラフ`}
          >
            <rect x="0" y="0" width="760" height="400" rx="6" fill="var(--bg-main)" />

            {/* 上段パネル */}
            <text x={chart.plotLeft} y="20" fontSize="13" fontWeight="bold" fill="var(--text-main)">
              上段：素数の階段 π(x) と連続近似曲線
            </text>
            <line
              x1={chart.plotLeft}
              y1={chart.topZeroY}
              x2={chart.plotRight}
              y2={chart.topZeroY}
              stroke="var(--text-sub)"
              strokeWidth="1.2"
            />
            <line
              x1={chart.plotLeft}
              y1={chart.topTopY}
              x2={chart.plotLeft}
              y2={chart.topZeroY}
              stroke="var(--text-sub)"
              strokeWidth="1.2"
            />
            <line
              x1={chart.plotLeft - 4}
              y1={chart.topTopY}
              x2={chart.plotLeft}
              y2={chart.topTopY}
              stroke="var(--text-sub)"
              strokeWidth="1.2"
            />
            <line
              x1={chart.plotLeft - 4}
              y1={chart.topZeroY}
              x2={chart.plotLeft}
              y2={chart.topZeroY}
              stroke="var(--text-sub)"
              strokeWidth="1.2"
            />
            <text
              x={chart.plotLeft - 8}
              y={chart.topTopY}
              dy="0.35em"
              textAnchor="end"
              fontSize="12"
              fill="var(--text-sub)"
            >
              {chart.topMax.toLocaleString('ja-JP')}
            </text>
            <text
              x={chart.plotLeft - 8}
              y={chart.topZeroY}
              dy="0.35em"
              textAnchor="end"
              fontSize="12"
              fill="var(--text-sub)"
            >
              0
            </text>

            {showXLogX && (
              <path
                d={chart.xLogXPath}
                fill="none"
                stroke="var(--point-conj)"
                strokeWidth="2"
                strokeDasharray="5,4"
              />
            )}
            {showLi && (
              <path
                d={chart.liPath}
                fill="none"
                stroke="var(--critical-line-stroke)"
                strokeWidth="2.3"
              />
            )}
            <path d={chart.piStepPath} fill="none" stroke="var(--accent)" strokeWidth="2.4" />

            {/* 上段凡例 */}
            <g fontSize="12">
              <line x1="82" y1="46" x2="104" y2="46" stroke="var(--accent)" strokeWidth="2.5" />
              <text x="110" y="50" fill="var(--text-main)">
                π(x)
              </text>
              {showLi && (
                <>
                  <line
                    x1="156"
                    y1="46"
                    x2="178"
                    y2="46"
                    stroke="var(--critical-line-stroke)"
                    strokeWidth="2.4"
                  />
                  <text x="184" y="50" fill="var(--text-main)">
                    Li(x)
                  </text>
                </>
              )}
              {showXLogX && (
                <>
                  <line
                    x1="234"
                    y1="46"
                    x2="256"
                    y2="46"
                    stroke="var(--point-conj)"
                    strokeWidth="2"
                    strokeDasharray="4,3"
                  />
                  <text x="262" y="50" fill="var(--text-sub)">
                    x / log x
                  </text>
                </>
              )}
            </g>

            {/* 下段パネル */}
            <text x={chart.plotLeft} y="238" fontSize="13" fontWeight="bold" fill="var(--text-main)">
              下段：誤差 Li(x) − π(x) と基準スケール √x の比較
            </text>
            <line
              x1={chart.plotLeft}
              y1={chart.errBottomY}
              x2={chart.plotRight}
              y2={chart.errBottomY}
              stroke="var(--border-subtle)"
              strokeWidth="1"
              strokeDasharray="3,3"
            />
            <line
              x1={chart.plotLeft}
              y1={chart.errZeroY}
              x2={chart.plotRight}
              y2={chart.errZeroY}
              stroke="var(--text-sub)"
              strokeWidth="1.2"
            />
            <line
              x1={chart.plotLeft}
              y1={chart.errTopY}
              x2={chart.plotLeft}
              y2={chart.errBottomY}
              stroke="var(--text-sub)"
              strokeWidth="1.2"
            />
            <line
              x1={chart.plotLeft - 4}
              y1={chart.errTopY}
              x2={chart.plotLeft}
              y2={chart.errTopY}
              stroke="var(--text-sub)"
              strokeWidth="1.2"
            />
            <line
              x1={chart.plotLeft - 4}
              y1={chart.errZeroY}
              x2={chart.plotLeft}
              y2={chart.errZeroY}
              stroke="var(--text-sub)"
              strokeWidth="1.2"
            />
            <line
              x1={chart.plotLeft - 4}
              y1={chart.errBottomY}
              x2={chart.plotLeft}
              y2={chart.errBottomY}
              stroke="var(--text-sub)"
              strokeWidth="1.2"
            />
            <text
              x={chart.plotLeft - 8}
              y={chart.errTopY}
              dy="0.35em"
              textAnchor="end"
              fontSize="12"
              fill="var(--text-sub)"
            >
              {chart.errMax.toLocaleString('ja-JP')}
            </text>
            <text
              x={chart.plotLeft - 8}
              y={chart.errZeroY}
              dy="0.35em"
              textAnchor="end"
              fontSize="12"
              fill="var(--text-sub)"
            >
              0
            </text>
            <text
              x={chart.plotLeft - 8}
              y={chart.errBottomY}
              dy="0.35em"
              textAnchor="end"
              fontSize="12"
              fill="var(--text-sub)"
            >
              {`−${Math.abs(chart.errMin).toLocaleString('ja-JP')}`}
            </text>

            {showSqrtBand && (
              <path
                d={chart.sqrtPath}
                fill="none"
                stroke="var(--point-sym)"
                strokeWidth="2"
                strokeDasharray="6,4"
              />
            )}
            <path
              d={chart.diffPath}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* 下段凡例 */}
            <g fontSize="12">
              <line x1="82" y1="266" x2="104" y2="266" stroke="var(--accent)" strokeWidth="2.3" />
              <text x="110" y="270" fill="var(--text-main)">
                Li(x) − π(x)
              </text>
              {showSqrtBand && (
                <>
                  <line
                    x1="196"
                    y1="266"
                    x2="218"
                    y2="266"
                    stroke="var(--point-sym)"
                    strokeWidth="2"
                    strokeDasharray="5,3"
                  />
                  <text x="224" y="270" fill="var(--text-sub)">
                    √x
                  </text>
                </>
              )}
            </g>

            <text x={chart.plotLeft} y="392" fontSize="12" fill="var(--text-sub)">
              x = 2
            </text>
            <text x={chart.plotRight} y="392" textAnchor="end" fontSize="12" fill="var(--text-sub)">
              X = {upperX.toLocaleString('ja-JP')}
            </text>
          </svg>
        )}
      </div>

      <div className="barcode-bottom-grid">
        <div className="complex-control-card">
          <div className="complex-slider-row">
            <label className="complex-slider-label" htmlFor="staircase-zoom-x">
              <span>
                表示上限 <MathInline tex="X" />（対数スケール）
              </span>
              <span className="complex-mono">{upperX.toLocaleString('ja-JP')}</span>
            </label>
            <input
              id="staircase-zoom-x"
              className="complex-slider"
              type="range"
              min={MIN_LOG_X}
              max={MAX_LOG_X}
              step={LOG_STEP}
              value={logX}
              onChange={(e) => setLogX(Number(e.target.value))}
            />
          </div>

          <div className="complex-preset-row">
            {PRESETS.map((val) => (
              <button
                key={val}
                type="button"
                className="complex-preset-btn"
                onClick={() => setLogX(xToSliderLog(val))}
              >
                {val.toLocaleString('ja-JP')}
              </button>
            ))}
          </div>

          <label className="wb-checkbox-row" style={{ marginTop: 12 }}>
            <input type="checkbox" checked={showLi} onChange={(e) => setShowLi(e.target.checked)} />
            <span>
              対数積分 <MathInline tex="\operatorname{Li}(x)" />（橙実線）を表示
            </span>
          </label>
          <label className="wb-checkbox-row">
            <input
              type="checkbox"
              checked={showXLogX}
              onChange={(e) => setShowXLogX(e.target.checked)}
            />
            <span>
              粗い近似 <MathInline tex="x/\log x" />（灰破線）を表示
            </span>
          </label>
          <label className="wb-checkbox-row">
            <input
              type="checkbox"
              checked={showSqrtBand}
              onChange={(e) => setShowSqrtBand(e.target.checked)}
            />
            <span>
              平方根スケール <MathInline tex="\sqrt{x}" />（緑破線）を比較表示
            </span>
          </label>
        </div>

        <div className="complex-control-card">
          <table className="complex-readout-table">
            <thead>
              <tr>
                <th>
                  <MathInline tex={`X = ${upperX.toLocaleString('en-US')}`} /> での値
                </th>
                <th>計算結果</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <MathInline tex="\pi(X)" />（実際の素数個数）
                </td>
                <td className="complex-mono">{chart.endPi.toLocaleString('ja-JP')}</td>
              </tr>
              <tr>
                <td>
                  <MathInline tex="\operatorname{Li}(X)" />（対数積分）
                </td>
                <td className="complex-mono">{chart.endLi.toFixed(2)}</td>
              </tr>
              <tr>
                <td>
                  <MathInline tex="X/\log X" />
                </td>
                <td className="complex-mono">{chart.endXLog.toFixed(2)}</td>
              </tr>
              <tr>
                <td>
                  誤差 <MathInline tex="\operatorname{Li}(X)-\pi(X)" /> vs{' '}
                  <MathInline tex="\sqrt{X}" />
                </td>
                <td className="complex-mono">
                  {(chart.endLi - chart.endPi).toFixed(2)} / √X ≈ {chart.endSqrt.toFixed(2)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <p className="complex-lab-disclaimer">
        ※ 数値計算は直感を得るための実験であり、証明ではありません（本図のオフセット付き{' '}
        <MathInline tex="\operatorname{Li}(x)" /> は小さな <MathInline tex="x = 2, 3, 4, 5, 7" /> では{' '}
        <MathInline tex="\operatorname{Li}(x) < \pi(x)" /> となる一方、<MathInline tex="x = 6" /> では{' '}
        <MathInline tex="\operatorname{Li}(6) > \pi(6)" /> と逆転し、<MathInline tex="x \ge 8" />{' '}
        はこの図の範囲内で常に <MathInline tex="\operatorname{Li}(x) > \pi(x)" />{' '}
        です。この序盤の逆転は十分先のリトルウッドの定理とは別で、はるか巨大な{' '}
        <MathInline tex="x" /> ではリトルウッドの定理により{' '}
        <MathInline tex="\operatorname{Li}(x) < \pi(x)" />、さらに主値積分{' '}
        <MathInline tex="\operatorname{li}(x)" /> でも <MathInline tex="\operatorname{li}(x) < \pi(x)" />{' '}
        となる場所が無限回現れます）。
      </p>
    </div>
  );
}
