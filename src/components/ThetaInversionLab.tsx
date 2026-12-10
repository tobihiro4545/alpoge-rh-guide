import { useMemo, useState } from 'react';
import { halfThetaMinusOne } from '../utils/zetaMath';
import { MathInline } from './Math';

function thetaFull(t: number): number {
  return 1 + 2 * halfThetaMinusOne(t);
}

const SVG_W = 440;
const SVG_H = 220;
const PAD_L = 42;
const PAD_R = 16;
const PAD_T = 18;
const PAD_B = 34;
const PLOT_W = SVG_W - PAD_L - PAD_R;
const PLOT_H = SVG_H - PAD_T - PAD_B;

const U_MIN = 0;
const U_MAX = 4.2;
const Y_MIN = 0;
const Y_MAX = 2.6;

function uToX(u: number): number {
  return PAD_L + ((u - U_MIN) / (U_MAX - U_MIN)) * PLOT_W;
}

function vToY(v: number): number {
  return PAD_T + ((Y_MAX - v) / (Y_MAX - Y_MIN)) * PLOT_H;
}

export function ThetaInversionLab() {
  const [tVal, setTVal] = useState<number>(0.45);

  const invT = 1 / tVal;
  const thetaT = thetaFull(tVal);
  const thetaInvT = thetaFull(invT);
  const rhs = Math.sqrt(tVal) * thetaT;

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let u = 0.08; u <= 4.15; u += 0.05) {
      const y = Math.min(Y_MAX, thetaFull(u) - 1);
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${uToX(u).toFixed(1)} ${vToY(y).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const tCurveY = Math.min(Y_MAX, thetaT - 1);
  const invCurveY = Math.min(Y_MAX, thetaInvT - 1);
  const xOne = uToX(1);

  return (
    <section id="fig-2-1" className="wb-figure-card" aria-label="図 2.1 テータ関数の反転公式">
      <div className="wb-figure-head">
        <span className="wb-figure-badge">図 2.1</span>
        <h3 className="wb-figure-title">
          テータ関数の反転 <MathInline tex="\theta(1/t) = \sqrt{t}\,\theta(t)" /> と区間折り返し
        </h3>
      </div>

      <p className="wb-figure-desc">
        <MathInline tex="t" /> を動かすと、発散に近い左側区間 <MathInline tex="(0, 1]" /> の点{' '}
        <MathInline tex="t" /> が反転 <MathInline tex="t \mapsto 1/t" /> によって急減少域{' '}
        <MathInline tex="[1, \infty)" /> へ折り返される様子を確かめられます。
      </p>

      <div className="wb-svg-frame">
        <svg
          className="wb-svg"
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          role="img"
          aria-label="テータ関数反転の視覚化"
        >
          {/* (0, 1] の領域塗り */}
          <rect
            x={uToX(0)}
            y={PAD_T}
            width={xOne - uToX(0)}
            height={PLOT_H}
            fill="var(--critical-strip-fill)"
          />

          {/* 軸 */}
          <line
            x1={PAD_L}
            y1={vToY(0)}
            x2={PAD_L + PLOT_W}
            y2={vToY(0)}
            stroke="var(--text-sub)"
            strokeWidth="1.2"
          />
          <line
            x1={PAD_L}
            y1={PAD_T}
            x2={PAD_L}
            y2={vToY(0)}
            stroke="var(--text-sub)"
            strokeWidth="1.2"
          />

          {/* u = 1 境界 */}
          <line
            x1={xOne}
            y1={PAD_T}
            x2={xOne}
            y2={vToY(0)}
            stroke="var(--critical-line-stroke)"
            strokeWidth="1.5"
            strokeDasharray="4,3"
          />
          <text
            x={xOne + 5}
            y={PAD_T + 14}
            fontSize="11.5"
            fontWeight="bold"
            fill="var(--critical-line-stroke)"
          >
            折り返し境界 u = 1
          </text>

          {/* 曲線 θ(u) - 1 */}
          <path d={curvePath} fill="none" stroke="var(--accent)" strokeWidth="2.4" />

          {/* 反転を結ぶ曲線 */}
          {Math.abs(tVal - 1) > 0.06 && (
            <path
              d={`M ${uToX(tVal).toFixed(1)} ${vToY(tCurveY).toFixed(1)} Q ${uToX((tVal + Math.min(invT, 4.1)) / 2).toFixed(1)} ${Math.max(PAD_T + 10, Math.min(vToY(tCurveY), vToY(invCurveY)) - 34).toFixed(1)} ${uToX(Math.min(invT, 4.1)).toFixed(1)} ${vToY(invCurveY).toFixed(1)}`}
              fill="none"
              stroke="var(--point-sym)"
              strokeWidth="1.5"
              strokeDasharray="4,3"
            />
          )}

          {/* 点 t */}
          <circle
            cx={uToX(tVal)}
            cy={vToY(tCurveY)}
            r="6"
            fill="var(--point-s)"
            stroke="var(--bg-elevated)"
            strokeWidth="1.8"
          />
          <text
            x={uToX(tVal) + 8}
            y={Math.max(PAD_T + 16, vToY(tCurveY) - 6)}
            fontSize="12"
            fontWeight="bold"
            fill="var(--point-s)"
          >
            t = {tVal.toFixed(2)}
          </text>

          {/* 点 1/t (範囲内表示) */}
          {invT <= 4.15 && (
            <>
              <circle
                cx={uToX(invT)}
                cy={vToY(invCurveY)}
                r="6"
                fill="var(--point-sym)"
                stroke="var(--bg-elevated)"
                strokeWidth="1.8"
              />
              <text
                x={Math.min(SVG_W - 86, uToX(invT) - 14)}
                y={vToY(invCurveY) - 12}
                fontSize="12"
                fontWeight="bold"
                fill="var(--point-sym)"
              >
                1/t = {invT.toFixed(2)}
              </text>
            </>
          )}

          {/* 目盛り */}
          {[0, 1, 2, 3, 4].map((u) => (
            <text
              key={`tu-${u}`}
              x={uToX(u) - 4}
              y={SVG_H - 10}
              fontSize="11.5"
              fill="var(--text-sub)"
            >
              {u}
            </text>
          ))}
          <text x={14} y={vToY(2) + 4} fontSize="11.5" fill="var(--text-sub)">
            2
          </text>
          <text x={14} y={vToY(1) + 4} fontSize="11.5" fill="var(--text-sub)">
            1
          </text>
          <text x={14} y={vToY(0) + 4} fontSize="11.5" fill="var(--text-sub)">
            0
          </text>
        </svg>
      </div>

      <div className="wb-control-panel">
        <div className="complex-slider-row">
          <div className="complex-slider-label">
            <span>
              パラメータ <MathInline tex="t" />（反転先{' '}
              <MathInline tex={`1/t = ${invT.toFixed(3)}`} />）
            </span>
            <span className="complex-mono">t = {tVal.toFixed(2)}</span>
          </div>
          <input
            type="range"
            className="complex-slider"
            min={0.25}
            max={3.5}
            step={0.01}
            value={tVal}
            onChange={(e) => setTVal(Number(e.target.value))}
          />
        </div>

        <table className="complex-readout-table">
          <tbody>
            <tr>
              <th>左辺 θ(1/t)</th>
              <td className="complex-mono">{thetaInvT.toFixed(8)}</td>
            </tr>
            <tr>
              <th>右辺 √t · θ(t)</th>
              <td className="complex-mono">{rhs.toFixed(8)}</td>
            </tr>
            <tr>
              <th>∣θ(1/t) − √t θ(t)∣</th>
              <td className="complex-mono">{Math.abs(thetaInvT - rhs).toExponential(2)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
