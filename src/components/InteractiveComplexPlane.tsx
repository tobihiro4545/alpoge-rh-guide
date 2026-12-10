import { useMemo, useRef, useState, type PointerEvent } from 'react';
import { complexAbs, evaluateCompletedZeta, formatComplex } from '../utils/zetaMath';
import { MathInline } from './Math';

const SIGMA_MIN = -4.5;
const SIGMA_MAX = 2.5;
const T_MIN = -17;
const T_MAX = 17;

const SVG_W = 420;
const SVG_H = 360;
const PAD_L = 44;
const PAD_R = 18;
const PAD_T = 22;
const PAD_B = 34;
const PLOT_W = SVG_W - PAD_L - PAD_R;
const PLOT_H = SVG_H - PAD_T - PAD_B;

function sigmaToX(sigma: number): number {
  return PAD_L + ((sigma - SIGMA_MIN) / (SIGMA_MAX - SIGMA_MIN)) * PLOT_W;
}

function tToY(t: number): number {
  return PAD_T + ((T_MAX - t) / (T_MAX - T_MIN)) * PLOT_H;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

export function InteractiveComplexPlane() {
  const [sigma, setSigma] = useState<number>(0.75);
  const [t, setT] = useState<number>(8.5);
  const [showQuad, setShowQuad] = useState<boolean>(true);
  const [dragging, setDragging] = useState<boolean>(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const symSigma = 1 - sigma;
  const symT = -t;

  const xiAtS = useMemo(() => evaluateCompletedZeta(sigma, t), [sigma, t]);
  const xiAtSym = useMemo(() => evaluateCompletedZeta(symSigma, symT), [symSigma, symT]);
  const symmetryDiff = useMemo(
    () => Math.hypot(xiAtS.re - xiAtSym.re, xiAtS.im - xiAtSym.im),
    [xiAtS, xiAtSym]
  );

  const updatePointFromPointer = (e: PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * SVG_W;
    const py = ((e.clientY - rect.top) / rect.height) * SVG_H;

    const rawSigma = SIGMA_MIN + ((px - PAD_L) / PLOT_W) * (SIGMA_MAX - SIGMA_MIN);
    const rawT = T_MAX - ((py - PAD_T) / PLOT_H) * (T_MAX - T_MIN);

    setSigma(Number(clamp(rawSigma, -2.5, 2.2).toFixed(2)));
    setT(Number(clamp(rawT, -16.5, 16.5).toFixed(2)));
  };

  const x0 = sigmaToX(0);
  const xHalf = sigmaToX(0.5);
  const x1 = sigmaToX(1);
  const y0 = tToY(0);

  const xs = sigmaToX(sigma);
  const ys = tToY(t);
  const xSym = sigmaToX(symSigma);
  const ySym = tToY(symT);
  const xConj = sigmaToX(sigma);
  const yConj = tToY(-t);
  const xSymConj = sigmaToX(symSigma);
  const ySymConj = tToY(t);

  const isOnCriticalLine = Math.abs(sigma - 0.5) < 0.015;

  const criticalLineLabelY =
    t > 11.5 && Math.abs(sigma - 0.5) < 0.7 ? PAD_T + PLOT_H - 10 : PAD_T + 15;
  const sLabelDx = sigma < 0.5 ? -18 : 11;
  const sLabelDy = t > 13.5 ? 16 : -8;
  const symLabelDx = symSigma < 0.5 ? -36 : 11;
  const symLabelDy = symT < -13.5 ? -10 : 14;
  const hideRhoLabel = isOnCriticalLine && Math.abs(Math.abs(t) - 14.13) < 2.2;

  return (
    <section
      className="complex-lab"
      id="fig-2-1"
      aria-label="対話型複素平面：臨界帯と関数等式の対称性"
    >
      <div className="complex-lab-head">
        <div>
          <h3 className="complex-lab-title">
            図 2.1（対話型複素平面）：臨界帯 <MathInline tex="0 < \operatorname{Re}(s) < 1" /> と鏡像対称性{' '}
            <MathInline tex="s \leftrightarrow 1 - s" />
          </h3>
          <p className="complex-lab-sub">
            複素平面上の点 <MathInline tex="s" /> をドラッグするか右側のスライダーを動かして、対称点{' '}
            <MathInline tex="1 - s" /> の動きと <MathInline tex="\xi(s) = \xi(1 - s)" /> の数値一致を確かめられます。
          </p>
        </div>
      </div>

      <div className="complex-lab-grid">
        <div className="complex-svg-wrap">
          <svg
            ref={svgRef}
            className="complex-svg"
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            role="img"
            aria-label="複素s平面の臨界帯と対称点"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setDragging(true);
              updatePointFromPointer(e);
            }}
            onPointerMove={(e) => {
              if (dragging) updatePointFromPointer(e);
            }}
            onPointerUp={(e) => {
              setDragging(false);
              e.currentTarget.releasePointerCapture(e.pointerId);
            }}
          >
            {/* 臨界帯 0 < Re(s) < 1 */}
            <rect
              x={x0}
              y={PAD_T}
              width={x1 - x0}
              height={PLOT_H}
              fill="var(--critical-strip-fill)"
            />

            {/* 格子線 */}
            {[-4, -3, -2, -1, 0, 1, 2].map((gv) => (
              <line
                key={`gx-${gv}`}
                x1={sigmaToX(gv)}
                y1={PAD_T}
                x2={sigmaToX(gv)}
                y2={PAD_T + PLOT_H}
                stroke="var(--border)"
                strokeWidth={gv === 0 ? 1.3 : 0.7}
                strokeDasharray={gv === 1 ? '4,3' : undefined}
              />
            ))}
            {[-15, -10, -5, 0, 5, 10, 15].map((gt) => (
              <line
                key={`gy-${gt}`}
                x1={PAD_L}
                y1={tToY(gt)}
                x2={PAD_L + PLOT_W}
                y2={tToY(gt)}
                stroke="var(--border)"
                strokeWidth={gt === 0 ? 1.3 : 0.7}
              />
            ))}

            {/* 臨界線 Re(s) = 1/2 */}
            <line
              x1={xHalf}
              y1={PAD_T}
              x2={xHalf}
              y2={PAD_T + PLOT_H}
              stroke="var(--critical-line-stroke)"
              strokeWidth="1.9"
              strokeDasharray="5,4"
            />
            <text
              x={xHalf + 7}
              y={criticalLineLabelY}
              fontSize="11.5"
              fontWeight="bold"
              fill="var(--critical-line-stroke)"
            >
              臨界線 σ = 1/2
            </text>

            {/* 対称性を結ぶ線分 s <-> 1-s */}
            <line
              x1={xs}
              y1={ys}
              x2={xSym}
              y2={ySym}
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />
            <circle cx={xHalf} cy={y0} r="3" fill="var(--critical-line-stroke)" />

            {/* 4つ組対称点 */}
            {showQuad && !isOnCriticalLine && (
              <>
                <rect
                  x={Math.min(xs, xSymConj)}
                  y={Math.min(ys, yConj)}
                  width={Math.abs(xs - xSymConj)}
                  height={Math.abs(ys - yConj)}
                  fill="none"
                  stroke="var(--point-conj)"
                  strokeWidth="1"
                  strokeDasharray="2,3"
                />
                <circle cx={xConj} cy={yConj} r="4.5" fill="var(--point-conj)" />
                <text x={xConj + 7} y={yConj + 4} fontSize="11.5" fill="var(--text-sub)">
                  s̄
                </text>
                <circle cx={xSymConj} cy={ySymConj} r="4.5" fill="var(--point-conj)" />
                <text x={xSymConj - 32} y={ySymConj - 7} fontSize="11.5" fill="var(--text-sub)">
                  1 − s̄
                </text>
              </>
            )}

            {/* 極 s = 1 */}
            <g transform={`translate(${x1}, ${y0})`}>
              <line x1="-4.5" y1="-4.5" x2="4.5" y2="4.5" stroke="#DC2626" strokeWidth="2.1" />
              <line x1="4.5" y1="-4.5" x2="-4.5" y2="4.5" stroke="#DC2626" strokeWidth="2.1" />
              <text x="8" y="-6" fontSize="11" fill="#DC2626" fontWeight="bold">
                1 (極)
              </text>
            </g>

            {/* 自明零点 */}
            {[-2, -4].map((tz) => (
              <g key={`tz-${tz}`} transform={`translate(${sigmaToX(tz)}, ${y0})`}>
                <circle cx="0" cy="0" r="4" fill="var(--text-sub)" />
                <text x="-8" y="15" fontSize="11" fill="var(--text-sub)">
                  {tz}
                </text>
              </g>
            ))}

            {/* 非自明零点の代表点 */}
            {[14.1347, -14.1347].map((gamma, idx) => (
              <g key={`nt-${idx}`} transform={`translate(${xHalf}, ${tToY(gamma)})`}>
                <polygon points="0,-5 5,0 0,5 -5,0" fill="var(--critical-line-stroke)" />
                {!hideRhoLabel && (
                  <text x="-102" y="4" fontSize="10.5" fill="var(--text-sub)">
                    {gamma > 0 ? 'ρ₁ ≈ 1/2+14.13i' : 'ρ̄₁ ≈ 1/2−14.13i'}
                  </text>
                )}
              </g>
            ))}

            {/* 対称点 1 - s */}
            <circle
              cx={xSym}
              cy={ySym}
              r="6.5"
              fill="var(--point-sym)"
              stroke="var(--bg-main)"
              strokeWidth="1.6"
            />
            <text
              x={xSym + symLabelDx}
              y={ySym + symLabelDy}
              fontSize="12.5"
              fontWeight="bold"
              fill="var(--point-sym)"
            >
              1 − s
            </text>

            {/* 選択点 s */}
            <circle
              cx={xs}
              cy={ys}
              r="7.5"
              fill="var(--point-s)"
              stroke="var(--bg-main)"
              strokeWidth="2"
            />
            <text
              x={xs + sLabelDx}
              y={ys + sLabelDy}
              fontSize="13"
              fontWeight="bold"
              fill="var(--point-s)"
            >
              s
            </text>

            {/* 軸目盛り */}
            {[-4, -2, 0, 1, 2].map((ax) => (
              <text
                key={`ax-${ax}`}
                x={sigmaToX(ax) - 4}
                y={SVG_H - 11}
                fontSize="11.5"
                fill="var(--text-sub)"
              >
                {ax}
              </text>
            ))}
            {[-15, -10, -5, 0, 5, 10, 15].map((ay) => (
              <text
                key={`ay-${ay}`}
                x={8}
                y={tToY(ay) + 4}
                fontSize="11.5"
                fill="var(--text-sub)"
              >
                {ay === 0 ? '0' : `${ay}i`}
              </text>
            ))}
            <text x={SVG_W - 38} y={y0 - 6} fontSize="11.5" fill="var(--text-sub)">
              Re(s)
            </text>
          </svg>
        </div>

        <div className="complex-controls">
          <div className="complex-control-card">
            <div className="complex-slider-row">
              <div className="complex-slider-label">
                <span>
                  実部 <MathInline tex="\sigma = \operatorname{Re}(s)" />
                </span>
                <span className="complex-mono">{sigma.toFixed(2)}</span>
              </div>
              <input
                type="range"
                className="complex-slider"
                min={-1.5}
                max={2.2}
                step={0.01}
                value={sigma}
                onChange={(e) => setSigma(Number(e.target.value))}
              />
            </div>

            <div className="complex-slider-row">
              <div className="complex-slider-label">
                <span>
                  虚部 <MathInline tex="t = \operatorname{Im}(s)" />
                </span>
                <span className="complex-mono">{t.toFixed(2)}</span>
              </div>
              <input
                type="range"
                className="complex-slider"
                min={-16.5}
                max={16.5}
                step={0.05}
                value={t}
                onChange={(e) => setT(Number(e.target.value))}
              />
            </div>

            <label className="wb-checkbox-row">
              <input
                type="checkbox"
                checked={showQuad}
                onChange={(e) => setShowQuad(e.target.checked)}
              />
              <span>
                共役を含む 4 つ組 <MathInline tex="\{s,\,1-s,\,\overline{s},\,1-\overline{s}\}" /> を表示
              </span>
            </label>

            <div className="complex-preset-row">
              <button
                type="button"
                className="complex-preset-btn"
                onClick={() => {
                  setSigma(0.5);
                  setT(14.13);
                }}
              >
                第1非自明零点付近
              </button>
              <button
                type="button"
                className="complex-preset-btn"
                onClick={() => {
                  setSigma(0.5);
                  setT(7.0);
                }}
              >
                臨界線上 (σ=0.5)
              </button>
              <button
                type="button"
                className="complex-preset-btn"
                onClick={() => {
                  setSigma(0.8);
                  setT(6.0);
                }}
              >
                臨界帯内 (σ=0.8)
              </button>
              <button
                type="button"
                className="complex-preset-btn"
                onClick={() => {
                  setSigma(1.4);
                  setT(4.5);
                }}
              >
                収束半平面 (σ=1.4)
              </button>
            </div>
          </div>

          <div className="complex-control-card">
            <table className="complex-readout-table">
              <tbody>
                <tr>
                  <th>選択点 s</th>
                  <td className="complex-mono">{formatComplex({ re: sigma, im: t }, 2)}</td>
                </tr>
                <tr>
                  <th>対称点 1 − s</th>
                  <td className="complex-mono">{formatComplex({ re: symSigma, im: symT }, 2)}</td>
                </tr>
                <tr>
                  <th>ξ(s)</th>
                  <td className="complex-mono">{formatComplex(xiAtS, 6)}</td>
                </tr>
                <tr>
                  <th>ξ(1 − s)</th>
                  <td className="complex-mono">{formatComplex(xiAtSym, 6)}</td>
                </tr>
                <tr>
                  <th>∣ξ(s) − ξ(1 − s)∣</th>
                  <td className="complex-mono">{symmetryDiff.toExponential(2)}</td>
                </tr>
                <tr>
                  <th>∣ξ(s)∣</th>
                  <td className="complex-mono">{complexAbs(xiAtS).toExponential(3)}</td>
                </tr>
              </tbody>
            </table>
            {isOnCriticalLine && (
              <p className="wb-critical-msg">
                現在 s は臨界線上にあり、4 つ組が 2 つ組へ縮退して ξ(1/2 + it) が実数値をとっています。
              </p>
            )}
          </div>
        </div>
      </div>

      <p className="complex-lab-disclaimer">
        ※ 数値表示は式 (2.6) の区間 [1, 13] における数値積分であり、直感的確認用です（厳密な一致の保証は定理 2.1 の解析的証明に基づきます）。
      </p>
    </section>
  );
}
