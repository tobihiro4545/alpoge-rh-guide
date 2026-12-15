# 第<!--chnum:dirichlet-characters-->32<!--/chnum-->章 合同式の世界を波で仕分ける——有限アーベル群の指標直交性とディリクレ$L$関数

<!--ch:smoothed-reduction-->[第31章](./ch31-landau-theorem-and-smoothed-reduction.md)<!--/ch-->では、非負係数のディリクレ級数とメリン積分に対するランダウの定理（<!--ref:smoothed-reduction#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#thm-31-1)<!--/ref-->）から、長い窓区間$[Y, Y^{3/2}]$における平滑化残差の片側上界だけで$\zeta(s)$の無零点性を導く帰着定理（<!--ref:smoothed-reduction#thm-31-3|第{n}章 定理 {n}.3-->[第31章 定理 31.3](./ch31-landau-theorem-and-smoothed-reduction.md#thm-31-3)<!--/ref-->）を確立した。

そこではすべての素数を区別なく足し合わせて$\zeta(s) = \sum_{n=1}^\infty n^{-s}$に乗せていた。しかし整数論には、素数を合同類ごとに切り分けて比べる自然な問いがある。たとえば、$2$以外の奇素数は$4$で割った余りが$1$のもの（$5, 13, 17, 29, \dots$）と$3$のもの（$3, 7, 11, 19, \dots$）に分かれるが、どちらの組にも無限に多くの素数が含まれるのか、両者の個数の差はどのように振る舞うのか。

一般の法$q \in \mathbb{N}$と$\gcd(a, q) = 1$を満たす整数$a$に対して$p \equiv a \pmod q$の素数を取り出したいとき、単純に$n \equiv a \pmod q$の項だけを残す指示関数は一般には乗法的ではない（$q = 1, 2$は例外だが、たとえば法$q = 4$・$a = 1$では互いに素な$3$と$7$で値が$0$であるのに積$21 \equiv 1 \pmod 4$では$1$となる）。そのため、そのままではオイラー積という素数との橋が崩れてしまう。

そこで登場するのが、有限アーベル群の群準同型から作られる**ディリクレ指標**（Dirichlet character）$\chi$と、それを係数にもつ**ディリクレ$L$関数**（Dirichlet $L$-function）$L(s, \chi) = \sum_{n=1}^\infty \chi(n)n^{-s}$である。各指標は掛け算の法則を保ったまま複素単位円上の波として合同類に重みをつけ、それらの一次結合（直交関係）をとることで目的の合同類$n \equiv a \pmod q$だけを正確に選び出せる。

本章ではまず有限アーベル群の基礎から出発し、群の構造定理に頼らない指標の延長（<!--ref:dirichlet-characters#sec-32-1|§{n}.1-->[§32.1](#sec-32-1)<!--/ref-->）と直交関係・素数レース（<!--ref:dirichlet-characters#sec-32-2|§{n}.2-->[§32.2](#sec-32-2)<!--/ref-->）を確立する。続いて誘導指標の導手と周期の違い（<!--ref:dirichlet-characters#sec-32-3|§{n}.3-->[§32.3](#sec-32-3)<!--/ref-->）、オイラー積と対数微分（<!--ref:dirichlet-characters#sec-32-4|§{n}.4-->[§32.4](#sec-32-4)<!--/ref-->）、部分和分による$\operatorname{Re}(s) > 0$への正則接続（<!--ref:dirichlet-characters#sec-32-5|§{n}.5-->[§32.5](#sec-32-5)<!--/ref-->）を順に証明し、続く<!--ch:primes-in-progressions-->[第33章](./ch33-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->の算術級数定理と<!--ch:dirichlet-grh-->[第34章](../outline.md#ch-dirichlet-grh)<!--/ch-->の一般化リーマン予想（GRH）へ繋ぐ。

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

まず身近な剰余類の掛け算を手で計算し、なぜ「単元群」を取り出すのか、そしてなぜ巡回群だけを考えていては足りないのかを確かめよう。正整数$q \in \mathbb{N}$に対して剰余環$\mathbb{Z}/q\mathbb{Z} = \{a + q\mathbb{Z} : a \in \mathbb{Z}\}$をとる。

任意の整数$a \in \mathbb{Z}$について、剰余類$\overline{a} := a + q\mathbb{Z}$が乗法逆元を持つこと、すなわち$\overline{a}\cdot\overline{x} = \overline{1}$となる$\overline{x}$が存在することは、$ax - 1 = qy$となる整数$x, y \in \mathbb{Z}$が存在することと同じである。<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->（ベズーの等式）より、この条件は$\gcd(a, q) = 1$と同値になる。

したがって$\mathbb{Z}/q\mathbb{Z}$の単元群（既約剰余類群）は

$$
U_q := (\mathbb{Z}/q\mathbb{Z})^\times = \bigl\{a + q\mathbb{Z} : a \in \mathbb{Z},\ \gcd(a, q) = 1\bigr\}
$$

であり、その元の個数はオイラーのトーシェント関数$\varphi(q) := \#\{1 \le a \le q : \gcd(a, q) = 1\}$に一致する。特に法$q = 1$のときは、剰余環$\mathbb{Z}/1\mathbb{Z} = \{\overline{0}\}$において$\overline{1} = \overline{0}$かつ$\overline{0}\cdot\overline{0} = \overline{0}$であるから、$U_1 = \{\overline{0}\}$はただ$1$個の元からなる群（自明群）をなし、$\gcd(1, 1) = 1$より$\#U_1 = 1 = \varphi(1)$となる<!--mn:mn-32-1-->。

::: margin mn-32-1 | 法$1$の単元群の規約 | $U_1 = \{\overline{0}\}$はただ$1$個の元からなる群（自明群）
<!--ref:finite-fields#def-26-1|第{n}章 定義 {n}.1-->[第26章 定義 26.1](./ch26-polynomial-rings-and-finite-fields.md#def-26-1)<!--/ref-->では$1_R = 0_R$となる環を零環として体や整域から除外しましたが、乗法群としては$U_1 = \{\overline{0}\}$も単位元$\overline{0} = \overline{1}$をもつ位数$1$の有限アーベル群です。法$1$を許すことで後の導手の定義がすべての法$q \in \mathbb{N}$で隙間なく閉じた形になります。
:::

具体的な法$q$で単元群$U_q$の形を並べてみよう。$q = 4$では$U_4 = \{\overline{1}, \overline{3}\}$（位数$2$）であり、$\overline{3}^2 = \overline{9} = \overline{1}$ゆえ$\overline{3}$が生成する巡回群である。また$q = 5$では$U_5 = \{\overline{1}, \overline{2}, \overline{3}, \overline{4}\}$（位数$4$）であり、$\overline{2}^1 = \overline{2},\ \overline{2}^2 = \overline{4},\ \overline{2}^3 = \overline{3},\ \overline{2}^4 = \overline{1}$と巡回する。

ところが$q = 8$になると事情が変わる。$U_8 = \{\overline{1}, \overline{3}, \overline{5}, \overline{7}\}$は同じく位数$4$の群だが、各元の$2$乗を計算すると

$$
\begin{aligned}
\overline{1}^2 &= \overline{1}, \\
\overline{3}^2 &= \overline{9} = \overline{1}, \\
\overline{5}^2 &= \overline{25} = \overline{1}, \\
\overline{7}^2 &= \overline{49} = \overline{1}
\end{aligned}
$$

となり、すべての元の位数が$1$または$2$にとどまる。つまり$U_8$は$1$個の元から生成される巡回群ではない。素体$\mathbb{F}_p$の乗法群$U_p = \mathbb{F}_p^\times$が常に巡回群であった（<!--ref:finite-fields#lem-26-4|第{n}章 補題 {n}.4-->[第26章 補題 26.4](./ch26-polynomial-rings-and-finite-fields.md#lem-26-4)<!--/ref-->）のとは異なり、合成数を法とする$U_q$は一般に非巡回な有限アーベル群になる。

そこで群の巡回性や「有限アーベル群の構造定理」に頼らず、任意の有限アーベル群$G$に対して部分群から$1$元ずつ外へ写像を伸ばす初等的な延長法によって、群指標の存在と個数を完全に証明しよう。

<a id="def-32-1"></a>
> **定義 32.1（有限アーベル群・部分群・群指標と双対群）**
> 1. **有限アーベル群と部分群**
>    有限集合$G$に二項演算$(g, h) \mapsto gh$が定まり、結合律$(gh)k = g(hk)$、交換律$gh = hg$、単位元$1_G \in G$（$1_G g = g$）の存在、および各元$g \in G$に対する逆元$g^{-1} \in G$（$g g^{-1} = 1_G$）の存在をすべて満たすとき、$G$を**有限アーベル群**（finite abelian group）という。部分集合$H \subseteq G$が$1_G \in H$を含み、積$h_1 h_2 \in H$と逆元$h^{-1} \in H$（あるいは空でなく$h_1 h_2^{-1} \in H$）について閉じているとき、$H$を$G$の**部分群**（subgroup）といい$H \le G$と記す。
> 2. **群指標と双対群**
>    有限アーベル群$G$から非零複素数の乗法群$\mathbb{C}^\times := \mathbb{C} \setminus \{0\}$への写像$\psi\colon G \to \mathbb{C}^\times$が、すべての$g, h \in G$に対して
>
>    $$
>    \psi(gh) = \psi(g)\psi(h)
>    $$
>
>    を満たすとき、$\psi$を$G$の**群指標**（group character）という。$G$の群指標全体の集合を<!--mn:mn-32-2-->$\widehat{G}$と書き、$\widehat{G}$を$G$の**双対群**（dual group）という。とくにすべての$g \in G$に対して$\psi_0(g) := 1$を返す指標$\psi_0 \in \widehat{G}$を**自明指標**（trivial character）と呼び、$2$つの指標$\psi_1, \psi_2 \in \widehat{G}$の積$\psi_1 \psi_2$を各点積$(\psi_1 \psi_2)(g) := \psi_1(g)\psi_2(g)$で定める。
>
> ::: margin mn-32-2 | 定義域の確認 | 群指標全体の集合を
> 群指標$\psi$の定義域は群$G$（たとえば$U_q$）であり、値域は$0$を含まない$\mathbb{C}^\times$です。次節で導入するディリクレ指標$\chi$は、$U_q$の指標$\widetilde{\chi}$に「$\gcd(n, q) > 1$で$0$」という拡張を施して定義域を整数全体$\mathbb{Z}$へ広げたものであり、定義域の違いを常に区別します。
> :::

ここで$U_8$上での群指標を先に覗いておこう。$U_8$は$H_1 = \{\overline{1}, \overline{3}\}$と元$\overline{5}$からすべての元が作れるので、$\psi(\overline{3}) \in \{+1, -1\}$と$\psi(\overline{5}) \in \{+1, -1\}$を決めれば$\psi(\overline{7}) = \psi(\overline{3})\psi(\overline{5})$も一意に定まり、$2 \times 2 = 4$個の指標が見つかる。

この「元の個数と同じだけ指標がある」という現象と「部分群の指標を少し大きい部分群へ伸ばす」操作を、まず**ラグランジュの定理**から固めて一般の有限アーベル群で証明しよう。

<a id="lem-32-1"></a>
> **補題 32.1（ラグランジュの定理と群指標の基本性質）**
> 有限アーベル群$G$と部分群$H \le G$に対して次が成り立つ。
>
> 1. **ラグランジュの定理と位数の整除性**
>    各$g \in G$に対する剰余類$gH := \{gh : h \in H\}$は$G$を互いに交わらない集合へ分割し、どの剰余類も$\#H$個の元を持つ。したがって剰余類の個数（指数）を$[G : H]$と記すと
>
>    $$
>    \#G = [G : H]\,\#H
>    $$
>
>    が成り立つ。とくに任意の$g \in G$に対し、$g^k = 1_G$となる最小の正整数$d := \operatorname{ord}_G(g)$（$g$の位数）は$\#G$を割り切り、$g^{\#G} = 1_G$を満たす。$G = U_q$に適用すると、$\gcd(a, q) = 1$なる任意の整数$a$に対し$a^{\varphi(q)} \equiv 1 \pmod q$（**オイラーの定理**）が従う。
> 2. **群指標の値域と双対群$\widehat{G}$の群構造**
>    任意の$\psi \in \widehat{G}$と$g \in G$に対し、$\psi(1_G) = 1$、$\psi(g)^{\#G} = 1$（とくに$\lvert\psi(g)\rvert = 1$）、および$\psi(g^{-1}) = \psi(g)^{-1} = \overline{\psi(g)}$が成り立つ。さらに$\widehat{G}$は有限集合であり、各点積を演算、自明指標$\psi_0$を単位元、複素共役指標$\overline{\psi}(g) := \overline{\psi(g)}$を逆元とする有限アーベル群をなす。

**証明.** **(1)** $G$上の関係$g_1 \sim g_2 \iff g_1^{-1}g_2 \in H$を考える。$g^{-1}g = 1_G \in H$（反射律）、$g_1^{-1}g_2 \in H \implies g_2^{-1}g_1 = (g_1^{-1}g_2)^{-1} \in H$（対称律）、$g_1^{-1}g_2, g_2^{-1}g_3 \in H \implies g_1^{-1}g_3 = (g_1^{-1}g_2)(g_2^{-1}g_3) \in H$（推移律）より$\sim$は同値関係である。$g$の同値類は$\{x \in G : g^{-1}x \in H\} = \{gh : h \in H\} = gH$に等しく、$G$は相異なる剰余類の非交和に分かれる。また写像$H \to gH$（$h \mapsto gh$）は逆写像$x \mapsto g^{-1}x$を持つため全単射であり、すべての剰余類は$\#H$個の元を持つ。ゆえに剰余類の個数$[G : H]$を用いて$\#G = [G : H]\,\#H$となる。

また$g \in G$に対し、$1_G, g, g^2, \dots, g^{\#G}$の中には有限集合$G$の元の重複があるため$g^i = g^j\ (0 \le i < j \le \#G)$が起き、$g^{j-i} = 1_G$より位数$d = \operatorname{ord}_G(g) \in \mathbb{N}$が存在する。<!--ref:finite-fields#lem-26-4|第{n}章 補題 {n}.4-->[第26章 補題 26.4](./ch26-polynomial-rings-and-finite-fields.md#lem-26-4)<!--/ref--> (1)の論法と全く同様に、$g^m = 1_G \iff d \mid m$および$\langle g\rangle := \{g^k : k \in \mathbb{Z}\} = \{1_G, g, \dots, g^{d-1}\}$が位数$d$の部分群になることが確かめられる。この部分群$\langle g\rangle \le G$に上の等式を適用すれば$d = \#\langle g\rangle \mid \#G$が得られ、$g^{\#G} = (g^d)^{\#G/d} = 1_G$となる。

**(2)** 任意の$\psi \in \widehat{G}$に対し、$\psi(1_G) = \psi(1_G\cdot 1_G) = \psi(1_G)^2$であり、$\psi(1_G) \in \mathbb{C}^\times$（非零）ゆえ両辺を$\psi(1_G)$で割って$\psi(1_G) = 1$を得る。よって$\psi(g)^{\#G} = \psi(g^{\#G}) = \psi(1_G) = 1$となり、絶対値をとれば$\lvert\psi(g)\rvert^{\#G} = 1$から$\lvert\psi(g)\rvert = 1$である。さらに$\psi(g)\psi(g^{-1}) = \psi(g g^{-1}) = \psi(1_G) = 1$かつ$\psi(g)\overline{\psi(g)} = \lvert\psi(g)\rvert^2 = 1$より$\psi(g^{-1}) = \psi(g)^{-1} = \overline{\psi(g)}$となる。

各$g \in G$の像$\psi(g)$は$1$の$\#G$乗根（高々$\#G$個の値）に制限されるため、写像全体の数から$\#\widehat{G} \le (\#G)^{\#G} < \infty$である。また$\psi_1, \psi_2 \in \widehat{G}$に対し$(\psi_1\psi_2)(gh) = \psi_1(g)\psi_1(h)\psi_2(g)\psi_2(h) = (\psi_1\psi_2)(g)(\psi_1\psi_2)(h)$ゆえ$\psi_1\psi_2 \in \widehat{G}$、$\overline{\psi}(gh) = \overline{\psi(g)\psi(h)} = \overline{\psi}(g)\overline{\psi}(h)$ゆえ$\overline{\psi} \in \widehat{G}$であり、$\psi\overline{\psi} = \psi_0$と可換性・結合律は$\mathbb{C}^\times$から受け継がれる。$\blacksquare$

では、いよいよ部分群$H \le G$に新しい元$u \in G \setminus H$を$1$つ付け加えて、$H$上の群指標を$H$と$u$が生成する部分群$H'$へ伸ばす手続きを定式化し、そこから$\#\widehat{G} = \#G$と元の分離性を一気に導こう。

<a id="prop-32-1"></a>
> **命題 32.1（部分群からの指標の延長・双対群の位数と非自明元の分離）**
> 有限アーベル群$G$に対して次が成り立つ。
>
> 1. **1元添加による部分群拡大と指標の延長**
>    部分群$H \le G$と元$u \in G \setminus H$をとる。$u^k \in H$を満たす最小の正整数を$m \in \mathbb{N}$とおくと（$u \notin H$より$m \ge 2$）、集合
>
>    $$
>    H' := \{h u^j : h \in H,\ j \in \mathbb{Z}\}
>    $$
>
>    は$G$の部分群であり、$H'$のすべての元$x$は$h \in H$および$0 \le r \le m - 1$を用いて$x = h u^r$とただ$1$通りに表される（とくに$\#H' = m\,\#H$）。
>    さらに$H$上の任意の群指標$\psi \in \widehat{H}$に対し、$w_0 := \psi(u^m) \in \mathbb{C}^\times$の相異なる$m$個の$m$乗根$\alpha \in \mathbb{C}^\times$（すなわち$\alpha^m = \psi(u^m)$を満たす複素数$\alpha$）と、$H$への制限が$\psi$に一致する$H'$上の群指標$\psi' \in \widehat{H'}$（$\psi'|_H = \psi$）とは、対応$\alpha = \psi'(u)$および$\psi'(h u^r) := \psi(h)\alpha^r$（$h \in H,\ 0 \le r \le m - 1$）によって$1$対$1$に対応する。したがって$\psi$の$H'$への延長はちょうど$m = [H' : H]$通り存在する。
> 2. **指標の総数**
>    任意の有限アーベル群$G$に対して$\#\widehat{G} = \#G$が成り立つ。とくに単元群$U_q$の群指標はちょうど$\varphi(q)$個存在する。
> 3. **非自明元の指標による分離**
>    単位元でない任意の元$g \in G \setminus \{1_G\}$に対して、$\psi(g) \ne 1$を満たす群指標$\psi \in \widehat{G}$が存在する。

**証明.** **(1)** <!--ref:dirichlet-characters#lem-32-1|補題 {n}.1-->[補題 32.1](#lem-32-1)<!--/ref--> (1)より$u^{\#G} = 1_G \in H$であるため、集合$\{k \in \mathbb{N} : u^k \in H\}$は空でなく、最小元$m$が定まる。$u^1 = u \notin H$ゆえ$m \ge 2$である。

まず$H'$が$G$の部分群であることを確認する。$1_G = 1_G u^0 \in H'$である。また任意の$h_1 u^{j_1}, h_2 u^{j_2} \in H'$に対し、$G$が可換であるため$(h_1 u^{j_1})(h_2 u^{j_2})^{-1} = (h_1 h_2^{-1}) u^{j_1 - j_2} \in H'$となる。よって$H' \le G$である。

次に$x = h u^j \in H'$（$h \in H,\ j \in \mathbb{Z}$）の一意表示を示す。整数$j$を$m$で割った商と余りを$j = q_0 m + r\ (q_0 \in \mathbb{Z},\ 0 \le r \le m - 1)$とおくと、$u^m \in H$より$h_0 := h(u^m)^{q_0} \in H$であり、$x = h_0 u^r$と表せる。もし$h_1 u^{r_1} = h_2 u^{r_2}$（$h_1, h_2 \in H,\ 0 \le r_1 \le r_2 \le m - 1$）であったとすると、$u^{r_2 - r_1} = h_1 h_2^{-1} \in H$を得る。ここで$0 \le r_2 - r_1 \le m - 1$と$m$の最小性から$r_2 - r_1 = 0$（つまり$r_1 = r_2$）、よって$h_1 = h_2$となる。したがって組$(h, r) \in H \times \{0, \dots, m - 1\}$と$H'$は全単射で対応し、$\#H' = m\,\#H$である。

ここで$\psi \in \widehat{H}$をとる。$u^m \in H$ゆえ$w_0 := \psi(u^m)$は$\lvert w_0\rvert = 1$を満たすので、偏角$\theta_0 \in \mathbb{R}$を用いて$w_0 = e^{i\theta_0}$と書ける。<!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref--> (3)より、方程式$\alpha^m = w_0$の複素数解は

$$
\alpha_k := \exp\!\left(i\frac{\theta_0 + 2\pi k}{m}\right) \qquad (k = 0, 1, \dots, m - 1)
$$

の相異なるちょうど$m$個である。

もし$\psi' \in \widehat{H'}$が$\psi'|_H = \psi$を満たせば、$\alpha := \psi'(u)$は$\alpha^m = \psi'(u)^m = \psi'(u^m) = \psi(u^m) = w_0$を満たさねばならず、かつ一意表示された元$h u^r$に対して$\psi'(h u^r) = \psi'(h)\psi'(u)^r = \psi(h)\alpha^r$で確定する。

逆に$\alpha^m = w_0$なる任意の$\alpha \in \mathbb{C}^\times$を選び、一意表示に基づいて写像$\psi'\colon H' \to \mathbb{C}^\times$を$\psi'(h u^r) := \psi(h)\alpha^r\ (h \in H,\ 0 \le r \le m - 1)$と定義する。すると**すべての整数$j \in \mathbb{Z}$**と$h \in H$に対しても、$j = q_0 m + r\ (0 \le r \le m - 1)$とおけば

$$
\begin{aligned}
\psi'(h u^j)
&= \psi'\bigl((h (u^m)^{q_0}) u^r\bigr) \\
&= \psi\bigl(h (u^m)^{q_0}\bigr)\alpha^r \\
&= \psi(h)\psi(u^m)^{q_0}\alpha^r \\
&= \psi(h)(\alpha^m)^{q_0}\alpha^r = \psi(h)\alpha^j
\end{aligned}
$$

が成り立つ。ゆえに任意の$2$元$h_1 u^{r_1}, h_2 u^{r_2} \in H'$の積に対しても

$$
\begin{aligned}
\psi'\bigl((h_1 u^{r_1})(h_2 u^{r_2})\bigr)
&= \psi'\bigl((h_1 h_2) u^{r_1 + r_2}\bigr) \\
&= \psi(h_1 h_2)\alpha^{r_1 + r_2} \\
&= \bigl(\psi(h_1)\alpha^{r_1}\bigr)\bigl(\psi(h_2)\alpha^{r_2}\bigr) \\
&= \psi'(h_1 u^{r_1})\psi'(h_2 u^{r_2})
\end{aligned}
$$

となり、$\alpha^m = \psi(u^m)$の選び方で指数の繰り上がりとも両立する<!--mn:mn-32-3-->。したがって$\psi' \in \widehat{H'}$かつ$\psi'|_H = \psi$、$\psi'(u) = \alpha$が成り立つ。こうして$\alpha$と延長$\psi'$は$1$対$1$に対応し、延長はちょうど$m$通りである。

::: margin mn-32-3 | 延長が矛盾しない理由 | 指数の繰り上がりとも両立する
一意表示の余り$r \in \{0, \dots, m - 1\}$で定義した$\psi'$が、$r_1 + r_2 \ge m$となって$m$で繰り上がるときにも積を保てるのは、まさに$\alpha^m = \psi(u^m)$と選んだためです。繰り上がった$u^m \in H$を$\psi$で送った値と$\alpha^m$が一致するため、$r_1 + r_2$を$m$で割り直す境目で値のズレが生じません。
:::

**(2)** 単位部分群$H_0 := \{1_G\}$に対しては、$\psi_0(1_G) = 1$しか指標がないため$\#\widehat{H_0} = 1 = \#H_0$が成り立つ。一般に$H_t \le G$で$\#\widehat{H_t} = \#H_t$が成り立つとする。もし$H_t \subsetneq G$ならば、元$u_{t+1} \in G \setminus H_t$をとって(1)で構成される部分群を$H_{t+1}$とおく。すると各$\psi \in \widehat{H_t}$はちょうど$m_{t+1} = [H_{t+1} : H_t]$通りに$H_{t+1}$へ延長され、逆に$H_{t+1}$の指標を$H_t$へ制限すれば$\widehat{H_t}$に属するため、

$$
\#\widehat{H_{t+1}} = m_{t+1}\,\#\widehat{H_t} = m_{t+1}\,\#H_t = \#H_{t+1}
$$

が成り立つ。$\#H_{t+1} \ge 2\,\#H_t$であり$G$は有限であるから、この鎖$H_0 \subsetneq H_1 \subsetneq \cdots \subsetneq H_k = G$は有限回で$G$に到達し、$\#\widehat{G} = \#G$を得る。

**(3)** $g \in G \setminus \{1_G\}$をとり、$d := \operatorname{ord}_G(g)$とおく。$g \ne 1_G$ゆえ$d \ge 2$である。部分群$H_0 := \{1_G\}$に元$u = g$を添加すると$m = d$かつ$H_1 = \langle g\rangle$であり、自明指標$\psi_0 \in \widehat{H_0}$に対して$w_0 = \psi_0(g^d) = 1$である。ここで$d$乗根の$1$つとして$\alpha := e^{2\pi i/d} \ne 1$を選べば、(1)により$\psi_1(g) = \alpha \ne 1$を満たす$\psi_1 \in \widehat{H_1}$が得られる。あとは$H_1$から始めて$G$に達するまで(1)の延長を繰り返し（各段階で$m$乗根を少なくとも$1$つ選んで延長する）、得られた指標を$\psi \in \widehat{G}$とおけば、$\psi(g) = \psi_1(g) = e^{2\pi i/d} \ne 1$が成り立つ。$\blacksquare$

冒頭の非巡回群$U_8 = \{\overline{1}, \overline{3}, \overline{5}, \overline{7}\}$で命題 32.1 の手順をなぞってみよう。$H_0 = \{\overline{1}\}$に$u_1 = \overline{3}$を加えると$m_1 = 2$で$H_1 = \{\overline{1}, \overline{3}\}$となり、$\psi_1(\overline{3}) = \pm 1$の$2$通りの指標ができる。次に$u_2 = \overline{5} \notin H_1$を加えると$\overline{5}^2 = \overline{1} \in H_1$ゆえ$m_2 = 2$で$H_2 = U_8$に一致し、各$\psi_1$に対して$\psi(\overline{5}) = \pm 1$の$2$通りの延長が得られ、計$4 = \varphi(8)$個の指標が揃う。

---

<a id="sec-32-2"></a>
## §32.2 直交関係と合同類の検出

::: prereq
### ユークリッドの補題と算術の基本定理 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-1-1|定理 {n}.1-->[定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
素数が積を割り切る条件、および自然数の素因数分解。

### 群指標の基本性質・双対群の位数と分離性 | <!--ref:dirichlet-characters#def-32-1|§{n}.1 定義 {n}.1-->[§32.1 定義 32.1](#def-32-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-32-1|補題 {n}.1-->[補題 32.1](#lem-32-1)<!--/ref-->・<!--ref:dirichlet-characters#prop-32-1|命題 {n}.1-->[命題 32.1](#prop-32-1)<!--/ref-->
有限アーベル群$G$上の群指標$\widehat{G}$の性質、$\#\widehat{G} = \#G$、および$g \ne 1_G$に対し$\psi(g) \ne 1$なる指標の存在。

### 二次指標（比較参考） | <!--ref:hasse-derivatives#lem-29-1|第{n}章 §{n}.1 補題 {n}.1-->[第29章 §29.1 補題 29.1](./ch29-character-sums-and-hasse-derivatives.md#lem-29-1)<!--/ref-->
有限体上の二次指標が$0$で$0$をとり乗法性を保つ規約（本章では実整数上の$0$拡張を独自に定義する）。
:::

前節で単元群$U_q$上の群指標がちょうど$\varphi(q)$個存在することが分かった。これを合同類の仕分けに使うと、どのようにキャンセルが起きるだろうか。まず$q = 4$の$U_4 = \{\overline{1}, \overline{3}\}$で実験してみよう。

$U_4$の$2$つの群指標は、自明指標$\widetilde{\chi}_0(\overline{1}) = \widetilde{\chi}_0(\overline{3}) = 1$と、非自明指標$\widetilde{\chi}_4(\overline{1}) = 1,\ \widetilde{\chi}_4(\overline{3}) = -1$である。ここで$\overline{n} \in U_4$について$\frac{1}{2}\bigl(\widetilde{\chi}_0(\overline{n}) + \widetilde{\chi}_4(\overline{n})\bigr)$と$\frac{1}{2}\bigl(\widetilde{\chi}_0(\overline{n}) - \widetilde{\chi}_4(\overline{n})\bigr)$を計算すると、それぞれ「$\overline{n} = \overline{1}$のときだけ$1$、$\overline{3}$のとき$0$」および「$\overline{n} = \overline{3}$のときだけ$1$、$\overline{1}$のとき$0$」を取り出せる。

この仕組みをすべての整数$n \in \mathbb{Z}$（あるいは$\mathbb{N}$）上の級数や素数計数に持ち込むには、$U_q$上で定義されていた群指標$\widetilde{\chi}\colon U_q \to \mathbb{C}^\times$を、$q$と互いに素でない整数（非単元）では値$0$をとるように拡張して、**整数全体$\mathbb{Z}$を定義域とする関数**に仕立て直す必要がある。

<a id="def-32-2"></a>
> **定義 32.2（法$q$のディリクレ指標と主指標）**
> 正整数$q \in \mathbb{N}$に対し、単元群$U_q = (\mathbb{Z}/q\mathbb{Z})^\times$上の群指標$\widetilde{\chi} \in \widehat{U_q}$から定まる、**整数全体$\mathbb{Z}$を定義域とする関数**$\chi\colon \mathbb{Z} \to \mathbb{C}$を
>
> $$
> \chi(n) := \begin{cases} \widetilde{\chi}(n + q\mathbb{Z}) & (\gcd(n, q) = 1), \\ 0 & (\gcd(n, q) > 1) \end{cases}
> $$
>
> で定義し、$\chi$を**法$q$のディリクレ指標**（Dirichlet character modulo $q$、記法$\chi \bmod q$）という。とくに自明指標$\widetilde{\chi}_0 \in \widehat{U_q}$（すべての$u \in U_q$で$1$）から得られるディリクレ指標
>
> $$
> \chi_0(n) := \begin{cases} 1 & (\gcd(n, q) = 1), \\ 0 & (\gcd(n, q) > 1) \end{cases}
> $$
>
> を法$q$の**主指標**（principal character modulo $q$、法を明示するときは$\chi_{0, q}$）と呼び<!--mn:mn-32-4-->、$\chi \ne \chi_0$を満たす法$q$の指標を**非主指標**（non-principal character）という。
>
> ::: margin mn-32-4 | 定義域と法$1$の特別扱い | 法を明示するときは$\chi_{0, q}$
> $U_q$の群指標$\widetilde{\chi}$は単元類$U_q$上でのみ定義されて値$0$をとりませんが、ディリクレ指標$\chi$は定義域が$\mathbb{Z}$全体で、$\gcd(n, q) > 1$において値$0$をとります。法$q = 1$では任意の整数$n \in \mathbb{Z}$に対して$\gcd(n, 1) = 1$（$n = 0$でも$1 \mid 0$ゆえ$\gcd(0, 1) = 1$）なので、法$1$の唯一のディリクレ指標はすべての$n \in \mathbb{Z}$で$\chi(n) = 1$をとります。一方$q \ge 2$では$\gcd(0, q) = q > 1$より$\chi(0) = 0$です。
> :::

ディリクレ指標$\chi\colon \mathbb{Z} \to \mathbb{C}$が満たす基本性質を直ちに確かめておこう。

1. **周期性**
   任意の$n \in \mathbb{Z}$で$\gcd(n + q, q) = \gcd(n, q)$かつ$(n + q) + q\mathbb{Z} = n + q\mathbb{Z}$であるから、$\chi(n + q) = \chi(n)$がすべての$n \in \mathbb{Z}$で成り立つ。
2. **整数全体での完全乗法性**
   <!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->（ユークリッドの補題）より、任意の$m, n \in \mathbb{Z}$について$\gcd(mn, q) = 1 \iff \gcd(m, q) = 1 \text{ かつ } \gcd(n, q) = 1$が成り立つ。したがって、もし$\gcd(m, q) = \gcd(n, q) = 1$なら

   $$
   \begin{aligned}
   \chi(mn) &= \widetilde{\chi}(mn + q\mathbb{Z}) = \widetilde{\chi}\bigl((m + q\mathbb{Z})(n + q\mathbb{Z})\bigr) \\
   &= \widetilde{\chi}(m + q\mathbb{Z})\widetilde{\chi}(n + q\mathbb{Z}) = \chi(m)\chi(n)
   \end{aligned}
   $$

   であり、$\gcd(m, q) > 1$または$\gcd(n, q) > 1$のときは$\gcd(mn, q) > 1$ゆえ両辺とも$0$となる。よって**すべての整数$m, n \in \mathbb{Z}$に対して$\chi(mn) = \chi(m)\chi(n)$**が成り立ち、$\chi(1) = 1$である。
3. **逆対応と総数**
   逆に写像$f\colon \mathbb{Z} \to \mathbb{C}$が$f(1) = 1$、すべての$m, n \in \mathbb{Z}$に対する$f(mn) = f(m)f(n)$、周期$f(n + q) = f(n)$、および$\gcd(n, q) > 1 \implies f(n) = 0$を満たせば、$\widetilde{f}(n + q\mathbb{Z}) := f(n)$（$\gcd(n, q) = 1$）は$U_q$の良定義な群指標（$\widetilde{f}(n + q\mathbb{Z})\widetilde{f}(n^{-1} + q\mathbb{Z}) = f(1) = 1 \ne 0$ゆえ値域は$\mathbb{C}^\times$）を与える。こうして$\widehat{U_q}$と法$q$のディリクレ指標全体は$1$対$1$に対応し、<!--ref:dirichlet-characters#prop-32-1|命題 {n}.1-->[命題 32.1](#prop-32-1)<!--/ref--> (2)より法$q$のディリクレ指標はちょうど$\varphi(q)$個存在する。また共役指標$\overline{\chi}(n) := \overline{\chi(n)}$も$\overline{\widetilde{\chi}}$に対応する法$q$のディリクレ指標である。

では<!--ref:dirichlet-characters#prop-32-1|命題 {n}.1-->[命題 32.1](#prop-32-1)<!--/ref-->の総数公式と分離性を使って、指標理論の心臓部である**第1・第2直交関係**と合同類フィルターを証明しよう。

<a id="thm-32-1"></a>
> **定理 32.1（指標の第1・第2直交関係と合同類の検出公式）**
> 1. **有限アーベル群の直交関係**
>    任意の有限アーベル群$G$に対し、次が成り立つ。
>    - **第1直交関係**（群上の和）：任意の$\psi, \psi_1, \psi_2 \in \widehat{G}$に対して
>
>      $$
>      \begin{aligned}
>      \sum_{g \in G} \psi(g) &= \begin{cases} \#G & (\psi = \psi_0), \\ 0 & (\psi \ne \psi_0), \end{cases} \\
>      \frac{1}{\#G}\sum_{g \in G} \psi_1(g)\overline{\psi_2(g)} &= \begin{cases} 1 & (\psi_1 = \psi_2), \\ 0 & (\psi_1 \ne \psi_2). \end{cases}
>      \end{aligned}
>      $$
>
>    - **第2直交関係**（双対群上の和）：任意の$g, h \in G$に対して
>
>      $$
>      \begin{aligned}
>      \sum_{\psi \in \widehat{G}} \psi(g) &= \begin{cases} \#G & (g = 1_G), \\ 0 & (g \ne 1_G), \end{cases} \\
>      \frac{1}{\#G}\sum_{\psi \in \widehat{G}} \overline{\psi(h)}\,\psi(g) &= \begin{cases} 1 & (g = h), \\ 0 & (g \ne h). \end{cases}
>      \end{aligned}
>      $$
>
> 2. **法$q$のディリクレ指標の直交関係と合同類の検出**
>    正整数$q \in \mathbb{N}$に対し、和$\sum_{\chi \bmod q}$は法$q$の$\varphi(q)$個のディリクレ指標すべてにわたる和を表す。このとき次が成り立つ。
>    - **第1直交関係**：法$q$の任意のディリクレ指標$\chi, \psi$に対して
>
>      $$
>      \begin{aligned}
>      \sum_{n=1}^q \chi(n) &= \begin{cases} \varphi(q) & (\chi = \chi_0), \\ 0 & (\chi \ne \chi_0), \end{cases} \\
>      \frac{1}{\varphi(q)}\sum_{n=1}^q \chi(n)\overline{\psi(n)} &= \begin{cases} 1 & (\chi = \psi), \\ 0 & (\chi \ne \psi). \end{cases}
>      \end{aligned}
>      $$
>
>    - **第2直交関係（合同類の検出公式）**：**$\gcd(a, q) = 1$を満たす整数$a \in \mathbb{Z}$**と、**任意の整数$n \in \mathbb{Z}$**（$\gcd(n, q) > 1$の場合も含む）に対して
>
>      $$
>      \frac{1}{\varphi(q)}\sum_{\chi \bmod q} \overline{\chi(a)}\,\chi(n)
>      = \begin{cases} 1 & (n \equiv a \pmod q), \\ 0 & (n \not\equiv a \pmod q). \end{cases}
>      $$

**証明.** **(1)** まず第1直交関係を示す。$\psi = \psi_0$ならすべての$g \in G$で$\psi_0(g) = 1$ゆえ和は$\#G$である。$\psi \ne \psi_0$ならば$\psi(g_0) \ne 1$となる元$g_0 \in G$が存在する。写像$g \mapsto g_0 g$は$G$から$G$への全単射（逆写像は$x \mapsto g_0^{-1}x$）であるため、和の添字を$g_0 g$にずらしても総和は不変であり、

$$
\begin{aligned}
\sum_{g \in G}\psi(g)
&= \sum_{g \in G}\psi(g_0 g) \\
&= \psi(g_0)\sum_{g \in G}\psi(g)
\end{aligned}
$$

すなわち$\bigl(\psi(g_0) - 1\bigr)\sum_{g \in G}\psi(g) = 0$が成り立つ。$\psi(g_0) - 1 \ne 0$で割れば$\sum_{g \in G}\psi(g) = 0$を得る。後半の式は、<!--ref:dirichlet-characters#lem-32-1|補題 {n}.1-->[補題 32.1](#lem-32-1)<!--/ref--> (2)より$\psi := \psi_1\overline{\psi_2} \in \widehat{G}$であり、$\psi_1\overline{\psi_2} = \psi_0 \iff \psi_1 = \psi_2$であることから直ちに従う。

次に第2直交関係を示す。$g = 1_G$のときはすべての$\psi \in \widehat{G}$で$\psi(1_G) = 1$ゆえ、<!--ref:dirichlet-characters#prop-32-1|命題 {n}.1-->[命題 32.1](#prop-32-1)<!--/ref--> (2)から$\sum_{\psi \in \widehat{G}}\psi(1_G) = \#\widehat{G} = \#G$となる。$g \ne 1_G$のときは、<!--ref:dirichlet-characters#prop-32-1|命題 {n}.1-->[命題 32.1](#prop-32-1)<!--/ref--> (3)によって$\psi_*(g) \ne 1$を満たす指標$\psi_* \in \widehat{G}$が存在する。<!--ref:dirichlet-characters#lem-32-1|補題 {n}.1-->[補題 32.1](#lem-32-1)<!--/ref--> (2)より$\widehat{G}$は群をなすので、写像$\psi \mapsto \psi_*\psi$は$\widehat{G}$から$\widehat{G}$への全単射である。したがって

$$
\begin{aligned}
\sum_{\psi \in \widehat{G}}\psi(g)
&= \sum_{\psi \in \widehat{G}}(\psi_*\psi)(g) \\
&= \psi_*(g)\sum_{\psi \in \widehat{G}}\psi(g)
\end{aligned}
$$

となり、$\psi_*(g) - 1 \ne 0$で割って$\sum_{\psi \in \widehat{G}}\psi(g) = 0$を得る<!--mn:mn-32-5-->。後半の式は<!--ref:dirichlet-characters#lem-32-1|補題 {n}.1-->[補題 32.1](#lem-32-1)<!--/ref--> (2)の$\overline{\psi(h)} = \psi(h^{-1})$を用いて$\overline{\psi(h)}\psi(g) = \psi(h^{-1}g)$に書き換え、$h^{-1}g = 1_G \iff g = h$に前半を適用すれば従う。

::: margin mn-32-5 | シフトの対称性 | $\psi_*(g) - 1 \ne 0$で割って$\sum_{\psi \in \widehat{G}}\psi(g) = 0$を得る
第1直交関係では「$G$の元を$g_0$でずらす全単射」を、第2直交関係では「双対群$\widehat{G}$の指標を$\psi_*$でずらす全単射」を使いました。指標延長の命題が$\#\widehat{G} = \#G$と分離指標$\psi_*$の双方を供給してくれるため、構造定理なしで対称な証明が完成します。
:::

**(2)** 第1直交関係は、$\{1, \dots, q\}$のうち$\gcd(n, q) > 1$の項では$\chi(n) = 0$となって寄与せず、$\gcd(n, q) = 1$の項が$U_q$の各元をちょうど$1$回ずつ代表することから(1)を$G = U_q$に適用して得られる（$\#U_q = \varphi(q)$）。

合同類の検出公式を確かめよう。$\gcd(a, q) = 1$ゆえ$u := a + q\mathbb{Z} \in U_q$である。もし$\gcd(n, q) > 1$であれば、$n \equiv a \pmod q$はあり得ない（もし$n = a + kq$なら$\gcd(n, q) = \gcd(a, q) = 1$となり矛盾）。このとき定義 32.2 よりすべての$\chi \bmod q$で$\chi(n) = 0$であるため左辺も$0$となり、右辺と一致する。一方、$\gcd(n, q) = 1$のときは$v := n + q\mathbb{Z} \in U_q$であり、$v = u \iff n \equiv a \pmod q$であるから、$G = U_q$における(1)の第2直交関係を$\overline{\chi(a)}\chi(n) = \overline{\widetilde{\chi}(u)}\widetilde{\chi}(v)$に適用すれば所望の式を得る。$\blacksquare$

仮定$\gcd(a, q) = 1$を外すと、すべての指標$\chi \bmod q$で$\overline{\chi(a)} = 0$となり、合同類フィルターが常に$0$を返して働かなくなる点に注意しよう。実際、$\gcd(a, q) = d > 1$を満たす算術級数$a + kq$（$k \in \mathbb{Z}$）に属する整数はすべて$d$の倍数になるため、そこに素数があり得るのは$d$が素数かつ$d \equiv a \pmod q$のときの$d$だけである（たとえば$a = -4,\ q = 6$でも$d = 2 \equiv -4 \pmod 6$より素数$2$が含まれるが、高々この$1$個に限られる）。

ここで定理 32.1 (2)を用いて、法$q = 4$および$q = 3$における素数の偏り（**素数レース**）を観察してみよう。いずれの法でも$\varphi(q) = 2$であり、法$q$のディリクレ指標は主指標$\chi_0$と、$\chi(1) = 1,\ \chi(q - 1) = \chi(-1) = -1$（$\gcd(n, q) > 1$では$0$）をとる唯一の非主実指標$\chi$（法$4$では$\chi_4$、法$3$では$\chi_3$）の$2$個だけである。

定理 32.1 (2)の合同類検出公式に$a = q - 1$と$a = 1$を代入すると、任意の整数$n \in \mathbb{Z}$に対して

$$
\begin{aligned}
\mathbf{1}_{n \equiv q - 1 \pmod q} &= \frac{1}{2}\bigl(\chi_0(n) - \chi(n)\bigr), \\
\mathbf{1}_{n \equiv 1 \pmod q} &= \frac{1}{2}\bigl(\chi_0(n) + \chi(n)\bigr)
\end{aligned}
$$

が成り立つ。これを実数$x \ge 2$以下の素数$p \le x$にわたって足し上げ、両者の計数関数を

$$
\begin{aligned}
P_-(x) &:= \pi(x; q, q - 1), \\
P_+(x) &:= \pi(x; q, 1)
\end{aligned}
$$

とおくと、両者の符号付き差$\Delta(x) := P_-(x) - P_+(x)$は指標$\chi$の素数和で次のように表される：

$$
\begin{aligned}
\Delta(x)
&= P_-(x) - P_+(x) \\
&= \sum_{p \le x} \frac{\chi_0(p) - \chi(p)}{2} - \sum_{p \le x} \frac{\chi_0(p) + \chi(p)}{2} \\
&= -\sum_{p \le x} \chi(p).
\end{aligned}
$$

法を割る素数はどちらにも数えない<!--mn:mn-32-6-->。

::: margin mn-32-6 | 例外素数と符号規約 | 法を割る素数はどちらにも数えない
法$q \in \{4, 3\}$で$p \mid q$となる素数（$q = 4$では$p = 2$、$q = 3$では$p = 3$）では$\chi_0(p) = \chi(p) = 0$となるため、その素数は$P_-(x)$にも$P_+(x)$にも数えられません。そのため実数$x \ge 2$では全素数計数関数と$\pi(x) = P_-(x) + P_+(x) + \mathbf{1}_{x \ge p_0}$（$p_0$は$q$の唯一の素因数）の関係が成り立ちます（$q = 3,\ 2 \le x < 3$のときのみ$\pi(x) = 1 = P_-(x) + P_+(x)$）。また$p \equiv q - 1 \pmod q$のとき$\chi(p) = -1$なので、$P_-(x)$が増えるたびに$\Delta(x)$は$+1$増えます。
:::

実数値を計算すると、法$q = 4$の$x = 1000$では全素数$\pi(1000) = 168$個から$p = 2$を除いた$167$個が$P_-(1000) = \pi(1000; 4, 3) = 87$および$P_+(1000) = \pi(1000; 4, 1) = 80$に分かれ、$\Delta(1000) = +7$と$4k + 3$型が先行している。しかし素数$x = 26861 \equiv 1 \pmod 4$に到達すると、$P_-(26861) = 1472,\ P_+(26861) = 1473$となって**初めて$\Delta(26861) = -1 < 0$へと逆転する**。整数$x$を$1$ずつ進めると、次の合成数$x = 26862$でも$\Delta(26862) = -1$と負のまま保たれるが、その直後の双子素数$x = 26863 \equiv 3 \pmod 4$で$P_-(26863) = 1473,\ P_+(26863) = 1473$となり$\Delta(26863) = 0$に戻る。

一方、法$q = 3$では$2 \le x \le 100000$の範囲で$\Delta(x) < 0$となる$x$は現れない。ただし有限範囲の数値計算は直観の助けにとどまり、そこから無限先の符号まで結論することはできない。

<a id="fig-32-01"></a>
::: figure fig-32-01 対話型図解 32.1：法$4$・法$3$の素数レース（未実装）
1. 法$q \in \{4, 3\}$（既定$q = 4$）と整数$x \in [2, 100000]$（既定$x = 1000$）を選び、エラトステネスの篩で算出した真の計数$P_-(x) = \pi(x; q, q - 1)$、$P_+(x) = \pi(x; q, 1)$および符号付き差$\Delta(x) = P_-(x) - P_+(x) = -\sum_{p \le x}\chi(p)$を上段左右の階段グラフで観察しよう（例外素数$p \mid q$は双方から除外して$\pi(x)$と照合する）。
2. 表示範囲は手元（$x \pm 200$程度、端では調整）と全域（$[2, 100000]$を$400$区間に分けて各区間の先頭・最小・最大・末尾を時系列順に保存）を切り替え、$q = 4$の最初の逆転印（$x = 26861$）へ移動するボタンや$1$刻み・前後素数移動ボタンで$x = 26861, 26862, 26863$の動きや付近の素数表を確認できる（未実装。数値観察は無限先の挙動の証明を代替しない）。
:::

---

<a id="sec-32-3"></a>
## §32.3 ディリクレ指標の導手と周期

::: prereq
### ベズーの等式と算術の基本定理 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-1-1|定理 {n}.1-->[定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
互いに素な2整数に対するベズーの等式と素因数分解の一意性。

### 環の準同型定理 | <!--ref:finite-fields#prop-26-1|第{n}章 §{n}.2 命題 {n}.1-->[第26章 §26.2 命題 26.1](./ch26-polynomial-rings-and-finite-fields.md#prop-26-1)<!--/ref-->
環準同型$\varphi\colon R \to S$の核$\ker\varphi$と像$\operatorname{Im}\varphi$に対する同型定理$R/\ker\varphi \cong \operatorname{Im}\varphi$。

### ディリクレ指標の定義と総数 | <!--ref:dirichlet-characters#def-32-2|§{n}.2 定義 {n}.2-->[§32.2 定義 32.2](#def-32-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-32-1|定理 {n}.1-->[定理 32.1](#thm-32-1)<!--/ref-->
単元群指標の$0$拡張としてのディリクレ指標$\chi \bmod q$、周期性、完全乗法性、および総数$\varphi(q)$。
:::

法$q = 12$のディリクレ指標をいくつか並べてみると、見かけ上の法と「本当の法」に食い違いがあることに気づく。法$3$の非主指標$\chi_3$（$n \equiv 1, 2, 0 \pmod 3$でそれぞれ$1, -1, 0$）から出発して、法$12$の関数

$$
\chi(n) := \begin{cases} \chi_3(n) & (\gcd(n, 12) = 1), \\ 0 & (\gcd(n, 12) > 1) \end{cases}
$$

を作ってみよう。この$\chi$は周期$12$、完全乗法性、$\gcd(n, 12) > 1 \implies \chi(n) = 0$をすべて満たすので、立派な法$12$のディリクレ指標である。

しかし$n = 1, 2, \dots, 12$に対する$\chi(n)$の値を順に書き出すと、

$$
(+1,\; 0,\; 0,\; 0,\; -1,\; 0,\; +1,\; 0,\; 0,\; 0,\; -1,\; 0)
$$

となる。この列を注意深く見ると、$2$つの異なる周期の尺度が浮かび上がる。単元群$U_{12} = \{\overline{1}, \overline{5}, \overline{7}, \overline{11}\}$の上だけを見れば、値は$n \bmod 3$だけで完全に決まっている（法$3$から誘導された指標であり、**導手は$f = 3$**）。

一方、整数全体上の関数$\chi\colon \mathbb{Z} \to \mathbb{C}$として見ると、$\chi(1) = +1$であるのに$\chi(4) = \chi(1 + 3) = 0$となるため、$3$は$\chi$の周期ではない。この数列としての**最小正周期は$h = 6$**である。なぜこの差が生じるのかを一般の法$q$で突き止めよう。その準備として、中国剰余定理と単元群の射影の性質を証明する。

<a id="lem-32-2"></a>
> **補題 32.2（中国剰余定理と単元群の還元写像$U_q \to U_d$の全射性）**
> 1. **中国剰余定理と単元群の直積分解**
>    互いに素な正整数$q_1, q_2 \in \mathbb{N}$（$\gcd(q_1, q_2) = 1$）に対して、写像$\Phi\colon \mathbb{Z}/(q_1 q_2)\mathbb{Z} \to (\mathbb{Z}/q_1\mathbb{Z}) \times (\mathbb{Z}/q_2\mathbb{Z})$（$\Phi(n + q_1 q_2\mathbb{Z}) := (n + q_1\mathbb{Z},\ n + q_2\mathbb{Z})$）は環同型であり、単元群の群同型$U_{q_1 q_2} \xrightarrow{\sim} U_{q_1} \times U_{q_2}$を誘導する。とくに$q = \prod_{i=1}^r p_i^{e_i}$（$p_i$は相異なる素数、$e_i \ge 1$、$q = 1$のときは$r = 0$）とおけば、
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
>    任意の$q \in \mathbb{N}$と正の約数$d \mid q$に対して、自然な還元写像
>
>    $$
>    \begin{aligned}
>    \pi_{q, d}\colon U_q &\to U_d, \\
>    \pi_{q, d}(n + q\mathbb{Z}) &:= n + d\mathbb{Z}
>    \end{aligned}
>    $$
>
>    は良定義な**全射**群準同型である。

**証明.** **(1)** 環準同型$\widetilde{\Phi}\colon \mathbb{Z} \to (\mathbb{Z}/q_1\mathbb{Z}) \times (\mathbb{Z}/q_2\mathbb{Z})$を$\widetilde{\Phi}(n) := (n + q_1\mathbb{Z},\ n + q_2\mathbb{Z})$で定める。$\ker\widetilde{\Phi} = \{n \in \mathbb{Z} : q_1 \mid n \text{ かつ } q_2 \mid n\}$である。$q_1 u + q_2 v = 1$なる整数$u, v$（ベズーの等式）をとれば、$q_1 \mid n$かつ$q_2 \mid n$のとき$n = (q_1 u + q_2 v)n = q_1 q_2\bigl(u(n/q_2) + v(n/q_1)\bigr)$より$q_1 q_2 \mid n$となるから、$\ker\widetilde{\Phi} = q_1 q_2\mathbb{Z}$である。

<!--ref:finite-fields#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-polynomial-rings-and-finite-fields.md#prop-26-1)<!--/ref--> (1)（環の準同型定理）より$\Phi\colon \mathbb{Z}/(q_1 q_2)\mathbb{Z} \to \operatorname{Im}\Phi$は単射環準同型を与える。さらに任意の$a_1, a_2 \in \mathbb{Z}$に対し$n := a_2 q_1 u + a_1 q_2 v$とおけば、$n \equiv a_1(1 - q_1 u) \equiv a_1 \pmod{q_1}$かつ$n \equiv a_2(1 - q_2 v) \equiv a_2 \pmod{q_2}$を満たすため$\Phi$は全射であり、環同型が得られる。

この環同型のもとで、元$n + q_1 q_2\mathbb{Z}$が単元であることと、組$(n + q_1\mathbb{Z}, n + q_2\mathbb{Z})$が直積環の単元であること（すなわち各成分に逆元が存在して$n + q_1\mathbb{Z} \in U_{q_1}$かつ$n + q_2\mathbb{Z} \in U_{q_2}$であること）は同値であるため、制限により群同型$U_{q_1 q_2} \xrightarrow{\sim} U_{q_1} \times U_{q_2}$を得る（数論的にも$\gcd(n, q_1 q_2) = 1 \iff \gcd(n, q_1) = \gcd(n, q_2) = 1$である）。

帰納法より$U_q \cong \prod_{i=1}^r U_{p_i^{e_i}}$および$\varphi(q) = \prod_{i=1}^r \varphi(p_i^{e_i})$が従う。素数冪$p^e\ (e \ge 1)$では、$1 \le a \le p^e$の中で$p$と互いに素でない数は$p$の倍数$p, 2p, \dots, p^{e-1}p$のちょうど$p^{e-1}$個であるから、$\varphi(p^e) = p^e - p^{e-1} = p^e(1 - 1/p)$となる。全成分を掛け合わせれば$\varphi(q) = q\prod_{p \mid q}(1 - 1/p)$を得る（$q = 1$では両辺$1$）。

**(2)** まず$\gcd(n, q) = 1$かつ$d \mid q$ならば$\gcd(n, d) = 1$であり、$n \equiv n' \pmod q \implies n \equiv n' \pmod d$であるから、$\pi_{q, d}$は代表元に依らず定まる群準同型である。

ここで注意すべき点がある。$U_d$の元$a + d\mathbb{Z}$を任意にとったとき、その代表元$a$自身は$\gcd(a, q) = 1$を満たすとは限らない<!--mn:mn-32-7-->（たとえば$q = 12, d = 3$のとき$2 + 3\mathbb{Z} \in U_3$だが$\gcd(2, 12) = 2 > 1$である）。したがって代表元$a$をそのまま$U_q$へ持ち上げるのではなく、$a \pmod d$を保ったまま$q$と互いに素な新しい代表元$n$を作り直す必要がある。

::: margin mn-32-7 | 全射性の落とし穴 | $\gcd(a, q) = 1$を満たすとは限らない
$U_3$の元$\overline{2}$に対し、整数$2$は法$12$と互いに素ではありませんが、同じ類に属する$5 \equiv 2 \pmod 3$を選べば$\gcd(5, 12) = 1$となって$\pi_{12, 3}(\overline{5}) = \overline{2}$が実現します。一般の$d \mid q$でこのような持ち上げ$n$が必ず見つかることを、(1)の中国剰余定理で保証します。
:::

$q = 1$なら$d = 1$で$\pi_{1, 1}$は恒等写像ゆえ全射である。$q \ge 2$とし、$q = \prod_{i=1}^r p_i^{e_i}$とおくと$d \mid q$は$d = \prod_{i=1}^r p_i^{c_i}$（$0 \le c_i \le e_i$）と書ける。任意の$a + d\mathbb{Z} \in U_d$（$\gcd(a, d) = 1$）に対して、各$i \in \{1, \dots, r\}$ごとに目標値$b_i \in \mathbb{Z}$を

$$
b_i := \begin{cases} a & (c_i \ge 1), \\ 1 & (c_i = 0) \end{cases}
$$

と定める。(1)の中国剰余定理を各成分$p_i^{e_i}$に適用すると、すべての$i = 1, \dots, r$で$n \equiv b_i \pmod{p_i^{e_i}}$を満たす整数$n \in \mathbb{Z}$が存在する。すると$c_i \ge 1$の素数では$p_i \mid d$かつ$\gcd(a, d) = 1$より$p_i \nmid a = b_i$、$c_i = 0$の素数では$p_i \nmid 1 = b_i$であるため、すべての$i$で$p_i \nmid n$、すなわち$\gcd(n, q) = 1$が成り立つ。さらに$c_i \ge 1$では$c_i \le e_i$ゆえ$n \equiv a \pmod{p_i^{c_i}}$、$c_i = 0$では法$1$で自動的に$n \equiv a \pmod{1}$が成り立つため、再び(1)の同型から$n \equiv a \pmod d$となる。よって$n + q\mathbb{Z} \in U_q$かつ$\pi_{q, d}(n + q\mathbb{Z}) = a + d\mathbb{Z}$となり、$\pi_{q, d}$は全射である。$\blacksquare$

この全射性$\pi_{q, d}\colon U_q \to U_d$を土台にして、誘導指標・導手・原始指標・根基を定義しよう。

<a id="def-32-3"></a>
> **定義 32.3（誘導指標・導手・原始指標と根基）**
> 1. **誘導指標**
>    正整数$q \in \mathbb{N}$、正の約数$d \mid q$、および法$d$のディリクレ指標$\psi \bmod d$（単元群版を$\widetilde{\psi} \in \widehat{U_d}$とする）に対して、合成準同型$\widetilde{\chi} := \widetilde{\psi} \circ \pi_{q, d} \in \widehat{U_q}$に対応する法$q$のディリクレ指標$\chi \bmod q$を、$\psi$から**誘導された**（induced）法$q$の指標という。整数全体上では$\chi(n) = \chi_{0, q}(n)\psi(n)$と表される。
> 2. **導手と原始指標**
>    法$q$のディリクレ指標$\chi \bmod q$を誘導するすべての法$d \mid q$を割り切るような正の約数$f \mid q$（それ自身も$\chi$を誘導する法となる）が存在してただ$1$つに定まるとき（存在と一意性は直後の<!--ref:dirichlet-characters#thm-32-2|定理 {n}.2-->[定理 32.2](#thm-32-2)<!--/ref-->で証明する）、この$f$を$\chi$の**導手**（conductor）という。とくに導手$f$が元の法$q$に一致するとき（$f = q$）、$\chi$は法$q$の**原始指標**（primitive character）であるといい、$f < q$のとき**非原始指標**（imprimitive character）という。
> 3. **根基**
>    正整数$q \in \mathbb{N}$の相異なる素因数の積を$q$の**根基**（radical）といい、$\operatorname{rad}(q) := \prod_{p \mid q} p$と定める（ただし$q = 1$では空積の規約により$\operatorname{rad}(1) := 1$とする）。

では、異なる素数冪ごとの最小指数を突き合わせて導手$f$の一意存在を証明し、さらに整数上の関数$\chi\colon \mathbb{Z} \to \mathbb{C}$としての最小正周期$h = \operatorname{lcm}(f, \operatorname{rad}(q))$を完全に決定しよう。

<a id="thm-32-2"></a>
> **定理 32.2（導手の一意性と整数列としての最小正周期）**
> 正整数$q \in \mathbb{N}$と法$q$の任意のディリクレ指標$\chi \bmod q$（単元群版を$\widetilde{\chi} \in \widehat{U_q}$とする）に対し、次が成り立つ。
>
> 1. **導手と原始指標の一意存在**
>    素因数分解を$q = \prod_{i=1}^r p_i^{e_i}$（$q = 1$では$r = 0$）とし、<!--ref:dirichlet-characters#lem-32-2|補題 {n}.2-->[補題 32.2](#lem-32-2)<!--/ref--> (1)の同型$U_q \xrightarrow{\sim} \prod_{i=1}^r U_{p_i^{e_i}}$のもとで$\widetilde{\chi}$の各$i$成分への制限（他成分をすべて$\overline{1}$にした元への値）を$\widetilde{\chi}_i \in \widehat{U_{p_i^{e_i}}}$とおく。各$i \in \{1, \dots, r\}$に対し、還元写像$\pi_{p_i^{e_i}, p_i^c}\colon U_{p_i^{e_i}} \to U_{p_i^c}$の核$\ker(\pi_{p_i^{e_i}, p_i^c})$が$\ker(\widetilde{\chi}_i)$に含まれる最小の非負整数を$f_i \in \{0, 1, \dots, e_i\}$とおき、
>
>    $$
>    f := \prod_{i=1}^r p_i^{f_i} \qquad (q = 1\text{ のときは } f := 1)
>    $$
>
>    と定める。このとき、正の約数$d \mid q$に対して「$\chi$が法$d$のある指標から誘導される」ことと「$f \mid d$」は同値である（よって$f$が$\chi$の導手として一意に定まる）。さらに$\chi$を誘導する法$f$の指標$\chi^* \bmod f$は**ただ$1$つ**存在し、$\chi^*$は法$f$の原始指標であって、すべての整数$n \in \mathbb{Z}$で
>
>    $$
>    \chi(n) = \chi_{0, q}(n)\,\chi^*(n) = \begin{cases} \chi^*(n) & (\gcd(n, q) = 1), \\ 0 & (\gcd(n, q) > 1) \end{cases}
>    $$
>
>    が成り立つ（とくに法$q$の主指標$\chi_{0, q}$の導手はすべての$q \in \mathbb{N}$で$f = 1$である）。
> 2. **整数列$\chi\colon \mathbb{Z} \to \mathbb{C}$の最小正周期**
>    すべての$n \in \mathbb{Z}$に対し$\chi(n + h) = \chi(n)$を満たす最小の正整数$h \in \mathbb{N}$は、
>
>    $$
>    h = \operatorname{lcm}\bigl(f, \operatorname{rad}(q)\bigr)
>    $$
>
>    に等しい。

**証明.** **(1)** まず正の約数$d \mid q$に対して、$\chi$が法$d$のある指標$\psi$から誘導されるための条件を群準同型で言い換える。もし$\widetilde{\chi} = \widetilde{\psi} \circ \pi_{q, d}$ならば$\ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})$である。逆に$\ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})$と仮定しよう。<!--ref:dirichlet-characters#lem-32-2|補題 {n}.2-->[補題 32.2](#lem-32-2)<!--/ref--> (2)より$\pi_{q, d}\colon U_q \to U_d$は**全射**であるため、任意の$v \in U_d$に対して$\pi_{q, d}(u) = v$なる$u \in U_q$がとれる。もし別の$u' \in U_q$も$\pi_{q, d}(u') = v$を満たせば$u' u^{-1} \in \ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})$ゆえ$\widetilde{\chi}(u') = \widetilde{\chi}(u)$となる。したがって$\widetilde{\psi}(v) := \widetilde{\chi}(u)$は代表$u$に依らずただ$1$通りに定まり、$\widetilde{\psi} \in \widehat{U_d}$かつ$\widetilde{\chi} = \widetilde{\psi} \circ \pi_{q, d}$となる。すなわち、

$$
\chi\text{が法}d\text{の指標から誘導される} \iff \ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})
$$

であり、しかも誘導元の$\psi \bmod d$は一意である。

$q = 1$では$d = 1,\ f = 1$で自明に成り立つ。以下$q \ge 2$とし、$d = \prod_{i=1}^r p_i^{c_i}\ (0 \le c_i \le e_i)$と書く。同型$U_q \cong \prod_{i=1}^r U_{p_i^{e_i}}$のもとで$\widetilde{\chi}(u_1, \dots, u_r) = \prod_{i=1}^r \widetilde{\chi}_i(u_i)$であり、また射影の核は$\ker(\pi_{q, d}) \cong \prod_{i=1}^r \ker(\pi_{p_i^{e_i}, p_i^{c_i}})$と分解する。各成分$i$に他成分が$1$の元を代入すれば、

$$
\ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})
\iff \forall i \in \{1, \dots, r\},\ \ker(\pi_{p_i^{e_i}, p_i^{c_i}}) \subseteq \ker(\widetilde{\chi}_i)
$$

が得られる。ここで各$i$に対し、$0 \le c \le c' \le e_i$ならば$n \equiv 1 \pmod{p_i^{c'}} \implies n \equiv 1 \pmod{p_i^c}$より$\ker(\pi_{p_i^{e_i}, p_i^{c'}}) \subseteq \ker(\pi_{p_i^{e_i}, p_i^c})$と単調に小さくなり、$c = e_i$では核が$\{\overline{1}\} \subseteq \ker(\widetilde{\chi}_i)$となる。したがって$\ker(\pi_{p_i^{e_i}, p_i^{c_i}}) \subseteq \ker(\widetilde{\chi}_i)$は最小値$f_i$を用いて$f_i \le c_i$と同値である。全成分をまとめれば$f_i \le c_i\ (\forall i) \iff f \mid d$となり、導手$f$の存在と一意性が示された。

この$d = f$に対して一意に定まる誘導元を$\chi^* \bmod f$とおく。$\chi^*$が法$f$で原始的であることを確かめよう。もし$\chi^*$が約数$d' \mid f$の指標$\psi'$から誘導された（$\widetilde{\chi^*} = \widetilde{\psi'} \circ \pi_{f, d'}$）とすると、$\pi_{q, d'} = \pi_{f, d'} \circ \pi_{q, f}$より$\widetilde{\chi} = \widetilde{\chi^*} \circ \pi_{q, f} = \widetilde{\psi'} \circ \pi_{q, d'}$となるから$\chi$自身も$d'$から誘導され、上の同値性より$f \mid d'$すなわち$d' = f$となる。よって$\chi^*$の導手は$f$であり、原始指標である。最後に主指標$\chi_{0, q}$では$\ker(\widetilde{\chi}_{0, q}) = U_q$ゆえ全$i$で$c_i = 0$が許されて$f = 1$となる<!--mn:mn-32-8-->。

::: margin mn-32-8 | 非単元が$0$に戻る挙動 | 全$i$で$c_i = 0$が許されて$f = 1$となる
$\chi(n) = \chi_{0, q}(n)\chi^*(n)$では、$\gcd(n, f) = 1$であっても「$p \mid q$かつ$p \nmid f$」なる素数$p$で割り切れる整数$n$に対しては、$\chi^*(n) \ne 0$であるのに対し$\chi_{0, q}(n) = 0$が掛かって$\chi(n) = 0$に戻されます。次の(2)で調べる最小正周期に$\operatorname{rad}(q)$が現れる理由も、まさにこの「$0$に落とされる場所」にあります。
:::

**(2)** まず$h_0 := \operatorname{lcm}\bigl(f, \operatorname{rad}(q)\bigr)$が$\chi$の正周期であることを示す。$h_0 \in \mathbb{N}$であり、$\operatorname{rad}(q) \mid h_0$ゆえ$q$のすべての素因子$p$が$h_0$を割り切る。したがって任意の$n \in \mathbb{Z}$で$\gcd(n + h_0, q) = 1 \iff \gcd(n, q) = 1$が成り立つ。$\gcd(n, q) > 1$のときは$\chi(n + h_0) = 0 = \chi(n)$である。一方$\gcd(n, q) = 1$のときは$\gcd(n + h_0, q) = 1$かつ$f \mid h_0$ゆえ、$\chi^*(n + h_0) = \chi^*(n)$から$\chi(n + h_0) = \chi^*(n + h_0) = \chi^*(n) = \chi(n)$が成り立つ。よって$h_0$は$\chi$の正周期である。

次に整数全体上の関数$\chi\colon \mathbb{Z} \to \mathbb{C}$の最小正周期を$h \in \mathbb{N}$とおく。最小正周期の標準的性質により、$\chi$の任意の正周期$T$は$h \mid T$を満たす（$T = q_0 h + r,\ 0 \le r < h$とおけば$r$も周期となり$h$の最小性から$r = 0$）。とくに$q$と$h_0$は$\chi$の周期ゆえ、$h \mid q$かつ$h \mid h_0$である。

ここで$\operatorname{rad}(q) \mid h$を示そう。もし$p \mid q$かつ$p \nmid h$を満たす素数$p$が存在したと仮定する。すると$\gcd(h, p) = 1$であるからベズーの等式より$kh + py = -1$、すなわち$1 + kh \equiv 0 \pmod p$を満たす整数$k, y \in \mathbb{Z}$が存在する。すると$p \mid \gcd(1 + kh, q)$より$\chi(1 + kh) = 0$となる一方、$h$が$\chi$の周期であることから$\chi(1 + kh) = \chi(1) = 1$となり矛盾する。したがって$q$のすべての素因子$p$について$p \mid h$、すなわち$\operatorname{rad}(q) \mid h$が成り立つ。

続いて$f \mid h$を示す。いま示した$\operatorname{rad}(q) \mid h$と$h \mid q$を合わせると、$q$と$h$の素因子集合が完全に一致し、任意の整数$n \in \mathbb{Z}$に対して$\gcd(n, q) = 1 \iff \gcd(n, h) = 1$となる。ここで任意の元$n + q\mathbb{Z} \in \ker(\pi_{q, h})$をとると、$n \equiv 1 \pmod h$ゆえ$n = 1 + mh$（$m \in \mathbb{Z}$）と書ける。$h$は$\chi$の周期であるから$\widetilde{\chi}(n + q\mathbb{Z}) = \chi(1 + mh) = \chi(1) = 1$、すなわち$\ker(\pi_{q, h}) \subseteq \ker(\widetilde{\chi})$が成り立つ。よって(1)より$f \mid h$である。

以上より$f \mid h$かつ$\operatorname{rad}(q) \mid h$であるから、最小公倍数の定義より$h_0 = \operatorname{lcm}(f, \operatorname{rad}(q)) \mid h$となる。すでに$h \mid h_0$を示していたので、正整数同士の相互整除から$h = \operatorname{lcm}\bigl(f, \operatorname{rad}(q)\bigr)$が確定する。$\blacksquare$

冒頭の$q = 12$に戻って定理 32.2 を検算しよう。$q = 12 = 2^2 \cdot 3$では$\operatorname{rad}(12) = 2 \cdot 3 = 6$である。$\varphi(12) = 4$個の指標は、$U_{12} \cong U_4 \times U_3$の各成分の組み合わせで分類され、主指標（$f = 1$）では$h = \operatorname{lcm}(1, 6) = 6$、$\chi_3$の誘導（$f = 3$）でも$h = \operatorname{lcm}(3, 6) = 6$、$\chi_4$の誘導（$f = 4$）と積$\chi_4\chi_3$（$f = 12$、原始的）では$h = \operatorname{lcm}(f, 6) = 12$となる。

---

<a id="sec-32-4"></a>
## §32.4 オイラー積と対数微分

::: prereq
### メビウスの恒等式と$\log = \mathbf{1} * \Lambda$ | <!--ref:arithmetic-abel#prop-1-1|第{n}章 §{n}.2 命題 {n}.1-->[第1章 §1.2 命題 1.1](./ch01-arithmetic-and-abel-summation.md#prop-1-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-1-2|定理 {n}.2-->[定理 1.2](./ch01-arithmetic-and-abel-summation.md#thm-1-2)<!--/ref-->
ディリクレ畳み込みの結合律、$\mu * \mathbf{1} = \delta_1$、および$\log = \mathbf{1} * \Lambda$。

### ディリクレ級数の積公式・オイラー積 | <!--ref:zeta-euler#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](./ch03-zeta-and-euler-product.md#thm-3-2)<!--/ref-->・<!--ref:zeta-euler#prop-3-1|§{n}.3 命題 {n}.1-->[§3.3 命題 3.1](./ch03-zeta-and-euler-product.md#prop-3-1)<!--/ref-->
絶対収束するディリクレ級数の積と畳み込みの関係、および実数軸での完全乗法的関数のオイラー積。

### 複素$\zeta(s)$の正則性・オイラー積・無零点性と主値対数 | <!--ref:complex-powers#thm-5-4|第{n}章 §{n}.4 定理 {n}.4-->[第5章 §5.4 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->・<!--ref:infinite-products#thm-10-1|第{n}章 §{n}.1 定理 {n}.1-->[第10章 §10.1 定理 10.1](./ch10-infinite-products-and-sine.md#thm-10-1)<!--/ref-->
主値対数$\operatorname{Log}(1 + w)$のべき級数展開、$\operatorname{Re}(s) > 1$におけるディリクレ級数の正則性・項別微分・オイラー積、および正則関数無限積の対数微分。

### 指標の直交性と導手・原始指標 | <!--ref:dirichlet-characters#thm-32-1|§{n}.2 定理 {n}.1-->[§32.2 定理 32.1](#thm-32-1)<!--/ref-->・<!--ref:dirichlet-characters#thm-32-2|§{n}.3 定理 {n}.2-->[§32.3 定理 32.2](#thm-32-2)<!--/ref-->
合同類検出公式と、$\chi(n) = \chi_{0, q}(n)\chi^*(n)$なる導手$f$の原始指標$\chi^*$の一意存在。
:::

第I部（<!--ch:zeta-euler..zeta-wall-->[第3章](./ch03-zeta-and-euler-product.md)〜[第4章](./ch04-log-derivative-and-real-wall.md)<!--/ch-->）で$\zeta(s)$と素数を結びつけた$2$つの武器は、オイラー積と対数微分$-\zeta'(s)/\zeta(s)$であった。ではディリクレ指標$\chi \bmod q$を係数に載せた級数でも同じ仕組みは動くのだろうか。

法$4$の非主実指標$\chi_4$で実験してみよう。$\operatorname{Re}(s) > 1$で級数

$$
L(s, \chi_4) := \sum_{n=1}^\infty \frac{\chi_4(n)}{n^s} = 1 - \frac{1}{3^s} + \frac{1}{5^s} - \frac{1}{7^s} + \frac{1}{9^s} - \cdots
$$

を考える。素数ごとの因子$(1 - \chi_4(p)p^{-s})^{-1}$を最初のいくつかつくると、$p = 2$では$\chi_4(2) = 0$ゆえ因子が$1$、$p = 3$では$(1 + 3^{-s})^{-1} = 1 - 3^{-s} + 3^{-2s} - \cdots$、$p = 5$では$(1 - 5^{-s})^{-1} = 1 + 5^{-s} + 5^{-2s} + \cdots$となる。これを掛け合わせると$\chi_4$の完全乗法性$\chi_4(3^a 5^b) = (-1)^a (+1)^b$によって、すべての奇数が正しい符号を伴って$1$回ずつ現れる。

一般の法$q$とディリクレ指標$\chi \bmod q$に対して、ディリクレ$L$関数を定義し、半平面$\operatorname{Re}(s) > 1$における解析的・乗法的性質を一気に固めよう。

<a id="def-32-4"></a>
> **定義 32.4（ディリクレ$L$関数）**
> 正整数$q \in \mathbb{N}$および法$q$のディリクレ指標$\chi \bmod q$に対し、$\operatorname{Re}(s) > 1$において収束するディリクレ級数
>
> $$
> L(s, \chi) := \sum_{n=1}^\infty \frac{\chi(n)}{n^s}
> $$
>
> が定める関数を、指標$\chi$に付随する**ディリクレ$L$関数**（Dirichlet $L$-function）という（$q = 1$の唯一の指標に対しては$L(s, \chi) = \zeta(s)$に一致する）。

<a id="prop-32-2"></a>
> **命題 32.2（$\operatorname{Re}(s) > 1$における$L(s, \chi)$の正則性・オイラー積・有限因子と対数微分）**
> 正整数$q \in \mathbb{N}$と法$q$の任意のディリクレ指標$\chi \bmod q$に対し、開半平面$\operatorname{Re}(s) > 1$上で次が成り立つ。
>
> 1. **正則性・オイラー積・逆数級数と無零点性**
>    級数$\sum_{n=1}^\infty \chi(n)n^{-s}$は$\operatorname{Re}(s) > 1$上で絶対かつ広義一様収束して正則関数$L(s, \chi)$を定め、任意の$k \in \mathbb{N}$に対し項別微分$L^{(k)}(s, \chi) = (-1)^k \sum_{n=1}^\infty \chi(n)(\log n)^k n^{-s}$が成り立つ。さらに絶対収束するオイラー積と逆数級数
>
>    $$
>    \begin{aligned}
>    L(s, \chi) &= \prod_{p \in \mathcal{P}} \frac{1}{1 - \chi(p)p^{-s}} = \prod_{\substack{p \in \mathcal{P} \\ p \nmid q}} \frac{1}{1 - \chi(p)p^{-s}}, \\
>    \frac{1}{L(s, \chi)} &= \sum_{n=1}^\infty \frac{\mu(n)\chi(n)}{n^s}
>    \end{aligned}
>    $$
>
>    が成り立ち、とくに$\operatorname{Re}(s) > 1$上で$L(s, \chi) \ne 0$である。
> 2. **誘導指標と原始指標の有限因子関係**
>    <!--ref:dirichlet-characters#thm-32-2|定理 {n}.2-->[定理 32.2](#thm-32-2)<!--/ref--> (1)による$\chi$の導手を$f \mid q$、対応する原始指標を$\chi^* \bmod f$とすると、
>
>    $$
>    L(s, \chi) = L(s, \chi^*) \prod_{\substack{p \in \mathcal{P} \\ p \mid q,\ p \nmid f}} \bigl(1 - \chi^*(p)p^{-s}\bigr)
>    $$
>
>    が成り立つ。とくに法$q$の主指標$\chi_0$（導手$f = 1$）に対しては
>
>    $$
>    L(s, \chi_0) = \zeta(s) \prod_{p \mid q} \bigl(1 - p^{-s}\bigr)
>    $$
>
>    である。
> 3. **対数微分・正則対数表示と合同類への分解**
>    開半平面$\operatorname{Re}(s) > 1$において、級数
>
>    $$
>    \begin{aligned}
>    -\frac{L'(s, \chi)}{L(s, \chi)} &= \sum_{n=1}^\infty \frac{\chi(n)\Lambda(n)}{n^s}, \\
>    \log L(s, \chi) &:= \sum_{p \in \mathcal{P}} \sum_{k=1}^\infty \frac{\chi(p)^k}{k\,p^{ks}} = \sum_{n=2}^\infty \frac{\chi(n)\Lambda(n)}{(\log n)\,n^s}
>    \end{aligned}
>    $$
>
>    はいずれも絶対かつ広義一様収束し、$\exp\bigl(\log L(s, \chi)\bigr) = L(s, \chi)$および$\frac{d}{ds}\log L(s, \chi) = \frac{L'(s, \chi)}{L(s, \chi)}$を満たす。さらに$\gcd(a, q) = 1$を満たす任意の整数$a \in \mathbb{Z}$に対して
>
>    $$
>    \sum_{\substack{n=1 \\ n \equiv a \pmod q}}^\infty \frac{\Lambda(n)}{n^s}
>    = -\frac{1}{\varphi(q)}\sum_{\chi \bmod q} \overline{\chi(a)}\,\frac{L'(s, \chi)}{L(s, \chi)}
>    $$
>
>    が成り立つ。

**証明.** **(1)** すべての$n \in \mathbb{N}$で$\lvert\chi(n)\rvert \le 1$ゆえ、任意の$\sigma_1 > 1$で$\sum_{n=1}^\infty \lvert\chi(n)\rvert n^{-\sigma_1} \le \zeta(\sigma_1) < \infty$である。よって<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (1)により、$L(s, \chi)$は$\operatorname{Re}(s) > 1$で絶対・広義一様収束して正則であり、項別微分の公式も従う。

次にオイラー積を証明する。$\sigma := \operatorname{Re}(s) > 1$を固定し、<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (2)の証明と同様に、実数$P \ge 2$以下の素因数しか持たない自然数集合$\mathcal{N}_P$（$1 \in \mathcal{N}_P$）および各素因数の指数が$K \in \mathbb{N}$以下の有限部分集合$\mathcal{N}_{P, K}$をとる。$P$以下の素数を$p_1 < \dots < p_m$と並べると、$\chi$の完全乗法性と$\chi(1) = 1$、算術の基本定理（<!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->）から

$$
\prod_{j=1}^m \left(\sum_{k=0}^K \frac{\chi(p_j)^k}{p_j^{ks}}\right) = \sum_{n \in \mathcal{N}_{P, K}} \frac{\chi(n)}{n^s}
$$

が成り立つ。$\lvert\chi(p_j)p_j^{-s}\rvert \le p_j^{-\sigma} \le 2^{-\sigma} < 1$より$K \to \infty$で左辺は$\prod_{p \le P}(1 - \chi(p)p^{-s})^{-1}$へ収束し、右辺は$\sum_{n \in \mathcal{N}_P \setminus \mathcal{N}_{P, K}} \lvert\chi(n)n^{-s}\rvert \le \sum_{n = 2^{K+1}}^\infty n^{-\sigma} \to 0$より$\sum_{n \in \mathcal{N}_P} \chi(n)n^{-s}$へ収束する。さらに$\{1, \dots, \lfloor P\rfloor\} \subseteq \mathcal{N}_P$ゆえ

$$
\left\lvert L(s, \chi) - \prod_{p \le P}\frac{1}{1 - \chi(p)p^{-s}}\right\rvert \le \sum_{n > P}\frac{1}{n^\sigma} \xrightarrow{P \to \infty} 0
$$

となり、オイラー積表示を得る（$p \mid q$では$\chi(p) = 0$ゆえ因子が$1$になる）。また$\lvert(1 - \chi(p)p^{-s})^{-1} - 1\rvert \le \frac{p^{-\sigma}}{1 - 2^{-\sigma}}$と$\sum_p p^{-\sigma} < \infty$から無限積の絶対収束も従う。

続いて逆数公式を示す。実変数$s \in (1, \infty)$で考えると、$M_\chi(s) := \sum_{n=1}^\infty \mu(n)\chi(n)n^{-s}$は$\lvert\mu(n)\chi(n)\rvert \le 1$ゆえ$\operatorname{Re}(s) > 1$で絶対収束・正則である。<!--ref:zeta-euler#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-zeta-and-euler-product.md#thm-3-2)<!--/ref--> (2)（ディリクレ畳み込み積公式）を$(1, \infty)$上で適用すると、完全乗法性$\chi(d)\chi(n/d) = \chi(n)$および<!--ref:arithmetic-abel#prop-1-1|第{n}章 命題 {n}.1-->[第1章 命題 1.1](./ch01-arithmetic-and-abel-summation.md#prop-1-1)<!--/ref--> (2)より

$$
\bigl(\chi * (\mu\chi)\bigr)(n) = \chi(n)\sum_{d \mid n}\mu(d) = \chi(n)\delta_1(n) = \delta_1(n)
$$

となるから、$(1, \infty)$上で$L(s, \chi)M_\chi(s) = 1$が成り立つ。両辺は連結開領域$\{\operatorname{Re}(s) > 1\}$上で正則であるため、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）により$\operatorname{Re}(s) > 1$全体で$L(s, \chi)M_\chi(s) = 1$が成立し、とくに$L(s, \chi) \ne 0$および$1/L(s, \chi) = M_\chi(s)$を得る。

**(2)** <!--ref:dirichlet-characters#thm-32-2|定理 {n}.2-->[定理 32.2](#thm-32-2)<!--/ref--> (1)より、すべての素数$p \in \mathcal{P}$に対して$p \nmid q$ならば$\chi(p) = \chi^*(p)$、$p \mid f$ならば$\chi(p) = \chi^*(p) = 0$、そして$p \mid q$かつ$p \nmid f$ならば$\chi(p) = 0$となる。(1)のオイラー積を$\chi^*$に適用し、有限個の素数$p \mid q,\ p \nmid f$に対する因子$(1 - \chi^*(p)p^{-s})^{-1}$（$\operatorname{Re}(s) > 1$で非零）だけを分離して左辺へ移せば、求める有限因子関係式が得られる。$\chi = \chi_0$のときは$f = 1,\ \chi^*(p) = 1$（<!--ref:dirichlet-characters#def-32-2|定義 {n}.2-->[定義 32.2](#def-32-2)<!--/ref-->）および$L(s, \chi^*) = \zeta(s)$より$L(s, \chi_0) = \zeta(s)\prod_{p \mid q}(1 - p^{-s})$となる。

**(3)** まず$\sum_{n=1}^\infty \chi(n)\Lambda(n)n^{-s}$は$\lvert\chi(n)\Lambda(n)\rvert \le \log n$と<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (1)から$\operatorname{Re}(s) > 1$で絶対・広義一様収束し正則である。$\chi$の完全乗法性と<!--ref:arithmetic-abel#thm-1-2|第{n}章 定理 {n}.2-->[第1章 定理 1.2](./ch01-arithmetic-and-abel-summation.md#thm-1-2)<!--/ref--> (2)（$\log = \mathbf{1} * \Lambda$）から

$$
\bigl(\chi * (\chi\Lambda)\bigr)(n) = \chi(n)\sum_{d \mid n}\Lambda(d) = \chi(n)\log n
$$

が成り立つ。(1)と同様に実軸$(1, \infty)$上で<!--ref:zeta-euler#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-zeta-and-euler-product.md#thm-3-2)<!--/ref--> (2)を用いて$L(s, \chi)\sum_{n=1}^\infty \chi(n)\Lambda(n)n^{-s} = \sum_{n=1}^\infty \chi(n)(\log n)n^{-s} = -L'(s, \chi)$を得、一致の定理により$\operatorname{Re}(s) > 1$全体へ拡張したうえで$L(s, \chi) \ne 0$で割れば$-L'(s, \chi)/L(s, \chi) = \sum_{n=1}^\infty \chi(n)\Lambda(n)n^{-s}$が得られる。

次に$\log L(s, \chi)$については、$\operatorname{Re}(s) > 1$で$\lvert\chi(p)p^{-s}\rvert \le p^{-\operatorname{Re}(s)} \le \frac{1}{2}$であるから、<!--ref:complex-powers#thm-5-4|第{n}章 定理 {n}.4-->[第5章 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref--> (3)の主値対数展開$-\operatorname{Log}(1 - w) = \sum_{k=1}^\infty \frac{w^k}{k}\ (\lvert w\rvert < 1)$より

$$
\sum_{k=1}^\infty \frac{\chi(p)^k}{k\,p^{ks}} = -\operatorname{Log}\bigl(1 - \chi(p)p^{-s}\bigr)
$$

であり、その絶対値は$\sum_{k=1}^\infty \frac{p^{-k\sigma}}{k} \le \frac{p^{-\sigma}}{1 - 2^{-\sigma}}$で抑えられる。よって$\sum_{p \in \mathcal{P}} \sum_{k=1}^\infty \frac{\chi(p)^k}{k\,p^{ks}}$は$\{\operatorname{Re}(s) \ge \sigma_1\}$（任意の$\sigma_1 > 1$）上で絶対・一様収束し、$n = p^k\ (k \ge 1)$をまとめれば$\Lambda(n)/\log n = 1/k$ゆえ$\sum_{n=2}^\infty \frac{\chi(n)\Lambda(n)}{(\log n)\,n^s}$と一致する。指数をとると有限積の極限として$\exp\bigl(\log L(s, \chi)\bigr) = \prod_p \exp\bigl(-\operatorname{Log}(1 - \chi(p)p^{-s})\bigr) = \prod_p (1 - \chi(p)p^{-s})^{-1} = L(s, \chi)$が成り立ち、両辺を$s$で微分すれば（あるいは項別微分して）$\frac{d}{ds}\log L(s, \chi) = \frac{L'(s, \chi)}{L(s, \chi)}$を得る。

最後に$\gcd(a, q) = 1$のとき、第1式の両辺に$\frac{1}{\varphi(q)}\overline{\chi(a)}$を掛けてすべての$\chi \bmod q$について有限和をとる。$\sum_{\chi \bmod q}$は有限和ゆえ絶対収束する無限和$\sum_{n=1}^\infty$と無条件に交換でき、<!--ref:dirichlet-characters#thm-32-1|定理 {n}.1-->[定理 32.1](#thm-32-1)<!--/ref--> (2)の合同類検出公式から最後の等式が得られる。$\blacksquare$

ここで命題 32.2 (2)の有限因子$1 - p^{-s}$や$1 - \chi^*(p)p^{-s}$の零点について、非常に重要な区別を確認しておこう。主指標の等式$L(s, \chi_0) = \zeta(s)\prod_{p \mid q}(1 - p^{-s})$において、各因子$1 - p^{-s} = 1 - e^{-s\log p}$が$0$になるのは$s\log p \in 2\pi i\mathbb{Z}$、すなわち**虚軸$\operatorname{Re}(s) = 0$上の点**$s = \frac{2\pi i k}{\log p}\ (k \in \mathbb{Z})$に限られる。

したがって**$\zeta(s)$の極である$s = 1$では$1 - p^{-1} > 0$であって零点にならず、$\zeta(s)$の極が有限因子で消えることはない**<!--mn:mn-32-9-->。これに対し<!--ex:identity-continuation#exr-7-2|第{n}章 問題 {n}.2-->[第7章 問題 7.2](../exercises/ex07.md#exr-7-2)<!--/ex-->で見た交代ゼータ関数$\eta(s) = (1 - 2^{1-s})\zeta(s)$では、因子が$1 - 2^{-s}$ではなく$1 - 2^{1-s}$であったために$s = 1$に零点が生じて極を消していた。同様に一般の誘導指標$L(s, \chi)$でも、追加の有限因子$1 - \chi^*(p)p^{-s}$（$p \mid q,\ p \nmid f$）は$\lvert\chi^*(p)\rvert = 1$ゆえすべて$\operatorname{Re}(s) = 0$上にのみ零点を持ち、臨界帯$0 < \operatorname{Re}(s) < 1$（あるいは$\operatorname{Re}(s) > 0$全体）における$L(s, \chi)$と$L(s, \chi^*)$の零点集合は完全に一致する。

::: margin mn-32-9 | 零点と極の混同防止 | $\zeta(s)$の極が有限因子で消えることはない
$1 - p^{-s}$の零点はすべて$\lvert p^{-s}\rvert = p^{-\operatorname{Re}(s)} = 1$すなわち虚軸$\operatorname{Re}(s) = 0$の上に並びます。そのため$\operatorname{Re}(s) > 0$には$1 - p^{-s}$の零点は$1$つもなく、主指標$L(s, \chi_0)$には$\zeta(s)$の単純極$s = 1$がそのまま残ります。
:::

---

<a id="sec-32-5"></a>
## §32.5 部分和から正則接続へ

::: prereq
### アーベルの部分和分 | <!--ref:arithmetic-abel#thm-1-3|第{n}章 §{n}.3 定理 {n}.3-->[第1章 §1.3 定理 1.3](./ch01-arithmetic-and-abel-summation.md#thm-1-3)<!--/ref-->
離散和と階段関数の積分の関係。

### 一致の定理・ワイエルシュトラスの収束定理・$\zeta(s)$の接続 | <!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-3|§{n}.2 定理 {n}.3-->[§7.2 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|§{n}.4 定理 {n}.5-->[§7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->・<!--ref:continuation#thm-12-1|第{n}章 §{n}.2 定理 {n}.1-->[第12章 §12.2 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->
正則関数列の広義一様収束と項別微分、$\zeta(s)$の$\operatorname{Re}(s) > 0$および$\mathbb{C} \setminus \{1\}$への解析接続。

### ランダウの定理（背景比較） | <!--ref:smoothed-reduction#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#thm-31-1)<!--/ref-->
非負係数ディリクレ級数の収束軸上の実点に特異点が現れる原理。

### 直交関係・有限因子関係 | <!--ref:dirichlet-characters#thm-32-1|§{n}.2 定理 {n}.1-->[§32.2 定理 32.1](#thm-32-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](#lem-32-2)<!--/ref-->・<!--ref:dirichlet-characters#prop-32-2|§{n}.4 命題 {n}.2-->[§32.4 命題 32.2](#prop-32-2)<!--/ref-->
第1直交関係$\sum_{n=1}^q \chi(n) = 0$（$\chi \ne \chi_0$）、$\varphi(q)/q = \prod_{p \mid q}(1 - 1/p)$、および$L(s, \chi_0)$の表示。
:::

前節の命題 32.2 (3)は$\operatorname{Re}(s) > 1$においてのみ定義された等式である。算術級数に無限に多くの素数があるか調べるには、$s \to 1+$の極限をとり、さらには$0 < \operatorname{Re}(s) < 1$の臨界帯における零点を調べるために、$L(s, \chi)$を$s = 1$の壁を越えて半平面$\operatorname{Re}(s) > 0$へ解析接続しなければならない。

$\zeta(s)$や主指標$L(s, \chi_0)$の場合、係数が常に非負（$0$または$1$）であるため、<!--ref:smoothed-reduction#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#thm-31-1)<!--/ref-->（ランダウの定理）が示す通り収束軸上の実点$s = 1$に必ず特異点（極）が生じる。そのため級数$\sum \chi_0(n)n^{-s}$自体は$\operatorname{Re}(s) \le 1$では発散し、交代ゼータ関数や積分表示を介して$s = 1$を迂回するしかなかった。

ところが**非主指標$\chi \ne \chi_0$**では事情が一変する。たとえば$\chi_4$の係数の累積和$A_{\chi_4}(N) := \sum_{n=1}^N \chi_4(n)$を$N = 1, 2, 3, 4, 5, \dots$と書き並べてみると、

$$
1,\; 1,\; 0,\; 0,\; 1,\; 1,\; 0,\; 0,\; 1,\; 1,\; 0,\; 0,\; \dots
$$

のように、周期ごとに$0$と$1$の間を往復するだけで決して無限大へ積み上がらない。この性質は第1直交関係によってすべての非主指標で成り立つ。

<a id="lem-32-3"></a>
> **補題 32.3（非主指標の累積和の一様有界性）**
> 正整数$q \in \mathbb{N}$と法$q$の任意の非主指標$\chi \ne \chi_0 \bmod q$（したがって$q \ge 2$）および任意の実数$x \ge 0$に対して、累積和$A_\chi(x) := \sum_{1 \le n \le x} \chi(n)$（$0 \le x < 1$では空和$0$）は
>
> $$
> \lvert A_\chi(x)\rvert \le \frac{\varphi(q)}{2}
> $$
>
> を満たす。

**証明.** $N := \lfloor x\rfloor \in \mathbb{Z}_{\ge 0}$とおき、$q$で割って$N = mq + r\ (m \in \mathbb{Z}_{\ge 0},\ 0 \le r \le q - 1)$と書く。周期性$\chi(n + q) = \chi(n)$および<!--ref:dirichlet-characters#thm-32-1|定理 {n}.1-->[定理 32.1](#thm-32-1)<!--/ref--> (2)の第1直交関係$\sum_{j=1}^q \chi(j) = 0$を用いると、$m$周期分の和がすべて消えて

$$
A_\chi(x) = \sum_{n=1}^N \chi(n) = \sum_{j=1}^r \chi(j)
$$

（$r = 0$のときは空和$0$）となり、さらに$0 = \sum_{j=1}^q \chi(j) = \sum_{j=1}^r \chi(j) + \sum_{j=r+1}^q \chi(j)$から

$$
A_\chi(x) = -\sum_{j=r+1}^q \chi(j)
$$

も同時に成り立つ。

ここで$\{1, \dots, r\}$に含まれる$q$と互いに素な整数の個数を$c_1$、$\{r + 1, \dots, q\}$に含まれる$q$と互いに素な整数の個数を$c_2$とおくと、$c_1 + c_2 = \varphi(q)$である。よって$\min(c_1, c_2) \le \frac{1}{2}\varphi(q)$となる（もし両方とも$\frac{1}{2}\varphi(q)$より大きければ和が$\varphi(q)$を超える）。

$\gcd(j, q) = 1$の項では$\lvert\chi(j)\rvert = 1$、$\gcd(j, q) > 1$の項では$\chi(j) = 0$であるから、上の$2$通りの表示にそれぞれ三角不等式を適用して$\lvert A_\chi(x)\rvert \le c_1$かつ$\lvert A_\chi(x)\rvert \le c_2$、したがって$\lvert A_\chi(x)\rvert \le \min(c_1, c_2) \le \frac{1}{2}\varphi(q)$を得る。$\blacksquare$

この一様有界性$\lvert A_\chi(x)\rvert \le \frac{1}{2}\varphi(q)$とアーベルの部分和分の仕掛けを組み合わせれば、非主指標のディリクレ級数そのものが$\operatorname{Re}(s) > 0$のコンパクト集合上で一様収束し、$s = 1$も含めて正則に接続されることが証明できる。

<a id="thm-32-3"></a>
> **定理 32.3（ディリクレ$L$関数の$\operatorname{Re}(s) > 0$への解析接続と$s = 1$の挙動）**
> 正整数$q \in \mathbb{N}$と法$q$のディリクレ指標$\chi \bmod q$に対して次が成り立つ。
>
> 1. **非主指標$\chi \ne \chi_0$のコンパクト一様収束と正則接続**
>    $\chi \ne \chi_0$のとき、部分和$S_N(s, \chi) := \sum_{n=1}^N \chi(n)n^{-s}$は開半平面$\Omega := \{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$内の任意のコンパクト集合$K \subset \Omega$上で一様に収束する。したがって極限関数
>
>    $$
>    L(s, \chi) = \sum_{n=1}^\infty \frac{\chi(n)}{n^s} \qquad (\operatorname{Re}(s) > 0)
>    $$
>
>    は$\Omega$全体（とくに$s = 1$を含む）で正則であり、すべての$s \in \Omega$と$k \in \mathbb{N}$に対して項別微分$L^{(k)}(s, \chi) = (-1)^k \sum_{n=1}^\infty \chi(n)(\log n)^k n^{-s}$（$\Omega$上広義一様収束）および絶対収束積分表示
>
>    $$
>    L(s, \chi) = s \int_1^\infty \frac{A_\chi(x)}{x^{s + 1}}\,dx \qquad (\operatorname{Re}(s) > 0)
>    $$
>
>    が成り立つ。
> 2. **主指標$\chi = \chi_0$の接続と$s = 1$における留数**
>    主指標$\chi_0 \bmod q$に付随する$L(s, \chi_0)$は、穿孔領域$\Omega_+ := \{s \in \mathbb{C} : \operatorname{Re}(s) > 0\} \setminus \{1\}$上の正則関数として
>
>    $$
>    L(s, \chi_0) := \zeta(s) \prod_{p \mid q}\bigl(1 - p^{-s}\bigr) \qquad (s \in \Omega_+)
>    $$
>
>    によりただ$1$通りに解析接続される（<!--ref:continuation#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->により$\mathbb{C} \setminus \{1\}$全体へも有理型に接続される）。さらに$L(s, \chi_0)$は$s = 1$に$1$位の極を持ち、その留数は
>
>    $$
>    \operatorname{Res}_{s=1} L(s, \chi_0) = \lim_{s \to 1}(s - 1)L(s, \chi_0) = \prod_{p \mid q}\left(1 - \frac{1}{p}\right) = \frac{\varphi(q)}{q} > 0
>    $$
>
>    である。

**証明.** **(1)** $\chi \ne \chi_0$とし、$s \in \Omega = \{\operatorname{Re}(s) > 0\}$に対して<!--ref:complex-powers#prop-5-3|第{n}章 命題 {n}.3-->[第5章 命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref--> (1)より各部分和$S_N(s, \chi)$は整関数（とくに$\Omega$上正則）である。各区間$[n, n + 1]$で$\frac{d}{dx}(x^{-s}) = -s x^{-s-1}$を積分すると$s\int_n^{n+1} x^{-s-1}\,dx = n^{-s} - (n + 1)^{-s}$となることと、$\chi(n) = A_\chi(n) - A_\chi(n - 1)$を用いて、任意の整数$1 \le M \le N$に対し差$S_N(s, \chi) - S_{M-1}(s, \chi)$を整理すると（$S_0 := 0,\ A_\chi(0) := 0$；$M = N$の単項尾部では途中の和と積分を$0$と解釈する）、

$$
\begin{aligned}
S_N(s, \chi) - S_{M-1}(s, \chi)
&= \sum_{n=M}^N \bigl(A_\chi(n) - A_\chi(n - 1)\bigr)n^{-s} \\
&= \frac{A_\chi(N)}{N^s} - \frac{A_\chi(M - 1)}{M^s} + \sum_{n=M}^{N-1} A_\chi(n)\bigl(n^{-s} - (n + 1)^{-s}\bigr) \\
&= \frac{A_\chi(N)}{N^s} - \frac{A_\chi(M - 1)}{M^s} + s\int_M^N \frac{A_\chi(x)}{x^{s + 1}}\,dx
\end{aligned}
$$

が成り立つ（各$[n, n + 1)$で$A_\chi(x) = A_\chi(n)$とした）。

$\Omega$内の任意の空でないコンパクト集合$K \subset \Omega$をとる（空集合上の一様収束は自明である）。$K$は空でない有界閉集合ゆえ$\sigma_0 := \min_{s \in K}\operatorname{Re}(s) > 0$および$R_0 := \max_{s \in K}\lvert s\rvert < \infty$が存在する。<!--ref:dirichlet-characters#lem-32-3|補題 {n}.3-->[補題 32.3](#lem-32-3)<!--/ref-->よりすべての$x \ge 0$で$\lvert A_\chi(x)\rvert \le B_q := \frac{1}{2}\varphi(q)$であり、また$x \ge 1,\ s \in K$で$\lvert x^{-s}\rvert = x^{-\operatorname{Re}(s)} \le x^{-\sigma_0}$が成り立つ。したがって任意の$s \in K$と$1 \le M \le N$に対して

$$
\begin{aligned}
\bigl\lvert S_N(s, \chi) - S_{M-1}(s, \chi)\bigr\rvert
&\le \frac{B_q}{N^{\sigma_0}} + \frac{B_q}{M^{\sigma_0}} + R_0 B_q \int_M^N \frac{dx}{x^{\sigma_0 + 1}} \\
&\le \frac{2B_q}{M^{\sigma_0}} + \frac{R_0 B_q}{\sigma_0 M^{\sigma_0}} \\
&= B_q\left(2 + \frac{R_0}{\sigma_0}\right)\frac{1}{M^{\sigma_0}} \xrightarrow{M \to \infty} 0
\end{aligned}
$$

となる。右辺は$s \in K$および$N \ge M$に依存しないため、コーシーの一様収束条件により$\{S_N(s, \chi)\}_{N=1}^\infty$は$K$上で一様に収束する。

よって極限$L(s, \chi) = \sum_{n=1}^\infty \chi(n)n^{-s}$は$\Omega$上で広義一様収束し、ワイエルシュトラスの収束定理（<!--ref:identity-continuation#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref--> (2)）から$\Omega$上で正則となり、任意の$k \in \mathbb{N}$に対する項別微分級数$\sum_{n=1}^\infty (-1)^k \chi(n)(\log n)^k n^{-s}$も$\Omega$上広義一様収束して$L^{(k)}(s, \chi)$を与える。

さらに上の部分和分公式で$M = 1$（$A_\chi(0) = 0$）とおくと、$s \in \Omega$（$\sigma := \operatorname{Re}(s) > 0$）で$\lvert A_\chi(N)N^{-s}\rvert \le B_q N^{-\sigma} \to 0$（$N \to \infty$）かつ$\int_1^\infty \lvert A_\chi(x) x^{-s-1}\rvert\,dx \le B_q/\sigma < \infty$であるため、$N \to \infty$の極限として絶対収束積分表示$L(s, \chi) = s\int_1^\infty A_\chi(x)x^{-s-1}\,dx$を得る<!--mn:mn-32-10-->。

::: margin mn-32-10 | 絶対収束の境界 | 絶対収束積分表示$L(s, \chi) = s\int_1^\infty A_\chi(x)x^{-s-1}\,dx$
元のディリクレ級数$\sum_{n=1}^\infty \chi(n)n^{-s}$は$0 < \operatorname{Re}(s) \le 1$では絶対収束しませんが、部分和分で累積和$A_\chi(x)$にまとめた積分表示$s\int_1^\infty A_\chi(x)x^{-s-1}\,dx$の方は、$\lvert A_\chi(x)\rvert$が有界なおかげで$\operatorname{Re}(s) > 0$全域で絶対収束します。
:::

**(2)** <!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (3)より$\zeta(s)$は連結領域$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$上で正則であり、有限個の整関数の積$\prod_{p \mid q}(1 - p^{-s})$との積$F_0(s) := \zeta(s)\prod_{p \mid q}(1 - p^{-s})$も$\Omega_+$上で正則である。$\operatorname{Re}(s) > 1$上では<!--ref:dirichlet-characters#prop-32-2|命題 {n}.2-->[命題 32.2](#prop-32-2)<!--/ref--> (2)より$F_0(s) = L(s, \chi_0)$に一致するから、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）によって$\Omega_+$上の正則延長は$F_0(s)$ただ$1$つに決まる。さらに$\lim_{s \to 1}(s - 1)\zeta(s) = 1$と<!--ref:dirichlet-characters#lem-32-2|補題 {n}.2-->[補題 32.2](#lem-32-2)<!--/ref--> (1)の$\prod_{p \mid q}(1 - 1/p) = \varphi(q)/q > 0$より

$$
\lim_{s \to 1}(s - 1)L(s, \chi_0) = \prod_{p \mid q}\left(1 - \frac{1}{p}\right) = \frac{\varphi(q)}{q} > 0
$$

となり、$s = 1$は$1$位の極であってその留数は$\varphi(q)/q$である（<!--ref:residues#prop-8-1|第{n}章 命題 {n}.1-->[第8章 命題 8.1](./ch08-laurent-series-and-residues.md#prop-8-1)<!--/ref-->）。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）：条件収束の落とし穴と$L(1, \chi) \ne 0$への道
<!--ref:dirichlet-characters#thm-32-3|定理 {n}.3-->[定理 32.3](#thm-32-3)<!--/ref--> (1)で非主指標$\chi \ne \chi_0$の級数$\sum_{n=1}^\infty \chi(n)n^{-s}$が$\operatorname{Re}(s) > 0$で収束し、とくに$s = 1$で有限値$L(1, \chi)$を持つことが確立されました。しかし$0 < \operatorname{Re}(s) \le 1$におけるこの収束は**条件収束**であり、絶対収束ではありません。実際、$s = 1$で各項の絶対値をとると

$$
\sum_{n=1}^\infty \frac{\lvert\chi(n)\rvert}{n} = \sum_{\substack{n=1 \\ \gcd(n, q) = 1}}^\infty \frac{1}{n} \ge \sum_{k=0}^\infty \frac{\varphi(q)}{(k + 1)q} = +\infty
$$

と発散します。このため$\operatorname{Re}(s) > 1$では絶対収束するオイラー積から即座に保証されていた無零点性$L(s, \chi) \ne 0$が、境界$s = 1$ではそのまま成り立つとは限りません。

もしある非主指標$\chi \ne \chi_0$で$L(1, \chi) = 0$が起きると、<!--ref:dirichlet-characters#prop-32-2|命題 {n}.2-->[命題 32.2](#prop-32-2)<!--/ref--> (3)の和$-\frac{1}{\varphi(q)}\sum_{\chi \bmod q}\overline{\chi(a)}\frac{L'(s, \chi)}{L(s, \chi)}$において$-L'(s, \chi)/L(s, \chi)$が$s = 1$に負の留数（零点の位数$-m$）を持ってしまい、主指標$\chi_0$が与える極の留数$+1$を打ち消しかねないのです。この最大の関所である「すべての$\chi \ne \chi_0$に対する$L(1, \chi) \ne 0$」を次章（<!--ch:primes-in-progressions-->[第33章](./ch33-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）で証明してディリクレの算術級数定理を仕上げ、続く<!--ch:dirichlet-grh-->[第34章](../outline.md#ch-dirichlet-grh)<!--/ch-->で原始指標の$L(s, \chi)$を全平面へ接続して一般化リーマン予想（GRH）を定式化します。
:::

---

<a id="sec-32-6"></a>
## §32.6 演習問題

本章で学んだ指標の延長・直交関係・導手と周期・オイラー積・正則接続を手を動かして確かめるため、$4$つの問題を用意した。ヒントと解答は[演習問題ページ](../exercises/ex32.md)の各問下の折りたたみ欄を参照せよ。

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

実際の原著（[`[Dir1837]`](../references/bibliography.md#bib-dir1837)、Ralf Stephan による英訳 `arXiv:0808.1408v2`）では、実変数$s > 1$の級数の上で議論が進められ、とくに原著**§10**において、$1$の冪根の冪を足し合わせると自明な場合を除き和が$0$になるという直交性を用いて、目的の合同類に対応する項だけを取り出している。

#### 2. 原著§11と1838〜1839年の二部作

この証明における最大の難関は、一般の法$q$に関する実非主指標に対して$L(1)$の値が零にならないことの検証であった。これについてディリクレ本人は、原著**§11**（[`[Dir1837]`](../references/bibliography.md#bib-dir1837)）の中で、発表時に与えた複雑な証明を公刊文では省き、二次形式の類数との関係を説明して別の研究に委ねた旨を記している。

続く**1838〜1839年**に刊行された二部作『*Recherches sur diverses applications de l'analyse infinitésimale à la théorie des nombres*』と類数公式の展開については、[`[DirHist]`](../references/bibliography.md#bib-dirhist) p. 2 に整理されている。なお、次章（<!--ch:primes-in-progressions-->[第33章](./ch33-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）で実非主指標に対する$L(1, \chi) \ne 0$を証明する際に用いる非負係数ディリクレ級数の手法（[`[Lan1905]`](../references/bibliography.md#bib-lan1905)）は、1905年にエドムント・ランダウが与えた後世の別証であり、1837年の原論文の証明法とは異なる。
:::
