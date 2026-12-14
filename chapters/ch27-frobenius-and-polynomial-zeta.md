# 第<!--chnum:frobenius-function-field-->27<!--/chnum-->章 標数$p$の魔法と平行世界——フロベニウス写像と多項式環のゼータ関数

<!--ch:pnt-->[第25章](./ch25-pnt-and-classical-wall.md)<!--/ch-->の末尾で私たちが直面したのは、実数$s = 1$の極のそばで行う局所評価の延長線上には、$\operatorname{Re}(s) = \frac{1}{2}$の壁を破る手がかりが見当たらないという現実であった。その壁を迂回する決定的なヒントを数学者たちに与えたのが、有理整数環$\mathbb{Z}$とよく似た構造を持ちながら、まったく別の原理で動く「平行世界」——有限体$\mathbb{F}_q$上の多項式環$\mathbb{F}_q[T]$と有理関数体$\mathbb{F}_q(T)$である。

<!--ch:finite-fields-->[第26章](./ch26-polynomial-rings-and-finite-fields.md)<!--/ch-->では、素数$p$を法とする有限体$\mathbb{F}_p$と多項式環$\mathbb{F}_q[T]$の上に割り算の原理・算術の基本定理・素数冪位数$q = p^r$の有限体$\mathbb{F}_q$を一から築いた。本章では、その有限体の小宇宙にだけ現れる標数$p$特有の魔法——足し算とべき乗が可換になる**フロベニウス自己準同型**——を取り出す。整数環$\mathbb{Z}$の商体$\mathbb{Q}$には恒等写像以外の体自己同型が存在しないのに対し、有限体$\mathbb{F}_{q^n}$には$x \mapsto x^q$という非自明な対称性が備わっており、これが部分体の構造や多項式$X^{q^n} - X$の既約分解を完全に支配する。

さらに後半では、$\mathbb{F}_q[T]$のモニック多項式全体に対するゼータ関数$\zeta_{\mathbb{F}_q[T]}(s)$を定義し、それが有理式$\frac{1}{1 - q^{1-s}}$へ閉じてしまうことを証明する。その対数微分とメビウス反転を組み合わせれば、素数定理の多項式環版にあたる「次数$d$の既約多項式の個数公式」が、しかも平方根誤差$O(q^{d/2}/d)$まで一挙に確定する。最後に無限遠素点を補って関数等式を確認し、数体$\mathbb{Q}$と関数体$\mathbb{F}_q(T)$の「ロゼッタ辞書」を完成させることで、次章（<!--ch:congruence-zeta-->[第28章](../outline.md#ch-congruence-zeta)<!--/ch-->）の合同ゼータ関数と曲線版リーマン予想、さらには第V部の数体上の不活性素数へと繋がる視界を開こう。

---

<a id="sec-27-1"></a>
## §27.1 フロベニウス自己準同型と部分体の固定点

::: prereq
### 多項式環の素因数分解と剰余体 | <!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref-->
体$F$上の多項式環$F[T]$は一意分解整域であり、既約多項式$P(T) \in F[T]$の生成する単項イデアル$(P(T))$は極大イデアルであって、剰余環$F[T]/(P(T))$は体となる。

### 多項式の根の個数と$X^q - X$の分解 | <!--ref:finite-fields#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref-->・<!--ref:finite-fields#prop-26-2|第{n}章 命題 {n}.2-->[第26章 命題 26.2](./ch26-polynomial-rings-and-finite-fields.md#prop-26-2)<!--/ref-->
体$K$係数の非零多項式$f(X) \in K[X]$の$K$内の根の個数は高々$\deg f$個である。とくに位数$q$の有限体$\mathbb{F}_q$ではすべての元$a \in \mathbb{F}_q$が$a^q = a$を満たし、$X^q - X = \prod_{a \in \mathbb{F}_q}(X - a)$が成り立つ。

### 標数$p$の二項公式と有限体$\mathbb{F}_q$の構成 | <!--ref:finite-fields#lem-26-3|第{n}章 補題 {n}.3-->[第26章 補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref-->・<!--ref:finite-fields#lem-26-4|第{n}章 補題 {n}.4-->[第26章 補題 26.4](./ch26-polynomial-rings-and-finite-fields.md#lem-26-4)<!--/ref-->・<!--ref:finite-fields#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref-->
標数$p$の体では二項係数$\binom{p}{k}$（$1 \le k \le p - 1$）が$p$で割り切れるため$(x + y)^p = x^p + y^p$が成立する。任意の素数$p$と$r \in \mathbb{N}$に対し位数$q = p^r$の有限体$\mathbb{F}_q$が同型を除き一意に存在し、その乗法群$\mathbb{F}_q^\times$は位数$q - 1$の巡回群であり、任意次数$n$の既約多項式と$n$次拡大体$\mathbb{F}_{q^n}$が存在する。
:::

まず<!--ch:finite-fields-->[第26章](./ch26-polynomial-rings-and-finite-fields.md)<!--/ch-->で構成した有限体の仕組みを、本章の計算でそのまま使える形に簡潔に確認しておこう。素数$p$に対して素体$\mathbb{F}_p := \mathbb{Z}/p\mathbb{Z}$上の$r$次モニック既約多項式$P_0(T) \in \mathbb{F}_p[T]$（<!--ref:finite-fields#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref--> (4)により常に存在する）を選べば、<!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (1)から剰余環$\mathbb{F}_p[T]/(P_0(T))$は体となる。剰余類$t := T \bmod P_0(T)$を用いて各元は$c_0 + c_1 t + \cdots + c_{r-1} t^{r-1}$（$c_k \in \mathbb{F}_p$）とただ一通りに表せるため、これは$\mathbb{F}_p$上の$r$次元ベクトル空間であり、元の総数は$q := p^r$である。同型の意味で一意な位数$q$の有限体を$\mathbb{F}_q$と記す（同定理(1), (3)）。同様に、$\mathbb{F}_q$上の$n$次モニック既約多項式$Q_0(X) \in \mathbb{F}_q[X]$から剰余体$E := \mathbb{F}_q[X]/(Q_0(X))$を作れば、$E$は$\mathbb{F}_q$を部分体に含む$n$次元ベクトル空間となり、元の総数は$q^n$であるから$E \cong \mathbb{F}_{q^n}$が得られる。

本節以降で具体的な手計算の舞台にするため、最も小さくしかも素体ではない2つの有限体$\mathbb{F}_4$と$\mathbb{F}_9$を明示的に組んでおこう：

- **$\mathbb{F}_4$（$p = 2, r = 2$）**
  $\mathbb{F}_2[X]$の2次多項式$X^2 + X + 1$は$X = 0, 1$でともに値$1 \ne 0$をとるため既約である。根の剰余類を$\omega := X \bmod (X^2 + X + 1)$とおくと$\omega^2 + \omega + 1 = 0$、すなわち標数$2$では$-1 = 1$より$\omega^2 = \omega + 1$および$\omega^3 = \omega(\omega + 1) = \omega^2 + \omega = 1$が成り立つ。全4元は$\mathbb{F}_4 = \{0, 1, \omega, \omega + 1\}$であり、乗法群$\mathbb{F}_4^\times = \{1, \omega, \omega^2\}$は$\omega$を原始元とする位数$3$の巡回群である。
- **$\mathbb{F}_9$（$p = 3, r = 2$）**
  $\mathbb{F}_3[X]$の2次多項式$X^2 + 1$は$0^2 + 1 = 1,\ 1^2 + 1 = 2,\ 2^2 + 1 = 2$といずれも$0$にならないため既約である。次節以降で複素虚数単位$i \in \mathbb{C}$を使うため、ここでは混同を避けて根の剰余類を$j := X \bmod (X^2 + 1)$と記す（$j^2 = -1 = 2 \in \mathbb{F}_3$）。全9元は$\mathbb{F}_9 = \{a + bj : a, b \in \mathbb{F}_3\}$である。ここで$j$自身は$j^2 = 2,\ j^3 = 2j,\ j^4 = 1$と位数$4$であって位数$8$の乗法群$\mathbb{F}_9^\times$を生成しない点に注意しよう。一方$\gamma := 1 + j$をとると$\gamma^2 = 1 + 2j + j^2 = 2j$、$\gamma^4 = (2j)^2 = 4j^2 = 2 = -1 \ne 1$、$\gamma^8 = 1$となり、$\gamma$の乗法位数は$8$（$\mathbb{F}_9^\times$の原始元）である。

ここで標数$p$の世界に特有の対称性を導入する。<!--ref:finite-fields#lem-26-3|第{n}章 補題 {n}.3-->[第26章 補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref--> (3)で見た「二項展開の中間項がすべて$p$で割れて消える」現象を、単なる計算上のトリックではなく**体から体への写像**として捉え直すのである。

<a id="def-27-1"></a>
> **定義 27.1（絶対フロベニウス準同型と相対フロベニウス準同型）**
> $p$を素数、$K$を標数$p$の体（すなわち素体$\mathbb{F}_p$を部分体に含む可換体）とする。
> 1. **絶対フロベニウス準同型**（absolute Frobenius endomorphism）$\varphi_p\colon K \to K$を
>
>    $$
>    \varphi_p(x) := x^p \qquad (x \in K)
>    $$
>
>    で定める。
> 2. $q = p^r$（$r \in \mathbb{N}$）とし、$K$が有限体$\mathbb{F}_q$を部分体に含む（すなわち$K$が$\mathbb{F}_q$の拡大体である）とする。このとき$\varphi_p$の$r$回合成$\mathrm{Frob}_q := \varphi_p^r\colon K \to K$、すなわち
>
>    $$
>    \mathrm{Frob}_q(x) := x^q \qquad (x \in K)
>    $$
>
>    を$\mathbb{F}_q$上の**相対フロベニウス準同型**（relative Frobenius endomorphism）と呼ぶ。

ここで**$p$乗写像$\varphi_p$と$q$乗写像$\mathrm{Frob}_q$の区別**を、落とし穴も含めて最初に明確にしておこう<!--mn:mn-27-1-->。

::: margin mn-27-1 | 基礎体を固定するかどうか | $p$乗写像$\varphi_p$と$q$乗写像$\mathrm{Frob}_q$の区別
$\mathbb{F}_q$（$q = p^r, r \ge 2$）の拡大体$K$を「基礎体$\mathbb{F}_q$上の線形空間」として見るとき、$\varphi_p(cx) = c^p x^p$では係数$c \in \mathbb{F}_q$が$c^p$に化けてしまうため$\mathbb{F}_q$-線形写像になりません。これに対し$r$回繰り返した$\mathrm{Frob}_q(cx) = c^q x^q = c x^q$は$\mathbb{F}_q$の元をすべて固定し、$\mathbb{F}_q$-線形かつ$\mathbb{F}_q$-代数準同型になります。
:::

まず標数$p$の体$K$で「足し算のべき乗」$(x + y)^m = x^m + y^m$が恒等的に成り立つのは、指数$m$が$p$のべき乗$m = p^k$（$k \in \mathbb{Z}_{\ge 0}$）のときに限られる。たとえば標数$2$の$\mathbb{F}_4$でも、$m = 3$に対しては$(\omega + 1)^3 = (\omega^2)^3 = \omega^6 = 1$であるのに対し、$\omega^3 + 1^3 = 1 + 1 = 0 \ne 1$となり加法が保たれない。$m = p$では<!--ref:finite-fields#lem-26-3|第{n}章 補題 {n}.3-->[第26章 補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref--> (3)により$(x + y)^p = x^p + y^p$が成り立ち、さらに$p$乗を$k$回繰り返せば帰納的に$(x + y)^{p^k} = x^{p^k} + y^{p^k}$が得られる。乗法については任意の$m$で$(xy)^m = x^m y^m$、また$1^{p^k} = 1$が成り立つから、$\varphi_p$および$\mathrm{Frob}_q = \varphi_p^r$はいずれも環準同型（体準同型）である。

しかし$r \ge 2$のとき、$\varphi_p$と$\mathrm{Frob}_q$の振る舞いは大きく異なる。$\mathbb{F}_4$上で基礎体$\mathbb{F}_4$の元$c = \omega$と変数$x$を掛けると、$\varphi_2(\omega x) = \omega^2 x^2 = (\omega + 1)\varphi_2(x) \ne \omega \varphi_2(x)$となり、$\varphi_2$は$\mathbb{F}_4$を動かしてしまい$\mathbb{F}_4$-線形ではない。一方、$q = 4$乗の$\mathrm{Frob}_4(x) = x^4$は<!--ref:finite-fields#prop-26-2|第{n}章 命題 {n}.2-->[第26章 命題 26.2](./ch26-polynomial-rings-and-finite-fields.md#prop-26-2)<!--/ref--> (3)によってすべての$c \in \mathbb{F}_4$で$c^4 = c$を満たすため、$\mathbb{F}_{4^n}$上で$\mathrm{Frob}_4(cx) = c^4 x^4 = c\,\mathrm{Frob}_4(x)$となって$\mathbb{F}_4$上の線形対称性になる。$\varphi_p$は常に素体$\mathbb{F}_p$を固定し、$\mathrm{Frob}_q$は基礎体$\mathbb{F}_q$を固定するのである。

さらに重要な問いを立てよう。体準同型$\varphi_p\colon K \to K$には**逆写像が存在するだろうか**。言い換えれば、標数$p$の体では任意の元$y \in K$が$p$乗根$y = x^p$を持つだろうか。実は、有限体では必ず逆写像が存在するのに対し、無限体になると一般には存在しない。この違いが有限体の驚異的な剛性と、後の章（<!--ch:hasse-derivatives-->[第29章](../outline.md#ch-hasse-derivatives)<!--/ch-->）で微分に細工が要る理由の根底にある。

<a id="prop-27-1"></a>
> **命題 27.1（フロベニウス準同型の単射性・有限体での可逆性と無限体$\mathbb{F}_p(T)$での反例）**
> $p$を素数、$q = p^r$（$r \in \mathbb{N}$）とする。
> 1. **単射性**
>    標数$p$の任意の体$K$に対して、$\varphi_p\colon K \to K$および任意の$k \in \mathbb{N}$に対する反復$\varphi_p^k(x) = x^{p^k}$は単射な体準同型である。
> 2. **有限体上の逆写像（フロベニウス自己同型）**
>    $K = \mathbb{F}_{q^n}$（とくに$n = 1$として$K = \mathbb{F}_q$）が有限体であるとき、$\varphi_p$と$\mathrm{Frob}_q$はともに全単射、すなわち体自己同型である。さらに逆写像は明示的に多項式写像として
>
>    $$
>    \begin{aligned}
>    \varphi_p^{-1}(x) &= x^{p^{rn - 1}} \qquad (x \in \mathbb{F}_{q^n}), \\
>    \mathrm{Frob}_q^{-1}(x) &= x^{q^{n - 1}} \qquad (x \in \mathbb{F}_{q^n})
>    \end{aligned}
>    $$
>
>    で与えられる（$n = 1$のとき$\mathrm{Frob}_q = \operatorname{id}_{\mathbb{F}_q}$、$r = n = 1$のとき$\varphi_p = \operatorname{id}_{\mathbb{F}_p}$である）。
> 3. **無限体$\mathbb{F}_p(T)$における反例**
>    有理関数体$K = \mathbb{F}_p(T)$（すなわち多項式環$\mathbb{F}_p[T]$の商体）上では、$\varphi_p$の像は真部分体$\mathbb{F}_p(T^p) \subsetneq \mathbb{F}_p(T)$に等しい。とくに不定元$T$は$\varphi_p(\mathbb{F}_p(T))$に含まれず、$\varphi_p\colon \mathbb{F}_p(T) \to \mathbb{F}_p(T)$は全射でも自己同型でもなく、逆写像を持たない。

**証明.** **(1)** 任意の$x, y \in K$に対して恒等式$x = y + (x - y)$の両辺に$\varphi_p$を適用すると、<!--ref:finite-fields#lem-26-3|第{n}章 補題 {n}.3-->[第26章 補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref--> (3)より$x^p = y^p + (x - y)^p$となる（符号$x - y = x + (-1)y$についても標数$p$で$(-1)^p = -1$であることを確かめるか、いまのように$x = y + (x - y)$と移項する形を使えば$p = 2$と奇素数$p$の場合分けさえ不要である）。もし$\varphi_p(x) = \varphi_p(y)$ならば$(x - y)^p = 0$であり、体には零因子がないため$x - y = 0$、すなわち$x = y$が従う。$(xy)^p = x^p y^p$と$1^p = 1$と合わせて$\varphi_p$は単射な体準同型であり、単射準同型の$k$回合成$\varphi_p^k$も単射な体準同型である。

**(2)** 有限体$\mathbb{F}_{q^n}$（位数$p^{rn}$）からそれ自身への単射写像$\varphi_p$および$\mathrm{Frob}_q = \varphi_p^r$は、有限集合の鳩の巣原理により自動的に全射となり、全単射な体準同型すなわち体自己同型である。逆写像の具体形は、有限集合の議論だけでなく<!--ref:finite-fields#prop-26-2|第{n}章 命題 {n}.2-->[第26章 命題 26.2](./ch26-polynomial-rings-and-finite-fields.md#prop-26-2)<!--/ref--> (3)からも直接構成できる。実際、$\mathbb{F}_{q^n}$のすべての元$x$は$x^{p^{rn}} = x^{q^n} = x$を満たすため、$\varphi_p^{rn} = \operatorname{id}_{\mathbb{F}_{q^n}}$および$\mathrm{Frob}_q^n = \operatorname{id}_{\mathbb{F}_{q^n}}$が成り立つ。したがって$rn - 1 \ge 0$および$n - 1 \ge 0$に注意すれば、$\varphi_p \circ \varphi_p^{rn - 1} = \varphi_p^{rn - 1} \circ \varphi_p = \operatorname{id}$かつ$\mathrm{Frob}_q \circ \mathrm{Frob}_q^{n - 1} = \mathrm{Frob}_q^{n - 1} \circ \mathrm{Frob}_q = \operatorname{id}$となり、逆写像が多項式写像$x \mapsto x^{p^{rn - 1}}$および$x \mapsto x^{q^{n - 1}}$で与えられる。

**(3)** 有理関数体$K = \mathbb{F}_p(T)$の任意の元$R(T) = f(T)/g(T)$（$f, g \in \mathbb{F}_p[T],\ g \ne 0$）に対し、$f(T) = \sum_{k=0}^m a_k T^k$と展開すれば各係数$a_k \in \mathbb{F}_p$で$a_k^p = a_k$ゆえ、準同型性から$\varphi_p(f(T)) = \sum_{k=0}^m a_k^p (T^p)^k = f(T^p)$である。同様に$\varphi_p(g(T)) = g(T^p) \ne 0$となるため、$\varphi_p(R(T)) = f(T^p)/g(T^p) \in \mathbb{F}_p(T^p)$が得られる。逆に$f(T^p)/g(T^p)$は$\varphi_p(f(T)/g(T))$の像であるから、$\varphi_p(\mathbb{F}_p(T)) = \mathbb{F}_p(T^p)$が成り立つ。

ここで$T \in \mathbb{F}_p(T^p)$と仮定すると、ある$f, g \in \mathbb{F}_p[T]$（$g \ne 0$）が存在して$f(T)^p / g(T)^p = T$、すなわち多項式環$\mathbb{F}_p[T]$において
$$
f(T)^p = T\,g(T)^p
$$
が成り立つ。$g \ne 0$ゆえ$f \ne 0$であり、両辺の次数を比べると左辺は$p\deg f$、右辺は$1 + p\deg g$となる。よって$p(\deg f - \deg g) = 1$を得るが、左辺は素数$p \ge 2$の倍数であるのに対し右辺は$1$であるため矛盾する（あるいは<!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (2)の一意分解により$T$の指数が左辺で$p$の倍数、右辺で$1 \bmod p$となることからも矛盾する）。ゆえに$T \notin \varphi_p(\mathbb{F}_p(T))$であり、$\varphi_p$は$\mathbb{F}_p(T)$上で逆写像を持たない。$\blacksquare$

有限体上では単射が自動的に全射になる（すなわちすべての元が$p$乗根を持つ**完全体**になる）ため、フロベニウス写像は自在に逆向きにも辿れる**体自己同型**として振る舞う。では、この有限体上のフロベニウス自己同型$\sigma := \mathrm{Frob}_q$は、拡大体$E = \mathbb{F}_{q^n}$の内部構造をどこまで精密に決定するのだろうか。

たとえば$\mathbb{F}_{16}$（位数$2^4$）の内部には位数$4$の部分体$\mathbb{F}_4$がいくつあるだろうか。もし複素数体や$\mathbb{Q}$の拡大体の感覚でいると、「同じ次数でも異なる部分体がいくつもあるのでは」と思いたくなる。ところが有限体では、部分体の存在と一意性から多項式$X^{q^n} - X$の既約分解に至るまで、すべてがフロベニウス写像の**固定点**と**軌道**だけで一発で決定される。次の主定理がこの事実を完全に証明する。

<a id="thm-27-1"></a>
> **定理 27.1（無条件：フロベニウス固定点・部分体の一意性・軌道と$X^{q^n} - X$の分解）**
> $q = p^r$を素数冪、$n \in \mathbb{N}$とし、$E := \mathbb{F}_{q^n}$を$\mathbb{F}_q$の$n$次拡大体、$\sigma := \mathrm{Frob}_q\colon E \to E$（$\sigma(x) = x^q$）を$\mathbb{F}_q$上の相対フロベニウス自己同型とする。
> 1. **固定体による基礎体の特徴づけ**
>    任意の$m \in \mathbb{N}$に対して固定点集合
>
>    $$
>    \operatorname{Fix}_E(\sigma^m) := \{\alpha \in E : \sigma^m(\alpha) = \alpha\} = \{\alpha \in E : \alpha^{q^m} = \alpha\}
>    $$
>
>    は$\mathbb{F}_q$を含む$E$の部分体である。とくに$m = 1$のとき$\operatorname{Fix}_E(\sigma) = \mathbb{F}_q$、また絶対フロベニウス$\varphi_p$について$\operatorname{Fix}_E(\varphi_p) = \mathbb{F}_p$が成り立つ。
> 2. **部分体の存在条件と一意性**
>    $\mathbb{F}_q$を含む$E$の任意の部分体$K$に対して、線形空間としての次元$d := [K : \mathbb{F}_q]$は$n$の約数（$d \mid n$）である。逆に、$n$の任意の正の約数$d \mid n$に対して、$E$の内部には$\mathbb{F}_q$上の次数が$d$（すなわち位数$q^d$）の部分体が**ただ1つだけ**存在し、それは
>
>    $$
>    K = \operatorname{Fix}_E(\sigma^d) = \{\alpha \in E : \alpha^{q^d} = \alpha\}
>    $$
>
>    で与えられる。さらに$d_1, d_2 \mid n$に対して$\operatorname{Fix}_E(\sigma^{d_1}) \subset \operatorname{Fix}_E(\sigma^{d_2}) \iff d_1 \mid d_2$が成り立ち、一般の$m \in \mathbb{N}$についても$\operatorname{Fix}_E(\sigma^m) = \operatorname{Fix}_E(\sigma^{\gcd(m, n)})$である（$q = p,\ n = N$ととれば、$\mathbb{F}_{p^N}$のすべての部分体は$d \mid N$に対する$\operatorname{Fix}_{\mathbb{F}_{p^N}}(\varphi_p^d)$で尽くされる）。
> 3. **フロベニウス軌道長と最小多項式**
>    任意の元$\alpha \in E$に対し、列$\alpha, \sigma(\alpha), \sigma^2(\alpha), \dots$は周期的であり、最小周期
>
>    $$
>    d(\alpha) := \min\{k \in \mathbb{N} : \sigma^k(\alpha) = \alpha\}
>    $$
>
>    を$\alpha$の$\mathrm{Frob}_q$-**軌道長**と呼ぶと、$d := d(\alpha)$は$n$を割り切り（$d \mid n$）、軌道$\mathcal{O}_q(\alpha) := \{\alpha, \sigma(\alpha), \dots, \sigma^{d-1}(\alpha)\}$の元は相異なる$d$個の元である。さらに
>
>    $$
>    P_\alpha(X) := \prod_{j=0}^{d-1} \bigl(X - \sigma^j(\alpha)\bigr)
>    $$
>
>    とおくと、$P_\alpha(X)$は基礎体$\mathbb{F}_q$の係数を持つモニック**既約**多項式（すなわち$\alpha$の$\mathbb{F}_q$上の**最小多項式**）であって次数$\deg P_\alpha = d$を満たし、$\alpha$で生成される部分体$\mathbb{F}_q(\alpha) \subset E$は$\operatorname{Fix}_E(\sigma^d)$に一致する（とくに$[\mathbb{F}_q(\alpha) : \mathbb{F}_q] = d(\alpha)$）。
> 4. **$X^{q^n} - X$の既約分解と次数公式**
>    $\mathbb{F}_q[X]$内の次数$d$のモニック既約多項式全体の集合を$\mathcal{I}_q(d)$、その個数を$I_q(d) := \#\mathcal{I}_q(d)$とおくと、$\mathbb{F}_q[X]$において次の既約分解および個数恒等式が成り立つ：
>
>    $$
>    \begin{aligned}
>    X^{q^n} - X &= \prod_{d \mid n} \prod_{P \in \mathcal{I}_q(d)} P(X), \\
>    q^n &= \sum_{d \mid n} d\,I_q(d).
>    \end{aligned}
>    $$

**証明.** **(1)** $\sigma^m\colon E \to E$は<!--ref:frobenius-function-field#prop-27-1|命題 {n}.1-->[命題 27.1](#prop-27-1)<!--/ref--> (1)より体準同型であるから、$0, 1 \in \operatorname{Fix}_E(\sigma^m)$、さらに任意の$x, y \in \operatorname{Fix}_E(\sigma^m)$に対して$\sigma^m(x - y) = x - y$、$\sigma^m(xy) = xy$、また$x \ne 0$ならば$\sigma^m(x^{-1}) = x^{-1}$となる。よって$\operatorname{Fix}_E(\sigma^m)$は$E$の部分体である。

$\mathbb{F}_q$のすべての元$c$は<!--ref:finite-fields#prop-26-2|第{n}章 命題 {n}.2-->[第26章 命題 26.2](./ch26-polynomial-rings-and-finite-fields.md#prop-26-2)<!--/ref--> (3)より$c^q = c$を満たすため$\sigma^m(c) = c$となり、$\mathbb{F}_q \subset \operatorname{Fix}_E(\sigma^m)$が従う。とくに$m = 1$では$\operatorname{Fix}_E(\sigma)$の元はすべて$X^q - X$の根であるから、<!--ref:finite-fields#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref--> (2)より$\#\operatorname{Fix}_E(\sigma) \le q = \#\mathbb{F}_q$となり、$\operatorname{Fix}_E(\sigma) = \mathbb{F}_q$を得る。同じ議論を$\varphi_p$（$X^p - X$の根は高々$p$個）に適用すれば$\operatorname{Fix}_E(\varphi_p) = \mathbb{F}_p$も従う。

**(2)** まず$\mathbb{F}_q \subset K \subset E$なる任意の部分体$K$をとる。$K$は$\mathbb{F}_q$上の有限次元ベクトル空間なので、基底$v_1, \dots, v_d \in K$（$d = [K : \mathbb{F}_q]$）により各元は$\sum_{j=1}^d c_j v_j$（$c_j \in \mathbb{F}_q$）と一意に書け、$\#K = q^d$となる。同様に$E$は$K$上の有限次元ベクトル空間（次元$e := [E : K] \ge 1$）であるから$q^n = \#E = (\#K)^e = q^{de}$が成り立ち（次数公式$[E : \mathbb{F}_q] = [E : K][K : \mathbb{F}_q]$の直接的な確認でもある）、よって$d \mid n$である。さらに$K$は位数$q^d$の有限体ゆえ<!--ref:finite-fields#prop-26-2|第{n}章 命題 {n}.2-->[第26章 命題 26.2](./ch26-polynomial-rings-and-finite-fields.md#prop-26-2)<!--/ref--> (3)よりすべての$\alpha \in K$で$\alpha^{q^d} = \alpha$となり、$K \subset \operatorname{Fix}_E(\sigma^d)$が従う。

あとは任意の約数$d \mid n$に対して$\#\operatorname{Fix}_E(\sigma^d) = q^d$を示せば、位数$q^d$の部分体$K$は$\operatorname{Fix}_E(\sigma^d)$と元の個数が等しくなるため$K = \operatorname{Fix}_E(\sigma^d)$とただ1つに確定し、同時に存在も証明される<!--mn:mn-27-2-->。そこで$n = de$とおき、$Z := X^{q^d - 1}$と$M := \frac{q^n - 1}{q^d - 1} = \sum_{k=0}^{e-1} q^{kd} \in \mathbb{N}$を導入する。多項式恒等式$Z^M - 1 = (Z - 1)\sum_{k=0}^{M - 1} Z^k$の両辺に$X$を掛けると、$X Z = X^{q^d}$かつ$X Z^M = X^{q^n}$より、$\mathbb{F}_q[X]$における厳密な恒等式

$$
\begin{aligned}
X^{q^n} - X &= (X^{q^d} - X)\,Q(X), \\
Q(X) &:= \sum_{k=0}^{M - 1} X^{k(q^d - 1)} \in \mathbb{F}_q[X]
\end{aligned}
$$

（$d = n$では$M = 1$ゆえ$Q(X) = 1$）が得られる。$\deg Q = (M - 1)(q^d - 1) = q^n - q^d$である。ここで<!--ref:finite-fields#prop-26-2|第{n}章 命題 {n}.2-->[第26章 命題 26.2](./ch26-polynomial-rings-and-finite-fields.md#prop-26-2)<!--/ref--> (3)より$X^{q^n} - X$は$E$のすべての元$q^n$個を根に持つ。一方、<!--ref:finite-fields#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref--> (2)より$X^{q^d} - X$の$E$内の根は高々$q^d$個、$Q(X)$の$E$内の根は高々$q^n - q^d$個であり、すべての$\alpha \in E$はいずれかの根になるため

$$
\begin{aligned}
q^n = \#E
&\le \#\operatorname{Fix}_E(\sigma^d) + \#\{\alpha \in E : Q(\alpha) = 0\} \\
&\le q^d + (q^n - q^d) \\
&= q^n
\end{aligned}
$$

が成り立つ。等号が強制されるため$\#\operatorname{Fix}_E(\sigma^d) = q^d$が得られ、よって$K = \operatorname{Fix}_E(\sigma^d)$の存在と一意性が完全に証明された。

::: margin mn-27-2 | 根の個数の挟み撃ち | 元の個数が等しくなるため$K = \operatorname{Fix}_E(\sigma^d)$とただ1つに確定
ここでの証明は「$E$の$q^n$個の元を$X^{q^d} - X$の根と商多項式$Q(X)$の根が分け合い、それぞれの根数が次数以下だから両方ともちょうど次数に等しい個数の根を$E$内に持たねばならない」という鮮やかな挟み撃ちです。抽象的なガロア理論を先取りせず、多項式の次数と根の個数だけで部分体の存在と一意性が一度に片付きます。
:::

包含関係については、もし$d_1 \mid d_2$ならば上の恒等式と同様に$X^{q^{d_1}} - X$が$X^{q^{d_2}} - X$を割り切るため$\operatorname{Fix}_E(\sigma^{d_1}) \subset \operatorname{Fix}_E(\sigma^{d_2})$である。逆に$\operatorname{Fix}_E(\sigma^{d_1}) \subset \operatorname{Fix}_E(\sigma^{d_2})$ならば、前者は後者の部分体ゆえ上で証明した次数条件により$d_1 \mid d_2$でなければならない。最後に一般の$m \in \mathbb{N}$に対して$g := \gcd(m, n)$とおくと、$g = um + vn$（$u, v \in \mathbb{Z}$；<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->）と書け、$E$上$\sigma^n = \operatorname{id}_E$かつ$\sigma$は可逆ゆえ、任意の$\alpha \in \operatorname{Fix}_E(\sigma^m)$に対し$\sigma^g(\alpha) = (\sigma^m)^u((\sigma^n)^v(\alpha)) = \alpha$となる。逆に$g \mid m$より$\operatorname{Fix}_E(\sigma^g) \subset \operatorname{Fix}_E(\sigma^m)$が直ちに従うため、$\operatorname{Fix}_E(\sigma^m) = \operatorname{Fix}_E(\sigma^{\gcd(m, n)})$を得る。

**(3)** <!--ref:frobenius-function-field#prop-27-1|命題 {n}.1-->[命題 27.1](#prop-27-1)<!--/ref--> (2)より$\sigma^n = \operatorname{id}_E$ゆえ、任意の$\alpha \in E$に対して$\sigma^n(\alpha) = \alpha$であり、集合$\{k \in \mathbb{N} : \sigma^k(\alpha) = \alpha\}$は$n$を含むため空でなく、最小元$d := d(\alpha) \ge 1$が存在する。$n$を$d$で割って$n = q_0 d + r_0$（$0 \le r_0 < d$）とおくと、$\alpha = \sigma^n(\alpha) = \sigma^{r_0}((\sigma^d)^{q_0}(\alpha)) = \sigma^{r_0}(\alpha)$となるが、$d$の最小性から$r_0 = 0$、すなわち$d \mid n$でなければならない。また$0 \le j_1 < j_2 < d$に対してもし$\sigma^{j_1}(\alpha) = \sigma^{j_2}(\alpha)$なら、単射自己同型$\sigma^{j_1}$の逆を掛けて$\alpha = \sigma^{j_2 - j_1}(\alpha)$となり、$1 \le j_2 - j_1 < d$が$d$の最小性に反する。よって軌道$\mathcal{O}_q(\alpha) = \{\alpha, \sigma(\alpha), \dots, \sigma^{d-1}(\alpha)\}$は相異なる$d$個の元から成る。

次に$P_\alpha(X) = \prod_{j=0}^{d-1}(X - \sigma^j(\alpha)) \in E[X]$の各係数に$\sigma$を作用させよう。体自己同型$\sigma$を多項式環$E[X]$の各係数に作用させた写像を$\tilde{\sigma}$と書くと（すなわち$\tilde{\sigma}(\sum c_k X^k) := \sum \sigma(c_k)X^k$）、これは環準同型であり、$\sigma^d(\alpha) = \alpha$より

$$
\begin{aligned}
\tilde{\sigma}(P_\alpha)(X)
&= \prod_{j=0}^{d-1}\bigl(X - \sigma^{j+1}(\alpha)\bigr) \\
&= (X - \alpha)\prod_{j=1}^{d-1}\bigl(X - \sigma^j(\alpha)\bigr) = P_\alpha(X)
\end{aligned}
$$

となる。したがって$P_\alpha(X)$のすべての係数は$\operatorname{Fix}_E(\sigma)$に属し、(1)より$\operatorname{Fix}_E(\sigma) = \mathbb{F}_q$ゆえ$P_\alpha(X) \in \mathbb{F}_q[X]$である。モニック性および$\deg P_\alpha = d$は定義から明らかである。

$P_\alpha(X)$の$\mathbb{F}_q[X]$における既約性を示そう。もし$P_\alpha(X) = A(X)B(X)$（$A, B \in \mathbb{F}_q[X],\ \deg A \ge 1,\ \deg B \ge 1$）と分解したと仮定する。$P_\alpha(\alpha) = 0$より$A(\alpha) = 0$または$B(\alpha) = 0$であり、一般性を失わず$A(\alpha) = 0$とする。すると$A$の係数は$\mathbb{F}_q$に属するため$\sigma$で不変であり、各$j \ge 0$に対して

$$
0 = \sigma^j\bigl(A(\alpha)\bigr) = A\bigl(\sigma^j(\alpha)\bigr)
$$

が成り立つ。すなわち$A$は軌道$\mathcal{O}_q(\alpha)$の相異なる$d$個の元をすべて根に持つ。<!--ref:finite-fields#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref--> (2)より$\deg A \ge d$となるが、$\deg A + \deg B = d$かつ$\deg B \ge 1$なので矛盾する。ゆえに$P_\alpha(X)$は$\mathbb{F}_q[X]$で既約である。さらに$\alpha$を根に持つ任意の非零多項式$g(X) \in \mathbb{F}_q[X]$は、$\mathbb{F}_q[X]$で$P_\alpha$により割り算して$g = P_\alpha Q + R$（$\deg R < d$）とすれば、同じ議論から$R$も$\mathcal{O}_q(\alpha)$の$d$個の元を根に持つため$R = 0$すなわち$P_\alpha \mid g$が従い、$P_\alpha$は$\alpha$の最小多項式である。

最後に生成される部分体$\mathbb{F}_q(\alpha) \subset E$を特定する。$\mathbb{F}_q[X]/(P_\alpha(X)) \to \mathbb{F}_q(\alpha)$（$f \bmod P_\alpha \mapsto f(\alpha)$）は既約多項式の剰余体から体への非零準同型（核は$(P_\alpha)$）ゆえ同型であり、$\#\mathbb{F}_q(\alpha) = q^{\deg P_\alpha} = q^d$である。すでに(2)で位数$q^d$の部分体は$\operatorname{Fix}_E(\sigma^d)$ただ1つと証明したため、$\mathbb{F}_q(\alpha) = \operatorname{Fix}_E(\sigma^d)$が確定する。

**(4)** $\sigma$の反復は集合$E$上に同値関係「$\alpha \sim \beta \iff \exists k \in \mathbb{Z}_{\ge 0},\ \beta = \sigma^k(\alpha)$」を定め、$E$は互いに素な軌道$\mathcal{O}_q(\alpha)$の直和に分割される。(3)より長さ$d$の軌道ごとに$d \mid n$であり、各軌道$\mathcal{O}$に対して積$\prod_{\beta \in \mathcal{O}}(X - \beta)$はただ1つの$P \in \mathcal{I}_q(d)$に等しい。さらに異なる軌道が同じ$P \in \mathcal{I}_q(d)$を与えることはなく（$P$の$E$内の根の集合がちょうど$1$本の軌道であるため）、<!--ref:finite-fields#prop-26-2|第{n}章 命題 {n}.2-->[第26章 命題 26.2](./ch26-polynomial-rings-and-finite-fields.md#prop-26-2)<!--/ref--> (3)の$X^{q^n} - X = \prod_{\alpha \in E}(X - \alpha)$を軌道ごとにまとめれば、$X^{q^n} - X$が「$d \mid n$を満たし、かつ$E$に根を持つ$P \in \mathcal{I}_q(d)$全体」の積に等しいことが直ちに出る。

あとは**$d \mid n$を満たす任意のモニック既約多項式$P \in \mathcal{I}_q(d)$が必ず$X^{q^n} - X$を割り切る（したがって$E$内に根を持つ）**ことを示せばよい。そこで$F := \mathbb{F}_q[Y]/(P(Y))$とおくと、<!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (1)より$F$は位数$q^d$の有限体であり、剰余類$\overline{Y} := Y \bmod P(Y) \in F$は<!--ref:finite-fields#prop-26-2|第{n}章 命題 {n}.2-->[第26章 命題 26.2](./ch26-polynomial-rings-and-finite-fields.md#prop-26-2)<!--/ref--> (3)から$\overline{Y}^{q^d} - \overline{Y} = 0$を満たす。すなわち多項式$X^{q^d} - X \in \mathbb{F}_q[X]$の像は$F$内で$0$であり、核が単項イデアル$(P(X))$であることから$\mathbb{F}_q[X]$において$P(X) \mid (X^{q^d} - X)$が成り立つ。さらに(2)で示した多項式恒等式より$d \mid n \implies (X^{q^d} - X) \mid (X^{q^n} - X)$ゆえ、$P(X) \mid (X^{q^n} - X)$が従う。<!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (2)の一意分解により$E$内の軌道と$\bigsqcup_{d \mid n}\mathcal{I}_q(d)$は1対1に対応し、

$$
X^{q^n} - X = \prod_{d \mid n} \prod_{P \in \mathcal{I}_q(d)} P(X)
$$

が成立する。両辺の次数を比べれば$q^n = \sum_{d \mid n} d\,I_q(d)$が得られる。$\blacksquare$

抽象的な記号の意味を一目で掴むため、先に用意した$\mathbb{F}_4$と$\mathbb{F}_9$について、<!--ref:frobenius-function-field#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref-->のすべてを手計算で検算してみよう。

**計算例 1（$\mathbb{F}_4 / \mathbb{F}_2$ の軌道分解：$q = 2, n = 2$）.**
$\mathbb{F}_4 = \{0, 1, \omega, \omega + 1\}$（$\omega^2 = \omega + 1$）に絶対フロベニウス$\varphi_2(x) = x^2$を作用させると、$\varphi_2(0) = 0$、$\varphi_2(1) = 1$、$\varphi_2(\omega) = \omega^2 = \omega + 1$、$\varphi_2(\omega + 1) = \omega^2 + 1 = \omega$となる。したがって軌道と最小多項式は次の3組に分かれる：
- 長さ$1$の軌道（$\operatorname{Fix}_{\mathbb{F}_4}(\varphi_2) = \mathbb{F}_2$）：$\{0\}$（最小多項式$X$）、$\{1\}$（最小多項式$X - 1 = X + 1$）。
- 長さ$2$の軌道：$\{\omega, \omega + 1\}$（最小多項式$(X - \omega)(X - \omega - 1) = X^2 + X + 1$）。

積をとると$\mathbb{F}_2[X]$（$1 = -1$）において$X(X + 1)(X^2 + X + 1) = (X^2 + X)(X^2 + X + 1) = X^4 + X = X^4 - X$となり、次数恒等式は$2^2 = 1 \cdot I_2(1) + 2 \cdot I_2(2) = 1 \cdot 2 + 2 \cdot 1 = 4$と完全に一致する。

**計算例 2（$\mathbb{F}_9 / \mathbb{F}_3$ の軌道分解：$q = 3, n = 2$）.**
$\mathbb{F}_9 = \{a + bj : a, b \in \mathbb{F}_3\}$（$j^2 = -1 = 2$）に$\varphi_3(x) = x^3$を作用させる。$a, b \in \mathbb{F}_3$に対して$a^3 = a,\ b^3 = b$であり、$j^3 = j^2 \cdot j = -j = 2j$ゆえ、

$$
\varphi_3(a + bj) = a^3 + b^3 j^3 = a - bj = a + 2bj
$$

となる（実数上の複素共役$a + bi \mapsto a - bi$とまったく同じ形である！）。これより長さ$1$の軌道は$\operatorname{Fix}_{\mathbb{F}_9}(\varphi_3) = \mathbb{F}_3$の3点$\{0\}, \{1\}, \{2\}$、長さ$2$の軌道は残る6元からなる次の3対であり、それぞれの最小多項式は$\mathbb{F}_3[X]$で次のように計算できる：
- $\{j, 2j\}$：$P_j(X) = (X - j)(X + j) = X^2 - j^2 = X^2 + 1$（$j$の乗法位数は$4$）。
- $\{1 + j, 1 + 2j\}$：$P_{1+j}(X) = (X - 1 - j)(X - 1 + j) = (X - 1)^2 - j^2 = X^2 - 2X + 2 = X^2 + X + 2$（原始元$\gamma = 1 + j$）。
- $\{2 + j, 2 + 2j\}$：$P_{2+j}(X) = (X - 2 - j)(X - 2 + j) = (X - 2)^2 - j^2 = X^2 - 4X + 5 = X^2 + 2X + 2$（同じく原始元$\gamma^5 = 2 + 2j, \gamma^7 = 2 + j$）。

実際に$\mathbb{F}_3[X]$で積を計算しよう。まず$(X^2 + X + 2)(X^2 + 2X + 2) = (X^2 + 2)^2 - X^2 = X^4 + 3X^2 + 4 = X^4 + 1$であり、さらに$X(X - 1)(X - 2) = X^3 - X$であるから、

$$
\begin{aligned}
(X^3 - X)(X^2 + 1)(X^4 + 1)
&= (X^3 - X)(X^6 + X^4 + X^2 + 1) \\
&= X^9 - X
\end{aligned}
$$

となり、$3^2 = 1 \cdot 3 + 2 \cdot 3 = 9$と合わせて<!--ref:frobenius-function-field#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref-->が1つの狂いもなく検証された。

<a id="fig-27-01"></a>
::: figure fig-27-01 対話型図解 27.1：有限体$\mathbb{F}_4, \mathbb{F}_9$上のフロベニウス軌道と$X^{q^n} - X$の既約分解（未実装）
1. 拡大体モデル（$\mathbb{F}_4/\mathbb{F}_2,\ \mathbb{F}_9/\mathbb{F}_3,\ \mathbb{F}_8/\mathbb{F}_2,\ \mathbb{F}_{16}/\mathbb{F}_2,\ \mathbb{F}_{16}/\mathbb{F}_4$）を切り替え、$\mathbb{F}_{16}$では絶対フロベニウス$\varphi_2$と相対フロベニウス$\mathrm{Frob}_4 = \varphi_2^2$を切り替えて、左パネルの有向グラフ上で軌道サイクルがどのように束ねられ、あるいは分裂するかを観察しよう（未実装）。
2. 右パネルの部分体包含図と$X^{q^n} - X$の既約因子分解バーを確認し、任意の元をクリックして最小多項式$P_\alpha(X)$の係数がすべて基礎体に落ちる様子を確かめよう（有限個の実例観察は直観的理解のためであり、定理の一般証明を代替しない・未実装）。
:::

---

<a id="sec-27-2"></a>
## §27.2 多項式環$\mathbb{F}_q[T]$のゼータ関数と既約多項式の個数公式

::: prereq
### メビウス関数とメビウス反転公式 | <!--ref:arithmetic-abel#def-1-2|第{n}章 §{n}.2 定義 {n}.2-->[第1章 §1.2 定義 1.2](./ch01-arithmetic-and-abel-summation.md#def-1-2)<!--/ref-->・<!--ref:arithmetic-abel#thm-1-2|定理 {n}.2-->[定理 1.2](./ch01-arithmetic-and-abel-summation.md#thm-1-2)<!--/ref-->
無平方整数に対するメビウス関数$\mu(n)$の定義と、すべての$n \in \mathbb{N}$に対する同値関係$g(n) = \sum_{d \mid n} f(d) \iff f(n) = \sum_{d \mid n} \mu(d) g(n/d)$。

### べき級数の収束半径・項別微分と無限積の対数微分 | <!--ref:complex-powers#thm-5-2|第{n}章 §{n}.3 定理 {n}.2-->[第5章 §5.3 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->・<!--ref:complex-powers#thm-5-3|定理 {n}.3-->[定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->・<!--ref:infinite-products#thm-10-1|第{n}章 §{n}.1 定理 {n}.1-->[第10章 §10.1 定理 10.1](./ch10-infinite-products-and-sine.md#thm-10-1)<!--/ref-->
コーシー＝アダマールの収束半径公式、収束円板内の項別微分とテイラー係数の一意性、および広義一様収束する無限積の項別対数微分。

### $\mathbb{F}_q[T]$の一意分解と$X^{q^n} - X$の次数公式 | <!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref-->・<!--ref:frobenius-function-field#thm-27-1|§{n}.1 定理 {n}.1-->[§27.1 定理 27.1](#thm-27-1)<!--/ref-->
$\mathbb{F}_q[T]$のモニック既約分解の一意性と、$q^n = \sum_{d \mid n} d\,I_q(d)$。
:::

<!--ch:zeta-euler-->[第3章](./ch03-zeta-and-euler-product.md)<!--/ch-->でリーマン・ゼータ関数$\zeta(s) = \sum_{n=1}^\infty n^{-s}$を導入したとき、正の整数$n \in \mathbb{N}$が自然に「素数の積の標準代表」になっていたのは、整数環$\mathbb{Z}$の単数群$\mathbb{Z}^\times = \{\pm 1\}$から常に正の方$n > 0$を1つ選べるからであった。多項式環$\mathbb{F}_q[T]$では単数群が定数非零元$(\mathbb{F}_q[T])^\times = \mathbb{F}_q^\times$（位数$q - 1$）であるため、各非零多項式$g \in \mathbb{F}_q[T] \setminus \{0\}$には最高次係数を$1$に正規化した**モニック多項式**（単数倍を除いてただ1通り）が対応する。そこでモニック多項式全体を$\mathbb{F}_q[T]$版の「自然数$\mathbb{N}$」に見立て、ゼータ関数を組み立てよう。

<a id="def-27-2"></a>
> **定義 27.2（モニック多項式・多項式ノルム・多項式フォン・マンゴルト関数）**
> 素数冪$q = p^r$を固定する。
> 1. $\mathbb{F}_q[T]$におけるモニック多項式全体の集合を$\mathcal{M}_q$と表し、次数$d \in \mathbb{Z}_{\ge 0}$ごとの部分集合を$\mathcal{M}_q(d) := \{f \in \mathcal{M}_q : \deg f = d\}$とする。またモニック既約多項式全体の集合を$\mathcal{I}_q := \bigsqcup_{d=1}^\infty \mathcal{I}_q(d)$と表す（$0$次多項式は単数であり既約元に含めない）。
> 2. 各モニック多項式$f \in \mathcal{M}_q$に対し、剰余環$\mathbb{F}_q[T]/(f)$の元の個数を$f$の**ノルム**（norm）と呼び、
>
>    $$
>    \mathrm{N}(f) := \#\bigl(\mathbb{F}_q[T]/(f)\bigr) = q^{\deg f}
>    $$
>
>    と定める（$f = 1$では$\deg 1 = 0$より$\mathrm{N}(1) = q^0 = 1$であり、積$fg$に対して$\mathrm{N}(fg) = q^{\deg f + \deg g} = \mathrm{N}(f)\mathrm{N}(g)$を満たす）。
> 3. **多項式フォン・マンゴルト関数**$\Lambda_q\colon \mathcal{M}_q \to \mathbb{Z}_{\ge 0}$を次で定める（<!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (2)の一意分解により$P$と$k$は一意に定まるため良定義である）：
>
>    $$
>    \Lambda_q(f) := \begin{cases} \deg P & (f = P^k,\ P \in \mathcal{I}_q,\ k \in \mathbb{N}\text{のとき}), \\ 0 & (\text{それ以外のとき}). \end{cases}
>    $$
>
>    （なお$\log\mathrm{N}(P) = (\deg P)\log q$ゆえ、$\Lambda_q(f)\log q$が数体版$\Lambda(n)$の直接の対応物である。）

ここで**次数$d = 0$のモニック定数多項式$f = 1$を絶対に数え落とさない**よう注意しよう<!--mn:mn-27-3-->。零多項式$0$は次数が定義されず$\mathcal{M}_q$から除かれる一方、定数多項式のうち先頭係数が$1$である$f(T) = 1$は次数$0$のモニック多項式であり、$\mathcal{M}_q(0) = \{1\}$で元の個数はちょうど$1 = q^0$である。一般の次数$d \in \mathbb{Z}_{\ge 0}$のモニック多項式は$T^d + c_{d-1}T^{d-1} + \cdots + c_0$（$c_0, \dots, c_{d-1} \in \mathbb{F}_q$）と表せるため、**$d = 0$を含めたすべての$d \in \mathbb{Z}_{\ge 0}$に対して$\#\mathcal{M}_q(d) = q^d$**が成り立つ。もし$f = 1$（$d = 0$）を落としてしまえば、リーマン・ゼータ関数から$n = 1$の項$1^{-s} = 1$を抜くのと同じ過ちになり、オイラー積の定数項$1$（空積に相当する）と一致しなくなる。

::: margin mn-27-3 | 落とし穴に注意 | 次数$d = 0$のモニック定数多項式$f = 1$を絶対に数え落とさない
$\mathcal{M}_q(0) = \{1\}$を和に含めると$Z_{\mathbb{F}_q[T]}(u) = 1 + qu + q^2 u^2 + \cdots = \frac{1}{1 - qu}$となり、オイラー積$\prod_P (1 - u^{\deg P})^{-1}$の定数項$1$と一致します。うっかり$d \ge 1$だけで和をとると$\frac{qu}{1 - qu}$となり、乗法性や関数等式がすべてずれてしまいます。
:::

さて、ここからゼータ関数とオイラー積を展開するにあたり、**形式べき級数としての代数的等式**と**複素数としての絶対収束・解析接続**の2つの層を厳格に分けておこう。多項式環の議論では、しばしば形式的な和の展開と複素変数の等号が混同されがちだが、両者は論理的根拠がまったく異なる。

1. **形式べき級数環$\mathbb{Z}[[u]]$における恒等式（収束不要の代数的事実）**：
   不定元$u$に関する整数係数形式べき級数環$\mathbb{Z}[[u]]$では、有限和しか各$u^n$の係数に寄与しない限り無限和や無限積が厳密に意味を持つ。実際、各次数$d \ge 1$の既約多項式は有限集合$\mathcal{M}_q(d)$の部分集合なので$I_q(d) \le q^d < \infty$である。したがって任意の固定された次数$N \in \mathbb{Z}_{\ge 0}$に対して、$u^0, u^1, \dots, u^N$の係数に影響を与え得る既約多項式$P \in \mathcal{I}_q$は$\deg P \le N$を満たす**有限個**に限られる。よって<!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (2)の一意分解（各$f \in \mathcal{M}_q$がただ一通りの積$\prod_{P \in \mathcal{I}_q} P^{e_P}$に書け、$\deg f = \sum_P e_P \deg P$となること）によって、$\mathbb{Z}[[u]]$における形式展開

   $$
   \begin{aligned}
   \prod_{P \in \mathcal{I}_q} (1 - u^{\deg P})^{-1}
   &= \prod_{P \in \mathcal{I}_q} \left(\sum_{e=0}^\infty u^{e\deg P}\right) \\
   &= \sum_{f \in \mathcal{M}_q} u^{\deg f} = \sum_{n=0}^\infty q^n u^n = (1 - qu)^{-1}
   \end{aligned}
   $$

   が、$u$の数値的大きさや収束に一切触れることなく**厳密に**成立する。
2. **複素平面$\mathbb{C}$における解析的絶対収束と有理型接続**：
   一方、$u$に複素数$u \in \mathbb{C}$（あるいは$u = q^{-s},\ s = \sigma + it \in \mathbb{C}$）を代入して無限和や無限積を「複素数値の極限」として評価する段階では、項の並べ替えや項別対数微分の正当化に**絶対収束と広義一様収束**が不可欠になる。$\lvert u\rvert \ge \frac{1}{q}$（$\operatorname{Re}(s) \le 1$）の領域では元々の級数が発散するため、和の表示は意味を失い、右辺の有理式$\frac{1}{1 - qu}$だけが解析接続として生き残る。

この両段階を明確に分けたうえで、多項式環$\mathbb{F}_q[T]$のゼータ関数に関する中心定理を証明しよう。

<a id="thm-27-2"></a>
> **定理 27.2（無条件：$\mathbb{F}_q[T]$のゼータ関数・既約多項式の個数公式・平方根誤差の一様上界）**
> 素数冪$q = p^r \ge 2$を固定し、複素変数$u \in \mathbb{C}$および$s = \sigma + it \in \mathbb{C}$（$u = q^{-s} = e^{-s\log q}$）を考える。
> 1. **絶対収束・オイラー積・有理式表示と解析接続**
>    開円板$\lvert u\rvert < \frac{1}{q}$（同値に開半平面$\operatorname{Re}(s) > 1$）において、以下の級数と無限積はともに絶対収束かつ広義一様収束し、等式
>
>    $$
>    \begin{aligned}
>    Z_{\mathbb{F}_q[T]}(u)
>    &:= \sum_{f \in \mathcal{M}_q} u^{\deg f}
>    = \prod_{P \in \mathcal{I}_q} \left(1 - u^{\deg P}\right)^{-1}
>    = \frac{1}{1 - qu}, \\
>    \zeta_{\mathbb{F}_q[T]}(s)
>    &:= \sum_{f \in \mathcal{M}_q} \frac{1}{\mathrm{N}(f)^s}
>    = \prod_{P \in \mathcal{I}_q} \left(1 - \mathrm{N}(P)^{-s}\right)^{-1}
>    = \frac{1}{1 - q^{1 - s}}
>    \end{aligned}
>    $$
>
>    が成り立つ（$\lvert u\rvert \ge \frac{1}{q}$すなわち$\operatorname{Re}(s) \le 1$では級数も積も収束しない）。さらに右辺$\frac{1}{1 - q^{1-s}}$によって$\zeta_{\mathbb{F}_q[T]}(s)$は全平面$\mathbb{C}$上の有理型関数へ一意的に解析接続され、直線$\operatorname{Re}(s) = 1$上の点$s_k := 1 + \frac{2\pi i k}{\log q}$（$k \in \mathbb{Z}$）にのみ留数$\frac{1}{\log q}$の単純極を持ち、**$\mathbb{C}$全域に零点を1つも持たない**。
> 2. **対数微分と多項式版フォン・マンゴルト恒等式**
>    $\lvert u\rvert < \frac{1}{q}$上では$Z_{\mathbb{F}_q[T]}(u)$の対数微分を通じて
>
>    $$
>    u\frac{Z_{\mathbb{F}_q[T]}'(u)}{Z_{\mathbb{F}_q[T]}(u)}
>    = \frac{qu}{1 - qu}
>    = \sum_{n=1}^\infty q^n u^n
>    = \sum_{f \in \mathcal{M}_q} \Lambda_q(f) u^{\deg f}
>    $$
>
>    が絶対かつ広義一様収束する級数として成り立つ。したがってすべての次数$n \in \mathbb{N}$に対して誤差ゼロの厳密等式
>
>    $$
>    \psi_q(n) := \sum_{f \in \mathcal{M}_q(n)} \Lambda_q(f) = \sum_{d \mid n} d\,I_q(d) = q^n
>    $$
>
>    が得られる（$\psi_q(n)$は多項式版第2チェビシェフ関数である）。
> 3. **メビウス反転による既約多項式の個数公式**
>    すべての次数$d \in \mathbb{N}$に対して、$\mathbb{F}_q[T]$内の次数$d$のモニック既約多項式の個数$I_q(d)$はメビウス関数$\mu$を用いて次の明示公式で与えられる：
>
>    $$
>    I_q(d) = \frac{1}{d}\sum_{k \mid d} \mu(k)\,q^{d/k}.
>    $$
>
>    とくにすべての素数冪$q \ge 2$と$d \in \mathbb{N}$に対して$I_q(d) \ge 1$が成り立つ。
> 4. **一様定数付きの既約多項式定理**
>    すべての素数冪$q \ge 2$とすべての次数$d \in \mathbb{N}$に対して**一様に**（$d = 1$では左辺$= 0$）、次の平方根型の誤差評価が成り立つ：
>
>    $$
>    \left\lvert I_q(d) - \frac{q^d}{d}\right\rvert
>    \le \frac{1}{d}\cdot\frac{q\bigl(q^{\lfloor d/2\rfloor} - 1\bigr)}{q - 1}
>    \le \frac{2\,q^{d/2}}{d}.
>    $$
>
>    すなわち$q, d$に依らない絶対定数$2$（$q \ge 3$ではさらに$\frac{3}{2}$）による$I_q(d) = \frac{q^d}{d} + O\!\left(\frac{q^{d/2}}{d}\right)$が成立し、誤差オーダー$\frac{q^{d/2}}{d}$は$d = 2^r$（$r \in \mathbb{N}$）において最良である。

**証明.** **(1)** $\mathcal{M}_q(n)$の元の個数がすべての$n \in \mathbb{Z}_{\ge 0}$で$q^n$であることから、次数順にまとめた級数はべき級数$\sum_{n=0}^\infty q^n u^n$となる。コーシー＝アダマールの公式（<!--ref:complex-powers#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->）を$c_n = q^n$へ適用すると$\limsup_{n\to\infty}\lvert c_n\rvert^{1/n} = q$ゆえ収束半径は$R = \frac{1}{q}$であり、開円板$\lvert u\rvert < \frac{1}{q}$上で絶対かつ広義一様収束して$\frac{1}{1 - qu}$に一致する。また$\sum_{f \in \mathcal{M}_q} \lvert u\rvert^{\deg f} = \sum_{n=0}^\infty (q\lvert u\rvert)^n < \infty$より順序に依らず絶対収束する。一方$\lvert u\rvert \ge \frac{1}{q}$では次数$n$ごとの部分和の差$\lvert q^n u^n\rvert \ge 1$が$0$に収束しないため、次数順に並べた級数は発散し、絶対収束も成り立たない。

次にオイラー積の絶対収束と一致を示す。任意の$0 < r < \frac{1}{q}$に対して閉円板$K := \overline{D(0, r)}$上で

$$
\sum_{P \in \mathcal{I}_q} \sup_{u \in K} \lvert u^{\deg P}\rvert
= \sum_{d=1}^\infty I_q(d)\,r^d
\le \sum_{d=1}^\infty q^d r^d
< \infty
$$

が成り立つ。したがって正則関数の無限積の収束定理（<!--ref:infinite-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-infinite-products-and-sine.md#thm-10-1)<!--/ref--> (1), (2)）を$1 + f_P(u) = 1 - u^{\deg P}$（$\lvert u\rvert < \frac{1}{q}$上では$0$にならない）へ適用すれば、積$\prod_{P \in \mathcal{I}_q}(1 - u^{\deg P})$は開円板$\lvert u\rvert < \frac{1}{q}$上で広義一様かつ各点絶対収束する非零正則関数を定める。さらにその逆数$E(u) := \prod_{P \in \mathcal{I}_q}(1 - u^{\deg P})^{-1}$について、有限部分集合$\mathcal{F}_N := \{P \in \mathcal{I}_q : \deg P \le N\}$に対する有限積と級数$Z_{\mathbb{F}_q[T]}(u) = \sum_{f \in \mathcal{M}_q} u^{\deg f}$との差を評価しよう。任意の$N \in \mathbb{N}$と$\lvert u\rvert < \frac{1}{q}$に対し、$P \in \mathcal{F}_N$の有限積を絶対収束級数の積として展開し（有限個の絶対収束等比級数$\sum_{e=0}^\infty u^{e\deg P}$の積は絶対収束して項別に掛けられる）、<!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (2)の一意分解を用いると、

$$
\prod_{\deg P \le N} \left(1 - u^{\deg P}\right)^{-1}
= \sum_{\substack{f \in \mathcal{M}_q \\ P \mid f \implies \deg P \le N}} u^{\deg f}
$$

が得られる。この和には$\deg f \le N$であるすべての$f \in \mathcal{M}_q$が含まれるため、$Z_{\mathbb{F}_q[T]}(u)$との差には$\deg f > N$のモニック多項式しか残らず、

$$
\left\lvert Z_{\mathbb{F}_q[T]}(u) - \prod_{\deg P \le N} \left(1 - u^{\deg P}\right)^{-1} \right\rvert
\le \sum_{n = N + 1}^\infty q^n \lvert u\rvert^n
= \frac{(q\lvert u\rvert)^{N+1}}{1 - q\lvert u\rvert}
\xrightarrow{N \to \infty} 0
$$

となる。ゆえに$\lvert u\rvert < \frac{1}{q}$上で$Z_{\mathbb{F}_q[T]}(u) = \prod_{P \in \mathcal{I}_q}(1 - u^{\deg P})^{-1} = \frac{1}{1 - qu}$が成立する。$u = q^{-s}$とおけば$\lvert u\rvert < \frac{1}{q} \iff q^{-\operatorname{Re}(s)} < q^{-1} \iff \operatorname{Re}(s) > 1$、かつ$u^{\deg f} = q^{-(\deg f)s} = \mathrm{N}(f)^{-s}$であるから、$\zeta_{\mathbb{F}_q[T]}(s) = \frac{1}{1 - q^{1-s}}$も直ちに従う。

有理型接続については、右辺$\frac{1}{1 - q^{1-s}} = \frac{1}{1 - e^{(1 - s)\log q}}$の分母が整関数であり、零点集合は$(1 - s)\log q \in 2\pi i\mathbb{Z}$すなわち$s_k = 1 + \frac{2\pi i k}{\log q}$（$k \in \mathbb{Z}$）に限られる。各$s_k$で分母の導関数は$(\log q)q^{1 - s_k} = \log q \ne 0$ゆえすべて単純極で留数は$\frac{1}{\log q}$、また分子は定数$1 \ne 0$ゆえ$\mathbb{C}$全域に零点は存在しない（解析接続の一意性は一致の定理による）。

**(2)** $\lvert u\rvert < \frac{1}{q}$上で$Z_{\mathbb{F}_q[T]}(u)^{-1} = \prod_{P \in \mathcal{I}_q}(1 - u^{\deg P}) = 1 - qu$に対して、<!--ref:infinite-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-infinite-products-and-sine.md#thm-10-1)<!--/ref--> (3)（無限積の項別対数微分、各コンパクト部分集合上の絶対・一様収束）を適用し、さらに$-u$を掛けて符号を反転させると、

$$
\begin{aligned}
u\frac{Z_{\mathbb{F}_q[T]}'(u)}{Z_{\mathbb{F}_q[T]}(u)}
&= \frac{qu}{1 - qu} = \sum_{n=1}^\infty q^n u^n \\
&= \sum_{P \in \mathcal{I}_q} \frac{(\deg P)\,u^{\deg P}}{1 - u^{\deg P}}.
\end{aligned}
$$

ここで各既約多項式$P \in \mathcal{I}_q$ごとに$\frac{(\deg P)\,u^{\deg P}}{1 - u^{\deg P}} = \sum_{k=1}^\infty (\deg P)\,u^{k\deg P}$と展開すると、$\lvert u\rvert < \frac{1}{q}$において二重級数は

$$
\sum_{P \in \mathcal{I}_q} \sum_{k=1}^\infty (\deg P)\,\lvert u\rvert^{k\deg P}
= \sum_{P \in \mathcal{I}_q} \frac{(\deg P)\,\lvert u\rvert^{\deg P}}{1 - \lvert u\rvert^{\deg P}}
< \infty
$$

と絶対収束する（$\frac{1}{1 - \lvert u\rvert^{\deg P}} \le \frac{1}{1 - q^{-1}}$かつ$\sum_P (\deg P)\lvert u\rvert^{\deg P} \le \sum_{d=1}^\infty d q^d \lvert u\rvert^d < \infty$）。よって無条件に和の順序を並べ替えて次数$n = k\deg P$ごとにまとめれば、定義より$\Lambda_q(P^k) = \deg P$、その他の$f \in \mathcal{M}_q$では$\Lambda_q(f) = 0$であるから、

$$
\begin{aligned}
\sum_{n=1}^\infty q^n u^n
&= \sum_{P \in \mathcal{I}_q} \sum_{k=1}^\infty \Lambda_q(P^k)\,u^{\deg(P^k)} \\
&= \sum_{f \in \mathcal{M}_q} \Lambda_q(f)\,u^{\deg f} \\
&= \sum_{n=1}^\infty \left(\sum_{f \in \mathcal{M}_q(n)} \Lambda_q(f)\right) u^n \\
&= \sum_{n=1}^\infty \left(\sum_{d \mid n} d\,I_q(d)\right) u^n
\end{aligned}
$$

が$\lvert u\rvert < \frac{1}{q}$上で成り立つ（最後の等号では$\deg(P^k) = k\deg P = n$ゆえ$d := \deg P$が$n$を割り切るごとに$P \in \mathcal{I}_q(d)$の寄与$d$がちょうど1回ずつ数えられる）。べき級数のテイラー係数の一意性（<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref--> (3)）により、すべての$n \in \mathbb{N}$で$\psi_q(n) = \sum_{d \mid n} d\,I_q(d) = q^n$が成立する。

**(3)** 関数$f(n) := n\,I_q(n)$および$g(n) := q^n$（$n \in \mathbb{N}$）に対して、(2)（あるいは<!--ref:frobenius-function-field#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref--> (4)）より$g(n) = \sum_{d \mid n} f(d)$がすべての$n \in \mathbb{N}$で成り立つ。したがってメビウスの反転公式（<!--ref:arithmetic-abel#thm-1-2|第{n}章 定理 {n}.2-->[第1章 定理 1.2](./ch01-arithmetic-and-abel-summation.md#thm-1-2)<!--/ref--> (1)）を適用すると、すべての$d \in \mathbb{N}$に対して

$$
\begin{aligned}
d\,I_q(d) &= \sum_{k \mid d} \mu(k)\,q^{d/k}, \\
I_q(d) &= \frac{1}{d}\sum_{k \mid d} \mu(k)\,q^{d/k}
\end{aligned}
$$

が得られる。さらに$d = 1$では$I_q(1) = q \ge 2 \ge 1$であり、$d \ge 2$では$k = 1$の項を分離して残りの真約数$k \ge 2$を$m := d/k \le d - 1$ですべて上から引くと、等比数列の和公式より

$$
\begin{aligned}
d\,I_q(d)
&\ge q^d - \sum_{m=1}^{d-1} q^m
= q^d - \frac{q^d - q}{q - 1} \\
&= \frac{(q - 2)q^d + q}{q - 1} > 0
\end{aligned}
$$

となるため、任意の素数冪$q \ge 2$と任意の次数$d \in \mathbb{N}$に対して$I_q(d) \ge 1$が従う（これは<!--ref:finite-fields#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref--> (4)における任意次数既約多項式の存在の数え上げによる別証でもある）。

**(4)** $d = 1$では$I_q(1) - \frac{q^1}{1} = q - q = 0$であり主張は自明に成り立つ。$d \ge 2$とする。$k \mid d$かつ$k \ge 2$ならば商$m := d/k$は$1 \le m \le \lfloor d/2\rfloor$を満たす相異なる正整数を走る。よって$k = 1$の項$q^d$を差し引き、三角不等式と$\lvert\mu(k)\rvert \le 1$を適用すると、

$$
\begin{aligned}
\left\lvert d\,I_q(d) - q^d\right\rvert
&= \left\lvert \sum_{\substack{k \mid d \\ k \ge 2}} \mu(k)\,q^{d/k}\right\rvert
\le \sum_{m=1}^{\lfloor d/2\rfloor} q^m \\
&= \frac{q\bigl(q^{\lfloor d/2\rfloor} - 1\bigr)}{q - 1}.
\end{aligned}
$$

両辺を$d$で割れば第1の不等式を得る。さらにすべての$q \ge 2$に対して$\frac{q}{q - 1} = 1 + \frac{1}{q - 1} \le 2$（$q \ge 3$では$\le \frac{3}{2}$）であり、$q^{\lfloor d/2\rfloor} - 1 < q^{d/2}$ゆえ第2の不等式

$$
\left\lvert I_q(d) - \frac{q^d}{d}\right\rvert \le \frac{2\,q^{d/2}}{d}
$$

がすべての素数冪$q \ge 2$とすべての$d \in \mathbb{N}$について一様に成り立つ<!--mn:mn-27-4-->。最後に$d = 2^r$（$r \in \mathbb{N}$）のとき、$d$の約数$k$のうち$\mu(k) \ne 0$すなわち無平方であるものは$k = 1$と$k = 2$のみであるから、

$$
I_q(2^r) = \frac{q^{2^r} - q^{2^{r-1}}}{2^r} = \frac{q^d}{d} - \frac{q^{d/2}}{d}
$$

となり、誤差の絶対値$\frac{q^{d/2}}{d}$は厳密に達成され、オーダー$O(q^{d/2}/d)$はこれ以上改良できない。$\blacksquare$

::: margin mn-27-4 | 多項式版リーマン予想と誤差オーダー | すべての素数冪$q \ge 2$とすべての$d \in \mathbb{N}$について一様に成り立つ
整数の世界では、無条件で言えるのは$\pi(x) = \operatorname{Li}(x) + O(x\exp(-c\sqrt{\log x}))$にとどまり、平方根誤差$O(\sqrt{x}\log x)$はリーマン予想と同値な大難問でした。多項式環$\mathbb{F}_q[T]$では素数サイズにあたる$q^d$と平方根サイズ$q^{d/2}$の差がすでに無条件・絶対定数$2$で証明されており、しかも$\zeta_{\mathbb{F}_q[T]}(s)$の極が$\operatorname{Re}(s) = 1$・零点なしであることから来る「明快な有理式構造」を反映しています。
:::

数式の中身を手で確かめるため、$\mathbb{F}_4[T]$と$\mathbb{F}_9[T]$の次数$d = 2$の既約多項式を個数公式と直接構成の両面から検算しておこう。

**手計算による検証 1（$\mathbb{F}_4[T]$ の $d = 2$：$q = 4$）.**
<!--ref:frobenius-function-field#thm-27-2|定理 {n}.2-->[定理 27.2](#thm-27-2)<!--/ref--> (3)より$I_4(2) = \frac{4^2 - 4}{2} = 6$である。組合せ論的にも、モニック2次多項式は全部で$4^2 = 16$個あり、可約なものは$1$次式の平方$(T - a)^2$が$4$個、相異なる$1$次式の積$(T - a)(T - b)$が$\binom{4}{2} = 6$個の計$10$個なので、既約なものは$16 - 10 = 6$個と一致する。

さらに6個すべてを具体的に書き出そう。$T^2 + aT + b \in \mathbb{F}_4[T]$が可約であるのは$\mathbb{F}_4$内に根を持つときに限る。$b = 0$なら$T = 0$が根ゆえ可約である。$b \in \mathbb{F}_4^\times$のとき、$\mathbb{F}_4$上の2乗写像$\varphi_2$は全単射ゆえ$b = u^2$となる$u \in \mathbb{F}_4^\times$がただ1つ定まる（$1 = 1^2,\ \omega = (\omega + 1)^2,\ \omega + 1 = \omega^2$）。$T = uY$と変数変換すると$T^2 + aT + b = u^2(Y^2 + cY + 1)$（$c := a/u$）となる。ここで$\mathbb{F}_4$の各元$c$を調べよう：
- $c = 0$では$Y^2 + 1 = (Y + 1)^2$で可約。
- **$c = 1$では$Y^2 + Y + 1 = (Y - \omega)(Y - \omega - 1)$となり可約**（$\mathbb{F}_2$上では既約だった多項式が、拡大体$\mathbb{F}_4$へ移ると分解する典型例である！）。
- $c = \omega$のとき$Y^2 + \omega Y + 1$に$Y = 0, 1, \omega, \omega + 1$を順に代入すると、値は$1,\ \omega,\ \omega + 1,\ \omega$となりすべて非零。よって既約である。
- $c = \omega + 1$のとき$Y^2 + (\omega + 1)Y + 1$に$Y = 0, 1, \omega, \omega + 1$を代入すると、値は$1,\ \omega + 1,\ \omega + 1,\ \omega$となりすべて非零。よって既約である。

各$b \in \{1, \omega, \omega + 1\}$（3通り）について$a = u c$（$c \in \{\omega, \omega + 1\}$の2通り）を計算すると、ちょうど$3 \times 2 = 6$個のモニック既約多項式

$$
\begin{aligned}
T^2 + \omega T + 1, &\qquad T^2 + (\omega + 1)T + 1, \\
T^2 + T + \omega, &\qquad T^2 + \omega T + \omega, \\
T^2 + (\omega + 1)T + (\omega + 1), &\qquad T^2 + T + (\omega + 1)
\end{aligned}
$$

が得られる。ちなみにこれら6個が§27.1の計算例1で見た$\mathbb{F}_2[X]$の次数$4$の既約多項式3個を$\mathbb{F}_4[X]$上でそれぞれ2つの2次既約因子に分解したものに対応していることは、<!--ex:frobenius-function-field#exr-27-1|問題 {n}.1-->[問題 27.1](../exercises/ex27.md#exr-27-1)<!--/ex-->で確かめよう。

**手計算による検証 2（$\mathbb{F}_9[T]$ の $d = 2$：$q = 9$）.**
個数公式より$I_9(2) = \frac{9^2 - 9}{2} = 36$である（全$81$個から平方$9$個と$\binom{9}{2} = 36$個＝計$45$個の可約式を引くと$36$個）。標数$3$では$2^{-1} = 2 = -1$なので、モニック2次多項式を平方完成すると

$$
T^2 + aT + b = (T - a)^2 - (a^2 - b) \qquad (a, b \in \mathbb{F}_9)
$$

となる（展開すれば$(T - a)^2 = T^2 - 2aT + a^2 = T^2 + aT + a^2$ゆえ恒等式である）。したがって$T^2 + aT + b$が$\mathbb{F}_9[T]$で既約であるための必要十分条件は、判別式$\Delta := a^2 - b$が$\mathbb{F}_9$内の平方元でないことである。巡回群$\mathbb{F}_9^\times = \langle \gamma\rangle$（位数$8$、$\gamma = 1 + j$）の中で平方元は偶数冪$1, \gamma^2, \gamma^4, \gamma^6$の4個（＋$0$で計5個）、非平方元は奇数冪$\gamma = 1 + j,\ \gamma^3 = 1 + 2j,\ \gamma^5 = 2 + 2j,\ \gamma^7 = 2 + j$の4個である。よって各$a \in \mathbb{F}_9$（9通り）に対し$b = a^2 - \Delta$を決める非平方元$\Delta$が4通りずつ存在し、計$9 \times 4 = 36$個の既約多項式がすべて尽くされる。

参考として、小さな$q$と次数$d$に対する既約多項式個数$I_q(d)$と漸近主項$q^d/d$との比較を次の表にまとめる。

<a id="table-27-1"></a>

| $q$ | $d$ | $\#\mathcal{M}_q(d) = q^d$ | $I_q(d)$ | 主項 $q^d/d$ | 誤差 $I_q(d) - q^d/d$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $2$ | $0$ | $1$ | —（定数 $1$） | — | — |
| $2$ | $1$ | $2$ | $2$ | $2.0$ | $0$ |
| $2$ | $2$ | $4$ | $1$ | $2.0$ | $-1.0$ |
| $2$ | $3$ | $8$ | $2$ | $2.667\dots$ | $-0.667\dots$ |
| $2$ | $4$ | $16$ | $3$ | $4.0$ | $-1.0$ |
| $3$ | $1$ | $3$ | $3$ | $3.0$ | $0$ |
| $3$ | $2$ | $9$ | $3$ | $4.5$ | $-1.5$ |
| $3$ | $3$ | $27$ | $8$ | $9.0$ | $-1.0$ |
| $3$ | $4$ | $81$ | $18$ | $20.25$ | $-2.25$ |
| $4$ | $1$ | $4$ | $4$ | $4.0$ | $0$ |
| $4$ | $2$ | $16$ | $6$ | $8.0$ | $-2.0$ |
| $4$ | $3$ | $64$ | $20$ | $21.333\dots$ | $-1.333\dots$ |
| $9$ | $1$ | $9$ | $9$ | $9.0$ | $0$ |
| $9$ | $2$ | $81$ | $36$ | $40.5$ | $-4.5$ |
| $9$ | $3$ | $729$ | $240$ | $243.0$ | $-3.0$ |

表を一目見れば、$d = 2$と$d = 4$では誤差がちょうど$-\frac{q^{d/2}}{d}$に張り付いているのに対し、奇数の次数$d = 3$では$q^{3/2}/3$よりはるかに小さい$-\frac{q}{3}$にとどまっている（$k = 3$しか真の無平方約数がないためである）。

---

<a id="sec-27-3"></a>
## §27.3 関数体$\mathbb{F}_q(T)$と数体$\mathbb{Q}$の「ロゼッタ辞書」

::: prereq
### $\zeta(s)$の無限素点因子と関数等式 | <!--ref:functional-equation#thm-13-2|第{n}章 §{n}.2 定理 {n}.2-->[第13章 §13.2 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->・<!--ref:functional-equation#sec-13-3|§{n}.3-->[§13.3](./ch13-functional-equation-and-xi.md#sec-13-3)<!--/ref-->
有限素点のオイラー積$\prod_p(1 - p^{-s})^{-1}$に無限素点の因子$\Gamma_\mathbb{R}(s) = \pi^{-s/2}\Gamma(s/2)$を補って完備化することで関数等式$\xi(s) = \xi(1 - s)$が生まれる構造。

### フォン・マンゴルト明示公式とRHの誤差同値性 | <!--ref:explicit-formula#thm-23-1|第{n}章 §{n}.2 定理 {n}.1-->[第23章 §23.2 定理 23.1](./ch23-explicit-formula-and-spectrum.md#thm-23-1)<!--/ref-->・<!--ref:pnt#thm-25-3|第{n}章 §{n}.3 定理 {n}.3-->[第25章 §25.3 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->
$\psi_0(x)$の零点展開と、リーマン予想（$\operatorname{Re}(\rho) = \frac{1}{2}$）が平方根型誤差評価$\psi(x) = x + O(\sqrt{x}(\log x)^2)$と同値であること。

### フロベニウス自己同型と$\mathbb{F}_q[T]$のゼータ関数 | <!--ref:frobenius-function-field#prop-27-1|§{n}.1 命題 {n}.1-->[§27.1 命題 27.1](#prop-27-1)<!--/ref-->・<!--ref:frobenius-function-field#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref-->・<!--ref:frobenius-function-field#thm-27-2|§{n}.2 定理 {n}.2-->[§27.2 定理 27.2](#thm-27-2)<!--/ref-->
有限体上の可逆なフロベニウス写像、$\mathbb{F}_q[T]$のゼータ関数$\zeta_{\mathbb{F}_q[T]}(s) = \frac{1}{1 - q^{1-s}}$、および既約多項式の個数公式$I_q(d) = \frac{q^d}{d} + O(q^{d/2}/d)$。
:::

<!--ref:frobenius-function-field#thm-27-2|定理 {n}.2-->[定理 27.2](#thm-27-2)<!--/ref-->で得られた$\zeta_{\mathbb{F}_q[T]}(s) = \frac{1}{1 - q^{1 - s}}$を眺めて、鋭い読者なら1つの疑問に気づくはずである。「<!--chtext:functional-equation-->第13章<!--/chtext-->のリーマン・ゼータ関数には$s \leftrightarrow 1 - s$の美しい関数等式があったのに、$\zeta_{\mathbb{F}_q[T]}(s) = \frac{1}{1 - q^{1 - s}}$では$s$を$1 - s$に取り替えると$\frac{1}{1 - q^s}$になり、極の位置さえ$\operatorname{Re}(s) = 1$から$\operatorname{Re}(s) = 0$へずれてしまって対称にならないのはなぜだろうか。」

その答えは、<!--ref:functional-equation#sec-13-3|第{n}章 §{n}.3-->[第13章 §13.3](./ch13-functional-equation-and-xi.md#sec-13-3)<!--/ref-->で見た「有限素点と無限素点の合流」そのものである！ $\zeta_{\mathbb{F}_q[T]}(s) = \prod_{P \in \mathcal{I}_q}(1 - \mathrm{N}(P)^{-s})^{-1}$は、多項式環$\mathbb{F}_q[T]$の既約多項式$P$——幾何学的にはアフィン直線$\mathbb{A}^1$上の閉点に対応する**有限素点**——だけを掛け合わせた**アフィン・ゼータ関数**であり、有理関数体$\mathbb{F}_q(T)$が持つもう1つの素点、すなわち**無限遠素点$\infty$**（幾何学的には射影直線$\mathbb{P}^1$の無限遠点）を欠いているのである。

では、多項式環の商体である有理関数体$\mathbb{F}_q(T)$における「無限遠素点$\infty$」とは何だろうか。各既約多項式$P \in \mathcal{I}_q$に対しては、任意の非零有理式$R = f/g \in \mathbb{F}_q(T)^\times$（$f, g \in \mathbb{F}_q[T] \setminus \{0\}$）を$P$のべきで割れる回数、すなわち$P$-進付値$\nu_P(R) := \nu_P(f) - \nu_P(g) \in \mathbb{Z}$（ここで$\nu_P(f)$は$f$が$P$で割り切れる最大指数）が定まり、絶対値$\lvert R\rvert_P := q^{-(\deg P)\nu_P(R)} = \mathrm{N}(P)^{-\nu_P(R)}$を考えることができる（$P$でたくさん割り切れるほど$\lvert R\rvert_P$が小さくなる）。

同様に、変数$U := 1/T$とおいて「無限遠$T = \infty$すなわち$U = 0$で何回消えるか」を測るのが、**無限遠での付値**

$$
\nu_\infty(f/g) := \deg g - \deg f \in \mathbb{Z}
$$

である。実際$f/g = U^{\deg g - \deg f} \cdot \frac{\tilde{f}(U)}{\tilde{g}(U)}$（$\tilde{f}(0) \ne 0,\ \tilde{g}(0) \ne 0$）と書けるため、$\nu_\infty(R)$はちょうど$U = 0$での零点の位数（負なら極の位数）を表し、$\nu_\infty(R) \ge 0$なる元は$U = 0$で値$R(\infty) \in \mathbb{F}_q$をとる。したがって無限遠素点$\infty$の剰余体は$\mathbb{F}_q$（次数$\deg(\infty) = 1$、ノルム$\mathrm{N}(\infty) = q^1 = q$）であり、その絶対値は$\lvert R\rvert_\infty := q^{-\nu_\infty(R)} = q^{\deg f - \deg g}$、対応する局所オイラー因子は$(1 - \mathrm{N}(\infty)^{-s})^{-1} = (1 - q^{-s})^{-1} = (1 - u)^{-1}$となる。

<a id="prop-27-2"></a>
> **命題 27.2（無条件：$\mathbb{F}_q(T)$の積公式と無限遠因子付き完備化ゼータ関数の関数等式）**
> 1. **積公式**
>    任意の非零有理式$R \in \mathbb{F}_q(T)^\times$に対して、有限素点$P \in \mathcal{I}_q$と無限遠素点$\infty$にわたる付値和および絶対値積は恒等的に釣り合う：
>
>    $$
>    \begin{aligned}
>    \nu_\infty(R) + \sum_{P \in \mathcal{I}_q} (\deg P)\,\nu_P(R) &= 0, \\
>    \lvert R\rvert_\infty \prod_{P \in \mathcal{I}_q} \lvert R\rvert_P &= 1.
>    \end{aligned}
>    $$
>
> 2. **アフィン・ゼータと無限遠因子付き完備化ゼータの区別および関数等式**
>    無限遠素点$\infty$の局所因子$(1 - u)^{-1} = (1 - q^{-s})^{-1}$を$\mathbb{F}_q[T]$のアフィン・ゼータ関数に掛けた**完備化ゼータ関数**
>
>    $$
>    \begin{aligned}
>    Z_{\mathbb{P}^1}(u)
>    &:= (1 - u)^{-1} Z_{\mathbb{F}_q[T]}(u) = \frac{1}{(1 - u)(1 - qu)}, \\
>    \widehat{\zeta}_{\mathbb{F}_q(T)}(s)
>    &:= (1 - q^{-s})^{-1}\zeta_{\mathbb{F}_q[T]}(s) = \frac{1}{(1 - q^{-s})(1 - q^{1 - s})}
>    \end{aligned}
>    $$
>
>    は、$\lvert u\rvert < \frac{1}{q}$で次の指数母関数表示を持つ（ここで$N_n(\mathbb{P}^1) := q^n + 1$は射影直線$\mathbb{P}^1(\mathbb{F}_{q^n}) = \mathbb{F}_{q^n} \sqcup \{\infty\}$の有理点個数である）：
>
>    $$
>    Z_{\mathbb{P}^1}(u) = \exp\!\left(\sum_{n=1}^\infty \frac{q^n + 1}{n}\,u^n\right).
>    $$
>
>    さらに$\xi_{\mathbb{F}_q(T)}(s) := q^{-s}\widehat{\zeta}_{\mathbb{F}_q(T)}(s) = \frac{1}{(q^s - 1)(1 - q^{1-s})}$とおけば、$s \in \mathbb{C} \setminus \bigcup_{k \in \mathbb{Z}}\{\frac{2\pi i k}{\log q},\ 1 + \frac{2\pi i k}{\log q}\}$上で完全に左右対称な関数等式
>
>    $$
>    \xi_{\mathbb{F}_q(T)}(1 - s) = \xi_{\mathbb{F}_q(T)}(s),
>    $$
>
>    同値に$\widehat{\zeta}_{\mathbb{F}_q(T)}(1 - s) = q^{1 - 2s}\widehat{\zeta}_{\mathbb{F}_q(T)}(s)$および$Z_{\mathbb{P}^1}\bigl(\frac{1}{qu}\bigr) = qu^2 Z_{\mathbb{P}^1}(u)$が成り立つ。

**証明.** **(1)** $R = f/g$に対し$f = c_1\prod_{P \in \mathcal{I}_q} P^{a_P}$、$g = c_2\prod_{P \in \mathcal{I}_q} P^{b_P}$（$c_1, c_2 \in \mathbb{F}_q^\times$、有限個を除き$a_P = b_P = 0$）と一意分解すると、$\nu_P(R) = a_P - b_P$であり、次数を比較すれば$\deg f = \sum_P a_P\deg P$、$\deg g = \sum_P b_P\deg P$となる。よって$\sum_P (\deg P)\nu_P(R) = \deg f - \deg g = -\nu_\infty(R)$（有限和）、すなわち$\nu_\infty(R) + \sum_{P \in \mathcal{I}_q}(\deg P)\nu_P(R) = 0$が成り立ち、$q$のべき乗をとれば$\lvert R\rvert_\infty\prod_P \lvert R\rvert_P = 1$を得る。

**(2)** $\lvert u\rvert < \frac{1}{q} \le \frac{1}{2} < 1$において$\sum_{n=1}^\infty \frac{u^n}{n}$と$\sum_{n=1}^\infty \frac{(qu)^n}{n}$はともに絶対収束し、$w = u$および$w = qu$（$\lvert w\rvert < 1$）における複素対数のテイラー級数$\sum_{n=1}^\infty \frac{w^n}{n} = -\operatorname{Log}(1 - w)$（両辺を微分すれば$(1 - w)^{-1}$に一致し$w = 0$で$0$ゆえ<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->と一致の定理から成立）の指数をとれば$(1 - u)^{-1} = \exp\bigl(\sum_{n=1}^\infty \frac{u^n}{n}\bigr)$および$(1 - qu)^{-1} = \exp\bigl(\sum_{n=1}^\infty \frac{q^n u^n}{n}\bigr)$となる。掛け合わせれば

$$
Z_{\mathbb{P}^1}(u)
= \frac{1}{(1 - u)(1 - qu)}
= \exp\!\left(\sum_{n=1}^\infty \frac{q^n + 1}{n}\,u^n\right)
$$

を得る（同様に$Z_{\mathbb{F}_q[T]}(u) = \exp\bigl(\sum_{n=1}^\infty \frac{q^n}{n}u^n\bigr)$であり、指数内の$q^n = \#\mathbb{A}^1(\mathbb{F}_{q^n})$がアフィン直線上の点数、$+1$が無限遠点の寄与である）。最後に$s \mapsto 1 - s$を$\xi_{\mathbb{F}_q(T)}(s)$へ代入すると、分母$(q^s - 1)(1 - q^{1 - s}) = -(1 - q^s)(1 - q^{1 - s})$において2つの因子がそっくり入れ替わるだけなので$\xi_{\mathbb{F}_q(T)}(1 - s) = \xi_{\mathbb{F}_q(T)}(s)$が直ちに成立する。これを$q^{-s}\widehat{\zeta}_{\mathbb{F}_q(T)}(s)$と$u = q^{-s}$（$\frac{1}{qu} = q^{s - 1}$）で書き直せば残りの2式も従う。$\blacksquare$

ここで$\mathbb{Q}$の積公式$\lvert r\rvert_\infty\prod_{p \in \mathcal{P}}\lvert r\rvert_p = 1$（$r \in \mathbb{Q}^\times$；$\lvert r\rvert_\infty$は通常の実絶対値、$\lvert r\rvert_p := p^{-\nu_p(r)}$）と見比べてみよう。有理数体$\mathbb{Q}$では有限素点$p$の積$\zeta(s)$だけでは非対称であり、無限素点の因子$\Gamma_{\mathbb{R}}(s) = \pi^{-s/2}\Gamma(s/2)$を補って初めて$\xi(s) = \xi(1 - s)$が成立した。それとまったく平行して、関数体$\mathbb{F}_q(T)$でもアフィン・ゼータ$\zeta_{\mathbb{F}_q[T]}(s)$だけでは極が$s = 1$列にしかなく非対称であり、無限遠素点$\infty$の局所因子$(1 - q^{-s})^{-1}$と重み$q^{-s}$を補った完備化ゼータ$\xi_{\mathbb{F}_q(T)}(s)$において初めて$s = 0$列と$s = 1$列に極を持つ完全な関数等式が現れるのである<!--mn:mn-27-5-->。

::: margin mn-27-5 | 2つのゼータの明確な区別 | アフィン・ゼータ$\zeta_{\mathbb{F}_q[T]}(s)$だけでは極が$s = 1$列にしかなく非対称
以降の章でも、多項式環の整イデアルを数えるアフィン・ゼータと、無限遠素点を加えた完備化（射影曲線）の合同ゼータ$Z(C, u)$は必ず区別して扱います。両者の差は無限遠点での「点の個数」（$\mathbb{P}^1$なら$+1$点）を数えるかどうかに対応します。
:::

<!--ref:frobenius-function-field#prop-27-2|命題 {n}.2-->[命題 27.2](#prop-27-2)<!--/ref-->の積公式と2つのゼータの差異を、具体的な有理式と級数展開で手計算して腑に落とそう。

**手計算による検証 3（$\mathbb{F}_2(T)$ の積公式と $Z_{\mathbb{F}_2[T]}(u)$ 対 $Z_{\mathbb{P}^1}(u)$）.**
$\mathbb{F}_2(T)$の有理式$R(T) := \frac{T^3 + T + 1}{T^2(T + 1)}$を考える。分母・分子の既約因子は$P_1 = T$（次数$1$、$\nu_T(R) = -2$）、$P_2 = T + 1$（次数$1$、$\nu_{T+1}(R) = -1$）、および<!--ex:frobenius-function-field#exr-27-1|問題 {n}.1-->[問題 27.1](../exercises/ex27.md#exr-27-1)<!--/ex-->で既約性を確かめる$P_3 = T^3 + T + 1$（次数$3$、$\nu_{P_3}(R) = +1$）のみである。一方、無限遠での付値は$\nu_\infty(R) = \deg(T^2(T+1)) - \deg(T^3 + T + 1) = 3 - 3 = 0$となる。したがって

$$
\nu_\infty(R) + \sum_{P \in \mathcal{I}_2} (\deg P)\,\nu_P(R)
= 0 + 1 \cdot (-2) + 1 \cdot (-1) + 3 \cdot 1 = 0
$$

であり、絶対値積も$\lvert R\rvert_\infty \lvert R\rvert_T \lvert R\rvert_{T+1} \lvert R\rvert_{P_3} = 2^0 \cdot 2^2 \cdot 2^1 \cdot 2^{-3} = 1$と完全に釣り合う（$\mathbb{Q}$で$r = \frac{5}{2^2 \cdot 3}$に対する$\lvert r\rvert_\infty \lvert r\rvert_2 \lvert r\rvert_3 \lvert r\rvert_5 = \frac{5}{12} \cdot 4 \cdot 3 \cdot \frac{1}{5} = 1$とまったく同じ構造である）。

次に$q = 2$でアフィン・ゼータ$Z_{\mathbb{F}_2[T]}(u) = \frac{1}{1 - 2u}$と無限遠因子付き完備化ゼータ$Z_{\mathbb{P}^1}(u) = \frac{1}{(1 - u)(1 - 2u)}$のべき級数展開を比べよう：

$$
\begin{aligned}
Z_{\mathbb{F}_2[T]}(u)
&= 1 + 2u + 4u^2 + 8u^3 + 16u^4 + \cdots, \\
Z_{\mathbb{P}^1}(u)
&= \frac{1}{1 - u}\sum_{m=0}^\infty 2^m u^m
= 1 + 3u + 7u^2 + 15u^3 + 31u^4 + \cdots.
\end{aligned}
$$

アフィン版の第$n$項係数が$\#\mathcal{M}_2(n) = 2^n$であるのに対し、射影版の第$n$項係数は$1 + 2 + \cdots + 2^n = 2^{n+1} - 1$であり、その対数微分$u\frac{Z_{\mathbb{P}^1}'(u)}{Z_{\mathbb{P}^1}(u)} = \frac{u}{1 - u} + \frac{2u}{1 - 2u} = \sum_{n=1}^\infty (2^n + 1)u^n$の係数はちょうど射影直線$\mathbb{P}^1(\mathbb{F}_{2^n})$の点数$2^n + 1$（アフィンの$2^n$点＋無限遠の$1$点）になる。さらに$\mathbb{P}^1$上の$2$次既約閉点は$u$ではなく次数$2$の有限素点に対応し、無限遠点の寄与$u$は$s \leftrightarrow 1 - s$の鏡像対称性を回復するための欠くことのできない片割れなのである。

また<!--ref:frobenius-function-field#prop-27-2|命題 {n}.2-->[命題 27.2](#prop-27-2)<!--/ref--> (2)に現れた補正因子$q^{-s}$の役割も確認しておこう。<!--ref:functional-equation#sec-13-3|第{n}章 §{n}.3-->[第13章 §13.3](./ch13-functional-equation-and-xi.md#sec-13-3)<!--/ref-->のリーマン・ゼータ関数の場合、完備化因子$\Gamma_\mathbb{R}(s) = \pi^{-s/2}\Gamma(s/2)$は$s = 0$と$s = 1$の極を持たず$\pi^{-s/2}$が定数・導手スケールを担っていたが、関数体$\mathbb{F}_q(T)$では$\widehat{\zeta}_{\mathbb{F}_q(T)}(s)$がすでに有限素点と無限遠素点の積でありながら、さらに$q^{-s} = u$（幾何学的には$\mathbb{P}^1$の種数$g = 0$に対する$q^{(g - 1)s}$に相当する重み因子）を掛けることで、$s \mapsto 1 - s$の変換時に$q^{-s}(1 - q^{-s})^{-1}(1 - q^{1-s})^{-1}$の符号を除く左右の対称性が完全に一致する。次章（<!--ch:congruence-zeta-->[第28章](../outline.md#ch-congruence-zeta)<!--/ch-->）で一般の種数$g$の代数曲線へ進むと、この関数等式は$Z(C, \frac{1}{qu}) = q^{1 - g} u^{2 - 2g} Z(C, u)$という形へ自然に拡張されることになる。

これで第IV部全体を貫く見取り図——数体$\mathbb{Q}$の世界と関数体$\mathbb{F}_q(T)$の世界を翻訳する「ロゼッタ辞書」——が完成した。両世界の対応を1つの一覧表にまとめよう。

<a id="table-27-2"></a>

| 概念・対象 | 数体側（$\mathbb{Z}$と$\mathbb{Q}$） | 関数体側（$\mathbb{F}_q[T]$と$\mathbb{F}_q(T)$） | 対照のポイント |
| :--- | :--- | :--- | :--- |
| 整数環 | 有理整数環 $\mathbb{Z}$ | 多項式環 $\mathbb{F}_q[T]$ | 単項イデアル整域・一意分解整域 |
| 商体（大域体） | 有理数体 $\mathbb{Q}$ | 有理関数体 $\mathbb{F}_q(T)$ | 1次元大域体の2つの基本例 |
| 単数群 | $\{\pm 1\}$（位数$2$） | $\mathbb{F}_q^\times$（位数$q - 1$） | 有限群ゆえ標準代表の選択が可能 |
| 標準代表系 | 正の整数 $n \in \mathbb{N}$（$1$を含む） | モニック多項式 $f \in \mathcal{M}_q$（$1$を含む） | 定数$1$がオイラー積の起点 |
| ノルム（サイズ） | $n = \#(\mathbb{Z}/n\mathbb{Z})$ | $\mathrm{N}(f) = q^{\deg f} = \#(\mathbb{F}_q[T]/(f))$ | $\deg(fg) = \deg f + \deg g$で乗法的 |
| 素元・素イデアル | 素数 $p \in \mathcal{P}$ | モニック既約多項式 $P \in \mathcal{I}_q$ | どちらも無数に存在（$I_q(d) \ge 1$） |
| 素点の剰余体 | 有限体 $\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$ | 有限体 $\mathbb{F}_{q^{\deg P}} \cong \mathbb{F}_q[T]/(P)$ | どちらも有限体！ |
| 無限素点 | 実絶対値 $\lvert x\rvert_\infty$（アルキメデス付値） | 次数付値 $\lvert R\rvert_\infty = q^{\deg R}$（非アルキメデス） | 積公式 $\lvert x\rvert_\infty \prod_v \lvert x\rvert_v = 1$ |
| アフィン・ゼータ | $\zeta(s) = \sum_{n=1}^\infty n^{-s}$（極$s = 1$） | $\zeta_{\mathbb{F}_q[T]}(s) = \frac{1}{1 - q^{1 - s}}$（$u = q^{-s}$） | アフィン側は無限遠因子を欠く |
| 無限遠因子・完備化 | $\pi^{-s/2}\Gamma(s/2)\zeta(s)$ | $(1 - q^{-s})^{-1}\zeta_{\mathbb{F}_q[T]}(s) \cdot q^{-s}$ | $s \leftrightarrow 1 - s$の関数等式が成立 |
| フォン・マンゴルト和 | $\psi(x) = \sum_{n \le x} \Lambda(n) \sim x$ | $\psi_q(n) = \sum_{f \in \mathcal{M}_q(n)} \Lambda_q(f) = q^n$ | 関数体では主項が誤差ゼロで一致 |
| 素数分布の誤差 | RH $\iff \pi(x) = \operatorname{li}(x) + O(\sqrt{x}\log x)$ | $I_q(d) = \frac{q^d}{d} + O\!\left(\frac{q^{d/2}}{d}\right)$（絶対定数$2$） | 平方根誤差が関数体では無条件 |

しかし、このロゼッタ辞書は「似ている点」だけでなく、**なぜ関数体側ではリーマン予想に相当する問題が20世紀前半のうちに解決し、数体側では167年もの間未解決の難問であり続けたのか**という「決定的な違い」をも鮮やかに照らし出す。異なる点は本質的に次の3つに集約される：

1. **有限の定数体$\mathbb{F}_q$と幾何学的舞台の有無**
   多項式環$\mathbb{F}_q[T]$は係数体$\mathbb{F}_q$を内部に含むため、定数倍や変数$T$そのものが「$\mathbb{F}_q$上の直線$\mathbb{A}^1$（無限遠を足せば$\mathbb{P}^1$）の座標関数」という幾何学的意味を持つ。これに対し、整数環$\mathbb{Z}$の内部には部分体（定数体）が存在せず、足し算$1 + 1 = 2$によって素数たちが互いに混ざり合うため、素数$p$を$\mathbb{F}_q$上の幾何学的な点として扱う直接の定数体がない。
2. **ノルム$q^d$の量子化による有理性 vs $\log p$の超越性**
   $\mathbb{F}_q[T]$ではすべてのノルムが$q^d$という$q$の整数乗に限られるため、変数$u = q^{-s}$で書けばゼータ関数は単なる有理関数$\frac{1}{1 - qu}$に折り畳まれる。一方$\mathbb{Q}$では相異なる素数の対数$\log p_1, \log p_2, \dots$が$\mathbb{Q}$上一次独立（算術の基本定理より$p_1^{a_1} = p_2^{a_2}$なら$a_1 = a_2 = 0$）であるため、$p^{-s} = e^{-s\log p}$を1つの変数$u$に揃えることができず、$\zeta(s)$は無限個の非自明零点を持つ超越関数となる。
3. **フロベニウス写像$x \mapsto x^q$の存在と不在**
   最も決定的なのが第3の差である。標数$p$の関数体やその拡大体の上には、$(x + y)^q = x^q + y^q$を満たす非自明な自己準同型$\mathrm{Frob}_q\colon x \mapsto x^q$が鎮座している。ところが標数$0$の有理数体$\mathbb{Q}$上の体自己準同型は、$1 \mapsto 1$から$n \mapsto n$（$n \in \mathbb{Z}$）、さらに$a/b \mapsto a/b$が強制されるため**恒等写像ただ1つしか存在しない**！ つまり数体$\mathbb{Q}$には、$x^p$のように加算を保ったまま元のサイズを$p$乗に跳ね上げる写像がないのである。

::: tip ここを覚えておこう（後の章への伏線）：フロベニウスの行方と「整数上の代替装置」
1. **次章〜<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->（曲線版RHとステパノフ法）**
   $\mathbb{F}_q[T]$そのもののゼータは$(1 - q^{1-s})^{-1}$で零点を持ちませんが、次章（<!--ch:congruence-zeta-->[第28章](../outline.md#ch-congruence-zeta)<!--/ch-->）で$\mathbb{F}_q[T]$を2次拡大した代数曲線$y^2 = f(x)$の合同ゼータ関数$Z(C, u)$へ移ると、分子に$2g$次の多項式$P(u)$が現れて零点が$\lvert u\rvert = q^{-1/2}$（$\operatorname{Re}(s) = \frac{1}{2}$）に並びます。そして<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->のステパノフ法では、まさにフロベニウス$X^q$が補助多項式を消えなくさせる主役として働きます。
2. **第V部（<!--ch:number-fields-->[第35章](../outline.md#ch-number-fields)<!--/ch-->〜<!--ch:main-inequality-->[第44章](../outline.md#ch-main-inequality)<!--/ch-->への長大な伏線）**
   $\mathbb{Q}$全体にはフロベニウスがありませんが、整数環を2次体やCM体の整数環$\mathcal{O}_K$へ広げ、素数$p$で割った有限剰余環$\mathcal{O}_K/p\mathcal{O}_K$を覗くと、そこが2次拡大体$\mathbb{F}_{p^2}$になる素数（**不活性素数**）が現れ、局所的なフロベニウス自己同型$x \mapsto x^p$が蘇ります（<!--ch:number-fields-->[第35章](../outline.md#ch-number-fields)<!--/ch-->）。2026年のアルポゲらの証明（[`[Alp26]`](../references/bibliography.md#bib-alp26)）では、この不活性素数による高い可除性とテータリフトの連鎖を組み合わせて、関数体におけるフロベニウス＋ステパノフ法の役割を整数上で再構築することになります。
:::

---

<a id="sec-27-4"></a>
## §27.4 演習問題

本節の理解を定着させるため、具体的な有限体$\mathbb{F}_8, \mathbb{F}_{16}$上の軌道計算、拡大体のトレース・ノルムと無限体$\mathbb{F}_p(T)$の非完全性、既約多項式の累積個数と無平方多項式の母関数、そして次章の予告となる$\mathbb{F}_q[T]$上のディリクレ$L$関数の多項式性と$\operatorname{Re}(s) = \frac{1}{2}$の零点計算を扱う4問を用意した。解答は[演習問題ページ](../exercises/ex27.md)の各問下の折りたたみ欄を参照せよ。

1. **問題 27.1（計算・構成｜★★☆）**
   $X^3 + X + 1 \in \mathbb{F}_2[X]$を用いて$\mathbb{F}_8$の全元と$\varphi_2$-軌道・最小多項式を計算して$X^8 - X$を分解し、さらに$\mathbb{F}_{16}$の全部分体と$I_2(4) = 3$個の4次既約多項式、ならびに絶対フロベニウス$\varphi_2$から相対フロベニウス$\mathrm{Frob}_4 = \varphi_2^2$へ移したときの軌道の分裂を調べよ（<!--ex:frobenius-function-field#exr-27-1|問題 {n}.1-->[問題 27.1](../exercises/ex27.md#exr-27-1)<!--/ex-->）。
2. **問題 27.2（証明・反例｜★★☆）**
   有限拡大$E = \mathbb{F}_{q^n}$におけるトレース$\operatorname{Tr}_{E/\mathbb{F}_q}(\alpha) := \sum_{j=0}^{n-1}\alpha^{q^j}$とノルム$\mathrm{N}_{E/\mathbb{F}_q}(\alpha) := \prod_{j=0}^{n-1}\alpha^{q^j}$の全射性を証明し、一方無限体$\mathbb{F}_p(T)$では$\varphi_p$の像$\mathbb{F}_p(T^p)$の固定体が$\mathbb{F}_p$で拡大次数$[\mathbb{F}_p(T) : \mathbb{F}_p(T^p)] = p$となることを示せ（<!--ex:frobenius-function-field#exr-27-2|問題 {n}.2-->[問題 27.2](../exercises/ex27.md#exr-27-2)<!--/ex-->）。
3. **問題 27.3（解析・評価｜★★☆）**
   次数$D$以下のモニック既約多項式の累積個数$\pi_q(D) := \sum_{d=1}^D I_q(d)$に対して一様誤差評価$\bigl\lvert \pi_q(D) - \sum_{d=1}^D \frac{q^d}{d}\bigr\rvert < 4\,q^{D/2}$および固定$q$での漸近式$\pi_q(D) = \frac{q}{q - 1}\frac{q^D}{D} + O_q(q^D/D^2)$を導き、さらに$\mathbb{F}_q[T]$のメビウス関数$\mu_q(f)$の母関数から次数$n \ge 2$の無平方モニック多項式の厳密個数$q^n - q^{n-1}$を求めよ（<!--ex:frobenius-function-field#exr-27-3|問題 {n}.3-->[問題 27.3](../exercises/ex27.md#exr-27-3)<!--/ex-->）。
4. **問題 27.4（応用・次章への架け橋｜★★★）**
   $\mathbb{F}_q[T]$の法$M(T)$（$\deg M = m \ge 1$）に関する非自明乗法的指標$\widetilde{\chi}$のディリクレ$L$関数$L(u, \widetilde{\chi})$が$m - 1$次以下の多項式になることを一般証明し、$\mathbb{F}_3[T]$の法$T^2 + 1$の位数$8$指標について$L(u, \widetilde{\chi}) = 1 + (\sqrt{2} - i)u$を求めて零点が臨界線$\operatorname{Re}(s) = \frac{1}{2}$に乗ることを手計算で確認せよ（<!--ex:frobenius-function-field#exr-27-4|問題 {n}.4-->[問題 27.4](../exercises/ex27.md#exr-27-4)<!--/ex-->）。

---

<a id="col-27-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――エミール・アルティンの1924年論文と関数体上のリーマン予想の誕生
#### 1. 高次合同式から2次関数体のゼータへ（アルティン1924年論文）

素数$p$を法とする有限体上の多項式環$\mathbb{F}_p[T]$の算術は、19世紀前半のガウスの遺稿や**リヒャルト・デデキント**（Richard Dedekind）以来の「高次合同式」の理論として研究されていた。そこに**リーマン・ゼータ関数と同じ解析的装置とリーマン予想の類似**を本格的に持ち込んだのが、オーストリア出身の数学者**エミール・アルティン**（Emil Artin）が1924年に学術誌 *Mathematische Zeitschrift* 第19巻へ発表した2編の論文（[`[Art1924]`](../references/bibliography.md#bib-art1924)）であった。

この2部作でアルティンは、奇素数$p$上の多項式環$\mathbb{F}_p[T]$を整数環$\mathbb{Z}$の平行世界とみなし、前半（算術篇）で無平方多項式$D(T) \in \mathbb{F}_p[T]$の平方根を添加した2次拡大体$\mathbb{F}_p(T)(\sqrt{D(T)})$の整数環とイデアル論、素多項式の分解法則、さらには無限遠での振る舞いに応じた「虚2次体」と「実2次体」の類比を綿密に構築した。

#### 2. 多項式の世界で初めて見えた「臨界線上の零点」と後世への展開

続く後半（解析篇、[`[Art1924]`](../references/bibliography.md#bib-art1924)）でアルティンは、この2次関数体のアフィン整数環に付随するゼータ関数および2次指標の$L$関数を定義した。そこでアルティンは、本節で扱った$\mathbb{F}_q[T]$の基本ゼータ関数$\frac{1}{1 - p^{1-s}}$と同様に$u = p^{-s}$とおくと2次拡大側のゼータ関数が有理関数に閉じること、そして関数等式が成り立つことを証明し、その非自明零点がすべて$\operatorname{Re}(s) = \frac{1}{2}$の直線上に並ぶとする**関数体上のリーマン予想**を定式化して、低次の実例を手計算で検証している。

歴史的に注意しておきたいのは、アルティンの1924年論文が$\mathbb{F}_p[T]$を底とする**アフィン環**の立場から定式化されており、無限遠の素点が引き起こす因子（$D(T)$の次数と最高次係数の平方性に依存する余分な因子）が別扱いになっていた点である。無限遠の素点を有限素点と対等に扱い、射影的な代数曲線の合同ゼータ関数$Z(C, u)$（次章<!--ch:congruence-zeta-->[第28章](../outline.md#ch-congruence-zeta)<!--/ch-->の主役）へと再定式化したのは、後続する**フリードリヒ・カール・シュミット**（Friedrich Karl Schmidt）の研究であった（原論文と後世の再構成の対比は[`[IK04]`](../references/bibliography.md#bib-ik04)等の標準解説を参照）。

その後、**ヘルムート・ハッセ**（Helmut Hasse）が楕円曲線（種数$g = 1$）に対してこの予想を証明し、**アンドレ・ヴェイユ**（André Weil）が任意の種数$g$の代数曲線に対して完全証明を与えた。そして1969年に**セルゲイ・ステパノフ**（Sergei Stepanov）が代数幾何の高度な道具を使わずにフロベニウス$X^q$と微分作用素だけで初等的な別証を切り拓き、それが<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->の完全証明、ひいては第V部で学ぶ現代のリーマン予想研究へと繋がっていくのである。
:::
