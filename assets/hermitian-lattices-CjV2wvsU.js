const $=`# 第<!--chnum:hermitian-lattices-->62<!--/chnum-->章 CM体上のエルミート格子と属——二つの双対格子と$p$進局所同型

<!--ch:lattice-poisson-theta..lattice-theta-poincare-->[第58章](./ch58-lattice-poisson-and-theta-series.md)〜[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->（第XI部）では、$\\mathbb{R}^8$の格子$E_8$から生まれるテータ級数$\\theta_{E_8}(\\tau)$が重さ$4$のモジュラー形式空間$M_4(\\mathrm{SL}_2(\\mathbb{Z}))$に属し、空間の次元$\\dim_{\\mathbb{C}} M_4(\\mathrm{SL}_2(\\mathbb{Z})) = 1$と定数項$1$から$\\theta_{E_8} = E_4$に確定して全殻の格子点数が決まること、さらに非尖点形式の$\\theta_{E_8}$自身ではなく尖点形式に対しては<!--ref:lattice-theta-poincare#thm-61-3|第{n}章 定理 {n}.3-->[第61章 定理 61.3](./ch61-lattice-theta-and-poincare-series.md#thm-61-3)<!--/ref-->でピーターソン内積による係数抽出ができる様子を見た。一方、<!--ref:prime-splitting-quadratic#sec-54-1|第{n}章 §{n}.1-->[第54章 §54.1](./ch54-prime-splitting-and-quadratic-laws.md#sec-54-1)<!--/ref-->のガウス整数環$\\mathbb{Z}[i]$を格子とみて各点$z = a + bi$（$a, b \\in \\mathbb{Z}$）の長さの二乗$\\overline{z}z = a^2 + b^2$を測ると、分解する素数$5$は$z = 2 + i$の値$2^2 + 1^2 = 5$として現れ、不活性な素数$3$はどの点の値にも現れない。このように格子の計数に素数の振る舞いを読める場合があるため、<!--ch:cm-fields-inert-primes..hecke-l-functions-->[第55章](./ch55-cm-fields-and-inert-primes.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->で学んだCM体とその複素共役を内積に組み込んだエルミート格子へと舞台を移したい。

そこで第XII部では、CM体上の格子において同じ行列式と各素数$p$での同型があれば同じ格子に限られるのか、それとも異なる格子が共存し得るのかを問う。ガウス数体$E := \\mathbb{Q}(i)$上の空間$V := E^2$で、次の二つのエルミート行列が定める形式を比べてみよう。

$$
\\begin{aligned}
H_1 &:= \\begin{pmatrix} 1 & 0 \\\\ 0 & 5 \\end{pmatrix}, \\\\
H_2 &:= \\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix}.
\\end{aligned}
$$

ともに行列式は$\\det H_1 = \\det H_2 = 5$で一致する。しかし$\\mathbb{Z}[i]^2$上で$h_1(\\mathbf{z}, \\mathbf{z}) := \\lvert z_1\\rvert^2 + 5\\lvert z_2\\rvert^2$は$(1, 0)$で値$1$をとるのに対し、平方完成すると

$$
h_2(\\mathbf{z}, \\mathbf{z})
= 2\\left\\lvert z_1 + \\frac{z_2}{2}\\right\\rvert^2 + \\frac{5}{2}\\lvert z_2\\rvert^2
$$

となるため、$z_2 = 0$なら偶数、$z_2 \\ne 0$なら$\\frac{5}{2}$以上となって値$1$を決して表さない。同じ行列式をもつことは、$\\mathbb{Z}[i]^2$上で同じ整数値を表すことも、$\\mathbb{Z}[i]$-基底変換で移り合うことも保証しないのである。

ところが任意の素数冪$p^m$を法とし整数環の作用も保つ合同変換で比べると、$H_1$と$H_2$はどの素数$p$でも移り合ってしまい、値$1$を表せるかという大域的な差を各素数の合同では検出できない。このようにすべての素数で局所的に見分けがつかない格子の族を**属**（genus）と呼び、同じ属の中に大域的に移り合わない**類**（class）や異なるテータ級数がいくつ共存し得るかが問われる。もし一つの属の中に無限個の類が湧き出してしまえば、<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->で有限集合上の関数として保型形式と内積を組むことはできない。本章ではCM体上のエルミート格子と二つの双対格子を導入し、各素数$p$での素数冪合同を束ねた$p$進整数環$\\mathbb{Z}_p$によって属と法$N$の合同条件を定めたうえで、同じ属の格子が共通の整性と行列式を保ちながら、$H_1$と$H_2$のように大域的には別々の類をなし得ることを示す。属に含まれる類と自己同型群が有限にとどまることの一般証明と、この属がちょうど$2$類に尽きる決定は次章<!--ch:hermitian-class-finiteness-->[第63章](./ch63-hermitian-reduction-and-class-finiteness.md)<!--/ch-->で行う。

---

<a id="sec-62-1"></a>
## §62.1 エルミート形式と双対

::: prereq
### トレース・判別式と整基底・自由アーベル群の部分群 | <!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref-->・<!--ref:number-fields#def-52-2|定義 {n}.2-->[定義 52.2](./ch52-number-fields-and-inert-primes.md#def-52-2)<!--/ref-->・<!--ref:number-fields#prop-52-1|命題 {n}.1-->[命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->
代数的整数の分母払い、トレース対の非退化性、整基底と体判別式$d_K \\ne 0$、および自由アーベル群の部分群の自由性。

### 2次体の整基底と基本判別式 | <!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->
2次体$\\mathbb{Q}(\\sqrt{D})$の整基底$(1, \\omega)$と基本判別式$\\Delta$。

### 複素埋め込みの延長とCM体の内在的複素共役 | <!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#def-55-1|定義 {n}.1-->[定義 55.1](./ch55-cm-fields-and-inert-primes.md#def-55-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-55-1|命題 {n}.1-->[命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref-->
拡大での複素埋め込みの延長、総実体$F = E^+$、CM拡大$E/F$、および内在的複素共役$\\tau_E$。

### 実正定値対称形式と$\\mathbb{Z}$-双対格子 | <!--ref:lattice-poisson-theta#def-58-1|第{n}章 定義 {n}.1-->[第58章 定義 58.1](./ch58-lattice-poisson-and-theta-series.md#def-58-1)<!--/ref-->・<!--ref:lattice-poisson-theta#def-58-2|定義 {n}.2-->[定義 58.2](./ch58-lattice-poisson-and-theta-series.md#def-58-2)<!--/ref-->
実正定値対称双線形形式と$\\mathbb{R}^r$のフルランク格子、および$\\mathbb{Z}$-双対格子の定義。
:::

### トレースの全複素埋め込み和とエルミート空間

以下では<!--ref:cm-fields-inert-primes#def-55-1|第{n}章 定義 {n}.1-->[第55章 定義 55.1](./ch55-cm-fields-and-inert-primes.md#def-55-1)<!--/ref-->のCM体$E$を固定し、<!--ref:cm-fields-inert-primes#prop-55-1|命題 {n}.1-->[命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref-->の内在的複素共役を$\\tau_E \\in \\operatorname{Aut}(E)$、最大総実部分体を$F := E^+ = \\operatorname{Fix}_E(\\tau_E)$とおく。拡大次数を$d_0 := [F : \\mathbb{Q}] \\in \\mathbb{N}$と記すと$[E : \\mathbb{Q}] = 2d_0$である。

まず有理トレース$\\operatorname{Tr}_{E/\\mathbb{Q}}(\\alpha)$（<!--ref:number-fields#def-52-2|第{n}章 定義 {n}.2-->[第52章 定義 52.2](./ch52-number-fields-and-inert-primes.md#def-52-2)<!--/ref-->）が$E$のすべての複素埋め込みの和に一致することを確認しよう。任意の$\\alpha \\in E$の$\\mathbb{Q}$上の最小多項式を$m_\\alpha(X) = X^d + c_{d-1}X^{d-1} + \\cdots + c_0 \\in \\mathbb{Q}[X]$（$d \\mid 2d_0$）とおくと、<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->の議論より$m_\\alpha(X)$は$\\mathbb{C}$内に相異なる$d$個の根$\\gamma_1, \\dots, \\gamma_d$（和は$-c_{d-1}$）を持ち、各根が$E$の全複素埋め込みの像にそれぞれ$[E : \\mathbb{Q}(\\alpha)] = 2d_0/d$回ずつ現れる。よって<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (1)から

$$
\\operatorname{Tr}_{E/\\mathbb{Q}}(\\alpha)
= -[E : \\mathbb{Q}(\\alpha)]\\,c_{d-1}
= \\sum_{\\iota\\colon E \\hookrightarrow \\mathbb{C}} \\iota(\\alpha)
$$

が成り立つ。とくに$\\iota \\mapsto \\iota \\circ \\tau_E$は$2d_0$個の埋め込み集合の全単射であるため、全$\\alpha \\in E$で$\\operatorname{Tr}_{E/\\mathbb{Q}}(\\tau_E(\\alpha)) = \\operatorname{Tr}_{E/\\mathbb{Q}}(\\alpha)$である。

複素空間上で内積を定めるとき、通常の転置積$z_1 w_1 + z_2 w_2$では非零ベクトル$(1, i)$自身の値が$1^2 + i^2 = 0$と潰れてしまうため、一方に複素共役を付けたエルミート対称性が必要になる。またCM体$E$の最大総実部分体$F$では、たとえば$F = \\mathbb{Q}(\\sqrt{2})$の$1 + \\sqrt{2}$が一方の実埋め込みで正でも共役な埋め込み$1 - \\sqrt{2} < 0$では負になり得る。そこで$F$の**すべての**実埋め込みで正値となるように、次の通り総正定値エルミート形式とユニタリ群を定める。

<a id="def-62-1"></a>
> **定義 62.1（CM体上の総正定値エルミート形式・随伴写像・ユニタリ群）**
> $E/F$をCM体（内在的複素共役$\\tau_E$）、$V$を$E$上の$n$次元ベクトル空間（$n \\in \\mathbb{N}$）とする。
>
> 1. **エルミート形式とグラム行列**
>    写像$h\\colon V \\times V \\to E$がすべての$x, y, y_1, y_2 \\in V$と$\\alpha, \\beta \\in E$に対して
>
>    $$
>    \\begin{aligned}
>    h(x, \\alpha y_1 + \\beta y_2) &= \\alpha\\,h(x, y_1) + \\beta\\,h(x, y_2), \\\\
>    h(y, x) &= \\tau_E\\bigl(h(x, y)\\bigr)
>    \\end{aligned}
>    $$
>
>    を満たすとき（第2変数$E$-線形・第1変数$\\tau_E$-反線形）、$h$を$V$上の**エルミート形式**（Hermitian form）という。とくに$h(x, x) \\in F$が成り立つ。$V$の$E$-基底$\\mathcal{E} = (e_1, \\dots, e_n)$に対する**グラム行列**（Gram matrix）を$H := \\bigl(h(e_i, e_j)\\bigr)_{1 \\le i, j \\le n} \\in M_n(E)$とおくと$H^* := {}^t\\tau_E(H) = H$を満たし、座標列ベクトル$\\mathbf{x}, \\mathbf{y} \\in E^n$で$h(x, y) = \\mathbf{x}^* H \\mathbf{y}$と表される。基底を$\\mathcal{E}' = \\mathcal{E}C$（$C \\in \\mathrm{GL}_n(E)$、$e_k' = \\sum_{i=1}^n C_{ik} e_i$）へ変換すると、新しいグラム行列は$H' = C^* H C$となる。
>
> 2. **総正定値エルミート空間**
>    任意の非零元$x \\in V \\setminus \\{0\\}$と$F$のすべての実埋め込み$\\sigma\\colon F \\hookrightarrow \\mathbb{R}$（同値に$E$のすべての複素埋め込み$\\iota\\colon E \\hookrightarrow \\mathbb{C}$）に対し$\\sigma\\bigl(h(x, x)\\bigr) > 0$が成り立つとき、$h$は**総正定値**（totally positive definite）であるといい、組$(V, h)$を**総正定値エルミート空間**（totally positive definite Hermitian space）という。
>
> 3. **随伴写像とユニタリ群（等長群）**
>    $(V, h)$を総正定値エルミート空間とする。$T \\in \\operatorname{End}_E(V)$に対し、全$x, y \\in V$で$h(Tx, y) = h(x, T^* y)$を満たす一意の$T^* \\in \\operatorname{End}_E(V)$を$T$の**随伴写像**（adjoint）という。また$h$を保つ$E$-線形同型全体のなす群
>
>    $$
>    \\mathrm{U}(V, h) := \\bigl\\{g \\in \\mathrm{GL}_E(V) : h(gx, gy) = h(x, y)\\ (\\forall x, y \\in V)\\bigr\\}
>    $$
>
>    を$(V, h)$の**ユニタリ群**（unitary group、または**等長群** isometry group；$h$が明らかなときは$\\mathrm{U}(V)$と略記する）という。

随伴写像の存在と一意性を確認しよう。$h$が総正定値なら非零座標$\\mathbf{v} \\in E^n \\setminus \\{\\mathbf{0}\\}$に対する$x = \\sum_{i=1}^n v_i e_i \\ne 0$で$\\iota(\\mathbf{v}^* H \\mathbf{v}) = \\iota(h(x, x)) > 0$となるから$H\\mathbf{v} \\ne \\mathbf{0}$、よって$h$は非退化（$\\det H \\ne 0$）である。$T \\in \\operatorname{End}_E(V)$の$\\mathcal{E}$に関する表現行列を$A \\in M_n(E)$とおけば、

$$
h(Tx, y) = \\mathbf{x}^* A^* H \\mathbf{y} = \\mathbf{x}^* H(H^{-1} A^* H)\\mathbf{y}
$$

より行列$H^{-1} A^* H \\in M_n(E)$が定める線形写像が$T^*$を与える。別の$S \\in \\operatorname{End}_E(V)$も同じ条件を満たせば、全$x, y \\in V$で$h(x, (T^* - S)y) = 0$となるため、非退化性（$x := (T^* - S)y$の代入）から$S = T^*$と一意に定まる。

とくに表現行列$A \\in \\mathrm{GL}_n(E)$の変換$g$が$\\mathrm{U}(V, h)$に入ることは$g^* g = \\operatorname{id}_V$、すなわち$A^* H A = H$と同値である。なお本書を通じてエルミート形式およびピーターソン内積はすべて第1変数反線形・第2変数線形に統一している（<!--ref:lattice-theta-poincare#def-61-1|第{n}章 定義 {n}.1-->[第61章 定義 61.1](./ch61-lattice-theta-and-poincare-series.md#def-61-1)<!--/ref-->参照）。

---

### $\\mathcal{O}_E$-格子と二つの双対格子

次に$(V, h)$の中に格子を入れる。<!--ch:prime-ideal-factorization-->[第53章](./ch53-ideals-and-prime-ideal-factorization.md)<!--/ch-->の$\\mathbb{Z}[\\sqrt{-5}]$のイデアル$\\mathfrak{p}_2 = (2, 1 + \\sqrt{-5})$のように、一般の$\\mathcal{O}_E$では有限生成部分加群が$\\mathcal{O}_E$-自由基底を持つとは限らないため、$\\mathcal{O}_E$-自由性を仮定せず格子を定義する。また$E = \\mathbb{Q}(i)$の標準形式$h(x, y) = \\overline{x}y$と格子$L = \\mathbb{Z}[i]$でも、$x = \\frac{1}{2}$ならすべての$y = a + bi \\in \\mathbb{Z}[i]$（$a, b \\in \\mathbb{Z}$）で$\\operatorname{Tr}_{E/\\mathbb{Q}}(h(x, y)) = a \\in \\mathbb{Z}$となるのに$h(x, 1) = \\frac{1}{2} \\notin \\mathbb{Z}[i]$であるため、$h$に関する双対とトレース形式に関する双対は一致せず両者を区別して定義する必要がある。

<a id="def-62-2"></a>
> **定義 62.2（$\\mathcal{O}_E$-格子・二つの双対格子・等長同型と自己同型群）**
> $(V, h)$をCM体$E/F$上の$n$次元総正定値エルミート空間とする。
>
> 1. **$\\mathcal{O}_E$-格子**
>    $V$の有限生成$\\mathcal{O}_E$-部分加群$L \\subseteq V$であって$E$上$V$を張るもの（すなわち$E \\cdot L := \\{\\sum_{j=1}^k \\alpha_j x_j : k \\in \\mathbb{N},\\ \\alpha_j \\in E,\\ x_j \\in L\\} = V$）を$V$内の**$\\mathcal{O}_E$-格子**（$\\mathcal{O}_E$-lattice、$h$と組にして**エルミート格子** Hermitian lattice）という。
>
> 2. **有理トレース形式と二つの双対格子**
>    $(V, h)$上の**有理トレース形式**（rational trace form）を
>
>    $$
>    B(x, y) := \\operatorname{Tr}_{E/\\mathbb{Q}}\\bigl(h(x, y)\\bigr) \\in \\mathbb{Q} \\qquad (x, y \\in V)
>    $$
>
>    と定める。$\\mathcal{O}_E$-格子$L \\subseteq V$に対し、**エルミート双対格子**$L^{\\vee, H}$、**トレース双対格子**$L^{\\vee, \\mathrm{Tr}}$、および$\\mathcal{O}_E$の**逆差イデアル**（codifferent）$\\mathcal{D}_{E/\\mathbb{Q}}^{-1}$をそれぞれ
>
>    $$
>    \\begin{aligned}
>    L^{\\vee, H} &:= \\bigl\\{x \\in V : h(x, y) \\in \\mathcal{O}_E\\ (\\forall y \\in L)\\bigr\\}, \\\\
>    L^{\\vee, \\mathrm{Tr}} &:= \\bigl\\{x \\in V : B(x, y) \\in \\mathbb{Z}\\ (\\forall y \\in L)\\bigr\\}, \\\\
>    \\mathcal{D}_{E/\\mathbb{Q}}^{-1} &:= \\bigl\\{\\alpha \\in E : \\operatorname{Tr}_{E/\\mathbb{Q}}(\\alpha\\beta) \\in \\mathbb{Z}\\ (\\forall \\beta \\in \\mathcal{O}_E)\\bigr\\}
>    \\end{aligned}
>    $$
>
>    と定義する（$\\tau_E(\\mathcal{O}_E) = \\mathcal{O}_E$ゆえ$h(x, y) \\in \\mathcal{O}_E$と$h(y, x) \\in \\mathcal{O}_E$は同値である）。
>
> 3. **大域的等長同型（類）と自己同型群**
>    $2$つの$\\mathcal{O}_E$-格子$L_1, L_2 \\subseteq V$に対し、ある$g \\in \\mathrm{U}(V, h)$で$g(L_1) = L_2$となるとき$L_1$と$L_2$は**大域的に等長同型**（isometric）といい$L_1 \\cong L_2$と書く。その同値類を格子の**類**（class）と呼び、$L$の**自己同型群**（automorphism group）を
>
>    $$
>    \\operatorname{Aut}(L) := \\bigl\\{g \\in \\mathrm{U}(V, h) : g(L) = L\\bigr\\}
>    $$
>
>    と定める。

一般のCM体では二つの双対格子が一致するとは限らない<!--mn:mn-62-1-->ため、上付き添字$H$と$\\mathrm{Tr}$で区別する。なお$L^{\\vee, \\mathrm{Tr}}$が<!--ref:lattice-poisson-theta#def-58-2|第{n}章 定義 {n}.2-->[第58章 定義 58.2](./ch58-lattice-poisson-and-theta-series.md#def-58-2)<!--/ref-->の双対格子に一致することは、以下の双対基底の表示から分かる。

::: margin mn-62-1 | 二つの双対の記号と区別 | 二つの双対格子が一致するとは限らない
$L^{\\vee, \\mathrm{Tr}}$は有理トレース形式$B$に関する$\\mathbb{Z}$-双対格子であり、<!--ref:lattice-poisson-theta#def-58-2|第{n}章 定義 {n}.2-->[第58章 定義 58.2](./ch58-lattice-poisson-and-theta-series.md#def-58-2)<!--/ref-->の$L^\\vee$に対応します。本章では$L^{\\vee, H}$との混同を避けるため略記$L^\\vee$を使いません。
:::

実空間$\\mathbb{R}^r$への延長では注意が要る。有理点$\\mathbf{q} \\in \\mathbb{Q}^r \\setminus \\{\\mathbf{0}\\}$上で正値であっても、有理点の稠密性と連続性だけでは$\\mathbb{R}^r$上の**半正定値性**しか従わない。実係数行列を許せば、たとえば$(u_1 - \\sqrt{2}u_2)^2$は有理点$\\mathbb{Q}^2 \\setminus \\{\\mathbf{0}\\}$ではすべて正なのに実点$(\\sqrt{2}, 1)$で$0$に潰れる反例がある。$B$のグラム行列$G_B$がこの退化を起こさないのは、$G_B$が**有理行列**であって$\\ker_{\\mathbb{Q}}(G_B) = \\{\\mathbf{0}\\}$から$\\det G_B \\ne 0$が導かれるためである。

<a id="thm-62-1"></a>
> **定理 62.1（トレース形式の実正定値性・$\\mathcal{O}_E$-格子の$\\mathbb{Z}$-自由性と二つの双対の比較）**
> $(V, h)$をCM体$E/F$（$d_0 = [F : \\mathbb{Q}]$）上の$n$次元総正定値エルミート空間、$r := \\dim_{\\mathbb{Q}} V = 2d_0 n$とし、$L \\subseteq V$を$\\mathcal{O}_E$-格子とする。
>
> 1. **有理トレース形式の実正定値性**
>    $B(x, y) = \\operatorname{Tr}_{E/\\mathbb{Q}}(h(x, y))$は$V$上の対称$\\mathbb{Q}$-双線形形式であり、全$\\alpha \\in E$と$x, y \\in V$で$B(\\alpha x, y) = B(x, \\tau_E(\\alpha)y)$を満たす。$V$の任意の$\\mathbb{Q}$-基底$\\mathcal{V} = (v_1, \\dots, v_r)$に対するグラム行列$G_B := \\bigl(B(v_a, v_b)\\bigr)_{1 \\le a, b \\le r} \\in M_r(\\mathbb{Q})$が定める$\\mathbb{R}^r$上の形式$B_{\\mathbb{R}}(\\mathbf{u}, \\mathbf{w}) := {}^t\\mathbf{u} G_B \\mathbf{w}$は**実正定値**であり、とくに$\\det G_B > 0$である。
>
> 2. **$\\mathcal{O}_E$-格子の$\\mathbb{Z}$-自由性**
>    $L$は階数$r = 2d_0 n$の自由$\\mathbb{Z}$-加群であり、$V$の$\\mathbb{Q}$-基底を兼ねる$\\mathbb{Z}$-基底$\\mathcal{U} = (u_1, \\dots, u_r)$（$L = \\bigoplus_{a=1}^r \\mathbb{Z} u_a$）を持つ。
>
> 3. **二つの双対格子の関係と虚$2$次体での公式**
>    $L^{\\vee, H}$と$L^{\\vee, \\mathrm{Tr}}$はともに$V$内の$\\mathcal{O}_E$-格子であり、ある$c_0 \\in \\mathbb{N}$で$c_0 L \\subseteq L^{\\vee, H} \\subseteq L^{\\vee, \\mathrm{Tr}}$を満たし、
>
>    $$
>    L^{\\vee, \\mathrm{Tr}} = \\bigl\\{x \\in V : h(x, y) \\in \\mathcal{D}_{E/\\mathbb{Q}}^{-1}\\ (\\forall y \\in L)\\bigr\\}
>    $$
>
>    が成り立つ。とくに虚$2$次体$E = \\mathbb{Q}(\\sqrt{D})$（無平方整数$D < 0$、基本判別式$\\Delta$、$\\sqrt{\\Delta} := i\\sqrt{\\lvert\\Delta\\rvert}$）では
>
>    $$
>    \\begin{aligned}
>    \\mathcal{D}_{E/\\mathbb{Q}}^{-1} &= \\frac{1}{\\sqrt{\\Delta}}\\mathcal{O}_E, \\\\
>    L^{\\vee, \\mathrm{Tr}} &= \\frac{1}{\\sqrt{\\Delta}} L^{\\vee, H}
>    \\end{aligned}
>    $$
>
>    が成り立ち、$E = \\mathbb{Q}(i)$（$\\Delta = -4$）では$L^{\\vee, \\mathrm{Tr}} = \\frac{1}{2} L^{\\vee, H}$となる。

**証明.** **(1)**
$\\operatorname{Tr}_{E/\\mathbb{Q}}(\\tau_E(z)) = \\operatorname{Tr}_{E/\\mathbb{Q}}(z)$から$B(y, x) = B(x, y)$と$\\mathbb{Q}$-双線形性が従い、全$\\alpha \\in E$で

$$
\\begin{aligned}
B(\\alpha x, y)
&= \\operatorname{Tr}_{E/\\mathbb{Q}}\\bigl(\\tau_E(\\alpha)h(x, y)\\bigr) \\\\
&= \\operatorname{Tr}_{E/\\mathbb{Q}}\\bigl(h(x, \\tau_E(\\alpha)y)\\bigr)
= B(x, \\tau_E(\\alpha)y)
\\end{aligned}
$$

が成り立つ。また$x \\in V \\setminus \\{0\\}$なら全複素埋め込み$\\iota$で$\\iota(h(x, x)) > 0$ゆえ$B(x, x) = \\sum_{\\iota} \\iota(h(x, x)) > 0$である。よって全$\\mathbf{q} \\in \\mathbb{Q}^r \\setminus \\{\\mathbf{0}\\}$で\${}^t\\mathbf{q} G_B \\mathbf{q} > 0$となり、$\\mathbb{Q}^r$の稠密性と連続性から$G_B$は$\\mathbb{R}^r$上で半正定値（全$\\mathbf{u} \\in \\mathbb{R}^r$で\${}^t\\mathbf{u} G_B \\mathbf{u} \\ge 0$）となる。さらに$\\ker_{\\mathbb{Q}}(G_B) = \\{\\mathbf{0}\\}$かつ$G_B \\in M_r(\\mathbb{Q})$は有理正方行列ゆえ$\\det G_B \\ne 0$であり、実空間でも$\\ker_{\\mathbb{R}}(G_B) = \\{\\mathbf{0}\\}$である。実対称行列$G_B$を直交対角化すれば、半正定値性と$\\ker_{\\mathbb{R}}(G_B) = \\{\\mathbf{0}\\}$から固有値はすべて正となるため、$B_{\\mathbb{R}}$は実正定値であり$\\det G_B > 0$が従う。

**(2)**
$\\mathcal{O}_E$の整基底$(\\omega_1, \\dots, \\omega_{2d_0})$（<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (3)）と$L$の$\\mathcal{O}_E$-生成元$y_1, \\dots, y_m \\in L$をとると、$L$は有限個の元$\\{\\omega_s y_j\\}$で$\\mathbb{Z}$上生成され、$E \\cdot L = V$ゆえそこから$V$の$\\mathbb{Q}$-基底$(v_1, \\dots, v_r) \\subseteq L$を選べる。残りの生成元$\\omega_s y_j$をこの基底で展開した係数の分母の公倍数$N \\in \\mathbb{N}$を払えば、

$$
\\bigoplus_{a=1}^r \\mathbb{Z} v_a \\subseteq L \\subseteq \\bigoplus_{a=1}^r \\mathbb{Z}\\!\\left(\\frac{1}{N} v_a\\right) \\cong \\mathbb{Z}^r
$$

となる。同命題 (3)の証明内で示した「階数$r$の自由アーベル群の部分群は階数$k \\le r$の自由アーベル群である」という事実と$v_1, \\dots, v_r \\in L$の$\\mathbb{Q}$-線形独立性から$k = r$を得る。

**(3)**
$L$の$\\mathbb{Z}$-基底$\\mathcal{U} = (u_1, \\dots, u_r)$に対するグラム行列$G_B \\in M_r(\\mathbb{Q})$は(1)より可逆ゆえ、双対基底$u_b^* := \\sum_{a=1}^r (G_B^{-1})_{ab} u_a$（$B(u_a, u_b^*) = \\delta_{ab}$）により$L^{\\vee, \\mathrm{Tr}} = \\bigoplus_{b=1}^r \\mathbb{Z} u_b^*$が従う。また$\\alpha \\in \\mathcal{O}_E$で$B(\\alpha x, y) = B(x, \\tau_E(\\alpha)y) \\in \\mathbb{Z}$ゆえ$L^{\\vee, \\mathrm{Tr}}$は$\\mathcal{O}_E$-格子である。

同様に$L^{\\vee, H} \\subseteq L^{\\vee, \\mathrm{Tr}}$は$\\mathcal{O}_E$-部分加群であり、有限個の$h(u_a, u_b) \\in E$に<!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (2)の分母払いで共通の$c_0 \\in \\mathbb{N}$を掛けると$c_0 L \\subseteq L^{\\vee, H} \\subseteq L^{\\vee, \\mathrm{Tr}}$を得るから、$L^{\\vee, H}$も階数$r$の自由$\\mathbb{Z}$-加群すなわち$\\mathcal{O}_E$-格子である。

さらに$\\tau_E(\\mathcal{O}_E) = \\mathcal{O}_E$かつ$\\beta \\in \\mathcal{O}_E,\\ y \\in L \\implies \\tau_E(\\beta)y \\in L$ゆえ、

$$
\\begin{aligned}
x \\in L^{\\vee, \\mathrm{Tr}}
&\\iff \\forall y \\in L,\\ \\forall \\beta \\in \\mathcal{O}_E,\\ \\operatorname{Tr}_{E/\\mathbb{Q}}\\bigl(\\tau_E(\\beta)h(x, y)\\bigr) \\in \\mathbb{Z} \\\\
&\\iff \\forall y \\in L,\\ h(x, y) \\in \\mathcal{D}_{E/\\mathbb{Q}}^{-1}
\\end{aligned}
$$

が成り立つ。なお整基底$(\\omega_s)$の可逆トレース行列$T = (\\operatorname{Tr}_{E/\\mathbb{Q}}(\\omega_s \\omega_t))$（$\\det T = d_E \\ne 0$）の逆行列で双対$\\mathbb{Q}$-基底$(\\omega_s^*)$を作れば$\\mathcal{D}_{E/\\mathbb{Q}}^{-1} = \\bigoplus_s \\mathbb{Z}\\omega_s^*$となり、$\\mathcal{O}_E$倍で閉じて$\\lvert d_E\\rvert \\mathcal{D}_{E/\\mathbb{Q}}^{-1} \\subseteq \\mathcal{O}_E$（$\\mathcal{O}_E$の分数イデアル）となる。

とくに虚$2$次体$E = \\mathbb{Q}(\\sqrt{D})$（$D < 0$無平方）では、<!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (2)の整基底$(1, \\omega)$に対し$D \\bmod 4$によらず$\\delta := \\omega - \\tau_E(\\omega) = \\sqrt{\\Delta}$（$\\tau_E(\\delta) = -\\delta$）が成り立つ。任意の$\\alpha \\in E$を$\\alpha = \\frac{a + b\\omega}{\\delta}$（$a, b \\in \\mathbb{Q}$）と書くと、$\\operatorname{Tr}_{E/\\mathbb{Q}}(z) = z + \\tau_E(z)$と$\\omega^2 - \\tau_E(\\omega)^2 = \\delta\\operatorname{Tr}_{E/\\mathbb{Q}}(\\omega)$より

$$
\\begin{aligned}
\\operatorname{Tr}_{E/\\mathbb{Q}}(\\alpha)
&= \\frac{b\\bigl(\\omega - \\tau_E(\\omega)\\bigr)}{\\delta} = b, \\\\
\\operatorname{Tr}_{E/\\mathbb{Q}}(\\alpha\\omega)
&= \\frac{a\\bigl(\\omega - \\tau_E(\\omega)\\bigr) + b\\bigl(\\omega^2 - \\tau_E(\\omega)^2\\bigr)}{\\delta}
= a + b\\operatorname{Tr}_{E/\\mathbb{Q}}(\\omega)
\\end{aligned}
$$

を得る。$\\operatorname{Tr}_{E/\\mathbb{Q}}(\\omega) \\in \\mathbb{Z}$と$\\mathcal{O}_E = \\mathbb{Z} \\oplus \\mathbb{Z}\\omega$より、$\\alpha \\in \\mathcal{D}_{E/\\mathbb{Q}}^{-1} \\iff a, b \\in \\mathbb{Z}$、すなわち$\\mathcal{D}_{E/\\mathbb{Q}}^{-1} = \\frac{1}{\\sqrt{\\Delta}}\\mathcal{O}_E$が従う。$h$は第1変数$\\tau_E$-反線形（$\\tau_E(\\sqrt{\\Delta}) = -\\sqrt{\\Delta}$）ゆえ$h(-\\sqrt{\\Delta}x, y) = \\sqrt{\\Delta}\\,h(x, y)$となり、$-1 \\in \\mathcal{O}_E^\\times$から$L^{\\vee, \\mathrm{Tr}} = \\frac{1}{\\sqrt{\\Delta}}L^{\\vee, H}$（$E = \\mathbb{Q}(i)$では$\\sqrt{\\Delta} = 2i,\\ i \\in \\mathbb{Z}[i]^\\times$より$\\frac{1}{2}L^{\\vee, H}$）を得る。$\\blacksquare$

標準例で両双対の差を見よう。$E = \\mathbb{Q}(i),\\ V = E^n$上の$h(\\mathbf{x}, \\mathbf{y}) := \\sum_{j=1}^n \\overline{x_j}y_j$と標準格子$L := \\mathbb{Z}[i]^n$では、$h(\\mathbf{x}, \\mathbf{e}_j) = \\overline{x_j}$より$L^{\\vee, H} = L$（エルミート自己双対）である。一方$x_j = a_j + i b_j,\\ y_j = c_j + i d_j$（$a_j, b_j, c_j, d_j \\in \\mathbb{Q}$）では

$$
\\begin{aligned}
B(\\mathbf{x}, \\mathbf{y})
&= \\operatorname{Tr}_{\\mathbb{Q}(i)/\\mathbb{Q}}\\!\\left(\\sum_{j=1}^n (a_j - i b_j)(c_j + i d_j)\\right) \\\\
&= 2\\sum_{j=1}^n (a_j c_j + b_j d_j)
\\end{aligned}
$$

となるため、$L^{\\vee, \\mathrm{Tr}} = \\frac{1}{2}\\mathbb{Z}[i]^n$で指数$[L^{\\vee, \\mathrm{Tr}} : L] = 2^{2n}$である。非対角なガウス格子での指数は<!--ex:hermitian-lattices#exr-62-1|問題 {n}.1-->[問題 62.1](../exercises/ex62.md#exr-62-1)<!--/ex-->で、自由でない$\\mathbb{Z}[\\sqrt{-5}]$のイデアル格子での両双対の比較は<!--ex:hermitian-lattices#exr-62-2|問題 {n}.2-->[問題 62.2](../exercises/ex62.md#exr-62-2)<!--/ex-->で計算する。

---

<a id="sec-62-2"></a>
## §62.2 素数冪から局所同型へ

::: prereq
### 素因数分解の一意性と$p$進付値 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-1|定理 {n}.1-->[定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->
素数による整除のユークリッドの補題、素因数分解の一意性、および有理整数の$p$進付値$\\nu_p(n)$。

### 整基底とエルミート格子・有理トレース形式 | <!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->・<!--ref:hermitian-lattices#def-62-2|§{n}.1 定義 {n}.2-->[§62.1 定義 62.2](#def-62-2)<!--/ref-->・<!--ref:hermitian-lattices#thm-62-1|定理 {n}.1-->[定理 62.1](#thm-62-1)<!--/ref-->
$\\mathcal{O}_E$の整基底、$\\mathcal{O}_E$-格子$L$の自由$\\mathbb{Z}$-基底、有理トレース形式$B$、および分母払い定数$c_0 \\in \\mathbb{N}$。
:::

### $p$進整数環$\\mathbb{Z}_p$と有限分岐の逆極限

冒頭の$H_1, H_2$のように、任意の素数冪$p^m$を法とする合同変換が存在するかを調べるには注意が要る。実際$H_1, H_2$を結ぶ変換では分母$3$が法$2^m, 5^m$では可逆でも法$3^m$では破綻し、$p = 3$だけ分母$7$の別の変換へ交代させる必要がある。このように各素数$p$ごとに全指数$m \\in \\mathbb{N}$の剰余情報を一つに束ねた標数$0$の整域——**$p$進整数環**$\\mathbb{Z}_p$——の上で線形代数を組むのが見通しよい。

<a id="def-62-3"></a>
> **定義 62.3（$p$進整数環$\\mathbb{Z}_p$と一般線形群$\\mathrm{GL}_r(\\mathbb{Z}_p)$）**
> 素数$p \\in \\mathcal{P}$を固定する。各$k \\ge m \\ge 1$に対する自然な剰余射影$\\pi_{k, m}\\colon \\mathbb{Z}/p^k\\mathbb{Z} \\to \\mathbb{Z}/p^m\\mathbb{Z}$（$a + p^k\\mathbb{Z} \\mapsto a + p^m\\mathbb{Z}$）を用いて、**$p$進整数環**（ring of $p$-adic integers）を
>
> $$
> \\mathbb{Z}_p := \\left\\{(x_m)_{m=1}^\\infty \\in \\prod_{m=1}^\\infty (\\mathbb{Z}/p^m\\mathbb{Z}) : \\pi_{m+1, m}(x_{m+1}) = x_m\\ (\\forall m \\in \\mathbb{N})\\right\\}
> $$
>
> と定める（成分ごとの和と積により単位的可換環をなす）。各$m \\in \\mathbb{N}$への射影を$\\pi_m\\colon \\mathbb{Z}_p \\to \\mathbb{Z}/p^m\\mathbb{Z}$と記し、$a \\in \\mathbb{Z}$は対角列$(a + p^m\\mathbb{Z})_{m=1}^\\infty$で$\\mathbb{Z}_p$へ送る。また$\\mathbb{Z}_p$の単元群を$\\mathbb{Z}_p^\\times$、$r \\times r$可逆行列群を$\\mathrm{GL}_r(\\mathbb{Z}_p) := \\{P \\in M_r(\\mathbb{Z}_p) : \\det P \\in \\mathbb{Z}_p^\\times\\}$と定める。

単位的可換環$R$（$\\mathbb{Z}_p$や$\\mathbb{Z}/N\\mathbb{Z}$）上の正方行列$P \\in M_r(R)$が逆行列を持つことは、$Q \\in M_r(R)$が$P$の逆行列なら乗法性より$\\det(PQ) = \\det P \\det Q = 1$となり、逆に余因子行列$\\widetilde{P} \\in M_r(R)$が$P\\widetilde{P} = \\widetilde{P}P = (\\det P)I_r$を満たすことから、$\\det P \\in R^\\times$と同値である。

では「すべての法$p^m$に解があれば$\\mathbb{Z}_p$上の解（整合的な列）が作れるのか」を$2$進の例で確かめよう。合同式$x^2 \\equiv 9 \\pmod{2^m}$を調べると、法$8$（$m = 3$）の解集合は$I_3 = \\{1, 3, 5, 7\\} \\bmod 8$の$4$個であるが、$x = \\pm 1 + 8a$（$a \\in \\mathbb{Z}$）では

$$
(\\pm 1 + 8a)^2 = 1 \\pm 16a + 64a^2 \\equiv 1 \\not\\equiv 9 \\pmod{16}
$$

となり、$1, 7 \\bmod 8$は法$16$の解へ持ち上がらない。法$16$の解集合$I_4 = \\{3, 5, 11, 13\\} \\bmod{16}$をここでの剰余射影$\\rho_{4, 3} := \\pi_{4, 3}|_{I_4}\\colon I_4 \\to I_3$で落として残るのは$\\rho_{4, 3}(I_4) = \\{3, 5\\} \\bmod 8$の$2$類だけである。したがって法$p^m$の任意の解から出発するのではなく、すべての$k \\ge m$からの射影像の共通部分$I_m^\\infty := \\bigcap_{k \\ge m} \\rho_{k, m}(I_k)$をとる必要がある。

<a id="lem-62-1"></a>
> **補題 62.1（$\\mathbb{Z}_p$の整域性・付値と有限分岐逆極限補題）**
> 素数$p \\in \\mathcal{P}$を固定する。
>
> 1. **単元・整域性と$\\mathbb{Q} \\cap \\mathbb{Z}_p = \\mathbb{Z}_{(p)}$**
>    対角写像$\\mathbb{Z} \\to \\mathbb{Z}_p$は単射環準同型であり、$x = (x_m)_{m=1}^\\infty \\in \\mathbb{Z}_p$について$x \\in \\mathbb{Z}_p^\\times \\iff x_1 \\ne 0 \\in \\mathbb{Z}/p\\mathbb{Z}$が成り立つ。任意の非零元$x \\in \\mathbb{Z}_p \\setminus \\{0\\}$には$\\nu_p(x) := \\min\\{m - 1 : x_m \\ne 0\\} \\in \\mathbb{Z}_{\\ge 0}$と単元$u \\in \\mathbb{Z}_p^\\times$が一意に存在して$x = p^{\\nu_p(x)} u$と書け、$\\mathbb{Z}_p$は整域（$\\nu_p(xy) = \\nu_p(x) + \\nu_p(y)$）をなす。分数体$\\mathbb{Q}_p := \\operatorname{Frac}(\\mathbb{Z}_p)$の内部（$\\mathbb{Q} \\hookrightarrow \\mathbb{Q}_p$）では
>
>    $$
>    \\begin{aligned}
>    \\mathbb{Q} \\cap \\mathbb{Z}_p &= \\mathbb{Z}_{(p)} := \\left\\{\\frac{a}{b} \\in \\mathbb{Q} : a \\in \\mathbb{Z},\\ b \\in \\mathbb{Z} \\setminus p\\mathbb{Z}\\right\\}, \\\\
>    \\bigcap_{p \\in \\mathcal{P}} \\mathbb{Z}_{(p)} &= \\mathbb{Z}
>    \\end{aligned}
>    $$
>
>    が成り立つ。
>
> 2. **有限分岐逆極限補題**
>    各$m \\in \\mathbb{N}$に非空の有限集合$I_m$と、$k \\ge m \\ge 1$に対する整合的な写像$\\rho_{k, m}\\colon I_k \\to I_m$（$\\rho_{m, m} = \\operatorname{id}_{I_m}$、$k \\ge l \\ge m$で$\\rho_{l, m} \\circ \\rho_{k, l} = \\rho_{k, m}$）が与えられたとする。$I_m^\\infty := \\bigcap_{k=m}^\\infty \\rho_{k, m}(I_k)$とおくと、全$m \\in \\mathbb{N}$で$I_m^\\infty$は非空であり、制限写像$\\rho_{m+1, m}\\colon I_{m+1}^\\infty \\to I_m^\\infty$は全射である。とくに任意の$m \\in \\mathbb{N}$で$\\rho_{m+1, m}(y_{m+1}) = y_m$を満たす列$(y_m)_{m=1}^\\infty \\in \\prod_{m=1}^\\infty I_m$が存在する。

**証明.** **(1)**
$a \\in \\mathbb{Z}$の対角像が$0$なら全$m \\in \\mathbb{N}$で$p^m \\mid a$ゆえ$a = 0$となり、$\\mathbb{Z} \\to \\mathbb{Z}_p$は単射である。単元について、$xy = 1$なら$x_1 y_1 = 1 \\in \\mathbb{Z}/p\\mathbb{Z}$より$x_1 \\ne 0$である。逆に$x_1 \\ne 0$なら各$m \\in \\mathbb{N}$で$\\pi_{m, 1}(x_m) = x_1 \\ne 0$ゆえ$x_m \\in (\\mathbb{Z}/p^m\\mathbb{Z})^\\times$であり、逆元$y_m := x_m^{-1}$は$\\pi_{m+1, m}(y_{m+1})x_m = \\pi_{m+1, m}(y_{m+1}x_{m+1}) = 1$より整合的な$y = (y_m) \\in \\mathbb{Z}_p$（$xy = 1$）を与える。

非零元$x \\in \\mathbb{Z}_p \\setminus \\{0\\}$に対し$v := \\nu_p(x)$とおく。$v = 0$なら$x_1 \\ne 0$ゆえ$x \\in \\mathbb{Z}_p^\\times$であり、$u = x$で$x = p^0 u$と書ける。$v \\ge 1$のときは全$k \\ge 1$で$\\pi_{v+k, v}(x_{v+k}) = x_v = 0$ゆえ、$x_{v+k}$の整数代表は$p^v b_k$と表せ、このとき$p^v b_k \\bmod{p^{v+k}}$が剰余類$u_k := b_k + p^k\\mathbb{Z} \\in \\mathbb{Z}/p^k\\mathbb{Z}$をただ$1$つに決める。整合性より$u := (u_k) \\in \\mathbb{Z}_p$であり、$x_{v+1} \\ne 0$から$u_1 \\ne 0$すなわち$u \\in \\mathbb{Z}_p^\\times$で$x = p^v u$となる。

一意性も、任意の$p^w u'$（$u' \\in \\mathbb{Z}_p^\\times$）が第$w + 1$成分で初めて非零になることから$w = v$、さらに$w = 0$では$u' = x$、$w \\ge 1$では$x = p^v u'$より、$x_{v+k}$の任意の整数代表を$p^v$で割り、法$p^k$に落とすと$u_k'$に限られることから$u' = u$と従う。とくに$x = p^v u,\\ y = p^w u'$なら$xy = p^{v+w}(uu')$（$uu' \\in \\mathbb{Z}_p^\\times$）は第$v + w + 1$成分が非零ゆえ整域かつ$\\nu_p(xy) = v + w$である。

次に$b \\in \\mathbb{Z} \\setminus p\\mathbb{Z}$は$\\mathbb{Z}_p^\\times$に属するため$\\mathbb{Z}_{(p)} \\subseteq \\mathbb{Q} \\cap \\mathbb{Z}_p$である。逆に$q = a/b \\in \\mathbb{Q} \\cap \\mathbb{Z}_p$（$a \\in \\mathbb{Z},\\ b \\in \\mathbb{N},\\ \\gcd(a, b) = 1$）では$\\mathbb{Z}_p$内で$bq = a$が成り立つ。もし$p \\mid b$なら$\\pi_1(a) = \\pi_1(b)\\pi_1(q) = 0 \\in \\mathbb{Z}/p\\mathbb{Z}$から$p \\mid a$となり$\\gcd(a, b) = 1$に反する。よって$q \\in \\mathbb{Z}_{(p)}$であり、全素数で分母が$p$で割れない有理数は整数に限られるため$\\bigcap_{p \\in \\mathcal{P}} \\mathbb{Z}_{(p)} = \\mathbb{Z}$を得る。

**(2)**
$m \\in \\mathbb{N}$を固定する。$k' \\ge k \\ge m$で$\\rho_{k', m}(I_{k'}) = \\rho_{k, m}(\\rho_{k', k}(I_{k'})) \\subseteq \\rho_{k, m}(I_k)$ゆえ、$\\{\\rho_{k, m}(I_k)\\}_{k \\ge m}$は有限集合$I_m$の非空部分集合からなる減少列である。よってある$K_m \\ge m$で停留し、全$k \\ge K_m$で$\\rho_{k, m}(I_k) = \\rho_{K_m, m}(I_{K_m}) = I_m^\\infty \\ne \\emptyset$となる。全射性を見るため$y \\in I_m^\\infty$をとり、$K := \\max(K_m, K_{m+1}) \\ge m + 1$とおくと$y \\in \\rho_{K, m}(I_K)$よりある$z \\in I_K$で$\\rho_{K, m}(z) = y$である。$w := \\rho_{K, m+1}(z) \\in \\rho_{K, m+1}(I_K) = I_{m+1}^\\infty$とおけば$\\rho_{m+1, m}(w) = \\rho_{K, m}(z) = y$となるため、$y_1 \\in I_1^\\infty$から順次選んで求める列を得る。$\\blacksquare$

---

### 局所同型・格子の属・法$N$の合同レベル構造

以上の準備のもとで局所同型と属を定式化する。$(V, h)$をCM体$E/F$上の$n$次元総正定値エルミート空間（$r = 2d_0 n$）、$(\\omega_1, \\dots, \\omega_{2d_0})$を$\\mathcal{O}_E$の固定した整基底（$\\mathbb{Z}$-基底）とする。一般の$\\mathcal{O}_E$-格子は$\\mathcal{O}_E$-自由基底を持たない場合もあるため、<!--ref:hermitian-lattices#thm-62-1|§{n}.1 定理 {n}.1-->[§62.1 定理 62.1](#thm-62-1)<!--/ref--> (2)で常に保証される階数$r$の$\\mathbb{Z}$-基底の上で、有理トレース形式と$\\mathcal{O}_E$-乗法作用を並べた行列組によって格子の構造を記録する。$V$内に**参照$\\mathcal{O}_E$-格子**$L_0 \\subset V$とその$\\mathbb{Z}$-基底$\\mathcal{U} = (u_1, \\dots, u_r)$を$1$つ固定し、<!--ref:hermitian-lattices#thm-62-1|§{n}.1 定理 {n}.1-->[§62.1 定理 62.1](#thm-62-1)<!--/ref--> (3)により$c_0 h(L_0, L_0) \\subseteq \\mathcal{O}_E$（したがって$c_0 B(L_0, L_0) \\subseteq \\mathbb{Z}$）を満たす正整数$c_0 \\in \\mathbb{N}$を固定する。

任意の$\\mathcal{O}_E$-格子$L \\subset V$とその$\\mathbb{Z}$-基底$\\mathcal{W} = (w_1, \\dots, w_r)$に対し、以下では記号を簡潔に統一し、$3$種類の$r \\times r$表現行列$G, M_s, H_t$を次で定める（参照組$(L_0, \\mathcal{U})$に対応する行列には添字$0$を付けて$G_0, M_{0, s}, H_{0, t} \\in M_r(\\mathbb{Z})$と記す）：

$$
\\begin{aligned}
G_{ab} &:= c_0\\,B(w_a, w_b) \\in \\mathbb{Q} && (1 \\le a, b \\le r), \\\\
\\omega_s w_b &= \\sum_{a=1}^r (M_s)_{ab}\\,w_a,\\quad M_s \\in M_r(\\mathbb{Z}) && (1 \\le s \\le 2d_0), \\\\
c_0\\,h(w_a, w_b) &= \\sum_{t=1}^{2d_0} (H_t)_{ab}\\,\\omega_t,\\quad H_t \\in M_r(\\mathbb{Q}) && (1 \\le t \\le 2d_0).
\\end{aligned}
$$

<a id="def-62-4"></a>
> **定義 62.4（局所同型・格子の属と法$N$の合同レベル構造）**
> 参照データ$(L_0, \\mathcal{U}, c_0, (\\omega_s))$と表現行列$(G_0, M_{0, s}, H_{0, t})$および$(L, \\mathcal{W})$の$(G, M_s, H_t)$を上記の通り定める。
>
> 1. **素数$p$における局所同型**
>    $L$が素数$p \\in \\mathcal{P}$において$L_0$と**局所同型**（locally isometric at $p$、$L \\cong_p L_0$）であるとは、ある$P_p \\in \\mathrm{GL}_r(\\mathbb{Z}_p)$が存在して$M_r(\\mathbb{Q}_p)$内で
>
>    $$
>    \\begin{aligned}
>    {}^t P_p\\, G_0\\, P_p &= G, \\\\
>    M_{0, s}\\, P_p &= P_p\\, M_s \\qquad (1 \\le s \\le 2d_0)
>    \\end{aligned}
>    $$
>
>    を満たすことをいう。
>
> 2. **格子の属**
>    すべての素数$p \\in \\mathcal{P}$において$L \\cong_p L_0$を満たす$V$内の$\\mathcal{O}_E$-格子$L$全体の集合を$L_0$の**属**（genus）といい、$\\operatorname{Gen}(L_0)$と記す。
>
> 3. **法$N$の合同レベル構造**
>    $N \\in \\mathbb{N}$と$L \\in \\operatorname{Gen}(L_0)$をとる（次節<!--ref:hermitian-lattices#thm-62-2|定理 {n}.2-->[定理 62.2](#thm-62-2)<!--/ref--> (2)により$G, H_t \\in M_r(\\mathbb{Z})$となる）。$\\mathbb{Z}$-加群同型$\\eta\\colon L/NL \\xrightarrow{\\sim} L_0/NL_0$であって、基底$\\mathcal{W}, \\mathcal{U}$に関する表現行列$\\overline{P} \\in \\mathrm{GL}_r(\\mathbb{Z}/N\\mathbb{Z})$（$\\eta(w_b + NL) = \\sum_{a=1}^r \\overline{P}_{ab} u_a + NL_0$）が$\\mathbb{Z}/N\\mathbb{Z}$上で
>
>    $$
>    \\begin{aligned}
>    {}^t\\overline{P}\\, G_0\\, \\overline{P} &\\equiv G \\pmod N, \\\\
>    {}^t\\overline{P}\\, H_{0, t}\\, \\overline{P} &\\equiv H_t \\pmod N \\qquad (1 \\le t \\le 2d_0), \\\\
>    M_{0, s}\\, \\overline{P} &\\equiv \\overline{P}\\, M_s \\pmod N \\qquad (1 \\le s \\le 2d_0)
>    \\end{aligned}
>    $$
>
>    を満たすものを、$L$上の**法$N$の合同レベル構造**（congruence level-$N$ structure）という。$2$つの組$(L_1, \\eta_1), (L_2, \\eta_2)$は、ある$g \\in \\mathrm{U}(V, h)$が$g(L_1) = L_2$かつ誘導写像$\\overline{g}\\colon L_1/NL_1 \\xrightarrow{\\sim} L_2/NL_2$について$\\eta_2 \\circ \\overline{g} = \\eta_1$を満たすとき**等長同型**といい、$(L, \\eta)$の**安定化群**（stabilizer）を
>
>    $$
>    \\begin{aligned}
>    \\operatorname{Aut}(L, \\eta)
>    &:= \\bigl\\{g \\in \\operatorname{Aut}(L) : \\eta \\circ \\overline{g} = \\eta\\bigr\\} \\\\
>    &= \\bigl\\{g \\in \\operatorname{Aut}(L) : g(x) - x \\in NL\\ (\\forall x \\in L)\\bigr\\}
>    \\end{aligned}
>    $$
>
>    と定める。

合同レベル構造の定義も$\\mathbb{Z}$-基底$\\mathcal{U}, \\mathcal{W}$や整基底$(\\omega_s)$の取り替えには依存しない（基底変換$Q_0, Q \\in \\mathrm{GL}_r(\\mathbb{Z})$に対して$\\overline{P}$を$\\overline{Q}_0^{-1}\\overline{P}\\overline{Q}$へ移せばよく、整基底の$\\mathrm{GL}_{2d_0}(\\mathbb{Z})$変換も$H_t, M_s$の合同式の整数一次結合をとるだけである）。また$\\eta$はあくまで剰余環$\\mathbb{Z}/N\\mathbb{Z}$上で上の合同式を満たす全同型として定めており、前半の$x^2 \\equiv 9 \\pmod{2^m}$の例と同じく、すべての$\\eta$が$\\mathbb{Z}_p$上の局所同型へ持ち上がるとは仮定していない。

---

<a id="sec-62-3"></a>
## §62.3 同じ属にある二つの格子

::: prereq
### 素因数分解の一意性と中国剰余定理 | <!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->
素因数分解の一意性と、互いに素な法に対する中国剰余定理$\\mathbb{Z}/N\\mathbb{Z} \\cong \\prod_{p \\mid N} \\mathbb{Z}/p^{\\nu_p(N)}\\mathbb{Z}$。

### トレース対の判別式と格子テータ級数 | <!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->・<!--ref:lattice-poisson-theta#def-58-4|第{n}章 定義 {n}.4-->[第58章 定義 58.4](./ch58-lattice-poisson-and-theta-series.md#def-58-4)<!--/ref-->
体判別式$d_E \\ne 0$、および二次形式$Q(x) = \\frac{1}{2}B(x, x)$による格子テータ級数$\\theta_L(\\tau) = \\sum_{x \\in L} e(\\tau Q(x))$。

### トレース形式の正定値性と$p$進局所同型・属 | <!--ref:hermitian-lattices#thm-62-1|§{n}.1 定理 {n}.1-->[§62.1 定理 62.1](#thm-62-1)<!--/ref-->・<!--ref:hermitian-lattices#lem-62-1|§{n}.2 補題 {n}.1-->[§62.2 補題 62.1](#lem-62-1)<!--/ref-->・<!--ref:hermitian-lattices#def-62-4|定義 {n}.4-->[定義 62.4](#def-62-4)<!--/ref-->
$\\det G_B > 0$、有限分岐逆極限補題、$\\mathbb{Q} \\cap \\mathbb{Z}_p = \\mathbb{Z}_{(p)}$、および局所同型・属・レベル構造の定義。
:::

### 素数冪合同による特徴づけと$h$座標の一致

<!--ref:hermitian-lattices#def-62-4|§{n}.2 定義 {n}.4-->[§62.2 定義 62.4](#def-62-4)<!--/ref-->では、$L_0$で固定した定数$c_0$をそのまま使って$L \\in \\operatorname{Gen}(L_0)$を定義し、さらに局所同型ではトレース行列$G$と$\\mathcal{O}_E$-乗法$M_s$の整合性だけを課した。にもかかわらず、$L_0$と同じ$c_0$で$L$の形式も整値になり、エルミート形式$h$そのものの座標行列$H_t$の局所一致や行列式の一致まで自動的に従うことを次に証明する。

<a id="thm-62-2"></a>
> **定理 62.2（局所同型の素数冪合同特徴づけ・$h$座標の一致と属の不変量）**
> 参照データ$(L_0, \\mathcal{U}, c_0, (\\omega_s))$と$V$内の$\\mathcal{O}_E$-格子$L$（$\\mathbb{Z}$-基底$\\mathcal{W}$、表現行列$G, M_s, H_t$）に対して次が成り立つ。
>
> 1. **不変性・素数冪合同特徴づけと$h$座標の自動一致**
>    条件$L \\cong_p L_0$は基底$\\mathcal{U}, \\mathcal{W}$、整基底$(\\omega_s)$、および許容整数$c_0$の選び方に依存しない。また$L \\cong_p L_0$は次の条件と同値である：「$G \\in M_r(\\mathbb{Z}_{(p)})$であり、かつ任意の$m \\in \\mathbb{N}$に対して$p \\nmid \\det P_m$を満たす整数行列$P_m \\in M_r(\\mathbb{Z})$が存在して、\${}^t P_m\\,G_0\\,P_m \\equiv G \\pmod{p^m}$および$M_{0, s}\\,P_m \\equiv P_m\\,M_s \\pmod{p^m}$（$1 \\le s \\le 2d_0$）を満たす」。さらに定義 62.4 (1)の$P_p \\in \\mathrm{GL}_r(\\mathbb{Z}_p)$は、全$1 \\le t \\le 2d_0$で自動的に
>
>    $$
>    {}^t P_p\\, H_{0, t}\\, P_p = H_t \\in M_r(\\mathbb{Z}_p)
>    $$
>
>    を満たす。
>
> 2. **共通定数$c_0$の整性・行列式の一致とレベル構造の存在**
>    $L \\in \\operatorname{Gen}(L_0)$ならば、$L_0$で固定した$c_0$のまま$c_0 h(L, L) \\subseteq \\mathcal{O}_E$かつ$c_0 B(L, L) \\subseteq \\mathbb{Z}$（すなわち$H_t, G \\in M_r(\\mathbb{Z})$）が成り立ち、さらに
>
>    $$
>    \\det G = \\det G_0 \\in \\mathbb{N}
>    $$
>
>    が成立する。また大域的に$L \\cong L_0$ならば$L \\in \\operatorname{Gen}(L_0)$であり、任意の$L \\in \\operatorname{Gen}(L_0)$と任意の$N \\in \\mathbb{N}$に対して法$N$の合同レベル構造$\\eta$が少なくとも$1$つ存在する。

**証明.** **(1)**
基底を$\\mathcal{U}' = \\mathcal{U}Q_0$、$\\mathcal{W}' = \\mathcal{W}Q$（$Q_0, Q \\in \\mathrm{GL}_r(\\mathbb{Z})$）へ取り替えると$G_0' = {}^t Q_0 G_0 Q_0$、$M_{0, s}' = Q_0^{-1} M_{0, s} Q_0$などとなるため、$P_p$を$Q_0^{-1} P_p Q \\in \\mathrm{GL}_r(\\mathbb{Z}_p)$に置き換えればよい。整基底$(\\omega_s')$への変更も$\\mathrm{GL}_{2d_0}(\\mathbb{Z})$の線形変換ゆえ$M_s$の可換性を保ち、$c_0$を別の許容整数$c_0'$へ変えても両辺を$c_0'/c_0 \\in \\mathbb{Q}^\\times \\subset \\mathbb{Q}_p^\\times$倍するだけで同値である。

素数冪合同との同値性について、$L \\cong_p L_0$なら$G = {}^t P_p G_0 P_p \\in M_r(\\mathbb{Q}) \\cap M_r(\\mathbb{Z}_p) = M_r(\\mathbb{Z}_{(p)})$（<!--ref:hermitian-lattices#lem-62-1|§{n}.2 補題 {n}.1-->[§62.2 補題 62.1](#lem-62-1)<!--/ref--> (1)）であり、$\\pi_m(P_p)$の整数代表$P_m \\in M_r(\\mathbb{Z})$が$\\det P_p \\in \\mathbb{Z}_p^\\times$より$p \\nmid \\det P_m$と所望の合同式を満たす。

逆に各$m \\in \\mathbb{N}$に整数行列$P_m$が存在するとき、$\\pi_{m, 1}(\\det \\overline{P}) \\ne 0$かつ$\\mathbb{Z}/p^m\\mathbb{Z}$上で\${}^t\\overline{P} G_0 \\overline{P} \\equiv G$と$M_{0, s} \\overline{P} \\equiv \\overline{P} M_s$（$1 \\le s \\le 2d_0$）を満たす$\\overline{P} \\in M_r(\\mathbb{Z}/p^m\\mathbb{Z})$の集合を$I_m$とおく（$G \\in M_r(\\mathbb{Z}_{(p)})$ゆえ法$p^m$へ落とせる）。$I_m$は非空有限集合（要素数$\\le p^{mr^2}$）であり、成分ごとの剰余射影で整合的系をなすため、補題 62.1 (2)より整合列$(\\overline{P}_m)_{m=1}^\\infty$が得られ、それが定める$P_p \\in M_r(\\mathbb{Z}_p)$は$\\pi_1(\\det P_p) = \\det \\overline{P}_1 \\ne 0$より補題 62.1 (1)から$\\mathrm{GL}_r(\\mathbb{Z}_p)$に属し、全$m$で法$p^m$一致ゆえ$M_r(\\mathbb{Q}_p)$内で$L \\cong_p L_0$の等式を満たす。

続いて$h$座標の自動一致を示す。$h$の第2変数$E$-線形性から

$$
\\begin{aligned}
(G M_s)_{ab}
&= \\sum_{k=1}^r c_0\\,B(w_a, w_k)(M_s)_{kb} \\\\
&= c_0\\,B(w_a, \\omega_s w_b) \\\\
&= \\operatorname{Tr}_{E/\\mathbb{Q}}\\bigl(\\omega_s \\cdot c_0 h(w_a, w_b)\\bigr) \\\\
&= \\sum_{t=1}^{2d_0} \\operatorname{Tr}_{E/\\mathbb{Q}}(\\omega_s \\omega_t)\\,(H_t)_{ab}
\\end{aligned}
$$

が成り立つため、$1 \\le s \\le 2d_0$について

$$
G M_s = \\sum_{t=1}^{2d_0} \\operatorname{Tr}_{E/\\mathbb{Q}}(\\omega_s \\omega_t)\\,H_t
$$

である（$G_0, M_{0, s}, H_{0, t}$でも同様）。一方、$M_r(\\mathbb{Q}_p)$内で\${}^t P_p G_0 P_p = G$と$M_{0, s} P_p = P_p M_s$を合わせると

$$
{}^t P_p\\, G_0 M_{0, s}\\, P_p
= \\bigl({}^t P_p G_0 P_p\\bigr) M_s
= G M_s
$$

を得るため、両辺を展開して差し引けば

$$
\\sum_{t=1}^{2d_0} \\operatorname{Tr}_{E/\\mathbb{Q}}(\\omega_s \\omega_t)\\,\\bigl({}^t P_p H_{0, t} P_p - H_t\\bigr) = O \\qquad (1 \\le s \\le 2d_0)
$$

となる。トレース行列$T := \\bigl(\\operatorname{Tr}_{E/\\mathbb{Q}}(\\omega_s \\omega_t)\\bigr) \\in M_{2d_0}(\\mathbb{Z})$は、素数$p$が体判別式$d_E = \\det T$を割ると法$p$で可逆とは限らないが、<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (2), (3)より$d_E \\ne 0$であるため、標数$0$の体$\\mathbb{Q}_p$上では可逆（$T \\in \\mathrm{GL}_{2d_0}(\\mathbb{Q}_p)$）である。ゆえに全$1 \\le t \\le 2d_0$で\${}^t P_p H_{0, t} P_p = H_t$が従い、$H_{0, t} \\in M_r(\\mathbb{Z})$と$P_p \\in M_r(\\mathbb{Z}_p)$より左辺は$M_r(\\mathbb{Z}_p)$に属する。

**(2)**
$L \\in \\operatorname{Gen}(L_0)$なら(1)より全素数$p$で$H_t, G \\in M_r(\\mathbb{Q}) \\cap M_r(\\mathbb{Z}_p) = M_r(\\mathbb{Z}_{(p)})$となるため、補題 62.1 (1)の$\\bigcap_p \\mathbb{Z}_{(p)} = \\mathbb{Z}$から$H_t, G \\in M_r(\\mathbb{Z})$（$c_0 h(L, L) \\subseteq \\mathcal{O}_E$かつ$c_0 B(L, L) \\subseteq \\mathbb{Z}$）を得る。また各素数$p$で$\\det G = (\\det P_p)^2 \\det G_0$（$\\det P_p \\in \\mathbb{Z}_p^\\times$ゆえ$\\nu_p(\\det P_p) = 0$）から$\\nu_p(\\det G) = \\nu_p(\\det G_0)$であり、<!--ref:hermitian-lattices#thm-62-1|§{n}.1 定理 {n}.1-->[§62.1 定理 62.1](#thm-62-1)<!--/ref--> (1)より両行列式とも正の整数ゆえ<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->（素因数分解の一意性）から$\\det G = \\det G_0 \\in \\mathbb{N}$を得る。

大域的に$g(L_0) = L$（$g \\in \\mathrm{U}(V, h)$）ならば、基底$(g(u_a))$と$\\mathcal{W}$の変換行列$P \\in \\mathrm{GL}_r(\\mathbb{Z}) \\subseteq \\mathrm{GL}_r(\\mathbb{Z}_p)$が全素数$p$で定義 62.4 (1)を満たし$L \\in \\operatorname{Gen}(L_0)$となる。最後に$N = \\prod_{j=1}^k p_j^{m_j}$に対し各$\\pi_{m_j}(P_{p_j})$と(1)の$H_t$一致を<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->（中国剰余定理）で貼り合わせれば$\\overline{P} \\in \\mathrm{GL}_r(\\mathbb{Z}/N\\mathbb{Z})$を得る（$N = 1$では零加群上の唯一の同型が存在する）。$\\blacksquare$

---

### 共通例：局所同型だが大域非同型となるガウス格子

ここで冒頭の$E = \\mathbb{Q}(i),\\ V = E^2$、標準基底$(e_1, e_2)$上の形式$h(\\mathbf{x}, \\mathbf{y}) := \\mathbf{x}^* H_1 \\mathbf{y}$（$H_1 = \\operatorname{diag}(1, 5)$）、参照格子$L_1 := \\mathbb{Z}[i]e_1 \\oplus \\mathbb{Z}[i]e_2$（$c_0 = 1$、整基底$(\\omega_1, \\omega_2) = (1, i)$）に戻り、同じ属に属する別の格子$L_2$を構成しよう。次の$2$つの行列$C, C' \\in M_2(E)$を定める。

$$
\\begin{aligned}
C &:= \\frac{1}{3}\\begin{pmatrix} 3 + 2i & -1 + i \\\\ 1 & 2 - i \\end{pmatrix}, \\\\
C' &:= \\frac{1}{7}\\begin{pmatrix} 7 + 2i & -4 + i \\\\ 3 & 5 - i \\end{pmatrix}.
\\end{aligned}
$$

行列式はそれぞれ

$$
\\begin{aligned}
\\det C &= \\frac{1}{9}\\bigl((3 + 2i)(2 - i) - (-1 + i)\\bigr) = \\frac{9}{9} = 1, \\\\
\\det C' &= \\frac{1}{49}\\bigl((7 + 2i)(5 - i) - 3(-4 + i)\\bigr) = \\frac{49}{49} = 1
\\end{aligned}
$$

である。また$C = (\\mathbf{c}_1, \\mathbf{c}_2)$の列ノルムと交差項を$H_1 = \\operatorname{diag}(1, 5)$で測ると

$$
\\begin{aligned}
\\mathbf{c}_1^* H_1 \\mathbf{c}_1 &= \\frac{(9 + 4) + 5 \\cdot 1}{9} = 2, \\\\
\\mathbf{c}_2^* H_1 \\mathbf{c}_2 &= \\frac{(1 + 1) + 5(4 + 1)}{9} = 3, \\\\
\\mathbf{c}_1^* H_1 \\mathbf{c}_2 &= \\frac{(3 - 2i)(-1 + i) + 5(2 - i)}{9} = \\frac{(-1 + 5i) + (10 - 5i)}{9} = 1
\\end{aligned}
$$

となり、同様に$C' = (\\mathbf{c}_1', \\mathbf{c}_2')$でも

$$
\\begin{aligned}
(\\mathbf{c}_1')^* H_1 \\mathbf{c}_1' &= \\frac{(49 + 4) + 5 \\cdot 9}{49} = 2, \\\\
(\\mathbf{c}_2')^* H_1 \\mathbf{c}_2' &= \\frac{(16 + 1) + 5(25 + 1)}{49} = 3, \\\\
(\\mathbf{c}_1')^* H_1 \\mathbf{c}_2' &= \\frac{(7 - 2i)(-4 + i) + 15(5 - i)}{49} = \\frac{(-26 + 15i) + (75 - 15i)}{49} = 1
\\end{aligned}
$$

となるため、エルミート対称性より双方とも$H_2 := \\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix}$へ移る：

$$
C^* H_1 C = (C')^* H_1 C' = H_2.
$$

そこで$(f_1, f_2) := (e_1, e_2)C$とおき、第$2$の格子を$L_2 := C L_1 = \\mathbb{Z}[i]f_1 \\oplus \\mathbb{Z}[i]f_2 \\subset V$と定める。ここで$H_1, H_2$はそれぞれ$2$本ずつの$\\mathbb{Z}[i]$-基底$(e_1, e_2)$および$(f_1, f_2)$に関する$h$の$2 \\times 2$グラム行列であることに注意しよう。一方、定義 62.4で扱う$4 \\times 4$行列は、実部・虚部交互の$4$本の$\\mathbb{Z}$-基底$\\mathcal{U} := (e_1, i e_1, e_2, i e_2)$および$\\mathcal{W} := (f_1, i f_1, f_2, i f_2)$に関するものである。

$X = (a_{jk} + i b_{jk})_{1 \\le j, k \\le 2} \\in M_2(\\mathbb{Q}(i))$に対し、各成分を$2 \\times 2$実ブロック$\\begin{pmatrix} a_{jk} & -b_{jk} \\\\ b_{jk} & a_{jk} \\end{pmatrix}$へ置き換えて作る$4 \\times 4$行列を$P_X \\in M_4(\\mathbb{Q})$とおくと、対応$X \\mapsto P_X$は積・$P_{I_2} = I_4$・$P_{X^*} = {}^t P_X$を保つ。$B = 2\\operatorname{Re} h$を実部・虚部交互の基底で計算すれば、$L_1, L_2$のトレース・グラム行列は$G_1 = 2 P_{H_1},\\ G_2 = 2 P_{H_2}$となり、また$\\omega_1 = 1,\\ \\omega_2 = i$の乗法行列はそれぞれ単位行列$M_{1, 1} = M_{2, 1} = I_4$および$M_{1, 2} = M_{2, 2} = P_{i I_2}$となる。$(i I_2)X = X(i I_2)$より$M_{1, s}$は任意の$P_X$と可換であるから、$X = C, C'$に対して

$$
\\begin{aligned}
{}^t P_X\\,G_1\\,P_X &= 2 P_{X^* H_1 X} = 2 P_{H_2} = G_2, \\\\
M_{1, s}\\,P_X &= P_X\\,M_{2, s} \\qquad (s = 1, 2)
\\end{aligned}
$$

が成り立つ。さらに$\\det C = 1$より$C^{-1} = \\frac{1}{3}\\begin{pmatrix} 2 - i & 1 - i \\\\ -1 & 3 + 2i \\end{pmatrix}$も分母$3$しか持たないため、$p \\ne 3$では$P_C, P_{C^{-1}} \\in M_4(\\mathbb{Z}_{(p)}) \\subseteq M_4(\\mathbb{Z}_p)$かつ$P_C P_{C^{-1}} = I_4$より$P_C \\in \\mathrm{GL}_4(\\mathbb{Z}_p)$である。同様に$\\det C' = 1$より$(C')^{-1} = \\frac{1}{7}\\begin{pmatrix} 5 - i & 4 - i \\\\ -3 & 7 + 2i \\end{pmatrix}$も分母$7$しか持たないため、$p = 3$では$P_{C'} \\in \\mathrm{GL}_4(\\mathbb{Z}_3)$となる。よって全素数$p$で$L_2 \\cong_p L_1$、すなわち$L_2 \\in \\operatorname{Gen}(L_1)$である。

ここで$L_2$を生成する$E^2$内の行列として使ったのは$C$（$L_2 \\subseteq \\frac{1}{3}\\mathbb{Z}[i]^2$）であり、分母$7$を持つ$C'$の列は$L_2$に入らない。$C'$は$p = 3$における局所的な座標変換行列であり、$L_2$の大域基底ではない<!--mn:mn-62-2-->のである。

::: margin mn-62-2 | 局所座標変換と大域基底の区別 | 局所的な座標変換行列であり、$L_2$の大域基底ではない
$2 \\times 2$のエルミート行列$H_1, H_2$はそれぞれ$(e_1, e_2)$と$(f_1, f_2) = (e_1, e_2)C$の上でのグラム行列です。$4 \\times 4$行列$P_{C'} \\in \\mathrm{GL}_4(\\mathbb{Z}_3)$は$L_2$の新しい生成元を与えるのではなく、固定した$\\mathbb{Z}$-基底$\\mathcal{U}, \\mathcal{W}$の表現データ$(G_1, M_{1,s})$と$(G_2, M_{2,s})$を$p = 3$で結ぶ座標変換です。
:::

一方、冒頭の平方完成より$L_1$は$h(x, x) = 1$のベクトルを$(\\pm e_1, \\pm i e_1)$の$4$本持つのに対し、$L_2$には$h(y, y) = 1$の元が存在しないため$L_1 \\not\\cong L_2$である。$Q(x) = \\frac{1}{2}B(x, x) = h(x, x)$によるテータ級数（<!--ref:lattice-poisson-theta#def-58-4|第{n}章 定義 {n}.4-->[第58章 定義 58.4](./ch58-lattice-poisson-and-theta-series.md#def-58-4)<!--/ref-->、$u = e(\\tau)$）を最初の数項まで比べると、

$$
\\begin{aligned}
\\theta_{L_1}(\\tau) &= 1 + 4u + 4u^2 + \\cdots, \\\\
\\theta_{L_2}(\\tau) &= 1 + 4u^2 + 8u^3 + \\cdots
\\end{aligned}
$$

となる。$L_2$の$u^2$は$y_2 = 0,\\ \\lvert y_1\\rvert^2 = 1$の$4$本からなり、$u^3$の係数が$8$である理由は、$h_2(\\mathbf{y}, \\mathbf{y}) = \\frac{1}{2}\\lvert 2y_1 + y_2\\rvert^2 + \\frac{5}{2}\\lvert y_2\\rvert^2 = 3$で$\\lvert y_2\\rvert^2 = 1$より$y_2$が$4$つの単元$\\{\\pm 1, \\pm i\\}$を動き、各$y_2$に対して$2y_1 + y_2$は法$2\\mathbb{Z}[i]$で$y_2$と同じ剰余類にある単元$\\pm y_2$の$2$通り（$y_1 = 0, -y_2$）に限られるためである。

こうして$\\mathbb{Z}_p$上の局所同型をすべての素数$p$で保ちながら大域的には同型でない$2$つの格子$L_1, L_2 \\in \\operatorname{Gen}(L_1)$が得られた。では同じ属$\\operatorname{Gen}(L_0)$の中には一般に何個の類が存在し得るのだろうか。$L_1, L_2$の属には第$3$・第$4$の類、あるいは無限個の類が潜んでいないと言い切れるだろうか。次章<!--ch:hermitian-class-finiteness-->[第63章](./ch63-hermitian-reduction-and-class-finiteness.md)<!--/ch-->では正定値整対称行列の簡約法によって任意の属の類数および自己同型群の有限性を<!--ref:hermitian-class-finiteness#sec-63-3|§{n}.3-->[§63.3](./ch63-hermitian-reduction-and-class-finiteness.md#sec-63-3)<!--/ref-->で証明したうえで、<!--ref:hermitian-class-finiteness#sec-63-4|§{n}.4-->[§63.4](./ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->（<!--ref:hermitian-class-finiteness#prop-63-2|命題 {n}.2-->[命題 63.2](./ch63-hermitian-reduction-and-class-finiteness.md#prop-63-2)<!--/ref-->）において$\\operatorname{Gen}(L_1)$がこの$L_1, L_2$のちょうど$2$類に尽きることと自己同型群の位数$16, 8$を決定し、続く<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->の保型形式の舞台へ引き継ぐ。

---

<a id="sec-62-4"></a>
## §62.4 演習問題

---

<a id="col-62-01"></a>
::: info 章末余白コラム：「十進の無限桁」に生まれる零因子——なぜ素数ごとに$p$進環を作るのか
<!--ref:hermitian-lattices#def-62-3|§{n}.2 定義 {n}.3-->[§62.2 定義 62.3](#def-62-3)<!--/ref-->では素数$p$を固定して$p$進整数環$\\mathbb{Z}_p$を作った。もし代わりに普段使い慣れた$10$進法の桁を無限に左へ伸ばし、合成数$10^m$を法とする整合列の環

$$
\\mathbb{Z}_{10} := \\left\\{(x_m)_{m=1}^\\infty \\in \\prod_{m=1}^\\infty (\\mathbb{Z}/10^m\\mathbb{Z}) : x_{m+1} \\equiv x_m \\pmod{10^m}\\ (\\forall m \\in \\mathbb{N})\\right\\}
$$

を作ったらどうなるだろうか。実はこの環$\\mathbb{Z}_{10}$は<!--ref:hermitian-lattices#lem-62-1|§{n}.2 補題 {n}.1-->[§62.2 補題 62.1](#lem-62-1)<!--/ref--> (1)の整域性を満たさず、$0$でない元どうしの積が$0$になる。

その非自明な零因子は<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->の中国剰余定理からすぐに見つかる。各$m \\in \\mathbb{N}$に対し$\\gcd(2^m, 5^m) = 1$ゆえ、連立合同式

$$
e_m \\equiv 1 \\pmod{2^m}, \\qquad e_m \\equiv 0 \\pmod{5^m}
$$

を満たす剰余類$e_m \\in \\mathbb{Z}/10^m\\mathbb{Z}$がただ$1$つ定まる。$m = 1, 2, 3, 4, 5$で代表元を順に計算すると、$e_1 = 5,\\ e_2 = 25,\\ e_3 = 625,\\ e_4 = 0625,\\ e_5 = 90625$となる（たとえば$e_4 = 625 = 16 \\cdot 39 + 1 \\equiv 1 \\pmod{16}$かつ$625 \\equiv 0 \\pmod{625}$であり、$90625 = 32 \\cdot 2832 + 1 \\equiv 1 \\pmod{32}$かつ$5^5 \\cdot 29 = 90625 \\equiv 0 \\pmod{3125}$である）。しかも$e_{m+1} \\bmod{10^m}$も同じ法$2^m$・$5^m$の合同式を満たすため、解の一意性から自動的に整合条件$e_{m+1} \\equiv e_m \\pmod{10^m}$が成り立ち、元$e := (e_m)_{m=1}^\\infty \\in \\mathbb{Z}_{10}$が得られる。

この元$e$と$1 - e = (1 - e_m)_{m=1}^\\infty$（最初の$5$段の下位桁は順に$6,\\ 76,\\ 376,\\ 9376,\\ 09376$）はいずれも$0$ではない。ところが全$m \\in \\mathbb{N}$で$e_m \\equiv 0 \\pmod{5^m}$かつ$1 - e_m \\equiv 0 \\pmod{2^m}$が成り立つため、積は$e_m(1 - e_m) \\equiv 0 \\pmod{10^m}$となる。実際$m = 4$でも$625 \\times 9376 = 5860000 \\equiv 0 \\pmod{10^4}$であり、$\\mathbb{Z}_{10}$の内部で

$$
e(1 - e) = 0
$$

という零因子関係が成立してしまう。

より一般に各成分を$\\bmod\\,2^m$と$\\bmod\\,5^m$の対へ写せば$\\mathbb{Z}_{10} \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_5$となり、上の$e$は$(1, 0)$に、$1 - e$は$(0, 1)$に対応する。環に零因子があると分数体を作れず、たとえば<!--ref:hermitian-lattices#thm-62-2|§{n}.3 定理 {n}.2-->[§62.3 定理 62.2](#thm-62-2)<!--/ref--> (1)の証明でトレース行列$T$を標数$0$の体$\\mathbb{Q}_p$上の可逆行列として$h$の座標を復元する計算もそのままでは通らなくなる。素数$p$ごとに$\\mathbb{Z}_p$を切り離すのは、各素数の冪だけを束ねて整域と分数体$\\mathbb{Q}_p$を保つためなのである。
:::
`,a=`# 第<!--chnum:hermitian-lattices-->62<!--/chnum-->章 演習問題

<a id="exr-62-1"></a>
### 問題 62.1（計算・証明｜★★☆）
ガウス数体$E := \\mathbb{Q}(i)$上の$2$次元ベクトル空間$V := E^2$（標準基底$e_1, e_2$）において、エルミート行列

$$
A := \\begin{pmatrix} 3 & 1 + i \\\\ 1 - i & 2 \\end{pmatrix} \\in M_2\\bigl(\\mathbb{Z}[i]\\bigr)
$$

が定めるエルミート形式$h(\\mathbf{x}, \\mathbf{y}) := \\mathbf{x}^* A \\mathbf{y}$と標準格子$L := \\mathbb{Z}[i]e_1 \\oplus \\mathbb{Z}[i]e_2$を考える。

1. 平方完成によって$h$が総正定値であることを確かめ、$\\det_{\\mathbb{Q}(i)} A$、エルミート双対格子$L^{\\vee, H} = A^{-1} L$の$\\mathbb{Z}[i]$-基底、および指数$[L^{\\vee, H} : L]$を求めよ。
2. $\\mathbb{Z}$-基底$\\mathcal{U} := (e_1, i e_1, e_2, i e_2)$に関する有理トレース形式$B(x, y) = \\operatorname{Tr}_{E/\\mathbb{Q}}(h(x, y))$の$4 \\times 4$グラム行列$G_B$を求め、トレース双対格子$L^{\\vee, \\mathrm{Tr}}$の$\\mathbb{Z}$-基底と指数$[L^{\\vee, \\mathrm{Tr}} : L]$を決定せよ。

::: details ヒント
1. $x_1$について平方完成し、$A^* = A$から$L^{\\vee, H} = A^{-1}L$を導いたうえで、$\\mathcal{U}$に関する$A$の$4 \\times 4$表現行列の行列式をブロック消去で計算します。
2. $h$の第1変数の反線形性による$B(e_1, i e_2)$と$B(i e_1, e_2)$の符号差に注意して$G_B$を作り、<!--ref:hermitian-lattices#thm-62-1|第{n}章 定理 {n}.1-->[第62章 定理 62.1](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref--> (3)と組み合わせて指数を求めます。
:::

::: details 解答
1. **総正定値性と$L^{\\vee, H}$の基底**
   $\\mathbf{x} = {}^t(x_1, x_2) \\in E^2$に対し、$E$の複素埋め込みは恒等埋め込みと複素共役埋め込みの$2$個であり、$h(\\mathbf{x}, \\mathbf{x}) \\in \\mathbb{Q}$ゆえ双方の値は一致する。$h(\\mathbf{x}, \\mathbf{x})$を平方完成すると

   $$
   \\begin{aligned}
   h(\\mathbf{x}, \\mathbf{x})
   &= 3\\lvert x_1\\rvert^2 + (1 + i)\\overline{x_1}x_2 + (1 - i)x_1\\overline{x_2} + 2\\lvert x_2\\rvert^2 \\\\
   &= 3\\left\\lvert x_1 + \\frac{1 + i}{3}x_2\\right\\rvert^2 + \\frac{4}{3}\\lvert x_2\\rvert^2
   \\end{aligned}
   $$

   となり、$(x_1, x_2) \\ne (0, 0)$で厳密に正ゆえ$h$は総正定値である。また$\\det_{\\mathbb{Q}(i)} A = 3 \\cdot 2 - (1 + i)(1 - i) = 4$であるため、

   $$
   A^{-1} = \\frac{1}{4}\\begin{pmatrix} 2 & -1 - i \\\\ -1 + i & 3 \\end{pmatrix}
   $$

   を得る。$\\mathbf{x} \\in L^{\\vee, H} \\iff \\forall \\mathbf{y} \\in \\mathbb{Z}[i]^2,\\ \\mathbf{x}^* A \\mathbf{y} \\in \\mathbb{Z}[i] \\iff A^* \\mathbf{x} \\in \\mathbb{Z}[i]^2$であり、$A^* = A$ゆえ$L^{\\vee, H} = A^{-1}\\mathbb{Z}[i]^2$となる。よって$A^{-1}$の列ベクトル

   $$
   \\begin{aligned}
   v_1 &:= \\frac{1}{4}\\begin{pmatrix} 2 \\\\ -1 + i \\end{pmatrix}, \\\\
   v_2 &:= \\frac{1}{4}\\begin{pmatrix} -1 - i \\\\ 3 \\end{pmatrix}
   \\end{aligned}
   $$

   が$L^{\\vee, H}$の$\\mathbb{Z}[i]$-基底をなす。

   **指数$[L^{\\vee, H} : L] = 16$**
   $A \\in M_2(\\mathbb{Z}[i])$より$AL \\subseteq L \\subseteq L^{\\vee, H}$であり、同型$x \\mapsto Ax$から$[L^{\\vee, H} : L] = [L : AL]$である。$\\mathbb{Z}$-基底$\\mathcal{U} = (e_1, i e_1, e_2, i e_2)$上で$A e_1 = 3e_1 + e_2 - i e_2$、$A(i e_1) = 3(i e_1) + e_2 + i e_2$、$A e_2 = (1 + i)e_1 + 2e_2$、$A(i e_2) = (-1 + i)e_1 + 2(i e_2)$ゆえ、表現行列は

   $$
   \\begin{aligned}
   P_A &= \\begin{pmatrix}
   3 & 0 & 1 & -1 \\\\
   0 & 3 & 1 & 1 \\\\
   1 & 1 & 2 & 0 \\\\
   -1 & 1 & 0 & 2
   \\end{pmatrix}
   = \\begin{pmatrix} 3I_2 & B_1 \\\\ {}^t B_1 & 2I_2 \\end{pmatrix}, \\\\
   B_1 &:= \\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}
   \\end{aligned}
   $$

   となる。$B_1 {}^t B_1 = 2I_2$ゆえ左から$\\begin{pmatrix} I_2 & -\\frac{1}{2}B_1 \\\\ O & I_2 \\end{pmatrix}$を掛けると下三角ブロック行列$\\begin{pmatrix} 2I_2 & O \\\\ {}^t B_1 & 2I_2 \\end{pmatrix}$になり、$\\det P_A = 4 \\cdot 4 = 16$を得る。<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 定理 {n}.2-->[第53章 定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (2)の証明内の位数公式から$[L^{\\vee, H} : L] = [L : AL] = \\lvert\\det P_A\\rvert = 16$である。

2. **$G_B$の導出**
   $\\operatorname{Tr}_{E/\\mathbb{Q}}(a + bi) = 2a$と第1変数反線形性・第2変数線形性を用いると、$B(e_1, e_1) = 6,\\ B(e_1, i e_1) = 0,\\ B(i e_1, i e_1) = 6$、および$B(e_2, e_2) = 4,\\ B(e_2, i e_2) = 0,\\ B(i e_2, i e_2) = 4$である。また$h(e_1, e_2) = 1 + i$より交差項は

   $$
   \\begin{aligned}
   B(e_1, e_2) &= \\operatorname{Tr}(1 + i) = 2, \\\\
   B(e_1, i e_2) &= \\operatorname{Tr}\\bigl(i(1 + i)\\bigr) = -2, \\\\
   B(i e_1, e_2) &= \\operatorname{Tr}\\bigl(-i(1 + i)\\bigr) = 2, \\\\
   B(i e_1, i e_2) &= \\operatorname{Tr}\\bigl((-i)i(1 + i)\\bigr) = 2
   \\end{aligned}
   $$

   となり、$B$の対称性から

   $$
   G_B = 2 P_A = \\begin{pmatrix}
   6 & 0 & 2 & -2 \\\\
   0 & 6 & 2 & 2 \\\\
   2 & 2 & 4 & 0 \\\\
   -2 & 2 & 0 & 4
   \\end{pmatrix}
   $$

   を得る。

   **$L^{\\vee, \\mathrm{Tr}}$の$\\mathbb{Z}$-基底と指数$[L^{\\vee, \\mathrm{Tr}} : L] = 256$**
   <!--ref:hermitian-lattices#thm-62-1|第{n}章 定理 {n}.1-->[第62章 定理 62.1](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref--> (3)より$L^{\\vee, \\mathrm{Tr}} = \\frac{1}{2} L^{\\vee, H}$ゆえ、$(v_1, v_2)$から$\\mathbb{Z}$-基底$\\bigl(\\frac{1}{2}v_1,\\ \\frac{i}{2}v_1,\\ \\frac{1}{2}v_2,\\ \\frac{i}{2}v_2\\bigr)$を得る。また$[L^{\\vee, \\mathrm{Tr}} : L] = [L^{\\vee, \\mathrm{Tr}} : L^{\\vee, H}][L^{\\vee, H} : L] = 2^4 \\cdot 16 = 256$（または$\\det G_B = 2^4 \\det P_A = 256$）である。$\\blacksquare$
:::

---

<a id="exr-62-2"></a>
### 問題 62.2（計算・証明｜★★☆）
虚$2$次体$E := \\mathbb{Q}(\\sqrt{-5})$（$\\mathcal{O}_E = \\mathbb{Z}[\\sqrt{-5}]$）のイデアル$I := (2, 1 + \\sqrt{-5}) = 2\\mathcal{O}_E + (1 + \\sqrt{-5})\\mathcal{O}_E$を$V := E$の部分集合と考え、$E$上の総正定値エルミート形式を$h(z, w) := \\frac{1}{2}\\overline{z}w$と定める。

1. <!--ex:prime-ideal-factorization#exr-53-1|第{n}章 問題 {n}.1-->[第53章 問題 53.1](./ex53.md#exr-53-1)<!--/ex-->の結果を踏まえ、$I$が$\\mathcal{O}_E$-自由加群ではない$V$の$\\mathcal{O}_E$-格子であることを示せ。さらに$(u_1, u_2) := (2, 1 + \\sqrt{-5})$が$I$の$\\mathbb{Z}$-基底をなすことを証明し、この基底に関する有理トレース形式$B(z, w) = \\operatorname{Tr}_{E/\\mathbb{Q}}(h(z, w))$のトレース・グラム行列$G_B$を求めよ。
2. 有理座標$z = x u_1 + y u_2$（$x, y \\in \\mathbb{Q}$）を用いた直接計算により、$I$がエルミート自己双対（$I^{\\vee, H} = I$）であることを証明せよ。さらに$G_B^{-1}$からトレース双対格子$I^{\\vee, \\mathrm{Tr}}$の$\\mathbb{Z}$-基底と指数$[I^{\\vee, \\mathrm{Tr}} : I]$を求め、<!--ref:hermitian-lattices#thm-62-1|第{n}章 定理 {n}.1-->[第62章 定理 62.1](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref--> (3)の$\\frac{1}{\\sqrt{\\Delta}} I^{\\vee, H}$との一致も確かめよ。

::: details ヒント
1. 仮に$\\mathcal{O}_E$-自由基底があれば$E$上の一次関係から分母払いで階数$1$（単項イデアル）に限られることを示し、$\\mathbb{Z}u_1 \\oplus \\mathbb{Z}u_2$が$\\sqrt{-5}$倍で閉じることを確かめます。
2. $h(z, u_1), h(z, u_2) \\in \\mathbb{Z} \\oplus \\mathbb{Z}\\sqrt{-5}$を$x, y \\in \\mathbb{Q}$の条件に書き直して$x, y \\in \\mathbb{Z}$を導き、双対基底公式$(u_1, u_2)G_B^{-1}$を用います。
:::

::: details 解答
1. **$\\mathcal{O}_E$-格子性と非自由性**
   $I$は定義より有限生成$\\mathcal{O}_E$-部分加群で$2 \\in I \\setminus \\{0\\}$を含むため、任意の$z \\in E$が$z = \\frac{z}{2}\\cdot 2 \\in E \\cdot I$と表され$E \\cdot I = E = V$となる。ゆえに$I$は$V$の$\\mathcal{O}_E$-格子である。

   仮に$I$が自由$\\mathcal{O}_E$-加群として$2$個以上の元$w_1, w_2, \\dots \\in I \\setminus \\{0\\}$を含む$\\mathcal{O}_E$-基底を持つと、$\\dim_E V = 1$ゆえ$w_2/w_1 \\in E^\\times$であり、<!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (2)の分母払いで$w_2/w_1 = \\alpha/\\beta$（$\\alpha, \\beta \\in \\mathcal{O}_E \\setminus \\{0\\}$）と書けば$\\beta w_2 - \\alpha w_1 = 0$という非自明な$\\mathcal{O}_E$-一次関係が生じて矛盾する（$I \\ne \\{0\\}$ゆえ階数$0$でもない）。したがって$\\mathcal{O}_E$-自由なら階数$1$すなわち単項イデアル$I = \\alpha\\mathcal{O}_E$に限られるが、<!--ex:prime-ideal-factorization#exr-53-1|第{n}章 問題 {n}.1-->[第53章 問題 53.1](./ex53.md#exr-53-1)<!--/ex--> (1)で示した通り$I = \\mathfrak{p}_2$は単項でないため、$I$は$\\mathcal{O}_E$-自由ではない。

   **$\\mathbb{Z}$-基底と$G_B$**
   $E$の$\\mathbb{Q}$-基底$(1, \\sqrt{-5})$に関する$(u_1, u_2) = (2, 1 + \\sqrt{-5})$の座標行列$\\begin{pmatrix} 2 & 1 \\\\ 0 & 1 \\end{pmatrix}$は行列式$2 \\ne 0$を持つため、$u_1, u_2$は$\\mathbb{Q}$上（したがって$\\mathbb{Z}$上）線形独立であり、$M := \\mathbb{Z}u_1 \\oplus \\mathbb{Z}u_2 \\subseteq I$となる。さらに

   $$
   \\begin{aligned}
   \\sqrt{-5}\\,u_1 &= 2\\sqrt{-5} = 2u_2 - u_1 \\in M, \\\\
   \\sqrt{-5}\\,u_2 &= -5 + \\sqrt{-5} = u_2 - 3 u_1 \\in M
   \\end{aligned}
   $$

   より$M$は$\\mathcal{O}_E = \\mathbb{Z}[\\sqrt{-5}]$倍で閉じ、$u_1, u_2 \\in M$ゆえ$I \\subseteq M$、すなわち$I = \\mathbb{Z}u_1 \\oplus \\mathbb{Z}u_2$を得る。また$\\operatorname{Tr}_{E/\\mathbb{Q}}(a + b\\sqrt{-5}) = 2a$より

   $$
   \\begin{aligned}
   h(u_1, u_1) &= 2 &\\implies B(u_1, u_1) &= 4, \\\\
   h(u_1, u_2) &= 1 + \\sqrt{-5} &\\implies B(u_1, u_2) &= 2, \\\\
   h(u_2, u_2) &= 3 &\\implies B(u_2, u_2) &= 6
   \\end{aligned}
   $$

   となり、$G_B = \\begin{pmatrix} 4 & 2 \\\\ 2 & 6 \\end{pmatrix}$である。

2. **エルミート自己双対性$I^{\\vee, H} = I$**
   任意の$z = x u_1 + y u_2 \\in E$（$x, y \\in \\mathbb{Q}$）は$z = (2x + y) + y\\sqrt{-5}$となる。$I$が$u_1, u_2$で$\\mathbb{Z}$上（よって$\\mathcal{O}_E$上も）生成されることと第2変数$E$-線形性より、$z \\in I^{\\vee, H} \\iff h(z, u_1), h(z, u_2) \\in \\mathcal{O}_E$である。計算すると

   $$
   \\begin{aligned}
   h(z, u_1) &= \\frac{1}{2}\\overline{z} \\cdot 2 = (2x + y) - y\\sqrt{-5}, \\\\
   h(z, u_2) &= \\frac{1}{2}\\bigl((2x + y) - y\\sqrt{-5}\\bigr)(1 + \\sqrt{-5}) \\\\
   &= (x + 3y) + x\\sqrt{-5}
   \\end{aligned}
   $$

   となり、$\\mathcal{O}_E = \\mathbb{Z} \\oplus \\mathbb{Z}\\sqrt{-5}$に入る条件から順に$y \\in \\mathbb{Z}$と$x \\in \\mathbb{Z}$（このとき$2x + y, x + 3y \\in \\mathbb{Z}$も自動成立）を得る。よって$z \\in I^{\\vee, H} \\iff x, y \\in \\mathbb{Z} \\iff z \\in I$、すなわち$I^{\\vee, H} = I$である。

   **トレース双対格子と指数$20$**
   $\\det G_B = 20$および$G_B^{-1} = \\frac{1}{10}\\begin{pmatrix} 3 & -1 \\\\ -1 & 2 \\end{pmatrix}$であり、<!--ref:hermitian-lattices#thm-62-1|第{n}章 定理 {n}.1-->[第62章 定理 62.1](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref--> (3)の証明内の双対基底公式$u_b^* = \\sum_{a=1}^2 (G_B^{-1})_{ab} u_a$から

   $$
   \\begin{aligned}
   u_1^* &= \\frac{3}{10}u_1 - \\frac{1}{10}u_2 = \\frac{5 - \\sqrt{-5}}{10}, \\\\
   u_2^* &= -\\frac{1}{10}u_1 + \\frac{2}{10}u_2 = \\frac{\\sqrt{-5}}{5}
   \\end{aligned}
   $$

   を得て$I^{\\vee, \\mathrm{Tr}} = \\mathbb{Z} u_1^* \\oplus \\mathbb{Z} u_2^*$となる。実際$\\Delta = -20$（$\\sqrt{\\Delta} = 2\\sqrt{-5}$）で$\\frac{u_1}{2\\sqrt{-5}} = -u_2^*$、$\\frac{u_2}{2\\sqrt{-5}} = u_1^*$ゆえ、<!--ref:hermitian-lattices#thm-62-1|定理 {n}.1-->[定理 62.1](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref--> (3)の$I^{\\vee, \\mathrm{Tr}} = \\frac{1}{\\sqrt{\\Delta}} I^{\\vee, H}$と一致し、指数は$[I^{\\vee, \\mathrm{Tr}} : I] = \\det G_B = 20$である。$\\blacksquare$
:::
`,n={};export{n as figures,a as rawExerciseMarkdown,$ as rawMarkdown};
