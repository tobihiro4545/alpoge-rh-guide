# 第<!--chnum:smoothed-reduction-->31<!--/chnum-->章 重みづけられた素数和と「零点から誤差へ」の片側帰着——ランダウの定理の威力

<!--ch:finite-fields..stepanov-->[第26章](./ch26-polynomial-rings-and-finite-fields.md)〜[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->では有限体上の舞台を整え、とくに奇標数・平方因子のない奇数次多項式による二重被覆（<!--ch:congruence-zeta..stepanov-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)〜[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->参照）に対して補助多項式を構成し（<!--ref:stepanov#lem-30-1|第{n}章 補題 {n}.1-->[第30章 補題 30.1](./ch30-stepanov-method-proof.md#lem-30-1)<!--/ref-->・<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](./ch30-stepanov-method-proof.md#thm-30-1)<!--/ref-->）、有理点個数の平方根誤差と曲線版リーマン予想を証明した（<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](./ch30-stepanov-method-proof.md#thm-30-2)<!--/ref-->・<!--ref:stepanov#thm-30-3|定理 {n}.3-->[定理 30.3](./ch30-stepanov-method-proof.md#thm-30-3)<!--/ref-->；合同ゼータの有理性と関数等式は<!--ch:congruence-zeta-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)<!--/ch-->の引用）。

本章では整数の世界に戻り、<!--ch:pnt-->[第25章](./ch25-pnt-and-classical-wall.md)<!--/ch-->までで築いた複素解析と広義リーマン積分のみを出発点とする。有限体や代数構造は本章の証明の前提には使わない。

<!--ref:pnt#thm-25-3|第{n}章 定理 {n}.3-->[第25章 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->では、無零点条件$\Theta \le \Theta_0$が両側評価$\lvert\psi(x) - x\rvert = O_{\Theta_0}\bigl(x^{\Theta_0}(\log x)^2\bigr)$（$x \ge 2$）と同値であることを示した。しかし、十分大きなすべての$x$で評価できるなら$\psi(x) - x$に対する片側評価だけで無零点条件と同値になり、さらに連続重みで平滑化した別の残差$G(x)$へ移れば、任意に大きい$Y$に対する長い窓区間$[Y, Y^{3/2}]$上の片側上界だけで無零点性を導ける。

ここで論理の向きを明確にする。本章題名の「零点から誤差へ」とは、零点の存在範囲を制限する目標を素数和の片側誤差評価という目標へ置き換える方針を指す。証明で確立する主結論の向きは一貫して**片側上界の仮定から無零点性へ**<!--mn:mn-31-1-->向かう。

::: margin mn-31-1 | 論理の向き | 片側上界の仮定から無零点性へ
帰着という言葉は目標の置き換えを指します。定理の結論としては「素数和の残差が上から抑えられれば、その指数より右側にゼータ関数の零点は存在しない」という向きが成り立ちます。対偶で述べれば、右側に零点がある限り片側上界が破綻します。
:::

まず<!--ref:smoothed-reduction#sec-31-1|§{n}.1-->[§31.1](#sec-31-1)<!--/ref-->で非負係数が収束軸の実点に特異点を強制するランダウの正値性定理を証明し、<!--ref:smoothed-reduction#sec-31-2|§{n}.2-->[§31.2](#sec-31-2)<!--/ref-->で$\psi(x) - x$の$\Omega_\pm$振動と片側同値命題を示す。続く<!--ref:smoothed-reduction#sec-31-3|§{n}.3-->[§31.3](#sec-31-3)<!--/ref-->で平滑化残差$G(x)$とそのメリン変換$F(s)$を確定し、<!--ref:smoothed-reduction#sec-31-4|§{n}.4-->[§31.4](#sec-31-4)<!--/ref-->の積分集中補題を経て<!--ref:smoothed-reduction#sec-31-5|§{n}.5-->[§31.5](#sec-31-5)<!--/ref-->で長い窓$[Y, Y^{3/2}]$からの無零点帰着定理を完結する。

---

<a id="sec-31-1"></a>
## §31.1 ランダウの定理と収束軸の実特異点

::: prereq
### 対数べきの評価とワイエルシュトラスのM判定法 | <!--ref:zeta-euler#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref-->・<!--ref:zeta-euler#thm-3-1|定理 {n}.1-->[定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref-->
任意の$\delta > 0$、$k \in \mathbb{Z}_{\ge 0}$、$n \in \mathbb{N}$に対する$(\log n)^k \le (k/\delta)^k n^\delta$、および一様収束のM判定法。

### 正則関数のテイラー展開 | <!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref-->
開円板$D(z_0, R)$で正則な関数$f$が円板全体で収束するテイラー級数$\sum_{j=0}^\infty \frac{f^{(j)}(z_0)}{j!}(z - z_0)^j$に一致すること。

### 広義積分の正則性・ディリクレ級数の微分と$\eta(s)$ | <!--ref:identity-continuation#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|§{n}.4 定理 {n}.5-->[§7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->・<!--ex:identity-continuation#exr-7-2|第{n}章 問題 {n}.2-->[第7章 問題 7.2](../exercises/ex07.md#exr-7-2)<!--/ex-->
可積分優関数をもつ広義積分の正則性と項別高階微分、ディリクレ級数の項別微分、および$\operatorname{Re}(s) > 0$上の交代ゼータ表示$\eta(s) = (1 - 2^{1 - s})\zeta(s)$。

### 有理型一致の定理と$\zeta(s)$の全域接続・$\zeta(0)$ | <!--ref:argument-products#prop-9-1|第{n}章 §{n}.1 命題 {n}.1-->[第9章 §9.1 命題 9.1](./ch09-argument-principle-and-rouche.md#prop-9-1)<!--/ref-->・<!--ref:continuation#thm-12-1|第{n}章 §{n}.2 定理 {n}.1-->[第12章 §12.2 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->・<!--ref:continuation#thm-12-2|§{n}.3 定理 {n}.2-->[§12.3 定理 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-2)<!--/ref-->
有理型関数の一致の定理、$\zeta(s)$の$\mathbb{C} \setminus \{1\}$への一意的有理型接続、および$\zeta(0) = -\frac{1}{2}$。

### 区分的連続関数と広義リーマン積分 | <!--ref:improper-schwartz#def-17-1|第{n}章 §{n}.1 定義 {n}.1-->[第17章 §17.1 定義 17.1](./ch17-improper-integrals-and-schwartz-space.md#def-17-1)<!--/ref-->・<!--ref:improper-schwartz#thm-17-1|定理 {n}.1-->[定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref-->
$\mathrm{PC}_{\mathrm{loc}}(I)$の定義、非負関数の単調有界収束、および有界閉区間上の極限と積分の交換。
:::

具体的なディリクレ級数で、係数の符号が収束境界の振る舞いをどう分けるかを観察しよう。交代ゼータ関数$\eta(s) = \sum_{n=1}^\infty (-1)^{n-1}n^{-s}$は実軸$s > 0$で収束し$s \le 0$で発散する。しかし<!--ex:identity-continuation#exr-7-2|第{n}章 問題 {n}.2-->[第7章 問題 7.2](../exercises/ex07.md#exr-7-2)<!--/ex-->の恒等式$\eta(s) = (1 - 2^{1 - s})\zeta(s)$と<!--ref:continuation#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->・<!--ref:continuation#thm-12-2|定理 {n}.2-->[定理 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-2)<!--/ref-->により（$s = 1$の極も因子$1 - 2^{1 - s}$の零点で相殺される）、$\eta(s)$は全平面へ正則延長され、境界上の実点$s = 0$でも$\eta(0) = (1 - 2)\zeta(0) = \frac{1}{2}$をとる。

ここで$\eta(s)$が収束境界の実点$s = 0$を越えて正則延長できる直接の根拠は表示$(1 - 2^{1 - s})\zeta(s)$の正則性であり、係数が交代することだけから一般に延長可能性が従うわけではないが、少なくとも符号の打ち消しがあるために境界の実点が特異点にならずに済んでいる。これに対し、係数がすべて非負（$a_n \ge 0$）の級数ではこうした打ち消し自体が起こり得ない。例えば$a_{2^k} = 2^k$（$k \in \mathbb{Z}_{\ge 0}$）、その他は$a_n = 0$とした級数

$$
F_0(s) := \sum_{k = 0}^{\infty} 2^{k(1 - s)} = \frac{1}{1 - 2^{1 - s}}
$$

では、$\operatorname{Re}(s) > 1$の境界$\operatorname{Re}(s) = 1$上に無数の単純極$s = 1 + \frac{2\pi i m}{\log 2}$（$m \in \mathbb{Z}$）が並び、とりわけ**実軸との交点$s = 1$そのもの**が極になる。

もっとも、実境界点で値自体が発散するとは限らない。すべての$n \ge 2$で$a_n := (\log n)^{-2} > 0$とおいた級数

$$
F_2(s) := \sum_{n = 2}^{\infty} \frac{1}{n^s (\log n)^2}
$$

は、$\int_2^\infty \frac{dx}{x(\log x)^2} = \frac{1}{\log 2} < \infty$との比較により$\operatorname{Re}(s) = 1$上で絶対収束し、$s = 1$でも$F_2(1) < \infty$と**有限値をとる**<!--mn:mn-31-2-->。

::: margin mn-31-2 | 境界点での収束例 | 有限値をとる
正項級数が収束境界上の実点で有限値に収束することは珍しくありません。$(\log n)^{-2}$のような対数因子が入ると$s = 1$の値は有限ですが、境界点の近傍への正則延長は存在しません。境界で無限大に発散するから特異点になる、という理解は不正確です。
:::

一方、任意の実数$s < 1$では$\delta := 1 - s > 0$に対し<!--ref:zeta-euler#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref--> (2)から$(\log n)^2 \le \frac{4}{\delta^2}n^\delta$となるため$\frac{1}{n^s(\log n)^2} \ge \frac{\delta^2}{4n}$となって発散し、収束境界は確かに$\sigma_c = 1$である。$s > 1$の導関数$-F_2'(s) = \sum_{n=2}^\infty \frac{1}{n^s\log n}$は、任意の固定した$N \ge 2$で有限部分和を下界にとって$s \to 1+$の右極限をとれば$\liminf_{s \to 1+}(-F_2'(s)) \ge \sum_{n=2}^N \frac{1}{n\log n}$となり、$\sum_{n=2}^\infty \frac{1}{n\log n} = +\infty$ゆえ$s \to 1+$で$+\infty$へ発散する。

さらに$a_n = (\log n)^{-3}$（$n \ge 2$）に変えれば$1$階導関数の境界での右極限$s \to 1+$も有限になり、$2$階導関数の右極限で初めて発散が現れる。こうした例から分かる通り、実点$s = \sigma_c$での正則延長の不可能性を一般的に示す今回の方法では、テイラー展開を通じて**すべての階数の導関数を同時に扱う**<!--mn:mn-31-3-->必要がある。

::: margin mn-31-3 | 高階微分を使う理由 | すべての階数の導関数を同時に扱う
正則関数であれば境界点の近傍内でテイラー展開が全階数にわたって収束します。各階の微分係数に$(-1)^j$を掛けた量が非負項の和になるとき、左向きシフト$-h$（$h > 0$）のテイラー級数で足し上げると$(-h)^j$の符号と合わさって全項が非負になり、境界の向こう側でも各有限部分和が延長値で上から抑えられて元の級数まで収束してしまいます。
:::

また級数$\sum_{n=1}^\infty n^{-n - s}$は$\mathbb{C}$全体で収束して特異点をもたず、$\sum_{n=1}^\infty n^{n - s}$は至る所発散する。したがって収束境界が有限の実数であることも要る。これらを定式化するため収束軸を定義する。

<a id="def-31-1"></a>
> **定義 31.1（非負係数ディリクレ級数と非負関数メリン積分の収束軸）**
> 1. すべての$n \in \mathbb{N}$で$a_n \ge 0$を満たす数列$\{a_n\}_{n=1}^\infty$に対し、任意の$s \in \mathbb{C}$で$\lvert a_n n^{-s}\rvert = a_n n^{-\operatorname{Re}(s)}$ゆえ級数が絶対収束するかどうかは$\sigma := \operatorname{Re}(s)$のみによる（境界上の条件収束は扱わない）。そこで**収束軸**（abscissa of convergence）を
>
>    $$
>    \sigma_c := \inf\left\{\sigma \in \mathbb{R} : \sum_{n = 1}^{\infty} \frac{a_n}{n^\sigma} < \infty\right\} \in [-\infty, +\infty]
>    $$
>
>    と定める（空集合の下限は$+\infty$、$\mathbb{R}$全体の下限は$-\infty$と規約する）。
> 2. 実数$x_0 \ge 1$と、すべての$x \ge x_0$で$A(x) \ge 0$を満たす$A \in \mathrm{PC}_{\mathrm{loc}}([x_0, \infty))$に対し、広義リーマン積分
>
>    $$
>    M_A(s) := \int_{x_0}^{\infty} A(x)\,x^{-s - 1}\,dx
>    $$
>
>    の収束軸も同様に
>
>    $$
>    \sigma_c := \inf\left\{\sigma \in \mathbb{R} : \int_{x_0}^{\infty} A(x)\,x^{-\sigma - 1}\,dx < \infty\right\} \in [-\infty, +\infty]
>    $$
>
>    と定める。

収束軸$\sigma_c \in \mathbb{R}$が有限のとき、半平面$\{\operatorname{Re}(s) > \sigma_c\}$の正則関数が実軸上の境界点$s = \sigma_c$を越えて正則延長できないという定理が、**エドムント・ランダウ**（Edmund Landau）の正値性定理である。以下、測度論を使わずに離散版と連続積分版を証明する。

<a id="thm-31-1"></a>
> **定理 31.1（ランダウの正値性定理）**
> 1. **非負ディリクレ級数版**
>    すべての$n \in \mathbb{N}$で$a_n \ge 0$とし、$F(s) := \sum_{n=1}^\infty a_n n^{-s}$の収束軸$\sigma_c \in \mathbb{R}$が有限であるとする。このとき$F(s)$は$\{\operatorname{Re}(s) > \sigma_c\}$上で正則であり、実点$s = \sigma_c$のいかなる開近傍$D(\sigma_c, r)$（$r > 0$）へも正則に解析接続できない（$\{\operatorname{Re}(s) > \sigma_c\} \cup D(\sigma_c, r)$上正則で$\{\operatorname{Re}(s) > \sigma_c\}$上$F$に一致する関数$\widetilde{F}$は存在しない）。
> 2. **非負関数のメリン積分版**
>    $x_0 \ge 1$とし、すべての$x \ge x_0$で$A(x) \ge 0$を満たす$A \in \mathrm{PC}_{\mathrm{loc}}([x_0, \infty))$に対し、$M_A(s) := \int_{x_0}^\infty A(x)x^{-s - 1}\,dx$の収束軸が$\sigma_c < +\infty$であるとする。このとき$M_A(s)$は$\{\operatorname{Re}(s) > \sigma_c\}$上で正則であり、$\operatorname{Re}(s) > \sigma_c$および任意の$j \in \mathbb{N}$に対して項別微分
>
>    $$
>    M_A^{(j)}(s) = (-1)^j \int_{x_0}^{\infty} A(x)\,(\log x)^j\,x^{-s - 1}\,dx
>    $$
>
>    が成り立つ（$j = 0$のときは$M_A^{(0)}(s) = M_A(s)$とする）。さらに$\sigma_c \in \mathbb{R}$が有限ならば、$M_A(s)$は実点$s = \sigma_c$のいかなる開近傍$D(\sigma_c, r)$（$r > 0$）へも正則に解析接続できない。

**証明.** **(1)** 収束軸の定義より$F(s)$は任意の$\sigma_1 > \sigma_c$で絶対収束するため、<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (1)より$\{\operatorname{Re}(s) > \sigma_c\}$上で正則である。背理法により、ある$r > 0$に対して$\Omega := \{\operatorname{Re}(s) > \sigma_c\} \cup D(\sigma_c, r)$上の正則延長$\widetilde{F}$が存在すると仮定する。

中心と半径を$\sigma := \sigma_c + \frac{r}{4}$、$R := \frac{r}{2}$と定める。任意の$s \in D(\sigma, R)$は$\lvert s - \sigma_c\rvert \le \lvert s - \sigma\rvert + \frac{r}{4} < \frac{3}{4}r < r$を満たすため、$D(\sigma, R) \subset D(\sigma_c, r) \subset \Omega$である。また$\frac{r}{4} < h < \frac{r}{2}$を選べば、$\sigma - h \in D(\sigma, R)$かつ$\sigma - h < \sigma_c$となる。

$\widetilde{F}$は$D(\sigma, R)$上正則ゆえ、<!--ref:cauchy-integral#thm-6-5|第{n}章 定理 {n}.5-->[第6章 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (1)により$\sigma - h$でテイラー級数展開できる。$j = 0$の項は$\widetilde{F}(\sigma) = F(\sigma) = \sum_{n=1}^\infty a_n n^{-\sigma} \ge 0$であり（規約$0^0 := 1$のもとで$n = 1$を含め各$n \in \mathbb{N}$につき$\frac{(h\log n)^0}{0!} = 1$）、$j \ge 1$には<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (1)を適用すると、

$$
\begin{aligned}
\widetilde{F}(\sigma - h)
&= \sum_{j = 0}^{\infty} \frac{(-1)^j \widetilde{F}^{(j)}(\sigma)}{j!}\,h^j, \\
(-1)^j \widetilde{F}^{(j)}(\sigma)
&= \sum_{n = 1}^{\infty} \frac{a_n (\log n)^j}{n^\sigma} \ge 0 \qquad (j \ge 0)
\end{aligned}
$$

となる。すべての項が非負であるため、任意の$N \in \mathbb{N}$と打ち切り次数$J \in \mathbb{N}$に対して非負の尾部を落とすと、

$$
\begin{aligned}
\sum_{n = 1}^{N} \frac{a_n}{n^\sigma} \sum_{j = 0}^{J} \frac{(h\log n)^j}{j!}
&\le \sum_{j = 0}^{J} \frac{(-1)^j \widetilde{F}^{(j)}(\sigma)}{j!}\,h^j \\
&\le \widetilde{F}(\sigma - h)
\end{aligned}
$$

が成り立つ（$\widetilde{F}(\sigma - h)$は非負実数項級数の和ゆえ実数である）。$N$を固定して$J \to \infty$とすれば$\sum_{j=0}^J \frac{(h\log n)^j}{j!} \to e^{h\log n} = n^h$（$n = 1$でも両辺$1$）ゆえ、すべての$N \in \mathbb{N}$で$\sum_{n=1}^N \frac{a_n}{n^{\sigma - h}} \le \widetilde{F}(\sigma - h)$を得る。部分和が単調非減少かつ上に有界なので$\sum_{n=1}^\infty a_n n^{-(\sigma - h)} < \infty$となり、$\sigma - h < \sigma_c$に矛盾する。

**(2)** まず$\sigma_c = -\infty$の場合も含め、$\{\operatorname{Re}(s) > \sigma_c\}$上での正則性と項別微分を<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->で示す。任意の非空コンパクト集合$K \subset \{\operatorname{Re}(s) > \sigma_c\}$に対し$\sigma_K := \min_{s \in K}\operatorname{Re}(s) > \sigma_c$とおけば、$\sigma_c = -\infty$のときも有限のときも実数$\sigma_0 \in (\sigma_c, \sigma_K)$を任意に1つ選べる。

$\delta := \sigma_K - \sigma_0 > 0$と実数$x \ge x_0 \ge 1$に対し$\lvert A(x)x^{-s - 1}\rvert \le A(x)x^{-\sigma_K - 1} \le A(x)x^{-\sigma_0 - 1}$であり、$\sigma_0 > \sigma_c$より右辺は$[x_0, \infty)$で広義可積分となる。また$A$の不連続点は$s$に依存しないため、<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->より$M_A(s)$は$\{\operatorname{Re}(s) > \sigma_c\}$上正則かつ$j \ge 1$で積分記号下微分ができる。なお<!--ref:zeta-euler#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref--> (2)は整数に対する評価であるが、実数$x \ge 1$でも同補題の証明と同じく$u := \log x \ge 0$とおいて$u^j e^{-\delta u}$の$[0, \infty)$上の最大（$u = j/\delta$で達成）を求めれば$u^j e^{-\delta u} \le (j/(e\delta))^j < (j/\delta)^j$、すなわち$(\log x)^j \le (j/\delta)^j x^\delta$が得られ、各導関数積分の絶対収束も直接確かめられる。

次に$\sigma_c \in \mathbb{R}$とし、ある$r > 0$で$\Omega := \{\operatorname{Re}(s) > \sigma_c\} \cup D(\sigma_c, r)$上の正則延長$\widetilde{M}$が存在すると仮定し、(1)と同じ$\sigma, R, h$をとる。任意の$X > x_0$と$J \in \mathbb{N}$に対し、$j = 0$の項$\widetilde{M}(\sigma) = M_A(\sigma)$（各$x \ge x_0$で$\frac{(h\log x)^0}{0!} = 1$）を含めて非負の尾部$\int_X^\infty$を落とすと、

$$
\begin{aligned}
\int_{x_0}^{X} A(x)\,x^{-\sigma - 1}\sum_{j = 0}^{J} \frac{(h\log x)^j}{j!}\,dx
&\le \sum_{j = 0}^{J} \frac{(-1)^j \widetilde{M}^{(j)}(\sigma)}{j!}\,h^j \\
&\le \widetilde{M}(\sigma - h)
\end{aligned}
$$

を得る。有界閉区間$[x_0, X]$上で$0 \le A(x) \le M_X$、$x^{-\sigma - 1} \le K_X$、$0 \le h\log x \le h\log X$ゆえ、ワイエルシュトラスのM判定法（<!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref--> (1)）により$J \to \infty$で被積分関数は$[x_0, X]$上一様に$A(x)x^{-(\sigma - h) - 1}$へ収束する。<!--ref:improper-schwartz#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref--> (1)からすべての$X > x_0$で$\int_{x_0}^X A(x)x^{-(\sigma - h) - 1}\,dx \le \widetilde{M}(\sigma - h)$が従い、単調有界性から$X \to \infty$で収束して$\sigma - h < \sigma_c$に矛盾する。$\blacksquare$

<a id="fig-31-01"></a>
::: figure fig-31-01 対話型図解 31.1：ランダウの定理のテイラー円板と実特異点
仮定円板半径$r$、左向き幅の比$h/r$、打ち切り次数$J$をスライダーやプリセットで操作する。左図では背理法の仮定円板$D(1, r)$（具体級数$F_0(s)$の実際の正則域ではない）と内側円板$D(\sigma, R)$・評価点$\sigma - h$の配置を確認する。右図では$F_0(s) = \sum_{k=0}^\infty 2^{k(1 - s)}$の和の上限$K = 0, \dots, 60$（項数$K + 1$）に対する直接部分和と打ち切り展開和を常用対数$\log_{10}$で比較し、境界$h = r/4$の左右で収束と発散が分かれる様子、および固定$K$で$J$を増やすと打ち切り和が直接和を下から追い上げる様子を観察できる（有限範囲の観察であり証明の代替ではない）。
:::

専門書では離散和と連続積分をラドン測度やスティルチェス積分で一括して扱うことも多い（局所可積分関数・離散測度と超関数との対応は<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.2で解説する）。しかし<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref-->を分けて証明したことで、測度論を使わずに本章の応用を完結できる。

実数直線上の応用では「十分大きな$x \ge X_0$での片側上界」から「実軸に極がない有理型積分の無極性」を何度も引き出す。次の系にその共通原理を1つにまとめておこう。

<a id="cor-31-1"></a>
> **系 31.1（片側上界の切り分けと有理型積分の無極性判定）**
> 1. 実数値関数$A \in \mathrm{PC}_{\mathrm{loc}}([1, \infty))$に対し、ある$X_0 \ge 1$が存在してすべての$x \ge X_0$で$A(x) \ge 0$が成り立つとする。このとき$I_1(s) := \int_1^{X_0} A(x)x^{-s - 1}\,dx$は整関数であり、$\int_1^\infty A(x)x^{-s - 1}\,dx$の収束軸$\sigma_c$は$\int_{X_0}^\infty A(x)x^{-s - 1}\,dx$のそれに一致する。さらに$\sigma_c \in \mathbb{R}$が有限のとき、実境界点$s = \sigma_c$のいかなる開近傍へも正則延長できない。実数列$\{a_n\}_{n=1}^\infty$（$n \ge N_0$で$a_n \ge 0$）でも同様である。
> 2. 実数値関数$B \in \mathrm{PC}_{\mathrm{loc}}([1, \infty))$が定数$\theta \in \mathbb{R},\ C > 0,\ X_0 \ge 1$に対しすべての$x \ge X_0$で$B(x) \le C x^\theta$を満たすならば、定数$C_1 \ge C$を大きくとることで$[1, \infty)$全域で$C_1 x^\theta - B(x) \ge 0$とできる。
> 3. 定数$\theta \in (0, 1)$と実数値関数$B \in \mathrm{PC}_{\mathrm{loc}}([1, \infty))$に対し、積分$M_B(s) := \int_1^\infty B(x)x^{-s - 1}\,dx$が$\{\operatorname{Re}(s) > 1\}$で絶対収束し、$\{\operatorname{Re}(s) > \theta\}$上の有理型関数へ解析接続され、かつ実軸上の区間$(\theta, \infty)$に極をもたないとする。このとき、ある定数$C > 0$と$X_0 \ge 1$が存在してすべての$x \ge X_0$で$B(x) \le C x^\theta$が成り立つならば、$M_B(s)$は開半平面$\{\operatorname{Re}(s) > \theta\}$に極をもたない。

**証明.** **(1)** 有界閉区間$[1, X_0]$上で$A$は区分的連続ゆえ有界（$\lvert A(x)\rvert \le M$）である。任意の非空コンパクト集合$K \subset \mathbb{C}$に対し$\sigma_{\min} := \min_{s \in K}\operatorname{Re}(s)$とおけば、$[1, X_0]$上で$\lvert A(x)x^{-s - 1}\rvert \le M\max(1, X_0^{-\sigma_{\min} - 1})$となり、<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->より$I_1(s)$は整関数となる<!--mn:mn-31-4-->。よって$\int_1^\infty = I_1(s) + \int_{X_0}^\infty$に<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref--> (2)を適用できる。有限和$\sum_{n=1}^{N_0 - 1} a_n n^{-s}$も整関数ゆえ数列版も同様である。

::: margin mn-31-4 | 有限区間の正則性 | 整関数となる
有限閉区間$[1, X_0]$での積分には無限遠の収束条件がありません。区分的連続である限りその積分は複素平面全域で正則な整関数となり、境界の特異点には一切影響を与えません。
:::

**(2)** $[1, X_0]$上の$B$の上限$M_0 := \sup_{x \in [1, X_0]} B(x) < \infty$に対し、$C_1 := \max\bigl(C,\, M_0 X_0^{\max(0, -\theta)}\bigr)$とおけば、$x \in [1, X_0]$で$C_1 x^\theta \ge M_0 \ge B(x)$、$x \ge X_0$で$C_1 x^\theta \ge C x^\theta \ge B(x)$となる。

**(3)** (2)より$C_1 \ge C > 0$を選んで、すべての$x \ge 1$で$A(x) := C_1 x^\theta - B(x) \ge 0$とおく。$A \in \mathrm{PC}_{\mathrm{loc}}([1, \infty))$であり、$\operatorname{Re}(s) > 1$（$> \theta$）では

$$
M_A(s) := \int_1^{\infty} A(x)\,x^{-s - 1}\,dx = \frac{C_1}{s - \theta} - M_B(s)
$$

が絶対収束する。よって$M_A$の収束軸は$\sigma_c \le 1$を満たす。

<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref--> (2)の前半（$\sigma_c = -\infty$の場合を含む）より、$M_A(s)$は$\Omega_1 := \{\operatorname{Re}(s) > \max(\theta, \sigma_c)\}$上で正則である。右辺の$\frac{C_1}{s - \theta} - M_B(s)$は$\{\operatorname{Re}(s) > \theta\}$上の有理型関数であり、$\{\operatorname{Re}(s) > 1\}$上で左辺と一致するため、有理型関数の一致の定理（<!--ref:argument-products#prop-9-1|第{n}章 命題 {n}.1-->[第9章 命題 9.1](./ch09-argument-principle-and-rouche.md#prop-9-1)<!--/ref--> (2)）により$\Omega_1$全域で両者は有理型関数として一致する。

もし$\sigma_c > \theta$ならば$\theta < \sigma_c \le 1$ゆえ$\sigma_c \in \mathbb{R}$は有限である。ところが仮定より$M_B(s)$は実軸$(\theta, \infty)$上に極をもたず$\frac{C_1}{s - \theta}$も$s = \sigma_c > \theta$で正則であるから、右辺は$s = \sigma_c$を中心とする小円板$D(\sigma_c, r) \subset \{\operatorname{Re}(s) > \theta\}$上で正則となり、$M_A(s)$を$\{\operatorname{Re}(s) > \sigma_c\} \cup D(\sigma_c, r)$へ正則延長して<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref--> (2)に矛盾する。したがって$\sigma_c \le \theta$（$\sigma_c = -\infty$を含む）となり、$M_A(s)$は$\Omega_1 = \{\operatorname{Re}(s) > \theta\}$全体で正則であるため、$M_B(s) = \frac{C_1}{s - \theta} - M_A(s)$は$\{\operatorname{Re}(s) > \theta\}$に極をもたない。$\blacksquare$

---

<a id="sec-31-2"></a>
## §31.2 零点が強制する振動とRHの同値命題

::: prereq
### 漸近記号$\Omega_\pm$と誤差のメリン表示 | <!--ref:arithmetic-abel#def-1-4|第{n}章 §{n}.3 定義 {n}.4-->[第1章 §1.3 定義 1.4](./ch01-arithmetic-and-abel-summation.md#def-1-4)<!--/ref-->・<!--ref:zeta-wall#thm-4-2|第{n}章 §{n}.2 定理 {n}.2-->[第4章 §4.2 定理 4.2](./ch04-log-derivative-and-real-wall.md#thm-4-2)<!--/ref-->
$f(x) = \Omega_\pm(g(x))$の定義、および実数$s > 1$における$-\frac{\zeta'(s)}{s\zeta(s)} - \frac{1}{s - 1} = \int_1^\infty (\psi(x) - x)x^{-s - 1}\,dx$の積分表示。

### チェビシェフ評価・複素微分と$(s - 1)\zeta(s)$の正則延長 | <!--ref:prime-map#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-chebyshev-and-prime-error.md#lem-2-1)<!--/ref-->・<!--ref:prime-map#thm-2-2|定理 {n}.2-->[定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->・<!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref-->・<!--ref:complex-powers#def-5-2|第{n}章 定義 {n}.2-->[第5章 定義 5.2](./ch05-holomorphic-and-complex-powers.md#def-5-2)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->
$\psi - \vartheta$の分解と$\vartheta(x) = O(x),\ \psi(x) = O(x)$、実数$s \to 1+$での$\zeta(s) - \frac{1}{s - 1} = \gamma_{\mathrm{E}} + O(s - 1)$、正則関数の実方向微分と複素微分の一致、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）、広義積分の正則性（<!--ref:identity-continuation#thm-7-4|定理 {n}.4-->[定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->）、および$(s - 1)\zeta(s)$の$\operatorname{Re}(s) > 0$での正則性。

### 除去可能特異点と対数微分の留数 | <!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->・<!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->
除去可能特異点の判定、および有理型関数の対数微分が零点$\rho$にもつ単純極の留数$\operatorname{ord}_\rho(\zeta)$。

### 非自明零点の性質と上限$\Theta$ | <!--ref:zeros#thm-16-1|第{n}章 §{n}.1 定理 {n}.1-->[第16章 §16.1 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->・<!--ref:zeros#thm-16-3|§{n}.3 定理 {n}.3-->[§16.3 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref-->・<!--ref:zeros#def-16-3|§{n}.4 定義 {n}.3-->[§16.4 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->
実軸$(0, 1)$での$\zeta(\sigma) < 0$、閉帯$0 \le \operatorname{Re}(\rho) \le 1,\ \operatorname{Im}(\rho) \ne 0$と対称性$\rho \mapsto 1 - \rho$、非自明零点の存在、および上限$\Theta := \sup_{\rho \in Z_\xi}\operatorname{Re}(\rho) \in [\frac{1}{2}, 1]$。

### 古典的無零点領域・素数定理と同値命題 | <!--ref:pnt#thm-25-1|第{n}章 §{n}.1 定理 {n}.1-->[第25章 §25.1 定理 25.1](./ch25-pnt-and-classical-wall.md#thm-25-1)<!--/ref-->・<!--ref:pnt#thm-25-2|§{n}.2 定理 {n}.2-->[§25.2 定理 25.2](./ch25-pnt-and-classical-wall.md#thm-25-2)<!--/ref-->・<!--ref:pnt#thm-25-3|§{n}.3 定理 {n}.3-->[§25.3 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->
非自明零点の臨界帯$0 < \operatorname{Re}(\rho) < 1$への所属、素数定理、および$\Theta \le \Theta_0 \iff \psi(x) - x = O_{\Theta_0}(x^{\Theta_0}(\log x)^2)$。

### ランダウの正値性定理と有理型積分の無極性 | <!--ref:smoothed-reduction#thm-31-1|§{n}.1 定理 {n}.1-->[§31.1 定理 31.1](#thm-31-1)<!--/ref-->・<!--ref:smoothed-reduction#cor-31-1|系 {n}.1-->[系 31.1](#cor-31-1)<!--/ref-->
非負関数のメリン積分に対する実特異点定理と、片側上界から無極性を導く共通判定法。
:::

<!--ch:explicit-formula-->[第23章](./ch23-explicit-formula-and-spectrum.md)<!--/ch-->の明示公式（<!--ref:explicit-formula#prop-23-1|命題 {n}.1-->[命題 23.1](./ch23-explicit-formula-and-spectrum.md#prop-23-1)<!--/ref-->）では、共役な非自明零点対$\rho = \beta + i\gamma,\ \overline{\rho} = \beta - i\gamma$（$\gamma > 0$）について、重複度を数えた1組ごとの寄与として$\psi_0(x) - x$に振動波

$$
W_\rho(x) = -\frac{2 x^\beta}{\sqrt{\beta^2 + \gamma^2}}\sin\!\left(\gamma\log x + \arctan\!\left(\frac{\beta}{\gamma}\right)\right)
$$

をもたらすことを見た。しかし無限個の波の干渉により上側だけに偏ることが起きないか、また$\Theta$が単一の零点で達成されない場合や$\Theta = \frac{1}{2}$の場合も同様に扱えるかは、波を個別に眺めただけでは決まらない。

<!--ref:smoothed-reduction#cor-31-1|系 {n}.1-->[系 31.1](#cor-31-1)<!--/ref--> (3)を誤差$\psi(x) - x$のメリン表示へ適用すると、無限個の波の干渉を解かずに極の配置だけから正負両方向への振動が一挙に導かれる。ここで鍵になるのは、<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (2)で示した通り、$\zeta(s)$が**実軸の開区間$(0, 1)$上に零点をもたない事実**<!--mn:mn-31-5-->である。

::: margin mn-31-5 | 実軸上の無零点性の役割 | 実軸の開区間$(0, 1)$上に零点をもたない事実
もし$(0, 1)$上の実点$\sigma_0$で$\zeta(\sigma_0) = 0$となったとすると、後の<!--ref:smoothed-reduction#thm-31-2|定理 {n}.2-->[定理 31.2](#thm-31-2)<!--/ref-->の証明で定義する関数$H(s) = -\frac{\zeta'(s)}{s\zeta(s)} - \frac{1}{s - 1}$が$\sigma_0$に極をもち、収束軸での正則延長不可能性と両立してしまうため背理法が破綻します。実際は$(0, 1)$上で$\zeta(\sigma) < 0$ゆえ、$\operatorname{Re}(s) > 0$の極はすべて虚部$\gamma \ne 0$をもち実軸から離れています。
:::

<a id="thm-31-2"></a>
> **定理 31.2（無条件：誤差$\psi(x) - x$の$\Omega_\pm$振動と片側評価による無零点帰着）**
> 1. **無条件の両方向振動$\Omega_\pm$**
>    非自明零点の実部の上限$\Theta := \sup\{\operatorname{Re}(\rho) : \rho \in Z_\xi\} \in [\frac{1}{2}, 1]$に対して（$\Theta$が達成されるか否か、および$\Theta = \frac{1}{2}$か否かを問わず）、すべての実数$\varepsilon > 0$で
>
>    $$
>    \psi(x) - x = \Omega_\pm\bigl(x^{\Theta - \varepsilon}\bigr) \qquad (x \to \infty)
>    $$
>
>    が成り立つ。とくに$\Theta \ge \frac{1}{2}$より、無条件で任意の$\varepsilon > 0$に対し$\psi(x) - x = \Omega_\pm(x^{1/2 - \varepsilon})$が成立し、$\psi(x) - x$は$x \to \infty$で無限回符号を変える。
> 2. **片側評価から無零点性への同値性**
>    任意の定数$\Theta_0 \in [\frac{1}{2}, 1)$を固定するとき、以下の4条件は互いに同値である：
>    - **(Z)** $\Theta \le \Theta_0$（開半平面$\{\operatorname{Re}(s) > \Theta_0\}$に$\zeta(s)$の零点がない；$\Theta_0 = \frac{1}{2}$のときリーマン予想）。
>    - **($\mathrm{E}_\psi$)** すべての$x \ge 2$に対して$\psi(x) - x = O_{\Theta_0}\bigl(x^{\Theta_0}(\log x)^2\bigr)$。
>    - **($\mathrm{U}_+$)** 任意の$\varepsilon > 0$に対し定数$C_\varepsilon > 0$と$X_\varepsilon \ge 1$が存在して、すべての$x \ge X_\varepsilon$で$\psi(x) - x \le C_\varepsilon x^{\Theta_0 + \varepsilon}$。
>    - **($\mathrm{U}_-$)** 任意の$\varepsilon > 0$に対し定数$C_\varepsilon > 0$と$X_\varepsilon \ge 1$が存在して、すべての$x \ge X_\varepsilon$で$\psi(x) - x \ge -C_\varepsilon x^{\Theta_0 + \varepsilon}$。

**証明.** まず開半平面$\Omega_0 := \{\operatorname{Re}(s) > 0\}$上の有理型関数

$$
H(s) := -\frac{\zeta'(s)}{s\zeta(s)} - \frac{1}{s - 1}
$$

の性質を調べる。実数$s > 1$では<!--ref:zeta-wall#thm-4-2|第{n}章 定理 {n}.2-->[第4章 定理 4.2](./ch04-log-derivative-and-real-wall.md#thm-4-2)<!--/ref--> (2)より$\int_1^\infty (\psi(x) - x)x^{-s - 1}\,dx = H(s)$が成り立つ。チェビシェフ評価$\psi(x) = O(x)$（<!--ref:prime-map#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->）と<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->より左辺は$\{\operatorname{Re}(s) > 1\}$上で絶対収束かつ正則であり、右辺も<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (2)により正則である。ゆえに一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）から$\{\operatorname{Re}(s) > 1\}$全域で

$$
\int_1^{\infty} \bigl(\psi(x) - x\bigr)x^{-s - 1}\,dx = H(s)
$$

が成立する。

次に$H(s)$の極を確定する。<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (3)より$h(s) := (s - 1)\zeta(s)$は$\Omega_0$上で正則かつ$h(1) = 1$である。実軸右側から<!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref--> (2)で$\frac{h(s) - 1}{s - 1} = \zeta(s) - \frac{1}{s - 1} = \gamma_{\mathrm{E}} + O(s - 1)$（$s \to 1+$）を計算し、$h$の正則性（<!--ref:complex-powers#def-5-2|第{n}章 定義 {n}.2-->[第5章 定義 5.2](./ch05-holomorphic-and-complex-powers.md#def-5-2)<!--/ref-->）により複素微分へ一致させると$h'(1) = \gamma_{\mathrm{E}}$を得る。よって$s \to 1$で$-\frac{\zeta'(s)}{\zeta(s)} = \frac{1}{s - 1} - \frac{h'(s)}{h(s)} = \frac{1}{s - 1} - \gamma_{\mathrm{E}} + O(s - 1)$となり、$\frac{1}{s} = 1 - (s - 1) + O((s - 1)^2)$を掛けて

$$
\begin{aligned}
-\frac{\zeta'(s)}{s\zeta(s)}
&= \left(\frac{1}{s - 1} - \gamma_{\mathrm{E}} + O(s - 1)\right) \\
&\quad \times \bigl(1 - (s - 1) + O((s - 1)^2)\bigr) \\
&= \frac{1}{s - 1} - (1 + \gamma_{\mathrm{E}}) + O(s - 1)
\end{aligned}
$$

を得る。これより$H(s) = -(1 + \gamma_{\mathrm{E}}) + O(s - 1)$（$s \to 1$）となるから、<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref--> (1)より$s = 1$は$H(s)$の除去可能特異点である。

また$\sigma > 1$では$\zeta(\sigma) > 1 > 0$、$\sigma \in (0, 1)$では<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (2)より$\zeta(\sigma) < 0$であるため、**$H(s)$は正の実軸$(0, \infty)$上に極をもたない**。他方、任意の非自明零点$\rho \in Z_\xi$は<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (2), (3)（閉帯への閉じ込め・$\operatorname{Im}(\rho) \ne 0$と対称性$\rho \mapsto 1 - \rho$）および<!--ref:pnt#thm-25-1|第{n}章 定理 {n}.1-->[第25章 定理 25.1](./ch25-pnt-and-classical-wall.md#thm-25-1)<!--/ref--> (1)より$0 < \operatorname{Re}(\rho) < 1$かつ$\operatorname{Im}(\rho) \ne 0$を満たし、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (2)より$H(s)$は$s = \rho$に留数$-\frac{\operatorname{ord}_\rho(\zeta)}{\rho} \ne 0$の単純極をもつ。

**(1)** 任意の$\varepsilon > 0$を固定し、中点$\theta := \frac{\max(0, \Theta - \varepsilon) + \Theta}{2}$をとる。$\Theta \ge \frac{1}{2} > 0$ゆえ$0 < \theta < \Theta \le 1$（とくに$\theta \in (0, 1)$）かつ$\theta > \Theta - \varepsilon$が成り立つ。上限$\Theta$の定義と$Z_\xi \ne \emptyset$（<!--ref:zeros#thm-16-3|第{n}章 定理 {n}.3-->[第16章 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref-->）より、$\operatorname{Re}(\rho_0) > \theta$を満たす零点$\rho_0 \in Z_\xi$が存在する。

2つの実数値関数$B_\pm(x) := \pm\bigl(\psi(x) - x\bigr) \in \mathrm{PC}_{\mathrm{loc}}([1, \infty))$に対し、そのメリン型積分は$\operatorname{Re}(s) > 1$で絶対収束し$\pm H(s)$に一致する。$\pm H(s)$は$\{\operatorname{Re}(s) > \theta\}$上で有理型であり$(\theta, \infty)$上に極をもたないが、$s = \rho_0$に極をもつ。よって<!--ref:smoothed-reduction#cor-31-1|系 {n}.1-->[系 31.1](#cor-31-1)<!--/ref--> (3)の対偶により、どのような$C > 0$と$X_0 \ge 1$に対しても$B_+(x) > C x^\theta$となる$x = x_+ \ge X_0$と$B_-(x) > C x^\theta$となる$x = x_- \ge X_0$がともに存在する。

$x \ge 1$では$\theta > \Theta - \varepsilon$より$x^\theta \ge x^{\Theta - \varepsilon}$であるから、$\psi(x_+) - x_+ > C x_+^{\Theta - \varepsilon}$および$\psi(x_-) - x_- < -C x_-^{\Theta - \varepsilon}$が成り立ち、

$$
\begin{aligned}
\limsup_{x \to \infty}\frac{\psi(x) - x}{x^{\Theta - \varepsilon}} &= +\infty > 0, \\
\liminf_{x \to \infty}\frac{\psi(x) - x}{x^{\Theta - \varepsilon}} &= -\infty < 0
\end{aligned}
$$

を得る。

**(2)** **(Z) $\iff$ ($\mathrm{E}_\psi$)**は<!--ref:pnt#thm-25-3|第{n}章 定理 {n}.3-->[第25章 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->であり、**($\mathrm{E}_\psi$) $\implies$ ($\mathrm{U}_\pm$)**は$(\log x)^2 = O_\varepsilon(x^\varepsilon)$から従う。逆向きに、もし$\Theta > \Theta_0$なら$\varepsilon := \frac{\Theta - \Theta_0}{3} > 0$とおくと$\Theta_0 + \varepsilon = \Theta - 2\varepsilon$となるため、($\mathrm{U}_+$)では$\limsup_{x \to \infty}\frac{\psi(x) - x}{x^{\Theta - \varepsilon}} \le 0$、($\mathrm{U}_-$)では$\liminf_{x \to \infty}\frac{\psi(x) - x}{x^{\Theta - \varepsilon}} \ge 0$となっていずれも(1)に反する。$\blacksquare$

ここで歴史的な定理との関係を正確に切り分ける。<!--ref:smoothed-reduction#thm-31-2|定理 {n}.2-->[定理 31.2](#thm-31-2)<!--/ref--> (1)は$\psi(x) - x$の符号逆転を無条件に示すが、ここから$\pi(x) - \operatorname{li}(x)$の符号逆転が直ちに従うわけではない。

その理由は$\psi(x)$と$\vartheta(x) = \sum_{p \le x}\log p$の差にある。<!--ref:prime-map#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-chebyshev-and-prime-error.md#lem-2-1)<!--/ref--> (1)より$x \ge 4$で$\psi(x) - \vartheta(x) = \vartheta(\sqrt{x}) + \sum_{3 \le k \le \log_2 x}\vartheta(x^{1/k})$と分解され、素数定理（<!--ref:pnt#thm-25-2|第{n}章 定理 {n}.2-->[第25章 定理 25.2](./ch25-pnt-and-classical-wall.md#thm-25-2)<!--/ref-->）より第1項は$\vartheta(\sqrt{x}) \sim \sqrt{x}$、3乗以上の和はチェビシェフ評価$\vartheta(y) = O(y)$と項数$O(\log x)$から$O(x^{1/3}\log x) = o(\sqrt{x})$となる。ゆえに**素数2乗項から平方根規模の正の偏りが生じ**<!--mn:mn-31-6-->、$\psi(x) - \vartheta(x) \sim \sqrt{x}$が成り立つ。

::: margin mn-31-6 | 素数2乗項の正バイアス | 素数2乗項から平方根規模の正の偏りが生じ
素数冪を数える$\psi(x)$は、素数だけを数える$\vartheta(x)$より素数の2乗の分だけ約$\sqrt{x}$大きくなります。したがって$\vartheta(x) - x$は$\psi(x) - x$より約$\sqrt{x}$だけ下にずれており、これが$\pi(x) < \operatorname{li}(x)$が非常に大きな$x$まで続く背景です。
:::

もし$\Theta = \frac{1}{2}$であれば、<!--ref:smoothed-reduction#thm-31-2|定理 {n}.2-->[定理 31.2](#thm-31-2)<!--/ref--> (1)の$\psi(x) - x = \Omega_\pm(x^{1/2 - \varepsilon})$で保証された下界の尺度$x^{1/2 - \varepsilon}$が$\psi(x) - \vartheta(x) \sim \sqrt{x}$の規模を下回るため、この評価だけからは$\vartheta(x) - x$が正になることを保証できない。実際、**ヤン・ビュテ**（Jan Büthe）[`[But18]`](../references/bibliography.md#bib-but18)はオフセット付き$\operatorname{Li}(x)$ではなく標準の主値対数積分$\operatorname{li}(x)$に対し、$2 \le x \le 10^{19}$のすべてで$\pi(x) < \operatorname{li}(x)$を検証している。

$\pi(x) - \operatorname{li}(x)$が無限回符号を変えるという事実は、1914年に**ジョン・エデンサー・リトルウッド**（John Edensor Littlewood）が原論文[`[Lit1914]`](../references/bibliography.md#bib-lit1914)において

$$
\pi(x) - \operatorname{li}(x) = \Omega_\pm\!\left(\frac{\sqrt{x}}{\log x}\log\log\log x\right) \qquad (x \to \infty)
$$

を証明して初めて確立された。本書ではこの評価を[`[Lit1914]`](../references/bibliography.md#bib-lit1914)からの**引用**として扱う（なおこの振動スケール$\frac{\sqrt{x}}{\log x}\log\log\log x$は$\pi(x)$側の基準$\frac{\sqrt{x}}{\log x}$に$\log\log\log x$を掛けたものであり、$\psi - \vartheta$で比較した$\sqrt{x}$そのものと混同しないこと；<!--ex:smoothed-reduction#exr-31-2|問題 {n}.2-->[問題 31.2](../exercises/ex31.md#exr-31-2)<!--/ex-->参照）。

---

<a id="sec-31-3"></a>
## §31.3 平滑化素数冪和と片側上界

::: prereq
### アーベルの部分和分・チェビシェフ評価とオイラー定数$\gamma_{\mathrm{E}}$ | <!--ref:arithmetic-abel#thm-1-3|第{n}章 §{n}.3 定理 {n}.3-->[第1章 §1.3 定理 1.3](./ch01-arithmetic-and-abel-summation.md#thm-1-3)<!--/ref-->・<!--ref:prime-map#thm-2-2|第{n}章 §{n}.2 定理 {n}.2-->[第2章 §2.2 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->・<!--ref:zeta-wall#thm-4-3|第{n}章 §{n}.3 定理 {n}.3-->[第4章 §4.3 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref-->
部分和分公式、$\psi(t) = O(t)$、および$0 < \gamma_{\mathrm{E}} < 1$。

### パラメータ付き広義積分と$-\zeta'(s)/\zeta(s)$のディリクレ級数 | <!--ref:identity-continuation#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|§{n}.4 定理 {n}.5-->[§7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->
広義積分の正則性・高階微分、および$\operatorname{Re}(s) > 1$における$-\zeta'(s)/\zeta(s) = \sum_{n=1}^\infty \Lambda(n)n^{-s}$の絶対収束。

### 除去可能特異点と留数公式・対数微分の留数 | <!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->・<!--ref:residues#prop-8-1|命題 {n}.1-->[命題 8.1](./ch08-laurent-series-and-residues.md#prop-8-1)<!--/ref-->・<!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->
除去可能特異点の補完、単純極の留数公式、および$-\zeta'(s)/\zeta(s)$の極と留数。

### $\zeta(s)$の特殊値・零点と素数定理 | <!--ref:continuation#thm-12-2|第{n}章 §{n}.3 定理 {n}.2-->[第12章 §12.3 定理 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-2)<!--/ref-->・<!--ref:functional-equation#thm-13-1|第{n}章 §{n}.1 定理 {n}.1-->[第13章 §13.1 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref-->・<!--ref:zeros#thm-16-1|第{n}章 §{n}.1 定理 {n}.1-->[第16章 §16.1 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->・<!--ref:explicit-formula#lem-23-1|第{n}章 §{n}.1 補題 {n}.1-->[第23章 §23.1 補題 23.1](./ch23-explicit-formula-and-spectrum.md#lem-23-1)<!--/ref-->・<!--ref:pnt#thm-25-2|第{n}章 §{n}.2 定理 {n}.2-->[第25章 §25.2 定理 25.2](./ch25-pnt-and-classical-wall.md#thm-25-2)<!--/ref-->
$\zeta(0) = -\frac{1}{2}$、負の偶数$-2k$の単純零点性、$(0, 1)$の$\zeta(\sigma) < 0$、$\zeta'(0)/\zeta(0) = \log(2\pi)$、および誤差項付き素数定理。

### 級数と広義積分の項別交換・メリン変換 | <!--ref:improper-schwartz#cor-17-1|第{n}章 §{n}.2 系 {n}.1-->[第17章 §17.2 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->・<!--ref:mellin#def-20-1|第{n}章 §{n}.1 定義 {n}.1-->[第20章 §20.1 定義 20.1](./ch20-mellin-transform-and-smoothing.md#def-20-1)<!--/ref-->
絶対収束級数と広義リーマン積分の交換、およびメリン変換。

### 片側上界の無極性判定と$s = 1$まわりの展開 | <!--ref:smoothed-reduction#cor-31-1|§{n}.1 系 {n}.1-->[§31.1 系 31.1](#cor-31-1)<!--/ref-->・<!--ref:smoothed-reduction#thm-31-2|§{n}.2 定理 {n}.2-->[§31.2 定理 31.2](#thm-31-2)<!--/ref-->
十分大きな$x$での片側上界から有理型積分の無極性を導く判定法、および$-\frac{\zeta'(s)}{s\zeta(s)} = \frac{1}{s - 1} - (1 + \gamma_{\mathrm{E}}) + O(s - 1)$（$s \to 1$）。
:::

<!--ref:smoothed-reduction#thm-31-2|定理 {n}.2-->[定理 31.2](#thm-31-2)<!--/ref-->は不連続な階段関数$\psi(x)$を扱ったが、<!--ch:mellin-->[第20章](./ch20-mellin-transform-and-smoothing.md)<!--/ch-->で見た通り指示関数のメリン変換$\frac{1}{s}$は垂直線上の減衰が遅く、<!--ch:theta-lifts..main-inequality-->[第41章](../outline.md#ch-theta-lifts)〜[第44章](../outline.md#ch-main-inequality)<!--/ch-->の解析的評価に乗りにくい。そこで$(y)_+ := \max(y, 0)$を用い、連続かつ折れ線状の重み$\bigl(\frac{x}{n} - 1\bigr)_+$による**平滑化素数冪和**

$$
S_1(x) := \sum_{n = 1}^{\infty} \Lambda(n)\left(\frac{x}{n} - 1\right)_+
$$

を導入する。<!--ref:smoothed-reduction#sec-31-3|§{n}.3-->[§31.3](#sec-31-3)<!--/ref-->〜<!--ref:smoothed-reduction#sec-31-5|§{n}.5-->[§31.5](#sec-31-5)<!--/ref-->の構成は、**マイケル・ルビンスタイン**（Michael Rubinstein）の解説[`[Rub26]`](../references/bibliography.md#bib-rub26) ゼータ版 Part II §1に基づく。

小さな値で確かめると、$0 < x \le 2$では$S_1(x) = 0$であり、$x = 3, 4$では

$$
\begin{aligned}
S_1(3)
&= \Lambda(2)\left(\frac{3}{2} - 1\right)
= \frac{1}{2}\log 2 \approx 0.3466, \\
S_1(4)
&= \Lambda(2) + \frac{1}{3}\Lambda(3)
= \log 2 + \frac{1}{3}\log 3 \approx 1.0594
\end{aligned}
$$

と連続に繋がる。また$x > 1$のとき$f(t) = \frac{x}{t} - 1 \in C^1([1, x])$にアーベルの部分和分（<!--ref:arithmetic-abel#thm-1-3|第{n}章 定理 {n}.3-->[第1章 定理 1.3](./ch01-arithmetic-and-abel-summation.md#thm-1-3)<!--/ref--> (2)）を適用すると、

$$
\begin{aligned}
S_1(x)
&= \sum_{1 \le n \le x} \Lambda(n)\left(\frac{x}{n} - 1\right) \\
&= x \int_1^x \frac{\psi(t)}{t^2}\,dt
\end{aligned}
$$

となり、$x = 1$でも両辺は$0$となって直接成り立つ。$\psi(t)$から主項$t$を分けると$x\int_1^x \frac{dt}{t} = x\log x$が現れ、誤差項付き素数定理（<!--ref:pnt#thm-25-2|第{n}章 定理 {n}.2-->[第25章 定理 25.2](./ch25-pnt-and-classical-wall.md#thm-25-2)<!--/ref-->）と<!--ex:smoothed-reduction#exr-31-3|問題 {n}.3-->[問題 31.3](../exercises/ex31.md#exr-31-3)<!--/ex-->で確認する通り$x\int_1^\infty \frac{\psi(t) - t}{t^2}\,dt = -(1 + \gamma_{\mathrm{E}})x$が1次項として分離される。

<a id="def-31-2"></a>
> **定義 31.2（平滑化残差$G(x)$とそのメリン変換$F(s)$）**
> 1. すべての実数$x \ge 1$に対して、平滑化素数冪和の残差$G(x)$を
>
>    $$
>    G(x) := \sum_{n = 1}^{\infty} \Lambda(n)\left(\frac{x}{n} - 1\right)_+ - x\log x + (1 + \gamma_{\mathrm{E}})x
>    $$
>
>    と定め、対数座標$u \ge 0$（$x = e^u$）における関数を$g(u) := G(e^u)$とおく。
> 2. 複素平面$\mathbb{C}$上の有理型関数$F(s)$を
>
>    $$
>    F(s) := -\frac{\zeta'(s)}{\zeta(s)\,s(s - 1)} - \frac{1}{(s - 1)^2} + \frac{1 + \gamma_{\mathrm{E}}}{s - 1}
>    $$
>
>    と定める（除去可能特異点での正則補完を含む）。

この重みには2つの利点がある。第1に、コンパクト台の滑らかな試験関数のメリン変換は零点をもつ場合があるのに対し、本核$\frac{1}{s(s - 1)}$（$s = 0, 1$に単純極をもつ有理型関数）は**複素平面上に零点を1つももたず**<!--mn:mn-31-7-->、非自明零点の極を取りこぼさない。第2に、固定した垂直線$\operatorname{Re}(s) = \sigma$上で$\lvert t\rvert \to \infty$のとき$\frac{1}{s(s - 1)} = O_\sigma(\lvert t\rvert^{-2})$で減衰する。

::: margin mn-31-7 | 零点を持たない核の利点 | 複素平面上に零点を1つももたず
一般の滑らかな重み$w$では、そのメリン変換$\widetilde{w}(s)$が非自明零点$\rho$で偶然$0$になる（$\widetilde{w}(\rho) = 0$）とき極が消えて検出できません。$\frac{1}{s(s - 1)}$は$\mathbb{C}$上に零点を持たないため、非自明零点の極がすべて残ります。
:::

<a id="lem-31-1"></a>
> **補題 31.1（$G(x)$の上界・メリン変換表示および$F(s)$の極・留数）**
> 1. **連続性と初等的上界**
>    $G(x)$は$[1, \infty)$上の実数値連続関数であり、すべての$x \ge 1$で$\lvert G(x)\rvert \le 4x^2$（したがってすべての$u \ge 0$で$\lvert g(u)\rvert \le 4e^{2u}$）を満たす。
> 2. **メリン変換と高階導関数表示**
>    $\{\operatorname{Re}(s) > 1\}$上で広義積分は絶対収束し、
>
>    $$
>    \begin{aligned}
>    F(s)
>    &= \int_1^{\infty} G(x)\,x^{-s - 1}\,dx \\
>    &= \int_0^{\infty} g(u)\,e^{-su}\,du
>    \end{aligned}
>    $$
>
>    が成り立つ。さらに任意の非負整数$j \in \mathbb{Z}_{\ge 0}$と$\operatorname{Re}(s) > 1$（とくに<!--ref:smoothed-reduction#sec-31-4|§{n}.4-->[§31.4](#sec-31-4)<!--/ref-->・<!--ref:smoothed-reduction#sec-31-5|§{n}.5-->[§31.5](#sec-31-5)<!--/ref-->で用いる$\operatorname{Re}(s) > 2$）に対し、
>
>    $$
>    A_j(s) := \frac{(-1)^j F^{(j)}(s)}{j!} = \int_0^{\infty} g(u)\,\frac{u^j e^{-su}}{j!}\,du
>    $$
>
>    が絶対収束積分として成り立つ（$j = 0$のときは$u^0 := 1$とし$A_0(s) = F(s)$）。
> 3. **$s = 1$の極相殺と全平面の極・留数構造**
>    $F(s)$は$s = 1$に除去可能特異点をもち正則に延長され、**正の実軸$(0, \infty)$上に極をもたない**。$\mathbb{C}$における$F(s)$の真の極の集合は
>
>    $$
>    P_F = Z_\xi \cup \{0\} \cup \{-2k : k \in \mathbb{N}\}
>    $$
>
>    に等しく、すべて**単純極**であって、その留数は次で与えられる：
>    - 各非自明零点$\rho \in Z_\xi$（重複度$m_\rho := \operatorname{ord}_\rho(\zeta) \ge 1$）で$\operatorname{Res}_{s = \rho} F(s) = \frac{m_\rho}{\rho(1 - \rho)} \ne 0$。
>    - 原点$s = 0$で$\operatorname{Res}_{s = 0} F(s) = \frac{\zeta'(0)}{\zeta(0)} = \log(2\pi) > 0$。
>    - 各負の偶数$s = -2k$（$k \in \mathbb{N}$）で$\operatorname{Res}_{s = -2k} F(s) = -\frac{1}{2k(2k + 1)} \ne 0$。
>
>    とくに$\theta > 0$のとき、$\{\operatorname{Re}(s) > \theta\}$における$F(s)$の極は$\operatorname{Re}(\rho) > \theta$を満たす非自明零点$\rho \in Z_\xi$のみである。

**証明.** **(1)** 任意の$[1, X]$上では$n > X$の項が$0$ゆえ$S_1(x)$は有限和であり、$G$は$[1, \infty)$上連続である。すべての$n \ge 2$で$0 \le \Lambda(n) \le \log n < n$ゆえ、$x \ge 1$で

$$
\begin{aligned}
0 \le S_1(x)
&\le \sum_{2 \le n \le x} n\left(\frac{x}{n} - 1\right) \\
&\le x\lfloor x\rfloor \le x^2
\end{aligned}
$$

が成り立つ。$x \ge 1$で$0 \le x\log x < x^2$、また$0 < \gamma_{\mathrm{E}} < 1$（<!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref--> (2)）より$0 < (1 + \gamma_{\mathrm{E}})x < 2x^2$ゆえ、$\lvert G(x)\rvert \le 4x^2$すなわち$\lvert g(u)\rvert \le 4e^{2u}$を得る。

**(2)** $\sigma := \operatorname{Re}(s) > 1$をとる。各$n \ge 2$で$(x/n - 1)_+$は$x \le n$で$0$ゆえ、

$$
\begin{aligned}
\int_1^{\infty} \left(\frac{x}{n} - 1\right)_+ x^{-s - 1}\,dx
&= \int_n^{\infty} \left(\frac{x}{n} - 1\right) x^{-s - 1}\,dx \\
&= \left[\frac{x^{1 - s}}{n(1 - s)} - \frac{x^{-s}}{-s}\right]_n^{\infty} \\
&= \frac{n^{-s}}{s(s - 1)}
\end{aligned}
$$

である。また絶対値を付けた各項の積分は$\frac{\Lambda(n)}{\sigma(\sigma - 1)n^\sigma}$となり、<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (2)より$n$に関する和が収束して$\sum_{n=1}^\infty \Lambda(n)n^{-s} = -\frac{\zeta'(s)}{\zeta(s)}$が成り立つため、<!--ref:improper-schwartz#cor-17-1|第{n}章 系 {n}.1-->[第17章 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->より和と積分を交換して

$$
\int_1^{\infty} S_1(x)\,x^{-s - 1}\,dx = -\frac{\zeta'(s)}{\zeta(s)\,s(s - 1)}
$$

を得る。

主項側は部分積分により

$$
\begin{aligned}
\int_1^{\infty} (-x\log x)\,x^{-s - 1}\,dx
&= -\frac{1}{(s - 1)^2}, \\
\int_1^{\infty} (1 + \gamma_{\mathrm{E}})x\cdot x^{-s - 1}\,dx
&= \frac{1 + \gamma_{\mathrm{E}}}{s - 1}
\end{aligned}
$$

となるから、足し合わせて置換$x = e^u$（$dx/x = du$）を行えば$F(s) = \int_1^\infty G(x)x^{-s - 1}\,dx = \int_0^\infty g(u)e^{-su}\,du$を得る。

さらにチェビシェフ評価$\psi(t) = O(t)$と$S_1(x) = x\int_1^x \psi(t)t^{-2}\,dt$から$S_1(x) = O(x\log x + x)$、ゆえに$\lvert g(u)\rvert \le C_0(1 + u)e^u$（$u \ge 0$）が成り立つ。$\{\operatorname{Re}(s) > 1\}$内の任意の非空コンパクト集合$K$に対し$\sigma_0 := \min_{s \in K}\operatorname{Re}(s) > 1$とおくと、すべての$s \in K$（とくに$\operatorname{Re}(s) \ge \sigma_0 > 1$）と$j \in \mathbb{Z}_{\ge 0}$で

$$
\left\lvert g(u)\frac{u^j e^{-su}}{j!}\right\rvert
\le C_0(1 + u)\frac{u^j}{j!}\,e^{-(\sigma_0 - 1)u}
$$

が$[0, \infty)$上で可積分である。よって<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->より、任意の$j \in \mathbb{Z}_{\ge 0}$と$\operatorname{Re}(s) > 1$で積分記号下微分により$A_j(s)$の表示が絶対収束積分として成り立つ。

**(3)** <!--ref:smoothed-reduction#thm-31-2|定理 {n}.2-->[定理 31.2](#thm-31-2)<!--/ref-->の証明で導いた$s = 1$まわりの展開

$$
-\frac{\zeta'(s)}{s\zeta(s)} = \frac{1}{s - 1} - (1 + \gamma_{\mathrm{E}}) + O(s - 1) \qquad (s \to 1)
$$

を$s - 1$で割ると、$s = 1$の穿孔近傍で

$$
-\frac{\zeta'(s)}{\zeta(s)\,s(s - 1)}
= \frac{1}{(s - 1)^2} - \frac{1 + \gamma_{\mathrm{E}}}{s - 1} + O(1) \qquad (s \to 1)
$$

となり主要部が確定する。<!--ref:smoothed-reduction#def-31-2|定義 {n}.2-->[定義 31.2](#def-31-2)<!--/ref-->の第2・第3項により**主部の2次と1次の項がそれぞれ消える**<!--mn:mn-31-8-->ため、$F(s) = O(1)$（$s \to 1$）となり、<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref--> (1)より$s = 1$は除去可能特異点となる。

::: margin mn-31-8 | 主部の相殺の仕組み | 主部の2次と1次の項がそれぞれ消える
核に$1/(s - 1)$があるために$-\zeta'(s)/(s\zeta(s))$の単純極が$s = 1$で2位の極になり、主要部に$(s - 1)^{-2}$の項と$(s - 1)^{-1}$の項が現れます。主部の2次の項を消す$-1/(s - 1)^2$が$G(x)$の$-x\log x$に対応し、1次の項を消す$+\frac{1 + \gamma_{\mathrm{E}}}{s - 1}$が$+(1 + \gamma_{\mathrm{E}})x$に対応しています。
:::

他の極候補を点検する。正の実軸$\sigma \in (0, \infty) \setminus \{1\}$では$\zeta(\sigma) \ne 0$かつ正則で$s(s - 1) \ne 0$ゆえ極はない。原点$s = 0$では$\zeta(0) = -\frac{1}{2} \ne 0$（<!--ref:continuation#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-2)<!--/ref--> (1)）と$\frac{\zeta'(0)}{\zeta(0)} = \log(2\pi) > 0$（<!--ref:explicit-formula#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-explicit-formula-and-spectrum.md#lem-23-1)<!--/ref--> (1)）より単純極で、<!--ref:residues#prop-8-1|第{n}章 命題 {n}.1-->[第8章 命題 8.1](./ch08-laurent-series-and-residues.md#prop-8-1)<!--/ref--> (2)から$\operatorname{Res}_{s = 0} F(s) = \frac{\zeta'(0)}{\zeta(0)} = \log(2\pi) > 0$である。

負の偶数$s = -2k$（$k \in \mathbb{N}$）は<!--ref:functional-equation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref--> (2)より$\zeta$の単純零点ゆえ$F$の単純極で、留数は$\frac{-1}{(-2k)(-2k - 1)} = -\frac{1}{2k(2k + 1)} \ne 0$となる。各非自明零点$\rho \in Z_\xi$（$\rho \notin \{0, 1\}$）も同様に単純極で、留数は$-\frac{m_\rho}{\rho(\rho - 1)} = \frac{m_\rho}{\rho(1 - \rho)} \ne 0$である。それ以外の点では$F$は正則である。$\blacksquare$

<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref-->と<!--ref:smoothed-reduction#cor-31-1|系 {n}.1-->[系 31.1](#cor-31-1)<!--/ref--> (3)を合わせると、十分大きなすべての$x$における$G(x)$の片側上界から無零点性が直ちに従う。

<a id="prop-31-1"></a>
> **命題 31.1（十分大きなすべての$x$における$G(x)$の片側上界からの無零点帰着）**
> 定数$\theta \in (0, 1)$、$C > 0$、$X_0 \ge 1$が存在して、**すべての実数$x \ge X_0$**に対して片側上界
>
> $$
> G(x) \le C x^\theta
> $$
>
> が成り立つならば、$\zeta(s)$は開半平面$\{\operatorname{Re}(s) > \theta\}$に零点をもたない（$\Theta \le \theta$）。とくに$\theta = \frac{1}{2}$で成り立つか、または任意の$\theta \in (\frac{1}{2}, 1)$ごとに（定数$C = C_\theta > 0$および$X_0 = X_{0,\theta} \ge 1$は$\theta$に応じて変わってよい）成り立てば、リーマン予想（$\Theta = \frac{1}{2}$）が従う。

**証明.** <!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (1)〜(3)より、実数値関数$G \in \mathrm{PC}_{\mathrm{loc}}([1, \infty))$のメリン型積分$F(s)$は$\{\operatorname{Re}(s) > 1\}$で絶対収束し、$\{\operatorname{Re}(s) > \theta\}$上の有理型関数へ解析接続され、実軸$(0, \infty)$とくに$(\theta, \infty)$上に極をもたない。よって<!--ref:smoothed-reduction#cor-31-1|系 {n}.1-->[系 31.1](#cor-31-1)<!--/ref--> (3)により$F(s)$は$\{\operatorname{Re}(s) > \theta\}$に極をもたず、<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (3)と合わせて$\{\operatorname{Re}(s) > \theta\}$に$\zeta(s)$の零点は存在しない。$\blacksquare$

ここで2026年の証明に関する2系統の違いを区別する。ルビンスタインの解説[`[Rub26]`](../references/bibliography.md#bib-rub26) ゼータ版 Part II §1で扱われる原版の枠組みでは、無零点性を導く入力として全区間$[X_0, \infty)$での評価までは要求せず、任意に大きい$Y$に対する**長い窓区間$[Y, Y^{3/2}]$内のすべての実数$x$**での片側上界を示せば十分であるという帰着をとる。この帰着の仮定では窓の外における$C x^\theta - G(x)$の非負性を仮定しないため、<!--ref:smoothed-reduction#prop-31-1|命題 {n}.1-->[命題 31.1](#prop-31-1)<!--/ref-->を直接使うことはできず、次節以降の高階微分法が必要になる。

これに対し、**ルーク・サーナウ**（Luke Sernau）らによる短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（<!--ch:dirichlet-grh,main-inequality-->[第34章](../outline.md#ch-dirichlet-grh)・[第44章](../outline.md#ch-main-inequality)<!--/ch-->で扱う）は十分大きなすべての$x$で片側上界を用いるものの、対象は$G(x)$と異なる残差$R_q(x)$であり、レベル$q = 18480 q'$の指標和に対する実二次指標・零点密度・実極の処理を伴う別の議論をとる。<!--ref:smoothed-reduction#prop-31-1|命題 {n}.1-->[命題 31.1](#prop-31-1)<!--/ref-->は正値性を使う原理の類似を示す基本形にすぎず、これだけで短縮版GRHの証明が閉じるわけではない。

---

<a id="sec-31-4"></a>
## §31.4 長い窓と積分の集中

::: prereq
### オイラーのガンマ積分 | <!--ref:gamma-function#lem-11-1|第{n}章 §{n}.1 補題 {n}.1-->[第11章 §11.1 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->
$a > 0,\ j \in \mathbb{Z}_{\ge 0}$に対する置換$t = au$による積分値$\int_0^\infty \frac{u^j e^{-au}}{j!}\,du = a^{-(j + 1)}$。

### 平滑化残差$G(x)$の高階導関数表示と$F(s)$の極・留数 | <!--ref:smoothed-reduction#def-31-2|§{n}.3 定義 {n}.2-->[§31.3 定義 31.2](#def-31-2)<!--/ref-->・<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref-->
$g(u) = G(e^u)$に対する$\lvert g(u)\rvert \le 4e^{2u}$、および$A_j(s) = \int_0^\infty g(u)\frac{u^j e^{-su}}{j!}\,du$（$\operatorname{Re}(s) > 1$）。
:::

「ある発散点列$x_k \to \infty$上で$G(x_k) \le C x_k^\theta$」という条件と、「任意に大きい$Y$に対する長い窓区間$[Y, Y^{3/2}]$内のすべての実数$x$で$G(x) \le C x^\theta$」という条件を厳密に区別しよう。単一波モデルで見れば分かるように、$\operatorname{Re}(\rho) > \theta$で大きく振動していても、波が負の谷を向く点列$x_k$だけを選べば点列上の上界は満たされてしまう。したがって窓区間全体の上界は**ある発散点列上での上界とはまったく別物である**<!--mn:mn-31-9-->。

::: margin mn-31-9 | 窓区間と離散点列の差 | ある発散点列上での上界とはまったく別物である
対数座標$u = \log x$で見ると、閉区間$[Y, Y^{3/2}]$は$[U, \frac{3}{2}U]$（$U = \log Y$）に対応し、長さ$\frac{1}{2}U$は$Y \to \infty$とともに無限大へ広がります。これに対し定数比窓$[Y, 2Y]$は対数幅$\log 2$が一定のままなので、今回の高階微分の証明はそのままでは通りません。
:::

直観を確かめるため、<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (3)に現れた単純零点$\rho$での$F(s)$の単純極の留数$\frac{1}{\rho(1 - \rho)}$に着目した単一共役対モデルを見よう。$\rho = \beta + i\tau$と共役$\overline{\rho}$の1対だけを取り出して寄与を$x^{1/2}$で割り、対数座標$u = \log x$で表すと（$\beta \ge \frac{1}{2}$、臨界線上$\beta = \frac{1}{2}$も比較用に許す；$\tau > 0$は教材用の仮値であり、実際の零点の存在を主張しない）

$$
\begin{aligned}
W(u)
&:= 2\exp\!\left(\left(\beta - \frac{1}{2}\right)u\right)\operatorname{Re}\!\left[\frac{\exp(i\tau u)}{\rho(1 - \rho)}\right] \\
&= A(u)\cos(\tau u - \phi)
\end{aligned}
$$

になる（ただし$A(u) := \frac{2\exp((\beta - 1/2)u)}{\lvert\rho(1 - \rho)\rvert}$、$\phi := \arg(\rho(1 - \rho))$）。ここで位相$\tau u - \phi$をもつのは実部をとる前の複素数$\frac{\exp(i\tau u)}{\rho(1 - \rho)}$であり、実数値関数である実部自体に位相があるわけではない。$\cos(\tau u - \phi) = 1$となる点（位相の山）は$\beta > \frac{1}{2}$のとき振幅$A(u)$の単調増加により$W(u)$自体の極大点とはわずかにずれる。下の図解で、この仮想1対モデルの挙動を観察できるが、他の無数の零点や他項の相殺を含む$G(x)$本体の証明ではない。厳密な証明は本節の補題と<!--ref:smoothed-reduction#sec-31-5|§{n}.5-->[§31.5](#sec-31-5)<!--/ref-->で行う。

<a id="fig-31-02"></a>
::: figure fig-31-02 対話型図解 31.2：仮想の零点と片側上界
スライダーやプリセットで仮想零点の実部$\beta \in [0.50, 0.90]$（比較用の$\beta = 0.50$を含む）、教材用仮値の虚部$\tau \in [1.0, 6.0]$、対数窓左端$U \in [6, 40]$を操作する。左図では$u \in [0, 60]$上の振幅包絡線$\log_{10} A(u)$と窓帯$[U, 3U/2]$を示し、右図では線形表示域$[-1.25, 1.5]$上で基準化波$\cos(\tau u - \phi)$と閾値$1/A(u)$（$1.5$を超える区間は上端外の帯で明示）を比べ、窓内の最後の位相の山$u^*$を読み取る（1対モデルの実験であり、$G(x)$本体の主張や<!--ref:smoothed-reduction#thm-31-3|定理 {n}.3-->[定理 31.3](#thm-31-3)<!--/ref-->の証明の代替ではない）。
:::

高階微分$A_j(s) = \int_0^\infty g(u)\frac{u^j e^{-su}}{j!}\,du$（$\operatorname{Re}(s) = \sigma > 2$）はどのように長い窓$[U, \frac{3}{2}U]$を切り出すのか。粗い上界$\lvert g(u)\rvert \le 4e^{2u}$（<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (1)）を当てた優関数の被積分因子$u \mapsto \frac{u^j e^{-(\sigma - 2)u}}{j!}$は$u_* = \frac{j}{\sigma - 2}$で最大となる。そこで階数$j$を$\frac{5}{4}(\sigma - 2)U$に最も近い整数にとれば、この粗い優関数に対するピーク$u_* \approx \frac{5}{4}U$が窓の中央に据わり、全区間$[0, \infty)$の積分値$(\sigma - 2)^{-(j + 1)}$に対する窓外積分の比が$j$に関して指数的に小さく抑えられる。

<a id="lem-31-2"></a>
> **補題 31.2（関数$v e^{1 - v}$によるガンマ積分の指数尾部評価）**
> 関数$\phi(v) := v e^{1 - v}$（$v \ge 0$）を考える。
>
> 1. $\phi(v)$は$[0, 1]$で狭義単調増加、$[1, \infty)$で狭義単調減少であり、$v = 1$で唯一の最大値$\phi(1) = 1$をとる。よって
>
>    $$
>    \eta := \max\!\left(\phi\!\left(\frac{17}{20}\right),\, \phi\!\left(\frac{23}{20}\right)\right)
>    $$
>
>    は$0 < \eta < 1$を満たす絶対定数である。
> 2. 任意の実数$\sigma > 2$と$Y \ge \exp\!\bigl(\frac{12}{\sigma - 2}\bigr)$（$U := \log Y \ge \frac{12}{\sigma - 2}$）に対し、$\frac{5}{4}(\sigma - 2)U$に最も近い整数$j$（半整数では切上げ・切下げのいずれでもよく、$\lvert j - \frac{5}{4}(\sigma - 2)U\rvert \le \frac{1}{2}$かつ$j \ge 15$）をとる。このとき窓外領域$E_U := [0, U) \cup (\frac{3}{2}U, \infty)$上の積分は、$\sigma, Y, j$に依らない絶対定数$K_\eta > 0$および$c := \log\!\bigl(\frac{1 + \eta}{2\eta}\bigr) > 0$（$\frac{2\eta}{1 + \eta} = e^{-c} \in (0, 1)$）により
>
>    $$
>    \int_{E_U} \frac{u^j e^{-(\sigma - 2)u}}{j!}\,du
>    \le \frac{K_\eta}{\sigma - 2}\bigl(e^c(\sigma - 2)\bigr)^{-j}
>    $$
>
>    と評価される。

**証明.** **(1)** $\phi'(v) = (1 - v)e^{1 - v}$より、$0 < v < 1$で増加、$v > 1$で減少、$\phi(1) = 1$である。$\frac{17}{20} < 1 < \frac{23}{20}$ゆえ$0 < \eta < 1$であり、$\frac{2\eta}{1 + \eta} < 1$すなわち$c > 0$が従う。

**(2)** $(\sigma - 2)U \ge 12$より$\frac{1}{2} \le \frac{1}{24}(\sigma - 2)U$ゆえ、$\lvert j - \frac{5}{4}(\sigma - 2)U\rvert \le \frac{1}{2}$から

$$
\frac{29}{24}(\sigma - 2)U \le j \le \frac{31}{24}(\sigma - 2)U
$$

を得る（とくに$j \ge \frac{29}{24}\cdot 12 = 14.5$より$j \ge 15$）。変数変換$v := \frac{(\sigma - 2)u}{j}$（$du = \frac{j}{\sigma - 2}\,dv$）を行うと、窓の両端の像は

$$
\begin{aligned}
v_1 &:= \frac{(\sigma - 2)U}{j} \le \frac{24}{29} < \frac{17}{20}, \\
v_2 &:= \frac{3(\sigma - 2)U}{2j} \ge \frac{36}{31} > \frac{23}{20}
\end{aligned}
$$

を満たすため、$E_U$の像$V_U := [0, v_1) \cup (v_2, \infty)$は$[0, \frac{17}{20}] \cup [\frac{23}{20}, \infty)$に含まれ、すべての$v \in V_U$で$\phi(v) \le \eta$が成り立つ。

$u^j e^{-(\sigma - 2)u} = \bigl(\frac{j}{e(\sigma - 2)}\bigr)^j \phi(v)^j$と全区間公式$\int_0^\infty \frac{u^j e^{-(\sigma - 2)u}}{j!}\,du = (\sigma - 2)^{-(j + 1)}$（<!--ref:gamma-function#lem-11-1|第{n}章 補題 {n}.1-->[第11章 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->）の比をとると、定数因子が約分され

$$
\frac{\displaystyle \int_{E_U} \frac{u^j e^{-(\sigma - 2)u}}{j!}\,du}{\displaystyle (\sigma - 2)^{-(j + 1)}}
= \frac{\displaystyle \int_{V_U} \phi(v)^j\,dv}{\displaystyle \int_0^{\infty} \phi(v)^j\,dv}
$$

となる。分子は$\int_0^\infty \phi(v)\,dv = e$より$\int_{V_U} \phi(v)^j\,dv \le \eta^{j - 1}\int_0^\infty \phi(v)\,dv = \frac{e}{\eta}\eta^j$と抑えられる。一方$\phi(1) = 1 > \frac{1 + \eta}{2}$と連続性から定数$\delta_\eta \in (0, 1)$を選び、$[1 - \delta_\eta, 1 + \delta_\eta]$上で$\phi(v) \ge \frac{1 + \eta}{2}$とできるため、分母は$2\delta_\eta\bigl(\frac{1 + \eta}{2}\bigr)^j$以上で下から抑えられる。よって$K_\eta := \frac{e}{2\eta\delta_\eta} > 0$とおけば主張を得る。$\blacksquare$

次節ではこの指数尾部評価をコーシーの評価式および極の孤立性と組み合わせ、長い窓区間$[Y, Y^{3/2}]$の上界から無零点性を導く。

---

<a id="sec-31-5"></a>
## §31.5 長い窓から無零点性を導く

::: prereq
### コーシーの評価式（高階導関数の上界） | <!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref-->
閉円板$\overline{D(z_0, r)}$を含む開集合上で正則な関数$f$と$M(r) := \max_{\lvert w - z_0\rvert = r}\lvert f(w)\rvert$に対する$\frac{\lvert f^{(j)}(z_0)\rvert}{j!} \le M(r) r^{-j}$（<!--ref:cauchy-integral#thm-6-5|定理 {n}.5-->[定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (3)）。

### 除去可能特異点と有理型関数の極の孤立性 | <!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->・<!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->
孤立特異点の穿孔近傍で有界な関数の正則補完、およびコンパクト集合と極集合$P_F$の交わりが有限集合であること（<!--ref:argument-products#lem-9-1|補題 {n}.1-->[補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (1)）。

### ガンマ積分と非自明零点の対称性・上限$\Theta$ | <!--ref:gamma-function#lem-11-1|第{n}章 補題 {n}.1-->[第11章 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->・<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->・<!--ref:zeros#def-16-3|定義 {n}.3-->[定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->
ガンマ積分値$\int_0^\infty \frac{u^j e^{-au}}{j!}\,du = a^{-(j + 1)}$、非自明零点の共役対称性、および上限$\Theta$。

### 平滑化残差$G(x)$の性質と窓外の指数尾部評価 | <!--ref:smoothed-reduction#def-31-2|§{n}.3 定義 {n}.2-->[§31.3 定義 31.2](#def-31-2)<!--/ref-->・<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref-->・<!--ref:smoothed-reduction#lem-31-2|§{n}.4 補題 {n}.2-->[§31.4 補題 31.2](#lem-31-2)<!--/ref-->
$\lvert g(u)\rvert \le 4e^{2u}$、高階導関数積分表示$A_j(s)$、極集合$P_F$と非零留数、および<!--ref:smoothed-reduction#lem-31-2|補題 {n}.2-->[補題 31.2](#lem-31-2)<!--/ref-->の窓外評価。
:::

いよいよ長い窓区間$[Y, Y^{3/2}]$の片側上界から$\{\operatorname{Re}(s) > \theta\}$の無零点性を導く主定理を証明する。以下の命題自体は上界を証明するものではなく、「仮定の片側上界が成り立てば無零点性が従う」という含意を未証明の予想なしに確立する帰着定理である。

<a id="thm-31-3"></a>
> **定理 31.3（長い窓区間$[Y, Y^{3/2}]$の片側上界からの無零点帰着）**
> 定数$\theta \in (0, 1)$および同一の定数$C > 0$が存在し、任意に大きい実数$Y$に対して（すなわち任意の$Y_0 \ge 1$に対してある実数$Y \ge Y_0$が存在して）、閉区間$[Y, Y^{3/2}]$に属する**すべての**実数$x \in [Y, Y^{3/2}]$につき片側上界
>
> $$
> G(x) \le C x^\theta
> $$
>
> が成り立つと仮定する。このとき、リーマンゼータ関数$\zeta(s)$は開半平面$\{\operatorname{Re}(s) > \theta\}$に零点をもたない（すなわち$\Theta \le \theta$）。とくに$\theta = \frac{1}{2}$で成り立つか、または任意の$\theta \in (\frac{1}{2}, 1)$ごとに（定数$C = C_\theta > 0$は$\theta$に依存してよいが$Y$には依らないとして）成り立てば、リーマン予想（$\Theta = \frac{1}{2}$）が従う。

**証明.** 以下、極の記号は素数$p$と区別して$z, z_*, z', z'', z_1$等で表す。

**ステップ1（正部分$g_+$による$\lvert A_j(\sigma + it)\rvert + A_j(\sigma)$の片側評価）.** 任意の実数$\sigma > 2$、$t \in \mathbb{R}$、$j \in \mathbb{Z}_{\ge 0}$をとる。$\lvert\omega\rvert = 1$なる複素数$\omega$（$A_j(\sigma + it) = 0$なら$\omega = 1$、非零なら$\overline{A_j(\sigma + it)} / \lvert A_j(\sigma + it)\rvert$）を選べば、$\lvert A_j(\sigma + it)\rvert = \operatorname{Re}\bigl(\omega A_j(\sigma + it)\bigr)$となる。$g(u)$と$\frac{u^j e^{-\sigma u}}{j!}$は実数値ゆえ、<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (2)より

$$
\begin{aligned}
\lvert A_j(\sigma + it)\rvert + A_j(\sigma)
&= \int_0^{\infty} g(u)\,\bigl(1 + \operatorname{Re}(\omega e^{-itu})\bigr) \\
&\qquad \times \frac{u^j e^{-\sigma u}}{j!}\,du
\end{aligned}
$$

を得る。ここで$0 \le 1 + \operatorname{Re}(\omega e^{-itu}) \le 2$かつ$g(u) \le g_+(u) := \max(g(u), 0)$（$\ge 0$）であるため、すべての$t \in \mathbb{R}$で

$$
\lvert A_j(\sigma + it)\rvert + A_j(\sigma)
\le 2\int_0^{\infty} g_+(u)\,\frac{u^j e^{-\sigma u}}{j!}\,du
$$

が成り立つ。

**ステップ2（実中心$\sigma > 2$の固定と窓$Y$からの階数$j$の選択）.** <!--ref:smoothed-reduction#lem-31-2|補題 {n}.2-->[補題 31.2](#lem-31-2)<!--/ref--> (2)の絶対定数$c > 0$に対し$e^c(\sigma - 2) > \sigma - \theta$、すなわち$\sigma > 2 + \frac{2 - \theta}{e^c - 1}$を満たす実数$\sigma > 2$を1つ選んで**以後固定**する。

次に仮定より、$\sigma$に応じて$Y \ge \exp\!\bigl(\frac{12}{\sigma - 2}\bigr)$を満たす窓区間$[Y, Y^{3/2}]$（$U := \log Y$）を任意にとり、その窓から決まる<!--ref:smoothed-reduction#lem-31-2|補題 {n}.2-->[補題 31.2](#lem-31-2)<!--/ref--> (2)の整数$j$（$\frac{5}{4}(\sigma - 2)U$に最も近い整数）を選ぶ。ステップ1の右辺を窓内$[U, \frac{3}{2}U]$と窓外$E_U = [0, U) \cup (\frac{3}{2}U, \infty)$に分けて評価しよう。

窓内$u \in [U, \frac{3}{2}U]$（$x = e^u \in [Y, Y^{3/2}]$）では、仮定より$0 \le g_+(u) \le C e^{\theta u}$であるため、$\sigma - \theta > 2 - \theta > 1$と<!--ref:gamma-function#lem-11-1|第{n}章 補題 {n}.1-->[第11章 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->から

$$
\begin{aligned}
\int_U^{\frac{3}{2}U} g_+(u)\,\frac{u^j e^{-\sigma u}}{j!}\,du
&\le C\int_0^{\infty} \frac{u^j e^{-(\sigma - \theta)u}}{j!}\,du \\
&= \frac{C}{(\sigma - \theta)^{j + 1}}
\end{aligned}
$$

を得る。一方、窓外$E_U$は小さい$u$の区間$[0, U)$（$1 \le x < Y$）と大きい$u$の区間$(\frac{3}{2}U, \infty)$の双方を含むが、<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (1)よりすべての$u \ge 0$で$0 \le g_+(u) \le \lvert g(u)\rvert \le 4e^{2u}$が成り立つ。よって<!--ref:smoothed-reduction#lem-31-2|補題 {n}.2-->[補題 31.2](#lem-31-2)<!--/ref--> (2)と$e^c(\sigma - 2) > \sigma - \theta$から

$$
\begin{aligned}
\int_{E_U} g_+(u)\,\frac{u^j e^{-\sigma u}}{j!}\,du
&\le 4\int_{E_U} \frac{u^j e^{-(\sigma - 2)u}}{j!}\,du \\
&\le \frac{4K_\eta}{\sigma - 2}\bigl(e^c(\sigma - 2)\bigr)^{-j} \\
&\le \frac{4K_\eta}{\sigma - 2}(\sigma - \theta)^{-j}
\end{aligned}
$$

が従う。以上をステップ1へ戻せば、同一の$C$と固定した$\sigma$から定まる定数$C_1 := \frac{2C}{\sigma - \theta} + \frac{8K_\eta}{\sigma - 2} > 0$（$Y, j, t$に非依存）に対して

$$
\lvert A_j(\sigma + it)\rvert + A_j(\sigma) \le C_1(\sigma - \theta)^{-j} \qquad (\forall t \in \mathbb{R})
$$

が成り立つ。しかも仮定の$Y$は任意に大きくとれるため、この評価を保ったまま$j \to \infty$と発散させられる。

**ステップ3（背理法と垂直線上の中心移動による一意最近極の構成）.** 背理法により、$\operatorname{Re}(\rho_1) > \theta$を満たす零点$\rho_1 = \beta_1 + i\gamma_1 \in Z_\xi \subset P_F$（$\gamma_1 \ne 0$）が存在すると仮定する。実中心$\sigma > 2$から極集合$P_F$までの距離$\operatorname{dist}(\sigma, P_F) := \inf_{z \in P_F}\lvert\sigma - z\rvert \ge \sigma - 1 > 1$を用い、本証明全体を通じて

$$
R := \min\bigl(\sigma - \theta,\, \operatorname{dist}(\sigma, P_F)\bigr) > 0
$$

とおく。

ステップ4では実中心$\sigma$の無極円板$D(\sigma, R)$と移動中心$s_0$の円板の双方で共通の半径$r \in (d, R)$を使うため、$\operatorname{dist}(s_1, P_F) < R$を満たす点$s_1 = \sigma + it_1$（$t_1 \ne 0$）を選ぶ必要がある。単に$s_1 = \sigma + i\gamma_1$とおくだけでは$\operatorname{dist}(\sigma, P_F) < \sigma - \beta_1$のときに$\operatorname{dist}(s_1, P_F) < R$が保証されないため、$\operatorname{dist}(\sigma, P_F)$と$\sigma - \theta$の大小（等号の場合を含む）で2つに区分して近い極を選ぶ：

- **$\operatorname{dist}(\sigma, P_F) \ge \sigma - \theta$（よって$R = \sigma - \theta$）の場合**
  $t_1 := \gamma_1 \ne 0,\ s_1 := \sigma + it_1$とおけば$\operatorname{dist}(s_1, P_F) \le \lvert s_1 - \rho_1\rvert = \sigma - \beta_1 < \sigma - \theta = R$である。
- **$\operatorname{dist}(\sigma, P_F) < \sigma - \theta$（よって$R = \operatorname{dist}(\sigma, P_F) < \sigma - \theta$）の場合**
  $P_F$の局所有限性（<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (1)）より最短距離$R$は達成され、$\overline{D(\sigma, R)} \cap P_F$は非空な有限集合となる。その任意の元$z$は$\lvert\sigma - z\rvert = R < \sigma - \theta < \sigma$を満たす。ところが$\zeta(s)$は$(0, \infty) \setminus \{1\}$上で非零であり、$s = 1$でも$F(s)$において主部が相殺されているため（<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (3)）、$F$の実軸上の極は$0$と負の偶数$-2k$のみであり$\sigma$からの距離は$\ge \sigma > R$となる。ゆえに$\overline{D(\sigma, R)} \cap P_F$の元はすべて非零の虚部をもち、共役対称性（<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (3)）から虚部$\gamma_1' > 0$の極$z_1 = \beta_1' + i\gamma_1' \in \overline{D(\sigma, R)} \cap P_F$がとれる。そこで$t_1 := \frac{1}{2}\gamma_1' > 0$（$t_1 \ne 0$）、$s_1 := \sigma + it_1$とおけば

  $$
  \begin{aligned}
  \lvert s_1 - z_1\rvert^2
  &= (\sigma - \beta_1')^2 + \left(\frac{\gamma_1'}{2}\right)^2 \\
  &= R^2 - \frac{3}{4}(\gamma_1')^2 < R^2
  \end{aligned}
  $$

  より$\operatorname{dist}(s_1, P_F) < R$が満たされる。

以下、空集合の下限は$+\infty$（$\min(a, +\infty) := a$）と規約する。$P_F$の元はすべて実部$1$以下、$\operatorname{Re}(s_1) = \sigma > 2$ゆえ任意の$z \in P_F$で$\lvert s_1 - z\rvert \ge \sigma - 1 > 1$であり、$\operatorname{dist}(s_1, P_F) < R$と$P_F$の局所有限性から$d_1 := \operatorname{dist}(s_1, P_F) \in (1, R)$が達成され、$S_{\min} := \{z \in P_F : \lvert s_1 - z\rvert = d_1\}$は非空な有限集合となる。

注意として、$P_F$全体では虚部が相異なるとは言えない（例えば負の偶数$-2k$はすべて虚部$0$である）。しかし**$s_1$から等距離$d_1$にある$S_{\min}$の元だけに限れば**、$z' = \beta' + i\gamma',\ z'' = \beta'' + i\gamma'' \in S_{\min}$で$\gamma' = \gamma''$ならば$(\sigma - \beta')^2 = (\sigma - \beta'')^2$かつ$\beta', \beta'' \le 1 < \sigma$より$\beta' = \beta''$となるため、$S_{\min}$の相異なる元の虚部はすべて相異なる。

そこで$S_{\min}$の中で虚部が最大のただ1つの極を$z_* = \beta_* + i\gamma_*$とし、$d_2 := \inf_{z \in P_F \setminus S_{\min}}\lvert s_1 - z\rvert$とおく（空なら$+\infty$、非空なら局所有限性から最小値が達成され$d_2 > d_1$）。$\delta := \frac{1}{3}\min(R - d_1,\, d_2 - d_1) > 0$を選び、中心を垂直線に沿って上へずらした点$s_0 := s_1 + i\delta = \sigma + it_0$（$t_0 := t_1 + \delta$）をとる。この移動によって最近距離$d := \lvert s_0 - z_*\rvert$が$d_1$より縮むとは限らないが、$d < R$を保ったまま$z_*$が唯一の最近極になる：

1. $0 < \sigma - 1 \le d := \lvert s_0 - z_*\rvert \le d_1 + \delta < R \le \sigma - \theta$。
2. 任意の$z = \beta + i\gamma \in S_{\min} \setminus \{z_*\}$では$\delta > 0,\ \gamma < \gamma_*$ゆえ$\lvert s_0 - z\rvert^2 - \lvert s_0 - z_*\rvert^2 = 2\delta(\gamma_* - \gamma) > 0$、すなわち$\lvert s_0 - z\rvert > d$。
3. 任意の$z \in P_F \setminus S_{\min}$でも$\lvert s_0 - z\rvert \ge \lvert s_1 - z\rvert - \delta \ge d_2 - \delta > d_1 + \delta \ge d$。

よって他極までの距離の下限$d' := \inf_{z \in P_F \setminus \{z_*\}}\lvert s_0 - z\rvert$も（空なら$+\infty$、非空なら局所有限性より最小値が達成されて）$d' > d$を満たす。したがって$d < \min(R, d') \le \sigma - \theta$であり、$z_*$を**唯一の最近極として分離できる**<!--mn:mn-31-10-->。

::: margin mn-31-10 | 垂直線上の微調整 | 唯一の最近極として分離できる
もし$s_1$から等距離に複数の極があると、主部を1つ差し引いても同じ円周上に別の極が残ってしまいます。$s_1$から等距離にある極どうしは虚部がすべて異なるため、中心を垂直線$\operatorname{Re}(s) = \sigma$上で上へ$\delta > 0$だけ動かすと、最近距離が$d_1$より縮むとは限りませんが$R$未満を保ったまま、虚部最大の極$z_*$だけが唯一の最近極になります。
:::

**ステップ4（コーシーの評価式による矛盾）.** 半径$r$を$d < r < \min(R, d')$（とくに$d < r < R \le \sigma - \theta$）と固定する。

実中心$\sigma$の周りでは$D(\sigma, R)$内に$F$の極がないため、$F$は$\overline{D(\sigma, r)}$上で正則である。コーシーの評価式（<!--ref:cauchy-integral#thm-6-5|第{n}章 定理 {n}.5-->[第6章 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (3)）より$M_1 := \max_{\lvert w - \sigma\rvert = r}\lvert F(w)\rvert < \infty$に対し$\lvert A_j(\sigma)\rvert \le M_1 r^{-j}$となる。ステップ2の結果（$t = t_0$）と$(\sigma - \theta)^{-j} < r^{-j}$より

$$
\begin{aligned}
\lvert A_j(s_0)\rvert
&\le \bigl(\lvert A_j(s_0)\rvert + A_j(\sigma)\bigr) + \lvert A_j(\sigma)\rvert \\
&\le C_1(\sigma - \theta)^{-j} + M_1 r^{-j} \\
&\le (C_1 + M_1) r^{-j}
\end{aligned}
$$

を得る。

移動中心$s_0$の周りでは、$D(s_0, \min(R, d'))$内の$F$の極は単純極$z_*$のみであり、$\kappa_* := \operatorname{Res}_{s = z_*} F(s) \ne 0$（<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (3)）をとれば$H_*(s) := F(s) - \frac{\kappa_*}{s - z_*}$は$z_*$の穿孔近傍で有界なので<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref--> (1)より$\overline{D(s_0, r)}$上で正則に延びる。再びコーシーの評価式より$M_2 := \max_{\lvert w - s_0\rvert = r}\lvert H_*(w)\rvert < \infty$に対し$\bigl\lvert \frac{(-1)^j H_*^{(j)}(s_0)}{j!}\bigr\rvert \le M_2 r^{-j}$が成り立つ。

一方$\frac{(-1)^j}{j!}\frac{d^j}{ds^j}\bigl(\frac{\kappa_*}{s - z_*}\bigr)\big|_{s = s_0} = \frac{\kappa_*}{(s_0 - z_*)^{j + 1}}$かつ$\lvert s_0 - z_*\rvert = d$であるため、

$$
\begin{aligned}
\frac{\lvert\kappa_*\rvert}{d^{j + 1}}
&= \left\lvert A_j(s_0) - \frac{(-1)^j H_*^{(j)}(s_0)}{j!}\right\rvert \\
&\le \lvert A_j(s_0)\rvert + \left\lvert \frac{(-1)^j H_*^{(j)}(s_0)}{j!}\right\rvert \\
&\le (C_1 + M_1 + M_2) r^{-j}
\end{aligned}
$$

となり、両辺に$r^j$を掛けて

$$
\frac{\lvert\kappa_*\rvert}{d}\left(\frac{r}{d}\right)^j \le C_1 + M_1 + M_2
$$

を得る。定数$\sigma, s_0, d, r, \kappa_*, C_1, M_1, M_2$は窓の規模$Y$に依存しない。ステップ2で示した通り、仮定から任意に大きい$Y$に対応する階数$j$に沿って$j \to \infty$とできるが、$\frac{r}{d} > 1$と$\lvert\kappa_*\rvert > 0$より左辺は$+\infty$へ発散し矛盾する。ゆえに$\Theta \le \theta$が証明された。$\blacksquare$

リーマン予想の成立下（$\Theta = \frac{1}{2} = \theta$）でこの背理法がどこで止まるかを確認すると、すべての非自明零点が$\operatorname{Re}(\rho) = \frac{1}{2}$上にあり$\operatorname{Im}(\rho) \ne 0$かつ$(0, \infty)$に極がないため$R = \sigma - \frac{1}{2}$となる。すると垂直線$\operatorname{Re}(s) = \sigma$上のどの点$s_1$からも極までの距離は$\sigma - \frac{1}{2} = R$以上になり、ステップ3の$d < R$を満たす中心が作れない仕組みになっている。

::: tip ここを覚えておこう（後の章への伏線）：2つの帰着定理の先の活躍
本章で築いた帰着の枠組みは、第IV部後半と第V部へ次のように接続されます。
1. **<!--ch:primes-in-progressions-->[第33章](./ch33-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->のディリクレ算術級数定理**
   実二次指標$\chi$に対して$L(1, \chi) \ne 0$を証明する場面で、非負係数ディリクレ級数と<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref-->を直接適用します。
2. **<!--ch:dirichlet-grh-->[第34章](../outline.md#ch-dirichlet-grh)<!--/ch-->・<!--ch:theta-lifts..main-inequality-->[第41章](../outline.md#ch-theta-lifts)〜[第44章](../outline.md#ch-main-inequality)<!--/ch-->の片側帰着と2026年の証明**
   ルビンスタインの解説[`[Rub26]`](../references/bibliography.md#bib-rub26) ゼータ版 Part II §1・§4.3の枠組みでは、原版の主要不等式（M）から任意に大きい$Y$に対する窓区間$[Y, Y^{3/2}]$全体での$G(x)$の片側上界を引き出し、<!--ref:smoothed-reduction#thm-31-3|定理 {n}.3-->[定理 31.3](#thm-31-3)<!--/ref-->によってリーマン予想へ結びつけます。一方、<!--ch:dirichlet-grh,main-inequality-->[第34章](../outline.md#ch-dirichlet-grh)・[第44章](../outline.md#ch-main-inequality)<!--/ch-->で扱う短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)では、$G(x)$とは異なる関数$R_q(x)$（レベル$q = 18480 q'$の指標和に関する短縮版の主要不等式、および実二次指標・零点密度・実極の処理）に対する別の帰着定理を用います。
:::

---

<a id="sec-31-6"></a>
## §31.6 演習問題

本章の理論を具体例と拡張によって定着させるため、4問を用意した。ヒントと完全な解答は<!--ex:smoothed-reduction|演習問題ページ-->[演習問題ページ](../exercises/ex31.md)<!--/ex-->を参照せよ。

1. **問題 31.1（計算・証明｜★★☆）**
   境界$s = 0$で有限値に収束しつつ正則延長できない非負関数積分の例と、<!--ref:smoothed-reduction#cor-31-1|系 {n}.1-->[系 31.1](#cor-31-1)<!--/ref--> (3)によるメルテンス関数$M(x)$の片側帰着（<!--ex:smoothed-reduction#exr-31-1|問題 {n}.1-->[問題 31.1](../exercises/ex31.md#exr-31-1)<!--/ex-->）。
2. **問題 31.2（証明・対比｜★★☆）**
   $\vartheta(x) - x$の$\Omega_-$振動、$\psi(x) - \vartheta(x) \sim \sqrt{x}$の導出、および$\pi(x) - \operatorname{li}(x)$の符号逆転との違いの検証（<!--ex:smoothed-reduction#exr-31-2|問題 {n}.2-->[問題 31.2](../exercises/ex31.md#exr-31-2)<!--/ex-->）。
3. **問題 31.3（計算・証明｜★★★）**
   $\int_1^\infty \frac{\psi(t) - t}{t^2}\,dt = -(1 + \gamma_{\mathrm{E}})$を用いた$G(x)$の無条件評価、および一般の試験関数$w \in C_c^\infty((0, \infty))$における条件$\widetilde{w}(\rho) \ne 0$の役割（<!--ex:smoothed-reduction#exr-31-3|問題 {n}.3-->[問題 31.3](../exercises/ex31.md#exr-31-3)<!--/ex-->）。
4. **問題 31.4（証明・拡張｜★★★）**
   一般べき乗窓$[Y, Y^{1 + \alpha}]$（$\alpha > 0$）への<!--ref:smoothed-reduction#thm-31-3|定理 {n}.3-->[定理 31.3](#thm-31-3)<!--/ref-->の拡張、および定数比窓$[Y, 2Y]$における本証明の尾部評価の限界と単一波モデルの反例（<!--ex:smoothed-reduction#exr-31-4|問題 {n}.4-->[問題 31.4](../exercises/ex31.md#exr-31-4)<!--/ex-->）。

---

<a id="col-31-01"></a>
::: info 章末余白コラム：ランダウとリトルウッド
#### 1. ランダウの1905年定理と測度論を使わない再構成

非負係数のディリクレ級数が収束軸の実点に特異点をもつという原理は、ランダウの1905年の論文[`[Lan1905]`](../references/bibliography.md#bib-lan1905) p. 536（級数の実特異点に関する該当箇所；後年の著者本人の引用により確認）に遡り、体系書[`[Lan1909]`](../references/bibliography.md#bib-lan1909)やハーディ＝リースの共著[`[HR1915]`](../references/bibliography.md#bib-hr1915)で基本道具となった。

本章の区分的連続関数に対するメリン積分版（<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref--> (2)）と<!--ref:smoothed-reduction#cor-31-1|系 {n}.1-->[系 31.1](#cor-31-1)<!--/ref-->による整理は、標準教科書（[`[Dav00]`](../references/bibliography.md#bib-dav00), [`[IK04]`](../references/bibliography.md#bib-ik04), [`[MV06]`](../references/bibliography.md#bib-mv06)）の論旨を測度論なしで組んだ本書の再構成である。

#### 2. リトルウッドの符号逆転（1914年）と数値限界

ガウス書簡[`[Gau1849]`](../references/bibliography.md#bib-gauss1849)以来、観測範囲では$\pi(x) < \operatorname{li}(x)$が続き、ビュテ[`[But18]`](../references/bibliography.md#bib-but18)は$2 \le x \le 10^{19}$でオフセット付き$\operatorname{Li}(x)$ではなく標準の$\operatorname{li}(x)$について$\pi(x) < \operatorname{li}(x)$を検証した。

これに対しリトルウッドは[`[Lit1914]`](../references/bibliography.md#bib-lit1914)で$\pi(x) - \operatorname{li}(x) = \Omega_\pm\bigl(\frac{\sqrt{x}}{\log x}\log\log\log x\bigr)$を証明し、符号の無限回逆転を確立した。この結果は<!--ref:smoothed-reduction#sec-31-2|§{n}.2-->[§31.2](#sec-31-2)<!--/ref-->の$\psi(x) - x$の振動から直ちに導かれるものではない。また後年の研究[`[STD15]`](../references/bibliography.md#bib-std15)は$e^{727.9513\dots}$付近に$\pi(x) > \operatorname{li}(x)$となる点が存在することを示して最初の逆転位置の上界を与えたものであり、最初の逆転位置そのものは確定していない。

#### 3. 2026年の解説ノートにおける原版と短縮版

レヴェント・アルポゲらの2026年の形式証明[`[Alp26]`](../references/bibliography.md#bib-alp26)の人間向け解説のうち、ルビンスタインの解説[`[Rub26]`](../references/bibliography.md#bib-rub26) ゼータ版は、Part II §1で<!--ref:smoothed-reduction#sec-31-3|§{n}.3-->[§31.3](#sec-31-3)<!--/ref-->〜<!--ref:smoothed-reduction#sec-31-5|§{n}.5-->[§31.5](#sec-31-5)<!--/ref-->の$G(x)$と長い窓$[Y, Y^{3/2}]$による帰着（<!--ref:smoothed-reduction#thm-31-3|定理 {n}.3-->[定理 31.3](#thm-31-3)<!--/ref-->）を提示し、Part II §4.3で原版の主要不等式（M）からこの窓上界を導いている。

一方、サーナウの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（<!--ch:dirichlet-grh,main-inequality-->[第34章](../outline.md#ch-dirichlet-grh)・[第44章](../outline.md#ch-main-inequality)<!--/ch-->）はゼータ単体の$G(x)$と異なる$R_q(x)$とレベル$q = 18480 q'$の指標和を扱い、実二次指標・零点密度・実極の処理を含む別枠組みである。検証区分の詳細は<!--ch:preface-->[序文](./ch00-preface.md)<!--/ch-->および参考文献一覧に従う。
:::
