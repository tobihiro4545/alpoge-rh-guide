# 第<!--chnum:hermitian-lattices-->48<!--/chnum-->章 CM体上のエルミート格子——二つの双対と類数の有限性

<!--ch:lattice-poisson-theta..lattice-theta-poincare-->[第45章](./ch45-lattice-poisson-and-theta-series.md)〜[第47章](./ch47-lattice-theta-and-poincare-series.md)<!--/ch-->では、$\mathbb{R}^8$の格子$E_8$から生まれるテータ級数$\theta_{E_8}(\tau)$が重さ$4$のモジュラー形式空間$M_4(\mathrm{SL}_2(\mathbb{Z}))$に属し、$\dim M_4(\mathrm{SL}_2(\mathbb{Z})) = 1$という厳しさから$E_4$に一致して全殻の格子点数が決まる様子を見た。そこでは一つの対称性が一つの形式を決めていた。

では、同じ種類の対称性と行列式をもつ別の格子を並べてみたとき、形を変えても同じ格子しか現れないのだろうか、それとも局所的にはまったく見分けがつかないのに大域的には異なる格子が共存し得るのだろうか。ガウス数体$E := \mathbb{Q}(i)$上の空間$V := E^2$で、次の二つの行列が定めるエルミート形式を比べてみよう。

$$
H_1 := \begin{pmatrix} 1 & 0 \\ 0 & 5 \end{pmatrix}, \qquad
H_2 := \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}.
$$

ともにエルミート行列であり、行列式も$\det H_1 = \det H_2 = 5$で一致する。しかし$\mathbb{Z}[i]^2$上で$h_1(\mathbf{z}, \mathbf{z}) := \lvert z_1\rvert^2 + 5\lvert z_2\rvert^2$は$(1, 0)$で値$1$をとるのに対し、$h_2(\mathbf{z}, \mathbf{z}) := 2\lvert z_1\rvert^2 + \overline{z_1}z_2 + \overline{z_2}z_1 + 3\lvert z_2\rvert^2$は平方完成すると

$$
h_2(\mathbf{z}, \mathbf{z})
= 2\left\lvert z_1 + \frac{z_2}{2}\right\rvert^2 + \frac{5}{2}\lvert z_2\rvert^2
$$

となるため、$z_2 = 0$なら偶数、$z_2 \ne 0$なら$\frac{5}{2}$以上となって値$1$を決して表さない。したがって$\mathbb{Z}[i]^2$上の基底変換では$H_1$から$H_2$へ移れず、大域的には異なる格子を定める。

ところが実際に計算で確かめると、任意の素数冪$p^m$を法とした合同の世界では$H_1$と$H_2$は区別がつかなくなる。$p \ne 3$では分母$3$の行列$C$、$p = 3$では分母$7$の行列$C'$を用いると、すべての素数$p$において$\mathbb{Z}_p$上の基底変換で$H_1$と$H_2$が結ばれてしまうのである。このように局所的には同じ姿をもつ格子の族を**属**（genus）と呼び、同じ属に大域的に非同型な格子（異なる**類** class）や異なるテータ級数がいくつ含まれ得るかが問われる。

この問いは、後に総定値ユニタリ群上の保型形式を「有限集合上の関数」として扱うための生命線である。本章では<!--ref:hermitian-lattices#sec-48-1|§{n}.1-->[§48.1](#sec-48-1)<!--/ref-->でCM体上の総正定値エルミート格子と二つの双対格子を定式化してトレース形式の実正定値性と$\mathbb{Z}$-自由性を示し、<!--ref:hermitian-lattices#sec-48-2|§{n}.2-->[§48.2](#sec-48-2)<!--/ref-->で$p$進整数環に基づく局所同型と属を定義して上記の$H_1, H_2$を計算する。そして<!--ref:hermitian-lattices#sec-48-3|§{n}.3-->[§48.3](#sec-48-3)<!--/ref-->で、正定値整対称行列の簡約と作用素ノルム評価から固定属および固定合同レベルの類数が必ず**有限**であることを証明し、<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->の舞台となる有限集合を築く。

---

<a id="sec-48-1"></a>
## §48.1 エルミート形式と双対

::: prereq
### トレース・判別式と整基底・自由アーベル群の部分群 | <!--ref:number-fields#lem-42-1|第{n}章 補題 {n}.1-->[第42章 補題 42.1](./ch42-number-fields-and-inert-primes.md#lem-42-1)<!--/ref-->・<!--ref:number-fields#prop-42-1|命題 {n}.1-->[命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->
代数的整数の分母払い、トレース対の非退化性、整基底と体判別式$d_K \ne 0$、および自由アーベル群の部分群の自由性。

### 2次体の整基底と単項イデアルの指数 | <!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->・<!--ref:number-fields#thm-42-2|定理 {n}.2-->[定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->
2次体$\mathbb{Q}(\sqrt{D})$の整基底と基本判別式$\Delta$、および正則表現行列による商群の位数$\lvert\det M\rvert$。

### 複素埋め込みとCM体の内在的複素共役 | <!--ref:cm-fields-inert-primes#def-43-3|第{n}章 定義 {n}.3-->[第43章 定義 43.3](./ch43-cm-fields-and-inert-primes.md#def-43-3)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->
総実体$F = E^+$、CM拡大$E/F$、および全複素埋め込み$\iota$で$\iota \circ \tau_E = \overline{\iota}$を満たす内在的複素共役$\tau_E$。

### 実正定値対称形式と$\mathbb{Z}$-双対格子 | <!--ref:lattice-poisson-theta#def-45-1|第{n}章 定義 {n}.1-->[第45章 定義 45.1](./ch45-lattice-poisson-and-theta-series.md#def-45-1)<!--/ref-->・<!--ref:lattice-poisson-theta#thm-45-1|定理 {n}.1-->[定理 45.1](./ch45-lattice-poisson-and-theta-series.md#thm-45-1)<!--/ref-->
実正定値対称双線形形式と$\mathbb{R}^r$のフルランク格子、および双対格子の基底・体積逆数公式。
:::

### トレースの全複素埋め込み和とエルミート空間

以下では<!--ref:cm-fields-inert-primes#def-43-3|第{n}章 定義 {n}.3-->[第43章 定義 43.3](./ch43-cm-fields-and-inert-primes.md#def-43-3)<!--/ref-->のCM体$E$を固定し、<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->により一意に定まる内在的複素共役を$\tau_E \in \operatorname{Aut}(E)$、最大総実部分体を$F := E^+ = \operatorname{Fix}_E(\tau_E)$とおく。拡大次数を$d_0 := [F : \mathbb{Q}] \in \mathbb{N}$と記すと$[E : F] = 2$より$[E : \mathbb{Q}] = 2d_0$である。

まず有理トレース$\operatorname{Tr}_{E/\mathbb{Q}}(\alpha)$（<!--ref:number-fields#def-42-2|第{n}章 定義 {n}.2-->[第42章 定義 42.2](./ch42-number-fields-and-inert-primes.md#def-42-2)<!--/ref-->）が$E$のすべての複素埋め込みの和に一致することを確認しておこう。この等式は、$h(x, x) \in F$の総正値性を有理トレース$B(x, x) > 0$と作用素ノルム評価へ翻訳する要となる。

任意の$\alpha \in E$をとり、$\mathbb{Q}$上の最小多項式を$m_\alpha(X) = X^d + c_{d-1}X^{d-1} + \cdots + c_0 \in \mathbb{Q}[X]$とおく（$d \mid 2d_0$、$r_0 := 2d_0 / d = [E : \mathbb{Q}(\alpha)]$）。標数$0$より$m_\alpha$は$\mathbb{Q}[X]$で既約かつ$\gcd(m_\alpha, m_\alpha') = 1$ゆえ、代数学の基本定理と分離性から$\mathbb{C}$内に相異なる$d$個の単純根$\gamma_1, \dots, \gamma_d \in \mathbb{C}$を持ち、根と係数の関係より$\sum_{j=1}^d \gamma_j = -c_{d-1}$が成り立つ。

一方、<!--ref:cm-fields-inert-primes#sec-43-3|第{n}章 §{n}.3-->[第43章 §43.3](./ch43-cm-fields-and-inert-primes.md#sec-43-3)<!--/ref-->の埋め込み延長により、各埋め込み$\mathbb{Q}(\alpha) \hookrightarrow \mathbb{C}$（$\alpha \mapsto \gamma_j$）はそれぞれちょうど$r_0$個の複素埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$へ延長される。したがって<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (1)から

$$
\operatorname{Tr}_{E/\mathbb{Q}}(\alpha) = -r_0 c_{d-1} = r_0 \sum_{j=1}^d \gamma_j = \sum_{\iota\colon E \hookrightarrow \mathbb{C}} \iota(\alpha)
$$

を得る（実$F$上の埋め込み$\sigma\colon F \hookrightarrow \mathbb{R}$は$E$の共役対$(\iota, \overline{\iota})$へ$2$通りに延びるため、$\alpha \in F$では$\operatorname{Tr}_{E/\mathbb{Q}}(\alpha) = 2\sum_{\sigma} \sigma(\alpha)$となる）。また$\iota \mapsto \iota \circ \tau_E$は$2d_0$個の埋め込み集合の全単射であるため、すべての$\alpha \in E$に対して$\operatorname{Tr}_{E/\mathbb{Q}}(\tau_E(\alpha)) = \operatorname{Tr}_{E/\mathbb{Q}}(\alpha)$が成り立つ。

<a id="def-48-1"></a>
> **定義 48.1（CM体上の総正定値エルミート形式・随伴写像・ユニタリ群）**
> $E/F$をCM体（内在的複素共役$\tau_E$）、$V$を$E$上の$n$次元ベクトル空間（$n \in \mathbb{N}$）とする。
>
> 1. **エルミート形式とグラム行列**
>    写像$h\colon V \times V \to E$がすべての$x, y, y_1, y_2 \in V$と$\alpha, \beta \in E$に対して
>
>    $$
>    \begin{aligned}
>    h(x, \alpha y_1 + \beta y_2) &= \alpha\,h(x, y_1) + \beta\,h(x, y_2), \\
>    h(y, x) &= \tau_E\bigl(h(x, y)\bigr)
>    \end{aligned}
>    $$
>
>    を満たすとき（第2変数$E$-線形・第1変数$\tau_E$-反線形）、$h$を$V$上の**エルミート形式**（Hermitian form）という。とくに$h(x, x) \in F$が成り立つ。$V$の$E$-基底$\mathcal{E} = (e_1, \dots, e_n)$に対する**グラム行列**（Gram matrix）を$H := \bigl(h(e_i, e_j)\bigr)_{1 \le i, j \le n} \in M_n(E)$と定めると$H^* := {}^t\tau_E(H) = H$を満たし、座標列ベクトル$\mathbf{x}, \mathbf{y} \in E^n$に対し$h(x, y) = \mathbf{x}^* H \mathbf{y}$と表される。基底を$\mathcal{E}' = \mathcal{E}C$（$C \in \mathrm{GL}_n(E)$、$e_k' = \sum_{i=1}^n C_{ik} e_i$）へ変換すると、新しいグラム行列は$H' = C^* H C$となる。
>
> 2. **総正定値エルミート空間**
>    任意の非零元$x \in V \setminus \{0\}$と$F$のすべての実埋め込み$\sigma\colon F \hookrightarrow \mathbb{R}$（同値に$E$のすべての複素埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$）に対し$\sigma\bigl(h(x, x)\bigr) > 0$が成り立つとき、$h$は**総正定値**（totally positive definite）であるといい、組$(V, h)$を**総正定値エルミート空間**（totally positive definite Hermitian space）という。
>
> 3. **随伴写像とユニタリ群（等長群）**
>    $(V, h)$を総正定値エルミート空間とする。$E$-線形写像$T \in \operatorname{End}_E(V)$に対し、すべての$x, y \in V$で$h(Tx, y) = h(x, T^* y)$を満たす一意の$T^* \in \operatorname{End}_E(V)$を$T$の**随伴写像**（adjoint）という。また$h$を保つ$E$-線形同型全体のなす群
>
>    $$
>    \mathrm{U}(V, h) := \bigl\{g \in \mathrm{GL}_E(V) : h(gx, gy) = h(x, y)\ (\forall x, y \in V)\bigr\}
>    $$
>
>    を$(V, h)$の**ユニタリ群**（unitary group、または**等長群** isometry group；$h$が明らかなときは$\mathrm{U}(V)$と略記する）という。

定義 48.1 (3)の随伴写像の存在と一意性を基底$\mathcal{E}$の上で確かめておこう。まず$h$が総正定値なら、非零座標$\mathbf{v} \in E^n \setminus \{\mathbf{0}\}$に対する$x = \sum_{i=1}^n v_i e_i \ne 0$で$\iota(\mathbf{v}^* H \mathbf{v}) = \iota(h(x, x)) > 0$となるから$H\mathbf{v} \ne \mathbf{0}$、よって$\det H \ne 0$（非退化）である。

ここで$T \in \operatorname{End}_E(V)$の$\mathcal{E}$に関する表現行列を$A \in M_n(E)$とおくと、$h(Tx, y) = (A\mathbf{x})^* H \mathbf{y} = \mathbf{x}^* (A^* H) \mathbf{y}$と表される。したがって$B := H^{-1} A^* H \in M_n(E)$が定める$T^* \in \operatorname{End}_E(V)$は$H B = A^* H$を満たすため、すべての$x, y \in V$で$h(Tx, y) = h(x, T^* y)$が成立する。逆に$S \in \operatorname{End}_E(V)$も同じ等式を満たせば、すべての$x, y \in V$で$h(x, (T^* - S)y) = 0$となり、$x := (T^* - S)y$を代入して総正定値性から$(T^* - S)y = 0$、すなわち$S = T^*$と一意に定まる。

とくに$g \in \mathrm{GL}_E(V)$（表現行列$A \in \mathrm{GL}_n(E)$）が$\mathrm{U}(V, h)$に属することは、すべての$x, y \in V$で$h(x, g^* g y) = h(gx, gy) = h(x, y)$、すなわち$g^* g = \operatorname{id}_V$と同値であり、行列で書けば$A^* H A = H$と同値である。なお本書を通じてエルミート形式およびピーターソン内積はすべて第1変数反線形・第2変数線形に揃えている（<!--ref:lattice-theta-poincare#def-47-2|第{n}章 定義 {n}.2-->[第47章 定義 47.2](./ch47-lattice-theta-and-poincare-series.md#def-47-2)<!--/ref-->と同様）。

---

### $\mathcal{O}_E$-格子と二つの双対格子

次に$(V, h)$の中に整数論的な離散格子を入れる。ここで注意すべき点は、<!--ch:number-fields-->[第42章](./ch42-number-fields-and-inert-primes.md)<!--/ch-->で見た$\mathbb{Z}[\sqrt{-5}]$のイデアル$\mathfrak{p}_2 = (2, 1 + \sqrt{-5})$のように、一般のCM体の整数環$\mathcal{O}_E$ではすべてのイデアルが単項になるわけではなく、有限生成$\mathcal{O}_E$-部分加群に$\mathcal{O}_E$-自由基底が存在するとは限らないことである。

そのため、あらかじめ$\mathcal{O}_E$-自由性を仮定するのではなく、「有限生成$\mathcal{O}_E$-部分加群であって$V$を$E$上張るもの」として格子を定義し、$\mathbb{Z}$上の自由性は後から定理として導く。その際、格子$L$の双対にはエルミート形式$h$から直接定まるものと、有理トレース$B := \operatorname{Tr}_{E/\mathbb{Q}} \circ h$から定まるものの$2$種類が現れる。

<a id="def-48-2"></a>
> **定義 48.2（$\mathcal{O}_E$-格子・二つの双対格子・等長同型と自己同型群）**
> $(V, h)$をCM体$E/F$上の$n$次元総正定値エルミート空間とする。
>
> 1. **$\mathcal{O}_E$-格子**
>    $V$の有限生成$\mathcal{O}_E$-部分加群$L \subseteq V$であって$E$上$V$を張るもの（すなわち$E \cdot L := \{\sum_{j=1}^k \alpha_j x_j : \alpha_j \in E,\ x_j \in L\} = V$）を$V$内の**$\mathcal{O}_E$-格子**（$\mathcal{O}_E$-lattice、$h$と組にして**エルミート格子** Hermitian lattice）という。
>
> 2. **有理トレース形式と二つの双対格子**
>    $(V, h)$上の**有理トレース形式**（rational trace form）を
>
>    $$
>    B(x, y) := \operatorname{Tr}_{E/\mathbb{Q}}\bigl(h(x, y)\bigr) \in \mathbb{Q} \qquad (x, y \in V)
>    $$
>
>    と定める。$\mathcal{O}_E$-格子$L \subseteq V$に対し、**エルミート双対格子**$L^{\vee, H}$、**トレース双対格子**$L^{\vee, \mathrm{Tr}}$、および$\mathcal{O}_E$の**逆差イデアル**（codifferent）$\mathcal{D}_{E/\mathbb{Q}}^{-1}$をそれぞれ
>
>    $$
>    \begin{aligned}
>    L^{\vee, H} &:= \bigl\{x \in V : h(x, y) \in \mathcal{O}_E\ (\forall y \in L)\bigr\}, \\
>    L^{\vee, \mathrm{Tr}} &:= \bigl\{x \in V : B(x, y) \in \mathbb{Z}\ (\forall y \in L)\bigr\}, \\
>    \mathcal{D}_{E/\mathbb{Q}}^{-1} &:= \bigl\{\alpha \in E : \operatorname{Tr}_{E/\mathbb{Q}}(\alpha\beta) \in \mathbb{Z}\ (\forall \beta \in \mathcal{O}_E)\bigr\}
>    \end{aligned}
>    $$
>
>    と定義する（$\tau_E(\mathcal{O}_E) = \mathcal{O}_E$ゆえ$h(x, y) \in \mathcal{O}_E$と$h(y, x) \in \mathcal{O}_E$は同値である）。
>
> 3. **大域的等長同型（類）と自己同型群**
>    $V$内の二つの$\mathcal{O}_E$-格子$L_1, L_2$に対し、ある$g \in \mathrm{U}(V, h)$が存在して$g(L_1) = L_2$が成り立つとき、$L_1$と$L_2$は**大域的に等長同型**（isometric）であるといい$L_1 \cong L_2$と記す。またその同値類を格子の**類**（class）と呼び、$L$の**自己同型群**（automorphism group）を
>
>    $$
>    \operatorname{Aut}(L) := \bigl\{g \in \mathrm{U}(V, h) : g(L) = L\bigr\}
>    $$
>
>    と定める。

一般のCM体では二つの双対格子が一致するとは限らない<!--mn:mn-48-1-->ため、上付き添字$H$と$\mathrm{Tr}$で厳格に区別する。実際、$B$は有理数上の対称形式であり、$\mathbb{Q}$-線形空間$V$（あるいは実化した$\mathbb{R}^r$）で見れば<!--ref:lattice-poisson-theta#def-45-2|第{n}章 定義 {n}.2-->[第45章 定義 45.2](./ch45-lattice-poisson-and-theta-series.md#def-45-2)<!--/ref-->で定めた双対格子にほかならない。

::: margin mn-48-1 | 二つの双対の記号と区別 | 二つの双対格子が一致するとは限らない
$L^{\vee, \mathrm{Tr}}$は有理トレース形式$B$に関する$\mathbb{Z}$-双対格子であり、<!--ref:lattice-poisson-theta#def-45-2|第{n}章 定義 {n}.2-->[第45章 定義 45.2](./ch45-lattice-poisson-and-theta-series.md#def-45-2)<!--/ref-->の$L^\vee$に対応します。本章では$L^{\vee, H}$との混同を避けるため略記$L^\vee$を用いず、常に上付き添字$H$と$\mathrm{Tr}$を付けます。
:::

ここで一つ落とし穴に注意しよう。有理点$x \in V \setminus \{0\}$で$B(x, x) > 0$が成り立っても、$\mathbb{Q}$-基底$\mathcal{V} = (v_1, \dots, v_r)$に関する表現行列$G_B \in M_r(\mathbb{Q})$を実空間$\mathbb{R}^r$へ延ばしたとき、無条件に実正定値になる保証はないだろうか。

たとえば実二次形式$(u_1 - \sqrt{2}u_2)^2$は有理点$(q_1, q_2) \in \mathbb{Q}^2 \setminus \{(0, 0)\}$ではすべて正になるが、実点$(\sqrt{2}, 1) \in \mathbb{R}^2$で$0$に潰れてしまう。有理形式$B$が実空間$\mathbb{R}^r$でも核を持たず真に正定値であることは、$G_B$が有理行列として可逆（$\det G_B \ne 0$）であることを介してきちんと証明する必要がある。

<a id="thm-48-1"></a>
> **定理 48.1（トレース形式の実正定値性・$\mathcal{O}_E$-格子の$\mathbb{Z}$-自由性と二つの双対の比較）**
> $(V, h)$をCM体$E/F$（$d_0 = [F : \mathbb{Q}]$）上の$n$次元総正定値エルミート空間、$r := \dim_{\mathbb{Q}} V = 2d_0 n$とし、$L \subseteq V$を$\mathcal{O}_E$-格子とする。
>
> 1. **有理トレース形式の実正定値性**
>    $B(x, y) = \operatorname{Tr}_{E/\mathbb{Q}}(h(x, y))$は$V$上の対称$\mathbb{Q}$-双線形形式であり、すべての$\alpha \in E$と$x, y \in V$で$B(\alpha x, y) = B(x, \tau_E(\alpha)y)$を満たす。$V$の任意の$\mathbb{Q}$-基底$\mathcal{V} = (v_1, \dots, v_r)$に対するグラム行列$G_B := \bigl(B(v_a, v_b)\bigr)_{1 \le a, b \le r} \in M_r(\mathbb{Q})$が定める$\mathbb{R}^r$上の対称双線形形式$B_{\mathbb{R}}(\mathbf{u}, \mathbf{w}) := {}^t\mathbf{u} G_B \mathbf{w}$は**実正定値**であり、とくに$\det G_B > 0$である。
>
> 2. **$\mathcal{O}_E$-格子の$\mathbb{Z}$-自由性**
>    $L$は加法群として階数$r = 2d_0 n$の自由$\mathbb{Z}$-加群である。すなわち$L = \bigoplus_{a=1}^r \mathbb{Z} u_a$を満たす$\mathbb{Z}$-基底$\mathcal{U} = (u_1, \dots, u_r)$（同時に$V$の$\mathbb{Q}$-基底をなす）が存在する。
>
> 3. **二つの双対格子の関係と虚$2$次体での公式**
>    $L^{\vee, H}$と$L^{\vee, \mathrm{Tr}}$はともに$V$内の$\mathcal{O}_E$-格子であり、ある正整数$c_0 \in \mathbb{N}$が存在して$c_0 L \subseteq L^{\vee, H} \subseteq L^{\vee, \mathrm{Tr}}$を満たし、
>
>    $$
>    L^{\vee, \mathrm{Tr}} = \bigl\{x \in V : h(x, y) \in \mathcal{D}_{E/\mathbb{Q}}^{-1}\ (\forall y \in L)\bigr\}
>    $$
>
>    が成り立つ。とくに虚$2$次体$E = \mathbb{Q}(\sqrt{D})$（無平方整数$D < 0$、基本判別式$\Delta$、$\sqrt{\Delta} := i\sqrt{\lvert\Delta\rvert}$）では$\mathcal{D}_{E/\mathbb{Q}}^{-1} = \frac{1}{\sqrt{\Delta}}\mathcal{O}_E$かつ$L^{\vee, \mathrm{Tr}} = \frac{1}{\sqrt{\Delta}} L^{\vee, H}$が成り立ち、ガウス数体$E = \mathbb{Q}(i)$（$\Delta = -4$）では$L^{\vee, \mathrm{Tr}} = \frac{1}{2} L^{\vee, H}$となる。

**証明.** **(1)**
$\operatorname{Tr}_{E/\mathbb{Q}}(\tau_E(z)) = \operatorname{Tr}_{E/\mathbb{Q}}(z)$および$\operatorname{Tr}_{E/\mathbb{Q}}$の$\mathbb{Q}$-線形性から、$B(y, x) = B(x, y)$と$\mathbb{Q}$-双線形性が従う。また任意の$\alpha \in E$と$x, y \in V$に対して

$$
B(\alpha x, y)
= \operatorname{Tr}_{E/\mathbb{Q}}\bigl(\tau_E(\alpha)h(x, y)\bigr)
= \operatorname{Tr}_{E/\mathbb{Q}}\bigl(h(x, \tau_E(\alpha)y)\bigr)
= B(x, \tau_E(\alpha)y)
$$

となる。さらに$x \in V \setminus \{0\}$ならすべての埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$で$\iota(h(x, x)) > 0$であるため、$B(x, x) = \sum_{\iota} \iota(h(x, x)) > 0$である。

このことから、任意の非零有理列ベクトル$\mathbf{q} \in \mathbb{Q}^r \setminus \{\mathbf{0}\}$に対し${}^t\mathbf{q} G_B \mathbf{q} = B\bigl(\sum_{a=1}^r q_a v_a, \sum_{a=1}^r q_a v_a\bigr) > 0$が成り立つ。とくに$G_B \mathbf{q} = \mathbf{0}$ならば${}^t\mathbf{q} G_B \mathbf{q} = 0$より$\mathbf{q} = \mathbf{0}$となるから、有理正方行列$G_B \in M_r(\mathbb{Q})$は可逆（$\det G_B \ne 0$）であり、実数体上でも核は$\ker_{\mathbb{R}}(G_B) = \{\mathbf{0}\}$である。

ここで任意の$\mathbf{u} \in \mathbb{R}^r$に有理ベクトル列$\mathbf{q}^{(k)} \in \mathbb{Q}^r$（$\mathbf{q}^{(k)} \to \mathbf{u}$）をとれば、連続性から${}^t\mathbf{u} G_B \mathbf{u} = \lim_{k \to \infty} {}^t\mathbf{q}^{(k)} G_B \mathbf{q}^{(k)} \ge 0$を得る。もしある$\mathbf{u} \in \mathbb{R}^r$で${}^t\mathbf{u} G_B \mathbf{u} = 0$となれば、任意の$\mathbf{w} \in \mathbb{R}^r$と$t \in \mathbb{R}$に対して

$$
0 \le {}^t(\mathbf{u} + t\mathbf{w}) G_B (\mathbf{u} + t\mathbf{w})
= 2t({}^t\mathbf{w} G_B \mathbf{u}) + t^2({}^t\mathbf{w} G_B \mathbf{w})
$$

が成立する。

仮に${}^t\mathbf{w} G_B \mathbf{u} \ne 0$なら、$t$を${}^t\mathbf{w} G_B \mathbf{u}$と逆符号かつ十分小さい絶対値にとることで右辺が負になり矛盾するため、すべての$\mathbf{w} \in \mathbb{R}^r$で${}^t\mathbf{w} G_B \mathbf{u} = 0$が強制される。とくに$\mathbf{w} := G_B \mathbf{u}$を代入すると$\lVert G_B \mathbf{u}\rVert^2 = 0$、すなわち$G_B \mathbf{u} = \mathbf{0}$となり、$\ker_{\mathbb{R}}(G_B) = \{\mathbf{0}\}$より$\mathbf{u} = \mathbf{0}$が従う。ゆえに$B_{\mathbb{R}}$は実正定値であり、<!--ref:lattice-poisson-theta#def-45-1|第{n}章 定義 {n}.1-->[第45章 定義 45.1](./ch45-lattice-poisson-and-theta-series.md#def-45-1)<!--/ref-->（または正値固有値の積）から$\det G_B > 0$である。

**(2)**
<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (3)による$\mathcal{O}_E$の整基底$(\omega_1, \dots, \omega_{2d_0})$と、$L$の$\mathcal{O}_E$-生成元$y_1, \dots, y_m \in L$をとると、$L$は有限個の元$\{\omega_s y_j : 1 \le s \le 2d_0,\ 1 \le j \le m\}$により$\mathbb{Z}$上生成される。また$E \cdot L = V$ゆえ、これらの生成元の中から$V$の$\mathbb{Q}$-基底$\mathcal{V} = (v_1, \dots, v_r) \subseteq L$を選べる。

残りの生成元$\omega_s y_j$を$\mathcal{V}$の$\mathbb{Q}$-一次結合で表した係数の分母の公倍数$N \in \mathbb{N}$をとれば、すべての$\omega_s y_j$が$\frac{1}{N}v_1, \dots, \frac{1}{N}v_r$の$\mathbb{Z}$-一次結合で表される。よって

$$
\bigoplus_{a=1}^r \mathbb{Z} v_a \subseteq L \subseteq \bigoplus_{a=1}^r \mathbb{Z}\!\left(\frac{1}{N} v_a\right) \cong \mathbb{Z}^r
$$

となる。<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (3)の証明内で示した「階数$r$の自由アーベル群の部分群は階数$k \le r$の自由アーベル群である」という事実から$L \cong \mathbb{Z}^k$（$k \le r$）であり、$\mathbb{Q}$-線形独立な$v_1, \dots, v_r \in L$を含むため$k = r$となる。

**(3)**
まず(2)で得た$L$の$\mathbb{Z}$-基底$\mathcal{U} = (u_1, \dots, u_r)$に対し、$G_B := \bigl(B(u_a, u_b)\bigr) \in M_r(\mathbb{Q})$は(1)より可逆ゆえ、双対$\mathbb{Q}$-基底$(u_1^*, \dots, u_r^*)$を$u_b^* := \sum_{a=1}^r (G_B^{-1})_{ab} u_a$と定めると$B(u_a, u_b^*) = \delta_{ab}$を満たす。任意の$x = \sum_{b=1}^r x_b u_b^* \in V$（$x_b \in \mathbb{Q}$）について、$x \in L^{\vee, \mathrm{Tr}} \iff \forall a,\ B(u_a, x) = x_a \in \mathbb{Z}$であるため、

$$
L^{\vee, \mathrm{Tr}} = \bigoplus_{b=1}^r \mathbb{Z} u_b^*
$$

が成り立つ。さらに$x \in L^{\vee, \mathrm{Tr}}$、$\alpha \in \mathcal{O}_E$、$y \in L$に対しては$\tau_E(\alpha)y \in L$ゆえ$B(\alpha x, y) = B(x, \tau_E(\alpha)y) \in \mathbb{Z}$となり、$L^{\vee, \mathrm{Tr}}$は有限生成$\mathbb{Z}$-加群かつ$\mathcal{O}_E$-部分加群（ゆえに有限生成$\mathcal{O}_E$-加群）で$V$を張るから$\mathcal{O}_E$-格子である。

次に$L^{\vee, H}$について、$h(x, y) \in \mathcal{O}_E$なら$\operatorname{Tr}_{E/\mathbb{Q}}(h(x, y)) \in \mathbb{Z}$より$L^{\vee, H} \subseteq L^{\vee, \mathrm{Tr}}$であり、$\alpha \in \mathcal{O}_E$で$h(\alpha x, y) = \tau_E(\alpha)h(x, y) \in \mathcal{O}_E$となるため$L^{\vee, H}$は$\mathcal{O}_E$-部分加群をなす。また有限個の$h(u_a, u_b) \in E$（$1 \le a, b \le r$）に対し<!--ref:number-fields#lem-42-1|第{n}章 補題 {n}.1-->[第42章 補題 42.1](./ch42-number-fields-and-inert-primes.md#lem-42-1)<!--/ref--> (2)の分母払いで共通の正整数$c_0 \in \mathbb{N}$を掛けると全$a, b$で$c_0 h(u_a, u_b) \in \mathcal{O}_E$、よって$c_0 L \subseteq L^{\vee, H} \subseteq L^{\vee, \mathrm{Tr}}$で挟まれる。$c_0 L$は$V$を張り、$L^{\vee, \mathrm{Tr}}$の$\mathbb{Z}$-部分群ゆえ$L^{\vee, H}$は有限生成$\mathbb{Z}$-加群（したがって$\mathcal{O}_E$-格子）である。

さらに$L$は$\mathcal{O}_E$-加群で任意の$\beta \in \mathcal{O}_E$と$y \in L$に対し$\tau_E(\beta)y \in L$（$\tau_E$は$\mathcal{O}_E$上の全単射）であるため、

$$
\begin{aligned}
x \in L^{\vee, \mathrm{Tr}}
&\iff \forall y \in L,\ \forall \beta \in \mathcal{O}_E,\ B\bigl(x, \tau_E(\beta)y\bigr) \in \mathbb{Z} \\
&\iff \forall y \in L,\ \forall \beta \in \mathcal{O}_E,\ \operatorname{Tr}_{E/\mathbb{Q}}\bigl(\tau_E(\beta)h(x, y)\bigr) \in \mathbb{Z} \\
&\iff \forall y \in L,\ h(x, y) \in \mathcal{D}_{E/\mathbb{Q}}^{-1}
\end{aligned}
$$

が成り立つ。

最後に$E = \mathbb{Q}(\sqrt{D})$（無平方整数$D < 0$）で$\mathcal{D}_{E/\mathbb{Q}}^{-1} = \frac{1}{\sqrt{\Delta}}\mathcal{O}_E$を示す。$D \equiv 2, 3 \pmod 4$（$\Delta = 4D,\ \mathcal{O}_E = \mathbb{Z}[\sqrt{D}]$、<!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref--> (2)）のとき、$\alpha = r_1 + r_2\sqrt{D} \in E$（$r_1, r_2 \in \mathbb{Q}$）が$\mathcal{D}_{E/\mathbb{Q}}^{-1}$に入ることは$\operatorname{Tr}(\alpha) = 2r_1 \in \mathbb{Z}$かつ$\operatorname{Tr}(\alpha\sqrt{D}) = 2Dr_2 \in \mathbb{Z}$、すなわち$a := 2r_1 \in \mathbb{Z},\ b := 2Dr_2 \in \mathbb{Z}$と同値である。このとき$\sqrt{\Delta}\alpha = 2\sqrt{D}(\frac{a}{2} + \frac{b}{2D}\sqrt{D}) = b + a\sqrt{D} \in \mathcal{O}_E$となり（逆も同様）、$\mathcal{D}_{E/\mathbb{Q}}^{-1} = \frac{1}{\sqrt{\Delta}}\mathcal{O}_E$を得る。

$D \equiv 1 \pmod 4$（$\Delta = D,\ \mathcal{O}_E = \mathbb{Z}[\omega],\ \omega = \frac{1 + \sqrt{D}}{2}$）のときは、$\alpha = r_1 + r_2\sqrt{D} \in \mathcal{D}_{E/\mathbb{Q}}^{-1}$が$a := 2r_1 \in \mathbb{Z}$かつ$m := \operatorname{Tr}(\alpha\omega) = r_1 + D r_2 \in \mathbb{Z}$と同値になる。すると$r_2 = \frac{2m - a}{2D}$より$\sqrt{\Delta}\alpha = \frac{(2m - a) + a\sqrt{D}}{2} = (m - a) + a\omega \in \mathcal{O}_E$となり（逆も同様）、やはり$\mathcal{D}_{E/\mathbb{Q}}^{-1} = \frac{1}{\sqrt{\Delta}}\mathcal{O}_E$が成り立つ。

以上より$x \in L^{\vee, \mathrm{Tr}}$は、全$y \in L$で$h(-\sqrt{\Delta}x, y) = \sqrt{\Delta}h(x, y) \in \mathcal{O}_E$（$\tau_E(\sqrt{\Delta}) = -\sqrt{\Delta}$）であること、すなわち$-\sqrt{\Delta}x \in L^{\vee, H}$（$-1 \in \mathcal{O}_E^\times$ゆえ$x \in \frac{1}{\sqrt{\Delta}}L^{\vee, H}$）と同値である。とくに$E = \mathbb{Q}(i)$では$\Delta = -4$、$\sqrt{\Delta} = 2i$であり、$i \in \mathbb{Z}[i]^\times$より$L^{\vee, \mathrm{Tr}} = \frac{1}{2}L^{\vee, H}$となる。$\blacksquare$

具体的な格子の例で二つの双対の差を確かめよう。$E = \mathbb{Q}(i)$、$V = E^n$（$n \in \mathbb{N}$）、標準エルミート形式$h(\mathbf{x}, \mathbf{y}) := \sum_{j=1}^n \overline{x_j}y_j$、および標準格子$L := \mathbb{Z}[i]^n$を考える。

任意の$\mathbf{x} \in E^n$について$h(\mathbf{x}, \mathbf{e}_j) = \overline{x_j}$であるから、$\mathbf{x} \in L^{\vee, H} \iff \forall j,\ x_j \in \mathbb{Z}[i]$、すなわち$L$はエルミート形式に関して自己双対（$L^{\vee, H} = L$）である。ところが有理トレース形式は$x_j = a_j + i b_j,\ y_j = c_j + i d_j$（$a_j, b_j, c_j, d_j \in \mathbb{R}$）に対して

$$
B(\mathbf{x}, \mathbf{y})
= \operatorname{Tr}_{\mathbb{Q}(i)/\mathbb{Q}}\!\left(\sum_{j=1}^n (a_j - i b_j)(c_j + i d_j)\right)
= 2\sum_{j=1}^n (a_j c_j + b_j d_j)
$$

と$2$倍されるため、$L^{\vee, \mathrm{Tr}} = \frac{1}{2}\mathbb{Z}[i]^n$となって一致せず、指数は$[L^{\vee, \mathrm{Tr}} : L] = 2^{2n}$（$n = 1$で$4$、$n = 2$で$16$）となる。非対角なガウス格子での指数計算は<!--ex:hermitian-lattices#exr-48-1|問題 {n}.1-->[問題 48.1](../exercises/ex48.md#exr-48-1)<!--/ex-->で、自由でない$\mathbb{Z}[\sqrt{-5}]$のイデアル格子でのエルミート自己双対とトレース双対の比較は<!--ex:hermitian-lattices#exr-48-2|問題 {n}.2-->[問題 48.2](../exercises/ex48.md#exr-48-2)<!--/ex-->で手計算しよう。

---

<a id="sec-48-2"></a>
## §48.2 局所同型と格子の属

::: prereq
### 素因数分解の一意性と$p$進付値 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-1-1|定理 {n}.1-->[定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
素数による整除のユークリッドの補題、素因数分解の一意性、および有理整数の$p$進付値$\nu_p(n)$。

### 剰余環の単元群と中国剰余定理 | <!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->
互いに素な法に対する中国剰余定理$\mathbb{Z}/N\mathbb{Z} \cong \prod_{p \mid N} \mathbb{Z}/p^{\nu_p(N)}\mathbb{Z}$と単元群の直積分解。

### 格子テータ級数と偶格子 | <!--ref:lattice-poisson-theta#def-45-4|第{n}章 定義 {n}.4-->[第45章 定義 45.4](./ch45-lattice-poisson-and-theta-series.md#def-45-4)<!--/ref-->・<!--ref:lattice-poisson-theta#def-45-5|定義 {n}.5-->[定義 45.5](./ch45-lattice-poisson-and-theta-series.md#def-45-5)<!--/ref-->
$Q(x) = \frac{1}{2}B(x, x)$、格子テータ級数$\theta_L(\tau) = \sum_{x \in L} e(\tau Q(x))$、および整格子・偶格子の定義。

### エルミート格子と有理トレース形式 | <!--ref:hermitian-lattices#def-48-2|§{n}.1 定義 {n}.2-->[§48.1 定義 48.2](#def-48-2)<!--/ref-->・<!--ref:hermitian-lattices#thm-48-1|定理 {n}.1-->[定理 48.1](#thm-48-1)<!--/ref-->
$\mathcal{O}_E$-格子$L$の自由$\mathbb{Z}$-基底、有理トレース形式$B$、および共通分母払い定数$c_0 \in \mathbb{N}$。
:::

### $p$進整数環$\mathbb{Z}_p$と有限分岐の逆極限

冒頭で予告した通り、$H_1 = \operatorname{diag}(1, 5)$と$H_2 = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$を比べるには、任意の素数$p$と任意の指数$m \in \mathbb{N}$について法$p^m$の世界で格子が同型になるかを見る必要がある。しかも、この比較からエルミート形式$h$そのものの局所一致や行列式の一致を導くには、有限環$\mathbb{Z}/p^m\mathbb{Z}$ではなく、標数$0$の整域である**$p$進整数環**$\mathbb{Z}_p$上で体判別式$d_E \ne 0$の簡約を行えると見通しがよくなる。

<a id="def-48-3"></a>
> **定義 48.3（$p$進整数環$\mathbb{Z}_p$と一般線形群$\mathrm{GL}_r(\mathbb{Z}_p)$）**
> 素数$p \in \mathcal{P}$を固定する。各$k \ge m \ge 1$に対する自然な剰余射影$\pi_{k, m}\colon \mathbb{Z}/p^k\mathbb{Z} \to \mathbb{Z}/p^m\mathbb{Z}$（$a + p^k\mathbb{Z} \mapsto a + p^m\mathbb{Z}$）を用いて、**$p$進整数環**（ring of $p$-adic integers）を
>
> $$
> \mathbb{Z}_p := \left\{(x_m)_{m=1}^\infty \in \prod_{m=1}^\infty (\mathbb{Z}/p^m\mathbb{Z}) : \pi_{m+1, m}(x_{m+1}) = x_m\ (\forall m \in \mathbb{N})\right\}
> $$
>
> と定める（成分ごとの和と積により単位的可換環をなす）。各$m \in \mathbb{N}$への射影を$\pi_m\colon \mathbb{Z}_p \to \mathbb{Z}/p^m\mathbb{Z}$と記し、有理整数$a \in \mathbb{Z}$は対角列$(a + p^m\mathbb{Z})_{m=1}^\infty$によって$\mathbb{Z}_p$へ埋め込む。また$\mathbb{Z}_p$の単元群を$\mathbb{Z}_p^\times$、$r \times r$可逆行列群を$\mathrm{GL}_r(\mathbb{Z}_p) := \{P \in M_r(\mathbb{Z}_p) : \det P \in \mathbb{Z}_p^\times\}$と定める。

ここで「すべての法$p^m$で合同方程式に解があるならば$\mathbb{Z}_p$の解（整合的な列）が作れるのか」を確かめておこう。落とし穴は、ある固定の法$p^m$の解を勝手に$1$つ選んでも、それが法$p^{m+1}$へ持ち上がるとは限らない点にある。

具体例として合同式$x^2 \equiv 9 \pmod{2^m}$を調べる。法$8$（$m = 3$）での解は$I_3 = \{1, 3, 5, 7\} \bmod 8$の$4$個である。ところが$x = \pm 1 + 8a$（$a \in \mathbb{Z}$）を平方すると

$$
(\pm 1 + 8a)^2 = 1 \pm 16a + 64a^2 \equiv 1 \not\equiv 9 \pmod{16}
$$

となり、$1 \bmod 8$と$7 \bmod 8$は法$16$の解へ一切持ち上がらない。

法$16$（$m = 4$）の解集合$I_4 = \{3, 5, 11, 13\} \bmod{16}$から法$8$へ射影されて残るのは$I_{4 \to 3} = \{3, 5\} \bmod 8$の$2$類だけである。したがって法$p^m$の任意の解から出発するのではなく、すべての$k \ge m$の解集合$I_k$からの射影像の共通部分$I_m^\infty := \bigcap_{k \ge m} \rho_{k, m}(I_k)$をとる必要がある。

<a id="lem-48-1"></a>
> **補題 48.1（$\mathbb{Z}_p$の整域性・付値と有限分岐逆極限補題）**
> 素数$p \in \mathcal{P}$を固定する。
>
> 1. **単元・整域性と$\mathbb{Q} \cap \mathbb{Z}_p = \mathbb{Z}_{(p)}$**
>    $x = (x_m)_{m=1}^\infty \in \mathbb{Z}_p$について$x \in \mathbb{Z}_p^\times \iff x_1 \ne 0 \in \mathbb{Z}/p\mathbb{Z}$である。任意の非零元$x \in \mathbb{Z}_p \setminus \{0\}$に対しては$x_m \ne 0$となる最小の$m$から定まる非負整数$\nu_p(x) := \min\{m - 1 : x_m \ne 0\} \in \mathbb{Z}_{\ge 0}$と単元$u \in \mathbb{Z}_p^\times$が一意に存在して$x = p^{\nu_p(x)} u$と書け、$\mathbb{Z}_p$は整域（$\nu_p(xy) = \nu_p(x) + \nu_p(y)$）をなす。分数体$\mathbb{Q}_p := \operatorname{Frac}(\mathbb{Z}_p)$の内部では
>
>    $$
>    \mathbb{Q} \cap \mathbb{Z}_p = \mathbb{Z}_{(p)} := \left\{\frac{a}{b} \in \mathbb{Q} : a \in \mathbb{Z},\ b \in \mathbb{Z} \setminus p\mathbb{Z}\right\}, \qquad
>    \bigcap_{p \in \mathcal{P}} \mathbb{Z}_{(p)} = \mathbb{Z}
>    $$
>
>    が成り立つ。
>
> 2. **有限分岐逆極限補題**
>    各$m \in \mathbb{N}$に非空の有限集合$I_m$と、$k \ge m \ge 1$に対する整合的な写像$\rho_{k, m}\colon I_k \to I_m$（$\rho_{m, m} = \operatorname{id}_{I_m}$、$k \ge l \ge m$で$\rho_{l, m} \circ \rho_{k, l} = \rho_{k, m}$）が与えられたとする。各$m \in \mathbb{N}$に対して$I_m^\infty := \bigcap_{k=m}^\infty \rho_{k, m}(I_k)$とおくと、すべての$m \in \mathbb{N}$で$I_m^\infty$は非空であり、制限写像$\rho_{m+1, m}\colon I_{m+1}^\infty \to I_m^\infty$は全射である。とくに任意の$m \in \mathbb{N}$で$\rho_{m+1, m}(y_{m+1}) = y_m$を満たす列$(y_m)_{m=1}^\infty \in \prod_{m=1}^\infty I_m$が存在する。

**証明.** **(1)**
$xy = 1$なら$\pi_1(x)\pi_1(y) = 1 \pmod p$ゆえ$x_1 \ne 0$である。逆に$x_1 \ne 0$のとき、各$m \in \mathbb{N}$で$\pi_{m, 1}(x_m) = x_1 \ne 0$より$x_m$は$\mathbb{Z}/p^m\mathbb{Z}$の単元（$p$と互いに素）であるため逆元$y_m := x_m^{-1} \in (\mathbb{Z}/p^m\mathbb{Z})^\times$が一意に定まる。射影$\pi_{m+1, m}$は環準同型ゆえ$\pi_{m+1, m}(y_{m+1})x_m = \pi_{m+1, m}(y_{m+1}x_{m+1}) = 1$から$\pi_{m+1, m}(y_{m+1}) = y_m$となり、$y := (y_m) \in \mathbb{Z}_p$が$xy = 1$を満たす。

次に$x \in \mathbb{Z}_p \setminus \{0\}$について$v := \nu_p(x) \in \mathbb{Z}_{\ge 0}$とおくと、すべての$k \ge 1$で$x_{v + k} \in p^v(\mathbb{Z}/p^{v + k}\mathbb{Z})$（$\pi_{v + k, v}(x_{v + k}) = x_v = 0$）であり、代表元$a_{v + k} \in \mathbb{Z}$を$a_{v + k} = p^v b_k$と書いたとき$u_k := b_k + p^k\mathbb{Z} \in \mathbb{Z}/p^k\mathbb{Z}$は代表元によらず一意に定まり、$\pi_{k+1, k}(u_{k+1}) = u_k$を満たす。また$u_1 \ne 0$（さもなくば$x_{v + 1} = 0$となり最小性に反する）ゆえ$u := (u_k) \in \mathbb{Z}_p^\times$であり、$x = p^v u$となる（一意性も$\pi_{v+1}(p^v u) \ne 0$より従う）。もし$x = p^v u \ne 0,\ y = p^w u' \ne 0$なら$xy = p^{v+w}(uu')$（$uu' \in \mathbb{Z}_p^\times$）は第$v + w + 1$成分が非零ゆえ$xy \ne 0$かつ$\nu_p(xy) = v + w$である。

$a \in \mathbb{Z} \setminus \{0\}$の対角埋め込みでは$\nu_p(a)$が通常の$p$進付値に一致し、とくに$b \in \mathbb{Z} \setminus p\mathbb{Z}$は$\mathbb{Z}_p^\times$に属するため$\mathbb{Z}_{(p)} \subseteq \mathbb{Q} \cap \mathbb{Z}_p$である。逆に$q = a/b \in \mathbb{Q} \cap \mathbb{Z}_p$（$\gcd(a, b) = 1,\ b \in \mathbb{N}$）とおくと$\mathbb{Z}_p$内で$b q = a$が成り立ち、もし$p \mid b$なら$\nu_p(a) = \nu_p(b) + \nu_p(q) \ge 1$から$p \mid a$となって$\gcd(a, b) = 1$に反する。よって$p \nmid b$すなわち$q \in \mathbb{Z}_{(p)}$であり、全素数で分母が割れない有理数は整数に限られるから$\bigcap_{p \in \mathcal{P}} \mathbb{Z}_{(p)} = \mathbb{Z}$を得る。

**(2)**
$m \in \mathbb{N}$を固定する。整合性より$k' \ge k \ge m$で$\rho_{k', m}(I_{k'}) = \rho_{k, m}\bigl(\rho_{k', k}(I_{k'})\bigr) \subseteq \rho_{k, m}(I_k)$となるため、$\{\rho_{k, m}(I_k)\}_{k \ge m}$は有限集合$I_m$の非空部分集合からなる減少列をなす。減少列の要素数は高々$\#I_m$回しか減らないため、ある$K_m \ge m$で停留し、すべての$k \ge K_m$で$\rho_{k, m}(I_k) = \rho_{K_m, m}(I_{K_m}) = I_m^\infty \ne \emptyset$となる。

全射性を見るため$y \in I_m^\infty$を任意にとる。$K := \max(K_m, K_{m+1}) \ge m + 1$とおくと$y \in I_m^\infty = \rho_{K, m}(I_K)$ゆえ、ある$z \in I_K$で$\rho_{K, m}(z) = y$となる。

そこで$w := \rho_{K, m+1}(z) \in \rho_{K, m+1}(I_K) = I_{m+1}^\infty$とおけば$\rho_{m+1, m}(w) = \rho_{K, m}(z) = y$である。よって$y_1 \in I_1^\infty$から出発し、全射性で$y_{m+1} \in I_{m+1}^\infty$（$\rho_{m+1, m}(y_{m+1}) = y_m$）を順次選べば求める列を得る。$\blacksquare$

---

### 局所同型・格子の属・法$N$の合同レベル構造

以上の準備のもとで、エルミート格子の局所同型と属を定式化しよう。表現行列がどの格子のどの基底のものかを取り違えないよう、記号を明確に区別する。

$(V, h)$をCM体$E/F$上の$n$次元総正定値エルミート空間（$r = 2d_0 n$）、$(\omega_1, \dots, \omega_{2d_0})$を$\mathcal{O}_E$の固定した整基底とする。$V$内に**参照$\mathcal{O}_E$-格子**$L_0 \subset V$とその$\mathbb{Z}$-基底$\mathcal{U} = (u_1, \dots, u_r)$を$1$つ固定し、<!--ref:hermitian-lattices#thm-48-1|定理 {n}.1-->[定理 48.1](#thm-48-1)<!--/ref--> (3)により$c_0 h(L_0, L_0) \subseteq \mathcal{O}_E$（したがって$c_0 B(L_0, L_0) \subseteq \mathbb{Z}$）を満たす正整数$c_0 \in \mathbb{N}$を固定する。

この固定データに対し、$V$内の任意の$\mathcal{O}_E$-格子$L \subset V$とその$\mathbb{Z}$-基底$\mathcal{W} = (w_1, \dots, w_r)$について、$3$種類の表現行列を定義する。第$1$に$c_0$倍のトレース・グラム行列$G_{L, \mathcal{W}} \in M_r(\mathbb{Q})$を

$$
\bigl(G_{L, \mathcal{W}}\bigr)_{ab} := c_0\,B(w_a, w_b) \qquad (1 \le a, b \le r)
$$

とおく（参照格子では$G_{L_0, \mathcal{U}} \in M_r(\mathbb{Z})$）。

第$2$に、各$\omega_s$（$1 \le s \le 2d_0$）による乗法写像$\omega_s w_b = \sum_{a=1}^r (M_{L, \mathcal{W}}^{(s)})_{ab}\,w_a$が定める整数行列$M_{L, \mathcal{W}}^{(s)} \in M_r(\mathbb{Z})$をおく。第$3$に、$\mathcal{O}_E$-基底$(\omega_1, \dots, \omega_{2d_0})$に関する$c_0 h$の座標展開$c_0 h(w_a, w_b) = \sum_{t=1}^{2d_0} (H_{L, \mathcal{W}}^{(t)})_{ab}\,\omega_t$が定める有理行列$H_{L, \mathcal{W}}^{(t)} \in M_r(\mathbb{Q})$（$1 \le t \le 2d_0$；参照格子では$H_{L_0, \mathcal{U}}^{(t)} \in M_r(\mathbb{Z})$）をおく。

<a id="def-48-4"></a>
> **定義 48.4（局所同型・格子の属と法$N$の合同レベル構造）**
> 参照データ$(L_0, \mathcal{U}, c_0, (\omega_s))$を上記の通り固定する。
>
> 1. **素数$p$における局所同型**
>    $\mathcal{O}_E$-格子$L \subset V$（$\mathbb{Z}$-基底$\mathcal{W}$）が素数$p \in \mathcal{P}$において$L_0$と**局所同型**（locally isometric at $p$、$L \cong_p L_0$）であるとは、ある$P_p \in \mathrm{GL}_r(\mathbb{Z}_p)$が存在して$M_r(\mathbb{Q}_p)$内で
>
>    $$
>    \begin{aligned}
>    {}^t P_p\, G_{L_0, \mathcal{U}}\, P_p &= G_{L, \mathcal{W}}, \\
>    M_{L_0, \mathcal{U}}^{(s)}\, P_p &= P_p\, M_{L, \mathcal{W}}^{(s)} \qquad (1 \le s \le 2d_0)
>    \end{aligned}
>    $$
>
>    を満たすことをいう。
>
> 2. **格子の属**
>    すべての素数$p \in \mathcal{P}$において$L \cong_p L_0$を満たす$V$内の$\mathcal{O}_E$-格子$L$全体の集合を$L_0$の**属**（genus）といい、$\operatorname{Gen}(L_0)$と記す。
>
> 3. **法$N$の合同レベル構造**
>    正整数$N \in \mathbb{N}$と$L \in \operatorname{Gen}(L_0)$をとる（下の定理 48.2 (2)により$G_{L, \mathcal{W}}, H_{L, \mathcal{W}}^{(t)} \in M_r(\mathbb{Z})$となる）。$\mathbb{Z}$-加群同型$\eta\colon L/NL \xrightarrow{\sim} L_0/NL_0$であって、基底$\mathcal{W}, \mathcal{U}$に関する表現行列$\overline{P} \in \mathrm{GL}_r(\mathbb{Z}/N\mathbb{Z})$（$\eta(w_b + NL) = \sum_{a=1}^r \overline{P}_{ab} u_a + NL_0$）が$\mathbb{Z}/N\mathbb{Z}$上で
>
>    $$
>    \begin{aligned}
>    {}^t\overline{P}\, G_{L_0, \mathcal{U}}\, \overline{P} &\equiv G_{L, \mathcal{W}} \pmod N, \\
>    {}^t\overline{P}\, H_{L_0, \mathcal{U}}^{(t)}\, \overline{P} &\equiv H_{L, \mathcal{W}}^{(t)} \pmod N \qquad (1 \le t \le 2d_0), \\
>    M_{L_0, \mathcal{U}}^{(s)}\, \overline{P} &\equiv \overline{P}\, M_{L, \mathcal{W}}^{(s)} \pmod N \qquad (1 \le s \le 2d_0)
>    \end{aligned}
>    $$
>
>    を満たすものを、$L$上の**法$N$の合同レベル構造**（congruence level-$N$ structure）という。$2$つの組$(L_1, \eta_1), (L_2, \eta_2)$は、ある$g \in \mathrm{U}(V, h)$が$g(L_1) = L_2$かつ誘導写像$\overline{g}\colon L_1/NL_1 \xrightarrow{\sim} L_2/NL_2$について$\eta_2 \circ \overline{g} = \eta_1$を満たすとき**等長同型**といい、$(L, \eta)$の**安定化群**（stabilizer）を$\operatorname{Aut}(L, \eta) := \{g \in \operatorname{Aut}(L) : \eta \circ \overline{g} = \eta\} = \{g \in \operatorname{Aut}(L) : g(x) - x \in NL\ (\forall x \in L)\}$と定める。

上の定義で$L_0$に対して固定した整数$c_0$を、なぜ属$\operatorname{Gen}(L_0)$に属する別の格子$L$に対してもそのまま使い回せるのか（$L$ごとに別の分母払い定数を取り直さなくてよいのか）、またトレース形式$G_{L, \mathcal{W}}$と$\mathcal{O}_E$乗法$M^{(s)}$の整合性だけからなぜエルミート形式$h$そのものの座標$H^{(t)}$の局所一致まで従うのかを、次の定理で証明する。

<a id="thm-48-2"></a>
> **定理 48.2（局所同型の素数冪合同特徴づけ・$h$座標の一致と属の不変量）**
> 参照データ$(L_0, \mathcal{U}, c_0, (\omega_s))$と$V$内の$\mathcal{O}_E$-格子$L$（$\mathbb{Z}$-基底$\mathcal{W}$）に対して次が成り立つ。
>
> 1. **不変性・素数冪合同特徴づけと$h$座標の自動一致**
>    条件$L \cong_p L_0$は基底$\mathcal{U}, \mathcal{W}$、整基底$(\omega_s)$、および$c_0$（$c_0 h(L_0, L_0) \subseteq \mathcal{O}_E$なる範囲）の選び方に依存しない。また$L \cong_p L_0$は、次の条件と同値である：「$G_{L, \mathcal{W}} \in M_r(\mathbb{Z}_{(p)})$であり、かつ任意の$m \in \mathbb{N}$に対して$p \nmid \det P_m$を満たす整数行列$P_m \in M_r(\mathbb{Z})$が存在して、$\mathbb{Z}/p^m\mathbb{Z}$上で${}^t P_m\,G_{L_0, \mathcal{U}}\,P_m \equiv G_{L, \mathcal{W}} \pmod{p^m}$および$M_{L_0, \mathcal{U}}^{(s)}\,P_m \equiv P_m\,M_{L, \mathcal{W}}^{(s)} \pmod{p^m}$（$1 \le s \le 2d_0$）を満たす」。さらに定義 48.4 (1)の$P_p \in \mathrm{GL}_r(\mathbb{Z}_p)$は、すべての$1 \le t \le 2d_0$について自動的に
>
>    $$
>    {}^t P_p\, H_{L_0, \mathcal{U}}^{(t)}\, P_p = H_{L, \mathcal{W}}^{(t)} \in M_r(\mathbb{Z}_p)
>    $$
>
>    を満たす。
>
> 2. **共通定数$c_0$の整性・行列式の一致とレベル構造の存在**
>    $L \in \operatorname{Gen}(L_0)$ならば、$L_0$で固定した$c_0$のまま$c_0 h(L, L) \subseteq \mathcal{O}_E$かつ$c_0 B(L, L) \subseteq \mathbb{Z}$（すなわち$H_{L, \mathcal{W}}^{(t)}, G_{L, \mathcal{W}} \in M_r(\mathbb{Z})$）が成り立ち、さらに
>
>    $$
>    \det G_{L, \mathcal{W}} = \det G_{L_0, \mathcal{U}} \in \mathbb{N}
>    $$
>
>    が成立する。また大域的に$L \cong L_0$ならば$L \in \operatorname{Gen}(L_0)$であり、任意の$L \in \operatorname{Gen}(L_0)$と任意の$N \in \mathbb{N}$に対して法$N$の合同レベル構造$\eta$が少なくとも$1$つ存在する。

**証明.** **(1)**
$\mathcal{U}' = \mathcal{U}A$（$A \in \mathrm{GL}_r(\mathbb{Z})$）、$\mathcal{W}' = \mathcal{W}B$（$B \in \mathrm{GL}_r(\mathbb{Z})$）と基底を取り替えると、$G_{L_0, \mathcal{U}'} = {}^t A G_{L_0, \mathcal{U}} A$、$M_{L_0, \mathcal{U}'}^{(s)} = A^{-1} M_{L_0, \mathcal{U}}^{(s)} A$などとなるから、$P_p$を$A^{-1} P_p B \in \mathrm{GL}_r(\mathbb{Z}_p)$に置き換えればよい。別の整基底$(\omega'_k)$への変更も$\mathrm{GL}_{2d_0}(\mathbb{Z})$による線形変換ゆえ$M^{(s)}$の可換関係を保ち、$c_0$を別の許容整数$c_0'$へ変えても$M_r(\mathbb{Q}_p)$内で${}^t P_p(c_0 B_0)P_p = c_0 B$の両辺を$c_0'/c_0 \in \mathbb{Q}^\times \subset \mathbb{Q}_p^\times$倍するだけで同値である。

次に素数冪合同条件との同値性を示す。$L \cong_p L_0$として$P_p \in \mathrm{GL}_r(\mathbb{Z}_p)$をとれば、$G_{L, \mathcal{W}} = {}^t P_p G_{L_0, \mathcal{U}} P_p \in M_r(\mathbb{Q}) \cap M_r(\mathbb{Z}_p) = M_r(\mathbb{Z}_{(p)})$（<!--ref:hermitian-lattices#lem-48-1|補題 {n}.1-->[補題 48.1](#lem-48-1)<!--/ref--> (1)）であり、各$m \in \mathbb{N}$で$\pi_m(P_p) \in M_r(\mathbb{Z}/p^m\mathbb{Z})$の整数代表$P_m \in M_r(\mathbb{Z})$をとれば$\det P_p \in \mathbb{Z}_p^\times$より$p \nmid \det P_m$かつ所望の合同式が成り立つ。

逆に、各$m \in \mathbb{N}$に整数行列$P_m$が存在すると仮定する。$I_m$を、$\pi_{m, 1}(\det \overline{P}) \ne 0$かつ$\mathbb{Z}/p^m\mathbb{Z}$上で${}^t\overline{P} G_{L_0, \mathcal{U}} \overline{P} \equiv G_{L, \mathcal{W}}$と$M_{L_0, \mathcal{U}}^{(s)} \overline{P} \equiv \overline{P} M_{L, \mathcal{W}}^{(s)}$（$1 \le s \le 2d_0$）を満たす行列$\overline{P} \in M_r(\mathbb{Z}/p^m\mathbb{Z})$全体の集合とおく（$G_{L, \mathcal{W}} \in M_r(\mathbb{Z}_{(p)})$ゆえ$\pi_m$を通じ$\mathbb{Z}/p^m\mathbb{Z}$上に落とせる）。仮定より$I_m$は非空の有限集合（要素数$\le p^{mr^2}$）であり、$k \ge m$に対する成分ごとの射影$\rho_{k, m}\colon M_r(\mathbb{Z}/p^k\mathbb{Z}) \to M_r(\mathbb{Z}/p^m\mathbb{Z})$は$I_k$を$I_m$へ写す。

したがって補題 48.1 (2)より整合的な列$(\overline{P}_m)_{m=1}^\infty \in \prod_{m=1}^\infty I_m$がとれ、各成分をまとめた$P_p \in M_r(\mathbb{Z}_p)$は$\pi_1(\det P_p) = \det \overline{P}_1 \ne 0$より補題 48.1 (1)から$P_p \in \mathrm{GL}_r(\mathbb{Z}_p)$である。そして${}^t P_p G_{L_0, \mathcal{U}} P_p - G_{L, \mathcal{W}}$と$M_{L_0, \mathcal{U}}^{(s)} P_p - P_p M_{L, \mathcal{W}}^{(s)}$はすべての$m \in \mathbb{N}$で$\pi_m$による像が$0$ゆえ$M_r(\mathbb{Z}_p)$（したがって$M_r(\mathbb{Q}_p)$）内で$0$に一致する。

続いて$h$座標の一致を示す。任意の$\mathcal{O}_E$-格子$L$と$\mathbb{Z}$-基底$\mathcal{W} = (w_1, \dots, w_r)$に対し、$h$の第2変数$E$-線形性から

$$
\begin{aligned}
\bigl(G_{L, \mathcal{W}} M_{L, \mathcal{W}}^{(s)}\bigr)_{ab}
&= \sum_{k=1}^r c_0\,B(w_a, w_k)\bigl(M_{L, \mathcal{W}}^{(s)}\bigr)_{kb} \\
&= c_0\,B(w_a, \omega_s w_b) \\
&= \operatorname{Tr}_{E/\mathbb{Q}}\bigl(\omega_s \cdot c_0 h(w_a, w_b)\bigr) \\
&= \sum_{t=1}^{2d_0} \operatorname{Tr}_{E/\mathbb{Q}}(\omega_s \omega_t)\,\bigl(H_{L, \mathcal{W}}^{(t)}\bigr)_{ab}
\end{aligned}
$$

が成り立つ。$T := \bigl(\operatorname{Tr}_{E/\mathbb{Q}}(\omega_s \omega_t)\bigr)_{1 \le s, t \le 2d_0} \in M_{2d_0}(\mathbb{Z})$とおくと、<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (2), (3)より$\det T = d_E \in \mathbb{Z} \setminus \{0\}$である。$T$の余因子行列$\widetilde{T} = (\widetilde{t}_{ks}) \in M_{2d_0}(\mathbb{Z})$は$\widetilde{T}T = d_E I_{2d_0}$を満たすため、各$1 \le k \le 2d_0$について

$$
d_E H_{L, \mathcal{W}}^{(k)} = \sum_{s=1}^{2d_0} \widetilde{t}_{ks}\,G_{L, \mathcal{W}}\,M_{L, \mathcal{W}}^{(s)}
$$

が成り立つ（$L_0, \mathcal{U}$でも同様）。よって$M_r(\mathbb{Q}_p)$内で${}^t P_p G_{L_0, \mathcal{U}} P_p = G_{L, \mathcal{W}}$と$M_{L_0, \mathcal{U}}^{(s)} P_p = P_p M_{L, \mathcal{W}}^{(s)}$を代入すると

$$
\begin{aligned}
d_E \bigl({}^t P_p\, H_{L_0, \mathcal{U}}^{(k)}\, P_p\bigr)
&= \sum_{s=1}^{2d_0} \widetilde{t}_{ks}\bigl({}^t P_p\, G_{L_0, \mathcal{U}}\, M_{L_0, \mathcal{U}}^{(s)}\, P_p\bigr) \\
&= \sum_{s=1}^{2d_0} \widetilde{t}_{ks}\bigl({}^t P_p\, G_{L_0, \mathcal{U}}\, P_p\bigr) M_{L, \mathcal{W}}^{(s)} \\
&= \sum_{s=1}^{2d_0} \widetilde{t}_{ks}\,G_{L, \mathcal{W}}\,M_{L, \mathcal{W}}^{(s)} \\
&= d_E\, H_{L, \mathcal{W}}^{(k)}
\end{aligned}
$$

となる。$d_E \ne 0$は$\mathbb{Q}_p$の単元ゆえ両辺を$d_E$で割れば${}^t P_p H_{L_0, \mathcal{U}}^{(k)} P_p = H_{L, \mathcal{W}}^{(k)}$を得、さらに$H_{L_0, \mathcal{U}}^{(k)} \in M_r(\mathbb{Z})$と$P_p \in M_r(\mathbb{Z}_p)$から左辺は$M_r(\mathbb{Z}_p)$に属する。

**(2)**
$L \in \operatorname{Gen}(L_0)$とする。すべての素数$p \in \mathcal{P}$に対し(1)の$H_{L, \mathcal{W}}^{(k)} \in M_r(\mathbb{Q}) \cap M_r(\mathbb{Z}_p) = M_r(\mathbb{Z}_{(p)})$と$G_{L, \mathcal{W}} \in M_r(\mathbb{Z}_{(p)})$が成り立つから、補題 48.1 (1)の$\bigcap_{p \in \mathcal{P}} \mathbb{Z}_{(p)} = \mathbb{Z}$より全成分が整数、すなわち$H_{L, \mathcal{W}}^{(k)}, G_{L, \mathcal{W}} \in M_r(\mathbb{Z})$（$c_0 h(L, L) \subseteq \mathcal{O}_E$かつ$c_0 B(L, L) \subseteq \mathbb{Z}$）となる。

さらに各素数$p \in \mathcal{P}$で$(\det P_p)^2 \det G_{L_0, \mathcal{U}} = \det G_{L, \mathcal{W}}$であり、$\det P_p \in \mathbb{Z}_p^\times$ゆえ$\nu_p(\det P_p) = 0$、従って$\nu_p(\det G_{L, \mathcal{W}}) = \nu_p(\det G_{L_0, \mathcal{U}})$となる。<!--ref:hermitian-lattices#thm-48-1|定理 {n}.1-->[定理 48.1](#thm-48-1)<!--/ref--> (1)より両行列式とも正の整数であるため、<!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->（素因数分解の一意性）から$\det G_{L, \mathcal{W}} = \det G_{L_0, \mathcal{U}} \in \mathbb{N}$を得る。

大域的に$g(L_0) = L$（$g \in \mathrm{U}(V, h)$）ならば、基底$(g(u_1), \dots, g(u_r))$と$\mathcal{W}$の変換行列$P \in \mathrm{GL}_r(\mathbb{Z}) \subseteq \mathrm{GL}_r(\mathbb{Z}_p)$が全素数$p$で定義 48.4 (1)を満たすため$L \in \operatorname{Gen}(L_0)$である。最後に$N = \prod_{j=1}^k p_j^{m_j}$と素因数分解すれば、各素数$p_j$の$P_{p_j} \in \mathrm{GL}_r(\mathbb{Z}_{p_j})$の$\pi_{m_j}(P_{p_j})$および(1)の$H$座標一致を<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->（中国剰余定理）で貼り合わせて$\overline{P} \in \mathrm{GL}_r(\mathbb{Z}/N\mathbb{Z})$を得る（$N = 1$では自明群上の唯一の同型が存在する）。$\blacksquare$

---

### 共通例：局所同型だが大域非同型となるガウス格子

ここで冒頭に掲げた$E = \mathbb{Q}(i)$、$V = E^2$、標準基底$(e_1, e_2)$上のエルミート形式$h(\mathbf{x}, \mathbf{y}) := \mathbf{x}^* H_1 \mathbf{y}$（$H_1 = \operatorname{diag}(1, 5)$）に戻り、参照格子$L_1 := \mathbb{Z}[i]e_1 \oplus \mathbb{Z}[i]e_2$（$c_0 = 1$）と同じ属に属する別の格子$L_2$を構成しよう。次の$2$つの行列$C, C' \in M_2(E)$を定める。

$$
C := \frac{1}{3}\begin{pmatrix} 3 + 2i & -1 + i \\ 1 & 2 - i \end{pmatrix}, \qquad
C' := \frac{1}{7}\begin{pmatrix} 7 + 2i & -4 + i \\ 3 & 5 - i \end{pmatrix}.
$$

まず行列式を計算すると、

$$
\begin{aligned}
\det C &= \frac{1}{9}\bigl((3 + 2i)(2 - i) - (-1 + i)\cdot 1\bigr) = \frac{1}{9}\bigl((8 + i) + 1 - i\bigr) = 1, \\
\det C' &= \frac{1}{49}\bigl((7 + 2i)(5 - i) - (-4 + i)\cdot 3\bigr) = \frac{1}{49}\bigl((37 + 3i) + 12 - 3i\bigr) = 1
\end{aligned}
$$

となる。また$H_2 := \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$に対して$C^* H_1 C$と$(C')^* H_1 C'$を成分ごとに計算しよう。

$$
\begin{aligned}
C^* H_1 C
&= \frac{1}{9}\begin{pmatrix} 3 - 2i & 1 \\ -1 - i & 2 + i \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & 5 \end{pmatrix} \begin{pmatrix} 3 + 2i & -1 + i \\ 1 & 2 - i \end{pmatrix} \\
&= \frac{1}{9}\begin{pmatrix} 13 + 5 & (-1 + 5i) + (10 - 5i) \\ (-1 - 5i) + (10 + 5i) & 2 + 25 \end{pmatrix}
= \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix} = H_2, \\[1.2ex]
(C')^* H_1 C'
&= \frac{1}{49}\begin{pmatrix} 7 - 2i & 3 \\ -4 - i & 5 + i \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & 5 \end{pmatrix} \begin{pmatrix} 7 + 2i & -4 + i \\ 3 & 5 - i \end{pmatrix} \\
&= \frac{1}{49}\begin{pmatrix} 53 + 45 & (-26 + 15i) + (75 - 15i) \\ (-26 - 15i) + (75 + 15i) & 17 + 130 \end{pmatrix}
= \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix} = H_2.
\end{aligned}
$$

そこで$f_1 := C e_1,\ f_2 := C e_2$とおき、第$2$の格子を$L_2 := C L_1 = \mathbb{Z}[i]f_1 \oplus \mathbb{Z}[i]f_2 \subset V$と定義する。$\mathbb{Z}$-基底として$\mathcal{U} := (e_1, i e_1, e_2, i e_2)$（$L_1$用）と$\mathcal{W} := (f_1, i f_1, f_2, i f_2)$（$L_2$用）をとると、$L_1$の$\mathcal{U}$上と$L_2$の$\mathcal{W}$上の$h$のグラム行列はそれぞれ$H_1$と$H_2$である。

ここで任意の行列$X = (a_{jk} + i b_{jk})_{1 \le j, k \le 2} \in M_2(\mathbb{Q}(i))$を、各成分$a_{jk} + i b_{jk}$を$2 \times 2$実ブロック$\begin{pmatrix} a_{jk} & -b_{jk} \\ b_{jk} & a_{jk} \end{pmatrix}$へ置き換えて作る$4 \times 4$有理行列$P_X \in M_4(\mathbb{Q})$と対応させる。すると$X \mapsto P_X$は積と$P_{X^*} = {}^t P_X$を保ち、$G_{L_1, \mathcal{U}} = 2 P_{H_1}$、$G_{L_2, \mathcal{W}} = 2 P_{H_2}$、および$\omega_2 = i$の乗法行列$M_{L_1, \mathcal{U}}^{(2)} = M_{L_2, \mathcal{W}}^{(2)} = P_{i I_2}$はいずれの$P_X$とも可換である。

したがって$X = C$および$X = C'$に対して

$$
{}^t P_X\,G_{L_1, \mathcal{U}}\,P_X = 2 P_{X^* H_1 X} = 2 P_{H_2} = G_{L_2, \mathcal{W}}, \qquad
M_{L_1, \mathcal{U}}^{(2)}\,P_X = P_X\,M_{L_2, \mathcal{W}}^{(2)}
$$

が成り立つ。さらに$P_C$の行列式は$\det P_C = \lvert\det C\rvert^2 = 1$（成分の分母は$3$のみ）、$P_{C'}$の行列式も$\det P_{C'} = \lvert\det C'\rvert^2 = 1$（成分の分母は$7$のみ）である。

よって$p \ne 3$の素数では$P_p := P_C \in \mathrm{GL}_4(\mathbb{Z}_p)$が、$p = 3$では$P_3 := P_{C'} \in \mathrm{GL}_4(\mathbb{Z}_3)$が定義 48.4 (1)の条件を満たすため、すべての素数$p$で$L_2 \cong_p L_1$、すなわち$L_2 \in \operatorname{Gen}(L_1)$である。

ここで$C'$の役割を誤解してはならない。$C'$はあくまで表示基底の変換行列であって格子の基底ではない<!--mn:mn-48-2-->のである。すなわち$L_2$自体の$\mathbb{Z}[i]$-基底は$(f_1, f_2) = (e_1, e_2)C$で固定されており、$C'$はその基底上で見た$H_2$を$\mathbb{Z}_3$上で$H_1$へ結び直す座標変換行列（$V$の局所等長としては$C(C')^{-1} \in \mathrm{U}(V, h)$が$L_1$の$\mathbb{Z}_3[i]$-基底$(e_1, e_2)C'$を$(f_1, f_2)$へ写す）として機能している。

::: margin mn-48-2 | 変換行列と格子の生成基底の区別 | 表示基底の変換行列であって格子の基底ではない
$C'$は$L_2$の新しい生成基底を与える行列ではありません。$L_2$は固定基底$(f_1, f_2) = (e_1, e_2)C$で生成されたまま、$p = 3$で$\mathbb{Z}_3$上に乗るように$(L_1, \mathcal{U})$のグラム行列$H_1$と$(L_2, \mathcal{W})$のグラム行列$H_2$を結ぶ座標変換が$P_{C'}$です。
:::

一方で大域的には、冒頭で見た平方完成より$L_1$は$h(x, x) = 1$となるベクトル$(\pm 1, 0), (\pm i, 0)$を持つのに対し、$L_2$には$h(y, y) = 1$となる元が存在しないため$L_1 \not\cong L_2$である。<!--ref:lattice-poisson-theta#def-45-4|第{n}章 定義 {n}.4-->[第45章 定義 45.4](./ch45-lattice-poisson-and-theta-series.md#def-45-4)<!--/ref-->の$Q(x) = \frac{1}{2}B(x, x) = h(x, x)$によるテータ級数（$u = e(\tau)$）を最初の数項まで比べると、

$$
\begin{aligned}
\theta_{L_1}(\tau) &= 1 + 4u + 4u^2 + \cdots, \\
\theta_{L_2}(\tau) &= 1 + 4u^2 + 8u^3 + \cdots
\end{aligned}
$$

となり（$L_2$の$u^2$は$y_2 = 0,\ \lvert y_1\rvert^2 = 1$の$4$本、$u^3$は$\lvert y_2\rvert^2 = 1,\ \lvert 2y_1 + y_2\rvert^2 = 1$の$8$本）、同じ属に属しながらテータ級数も大域構造も異なることが確かめられる。同じ属に異なる類が並ぶ現象は1801年の**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）の主著[`[Gau1801]`](../references/bibliography.md#bib-gau1801)にある二元二次形式の表にも現れる（章末余白コラム参照）。なお<!--ex:hermitian-lattices#exr-48-4|問題 {n}.4-->[問題 48.4](../exercises/ex48.md#exr-48-4)<!--/ex-->では$\operatorname{Gen}(L_1)$がこの$2$類に尽きることと両者の自己同型群の位数を求め、この共通例を<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->へ引き継ぐ。

---

<a id="sec-48-3"></a>
## §48.3 類数の有限性

::: prereq
### 分母払いとトレース対の非退化性 | <!--ref:number-fields#lem-42-1|第{n}章 補題 {n}.1-->[第42章 補題 42.1](./ch42-number-fields-and-inert-primes.md#lem-42-1)<!--/ref-->・<!--ref:number-fields#prop-42-1|命題 {n}.1-->[命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->
体$E$の元への有理整数倍による分母払い、およびトレース双線形形式$\operatorname{Tr}_{E/\mathbb{Q}}(xy)$の非退化性。

### 整数行列の行基本変形 | <!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->
正則整数行列に対する$\mathrm{GL}_r(\mathbb{Z})$の行基本変形（互除法による上三角化・基底延長）。

### 球内格子点の有限性と線形変数変換 | <!--ref:lattice-poisson-theta#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-lattice-poisson-and-theta-series.md#prop-45-1)<!--/ref-->・<!--ref:lattice-poisson-theta#lem-45-1|補題 {n}.1-->[補題 45.1](./ch45-lattice-poisson-and-theta-series.md#lem-45-1)<!--/ref-->
実正定値格子における有界球内の格子点有限性、および多変数リーマン積分の線形変数変換$\lvert\det A^{-1}\rvert$。

### 格子の属・固定定数$c_0$と行列式不変性 | <!--ref:hermitian-lattices#def-48-4|§{n}.2 定義 {n}.4-->[§48.2 定義 48.4](#def-48-4)<!--/ref-->・<!--ref:hermitian-lattices#thm-48-2|定理 {n}.2-->[定理 48.2](#thm-48-2)<!--/ref-->
$L \in \operatorname{Gen}(L_0)$に対する$G_{L, \mathcal{W}} \in M_r(\mathbb{Z})$、$\det G_{L, \mathcal{W}} = \det G_{L_0, \mathcal{U}}$、および法$N$の合同レベル構造。
:::

### 正定値整対称行列の簡約による類数有限性

同じ属$\operatorname{Gen}(L_0)$に複数の類が現れ得ることは前節で確かめたが、類が無限個湧き出してしまったら、次の<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->で類集合上の有限和や内積を定義できなくなる。そこで本節の目標は、固定した属$\operatorname{Gen}(L_0)$および固定した合同レベル$N$の同型類が**有限個**しか存在しないことを証明することにある。

一般の$\mathcal{O}_E$-格子は$\mathcal{O}_E$上自由とは限らないため、エルミート行列$H$だけで直接帰納法を回すことはできない。ところが一度$\mathcal{O}_E$の乗法構造を忘れて$\mathbb{Z}$上の格子へ降りると、<!--ref:hermitian-lattices#thm-48-1|定理 {n}.1-->[定理 48.1](#thm-48-1)<!--/ref--> (2)と<!--ref:hermitian-lattices#thm-48-2|定理 {n}.2-->[定理 48.2](#thm-48-2)<!--/ref--> (2)により、どの$L \in \operatorname{Gen}(L_0)$も固定された階数$r = 2d_0 n$と固定された行列式$D_0 := \det G_{L_0, \mathcal{U}} \in \mathbb{N}$を持つ正定値整対称行列$G_{L, \mathcal{W}} \in M_r(\mathbb{Z})$を与える。まず$\mathbb{Z}$上でその合同類が有限個に限られることを示し、次にその上に乗る$\mathcal{O}_E$作用が有限通りしかないことを抑えて元のエルミート格子へ復元する。

<a id="lem-48-2"></a>
> **補題 48.2（固定階数・固定行列式の正定値整対称行列の有限性）**
> 任意の正整数$r \in \mathbb{N}$と$D_0 \in \mathbb{N}$に対し、行列式$\det S = D_0$を満たす$r \times r$正定値対称整数行列$S \in M_r(\mathbb{Z})$の$\mathrm{GL}_r(\mathbb{Z})$-合同類$\{{}^t U S U : U \in \mathrm{GL}_r(\mathbb{Z})\}$は有限個しか存在しない。

**証明.** まず任意の正定値対称整数行列$S \in M_r(\mathbb{Z})$（$\det S = D_0$）に対して、$B_S(\mathbf{x}, \mathbf{y}) := {}^t\mathbf{x} S \mathbf{y}$が達成する最小の非零値$a := \min_{\mathbf{x} \in \mathbb{Z}^r \setminus \{\mathbf{0}\}} B_S(\mathbf{x}, \mathbf{x})$が$1 \le a \le 4r D_0^{1/r}$を満たすことを示す。

$\mathbb{R}^r$の標準基底$(\mathbf{e}_1, \dots, \mathbf{e}_r)$に内積$B_S$のもとでグラム・シュミット直交正規化を施し、正規直交基底$(\mathbf{f}_1, \dots, \mathbf{f}_r)$を得る。$\mathbf{e}_j = \sum_{i=1}^r a_{ij} \mathbf{f}_i$が定める実正則行列$A = (a_{ij}) \in \mathrm{GL}_r(\mathbb{R})$について$S_{jk} = B_S(\mathbf{e}_j, \mathbf{e}_k) = ({}^t A A)_{jk}$ゆえ$S = {}^t A A$および$\lvert\det A\rvert = \sqrt{D_0}$が成り立つ。

ここで$\rho := D_0^{1/(2r)} > 0$とおき閉立方体$K_\rho := [-\rho, \rho]^r \subset \mathbb{R}^r$を考える。逆像$A^{-1}(K_\rho)$は$\mathbb{R}^r$の有界閉集合ゆえ、有限個の部分集合$F_0 \subset \mathbb{Z}^r$をとれば$A^{-1}(K_\rho) \subseteq \bigcup_{\mathbf{m} \in F_0} ([0, 1]^r + \mathbf{m})$で覆われる。<!--ref:lattice-poisson-theta#lem-45-1|第{n}章 補題 {n}.1-->[第45章 補題 45.1](./ch45-lattice-poisson-and-theta-series.md#lem-45-1)<!--/ref-->の線形変数変換により、$[0, 1]^r$上の整数値関数$N(\mathbf{t}) := \sum_{\mathbf{m} \in F_0} \mathbf{1}_{A^{-1}(K_\rho)}(\mathbf{t} + \mathbf{m})$のリーマン積分は

$$
\begin{aligned}
\int_{[0, 1]^r} N(\mathbf{t})\,d\mathbf{t}
&= \sum_{\mathbf{m} \in F_0} \int_{[0, 1]^r + \mathbf{m}} \mathbf{1}_{A^{-1}(K_\rho)}(\mathbf{u})\,d\mathbf{u} \\
&= \int_{\mathbb{R}^r} \mathbf{1}_{K_\rho}(A\mathbf{u})\,d\mathbf{u} \\
&= \lvert\det A^{-1}\rvert (2\rho)^r = \frac{2^r \sqrt{D_0}}{\sqrt{D_0}} = 2^r \ge 2 > 1
\end{aligned}
$$

となる（$[0, 1]^r$の体積は$1$である）。もしすべての$\mathbf{t} \in [0, 1]^r$で$N(\mathbf{t}) \le 1$ならば積分も$1$以下となり矛盾するため、ある$\mathbf{t} \in [0, 1]^r$で$N(\mathbf{t}) \ge 2$が成り立つ。よって相異なる$\mathbf{m}_1 \ne \mathbf{m}_2 \in F_0 \subset \mathbb{Z}^r$が存在して$\mathbf{t} + \mathbf{m}_1, \mathbf{t} + \mathbf{m}_2 \in A^{-1}(K_\rho)$となり、差$\mathbf{x}_0 := \mathbf{m}_1 - \mathbf{m}_2 \in \mathbb{Z}^r \setminus \{\mathbf{0}\}$は$A\mathbf{x}_0 \in [-2\rho, 2\rho]^r$、すなわち

$$
B_S(\mathbf{x}_0, \mathbf{x}_0) = \lVert A\mathbf{x}_0\rVert^2 \le r(2\rho)^2 = 4r D_0^{1/r}
$$

を満たす。

$S \in M_r(\mathbb{Z})$より非空集合$\{B_S(\mathbf{x}, \mathbf{x}) : \mathbf{x} \in \mathbb{Z}^r \setminus \{\mathbf{0}\}\} \subseteq \mathbb{N}$には最小値$a := B_S(\mathbf{v}, \mathbf{v}) \in \mathbb{N}$が存在し、$1 \le a \le \lfloor 4r D_0^{1/r}\rfloor$となる。また$d := \gcd(v_1, \dots, v_r) \ge 2$なら$B_S(\mathbf{v}/d, \mathbf{v}/d) = a/d^2 < a$となり最小性に反するため、$\mathbf{v}$は**原始的**（$\gcd(v_1, \dots, v_r) = 1$）である。

次に$\mathbf{v}$を$\mathbb{Z}^r$の基底の第$1$ベクトルへ延長する。<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (3)と同じ行の整数基本変形（正の絶対値を持つ最小成分で行を入れ替えて他の行を互除法で引き、$1$成分に負号調整を行う操作の有限回反復）により、ある$W \in \mathrm{GL}_r(\mathbb{Z})$が存在して$W\mathbf{v} = {}^t(1, 0, \dots, 0)$となる。ゆえに$U_1 := W^{-1} \in \mathrm{GL}_r(\mathbb{Z})$は第$1$列に$\mathbf{v}$を持ち、

$$
S_1 := {}^t U_1 S U_1 = \begin{pmatrix} a & {}^t\mathbf{b} \\ \mathbf{b} & C \end{pmatrix} \qquad \bigl(\mathbf{b} \in \mathbb{Z}^{r-1},\ C \in M_{r-1}(\mathbb{Z})\bigr)
$$

となる（$r = 1$では$S_1 = (a)$で$a = D_0$）。

ここから階数$r$に関する帰納法で合同類の有限性を示す。$r = 1$は$S = (D_0)$の$1$通りである。$r \ge 2$とし、階数$r - 1$の任意の正定値行列式に対して合同類が有限個であると仮定する。

$a \ne 0$ゆえ実（有理）上三角行列$R := \begin{pmatrix} 1 & -\frac{1}{a}{}^t\mathbf{b} \\ \mathbf{0} & I_{r-1} \end{pmatrix} \in \mathrm{GL}_r(\mathbb{Q})$（$\det R = 1$）を掛けると、

$$
{}^t R\, S_1\, R = \begin{pmatrix} a & \mathbf{0} \\ \mathbf{0} & C - \frac{1}{a}\mathbf{b}{}^t\mathbf{b} \end{pmatrix}
$$

とブロック対角化される。右下ブロックを$a$倍し、射影格子のグラム行列を整数行列へ戻す<!--mn:mn-48-3-->ことで$S' := a C - \mathbf{b}{}^t\mathbf{b} \in M_{r-1}(\mathbb{Z})$を得る。

::: margin mn-48-3 | 直交射影の分母を払う理由 | 射影格子のグラム行列を整数行列へ戻す
$C - \frac{1}{a}\mathbf{b}{}^t\mathbf{b}$は第$1$基底方向に直交射影した階数$r - 1$格子のグラム行列ですが、分母$a$を含みます。全体に$a$を掛けた$S' = aC - \mathbf{b}{}^t\mathbf{b}$を作ると再び整数行列になり、階数$r - 1$の帰納法の仮定がそのまま適用できます。
:::

任意の$\mathbf{y} \in \mathbb{R}^{r-1} \setminus \{\mathbf{0}\}$に対し${}^t\mathbf{y} S' \mathbf{y} = a\,{}^t\mathbf{z} S_1 \mathbf{z} > 0$（$\mathbf{z} := R{}^t(0, {}^t\mathbf{y}) \ne \mathbf{0}$）ゆえ$S'$は正定値対称であり、さらに行列式は$D_0 = \det({}^t R S_1 R) = a \cdot a^{-(r-1)} \det S'$から$\det S' = a^{r-2} D_0 \in \mathbb{N}$である。

固定された$a$に対し階数$r - 1$・行列式$a^{r-2}D_0$の正定値整対称行列の合同類は帰納法の仮定より有限集合$\mathcal{F}_{r-1}(a^{r-2}D_0) \subset M_{r-1}(\mathbb{Z})$で代表されるため、ある$V' \in \mathrm{GL}_{r-1}(\mathbb{Z})$で$S'' := {}^t V' S' V' \in \mathcal{F}_{r-1}(a^{r-2}D_0)$となる。$\widetilde{V} := \begin{pmatrix} 1 & \mathbf{0} \\ \mathbf{0} & V' \end{pmatrix} \in \mathrm{GL}_r(\mathbb{Z})$で$S_1$を変換して${}^t\widetilde{V} S_1 \widetilde{V} = \begin{pmatrix} a & {}^t\mathbf{b}_1 \\ \mathbf{b}_1 & C_1 \end{pmatrix}$（$\mathbf{b}_1 = {}^t V'\mathbf{b}$）と書くと、$a C_1 - \mathbf{b}_1 {}^t\mathbf{b}_1 = {}^t V' S' V' = S''$が成り立つ。

最後に$\mathbf{b}_1 \in \mathbb{Z}^{r-1}$の各成分を$a$で割り、$\mathbf{b}_1 = a\mathbf{q} + \mathbf{r}$（$\mathbf{q} \in \mathbb{Z}^{r-1},\ \mathbf{r} \in \{0, 1, \dots, a - 1\}^{r-1}$）として変換$U_2 := \begin{pmatrix} 1 & -{}^t\mathbf{q} \\ \mathbf{0} & I_{r-1} \end{pmatrix} \in \mathrm{GL}_r(\mathbb{Z})$を施すと、

$$
S_2 := {}^t U_2 \begin{pmatrix} a & {}^t\mathbf{b}_1 \\ \mathbf{b}_1 & C_1 \end{pmatrix} U_2
= \begin{pmatrix} a & {}^t\mathbf{r} \\ \mathbf{r} & C_2 \end{pmatrix}
$$

となり、直交補空間の条件は変換後も$a C_2 - \mathbf{r}{}^t\mathbf{r} = a C_1 - \mathbf{b}_1 {}^t\mathbf{b}_1 = S''$と保たれる。よって$C_2 = \frac{1}{a}(S'' + \mathbf{r}{}^t\mathbf{r})$は三つ組$(a, \mathbf{r}, S'')$から一意に定まる。$1 \le a \le \lfloor 4r D_0^{1/r}\rfloor$、$\mathbf{r} \in \{0, \dots, a - 1\}^{r-1}$、$S'' \in \mathcal{F}_{r-1}(a^{r-2}D_0)$がいずれも有限通りであるため、$S$と$\mathrm{GL}_r(\mathbb{Z})$-合同な代表行列$S_2$は有限個に限られる。$\blacksquare$

---

### $\mathcal{O}_E$-作用の有界性と$h$の復元

補題 48.2により、属$\operatorname{Gen}(L_0)$の格子$L$が定めるトレース・グラム行列$G_{L, \mathcal{W}}$は適切な$\mathbb{Z}$-基底$\mathcal{W}$を選ぶことで有限個の代表行列$S \in M_r(\mathbb{Z})$のいずれかに揃えられる。次に、同じ$S$を持つ格子の上に乗る$\mathcal{O}_E$-乗法作用$(M_{L, \mathcal{W}}^{(s)})$も有限通りしかなく、さらにその作用とトレース形式$B$からエルミート形式$h$と$E$-線形性が復元されることを証明しよう。

<a id="prop-48-1"></a>
> **命題 48.1（$\mathcal{O}_E$-乗法行列の有界性・トレースからの$h$復元と同型の$E$-線形延長）**
> $(V, h)$をCM体$E/F$上の$n$次元総正定値エルミート空間、$(\omega_1, \dots, \omega_{2d_0})$を$\mathcal{O}_E$の整基底、$c_0 \in \mathbb{N}$を固定正整数とする。
>
> 1. **$\mathcal{O}_E$-乗法表現行列の成分上界と有限性**
>    正定値対称行列$S = {}^t A A \in M_r(\mathbb{Z})$（$A \in \mathrm{GL}_r(\mathbb{R})$）を固定する。$G_{L, \mathcal{W}} = S$を満たす任意の$\mathcal{O}_E$-格子$L \subset V$と$\mathbb{Z}$-基底$\mathcal{W} = (w_1, \dots, w_r)$に対し、$K_\alpha := \max_{\iota\colon E \hookrightarrow \mathbb{C}} \lvert\iota(\alpha)\rvert$とおくと、すべての$1 \le s \le 2d_0$と$1 \le a, b \le r$について
>
>    $$
>    \bigl\lvert\bigl(M_{L, \mathcal{W}}^{(s)}\bigr)_{ab}\bigr\rvert
>    \le K_{\omega_s}\sqrt{(S^{-1})_{aa}\,S_{bb}}
>    $$
>
>    が成り立つ。したがって組$\bigl(M_{L, \mathcal{W}}^{(1)}, \dots, M_{L, \mathcal{W}}^{(2d_0)}\bigr) \in M_r(\mathbb{Z})^{2d_0}$は有限通りに限られる。
>
> 2. **$B$と$\mathcal{O}_E$-作用からの$h$復元と$E$-線形延長**
>    $2$つの$\mathcal{O}_E$-格子$L_1, L_2 \subset V$の間の$\mathbb{Z}$-加群同型$\varphi\colon L_1 \xrightarrow{\sim} L_2$が、すべての$x, y \in L_1$と$1 \le s \le 2d_0$に対して$\varphi(\omega_s x) = \omega_s \varphi(x)$かつ$B(\varphi(x), \varphi(y)) = B(x, y)$を満たすならば、すべての$x, y \in L_1$で$h(\varphi(x), \varphi(y)) = h(x, y)$が成り立ち、$\varphi$は$g(L_1) = L_2$を満たすユニタリ変換$g \in \mathrm{U}(V, h)$へただ$1$通りに延長される。

**証明.** **(1)**
任意の$\alpha \in \mathcal{O}_E$と$x \in V$について、$h(\alpha x, \alpha x) = \tau_E(\alpha)\alpha\,h(x, x)$である。各複素埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$に対して$\iota\bigl(\tau_E(\alpha)\alpha\bigr) = \overline{\iota(\alpha)}\iota(\alpha) = \lvert\iota(\alpha)\rvert^2 \le K_\alpha^2$であり、総正定値性から$\iota(h(x, x)) \ge 0$が成り立つ。すべての埋め込み$\iota$にわたって和をとると

$$
B(\alpha x, \alpha x)
= \sum_{\iota\colon E \hookrightarrow \mathbb{C}} \lvert\iota(\alpha)\rvert^2 \iota\bigl(h(x, x)\bigr)
\le K_\alpha^2 \sum_{\iota\colon E \hookrightarrow \mathbb{C}} \iota\bigl(h(x, x)\bigr)
= K_\alpha^2 B(x, x)
$$

を得る。

ここで$\alpha = \omega_s$、$x = w_b$（$1 \le b \le r$）とおき、$M_{L, \mathcal{W}}^{(s)}$の第$b$列ベクトルを$\mathbf{m}_b \in \mathbb{Z}^r$（$\omega_s w_b = \sum_{a=1}^r m_{ab} w_a$）とおくと、$G_{L, \mathcal{W}} = S = {}^t A A$より

$$
\lVert A \mathbf{m}_b\rVert^2
= {}^t\mathbf{m}_b S \mathbf{m}_b
= c_0\,B(\omega_s w_b, \omega_s w_b)
\le K_{\omega_s}^2 c_0\,B(w_b, w_b)
= K_{\omega_s}^2 S_{bb}
$$

となる。$A^{-1}$の第$a$行ベクトルを$\mathbf{r}_a$とおくと、$\lVert\mathbf{r}_a\rVert^2 = (A^{-1} {}^t(A^{-1}))_{aa} = (S^{-1})_{aa}$であり、コーシー＝シュワルツの不等式から

$$
\bigl\lvert\bigl(M_{L, \mathcal{W}}^{(s)}\bigr)_{ab}\bigr\rvert
= \lvert\mathbf{r}_a \cdot (A\mathbf{m}_b)\rvert
\le \lVert\mathbf{r}_a\rVert\,\lVert A\mathbf{m}_b\rVert
\le K_{\omega_s}\sqrt{(S^{-1})_{aa}\,S_{bb}}
$$

が導かれる。右辺は固定された$S$と$\omega_s$のみに依存する有限定数であり、行列成分は整数ゆえ$\bigl(M_{L, \mathcal{W}}^{(1)}, \dots, M_{L, \mathcal{W}}^{(2d_0)}\bigr)$は有限通りに限られる。

**(2)**
$(\omega_1, \dots, \omega_{2d_0})$は$\mathcal{O}_E$の$\mathbb{Z}$-基底かつ$\varphi$は$\mathbb{Z}$-線形であるから、$\varphi(\omega_s x) = \omega_s\varphi(x)$（$1 \le s \le 2d_0$）より任意の$\alpha \in \mathcal{O}_E$と$x \in L_1$で$\varphi(\alpha x) = \alpha\varphi(x)$が成り立つ。

そこで$x, y \in L_1$を固定し、差$\delta := h(\varphi(x), \varphi(y)) - h(x, y) \in E$を考える。任意の$\alpha \in \mathcal{O}_E$に対して$\alpha y \in L_1$であり、仮定から

$$
\begin{aligned}
\operatorname{Tr}_{E/\mathbb{Q}}(\alpha\delta)
&= \operatorname{Tr}_{E/\mathbb{Q}}\bigl(h(\varphi(x), \alpha\varphi(y))\bigr) - \operatorname{Tr}_{E/\mathbb{Q}}\bigl(h(x, \alpha y)\bigr) \\
&= B\bigl(\varphi(x), \varphi(\alpha y)\bigr) - B(x, \alpha y) = 0
\end{aligned}
$$

が成り立つ。任意の$\gamma \in E$は<!--ref:number-fields#lem-42-1|第{n}章 補題 {n}.1-->[第42章 補題 42.1](./ch42-number-fields-and-inert-primes.md#lem-42-1)<!--/ref--> (2)より$\gamma = \alpha / m$（$\alpha \in \mathcal{O}_E,\ m \in \mathbb{N}$）と書けるから、$\mathbb{Q}$-線形性よりすべての$\gamma \in E$で$\operatorname{Tr}_{E/\mathbb{Q}}(\gamma\delta) = 0$となる。<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (2)のトレース対の非退化性から$\delta = 0$、すなわち$h(\varphi(x), \varphi(y)) = h(x, y)$がすべての$x, y \in L_1$で成り立つ。

最後に定理 48.1 (2)より$L_1$の$\mathbb{Z}$-基底$\mathcal{W}_1$と$L_2$の$\mathbb{Z}$-基底$\mathcal{W}_2 := \varphi(\mathcal{W}_1)$はともに$V$の$\mathbb{Q}$-基底をなすため、$\varphi$は一意的な$\mathbb{Q}$-線形同型$g\colon V \xrightarrow{\sim} V$（$g(L_1) = L_2$）へ延長される。任意の$\gamma \in E$と$v \in V$に対しても、$m_1, m_2 \in \mathbb{N}$を選んで$m_1 \gamma \in \mathcal{O}_E$かつ$m_2 v \in L_1$とすれば$m_1 m_2 g(\gamma v) = g((m_1\gamma)(m_2 v)) = (m_1\gamma) g(m_2 v) = m_1 m_2 \gamma g(v)$から$g(\gamma v) = \gamma g(v)$（$E$-線形性）が従う。同様に$v, w \in V$で$m_1 v, m_2 w \in L_1$をとれば$h(g(v), g(w)) = h(v, w)$も従うため、$g \in \mathrm{U}(V, h)$である。$\blacksquare$

---

### 類数有限性定理の完結と次章への見取り図

補題 48.2と命題 48.1を組み合わせ、自己同型群の有限性と、固定属および固定合同レベルの類数の有限性を示そう。

<a id="thm-48-3"></a>
> **定理 48.3（自己同型群の有限性と固定属・固定合同レベルの類数有限性）**
> $(V, h)$をCM体$E/F$上の$n$次元総正定値エルミート空間とする。
>
> 1. **自己同型群の有限性**
>    $V$内の任意の$\mathcal{O}_E$-格子$L \subset V$の自己同型群$\operatorname{Aut}(L)$は有限群である。また$L \in \operatorname{Gen}(L_0)$上の任意の法$N \in \mathbb{N}$の合同レベル構造$\eta$に対する安定化群$\operatorname{Aut}(L, \eta) \subseteq \operatorname{Aut}(L)$も有限群である。
>
> 2. **固定属の類数有限性**
>    $V$内の任意の参照$\mathcal{O}_E$-格子$L_0 \subset V$に対し、属$\operatorname{Gen}(L_0)$に含まれる大域等長同型類の数（$L_0$の属の**類数** class number）は有限である：
>
>    $$
>    1 \le \#\bigl(\operatorname{Gen}(L_0) / {\cong}\bigr) < \infty.
>    $$
>
> 3. **合同レベル付き格子類の有限性**
>    任意の参照$\mathcal{O}_E$-格子$L_0 \subset V$と正整数$N \in \mathbb{N}$に対し、$L \in \operatorname{Gen}(L_0)$と法$N$の合同レベル構造$\eta$の組$(L, \eta)$の大域等長同型類全体の集合$X(L_0; N)$は非空の有限集合である。

**証明.** **(1)**
$L$の$\mathbb{Z}$-基底$\mathcal{W} = (w_1, \dots, w_r)$を固定し、$S := G_{L, \mathcal{W}} = {}^t A A$（$c_0 h(L, L) \subseteq \mathcal{O}_E$）とおく。任意の$g \in \operatorname{Aut}(L)$はその$\mathcal{W}$に関する表現行列$U_g \in \mathrm{GL}_r(\mathbb{Z})$によって一意に定まり、$g(L) = L$かつ$B(g(w_a), g(w_b)) = B(w_a, w_b)$から${}^t U_g S U_g = S$を満たす。

とくに$U_g$の第$b$列ベクトル$\mathbf{u}_b \in \mathbb{Z}^r$は${}^t\mathbf{u}_b S \mathbf{u}_b = S_{bb}$を満たし、<!--ref:lattice-poisson-theta#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-lattice-poisson-and-theta-series.md#prop-45-1)<!--/ref-->の球内格子点の有限性（あるいは命題 48.1 (1)のコーシー＝シュワルツ評価から$\lvert(U_g)_{ab}\rvert \le \sqrt{(S^{-1})_{aa}\,S_{bb}}$）により、各列$\mathbf{u}_b$の候補は有限通りしかない。よって$\operatorname{Aut}(L)$は有限群であり、部分群$\operatorname{Aut}(L, \eta) \subseteq \operatorname{Aut}(L)$も有限群である。

**(2)**
$L_0 \in \operatorname{Gen}(L_0)$より類数は$1$以上である。$L_0$の$\mathbb{Z}$-基底$\mathcal{U}$と定数$c_0 \in \mathbb{N}$（$c_0 h(L_0, L_0) \subseteq \mathcal{O}_E$）を固定し、$D_0 := \det G_{L_0, \mathcal{U}} \in \mathbb{N}$とおく。

任意の$L \in \operatorname{Gen}(L_0)$をとる。<!--ref:hermitian-lattices#thm-48-1|定理 {n}.1-->[定理 48.1](#thm-48-1)<!--/ref--> (2)および<!--ref:hermitian-lattices#thm-48-2|定理 {n}.2-->[定理 48.2](#thm-48-2)<!--/ref--> (2)により、$L$の任意の$\mathbb{Z}$-基底$\mathcal{W}_0$に対して$G_{L, \mathcal{W}_0} \in M_r(\mathbb{Z})$は行列式$D_0$の正定値対称整数行列である。補題 48.2より有限個の代表行列$\mathcal{F}_r(D_0) \subset M_r(\mathbb{Z})$が存在し、ある$U \in \mathrm{GL}_r(\mathbb{Z})$で基底を$\mathcal{W} := \mathcal{W}_0 U$に取り替えれば$G_{L, \mathcal{W}} = S \in \mathcal{F}_r(D_0)$とできる。

さらに各$S \in \mathcal{F}_r(D_0)$ごとに、命題 48.1 (1)から組$\bigl(M_{L, \mathcal{W}}^{(1)}, \dots, M_{L, \mathcal{W}}^{(2d_0)}\bigr) \in M_r(\mathbb{Z})^{2d_0}$として現れ得る候補の集合$\mathcal{M}(S)$も有限である。もし$2$つの格子$L_1, L_2 \in \operatorname{Gen}(L_0)$が、選んだ$\mathbb{Z}$-基底$\mathcal{W}_1 = (w_{1,1}, \dots, w_{1,r})$と$\mathcal{W}_2 = (w_{2,1}, \dots, w_{2,r})$のもとで同じ$S \in \mathcal{F}_r(D_0)$および同じ組$(M^{(1)}, \dots, M^{(2d_0)}) \in \mathcal{M}(S)$を与えるならば、$\mathbb{Z}$-加群同型$\varphi\colon L_1 \xrightarrow{\sim} L_2$（$\varphi(w_{1,a}) := w_{2,a}$）はすべての$1 \le s \le 2d_0$と$x \in L_1$で$\varphi(\omega_s x) = \omega_s \varphi(x)$を満たし、かつ

$$
B\bigl(\varphi(w_{1,a}), \varphi(w_{1,b})\bigr)
= \frac{1}{c_0} S_{ab}
= B(w_{1,a}, w_{1,b})
$$

より$B(\varphi(x), \varphi(y)) = B(x, y)$を保つ。

よって命題 48.1 (2)から$g(L_1) = L_2$なる$g \in \mathrm{U}(V, h)$（$L_1 \cong L_2$）が存在する。したがって$\operatorname{Gen}(L_0) / {\cong}$の個数は有限和$\sum_{S \in \mathcal{F}_r(D_0)} \#\mathcal{M}(S) < \infty$以下である。

**(3)**
定理 48.2 (2)より各$L \in \operatorname{Gen}(L_0)$上には法$N$の合同レベル構造$\eta$が少なくとも$1$つ存在するため、$X(L_0; N)$は非空である。(2)より$\operatorname{Gen}(L_0)/{\cong}$の代表元として有限個の格子$L_1, \dots, L_h$（それぞれの$\mathbb{Z}$-基底$\mathcal{W}_j$を固定）をとれる。

任意の$(L, \eta)$に対して$g(L) = L_j$となる$j$と$g \in \mathrm{U}(V, h)$をとれば、$(L, \eta)$は$(L_j, \eta \circ \overline{g}^{-1})$と等長同型である。各$L_j$上の法$N$の合同レベル構造は基底$\mathcal{W}_j, \mathcal{U}$に関する行列$\overline{P} \in \mathrm{GL}_r(\mathbb{Z}/N\mathbb{Z})$によって決まり、その個数は高々$N^{r^2} < \infty$であるから、$X(L_0; N)$の要素数は高々$h N^{r^2} < \infty$である。$\blacksquare$

こうして章冒頭の問いに対して「大域的に異なる類は同じ属に複数現れ得るが、その個数も各合同レベルでの類数も必ず有限に収まる」という明確な答えを得た。なお歴史的には、正定値整二次形式の簡約による類数有限性は**シャルル・エルミート**（Charles Hermite）と**ヘルマン・ミンコフスキー**（Hermann Minkowski）によって築かれ、一般の代数群の数論的商の有限性は**アルマン・ボレル**（Armand Borel）と**ハリシュ＝チャンドラ**（Harish-Chandra）によって確立された大定理である。本節ではそれら一般論の特別な場合であるCM体上の総正定値エルミート格子に絞り、整数行列の初等簡約と作用素ノルムの成分評価だけで類数の有限性を証明した。

::: tip ここを覚えておこう（後の章への伏線）：有限集合$X$上の代数的保型形式と連鎖テータリフトへ
定理 48.3で得た有限集合$X = X(L_0; N)$と各点$x = [(L, \eta)] \in X$の有限安定化群$\Gamma_x = \operatorname{Aut}(L, \eta)$が、次章<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->で**総定値ユニタリ群上の代数的保型形式**の空間$\bigoplus_{x \in X} W^{\Gamma_x}$（自明な$1$次元の重み$W = \mathbb{C}$では有限集合上の関数空間$\mathbb{C}^X$）および質量重み$1/\#\Gamma_x$付き内積の直接の舞台になります。さらに第VIII部（<!--ch:seesaw-theta-chains..main-inequality-->[第52章](../outline.md#ch-seesaw-theta-chains)〜[第57章](../outline.md#ch-main-inequality)<!--/ch-->）では、[`[Alp26]`](../references/bibliography.md#bib-alp26)・[`[Ser26]`](../references/bibliography.md#bib-ser26)・[`[Rub26]`](../references/bibliography.md#bib-rub26)の二本のテータリフト鎖のうち上段$X$を担う有限な舞台として働きます。
:::

---

<a id="sec-48-4"></a>
## §48.4 演習問題

---

<a id="col-48-01"></a>
::: info 章末余白コラム：ガウスの属の表とジーゲルの重み付き平均
#### 1. 1801年の表にある同じ属の二つの形式

同じ属に大域非同型な格子が共存する現象は、エルミート格子より遥かに古くから二元二次形式の世界で知られていた。**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）の1801年の主著『整数論研究』（*Disquisitiones Arithmeticae*, [`[Gau1801]`](../references/bibliography.md#bib-gau1801)）第5部第231項には、$ax^2 + 2bxy + cy^2$を$(a, b, c)$と記し、ガウスの行列式$b^2 - ac = -161$に対して同じ属に属する$4$個の類$(1, 0, 161)$、$(2, 1, 81)$、$(9, 1, 18)$、$(9, -1, 18)$が同じ行に並んでいる。

このうち最初の$2$つを行列$A := \begin{pmatrix} 1 & 0 \\ 0 & 161 \end{pmatrix}$と$B := \begin{pmatrix} 2 & 1 \\ 1 & 81 \end{pmatrix}$で書けば、$x^2 + 161y^2$は$(\pm 1, 0)$で$1$を表す一方、$2x^2 + 2xy + 81y^2 = 2\bigl(x + \frac{y}{2}\bigr)^2 + \frac{161}{2}y^2$は$1$を表さないため大域的には同値でない。ところが、行列式$1$をもつ次の$2$つの有理行列

$$
P := \frac{1}{9}\begin{pmatrix} 1 & -80 \\ 1 & 1 \end{pmatrix}, \qquad
P' := \frac{1}{11}\begin{pmatrix} 9 & -76 \\ 1 & 5 \end{pmatrix}
$$

を計算すると、$P$では${}^t P A P = \frac{1}{81}\begin{pmatrix} 162 & 81 \\ 81 & 6561 \end{pmatrix} = B$、$P'$でも${}^t P' A P' = \frac{1}{121}\begin{pmatrix} 242 & 121 \\ 121 & 9801 \end{pmatrix} = B$が成り立つ。$P$は分母が$3^2$のみ、$P'$は分母が$11$のみであるため、$3$以外の素数では$P \in \mathrm{GL}_2(\mathbb{Z}_p)$が、$p = 3$では$P' \in \mathrm{GL}_2(\mathbb{Z}_3)$が$A$と$B$を結び、すべての素数冪を法として同じ形になるのである。

ここで注意しておきたいのは、行列$P, P'$と$\mathbb{Z}_p$による上の検算は本編<!--ref:hermitian-lattices#sec-48-2|§{n}.2-->[§48.2](#sec-48-2)<!--/ref-->の分母の使い分けに合わせて本書で補った現代的な確認であり、ガウス自身に帰するものではないという点である。ガウスは標数$0$の$p$進整数環ではなく、各二次形式が表す数の平方剰余などの指標によって類を属へ整理していた。

#### 2. ジーゲルの重み付き平均と次章の重み付き内積

大域的には非同型な類がいくつも同じ属に共存するとき、それぞれの格子が持つベクトルの個数は類ごとにばらつく（冒頭の$H_1, H_2$でも$1$を表す本数が$4$本と$0$本であった）。では、同じ属に含まれるすべての類を並べ直したとき、そこに隠れた法則はないのだろうか。

**1935年**、ドイツの数学者**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）は論文[`[Sie1935]`](../references/bibliography.md#bib-sie1935)において二次形式の解析的理論を打ち立て、同じ属に属する有限個の類$L_1, \dots, L_h$をそれぞれの自己同型群の位数の逆数$1/\#\operatorname{Aut}(L_j)$で重み付けして表現数を平均すると、個々の類では見えなかった局所密度の積が厳密に回復することを証明した（エルミート版や一般代数群への展開は後の研究であり、同年の論文は二次形式を扱っている）。

<!--ex:hermitian-lattices#exr-48-4|問題 {n}.4-->[問題 48.4](../exercises/ex48.md#exr-48-4)<!--/ex-->で確かめる通り、$H_1, H_2$の属では自己同型群の位数が$16$と$8$であり、重みの総和（質量）は$\frac{1}{16} + \frac{1}{8} = \frac{3}{16}$となる。そして次章<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->では、この「自己同型群（あるいは合同レベル安定化群）の位数の逆数を重みとする」というジーゲルの重み付けが、有限集合$X$上の代数的保型形式空間における内積の定義としてそのまま姿を現す。
:::
