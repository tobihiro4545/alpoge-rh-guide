import { useEffect, useMemo, useRef, useState } from 'react';
import { getLongestPrimeDesert, inspectPrimeWindow, isPrimeSmall } from '../utils/primeMath';
import { MathInline } from './Math';

const WINDOW_LENGTH = 200;
const COMPACT_PANEL_WIDTH = 540;
const PC_ROW_STARTS = [0, 50, 100, 150];
const COMPACT_ROW_STARTS = [0, 20, 40, 60, 80, 100, 120, 140, 160, 180];
const PRESETS = [
  { label: '2〜201（序盤・密集）', start: 2 },
  { label: '80〜279（最長13個）', start: 80 },
  { label: '1,300〜1,499', start: 1300 },
  { label: '9,500〜9,699', start: 9500 },
  { label: '90,000〜90,199', start: 90000 }
];

function formatInt(n: number): string {
  return n.toLocaleString('ja-JP');
}

export function InteractivePrimeBarcode() {
  const [start, setStart] = useState<number>(2);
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

  const longestRecord = useMemo(() => getLongestPrimeDesert(), []);
  const stats = useMemo(() => inspectPrimeWindow(start, WINDOW_LENGTH), [start]);

  const maxWindowStart = longestRecord.rangeEnd - WINDOW_LENGTH + 1;
  const longestSpanStart = longestRecord.prevPrime ?? longestRecord.start;
  const longestSpanEnd = longestRecord.nextPrime ?? longestRecord.end;
  const longestSpanLength = longestSpanEnd - longestSpanStart + 1;
  const longestWindowStart = Math.max(
    longestRecord.rangeStart,
    Math.min(
      maxWindowStart,
      longestSpanStart - Math.floor((WINDOW_LENGTH - longestSpanLength) / 2)
    )
  );
  const isLongestInView =
    longestRecord.length > 0 &&
    stats.start <= longestSpanStart &&
    stats.end >= longestSpanEnd;

  const rangeCapLabel =
    longestRecord.rangeEnd % 10000 === 0
      ? `${formatInt(longestRecord.rangeEnd / 10000)}万以下`
      : `${formatInt(longestRecord.rangeEnd)}以下`;

  const observedAvgGap =
    stats.primes.length >= 2
      ? ((stats.primes[stats.primes.length - 1] - stats.primes[0]) / (stats.primes.length - 1)).toFixed(2)
      : '—';

  return (
    <div
      className="complex-lab prime-fig-lab"
      role="region"
      aria-label="対話型図解 1.1：素数砂漠と双子素数の分布バーコード"
    >
      <div className="complex-lab-head">
        <div>
          <h4 className="complex-lab-title">
            対話型図解 1.1：素数砂漠と双子素数の分布バーコード
          </h4>
          <p className="complex-lab-sub">
            連続する 200 個の整数区間 <MathInline tex={`[${stats.start},\\ ${stats.end}]`} />{' '}
            をバーコード表示します。青が通常の素数、琥珀が双子素数（相方が区間外にある場合も含む）、強調枠が区間内の最長合成数ギャップ（素数砂漠、最長が複数ある場合は先頭）です。
          </p>
        </div>
      </div>

      <div className={`barcode-record-bar${isLongestInView ? ' is-in-view' : ''}`}>
        <div className="barcode-record-body">
          <div className="barcode-record-head">
            <span className="barcode-record-badge">{rangeCapLabel}で最長</span>
            <span className="barcode-record-summary">
              <strong className="complex-mono">
                {formatInt(longestRecord.start)}〜{formatInt(longestRecord.end)}
              </strong>
              （合成数が <strong className="complex-mono">{formatInt(longestRecord.length)}</strong>{' '}
              個連続）
            </span>
            {isLongestInView && <span className="barcode-record-status">現在の窓に表示中</span>}
          </div>
          {longestRecord.prevPrime !== null &&
            longestRecord.nextPrime !== null &&
            longestRecord.primeGap !== null && (
              <p className="barcode-record-detail">
                両側の素数{' '}
                <span className="complex-mono">{formatInt(longestRecord.prevPrime)}</span> と{' '}
                <span className="complex-mono">{formatInt(longestRecord.nextPrime)}</span> の間隔は{' '}
                <strong className="complex-mono">{formatInt(longestRecord.primeGap)}</strong>
                （連続合成数 <span className="complex-mono">{formatInt(longestRecord.length)}</span>{' '}
                個 + 1）
              </p>
            )}
        </div>
        <button
          type="button"
          className={`barcode-record-btn${isLongestInView ? ' is-active' : ''}`}
          aria-pressed={isLongestInView}
          onClick={() => setStart(longestWindowStart)}
        >
          {isLongestInView ? '最長区間を表示中' : '最長区間を表示'}
        </button>
      </div>

      <div ref={panelRef} className="barcode-panel">
        {isCompact ? (
          <div
            className="barcode-compact-list"
            role="img"
            aria-label={`区間 ${stats.start} から ${stats.end} までの素数分布バーコード`}
          >
            {COMPACT_ROW_STARTS.map((offset, rowIdx) => {
              const rowBegin = stats.start + offset;
              const rowEnd = rowBegin + 19;
              return (
                <div key={rowIdx} className="barcode-compact-row">
                  <div className="barcode-compact-range">
                    {rowBegin}–{rowEnd}
                  </div>
                  <div className="barcode-compact-bars">
                    {Array.from({ length: 20 }, (_, colIdx) => {
                      const n = rowBegin + colIdx;
                      const prime = isPrimeSmall(n);
                      const twin = prime && stats.twinPrimeSet.has(n);
                      const inMaxDesert =
                        !prime &&
                        stats.maxDesertLen > 0 &&
                        n >= stats.maxDesertStart &&
                        n <= stats.maxDesertEnd;

                      const barClass = prime
                        ? twin
                          ? 'barcode-compact-bar is-twin'
                          : 'barcode-compact-bar is-prime'
                        : inMaxDesert
                          ? 'barcode-compact-bar is-composite is-desert'
                          : 'barcode-compact-bar is-composite';

                      return (
                        <span
                          key={n}
                          className={barClass}
                          title={prime ? `${n}（${twin ? '双子素数' : '素数'}）` : `${n}（合成数）`}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <svg
            className="complex-svg prime-static-svg"
            viewBox="0 0 740 198"
            role="img"
            aria-label={`区間 ${stats.start} から ${stats.end} までの素数分布バーコード`}
          >
            <rect x="0" y="0" width="740" height="198" rx="6" fill="var(--bg-main)" />
            {PC_ROW_STARTS.map((offset, rowIdx) => {
              const yTop = 18 + rowIdx * 44;
              const rowBegin = stats.start + offset;
              const rowEnd = rowBegin + 49;
              return (
                <g key={rowIdx}>
                  <text x="12" y={yTop + 17} fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text-sub)">
                    {rowBegin}–{rowEnd}
                  </text>
                  {Array.from({ length: 50 }, (_, colIdx) => {
                    const n = rowBegin + colIdx;
                    const x = 112 + colIdx * 12.2;
                    const prime = isPrimeSmall(n);
                    const twin = prime && stats.twinPrimeSet.has(n);
                    const inMaxDesert =
                      stats.maxDesertLen > 0 && n >= stats.maxDesertStart && n <= stats.maxDesertEnd;

                    if (prime) {
                      return (
                        <g key={n}>
                          <rect
                            x={x}
                            y={yTop}
                            width="9.4"
                            height="24"
                            rx="2"
                            fill={twin ? 'var(--critical-line-stroke)' : 'var(--accent)'}
                          />
                          <title>
                            {n}（{twin ? '双子素数' : '素数'}）
                          </title>
                        </g>
                      );
                    }

                    return (
                      <g key={n}>
                        <rect
                          x={x + 1}
                          y={yTop + 6}
                          width="7.4"
                          height="12"
                          rx="1.5"
                          fill={inMaxDesert ? 'var(--critical-strip-fill)' : 'var(--border-subtle)'}
                          stroke={inMaxDesert ? 'var(--accent)' : 'none'}
                          strokeWidth={inMaxDesert ? '1' : '0'}
                        />
                        <title>{n}（合成数）</title>
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        )}

        <div className="barcode-legend-row">
          <span className="barcode-legend-item">
            <span className="barcode-swatch is-prime" aria-hidden="true" />
            素数
          </span>
          <span className="barcode-legend-item">
            <span className="barcode-swatch is-twin" aria-hidden="true" />
            双子素数（差 2）
          </span>
          <span className="barcode-legend-item">
            <span className="barcode-swatch is-desert" aria-hidden="true" />
            表示区間内の最長素数砂漠（{formatInt(stats.maxDesertLen)} 連続合成数：
            {formatInt(stats.maxDesertStart)}〜{formatInt(stats.maxDesertEnd)}）
          </span>
        </div>
      </div>

      <div className="barcode-bottom-grid">
        <div className="complex-control-card">
          <div className="complex-slider-row">
            <label className="complex-slider-label" htmlFor="prime-window-start">
              <span>
                区間の開始位置 <MathInline tex="a" />
              </span>
              <span className="complex-mono">{stats.start.toLocaleString('ja-JP')}</span>
            </label>
            <input
              id="prime-window-start"
              className="complex-slider"
              type="range"
              min={longestRecord.rangeStart}
              max={maxWindowStart}
              step={1}
              value={stats.start}
              onChange={(e) => setStart(Number(e.target.value))}
            />
          </div>
          <div className="complex-preset-row">
            {PRESETS.map((p) => (
              <button
                key={p.start}
                type="button"
                className="complex-preset-btn"
                onClick={() => setStart(p.start)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="complex-control-card">
          <table className="complex-readout-table">
            <thead>
              <tr>
                <th>指標（区間幅 200）</th>
                <th>実測 / 理論値</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>区間内の素数個数</td>
                <td className="complex-mono">
                  {stats.primes.length} 個（対数密度積分 {stats.expectedByLog.toFixed(1)} 個）
                </td>
              </tr>
              <tr>
                <td>表示区間内の最長素数砂漠</td>
                <td className="complex-mono">
                  {formatInt(stats.maxDesertLen)} 連続（{formatInt(stats.maxDesertStart)}〜
                  {formatInt(stats.maxDesertEnd)}）
                </td>
              </tr>
              <tr>
                <td>
                  平均間隔 vs <MathInline tex="\log(a+100)" />
                </td>
                <td className="complex-mono">
                  実測 {observedAvgGap} / 理論 {stats.meanGapTheoretical.toFixed(2)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <p className="complex-lab-disclaimer">
        ※ これは厳密なふるいテーブル（2〜100,000）を用いた観察用の可視化であり、双子素数の無限性や誤差限界の証明ではありません。
      </p>
    </div>
  );
}
