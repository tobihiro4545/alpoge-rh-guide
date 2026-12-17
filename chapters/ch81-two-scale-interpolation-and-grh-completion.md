# 第<!--chnum:grh-rh-completion-->81<!--/chnum-->章 二尺度補間からディリクレGRHとリーマン予想へ——片側帰着の完結

<a id="sec-81-1"></a>
## §81.1 無条件の対数冪評価と実数への補間

::: prereq
### 二次ひねり残差$R_q(u)$の定義 | <!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->
$u \ge 1$における残差$R_q(u)$と重み$\lambda_q(\nu)$の定義。

### 許容データの尺度条件と存在 | <!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#thm-69-1|定理 {n}.1-->[定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->
自然数$x$に対する許容データの存在と、$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor$および$m \ge \sqrt{x},\ \log b \le 2x^\varepsilon$の条件。

### 単一残差$R_{q_0}(x)$の二尺度上界 | <!--ref:main-inequality#thm-80-2|第{n}章 §{n}.4 定理 {n}.2-->[第80章 §80.4 定理 80.2](./ch80-main-inequality-and-completion.md#thm-80-2)<!--/ref-->
閾値$X_0'$以上の自然数$x \ge X_0'$に対する上界$R_{q_0}(x) \le \frac{\varphi(q_0)(\log b)^6}{m} + \lvert R_{q_0}(x_1)\rvert + (\log b)\lvert R_1(x_1)\rvert$。
:::

ここで循環論法を避けるための境界線を引いておく必要がある。最終目標は$R_{q_0}(u)$の冪型の片側上界$u^{\beta - 1}$（$\beta < 1$）からGRHを導くことであるから、補助尺度の誤差項$\lvert R_{q_0}(x_1)\rvert$や$\lvert R_1(x_1)\rvert$を抑える際にGRHや任意の冪減衰を仮定してはならない。

使えるのは、GRHを仮定しない無条件の評価だけである。サーナウの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説[`[Rub26]`](../references/bibliography.md#bib-rub26)）では、一般の奇素数$d$（指標$\left(\frac{n}{d}\right)$を用いる）、$\gcd(q, d) = 1$なる固定法$q \in \mathbb{N}$、および任意の自然数$B \in \mathbb{N}$に対し、$q, d, B$に依存する閾値以上のすべての実数$u$で

$$
\lvert R_q(u)\rvert \le \frac{1}{(\log u)^B}
$$

が成り立つことを宣言`New.eventually_abs_primeRemainder_le`として証明している。これはディリクレ$L$関数に対する無条件の定量的な無零点領域と対数微分の上界を用い、ラプラス変換へのタウバー型定理から導かれる評価であり、$\zeta(s)$単体を扱った<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->の直接の帰結ではない。本書ではこの無条件の対数任意冪評価を、<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->の設定に合わせて素数$d \equiv 7 \pmod 8$に限定し、証明せずに用いる。

### なぜ対数の任意冪だけで$x^{-2}$が得られるのか

対数の任意冪$(\log u)^{-B}$は、$u$そのものの冪に比べれば遥かに弱い減衰にすぎない（<!--ex:grh-rh-completion#exr-81-1|問題 {n}.1-->[問題 81.1](../exercises/ex81.md#exr-81-1)<!--/ex--> (1)で確かめる通り、この対数評価を使う限りいかなる多項式尺度$u = x^A$を選んでも$x^{-1/2 + 6\varepsilon}$には届かない）。ところが第2尺度$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor$であれば、対数$\log x_1$が$x$の正の冪$x^{\varepsilon/12}$以上になるため、$B \ge 24/\varepsilon$という十分大きな自然数$B$を1つ選ぶだけで$x^{-2}$という十分な冪減衰が手に入る。この計算を命題として確立しよう（[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.eventually_primeRemainder_natCast_le`に対応する）。

<a id="prop-81-1"></a>
> **命題 81.1（十分大きな自然数$x$における残差$R_{q_0}(x)$の冪上界）**
> $18480 \mid q_0$なる正整数$q_0$、素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$、および$0 < \varepsilon < \frac{1}{100}$を固定する。このとき、$(q_0, d, \varepsilon)$に依存する閾値$X_1 = X_1(q_0, d, \varepsilon) \in \mathbb{N}$が存在して、すべての自然数$x \ge X_1$に対して
>
> $$
> R_{q_0}(x) \le \bigl(64\varphi(q_0) + 3\bigr)x^{-1/2 + 6\varepsilon}
> \tag{81.1}
> $$
>
> が成り立つ。

**証明.**
まず床関数を含む$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor$の下界を確認する。$x \ge 2^{12/\varepsilon}$のとき$x^{\varepsilon/12} \ge 2$であるから、$x^{\varepsilon/6} = (x^{\varepsilon/12})^2 \ge 2x^{\varepsilon/12} \ge 4 > 2\log 2$が成り立ち、$\exp(x^{\varepsilon/6}) \ge e^4 > 2$および$\frac{1}{2}x^{\varepsilon/6} \ge x^{\varepsilon/12}$を得る。任意の実数$t \ge 2$に対し$\lfloor t\rfloor > t - 1 \ge \frac{t}{2}$であるから、$x \ge 2^{12/\varepsilon}$では

$$
\begin{aligned}
x_1 = \bigl\lfloor\exp(x^{\varepsilon/6})\bigr\rfloor
&\ge \frac{1}{2}\exp(x^{\varepsilon/6}) \\
&= \exp(x^{\varepsilon/6} - \log 2) \\
&\ge \exp\!\left(\frac{1}{2}x^{\varepsilon/6}\right) \ge \exp(x^{\varepsilon/12})
\end{aligned}
$$

が成り立つ。両辺の自然対数をとれば$\log x_1 \ge x^{\varepsilon/12} \ge 2$を得る。

ここで自然数$B := \lceil 24/\varepsilon\rceil \in \mathbb{N}$とおく（$B \ge 24/\varepsilon > 0$）。固定した$q_0, d$（$d \equiv 7 \pmod 8$かつ$\gcd(q_0, d) = \gcd(1, d) = 1$）とこの$B$に対して`New.eventually_abs_primeRemainder_le`を$q = q_0$および$q = 1$へ適用すると、閾値$U_0 = U_0(q_0, d, \varepsilon) \ge 2$が存在して、$u \ge U_0$を満たすすべての実数$u$で$\lvert R_{q_0}(u)\rvert \le (\log u)^{-B}$および$\lvert R_1(u)\rvert \le (\log u)^{-B}$が成り立つ。

そこで$X_1 \in \mathbb{N}$を、<!--ref:main-inequality#thm-80-2|第{n}章 定理 {n}.2-->[第80章 定理 80.2](./ch80-main-inequality-and-completion.md#thm-80-2)<!--/ref-->の閾値$X_0'$以上、$2^{12/\varepsilon}$以上、かつ$x \ge X_1 \implies x_1 \ge U_0$を満たすように選ぶ（$x_1 \ge \exp(x^{\varepsilon/12}) \to \infty$ゆえ有限の閾値で実現する）。すると$x \ge X_1$なるすべての自然数$x$に対して、

$$
\begin{aligned}
\lvert R_{q_0}(x_1)\rvert &\le (\log x_1)^{-B} \le (x^{\varepsilon/12})^{-24/\varepsilon} = x^{-2}, \\
\lvert R_1(x_1)\rvert &\le (\log x_1)^{-B} \le x^{-2}
\end{aligned}
$$

が成り立つ。

他方、許容データの尺度条件$m \ge \sqrt{x} = x^{1/2}$および$\log b \le 2x^\varepsilon$を式`(80.3)`に代入し、$x \ge 1$より$x^{-2} \le x^{-1/2 + 6\varepsilon}$かつ$x^{\varepsilon - 2} \le x^{-1/2 + 6\varepsilon}$であることに注意すると、すべての自然数$x \ge X_1$に対し

$$
\begin{aligned}
R_{q_0}(x)
&\le \frac{\varphi(q_0)(2x^\varepsilon)^6}{x^{1/2}} + x^{-2} + (2x^\varepsilon)x^{-2} \\
&= 64\varphi(q_0)x^{-1/2 + 6\varepsilon} + x^{-2} + 2x^{\varepsilon - 2} \\
&\le \bigl(64\varphi(q_0) + 3\bigr)x^{-1/2 + 6\varepsilon}
\end{aligned}
$$

が得られ、式`(81.1)`が証明された。$\blacksquare$

### 離散点から実数点への直接補間

<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の帰着定理（<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->）は十分大きな**すべての実数$u \ge X_d$**について$R_{q_0}(u) \le u^{\beta - 1}$を要求する一方、命題 81.1 が与えたのは自然数$x \in \mathbb{N}$上の評価である。許容データ（<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->）は自然数$x$に対して組まれているため、離散の構成へ実数を直接代入しない<!--mn:mn-81-1-->ことが重要になる。

::: margin mn-81-1 | 離散パラメータと連続変数の分離 | 離散の構成へ実数を直接代入しない
テータリフト鎖の許容データでは$a = xb$や合同類・素数選択が整数変数に依拠しています。そのため実数$u$をそのまま許容データへ入れることはせず、まず整数$x = \lfloor u\rfloor$で命題 81.1 を適用したうえで、$u$と$x$の差を$R_{q_0}$の定義式から直接補間します。
:::

実数$u \ge 2$に対し$x := \lfloor u\rfloor$とおくと、たとえば$u = 4.5$では$x = 4$となり、$4 < \nu \le 4.5$を満たす整数$\nu$は存在しない。この仕組みを初等的な補間不等式として確かめよう。

<a id="lem-81-1"></a>
> **補題 81.1（自然数点から実数点への直接補間評価）**
> 素数$d \equiv 7 \pmod 8$と$\gcd(q_0, d) = 1$なる正整数$q_0 \in \mathbb{N}$をとる。任意の実数$u \ge 2$に対して$x := \lfloor u\rfloor \in \mathbb{N}$とおくと、$x \ge 2$および$x \ge \frac{u}{2}$が成り立ち、さらに
>
> $$
> \begin{aligned}
> R_{q_0}(u) - R_{q_0}(x)
> &= \left(\frac{1}{x} - \frac{1}{u}\right)\sum_{1 \le \nu \le x} \lambda_{q_0}(\nu) - \frac{\log(u/x)}{\varphi(q_0)} \\
> &\le \frac{2\log x}{x}
> \end{aligned}
> $$
>
> が成り立つ。

**証明.**
$u \ge 2$より$x = \lfloor u\rfloor \ge 2$であり、$u < x + 1 \le 2x$より$x \ge \frac{u}{2}$を得る。整数$\nu \in \mathbb{N}$については$\nu \le u \iff \nu \le \lfloor u\rfloor = x$が成り立つため、$R_{q_0}(u)$の和と$R_{q_0}(x)$の和はまったく同じ添字集合$\{1, \dots, x\}$を走る。

したがって定義式を辺々引くと定数$c_{q_0}$が消え、

$$
R_{q_0}(u) - R_{q_0}(x) = \left(\frac{1}{x} - \frac{1}{u}\right)\sum_{1 \le \nu \le x} \lambda_{q_0}(\nu) - \frac{\log(u/x)}{\varphi(q_0)}
$$

となる。ここで$u \ge x$ゆえ$\log(u/x) \ge 0$、すなわち$-\frac{\log(u/x)}{\varphi(q_0)} \le 0$であり、また$0 \le u - x < 1$と$u \ge x$から

$$
0 \le \frac{1}{x} - \frac{1}{u} = \frac{u - x}{xu} \le \frac{1}{x^2}
$$

が成り立つ。さらに各$1 \le \nu \le x$で$\Lambda(\nu) \le \log\nu \le \log x$、$0 \le 1 - \chi_{-d}(\nu) \le 2$、$\mathbf{1}_{\nu \equiv 1 \pmod{q_0}} \le 1$ゆえ$\lambda_{q_0}(\nu) \le 2\log x$となり、総和は$0 \le \sum_{1 \le \nu \le x} \lambda_{q_0}(\nu) \le 2x\log x$で抑えられる。以上を合わせると、

$$
R_{q_0}(u) - R_{q_0}(x) \le \frac{1}{x^2}(2x\log x) = \frac{2\log x}{x}
$$

が得られ、補題が証明された。$\blacksquare$

### 定数$1$を伴う実数上の片側上界

命題 81.1 と補題 81.1 を合わせ、さらに十分大きな$u$の余力で前置定数を$1$に吸収すれば、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の帰着定理が要求する実数$u$上の片側上界が得られる（[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.eventually_primeRemainder_le_rpow`に対応する）。

<a id="thm-81-1"></a>
> **定理 81.1（十分大きなすべての実数$u$における残差$R_{q_0}(u)$の片側上界）**
> $18480 \mid q_0$なる正整数$q_0 \in \mathbb{N}$、$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$を満たす素数$d \in \mathcal{P}$、および実数$\beta \in (\frac{1}{2}, 1)$を任意に固定する。このとき、`New.eventually_abs_primeRemainder_le`と<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->・定理B・定理A・定理Cを用いると、$(q_0, d, \beta)$に依存する閾値$X_d = X_d(q_0, d, \beta) \ge 1$が存在して、すべての実数$u \ge X_d$に対して
>
> $$
> R_{q_0}(u) \le u^{\beta - 1}
> \tag{81.2}
> $$
>
> が成り立つ。

**証明.**
$\beta \in (\frac{1}{2}, 1)$より$\beta - \frac{1}{2} > 0$である。そこで正の実数$\varepsilon$を

$$
\varepsilon := \frac{1}{2}\min\!\left(\frac{1}{100},\ \frac{\beta - \frac{1}{2}}{6}\right)
$$

と選んで固定すると、$0 < \varepsilon < \frac{1}{100}$かつ$6\varepsilon < \beta - \frac{1}{2}$が成り立つ。指数$t := -\frac{1}{2} + 6\varepsilon$とおけば、

$$
-1 < -\frac{1}{2} < t < \beta - 1 < 0
$$

である（とくに$t \in (-1, 0)$かつ$\beta - 1 - t > 0$）。

この$(q_0, d, \varepsilon)$に対して命題 81.1 を適用し、閾値$X_1 = X_1(q_0, d, \varepsilon) \in \mathbb{N}$（必要なら$\max(X_1, 2)$に置き換えて$X_1 \ge 2$とする）をとる。実数$u \ge X_1$を任意にとり、$x := \lfloor u\rfloor \in \mathbb{N}$とおくと$x \ge X_1 \ge 2$かつ$x \ge \frac{u}{2}$が成り立つ。$t < 0$かつ$-t < 1$より

$$
x^t \le \left(\frac{u}{2}\right)^t = 2^{-t} u^t \le 2 u^t
$$

であり、また$u \ge x$より$\log x \le \log u$、$x \ge \frac{u}{2}$より$\frac{1}{x} \le \frac{2}{u}$である。

したがって命題 81.1 の式`(81.1)`と補題 81.1 を組み合わせると、すべての実数$u \ge X_1$に対して

$$
\begin{aligned}
R_{q_0}(u)
&= R_{q_0}(x) + \bigl(R_{q_0}(u) - R_{q_0}(x)\bigr) \\
&\le \bigl(64\varphi(q_0) + 3\bigr)x^t + \frac{2\log x}{x} \\
&\le \bigl(128\varphi(q_0) + 6\bigr)u^t + \frac{4\log u}{u}
\end{aligned}
$$

が成り立つ。

ここで$t > -1$ゆえ$\delta_1 := t + 1 > 0$とおく。任意の$u \ge 1$に対し$v := u^{\delta_1} \ge 1$へ基本不等式$\log v \le v$を適用すると、$\log u \le \frac{1}{\delta_1} u^{\delta_1} = \frac{1}{t + 1} u^{t + 1}$、したがって

$$
\frac{4\log u}{u} \le \frac{4}{t + 1} u^t
$$

が成り立つ。そこで定数$K := 128\varphi(q_0) + 6 + \frac{4}{t + 1} > 0$および$\delta_0 := \beta - 1 - t > 0$とおけば、すべての$u \ge X_1$で

$$
R_{q_0}(u) \le K u^t = K u^{-\delta_0} u^{\beta - 1}
$$

と抑えられる。最後に$X_d := \max(X_1,\ K^{1/\delta_0}) \ge 1$と定めれば、すべての実数$u \ge X_d$に対して$K u^{-\delta_0} \le 1$となり、式`(81.2)`が証明された。$\blacksquare$

閾値$X_d$が$q_0, d, \beta$のすべてに依存し得ることは、次節（<!--ref:grh-rh-completion#sec-81-2|§{n}.2-->[§81.2](#sec-81-2)<!--/ref-->）で適用する<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の帰着定理（<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->および<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->）の仮定と完全に一致している。

---

<a id="sec-81-2"></a>
## §81.2 補助法$18480$の素数選択と片側帰着の仕組み

::: prereq
### リーマンゼータ関数の非自明零点とリーマン予想 | <!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->
$\zeta(s)$の非自明零点がすべて$\operatorname{Re}(\rho) = \frac{1}{2}$を満たすというリーマン予想の定式化。

### ランダウの正値性定理と算術級数定理 | <!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->・<!--ref:primes-in-progressions#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref-->
非負尾部積分の収束軸上の実点特異性と、既約剰余類に属する素数の無限性。

### ディリクレ$L$関数の零点配置とGRHの同値条件 | <!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->・<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->・<!--ref:dirichlet-grh#thm-50-1|定理 {n}.1-->[定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->
誘導元の原始指標との零点関係、関数等式と共役対称性、および全$\beta \in (\frac{1}{2}, 1)$の$\operatorname{Re}(s) > \beta$無零点性との同値。

### メリン表示・同時非消滅と片側帰着 | <!--ref:quadratic-twist-reduction#lem-51-1|第{n}章 補題 {n}.1-->[第51章 補題 51.1](./ch51-quadratic-twist-one-sided-reduction.md#lem-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](./ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#thm-51-1|定理 {n}.1-->[定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->・<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->
$L^*$の正則化、$I_{q_0}(s)$の$s = 1$での除去可能性と留数公式、良い素数$d$を選ぶ同時非消滅定理、および$q_0 = 18480 q'$への帰着。

### 補助法$18480 \mid q_0$の分解条件と実数上の片側上界 | <!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->・<!--ref:behrend-iwasawa-tower#lem-68-3|第{n}章 補題 {n}.3-->[第68章 補題 68.3](./ch68-behrend-sphere-and-iwasawa-tower.md#lem-68-3)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-1|§{n}.1 定理 {n}.1-->[§81.1 定理 81.1](#thm-81-1)<!--/ref-->
$18480 \mid q_0$のもとでの素数分解と$2$-進条件、および各素数$d \equiv d_0 \pmod{q_0}$ごとの$R_{q_0}(u) \le u^{\beta - 1}$。
:::

いよいよ第V部（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）で準備した帰着機構と、前節の<!--ref:grh-rh-completion#thm-81-1|定理 {n}.1-->[定理 81.1](#thm-81-1)<!--/ref-->を接続する地点へ到達した。本節では、ここで3つの問い——「なぜ$1$個の素数$d$では足りないのか」「なぜ片側だけでよいのか」「なぜ法$18480$が関わるのか」——に答えを与えたうえで、ディリクレGRHとリーマン予想への帰着を完結させる。

### なぜ基準類$d_0 = q_0/2 - 1$に属する「すべての素数$d$」が必要なのか

任意の対象法$q' \in \mathbb{N}$に対し、<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->では

$$
\begin{aligned}
q_0 &:= 18480 q', \\
d_0 &:= \frac{q_0}{2} - 1 = 9240 q' - 1
\end{aligned}
$$

とおく。$18480 = 16 \times 1155 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$であるから$18480 \mid q_0$（とくに$8 \mid q_0$）が成り立ち、$d_0 \equiv 7 \pmod 8$かつ$q_0 - 2d_0 = 2$ゆえ$\gcd(d_0, q_0) = 1$である。

ここで$d_0$自身は素数とは限らない。たとえば$q' = 2$では$q_0 = 36960$・$d_0 = 18479 = 17 \times 1087$と合成数になるが、$\gcd(d_0, q_0) = 1$と算術級数定理（<!--ref:primes-in-progressions#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref-->）により剰余類$d \equiv d_0 \pmod{q_0}$には無数の素数が含まれる（$q' = 2$なら$18479 + 36960 = 55439$が素数である）。

さらに$q' = 1$のように$d_0 = 9239$自身が素数であっても、この帰着の論法ではあらかじめ$1$個の素数$d$を固定した評価だけでは足りない。その理由は<!--ref:quadratic-twist-reduction#thm-51-1|第{n}章 定理 {n}.1-->[第51章 定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->の量化の順序にある。

任意の実数$\beta \in (\frac{1}{2}, 1)$と、$\operatorname{Re}(\rho) > \beta$かつ$\rho \ne 1$を満たす零点候補$\rho$が与えられたとき、同定理は高さ$H_0 := \lvert\operatorname{Im}(\rho)\rvert \ge 0$を先に見てから良い素数$d \equiv d_0 \pmod{q_0}$を1つ選び、領域$\{\operatorname{Re}(s) \ge \beta,\ \lvert\operatorname{Im}(s)\rvert \le H_0\}$内の**すべての点$s$**と**すべての指標$\psi \bmod q_0$**に対して同時に$L(s, \psi\chi_{-d}) \ne 0$、すなわち$N_{\mathrm{tw}}(s) = 0$を保証する。$1$つ固定した$d$だけではあらゆる高さ$H_0$にわたる同時非消滅が保証されないため、<!--ref:grh-rh-completion#thm-81-1|定理 {n}.1-->[定理 81.1](#thm-81-1)<!--/ref-->を「$d \equiv d_0 \pmod{q_0}$を満たす各素数$d$ごとに閾値$X_d$（$d$に依存してよい）をもつ」形で証明しておく必要があったのである。

### 片側評価・法$18480$・主指標と$\zeta(s)$の仕組み

残る問いにもこれまでの証明に沿って答えよう。

第1に、**なぜ上からの片側評価$R_{q_0}(u) \le u^{\beta - 1}$だけで十分なのか**。<!--ref:quadratic-twist-reduction#thm-51-2|第{n}章 定理 {n}.2-->[第51章 定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->の核心を辿ると、$A(u) := u\bigl(u^{\beta - 1} - R_{q_0}(u)\bigr)$（$u \ge 1$；$u \ge X_d$で$A(u) \ge 0$）に対し、まず$\operatorname{Re}(s) > 1$において$[1, \infty)$全体のメリン変換を

$$
M_A(s) := \int_1^\infty A(u)u^{-s - 1}\,du = \frac{1}{s - \beta} - I_{q_0}(s)
$$

と表す。積分を有限区間$[1, X_d]$と尾部$[X_d, \infty)$に分ければ、有限区間分は$\mathbb{C}$上の整関数であり、非負尾部の収束軸は$\sigma_c \le 1$を満たし、右辺の有理型接続は収束領域$\operatorname{Re}(s) > \sigma_c$で積分に一致する。

もし$\sigma_c > \beta$であったと仮定すると、<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->により実点$s = \sigma_c$で$I_{q_0}(s)$が極をもたねばならない。ここで<!--ref:quadratic-twist-reduction#prop-51-1|第{n}章 命題 {n}.1-->[第51章 命題 51.1](./ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref--> (3)の$H(1) = c_{q_0}$により$s = 1$は$I_{q_0}(s)$の除去可能特異点であるため（<!--ref:quadratic-twist-reduction#lem-51-1|同章 補題 {n}.1-->[同章 補題 51.1](./ch51-quadratic-twist-one-sided-reduction.md#lem-51-1)<!--/ref--> (2)は各$L^*$の正則化を担う）、$\beta < \sigma_c < 1$となる。

さらに$s = \sigma_c$は$\operatorname{Im}(\sigma_c) = 0 \le H_0$より$N_{\mathrm{tw}}(\sigma_c) = 0$かつ極ゆえ$N_{\mathrm{un}}(\sigma_c) \ge 1$であるから、<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](./ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref--> (3)の留数公式により

$$
\operatorname{Res}_{s = \sigma_c} I_{q_0}(s) = \frac{N_{\mathrm{un}}(\sigma_c) - N_{\mathrm{tw}}(\sigma_c)}{\varphi(q_0)\,\sigma_c(1 - \sigma_c)} > 0
$$

となる。すると右辺$\frac{1}{s - \beta} - I_{q_0}(s)$の$s = \sigma_c$での留数は負になり、$\sigma \to \sigma_c+$で$M_A(\sigma) \to -\infty$へ発散する。一方で非負尾部$A(u) \ge 0$（$u \ge X_d$）の積分はそのような$-\infty$発散を許さないため矛盾が生じる（逆向きの下界$R_{q_0}(u) \ge -u^{\beta - 1}$で矛盾が起きない理由は<!--ex:grh-rh-completion#exr-81-2|問題 {n}.2-->[問題 81.2](../exercises/ex81.md#exr-81-2)<!--/ex--> (2)で確かめる）。

したがって$\sigma_c \le \beta$が従い、$\operatorname{Re}(s) > \beta$では$M_A(s)$、ゆえに$I_{q_0}(s)$は正則である。選んだ高さ$H_0$内の零点候補$\rho$（$\operatorname{Re}(\rho) > \beta,\ \rho \ne 1$）では$N_{\mathrm{tw}}(\rho) = 0$であるから、留数公式は$N_{\mathrm{un}}(\rho) = 0$を強制し、すべての$\psi \bmod q_0$で$L(\rho, \psi) \ne 0$が導かれる。

第2に、**なぜ$\zeta(s)$を調べるのにも補助法$18480 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$が関わるのか**。<!--ch:behrend-iwasawa-tower-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->〜<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->で構成した許容データと連鎖テータリフトは、$18480 \mid q_0$と$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$によって多くの局所・合同条件を一括して満たすよう組まれている。

たとえば$v := \nu_2(q_0) \ge 4$（$16 \mid q_0$）のもとでは、<!--ref:behrend-iwasawa-tower#lem-68-3|第{n}章 補題 {n}.3-->[第68章 補題 68.3](./ch68-behrend-sphere-and-iwasawa-tower.md#lem-68-3)<!--/ref--> (1)において$g = 1 + 3\ell_0 q_0$が$\nu_2(g - 1) = v \ge 2$を満たし、$g \bmod 2^{s+v}$および$g \bmod q_1$の乗法位数がちょうど$2^s$に定まる。これとは別に、<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (2)では$16 \mid q_0$から$\frac{q_0}{2}$が$8$の倍数となって$d \equiv 7 \pmod 8$が従い、素数$2$が$K = \mathbb{Q}(\sqrt{-d})$で分解する。さらに$q_0$の各奇素因数$p$も$p \mid \frac{q_0}{2}$より$-d \equiv 1 \pmod p$を満たして$K$で分解するため、$p \mid q_0$なる全素数の分解が<!--ref:main-inequality#lem-80-2|第{n}章 補題 {n}.2-->[第80章 補題 80.2](./ch80-main-inequality-and-completion.md#lem-80-2)<!--/ref--> (2)の非単元消滅を支える（[`[Ser26]`](../references/bibliography.md#bib-ser26)の鎖構成でこれらを一括して満たす補助倍数として$18480$を用いている）。

任意の法$q' \in \mathbb{N}$は$q_0 = 18480 q'$を割り切るから、$\chi \bmod q'$を法$q_0$の指標$\psi(n) = \chi_{0, q_0}(n)\chi(n)$へ誘導すると、両者は同じ導手$f$と原始指標$\chi^*$を共有する。誘導で掛かる有限オイラー因子

$$
\prod_{\substack{p \in \mathcal{P} \\ p \mid q_0,\ p \nmid f}} \bigl(1 - \chi^*(p)p^{-s}\bigr)
$$

の零点はすべて$\lvert p^{-s}\rvert = 1$すなわち虚軸$\operatorname{Re}(s) = 0$上にあるため、$\operatorname{Re}(s) > 0\ (s \ne 1)$の零点を隠さない（<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (3)）。

第3に、**$q' = 1$における主指標$L(s, \chi_{0, 18480})$と$\zeta(s)$の関係**を確認しよう。$q' = 1$では本来の対象は$L(s, \chi_{0, 1}) = \zeta(s)$であるが、補助法$q_0 = 18480$（基準類$d_0 = 9239$）のもとで直接零点が排除されるのは、有限個の素数因子を除いた主指標<!--mn:mn-81-2-->の$L$関数である。

::: margin mn-81-2 | 補助法の主指標とゼータ関数の違い | 有限個の素数因子を除いた主指標
法$18480$の主指標$\chi_{0, 18480}$は$2, 3, 5, 7, 11$のいずれかで割り切れる整数で$0$になるため、$L(s, \chi_{0, 18480})$は$\zeta(s)$に$5$つの有限オイラー因子$(1 - p^{-s})$を掛けた関数になります。$s = 1$の極の留数は$1$から$\frac{16}{77}$へ変わりますが、$0 < \operatorname{Re}(s) < 1$内の零点集合は$\zeta(s)$と完全に一致します。
:::

具体的には、

$$
L(s, \chi_{0, 18480}) = \zeta(s)\prod_{p \in \{2, 3, 5, 7, 11\}} (1 - p^{-s})
$$

であり、$s = 1$では$\zeta(s)$の単純極（留数$1$）も$L(s, \chi_{0, 18480})$の単純極（留数$\frac{\varphi(18480)}{18480} = \frac{16}{77}$）も零点ではない。他方で$s = 0$や虚軸$\operatorname{Re}(s) = 0$上に生じる追加零点はすべて臨界帯$0 < \operatorname{Re}(s) < 1$の外側にあるため（<!--ex:grh-rh-completion#exr-81-2|問題 {n}.2-->[問題 81.2](../exercises/ex81.md#exr-81-2)<!--/ex--> (1)）、$\operatorname{Re}(s) > \beta$における$L(s, \chi_{0, 18480})$の無零点性はそのまま$\zeta(s)$の無零点性を与える。

第4に、**$\operatorname{Re}(s) > \frac{1}{2}$の無零点性から非自明零点について臨界線$\operatorname{Re}(\rho) = \frac{1}{2}$が従う理由**である。すべての$\beta \in (\frac{1}{2}, 1)$で$\operatorname{Re}(s) > \beta\ (s \ne 1)$に零点がなければ$\operatorname{Re}(s) > \frac{1}{2}\ (s \ne 1)$に零点はない。さらに**非自明零点**$\rho$（$0 < \operatorname{Re}(\rho) < 1$；自明な零点や虚軸上の追加零点は$\operatorname{Re}(s) \le 0$に属する）に限れば、原始指標$\chi^* \bmod f$の関数等式と複素共役対称性（<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (3)・<!--ref:dirichlet-grh#thm-50-1|定理 {n}.1-->[定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->）によって$\rho$と$1 - \overline{\rho}$がともに同じ$L(s, \chi^*)$の非自明零点になるため、$0 < \operatorname{Re}(\rho) < \frac{1}{2}$も排除されて$\operatorname{Re}(\rho) = \frac{1}{2}$のみが残る。

---

<a id="sec-81-3"></a>
## §81.3 ディリクレ$L$関数のGRHとリーマン予想の帰着完結

以上で<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の帰着の仮定がすべて揃った。本書が[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説[`[Rub26]`](../references/bibliography.md#bib-rub26)）から証明を省いて用いた諸定理と、それらを基に本書で証明した三定理の結合・二尺度分解・実数補間・ランダウ型片側帰着の境界を明確に区別した形で、最終定理を述べよう。

<a id="thm-81-2"></a>
> **定理 81.2（ディリクレ$L$関数の一般化リーマン予想とリーマン予想への帰着の完結）**
> サーナウの短縮・再構成版[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説[`[Rub26]`](../references/bibliography.md#bib-rub26)）における次の諸結果——
> 1. 二次ひねり族の同時非消滅（<!--ref:quadratic-twist-reduction#thm-51-1|第{n}章 定理 {n}.1-->[第51章 定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->）、
> 2. 許容データの存在（<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->）、
> 3. <!--ch:second-moment-preimage..arithmetic-lower-bound-->[第72章](./ch72-second-moment-and-preimage-dimension.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->で用いた定理B・定理A・定理Cの保型および算術的結果、
> 4. <!--ref:grh-rh-completion#sec-81-1|§{n}.1-->[§81.1](#sec-81-1)<!--/ref-->で用いた無条件の対数任意冪誤差評価`New.eventually_abs_primeRemainder_le`
>
> ——を用いると、次が成り立つ。
>
> - **ディリクレ$L$関数の一般化リーマン予想（GRH）**
>   すべての正整数$q' \in \mathbb{N}$とすべてのディリクレ指標$\chi \bmod q'$に対し、$L(s, \chi)$のすべての非自明零点$\rho$（$0 < \operatorname{Re}(\rho) < 1$）は$\operatorname{Re}(\rho) = \frac{1}{2}$を満たす（<!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->）。
> - **リーマン予想（RH）**
>   とくに$q' = 1$（$L(s, \chi_{0, 1}) = \zeta(s)$）の場合として、リーマンゼータ関数$\zeta(s)$のすべての非自明零点$\rho$は$\operatorname{Re}(\rho) = \frac{1}{2}$を満たす（<!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->）。

**証明.**
任意の対象法$q' \in \mathbb{N}$と任意の実数$\beta \in (\frac{1}{2}, 1)$をとる。<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->の通りに

$$
\begin{aligned}
q_0 &:= 18480 q', \\
d_0 &:= \frac{q_0}{2} - 1 = 9240 q' - 1
\end{aligned}
$$

とおくと、$18480 \mid q_0$（とくに$8 \mid q_0$）、$d_0 \equiv 7 \pmod 8$、$\gcd(d_0, q_0) = 1$、および$q' \mid q_0$が成り立つ。

続いて$d \equiv d_0 \pmod{q_0}$を満たす各素数$d \in \mathcal{P}$を任意にとる。この$(q_0, d, \beta)$は<!--ref:grh-rh-completion#thm-81-1|定理 {n}.1-->[定理 81.1](#thm-81-1)<!--/ref-->の仮定を満たすため、$(q_0, d, \beta)$すなわち$(q', \beta, d)$に依存する閾値$X_d \ge 1$が存在して、すべての実数$u \ge X_d$に対し$R_{q_0}(u) \le u^{\beta - 1}$が成り立つ。

これで<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->の仮定がすべての$q' \in \mathbb{N}$、すべての$\beta \in (\frac{1}{2}, 1)$、および各素数$d \equiv d_0 \pmod{q_0}$に対して満たされた。したがって同系（内部で<!--ref:quadratic-twist-reduction#thm-51-1|第{n}章 定理 {n}.1-->[第51章 定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->および<!--ref:dirichlet-grh#thm-50-1|第{n}章 定理 {n}.1-->[第50章 定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->を経由する）により、ディリクレ$L$関数の一般化リーマン予想、および$q' = 1$の特別場合として$\zeta(s)$のリーマン予想が従う。$\blacksquare$

ここで定理 81.2 が示す範囲と限界を明確に区切っておこう。第1に、本書の論証は前半で構築した解析・整数論・代数的保型形式とランダウ型片側帰着の上に、[`[Ser26]`](../references/bibliography.md#bib-ser26)の形式証明で与えられた諸定理を結合して帰着を完結させたものであり、入力となった全定理を本書の紙幅だけで証明したわけではない。第2に、結論の対象は$\zeta(s)$とすべてのディリクレ$L$関数$L(s, \chi)$に限られ、一般の代数体のデデキントゼータ関数や保型$L$関数に対するGRH（<!--ch:abelian-dedekind-short-intervals-->[第88章](./ch88-abelian-fields-and-short-interval-primes.md)<!--/ch-->以降で射程を整理する）まで自動的に従うわけではない。第3に、Lean 4形式検証の完了と、学術誌での査読やクレイ数学研究所の公式規定に基づく認定とは別の段階に属する（<!--ch:verification-stages-->[第86章](./ch86-verification-stages.md)<!--/ch-->で詳しく扱う）。

次章（<!--ch:original-main-inequality-cells-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)<!--/ch-->）では、ここで完走した[`[Ser26]`](../references/bibliography.md#bib-ser26)の二次ひねり経路と対比して、原版解説[`[Rub26]`](../references/bibliography.md#bib-rub26)v2が採る$\zeta(s)$単体の長い窓における主要不等式$(M)$を比較する。

---

<a id="sec-81-4"></a>
## §81.4 演習問題

---

<a id="col-81-01"></a>
::: info 章末余白コラム：1859年の問いから2026年の形式証明へ
1859年11月にベルリン科学アカデミーへ提出された論文[`[Rie1859]`](../references/bibliography.md#bib-rie1859)（pp. 671–680）で、リーマンは$s = \frac{1}{2} + it$に関する整関数$\xi(t)$のすべての零点$t$が実数であるという予想（現代の複素変数$s$では$\zeta(s)$の非自明零点がすべて$\operatorname{Re}(s) = \frac{1}{2}$上に並ぶというリーマン予想）を記しつつ、当時は厳密な証明には至らなかったことを書き残した。その後、整関数の分解や素数定理を経て、本章の帰着を直接支えた3つの道具が現代へ連なっている。

第1に、1905年に**エドムント・ランダウ**（Edmund Landau）が発表した非負係数の収束軸上における実点特異性定理（[`[Lan1905]`](../references/bibliography.md#bib-lan1905)）がある。これがなければ、$mR \le 128\mathcal{E}$という絶対値のない片側不等式だけで実極を退ける<!--ref:grh-rh-completion#sec-81-2|§{n}.2-->[§81.2](#sec-81-2)<!--/ref-->の帰着は成り立たなかった。

第2に、1946年に**フェリックス・ベーレント**（Felix A. Behrend）が$3$項等差数列を避けるために構成した高次元球面（[`[Beh1946]`](../references/bibliography.md#bib-beh1946)）がある。これが<!--ch:behrend-iwasawa-tower-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->で不活性素数の軌道衝突を半数以下に抑え、疎集合$T \subseteq \Phi_-$だけで$\kappa = \frac{a}{x}$、$\Phi$全体の残り$\Phi \setminus T$で$\kappa = \frac{a}{x_1}$とおく$2$尺度構成の土台になった。

第3に、**スティーヴン・ラリス**（Stephen Rallis）による1984年のテータリフトの単射性研究（[`[Ral84]`](../references/bibliography.md#bib-ral84)）、および1987年の**イリヤ・ピアテツキ＝シャピロ**（Ilya Piatetski-Shapiro）との二重化法（[`[PSR87]`](../references/bibliography.md#bib-psr87)）と単独講義録の内積公式（[`[Ral87]`](../references/bibliography.md#bib-ral87)）がある。これらが<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->でグラム行列式の比をヘッケ$L$値の比へ結び付ける道を開いた。

2026年11月20日、**レヴェント・アルポゲ**（Levent Alpöge）は内部版Claudeとの共同作業により作成した、リーマン予想（RH）およびディリクレ$L$関数の一般化リーマン予想（GRH）のLean 4形式証明と概説ノート`remark.pdf`を公開した（[`[Alp26]`](../references/bibliography.md#bib-alp26)）。翌11月21日にはLean FRO & Mathlib Initiativeの共同声明（[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26)）が公表され、この原版コードがエラーなくコンパイルされ、Leanの標準3公理のみを用いて`Mathlib`に登録された`RiemannHypothesis`の命題を論理的に導いていることが確認された。

その4日後の11月25日、**ルーク・サーナウ**（Luke Sernau）は[`[Alp26]`](../references/bibliography.md#bib-alp26)の形式証明を整理・圧縮した短縮・再構成版`grh-lean`を公開し（[`[Ser26]`](../references/bibliography.md#bib-ser26)）、これが本章で辿った主要不等式$(\star)$と二尺度分解・実数補間の骨格を与えている（あわせて**マイケル・ルビンスタイン**[`[Rub26]`](../references/bibliography.md#bib-rub26)による短縮版解説と原版ゼータ専用解説が公開されている）。なお2026年12月4日には**クレイ数学研究所**（Clay Mathematics Institute）が公式声明（[`[CMI26]`](../references/bibliography.md#bib-cmi26)）を出し、計算機による形式検証の完了と人間の数学者による理解・学術的検証とは区別されることを表明した（賞の規定や査読・受容の段階については<!--ch:verification-stages-->[第86章](./ch86-verification-stages.md)<!--/ch-->で扱う）。私たちが本章で1行ずつ確かめた$n \le d_T$と$h_{\mathrm{main}} \ge 0$の符号、定数$c_{q_0}$の相殺、床関数の補間評価、そして$\rho \mapsto 1 - \overline{\rho}$の鏡像対称性は、機械が検証した骨格を人間の手で腑に落とす作業そのものである。
:::
