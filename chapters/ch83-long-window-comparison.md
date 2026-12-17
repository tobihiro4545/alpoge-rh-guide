# 第<!--chnum:long-window-comparison-->83<!--/chnum-->章 長い窓からの帰着と二経路の比較——誤差評価と全論理構造の総括

<a id="sec-83-1"></a>
## §83.1 三段階の誤差評価と結合残差の抽出

::: prereq
### アーベルの部分和分とチェビシェフの上界 | <!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->・<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->
階段和の積分変換とすべての$t \ge 1$に対するチェビシェフ評価$\psi(t) = O(t)$。

### セルの定義と指標展開・$u$平均恒等式 | <!--ref:original-main-inequality-cells#def-82-1|第{n}章 §{n}.1 定義 {n}.1-->[第82章 §82.1 定義 82.1](./ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref-->・<!--ref:original-main-inequality-cells#def-82-2|§{n}.2 定義 {n}.2-->[§82.2 定義 82.2](./ch82-original-main-inequality-and-cell-expansion.md#def-82-2)<!--/ref-->・<!--ref:original-main-inequality-cells#thm-82-1|§{n}.3 定理 {n}.1-->[§82.3 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref-->
<!--ref:original-main-inequality-cells#def-82-1|第{n}章 定義 {n}.1-->[第82章 定義 82.1](./ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref-->と<!--ref:original-main-inequality-cells#def-82-2|第{n}章 定義 {n}.2-->[第82章 定義 82.2](./ch82-original-main-inequality-and-cell-expansion.md#def-82-2)<!--/ref-->の尺度・重み条件、式`(82.6)`、および式`(82.7)`。
:::

### 誤差評価の三段階と$R_{q, d}(x)$の取り出し

前節の式`(82.6)`を$u, t, j$で足し上げると、各項は指定セル$\mathcal{D}_u$での和と非指定セル$i \notin \mathcal{D}_u$での和に分かれる。主要不等式$(M)$（式`(82.4)`）から目的の$R_{q, d}(x)$を引き出すためには、非指定セルの寄与、指定セルの重み$w_i = b + \Delta_i$を基準値$b$へ丸める誤差、そして$a_t / b$を$x$へ丸める誤差の$3$つを抑える必要がある。

ルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26)原版ゼータ解説v2 Part III §III.11 §7（同節「What the proof uses」）で整理されている通り、この段階では次の$2$つの評価を用いる。ここで**評価B**（Estimate B、同節`(III.366)`）は同解説が置いた仮定$(\mathrm{H}12)(\mathrm{b})$における範囲$Y_{\mathrm{aux}} \le y' \le x$（同節の記号では$Y \le y' \le x$）の$y' = x$の場合を取り出した$3$本のひねり評価であり、**評価C**（Estimate C、同節`(III.367)`）は別にそのデータの下で同解説のTheorem III.2.1を適用して導かれる評価である（Theorem III.1.1自体から窓上のデータとの同時存在を導くものではない）。以下、表記の重複を避けて定数付き$O_\varepsilon$の暗黙定数が固定した$\varepsilon$にのみ依存し、窓の位置や選択される$(q, d)$には依存しないことを明記する。

- **評価B（[`[Rub26]`](../references/bibliography.md#bib-rub26) `(III.366)`）**
  $3$つの補助原始指標$\chi \in \{\chi_q, \chi_d, \eta\}$のそれぞれに対して

  $$
  \begin{aligned}
  \lvert G_\chi(x)\rvert &\le x^{1/2 + \varepsilon/2}, \\
  \lvert c_\chi\rvert &\le 4\log x.
  \end{aligned}
  $$

- **評価C（[`[Rub26]`](../references/bibliography.md#bib-rub26) `(III.367)`）**
  導手が$4nqd$を割り切る**すべての**原始指標$\chi$（導手$1$の$G_{\mathbf{1}}(y) = G(y)$も含む）と、$y \ge \frac{1}{3}\exp(x^{\varepsilon/3})$を満たすすべての実数$y$に対して

  $$
  \lvert G_\chi(y)\rvert \le y\exp\bigl(-x^{\varepsilon/8}\bigr).
  $$

これらの評価を<!--ref:original-main-inequality-cells#thm-82-1|第{n}章 定理 {n}.1-->[第82章 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref-->の恒等式と組み合わせ、$3$段階の誤差評価を本書で証明しよう。

<a id="lem-83-1"></a>
> **補題 83.1（非指定セル・指定セル摂動・尺度置換の三段階誤差評価）**
> <!--ref:original-main-inequality-cells#def-82-1|第{n}章 定義 {n}.1-->[第82章 定義 82.1](./ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref-->および<!--ref:original-main-inequality-cells#def-82-2|第{n}章 定義 {n}.2-->[第82章 定義 82.2](./ch82-original-main-inequality-and-cell-expansion.md#def-82-2)<!--/ref-->の条件（$x^{2 + 8\varepsilon} \le n \le 2 x^{2 + 8\varepsilon},\ \delta \ge x^{-\varepsilon},\ \lvert a_t/b - x\rvert \le 1,\ B = \frac{1}{2}(\#T) m b \delta$）に加え、$x \ge 3$かつ$\frac{1}{3}\exp(x^{\varepsilon/3}) \ge 1$を満たす十分大きな実数$x$のもとで、**評価B**と**評価C**が成り立つと仮定する。このとき次が成り立つ。
>
> 1. **非指定セルの誤差**
>
>    $$
>    \begin{aligned}
>    \frac{1}{n B}\sum_{u \in H}\sum_{t \in T}\sum_{j = 1}^{m}\sum_{i \notin \mathcal{D}_u} w_i\left\lvert R_i\!\left(\frac{a_t}{w_i}\right)\right\rvert
>    &\le 8n(x + 1)\delta^{-1}\exp\bigl(-x^{\varepsilon/8}\bigr) \\
>    &= o_\varepsilon(1) \qquad (x \to \infty).
>    \end{aligned}
>    $$
>
> 2. **指定セルでの重み摂動誤差**
>    $i \in \mathcal{D}_u$における$w_i = b + \Delta_i$（$0 \le \Delta_i \le \frac{b}{n x^2}$）を$b$に置き換える誤差は
>
>    $$
>    \begin{aligned}
>    \frac{1}{n B}\sum_{u \in H}\sum_{t \in T}\sum_{j = 1}^{m}\sum_{i \in \mathcal{D}_u} \left\lvert w_i\,R_i\!\left(\frac{a_t}{w_i}\right) - b\,R_i\!\left(\frac{a_t}{b}\right)\right\rvert
>    &= O\!\left(\frac{1}{x}\right).
>    \end{aligned}
>    $$
>
> 3. **尺度$a_t/b$から$x$への置換と平均式の評価**
>    $\lvert a_t/b - x\rvert \le 1$ゆえ各$t \in T$で$\bigl\lvert R_{q, d}(a_t/b) - R_{q, d}(x)\bigr\rvert = O(\log x)$であり、式`(82.6)`および`(82.7)`と合わせて
>
>    $$
>    \begin{aligned}
>    \frac{1}{n B}\sum_{u \in H}\sum_{t \in T}\sum_{j = 1}^{m}\bigl(P_{u, t, j} - M_{u, t, j}\bigr)
>    &= R_{q, d}(x) + O_\varepsilon(1 + \log x)
>    \end{aligned}
>    $$
>
>    が成り立つ（$O_\varepsilon(1 + \log x)$の暗黙定数は$\varepsilon$のみに依存する）。

**証明.** **(1)** 非指定セル$i \notin \mathcal{D}_u$では$y_i := \frac{a_t}{w_i} \ge \frac{1}{3}\exp(x^{\varepsilon/3}) \ge 1$である。<!--ref:original-main-inequality-cells#thm-82-1|第{n}章 定理 {n}.1-->[第82章 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref--> (2)の$R_i(y_i)$の各項の指標$\chi_{\xi, \ell, h}$は導手が$4nqd$の約数である原始指標ゆえ、評価Cと<!--ref:original-main-inequality-cells#thm-82-1|第{n}章 定理 {n}.1-->[第82章 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref--> (1)の係数絶対値総和$2$を適用すると、

$$
\begin{aligned}
w_i\left\lvert R_i\!\left(\frac{a_t}{w_i}\right)\right\rvert
&\le w_i \cdot 2 \cdot \frac{a_t}{w_i}\exp\bigl(-x^{\varepsilon/8}\bigr) \\
&= 2 a_t \exp\bigl(-x^{\varepsilon/8}\bigr) \\
&\le 2b(x + 1)\exp\bigl(-x^{\varepsilon/8}\bigr)
\end{aligned}
$$

を得る（$\lvert a_t/b - x\rvert \le 1$より$a_t \le b(x + 1)$）。非指定セルの個数は高々$2n$個であるため、$u, t, j$で足して$n B = \frac{1}{2}n(\#T) m b \delta$で割れば、

$$
\begin{aligned}
\frac{1}{n B}\sum_{u \in H}\sum_{t \in T}\sum_{j = 1}^{m}\sum_{i \notin \mathcal{D}_u} w_i\left\lvert R_i\!\left(\frac{a_t}{w_i}\right)\right\rvert
&\le \frac{n(\#T)m\cdot 2n\cdot 2b(x + 1)\exp(-x^{\varepsilon/8})}{\frac{1}{2}n(\#T)m b \delta} \\
&= 8n(x + 1)\delta^{-1}\exp\bigl(-x^{\varepsilon/8}\bigr)
\end{aligned}
$$

となる。さらに$n \le 2x^{2 + 8\varepsilon}$と$\delta^{-1} \le x^\varepsilon$を代入すれば、右辺は$16(x + 1)x^{2 + 9\varepsilon}\exp(-x^{\varepsilon/8})$で抑えられ、固定した$\varepsilon > 0$のもとで$x \to \infty$のとき$0$へ収束する（すなわち$o_\varepsilon(1)$）。

**(2)** 指定セル$i \in \mathcal{D}_u$では$w_i = b + \Delta_i$（$0 \le \Delta_i \le \frac{b}{n x^2}$）である。<!--ref:original-main-inequality-cells#thm-82-1|第{n}章 定理 {n}.1-->[第82章 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref--> (2)の$S_i(y) = \frac{y\log y}{2n} + C_i y + R_i(y)$の両辺に$w_i$を掛けて$y = a_t/w_i$を代入し、同様に$b$を掛けて$y = a_t/b$を代入して引き算すると、$\frac{a_t\log a_t}{2n}$および$C_i a_t$の項が相殺し、

$$
\begin{aligned}
w_i R_i\!\left(\frac{a_t}{w_i}\right) - b R_i\!\left(\frac{a_t}{b}\right)
&= \left(w_i S_i\!\left(\frac{a_t}{w_i}\right) - b S_i\!\left(\frac{a_t}{b}\right)\right) \\
&\quad + \frac{a_t}{2n}(\log w_i - \log b)
\end{aligned}
$$

を得る。この右辺の第$1$項を評価するため、$y \mapsto (y)_+$の$1$-リプシッツ性$\lvert (A)_+ - (B)_+\rvert \le \lvert A - B\rvert$と、$r > a_t/b$のとき$r > a_t/w_i$も成り立って両方の正部分が$0$になることに注意する。$a_t/b \le x + 1$かつ$0 \le c(r) \le 2\Lambda(r)$（<!--ref:original-main-inequality-cells#def-82-1|第{n}章 定義 {n}.1-->[第82章 定義 82.1](./ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref-->）であるから、チェビシェフ評価$\psi(x + 1) = \sum_{r \le x+1}\Lambda(r) = O(x)$（<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->）より

$$
\begin{aligned}
\left\lvert w_i S_i\!\left(\frac{a_t}{w_i}\right) - b S_i\!\left(\frac{a_t}{b}\right)\right\rvert
&\le \sum_{\substack{r \in i \\ r \le x + 1}} c(r)\left\lvert\left(\frac{a_t}{r} - w_i\right)_+ - \left(\frac{a_t}{r} - b\right)_+\right\rvert \\
&\le 2\psi(x + 1)\,\Delta_i = O(x\Delta_i)
\end{aligned}
$$

となる。一方、第$2$項（主項の差）は$\log w_i - \log b = \log(1 + \Delta_i/b) \in [0, \Delta_i/b]$および$a_t \le b(x + 1)$より

$$
0 \le \frac{a_t}{2n}(\log w_i - \log b) \le \frac{a_t \Delta_i}{2n b} \le \frac{(x + 1)\Delta_i}{2n} = O(x\Delta_i)
$$

で抑えられる。よってセルごとに$\bigl\lvert w_i R_i(a_t/w_i) - b R_i(a_t/b)\bigr\rvert = O(x\Delta_i) = O\bigl(\frac{b}{nx}\bigr)$である。各$(u, t, j)$には指定セルが$\#T_2 = n\delta$個しかなく、総和を$n B = \frac{1}{2}n(\#T) m b \delta$で割ると因子$n, \#T, m, b, \delta$がすべて約分され、$O(1/x)$を得る。

**(3)** $y := a_t / b$とおくと$\lvert y - x\rvert \le 1$（とくに$x \ge 3$より$y \ge x - 1 \ge 2 \ge 1$、かつ$y \le x + 1$）である。式`(82.1)`における$R_{q, d}(y) - R_{q, d}(x)$の差を$3$つに分けて評価する。

第$1$に素数冪和$S_{q, d}$の差は、係数$(1 + \chi_q(r))(1 - \chi_d(r)) \in [0, 4]$と正部分の$1$-リプシッツ性、さらに$\max(x, y) \le x + 1$より

$$
\begin{aligned}
\left\lvert S_{q, d}(y) - S_{q, d}(x)\right\rvert
&\le 4\sum_{1 \le r \le x + 1}\frac{\Lambda(r)}{r}\lvert y - x\rvert \\
&\le 4\sum_{1 \le r \le x + 1}\frac{\Lambda(r)}{r}
\end{aligned}
$$

となる。アーベルの部分和分（<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->）を$f(u) = 1/u$に適用すれば、$\psi(u) = O(u)$より

$$
\begin{aligned}
\sum_{1 \le r \le x + 1}\frac{\Lambda(r)}{r}
&= \frac{\psi(x + 1)}{x + 1} + \int_1^{x + 1}\frac{\psi(u)}{u^2}\,du \\
&= O(1 + \log x) \\
&= O(\log x)
\end{aligned}
$$

である（$x \ge 3$）。第$2$に主項$u \log u$の差は、平均値の定理からある$u_0 \in [x - 1, x + 1]$に対して$\lvert y\log y - x\log x\rvert = (\log u_0 + 1)\lvert y - x\rvert \le \log(x + 1) + 1 = O(\log x)$である。

第$3$に$1$次項の差は$\lvert 1 + \gamma_{\mathrm{E}} + c_{\chi_q} - c_{\chi_d} - c_\eta\rvert \lvert y - x\rvert$であり、評価Bの$\lvert c_\chi\rvert \le 4\log x$を$3$項に適用すれば$O(\log x)$（定数も絶対定数）となる。ゆえにすべての$t \in T$で$\lvert R_{q, d}(a_t/b) - R_{q, d}(x)\rvert = O(\log x)$である。

最後に式`(82.6)`を$u, t, j$で和をとり$n B$で割ると、<!--ref:original-main-inequality-cells#thm-82-1|第{n}章 定理 {n}.1-->[第82章 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref--> (3)の式`(82.7)`（$\sum_{t \in T}\sum_{j=1}^m \frac{\delta b}{2} R_{q, d}(a_t/b)$を$B = \frac{1}{2}(\#T) m b \delta$で割ると平均$\frac{1}{\#T}\sum_{t \in T} R_{q, d}(a_t/b)$になる）と(1), (2), (3)の誤差評価より

$$
\begin{aligned}
\frac{1}{n B}\sum_{u \in H}\sum_{t \in T}\sum_{j = 1}^{m}\bigl(P_{u, t, j} - M_{u, t, j}\bigr)
&= R_{q, d}(x) + O(\log x) + O\!\left(\frac{1}{x}\right) + o_\varepsilon(1) \\
&= R_{q, d}(x) + O_\varepsilon(1 + \log x)
\end{aligned}
$$

を得る（$o_\varepsilon(1)$は$\varepsilon$のみに依存する閾値以降で有界、$O(\log x)$と$O(1/x)$の暗黙定数は絶対定数である）。$\blacksquare$

---

<a id="sec-83-2"></a>
## §83.2 長い窓からの帰着と短縮版経路との比較

::: prereq
### リーマン予想・ランダウの正値性と長い窓帰着 | <!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->・<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->・<!--ref:smoothed-reduction#lem-43-1|第{n}章 補題 {n}.1-->[第43章 補題 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#lem-43-1)<!--/ref-->・<!--ref:smoothed-reduction#prop-43-1|命題 {n}.1-->[命題 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#prop-43-1)<!--/ref-->・<!--ref:smoothed-reduction#thm-43-1|定理 {n}.1-->[定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->
リーマン予想の定式化、メリン変換$F(s)$の正の実軸$(0, \infty)$上の無極性、および任意に大きい窓$[Y, Y^{3/2}]$全体での片側上界$G(x) \le C x^\theta$からの無零点帰着。

### 短縮版経路の残差と帰着完結 | <!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#thm-51-1|定理 {n}.1-->[定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->・<!--ref:main-inequality#lem-80-1|第{n}章 補題 {n}.1-->[第80章 補題 80.1](./ch80-main-inequality-and-completion.md#lem-80-1)<!--/ref-->・<!--ref:grh-rh-completion#lem-81-1|第{n}章 補題 {n}.1-->[第81章 補題 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#lem-81-1)<!--/ref-->・<!--ref:main-inequality#thm-80-1|第{n}章 定理 {n}.1-->[第80章 定理 80.1](./ch80-main-inequality-and-completion.md#thm-80-1)<!--/ref-->〜<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->
法$q_0 = 18480 q'$と$q = 1$での残差$R_q(x)$、高さ$H_0$ごとの素数$d$選択、および短縮版の二尺度分解・実数補間と帰着。

### 本章の主要不等式$(M)$と三段階誤差評価 | <!--ref:original-main-inequality-cells#lem-82-1|第{n}章 §{n}.1 補題 {n}.1-->[第82章 §82.1 補題 82.1](./ch82-original-main-inequality-and-cell-expansion.md#lem-82-1)<!--/ref-->・<!--ref:original-main-inequality-cells#sec-82-2|§{n}.2-->[§82.2](./ch82-original-main-inequality-and-cell-expansion.md#sec-82-2)<!--/ref-->・<!--ref:long-window-comparison#lem-83-1|§{n}.1 補題 {n}.1-->[§83.1 補題 83.1](#lem-83-1)<!--/ref-->
四残差分解`(82.2)`、主要不等式$(M)$の`(82.4)`、および補題 83.1の誤差評価。
:::

### 窓データ仮定$(\mathrm{H}12)$からの帰結と長い窓によるRHへの道筋

ルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26)原版ゼータ解説v2 Part III §III.11 §7では、仮定$(\mathrm{H}12)(\mathrm{a})$〜$(\mathrm{e})$として長い窓上のデータ供給条件を定めている。ここからは$(\mathrm{H}12)$全体を再現せず、次の導出に使う帰結だけを量化順序に沿って抜き出して仮定しよう（別の存在主張から別々の変数を組み替えることはしない）：

1. 先に絶対定数$C_{\mathrm{abs}}, e_L \ge 0$と閾値$\varepsilon_1 \in (0, \frac{1}{52}]$が固定される。
2. 各$\varepsilon \in (0, \varepsilon_1)$に対して定数$J = J(\varepsilon) \ge 1$等が固定され、補題 83.1の誤差閾値も$\varepsilon$のみで一様に決まる。
3. 任意の$Y_0 \ge 1$に対してある実数$Z \ge Y_0$が存在して、長い窓$[Z, Z^{3/2}]$内の**すべての実数$x \in [Z, Z^{3/2}]$**に対し、ある内部補助規模$Y_{\mathrm{aux}} \in [x^{1/J}, x]$（<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->の窓左端記号$Y$とは別であり、$Z$と一致する必要はない）と、次の性質を満たすデータ$(q, d, n, m, k, b, T, T_2, (a_t)_{t \in T}, (w_{u, j}))$が存在する（$q, d$等は$x$に依存してよい）：
   - $q, d, n, m, k, b, T, T_2, (a_t)_{t \in T}$はその$x$におけるすべての$u \in H$と$j \in \{1, \dots, m\}$に共通であり、セル重み$w_{u, j}$は$u \in H$と$j \in \{1, \dots, m\}$に依存する。
   - その$x$で$(\mathrm{H}0)$および全$u \in H$にわたる共通供給条件$(\mathrm{H}12)(\mathrm{d})$により、<!--ref:original-main-inequality-cells#def-82-1|第{n}章 §{n}.1 定義 {n}.1-->[第82章 §82.1 定義 82.1](./ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref-->および<!--ref:original-main-inequality-cells#def-82-2|§{n}.2 定義 {n}.2-->[§82.2 定義 82.2](./ch82-original-main-inequality-and-cell-expansion.md#def-82-2)<!--/ref-->の条件（奇素数$q, d$の相異性と合同条件$q \equiv 3 \pmod 8,\ d \equiv 7 \pmod{16},\ q \mid (d + 1)$、$n = 2^e$、尺度$b = \exp(x^\varepsilon)$、$\lvert a_t/b - x\rvert \le 1$、指定セル・非指定セルにおける正の重み$w_{u, j}(v, s) > 0$の上下界条件）をすべて満たす。
   - 主要不等式$(M)$（式`(82.4)`）、仮定$(\mathrm{H}12)(\mathrm{b})$の$y' = x$の場合である評価B、そのデータの下でTheorem III.2.1から従う評価C、ならびに$n$の大きさに関する$(\mathrm{H}12)(\mathrm{c})$、密度に関する$(\mathrm{H}0)(\mathrm{h})$、$m$の上界と$xm \le k$に関する$(\mathrm{H}0)(\mathrm{b})$、$m$の下界と$k$の上界に関する$(\mathrm{H}12)(\mathrm{e})$の諸条件

     $$
     \begin{aligned}
     x^{2 + 8\varepsilon} &\le n \le 2 x^{2 + 8\varepsilon}, \\
     \delta &= \frac{\#T_2}{n} \ge x^{-\varepsilon}, \\
     \frac{\#T}{n} &\ge \frac{1}{2}x^{-\varepsilon/8}, \\
     x^{1/2 - \varepsilon} &\le m \le x^{1/2 + \varepsilon/2}, \\
     x m &\le k \le n^2 x^{1/2 - \varepsilon}
     \end{aligned}
     $$

     を同時に満たす。

この仮定のもとで、[`[Rub26]`](../references/bibliography.md#bib-rub26)の`(III.370)`とCorollary M11にあたる次の定理を、細部まで手で追える形で証明しよう。

<a id="thm-83-1"></a>
> **定理 83.1（主要不等式$(M)$と仮定$(\mathrm{H}12)$からの長い窓評価とRHの導出）**
> 上記の窓データ仮定$(\mathrm{H}12)$の帰結と主要不等式$(M)$（式`(82.4)`）が成り立つと仮定する。
>
> 1. **長い窓$[Z, Z^{3/2}]$における$G(x)$の片側上界（`(III.370)`）**
>    固定した各$\varepsilon \in (0, \varepsilon_1)$に対して十分大きな閾値$X_0(\varepsilon) \ge 3$（一様で窓$Z$や$(q, d)$に依存しない）が存在し、$Z \ge X_0(\varepsilon)$となる任意の上記の窓$[Z, Z^{3/2}]$上の**すべての実数$x \in [Z, Z^{3/2}]$**に対して
>
>    $$
>    G(x) \le x^{1/2 + (C_{\mathrm{abs}} + e_L + 8)\varepsilon} \tag{83.1}
>    $$
>
>    が成り立つ。
> 2. **リーマン予想の導出（Corollary M11）**
>    上記仮定のもとで<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->を適用すると、リーマンゼータ関数$\zeta(s)$のリーマン予想（<!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->）が従う。

**証明.** **(1)** $\varepsilon \in (0, \varepsilon_1)$を固定し、$X_{\mathrm{lem}}(\varepsilon) \ge \max\bigl(3, (\log 3)^{3/\varepsilon}\bigr)$を補題 83.1の誤差$o_\varepsilon(1)$が有界となる$\varepsilon$依存の閾値以上にとる。$Z \ge X_{\mathrm{lem}}(\varepsilon)$なる窓の各$x \in [Z, Z^{3/2}]$では、$(\mathrm{H}0)$と$(\mathrm{H}12)(\mathrm{d})$による<!--ref:original-main-inequality-cells#def-82-2|第{n}章 定義 {n}.2-->[第82章 定義 82.2](./ch82-original-main-inequality-and-cell-expansion.md#def-82-2)<!--/ref-->の$b = \exp(x^\varepsilon) > 0$および$x \ge X_{\mathrm{lem}}(\varepsilon)$から$x \ge 3$かつ$\frac{1}{3}\exp(x^{\varepsilon/3}) \ge 1$が満たされ、さらに$(\mathrm{H}0)(\mathrm{h})$と$(\mathrm{H}12)(\mathrm{c})(\mathrm{e})$より$\#T > 0,\ m > 0,\ \delta > 0$ゆえ$B = \frac{1}{2}(\#T) m b \delta > 0$となる。ここで$E/B$の$4$項のうち$m$の下界と$k$の上界を$(\mathrm{H}12)(\mathrm{e})$から、$xm \le k$と$m$の上界を$(\mathrm{H}0)(\mathrm{b})$からそれぞれ抑える：

$$
\begin{aligned}
\frac{x}{m} &\le \frac{x}{x^{1/2 - \varepsilon}} = x^{1/2 + \varepsilon}, \\
\frac{xm}{k} &\le \frac{xm}{xm} = 1 \le x^{1/2 + \varepsilon}, \\
m &\le x^{1/2 + \varepsilon/2} \le x^{1/2 + \varepsilon}, \\
\frac{k}{n^2} &\le \frac{n^2 x^{1/2 - \varepsilon}}{n^2} = x^{1/2 - \varepsilon} \le x^{1/2 + \varepsilon}.
\end{aligned}
$$

これら$4$項の和は$4 x^{1/2 + \varepsilon}$以下であるから、式`(82.4)`より

$$
\begin{aligned}
\frac{1}{n B}\sum_{u \in H}\sum_{t \in T}\sum_{j = 1}^{m}\bigl(P_{u, t, j} - M_{u, t, j}\bigr)
&\le \frac{E}{B} \\
&\le 4 x^{1/2 + (C_{\mathrm{abs}} + e_L + 7)\varepsilon}
\end{aligned}
$$

を得る。補題 83.1 (3)を組み合わせれば、$\varepsilon$のみに依存する定数$K_1(\varepsilon) > 0$に対して

$$
R_{q, d}(x) \le 4 x^{1/2 + (C_{\mathrm{abs}} + e_L + 7)\varepsilon} + K_1(\varepsilon)(1 + \log x)
$$

が成り立つ。さらに<!--ref:original-main-inequality-cells#lem-82-1|第{n}章 補題 {n}.1-->[第82章 補題 82.1](./ch82-original-main-inequality-and-cell-expansion.md#lem-82-1)<!--/ref--> (3)（式`(82.2)`）から$G(x) = R_{q, d}(x) - G_{\chi_q}(x) + G_{\chi_d}(x) + G_\eta(x)$であり、仮定$(\mathrm{H}12)(\mathrm{b})$（$y' = x$）の評価Bを$3$つのひねり残差に適用すると$\lvert -G_{\chi_q}(x) + G_{\chi_d}(x) + G_\eta(x)\rvert \le 3 x^{1/2 + \varepsilon/2} \le 3 x^{1/2 + (C_{\mathrm{abs}} + e_L + 7)\varepsilon}$となるから、

$$
G(x) \le 7 x^{1/2 + (C_{\mathrm{abs}} + e_L + 7)\varepsilon} + K_1(\varepsilon)(1 + \log x)
$$

が従う。ここで$x^\varepsilon \to +\infty$（$x \to \infty$）かつ$K_1(\varepsilon)(1 + \log x) x^{-1/2 - (C_{\mathrm{abs}} + e_L + 7)\varepsilon} \to 0$であるから、$\varepsilon$のみに依存する十分大きな閾値$X_0(\varepsilon) \ge X_{\mathrm{lem}}(\varepsilon)$を一度選んでおけば、すべての$x \ge X_0(\varepsilon)$で右辺全体が$x^{1/2 + (C_{\mathrm{abs}} + e_L + 8)\varepsilon}$以下に吸収される。ゆえに$Z \ge X_0(\varepsilon)$なら窓$[Z, Z^{3/2}]$のすべての$x$で式`(83.1)`が成り立つ。

**(2)** 任意の$\theta \in (\frac{1}{2}, 1)$を固定し、まず$\varepsilon \in (0, \varepsilon_1)$を

$$
\frac{1}{2} + (C_{\mathrm{abs}} + e_L + 8)\varepsilon \le \theta
$$

となるように小さく選ぶ（$C_{\mathrm{abs}}, e_L \ge 0$は$\varepsilon$より先に固定されているため必ず選べる）。

次に任意に与えた$Y_0 \ge 1$に対し、$Y_1 := \max\bigl(Y_0, X_0(\varepsilon)\bigr)$とすれば、(1)と仮定$(\mathrm{H}12)$から$Z \ge Y_1 \ge Y_0$なる窓$[Z, Z^{3/2}]$が存在し、すべての$x \in [Z, Z^{3/2}]$で$G(x) \le x^\theta$が成り立つ。<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->を$Y = Z,\ C = 1$で適用すれば、$\zeta(s)$は$\{\operatorname{Re}(s) > \theta\}$に零点を持たない。これがすべての$\theta \in (\frac{1}{2}, 1)$で成り立つため、$\Theta = \frac{1}{2}$すなわちリーマン予想が従う。$\blacksquare$

### 窓の穴をもつ連続関数と固定した$G(x)$への還元

なぜ定理 83.1の最後で、半直線$[X_0, \infty)$全体を要する<!--ref:smoothed-reduction#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#prop-43-1)<!--/ref-->ではなく、高階微分局所化による<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->が使われたのか。対数座標$u = \log x$上で各$k \in \mathbb{N}$の窓$[4^k, \frac{3}{2}\cdot 4^k]$には触れない区間$I_k = [\frac{7}{4}\cdot 4^k, \frac{9}{4}\cdot 4^k]$の上だけにテント型の山$\tau(u) \in [0, 1]$（中点$2\cdot 4^k$で値$1$）を置いた連続関数

$$
f(x) := x^{1/2} + \tau(\log x)\,x^{3/4} \qquad (x \ge 1)
$$

を考えよう。$Z_k = \exp(4^k)$の窓$[Z_k, Z_k^{3/2}]$上では$\tau(\log x) = 0$ゆえ$f(x) = x^{1/2}$がぴったり成り立つが、窓の間の「穴」$x_k^* = \exp(2\cdot 4^k)$では$f(x_k^*) > (x_k^*)^{3/4}$となり、$\theta < \frac{3}{4}$では半直線全体での一様評価が破綻する<!--mn:mn-83-1-->。<!--ex:long-window-comparison#exr-83-1|問題 {n}.1-->[問題 83.1](../exercises/ex83.md#exr-83-1)<!--/ex--> (2)では、$f(x) - x^{1/2}$のメリン積分$M_A(s)$が$s = \frac{3}{4}$に実特異点をもち、正の実軸上で正則な$F(s)$（<!--ref:smoothed-reduction#lem-43-1|第{n}章 補題 {n}.1-->[第43章 補題 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#lem-43-1)<!--/ref--> (3)）とどう異なるかを検算する。

::: margin mn-83-1 | 長い窓帰着の量化条件と対象関数$G$ | 半直線全体での一様評価が破綻する
<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->の対象は上のテント型反例$f$ではなく、メリン変換$F(s)$が正の実軸上で正則となる特定の残差$G$です。また$1$つの窓だけでは同定理に足りず、固定した$\theta, C$のもとですべての$Y_0 \ge 1$に対しある$Z \ge Y_0$が存在して窓$[Z, Z^{3/2}]$の全域で$G(x) \le C x^\theta$が成り立つことを要します。
:::

同時に、<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->で積分される$G$は<!--ref:smoothed-reduction#def-43-1|同章 定義 {n}.1-->[同章 定義 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#def-43-1)<!--/ref-->の式を先に固定し各点$x$でその値$G(x)$をとる単一の関数である点に注意しよう。原版経路では各点$x \in [Z, Z^{3/2}]$ごとに補助素数対$(q, d)$や表のパラメータが動いてよいものの、最後の評価Bで$3$つのひねりをすべて絶対値で切り落として**固定した同一の関数$G$**の上界`(83.1)`へ戻したからこそ、同定理が適用できる。

### 短縮版経路との比較

本章の原版ゼータ直接経路（[`[Rub26]`](../references/bibliography.md#bib-rub26) v2）と、<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->の短縮版経路（[`[Ser26]`](../references/bibliography.md#bib-ser26)）の違いを4つの軸で対照しよう。

1. **残差の定義と規格化**
   原版の式`(82.1)`と$G(x)$は重み$(x/r - 1)_+$（$x$を掛けた尺度）であり、式`(83.1)`の片側上界は正べき$x^{1/2 + O(\varepsilon)}$で表される。これに対し短縮版の<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->が用いる$R_q(u)$は重み$(\frac{1}{n} - \frac{1}{u})_+$（$u$で割った尺度）ゆえ、<!--ref:grh-rh-completion#thm-81-1|第{n}章 定理 {n}.1-->[第81章 定理 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-1)<!--/ref-->の片側上界は負べき$R_{q_0}(u) \le u^{\beta - 1}$（$\frac{1}{2} < \beta < 1$）をとる。なお、補助組の法$q_0$（$18480 \mid q_0$）とは別に、<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->では法$q = 1$も扱えるため、$x R_1(x) = G(x) - G_{\chi_d}(x)$の換算を<!--ex:long-window-comparison#exr-83-2|問題 {n}.2-->[問題 83.2](../exercises/ex83.md#exr-83-2)<!--/ex-->で確認する。
2. **評価区間と二尺度分解**
   原版経路は任意に大きい$Z$に対する飛び飛びの長い窓$[Z, Z^{3/2}]$の上界から<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->で無零点性を得る。一方、短縮版経路は<!--ref:main-inequality#thm-80-1|第{n}章 定理 {n}.1-->[第80章 定理 80.1](./ch80-main-inequality-and-completion.md#thm-80-1)<!--/ref-->の主要不等式$(\star)$と<!--ref:main-inequality#thm-80-2|定理 {n}.2-->[定理 80.2](./ch80-main-inequality-and-completion.md#thm-80-2)<!--/ref-->の合計残差の二尺度分解に続き、自然数点から実数点への直接補間（<!--ref:grh-rh-completion#lem-81-1|補題 {n}.1-->[補題 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#lem-81-1)<!--/ref-->および<!--ref:grh-rh-completion#thm-81-1|定理 {n}.1-->[定理 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-1)<!--/ref-->）によって、**十分大きいすべての実数$u$**に対する片側上界を直接得る。
3. **固定された組$P = (q_0, d)$と良い素数$d$の選択**
   短縮版の関数$R_{q_0}(u)$は固定した補助組$P = (q_0, d)$に依存するため、$u$ごとに$d$を取り替えては<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->が使えない。また二次ひねり同時非消滅を与える<!--ref:quadratic-twist-reduction#thm-51-1|第{n}章 定理 {n}.1-->[第51章 定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->は、$\beta > \frac{1}{2}$や高さ上限$H_0 \ge 0$によらない単一の素数$d$までは保証しない。そこで<!--ref:grh-rh-completion#thm-81-1|第{n}章 定理 {n}.1-->[第81章 定理 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-1)<!--/ref-->では、任意の法$q'$から定まる$q_0 = 18480 q'$と$d \equiv q_0/2 - 1 \pmod{q_0}$を満たす**各素数$d$ごとに**十分大きいすべての実数$u$で片側評価を揃えておき、与えられた$\beta \in (\frac{1}{2}, 1)$や零点候補の高さ$H_0 \ge 0$ごとに<!--ref:quadratic-twist-reduction#thm-51-1|第{n}章 定理 {n}.1-->[第51章 定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->で良い素数$d$を選んで全ディリクレ$L$関数のGRHとRHを得る（<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->）。
4. **主項の相殺方式**
   原版解説が格子平均傾斜$\mu_{\mathrm{CC}}$の両辺相殺（<!--ref:original-main-inequality-cells#lem-82-2|第{n}章 補題 {n}.2-->[第82章 補題 82.2](./ch82-original-main-inequality-and-cell-expansion.md#lem-82-2)<!--/ref-->の骨格）を用いるのに対し、短縮版は$n \le d_T$および<!--ref:main-inequality#lem-80-1|第{n}章 補題 {n}.1-->[第80章 補題 80.1](./ch80-main-inequality-and-completion.md#lem-80-1)<!--/ref-->の$h_{\mathrm{main}} \ge 0$（よって$h_{\mathrm{main}} + \mathcal{E} \ge 0$）によって、同じ独立列上の定理A＋Bと定理Cの差から余次元項を非正として落とす。

---

<a id="sec-83-3"></a>
## §83.3 本編の振り返りと論理構造の地図

::: prereq
### リーマン予想とディリクレGRHの定式化 | <!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->・<!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->
$\zeta(s)$の非自明零点に対するRH、および$q' = 1$を特別な場合として含むディリクレ$L$関数のGRH。

### 曲線版RHと片側帰着の二本柱 | <!--ref:stepanov#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-stepanov-method-proof.md#thm-41-2)<!--/ref-->・<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->
奇標数二重被覆曲線のハッセ＝ヴェイユ境界、長い窓$[Y, Y^{3/2}]$の片側帰着、および十分大きいすべての実数における$R_{q_0}(x)$の片側上界によるGRH帰着。

### ヘッケ$L$関数・シーソー恒等式と三定理の結合 | <!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-71-2|第{n}章 定理 {n}.2-->[第71章 定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->・<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->・<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->・<!--ref:doubling-rallis#thm-76-2|第{n}章 定理 {n}.2-->[第76章 定理 76.2](./ch76-doubling-method-and-rallis-formula.md#thm-76-2)<!--/ref-->・<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->
完備ヘッケ$L$関数の関数等式、定数$c_{\mathrm{ss}}$を吸収した全捻り一斉等式、定理Bの独立列抽出、定理Aに基づくグラム上界、ラリス内積公式、および定理Cの算術的下界。

### 短縮版の主要不等式とGRH・RHの帰着完結 | <!--ref:main-inequality#thm-80-1|第{n}章 定理 {n}.1-->[第80章 定理 80.1](./ch80-main-inequality-and-completion.md#thm-80-1)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->
$m R \le f a(\log b)^5$の導出から、全ディリクレ$L$関数のGRHおよびRHへの到達。
:::

### 全体マップ（<!--chtext:preface-->第1章<!--/chtext-->から本編の到達点まで）

ここまでで、<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->から<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->までの数学的本編と、本章における原版ゼータ経路との対比が揃った。全体の論理構造を見渡すため、各段階で本書が自力で証明した核と、正確な適用条件のもとで用いた文献の証明済み定理、ならびに本章で仮定からの含意として辿った比較経路の役割分担を表にまとめる<!--mn:mn-83-2-->。

::: margin mn-83-2 | 証明した核・文献定理の適用・仮定からの含意 | 表にまとめる
本書は形式証明の膨大なコードを逐語的に書き写すのではなく、帰着の骨格、指標展開、球面疎配置、貪欲法、積公式による結合を学部数学から辿れる形で証明し、大域的な保型評価や高さ評価は適用条件を明示して文献の定理を用いています。また本章の比較経路は、仮定$(\mathrm{H}12)$の必要な帰結と主要不等式$(M)$からの含意として整理しています。
:::

| 範囲 | 中心対象 | 本書で証明した論理の核 | 適用した文献定理・比較経路の仮定 | 後続への出力 |
| :--- | :--- | :--- | :--- | :--- |
| 第I〜III部（<!--ch:preface..zero-free-classical-wall-->[第1章](./ch01-preface.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->） | 複素解析・$\zeta(s)$・明示公式 | 解析接続、$\xi(s) = \xi(1 - s)$、アダマール積、明示公式、素数定理 | 主に古典解析的基礎を本書内で構成（[`[Rie1859]`](../references/bibliography.md#bib-rie1859) 原論文対照） | RH定式化と古典手法の限界 |
| 第IV部（<!--ch:polynomial-rings..stepanov-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->） | 有限体と二重被覆曲線 | 有限体構造、ハッセ微分、ステパノフの補助多項式法による二重被覆の曲線RH | [`[Poo06]`](../references/bibliography.md#bib-poo06) §2.8.1 射影モデル、[`[Han96]`](../references/bibliography.md#bib-han96) Thm. 2.4 有理性・関数等式を適用 | 標数$p$での重複度法の原型 |
| 第V部（<!--ch:landau-positivity..quadratic-twist-reduction-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->） | 片側帰着と$L(s, \chi)$ | ランダウ定理、長い窓帰着、非主指標の$L(1, \chi) \ne 0$、相互法則、$R_{q_0}(x)$帰着 | [`[Ser26]`](../references/bibliography.md#bib-ser26) 二次ひねり同時非消滅を適用 | 二本の帰着定理（<!--chtext:smoothed-reduction-->第43章<!--/chtext-->と<!--chtext:quadratic-twist-reduction-->第51章<!--/chtext-->） |
| 第VI〜VII部（<!--ch:number-fields..mass-inner-product-theta-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->） | 数体・格子・保型形式 | 素イデアル分解、CM体、ポアソン反転、零点の位数公式、エルミート格子の類数有限性、二重剰余類集合・安定化群の有限性、直和分解・質量内積 | [`[Milne20]`](../references/bibliography.md#bib-milne20) 円分体次数、[`[Paulin]`](../references/bibliography.md#bib-paulin) Thm. 10.7.2・[`[RV99]`](../references/bibliography.md#bib-rv99) Thm. 7-19 関数等式を適用（[`[GV]`](../references/bibliography.md#bib-gv) Def. 3.4, Prop. 2.3, Lem. 2.4 は照合のみ） | 不活性素数と代数的保型形式の舞台 |
| 第VIII部前半（<!--ch:cm-theta-behrend..seesaw-theta-chains-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->） | CM微分・疎集合・シーソー | 不活性素数付値下界、球面疎集合$T$、リース表現、定数$c_{\mathrm{ss}}$吸収 | [`[Ser26]`](../references/bibliography.md#bib-ser26) 原点微分整性・尺度条件・対数窓素数存在・保型シーソー恒等式を適用 | 許容データ$D$と一斉等式$\iota_\xi(z_\varphi) = B_{\xi, \Psi_\xi}\varphi$ |
| 第VIII部後半（<!--ch:second-moment-preimage..grh-rh-completion-->[第72章](./ch72-second-moment-and-preimage-dimension.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->） | 三定理と主要不等式$(\star)$ | 貪欲法（定理B）、グラム上界、積公式下界、$m R \le f a(\log b)^5$、二尺度補間 | [`[Ser26]`](../references/bibliography.md#bib-ser26) 1次/2次評価・定理A・ラリス公式と行列式比・ヘッケ比・高さ評価・対数冪評価を適用 | 全ディリクレGRHと$\zeta(s)$のRHへの帰着完結 |
| 比較経路（<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->） | 原版の主要不等式$(M)$ | 四残差分解、セル指標展開、$u$平均恒等式、三段階誤差評価、RH導出 | 比較経路の仮定として [`[Rub26]`](../references/bibliography.md#bib-rub26) v2 の主要不等式$(M)$と$(\mathrm{H}12)$の必要な帰結・$y' = x$の評価Bを採用し、同データとThm. III.2.1の帰結である評価Cを併用 | ゼータ直接経路（<!--chtext:grh-rh-completion-->第81章<!--/chtext-->の追加入力ではない） |

### 各部の工夫と歴史のつながり

上の表に沿って、各部の工夫が次の難問をどう切り開いたかを歴史とあわせて振り返ろう。

第I〜III部（<!--ch:preface..zero-free-classical-wall-->[第1章](./ch01-preface.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->）では、1859年のリーマン原論文[`[Rie1859]`](../references/bibliography.md#bib-rie1859)に至る複素解析・関数等式・明示公式と素数定理を築いた上で、古典的無零点領域では臨界線$\sigma = \frac{1}{2}$に届かない壁を見極めた。

第IV部（<!--ch:polynomial-rings..stepanov-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）では有限体上の曲線へ舞台を移した。標数$p$でも零点の重複度を測れるハッセ微分作用素は1936年に**ヘルムート・ハッセ**（Helmut Hasse）が導入したものであり（[`[Has1936]`](../references/bibliography.md#bib-has1936)、<!--ch:hasse-derivatives-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)<!--/ch-->）、これとは別に1969年に**セルゲイ・ステパノフ**（S. A. Stepanov）は素体上の超楕円曲線に対して補助多項式により有理点誤差の平方根評価を与えた（[`[Ste1969]`](../references/bibliography.md#bib-ste1969)）。

本書の<!--ref:stepanov#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-stepanov-method-proof.md#thm-41-2)<!--/ref-->では、奇素数冪上の平方因子を持たない非常数多項式$f$に対する二重被覆$y^2 = f(x)$について、[`[Poo06]`](../references/bibliography.md#bib-poo06)（§2.8.1）の滑らかな射影モデルと[`[Han96]`](../references/bibliography.md#bib-han96)（Theorem 2.4）の合同ゼータ有理性・関数等式のもとでハッセ微分と補助多項式を用いて曲線版RHを証明した。曲面$C \times C$上の交点理論を用いるヴェイユ自身の証明と異なるこの構成と、標数$0$における<!--ch:cm-theta-behrend..inert-prime-divisibility-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->のCMテータ原点微分の議論が「高い重複度や可除性をもつ補助構成を作り、解析的上界と算術的下界で挟む」という点で相通ずるという見方は、本書（教材）における構造の比較であって、歴史的な影響関係を推定するものではない。

第V部（<!--ch:landau-positivity..quadratic-twist-reduction-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）では、1905年の**エドムント・ランダウ**（Edmund Landau）の正値性定理[`[Lan1905]`](../references/bibliography.md#bib-lan1905)をメリン積分版へ拡張し、$\zeta(s)$の長い窓帰着（<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->）と、[`[Ser26]`](../references/bibliography.md#bib-ser26)の二次ひねり族同時非消滅（<!--ref:quadratic-twist-reduction#thm-51-1|第{n}章 定理 {n}.1-->[第51章 定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->）を用いた十分大きいすべての実数上の片側帰着（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）を整えた。

続く第VI〜VII部（<!--ch:number-fields..mass-inner-product-theta-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）では、CM体と不活性素数、デデキントゼータとヘッケ$L$関数（<!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref-->の関数等式の定式化は[`[Paulin]`](../references/bibliography.md#bib-paulin) Theorem 10.7.2、証明は[`[RV99]`](../references/bibliography.md#bib-rv99) §7.4 Theorem 7-19による）、ポアソン和と格子テータ、モジュラー形式の零点の位数公式（<!--ref:valence-formula-eisenstein#thm-60-1|第{n}章 定理 {n}.1-->[第60章 定理 60.1](./ch60-valence-formula-and-eisenstein-series.md#thm-60-1)<!--/ref-->）を整備した。さらに属を固定したエルミート格子の類数有限性（<!--ref:hermitian-class-finiteness#thm-63-1|第{n}章 定理 {n}.1-->[第63章 定理 63.1](./ch63-hermitian-reduction-and-class-finiteness.md#thm-63-1)<!--/ref-->）と総定値ユニタリ群上の二重剰余類集合・安定化群の有限性（<!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref--> (1)〜(4)、なお[`[GV]`](../references/bibliography.md#bib-gv) Definition 3.4, Proposition 2.3, Lemma 2.4は定式化の照合のみ）をすべて本書で証明し、代数的保型形式の舞台を築いた。

第VIII部の<!--ch:cm-theta-behrend..gram-upper-bound-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->では、<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->の不活性素数による原点微分の付値下界に対し、<!--ch:behrend-iwasawa-tower-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->では1946年の**フェリックス・ベーレント**（Felix A. Behrend）の球面構成[`[Beh1946]`](../references/bibliography.md#bib-beh1946)から疎集合$T$を組み立てた。ここでは衝突を完全に避けるのではなく、<!--ref:behrend-iwasawa-tower#lem-68-2|同章 補題 {n}.2-->[同章 補題 68.2](./ch68-behrend-sphere-and-iwasawa-tower.md#lem-68-2)<!--/ref-->で示した通り、上限$L$以下の不活性素数$p$と正奇数$1 \le e < \ell_0/2$を固定したとき、$-p^e\tau \in T$となる$\tau \in T$の個数を全体の高々半数に抑える。続いて<!--ch:theta-kernels-seesaw..seesaw-theta-chains-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->では**スティーヴン・クドラ**（Stephen S. Kudla）のシーソー双対[`[Kud84]`](../references/bibliography.md#bib-kud84)に基づく[`[Ser26]`](../references/bibliography.md#bib-ser26)の保型シーソー恒等式へ定数$c_{\mathrm{ss}}$を吸収させた。

その上で、<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->の<!--ref:theta-lifts#thm-73-2|定理 {n}.2-->[定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->（定理B）が像の和の次元下界と任意の有限生成系からの独立列抽出を与え、<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->がそれを[`[Ser26]`](../references/bibliography.md#bib-ser26)の短い整形式生成系（定理A）へ適用して短い独立列を取り直し、グラム行列式の解析的上界（<!--ref:gram-upper-bound#thm-75-3|同章 定理 {n}.3-->[同章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->）を得た。

続く<!--ch:doubling-rallis..grh-rh-completion-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->では、<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->がテータリフトの単射性研究[`[Ral84]`](../references/bibliography.md#bib-ral84)とは区別される**スティーヴン・ラリス**（Stephen Rallis）らの二重化内積公式[`[Ral87]`](../references/bibliography.md#bib-ral87)・[`[PSR87]`](../references/bibliography.md#bib-psr87)に連なる[`[Ser26]`](../references/bibliography.md#bib-ser26)の行列式比公式から部分ヘッケ$L$値比を抽出した。さらに<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->の基底補充・高さ評価・数体の積公式（背景に[`[AW45]`](../references/bibliography.md#bib-aw45)）による定理C（<!--ref:arithmetic-lower-bound#thm-79-3|同章 定理 {n}.3-->[同章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->）を経て、<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で主要不等式$(\star)$・二尺度分解・実数補間を結び、ディリクレGRHと$\zeta(s)$のRHへ到達した。

これで全9部構成のうち第VIII部までの数学的本編を終えた。続く**第IX部「形式検証とリーマン予想のその先」**（<!--ch:lean-verification..epilogue-->[第84章](./ch84-lean-formal-verification.md)〜[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）では、Lean 4の命題定義・仮定・量化範囲を監査する技法（<!--ch:lean-verification..final-theorems-statement-comparison-->[第84章](./ch84-lean-formal-verification.md)〜[第85章](./ch85-final-theorems-and-statement-comparison.md)<!--/ch-->）、信頼計算基盤と独立チェッカーおよび公開検証の6段階の区別（<!--ch:verification-stages-->[第86章](./ch86-verification-stages.md)<!--/ch-->）、ディリクレGRHとRHから開ける固定法算術級数・2次体デデキントゼータ・短区間評価（<!--ch:unconditional-consequences..abelian-dedekind-short-intervals-->[第87章](./ch87-consequences-for-primes.md)〜[第88章](./ch88-abelian-fields-and-short-interval-primes.md)<!--/ch-->）、導手に一様な最小平方非剰余・素数判定証人評価（<!--ch:least-nonresidue-primality-->[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->）、ならびに一般の保型$L$関数GRHや篩の偶奇障壁など残る未解決問題の仕分け（<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）へと進む。

---

<a id="sec-83-4"></a>
## §83.4 演習問題

---

<a id="col-83-01"></a>
::: info 章末余白コラム：58個の推論を遡る——先行研究の再結合と人間による解読
#### 1. 五つの結論から遡った58個の推論

2026年11月20日にアルポゲらが原版のLean 4形式証明[`[Alp26]`](../references/bibliography.md#bib-alp26)を公開した直後、その巨大な証明ツリーの中で「本当に新しい考え方はどこにあり、過去のどの数学技法がどう組み合わされているのか」を読み解く試みが始まった。**レオニダス・アスキアナキス**（Leonidas Askianakis）の2026年12月1日公開論文[`[Ask26]`](../references/bibliography.md#bib-ask26)（§§1–4およびTable 1）はその代表的な分析の一つである。

アスキアナキスは11月20日の原版リポジトリ（$17{,}374{,}215$物理行、physical lines）を調べ、原版が証明する$5$つの最終宣言から依存関係を逆向きに辿ることで、証明の骨格を担う**$58$個の推論**を選び出して分類した（同論文Table 1）。まず第$1$の軸である先行文献との比較では、選ばれた$58$個の推論の**すべて**においてその構成要素が既存の文献に現れており、さらにそのうち**$48$個**については同様の目的のために推論全体を行う例が先行研究に見つかると報告されている。

ここで2つの注意が必要である。第$1$に、この$58$個は$5$つの結論から逆算して選び出された主要な推論の集合であって、原版全体からの無作為抽出や全体割合の統計的推定ではない。第$2$に、これは数学的構造の先行例との対比であり、実際に著者がどの文献を読んで着想を得たかという歴史的影響を断定するものではない。

#### 2. 局所導出の分類と「未解決」「誤り」の違い

同論文Table 1では、これとは別の軸として「提示された入力（定理の仮定や周辺の補題）から、その推論を人間向けに局所的に導出・再構成できるか」という解読状況も分類している。その結果は、**局所導出済みが$52$個、未解決（同論文の調査報告時点で人間向けの局所導出が未完了であったもの）が$5$個、適用範囲の訂正を要するものが$1$個**（計$58$個）であった。

この数値を読む際には、表現を取り違えないことが大切である。「$58$個の推論で形式証明のすべてが証明された」わけではないのはもちろん、この「未解決$5$・範囲訂正$1$」は調査報告時点における人間による局所的な数学的再構成の進行状況を示す区分であって、**「Leanの形式証明に$5$つの論理的誤りが見つかった」という意味とはまったく異なる**。計算機による形式検証（カーネルや独立チェッカーによる型検査の通過）と、人間が一つひとつの論証の必然性を理解して書き直す作業とは別の段階に属しており、両者の区別は続く<!--ch:verification-stages-->[第86章](./ch86-verification-stages.md)<!--/ch-->で公開検証の6段階として詳しく整理する。

それにしても、なぜ先行研究に現れていた部品を並べただけでは届かなかった問題が、この組合せによって動き出したのか。象徴的な例が<!--ch:behrend-iwasawa-tower-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->で見た1946年のベーレントの球面構成[`[Beh1946]`](../references/bibliography.md#bib-beh1946)の利用である。

球面の狭義凸性で線形関係を避ける技法自体は80年前から知られていたが、アスキアナキスが分析した$58$個の推論はあくまで原版[`[Alp26]`](../references/bibliography.md#bib-alp26)における最終$5$宣言への依存経路から抜き出されたものであり、サーナウの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)における定理A・B・Cの直接の経路を指すものではない。

他方で、本書の<!--ch:behrend-iwasawa-tower-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->〜<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->で追った短縮版では、まず<!--ch:behrend-iwasawa-tower..admissible-data-scales-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->で衝突座標を制御した上で、二次モーメントによる定理B（<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->）で独立な列を取り出し、短い像と同時整化指数の上界を与える定理A（<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->・<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->）を使ってグラム行列式を上側から抑える。続いて定理C（<!--ch:doubling-rallis..chain-determinant-hecke-ratios-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->・<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->）では、行列式の積公式・ヘッケ$L$値比・高さ評価によって同じ列を下から評価する。個々の部品に先行例があっても、短縮版において**相反する上下二つの評価でまったく同じ一組の補助データを両立させる**設計にこそ、人間による解読がなお挑み続けている難しさが凝縮されている。
:::
