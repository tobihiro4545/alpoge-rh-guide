# 第<!--chnum:smoothed-reduction-->31<!--/chnum-->章 重みづけられた素数和と「零点から誤差へ」の片側帰着——ランダウの定理の威力

<!--ch:finite-fields..stepanov-->[第26章](./ch26-polynomial-rings-and-finite-fields.md)〜[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->では、有限体上の曲線という舞台で補助多項式を構成し（<!--ref:stepanov#lem-30-1|第{n}章 補題 {n}.1-->[第30章 補題 30.1](./ch30-stepanov-method-proof.md#lem-30-1)<!--/ref-->・<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](./ch30-stepanov-method-proof.md#thm-30-1)<!--/ref-->）、非零性と次数の上界から平方根誤差を導くステパノフ法（<!--ref:stepanov#lem-30-2|補題 {n}.2-->[補題 30.2](./ch30-stepanov-method-proof.md#lem-30-2)<!--/ref-->・<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](./ch30-stepanov-method-proof.md#thm-30-2)<!--/ref-->・<!--ref:stepanov#thm-30-3|定理 {n}.3-->[定理 30.3](./ch30-stepanov-method-proof.md#thm-30-3)<!--/ref-->；合同ゼータの有理性と関数等式は<!--ch:congruence-zeta-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)<!--/ch-->の引用）を見届けた。

本章では再び整数の世界に戻り、<!--ch:pnt-->[第25章](./ch25-pnt-and-classical-wall.md)<!--/ch-->までで築いた複素解析と広義リーマン積分のみを出発点とする。<!--ch:finite-fields..stepanov-->[第26章](./ch26-polynomial-rings-and-finite-fields.md)〜[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->の有限体・代数構造は本章の証明の前提には使わない。

<!--ref:pnt#thm-25-3|第{n}章 定理 {n}.3-->[第25章 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->では、非自明零点の無零点条件$\Theta \le \Theta_0$を示すのに誤差$\lvert\psi(x) - x\rvert$の上下両側からの上界をすべての大きな$x$で要求した。しかし実際の証明では、両側の評価よりも弱い**片側だけの上界**を示せば十分であり、しかも全領域ではなく対数軸上で十分に長い**窓区間**$[Y, Y^{3/2}]$の上で示せば足りる。

ここで論理の向きを明確にしておこう。本章題名にある「零点から誤差への片側帰着」とは、零点の存在範囲を制限するという目標を素数和の片側誤差評価という目標へ還元する方針を指す。証明で確立する主結論の向きは一貫して**素数和の片側上界から無零点性へ**<!--mn:mn-31-1-->向かう。

::: margin mn-31-1 | 論理の向き | 素数和の片側上界から無零点性へ
帰着という言葉は目標の置き換えを指します。定理の結論としては「素数和の残差が上から抑えられれば、その指数より右側にゼータ関数の零点は存在しない」という向きが成り立ちます。対偶で述べれば、右側に零点がある限り片側上界が破綻します。
:::

まず<!--ref:smoothed-reduction#sec-31-1|§{n}.1-->[§31.1](#sec-31-1)<!--/ref-->で非負係数が収束軸の実点に特異点を強制する**ランダウの正値性定理**を測度論を使わずに証明する。続く<!--ref:smoothed-reduction#sec-31-2|§{n}.2-->[§31.2](#sec-31-2)<!--/ref-->で$\psi(x) - x$の$\Omega_\pm$振動と片側同値条件を確立し、<!--ref:smoothed-reduction#sec-31-3|§{n}.3-->[§31.3](#sec-31-3)<!--/ref-->で平滑化残差$G(x)$のメリン変換$F(s)$と全$x \ge X_0$での帰着を示す。最後に<!--ref:smoothed-reduction#sec-31-4|§{n}.4-->[§31.4](#sec-31-4)<!--/ref-->で長い窓$[Y, Y^{3/2}]$だけから高階微分とコーシー評価で無零点性を導く定理を証明する。

---

<a id="sec-31-1"></a>
## §31.1 ランダウの正値性定理——非負係数が収束軸の実点に特異点を生む仕組み

::: prereq
### 対数べきの評価と一様収束級数の項別積分 | <!--ref:zeta-euler#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref-->・<!--ref:zeta-euler#thm-3-1|定理 {n}.1-->[定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref-->
任意の$\delta > 0$と$k \in \mathbb{Z}_{\ge 0}$に対する$(\log n)^k \le (k/\delta)^k n^\delta$の評価、および有界閉区間上で一様収束する関数項級数の項別積分。

### べき級数の正則性とテイラー展開 | <!--ref:complex-powers#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->・<!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref-->
開円板$D(z_0, R)$で正則な関数$f$がその円板全体で収束するテイラー級数$\sum_{j=0}^\infty \frac{f^{(j)}(z_0)}{j!}(z - z_0)^j$に一致すること。

### 広義積分の正則性とディリクレ級数の項別微分 | <!--ref:identity-continuation#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|§{n}.4 定理 {n}.5-->[§7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->
局所一様可積分な優関数をもつパラメータ付き広義積分の正則性・積分記号下高階微分と、ディリクレ級数の絶対収束半平面における項別高階微分公式。

### 区分的連続関数と広義リーマン積分 | <!--ref:improper-schwartz#def-17-1|第{n}章 §{n}.1 定義 {n}.1-->[第17章 §17.1 定義 17.1](./ch17-improper-integrals-and-schwartz-space.md#def-17-1)<!--/ref-->・<!--ref:improper-schwartz#thm-17-1|定理 {n}.1-->[定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref-->
$\mathrm{PC}_{\mathrm{loc}}(I)$の定義、非負関数の積分における単調有界性、および有界閉区間上の極限と積分の交換。
:::

まず具体的なディリクレ級数で、係数の符号が収束境界の振る舞いをどう分けるかを観察しよう。交代ゼータ関数$\eta(s) = \sum_{n=1}^\infty (-1)^{n-1} n^{-s}$は実軸$s > 0$で収束し$s \le 0$で発散する。しかし<!--ch:identity-continuation-->[第7章](./ch07-identity-theorem-and-zeta-extension.md)<!--/ch-->で見た関係$\eta(s) = (1 - 2^{1-s})\zeta(s)$より、$\eta(s)$は全平面へ正則延長され、境界上の実点$s = 0$でも正則な値$\eta(0) = \frac{1}{2}$をとる。

なぜ$\eta(s)$は実数軸の収束境界$s = 0$を越えて正則に延びられたのだろうか。それは係数$(-1)^{n-1}$の符号が$+1$と$-1$で交互に打ち消し合うからである。これに対して、係数がすべて非負（$a_n \ge 0$）である級数では、このような打ち消しが起きない。

非負係数の簡単な例として、$n = 2^k$（$k \in \mathbb{Z}_{\ge 0}$）の項に$a_{2^k} = 2^k$を置き、その他の$n$では$a_n = 0$としたディリクレ級数を考えよう。$\operatorname{Re}(s) > 1$では等比級数により

$$
F_0(s) := \sum_{k = 0}^{\infty} 2^{k(1 - s)} = \frac{1}{1 - 2^{1 - s}}
$$

と表される。$\operatorname{Re}(s) = 1$上には無数の単純極$s = 1 + \frac{2\pi i m}{\log 2}$（$m \in \mathbb{Z}$）が並ぶが、とりわけ**実軸との交点$s = 1$そのもの**（$m = 0$）が極になっている。

もう1つ、実軸の境界点で値が発散するとは限らない例を確かめよう。すべての$n \ge 2$で$a_n := (\log n)^{-2} > 0$とおいた級数

$$
F_2(s) := \sum_{n = 2}^{\infty} \frac{1}{n^s (\log n)^2}
$$

を考える。$\operatorname{Re}(s) = 1$上では$\int_2^\infty \frac{dx}{x(\log x)^2} = \frac{1}{\log 2} < \infty$との比較により級数は絶対収束し、$s = 1$でも$F_2(1) < \infty$と有限値をとる<!--mn:mn-31-2-->。

::: margin mn-31-2 | 境界点での収束例 | 比較により級数は絶対収束し
正項級数が収束境界上の実点で有限値に収束することは珍しくありません。たとえば指数関数的な比較をする前に、$(\log n)^{-2}$のような対数因子が入ると、$s = 1$そのものは有限でも左から近づく道が閉ざされます。境界で無限大に発散するから特異点になる、という理解は不正確です。
:::

ところが任意の実数$s < 1$では、$\delta := 1 - s > 0$に対し<!--ref:zeta-euler#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref--> (2)より$(\log n)^2 \le \frac{4}{\delta^2} n^\delta$となるため、$\frac{1}{n^s (\log n)^2} \ge \frac{\delta^2}{4n}$となって級数は発散する。すなわち収束境界は確かに$\sigma_c = 1$である。$F_2(1)$自体は有限であっても、$s > 1$の導関数は$-F_2'(s) = \sum_{n=2}^\infty \frac{1}{n^s \log n}$となり$s \to 1+$で$+\infty$へ発散するため、$s = 1$の開近傍へ正則に延長することはできない。

さらに$a_n = (\log n)^{-3}$に変えれば$1$階導関数も$s = 1$で有限になり、$2$階導関数で初めて発散が現れる。こうした例から分かる通り、実点$s = \sigma_c$での正則延長の不可能性を一般的に示すには、関数値や$1$階微分だけでなく**すべての階数の導関数を同時に扱う必要があります**<!--mn:mn-31-3-->。

::: margin mn-31-3 | 高階微分を使う理由 | すべての階数の導関数を同時に扱う必要があります
正則関数であれば、境界点の近傍内でテイラー展開が全階数にわたって収束します。各階の微分係数に「非負項どうしの和」という制約が掛かっているとき、それらをテイラー級数で足し上げると、境界の向こう側の点でも各$N$に対する非負の元の有限部分和が正則延長の値で上から抑えられ、$N \to \infty$とすることで元の正項級数まで収束してしまうのです。
:::

なお、級数$\sum_{n=1}^\infty n^{-n - s}$は全複素平面$\mathbb{C}$で収束し特異点をもたない。また$\sum_{n=1}^\infty n^{n - s}$はどの複素数$s$でも収束しない。したがって「収束境界が有限の実数であること」も必要な条件である。これらを定式化するため、まず収束軸を定義する。

<a id="def-31-1"></a>
> **定義 31.1（非負係数ディリクレ級数と非負関数メリン積分の収束軸）**
> 1. すべての$n \in \mathbb{N}$で$a_n \ge 0$を満たす非負実数列$\{a_n\}_{n=1}^\infty$に対し、任意の$s \in \mathbb{C}$で$\lvert a_n n^{-s}\rvert = a_n n^{-\operatorname{Re}(s)}$が成り立つ。よってディリクレ級数$\sum_{n=1}^\infty a_n n^{-s}$の絶対収束は$\sigma := \operatorname{Re}(s)$のみに依存し、$\sigma_1 < \sigma_2$かつ$\sigma_1$で収束するなら$\sigma_2$でも絶対収束する。そこで、この級数の**収束軸**（abscissa of convergence）を
>
>    $$
>    \sigma_c := \inf\left\{\sigma \in \mathbb{R} : \sum_{n = 1}^{\infty} \frac{a_n}{n^\sigma} < \infty\right\} \in [-\infty, +\infty]
>    $$
>
>    と定める（空集合の下限は$+\infty$、$\mathbb{R}$全体の下限は$-\infty$と規約する）。
> 2. 固定した実数$x_0 \ge 1$に対し、すべての$x \ge x_0$で$A(x) \ge 0$を満たす局所区分的連続関数$A \in \mathrm{PC}_{\mathrm{loc}}([x_0, \infty))$を考える。任意の$x \ge x_0 \ge 1$と$\sigma_1 \le \sigma_2$に対し$x^{-\sigma_2 - 1} \le x^{-\sigma_1 - 1}$が成り立つため、広義リーマン積分
>
>    $$
>    M_A(s) := \int_{x_0}^{\infty} A(x)\,x^{-s - 1}\,dx
>    $$
>
>    の絶対収束も$\sigma = \operatorname{Re}(s)$に単調に依存する。そこでこの積分の収束軸を
>
>    $$
>    \sigma_c := \inf\left\{\sigma \in \mathbb{R} : \int_{x_0}^{\infty} A(x)\,x^{-\sigma - 1}\,dx < \infty\right\} \in [-\infty, +\infty]
>    $$
>
>    と定める。

ディリクレ級数の場合もメリン積分の場合も、$\sigma_c \in \mathbb{R}$が有限であれば、半平面$\{\operatorname{Re}(s) > \sigma_c\}$で正則関数が定まる。そのとき、実軸上の境界点$s = \sigma_c$を越えて正則延長しようとすると必ず矛盾が起きるというのが**ランダウの正値性定理**である。以下では非負ボレル測度などの測度論を前提にせず、ディリクレ級数版と区分的連続関数のメリン積分版をそれぞれ初等的に証明する。

<a id="thm-31-1"></a>
> **定理 31.1（ランダウの正値性定理）**
> 1. **非負ディリクレ級数版**
>    すべての$n \in \mathbb{N}$で$a_n \ge 0$とし、$F(s) := \sum_{n=1}^\infty a_n n^{-s}$の収束軸$\sigma_c$が有限（$\sigma_c \in \mathbb{R}$）であるとする。このとき、半平面$\{\operatorname{Re}(s) > \sigma_c\}$上の正則関数$F(s)$は、実軸上の点$s = \sigma_c$のいかなる開近傍$D(\sigma_c, r)$（$r > 0$）へも正則に解析接続できない。すなわち、開領域$\Omega := \{\operatorname{Re}(s) > \sigma_c\} \cup D(\sigma_c, r)$上で正則であり$\{\operatorname{Re}(s) > \sigma_c\}$上で$F$に一致する関数$\widetilde{F}$は存在しない。
> 2. **非負関数のメリン積分版**
>    $x_0 \ge 1$とし、すべての$x \ge x_0$で$A(x) \ge 0$を満たす$A \in \mathrm{PC}_{\mathrm{loc}}([x_0, \infty))$に対し、$M_A(s) := \int_{x_0}^\infty A(x)x^{-s - 1}\,dx$の収束軸$\sigma_c$が有限（$\sigma_c \in \mathbb{R}$）であるとする。このとき$M_A(s)$は$\{\operatorname{Re}(s) > \sigma_c\}$上で正則であり、任意の$j \in \mathbb{Z}_{\ge 0}$と$\operatorname{Re}(s) > \sigma_c$に対し項別微分
>
>    $$
>    M_A^{(j)}(s) = (-1)^j \int_{x_0}^{\infty} A(x)\,(\log x)^j\,x^{-s - 1}\,dx
>    $$
>
>    が成り立つ。さらに$M_A(s)$は実軸上の点$s = \sigma_c$のいかなる開近傍$D(\sigma_c, r)$（$r > 0$）へも正則に解析接続できない。

**証明.** **(1)** 背理法により、ある$r > 0$に対して開領域$\Omega := \{\operatorname{Re}(s) > \sigma_c\} \cup D(\sigma_c, r)$上に正則関数$\widetilde{F}$が存在して$\{\operatorname{Re}(s) > \sigma_c\}$上で$\widetilde{F}(s) = F(s)$となると仮定する。

中心と半径を$\sigma := \sigma_c + \frac{r}{4}$、$R := \frac{r}{2}$と定める。任意の$s \in D(\sigma, R)$は三角不等式より$\lvert s - \sigma_c\rvert \le \lvert s - \sigma\rvert + \frac{r}{4} < \frac{3}{4}r < r$を満たすため、開円板$D(\sigma, R)$は$D(\sigma_c, r) \subset \Omega$に含まれる。また実数$h$を$\frac{r}{4} < h < \frac{r}{2}$（たとえば$h = \frac{3}{8}r$）となるように選べば、点$\sigma - h$は$\lvert(\sigma - h) - \sigma\rvert = h < R$ゆえ$D(\sigma, R)$に属し、同時に$\sigma - h < \sigma_c$を満たす。

$\widetilde{F}$は$D(\sigma, R)$上で正則であるから、<!--ref:cauchy-integral#thm-6-5|第{n}章 定理 {n}.5-->[第6章 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (1)によって$D(\sigma, R)$内の点$\sigma - h$でテイラー級数が収束し、

$$
\widetilde{F}(\sigma - h)
= \sum_{j = 0}^{\infty} \frac{(-1)^j \widetilde{F}^{(j)}(\sigma)}{j!}\,h^j
$$

が成り立つ。一方$\sigma > \sigma_c$であるから、<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (1)により各項は

$$
(-1)^j \widetilde{F}^{(j)}(\sigma)
= (-1)^j F^{(j)}(\sigma)
= \sum_{n = 1}^{\infty} \frac{a_n (\log n)^j}{n^\sigma} \ge 0
$$

となる（$j = 0$で$n = 1$のときは$(\log 1)^0 = 1$と規約する）。すべての項が非負であるため、任意の有限番号$N \in \mathbb{N}$と打ち切り次数$J \in \mathbb{Z}_{\ge 0}$に対して、級数の残りの非負項をすべて捨てると有限和の順序交換から

$$
\begin{aligned}
\sum_{n = 1}^{N} \frac{a_n}{n^\sigma} \left(\sum_{j = 0}^{J} \frac{(h\log n)^j}{j!}\right)
&= \sum_{j = 0}^{J} \frac{h^j}{j!} \sum_{n = 1}^{N} \frac{a_n (\log n)^j}{n^\sigma} \\
&\le \sum_{j = 0}^{J} \frac{(-1)^j \widetilde{F}^{(j)}(\sigma)}{j!}\,h^j \\
&\le \widetilde{F}(\sigma - h)
\end{aligned}
$$

が成り立つ（$\widetilde{F}(\sigma - h)$は実軸上の正則延長値、あるいは実数項の収束和なので実数である）。$N$を固定して$J \to \infty$の極限をとれば、有限個の指数関数級数の和$\sum_{j=0}^\infty \frac{(h\log n)^j}{j!} = e^{h\log n} = n^h$へ収束するため、すべての$N \in \mathbb{N}$で

$$
\sum_{n = 1}^{N} \frac{a_n}{n^{\sigma - h}}
= \sum_{n = 1}^{N} \frac{a_n}{n^\sigma} n^h
\le \widetilde{F}(\sigma - h)
$$

を得る。部分和は単調非減少かつ上に有界なので$\sum_{n=1}^\infty a_n n^{-(\sigma - h)} < \infty$となり、$\sigma - h < \sigma_c$であることから収束軸$\sigma_c$の定義に矛盾する。

**(2)** まず$\{\operatorname{Re}(s) > \sigma_c\}$上での正則性と高階導関数表示を<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->で示す。任意の非空コンパクト集合$K \subset \{\operatorname{Re}(s) > \sigma_c\}$に対し$\sigma_K := \min_{s \in K} \operatorname{Re}(s) > \sigma_c$とおくと、$\sigma_0 := \frac{\sigma_c + \sigma_K}{2} \in (\sigma_c, \sigma_K)$がとれる。すると$\delta := \sigma_K - \sigma_0 > 0$と$x \ge x_0 \ge 1$に対して$\lvert A(x) x^{-s - 1}\rvert \le A(x) x^{-\sigma_K - 1} \le A(x) x^{-\sigma_0 - 1}$であり、$\sigma_0 > \sigma_c$より右辺は$[x_0, \infty)$で広義可積分である。さらに$A$の不連続点は$s$に依存しないため、<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->の3条件がすべて満たされ、$M_A(s)$は$\{\operatorname{Re}(s) > \sigma_c\}$上正則かつ高階微分を積分記号下へ入れられる（しかも任意の$j \in \mathbb{Z}_{\ge 0}$で$(\log x)^j \le (j/\delta)^j x^\delta$より$\int_{x_0}^\infty A(x)(\log x)^j x^{-\sigma - 1}\,dx < \infty$も保証される）。

次に背理法として、ある$r > 0$で$\Omega := \{\operatorname{Re}(s) > \sigma_c\} \cup D(\sigma_c, r)$上の正則延長$\widetilde{M}$が存在すると仮定し、(1)と同じ$\sigma := \sigma_c + \frac{r}{4}$、$R := \frac{r}{2}$、$\frac{r}{4} < h < \frac{r}{2}$をとる。

**第1段（有界閉区間$[x_0, X]$における一様収束と極限交換）.** 任意の実数$X > x_0$と打ち切り次数$J \in \mathbb{Z}_{\ge 0}$を固定する。$A(x) \ge 0$および非負の尾部$\int_X^\infty A(x)(\log x)^j x^{-\sigma - 1}\,dx \ge 0$を落とすことで、線形性より

$$
\begin{aligned}
\int_{x_0}^{X} A(x)\,x^{-\sigma - 1}\left(\sum_{j = 0}^{J} \frac{(h\log x)^j}{j!}\right)dx
&= \sum_{j = 0}^{J} \frac{h^j}{j!}\int_{x_0}^{X} A(x)\,(\log x)^j\,x^{-\sigma - 1}\,dx \\
&\le \sum_{j = 0}^{J} \frac{(-1)^j \widetilde{M}^{(j)}(\sigma)}{j!}\,h^j \\
&\le \widetilde{M}(\sigma - h)
\end{aligned}
$$

がすべての$J \in \mathbb{Z}_{\ge 0}$で成り立つ。ここで有界閉区間$[x_0, X]$上では$A \in \mathrm{PC}([x_0, X])$は有界（$0 \le A(x) \le M_X$）であり、$x^{-\sigma - 1} \le K_X := \max(x_0^{-\sigma - 1}, X^{-\sigma - 1})$かつ$0 \le h\log x \le h\log X$である。ゆえに第$j$項の大きさは$[x_0, X]$全体で定数$M_X K_X \frac{(h\log X)^j}{j!}$以下となり、ワイエルシュトラスのM判定法（<!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref--> (1)）より$J \to \infty$で被積分関数は$[x_0, X]$上一様に$A(x) x^{-\sigma - 1} e^{h\log x} = A(x) x^{-(\sigma - h) - 1}$へ収束する。<!--ref:improper-schwartz#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref--> (1)の有界閉区間版（または区間ごとの連続関数に対する項別積分）により、極限と積分を交換して

$$
\int_{x_0}^{X} A(x)\,x^{-(\sigma - h) - 1}\,dx \le \widetilde{M}(\sigma - h)
$$

がすべての$X > x_0$に対して成立する。

**第2段（尾部$X \to \infty$の単調有界性）.** 被積分関数$A(x) x^{-(\sigma - h) - 1}$はすべての$x \ge x_0$で非負であるため、関数$X \mapsto \int_{x_0}^X A(x) x^{-(\sigma - h) - 1}\,dx$は単調非減少かつ上界$\widetilde{M}(\sigma - h)$をもつ。よって$X \to \infty$の有限極限が存在し、広義リーマン積分$\int_{x_0}^\infty A(x) x^{-(\sigma - h) - 1}\,dx$が収束して$\sigma - h < \sigma_c$に矛盾する。$\blacksquare$

<a id="fig-31-01"></a>
::: figure fig-31-01 対話型図解 31.1：ランダウの定理のテイラー円板と実特異点（未実装）
左パネルでは収束軸$\operatorname{Re}(s) = 1$上の実点$1$を中心とする背理法の仮定円板$D(1, r)$（具体級数$F(s) = \sum_{k=0}^\infty 2^{k(1-s)}$の実際の正則域ではない）と、中心$\sigma = 1 + r/4$・半径$R = r/2$の内側テイラー円板$D(\sigma, R)$、評価点$\sigma - h$の幾何配置を操作する。右パネルでは具体級数$F(s)$の部分和$S_K(\sigma - h)$と有限打ち切りテイラー和$T_{K, J}(\sigma, h)$を$\log_{10}$縦軸で比較し、境界$h = r/4$の左右における収束と発散の切り替わりを観察できる（本図解は未実装であり、数値観察は証明の代替ではない）。
:::

専門書では、$A(x) = \sum_{n \le x} a_n$のような離散和と連続積分の双方を非負ボレル測度に対するラプラス＝スティルチェス積分で一括して扱うことも多い（標準的定義との対応は<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.2で解説する）。しかし<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref-->の(1)と(2)を分けて証明したことで、測度論を一切使わずに本章のすべての応用を完結できる。

実数直線上の応用では、「全域$x \ge 1$で非負である場合」と「十分大きな$x \ge X_0$に限って非負（または片側有界）である場合」をはっきり切り分けておくと見通しがよい。

<a id="cor-31-1"></a>
> **系 31.1（十分大きな$x$における非負性および片側上界の切り分け）**
> 1. 関数$A \in \mathrm{PC}_{\mathrm{loc}}([1, \infty))$に対し、ある実数$X_0 \ge 1$が存在してすべての$x \ge X_0$で$A(x) \ge 0$が成り立つとする。このとき$I_1(s) := \int_1^{X_0} A(x)x^{-s - 1}\,dx$は全平面$\mathbb{C}$上の整関数であり、$\int_1^\infty A(x)x^{-s - 1}\,dx$の収束軸および実境界点$s = \sigma_c$での正則延長不可能性は$\int_{X_0}^\infty A(x)x^{-s - 1}\,dx$のそれと一致する。ディリクレ級数$\sum_{n=1}^\infty a_n n^{-s}$でも、ある$N_0 \in \mathbb{N}$以降の$n \ge N_0$で$a_n \ge 0$なら同様である。
> 2. 関数$B \in \mathrm{PC}_{\mathrm{loc}}([1, \infty))$が定数$\theta \in \mathbb{R}$、$C > 0$、$X_0 \ge 1$に対してすべての$x \ge X_0$で片側上界$B(x) \le C x^\theta$を満たすならば、$A(x) := C x^\theta - B(x)$は$x \ge X_0$で非負であり、$\operatorname{Re}(s) > \max(\theta, \sigma_B)$（ただし$\sigma_B$は$\int_1^\infty \lvert B(x)\rvert x^{-\sigma - 1}\,dx$の収束軸）において
>
>    $$
>    \int_{X_0}^{\infty} A(x)\,x^{-s - 1}\,dx
>    = \frac{C X_0^{\theta - s}}{s - \theta} - \int_{X_0}^{\infty} B(x)\,x^{-s - 1}\,dx
>    $$
>
>    が成り立つ。さらに$B$が$[1, X_0]$上で有界であることから定数$C_1 \ge C$を大きくとれば$[1, \infty)$全域で$C_1 x^\theta - B(x) \ge 0$とすることもできる。

**証明.** **(1)** 有界閉区間$[1, X_0]$上で$A$は区分的連続ゆえ有界（$\lvert A(x)\rvert \le M$）である。任意のコンパクト集合$K \subset \mathbb{C}$に対し$\sigma_{\min} := \min_{s \in K}\operatorname{Re}(s)$とおけば、$[1, X_0]$上で$\lvert A(x)x^{-s - 1}\rvert \le M\max(1, X_0^{-\sigma_{\min} - 1})$となり、有界閉区間上の優関数が可積分であるため<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->より$I_1(s)$は$\mathbb{C}$全体で正則である<!--mn:mn-31-4-->。したがって$\int_1^\infty A(x)x^{-s - 1}\,dx = I_1(s) + \int_{X_0}^\infty A(x)x^{-s - 1}\,dx$の収束域と正則延長可能性は第2項と完全に一致する。ディリクレ級数の有限和$\sum_{n=1}^{N_0 - 1} a_n n^{-s}$も整関数ゆえ同じである。

::: margin mn-31-4 | 有限区間の正則性 | 有界閉区間上の優関数が可積分であるため
無限区間$[1, \infty)$を$[1, X_0]$と$[X_0, \infty)$に分けると、前者の被積分関数には無限遠の収束条件が存在しません。どれほど符号が激しく振動していても、有限閉区間$[1, X_0]$で区分的連続である限り、その積分は複素平面全域で正則な整関数となり、境界の特異点には一切影響を与えません。
:::

**(2)** $x \ge X_0$で$A(x) = C x^\theta - B(x) \ge 0$かつ$\operatorname{Re}(s) > \theta$では$\int_{X_0}^\infty C x^{\theta - s - 1}\,dx = \frac{C X_0^{\theta - s}}{s - \theta}$が絶対収束するため等式が従う。また$[1, X_0]$上の$B$の上限$M_0 := \sup_{x \in [1, X_0]} B(x) < \infty$に対して$C_1 := \max\bigl(C,\, M_0 X_0^{\max(0, -\theta)}\bigr)$とおけば、$x \in [1, X_0]$で$C_1 x^\theta \ge M_0 \ge B(x)$が成り立つ。$\blacksquare$

---

<a id="sec-31-2"></a>
## §31.2 零点が強制する振動$\Omega_\pm$と片側上界による無零点帰着

::: prereq
### 漸近記号$\Omega_\pm$と誤差のメリン表示 | <!--ref:arithmetic-abel#def-1-4|第{n}章 §{n}.3 定義 {n}.4-->[第1章 §1.3 定義 1.4](./ch01-arithmetic-and-abel-summation.md#def-1-4)<!--/ref-->・<!--ref:zeta-wall#thm-4-2|第{n}章 §{n}.2 定理 {n}.2-->[第4章 §4.2 定理 4.2](./ch04-log-derivative-and-real-wall.md#thm-4-2)<!--/ref-->
$f(x) = \Omega_\pm(g(x))$の定義、および$\operatorname{Re}(s) > 1$における$-\frac{\zeta'(s)}{s\zeta(s)} - \frac{1}{s - 1} = \int_1^\infty (\psi(x) - x)x^{-s - 1}\,dx$の積分表示。

### 対数微分の留数と有理型一致の定理 | <!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->・<!--ref:argument-products#prop-9-1|命題 {n}.1-->[命題 9.1](./ch09-argument-principle-and-rouche.md#prop-9-1)<!--/ref-->
有理型関数の対数微分が零点$\rho$にもつ単純極の留数$\operatorname{ord}_\rho(\zeta)$と、連結領域上の有理型関数の一致の定理。

### 非自明零点の対称性・存在と上限$\Theta$ | <!--ref:zeros#thm-16-1|第{n}章 §{n}.1 定理 {n}.1-->[第16章 §16.1 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->・<!--ref:zeros#thm-16-3|§{n}.3 定理 {n}.3-->[§16.3 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref-->・<!--ref:zeros#def-16-3|§{n}.4 定義 {n}.3-->[§16.4 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->
実軸$(0, 1)$で$\zeta(x) < 0$ゆえ非自明零点の虚部は非零であること、非自明零点の存在、および上限$\Theta := \sup_{\rho \in Z_\xi}\operatorname{Re}(\rho) \in [\frac{1}{2}, 1]$の定義。

### 古典的無零点領域と条件付き同値命題 | <!--ref:pnt#thm-25-1|第{n}章 §{n}.1 定理 {n}.1-->[第25章 §25.1 定理 25.1](./ch25-pnt-and-classical-wall.md#thm-25-1)<!--/ref-->・<!--ref:pnt#thm-25-3|§{n}.3 定理 {n}.3-->[§25.3 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->
すべての非自明零点が$0 < \operatorname{Re}(\rho) < 1$に属すること、および任意の$\Theta_0 \in [\frac{1}{2}, 1)$に対する$\Theta \le \Theta_0 \iff \psi(x) - x = O_{\Theta_0}(x^{\Theta_0}(\log x)^2)$。

### ランダウの正値性定理（メリン積分版） | <!--ref:smoothed-reduction#thm-31-1|§{n}.1 定理 {n}.1-->[§31.1 定理 31.1](#thm-31-1)<!--/ref-->・<!--ref:smoothed-reduction#cor-31-1|系 {n}.1-->[系 31.1](#cor-31-1)<!--/ref-->
非負関数のメリン積分に対する実特異点の存在と片側上界の切り分け。
:::

<!--ch:explicit-formula-->[第23章](./ch23-explicit-formula-and-spectrum.md)<!--/ch-->の明示公式では、共役な非自明零点対$\rho = \beta + i\gamma$、$\overline{\rho} = \beta - i\gamma$（$\gamma > 0$）が、$\psi_0(x) - x$に実振動波

$$
W_\rho(x) = -\frac{2 x^\beta}{\sqrt{\beta^2 + \gamma^2}}\sin\!\left(\gamma\log x + \arctan\!\left(\frac{\beta}{\gamma}\right)\right)
$$

をもたらすことを確認した。1組の波だけを見れば正にも負にも$x^\beta$の規模で揺れるのは明らかである。しかし$\psi(x) - x$全体には無限個の零点の波が重なり合っているため、異なる波どうしが偏った形で相殺して「常に上側（または下側）だけに収まる」ことが起きないとは、明示公式を眺めただけでは言い切れない。

さらに細かい注意点も2つある。第1に、非自明零点の実部の上限$\Theta = \sup_{\rho \in Z_\xi} \operatorname{Re}(\rho)$が実際に単一の零点$\rho_0$の実部として達成される保証はなく、たとえば$\operatorname{Re}(\rho_k) \to \Theta-$と近づく無限列しか存在しない場合も考慮しなければならない。第2に、リーマン予想が真である場合（$\Theta = \frac{1}{2}$）も含め、あらゆる$\Theta \in [\frac{1}{2}, 1]$に対して一様に成り立つ論法が必要になる。

<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref-->を誤差$\psi(x) - x$のメリン積分表示へ適用すると、無限個の波の干渉を個別に解くことなく、複素解析の極の配置だけから正負両方向への振動が一挙に証明できる。ここで鍵になるのが、<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (2)によって既に確立された**実軸の開区間に零点を持たない事実が不可欠です**<!--mn:mn-31-5-->という点である。

::: margin mn-31-5 | 実軸上の無零点性の役割 | 実軸の開区間に零点を持たない事実が不可欠です
もし実軸の区間$(0, 1)$上のある実点$s = \sigma_0$に$\zeta(\sigma_0) = 0$という零点が存在したとすると、関数$H(s)$は実数$\sigma_0$に極をもつため、収束軸$\sigma_c = \sigma_0$で正則延長できないというランダウの定理の結論と両立してしまい、背理法が成り立ちません。実際は$(0, 1)$上で$\zeta(\sigma) < 0$であるため、$\operatorname{Re}(s) > 0$内の極は必ず虚部$\gamma \ne 0$をもち、実軸から離れています。
:::

<a id="thm-31-2"></a>
> **定理 31.2（無条件：誤差$\psi(x) - x$の$\Omega_\pm$振動と片側評価による無零点帰着）**
> 1. **無条件の両方向振動$\Omega_\pm$**
>    非自明零点の実部の上限$\Theta := \sup\{\operatorname{Re}(\rho) : \rho \in Z_\xi\} \in [\frac{1}{2}, 1]$に対して（$\Theta$が零点で達成されるか否か、および$\Theta = \frac{1}{2}$を含むか否かを問わず）、すべての実数$\varepsilon > 0$に対して
>
>    $$
>    \psi(x) - x = \Omega_\pm\bigl(x^{\Theta - \varepsilon}\bigr) \qquad (x \to \infty)
>    $$
>
>    が成り立つ。とくに$\Theta \ge \frac{1}{2}$より、無条件で任意の$\varepsilon > 0$に対し$\psi(x) - x = \Omega_\pm(x^{1/2 - \varepsilon})$が成立し、$\psi(x) - x$は$x \to \infty$で無限回符号を変える。
> 2. **片側上界（または片側下界）から無零点性への帰着と同値性**
>    任意の定数$\Theta_0 \in [\frac{1}{2}, 1)$を固定するとき、以下の4つの条件は互いに同値である：
>    - **(Z)** $\Theta \le \Theta_0$（すなわち開半平面$\{\operatorname{Re}(s) > \Theta_0\}$に$\zeta(s)$の零点は存在しない；$\Theta_0 = \frac{1}{2}$のときリーマン予想）。
>    - **($\mathrm{E}_\psi$)** すべての$x \ge 2$に対して$\psi(x) - x = O_{\Theta_0}\bigl(x^{\Theta_0}(\log x)^2\bigr)$。
>    - **($\mathrm{U}_+$)** 任意の$\varepsilon > 0$に対し、定数$C_\varepsilon > 0$と$X_\varepsilon \ge 1$（$\Theta_0, \varepsilon$に依存してよい）が存在して、すべての$x \ge X_\varepsilon$で**片側上界**$\psi(x) - x \le C_\varepsilon x^{\Theta_0 + \varepsilon}$が成り立つ。
>    - **($\mathrm{U}_-$)** 任意の$\varepsilon > 0$に対し、定数$C_\varepsilon > 0$と$X_\varepsilon \ge 1$（$\Theta_0, \varepsilon$に依存してよい）が存在して、すべての$x \ge X_\varepsilon$で**片側下界**$\psi(x) - x \ge -C_\varepsilon x^{\Theta_0 + \varepsilon}$が成り立つ。

**証明.** まず右半平面$\Omega_0 := \{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$上の有理型関数

$$
H(s) := -\frac{\zeta'(s)}{s\zeta(s)} - \frac{1}{s - 1}
$$

の解析的性質と極の位置を確定する。$\operatorname{Re}(s) > 1$では、<!--ref:zeta-wall#thm-4-2|第{n}章 定理 {n}.2-->[第4章 定理 4.2](./ch04-log-derivative-and-real-wall.md#thm-4-2)<!--/ref--> (2)より実軸$(1, \infty)$上で$\int_1^\infty (\psi(x) - x)x^{-s - 1}\,dx = -\frac{\zeta'(s)}{s\zeta(s)} - \frac{1}{s - 1} = H(s)$が成り立つ。両辺はチェビシェフ評価$\psi(x) = O(x)$と<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->により$\{\operatorname{Re}(s) > 1\}$上で正則ゆえ、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）によって$\{\operatorname{Re}(s) > 1\}$全域で

$$
\int_1^{\infty} \bigl(\psi(x) - x\bigr)x^{-s - 1}\,dx = H(s)
$$

が成立する。また$s = 1$の穿孔近傍では$(s - 1)\zeta(s) = 1 + O(s - 1)$ゆえ$-\frac{\zeta'(s)}{\zeta(s)} = \frac{1}{s - 1} + O(1)$となり、$\frac{1}{s} = 1 + O(s - 1)$を掛けて

$$
H(s) = \frac{1}{s(s - 1)} - \frac{1}{s - 1} + O(1) = -\frac{1}{s} + O(1) \qquad (s \to 1)
$$

となるため、$s = 1$は$H(s)$の除去可能特異点である。さらに$\Omega_0$上で$\zeta(s)$の極は$s = 1$のみであり、実軸上の$\sigma > 1$では$\zeta(\sigma) > 1 > 0$、$\sigma \in (0, 1)$でも<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (2)より$\zeta(\sigma) < 0$であるから、**$H(s)$は正の実軸$(0, \infty)$のすべての点で正則**である。一方、任意の非自明零点$\rho \in Z_\xi$に対しては、<!--ref:pnt#thm-25-1|第{n}章 定理 {n}.1-->[第25章 定理 25.1](./ch25-pnt-and-classical-wall.md#thm-25-1)<!--/ref-->と<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (2)より$0 < \operatorname{Re}(\rho) < 1$かつ$\operatorname{Im}(\rho) \ne 0$（とくに$\rho \notin \{0, 1\}$）であり、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (2)より$H(s)$は$s = \rho$に留数$-\frac{\operatorname{ord}_\rho(\zeta)}{\rho} \ne 0$の単純極をもつ。

**(1)** 任意の$\varepsilon > 0$を固定する。$\Theta \ge \frac{1}{2} > 0$より$\max(0, \Theta - \varepsilon) < \Theta$が常に成り立つ（$\Theta = \frac{1}{2}$でも$\max(0, \frac{1}{2} - \varepsilon) < \frac{1}{2}$である）。そこで中点

$$
\theta := \frac{\max(0, \Theta - \varepsilon) + \Theta}{2}
$$

をとれば、$0 < \theta < \Theta$かつ$\theta > \Theta - \varepsilon$を同時に満たす。上限$\Theta = \sup_{\rho \in Z_\xi}\operatorname{Re}(\rho)$の定義（および<!--ref:zeros#thm-16-3|第{n}章 定理 {n}.3-->[第16章 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref-->より$Z_\xi \ne \emptyset$）から、$\Theta$が最大値として達成されない場合も含めて、必ず$\operatorname{Re}(\rho_0) > \theta$を満たす非自明零点$\rho_0 \in Z_\xi$が少なくとも1つ存在する。

**正の側の評価（$\Omega_+$の証明）.** もしある定数$C > 0$と$X_0 \ge 1$が存在して、すべての$x \ge X_0$で$\psi(x) - x \le C x^\theta$が成り立つと仮定しよう。$[1, X_0]$上で$\psi(x) - x$は有限上限をもつため、<!--ref:smoothed-reduction#cor-31-1|系 {n}.1-->[系 31.1](#cor-31-1)<!--/ref--> (2)より十分大きな$C_1 \ge C$を選べば、すべての$x \ge 1$で$A_+(x) := C_1 x^\theta - (\psi(x) - x) \ge 0$かつ$A_+ \in \mathrm{PC}_{\mathrm{loc}}([1, \infty))$が成り立つ。$\operatorname{Re}(s) > 1$（$\theta < \Theta \le 1$ゆえ$\operatorname{Re}(s) > \theta$）において

$$
M_{A_+}(s) := \int_1^{\infty} A_+(x)\,x^{-s - 1}\,dx = \frac{C_1}{s - \theta} - H(s)
$$

が成立し、左辺の積分は$\operatorname{Re}(s) > 1$で絶対収束するため$M_{A_+}$の収束軸$\sigma_c^+$は$\sigma_c^+ \le 1$を満たす。ここで右辺の$\frac{C_1}{s - \theta} - H(s)$は半平面$\{\operatorname{Re}(s) > \theta\}$上の有理型関数であり（$s = \rho_0$に極をもつ）、一方の積分$M_{A_+}(s)$は<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->（<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref--> (2)の証明前半と同様、$\sigma_c^+ = -\infty$の場合を含む）により半平面$\{\operatorname{Re}(s) > \max(\theta, \sigma_c^+)\}$上で正則であって、$\{\operatorname{Re}(s) > 1\}$上で右辺と一致するから、有理型関数の一致の定理（<!--ref:argument-products#prop-9-1|第{n}章 命題 {n}.1-->[第9章 命題 9.1](./ch09-argument-principle-and-rouche.md#prop-9-1)<!--/ref--> (2)）により$\{\operatorname{Re}(s) > \max(\theta, \sigma_c^+)\}$上で両者は有理型関数として一致する。もし$\sigma_c^+ \le \theta$（$\sigma_c^+ = -\infty$を含む）であれば、$\max(\theta, \sigma_c^+) = \theta$ゆえ積分$M_{A_+}(s)$は$\{\operatorname{Re}(s) > \theta\}$上、とくに$s = \rho_0$（$\operatorname{Re}(\rho_0) > \theta,\ \operatorname{Im}(\rho_0) \ne 0$）で正則となり、一致する右辺が$s = \rho_0$にもつ極と矛盾する。したがって$\theta < \sigma_c^+ \le 1$（$\sigma_c^+ \in \mathbb{R}$は有限）である。このとき$H(s)$は正の実軸$(0, \infty)$上で正則かつ$\sigma_c^+ > \theta > 0$であるため、右辺の$\frac{C_1}{s - \theta} - H(s)$は実点$s = \sigma_c^+$を中心とするある小開円板$D(\sigma_c^+, r)$（$r > 0$）上で正則となり、$\{\operatorname{Re}(s) > \sigma_c^+\} \cap D(\sigma_c^+, r)$上で一致する積分$M_{A_+}(s)$を$\{\operatorname{Re}(s) > \sigma_c^+\} \cup D(\sigma_c^+, r)$へ正則延長してしまい、<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref--> (2)に矛盾する。ゆえにどのような$C > 0$と$X_0 \ge 1$に対しても$\psi(x) - x > C x^\theta$となる$x \ge X_0$が存在し、$x \ge 1$で$x^\theta \ge x^{\Theta - \varepsilon}$より$\limsup_{x \to \infty}\frac{\psi(x) - x}{x^{\Theta - \varepsilon}} = +\infty > 0$である。

**負の側の評価（$\Omega_-$の証明）.** 逆向きに、ある定数$C > 0$と$X_0 \ge 1$が存在して、すべての$x \ge X_0$で$\psi(x) - x \ge -C x^\theta$が成り立つと仮定しよう。$x \in [1, X_0]$では$\psi(x) \ge 0$ゆえ$\psi(x) - x \ge -x \ge -X_0 x^\theta$であるから、$C_2 := \max(C, X_0) > 0$とおけば、すべての$x \ge 1$で$A_-(x) := C_2 x^\theta + (\psi(x) - x) \ge 0$かつ$A_- \in \mathrm{PC}_{\mathrm{loc}}([1, \infty))$が成り立つ。$\operatorname{Re}(s) > 1$において

$$
M_{A_-}(s) := \int_1^{\infty} A_-(x)\,x^{-s - 1}\,dx = \frac{C_2}{s - \theta} + H(s)
$$

が成立し、左辺の積分は$\operatorname{Re}(s) > 1$で絶対収束するため収束軸$\sigma_c^-$は$\sigma_c^- \le 1$を満たす。正の側と同様、右辺の$\frac{C_2}{s - \theta} + H(s)$は$\{\operatorname{Re}(s) > \theta\}$上の有理型関数であり、$\{\operatorname{Re}(s) > \max(\theta, \sigma_c^-)\}$上で正則な積分$M_{A_-}(s)$と有理型関数の一致の定理（<!--ref:argument-products#prop-9-1|第{n}章 命題 {n}.1-->[第9章 命題 9.1](./ch09-argument-principle-and-rouche.md#prop-9-1)<!--/ref--> (2)）により一致する。もし$\sigma_c^- \le \theta$（$\sigma_c^- = -\infty$を含む）ならば積分$M_{A_-}(s)$が$s = \rho_0$（$\operatorname{Re}(\rho_0) > \theta$）で正則となって右辺の$s = \rho_0$における極に矛盾するため、やはり$\theta < \sigma_c^- \le 1$（$\sigma_c^- \in \mathbb{R}$は有限）でなければならない。ところが右辺の$\frac{C_2}{s - \theta} + H(s)$は実点$s = \sigma_c^- > \theta > 0$を中心とするある小開円板$D(\sigma_c^-, r)$（$r > 0$）上で正則であるため、そこで積分$M_{A_-}(s)$を$\{\operatorname{Re}(s) > \sigma_c^-\} \cup D(\sigma_c^-, r)$へ正則延長してしまい、<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref--> (2)に矛盾する。ゆえにどのような$C > 0$と$X_0 \ge 1$に対しても$\psi(x) - x < -C x^\theta$となる$x \ge X_0$が存在し、$\liminf_{x \to \infty}\frac{\psi(x) - x}{x^{\Theta - \varepsilon}} = -\infty < 0$である。以上により$\psi(x) - x = \Omega_\pm(x^{\Theta - \varepsilon})$が証明された。

**(2)** **(Z) $\iff$ ($\mathrm{E}_\psi$)**は<!--ref:pnt#thm-25-3|第{n}章 定理 {n}.3-->[第25章 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->で証明済みである。**($\mathrm{E}_\psi$) $\implies$ ($\mathrm{U}_+$)**および**($\mathrm{E}_\psi$) $\implies$ ($\mathrm{U}_-$)**は、任意の$\varepsilon > 0$で$(\log x)^2 = O_\varepsilon(x^\varepsilon)$が成り立つことから直ちに従う。

逆向きの**($\mathrm{U}_+$) $\implies$ (Z)**（片側上界から無零点性へ）を示すため、仮に(Z)が偽、すなわち$\Theta > \Theta_0$であると仮定する。このとき$\varepsilon := \frac{\Theta - \Theta_0}{3} > 0$とおくと$\Theta_0 + \varepsilon = \Theta - 2\varepsilon$となる。($\mathrm{U}_+$)より$x \ge X_\varepsilon$で$\psi(x) - x \le C_\varepsilon x^{\Theta - 2\varepsilon}$が成り立つが、両辺を$x^{\Theta - \varepsilon} > 0$で割ると$\frac{\psi(x) - x}{x^{\Theta - \varepsilon}} \le C_\varepsilon x^{-\varepsilon} \to 0$（$x \to \infty$）より$\limsup_{x \to \infty}\frac{\psi(x) - x}{x^{\Theta - \varepsilon}} \le 0$となり、(1)の$\psi(x) - x = \Omega_\pm(x^{\Theta - \varepsilon})$に反する。**($\mathrm{U}_-$) $\implies$ (Z)**もまったく同じ$\varepsilon = \frac{\Theta - \Theta_0}{3} > 0$をとれば、$x \ge X_\varepsilon$での下界$\psi(x) - x \ge -C_\varepsilon x^{\Theta - 2\varepsilon}$を$x^{\Theta - \varepsilon}$で割って$-C_\varepsilon x^{-\varepsilon} \to 0$より$\liminf_{x \to \infty}\frac{\psi(x) - x}{x^{\Theta - \varepsilon}} \ge 0$となり、(1)の負の側の振動$\Omega_-(x^{\Theta - \varepsilon})$と矛盾して従う。$\blacksquare$

ここで歴史的な定理との関係を慎重に切り分けておこう。<!--ref:smoothed-reduction#thm-31-2|定理 {n}.2-->[定理 31.2](#thm-31-2)<!--/ref--> (1)は$\psi(x) - x$が無限回符号を変えることを無条件に証明しているが、**ここから素数計数関数$\pi(x) - \operatorname{li}(x)$の符号逆転が自明に従うわけではない**。

その理由は$\psi(x)$と$\vartheta(x) = \sum_{p \le x}\log p$の差にある。素数冪$p^k$（$k \ge 2$）の和のうち最も大きいのは平方$p^2 \le x$の寄与$\vartheta(\sqrt{x}) = \sum_{p \le \sqrt{x}}\log p$であり、素数定理（<!--ref:pnt#thm-25-2|第{n}章 定理 {n}.2-->[第25章 定理 25.2](./ch25-pnt-and-classical-wall.md#thm-25-2)<!--/ref-->）により、素数2乗項から平方根規模の正の偏りが生じ、$\psi(x) - \vartheta(x) \sim \sqrt{x}$（$x \to \infty$）となる<!--mn:mn-31-6-->。

::: margin mn-31-6 | 素数2乗項の正バイアス | 平方根規模の正の偏りが生じ
素数冪を数える$\psi(x)$は、素数だけを数える$\vartheta(x)$より素数の2乗の分だけおよそ$\sqrt{x}$大きくなります。したがって$\vartheta(x) - x$は$\psi(x) - x$より約$\sqrt{x}$だけ下にずれており、これが$\pi(x) < \operatorname{li}(x)$が非常に大きな$x$まで続く背景です。
:::

もし$\Theta = \frac{1}{2}$であれば、<!--ref:smoothed-reduction#thm-31-2|定理 {n}.2-->[定理 31.2](#thm-31-2)<!--/ref--> (1)が与えるのは指数$\frac{1}{2} - \varepsilon$の振動$\psi(x) - x = \Omega_\pm(x^{1/2 - \varepsilon})$であり、$x^{1/2 - \varepsilon}$は素数2乗の負バイアス$-\sqrt{x}$に押し返されてしまうため、$\vartheta(x) - x$や$\pi(x) - \operatorname{li}(x)$が正になることを保証できない（実際$2 \le x \le 10^{19}$の範囲では常に$\pi(x) < \operatorname{li}(x)$が無条件に検証されている、[`[But18]`](../references/bibliography.md#bib-but18)）。$\pi(x) - \operatorname{li}(x)$が無限回符号を変えるという事実は、1914年に**ジョン・エデンサー・リトルウッド**（John Edensor Littlewood）が原論文[`[Lit1914]`](../references/bibliography.md#bib-lit1914)において、$\sqrt{x}$の壁を対数因子だけ上回る評価

$$
\pi(x) - \operatorname{li}(x) = \Omega_\pm\!\left(\frac{\sqrt{x}}{\log x}\log\log\log x\right) \qquad (x \to \infty)
$$

を証明することによって初めて確立された結果であり、本書ではリトルウッドの原論文からの**引用**として扱う（<!--ex:smoothed-reduction#exr-31-2|問題 {n}.2-->[問題 31.2](../exercises/ex31.md#exr-31-2)<!--/ex-->でこの構造の違いを詳しく検証する）。

---

<a id="sec-31-3"></a>
## §31.3 平滑化素数冪和の残差$G(x)$とメリン変換・全十分大きな$x$での片側帰着

::: prereq
### アーベルの部分和分とオイラー定数$\gamma_{\mathrm{E}}$ | <!--ref:arithmetic-abel#thm-1-3|第{n}章 §{n}.3 定理 {n}.3-->[第1章 §1.3 定理 1.3](./ch01-arithmetic-and-abel-summation.md#thm-1-3)<!--/ref-->・<!--ref:zeta-wall#thm-4-3|第{n}章 §{n}.3 定理 {n}.3-->[第4章 §4.3 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref-->
部分和分公式、および$(s - 1)\zeta(s)$の$s = 1$における1次テイラー係数$\gamma_{\mathrm{E}}$。

### $(s - 1)\zeta(s)$の正則延長と留数公式 | <!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->・<!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->・<!--ref:residues#prop-8-1|命題 {n}.1-->[命題 8.1](./ch08-laurent-series-and-residues.md#prop-8-1)<!--/ref-->
$(s - 1)\zeta(s)$の$\operatorname{Re}(s) > 0$上の正則性、除去可能特異点の判定、および単純極の留数計算。

### $\zeta(s)$の自明零点・非自明零点と原点の対数微分 | <!--ref:functional-equation#thm-13-1|第{n}章 §{n}.1 定理 {n}.1-->[第13章 §13.1 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref-->・<!--ref:zeros#thm-16-1|第{n}章 §{n}.1 定理 {n}.1-->[第16章 §16.1 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->・<!--ref:explicit-formula#lem-23-1|第{n}章 §{n}.1 補題 {n}.1-->[第23章 §23.1 補題 23.1](./ch23-explicit-formula-and-spectrum.md#lem-23-1)<!--/ref-->
負の偶数$-2k$の単純零点性、$(0, 1)$での$\zeta(\sigma) < 0$、および$\zeta'(0)/\zeta(0) = \log(2\pi)$。

### 級数と広義積分の項別交換・メリン変換 | <!--ref:improper-schwartz#cor-17-1|第{n}章 §{n}.2 系 {n}.1-->[第17章 §17.2 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->・<!--ref:mellin#def-20-1|第{n}章 §{n}.1 定義 {n}.1-->[第20章 §20.1 定義 20.1](./ch20-mellin-transform-and-smoothing.md#def-20-1)<!--/ref-->
絶対収束級数と広義リーマン積分の交換、および重み$x^{-s - 1}\,dx$のメリン型積分。

### ランダウの正値性定理 | <!--ref:smoothed-reduction#thm-31-1|§{n}.1 定理 {n}.1-->[§31.1 定理 31.1](#thm-31-1)<!--/ref-->・<!--ref:smoothed-reduction#cor-31-1|系 {n}.1-->[系 31.1](#cor-31-1)<!--/ref-->
非負関数のメリン積分版および十分大きな$x$での片側上界の切り分け。
:::

<!--ref:smoothed-reduction#thm-31-2|定理 {n}.2-->[定理 31.2](#thm-31-2)<!--/ref-->では不連続な階段関数$\psi(x)$をそのまま扱った。しかし<!--ch:mellin-->[第20章](./ch20-mellin-transform-and-smoothing.md)<!--/ch-->で見た通り、不連続な指示関数のメリン変換$\frac{1}{s}$は縦方向$\lvert t\rvert \to \infty$に遅くしか減衰しないため、<!--ch:theta-lifts..main-inequality-->[第41章](../outline.md#ch-theta-lifts)〜[第44章](../outline.md#ch-main-inequality)<!--/ch-->の解析的手法で直接捉えるのは難しい。

そこで本節では、実数$y \in \mathbb{R}$に対し正の部分を$(y)_+ := \max(y, 0)$とおき、不連続な階段$\mathbf{1}_{n \le x}$の代わりに連続かつ折れ線状の重み$\bigl(\frac{x}{n} - 1\bigr)_+$を用いた**平滑化素数冪和**

$$
S_1(x) := \sum_{n = 1}^{\infty} \Lambda(n)\left(\frac{x}{n} - 1\right)_+
$$

を導入する（本節および次節の定式化と証明構成は、2026年の証明に関するマイケル・ルビンスタインの解説ドラフト[`[Rub26]`](../references/bibliography.md#bib-rub26) Part II §1に基づく）。

まず小さな値で$S_1(x)$を手計算してみよう。$0 < x \le 2$ではすべての$n \ge 2$で$\frac{x}{n} - 1 \le 0$ゆえ$S_1(x) = 0$となり、$\psi(x)$のような$x = 2$での跳びが消えて連続に繋がる。次に$x = 3$と$x = 4$では

$$
\begin{aligned}
S_1(3)
&= \Lambda(2)\left(\frac{3}{2} - 1\right)
= \frac{1}{2}\log 2 \approx 0.3466, \\
S_1(4)
&= \Lambda(2)\left(\frac{4}{2} - 1\right) + \Lambda(3)\left(\frac{4}{3} - 1\right)
= \log 2 + \frac{1}{3}\log 3 \approx 1.0594
\end{aligned}
$$

となる。さらに大きな$x$で$S_1(x)$の主項を見積もるには、$f(t) = \frac{x}{t} - 1 \in C^1([1, x])$（$f(x) = 0$）へアーベルの部分和分（<!--ref:arithmetic-abel#thm-1-3|第{n}章 定理 {n}.3-->[第1章 定理 1.3](./ch01-arithmetic-and-abel-summation.md#thm-1-3)<!--/ref--> (2)）を適用すればよい。すると

$$
S_1(x) = \sum_{1 \le n \le x} \Lambda(n)\left(\frac{x}{n} - 1\right) = x \int_1^x \frac{\psi(t)}{t^2}\,dt
$$

を得る。ここで$\psi(t)$に近似$t$を入れてみると$x \int_1^x \frac{dt}{t} = x\log x$が主項として現れ、残る$O(x)$の1次項$x \int_1^\infty \frac{\psi(t) - t}{t^2}\,dt$の係数が実は$-(1 + \gamma_{\mathrm{E}})x$に一致することが、次の複素関数$F(s)$の極の相殺から自然に浮かび上がる（この積分値の直接導出は<!--ex:smoothed-reduction#exr-31-3|問題 {n}.3-->[問題 31.3](../exercises/ex31.md#exr-31-3)<!--/ex-->で確かめる）。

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

なぜ重み$\bigl(\frac{x}{n} - 1\bigr)_+$がこれほど好都合なのか。理由は2つある。第1に、後述の通り$x = e^u$でのラプラス＝メリン積分の核が$\frac{1}{s(s - 1)}$となり、コンパクト台試験関数のメリン変換と違って**複素平面上に零点を1つももたず**<!--mn:mn-31-7-->、非自明零点$\rho$の極がすべて生き残る。第2に、$\frac{1}{s(s - 1)}$が分母で$s^2$のオーダーで減衰するため、元の$\frac{1}{s}$よりも積分評価や留数構造が扱いやすい。

::: margin mn-31-7 | 零点を持たない核の利点 | 複素平面上に零点を1つももたず
もし一般の滑らかな重み$w$を使うと、そのメリン変換$\widetilde{w}(s)$が非自明零点$\rho$で偶然$0$になる（$\widetilde{w}(\rho) = 0$）とき、$-\frac{\zeta'(s)}{\zeta(s)}\widetilde{w}(s)$で極が消えてしまい、無零点性の検出に失敗する恐れがあります。重み$(x/n - 1)_+$のメリン核$\frac{1}{s(s-1)}$には零点が一切ないため、この取りこぼしが起きません。
:::

次の補題では、$G(x)$の最も素朴な上界、重み$x^{-s - 1}\,dx$によるメリン表示と高階導関数表示、そして$s = 1$の極の相殺を含む全平面の極・留数の構造を一度に確定させる。

<a id="lem-31-1"></a>
> **補題 31.1（$G(x)$の上界・メリン変換表示および$F(s)$の極相殺と留数）**
> 1. **連続性と初等的上界**
>    $G(x)$は$[1, \infty)$上の実数値連続関数であり、すべての$x \ge 1$で$\lvert G(x)\rvert \le 4x^2$（したがってすべての$u \ge 0$で$\lvert g(u)\rvert \le 4e^{2u}$）を満たす。
> 2. **メリン変換と高階導関数表示**
>    開半平面$\{\operatorname{Re}(s) > 1\}$上で広義積分は絶対収束し、
>
>    $$
>    F(s) = \int_1^{\infty} G(x)\,x^{-s - 1}\,dx = \int_0^{\infty} g(u)\,e^{-su}\,du
>    $$
>
>    が成り立つ。さらに任意の非負整数$j \in \mathbb{Z}_{\ge 0}$と$\operatorname{Re}(s) > 1$（とくに次節で用いる$\operatorname{Re}(s) > 2$）に対し、
>
>    $$
>    A_j(s) := \frac{(-1)^j F^{(j)}(s)}{j!} = \int_0^{\infty} g(u)\,\frac{u^j e^{-su}}{j!}\,du
>    $$
>
>    が絶対収束積分として成り立つ。
> 3. **$s = 1$の極相殺と全平面の極・留数の構造**
>    $F(s)$は$s = 1$に除去可能特異点をもち正則に延長され、**正の実軸$(0, \infty)$上に極をもたない**。$\mathbb{C}$における$F(s)$の真の極の集合は
>
>    $$
>    P_F = Z_\xi \cup \{0\} \cup \{-2k : k \in \mathbb{N}\}
>    $$
>
>    に等しく、すべての極は**単純極**であって、その留数は次で与えられる：
>    - 各非自明零点$\rho \in Z_\xi$（重複度$m_\rho := \operatorname{ord}_\rho(\zeta) \ge 1$）で$\operatorname{Res}_{s = \rho} F(s) = \frac{m_\rho}{\rho(1 - \rho)} \ne 0$。
>    - 原点$s = 0$で$\operatorname{Res}_{s = 0} F(s) = \frac{\zeta'(0)}{\zeta(0)} = \log(2\pi) > 0$。
>    - 各負の偶数$s = -2k$（$k \in \mathbb{N}$）で$\operatorname{Res}_{s = -2k} F(s) = -\frac{1}{2k(2k + 1)} \ne 0$。
>
>    とくに$\theta > 0$のとき、開半平面$\{\operatorname{Re}(s) > \theta\}$における$F(s)$の極は「$\operatorname{Re}(\rho) > \theta$を満たす$\zeta(s)$の非自明零点$\rho$」のみである。

**証明.** **(1)** 任意の有界閉区間$[1, X]$上では$n > X$の項が恒等的に$0$となるため、$S_1(x)$は有限個の連続関数$\Lambda(n)(x/n - 1)_+$（$2 \le n \le X$）の和であり、$G(x)$は$[1, \infty)$上で連続である。すべての$n \ge 2$で$0 \le \Lambda(n) \le \log n < n$であり、$1 \le n \le x$で$0 \le \frac{x}{n} - 1 < \frac{x}{n}$ゆえ

$$
0 \le S_1(x)
\le \sum_{2 \le n \le x} n\cdot\frac{x}{n}
\le x\lfloor x\rfloor \le x^2
$$

が成り立つ。さらに$x \ge 1$では$0 \le x\log x < x^2$、また$0 < \gamma_{\mathrm{E}} < 1$（<!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref--> (2)）より$0 < (1 + \gamma_{\mathrm{E}})x < 2x^2$であるから、三角不等式より$\lvert G(x)\rvert \le 4x^2$、$u = \log x \ge 0$とおいて$\lvert g(u)\rvert \le 4e^{2u}$を得る。

**(2)** まず$s \in \mathbb{C}$、$\sigma := \operatorname{Re}(s) > 1$をとる。各$n \ge 2$に対して$(x/n - 1)_+$は$1 \le x \le n$で$0$ゆえ

$$
\begin{aligned}
\int_1^{\infty} \left(\frac{x}{n} - 1\right)_+ x^{-s - 1}\,dx
&= \int_n^{\infty} \left(\frac{x}{n} - 1\right) x^{-s - 1}\,dx \\
&= \left[\frac{x^{1 - s}}{n(1 - s)} - \frac{x^{-s}}{-s}\right]_n^{\infty} \\
&= \frac{n^{-s}}{s - 1} - \frac{n^{-s}}{s} \\
&= \frac{n^{-s}}{s(s - 1)}
\end{aligned}
$$

となる。級数$\sum_{n=2}^\infty \Lambda(n)(x/n - 1)_+ x^{-s - 1}$は任意の有界閉区間$[1, X]$上で有限和に一致して一様収束し、かつ絶対値を付けた各項の積分は$\lvert x^{-s - 1}\rvert = x^{-\sigma - 1}$より上の公式を実数$\sigma > 1$に適用した$\frac{\Lambda(n)}{\sigma(\sigma - 1)n^\sigma}$となるため（絶対値を付けない複素変換の分母$s(s - 1)$とは区別される）、絶対積分の和は$\sum_{n=2}^\infty \frac{\Lambda(n)}{\sigma(\sigma - 1) n^\sigma} < \infty$と有限である。よって<!--ref:improper-schwartz#cor-17-1|第{n}章 系 {n}.1-->[第17章 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->より和と積分を交換して

$$
\int_1^{\infty} S_1(x)\,x^{-s - 1}\,dx
= \frac{1}{s(s - 1)}\sum_{n = 2}^{\infty} \frac{\Lambda(n)}{n^s}
= -\frac{\zeta'(s)}{\zeta(s)\,s(s - 1)}
$$

を得る。一方、主項側の2つの積分は$\operatorname{Re}(s) > 1$で部分積分により

$$
\begin{aligned}
\int_1^{\infty} (-x\log x)\,x^{-s - 1}\,dx
&= -\int_1^{\infty} (\log x)\,x^{-s}\,dx \\
&= \left[\frac{(\log x)x^{1 - s}}{s - 1}\right]_1^{\infty} - \frac{1}{s - 1}\int_1^{\infty} x^{-s}\,dx \\
&= -\frac{1}{(s - 1)^2}, \\
\int_1^{\infty} (1 + \gamma_{\mathrm{E}})x\cdot x^{-s - 1}\,dx
&= (1 + \gamma_{\mathrm{E}})\int_1^{\infty} x^{-s}\,dx \\
&= \frac{1 + \gamma_{\mathrm{E}}}{s - 1}
\end{aligned}
$$

となる（$x \to \infty$で$(\log x)x^{1 - \sigma} \to 0$）。これらを足し合わせると$\operatorname{Re}(s) > 1$で$F(s) = \int_1^\infty G(x)x^{-s - 1}\,dx$が成り立ち、変数変換$x = e^u$（$dx/x = du$）より$\int_0^\infty g(u)e^{-su}\,du$に等しい。ここでチェビシェフ評価$\psi(t) \ll t$と上述の部分和分公式から$S_1(x) \ll x\log x + x$、したがって$\lvert g(u)\rvert \ll (u + 1)e^u$が成り立つため、積分$\int_0^\infty g(u)e^{-su}\,du$は$\{\operatorname{Re}(s) > 1\}$全域で絶対収束する。<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->（または$s$に関する高階微分）により$j$回項別微分して$(-1)^j / j!$を掛ければ$A_j(s)$の絶対収束積分表示を得る。

**(3)** まず$s = 1$の周りの挙動を調べる。<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (3)と<!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref--> (2)より$h(s) := (s - 1)\zeta(s)$は$\operatorname{Re}(s) > 0$上で正則かつ$h(1) = 1,\ h'(1) = \gamma_{\mathrm{E}}$を満たすため、対数微分をとると$s \to 1$で

$$
-\frac{\zeta'(s)}{\zeta(s)}
= \frac{1}{s - 1} - \frac{h'(s)}{h(s)}
= \frac{1}{s - 1} - \gamma_{\mathrm{E}} + O(s - 1)
$$

となる。また$\frac{1}{s} = \frac{1}{1 + (s - 1)} = 1 - (s - 1) + O((s - 1)^2)$より$\frac{1}{s(s - 1)} = \frac{1}{s - 1} - 1 + O(s - 1)$であるから、両者を掛け合わせると

$$
\begin{aligned}
-\frac{\zeta'(s)}{\zeta(s)\,s(s - 1)}
&= \left(\frac{1}{s - 1} - \gamma_{\mathrm{E}} + O(s - 1)\right)\left(\frac{1}{s - 1} - 1 + O(s - 1)\right) \\
&= \frac{1}{(s - 1)^2} - \frac{1 + \gamma_{\mathrm{E}}}{s - 1} + O(1)
\end{aligned}
$$

となり、$F(s)$の定義の第2項$-\frac{1}{(s - 1)^2}$と第3項$+\frac{1 + \gamma_{\mathrm{E}}}{s - 1}$によって2位の極と1位の極が打ち消し合い、$s \to 1$で$F(s) = O(1)$となる<!--mn:mn-31-8-->。よって<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref--> (1)より$s = 1$は除去可能特異点であり、$F(s)$は$s = 1$で正則に延長される。

::: margin mn-31-8 | 2重の極相殺の仕組み | 2位の極と1位の極が打ち消し合い
核に$1/(s - 1)$があるために$-\zeta'(s)/\zeta(s)$の単純極と掛け合わされて$s = 1$に2位の極が生まれます。これを消すための$-1/(s - 1)^2$が$G(x)$の$-x\log x$に対応し、残る1位の極を消す$+\frac{1 + \gamma_{\mathrm{E}}}{s - 1}$が$+(1 + \gamma_{\mathrm{E}})x$に対応しています。
:::

他の極候補を順に点検しよう。正の実軸$\sigma \in (0, \infty) \setminus \{1\}$では$\zeta(\sigma) \ne 0$（$(0, 1)$で負、$(1, \infty)$で正）かつ正則であり$s(s - 1) \ne 0$ゆえ極はない。原点$s = 0$では$\zeta(0) = -\frac{1}{2} \ne 0$（<!--ref:explicit-formula#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-explicit-formula-and-spectrum.md#lem-23-1)<!--/ref--> (1)）であり$\frac{\zeta'(0)}{\zeta(0)} = \log(2\pi) > 0$より$s = 0$は単純極で、<!--ref:residues#prop-8-1|第{n}章 命題 {n}.1-->[第8章 命題 8.1](./ch08-laurent-series-and-residues.md#prop-8-1)<!--/ref--> (2)から

$$
\operatorname{Res}_{s = 0} F(s)
= \lim_{s \to 0}\left(-\frac{\zeta'(s)}{\zeta(s)(s - 1)}\right)
= \frac{\zeta'(0)}{\zeta(0)} = \log(2\pi) > 0
$$

となる。負の偶数$s = -2k$（$k \in \mathbb{N}$）は<!--ref:functional-equation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref--> (2)より$\zeta$の単純零点（$-\zeta'/\zeta$の留数$-1$）であり$-2k \notin \{0, 1\}$ゆえ単純極で、留数は$\frac{-1}{(-2k)(-2k - 1)} = -\frac{1}{2k(2k + 1)} \ne 0$である。最後に各非自明零点$\rho \in Z_\xi$（$\rho \notin \{0, 1\}$、$-\zeta'/\zeta$の留数$-m_\rho$）は$F$の単純極であり、留数は$-\frac{m_\rho}{\rho(\rho - 1)} = \frac{m_\rho}{\rho(1 - \rho)} \ne 0$である。それ以外の点では$\zeta$が正則非零かつ$s(s - 1) \ne 0$ゆえ$F$は正則である。$\blacksquare$

<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref-->によって、<!--ref:smoothed-reduction#sec-31-2|§{n}.2-->[§31.2](#sec-31-2)<!--/ref-->の<!--ref:smoothed-reduction#thm-31-2|定理 {n}.2-->[定理 31.2](#thm-31-2)<!--/ref-->とまったく同じ形で「すべての十分大きな$x$における平滑化残差$G(x)$の片側上界」から無零点性が導かれる。

<a id="prop-31-1"></a>
> **命題 31.1（全十分大きな$x$における$G(x)$の片側上界からの無零点帰着）**
> 定数$\theta \in (0, 1)$、$C > 0$、$X_0 \ge 1$が存在して、**すべての実数$x \ge X_0$**に対して片側上界
>
> $$
> G(x) \le C x^\theta
> $$
>
> が成り立つならば、リーマンゼータ関数$\zeta(s)$は開半平面$\{\operatorname{Re}(s) > \theta\}$に零点をもたない（すなわち$\Theta \le \theta$）。とくに$\theta = \frac{1}{2}$（あるいは$\frac{1}{2}$に上から近づく任意の$\theta = \frac{1}{2} + \varepsilon$）で成り立てばリーマン予想が従う。

**証明.** <!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (1)より$G(x)$は$[1, X_0]$上で連続ゆえ有界であり、<!--ref:smoothed-reduction#cor-31-1|系 {n}.1-->[系 31.1](#cor-31-1)<!--/ref--> (2)により十分大きな定数$C_1 \ge C$をとれば、すべての$x \ge 1$で$A(x) := C_1 x^\theta - G(x) \ge 0$となる。<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (2)より$\operatorname{Re}(s) > 1$（$\theta < 1$ゆえ$\operatorname{Re}(s) > \theta$）で

$$
M_A(s) := \int_1^{\infty} A(x)\,x^{-s - 1}\,dx = \frac{C_1}{s - \theta} - F(s)
$$

が成り立ち、左辺の積分は$\operatorname{Re}(s) > 1$で絶対収束するため$M_A$の収束軸$\sigma_c$は$\sigma_c \le 1$を満たす。仮に$\operatorname{Re}(\rho_0) > \theta$を満たす零点$\rho_0 \in Z_\xi$が存在したとすれば、<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (3)より$F(s)$は$s = \rho_0$（$\operatorname{Im}(\rho_0) \ne 0$ゆえ$\rho_0 \ne \theta$）に単純極をもつ。右辺の$\frac{C_1}{s - \theta} - F(s)$は半平面$\{\operatorname{Re}(s) > \theta\}$上の有理型関数であり、<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->により$\{\operatorname{Re}(s) > \max(\theta, \sigma_c)\}$上で正則な積分$M_A(s)$とは有理型関数の一致の定理（<!--ref:argument-products#prop-9-1|第{n}章 命題 {n}.1-->[第9章 命題 9.1](./ch09-argument-principle-and-rouche.md#prop-9-1)<!--/ref--> (2)）によって$\{\operatorname{Re}(s) > \max(\theta, \sigma_c)\}$上で一致する。もし$\sigma_c \le \theta$（$\sigma_c = -\infty$を含む）なら積分$M_A(s)$が$s = \rho_0$で正則となって右辺の$s = \rho_0$における極と矛盾するため、$\theta < \sigma_c \le 1$（$\sigma_c \in \mathbb{R}$は有限）となる。ところが<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (3)より$F(s)$は$(0, \infty)$上に極をもたないため、$\frac{C_1}{s - \theta} - F(s)$は実点$s = \sigma_c > \theta > 0$を中心とするある小開円板$D(\sigma_c, r)$（$r > 0$）上で正則となり、そこで積分$M_A(s)$を$\{\operatorname{Re}(s) > \sigma_c\} \cup D(\sigma_c, r)$へ正則延長して<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref--> (2)に矛盾する。ゆえに$\{\operatorname{Re}(s) > \theta\}$に零点は存在しない。$\blacksquare$

ここで、2026年の証明に関する2系統の記述の違いを明確にしておこう。ルーク・サーナウ（Luke Sernau）らによる短縮・再構成版（[`[Ser26]`](../references/bibliography.md#bib-ser26)、後の<!--ch:main-inequality-->[第44章](../outline.md#ch-main-inequality)<!--/ch-->で対比する）のように、十分大きな**すべての$x$**にわたって片側上界が得られる場合には、上の<!--ref:smoothed-reduction#prop-31-1|命題 {n}.1-->[命題 31.1](#prop-31-1)<!--/ref-->（ランダウの定理の直接適用）だけで無零点性が完結する。これに対し、ルビンスタインの解説[`[Rub26]`](../references/bibliography.md#bib-rub26) Part II §1で扱われる原版の枠組みでは、片側上界が保証されるのは全区間$[X_0, \infty)$ではなく、任意に大きいスケールに現れる**長い窓区間$x \in [Y, Y^{3/2}]$**の上に限られる。窓の外では$C x^\theta - G(x)$が負になる可能性が排除できないため、ランダウの定理をそのまま適用することができず、次節の新しい解析的仕掛けが必要になる。

---

<a id="sec-31-4"></a>
## §31.4 長い窓区間$[Y, Y^{3/2}]$における片側上界と高階微分による無零点帰着

::: prereq
### コーシーの評価式（高階導関数の上界） | <!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref-->
閉円板$\overline{D(z_0, r)}$を含む開集合上で正則な関数$f$と$M(r) := \max_{\lvert w - z_0\rvert = r}\lvert f(w)\rvert$に対する$\frac{\lvert f^{(j)}(z_0)\rvert}{j!} \le M(r) r^{-j}$。

### 有理型関数の極の孤立性とガンマ積分 | <!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->・<!--ref:gamma-function#lem-11-1|第{n}章 §{n}.1 補題 {n}.1-->[第11章 §11.1 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->
コンパクト集合内の極の有限性、および$a > 0,\ j \in \mathbb{Z}_{\ge 0}$に対する積分値$\int_0^\infty \frac{u^j e^{-au}}{j!}\,du = a^{-(j + 1)}$。

### 平滑化残差$G(x)$の高階導関数表示と$F(s)$の極・留数 | <!--ref:smoothed-reduction#def-31-2|§{n}.3 定義 {n}.2-->[§31.3 定義 31.2](#def-31-2)<!--/ref-->・<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref-->
$g(u) = G(e^u)$に対する$\lvert g(u)\rvert \le 4e^{2u}$、$A_j(s) = \int_0^\infty g(u)\frac{u^j e^{-su}}{j!}\,du$、および$F(s)$の単純極集合$P_F$と非零留数。
:::

なぜ「任意に大きい離散点列$x_k \to \infty$上で$G(x_k) \le C x_k^\theta$」と「任意に大きい$Y$に対する長い窓区間$[Y, Y^{3/2}]$全体で$G(x) \le C x^\theta$」を厳密に区別しなければならないのだろうか。もし仮定が離散点列の上だけなら、たとえ$\operatorname{Re}(\rho) > \theta$の零点が存在して$G(x)$が大きく振動していても、波が負の谷を向く点列$x_k$だけを選んで並べれば条件が満たされてしまう。したがって**任意の発散点列上での上界とはまったく別物です**<!--mn:mn-31-9-->。

::: margin mn-31-9 | 窓区間と離散点列の差 | 任意の発散点列上での上界とはまったく別物です
対数座標$u = \log x$で見ると、閉区間$[Y, Y^{3/2}]$は区間$[U, \frac{3}{2}U]$（$U = \log Y$）に対応し、その長さ$\frac{1}{2}U$は$Y \to \infty$とともに無限大へ広がります。これに対して定数倍の窓$[Y, 2Y]$は対数幅$\log 2$が一定のままであり、高階微分で尾部を指数的に切り落とすことができません。
:::

直観を確かめるため、<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (3)で現れた単純零点の留数$\frac{1}{\rho(1 - \rho)}$に着目した単純なモデルを見よう。実際の$\zeta(s)$には臨界線外の零点は確認されておらず、このモデルも実際の零点の存在を主張するものではないが、仮に$\rho = \beta + i\tau$（$\beta > \frac{1}{2},\ \tau > 0$）と共役$\overline{\rho}$の1対だけを取り出してその寄与を$x^{1/2}$で割った波形を対数座標$u = \log x$で表すと

$$
W(u) := 2\exp\!\left(\left(\beta - \frac{1}{2}\right)u\right)\operatorname{Re}\!\left[\frac{\exp(i\tau u)}{\rho(1 - \rho)}\right]
$$

になる。対数窓$[U, \frac{3}{2}U]$の幅$\frac{1}{2}U$が周期$\frac{2\pi}{\tau}$に比べて十分大きければ、窓の中に位相の山（$\operatorname{Re}[\exp(i\tau u)/(\rho(1 - \rho))]$の位相が$2\pi$の整数倍となり$\cos = 1$をとる点）が必ず入り、振幅$\frac{2\exp((\beta - 1/2)u)}{\lvert\rho(1 - \rho)\rvert}$が$1$を上回るかどうかの様子を下の図解で観察できる。ただしこれは1対の零点だけを抜き出したモデルにすぎず、他の無数の零点や他項の相殺を含む$G(x)$本体の証明にはならない。本節の定理の厳密な証明は、直後に述べる高階微分法によって行う。

<a id="fig-31-02"></a>
::: figure fig-31-02 対話型図解 31.2：仮想の零点と片側上界（未実装）
左パネルでは$u \in [0, 60]$上で1対の仮想零点モデル$W(u)$の振幅包絡線と基準線$1$（縦軸$\log_{10}$表示）および対数窓$[U, 3U/2]$を表示する（$\tau$は教材用の仮値であり、実際の零点を主張しない）。右パネルでは窓内の正規化余弦波と閾値曲線$1/\text{振幅}$を同一の線形軸に描き、位相の山が窓内に存在する場合と存在しない場合を区別しながらモデルの挙動を確かめる（本図解は未実装であり、1対モデルでの観察は定理 31.3の証明の代替ではない）。
:::

では、高階微分$A_j(s) = \frac{(-1)^j F^{(j)}(s)}{j!} = \int_0^\infty g(u)\frac{u^j e^{-su}}{j!}\,du$（$\operatorname{Re}(s) = \sigma > 2$）はどのようにして長い窓区間$[U, \frac{3}{2}U]$の情報だけを切り出すのか。非負関数$u \mapsto u^j e^{-(\sigma - 2)u}$の対数微分$\frac{j}{u} - (\sigma - 2)$は$u_* = \frac{j}{\sigma - 2}$で零となる。そこで階数$j$を$\frac{5}{4}(\sigma - 2)U$に最も近い整数に選ぶと、ピーク位置$u_* \approx \frac{5}{4}U$が窓$[U, \frac{3}{2}U]$のちょうど中央に据わり、窓外の積分が階数$j$に関して指数的に押し潰される。まずこの尾部評価を初等的な微積分で証明しよう。

<a id="lem-31-2"></a>
> **補題 31.2（関数$v e^{1 - v}$によるガンマ積分の指数尾部評価）**
> 関数$\phi(v) := v e^{1 - v}$（$v \ge 0$）を考える。
>
> 1. $\phi(v)$は$[0, 1]$で狭義単調増加、$[1, \infty)$で狭義単調減少であり、$v = 1$で唯一の最大値$\phi(1) = 1$をとる。とくに$\frac{4}{5} < \frac{17}{20} < 1 < \frac{23}{20} < \frac{6}{5}$に対し、極限の両端$\frac{4}{5}, \frac{6}{5}$での値の最大より少し大きい定数
>
>    $$
>    \eta := \max\!\left(\phi\!\left(\frac{17}{20}\right),\, \phi\!\left(\frac{23}{20}\right)\right)
>    $$
>
>    は$0 < \eta < 1$を満たす絶対定数である。
> 2. 任意の実数$\sigma > 2$と$Y \ge \exp\!\bigl(\frac{12}{\sigma - 2}\bigr)$（$U := \log Y \ge \frac{12}{\sigma - 2}$）に対し、$\frac{5}{4}(\sigma - 2)U$に最も近い整数$j$（半整数の場合は切り上げ・切り下げのいずれを選んでもよく、$\lvert j - \frac{5}{4}(\sigma - 2)U\rvert \le \frac{1}{2}$かつ$j \ge 15$）をとる。このとき窓外領域$E_U := [0, U) \cup (\frac{3}{2}U, \infty)$上の積分は、$\sigma, Y, j$に依らない絶対定数$K_\eta > 0$および$c := \log\!\bigl(\frac{1 + \eta}{2\eta}\bigr) > 0$（すなわち$\frac{2\eta}{1 + \eta} = e^{-c} \in (0, 1)$）を用いて
>
>    $$
>    \int_{E_U} \frac{u^j e^{-(\sigma - 2)u}}{j!}\,du
>    \le \frac{K_\eta}{\sigma - 2}\left(\frac{2\eta}{1 + \eta}\right)^j \frac{1}{(\sigma - 2)^j}
>    = \frac{K_\eta}{\sigma - 2}\bigl(e^c(\sigma - 2)\bigr)^{-j}
>    $$
>
>    と評価される。

**証明.** **(1)** $\phi'(v) = (1 - v)e^{1 - v}$より、$0 < v < 1$で$\phi'(v) > 0$、$v > 1$で$\phi'(v) < 0$、かつ$\phi(1) = 1$である。単調性から$0 < \phi(\frac{4}{5}) < \phi(\frac{17}{20}) < 1$および$0 < \phi(\frac{6}{5}) < \phi(\frac{23}{20}) < 1$が成り立ち、$0 < \eta < 1$、したがって$\frac{2\eta}{1 + \eta} < 1$すなわち$c > 0$が従う。

**(2)** $(\sigma - 2)U \ge 12$より$\frac{1}{2} \le \frac{1}{24}(\sigma - 2)U$であるから、$\lvert j - \frac{5}{4}(\sigma - 2)U\rvert \le \frac{1}{2}$から

$$
\frac{29}{24}(\sigma - 2)U \le j \le \frac{31}{24}(\sigma - 2)U
$$

を得る（とくに$j \ge \frac{29}{24}\cdot 12 = 14.5$ゆえ整数として$j \ge 15$）。よって変数変換$v := \frac{(\sigma - 2)u}{j}$（$du = \frac{j}{\sigma - 2}\,dv$）を行うと、窓の両端に対応する$v$の値は

$$
\begin{aligned}
v_1 &:= \frac{(\sigma - 2)U}{j} \le \frac{24}{29} < \frac{17}{20}, \\
v_2 &:= \frac{3(\sigma - 2)U}{2j} \ge \frac{36}{31} > \frac{23}{20}
\end{aligned}
$$

を満たす（$\frac{24}{29} = \frac{480}{580} < \frac{493}{580} = \frac{17}{20}$、$\frac{36}{31} = \frac{720}{620} > \frac{713}{620} = \frac{23}{20}$）。ゆえに$E_U$に対応する像$V_U := [0, v_1) \cup (v_2, \infty)$は$[0, \frac{17}{20}] \cup [\frac{23}{20}, \infty)$に含まれ、(1)の単調性よりすべての$v \in V_U$で$\phi(v) \le \eta$が成り立つ。

ここで$u^j e^{-(\sigma - 2)u} = \left(\frac{j}{e(\sigma - 2)}\right)^j \phi(v)^j$と書けることと、全区間上の積分公式$\int_0^\infty \frac{u^j e^{-(\sigma - 2)u}}{j!}\,du = \frac{1}{(\sigma - 2)^{j + 1}}$（<!--ref:gamma-function#lem-11-1|第{n}章 補題 {n}.1-->[第11章 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->）を比の形で組み合わせると、共通定数因子$\frac{1}{j!}\bigl(\frac{j}{e(\sigma - 2)}\bigr)^j \frac{j}{\sigma - 2}$が上下で約分され、

$$
\frac{\displaystyle \int_{E_U} \frac{u^j e^{-(\sigma - 2)u}}{j!}\,du}{\displaystyle (\sigma - 2)^{-(j + 1)}}
= \frac{\displaystyle \int_{V_U} \phi(v)^j\,dv}{\displaystyle \int_0^{\infty} \phi(v)^j\,dv}
$$

が厳密に成り立つ（スターリングの公式を使わずに階乗$j!$の比を消去できる）。

分子については$V_U$上で$\phi(v)^{j - 1} \le \eta^{j - 1}$（$j \ge 15$）および$\int_0^\infty \phi(v)\,dv = e\int_0^\infty v e^{-v}\,dv = e$より

$$
\int_{V_U} \phi(v)^j\,dv
\le \eta^{j - 1}\int_0^{\infty} \phi(v)\,dv
= \frac{e}{\eta}\,\eta^j
$$

と抑えられる。一方、分母については$\phi(1) = 1 > \frac{1 + \eta}{2}$と$\phi$の連続性により、$\eta$のみに依存する定数$\delta_\eta > 0$（閉区間$[1 - \delta_\eta, 1 + \delta_\eta] \subset (0, \infty)$）を選んで、この区間上のすべての$v$で$\phi(v) \ge \frac{1 + \eta}{2}$となるようにとれる。よって

$$
\int_0^{\infty} \phi(v)^j\,dv
\ge \int_{1 - \delta_\eta}^{1 + \delta_\eta} \phi(v)^j\,dv
\ge 2\delta_\eta \left(\frac{1 + \eta}{2}\right)^j
$$

が得られる。分子と分母の上下評価を合わせ、絶対定数$K_\eta := \frac{e}{2\eta\delta_\eta} > 0$とおけば、

$$
\int_{E_U} \frac{u^j e^{-(\sigma - 2)u}}{j!}\,du
\le \frac{K_\eta}{\sigma - 2}\left(\frac{2\eta}{1 + \eta}\right)^j \frac{1}{(\sigma - 2)^j}
= \frac{K_\eta}{\sigma - 2}\bigl(e^c(\sigma - 2)\bigr)^{-j}
$$

が証明された。$\blacksquare$

いよいよ本節の主定理、すなわち長い窓区間$[Y, Y^{3/2}]$上の片側上界のみから$\operatorname{Re}(s) > \theta$の無零点性を結論づける定理を証明する。

<a id="thm-31-3"></a>
> **定理 31.3（無条件：長い窓区間$[Y, Y^{3/2}]$の片側上界からの無零点帰着）**
> 定数$\theta \in (0, 1)$および$C > 0$が存在し、任意に大きい実数$Y$に対して（すなわち任意の$Y_0 \ge 1$に対してある実数$Y \ge Y_0$が存在して）、閉区間$[Y, Y^{3/2}]$に属する**すべての**実数$x \in [Y, Y^{3/2}]$につき片側上界
>
> $$
> G(x) \le C x^\theta
> $$
>
> が成り立つと仮定する。このとき、リーマンゼータ関数$\zeta(s)$は開半平面$\{\operatorname{Re}(s) > \theta\}$に零点をもたない（すなわち$\Theta \le \theta$）。とくに$\theta = \frac{1}{2}$で成り立つならば（または$\frac{1}{2}$へ上から近づく任意の$\theta = \frac{1}{2} + \varepsilon$に対して、$\varepsilon$に依存してよい定数$C_\varepsilon > 0$で成り立つならば）、リーマン予想（$\Theta = \frac{1}{2}$）が従う。

**証明.** **ステップ1（正部分$g_+$による$\lvert A_j(\sigma + it)\rvert + A_j(\sigma)$の片側評価）.** 任意の実数$\sigma > 2$、$t \in \mathbb{R}$、$j \in \mathbb{Z}_{\ge 0}$をとる。絶対値$\lvert A_j(\sigma + it)\rvert$に対し$\lvert\omega\rvert = 1$を満たす複素数$\omega$（$A_j(\sigma + it) = 0$なら$\omega = 1$、非零なら$\omega := \overline{A_j(\sigma + it)} / \lvert A_j(\sigma + it)\rvert$）を選べば$\lvert A_j(\sigma + it)\rvert = \omega A_j(\sigma + it) = \operatorname{Re}\bigl(\omega A_j(\sigma + it)\bigr)$となる。また$g(u)$と$\frac{u^j e^{-\sigma u}}{j!}$は実数値であるため、<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (2)の積分表示から

$$
\lvert A_j(\sigma + it)\rvert + A_j(\sigma)
= \int_0^{\infty} g(u)\,\bigl(1 + \operatorname{Re}(\omega e^{-itu})\bigr)\,\frac{u^j e^{-\sigma u}}{j!}\,du
$$

を得る。すべての$u \ge 0$で$\lvert\operatorname{Re}(\omega e^{-itu})\rvert \le \lvert\omega e^{-itu}\rvert = 1$ゆえ$0 \le 1 + \operatorname{Re}(\omega e^{-itu}) \le 2$である。さらに$g$の正部分$g_+(u) := \max(g(u), 0) \ge 0$は$g(u) \le g_+(u)$を満たし、積の因子$\frac{u^j e^{-\sigma u}}{j!}$も非負であるから、

$$
\lvert A_j(\sigma + it)\rvert + A_j(\sigma)
\le 2\int_0^{\infty} g_+(u)\,\frac{u^j e^{-\sigma u}}{j!}\,du
$$

がすべての$t \in \mathbb{R}$に対して成り立つ。

**ステップ2（十分大きな実中心$\sigma > 2$の固定と$A_j$の上界）.** <!--ref:smoothed-reduction#lem-31-2|補題 {n}.2-->[補題 31.2](#lem-31-2)<!--/ref--> (2)の絶対定数$c > 0$（$e^{-c} = \frac{2\eta}{1 + \eta} \in (0, 1)$）をとり、不等式$e^{-c}(\sigma - \theta) < \sigma - 2$、すなわち

$$
e^c(\sigma - 2) > \sigma - \theta
$$

が成り立つ十分大きな実数$\sigma > 2$（具体的には$\sigma > 2 + \frac{2 - \theta}{e^c - 1}$）を1つ選んで**以後この証明を通じて固定**する。

仮定より$\sigma$に応じて$Y \ge \exp\!\bigl(\frac{12}{\sigma - 2}\bigr)$を満たす窓区間$[Y, Y^{3/2}]$（このような$Y$はいくらでも大きく選べる）を任意にとり、$U := \log Y$とおき、<!--ref:smoothed-reduction#lem-31-2|補題 {n}.2-->[補題 31.2](#lem-31-2)<!--/ref--> (2)の整数$j$（$\frac{5}{4}(\sigma - 2)U$に最も近い整数）を選ぶ。ステップ1の右辺を窓内$[U, \frac{3}{2}U]$と窓外$E_U = [0, U) \cup (\frac{3}{2}U, \infty)$に分割しよう。

- **窓内の評価**
  $u \in [U, \frac{3}{2}U]$すなわち$x = e^u \in [Y, Y^{3/2}]$では、仮定$g(u) \le C e^{\theta u}$と$C e^{\theta u} > 0$より$0 \le g_+(u) \le C e^{\theta u}$である。ゆえに$\sigma - \theta > 2 - \theta > 1$を用いて全区間へ広げることで

  $$
  \int_U^{\frac{3}{2}U} g_+(u)\,\frac{u^j e^{-\sigma u}}{j!}\,du
  \le C\int_0^{\infty} \frac{u^j e^{-(\sigma - \theta)u}}{j!}\,du
  = \frac{C}{(\sigma - \theta)^{j + 1}}
  $$

  を得る。
- **窓外の評価**
  <!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (1)よりすべての$u \ge 0$で$0 \le g_+(u) \le \lvert g(u)\rvert \le 4e^{2u}$である。<!--ref:smoothed-reduction#lem-31-2|補題 {n}.2-->[補題 31.2](#lem-31-2)<!--/ref--> (2)と$\sigma$の選択条件$e^c(\sigma - 2) > \sigma - \theta$を用いれば

  $$
  \begin{aligned}
  \int_{E_U} g_+(u)\,\frac{u^j e^{-\sigma u}}{j!}\,du
  &\le 4\int_{E_U} \frac{u^j e^{-(\sigma - 2)u}}{j!}\,du \\
  &\le \frac{4K_\eta}{\sigma - 2}\bigl(e^c(\sigma - 2)\bigr)^{-j} \\
  &\le \frac{4K_\eta}{\sigma - 2}(\sigma - \theta)^{-j}
  \end{aligned}
  $$

  が従う。

以上2つをステップ1の不等式へ戻すと、$Y$（したがって$j$）および$t \in \mathbb{R}$に一切依存しない定数$C_1 := \frac{2C}{\sigma - \theta} + \frac{8K_\eta}{\sigma - 2} > 0$に対して、すべての$t \in \mathbb{R}$で

$$
\lvert A_j(\sigma + it)\rvert + A_j(\sigma) \le C_1(\sigma - \theta)^{-j}
$$

が成り立つ。

**ステップ3（背理法と垂直線上の中心移動による一意最近極の構成）.** 背理法により、$\operatorname{Re}(\rho_1) > \theta$を満たす$\zeta(s)$の零点$\rho_1 = \beta_1 + i\gamma_1$が存在すると仮定する。<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (3)より$\rho_1 \in P_F$である。実中心$\sigma > 2$から$F$の極集合$P_F$までの距離$\operatorname{dist}(\sigma, P_F) := \inf_{p \in P_F}\lvert\sigma - p\rvert \ge \sigma - 1 > 1$を用い、半径

$$
R := \min\bigl(\sigma - \theta,\, \operatorname{dist}(\sigma, P_F)\bigr) > 0
$$

とおく。次に、垂直線$\operatorname{Re}(s) = \sigma$上に$\operatorname{dist}(s_1, P_F) < R$を満たす点$s_1 = \sigma + it_1$（$t_1 \in \mathbb{R}$）が存在することを確認する：

- **$\operatorname{dist}(\sigma, P_F) > \sigma - \theta$（すなわち$R = \sigma - \theta$）の場合**
  $s_1 := \sigma + i\gamma_1$とおけば$\operatorname{dist}(s_1, P_F) \le \lvert s_1 - \rho_1\rvert = \sigma - \beta_1 < \sigma - \theta = R$となる。
- **$\operatorname{dist}(\sigma, P_F) \le \sigma - \theta$（すなわち$R = \operatorname{dist}(\sigma, P_F) \le \sigma - \theta$）の場合**
  $P_F$は$\mathbb{C}$内に集積点をもたず局所有限である（<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (1)）から、任意の有界閉円板と$P_F$の交わりは有限集合である。とくに$\rho_1 \in P_F$をとれば有界閉円板$\overline{D(\sigma, \lvert\sigma - \rho_1\rvert)}$内の極が有限個であるため最短距離$R = \operatorname{dist}(\sigma, P_F)$は達成され、$\overline{D(\sigma, R)} \cap P_F$は非空な有限集合となる。この集合の任意の元$p$は$\lvert\sigma - p\rvert = R \le \sigma - \theta < \sigma$を満たす。ところが<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (3)より$F(s)$の実軸上の極は$0$および$-2k$（$k \in \mathbb{N}$）のみであって$\sigma$からの距離が$\ge \sigma > R$であるため（**$\operatorname{Re}(s) > 0$に実極をもたない**）、交わり$P_F \cap \overline{D(\sigma, R)}$の元はすべて非零の虚部をもつ。共役対称性（<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (3)）により虚部$\gamma^{(1)} > 0$をもつ極$\rho^{(1)} = \beta^{(1)} + i\gamma^{(1)} \in P_F \cap \overline{D(\sigma, R)}$が存在するため、$t_1 := \frac{1}{2}\gamma^{(1)} > 0$、$s_1 := \sigma + it_1$とおけば

  $$
  \lvert s_1 - \rho^{(1)}\rvert^2
  = (\sigma - \beta^{(1)})^2 + \left(\frac{\gamma^{(1)}}{2}\right)^2
  = R^2 - \frac{3}{4}(\gamma^{(1)})^2 < R^2
  $$

  となり、$\operatorname{dist}(s_1, P_F) < R$を満たす。

以下、距離の下限をとる際に候補集合が空である場合は下限を$+\infty$（かつ実数$a$に対し$\min(a, +\infty) := a$）と規約する。極集合$P_F$のすべての元は実部が$1$以下であるのに対し、中心$s_1 = \sigma + it_1$は垂直線$\operatorname{Re}(s) = \sigma > 2$上にあるため、任意の$p \in P_F$で$\lvert s_1 - p\rvert \ge \sigma - 1 > 1$である。さらに$\operatorname{dist}(s_1, P_F) < R$かつ$P_F$が局所有限であることから、有界閉円板$\overline{D(s_1, R)}$と$P_F$の交わりは非空な有限集合であり、最短距離$d_1 := \operatorname{dist}(s_1, P_F) \in (0, R)$は実際に達成され、$S_{\min} := \{p \in P_F : \lvert s_1 - p\rvert = d_1\} \subset P_F \cap \overline{D(s_1, R)}$は非空な有限集合となる。もし$S_{\min}$の2点$p' = \beta' + i\gamma'$、$p'' = \beta'' + i\gamma'' \in S_{\min}$の虚部が等しい（$\gamma' = \gamma''$）とすれば、両者は$s_1$を中心とする半径$d_1$の同一円周上にあり$(\sigma - \beta')^2 + (t_1 - \gamma')^2 = d_1^2 = (\sigma - \beta'')^2 + (t_1 - \gamma'')^2$ゆえ$(\sigma - \beta')^2 = (\sigma - \beta'')^2$となるが、極はすべて垂直線$\operatorname{Re}(s) = \sigma$より左側の半平面$\{\operatorname{Re}(s) \le 1\}$にある（$\sigma - \beta' > 0,\ \sigma - \beta'' > 0$）ため$\beta' = \beta''$となって一致する。したがって$S_{\min}$の相異なる元の虚部はすべて相異なる。

そこで有限集合$S_{\min}$の中で虚部が最大のただ1つの極を$p_* = \beta_* + i\gamma_*$とし、次の距離を$d_2 := \inf\{\lvert s_1 - p\rvert : p \in P_F \setminus S_{\min}\}$とおく。$P_F \setminus S_{\min}$が空なら規約より$d_2 = +\infty > d_1$であり、非空なら1点$q_0 \in P_F \setminus S_{\min}$をとると$P_F$の局所有限性より有界閉円板$\overline{D(s_1, \lvert s_1 - q_0\rvert)}$内の候補$(P_F \setminus S_{\min}) \cap \overline{D(s_1, \lvert s_1 - q_0\rvert)}$が有限集合となって最小値$d_2$が達成されるため、$S_{\min}$の定義から$d_2 > d_1$が成り立つ。そこで正の数$\delta := \frac{1}{3}\min(R - d_1,\, d_2 - d_1) > 0$を選び、中心$s_1$を垂直線$\operatorname{Re}(s) = \sigma$に沿って上へずらした点$s_0 := s_1 + i\delta = \sigma + it_0$（$t_0 := t_1 + \delta$）をとる。この摂動によって最近距離そのものが$d_1$より減るとは限らない（たとえば$\gamma_* \le t_1$なら増える）が、摂動後もその距離が$R$（$\le \sigma - \theta$）未満に保たれ、かつ$p_*$が唯一の最近極になれば十分である。実際：

1. $0 < \sigma - 1 \le d := \lvert s_0 - p_*\rvert \le \lvert s_1 - p_*\rvert + \delta = d_1 + \delta < R \le \sigma - \theta$。
2. 任意の$p = \beta + i\gamma \in S_{\min} \setminus \{p_*\}$では$\delta > 0$、$\gamma < \gamma_*$かつ$\lvert s_1 - p\rvert = \lvert s_1 - p_*\rvert = d_1$ゆえ

   $$
   \lvert s_0 - p\rvert^2 - \lvert s_0 - p_*\rvert^2 = 2\delta(\gamma_* - \gamma) > 0
   $$

   すなわち$\lvert s_0 - p\rvert > d$。
3. 任意の$p \in P_F \setminus S_{\min}$でも$\lvert s_0 - p\rvert \ge \lvert s_1 - p\rvert - \delta \ge d_2 - \delta > d_1 + \delta \ge d$。

よって他極までの距離の下限$d' := \inf_{p \in P_F \setminus \{p_*\}}\lvert s_0 - p\rvert$も（候補が空なら$+\infty$、非空なら同じく$P_F$の局所有限性により有界閉円板内で最小値が達成されて）$d' > d$を満たす。したがって$s_0 = \sigma + it_0$から最も近い$F$の極は$p_*$のみであり、距離$0 < d < \min(R, d') \le R \le \sigma - \theta$によって、ただ1つの最近極を選び出せる<!--mn:mn-31-10-->。

::: margin mn-31-10 | 垂直線上の微調整 | ただ1つの最近極を選び出せる
たとえば$s_1$から等距離に共役対などの複数の極があると、主極を1本だけ差し引いても別の極が同じ円周上に乗ってしまいます。中心を垂直線$\operatorname{Re}(s) = \sigma$上で上向きに正の量$\delta$だけ動かすと、最近距離そのものが減るとは限りませんが$R$未満を保ったまま、同一円周上の極の虚部がすべて異なることから虚部最大の極だけがただ1つの最近極になります。
:::

**ステップ4（極を引いた残りと実中心のコーシー評価による矛盾）.** 半径$r$を

$$
d < r < \min(R, d')
$$

（とくに$d < r < R \le \sigma - \theta$）を満たすように1つ選んで固定する。

まず実中心$\sigma$の周りでは、$R \le \operatorname{dist}(\sigma, P_F)$より開円板$D(\sigma, R)$内に$F$の極が存在しない。したがって$F$は閉円板$\overline{D(\sigma, r)} \subset D(\sigma, R)$上で正則であり、コーシーの評価式（<!--ref:cauchy-integral#thm-6-5|第{n}章 定理 {n}.5-->[第6章 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (3)）より$M_1 := \max_{\lvert w - \sigma\rvert = r}\lvert F(w)\rvert < \infty$に対して$\lvert A_j(\sigma)\rvert = \frac{\lvert F^{(j)}(\sigma)\rvert}{j!} \le M_1 r^{-j}$が成り立つ。また$A_j(\sigma) \in \mathbb{R}$より$-A_j(\sigma) \le \lvert A_j(\sigma)\rvert$であるから、ステップ2の結果（$t = t_0$）と$r < \sigma - \theta$（すなわち$(\sigma - \theta)^{-j} < r^{-j}$）を合わせると、

$$
\begin{aligned}
\lvert A_j(s_0)\rvert
&\le \bigl(\lvert A_j(s_0)\rvert + A_j(\sigma)\bigr) + \lvert A_j(\sigma)\rvert \\
&\le C_1(\sigma - \theta)^{-j} + M_1 r^{-j} \\
&\le (C_1 + M_1) r^{-j}
\end{aligned}
$$

を得る。

次に移動中心$s_0$の周りを見る。<!--ref:smoothed-reduction#lem-31-1|補題 {n}.1-->[補題 31.1](#lem-31-1)<!--/ref--> (3)より$p_* \in P_F$は$F$の単純極であり、留数$\kappa_* := \operatorname{Res}_{s = p_*} F(s)$は$\kappa_* \ne 0$を満たす。また開円板$D(s_0, \min(R, d'))$内にある$F$の極は$p_*$だけであるため、主部を差し引いた関数

$$
H_*(s) := F(s) - \frac{\kappa_*}{s - p_*}
$$

は$s = p_*$を除去可能特異点として$D(s_0, \min(R, d'))$上の正則関数へ延長される（とくに$\overline{D(s_0, r)} \subset D(s_0, \min(R, d'))$上で正則）。再びコーシーの評価式を$H_*$の中心$s_0$・半径$r$に適用すれば、$M_2 := \max_{\lvert w - s_0\rvert = r}\lvert H_*(w)\rvert < \infty$に対して

$$
\left\lvert \frac{(-1)^j H_*^{(j)}(s_0)}{j!}\right\rvert \le M_2 r^{-j}
$$

が成り立つ。

一方、$\frac{(-1)^j}{j!}\frac{d^j}{ds^j}\bigl(\frac{\kappa_*}{s - p_*}\bigr)\big|_{s = s_0} = \frac{\kappa_*}{(s_0 - p_*)^{j + 1}}$であり$\lvert s_0 - p_*\rvert = d$であるから、等式$F(s) = \frac{\kappa_*}{s - p_*} + H_*(s)$と三角不等式より

$$
\begin{aligned}
\frac{\lvert\kappa_*\rvert}{d^{j + 1}}
&= \left\lvert A_j(s_0) - \frac{(-1)^j H_*^{(j)}(s_0)}{j!}\right\rvert \\
&\le \lvert A_j(s_0)\rvert + \left\lvert \frac{(-1)^j H_*^{(j)}(s_0)}{j!}\right\rvert \\
&\le (C_1 + M_1 + M_2) r^{-j},
\end{aligned}
$$

両辺に$r^j$を掛けて整理すると

$$
\frac{\lvert\kappa_*\rvert}{d}\left(\frac{r}{d}\right)^j \le C_1 + M_1 + M_2
$$

が導かれる。ここで$\sigma, s_0, d, r, \kappa_*, C_1, M_1, M_2$はいずれも窓の規模$Y$に依存しない固定された数である。他方、仮定より$Y \ge \exp\!\bigl(\frac{12}{\sigma - 2}\bigr)$はいくらでも大きくとれるため、対応する整数$j$（$\frac{5}{4}(\sigma - 2)\log Y$に最も近い整数）を限りなく大きくできる。ところが$r > d > 0$より$\frac{r}{d} > 1$かつ$\lvert\kappa_*\rvert > 0$であるため、$j \to \infty$で左辺は$+\infty$へ発散し、固定定数$C_1 + M_1 + M_2$以下であることに矛盾する。ゆえに$\{\operatorname{Re}(s) > \theta\}$に$\zeta(s)$の零点は存在せず、$\Theta \le \theta$が証明された。最後の主張は<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->による。$\blacksquare$

この背理法がリーマン予想の成立下（$\Theta = \frac{1}{2} = \theta$）でどこで止まるかも確認しておこう。すべての非自明零点が$\operatorname{Re}(\rho) = \frac{1}{2}$に乗っているときは、どの実中心$\sigma > 2$からも非自明零点までの距離が$\sigma - \frac{1}{2}$より厳密に大きく（虚部が非零のため）、かつ実軸$(0, \infty)$に極がないため$R = \sigma - \frac{1}{2}$となる。したがって垂直線$\operatorname{Re}(s) = \sigma$上のどの点$s_1$から極までの距離も$\sigma - \frac{1}{2} = R$以上になり、ステップ3で要求した条件$d < R$を満たす中心$s_0$を作ることができない。まさに$\operatorname{Re}(\rho_1) > \theta$の零点が存在するときだけ$d < R$が開くという仕組みになっている。

::: tip ここを覚えておこう（後の章への伏線）：二つの帰着定理のその先の活躍
本章で築いた2本の柱は、続く第IV部と第V部でそのまま実戦投入されます。
1. **<!--ch:primes-in-progressions-->[第33章](../outline.md#ch-primes-in-progressions)<!--/ch-->のディリクレ算術級数定理**
   実二次指標$\chi$に対して$L(1, \chi) \ne 0$を証明する場面で、非負係数ディリクレ級数の性質と<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref-->を直接適用します。
2. **<!--ch:dirichlet-grh-->[第34章](../outline.md#ch-dirichlet-grh)<!--/ch-->と<!--ch:theta-lifts..main-inequality-->[第41章](../outline.md#ch-theta-lifts)〜[第44章](../outline.md#ch-main-inequality)<!--/ch-->の片側帰着**
   ディリクレ$L$関数に対する一般化リーマン予想（GRH）版の片側帰着も本章と同じ仕組みで示され、第V部で主要不等式(M)から窓区間$[Y, Y^{3/2}]$（または十分大きな全$x$）での片側上界を引き出した瞬間、<!--ref:smoothed-reduction#thm-31-3|定理 {n}.3-->[定理 31.3](#thm-31-3)<!--/ref-->（および<!--ref:smoothed-reduction#prop-31-1|命題 {n}.1-->[命題 31.1](#prop-31-1)<!--/ref-->）によってリーマン予想の証明が閉じます。
:::

---

<a id="sec-31-5"></a>
## §31.5 演習問題

本章の理論を具体的な計算例と一般化によって定着させるため、次の4問を用意した。詳細なヒントと解答は[演習問題ページ](../exercises/ex31.md)を参照せよ。

1. **問題 31.1（計算・証明｜★★☆）**
   収束境界$s = 0$で有限値に収束しながら正則延長できない非負関数積分の具体例、およびメルテンス関数$M(x) = \sum_{n \le x}\mu(n)$の片側上界から無零点性を導く帰着（<!--ex:smoothed-reduction#exr-31-1|問題 31.1-->[問題 31.1](../exercises/ex31.md#exr-31-1)<!--/ex-->）。
2. **問題 31.2（証明・対比｜★★☆）**
   第1チェビシェフ関数$\vartheta(x) - x$の$\Omega_-$振動、および$\Theta = \frac{1}{2}$の場合に素数2乗バイアス$\psi(x) - \vartheta(x) \sim \sqrt{x}$がリトルウッドの符号逆転との間に生む違いの検証（<!--ex:smoothed-reduction#exr-31-2|問題 31.2-->[問題 31.2](../exercises/ex31.md#exr-31-2)<!--/ex-->）。
3. **問題 31.3（計算・証明｜★★★）**
   積分等式$\int_1^\infty \frac{\psi(t) - t}{t^2}\,dt = -(1 + \gamma_{\mathrm{E}})$を用いた$G(x)$の無条件評価、および一般のコンパクト台試験関数$w \in C_c^\infty((0, \infty))$を用いた片側帰着で$\widetilde{w}(\rho) \ne 0$が必要になる理由の確認（<!--ex:smoothed-reduction#exr-31-3|問題 31.3-->[問題 31.3](../exercises/ex31.md#exr-31-3)<!--/ex-->）。
4. **問題 31.4（証明・拡張｜★★★）**
   一般のべき乗窓$[Y, Y^{1 + \alpha}]$（$\alpha > 0$）への<!--ref:smoothed-reduction#thm-31-3|定理 {n}.3-->[定理 31.3](#thm-31-3)<!--/ref-->の拡張と、対数幅が一定の定数比窓$[Y, 2Y]$における本手法の尾部評価の限界および単一波モデルの反例との対比（<!--ex:smoothed-reduction#exr-31-4|問題 31.4-->[問題 31.4](../exercises/ex31.md#exr-31-4)<!--/ex-->）。

---

<a id="col-31-01"></a>
::: info 章末余白コラム：エドムント・ランダウの1905年定理とリトルウッドの符号逆転、そして2026年の窓区間帰着
#### 1. ランダウの1905年論文と現代的再構成の区別

非負係数のディリクレ級数が収束軸上の実点に特異点をもつという原理は、ドイツの数学者**エドムント・ランダウ**（Edmund Landau）の1905年の論文（[`[Lan1905]`](../references/bibliography.md#bib-lan1905)）に遡る。この性質はその後、ランダウ自身の1909年の体系書『素数分布論ハンドブック』（[`[Lan1909]`](../references/bibliography.md#bib-lan1909)）や、1915年のハーディとリースの共著（[`[HR1915]`](../references/bibliography.md#bib-hr1915)）を通じて解析的整数論の基本道具として定着した。

ただし、1905年のランダウの原論文に本章の区分的連続関数に対するメリン積分版（<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref--> (2)）や平滑化残差$G(x)$の窓区間帰着の全形式が書かれていたわけではない。本章で与えた測度論を使わない構成と$\psi(x) - x$の片側帰着への整理は、現代の標準的教科書（[`[Dav00]`](../references/bibliography.md#bib-dav00), [`[IK04]`](../references/bibliography.md#bib-ik04), [`[MV06]`](../references/bibliography.md#bib-mv06)）の枠組みを踏まえて本書の前提知識に合わせて組み立て直したものである。

#### 2. リトルウッドによる$\pi(x) - \operatorname{li}(x)$の符号逆転（1914年）

<!--ch:preface-->[序文](./ch00-preface.md)<!--/ch-->で見た通り、ガウスの1849年書簡（[`[Gau1849]`](../references/bibliography.md#bib-gauss1849)）の集計表以降、観測できる範囲では$\pi(x) < \operatorname{li}(x)$が一貫して保たれ、現代の解析的検証でも$2 \le x \le 10^{19}$のすべてで$\pi(x) < \operatorname{li}(x)$が確かめられている（[`[But18]`](../references/bibliography.md#bib-but18)）。

これに対し、1914年にリトルウッドは論文[`[Lit1914]`](../references/bibliography.md#bib-lit1914)において$\pi(x) - \operatorname{li}(x) = \Omega_\pm\bigl(\frac{\sqrt{x}}{\log x}\log\log\log x\bigr)$を示し、$\pi(x) - \operatorname{li}(x)$および定数だけ異なる$\pi(x) - \operatorname{Li}(x)$の符号が$x \to \infty$で無限回逆転することを証明した。ただしリトルウッドの1914年論文自体は最初の逆転位置の具体的な数値上界を与えておらず、無条件の数値上界（$e^{727.9513\dots}$付近の正領域の存在）の証明は後の研究（[`[STD15]`](../references/bibliography.md#bib-std15)等）に委ねられた。また<!--ref:smoothed-reduction#sec-31-2|§{n}.2-->[§31.2](#sec-31-2)<!--/ref-->で確認した通り、$\psi(x) - x$の$\Omega_\pm(x^{1/2 - \varepsilon})$振動から$\pi(x) - \operatorname{li}(x)$の符号逆転が直ちに導かれるわけではない点にも注意が必要である。

#### 3. 2026年の形式証明解説と長い窓区間の役割

2026年11月にレヴェント・アルポゲらが公開したリーマン予想およびディリクレ$L$関数の一般化リーマン予想のLean 4形式証明（[`[Alp26]`](../references/bibliography.md#bib-alp26)）については、現在も人間が読める形への書き直しと数学的検証が進められている。その中でウォータールー大学の**マイケル・ルビンスタイン**（Michael Rubinstein）が公開している解説ノート（[`[Rub26]`](../references/bibliography.md#bib-rub26)）のPart II §1では、まさに本章<!--ref:smoothed-reduction#sec-31-3|§{n}.3-->[§31.3](#sec-31-3)<!--/ref-->〜<!--ref:smoothed-reduction#sec-31-4|§{n}.4-->[§31.4](#sec-31-4)<!--/ref-->で証明した平滑化残差$G(x)$とそのメリン変換$F(s)$、および長い窓区間$[Y, Y^{3/2}]$上の片側上界から高階微分で無零点性を導く手法（<!--ref:smoothed-reduction#thm-31-3|定理 {n}.3-->[定理 31.3](#thm-31-3)<!--/ref-->）が解析側の土台として解説されている。

なお、サーナウらによる整理版（[`[Ser26]`](../references/bibliography.md#bib-ser26)）のように十分大きなすべての$x$で片側上界を得る形式（<!--ref:smoothed-reduction#prop-31-1|命題 {n}.1-->[命題 31.1](#prop-31-1)<!--/ref-->に対応）との対比は<!--ch:main-inequality-->[第44章](../outline.md#ch-main-inequality)<!--/ch-->で改めて整理する。また、計算機による形式検証の完了と人間の数学者による学術誌での査読・クレイ数学研究所の認定との区別は<!--ch:preface-->[序文](./ch00-preface.md)<!--/ch-->および参考文献一覧の検証区分注記に従う。
:::
