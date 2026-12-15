import { MathInline } from './Math';
import { PartThreeFigure } from './PartThreePlot';
import './MainInequalityFigure.css';

function VerticalArrowSvg({ direction }: { readonly direction: 'down' | 'up' }) {
  return (
    <svg
      className="mif-v-arrow-svg"
      viewBox="0 0 24 30"
      aria-hidden="true"
      focusable="false"
    >
      {direction === 'down' ? (
        <>
          <line
            x1="12"
            y1="2"
            x2="12"
            y2="21"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <polygon points="12,28 5.2,18.2 12,20.8 18.8,18.2" fill="currentColor" />
        </>
      ) : (
        <>
          <line
            x1="12"
            y1="28"
            x2="12"
            y2="9"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <polygon points="12,2 5.2,11.8 12,9.2 18.8,11.8" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

function RightArrowSvg() {
  return (
    <svg
      className="mif-r-arrow-svg"
      viewBox="0 0 34 24"
      aria-hidden="true"
      focusable="false"
    >
      <line
        x1="2"
        y1="12"
        x2="24"
        y2="12"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <polygon points="32,12 21.8,5.2 24.4,12 21.8,18.8" fill="currentColor" />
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
    '同じ一次独立列 y と共通の数値 c + 2δ を中央に置き、' +
    '上段の定理Bと定理Aから下向き矢印で上界パラメータ c = n(h_main - mR + E) と整化指数の対数の上界 δ を与え、' +
    '下段の定理Cから上向き矢印で下界 d_T(h_main - 3E) <= c + 2δ を突き合わせて比較し、' +
    'n <= d_T, h_main >= 0, E > 0 より非正の余り (n - d_T)(h_main + E) <= 0 を捨てて、' +
    '誤差評価の先に片側評価 mR <= 128E <= fa(log b)^5 を導く関係図。';

  return (
    <PartThreeFigure
      ariaLabel="静止図 57.1 同じ独立列に対する上下界の結合と指数補正"
      title="静止図 57.1　同じ独立列に対する上下界の結合と指数補正"
      subtitle={
        <>
          定理B＋Aの上界と定理Cの下界を、同じ一次独立列 <MathInline tex="y" /> と共通の{' '}
          <MathInline tex="c + 2\delta" /> で結び、片側評価へつなぐ構成図です。
        </>
      }
      disclaimer="概念構成を示す模式静止図であり、枠や矢印の大きさは漸近スケールの比例描画ではなく、厳密な証明を代替するものではありません。"
    >
      <div className="mif-board" role="group" aria-label={boardAriaLabel}>
        <div className="mif-layout">
          {/* 左側（狭幅時は上側）：上からの条件 ↓ 中央帯 ↑ 下からの条件 */}
          <div className="mif-bounds-col">
            {/* 上段：定理B＋定理A */}
            <section className="mif-box is-upper" aria-label="上からの条件：定理Bと定理A">
              <div className="mif-box-head">
                <span className="mif-badge is-upper">上からの条件</span>
                <span className="mif-box-title">定理B＋定理A</span>
              </div>

              <ul className="mif-points">
                <li>
                  <strong>定理B</strong>：像の和の次元を確保
                </li>
                <li>
                  <strong>定理A</strong>：短い像から <MathInline tex="n" /> 本の一次独立列{' '}
                  <MathInline tex="y" /> を選択
                </li>
              </ul>

              <div className="mif-param-list">
                <div className="mif-param-row">
                  <span className="mif-param-label">余体積の上界パラメータ</span>
                  <div className="mif-eq-flow">
                    <span className="mif-eq-chunk">
                      <MathInline tex="c =" />
                    </span>
                    <span className="mif-eq-chunk">
                      <MathInline tex="n(h_{\mathrm{main}} - mR + \mathcal{E})" />
                    </span>
                  </div>
                </div>
                <div className="mif-param-row">
                  <span className="mif-param-label">整化指数の対数の上界</span>
                  <div className="mif-eq-flow">
                    <span className="mif-eq-chunk">
                      <MathInline tex="\delta" />
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* 上段→中央帯：下向き矢印 */}
            <div className="mif-v-connector is-down">
              <span className="mif-sr-only">上からの条件から中央帯への下向き矢印：</span>
              <VerticalArrowSvg direction="down" />
              <span className="mif-connector-label">
                同じ <MathInline tex="y" /> と{' '}
                <span className="mif-shared-inline">
                  <MathInline tex="c + 2\delta" />
                </span>{' '}
                を上から規定
              </span>
            </div>

            {/* 中央帯：共有ターゲット */}
            <section
              className="mif-hub"
              aria-label="中央の共有ターゲット：同じ一次独立列 y と同じ数値 c + 2δ"
            >
              <div className="mif-hub-head">
                <span className="mif-badge is-shared">中央で共用</span>
                <span className="mif-hub-caption">同じ列・同じ数値</span>
              </div>

              <div className="mif-hub-rows">
                <div className="mif-hub-row">
                  <span className="mif-hub-key">同じ一次独立列</span>
                  <div className="mif-eq-flow">
                    <span className="mif-hub-symbol">
                      <MathInline tex="y" />
                    </span>
                    <span className="mif-hub-sep" aria-hidden="true">
                      ：
                    </span>
                    <span className="mif-eq-chunk">
                      <MathInline tex="(1 - 4/b^2)d_T" />
                    </span>
                    <span className="mif-eq-chunk">
                      <MathInline tex="\le n \le d_T" />
                    </span>
                  </div>
                </div>

                <div className="mif-hub-row is-shared-value">
                  <span className="mif-hub-key">同じ比較値</span>
                  <div className="mif-shared-focus">
                    <span className="mif-shared-pill">
                      <MathInline tex="c + 2\delta" />
                    </span>
                    <span className="mif-shared-note">
                      余体積上界 <MathInline tex="c" /> ＋ 指数補正 <MathInline tex="2\delta" />
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* 下段→中央帯：上向き矢印 */}
            <div className="mif-v-connector is-up">
              <span className="mif-sr-only">下からの条件から中央帯への上向き矢印：</span>
              <VerticalArrowSvg direction="up" />
              <span className="mif-connector-label">
                同じ <MathInline tex="y" />・同じ{' '}
                <span className="mif-shared-inline">
                  <MathInline tex="c + 2\delta" />
                </span>{' '}
                を下から評価
              </span>
            </div>

            {/* 下段：定理C */}
            <section className="mif-box is-lower" aria-label="下からの条件：定理C">
              <div className="mif-box-head">
                <span className="mif-badge is-lower">下からの条件</span>
                <span className="mif-box-title">定理C</span>
              </div>

              <div className="mif-eq-box is-lower">
                <div className="mif-eq-flow is-centered">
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

              <p className="mif-note-line">
                <MathInline tex="c" /> 単独ではなく指数補正 <MathInline tex="2\delta" />{' '}
                込みで同じ <MathInline tex="y" /> を下から押さえる
              </p>
            </section>
          </div>

          {/* 接続部：PCでは右向き矢印、狭幅では区切り線＋下向き矢印 */}
          <div className="mif-bridge">
            <span className="mif-sr-only">上下界の結合から比較結果への接続矢印：</span>
            <span className="mif-bridge-rule" aria-hidden="true" />
            <div className="mif-bridge-core">
              <span className="mif-bridge-icon-right">
                <RightArrowSvg />
              </span>
              <span className="mif-bridge-icon-down">
                <VerticalArrowSvg direction="down" />
              </span>
              <span className="mif-bridge-label">結合して比較</span>
            </div>
            <span className="mif-bridge-rule" aria-hidden="true" />
          </div>

          {/* 右側（狭幅時は下側）：比較結果 */}
          <section className="mif-result" aria-label="比較結果：非正の余りの除去と片側評価">
            <div className="mif-box-head">
              <span className="mif-badge is-result">比較結果</span>
              <span className="mif-box-title">片側の主要不等式</span>
            </div>

            {/* ステップ1：共通の c + 2δ で上下界を結合 */}
            <div className="mif-step">
              <div className="mif-step-label">
                共通の{' '}
                <span className="mif-shared-inline">
                  <MathInline tex="c + 2\delta" />
                </span>{' '}
                で結合
              </div>
              <div className="mif-eq-box is-neutral">
                <div className="mif-eq-flow is-centered">
                  <span className="mif-eq-chunk">
                    <MathInline tex="d_T(h_{\mathrm{main}} - 3\mathcal{E})" />
                  </span>
                  <span className="mif-eq-pair">
                    <MathInline tex="\le" />
                    <span className="mif-shared-inline">
                      <MathInline tex="c + 2\delta" />
                    </span>
                  </span>
                  <span className="mif-eq-chunk">
                    <MathInline tex="= n(h_{\mathrm{main}} - mR + \mathcal{E})" />
                  </span>
                  <span className="mif-eq-chunk">
                    <MathInline tex="+ 2\delta" />
                  </span>
                </div>
              </div>
            </div>

            <div className="mif-step-arrow" aria-hidden="true">
              <MiniDownArrowSvg />
            </div>

            {/* ステップ2：非正の余りを捨てる */}
            <div className="mif-step">
              <div className="mif-cond-chips">
                <span className="mif-cond-chip">
                  <MathInline tex="n \le d_T" />
                </span>
                <span className="mif-cond-chip">
                  <MathInline tex="h_{\mathrm{main}} \ge 0" />
                </span>
                <span className="mif-cond-chip">
                  <MathInline tex="\mathcal{E} > 0" />
                </span>
              </div>
              <div className="mif-step-label">非正の余りを捨てる</div>
              <div className="mif-eq-box is-neutral">
                <div className="mif-eq-flow is-centered">
                  <span className="mif-eq-chunk">
                    <MathInline tex="(n - d_T)(h_{\mathrm{main}} + \mathcal{E})" />
                  </span>
                  <span className="mif-eq-chunk">
                    <MathInline tex="\le 0" />
                  </span>
                </div>
              </div>
            </div>

            <div className="mif-step-arrow" aria-hidden="true">
              <MiniDownArrowSvg />
            </div>

            {/* ステップ3：誤差評価の先の片側評価 */}
            <div className="mif-final-box">
              <div className="mif-final-label">誤差を評価した先（片側評価）</div>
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
