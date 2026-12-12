import { useMemo, useState } from 'react';
import { approxLi, approxXOverLogX, exactPi } from '../utils/primeMath';
import { MathInline } from './Math';

const MIN_X = 30;
const MAX_X = 100000;
const PRESETS = [30, 100, 1000, 10000, 100000];

export function InteractivePrimeStaircase() {
  const [logX, setLogX] = useState<number>(Math.log10(1000));
  const [showLi, setShowLi] = useState<boolean>(true);
  const [showXLogX, setShowXLogX] = useState<boolean>(true);
  const [showSqrtBand, setShowSqrtBand] = useState<boolean>(true);

  const upperX = useMemo(() => {
    const raw = Math.round(Math.pow(10, logX));
    return Math.max(MIN_X, Math.min(MAX_X, raw));
  }, [logX]);

  const chart = useMemo(() => {
    const samples = 130;
    const minSample = 2;
    const xs: number[] = [];
    const pis: number[] = [];
    const lis: number[] = [];
    const xlogs: number[] = [];
    const diffs: number[] = [];
    const sqrts: number[] = [];

    for (let i = 0; i <= samples; i += 1) {
      const t = minSample + ((upperX - minSample) * i) / samples;
      const piVal = exactPi(t);
      const liVal = approxLi(t);
      const xlogVal = approxXOverLogX(t);
      xs.push(t);
      pis.push(piVal);
      lis.push(liVal);
      xlogs.push(xlogVal);
      diffs.push(liVal - piVal);
      sqrts.push(Math.sqrt(t));
    }

    const maxY = Math.max(8, pis[pis.length - 1], lis[lis.length - 1]) * 1.08;
    const maxErr =
      Math.max(3, ...diffs.map((d) => Math.abs(d)), ...(showSqrtBand ? sqrts : [0])) * 1.15;

    const plotLeft = 64;
    const plotRight = 734;
    const plotW = plotRight - plotLeft;

    const mapX = (x: number) =>
      plotLeft + ((x - minSample) / Math.max(1, upperX - minSample)) * plotW;

    // 上段：階段と近似曲線 (y: 26..218)
    const topZeroY = 218;
    const topH = 190;
    const mapTopY = (y: number) => topZeroY - (y / maxY) * topH;

    let piStepPath = '';
    if (upperX <= 400) {
      let prevPi = 0;
      piStepPath = `M ${mapX(2).toFixed(1)} ${mapTopY(0).toFixed(1)}`;
      for (let n = 2; n <= upperX; n += 1) {
        const curPi = exactPi(n);
        const px = mapX(n).toFixed(1);
        piStepPath += ` L ${px} ${mapTopY(prevPi).toFixed(1)} L ${px} ${mapTopY(curPi).toFixed(1)}`;
        prevPi = curPi;
      }
    } else {
      piStepPath = xs
        .map((x, idx) => {
          const px = mapX(x).toFixed(1);
          const py = mapTopY(pis[idx]).toFixed(1);
          if (idx === 0) return `M ${px} ${py}`;
          const prevY = mapTopY(pis[idx - 1]).toFixed(1);
          return `L ${px} ${prevY} L ${px} ${py}`;
        })
        .join(' ');
    }

    const buildLinePath = (arr: number[], mapY: (v: number) => number) =>
      xs
        .map((x, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(arr[idx]).toFixed(1)}`)
        .join(' ');

    // 下段：誤差 Li(x) - pi(x) と sqrt(x) (y: 262..370)
    const errZeroY = 370;
    const errH = 108;
    const mapErrY = (v: number) => errZeroY - (v / maxErr) * errH;

    return {
      maxY,
      maxErr,
      topZeroY,
      errZeroY,
      plotLeft,
      plotRight,
      piStepPath,
      liPath: buildLinePath(lis, mapTopY),
      xLogXPath: buildLinePath(xlogs, mapTopY),
      diffPath: buildLinePath(diffs, mapErrY),
      sqrtPath: buildLinePath(sqrts, mapErrY),
      endPi: exactPi(upperX),
      endLi: approxLi(upperX),
      endXLog: approxXOverLogX(upperX),
      endSqrt: Math.sqrt(upperX)
    };
  }, [upperX, showSqrtBand]);

  return (
    <div
      className="complex-lab"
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

      <div className="barcode-panel">
        <svg
          className="complex-svg"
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
            y1="28"
            x2={chart.plotLeft}
            y2={chart.topZeroY}
            stroke="var(--text-sub)"
            strokeWidth="1.2"
          />
          <text x={chart.plotLeft - 8} y="34" textAnchor="end" fontSize="12" fill="var(--text-sub)">
            {Math.round(chart.maxY).toLocaleString('ja-JP')}
          </text>
          <text
            x={chart.plotLeft - 8}
            y={chart.topZeroY}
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
          <text x={chart.plotLeft} y="252" fontSize="13" fontWeight="bold" fill="var(--text-main)">
            下段：誤差 Li(x) − π(x) と基準スケール √x の比較
          </text>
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
            y1="262"
            x2={chart.plotLeft}
            y2={chart.errZeroY}
            stroke="var(--text-sub)"
            strokeWidth="1.2"
          />
          <text x={chart.plotLeft - 8} y="268" textAnchor="end" fontSize="12" fill="var(--text-sub)">
            {Math.round(chart.maxErr).toLocaleString('ja-JP')}
          </text>
          <text
            x={chart.plotLeft - 8}
            y={chart.errZeroY}
            textAnchor="end"
            fontSize="12"
            fill="var(--text-sub)"
          >
            0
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
          <path d={chart.diffPath} fill="none" stroke="var(--accent)" strokeWidth="2.2" />

          {/* 下段凡例 */}
          <g fontSize="12">
            <line x1="82" y1="278" x2="104" y2="278" stroke="var(--accent)" strokeWidth="2.3" />
            <text x="110" y="282" fill="var(--text-main)">
              Li(x) − π(x)
            </text>
            {showSqrtBand && (
              <>
                <line
                  x1="196"
                  y1="278"
                  x2="218"
                  y2="278"
                  stroke="var(--point-sym)"
                  strokeWidth="2"
                  strokeDasharray="5,3"
                />
                <text x="224" y="282" fill="var(--text-sub)">
                  √x
                </text>
              </>
            )}
          </g>

          <text x={chart.plotLeft} y="390" fontSize="12" fill="var(--text-sub)">
            x = 2
          </text>
          <text x={chart.plotRight} y="390" textAnchor="end" fontSize="12" fill="var(--text-sub)">
            X = {upperX.toLocaleString('ja-JP')}
          </text>
        </svg>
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
              min={Math.log10(MIN_X)}
              max={Math.log10(MAX_X)}
              step={0.01}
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
                onClick={() => setLogX(Math.log10(val))}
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
        <MathInline tex="\operatorname{Li}(x)" /> は小さな <MathInline tex="x \in [2, 7]" /> で{' '}
        <MathInline tex="\operatorname{Li}(x) < \pi(x)" /> となったのち{' '}
        <MathInline tex="x \ge 8" /> の表示範囲では常に <MathInline tex="\operatorname{Li}(x) > \pi(x)" />{' '}
        となりますが、はるか巨大な <MathInline tex="x" /> ではリトルウッドの定理により{' '}
        <MathInline tex="\operatorname{Li}(x) < \pi(x)" />、さらに主値積分{' '}
        <MathInline tex="\operatorname{li}(x)" /> でも <MathInline tex="\operatorname{li}(x) < \pi(x)" />{' '}
        となる場所が無限回現れます）。
      </p>
    </div>
  );
}
