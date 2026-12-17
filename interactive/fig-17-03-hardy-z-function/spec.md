# fig-17-03：ハーディの Z(t) 関数のグラフと臨界線上の符号変化

## 1. 図解 ID・タイトル・実装ファイル

- **図解 ID**：`fig-17-03`
- **タイトル**：対話型図解 17.3：ハーディの $Z(t)$ 関数のグラフと臨界線上の符号変化
- **配置先**：第17章 §17.4（`chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md` `#fig-17-03`）
- **実装ファイル**：
  - `src/components/ChapterThirteenFigures.tsx`（エクスポート：`HardyZFunctionFigure`、`computeRiemannSiegelTheta`、`evaluateHardyZ`）
  - `src/components/ChapterThirteenFigures.css`
  - `src/utils/complexZeta.ts`（既存の`complexZeta`を利用）
  - `vite.config.mts`（`FIGURE_IMPORTS['fig-17-03']`）

## 2. 目的

実数値関数であるハーディの$Z(t)$関数（`def-17-2`・`thm-17-4`）
$$
Z(t) := e^{i\vartheta_{\mathrm{RS}}(t)}\zeta\!\left(\frac{1}{2} + it\right), \qquad \vartheta_{\mathrm{RS}}(t) := \operatorname{Im}\operatorname{Log}\Gamma\!\left(\frac{1}{4} + \frac{it}{2}\right) - \frac{t}{2}\log\pi
$$
を$0 \le t \le 35$で可視化し、以下の性質と限界を正確に理解することを目的とする。

1. **実数値性と符号反転による零点検出**：$\lvert Z(t)\rvert = \lvert\zeta(\frac{1}{2} + it)\rvert$かつ$Z(t)$は連続な実数値関数であるため、誤差評価を含めて区間の両端で異符号と確定できれば、中間値の定理により区間内に臨界線上の零点が存在する。本図の数値近似（$Z(14) \approx -0.10563$、$Z(15) \approx +0.71994$）は$(14, 15)$内の零点を示唆するが、この近似計算だけで符号を厳密に保証するものではないことを一貫して説明する。また$Z(0) = \zeta(\frac{1}{2}) \approx -1.46035 < 0$も確認する。
2. **連続な位相枝の役割**：$\vartheta_{\mathrm{RS}}(t)$は正の実軸で実数に正規化した連続な対数ガンマの枝を用いて定義され、主値$\operatorname{Arg}\Gamma$のような$2\pi$の不連続な跳びを生じないこと、また$e^{i\vartheta_{\mathrm{RS}}(t)}$が$\zeta(\frac{1}{2} + it)$を絶対値を保ったまま実軸上へ回転させることを視覚化する。
3. **数値誤差と数学的厳密値の区別**：近似零点データ$\gamma_k$を入力した際の数値評価$Z(\gamma_k^{\mathrm{approx}})$には入力丸め・打ち切り誤差が残り得る一方、数学的な厳密零点では$Z(\gamma_k) = 0$であることを区別して表示する。
4. **有限範囲の符号変化の限界**：$0 \le t \le 35$での符号変化だけではリーマン予想（すべての非自明零点が臨界線上にあること）は結論できないことを明示する。

## 3. 定義域と操作（UI コントロール）

- **高さ $t$**：$t \in [0.00, 35.00]$（ネイティブスライダー刻み$0.01$、初期値$t = 14.00$）。既存の`complexZeta`の高精度適用範囲$\lvert t\rvert \le 35$に整合させている。
- **区間内の近似零点ボタン（$\gamma_1 \sim \gamma_5$）**：$0 \le t \le 35$に含まれる最初の5個の近似データ値を状態$t$にそのまま保持し、スライダー表示のみ小数第2位へ丸める。
- **表示切替タブ**：
  - `Z(t) グラフ`：$Z(t)$の波形、正負領域の塗り分け（負側は斜線ハッチ併用で色だけに頼らない）、5個の近似零点位置マーカー、現在点カーソルを表示。ドラッグ／クリックおよびキーボード操作（矢印キーで$\pm 0.25$、Shift併用で$\pm 0.01$、PageUp／PageDownで$\pm 2.00$、Home／Endで$0.00$／$35.00$）に対応。
  - `連続位相 ϑ_RS と回転`：左に$\vartheta_{\mathrm{RS}}(t)$の連続グラフ（$0 \le t \le 35$）、右に複素平面上で$\zeta(\frac{1}{2} + it)$が$e^{i\vartheta_{\mathrm{RS}}(t)}$により実軸上の$Z(t)$へ回転するベクトル図を表示。
- **すぐ試せる例とリセット**：$t = 0$（$Z(0) < 0$）、$t = 14$（$Z < 0$）、$\gamma_1$近似（$\approx 14.135$）、$t = 15$（$Z > 0$）、$t = 23$（負の谷）、$t = 35$（右端）、および`初期値へ戻す`ボタン。

## 4. 表示内容と境界条件

- 読み取りカードに、$Z(t)$の数値近似、連続位相$\vartheta_{\mathrm{RS}}(t)$（正の実軸で実数に正規化した連続な対数ガンマの枝）、回転前の$\zeta(\frac{1}{2} + it)$、絶対値$\lvert Z(t)\rvert = \lvert\zeta(\frac{1}{2} + it)\rvert$、および虚部の数値残差$\lvert\operatorname{Im}(e^{i\vartheta_{\mathrm{RS}}(t)}\zeta(\frac{1}{2} + it))\rvert$（理論上は$0$、虚部のずれの目安であり$Z(t)$の誤差上界ではない）を表示する。
- $t = 0$では$\vartheta_{\mathrm{RS}}(0) = 0$かつ$Z(0) = \zeta(\frac{1}{2}) < 0$となる。
- 近似零点ボタン選択時は、表示される$Z(t)$の値が丸め・打ち切り誤差を含む数値評価であり、厳密な零点では$Z(\gamma_k) = 0$である旨を明示する。
- 320px実画面を含む狭幅ではコンパクト`viewBox`と縦積みカードへ切り替え、SVG上の零点ラベル過密を避ける。幅計測フック`useElementWidth`は`active`引数を受け取ってタブ切替による再マウントと端末幅変更の両方に正しく追従する。

## 5. 対応する定理・定義 ID

- `def-17-1`（定義 17.1：連続位相$\vartheta_{\mathrm{RS}}(t)$＝リーマン・ジーゲルのテータ関数）
- `def-17-2`（定義 17.2：ハーディの$Z$関数$Z(t) = e^{i\vartheta_{\mathrm{RS}}(t)}\zeta(\frac{1}{2} + it)$）
- `thm-17-4`（定理 17.4：ハーディの$Z$関数の実数値性・臨界線上の零点との対応・重複度の偶奇と符号反転）
- `def-17-3`（定義 17.3：リーマン予想（RH）の厳密な定式化——有限範囲の符号変化との区別）
- `thm-15-1`（定理 15.1：複素領域のスターリング漸近公式——$\operatorname{Log}\Gamma$評価の背景）

## 6. 数値アルゴリズム・誤差と証明との区別

- **$\zeta(\frac{1}{2} + it)$の評価**：既存の`src/utils/complexZeta.ts`の`complexZeta(0.5, t)`（オイラー＝マクローリンの和公式、打ち切り$N = 40$・ベルヌーイ補正8項、倍精度浮動小数点）を使用する。
- **$\vartheta_{\mathrm{RS}}(t)$の連続枝評価**：$z = \frac{1}{4} + \frac{it}{2}$に対し、実部を$M = 12$だけ右へ送る漸化式
  $$
  \operatorname{Im}\operatorname{Log}\Gamma(z) = \operatorname{Im}\operatorname{Log}\Gamma(z + M) - \sum_{k=0}^{M-1}\operatorname{atan2}\!\left(\frac{t}{2},\ \frac{1}{4} + k\right)
  $$
  と、$w = z + M = 12.25 + \frac{it}{2}$に対するスターリング展開（ベルヌーイ補正$m = 1, \dots, 6$の6項）を組み合わせて計算し、$\frac{t}{2}\log\pi$を引く。これにより主値$\operatorname{Arg}\Gamma$に起因する$2\pi$の不連続跳びを回避している。
- **参考確認値**：$Z(0) \approx -1.46035$、$Z(14) \approx -0.1056262678$、$Z(15) \approx 0.7199423913$。
- **誤差と証明との区別**：
  - 本図解の計算は有限打ち切りと倍精度浮動小数点演算による数値実験であり、任意精度や機械検証された誤差上界を保証するものではない。虚部の数値残差は虚部のずれの目安であって$Z(t)$の誤差上界や証明ではない。
  - $Z(t)$は連続な実数値関数であり、誤差を含めて両端で異符号と確定できれば中間値の定理により区間内に臨界線上の零点が存在する。本図の数値は$(14, 15)$などの零点を示唆するが、近似計算だけで符号を保証するものではなく、さらに有限個の確認から臨界線外に零点がないことや無限遠までの主張（リーマン予想）を結論するものではない。
