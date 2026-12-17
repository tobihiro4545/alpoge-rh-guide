import { MathInline } from './Math';
import { PartThreeFigure } from './PartThreePlot';
import './MainInequalityFigure.css';

function VerticalArrowSvg({ direction }: { readonly direction: 'down' | 'up' }) {
  return (
    <svg
      className="mif-v-arrow-svg"
      viewBox="0 0 24 26"
      aria-hidden="true"
      focusable="false"
    >
      {direction === 'down' ? (
        <>
          <line
            x1="12"
            y1="2"
            x2="12"
            y2="18"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <polygon points="12,24 5.5,15.2 12,17.6 18.5,15.2" fill="currentColor" />
        </>
      ) : (
        <>
          <line
            x1="12"
            y1="24"
            x2="12"
            y2="8"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <polygon points="12,2 5.5,10.8 12,8.4 18.5,10.8" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

function RightArrowSvg() {
  return (
    <svg
      className="mif-r-arrow-svg"
      viewBox="0 0 32 22"
      aria-hidden="true"
      focusable="false"
    >
      <line
        x1="2"
        y1="11"
        x2="22"
        y2="11"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <polygon points="30,11 20.4,4.6 22.8,11 20.4,17.4" fill="currentColor" />
    </svg>
  );
}

function MiniDownArrowSvg() {
  return (
    <svg
      className="mif-mini-arrow-svg"
      viewBox="0 0 18 18"
      aria-hidden="true"
      focusable="false"
    >
      <line
        x1="9"
        y1="1.5"
        x2="9"
        y2="11.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <polygon points="9,16.5 4.2,10.2 9,11.8 13.8,10.2" fill="currentColor" />
    </svg>
  );
}

export function MainInequalityFigure() {
  const boardAriaLabel =
    '定理B・定理Aの上界と定理Cの下界が、同じ一次独立列 y と比較する値 c + 2δ で出会い、' +
    'nmR を左辺へ移した不等式で非正の積 (n - d_T)(h_main + E) を除き、' +
    '片側上界 mR <= 128E <= fa(log b)^5 に至る模式図。';

  return (
    <PartThreeFigure
      ariaLabel="静止図 58.1 同じ独立列に対する上下界の結合と指数補正"
      title="静止図 58.1　同じ独立列に対する上下界の結合と指数補正"
      subtitle="上下の矢印が、同じ列で出会います。"
      disclaimer="矢印の長さは数値の大小を表しません。"
    >
      <div className="mif-board" role="group" aria-label={boardAriaLabel}>
        <div className="mif-layout">
          {/* 左側（狭幅時は上側）：上からの条件 ↓ 中央帯 ↑ 下からの条件 */}
          <div className="mif-bounds-col">
            <section className="mif-box is-upper" aria-label="上からの条件：定理Bと定理A">
              <div className="mif-thm-line">
                <span className="mif-badge is-upper">定理B</span>
                <span>像の和の次元を確保</span>
              </div>
              <div className="mif-thm-line">
                <span className="mif-badge is-upper">定理A</span>
                <span>
                  短い像から <MathInline tex="n" /> 本選ぶ
                </span>
              </div>

              <div className="mif-params">
                <div className="mif-param-line">
                  <div className="mif-eq-flow">
                    <span className="mif-eq-chunk">
                      <MathInline tex="c =" />
                    </span>
                    <span className="mif-eq-chunk">
                      <MathInline tex="n(h_{\mathrm{main}} - mR + \mathcal{E})" />
                    </span>
                  </div>
                  <span className="mif-param-note">（グラム行列式の対数の上界）</span>
                </div>
                <div className="mif-param-line">
                  <MathInline tex="\delta" />
                  <span className="mif-param-note">（整化指数の対数の上界）</span>
                </div>
              </div>
            </section>

            <div className="mif-v-arrow is-down" aria-hidden="true">
              <VerticalArrowSvg direction="down" />
            </div>

            <section
              className="mif-hub"
              aria-label="中央：同じ一次独立列 y と比較する値 c + 2δ"
            >
              <div className="mif-hub-line">
                <span className="mif-hub-label">
                  同じ一次独立列 <MathInline tex="y" />
                </span>
                <div className="mif-eq-flow">
                  <span className="mif-eq-chunk">
                    <MathInline tex="(1 - 4/b^2)d_T" />
                  </span>
                  <span className="mif-eq-chunk">
                    <MathInline tex="\le n \le d_T" />
                  </span>
                </div>
              </div>

              <div className="mif-hub-line is-value">
                <span className="mif-hub-label">比較する値</span>
                <span className="mif-shared-pill">
                  <MathInline tex="c + 2\delta" />
                </span>
              </div>
            </section>

            <div className="mif-v-arrow is-up" aria-hidden="true">
              <VerticalArrowSvg direction="up" />
            </div>

            <section className="mif-box is-lower" aria-label="下からの条件：定理C">
              <div className="mif-lower-row">
                <span className="mif-badge is-lower">定理C</span>
                <div className="mif-eq-flow">
                  <span className="mif-eq-chunk">
                    <MathInline tex="d_T(h_{\mathrm{main}} - 3\mathcal{E})" />
                  </span>
                  <span className="mif-eq-pair">
                    <MathInline tex="\le" />
                    <span className="mif-shared-inline">
                      <MathInline tex="c + 2\delta" />
                    </span>
                  </span>
                </div>
              </div>
            </section>
          </div>

          {/* 接続部：PCは右向き矢印、狭幅は区切り線＋下向き矢印 */}
          <div className="mif-bridge">
            <span className="mif-bridge-rule" aria-hidden="true" />
            <div className="mif-bridge-core">
              <span className="mif-bridge-icon-right" aria-hidden="true">
                <RightArrowSvg />
              </span>
              <span className="mif-bridge-icon-down" aria-hidden="true">
                <VerticalArrowSvg direction="down" />
              </span>
              <span className="mif-bridge-label">比較</span>
            </div>
            <span className="mif-bridge-rule" aria-hidden="true" />
          </div>

          {/* 右側（狭幅時は下側）：比較結果 */}
          <section className="mif-result" aria-label="比較結果：非正の積を除いた片側上界">
            <div className="mif-box-head">
              <span className="mif-badge is-result">比較結果</span>
              <span className="mif-lead">
                <MathInline tex="nmR" /> を左辺へ
              </span>
            </div>

            <div className="mif-eq-flow mif-main-eq">
              <span className="mif-eq-chunk">
                <MathInline tex="nmR" />
              </span>
              <span className="mif-eq-pair">
                <MathInline tex="\le" />
                <span className="mif-neg-term">
                  <MathInline tex="(n - d_T)(h_{\mathrm{main}} + \mathcal{E})" />
                </span>
              </span>
              <span className="mif-eq-chunk">
                <MathInline tex="+ 4d_T\mathcal{E} + 2\delta" />
              </span>
            </div>

            <p className="mif-sign-note">
              <MathInline tex="n \le d_T" />、<MathInline tex="h_{\mathrm{main}} \ge 0" />、
              <MathInline tex="\mathcal{E} > 0" /> より
              <span className="mif-neg-ref">最初の積</span>は非正（<MathInline tex="\le 0" />）
            </p>

            <div className="mif-step-arrow">
              <MiniDownArrowSvg />
              <span>誤差を抑えると</span>
            </div>

            <div className="mif-final-box">
              <span className="mif-final-label">片側上界</span>
              <div className="mif-final-eq">
                <span className="mif-eq-chunk">
                  <MathInline tex="mR" />
                </span>
                <span className="mif-eq-chunk">
                  <MathInline tex="\le 128\mathcal{E}" />
                </span>
                <span className="mif-eq-chunk">
                  <MathInline tex="\le fa(\log b)^5" />
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </PartThreeFigure>
  );
}
