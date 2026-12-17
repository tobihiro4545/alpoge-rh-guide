# fig-19-01：滑らかさと無限遠減衰のフーリエ双対性

## 1. 図解 ID・タイトル・実装ファイル

- **図解 ID**：`fig-19-01`
- **タイトル**：対話型図解 19.1：滑らかさと無限遠減衰のフーリエ双対性
- **配置先**：第19章 §19.1（`chapters/ch19-improper-integrals-and-schwartz-space.md` `#fig-19-01`）
- **実装状況**：実装・登録済み
- **実装ファイル**：`src/components/FourierFigures.tsx`（`SchwartzSmoothnessDecayFigure`）、共通プロット基盤`src/components/PartThreePlot.tsx`・`src/components/PartThreePlot.css`

## 2. 目的

シュワルツ空間$\mathcal{S}(\mathbb{R})$とフーリエ変換$\widehat{f}(y) = \int_{-\infty}^{\infty} f(x)e^{-2\pi i x y}\,dx$の基本双対性（`def-19-1`, `thm-19-1`）を、空間側$f(x)$の「滑らかさ（微分可能性の階数）」および「幅」と、周波数側$\widehat{f}(y)$の「無限遠減衰の速さ」の対応として視覚化することを目的とする。

1. **滑らかさ$\leftrightarrow$高周波減衰の対比**
   不連続な矩形窓$f(x) = \mathbf{1}_{[-a, a]}(x)$（$O(\lvert y\rvert^{-1})$減衰、絶対可積分でない）、連続だが$x = 0, \pm a$に折れ目を持つ三角窓$f(x) = \max(0, 1 - \lvert x\rvert/a)$（$O(\lvert y\rvert^{-2})$減衰、絶対可積分）、無限回微分可能かつ急減少なガウス関数$f(x) = e^{-\pi a x^2}$（$O(e^{-\pi y^2/a})$減衰）および1次エルミート×ガウス関数$f(x) = 2\pi x e^{-\pi a x^2}$（$O(\lvert y\rvert e^{-\pi y^2/a})$減衰）を切り替え、空間側の滑らかさが増すほど周波数側の減衰次数が上がる様子を比較する。なお$f(x) = 2\pi x e^{-\pi a x^2}$のフーリエ像$\widehat{f}(y) = (-2\pi i y)a^{-3/2}e^{-\pi y^2/a}$は純虚関数（$\operatorname{Re}\widehat{f} \equiv 0$）であるため、線形プロットでは虚部$\operatorname{Im}\widehat{f}(y) = -2\pi y a^{-3/2}e^{-\pi y^2/a}$を描画する。
2. **冪重みと半ノルム双対の確認**
   空間側の導関数半ノルム$\lVert f\rVert_{0, k} = \sup_{x\in\mathbb{R}}\lvert f^{(k)}(x)\rvert$と周波数側の冪重み$\lvert y\rvert^k\lvert\widehat{f}(y)\rvert$および$\sup_{y\in\mathbb{R}}\lvert y\rvert^k\lvert\widehat{f}(y)\rvert$を対比し、多項式乗算と微分の交換則および$\mathcal{S}(\mathbb{R})$の不変性（定理 19.1）を確認する。矩形窓の$k \ge 2$や三角窓の$k = 3$では、$\widehat{f}(y)$が無限個の零点列上で$0$となるため$\lvert y\rvert \to \infty$で$+\infty$へ極限発散するわけではないが、振幅の極大値が非有界に増大して$\sup_{y\in\mathbb{R}}\lvert y\rvert^k\lvert\widehat{f}(y)\rvert = \infty$となることを観察する。
3. **幅・減衰パラメータ$a$によるスケーリング反比例**
   スケーリング則$\widehat{D_a f}(y) = \frac{1}{\lvert a\rvert}\widehat{f}(y/a)$の現れ方として、半幅を表す矩形窓・三角窓では$a$を増やすと空間側が拡幅・周波数側が縮小するのに対し、指数係数を表すガウス関数・1次エルミート×ガウスでは$a$を増やすと空間側が縮小・周波数側が拡幅する様子を同時に観察する。

## 3. 定義域と操作（実装済み UI コントロール）

- **関数プリセット**（上部ツールバー、`初期値へ戻す`ボタンおよび$\mathcal{S}(\mathbb{R})$所属ステータス表示付き）：
  - `矩形窓（不連続）`（初期選択）
  - `三角窓（連続・折れ目あり）`
  - `ガウス関数（S(ℝ)）`
  - `1次エルミート×ガウス（S(ℝ)）`
- **表示モード**：
  - `線形プロット（実関数とフーリエ像）`（初期選択）：空間側$x \in [-6, 6]$、周波数側$y \in [-12, 12]$。1次エルミート×ガウスの周波数側は純虚部$\operatorname{Im}\widehat{f}(y)$を描画。
  - `対数減衰プロット（log|f̂| vs −k log|y|）`：自然対数$\log\lvert\widehat{f}(y)\rvert$対$\log\lvert y\rvert$（$\lvert y\rvert \in [0.2, 12]$、縦軸$[-18, 3]$、$\lvert\widehat{f}(y)\rvert \le e^{-18}$の点は零点落ち込み切断）。参照直線$-k\log\lvert y\rvert + c_0$に加え、矩形窓では上包絡$\log\bigl(\frac{1}{\pi\lvert y\rvert}\bigr)$（傾き$-1$）、三角窓では上包絡$\log\bigl(\frac{1}{\pi^2 a y^2}\bigr)$（傾き$-2$）を重ね描きする。
- **幅・減衰パラメータ$a$**：スライダー$a \in [0.25, 4.0]$、刻み$0.05$、初期値$a = 1.00$（矩形窓・三角窓では$a$増で空間拡幅・周波数縮小、ガウス系2種では$a$増で空間縮小・周波数拡幅）。
- **検証する冪指数$k$**：ボタン選択$k \in \{0, 1, 2, 3\}$、初期値$k = 2$。
- **裾野プロット重ね描きトグル**（線形プロット時、初期値ON）：$\lvert y\rvert^k\lvert\widehat{f}(y)\rvert$を破線で重ね描きし、有界かつ描画枠内に収まる場合は水平ガイド線$\sup_{y\in\mathbb{R}}\lvert y\rvert^k\lvert\widehat{f}(y)\rvert$を表示する。
- **数値読み取りカード**：空間側の正則性、周波数側の減衰次数、空間側半ノルム$\lVert f\rVert_{0, k}$、周波数側の上限$\sup_{y\in\mathbb{R}}\lvert y\rvert^k\lvert\widehat{f}(y)\rvert$（非有界時は`∞（非有界）`）、有限区間$\lvert y\rvert \le 12$での標本最大値および$\lvert y\rvert = 12$での値を表示する。

## 4. 共通レイアウトと対応する定理・定義 ID

- **上段・下段の列揃え**：`PartThreeColumns`により、線形プロット時は上段のグラフ領域（左列：空間側$f(x)$、右列：周波数側$\widehat{f}(y)$または$\operatorname{Im}\widehat{f}(y)$、比率`1 : 1`、列間`gap: 14px`）と下段（操作コントロール・数値読み取りカード）を同じ列比率`1 : 1`および`gap: 14px`で揃える。`対数減衰プロット`モード時は上段・下段とも一列（`1 : 0`）とし、狭幅表示（コンテナ幅`680px`以下、またはビューポート幅`820px`以下）でも上段・下段を同時に一列へ切り替える（[設計仕様](../../docs/DESIGN_SPEC.md)に従い既定の本文幅に収めて右注釈の配置を保つ）。
- **対応する定理・定義 ID**：
  - `def-19-1`（定義 19.1：シュワルツ空間$\mathcal{S}(\mathbb{R})$とフーリエ変換）
  - `thm-19-1`（定理 19.1：微分と多項式乗算の交換則と$\mathcal{S}(\mathbb{R})$の不変性）

## 5. 計算式・数値アルゴリズム・精度と証明との区別

- **閉形式の計算式**（$\mathrm{sinc}(u) := \frac{\sin(\pi u)}{\pi u}$）：
  - 矩形窓：$f(x) = \mathbf{1}_{[-a, a]}(x)$、$\widehat{f}(y) = \frac{\sin(2\pi a y)}{\pi y} = 2a\,\mathrm{sinc}(2ay)$
  - 三角窓：$f(x) = \max\!\left(0,\, 1 - \frac{\lvert x\rvert}{a}\right)$、$\widehat{f}(y) = \frac{1}{a}\left(\frac{\sin(\pi a y)}{\pi y}\right)^2 = a\,\bigl(\mathrm{sinc}(ay)\bigr)^2$
  - ガウス関数：$g_a(x) = e^{-\pi a x^2}$、$\widehat{g_a}(y) = a^{-1/2}e^{-\pi y^2/a}$
  - 1次エルミート×ガウス：$f(x) = 2\pi x e^{-\pi a x^2} = -\frac{1}{a}g_a'(x)$、$\widehat{f}(y) = (-2\pi i y)a^{-3/2}e^{-\pi y^2/a}$（純虚関数のため線形プロットでは虚部$\operatorname{Im}\widehat{f}(y) = -2\pi y a^{-3/2}e^{-\pi y^2/a}$を描画）
- **数値アルゴリズムと精度**：
  - `normalizedSinc(u)`は$\lvert u\rvert < 10^{-4}$の原点近傍で4次テイラー展開$1 - \frac{(\pi u)^2}{6} + \frac{(\pi u)^4}{120}$を用いて$0/0$除算を回避する（打ち切り誤差は$\frac{(\pi u)^6}{7!} < 2 \times 10^{-25}$でIEEE 754倍精度の丸め誤差以下）。
  - グラフ描画のサンプリングは、空間側$x \in [-6, 6]$でガウス系2種が$360$等分（矩形窓・三角窓は不連続点・折れ点の厳密座標で折れ線描画）、周波数側$y \in [-12, 12]$が$600$等分（刻み$\Delta y = 0.04$）、対数減衰プロットが$\lvert y\rvert \in [0.2, 12]$の対数等間隔$420$等分である。
  - 数値読み取りカードの$\sup_{y\in\mathbb{R}}\lvert y\rvert^k\lvert\widehat{f}(y)\rvert$および空間側半ノルム$\lVert f\rVert_{0, k}$は閉形式の厳密極値公式で評価する（三角窓の$k = 1$は$\frac{1}{\pi}\sup_{u>0}\frac{\sin^2 u}{u} \approx \frac{0.7246113537767085}{\pi}$の約15桁定数、ガウス系の3次エルミート最大値は厳密代数式$C_3 = \sqrt{3 - \sqrt{6}}\sqrt{6}\,e^{-(3 - \sqrt{6})/2}$を使用）。有限区間$\lvert y\rvert \le 12$の最大値は$600$等分標本上の最大値であり、$\lvert y\rvert = 12$での値とともに倍精度計算値を整形表示する（$10^{-14}$未満は`< 10⁻¹⁴`表記）。
  - 矩形窓（$k \ge 2$）および三角窓（$k = 3$）では$\widehat{f}(y)$が無限個の零点列上で$0$をとるため$\lvert y\rvert \to \infty$で$\lvert y\rvert^k\lvert\widehat{f}(y)\rvert \to +\infty$となるわけではないが、振動の極大値が非有界に増大し$\sup_{y\in\mathbb{R}}\lvert y\rvert^k\lvert\widehat{f}(y)\rvert = \infty$となる。
- **証明との区別**：
  - 有限区間$[-12, 12]$上の数値描画および閉形式プロットは、空間の滑らかさと周波数減衰の双対性を直感的に確認するための視覚実験であり、全実軸上の無限積分に対する定理 19.1（微分と多項式乗算の交換則・$\mathcal{S}(\mathbb{R})$の不変性）の厳密な証明を代替するものではない。
