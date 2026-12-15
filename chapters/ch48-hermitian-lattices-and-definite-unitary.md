# 第<!--chnum:hermitian-lattices-->48<!--/chnum-->章 CM体上のエルミート格子——二つの双対と類数の有限性

<!--ch:lattice-poisson-theta..lattice-theta-poincare-->[第45章](./ch45-lattice-poisson-and-theta-series.md)〜[第47章](./ch47-lattice-theta-and-poincare-series.md)<!--/ch-->では、$\mathbb{R}^8$の格子$E_8$から生まれるテータ級数$\theta_{E_8}(\tau)$が重さ$4$のモジュラー形式空間$M_4(\mathrm{SL}_2(\mathbb{Z}))$に属し、空間の次元$\dim_{\mathbb{C}} M_4(\mathrm{SL}_2(\mathbb{Z})) = 1$と原点ベクトルが与える定数項$1$の両方から$\theta_{E_8} = E_4$に確定して全殻の格子点数が決まる様子を見た。

では、同じ対称性と行列式をもつ別の格子を並べたとき、形を変えても同じ格子しか現れないのだろうか。ガウス数体$E := \mathbb{Q}(i)$上の空間$V := E^2$で、次の二つのエルミート行列が定める形式を比べてみよう。

$$
\begin{aligned}
H_1 &:= \begin{pmatrix} 1 & 0 \\ 0 & 5 \end{pmatrix}, \\
H_2 &:= \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}.
\end{aligned}
$$

ともに行列式は$\det H_1 = \det H_2 = 5$で一致する。しかし$\mathbb{Z}[i]^2$上で$h_1(\mathbf{z}, \mathbf{z}) := \lvert z_1\rvert^2 + 5\lvert z_2\rvert^2$は$(1, 0)$で値$1$をとるのに対し、平方完成すると

$$
h_2(\mathbf{z}, \mathbf{z})
= 2\left\lvert z_1 + \frac{z_2}{2}\right\rvert^2 + \frac{5}{2}\lvert z_2\rvert^2
$$

となるため、$z_2 = 0$なら偶数、$z_2 \ne 0$なら$\frac{5}{2}$以上となって値$1$を決して表さない。同じ行列式をもつことは、$\mathbb{Z}[i]^2$上で同じ整数値を表すことも、$\mathbb{Z}[i]$-基底変換で移り合うことも保証しないのである。

ところが任意の素数冪$p^m$を法とする合同の世界（$p$進整数環$\mathbb{Z}_p$上の局所基底変換）に降りると、$H_1$と$H_2$はどの素数$p$でも区別がつかなくなる。このように局所的には見分けがつかない格子の族を**属**（genus）と呼び、同じ属の中で大域的に非同型な**類**（class）や異なるテータ級数がいくつ共存し得るかが問われる。もし一つの属の中に無限個の類が湧き出してしまえば、次の<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->で有限集合上の関数として保型形式を組むことはできない。本章ではまずCM体上の総正定値エルミート格子と二つの双対格子を定式化し、次に$p$進整数環を用いた局所同型と属・合同レベル構造を導入して$H_1, H_2$の計算を行い、最後に整対称行列の簡約と作用素評価によって固定した属および合同レベルの類数が必ず**有限**に収まることを証明する。

---

<a id="sec-48-1"></a>
## §48.1 エルミート形式と双対

::: prereq
### トレース・判別式と整基底・自由アーベル群の部分群 | <!--ref:number-fields#lem-42-1|第{n}章 補題 {n}.1-->[第42章 補題 42.1](./ch42-number-fields-and-inert-primes.md#lem-42-1)<!--/ref-->・<!--ref:number-fields#def-42-2|定義 {n}.2-->[定義 42.2](./ch42-number-fields-and-inert-primes.md#def-42-2)<!--/ref-->・<!--ref:number-fields#prop-42-1|命題 {n}.1-->[命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->
代数的整数の分母払い、トレース対の非退化性、整基底と体判別式$d_K \ne 0$、および自由アーベル群の部分群の自由性。

### 2次体の整基底と基本判別式 | <!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->
2次体$\mathbb{Q}(\sqrt{D})$の整基底$(1, \omega)$と基本判別式$\Delta$。

### 複素埋め込みの延長とCM体の内在的複素共役 | <!--ref:cm-fields-inert-primes#sec-43-3|第{n}章 §{n}.3-->[第43章 §43.3](./ch43-cm-fields-and-inert-primes.md#sec-43-3)<!--/ref-->・<!--ref:cm-fields-inert-primes#def-43-3|定義 {n}.3-->[定義 43.3](./ch43-cm-fields-and-inert-primes.md#def-43-3)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->
拡大での複素埋め込みの延長、総実体$F = E^+$、CM拡大$E/F$、および内在的複素共役$\tau_E$。

### 実正定値対称形式と$\mathbb{Z}$-双対格子 | <!--ref:lattice-poisson-theta#def-45-1|第{n}章 定義 {n}.1-->[第45章 定義 45.1](./ch45-lattice-poisson-and-theta-series.md#def-45-1)<!--/ref-->・<!--ref:lattice-poisson-theta#def-45-2|定義 {n}.2-->[定義 45.2](./ch45-lattice-poisson-and-theta-series.md#def-45-2)<!--/ref-->
実正定値対称双線形形式と$\mathbb{R}^r$のフルランク格子、および$\mathbb{Z}$-双対格子の定義。
:::

### トレースの全複素埋め込み和とエルミート空間

以下では<!--ref:cm-fields-inert-primes#def-43-3|第{n}章 定義 {n}.3-->[第43章 定義 43.3](./ch43-cm-fields-and-inert-primes.md#def-43-3)<!--/ref-->のCM体$E$を固定し、<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->の内在的複素共役を$\tau_E \in \operatorname{Aut}(E)$、最大総実部分体を$F := E^+ = \operatorname{Fix}_E(\tau_E)$とおく。拡大次数を$d_0 := [F : \mathbb{Q}] \in \mathbb{N}$と記すと$[E : \mathbb{Q}] = 2d_0$である。

まず有理トレース$\operatorname{Tr}_{E/\mathbb{Q}}(\alpha)$（<!--ref:number-fields#def-42-2|第{n}章 定義 {n}.2-->[第42章 定義 42.2](./ch42-number-fields-and-inert-primes.md#def-42-2)<!--/ref-->）が$E$のすべての複素埋め込みの和に一致することを確認しよう。任意の$\alpha \in E$の$\mathbb{Q}$上の最小多項式を$m_\alpha(X) = X^d + c_{d-1}X^{d-1} + \cdots + c_0 \in \mathbb{Q}[X]$（$d \mid 2d_0$）とおくと、<!--ref:cm-fields-inert-primes#sec-43-3|第{n}章 §{n}.3-->[第43章 §43.3](./ch43-cm-fields-and-inert-primes.md#sec-43-3)<!--/ref-->の議論より$m_\alpha(X)$は$\mathbb{C}$内に相異なる$d$個の根$\gamma_1, \dots, \gamma_d$（和は$-c_{d-1}$）を持ち、各根が$E$の全複素埋め込みの像にそれぞれ$[E : \mathbb{Q}(\alpha)] = 2d_0/d$回ずつ現れる。よって<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (1)から

$$
\operatorname{Tr}_{E/\mathbb{Q}}(\alpha)
= -[E : \mathbb{Q}(\alpha)]\,c_{d-1}
= \sum_{\iota\colon E \hookrightarrow \mathbb{C}} \iota(\alpha)
$$

が成り立つ。とくに$\iota \mapsto \iota \circ \tau_E$は$2d_0$個の埋め込み集合の全単射であるため、全$\alpha \in E$で$\operatorname{Tr}_{E/\mathbb{Q}}(\tau_E(\alpha)) = \operatorname{Tr}_{E/\mathbb{Q}}(\alpha)$である。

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
>    を満たすとき（第2変数$E$-線形・第1変数$\tau_E$-反線形）、$h$を$V$上の**エルミート形式**（Hermitian form）という。とくに$h(x, x) \in F$が成り立つ。$V$の$E$-基底$\mathcal{E} = (e_1, \dots, e_n)$に対する**グラム行列**（Gram matrix）を$H := \bigl(h(e_i, e_j)\bigr)_{1 \le i, j \le n} \in M_n(E)$とおくと$H^* := {}^t\tau_E(H) = H$を満たし、座標列ベクトル$\mathbf{x}, \mathbf{y} \in E^n$で$h(x, y) = \mathbf{x}^* H \mathbf{y}$と表される。基底を$\mathcal{E}' = \mathcal{E}C$（$C \in \mathrm{GL}_n(E)$、$e_k' = \sum_{i=1}^n C_{ik} e_i$）へ変換すると、新しいグラム行列は$H' = C^* H C$となる。
>
> 2. **総正定値エルミート空間**
>    任意の非零元$x \in V \setminus \{0\}$と$F$のすべての実埋め込み$\sigma\colon F \hookrightarrow \mathbb{R}$（同値に$E$のすべての複素埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$）に対し$\sigma\bigl(h(x, x)\bigr) > 0$が成り立つとき、$h$は**総正定値**（totally positive definite）であるといい、組$(V, h)$を**総正定値エルミート空間**（totally positive definite Hermitian space）という。
>
> 3. **随伴写像とユニタリ群（等長群）**
>    $(V, h)$を総正定値エルミート空間とする。$T \in \operatorname{End}_E(V)$に対し、全$x, y \in V$で$h(Tx, y) = h(x, T^* y)$を満たす一意の$T^* \in \operatorname{End}_E(V)$を$T$の**随伴写像**（adjoint）という。また$h$を保つ$E$-線形同型全体のなす群
>
>    $$
>    \mathrm{U}(V, h) := \bigl\{g \in \mathrm{GL}_E(V) : h(gx, gy) = h(x, y)\ (\forall x, y \in V)\bigr\}
>    $$
>
>    を$(V, h)$の**ユニタリ群**（unitary group、または**等長群** isometry group；$h$が明らかなときは$\mathrm{U}(V)$と略記する）という。

随伴写像の存在と一意性を確認しよう。$h$が総正定値なら非零座標$\mathbf{v} \in E^n \setminus \{\mathbf{0}\}$に対する$x = \sum_{i=1}^n v_i e_i \ne 0$で$\iota(\mathbf{v}^* H \mathbf{v}) = \iota(h(x, x)) > 0$となるから$H\mathbf{v} \ne \mathbf{0}$、よって$h$は非退化（$\det H \ne 0$）である。$T \in \operatorname{End}_E(V)$の$\mathcal{E}$に関する表現行列を$A \in M_n(E)$とおけば、

$$
h(Tx, y) = \mathbf{x}^* A^* H \mathbf{y} = \mathbf{x}^* H(H^{-1} A^* H)\mathbf{y}
$$

より行列$H^{-1} A^* H \in M_n(E)$が定める線形写像が$T^*$を与える。別の$S \in \operatorname{End}_E(V)$も同じ条件を満たせば、全$x, y \in V$で$h(x, (T^* - S)y) = 0$となるため、非退化性（$x := (T^* - S)y$の代入）から$S = T^*$と一意に定まる。とくに表現行列$A \in \mathrm{GL}_n(E)$の変換$g$が$\mathrm{U}(V, h)$に入ることは$g^* g = \operatorname{id}_V$、すなわち$A^* H A = H$と同値である。なお本書を通じてエルミート形式およびピーターソン内積はすべて第1変数反線形・第2変数線形に統一している（<!--ref:lattice-theta-poincare#def-47-2|第{n}章 定義 {n}.2-->[第47章 定義 47.2](./ch47-lattice-theta-and-poincare-series.md#def-47-2)<!--/ref-->参照）。

---

### $\mathcal{O}_E$-格子と二つの双対格子

次に$(V, h)$の中に格子を入れる。<!--ch:number-fields-->[第42章](./ch42-number-fields-and-inert-primes.md)<!--/ch-->の$\mathbb{Z}[\sqrt{-5}]$のイデアル$\mathfrak{p}_2 = (2, 1 + \sqrt{-5})$のように、一般の$\mathcal{O}_E$では有限生成部分加群が$\mathcal{O}_E$-自由基底を持つとは限らないため、$\mathcal{O}_E$-自由性を仮定せず格子を定義する。その際、エルミート形式$h$による双対と有理トレース$B := \operatorname{Tr}_{E/\mathbb{Q}} \circ h$による双対の$2$種類が現れる。

<a id="def-48-2"></a>
> **定義 48.2（$\mathcal{O}_E$-格子・二つの双対格子・等長同型と自己同型群）**
> $(V, h)$をCM体$E/F$上の$n$次元総正定値エルミート空間とする。
>
> 1. **$\mathcal{O}_E$-格子**
>    $V$の有限生成$\mathcal{O}_E$-部分加群$L \subseteq V$であって$E$上$V$を張るもの（すなわち$E \cdot L := \{\sum_{j=1}^k \alpha_j x_j : k \in \mathbb{N},\ \alpha_j \in E,\ x_j \in L\} = V$）を$V$内の**$\mathcal{O}_E$-格子**（$\mathcal{O}_E$-lattice、$h$と組にして**エルミート格子** Hermitian lattice）という。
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
>    $2$つの$\mathcal{O}_E$-格子$L_1, L_2 \subseteq V$に対し、ある$g \in \mathrm{U}(V, h)$で$g(L_1) = L_2$となるとき$L_1$と$L_2$は**大域的に等長同型**（isometric）といい$L_1 \cong L_2$と書く。その同値類を格子の**類**（class）と呼び、$L$の**自己同型群**（automorphism group）を
>
>    $$
>    \operatorname{Aut}(L) := \bigl\{g \in \mathrm{U}(V, h) : g(L) = L\bigr\}
>    $$
>
>    と定める。

一般のCM体では二つの双対格子が一致するとは限らない<!--mn:mn-48-1-->ため、上付き添字$H$と$\mathrm{Tr}$で区別する。なお$L^{\vee, \mathrm{Tr}}$が<!--ref:lattice-poisson-theta#def-45-2|第{n}章 定義 {n}.2-->[第45章 定義 45.2](./ch45-lattice-poisson-and-theta-series.md#def-45-2)<!--/ref-->の双対格子に一致することは、以下の双対基底の表示から分かる。

::: margin mn-48-1 | 二つの双対の記号と区別 | 二つの双対格子が一致するとは限らない
$L^{\vee, \mathrm{Tr}}$は有理トレース形式$B$に関する$\mathbb{Z}$-双対格子であり、<!--ref:lattice-poisson-theta#def-45-2|第{n}章 定義 {n}.2-->[第45章 定義 45.2](./ch45-lattice-poisson-and-theta-series.md#def-45-2)<!--/ref-->の$L^\vee$に対応します。本章では$L^{\vee, H}$との混同を避けるため略記$L^\vee$を使いません。
:::

ここで実空間$\mathbb{R}^r$への延長における一つの注意を述べておこう。有理点$\mathbf{q} \in \mathbb{Q}^r \setminus \{\mathbf{0}\}$上で正値であっても、有理点の稠密性と連続性だけでは$\mathbb{R}^r$上の**半正定値性**しか従わない。実係数行列を許せば、たとえば$(u_1 - \sqrt{2}u_2)^2$は有理点$\mathbb{Q}^2 \setminus \{\mathbf{0}\}$ではすべて正なのに実点$(\sqrt{2}, 1)$で$0$に潰れる反例がある。$B$のグラム行列$G_B$がこの退化を起こさないのは、$G_B$が**有理行列**であって$\ker_{\mathbb{Q}}(G_B) = \{\mathbf{0}\}$から$\det G_B \ne 0$が導かれるためである。

<a id="thm-48-1"></a>
> **定理 48.1（トレース形式の実正定値性・$\mathcal{O}_E$-格子の$\mathbb{Z}$-自由性と二つの双対の比較）**
> $(V, h)$をCM体$E/F$（$d_0 = [F : \mathbb{Q}]$）上の$n$次元総正定値エルミート空間、$r := \dim_{\mathbb{Q}} V = 2d_0 n$とし、$L \subseteq V$を$\mathcal{O}_E$-格子とする。
>
> 1. **有理トレース形式の実正定値性**
>    $B(x, y) = \operatorname{Tr}_{E/\mathbb{Q}}(h(x, y))$は$V$上の対称$\mathbb{Q}$-双線形形式であり、全$\alpha \in E$と$x, y \in V$で$B(\alpha x, y) = B(x, \tau_E(\alpha)y)$を満たす。$V$の任意の$\mathbb{Q}$-基底$\mathcal{V} = (v_1, \dots, v_r)$に対するグラム行列$G_B := \bigl(B(v_a, v_b)\bigr)_{1 \le a, b \le r} \in M_r(\mathbb{Q})$が定める$\mathbb{R}^r$上の形式$B_{\mathbb{R}}(\mathbf{u}, \mathbf{w}) := {}^t\mathbf{u} G_B \mathbf{w}$は**実正定値**であり、とくに$\det G_B > 0$である。
>
> 2. **$\mathcal{O}_E$-格子の$\mathbb{Z}$-自由性**
>    $L$は加法群として階数$r = 2d_0 n$の自由$\mathbb{Z}$-加群である。すなわち$L = \bigoplus_{a=1}^r \mathbb{Z} u_a$を満たす$\mathbb{Z}$-基底$\mathcal{U} = (u_1, \dots, u_r)$（同時に$V$の$\mathbb{Q}$-基底をなす）が存在する。
>
> 3. **二つの双対格子の関係と虚$2$次体での公式**
>    $L^{\vee, H}$と$L^{\vee, \mathrm{Tr}}$はともに$V$内の$\mathcal{O}_E$-格子であり、ある$c_0 \in \mathbb{N}$で$c_0 L \subseteq L^{\vee, H} \subseteq L^{\vee, \mathrm{Tr}}$を満たし、
>
>    $$
>    L^{\vee, \mathrm{Tr}} = \bigl\{x \in V : h(x, y) \in \mathcal{D}_{E/\mathbb{Q}}^{-1}\ (\forall y \in L)\bigr\}
>    $$
>
>    が成り立つ。とくに虚$2$次体$E = \mathbb{Q}(\sqrt{D})$（無平方整数$D < 0$、基本判別式$\Delta$、$\sqrt{\Delta} := i\sqrt{\lvert\Delta\rvert}$）では$\mathcal{D}_{E/\mathbb{Q}}^{-1} = \frac{1}{\sqrt{\Delta}}\mathcal{O}_E$かつ$L^{\vee, \mathrm{Tr}} = \frac{1}{\sqrt{\Delta}} L^{\vee, H}$が成り立ち、$E = \mathbb{Q}(i)$（$\Delta = -4$）では$L^{\vee, \mathrm{Tr}} = \frac{1}{2} L^{\vee, H}$となる。

**証明.** **(1)**
$\operatorname{Tr}_{E/\mathbb{Q}}(\tau_E(z)) = \operatorname{Tr}_{E/\mathbb{Q}}(z)$から$B(y, x) = B(x, y)$と$\mathbb{Q}$-双線形性が従い、全$\alpha \in E$で

$$
\begin{aligned}
B(\alpha x, y)
&= \operatorname{Tr}_{E/\mathbb{Q}}\bigl(\tau_E(\alpha)h(x, y)\bigr) \\
&= \operatorname{Tr}_{E/\mathbb{Q}}\bigl(h(x, \tau_E(\alpha)y)\bigr)
= B(x, \tau_E(\alpha)y)
\end{aligned}
$$

が成り立つ。また$x \in V \setminus \{0\}$なら全複素埋め込み$\iota$で$\iota(h(x, x)) > 0$ゆえ$B(x, x) = \sum_{\iota} \iota(h(x, x)) > 0$である。したがって非零有理列ベクトル$\mathbf{q} \in \mathbb{Q}^r \setminus \{\mathbf{0}\}$で${}^t\mathbf{q} G_B \mathbf{q} > 0$が成り立ち、$G_B \mathbf{q} = \mathbf{0} \implies \mathbf{q} = \mathbf{0}$となる。$G_B \in M_r(\mathbb{Q})$は有理正方行列ゆえ$\det G_B \ne 0$であり、実空間でも$\ker_{\mathbb{R}}(G_B) = \{\mathbf{0}\}$である。

任意の$\mathbf{u} \in \mathbb{R}^r$に有理列$\mathbf{q}^{(k)} \to \mathbf{u}$をとれば連続性より${}^t\mathbf{u} G_B \mathbf{u} \ge 0$を得る。もし${}^t\mathbf{u} G_B \mathbf{u} = 0$なら、全$\mathbf{w} \in \mathbb{R}^r$と$t \in \mathbb{R}$で

$$
0 \le {}^t(\mathbf{u} + t\mathbf{w}) G_B (\mathbf{u} + t\mathbf{w})
= 2t({}^t\mathbf{w} G_B \mathbf{u}) + t^2({}^t\mathbf{w} G_B \mathbf{w})
$$

が成り立つ。$t$を${}^t\mathbf{w} G_B \mathbf{u}$と逆符号かつ十分小さく選べば矛盾が出るため全$\mathbf{w}$で${}^t\mathbf{w} G_B \mathbf{u} = 0$、とくに$\mathbf{w} := G_B \mathbf{u}$で$G_B \mathbf{u} = \mathbf{0}$、$\ker_{\mathbb{R}}(G_B) = \{\mathbf{0}\}$より$\mathbf{u} = \mathbf{0}$となる。ゆえに$B_{\mathbb{R}}$は実正定値であり、<!--ref:lattice-poisson-theta#def-45-1|第{n}章 定義 {n}.1-->[第45章 定義 45.1](./ch45-lattice-poisson-and-theta-series.md#def-45-1)<!--/ref-->（または実対称行列の正値固有値の積）より$\det G_B > 0$である。

**(2)**
$\mathcal{O}_E$の整基底$(\omega_1, \dots, \omega_{2d_0})$（<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (3)）と$L$の$\mathcal{O}_E$-生成元$y_1, \dots, y_m \in L$をとると、$L$は有限個の元$\{\omega_s y_j\}$で$\mathbb{Z}$上生成され、$E \cdot L = V$ゆえそこから$V$の$\mathbb{Q}$-基底$(v_1, \dots, v_r) \subseteq L$を選べる。残りの生成元$\omega_s y_j$をこの基底で展開した係数の分母の公倍数$N \in \mathbb{N}$を払えば、

$$
\bigoplus_{a=1}^r \mathbb{Z} v_a \subseteq L \subseteq \bigoplus_{a=1}^r \mathbb{Z}\!\left(\frac{1}{N} v_a\right) \cong \mathbb{Z}^r
$$

となる。同命題 (3)の証明内で示した「階数$r$の自由アーベル群の部分群は階数$k \le r$の自由アーベル群である」という事実と$v_1, \dots, v_r \in L$の$\mathbb{Q}$-線形独立性から$k = r$を得る。

**(3)**
$L$の$\mathbb{Z}$-基底$\mathcal{U} = (u_1, \dots, u_r)$に対するグラム行列$G_B \in M_r(\mathbb{Q})$は(1)より可逆ゆえ、双対基底$u_b^* := \sum_{a=1}^r (G_B^{-1})_{ab} u_a$（$B(u_a, u_b^*) = \delta_{ab}$）により$L^{\vee, \mathrm{Tr}} = \bigoplus_{b=1}^r \mathbb{Z} u_b^*$が従う。また$\alpha \in \mathcal{O}_E$で$B(\alpha x, y) = B(x, \tau_E(\alpha)y) \in \mathbb{Z}$ゆえ$L^{\vee, \mathrm{Tr}}$は$\mathcal{O}_E$-格子である。同様に$L^{\vee, H} \subseteq L^{\vee, \mathrm{Tr}}$は$\mathcal{O}_E$-部分加群であり、有限個の$h(u_a, u_b) \in E$に<!--ref:number-fields#lem-42-1|第{n}章 補題 {n}.1-->[第42章 補題 42.1](./ch42-number-fields-and-inert-primes.md#lem-42-1)<!--/ref--> (2)の分母払いで共通の$c_0 \in \mathbb{N}$を掛けると$c_0 L \subseteq L^{\vee, H} \subseteq L^{\vee, \mathrm{Tr}}$を得るから、$L^{\vee, H}$も階数$r$の自由$\mathbb{Z}$-加群すなわち$\mathcal{O}_E$-格子である。

さらに$\tau_E(\mathcal{O}_E) = \mathcal{O}_E$かつ$\beta \in \mathcal{O}_E,\ y \in L \implies \tau_E(\beta)y \in L$ゆえ、

$$
\begin{aligned}
x \in L^{\vee, \mathrm{Tr}}
&\iff \forall y \in L,\ \forall \beta \in \mathcal{O}_E,\ \operatorname{Tr}_{E/\mathbb{Q}}\bigl(\tau_E(\beta)h(x, y)\bigr) \in \mathbb{Z} \\
&\iff \forall y \in L,\ h(x, y) \in \mathcal{D}_{E/\mathbb{Q}}^{-1}
\end{aligned}
$$

が成り立つ。なお整基底$(\omega_s)$の可逆トレース行列$T = (\operatorname{Tr}_{E/\mathbb{Q}}(\omega_s \omega_t))$（$\det T = d_E \ne 0$）の逆行列で双対$\mathbb{Q}$-基底$(\omega_s^*)$を作れば$\mathcal{D}_{E/\mathbb{Q}}^{-1} = \bigoplus_s \mathbb{Z}\omega_s^*$となり、$\mathcal{O}_E$倍で閉じて$\lvert d_E\rvert \mathcal{D}_{E/\mathbb{Q}}^{-1} \subseteq \mathcal{O}_E$（$\mathcal{O}_E$の分数イデアル）となる。

とくに虚$2$次体$E = \mathbb{Q}(\sqrt{D})$（$D < 0$無平方）では、<!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref--> (2)の整基底$(1, \omega)$に対し$D \bmod 4$によらず$\delta := \omega - \tau_E(\omega) = \sqrt{\Delta}$（$\tau_E(\delta) = -\delta$）が成り立つ。任意の$\alpha \in E$を$\alpha = \frac{a + b\omega}{\delta}$（$a, b \in \mathbb{Q}$）と書くと、$\operatorname{Tr}_{E/\mathbb{Q}}(z) = z + \tau_E(z)$と$\omega^2 - \tau_E(\omega)^2 = \delta\operatorname{Tr}_{E/\mathbb{Q}}(\omega)$より

$$
\begin{aligned}
\operatorname{Tr}_{E/\mathbb{Q}}(\alpha)
&= \frac{b\bigl(\omega - \tau_E(\omega)\bigr)}{\delta} = b, \\
\operatorname{Tr}_{E/\mathbb{Q}}(\alpha\omega)
&= \frac{a\bigl(\omega - \tau_E(\omega)\bigr) + b\bigl(\omega^2 - \tau_E(\omega)^2\bigr)}{\delta}
= a + b\operatorname{Tr}_{E/\mathbb{Q}}(\omega)
\end{aligned}
$$

を得る。$\operatorname{Tr}_{E/\mathbb{Q}}(\omega) \in \mathbb{Z}$と$\mathcal{O}_E = \mathbb{Z} \oplus \mathbb{Z}\omega$より、$\alpha \in \mathcal{D}_{E/\mathbb{Q}}^{-1} \iff a, b \in \mathbb{Z}$、すなわち$\mathcal{D}_{E/\mathbb{Q}}^{-1} = \frac{1}{\sqrt{\Delta}}\mathcal{O}_E$が従う。$h$は第1変数$\tau_E$-反線形（$\tau_E(\sqrt{\Delta}) = -\sqrt{\Delta}$）ゆえ$h(-\sqrt{\Delta}x, y) = \sqrt{\Delta}\,h(x, y)$となり、$-1 \in \mathcal{O}_E^\times$から$L^{\vee, \mathrm{Tr}} = \frac{1}{\sqrt{\Delta}}L^{\vee, H}$（$E = \mathbb{Q}(i)$では$\sqrt{\Delta} = 2i,\ i \in \mathbb{Z}[i]^\times$より$\frac{1}{2}L^{\vee, H}$）を得る。$\blacksquare$

標準例で両双対の差を見よう。$E = \mathbb{Q}(i),\ V = E^n$上の$h(\mathbf{x}, \mathbf{y}) := \sum_{j=1}^n \overline{x_j}y_j$と標準格子$L := \mathbb{Z}[i]^n$では、$h(\mathbf{x}, \mathbf{e}_j) = \overline{x_j}$より$L^{\vee, H} = L$（エルミート自己双対）である。一方$x_j = a_j + i b_j,\ y_j = c_j + i d_j$（$a_j, b_j, c_j, d_j \in \mathbb{Q}$）では

$$
\begin{aligned}
B(\mathbf{x}, \mathbf{y})
&= \operatorname{Tr}_{\mathbb{Q}(i)/\mathbb{Q}}\!\left(\sum_{j=1}^n (a_j - i b_j)(c_j + i d_j)\right) \\
&= 2\sum_{j=1}^n (a_j c_j + b_j d_j)
\end{aligned}
$$

となるため、$L^{\vee, \mathrm{Tr}} = \frac{1}{2}\mathbb{Z}[i]^n$で指数$[L^{\vee, \mathrm{Tr}} : L] = 2^{2n}$である。非対角なガウス格子での指数は<!--ex:hermitian-lattices#exr-48-1|問題 {n}.1-->[問題 48.1](../exercises/ex48.md#exr-48-1)<!--/ex-->で、自由でない$\mathbb{Z}[\sqrt{-5}]$のイデアル格子での両双対の比較は<!--ex:hermitian-lattices#exr-48-2|問題 {n}.2-->[問題 48.2](../exercises/ex48.md#exr-48-2)<!--/ex-->で計算する。

---

<a id="sec-48-2"></a>
## §48.2 素数冪から局所同型へ

::: prereq
### 素因数分解の一意性と$p$進付値 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-1-1|定理 {n}.1-->[定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
素数による整除のユークリッドの補題、素因数分解の一意性、および有理整数の$p$進付値$\nu_p(n)$。

### 整基底とエルミート格子・有理トレース形式 | <!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->・<!--ref:hermitian-lattices#def-48-2|§{n}.1 定義 {n}.2-->[§48.1 定義 48.2](#def-48-2)<!--/ref-->・<!--ref:hermitian-lattices#thm-48-1|定理 {n}.1-->[定理 48.1](#thm-48-1)<!--/ref-->
$\mathcal{O}_E$の整基底、$\mathcal{O}_E$-格子$L$の自由$\mathbb{Z}$-基底、有理トレース形式$B$、および分母払い定数$c_0 \in \mathbb{N}$。
:::

### $p$進整数環$\mathbb{Z}_p$と有限分岐の逆極限

冒頭の$H_1, H_2$のように、任意の素数冪$p^m$を法として格子が同型になるかを調べるには、各素数$p$で全指数$m \in \mathbb{N}$の剰余情報を一つに束ねた標数$0$の整域——**$p$進整数環**$\mathbb{Z}_p$——の上で線形代数を組むのが見通しよい。

<a id="def-48-3"></a>
> **定義 48.3（$p$進整数環$\mathbb{Z}_p$と一般線形群$\mathrm{GL}_r(\mathbb{Z}_p)$）**
> 素数$p \in \mathcal{P}$を固定する。各$k \ge m \ge 1$に対する自然な剰余射影$\pi_{k, m}\colon \mathbb{Z}/p^k\mathbb{Z} \to \mathbb{Z}/p^m\mathbb{Z}$（$a + p^k\mathbb{Z} \mapsto a + p^m\mathbb{Z}$）を用いて、**$p$進整数環**（ring of $p$-adic integers）を
>
> $$
> \mathbb{Z}_p := \left\{(x_m)_{m=1}^\infty \in \prod_{m=1}^\infty (\mathbb{Z}/p^m\mathbb{Z}) : \pi_{m+1, m}(x_{m+1}) = x_m\ (\forall m \in \mathbb{N})\right\}
> $$
>
> と定める（成分ごとの和と積により単位的可換環をなす）。各$m \in \mathbb{N}$への射影を$\pi_m\colon \mathbb{Z}_p \to \mathbb{Z}/p^m\mathbb{Z}$と記し、$a \in \mathbb{Z}$は対角列$(a + p^m\mathbb{Z})_{m=1}^\infty$で$\mathbb{Z}_p$へ送る。また$\mathbb{Z}_p$の単元群を$\mathbb{Z}_p^\times$、$r \times r$可逆行列群を$\mathrm{GL}_r(\mathbb{Z}_p) := \{P \in M_r(\mathbb{Z}_p) : \det P \in \mathbb{Z}_p^\times\}$と定める。

単位的可換環$R$（$\mathbb{Z}_p$や$\mathbb{Z}/N\mathbb{Z}$）上の正方行列$P \in M_r(R)$が逆行列$P^{-1} \in M_r(R)$を持つことは、余因子行列$\widetilde{P} \in M_r(R)$の恒等式$P\widetilde{P} = \widetilde{P}P = (\det P)I_r$および乗法性$\det(PQ) = \det P \det Q = 1$より$\det P \in R^\times$と同値である。

では「すべての法$p^m$に解があれば$\mathbb{Z}_p$上の解（整合的な列）が作れるのか」を$2$進の例で確かめよう。合同式$x^2 \equiv 9 \pmod{2^m}$を調べると、法$8$（$m = 3$）の解集合は$I_3 = \{1, 3, 5, 7\} \bmod 8$の$4$個であるが、$x = \pm 1 + 8a$（$a \in \mathbb{Z}$）では

$$
(\pm 1 + 8a)^2 = 1 \pm 16a + 64a^2 \equiv 1 \not\equiv 9 \pmod{16}
$$

となり、$1, 7 \bmod 8$は法$16$の解へ持ち上がらない。法$16$の解集合$I_4 = \{3, 5, 11, 13\} \bmod{16}$をここでの剰余射影$\rho_{4, 3} := \pi_{4, 3}|_{I_4}\colon I_4 \to I_3$で落として残るのは$\rho_{4, 3}(I_4) = \{3, 5\} \bmod 8$の$2$類だけである。したがって法$p^m$の任意の解から出発するのではなく、すべての$k \ge m$からの射影像の共通部分$I_m^\infty := \bigcap_{k \ge m} \rho_{k, m}(I_k)$をとる必要がある。

<a id="lem-48-1"></a>
> **補題 48.1（$\mathbb{Z}_p$の整域性・付値と有限分岐逆極限補題）**
> 素数$p \in \mathcal{P}$を固定する。
>
> 1. **単元・整域性と$\mathbb{Q} \cap \mathbb{Z}_p = \mathbb{Z}_{(p)}$**
>    対角写像$\mathbb{Z} \to \mathbb{Z}_p$は単射環準同型であり、$x = (x_m)_{m=1}^\infty \in \mathbb{Z}_p$について$x \in \mathbb{Z}_p^\times \iff x_1 \ne 0 \in \mathbb{Z}/p\mathbb{Z}$が成り立つ。任意の非零元$x \in \mathbb{Z}_p \setminus \{0\}$には$\nu_p(x) := \min\{m - 1 : x_m \ne 0\} \in \mathbb{Z}_{\ge 0}$と単元$u \in \mathbb{Z}_p^\times$が一意に存在して$x = p^{\nu_p(x)} u$と書け、$\mathbb{Z}_p$は整域（$\nu_p(xy) = \nu_p(x) + \nu_p(y)$）をなす。分数体$\mathbb{Q}_p := \operatorname{Frac}(\mathbb{Z}_p)$の内部（$\mathbb{Q} \hookrightarrow \mathbb{Q}_p$）では
>
>    $$
>    \begin{aligned}
>    \mathbb{Q} \cap \mathbb{Z}_p &= \mathbb{Z}_{(p)} := \left\{\frac{a}{b} \in \mathbb{Q} : a \in \mathbb{Z},\ b \in \mathbb{Z} \setminus p\mathbb{Z}\right\}, \\
>    \bigcap_{p \in \mathcal{P}} \mathbb{Z}_{(p)} &= \mathbb{Z}
>    \end{aligned}
>    $$
>
>    が成り立つ。
>
> 2. **有限分岐逆極限補題**
>    各$m \in \mathbb{N}$に非空の有限集合$I_m$と、$k \ge m \ge 1$に対する整合的な写像$\rho_{k, m}\colon I_k \to I_m$（$\rho_{m, m} = \operatorname{id}_{I_m}$、$k \ge l \ge m$で$\rho_{l, m} \circ \rho_{k, l} = \rho_{k, m}$）が与えられたとする。$I_m^\infty := \bigcap_{k=m}^\infty \rho_{k, m}(I_k)$とおくと、全$m \in \mathbb{N}$で$I_m^\infty$は非空であり、制限写像$\rho_{m+1, m}\colon I_{m+1}^\infty \to I_m^\infty$は全射である。とくに任意の$m \in \mathbb{N}$で$\rho_{m+1, m}(y_{m+1}) = y_m$を満たす列$(y_m)_{m=1}^\infty \in \prod_{m=1}^\infty I_m$が存在する。

**証明.** **(1)**
$a \in \mathbb{Z}$の対角像が$0$なら全$m \in \mathbb{N}$で$p^m \mid a$ゆえ$a = 0$となり、$\mathbb{Z} \to \mathbb{Z}_p$は単射である。単元について、$xy = 1$なら$x_1 y_1 = 1 \in \mathbb{Z}/p\mathbb{Z}$より$x_1 \ne 0$である。逆に$x_1 \ne 0$なら各$m \in \mathbb{N}$で$\pi_{m, 1}(x_m) = x_1 \ne 0$ゆえ$x_m \in (\mathbb{Z}/p^m\mathbb{Z})^\times$であり、逆元$y_m := x_m^{-1}$は$\pi_{m+1, m}(y_{m+1})x_m = \pi_{m+1, m}(y_{m+1}x_{m+1}) = 1$より整合的な$y = (y_m) \in \mathbb{Z}_p$（$xy = 1$）を与える。

非零元$x \in \mathbb{Z}_p \setminus \{0\}$に対し$v := \nu_p(x)$とおく。$v = 0$なら$x_1 \ne 0$ゆえ$x \in \mathbb{Z}_p^\times$であり、$u = x$で$x = p^0 u$と書ける。$v \ge 1$のときは全$k \ge 1$で$\pi_{v+k, v}(x_{v+k}) = x_v = 0$ゆえ、$x_{v+k}$の整数代表は$p^v b_k$と表せ、このとき$p^v b_k \bmod{p^{v+k}}$が剰余類$u_k := b_k + p^k\mathbb{Z} \in \mathbb{Z}/p^k\mathbb{Z}$をただ$1$つに決める。整合性より$u := (u_k) \in \mathbb{Z}_p$であり、$x_{v+1} \ne 0$から$u_1 \ne 0$すなわち$u \in \mathbb{Z}_p^\times$で$x = p^v u$となる。一意性も、任意の$p^w u'$（$u' \in \mathbb{Z}_p^\times$）が第$w + 1$成分で初めて非零になることから$w = v$、さらに$w = 0$では$u' = x$、$w \ge 1$では$p^v u_k' = x_{v+k}$が$u_k'$を唯一に決めることから$u' = u$と従う。とくに$x = p^v u,\ y = p^w u'$なら$xy = p^{v+w}(uu')$（$uu' \in \mathbb{Z}_p^\times$）は第$v + w + 1$成分が非零ゆえ整域かつ$\nu_p(xy) = v + w$である。

次に$b \in \mathbb{Z} \setminus p\mathbb{Z}$は$\mathbb{Z}_p^\times$に属するため$\mathbb{Z}_{(p)} \subseteq \mathbb{Q} \cap \mathbb{Z}_p$である。逆に$q = a/b \in \mathbb{Q} \cap \mathbb{Z}_p$（$a \in \mathbb{Z},\ b \in \mathbb{N},\ \gcd(a, b) = 1$）では$\mathbb{Z}_p$内で$bq = a$が成り立つ。もし$p \mid b$なら$\pi_1(a) = \pi_1(b)\pi_1(q) = 0 \in \mathbb{Z}/p\mathbb{Z}$から$p \mid a$となり$\gcd(a, b) = 1$に反する。よって$q \in \mathbb{Z}_{(p)}$であり、全素数で分母が$p$で割れない有理数は整数に限られるため$\bigcap_{p \in \mathcal{P}} \mathbb{Z}_{(p)} = \mathbb{Z}$を得る。

**(2)**
$m \in \mathbb{N}$を固定する。$k' \ge k \ge m$で$\rho_{k', m}(I_{k'}) = \rho_{k, m}(\rho_{k', k}(I_{k'})) \subseteq \rho_{k, m}(I_k)$ゆえ、$\{\rho_{k, m}(I_k)\}_{k \ge m}$は有限集合$I_m$の非空部分集合からなる減少列である。よってある$K_m \ge m$で停留し、全$k \ge K_m$で$\rho_{k, m}(I_k) = \rho_{K_m, m}(I_{K_m}) = I_m^\infty \ne \emptyset$となる。全射性を見るため$y \in I_m^\infty$をとり、$K := \max(K_m, K_{m+1}) \ge m + 1$とおくと$y \in \rho_{K, m}(I_K)$よりある$z \in I_K$で$\rho_{K, m}(z) = y$である。$w := \rho_{K, m+1}(z) \in \rho_{K, m+1}(I_K) = I_{m+1}^\infty$とおけば$\rho_{m+1, m}(w) = \rho_{K, m}(z) = y$となるため、$y_1 \in I_1^\infty$から順次選んで求める列を得る。$\blacksquare$

---

### 局所同型・格子の属・法$N$の合同レベル構造

以上の準備のもとで局所同型と属を定式化する。$(V, h)$をCM体$E/F$上の$n$次元総正定値エルミート空間（$r = 2d_0 n$）、$(\omega_1, \dots, \omega_{2d_0})$を$\mathcal{O}_E$の固定した整基底（$\mathbb{Z}$-基底）とする。$V$内に**参照$\mathcal{O}_E$-格子**$L_0 \subset V$とその$\mathbb{Z}$-基底$\mathcal{U} = (u_1, \dots, u_r)$を$1$つ固定し、<!--ref:hermitian-lattices#thm-48-1|§{n}.1 定理 {n}.1-->[§48.1 定理 48.1](#thm-48-1)<!--/ref--> (3)により$c_0 h(L_0, L_0) \subseteq \mathcal{O}_E$（したがって$c_0 B(L_0, L_0) \subseteq \mathbb{Z}$）を満たす正整数$c_0 \in \mathbb{N}$を固定する。

任意の$\mathcal{O}_E$-格子$L \subset V$とその$\mathbb{Z}$-基底$\mathcal{W} = (w_1, \dots, w_r)$に対し、以下では記号を簡潔に統一し、$3$種類の$r \times r$表現行列$G, M_s, H_t$を次で定める（参照組$(L_0, \mathcal{U})$に対応する行列には添字$0$を付けて$G_0, M_{0, s}, H_{0, t} \in M_r(\mathbb{Z})$と記す）：

$$
\begin{aligned}
G_{ab} &:= c_0\,B(w_a, w_b) \in \mathbb{Q} && (1 \le a, b \le r), \\
\omega_s w_b &= \sum_{a=1}^r (M_s)_{ab}\,w_a,\quad M_s \in M_r(\mathbb{Z}) && (1 \le s \le 2d_0), \\
c_0\,h(w_a, w_b) &= \sum_{t=1}^{2d_0} (H_t)_{ab}\,\omega_t,\quad H_t \in M_r(\mathbb{Q}) && (1 \le t \le 2d_0).
\end{aligned}
$$

<a id="def-48-4"></a>
> **定義 48.4（局所同型・格子の属と法$N$の合同レベル構造）**
> 参照データ$(L_0, \mathcal{U}, c_0, (\omega_s))$と表現行列$(G_0, M_{0, s}, H_{0, t})$および$(L, \mathcal{W})$の$(G, M_s, H_t)$を上記の通り定める。
>
> 1. **素数$p$における局所同型**
>    $L$が素数$p \in \mathcal{P}$において$L_0$と**局所同型**（locally isometric at $p$、$L \cong_p L_0$）であるとは、ある$P_p \in \mathrm{GL}_r(\mathbb{Z}_p)$が存在して$M_r(\mathbb{Q}_p)$内で
>
>    $$
>    \begin{aligned}
>    {}^t P_p\, G_0\, P_p &= G, \\
>    M_{0, s}\, P_p &= P_p\, M_s \qquad (1 \le s \le 2d_0)
>    \end{aligned}
>    $$
>
>    を満たすことをいう。
>
> 2. **格子の属**
>    すべての素数$p \in \mathcal{P}$において$L \cong_p L_0$を満たす$V$内の$\mathcal{O}_E$-格子$L$全体の集合を$L_0$の**属**（genus）といい、$\operatorname{Gen}(L_0)$と記す。
>
> 3. **法$N$の合同レベル構造**
>    $N \in \mathbb{N}$と$L \in \operatorname{Gen}(L_0)$をとる（次節<!--ref:hermitian-lattices#thm-48-2|定理 {n}.2-->[定理 48.2](#thm-48-2)<!--/ref--> (2)により$G, H_t \in M_r(\mathbb{Z})$となる）。$\mathbb{Z}$-加群同型$\eta\colon L/NL \xrightarrow{\sim} L_0/NL_0$であって、基底$\mathcal{W}, \mathcal{U}$に関する表現行列$\overline{P} \in \mathrm{GL}_r(\mathbb{Z}/N\mathbb{Z})$（$\eta(w_b + NL) = \sum_{a=1}^r \overline{P}_{ab} u_a + NL_0$）が$\mathbb{Z}/N\mathbb{Z}$上で
>
>    $$
>    \begin{aligned}
>    {}^t\overline{P}\, G_0\, \overline{P} &\equiv G \pmod N, \\
>    {}^t\overline{P}\, H_{0, t}\, \overline{P} &\equiv H_t \pmod N \qquad (1 \le t \le 2d_0), \\
>    M_{0, s}\, \overline{P} &\equiv \overline{P}\, M_s \pmod N \qquad (1 \le s \le 2d_0)
>    \end{aligned}
>    $$
>
>    を満たすものを、$L$上の**法$N$の合同レベル構造**（congruence level-$N$ structure）という。$2$つの組$(L_1, \eta_1), (L_2, \eta_2)$は、ある$g \in \mathrm{U}(V, h)$が$g(L_1) = L_2$かつ誘導写像$\overline{g}\colon L_1/NL_1 \xrightarrow{\sim} L_2/NL_2$について$\eta_2 \circ \overline{g} = \eta_1$を満たすとき**等長同型**といい、$(L, \eta)$の**安定化群**（stabilizer）を
>
>    $$
>    \begin{aligned}
>    \operatorname{Aut}(L, \eta)
>    &:= \bigl\{g \in \operatorname{Aut}(L) : \eta \circ \overline{g} = \eta\bigr\} \\
>    &= \bigl\{g \in \operatorname{Aut}(L) : g(x) - x \in NL\ (\forall x \in L)\bigr\}
>    \end{aligned}
>    $$
>
>    と定める。

合同レベル構造の定義も$\mathbb{Z}$-基底$\mathcal{U}, \mathcal{W}$や整基底$(\omega_s)$の取り替えには依存しない（基底変換$Q_0, Q \in \mathrm{GL}_r(\mathbb{Z})$に対して$\overline{P}$を$\overline{Q}_0^{-1}\overline{P}\overline{Q}$へ移せばよく、整基底の$\mathrm{GL}_{2d_0}(\mathbb{Z})$変換も$H_t, M_s$の合同式の整数一次結合をとるだけである）。また$\eta$はあくまで剰余環$\mathbb{Z}/N\mathbb{Z}$上で上の合同式を満たす全同型として定めており、前半の$x^2 \equiv 9 \pmod{2^m}$の例と同じく、すべての$\eta$が$\mathbb{Z}_p$上の局所同型へ持ち上がるとは仮定していない。

---

<a id="sec-48-3"></a>
## §48.3 同じ属にある二つの格子

::: prereq
### 素因数分解の一意性と中国剰余定理 | <!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->
素因数分解の一意性と、互いに素な法に対する中国剰余定理$\mathbb{Z}/N\mathbb{Z} \cong \prod_{p \mid N} \mathbb{Z}/p^{\nu_p(N)}\mathbb{Z}$。

### トレース対の判別式と格子テータ級数 | <!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->・<!--ref:lattice-poisson-theta#def-45-4|第{n}章 定義 {n}.4-->[第45章 定義 45.4](./ch45-lattice-poisson-and-theta-series.md#def-45-4)<!--/ref-->
体判別式$d_E \ne 0$、および二次形式$Q(x) = \frac{1}{2}B(x, x)$による格子テータ級数$\theta_L(\tau) = \sum_{x \in L} e(\tau Q(x))$。

### トレース形式の正定値性と$p$進局所同型・属 | <!--ref:hermitian-lattices#thm-48-1|§{n}.1 定理 {n}.1-->[§48.1 定理 48.1](#thm-48-1)<!--/ref-->・<!--ref:hermitian-lattices#lem-48-1|§{n}.2 補題 {n}.1-->[§48.2 補題 48.1](#lem-48-1)<!--/ref-->・<!--ref:hermitian-lattices#def-48-4|定義 {n}.4-->[定義 48.4](#def-48-4)<!--/ref-->
$\det G_B > 0$、有限分岐逆極限補題、$\mathbb{Q} \cap \mathbb{Z}_p = \mathbb{Z}_{(p)}$、および局所同型・属・レベル構造の定義。
:::

### 素数冪合同による特徴づけと$h$座標の一致

<!--ref:hermitian-lattices#def-48-4|§{n}.2 定義 {n}.4-->[§48.2 定義 48.4](#def-48-4)<!--/ref-->では、$L_0$で固定した定数$c_0$をそのまま使って$L \in \operatorname{Gen}(L_0)$を定義し、さらに局所同型ではトレース行列$G$と$\mathcal{O}_E$-乗法$M_s$の整合性だけを課した。にもかかわらず、$L_0$と同じ$c_0$で$L$の形式も整値になり、エルミート形式$h$そのものの座標行列$H_t$の局所一致や行列式の一致まで自動的に従うことを次に証明する。

<a id="thm-48-2"></a>
> **定理 48.2（局所同型の素数冪合同特徴づけ・$h$座標の一致と属の不変量）**
> 参照データ$(L_0, \mathcal{U}, c_0, (\omega_s))$と$V$内の$\mathcal{O}_E$-格子$L$（$\mathbb{Z}$-基底$\mathcal{W}$、表現行列$G, M_s, H_t$）に対して次が成り立つ。
>
> 1. **不変性・素数冪合同特徴づけと$h$座標の自動一致**
>    条件$L \cong_p L_0$は基底$\mathcal{U}, \mathcal{W}$、整基底$(\omega_s)$、および許容整数$c_0$の選び方に依存しない。また$L \cong_p L_0$は次の条件と同値である：「$G \in M_r(\mathbb{Z}_{(p)})$であり、かつ任意の$m \in \mathbb{N}$に対して$p \nmid \det P_m$を満たす整数行列$P_m \in M_r(\mathbb{Z})$が存在して、${}^t P_m\,G_0\,P_m \equiv G \pmod{p^m}$および$M_{0, s}\,P_m \equiv P_m\,M_s \pmod{p^m}$（$1 \le s \le 2d_0$）を満たす」。さらに定義 48.4 (1)の$P_p \in \mathrm{GL}_r(\mathbb{Z}_p)$は、全$1 \le t \le 2d_0$で自動的に
>
>    $$
>    {}^t P_p\, H_{0, t}\, P_p = H_t \in M_r(\mathbb{Z}_p)
>    $$
>
>    を満たす。
>
> 2. **共通定数$c_0$の整性・行列式の一致とレベル構造の存在**
>    $L \in \operatorname{Gen}(L_0)$ならば、$L_0$で固定した$c_0$のまま$c_0 h(L, L) \subseteq \mathcal{O}_E$かつ$c_0 B(L, L) \subseteq \mathbb{Z}$（すなわち$H_t, G \in M_r(\mathbb{Z})$）が成り立ち、さらに
>
>    $$
>    \det G = \det G_0 \in \mathbb{N}
>    $$
>
>    が成立する。また大域的に$L \cong L_0$ならば$L \in \operatorname{Gen}(L_0)$であり、任意の$L \in \operatorname{Gen}(L_0)$と任意の$N \in \mathbb{N}$に対して法$N$の合同レベル構造$\eta$が少なくとも$1$つ存在する。

**証明.** **(1)**
基底を$\mathcal{U}' = \mathcal{U}Q_0$、$\mathcal{W}' = \mathcal{W}Q$（$Q_0, Q \in \mathrm{GL}_r(\mathbb{Z})$）へ取り替えると$G_0' = {}^t Q_0 G_0 Q_0$、$M_{0, s}' = Q_0^{-1} M_{0, s} Q_0$などとなるため、$P_p$を$Q_0^{-1} P_p Q \in \mathrm{GL}_r(\mathbb{Z}_p)$に置き換えればよい。整基底$(\omega_s')$への変更も$\mathrm{GL}_{2d_0}(\mathbb{Z})$の線形変換ゆえ$M_s$の可換性を保ち、$c_0$を別の許容整数$c_0'$へ変えても両辺を$c_0'/c_0 \in \mathbb{Q}^\times \subset \mathbb{Q}_p^\times$倍するだけで同値である。

素数冪合同との同値性について、$L \cong_p L_0$なら$G = {}^t P_p G_0 P_p \in M_r(\mathbb{Q}) \cap M_r(\mathbb{Z}_p) = M_r(\mathbb{Z}_{(p)})$（<!--ref:hermitian-lattices#lem-48-1|§{n}.2 補題 {n}.1-->[§48.2 補題 48.1](#lem-48-1)<!--/ref--> (1)）であり、$\pi_m(P_p)$の整数代表$P_m \in M_r(\mathbb{Z})$が$\det P_p \in \mathbb{Z}_p^\times$より$p \nmid \det P_m$と所望の合同式を満たす。逆に各$m \in \mathbb{N}$に整数行列$P_m$が存在するとき、$\pi_{m, 1}(\det \overline{P}) \ne 0$かつ$\mathbb{Z}/p^m\mathbb{Z}$上で${}^t\overline{P} G_0 \overline{P} \equiv G$と$M_{0, s} \overline{P} \equiv \overline{P} M_s$（$1 \le s \le 2d_0$）を満たす$\overline{P} \in M_r(\mathbb{Z}/p^m\mathbb{Z})$の集合を$I_m$とおく（$G \in M_r(\mathbb{Z}_{(p)})$ゆえ法$p^m$へ落とせる）。$I_m$は非空有限集合（要素数$\le p^{mr^2}$）であり、成分ごとの剰余射影で整合的系をなすため、補題 48.1 (2)より整合列$(\overline{P}_m)_{m=1}^\infty$が得られ、それが定める$P_p \in M_r(\mathbb{Z}_p)$は$\pi_1(\det P_p) = \det \overline{P}_1 \ne 0$より補題 48.1 (1)から$\mathrm{GL}_r(\mathbb{Z}_p)$に属し、全$m$で法$p^m$一致ゆえ$M_r(\mathbb{Q}_p)$内で$L \cong_p L_0$の等式を満たす。

続いて$h$座標の自動一致を示す。$h$の第2変数$E$-線形性から

$$
\begin{aligned}
(G M_s)_{ab}
&= \sum_{k=1}^r c_0\,B(w_a, w_k)(M_s)_{kb} \\
&= c_0\,B(w_a, \omega_s w_b) \\
&= \operatorname{Tr}_{E/\mathbb{Q}}\bigl(\omega_s \cdot c_0 h(w_a, w_b)\bigr) \\
&= \sum_{t=1}^{2d_0} \operatorname{Tr}_{E/\mathbb{Q}}(\omega_s \omega_t)\,(H_t)_{ab}
\end{aligned}
$$

が成り立つため、$1 \le s \le 2d_0$について

$$
G M_s = \sum_{t=1}^{2d_0} \operatorname{Tr}_{E/\mathbb{Q}}(\omega_s \omega_t)\,H_t
$$

である（$G_0, M_{0, s}, H_{0, t}$でも同様）。一方、$M_r(\mathbb{Q}_p)$内で${}^t P_p G_0 P_p = G$と$M_{0, s} P_p = P_p M_s$を合わせると

$$
{}^t P_p\, G_0 M_{0, s}\, P_p
= \bigl({}^t P_p G_0 P_p\bigr) M_s
= G M_s
$$

を得るため、両辺を展開して差し引けば

$$
\sum_{t=1}^{2d_0} \operatorname{Tr}_{E/\mathbb{Q}}(\omega_s \omega_t)\,\bigl({}^t P_p H_{0, t} P_p - H_t\bigr) = O \qquad (1 \le s \le 2d_0)
$$

となる。トレース行列$T := \bigl(\operatorname{Tr}_{E/\mathbb{Q}}(\omega_s \omega_t)\bigr) \in M_{2d_0}(\mathbb{Z})$は、素数$p$が体判別式$d_E = \det T$を割ると法$p$で可逆とは限らないが、<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (2), (3)より$d_E \ne 0$であるため、標数$0$の体$\mathbb{Q}_p$上では可逆（$T \in \mathrm{GL}_{2d_0}(\mathbb{Q}_p)$）である。ゆえに全$1 \le t \le 2d_0$で${}^t P_p H_{0, t} P_p = H_t$が従い、$H_{0, t} \in M_r(\mathbb{Z})$と$P_p \in M_r(\mathbb{Z}_p)$より左辺は$M_r(\mathbb{Z}_p)$に属する。

**(2)**
$L \in \operatorname{Gen}(L_0)$なら(1)より全素数$p$で$H_t, G \in M_r(\mathbb{Q}) \cap M_r(\mathbb{Z}_p) = M_r(\mathbb{Z}_{(p)})$となるため、補題 48.1 (1)の$\bigcap_p \mathbb{Z}_{(p)} = \mathbb{Z}$から$H_t, G \in M_r(\mathbb{Z})$（$c_0 h(L, L) \subseteq \mathcal{O}_E$かつ$c_0 B(L, L) \subseteq \mathbb{Z}$）を得る。また各素数$p$で$\det G = (\det P_p)^2 \det G_0$（$\det P_p \in \mathbb{Z}_p^\times$ゆえ$\nu_p(\det P_p) = 0$）から$\nu_p(\det G) = \nu_p(\det G_0)$であり、<!--ref:hermitian-lattices#thm-48-1|§{n}.1 定理 {n}.1-->[§48.1 定理 48.1](#thm-48-1)<!--/ref--> (1)より両行列式とも正の整数ゆえ<!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->（素因数分解の一意性）から$\det G = \det G_0 \in \mathbb{N}$を得る。

大域的に$g(L_0) = L$（$g \in \mathrm{U}(V, h)$）ならば、基底$(g(u_a))$と$\mathcal{W}$の変換行列$P \in \mathrm{GL}_r(\mathbb{Z}) \subseteq \mathrm{GL}_r(\mathbb{Z}_p)$が全素数$p$で定義 48.4 (1)を満たし$L \in \operatorname{Gen}(L_0)$となる。最後に$N = \prod_{j=1}^k p_j^{m_j}$に対し各$\pi_{m_j}(P_{p_j})$と(1)の$H_t$一致を<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->（中国剰余定理）で貼り合わせれば$\overline{P} \in \mathrm{GL}_r(\mathbb{Z}/N\mathbb{Z})$を得る（$N = 1$では零加群上の唯一の同型が存在する）。$\blacksquare$

---

### 共通例：局所同型だが大域非同型となるガウス格子

ここで冒頭の$E = \mathbb{Q}(i),\ V = E^2$、標準基底$(e_1, e_2)$上の形式$h(\mathbf{x}, \mathbf{y}) := \mathbf{x}^* H_1 \mathbf{y}$（$H_1 = \operatorname{diag}(1, 5)$）、参照格子$L_1 := \mathbb{Z}[i]e_1 \oplus \mathbb{Z}[i]e_2$（$c_0 = 1$、整基底$(\omega_1, \omega_2) = (1, i)$）に戻り、同じ属に属する別の格子$L_2$を構成しよう。次の$2$つの行列$C, C' \in M_2(E)$を定める。

$$
\begin{aligned}
C &:= \frac{1}{3}\begin{pmatrix} 3 + 2i & -1 + i \\ 1 & 2 - i \end{pmatrix}, \\
C' &:= \frac{1}{7}\begin{pmatrix} 7 + 2i & -4 + i \\ 3 & 5 - i \end{pmatrix}.
\end{aligned}
$$

行列式はそれぞれ

$$
\begin{aligned}
\det C &= \frac{1}{9}\bigl((3 + 2i)(2 - i) - (-1 + i)\bigr) = \frac{9}{9} = 1, \\
\det C' &= \frac{1}{49}\bigl((7 + 2i)(5 - i) - 3(-4 + i)\bigr) = \frac{49}{49} = 1
\end{aligned}
$$

である。また$C = (\mathbf{c}_1, \mathbf{c}_2)$の列ノルムと交差項を$H_1 = \operatorname{diag}(1, 5)$で測ると

$$
\begin{aligned}
\mathbf{c}_1^* H_1 \mathbf{c}_1 &= \frac{(9 + 4) + 5 \cdot 1}{9} = 2, \\
\mathbf{c}_2^* H_1 \mathbf{c}_2 &= \frac{(1 + 1) + 5(4 + 1)}{9} = 3, \\
\mathbf{c}_1^* H_1 \mathbf{c}_2 &= \frac{(3 - 2i)(-1 + i) + 5(2 - i)}{9} = \frac{(-1 + 5i) + (10 - 5i)}{9} = 1
\end{aligned}
$$

となり、同様に$C' = (\mathbf{c}_1', \mathbf{c}_2')$でも

$$
\begin{aligned}
(\mathbf{c}_1')^* H_1 \mathbf{c}_1' &= \frac{(49 + 4) + 5 \cdot 9}{49} = 2, \\
(\mathbf{c}_2')^* H_1 \mathbf{c}_2' &= \frac{(16 + 1) + 5(25 + 1)}{49} = 3, \\
(\mathbf{c}_1')^* H_1 \mathbf{c}_2' &= \frac{(7 - 2i)(-4 + i) + 15(5 - i)}{49} = \frac{(-26 + 15i) + (75 - 15i)}{49} = 1
\end{aligned}
$$

となるため、エルミート対称性より双方とも$H_2 := \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$へ移る：

$$
C^* H_1 C = (C')^* H_1 C' = H_2.
$$

そこで$(f_1, f_2) := (e_1, e_2)C$とおき、第$2$の格子を$L_2 := C L_1 = \mathbb{Z}[i]f_1 \oplus \mathbb{Z}[i]f_2 \subset V$と定める。ここで$H_1, H_2$はそれぞれ$2$本ずつの$\mathbb{Z}[i]$-基底$(e_1, e_2)$および$(f_1, f_2)$に関する$h$の$2 \times 2$グラム行列であることに注意しよう。一方、定義 48.4で扱う$4 \times 4$行列は、実部・虚部交互の$4$本の$\mathbb{Z}$-基底$\mathcal{U} := (e_1, i e_1, e_2, i e_2)$および$\mathcal{W} := (f_1, i f_1, f_2, i f_2)$に関するものである。

$X = (a_{jk} + i b_{jk})_{1 \le j, k \le 2} \in M_2(\mathbb{Q}(i))$に対し、各成分を$2 \times 2$実ブロック$\begin{pmatrix} a_{jk} & -b_{jk} \\ b_{jk} & a_{jk} \end{pmatrix}$へ置き換えて作る$4 \times 4$行列を$P_X \in M_4(\mathbb{Q})$とおくと、対応$X \mapsto P_X$は積・$P_{I_2} = I_4$・$P_{X^*} = {}^t P_X$を保つ。$B = 2\operatorname{Re} h$を実部・虚部交互の基底で計算すれば、$L_1, L_2$のトレース・グラム行列は$G_1 = 2 P_{H_1},\ G_2 = 2 P_{H_2}$となり、また$\omega_1 = 1,\ \omega_2 = i$の乗法行列はそれぞれ単位行列$M_{1, 1} = M_{2, 1} = I_4$および$M_{1, 2} = M_{2, 2} = P_{i I_2}$となる。$(i I_2)X = X(i I_2)$より$M_{1, s}$は任意の$P_X$と可換であるから、$X = C, C'$に対して

$$
\begin{aligned}
{}^t P_X\,G_1\,P_X &= 2 P_{X^* H_1 X} = 2 P_{H_2} = G_2, \\
M_{1, s}\,P_X &= P_X\,M_{2, s} \qquad (s = 1, 2)
\end{aligned}
$$

が成り立つ。さらに$\det C = 1$より$C^{-1} = \frac{1}{3}\begin{pmatrix} 2 - i & 1 - i \\ -1 & 3 + 2i \end{pmatrix}$も分母$3$しか持たないため、$p \ne 3$では$P_C, P_{C^{-1}} \in M_4(\mathbb{Z}_{(p)}) \subseteq M_4(\mathbb{Z}_p)$かつ$P_C P_{C^{-1}} = I_4$より$P_C \in \mathrm{GL}_4(\mathbb{Z}_p)$である。同様に$\det C' = 1$より$(C')^{-1} = \frac{1}{7}\begin{pmatrix} 5 - i & 4 - i \\ -3 & 7 + 2i \end{pmatrix}$も分母$7$しか持たないため、$p = 3$では$P_{C'} \in \mathrm{GL}_4(\mathbb{Z}_3)$となる。よって全素数$p$で$L_2 \cong_p L_1$、すなわち$L_2 \in \operatorname{Gen}(L_1)$である。

ここで$L_2$を生成する$E^2$内の行列として使ったのは$C$（$L_2 \subseteq \frac{1}{3}\mathbb{Z}[i]^2$）であり、分母$7$を持つ$C'$の列は$L_2$に入らない。$C'$は$p = 3$における局所的な座標変換行列であり、$L_2$の大域基底ではない<!--mn:mn-48-2-->のである。

::: margin mn-48-2 | 局所座標変換と大域基底の区別 | 局所的な座標変換行列であり、$L_2$の大域基底ではない
$2 \times 2$のエルミート行列$H_1, H_2$はそれぞれ$(e_1, e_2)$と$(f_1, f_2) = (e_1, e_2)C$の上でのグラム行列です。$4 \times 4$行列$P_{C'} \in \mathrm{GL}_4(\mathbb{Z}_3)$は$L_2$の新しい生成元を与えるのではなく、固定した$\mathbb{Z}$-基底$\mathcal{U}, \mathcal{W}$の表現データ$(G_1, M_{1,s})$と$(G_2, M_{2,s})$を$p = 3$で結ぶ座標変換です。
:::

一方、冒頭の平方完成より$L_1$は$h(x, x) = 1$のベクトルを$(\pm e_1, \pm i e_1)$の$4$本持つのに対し、$L_2$には$h(y, y) = 1$の元が存在しないため$L_1 \not\cong L_2$である。$Q(x) = \frac{1}{2}B(x, x) = h(x, x)$によるテータ級数（<!--ref:lattice-poisson-theta#def-45-4|第{n}章 定義 {n}.4-->[第45章 定義 45.4](./ch45-lattice-poisson-and-theta-series.md#def-45-4)<!--/ref-->、$u = e(\tau)$）を最初の数項まで比べると、

$$
\begin{aligned}
\theta_{L_1}(\tau) &= 1 + 4u + 4u^2 + \cdots, \\
\theta_{L_2}(\tau) &= 1 + 4u^2 + 8u^3 + \cdots
\end{aligned}
$$

となる。$L_2$の$u^2$は$y_2 = 0,\ \lvert y_1\rvert^2 = 1$の$4$本からなり、$u^3$の係数が$8$である理由は、$h_2(\mathbf{y}, \mathbf{y}) = \frac{1}{2}\lvert 2y_1 + y_2\rvert^2 + \frac{5}{2}\lvert y_2\rvert^2 = 3$で$\lvert y_2\rvert^2 = 1$より$y_2$が$4$つの単元$\{\pm 1, \pm i\}$を動き、各$y_2$に対して$2y_1 + y_2$は法$2\mathbb{Z}[i]$で$y_2$と同じ剰余類にある単元$\pm y_2$の$2$通り（$y_1 = 0, -y_2$）に限られるためである。同じ属に異なる類が並ぶ現象は1801年のガウスの二元二次形式の表にも見られる（章末余白コラム参照）。なお<!--ex:hermitian-lattices#exr-48-4|問題 {n}.4-->[問題 48.4](../exercises/ex48.md#exr-48-4)<!--/ex-->では$\operatorname{Gen}(L_1)$がこの$2$類に尽きることと自己同型群の位数を求め、この例を<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->へ引き継ぐ。

---

<a id="sec-48-4"></a>
## §48.4 類数の有限性

::: prereq
### 滑らかな階段関数 | <!--ref:mellin#lem-20-1|第{n}章 補題 {n}.1-->[第20章 補題 20.1](./ch20-mellin-transform-and-smoothing.md#lem-20-1)<!--/ref-->
コンパクト台を持つ滑らかな階段関数$S_0 \in C^\infty(\mathbb{R})$の構成。

### トレース行列の可逆性と整数行列の基本変形 | <!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->・<!--ref:number-fields#thm-42-2|定理 {n}.2-->[定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->
トレース対の非退化性・$d_E \ne 0$、および$\mathrm{GL}_r(\mathbb{Z})$の行基本変形（互除法による基底延長）。

### 球内格子点の有限性とシュワルツ関数の線形変数変換 | <!--ref:lattice-poisson-theta#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-lattice-poisson-and-theta-series.md#prop-45-1)<!--/ref-->・<!--ref:lattice-poisson-theta#def-45-3|定義 {n}.3-->[定義 45.3](./ch45-lattice-poisson-and-theta-series.md#def-45-3)<!--/ref-->・<!--ref:lattice-poisson-theta#lem-45-1|補題 {n}.1-->[補題 45.1](./ch45-lattice-poisson-and-theta-series.md#lem-45-1)<!--/ref-->
球内格子点の有限性、多変数シュワルツ空間$\mathcal{S}(\mathbb{R}^r)$、および$\mathcal{S}(\mathbb{R}^r)$の線形変数変換公式。

### 格子の$\mathbb{Z}$-自由性と属の共通整性・行列式不変性 | <!--ref:hermitian-lattices#thm-48-1|§{n}.1 定理 {n}.1-->[§48.1 定理 48.1](#thm-48-1)<!--/ref-->・<!--ref:hermitian-lattices#def-48-4|§{n}.2 定義 {n}.4-->[§48.2 定義 48.4](#def-48-4)<!--/ref-->・<!--ref:hermitian-lattices#thm-48-2|§{n}.3 定理 {n}.2-->[§48.3 定理 48.2](#thm-48-2)<!--/ref-->
$L \in \operatorname{Gen}(L_0)$に対する共通定数$c_0$での$G \in M_r(\mathbb{Z})$、$\det G = \det G_0$、および合同関係からの$H_t$一致。
:::

### 正定値整対称行列の簡約による類数有限性

同じ属$\operatorname{Gen}(L_0)$に複数の類が現れ得ることが分かったいま、次の目標は固定した属および固定した合同レベル$N$の同型類が**有限個**しか存在しないことを証明することである。一般の$\mathcal{O}_E$-格子は$\mathcal{O}_E$-自由とは限らないが、<!--ref:hermitian-lattices#thm-48-1|§{n}.1 定理 {n}.1-->[§48.1 定理 48.1](#thm-48-1)<!--/ref--> (2)と<!--ref:hermitian-lattices#thm-48-2|§{n}.3 定理 {n}.2-->[§48.3 定理 48.2](#thm-48-2)<!--/ref--> (2)により$\mathbb{Z}$上へ降りると、どの$L \in \operatorname{Gen}(L_0)$も固定された階数$r$と行列式$D_0 := \det G_0 \in \mathbb{N}$を持つ正定値整対称行列$G \in M_r(\mathbb{Z})$を与える。まずこの整対称行列の$\mathrm{GL}_r(\mathbb{Z})$-合同類を有限個に絞り、次にその上に乗る$\mathcal{O}_E$-作用の有限性と$h$の復元を示す。

<a id="lem-48-2"></a>
> **補題 48.2（固定階数・固定行列式の正定値整対称行列の有限性）**
> 任意の$r, D_0 \in \mathbb{N}$に対し、行列式$\det S = D_0$を満たす$r \times r$正定値対称整数行列$S \in M_r(\mathbb{Z})$の$\mathrm{GL}_r(\mathbb{Z})$-合同類$\{{}^t U S U : U \in \mathrm{GL}_r(\mathbb{Z})\}$は有限個しか存在しない。

**証明.** まず$B_S(\mathbf{x}, \mathbf{y}) := {}^t\mathbf{x} S \mathbf{y}$の最小非零値$a := \min_{\mathbf{x} \in \mathbb{Z}^r \setminus \{\mathbf{0}\}} B_S(\mathbf{x}, \mathbf{x})$が$1 \le a \le 4r D_0^{1/r}$を満たすことを示す。$\mathbb{R}^r$の標準基底$(\mathbf{e}_j)$に内積$B_S$のグラム＝シュミット直交正規化を施した正規直交基底$(\mathbf{f}_i)$を用い、$\mathbf{e}_j = \sum_{i=1}^r a_{ij}\mathbf{f}_i$の係数行列$A = (a_{ij}) \in \mathrm{GL}_r(\mathbb{R})$をとると$S = {}^t A A$かつ$\lvert\det A\rvert = \sqrt{D_0}$である。

$R := D_0^{1/(2r)} > 0$とおき、<!--ref:mellin#lem-20-1|第{n}章 補題 {n}.1-->[第20章 補題 20.1](./ch20-mellin-transform-and-smoothing.md#lem-20-1)<!--/ref--> (3)の滑らかな階段関数$S_0 \in C^\infty(\mathbb{R})$（$t \le 0$で$0$、$t \ge 1$で$1$、全域で$0 \le S_0 \le 1$）から

$$
w(x) := S_0\!\left(4\left(1 + \frac{x}{R}\right)\right) S_0\!\left(4\left(1 - \frac{x}{R}\right)\right)
$$

と定めると、$w \in C^\infty(\mathbb{R})$は$0 \le w \le 1$、$\lvert x\rvert \ge R$で$w(x) = 0$、$\lvert x\rvert \le \frac{3}{4}R$で$w(x) = 1$を満たす。よって$\Phi(\mathbf{z}) := \prod_{i=1}^r w(z_i)$は台が$[-R, R]^r$に入るため$\Phi \in \mathcal{S}(\mathbb{R}^r)$（<!--ref:lattice-poisson-theta#def-45-3|第{n}章 定義 {n}.3-->[第45章 定義 45.3](./ch45-lattice-poisson-and-theta-series.md#def-45-3)<!--/ref-->）である。

有界集合$A^{-1}([-R, R]^r)$を覆う$[-M_0, M_0]^r$（$M_0 \in \mathbb{N}$）と$F_0 := \{-M_0 - 1, \dots, M_0\}^r$をとれば、$\mathbf{t} \in [0, 1]^r$上で$N(\mathbf{t}) := \sum_{\mathbf{m} \in \mathbb{Z}^r} \Phi(A(\mathbf{t} + \mathbf{m}))$は$F_0$上の有限和となり、<!--ref:lattice-poisson-theta#lem-45-1|第{n}章 補題 {n}.1-->[第45章 補題 45.1](./ch45-lattice-poisson-and-theta-series.md#lem-45-1)<!--/ref--> (2)より

$$
\begin{aligned}
\int_{[0, 1]^r} N(\mathbf{t})\,d\mathbf{t}
&= \sum_{\mathbf{m} \in F_0} \int_{[0, 1]^r + \mathbf{m}} \Phi(A\mathbf{u})\,d\mathbf{u} \\
&= \int_{\mathbb{R}^r} \Phi(A\mathbf{u})\,d\mathbf{u} \\
&= \frac{1}{\lvert\det A\rvert} \int_{\mathbb{R}^r} \Phi(\mathbf{z})\,d\mathbf{z} \\
&\ge \frac{(3R/2)^r}{\sqrt{D_0}}
= \left(\frac{3}{2}\right)^r > 1
\end{aligned}
$$

を得る。ゆえにある$\mathbf{t}_0 \in [0, 1]^r$で$N(\mathbf{t}_0) > 1$となる。和の各項は高々$1$ゆえ、相異なる$\mathbf{m} \ne \mathbf{m}' \in \mathbb{Z}^r$で$\Phi(A(\mathbf{t}_0 + \mathbf{m})), \Phi(A(\mathbf{t}_0 + \mathbf{m}')) > 0$となる$2$項が存在し、差$\mathbf{x}_0 := \mathbf{m} - \mathbf{m}' \in \mathbb{Z}^r \setminus \{\mathbf{0}\}$は$A\mathbf{x}_0 \in [-2R, 2R]^r$から$B_S(\mathbf{x}_0, \mathbf{x}_0) = \lVert A\mathbf{x}_0\rVert^2 \le r(2R)^2 = 4r D_0^{1/r}$を満たす。したがって最小値$a := B_S(\mathbf{v}, \mathbf{v}) \in \mathbb{N}$は$1 \le a \le \lfloor 4r D_0^{1/r}\rfloor$であり、$d := \gcd(v_1, \dots, v_r) \ge 2$なら$B_S(\mathbf{v}/d, \mathbf{v}/d) < a$となるため$\mathbf{v}$は原始的（$\gcd(v_1, \dots, v_r) = 1$）である。

<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (3)と同様の整数行基本変形で$W\mathbf{v} = {}^t(1, 0, \dots, 0)$なる$W \in \mathrm{GL}_r(\mathbb{Z})$を選び、$U_1 := W^{-1} \in \mathrm{GL}_r(\mathbb{Z})$とおくと

$$
S_1 := {}^t U_1 S U_1 = \begin{pmatrix} a & {}^t\mathbf{b} \\ \mathbf{b} & C \end{pmatrix} \qquad \bigl(\mathbf{b} \in \mathbb{Z}^{r-1},\ C \in M_{r-1}(\mathbb{Z})\bigr)
$$

となる（$r = 1$では$S_1 = (D_0)$の$1$通り）。

$r \ge 2$とし、任意の正整数$D_1 \in \mathbb{N}$に対し階数$r - 1$・行列式$D_1$の正定値対称整数行列の$\mathrm{GL}_{r-1}(\mathbb{Z})$-合同類が有限個であると仮定する。$R_0 := \begin{pmatrix} 1 & -\frac{1}{a}{}^t\mathbf{b} \\ \mathbf{0} & I_{r-1} \end{pmatrix} \in \mathrm{GL}_r(\mathbb{Q})$（$\det R_0 = 1$）を掛けると

$$
{}^t R_0\, S_1\, R_0 = \begin{pmatrix} a & \mathbf{0} \\ \mathbf{0} & C - \frac{1}{a}\mathbf{b}{}^t\mathbf{b} \end{pmatrix}
$$

となり、右下ブロックを$a$倍して射影格子のグラム行列を整数行列へ戻す<!--mn:mn-48-3-->と$S' := aC - \mathbf{b}{}^t\mathbf{b} \in M_{r-1}(\mathbb{Z})$を得る。

::: margin mn-48-3 | 直交射影の分母を払う理由 | 射影格子のグラム行列を整数行列へ戻す
$C - \frac{1}{a}\mathbf{b}{}^t\mathbf{b}$は第$1$基底ベクトルの直交補空間へ射影した階数$r - 1$格子のグラム行列ですが、分母$a$を含みます。$a$倍した$S' = aC - \mathbf{b}{}^t\mathbf{b}$を作ると再び整数行列になり、階数$r - 1$の帰納法の仮定がそのまま使えます。
:::

任意の$\mathbf{y} \in \mathbb{R}^{r-1} \setminus \{\mathbf{0}\}$に対し${}^t\mathbf{y} S' \mathbf{y} = a\,{}^t\mathbf{z} S_1 \mathbf{z} > 0$（$\mathbf{z} := R_0\,{}^t(0, {}^t\mathbf{y}) \ne \mathbf{0}$）ゆえ$S'$は正定値対称であり、$D_0 = \det({}^t R_0 S_1 R_0) = a \cdot a^{-(r-1)}\det S'$から$\det S' = a^{r-2}D_0 \in \mathbb{N}$である。

帰納法の仮定より階数$r - 1$・行列式$a^{r-2}D_0$の合同類の代表は有限集合$\mathcal{F}_{r-1}(a^{r-2}D_0)$にとれるため、ある$V' \in \mathrm{GL}_{r-1}(\mathbb{Z})$で$S'' := {}^t V' S' V' \in \mathcal{F}_{r-1}(a^{r-2}D_0)$となる。$\widetilde{V} := \begin{pmatrix} 1 & \mathbf{0} \\ \mathbf{0} & V' \end{pmatrix} \in \mathrm{GL}_r(\mathbb{Z})$で変換し、${}^t\widetilde{V} S_1 \widetilde{V} = \begin{pmatrix} a & {}^t\mathbf{b}_1 \\ \mathbf{b}_1 & C_1 \end{pmatrix}$（$\mathbf{b}_1 = {}^t V'\mathbf{b}$）と書くと$a C_1 - \mathbf{b}_1 {}^t\mathbf{b}_1 = S''$が成り立つ。最後に$\mathbf{b}_1 = a\mathbf{q} + \mathbf{b}_2$（$\mathbf{q} \in \mathbb{Z}^{r-1},\ \mathbf{b}_2 \in \{0, 1, \dots, a - 1\}^{r-1}$）として変換$U_2 := \begin{pmatrix} 1 & -{}^t\mathbf{q} \\ \mathbf{0} & I_{r-1} \end{pmatrix} \in \mathrm{GL}_r(\mathbb{Z})$を施すと、

$$
S_2 := {}^t U_2 \begin{pmatrix} a & {}^t\mathbf{b}_1 \\ \mathbf{b}_1 & C_1 \end{pmatrix} U_2
= \begin{pmatrix} a & {}^t\mathbf{b}_2 \\ \mathbf{b}_2 & C_2 \end{pmatrix}
$$

において$C_2 = C_1 - \mathbf{q}{}^t\mathbf{b}_1 - \mathbf{b}_1{}^t\mathbf{q} + a\mathbf{q}{}^t\mathbf{q}$となる。したがって$\mathbf{b}_2 = \mathbf{b}_1 - a\mathbf{q}$より

$$
\begin{aligned}
a C_2 - \mathbf{b}_2 {}^t\mathbf{b}_2
&= a(C_1 - \mathbf{q}{}^t\mathbf{b}_1 - \mathbf{b}_1{}^t\mathbf{q} + a\mathbf{q}{}^t\mathbf{q}) - (\mathbf{b}_1 - a\mathbf{q}){}^t(\mathbf{b}_1 - a\mathbf{q}) \\
&= a C_1 - \mathbf{b}_1 {}^t\mathbf{b}_1 = S''
\end{aligned}
$$

が保たれ、$C_2 = \frac{1}{a}(S'' + \mathbf{b}_2 {}^t\mathbf{b}_2)$は$(a, \mathbf{b}_2, S'')$から一意に定まる。$1 \le a \le \lfloor 4r D_0^{1/r}\rfloor$、$\mathbf{b}_2 \in \{0, \dots, a - 1\}^{r-1}$、$S'' \in \mathcal{F}_{r-1}(a^{r-2}D_0)$がいずれも有限通りゆえ、代表$S_2$は有限個に限られる。$\blacksquare$

---

### $\mathcal{O}_E$-作用の有界性と$h$の復元

補題 48.2により、属$\operatorname{Gen}(L_0)$の格子のトレース・グラム行列$G$は適切な$\mathbb{Z}$-基底で有限個の代表行列$S$に揃えられる。次に同じ$S$の上に乗る$\mathcal{O}_E$-作用$M_s$も有限通りしかなく、トレース形式$B$と$\mathcal{O}_E$-作用からエルミート形式$h$と$E$-線形性が復元されることを示そう。

<a id="prop-48-1"></a>
> **命題 48.1（$\mathcal{O}_E$-乗法行列の有界性・トレースからの$h$復元と同型の$E$-線形延長）**
> $(V, h)$をCM体$E/F$上の$n$次元総正定値エルミート空間、$(\omega_1, \dots, \omega_{2d_0})$を$\mathcal{O}_E$の整基底、$c_0 \in \mathbb{N}$を固定正整数とする。
>
> 1. **$\mathcal{O}_E$-乗法表現行列の成分上界と有限性**
>    正定値対称行列$S \in M_r(\mathbb{Z})$を固定する。$G = S$を満たす任意の$\mathcal{O}_E$-格子$L \subset V$と$\mathbb{Z}$-基底$\mathcal{W} = (w_1, \dots, w_r)$に対し、$K_\alpha := \max_{\iota\colon E \hookrightarrow \mathbb{C}} \lvert\iota(\alpha)\rvert$とおくと、全$1 \le s \le 2d_0$と$1 \le a, b \le r$で
>
>    $$
>    \bigl\lvert (M_s)_{ab}\bigr\rvert
>    \le K_{\omega_s}\sqrt{(S^{-1})_{aa}\,S_{bb}}
>    $$
>
>    が成り立つ。したがって組$(M_1, \dots, M_{2d_0}) \in M_r(\mathbb{Z})^{2d_0}$は有限通りに限られる。
>
> 2. **$B$と$\mathcal{O}_E$-作用からの$h$復元と$E$-線形延長**
>    $2$つの$\mathcal{O}_E$-格子$L_1, L_2 \subset V$の間の$\mathbb{Z}$-加群同型$\varphi\colon L_1 \xrightarrow{\sim} L_2$が、全$x, y \in L_1$と$1 \le s \le 2d_0$で$\varphi(\omega_s x) = \omega_s \varphi(x)$かつ$B(\varphi(x), \varphi(y)) = B(x, y)$を満たすならば、全$x, y \in L_1$で$h(\varphi(x), \varphi(y)) = h(x, y)$となり、$\varphi$は$g(L_1) = L_2$を満たすユニタリ変換$g \in \mathrm{U}(V, h)$へただ$1$通りに延長される。

**証明.** **(1)**
任意の$\alpha \in \mathcal{O}_E$と$x \in V$について$h(\alpha x, \alpha x) = \tau_E(\alpha)\alpha\,h(x, x)$であり、全複素埋め込み$\iota$で$\iota(\tau_E(\alpha)\alpha) = \lvert\iota(\alpha)\rvert^2 \le K_\alpha^2$かつ$\iota(h(x, x)) \ge 0$ゆえ、全$\iota$の和をとって

$$
B(\alpha x, \alpha x)
= \sum_{\iota\colon E \hookrightarrow \mathbb{C}} \lvert\iota(\alpha)\rvert^2 \iota\bigl(h(x, x)\bigr)
\le K_\alpha^2 B(x, x)
$$

を得る。$\mathbb{R}^r$上の内積$\langle\mathbf{u}, \mathbf{v}\rangle_S := {}^t\mathbf{u} S \mathbf{v}$に対して$0 \le \langle\mathbf{u} + t\mathbf{v}, \mathbf{u} + t\mathbf{v}\rangle_S$（$\mathbf{v} \ne \mathbf{0},\ t = -\langle\mathbf{u}, \mathbf{v}\rangle_S / \langle\mathbf{v}, \mathbf{v}\rangle_S$）からコーシー＝シュワルツの不等式$\lvert\langle\mathbf{u}, \mathbf{v}\rangle_S\rvert \le \sqrt{\langle\mathbf{u}, \mathbf{u}\rangle_S\,\langle\mathbf{v}, \mathbf{v}\rangle_S}$が成り立つ。$M_s$の第$b$列を$\mathbf{m}_b \in \mathbb{Z}^r$とおくと、$(M_s)_{ab} = {}^t\mathbf{e}_a \mathbf{m}_b = \langle S^{-1}\mathbf{e}_a, \mathbf{m}_b\rangle_S$であり、$\langle S^{-1}\mathbf{e}_a, S^{-1}\mathbf{e}_a\rangle_S = (S^{-1})_{aa}$および

$$
\langle\mathbf{m}_b, \mathbf{m}_b\rangle_S
= c_0\,B(\omega_s w_b, \omega_s w_b)
\le K_{\omega_s}^2 c_0\,B(w_b, w_b)
= K_{\omega_s}^2 S_{bb}
$$

から$\lvert (M_s)_{ab}\rvert \le K_{\omega_s}\sqrt{(S^{-1})_{aa}\,S_{bb}}$が導かれる。右辺は固定した$S$と$\omega_s$のみで決まる有限定数であり、成分は整数ゆえ候補は有限通りである。

**(2)**
<!--ref:hermitian-lattices#thm-48-1|§{n}.1 定理 {n}.1-->[§48.1 定理 48.1](#thm-48-1)<!--/ref--> (2)より$L_1$の$\mathbb{Z}$-基底$\mathcal{W}_1 = (w_1, \dots, w_r)$と像$\mathcal{W}_2 := (\varphi(w_1), \dots, \varphi(w_r))$はともに$V$の$\mathbb{Q}$-基底をなすため、$\varphi$は一意的な$\mathbb{Q}$-線形同型$g\colon V \xrightarrow{\sim} V$（$g(L_1) = L_2$）へ延長される。$(\omega_1, \dots, \omega_{2d_0})$は$E$の$\mathbb{Q}$-基底でもあり、基底上で$g(\omega_s w_a) = \varphi(\omega_s w_a) = \omega_s \varphi(w_a) = \omega_s g(w_a)$ゆえ、$\mathbb{Q}$-双線形性から$g$は$E$-線形である。

さらに$c_0 = 1$として$(L_1, \mathcal{W}_1)$と$(L_2, \mathcal{W}_2)$の上の表現行列$(G, M_s, H_t)$を比べると、仮定より$G$と全$M_s$が両者で一致する。したがって<!--ref:hermitian-lattices#thm-48-2|§{n}.3 定理 {n}.2-->[§48.3 定理 48.2](#thm-48-2)<!--/ref--> (1)の関係式$G M_s = \sum_{t=1}^{2d_0} \operatorname{Tr}_{E/\mathbb{Q}}(\omega_s\omega_t) H_t$とトレース行列の$\mathbb{Q}$上の可逆性（$d_E \ne 0$、<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (2), (3)）から全$H_t$も両者で一致する。よって基底上で$h(g(w_a), g(w_b)) = h(w_a, w_b)$が成立し、$\mathbb{Q}$-双線形性により全$v, w \in V$で$h(g(v), g(w)) = h(v, w)$、すなわち$g \in \mathrm{U}(V, h)$を得る。$\blacksquare$

---

### 類数有限性定理の完結と次章への見取り図

補題 48.2と命題 48.1を組み合わせ、自己同型群の有限性と、固定属および固定合同レベルの類数の有限性を証明しよう。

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
単独の$\mathcal{O}_E$-格子$L$に対し、定理 48.1 (2), (3)で$\mathbb{Z}$-基底$\mathcal{W}$と$c_L h(L, L) \subseteq \mathcal{O}_E$なる$c_L \in \mathbb{N}$をとって$S := \bigl(c_L B(w_a, w_b)\bigr) \in M_r(\mathbb{Z})$とおく。任意の$g \in \operatorname{Aut}(L)$の$\mathcal{W}$に関する表現行列$U_g \in \mathrm{GL}_r(\mathbb{Z})$は${}^t U_g S U_g = S$を満たすから、第$b$列$\mathbf{u}_b$は${}^t\mathbf{u}_b S \mathbf{u}_b = S_{bb}$を満たす。<!--ref:lattice-poisson-theta#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-lattice-poisson-and-theta-series.md#prop-45-1)<!--/ref-->の球内格子点の有限性（または命題 48.1 (1)と同じ$S$-内積のコーシー＝シュワルツ評価$\lvert (U_g)_{ab}\rvert \le \sqrt{(S^{-1})_{aa}\,S_{bb}}$）より$U_g$の候補は有限通りゆえ$\operatorname{Aut}(L)$は有限群であり、部分群$\operatorname{Aut}(L, \eta)$も有限群である。

**(2)**
$L_0 \in \operatorname{Gen}(L_0)$より類数は$1$以上である。$L_0$に対して固定した$\mathbb{Z}$-基底$\mathcal{U}$、定数$c_0 \in \mathbb{N}$、および$D_0 := \det G_0 \in \mathbb{N}$を用いる。<!--ref:hermitian-lattices#thm-48-2|§{n}.3 定理 {n}.2-->[§48.3 定理 48.2](#thm-48-2)<!--/ref--> (2)により、この単一の$c_0$のもとで属$\operatorname{Gen}(L_0)$の**すべての**格子$L$の表現行列$G$が$M_r(\mathbb{Z})$に属して$\det G = D_0$を満たす。補題 48.2より有限個の代表行列$\mathcal{F}_r(D_0) \subset M_r(\mathbb{Z})$が存在するため、任意の$L \in \operatorname{Gen}(L_0)$で$\mathbb{Z}$-基底$\mathcal{W}$を選び直せば$G = S \in \mathcal{F}_r(D_0)$とできる。さらに各$S \in \mathcal{F}_r(D_0)$ごとに、命題 48.1 (1)から組$(M_1, \dots, M_{2d_0})$の候補集合$\mathcal{M}(S)$も有限である。

もし$2$つの格子$L_1, L_2 \in \operatorname{Gen}(L_0)$が選んだ$\mathbb{Z}$-基底$\mathcal{W}_1 = (w_{1, a})$と$\mathcal{W}_2 = (w_{2, a})$で同じ$S \in \mathcal{F}_r(D_0)$と$(M_1, \dots, M_{2d_0}) \in \mathcal{M}(S)$を与えるなら、$\mathbb{Z}$-加群同型$\varphi\colon L_1 \xrightarrow{\sim} L_2$（$\varphi(w_{1, a}) := w_{2, a}$）は$\varphi(\omega_s x) = \omega_s \varphi(x)$と$B(\varphi(x), \varphi(y)) = B(x, y)$を保つため、命題 48.1 (2)より$g(L_1) = L_2$なる$g \in \mathrm{U}(V, h)$すなわち$L_1 \cong L_2$が存在する。ゆえに$\#(\operatorname{Gen}(L_0)/{\cong}) \le \sum_{S \in \mathcal{F}_r(D_0)} \#\mathcal{M}(S) < \infty$である。

**(3)**
定理 48.2 (2)より各$L \in \operatorname{Gen}(L_0)$上に法$N$の合同レベル構造が存在するため$X(L_0; N)$は非空である。(2)より$\operatorname{Gen}(L_0)/{\cong}$の代表格子$L_1, \dots, L_m$（各固定$\mathbb{Z}$-基底$\mathcal{W}_j$）をとれる。任意の組$(L, \eta)$に対して$g(L) = L_j$となる$j$と$g \in \mathrm{U}(V, h)$をとると、$g$が$h, B$と$\mathcal{O}_E$-作用を保つため$\eta' := \eta \circ \overline{g}^{-1}\colon L_j/NL_j \xrightarrow{\sim} L_0/NL_0$は$L_j$上の法$N$の合同レベル構造になり、$(L, \eta) \cong (L_j, \eta')$が成り立つ（$g$の選び方を$\operatorname{Aut}(L_j)$の元だけ変えても同じ類を与える）。各$L_j$上のレベル構造は基底$(\mathcal{W}_j, \mathcal{U})$に関する行列$\overline{P} \in \mathrm{GL}_r(\mathbb{Z}/N\mathbb{Z})$で決まり高々$N^{r^2}$個であるから、$\#X(L_0; N) \le m N^{r^2} < \infty$である。$\blacksquare$

以上により、一般には$\mathcal{O}_E$-自由でないCM体上の総正定値エルミート格子に対しても、全複素埋め込みでの正定値性のおかげで有理トレース形式による$\mathbb{Z}^r$上の整対称行列へ降りられ、整数行列の初等簡約と作用素成分の評価だけで自己同型群と固定属・合同レベルの類数の有限性が完結する。

::: tip ここを覚えておこう（後の章への伏線）：有限集合$X$上の代数的保型形式
本章の$X(L_0; N)$は法$N$の剰余環上の合同条件のみで定めたため、すべての$\eta$が局所的に$\mathbb{Z}_p$上へ持ち上がるとは仮定していない。次章<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->では、各素点で持ち上げられる開コンパクトなレベル$K$を固定して得られる同種の有限類集合$X$と各点$x \in X$の有限安定化群$\Gamma_x$の上で、代数的保型形式の空間$\bigoplus_{x \in X} W^{\Gamma_x}$と重み$\operatorname{vol}(K)/\#\Gamma_x$付きの内積を導入する。この有限な舞台が、第VIII部（<!--ch:seesaw-theta-chains..main-inequality-->[第52章](../outline.md#ch-seesaw-theta-chains)〜[第57章](../outline.md#ch-main-inequality)<!--/ch-->）や[`[Alp26]`](../references/bibliography.md#bib-alp26)で扱われる上段空間$X$へつながっていく。
:::

---

<a id="sec-48-5"></a>
## §48.5 演習問題

---

<a id="col-48-01"></a>
::: info 章末余白コラム：ガウスの属の表とジーゲルの重み付き平均
#### 1. 1801年の表にある同じ属の二つの形式

同じ属に大域非同型な類が共存する現象は、二元二次形式の理論で古くから知られていた。**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）の1801年の主著『整数論研究』（*Disquisitiones Arithmeticae*, [`[Gau1801]`](../references/bibliography.md#bib-gau1801)）第5部第231項には、$ax^2 + 2bxy + cy^2$を$(a, b, c)$と記し、ガウスの行列式$b^2 - ac = -161$に対して$\mathrm{SL}_2(\mathbb{Z})$による**固有同値**の類$(1, 0, 161)$、$(2, 1, 81)$、$(9, 1, 18)$、$(9, -1, 18)$が同じ属に並ぶ表が掲げられている（後の$2$つは$\operatorname{diag}(1, -1) \in \mathrm{GL}_2(\mathbb{Z})$で互いに移るため、$\mathrm{GL}_2(\mathbb{Z})$では$3$類となる）。

このうち最初の$2$つを行列$A_1 := \begin{pmatrix} 1 & 0 \\ 0 & 161 \end{pmatrix}$と$A_2 := \begin{pmatrix} 2 & 1 \\ 1 & 81 \end{pmatrix}$で書けば、$x^2 + 161y^2$は$(\pm 1, 0)$で$1$を表す一方、$2x^2 + 2xy + 81y^2 = 2\bigl(x + \frac{y}{2}\bigr)^2 + \frac{161}{2}y^2$は$1$を表さないため$\mathrm{GL}_2(\mathbb{Z})$でも同値でない。ところが、行列式$1$の有理行列

$$
\begin{aligned}
P &:= \frac{1}{9}\begin{pmatrix} 1 & -80 \\ 1 & 1 \end{pmatrix}, \\
P' &:= \frac{1}{11}\begin{pmatrix} 9 & -76 \\ 1 & 5 \end{pmatrix}
\end{aligned}
$$

を計算すると、ともに${}^t P A_1 P = A_2$および${}^t P' A_1 P' = A_2$が成り立つ。$P$は分母が$3^2$のみ、$P'$は分母が$11$のみであるため、$p \ne 3$では$P \in \mathrm{GL}_2(\mathbb{Z}_p)$が、$p = 3$では$P' \in \mathrm{GL}_2(\mathbb{Z}_3)$が$A_1$と$A_2$を結び、すべての素数冪を法として同じ形になる。

なお行列$P, P'$と$\mathbb{Z}_p$によるこの検算は本編<!--ref:hermitian-lattices#sec-48-3|§{n}.3-->[§48.3](#sec-48-3)<!--/ref-->の方法に合わせて補った現代的な確認であり、ガウス自身は$p$進整数環ではなく各二次形式が表す数の平方剰余などの指標によって類を属へ整理していた。

#### 2. ジーゲルの重み付き平均と何が分からないか

では、同じ属に属する有限個の類を並べたとき、それぞれの格子が持つベクトルの本数のばらつきはどのように扱われるのだろうか。**1935年**、ドイツの数学者**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）は論文[`[Sie1935]`](../references/bibliography.md#bib-sie1935)において、**正定値整二次形式**に関し、同じ属に属する類$L_1, \dots, L_m$を自己同型群の位数の逆数$1/\#\operatorname{Aut}(L_j)$で重み付けして表現数を平均すると、各素点での局所密度の積に一致することを証明した（同論文は二次形式の表現数に関する定理であり、エルミート格子での検算や次章<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->の内積に現れる体積因子$\operatorname{vol}(K)$とは区別される）。

本編<!--ref:hermitian-lattices#sec-48-3|§{n}.3-->[§48.3](#sec-48-3)<!--/ref-->のガウス格子$L_1, L_2$（<!--ex:hermitian-lattices#exr-48-4|問題 {n}.4-->[問題 48.4](../exercises/ex48.md#exr-48-4)<!--/ex-->で$\operatorname{Gen}(L_1)$はこの$2$類に尽き、$\#\operatorname{Aut}(L_1) = 16,\ \#\operatorname{Aut}(L_2) = 8$となる）において、$h(x, x) = 1$を表すベクトル数（$L_1$で$4$本、$L_2$で$0$本）の自己同型重み付き平均をとると、

$$
\frac{\dfrac{4}{16} + \dfrac{0}{8}}{\dfrac{1}{16} + \dfrac{1}{8}} = \frac{4}{3}
$$

となる。しかしこの平均値$\frac{4}{3}$だけからは、実際の$4$本が$L_1$に偏り$L_2$では$0$本になるという個々の類ごとの内訳までは分からない。そこで次章<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->では、類集合$X$上の関数全体に$1/\#\Gamma_x$を重みとする内積空間を組み、個々の類の差を保型形式として捉え直すことになる。
:::
