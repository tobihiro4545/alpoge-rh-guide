# 第<!--chnum:number-fields-->43<!--/chnum-->章 代数体と代数的整数環——2次体と素イデアル一意分解の世界

有理整数環$\mathbb{Z}$では、$6 = 2 \cdot 3$のように$2$以上の整数は素数の積として順序を除いてただ$1$通りに分解される。この算術の基本定理が、<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->でリーマンゼータ関数$\zeta(s)$のオイラー積を組む出発点であった。ところが$\mathbb{Q}$に$\sqrt{-5}$を付け加えた世界の整数環$\mathbb{Z}[\sqrt{-5}]$に足を踏み入れると、同じ数$6$に

$$
6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})
$$

という$2$通りの掛け算が現れる。後の<!--ref:number-fields#sec-43-4|§{n}.4-->[§43.4](#sec-43-4)<!--/ref-->で確かめる通り、$2, 3, 1 + \sqrt{-5}, 1 - \sqrt{-5}$はいずれもこの環の中でそれ以上分解できない。$6$に$2$通りの分解が存在する世界で、どうやって一意分解を取り戻し、再びゼータ関数の積表示を組み立てられるのだろうか。

この問いは<!--ch:dirichlet-grh-->[第42章](./ch42-gauss-sums-and-dirichlet-grh.md)<!--/ch-->から続く本書の展開に直結している。前章ではディリクレ$L$関数の一般化リーマン予想（$q = 1$として$\zeta(s)$のリーマン予想を含む；<!--ref:dirichlet-grh#def-42-1|第{n}章 定義 {n}.1-->[第42章 定義 42.1](./ch42-gauss-sums-and-dirichlet-grh.md#def-42-1)<!--/ref-->）を、$18480 \mid q_0$を満たす法$q_0$と素数$d \equiv q_0/2 - 1 \pmod{q_0}$（とくに$d \equiv 7 \pmod 8$）のもとで、原始実奇指標$\chi_{-d}$（<!--ref:gauss-sums-functional-eq#cor-41-1|第{n}章 系 {n}.1-->[第41章 系 41.1](./ch41-gauss-sums-and-functional-equation.md#cor-41-1)<!--/ref-->）による重み$1 - \chi_{-d}(n)$と$n \equiv 1 \pmod{q_0}$をもつ残差$R_{q_0}(x)$（<!--ref:dirichlet-grh#def-42-2|第{n}章 定義 {n}.2-->[第42章 定義 42.2](./ch42-gauss-sums-and-dirichlet-grh.md#def-42-2)<!--/ref-->）の片側上界へ帰着させた（<!--ref:dirichlet-grh#cor-42-1|第{n}章 系 {n}.1-->[第42章 系 42.1](./ch42-gauss-sums-and-dirichlet-grh.md#cor-42-1)<!--/ref-->）。

<!--ref:stepanov#sec-35-4|第{n}章 §{n}.4-->[第35章 §35.4](./ch35-stepanov-method-proof.md#sec-35-4)<!--/ref-->で見た通り、整数$\mathbb{Z}$では$2$以上の整数乗$x \mapsto x^q$（$q \ge 2$）は和を保たず有限体上のステパノフ法を移植できないため、本章から舞台を代数体とその整数環$\mathcal{O}_K$へ広げる。予告として、$\chi_{-d}(p) = -1$の素数は<!--ch:cm-fields-inert-primes-->[第44章](./ch44-cm-fields-and-inert-primes.md)<!--/ch-->で虚$2$次体$\mathbb{Q}(\sqrt{-d})$の不活性素数として捉え直され、<!--ch:dedekind-hecke-->[第45章](./ch45-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->で導入するデデキントゼータ関数・ヘッケ$L$関数、さらにそれに続く第VII部の格子テータ級数と第VIII部の連鎖テータリフト（[`[Alp26]`](../references/bibliography.md#bib-alp26)・[`[Ser26]`](../references/bibliography.md#bib-ser26)）を経て、上記の$q_0, d$に対する<!--ch:main-inequality-->[第58章](./ch58-main-inequality-and-completion.md)<!--/ch-->の主要不等式へつながる。

本章ではまず行列式トリックとトレース・判別式で代数的整数の環構造と整基底を確立し（<!--ref:number-fields#sec-43-1|§{n}.1-->[§43.1](#sec-43-1)<!--/ref-->〜<!--ref:number-fields#sec-43-2|§{n}.2-->[§43.2](#sec-43-2)<!--/ref-->）、$2$次体の整数環と基本判別式$\Delta$を決定したうえで（<!--ref:number-fields#sec-43-3|§{n}.3-->[§43.3](#sec-43-3)<!--/ref-->）、イデアルの素イデアル一意分解と絶対ノルムの乗法性を自力で証明する（<!--ref:number-fields#sec-43-4|§{n}.4-->[§43.4](#sec-43-4)<!--/ref-->〜<!--ref:number-fields#sec-43-5|§{n}.5-->[§43.5](#sec-43-5)<!--/ref-->）。

---

<a id="sec-43-1"></a>
## §43.1 代数的整数の和と積

::: prereq
### ユークリッドの補題と算術の基本定理 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-1|定理 {n}.1-->[定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->
整数におけるユークリッドの補題$p \mid ab \implies p \mid a \text{ または } p \mid b$と素因数分解の一意性。

### 可換環・分数体と準同型定理 | <!--ref:polynomial-rings#def-27-1|第{n}章 §{n}.1 定義 {n}.1-->[第27章 §27.1 定義 27.1](./ch27-ideals-and-polynomial-rings.md#def-27-1)<!--/ref-->・<!--ref:polynomial-rings#prop-27-1|§{n}.2 命題 {n}.1-->[§27.2 命題 27.1](./ch27-ideals-and-polynomial-rings.md#prop-27-1)<!--/ref-->
単位的可換環、部分環、整域、体、環準同型、第一同型定理および分数体$\operatorname{Frac}(R)$。

### 素体と多項式環の整域性・単項イデアル性 | <!--ref:polynomial-rings#lem-27-1|第{n}章 §{n}.2 補題 {n}.1-->[第27章 §27.2 補題 27.1](./ch27-ideals-and-polynomial-rings.md#lem-27-1)<!--/ref-->・<!--ref:polynomial-rings#lem-27-2|§{n}.3 補題 {n}.2-->[§27.3 補題 27.2](./ch27-ideals-and-polynomial-rings.md#lem-27-2)<!--/ref-->
素体$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$の体性、体$F$上の$F[X]$における割り算と単項イデアル性。

### 既約多項式と剰余体 | <!--ref:polynomial-rings#thm-27-1|第{n}章 §{n}.4 定理 {n}.1-->[第27章 §27.4 定理 27.1](./ch27-ideals-and-polynomial-rings.md#thm-27-1)<!--/ref-->
既約多項式$P$による剰余体$F[X]/(P)$の構成。
:::

有理数$\mathbb{Q}$に虚数単位$i = \sqrt{-1}$を付け加えた集合$\mathbb{Q}(i) := \{r + si : r, s \in \mathbb{Q}\}$を考えよう。非零元$r + si \ne 0$（$(r, s) \ne (0, 0)$）に対しては非零実数の平方が正なので$r^2 + s^2 > 0$となり、

$$
(r + si)^{-1} = \frac{r - si}{r^2 + s^2} \in \mathbb{Q}(i)
$$

を得る。したがって$\mathbb{Q}(i)$は$(1, i)$を基底とする$\mathbb{Q}$上の$2$次元ベクトル空間であり、体をなす。

では、こうした体の内部で有理整数$\mathbb{Z}$にあたる「整数」はどの元だろうか。$\mathbb{Q}(i)$の元$3 + 2i$は整数係数の方程式$(X - 3)^2 + 4 = X^2 - 6X + 13 = 0$の根である。一方$\mathbb{Q}(\sqrt{-3}) := \{r + s\sqrt{-3} : r, s \in \mathbb{Q}\}$（$\sqrt{-3} := i\sqrt{3}$）へ移ると、見かけの分母が$2$である$\omega := \frac{1 + \sqrt{-3}}{2}$が

$$
\begin{aligned}
\omega^2 - \omega + 1
&= \frac{-2 + 2\sqrt{-3}}{4} - \frac{1 + \sqrt{-3}}{2} + 1 \\
&= 0
\end{aligned}
$$

を満たす。逆に後の<!--ref:number-fields#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (2)で確かめる通り、有理数$\frac{1}{2}$は$2X - 1 = 0$の根であっても最高次係数$1$（モニック）の整数係数多項式の根にはならない。この「モニックな整数係数多項式の根」が一般の代数体における整数の定義である。

ところが、この定義だけでは$1$つの疑問が生じる。$\alpha = \sqrt{2}$は$X^2 - 2 = 0$の根、$\beta = \sqrt{3}$は$X^2 - 3 = 0$の根であるが、和$\alpha + \beta = \sqrt{2} + \sqrt{3}$もモニック整数係数多項式の根になるだろうか。直接消去を試みると$(\alpha + \beta)^2 = 5 + 2\sqrt{6}$から

$$
\bigl((\alpha + \beta)^2 - 5\bigr)^2 - 24 = 0
$$

と$4$次式が現れるが、一般の拡大次数で手計算の消去を続けるのは現実的でない。ここでは、有限個の元の整数係数一次結合全体（有限生成$\mathbb{Z}$加群）と余因子行列を用いる**行列式トリック**によって、和・差・積の閉性をまとめて証明する。

<a id="def-43-1"></a>
> **定義 43.1（代数体・拡大次数・最小多項式と整数環$\mathcal{O}_K$）**
> 1. **代数体と拡大次数**
>    $\mathbb{Q}$を部分体として含む体$K$であって、$\mathbb{Q}$-ベクトル空間としての次元$n := [K : \mathbb{Q}] := \dim_{\mathbb{Q}} K$が有限の正整数であるものを**代数体**（algebraic number field、または**数体** number field）といい、$n = [K : \mathbb{Q}]$を$K$の**拡大次数**（degree）という。
> 2. **最小多項式**
>    代数体$K$の任意の元$\alpha \in K$に対し、$n + 1$個の元$1, \alpha, \dots, \alpha^n$は$\mathbb{Q}$上線形従属であるため、代入環準同型$\operatorname{ev}_\alpha\colon \mathbb{Q}[X] \to K$（$f(X) \mapsto f(\alpha)$）の核$\ker(\operatorname{ev}_\alpha)$は非零イデアルである。<!--ref:polynomial-rings#lem-27-2|第{n}章 §{n}.3 補題 {n}.2-->[第27章 §27.3 補題 27.2](./ch27-ideals-and-polynomial-rings.md#lem-27-2)<!--/ref--> (3)により$\ker(\operatorname{ev}_\alpha) = (m_\alpha(X))$となる一意なモニック多項式$m_\alpha(X) \in \mathbb{Q}[X]$（$\deg m_\alpha \ge 1$）が存在し、これを$\alpha$の$\mathbb{Q}$上の**最小多項式**（minimal polynomial）という。
> 3. **代数的整数と整数環$\mathcal{O}_K$**
>    元$\alpha \in K$に対し、ある$m \in \mathbb{N}$とモニック整数係数多項式
>
>    $$
>    f(X) = X^m + c_{m-1}X^{m-1} + \cdots + c_0 \in \mathbb{Z}[X]
>    $$
>
>    が存在して$f(\alpha) = 0$を満たすとき、$\alpha$を**代数的整数**（algebraic integer）という。$K$に属する代数的整数全体の集合
>
>    $$
>    \mathcal{O}_K := \{\alpha \in K : \alpha \text{ は代数的整数}\}
>    $$
>
>    を$K$の**整数環**（ring of integers）と呼ぶ。

定義 43.1 (2)で像$\mathbb{Q}[\alpha] := \operatorname{Im}(\operatorname{ev}_\alpha)$は$K$の部分環をなす。$d := \deg m_\alpha \ge 1$とおくと任意の$f(X) \in \mathbb{Q}[X]$は<!--ref:polynomial-rings#lem-27-2|第{n}章 補題 {n}.2-->[第27章 補題 27.2](./ch27-ideals-and-polynomial-rings.md#lem-27-2)<!--/ref--> (2)により$f = Q m_\alpha + R$（$\deg R < d$）と割れるため$f(\alpha) = R(\alpha)$となり、$1, \alpha, \dots, \alpha^{d-1}$が$\mathbb{Q}[\alpha]$を$\mathbb{Q}$上張る。また$\sum_{j=0}^{d-1} c_j \alpha^j = 0$（$c_j \in \mathbb{Q}$）なら$R_0(X) := \sum_{j=0}^{d-1} c_j X^j \in \ker(\operatorname{ev}_\alpha) = (m_\alpha)$かつ$\deg R_0 < d$ゆえ$R_0 = 0$であり、$(1, \alpha, \dots, \alpha^{d-1})$は$\mathbb{Q}[\alpha]$の$\mathbb{Q}$-基底（$\dim_{\mathbb{Q}} \mathbb{Q}[\alpha] = d$）である。

$\mathbb{Q}$上有限次元の整域では非零元$y \ne 0$の左乗法$x \mapsto yx$が単射ゆえ全射となり逆元が存在する。よって$\mathbb{Q}[\alpha]$は$\alpha$を含む最小の部分体$\mathbb{Q}(\alpha)$に一致し、<!--ref:polynomial-rings#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-ideals-and-polynomial-rings.md#prop-27-1)<!--/ref--> (1)と<!--ref:polynomial-rings#thm-27-1|定理 {n}.1-->[定理 27.1](./ch27-ideals-and-polynomial-rings.md#thm-27-1)<!--/ref--> (1)より$\mathbb{Q}[\alpha] \cong \mathbb{Q}[X]/(m_\alpha(X))$が体となるため、$m_\alpha(X)$は$\mathbb{Q}[X]$で既約である<!--mn:mn-43-1-->。

::: margin mn-43-1 | 最小多項式の性質 | $m_\alpha(X)$は$\mathbb{Q}[X]$で既約である
行列の最小多項式は可約になり得ますが、体の元の最小多項式（定義 43.1 (2)）は$\mathbb{Q}[\alpha] = \mathbb{Q}(\alpha)$が体になるため常に$\mathbb{Q}[X]$上既約です。また$\ker(\operatorname{ev}_\alpha) = (m_\alpha(X))$より、$g \in \mathbb{Q}[X]$について$g(\alpha) = 0 \iff m_\alpha(X) \mid g(X)$が成り立ちます。
:::

<a id="lem-43-1"></a>
> **補題 43.1（行列式トリック・代数的整数の環閉性と最小多項式の整性）**
> $K$を拡大次数$n = [K : \mathbb{Q}]$の代数体とする。
>
> 1. **有限生成$\mathbb{Z}$加群による特徴づけ（行列式トリック）**
>    元$\alpha \in K$について、次の$2$条件は同値である。
>    - (a) $\alpha \in \mathcal{O}_K$。
>    - (b) すべてが$0$ではない有限個の元$v_1, \dots, v_m \in K$（$\mathbb{Q}$上線形独立である必要はない）の整数係数一次結合全体$M := \mathbb{Z}v_1 + \cdots + \mathbb{Z}v_m \ne \{0\}$が存在して、$\alpha M \subseteq M$を満たす。
> 2. **環閉性・有理数のうちの代数的整数と分母払い**
>    $\mathcal{O}_K$は$K$の部分環（整域）であり、$\mathcal{O}_K \cap \mathbb{Q} = \mathbb{Z}$が成り立つ。さらに任意の$\beta \in K$に対し、ある$c \in \mathbb{N}$が存在して$c\beta \in \mathcal{O}_K$となる（とくに$\operatorname{Frac}(\mathcal{O}_K) = K$）。
> 3. **モニック版ガウスの補題と最小多項式判定**
>    モニック多項式$f(X) \in \mathbb{Z}[X]$がモニック多項式$g(X), h(X) \in \mathbb{Q}[X]$の積$f(X) = g(X)h(X)$に分解するならば、$g(X), h(X) \in \mathbb{Z}[X]$である。したがって任意の$\alpha \in K$に対して
>
>    $$
>    \alpha \in \mathcal{O}_K \iff m_\alpha(X) \in \mathbb{Z}[X]
>    $$
>
>    が成り立つ。

**証明.** **(1) (a) $\implies$ (b)**
$\alpha \in \mathcal{O}_K$ならある$X^m + c_{m-1}X^{m-1} + \cdots + c_0 \in \mathbb{Z}[X]$（$m \ge 1$）で$\alpha^m = -\sum_{j=0}^{m-1} c_j \alpha^j$となる。$v_j := \alpha^{j-1}$（$1 \le j \le m$）とおけば$v_1 = 1 \ne 0$ゆえ$M := \mathbb{Z}v_1 + \cdots + \mathbb{Z}v_m \ne \{0\}$であり、$\alpha v_j = v_{j+1} \in M$（$1 \le j < m$）かつ$\alpha v_m = \alpha^m \in M$から$\alpha M \subseteq M$を得る。

**(b) $\implies$ (a)**
$M = \mathbb{Z}v_1 + \cdots + \mathbb{Z}v_m \ne \{0\}$が$\alpha M \subseteq M$を満たすとき、各$\alpha v_i \in M$からある整数行列$A = (a_{ij}) \in M_m(\mathbb{Z})$が存在して

$$
\alpha v_i = \sum_{j=1}^m a_{ij} v_j \qquad (1 \le i \le m)
$$

と書ける。$B := \alpha I_m - A \in M_m(K)$と列ベクトル$\mathbf{v} := {}^t(v_1, \dots, v_m) \in K^m$とおけば$B\mathbf{v} = \mathbf{0}$である。$B$の余因子行列$\widetilde{B} \in M_m(K)$を左から掛けると恒等式$\widetilde{B}B = (\det B)I_m$より

$$
(\det B)\mathbf{v} = \widetilde{B}(B\mathbf{v}) = \mathbf{0}
$$

となる（$v_1, \dots, v_m$が線形従属でも成り立つ）。$M \ne \{0\}$ゆえある成分$v_{j_0} \ne 0$が存在し、$(\det B)v_{j_0} = 0$を$v_{j_0}$で割って$\det(\alpha I_m - A) = \det B = 0$を得る。特性多項式$f(X) := \det(X I_m - A) \in \mathbb{Z}[X]$はモニックで$f(\alpha) = 0$を満たすから、$\alpha \in \mathcal{O}_K$を得る<!--mn:mn-43-2-->。

::: margin mn-43-2 | 基底を選ばない利点 | $\alpha \in \mathcal{O}_K$を得る
行列式トリックでは生成元$v_1, \dots, v_m$に線形独立性を課さないため、次に使う積の族が一次従属でもそのまま行列$A$を組んで環閉性を導けます。
:::

**(2)**
$0, 1 \in \mathcal{O}_K$は$X = 0,\ X - 1 = 0$より明らかである。任意の$\alpha, \beta \in \mathcal{O}_K$に対し、それぞれのモニック整数係数多項式の次数$r, s \ge 1$を用いて

$$
M := \sum_{i=0}^{r-1}\sum_{j=0}^{s-1} \mathbb{Z}\,\alpha^i\beta^j \subseteq K
$$

と定めると、$1 \in M$ゆえ$M \ne \{0\}$であり、$\alpha^r$と$\beta^s$がそれぞれ下位の冪$1, \dots, \alpha^{r-1}$および$1, \dots, \beta^{s-1}$の整数係数一次結合に戻ることから$\alpha M \subseteq M$かつ$\beta M \subseteq M$が成り立つ。よって$(\alpha \pm \beta)M \subseteq M$、$(\alpha\beta)M \subseteq M$となり、(1)から$\alpha \pm \beta,\ \alpha\beta \in \mathcal{O}_K$、すなわち$\mathcal{O}_K$は$K$の部分環（整域）である（たとえば$\alpha = \sqrt{2},\ \beta = \sqrt{3}$では$M = \mathbb{Z} + \mathbb{Z}\sqrt{2} + \mathbb{Z}\sqrt{3} + \mathbb{Z}\sqrt{6}$が$\alpha + \beta$倍で閉じるため、消去計算なしに$\sqrt{2} + \sqrt{3} \in \mathcal{O}_K$を得る）。

次に$q = a/b \in \mathcal{O}_K \cap \mathbb{Q}$（$a \in \mathbb{Z},\ b \in \mathbb{N},\ \gcd(a, b) = 1$）をとると、ある$c_0, \dots, c_{m-1} \in \mathbb{Z}$で$(a/b)^m + c_{m-1}(a/b)^{m-1} + \cdots + c_0 = 0$、すなわち$a^m = -b(c_{m-1}a^{m-1} + \cdots + c_0 b^{m-1})$が成り立つ。もし$b > 1$なら素因数$p \mid b$が$a^m$を割り切り、<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref--> (2)より$p \mid a$となって$\gcd(a, b) = 1$に反する。よって$b = 1$であり、$\mathbb{Z} \subseteq \mathcal{O}_K$と合わせて$\mathcal{O}_K \cap \mathbb{Q} = \mathbb{Z}$を得る。

さらに任意の$\beta \in K$に対し、最小多項式$m_\beta(X) = X^d + \sum_{j=0}^{d-1} b_j X^j \in \mathbb{Q}[X]$（$d \ge 1$）の係数$b_j$の分母の公倍数$c \in \mathbb{N}$を選ぶと、全$0 \le j < d$で$c b_j \in \mathbb{Z}$となる。$m_\beta(\beta) = 0$に$c^d$を掛けて

$$
(c\beta)^d + \sum_{j=0}^{d-1} c^{d-j} b_j (c\beta)^j = 0
$$

を得、$c^{d-j} b_j = c^{d-1-j}(c b_j) \in \mathbb{Z}$ゆえ$c\beta \in \mathcal{O}_K$、従って$\beta = (c\beta)/c \in \operatorname{Frac}(\mathcal{O}_K)$から$\operatorname{Frac}(\mathcal{O}_K) = K$である。

**(3)**
モニック$f \in \mathbb{Z}[X]$がモニック$g, h \in \mathbb{Q}[X]$の積$f = gh$に分解したとする。$g, h$の係数の分母の最小公倍数$a, b \in \mathbb{N}$をとると、$\widetilde{g} := a g \in \mathbb{Z}[X]$と$\widetilde{h} := b h \in \mathbb{Z}[X]$を得る。$\widetilde{g}$の最高次係数は$a$ゆえ、もし素数$p$が$\widetilde{g}$の全係数を割るなら$p \mid a$となり$(a/p)g \in \mathbb{Z}[X]$が$a$の最小性に反する（$\widetilde{h}$も同様）。

$ab f = \widetilde{g}\widetilde{h}$において、もし$ab > 1$なら素因数$p \mid ab$に対し還元準同型$\pi_p\colon \mathbb{Z}[X] \to \mathbb{F}_p[X]$を適用すると$\pi_p(ab f) = 0$の一方$\pi_p(\widetilde{g}), \pi_p(\widetilde{h}) \ne 0$となり、<!--ref:polynomial-rings#lem-27-2|第{n}章 補題 {n}.2-->[第27章 補題 27.2](./ch27-ideals-and-polynomial-rings.md#lem-27-2)<!--/ref--> (1)の整域性に反する。よって$ab = 1$（$a = b = 1$）、すなわち$g, h \in \mathbb{Z}[X]$である。

後半は、$m_\alpha \in \mathbb{Z}[X] \implies \alpha \in \mathcal{O}_K$が定義から明らか。逆に$\alpha \in \mathcal{O}_K$ならあるモニック$f \in \mathbb{Z}[X]$で$f(\alpha) = 0$、よって$f \in (m_\alpha)$となり$\mathbb{Q}[X]$で$f = m_\alpha q$（$q$もモニック）と書けるから前半より$m_\alpha \in \mathbb{Z}[X]$を得る。$\blacksquare$

---

<a id="sec-43-2"></a>
## §43.2 トレース・ノルム・判別式と整基底

::: prereq
### 環と体の標数 | <!--ref:finite-fields#prop-28-1|第{n}章 §{n}.1 命題 {n}.1-->[第28章 §28.1 命題 28.1](./ch28-polynomial-rings-and-finite-fields.md#prop-28-1)<!--/ref-->
体$K$の標数$\operatorname{char}(K)$の定義（$\mathbb{Q}$を含む代数体では$\operatorname{char}(K) = 0$）。

### 代数体・最小多項式と代数的整数の環閉性 | <!--ref:number-fields#def-43-1|§{n}.1 定義 {n}.1-->[§43.1 定義 43.1](#def-43-1)<!--/ref-->・<!--ref:number-fields#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref-->
拡大次数$n = [K : \mathbb{Q}]$、最小多項式$m_\alpha(X)$の既約性、$\mathcal{O}_K$の環閉性、$\alpha \in \mathcal{O}_K \iff m_\alpha \in \mathbb{Z}[X]$、分母払い。
:::

次に整数環$\mathcal{O}_K$が有理整数環$\mathbb{Z}$と同様に階数$n = [K : \mathbb{Q}]$の自由アーベル群をなすかを調べるため、左乗法の跡と行列式による**トレース**、**ノルム**、**判別式**を導入する。

たとえば$K = \mathbb{Q}(i)$の基底$(1, i)$上で元$\alpha = a + bi$の左乗法$L_\alpha(x) := \alpha x$を調べると、$L_\alpha(1) = a + bi$、$L_\alpha(i) = -b + ai$から表現行列は

$$
M_\alpha = \begin{pmatrix} a & -b \\ b & a \end{pmatrix}
$$

となり、跡$2a$と行列式$a^2 + b^2$は$\alpha \in \mathbb{Z}[i]$で整数をとる。また$\operatorname{Tr}(1) = 2,\ \operatorname{Tr}(i) = 0,\ \operatorname{Tr}(i^2) = -2$から判別式$\det\begin{pmatrix} 2 & 0 \\ 0 & -2 \end{pmatrix} = -4$を得る。これを一般の$n$次代数体へ定式化しよう。

<a id="def-43-2"></a>
> **定義 43.2（トレース・ノルムと基底の判別式）**
> $K$を拡大次数$n = [K : \mathbb{Q}]$の代数体とする。
>
> 1. **トレースとノルム**
>    任意の$\alpha \in K$に対し、左乗法写像$L_\alpha\colon K \to K$（$L_\alpha(x) := \alpha x$）は$\mathbb{Q}$-線形写像である。$K$の任意の$\mathbb{Q}$-基底$(v_1, \dots, v_n)$に関する$L_\alpha$の表現行列を$M_\alpha \in M_n(\mathbb{Q})$（$\alpha v_j = \sum_{i=1}^n (M_\alpha)_{ij} v_i$）とおくとき、$\alpha$の**トレース**（trace）および**ノルム**（norm）を
>
>    $$
>    \begin{aligned}
>    \operatorname{Tr}_{K/\mathbb{Q}}(\alpha) &:= \operatorname{tr}(M_\alpha) \in \mathbb{Q}, \\
>    \mathrm{N}_{K/\mathbb{Q}}(\alpha) &:= \det(M_\alpha) \in \mathbb{Q}
>    \end{aligned}
>    $$
>
>    と定める（基底を取り替えても$M_\alpha$は$P^{-1}M_\alpha P$と相似変換されるため、基底の選び方に依らず一意に定まる）。文脈上$K$が明らかなときは$\operatorname{Tr}(\alpha),\ \mathrm{N}(\alpha)$と略記する。
> 2. **元の組の判別式**
>    組$(v_1, \dots, v_n) \in K^n$に対し、その**判別式**（discriminant）を
>
>    $$
>    \operatorname{disc}(v_1, \dots, v_n) := \det\Bigl(\operatorname{Tr}_{K/\mathbb{Q}}(v_i v_j)\Bigr)_{1 \le i, j \le n} \in \mathbb{Q}
>    $$
>
>    と定義する。

これらの基本性質と整基底の存在を示そう。

<a id="prop-43-1"></a>
> **命題 43.1（トレースとノルムの性質、整基底の存在）**
> $K$を拡大次数$n = [K : \mathbb{Q}]$の代数体とする。
>
> 1. **最小多項式表示・整数値性と単元判定**
>    $\operatorname{Tr}_{K/\mathbb{Q}}\colon K \to \mathbb{Q}$は$\mathbb{Q}$-線形で$\operatorname{Tr}_{K/\mathbb{Q}}(1) = n$を満たし、$\mathrm{N}_{K/\mathbb{Q}}\colon K \to \mathbb{Q}$は乗法的（$\mathrm{N}_{K/\mathbb{Q}}(\alpha\beta) = \mathrm{N}_{K/\mathbb{Q}}(\alpha)\mathrm{N}_{K/\mathbb{Q}}(\beta)$）で$c \in \mathbb{Q}$に対し$\mathrm{N}_{K/\mathbb{Q}}(c) = c^n$を満たす。また$\alpha \in K$の最小多項式を$m_\alpha(X) = X^d + \sum_{i=0}^{d-1} c_i X^i \in \mathbb{Q}[X]$とおくと、$d \mid n$（$r := n/d \in \mathbb{N}$）であり、
>
>    $$
>    \begin{aligned}
>    \operatorname{Tr}_{K/\mathbb{Q}}(\alpha) &= -r\,c_{d-1}, \\
>    \mathrm{N}_{K/\mathbb{Q}}(\alpha) &= (-1)^n c_0^r
>    \end{aligned}
>    $$
>
>    が成り立つ。とくに$\alpha \in \mathcal{O}_K$なら$\operatorname{Tr}_{K/\mathbb{Q}}(\alpha), \mathrm{N}_{K/\mathbb{Q}}(\alpha) \in \mathbb{Z}$であり、さらに$\alpha \in \mathcal{O}_K$について
>
>    $$
>    \alpha \in \mathcal{O}_K^\times \iff \mathrm{N}_{K/\mathbb{Q}}(\alpha) = \pm 1
>    $$
>
>    が成り立つ。
> 2. **トレース対の非退化性と判別式の変換則**
>    対称$\mathbb{Q}$-双線形形式$B(x, y) := \operatorname{Tr}_{K/\mathbb{Q}}(xy)$は$K$上非退化である（$x \in K \setminus \{0\}$に対し$B(x, y) \ne 0$なる$y \in K$が存在する）。よって$K$の任意の$\mathbb{Q}$-基底$(v_1, \dots, v_n)$で$\operatorname{disc}(v_1, \dots, v_n) \ne 0$であり、$w_j = \sum_{i=1}^n p_{ij} v_i$（$P = (p_{ij}) \in M_n(\mathbb{Q})$）と変換するとき
>
>    $$
>    \operatorname{disc}(w_1, \dots, w_n) = (\det P)^2\,\operatorname{disc}(v_1, \dots, v_n)
>    $$
>
>    が成り立つ。
> 3. **整基底と代数体の判別式$d_K$**
>    $\mathcal{O}_K$は加法群として階数$n$の自由アーベル群である。すなわち$\mathcal{O}_K = \mathbb{Z}\omega_1 \oplus \cdots \oplus \mathbb{Z}\omega_n$を満たす組$(\omega_1, \dots, \omega_n) \in \mathcal{O}_K^n$（$K$の**整基底** integral basis）が存在し、
>
>    $$
>    d_K := \operatorname{disc}(\omega_1, \dots, \omega_n) \in \mathbb{Z} \setminus \{0\}
>    $$
>
>    は整基底の選び方に依らず一意に定まる。これを$K$の**判別式**（discriminant）という。

**証明.** **(1)**
$L_{\alpha + \beta} = L_\alpha + L_\beta$、$L_{c\alpha} = c L_\alpha$（$c \in \mathbb{Q}$）、$L_{\alpha\beta} = L_\alpha \circ L_\beta$であり、また$c \in \mathbb{Q}$に対し$L_c$は恒等写像$\operatorname{id}_K$の$c$倍であるため、表現行列はそれぞれ$M_{\alpha+\beta} = M_\alpha + M_\beta$、$M_{c\alpha} = c M_\alpha$、$M_{\alpha\beta} = M_\alpha M_\beta$、$M_c = c I_n$となる。よって$\operatorname{Tr}$の$\mathbb{Q}$-線形性と$\operatorname{Tr}(1) = n$、および$\mathrm{N}$の乗法性と$\mathrm{N}(c) = c^n$が従う。

次に$\alpha \in K$をとり、部分体$F := \mathbb{Q}(\alpha) \subseteq K$を考える。$F$は<!--ref:number-fields#sec-43-1|§{n}.1-->[§43.1](#sec-43-1)<!--/ref-->より$\mathbb{Q}$-基底$(1, \alpha, \dots, \alpha^{d-1})$（$d = \deg m_\alpha$）をもち、$K$は$F$上有限次元ゆえ$F$-基底$(w_1, \dots, w_r)$（$r := \dim_F K \ge 1$）をとれる。任意の$x \in K$は$F$-基底で一意に表され、その各係数も$F$の$\mathbb{Q}$-基底で一意に展開されるから、$x = \sum_{j=1}^r \sum_{i=0}^{d-1} a_{ij}(\alpha^i w_j)$（$a_{ij} \in \mathbb{Q}$）の展開も一意である。よって積の族$\{\alpha^i w_j : 0 \le i \le d - 1,\ 1 \le j \le r\}$は$K$の$\mathbb{Q}$-基底をなし、$n = dr$すなわち$d \mid n$を得る。

この基底を$j = 1, \dots, r$ごとのブロック$(w_j, \alpha w_j, \dots, \alpha^{d-1} w_j)$の順に並べる。$\alpha(\alpha^i w_j) = \alpha^{i+1} w_j$（$0 \le i < d - 1$）および$\alpha(\alpha^{d-1} w_j) = -\bigl(\sum_{i=0}^{d-1} c_i \alpha^i\bigr)w_j$より、$M_\alpha$は$d = 1$なら$(-c_0)$、$d \ge 2$なら$d \times d$同伴行列

$$
C(m_\alpha) := \begin{pmatrix}
0 & 0 & \cdots & 0 & -c_0 \\
1 & 0 & \cdots & 0 & -c_1 \\
0 & 1 & \cdots & 0 & \vdots \\
\vdots & \vdots & \ddots & \vdots & \vdots \\
0 & 0 & \cdots & 1 & -c_{d-1}
\end{pmatrix}
$$

を対角線上に$r$個並べたブロック対角行列になる。

対角和から$\operatorname{Tr}(\alpha) = -r c_{d-1}$を得る。また$C(m_\alpha)$の第$1$行に関する余因子展開（$d \ge 2$では第$(1, d)$成分$-c_0$の小行列式$\det I_{d-1} = 1$に符号$(-1)^{1+d}$が付く）より$\det C(m_\alpha) = (-1)^d c_0$ゆえ、

$$
\mathrm{N}(\alpha) = \bigl((-1)^d c_0\bigr)^r = (-1)^{dr} c_0^r = (-1)^n c_0^r
$$

となる。とくに$\alpha \in \mathcal{O}_K$なら<!--ref:number-fields#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (3)より$m_\alpha \in \mathbb{Z}[X]$ゆえ$c_{d-1}, c_0 \in \mathbb{Z}$、従って$\operatorname{Tr}(\alpha), \mathrm{N}(\alpha) \in \mathbb{Z}$である。

単元判定について、$\alpha \in \mathcal{O}_K^\times$なら$\alpha\beta = 1$なる$\beta \in \mathcal{O}_K$に対し$\mathrm{N}(\alpha)\mathrm{N}(\beta) = 1$（ともに整数）から$\mathrm{N}(\alpha) = \pm 1$を得る。逆に$\alpha \in \mathcal{O}_K$で$\mathrm{N}(\alpha) = \pm 1$なら$c_0^r = \pm 1$かつ$c_0 \in \mathbb{Z}$ゆえ$c_0 = \pm 1$。$m_\alpha(X) = X g(X) + c_0$（$g \in \mathbb{Z}[X]$；$d = 1$では$g = 1$）とおくと$m_\alpha(\alpha) = 0$から

$$
\alpha\bigl(-c_0\,g(\alpha)\bigr) = c_0^2 = 1
$$

となり、$-c_0 g(\alpha) \in \mathcal{O}_K$ゆえ$\alpha \in \mathcal{O}_K^\times$である。

**(2)**
任意の$x \in K \setminus \{0\}$に$y := x^{-1} \in K$をとると、標数$0$より$B(x, x^{-1}) = \operatorname{Tr}(1) = n \ne 0$となるため、双線形形式$B$は非退化である<!--mn:mn-43-3-->。

::: margin mn-43-3 | 簡潔な非退化性証明 | 双線形形式$B$は非退化である
標数$p > 0$の体拡大では$p \mid n$のとき$\operatorname{Tr}(1) = n \cdot 1 = 0$となるため、$y = x^{-1}$をとる同じ方法は使えません。標数$0$の代数体では$n \ne 0$から直ちに非退化性が従います。
:::

$\mathbb{Q}$-基底$(v_1, \dots, v_n)$に対する行列$T_v := \bigl(\operatorname{Tr}(v_i v_j)\bigr)$が$T_v \mathbf{c} = \mathbf{0}$（$\mathbf{c} = {}^t(c_1, \dots, c_n) \in \mathbb{Q}^n$）を満たせば、$x := \sum_{j=1}^n c_j v_j$は全$i$で$\operatorname{Tr}(v_i x) = 0$、線形性より全$y \in K$で$\operatorname{Tr}(yx) = 0$となる。非退化性から$x = 0$、基底の独立性から$\mathbf{c} = \mathbf{0}$ゆえ$T_v$は正則（$\operatorname{disc}(v_1, \dots, v_n) = \det T_v \ne 0$）である。さらに$w_j = \sum_{i=1}^n p_{ij} v_i$では

$$
\begin{aligned}
(T_w)_{kl} = \operatorname{Tr}(w_k w_l)
&= \sum_{i, j} p_{ik} \operatorname{Tr}(v_i v_j) p_{jl} \\
&= ({}^t P T_v P)_{kl}
\end{aligned}
$$

すなわち$T_w = {}^t P T_v P$ゆえ、$\det T_w = (\det P)^2 \det T_v$を得る。

**(3)**
$K$の$\mathbb{Q}$-基底をとり<!--ref:number-fields#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (2)で分母を払えば、$\mathcal{O}_K$に属する$\mathbb{Q}$-基底$e_1, \dots, e_n \in \mathcal{O}_K$を得る。$L := \bigoplus_{j=1}^n \mathbb{Z}e_j \subseteq \mathcal{O}_K$とおく。

(2)より正則な$T_e$の逆行列$U = (u_{kj}) := T_e^{-1} \in M_n(\mathbb{Q})$で双対基底$e_j^* := \sum_{k=1}^n u_{kj} e_k \in K$を定めると、$\operatorname{Tr}(e_i e_j^*) = (T_e U)_{ij} = \delta_{ij}$を満たす。任意の$\alpha \in \mathcal{O}_K$を$\alpha = \sum_{j=1}^n a_j e_j^*$（$a_j \in \mathbb{Q}$）と展開すれば、$e_i \alpha \in \mathcal{O}_K$と(1)より

$$
a_i = \sum_{j=1}^n a_j \operatorname{Tr}(e_i e_j^*) = \operatorname{Tr}(e_i \alpha) \in \mathbb{Z}
$$

となり、$L \subseteq \mathcal{O}_K \subseteq L^* := \bigoplus_{j=1}^n \mathbb{Z}e_j^*$で挟まれる。

ここで「階数$m$の自由アーベル群$F_m = \bigoplus_{j=1}^m \mathbb{Z}f_j$の任意の部分群$H \subseteq F_m$は階数$k \le m$の自由アーベル群である」ことを$m$の帰納法で示す。$m = 0$は$H = \{0\}$（階数$0$）で自明。$m \ge 1$とし第$m$座標射影$\pi_m\colon F_m \to \mathbb{Z}$をとると、$\pi_m(H) = \{0\}$なら$H \subseteq \ker\pi_m = \bigoplus_{j=1}^{m-1} \mathbb{Z}f_j$に帰納法の仮定が使える。$\pi_m(H) = d\mathbb{Z}$（$d \in \mathbb{N}$）なら$\pi_m(h_0) = d$なる$h_0 \in H$をとれば、任意の$h \in H$で$\pi_m(h) = qd$（$q \in \mathbb{Z}$）として$h - qh_0 \in H \cap \ker\pi_m$と一意に書け、$H = (H \cap \ker\pi_m) \oplus \mathbb{Z}h_0$から$H \cap \ker\pi_m$の階数$k' \le m - 1$の基底に$h_0$を加えて階数$k' + 1 \le m$の基底を得る。

$H = \mathcal{O}_K \subseteq L^* \cong \mathbb{Z}^n$に適用すると$\mathcal{O}_K = \bigoplus_{j=1}^k \mathbb{Z}\omega_j$（$k \le n$）となるが、$k < n$なら$L$の$\mathbb{Q}$-線形独立な$n$元が$k$個の$\omega_j$で表されて矛盾する。よって$k = n$となり整基底$(\omega_1, \dots, \omega_n)$が存在する。

$2$つの整基底$(\omega_j)$と$(\omega_j')$は$\omega_j' = \sum_{i=1}^n p_{ij}\omega_i$なる$P \in M_n(\mathbb{Z})$と逆変換$Q \in M_n(\mathbb{Z})$（$PQ = I_n$）で結ばれ、$\det P = \pm 1$ゆえ(2)より$\operatorname{disc}(\omega_1', \dots, \omega_n') = \operatorname{disc}(\omega_1, \dots, \omega_n)$となる。また$\omega_i\omega_j \in \mathcal{O}_K$と(1)より$\operatorname{Tr}(\omega_i\omega_j) \in \mathbb{Z}$、かつ$(\omega_1, \dots, \omega_n)$は$L$を含む$\mathcal{O}_K$を生成して$K$を$\mathbb{Q}$上張る$n$元の$\mathbb{Q}$-基底ゆえ、(2)より$d_K \in \mathbb{Z} \setminus \{0\}$を得る。$\blacksquare$

$K$の$\mathbb{Q}$-基底をなす$v_1, \dots, v_n \in \mathcal{O}_K$を整基底$(\omega_1, \dots, \omega_n)$で$v_i = \sum_{j=1}^n p_{ji}\omega_j$（$P = (p_{ji}) \in M_n(\mathbb{Z})$）と表すと、$\operatorname{disc}(v_1, \dots, v_n) = (\det P)^2 d_K$は$(v_1, \dots, v_n)$が整基底か否かの判定を与える。この判別式が無平方なら$\det P = \pm 1$に限られ、余因子行列より$P^{-1} \in M_n(\mathbb{Z})$となるから$(v_1, \dots, v_n)$は整基底である。一方、平方因子を含むときは真の部分群にとどまる余地があり、次節の$2$次体のように半整数の有無を直接調べる。

---

<a id="sec-43-3"></a>
## §43.3 2次体の整数環と基本判別式

::: prereq
### ユークリッドの補題と無平方整数 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->・<!--ref:arithmetic-abel#def-2-2|§{n}.2 定義 {n}.2-->[§2.2 定義 2.2](./ch02-arithmetic-and-abel-summation.md#def-2-2)<!--/ref-->
素数に関するユークリッドの補題と、$1$より大きい平方数で割り切れない無平方整数の定義。

### 原始実奇指標$\chi_{-d}$ | <!--ref:gauss-sums-functional-eq#cor-41-1|第{n}章 系 {n}.1-->[第41章 系 41.1](./ch41-gauss-sums-and-functional-equation.md#cor-41-1)<!--/ref-->
素数$d \equiv 7 \pmod 8$に付随する原始実奇指標$\chi_{-d}$。

### 多項式の既約性と最小多項式の整性 | <!--ref:polynomial-rings#lem-27-2|第{n}章 §{n}.3 補題 {n}.2-->[第27章 §27.3 補題 27.2](./ch27-ideals-and-polynomial-rings.md#lem-27-2)<!--/ref-->・<!--ref:number-fields#lem-43-1|§{n}.1 補題 {n}.1-->[§43.1 補題 43.1](#lem-43-1)<!--/ref-->
多項式の既約性判定、$\mathcal{O}_K \cap \mathbb{Q} = \mathbb{Z}$、および$\alpha \in \mathcal{O}_K \iff m_\alpha(X) \in \mathbb{Z}[X]$。

### トレース・ノルムと整基底・判別式 | <!--ref:number-fields#def-43-2|§{n}.2 定義 {n}.2-->[§43.2 定義 43.2](#def-43-2)<!--/ref-->・<!--ref:number-fields#prop-43-1|命題 {n}.1-->[命題 43.1](#prop-43-1)<!--/ref-->
トレース・ノルムの整数値性と、整基底および体の判別式$d_K$。
:::

拡大次数$[K : \mathbb{Q}] = 2$の**$2$次体**では、整基底と判別式$d_K$をすべて具体的に決定できる。以下、非零整数$D \in \mathbb{Z} \setminus \{0\}$が**無平方**であるとは、$\lvert D\rvert$が無平方であること（どの素数$p$についても$p^2 \nmid D$；$D = -1$を含む）をいう。

任意の$2$次体$K$から$\alpha \in K \setminus \mathbb{Q}$をとると、<!--ref:number-fields#prop-43-1|命題 {n}.1-->[命題 43.1](#prop-43-1)<!--/ref--> (1)より$\deg m_\alpha \mid 2$かつ$\deg m_\alpha > 1$ゆえ$\deg m_\alpha = 2$で$K = \mathbb{Q}(\alpha)$となる。$m_\alpha(X) = X^2 + bX + c \in \mathbb{Q}[X]$の平方完成$(\alpha + b/2)^2 = (b^2 - 4c)/4$を既約分数$u/v$（$v \in \mathbb{N}$）と表すと、$\alpha \notin \mathbb{Q}$より$\alpha + b/2 \ne 0$ゆえ$u \ne 0$である。

非零整数$uv$から最大の正の平方因子$s^2$を括り出して$D := uv/s^2 \in \mathbb{Z} \setminus \{0\}$とおけば$D$は無平方整数、$\gamma := \frac{v(\alpha + b/2)}{s} \in K$は$\gamma^2 = D$を満たし、$\gamma \notin \mathbb{Q}$より$D \ne 1$である。$\mathbb{C}$内で$D > 0$なら$\sqrt{D} > 0$、$D < 0$なら$\sqrt{D} := i\sqrt{\lvert D\rvert}$と選べば、$K = \mathbb{Q}(\gamma)$は$\gamma \mapsto \sqrt{D}$によって$\mathbb{Q}(\sqrt{D})$と同型になる。

たとえば$D = -1$の$\mathbb{Q}(i)$では$\frac{1 + i}{2}$の最小多項式が$X^2 - X + \frac{1}{2}$で$\mathcal{O}_K$に入らないのに対し、$D = -3$の$\mathbb{Q}(\sqrt{-3})$では$\frac{1 + i\sqrt{3}}{2}$が$X^2 - X + 1 = 0$を満たし、$D = 5$の$\mathbb{Q}(\sqrt{5})$でも$\frac{1 + \sqrt{5}}{2}$が$X^2 - X - 1 = 0$を満たして$\mathcal{O}_K$に入る。この違いは$D \bmod 4$から生じる（$D$は無平方ゆえ$D \equiv 1, 2, 3 \pmod 4$）。この分岐を捉えるため、**基本判別式$\Delta$**を定義しよう。

<a id="def-43-3"></a>
> **定義 43.3（2次体・実2次体と虚2次体・基本判別式$\Delta$）**
> $D \in \mathbb{Z} \setminus \{0, 1\}$を無平方整数とする。
>
> 1. **2次体の分類**
>    体$K := \mathbb{Q}(\sqrt{D}) = \{r + s\sqrt{D} : r, s \in \mathbb{Q}\}$を**$2$次体**（quadratic field）といい、$D > 0$のとき**実$2$次体**（real quadratic field）、$D < 0$のとき**虚$2$次体**（imaginary quadratic field）と呼ぶ。
> 2. **基本判別式$\Delta$**
>    $2$次体$K = \mathbb{Q}(\sqrt{D})$の**基本判別式**（fundamental discriminant）$\Delta \in \mathbb{Z}$を
>
>    $$
>    \Delta := \begin{cases}
>    D & (D \equiv 1 \pmod 4), \\
>    4D & (D \equiv 2, 3 \pmod 4)
>    \end{cases}
>    $$
>
>    と定める。

$D \equiv 2, 3 \pmod 4$では$\Delta = 4D$となるため、無平方整数$D$と基本判別式$\Delta$は別記号で区別する<!--mn:mn-43-4-->。

::: margin mn-43-4 | 基本判別式と無平方数 | 無平方整数$D$と基本判別式$\Delta$は別記号で区別する
$D = -3$（$\Delta = -3$）や$D = 5$（$\Delta = 5$）のように$D \equiv 1 \pmod 4$では$\Delta = D$ですが、$D = -1$（$\Delta = -4$）、$D = -5$（$\Delta = -20$）、$D = 2$（$\Delta = 8$）など$D \equiv 2, 3 \pmod 4$では$\Delta = 4D$となります。<!--ch:dirichlet-grh-->[第42章](./ch42-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の素数$d \equiv 7 \pmod 8$では$D = -d \equiv 1 \pmod 4$ゆえ$\Delta = -d$です。
:::

<a id="thm-43-1"></a>
> **定理 43.1（2次体$\mathbb{Q}(\sqrt{D})$の整基底と判別式$d_K = \Delta$の決定）**
> $D \in \mathbb{Z} \setminus \{0, 1\}$を無平方整数とし、$K := \mathbb{Q}(\sqrt{D})$とおく。
>
> 1. **共役自己同型・トレース・ノルムと整性判定**
>    多項式$X^2 - D \in \mathbb{Q}[X]$は既約で$[K : \mathbb{Q}] = 2$であり、$\sigma(r + s\sqrt{D}) := r - s\sqrt{D}$（$r, s \in \mathbb{Q}$）は$\mathbb{Q}$を固定する$K$の体自己同型である。任意の$\alpha = r + s\sqrt{D} \in K$に対し
>
>    $$
>    \begin{aligned}
>    \operatorname{Tr}_{K/\mathbb{Q}}(\alpha) &= \alpha + \sigma(\alpha) = 2r, \\
>    \mathrm{N}_{K/\mathbb{Q}}(\alpha) &= \alpha\,\sigma(\alpha) = r^2 - D s^2
>    \end{aligned}
>    $$
>
>    が成り立ち、$\alpha \in \mathcal{O}_K$の必要十分条件は
>
>    $$
>    2r \in \mathbb{Z} \quad \text{かつ} \quad r^2 - D s^2 \in \mathbb{Z}
>    $$
>
>    である。
> 2. **整基底と判別式の一致**
>    $D \bmod 4$に応じて元$\omega \in K$を
>
>    $$
>    \omega := \begin{cases}
>    \dfrac{1 + \sqrt{D}}{2} & (D \equiv 1 \pmod 4), \\[1.4ex]
>    \sqrt{D} & (D \equiv 2, 3 \pmod 4)
>    \end{cases}
>    $$
>
>    と定めると、$(1, \omega)$は$K$の整基底をなす：
>
>    $$
>    \mathcal{O}_K = \mathbb{Z}[\omega] = \mathbb{Z} \oplus \mathbb{Z}\omega = \{a + b\omega : a, b \in \mathbb{Z}\}.
>    $$
>
>    また$K$の判別式$d_K$は基本判別式$\Delta$に一致する：$d_K = \Delta$。

**証明.** **(1)**
モニック多項式$X^2 - D \in \mathbb{Z}[X]$が有理根$a \in \mathbb{Q}$をもてば<!--ref:number-fields#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (2)より$a \in \mathbb{Z}$かつ$D = a^2$となるが、$D \in \mathbb{Z} \setminus \{0, 1\}$は無平方ゆえ平方数になり得ない。よって<!--ref:polynomial-rings#lem-27-2|第{n}章 補題 {n}.2-->[第27章 補題 27.2](./ch27-ideals-and-polynomial-rings.md#lem-27-2)<!--/ref--> (2)より$X^2 - D$は$\mathbb{Q}[X]$で既約であり、$(1, \sqrt{D})$は$K$の$\mathbb{Q}$-基底をなして$[K : \mathbb{Q}] = 2$となる。また基底$(1, \sqrt{D})$上の計算から$\sigma$が$\sigma \circ \sigma = \operatorname{id}_K$を満たす体自己同型であることも従う。

$\alpha = r + s\sqrt{D}$について$\alpha \cdot 1 = r + s\sqrt{D}$、$\alpha \cdot \sqrt{D} = Ds + r\sqrt{D}$より、$(1, \sqrt{D})$に関する左乗法行列は

$$
M_\alpha = \begin{pmatrix} r & Ds \\ s & r \end{pmatrix}
$$

となり、$\operatorname{Tr}(\alpha) = 2r = \alpha + \sigma(\alpha)$および$\mathrm{N}(\alpha) = r^2 - Ds^2 = \alpha\,\sigma(\alpha)$を得る。$\alpha \in \mathcal{O}_K$なら<!--ref:number-fields#prop-43-1|命題 {n}.1-->[命題 43.1](#prop-43-1)<!--/ref--> (1)より$2r, r^2 - Ds^2 \in \mathbb{Z}$である。逆に$2r \in \mathbb{Z}$かつ$r^2 - Ds^2 \in \mathbb{Z}$なら$\alpha$はモニック多項式

$$
(X - \alpha)\bigl(X - \sigma(\alpha)\bigr) = X^2 - 2r X + (r^2 - Ds^2) \in \mathbb{Z}[X]
$$

の根ゆえ$\alpha \in \mathcal{O}_K$である（$3$次以上の体ではトレースとノルムの整性だけでは$\mathcal{O}_K$に入るとは限らない；反例は<!--ex:number-fields#exr-43-1|問題 {n}.1-->[問題 43.1](../exercises/ex43.md#exr-43-1)<!--/ex--> (2)で扱う）。

**(2)**
どちらの場合も$\sqrt{D} \notin \mathbb{Q}$より$(1, \omega)$は$\mathbb{Q}$上一次独立で$\mathbb{Z} + \mathbb{Z}\omega = \mathbb{Z} \oplus \mathbb{Z}\omega$をなす。また$D \equiv 2, 3 \pmod 4$なら$\omega^2 - D = 0$、$D \equiv 1 \pmod 4$なら$\omega^2 - \omega - \frac{D - 1}{4} = 0$（$D \equiv 1 \pmod 4$より定数項は整数）を満たすから$\omega \in \mathcal{O}_K$であり、環閉性より$\mathbb{Z}[\omega] = \mathbb{Z} \oplus \mathbb{Z}\omega \subseteq \mathcal{O}_K$が成り立つ。

逆に$\alpha = r + s\sqrt{D} \in \mathcal{O}_K$をとると、(1)より$u := 2r \in \mathbb{Z}$かつ$m := r^2 - Ds^2 \in \mathbb{Z}$、すなわち$D(2s)^2 = u^2 - 4m \in \mathbb{Z}$である。有理数$2s$を既約分数$v/w$（$v \in \mathbb{Z},\ w \in \mathbb{N},\ \gcd(v, w) = 1$）と書くと$D v^2 = (u^2 - 4m)w^2$となる。もし$w > 1$なら素因数$p \mid w$に対し$p^2 \mid D v^2$かつ$p \nmid v$ゆえ<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref--> (2)から$p^2 \mid D$となり無平方性に反する。よって$w = 1$、すなわち$v := 2s \in \mathbb{Z}$であり、

$$
u^2 - D v^2 = 4m \equiv 0 \pmod 4
$$

が従う。整数の平方は法$4$で$0$または$1$のみをとるため、$D \bmod 4$で分ける。

- **$D \equiv 2, 3 \pmod 4$の場合**
  $v$が奇数なら$u^2 \equiv D \equiv 2 \text{ または } 3 \pmod 4$となり矛盾するから$v$は偶数であり、$u^2 = Dv^2 + 4m \equiv 0 \pmod 4$より$u$も偶数になる。よって$a := u/2 \in \mathbb{Z},\ b := v/2 \in \mathbb{Z}$とおけて$\alpha = a + b\omega \in \mathbb{Z} \oplus \mathbb{Z}\omega$となる。このとき$\operatorname{Tr}(1) = 2$、$\operatorname{Tr}(\omega) = 0$、$\operatorname{Tr}(\omega^2) = \operatorname{Tr}(D) = 2D$より

  $$
  d_K = \operatorname{disc}(1, \sqrt{D}) = \det\begin{pmatrix} 2 & 0 \\ 0 & 2D \end{pmatrix} = 4D = \Delta
  $$

  を得る。
- **$D \equiv 1 \pmod 4$の場合**
  $u^2 \equiv v^2 \pmod 4$より$u$と$v$の偶奇は一致する（$u \equiv v \pmod 2$）。そこで$a := \frac{u - v}{2} \in \mathbb{Z},\ b := v \in \mathbb{Z}$とおけば

  $$
  \alpha = \frac{u + v\sqrt{D}}{2} = a + b\omega \in \mathbb{Z} \oplus \mathbb{Z}\omega
  $$

  と表せる。また$\omega^2 = \omega + \frac{D - 1}{4}$より$\operatorname{Tr}(\omega) = 1$、$\operatorname{Tr}(\omega^2) = \frac{1 + D}{2}$であるから、

  $$
  d_K = \operatorname{disc}(1, \omega) = \det\begin{pmatrix} 2 & 1 \\ 1 & \frac{1 + D}{2} \end{pmatrix} = D = \Delta
  $$

  が成り立つ。$\blacksquare$

実$2$次体（$D > 0$）と虚$2$次体（$D < 0$）では、$\mathcal{O}_K$の幾何学的な姿と単元群が大きく異なる。実$2$次体では、$D = 2$の$\varepsilon_1 := 1 + \sqrt{2} > 1$（$\mathrm{N}(\varepsilon_1) = -1$）や$D = 5$の$\varepsilon_2 := \frac{1 + \sqrt{5}}{2} > 1$（$\mathrm{N}(\varepsilon_2) = -1$）のべき乗$\{\varepsilon_j^k : k \in \mathbb{Z}\}$が無限個の単元を与える（<!--ex:number-fields#exr-43-2|問題 {n}.2-->[問題 43.2](../exercises/ex43.md#exr-43-2)<!--/ex--> (2)）。これに対して虚$2$次体では、共役$\sigma(\alpha)$が複素共役$\overline{\alpha}$に一致するため

$$
\mathrm{N}_{K/\mathbb{Q}}(\alpha) = \alpha\overline{\alpha} = \lvert\alpha\rvert^2 \ge 0
$$

となり、$\operatorname{Im}(1) = 0$と$\operatorname{Im}(\omega) > 0$より$\mathcal{O}_K = \mathbb{Z} \oplus \mathbb{Z}\omega$は$\mathbb{C}$内で離散的な$2$次元格子を形作る（単元$\lvert\alpha\rvert^2 = 1$は有限個に限られる；<!--ex:number-fields#exr-43-2|問題 {n}.2-->[問題 43.2](../exercises/ex43.md#exr-43-2)<!--/ex--> (1)）。以下の静止図で$D = -1, -3, -5$の格子を比較しよう。

<a id="fig-43-01"></a>
::: figure fig-43-01 静止図 43.1：虚2次体の整数環を格子で見る
虚$2$次体$D = -1, -3, -5$の整数環$\mathcal{O}_K = \mathbb{Z} \oplus \mathbb{Z}\omega$を複素平面の同一縮尺で並べた比較である。$D = -1, -5$の長方形格子に対して$D = -3$では実部が整数の行と半整数の行が交互に$\frac{1}{2}$ずつずれて並ぶこと、また$D = -5$ではノルム$2, 3$の円周上に格子点が見当たらずノルム$6$の円周上に$\pm 1 \pm i\sqrt{5}$（複号任意）が乗ることを見て取れる。
:::

次節では$D = -5$の観察を代数的に証明し、冒頭で見た$\mathbb{Z}[\sqrt{-5}]$における$6$の$2$通りの分解の謎を解き明かす。

---

<a id="sec-43-4"></a>
## §43.4 元の分解の破綻とイデアル

::: prereq
### イデアル・剰余環と素イデアル・極大イデアル | <!--ref:polynomial-rings#def-27-2|第{n}章 §{n}.1 定義 {n}.2-->[第27章 §27.1 定義 27.2](./ch27-ideals-and-polynomial-rings.md#def-27-2)<!--/ref-->・<!--ref:polynomial-rings#lem-27-1|§{n}.2 補題 {n}.1-->[§27.2 補題 27.1](./ch27-ideals-and-polynomial-rings.md#lem-27-1)<!--/ref-->
イデアル、剰余環$R/I$、素イデアルと極大イデアル、および$R/I$の整域性・体性との同値性。

### 環の準同型定理と有限整域の体性 | <!--ref:polynomial-rings#prop-27-1|第{n}章 §{n}.2 命題 {n}.1-->[第27章 §27.2 命題 27.1](./ch27-ideals-and-polynomial-rings.md#prop-27-1)<!--/ref-->・<!--ex:polynomial-rings#exr-27-2|第{n}章 問題 {n}.2-->[第27章 問題 27.2](../exercises/ex27.md#exr-27-2)<!--/ex-->
第一同型定理$R/\ker\varphi \cong \operatorname{Im}\varphi$、および有限整域の体性。

### 行列式トリックと最小多項式判定 | <!--ref:number-fields#lem-43-1|§{n}.1 補題 {n}.1-->[§43.1 補題 43.1](#lem-43-1)<!--/ref-->
有限生成$\mathbb{Z}$加群の乗法閉性判定（行列式トリック）と$\mathcal{O}_K \cap \mathbb{Q} = \mathbb{Z}$。

### 単元判定・整基底と2次体の整数環 | <!--ref:number-fields#prop-43-1|§{n}.2 命題 {n}.1-->[§43.2 命題 43.1](#prop-43-1)<!--/ref-->・<!--ref:number-fields#thm-43-1|§{n}.3 定理 {n}.1-->[§43.3 定理 43.1](#thm-43-1)<!--/ref-->
整基底、$\alpha \in \mathcal{O}_K^\times \iff \mathrm{N}_{K/\mathbb{Q}}(\alpha) = \pm 1$、および$\mathbb{Q}(\sqrt{D})$の整数環。
:::

$\mathbb{Z}$や体上の多項式環$\mathbb{F}[T]$では既約元と素元が一致し、非零非単元は単元倍と順序を除いて一意に分解できた。一般の整数環$\mathcal{O}_K$でもこの法則は成り立つだろうか。まず整域における基本語彙を定義しよう。

<a id="def-43-4"></a>
> **定義 43.4（整域の同伴・既約元・素元）**
> $R$を整域とし、$x, y \in R$とする（$x \mid y$は$y = xz$なる$z \in R$の存在を意味する）。
>
> 1. **同伴**
>    $x = uy$となる単元$u \in R^\times$が存在するとき、$x$と$y$は**同伴**（associate）であるといい、$x \sim y$と書く（単項イデアルの一致$xR = yR$と同値である。実際$xR = yR$なら、$x = y = 0$か、非零で$x = ry,\ y = sx$から$x = rsx$を簡約して$rs = 1$を得る）。
> 2. **既約元**
>    $\pi \in R \setminus (\{0\} \cup R^\times)$が、$\pi = xy$（$x, y \in R$）と分解されるならば必ず$x \in R^\times$または$y \in R^\times$となるとき、$\pi$を$R$の**既約元**（irreducible element）という。
> 3. **素元**
>    $\pi \in R \setminus (\{0\} \cup R^\times)$が、任意の$x, y \in R$に対して$\pi \mid xy \implies \pi \mid x \text{ または } \pi \mid y$を満たすとき、$\pi$を$R$の**素元**（prime element）という（単項イデアル$\pi R$が$R$の素イデアルであることと同値）。

素元$\pi$は常に既約元である。実際$\pi = xy$なら素元性よりたとえば$\pi \mid x$（$x = \pi z$）となり、$\pi = \pi zy$を簡約して$zy = 1$（$y \in R^\times$）を得る。しかし逆は$\mathcal{O}_K$では一般に成り立たない。

実例として$D = -5 \equiv 3 \pmod 4$の$K = \mathbb{Q}(\sqrt{-5})$をとると、<!--ref:number-fields#thm-43-1|定理 {n}.1-->[定理 43.1](#thm-43-1)<!--/ref--> (2)より$\mathcal{O}_K = \mathbb{Z}[\sqrt{-5}]$（$\Delta = -20$）、$\mathrm{N}(a + b\sqrt{-5}) = a^2 + 5b^2$であり、<!--ref:number-fields#prop-43-1|命題 {n}.1-->[命題 43.1](#prop-43-1)<!--/ref--> (1)から単元は$a^2 + 5b^2 = 1$すなわち$\mathcal{O}_K^\times = \{1, -1\}$に限られる。この環で整数$6$は

$$
6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})
$$

と分解され、各因子のノルムは$\mathrm{N}(2) = 4$、$\mathrm{N}(3) = 9$、$\mathrm{N}(1 \pm \sqrt{-5}) = 6$である。ところが$\lvert b\rvert \ge 1$なら$a^2 + 5b^2 \ge 5$、$b = 0$なら$a^2 \in \{0, 1, 4, 9, \dots\}$ゆえ、**$\mathbb{Z}[\sqrt{-5}]$にはノルム$2$または$3$の元が存在しない**。

もし$2, 3, 1 + \sqrt{-5}, 1 - \sqrt{-5}$のいずれかが非単元$x, y$の積$\pi = xy$に分解すれば、$\mathrm{N}(x), \mathrm{N}(y) \ge 2$かつ$\mathrm{N}(x)\mathrm{N}(y) \in \{4, 6, 9\}$からノルム$2$または$3$の元が必要になり矛盾する。よってこの$4$元はすべて既約元であり、単元が$\pm 1$のみゆえ互いに非同伴である。とくに$2 \mid (1 + \sqrt{-5})(1 - \sqrt{-5})$である一方$\mathrm{N}(2) = 4 \nmid 6 = \mathrm{N}(1 \pm \sqrt{-5})$から$2 \nmid (1 \pm \sqrt{-5})$となり、**$2$は既約元でありながら素元ではない**。

19世紀に円分整数に関して同様の破綻に直面した**エルンスト・クンマー**（Ernst Kummer）は一意分解を回復する「理想数」を導入し、**リヒャルト・デデキント**（Richard Dedekind）は1871年の『数論講義』第2版補遺X（[`[IdealHist]`](../references/bibliography.md#bib-idealhist)）でそれを環の部分集合である**イデアル**として定式化した。

実際$\mathbb{Z}[\sqrt{-5}]$でも$\mathfrak{p}_2 := 2\mathcal{O}_K + (1 + \sqrt{-5})\mathcal{O}_K$、$\mathfrak{p}_3 := 3\mathcal{O}_K + (1 + \sqrt{-5})\mathcal{O}_K$、$\mathfrak{p}_3' := 3\mathcal{O}_K + (1 - \sqrt{-5})\mathcal{O}_K$とおくと、

$$
\begin{aligned}
2\mathcal{O}_K &= \mathfrak{p}_2^2, \\
3\mathcal{O}_K &= \mathfrak{p}_3\mathfrak{p}_3', \\
(1 + \sqrt{-5})\mathcal{O}_K &= \mathfrak{p}_2\mathfrak{p}_3, \\
(1 - \sqrt{-5})\mathcal{O}_K &= \mathfrak{p}_2\mathfrak{p}_3'
\end{aligned}
$$

となって$2$通りの分解がともに$6\mathcal{O}_K = \mathfrak{p}_2^2\mathfrak{p}_3\mathfrak{p}_3'$へ合流する（検算は<!--ex:number-fields#exr-43-3|問題 {n}.3-->[問題 43.3](../exercises/ex43.md#exr-43-3)<!--/ex-->）。この一意分解を一般の$\mathcal{O}_K$で証明するため、イデアルの積、デデキント環、絶対ノルムを定義しよう。

<a id="def-43-5"></a>
> **定義 43.5（イデアルの積・デデキント環と絶対ノルム$\mathrm{N}(\mathfrak{a})$）**
> $R$を単位的可換環とし、$\mathfrak{a}, \mathfrak{b} \subseteq R$を$R$のイデアルとする。
>
> 1. **イデアルの積・冪と互いに素**
>    積の有限和全体の集合
>
>    $$
>    \mathfrak{a}\mathfrak{b} := \left\{\sum_{i=1}^m x_i y_i : m \in \mathbb{N},\ x_i \in \mathfrak{a},\ y_i \in \mathfrak{b}\right\}
>    $$
>
>    を**イデアルの積**（ideal product）という。これは$R$のイデアルをなし、結合律・交換律・和への分配律$\mathfrak{a}(\mathfrak{b} + \mathfrak{c}) = \mathfrak{a}\mathfrak{b} + \mathfrak{a}\mathfrak{c}$および$\mathfrak{a}\mathfrak{b} \subseteq \mathfrak{a} \cap \mathfrak{b}$を満たす（単項イデアルでは$(\alpha R)(\beta R) = (\alpha\beta)R$）。冪を$\mathfrak{a}^0 := R$、$\mathfrak{a}^k := \mathfrak{a}^{k-1}\mathfrak{a}$（$k \in \mathbb{N}$）と定め、$\mathfrak{a} + \mathfrak{b} = R$のとき$\mathfrak{a}$と$\mathfrak{b}$は**互いに素**（coprime / comaximal）であるという。
> 2. **デデキント環**
>    体ではない整域$A$が次の$3$条件を満たすとき、$A$を**デデキント環**（Dedekind domain）という。
>    - **ネーター性**：$A$のすべてのイデアルは有限生成である。
>    - **整閉性**：分数体$F := \operatorname{Frac}(A)$の元$x$が$f(X) \in A[X]$のモニック多項式の根なら$x \in A$である。
>    - **非零素イデアルの極大性**：$A$のすべての非零素イデアルは極大イデアルである。
> 3. **イデアルの絶対ノルム**
>    整数環$\mathcal{O}_K$の非零イデアル$\mathfrak{a}$に対し、剰余環$\mathcal{O}_K/\mathfrak{a}$の元の個数
>
>    $$
>    \mathrm{N}(\mathfrak{a}) := \#(\mathcal{O}_K / \mathfrak{a})
>    $$
>
>    を$\mathfrak{a}$の**絶対ノルム**（absolute norm）と定義する（直後の補題 43.2 で有限の正整数であることを示す）。

定義 43.5 (2)はミルンの講義録[`[Milne20]`](../references/bibliography.md#bib-milne20) Definition 3.3 とその直後の「体を除く」規約に沿っている。イデアルの積に積の有限和をとるのは、加法についての閉性を保つためである<!--mn:mn-43-5-->。

::: margin mn-43-5 | 積に有限和をとる理由 | 加法についての閉性を保つためである
単なる積の集合$\{xy : x \in \mathfrak{a},\ y \in \mathfrak{b}\}$は和について閉じるとは限りません。有限和をとることでイデアルになり、たとえば$(\alpha R + \beta R)(\gamma R + \delta R) = \alpha\gamma R + \alpha\delta R + \beta\gamma R + \beta\delta R$のように生成元の積の和として計算できます。
:::

素イデアル分解の一意性を証明する鍵は、各非零素イデアル$\mathfrak{p}$に対して$R := \mathcal{O}_K$を真に含み体$K$内にある**逆イデアル**$\mathfrak{p}^{-1}$を構成することにある。ここで**$K$内の$R$-部分加群**とは、$R$の元を掛けても閉じる$K$の加法部分群をいう。$K$内の$R$-部分加群$M, N \subseteq K$どうしの積も同様に積の有限和$MN := \{\sum_{i=1}^m x_i y_i : m \in \mathbb{N},\ x_i \in M,\ y_i \in N\} \subseteq K$と定める（これも$K$内の$R$-部分加群であり、結合律・交換律・分配律が成り立つ）。それでは$\mathcal{O}_K$のデデキント性と逆イデアルの存在を証明しよう。

<a id="lem-43-2"></a>
> **補題 43.2（剰余環の有限性・$\mathcal{O}_K$のデデキント性と素イデアルの逆イデアル）**
> $K$を拡大次数$n = [K : \mathbb{Q}]$の代数体、$R := \mathcal{O}_K$とする。
>
> 1. **非零イデアルの剰余環の有限性**
>    任意の非零イデアル$I \subseteq R$に対し、ある正整数$m \in I \cap \mathbb{N}$が存在して$mR \subseteq I$が成り立ち、$R/I$は有限環（$1 \le \mathrm{N}(I) \le m^n$）である。とくに$I$を含む$R$のイデアルは有限個しか存在しない。
> 2. **$\mathcal{O}_K$のデデキント性とイデアルを保つ乗数**
>    $R = \mathcal{O}_K$はデデキント環である。また任意の非零イデアル$I \subseteq R$と$x \in K$について、$xI \subseteq I$ならば$x \in R$である。
> 3. **非零素イデアルの逆イデアル**
>    任意の非零素イデアル$\mathfrak{p} \subsetneq R$に対して、
>
>    $$
>    \mathfrak{p}^{-1} := \{x \in K : x\mathfrak{p} \subseteq R\}
>    $$
>
>    は$K$内の$R$-部分加群をなし、$R \subsetneq \mathfrak{p}^{-1}$かつ$\mathfrak{p}\mathfrak{p}^{-1} = R$を満たす。

**証明.** **(1)**
非零元$\alpha \in I \setminus \{0\}$を選ぶ。<!--ref:number-fields#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (3)より$m_\alpha(X) \in \mathbb{Z}[X]$であり、既約性と$\alpha \ne 0$（$X \nmid m_\alpha$）から定数項$c_0 \in \mathbb{Z} \setminus \{0\}$を得る。$m_\alpha(X) = X g(X) + c_0$（$g \in \mathbb{Z}[X]$）とおけば$m_\alpha(\alpha) = 0$より

$$
c_0 = -\alpha\,g(\alpha) \in \alpha R \subseteq I
$$

となるから、$m := \lvert c_0\rvert \in I \cap \mathbb{N}$ととると$mR \subseteq I$が従う。<!--ref:number-fields#prop-43-1|命題 {n}.1-->[命題 43.1](#prop-43-1)<!--/ref--> (3)の整基底$(\omega_1, \dots, \omega_n)$を用いると、任意の元$\sum_{j=1}^n x_j\omega_j \in R$は各$x_j$を$m$で割った余り$0 \le r_j < m$をとって剰余環$R/mR$内で$\sum_{j=1}^n r_j\omega_j + mR$と一意に表され、$\#(R/mR) = m^n$となる。全射準同型$R/mR \twoheadrightarrow R/I$より$1 \le \mathrm{N}(I) \le m^n < \infty$であり、射影$\pi_I\colon R \to R/I$に対し$I$を含むイデアル$J$は$J = \pi_I^{-1}(\pi_I(J))$で復元されるため高々$2^{\#(R/I)}$個に限られる。

**(2)**
<!--ref:number-fields#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (2)より$R$は整域で$\operatorname{Frac}(R) = K$、また$\frac{1}{2} \notin R$ゆえ体ではない。以下、定義 43.5 (2)の$3$条件を示す。

- **ネーター性**
  任意のイデアル$I \subseteq R$は命題 43.1 (3)の自由アーベル群$R \cong \mathbb{Z}^n$の部分群であり、同証明内の部分群の事実から高々$n$個の元で$\mathbb{Z}$上（したがって$R$上）生成される。
- **非零素イデアルの極大性**
  非零素イデアル$\mathfrak{p} \subsetneq R$に対し、<!--ref:polynomial-rings#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-ideals-and-polynomial-rings.md#lem-27-1)<!--/ref--> (1)と(1)より$R/\mathfrak{p}$は有限整域、よって体（<!--ex:polynomial-rings#exr-27-2|第{n}章 問題 {n}.2-->[第27章 問題 27.2](../exercises/ex27.md#exr-27-2)<!--/ex--> (1)）であるから、再び同補題(2)より$\mathfrak{p}$は極大イデアルである。
- **整閉性とイデアルを保つ乗数**
  $x \in K$がモニック多項式$X^m + r_{m-1}X^{m-1} + \cdots + r_0 \in R[X]$（$m \ge 1$）の根なら、整基底$(\omega_1, \dots, \omega_n)$を用いて

  $$
  R[x] = \sum_{l=0}^{m-1}\sum_{j=1}^n \mathbb{Z}\,(\omega_j x^l)
  $$

  と有限個の元の$\mathbb{Z}$-一次結合で書け、$1 \in R[x]$かつ$x R[x] \subseteq R[x]$を満たすから補題 43.1 (1)より$x \in R$を得る。同様に任意の非零イデアル$I \subseteq R$はネーター性で見た通り有限個の元の$\mathbb{Z}$-一次結合で書け$I \ne \{0\}$ゆえ、$x \in K$が$xI \subseteq I$を満たせば補題 43.1 (1)より$x \in R$となる。

**(3)**
$\mathfrak{p} \subseteq R$はイデアルゆえ$1 \in R \subseteq \mathfrak{p}^{-1}$であり、$x, y \in \mathfrak{p}^{-1},\ r \in R$なら$(x - ry)\mathfrak{p} \subseteq R$より$x - ry \in \mathfrak{p}^{-1}$となるから、$\mathfrak{p}^{-1}$は$K$内の$R$-部分加群をなす。

$R \subsetneq \mathfrak{p}^{-1}$を示すため、非零元$a \in \mathfrak{p} \setminus \{0\}$をとる。まず$aR$がある有限個の非零素イデアルの積を**内部に含む**こと（$\mathfrak{q}_1 \cdots \mathfrak{q}_t \subseteq aR$；$t = 0$の空積は$R$とする）を示そう。

仮に「$aR$を含む$R$のイデアルのうち、どのような非零素イデアルの積も含まないもの」の族$\mathcal{F}$が空でないとすれば、(1)より$aR$を含むイデアルは有限個しかないため包含関係に関し極大な$J \in \mathcal{F}$を選べる。$R$は空積$R$を含むので$J \subsetneq R$であり、また非零イデアル$J$（$a \in J$）が素イデアルなら自身を含んで矛盾するため$J$は素イデアルではない。よって$u, v \in R \setminus J$で$uv \in J$なる元が存在し、$J$の極大性から$J + uR$はある非零素イデアルの積$P_1$を、$J + vR$は同様に$P_2$を含む。すると

$$
P_1 P_2 \subseteq (J + uR)(J + vR) \subseteq J + uvR = J
$$

となり$J \in \mathcal{F}$に矛盾する。よって$aR$は非零素イデアルの積を含む。

そこで$\mathfrak{q}_1 \cdots \mathfrak{q}_t \subseteq aR$なる非零素イデアルの積のうち因子数$t$が最小のものをとる。$aR \subseteq \mathfrak{p} \subsetneq R$ゆえ$t \ge 1$であり、$\mathfrak{q}_1 \cdots \mathfrak{q}_t \subseteq aR \subseteq \mathfrak{p}$と$\mathfrak{p}$の素イデアル性からある因子$\mathfrak{q}_{i_0} \subseteq \mathfrak{p}$が存在する（全因子で$\mathfrak{q}_i \not\subseteq \mathfrak{p}$なら$y_i \in \mathfrak{q}_i \setminus \mathfrak{p}$の積$y_1 \cdots y_t \in \mathfrak{p}$となり反する）。

(2)より$\mathfrak{q}_{i_0}$は極大イデアルゆえ$\mathfrak{q}_{i_0} = \mathfrak{p}$である。並べ替えて$\mathfrak{q}_1 = \mathfrak{p}$、残りの積を$B := \mathfrak{q}_2 \cdots \mathfrak{q}_t$（$t = 1$なら$R$）とおくと、$\mathfrak{p}B \subseteq aR$であり、$t$の最小性から$B \not\subseteq aR$となる。

したがって$b \in B \setminus aR$を選び$x := b/a \in K$とおくと、$x \notin R$の一方

$$
b\mathfrak{p} \subseteq \mathfrak{p}B \subseteq aR
$$

を$a$で割って$x\mathfrak{p} \subseteq R$、すなわち$x \in \mathfrak{p}^{-1} \setminus R$を得る。たとえば$R = \mathbb{Z}[\sqrt{-5}]$の$\mathfrak{p}_2 = 2R + (1 + \sqrt{-5})R$と$a = 2$では、$x := \frac{1 + \sqrt{-5}}{2} \notin R$に対して$2x = 1 + \sqrt{-5} \in R$かつ$(1 + \sqrt{-5})x = -2 + \sqrt{-5} \in R$ゆえ$x\mathfrak{p}_2 \subseteq R$を満たす。

最後に$\mathfrak{p}\mathfrak{p}^{-1}$は$R$のイデアルであり、$1 \in \mathfrak{p}^{-1}$より$\mathfrak{p} \subseteq \mathfrak{p}\mathfrak{p}^{-1} \subseteq R$となる。(2)の$\mathfrak{p}$の極大性より$\mathfrak{p}\mathfrak{p}^{-1}$は$\mathfrak{p}$か$R$に等しいが、もし$\mathfrak{p}\mathfrak{p}^{-1} = \mathfrak{p}$なら上の$x \in \mathfrak{p}^{-1} \setminus R$が$x\mathfrak{p} \subseteq \mathfrak{p}$を満たして(2)に反する。ゆえに$\mathfrak{p}\mathfrak{p}^{-1} = R$である。$\blacksquare$

---

<a id="sec-43-5"></a>
## §43.5 素イデアル一意分解と絶対ノルム

::: prereq
### 環の準同型定理と極大イデアル | <!--ref:polynomial-rings#prop-27-1|第{n}章 §{n}.2 命題 {n}.1-->[第27章 §27.2 命題 27.1](./ch27-ideals-and-polynomial-rings.md#prop-27-1)<!--/ref-->・<!--ref:polynomial-rings#lem-27-1|§{n}.2 補題 {n}.1-->[§27.2 補題 27.1](./ch27-ideals-and-polynomial-rings.md#lem-27-1)<!--/ref-->
環の第一同型定理、および剰余環の体性と極大イデアルの同値性。

### 有限アーベル群のラグランジュの定理 | <!--ref:dirichlet-characters#lem-38-1|第{n}章 §{n}.1 補題 {n}.1-->[第38章 §38.1 補題 38.1](./ch38-dirichlet-characters-and-l-functions.md#lem-38-1)<!--/ref-->
有限群の剰余類分割と部分群の位数公式。

### 元のノルム・表現行列と整基底 | <!--ref:number-fields#def-43-2|§{n}.2 定義 {n}.2-->[§43.2 定義 43.2](#def-43-2)<!--/ref-->・<!--ref:number-fields#prop-43-1|命題 {n}.1-->[命題 43.1](#prop-43-1)<!--/ref-->
左乗法の表現行列、ノルム、および整基底の存在。

### イデアルの積・絶対ノルムと逆イデアル | <!--ref:number-fields#def-43-5|§{n}.4 定義 {n}.5-->[§43.4 定義 43.5](#def-43-5)<!--/ref-->・<!--ref:number-fields#lem-43-2|補題 {n}.2-->[補題 43.2](#lem-43-2)<!--/ref-->
イデアルの積、絶対ノルム$\mathrm{N}(\mathfrak{a})$、剰余環の有限性、および逆イデアル$\mathfrak{p}^{-1}$。
:::

<!--ref:number-fields#lem-43-2|補題 {n}.2-->[補題 43.2](#lem-43-2)<!--/ref--> (3)の逆イデアル$\mathfrak{p}^{-1}$で非零真イデアルを段階的に押し上げ、整数環$\mathcal{O}_K$における素イデアル一意分解と絶対ノルムの乗法性を証明しよう。なお、一般のデデキント環では剰余環が有限とは限らない。ミルンの講義録[`[Milne20]`](../references/bibliography.md#bib-milne20)では数体の整数環のデデキント性が Theorem 3.29、デデキント環での素イデアル一意分解が Theorem 3.7、有限剰余環の場合のイデアルノルムの乗法性が Proposition 4.2(a) で扱われており、本節では$\mathcal{O}_K$に対してこれらを直接証明する。

<a id="thm-43-2"></a>
> **定理 43.2（整数環の素イデアル一意分解と絶対ノルムの乗法性・単項イデアル公式）**
> $K$を拡大次数$n = [K : \mathbb{Q}]$の代数体、$\mathcal{O}_K$をその整数環とする。
>
> 1. **素イデアル分解の一意性と逆イデアル**
>    $\mathcal{O}_K$の任意の非零真イデアル$\mathfrak{a}$（$(0) \ne \mathfrak{a} \subsetneq \mathcal{O}_K$）は、有限個の非零素イデアル$\mathfrak{p}_1, \dots, \mathfrak{p}_r$の積
>
>    $$
>    \mathfrak{a} = \mathfrak{p}_1 \mathfrak{p}_2 \cdots \mathfrak{p}_r
>    $$
>
>    として表され、この分解は因子の順序を除いて**ただ$1$通り**である。同じ因子をまとめれば相異なる非零素イデアル$\mathfrak{p}_1, \dots, \mathfrak{p}_s$と$e_1, \dots, e_s \in \mathbb{N}$が一意に定まり$\mathfrak{a} = \prod_{i=1}^s \mathfrak{p}_i^{e_i}$と書ける（$\mathcal{O}_K$は空積と規約する）。
>    さらに非零イデアル$I = \prod_{i=1}^r \mathfrak{p}_i \subseteq \mathcal{O}_K$（$r = 0$の$I = \mathcal{O}_K$では$I^{-1} := \mathcal{O}_K$）に対して$I^{-1} := \prod_{i=1}^r \mathfrak{p}_i^{-1}$とおくと$I I^{-1} = \mathcal{O}_K$を満たし、非零イデアル$I, J \subseteq \mathcal{O}_K$について「$J \subseteq I \iff$ ある$\mathcal{O}_K$のイデアル$H \subseteq \mathcal{O}_K$で$J = IH$（このとき$H = I^{-1}J$）」が成り立つ。
> 2. **絶対ノルムの有限性と乗法性**
>    任意の非零イデアル$\mathfrak{a} \subseteq \mathcal{O}_K$に対し$\mathrm{N}(\mathfrak{a}) \in \mathbb{N}$であり（$\mathrm{N}(\mathcal{O}_K) = 1$、真イデアルで$\mathrm{N}(\mathfrak{a}) \ge 2$、非零素イデアル$\mathfrak{p}$では$\mathcal{O}_K/\mathfrak{p}$は位数$\mathrm{N}(\mathfrak{p})$の有限体）、任意の非零イデアル$\mathfrak{a}, \mathfrak{b} \subseteq \mathcal{O}_K$に対して
>
>    $$
>    \mathrm{N}(\mathfrak{a}\mathfrak{b}) = \mathrm{N}(\mathfrak{a})\,\mathrm{N}(\mathfrak{b})
>    $$
>
>    が成り立つ。
> 3. **単項イデアル（主イデアル）の絶対ノルム**
>    任意の非零元$\alpha \in \mathcal{O}_K \setminus \{0\}$に対して
>
>    $$
>    \mathrm{N}(\alpha\mathcal{O}_K) = \bigl\lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\bigr\rvert
>    $$
>
>    が成り立つ。とくに非零有理整数$m \in \mathbb{Z} \setminus \{0\}$に対しては$\mathrm{N}(m\mathcal{O}_K) = \lvert m\rvert^n$である。

**証明.** 記号を簡潔にするため$R := \mathcal{O}_K$とおく。

**(1) 分解の存在**
$I = R$は$0$個の空積である。非零真イデアル$(0) \ne I \subsetneq R$をとる。<!--ref:number-fields#lem-43-2|補題 {n}.2-->[補題 43.2](#lem-43-2)<!--/ref--> (1)より$I$を含む$R$の真イデアル全体は非空の有限集合ゆえ、包含関係について極大な真イデアル$\mathfrak{p}$（$I \subseteq \mathfrak{p} \subsetneq R$、したがって非零素イデアル）を選べる。

同補題(3)の逆イデアル$\mathfrak{p}^{-1}$を用いると、$1 \in \mathfrak{p}^{-1}$かつ$I \subseteq \mathfrak{p}$より

$$
I \subseteq \mathfrak{p}^{-1} I \subseteq \mathfrak{p}^{-1}\mathfrak{p} = R
$$

となり、$I_1 := \mathfrak{p}^{-1}I$は$R$のイデアルである。もし$I = \mathfrak{p}^{-1}I$なら補題 43.2 (3)で得た$x \in \mathfrak{p}^{-1} \setminus R$が$xI \subseteq I$を満たし同補題(2)に反する。よって真の包含$I \subsetneq I_1 \subseteq R$と等式$\mathfrak{p}I_1 = (\mathfrak{p}\mathfrak{p}^{-1})I = I$を得る。

$I_1 \subsetneq R$なら同じ操作を繰り返して上昇列$I \subsetneq I_1 \subsetneq I_2 \subsetneq \cdots \subseteq R$を作る。補題 43.2 (1)より$I$を含む$R$のイデアルは有限個ゆえ有限回$r \ge 1$で$I_r = R$となり、$I_{k-1} = \mathfrak{p}_k I_k$を辿って$I = \mathfrak{p}_1 \cdots \mathfrak{p}_r$を得る。

**分解の一意性と逆イデアル**
非零素イデアルの積として$2$通りに

$$
\mathfrak{p}_1 \cdots \mathfrak{p}_r = \mathfrak{q}_1 \cdots \mathfrak{q}_s
$$

（$r, s \in \mathbb{Z}_{\ge 0}$）と書けたとし、$r$の帰納法で示す。$r = 0$なら左辺$= R$であり、もし$s \ge 1$なら右辺$\subseteq \mathfrak{q}_1 \subsetneq R$で矛盾するため$s = 0$に限る。

$r \ge 1$とし$r - 1$個で一意性を仮定する。左辺$\subseteq \mathfrak{p}_1 \subsetneq R$より$s \ge 1$であり、$\mathfrak{q}_1 \cdots \mathfrak{q}_s \subseteq \mathfrak{p}_1$と$\mathfrak{p}_1$の素イデアル性からある$j$で$\mathfrak{q}_j \subseteq \mathfrak{p}_1$となる。補題 43.2 (2)より$\mathfrak{q}_j$は極大イデアルゆえ$\mathfrak{q}_j = \mathfrak{p}_1$である。並べ替えて$\mathfrak{q}_1 = \mathfrak{p}_1$とし、両辺に$\mathfrak{p}_1^{-1}$を掛けると$\mathfrak{p}_1^{-1}\mathfrak{p}_1 = R$より

$$
\mathfrak{p}_2 \cdots \mathfrak{p}_r = \mathfrak{q}_2 \cdots \mathfrak{q}_s
$$

と消去され、帰納法の仮定から順序を除いた一致が従う。

よって非零イデアル$I = \prod_{i=1}^r \mathfrak{p}_i$（$I = R$なら$R^{-1} := R$）は$K$内の$R$-部分加群$I^{-1} := \prod_{i=1}^r \mathfrak{p}_i^{-1}$をもち、$I I^{-1} = R$を満たす。また非零イデアル$I, J \subseteq R$で$J = IH$（$H \subseteq R$）なら$J \subseteq IR = I$、逆に$J \subseteq I$なら$H := I^{-1}J \subseteq I^{-1}I = R$が$R$のイデアルをなして$IH = J$となる（$I$を掛けて戻せるため消去や真の包含が保たれる）。

**(2)**
補題 43.2 (1), (2)より$\mathrm{N}(\mathfrak{a}) \in \mathbb{N}$、$\mathrm{N}(R) = 1$、$\mathfrak{a} \subsetneq R$で$\mathrm{N}(\mathfrak{a}) \ge 2$、非零素イデアル$\mathfrak{p}$で$R/\mathfrak{p}$は有限体である。

まず非零イデアル$I \subseteq R$と非零素イデアル$\mathfrak{p} \subsetneq R$で$\mathrm{N}(I\mathfrak{p}) = \mathrm{N}(I)\mathrm{N}(\mathfrak{p})$を示す。(1)の消去法則から$I\mathfrak{p} \subsetneq I$ゆえ元$z \in I \setminus I\mathfrak{p}$をとれる。すると

$$
I\mathfrak{p} \subsetneq zR + I\mathfrak{p} \subseteq I
$$

の両辺に$I^{-1}$を掛けて$\mathfrak{p} \subsetneq I^{-1}(zR + I\mathfrak{p}) \subseteq R$となり、$\mathfrak{p}$の極大性から$I^{-1}(zR + I\mathfrak{p}) = R$、すなわち

$$
zR + I\mathfrak{p} = I
$$

を得る。

加法群準同型$\varphi\colon R \to I/I\mathfrak{p}$（$\varphi(t) := tz + I\mathfrak{p}$）は$I = zR + I\mathfrak{p}$より全射である。また$\ker\varphi = \{t \in R : tz \in I\mathfrak{p}\}$は$R$のイデアルで$\mathfrak{p} \subseteq \ker\varphi$（$\mathfrak{p}z \subseteq I\mathfrak{p}$）かつ$1 \notin \ker\varphi$（$z \notin I\mathfrak{p}$）ゆえ、$\mathfrak{p}$の極大性より$\ker\varphi = \mathfrak{p}$となり加法群同型$R/\mathfrak{p} \cong I/I\mathfrak{p}$を得る。有限群$R/I\mathfrak{p}$の部分群$I/I\mathfrak{p}$について$(R/I\mathfrak{p})/(I/I\mathfrak{p}) \cong R/I$であるから、<!--ref:dirichlet-characters#lem-38-1|第{n}章 §{n}.1 補題 {n}.1-->[第38章 §38.1 補題 38.1](./ch38-dirichlet-characters-and-l-functions.md#lem-38-1)<!--/ref--> (1)（ラグランジュの定理）より

$$
\mathrm{N}(I\mathfrak{p}) = \#(R/I) \cdot \#(I/I\mathfrak{p}) = \mathrm{N}(I)\,\mathrm{N}(\mathfrak{p})
$$

が成り立つ。一般の非零イデアル$\mathfrak{a}, \mathfrak{b} \subseteq R$には(1)の分解$\mathfrak{b} = \mathfrak{p}_1 \cdots \mathfrak{p}_r$を代入して上式を$r$回適用すれば、

$$
\mathrm{N}(\mathfrak{a}\mathfrak{b}) = \mathrm{N}(\mathfrak{a})\,\mathrm{N}(\mathfrak{p}_1)\cdots\mathrm{N}(\mathfrak{p}_r) = \mathrm{N}(\mathfrak{a})\,\mathrm{N}(\mathfrak{b})
$$

を得る。

**(3)**
非零元$\alpha \in R \setminus \{0\}$をとり、<!--ref:number-fields#prop-43-1|命題 {n}.1-->[命題 43.1](#prop-43-1)<!--/ref--> (3)の整基底$(\omega_1, \dots, \omega_n)$を固定して加法群$R$を$\mathbb{Z}^n$と同一視する。$\alpha\omega_j \in R$ゆえ表現行列$M := M_\alpha \in M_n(\mathbb{Z})$は整数行列であり、$\det M = \mathrm{N}_{K/\mathbb{Q}}(\alpha) \ne 0$である。この同一視で$\alpha R$は$M\mathbb{Z}^n \subseteq \mathbb{Z}^n$に対応するから、$\mathrm{N}(\alpha R) = \#(\mathbb{Z}^n / M\mathbb{Z}^n)$となる。

正則整数行列$M$に対する行の整数基本変形——①$2$行の交換、②$1$行の$-1$倍、③ある行の整数倍を他行へ加える操作——は、行列式$\pm 1$のユニモジュラ行列$U \in M_n(\mathbb{Z})$（$U^{-1} \in M_n(\mathbb{Z})$）を左から掛ける操作である。左掛け$U\colon \mathbb{Z}^n \xrightarrow{\sim} \mathbb{Z}^n$は$M\mathbb{Z}^n$を$(UM)\mathbb{Z}^n$へ全単射に写す加法群自己同型ゆえ、$\mathbb{Z}^n / M\mathbb{Z}^n \cong \mathbb{Z}^n / (UM)\mathbb{Z}^n$となり、商群の位数と$\lvert\det M\rvert$は不変に保たれる。

第$k$列（$k = 1, \dots, n$）ごとに、前の列の$0$を壊さないよう操作を$k$行目以降に限定して進める。行列は正則（$\det \ne 0$）ゆえ第$k$列の$k$行目以降には非零成分が必ず存在する。そのうち絶対値最小の非零成分を$k$行目に移し、第$k$行の整数倍を$k + 1$行目以降の各行から引いて第$k$列成分を除算の余りに置き換える。$k + 1$行目以降に非零の余りが残れば、$k$行目以降での新しい絶対値最小の非零成分を再び選んで$k$行目に移し同じ除算を行う。その最小絶対値は反復ごとに真に減少するため、有限回で$k + 1$行目以降の第$k$列成分がすべて$0$になり、最後に必要なら第$k$行を$-1$倍して$(k, k)$成分を正にする。これを$k = 1, \dots, n$の順に行えば、$M$は対角成分が正整数$r_{11}, \dots, r_{nn} \in \mathbb{N}$の上三角整数行列$T = (r_{ij}) = UM$へ変形でき、商群の位数と行列式の絶対値が変わらない<!--mn:mn-43-6-->。

::: margin mn-43-6 | 行基本変形の不変性 | 商群の位数と行列式の絶対値が変わらない
行基本変形を行うと部分群$M\mathbb{Z}^n$自体は別の部分群$UM\mathbb{Z}^n$へ変わります（たとえば$\operatorname{diag}(2, 1)$の$2$行を交換すると$2\mathbb{Z} \oplus \mathbb{Z}$が$\mathbb{Z} \oplus 2\mathbb{Z}$へ移ります）。しかし周囲の$\mathbb{Z}^n$の自己同型$U$が商群同型$\mathbb{Z}^n/M\mathbb{Z}^n \cong \mathbb{Z}^n/(UM)\mathbb{Z}^n$を保つため、指数と$\lvert\det M\rvert$は不変です。
:::

$\mathbb{Z}^n / T\mathbb{Z}^n$の位数を数える。任意の$\mathbf{y} = {}^t(y_1, \dots, y_n) \in \mathbb{Z}^n$から$T\mathbf{q}$（$\mathbf{q} \in \mathbb{Z}^n$）を引く際、下から$i = n, n - 1, \dots, 1$の順に、すでに決まった$q_{i+1}, \dots, q_n$を用いて$y_i - \sum_{j > i} r_{ij} q_j$を$r_{ii}$で割った商$q_i \in \mathbb{Z}$と余り$0 \le c_i < r_{ii}$をとれば$\mathbf{y} - T\mathbf{q} = \mathbf{c} = {}^t(c_1, \dots, c_n)$と表せる。また$2$つの代表$\mathbf{c}, \mathbf{c}'$（$0 \le c_i, c_i' < r_{ii}$）が$\mathbf{c} - \mathbf{c}' = T\mathbf{q}$（$\mathbf{q} \in \mathbb{Z}^n$）を満たせば、$i = n, n - 1, \dots, 1$の順に$c_i - c_i' = r_{ii} q_i$と$\lvert c_i - c_i'\rvert < r_{ii}$から$q_i = 0$かつ$c_i = c_i'$が確定する。よって剰余類は組$(c_1, \dots, c_n)$（$0 \le c_i < r_{ii}$）と$1$対$1$に対応し、

$$
\begin{aligned}
\mathrm{N}(\alpha R)
&= \#(\mathbb{Z}^n / T\mathbb{Z}^n) \\
&= \prod_{i=1}^n r_{ii} = \det T = \bigl\lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\bigr\rvert
\end{aligned}
$$

を得る。とくに$m \in \mathbb{Z} \setminus \{0\}$では命題 43.1 (1)より$\mathrm{N}(mR) = \lvert m\rvert^n$である。$\blacksquare$

次章以降の分解法則の基礎となる**中国剰余定理**もここで補っておこう。単位的可換環$R$のイデアル$\mathfrak{a}_1, \dots, \mathfrak{a}_s$が対ごとに互いに素（$i \ne j$で$\mathfrak{a}_i + \mathfrak{a}_j = R$）ならば、環準同型$\Phi\colon R \to \prod_{i=1}^s (R/\mathfrak{a}_i)$（$x \mapsto (x + \mathfrak{a}_1, \dots, x + \mathfrak{a}_s)$）は全射で核が$\mathfrak{a}_1 \cdots \mathfrak{a}_s$に一致し、

$$
R / (\mathfrak{a}_1 \cdots \mathfrak{a}_s) \cong \prod_{i=1}^s (R/\mathfrak{a}_i)
$$

が成り立つ。実際、各$i$ごとに$j \ne i$に対して$u_j + v_j = 1$（$u_j \in \mathfrak{a}_i,\ v_j \in \mathfrak{a}_j$）を選べば、$w_i := \prod_{j \ne i} v_j \in \prod_{j \ne i}\mathfrak{a}_j$は$1 - w_i = 1 - \prod_{j \ne i}(1 - u_j) \in \mathfrak{a}_i$（すなわち$w_i \equiv 1 \pmod{\mathfrak{a}_i}$）を満たすため、$x := \sum_{i=1}^s r_i w_i$が任意の$(r_1 + \mathfrak{a}_1, \dots, r_s + \mathfrak{a}_s)$の逆像を与える。

次に核については、まず$s = 2$で$u + v = 1$（$u \in \mathfrak{a}_1,\ v \in \mathfrak{a}_2$）なら任意の$x \in \mathfrak{a}_1 \cap \mathfrak{a}_2$が$x = ux + xv \in \mathfrak{a}_1\mathfrak{a}_2$を満たすため$\mathfrak{a}_1 \cap \mathfrak{a}_2 = \mathfrak{a}_1\mathfrak{a}_2$となる。さらに全射性で構成した元$w_k$（前$k - 1$個だけから作る積）は$1 = (1 - w_k) + w_k \in \mathfrak{a}_k + \mathfrak{a}_1 \cdots \mathfrak{a}_{k-1}$を同時に示すから、$k$に関する帰納法により$\ker\Phi = \bigcap_{i=1}^s \mathfrak{a}_i = \mathfrak{a}_1 \cdots \mathfrak{a}_s$が成り立つ。

ここで整数環$R = \mathcal{O}_K$に戻ろう。補題 43.2 (2)の極大性により相異なる非零素イデアル$\mathfrak{p} \ne \mathfrak{q}$は互いに素（$\mathfrak{p} + \mathfrak{q} = \mathcal{O}_K$）であり、$x + y = 1$（$x \in \mathfrak{p},\ y \in \mathfrak{q}$）をとれば任意の$e, f \in \mathbb{N}$に対して二項展開

$$
1 = (x + y)^{e + f - 1} = \sum_{k=0}^{e + f - 1} \binom{e + f - 1}{k} x^{e + f - 1 - k} y^k
$$

において$k \le f - 1$の項は$x^e \in \mathfrak{p}^e$、$k \ge f$の項は$y^f \in \mathfrak{q}^f$を含むから$\mathfrak{p}^e + \mathfrak{q}^f = \mathcal{O}_K$が従う。

定理 43.2 (3)の絶対値の役割を実$2$次体$K = \mathbb{Q}(\sqrt{2})$（$\mathcal{O}_K = \mathbb{Z}[\sqrt{2}]$）で確かめよう。$\alpha := 1 + 2\sqrt{2}$は$\mathrm{N}(\alpha) = 1^2 - 2 \cdot 2^2 = -7 < 0$をもち、表現行列$M_\alpha = \begin{pmatrix} 1 & 4 \\ 2 & 1 \end{pmatrix}$にユニモジュラ行列$U = \begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix}$を左から掛けると

$$
T = U M_\alpha = \begin{pmatrix} 1 & 4 \\ 0 & 7 \end{pmatrix}
$$

となる。商$\mathcal{O}_K/\alpha\mathcal{O}_K \cong \mathbb{Z}^2/T\mathbb{Z}^2$の代表元は変形後の座標で${}^t(0, j)$（$0 \le j < 7$）の$7$個（位数$7$）となり、確かに$\mathrm{N}(\alpha\mathcal{O}_K) = \lvert -7\rvert = 7$である。さらに$\alpha \notin \mathcal{O}_K^\times$より$1 + \alpha\mathcal{O}_K \ne 0$であり、加法群の素数位数$7$から$1 + \alpha\mathcal{O}_K$の加法位数は$7$となるため、自然な準同型$\mathbb{Z} \to \mathcal{O}_K/\alpha\mathcal{O}_K$は全射で核が$7\mathbb{Z}$、よって環同型$\mathcal{O}_K/\alpha\mathcal{O}_K \cong \mathbb{Z}/7\mathbb{Z}$も得る。

これで冒頭の問いにも答えが得られた。$\mathbb{Z}[\sqrt{-5}]$での$6$の$2$通りの分解は、単項でない素イデアル$\mathfrak{p}_2, \mathfrak{p}_3, \mathfrak{p}_3'$へ進めることでただ$1$つの素イデアル分解$6\mathcal{O}_K = \mathfrak{p}_2^2\mathfrak{p}_3\mathfrak{p}_3'$へ合流する（<!--ex:number-fields#exr-43-3|問題 {n}.3-->[問題 43.3](../exercises/ex43.md#exr-43-3)<!--/ex-->；補題 43.2 の整閉性を外した部分環$\mathbb{Z}[\sqrt{-3}]$の反例は<!--ex:number-fields#exr-43-4|問題 {n}.4-->[問題 43.4](../exercises/ex43.md#exr-43-4)<!--/ex-->で確かめる）。そして定理 43.2 の素イデアル一意分解と絶対ノルムの乗法性$\mathrm{N}(\mathfrak{a}\mathfrak{b}) = \mathrm{N}(\mathfrak{a})\mathrm{N}(\mathfrak{b})$をもとに、<!--ch:dedekind-hecke-->[第45章](./ch45-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->では$\operatorname{Re}(s) > 1$における絶対収束も確認して**デデキントゼータ関数**

$$
\zeta_K(s) := \sum_{\mathfrak{a} \ne (0)} \mathrm{N}(\mathfrak{a})^{-s} = \prod_{\mathfrak{p} \ne (0)} \bigl(1 - \mathrm{N}(\mathfrak{p})^{-s}\bigr)^{-1}
$$

のオイラー積を証明する。

::: tip ここを覚えておこう（後の章への伏線）：素数の分解法則・不活性素数とデデキントゼータ関数
- **不活性素数とCM体への道（<!--ch:cm-fields-inert-primes-->[第44章](./ch44-cm-fields-and-inert-primes.md)<!--/ch-->の予告）**
  定理 43.2 (3)より$2$次体では有理素数$p$に対し$\mathrm{N}(p\mathcal{O}_K) = p^2$です。次章では基本判別式$\Delta$の二次指標$\chi_\Delta(p)$によって$p\mathcal{O}_K$が「$2$つの異なる素イデアルへ分解する（$\chi_\Delta(p) = 1$）」「素イデアルのまま留まる不活性素数（$\chi_\Delta(p) = -1$）」「平方になる分岐素数（$\chi_\Delta(p) = 0$）」の$3$通りに分かれる法則を証明し、CM体（虚数乗法体）の構造へ進みます。
- **デデキントゼータ関数とヘッケ$L$関数（<!--ch:dedekind-hecke-->[第45章](./ch45-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->の予告）**
  そこでは$\zeta_K(s)$のオイラー積を厳密に証明したうえで、$2$次体では$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$と分解することを導き、さらにヘッケ$L$関数を構成します。
:::

---

<a id="sec-43-6"></a>
## §43.6 演習問題

---

<a id="col-43-01"></a>
::: info 章末余白コラム：クンマーの理想数（1846〜1847年）とデデキントのイデアル（1871年）
#### 1. クンマーの理想数（1846〜1847年）

$1$の冪根から作る円分整数の環で<!--ref:number-fields#sec-43-4|§{n}.4-->[§43.4](#sec-43-4)<!--/ref-->と同様の一意分解の破綻に直面したドイツの数学者**エルンスト・クンマー**（Ernst Kummer）は、分解を回復する「理想複素数（理想数）」を導入した。

しばしば「1847年に**ガブリエル・ラメ**（Gabriel Lamé）がフェルマーの最終定理について誤った証明を発表したあと、その対処として理想数が生まれた」と語られるが、この時系列は歴史的事実と異なる。クンマーはすでに**1846年**の報告で理想数の考えを発表し、続いて**1847年**の『クレレ誌』（*Journal für die reine und angewandte Mathematik*）第35巻にもその理論を掲載している（[`[IdealHist]`](../references/bibliography.md#bib-idealhist)）。

#### 2. デデキントによるイデアルの定式化（1871年）

クンマーの理想数が環の元の積を通じて間接的に定義されていたのに対し、一般の代数体の整数環の内部に実在する部分集合として分解理論を再構成したのがドイツの数学者**リヒャルト・デデキント**（Richard Dedekind）である。

デデキントはディリクレの講義録を編集・増補した『数論講義』（*Vorlesungen über Zahlentheorie*）の**1871年**刊行の**第2版補遺X**（Supplement X）において、クンマーの理想数にちなみ**イデアル**（Ideal）と呼ばれる部分集合を導入して素イデアル一意分解の枠組みを築いた（[`[IdealHist]`](../references/bibliography.md#bib-idealhist)）。なお本編（<!--ref:number-fields#thm-43-2|定理 {n}.2-->[定理 43.2](#thm-43-2)<!--/ref-->）の行列式トリックと逆イデアル$\mathfrak{p}^{-1}$による証明は、1871年補遺Xの原証明そのままではなく、デデキント環の条件に基づく現代の再構成である。
:::
