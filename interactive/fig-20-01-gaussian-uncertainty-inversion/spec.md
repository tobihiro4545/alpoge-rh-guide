# fig-20-01：ガウス窓幅と周波数広がりの不確定性および反転復元

## 1. 図解 ID・タイトル・実装ファイル

- **図解 ID**：`fig-20-01`
- **タイトル**：対話型図解 20.1：ガウス窓幅と周波数広がりの不確定性および反転復元
- **配置先**：第20章 §20.1〜20.2（`chapters/ch20-fourier-transform-and-inversion.md` `#fig-20-01`）
- **実装ファイル**：`src/components/FourierFigures.tsx`（`GaussianUncertaintyInversionFigure`；共通数値補助は `src/components/PartThreePlot.tsx`）
- **実装状況**：実装・登録済み

## 2. 目的

ガウス関数の自己双対性$\widehat{e^{-\pi x^2}}(y) = e^{-\pi y^2}$（`thm-19-2`）、ガウス近似単位元$K_\varepsilon(x) = \varepsilon^{-1}e^{-\pi x^2/\varepsilon^2}$による畳み込み収束（`lem-20-1`）とフーリエ反転公式（`thm-20-1`）、プランシュレル等式（`thm-20-2`）、および不確定性不等式（`exr-20-4`）の幾何学的意味を視覚化することを目的とする。

1. **空間幅と周波数幅のトレードオフ（不確定性）**
   正規化した確率密度$\frac{\lvert f(x)\rvert^2}{\int_{\mathbb{R}} \lvert f(u)\rvert^2\,du}$と$\frac{\lvert\widehat{f}(y)\rvert^2}{\int_{\mathbb{R}} \lvert\widehat{f}(v)\rvert^2\,dv}$による標準偏差$\Delta x,\ \Delta y$と**標準偏差積**$\Delta x \cdot \Delta y$を比較する。パラメータ$a$を動かすと、ガウス関数$f_a(x) = e^{-\pi a x^2}$および変調ガウス波$f(x) = e^{2\pi i y_0 x}e^{-\pi a x^2}$（$y_0 = 1.5$）では空間側と周波数側の一方が狭くなるほど他方が広がり、標準偏差積が最小下界$\Delta x \cdot \Delta y = \frac{1}{4\pi}$を厳密に保つ。三角窓では$\Delta x \cdot \Delta y = \frac{\sqrt{30}}{20\pi} > \frac{1}{4\pi}$（有限・非最小）となる一方、不連続な矩形窓では$\int_{-\infty}^{\infty} \lvert y\rvert\lvert\widehat{f}(y)\rvert^2\,dy = \infty$のため通常の平均$\mu_y$・標準偏差$\Delta y$・標準偏差積$\Delta x \cdot \Delta y$はいずれも未定義であり、UI 上の$\infty$表示は通常の標準偏差ではなく、対称中心$0$まわりの二次モーメント$\frac{1}{\lVert f\rVert_2^2}\int_{-\infty}^{\infty} y^2\lvert\widehat{f}(y)\rvert^2\,dy$（およびその平方根と$\Delta x$の積）が発散することを示す様子を観察する。
2. **ガウス近似単位元による反転復元と畳み込み極限**
   正則化反転積分$I_\varepsilon(x) := \int_{-\infty}^{\infty} \widehat{f}(y) e^{-\pi\varepsilon^2 y^2} e^{2\pi i x y}\,dy = (f \star K_\varepsilon)(x)$において、$\varepsilon$を$1.00$から$0.04$へ小さくするにつれ、連続関数（ガウス関数・変調ガウス波・三角窓）ではぼかしが消えて元の関数$f(x)$へ復元される過程を体験する。不連続な矩形窓の跳びの点$x = \pm a$における中点$\frac{1}{2}$への収束は、連続関数を仮定するフーリエ反転定理（`thm-20-1` (2)）の直接の適用ではなく、ガウス畳み込み$f \star K_\varepsilon$の$\varepsilon \to 0+$極限（`lem-20-1` (3)）として得られることを確認する。
3. **エネルギー保存則（プランシュレル等式）**
   各プリセットおよび各$a$ごとに、空間側$L^2$エネルギー$\int_{-\infty}^{\infty} \lvert f(x)\rvert^2\,dx$と周波数側$L^2$エネルギー$\int_{-\infty}^{\infty} \lvert\widehat{f}(y)\rvert^2\,dy$がフーリエ変換の前後で一致することを数値ゲージで比較する（エネルギーの値自体は$a$に依存して変化し、$a$に対して一定ではない）。反転復元モードでは正則化像のエネルギー$\lVert I_\varepsilon\rVert_2^2$と保存比も併示する。

## 3. 定義域と操作（UI コントロール）

- **試験関数プリセット**（初期値：`ガウス関数`）
  - `ガウス関数`：$f(x) = e^{-\pi a x^2}$、$\widehat{f}(y) = a^{-1/2}e^{-\pi y^2/a}$
  - `変調ガウス波（波束）`：$f(x) = e^{2\pi i y_0 x}e^{-\pi a x^2}$（$y_0 = 1.5$固定）、$\widehat{f}(y) = a^{-1/2}e^{-\pi(y - y_0)^2/a}$
  - `三角窓（連続・非滑らか）`：$f(x) = \max\!\bigl(0, 1 - \frac{\lvert x\rvert}{a}\bigr)$、$\widehat{f}(y) = \frac{1}{a}\bigl(\frac{\sin(\pi a y)}{\pi y}\bigr)^2$（$y = 0$では連続延長により$a$）
  - `矩形窓（不連続）`：$f(x) = \mathbf{1}_{[-a, a]}(x)$、$\widehat{f}(y) = \frac{\sin(2\pi a y)}{\pi y}$（$y = 0$では連続延長により$2a$）
- **パラメータ$a$**：$a \in [0.20, 5.00]$、刻み`0.05`、初期値`1.00`（ガウス関数・変調ガウス波では指数係数$e^{-\pi a x^2}$、三角窓・矩形窓では台$[-a, a]$の半幅）。
- **反転のガウス正則化幅$\varepsilon$**：$\varepsilon \in [0.04, 1.00]$、刻み`0.01`、初期値`0.25`（ガウス核$K_\varepsilon$の幅；スライダー）。
- **表示モード**：`自己双対・不確定性モード`（初期値） / `ガウス近似単位元による反転復元モード`。
- **リセット**：`初期値へ戻す`ボタンにより初期状態（`ガウス関数`、$a = 1.00$、$\varepsilon = 0.25$、`自己双対・不確定性モード`）へ戻す。
- **描画範囲**：空間側$x$軸はガウス関数・変調ガウス波で$[-3.5, 3.5]$、三角窓・矩形窓で$[-x_{\mathrm{half}}, x_{\mathrm{half}}]$（$x_{\mathrm{half}} = \max(3.0, \lceil a + 1.2\rceil)$、曲線400分割）。周波数側$y$軸は変調ガウス波で$[-5.0, 5.0]$、その他で$[-4.5, 4.5]$（曲線420分割）。

## 4. 共通レイアウトと対応する定理・定義 ID

- **上段・下段の列揃え**：上段のグラフ領域は二列（左列：空間側$f(x)$および$I_\varepsilon(x)$、変調ガウス波では実部・虚部、右列：周波数側$\widehat{f}(y)$および重み付き像$e^{-\pi\varepsilon^2 y^2}\widehat{f}(y)$、比率 `1 : 1`、列間 `gap: 14px`）とし、下段の操作コントロールとエネルギー保存・不確定性積の読み取りカードも同じ列比率 `1 : 1` および `gap: 14px` で左右端を揃える。両表示モードで二列の境目を維持し、図解の実表示幅が 680px 未満の場合は上段・下段を同じ条件で同時に一列へ切り替える（[設計仕様](../../docs/DESIGN_SPEC.md)に従う）。
- **対応する定理・定義・演習 ID**：
  - `thm-19-2`（定理 19.2：ガウス関数$e^{-\pi x^2}$のフーリエ自己双対性とスケール変換）
  - `lem-20-1`（補題 20.1：ガウス近似単位元の収束；不連続点の中点収束および一様収束）
  - `thm-20-1`（定理 20.1：フーリエ乗算公式・反転公式）
  - `thm-20-2`（定理 20.2：パーセバルの等式とプランシュレル等式）
  - `exr-20-4`（問題 20.4：ハイゼンベルク＝ワイルの不確定性不等式）

## 5. 計算式・数値アルゴリズム・精度と証明との区別

- **標準偏差の定義式**
  正規化した$\lvert f\rvert^2$と$\lvert\widehat{f}\rvert^2$（空間側は全プリセットで平均$\mu_x = 0$；周波数側は変調ガウス波で$\mu_y = y_0 = 1.5$、ガウス関数・三角窓で$\mu_y = 0$。矩形窓は$\int_{-\infty}^{\infty} \lvert y\rvert\lvert\widehat{f}(y)\rvert^2\,dy = \infty$のため通常の平均$\mu_y$・標準偏差$\Delta y$・標準偏差積$\Delta x \cdot \Delta y$はいずれも未定義）に対する標準偏差を次で定める：

  $$
  \begin{aligned}
  \Delta x &= \sqrt{\frac{\int_{-\infty}^{\infty} (x - \mu_x)^2 \lvert f(x)\rvert^2\,dx}{\int_{-\infty}^{\infty} \lvert f(x)\rvert^2\,dx}}, \\
  \Delta y &= \sqrt{\frac{\int_{-\infty}^{\infty} (y - \mu_y)^2 \lvert\widehat{f}(y)\rvert^2\,dy}{\int_{-\infty}^{\infty} \lvert\widehat{f}(y)\rvert^2\,dy}}.
  \end{aligned}
  $$

- **各プリセットの閉形式量**
  - **ガウス関数・変調ガウス波**：$\lVert f\rVert_2^2 = \lVert\widehat{f}\rVert_2^2 = \frac{1}{\sqrt{2a}}$、$\Delta x = \frac{1}{\sqrt{4\pi a}}$、$\Delta y = \sqrt{\frac{a}{4\pi}}$、$\Delta x \cdot \Delta y = \frac{1}{4\pi}$。正則化反転像$I_\varepsilon(x)$とエネルギー$\lVert I_\varepsilon\rVert_2^2$も閉形式で評価する（$D := 1 + a\varepsilon^2$とおくと、ガウス関数は$I_\varepsilon(x) = D^{-1/2}e^{-\pi a x^2 / D}$、$\lVert I_\varepsilon\rVert_2^2 = \frac{1}{\sqrt{2a D}}$；変調ガウス波はさらに減衰係数$\exp\!\bigl(-\frac{\pi\varepsilon^2 y_0^2}{D}\bigr)$と実効搬送周波数$y_c = \frac{y_0}{D}$が掛かり、$\lVert I_\varepsilon\rVert_2^2 = \frac{1}{\sqrt{2a D}}\exp\!\bigl(-\frac{2\pi\varepsilon^2 y_0^2}{D}\bigr)$）。
  - **三角窓**：$\lVert f\rVert_2^2 = \lVert\widehat{f}\rVert_2^2 = \frac{2a}{3}$、$\Delta x = \frac{a}{\sqrt{10}}$、$\Delta y = \frac{\sqrt{3}}{2\pi a}$、$\Delta x \cdot \Delta y = \frac{\sqrt{30}}{20\pi} > \frac{1}{4\pi}$。
  - **矩形窓**：$\lVert f\rVert_2^2 = \lVert\widehat{f}\rVert_2^2 = 2a$、$\Delta x = \frac{a}{\sqrt{3}}$。一方、$\widehat{f}(y) = \frac{\sin(2\pi a y)}{\pi y}$に対して$\int_{-\infty}^{\infty} \lvert y\rvert\lvert\widehat{f}(y)\rvert^2\,dy = \infty$となるため通常の平均$\mu_y$・標準偏差$\Delta y$・標準偏差積$\Delta x \cdot \Delta y$は未定義である。さらに$y^2\lvert\widehat{f}(y)\rvert^2 = \frac{\sin^2(2\pi a y)}{\pi^2}$が非可積分ゆえ対称中心$0$まわりの二次モーメント$\frac{1}{\lVert f\rVert_2^2}\int_{-\infty}^{\infty} y^2\lvert\widehat{f}(y)\rvert^2\,dy$が発散し、UI における$\infty$表示はこの二次モーメント（およびその平方根と$\Delta x$の積）の発散を表す（通常の標準偏差ではない）。
- **数値近似と精度**
  - 三角窓・矩形窓の$\widehat{f}(y)$に現れる正規化sinc関数$\frac{\sin(\pi u)}{\pi u}$は、`normalizedSinc`により$\lvert u\rvert < 10^{-4}$で4次テイラー展開$1 - \frac{(\pi u)^2}{6} + \frac{(\pi u)^4}{120}$を用いて$0/0$除算を回避し連続延長を近似する。
  - 三角窓・矩形窓の正則化反転像$I_\varepsilon(x) = (f \star K_\varepsilon)(x)$は、誤差関数$\operatorname{erf}$を含む解析表示をAbramowitz & Stegun 7.1.26に基づく有理近似`erfApprox`（$\lvert x\rvert > 6$では$\pm 1$に飽和、最大絶対誤差$< 1.5 \times 10^{-7}$）で**近似評価**している。
  - 正則化像エネルギー$\lVert I_\varepsilon\rVert_2^2$の評価方法はプリセットごとに異なる。ガウス関数・変調ガウス波は閉形式の倍精度浮動小数点評価であり、矩形窓は解析式$2a\operatorname{erf}\!\left(\frac{\sqrt{2\pi}\,a}{\varepsilon}\right) - \frac{\sqrt{2}\,\varepsilon}{\pi}\left(1 - e^{-2\pi a^2/\varepsilon^2}\right)$を`erfApprox`で近似評価する。有限区間$[-a - 5\varepsilon, a + 5\varepsilon]$上で上記の`erf`近似による$I_\varepsilon(x)$を400分割の中点則で**数値積分**するのは三角窓のみである。
- **証明との区別**
  本図解のグラフと数値ゲージ（誤差関数近似や数値積分を含む）は、不確定性関係・ガウス近似単位元による反転復元と中点収束・プランシュレル等式の直感を掴むための数値確認であり、定理 19.2・定理 20.1〜20.2・補題 20.1 および問題 20.4 の解析的証明を代替するものではない。
