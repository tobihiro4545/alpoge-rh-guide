# 第<!--chnum:finite-fields-->27<!--/chnum-->章 有限体$\mathbb{F}_q$の存在と一意性——分解体と乗法群の巡回構造

第IV部では、リーマン予想の類似がすでに解決されている「平行世界」――有限体とその上の多項式環・代数曲線――へと歩みを進めている。その出発点となった<!--ch:polynomial-rings-->[第26章](./ch26-ideals-and-polynomial-rings.md)<!--/ch-->（<!--ref:polynomial-rings#sec-26-4|第{n}章 §{n}.4-->[第26章 §26.4](./ch26-ideals-and-polynomial-rings.md#sec-26-4)<!--/ref-->）では、$\mathbb{F}_2[T]$上の$2$次既約多項式$T^2 + T + 1$で割った剰余環として、$4$個の元からなる体$\mathbb{F}_4$を具体的に構成した。すると直ちに、次の自然な疑問が浮かぶ。$4$元体が作れるなら、$8$元体や$9$元体、さらには任意の素数$p$と正整数$r \in \mathbb{N}$に対して要素数$q = p^r$の有限体は必ず存在するのだろうか。逆に、有限体の位数は任意の正整数を取り得るわけではなく、$6$や$10$のように素数のべきでない個数の有限体はなぜ絶対に存在しないのだろうか。そして同じ位数$q = p^r$の有限体を異なる既約多項式などから$2$つ作ったとき、それらは体として本質的に同じ（同型）なのだろうか。

ここで**論理の順序に細心の注意**を払わなければならない。もし<!--ch:polynomial-rings-->[第26章](./ch26-ideals-and-polynomial-rings.md)<!--/ch-->の方法――「次数$r$の既約多項式$P(T) \in \mathbb{F}_p[T]$を$1$つ見つけて$\mathbb{F}_p[T]/(P(T))$を作る」――で一般の存在を示そうとすると、「任意の$p$と$r$に対して次数$r$の既約多項式が$\mathbb{F}_p[T]$に**必ず存在すること**」を先に証明しなければならなくなる。ところが、既約多項式の存在を直接手計算で全次数にわたって示すのは容易ではない。逆に「有限体$\mathbb{F}_{p^r}$が先にあれば、その乗法群の生成元の最小多項式として次数$r$の既約多項式が自動的に見つかる」のだから、迂闊に両者を混ぜると**循環論法**に陥ってしまう。

そこで本章（<!--ref:finite-fields#sec-27-1|§{n}.1-->[§27.1](#sec-27-1)<!--/ref-->〜<!--ref:finite-fields#sec-27-3|§{n}.3-->[§27.3](#sec-27-3)<!--/ref-->）では、次の$3$つの役割をはっきり区別しながら、循環ゼロの一本道で有限体の基本定理を証明し切る。

1. **分解体の存在の役割（<!--ref:finite-fields#sec-27-1|§{n}.1-->[§27.1](#sec-27-1)<!--/ref-->）**
   まず素体$\mathbb{F}_p$上の線形代数（ベクトル空間の基底）から、任意の有限体の位数が素数べき$q = p^r$に限られ$X^q - X = \prod_{a \in F}(X - a)$を満たすこと（<!--ref:finite-fields#prop-27-1|命題 {n}.1-->[命題 27.1](#prop-27-1)<!--/ref-->）を示す。次に非定数多項式が$1$次式の積へ完全分解される拡大体（分解体）の存在を逐次構成で保証し、形式微分による単純根判定と標数$p$の二項べき公式$(x + y)^{p^m} = x^{p^m} + y^{p^m}$を用意する（<!--ref:finite-fields#lem-27-1|補題 {n}.1-->[補題 27.1](#lem-27-1)<!--/ref-->）。ここで分解体の存在が担うのは、多項式$X^{p^r} - X$の根をすべて収める受け皿の拡大体$L \supseteq \mathbb{F}_p$を先に確保することであり、分解体の一意性や$L$自体の位数が$p^r$であることまでは仮定しない。
2. **乗法群の巡回性の役割（<!--ref:finite-fields#sec-27-2|§{n}.2-->[§27.2](#sec-27-2)<!--/ref-->）**
   有限体の存在や一意性とは独立に、**任意の**有限体$F$（$q = \#F$）の乗法群$F^\times$が位数$q - 1$の巡回群であり、各約数$d \mid (q - 1)$に対して位数$d$の元が$N_{F^\times}(d) = \varphi(d)$個存在すること（<!--ref:finite-fields#lem-27-2|補題 {n}.2-->[補題 27.2](#lem-27-2)<!--/ref-->）を証明する。これが担うのは、位数$p^r$の体$F$が$1$つ与えられれば原始元のべき乗で全非零元を生成し、代入準同型の核から次数$r$のモニック既約な最小多項式$P(T)$と体同型$\mathbb{F}_p[T]/(P(T)) \xrightarrow{\sim} F$を取り出す構造化の役割である。
3. **有限体の存在・一意性と既約多項式の帰結（<!--ref:finite-fields#sec-27-3|§{n}.3-->[§27.3](#sec-27-3)<!--/ref-->）**
   受け皿の分解体$L$の中で$X^{p^r} - X$の根集合$\{x \in L : x^{p^r} = x\}$が形式微分によりちょうど$p^r$個の単純根からなり、$p^r$乗の加法性により部分体をなすことから**存在**を証明する。続いて一方の体$F_1$の原始元の最小多項式$P(T) \mid (T^q - T)$が他方の体$F_2$にも根を持つことから同型$F_1 \xrightarrow{\sim} F_2$を構成して**同型を除く一意性**（$\mathbb{F}_q$）を確定し、最後に拡大体の原始元から$\mathbb{F}_q[T]$における任意次数$n \in \mathbb{N}$のモニック既約多項式の存在を導く（<!--ref:finite-fields#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref-->）。

なお、本章では$(x + y)^{p^m} = x^{p^m} + y^{p^m}$を二項係数から従う純粋な恒等式としてのみ使い、写像の理論は一切先取りしない。本章で有限体$\mathbb{F}_q$とその拡大体$\mathbb{F}_{q^n}$が一意な舞台として確立されることで初めて、次章の<!--ch:frobenius-orbits-->[第28章](./ch28-frobenius-orbits.md)<!--/ch-->では$p$乗写像$x \mapsto x^p$や$q$乗写像$x \mapsto x^q$を有限体の自己同型（フロベニウス写像）として捉え直し、固定体による部分体の決定や$X^{q^n} - X$の既約分解へ進むことができる。次章以降の展開は予告にとどめ、本章の証明はすでに得た道具だけで完結させる。

---

<a id="sec-27-1"></a>
## §27.1 標数と分解体

::: prereq
### ベズーの等式とユークリッドの補題 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
整数$a, b$に対する$\gcd(a, b)$とベズーの等式、および素数$p$が$k!(p - k)!\binom{p}{k} = p!$のどの因子を割るかを判定するためのユークリッドの補題。

### 準同型定理と整数剰余環の整域性・素体$\mathbb{F}_p$ | <!--ref:polynomial-rings#prop-26-1|第{n}章 §{n}.2 命題 {n}.1-->[第26章 §26.2 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref-->・<!--ref:polynomial-rings#lem-26-1|補題 {n}.1-->[補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref-->
環準同型$\varphi$に対する$R/\ker\varphi \cong \operatorname{Im}\varphi$、および$n \ge 2$に対する$\mathbb{Z}/n\mathbb{Z}$の整域性・体性と素数$p$（素体$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$）の同値性。

### 次数公式・因数定理と既約多項式による剰余体 | <!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:polynomial-rings#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref-->
体上の多項式の次数公式と因数定理、非定数多項式がモニック既約因子を持つこと、および既約多項式$P$による剰余体$K[Y]/(P(Y))$の構成。
:::

<!--ref:polynomial-rings#lem-26-1|第{n}章 補題 {n}.1-->[第26章 補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref-->と<!--ref:polynomial-rings#sec-26-4|§{n}.4-->[§26.4](./ch26-ideals-and-polynomial-rings.md#sec-26-4)<!--/ref-->では、素数位数の素体$\mathbb{F}_p$に加えて$4 = 2^2$元体$\mathbb{F}_4$が手に入った。まずは有限体一般の最初の足場として、**任意の有限体$F$の大きさが素数べき$q = p^r$に限られる理由**を、大学初年次の線形代数そのものの武器――ベクトル空間の基底――を使って証明しよう。さらに同じ命題の中で、後の存在・一意性証明の土台となる多項式等式$X^q - X = \prod_{a \in F}(X - a)$も確立する。

<a id="prop-27-1"></a>
> **命題 27.1（有限体の標数・素数べき位数と$X^q - X$の完全分解）**
> 1. **環の標数と整域の標数**
>    可換環$R$に対して、写像$\iota\colon \mathbb{Z} \to R$を$\iota(n) := n\cdot 1_R$（$n > 0$なら$1_R + \cdots + 1_R$の$n$個の和、$n = 0$なら$0_R$、$n < 0$なら$-((-n)\cdot 1_R)$）と定めると、$\iota$は環準同型であり、その核$\ker\iota = (m)$となる非負整数$m \in \mathbb{Z}_{\ge 0}$がただ$1$つ定まる。この$m$を$R$の**標数**（characteristic）といい$\operatorname{char}(R)$と記す。
>    とくに$R$が整域（特に体）ならば、$\operatorname{char}(R)$は$0$またはある素数$p \in \mathcal{P}$に限られる。
> 2. **有限体の位数**
>    任意の有限体$F$（すなわち要素数$\#F < \infty$の体）に対して、その標数はある素数$p = \operatorname{char}(F) \in \mathcal{P}$であり、$F$は素体$\mathbb{F}_p$と同型な最小の部分体を含む。しかも$F$はこの素体上の有限次元ベクトル空間（次元を$r \in \mathbb{N}$とおく）をなすため、$F$の要素数は必ず素数のべきである：
>
>    $$
>    \#F = p^r \qquad (p \in \mathcal{P},\ r \in \mathbb{N}).
>    $$
>
> 3. **有限体上の$X^q - X$の分解公式**
>    位数$q := \#F$の任意の有限体$F$において、すべての非零元$a \in F^\times$に対して$a^{q - 1} = 1_F$、したがってすべての元$a \in F$に対して$a^q = a$が成り立つ。さらに$F[X]$における多項式として、次の完全分解が成立する：
>
>    $$
>    X^q - X = \prod_{a \in F} (X - a).
>    $$

**証明.** **(1)** $\iota(1) = 1_R$および加法・乗法の分配律から$\iota(m + n) = \iota(m) + \iota(n)$、$\iota(mn) = \iota(m)\iota(n)$（たとえば$m, n > 0$なら$m$個の$1_R$と$n$個の$1_R$の積は$mn$個の$1_R$の和）が成り立つため、$\iota$は環準同型である。$\ker\iota$は$\mathbb{Z}$のイデアルゆえ、$\ker\iota = \{0\}$のときは$m := 0$、$\ker\iota \ne \{0\}$のときは$\ker\iota \cap \mathbb{N}$の最小元$m$をとれば、整数除法の原理より$\ker\iota = m\mathbb{Z} = (m)$と一意に定まる。もし$R$が整域であれば、<!--ref:polynomial-rings#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref--> (1)より$\mathbb{Z}/\ker\iota = \mathbb{Z}/m\mathbb{Z} \cong \operatorname{Im}\iota \subseteq R$は$R$の部分環として整域である（$1_R \ne 0_R$ゆえ$m \ne 1$）。したがって$m = 0$か、さもなければ$m \ge 2$であり<!--ref:polynomial-rings#lem-26-1|第{n}章 補題 {n}.1-->[第26章 補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref--> (3)から$m = p \in \mathcal{P}$は素数である。

**(2)** 有限体$F$は整域かつ有限集合であるため、環準同型$\iota\colon \mathbb{Z} \to F$は単射になり得ない（$\mathbb{Z}$は無限集合で$F$は有限集合のため）。よって$\ker\iota \ne \{0\}$であり、(1)から$\operatorname{char}(F) = p \in \mathcal{P}$となる。<!--ref:polynomial-rings#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref--> (1)により$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z} \cong \operatorname{Im}\iota \subseteq F$となるため、$F$は$\mathbb{F}_p$と同型な部分体（$F$のすべての部分体は$1_F$を含むため最小の部分体）を内部に含む。以下、この部分体を$\mathbb{F}_p$と同一視する。

このとき$F$の加法と、$\mathbb{F}_p$の元によるスカラー乗法$(c, v) \mapsto c \cdot v$（$c \in \mathbb{F}_p \subseteq F,\ v \in F$）を考えると、体$F$の結合律・分配律・単位元律$1_{\mathbb{F}_p}\cdot v = 1_F\cdot v = v$そのものによって、$F$は体$\mathbb{F}_p$上の**ベクトル空間**になる<!--mn:mn-27-1-->。$F$は有限集合ゆえ有限個の元全体によって張られるため、線形代数の基本定理により有限個の基底$e_1, e_2, \dots, e_r \in F$（$1_F \ne 0_F$より$F \ne \{0_F\}$ゆえ$r \ge 1$）が存在する。

::: margin mn-27-1 | 線形代数との接続 | $F$は体$\mathbb{F}_p$上のベクトル空間になる
実数$\mathbb{R}$上のベクトル空間$\mathbb{R}^r$とまったく同じように、体$\mathbb{F}_p$をスカラー体とするベクトル空間でも「有限個の元で生成されれば基底がとれて次元$r$が一意に定まる」という線形代数の定理が、体公理だけからそのまま成り立ちます。この見方をすれば、$F$が有限集合のときに要素数が$p^r$以外になり得ないことが一瞬で見抜けます。
:::

したがって$F$のすべての元$v$は$c_1, \dots, c_r \in \mathbb{F}_p$によって

$$
v = c_1 e_1 + c_2 e_2 + \cdots + c_r e_r
$$

と**ただ$1$通り**に表される。係数組$(c_1, \dots, c_r) \in \mathbb{F}_p^r$は全部で$(\#\mathbb{F}_p)^r = p^r$通りあるから、$\#F = p^r$が確定する。

**(3)** 有限体$F$（$q = \#F$）の非零元全体$F^\times = F \setminus \{0_F\}$は要素数$q - 1$の有限集合である。任意の$a \in F^\times$を固定し、左から$a$を掛ける写像$L_a\colon F^\times \to F^\times$（$L_a(u) := au$）を考える。$F^\times$の積の閉性より値は$F^\times$に入り、$L_a(u) = L_a(v) \implies au = av \implies u = v$（$a^{-1}$を掛ける）より$L_a$は単射である。有限集合から自分自身への単射は全単射であるから、$u$が$F^\times$全体を$1$回ずつ動くとき$au$もまた$F^\times$全体を順番を変えてちょうど$1$回ずつ動く。そこで$F^\times$の全元の積$P_* := \prod_{u \in F^\times} u \in F^\times$を比較すると、

$$
P_* = \prod_{u \in F^\times} (au) = a^{q - 1} \prod_{u \in F^\times} u = a^{q - 1} P_*
$$

となる。$P_* \in F^\times$は$0_F$ではないので逆元$P_*^{-1}$を掛けて消去でき、$a^{q - 1} = 1_F$を得る（これは$\mathbb{Z}/p\mathbb{Z}$における**フェルマーの小定理**$a^{p-1} \equiv 1 \pmod p$の有限体全体への一般化である）。両辺に$a$を掛ければ$a^q = a$となり、$a = 0_F$に対しても$0_F^q = 0_F$が成り立つから、$F$のすべての元$a \in F$が$f(X) := X^q - X \in F[X]$の根である。

最後に多項式$g(X) := \prod_{a \in F}(X - a) \in F[X]$（次数$q$のモニック多項式）を考える。$F$の各元$a$は$f(X)$の根であるから、因数定理（<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)）の反復により$g(X)$は$f(X)$を割り切る（実際、$F = \{a_1, \dots, a_q\}$の異なる元に対し$(X - a_1) \mid f(X)$ゆえ$f(X) = (X - a_1)h_1(X)$と書け、$a_2 \ne a_1$を代入して$h_1(a_2) = 0$から$(X - a_2) \mid h_1(X)$と順に割り切れていく）。よって$X^q - X = Q(X)\prod_{a \in F}(X - a)$と書けるが、両辺とも次数$q$のモニック多項式ゆえ$\deg Q = 0$かつ最高次係数$1_F$、すなわち$Q(X) = 1_F$となる。$\blacksquare$

命題 27.1 により、有限体が存在し得る位数は素数べき$q = p^r$に限られること、さらに存在するなら$X^q - X$の根ちょうど$q$個からできていることがわかった。そこで発想を逆転させよう。**$\mathbb{F}_p$の上で多項式$X^{p^r} - X$の根をすべて含む大きな体$L$をまず作ってしまい、その$L$の中で$x^{p^r} - x = 0$を満たす元だけを集めた集合$E := \{x \in L : x^{p^r} = x\}$が、ちょうど$p^r$個の元からなる部分体になることを証明する**のである。

この構成を$1$行の飛躍もなくやり切るために必要な$3$つの道具――①多項式を完全に$1$次式の積に分解する体（**分解体**）の逐次構成、②根が重複しないことを保証する**形式微分**、③素数標数で$p$乗が和を保つための二項係数可除性――を、次の補題 27.1 にまとめよう。なお繰り返しになるが、(3)で扱うのは二項定理からの純粋な恒等式$(x + y)^{p^m} = x^{p^m} + y^{p^m}$だけであり、これを「フロベニウス自己準同型」という写像の理論として扱うのは次章（<!--ch:frobenius-orbits-->[第28章](./ch28-frobenius-orbits.md)<!--/ch-->）の仕事である。

<a id="lem-27-1"></a>
> **補題 27.1（分解体の逐次構成・形式微分による単純根判定・素数標数の二項べき公式）**
> 1. **分解体の逐次構成**
>    任意の体$K$と任意の非定数多項式$f(X) \in K[X]$（$n := \deg f \ge 1$）に対して、$K$を部分体として含む拡大体$L \supseteq K$が存在し、$L[X]$において$f(X)$が$1$次式の積に完全分解される。すなわち$f$の最高次係数$c \in K^\times$と（重複を許す）元$\alpha_1, \dots, \alpha_n \in L$が存在して
>
>    $$
>    f(X) = c\,(X - \alpha_1)(X - \alpha_2)\cdots(X - \alpha_n)
>    $$
>
>    が$L[X]$内で成り立つ。とくに、このような拡大体の中で根全体$\alpha_1, \dots, \alpha_n$を$K$に付け加えて生成される最小の拡大体$K(\alpha_1, \dots, \alpha_n) \subseteq L$（すなわち$K$と$\alpha_1, \dots, \alpha_n$を含む$L$の最小の部分体）を$f$の$K$上の**分解体**（splitting field）という。
> 2. **形式微分と単純根判定**
>    体$L$上の多項式$f(X) = \sum_{k=0}^n a_k X^k \in L[X]$に対して、その**形式微分**（formal derivative）$f'(X) \in L[X]$を
>
>    $$
>    f'(X) := \sum_{k=1}^n (k\cdot a_k) X^{k - 1}
>    $$
>
>    と定める（$k\cdot a_k$は$a_k$の$k$個の和であり、定数多項式では$0$と定める）。このとき任意の$f, g \in L[X]$と$c \in L$に対して線形性$(cf + g)' = c f' + g'$および**ライプニッツ則**$(fg)' = f'g + fg'$が成り立つ。
>    さらに$\alpha \in L$に対し、$(X - \alpha)^2 \mid f(X) \iff f(\alpha) = 0 \text{ かつ } f'(\alpha) = 0$が成立する。とくに(1)のように$L[X]$内で$1$次式の積$f(X) = c\prod_{j=1}^n (X - \alpha_j)$に分解するとき、すべての根$\alpha \in L$（$f(\alpha) = 0$）で$f'(\alpha) \ne 0$が成り立てば、$\alpha_1, \dots, \alpha_n$は互いに相異なり（すべて重複度$1$の**単純根** simple root であり）、$f(X)$は$L$内に**ちょうど$n$個の相異なる根**を持つ。
> 3. **二項係数の素数可除性と$p^m$乗の加法性**
>    素数$p \in \mathcal{P}$と整数$1 \le k \le p - 1$に対して、二項係数$\binom{p}{k} = \frac{p!}{k!(p - k)!}$は$p$で割り切れる：$p \mid \binom{p}{k}$。
>    したがって標数$p = \operatorname{char}(R)$の任意の可換環$R$において、すべての$x, y \in R$およびすべての整数$m \in \mathbb{Z}_{\ge 0}$に対して
>
>    $$
>    \begin{aligned}
>    (x + y)^{p^m} &= x^{p^m} + y^{p^m}, \\
>    (-x)^{p^m} &= -x^{p^m}
>    \end{aligned}
>    $$
>
>    が成り立つ。

**証明.** **(1)** 次数$n = \deg f \ge 1$に関する数学的帰納法で証明する。$n = 1$のときは$f(X) = c X + b = c(X + c^{-1}b)$（$c \in K^\times$）とすでに$K[X]$内で$1$次式に分解しているため、$L := K$ととればよい。

$n \ge 2$とし、任意の体上の次数$n - 1$以下の非定数多項式に対して主張が成り立つと仮定する。<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (2)により、$f(X)$は$K[X]$においてモニック既約多項式$P(X) \in K[X]$（$\deg P \ge 1$）を因子として持つ（すなわち$f(X) = P(X)h(X)$）。<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)により剰余環

$$
K_1 := K[Y]/(P(Y))
$$

は体であり、$K$を部分体として含み（定数埋め込み）、元$\alpha_1 := Y + (P(Y)) \in K_1$は$P(\alpha_1) = 0$を満たす。したがって$K_1[X]$において$f(\alpha_1) = P(\alpha_1)h(\alpha_1) = 0$となり、因数定理（<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)）から$K_1[X]$において

$$
f(X) = (X - \alpha_1) g(X)
$$

と分解される。ここで$g \in K_1[X]$の次数は$\deg g = n - 1 \ge 1$で最高次係数は$c$である。体$K_1$と次数$n - 1$の多項式$g \in K_1[X]$に帰納法の仮定を適用すると、拡大体$L \supseteq K_1$（よって$L \supseteq K_1 \supseteq K$）が存在し、$L[X]$内で$g(X) = c(X - \alpha_2)\cdots(X - \alpha_n)$と分解される。これを代入すれば$f(X) = c(X - \alpha_1)(X - \alpha_2)\cdots(X - \alpha_n)$が得られ、必要なら$L$の中で$K$とすべての根$\alpha_1, \dots, \alpha_n$が生成する最小の部分体$K(\alpha_1, \dots, \alpha_n)$をとれば$f$の$K$上の分解体が得られる。

**(2)** 線形性$(cf + g)' = cf' + g'$は係数の和の定義と$k\cdot(c a_k + b_k) = c(k\cdot a_k) + (k\cdot b_k)$から直ちに従う。ライプニッツ則は、まず単項式$f(X) = X^i,\ g(X) = X^j$（$i, j \ge 0$）で確かめる。$i = 0$のとき$(1 \cdot X^j)' = (X^j)' = 0\cdot X^j + 1\cdot (X^j)'$、$j = 0$のときも同様である。$i, j \ge 1$のときは$(X^i X^j)' = (X^{i+j})' = (i + j)X^{i + j - 1} = (i X^{i - 1})X^j + X^i (j X^{j - 1}) = (X^i)' X^j + X^i (X^j)'$が成り立つ。一般の$f = \sum_{i=0}^n a_i X^i,\ g = \sum_{j=0}^m b_j X^j$に対しては、積の定義と微分の線形性から

$$
\begin{aligned}
(fg)'
&= \sum_{i=0}^n \sum_{j=0}^m a_i b_j (X^{i+j})' \\
&= \sum_{i=0}^n \sum_{j=0}^m a_i b_j \bigl((X^i)' X^j + X^i (X^j)'\bigr) \\
&= f' g + f g'
\end{aligned}
$$

として形式微分のライプニッツ則が得られる<!--mn:mn-27-2-->。

::: margin mn-27-2 | 標数$p$での注意点 | 形式微分のライプニッツ則
極限や連続性を一切使わず、純代数的な係数操作だけで微分法則$(fg)' = f'g + fg'$が任意の体（もちろん有限体上でも）で成り立ちます。ただし標数$p$の体では$(X^p)' = p X^{p-1} = 0$のように、定数でない多項式の形式微分が恒等的に$0$になる現象が起きます。この「通常の微分が標数$p$で消えてしまう」壁を乗り越えるために、後に<!--ch:hasse-derivatives-->[第32章](./ch32-character-sums-and-hasse-derivatives.md)<!--/ch-->で**ハッセ微分作用素**$D^{(k)}$を導入することになります。
:::

次に$\alpha \in L$に対して$(X - \alpha)^2 \mid f(X) \iff f(\alpha) = f'(\alpha) = 0$を確かめる。因数定理（$f(\alpha) = 0 \iff (X - \alpha) \mid f(X)$）より、どちらの主張にも$f(X) = (X - \alpha)q_0(X)$（$q_0 \in L[X]$）という分解が含まれる。この式にライプニッツ則を適用すると、$(X - \alpha)' = 1_L$ゆえ

$$
f'(X) = q_0(X) + (X - \alpha) q_0'(X)
$$

を得る。$X = \alpha$を代入すれば$f'(\alpha) = q_0(\alpha)$である。よって$f'(\alpha) = 0 \iff q_0(\alpha) = 0 \iff (X - \alpha) \mid q_0(X) \iff (X - \alpha)^2 \mid f(X)$が同値である。とくに$f(X) = c\prod_{j=1}^n (X - \alpha_j)$のとき、もしある$i \ne j$で$\alpha_i = \alpha_j =: \alpha$となったなら$(X - \alpha)^2 \mid f(X)$となって$f(\alpha) = f'(\alpha) = 0$が成り立たねばならない。したがってすべての根$\alpha$で$f'(\alpha) \ne 0$ならば$\alpha_1, \dots, \alpha_n$に重複は一切なく、$f(X)$は$L$内にちょうど$n$個の相異なる根を持つ。

**(3)** まず整数としての二項係数$\binom{p}{k} = \frac{p!}{k!(p - k)!}$（$1 \le k \le p - 1$）を考える。整理すると$k!(p - k)!\binom{p}{k} = p!$であり、左辺は$p$を素因数に持つ右辺と等しいので$p \mid k!(p - k)!\binom{p}{k}$である。ここで$k!(p - k)!$は$1$以上$p - 1$以下の整数の積であり、素数$p$は$1 \le j \le p - 1$のどの整数も割り切らないから、<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref--> (2)（ユークリッドの補題）より$p \nmid k!(p - k)!$である。再びユークリッドの補題を適用すれば、$p \mid \binom{p}{k}$が確定する。

次に標数$p = \operatorname{char}(R)$の可換環$R$において、環準同型$\iota(n) = n\cdot 1_R$は$\iota(p) = 0_R$を満たす。可換環$R$の任意の$2$元$x, y$と任意の$n \in \mathbb{N}$に対して二項定理

$$
(x + y)^n = \sum_{k=0}^n \binom{n}{k} x^{n - k} y^k
$$

が成り立つことは、パスカルの恒等式$\binom{n}{k - 1} + \binom{n}{k} = \binom{n + 1}{k}$を用いた$n$に関する数学的帰納法によって整数環$\mathbb{Z}$とまったく同じ計算で確かめられる（ここで係数$\binom{n}{k}$は$R$における$\iota\bigl(\binom{n}{k}\bigr)$倍を意味する）。$n = p$のとき、$1 \le k \le p - 1$の中間項の係数$\binom{p}{k}$はすべて$p$の倍数であるため、$R$の中で$\iota\bigl(\binom{p}{k}\bigr) = 0_R$となって消滅し、両端の$k = 0,\ k = p$だけが残る：

$$
(x + y)^p = x^p + y^p.
$$

さらに任意の非負整数$m \in \mathbb{Z}_{\ge 0}$に対して$(x + y)^{p^m} = x^{p^m} + y^{p^m}$が成り立つことを$m$に関する帰納法で示す。$m = 0$のときは$(x + y)^1 = x^1 + y^1$で明らかである。ある$m \ge 0$で成立すると仮定すると、$p^{m+1} = (p^m) \cdot p$と指数法則より

$$
\begin{aligned}
(x + y)^{p^{m+1}}
&= \bigl((x + y)^{p^m}\bigr)^p \\
&= (x^{p^m} + y^{p^m})^p \\
&= (x^{p^m})^p + (y^{p^m})^p = x^{p^{m+1}} + y^{p^{m+1}}
\end{aligned}
$$

となり、すべての$m \in \mathbb{Z}_{\ge 0}$で成立する。最後に$(-x)^{p^m} = (-1_R)^{p^m} x^{p^m}$について、$p = 2$のときは標数$2$より$1_R + 1_R = 0_R$すなわち$-1_R = 1_R$ゆえ$(-1_R)^{2^m} = 1_R = -1_R$であり、奇素数$p \ge 3$のときはすべての$m \ge 0$で$p^m$が奇数ゆえ$(-1_R)^{p^m} = -1_R$である。したがって常に$(-x)^{p^m} = -x^{p^m}$が成り立つ。$\blacksquare$

これで分解体・形式微分・$p^m$乗の加法性という$3$つの道具が揃った。次節では、一意性の構成にも直結する**乗法群$F^\times$の巡回性**を証明する。

---

<a id="sec-27-2"></a>
## §27.2 乗法群の巡回性

::: prereq
### 整数のベズーの等式 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
整数$k, d$の最大公約数$g = \gcd(k, d)$を表すベズーの等式$ku + dv = g$。

### 多項式の根の個数上界 | <!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->
体上の$d$次非零多項式$X^d - 1_F$が持つ根は高々$d$個であること。

### 有限体上の$a^{q - 1} = 1_F$ | <!--ref:finite-fields#prop-27-1|§{n}.1 命題 {n}.1-->[§27.1 命題 27.1](#prop-27-1)<!--/ref-->
位数$q = \#F$の有限体$F$のすべての非零元$a \in F^\times$が$a^{q - 1} = 1_F$を満たすこと。
:::

ここでいったん、多項式$X^{p^r} - X$へ進む前に、もう$1$つの主役である**乗法群$F^\times$の巡回性**を先に手に入れておこう。実はこの巡回性は「任意の有限体$F$」に対して一意性を仮定することなく証明でき、しかも一意性（同型写像の構成）と任意次数の既約多項式の存在の両方で決定的な役割を果たす！

少しだけ基本用語を整理しよう。要素数$N := q - 1$の有限体非零元群$F^\times$の元$x \in F^\times$をとる。$x^0 := 1_F,\ x^1, x^2, \dots, x^N$という$N + 1$個のべき乗はいずれも$F^\times$に属するため、鳩の巣原理によって必ずどこかで一致$x^i = x^j$（$0 \le i < j \le N$）が起き、両辺に$x^{-i}$を掛けて$x^{j - i} = 1_F$となる正整数$j - i \in \mathbb{N}$が存在する。そこで$x^d = 1_F$を満たす**最小の正整数**$d \in \mathbb{N}$を、元$x$の乗法群$F^\times$における**乗法位数**（multiplicative order、あるいは単に位数）と呼んで$\operatorname{ord}_{F^\times}(x)$（文脈が明らかなときは$\operatorname{ord}(x)$）と記す<!--mn:mn-27-3-->。元$g \in F^\times$のべき乗全体$\langle g \rangle := \{g^k : k \in \mathbb{Z}\}$が$F^\times$全体に一致するとき、$F^\times$は$g$によって生成される**巡回群**（cyclic group）であるといい、$g$を$F^\times$の**原始元**（primitive element、素体$\mathbb{F}_p$では**原始根** primitive root）という。

::: margin mn-27-3 | 記号の区別 | 元$x$の乗法群$F^\times$における乗法位数
<!--ch:argument-products-->[第9章](./ch09-argument-principle-and-rouche.md)<!--/ch-->では有理型関数$f$の点$a$における零点・極の位数を$\operatorname{ord}_a(f)$と書きましたが、本章の$\operatorname{ord}_{F^\times}(x)$（文脈固定時は$\operatorname{ord}(x)$）は有限乗法群の元$x$に対して$x^d = 1$となる最小の正整数$d$を表す別概念です。また、各約数$d$に対して位数$d$の元の個数を数える記号には、<!--ch:prime-map-->[第2章](./ch02-chebyshev-and-prime-error.md)<!--/ch-->以来のチェビシェフ関数$\psi(x)$との衝突を避けるため$N_{F^\times}(d)$を用います。
:::

<a id="lem-27-2"></a>
> **補題 27.2（任意の有限体$F$における乗法群$F^\times$の巡回性）**
> 位数$q = \#F$の任意の有限体$F$について、その乗法群$F^\times$（要素数$q - 1$）は次の性質を満たす。
>
> 1. **位数の整除性とべき乗の位数**
>    任意の$x \in F^\times$の乗法位数$d := \operatorname{ord}_{F^\times}(x)$について、整数$m \in \mathbb{Z}$が$x^m = 1_F$を満たすことと$d \mid m$は同値である（とくに<!--ref:finite-fields#prop-27-1|命題 {n}.1-->[命題 27.1](#prop-27-1)<!--/ref--> (3)より$x^{q - 1} = 1_F$ゆえ$d \mid (q - 1)$である）。また$1_F, x, x^2, \dots, x^{d - 1}$はすべて相異なる$d$個の元からなり、任意の整数$k \in \mathbb{Z}$に対して
>
>    $$
>    \operatorname{ord}_{F^\times}(x^k) = \frac{d}{\gcd(k, d)}
>    $$
>
>    が成り立つ（$\gcd(0, d) := d$と約束する）。とくに$\operatorname{ord}_{F^\times}(x^k) = d \iff \gcd(k, d) = 1$である。
> 2. **位数$d$の元の個数公式と巡回性**
>    $q - 1$の各正の約数$d \mid (q - 1)$に対して、$F^\times$内でちょうど乗法位数$d$を持つ元の個数を
>
>    $$
>    N_{F^\times}(d) := \#\bigl\{x \in F^\times : \operatorname{ord}_{F^\times}(x) = d\bigr\}
>    $$
>
>    とおくとき、オイラーのトーシェント関数$\varphi(d) := \#\{1 \le k \le d : \gcd(k, d) = 1\}$を用いて
>
>    $$
>    N_{F^\times}(d) = \varphi(d) \qquad \bigl(\forall d \mid (q - 1)\bigr)
>    $$
>
>    が成り立つ。とくに$d = q - 1$ととれば$N_{F^\times}(q - 1) = \varphi(q - 1) \ge 1$であるから、**$F^\times$は位数$q - 1$の巡回群であり、ちょうど$\varphi(q - 1)$個の原始元を持つ**。

**証明.** **(1)** 整数$m \in \mathbb{Z}$を$d$で割って$m = q_0 d + r_0$（$0 \le r_0 < d$）と書く。すると$x^m = (x^d)^{q_0} x^{r_0} = 1_F^{q_0} x^{r_0} = x^{r_0}$である。もし$d \mid m$なら$r_0 = 0$ゆえ$x^m = 1_F$であり、逆に$x^m = 1_F$なら$x^{r_0} = 1_F$となる。ここで$1 \le r_0 < d$だと$d$が$x^t = 1_F$となる最小の正整数であることに反するため$r_0 = 0$、すなわち$d \mid m$である。とくに<!--ref:finite-fields#prop-27-1|命題 {n}.1-->[命題 27.1](#prop-27-1)<!--/ref--> (3)より$x^{q - 1} = 1_F$ゆえ$d \mid (q - 1)$である。また$0 \le i < j \le d - 1$で$x^i = x^j$となれば$x^{j - i} = 1_F$かつ$1 \le j - i < d$となり$d$の最小性に反するため、$1_F, x, \dots, x^{d - 1}$は相異なる$d$個の元からなる（さらに$x^m = x^{r_0}$ゆえ$\langle x\rangle = \{1_F, x, \dots, x^{d-1}\}$、つまり$\#\langle x\rangle = d$である）。

次に$k \in \mathbb{Z}$と$g := \gcd(k, d)$（$k = 0$なら$g = d$、以下$k \ne 0$も含めて扱う）に対して$m' := \operatorname{ord}_{F^\times}(x^k)$とおく。まず$(x^k)^{d/g} = (x^d)^{k/g} = 1_F^{k/g} = 1_F$であるから、いま示した整除性により$m' \mid \frac{d}{g}$である。逆に$1_F = (x^k)^{m'} = x^{k m'}$より$d \mid k m'$、すなわちある整数$t$で$k m' = d t$となる。両辺を$g = \gcd(k, d)$で割ると$\frac{k}{g} m' = \frac{d}{g} t$を得る。ここで<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref--> (1)のベズーの等式より$k u + d v = g$を満たす整数$u, v \in \mathbb{Z}$が存在し、両辺を$g$で割ると$\frac{k}{g} u + \frac{d}{g} v = 1$を得る。この両辺に$m'$を掛けて$\frac{k}{g} m' = \frac{d}{g} t$を代入すると

$$
m' = \left(\frac{k}{g} m'\right) u + \frac{d}{g} m' v = \frac{d}{g}(t u + m' v)
$$

となるため、$\frac{d}{g}$の素数性を仮定せずに$\frac{d}{g} \mid m'$が直ちに従う。正整数同士の相互整除より$m' = \frac{d}{g} = \frac{d}{\gcd(k, d)}$が証明された（$k = 0$のときも$m' = \operatorname{ord}(1_F) = 1 = d/d$で成立する）。

**(2)** まず任意の正整数$N \in \mathbb{N}$に対して$\sum_{d \mid N} \varphi(d) = N$（<!--ex:arithmetic-abel#exr-1-1|第{n}章 問題 {n}.1-->[第1章 問題 1.1](../exercises/ex01.md#exr-1-1)<!--/ex--> (1)）が成り立つことを本編内で確かめておく。$1 \le a \le N$の各整数$a$を$g := \gcd(a, N)$（$N$の正の約数）ごとに分類すると、$a = gb$（$1 \le b \le N/g$）において$\gcd(gb, N) = g \iff \gcd(b, N/g) = 1$が成り立つ（実際、$g$で割った最大公約数のベズー等式による）。ゆえに$\gcd(a, N) = g$を満たす$a$はちょうど$\varphi(N/g)$個あり、$d := N/g$も$N$の正の約数をくまなく動くため

$$
N = \sum_{g \mid N} \varphi\left(\frac{N}{g}\right) = \sum_{d \mid N} \varphi(d)
$$

が成り立つ。

さて$N := q - 1$とおき、任意の正の約数$d \mid N$に対して**$N_{F^\times}(d) \le \varphi(d)$**となることを証明しよう<!--mn:mn-27-4-->。もし$N_{F^\times}(d) = 0$ならば$\varphi(d) \ge 1 > 0$ゆえ不等式$N_{F^\times}(d) \le \varphi(d)$は自明に成り立つ。そこで$N_{F^\times}(d) \ge 1$とし、$\operatorname{ord}_{F^\times}(x) = d$を満たす元$x \in F^\times$を$1$つ固定する。(1)より$1_F, x, x^2, \dots, x^{d - 1}$は相異なる$d$個の元であり、しかも各$0 \le k \le d - 1$に対して$(x^k)^d = (x^d)^k = 1_F^k = 1_F$を満たす。したがって多項式$X^d - 1_F \in F[X]$は$F$内にすでに相異なる$d$個の根$1_F, x, \dots, x^{d - 1}$を持っている。

::: margin mn-27-4 | 証明の心臓部 | $N_{F^\times}(d) \le \varphi(d)$となることを証明しよう
ここでは$F^\times$が可換群であるだけでなく、「**体$F$の部分集合である**」という事実を決定的に使います。実際、体ではない環$\mathbb{Z}/8\mathbb{Z}$の単元群$(\mathbb{Z}/8\mathbb{Z})^\times = \{\overline{1}, \overline{3}, \overline{5}, \overline{7}\}$で考えると、$d = 2$に対して$X^2 - \overline{1}$の根が$4$個（$\overline{1}$のほかに位数$2$の元が$\overline{3}, \overline{5}, \overline{7}$の$3$個）現れて$N(2) = 3 > \varphi(2) = 1$となり、巡回群になりません。体の中では$X^d - 1$の根が高々$d$個に限られるため、位数$d$の元が$1$つの巡回部分群$\langle x\rangle$の外に漏れ出す余地がないのです。
:::

ところが<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)により、体$F$上で$d$次多項式$X^d - 1_F$は$F$内に**高々$d$個の根しか持ち得ない**！ 一方、$F^\times$の元のうち乗法位数$d$を持つ任意の元$y$は$y^d = 1_F$を満たすから、$X^d - 1_F$の根でなければならない。よって乗法位数$d$の元はすべて集合$\langle x\rangle = \{1_F, x, \dots, x^{d - 1}\}$の中に収まっている。そして(1)より$x^k$（$0 \le k \le d - 1$、あるいは$1 \le k \le d$と添字をずらしても同じ）が乗法位数$d$を持つための必要十分条件は$\gcd(k, d) = 1$であるから、$N_{F^\times}(d)$はちょうど$\#\{1 \le k \le d : \gcd(k, d) = 1\} = \varphi(d)$に等しい！

以上により、すべての正の約数$d \mid (q - 1)$について$N_{F^\times}(d) \le \varphi(d)$（$N_{F^\times}(d) \ge 1$なら等号、$0$なら厳密に$<$）が成り立つことが分かった。ところが$F^\times$の各元は必ず(1)により$q - 1$のただ$1$つの正の約数$d$を乗法位数として持つため、元の個数を位数ごとに足し上げると

$$
\sum_{d \mid (q - 1)} N_{F^\times}(d) = \#F^\times = q - 1 = \sum_{d \mid (q - 1)} \varphi(d)
$$

となる。非負の差$\varphi(d) - N_{F^\times}(d) \ge 0$の総和が$0$であるから、**すべての正の約数$d \mid (q - 1)$に対して等号$N_{F^\times}(d) = \varphi(d)$が成り立たねばならない**！ とくに$d = q - 1$では$N_{F^\times}(q - 1) = \varphi(q - 1) \ge 1$であり（$\gcd(1, q - 1) = 1$ゆえ常に$\varphi(q - 1) \ge 1$）、少なくとも$1$つの元$g \in F^\times$が$\operatorname{ord}_{F^\times}(g) = q - 1$を満たす。このとき$\langle g\rangle = \{1_F, g, \dots, g^{q - 2}\} \subseteq F^\times$は相異なる$q - 1$個の元からなり、$\#F^\times = q - 1$と一致するため$F^\times = \langle g\rangle$、すなわち$F^\times$は巡回群である。$\blacksquare$

これで任意の有限体の乗法群が巡回群であることが確立した。いよいよ次節で有限体の存在・一意性・既約多項式の存在を一気に証明する。

---

<a id="sec-27-3"></a>
## §27.3 有限体の存在と一意性

::: prereq
### 準同型定理・根の個数上界・単項生成元と剰余体 | <!--ref:polynomial-rings#prop-26-1|第{n}章 §{n}.2 命題 {n}.1-->[第26章 §26.2 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref-->・<!--ref:polynomial-rings#lem-26-2|§{n}.3 補題 {n}.2-->[§26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:polynomial-rings#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref-->
環の準同型定理、多項式の根の個数上界、$\mathbb{F}[T]$の非零イデアルがただ$1$つのモニック生成元を持つこと、および既約多項式$P$による剰余体$\mathbb{F}[T]/(P(T))$の要素数公式。

### 有限体の標数・分解体・形式微分・$p^m$乗公式 | <!--ref:finite-fields#prop-27-1|§{n}.1 命題 {n}.1-->[§27.1 命題 27.1](#prop-27-1)<!--/ref-->・<!--ref:finite-fields#lem-27-1|補題 {n}.1-->[補題 27.1](#lem-27-1)<!--/ref-->
有限体が素体$\mathbb{F}_p$を含むこと、$X^q - X$の分解、および分解体・形式微分による単純根判定・$(x + y)^{p^m} = x^{p^m} + y^{p^m}$。

### 乗法群の巡回性 | <!--ref:finite-fields#lem-27-2|§{n}.2 補題 {n}.2-->[§27.2 補題 27.2](#lem-27-2)<!--/ref-->
位数$q = \#F$の任意の有限体$F$において乗法群$F^\times$が巡回群であり、各約数$d \mid (q - 1)$に対し位数$d$の元がちょうど$\varphi(d)$個存在すること。
:::

いよいよ本章の頂点である主定理に辿り着いた！ 命題 27.1、補題 27.1、補題 27.2 を1つに結び合わせることで、有限体$\mathbb{F}_q$の**存在**・**同型を除く一意性**・**乗法群の巡回性と最小多項式表示**・**任意次数の既約多項式の存在**という$4$本の柱が、一切の循環なく同時に立ち上がる。

<a id="thm-27-1"></a>
> **定理 27.1（有限体$\mathbb{F}_q$の存在・同型を除く一意性・乗法群の巡回性と任意次数の既約多項式の存在）**
> 1. **有限体の存在（素体上および任意の有限体上の拡大）**
>    任意の素数$p \in \mathcal{P}$と任意の正整数$r \in \mathbb{N}$に対して、要素数$q = p^r$の体が存在する。
>    より一般に、要素数$q = p^r$の任意の有限体$K$と任意の正整数$n \in \mathbb{N}$に対して、$K$を部分体として含む要素数$q^n$の拡大体$E_n \supseteq K$が存在する。
> 2. **乗法群の巡回性と原始元の最小多項式表示**
>    要素数$q = p^r$の任意の有限体$F$について、その乗法群$F^\times$は位数$q - 1$の巡回群である（原始元はちょうど$\varphi(q - 1)$個存在する）。
>    さらに任意の原始元$\gamma \in F^\times$（$F^\times = \langle\gamma\rangle$）をとると、代入環準同型$\mathrm{ev}_\gamma\colon \mathbb{F}_p[T] \to F$（$f(T) \mapsto f(\gamma)$）は全射であり、その核$\ker(\mathrm{ev}_\gamma) = (P(T))$の一意なモニック生成元$P(T) \in \mathbb{F}_p[T]$は次数$r$の既約多項式であって$P(T) \mid (T^q - T)$を満たし、誘導写像
>
>    $$
>    \begin{aligned}
>    \overline{\mathrm{ev}}_\gamma\colon \mathbb{F}_p[T]/(P(T)) &\xrightarrow{\sim} F, \\
>    f(T) + (P(T)) &\mapsto f(\gamma)
>    \end{aligned}
>    $$
>
>    は体同型を与える。
> 3. **同型を除く一意性**
>    同じ要素数$q = p^r$を持つ任意の$2$つの有限体$F_1, F_2$は互いに同型である：$F_1 \cong F_2$。したがって各素数べき$q = p^r$に対して要素数$q$の有限体は同型を除きただ$1$つ定まり、これを**$\mathbb{F}_q$**と記す。
> 4. **任意次数の既約多項式の存在**
>    任意の有限体$\mathbb{F}_q$（$q = p^r$）と任意の正整数$n \in \mathbb{N}$に対して、$\mathbb{F}_q[T]$には次数$n$のモニック既約多項式が少なくとも$1$つ存在する。

**証明.** **(1)** まず素数$p \in \mathcal{P}$と$r \in \mathbb{N}$を固定し、$q := p^r$とおく。素体$\mathbb{F}_p$上の多項式$F(X) := X^q - X \in \mathbb{F}_p[X]$を考える。<!--ref:finite-fields#lem-27-1|補題 {n}.1-->[補題 27.1](#lem-27-1)<!--/ref--> (1)を$K = \mathbb{F}_p$と$F(X)$に適用すると、拡大体$L \supseteq \mathbb{F}_p$が存在して、$L[X]$において$F(X)$は$1$次式の積に完全分解される。この$L$の標数は$\mathbb{F}_p \subseteq L$より$\operatorname{char}(L) = p$である。ここで$F(X)$の形式微分を$L[X]$で計算すると、$q = p^r$は$p$の倍数（$p^r\cdot 1_L = 0_L$）であるから、

$$
F'(X) = q\cdot X^{q - 1} - 1_L = -1_L \ne 0_L
$$

となり、$F'(X)$は定数$-1_L$であって零にはならない<!--mn:mn-27-5-->。よって<!--ref:finite-fields#lem-27-1|補題 {n}.1-->[補題 27.1](#lem-27-1)<!--/ref--> (2)より$F(X) = X^q - X$の根はすべて単純根であり、$L$内に**ちょうど$q = p^r$個の相異なる根**を持つ。

::: margin mn-27-5 | 証明の仕掛け | 定数$-1_L$であって零にはならない
多項式$X^{p^r} - X$では、先頭の項$X^{p^r}$が標数$p$の微分で丸ごと消えて定数$-1$だけが残るため、$F(X)$と$F'(X)$が共通根を持つ余地がありません。その結果、分解体$L$の中で$p^r$個の根が$1$つも重ならずに並ぶ（根の単純性）ことが保証されます。
:::

そこで根の集合

$$
E := \{x \in L : x^q = x\}
$$

とおくと、$\#E = p^r$である。

次に$E$が$L$の部分体になること（根の閉性）を確かめる。$0_L^q = 0_L$かつ$1_L^q = 1_L$ゆえ$0_L, 1_L \in E$である。任意の$x, y \in E$（すなわち$x^q = x$かつ$y^q = y$）をとると、$\operatorname{char}(L) = p$と$q = p^r$に対して<!--ref:finite-fields#lem-27-1|補題 {n}.1-->[補題 27.1](#lem-27-1)<!--/ref--> (3)を適用すれば、

$$
\begin{aligned}
(x + y)^q &= x^q + y^q = x + y, \\
(-x)^q &= -x^q = -x, \\
(xy)^q &= x^q y^q = xy
\end{aligned}
$$

が成り立つため、$x + y,\ -x,\ x - y = x + (-y),\ xy$はすべて$E$に属する。さらに$x \in E \setminus \{0_L\}$ならば$L$内の逆元$x^{-1} \in L^\times$について$(x^{-1})^q = (x^q)^{-1} = x^{-1}$となるから$x^{-1} \in E$である。こうして$E$は$L$の部分体であり、とくに体であって$\#E = q = p^r$を満たす！

後半の一般化もまったく同様である。要素数$q = p^r$の有限体$K$と$n \in \mathbb{N}$をとり、$K[X]$内の多項式$G(X) := X^{q^n} - X$の分解体$L_n \supseteq K$（<!--ref:finite-fields#lem-27-1|補題 {n}.1-->[補題 27.1](#lem-27-1)<!--/ref--> (1)）をとる。$K \subseteq L_n$ゆえ$\operatorname{char}(L_n) = p$であり、$q^n = p^{rn}$は$p$の倍数なので$G'(X) = -1_{L_n} \ne 0_{L_n}$、したがって根集合$E_n := \{x \in L_n : x^{q^n} = x\}$はちょうど$q^n$個の元からなり、$p^{rn}$乗の加法性と逆元閉性（<!--ref:finite-fields#lem-27-1|補題 {n}.1-->[補題 27.1](#lem-27-1)<!--/ref--> (3)）から$L_n$の部分体になる。最後に$K \subseteq E_n$を確かめよう：<!--ref:finite-fields#prop-27-1|命題 {n}.1-->[命題 27.1](#prop-27-1)<!--/ref--> (3)よりすべての$a \in K$で$a^q = a$が成り立つから、$k \in \mathbb{N}$に関する帰納法で$a^{q^k} = (a^{q^{k-1}})^q = a^q = a$、とくに$k = n$で$a^{q^n} = a$となる。ゆえに$K \subseteq E_n$であり、$E_n$は$K$を部分体として含む要素数$q^n$の拡大体である。

**(2)** 要素数$q = p^r$の任意の有限体$F$に対して、<!--ref:finite-fields#lem-27-2|補題 {n}.2-->[補題 27.2](#lem-27-2)<!--/ref--> (2)より$F^\times$は位数$q - 1$の巡回群であり、原始元はちょうど$\varphi(q - 1)$個存在する。また<!--ref:finite-fields#prop-27-1|命題 {n}.1-->[命題 27.1](#prop-27-1)<!--/ref--> (2)より$F$は素体$\mathbb{F}_p$を部分体として含むから、任意の原始元$\gamma \in F^\times$をとって代入環準同型

$$
\begin{aligned}
\mathrm{ev}_\gamma\colon \mathbb{F}_p[T] &\to F, \\
\mathrm{ev}_\gamma\bigl(f(T)\bigr) &:= f(\gamma)
\end{aligned}
$$

を考えることができる。$F^\times = \langle\gamma\rangle = \{1_F, \gamma, \dots, \gamma^{q - 2}\}$であり、$0_F = \mathrm{ev}_\gamma(0),\ \gamma^k = \mathrm{ev}_\gamma(T^k)$であるから、$\mathrm{ev}_\gamma$は**全射**である。

したがって環の準同型定理（<!--ref:polynomial-rings#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref--> (1)）により、$\ker(\mathrm{ev}_\gamma)$は$\mathbb{F}_p[T]$のイデアルであり、$\mathbb{F}_p[T]/\ker(\mathrm{ev}_\gamma) \cong F$となる。$\mathbb{F}_p[T]$は無限集合で$F$は有限集合ゆえ$\ker(\mathrm{ev}_\gamma) \ne (0)$であり、<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (3)によって$\ker(\mathrm{ev}_\gamma) = (P(T))$となるただ$1$つのモニック多項式$P(T) \in \mathbb{F}_p[T]$（$1_F \ne 0_F$ゆえ$\deg P \ge 1$）が存在する。商環$\mathbb{F}_p[T]/(P(T)) \cong F$が体であることから<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)によって$P(T)$は$\mathbb{F}_p[T]$の**既約多項式**であり、さらに両側の要素数を比較すると<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)より$p^{\deg P} = \#\bigl(\mathbb{F}_p[T]/(P(T))\bigr) = \#F = p^r$ゆえ**$\deg P = r$**が確定する。最後に<!--ref:finite-fields#prop-27-1|命題 {n}.1-->[命題 27.1](#prop-27-1)<!--/ref--> (3)から$\gamma^q - \gamma = 0_F$すなわち$T^q - T \in \ker(\mathrm{ev}_\gamma) = (P(T))$であるから、$P(T) \mid (T^q - T)$が成り立つ。

**(3)** 同じ要素数$q = p^r$を持つ$2$つの有限体$F_1, F_2$を任意にとる。まず(2)を$F_1$に適用し、$F_1^\times$の原始元$\gamma \in F_1^\times$をとることで、次数$r$のモニック既約多項式$P(T) \in \mathbb{F}_p[T]$であって$\overline{\mathrm{ev}}_\gamma\colon \mathbb{F}_p[T]/(P(T)) \xrightarrow{\sim} F_1$かつ$P(T) \mid (T^q - T)$を満たすものを得る。すなわち$\mathbb{F}_p[T]$内で

$$
T^q - T = P(T) Q(T) \qquad \bigl(Q(T) \in \mathbb{F}_p[T],\ \deg Q = q - r\bigr)
$$

が成り立つ。一方、<!--ref:finite-fields#prop-27-1|命題 {n}.1-->[命題 27.1](#prop-27-1)<!--/ref--> (2)より$F_2$もまた素体$\mathbb{F}_p$を部分体として含むため、上の多項式等式は$F_2[T]$内の等式としてもそのまま成立する。

ここで<!--ref:finite-fields#prop-27-1|命題 {n}.1-->[命題 27.1](#prop-27-1)<!--/ref--> (3)を$F_2$に適用すると、$F_2$の**すべての元$b \in F_2$**（全部で$q$個！）が$b^q - b = 0$、すなわち$P(b)Q(b) = 0$を満たす。他方、<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)より次数$q - r$の非零多項式$Q(T)$は体$F_2$内に高々$q - r$個の根しか持てない。$r \ge 1$ゆえ$q > q - r$であるから、$Q(\beta) \ne 0$となる元をとれば、積$P(\beta)Q(\beta) = 0$なので整域性より**$P(\beta) = 0$を満たす元$\beta \in F_2$が少なくとも$1$つ存在する**<!--mn:mn-27-6-->（実は$Q$の根が$F_2$内に高々$q - r$個しかないため$P$の根が少なくとも$r$個あり、<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)の次数上界から高々$r$個でもあるのでちょうど$r$個存在する）。

::: margin mn-27-6 | 証明の核心 | $P(\beta) = 0$を満たす元$\beta \in F_2$が少なくとも$1$つ存在する
この段階で$F_2$に「$P(T)$の根$\beta$が見つかる」ことこそが、$F_1$と$F_2$を繋ぐ橋です。$P$は既約なので単項イデアル$(P(T))$は極大イデアルであり、$P(\beta) = 0$を満たす代入準同型$\mathrm{ev}_\beta\colon \mathbb{F}_p[T] \to F_2$の核は$(P(T))$を含む真イデアルとして$(P(T))$そのものに一致せざるを得ません。こうして$F_1 \cong \mathbb{F}_p[T]/(P(T))$のコピーが$F_2$の中へ単射に埋め込まれ、有限要素数$q = q$の比較だけで同型が完成します。
:::

そこでこの$\beta \in F_2$を用いて代入環準同型$\mathrm{ev}_\beta\colon \mathbb{F}_p[T] \to F_2$（$f(T) \mapsto f(\beta)$）を作る。$P(\beta) = 0$ゆえ$(P(T)) \subseteq \ker(\mathrm{ev}_\beta)$であり、また$\mathrm{ev}_\beta(1) = 1_{F_2} \ne 0_{F_2}$ゆえ$\ker(\mathrm{ev}_\beta) \ne \mathbb{F}_p[T]$である。ところが$P(T)$は既約多項式なので、<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)により$(P(T))$は$\mathbb{F}_p[T]$の**極大イデアル**である！ したがって極大性の定義そのものから$\ker(\mathrm{ev}_\beta) = (P(T))$が強制される。

ゆえに準同型定理（<!--ref:polynomial-rings#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref--> (1)）によって、誘導写像

$$
\begin{aligned}
\overline{\mathrm{ev}}_\beta\colon \mathbb{F}_p[T]/(P(T)) &\to F_2, \\
f(T) + (P(T)) &\mapsto f(\beta)
\end{aligned}
$$

は**単射**な環準同型になる。しかも始域$\mathbb{F}_p[T]/(P(T))$の要素数は$p^{\deg P} = p^r = q$であり、終域$F_2$の要素数もまた$q$であるから、同じ有限個数の集合間の単射として$\overline{\mathrm{ev}}_\beta$は自動的に全単射（体同型）になる！ したがって合成$\overline{\mathrm{ev}}_\beta \circ (\overline{\mathrm{ev}}_\gamma)^{-1}\colon F_1 \xrightarrow{\sim} F_2$は体同型であり、同じ位数$q$の有限体は同型を除きただ$1$通りに決まる。

**(4)** 任意の有限体$\mathbb{F}_q$（$q = p^r$）と任意の正整数$n \in \mathbb{N}$を固定する。(1)の後半により、$\mathbb{F}_q$を部分体として含む要素数$q^n$の拡大体$E_n \supseteq \mathbb{F}_q$が存在する。<!--ref:finite-fields#lem-27-2|補題 {n}.2-->[補題 27.2](#lem-27-2)<!--/ref--> (2)を有限体$E_n$に適用すると、乗法群$E_n^\times$は巡回群であるから原始元$\eta \in E_n^\times$（$E_n^\times = \langle\eta\rangle$）がとれる。そこで今度は基礎体を$\mathbb{F}_q$とする代入環準同型

$$
\begin{aligned}
\mathrm{ev}_\eta\colon \mathbb{F}_q[T] &\to E_n, \\
\mathrm{ev}_\eta\bigl(f(T)\bigr) &:= f(\eta)
\end{aligned}
$$

を考えると、$E_n = \{0\} \cup \{1, \eta, \dots, \eta^{q^n - 2}\}$ゆえ$\mathrm{ev}_\eta$は全射である。$\mathbb{F}_q[T]$は無限集合で$E_n$は有限集合なので$\ker(\mathrm{ev}_\eta) \ne (0)$であり、<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (3)からただ$1$つのモニック多項式$P_n(T) \in \mathbb{F}_q[T]$（$\deg P_n \ge 1$）によって$\ker(\mathrm{ev}_\eta) = (P_n(T))$と書ける。準同型定理（<!--ref:polynomial-rings#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref--> (1)）より$\mathbb{F}_q[T]/(P_n(T)) \cong E_n$は体となるから、<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)により$P_n(T)$は$\mathbb{F}_q[T]$の**既約多項式**であり、さらに両側の要素数を比較すると

$$
q^{\deg P_n} = \#\bigl(\mathbb{F}_q[T]/(P_n(T))\bigr) = \#E_n = q^n
$$

となる（$q \ge 2$ゆえ$q^d$は$d$に関して狭義単調増加）。よって$\deg P_n = n$であり、$\mathbb{F}_q[T]$における次数$n$のモニック既約多項式の存在が一切の循環なしに証明された。$\blacksquare$

定理 27.1 の中身を自分の手で触って確かめるため、一貫した例である$\mathbb{F}_4$と、初学者が陥りやすい落とし穴を見せてくれる$\mathbb{F}_9$の$2$つの例を具体的に計算してみよう。

**具体例 1（$\mathbb{F}_4$における定理 27.1 の全ステップ確認）**
<!--ref:polynomial-rings#sec-26-4|第{n}章 §{n}.4-->[第26章 §26.4](./ch26-ideals-and-polynomial-rings.md#sec-26-4)<!--/ref-->で構成した$\mathbb{F}_4 = \mathbb{F}_2[T]/(T^2 + T + 1) = \{0, 1, \alpha, \alpha + 1\}$（$\alpha^2 = \alpha + 1$）について、$\mathbb{F}_4^\times = \{1, \alpha, \alpha + 1\}$は位数$3$の群である。$\alpha^1 = \alpha,\ \alpha^2 = \alpha + 1,\ \alpha^3 = 1$であるから$\operatorname{ord}(\alpha) = 3$、同様に$(\alpha + 1)^1 = \alpha + 1,\ (\alpha + 1)^2 = \alpha,\ (\alpha + 1)^3 = 1$ゆえ$\operatorname{ord}(\alpha + 1) = 3$であり、位数$3$の元が$\varphi(3) = 2$個、位数$1$の元（$1$）が$\varphi(1) = 1$個で、合計$2 + 1 = 3$となって補題 27.2 にぴったり一致している。さらに$\mathbb{F}_4[X]$の中で$X^4 - X$を因数分解すると（標数$2$では$-a = +a$）、

$$
\begin{aligned}
X^4 - X
&= X(X - 1)(X^2 + X + 1) \\
&= X(X - 1)(X - \alpha)(X - (\alpha + 1))
\end{aligned}
$$

となり、命題 27.1 (3)および定理 27.1 (2)の分解式$P(X) \mid (X^4 - X)$が具体的な式として目の前に現れる。

**具体例 2（重要な落とし穴：既約多項式の根であっても原始元とは限らない）**
次に素数$p = 3$、$r = 2$（$q = 9$）の例$\mathbb{F}_9$を見てみよう。$\mathbb{F}_3 = \{0, 1, 2\}$（$2 = -1$）の上で$P_1(T) = T^2 + 1$を考えると、$P_1(0) = 1,\ P_1(1) = 2,\ P_1(2) = 5 = 2 \ne 0$なので$P_1(T)$は$\mathbb{F}_3[T]$上の既約多項式である。したがって（ただし$\omega := T + (T^2 + 1)$、$\omega^2 = -1 = 2$とおく）

$$
\mathbb{F}_9 := \mathbb{F}_3[T]/(T^2 + 1) = \{a + b\omega : a, b \in \mathbb{F}_3\}
$$

は要素数$9$の体である。しかしここで**$\omega$が乗法群$\mathbb{F}_9^\times$（位数$8$）の原始元になると早合点してはいけない**！ 実際に$\omega$のべき乗を計算すると

$$
\begin{aligned}
\omega^1 &= \omega, \\
\omega^2 &= -1 = 2, \\
\omega^3 &= -\omega = 2\omega, \\
\omega^4 &= (-1)^2 = 1
\end{aligned}
$$

となって$4$乗で$1$に戻ってしまう（$\operatorname{ord}(\omega) = 4 < 8$）！ $\omega$の$\mathbb{F}_3$上の最小多項式$T^2 + 1$の根であっても、$\mathbb{F}_9^\times$全体の生成元（原始元）になるとは限らないのである。

では原始元はどれかといえば、$\gamma := 1 + \omega$のべき乗を計算してみると、

$$
\begin{aligned}
\gamma^1 &= 1 + \omega, \\
\gamma^2 &= 1 + 2\omega + \omega^2 = 2\omega, \\
\gamma^3 &= 2\omega(1 + \omega) = 1 + 2\omega, \\
\gamma^4 &= (\gamma^2)^2 = 4\omega^2 = -1 = 2, \\
\gamma^5 &= 2 + 2\omega, \\
\gamma^6 &= \omega, \\
\gamma^7 &= 2 + \omega, \\
\gamma^8 &= (\gamma^4)^2 = 1
\end{aligned}
$$

となり、$\gamma^4 = 2 \ne 1$かつ$\gamma^8 = 1$ゆえ$\operatorname{ord}(\gamma) = 8$（原始元）である！ この原始元$\gamma$が満たす最小多項式は$\gamma^2 + \gamma + 2 = (2\omega) + (1 + \omega) + 2 = 3 + 3\omega = 0$ゆえ$P_2(T) = T^2 + T + 2 \in \mathbb{F}_3[T]$であり、定理 27.1 (2)の証明通り$\mathbb{F}_3[T]/(T^2 + T + 2) \xrightarrow{\sim} \mathbb{F}_3[T]/(T^2 + 1)$（$T \mapsto 1 + \omega$、あるいは別の根$1 + 2\omega$へ送る写像）という体同型を与える<!--mn:mn-27-7-->。すなわち定理 27.1 (3)の「同型を除き一意」とは、「体としての構造が$1$通り」という意味であって、「$\mathbb{F}_p$上の次数$r$既約多項式が$1$個しかない」とか「同型写像が$1$通りしかない」という意味ではない点にも注意しよう（演習<!--ex:finite-fields#exr-27-1|問題 {n}.1-->[問題 27.1](../exercises/ex27.md#exr-27-1)<!--/ex-->で$\mathbb{F}_9^\times$の$\varphi(8) = 4$個の原始元をすべて求める）。

::: margin mn-27-7 | 落とし穴の整理 | 同型を除き一意
$\mathbb{F}_9$のように、次数$2$のモニック既約多項式自体は$\mathbb{F}_3[T]$に$3$個（$T^2 + 1$, $T^2 + T + 2$, $T^2 + 2T + 2$）存在します。どれを法として選んでも得られる体はすべて$\mathbb{F}_9$に同型になりますが、$T^2 + 1$の根は乗法位数$4$であるのに対し、$T^2 + T + 2$や$T^2 + 2T + 2$の根は乗法位数$8$の原始元になります。また$\mathbb{F}_9$から$\mathbb{F}_9$自身への体同型も恒等写像だけでなく$\omega \mapsto -\omega$が存在します（こうした体の対称性の構造こそが<!--ch:frobenius-orbits-->[第28章](./ch28-frobenius-orbits.md)<!--/ch-->のフロベニウス写像によって統一的に解明されます）。
:::

<a id="fig-27-01"></a>
::: figure fig-27-01 対話型図解 27.1：乗法群$\mathbb{F}_q^\times$の巡回軌道、位数分布$\varphi(d)$、および最小多項式
$\mathbb{F}_4, \mathbb{F}_5, \mathbb{F}_7, \mathbb{F}_8, \mathbb{F}_9$（既定）から有限体を選び、円周上の頂点・選択プルダウン・位数別棒グラフのフィルタを組み合わせて、選んだ元$\beta \in \mathbb{F}_q^\times$のべき乗軌道$1 \to \beta \to \beta^2 \to \cdots \to \beta^k$をステップ$k$のスライダーやボタンで追跡できる。あわせて各約数$d \mid (q - 1)$の実個数$\#\{\operatorname{ord}(x) = d\}$と$\varphi(d)$の一致、および$\beta$の$\mathbb{F}_p$上のモニック最小多項式$m_\beta(X)$が表示される。まずは既定の$\mathbb{F}_9$でクイック比較ボタン「$\omega = T$（位数$4$）」と「$1 + \omega = 1 + T$（位数$8$・原始元）」を切り替え、最小多項式が$X^2 + 1$から$X^2 + X + 2$へ変わることや、$k$を一周期より大きくしたとき2周目が破線で重なる様子を確かめてみよう。さらに$\mathbb{F}_8$へ切り替えると、$q - 1 = 7$が素数であるため$1$以外の全$6$元が原始元になることも一目で観察できる（なお本図解は$5$つの小規模有限体における確認用であり、補題 27.2 および定理 27.1 の一般証明を代替するものではない）。
:::

::: tip ここを覚えておこう（後の章への伏線）：有限体と乗法群の構造が次の世界を動かす
本章で手に入れた$4$つの事実が、そのまま第IV部・第V部・第VI部のエンジンになります。

1. **標数$p$の$p^m$乗公式と次章のフロベニウス写像（<!--ref:finite-fields#lem-27-1|補題 {n}.1-->[補題 27.1](#lem-27-1)<!--/ref--> (3)・<!--ref:finite-fields#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref--> (1)）**
   $(x + y)^p = x^p + y^p$は次章（<!--ch:frobenius-orbits-->[第28章](./ch28-frobenius-orbits.md)<!--/ch-->）で有限体上の自己同型（**フロベニウス写像**$\varphi_p(x) := x^p,\ \mathrm{Frob}_q(x) := x^q$）として定式化され、固定体と軌道の理論を経て<!--ch:curve-models-zeta..stepanov-->[第30章](./ch30-curves-and-closed-points.md)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->の合同ゼータ関数と曲線版リーマン予想の証明を駆動します。
2. **有限体$\mathbb{F}_q$の一意性と任意次数の既約多項式（<!--ref:finite-fields#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref--> (3)(4)）**
   <!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref-->の$\mathbb{F}_q[T]$の一意分解と結びつくことで、<!--ch:zeta-euler-->[第3章](./ch03-zeta-and-euler-product.md)<!--/ch-->のオイラー積（<!--ref:zeta-euler#thm-3-3|定理 {n}.3-->[定理 3.3](./ch03-zeta-and-euler-product.md#thm-3-3)<!--/ref-->）と同様に、<!--ch:frobenius-function-field-->[第29章](./ch29-frobenius-and-polynomial-zeta.md)<!--/ch-->で$\mathbb{F}_q[T]$のゼータ関数をモニック既約多項式にわたるオイラー積へ分解し、次数$d$の既約多項式個数公式と平方根誤差を導く土台になります。
3. **乗法群$\mathbb{F}_q^\times$の巡回性と二次指標（<!--ref:finite-fields#lem-27-2|補題 {n}.2-->[補題 27.2](#lem-27-2)<!--/ref-->・<!--ref:finite-fields#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref--> (2)）**
   奇素数べき$q$の$\mathbb{F}_q^\times$が巡回群であることから、$a \mapsto a^{(q - 1)/2} \in \{1, -1\}$（<!--ex:finite-fields#exr-27-2|問題 {n}.2-->[問題 27.2](../exercises/ex27.md#exr-27-2)<!--/ex--> (2)）が平方元を見分ける**二次指標**$\chi_2$となり、<!--ch:quadratic-twists-auxiliary..stepanov-->[第33章](./ch33-quadratic-twists-and-auxiliary-polynomials.md)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->で曲線$y^2 = f(x)$の有理点個数を評価する直接の道具になり、さらに第V部の<!--ch:dirichlet-characters-->[第37章](./ch37-dirichlet-characters-and-l-functions.md)<!--/ch-->のディリクレ指標の理論とも合流します。
4. **最小多項式による拡大体表示と素数の分解法則（<!--ref:finite-fields#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref--> (2)・<!--ex:finite-fields#exr-27-2|問題 {n}.2-->[問題 27.2](../exercises/ex27.md#exr-27-2)<!--/ex--> (3)）**
   $T^2 + 1 \in \mathbb{F}_p[T]$が$p \equiv 3 \pmod 4$で既約となって$\mathbb{F}_{p^2} \cong \mathbb{F}_p[T]/(T^2 + 1)$を与え、$p \equiv 1 \pmod 4$で異なる$1$次因子の積に分解し、$p = 2$で$(T + 1)^2$と重根を持つ（<!--ref:polynomial-rings#fig-26-01|第{n}章 対話型図解 {n}.1-->[第26章 対話型図解 26.1](./ch26-ideals-and-polynomial-rings.md#fig-26-01)<!--/ref-->）という分岐は、第VI部の<!--ch:number-fields..cm-fields-inert-primes-->[第42章](../outline.md#ch-number-fields)〜[第43章](../outline.md#ch-cm-fields-inert-primes)<!--/ch-->で素数$p$が数体の整数環$\mathcal{O}_K$において不活性・分解・分岐する現象の鏡像です。
:::

---

<a id="sec-27-4"></a>
## §27.4 演習問題

本章の内容を具体例と証明によって定着させるため、以下の$4$問の演習問題を用意した。ヒントと完全な解答は<!--ex:finite-fields|演習問題ページ-->[演習問題ページ](../exercises/ex27.md)<!--/ex-->を参照せよ。

1. **問題 27.1（計算・証明｜★★★）**
   $\mathbb{F}_9 = \mathbb{F}_3[T]/(T^2 + 1)$において生成根$\omega$（位数$4$）と原始元$\gamma = 1 + \omega$（位数$8$）を比較して$\varphi(8) = 4$個の原始元および$\mathbb{F}_3[T]/(T^2 + T + 2) \xrightarrow{\sim} \mathbb{F}_9$の同型写像をすべて決定し、さらに有限体版ウィルソンの定理$\prod_{a \in \mathbb{F}_q^\times} a = -1$とべき乗和の直交消滅公式$\sum_{a \in \mathbb{F}_q^\times} a^k$を証明せよ（<!--ex:finite-fields#exr-27-1|問題 {n}.1-->[問題 27.1](../exercises/ex27.md#exr-27-1)<!--/ex-->）。
2. **問題 27.2（証明｜★★★）**
   任意の体$K$（無限体を含む）の乗法群$K^\times$の有限部分群$G$は巡回群になることを証明し、さらに奇素数べき$q$の有限体$\mathbb{F}_q$における平方元の個数と非零元$a \in \mathbb{F}_q^\times$に対する有限体版オイラーの規準$a^{(q - 1)/2} \in \{1, -1\}$、および奇素数$p$に対する$p \equiv 1 \pmod 4 \iff T^2 + 1$が$\mathbb{F}_p[T]$で可約となることを導け（<!--ex:finite-fields#exr-27-2|問題 {n}.2-->[問題 27.2](../exercises/ex27.md#exr-27-2)<!--/ex-->）。
3. **問題 27.3（計算・証明｜★★☆）**
   素数標数$p$において非定数多項式$X^p - a \in \mathbb{F}_p[X]$（とくに$X^p - 1$）の形式微分が恒等的に$0$となり$p$重根$(X - a)^p$を持つ一方、$X^p - X$では形式微分が$-1 \ne 0$となって$\mathbb{F}_p$の$p$個の元すべてを単純根に持つことを示し、$p = 3$で具体的に検算せよ（<!--ex:finite-fields#exr-27-3|問題 {n}.3-->[問題 27.3](../exercises/ex27.md#exr-27-3)<!--/ex-->）。
4. **問題 27.4（計算・構成｜★★☆）**
   $\mathbb{F}_2$上の多項式$X^8 - X$の分解体$F$において、乗法群$F^\times$の元のうち原始元になるものを乗法位数と個数によって決定し、さらに$\mathbb{F}_2[T]/(T^3 + T + 1)$との同型を用いて$F^\times$の原始元の$\mathbb{F}_2$上のモニック最小多項式を$1$つ構成せよ（<!--ex:finite-fields#exr-27-4|問題 {n}.4-->[問題 27.4](../exercises/ex27.md#exr-27-4)<!--/ex-->）。

---

<a id="col-27-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ガロアの「虚の根」と有限体の誕生（1830年）
#### 1. 合同式の「虚の根」――1830年のガロア論文

素数$p$を法とする整数の合同計算$a \equiv b \pmod p$や原始根の存在は、1801年に**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）が『算術研究』（*Disquisitiones Arithmeticae*）で体系化していた。しかし「素数ではない位数$p^r$（$r \ge 2$）の加減乗除が閉じた有限の数の体系」を明確な形で公表したのは、フランスの数学者**エヴァリスト・ガロア**（Évariste Galois、1811年生—1832年没）である。

1830年6月に刊行された論文『数論について』（*« Sur la théorie des nombres »*, [`[Gal1830]`](../references/bibliography.md#bib-gal1830)）の中で、ガロアは素数$p$を法とする合同方程式$F(x) \equiv 0 \pmod p$（ただし$F(x)$は$\bmod\,p$で因数分解できない既約な$\nu$次多項式）を考えた。実数上で解を持たない$x^2 + 1 = 0$に対して「虚数単位$i$」を記号として導入したのと同じ精神で、ガロアはこの合同方程式が$\bmod\,p$に整数の解を持たないときにも、形式的な「**虚の根**（racine imaginaire）」を記号$i$とおいて計算することを提案したのである。

すると各係数$a_k \in \{0, 1, \dots, p - 1\}$に対する

$$
a_0 + a_1 i + a_2 i^2 + \cdots + a_{\nu - 1} i^{\nu - 1}
$$

の形の表現がちょうど$p^\nu$個現れ、四則演算が完全に閉じること、すべての元が方程式$x^{p^\nu} = x$を満たすこと、そして$0$を除く$p^\nu - 1$個の元がある$1$つの原始元を選べばそのべき乗としてすべて生成されること（<!--ref:finite-fields#lem-27-2|§{n}.2 補題 {n}.2-->[§27.2 補題 27.2](#lem-27-2)<!--/ref-->と<!--ref:finite-fields#thm-27-1|§{n}.3 定理 {n}.1-->[§27.3 定理 27.1](#thm-27-1)<!--/ref-->に相当する基本構造）が、ガロアの短い論文の中で見抜かれた。

#### 2. 具体表現から抽象「有限体」の公理的一意性へ（1893年〜1896年）

ガロアの1830年論文は、あらかじめ既約多項式$F$を$1$つ仮定した「具体的な記号表現」として構成されていた。その後19世紀後半に**リヒャルト・デデキント**（Richard Dedekind）や**ハインリッヒ・ヴェーバー**（Heinrich Weber）らによって「体」の抽象公理が整備され（[`[Roq10]`](../references/bibliography.md#bib-roq10), [`[Ste1910]`](../references/bibliography.md#bib-ste1910)）、今度は逆向きの問い――「多項式の剰余環として作られたものとは限らない、**任意の**有限個の元を持つ抽象的な体はすべて素数べき位数$p^r$を持ち、ガロアが構成した体系と同型になるのか」――が問題となった。

この問いに明快な決着をつけたのが、アメリカの数学者**イライアキム・ヘイスティングス・ムーア**（Eliakim Hastings Moore）である。ムーアは1893年のシカゴ万博国際数学会議でこの一意性定理を主張し、1896年刊の改訂版講演録（[`[Moore1896]`](../references/bibliography.md#bib-moore1896)）で証明を与えて、公理的に定義された任意の有限体が必ず素数べきの位数$p^r$を持ち、同じ位数に対して同型を除きただ$1$つであることを示し、これをガロアに因んで**ガロア体**（Galois field, $\mathrm{GF}(p^r)$）と名付けた。

現代の教科書では、<!--ref:finite-fields#sec-27-1|§{n}.1-->[§27.1](#sec-27-1)<!--/ref-->〜<!--ref:finite-fields#sec-27-3|§{n}.3-->[§27.3](#sec-27-3)<!--/ref-->で辿ったように「分解体の逐次構成＋形式微分＋素数標数の$p$乗公式」と「乗法群の巡回性」を組み合わせて存在・一意性・任意次数の既約多項式の存在を一度に証明する流儀が標準となっている。こうして1830年に誕生した有限体の小宇宙は、20世紀に入って**エミール・アルティン**（Emil Artin）や**アンドレ・ヴェイユ**（André Weil）によって整数論の「平行世界」の舞台へと引き上げられ、続く<!--ch:frobenius-orbits..stepanov-->[第28章](./ch28-frobenius-orbits.md)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->で学ぶフロベニウス写像・関数体と曲線のゼータ関数（[`[Art1924]`](../references/bibliography.md#bib-art1924), [`[Weil1940]`](../references/bibliography.md#bib-weil1940)）およびステパノフ法（[`[Ste1969]`](../references/bibliography.md#bib-ste1969), [`[IK04]`](../references/bibliography.md#bib-ik04)）を生み出す母胎となったのである。
:::
