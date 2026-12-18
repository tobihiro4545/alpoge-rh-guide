# 第<!--chnum:dirichlet-characters-->44<!--/chnum-->章 有限アーベル群の指標直交性とディリクレ指標——導手と周期の構造

直前の<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->で扱った$\zeta(s)$単独の長い窓区間の片側帰着（<!--ref:smoothed-reduction#thm-43-1|定理 {n}.1-->[定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->）は、**第XVI部**のうち<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->で比較する別経路として保存しておく。本章からはその長い窓定理を通らず、<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->のランダウの正値性定理と<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->のオイラー積から続く本書の**主経路**へ進む。

<!--ref:zeta-euler#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-zeta-and-euler-product.md#thm-4-3)<!--/ref-->（実数$s > 1$）および<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)（複素半平面$\operatorname{Re}(s) > 1$）では、全自然数にわたる級数$\zeta(s) = \sum_{n=1}^\infty n^{-s}$が素数ごとのオイラー積$\prod_{p \in \mathcal{P}}(1 - p^{-s})^{-1}$に分解されることを見た。いま**第VIII部「正値性と素数の分布」**の後半（<!--ch:dirichlet-characters..primes-in-progressions-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）で挑む問いは、奇素数を$4$で割った余り$1$と$3$に分けるように、互いに素な合同類$p \equiv a \pmod q$（$\gcd(a, q) = 1$）ごとに素数を切り分けて数えられるかである。ここで整える仕組みは、続く**第IX部**（<!--ch:gauss-sums-functional-eq..quadratic-twist-reduction-->[第48章](./ch48-gauss-sums-and-functional-equation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）の二次ひねり残差$R_{q_0}(x)$の片側帰着でも土台となる。

ところが、一般の法$q \in \mathbb{N}$と$\gcd(a, q) = 1$に対し合同類$n \equiv a \pmod q$だけを選り分ける指示関数$f(n) := \mathbf{1}_{n \equiv a \pmod q}$は、$q = 1, 2$を除いて乗法性を失う。実際、$q \ge 3$のとき、$a \not\equiv 1 \pmod q$なら正の代表元$b \equiv a \pmod q$をとれば$\gcd(1, b) = 1$でも$f(1)f(b) = 0 \ne 1 = f(1 \cdot b)$となり、$a \equiv 1 \pmod q$でも互いに素な$q - 1$と$2q - 1$はともに$-1 \not\equiv 1 \pmod q$の類にあって$f(q - 1)f(2q - 1) = 0$となるのに、積$(q - 1)(2q - 1) \equiv 1 \pmod q$だけは$1$の類に入って$f\bigl((q - 1)(2q - 1)\bigr) = 1$となる。たとえば$q = 4,\ a = 1$として、$n \equiv 1 \pmod 4$の自然数だけを素朴に拾った級数（$\operatorname{Re}(s) > 1$）と、$p \equiv 1 \pmod 4$の素数だけを掛けたオイラー積を並べて比べてみよう：

$$
\begin{aligned}
\sum_{\substack{n = 1 \\ n \equiv 1 \pmod 4}}^{\infty} \frac{1}{n^s}
&= 1 + \frac{1}{5^s} + \frac{1}{9^s} + \frac{1}{13^s} + \frac{1}{17^s} + \frac{1}{21^s} + \frac{1}{25^s} + \cdots, \\
\prod_{p \equiv 1 \pmod 4} \frac{1}{1 - p^{-s}}
&= 1 + \frac{1}{5^s} + \frac{1}{13^s} + \frac{1}{17^s} + \frac{1}{25^s} + \cdots.
\end{aligned}
$$

素朴な和には$\frac{1}{9^s} = \frac{1}{3^{2s}}$や$\frac{1}{21^s} = \frac{1}{3^s \cdot 7^s}$が現れるのに、$p \equiv 1 \pmod 4$だけの積にはどちらも入らない。$3 \equiv 3 \pmod 4$や$7 \equiv 3 \pmod 4$が単独では余り$1$の類にないのに、積$3^2 = 9$や$3 \times 7 = 21$が余り$1$の類へ飛び込むからである（$\mathbf{1}_{3 \equiv 1}\cdot\mathbf{1}_{7 \equiv 1} = 0 \cdot 0 \ne 1 = \mathbf{1}_{21 \equiv 1}$）。同様に余り$3$の素朴な和$\frac{1}{3^s} + \frac{1}{7^s} + \frac{1}{11^s} + \frac{1}{15^s} + \cdots$でも、$3 \times 5 = 15$が混ざる一方で$3^2 = 9$が抜けてしまい、素数因子$(1 - 3^{-s})^{-1} = 1 + \frac{1}{3^s} + \frac{1}{9^s} + \cdots$さえ作れない。

そこで、**先に完全乗法性を保つ数列を作り、その一次結合で合同類を抜き出す**という逆転をとる。法$4$で奇数にすべて$1$を割り当てる列と、$n \equiv 1, 3 \pmod 4$にそれぞれ$+1, -1$を割り当てる符号列（どちらも偶数では$0$）を用意すると、どちらの列も完全乗法性を保つためそれぞれがオイラー積をもつ。しかも$2$列の平均をとれば余り$1$だけ、差の半分をとれば余り$3$だけを選び出す指示関数に戻る。**ペーター・グスタフ・ルジューヌ・ディリクレ**（Peter Gustav Lejeune Dirichlet）は1837年の[`[Dir1837]`](../references/bibliography.md#bib-dir1837) §10で、これを$1$の冪根の直交和へ広げて任意の既約剰余類を抜き出した。

本書ではこの仕組みを有限群の準同型として整理し、既約剰余類群（単元群）$(\mathbb{Z}/q\mathbb{Z})^\times$から$\mathbb{C}^\times$への群準同型を非単元で$0$に拡張した**ディリクレ指標**（Dirichlet character）$\chi$を導入する。各指標は整数全体での完全乗法性を保ったまま、単元上では複素単位円上の値、非単元では$0$をとる。そして指標たちの一次結合（直交関係）をとることで、目的の合同類$n \equiv a \pmod q$（$\gcd(a, q) = 1$）だけを選び出す指示関数に戻る。

本章ではまず有限アーベル群の構造定理に頼らない部分群からの指標延長（<!--ref:dirichlet-characters#sec-44-1|§{n}.1-->[§44.1](#sec-44-1)<!--/ref-->）を証明し、続いて第1・第2直交関係による合同類の検出と素数レース（<!--ref:dirichlet-characters#sec-44-2|§{n}.2-->[§44.2](#sec-44-2)<!--/ref-->）、および指標の本質的な法である**導手**$f$と整数列としての**最小正周期**$\operatorname{lcm}(f, \operatorname{rad}(q))$の違い（<!--ref:dirichlet-characters#sec-44-3|§{n}.3-->[§44.3](#sec-44-3)<!--/ref-->）を確立する。指標を係数とするディリクレ$L$関数のオイラー積と$\operatorname{Re}(s) > 0$への解析接続は次章（<!--ch:dirichlet-l-continuation-->[第45章](./ch45-dirichlet-l-and-prime-sums.md)<!--/ch-->）で証明し、<!--ch:primes-in-progressions-->[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->の算術級数定理と<!--ch:dirichlet-grh-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の一般化リーマン予想（GRH）へ繋ぐ。

---

<a id="sec-44-1"></a>
## §44.1 有限アーベル群と指標の延長

::: prereq
### 互いに素とベズーの等式 | <!--ref:arithmetic-abel#def-2-1|第{n}章 §{n}.1 定義 {n}.1-->[第2章 §2.1 定義 2.1](./ch02-arithmetic-and-abel-summation.md#def-2-1)<!--/ref-->・<!--ref:arithmetic-abel#lem-2-1|補題 {n}.1-->[補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->
整除関係、最大公約数$\gcd(a, b)$、互いに素な2整数に対するベズーの等式$ax + by = 1$、およびユークリッドの補題。

### 複素指数関数と$1$の冪根 | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
$e^{i\theta} = \cos\theta + i\sin\theta$、指数法則、および$e^\zeta = 1 \iff \zeta \in 2\pi i\mathbb{Z}$。

### 剰余環と単元群・オイラー関数 | <!--ref:polynomial-rings#def-32-1|第{n}章 §{n}.1 定義 {n}.1-->[第32章 §32.1 定義 32.1](./ch32-ideals-and-polynomial-rings.md#def-32-1)<!--/ref-->・<!--ref:polynomial-rings#def-32-2|定義 {n}.2-->[定義 32.2](./ch32-ideals-and-polynomial-rings.md#def-32-2)<!--/ref-->・<!--ref:finite-fields#lem-33-2|第{n}章 §{n}.2 補題 {n}.2-->[第33章 §33.2 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->
可換環と単元群$R^\times$、剰余環$\mathbb{Z}/q\mathbb{Z}$の構成、および乗法位数$\operatorname{ord}(x)$と$\varphi(n)$の性質。
:::

正整数$q \in \mathbb{N}$に対して剰余環$\mathbb{Z}/q\mathbb{Z} = \{a + q\mathbb{Z} : a \in \mathbb{Z}\}$をとる。剰余類$\overline{a} := a + q\mathbb{Z}$が乗法逆元を持つことは、$ax - 1 = qy$となる整数$x, y \in \mathbb{Z}$が存在すること、すなわち<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->（ベズーの等式）より$\gcd(a, q) = 1$と同値である。

したがって$\mathbb{Z}/q\mathbb{Z}$の単元群（既約剰余類群）は

$$
U_q := (\mathbb{Z}/q\mathbb{Z})^\times
= \bigl\{a + q\mathbb{Z} : a \in \mathbb{Z},\ \gcd(a, q) = 1\bigr\}
$$

であり、その位数はオイラーのトーシェント関数$\varphi(q) := \#\{1 \le a \le q : \gcd(a, q) = 1\}$に一致する。特に法$q = 1$では$\mathbb{Z}/1\mathbb{Z} = \{\overline{0}\}$において$\overline{1} = \overline{0}$であり、$U_1 = \{\overline{0}\}$はただ$1$個の元からなる自明群をなし、$\#U_1 = 1 = \varphi(1)$となる<!--mn:mn-44-1-->。

::: margin mn-44-1 | 法$1$の単元群の規約 | $U_1 = \{\overline{0}\}$はただ$1$個の元からなる自明群をなし
<!--ref:polynomial-rings#def-32-1|第{n}章 定義 {n}.1-->[第32章 定義 32.1](./ch32-ideals-and-polynomial-rings.md#def-32-1)<!--/ref-->では$1_R = 0_R$となる環を零環として体や整域から除外しましたが、乗法群としては$U_1 = \{\overline{0}\}$も単位元$\overline{0} = \overline{1}$をもつ位数$1$の有限アーベル群です。法$1$を許すことで後の導手の定義がすべての$q \in \mathbb{N}$で閉じます。
:::

具体的な法$q$で$U_q$の形を比べよう。$U_4 = \{\overline{1}, \overline{3}\}$は$\overline{3}^2 = \overline{1}$より$\overline{3}$が生成する位数$2$の巡回群であり、$U_5 = \{\overline{1}, \overline{2}, \overline{3}, \overline{4}\}$も$\overline{2}^2 = \overline{4},\ \overline{2}^3 = \overline{3},\ \overline{2}^4 = \overline{1}$より$\overline{2}$が生成する位数$4$の巡回群である。

ところが$q = 8$の単元群$U_8 = \{\overline{1}, \overline{3}, \overline{5}, \overline{7}\}$では、各元の$2$乗が

$$
\begin{aligned}
\overline{1}^2 &= \overline{1}, \\
\overline{3}^2 &= \overline{9} = \overline{1}, \\
\overline{5}^2 &= \overline{25} = \overline{1}, \\
\overline{7}^2 &= \overline{49} = \overline{1}
\end{aligned}
$$

となり、全元の位数が$1$または$2$にとどまる。よって$U_8$は巡回群ではない。素体$\mathbb{F}_p$の乗法群$U_p = \mathbb{F}_p^\times$が常に巡回群である（<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->）のとは異なり、合成数を法とする$U_q$は巡回群とは限らない。

そこで「有限アーベル群の構造定理」に頼らず、部分群から$1$元ずつ外へ写像を伸ばす延長法によって、一般の有限アーベル群$G$上の群指標の存在と個数を証明しよう。

<a id="def-44-1"></a>
> **定義 44.1（有限アーベル群・部分群・群指標と双対群）**
> 1. **有限アーベル群と部分群**
>    有限集合$G$に結合律・交換律・単位元$1_G \in G$・逆元$g^{-1} \in G$を満たす二項演算$(g, h) \mapsto gh$が定まるとき、$G$を**有限アーベル群**（finite abelian group）という。部分集合$H \subseteq G$が$1_G$を含み、積$h_1 h_2 \in H$と逆元$h^{-1} \in H$について閉じているとき、$H$を$G$の**部分群**（subgroup）といい$H \le G$と記す。
> 2. **群指標と双対群**
>    有限アーベル群$G$から非零複素数の乗法群$\mathbb{C}^\times := \mathbb{C} \setminus \{0\}$への写像$\psi\colon G \to \mathbb{C}^\times$が、すべての$g, h \in G$に対して
>
>    $$
>    \psi(gh) = \psi(g)\psi(h)
>    $$
>
>    を満たすとき、$\psi$を$G$の**群指標**（group character）という。$G$の群指標全体の集合を<!--mn:mn-44-2-->$\widehat{G}$と書き、$\widehat{G}$を$G$の**双対群**（dual group）という。全元で$1$をとる指標$\psi_0 \in \widehat{G}$を**自明指標**（trivial character）と呼び、$\psi_1, \psi_2 \in \widehat{G}$の積を$(\psi_1 \psi_2)(g) := \psi_1(g)\psi_2(g)$で定める。
>
> ::: margin mn-44-2 | 終域と値域の区別 | 群指標全体の集合を
> 群指標$\psi\colon G \to \mathbb{C}^\times$の終域は$\mathbb{C}^\times = \mathbb{C} \setminus \{0\}$ですが、実際の値域（像$\psi(G)$）は直後の<!--ref:dirichlet-characters#lem-44-1|補題 {n}.1-->[補題 44.1](#lem-44-1)<!--/ref--> (2)で示す通り単位円周上の$1$の$\#G$乗根からなる有限集合です。また次節のディリクレ指標$\chi$は$\mathbb{Z}$全体へ$0$拡張されるため、定義域と終域の違いを常に区別します。
> :::

たとえば$U_8$は$H_1 = \{\overline{1}, \overline{3}\}$と$\overline{5}$から生成されるので、$\psi(\overline{3}) \in \{+1, -1\}$と$\psi(\overline{5}) \in \{+1, -1\}$を決めれば$\psi(\overline{7}) = \psi(\overline{3})\psi(\overline{5})$も確定し、$2 \times 2 = 4$個の指標が現れる。この仕組みをラグランジュの定理から固めよう。

<a id="lem-44-1"></a>
> **補題 44.1（ラグランジュの定理と群指標の基本性質）**
> 有限アーベル群$G$と部分群$H \le G$に対して次が成り立つ。
>
> 1. **ラグランジュの定理と位数の整除性**
>    剰余類$gH := \{gh : h \in H\}$（$g \in G$）は$G$を互いに交わらない同サイズ（$\#H$個）の集合に分割する。剰余類の個数を$[G : H]$と記すと
>
>    $$
>    \#G = [G : H]\,\#H
>    $$
>
>    が成り立つ。とくに任意の$g \in G$の位数$d := \operatorname{ord}_G(g) := \min\{k \in \mathbb{N} : g^k = 1_G\}$は$\#G$を割り切り、$g^{\#G} = 1_G$を満たす（$G = U_q$に適用すれば、$\gcd(a, q) = 1$を満たす任意の整数$a$に対して**オイラーの定理**$a^{\varphi(q)} \equiv 1 \pmod q$を得る）。
> 2. **群指標の値域と双対群$\widehat{G}$の群構造**
>    任意の$\psi \in \widehat{G}$と$g \in G$に対し、$\psi(1_G) = 1$、$\psi(g)^{\#G} = 1$（よって値域$\psi(G)$は$1$の$\#G$乗根に含まれ$\lvert\psi(g)\rvert = 1$）、および$\psi(g^{-1}) = \psi(g)^{-1} = \overline{\psi(g)}$が成り立つ。さらに$\widehat{G}$は有限集合であり、各点積・単位元$\psi_0$・逆元$\overline{\psi}(g) := \overline{\psi(g)}$により有限アーベル群をなす。

**証明.** **(1)** 関係$g_1 \sim g_2 \iff g_1^{-1}g_2 \in H$は$1_G \in H$・逆元・積の閉性から同値関係であり、$g$の同値類は$gH$に一致する。写像$h \mapsto gh$は逆写像$x \mapsto g^{-1}x$をもつ全単射ゆえ各剰余類の位数は$\#H$であり、$\#G = [G : H]\,\#H$が従う。

また$1_G, g, \dots, g^{\#G}$の中には有限集合$G$の重複があるため$g^i = g^j\ (0 \le i < j \le \#G)$となり、$g^{j-i} = 1_G$から位数$d = \operatorname{ord}_G(g) \in \mathbb{N}$が存在する。任意の$m \in \mathbb{Z}$を$m = kd + r\ (k \in \mathbb{Z},\ 0 \le r < d)$と割ると$g^d = 1_G$より$g^m = (g^d)^k g^r = g^r$となるため、$g^m = 1_G$ならば$g^r = 1_G$であり、$d$の最小性から$r = 0$、すなわち$g^m = 1_G \iff d \mid m$を得る。さらに$0 \le i < j < d$なら$1 \le j - i < d$ゆえ$g^{j-i} \ne 1_G$、よって$g^i \ne g^j$となり、$\langle g\rangle := \{g^k : k \in \mathbb{Z}\} = \{1_G, g, \dots, g^{d-1}\}$は位数$d$の部分群である。上式を$\langle g\rangle \le G$に適用して$d \mid \#G$および$g^{\#G} = (g^d)^{\#G/d} = 1_G$を得る。

**(2)** $\psi(1_G) = \psi(1_G\cdot 1_G) = \psi(1_G)^2$を非零元$\psi(1_G) \in \mathbb{C}^\times$で割れば$\psi(1_G) = 1$となる。よって$\psi(g)^{\#G} = \psi(g^{\#G}) = 1$（すなわち$\lvert\psi(g)\rvert = 1$）であり、$\psi(g)\psi(g^{-1}) = 1 = \psi(g)\overline{\psi(g)}$より$\psi(g^{-1}) = \psi(g)^{-1} = \overline{\psi(g)}$が従う。

各$g \in G$での像が$1$の$\#G$乗根に限られるため$\#\widehat{G} \le (\#G)^{\#G} < \infty$である。積$\psi_1\psi_2$と共役$\overline{\psi}$が準同型性を保ち、$\psi\overline{\psi} = \psi_0$を満たすことも直ちに確かめられる。$\blacksquare$

次に部分群$H \le G$に元$u \in G \setminus H$を$1$つ加えて指標を延長する操作を定式化し、$\#\widehat{G} = \#G$と分離性を導く。

<a id="prop-44-1"></a>
> **命題 44.1（部分群からの指標の延長・双対群の位数と非自明元の分離）**
> 有限アーベル群$G$に対して次が成り立つ。
>
> 1. **1元添加による部分群拡大と指標の延長**
>    部分群$H \le G$と元$u \in G \setminus H$に対し、$u^k \in H$となる最小の正整数を$m \in \mathbb{N}$（$m \ge 2$）とおく。このとき集合
>
>    $$
>    H' := \{h u^j : h \in H,\ j \in \mathbb{Z}\}
>    $$
>
>    は$G$の部分群であり、任意の$x \in H'$は$h \in H,\ 0 \le r \le m - 1$により$x = h u^r$と一意に表される（とくに$\#H' = m\,\#H$）。さらに各$\psi \in \widehat{H}$に対し、$\alpha^m = \psi(u^m)$の相異なる$m$個の解$\alpha \in \mathbb{C}^\times$と、$\psi'|_H = \psi$なる延長$\psi' \in \widehat{H'}$とは、$\alpha = \psi'(u)$および$\psi'(h u^r) := \psi(h)\alpha^r$で$1$対$1$に対応する（延長はちょうど$m = [H' : H]$通り）。
> 2. **指標の総数**
>    任意の有限アーベル群$G$に対して$\#\widehat{G} = \#G$が成り立つ。とくに$U_q$の群指標はちょうど$\varphi(q)$個存在する。
> 3. **非自明元の指標による分離**
>    任意の$g \in G \setminus \{1_G\}$に対して、$\psi(g) \ne 1$を満たす$\psi \in \widehat{G}$が存在する。

**証明.** **(1)** <!--ref:dirichlet-characters#lem-44-1|補題 {n}.1-->[補題 44.1](#lem-44-1)<!--/ref--> (1)より$u^{\#G} = 1_G \in H$ゆえ最小元$m \in \mathbb{N}$が存在し、$u \notin H$より$m \ge 2$である。$1_G = 1_G u^0 \in H'$であり、また任意の$x = h_1 u^{j_1},\ y = h_2 u^{j_2} \in H'$に対して可換性より$xy^{-1} = (h_1 h_2^{-1})u^{j_1 - j_2} \in H'$が成り立つから、まず$x = 1_G$として逆元$y^{-1} \in H'$で閉じ、ついで$y$を$y^{-1}$に取り替えて積$xy = x(y^{-1})^{-1} \in H'$でも閉じるため$H' \le G$である。

任意の$h u^j \in H'$は$j = q_0 m + r\ (0 \le r \le m - 1)$と割れば$(h(u^m)^{q_0}) u^r$と表せる。もし$h_1 u^{r_1} = h_2 u^{r_2}\ (0 \le r_1 \le r_2 \le m - 1)$なら$u^{r_2 - r_1} = h_1 h_2^{-1} \in H$となり、$m$の最小性から$r_2 - r_1 = 0$、よって$h_1 = h_2$と一意性が従う。

$\psi \in \widehat{H}$をとると、$\lvert\psi(u^m)\rvert = 1$より$\psi(u^m) = e^{i\theta_0}\ (\theta_0 \in \mathbb{R})$と書け、<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (3)から$\alpha^m = \psi(u^m)$の解は

$$
\alpha_k := \exp\!\left(i\frac{\theta_0 + 2\pi k}{m}\right) \qquad (k = 0, \dots, m - 1)
$$

の相異なる$m$個である。延長$\psi' \in \widehat{H'}$があれば$\alpha := \psi'(u)$は$\alpha^m = \psi(u^m)$を満たし$\psi'(h u^r) = \psi(h)\alpha^r$で確定する。逆に$\alpha^m = \psi(u^m)$なる$\alpha$から$\psi'(h u^r) := \psi(h)\alpha^r$を定めると、任意の$j = q_0 m + r \in \mathbb{Z}$で

$$
\begin{aligned}
\psi'(h u^j)
&= \psi\bigl(h(u^m)^{q_0}\bigr)\alpha^r \\
&= \psi(h)(\alpha^m)^{q_0}\alpha^r = \psi(h)\alpha^j
\end{aligned}
$$

が成り立つ。ゆえに任意の$2$元に対し

$$
\begin{aligned}
\psi'\bigl((h_1 u^{r_1})(h_2 u^{r_2})\bigr)
&= \psi(h_1 h_2)\alpha^{r_1 + r_2} \\
&= \psi'(h_1 u^{r_1})\psi'(h_2 u^{r_2})
\end{aligned}
$$

となり、$\alpha^m = \psi(u^m)$の選び方で指数の繰り上がりとも両立する<!--mn:mn-44-3-->。したがって$\psi' \in \widehat{H'}$、$\psi'|_H = \psi$、$\psi'(u) = \alpha$であり、$1$対$1$対応が示された。

::: margin mn-44-3 | 延長が矛盾しない理由 | 指数の繰り上がりとも両立する
余り$r \in \{0, \dots, m - 1\}$で定めた$\psi'$が$r_1 + r_2 \ge m$で繰り上がるときも積を保てるのは、$\alpha^m = \psi(u^m)$と選んだためです。$u^m \in H$の像と$\alpha^m$が一致するため、割り直しの境目でズレが生じません。
:::

**(2)** $H_0 := \{1_G\}$では$\#\widehat{H_0} = 1 = \#H_0$である。帰納的に$H_t \subsetneq G$なら$u_{t+1} \in G \setminus H_t$を添加して$H_{t+1}$を作ると、各$\psi \in \widehat{H_t}$の延長が$m_{t+1} = [H_{t+1} : H_t]$通り存在し制限写像の繊維が尽くされるため、

$$
\#\widehat{H_{t+1}} = m_{t+1}\,\#\widehat{H_t} = m_{t+1}\,\#H_t = \#H_{t+1}
$$

となる。$\#H_{t+1} \ge 2\,\#H_t$ゆえ有限回で$G$に到達し$\#\widehat{G} = \#G$を得る。

**(3)** $g \in G \setminus \{1_G\}$の位数$d = \operatorname{ord}_G(g)$は$d \ge 2$である。$H_0 = \{1_G\}$に$u = g$を添加した$H_1 = \langle g\rangle$上で、$w_0 = \psi_0(g^d) = 1$の$d$乗根として$\alpha := e^{2\pi i/d} \ne 1$を選べば$\psi_1(g) = \alpha \ne 1$なる$\psi_1 \in \widehat{H_1}$が作れる。あとは$G$に達するまで(1)の延長を（各段階で任意の$m$乗根を選んで）繰り返せば$\psi(g) = \psi_1(g) \ne 1$なる$\psi \in \widehat{G}$を得る。$\blacksquare$

冒頭の$U_8$では、$H_0 = \{\overline{1}\}$に$\overline{3}$を加えて$\psi_1(\overline{3}) = \pm 1$（$2$通り）、続いて$\overline{5}$を加えて$\psi(\overline{5}) = \pm 1$（各$2$通り）を選ぶことで$4 = \varphi(8)$個の指標すべてが構成される。

---

<a id="sec-44-2"></a>
## §44.2 直交関係と合同類の検出

::: prereq
### ユークリッドの補題とベズーの等式 | <!--ref:arithmetic-abel#def-2-1|第{n}章 §{n}.1 定義 {n}.1-->[第2章 §2.1 定義 2.1](./ch02-arithmetic-and-abel-summation.md#def-2-1)<!--/ref-->・<!--ref:arithmetic-abel#lem-2-1|補題 {n}.1-->[補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->
互いに素な2整数に対するベズーの等式、および$\gcd(mn, q) = 1 \iff \gcd(m, q) = \gcd(n, q) = 1$。

### 群指標の基本性質・双対群の位数と分離性 | <!--ref:dirichlet-characters#def-44-1|§{n}.1 定義 {n}.1-->[§44.1 定義 44.1](#def-44-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-44-1|補題 {n}.1-->[補題 44.1](#lem-44-1)<!--/ref-->・<!--ref:dirichlet-characters#prop-44-1|命題 {n}.1-->[命題 44.1](#prop-44-1)<!--/ref-->
有限アーベル群$G$上の群指標全体$\widehat{G}$の群構造、$\#\widehat{G} = \#G$、および非自明元の指標による分離。

### 二次指標（比較参考） | <!--ref:quadratic-twists-auxiliary#lem-40-1|第{n}章 §{n}.1 補題 {n}.1-->[第40章 §40.1 補題 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref-->
有限体上の二次指標が$0$で$0$をとり乗法性を保つ規約（本章では整数上の$0$拡張を独自に定義する）。
:::

$q = 4$の単元群$U_4 = \{\overline{1}, \overline{3}\}$上の$2$指標は、自明指標$\widetilde{\chi}_0(\overline{1}) = \widetilde{\chi}_0(\overline{3}) = 1$と非自明指標$\widetilde{\chi}_4(\overline{1}) = 1,\ \widetilde{\chi}_4(\overline{3}) = -1$である。平均$\frac{1}{2}(\widetilde{\chi}_0 \pm \widetilde{\chi}_4)$をとると、それぞれ$\overline{1}$だけまたは$\overline{3}$だけで$1$を返し、他方で打ち消し合う。

この仕組みを整数全体$\mathbb{Z}$上の級数や素数計数に持ち込むため、$U_q$の指標$\widetilde{\chi}\colon U_q \to \mathbb{C}^\times$を非単元で$0$に拡張した関数を定義しよう。

<a id="def-44-2"></a>
> **定義 44.2（法$q$のディリクレ指標と主指標）**
> 正整数$q \in \mathbb{N}$に対し、$\widetilde{\chi} \in \widehat{U_q}$から定まる写像$\chi\colon \mathbb{Z} \to \mathbb{C}$を
>
> $$
> \chi(n) := \begin{cases}
> \widetilde{\chi}(n + q\mathbb{Z}) & (\gcd(n, q) = 1), \\
> 0 & (\gcd(n, q) > 1)
> \end{cases}
> $$
>
> で定義し、$\chi$を**法$q$のディリクレ指標**（Dirichlet character modulo $q$、記法$\chi \bmod q$）という。とくに自明指標$\widetilde{\chi}_0 \in \widehat{U_q}$に対応する
>
> $$
> \chi_0(n) := \begin{cases}
> 1 & (\gcd(n, q) = 1), \\
> 0 & (\gcd(n, q) > 1)
> \end{cases}
> $$
>
> を法$q$の**主指標**（principal character modulo $q$、法を明示するときは$\chi_{0, q}$）と呼び<!--mn:mn-44-4-->、$\chi \ne \chi_0$を**非主指標**（non-principal character）という。
>
> ::: margin mn-44-4 | 定義域と法$1$の特別扱い | 法を明示するときは$\chi_{0, q}$
> $U_q$の指標$\widetilde{\chi}$は単元類上で定義され$0$をとりませんが、ディリクレ指標$\chi$は$\mathbb{Z}$全体で定義され$\gcd(n, q) > 1$で$0$をとります。法$q = 1$では任意の$n \in \mathbb{Z}$で$\gcd(n, 1) = 1$ゆえ唯一の指標$\chi(n) \equiv 1$しかなく、$q \ge 2$では$\chi(0) = 0$です。
> :::

<!--ref:dirichlet-characters#def-44-2|定義 {n}.2-->[定義 44.2](#def-44-2)<!--/ref-->から直ちに従う基本性質を$3$点確認する。

1. **周期性**
   任意の$n \in \mathbb{Z}$で$\gcd(n + q, q) = \gcd(n, q)$かつ$(n + q) + q\mathbb{Z} = n + q\mathbb{Z}$であるから、$\chi(n + q) = \chi(n)$が成り立つ。
2. **整数全体での完全乗法性**
   <!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->（ベズーの等式・ユークリッドの補題）より$\gcd(mn, q) = 1 \iff \gcd(m, q) = \gcd(n, q) = 1$である。$m$と$n$がそれぞれ$q$と互いに素なら$\chi(mn) = \widetilde{\chi}(mn + q\mathbb{Z}) = \chi(m)\chi(n)$、少なくとも一方が$q$と互いに素でなければ$\gcd(mn, q) > 1$ともなって両辺$0$となる。よって**すべての$m, n \in \mathbb{Z}$で$\chi(mn) = \chi(m)\chi(n)$**かつ$\chi(1) = 1$が成り立つ。
3. **逆対応と総数**
   逆に$f\colon \mathbb{Z} \to \mathbb{C}$が$f(1) = 1$、完全乗法性$f(mn) = f(m)f(n)$、周期$f(n + q) = f(n)$、および$\gcd(n, q) > 1 \implies f(n) = 0$を満たせば、$\widetilde{f}(n + q\mathbb{Z}) := f(n)$（$\gcd(n, q) = 1$）は良定義である。$\gcd(n, q) = 1$を満たす各$n \in \mathbb{Z}$に対し、ベズーの等式より$nm \equiv 1 \pmod q$を満たす整数$m \in \mathbb{Z}$をとれば、$f(n)f(m) = f(nm) = f(1) = 1 \ne 0$ゆえ終域を$\mathbb{C}^\times$にとれ、$\widetilde{f} \in \widehat{U_q}$を与える。したがって法$q$のディリクレ指標はちょうど$\varphi(q)$個存在し、共役指標$\overline{\chi}(n) := \overline{\chi(n)}$も法$q$のディリクレ指標となる。

では<!--ref:dirichlet-characters#prop-44-1|命題 {n}.1-->[命題 44.1](#prop-44-1)<!--/ref-->から**第1・第2直交関係**と合同類フィルターを証明しよう。

<a id="thm-44-1"></a>
> **定理 44.1（指標の第1・第2直交関係と合同類の検出公式）**
> 1. **有限アーベル群の直交関係**
>    任意の有限アーベル群$G$に対し、次が成り立つ。
>    - **第1直交関係**（群上の和）
>
>      任意の$\psi, \psi_1, \psi_2 \in \widehat{G}$に対して
>
>      $$
>      \begin{aligned}
>      \sum_{g \in G} \psi(g) &= \begin{cases} \#G & (\psi = \psi_0), \\ 0 & (\psi \ne \psi_0), \end{cases} \\
>      \frac{1}{\#G}\sum_{g \in G} \psi_1(g)\overline{\psi_2(g)} &= \begin{cases} 1 & (\psi_1 = \psi_2), \\ 0 & (\psi_1 \ne \psi_2). \end{cases}
>      \end{aligned}
>      $$
>
>    - **第2直交関係**（双対群上の和）
>
>      任意の$g, h \in G$に対して
>
>      $$
>      \begin{aligned}
>      \sum_{\psi \in \widehat{G}} \psi(g) &= \begin{cases} \#G & (g = 1_G), \\ 0 & (g \ne 1_G), \end{cases} \\
>      \frac{1}{\#G}\sum_{\psi \in \widehat{G}} \overline{\psi(h)}\,\psi(g) &= \begin{cases} 1 & (g = h), \\ 0 & (g \ne h). \end{cases}
>      \end{aligned}
>      $$
>
> 2. **法$q$のディリクレ指標の直交関係と合同類の検出**
>    正整数$q \in \mathbb{N}$に対し、$\sum_{\chi \bmod q}$は法$q$の$\varphi(q)$個のディリクレ指標すべてにわたる和を表す。
>    - **第1直交関係**
>
>      法$q$の任意のディリクレ指標$\chi, \psi$に対して
>
>      $$
>      \begin{aligned}
>      \sum_{n=1}^q \chi(n) &= \begin{cases} \varphi(q) & (\chi = \chi_0), \\ 0 & (\chi \ne \chi_0), \end{cases} \\
>      \frac{1}{\varphi(q)}\sum_{n=1}^q \chi(n)\overline{\psi(n)} &= \begin{cases} 1 & (\chi = \psi), \\ 0 & (\chi \ne \psi). \end{cases}
>      \end{aligned}
>      $$
>
>    - **第2直交関係（合同類の検出公式）**
>
>      $\gcd(a, q) = 1$を満たす整数$a \in \mathbb{Z}$と、任意の整数$n \in \mathbb{Z}$（$\gcd(n, q) > 1$を含む）に対して
>
>      $$
>      \frac{1}{\varphi(q)}\sum_{\chi \bmod q} \overline{\chi(a)}\,\chi(n)
>      = \begin{cases} 1 & (n \equiv a \pmod q), \\ 0 & (n \not\equiv a \pmod q). \end{cases}
>      $$

**証明.** **(1)** $\psi = \psi_0$なら和は$\#G$である。$\psi \ne \psi_0$なら$\psi(g_0) \ne 1$なる$g_0 \in G$が存在する。全単射$g \mapsto g_0 g$で和の添字をずらすと

$$
\sum_{g \in G}\psi(g)
= \sum_{g \in G}\psi(g_0 g)
= \psi(g_0)\sum_{g \in G}\psi(g)
$$

となり、$\psi(g_0) - 1 \ne 0$で割って$\sum_{g \in G}\psi(g) = 0$を得る。後半は$\psi := \psi_1\overline{\psi_2} \in \widehat{G}$（<!--ref:dirichlet-characters#lem-44-1|補題 {n}.1-->[補題 44.1](#lem-44-1)<!--/ref--> (2)）に前半を適用して従う。

第2直交関係も$g = 1_G$なら<!--ref:dirichlet-characters#prop-44-1|命題 {n}.1-->[命題 44.1](#prop-44-1)<!--/ref--> (2)より$\#\widehat{G} = \#G$である。$g \ne 1_G$なら<!--ref:dirichlet-characters#prop-44-1|命題 {n}.1-->[命題 44.1](#prop-44-1)<!--/ref--> (3)により$\psi_*(g) \ne 1$なる$\psi_* \in \widehat{G}$が存在し、全単射$\psi \mapsto \psi_*\psi$で添字をずらせば

$$
\sum_{\psi \in \widehat{G}}\psi(g)
= \sum_{\psi \in \widehat{G}}(\psi_*\psi)(g)
= \psi_*(g)\sum_{\psi \in \widehat{G}}\psi(g)
$$

となり、$\psi_*(g) - 1 \ne 0$で割って$\sum_{\psi \in \widehat{G}}\psi(g) = 0$を得る<!--mn:mn-44-5-->。後半は$\overline{\psi(h)}\psi(g) = \psi(h^{-1}g)$に前半を適用すれば従う。

::: margin mn-44-5 | シフトの対称性 | $\psi_*(g) - 1 \ne 0$で割って$\sum_{\psi \in \widehat{G}}\psi(g) = 0$を得る
第1直交関係では群$G$の並進を、第2直交関係では双対群$\widehat{G}$の並進を用いました。延長命題が$\#\widehat{G} = \#G$と分離指標$\psi_*$を供給するため、構造定理なしで対称な証明が完成します。
:::

**(2)** 第1直交関係は、$\{1, \dots, q\}$のうち$\gcd(n, q) > 1$の項が$0$となり残りが$U_q$を代表することから(1)で$G = U_q$として従う。

合同類の検出公式では、$\gcd(a, q) = 1$より$u := a + q\mathbb{Z} \in U_q$である。$\gcd(n, q) > 1$なら$n \not\equiv a \pmod q$かつ全指標で$\chi(n) = 0$ゆえ両辺$0$となる。$\gcd(n, q) = 1$なら$v := n + q\mathbb{Z} \in U_q$に対し$v = u \iff n \equiv a \pmod q$なので、$G = U_q$の第2直交関係から所望の式を得る。$\blacksquare$

一方、$\gcd(a, q) > 1$の場合には全指標で$\overline{\chi(a)} = 0$となり、このフィルターは働かない（$\gcd(a, q) = d > 1$の算術級数に素数があり得るのは$d$自身に限られる）。

ここで実数$x \ge 2$以下の算術級数中の素数個数を

$$
\pi(x; q, a) := \#\bigl\{p \le x : p \equiv a \pmod q\bigr\}
$$

と定め、<!--ref:dirichlet-characters#thm-44-1|定理 {n}.1-->[定理 44.1](#thm-44-1)<!--/ref--> (2)を用いて法$q \in \{4, 3\}$の**素数レース**を観察しよう。どちらの法でも$\varphi(q) = 2$であり、指標は主指標$\chi_0$と、$\chi(1) = 1,\ \chi(q - 1) = -1$（$p \mid q$で$0$）をとる唯一の非主実指標$\chi$（法$4$で$\chi_4$、法$3$で$\chi_3$）だけである。

合同類検出公式に$a = q - 1$と$a = 1$を代入すると

$$
\begin{aligned}
\mathbf{1}_{n \equiv q - 1 \pmod q} &= \frac{1}{2}\bigl(\chi_0(n) - \chi(n)\bigr), \\
\mathbf{1}_{n \equiv 1 \pmod q} &= \frac{1}{2}\bigl(\chi_0(n) + \chi(n)\bigr)
\end{aligned}
$$

となる。$P_-(x) := \pi(x; q, q - 1)$、$P_+(x) := \pi(x; q, 1)$とおくと、符号付き差$\Delta(x) := P_-(x) - P_+(x)$は

$$
\begin{aligned}
\Delta(x)
&= \sum_{p \le x} \frac{\chi_0(p) - \chi(p)}{2} - \sum_{p \le x} \frac{\chi_0(p) + \chi(p)}{2} \\
&= -\sum_{p \le x} \chi(p)
\end{aligned}
$$

と表される。法を割る素数はどちらにも数えない<!--mn:mn-44-6-->。

::: margin mn-44-6 | 例外素数と符号規約 | 法を割る素数はどちらにも数えない
法$q \in \{4, 3\}$の唯一の素因数$p_0$（$q = 4$で$p_0 = 2$、$q = 3$で$p_0 = 3$）では$\chi_0(p_0) = \chi(p_0) = 0$となるため、$p_0 \le x$のときだけ除外素数として$1$個分を足した照合式$\pi(x) = P_-(x) + P_+(x) + \mathbf{1}_{p_0 \le x}$が成り立ちます。また$p \equiv q - 1 \pmod q$で$\chi(p) = -1$ゆえ$P_-(x)$が増えるごとに$\Delta(x)$は$+1$増えます。
:::

実際に計算すると、法$q = 4$の$x = 1000$では$P_-(1000) = 87$、$P_+(1000) = 80$で$\Delta(1000) = +7$（除外素数$p = 2$を含め$\pi(1000) = 168$）と$4k + 3$型が先行している。しかし素数$x = 26861 \equiv 1 \pmod 4$で$P_-(26861) = 1472,\ P_+(26861) = 1473$となり、**初めて$\Delta(26861) = -1 < 0$へ逆転する**。次の合成数$x = 26862$でも$\Delta(26862) = -1$に保たれ、対をなすもう一つの素数$x = 26863 \equiv 3 \pmod 4$で$P_-(26863) = 1473,\ P_+(26863) = 1473$となって$\Delta(26863) = 0$に戻る。

一方、法$q = 3$では$2 \le x \le 100000$の範囲で$\Delta(x) < 0$となる$x$は現れないが、有限範囲の数値観察から無限先の符号まで結論することはできない。

<a id="fig-44-01"></a>
::: figure fig-44-01 対話型図解 44.1：法$4$・法$3$の素数レース
$2 \le x \le 100000$における法$q \in \{4, 3\}$の計数階段$P_-(x), P_+(x)$と符号付き差$\Delta(x)$。全域視野での偏りの全体像と、手元視野での法$4$の初逆転$x = 26861$前後の増分$-\chi(p)$による段差を見比べられる。
:::

---

<a id="sec-44-3"></a>
## §44.3 ディリクレ指標の導手と周期

::: prereq
### ベズーの等式と算術の基本定理 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-1|定理 {n}.1-->[定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->
互いに素な2整数に対するベズーの等式と素因数分解の一意性。

### 可換環・単元群と環の準同型定理 | <!--ref:polynomial-rings#def-32-1|第{n}章 §{n}.1 定義 {n}.1-->[第32章 §32.1 定義 32.1](./ch32-ideals-and-polynomial-rings.md#def-32-1)<!--/ref-->・<!--ref:polynomial-rings#prop-32-1|§{n}.2 命題 {n}.1-->[§32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->
環準同型$\varphi\colon R \to S$の核（$0_S$の逆像）と像に対する同型定理$R/\ker\varphi \cong \operatorname{Im}\varphi$。

### 群指標とディリクレ指標の定義 | <!--ref:dirichlet-characters#def-44-1|§{n}.1 定義 {n}.1-->[§44.1 定義 44.1](#def-44-1)<!--/ref-->・<!--ref:dirichlet-characters#def-44-2|§{n}.2 定義 {n}.2-->[§44.2 定義 44.2](#def-44-2)<!--/ref-->
有限アーベル群$G$の群指標全体$\widehat{G}$と、$U_q$の指標の$0$拡張としてのディリクレ指標$\chi \bmod q$。
:::

法$q = 12$のディリクレ指標を調べると、単元上の値を決める法の最小性と整数全体上の最小正周期との違いが見えてくる。法$3$の非主指標$\chi_3$（$n \equiv 1, 2, 0 \pmod 3$で$1, -1, 0$）から、

$$
\chi(n) := \begin{cases}
\chi_3(n) & (\gcd(n, 12) = 1), \\
0 & (\gcd(n, 12) > 1)
\end{cases}
$$

を定めよう。この$\chi$は$\chi(1) = 1$、周期$12$、完全乗法性、および$\gcd(n, 12) > 1 \implies \chi(n) = 0$をすべて満たすため法$12$のディリクレ指標であり、$n = 1, 2, \dots, 12$に対する値は

$$
(+1,\; 0,\; 0,\; 0,\; -1,\; 0,\; +1,\; 0,\; 0,\; 0,\; -1,\; 0)
$$

となる。

このとき見かけの法は**$q = 12$**、単元群$U_{12} = \{\overline{1}, \overline{5}, \overline{7}, \overline{11}\}$上の値を決める本質的な最小の法（**導手**）は**$f = 3$**、そして整数全体上の関数$\chi\colon \mathbb{Z} \to \mathbb{C}$としての**最小正周期は$h = 6$**と$3$つの数が食い違う。その理由は、$12$を割り切るが$3$は割り切らない素数$p = 2$が加わったことで、法$3$では非零であった$3$の倍数でない偶数を、法$12$へ移したときに新たに$0$へ落としたことにある（$6, 12$などは$\chi_3$でも$0$だが、たとえば$\chi_3(4) = +1$が$\chi(4) = 0$へ変わるため周期$3$が壊れ、最小正周期は$\operatorname{lcm}(3, 2) = 6$に伸びる）。このとき取り除かれた素数$p = 2$が、次章<!--ch:dirichlet-l-continuation-->[第45章](./ch45-dirichlet-l-and-prime-sums.md)<!--/ch-->のオイラー積で抜ける有限因子になる。

この違いを一般の法$q$で解明するため、まず直積と群準同型の言葉を補ったうえで中国剰余定理と還元写像の全射性を示す。$2$つの可換環$R_1, R_2$に対し、成分ごとの加法と乗法をもつ直積集合$R_1 \times R_2$を**直積環**といい（単位元は$(1_{R_1}, 1_{R_2})$）、群$G_1, G_2$に対し成分ごとの積をもつ$G_1 \times G_2$を**直積群**という（$r$個の直積も同様）。

また群$G$から群$G'$への写像$F\colon G \to G'$が$F(gh) = F(g)F(h)$（$\forall g, h \in G$）を満たすとき**群準同型**（group homomorphism）と呼ぶ。その**核**は単位元$1_{G'}$の逆像$\ker F := \{g \in G : F(g) = 1_{G'}\}$で定義され（環準同型の核が零元$0_S$の逆像であることと区別する）、全単射な群準同型を**群同型**（group isomorphism）という。

<a id="lem-44-2"></a>
> **補題 44.2（中国剰余定理と単元群の還元写像$U_q \to U_d$の全射性）**
> 1. **中国剰余定理と単元群の直積分解**
>    $\gcd(q_1, q_2) = 1$なる正整数$q_1, q_2 \in \mathbb{N}$に対し、写像$\Phi\colon \mathbb{Z}/(q_1 q_2)\mathbb{Z} \to (\mathbb{Z}/q_1\mathbb{Z}) \times (\mathbb{Z}/q_2\mathbb{Z})$（$\Phi(n + q_1 q_2\mathbb{Z}) := (n + q_1\mathbb{Z},\ n + q_2\mathbb{Z})$）は環同型であり、群同型$U_{q_1 q_2} \xrightarrow{\sim} U_{q_1} \times U_{q_2}$を誘導する。とくに$q = \prod_{i=1}^r p_i^{e_i}$（$q = 1$では$r = 0$）とおけば
>
>    $$
>    \begin{aligned}
>    U_q &\xrightarrow{\sim} \prod_{i=1}^r U_{p_i^{e_i}}, \\
>    \varphi(q) &= q \prod_{p \mid q}\left(1 - \frac{1}{p}\right)
>    \end{aligned}
>    $$
>
>    が成り立つ（空積は$1$元群および$1$と規約する）。
> 2. **約数法への単元群射影の全射性**
>    任意の$q \in \mathbb{N}$と正の約数$d \mid q$に対して、還元写像
>
>    $$
>    \begin{aligned}
>    \pi_{q, d}\colon U_q &\to U_d, \\
>    \pi_{q, d}(n + q\mathbb{Z}) &:= n + d\mathbb{Z}
>    \end{aligned}
>    $$
>
>    は良定義な**全射**群準同型である。

**証明.** **(1)** 環準同型$\widetilde{\Phi}\colon \mathbb{Z} \to (\mathbb{Z}/q_1\mathbb{Z}) \times (\mathbb{Z}/q_2\mathbb{Z})$を$\widetilde{\Phi}(n) := (n + q_1\mathbb{Z},\ n + q_2\mathbb{Z})$で定める。$q_1 u + q_2 v = 1$なる整数$u, v$（ベズーの等式）をとれば、$q_1 \mid n$かつ$q_2 \mid n$のとき$n = (q_1 u + q_2 v)n = q_1 q_2\bigl(u(n/q_2) + v(n/q_1)\bigr)$ゆえ$\ker\widetilde{\Phi} = q_1 q_2\mathbb{Z}$である。

前半として、<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)（環の準同型定理）より$\Phi\colon \mathbb{Z}/(q_1 q_2)\mathbb{Z} \to \operatorname{Im}\widetilde{\Phi}$は像$\operatorname{Im}\widetilde{\Phi}$への環同型を与える。後半として、任意の$(a_1 + q_1\mathbb{Z},\ a_2 + q_2\mathbb{Z})$に対し$n := a_2 q_1 u + a_1 q_2 v$とおけば$n \equiv a_1(1 - q_1 u) \equiv a_1 \pmod{q_1}$かつ$n \equiv a_2(1 - q_2 v) \equiv a_2 \pmod{q_2}$ゆえ$\operatorname{Im}\widetilde{\Phi}$は直積環全体に一致し、$\Phi$が環同型となる。

環同型$\Phi$のもとで単元群の同型$U_{q_1 q_2} \xrightarrow{\sim} U_{q_1} \times U_{q_2}$が誘導され、帰納法から$U_q \cong \prod_{i=1}^r U_{p_i^{e_i}}$および$\varphi(q) = \prod_{i=1}^r \varphi(p_i^{e_i})$を得る。素数冪$p^e\ (e \ge 1)$では$1 \le a \le p^e$のうち$p$の倍数が$p^{e-1}$個ゆえ$\varphi(p^e) = p^e(1 - 1/p)$となり、積公式が従う。

**(2)** $d \mid q$ゆえ$\gcd(n, q) = 1 \implies \gcd(n, d) = 1$かつ$n \equiv n' \pmod q \implies n \equiv n' \pmod d$であり、$\pi_{q, d}$は良定義な群準同型である。ただし$a + d\mathbb{Z} \in U_d$の代表$a$は$\gcd(a, q) = 1$を満たすとは限らないため<!--mn:mn-44-7-->、$q$と互いに素な新しい代表元$n$を作り直す。

::: margin mn-44-7 | 全射性の落とし穴 | $\gcd(a, q) = 1$を満たすとは限らない
$U_3$の元$\overline{2}$に対し$2$は法$12$と互いに素ではありませんが、$5 \equiv 2 \pmod 3$に替えれば$\gcd(5, 12) = 1$で$\pi_{12, 3}(\overline{5}) = \overline{2}$となります。一般の$d \mid q$で持ち上げ$n$が存在することを(1)で保証します。
:::

$q = 1$では恒等写像ゆえ全射。$q \ge 2$で$q = \prod_{i=1}^r p_i^{e_i}$、$d = \prod_{i=1}^r p_i^{c_i}\ (0 \le c_i \le e_i)$とおく。任意の$a + d\mathbb{Z} \in U_d$に対し、$c_i \ge 1$なら$b_i := a$、$c_i = 0$なら$b_i := 1$とおき、(1)の中国剰余定理で各$i$につき$n \equiv b_i \pmod{p_i^{e_i}}$なる$n \in \mathbb{Z}$をとる。$\gcd(a, d) = 1$ゆえ全$i$で$p_i \nmid n$（すなわち$\gcd(n, q) = 1$）、かつ$c_i \le e_i$より$n \equiv a \pmod d$となる。よって$\pi_{q, d}(n + q\mathbb{Z}) = a + d\mathbb{Z}$であり、全射である。$\blacksquare$

<a id="def-44-3"></a>
> **定義 44.3（誘導指標・導手・原始指標と根基）**
> 1. **誘導指標**
>    $d \mid q$と法$d$のディリクレ指標$\psi \bmod d$（単元群版$\widetilde{\psi} \in \widehat{U_d}$）に対し、合成準同型$\widetilde{\chi} := \widetilde{\psi} \circ \pi_{q, d} \in \widehat{U_q}$に対応する$\chi \bmod q$を、$\psi$から**誘導された**（induced）法$q$の指標という（整数全体では$\chi(n) = \chi_{0, q}(n)\psi(n)$）。
> 2. **導手と原始指標**
>    $\chi \bmod q$を誘導するすべての法$d \mid q$を割り切る最小の法$f \mid q$（それ自身も$\chi$を誘導する）を$\chi$の**導手**（conductor）という（存在と一意性は直後の<!--ref:dirichlet-characters#thm-44-2|定理 {n}.2-->[定理 44.2](#thm-44-2)<!--/ref-->で示す）。$f = q$のとき$\chi$を**原始指標**（primitive character）、$f < q$のとき**非原始指標**（imprimitive character）という。
> 3. **根基**
>    $q \in \mathbb{N}$の相異なる素因数の積を**根基**（radical）といい、$\operatorname{rad}(q) := \prod_{p \mid q} p$と定める（$\operatorname{rad}(1) := 1$）。

<a id="thm-44-2"></a>
> **定理 44.2（導手の一意性と整数列としての最小正周期）**
> 正整数$q \in \mathbb{N}$と法$q$のディリクレ指標$\chi \bmod q$（単元群版$\widetilde{\chi} \in \widehat{U_q}$）に対し、次が成り立つ。
>
> 1. **導手と原始指標の一意存在**
>    $q = \prod_{i=1}^r p_i^{e_i}$（$q = 1$では$r = 0$）に対し、<!--ref:dirichlet-characters#lem-44-2|補題 {n}.2-->[補題 44.2](#lem-44-2)<!--/ref--> (1)の同型$U_q \xrightarrow{\sim} \prod_{i=1}^r U_{p_i^{e_i}}$のもとで$\widetilde{\chi}$の各$i$成分への制限を$\widetilde{\chi}_i \in \widehat{U_{p_i^{e_i}}}$とおく。各$i$に対し$\ker(\pi_{p_i^{e_i}, p_i^c}) \subseteq \ker(\widetilde{\chi}_i)$となる最小の$f_i \in \{0, \dots, e_i\}$をとり
>
>    $$
>    f := \prod_{i=1}^r p_i^{f_i} \qquad (q = 1\text{ では } f := 1)
>    $$
>
>    とおく。このとき「$\chi$が法$d \mid q$の指標から誘導される」ことと「$f \mid d$」は同値であり、導手$f$が一意に定まる。さらに$\chi$を誘導する法$f$の指標$\chi^* \bmod f$は**ただ$1$つ**存在し、$\chi^*$は法$f$の原始指標であって、すべての$n \in \mathbb{Z}$で
>
>    $$
>    \chi(n) = \chi_{0, q}(n)\,\chi^*(n)
>    = \begin{cases} \chi^*(n) & (\gcd(n, q) = 1), \\ 0 & (\gcd(n, q) > 1) \end{cases}
>    $$
>
>    が成り立つ（とくに$\chi_{0, q}$の導手は常に$f = 1$）。
> 2. **整数列$\chi\colon \mathbb{Z} \to \mathbb{C}$の最小正周期**
>    すべての$n \in \mathbb{Z}$に対し$\chi(n + h) = \chi(n)$を満たす最小の正整数$h \in \mathbb{N}$は、
>
>    $$
>    h = \operatorname{lcm}\bigl(f, \operatorname{rad}(q)\bigr)
>    $$
>
>    に等しい。

**証明.** **(1)** もし$\widetilde{\chi} = \widetilde{\psi} \circ \pi_{q, d}$なら$\ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})$である。逆に$\ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})$と仮定しよう。<!--ref:dirichlet-characters#lem-44-2|補題 {n}.2-->[補題 44.2](#lem-44-2)<!--/ref--> (2)より$\pi_{q, d}\colon U_q \to U_d$は全射なので、任意の$v \in U_d$に$\pi_{q, d}(u) = v$なる$u \in U_q$がとれる。別の持ち上げ$u'$も$u' u^{-1} \in \ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})$より$\widetilde{\chi}(u') = \widetilde{\chi}(u)$を満たすため、$\widetilde{\psi}(v) := \widetilde{\chi}(u)$は一意に定まる。

また$v, w \in U_d$の持ち上げ$u_1, u_2 \in U_q$の積$u_1 u_2$は$vw$の持ち上げになるため、$\widetilde{\psi}(vw) = \widetilde{\chi}(u_1 u_2) = \widetilde{\chi}(u_1)\widetilde{\chi}(u_2) = \widetilde{\psi}(v)\widetilde{\psi}(w)$となり、$\widetilde{\psi} \in \widehat{U_d}$かつ$\widetilde{\chi} = \widetilde{\psi} \circ \pi_{q, d}$を得る。すなわち

$$
\chi\text{が法}d\text{の指標から誘導される} \iff \ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})
$$

であり、誘導元$\psi \bmod d$は一意である。

$q = 1$では$f = 1$で明らか。$q \ge 2$で$d = \prod_{i=1}^r p_i^{c_i}\ (0 \le c_i \le e_i)$と書くと、$\widetilde{\chi}(u_1, \dots, u_r) = \prod_{i=1}^r \widetilde{\chi}_i(u_i)$および$\ker(\pi_{q, d}) \cong \prod_{i=1}^r \ker(\pi_{p_i^{e_i}, p_i^{c_i}})$となる。各成分$i$に他成分$1$の元を代入すれば右向きが従い、逆に各成分で$\widetilde{\chi}_i(u_i) = 1$なら積$\prod_{i=1}^r \widetilde{\chi}_i(u_i)$も$1$となるため、

$$
\ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})
\iff \forall i,\ \ker(\pi_{p_i^{e_i}, p_i^{c_i}}) \subseteq \ker(\widetilde{\chi}_i)
$$

が成り立つ。$c \le c'$で$\ker(\pi_{p_i^{e_i}, p_i^{c'}}) \subseteq \ker(\pi_{p_i^{e_i}, p_i^c})$（単調減少、$c = e_i$で核は$\{\overline{1}\}$）ゆえ右辺は$f_i \le c_i\ (\forall i)$すなわち$f \mid d$と同値であり、導手$f$が一意に定まる。

$d = f$での誘導元$\chi^* \bmod f$がさらに約数$d' \mid f$の指標$\psi'$から誘導されれば、$\pi_{q, d'} = \pi_{f, d'} \circ \pi_{q, f}$より$\chi$も$d'$から誘導されるため$f \mid d'$すなわち$d' = f$となり、$\chi^*$は原始的である。主指標では$\ker(\widetilde{\chi}_{0, q}) = U_q$ゆえ$f = 1$となる<!--mn:mn-44-8-->。

::: margin mn-44-8 | 非単元が$0$に戻る挙動 | 主指標では$\ker(\widetilde{\chi}_{0, q}) = U_q$ゆえ$f = 1$となる
$\chi(n) = \chi_{0, q}(n)\chi^*(n)$では、$p \mid q$かつ$p \nmid f$なる素数$p$の倍数$n$に対して$\chi^*(n) \ne 0$でも$\chi_{0, q}(n) = 0$が掛かって$\chi(n) = 0$に戻されます。次の(2)で$\operatorname{rad}(q)$が現れる理由はこの$0$への切り落としです。
:::

**(2)** $h_0 := \operatorname{lcm}\bigl(f, \operatorname{rad}(q)\bigr)$は$q$の全素因子と$f$の倍数ゆえ、任意の$n \in \mathbb{Z}$で$\gcd(n + h_0, q) = 1 \iff \gcd(n, q) = 1$および$\chi^*(n + h_0) = \chi^*(n)$を満たす。よって$\chi(n + h_0) = \chi(n)$が成り立ち、$h_0$は$\chi$の正周期である。

正周期（たとえば$q$や$h_0$）が存在するため、自然数の整列性より最小の正周期$h \in \mathbb{N}$が定まる。任意の正周期$T \in \mathbb{N}$を$h$で割って$T = mh + r\ (m \in \mathbb{Z}_{\ge 0},\ 0 \le r < h)$とおくと、すべての$n \in \mathbb{Z}$に対して$\chi(n + r) = \chi(n + T - mh) = \chi(n + T) = \chi(n)$が成り立つ。もし$r > 0$なら$h$より小さい$\chi$の正周期が得られるため$h$の最小性に反し、$r = 0$が従う。したがって任意の正周期$T$で$h \mid T$、とくに$h \mid q$かつ$h \mid h_0$である。もし$p \mid q$かつ$p \nmid h$なる素数$p$があれば、$\gcd(h, p) = 1$より$kh + py = -1$なる$k, y \in \mathbb{Z}$がとれ、$p \mid \gcd(1 + kh, q)$から$0 = \chi(1 + kh) = \chi(1) = 1$となり矛盾する。ゆえに$\operatorname{rad}(q) \mid h$である。

$\operatorname{rad}(q) \mid h$と$h \mid q$より$q$と$h$の素因子集合は一致し、$\gcd(n, q) = 1 \iff \gcd(n, h) = 1$となる。任意の$n + q\mathbb{Z} \in \ker(\pi_{q, h})$は$n = 1 + mh$と書け、$\widetilde{\chi}(n + q\mathbb{Z}) = \chi(1 + mh) = \chi(1) = 1$より$\ker(\pi_{q, h}) \subseteq \ker(\widetilde{\chi})$、よって(1)から$f \mid h$が従う。以上より$h_0 = \operatorname{lcm}(f, \operatorname{rad}(q)) \mid h$かつ$h \mid h_0$ゆえ$h = h_0$が確定する。$\blacksquare$

冒頭の$q = 12$では$\operatorname{rad}(12) = 6$であり、主指標$\chi_{0, 12}$（$f = 1$）および法$3$の非主指標$\chi_3$からの誘導（$f = 3$）では最小正周期が$h = \operatorname{lcm}(f, 6) = 6$となる一方、法$4$の非主指標$\chi_4$からの誘導（$f = 4$）や原始指標（$f = 12$）では$h = \operatorname{lcm}(f, 6) = 12$となって観察と一致する。さらに$\chi_4$を法$q = 24$へ誘導すると$\operatorname{rad}(24) = 6$ゆえ、導手$f = 4$・最小正周期$h = \operatorname{lcm}(4, 6) = 12$・見かけの法$q = 24$の$3$つがすべて異なる値として分離される（<!--ex:dirichlet-characters#exr-44-4|問題 {n}.4-->[問題 44.4](../exercises/ex44.md#exr-44-4)<!--/ex-->）。

この「導手$f$」と「整数列としての周期」の役割分担が、そのまま次章（<!--ch:dirichlet-l-continuation-->[第45章](./ch45-dirichlet-l-and-prime-sums.md)<!--/ch-->）の解析を支える。単元群上の本質的な法である導手$f$と原始指標$\chi^* \bmod f$への分解$\chi(n) = \chi_{0, q}(n)\chi^*(n)$（<!--ref:dirichlet-characters#thm-44-2|定理 {n}.2-->[定理 44.2](#thm-44-2)<!--/ref--> (1)）は、次章でディリクレ$L$関数のオイラー積を組んだとき、非原始指標の解析を原始指標と$p \mid q,\ p \nmid f$の有限個の局所因子へ帰着させる基盤となる（<!--ch:twisted-theta-functional-eq-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->の関数等式や<!--ch:dirichlet-grh-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)<!--/ch-->のGRHでも原始指標が基準となる）。他方、$\mathbb{Z}$上の周期性と<!--ref:dirichlet-characters#thm-44-1|定理 {n}.1-->[定理 44.1](#thm-44-1)<!--/ref--> (2)の第1直交関係$\sum_{n=1}^q \chi(n) = 0$（$\chi \ne \chi_0$）は、固定した法$q$のもとで非主指標の累積和を$x \ge 0$に関して一様に有界に抑え、ディリクレ$L$関数を半平面$\operatorname{Re}(s) > 0$へ正則延長する原動力となる。

---

<a id="sec-44-4"></a>
## §44.4 演習問題

---

<a id="col-44-01"></a>
::: info 章末余白コラム：ディリクレの1837年論文§10と指標の直交性
#### 1. 1837年論文と原著§10における$1$の冪根の直交和

**ペーター・グスタフ・ルジューヌ・ディリクレ**（Peter Gustav Lejeune Dirichlet）は、互いに素な初項と公差を持つ算術級数に無限に多くの素数が存在することを証明した論文（[`[Dir1837]`](../references/bibliography.md#bib-dir1837)、書誌背景は[`[DirHist]`](../references/bibliography.md#bib-dirhist)も参照）を、**1837年7月27日**にベルリンの王立プロイセン科学アカデミーで発表した。

原著（[`[Dir1837]`](../references/bibliography.md#bib-dir1837)、Ralf Stephan による英訳 `arXiv:0808.1408v2`）では実変数$s > 1$の級数の上で議論が進められる。**§7**（I, II）では単元群が巡回群にならない$2^\lambda\ (\lambda \ge 3)$を含む素数冪の法を場合分けし、奇素数冪では原始根の指数を用いる一方、法$4$では$-1$の指数$(-1)^\alpha$、法$2^\lambda\ (\lambda \ge 3)$では$-1$と$5$の$2$つの指数による$(-1)^\alpha 5^\beta$で奇数の剰余類を記述して（法$2$では奇数の剰余類は$1$つのみ）、各指数を介して$1$の冪根を割り当てている。とくに原著**§10**では、$1$の冪根の冪和が自明な場合を除いて$0$に消える直交性（本章<!--ref:dirichlet-characters#thm-44-1|§{n}.2 定理 {n}.1-->[§44.2 定理 44.1](#thm-44-1)<!--/ref--> (2)の合同類検出公式に対応する計算）を用いることで、乗法的な級数の一次結合から目的の合同類だけを取り出している。

#### 2. 現代的な抽象化との違い

本章では現代の学部生が見通しやすいよう、有限アーベル群の群準同型と部分群からの指標延長（<!--ref:dirichlet-characters#sec-44-1|§{n}.1-->[§44.1](#sec-44-1)<!--/ref-->）、$\mathbb{Z}$全体への$0$拡張としてのディリクレ指標と第1・第2直交関係（<!--ref:dirichlet-characters#sec-44-2|§{n}.2-->[§44.2](#sec-44-2)<!--/ref-->）、および還元写像の核による導手$f$と最小正周期$\operatorname{lcm}(f, \operatorname{rad}(q))$の特徴づけ（<!--ref:dirichlet-characters#sec-44-3|§{n}.3-->[§44.3](#sec-44-3)<!--/ref-->）という現代代数学の枠組みで整理した。

もっとも、1837年の原論文に現代の抽象的な有限アーベル群や双対群$\widehat{G}$、あるいは導手・原始指標といった一般概念の公理的定式化が現れるわけではない（次章<!--ch:dirichlet-l-continuation-->[第45章](./ch45-dirichlet-l-and-prime-sums.md)<!--/ch-->で扱う複素変数$s$の半平面への正則接続も後世の関数論的整理である）。また、指標の直交関係を有限アーベル群上のフーリエ解析になぞらえる視点も現代から振り返った解説上の整理であり、ディリクレ自身の着想の動機や意図を推測・断定するものではない。算術級数定理の最大の関所となる$s \to 1+$での非消滅の歴史的経緯は、その証明を行う<!--ch:l1-nonvanishing-->[第46章](./ch46-nonvanishing-of-dirichlet-l-at-one.md)<!--/ch-->の余白コラムで改めて辿る。
:::
