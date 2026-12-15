# 第<!--chnum:stepanov-->34<!--/chnum-->章 ステパノフ法の完結——単根での非零性・拡大体増幅と数体への壁

<a id="sec-34-1"></a>
## §34.1 単根での展開と非零性

::: prereq
### 多項式環のベズーの等式・既約分解と剰余体による拡大 | <!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:polynomial-rings#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref-->
$\mathbb{F}_q[X]$におけるベズーの等式（<!--ref:polynomial-rings#lem-26-2|補題 {n}.2-->[補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (3)）、既約分解の存在（<!--ref:polynomial-rings#thm-26-1|定理 {n}.1-->[定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (2)）、および既約多項式$g(X)$による剰余体$K = \mathbb{F}_q[X]/(g(X))$の構成（<!--ref:polynomial-rings#thm-26-1|定理 {n}.1-->[定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)）。

### 単根判定・拡大構成と標数$p$の$q$乗加法性 | <!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref-->・<!--ref:frobenius-orbits#def-28-1|第{n}章 定義 {n}.1-->[第28章 定義 28.1](./ch28-frobenius-orbits.md#def-28-1)<!--/ref-->
形式微分による単純根判定（<!--ref:finite-fields#lem-27-1|補題 {n}.1-->[補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (2)）、および標数$p$の任意の可換環（とくに$K[T]$）で$(\alpha + T)^q = \alpha^q + T^q$（$q = p^r$）が成り立つこと（<!--ref:finite-fields#lem-27-1|補題 {n}.1-->[補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (3)）。

### 無平方多項式の微分判定 | <!--ref:curve-models-zeta#lem-30-1|第{n}章 補題 {n}.1-->[第30章 補題 30.1](./ch30-curves-and-closed-points.md#lem-30-1)<!--/ref-->
多項式$f \in \mathbb{F}_q[X]$が無平方であることと$\gcd(f, f') = 1$が同値であること。

### 根の個数不等式の非零前提と補助多項式の構成 | <!--ref:hasse-derivatives#thm-32-2|第{n}章 定理 {n}.2-->[第32章 定理 32.2](./ch32-character-sums-and-hasse-derivatives.md#thm-32-2)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#thm-33-2|§{n}.4 定理 {n}.2-->[§33.4 定理 33.2](./ch33-quadratic-twists-and-auxiliary-polynomials.md#thm-33-2)<!--/ref-->
$F \ne 0$の前提のもとでの重複度込み根の個数不等式（<!--ref:hasse-derivatives#thm-32-2|第{n}章 定理 {n}.2-->[第32章 定理 32.2](./ch32-character-sums-and-hasse-derivatives.md#thm-32-2)<!--/ref--> (3)）、および高い重複度を持つ$P(X)$の係数組$(A, B_0) \ne (0, 0)$の構成。
:::

もし$(A, B_0) \ne (0, 0)$から作った1変数多項式$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$が恒等零$P(X) = 0$になってしまったら、すべての点$x$で$(X - x)^m \mid 0$が自明に成り立つため、根の個数不等式$m N_\sigma \le \deg P$（<!--ref:hasse-derivatives#thm-32-2|第{n}章 定理 {n}.2-->[第32章 定理 32.2](./ch32-character-sums-and-hasse-derivatives.md#thm-32-2)<!--/ref--> (3)）は適用できない。

実際、**$f(X)$が単根を持たない場合にはこの破綻が起こりうる**（恒等零になる例がある）。たとえば奇素数冪$q \ge 5$（よって$a = e = (q - 1)/2 \ge 2$）と$b \ge 2$に対し、平方因子を持つ$f(X) = X^2$をとってみよう。このとき$A(X, Y) := Y \ne 0$（$\deg_X A = 0 < a,\ \deg_Y A = 1 < b$）と$B_0(X, Y) := -X \ne 0$（$\deg_X B_0 = 1 < a,\ \deg_Y B_0 = 0 < b$）はどちらも非零で次数条件を満たすが、

$$
P(X) = X^q + (X^2)^{(q - 1)/2}(-X) = X^q - X^q = 0
$$

と打ち消し合って恒等零になる。ここで区別しておくべき点が1つある。$f(X)$が無平方（$d = \deg f \ge 1$）であれば拡大体における**すべての根が単根**になるが、以下の$P(X) \ne 0$の証明自体は**拡大体に単根が1個あれば十分**である。たとえば$f(X) = X^2(X - 1)$は無平方ではないものの$X = 1$という単根を持つため非零性の論法自体は成立する（ただし曲線$y^2 = f(x)$の滑らかさのためにも、一般定理では無平方性を仮定し、単根を1つも持たない$f(X) = X^2$のような反例を除外する）。

では、拡大体に単根$\alpha$があるとき、なぜ$P(X) \ne 0$が保証されるのだろうか。<!--ref:quadratic-twists-auxiliary#sec-33-3|§{n}.3-->[§33.3](./ch33-quadratic-twists-and-auxiliary-polynomials.md#sec-33-3)<!--/ref-->で作った$q = 5,\ f(X) = X,\ P(X) = (2X + 2X^5) + X^2 \cdot X$では、単根$\alpha = 0$の周りで第1項の指数$1, 5$の$5$で割った余りが$\{0, 1\}$、第2項の指数$3$の余りが$3 \in \{2, 3\}$に属して重ならなかった。

一般には$\alpha$は基礎体$\mathbb{F}_q$に入るとは限らない。たとえば$f(X) = X^2 + 2 \in \mathbb{F}_5[X]$は$\mathbb{F}_5$に根を持たない既約多項式である。しかし拡大体$K = \mathbb{F}_5[X]/(X^2 + 2)$に移れば根$\alpha$（$\alpha^2 = 3 \in \mathbb{F}_5$）が見つかり、新変数$T := X - \alpha$で$X = \alpha + T$とおくと

$$
X^5 = (\alpha + T)^5 = \alpha^5 + T^5 = 4\alpha + T^5
$$

のように標数$5$の加法性で$\alpha$と$T$が分離する。さらに$f(\alpha + T) = (\alpha + T)^2 + 2 = T(2\alpha + T)$となるため、$f(\alpha + T)^2 = T^2(2\alpha + T)^2$を**$T^2$で割った商$(2\alpha + T)^2$の定数項$4\alpha^2 = 2 \ne 0$が消えない**（すなわち$f(\alpha + T)^2$の$T = 0$における消滅次数はちょうど$2$である）。その結果、$A(\alpha + T, \alpha^5 + T^5)$が非零なら最小次数項の指数は$5$を法として$\{0, 1\}$に、第2項$f(\alpha + T)^2 B_0(\alpha + T, \alpha^5 + T^5)$が非零なら最小次数項の指数は$5$を法として$\{2, 3\}$に属し、互いに相殺できない。これを一般の$q,\ d$で定式化したのが次の補題である。

<a id="lem-34-1"></a>
> **補題 34.1（無平方多項式に対する補助多項式の非恒等零性）**
> 奇素数冪$q \ge 3$、$a = e := \frac{q - 1}{2}$、$b \ge 1$、および次数$d \ge 1$の無平方多項式$f \in \mathbb{F}_q[X]$を考える。2変数多項式$A, B_0 \in \mathbb{F}_q[X, Y]$において、各$F \in \{A, B_0\}$は$F = 0$または$\deg_X F < a$かつ$\deg_Y F < b$を満たし、さらに$(A, B_0) \ne (0, 0)$であるならば、
>
> $$
> P(X) := A(X, X^q) + f(X)^e B_0(X, X^q) \in \mathbb{F}_q[X]
> $$
>
> は零多項式ではなく（$P(X) \ne 0$）、その次数は
>
> $$
> \deg P \le D := a - 1 + q(b - 1) + ed
> $$
>
> を満たす。

**証明.** **ステップ1（拡大体における$f$の単根$\alpha$の存在）.** $d = \deg f \ge 1$と既約分解の一意性（<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (2)）により、$f$は$\mathbb{F}_q[X]$においてモニックな既約因子$g(X)$（$\deg g \ge 1$）を持つ。<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)で構成した剰余体$K := \mathbb{F}_q[X]/(g(X))$（$\mathbb{F}_q$の有限拡大体）において、剰余類$\alpha := X + (g(X)) \in K$は$g(\alpha) = 0$したがって$f(\alpha) = 0$を満たす。

さらに$f$は無平方なので<!--ref:curve-models-zeta#lem-30-1|第{n}章 補題 {n}.1-->[第30章 補題 30.1](./ch30-curves-and-closed-points.md#lem-30-1)<!--/ref-->より$\gcd(f, f') = 1$であり、多項式環のベズーの等式（<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (3)）から$u(X)f(X) + v(X)f'(X) = 1$を満たす$u, v \in \mathbb{F}_q[X]$が存在する。$K$で$X = \alpha$を代入すれば$v(\alpha)f'(\alpha) = 1$となるため、$f'(\alpha) \ne 0$すなわち$\alpha$は$f$の単根である（<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (2)）。

新しい不定元$T$に対し$X = \alpha + T$とおき、多項式$f(\alpha + T) \in K[T]$を$T$のべきで展開すると、$f(\alpha) = 0$かつ$T$の1次係数が$f'(\alpha) \ne 0$であるから、ある多項式$h(T) \in K[T]$を用いて

$$
f(\alpha + T) = T\,h(T), \qquad h(0) = f'(\alpha) \ne 0
$$

と書ける。よって$e$乗すると$f(\alpha + T)^e = T^e h(T)^e$であり、$K$は体ゆえ$h(0)^e = f'(\alpha)^e \ne 0$が成り立つ。

**ステップ2（平行移動と指数$i + qj$の分離）.** $K$は標数$p$の体かつ$q = p^r$なので、標数$p$の可換環$K[T]$に対する二項べき公式（<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (3)）により$(\alpha + T)^q = \alpha^q + T^q$が成り立つ。そこで2変数多項式環$K[T, Y_1]$において

$$
\begin{aligned}
\widetilde{A}(T, Y_1) &:= A(\alpha + T,\ \alpha^q + Y_1), \\
\widetilde{B}_0(T, Y_1) &:= B_0(\alpha + T,\ \alpha^q + Y_1)
\end{aligned}
$$

を定義する。係数体を$K$へ拡大して$A, B_0 \in \mathbb{F}_q[X, Y] \subset K[X, Y]$とみなせば、代入写像$K[X, Y] \to K[T, Y_1]$（$X \mapsto \alpha + T,\ Y \mapsto \alpha^q + Y_1$）は逆写像$T \mapsto X - \alpha,\ Y_1 \mapsto Y - \alpha^q$を持つ環同型であり、単項式$X^i Y^j \mapsto (\alpha + T)^i(\alpha^q + Y_1)^j$の展開から次数上界も保たれる。よって$(\widetilde{A}, \widetilde{B}_0) \ne (0, 0)$であり、各$\widetilde{F} \in \{\widetilde{A}, \widetilde{B}_0\}$は$\widetilde{F} = 0$または$\deg_T \widetilde{F} < a$かつ$\deg_{Y_1} \widetilde{F} < b$を満たす。

ここで$\widetilde{A}(T, Y_1) = \sum_{i=0}^{a-1}\sum_{j=0}^{b-1} \tilde{c}_{i,j} T^i Y_1^j$と書き、$Y_1 = T^q$を代入すると

$$
\widetilde{A}(T, T^q) = \sum_{i=0}^{a - 1}\sum_{j=0}^{b - 1} \tilde{c}_{i,j} T^{i + qj} \in K[T]
$$

を得る。この和に現れる指数$i + qj$（$0 \le i \le a - 1,\ 0 \le j \le b - 1$）を見ると、$0 \le i < a = \frac{q - 1}{2} < q$ゆえ、整数$i + qj$を$q$で割った商$j$と余り$i$はただ1通りに定まる。すなわち相異なる組$(i, j)$から得られる指数$i + qj$はすべて相異なる。したがって$\widetilde{A} \ne 0$ならば非零係数$\tilde{c}_{i,j}$を持つ項同士が同類項として相殺することはなく、$\widetilde{A}(T, T^q) \ne 0$である。さらに$T = 0$における消滅次数（最小次数項の指数）を$v_A := \operatorname{ord}_T\bigl(\widetilde{A}(T, T^q)\bigr)$とおけば、ある$0 \le i_A \le a - 1$により$v_A \equiv i_A \pmod q$となる。

まったく同様に、もし$\widetilde{B}_0 \ne 0$ならば$\widetilde{B}_0(T, T^q) \ne 0$であり、その$T = 0$における消滅次数$v_{B_0}$は$v_{B_0} \equiv i_B \pmod q$（$0 \le i_B \le a - 1$）を満たす。

**ステップ3（$\bmod\, q$での消滅次数の非重複と次数上界）.** 平行移動$X = \alpha + T$のもとで

$$
P(\alpha + T) = \widetilde{A}(T, T^q) + T^e h(T)^e \widetilde{B}_0(T, T^q) \in K[T]
$$

が成り立つ。$(\widetilde{A}, \widetilde{B}_0) \ne (0, 0)$よりまず片方が零の場合を確認する：$\widetilde{A} = 0$かつ$\widetilde{B}_0 \ne 0$のときは整域$K[T]$で$T^e h(T)^e \ne 0$かつ$\widetilde{B}_0(T, T^q) \ne 0$ゆえ$P(\alpha + T) \ne 0$であり、$\widetilde{A} \ne 0$かつ$\widetilde{B}_0 = 0$のときは$P(\alpha + T) = \widetilde{A}(T, T^q) \ne 0$である。

$\widetilde{A} \ne 0$かつ$\widetilde{B}_0 \ne 0$のときは、$h(0)^e \ne 0$より第2項$T^e h(T)^e \widetilde{B}_0(T, T^q)$も零ではなく、$T = 0$における消滅次数は$v_2 := e + v_{B_0}$となる。ところが$e = a = \frac{q - 1}{2}$および$0 \le i_B \le a - 1$より$e \le e + i_B \le e + a - 1 = q - 2 < q$であるから、$v_2$を$q$で割った余りは$I_2 := \{e, e + 1, \dots, e + a - 1\}$に属する。一方$v_A$を$q$で割った余り$i_A$は$I_1 := \{0, 1, \dots, a - 1\}$に属し、$a - 1 < e$ゆえ2つの剰余集合$I_1, I_2$は互いに素である<!--mn:mn-34-1-->。したがって$v_A \ne v_2$であり、$P(\alpha + T)$における$T^{\min(v_A, v_2)}$の係数は打ち消し合わず非零となるため、$P(\alpha + T) \ne 0$すなわち$P(X) \ne 0$が従う。

::: margin mn-34-1 | なぜa=e=(q-1)/2を選んだか | 2つの剰余集合$I_1, I_2$は互いに素である
$X = \alpha + T$とおいたあと、$\widetilde{A}(T, T^q)$と$f(\alpha + T)^e \widetilde{B}_0(T, T^q)$がそれぞれ非零の場合に限り消滅次数が定まり、その$q$で割った余りが重ならない2つの区間$I_1 = \{0, \dots, a - 1\}$と$I_2 = \{e, \dots, e + a - 1\}$に属します（$h(T)^e$の高次項があるため、$f(\alpha + T)^e \widetilde{B}_0(T, T^q)$のすべての項の指数がこの範囲に収まるわけではありません）。$\{0, \dots, q - 1\}$の中で$I_1$と$I_2$が重ならない最大幅の選択が$a = e = (q - 1)/2$（$a + e = q - 1$）です。
:::

最後に次数の上界は、$A(X, X^q) = \sum_{j=0}^{b-1} A_j(X) X^{qj}$の各非零項が次数$(a - 1) + q(b - 1)$以下、$f(X)^e B_0(X, X^q)$の各非零項が次数$ed + (a - 1) + q(b - 1)$以下であることから、$\deg P \le a - 1 + q(b - 1) + ed = D$を得る。$\blacksquare$

---

<a id="sec-34-2"></a>
## §34.2 二次指標和の平方根評価

::: prereq
### 二次指標和表示と根の個数不等式 | <!--ref:quadratic-twists-auxiliary#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#thm-33-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-32-2|定理 {n}.2-->[定理 32.2](./ch32-character-sums-and-hasse-derivatives.md#thm-32-2)<!--/ref-->
$N_1^{\mathrm{aff}} = q + S_1(f)$の表示、および非零多項式に対する重複度込み根の個数不等式（<!--ref:hasse-derivatives#thm-32-2|定理 {n}.2-->[定理 32.2](./ch32-character-sums-and-hasse-derivatives.md#thm-32-2)<!--/ref--> (3)）。

### 補助多項式の構成・非零性と次数上界 | <!--ref:quadratic-twists-auxiliary#sec-33-3|§{n}.3-->[§33.3](./ch33-quadratic-twists-and-auxiliary-polynomials.md#sec-33-3)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#thm-33-2|§{n}.4 定理 {n}.2-->[§33.4 定理 33.2](./ch33-quadratic-twists-and-auxiliary-polynomials.md#thm-33-2)<!--/ref-->・<!--ref:stepanov#lem-34-1|§{n}.1 補題 {n}.1-->[§34.1 補題 34.1](#lem-34-1)<!--/ref-->
恒等式$\sigma S_1(f) = 2N_\sigma - q + Z$、条件$U > E$のもとでの高い重複度を持つ補助多項式の構成、および無平方条件のもとでの$P(X) \ne 0$と$\deg P \le D$。
:::

いよいよ<!--ref:quadratic-twists-auxiliary#thm-33-2|定理 {n}.2-->[定理 33.2](./ch33-quadratic-twists-and-auxiliary-polynomials.md#thm-33-2)<!--/ref-->（重複度の存在）と<!--ref:stepanov#lem-34-1|補題 {n}.1-->[補題 34.1](#lem-34-1)<!--/ref-->（非零性と次数上界）を合わせて、奇標数の二重被覆に対する初等的な平方根評価を導こう。符号$\sigma = +1$と$\sigma = -1$に対して補助多項式$P_+(X),\ P_-(X)$を別々に構成すること、そして$q \in \{3, 5, 7\}$の小素数冪を自明評価で漏らさず処理することが要点である。

<a id="thm-34-1"></a>
> **定理 34.1（無条件：二次指標和とアフィン有理点個数の平方根評価）**
> 任意の奇素数冪$q \ge 3$と、次数$d \ge 1$の任意の無平方多項式$f \in \mathbb{F}_q[X]$に対して、二次指標和$S(f) := S_1(f) = \sum_{x \in \mathbb{F}_q} \chi_2(f(x))$および曲線$y^2 = f(x)$の$\mathbb{F}_q$-アフィン有理点個数$N_1^{\mathrm{aff}} = q + S_1(f)$（<!--ref:quadratic-twists-auxiliary#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#thm-33-1)<!--/ref--> (1)）は次を満たす：
>
> 1. **一般の釣り合い評価**
>    $a = e := \frac{q - 1}{2}$のもとで、整数$1 \le m < q$と$b \ge 1$が<!--ref:quadratic-twists-auxiliary#thm-33-2|定理 {n}.2-->[定理 33.2](./ch33-quadratic-twists-and-auxiliary-polynomials.md#thm-33-2)<!--/ref-->の条件$U = 2ab > E = m(a + b - 1) + (d - 1)\frac{m(m - 1)}{2}$を満たすとき、$D := a - 1 + q(b - 1) + ed$、$B := 2\lfloor D/m\rfloor - q + d$、および$\mathbb{F}_q$内の$f$の根の個数$Z := R_0 = \#\{x \in \mathbb{F}_q : f(x) = 0\} \le d$に対し、
>
>    $$
>    \begin{aligned}
>    \lvert S_1(f)\rvert
>    &\le 2\left\lfloor \frac{D}{m}\right\rfloor - q + Z \\
>    &\le B = 2\left\lfloor \frac{D}{m}\right\rfloor - q + d \\
>    &\le \frac{2D}{m} - q + d.
>    \end{aligned}
>    $$
>
> 2. **一様な明示的平方根評価**
>    すべての奇素数冪$q \ge 3$と次数$d \ge 1$に対して一様に
>
>    $$
>    \bigl\lvert N_1^{\mathrm{aff}} - q\bigr\rvert = \lvert S_1(f)\rvert \le (8d + 6)\sqrt{q}
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:quadratic-twists-auxiliary#sec-33-3|§{n}.3-->[§33.3](./ch33-quadratic-twists-and-auxiliary-polynomials.md#sec-33-3)<!--/ref-->で確かめた通り、各符号$\sigma \in \{+1, -1\}$について$\sigma S_1(f) = 2N_\sigma - q + Z$が成り立つ。

そこで各符号$\sigma \in \{+1, -1\}$を固定するごとに、**$\sigma = +1$と$\sigma = -1$に対して別々に**<!--ref:quadratic-twists-auxiliary#thm-33-2|定理 {n}.2-->[定理 33.2](./ch33-quadratic-twists-and-auxiliary-polynomials.md#thm-33-2)<!--/ref-->と<!--ref:stepanov#lem-34-1|補題 {n}.1-->[補題 34.1](#lem-34-1)<!--/ref-->を適用する。これにより、すべての$x \in \mathcal{X}_\sigma$において$(X - x)^m \mid P_\sigma(X)$を満たし、しかも$P_\sigma(X) \ne 0$かつ$\deg P_\sigma \le D$である多項式$P_\sigma(X) \in \mathbb{F}_q[X]$がそれぞれ構成される。非零多項式の重複度込み根の個数不等式（<!--ref:hasse-derivatives#thm-32-2|第{n}章 定理 {n}.2-->[第32章 定理 32.2](./ch32-character-sums-and-hasse-derivatives.md#thm-32-2)<!--/ref--> (3)）により、

$$
m N_\sigma \le \deg P_\sigma \le D
$$

が成り立つ。$N_\sigma \in \mathbb{Z}_{\ge 0}$かつ$m \ge 1$ゆえ$N_\sigma \le \lfloor D/m\rfloor$である。また$f \ne 0$（$\deg f = d$）に同じく<!--ref:hasse-derivatives#thm-32-2|第{n}章 定理 {n}.2-->[第32章 定理 32.2](./ch32-character-sums-and-hasse-derivatives.md#thm-32-2)<!--/ref--> (3)を適用すれば$Z \le d$となるから、

$$
\begin{aligned}
\sigma S_1(f)
&= 2N_\sigma - q + Z \\
&\le 2\left\lfloor \frac{D}{m}\right\rfloor - q + Z \\
&\le 2\left\lfloor \frac{D}{m}\right\rfloor - q + d = B
\end{aligned}
$$

を得る。$\lvert S_1(f)\rvert = \max(S_1(f), -S_1(f))$および$\lfloor D/m\rfloor \le D/m$より(1)の不等式がすべて示された。

**(2)** まず**$q \ge 9$の場合**を示す。<!--ref:quadratic-twists-auxiliary#thm-33-2|定理 {n}.2-->[定理 33.2](./ch33-quadratic-twists-and-auxiliary-polynomials.md#thm-33-2)<!--/ref-->の指定パラメータ$m = \lfloor\sqrt{q}\rfloor$、$a = e = \frac{q-1}{2}$、$b = \lceil m/2\rceil + 2d + 2$をとると$1 \le m < q$かつ$U > E$が満たされるから、(1)が適用できる。ここでも$\delta := b - \frac{m}{2} \in [2d + 2, 2d + \frac{5}{2}]$とおき、$2D$を展開しよう：

$$
\begin{aligned}
2D
&= 2(a - 1) + 2q(b - 1) + 2ed \\
&= (q - 3) + q(m + 2\delta - 2) + (q - 1)d \\
&= qm + (2\delta + d - 1)q - (d + 3).
\end{aligned}
$$

両辺を$m > 0$で割って$q$を引くと、

$$
\frac{2D}{m} - q = (2\delta + d - 1)\frac{q}{m} - \frac{d + 3}{m}
$$

を得る。ここで$q \ge 9$より$\sqrt{q} \ge 3$（よって$1 \le \frac{1}{3}\sqrt{q}$）であるから、

$$
m = \lfloor\sqrt{q}\rfloor > \sqrt{q} - 1 \ge \sqrt{q} - \frac{1}{3}\sqrt{q} = \frac{2}{3}\sqrt{q},
$$

すなわち$\frac{q}{m} < \frac{3}{2}\sqrt{q}$が成り立つ。さらに$\delta \le 2d + \frac{5}{2}$より$2\delta + d - 1 \le 5d + 4$、また$d \le \frac{d}{3}\sqrt{q}$であり、$-\frac{d+3}{m} < 0$を落とすと、(1)の右辺から

$$
\begin{aligned}
\lvert S_1(f)\rvert
&\le \frac{2D}{m} - q + d \\
&< (5d + 4)\frac{3}{2}\sqrt{q} + \frac{d}{3}\sqrt{q} \\
&= \left(\frac{47}{6}d + 6\right)\sqrt{q} \le (8d + 6)\sqrt{q}
\end{aligned}
$$

が得られる。

次に**$q \in \{3, 5, 7\}$の場合**を確かめる。この範囲では三角不等式による自明評価$\lvert S_1(f)\rvert \le \sum_{x \in \mathbb{F}_q} \lvert\chi_2(f(x))\rvert = q - Z \le q$を用いるだけでよい。実際$q \le 7$かつ$d \ge 1$より

$$
\lvert S_1(f)\rvert \le q = \sqrt{q}\cdot\sqrt{q} \le \sqrt{7}\sqrt{q} < 3\sqrt{q} < 14\sqrt{q} \le (8d + 6)\sqrt{q}
$$

となるため、すべての奇素数冪$q \ge 3$と次数$d \ge 1$に対して結論が成立する。$\blacksquare$

ここで具体的な数値例を手で追って、<!--ref:stepanov#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref--> (1)のパラメータが実際にどう釣り合うかを確かめよう。素数$q = 1009$と次数$d = 3$の無平方多項式$f(X) = X^3 + 1 \in \mathbb{F}_{1009}[X]$をとる。推奨パラメータに従うと$a = e = 504$、$m = \lfloor\sqrt{1009}\rfloor = 31$、$b = \lceil 31/2\rceil + 2\cdot 3 + 2 = 24$となり、

$$
\begin{aligned}
U &= 2 \cdot 504 \cdot 24 = 24192, \\
E &= 31(504 + 24 - 1) + (3 - 1)\frac{31 \cdot 30}{2} = 17267
\end{aligned}
$$

から$U - E = 6925 > 0$となる。このとき多項式次数の上界は$D = 503 + 1009 \cdot 23 + 504 \cdot 3 = 25222$であり、<!--ref:stepanov#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref--> (1)の指標和上界は

$$
B = 2\left\lfloor\frac{25222}{31}\right\rfloor - 1009 + 3 = 2 \cdot 813 - 1009 + 3 = 620
$$

となる（$B/\sqrt{1009} \approx 19.52$であり、自明界$q = 1009$を下回る；一方、小さい$q$や広い$b$では$B > q$となることもある）。同じ$q = 1009,\ f(X) = X^3 + 1$に対する実際の二次指標和の値を直接数えると$Z = 3,\ N_+ = 472,\ N_- = 534,\ S_1 = -62$となり、確かに$\lvert S_1\rvert = 62 \le 620$に収まっている。

さらに$m = 31$を固定したまま、条件$U > E$が崩れないぎりぎりの最小値$b = 17$へ動かしてみよう。すると$U = 2 \cdot 504 \cdot 17 = 17136$、$E = 31(504 + 17 - 1) + 930 = 17050$となって$U - E = 86 > 0$が保たれ、次数上界は$D = 503 + 1009 \cdot 16 + 504 \cdot 3 = 18159$に下がる。その結果、指標和上界は

$$
B = 2\left\lfloor\frac{18159}{31}\right\rfloor - 1009 + 3 = 2 \cdot 585 - 1009 + 3 = 164
$$

（$B/\sqrt{1009} \approx 5.16$）まで大きく縮む。

このように$m$と$b$を動かしたとき、成立域$U > E$と指標和上界$B$がどう釣り合うかを、次の対話型図解で実際に試してみよう。

<a id="fig-34-01"></a>
::: figure fig-34-01 対話型図解 34.1：ステパノフ法のパラメータの釣り合い
奇素数$q$と$f(X) = X^d + 1$を選び、スライダーで重複度$m$と次数パラメータ$b$を動かして、上段左の成立条件$U > E$と上段右の指標和上界$B = 2\lfloor D/m\rfloor - q + d$および実測$\lvert S\rvert$の釣り合いを比べよう。既定例（$q = 1009, d = 3, m = 31, b = 24$）から「最小成立 b へ移動」を押すと$b = 17$（$B = 164$）へ縮み、さらに$m = 26, b = 14$（$B = 158$）を試したり$U \le E$側へ動かしたりして下段の読取値$D, B, B/\sqrt{q}, Z, N_+, N_-$の変化を確かめられる（有限個の例に対する数値確認であり、一般の証明は<!--ref:quadratic-twists-auxiliary#thm-33-2|定理 {n}.2-->[定理 33.2](./ch33-quadratic-twists-and-auxiliary-polynomials.md#thm-33-2)<!--/ref-->・<!--ref:stepanov#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref-->による）。
:::

---

<a id="sec-34-3"></a>
## §34.3 拡大体での評価から鋭い境界へ

::: prereq
### べき級数の収束半径・一致の定理と極の留数 | <!--ref:complex-powers#thm-5-2|第{n}章 §{n}.3 定理 {n}.2-->[第5章 §5.3 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->・<!--ref:complex-powers#thm-5-3|定理 {n}.3-->[定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->・<!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->・<!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->
コーシー＝アダマールの公式による収束円板上の正則性、有限点穿孔後の連結性と一致の定理、極における発散、および有理型関数の対数微分$P_C'/P_C$が零点で非零の留数を持つこと。

### ベズーの等式・有限体の存在一意性と拡大体の包含条件 | <!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:finite-fields#thm-27-1|§{n}.3 定理 {n}.1-->[§27.3 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref-->・<!--ref:frobenius-orbits#thm-28-1|第{n}章 §{n}.2 定理 {n}.1-->[第28章 §28.2 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref-->
多項式環のベズーの等式、任意の拡大体$\mathbb{F}_{q^n}$の存在一意性、および$\mathbb{F}_{q^n} \subseteq \mathbb{F}_{q^m} \iff n \mid m$。

### 二重被覆の射影モデル・無限遠点と合同ゼータ関数 | <!--ref:curve-models-zeta#lem-30-1|第{n}章 補題 {n}.1-->[第30章 補題 30.1](./ch30-curves-and-closed-points.md#lem-30-1)<!--/ref-->・<!--ref:curve-models-zeta#def-30-1|定義 {n}.1-->[定義 30.1](./ch30-curves-and-closed-points.md#def-30-1)<!--/ref-->・<!--ref:curve-models-zeta#prop-30-1|命題 {n}.1-->[命題 30.1](./ch30-curves-and-closed-points.md#prop-30-1)<!--/ref-->・<!--ref:congruence-zeta#thm-31-1|定理 {n}.1-->[定理 31.1](./ch31-congruence-zeta-and-weil-rh.md#thm-31-1)<!--/ref-->・<!--ref:congruence-zeta#thm-31-2|定理 {n}.2-->[定理 31.2](./ch31-congruence-zeta-and-weil-rh.md#thm-31-2)<!--/ref-->
$y^2 = f(x)$の滑らかな射影モデル$C$（種数$g = \lfloor(d - 1)/2\rfloor$）、無限遠点個数$N_n^\infty$、合同ゼータ関数$Z(C, u) = \frac{P_C(u)}{(1 - u)(1 - qu)}$の有理性と関数等式（<!--ref:congruence-zeta#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-congruence-zeta-and-weil-rh.md#thm-31-1)<!--/ref-->の引用範囲）、および定数倍平方根評価と曲線版RHの同値性。

### 拡大体の二次指標和と初等平方根評価 | <!--ref:quadratic-twists-auxiliary#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#thm-33-1)<!--/ref-->・<!--ref:stepanov#thm-34-1|§{n}.2 定理 {n}.1-->[§34.2 定理 34.1](#thm-34-1)<!--/ref-->
$N_n = q^n + S_n(f) + N_n^\infty$、および任意の奇素数冪上の無平方多項式に対する$\lvert S_1(f)\rvert \le (8d + 6)\sqrt{q}$。
:::

前節で得た評価$\lvert S_1(f)\rvert \le (8d + 6)\sqrt{q}$は、すでに平方根オーダー$\sqrt{q}$を捉えている。しかし$d = 3$（種数$g = 1$）の場合を見ても、定数$8d + 6 = 30$はハッセ＝ヴェイユ境界の鋭い定数$2g = 2$よりかなり大きい。実際、固定した$d \ge 3$に対して基礎体$\mathbb{F}_q$上で条件$U > E$と<!--ref:stepanov#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref--> (1)の粗い次数上界$D$をそのまま使う方法では、$q \to \infty$における一般評価の先頭定数を鋭い$2g$まで下げることはできない（<!--ex:stepanov#exr-34-2|問題 {n}.2-->[問題 34.2](../exercises/ex34.md#exr-34-2)<!--/ex-->）。

さらにアフィン点から射影曲線モデル$C$の有理点個数$N_n = q^n + S_n(f) + N_n^\infty$へ移ると、無限遠点の個数$N_n^\infty \in \{0, 1, 2\}$（<!--ref:curve-models-zeta#prop-30-1|第{n}章 命題 {n}.1-->[第30章 命題 30.1](./ch30-curves-and-closed-points.md#prop-30-1)<!--/ref-->）が加わるため、$\lvert N_n^\infty - 1\rvert \le 1 \le q^{n/2}$だけの補正が生じる。その結果、指標和の定数$8d + 6$に無限遠点補正の$1$が足され、$\lvert N_n - (q^n + 1)\rvert \le (8d + 7)q^{n/2}$という粗い定数$8d + 7$が現れる。

では、どうしてこの粗い定数$8d + 7$をただの$2g$へ研ぎ澄ませるのだろうか。$d = 3,\ g = 1$（$8d + 7 = 31$）で仕組みを見てみよう。このとき<!--ref:congruence-zeta#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-congruence-zeta-and-weil-rh.md#thm-31-1)<!--/ref-->より$N_n - (q^n + 1) = -(\alpha_1^n + \alpha_2^n)$（$\alpha_1\alpha_2 = q$）と書ける。もし$n = 1$の評価$\lvert\alpha_1 + \alpha_2\rvert \le 31\sqrt{q}$だけしかなければ、たとえば$\lvert\alpha_1\rvert = 2\sqrt{q}$という「$\sqrt{q}$からの2倍のズレ」を否定できない。しかし<!--ref:stepanov#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref-->の定数$8d + 6$は**有限体の位数$q$に依らず、$f$の次数$d$のみに依存する**ため、各拡大体$\mathbb{F}_{q^n}$上でも同じ定数で$\lvert\alpha_1^n + \alpha_2^n\rvert \le 31 q^{n/2}$が成り立つ。すると仮に$\lvert\alpha_1\rvert = 2\sqrt{q}$なら$n = 6$の時点で

$$
\lvert\alpha_1^6 + \alpha_2^6\rvert \ge \bigl(2^6 - 2^{-6}\bigr)q^3 > 63\,q^3 > 31\,q^3
$$

となって矛盾してしまう。一般の種数$g \ge 1$では複数の複素数$\alpha_1^n, \dots, \alpha_{2g}^n$が互いに位相を打ち消し合う可能性もあるが、誤差を係数とするべき級数の収束半径と対数微分$R(u) = u P_C'(u)/P_C(u)$の極（分子$P_C(u)$の零点）の位置を比較し、さらに関数等式を合わせれば、どのような打ち消し合いがあってもすべての逆根を$\lvert\alpha_j\rvert = \sqrt{q}$へ閉じ込めることができる<!--mn:mn-34-2-->。

::: margin mn-34-2 | 拡大体での増幅の仕組み | すべての逆根を$\lvert\alpha_j\rvert = \sqrt{q}$へ閉じ込めることができる
すべての拡大次数$n \in \mathbb{N}$に対する一様評価$\lvert N_n - (q^n + 1)\rvert \le (8d + 7)q^{n/2}$に$n$乗根をとると、定数因子が$(8d + 7)^{1/n} \to 1$（$n \to \infty$）と消え去り、誤差の母関数の収束半径が$q^{-1/2}$以上であることが従います。これを有理関数$R(u) = u P_C'(u)/P_C(u)$の極（合同ゼータ関数の分子$P_C(u)$の零点）と突き合わせて上界$\lvert\alpha_j\rvert \le \sqrt{q}$を導き、さらに関数等式から下界$\lvert\alpha_j\rvert \ge \sqrt{q}$も得ることで、定数$8d + 7$が$2g$へ圧縮されます。
:::

以下、<!--ch:congruence-zeta-->[第31章](./ch31-congruence-zeta-and-weil-rh.md)<!--/ch-->の分子多項式$P(u)$は補助多項式$P(X)$と区別して$P_C(u)$と記す。

<a id="thm-34-2"></a>
> **定理 34.2（曲線版リーマン予想とハッセ＝ヴェイユ境界）**
> 奇素数冪$q \ge 3$と次数$d \ge 1$の無平方多項式$f \in \mathbb{F}_q[X]$が定める滑らかな射影曲線モデル$C/\mathbb{F}_q$（<!--ref:curve-models-zeta#def-30-1|第{n}章 定義 {n}.1-->[第30章 定義 30.1](./ch30-curves-and-closed-points.md#def-30-1)<!--/ref-->、種数$g = \lfloor(d - 1)/2\rfloor$）について、次が成り立つ：
>
> 1. **全拡大体上の一様な平方根評価（<!--ref:congruence-zeta#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-congruence-zeta-and-weil-rh.md#thm-31-1)<!--/ref-->非依存）**
>    すべての$n \in \mathbb{N}$に対して$f$は$\mathbb{F}_{q^n}[X]$においても次数$d$の無平方多項式であり、
>
>    $$
>    \begin{aligned}
>    \bigl\lvert S_n(f)\bigr\rvert &\le (8d + 6)q^{n/2}, \\
>    \bigl\lvert N_n - (q^n + 1)\bigr\rvert &\le (8d + 7)q^{n/2}
>    \end{aligned}
>    $$
>
>    が成り立つ。
> 2. **曲線版リーマン予想と鋭いハッセ＝ヴェイユ境界（<!--ref:congruence-zeta#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-congruence-zeta-and-weil-rh.md#thm-31-1)<!--/ref-->に依存）**
>    合同ゼータ関数$Z(C, u) = \frac{P_C(u)}{(1 - u)(1 - qu)}$の分子$P_C(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$（$g = 0$のときは$P_C(u) = 1$）の各逆根$\alpha_j \in \mathbb{C}$はすべて
>
>    $$
>    \lvert\alpha_j\rvert = \sqrt{q} \qquad (1 \le j \le 2g)
>    $$
>
>    を満たす。したがってすべての$n \in \mathbb{N}$に対して
>
>    $$
>    \bigl\lvert N_n - (q^n + 1)\bigr\rvert \le 2g\,q^{n/2}
>    $$
>
>    （とくに$n = 1$で$\lvert N_1 - (q + 1)\rvert \le 2g\sqrt{q}$）が成り立ち、さらに二次指標和についても、奇数$d = 2g + 1$のときは$\lvert S_n(f)\rvert \le (d - 1)q^{n/2}$、偶数$d = 2g + 2$のときは$\lvert S_n(f)\rvert \le (d - 2)q^{n/2} + 1$（いずれの場合も$\lvert S_n(f)\rvert \le (d - 1)q^{n/2}$）が成り立つ。

**証明.** **(1)** 任意の自然数$n \in \mathbb{N}$をとる。$f \in \mathbb{F}_q[X]$は$\mathbb{F}_q$上無平方ゆえ<!--ref:curve-models-zeta#lem-30-1|第{n}章 補題 {n}.1-->[第30章 補題 30.1](./ch30-curves-and-closed-points.md#lem-30-1)<!--/ref-->より$\gcd(f, f') = 1$であり、ベズーの等式（<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (3)）から$u(X)f(X) + v(X)f'(X) = 1$を満たす$u, v \in \mathbb{F}_q[X] \subset \mathbb{F}_{q^n}[X]$が存在する。したがって$f$と$f'$は拡大体上の多項式環$\mathbb{F}_{q^n}[X]$においても次数1以上の共通因子を持てず（もし$h^2 \mid f$かつ$\deg h \ge 1$なら$h \mid f$かつ$h \mid f'$より$h \mid 1$となって矛盾）、$f$はやはり次数$d$の無平方多項式である。$Q := q^n \ge 3$は奇素数冪であるから、$(\mathbb{F}_Q, f)$に対して<!--ref:stepanov#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref--> (2)をそのまま適用でき、

$$
\bigl\lvert S_n(f)\bigr\rvert \le (8d + 6)\sqrt{Q} = (8d + 6)q^{n/2}
$$

を得る（ここまでは<!--ch:congruence-zeta-->[第31章](./ch31-congruence-zeta-and-weil-rh.md)<!--/ch-->の曲線モデルや合同ゼータに依らず成立する）。さらに<!--ref:curve-models-zeta#def-30-1|第{n}章 定義 {n}.1-->[第30章 定義 30.1](./ch30-curves-and-closed-points.md#def-30-1)<!--/ref-->と<!--ref:quadratic-twists-auxiliary#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#thm-33-1)<!--/ref--> (1), (2)より$N_n = q^n + S_n(f) + N_n^\infty$であり、<!--ref:curve-models-zeta#prop-30-1|第{n}章 命題 {n}.1-->[第30章 命題 30.1](./ch30-curves-and-closed-points.md#prop-30-1)<!--/ref-->から$N_n^\infty \in \{0, 1, 2\}$すなわち$\lvert N_n^\infty - 1\rvert \le 1 \le q^{n/2}$が成り立つ。ゆえに三角不等式より

$$
\begin{aligned}
\bigl\lvert N_n - (q^n + 1)\bigr\rvert
&= \bigl\lvert S_n(f) + (N_n^\infty - 1)\bigr\rvert \\
&\le (8d + 6)q^{n/2} + 1 \\
&\le (8d + 7)q^{n/2}
\end{aligned}
$$

がすべての$n \in \mathbb{N}$について成立する。

**(2)** まず**低次数$d = 1, 2$（すなわち$g = \lfloor(d - 1)/2\rfloor = 0$）の場合**を確認しよう。$g = 0$のときは$P_C(u) = 1$（逆根は存在しない）であり、<!--ref:congruence-zeta#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-congruence-zeta-and-weil-rh.md#thm-31-1)<!--/ref--> (4)より$N_n = q^n + 1$、すなわち$\lvert N_n - (q^n + 1)\rvert = 0 = 2g\,q^{n/2}$が直ちに成り立つ。このとき$S_n(f) = -(N_n^\infty - 1)$となり、$d = 1$なら<!--ref:curve-models-zeta#prop-30-1|第{n}章 命題 {n}.1-->[第30章 命題 30.1](./ch30-curves-and-closed-points.md#prop-30-1)<!--/ref-->より$N_n^\infty = 1$ゆえ$S_n(f) = 0$（$\le (1 - 1)q^{n/2}$）、$d = 2$なら$N_n^\infty \in \{0, 2\}$ゆえ$\lvert S_n(f)\rvert = 1 \le (2 - 2)q^{n/2} + 1 \le q^{n/2}$が成り立つ。

次に**$d \ge 3$（すなわち$g \ge 1$）の場合**を証明する。(1)の評価はすべての$n \in \mathbb{N}$で$\lvert N_n - (q^n + 1)\rvert \le (8d + 7)q^{n/2}$を与えるから、<!--ref:congruence-zeta#thm-31-2|第{n}章 定理 {n}.2-->[第31章 定理 31.2](./ch31-congruence-zeta-and-weil-rh.md#thm-31-2)<!--/ref-->の同値条件をそのまま適用することもできるが、ここで有理関数の極を通じた機構を直接書き下しておこう。

複素変数$u \in \mathbb{C}$に対してべき級数

$$
F(u) := \sum_{n=1}^{\infty} \bigl(N_n - (q^n + 1)\bigr)u^n
$$

を考える。(1)の評価より$n \ge 1$に対して係数は$\lvert N_n - (q^n + 1)\rvert^{1/n} \le (8d + 7)^{1/n}\sqrt{q}$を満たし、$\lim_{n \to \infty}(8d + 7)^{1/n} = 1$であるから、上極限は$\limsup_{n \to \infty}\lvert N_n - (q^n + 1)\rvert^{1/n} \le \sqrt{q}$となる。したがってコーシー＝アダマールの公式とべき級数の正則性（<!--ref:complex-powers#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->、<!--ref:complex-powers#thm-5-3|定理 {n}.3-->[定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->）により、$F(u)$の収束半径は少なくとも$q^{-1/2}$以上であり、開円板$D(0, q^{-1/2})$上で正則関数を定める。

一方、<!--ref:congruence-zeta#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-congruence-zeta-and-weil-rh.md#thm-31-1)<!--/ref--> (1), (3)より$P_C(0) = 1$かつ$\deg P_C = 2g$（最高次係数$q^g \ne 0$）であるため、$P_C(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$の逆根$\alpha_1, \dots, \alpha_{2g}$および$P_C(u)$の零点はすべて$0$ではない。そこで$P_C(u)$の相異なる零点を$u_1, \dots, u_s \in \mathbb{C}^\times$、各$u_i$の重複度を$m_i \in \mathbb{N}$（$\sum_{i=1}^s m_i = 2g$）とおき、$r_0 := \min\bigl(q^{-1/2},\, \min_{1 \le i \le s}\lvert u_i\rvert\bigr) > 0$と定める。<!--ref:congruence-zeta#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-congruence-zeta-and-weil-rh.md#thm-31-1)<!--/ref--> (4)より$N_n - (q^n + 1) = -\sum_{j=1}^{2g}\alpha_j^n = -\sum_{i=1}^s m_i u_i^{-n}$が成り立つから、開円板$D(0, r_0)$上で各幾何級数を項別に加えて

$$
\begin{aligned}
F(u)
&= -\sum_{n=1}^{\infty}\left(\sum_{i=1}^{s} m_i u_i^{-n} u^n\right) \\
&= -\sum_{i=1}^{s} \frac{m_i u_i^{-1} u}{1 - u_i^{-1} u} \\
&= u\frac{P_C'(u)}{P_C(u)} =: R(u)
\end{aligned}
$$

が成り立つ。右辺の有理型関数$R(u) = u\frac{P_C'(u)}{P_C(u)}$について、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->より各零点$u_i$において$P_C'/P_C$は留数$m_i$の1位の極を持ち、したがって$R(u)$は$u_i$において**留数$m_i u_i \ne 0$の1位の極**を持つ（相異なる零点のあいだで極が相殺することはない）。

今$F(u)$は$D(0, q^{-1/2})$上で正則であり、空でない開円板$D(0, r_0) \subset D(0, q^{-1/2})$上で$R(u)$と一致している。もし$D(0, q^{-1/2})$内に$R(u)$の極$u_i$が存在すれば、有限個の点を除いた穿孔領域$D(0, q^{-1/2}) \setminus \{u_1, \dots, u_s\}$は<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (1)により連結であり、その上で一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）から$F(u) = R(u)$が保たれ、<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref--> (2)より$u \to u_i$で$\lvert F(u)\rvert = \lvert R(u)\rvert \to +\infty$となって$F$の$u_i$での正則性に矛盾する。ゆえにすべての$1 \le i \le s$に対して$\lvert u_i\rvert \ge q^{-1/2}$、すなわち各逆根$\alpha_j$（$1 \le j \le 2g$）に対して

$$
\lvert\alpha_j\rvert \le \sqrt{q} \qquad (1 \le j \le 2g)
$$

が従う。

さらに<!--ref:congruence-zeta#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-congruence-zeta-and-weil-rh.md#thm-31-1)<!--/ref--> (3)の関数等式による逆根の対称性から、各$\alpha_j$に対して$q/\alpha_j$も再び逆根の集合$\{\alpha_1, \dots, \alpha_{2g}\}$に属する。したがって$q/\alpha_j$にも同じ上界$\lvert q/\alpha_j\rvert \le \sqrt{q}$が適用でき、$\lvert\alpha_j\rvert \ge \sqrt{q}$を得る。上下の不等式を合わせて、すべての$1 \le j \le 2g$で$\lvert\alpha_j\rvert = \sqrt{q}$が確定する。

これを$N_n - (q^n + 1) = -\sum_{j=1}^{2g}\alpha_j^n$に代入して三角不等式をとれば、

$$
\begin{aligned}
\bigl\lvert N_n - (q^n + 1)\bigr\rvert
&\le \sum_{j=1}^{2g} \lvert\alpha_j\rvert^n \\
&= 2g\,q^{n/2}
\end{aligned}
$$

が得られる。最後に$S_n(f) = \bigl(N_n - (q^n + 1)\bigr) - (N_n^\infty - 1)$を用いると、奇数$d = 2g + 1$のときは<!--ref:curve-models-zeta#prop-30-1|第{n}章 命題 {n}.1-->[第30章 命題 30.1](./ch30-curves-and-closed-points.md#prop-30-1)<!--/ref-->より$N_n^\infty = 1$ゆえ

$$
\bigl\lvert S_n(f)\bigr\rvert = \bigl\lvert N_n - (q^n + 1)\bigr\rvert \le 2g\,q^{n/2} = (d - 1)q^{n/2}
$$

であり、偶数$d = 2g + 2$のときは$\lvert N_n^\infty - 1\rvert = 1$ゆえ

$$
\bigl\lvert S_n(f)\bigr\rvert \le 2g\,q^{n/2} + 1 = (d - 2)q^{n/2} + 1 \le (d - 1)q^{n/2}
$$

となる。$\blacksquare$

### なぜ有限体の式をそのまま整数へ移植できないのか——関数体と数体の構造比較

<!--ref:quadratic-twists-auxiliary#thm-33-2|定理 {n}.2-->[定理 33.2](./ch33-quadratic-twists-and-auxiliary-polynomials.md#thm-33-2)<!--/ref-->から<!--ref:stepanov#thm-34-2|定理 {n}.2-->[定理 34.2](#thm-34-2)<!--/ref-->までのステパノフ法の骨組みは、次の3段階に整理できる。

1. **高い重複度を持つ補助構成**
   線形代数の次元比較$U > E$により、対象点の集合のすべてで$m \approx \sqrt{q}$重の消失条件を満たす補助多項式の組$(A, B_0) \ne (0, 0)$を作る。
2. **非恒等零性の保証**
   その補助多項式$P(X)$が恒等零に潰れないことを、標数$p$の$q$乗加法性と無平方条件の単根展開による$\bmod\, q$次数分離で保証する。
3. **上下界の結合と拡大体での増幅**
   $m N_\sigma \le \deg P$から平方根評価を導き、すべての拡大体$\mathbb{F}_{q^n}$上の無条件評価を$R(u) = u P_C'(u)/P_C(u)$の極（合同ゼータ関数の分子$P_C(u)$の零点）と比較して逆根の上界を得て、さらに関数等式から下界も得ることで定数因子を$2g$へ削ぎ落とす。

では、本書の最終目標である本家のリーマン予想（整数$\mathbb{Z}$上の$\zeta(s)$）にも、本章の多項式$A(X, X^q) + f(X)^e B_0(X, X^q)$の議論をそのまま持ち込むことはできるだろうか。結論から言えば、**有限体上の多項式環$\mathbb{F}_q[X]$や$\bmod\, p$の式を、そのまま大域的な整数環$\mathbb{Z}$上のリーマンゼータ関数へ移植することはできない**。主な障壁は次の4点にある。

<a id="table-34-1"></a>

| 比較項目 | 有限体上の多項式環（$\mathbb{F}_q[X]$） | 整数の世界（$\mathbb{Z}$・$\mathbb{Q}$） | 整数上での構造的障壁 |
| :--- | :--- | :--- | :--- |
| 基礎の対称性 | $q$乗写像$x \mapsto x^q$（$(u + v)^q = u^q + v^q$かつ基礎体上で$x^q = x$） | 不分岐素点のフロベニウスはあるが、$q > 1$で整数環の$q$乗写像は加法的でない | 整数環での$q$乗の加法性と有限体の点の一律な関係式$x^q = x$が失われる |
| 高い重複度の作り方 | ハッセ微分$D^{(k)}P(x) = 0$と$(X - x)^m \mid P$ | 標数$0$の多項式にも微分はあるが素数の集まりを1つの多項式次数で束ねられない | 多項式次数ではなく素イデアル冪による可除性等の別機構が必要 |
| 非零性と下界の保証 | 単根$\alpha$での$(\alpha + T)^q = \alpha^q + T^q$と$\bmod\, q$次数分離で$P \ne 0$を保証 | 標数$0$の環では$q$乗の分離恒等式が成立しない | 非零性（線形独立性）の根拠と、算術的可除性に基づく大きさの下界が別途必要 |
| ゼータ関数の形 | 多項式分子$P_C(u)$（有限次数$2g$）と拡大体族$\mathbb{F}_{q^n}$（$n \mid m$で入れ子） | 超越的整関数$\xi(s)$（無限個の非自明零点） | 種数固定のまま基礎体を拡大して$R(u)$の極（$P_C$の零点）と関数等式で挟む仕組みがない |

標数$0$の多項式にも微分は存在し、代数体でも不分岐素点ごとにフロベニウスは存在する。それにもかかわらず整数環$\mathbb{Z}$上で同じ手法が動かないのは、まず$q > 1$のとき$\mathbb{Z}$では$(1 + 1)^q = 2^q \ne 2 = 1^q + 1^q$となるように**整数環の$q$乗写像が加法的でなく、有限体の全点が満たす$x^q = x$という一律の関係も失われる**ためである。

また多項式環$\mathbb{F}_q[X]$では単根展開の非重複性が$P \ne 0$（非零性）を導き、次数上界との比較が点数評価へ直結したのに対し、整数上の構成では対象が零でないことと、素数冪の整除性など算術的可除性から導かれる大きさの下界とを混同せずに別立てで証明する必要がある。

さらに$\mathbb{F}_{q^n}$は$n \mid m$のときに限り$\mathbb{F}_{q^n} \subseteq \mathbb{F}_{q^m}$と入れ子になる拡大体族であり、固定した種数$g$の曲線に対して全$n \in \mathbb{N}$の評価を$R(u) = u P_C'(u)/P_C(u)$の極（分子$P_C(u)$の零点）と比較して上界を得て、さらに関数等式で下界も導く<!--ref:stepanov#thm-34-2|定理 {n}.2-->[定理 34.2](#thm-34-2)<!--/ref--> (2)の増幅機構は、$\mathbb{Q}$上の$\zeta(s)$にはそのままの対応物がない。

それでも、「高い可除性を備えた有限次元の補助構成を作り、解析的な上界と算術的な非零・下界を組み合わせて平方根スケールの評価を引き出す」という設計思想自体は形を変えて後続の章へ引き継がれる（なお閉点とフロベニウスの対応については<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch-->で案内する）。

::: tip ここを覚えておこう（後の章への伏線）：次章の片側帰着と第V部への展望
本章で完結したステパノフ法は、続く第IV部後半および第V部への道標です。

1. **次章での帰着**
   まず<!--ch:smoothed-reduction-->[第36章](./ch36-landau-theorem-and-smoothed-reduction.md)<!--/ch-->では、平滑化素数冪和の残差$G(x)$について、十分大きいすべての$x$で上界が成り立つ場合にランダウの定理を使います。長い区間が飛び飛びに現れる場合には、高階微分による積分の集中を用います。後者の論法により、「各$\frac{1}{2} < \theta < 1$に対して定数$C_\theta > 0$が存在し、任意に大きな$Y$について区間$[Y, Y^{3/2}]$内のすべての$x$で平滑化素数冪和の残差$G(x) \le C_\theta x^\theta$が成り立てば、リーマン予想が従う」ことを証明します（なお短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)では別の量$R_q(x)$を各$d$について十分大きいすべての$x$で評価します）。
2. **第V部の予告（[`[Alp26]`](../references/bibliography.md#bib-alp26)・[`[Ser26]`](../references/bibliography.md#bib-ser26)）**
   <!--ch:number-fields..main-inequality-->[第42章](../outline.md#ch-number-fields)〜[第52章](../outline.md#ch-main-inequality)<!--/ch-->で扱う2026年の証明では、有限体の補助多項式の代わりに、**(A) 短い整形式が張る格子の指数の上界**、**(B) 平行移動像からの独立列の確保**、および **(C) 算術的な整除性を通じたグラム行列式の下界**の3つを組み合わせて片側上界を導きます。
:::

---

<a id="sec-34-4"></a>
## §34.4 演習問題

本章の内容を具体例と証明によって定着させるため、以下の演習問題を用意した。ヒントと完全な解答は<!--ex:stepanov|演習問題ページ-->[演習問題ページ](../exercises/ex34.md)<!--/ex-->を参照せよ。

1. **問題 34.1（証明・反例｜★★☆）**
   無平方仮定を外した$f(X) = g(X)^2$における指標和の増大と、非零の$(A, B_0)$から恒等零$P(X) = 0$が生じる仕組みを確認する（<!--ex:stepanov#exr-34-1|問題 {n}.1-->[問題 34.1](../exercises/ex34.md#exr-34-1)<!--/ex-->）。
2. **問題 34.2（評価・構造解析｜★★★）**
   固定した$d \ge 3$に対し、基礎体$\mathbb{F}_q$上で次元条件$U > E$と<!--ref:stepanov#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref--> (1)の粗い次数上界$D$をそのまま用いる方法では、$q \to \infty$の一般上界の先頭定数が$2\sqrt{d(d - 1)} > 2g$を下回れないことを示し、拡大体増幅の意味を検証する（<!--ex:stepanov#exr-34-2|問題 {n}.2-->[問題 34.2](../exercises/ex34.md#exr-34-2)<!--/ex-->）。
3. **問題 34.3（計算・応用｜★★☆）**
   $q \equiv 2 \pmod 3$を満たす奇素数冪$q$における曲線$y^2 = x^3 + 1$の有理点個数$N_1, N_2$と合同ゼータ関数の分子$1 + qu^2$を求め、ハッセ＝ヴェイユ境界の等号達成を確認する（<!--ex:stepanov#exr-34-3|問題 {n}.3-->[問題 34.3](../exercises/ex34.md#exr-34-3)<!--/ex-->）。

---

<a id="col-34-01"></a>
::: info 章末余白コラム：ステパノフとボンビエリ——補助多項式による初等的証明の展開
#### 1. 補助多項式法とステパノフの1969年論文

多数の条件を満たす補助多項式を作り、消滅の度合いと次数の上界を比べる手法は、本書では実数の有理数近似を扱うディオファントス近似と共通する発想の比較対象として理解できる。

1969年、**セルゲイ・ステパノフ**（Sergei Stepanov）は、代数幾何の高度なコホモロジー理論を用いることなく、多項式環と微分操作だけを用いて**有限素体$\mathbb{F}_p$**上の超楕円曲線型の方程式$y^2 = f(x)$に対する有理点個数の平方根評価を与えた（[`[Ste1969]`](../references/bibliography.md#bib-ste1969)）。その後、高階微分によるこの発想は**W. シュミット**（Wolfgang Schmidt）によって一般の曲線へ拡張された。

#### 2. ボンビエリの1973年ブルバキ講演と本章の再構成

続いて1973年6月に講演され、1974年に刊行された**エンリコ・ボンビエリ**（Enrico Bombieri）のブルバキ・セミナー講演録（Exposé 430、[`[Bom1973]`](../references/bibliography.md#bib-bom1973), pp. 234–235）は、ステパノフの特殊例とW. シュミットによる一般の場合を紹介したうえで、同じ補助構成の発想を用いながらも微分や高階微分を避け、関数体上のリーマン＝ロッホ空間によって一般の有限体$\mathbb{F}_q$上の滑らかな射影曲線に対するハッセ＝ヴェイユ境界を簡潔に証明した。

このように歴史的には微分を用いる先行手法（ステパノフ、W. シュミット）と、微分を避けるボンビエリの講演での議論が区別される。本章の<!--ref:quadratic-twists-auxiliary#thm-33-2|定理 {n}.2-->[定理 33.2](./ch33-quadratic-twists-and-auxiliary-polynomials.md#thm-33-2)<!--/ref-->および<!--ref:stepanov#thm-34-1|定理 {n}.1-->[定理 34.1](#thm-34-1)<!--/ref-->で扱った2ブロック形$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$と明示パラメータ$b = \lceil m/2\rceil + 2d + 2$、一様定数$(8d + 6)\sqrt{q}$までの定式化は、リーマン＝ロッホの定理を仮定せず学部線形代数と1変数多項式のハッセ微分だけで完結するように組んだ**本書の初等的再構成**である。一方、定数を$2g$へ精密化する<!--ref:stepanov#thm-34-2|定理 {n}.2-->[定理 34.2](#thm-34-2)<!--/ref--> (2)は、<!--ch:congruence-zeta-->[第31章](./ch31-congruence-zeta-and-weil-rh.md)<!--/ch-->で引用した滑らかな射影曲線モデルおよび合同ゼータ関数の有理性・関数等式（<!--ref:congruence-zeta#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-congruence-zeta-and-weil-rh.md#thm-31-1)<!--/ref-->）に依存する。
:::
