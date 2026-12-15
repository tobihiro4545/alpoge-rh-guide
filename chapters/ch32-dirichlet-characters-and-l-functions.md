# 第<!--chnum:dirichlet-characters-->32<!--/chnum-->章 合同式の世界を波で仕分ける——有限アーベル群の指標直交性とディリクレ$L$関数

<!--ch:smoothed-reduction-->[第31章](./ch31-landau-theorem-and-smoothed-reduction.md)<!--/ch-->では、十分大きな全区間での片側評価にランダウの定理（<!--ref:smoothed-reduction#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#thm-31-1)<!--/ref-->）の実特異点を用いる全域版（<!--ref:smoothed-reduction#prop-31-1|命題 {n}.1-->[命題 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#prop-31-1)<!--/ref-->）と、高階微分の積分集中を用いる長い窓区間$[Y, Y^{3/2}]$の帰着定理（<!--ref:smoothed-reduction#thm-31-3|定理 {n}.3-->[定理 31.3](./ch31-landau-theorem-and-smoothed-reduction.md#thm-31-3)<!--/ref-->）を区別して確立した。

そこでは$\operatorname{Re}(s) > 1$において全自然数にわたる級数$\zeta(s) = \sum_{n=1}^\infty n^{-s}$を考え、素数はオイラー積$\prod_{p \in \mathcal{P}}(1 - p^{-s})^{-1}$を通じて現れていた。しかし整数論には、素数を合同類ごとに切り分けて比べる問いがある。たとえば奇素数は$4$で割った余りが$1$のものと$3$のものに分かれるが、双方に無限個の素数があるのか、個数の差はどう振る舞うのか。

一般の法$q \in \mathbb{N}$と$\gcd(a, q) = 1$に対し$n \equiv a \pmod q$を取り出す指示関数は、一般には乗法的でない（法$q = 1, 2$は例外だが、$q = 4,\ a = 1$では互いに素な$3$と$7$でともに$0$、積$21 \equiv 1 \pmod 4$で$1$となる）。そのままではオイラー積が崩れてしまう。

そこで有限アーベル群の群準同型から**ディリクレ指標**（Dirichlet character）$\chi$を作り、**ディリクレ$L$関数**（Dirichlet $L$-function）を$\operatorname{Re}(s) > 1$で

$$
L(s, \chi) := \sum_{n=1}^\infty \frac{\chi(n)}{n^s} \qquad (\operatorname{Re}(s) > 1)
$$

と定める。各指標は乗法性を保ったまま複素単位円上の波として合同類に重みをつけ、一次結合（直交関係）をとることで目的の合同類だけを選び出せる。

本章では群の構造定理に頼らない指標の延長（<!--ref:dirichlet-characters#sec-32-1|§{n}.1-->[§32.1](#sec-32-1)<!--/ref-->）と直交関係・素数レース（<!--ref:dirichlet-characters#sec-32-2|§{n}.2-->[§32.2](#sec-32-2)<!--/ref-->）を確立する。続いて導手と最小正周期の違い（<!--ref:dirichlet-characters#sec-32-3|§{n}.3-->[§32.3](#sec-32-3)<!--/ref-->）、オイラー積と対数微分（<!--ref:dirichlet-characters#sec-32-4|§{n}.4-->[§32.4](#sec-32-4)<!--/ref-->）、$\operatorname{Re}(s) > 0$への正則接続（<!--ref:dirichlet-characters#sec-32-5|§{n}.5-->[§32.5](#sec-32-5)<!--/ref-->）を証明し、<!--ch:primes-in-progressions-->[第33章](./ch33-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->の算術級数定理と<!--ch:dirichlet-grh-->[第34章](../outline.md#ch-dirichlet-grh)<!--/ch-->の一般化リーマン予想（GRH）へ繋ぐ。

---

<a id="sec-32-1"></a>
## §32.1 有限アーベル群と指標の延長

::: prereq
### 互いに素とベズーの等式 | <!--ref:arithmetic-abel#def-1-1|第{n}章 §{n}.1 定義 {n}.1-->[第1章 §1.1 定義 1.1](./ch01-arithmetic-and-abel-summation.md#def-1-1)<!--/ref-->・<!--ref:arithmetic-abel#lem-1-1|補題 {n}.1-->[補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
整除関係、最大公約数$\gcd(a, b)$、互いに素な2整数に対するベズーの等式$ax + by = 1$、およびユークリッドの補題。

### 複素指数関数と$1$の冪根 | <!--ref:complex-powers#prop-5-2|第{n}章 §{n}.3 命題 {n}.2-->[第5章 §5.3 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->
$e^{i\theta} = \cos\theta + i\sin\theta$、指数法則、および$e^\zeta = 1 \iff \zeta \in 2\pi i\mathbb{Z}$。

### 剰余環と単元群・オイラー関数 | <!--ref:finite-fields#def-26-1|第{n}章 §{n}.1 定義 {n}.1-->[第26章 §26.1 定義 26.1](./ch26-polynomial-rings-and-finite-fields.md#def-26-1)<!--/ref-->・<!--ref:finite-fields#def-26-2|定義 {n}.2-->[定義 26.2](./ch26-polynomial-rings-and-finite-fields.md#def-26-2)<!--/ref-->・<!--ref:finite-fields#lem-26-4|§{n}.6 補題 {n}.4-->[§26.6 補題 26.4](./ch26-polynomial-rings-and-finite-fields.md#lem-26-4)<!--/ref-->
可換環と単元群$R^\times$、剰余環$\mathbb{Z}/q\mathbb{Z}$の構成、および乗法位数$\operatorname{ord}(x)$と$\varphi(n)$の性質。
:::

正整数$q \in \mathbb{N}$に対して剰余環$\mathbb{Z}/q\mathbb{Z} = \{a + q\mathbb{Z} : a \in \mathbb{Z}\}$をとる。剰余類$\overline{a} := a + q\mathbb{Z}$が乗法逆元を持つことは、$ax - 1 = qy$となる整数$x, y \in \mathbb{Z}$が存在すること、すなわち<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->（ベズーの等式）より$\gcd(a, q) = 1$と同値である。

したがって$\mathbb{Z}/q\mathbb{Z}$の単元群（既約剰余類群）は

$$
U_q := (\mathbb{Z}/q\mathbb{Z})^\times
= \bigl\{a + q\mathbb{Z} : a \in \mathbb{Z},\ \gcd(a, q) = 1\bigr\}
$$

であり、その位数はオイラーのトーシェント関数$\varphi(q) := \#\{1 \le a \le q : \gcd(a, q) = 1\}$に一致する。特に法$q = 1$では$\mathbb{Z}/1\mathbb{Z} = \{\overline{0}\}$において$\overline{1} = \overline{0}$であり、$U_1 = \{\overline{0}\}$はただ$1$個の元からなる自明群をなし、$\#U_1 = 1 = \varphi(1)$となる<!--mn:mn-32-1-->。

::: margin mn-32-1 | 法$1$の単元群の規約 | $U_1 = \{\overline{0}\}$はただ$1$個の元からなる自明群をなし
<!--ref:finite-fields#def-26-1|第{n}章 定義 {n}.1-->[第26章 定義 26.1](./ch26-polynomial-rings-and-finite-fields.md#def-26-1)<!--/ref-->では$1_R = 0_R$となる環を零環として体や整域から除外しましたが、乗法群としては$U_1 = \{\overline{0}\}$も単位元$\overline{0} = \overline{1}$をもつ位数$1$の有限アーベル群です。法$1$を許すことで後の導手の定義がすべての$q \in \mathbb{N}$で閉じます。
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

となり、全元の位数が$1$または$2$にとどまる。よって$U_8$は巡回群ではない。素体$\mathbb{F}_p$の乗法群$U_p = \mathbb{F}_p^\times$が常に巡回群である（<!--ref:finite-fields#lem-26-4|第{n}章 補題 {n}.4-->[第26章 補題 26.4](./ch26-polynomial-rings-and-finite-fields.md#lem-26-4)<!--/ref-->）のとは異なり、合成数を法とする$U_q$は巡回群とは限らない。

そこで「有限アーベル群の構造定理」に頼らず、部分群から$1$元ずつ外へ写像を伸ばす延長法によって、一般の有限アーベル群$G$上の群指標の存在と個数を証明しよう。

<a id="def-32-1"></a>
> **定義 32.1（有限アーベル群・部分群・群指標と双対群）**
> 1. **有限アーベル群と部分群**
>    有限集合$G$に結合律・交換律・単位元$1_G \in G$・逆元$g^{-1} \in G$を満たす二項演算$(g, h) \mapsto gh$が定まるとき、$G$を**有限アーベル群**（finite abelian group）という。部分集合$H \subseteq G$が$1_G$を含み、積$h_1 h_2 \in H$と逆元$h^{-1} \in H$について閉じているとき、$H$を$G$の**部分群**（subgroup）といい$H \le G$と記す。
> 2. **群指標と双対群**
>    有限アーベル群$G$から非零複素数の乗法群$\mathbb{C}^\times := \mathbb{C} \setminus \{0\}$への写像$\psi\colon G \to \mathbb{C}^\times$が、すべての$g, h \in G$に対して
>
>    $$
>    \psi(gh) = \psi(g)\psi(h)
>    $$
>
>    を満たすとき、$\psi$を$G$の**群指標**（group character）という。$G$の群指標全体の集合を<!--mn:mn-32-2-->$\widehat{G}$と書き、$\widehat{G}$を$G$の**双対群**（dual group）という。全元で$1$をとる指標$\psi_0 \in \widehat{G}$を**自明指標**（trivial character）と呼び、$\psi_1, \psi_2 \in \widehat{G}$の積を$(\psi_1 \psi_2)(g) := \psi_1(g)\psi_2(g)$で定める。
>
> ::: margin mn-32-2 | 終域と値域の区別 | 群指標全体の集合を
> 群指標$\psi\colon G \to \mathbb{C}^\times$の終域は$\mathbb{C}^\times = \mathbb{C} \setminus \{0\}$ですが、実際の値域（像$\psi(G)$）は直後の補題 32.1 (2)で示す通り単位円周上の$1$の$\#G$乗根からなる有限集合です。また次節のディリクレ指標$\chi$は$\mathbb{Z}$全体へ$0$拡張されるため、定義域と終域の違いを常に区別します。
> :::

たとえば$U_8$は$H_1 = \{\overline{1}, \overline{3}\}$と$\overline{5}$から生成されるので、$\psi(\overline{3}) \in \{+1, -1\}$と$\psi(\overline{5}) \in \{+1, -1\}$を決めれば$\psi(\overline{7}) = \psi(\overline{3})\psi(\overline{5})$も確定し、$2 \times 2 = 4$個の指標が現れる。この仕組みをラグランジュの定理から固めよう。

<a id="lem-32-1"></a>
> **補題 32.1（ラグランジュの定理と群指標の基本性質）**
> 有限アーベル群$G$と部分群$H \le G$に対して次が成り立つ。
>
> 1. **ラグランジュの定理と位数の整除性**
>    剰余類$gH := \{gh : h \in H\}$（$g \in G$）は$G$を互いに交わらない同サイズ（$\#H$個）の集合に分割する。剰余類の個数を$[G : H]$と記すと
>
>    $$
>    \#G = [G : H]\,\#H
>    $$
>
>    が成り立つ。とくに任意の$g \in G$の位数$d := \operatorname{ord}_G(g) := \min\{k \in \mathbb{N} : g^k = 1_G\}$は$\#G$を割り切り、$g^{\#G} = 1_G$を満たす（$G = U_q$に適用すれば**オイラーの定理**$a^{\varphi(q)} \equiv 1 \pmod q$を得る）。
> 2. **群指標の値域と双対群$\widehat{G}$の群構造**
>    任意の$\psi \in \widehat{G}$と$g \in G$に対し、$\psi(1_G) = 1$、$\psi(g)^{\#G} = 1$（よって値域$\psi(G)$は$1$の$\#G$乗根に含まれ$\lvert\psi(g)\rvert = 1$）、および$\psi(g^{-1}) = \psi(g)^{-1} = \overline{\psi(g)}$が成り立つ。さらに$\widehat{G}$は有限集合であり、各点積・単位元$\psi_0$・逆元$\overline{\psi}(g) := \overline{\psi(g)}$により有限アーベル群をなす。

**証明.** **(1)** 関係$g_1 \sim g_2 \iff g_1^{-1}g_2 \in H$は$1_G \in H$・逆元・積の閉性から同値関係であり、$g$の同値類は$gH$に一致する。写像$h \mapsto gh$は逆写像$x \mapsto g^{-1}x$をもつ全単射ゆえ各剰余類の位数は$\#H$であり、$\#G = [G : H]\,\#H$が従う。

また$1_G, g, \dots, g^{\#G}$の中には有限集合$G$の重複があるため$g^i = g^j\ (0 \le i < j \le \#G)$となり、$g^{j-i} = 1_G$から位数$d = \operatorname{ord}_G(g) \in \mathbb{N}$が存在する。任意の$m \in \mathbb{Z}$を$m = kd + r\ (k \in \mathbb{Z},\ 0 \le r < d)$と割ると$g^d = 1_G$より$g^m = (g^d)^k g^r = g^r$となるため、$g^m = 1_G$ならば$g^r = 1_G$であり、$d$の最小性から$r = 0$、すなわち$g^m = 1_G \iff d \mid m$を得る。さらに$0 \le i < j < d$なら$1 \le j - i < d$ゆえ$g^{j-i} \ne 1_G$、よって$g^i \ne g^j$となり、$\langle g\rangle := \{g^k : k \in \mathbb{Z}\} = \{1_G, g, \dots, g^{d-1}\}$は位数$d$の部分群である。上式を$\langle g\rangle \le G$に適用して$d \mid \#G$および$g^{\#G} = (g^d)^{\#G/d} = 1_G$を得る。

**(2)** $\psi(1_G) = \psi(1_G\cdot 1_G) = \psi(1_G)^2$を非零元$\psi(1_G) \in \mathbb{C}^\times$で割れば$\psi(1_G) = 1$となる。よって$\psi(g)^{\#G} = \psi(g^{\#G}) = 1$（すなわち$\lvert\psi(g)\rvert = 1$）であり、$\psi(g)\psi(g^{-1}) = 1 = \psi(g)\overline{\psi(g)}$より$\psi(g^{-1}) = \psi(g)^{-1} = \overline{\psi(g)}$が従う。

各$g \in G$での像が$1$の$\#G$乗根に限られるため$\#\widehat{G} \le (\#G)^{\#G} < \infty$である。積$\psi_1\psi_2$と共役$\overline{\psi}$が準同型性を保ち、$\psi\overline{\psi} = \psi_0$を満たすことも直ちに確かめられる。$\blacksquare$

次に部分群$H \le G$に元$u \in G \setminus H$を$1$つ加えて指標を延長する操作を定式化し、$\#\widehat{G} = \#G$と分離性を導く。

<a id="prop-32-1"></a>
> **命題 32.1（部分群からの指標の延長・双対群の位数と非自明元の分離）**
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

**証明.** **(1)** <!--ref:dirichlet-characters#lem-32-1|補題 {n}.1-->[補題 32.1](#lem-32-1)<!--/ref--> (1)より$u^{\#G} = 1_G \in H$ゆえ最小元$m \in \mathbb{N}$が存在し、$u \notin H$より$m \ge 2$である。$1_G = 1_G u^0 \in H'$かつ可換性より$(h_1 u^{j_1})(h_2 u^{j_2})^{-1} = (h_1 h_2^{-1})u^{j_1 - j_2} \in H'$なので$H' \le G$である。

任意の$h u^j \in H'$は$j = q_0 m + r\ (0 \le r \le m - 1)$と割れば$(h(u^m)^{q_0}) u^r$と表せる。もし$h_1 u^{r_1} = h_2 u^{r_2}\ (0 \le r_1 \le r_2 \le m - 1)$なら$u^{r_2 - r_1} = h_1 h_2^{-1} \in H$となり、$m$の最小性から$r_2 - r_1 = 0$、よって$h_1 = h_2$と一意性が従う。

$\psi \in \widehat{H}$をとると、$\lvert\psi(u^m)\rvert = 1$より$\psi(u^m) = e^{i\theta_0}\ (\theta_0 \in \mathbb{R})$と書け、<!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref--> (3)から$\alpha^m = \psi(u^m)$の解は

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

となり、$\alpha^m = \psi(u^m)$の選び方で指数の繰り上がりとも両立する<!--mn:mn-32-3-->。したがって$\psi' \in \widehat{H'}$、$\psi'|_H = \psi$、$\psi'(u) = \alpha$であり、$1$対$1$対応が示された。

::: margin mn-32-3 | 延長が矛盾しない理由 | 指数の繰り上がりとも両立する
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

<a id="sec-32-2"></a>
## §32.2 直交関係と合同類の検出

::: prereq
### ユークリッドの補題とベズーの等式 | <!--ref:arithmetic-abel#def-1-1|第{n}章 §{n}.1 定義 {n}.1-->[第1章 §1.1 定義 1.1](./ch01-arithmetic-and-abel-summation.md#def-1-1)<!--/ref-->・<!--ref:arithmetic-abel#lem-1-1|補題 {n}.1-->[補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
互いに素な2整数に対するベズーの等式、および$\gcd(mn, q) = 1 \iff \gcd(m, q) = \gcd(n, q) = 1$。

### 群指標の基本性質・双対群の位数と分離性 | <!--ref:dirichlet-characters#def-32-1|§{n}.1 定義 {n}.1-->[§32.1 定義 32.1](#def-32-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-32-1|補題 {n}.1-->[補題 32.1](#lem-32-1)<!--/ref-->・<!--ref:dirichlet-characters#prop-32-1|命題 {n}.1-->[命題 32.1](#prop-32-1)<!--/ref-->
有限アーベル群$G$上の群指標全体$\widehat{G}$の群構造、$\#\widehat{G} = \#G$、および非自明元の指標による分離。

### 二次指標（比較参考） | <!--ref:hasse-derivatives#lem-29-1|第{n}章 §{n}.1 補題 {n}.1-->[第29章 §29.1 補題 29.1](./ch29-character-sums-and-hasse-derivatives.md#lem-29-1)<!--/ref-->
有限体上の二次指標が$0$で$0$をとり乗法性を保つ規約（本章では整数上の$0$拡張を独自に定義する）。
:::

$q = 4$の単元群$U_4 = \{\overline{1}, \overline{3}\}$上の$2$指標は、自明指標$\widetilde{\chi}_0(\overline{1}) = \widetilde{\chi}_0(\overline{3}) = 1$と非自明指標$\widetilde{\chi}_4(\overline{1}) = 1,\ \widetilde{\chi}_4(\overline{3}) = -1$である。平均$\frac{1}{2}(\widetilde{\chi}_0 \pm \widetilde{\chi}_4)$をとると、それぞれ$\overline{1}$だけまたは$\overline{3}$だけで$1$を返し、他方で打ち消し合う。

この仕組みを整数全体$\mathbb{Z}$上の級数や素数計数に持ち込むため、$U_q$の指標$\widetilde{\chi}\colon U_q \to \mathbb{C}^\times$を非単元で$0$に拡張した関数を定義しよう。

<a id="def-32-2"></a>
> **定義 32.2（法$q$のディリクレ指標と主指標）**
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
> を法$q$の**主指標**（principal character modulo $q$、法を明示するときは$\chi_{0, q}$）と呼び<!--mn:mn-32-4-->、$\chi \ne \chi_0$を**非主指標**（non-principal character）という。
>
> ::: margin mn-32-4 | 定義域と法$1$の特別扱い | 法を明示するときは$\chi_{0, q}$
> $U_q$の指標$\widetilde{\chi}$は単元類上で定義され$0$をとりませんが、ディリクレ指標$\chi$は$\mathbb{Z}$全体で定義され$\gcd(n, q) > 1$で$0$をとります。法$q = 1$では任意の$n \in \mathbb{Z}$で$\gcd(n, 1) = 1$ゆえ唯一の指標$\chi(n) \equiv 1$しかなく、$q \ge 2$では$\chi(0) = 0$です。
> :::

定義 32.2から直ちに従う基本性質を$3$点確認する。

1. **周期性**
   任意の$n \in \mathbb{Z}$で$\gcd(n + q, q) = \gcd(n, q)$かつ$(n + q) + q\mathbb{Z} = n + q\mathbb{Z}$であるから、$\chi(n + q) = \chi(n)$が成り立つ。
2. **整数全体での完全乗法性**
   <!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->（ベズーの等式・ユークリッドの補題）より$\gcd(mn, q) = 1 \iff \gcd(m, q) = \gcd(n, q) = 1$である。互いに素なら$\chi(mn) = \widetilde{\chi}(mn + q\mathbb{Z}) = \chi(m)\chi(n)$、一方が互いに素でなければ両辺$0$となる。よって**すべての$m, n \in \mathbb{Z}$で$\chi(mn) = \chi(m)\chi(n)$**かつ$\chi(1) = 1$が成り立つ。
3. **逆対応と総数**
   逆に$f\colon \mathbb{Z} \to \mathbb{C}$が$f(1) = 1$、完全乗法性$f(mn) = f(m)f(n)$、周期$f(n + q) = f(n)$、および$\gcd(n, q) > 1 \implies f(n) = 0$を満たせば、$\widetilde{f}(n + q\mathbb{Z}) := f(n)$（$\gcd(n, q) = 1$）は良定義である。各$n$に対しベズーの等式より$nm \equiv 1 \pmod q$を満たす整数$m \in \mathbb{Z}$をとれば、$f(n)f(m) = f(nm) = f(1) = 1 \ne 0$ゆえ終域を$\mathbb{C}^\times$にとれ、$\widetilde{f} \in \widehat{U_q}$を与える。したがって法$q$のディリクレ指標はちょうど$\varphi(q)$個存在し、共役指標$\overline{\chi}(n) := \overline{\chi(n)}$も法$q$のディリクレ指標となる。

では<!--ref:dirichlet-characters#prop-32-1|命題 {n}.1-->[命題 32.1](#prop-32-1)<!--/ref-->から**第1・第2直交関係**と合同類フィルターを証明しよう。

<a id="thm-32-1"></a>
> **定理 32.1（指標の第1・第2直交関係と合同類の検出公式）**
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

となり、$\psi(g_0) - 1 \ne 0$で割って$\sum_{g \in G}\psi(g) = 0$を得る。後半は$\psi := \psi_1\overline{\psi_2} \in \widehat{G}$（<!--ref:dirichlet-characters#lem-32-1|補題 {n}.1-->[補題 32.1](#lem-32-1)<!--/ref--> (2)）に前半を適用して従う。

第2直交関係も$g = 1_G$なら<!--ref:dirichlet-characters#prop-32-1|命題 {n}.1-->[命題 32.1](#prop-32-1)<!--/ref--> (2)より$\#\widehat{G} = \#G$である。$g \ne 1_G$なら<!--ref:dirichlet-characters#prop-32-1|命題 {n}.1-->[命題 32.1](#prop-32-1)<!--/ref--> (3)により$\psi_*(g) \ne 1$なる$\psi_* \in \widehat{G}$が存在し、全単射$\psi \mapsto \psi_*\psi$で添字をずらせば

$$
\sum_{\psi \in \widehat{G}}\psi(g)
= \sum_{\psi \in \widehat{G}}(\psi_*\psi)(g)
= \psi_*(g)\sum_{\psi \in \widehat{G}}\psi(g)
$$

となり、$\psi_*(g) - 1 \ne 0$で割って$\sum_{\psi \in \widehat{G}}\psi(g) = 0$を得る<!--mn:mn-32-5-->。後半は$\overline{\psi(h)}\psi(g) = \psi(h^{-1}g)$に前半を適用すれば従う。

::: margin mn-32-5 | シフトの対称性 | $\psi_*(g) - 1 \ne 0$で割って$\sum_{\psi \in \widehat{G}}\psi(g) = 0$を得る
第1直交関係では群$G$の並進を、第2直交関係では双対群$\widehat{G}$の並進を用いました。延長命題が$\#\widehat{G} = \#G$と分離指標$\psi_*$を供給するため、構造定理なしで対称な証明が完成します。
:::

**(2)** 第1直交関係は、$\{1, \dots, q\}$のうち$\gcd(n, q) > 1$の項が$0$となり残りが$U_q$を代表することから(1)で$G = U_q$として従う。

合同類の検出公式では、$\gcd(a, q) = 1$より$u := a + q\mathbb{Z} \in U_q$である。$\gcd(n, q) > 1$なら$n \not\equiv a \pmod q$かつ全指標で$\chi(n) = 0$ゆえ両辺$0$となる。$\gcd(n, q) = 1$なら$v := n + q\mathbb{Z} \in U_q$に対し$v = u \iff n \equiv a \pmod q$なので、$G = U_q$の第2直交関係から所望の式を得る。$\blacksquare$

仮定$\gcd(a, q) = 1$を外すと全指標で$\overline{\chi(a)} = 0$となりフィルターは働かない（$\gcd(a, q) = d > 1$の算術級数に素数があり得るのは$d$自身に限られる）。

ここで実数$x \ge 2$以下の算術級数中の素数個数を

$$
\pi(x; q, a) := \#\bigl\{p \le x : p \equiv a \pmod q\bigr\}
$$

と定め、<!--ref:dirichlet-characters#thm-32-1|定理 {n}.1-->[定理 32.1](#thm-32-1)<!--/ref--> (2)を用いて法$q \in \{4, 3\}$の**素数レース**を観察しよう。どちらの法でも$\varphi(q) = 2$であり、指標は主指標$\chi_0$と、$\chi(1) = 1,\ \chi(q - 1) = -1$（$p \mid q$で$0$）をとる唯一の非主実指標$\chi$（法$4$で$\chi_4$、法$3$で$\chi_3$）だけである。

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

と表される。法を割る素数はどちらにも数えない<!--mn:mn-32-6-->。

::: margin mn-32-6 | 例外素数と符号規約 | 法を割る素数はどちらにも数えない
法$q \in \{4, 3\}$の唯一の素因数$p_0$（$q = 4$で$p_0 = 2$、$q = 3$で$p_0 = 3$）では$\chi_0(p_0) = \chi(p_0) = 0$となるため、$p_0 \le x$のときだけ除外素数として$1$個分を足した照合式$\pi(x) = P_-(x) + P_+(x) + \mathbf{1}_{p_0 \le x}$が成り立ちます。また$p \equiv q - 1 \pmod q$で$\chi(p) = -1$ゆえ$P_-(x)$が増えるごとに$\Delta(x)$は$+1$増えます。
:::

実際に計算すると、法$q = 4$の$x = 1000$では$P_-(1000) = 87$、$P_+(1000) = 80$で$\Delta(1000) = +7$（除外素数$p = 2$を含め$\pi(1000) = 168$）と$4k + 3$型が先行している。しかし素数$x = 26861 \equiv 1 \pmod 4$で$P_-(26861) = 1472,\ P_+(26861) = 1473$となり、**初めて$\Delta(26861) = -1 < 0$へ逆転する**。次の合成数$x = 26862$でも$\Delta(26862) = -1$に保たれ、対をなすもう一つの素数$x = 26863 \equiv 3 \pmod 4$で$P_-(26863) = 1473,\ P_+(26863) = 1473$となって$\Delta(26863) = 0$に戻る。

一方、法$q = 3$では$2 \le x \le 100000$の範囲で$\Delta(x) < 0$となる$x$は現れない。ただし有限範囲の数値観察から無限先の符号まで結論することはできない。

<a id="fig-32-01"></a>
::: figure fig-32-01 対話型図解 32.1：法$4$・法$3$の素数レース
1. 初期表示は法$q = 4$、上限整数$x = 1000$、**手元**視野（$x \pm 200$、端では幅$400$を維持）である。エラトステネスの篩による真の整数値$P_-(x) = \pi(x; q, q - 1)$、$P_+(x) = \pi(x; q, 1)$、符号付き差$\Delta(x) = -\sum_{p \le x}\chi(p)$と照合$\pi(x) = P_-(x) + P_+(x) + \mathbf{1}_{p_0 \le x}$（例外素数$p_0 \mid q$は$p_0 \le x$のときのみ加算）を読み取れる。
2. **手元**視野では正確な右連続階段を描画し、**全域**視野（$2 \le x \le 100000$）では$400$区間の「先頭・最小・最大・末尾」を時系列順に結ぶ描画圧縮で全体像を示す（数値カードと近傍素数表は常に真の整数値を表示）。$q \in \{4, 3\}$切替、スライダー・`−1`/`+1`・直接入力・前後素数ボタン・$q = 3$でも法を$4$に変え視野を維持して$x = 26861$へ飛ぶ「$q=4$ 最初の $\Delta<0$」ボタン・近傍素数表（前後$9$件）の素数ボタンで$x = 26861, 26862, 26863$の推移を確認できる（有限範囲の観察は無限先の挙動の証明を代替しない）。
:::

---

<a id="sec-32-3"></a>
## §32.3 ディリクレ指標の導手と周期

::: prereq
### ベズーの等式と算術の基本定理 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-1-1|定理 {n}.1-->[定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
互いに素な2整数に対するベズーの等式と素因数分解の一意性。

### 可換環・単元群と環の準同型定理 | <!--ref:finite-fields#def-26-1|第{n}章 §{n}.1 定義 {n}.1-->[第26章 §26.1 定義 26.1](./ch26-polynomial-rings-and-finite-fields.md#def-26-1)<!--/ref-->・<!--ref:finite-fields#prop-26-1|§{n}.2 命題 {n}.1-->[§26.2 命題 26.1](./ch26-polynomial-rings-and-finite-fields.md#prop-26-1)<!--/ref-->
環準同型$\varphi\colon R \to S$の核（$0_S$の逆像）と像に対する同型定理$R/\ker\varphi \cong \operatorname{Im}\varphi$。

### 群指標とディリクレ指標の定義 | <!--ref:dirichlet-characters#def-32-1|§{n}.1 定義 {n}.1-->[§32.1 定義 32.1](#def-32-1)<!--/ref-->・<!--ref:dirichlet-characters#def-32-2|§{n}.2 定義 {n}.2-->[§32.2 定義 32.2](#def-32-2)<!--/ref-->
有限アーベル群$G$の群指標$\widehat{G}$と、$U_q$の指標の$0$拡張としてのディリクレ指標$\chi \bmod q$。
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

このとき$U_{12} = \{\overline{1}, \overline{5}, \overline{7}, \overline{11}\}$上の値は$n \bmod 3$だけで完全に決まっている（この最小の法$f = 3$が**導手**である）。一方、整数全体上の関数$\chi\colon \mathbb{Z} \to \mathbb{C}$としては$\chi(1) = +1 \ne 0 = \chi(4)$ゆえ$3$は周期にならず、数列としての**最小正周期は$h = 6$**である。

この違いを一般の法$q$で解明するため、まず直積と群準同型の言葉を補ったうえで中国剰余定理と還元写像の全射性を示す。$2$つの可換環$R_1, R_2$に対し、成分ごとの加法と乗法をもつ直積集合$R_1 \times R_2$を**直積環**といい（単位元は$(1_{R_1}, 1_{R_2})$）、群$G_1, G_2$に対し成分ごとの積をもつ$G_1 \times G_2$を**直積群**という（$r$個の直積も同様）。

また群$G$から群$G'$への写像$F\colon G \to G'$が$F(gh) = F(g)F(h)$（$\forall g, h \in G$）を満たすとき**群準同型**（group homomorphism）と呼ぶ。その**核**は単位元$1_{G'}$の逆像$\ker F := \{g \in G : F(g) = 1_{G'}\}$で定義され（環準同型の核が零元$0_S$の逆像であることと区別する）、全単射な群準同型を**群同型**（group isomorphism）という。

<a id="lem-32-2"></a>
> **補題 32.2（中国剰余定理と単元群の還元写像$U_q \to U_d$の全射性）**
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

前半として、<!--ref:finite-fields#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-polynomial-rings-and-finite-fields.md#prop-26-1)<!--/ref--> (1)（環の準同型定理）より$\Phi\colon \mathbb{Z}/(q_1 q_2)\mathbb{Z} \to \operatorname{Im}\widetilde{\Phi}$は像$\operatorname{Im}\widetilde{\Phi}$への環同型を与える。後半として、任意の$(a_1 + q_1\mathbb{Z},\ a_2 + q_2\mathbb{Z})$に対し$n := a_2 q_1 u + a_1 q_2 v$とおけば$n \equiv a_1(1 - q_1 u) \equiv a_1 \pmod{q_1}$かつ$n \equiv a_2(1 - q_2 v) \equiv a_2 \pmod{q_2}$ゆえ$\operatorname{Im}\widetilde{\Phi}$は直積環全体に一致し、$\Phi$が環同型となる。

環同型$\Phi$のもとで単元群の同型$U_{q_1 q_2} \xrightarrow{\sim} U_{q_1} \times U_{q_2}$が誘導され、帰納法から$U_q \cong \prod_{i=1}^r U_{p_i^{e_i}}$および$\varphi(q) = \prod_{i=1}^r \varphi(p_i^{e_i})$を得る。素数冪$p^e\ (e \ge 1)$では$1 \le a \le p^e$のうち$p$の倍数が$p^{e-1}$個ゆえ$\varphi(p^e) = p^e(1 - 1/p)$となり、積公式が従う。

**(2)** $d \mid q$ゆえ$\gcd(n, q) = 1 \implies \gcd(n, d) = 1$かつ$n \equiv n' \pmod q \implies n \equiv n' \pmod d$であり、$\pi_{q, d}$は良定義な群準同型である。ただし$a + d\mathbb{Z} \in U_d$の代表$a$は$\gcd(a, q) = 1$を満たすとは限らないため<!--mn:mn-32-7-->、$q$と互いに素な新しい代表元$n$を作り直す。

::: margin mn-32-7 | 全射性の落とし穴 | $\gcd(a, q) = 1$を満たすとは限らない
$U_3$の元$\overline{2}$に対し$2$は法$12$と互いに素ではありませんが、$5 \equiv 2 \pmod 3$に替えれば$\gcd(5, 12) = 1$で$\pi_{12, 3}(\overline{5}) = \overline{2}$となります。一般の$d \mid q$で持ち上げ$n$が存在することを(1)で保証します。
:::

$q = 1$では恒等写像ゆえ全射。$q \ge 2$で$q = \prod_{i=1}^r p_i^{e_i}$、$d = \prod_{i=1}^r p_i^{c_i}\ (0 \le c_i \le e_i)$とおく。任意の$a + d\mathbb{Z} \in U_d$に対し、$c_i \ge 1$なら$b_i := a$、$c_i = 0$なら$b_i := 1$とおき、(1)の中国剰余定理で各$i$につき$n \equiv b_i \pmod{p_i^{e_i}}$なる$n \in \mathbb{Z}$をとる。$\gcd(a, d) = 1$ゆえ全$i$で$p_i \nmid n$（すなわち$\gcd(n, q) = 1$）、かつ$c_i \le e_i$より$n \equiv a \pmod d$となる。よって$\pi_{q, d}(n + q\mathbb{Z}) = a + d\mathbb{Z}$であり、全射である。$\blacksquare$

<a id="def-32-3"></a>
> **定義 32.3（誘導指標・導手・原始指標と根基）**
> 1. **誘導指標**
>    $d \mid q$と法$d$のディリクレ指標$\psi \bmod d$（単元群版$\widetilde{\psi} \in \widehat{U_d}$）に対し、合成準同型$\widetilde{\chi} := \widetilde{\psi} \circ \pi_{q, d} \in \widehat{U_q}$に対応する$\chi \bmod q$を、$\psi$から**誘導された**（induced）法$q$の指標という（整数全体では$\chi(n) = \chi_{0, q}(n)\psi(n)$）。
> 2. **導手と原始指標**
>    $\chi \bmod q$を誘導するすべての法$d \mid q$を割り切る最小の法$f \mid q$（それ自身も$\chi$を誘導する）を$\chi$の**導手**（conductor）という（存在と一意性は直後の<!--ref:dirichlet-characters#thm-32-2|定理 {n}.2-->[定理 32.2](#thm-32-2)<!--/ref-->で示す）。$f = q$のとき$\chi$を**原始指標**（primitive character）、$f < q$のとき**非原始指標**（imprimitive character）という。
> 3. **根基**
>    $q \in \mathbb{N}$の相異なる素因数の積を**根基**（radical）といい、$\operatorname{rad}(q) := \prod_{p \mid q} p$と定める（$\operatorname{rad}(1) := 1$）。

<a id="thm-32-2"></a>
> **定理 32.2（導手の一意性と整数列としての最小正周期）**
> 正整数$q \in \mathbb{N}$と法$q$のディリクレ指標$\chi \bmod q$（単元群版$\widetilde{\chi} \in \widehat{U_q}$）に対し、次が成り立つ。
>
> 1. **導手と原始指標の一意存在**
>    $q = \prod_{i=1}^r p_i^{e_i}$（$q = 1$では$r = 0$）に対し、<!--ref:dirichlet-characters#lem-32-2|補題 {n}.2-->[補題 32.2](#lem-32-2)<!--/ref--> (1)の同型$U_q \xrightarrow{\sim} \prod_{i=1}^r U_{p_i^{e_i}}$のもとで$\widetilde{\chi}$の各$i$成分への制限を$\widetilde{\chi}_i \in \widehat{U_{p_i^{e_i}}}$とおく。各$i$に対し$\ker(\pi_{p_i^{e_i}, p_i^c}) \subseteq \ker(\widetilde{\chi}_i)$となる最小の$f_i \in \{0, \dots, e_i\}$をとり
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

**証明.** **(1)** もし$\widetilde{\chi} = \widetilde{\psi} \circ \pi_{q, d}$なら$\ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})$である。逆に$\ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})$と仮定しよう。<!--ref:dirichlet-characters#lem-32-2|補題 {n}.2-->[補題 32.2](#lem-32-2)<!--/ref--> (2)より$\pi_{q, d}\colon U_q \to U_d$は全射なので、任意の$v \in U_d$に$\pi_{q, d}(u) = v$なる$u \in U_q$がとれる。別の持ち上げ$u'$も$u' u^{-1} \in \ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})$より$\widetilde{\chi}(u') = \widetilde{\chi}(u)$を満たすため、$\widetilde{\psi}(v) := \widetilde{\chi}(u)$は一意に定まる。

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

$d = f$での誘導元$\chi^* \bmod f$がさらに約数$d' \mid f$の指標$\psi'$から誘導されれば、$\pi_{q, d'} = \pi_{f, d'} \circ \pi_{q, f}$より$\chi$も$d'$から誘導されるため$f \mid d'$すなわち$d' = f$となり、$\chi^*$は原始的である。主指標では$\ker(\widetilde{\chi}_{0, q}) = U_q$ゆえ$f = 1$となる<!--mn:mn-32-8-->。

::: margin mn-32-8 | 非単元が$0$に戻る挙動 | 主指標では$\ker(\widetilde{\chi}_{0, q}) = U_q$ゆえ$f = 1$となる
$\chi(n) = \chi_{0, q}(n)\chi^*(n)$では、$p \mid q$かつ$p \nmid f$なる素数$p$の倍数$n$に対して$\chi^*(n) \ne 0$でも$\chi_{0, q}(n) = 0$が掛かって$\chi(n) = 0$に戻されます。次の(2)で$\operatorname{rad}(q)$が現れる理由はこの$0$への切り落としです。
:::

**(2)** $h_0 := \operatorname{lcm}\bigl(f, \operatorname{rad}(q)\bigr)$は$q$の全素因子と$f$の倍数ゆえ、任意の$n \in \mathbb{Z}$で$\gcd(n + h_0, q) = 1 \iff \gcd(n, q) = 1$および$\chi^*(n + h_0) = \chi^*(n)$を満たす。よって$\chi(n + h_0) = \chi(n)$が成り立ち、$h_0$は$\chi$の正周期である。

最小正周期を$h \in \mathbb{N}$とおくと、周期の整数倍比較より任意の正周期$T$で$h \mid T$、とくに$h \mid q$かつ$h \mid h_0$である。もし$p \mid q$かつ$p \nmid h$なる素数$p$があれば、$\gcd(h, p) = 1$より$kh + py = -1$なる$k, y \in \mathbb{Z}$がとれ、$p \mid \gcd(1 + kh, q)$から$0 = \chi(1 + kh) = \chi(1) = 1$となり矛盾する。ゆえに$\operatorname{rad}(q) \mid h$である。

$\operatorname{rad}(q) \mid h$と$h \mid q$より$q$と$h$の素因子集合は一致し、$\gcd(n, q) = 1 \iff \gcd(n, h) = 1$となる。任意の$n + q\mathbb{Z} \in \ker(\pi_{q, h})$は$n = 1 + mh$と書け、$\widetilde{\chi}(n + q\mathbb{Z}) = \chi(1 + mh) = \chi(1) = 1$より$\ker(\pi_{q, h}) \subseteq \ker(\widetilde{\chi})$、よって(1)から$f \mid h$が従う。以上より$h_0 = \operatorname{lcm}(f, \operatorname{rad}(q)) \mid h$かつ$h \mid h_0$ゆえ$h = h_0$が確定する。$\blacksquare$

冒頭の$q = 12$では$\operatorname{rad}(12) = 6$であり、$\chi_3$からの誘導（$f = 3$）では最小正周期$h = \operatorname{lcm}(3, 6) = 6$、法$4$の誘導（$f = 4$）や原始指標（$f = 12$）では$h = \operatorname{lcm}(f, 6) = 12$となって観察と一致する。

---

<a id="sec-32-4"></a>
## §32.4 オイラー積と対数微分

::: prereq
### 算術の基本定理・メビウス関数・$\log = \mathbf{1} * \Lambda$ | <!--ref:arithmetic-abel#thm-1-1|第{n}章 §{n}.1 定理 {n}.1-->[第1章 §1.1 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->・<!--ref:arithmetic-abel#prop-1-1|§{n}.2 命題 {n}.1-->[§1.2 命題 1.1](./ch01-arithmetic-and-abel-summation.md#prop-1-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-1-2|定理 {n}.2-->[定理 1.2](./ch01-arithmetic-and-abel-summation.md#thm-1-2)<!--/ref-->
素因数分解の一意性、$\mu * \mathbf{1} = \delta_1$、および$\log = \mathbf{1} * \Lambda$。

### ディリクレ級数の項別微分と畳み込み積 | <!--ref:zeta-euler#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](./ch03-zeta-and-euler-product.md#thm-3-2)<!--/ref-->
実数$s > 1$での$\zeta'(s) = -\sum_{n=1}^\infty (\log n)n^{-s}$の絶対収束と、絶対収束ディリクレ級数の畳み込み積公式。

### 複素対数の主値・一致の定理・$\operatorname{Re}(s) > 1$のディリクレ級数 | <!--ref:complex-powers#thm-5-4|第{n}章 §{n}.4 定理 {n}.4-->[第5章 §5.4 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref-->・<!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|§{n}.4 定理 {n}.5-->[§7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->・<!--ref:infinite-products#thm-10-1|第{n}章 §{n}.1 定理 {n}.1-->[第10章 §10.1 定理 10.1](./ch10-infinite-products-and-sine.md#thm-10-1)<!--/ref-->
$\operatorname{Log}(1 + w)$のべき級数展開、一致の定理、$\operatorname{Re}(s) > 1$でのディリクレ級数の正則性・項別微分・オイラー積、および正則関数の無限積の収束。

### 直交関係と導手・原始指標 | <!--ref:dirichlet-characters#thm-32-1|§{n}.2 定理 {n}.1-->[§32.2 定理 32.1](#thm-32-1)<!--/ref-->・<!--ref:dirichlet-characters#thm-32-2|§{n}.3 定理 {n}.2-->[§32.3 定理 32.2](#thm-32-2)<!--/ref-->
合同類検出公式と、$\chi(n) = \chi_{0, q}(n)\chi^*(n)$なる原始指標$\chi^*$の一意存在。
:::

法$4$の非主指標$\chi_4$の$L$関数を$\operatorname{Re}(s) > 1$で展開すると

$$
L(s, \chi_4) = 1 - \frac{1}{3^s} + \frac{1}{5^s} - \frac{1}{7^s} + \frac{1}{9^s} - \cdots
$$

となる。素数ごとの因子$(1 - \chi_4(p)p^{-s})^{-1}$を$p = 2, 3, 5$だけ掛けると、$\chi_4(2) = 0$で$p = 2$の因子が$1$、$(1 + 3^{-s})^{-1}(1 - 5^{-s})^{-1}$の展開には$\chi_4(3^a 5^b) = (-1)^a$を伴う$3^a 5^b$（$a, b \in \mathbb{Z}_{\ge 0}$）が$1$回ずつ現れ、$7$など全素数まで積を伸ばせば算術の基本定理と$\chi_4$の完全乗法性によりすべての奇数が正しい符号を伴って$1$回ずつ現れる。

<a id="def-32-4"></a>
> **定義 32.4（ディリクレ$L$関数）**
> 正整数$q \in \mathbb{N}$と法$q$のディリクレ指標$\chi \bmod q$に対し、$\operatorname{Re}(s) > 1$において絶対収束するディリクレ級数
>
> $$
> L(s, \chi) := \sum_{n=1}^\infty \frac{\chi(n)}{n^s} \qquad (\operatorname{Re}(s) > 1)
> $$
>
> が定める関数を、$\chi$に付随する**ディリクレ$L$関数**（Dirichlet $L$-function）という（$q = 1$では$L(s, \chi) = \zeta(s)$）。

<a id="prop-32-2"></a>
> **命題 32.2（$\operatorname{Re}(s) > 1$における$L(s, \chi)$の正則性・オイラー積・有限因子と対数微分）**
> 正整数$q \in \mathbb{N}$と$\chi \bmod q$に対し、$\operatorname{Re}(s) > 1$上で次が成り立つ。
>
> 1. **正則性・オイラー積・逆数級数と無零点性**
>    $\sum_{n=1}^\infty \chi(n)n^{-s}$は$\operatorname{Re}(s) > 1$上で絶対かつ広義一様収束して正則関数$L(s, \chi)$を定め、項別微分$L^{(k)}(s, \chi) = (-1)^k \sum_{n=1}^\infty \chi(n)(\log n)^k n^{-s}$（$k \in \mathbb{N}$）が成り立つ。さらに絶対収束するオイラー積と逆数級数
>
>    $$
>    \begin{aligned}
>    L(s, \chi) &= \prod_{p \in \mathcal{P}} \frac{1}{1 - \chi(p)p^{-s}} = \prod_{\substack{p \in \mathcal{P} \\ p \nmid q}} \frac{1}{1 - \chi(p)p^{-s}}, \\
>    \frac{1}{L(s, \chi)} &= \sum_{n=1}^\infty \frac{\mu(n)\chi(n)}{n^s}
>    \end{aligned}
>    $$
>
>    が成り立ち、$\operatorname{Re}(s) > 1$上で$L(s, \chi) \ne 0$である。
> 2. **誘導指標と原始指標の有限因子関係**
>    <!--ref:dirichlet-characters#thm-32-2|定理 {n}.2-->[定理 32.2](#thm-32-2)<!--/ref--> (1)の導手$f \mid q$と原始指標$\chi^* \bmod f$に対し、
>
>    $$
>    L(s, \chi) = L(s, \chi^*) \prod_{\substack{p \in \mathcal{P} \\ p \mid q,\ p \nmid f}} \bigl(1 - \chi^*(p)p^{-s}\bigr)
>    $$
>
>    が成り立つ。とくに主指標$\chi_0$（$f = 1$）では$L(s, \chi_0) = \zeta(s) \prod_{p \mid q}(1 - p^{-s})$である。
> 3. **対数微分・正則対数の級数定義と合同類への分解**
>    $\operatorname{Re}(s) > 1$において次の$2$つの級数
>
>    $$
>    \begin{aligned}
>    -\frac{L'(s, \chi)}{L(s, \chi)} &= \sum_{n=1}^\infty \frac{\chi(n)\Lambda(n)}{n^s}, \\
>    \log L(s, \chi) &:= \sum_{p \in \mathcal{P}} \sum_{k=1}^\infty \frac{\chi(p)^k}{k\,p^{ks}} = \sum_{n=2}^\infty \frac{\chi(n)\Lambda(n)}{(\log n)\,n^s}
>    \end{aligned}
>    $$
>
>    はいずれも絶対かつ広義一様収束し、級数で直接定義される正則関数$\log L(s, \chi)$は$\exp\bigl(\log L(s, \chi)\bigr) = L(s, \chi)$および$\frac{d}{ds}\log L(s, \chi) = \frac{L'(s, \chi)}{L(s, \chi)}$を満たす（値$L(s, \chi)$に主値対数$\operatorname{Log}$を直接合成したものではない）。さらに$\gcd(a, q) = 1$なる任意の$a \in \mathbb{Z}$に対し
>
>    $$
>    \sum_{\substack{n=1 \\ n \equiv a \pmod q}}^\infty \frac{\Lambda(n)}{n^s}
>    = -\frac{1}{\varphi(q)}\sum_{\chi \bmod q} \overline{\chi(a)}\,\frac{L'(s, \chi)}{L(s, \chi)}
>    $$
>
>    が成り立つ。

**証明.** **(1)** すべての$n \in \mathbb{N}$で$\lvert\chi(n)\rvert \le 1$ゆえ、任意の$\sigma_1 > 1$で$\sum_{n=1}^\infty \lvert\chi(n)\rvert n^{-\sigma_1} \le \zeta(\sigma_1) < \infty$である。よって<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (1)から$L(s, \chi)$は$\operatorname{Re}(s) > 1$で正則であり、項別微分公式が従う。

オイラー積を示す。$\sigma := \operatorname{Re}(s) > 1$を固定し、$P \ge 2$以下の素因数のみをもつ自然数集合$\mathcal{N}_P$（$1 \in \mathcal{N}_P$）と指数が$K$以下の部分集合$\mathcal{N}_{P, K}$をとる。$P$以下の素数を$p_1 < \dots < p_m$と並べると、$p_j \mid q$（$\chi(p_j) = 0$）の場合も含め$k = 0$の項を$\chi(p_j)^0 := 1 = \chi(1)$と規約すれば、完全乗法性と算術の基本定理（<!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->）より

$$
\prod_{j=1}^m \left(\sum_{k=0}^K \frac{\chi(p_j)^k}{p_j^{ks}}\right) = \sum_{n \in \mathcal{N}_{P, K}} \frac{\chi(n)}{n^s}
$$

となる。$\lvert\chi(p_j)p_j^{-s}\rvert \le 2^{-\sigma} < 1$より$K \to \infty$で左辺は$\prod_{p \le P}(1 - \chi(p)p^{-s})^{-1}$へ、右辺は残差$\sum_{n \ge 2^{K+1}} n^{-\sigma} \to 0$から$\sum_{n \in \mathcal{N}_P} \chi(n)n^{-s}$へ収束する。さらに$\{1, \dots, \lfloor P\rfloor\} \subseteq \mathcal{N}_P$ゆえ

$$
\left\lvert L(s, \chi) - \prod_{p \le P}\frac{1}{1 - \chi(p)p^{-s}}\right\rvert \le \sum_{n > P}\frac{1}{n^\sigma} \xrightarrow{P \to \infty} 0
$$

となってオイラー積を得る（$p \mid q$では因子が$1$）。また$f_p(s) := (1 - \chi(p)p^{-s})^{-1} - 1$は$\operatorname{Re}(s) \ge \sigma_1 > 1$で$\lvert f_p(s)\rvert \le \frac{p^{-\sigma_1}}{1 - 2^{-\sigma_1}}$かつ$\sum_p p^{-\sigma_1} < \infty$ゆえ、<!--ref:infinite-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-infinite-products-and-sine.md#thm-10-1)<!--/ref--> (1)の意味でも無限積は絶対・広義一様収束する。

次に逆数公式を示す。$\lvert\mu(n)\chi(n)\rvert \le 1$ゆえ$M_\chi(s) := \sum_{n=1}^\infty \mu(n)\chi(n)n^{-s}$はまず複素半平面$\operatorname{Re}(s) > 1$上で<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (1)により絶対・広義一様収束し正則である。次に実数$s \in (1, \infty)$上でディリクレ畳み込み積公式（<!--ref:zeta-euler#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-zeta-and-euler-product.md#thm-3-2)<!--/ref--> (2)）を適用すると、完全乗法性と$\mu * \mathbf{1} = \delta_1$（<!--ref:arithmetic-abel#prop-1-1|第{n}章 命題 {n}.1-->[第1章 命題 1.1](./ch01-arithmetic-and-abel-summation.md#prop-1-1)<!--/ref--> (2)）から

$$
\bigl(\chi * (\mu\chi)\bigr)(n) = \chi(n)\sum_{d \mid n}\mu(d) = \delta_1(n)
$$

となり、$(1, \infty)$上で$L(s, \chi)M_\chi(s) = 1$が成り立つ。両辺は連結開領域$\{\operatorname{Re}(s) > 1\}$上正則ゆえ、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）により$\operatorname{Re}(s) > 1$全域で$L(s, \chi)M_\chi(s) = 1$、とくに$L(s, \chi) \ne 0$を得る。

**(2)** <!--ref:dirichlet-characters#thm-32-2|定理 {n}.2-->[定理 32.2](#thm-32-2)<!--/ref--> (1)より、素数$p$に対し$p \nmid q$で$\chi(p) = \chi^*(p)$、$p \mid f$で$\chi(p) = \chi^*(p) = 0$、そして$p \mid q$かつ$p \nmid f$で$\chi(p) = 0$である。(1)の$\chi^*$のオイラー積から有限個の$p \mid q,\ p \nmid f$の因子$(1 - \chi^*(p)p^{-s})^{-1}$だけを分離して移項すれば有限因子関係式を得る（$\chi_0$では$f = 1,\ L(s, \chi^*) = \zeta(s)$）。

**(3)** 任意の$\sigma_1 > 1$に対し$\lvert\chi(n)\Lambda(n)\rvert \le \log n$であり、<!--ref:zeta-euler#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-zeta-and-euler-product.md#thm-3-2)<!--/ref--> (1)より$\sum_{n=1}^\infty (\log n)n^{-\sigma_1} = -\zeta'(\sigma_1) < \infty$である。よって<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (1)により$\sum_{n=1}^\infty \chi(n)\Lambda(n)n^{-s}$は$\operatorname{Re}(s) > 1$で絶対・広義一様収束し正則である。

完全乗法性と$\log = \mathbf{1} * \Lambda$（<!--ref:arithmetic-abel#thm-1-2|第{n}章 定理 {n}.2-->[第1章 定理 1.2](./ch01-arithmetic-and-abel-summation.md#thm-1-2)<!--/ref--> (2)）より$\bigl(\chi * (\chi\Lambda)\bigr)(n) = \chi(n)\log n$となる。そこで(1)と同様に実数$s > 1$で畳み込み積公式を適用すると

$$
L(s, \chi)\sum_{n=1}^\infty \frac{\chi(n)\Lambda(n)}{n^s} = -L'(s, \chi)
$$

が得られ、一致の定理と$L(s, \chi) \ne 0$から対数微分の式を得る。

$\log L(s, \chi)$の級数については、$\operatorname{Re}(s) \ge \sigma_1 > 1$において絶対値の二重和が

$$
\begin{aligned}
\sum_{p \in \mathcal{P}} \sum_{k=1}^\infty \left\lvert\frac{\chi(p)^k}{k\,p^{ks}}\right\rvert
&\le \sum_{p \in \mathcal{P}} \sum_{k=1}^\infty \frac{p^{-k\sigma_1}}{k} \\
&\le \frac{1}{1 - 2^{-\sigma_1}}\sum_{p \in \mathcal{P}} \frac{1}{p^{\sigma_1}} < \infty
\end{aligned}
$$

で上から抑えられる。したがって和は$\operatorname{Re}(s) > 1$で絶対・広義一様収束して正則関数を定め、$n = p^k$を束ね直す順序交換も無条件に正当化されて$\sum_{n=2}^\infty \frac{\chi(n)\Lambda(n)}{(\log n)\,n^s}$に一致する。一方、各素数$p$では$\lvert\chi(p)p^{-s}\rvert \le \frac{1}{2} < 1$ゆえ<!--ref:complex-powers#thm-5-4|第{n}章 定理 {n}.4-->[第5章 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref--> (3)より$\sum_{k=1}^\infty \frac{\chi(p)^k}{k p^{ks}} = -\operatorname{Log}(1 - \chi(p)p^{-s})$が成り立つ。指数の連続性から有限積の極限として

$$
\begin{aligned}
\exp\bigl(\log L(s, \chi)\bigr)
&= \lim_{P \to \infty} \prod_{p \le P} \exp\bigl(-\operatorname{Log}(1 - \chi(p)p^{-s})\bigr) \\
&= \prod_{p \in \mathcal{P}} \frac{1}{1 - \chi(p)p^{-s}} = L(s, \chi)
\end{aligned}
$$

となり、両辺を$s$で微分して$\frac{d}{ds}\log L(s, \chi) = \frac{L'(s, \chi)}{L(s, \chi)}$を得る。

最後に$\gcd(a, q) = 1$のとき、第1式に$\frac{1}{\varphi(q)}\overline{\chi(a)}$を掛けて有限和$\sum_{\chi \bmod q}$と絶対収束和$\sum_{n=1}^\infty$を交換すれば、<!--ref:dirichlet-characters#thm-32-1|定理 {n}.1-->[定理 32.1](#thm-32-1)<!--/ref--> (2)の合同類検出公式より最後の等式が従う。$\blacksquare$

ここで命題 32.2 (2)の有限因子$1 - p^{-s}$および$1 - \chi^*(p)p^{-s}$（$\lvert\chi^*(p)\rvert = 1$）の零点を点検しておこう。これらが$0$になるのは$\lvert p^{-s}\rvert = p^{-\operatorname{Re}(s)} = 1$、すなわち**虚軸$\operatorname{Re}(s) = 0$上の点**に限られ、$\operatorname{Re}(s) > 0$（とくに$s = 1$）では零にならない<!--mn:mn-32-9-->。

::: margin mn-32-9 | 零点と極の混同防止 | $\operatorname{Re}(s) > 0$（とくに$s = 1$）では零にならない
$1 - p^{-s}$や$1 - \chi^*(p)p^{-s}$の零点はすべて虚軸$\operatorname{Re}(s) = 0$の上に並びます。交代ゼータ関数$\eta(s) = (1 - 2^{1-s})\zeta(s)$（<!--ex:identity-continuation#exr-7-2|第{n}章 問題 {n}.2-->[第7章 問題 7.2](../exercises/ex07.md#exr-7-2)<!--/ex-->）と異なり、$1 - p^{-1} > 0$ゆえ主指標$L(s, \chi_0)$では$\zeta(s)$の単純極$s = 1$が打ち消されません。
:::

なお、この関係式から「$\operatorname{Re}(s) > 0$における$L(s, \chi)$と$L(s, \chi^*)$の零点集合が重複度も含めて一致する」ことを結論するには、両者の$\operatorname{Re}(s) > 0$への解析接続がまず必要である。これは次節で接続を確立した直後に回収する。

---

<a id="sec-32-5"></a>
## §32.5 部分和から正則接続へ

::: prereq
### アーベルの部分和分 | <!--ref:arithmetic-abel#thm-1-3|第{n}章 §{n}.3 定理 {n}.3-->[第1章 §1.3 定理 1.3](./ch01-arithmetic-and-abel-summation.md#thm-1-3)<!--/ref-->
離散和と階段関数の積分の関係。

### 複素べき・解析接続・留数・有理型関数の局所構造 | <!--ref:complex-powers#prop-5-3|第{n}章 §{n}.4 命題 {n}.3-->[第5章 §5.4 命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref-->・<!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-3|§{n}.2 定理 {n}.3-->[§7.2 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|§{n}.4 定理 {n}.5-->[§7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->・<!--ref:residues#prop-8-1|第{n}章 §{n}.2 命題 {n}.1-->[第8章 §8.2 命題 8.1](./ch08-laurent-series-and-residues.md#prop-8-1)<!--/ref-->・<!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->・<!--ref:continuation#thm-12-1|第{n}章 §{n}.2 定理 {n}.1-->[第12章 §12.2 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->
一致の定理、ワイエルシュトラスの収束定理、単純極の留数、穿孔領域の連結性と対数微分の留数、および$\zeta(s)$の$\Omega_+$と$\mathbb{C} \setminus \{1\}$への解析接続。

### ランダウの定理（背景比較） | <!--ref:smoothed-reduction#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#thm-31-1)<!--/ref-->
収束軸が有限の実数である非負係数ディリクレ級数の実特異点。

### 直交関係・全射性・有限因子関係 | <!--ref:dirichlet-characters#thm-32-1|§{n}.2 定理 {n}.1-->[§32.2 定理 32.1](#thm-32-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](#lem-32-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-32-2|定理 {n}.2-->[定理 32.2](#thm-32-2)<!--/ref-->・<!--ref:dirichlet-characters#prop-32-2|§{n}.4 命題 {n}.2-->[§32.4 命題 32.2](#prop-32-2)<!--/ref-->
第1直交関係$\sum_{n=1}^q \chi(n) = 0$（$\chi \ne \chi_0$）、$\pi_{q, f}$の全射性、$\varphi(q)/q = \prod_{p \mid q}(1 - 1/p)$、および有限因子関係。
:::

前節の等式は$\operatorname{Re}(s) > 1$に限られていた。<!--ch:primes-in-progressions-->[第33章](./ch33-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->でディリクレの算術級数定理を証明する段階では臨界帯$0 < \operatorname{Re}(s) < 1$の零点の知識は不要であり、$s = 1$を越えて$s \to 1+$の振る舞いと$L(1, \chi) \ne 0$を捉えることが目的となる。さらに$L(s, \chi)$を半平面$\operatorname{Re}(s) > 0$全体へ正則接続しておけば、<!--ch:dirichlet-grh-->[第34章](../outline.md#ch-dirichlet-grh)<!--/ch-->以降の臨界帯とGRHの舞台も同時に整う。

主指標$L(s, \chi_0)$の係数は非負（$0$または$1$）である。実点$s = 1$では長さ$q$の各周期ごとに和が$\sum_{n=(k-1)q+1}^{kq} \chi_0(n)n^{-1} \ge \frac{\varphi(q)}{kq}$（$k = 1, 2, \dots$）となるため級数は発散し、一方で$\sigma > 1$では絶対収束するから、収束軸は$\sigma_c = 1$に確定する。

<!--ref:smoothed-reduction#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#thm-31-1)<!--/ref-->（ランダウの定理）は収束軸が有限のとき実点$s = 1$に特異点があることを告げる（極であることや境界の全点での発散までは同定理からは出ない）。一方、$s = 1$が単純極である直接の根拠は$\zeta(s)$の単純極と有限因子表示$L(s, \chi_0) = \zeta(s)\prod_{p \mid q}(1 - p^{-s})$にある。

ところが**非主指標$\chi \ne \chi_0$**では部分和$A_\chi(N) := \sum_{n=1}^N \chi(n)$に打ち消しが起こる。たとえば$\chi_4$では部分和が$1, 1, 0, 0, 1, 1, 0, 0, \dots$と周期ごとに$0$に戻り、一般の非主指標でも第1直交関係によって部分和が一様に有界にとどまる。

<a id="lem-32-3"></a>
> **補題 32.3（非主指標の累積和の一様有界性）**
> 正整数$q \in \mathbb{N}$と法$q$の非主指標$\chi \ne \chi_0 \bmod q$（したがって$\varphi(q) \ge 2$ゆえ$q \ge 3$）および任意の実数$x \ge 0$に対し、累積和$A_\chi(x) := \sum_{1 \le n \le x} \chi(n)$（$0 \le x < 1$では$0$）は
>
> $$
> \lvert A_\chi(x)\rvert \le \frac{\varphi(q)}{2}
> $$
>
> を満たす。

**証明.** $N := \lfloor x\rfloor$を$N = mq + r\ (m \in \mathbb{Z}_{\ge 0},\ 0 \le r \le q - 1)$と割る。周期性と<!--ref:dirichlet-characters#thm-32-1|定理 {n}.1-->[定理 32.1](#thm-32-1)<!--/ref--> (2)の第1直交関係$\sum_{j=1}^q \chi(j) = 0$より$m$周期分が消え、

$$
A_\chi(x) = \sum_{j=1}^r \chi(j) = -\sum_{j=r+1}^q \chi(j)
$$

（$r = 0$は空和$0$）と$2$通りに表される。$\{1, \dots, r\}$と$\{r + 1, \dots, q\}$に含まれる$q$と互いに素な整数の個数をそれぞれ$c_1, c_2$とおくと、$c_1 + c_2 = \varphi(q)$ゆえ$\min(c_1, c_2) \le \frac{1}{2}\varphi(q)$である。三角不等式から$\lvert A_\chi(x)\rvert \le \min(c_1, c_2) \le \frac{1}{2}\varphi(q)$を得る。$\blacksquare$

<a id="thm-32-3"></a>
> **定理 32.3（ディリクレ$L$関数の$\operatorname{Re}(s) > 0$への解析接続と$s = 1$の挙動）**
> 正整数$q \in \mathbb{N}$と法$q$のディリクレ指標$\chi \bmod q$に対して次が成り立つ。
>
> 1. **非主指標$\chi \ne \chi_0$のコンパクト一様収束と正則接続**
>    $\chi \ne \chi_0$のとき、部分和$S_N(s, \chi) := \sum_{n=1}^N \chi(n)n^{-s}$は$\Omega := \{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$内の任意のコンパクト集合$K \subset \Omega$上で一様に収束する。したがって
>
>    $$
>    L(s, \chi) = \sum_{n=1}^\infty \frac{\chi(n)}{n^s} \qquad (\operatorname{Re}(s) > 0)
>    $$
>
>    は$\Omega$全体（とくに$s = 1$）で正則であり、すべての$s \in \Omega$と$k \in \mathbb{N}$に対し項別微分$L^{(k)}(s, \chi) = (-1)^k \sum_{n=1}^\infty \chi(n)(\log n)^k n^{-s}$（$\Omega$上広義一様収束）および絶対収束積分表示
>
>    $$
>    L(s, \chi) = s \int_1^\infty \frac{A_\chi(x)}{x^{s + 1}}\,dx \qquad (\operatorname{Re}(s) > 0)
>    $$
>
>    が成り立つ。
> 2. **主指標$\chi = \chi_0$の接続と$s = 1$における留数**
>    主指標$\chi_0 \bmod q$の$L(s, \chi_0)$は、穿孔領域$\Omega_+ := \{s \in \mathbb{C} : \operatorname{Re}(s) > 0\} \setminus \{1\}$上の正則関数として
>
>    $$
>    L(s, \chi_0) := \zeta(s) \prod_{p \mid q}\bigl(1 - p^{-s}\bigr) \qquad (s \in \Omega_+)
>    $$
>
>    によりただ$1$通りに解析接続される（<!--ref:continuation#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->により$\mathbb{C} \setminus \{1\}$上で正則、$\mathbb{C}$全体で有理型に接続される）。さらに$L(s, \chi_0)$は$s = 1$に$1$位の極を持ち、その留数は
>
>    $$
>    \operatorname{Res}_{s=1} L(s, \chi_0) = \lim_{s \to 1}(s - 1)L(s, \chi_0) = \prod_{p \mid q}\left(1 - \frac{1}{p}\right) = \frac{\varphi(q)}{q} > 0
>    $$
>
>    である。

**証明.** **(1)** <!--ref:complex-powers#prop-5-3|第{n}章 命題 {n}.3-->[第5章 命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref--> (1)より各部分和$S_N(s, \chi)$は$\Omega$上正則である。$\chi(n) = A_\chi(n) - A_\chi(n - 1)$と$s\int_n^{n+1} x^{-s-1}\,dx = n^{-s} - (n + 1)^{-s}$を用いて、$1 \le M \le N$に対する部分和の差を整理すると（$S_0 := 0,\ A_\chi(0) := 0$；$M = N$では和と積分を$0$と解釈する）、

$$
\begin{aligned}
S_N(s, \chi) - S_{M-1}(s, \chi)
&= \frac{A_\chi(N)}{N^s} - \frac{A_\chi(M - 1)}{M^s} \\
&\quad + \sum_{n=M}^{N-1} A_\chi(n)\bigl(n^{-s} - (n + 1)^{-s}\bigr) \\
&= \frac{A_\chi(N)}{N^s} - \frac{A_\chi(M - 1)}{M^s} \\
&\quad + s\int_M^N \frac{A_\chi(x)}{x^{s + 1}}\,dx
\end{aligned}
$$

が成り立つ。

非空コンパクト集合$K \subset \Omega$上で$\sigma_0 := \min_{s \in K}\operatorname{Re}(s) > 0$および$R_0 := \max_{s \in K}\lvert s\rvert < \infty$をとる。<!--ref:dirichlet-characters#lem-32-3|補題 {n}.3-->[補題 32.3](#lem-32-3)<!--/ref-->より$\lvert A_\chi(x)\rvert \le B_q := \frac{1}{2}\varphi(q)$であり、$s \in K,\ x \ge 1$で$\lvert x^{-s}\rvert \le x^{-\sigma_0}$ゆえ、

$$
\begin{aligned}
\bigl\lvert S_N(s, \chi) - S_{M-1}(s, \chi)\bigr\rvert
&\le \frac{B_q}{N^{\sigma_0}} + \frac{B_q}{M^{\sigma_0}} + R_0 B_q \int_M^N \frac{dx}{x^{\sigma_0 + 1}} \\
&\le B_q\left(2 + \frac{R_0}{\sigma_0}\right)\frac{1}{M^{\sigma_0}} \xrightarrow{M \to \infty} 0
\end{aligned}
$$

となる。右辺は$s \in K,\ N \ge M$に依らないため、$S_N(s, \chi)$は$K$上で一様収束する。ワイエルシュトラスの収束定理（<!--ref:identity-continuation#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref--> (2)）により$L(s, \chi)$は$\Omega$上正則かつ項別微分可能である。上式で$M = 1$として$N \to \infty$をとれば、絶対収束積分表示$L(s, \chi) = s\int_1^\infty A_\chi(x)x^{-s-1}\,dx$を得る<!--mn:mn-32-10-->。

::: margin mn-32-10 | 絶対収束の境界 | 絶対収束積分表示$L(s, \chi) = s\int_1^\infty A_\chi(x)x^{-s-1}\,dx$
元の級数$\sum \chi(n)n^{-s}$は$0 < \operatorname{Re}(s) \le 1$では絶対収束しませんが、部分和分で有界な$A_\chi(x)$にまとめた積分表示の方は$\operatorname{Re}(s) > 0$全域で絶対収束します。
:::

**(2)** <!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (3)より$\zeta(s)$は$\Omega_+$上正則であり、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (1)より穿孔領域$\Omega_+$は連結である。$F_0(s) := \zeta(s)\prod_{p \mid q}(1 - p^{-s})$は$\Omega_+$上正則で$\operatorname{Re}(s) > 1$では<!--ref:dirichlet-characters#prop-32-2|命題 {n}.2-->[命題 32.2](#prop-32-2)<!--/ref--> (2)より$L(s, \chi_0)$に一致するため、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）から$\Omega_+$への正則接続は$F_0$に限られる。

さらに$\lim_{s \to 1}(s - 1)\zeta(s) = 1$と<!--ref:dirichlet-characters#lem-32-2|補題 {n}.2-->[補題 32.2](#lem-32-2)<!--/ref--> (1)より$\lim_{s \to 1}(s - 1)L(s, \chi_0) = \varphi(q)/q > 0$となり、<!--ref:residues#prop-8-1|第{n}章 命題 {n}.1-->[第8章 命題 8.1](./ch08-laurent-series-and-residues.md#prop-8-1)<!--/ref--> (2)から$s = 1$は留数$\varphi(q)/q$の$1$位の極である。$\blacksquare$

ここで前節で予告した「$\operatorname{Re}(s) > 0$における誘導指標と原始指標の零点集合の一致」を回収しよう。<!--ref:dirichlet-characters#lem-32-2|補題 {n}.2-->[補題 32.2](#lem-32-2)<!--/ref--> (2)による還元写像$\pi_{q, f}\colon U_q \to U_f$の全射性より、$\widetilde{\chi} = \widetilde{\chi^*} \circ \pi_{q, f}$が自明指標であることと$\widetilde{\chi^*}$が自明指標であることは同値である。したがって**$\chi$と$\chi^*$は同時に主指標であるか、同時に非主指標である**。

よって<!--ref:dirichlet-characters#thm-32-3|定理 {n}.3-->[定理 32.3](#thm-32-3)<!--/ref-->により、<!--ref:dirichlet-characters#prop-32-2|命題 {n}.2-->[命題 32.2](#prop-32-2)<!--/ref--> (2)の有限因子関係式

$$
L(s, \chi) = L(s, \chi^*) \prod_{\substack{p \in \mathcal{P} \\ p \mid q,\ p \nmid f}} \bigl(1 - \chi^*(p)p^{-s}\bigr)
$$

の両辺は連結領域$\Omega_+$上で正則であるから、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）により$\Omega_+$全域へ延長される。さらに非主指標であれば両辺とも$s = 1$を含む$\operatorname{Re}(s) > 0$全体で正則であるため、$s = 1$へもそのまま伸びる。各因子$1 - \chi^*(p)p^{-s}$（$\lvert\chi^*(p)\rvert = 1$）は$\operatorname{Re}(s) > 0$上で非零であるから、$\operatorname{Re}(s) > 0$における$L(s, \chi)$と$L(s, \chi^*)$の零点集合は重複度も含めて完全に一致する。

::: tip ここを覚えておこう（後の章への伏線）：条件収束の落とし穴と$L(1, \chi) \ne 0$への道
<!--ref:dirichlet-characters#thm-32-3|定理 {n}.3-->[定理 32.3](#thm-32-3)<!--/ref--> (1)で非主指標$\chi \ne \chi_0$の級数$\sum_{n=1}^\infty \chi(n)n^{-s}$が$\operatorname{Re}(s) > 0$で収束し$s = 1$で有限値を持つことが分かりました。しかし$0 < \sigma := \operatorname{Re}(s) \le 1$の全域では各項で$n^{-\sigma} \ge n^{-1}$が成り立つため、

$$
\sum_{n=1}^\infty \left\lvert\frac{\chi(n)}{n^s}\right\rvert
= \sum_{\substack{n=1 \\ \gcd(n, q) = 1}}^\infty \frac{1}{n^\sigma}
\ge \sum_{\substack{n=1 \\ \gcd(n, q) = 1}}^\infty \frac{1}{n}
\ge \sum_{k=1}^\infty \frac{\varphi(q)}{kq} = +\infty
$$

となり条件収束にとどまります。そのため$\operatorname{Re}(s) > 1$でオイラー積から直ちに得られた無零点性は、境界$s = 1$ではこの議論だけでは結論できません。

仮にある非主指標$\chi \ne \chi_0$が$s = 1$に位数$m \in \mathbb{N}$の零点をもつと、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (2)より$-L'(s, \chi)/L(s, \chi)$の$s = 1$における留数は$-m$となります。すると<!--ref:dirichlet-characters#prop-32-2|命題 {n}.2-->[命題 32.2](#prop-32-2)<!--/ref--> (3)の和$-\frac{1}{\varphi(q)}\sum_{\chi \bmod q}\overline{\chi(a)}\frac{L'(s, \chi)}{L(s, \chi)}$における$s = 1$の留数への寄与は、主指標$\chi_0$の$+\frac{1}{\varphi(q)}$に対して$-\frac{m\overline{\chi(a)}}{\varphi(q)}$となり、とくに$a = 1$では他項と相殺し得ます。

この最大の関所$L(1, \chi) \ne 0$を<!--ch:primes-in-progressions-->[第33章](./ch33-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->で突破して算術級数定理を完結し、<!--ch:dirichlet-grh-->[第34章](../outline.md#ch-dirichlet-grh)<!--/ch-->でGRHへ進みます。
:::

---

<a id="sec-32-6"></a>
## §32.6 演習問題

本章で学んだ指標の延長・直交関係・導手と周期・オイラー積・正則接続を手を動かして確かめるため、$4$つの問題を用意した。ヒントと解答は<!--ex:dirichlet-characters|演習問題ページ-->[演習問題ページ](../exercises/ex32.md)<!--/ex-->の各問下の折りたたみ欄を参照せよ。

1. **問題 32.1（計算・証明｜★★☆）**
   法$5$（巡回群$U_5$）のディリクレ指標表と合同類検出、および法$8$（非巡回群$U_8$）の段階的延長による指標の決定（<!--ex:dirichlet-characters#exr-32-1|問題 {n}.1-->[問題 32.1](../exercises/ex32.md#exr-32-1)<!--/ex-->）。
2. **問題 32.2（計算・証明｜★★☆）**
   法$12$の全指標の導手$f$と最小正周期$\operatorname{lcm}(f, 6)$の決定、ならびに誘導指標の$L$関数に現れる有限因子と$s = 1$での値（<!--ex:dirichlet-characters#exr-32-2|問題 {n}.2-->[問題 32.2](../exercises/ex32.md#exr-32-2)<!--/ex-->）。
3. **問題 32.3（証明｜★★★）**
   奇素数法$p$の二次指標とオイラーの規準（<!--ref:hasse-derivatives#lem-29-1|第{n}章 §{n}.1 補題 {n}.1-->[第29章 §29.1 補題 29.1](./ch29-character-sums-and-hasse-derivatives.md#lem-29-1)<!--/ref-->の素体版）、およびディリクレ畳み込み$\mathbf{1} * \chi_p$の非負性と平方数での下界（<!--ex:dirichlet-characters#exr-32-3|問題 {n}.3-->[問題 32.3](../exercises/ex32.md#exr-32-3)<!--/ex-->）。
4. **問題 32.4（計算・証明｜★★★）**
   $L(1, \chi_4) = \frac{\pi}{4}$および$L(1, \chi_3) = \frac{\pi}{3\sqrt{3}}$の厳密計算と、対数微分$-L'(s, \chi)/L(s, \chi)$のメリン積分表示（<!--ex:dirichlet-characters#exr-32-4|問題 {n}.4-->[問題 32.4](../exercises/ex32.md#exr-32-4)<!--/ex-->）。

---

<a id="col-32-01"></a>
::: info 章末余白コラム：ディリクレの1837年論文
#### 1. 1837年7月27日のベルリン・アカデミー発表と原著§10

**ペーター・グスタフ・ルジューヌ・ディリクレ**（Peter Gustav Lejeune Dirichlet）は、互いに素な初項と公差を持つ算術級数に無限に多くの素数が存在することを証明した歴史的論文（[`[Dir1837]`](../references/bibliography.md#bib-dir1837)）を、**1837年7月27日**にベルリンの王立プロイセン科学アカデミーで発表した。

本書では現代の学部生が見通しやすいよう、有限アーベル群の群準同型（<!--ref:dirichlet-characters#sec-32-1|§{n}.1-->[§32.1](#sec-32-1)<!--/ref-->）や複素半平面$\operatorname{Re}(s) > 0$への正則接続（<!--ref:dirichlet-characters#sec-32-5|§{n}.5-->[§32.5](#sec-32-5)<!--/ref-->）の枠組みで整理したが、1837年の原論文に現代の抽象的な群準同型や複素変数の関数論が現れるわけではない。また、指標直交性を有限群上のフーリエ解析になぞらえる見方は本書の解説上の整理であり、ディリクレ自身の着想の動機を推測・断定するものではない。

実際の原著（[`[Dir1837]`](../references/bibliography.md#bib-dir1837)、Ralf Stephan による英訳 `arXiv:0808.1408v2`）では実変数$s > 1$の級数の上で議論が進められ、とくに原著**§10**において、$1$の冪根の冪和が自明な場合を除き$0$になる直交性を用いて目的の合同類を取り出している。

#### 2. 原著§11と1838〜1839年の二部作

最大の難関は、一般の法$q$における実非主指標に対する$L(1) \ne 0$の検証であった。これについてディリクレ本人は、原著**§11**（[`[Dir1837]`](../references/bibliography.md#bib-dir1837)）で発表時の複雑な証明を公刊文では省き、二次形式の類数との関係を説明して別の研究に委ねた旨を記している。

続く**1838〜1839年**に刊行された二部作『*Recherches sur diverses applications de l'analyse infinitésimale à la théorie des nombres*』と類数公式の展開は[`[DirHist]`](../references/bibliography.md#bib-dirhist) p. 2 に整理されている。なお、次章（<!--ch:primes-in-progressions-->[第33章](./ch33-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）で実非主指標の$L(1, \chi) \ne 0$を証明する際に用いる議論は、非負係数ディリクレ級数が収束軸上の実点に特異点をもつことを述べた1905年のランダウの論文（[`[Lan1905]`](../references/bibliography.md#bib-lan1905)、<!--ref:smoothed-reduction#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#thm-31-1)<!--/ref--> (1)）の応用であり、1837年のディリクレ原論文の証明法とは異なる。
:::
