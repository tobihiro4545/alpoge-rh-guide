# 第<!--chnum:number-fields-->42<!--/chnum-->章 代数体と代数的整数環——2次体と素イデアル一意分解の世界

<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->では、ディリクレ$L$関数の一般化リーマン予想（<!--ref:dirichlet-grh#def-41-1|第{n}章 定義 {n}.1-->[第41章 定義 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-1)<!--/ref-->――法$q = 1$の特別場合としてリーマンゼータ関数$\zeta(s)$のリーマン予想を含む）を、実重みの残差$R_q(x)$（<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->）に対する片側上界へと帰着させた（<!--ref:dirichlet-grh#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->・<!--ref:dirichlet-grh#cor-41-1|系 {n}.1-->[系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->）。ここで中心的な役割を果たしたのは、素数$d \equiv 7 \pmod 8$に付随する原始実奇指標$\chi_{-d}$（<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->）による重み因子$1 - \chi_{-d}(n)$と合同条件$n \equiv 1 \pmod q$である。

では、この片側上界（<!--ch:main-inequality-->[第56章](../outline.md#ch-main-inequality)<!--/ch-->で導く主要不等式）を整数の世界でどのように生み出すのだろうか。<!--ref:stepanov#sec-34-4|第{n}章 §{n}.4-->[第34章 §34.4](./ch34-stepanov-method-proof.md#sec-34-4)<!--/ref-->で確認した通り、有限体上の多項式環ではフロベニウス写像の加法性とハッセ微分による重複度条件を$1$本の補助多項式の次数で縛れたが、有理整数環$\mathbb{Z}$のままでは$q$乗写像が加法的でなく、同じ仕組みをそのまま移すことはできない。

ここから始まる**第VI部「数体・エルミート格子と有限次元保型形式」**（<!--ch:number-fields..lattice-theta-poincare-->[第42章](./ch42-number-fields-and-inert-primes.md)〜[第46章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->）では、有理数体$\mathbb{Q}$に代数方程式の根を付け加えた**代数体**とその**整数環**$\mathcal{O}_K$へ舞台を広げる。後の章の予告として、<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の重み因子$1 - \chi_{-d}(p)$が$2$になる素数$\chi_{-d}(p) = -1$は、次章（<!--ch:cm-fields-inert-primes-->[第43章](../outline.md#ch-cm-fields-inert-primes)<!--/ch-->）において虚$2$次体$\mathbb{Q}(\sqrt{-d})$の中で分解せず素イデアルに留まる「不活性素数」として捉え直され、続く<!--ch:dedekind-hecke..lattice-theta-poincare-->[第44章](../outline.md#ch-dedekind-hecke)〜[第46章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->および第VII部（<!--ch:cm-theta-behrend..main-inequality-->[第49章](../outline.md#ch-cm-theta-behrend)〜[第56章](../outline.md#ch-main-inequality)<!--/ch-->、[`[Alp26]`](../references/bibliography.md#bib-alp26)・[`[Ser26]`](../references/bibliography.md#bib-ser26)）で高い可除性と行列式評価を支える土台になる。

本章ではまず<!--ref:number-fields#sec-42-1|§{n}.1-->[§42.1](#sec-42-1)<!--/ref-->で、代数体$K$と代数的整数$\mathcal{O}_K$が環をなすことを線形代数の行列式トリックで証明し、トレース・ノルム・判別式と整基底の存在を確立する。続く<!--ref:number-fields#sec-42-2|§{n}.2-->[§42.2](#sec-42-2)<!--/ref-->では、$0, 1$を除くすべての無平方整数$D$について$2$次体$\mathbb{Q}(\sqrt{D})$の整基底と基本判別式$\Delta$を$D \bmod 4$で決定する。最後の<!--ref:number-fields#sec-42-3|§{n}.3-->[§42.3](#sec-42-3)<!--/ref-->では、$\mathbb{Z}[\sqrt{-5}]$における元の分解の破綻を手計算で確認したうえで、それを救う**イデアルと素イデアル一意分解**および絶対ノルム$\mathrm{N}(\mathfrak{a})$の乗法性を築く。

---

<a id="sec-42-1"></a>
## §42.1 代数的整数の環構造とトレース・ノルム・判別式

::: prereq
### ユークリッドの補題と算術の基本定理 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-1-1|定理 {n}.1-->[定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
整数におけるユークリッドの補題$p \mid ab \implies p \mid a \text{ または } p \mid b$と素因数分解の一意性。

### 可換環・整域・分数体と準同型定理 | <!--ref:polynomial-rings#def-26-1|第{n}章 §{n}.1 定義 {n}.1-->[第26章 §26.1 定義 26.1](./ch26-ideals-and-polynomial-rings.md#def-26-1)<!--/ref-->・<!--ref:polynomial-rings#prop-26-1|§{n}.2 命題 {n}.1-->[§26.2 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref-->
単位的可換環、部分環、整域、体、環準同型、第一同型定理および分数体$\operatorname{Frac}(R)$。

### 体上の多項式環の単項イデアル性と剰余体 | <!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:polynomial-rings#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref-->
体$F$上の$F[X]$における割り算、非零イデアルの単項生成性、既約多項式$P$による剰余体$F[X]/(P)$。

### 素体$\mathbb{F}_p$の整域性と環の標数 | <!--ref:polynomial-rings#lem-26-1|第{n}章 §{n}.2 補題 {n}.1-->[第26章 §26.2 補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref-->・<!--ref:finite-fields#prop-27-1|第{n}章 §{n}.1 命題 {n}.1-->[第27章 §27.1 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref-->
素体$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$が体であること、および$\operatorname{char}(R)$の定義。
:::

有理数$\mathbb{Q}$に虚数単位$i = \sqrt{-1}$を付け加えた集合$\mathbb{Q}(i) := \{r + si : r, s \in \mathbb{Q}\}$を思い浮かべよう。$(r + si)^{-1} = \frac{r - si}{r^2 + s^2} \in \mathbb{Q}(i)$となるため$\mathbb{Q}(i)$は四則演算が閉じた体をなし、$(1, i)$を基底とする$\mathbb{Q}$上の$2$次元ベクトル空間になる。

では、$\mathbb{Q}(i)$の中で有理整数$\mathbb{Z}$の役割を担う「整数」はどの元だろうか。$3 + 2i$は整数係数の方程式$(X - 3)^2 + 4 = X^2 - 6X + 13 = 0$の根であるが、見かけの分母が$2$である$\omega := \frac{1 + i\sqrt{3}}{2} \in \mathbb{Q}(\sqrt{-3})$も計算してみると

$$
\omega^2 - \omega + 1 = \frac{-2 + 2i\sqrt{3}}{4} - \frac{1 + i\sqrt{3}}{2} + 1 = 0
$$

を満たす。これに対し有理数$\frac{1}{2}$は$2X - 1 = 0$の根だが、最高次係数が$1$の整数係数多項式$X^m + c_{m-1}X^{m-1} + \cdots + c_0 \in \mathbb{Z}[X]$の根にはなり得ない。この「最高次係数が$1$（モニック）な整数係数多項式の根」という条件が、一般の代数体において正しい整数概念を与える。

ところが、この条件だけを眺めると1つの疑問が湧く。たとえば$\alpha = \sqrt{2}$は$X^2 - 2 = 0$の根、$\beta = \sqrt{3}$は$X^2 - 3 = 0$の根であるが、和$\alpha + \beta = \sqrt{2} + \sqrt{3}$は再びモニック整数係数多項式の根になるだろうか。直接消去すると$(\alpha + \beta)^2 = 5 + 2\sqrt{6}$から$((\alpha + \beta)^2 - 5)^2 - 24 = 0$と$4$次式が出てくるが、任意の拡大次数$n$で和や積ごとに消去計算を手で行うのは現実的でない。そこで線形代数の行列式を用いて、和・差・積の閉性を一挙に証明する舞台を整えよう。

<a id="def-42-1"></a>
> **定義 42.1（代数体・拡大次数・最小多項式と整数環$\mathcal{O}_K$）**
> 1. **代数体と拡大次数**
>    有理数体$\mathbb{Q}$を部分体として含む体$K$であって、$\mathbb{Q}$上のベクトル空間としての次元$n := [K : \mathbb{Q}] := \dim_{\mathbb{Q}} K$が有限の正整数であるものを**代数体**（algebraic number field、または**数体** number field）といい、$n = [K : \mathbb{Q}]$を$K$の**拡大次数**（degree）という。以下、有限次拡大を$\mathbb{C}$の部分体として実現して考えることも、抽象体として扱うことも同じ議論で扱える。
> 2. **最小多項式**
>    代数体$K$の任意の元$\alpha \in K$に対し、$n + 1$個の元$1, \alpha, \dots, \alpha^n$は$\mathbb{Q}$上線形従属であるため、代入環準同型$\operatorname{ev}_\alpha\colon \mathbb{Q}[X] \to K$（$f(X) \mapsto f(\alpha)$）の核$\ker(\operatorname{ev}_\alpha)$は非零イデアルである。<!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (3)により$\ker(\operatorname{ev}_\alpha) = (m_\alpha(X))$となる一意なモニック多項式$m_\alpha(X) \in \mathbb{Q}[X]$（$\deg m_\alpha \ge 1$）が存在し、これを$\alpha$の$\mathbb{Q}$上の**最小多項式**（minimal polynomial）という。
> 3. **代数的整数と整数環$\mathcal{O}_K$**
>    元$\alpha \in K$に対し、$f(\alpha) = 0$を満たす最高次係数$1$の整数係数多項式
>
>    $$
>    f(X) = X^m + c_{m-1}X^{m-1} + \cdots + c_1 X + c_0 \in \mathbb{Z}[X] \qquad (m \in \mathbb{N})
>    $$
>
>    が存在するとき、$\alpha$を**代数的整数**（algebraic integer）という。代数体$K$に属する代数的整数全体の集合を
>
>    $$
>    \mathcal{O}_K := \{\alpha \in K : \alpha \text{ は代数的整数}\}
>    $$
>
>    と記し、$K$の**整数環**（ring of integers）と呼ぶ。

（補足：直後の補題 42.1 で$\mathcal{O}_K$が実際に$K$の部分環をなすことを確かめる。）

定義 42.1 (2)において、像$\mathbb{Q}[\alpha] := \operatorname{Im}(\operatorname{ev}_\alpha)$は体$K$の部分環であり、$K$上の線形空間として$1, \alpha, \dots, \alpha^{d-1}$（$d = \deg m_\alpha$）で張られるため有限次元である。有限次元の整域では左乗法写像$x \mapsto yx$（$y \ne 0$）が単射ゆえ線形代数により全射（逆元が存在）となるため、$\mathbb{Q}[\alpha]$は$\alpha$を含む最小の部分体$\mathbb{Q}(\alpha)$に一致し、<!--ref:polynomial-rings#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref--> (1)と<!--ref:polynomial-rings#thm-26-1|定理 {n}.1-->[定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)より$m_\alpha(X)$は有理数係数の多項式として常に既約になる<!--mn:mn-42-1-->。

::: margin mn-42-1 | 最小多項式の性質 | 有理数係数の多項式として常に既約になる
有限次拡大$K/\mathbb{Q}$の元$\alpha$は$\mathbb{Q}[\alpha] \cong \mathbb{Q}[X]/(m_\alpha(X))$を生成するため、最小多項式$m_\alpha$は常に$\mathbb{Q}[X]$上で既約であり、$\alpha$を根に持つ任意の$g \in \mathbb{Q}[X]$は$m_\alpha \mid g$を満たします。
:::

それでは、代数的整数の和と積が再び代数的整数になること、および最小多項式による判定法（モニック版ガウスの補題）をまとめて証明しよう。

<a id="lem-42-1"></a>
> **補題 42.1（行列式トリック・代数的整数の環閉性と最小多項式の整性）**
> $K$を拡大次数$n = [K : \mathbb{Q}]$の代数体とする。
>
> 1. **有限生成$\mathbb{Z}$加群による特徴づけ（行列式トリック）**
>    元$\alpha \in K$について、次の$2$条件は同値である。
>    - (a) $\alpha \in \mathcal{O}_K$（$\alpha$は代数的整数である）。
>    - (b) すべてが$0$ではない有限個の元$v_1, \dots, v_m \in K$（$\mathbb{Q}$上線形独立である必要はない）の整数係数一次結合全体$M := \mathbb{Z}v_1 + \cdots + \mathbb{Z}v_m$（$M \ne \{0\}$）が存在して、$\alpha M \subseteq M$を満たす。
> 2. **環閉性・$\mathbb{Q}$の整閉性と分母払い**
>    $\mathcal{O}_K$は$K$の部分環（したがって整域）であり、$\mathcal{O}_K \cap \mathbb{Q} = \mathbb{Z}$を満たす。さらに任意の$\beta \in K$に対して、ある正整数$c \in \mathbb{N}$が存在して$c\beta \in \mathcal{O}_K$となる（とくに$\operatorname{Frac}(\mathcal{O}_K) = K$である）。
> 3. **モニック版ガウスの補題と最小多項式判定**
>    モニック多項式$f(X) \in \mathbb{Z}[X]$がモニック多項式$g(X), h(X) \in \mathbb{Q}[X]$の積$f(X) = g(X)h(X)$に分解するならば、$g(X), h(X) \in \mathbb{Z}[X]$である。したがって任意の$\alpha \in K$に対して
>
>    $$
>    \alpha \in \mathcal{O}_K \iff m_\alpha(X) \in \mathbb{Z}[X]
>    $$
>
>    が成り立つ。

**証明.** **(1) [(a) $\implies$ (b)]** $\alpha \in \mathcal{O}_K$ならあるモニック多項式$X^m + c_{m-1}X^{m-1} + \cdots + c_0 \in \mathbb{Z}[X]$（$m \ge 1$）で$\alpha^m = -\sum_{j=0}^{m-1} c_j \alpha^j$となる。$v_j := \alpha^{j-1}$（$1 \le j \le m$）とおけば$v_1 = 1 \ne 0$ゆえ$M := \mathbb{Z}v_1 + \cdots + \mathbb{Z}v_m \ne \{0\}$であり、$\alpha v_j = v_{j+1} \in M$（$1 \le j < m$）かつ$\alpha v_m = \alpha^m \in M$から$\alpha M \subseteq M$が成り立つ。

**[(b) $\implies$ (a)]** $M = \mathbb{Z}v_1 + \cdots + \mathbb{Z}v_m \ne \{0\}$が$\alpha M \subseteq M$を満たすとする。各$1 \le i \le m$について$\alpha v_i \in M$ゆえ、ある整数行列$A = (a_{ij}) \in M_m(\mathbb{Z})$が存在して

$$
\alpha v_i = \sum_{j=1}^m a_{ij} v_j \qquad (1 \le i \le m)
$$

と書ける。移項すると$m$次正方行列$B := \alpha I_m - A \in M_m(K)$と列ベクトル$\mathbf{v} := {}^t(v_1, \dots, v_m) \in K^m$に対して$B\mathbf{v} = \mathbf{0}$が成り立つ。

ここで$K$を成分とする行列$B$の余因子行列（余因子を転置した行列）を$\widetilde{B} \in M_m(K)$とすると、線形代数の基本恒等式$\widetilde{B}B = (\det B)I_m$より、左から$\widetilde{B}$を掛けて

$$
(\det B)\mathbf{v} = \widetilde{B}(B\mathbf{v}) = \mathbf{0}
$$

を得る（この操作は$v_1, \dots, v_m$が$\mathbb{Q}$上線形従属であってもそのまま成り立つ）。$M \ne \{0\}$より少なくとも$1$つの成分$v_{j_0} \ne 0$が存在し、$(\det B)v_{j_0} = 0$を体$K$内で$v_{j_0}^{-1}$を掛けて割れば$\det(\alpha I_m - A) = \det B = 0$となる。特性多項式$f(X) := \det(X I_m - A)$を展開すれば、$X^m$の係数は$1$で残りの係数は整数となり、$f(\alpha) = 0$から代数的整数であることが確定する<!--mn:mn-42-2-->。

::: margin mn-42-2 | 基底を選ばない利点 | 代数的整数であることが確定する
行列式トリックでは生成元$v_1, \dots, v_m$が線形独立である必要がないため、$\alpha, \beta$の積で作られる$m = rs$個の元$\alpha^i \beta^j$のあいだに自明でない関係式が隠れていても、そのまま$m \times m$行列$A$を組むだけで環閉性が従います。
:::

**(2)** まず$0$は$X = 0$の根、$1$は$X - 1 = 0$の根ゆえ$0, 1 \in \mathcal{O}_K$である。次に$\alpha, \beta \in \mathcal{O}_K$を任意にとると、それぞれのモニック整数係数多項式の次数$r, s \ge 1$を用いて$1, \alpha, \dots, \alpha^{r-1}$の生成元と$1, \beta, \dots, \beta^{s-1}$の生成元から積の族

$$
M := \sum_{i=0}^{r-1}\sum_{j=0}^{s-1} \mathbb{Z}\,\alpha^i\beta^j \subseteq K
$$

を作れる。$1 = \alpha^0\beta^0 \in M$ゆえ$M \ne \{0\}$であり、$\alpha^r \in \sum_{i=0}^{r-1}\mathbb{Z}\alpha^i$および$\beta^s \in \sum_{j=0}^{s-1}\mathbb{Z}\beta^j$から$\alpha M \subseteq M$かつ$\beta M \subseteq M$が成り立つ。

したがって$(\alpha \pm \beta)M \subseteq M$および$(\alpha\beta)M \subseteq M$が従い、(1)によって$\alpha + \beta,\ \alpha - \beta,\ \alpha\beta \in \mathcal{O}_K$となる。よって$\mathcal{O}_K$は$K$の部分環（整域）である。

次に有理数$q = a/b \in \mathcal{O}_K \cap \mathbb{Q}$（$a \in \mathbb{Z},\ b \in \mathbb{N},\ \gcd(a, b) = 1$）を考えると、ある$c_0, \dots, c_{m-1} \in \mathbb{Z}$で$(a/b)^m + c_{m-1}(a/b)^{m-1} + \cdots + c_0 = 0$、両辺に$b^m$を掛けて$a^m = -b(c_{m-1}a^{m-1} + \cdots + c_0 b^{m-1})$となる。

もし$b > 1$なら素因数$p \mid b$が$a^m$を割り切り、<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref--> (2)（ユークリッドの補題）より$p \mid a$となって$\gcd(a, b) = 1$に反する。よって$b = 1$、すなわち$\mathcal{O}_K \cap \mathbb{Q} = \mathbb{Z}$である（$\mathbb{Z} \subseteq \mathcal{O}_K$は$X - a = 0$の根となることから成り立つ）。

さらに任意の$\beta \in K$に対し、最小多項式$m_\beta(X) = X^d + q_{d-1}X^{d-1} + \cdots + q_0 \in \mathbb{Q}[X]$の係数$q_j$の分母の公倍数$c \in \mathbb{N}$を選ぶと、すべての$j$で$c q_j \in \mathbb{Z}$となる。等式$m_\beta(\beta) = 0$に$c^d$を掛けると

$$
(c\beta)^d + (c q_{d-1})(c\beta)^{d-1} + (c^2 q_{d-2})(c\beta)^{d-2} + \cdots + c^d q_0 = 0
$$

となり、各係数が整数で最高次係数が$1$ゆえ$c\beta \in \mathcal{O}_K$である。よって$\beta = (c\beta)/c \in \operatorname{Frac}(\mathcal{O}_K)$となり$\operatorname{Frac}(\mathcal{O}_K) = K$が従う。

**(3)** モニック多項式$f \in \mathbb{Z}[X]$がモニック多項式$g, h \in \mathbb{Q}[X]$の積$f = gh$に分解したとする。$g$の各係数の分母の最小公倍数$a \in \mathbb{N}$と$h$の各係数の分母の最小公倍数$b \in \mathbb{N}$をとると、$\widetilde{g}(X) := a g(X) \in \mathbb{Z}[X]$および$\widetilde{h}(X) := b h(X) \in \mathbb{Z}[X]$は、それぞれ全係数の最大公約数が$1$の整数係数多項式になる（もし素数$p$が$\widetilde{g}$の全係数を割るなら$(a/p)g \in \mathbb{Z}[X]$となり$a$の最小性に反する）。

等式$ab f(X) = \widetilde{g}(X)\widetilde{h}(X)$を考える。もし$ab > 1$ならば素因数$p \mid ab$が存在し、各係数を$p$で割った余りへ写す還元準同型$\pi_p\colon \mathbb{Z}[X] \to \mathbb{F}_p[X]$をとると、左辺の像は$\pi_p(ab f) = 0$である。ところが$\widetilde{g}, \widetilde{h}$はともに全係数が$p$で割り切れるわけではないため$\pi_p(\widetilde{g}) \ne 0$かつ$\pi_p(\widetilde{h}) \ne 0$となり、$\pi_p(\widetilde{g})\pi_p(\widetilde{h}) = 0$は<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (1)の$\mathbb{F}_p[X]$の整域性に矛盾する。よって$ab = 1$、すなわち$a = b = 1$であり$g, h \in \mathbb{Z}[X]$を得る。

後半の同値性については、$m_\alpha \in \mathbb{Z}[X] \implies \alpha \in \mathcal{O}_K$は定義から直ちに従う。逆に$\alpha \in \mathcal{O}_K$ならば、あるモニック多項式$f \in \mathbb{Z}[X]$で$f(\alpha) = 0$、よって$f \in \ker(\operatorname{ev}_\alpha) = (m_\alpha)$となり、$\mathbb{Q}[X]$において$f = m_\alpha q$と書ける。$f$と$m_\alpha$がともにモニックであるため$q \in \mathbb{Q}[X]$もモニックであり、前半のガウスの補題から$m_\alpha \in \mathbb{Z}[X]$が確定する。$\blacksquare$

ここで$\mathcal{O}_K$が$\mathbb{Q}$の整数環$\mathbb{Z}$と同じように「有限の階数$n = [K : \mathbb{Q}]$の自由アーベル群」をなすかどうかを調べよう。そのための強力な測定器が、線形代数の跡と行列式から定義される**トレース**、**ノルム**、**判別式**である。

たとえば$K = \mathbb{Q}(i)$の基底$(1, i)$上で元$\alpha = a + bi$を左から掛ける写像$L_\alpha(x) := \alpha x$を計算すると、$L_\alpha(1) = a + bi$、$L_\alpha(i) = -b + ai$となるから表現行列は$\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$である。この跡は$2a$、行列式は$a^2 + b^2$になり、$\alpha \in \mathbb{Z}[i]$ならどちらも整数に落ちる。この操作を一般の$n$次代数体へ広げよう。

<a id="def-42-2"></a>
> **定義 42.2（トレース・ノルムと基底の判別式）**
> $K$を拡大次数$n = [K : \mathbb{Q}]$の代数体とする。
>
> 1. **トレースとノルム**
>    任意の$\alpha \in K$に対し、左乗法写像$L_\alpha\colon K \to K$（$L_\alpha(x) := \alpha x$）は$\mathbb{Q}$-線形写像である。$K$の任意の$\mathbb{Q}$-基底$(v_1, \dots, v_n)$に関する$L_\alpha$の表現行列を$M_\alpha \in M_n(\mathbb{Q})$（すなわち$\alpha v_j = \sum_{i=1}^n (M_\alpha)_{ij} v_i$）とおくとき、$\alpha$の**トレース**（trace）および**ノルム**（norm）を
>
>    $$
>    \begin{aligned}
>    \operatorname{Tr}_{K/\mathbb{Q}}(\alpha) &:= \operatorname{tr}(M_\alpha) \in \mathbb{Q}, \\
>    \mathrm{N}_{K/\mathbb{Q}}(\alpha) &:= \det(M_\alpha) \in \mathbb{Q}
>    \end{aligned}
>    $$
>
>    と定める（他の$\mathbb{Q}$-基底へ取り替えても$M_\alpha$は$P^{-1}M_\alpha P$と相似変換されるため、跡と行列式は基底の選び方に依らず一意に定まる）。文脈上体$K$が固定されているときは$\operatorname{Tr}(\alpha),\ \mathrm{N}(\alpha)$とも略記する。
> 2. **元の組の判別式**
>    $n$個の元の組$(v_1, \dots, v_n) \in K^n$に対し、その**判別式**（discriminant）を
>
>    $$
>    \operatorname{disc}(v_1, \dots, v_n) := \det\Bigl(\operatorname{Tr}_{K/\mathbb{Q}}(v_i v_j)\Bigr)_{1 \le i, j \le n} \in \mathbb{Q}
>    $$
>
>    と定義する。

次の命題 42.1 で、代数的整数のトレース・ノルムの整数性、単元判定、標数$0$特有のトレース形式の非退化性、そして整数環$\mathcal{O}_K$が階数$n$の自由アーベル群となること（整基底と体の判別式$d_K$の存在）を一気に確立する。

<a id="prop-42-1"></a>
> **命題 42.1（トレース・ノルムの整数値性・非退化性と整基底・体判別式$d_K$）**
> $K$を拡大次数$n = [K : \mathbb{Q}]$の代数体とする。
>
> 1. **最小多項式表示・整数値性と単元判定**
>    $\operatorname{Tr}_{K/\mathbb{Q}}\colon K \to \mathbb{Q}$は$\mathbb{Q}$-線形で$\operatorname{Tr}_{K/\mathbb{Q}}(1) = n$を満たし、$\mathrm{N}_{K/\mathbb{Q}}\colon K \to \mathbb{Q}$は乗法的（$\mathrm{N}_{K/\mathbb{Q}}(\alpha\beta) = \mathrm{N}_{K/\mathbb{Q}}(\alpha)\mathrm{N}_{K/\mathbb{Q}}(\beta)$）で$c \in \mathbb{Q}$に対し$\mathrm{N}_{K/\mathbb{Q}}(c) = c^n$を満たす。また$\alpha \in K$の最小多項式を$m_\alpha(X) = X^d + c_{d-1}X^{d-1} + \cdots + c_0 \in \mathbb{Q}[X]$とおくと、$d$は$n$を割り切り（$r := n/d \in \mathbb{N}$）、
>
>    $$
>    \begin{aligned}
>    \operatorname{Tr}_{K/\mathbb{Q}}(\alpha) &= -r\,c_{d-1}, \\
>    \mathrm{N}_{K/\mathbb{Q}}(\alpha) &= (-1)^n c_0^r
>    \end{aligned}
>    $$
>
>    が成り立つ。とくに$\alpha \in \mathcal{O}_K$ならば$\operatorname{Tr}_{K/\mathbb{Q}}(\alpha) \in \mathbb{Z}$かつ$\mathrm{N}_{K/\mathbb{Q}}(\alpha) \in \mathbb{Z}$であり、さらに$\alpha \in \mathcal{O}_K$に対して
>
>    $$
>    \alpha \in \mathcal{O}_K^\times \iff \mathrm{N}_{K/\mathbb{Q}}(\alpha) = \pm 1
>    $$
>
>    が成り立つ。
> 2. **トレース対の非退化性と判別式の変換則**
>    対称$\mathbb{Q}$-双線形形式$B(x, y) := \operatorname{Tr}_{K/\mathbb{Q}}(xy)$は$K$上非退化である（すなわち$x \in K \setminus \{0\}$ならば$B(x, y) \ne 0$となる$y \in K$が存在する）。したがって$K$の任意の$\mathbb{Q}$-基底$(v_1, \dots, v_n)$に対して$\operatorname{disc}(v_1, \dots, v_n) \ne 0$であり、さらに$w_j = \sum_{i=1}^n p_{ij} v_i$（$P = (p_{ij}) \in M_n(\mathbb{Q})$）と変換するとき
>
>    $$
>    \operatorname{disc}(w_1, \dots, w_n) = (\det P)^2\,\operatorname{disc}(v_1, \dots, v_n)
>    $$
>
>    が成り立つ。
> 3. **整基底と代数体の判別式$d_K$**
>    $\mathcal{O}_K$は加法群として階数$n = [K : \mathbb{Q}]$の自由アーベル群である。すなわち$\mathcal{O}_K = \mathbb{Z}\omega_1 \oplus \cdots \oplus \mathbb{Z}\omega_n$を満たす組$(\omega_1, \dots, \omega_n) \in \mathcal{O}_K^n$（これを$K$の**整基底** integral basis という）が存在する。このとき値
>
>    $$
>    d_K := \operatorname{disc}(\omega_1, \dots, \omega_n) \in \mathbb{Z} \setminus \{0\}
>    $$
>
>    は整基底の選び方に依らず一意に定まり、$d_K$を$K$の**判別式**（discriminant）という。

**証明.** **(1)** $L_{\alpha + \beta} = L_\alpha + L_\beta$、$L_{c\alpha} = c L_\alpha$（$c \in \mathbb{Q}$）、$L_{\alpha\beta} = L_\alpha \circ L_\beta$、$L_c = c I_n$より表現行列はそれぞれ$M_{\alpha+\beta} = M_\alpha + M_\beta$、$M_{c\alpha} = c M_\alpha$、$M_{\alpha\beta} = M_\alpha M_\beta$、$M_c = c I_n$となる。よって$\operatorname{Tr}$の$\mathbb{Q}$-線形性と$\operatorname{Tr}(1) = n$、および$\mathrm{N}$の乗法性と$\mathrm{N}(c) = c^n$が従う。

次に$\alpha \in K$をとり、部分体$F := \mathbb{Q}(\alpha) \subseteq K$を考える。$K$は$F$上の有限次元ベクトル空間でもあり、その基底$w_1, \dots, w_r \in K$（$r := \dim_F K \ge 1$）をとる。一方、$F$の$\mathbb{Q}$-基底は$1, \alpha, \dots, \alpha^{d-1}$（$d = \deg m_\alpha$）であるから、積の族$\{\alpha^i w_j : 0 \le i \le d - 1,\ 1 \le j \le r\}$は$K$の$\mathbb{Q}$-基底をなし、特に$n = dr$すなわち$d \mid n$となる。

この基底を$j = 1, \dots, r$ごとのブロック$(w_j, \alpha w_j, \dots, \alpha^{d-1} w_j)$の順に並べて$L_\alpha$の表現行列を作ると、$\alpha(\alpha^i w_j) = \alpha^{i+1} w_j$（$0 \le i \le d - 2$）および$\alpha(\alpha^{d-1} w_j) = (-c_0 - c_1 \alpha - \cdots - c_{d-1}\alpha^{d-1})w_j$となるから、$M_\alpha$は$d \times d$同伴行列

$$
C(m_\alpha) := \begin{pmatrix}
0 & 0 & \cdots & 0 & -c_0 \\
1 & 0 & \cdots & 0 & -c_1 \\
0 & 1 & \cdots & 0 & -c_2 \\
\vdots & \vdots & \ddots & \vdots & \vdots \\
0 & 0 & \cdots & 1 & -c_{d-1}
\end{pmatrix}
$$

を対角線上に$r$個並べたブロック対角行列になる（$d = 1$のときは$1 \times 1$行列$(-c_0)$である）。

対角成分の和は$r(-c_{d-1})$ゆえ$\operatorname{Tr}_{K/\mathbb{Q}}(\alpha) = -r c_{d-1}$である。また$C(m_\alpha)$の第$1$行に関する余因子展開（$d \ge 2$のとき第$(1, d)$成分$-c_0$の小行列式が$(d - 1) \times (d - 1)$下三角行列$I_{d-1}$の行列式$1$に等しく符号$(-1)^{1 + d}$が付く）より$\det C(m_\alpha) = (-1)^d c_0$であるから、$\mathrm{N}_{K/\mathbb{Q}}(\alpha) = ((-1)^d c_0)^r = (-1)^{dr} c_0^r = (-1)^n c_0^r$を得る。

とくに$\alpha \in \mathcal{O}_K$なら補題 42.1 (3)より$m_\alpha \in \mathbb{Z}[X]$ゆえ$c_{d-1}, c_0 \in \mathbb{Z}$、従って$\operatorname{Tr}(\alpha), \mathrm{N}(\alpha) \in \mathbb{Z}$となる。

単元判定については、$\alpha \in \mathcal{O}_K^\times$なら$\alpha\beta = 1$なる$\beta \in \mathcal{O}_K$が存在し、$\mathrm{N}(\alpha)\mathrm{N}(\beta) = \mathrm{N}(1) = 1$かつ$\mathrm{N}(\alpha), \mathrm{N}(\beta) \in \mathbb{Z}$ゆえ$\mathrm{N}(\alpha) = \pm 1$である。逆に$\alpha \in \mathcal{O}_K$かつ$\mathrm{N}(\alpha) = \pm 1$なら$c_0^r = \pm 1$かつ$c_0 \in \mathbb{Z}$ゆえ$c_0 = \pm 1$（とくに$\alpha \ne 0$）となり、$\alpha^d + c_{d-1}\alpha^{d-1} + \cdots + c_1\alpha + c_0 = 0$を移項すると

$$
\alpha\Bigl(-c_0(\alpha^{d-1} + c_{d-1}\alpha^{d-2} + \cdots + c_1)\Bigr) = 1
$$

を得る。括弧内の元は$\mathcal{O}_K$の環閉性から$\mathcal{O}_K$に属するため$\alpha \in \mathcal{O}_K^\times$である。

**(2)** 任意の非零元$x \in K \setminus \{0\}$に対して$y := x^{-1} \in K$をとると、$B(x, x^{-1}) = \operatorname{Tr}_{K/\mathbb{Q}}(1) = n \ne 0$となるため、この双線形形式は決して退化しない<!--mn:mn-42-3-->。

::: margin mn-42-3 | 標数$0$の役割 | この双線形形式は決して退化しない
有限体の拡大など標数$p$の体では、拡大次数$n$が$p$の倍数になると$\operatorname{Tr}(1) = n = 0$となって上の議論だけでは非退化性が言えません（実際、非分離拡大ではトレース形式が恒等的に$0$になります）。標数$0$の代数体では$\operatorname{Tr}(x x^{-1}) = n \ne 0$という単純な等式だけで非退化性が直ちに従います。
:::

次に$(v_1, \dots, v_n)$を$K$の$\mathbb{Q}$-基底とし、行列$T_v := \bigl(\operatorname{Tr}(v_i v_j)\bigr)_{1 \le i, j \le n}$を考える。もし$T_v \mathbf{c} = \mathbf{0}$（$\mathbf{c} = {}^t(c_1, \dots, c_n) \in \mathbb{Q}^n$）ならば、$x := \sum_{j=1}^n c_j v_j \in K$とおくときすべての$i$で$\operatorname{Tr}(v_i x) = 0$、線形性からすべての$y \in K$で$\operatorname{Tr}(yx) = 0$となる。非退化性より$x = 0$、基底の線形独立性より$\mathbf{c} = \mathbf{0}$ゆえ$T_v$は正則行列であり、$\operatorname{disc}(v_1, \dots, v_n) = \det T_v \ne 0$が成り立つ。

また$w_j = \sum_{i=1}^n p_{ij} v_i$に対して$(T_w)_{kl} = \operatorname{Tr}(w_k w_l) = \sum_{i, j} p_{ik} \operatorname{Tr}(v_i v_j) p_{jl} = ({}^t P T_v P)_{kl}$、すなわち$T_w = {}^t P T_v P$が成り立つから、$\det T_w = (\det P)^2 \det T_v$が得られる。

**(3)** まず$K$の任意の$\mathbb{Q}$-基底をとり、補題 42.1 (2)を用いて各元に分母払いの正整数を掛ければ、$\mathcal{O}_K$に属する$K$の$\mathbb{Q}$-基底$e_1, \dots, e_n \in \mathcal{O}_K$が得られる。これらが張る部分群を$L := \bigoplus_{j=1}^n \mathbb{Z}e_j \subseteq \mathcal{O}_K$とおく。

(2)より行列$T_e = \bigl(\operatorname{Tr}(e_i e_k)\bigr)$は$\mathbb{Q}$上正則であるため、逆行列$U = (u_{kj}) := T_e^{-1} \in M_n(\mathbb{Q})$を用いて$e_j^* := \sum_{k=1}^n u_{kj} e_k \in K$（$1 \le j \le n$）を定めると、線形性より$\operatorname{Tr}(e_i e_j^*) = (T_e U)_{ij} = \delta_{ij}$が成り立つ（双対基底）。任意の$\alpha \in \mathcal{O}_K$を$\mathbb{Q}$-基底$(e_1^*, \dots, e_n^*)$で$\alpha = \sum_{j=1}^n a_j e_j^*$（$a_j \in \mathbb{Q}$）と展開すると、$e_i \alpha \in \mathcal{O}_K$と(1)より

$$
a_i = \sum_{j=1}^n a_j \operatorname{Tr}_{K/\mathbb{Q}}(e_i e_j^*) = \operatorname{Tr}_{K/\mathbb{Q}}(e_i \alpha) \in \mathbb{Z}
$$

となる。したがって$\mathcal{O}_K$は$2$つの階数$n$自由アーベル群に挟まれる：

$$
L = \bigoplus_{j=1}^n \mathbb{Z}e_j \subseteq \mathcal{O}_K \subseteq L^* := \bigoplus_{j=1}^n \mathbb{Z}e_j^*.
$$

ここで「階数$m$の自由アーベル群$F_m = \bigoplus_{j=1}^m \mathbb{Z}f_j$の任意の部分群$H \subseteq F_m$は、階数$k \le m$の自由アーベル群である」ことを$m$に関する帰納法で示す。$m = 0$では$H = \{0\}$（階数$0$）で成立する。

$m \ge 1$とし、第$m$座標への射影$\pi_m\colon F_m \to \mathbb{Z}$（$\sum_{j=1}^m z_j f_j \mapsto z_m$）を考える。像$\pi_m(H)$は$\mathbb{Z}$の部分群ゆえ、$\pi_m(H) = \{0\}$なら$H \subseteq \ker\pi_m = \bigoplus_{j=1}^{m-1} \mathbb{Z}f_j$に帰納法の仮定を適用して階数$k \le m - 1 < m$を得る。

$\pi_m(H) = d\mathbb{Z}$（$d \in \mathbb{N}$）のときは$\pi_m(h_0) = d$なる$h_0 \in H$を選べば、任意の$h \in H$は$\pi_m(h) = qd$より$h - qh_0 \in H \cap \ker\pi_m$と一意に分解される（$H = (H \cap \ker\pi_m) \oplus \mathbb{Z}h_0$）。帰納法の仮定より$H \cap \ker\pi_m$は階数$k' \le m - 1$の自由基底を持つため、それに$h_0$を加えれば$H$の階数$k' + 1 \le m$の自由基底が得られる。

これを$H = \mathcal{O}_K \subseteq L^* \cong \mathbb{Z}^n$に適用すると、$\mathcal{O}_K$は階数$k \le n$の自由アーベル群$\bigoplus_{j=1}^k \mathbb{Z}\omega_j$となる。もし$k < n$ならば、$L \subseteq \mathcal{O}_K$に属する$\mathbb{Q}$-線形独立な$n$個の元$e_1, \dots, e_n$が$k$個の元$\omega_1, \dots, \omega_k$の$\mathbb{Q}$-線形結合で表されることになり矛盾する。よって$k = n$であり、整基底$(\omega_1, \dots, \omega_n)$が存在する。

最後に整基底$(\omega_1, \dots, \omega_n)$と$(\omega_1', \dots, \omega_n')$がともに$\mathcal{O}_K$を$\mathbb{Z}$上生成するとき、互いに整数係数で表されるから$\omega_j' = \sum_{i=1}^n p_{ij}\omega_i$なる$P \in M_n(\mathbb{Z})$とその逆変換$Q \in M_n(\mathbb{Z})$（$PQ = I_n$）が存在する。$\det P, \det Q \in \mathbb{Z}$かつ$(\det P)(\det Q) = 1$より$\det P = \pm 1$であり、(2)から$\operatorname{disc}(\omega_1', \dots, \omega_n') = \operatorname{disc}(\omega_1, \dots, \omega_n)$となる。

さらに$\omega_i \omega_j \in \mathcal{O}_K$と(1)より各成分$\operatorname{Tr}(\omega_i \omega_j) \in \mathbb{Z}$である。整基底は$\mathbb{Q}$-基底でもある（$\mathcal{O}_K$が$L$を含み$K = \operatorname{Frac}(\mathcal{O}_K)$の元の整数倍を含むため）から、(2)より$d_K \in \mathbb{Z} \setminus \{0\}$が確定する。$\blacksquare$

---

<a id="sec-42-2"></a>
## §42.2 2次体$\mathbb{Q}(\sqrt{D})$の整数環$\mathcal{O}_K$と基本判別式$\Delta$の決定

::: prereq
### 無平方整数と整数の素因数分解 | <!--ref:arithmetic-abel#thm-1-1|第{n}章 §{n}.1 定理 {n}.1-->[第1章 §1.1 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->・<!--ref:arithmetic-abel#def-1-2|§{n}.2 定義 {n}.2-->[§1.2 定義 1.2](./ch01-arithmetic-and-abel-summation.md#def-1-2)<!--/ref-->
素因数分解の一意性と、$1$より大きい平方数で割り切れない無平方整数の定義。

### 原始実二次指標$\chi_{-d}$と二次ひねり残差 | <!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->・<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->
素数$d \equiv 7 \pmod 8$に付随する原始実奇指標$\chi_{-d}$と、片側帰着における残差$R_q(x)$の定式化。

### 最小多項式の整性と整基底・判別式$d_K$ | <!--ref:number-fields#lem-42-1|§{n}.1 補題 {n}.1-->[§42.1 補題 42.1](#lem-42-1)<!--/ref-->・<!--ref:number-fields#prop-42-1|命題 {n}.1-->[命題 42.1](#prop-42-1)<!--/ref-->
$\alpha \in \mathcal{O}_K \iff m_\alpha(X) \in \mathbb{Z}[X]$、トレース・ノルムの整数値性、および整基底と判別式$d_K$の定義。
:::

命題 42.1 (3)によって任意の代数体$K$に整基底が存在することは保証されたが、一般の$n$次体で具体的な整基底を計算するには丁寧な解析が要る。そこで本節では、拡大次数$[K : \mathbb{Q}] = 2$の**$2$次体**について、そのすべての整数環$\mathcal{O}_K$と判別式$d_K$を決定しよう。

任意の$2$次体$K$（$[K : \mathbb{Q}] = 2$）は、$K \setminus \mathbb{Q}$の元$\alpha$を$1$つとれば$\mathbb{Q}(\alpha) = K$に一致し、最小多項式$m_\alpha(X) = X^2 + bX + c \in \mathbb{Q}[X]$を満たす。平方完成$(\alpha + b/2)^2 = (b^2 - 4c)/4$の右辺を既約分数$u/v$（$v \in \mathbb{N}$）で表し、$(v(\alpha + b/2))^2 = uv$から最大の正の平方因子$s^2$を括り出して$D := uv/s^2$とおこう。

すると**$D$は$0, 1$を除く無平方整数**（どの素数$p$に対しても$p^2 \nmid D$となる整数）であり、$\gamma := \frac{v(\alpha + b/2)}{s} \in K \setminus \mathbb{Q}$が$\gamma^2 = D$を満たす。したがってすべての$2$次体は、$0, 1$を除く無平方整数$D$を用いて$K = \mathbb{Q}(\sqrt{D})$と表せる（$D > 0$では$\sqrt{D} > 0$、$D < 0$では$\sqrt{D} := i\sqrt{\lvert D\rvert}$と選ぶ）。

ここで簡単な具体例を比べてみよう。$D = -1$の$\mathbb{Q}(i)$では$\frac{1 + i}{2}$の最小多項式が$X^2 - X + \frac{1}{2}$となり代数的整数ではない。ところが$D = -3$の$\mathbb{Q}(\sqrt{-3})$では$\omega := \frac{1 + i\sqrt{3}}{2}$が$X^2 - X + 1 = 0$を満たして$\mathcal{O}_K$に入り、実$2$次体$D = 5$の$\mathbb{Q}(\sqrt{5})$でも黄金比$\frac{1 + \sqrt{5}}{2}$が$X^2 - X - 1 = 0$を満たして$\mathcal{O}_K$に入る。この違いは$D$を$4$で割った余りから生じる（$D$は無平方ゆえ$4 \nmid D$であり、$D \bmod 4$は$1, 2, 3$のいずれかになる）。この分岐を明確にするため、無平方パラメータ$D$とは明確に区別した**基本判別式$\Delta$**を定義しよう。

<a id="def-42-3"></a>
> **定義 42.3（2次体・実2次体と虚2次体・基本判別式$\Delta$）**
> $D \in \mathbb{Z} \setminus \{0, 1\}$を無平方整数（すなわちすべての素数$p$で$p^2 \nmid D$となる整数）とする。
>
> 1. **2次体の分類**
>    体$K := \mathbb{Q}(\sqrt{D}) = \{r + s\sqrt{D} : r, s \in \mathbb{Q}\}$を**$2$次体**（quadratic field）という。とくに$D > 0$のとき$K$を**実$2$次体**（real quadratic field）、$D < 0$のとき$K$を**虚$2$次体**（imaginary quadratic field）と呼ぶ。
> 2. **基本判別式$\Delta$（無平方整数$D$との区別）**
>    無平方整数$D \in \mathbb{Z} \setminus \{0, 1\}$に対し、$2$次体$K = \mathbb{Q}(\sqrt{D})$の**基本判別式**（fundamental discriminant）$\Delta \in \mathbb{Z}$を
>
>    $$
>    \Delta := \begin{cases}
>    D & (D \equiv 1 \pmod 4), \\
>    4D & (D \equiv 2, 3 \pmod 4)
>    \end{cases}
>    $$
>
>    と定める（$D \equiv 2, 3 \pmod 4$のときは$\Delta \ne D$である）。

このように無平方な整数と基本判別式は場合によって$4$倍異なるため、両者を別記号として厳格に区別しておく<!--mn:mn-42-4-->。

::: margin mn-42-4 | 記号$D$と$\Delta$の区別 | 両者を別記号として厳格に区別しておく
無平方な$D$と基本判別式$\Delta$は、$D = -3$（$\Delta = -3$）や$D = 5$（$\Delta = 5$）のように$D \equiv 1 \pmod 4$では一致しますが、$D = -1$（$\Delta = -4$）、$D = -5$（$\Delta = -20$）、$D = 2$（$\Delta = 8$）など$D \equiv 2, 3 \pmod 4$では$\Delta = 4D$と$4$倍異なります。<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の素数$d \equiv 7 \pmod 8$では$D = -d \equiv 1 \pmod 4$なので$\Delta = -d = D$となります。
:::

<a id="thm-42-1"></a>
> **定理 42.1（2次体$\mathbb{Q}(\sqrt{D})$の整基底と判別式$d_K = \Delta$の決定）**
> $D \in \mathbb{Z} \setminus \{0, 1\}$を無平方整数とし、$K := \mathbb{Q}(\sqrt{D})$とおく。
>
> 1. **共役自己同型・トレース・ノルムと整性判定**
>    多項式$X^2 - D \in \mathbb{Q}[X]$は既約で$[K : \mathbb{Q}] = 2$であり、写像$\sigma\colon K \to K$を$\sigma(r + s\sqrt{D}) := r - s\sqrt{D}$（$r, s \in \mathbb{Q}$）と定めると$\sigma$は$\mathbb{Q}$を固定する$K$の体自己同型になる。さらに任意の$\alpha = r + s\sqrt{D} \in K$に対して
>
>    $$
>    \begin{aligned}
>    \operatorname{Tr}_{K/\mathbb{Q}}(\alpha) &= \alpha + \sigma(\alpha) = 2r, \\
>    \mathrm{N}_{K/\mathbb{Q}}(\alpha) &= \alpha\,\sigma(\alpha) = r^2 - D s^2
>    \end{aligned}
>    $$
>
>    が成り立ち、$\alpha \in \mathcal{O}_K$であるための必要十分条件は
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
>    と定めると、組$(1, \omega)$は$K$の整基底をなす。すなわち
>
>    $$
>    \mathcal{O}_K = \mathbb{Z}[\omega] = \mathbb{Z} \oplus \mathbb{Z}\omega = \{a + b\omega : a, b \in \mathbb{Z}\}
>    $$
>
>    が成り立ち、$K$の判別式$d_K$は基本判別式$\Delta$に等しい：$d_K = \Delta$。

**証明.** **(1)** もし$X^2 - D$が$\mathbb{Q}$内に根$p/q$（$\gcd(p, q) = 1,\ q \in \mathbb{N}$）を持つとすれば$p^2 = D q^2$となる。もし$q > 1$なら素因数$p_0 \mid q$が$p^2$を割り切り$p_0 \mid p$となって互いに素に反するため$q = 1$、よって$D = p^2$となるが、これは$D \ne 0, 1$かつ無平方であることに矛盾する。

したがって<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)より$X^2 - D$は$\mathbb{Q}[X]$で既約であり、$(1, \sqrt{D})$が$K$の$\mathbb{Q}$-基底をなして$[K : \mathbb{Q}] = 2$が確定する。また基底$(1, \sqrt{D})$の計算から$\sigma(\alpha + \beta) = \sigma(\alpha) + \sigma(\beta)$、$\sigma(\alpha\beta) = \sigma(\alpha)\sigma(\beta)$、$\sigma \circ \sigma = \operatorname{id}_K$が成り立ち、$\sigma$は体自己同型である。

次に$\alpha = r + s\sqrt{D}$の基底$(1, \sqrt{D})$に関する左乗法行列を求めると、$\alpha \cdot 1 = r + s\sqrt{D}$かつ$\alpha \cdot \sqrt{D} = Ds + r\sqrt{D}$より

$$
M_\alpha = \begin{pmatrix} r & Ds \\ s & r \end{pmatrix}
$$

となる。よって$\operatorname{Tr}_{K/\mathbb{Q}}(\alpha) = \operatorname{tr}(M_\alpha) = 2r = \alpha + \sigma(\alpha)$および$\mathrm{N}_{K/\mathbb{Q}}(\alpha) = \det(M_\alpha) = r^2 - Ds^2 = \alpha\,\sigma(\alpha)$が得られる。

整性判定を示そう。もし$\alpha \in \mathcal{O}_K$ならば命題 42.1 (1)より$2r = \operatorname{Tr}(\alpha) \in \mathbb{Z}$かつ$r^2 - Ds^2 = \mathrm{N}(\alpha) \in \mathbb{Z}$である。逆に$2r \in \mathbb{Z}$かつ$r^2 - Ds^2 \in \mathbb{Z}$と仮定すると、$\alpha$はモニック整数係数多項式

$$
(X - \alpha)\bigl(X - \sigma(\alpha)\bigr) = X^2 - 2r X + (r^2 - Ds^2) \in \mathbb{Z}[X]
$$

の根になるため$\alpha \in \mathcal{O}_K$である（$3$次以上の代数体ではトレースとノルムの整性だけでは$\mathcal{O}_K$に入ることを保証できない点に注意しよう；この反例は<!--ex:number-fields#exr-42-1|問題 {n}.1-->[問題 42.1](../exercises/ex42.md#exr-42-1)<!--/ex--> (2)で確かめる）。

**(2)** $\alpha = r + s\sqrt{D} \in \mathcal{O}_K$とする。(1)より$u := 2r \in \mathbb{Z}$および$m := r^2 - Ds^2 \in \mathbb{Z}$とおけ、両辺を$4$倍すると$D(2s)^2 = u^2 - 4m \in \mathbb{Z}$となる。

有理数$2s$を既約分数$v/w$（$v \in \mathbb{Z},\ w \in \mathbb{N},\ \gcd(v, w) = 1$）と書くと、$D v^2 = (u^2 - 4m)w^2$となる。もし$w > 1$ならば素因数$p \mid w$に対して$p^2 \mid D v^2$かつ$p \nmid v$ゆえ<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref--> (2)から$p^2 \mid D$となり無平方性に反するから、$w = 1$すなわち$v := 2s \in \mathbb{Z}$である。

これにより整数$u, v \in \mathbb{Z}$は合同式

$$
u^2 - D v^2 = 4m \equiv 0 \pmod 4
$$

を満たさなければならない。整数の平方は$4$を法として$0$（偶数のとき）または$1$（奇数のとき）のみをとるため、$D \bmod 4$で場合分けする。

- **$D \equiv 2, 3 \pmod 4$の場合**
  もし$v$が奇数ならば$v^2 \equiv 1 \pmod 4$ゆえ$u^2 \equiv D \equiv 2 \text{ または } 3 \pmod 4$となり、$u^2 \bmod 4 \in \{0, 1\}$に矛盾する。よって$v$は偶数であり、$u^2 = Dv^2 + 4m \equiv 0 \pmod 4$より$u$も偶数でなければならない。すると$a := u/2 \in \mathbb{Z},\ b := v/2 \in \mathbb{Z}$とおけて$\alpha = a + b\sqrt{D} \in \mathbb{Z} \oplus \mathbb{Z}\sqrt{D}$となる。逆に任意の$a, b \in \mathbb{Z}$に対し$a + b\sqrt{D}$は$\mathcal{O}_K$の環閉性（または(1)の$2a \in \mathbb{Z},\ a^2 - Db^2 \in \mathbb{Z}$）より$\mathcal{O}_K$に属するから、$\mathcal{O}_K = \mathbb{Z} \oplus \mathbb{Z}\omega$（$\omega = \sqrt{D}$）である。このとき$\operatorname{Tr}(1) = 2$、$\operatorname{Tr}(\omega) = 0$、$\operatorname{Tr}(\omega^2) = \operatorname{Tr}(D) = 2D$ゆえ

  $$
  d_K = \operatorname{disc}(1, \sqrt{D}) = \det\begin{pmatrix} 2 & 0 \\ 0 & 2D \end{pmatrix} = 4D = \Delta
  $$

  を得る。
- **$D \equiv 1 \pmod 4$の場合**
  合同式$u^2 \equiv D v^2 \equiv v^2 \pmod 4$は$u^2 \bmod 4 = v^2 \bmod 4$、すなわち$u$と$v$の偶奇が一致すること（$u \equiv v \pmod 2$）と同値である。そこで$a := \frac{u - v}{2} \in \mathbb{Z},\ b := v \in \mathbb{Z}$とおけば

  $$
  \alpha = \frac{u + v\sqrt{D}}{2} = \frac{u - v}{2} + v\frac{1 + \sqrt{D}}{2} = a + b\omega \in \mathbb{Z} \oplus \mathbb{Z}\omega
  $$

  と表せる。逆に$\omega = \frac{1 + \sqrt{D}}{2}$自身は$2(\frac{1}{2}) = 1 \in \mathbb{Z}$かつ$(\frac{1}{2})^2 - D(\frac{1}{2})^2 = \frac{1 - D}{4} \in \mathbb{Z}$（$D \equiv 1 \pmod 4$による）を満たすため(1)より$\omega \in \mathcal{O}_K$であり、$\mathcal{O}_K = \mathbb{Z}[\omega] = \mathbb{Z} \oplus \mathbb{Z}\omega$が確定する。最後に$\omega^2 = \omega + \frac{D - 1}{4}$より$\operatorname{Tr}(\omega) = 1$、$\operatorname{Tr}(\omega^2) = 1 + 2\cdot\frac{D - 1}{4} = \frac{1 + D}{2}$であるから、

  $$
  d_K = \operatorname{disc}(1, \omega) = \det\begin{pmatrix} 2 & 1 \\ 1 & \frac{1 + D}{2} \end{pmatrix} = (1 + D) - 1 = D = \Delta
  $$

  が成り立つ（$(1, \omega)$の表現が$a + b\omega = 0 \implies a = b = 0$と一意であることは$\sqrt{D} \notin \mathbb{Q}$より従う）。$\blacksquare$

実$2$次体（$D > 0$）と虚$2$次体（$D < 0$）では、整数環$\mathcal{O}_K$の幾何学的な姿と単元群の構造が大きく異なる。実$2$次体では$\mathcal{O}_K$が実数直線$\mathbb{R}$の中に稠密に並び、ノルム$\mathrm{N}(a + b\sqrt{D}) = a^2 - Db^2$は正の値も負の値もとり得る。そのため$D = 2$における$1 + \sqrt{2}$（ノルム$-1$）や$D = 5$における$\frac{1 + \sqrt{5}}{2}$（ノルム$-1$）のように、そのべき乗から無限個の単元が生まれる（<!--ex:number-fields#exr-42-2|問題 {n}.2-->[問題 42.2](../exercises/ex42.md#exr-42-2)<!--/ex--> (2)）。

対照的に虚$2$次体（$D < 0$）では、共役自己同型が複素共役$\sigma(\alpha) = \overline{\alpha}$に一致するため、任意の元$\alpha \in K$に対して

$$
\mathrm{N}_{K/\mathbb{Q}}(\alpha) = \alpha\overline{\alpha} = \lvert\alpha\rvert^2 \ge 0
$$

となる。さらに$\mathcal{O}_K = \mathbb{Z} \oplus \mathbb{Z}\omega$は複素平面$\mathbb{C}$の中で$1$と$\omega$が張る**離散的な$2$次元格子**（lattice）を形作る。$D = -1$（$\omega = i,\ \Delta = -4$）では正方形の格子、$D = -3$（$\omega = \frac{1 + i\sqrt{3}}{2},\ \Delta = -3$）では実数行と半整数行が交互に$\frac{1}{2}$ずつずれる正三角格子、$D = -5$（$\omega = i\sqrt{5},\ \Delta = -20$）では縦の長さ$\sqrt{5} \approx 2.236$の長方形格子になる。以下の静止図で$3$つの格子を同じ縮尺で比較しよう。

<a id="fig-42-01"></a>
::: figure fig-42-01 静止図 42.1：虚2次体の整数環を格子で見る（未実装）
虚$2$次体$D = -1, -3, -5$の整数環$\mathcal{O}_K = \mathbb{Z} \oplus \mathbb{Z}\omega$を複素平面の同一縮尺で並べて比較する（未実装）。$D = -1, -5$では$1$と$\omega = \sqrt{D}$が直交する長方形格子を張るのに対し、$D = -3$では$\omega = \frac{1 + i\sqrt{3}}{2}$によって実軸を含む整数行と隣の半整数行が交互に$\frac{1}{2}$ずつずれて並ぶこと、また$D = -5$ではノルム$2, 3$の円周上に格子点がなくノルム$6$の円周上に$1 \pm i\sqrt{5}$が乗ることが読み取れる。
:::

静止図 42.1 の$D = -5$のパネルでノルム$2$と$3$の円周上に格子点が存在しないという幾何学的な事実は、単なる図形の見た目にとどまらず、次節で見る「$\mathbb{Z}[\sqrt{-5}]$における素因数分解の破綻」の直接の根拠になる。

---

<a id="sec-42-3"></a>
## §42.3 元の分解破綻を救うイデアルと素イデアル一意分解・絶対ノルム

::: prereq
### イデアル・剰余環・素イデアルと極大イデアル | <!--ref:polynomial-rings#def-26-2|第{n}章 §{n}.1 定義 {n}.2-->[第26章 §26.1 定義 26.2](./ch26-ideals-and-polynomial-rings.md#def-26-2)<!--/ref-->・<!--ref:polynomial-rings#lem-26-1|§{n}.2 補題 {n}.1-->[§26.2 補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref-->
イデアルの定義、剰余環$R/I$、素イデアルと極大イデアル、および$R/I$の整域性・体性との同値性。

### 環の準同型定理と有限整域の体性 | <!--ref:polynomial-rings#prop-26-1|第{n}章 §{n}.2 命題 {n}.1-->[第26章 §26.2 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref-->・<!--ex:polynomial-rings#exr-26-2|第{n}章 問題 {n}.2-->[第26章 問題 26.2](../exercises/ex26.md#exr-26-2)<!--/ex-->
環の第一同型定理$R/\ker\varphi \cong \operatorname{Im}\varphi$、および有限整域が必ず体になること。

### 有限アーベル群のラグランジュの定理 | <!--ref:dirichlet-characters#lem-37-1|第{n}章 §{n}.1 補題 {n}.1-->[第37章 §37.1 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref-->
有限群の剰余類分割と部分群の位数公式。

### 代数体の整基底・単元判定と2次体の整数環 | <!--ref:number-fields#prop-42-1|§{n}.1 命題 {n}.1-->[§42.1 命題 42.1](#prop-42-1)<!--/ref-->・<!--ref:number-fields#thm-42-1|§{n}.2 定理 {n}.1-->[§42.2 定理 42.1](#thm-42-1)<!--/ref-->
整基底と$\alpha \in \mathcal{O}_K^\times \iff \mathrm{N}_{K/\mathbb{Q}}(\alpha) = \pm 1$、および$\mathbb{Q}(\sqrt{D})$の整数環の決定。
:::

整数$\mathbb{Z}$や体上の多項式環$\mathbb{F}[T]$では、既約元と素元が一致し、任意の非零元が一意に分解できた。では代数体の整数環$\mathcal{O}_K$でも、元の掛け算の一意分解は常に成り立つだろうか。まずは整域における「同伴」「既約元」「素元」の言葉を揃えよう。

<a id="def-42-4"></a>
> **定義 42.4（整域の同伴・既約元・素元）**
> $R$を整域とし、$x, y \in R$とする（$x \mid y$は$y = xz$なる$z \in R$の存在を意味する）。
>
> 1. **同伴**
>    $x = uy$となる単元$u \in R^\times$が存在するとき、$x$と$y$は**同伴**（associate）であるといい、$x \sim y$と書く（これは単項イデアルの一致$xR = yR$と同値である）。
> 2. **既約元**
>    非零かつ非単元である元$\pi \in R \setminus (\{0\} \cup R^\times)$が、$\pi = xy$（$x, y \in R$）と分解されるならば必ず$x \in R^\times$または$y \in R^\times$となるとき、$\pi$を$R$の**既約元**（irreducible element）という。
> 3. **素元**
>    非零かつ非単元である元$\pi \in R \setminus (\{0\} \cup R^\times)$が、任意の$x, y \in R$に対して$\pi \mid xy \implies \pi \mid x \text{ または } \pi \mid y$を満たすとき、$\pi$を$R$の**素元**（prime element）という（これは単項イデアル$\pi R$が$R$の素イデアルであることと同値である）。

任意の素元$\pi$は既約元である。実際、$\pi = xy$と分解すれば$\pi \mid xy$ゆえ素元性より$\pi \mid x$または$\pi \mid y$となり、たとえば$x = \pi z$なら$\pi = \pi zy$から整域の簡約律で$zy = 1$、すなわち$y \in R^\times$を得る。しかし逆（既約元 $\implies$ 素元）は一般の整数環$\mathcal{O}_K$では成り立たない。

実例として、$D = -5 \equiv 3 \pmod 4$の虚$2$次体$K = \mathbb{Q}(\sqrt{-5})$をとろう。定理 42.1 (2)より$\mathcal{O}_K = \mathbb{Z}[\sqrt{-5}]$（基本判別式$\Delta = -20$）であり、任意の元$\alpha = a + b\sqrt{-5}$のノルムは$\mathrm{N}(\alpha) = a^2 + 5b^2$である。命題 42.1 (1)より単元は$a^2 + 5b^2 = 1$、すなわち$b = 0,\ a = \pm 1$に限られ、$\mathcal{O}_K^\times = \{1, -1\}$と分かる。

この環$\mathbb{Z}[\sqrt{-5}]$の中で、整数$6$は

$$
6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})
$$

と$2$通りの積に表される。まず右辺・左辺の$4$つの因子のノルムを計算すると、$\mathrm{N}(2) = 4$、$\mathrm{N}(3) = 9$、$\mathrm{N}(1 + \sqrt{-5}) = \mathrm{N}(1 - \sqrt{-5}) = 1^2 + 5 \cdot 1^2 = 6$である。ところが整数$a, b \in \mathbb{Z}$で$a^2 + 5b^2$の値を調べると、$\lvert b\rvert \ge 1$なら$a^2 + 5b^2 \ge 5$、$b = 0$なら$a^2 \in \{0, 1, 4, 9, \dots\}$となるため、**$\mathbb{Z}[\sqrt{-5}]$にはノルムが$2$または$3$になる元が$1$つも存在しない**。

もし$2, 3, 1 + \sqrt{-5}, 1 - \sqrt{-5}$のいずれかが$\pi = xy$（$x, y \notin \{\pm 1\}$）と非自明に分解されたとすると、$\mathrm{N}(x) \ge 2$かつ$\mathrm{N}(y) \ge 2$で$\mathrm{N}(x)\mathrm{N}(y) = \mathrm{N}(\pi) \in \{4, 6, 9\}$となる。このとき$4 = 2 \cdot 2$、$6 = 2 \cdot 3$、$9 = 3 \cdot 3$から必ずノルム$2$または$3$の元が必要になり矛盾するため、**$2, 3, 1 + \sqrt{-5}, 1 - \sqrt{-5}$はすべて既約元**である。

さらに単元は$\pm 1$のみゆえ同伴類が$\{\pm\pi\}$の$2$元ずつであり、この$4$つの既約元は互いに**非同伴**である。とくに$2 \mid (1 + \sqrt{-5})(1 - \sqrt{-5})$であるが$\mathrm{N}(2) = 4$は$\mathrm{N}(1 \pm \sqrt{-5}) = 6$を割り切らないため$2 \nmid (1 \pm \sqrt{-5})$であり、**$2$は既約元でありながら素元ではない**。

このように$\mathbb{Z}[\sqrt{-5}]$では「元の素因数分解の一意性」が破綻する。しかし数そのものではなく数が生み出す**イデアル**へ視点を移し、$\mathfrak{p}_2 := 2\mathcal{O}_K + (1 + \sqrt{-5})\mathcal{O}_K$、$\mathfrak{p}_3 := 3\mathcal{O}_K + (1 + \sqrt{-5})\mathcal{O}_K$、$\mathfrak{p}_3' := 3\mathcal{O}_K + (1 - \sqrt{-5})\mathcal{O}_K$という$3$つの素イデアルを用意すると、$2\mathcal{O}_K = \mathfrak{p}_2^2$、$3\mathcal{O}_K = \mathfrak{p}_3\mathfrak{p}_3'$、$(1 + \sqrt{-5})\mathcal{O}_K = \mathfrak{p}_2\mathfrak{p}_3$、$(1 - \sqrt{-5})\mathcal{O}_K = \mathfrak{p}_2\mathfrak{p}_3'$が成り立ち、$2$通りの分解はともに$6\mathcal{O}_K = \mathfrak{p}_2^2\mathfrak{p}_3\mathfrak{p}_3'$へ合流する（この具体的な検算は<!--ex:number-fields#exr-42-3|問題 {n}.3-->[問題 42.3](../exercises/ex42.md#exr-42-3)<!--/ex-->で実行する）。この現象を一般の代数体$K$に対して厳密に定式化するため、イデアルの積、デデキント環、および絶対ノルムを定義しよう。

<a id="def-42-5"></a>
> **定義 42.5（イデアルの積・デデキント環と絶対ノルム$\mathrm{N}(\mathfrak{a})$）**
> $R$を単位的可換環とし、$\mathfrak{a}, \mathfrak{b} \subseteq R$を$R$のイデアルとする。
>
> 1. **イデアルの積・冪と互いに素**
>    $\mathfrak{a}$の元と$\mathfrak{b}$の元の積の有限和全体の集合
>
>    $$
>    \mathfrak{a}\mathfrak{b} := \left\{\sum_{i=1}^m x_i y_i : m \in \mathbb{N},\ x_i \in \mathfrak{a},\ y_i \in \mathfrak{b}\right\}
>    $$
>
>    を**イデアルの積**（ideal product）という。これは$R$のイデアルをなし、結合律$(\mathfrak{a}\mathfrak{b})\mathfrak{c} = \mathfrak{a}(\mathfrak{b}\mathfrak{c})$、交換律$\mathfrak{a}\mathfrak{b} = \mathfrak{b}\mathfrak{a}$、和への分配律$\mathfrak{a}(\mathfrak{b} + \mathfrak{c}) = \mathfrak{a}\mathfrak{b} + \mathfrak{a}\mathfrak{c}$、および$\mathfrak{a}\mathfrak{b} \subseteq \mathfrak{a} \cap \mathfrak{b}$を満たす（単項イデアルでは$(\alpha R)(\beta R) = (\alpha\beta)R$である）。冪を$\mathfrak{a}^0 := R$、$\mathfrak{a}^k := \mathfrak{a}^{k-1}\mathfrak{a}$（$k \in \mathbb{N}$）と定め、$\mathfrak{a} + \mathfrak{b} = R$が成り立つとき$\mathfrak{a}$と$\mathfrak{b}$は**互いに素**（coprime / comaximal）であるという。
> 2. **デデキント環**
>    体ではない整域$A$が次の$3$条件をすべて満たすとき、$A$を**デデキント環**（Dedekind domain、またはデデキント整域）という（[`[Milne20]`](../references/bibliography.md#bib-milne20) §3.1）。
>    - **ネーター性**
>      $A$のすべてのイデアルは有限個の元で生成される。
>    - **整閉性**
>      分数体$F := \operatorname{Frac}(A)$の元$x \in F$が$A$係数のモニック多項式$f(X) \in A[X]$の根であるならば、$x \in A$である。
>    - **非零素イデアルの極大性**
>      $A$のすべての非零素イデアル$\mathfrak{p} \ne (0)$は極大イデアルである。
> 3. **イデアルの絶対ノルム**
>    代数体$K$の整数環$\mathcal{O}_K$の任意の非零イデアル$\mathfrak{a} \subseteq \mathcal{O}_K$（$\mathfrak{a} \ne (0)$）に対して、剰余環$\mathcal{O}_K/\mathfrak{a}$の元の個数
>
>    $$
>    \mathrm{N}(\mathfrak{a}) := \#(\mathcal{O}_K / \mathfrak{a})
>    $$
>
>    を$\mathfrak{a}$の**絶対ノルム**（absolute norm、またはイデアルノルム）と定義する（直後の定理 42.2 (2)で常に有限の正整数であることを示す）。

イデアルの積を単なる積の元だけでなく有限和の全体で定めるのは、加法についての閉性を保つためである<!--mn:mn-42-5-->。

::: margin mn-42-5 | 積に有限和をとる理由 | 加法についての閉性を保つためである
単なる積の元$\{xy : x \in \mathfrak{a},\ y \in \mathfrak{b}\}$だけでは和について閉じないため、有限和の全体を定義にします。また$2$元で生成されるイデアル$\alpha R + \beta R$と別のイデアルの積は、生成元の積すべての結合で表されます。
:::

<a id="thm-42-2"></a>
> **定理 42.2（整数環の素イデアル一意分解【引用】と絶対ノルムの乗法性・単項イデアル公式）**
> $K$を拡大次数$n = [K : \mathbb{Q}]$の代数体、$\mathcal{O}_K$をその整数環とする。
>
> 1. **$\mathcal{O}_K$のデデキント性と素イデアル分解の一意性（[`[Milne20]`](../references/bibliography.md#bib-milne20) Theorems 3.29, 3.7【引用】）**
>    整数環$\mathcal{O}_K$はデデキント環である。したがって$\mathcal{O}_K$の任意の非零真イデアル$\mathfrak{a}$（$(0) \ne \mathfrak{a} \subsetneq \mathcal{O}_K$）は、有限個の非零素イデアル$\mathfrak{p}_1, \dots, \mathfrak{p}_r$の積
>
>    $$
>    \mathfrak{a} = \mathfrak{p}_1 \mathfrak{p}_2 \cdots \mathfrak{p}_r
>    $$
>
>    として表され、この分解は因子の順序を除いて**ただ$1$通り**である。同じ素イデアルをまとめれば、相異なる素イデアル$\mathfrak{p}_1, \dots, \mathfrak{p}_s$と正整数$e_1, \dots, e_s \in \mathbb{N}$が一意に定まり$\mathfrak{a} = \prod_{i=1}^s \mathfrak{p}_i^{e_i}$と書ける（$\mathfrak{a} = \mathcal{O}_K$は空積と規約する）。
> 2. **絶対ノルムの有限性と乗法性**
>    任意の非零イデアル$\mathfrak{a} \subseteq \mathcal{O}_K$に対し$\mathrm{N}(\mathfrak{a}) \in \mathbb{N}$は有限の正整数であり（$\mathrm{N}(\mathcal{O}_K) = 1$、真イデアルで$\mathrm{N}(\mathfrak{a}) \ge 2$、非零素イデアル$\mathfrak{p}$では$\mathcal{O}_K/\mathfrak{p}$は位数$\mathrm{N}(\mathfrak{p})$の有限体）、任意の非零イデアル$\mathfrak{a}, \mathfrak{b} \subseteq \mathcal{O}_K$に対して
>
>    $$
>    \mathrm{N}(\mathfrak{a}\mathfrak{b}) = \mathrm{N}(\mathfrak{a})\,\mathrm{N}(\mathfrak{b})
>    $$
>
>    が成り立つ（[`[Milne20]`](../references/bibliography.md#bib-milne20) Proposition 4.2(a) に対応；以下で直接証明する）。
> 3. **単項イデアル（主イデアル）の絶対ノルム**
>    任意の非零元$\alpha \in \mathcal{O}_K \setminus \{0\}$に対して、単項イデアル$\alpha\mathcal{O}_K$の絶対ノルムは元のノルムの絶対値に等しい：
>
>    $$
>    \mathrm{N}(\alpha\mathcal{O}_K) = \bigl\lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\bigr\rvert.
>    $$
>
>    とくに非零有理整数$m \in \mathbb{Z} \setminus \{0\}$に対しては$\mathrm{N}(m\mathcal{O}_K) = \lvert m\rvert^n$が成り立つ。

**証明.** **(1) [外部定理の引用と適用条件の確認]** 本項目は代数的整数論の標準教科書[`[Milne20]`](../references/bibliography.md#bib-milne20)の定理を引用する。まず[`[Milne20]`](../references/bibliography.md#bib-milne20) Theorem 3.29 の主張は次の通りである：**仮定**として$A$を分数体$F = \operatorname{Frac}(A)$を持つデデキント環、$K/F$を有限次分離拡大、$B$を$K$における$A$の整閉包（$A$係数モニック多項式の根全体の環）とするとき、**結論**として$B$もデデキント環になる。

これを$A = \mathbb{Z}$、$F = \mathbb{Q}$、代数体$K$に適用しよう。まず$\mathbb{Z}$は体でない整域であり、すべてのイデアルが$m\mathbb{Z}$（$m \in \mathbb{Z}_{\ge 0}$）の単項イデアルゆえネーター環である。次に補題 42.1 (2)より$\mathcal{O}_K \cap \mathbb{Q} = \mathbb{Z}$、すなわち$\mathbb{Z}$は$\mathbb{Q}$内で整閉である。

また$\mathbb{Z}$の非零素イデアルは素数$p$が生成する$p\mathbb{Z}$に限られ、<!--ref:polynomial-rings#lem-26-1|第{n}章 補題 {n}.1-->[第26章 補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref--> (3)より$\mathbb{Z}/p\mathbb{Z} = \mathbb{F}_p$が体ゆえ極大イデアルであり、$\mathbb{Z}$はデデキント環になる。さらに$\operatorname{char}(\mathbb{Q}) = 0$上の有限次拡大$K/\mathbb{Q}$は分離拡大であり、その整閉包$B$は$\mathcal{O}_K$に一致するから、Theorem 3.29より$\mathcal{O}_K$はデデキント環である。

続いて[`[Milne20]`](../references/bibliography.md#bib-milne20) Theorem 3.7 を引用する：**仮定**として$A$をデデキント環、$\mathfrak{a}$を$A$の非零真イデアル（$(0) \ne \mathfrak{a} \subsetneq A$）とするとき、**結論**として$\mathfrak{a}$は素イデアルの積として表され、その分解は因子の順序を除いて一意である。これをデデキント環$A = \mathcal{O}_K$に適用して(1)が従う（なお整閉性の仮定を外すと素イデアル分解そのものが破綻する反例を<!--ex:number-fields#exr-42-4|問題 {n}.4-->[問題 42.4](../exercises/ex42.md#exr-42-4)<!--/ex-->で確かめる）。

**(2) [絶対ノルムの有限性]** 非零イデアル$\mathfrak{a} \subseteq \mathcal{O}_K$から非零元$\alpha \in \mathfrak{a} \setminus \{0\}$を選ぶ。補題 42.1 (3)より$\alpha$の最小多項式$m_\alpha(X) = X^d + c_{d-1}X^{d-1} + \cdots + c_0$は$\mathbb{Z}[X]$に属し、既約性と$\alpha \ne 0$（$d \ge 1$かつ$X \nmid m_\alpha(X)$）から定数項$c_0 \ne 0$は非零整数である。等式$m_\alpha(\alpha) = 0$を移項すると

$$
c_0 = -\alpha\bigl(\alpha^{d-1} + c_{d-1}\alpha^{d-2} + \cdots + c_1\bigr) \in \alpha\mathcal{O}_K \subseteq \mathfrak{a}
$$

となるため、$m := \lvert c_0\rvert \in \mathfrak{a} \cap \mathbb{N}$ととれば$m\mathcal{O}_K \subseteq \mathfrak{a}$が成り立つ。命題 42.1 (3)の整基底$(\omega_1, \dots, \omega_n)$を用いると、任意の元$\sum_{j=1}^n x_j\omega_j \in \mathcal{O}_K$は各係数$x_j$を$m$で割った余り$0 \le r_j \le m - 1$をとることで$\mathcal{O}_K/m\mathcal{O}_K$内で$\sum_{j=1}^n r_j\omega_j + m\mathcal{O}_K$とただ$1$通りに表され、$\#(\mathcal{O}_K/m\mathcal{O}_K) = m^n$となる（後の(3)の結果$\lvert\mathrm{N}(m)\rvert = m^n$とも一致する）。自然な全射環準同型$\mathcal{O}_K/m\mathcal{O}_K \twoheadrightarrow \mathcal{O}_K/\mathfrak{a}$より$1 \le \mathrm{N}(\mathfrak{a}) \le m^n < \infty$が従う。とくに非零素イデアル$\mathfrak{p}$は(1)のデデキント性から極大イデアルゆえ$\mathcal{O}_K/\mathfrak{p}$は有限体であり、$\mathrm{N}(\mathfrak{p}) \ge 2$である。

**[中国剰余定理と互いに素な冪]** 単位的可換環$R$のイデアル$\mathfrak{a}_1, \dots, \mathfrak{a}_s$が対ごとに互いに素（$i \ne j$で$\mathfrak{a}_i + \mathfrak{a}_j = R$）ならば、環準同型$\Phi\colon R \to \prod_{i=1}^s (R/\mathfrak{a}_i)$（$x \mapsto (x + \mathfrak{a}_1, \dots, x + \mathfrak{a}_s)$）は全射で核が$\mathfrak{a}_1 \cdots \mathfrak{a}_s$に一致し、$R/(\mathfrak{a}_1 \cdots \mathfrak{a}_s) \cong \prod_{i=1}^s (R/\mathfrak{a}_i)$となることを確かめよう。

まず各$i$ごとに$j \ne i$に対して$u_j + v_j = 1$（$u_j \in \mathfrak{a}_i,\ v_j \in \mathfrak{a}_j$）を選べば、$w_i := \prod_{j \ne i} v_j \in \prod_{j \ne i}\mathfrak{a}_j$は$w_i = \prod_{j \ne i}(1 - u_j) \equiv 1 \pmod{\mathfrak{a}_i}$を満たす。よって任意の$r_1, \dots, r_s \in R$に対して$x := \sum_{i=1}^s r_i w_i$をとれば、すべての$k$で$x \equiv r_k \pmod{\mathfrak{a}_k}$となり全射性が従う。

また$s = 2$で$x \in \mathfrak{a}_1 \cap \mathfrak{a}_2$なら$u + v = 1$（$u \in \mathfrak{a}_1,\ v \in \mathfrak{a}_2$）を掛けて$x = ux + xv \in \mathfrak{a}_1\mathfrak{a}_2$となり、$\mathfrak{a}_1 \cap \mathfrak{a}_2 = \mathfrak{a}_1\mathfrak{a}_2$が成り立つ。帰納法と$\mathfrak{a}_1 + (\mathfrak{a}_2\cdots\mathfrak{a}_s) = R$（$w_1 \in \prod_{j=2}^s \mathfrak{a}_j$と$1 - w_1 \in \mathfrak{a}_1$による）から$\ker\Phi = \bigcap_{i=1}^s \mathfrak{a}_i = \mathfrak{a}_1 \cdots \mathfrak{a}_s$を得る。

さらに相異なる非零素イデアル$\mathfrak{p} \ne \mathfrak{q}$と任意の$e, f \in \mathbb{N}$に対して$\mathfrak{p}^e + \mathfrak{q}^f = \mathcal{O}_K$が成り立つ。実際、$\mathfrak{p}, \mathfrak{q}$は極大イデアルゆえ$\mathfrak{p} + \mathfrak{q} = \mathcal{O}_K$となり、$x + y = 1$（$x \in \mathfrak{p},\ y \in \mathfrak{q}$）がとれる。二項定理で$1 = (x + y)^{e + f - 1} = \sum_{k=0}^{e+f-1}\binom{e+f-1}{k}x^{e+f-1-k}y^k$と展開すると、$k \le f - 1$の項は$x^e \in \mathfrak{p}^e$を含み、$k \ge f$の項は$y^f \in \mathfrak{q}^f$を含むため$1 \in \mathfrak{p}^e + \mathfrak{q}^f$となる。

**[素イデアル冪の連続商とノルムの乗法性]** 非零素イデアル$\mathfrak{p} \subsetneq \mathcal{O}_K$と$k \in \mathbb{Z}_{\ge 0}$に対して$\mathrm{N}(\mathfrak{p}^{k+1}) = \mathrm{N}(\mathfrak{p}^k)\mathrm{N}(\mathfrak{p})$（よって帰納法で$\mathrm{N}(\mathfrak{p}^e) = \mathrm{N}(\mathfrak{p})^e$）を証明しよう。$k = 0$では$\mathfrak{p}^0 = \mathcal{O}_K$と$\mathrm{N}(\mathcal{O}_K) = 1$より成り立つ。$k \ge 1$では(1)の素イデアル分解の一意性より$\mathfrak{p}^{k+1} \subsetneq \mathfrak{p}^k$となるから、元$\pi \in \mathfrak{p}^k \setminus \mathfrak{p}^{k+1}$を$1$つ選ぶ。

写像$\psi\colon \mathcal{O}_K \to \mathfrak{p}^k / \mathfrak{p}^{k+1}$を$\psi(x) := \pi x + \mathfrak{p}^{k+1}$と定めると、これは有限加法群の準同型である。$\pi \notin \mathfrak{p}^{k+1}$より$1 \notin \ker\psi$であり、$\mathfrak{p}\cdot\mathfrak{p}^k = \mathfrak{p}^{k+1}$より$\mathfrak{p} \subseteq \ker\psi \subsetneq \mathcal{O}_K$が成り立つから、イデアル$\ker\psi$について$\mathfrak{p}$の極大性より$\ker\psi = \mathfrak{p}$が確定する。

一方、イデアル$\mathfrak{c} := \pi\mathcal{O}_K + \mathfrak{p}^{k+1}$は$\pi \in \mathfrak{c} \setminus \mathfrak{p}^{k+1}$かつ$\mathfrak{c} \subseteq \mathfrak{p}^k \subsetneq \mathcal{O}_K$を満たす非零真イデアルである。(1)の素イデアル分解$\mathfrak{c} = \mathfrak{q}_1 \cdots \mathfrak{q}_t$（$t \ge 1$）をとると、$\mathfrak{p}^{k+1} \subseteq \mathfrak{q}_j$より$\mathfrak{p} \subseteq \mathfrak{q}_j$、$\mathfrak{p}$の極大性からすべての$j$で$\mathfrak{q}_j = \mathfrak{p}$すなわち$\mathfrak{c} = \mathfrak{p}^t$となる。

ここで$\mathfrak{p}^{k+1} \subsetneq \mathfrak{p}^t \subseteq \mathfrak{p}^k$と(1)の分解一意性から$t = k$、よって$\pi\mathcal{O}_K + \mathfrak{p}^{k+1} = \mathfrak{p}^k$が成り立つ。これは任意の$y \in \mathfrak{p}^k$が$y = \pi x + z$（$x \in \mathcal{O}_K,\ z \in \mathfrak{p}^{k+1}$）と書けること、すなわち$\psi$が全射であることを意味する。

よって加法群同型$\mathcal{O}_K / \mathfrak{p} \cong \mathfrak{p}^k / \mathfrak{p}^{k+1}$が得られ、$\#(\mathfrak{p}^k/\mathfrak{p}^{k+1}) = \mathrm{N}(\mathfrak{p})$となる。商環$\mathcal{O}_K/\mathfrak{p}^{k+1}$に<!--ref:dirichlet-characters#lem-37-1|第{n}章 §{n}.1 補題 {n}.1-->[第37章 §37.1 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref--> (1)（ラグランジュの定理）を加法群の部分群$\mathfrak{p}^k/\mathfrak{p}^{k+1}$に適用すると、商群が$\mathcal{O}_K/\mathfrak{p}^k$に同型ゆえ

$$
\mathrm{N}(\mathfrak{p}^{k+1}) = \#(\mathcal{O}_K/\mathfrak{p}^k)\,\#(\mathfrak{p}^k/\mathfrak{p}^{k+1}) = \mathrm{N}(\mathfrak{p}^k)\,\mathrm{N}(\mathfrak{p})
$$

となり、帰納法で$\mathrm{N}(\mathfrak{p}^e) = \mathrm{N}(\mathfrak{p})^e$（$e \ge 0$）が証明される。

ここで$\mathfrak{a}, \mathfrak{b} \subseteq \mathcal{O}_K$を任意の非零イデアルとする（一方が$\mathcal{O}_K$なら$\mathrm{N}(\mathcal{O}_K) = 1$より成り立つ）。(1)により$\mathfrak{a} = \prod_{i=1}^s \mathfrak{p}_i^{a_i}$、$\mathfrak{b} = \prod_{i=1}^s \mathfrak{p}_i^{b_i}$（$\mathfrak{p}_1, \dots, \mathfrak{p}_s$は相異なる素イデアル、$a_i, b_i \in \mathbb{Z}_{\ge 0}$）と共通の素イデアル族で表すと、$\mathfrak{a}\mathfrak{b} = \prod_{i=1}^s \mathfrak{p}_i^{a_i + b_i}$である。中国剰余定理と上の素イデアル冪公式を組み合わせれば、

$$
\mathrm{N}(\mathfrak{a}\mathfrak{b})
= \prod_{i=1}^s \mathrm{N}(\mathfrak{p}_i^{a_i + b_i})
= \prod_{i=1}^s \mathrm{N}(\mathfrak{p}_i)^{a_i + b_i}
= \left(\prod_{i=1}^s \mathrm{N}(\mathfrak{p}_i)^{a_i}\right)\left(\prod_{i=1}^s \mathrm{N}(\mathfrak{p}_i)^{b_i}\right)
= \mathrm{N}(\mathfrak{a})\,\mathrm{N}(\mathfrak{b})
$$

が成り立つ。

**(3)** 非零元$\alpha \in \mathcal{O}_K \setminus \{0\}$をとり、命題 42.1 (3)の整基底$(\omega_1, \dots, \omega_n)$を固定する。この基底のもとで加法群$\mathcal{O}_K$は$\mathbb{Z}^n$と同一視される（$\sum_{j=1}^n x_j \omega_j \leftrightarrow {}^t(x_1, \dots, x_n)$）。$\alpha \omega_j \in \mathcal{O}_K$ゆえ表現行列$M_\alpha$は整数行列$M := M_\alpha \in M_n(\mathbb{Z})$であり、$K$上で$\alpha$が可逆なので$\det M = \mathrm{N}_{K/\mathbb{Q}}(\alpha) \ne 0$となる。また単項イデアル$\alpha\mathcal{O}_K = \{\alpha\beta : \beta \in \mathcal{O}_K\}$は上の同一視で部分群$M\mathbb{Z}^n \subseteq \mathbb{Z}^n$に対応するから、$\mathrm{N}(\alpha\mathcal{O}_K) = \#(\mathbb{Z}^n / M\mathbb{Z}^n)$に等しい。

ここで正則整数行列$M \in M_n(\mathbb{Z})$（$\det M \ne 0$）に対する「行に関する整数基本変形」——①$2$つの行の交換、②$1$つの行の$-1$倍、③ある行の整数倍を別の行に加える操作——を考える。これらはそれぞれ行列式$\pm 1$の正則整数行列（$U \in M_n(\mathbb{Z})$で$U^{-1} \in M_n(\mathbb{Z})$となるユニモジュラ行列）を左から掛ける操作であり、左掛け$U\colon \mathbb{Z}^n \xrightarrow{\sim} \mathbb{Z}^n$は$\mathbb{Z}^n$の加法群自己同型であって$M\mathbb{Z}^n$を$(UM)\mathbb{Z}^n$へ全単射に写す。したがって$\#(\mathbb{Z}^n / (UM)\mathbb{Z}^n) = \#(\mathbb{Z}^n / M\mathbb{Z}^n)$かつ$\lvert\det(UM)\rvert = \lvert\det M\rvert$は不変である。

第$1$列から順に、整数基本変形と除算の反復（第$k$列の対角成分以下にある非零成分から絶対値最小のものを選び、余りで絶対値を真に小さくして$0$まで落とす操作）を繰り返す。すると$M$は対角成分が正の整数$r_{11}, \dots, r_{nn} \in \mathbb{N}$の上三角整数行列$R = (r_{ij}) = UM$へ変形でき、商群の位数も行列式の絶対値も不変に保たれる<!--mn:mn-42-6-->。

::: margin mn-42-6 | 行基本変形の不変性 | 商群の位数も行列式の絶対値も不変に保たれる
整数の行基本変形（エルミート標準形への変換）は、部分群$M\mathbb{Z}^n$そのものは動かさずに$\mathbb{Z}^n$側の基底を取り替える操作にほかなりません。そのため$\#(\mathbb{Z}^n/M\mathbb{Z}^n)$も$\lvert\det M\rvert$も変化せず、$\lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert = r_{11} \cdots r_{nn}$へと帰着されます。
:::

最後に$\mathbb{Z}^n / R\mathbb{Z}^n$の元の個数を数える。任意の$\mathbf{y} = {}^t(y_1, \dots, y_n) \in \mathbb{Z}^n$から$R\mathbf{q}$（$\mathbf{q} = {}^t(q_1, \dots, q_n) \in \mathbb{Z}^n$）を引くとき、下から$i = n, n - 1, \dots, 1$の順に第$i$成分の式$y_i - r_{ii}q_i - \sum_{j > i} r_{ij}q_j$を見ると、すでに決まった$q_{i+1}, \dots, q_n$に対し、残差を$r_{ii}$で割った商$q_i \in \mathbb{Z}$と余り$0 \le c_i < r_{ii}$が**ただ$1$通り**に定まる。これにより$\mathbb{Z}^n / R\mathbb{Z}^n$のすべての剰余類は組$(c_1, \dots, c_n)$（$0 \le c_i < r_{ii}$）と$1$対$1$に対応し、

$$
\mathrm{N}(\alpha\mathcal{O}_K) = \#(\mathbb{Z}^n / R\mathbb{Z}^n) = \prod_{i=1}^n r_{ii} = \det R = \bigl\lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\bigr\rvert
$$

が証明される。とくに$m \in \mathbb{Z} \setminus \{0\}$に対しては命題 42.1 (1)より$\mathrm{N}_{K/\mathbb{Q}}(m) = m^n$であるから$\mathrm{N}(m\mathcal{O}_K) = \lvert m\rvert^n$を得る。$\blacksquare$

定理 42.2 (3)でなぜ絶対値記号$\lvert\cdot\rvert$が不可欠なのかを、実$2$次体$K = \mathbb{Q}(\sqrt{2})$（$\mathcal{O}_K = \mathbb{Z}[\sqrt{2}]$）の小計算で手確認しよう。元$\alpha := 1 + 2\sqrt{2} \in \mathcal{O}_K$をとると、$\mathrm{N}_{K/\mathbb{Q}}(\alpha) = 1^2 - 2 \cdot 2^2 = -7 < 0$と負の値になる。基底$(1, \sqrt{2})$に関する表現行列は$M_\alpha = \begin{pmatrix} 1 & 4 \\ 2 & 1 \end{pmatrix}$であり、第$2$行から第$1$行の$2$倍を引けば上三角行列$R = \begin{pmatrix} 1 & 4 \\ 0 & -7 \end{pmatrix}$となり、さらに第$2$行に$-1$を掛けて$\begin{pmatrix} 1 & 4 \\ 0 & 7 \end{pmatrix}$が得られる。したがって代表元は$0 \le c_1 < 1$（すなわち$c_1 = 0$）、$0 \le c_2 < 7$の$7$個（$\mathcal{O}_K/\alpha\mathcal{O}_K \cong \mathbb{Z}/7\mathbb{Z}$）になり、確かに絶対ノルムは負にならない$\mathrm{N}(\alpha\mathcal{O}_K) = \lvert -7\rvert = 7$に一致する。

::: tip ここを覚えておこう（後の章への伏線）：素数の分解法則・不活性素数とデデキントゼータ関数
- **不活性素数とCM体への道（<!--ch:cm-fields-inert-primes-->[第43章](../outline.md#ch-cm-fields-inert-primes)<!--/ch-->の予告）**
  定理 42.2 (1), (3)により、任意の有理素数$p$が生成する単項イデアル$p\mathcal{O}_K$は$2$次体で絶対ノルム$\mathrm{N}(p\mathcal{O}_K) = p^2$を持ちます。次章では基本判別式$\Delta$の二次指標$\chi_\Delta(p)$を用いて$p\mathcal{O}_K$が「$2$つの異なる素イデアルへ分解する（$\chi_\Delta(p) = 1$）」「素イデアルのまま留まる不活性素数（$\chi_\Delta(p) = -1$）」「平方になる分岐素数（$\chi_\Delta(p) = 0$）」の$3$つに分かれる法則を証明し、続くCM体（虚数乗法体）の構造を整えます。
- **デデキントゼータ関数$\zeta_K(s)$への合流（<!--ch:dedekind-hecke-->[第44章](../outline.md#ch-dedekind-hecke)<!--/ch-->の予告）**
  定理 42.2 で確立した素イデアル一意分解と絶対ノルム$\mathrm{N}(\mathfrak{a}\mathfrak{b}) = \mathrm{N}(\mathfrak{a})\mathrm{N}(\mathfrak{b})$により、整数$\mathbb{Z}$の$\zeta(s) = \sum_{n=1}^\infty n^{-s}$と同じ形式でデデキントゼータ関数$\zeta_K(s) := \sum_{\mathfrak{a} \ne (0)} \mathrm{N}(\mathfrak{a})^{-s}$の素イデアル・オイラー積が組めるようになり、$2$次体ではそれが$\zeta(s)L(s, \chi_\Delta)$へと分解します。
:::

---

<a id="sec-42-4"></a>
## §42.4 演習問題

---

<a id="col-42-01"></a>
::: info 章末余白コラム：クンマーの理想数（1846〜1847年）とデデキントのイデアル（1871年）
#### 1. クンマーの理想数（1846〜1847年）

$1$の冪根を含む数の環において、本編<!--ref:number-fields#sec-42-3|§{n}.3-->[§42.3](#sec-42-3)<!--/ref-->で見た$\mathbb{Z}[\sqrt{-5}]$と同様に元の素因数分解の一意性が破綻する現象に直面したドイツの数学者**エルンスト・クンマー**（Ernst Kummer）は、分解の一意性を回復する概念として「理想複素数（理想数）」を導入した。

しばしば「1847年に**ガブリエル・ラメ**（Gabriel Lamé）がフェルマーの最終定理について誤った証明を発表したあと、その誤りに対処するためにクンマーの理想数が生まれた」と語られることがあるが、この時系列は歴史的事実と異なる。クンマーはすでに**1846年**の報告で理想数の考えを発表しており、続いて**1847年**の『クレレ誌』（*Journal für die reine und angewandte Mathematik*）第35巻にもその理論を掲載している（[`[IdealHist]`](../references/bibliography.md#bib-idealhist)）。

#### 2. デデキントによるイデアルの定式化（1871年）

クンマーが導入した理想数は環の元の積の振る舞いを通じて間接的に定義されていたのに対し、一般の代数体の整数環そのものの内部に実在する「部分集合」として同じ分解理論を再構成したのが、ドイツの数学者**リヒャルト・デデキント**（Richard Dedekind）である。

デデキントはディリクレの講義録を編集・増補した『数論講義』（*Vorlesungen über Zahlentheorie*）の**1871年**刊行の**第2版補遺X**（Supplement X）において、クンマーの理想数にちなんで現在**イデアル**（Ideal）と呼ばれる部分集合を導入し、代数的整数の環における素イデアルへの一意分解の枠組みを築いた（[`[IdealHist]`](../references/bibliography.md#bib-idealhist)）。本編の定理 42.2 で扱ったイデアルの積と素イデアル分解の一意性は、この1871年の定式化の流れを現代のデデキント環の言葉で述べたものである。
:::
