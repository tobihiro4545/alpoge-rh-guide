# 第<!--chnum:congruence-zeta-->28<!--/chnum-->章 幾何学に宿るもう一つのリーマン予想——合同ゼータ関数と有理点個数の平方根誤差

<!--ch:pnt-->[第25章](./ch25-pnt-and-classical-wall.md)<!--/ch-->で得た$\zeta(s)$の無零点領域は臨界線$\operatorname{Re}(s) = \frac{1}{2}$には届かなかった。そこで私たちは幾何学的な類似に手がかりを求め、<!--ch:finite-fields-->[第26章](./ch26-polynomial-rings-and-finite-fields.md)<!--/ch-->で有限体$\mathbb{F}_q$と多項式環$\mathbb{F}_q[T]$の舞台を整え、<!--ch:frobenius-function-field-->[第27章](./ch27-frobenius-and-polynomial-zeta.md)<!--/ch-->で標数$p$のフロベニウス写像を導入し、射影直線$\mathbb{P}^1$のゼータ関数が有理式$\frac{1}{(1 - u)(1 - qu)}$へ閉じること（<!--ref:frobenius-function-field#prop-27-2|第{n}章 §{n}.5 命題 {n}.2-->[第27章 §27.5 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->）を確かめた。

しかし射影直線$\mathbb{P}^1$の点個数は$q^n + 1$で誤差がなく、ゼータ関数にも零点が現れない。そこで本章では、平方根スケールの誤差とリーマン予想の幾何学的な類似が現れる具体的な曲線族として、位数$q$（$q$は奇素数冪）の有限体$\mathbb{F}_q$上の二重被覆$C\colon y^2 = f(x)$を選び、その滑らかな射影モデル上の有理点を数える。

各拡大体$\mathbb{F}_{q^n}$上の点個数$N_n := \#C(\mathbb{F}_{q^n})$を束ねて**合同ゼータ関数**$Z(C, u)$を定義すると、$Z(C, u)$は分母$(1 - u)(1 - qu)$の上に次数$2g$の整数係数多項式$P(u)$が乗る有理式となる。さらにその逆根$\alpha_1, \dots, \alpha_{2g}$がすべて半径$\sqrt{q}$の円周上に並ぶという**曲線版リーマン予想**は、点個数の誤差評価$\lvert N_n - (q^n + 1)\rvert \le 2g\,q^{n/2}$と同値になる。本章では平面曲線の滑らかな射影モデル（§28.1）、計数例と合同ゼータ関数（§28.2）、分子多項式の構造（§28.3）、平方根誤差との同値性（§28.4）を順に整理し、実際の証明を担う<!--ch:hasse-derivatives-->[第29章](./ch29-character-sums-and-hasse-derivatives.md)<!--/ch-->・<!--ch:stepanov-->[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->へ橋を架ける。

---

<a id="sec-28-1"></a>
## §28.1 平面曲線の滑らかな射影モデルと無限遠点

::: prereq
### 多項式環の互除法・一意分解・分解体と形式微分 | <!--ref:finite-fields#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref-->・<!--ref:finite-fields#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref-->・<!--ref:finite-fields#lem-26-3|§{n}.5 補題 {n}.3-->[§26.5 補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref-->
$2$次既約判定とベズーの等式、既約分解の一意性と付値$\nu_P$、分解体と形式微分のライプニッツ則・単純根判定・標数$p$の二項べき公式。

### 有限体$\mathbb{F}_q$の存在・一意性と乗法群の巡回性 | <!--ref:finite-fields#lem-26-4|第{n}章 §{n}.6 補題 {n}.4-->[第26章 §26.6 補題 26.4](./ch26-polynomial-rings-and-finite-fields.md#lem-26-4)<!--/ref-->・<!--ref:finite-fields#thm-26-2|§{n}.7 定理 {n}.2-->[§26.7 定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref-->
拡大体$\mathbb{F}_{q^n}$の存在と同型一意性、および乗法群$\mathbb{F}_{q^n}^\times$が位数$q^n - 1$の巡回群であること。

### フロベニウス自己同型とアフィン直線・射影直線のゼータ関数 | <!--ref:frobenius-function-field#def-27-1|第{n}章 §{n}.1 定義 {n}.1-->[第27章 §27.1 定義 27.1](./ch27-frobenius-and-polynomial-zeta.md#def-27-1)<!--/ref-->・<!--ref:frobenius-function-field#prop-27-1|命題 {n}.1-->[命題 27.1](./ch27-frobenius-and-polynomial-zeta.md#prop-27-1)<!--/ref-->・<!--ref:frobenius-function-field#thm-27-2|§{n}.3 定理 {n}.2-->[§27.3 定理 27.2](./ch27-frobenius-and-polynomial-zeta.md#thm-27-2)<!--/ref-->・<!--ref:frobenius-function-field#prop-27-2|§{n}.5 命題 {n}.2-->[§27.5 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->
有限体上の絶対フロベニウス$\varphi_p$の全単射性、アフィン側の$Z_{\mathbb{F}_q[T]}(u) = \frac{1}{1 - qu}$と無限遠因子を補った$Z_{\mathbb{P}^1}(u) = \frac{1}{(1 - u)(1 - qu)}$および関数等式。
:::

これから私たちが主役として扱うのは、位数$q$（$q$は奇素数冪）の有限体$\mathbb{F}_q$上の曲線$y^2 = f(x)$である。まずは曲線の滑らかさ（特異点がないこと）を保証するための代数的条件——$f(X)$が平方因子を持たないこと——を多項式環の微分で確かめよう。

実数や複素数上の多項式と違い、標数$p$の体$\mathbb{F}_q$では$pX^{p-1} = 0$のように定数でない多項式の形式導関数が零になることがある。しかし$\mathbb{F}_q$上の絶対フロベニウス$\varphi_p$が全単射であるおかげで、$f(X)$と形式導関数$f'(X)$の最大公約多項式で平方因子の有無を判定できる。

<a id="lem-28-1"></a>
> **補題 28.1（無平方多項式の特徴づけとアフィン曲線の非特異性）**
> $q = p^r$を奇素数冪（$p \ge 3$）とし、$f(X) = \sum_{j=0}^d a_j X^j \in \mathbb{F}_q[X]$を次数$d \ge 1$（$a_d \ne 0$）の多項式、$f'(X) := \sum_{j=1}^d j a_j X^{j-1} \in \mathbb{F}_q[X]$をその形式導関数とする。
>
> 1. **無平方性の微分判定**
>    $f(X)$が$\mathbb{F}_q[X]$内で平方因子を持たない（次数$1$以上のどの$h \in \mathbb{F}_q[X]$に対しても$h^2 \nmid f$である）ための必要十分条件は、$\gcd(f, f') = 1$が成り立つことである。
> 2. **任意の拡大体における重根の不在と非特異性**
>    $f(X)$が$\mathbb{F}_q[X]$で無平方ならば、ある$A, B \in \mathbb{F}_q[X]$が存在して$A(X)f(X) + B(X)f'(X) = 1$を満たす。したがって任意の拡大体$K \supseteq \mathbb{F}_q$（とくに$K = \mathbb{F}_{q^n}$や代数閉包）と任意の$x_0 \in K$に対して$f(x_0)$と$f'(x_0)$が同時に$0$になることはなく、アフィン曲線$F(x, y) := y^2 - f(x) = 0$上のすべての点$(x_0, y_0) \in \mathbb{F}_{q^n}^2$において偏導関数ベクトルの値$\bigl(-f'(x_0),\, 2y_0\bigr)$は$(0, 0)$でない。

**証明.** **(1)** <!--ref:finite-fields#thm-26-1|第{n}章 §{n}.4 定理 {n}.1-->[第26章 §26.4 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (2)の一意分解により、$f(X)$が平方因子を持つならあるモニック既約多項式$P(X) \in \mathbb{F}_q[X]$（$\deg P \ge 1$）と多項式$g(X) \in \mathbb{F}_q[X]$を用いて$f(X) = P(X)^2 g(X)$と書ける。ライプニッツ則（<!--ref:finite-fields#lem-26-3|第{n}章 §{n}.5 補題 {n}.3-->[第26章 §26.5 補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref--> (2)）より

$$
f'(X) = 2P(X)P'(X)g(X) + P(X)^2 g'(X)
$$

となるため$P(X) \mid f'(X)$かつ$P(X) \mid f(X)$が成り立ち、$\gcd(f, f')$は定数ではない。

逆に$\gcd(f, f') \ne 1$とし、$f$と$f'$の共通のモニック既約因子$P(X) \in \mathbb{F}_q[X]$（$\deg P \ge 1$）をとる。$f(X) = P(X)g(X)$とおけば$f'(X) = P'(X)g(X) + P(X)g'(X)$が$P(X)$で割り切れるため、$P(X) \mid P'(X)g(X)$を得る。

ここで$\deg P' < \deg P$なので、もし$P'(X) \ne 0$なら既約性より$P(X) \nmid P'(X)$であり、<!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (1)の素元性から$P(X) \mid g(X)$、すなわち$P(X)^2 \mid f(X)$となる。一方、もし$P'(X) = 0$が起きたなら、$P(X) = \sum_{k=0}^m b_k X^k$（$b_m \ne 0$）の各非零項の指数$k$は標数$p$の倍数でなければならない。するとすべての非零項の指数が$k = p\ell$の形に書け、さらに<!--ref:frobenius-function-field#def-27-1|第{n}章 §{n}.1 定義 {n}.1-->[第27章 §27.1 定義 27.1](./ch27-frobenius-and-polynomial-zeta.md#def-27-1)<!--/ref-->・<!--ref:frobenius-function-field#prop-27-1|命題 {n}.1-->[命題 27.1](./ch27-frobenius-and-polynomial-zeta.md#prop-27-1)<!--/ref--> (2)より絶対フロベニウス$\varphi_p\colon \mathbb{F}_q \to \mathbb{F}_q$（$c \mapsto c^p$）は全単射ゆえ各係数に対し$c_\ell^p = b_{p\ell}$を満たす$c_\ell \in \mathbb{F}_q$がとれる。二項展開の標数$p$における加法性（<!--ref:finite-fields#lem-26-3|第{n}章 補題 {n}.3-->[第26章 補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref--> (3)）から

$$
P(X) = \sum_{\ell} c_\ell^p X^{p\ell} = \left(\sum_{\ell} c_\ell X^\ell\right)^p
$$

となり、$p \ge 3$ゆえ$P(X)$が既約であることに反する<!--mn:mn-28-1-->。したがっていずれの場合も$P(X)^2 \mid f(X)$が導かれる。

::: margin mn-28-1 | 標数$p$の有限体の性質 | $P(X)$が既約であることに反する
有限体$\mathbb{F}_q$は「完全体」と呼ばれ、フロベニウス写像$c \mapsto c^p$が全単射になるため、標数$p$でも既約多項式の形式導関数が恒等的に$0$になることはありません。これにより$\mathbb{F}_q[X]$で無平方な多項式$f$は、どの拡大体へ持ち上げても重根を持たなくなります。
:::

**(2)** $\gcd(f, f') = 1$より、<!--ref:finite-fields#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref--> (3)（多項式環のベズーの等式）から$A(X)f(X) + B(X)f'(X) = 1$を満たす$A, B \in \mathbb{F}_q[X]$が存在する。任意の拡大体$K \supseteq \mathbb{F}_q$の元$x_0 \in K$を代入すれば$A(x_0)f(x_0) + B(x_0)f'(x_0) = 1 \ne 0$となるため、$f(x_0) = f'(x_0) = 0$は起こり得ない。

さらに点$(x_0, y_0) \in \mathbb{F}_{q^n}^2$が$y_0^2 = f(x_0)$を満たすとき、もし偏導関数値が$(-f'(x_0), 2y_0) = (0, 0)$であったとすると、$q$が奇素数冪であるため$2 \ne 0$から$y_0 = 0$、よって$f(x_0) = y_0^2 = 0$かつ$f'(x_0) = 0$となって矛盾する。$\blacksquare$

補題 28.1 により、平面上の**アフィン部分**$C^{\mathrm{aff}}(\mathbb{F}_{q^n}) := \{(x, y) \in \mathbb{F}_{q^n}^2 : y^2 = f(x)\}$はどの点でも滑らかである。では、このアフィン点数$N_n^{\mathrm{aff}} := \#C^{\mathrm{aff}}(\mathbb{F}_{q^n})$だけを数えてゼータ関数$Z^{\mathrm{aff}}(C, u) := \exp\bigl(\sum_{n=1}^\infty \frac{N_n^{\mathrm{aff}}}{n}u^n\bigr)$を作ってよいだろうか。

アフィン点個数から作った$Z^{\mathrm{aff}}(C, u)$も、実は$u$の有理関数になる。すでに<!--ref:frobenius-function-field#thm-27-2|第{n}章 §{n}.3 定理 {n}.2-->[第27章 §27.3 定理 27.2](./ch27-frobenius-and-polynomial-zeta.md#thm-27-2)<!--/ref-->と<!--ref:frobenius-function-field#prop-27-2|§{n}.5 命題 {n}.2-->[§27.5 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->で見た通り、アフィン直線$\mathbb{A}^1$のゼータ関数も$Z_{\mathbb{F}_q[T]}(u) = \frac{1}{1 - qu}$という有理関数であったが、無限遠点$\infty$の局所因子$(1 - u)^{-1}$を欠くために関数等式が成立しなかった。

曲線$y^2 = f(x)$でも同様に、後に命題 28.1 で決定する無限遠点の個数$N_n^\infty$を除いた$Z^{\mathrm{aff}}(C, u)$は、滑らかな射影曲線のゼータ関数$Z(C, u)$に無限遠点のオイラー因子の逆数を掛けた次の式に等しくなる：

$$
Z^{\mathrm{aff}}(C, u)
= \begin{cases}
(1 - u)\,Z(C, u) & (d\text{ が奇数}), \\
(1 - u)^2\,Z(C, u) & \bigl(d\text{ が偶数},\ a_d \in (\mathbb{F}_q^\times)^2\bigr), \\
(1 - u^2)\,Z(C, u) & \bigl(d\text{ が偶数},\ a_d \notin (\mathbb{F}_q^\times)^2\bigr).
\end{cases}
$$

そのため$Z^{\mathrm{aff}}(C, u)$は有理関数ではあっても、滑らかな射影曲線における標準分母$(1 - u)(1 - qu)$・分子次数$2g$・対称な関数等式が崩れてしまう（種数$g = 0$の具体例での崩れ方は<!--ex:congruence-zeta#exr-28-1|問題 {n}.1-->[問題 28.1](../exercises/ex28.md#exr-28-1)<!--/ex-->で確かめる）。

無限遠点を補う際、**$d \ge 3$における素朴な射影閉包の落とし穴**にも注意しよう。次数$d \ge 3$の場合に射影平面$\mathbb{P}^2$の斉次座標$[X : Y : Z]$へ$x = X/Z,\ y = Y/Z$を代入して$Z^d$を掛けると、斉次方程式

$$
Y^2 Z^{d - 2} = a_d X^d + a_{d - 1} X^{d - 1} Z + \dots + a_0 Z^d
$$

が得られる。$d = 3$（楕円曲線）なら無限遠直線$Z = 0$との交点は$[0 : 1 : 0]$の$1$点だけで、チャート$Y = 1$（$\tilde{z} = a_3 \tilde{x}^3 + \dots$）の原点も非特異だからうまくいく。

ところが$d \ge 4$になると、$Z = 0$との交点は$a_d X^d = 0$よりやはり$[0 : 1 : 0]$の$1$点しか現れない一方、チャート$Y = 1$の方程式$\tilde{z}^{d-2} - a_d \tilde{x}^d - \dots = 0$は$d - 2 \ge 2$かつ$d \ge 4$ゆえ原点$(\tilde{x}, \tilde{z}) = (0, 0)$で両偏導関数が同時に$0$になる特異点を持つ。たとえば$d = 4$の曲線$y^2 = x^4 + 1$では、$x \ne 0$上の代数的な変数変換$w = 1/x,\ z = y/x^2$を施すと$z^2 = 1 + w^4$となり、$w = 0$に対して$z^2 = 1$から$2$個の非特異点$(w, z) = (0, +1)$および$(0, -1)$が現れるにもかかわらず、素朴な$\mathbb{P}^2$閉包はそれらを単一の特異点$[0 : 1 : 0]$へ潰してしまう<!--mn:mn-28-2-->。

::: margin mn-28-2 | 重み付き座標変換の意味 | 単一の特異点$[0 : 1 : 0]$へ潰してしまう
$\mathbb{P}^2$の標準斉次化は$x$と$y$を同じ次数$1$の座標で扱いますが、$y^2 = f(x)$（$d = \deg f$）では$y^2$と$x^d$が釣り合うため、$y$に重み$m = \lceil d/2\rceil$を与えた変換$w = x^{-1},\ z = y x^{-m}$が自然な無限遠チャートを与えます。
:::

この特異点を避けるため、私たちは$\mathbb{P}^2$の素朴な閉包を使わず、$x \ne 0$の上で貼り合わせた**$2$枚の非特異チャートからなる滑らかな射影モデル**を直接定義する。なお、$y^2 = f(x)$（$f$は無平方非定数多項式）の形の曲線は一般の種数$g \in \mathbb{Z}_{\ge 0}$を含む総称として**二重被覆**（double cover）と呼ばれ、通常、**超楕円曲線**（hyperelliptic curve）という語は種数$g \ge 2$（$d \ge 5$）の場合を指し、$g = 0, 1$と区別する。とくに$d = 3$のときは唯一の無限遠の有理点を原点に選ぶと楕円曲線になる。

<a id="def-28-1"></a>
> **定義 28.1（二重被覆の滑らかな射影モデル・種数・有理点個数）**
> $q$を奇素数冪、$f(X) = \sum_{j=0}^d a_j X^j \in \mathbb{F}_q[X]$（$d = \deg f \ge 1,\ a_d \ne 0$）を無平方多項式とする。非負整数$g$および正の整数$m$を
>
> $$
> \begin{aligned}
> g &:= \left\lfloor \frac{d - 1}{2}\right\rfloor \in \mathbb{Z}_{\ge 0}, \\
> m &:= g + 1 = \left\lceil \frac{d}{2}\right\rceil \in \mathbb{N}
> \end{aligned}
> $$
>
> と定め（したがって$d$が奇数なら$2m = d + 1$、$d$が偶数なら$2m = d$である）、$2$枚のチャートを貼り合わせて曲線$C$を構成する。
>
> 1. **アフィンチャート$U_0$と無限遠チャート$U_\infty$**
>    任意の拡大体$\mathbb{F}_{q^n}$（$n \in \mathbb{N}$）に対して、アフィン有理点集合を
>
>    $$
>    C^{\mathrm{aff}}(\mathbb{F}_{q^n}) := \bigl\{(x, y) \in \mathbb{F}_{q^n}^2 : y^2 = f(x)\bigr\}
>    $$
>
>    と定める。一方、変換$w = x^{-1},\ z = y x^{-m}$（逆変換は$x = w^{-1},\ y = z w^{-m}$）に対応して反転多項式を
>
>    $$
>    \begin{aligned}
>    \widetilde{f}(W)
>    &:= W^{2m} f(W^{-1}) \\
>    &= \sum_{j=0}^d a_j W^{2m - j} \in \mathbb{F}_q[W]
>    \end{aligned}
>    $$
>
>    とおき、無限遠チャート上の集合$U_\infty(\mathbb{F}_{q^n}) := \{(w, z) \in \mathbb{F}_{q^n}^2 : z^2 = \widetilde{f}(w)\}$を考える。$x \ne 0$の点と$w \ne 0$の点は全単射$(x, y) \leftrightarrow (x^{-1}, y x^{-m})$で同一視されるため、$w = 0$に対応する**無限遠点の集合**は
>
>    $$
>    C^\infty(\mathbb{F}_{q^n}) := \bigl\{(0, z) \in \mathbb{F}_{q^n}^2 : z^2 = \widetilde{f}(0)\bigr\}
>    $$
>
>    となる。
> 2. **滑らかな射影モデル上の有理点個数**
>    曲線$C$の$\mathbb{F}_{q^n}$-有理点集合を非交和$C(\mathbb{F}_{q^n}) := C^{\mathrm{aff}}(\mathbb{F}_{q^n}) \sqcup C^\infty(\mathbb{F}_{q^n})$と定め、それぞれの個数を
>
>    $$
>    \begin{aligned}
>    N_n^{\mathrm{aff}} &:= \#C^{\mathrm{aff}}(\mathbb{F}_{q^n}), \\
>    N_n^\infty &:= \#C^\infty(\mathbb{F}_{q^n}), \\
>    N_n &:= \#C(\mathbb{F}_{q^n}) = N_n^{\mathrm{aff}} + N_n^\infty
>    \end{aligned}
>    $$
>
>    と記す。

ここで$2$枚のチャート$U_0\colon y^2 = f(x)$と$U_\infty\colon z^2 = \widetilde{f}(w)$の貼り合わせが、$U_0$を稠密な開部分として含む**滑らかな射影モデル**$C/\mathbb{F}_q$を与え、定義 28.1 の$g = \bigl\lfloor\frac{d - 1}{2}\bigr\rfloor$がその**種数**（genus）に一致することは、代数幾何学の外部の事実として用いる（[`[Poo06]`](../references/bibliography.md#bib-poo06) §2.8.1；一般の非特異射影曲線やスキーム論での定式化との対応は<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.3で整理する）。

さらに後の<!--ref:congruence-zeta#sec-28-3|§{n}.3-->[§28.3](#sec-28-3)<!--/ref-->で参照する外部定理[`[Han96]`](../references/bibliography.md#bib-han96) Theorem 2.4 は「滑らかな射影**幾何学的既約**曲線」を前提とするため、定義 28.1 の曲線$C$が幾何学的既約（$\mathbb{F}_q$の代数閉包$\overline{\mathbb{F}}_q$上でも既約）であることをここで確かめておこう。

$\mathbb{F}_q$の代数閉包$\overline{\mathbb{F}}_q$（すべての非定数多項式が$1$次式の積に分解する拡大体）をとる。$d = \deg f \ge 1$ゆえ$f(X)$は$\overline{\mathbb{F}}_q$内に根$\gamma_1 \in \overline{\mathbb{F}}_q$を持ち、<!--ref:congruence-zeta#lem-28-1|補題 {n}.1-->[補題 28.1](#lem-28-1)<!--/ref--> (2)のベズー関係式$A(\gamma_1)f(\gamma_1) + B(\gamma_1)f'(\gamma_1) = 1$より$f'(\gamma_1) \ne 0$である。したがって<!--ref:finite-fields#lem-26-3|第{n}章 §{n}.5 補題 {n}.3-->[第26章 §26.5 補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref--> (2)により$\gamma_1$は$f(X)$の単純根（$\overline{\mathbb{F}}_q[X]$の一意分解における因子$X - \gamma_1$の指数が$\nu_{X - \gamma_1}(f) = 1$）である。

もし有理関数体$\overline{\mathbb{F}}_q(X)$内で$f(X) = \bigl(u(X)/v(X)\bigr)^2$（$u, v \in \overline{\mathbb{F}}_q[X],\ v \ne 0$）と書けたとすると、多項式環$\overline{\mathbb{F}}_q[X]$で$v(X)^2 f(X) = u(X)^2$が成り立つ。<!--ref:finite-fields#thm-26-1|第{n}章 §{n}.4 定理 {n}.1-->[第26章 §26.4 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (2)の付値$\nu_{X - \gamma_1}$を比較すると、左辺は$2\nu_{X - \gamma_1}(v) + 1$（奇数）、右辺は$2\nu_{X - \gamma_1}(u)$（偶数）となって矛盾する。ゆえに$f(X)$は$\overline{\mathbb{F}}_q(X)$内で平方元ではなく、$Y$の$2$次多項式$Y^2 - f(X) \in \overline{\mathbb{F}}_q(X)[Y]$は$\overline{\mathbb{F}}_q(X)$に根を持たないため、<!--ref:finite-fields#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref--> (2)により$\overline{\mathbb{F}}_q(X)[Y]$で既約である。

さらに$Y^2 - f(X)$は$Y$についてモニックであるから、$2$変数多項式環$\overline{\mathbb{F}}_q[X, Y] = (\overline{\mathbb{F}}_q[X])[Y]$で$Y^2 - f(X) = G(X, Y)H(X, Y)$と分解したとする。$\overline{\mathbb{F}}_q(X)[Y]$での既約性より一方（たとえば$G$）は$Y$の次数が$0$、すなわち$G(X, Y) = g_0(X) \in \overline{\mathbb{F}}_q[X]$でなければならず、$Y^2$の係数を比べると$1 = g_0(X) h_2(X)$となるため$g_0 \in (\overline{\mathbb{F}}_q[X])^\times = \overline{\mathbb{F}}_q^\times$（非零定数）に確定する。よって$Y^2 - f(X)$は$\overline{\mathbb{F}}_q[X, Y]$でも既約であり、この既約なアフィン部分$U_0$を稠密な開部分として含む滑らかな射影モデル$C$は幾何学的既約である。

以下では定義 28.1 のチャート貼り合わせが$w = 0$の近傍でも非特異であり、かつ無限遠点数$N_n^\infty$が$d$の偶奇・最高次係数$a_d$・拡大次数$n$だけで決まることを確かめよう。

<a id="prop-28-1"></a>
> **命題 28.1（無限遠チャートの非特異性と無限遠有理点個数$N_n^\infty$の決定）**
> <!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->の曲線$C$に対して、次が成り立つ。
>
> 1. **無限遠チャートの無平方性と非特異性**
>    $w \ne 0$の上で$z^2 = \widetilde{f}(w)$は$y^2 = f(x)$と同値であり、かつ$U_\infty$を定める方程式$\widetilde{F}(w, z) := z^2 - \widetilde{f}(w) = 0$は任意の$n \in \mathbb{N}$とすべての点$(0, z_0) \in C^\infty(\mathbb{F}_{q^n})$において非特異（偏導関数ベクトル$\bigl(-\widetilde{f}'(0),\, 2z_0\bigr) \ne (0, 0)$）である。さらに$\widetilde{f}(W)$自身も$\mathbb{F}_q[W]$で無平方である。
> 2. **無限遠有理点個数$N_n^\infty$の分類**
>    すべての$n \in \mathbb{N}$に対して、$N_n^\infty \in \{0, 1, 2\}$は次の通りに定まる：
>    - **$d$が奇数のとき**（$2m = d + 1$）：$N_n^\infty = 1$（点$(0, 0)$ただ$1$個）。
>    - **$d$が偶数かつ$a_d \in (\mathbb{F}_q^\times)^2$のとき**（$2m = d$、$a_d$が$\mathbb{F}_q^\times$の平方元）：$N_n^\infty = 2$。
>    - **$d$が偶数かつ$a_d \notin (\mathbb{F}_q^\times)^2$のとき**（$2m = d$、$a_d$が$\mathbb{F}_q^\times$の非平方元）：
>      $N_n^\infty = 1 + (-1)^n$、すなわち$n$が奇数なら$N_n^\infty = 0$、$n$が偶数なら$N_n^\infty = 2$。

**証明.** **(1)** $w \ne 0$のとき$x = w^{-1},\ y = z w^{-m}$を$y^2 = f(x)$に代入すると$z^2 w^{-2m} = f(w^{-1})$すなわち$z^2 = w^{2m} f(w^{-1}) = \widetilde{f}(w)$となり、逆に$z^2 = \widetilde{f}(w)$に$w = x^{-1},\ z = y x^{-m}$を戻せば$y^2 = f(x)$が復元される。

また$\widetilde{f}(W)$の次数は高々$2m$である。もし$\widetilde{f}(W)$が平方因子を持つならば、多項式$h, r \in \mathbb{F}_q[W]$（$\deg h \ge 1$）を用いて$\widetilde{f}(W) = h(W)^2 r(W)$と書ける。まず$2\deg h + \deg r = \deg \widetilde{f} \le 2m$より$\deg r \le 2m - 2\deg h$が成り立つ。次に、もし$W \mid h(W)$なら$W^2 \mid \widetilde{f}(W)$となるが、$d$が偶数なら$\widetilde{f}(0) = a_d \ne 0$、$d$が奇数なら$\widetilde{f}(W) = a_d W + a_{d-1}W^2 + \dots$より$\widetilde{f}'(0) = a_d \ne 0$であるため不可能である。したがって$h(0) \ne 0$でなければならない。そこで

$$
\begin{aligned}
\widetilde{h}(X) &:= X^{\deg h} h(X^{-1}), \\
\widetilde{r}(X) &:= X^{2m - 2\deg h} r(X^{-1})
\end{aligned}
$$

とおくと、$\deg r \le 2m - 2\deg h$より$\widetilde{r}(X)$に負べきは現れず$\widetilde{h}, \widetilde{r} \in \mathbb{F}_q[X]$となり、さらに$h(0) \ne 0$ゆえ$\deg\widetilde{h} = \deg h \ge 1$である。ところが反転公式$X^{2m}\widetilde{f}(X^{-1}) = f(X)$より$\mathbb{F}_q[X]$内で$f(X) = \widetilde{h}(X)^2 \widetilde{r}(X)$が成り立ち、$f$の無平方性に矛盾する。ゆえに$\widetilde{f}(W)$も無平方であり、<!--ref:congruence-zeta#lem-28-1|補題 {n}.1-->[補題 28.1](#lem-28-1)<!--/ref--> (2)より$U_\infty$も全点で非特異である。

**(2)** $d$が奇数のとき、$2m - d = 1$より$\widetilde{f}(0) = 0$であるから、$z^2 = \widetilde{f}(0) = 0$の解は$z = 0$のみとなり、$N_n^\infty = 1$がすべての$n \ge 1$で成り立つ。

$d$が偶数のとき、$2m - d = 0$より$\widetilde{f}(0) = a_d \in \mathbb{F}_q^\times$であり、方程式$z^2 = a_d$の$\mathbb{F}_{q^n}$上の解の個数は$a_d$が$\mathbb{F}_{q^n}^\times$の平方元であれば$2$個（$\pm z_0$、$q$奇数ゆえ$z_0 \ne -z_0$）、非平方元であれば$0$個となる。<!--ref:finite-fields#lem-26-4|第{n}章 §{n}.6 補題 {n}.4-->[第26章 §26.6 補題 26.4](./ch26-polynomial-rings-and-finite-fields.md#lem-26-4)<!--/ref-->より乗法群$\mathbb{F}_{q^n}^\times$は位数$q^n - 1$（偶数）の巡回群であるため、生成元$\gamma$をとれば$a_d = \gamma^k$が平方元であることは$k$が偶数であることと同値であり、それは$\bigl(\gamma^k\bigr)^{(q^n - 1)/2} = 1$と同値である（非平方元なら$\gamma^{k(q^n - 1)/2} = -1$）。

このべき乗を$\mathbb{F}_q^\times$での値$a_d^{(q - 1)/2} \in \{\pm 1\}$と結びつけるため、指数を等比級数で分解する：

$$
\frac{q^n - 1}{2} = \frac{q - 1}{2}\bigl(1 + q + q^2 + \dots + q^{n - 1}\bigr).
$$

よって

$$
a_d^{(q^n - 1)/2} = \Bigl(a_d^{(q - 1)/2}\Bigr)^{1 + q + \dots + q^{n - 1}}
$$

が成り立つ。$q$は奇数なので各$q^j \equiv 1 \pmod 2$であり、指数の和は$1 + q + \dots + q^{n - 1} \equiv n \pmod 2$を満たす。したがって$a_d \in (\mathbb{F}_q^\times)^2$なら$a_d^{(q - 1)/2} = 1$ゆえ全$n \ge 1$で$a_d^{(q^n - 1)/2} = 1^n = 1$（すなわち$N_n^\infty = 2$）、一方$a_d \notin (\mathbb{F}_q^\times)^2$なら$a_d^{(q - 1)/2} = -1$ゆえ$a_d^{(q^n - 1)/2} = (-1)^n$（すなわち$N_n^\infty = 1 + (-1)^n$）となる。$\blacksquare$

後の検算で参照できるよう、命題 28.1 の結論を表に整理しておく。

<a id="table-28-1"></a>

**表 <!--chnum:congruence-zeta-->28<!--/chnum-->.1　無限遠有理点個数$N_n^\infty$の分類**

| $\deg f = d$ の偶奇 | 最高次係数$a_d$ | $2m$（反転次数） | $\widetilde{f}(0)$ | $N_n^\infty$（$n \in \mathbb{N}$） |
| :--- | :--- | :--- | :--- | :--- |
| 奇数（$d = 2g + 1$） | 任意（$a_d \ne 0$） | $d + 1 = 2g + 2$ | $0$ | 常に$1$ |
| 偶数（$d = 2g + 2$） | $a_d \in (\mathbb{F}_q^\times)^2$ | $d = 2g + 2$ | $a_d$ | 常に$2$ |
| 偶数（$d = 2g + 2$） | $a_d \notin (\mathbb{F}_q^\times)^2$ | $d = 2g + 2$ | $a_d$ | $n$が奇数で$0$、$n$が偶数で$2$ |

---

<a id="sec-28-2"></a>
## §28.2 有理点の数え上げと合同ゼータ関数

::: prereq
### メビウスの反転公式 | <!--ref:arithmetic-abel#thm-1-2|第{n}章 §{n}.2 定理 {n}.2-->[第1章 §1.2 定理 1.2](./ch01-arithmetic-and-abel-summation.md#thm-1-2)<!--/ref-->
$g(n) = \sum_{d \mid n} f(d) \iff f(n) = \sum_{d \mid n} \mu(d) g(n/d)$の反転公式。

### 素数オイラー積と複素べき級数・指数関数 | <!--ref:zeta-euler#thm-3-3|第{n}章 §{n}.3 定理 {n}.3-->[第3章 §3.3 定理 3.3](./ch03-zeta-and-euler-product.md#thm-3-3)<!--/ref-->・<!--ref:complex-powers#thm-5-2|第{n}章 §{n}.3 定理 {n}.2-->[第5章 §5.3 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->・<!--ref:complex-powers#thm-5-3|定理 {n}.3-->[定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->・<!--ref:complex-powers#def-5-3|定義 {n}.3-->[定義 5.3](./ch05-holomorphic-and-complex-powers.md#def-5-3)<!--/ref-->
オイラー積の構造、コーシー＝アダマールの収束半径公式、収束開円板上での正則性と項別微分・係数一意性、および整関数$\exp(z)$の性質。

### 既約多項式による拡大体と乗法群の巡回性 | <!--ref:finite-fields#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref-->・<!--ref:finite-fields#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref-->・<!--ref:finite-fields#lem-26-4|§{n}.6 補題 {n}.4-->[§26.6 補題 26.4](./ch26-polynomial-rings-and-finite-fields.md#lem-26-4)<!--/ref-->
$2$次既約多項式による拡大体構成と、有限体$\mathbb{F}_{q^n}^\times$の巡回性。

### フロベニウス写像・部分体の一意性と射影直線のゼータ関数 | <!--ref:frobenius-function-field#def-27-1|第{n}章 §{n}.1 定義 {n}.1-->[第27章 §27.1 定義 27.1](./ch27-frobenius-and-polynomial-zeta.md#def-27-1)<!--/ref-->・<!--ref:frobenius-function-field#prop-27-1|命題 {n}.1-->[命題 27.1](./ch27-frobenius-and-polynomial-zeta.md#prop-27-1)<!--/ref-->・<!--ref:frobenius-function-field#thm-27-1|§{n}.2 定理 {n}.1-->[§27.2 定理 27.1](./ch27-frobenius-and-polynomial-zeta.md#thm-27-1)<!--/ref-->・<!--ref:frobenius-function-field#prop-27-2|§{n}.5 命題 {n}.2-->[§27.5 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->
$\mathrm{Frob}_q(x) = x^q$の全単射性、固定体による部分体$\mathbb{F}_{q^d} \subset \mathbb{F}_{q^n}$の一意性、および$\mathbb{P}^1$のゼータ関数表示。

### 二重被覆の滑らかな射影モデルと無限遠点個数 | <!--ref:congruence-zeta#lem-28-1|§{n}.1 補題 {n}.1-->[§28.1 補題 28.1](#lem-28-1)<!--/ref-->・<!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->・<!--ref:congruence-zeta#prop-28-1|命題 {n}.1-->[命題 28.1](#prop-28-1)<!--/ref-->
アフィン・無限遠チャートの無平方性と非特異性、および無限遠点数$N_n^\infty$の分類。
:::

前節で定義した滑らかな射影モデルの上で、小さな具体例の有理点個数$N_n$を実際に手で数えてみよう。

### 具体例1（種数$g = 0$）：射影直線$\mathbb{P}^1$と$1$次モデル$y^2 = a_1 x + a_0$

<!--ref:frobenius-function-field#prop-27-2|第{n}章 §{n}.5 命題 {n}.2-->[第27章 §27.5 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->で扱った射影直線$\mathbb{P}^1$では、$\mathbb{P}^1(\mathbb{F}_{q^n}) = \mathbb{F}_{q^n} \sqcup \{\infty\}$より$N_n = q^n + 1$である。<!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->で$d = 1$（$g = 0$）の放物線モデル$y^2 = a_1 x + a_0$（$a_1 \ne 0$）をとると、各$y \in \mathbb{F}_{q^n}$に対して$x = a_1^{-1}(y^2 - a_0)$がただ$1$通り定まるため$N_n^{\mathrm{aff}} = q^n$となる。さらに<!--ref:congruence-zeta#prop-28-1|命題 {n}.1-->[命題 28.1](#prop-28-1)<!--/ref-->より$N_n^\infty = 1$であるから、やはり$N_n = q^n + 1$に一致する（$d = 2,\ g = 0$の$2$次曲線で$N_n^{\mathrm{aff}}$と$N_n^\infty$が相殺して常に$N_n = q^n + 1$となる機構は<!--ex:congruence-zeta#exr-28-1|問題 {n}.1-->[問題 28.1](../exercises/ex28.md#exr-28-1)<!--/ex-->で確かめる）。

### 具体例2（種数$g = 1$）：$\mathbb{F}_5$上の楕円曲線$E\colon y^2 = x^3 + x + 1$の$N_1$と$N_2$

次に種数$g = 1$の代表例として、$q = 5$上の楕円曲線

$$
E\colon y^2 = f(x), \qquad f(x) := x^3 + x + 1 \in \mathbb{F}_5[x]
$$

上の点個数$N_1 = \#E(\mathbb{F}_5)$と$N_2 = \#E(\mathbb{F}_{25})$を、一般理論を使わずに直接数え上げよう。まず$f'(x) = 3x^2 + 1$であり、$\mathbb{F}_5[x]$で$f(x) - 2x f'(x) = -x + 1$となる。ここで$f'(1) = 4 \ne 0$ゆえ$\gcd(f, f') = 1$であり、<!--ref:congruence-zeta#lem-28-1|補題 {n}.1-->[補題 28.1](#lem-28-1)<!--/ref-->より$f$は無平方である。また$d = 3$は奇数なので$g = 1$、<!--ref:congruence-zeta#prop-28-1|命題 {n}.1-->[命題 28.1](#prop-28-1)<!--/ref-->よりすべての$n \ge 1$で$N_n^\infty = 1$である。

**1. $\mathbb{F}_5$上の直接計数（$N_1 = 9$）**

$\mathbb{F}_5 = \{0, 1, 2, 3, 4\}$で平方を計算すると$0^2 = 0,\ (\pm 1)^2 = 1,\ (\pm 2)^2 = 4$である。したがって$0$の平方根は$y = 0$の$1$個、非零平方元$(\mathbb{F}_5^\times)^2 = \{1, 4\}$に対しては解$y$が$2$個、非平方元$\{2, 3\}$に対しては解$y$が$0$個となる。各$x \in \mathbb{F}_5$について$f(x) = x^3 + x + 1 \bmod 5$を計算すると次の表を得る。

<a id="table-28-2"></a>

**表 <!--chnum:congruence-zeta-->28<!--/chnum-->.2　$\mathbb{F}_5$上の$y^2 = x^3 + x + 1$のアフィン有理点**

| $x \in \mathbb{F}_5$ | $x^3 + x + 1 \bmod 5$ | $y^2 = f(x)$の解 | 解の個数 |
| :--- | :--- | :--- | :--- |
| $0$ | $1$ | $y = 1, 4$ | $2$ |
| $1$ | $3$ | なし | $0$ |
| $2$ | $8 + 2 + 1 = 11 \equiv 1$ | $y = 1, 4$ | $2$ |
| $3$ | $27 + 3 + 1 = 31 \equiv 1$ | $y = 1, 4$ | $2$ |
| $4$ | $64 + 4 + 1 = 69 \equiv 4$ | $y = 2, 3$ | $2$ |

アフィン点の合計は$N_1^{\mathrm{aff}} = 2 + 0 + 2 + 2 + 2 = 8$であり、無限遠点$N_1^\infty = 1$を加えて**$N_1 = 9$**を得る。

**2. $\mathbb{F}_{25} = \mathbb{F}_5(\theta)$（$\theta^2 = 2$）上の直接計数（$N_2 = 27$）**

続いて$2$次拡大体$\mathbb{F}_{25}$を構成して$N_2$を数えよう。後の複素変数$u$との混同を避けるため、生成元は$\theta$と記す。$2 \in \mathbb{F}_5^\times$は非平方元なので$T^2 - 2 \in \mathbb{F}_5[T]$は既約であり、<!--ref:finite-fields#thm-26-1|第{n}章 §{n}.4 定理 {n}.1-->[第26章 §26.4 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (1)により$\mathbb{F}_{25} = \mathbb{F}_5[T]/(T^2 - 2) = \{a + b\theta : a, b \in \mathbb{F}_5\}$（$\theta^2 = 2$）が体になる。この体の上のフロベニウス写像（<!--ref:frobenius-function-field#def-27-1|第{n}章 §{n}.1 定義 {n}.1-->[第27章 §27.1 定義 27.1](./ch27-frobenius-and-polynomial-zeta.md#def-27-1)<!--/ref-->）は、$\theta^5 = (\theta^2)^2 \theta = 4\theta = -\theta$より

$$
(a + b\theta)^5 = a^5 + b^5 \theta^5 = a - b\theta
$$

と作用する。ここで$\xi = A + B\theta \in \mathbb{F}_{25}$（定数項$A \in \mathbb{F}_5$、$\theta$の係数$B \in \mathbb{F}_5$）の**ノルム**を

$$
\begin{aligned}
\mathrm{N}(\xi)
&:= \xi \cdot \xi^5 = \xi^6 \\
&= (A + B\theta)(A - B\theta) \\
&= A^2 - 2B^2 \in \mathbb{F}_5
\end{aligned}
$$

と定める。まず$\mathrm{N}(\xi) = 0$となるのは$\xi^6 = 0$すなわち$\xi = 0$のときに限られ、その場合のみ$y^2 = \xi$は$y = 0$の$1$解を持つ。

次に$\xi \in \mathbb{F}_{25}^\times$（$\mathrm{N}(\xi) \ne 0$）を考える。巡回群$\mathbb{F}_{25}^\times$（位数$24$、<!--ref:finite-fields#lem-26-4|第{n}章 補題 {n}.4-->[第26章 補題 26.4](./ch26-polynomial-rings-and-finite-fields.md#lem-26-4)<!--/ref-->）において、$\xi$が$(\mathbb{F}_{25}^\times)^2$に属することは$\xi^{12} = 1$と同値である。$\xi^{12} = (\xi^6)^2 = \bigl(\mathrm{N}(\xi)\bigr)^2$なので、

$$
\xi \in (\mathbb{F}_{25}^\times)^2
\iff \bigl(\mathrm{N}(\xi)\bigr)^2 = 1
\iff \mathrm{N}(\xi) \in \{1, 4\}
$$

となる（逆に$\mathrm{N}(\xi) \in \{2, 3\}$なら解なし）。さらに共役対$x = a \pm b\theta$（$b \ne 0$の$20$個）に対しては$f(a - b\theta) = \bigl(f(a + b\theta)\bigr)^5$ゆえ$\mathrm{N}\bigl(f(a - b\theta)\bigr) = \mathrm{N}\bigl(f(a + b\theta)\bigr)$が成り立ち、$10$組の共役対にまとめて平方判定できる<!--mn:mn-28-3-->。

::: margin mn-28-3 | ノルムによる平方判定 | $10$組の共役対にまとめて平方判定できる
$\mathbb{F}_{25}$で直接$2$乗表を作る代わりに、ノルム$\mathrm{N}(\xi) = A^2 - 2B^2$で$\mathbb{F}_5$へ降ろすことで、$\xi = 0$（$\mathrm{N} = 0$）を分けたのち$\mathbb{F}_5^\times$の平方元判定「$A^2 - 2B^2 \in \{1, 4\}$」へ帰着できます。共役対$a \pm b\theta$は同じノルムを持つため、検査回数も半分になります。
:::

まず$x \in \mathbb{F}_5$（$b = 0$の$5$個）では、<!--ref:congruence-zeta#table-28-2|表 {n}.2-->[表 28.2](#table-28-2)<!--/ref-->より$f(x) \in \{1, 3, 4\} \subset \mathbb{F}_5^\times$であり、任意の$c \in \mathbb{F}_5^\times$は$\mathrm{N}(c) = c^2 \in \{1, 4\}$を満たす（$\mathbb{F}_5$では非平方元だった$3$も$\mathbb{F}_{25}$では$(2\theta)^2 = 4 \cdot 2 = 3$と平方元になる）。よって$x \in \mathbb{F}_5$からは各$x$につき$2$個ずつ、計$5 \times 2 = 10$個の点が得られる。

次に$x = a + b\theta$（$b \ne 0$）について$f(x)$を展開しよう。$(a + b\theta)^3 = (a^3 + 6ab^2) + b(3a^2 + 2b^2)\theta$を$\bmod\, 5$で整理し、基底$1, \theta$に関する定数項$A$と$\theta$の係数$B$を抜き出すと、

$$
\begin{aligned}
f(a + b\theta)
&= \bigl(a^3 + a(b^2 + 1) + 1\bigr) \\
&\quad + b(3a^2 + 2b^2 + 1)\theta
\end{aligned}
$$

となる。$b = \pm 1$（$b^2 = 1$より定数項$A = a^3 + 2a + 1$、$\theta$の係数$B = \pm 3(a^2 + 1)$）と$b = \pm 2$（$b^2 = 4$より定数項$A = a^3 + 1$、$\theta$の係数$B = \pm 2(3a^2 + 9) = \pm(a^2 - 2)$、$\bmod\, 5$で計算）を求めると次の表を得る。

<a id="table-28-3"></a>

**表 <!--chnum:congruence-zeta-->28<!--/chnum-->.3　$\mathbb{F}_{25} \setminus \mathbb{F}_5$の共役対における$f(a + b\theta) = A + B\theta$とノルム**

| $a \in \mathbb{F}_5$ | $b = \pm 1$ の $A + B\theta$ | $\mathrm{N} = A^2 - 2B^2 \bmod 5$ | $b = \pm 2$ の $A + B\theta$ | $\mathrm{N} = A^2 - 2B^2 \bmod 5$ |
| :--- | :--- | :--- | :--- | :--- |
| $0$ | $1 \pm 3\theta$ | $1 - 18 \equiv 3$（不可） | $1 \pm 3\theta$ | $1 - 18 \equiv 3$（不可） |
| $1$ | $4 \pm \theta$ | $16 - 2 \equiv 4$（可：計$4$点） | $2 \pm 4\theta$ | $4 - 32 \equiv 2$（不可） |
| $2$ | $3 \pm 0\theta$ | $9 \equiv 4$（可：計$4$点） | $4 \pm 2\theta$ | $16 - 8 \equiv 3$（不可） |
| $3$ | $4 \pm 0\theta$ | $16 \equiv 1$（可：計$4$点） | $3 \pm 2\theta$ | $9 - 8 \equiv 1$（可：計$4$点） |
| $4$ | $3 \pm \theta$ | $9 - 2 \equiv 2$（不可） | $0 \pm 4\theta$ | $0 - 32 \equiv 3$（不可） |

<!--ref:congruence-zeta#table-28-2|表 {n}.2-->[表 28.2](#table-28-2)<!--/ref-->より$f$は$\mathbb{F}_5$に根を持たない$3$次既約多項式（<!--ref:finite-fields#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref--> (2)）であり、<!--ref:frobenius-function-field#thm-27-1|第{n}章 §{n}.2 定理 {n}.1-->[第27章 §27.2 定理 27.1](./ch27-frobenius-and-polynomial-zeta.md#thm-27-1)<!--/ref--> (3), (4)から$\mathbb{F}_{25}$にも根を持たないため、実際<!--ref:congruence-zeta#table-28-3|表 {n}.3-->[表 28.3](#table-28-3)<!--/ref-->で$b \ne 0$において$\mathrm{N} = 0$は一度も現れなかった。同表より$b = \pm 1$から$3 \times 4 = 12$点、$b = \pm 2$から$1 \times 4 = 4$点が得られ、$b = 0$の$10$点と合わせて$N_2^{\mathrm{aff}} = 10 + 12 + 4 = 26$となる。無限遠点$N_2^\infty = 1$を加えれば、独立した直接計算によって**$N_2 = 27$**が定まる。

では、このようにして得られる数列$\{N_n\}_{n=1}^\infty$をすべて束ねて複素解析の土俵に載せる装置、すなわち**合同ゼータ関数**を定義しよう。これ以降の議論では、$u$は複素変数として用いる。

<a id="def-28-2"></a>
> **定義 28.2（合同ゼータ関数$Z(C, u)$）**
> <!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->の曲線$C$およびその有理点個数$N_n = \#C(\mathbb{F}_{q^n})$（$n \in \mathbb{N}$）に対して、複素変数$u$の母関数として**合同ゼータ関数**（congruence zeta function）を
>
> $$
> Z(C, u) := \exp\!\left(\sum_{n=1}^\infty \frac{N_n}{n} u^n\right)
> $$
>
> により定義する。

なぜ$\sum N_n u^n$をそのまま使わず、$\frac{1}{n}$を掛けて$\exp$に載せるのだろうか。各点$P \in C(\mathbb{F}_{q^n})$に$q$乗フロベニウス写像を反復作用させて「軌道（閉点）」へまとめると、<!--ref:zeta-euler#thm-3-3|第{n}章 §{n}.3 定理 {n}.3-->[第3章 §3.3 定理 3.3](./ch03-zeta-and-euler-product.md#thm-3-3)<!--/ref-->のオイラー積や<!--ref:frobenius-function-field#prop-27-2|第{n}章 §{n}.5 命題 {n}.2-->[第27章 §27.5 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->の射影直線の積公式と同じ形の**閉点オイラー積**が現れ、同時に$Z(C, u)$のべき級数展開の係数がすべて非負整数になることが次の補題で分かる。

<a id="lem-28-2"></a>
> **補題 28.2（$Z(C, u)$の収束円板・閉点オイラー積と展開係数の非負整数性）**
> <!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->と<!--ref:congruence-zeta#def-28-2|定義 {n}.2-->[定義 28.2](#def-28-2)<!--/ref-->のもとで、次が成り立つ。
>
> 1. **開円板$D(0, \frac{1}{q})$上の正則性**
>    すべての$n \in \mathbb{N}$に対して自明評価$0 \le N_n \le 2q^n + 2 \le 4q^n$が成り立つ。したがってべき級数$L_C(u) := \sum_{n=1}^\infty \frac{N_n}{n} u^n$の収束半径は少なくとも$\frac{1}{q}$であり、$Z(C, u) = \exp(L_C(u))$は開円板$D(0, \frac{1}{q})$上で正則かつ零点を持たず、$Z(C, 0) = 1$を満たす。
> 2. **フロベニウス軌道分解と閉点オイラー積**
>    $q$乗写像$\Phi_q$（$U_0$上で$(x, y) \mapsto (x^q, y^q)$、$U_\infty$上で$(w, z) \mapsto (w^q, z^q)$）は各$C(\mathbb{F}_{q^n})$上の全単射であり、長さ（最小周期）$d \in \mathbb{N}$の軌道の総数$B_d \in \mathbb{Z}_{\ge 0}$は$d$の倍数である$n$の取り方に依らず一意に定まって
>
>    $$
>    N_n = \sum_{d \mid n} d\,B_d \qquad (\forall n \in \mathbb{N})
>    $$
>
>    を満たす。さらに$\lvert u\rvert < \frac{1}{q}$において、$Z(C, u)$は次の無限積表示を持つ：
>
>    $$
>    Z(C, u) = \prod_{d=1}^\infty (1 - u^d)^{-B_d}.
>    $$
>
>    また、$0 < r < \frac{1}{q}$となる任意の$r$に対し、この無限積は閉円板$\overline{D(0, r)}$上で絶対かつ一様に収束する。
> 3. **テイラー係数の非負整数性**
>    $D(0, \frac{1}{q})$上のべき級数展開を$Z(C, u) = \sum_{k=0}^\infty Z_k u^k$とおくと、すべての$k \in \mathbb{Z}_{\ge 0}$に対して$Z_k \in \mathbb{Z}_{\ge 0}$である。

**証明.** **(1)** 各$x \in \mathbb{F}_{q^n}$に対して$y^2 = f(x)$の解$y \in \mathbb{F}_{q^n}$は高々$2$個しか存在しないため、$N_n^{\mathrm{aff}} \le 2q^n$である。<!--ref:congruence-zeta#prop-28-1|命題 {n}.1-->[命題 28.1](#prop-28-1)<!--/ref--> (2)より$N_n^\infty \le 2$ゆえ$0 \le N_n \le 2q^n + 2 \le 4q^n$となる。よって$n \ge 1$に対し$\bigl(\frac{N_n}{n}\bigr)^{1/n} \le 4^{1/n} q \xrightarrow{n\to\infty} q$であり、コーシー＝アダマールの公式（<!--ref:complex-powers#thm-5-2|第{n}章 §{n}.3 定理 {n}.2-->[第5章 §5.3 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->）より$L_C(u)$の収束半径は$\frac{1}{q}$以上である。したがって<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->により$L_C(u)$は$D(0, \frac{1}{q})$上正則、整関数$\exp$（<!--ref:complex-powers#def-5-3|第{n}章 定義 {n}.3-->[第5章 定義 5.3](./ch05-holomorphic-and-complex-powers.md#def-5-3)<!--/ref-->）との合成$Z(C, u) = \exp(L_C(u))$も$D(0, \frac{1}{q})$上正則かつ零点を持たず、$Z(C, 0) = \exp(0) = 1$である。

**(2)** 多項式$f, \widetilde{f}$の係数は$\mathbb{F}_q$に属するため、<!--ref:frobenius-function-field#thm-27-1|第{n}章 §{n}.2 定理 {n}.1-->[第27章 §27.2 定理 27.1](./ch27-frobenius-and-polynomial-zeta.md#thm-27-1)<!--/ref--> (1)より各係数$a_j$は$a_j^q = a_j$を満たす。また$\mathrm{Frob}_q\colon c \mapsto c^q$は体準同型であるから、$y^2 = f(x)$なら$(y^q)^2 = (y^2)^q = f(x)^q = f(x^q)$、$z^2 = \widetilde{f}(w)$なら$(z^q)^2 = \widetilde{f}(w^q)$が成り立つ。さらに$2$枚のチャートの移行写像$\tau(x, y) := (x^{-1}, y x^{-m})$（$x \ne 0$）と$\Phi_q$は

$$
\begin{aligned}
(\Phi_q \circ \tau)(x, y)
&= \bigl((x^{-1})^q,\, (y x^{-m})^q\bigr) \\
&= \bigl((x^q)^{-1},\, y^q (x^q)^{-m}\bigr) \\
&= (\tau \circ \Phi_q)(x, y)
\end{aligned}
$$

と可換である。よって$\Phi_q$は貼り合わせた集合$C(\mathbb{F}_{q^n})$上の写像として良定義であり、<!--ref:frobenius-function-field#prop-27-1|第{n}章 §{n}.1 命題 {n}.1-->[第27章 §27.1 命題 27.1](./ch27-frobenius-and-polynomial-zeta.md#prop-27-1)<!--/ref--> (2)より各$\mathbb{F}_{q^n}$上の$\mathrm{Frob}_q$は全単射かつ$\mathrm{Frob}_q^n = \operatorname{id}_{\mathbb{F}_{q^n}}$であるため、$\Phi_q$も$C(\mathbb{F}_{q^n})$上の全単射であって$\Phi_q^n = \operatorname{id}_{C(\mathbb{F}_{q^n})}$を満たす。

ここで$d := \min\{k \in \mathbb{N} : \Phi_q^k(P) = P\}$となる最小周期$d$が存在するのは、点$P \in C(\mathbb{F}_{q^n})$に対して$\Phi_q^n(P) = P$が成り立つからであり、軌道$\{P, \Phi_q(P), \dots, \Phi_q^{d-1}(P)\}$は相異なる$d$点からなる。$n$を$d$で割って$n = q_0 d + r_0$（$0 \le r_0 < d$）と書くと$P = \Phi_q^n(P) = \Phi_q^{r_0}(P)$となるため、$d$の最小性から$r_0 = 0$すなわち$d \mid n$が従い、逆に$\Phi_q^m(P) = P$となるのは$d \mid m$のときに限られる。また点$P$の各座標$c \in \mathbb{F}_{q^n}$は$\Phi_q^d(P) = P$より$c^{q^d} = c$を満たすため、<!--ref:frobenius-function-field#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-frobenius-and-polynomial-zeta.md#thm-27-1)<!--/ref--> (2)によって$\mathbb{F}_{q^n}$内に位数$q^d$の部分体としてただ$1$つ定まる$\mathbb{F}_{q^d} = \operatorname{Fix}_{\mathbb{F}_{q^n}}(\mathrm{Frob}_q^d)$に属する。したがって最小周期$d$の軌道の総数$B_d \in \mathbb{Z}_{\ge 0}$は$d$を約数に持つ$n$の取り方に依らず一意に定まる。有限集合$C(\mathbb{F}_{q^n})$は周期が$n$を割り切る軌道へ互いに素に分割されるから、

$$
N_n = \sum_{d \mid n} d\,B_d \qquad (\forall n \in \mathbb{N})
$$

を得る。とくに$d\,B_d \le N_d \le 4q^d$である（メビウス反転公式<!--ref:arithmetic-abel#thm-1-2|第{n}章 §{n}.2 定理 {n}.2-->[第1章 §1.2 定理 1.2](./ch01-arithmetic-and-abel-summation.md#thm-1-2)<!--/ref-->より$B_d = \frac{1}{d}\sum_{k \mid d}\mu(k) N_{d/k}$とも表せる）。

ここで任意の$r \in (0, \frac{1}{q})$を固定し$\rho := qr \in (0, 1)$とおき、$\lvert u\rvert \le r$とする。$\lvert u^d\rvert \le r^d \le r < 1$（$\frac{1}{q} \le \frac{1}{3}$）であり、主値対数の級数$-\operatorname{Log}(1 - u^d) = \sum_{k=1}^\infty \frac{u^{dk}}{k}$と$B_d \le \frac{4q^d}{d}$から、各$d \ge 1$に対して

$$
\begin{aligned}
B_d \bigl\lvert \operatorname{Log}(1 - u^d)\bigr\rvert
&\le B_d \sum_{k=1}^\infty \frac{\lvert u\rvert^{dk}}{k} \\
&\le B_d \sum_{k=1}^\infty r^{dk} \\
&= B_d \frac{r^d}{1 - r^d} \\
&\le \frac{4(qr)^d}{d(1 - r)}
\end{aligned}
$$

が成り立つ。右辺の優級数の尾部は$M_1 \ge 0$に対して

$$
\begin{aligned}
\sum_{d = M_1 + 1}^\infty \frac{4\rho^d}{d(1 - r)}
&\le \frac{4}{1 - r}\sum_{d = M_1 + 1}^\infty \rho^d \\
&= \frac{4\rho^{M_1 + 1}}{(1 - r)(1 - \rho)}
\xrightarrow{M_1 \to \infty} 0
\end{aligned}
$$

を満たすため、級数$\sum_{d=1}^\infty B_d\bigl(-\operatorname{Log}(1 - u^d)\bigr)$は閉円板$\overline{D(0, r)}$上で絶対かつ一様に収束する。またこの級数が$L_C(u)$に一致することを確かめるため、任意の$N \in \mathbb{N}$と$M \ge N$をとると、部分和$S_M(u) := \sum_{d=1}^M B_d\sum_{k=1}^\infty \frac{u^{dk}}{k}$から$dk \le N$の項を$n = dk$ごとに束ねた和は$\sum_{n=1}^N \bigl(\sum_{d \mid n} d\,B_d\bigr)\frac{u^n}{n} = \sum_{n=1}^N \frac{N_n}{n}u^n$に等しく、残余（$dk > N$の項）の絶対値は

$$
\sum_{\substack{1 \le d \le M \\ dk > N}} \frac{B_d}{k}\lvert u\rvert^{dk}
\le \sum_{n = N + 1}^\infty \left(\sum_{d \mid n} d\,B_d\right)\frac{r^n}{n}
= \sum_{n = N + 1}^\infty \frac{N_n}{n}r^n
\le \sum_{n = N + 1}^\infty 4\rho^n
= \frac{4\rho^{N + 1}}{1 - \rho}
$$

で抑えられる。よって$M \to \infty$としたあと$N \to \infty$とすれば$L_C(u) = \sum_{d=1}^\infty B_d\bigl(-\operatorname{Log}(1 - u^d)\bigr)$を得る。

さらに$z_d(u) := -B_d\operatorname{Log}(1 - u^d)$とおくと、上の優級数評価より$\overline{D(0, r)}$上で$\lvert z_d(u)\rvert, \lvert S_M(u)\rvert, \lvert L_C(u)\rvert$はいずれも$K_r := \frac{4\rho}{(1 - r)(1 - \rho)}$以下である。任意の複素数$z, w$（$\lvert z\rvert, \lvert w\rvert \le K_r$）に対して$\lvert e^w - e^z\rvert = \bigl\lvert\int_z^w e^\zeta\,d\zeta\bigr\rvert \le e^{K_r}\lvert w - z\rvert$が成り立つから、まず$w = z_d(u),\ z = 0$に適用すれば、$(1 - u^d)^{-B_d} = \exp\bigl(z_d(u)\bigr)$より

$$
\begin{aligned}
\bigl\lvert (1 - u^d)^{-B_d} - 1\bigr\rvert
&\le e^{K_r}\lvert z_d(u)\rvert \\
&\le \frac{4 e^{K_r}\rho^d}{d(1 - r)}
\end{aligned}
$$

となり、$\sum_{d=1}^\infty \bigl\lvert (1 - u^d)^{-B_d} - 1\bigr\rvert$は$\overline{D(0, r)}$上で一様に収束する。また$w = L_C(u),\ z = S_M(u)$に適用すれば、部分積$\exp\bigl(S_M(u)\bigr) = \prod_{d=1}^M (1 - u^d)^{-B_d}$について

$$
\begin{aligned}
\left\lvert Z(C, u) - \prod_{d=1}^M (1 - u^d)^{-B_d}\right\rvert
&= \bigl\lvert \exp\bigl(L_C(u)\bigr) - \exp\bigl(S_M(u)\bigr)\bigr\rvert \\
&\le e^{K_r}\bigl\lvert L_C(u) - S_M(u)\bigr\rvert
\end{aligned}
$$

が成り立つ。したがって無限積$\prod_{d=1}^\infty (1 - u^d)^{-B_d}$は各閉円板$\overline{D(0, r)}$上で絶対かつ一様に$Z(C, u)$へ収束し、$r \in (0, \frac{1}{q})$の任意性から開円板$D(0, \frac{1}{q})$上で広義一様に収束する<!--mn:mn-28-4-->（すなわち$D(0, \frac{1}{q})$の任意のコンパクト部分集合上で一様に$Z(C, u)$へ収束する）。

::: margin mn-28-4 | 閉点オイラー積との対応 | 開円板$D(0, \frac{1}{q})$上で広義一様に収束する
<!--ref:frobenius-function-field#prop-27-2|第{n}章 §{n}.5 命題 {n}.2-->[第27章 §27.5 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->で見た射影直線$\mathbb{P}^1$（その有理関数体が$\mathbb{F}_q(T)$）の積表示$(1 - u)^{-1}\prod_{P \in \mathcal{I}_q}(1 - u^{\deg P})^{-1}$では、次数$d$の素点$1$個が長さ$d$のフロベニウス軌道$1$組に対応します。本補題はその閉点オイラー積を曲線$C$へ一般化したものです。
:::

**(3)** (2)の有限積$\Pi_M(u) := \prod_{d=1}^M (1 - u^d)^{-B_d}$は$D(0, 1)$上で正則であり、各因子$(1 - u^d)^{-1} = \sum_{k=0}^\infty u^{dk}$はすべて非負整数係数のべき級数であるから、有限積$\Pi_M(u) = \sum_{k=0}^\infty c_{M, k} u^k$の係数もすべての$k \ge 0$で$c_{M, k} \in \mathbb{Z}_{\ge 0}$である。いま任意の$M \in \mathbb{N}$を固定し、差$L_C(u) - S_M(u) = \sum_{d=M+1}^\infty B_d\bigl(-\operatorname{Log}(1 - u^d)\bigr)$を見ると、$D(0, \frac{1}{q})$上のべき級数展開で$u^0, u^1, \dots, u^M$の係数はすべて$0$である（すなわち$L_C(u) - S_M(u) = u^{M+1} R_M(u)$と$D(0, \frac{1}{q})$上正則な$R_M(u)$で書ける）。ゆえに

$$
\frac{Z(C, u)}{\Pi_M(u)}
= \exp\bigl(L_C(u) - S_M(u)\bigr)
= 1 + O\bigl(u^{M+1}\bigr)
$$

の$u^0, u^1, \dots, u^M$の係数は$1, 0, \dots, 0$となる。したがって$Z(C, u) = \Pi_M(u)\bigl(1 + O(u^{M+1})\bigr)$に<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref--> (3)の係数の一意性を適用すれば、$0 \le k \le M$に対して$Z_k = c_{M, k} \in \mathbb{Z}_{\ge 0}$が成り立つ。$M$は任意ゆえ、すべての$k \in \mathbb{Z}_{\ge 0}$で$Z_k \in \mathbb{Z}_{\ge 0}$である。$\blacksquare$

---

<a id="sec-28-3"></a>
## §28.3 有理性・関数等式と分子多項式

::: prereq
### 正則関数の微分法則・項別微分と係数の一意性 | <!--ref:complex-powers#def-5-2|第{n}章 §{n}.1 定義 {n}.2-->[第5章 §5.1 定義 5.2](./ch05-holomorphic-and-complex-powers.md#def-5-2)<!--/ref-->・<!--ref:complex-powers#thm-5-3|§{n}.3 定理 {n}.3-->[§5.3 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->
積・合成の微分法則と、べき級数展開におけるテイラー係数の一意性。

### ローラン展開の一意性と代数学の基本定理 | <!--ref:residues#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-laurent-series-and-residues.md#thm-8-1)<!--/ref-->・<!--ref:argument-products#thm-9-2|第{n}章 §{n}.3 定理 {n}.2-->[第9章 §9.3 定理 9.2](./ch09-argument-principle-and-rouche.md#thm-9-2)<!--/ref-->
円環領域上のローラン係数の一意性と、複素多項式の根分解。

### リーマンの対称形関数等式と射影直線のゼータ関数 | <!--ref:functional-equation#thm-13-2|第{n}章 §{n}.2 定理 {n}.2-->[第13章 §13.2 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->・<!--ref:frobenius-function-field#prop-27-2|第{n}章 §{n}.5 命題 {n}.2-->[第27章 §27.5 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->
$\xi(s) = \xi(1 - s)$の鏡像対称性と、$Z_{\mathbb{P}^1}(u) = \frac{1}{(1 - u)(1 - qu)}$の明示式。

### 滑らかな射影モデル・合同ゼータ関数と閉点展開の整数性 | <!--ref:congruence-zeta#def-28-1|§{n}.1 定義 {n}.1-->[§28.1 定義 28.1](#def-28-1)<!--/ref-->・<!--ref:congruence-zeta#def-28-2|§{n}.2 定義 {n}.2-->[§28.2 定義 28.2](#def-28-2)<!--/ref-->・<!--ref:congruence-zeta#lem-28-2|補題 {n}.2-->[補題 28.2](#lem-28-2)<!--/ref-->
$C$の滑らかな射影幾何学的既約性、$Z(C, u)$の$D(0, \frac{1}{q})$上での正則性、$Z(C, 0) = 1$、およびべき級数係数の整数性。
:::

無限級数$\zeta(s) = \sum_{n=1}^\infty n^{-s}$は複素平面へ延長されたあとも超越関数であり続け、無限個の非自明零点を抱えていた（<!--ch:zeros-->[第16章](./ch16-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）。これに対し、有限体上の曲線$C/\mathbb{F}_q$の合同ゼータ関数$Z(C, u)$は、無限個の情報$\{N_n\}_{n=1}^\infty$を束ねながら**$u$の有理関数**へと閉じる。

まず種数$g = 0$の射影直線$\mathbb{P}^1$（すべての$n \in \mathbb{N}$で$N_n = q^n + 1$）で確かめよう。$\lvert u\rvert < \frac{1}{q}$のとき、べき級数$-\operatorname{Log}(1 - w) = \sum_{n=1}^\infty \frac{w^n}{n}$（$\lvert w\rvert < 1$）を用いると、

$$
\begin{aligned}
\sum_{n=1}^\infty \frac{q^n + 1}{n} u^n
&= \sum_{n=1}^\infty \frac{u^n}{n} + \sum_{n=1}^\infty \frac{(qu)^n}{n} \\
&= -\operatorname{Log}(1 - u) - \operatorname{Log}(1 - qu)
\end{aligned}
$$

となるため、指数をとれば<!--ref:frobenius-function-field#prop-27-2|第{n}章 §{n}.5 命題 {n}.2-->[第27章 §27.5 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->の式

$$
Z(\mathbb{P}^1, u) = \frac{1}{(1 - u)(1 - qu)}
$$

が再現される。この有理式に$u \mapsto \frac{1}{qu}$を代入すると、

$$
\begin{aligned}
Z\!\left(\mathbb{P}^1, \frac{1}{qu}\right)
&= \frac{1}{\left(1 - \dfrac{1}{qu}\right)\left(1 - \dfrac{1}{u}\right)} \\
&= \frac{q u^2}{(qu - 1)(u - 1)} \\
&= q u^2 Z(\mathbb{P}^1, u)
\end{aligned}
$$

という対称関係が成り立つ。$u = q^{-s}$と置けば変換$u \mapsto \frac{1}{qu}$は$q^{-s} \mapsto q^{s - 1}$すなわち$s \mapsto 1 - s$の反転（<!--ref:functional-equation#thm-13-2|第{n}章 §{n}.2 定理 {n}.2-->[第13章 §13.2 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->）に相当する。

一般の種数$g \ge 0$を持つ滑らかな射影幾何学的既約曲線$C/\mathbb{F}_q$では、この有理性と関数等式がリーマン＝ロッホの定理を用いて証明される。<!--ref:congruence-zeta#sec-28-1|§{n}.1-->[§28.1](#sec-28-1)<!--/ref-->で確かめたとおり、<!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->の曲線$C$はこの条件（滑らかな射影幾何学的既約曲線、種数$g = \lfloor(\deg f - 1)/2\rfloor$）を満たす。本書では代数幾何の標準定理を迂回し、**セーレン・ハーヴェ・ハンセン**（Søren Have Hansen）の解説書 *Rational Points on Curves over Finite Fields* の Theorem 2.4（[`[Han96]`](../references/bibliography.md#bib-han96)）をこの曲線$C$に適用して、次の**$2$つの事実のみ**を出典付きで引用する（曲線版リーマン予想は一切引用しない）。

1. **有理性**
   種数$g \in \mathbb{Z}_{\ge 0}$の有限体$\mathbb{F}_q$上の滑らかな射影幾何学的既約曲線$C$に対して、ある多項式$P(u) \in \mathbb{C}[u]$が存在し、$D(0, \frac{1}{q})$上で

   $$
   Z(C, u) = \frac{P(u)}{(1 - u)(1 - qu)}
   $$

   が成り立つ（これにより$Z(C, u)$は$\mathbb{C}$全体上の有理関数へ有理型接続される）。
2. **関数等式**
   有理関数としての恒等式

   $$
   Z\!\left(C, \frac{1}{qu}\right) = q^{1 - g} u^{2 - 2g} Z(C, u)
   $$

   が成り立つ。

ハンセンの定理（[`[Han96]`](../references/bibliography.md#bib-han96)）から引用するのはこの「有理式に書けること」と「関数等式の形」の$2$点だけである。分子$P(u)$の次数が$2g$であること、係数がすべて整数であること、逆根が積$q$の対になること、そして$N_n$と$P(u)$の係数を結ぶニュートンの恒等式は、すべて**既習の複素解析と代数の道具から直接証明できる**<!--mn:mn-28-5-->。

::: margin mn-28-5 | 引用範囲と本節の証明の切り分け | 既習の複素解析と代数の道具から直接証明できる
滑らかな射影幾何学的既約曲線に対する有理性と関数等式の証明自体は、因子類群とリーマン＝ロッホの定理を用いるため[`[Han96]`](../references/bibliography.md#bib-han96) Theorem 2.4 に委ねます。そこから先の分子多項式$P(u)$の次数決定・整数係数性・逆根の対構造・ニュートンの恒等式（および次節の曲線版リーマン予想との同値性）は、既習の複素解析と代数、および<!--ref:congruence-zeta#sec-28-2|§{n}.2-->[§28.2](#sec-28-2)<!--/ref-->の整数性を用いて自己完結に証明します。
:::

<a id="thm-28-1"></a>
> **定理 28.1（【引用＋証明】分子多項式$P(u)$の次数・整数係数・逆根の対とニュートンの恒等式）**
> <!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->の種数$g \in \mathbb{Z}_{\ge 0}$の滑らかな射影幾何学的既約曲線$C/\mathbb{F}_q$に対し、Hansen [`[Han96]`](../references/bibliography.md#bib-han96) Theorem 2.4 の有理性$Z(C, u) = \frac{P(u)}{(1 - u)(1 - qu)}$および関数等式$Z\bigl(C, \frac{1}{qu}\bigr) = q^{1 - g} u^{2 - 2g} Z(C, u)$（これら$2$性質のみ引用し、曲線版リーマン予想は仮定しない）を前提とすると、分子多項式$P(u)$および点個数$N_n$について次が成り立つ。
>
> 1. **次数・最高次係数・係数の鏡像対称性**
>    $P(u) = \sum_{k=0}^{2g} c_k u^k$は次数ちょうど$2g$の多項式であり、定数項$c_0 = P(0) = 1$、最高次係数$c_{2g} = q^g$を満たす。さらにすべての$u \in \mathbb{C} \setminus \{0\}$で多項式関数等式
>
>    $$
>    P(u) = q^g u^{2g} P\!\left(\frac{1}{qu}\right)
>    $$
>
>    が成り立ち、係数は対称関係
>
>    $$
>    c_{2g - k} = q^{g - k} c_k \qquad (0 \le k \le 2g)
>    $$
>
>    を満たす。とくに$g = 0$のときは$P(u) = 1$に確定する。
> 2. **整数係数性**
>    すべての$0 \le k \le 2g$に対して$c_k \in \mathbb{Z}$、すなわち$P(u) \in \mathbb{Z}[u]$である。
> 3. **逆根分解と逆根の対**
>    $g \ge 1$のとき、$P(u)$は$0$でない複素数$\alpha_1, \dots, \alpha_{2g} \in \mathbb{C}^\times$（重複を許し、$P(u)$の**逆根**という）を用いて
>
>    $$
>    P(u) = \prod_{j=1}^{2g} (1 - \alpha_j u)
>    $$
>
>    と因数分解され、$\prod_{j=1}^{2g}\alpha_j = q^g$が成り立つ（$g = 0$のときは空積$1$）。さらに$2g$個の逆根は（重複度を含めて）$\alpha_k \alpha_{g+k} = q$（$1 \le k \le g$）を満たす$g$組の対へ並べ替えることができ、$P(u) \in \mathbb{Z}[u]$より複素共役$\alpha \mapsto \overline{\alpha}$に関しても重複度込みで閉じている。
> 4. **点個数公式とニュートンの恒等式**
>    すべての$n \in \mathbb{N}$に対して
>
>    $$
>    N_n = q^n + 1 - \sum_{j=1}^{2g} \alpha_j^n
>    $$
>
>    が成り立つ（$g = 0$のときは空和を$0$として$N_n = q^n + 1$）。またべき和$S_n := \sum_{j=1}^{2g} \alpha_j^n = (q^n + 1) - N_n$とおくと、$m > 2g$に対して$c_m := 0$と規約することで、すべての$m \in \mathbb{N}$に対して**ニュートンの恒等式**（Newton's identities）
>
>    $$
>    S_m + \sum_{k=1}^{m - 1} c_k S_{m - k} + m c_m = 0
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:congruence-zeta#lem-28-2|§{n}.2 補題 {n}.2-->[§28.2 補題 28.2](#lem-28-2)<!--/ref--> (1)より$Z(C, 0) = 1$であるから、有理性表示に$u = 0$を代入して$c_0 = P(0) = (1 - 0)(1 - 0)Z(C, 0) = 1$を得る。

次に関数等式$Z\bigl(C, \frac{1}{qu}\bigr) = q^{1 - g} u^{2 - 2g} Z(C, u)$に有理性表示を代入する。$u \notin \{0, 1, \frac{1}{q}\}$に対して左辺の分母は

$$
\begin{aligned}
\left(1 - \frac{1}{qu}\right)\left(1 - \frac{1}{u}\right)
&= \frac{(qu - 1)(u - 1)}{q u^2} \\
&= \frac{(1 - u)(1 - qu)}{q u^2}
\end{aligned}
$$

となるため、有理関数の等式

$$
\frac{q u^2 P\bigl(\frac{1}{qu}\bigr)}{(1 - u)(1 - qu)}
= q^{1 - g} u^{2 - 2g} \frac{P(u)}{(1 - u)(1 - qu)}
$$

を得る。両辺に$(1 - u)(1 - qu)q^{g - 1} u^{2g - 2}$を掛ければ、$\mathbb{C} \setminus \{0, 1, \frac{1}{q}\}$上で$P(u) = q^g u^{2g} P\bigl(\frac{1}{qu}\bigr)$が成り立ち、両辺は$\mathbb{C} \setminus \{0\}$上で正則（連続）なので、すべての$u \in \mathbb{C} \setminus \{0\}$で

$$
P(u) = q^g u^{2g} P\!\left(\frac{1}{qu}\right)
$$

が成立する。

ここで$D := \deg P \ge 0$とおき、$P(u) = \sum_{k=0}^D c_k u^k$（$c_D \ne 0,\ c_0 = 1$）を代入すると、すべての$u \in \mathbb{C} \setminus \{0\}$に対して

$$
\sum_{k=0}^D c_k u^k
= \sum_{k=0}^D c_k q^{g - k} u^{2g - k}
$$

となる。両辺の$u$のべきは有限和であり、右辺には$k = 0$の項として$c_0 q^g u^{2g} = q^g u^{2g}$（係数$q^g \ne 0$）がただ$1$つ現れる。円環$\mathbb{C} \setminus \{0\}$上のローラン展開の一意性（<!--ref:residues#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-laurent-series-and-residues.md#thm-8-1)<!--/ref--> (3)、あるいは両辺に$u^D$を掛けた多項式の係数比較）により、右辺に負べき（$2g - k < 0$）が残らないことと最高次数の比較から$D = 2g$が確定する。さらに$u^{2g - k}$の係数を比較すれば、すべての$0 \le k \le 2g$で$c_{2g - k} = q^{g - k} c_k$、とくに$k = 0$で$c_{2g} = q^g$を得る。よって$g = 0$では$D = 0$かつ$P(0) = 1$より$P(u) = 1$である。

**(2)** <!--ref:congruence-zeta#lem-28-2|補題 {n}.2-->[補題 28.2](#lem-28-2)<!--/ref--> (3)より、$D(0, \frac{1}{q})$上で$Z(C, u) = \sum_{k=0}^\infty Z_k u^k$（$Z_k \in \mathbb{Z}_{\ge 0}$）と展開できる。したがって同じ円板$D(0, \frac{1}{q})$上で

$$
\begin{aligned}
\sum_{k=0}^{2g} c_k u^k
&= (1 - u)(1 - qu)\sum_{k=0}^\infty Z_k u^k \\
&= \bigl(1 - (q + 1)u + q u^2\bigr)\sum_{k=0}^\infty Z_k u^k
\end{aligned}
$$

が成り立つ。$Z_{-1} := 0,\ Z_{-2} := 0$と規約して右辺を$u^k$ごとに整理し、<!--ref:complex-powers#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref--> (3)のべき級数係数の一意性を適用すれば、各$0 \le k \le 2g$に対して

$$
c_k = Z_k - (q + 1)Z_{k - 1} + q Z_{k - 2} \in \mathbb{Z}
$$

となり、$P(u) \in \mathbb{Z}[u]$が証明される。

**(3)** $g \ge 1$とする。相反多項式

$$
Q(T) := T^{2g} P\!\left(\frac{1}{T}\right) = T^{2g} + c_1 T^{2g - 1} + \dots + c_{2g} \in \mathbb{Z}[T]
$$

は$2g$次のモニック多項式である。代数学の基本定理（<!--ref:argument-products#thm-9-2|第{n}章 §{n}.3 定理 {n}.2-->[第9章 §9.3 定理 9.2](./ch09-argument-principle-and-rouche.md#thm-9-2)<!--/ref-->の応用）と因数定理を帰納的に適用すれば、複素数$\alpha_1, \dots, \alpha_{2g} \in \mathbb{C}$を用いて$Q(T) = \prod_{j=1}^{2g}(T - \alpha_j)$と因数分解できる。ここで$Q(0) = c_{2g} = q^g \ne 0$なのでどの$\alpha_j$も$0$ではなく、定数項の比較から$\prod_{j=1}^{2g}(-\alpha_j) = \prod_{j=1}^{2g}\alpha_j = q^g$となる（$2g$は偶数）。$T = \frac{1}{u}$を代入して$u^{2g}$を掛ければ、$P(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$が得られる。

次に(1)の多項式関数等式$P(u) = q^g u^{2g} P\bigl(\frac{1}{qu}\bigr)$へ$u = \frac{1}{T}$を代入すると、すべての$T \in \mathbb{C} \setminus \{0\}$（連続性より$T = 0$も含む$\mathbb{C}$全体）で

$$
\begin{aligned}
Q(T)
&= q^g P\!\left(\frac{T}{q}\right) \\
&= q^g \prod_{j=1}^{2g} \left(1 - \frac{\alpha_j T}{q}\right) \\
&= q^g \left(\prod_{j=1}^{2g} \left(-\frac{\alpha_j}{q}\right)\right) \prod_{j=1}^{2g} \left(T - \frac{q}{\alpha_j}\right) \\
&= \prod_{j=1}^{2g} \left(T - \frac{q}{\alpha_j}\right)
\end{aligned}
$$

が成り立つ（$(-1)^{2g} = 1$と$\prod_{j=1}^{2g}\alpha_j = q^g$より、先頭係数は$q^g \cdot q^g / q^{2g} = 1$となる）。一意分解より、任意の$\alpha \in \mathbb{C}^\times$の$Q(T)$における重複度は$q/\alpha$の重複度に等しい。

ここで対合$\alpha \mapsto q/\alpha$の固定点は$\alpha^2 = q$すなわち$\alpha = \pm\sqrt{q}$だけである。$\pm\sqrt{q}$以外の根は互いに異なる対$\{\alpha, q/\alpha\}$（積$q$）として偶数個まとまるため、残る$+\sqrt{q}$の重複度$m_+$と$-\sqrt{q}$の重複度$m_-$の和$m_+ + m_-$は必ず偶数である。さらに全根の積$q^g > 0$は、$\{\alpha, q/\alpha\}$対の積が$q$、$(+\sqrt{q})^{m_+}(-\sqrt{q})^{m_-} = (-1)^{m_-} q^{(m_+ + m_-)/2}$となることから$(-1)^{m_-} > 0$を強制し、$-\sqrt{q}$の重複度$m_-$は偶数になる<!--mn:mn-28-6-->。

::: margin mn-28-6 | 自己双対根の重複度が偶数になる理由 | $-\sqrt{q}$の重複度$m_-$は偶数になる
関数等式の符号がマイナスになる仮想的多項式では$+\sqrt{q}$と$-\sqrt{q}$が奇数個ずつ残ることがあり得ますが、今は$P(0) = 1$かつ$c_{2g} = +q^g > 0$（$\prod_{j=1}^{2g}\alpha_j = +q^g$）が確定しているため、積の符号から$m_-$の偶奇が偶数に決まります。
:::

したがって$m_+$も偶数であり、$+\sqrt{q}$同士、$-\sqrt{q}$同士もそれぞれ対に組めるため、すべての根を$\alpha_k \alpha_{g+k} = q$（$1 \le k \le g$）なる$g$組の対へ分割できる。また$Q(T) \in \mathbb{R}[T]$より$Q(\overline{T}) = \overline{Q(T)}$であるから、$\alpha$と$\overline{\alpha}$の重複度も等しい。

**(4)** 正の半径$r_0 \in (0, \frac{1}{q})$を、すべての$1 \le j \le 2g$で$r_0 \lvert\alpha_j\rvert < 1$となるようにとる（$g = 0$のときは$r_0 := \frac{1}{2q}$）。$D(0, r_0)$上で<!--ref:congruence-zeta#def-28-2|定義 {n}.2-->[定義 28.2](#def-28-2)<!--/ref-->の$Z(C, u) = \exp(L_C(u))$を<!--ref:complex-powers#def-5-2|第{n}章 §{n}.1 定義 {n}.2-->[第5章 §5.1 定義 5.2](./ch05-holomorphic-and-complex-powers.md#def-5-2)<!--/ref-->と<!--ref:complex-powers#thm-5-3|§{n}.3 定理 {n}.3-->[§5.3 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->で微分すると$Z'(C, u) = L_C'(u)Z(C, u)$、したがって

$$
u \frac{Z'(C, u)}{Z(C, u)} = u L_C'(u) = \sum_{n=1}^\infty N_n u^n
$$

となる。一方、同じ$D(0, r_0)$上で有理式表示$Z(C, u) = (1 - u)^{-1}(1 - qu)^{-1}\prod_{j=1}^{2g}(1 - \alpha_j u)$の対数微分を積の微分法則で展開すると、各因子$(1 - \beta u)$について$\frac{\frac{d}{du}(1 - \beta u)}{1 - \beta u} = \frac{-\beta}{1 - \beta u}$となるから、

$$
\begin{aligned}
u \frac{Z'(C, u)}{Z(C, u)}
&= \frac{u}{1 - u} + \frac{qu}{1 - qu} - \sum_{j=1}^{2g} \frac{\alpha_j u}{1 - \alpha_j u} \\
&= \sum_{n=1}^\infty u^n + \sum_{n=1}^\infty q^n u^n - \sum_{j=1}^{2g}\sum_{n=1}^\infty \alpha_j^n u^n \\
&= \sum_{n=1}^\infty \left(q^n + 1 - \sum_{j=1}^{2g}\alpha_j^n\right)u^n
\end{aligned}
$$

を得る（有限個の絶対収束級数の和ゆえ並べ替えは自由である）。<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref--> (3)で$u^n$の係数を比較すれば、すべての$n \in \mathbb{N}$で$N_n = q^n + 1 - \sum_{j=1}^{2g}\alpha_j^n$が成立する。

さらに$S_n := \sum_{j=1}^{2g}\alpha_j^n = (q^n + 1) - N_n$とおくと、上の式のうち多項式$P(u)$だけを取り出した対数微分は$D(0, r_0)$上で

$$
\begin{aligned}
-u \frac{P'(u)}{P(u)}
&= \sum_{j=1}^{2g} \frac{\alpha_j u}{1 - \alpha_j u} \\
&= \sum_{n=1}^\infty S_n u^n
\end{aligned}
$$

に等しい。両辺に$P(u) = \sum_{k=0}^{2g} c_k u^k$（$c_0 = 1$、$k > 2g$は$c_k := 0$）を掛けて左辺を$-u P'(u) = -\sum_{m=1}^{2g} m c_m u^m$と書けば、

$$
\begin{aligned}
-\sum_{m=1}^\infty m c_m u^m
&= \left(\sum_{k=0}^\infty c_k u^k\right)\left(\sum_{n=1}^\infty S_n u^n\right) \\
&= \sum_{m=1}^\infty \left(\sum_{k=0}^{m - 1} c_k S_{m - k}\right) u^m
\end{aligned}
$$

となる（$D(0, r_0)$上の多項式と絶対収束べき級数の積）。各$m \in \mathbb{N}$に対して$u^m$の係数を比較して移項すれば、$c_0 = 1$ゆえ$S_m + \sum_{k=1}^{m - 1} c_k S_{m - k} + m c_m = 0$がすべての$m \in \mathbb{N}$で得られる。$\blacksquare$

ここで定理 28.1 の帰結を、前節で直接数えた$\mathbb{F}_5$上の楕円曲線$E\colon y^2 = x^3 + x + 1$（$q = 5,\ g = 1$）で確かめてみよう。

<!--ref:congruence-zeta#table-28-2|表 {n}.2-->[表 28.2](#table-28-2)<!--/ref-->で数えたのは最初の体$\mathbb{F}_5$上の点数$N_1 = 9$だけである。定理 28.1 (1), (4)によれば、$g = 1$のとき分子多項式は$2$次式$P(u) = 1 + c_1 u + 5u^2$の形に限られ、$S_1 = (5 + 1) - N_1 = 6 - 9 = -3$および$m = 1$のニュートンの恒等式$S_1 + c_1 = 0$から$c_1 = 3$が定まる。よって

$$
\begin{aligned}
P(u) &= 1 + 3u + 5u^2, \\
Z(E, u) &= \frac{1 + 3u + 5u^2}{(1 - u)(1 - 5u)}
\end{aligned}
$$

となる。

この$P(u)$から$N_2$を再計算してみよう。ニュートンの恒等式を$m = 2$（$S_2 + c_1 S_1 + 2 c_2 = 0$）で用いると、

$$
\begin{aligned}
S_2 &= -c_1 S_1 - 2 c_2 = -3(-3) - 2(5) = -1, \\
N_2 &= (5^2 + 1) - S_2 = 26 - (-1) = 27
\end{aligned}
$$

となり、前節で$\mathbb{F}_{25} = \mathbb{F}_5(\theta)$の$25$個の元をノルムで数え上げて得た直接計数の結果$N_2 = 27$と一致する<!--mn:mn-28-7-->。さらに$m = 3$では$c_3 = 0$だから$S_3 + 3 S_2 + 5 S_1 = 0$となり、$S_3 = -3(-1) - 5(-3) = 18$から$\mathbb{F}_{125}$上の全点の列挙をせずに$N_3 = (5^3 + 1) - 18 = 108$も得られる。

::: margin mn-28-7 | 最初の$g$項による点個数列の決定 | 直接計数の結果$N_2 = 27$と一致する
種数$g = 1$の楕円曲線では、未知数が$c_1$の$1$個しかないため、$\mathbb{F}_q$上の点数$N_1$を$1$回調べるだけで$P(u)$が定まり、すべての$n \ge 2$の点個数$N_n$まで決定されます。一般の種数$g$でも、$N_1, \dots, N_g$という最初の$g$個を数えれば$c_1, \dots, c_g$が決まり、残りの係数$c_{g+1}, \dots, c_{2g}$は対称性$c_{2g-k} = q^{g-k}c_k$から決まるため、無限列$\{N_n\}_{n=1}^\infty$全体が最初の$g$項だけで一意に定まります（<!--ex:congruence-zeta#exr-28-3|問題 {n}.3-->[問題 28.3](../exercises/ex28.md#exr-28-3)<!--/ex-->）。
:::

さらに、この楕円曲線$E$の相反多項式$Q(T) = T^2 + 3T + 5$に対し、$2$次方程式$Q(T) = 0$の根（$P(u)$の逆根）を解の公式で求めると、

$$
\begin{aligned}
\alpha_{1, 2}
&= \frac{-3 \pm \sqrt{9 - 20}}{2} \\
&= \frac{-3 \pm i\sqrt{11}}{2}
\end{aligned}
$$

となり、その絶対値は

$$
\begin{aligned}
\lvert\alpha_1\rvert = \lvert\alpha_2\rvert
&= \sqrt{\frac{(-3)^2 + 11}{4}} \\
&= \sqrt{\frac{20}{4}} \\
&= \sqrt{5} = \sqrt{q}
\end{aligned}
$$

となる。なぜこの絶対値$\lvert\alpha_j\rvert = \sqrt{q}$が、曲線版リーマン予想の表現になるのかを次節で解き明かそう。

---

<a id="sec-28-4"></a>
## §28.4 平方根誤差と曲線版リーマン予想の同値

::: prereq
### べき級数の収束半径・正則性と複素指数関数の周期性 | <!--ref:complex-powers#thm-5-2|第{n}章 §{n}.3 定理 {n}.2-->[第5章 §5.3 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->・<!--ref:complex-powers#thm-5-3|定理 {n}.3-->[定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->・<!--ref:complex-powers#def-5-3|定義 {n}.3-->[定義 5.3](./ch05-holomorphic-and-complex-powers.md#def-5-3)<!--/ref-->
コーシー＝アダマールの収束半径判定、収束開円板内部での正則性、および複素指数関数の周期性。

### 一致の定理・極での発散と対数微分の留数 | <!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->・<!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->
領域上の正則関数の一致の定理、極における$\lvert f(z)\rvert \to +\infty$、および穿孔領域の連結性と$f'/f$の留数。

### 完備化ゼータの対称性・明示公式とリーマン予想の誤差同値 | <!--ref:functional-equation#thm-13-2|第{n}章 §{n}.2 定理 {n}.2-->[第13章 §13.2 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->・<!--ref:zeros#def-16-3|第{n}章 §{n}.4 定義 {n}.3-->[第16章 §16.4 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->・<!--ref:explicit-formula#thm-23-1|第{n}章 §{n}.2 定理 {n}.1-->[第23章 §23.2 定理 23.1](./ch23-explicit-formula-and-spectrum.md#thm-23-1)<!--/ref-->・<!--ref:pnt#thm-25-3|第{n}章 §{n}.3 定理 {n}.3-->[第25章 §25.3 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->
$\pi^{-s/2}\Gamma(s/2)\zeta(s)$の$s = 0, 1$での単純極、$\psi_0(x)$の対称切断明示公式、およびリーマン予想と$\psi(x) - x = O\bigl(\sqrt{x}\,(\log x)^2\bigr)$の同値性。

### 閉点オイラー積と合同ゼータ関数の分子多項式$P(u)$ | <!--ref:congruence-zeta#def-28-1|§{n}.1 定義 {n}.1-->[§28.1 定義 28.1](#def-28-1)<!--/ref-->・<!--ref:congruence-zeta#lem-28-2|§{n}.2 補題 {n}.2-->[§28.2 補題 28.2](#lem-28-2)<!--/ref-->・<!--ref:congruence-zeta#thm-28-1|§{n}.3 定理 {n}.1-->[§28.3 定理 28.1](#thm-28-1)<!--/ref-->
閉点オイラー積、$P(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$、逆根の対$\alpha_k \alpha_{g+k} = q$、および$N_n = q^n + 1 - \sum_{j=1}^{2g}\alpha_j^n$。
:::

前節の最後で確認した等式$\lvert\alpha_j\rvert = \sqrt{q}$は、幾何学の世界に現れたもう一つのリーマン予想に対応する。その意味は、変数$u$を複素変数$s = \sigma + it \in \mathbb{C}$へ$u = q^{-s} := e^{-s\log q}$で移し、

$$
\zeta_C(s) := Z(C, q^{-s}) = \frac{P(q^{-s})}{(1 - q^{-s})(1 - q^{1 - s})}
$$

と書き直すことで見えてくる。

まず分母$(1 - q^{-s})(1 - q^{1 - s})$が零になる点（$\zeta_C(s)$の極の候補）は、$q^s = 1$または$q^{1 - s} = 1$の解である。$\operatorname{Re}(s) = 0$や$\operatorname{Re}(s) = 1$はその必要条件に過ぎず、実際の零点は$q^{-s}$の周期$\frac{2\pi i}{\log q}$によって

$$
s = \frac{2\pi i k}{\log q} \quad \text{または} \quad s = 1 + \frac{2\pi i k}{\log q} \qquad (k \in \mathbb{Z})
$$

と並ぶ。そしてこれらの点が分子$P(q^{-s})$と相殺せず**実際に$\zeta_C(s)$の極になる**こと（すなわち$P(1) \ne 0$かつ$P(1/q) \ne 0$）は、曲線版リーマン予想を使わずに次のように無条件で証明できる。

ここで$P(1) \ne 0$かつ$P(1/q) \ne 0$を確かめよう。もし$P(1) = 0$または$P(1/q) = 0$であったとすると、<!--ref:congruence-zeta#thm-28-1|§{n}.3 定理 {n}.1-->[§28.3 定理 28.1](#thm-28-1)<!--/ref--> (1)の多項式関数等式$P(1) = q^g P(1/q)$により$P(1) = P(1/q) = 0$と両方が零になる。$q \ge 3$ゆえ$1 \ne \frac{1}{q}$であるから、$P(u)$は$(1 - u)(1 - qu)$で割り切れ、$Z(C, u) = \frac{P(u)}{(1 - u)(1 - qu)}$は**多項式**になる。

なお$f$の$x = 0$での値を考えると、$C(\mathbb{F}_{q^2})$内に周期$d_0 \in \{1, 2\}$の軌道が存在する。実際、定数項$f(0) \in \mathbb{F}_q$に対し、$f(0) = 0$または$f(0) \in (\mathbb{F}_q^\times)^2$ならば$C^{\mathrm{aff}}(\mathbb{F}_q)$に点（周期$d_0 = 1$の軌道、$B_1 \ge 1$）が存在する。一方、$f(0) \in \mathbb{F}_q^\times \setminus (\mathbb{F}_q^\times)^2$（非零非平方元）のときは$Y^2 - f(0) \in \mathbb{F}_q[Y]$が既約ゆえ、$2$次拡大体$\mathbb{F}_{q^2} \cong \mathbb{F}_q[Y]/(Y^2 - f(0))$内で根$y_0 \in \mathbb{F}_{q^2} \setminus \mathbb{F}_q$がとれて$(0, y_0) \in C^{\mathrm{aff}}(\mathbb{F}_{q^2})$が周期$d_0 = 2$の軌道（$B_2 \ge 1$）を与える。

いずれの場合も、<!--ref:congruence-zeta#lem-28-2|§{n}.2 補題 {n}.2-->[§28.2 補題 28.2](#lem-28-2)<!--/ref--> (2)の閉点オイラー積の中に$d_0 \in \{1, 2\}$の因子$(1 - u^{d_0})^{-1} = \sum_{m=0}^\infty u^{m d_0}$が含まれる。同補題 (3)の有限積$\Pi_M(u) = (1 - u^{d_0})^{-1}\widetilde{\Pi}_M(u)$では残りの積$\widetilde{\Pi}_M(u)$の係数が定数項$1$を含めすべて非負であるから、任意の$m \in \mathbb{N}$に対し$M := m d_0$をとれば$Z_{m d_0} \ge 1 > 0$が従う。任意に高い次数で正の係数が現れるため$Z(C, u)$は多項式ではあり得ず、矛盾が生じる。

ゆえに$P(1) \ne 0$かつ$P(1/q) \ne 0$が確定する。さらに$1 \ne \frac{1}{q}$ゆえ分母の$2$因子$1 - q^{-s}$と$1 - q^{1 - s}$は同時に零にならず、かつ$\frac{d}{ds}(q^{-s}) = -(\log q)q^{-s} \ne 0$から各因子の零点は$1$位であるため、$s = \frac{2\pi i k}{\log q}$および$s = 1 + \frac{2\pi i k}{\log q}$（$k \in \mathbb{Z}$）はすべて$\zeta_C(s)$の$1$位の極である。これは数論側において、$\zeta(s)$自身が$s = 0$で正則（$\zeta(0) = -\frac{1}{2}$）である一方、無限素点因子を掛けた$\pi^{-s/2}\Gamma(s/2)\zeta(s)$が$s = 0, 1$に単純極を持つこと（<!--ref:functional-equation#thm-13-2|第{n}章 §{n}.2 定理 {n}.2-->[第13章 §13.2 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->）に対応する（対称形関数等式の確認は<!--ex:congruence-zeta#exr-28-4|問題 {n}.4-->[問題 28.4](../exercises/ex28.md#exr-28-4)<!--/ex-->）。

次に分子$P(q^{-s}) = \prod_{j=1}^{2g}(1 - \alpha_j q^{-s})$の零点を見よう。$P(u)$の逆根$\alpha_1, \dots, \alpha_{2g} \in \mathbb{C}^\times$は重複度込みで$2g$個ある。ある複素数$s_0$で$1 - \alpha_j q^{-s_0} = 0$すなわち$q^{s_0} = \alpha_j$となるとき、その解は複素対数によって

$$
s_0 = \frac{\log\lvert\alpha_j\rvert}{\log q} + i\,\frac{\operatorname{Arg}\alpha_j + 2\pi k}{\log q} \qquad (k \in \mathbb{Z})
$$

と与えられ（$g \ge 1$ならば$s$平面上で虚軸方向に周期$\frac{2\pi i}{\log q}$で無限個の零点が並ぶ）、実部は常に$\operatorname{Re}(s_0) = \frac{\log\lvert\alpha_j\rvert}{\log q}$を満たす。したがって「すべての複素零点$s_0$が臨界線$\operatorname{Re}(s_0) = \frac{1}{2}$上に乗る」という主張は、

$$
\operatorname{Re}(s_0) = \frac{1}{2} \iff \lvert\alpha_j\rvert = q^{1/2} = \sqrt{q}
$$

（$u$平面では零点$u_j = \alpha_j^{-1}$がすべて臨界円$\lvert u\rvert = q^{-1/2}$上に乗ること）と同値である。リーマン予想（<!--ref:zeros#def-16-3|第{n}章 §{n}.4 定義 {n}.3-->[第16章 §16.4 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->）、フォン・マンゴルトの明示公式（<!--ref:explicit-formula#thm-23-1|第{n}章 §{n}.2 定理 {n}.1-->[第23章 §23.2 定理 23.1](./ch23-explicit-formula-and-spectrum.md#thm-23-1)<!--/ref-->）、および条件付き誤差評価（<!--ref:pnt#thm-25-3|第{n}章 §{n}.3 定理 {n}.3-->[第25章 §25.3 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->）と並べると、両世界の対応は次のように整理できる。

<a id="table-28-4"></a>

**表 <!--chnum:congruence-zeta-->28<!--/chnum-->.4　リーマンゼータ関数と合同ゼータ関数の対照**

| 比較項目 | 数論の世界（リーマンゼータ関数$\zeta(s)$） | 幾何の世界（合同ゼータ関数$Z(C, u),\ u = q^{-s}$） |
| :--- | :--- | :--- |
| 基本対象と数える量 | 自然数・素数とチェビシェフ階段$\psi_0(x)$ | 曲線$C/\mathbb{F}_q$と有理点個数$N_n = \#C(\mathbb{F}_{q^n})$ |
| 極の位置 | $\zeta(s)$は$s = 1$に単純極・$s = 0$で正則、$\pi^{-s/2}\Gamma(s/2)\zeta(s)$は$s = 0, 1$に単純極 | $Z(C, u)$は$u = 1, \frac{1}{q}$に単純極、$\zeta_C(s)$は$s = \frac{2\pi i k}{\log q},\ 1 + \frac{2\pi i k}{\log q}$（$k \in \mathbb{Z}$）に単純極 |
| 関数等式の対称軸 | $s \leftrightarrow 1 - s$（臨界線$\operatorname{Re}(s) = \frac{1}{2}$） | $u \leftrightarrow \frac{1}{qu}$、すなわち$s \leftrightarrow 1 - s$ |
| 非自明零点 | 無限個の複素零点$\rho = \beta + i\gamma$ | $u$平面の零点$u_j = \alpha_j^{-1}$（逆根$\alpha_1, \dots, \alpha_{2g}$）が重複度込み$2g$個、$s$平面では$g \ge 1$で周期的に無限個 |
| 明示公式（主項と波） | $\psi_0(x) = x - \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T}\dfrac{x^\rho}{\rho} - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2})$（$x > 1$） | $N_n = q^n + 1 - \sum_{j=1}^{2g} \alpha_j^n$ |
| リーマン予想の形 | すべての$\rho$で$\operatorname{Re}(\rho) = \frac{1}{2}$ | すべての$\alpha_j$で$\lvert\alpha_j\rvert = \sqrt{q}$（$\operatorname{Re}(s_0) = \frac{1}{2}$） |
| RHと同値な誤差評価 | $\psi(x) - x = O\bigl(\sqrt{x}\,(\log x)^2\bigr)$ | $\lvert N_n - (q^n + 1)\rvert \le 2g\,q^{n/2}$（すべての$n \in \mathbb{N}$） |

数論の世界では非自明零点が無限個あるため、明示公式では対称切断で和を定め、<!--ch:pnt-->[第25章](./ch25-pnt-and-classical-wall.md)<!--/ch-->で示したリーマン予想からの誤差評価では$(\log x)^2$が付いたのに対し、曲線$C/\mathbb{F}_q$では和が$2g$個の有限和に閉じる。したがって曲線版リーマン予想が成り立つなら、すべての$n \in \mathbb{N}$に対して誤差評価$\lvert N_n - (q^n + 1)\rvert \le 2g\,q^{n/2}$（楕円曲線$g = 1$では**ハッセの境界**、一般種数$g$では**ハッセ＝ヴェイユ境界**）が直ちに従う。

逆に、誤差評価から曲線版リーマン予想を導く向きも成り立つ。種数$g = 1$の楕円曲線だけは特別で、$Q(T) = T^2 + c_1 T + q$（$c_1 = N_1 - (q + 1)$）となるため、$n = 1$だけの鋭い誤差境界$\lvert N_1 - (q + 1)\rvert \le 2\sqrt{q}$が分かれば$2$次方程式$Q(T) = 0$の判別式$c_1^2 - 4q \le 0$から直ちに$\lvert\alpha_{1, 2}\rvert = \sqrt{q}$が得られる。

しかし一般種数$g \ge 2$の場合や、$n = 1$で粗い定数倍$\lvert N_1 - (q + 1)\rvert \le C_0 \sqrt{q}$（$C_0 > 2g$）しか得られない場合には、最初の$g$項$N_1, \dots, N_g$から$P(u)$の係数が決まること（係数の決定）とは別に、全逆根の絶対値を$\sqrt{q}$に縛る一般的な評価が必要になる。次の定理 28.2 は、すべての拡大次数$n \in \mathbb{N}$にわたって$n$に依らない定数$C_0$で$\lvert N_n - (q^n + 1)\rvert \le C_0 q^{n/2}$を示せば、一致の定理と極の非相殺によってすべての逆根が$\lvert\alpha_j\rvert = \sqrt{q}$に決まるという無条件の同値性を与える。実際の誤差評価の証明は、本章（<!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->）で定めた位数$q$（$q$は奇素数冪）の有限体$\mathbb{F}_q$上の二重被覆$y^2 = f(x)$の族に絞って<!--ch:hasse-derivatives-->[第29章](./ch29-character-sums-and-hasse-derivatives.md)<!--/ch-->・<!--ch:stepanov-->[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->で実行する。

<a id="thm-28-2"></a>
> **定理 28.2（点個数の平方根誤差評価と曲線版リーマン予想の同値性）**
> <!--ref:congruence-zeta#thm-28-1|§{n}.3 定理 {n}.1-->[§28.3 定理 28.1](#thm-28-1)<!--/ref-->の仮定を満たす種数$g \in \mathbb{Z}_{\ge 0}$の曲線$C/\mathbb{F}_q$に対し、次の$3$つの命題は互いに同値である。
>
> 1. **曲線版リーマン予想**
>
>    分子多項式$P(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$のすべての逆根$\alpha_j$（$1 \le j \le 2g$）が
>
>    $$
>    \lvert\alpha_j\rvert = \sqrt{q}
>    $$
>
>    を満たす（$g = 0$のときは$P(u) = 1$に逆根が存在しないため、空虚に真である）。
> 2. **ハッセ＝ヴェイユ境界（鋭い平方根誤差評価）**
>
>    すべての$n \in \mathbb{N}$に対して、
>
>    $$
>    \bigl\lvert N_n - (q^n + 1)\bigr\rvert \le 2g\,q^{n/2}
>    $$
>
>    が成り立つ。
> 3. **定数倍の平方根誤差評価**
>
>    $n$に依存しない定数$C_0 \ge 0$が存在して、すべての$n \in \mathbb{N}$に対して
>
>    $$
>    \bigl\lvert N_n - (q^n + 1)\bigr\rvert \le C_0\,q^{n/2}
>    $$
>
>    が成り立つ。

**証明.** まず$g = 0$の場合を片付ける。<!--ref:congruence-zeta#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (1), (4)より$g = 0$では$P(u) = 1$（逆根は$0$個）かつすべての$n \in \mathbb{N}$で$N_n = q^n + 1$である。ゆえに(1)は逆根集合が空集合であるため真、(2)は左辺も右辺も$0$となり真、(3)も$C_0 := 0$で真である（したがって$3$命題はすべて真で互いに同値となる）。

以下、$g \ge 1$とする。

**(1)$\implies$(2)**
すべての$1 \le j \le 2g$で$\lvert\alpha_j\rvert = \sqrt{q}$と仮定する。<!--ref:congruence-zeta#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (4)の点個数公式と三角不等式により、すべての$n \in \mathbb{N}$で

$$
\begin{aligned}
\bigl\lvert N_n - (q^n + 1)\bigr\rvert
&= \left\lvert -\sum_{j=1}^{2g} \alpha_j^n\right\rvert \\
&\le \sum_{j=1}^{2g} \lvert\alpha_j\rvert^n \\
&= \sum_{j=1}^{2g} q^{n/2} \\
&= 2g\,q^{n/2}
\end{aligned}
$$

を得る。

**(2)$\implies$(3)**
(2)を仮定すれば、$n$に依らない定数として$C_0 := 2g \ge 0$をとることで(3)が直ちに成り立つ。

**(3)$\implies$(1)**
定数$C_0 \ge 0$に対して、すべての$n \in \mathbb{N}$で$\lvert N_n - (q^n + 1)\rvert \le C_0\,q^{n/2}$が成り立つと仮定する。証明は$3$つの段階に分かれる。

**ステップ1（誤差母関数$G(u)$の開円板$D(0, q^{-1/2})$上の正則性）**

誤差を係数に並べたべき級数

$$
G(u) := \sum_{n=1}^\infty \bigl((q^n + 1) - N_n\bigr)u^n
$$

を考える。任意の点$u \in D(0, q^{-1/2})$（すなわち$\lvert u\rvert < q^{-1/2}$）に対して$\rho := q^{1/2}\lvert u\rvert < 1$とおくと、仮定(3)がすべての$n \in \mathbb{N}$で成り立つことから

$$
\begin{aligned}
\bigl\lvert\bigl((q^n + 1) - N_n\bigr)u^n\bigr\rvert
&\le C_0\,q^{n/2}\lvert u\rvert^n \\
&= C_0\,\rho^n
\end{aligned}
$$

となり、等比級数$\sum_{n=1}^\infty C_0 \rho^n$との比較から$G(u)$は$D(0, q^{-1/2})$の各点で絶対収束する。したがってコーシー＝アダマールの公式（<!--ref:complex-powers#thm-5-2|第{n}章 §{n}.3 定理 {n}.2-->[第5章 §5.3 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->）により$G(u)$の収束半径は少なくとも$q^{-1/2}$以上であり、<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->によって$G(u)$は開円板$D(0, q^{-1/2})$全体で正則である。

**ステップ2（有理関数$H(u)$との一致と、極の相殺が起きない理由）**

一方、<!--ref:congruence-zeta#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (4)より、すべての$n \in \mathbb{N}$で

$$
(q^n + 1) - N_n = \sum_{j=1}^{2g} \alpha_j^n
$$

が成り立つ。重複する逆根をまとめるため、$\alpha_1, \dots, \alpha_{2g} \in \mathbb{C}^\times$の値を互いに相異なる値$\beta_1, \dots, \beta_r \in \mathbb{C}^\times$（$1 \le r \le 2g$、$i \ne k$ならば$\beta_i \ne \beta_k$）に分類し、各$\beta_i$の重複度を$m_i \in \mathbb{N}$（各$m_i \ge 1$かつ$\sum_{i=1}^r m_i = 2g$）とおく。するとすべての$n \in \mathbb{N}$に対して

$$
(q^n + 1) - N_n = \sum_{i=1}^r m_i \beta_i^n
$$

と書ける。

半径$r_1 \in (0, q^{-1/2})$を、すべての$1 \le i \le r$で$r_1 \lvert\beta_i\rvert < 1$となるように選ぶ。すると開円板$D(0, r_1)$上の任意の$u$に対して幾何級数を各項ごとに総和でき、

$$
\begin{aligned}
G(u)
&= \sum_{n=1}^\infty \left(\sum_{i=1}^r m_i \beta_i^n\right) u^n \\
&= \sum_{i=1}^r \frac{m_i \beta_i u}{1 - \beta_i u} \\
&=: H(u)
\end{aligned}
$$

が成り立つ。右辺の有理関数$H(u)$は有限集合$S := \{u_1, \dots, u_r\}$（各$u_i := \beta_i^{-1} \in \mathbb{C}^\times$は互いに相異なる）を除く$\mathbb{C} \setminus S$上で正則である。

いま任意の番号$k \in \{1, \dots, r\}$を固定し、点$u_k = \beta_k^{-1}$の近傍における$H(u)$の振る舞いを調べよう。$i \ne k$の各項$\frac{m_i \beta_i u}{1 - \beta_i u}$では、$\beta_i \ne \beta_k$ゆえ$u = u_k$で分母$1 - \beta_i u_k = 1 - \frac{\beta_i}{\beta_k} \ne 0$となるため、この項は$u_k$の開近傍で正則であり、$u \to u_k$で有限値へ収束する。残る$i = k$の単一項を書き直すと、$\beta_k = u_k^{-1}$より

$$
\begin{aligned}
\frac{m_k \beta_k u}{1 - \beta_k u}
&= \frac{m_k u}{u_k - u} \\
&= -\frac{m_k u_k}{u - u_k} - m_k
\end{aligned}
$$

となる。ここでまとめた重複度$m_k \in \mathbb{N}$が$m_k \ne 0$（実際$m_k \ge 1$）であり、かつ$u_k \ne 0$であるから、主要部の係数$-m_k u_k$は$0$にならず、他の$i \ne k$の項は$u_k$で正則ゆえ極の相殺は起きない（<!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (2)より$H(u) = -u\frac{P'(u)}{P(u)}$の$u = u_k$における留数も$-m_k u_k \ne 0$である）<!--mn:mn-28-8-->。ゆえに$u_k$は$H(u)$の$1$位の極である。

::: margin mn-28-8 | 相異なる値$\beta_i$へ束ねる意味 | 極の相殺は起きない
一般の重み付きべき和で相異なる底$\beta_i$ごとに係数をまとめたとき、それぞれの係数が非零でありさえすれば（正である必要はありません）極は残りますが、正負の重みを許すと同一の$\beta$を持つ項どうしが打ち消し合って係数が$0$になり、極が消える恐れがあります。今回の和$\sum_{j=1}^{2g}\alpha_j^n$は全項が係数$+1$であるため、同じ値をまとめることで$m_k \ge 1$（とくに非零）が保証され、極が消滅しません。
:::

したがって<!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref--> (2)により、

$$
\lim_{u \to u_k} \lvert H(u)\rvert = +\infty
$$

が成り立つ。

**ステップ3（上界$\lvert\alpha_j\rvert \le \sqrt{q}$と逆根の対からの等号$\lvert\alpha_j\rvert = \sqrt{q}$）**

もしある$k \in \{1, \dots, r\}$に対して$\lvert\beta_k\rvert > \sqrt{q}$であったと仮定しよう。すると$u_k = \beta_k^{-1}$は$0 < \lvert u_k\rvert < q^{-1/2}$、すなわち$u_k \in D(0, q^{-1/2})$を満たす。

ここで穿孔開円板$\Omega := D(0, q^{-1/2}) \setminus S$は、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (1)より連結な領域である。$\Omega$上で$G(u)$と$H(u)$はともに正則であり、しかも$\Omega$の空でない開部分集合$D(0, r_1) \setminus S$上で$G(u) = H(u)$が成り立つから、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）によって$\Omega$全体で$G(u) = H(u)$が成立する。

ところが点列$\Omega \ni u \to u_k \in D(0, q^{-1/2})$に沿った極限をとると、ステップ1より$G(u)$は$u_k$の近傍で正則（とくに連続）であるため$\lim_{u \to u_k}\lvert G(u)\rvert = \lvert G(u_k)\rvert < +\infty$である一方、ステップ2より$\lim_{u \to u_k}\lvert H(u)\rvert = +\infty$となり矛盾が生じる。

したがってすべての$1 \le i \le r$で$\lvert\beta_i\rvert \le \sqrt{q}$、すなわちすべての$1 \le j \le 2g$に対して$\lvert\alpha_j\rvert \le \sqrt{q}$が示された。

最後に<!--ref:congruence-zeta#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (3)の逆根の対を用いる。任意の$1 \le j \le 2g$に対して$q/\alpha_j$もまた$P(u)$の逆根の$1$つであるから、いま証明した上界を$q/\alpha_j$に適用して

$$
\left\lvert \frac{q}{\alpha_j}\right\rvert \le \sqrt{q}
\implies \lvert\alpha_j\rvert \ge \frac{q}{\sqrt{q}} = \sqrt{q}
$$

を得る。上界$\lvert\alpha_j\rvert \le \sqrt{q}$と下界$\lvert\alpha_j\rvert \ge \sqrt{q}$を合わせれば、すべての$1 \le j \le 2g$に対して$\lvert\alpha_j\rvert = \sqrt{q}$が従う。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）：「粗い定数$C_0$」を「鋭い定数$2g$」へ圧縮する仕組み
<!--ref:congruence-zeta#thm-28-2|定理 {n}.2-->[定理 28.2](#thm-28-2)<!--/ref-->の核心は、**(3)$\implies$(1)$\implies$(2)**の連鎖にあります。曲線版リーマン予想の直接証明では、最初から係数$2g$の鋭い境界$\lvert N_1 - (q + 1)\rvert \le 2g\sqrt{q}$を一度で示す必要はありません。

$n$に依存しない定数$C_0$（たとえば$100 d^2$のような粗い値）で、**すべての拡大体$\mathbb{F}_{q^n}$**に対して$\lvert N_n - (q^n + 1)\rvert \le C_0\,q^{n/2}$を示せれば、定理 28.2 によって曲線版リーマン予想と係数$2g$の鋭い境界（ハッセ＝ヴェイユ境界）まで同時に従います。この仕組みが、<!--ch:hasse-derivatives-->[第29章](./ch29-character-sums-and-hasse-derivatives.md)<!--/ch-->のハッセ微分と<!--ch:stepanov-->[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->のステパノフ法で奇標数の二重被覆に対する証明を仕上げる鍵になります。また「同一の底に束ねた係数が非零であるため母関数の極が消えない」という考え方は、<!--ch:smoothed-reduction-->[第31章](./ch31-landau-theorem-and-smoothed-reduction.md)<!--/ch-->で扱う**ランダウの定理**とも通じています。
:::

最後に、具体的な楕円曲線の有理点配置、正規化誤差とハッセ境界、および逆根の共役対を対話的に確かめられる図解を置く。

<a id="fig-28-01"></a>
::: figure fig-28-01 対話型図解 28.1：有限体$\mathbb{F}_p$上の楕円曲線とハッセ境界
1. 素数$p \in \{5, 7, 11, 13, 17, 19, 23\}$、係数$a, b \in \{0, \dots, p - 1\}$、注目する座標$x \in \mathbb{F}_p$、拡大次数$n \in \{1, \dots, 8\}$を操作し（既定値は本文例の$p = 5,\ a = b = 1,\ x = 0,\ n = 2$；ほかに特異例$a = b = 0$と<!--ex:congruence-zeta#exr-28-2|問題 {n}.2-->[問題 28.2](../exercises/ex28.md#exr-28-2)<!--/ex-->の$p = 7,\ a = 6,\ b = 0$ボタンを用意）、上段左の$\mathbb{F}_p \times \mathbb{F}_p$平面上でアフィン有理点と別枠の無限遠点$\mathcal{O}$（$+1$点）を確かめよう。
2. 非特異時（$\Delta \not\equiv 0 \pmod p$）には、上段右で$n = 1 \sim 8$の正規化誤差$\bigl(N_n - (p^n + 1)\bigr)/\sqrt{p^n}$とハッセ境界$[-2, +2]$（$n = 1$は$\mathbb{F}_p$直接計数、$n = 2$は$\mathbb{F}_{p^2}$直接計数と漸化式の照合、$n \ge 3$は漸化式）を、下段右で半径$\sqrt{p}$の円上の逆根の共役対$\alpha, \bar{\alpha}$と整数判定$s_n^2 \le 4p^n$を読み取れる。特異時にはハッセ境界と逆根・漸化式が適用外となる（小さな計算例の確認は定理の厳密な証明を代替しない）。
:::

---

<a id="sec-28-5"></a>
## §28.5 演習問題

本章で導入した滑らかな射影モデル、ニュートンの恒等式による$P(u)$と$N_n$の相互復元、および極の非相殺に基づく同値性の仕組みを自分の手で確かめるため、$4$つの演習問題を用意した。ヒントと解答は[演習問題ページ](../exercises/ex28.md)の各問下の折りたたみ欄を参照せよ。

1. **問題 28.1（計算・証明｜★★☆）**
   種数$g = 0$の$2$次曲線$y^2 = a_2 x^2 + a_0$について、最高次係数$a_2$の平方性に応じたアフィン点数$N_n^{\mathrm{aff}}$と無限遠点数$N_n^\infty$の相殺、および無限遠点を省くと所定の分子次数と関数等式が満たされないことを確かめる（<!--ex:congruence-zeta#exr-28-1|問題 {n}.1-->[問題 28.1](../exercises/ex28.md#exr-28-1)<!--/ex-->）。
2. **問題 28.2（計算｜★★☆）**
   $\mathbb{F}_7$上の楕円曲線$y^2 = x^3 - x$の合同ゼータ関数を決定し、種数$g = 1$のこの例ではすべての偶数拡大次数$n = 2k$でハッセ境界の等号が達成されることを確かめる（<!--ex:congruence-zeta#exr-28-2|問題 {n}.2-->[問題 28.2](../exercises/ex28.md#exr-28-2)<!--/ex-->）。
3. **問題 28.3（計算・証明｜★★★）**
   $\mathbb{F}_5$上の種数$g = 2$の超楕円曲線$y^2 = x^5 - x$について$N_1, N_2$の直接計数から$4$次分子多項式$P(u)$を決定し、重複する実逆根$\pm\sqrt{5}$と閉点個数$B_1, \dots, B_4$を求める（<!--ex:congruence-zeta#exr-28-3|問題 {n}.3-->[問題 28.3](../exercises/ex28.md#exr-28-3)<!--/ex-->）。
4. **問題 28.4（証明｜★★★）**
   変数変換$\zeta_C(s) := Z(C, q^{-s})$の極・周期・対称形関数等式と、<!--ref:congruence-zeta#thm-28-2|定理 {n}.2-->[定理 28.2](#thm-28-2)<!--/ref-->の証明において評価する$n$の範囲（奇数のみの仮想反例では実在曲線の点数列にならないこと）や同一の底に対する重みの非相殺の役割を確かめる（<!--ex:congruence-zeta#exr-28-4|問題 {n}.4-->[問題 28.4](../exercises/ex28.md#exr-28-4)<!--/ex-->）。

---

<a id="col-28-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――1940年3月、ルーアンのヴェイユが妹シモーヌへ書き送った「三言語の文章」の比喩
#### 1. アルティンからシュミット、ハッセへ

**エミール・アルティン**（Emil Artin）は1921年の学位論文に始まる研究を1924年に$2$編の論文（[`[Art1924]`](../references/bibliography.md#bib-art1924)）として公刊し、奇素数$p$を標数とする素体$\mathbb{F}_p$上の$2$次関数体の整数環に付随するアフィン・ゼータ関数について有理性と関数等式の一般論を定式化した。同論文でアルティンは、無限遠素点を除いたことによる自明零点を除けば非自明零点が$\operatorname{Re}(s) = \frac{1}{2}$に乗るという予想を掲げ、小次数の約$40$例で非自明零点を数値的に確認している（1921年の学位論文と1924年刊行論文、およびアフィン設定での数値例の詳細は[`[Roq18]`](../references/bibliography.md#bib-roq18) §3.1 に整理されている）。

続いて1930年代初頭に**フリードリヒ・カール・シュミット**（Friedrich Karl Schmidt）が、無限遠素点を含めた一般の代数関数体（滑らかな射影曲線に対応）に対して合同ゼータ関数の有理性と関数等式を整えた（[`[Roq18]`](../references/bibliography.md#bib-roq18)）。その後**ヘルムート・ハッセ**（Helmut Hasse）は1930年代に楕円曲線（種数$g = 1$）に対するリーマン予想（点個数評価$\lvert N_1 - (q + 1)\rvert \le 2\sqrt{q}$）を証明したが、種数$g \ge 2$の曲線には楕円曲線のような群構造がなく、新たな理論が必要であった。

#### 2. 1940年3月26日、ルーアン獄中から妹シモーヌへの書簡（[`[Weil1940]`](../references/bibliography.md#bib-weil1940)）

第二次世界大戦が始まった後、**アンドレ・ヴェイユ**（André Weil）はルーアンの軍事刑務所に収監され、**1940年3月26日**付で妹の哲学者**シモーヌ・ヴェイユ**（Simone Weil）に宛てて、自らの研究と数学における類比の意義を説明する手紙を送った（[`[Weil1940]`](../references/bibliography.md#bib-weil1940)）。

この書簡でヴェイユ自身が用いたのは、代数的整数論、リーマン面の理論、そして有限体上の代数関数体という$3$つの領域の並行関係を「**それぞれ断片の欠けた三言語の文章**」に例える比喩であった（これを「ロゼッタ・ストーン」と呼ぶ表現は、2005年の英訳者 Martin H. Krieger による解説・注記の補足である；*Notices of the AMS* **52** (2005), pp. 334, 340）。ヴェイユは書簡の中で、$3$つの領域のあいだの翻訳を通じて互いの研究を進める構想を語る一方、三つの欄の対応には、別の欄に翻訳できない部分もあると指摘している（本書<!--ref:congruence-zeta#table-28-4|表 {n}.4-->[表 28.4](#table-28-4)<!--/ref-->で整理した$\zeta(s)$と$Z(C, u)$の項目ごとの対照は、現代の読者向けに本書が整えた比較である）。

#### 3. ステパノフの1969年原論文と整数環における非対称性

その後ヴェイユは1940年代を通じて任意の標数の体上で代数幾何学の基礎を整備し、1948年までに一般種数$g$の曲線に対するリーマン予想を証明した。約$20$年後の1969年には**セルゲイ・ステパノフ**（Sergei Stepanov）が**有限素体上**の超楕円曲線を対象に、多項式の高い重複度と次数の比較だけで点個数の平方根オーダー評価を得る初等的な道を開き（[`[Ste1969]`](../references/bibliography.md#bib-ste1969)）、その後一般有限体$\mathbb{F}_q$上の二重被覆と鋭い境界へ拡張された手法を<!--ch:hasse-derivatives-->[第29章](./ch29-character-sums-and-hasse-derivatives.md)<!--/ch-->・<!--ch:stepanov-->[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->で詳しく学ぶ。

他方、有限体上の曲線の手法をそのまま有理整数環$\mathbb{Z}$へ持ち込むことはできない。<!--ref:frobenius-function-field#sec-27-6|第{n}章 §{n}.6-->[第27章 §27.6](./ch27-frobenius-and-polynomial-zeta.md#sec-27-6)<!--/ref-->で確認した通り、標数$p$では$(x + y)^p = x^p + y^p$となるのに対し、整数環$\mathbb{Z}$では$(1 + 1)^p \ne 1^p + 1^p$のように$p$乗写像が加法を保たず環準同型にならないためである。したがって第V部で学ぶ**レヴェント・アルポゲ**（Levent Alpöge）らの2026年の形式証明（[`[Alp26]`](../references/bibliography.md#bib-alp26)）は有限体上のフロベニウスやステパノフ法を整数環へ直接置き換えたものではなく、CM体の惰性素数（inert、分解せず素のまま残る素数）による可除性や総正定値ユニタリ群上の連鎖テータリフト（定義と構成の細部は第V部に譲る）という異なる仕組みに基づいている。そこに高い重複度と上界の衝突との構造的な類比を見出すのは、両者を対比する本書の視点である。
:::
