# 第<!--chnum:curve-models-zeta-->30<!--/chnum-->章 代数曲線の射影モデルと合同ゼータ関数——無限遠点と閉点オイラー積

第IV部「有限体と曲線上のリーマン予想」の前半（<!--ch:polynomial-rings..frobenius-function-field-->[第26章](./ch26-ideals-and-polynomial-rings.md)〜[第29章](./ch29-frobenius-and-polynomial-zeta.md)<!--/ch-->）では、多項式環の一意分解（<!--ch:polynomial-rings-->[第26章](./ch26-ideals-and-polynomial-rings.md)<!--/ch-->）、有限体$\mathbb{F}_q$の存在と一意性（<!--ch:finite-fields-->[第27章](./ch27-polynomial-rings-and-finite-fields.md)<!--/ch-->）、標数$p$のフロベニウス写像（<!--ch:frobenius-orbits-->[第28章](./ch28-frobenius-orbits.md)<!--/ch-->）を築き、射影直線$\mathbb{P}^1$のゼータ関数が有理式$\frac{1}{(1 - u)(1 - qu)}$へ閉じること（<!--ref:frobenius-function-field#prop-29-1|第{n}章 §{n}.3 命題 {n}.1-->[第29章 §29.3 命題 29.1](./ch29-frobenius-and-polynomial-zeta.md#prop-29-1)<!--/ref-->）を確かめた。

しかし射影直線$\mathbb{P}^1$の点個数は$q^n + 1$で誤差がなく、ゼータ関数にも零点が現れない。そこで本章からは対象を広げ、奇素数冪$q = p^r$（$p \ge 3$）の有限体$\mathbb{F}_q$上で平方因子を持たない非定数多項式$f(x) \in \mathbb{F}_q[x]$が定める**二重被覆**$y^2 = f(x)$を主役に迎える。この曲線の「無限遠点」を含めた有理点はどのように構成して数えればよいのか。そして拡大体$\mathbb{F}_{q^n}$ごとの点個数列$\{N_n\}_{n=1}^\infty$を束ねたゼータ関数は、なぜ整数係数の展開と閉点オイラー積を持つのだろうか。

本章ではまず、アフィンと無限遠の$2$枚の座標（チャート）を貼り合わせて滑らかな射影モデル$C$を定め（<!--ref:curve-models-zeta#sec-30-1|§{n}.1-->[§30.1](#sec-30-1)<!--/ref-->）、無限遠点の個数分類と種数$g$の役割を整理する（<!--ref:curve-models-zeta#sec-30-2|§{n}.2-->[§30.2](#sec-30-2)<!--/ref-->）。続いて$\mathbb{F}_5, \mathbb{F}_{25}$上の直接計数を経て**合同ゼータ関数**$Z(C, u)$を定義し（<!--ref:curve-models-zeta#sec-30-3|§{n}.3-->[§30.3](#sec-30-3)<!--/ref-->）、フロベニウス軌道（閉点）分解によって閉点オイラー積と展開係数の非負整数性を証明する（<!--ref:curve-models-zeta#sec-30-4|§{n}.4-->[§30.4](#sec-30-4)<!--/ref-->）。この土台のうえで次章（<!--ch:congruence-zeta-->[第31章](./ch31-congruence-zeta-and-weil-rh.md)<!--/ch-->）では$Z(C, u) = \frac{P(u)}{(1 - u)(1 - qu)}$（$\deg P = 2g$）の対称性と曲線版リーマン予想・平方根誤差評価との同値性を導き、<!--ch:hasse-derivatives..stepanov-->[第32章](./ch32-character-sums-and-hasse-derivatives.md)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->のステパノフ法によって誤差評価そのものを証明する予定である（本章では有理性・関数等式や誤差評価の証明には立ち入らない）。

---

<a id="sec-30-1"></a>
## §30.1 二つの座標と滑らかな射影モデル

::: prereq
### 多項式環の単元・既約判定・互除法と一意分解 | <!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:polynomial-rings#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref-->
体上の多項式環の単元群・$2$次既約判定・ベズーの等式、および既約元の素元性・既約分解の一意性と付値$\nu_P$。

### 分解体・形式微分・標数$p$の二項べき公式と有限体$\mathbb{F}_{q^n}$ | <!--ref:finite-fields#lem-27-1|第{n}章 §{n}.1 補題 {n}.1-->[第27章 §27.1 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref-->・<!--ref:finite-fields#thm-27-1|§{n}.3 定理 {n}.1-->[§27.3 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref-->
分解体の逐次構成、形式微分のライプニッツ則・単純根判定、標数$p$の二項べき公式、および拡大体$\mathbb{F}_{q^n}$の存在と同型一意性。

### フロベニウス自己同型とアフィン直線・射影直線のゼータ関数 | <!--ref:frobenius-orbits#def-28-1|第{n}章 §{n}.1 定義 {n}.1-->[第28章 §28.1 定義 28.1](./ch28-frobenius-orbits.md#def-28-1)<!--/ref-->・<!--ref:frobenius-orbits#prop-28-1|命題 {n}.1-->[命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref-->・<!--ref:frobenius-function-field#thm-29-1|第{n}章 §{n}.1 定理 {n}.1-->[第29章 §29.1 定理 29.1](./ch29-frobenius-and-polynomial-zeta.md#thm-29-1)<!--/ref-->・<!--ref:frobenius-function-field#prop-29-1|§{n}.3 命題 {n}.1-->[§29.3 命題 29.1](./ch29-frobenius-and-polynomial-zeta.md#prop-29-1)<!--/ref-->
有限体上の絶対フロベニウス$\varphi_p$の全単射性、アフィン側の$Z_{\mathbb{F}_q[T]}(u) = \frac{1}{1 - qu}$と無限遠因子を補った$Z_{\mathbb{P}^1}(u) = \frac{1}{(1 - u)(1 - qu)}$および関数等式。
:::

これから私たちが主役として扱うのは、位数$q$（$q$は奇素数冪）の有限体$\mathbb{F}_q$上の曲線$y^2 = f(x)$である。まずは曲線の滑らかさ（特異点がないこと）を保証するための代数的条件（$f(X)$が平方因子を持たないこと）を多項式環の微分で確かめよう。

実数や複素数上の多項式と違い、標数$p$の体$\mathbb{F}_q$では$pX^{p-1} = 0$のように定数でない多項式の形式導関数が零になることがある。しかし$\mathbb{F}_q$上の絶対フロベニウス$\varphi_p$が全単射であるおかげで、$f(X)$と形式導関数$f'(X)$の最大公約多項式で平方因子の有無を判定できる。

<a id="lem-30-1"></a>
> **補題 30.1（無平方多項式の特徴づけとアフィン曲線の非特異性）**
> $q = p^r$を奇素数冪（$p \ge 3$）とし、$f(X) = \sum_{j=0}^d a_j X^j \in \mathbb{F}_q[X]$を次数$d \ge 1$（$a_d \ne 0$）の多項式、$f'(X) := \sum_{j=1}^d j a_j X^{j-1} \in \mathbb{F}_q[X]$をその形式導関数とする。
>
> 1. **無平方性の微分判定**
>    $f(X)$が$\mathbb{F}_q[X]$内で平方因子を持たない（次数$1$以上のどの$h \in \mathbb{F}_q[X]$に対しても$h^2 \nmid f$である）ための必要十分条件は、$\gcd(f, f') = 1$が成り立つことである。
> 2. **任意の拡大体における重根の不在と非特異性**
>    $f(X)$が$\mathbb{F}_q[X]$で無平方ならば、ある$A, B \in \mathbb{F}_q[X]$が存在して$A(X)f(X) + B(X)f'(X) = 1$を満たす。したがって任意の拡大体$K \supseteq \mathbb{F}_q$（とくに$K = \mathbb{F}_{q^n}$や$f$の分解体）と任意の$x_0 \in K$に対して$f(x_0)$と$f'(x_0)$が同時に$0$になることはなく、アフィン曲線$F(x, y) := y^2 - f(x) = 0$上のすべての点$(x_0, y_0) \in K^2$において偏導関数ベクトルの値$\bigl(-f'(x_0),\, 2y_0\bigr)$は$(0, 0)$でない。

**証明.** **(1)** <!--ref:polynomial-rings#thm-26-1|第{n}章 §{n}.4 定理 {n}.1-->[第26章 §26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (2)の一意分解により、$f(X)$が平方因子を持つならあるモニック既約多項式$P(X) \in \mathbb{F}_q[X]$（$\deg P \ge 1$）と多項式$g(X) \in \mathbb{F}_q[X]$を用いて$f(X) = P(X)^2 g(X)$と書ける。ライプニッツ則（<!--ref:finite-fields#lem-27-1|第{n}章 §{n}.1 補題 {n}.1-->[第27章 §27.1 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (2)）より

$$
f'(X) = 2P(X)P'(X)g(X) + P(X)^2 g'(X)
$$

となるため$P(X) \mid f'(X)$かつ$P(X) \mid f(X)$より$P(X) \mid \gcd(f, f')$が成り立ち、$\gcd(f, f') \ne 1$となる。

逆に$\gcd(f, f') \ne 1$とし、$f$と$f'$の共通のモニック既約因子$P(X) \in \mathbb{F}_q[X]$（$\deg P \ge 1$）をとる。$f(X) = P(X)g(X)$とおけば$f'(X) = P'(X)g(X) + P(X)g'(X)$が$P(X)$で割り切れるため、$P(X) \mid P'(X)g(X)$を得る。

ここで$\deg P' < \deg P$なので、もし$P'(X) \ne 0$なら既約性より$P(X) \nmid P'(X)$であり、<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)の素元性から$P(X) \mid g(X)$、すなわち$P(X)^2 \mid f(X)$となる。一方、もし$P'(X) = 0$が起きたなら、$P(X) = \sum_{k=0}^m b_k X^k$（$b_m \ne 0$）の各非零項の指数$k$は標数$p$の倍数でなければならない。するとすべての非零項の指数が$k = p\ell$の形に書け、さらに<!--ref:frobenius-orbits#def-28-1|第{n}章 §{n}.1 定義 {n}.1-->[第28章 §28.1 定義 28.1](./ch28-frobenius-orbits.md#def-28-1)<!--/ref-->・<!--ref:frobenius-orbits#prop-28-1|命題 {n}.1-->[命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref--> (2)より絶対フロベニウス$\varphi_p\colon \mathbb{F}_q \to \mathbb{F}_q$（$c \mapsto c^p$）は全単射ゆえ各係数に対し$c_\ell^p = b_{p\ell}$を満たす$c_\ell \in \mathbb{F}_q$がとれる。二項展開の標数$p$における加法性（<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (3)）から

$$
\begin{aligned}
P(X)
&= \sum_{\ell} c_\ell^p X^{p\ell} \\
&= \left(\sum_{\ell} c_\ell X^\ell\right)^p
\end{aligned}
$$

となり、$p \ge 3$ゆえ$P(X)$が既約であることに反する<!--mn:mn-30-1-->。したがっていずれの場合も$P(X)^2 \mid f(X)$が導かれる。

::: margin mn-30-1 | 標数$p$の有限体の性質 | $P(X)$が既約であることに反する
有限体$\mathbb{F}_q$は「完全体」と呼ばれ、フロベニウス写像$c \mapsto c^p$が全単射になるため、標数$p$でも既約多項式の形式導関数が恒等的に$0$になることはありません。これにより$\mathbb{F}_q[X]$で無平方な多項式$f$は、どの拡大体へ持ち上げても重根を持たなくなります。
:::

**(2)** $\gcd(f, f') = 1$より、<!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (3)（多項式環のベズーの等式）から$A(X)f(X) + B(X)f'(X) = 1$を満たす$A, B \in \mathbb{F}_q[X]$が存在する。任意の拡大体$K \supseteq \mathbb{F}_q$の元$x_0 \in K$を代入すれば$A(x_0)f(x_0) + B(x_0)f'(x_0) = 1 \ne 0$となるため、$f(x_0) = f'(x_0) = 0$は起こり得ない。

さらに点$(x_0, y_0) \in K^2$が$y_0^2 = f(x_0)$を満たすとき、もし偏導関数値が$(-f'(x_0), 2y_0) = (0, 0)$であったとすると、$q$が奇素数冪であるため$2 \ne 0$から$y_0 = 0$、よって$f(x_0) = y_0^2 = 0$かつ$f'(x_0) = 0$となって矛盾する。$\blacksquare$

補題 30.1 により、平面上の**アフィン部分**$C^{\mathrm{aff}}(\mathbb{F}_{q^n}) := \{(x, y) \in \mathbb{F}_{q^n}^2 : y^2 = f(x)\}$はどの点でも滑らかである。では、このアフィン点数$N_n^{\mathrm{aff}} := \#C^{\mathrm{aff}}(\mathbb{F}_{q^n})$だけを数えて母関数

$$
Z^{\mathrm{aff}}(C, u) := \exp\!\left(\sum_{n=1}^\infty \frac{N_n^{\mathrm{aff}}}{n}u^n\right) \qquad \left(\lvert u\rvert < \frac{1}{q}\right)
$$

を作ってよいだろうか。

アフィン点個数から作った$Z^{\mathrm{aff}}(C, u)$も、実は$u$の有理関数になる。すでに<!--ref:frobenius-function-field#thm-29-1|第{n}章 §{n}.1 定理 {n}.1-->[第29章 §29.1 定理 29.1](./ch29-frobenius-and-polynomial-zeta.md#thm-29-1)<!--/ref-->と<!--ref:frobenius-function-field#prop-29-1|§{n}.3 命題 {n}.1-->[§29.3 命題 29.1](./ch29-frobenius-and-polynomial-zeta.md#prop-29-1)<!--/ref-->で見た通り、アフィン直線$\mathbb{A}^1$のゼータ関数も$Z_{\mathbb{F}_q[T]}(u) = \frac{1}{1 - qu}$という有理関数であったが、無限遠点$\infty$の局所因子$(1 - u)^{-1}$を欠くために関数等式が成立しなかった。

曲線$y^2 = f(x)$でも同様に、次節の<!--ref:curve-models-zeta#prop-30-1|§{n}.2 命題 {n}.1-->[§30.2 命題 30.1](#prop-30-1)<!--/ref-->で決定する無限遠点の個数$N_n^\infty$を除いた$Z^{\mathrm{aff}}(C, u)$は、<!--ref:curve-models-zeta#sec-30-3|§{n}.3-->[§30.3](#sec-30-3)<!--/ref-->で定義する滑らかな射影曲線の合同ゼータ関数$Z(C, u)$に無限遠点のオイラー因子の逆数を掛けた$\lvert u\rvert < \frac{1}{q}$における次の式に等しくなる（ここで$a_d$は$f(X)$の最高次係数である）：

$$
Z^{\mathrm{aff}}(C, u)
= \begin{cases}
(1 - u)\,Z(C, u) & (d\text{ が奇数}), \\
(1 - u)^2\,Z(C, u) & \bigl(d\text{ が偶数},\ a_d \in (\mathbb{F}_q^\times)^2\bigr), \\
(1 - u^2)\,Z(C, u) & \bigl(d\text{ が偶数},\ a_d \notin (\mathbb{F}_q^\times)^2\bigr).
\end{cases}
$$

そのため$Z^{\mathrm{aff}}(C, u)$は有理関数ではあっても、滑らかな射影曲線における標準分母$(1 - u)(1 - qu)$や対称な関数等式が崩れてしまう（種数$g = 0$の具体例での崩れ方は<!--ex:curve-models-zeta#exr-30-1|問題 {n}.1-->[問題 30.1](../exercises/ex30.md#exr-30-1)<!--/ex-->で確かめる）。

無限遠点を補う際、**$d \ge 3$における素朴な射影閉包の落とし穴**にも注意しよう。次数$d \ge 3$の場合に射影平面$\mathbb{P}^2$の斉次座標$[X : Y : Z]$へ$x = X/Z,\ y = Y/Z$を代入して$Z^d$を掛けると、斉次方程式

$$
Y^2 Z^{d - 2} = a_d X^d + a_{d - 1} X^{d - 1} Z + \dots + a_0 Z^d
$$

が得られる。$d = 3$（楕円曲線）なら無限遠直線$Z = 0$との交点は$[0 : 1 : 0]$の$1$点だけで、チャート$Y = 1$（$\tilde{x} := X/Y,\ \tilde{z} := Z/Y$）の方程式$\tilde{z} = a_3 \tilde{x}^3 + a_2 \tilde{x}^2\tilde{z} + a_1 \tilde{x}\tilde{z}^2 + a_0 \tilde{z}^3$の原点も非特異だからうまくいく。

ところが$d \ge 4$になると、$Z = 0$との交点は$a_d X^d = 0$よりやはり$[0 : 1 : 0]$の$1$点しか現れない一方、チャート$Y = 1$の方程式$\tilde{z}^{d - 2} - \sum_{j=0}^d a_j \tilde{x}^j \tilde{z}^{d - j} = 0$は$d - 2 \ge 2$かつ$d \ge 4$ゆえ全項の次数が$2$以上となり、原点$(\tilde{x}, \tilde{z}) = (0, 0)$で両偏導関数が同時に$0$になる特異点を持つ。たとえば$d = 4$の曲線$y^2 = x^4 + 1$では、$x \ne 0$上の代数的な変数変換$w = 1/x,\ z = y/x^2$を施すと$z^2 = 1 + w^4$となり、$w = 0$に対して$z^2 = 1$から$2$個の非特異点$(w, z) = (0, +1)$および$(0, -1)$が現れるにもかかわらず、素朴な$\mathbb{P}^2$閉包はそれらを単一の特異点$[0 : 1 : 0]$へ潰してしまう<!--mn:mn-30-2-->。

::: margin mn-30-2 | 重み付き座標変換の意味 | 単一の特異点$[0 : 1 : 0]$へ潰してしまう
$\mathbb{P}^2$の標準斉次化は$x$と$y$を同じ次数$1$の座標で扱いますが、$y^2 = f(x)$（$d = \deg f$）では$y^2$と$x^d$が釣り合うため、$y$に重み$m = \lceil d/2\rceil$を与えた変換$w = x^{-1},\ z = y x^{-m}$が自然な無限遠チャートを与えます。
:::

$d \ge 4$で生じるこの無限遠の特異点を避け、すべての次数$d \ge 1$を統一的に扱うため、私たちは$\mathbb{P}^2$の素朴な閉包を使わず、$x \ne 0$の上で貼り合わせた**$2$枚の非特異チャートからなる滑らかな射影モデル**を直接定義する。なお、$y^2 = f(x)$（$f$は無平方非定数多項式）の形の曲線は一般の種数$g \in \mathbb{Z}_{\ge 0}$を含む総称として**二重被覆**（double cover）と呼ばれ、通常、**超楕円曲線**（hyperelliptic curve）という語は種数$g \ge 2$（$d \ge 5$）の場合を指し、$g = 0, 1$と区別する。とくに$d = 3$のときは唯一の無限遠の有理点を原点に選ぶと楕円曲線になる。

<a id="def-30-1"></a>
> **定義 30.1（二重被覆の滑らかな射影モデル・種数・有理点個数）**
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
>    曲線$C$の$\mathbb{F}_{q^n}$-有理点集合を、$U_0$上の$C^{\mathrm{aff}}(\mathbb{F}_{q^n})$と$U_\infty$の$w = 0$上の$C^\infty(\mathbb{F}_{q^n})$の非交和$C(\mathbb{F}_{q^n}) := C^{\mathrm{aff}}(\mathbb{F}_{q^n}) \sqcup C^\infty(\mathbb{F}_{q^n})$と定め、それぞれの個数を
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

ここで$2$枚のチャート$U_0\colon y^2 = f(x)$と$U_\infty\colon z^2 = \widetilde{f}(w)$の貼り合わせが、$U_0$を稠密な開部分として含む**滑らかな射影モデル**$C/\mathbb{F}_q$を与え、定義 30.1 の$g = \bigl\lfloor\frac{d - 1}{2}\bigr\rfloor$がその**種数**（genus）に一致することは、代数幾何学の外部の事実として**ビョルン・プーネン**（Bjorn Poonen）の講義録[`[Poo06]`](../references/bibliography.md#bib-poo06) §2.8.1 から引用する（一般の非特異射影曲線やスキーム論での定式化との対応は<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.3で整理する）。

さらに次章の<!--ref:congruence-zeta#sec-31-1|第{n}章 §{n}.1-->[第31章 §31.1](./ch31-congruence-zeta-and-weil-rh.md#sec-31-1)<!--/ref-->で参照する外部定理[`[Han96]`](../references/bibliography.md#bib-han96) Theorem 2.4 は「滑らかな射影**幾何学的既約**曲線」を前提とするため、定義 30.1 の曲線$C$が幾何学的既約（$\mathbb{F}_q$の任意の拡大体$K \supseteq \mathbb{F}_q$上でも、したがって代数閉包上でも既約）であることをここで確かめておこう。

任意の拡大体$K \supseteq \mathbb{F}_q$をとり、<!--ref:finite-fields#lem-27-1|第{n}章 §{n}.1 補題 {n}.1-->[第27章 §27.1 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (1)により多項式$f(X) \in K[X]$の$K$上の分解体$L \supseteq K$をとる。$d = \deg f \ge 1$ゆえ$f(X)$は$L$内に根$\gamma_1 \in L$を持ち、<!--ref:curve-models-zeta#lem-30-1|補題 {n}.1-->[補題 30.1](#lem-30-1)<!--/ref--> (2)のベズー関係式$A(\gamma_1)f(\gamma_1) + B(\gamma_1)f'(\gamma_1) = 1$より$f'(\gamma_1) \ne 0$である。したがって<!--ref:finite-fields#lem-27-1|第{n}章 §{n}.1 補題 {n}.1-->[第27章 §27.1 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (2)により$\gamma_1$は$f(X)$の単純根（$L[X]$の一意分解における因子$X - \gamma_1$の指数が$\nu_{X - \gamma_1}(f) = 1$）である。

もし有理関数体$L(X)$内で$f(X) = \bigl(u(X)/v(X)\bigr)^2$（$u, v \in L[X],\ v \ne 0$）と書けたとすると、多項式環$L[X]$で$v(X)^2 f(X) = u(X)^2$が成り立つ。<!--ref:polynomial-rings#thm-26-1|第{n}章 §{n}.4 定理 {n}.1-->[第26章 §26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (2)の付値$\nu_{X - \gamma_1}$を比較すると、左辺は$2\nu_{X - \gamma_1}(v) + 1$（奇数）、右辺は$2\nu_{X - \gamma_1}(u)$（偶数）となって矛盾する。ゆえに$f(X)$は$L(X)$内で平方元ではなく、$Y$の$2$次多項式$Y^2 - f(X) \in L(X)[Y]$は$L(X)$に根を持たないため、<!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)により$L(X)[Y]$で既約である。

さらに$Y^2 - f(X)$は$Y$についてモニックであるから、$2$変数多項式環$L[X, Y] = (L[X])[Y]$で$Y^2 - f(X) = G(X, Y)H(X, Y)$と分解したとする。$L(X)[Y]$での既約性より一方（たとえば$G$）は$Y$の次数が$0$、すなわち$G(X, Y) = g_0(X) \in L[X]$でなければならず、$Y^2$の係数を比べると$1 = g_0(X) h_2(X)$となるため<!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (1)により$g_0 \in (L[X])^\times = L^\times$（非零定数）に確定する。よって$Y^2 - f(X)$は$L[X, Y]$で既約（したがって部分環$K[X, Y]$でも既約）であり、任意の拡大体$K \supseteq \mathbb{F}_q$上で$U_0$は既約、ゆえに滑らかな射影モデル$C$は幾何学的既約である。

こうして$2$枚の座標の定義と幾何学的既約性が揃った。次節では無限遠点$w = 0$の近傍の非特異性と無限遠有理点の個数を決定する。

---

<a id="sec-30-2"></a>
## §30.2 無限遠点の個数と種数

::: prereq
### 多項式の次数公式と有限体の乗法群の巡回性 | <!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:finite-fields#lem-27-2|第{n}章 §{n}.2 補題 {n}.2-->[第27章 §27.2 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref-->
多項式の積の次数公式、および拡大体$\mathbb{F}_{q^n}$の乗法群$\mathbb{F}_{q^n}^\times$が位数$q^n - 1$の巡回群であること。

### アフィン曲線の非特異性と二重被覆の2枚チャートモデル | <!--ref:curve-models-zeta#lem-30-1|§{n}.1 補題 {n}.1-->[§30.1 補題 30.1](#lem-30-1)<!--/ref-->・<!--ref:curve-models-zeta#def-30-1|定義 {n}.1-->[定義 30.1](#def-30-1)<!--/ref-->
無平方多項式の非特異性、および反転多項式$\widetilde{f}(W) = W^{2m}f(W^{-1})$による無限遠チャート$U_\infty$と$N_n = N_n^{\mathrm{aff}} + N_n^\infty$の定義。
:::

<!--ref:curve-models-zeta#def-30-1|§{n}.1 定義 {n}.1-->[§30.1 定義 30.1](#def-30-1)<!--/ref-->で構成した$2$枚のチャート$U_0, U_\infty$の貼り合わせは、とくに$d \ge 4$において射影平面$\mathbb{P}^2$の通常の平面射影閉包$Y^2 Z^{d - 2} = \sum_{j=0}^d a_j X^j Z^{d - j}$が無限遠点$[0 : 1 : 0]$に特異点を持つ場合に対し、重み$m = \lceil d/2\rceil$の座標変換で無限遠をほぐした非特異モデルを与えている（$d = 1, 2, 3$では通常の平面射影閉包自体がすでに非特異である）。任意の$d \ge 1$に対してこの貼り合わせが滑らかな射影モデル$C/\mathbb{F}_q$を与えるという事実と、$g = \lfloor(d - 1)/2\rfloor$がその**種数**であるという同定は、すでに触れた通り[`[Poo06]`](../references/bibliography.md#bib-poo06) §2.8.1 からの外部入力として用いる（この種数$g$が、次章<!--ch:congruence-zeta-->[第31章](./ch31-congruence-zeta-and-weil-rh.md)<!--/ch-->で合同ゼータ関数の分子次数$2g$と誤差評価の係数$2g$を決定することになる）。

ここでは$w = 0$における無限遠チャート$U_\infty$の非特異性と、$\mathbb{F}_{q^n}$-有理な無限遠点の個数$N_n^\infty$が$d = \deg f$の偶奇・最高次係数$a_d$の平方性・拡大次数$n$だけで$0, 1, 2$のいずれかに決まることを初等的に証明しよう。

<a id="prop-30-1"></a>
> **命題 30.1（無限遠チャートの非特異性と無限遠有理点個数$N_n^\infty$の決定）**
> <!--ref:curve-models-zeta#def-30-1|§{n}.1 定義 {n}.1-->[§30.1 定義 30.1](#def-30-1)<!--/ref-->の曲線$C$に対して、次が成り立つ。
>
> 1. **無限遠チャートの無平方性と非特異性**
>    $w \ne 0$の上で$z^2 = \widetilde{f}(w)$は$y^2 = f(x)$と同値であり、かつ$U_\infty$を定める方程式$\widetilde{F}(w, z) := z^2 - \widetilde{f}(w) = 0$は任意の$n \in \mathbb{N}$とすべての点$(0, z_0) \in C^\infty(\mathbb{F}_{q^n})$において非特異（偏導関数ベクトル$\bigl(-\widetilde{f}'(0),\, 2z_0\bigr) \ne (0, 0)$）である。さらに$\widetilde{f}(W)$自身も$\mathbb{F}_q[W]$で無平方である。
> 2. **無限遠有理点個数$N_n^\infty$の分類**
>    すべての$n \in \mathbb{N}$に対して、$N_n^\infty \in \{0, 1, 2\}$は次の通りに定まる：
>    - **$d$が奇数のとき**
>      $2m = d + 1$であり、$N_n^\infty = 1$（点$(0, 0)$ただ$1$個）。
>    - **$d$が偶数かつ$a_d \in (\mathbb{F}_q^\times)^2$のとき**
>      $2m = d$かつ$a_d$は$\mathbb{F}_q^\times$の平方元であり、$N_n^\infty = 2$。
>    - **$d$が偶数かつ$a_d \notin (\mathbb{F}_q^\times)^2$のとき**
>      $2m = d$かつ$a_d$は$\mathbb{F}_q^\times$の非平方元であり、$N_n^\infty = 1 + (-1)^n$（すなわち$n$が奇数なら$N_n^\infty = 0$、$n$が偶数なら$N_n^\infty = 2$）。

**証明.** **(1)** $w \ne 0$のとき$x = w^{-1},\ y = z w^{-m}$を$y^2 = f(x)$に代入すると$z^2 w^{-2m} = f(w^{-1})$すなわち$z^2 = w^{2m} f(w^{-1}) = \widetilde{f}(w)$となり、逆に$z^2 = \widetilde{f}(w)$に$w = x^{-1},\ z = y x^{-m}$を戻せば$y^2 = f(x)$が復元される。

また$\widetilde{f}(W)$について、$d$が奇数なら$j = d$の項$a_d W \ne 0$が現れ、$d \ge 2$が偶数なら$f$の無平方性より$f(X) \ne a_d X^d$ゆえある$0 \le j < d$で$a_j W^{d - j} \ne 0$が現れるため、$1 \le \deg\widetilde{f} \le 2m$が成り立つ。もし$\widetilde{f}(W)$が平方因子を持つならば、多項式$h, r \in \mathbb{F}_q[W]$（$\deg h \ge 1$）を用いて$\widetilde{f}(W) = h(W)^2 r(W)$と書ける。まず<!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (1)の次数公式から$2\deg h + \deg r = \deg \widetilde{f} \le 2m$より$\deg r \le 2m - 2\deg h$が成り立つ。次に、もし$W \mid h(W)$なら$W^2 \mid \widetilde{f}(W)$となるが、$d$が偶数なら$\widetilde{f}(0) = a_d \ne 0$、$d$が奇数なら$\widetilde{f}(W) = a_d W + a_{d-1}W^2 + \dots$より$\widetilde{f}'(0) = a_d \ne 0$であるため不可能である。したがって$h(0) \ne 0$でなければならない。そこで

$$
\begin{aligned}
\widetilde{h}(X) &:= X^{\deg h} h(X^{-1}), \\
\widetilde{r}(X) &:= X^{2m - 2\deg h} r(X^{-1})
\end{aligned}
$$

とおくと、$\deg r \le 2m - 2\deg h$より$\widetilde{r}(X)$に負べきは現れず$\widetilde{h}, \widetilde{r} \in \mathbb{F}_q[X]$となり、さらに$h(0) \ne 0$ゆえ$\deg\widetilde{h} = \deg h \ge 1$である。ところが反転公式$X^{2m}\widetilde{f}(X^{-1}) = f(X)$より$\mathbb{F}_q[X]$内で$f(X) = \widetilde{h}(X)^2 \widetilde{r}(X)$が成り立ち、$f$の無平方性に矛盾する。ゆえに$\widetilde{f}(W)$も無平方であり、<!--ref:curve-models-zeta#lem-30-1|§{n}.1 補題 {n}.1-->[§30.1 補題 30.1](#lem-30-1)<!--/ref--> (2)より$U_\infty$も全点で非特異である。

**(2)** $d$が奇数のとき、$2m - d = 1$より$\widetilde{f}(0) = 0$であるから、$z^2 = \widetilde{f}(0) = 0$の解は$z = 0$のみとなり、$N_n^\infty = 1$がすべての$n \ge 1$で成り立つ。

$d$が偶数のとき、$2m - d = 0$より$\widetilde{f}(0) = a_d \in \mathbb{F}_q^\times$であり、方程式$z^2 = a_d$の$\mathbb{F}_{q^n}$上の解の個数は$a_d$が$\mathbb{F}_{q^n}^\times$の平方元であれば$2$個（$(z - z_0)(z + z_0) = 0$かつ$q$奇数ゆえ$z_0 \ne -z_0$で$\pm z_0$の$2$個）、非平方元であれば$0$個となる。<!--ref:finite-fields#lem-27-2|第{n}章 §{n}.2 補題 {n}.2-->[第27章 §27.2 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref--> (1), (2)より乗法群$\mathbb{F}_{q^n}^\times$は位数$q^n - 1$（偶数）の巡回群であるため、生成元$\gamma$をとれば$a_d = \gamma^k$が平方元であることは$k$が偶数であることと同値であり、それは$\bigl(\gamma^k\bigr)^{(q^n - 1)/2} = 1$と同値である（非平方元なら$\gamma^{k(q^n - 1)/2} = -1$）。

このべき乗を$\mathbb{F}_q^\times$での値$a_d^{(q - 1)/2} \in \{\pm 1\}$と結びつけるため、指数を等比級数で分解する：

$$
\frac{q^n - 1}{2} = \frac{q - 1}{2}\bigl(1 + q + q^2 + \dots + q^{n - 1}\bigr).
$$

よって

$$
a_d^{(q^n - 1)/2} = \Bigl(a_d^{(q - 1)/2}\Bigr)^{1 + q + \dots + q^{n - 1}}
$$

が成り立つ。$q$は奇数なので各$q^j \equiv 1 \pmod 2$であり、指数の和は$1 + q + \dots + q^{n - 1} \equiv n \pmod 2$を満たす。したがって$a_d \in (\mathbb{F}_q^\times)^2$なら$a_d^{(q - 1)/2} = 1$ゆえ全$n \ge 1$で$a_d^{(q^n - 1)/2} = 1^n = 1$（すなわち$N_n^\infty = 2$）、一方$a_d \notin (\mathbb{F}_q^\times)^2$なら$a_d^{(q - 1)/2} = -1$ゆえ$a_d^{(q^n - 1)/2} = (-1)^n$（すなわち$N_n^\infty = 1 + (-1)^n$）となる。$\blacksquare$

後の検算で参照できるよう、命題 30.1 の結論を表に整理しておく。

<a id="table-30-1"></a>

**表 <!--chnum:curve-models-zeta-->30<!--/chnum-->.1　無限遠有理点個数$N_n^\infty$の分類**

| $\deg f = d$ の偶奇 | 最高次係数$a_d$ | $2m$（反転次数） | $\widetilde{f}(0)$ | $N_n^\infty$（$n \in \mathbb{N}$） |
| :--- | :--- | :--- | :--- | :--- |
| 奇数（$d = 2g + 1$） | 任意（$a_d \ne 0$） | $d + 1 = 2g + 2$ | $0$ | 常に$1$ |
| 偶数（$d = 2g + 2$） | $a_d \in (\mathbb{F}_q^\times)^2$ | $d = 2g + 2$ | $a_d$ | 常に$2$ |
| 偶数（$d = 2g + 2$） | $a_d \notin (\mathbb{F}_q^\times)^2$ | $d = 2g + 2$ | $a_d$ | $n$が奇数で$0$、$n$が偶数で$2$ |

<!--ref:curve-models-zeta#table-30-1|表 {n}.1-->[表 30.1](#table-30-1)<!--/ref-->が示す通り、同じ種数$g = 1$であっても$d = 3$（奇数）では常に$N_n^\infty = 1$であるのに対し、$d = 4$（偶数）では$a_d$の平方性と拡大次数$n$の偶奇によって$N_n^\infty$が$0$個から$2$個へ切り替わる。また$2$枚のチャート$U_0, U_\infty$は$x \ne 0 \leftrightarrow w \ne 0$の上で$1$対$1$に重なり合っているため、射影モデル全体の有理点個数は重複分を差し引いて

$$
\begin{aligned}
N_n
&= \#U_0(\mathbb{F}_{q^n}) + \#U_\infty(\mathbb{F}_{q^n})
   - \#\bigl\{(w, z) \in U_\infty(\mathbb{F}_{q^n}) : w \ne 0\bigr\} \\
&= N_n^{\mathrm{aff}} + N_n^\infty
\end{aligned}
$$

として求められる（$\mathbb{F}_5$上の$y^2 = 2(x^4 - 1)$における非特異性と$n = 1, 2$での無限遠点個数の変化は<!--ex:curve-models-zeta#exr-30-2|問題 {n}.2-->[問題 30.2](../exercises/ex30.md#exr-30-2)<!--/ex-->で扱う）。

---

<a id="sec-30-3"></a>
## §30.3 有理点の数え上げと合同ゼータ

::: prereq
### 複素指数関数と複素べき | <!--ref:complex-powers#def-5-3|第{n}章 §{n}.3 定義 {n}.3-->[第5章 §5.3 定義 5.3](./ch05-holomorphic-and-complex-powers.md#def-5-3)<!--/ref-->・<!--ref:complex-powers#def-5-5|§{n}.4 定義 {n}.5-->[§5.4 定義 5.5](./ch05-holomorphic-and-complex-powers.md#def-5-5)<!--/ref-->・<!--ref:complex-powers#prop-5-3|命題 {n}.3-->[命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref-->
整関数$\exp(z)$の定義、および正底の複素べき$q^{-s} = \exp(-s\log q)$とその絶対値$\lvert q^{-s}\rvert = q^{-\operatorname{Re}(s)}$。

### 低次既約判定・既約多項式による拡大体と乗法群の巡回性 | <!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:polynomial-rings#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref-->・<!--ref:finite-fields#lem-27-2|第{n}章 §{n}.2 補題 {n}.2-->[第27章 §27.2 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref-->
$2$次・$3$次既約判定と商環による$2$次拡大体構成、および有限体$\mathbb{F}_{q^n}^\times$の巡回性。

### フロベニウス写像・軌道と射影直線のゼータ関数 | <!--ref:frobenius-orbits#def-28-1|第{n}章 §{n}.1 定義 {n}.1-->[第28章 §28.1 定義 28.1](./ch28-frobenius-orbits.md#def-28-1)<!--/ref-->・<!--ref:frobenius-orbits#thm-28-1|§{n}.2 定理 {n}.1-->[§28.2 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref-->・<!--ref:frobenius-function-field#prop-29-1|第{n}章 §{n}.3 命題 {n}.1-->[第29章 §29.3 命題 29.1](./ch29-frobenius-and-polynomial-zeta.md#prop-29-1)<!--/ref-->
$\mathrm{Frob}_q(x) = x^q$の作用、既約多項式の拡大体での根、および射影直線$\mathbb{P}^1$のゼータ関数表示。

### 二重被覆の射影モデルと無限遠点個数 | <!--ref:curve-models-zeta#lem-30-1|§{n}.1 補題 {n}.1-->[§30.1 補題 30.1](#lem-30-1)<!--/ref-->・<!--ref:curve-models-zeta#def-30-1|定義 {n}.1-->[定義 30.1](#def-30-1)<!--/ref-->・<!--ref:curve-models-zeta#prop-30-1|§{n}.2 命題 {n}.1-->[§30.2 命題 30.1](#prop-30-1)<!--/ref-->
アフィン曲線の無平方性・非特異性、滑らかな射影モデル$C$の有理点集合、および無限遠点数$N_n^\infty$の分類。
:::

<!--ref:curve-models-zeta#def-30-1|§{n}.1 定義 {n}.1-->[§30.1 定義 30.1](#def-30-1)<!--/ref-->と<!--ref:curve-models-zeta#prop-30-1|§{n}.2 命題 {n}.1-->[§30.2 命題 30.1](#prop-30-1)<!--/ref-->で確立した滑らかな射影モデルの上で、小さな具体例の有理点個数$N_n$を実際に手で数えてみよう。

### 具体例1（種数$g = 0$）：射影直線$\mathbb{P}^1$と$1$次モデル$y^2 = a_1 x + a_0$

<!--ref:frobenius-function-field#prop-29-1|第{n}章 §{n}.3 命題 {n}.1-->[第29章 §29.3 命題 29.1](./ch29-frobenius-and-polynomial-zeta.md#prop-29-1)<!--/ref-->で扱った射影直線$\mathbb{P}^1$では、$\mathbb{P}^1(\mathbb{F}_{q^n}) = \mathbb{F}_{q^n} \sqcup \{\infty\}$より$N_n = q^n + 1$である。<!--ref:curve-models-zeta#def-30-1|§{n}.1 定義 {n}.1-->[§30.1 定義 30.1](#def-30-1)<!--/ref-->で$d = 1$（$g = 0$）の放物線モデル$y^2 = a_1 x + a_0$（$a_1 \ne 0$）をとると、各$y \in \mathbb{F}_{q^n}$に対して$x = a_1^{-1}(y^2 - a_0)$がただ$1$通り定まるため$N_n^{\mathrm{aff}} = q^n$となる。さらに<!--ref:curve-models-zeta#prop-30-1|§{n}.2 命題 {n}.1-->[§30.2 命題 30.1](#prop-30-1)<!--/ref-->より$N_n^\infty = 1$であるから、やはり$N_n = q^n + 1$に一致する（$d = 2,\ g = 0$の$2$次曲線で$N_n^{\mathrm{aff}}$と$N_n^\infty$が相殺して常に$N_n = q^n + 1$となる機構は<!--ex:curve-models-zeta#exr-30-1|問題 {n}.1-->[問題 30.1](../exercises/ex30.md#exr-30-1)<!--/ex-->で確かめる）。

### 具体例2（種数$g = 1$）：$\mathbb{F}_5$上の楕円曲線$E\colon y^2 = x^3 + x + 1$の$N_1$と$N_2$

次に種数$g = 1$の代表例として、$q = 5$上の楕円曲線

$$
\begin{aligned}
E &\colon y^2 = f(x), \\
f(x) &:= x^3 + x + 1 \in \mathbb{F}_5[x]
\end{aligned}
$$

上の点個数$N_1 = \#E(\mathbb{F}_5)$と$N_2 = \#E(\mathbb{F}_{25})$を、一般理論を使わずに直接数え上げよう。まず$f'(x) = 3x^2 + 1$であり、$\mathbb{F}_5[x]$で$f(x) - 2x f'(x) = -x + 1$となる。ここで$f'(1) = 4 \ne 0$ゆえ$\gcd(f, f') = 1$であり、<!--ref:curve-models-zeta#lem-30-1|§{n}.1 補題 {n}.1-->[§30.1 補題 30.1](#lem-30-1)<!--/ref-->より$f$は無平方である。また$d = 3$は奇数なので$g = 1$、<!--ref:curve-models-zeta#prop-30-1|§{n}.2 命題 {n}.1-->[§30.2 命題 30.1](#prop-30-1)<!--/ref-->よりすべての$n \ge 1$で$N_n^\infty = 1$である。

**1. $\mathbb{F}_5$上の直接計数（$N_1 = 9$）**

$\mathbb{F}_5 = \{0, 1, 2, 3, 4\}$で平方を計算すると$0^2 = 0,\ (\pm 1)^2 = 1,\ (\pm 2)^2 = 4$である。したがって$0$の平方根は$y = 0$の$1$個、非零平方元$(\mathbb{F}_5^\times)^2 = \{1, 4\}$に対しては解$y$が$2$個、非平方元$\{2, 3\}$に対しては解$y$が$0$個となる。各$x \in \mathbb{F}_5$について$f(x) = x^3 + x + 1 \bmod 5$を計算すると次の表を得る。

<a id="table-30-2"></a>

**表 <!--chnum:curve-models-zeta-->30<!--/chnum-->.2　$\mathbb{F}_5$上の$y^2 = x^3 + x + 1$のアフィン有理点**

| $x \in \mathbb{F}_5$ | $x^3 + x + 1 \bmod 5$ | $y^2 = f(x)$の解 | 解の個数 |
| :--- | :--- | :--- | :--- |
| $0$ | $1$ | $y = 1, 4$ | $2$ |
| $1$ | $3$ | なし | $0$ |
| $2$ | $8 + 2 + 1 = 11 \equiv 1$ | $y = 1, 4$ | $2$ |
| $3$ | $27 + 3 + 1 = 31 \equiv 1$ | $y = 1, 4$ | $2$ |
| $4$ | $64 + 4 + 1 = 69 \equiv 4$ | $y = 2, 3$ | $2$ |

アフィン点の合計は$N_1^{\mathrm{aff}} = 2 + 0 + 2 + 2 + 2 = 8$であり、無限遠点$N_1^\infty = 1$を加えて**$N_1 = 9$**を得る。

**2. $\mathbb{F}_{25} = \mathbb{F}_5(\theta)$（$\theta^2 = 2$）上の直接計数（$N_2 = 27$）**

続いて$2$次拡大体$\mathbb{F}_{25}$を構成して$N_2$を数えよう。後の複素変数$u$との混同を避けるため、生成元は$\theta$と記す。$2 \in \mathbb{F}_5^\times$は非平方元なので$T^2 - 2 \in \mathbb{F}_5[T]$は既約（<!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)）であり、<!--ref:polynomial-rings#thm-26-1|第{n}章 §{n}.4 定理 {n}.1-->[第26章 §26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)により$\mathbb{F}_{25} = \mathbb{F}_5[T]/(T^2 - 2) = \{a + b\theta : a, b \in \mathbb{F}_5\}$（$\theta^2 = 2$）が体になる。この体の上のフロベニウス写像（<!--ref:frobenius-orbits#def-28-1|第{n}章 §{n}.1 定義 {n}.1-->[第28章 §28.1 定義 28.1](./ch28-frobenius-orbits.md#def-28-1)<!--/ref-->）は、$\theta^5 = (\theta^2)^2 \theta = 4\theta = -\theta$より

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

次に$\xi \in \mathbb{F}_{25}^\times$（$\mathrm{N}(\xi) \ne 0$）を考える。巡回群$\mathbb{F}_{25}^\times$（位数$24$、<!--ref:finite-fields#lem-27-2|第{n}章 補題 {n}.2-->[第27章 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref-->）において、$\xi$が$(\mathbb{F}_{25}^\times)^2$に属することは$\xi^{12} = 1$と同値である。$\xi^{12} = (\xi^6)^2 = \bigl(\mathrm{N}(\xi)\bigr)^2$なので、

$$
\begin{aligned}
\xi \in (\mathbb{F}_{25}^\times)^2
&\iff \bigl(\mathrm{N}(\xi)\bigr)^2 = 1 \\
&\iff \mathrm{N}(\xi) \in \{1, 4\}
\end{aligned}
$$

となる（逆に$\mathrm{N}(\xi) \in \{2, 3\}$なら解なし）。さらに共役対$x = a \pm b\theta$（$b \ne 0$の$20$個）に対しては$f(a - b\theta) = \bigl(f(a + b\theta)\bigr)^5$ゆえ$\mathrm{N}\bigl(f(a - b\theta)\bigr) = \mathrm{N}\bigl(f(a + b\theta)\bigr)$が成り立ち、$10$組の共役対にまとめて平方判定できる<!--mn:mn-30-3-->。

::: margin mn-30-3 | ノルムによる平方判定 | $10$組の共役対にまとめて平方判定できる
$\mathbb{F}_{25}$で直接$2$乗表を作る代わりに、ノルム$\mathrm{N}(\xi) = A^2 - 2B^2$で$\mathbb{F}_5$へ降ろすことで、$\xi = 0$（$\mathrm{N} = 0$）を分けたのち$\mathbb{F}_5^\times$の平方元判定「$A^2 - 2B^2 \in \{1, 4\}$」へ帰着できます。共役対$a \pm b\theta$は同じノルムを持つため、検査回数も半分になります。
:::

まず$x \in \mathbb{F}_5$（$b = 0$の$5$個）では、<!--ref:curve-models-zeta#table-30-2|表 {n}.2-->[表 30.2](#table-30-2)<!--/ref-->より$f(x) \in \{1, 3, 4\} \subset \mathbb{F}_5^\times$であり、任意の$c \in \mathbb{F}_5^\times$は$\mathrm{N}(c) = c^2 \in \{1, 4\}$を満たす（$\mathbb{F}_5$では非平方元だった$3$も$\mathbb{F}_{25}$では$(2\theta)^2 = 4 \cdot 2 = 3$と平方元になる）。よって$x \in \mathbb{F}_5$からは各$x$につき$2$個ずつ、計$5 \times 2 = 10$個の点が得られる。

次に$x = a + b\theta$（$b \ne 0$）について$f(x)$を展開しよう。$(a + b\theta)^3 = (a^3 + 6ab^2) + b(3a^2 + 2b^2)\theta$を$\bmod\, 5$で整理し、基底$1, \theta$に関する定数項$A$と$\theta$の係数$B$を抜き出すと、

$$
\begin{aligned}
f(a + b\theta)
&= \bigl(a^3 + a(b^2 + 1) + 1\bigr) \\
&\quad + b(3a^2 + 2b^2 + 1)\theta
\end{aligned}
$$

となる。$b = \pm 1$（$b^2 = 1$より定数項$A = a^3 + 2a + 1$、$\theta$の係数$B = \pm 3(a^2 + 1)$）と$b = \pm 2$（$b^2 = 4$より定数項$A = a^3 + 1$、$\theta$の係数$B = \pm 2(3a^2 + 9) = \pm(a^2 - 2)$、$\bmod\, 5$で計算）を求めると次の表を得る。

<a id="table-30-3"></a>

**表 <!--chnum:curve-models-zeta-->30<!--/chnum-->.3　$\mathbb{F}_{25} \setminus \mathbb{F}_5$の共役対における$f(a + b\theta) = A + B\theta$とノルム**

| $a \in \mathbb{F}_5$ | $b = \pm 1$ の $A + B\theta$ | $\mathrm{N} = A^2 - 2B^2 \bmod 5$ | $b = \pm 2$ の $A + B\theta$ | $\mathrm{N} = A^2 - 2B^2 \bmod 5$ |
| :--- | :--- | :--- | :--- | :--- |
| $0$ | $1 \pm 3\theta$ | $1 - 18 \equiv 3$（不可） | $1 \pm 3\theta$ | $1 - 18 \equiv 3$（不可） |
| $1$ | $4 \pm \theta$ | $16 - 2 \equiv 4$（可：計$4$点） | $2 \pm 4\theta$ | $4 - 32 \equiv 2$（不可） |
| $2$ | $3 \pm 0\theta$ | $9 \equiv 4$（可：計$4$点） | $4 \pm 2\theta$ | $16 - 8 \equiv 3$（不可） |
| $3$ | $4 \pm 0\theta$ | $16 \equiv 1$（可：計$4$点） | $3 \pm 2\theta$ | $9 - 8 \equiv 1$（可：計$4$点） |
| $4$ | $3 \pm \theta$ | $9 - 2 \equiv 2$（不可） | $0 \pm 4\theta$ | $0 - 32 \equiv 3$（不可） |

<!--ref:curve-models-zeta#table-30-2|表 {n}.2-->[表 30.2](#table-30-2)<!--/ref-->より$f$は$\mathbb{F}_5$に根を持たない$3$次既約多項式（<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)）であり、<!--ref:frobenius-orbits#thm-28-1|第{n}章 §{n}.2 定理 {n}.1-->[第28章 §28.2 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref--> (3), (4)から$\mathbb{F}_{25}$にも根を持たないため、実際<!--ref:curve-models-zeta#table-30-3|表 {n}.3-->[表 30.3](#table-30-3)<!--/ref-->で$b \ne 0$において$\mathrm{N} = 0$は一度も現れなかった。同表より$b = \pm 1$から$3 \times 4 = 12$点、$b = \pm 2$から$1 \times 4 = 4$点が得られ、$b = 0$の$10$点と合わせて$N_2^{\mathrm{aff}} = 10 + 12 + 4 = 26$となる。無限遠点$N_2^\infty = 1$を加えれば、独立した直接計算によって**$N_2 = 27$**が定まる。

では、このようにして得られる数列$\{N_n\}_{n=1}^\infty$をすべて束ねて複素解析の土俵に載せる装置、すなわち**合同ゼータ関数**を定義しよう。これ以降の議論では、$u$は複素変数として用いる。なお無限遠素点を含めた代数関数体のゼータ関数の歴史的定式化は、1931年の**フリードリヒ・カール・シュミット**（Friedrich Karl Schmidt）に遡る（[`[Roq03]`](../references/bibliography.md#bib-roq03) §5.2.2）。

<a id="def-30-2"></a>
> **定義 30.2（合同ゼータ関数$Z(C, u)$および$\zeta_C(s)$）**
> <!--ref:curve-models-zeta#def-30-1|§{n}.1 定義 {n}.1-->[§30.1 定義 30.1](#def-30-1)<!--/ref-->の曲線$C$およびその有理点個数$N_n = \#C(\mathbb{F}_{q^n})$（$n \in \mathbb{N}$）に対して、開円板$\lvert u\rvert < \frac{1}{q}$上の複素変数$u$の関数として**合同ゼータ関数**（congruence zeta function）を
>
> $$
> Z(C, u) := \exp\!\left(\sum_{n=1}^\infty \frac{N_n}{n} u^n\right) \qquad \left(\lvert u\rvert < \frac{1}{q}\right)
> $$
>
> により定義する（級数の収束は<!--ref:curve-models-zeta#lem-30-2|§{n}.4 補題 {n}.2-->[§30.4 補題 30.2](#lem-30-2)<!--/ref--> (1)で証明する）。また開半平面$\operatorname{Re}(s) > 1$上の複素変数$s$に対し、$u = q^{-s} = \exp(-s\log q)$（このとき<!--ref:complex-powers#prop-5-3|第{n}章 §{n}.4 命題 {n}.3-->[第5章 §5.4 命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref--> (3)より$0 < \lvert u\rvert = q^{-\operatorname{Re}(s)} < \frac{1}{q}$）と置いて
>
> $$
> \zeta_C(s) := Z(C, q^{-s}) \qquad \bigl(\operatorname{Re}(s) > 1\bigr)
> $$
>
> と定める。

次節の<!--ref:curve-models-zeta#lem-30-2|§{n}.4 補題 {n}.2-->[§30.4 補題 30.2](#lem-30-2)<!--/ref--> (1)で証明する通り、級数$\sum_{n=1}^\infty \frac{N_n}{n} u^n$は開円板$D(0, \frac{1}{q})$（$s$変数では開半平面$\operatorname{Re}(s) > 1$）上で絶対かつ広義一様に収束するため、$Z(C, u)$は$D(0, \frac{1}{q})$上の正則関数として確定する。

具体例2の楕円曲線$E/\mathbb{F}_5$で求めた$N_1 = 9,\ N_2 = 27$を定義 30.2 へ代入して、$\lvert u\rvert < \frac{1}{5}$での$u^2$までのべき級数展開を手で計算してみよう（収束とべき級数展開の正当化は次節の補題 30.2 で与える）。$\exp(w) = 1 + w + \frac{w^2}{2!} + \cdots$を用いると、

$$
\begin{aligned}
Z(E, u)
&= \exp\!\left(9u + \frac{27}{2}u^2 + \cdots\right) \\
&= 1 + \left(9u + \frac{27}{2}u^2 + \cdots\right) + \frac{1}{2}(9u + \cdots)^2 + \cdots \\
&= 1 + 9u + \frac{27 + 81}{2}u^2 + \cdots \\
&= 1 + 9u + 54u^2 + \cdots
\end{aligned}
$$

となる。ここで不思議な現象が起きている。指数の中には$\frac{1}{n}$という分数が掛かり、さらに$\exp$の展開には$\frac{1}{k!}$の分母が現れるにもかかわらず、$u^2$の係数$\frac{27 + 81}{2} = 54$はぴたりと非負の整数になった！ なぜすべての次数で係数が非負整数になるのか、そしてなぜ$\sum N_n u^n$をそのまま使わず$\frac{1}{n}$を掛けて$\exp$に載せたのか。その答えを次節で解き明かそう。

---

<a id="sec-30-4"></a>
## §30.4 閉点とオイラー積

::: prereq
### メビウスの反転公式と素数オイラー積 | <!--ref:arithmetic-abel#thm-1-2|第{n}章 §{n}.2 定理 {n}.2-->[第1章 §1.2 定理 1.2](./ch01-arithmetic-and-abel-summation.md#thm-1-2)<!--/ref-->・<!--ref:zeta-euler#thm-3-3|第{n}章 §{n}.3 定理 {n}.3-->[第3章 §3.3 定理 3.3](./ch03-zeta-and-euler-product.md#thm-3-3)<!--/ref-->
反転公式$g(n) = \sum_{d \mid n} f(d) \iff f(n) = \sum_{d \mid n} \mu(d) g(n/d)$、およびオイラー積の構造。

### 複素べき級数・指数関数・主値対数と無限積の収束 | <!--ref:complex-powers#thm-5-2|第{n}章 §{n}.3 定理 {n}.2-->[第5章 §5.3 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->・<!--ref:complex-powers#thm-5-3|定理 {n}.3-->[定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->・<!--ref:complex-powers#def-5-3|定義 {n}.3-->[定義 5.3](./ch05-holomorphic-and-complex-powers.md#def-5-3)<!--/ref-->・<!--ref:complex-powers#prop-5-2|命題 {n}.2-->[命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->・<!--ref:complex-powers#thm-5-4|§{n}.4 定理 {n}.4-->[§5.4 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref-->・<!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref-->・<!--ref:infinite-products#def-10-1|第{n}章 §{n}.1 定義 {n}.1-->[第10章 §10.1 定義 10.1](./ch10-infinite-products-and-sine.md#def-10-1)<!--/ref-->
コーシー＝アダマールの収束半径公式、正則関数のべき級数展開と係数一意性、整関数$\exp(z)$の指数法則・無零点性、$\operatorname{Log}(1 - w)$のべき級数展開、および無限積の収束定義。

### 準同型定理・剰余体と有限体の拡大・同型・既約多項式の存在 | <!--ref:polynomial-rings#prop-26-1|第{n}章 §{n}.2 命題 {n}.1-->[第26章 §26.2 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref-->・<!--ref:polynomial-rings#lem-26-2|§{n}.3 補題 {n}.2-->[§26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:polynomial-rings#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref-->・<!--ref:finite-fields#thm-27-1|第{n}章 §{n}.3 定理 {n}.1-->[第27章 §27.3 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref-->
環の準同型定理、体上の多項式の根の個数上界、既約多項式が定める極大イデアルと要素数$q^d$の剰余体、および$\mathbb{F}_q$上の拡大体の存在・同型一意性・任意次数のモニック既約多項式の存在。

### フロベニウス自己同型・固定体・$X^{q^n}-X$の既約分解と射影直線の積表示 | <!--ref:frobenius-orbits#prop-28-1|第{n}章 §{n}.1 命題 {n}.1-->[第28章 §28.1 命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref-->・<!--ref:frobenius-orbits#thm-28-1|§{n}.2 定理 {n}.1-->[§28.2 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref-->・<!--ref:frobenius-function-field#prop-29-1|第{n}章 §{n}.3 命題 {n}.1-->[第29章 §29.3 命題 29.1](./ch29-frobenius-and-polynomial-zeta.md#prop-29-1)<!--/ref-->
$\mathbb{F}_{q^n}$上の$\mathrm{Frob}_q$の全単射性と$\mathrm{Frob}_q^n = \operatorname{id}_{\mathbb{F}_{q^n}}$、固定体による基礎体と位数$q^d$部分体の一意性・フロベニウス軌道と$X^{q^n} - X$のモニック既約分解、および$\mathbb{P}^1$のゼータ関数表示。

### 二重被覆の射影モデル・無限遠点個数と合同ゼータ関数 | <!--ref:curve-models-zeta#def-30-1|§{n}.1 定義 {n}.1-->[§30.1 定義 30.1](#def-30-1)<!--/ref-->・<!--ref:curve-models-zeta#prop-30-1|§{n}.2 命題 {n}.1-->[§30.2 命題 30.1](#prop-30-1)<!--/ref-->・<!--ref:curve-models-zeta#def-30-2|§{n}.3 定義 {n}.2-->[§30.3 定義 30.2](#def-30-2)<!--/ref-->
曲線$C$の座標貼り合わせと無限遠点数$N_n^\infty \le 2$、および合同ゼータ関数$Z(C, u)$の定義。
:::

<!--ref:curve-models-zeta#def-30-2|§{n}.3 定義 {n}.2-->[§30.3 定義 30.2](#def-30-2)<!--/ref-->で$\sum N_n u^n$をそのまま使わず$\frac{1}{n}$を掛けて$\exp$に載せた理由は、有理点を「フロベニウス軌道」という対称な組にまとめると鮮やかに見えてくる。<!--ref:frobenius-orbits#thm-28-1|第{n}章 §{n}.2 定理 {n}.1-->[第28章 §28.2 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref--> (3), (4)で見た通り、アフィン直線$\mathbb{A}^1$ではモニック既約多項式$P \in \mathcal{I}_q(d)$が長さ$d$のフロベニウス軌道$1$組に対応していた。曲線$C$でも各点$P \in C(\mathbb{F}_{q^n})$に$q$乗フロベニウス写像$\Phi_q$を反復作用させて得られる最小周期$d$の軌道$\{P, \Phi_q(P), \dots, \Phi_q^{d-1}(P)\}$を次数$d$の**閉点**（closed point；スキーム論における閉点との対応は<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.3参照）としてまとめると、<!--ref:zeta-euler#thm-3-3|第{n}章 §{n}.3 定理 {n}.3-->[第3章 §3.3 定理 3.3](./ch03-zeta-and-euler-product.md#thm-3-3)<!--/ref-->のオイラー積や<!--ref:frobenius-function-field#prop-29-1|第{n}章 §{n}.3 命題 {n}.1-->[第29章 §29.3 命題 29.1](./ch29-frobenius-and-polynomial-zeta.md#prop-29-1)<!--/ref-->の積公式と同じ形の**閉点オイラー積**が現れ、同時に$Z(C, u)$のべき級数展開の係数がすべて非負整数になることが次の補題で証明される。

<a id="lem-30-2"></a>
> **補題 30.2（$Z(C, u)$の収束円板・閉点オイラー積と展開係数の非負整数性）**
> <!--ref:curve-models-zeta#def-30-1|§{n}.1 定義 {n}.1-->[§30.1 定義 30.1](#def-30-1)<!--/ref-->と<!--ref:curve-models-zeta#def-30-2|§{n}.3 定義 {n}.2-->[§30.3 定義 30.2](#def-30-2)<!--/ref-->のもとで、次が成り立つ。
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

**証明.** **(1)** 各$x \in \mathbb{F}_{q^n}$に対して$y^2 = f(x)$の解が$y_0 \in \mathbb{F}_{q^n}$を持てば$y^2 - y_0^2 = (y - y_0)(y + y_0) = 0$ゆえ解は高々$2$個しか存在しないため、$N_n^{\mathrm{aff}} \le 2q^n$である。<!--ref:curve-models-zeta#prop-30-1|§{n}.2 命題 {n}.1-->[§30.2 命題 30.1](#prop-30-1)<!--/ref--> (2)より$N_n^\infty \le 2$ゆえ$0 \le N_n \le 2q^n + 2 \le 4q^n$となる。よって$n \ge 1$に対し$\bigl(\frac{N_n}{n}\bigr)^{1/n} \le 4^{1/n} q \xrightarrow{n\to\infty} q$であり、$\limsup_{n\to\infty}\bigl(\frac{N_n}{n}\bigr)^{1/n} \le q$が成り立つから、コーシー＝アダマールの公式（<!--ref:complex-powers#thm-5-2|第{n}章 §{n}.3 定理 {n}.2-->[第5章 §5.3 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->）より$L_C(u)$の収束半径は$\frac{1}{q}$以上である。したがって<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->により$L_C(u)$は$D(0, \frac{1}{q})$上正則、整関数$\exp$（<!--ref:complex-powers#def-5-3|第{n}章 定義 {n}.3-->[第5章 定義 5.3](./ch05-holomorphic-and-complex-powers.md#def-5-3)<!--/ref-->）との合成$Z(C, u) = \exp(L_C(u))$も$D(0, \frac{1}{q})$上正則であり、<!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref--> (1)より零点を持たず、$Z(C, 0) = \exp(0) = 1$である。

**(2)** 多項式$f, \widetilde{f}$の係数は$\mathbb{F}_q$に属するため、<!--ref:frobenius-orbits#thm-28-1|第{n}章 §{n}.2 定理 {n}.1-->[第28章 §28.2 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref--> (1)より各係数$a_j$は$a_j^q = a_j$を満たす。また$\mathrm{Frob}_q\colon c \mapsto c^q$は体準同型であるから、$y^2 = f(x)$なら$(y^q)^2 = (y^2)^q = f(x)^q = f(x^q)$、$z^2 = \widetilde{f}(w)$なら$(z^q)^2 = \widetilde{f}(w^q)$が成り立つ。さらに$2$枚のチャートの移行写像$\tau(x, y) := (x^{-1}, y x^{-m})$（$x \ne 0$）と$\Phi_q$は

$$
\begin{aligned}
(\Phi_q \circ \tau)(x, y)
&= \bigl((x^{-1})^q,\, (y x^{-m})^q\bigr) \\
&= \bigl((x^q)^{-1},\, y^q (x^q)^{-m}\bigr) \\
&= (\tau \circ \Phi_q)(x, y)
\end{aligned}
$$

と可換である。よって$\Phi_q$は貼り合わせた集合$C(\mathbb{F}_{q^n})$上の写像として良定義であり、<!--ref:frobenius-orbits#prop-28-1|第{n}章 §{n}.1 命題 {n}.1-->[第28章 §28.1 命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref--> (2)より各$\mathbb{F}_{q^n}$上の$\mathrm{Frob}_q$は全単射かつ$\mathrm{Frob}_q^n = \operatorname{id}_{\mathbb{F}_{q^n}}$であるため、$\Phi_q$も$C(\mathbb{F}_{q^n})$上の全単射であって$\Phi_q^n = \operatorname{id}_{C(\mathbb{F}_{q^n})}$を満たす。

ここで$d := \min\{k \in \mathbb{N} : \Phi_q^k(P) = P\}$となる最小周期$d$が存在するのは、点$P \in C(\mathbb{F}_{q^n})$に対して$\Phi_q^n(P) = P$が成り立つからであり、軌道$\{P, \Phi_q(P), \dots, \Phi_q^{d-1}(P)\}$は相異なる$d$点からなる。$n$を$d$で割って$n = q_0 d + r_0$（$0 \le r_0 < d$）と書くと$P = \Phi_q^n(P) = \Phi_q^{r_0}(P)$となるため、$d$の最小性から$r_0 = 0$すなわち$d \mid n$が従い、逆に$\Phi_q^m(P) = P$となるのは$d \mid m$のときに限られる。また$d \mid n$に対し、点$P \in C(\mathbb{F}_{q^n})$が$\Phi_q^d(P) = P$を満たすことは、その各座標$c \in \mathbb{F}_{q^n}$が$c^{q^d} = c$を満たすこと、すなわち<!--ref:frobenius-orbits#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref--> (1), (2)によって$\mathbb{F}_q$を含む$\mathbb{F}_{q^n}$内の位数$q^d$の唯一の部分体$K_d := \operatorname{Fix}_{\mathbb{F}_{q^n}}(\mathrm{Frob}_q^d)$に属することと同値である。

ここで<!--ref:finite-fields#thm-27-1|第{n}章 §{n}.3 定理 {n}.1-->[第27章 §27.3 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref--> (3)による一般の体同型$K_d \cong \mathbb{F}_{q^d}$は、$q$乗写像を保っても$\mathbb{F}_q$を点ごとに固定するとは限らず、曲線の方程式の係数が変わり得る。そこで$\mathbb{F}_q$を点ごとに固定する体同型を構成しよう。$d \mid n$に対し、$K_d$と拡大体$\mathbb{F}_{q^d}$（<!--ref:finite-fields#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref--> (1)）はともに$\mathbb{F}_q$を部分体として含む位数$q^d$の体である。<!--ref:finite-fields#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref--> (4)により$\mathbb{F}_q[T]$の次数$d$のモニック既約多項式$H(T)$を選ぶと、<!--ref:frobenius-orbits#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref--> (4)から$\mathbb{F}_q[T]$内で$H(T)$は$T^{q^d} - T$を割り切り、$T^{q^d} - T = H(T)Q(T)$（$\deg Q = q^d - d$）と書ける。$K_d$の定義および<!--ref:frobenius-orbits#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref--> (2)（$\mathrm{Frob}_q^d = \operatorname{id}_{\mathbb{F}_{q^d}}$）より、$T^{q^d} - T$は$K_d$と$\mathbb{F}_{q^d}$のどちらの体でも全$q^d$元を根に持つ一方、<!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)より$Q(T)$は各体内に高々$q^d - d$個の根しか持たないため、$H(T)$は$K_d$に根$\alpha$を、$\mathbb{F}_{q^d}$に根$\beta$をそれぞれ持つ。<!--ref:polynomial-rings#thm-26-1|第{n}章 §{n}.4 定理 {n}.1-->[第26章 §26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)より単項イデアル$(H(T))$は極大イデアルかつ剰余環$\mathbb{F}_q[T]/(H(T))$は要素数$q^d$の体であるから、根への代入環準同型$\mathrm{ev}_\alpha\colon \mathbb{F}_q[T] \to K_d$と$\mathrm{ev}_\beta\colon \mathbb{F}_q[T] \to \mathbb{F}_{q^d}$の核はいずれも$(H(T))$を含む真イデアルゆえ$(H(T))$に一致する。よって準同型定理（<!--ref:polynomial-rings#prop-26-1|第{n}章 §{n}.2 命題 {n}.1-->[第26章 §26.2 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref--> (1)）により、$A(T) + (H(T))$をそれぞれ$A(\alpha), A(\beta)$へ送る単射な体準同型$\overline{\mathrm{ev}}_\alpha\colon \mathbb{F}_q[T]/(H(T)) \to K_d$および$\overline{\mathrm{ev}}_\beta\colon \mathbb{F}_q[T]/(H(T)) \to \mathbb{F}_{q^d}$が誘導され、要素数$q^d$の一致から両者はともに体同型となる。各定数$c \in \mathbb{F}_q$はどちらの同型でも$c + (H(T)) \mapsto c$と写るため、合成

$$
\psi_d := \overline{\mathrm{ev}}_\beta \circ (\overline{\mathrm{ev}}_\alpha)^{-1}\colon K_d \xrightarrow{\sim} \mathbb{F}_{q^d}
$$

は$\mathbb{F}_q$を点ごとに固定する体同型を与える。

この$\psi_d$は$\mathbb{F}_q$に属する$f, \widetilde{f}$の各係数を固定し、さらに体同型としてチャートの貼り合わせ$\tau(x, y) = (x^{-1}, y x^{-m})$（$x \ne 0$）および$q$乗写像（$\psi_d(c^q) = \psi_d(c)^q$）をすべて保つ。ゆえに各座標へ$\psi_d$を施すことで、$C(\mathbb{F}_{q^n})$内で$\Phi_q^d(P) = P$を満たす点全体は$C(\mathbb{F}_{q^d})$と$\Phi_q$の作用を含めて$1$対$1$に対応する。したがって最小周期$d$の軌道の総数$B_d \in \mathbb{Z}_{\ge 0}$は$C(\mathbb{F}_{q^d})$上の最小周期$d$の軌道数に等しく、$d$を約数に持つ$n$の取り方に依らず一意に定まる。有限集合$C(\mathbb{F}_{q^n})$は周期が$n$を割り切る軌道へ互いに素に分割されるから、

$$
N_n = \sum_{d \mid n} d\,B_d \qquad (\forall n \in \mathbb{N})
$$

を得る。とくに$d\,B_d \le N_d \le 4q^d$である（メビウス反転公式<!--ref:arithmetic-abel#thm-1-2|第{n}章 §{n}.2 定理 {n}.2-->[第1章 §1.2 定理 1.2](./ch01-arithmetic-and-abel-summation.md#thm-1-2)<!--/ref-->より$B_d = \frac{1}{d}\sum_{k \mid d}\mu(k) N_{d/k}$とも表せる）。

ここで任意の$r \in (0, \frac{1}{q})$を固定し$\rho := qr \in (0, 1)$とおき、$\lvert u\rvert \le r$とする。$\lvert u^d\rvert \le r^d \le r < 1$（$\frac{1}{q} \le \frac{1}{3}$）であり、<!--ref:complex-powers#thm-5-4|第{n}章 §{n}.4 定理 {n}.4-->[第5章 §5.4 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref--> (3)の主値対数の級数$-\operatorname{Log}(1 - u^d) = \sum_{k=1}^\infty \frac{u^{dk}}{k}$と$B_d \le \frac{4q^d}{d}$から、各$d \ge 1$に対して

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
\begin{aligned}
\sum_{\substack{1 \le d \le M \\ dk > N}} \frac{B_d}{k}\lvert u\rvert^{dk}
&\le \sum_{n = N + 1}^\infty \left(\sum_{d \mid n} d\,B_d\right)\frac{r^n}{n} \\
&= \sum_{n = N + 1}^\infty \frac{N_n}{n}r^n \\
&\le \sum_{n = N + 1}^\infty 4\rho^n \\
&= \frac{4\rho^{N + 1}}{1 - \rho}
\end{aligned}
$$

で抑えられる。よって$M \to \infty$としたあと$N \to \infty$とすれば$L_C(u) = \sum_{d=1}^\infty B_d\bigl(-\operatorname{Log}(1 - u^d)\bigr)$を得る。

さらに$z_d(u) := -B_d\operatorname{Log}(1 - u^d)$とおくと、上の優級数評価より$\overline{D(0, r)}$上で$\lvert z_d(u)\rvert, \lvert S_M(u)\rvert, \lvert L_C(u)\rvert$はいずれも$K_r := \frac{4\rho}{(1 - r)(1 - \rho)}$以下である。任意の複素数$\xi$に対してべき級数（<!--ref:complex-powers#def-5-3|第{n}章 §{n}.3 定義 {n}.3-->[第5章 §5.3 定義 5.3](./ch05-holomorphic-and-complex-powers.md#def-5-3)<!--/ref-->）より

$$
\lvert e^\xi - 1\rvert
= \left\lvert \sum_{k=1}^\infty \frac{\xi^k}{k!}\right\rvert
\le \lvert\xi\rvert \sum_{k=1}^\infty \frac{\lvert\xi\rvert^{k - 1}}{(k - 1)!}
= \lvert\xi\rvert e^{\lvert\xi\rvert}
$$

が成り立つ。まず$\xi = z_d(u)$に適用すれば、$(1 - u^d)^{-B_d} = \exp\bigl(z_d(u)\bigr)$と$\lvert z_d(u)\rvert \le K_r$より

$$
\begin{aligned}
\bigl\lvert (1 - u^d)^{-B_d} - 1\bigr\rvert
&\le e^{K_r}\lvert z_d(u)\rvert \\
&\le \frac{4 e^{K_r}\rho^d}{d(1 - r)}
\end{aligned}
$$

となり、$\sum_{d=1}^\infty \bigl\lvert (1 - u^d)^{-B_d} - 1\bigr\rvert$は$\overline{D(0, r)}$上で一様に収束する。また$\lvert L_C(u) - S_M(u)\rvert \le \lvert L_C(u)\rvert + \lvert S_M(u)\rvert \le 2K_r$に注意し、<!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref--> (1)から部分積$\Pi_M(u) := \prod_{d=1}^M (1 - u^d)^{-B_d} = \exp\bigl(S_M(u)\bigr)$（各因子は$\lvert u\rvert < 1$で非零）と$\xi = L_C(u) - S_M(u)$へ上の不等式を適用すると、

$$
\begin{aligned}
\left\lvert Z(C, u) - \prod_{d=1}^M (1 - u^d)^{-B_d}\right\rvert
&= \lvert e^{S_M(u)}\rvert\,\bigl\lvert e^{L_C(u) - S_M(u)} - 1\bigr\rvert \\
&\le e^{K_r} \cdot e^{2 K_r}\lvert L_C(u) - S_M(u)\rvert \\
&= e^{3 K_r}\lvert L_C(u) - S_M(u)\rvert
\end{aligned}
$$

が成り立つ。したがって無限積$\prod_{d=1}^\infty (1 - u^d)^{-B_d}$は各閉円板$\overline{D(0, r)}$上で絶対かつ一様に<!--ref:infinite-products#def-10-1|第{n}章 §{n}.1 定義 {n}.1-->[第10章 §10.1 定義 10.1](./ch10-infinite-products-and-sine.md#def-10-1)<!--/ref-->の意味で$Z(C, u)$へ収束し、$r \in (0, \frac{1}{q})$の任意性から開円板$D(0, \frac{1}{q})$上で広義一様に収束する<!--mn:mn-30-4-->。

::: margin mn-30-4 | 閉点オイラー積との対応 | 開円板$D(0, \frac{1}{q})$上で広義一様に収束する
<!--ref:frobenius-function-field#prop-29-1|第{n}章 §{n}.3 命題 {n}.1-->[第29章 §29.3 命題 29.1](./ch29-frobenius-and-polynomial-zeta.md#prop-29-1)<!--/ref-->で見た射影直線$\mathbb{P}^1$（その有理関数体が$\mathbb{F}_q(T)$）の積表示$(1 - u)^{-1}\prod_{P \in \mathcal{I}_q}(1 - u^{\deg P})^{-1}$では、次数$d$の素点$1$個が長さ$d$のフロベニウス軌道$1$組に対応します。本補題はその閉点オイラー積を曲線$C$へ一般化したものです。
:::

**(3)** (2)の有限積$\Pi_M(u) = \prod_{d=1}^M (1 - u^d)^{-B_d}$は$D(0, 1)$上で正則であり、各因子$(1 - u^d)^{-1} = \sum_{k=0}^\infty u^{dk}$はすべて非負整数係数のべき級数であるから、有限積$\Pi_M(u) = \sum_{k=0}^\infty c_{M, k} u^k$の係数もすべての$k \ge 0$で$c_{M, k} \in \mathbb{Z}_{\ge 0}$である。いま任意の$M \in \mathbb{N}$を固定し、差$L_C(u) - S_M(u) = \sum_{d=M+1}^\infty B_d\bigl(-\operatorname{Log}(1 - u^d)\bigr)$を考える。この級数は$D(0, \frac{1}{q})$上で正則であり、$\overline{D(0, r)}$上の絶対一様収束級数を$n = dk$（$d \ge M + 1,\ k \ge 1$ゆえ$n \ge M + 1$）ごとに束ねると係数$a_n := \frac{1}{n}\sum_{\substack{d \mid n \\ d > M}} d\,B_d$を用いて$L_C(u) - S_M(u) = \sum_{n=M+1}^\infty a_n u^n = u^{M+1} R_M(u)$と書ける（ここで$R_M(u) := \sum_{n=M+1}^\infty a_n u^{n - M - 1}$の収束半径も$\frac{1}{q}$以上ゆえ$R_M$は$D(0, \frac{1}{q})$上正則である）。また整関数$g(w) := \sum_{m=1}^\infty \frac{w^{m-1}}{m!}$をとると$\exp(w) = 1 + w\,g(w)$が成り立ち、$H_M(u) := R_M(u)\,g\bigl(u^{M+1} R_M(u)\bigr)$も$D(0, \frac{1}{q})$上正則である。ゆえに

$$
\begin{aligned}
Z(C, u)
&= \Pi_M(u)\exp\bigl(L_C(u) - S_M(u)\bigr) \\
&= \Pi_M(u)\bigl(1 + u^{M+1} H_M(u)\bigr)
\end{aligned}
$$

が$D(0, \frac{1}{q})$上で成り立つ。積$\Pi_M(u) H_M(u)$は$D(0, \frac{1}{q})$上正則であるから<!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (1)により$D(0, \frac{1}{q})$上で収束するべき級数に展開され、これに$u^{M+1}$を掛けた$u^{M+1}\Pi_M(u)H_M(u)$は$u^0, u^1, \dots, u^M$の係数がすべて$0$である。したがって<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref--> (3)のテイラー係数の一意性を適用すれば、$0 \le k \le M$に対して$Z_k = c_{M, k} \in \mathbb{Z}_{\ge 0}$が成り立つ。$M$は任意ゆえ、すべての$k \in \mathbb{Z}_{\ge 0}$で$Z_k \in \mathbb{Z}_{\ge 0}$である。$\blacksquare$

<!--ref:curve-models-zeta#sec-30-3|§{n}.3-->[§30.3](#sec-30-3)<!--/ref-->の具体例2（$E\colon y^2 = x^3 + x + 1$ over $\mathbb{F}_5$）で求めた$N_1 = 9,\ N_2 = 27$に補題 30.2 (2)を適用して、指数定義の展開$1 + 9u + 54u^2 + \cdots$と閉点オイラー積が実際に一致するか確かめておこう。まず$B_1 = N_1 = 9$、$B_2 = \frac{N_2 - B_1}{2} = \frac{27 - 9}{2} = 9$である。以下、$O(u^3)$は$\lvert u\rvert < \frac{1}{5}$で$u^3$と正則関数の積として表される$3$次以上の項を表す。補題 30.2 (3)より$u^2$までの係数は$(1 - u)^{-9}(1 - u^2)^{-9}$から計算でき、$(1 - u)^{-9} = (1 + u + u^2 + O(u^3))^9$の$u^2$の係数は$9 + \binom{9}{2} = 45$（$1$因子から$u^2$を選ぶ$9$通りと$2$因子から$u$を選ぶ$36$通りの和）であり、$(1 - u^2)^{-9} = 1 + 9u^2 + O(u^4)$である。これらの積をとると、

$$
\begin{aligned}
(1 - u)^{-9}(1 - u^2)^{-9}
&= \bigl(1 + 9u + 45u^2 + O(u^3)\bigr)\bigl(1 + 9u^2 + O(u^3)\bigr) \\
&= 1 + 9u + 54u^2 + O(u^3)
\end{aligned}
$$

となって、<!--ref:curve-models-zeta#sec-30-3|§{n}.3-->[§30.3](#sec-30-3)<!--/ref-->で計算した指数展開$1 + 9u + 54u^2 + \cdots$にぴったり一致する（この$2$通りの計算を$\mathbb{F}_3$上の別曲線で確かめる練習は<!--ex:curve-models-zeta#exr-30-4|問題 {n}.4-->[問題 30.4](../exercises/ex30.md#exr-30-4)<!--/ex-->で扱う）。

::: tip ここを覚えておこう（後の章への伏線）：次章の有理式表示と整数係数性を支える2つの土台
本章で証明した結果は、次章（<!--ch:congruence-zeta-->[第31章](./ch31-congruence-zeta-and-weil-rh.md)<!--/ch-->）の理論を組み立てるための直接の土台になります。

1. **滑らかな射影幾何学的既約性（<!--ref:curve-models-zeta#sec-30-1|§{n}.1-->[§30.1](#sec-30-1)<!--/ref-->）**
   $C$が幾何学的既約な滑らかな射影曲線（種数$g = \lfloor(\deg f - 1)/2\rfloor$の同定は[`[Poo06]`](../references/bibliography.md#bib-poo06) §2.8.1 による外部入力）であることを確かめたおかげで、<!--ref:congruence-zeta#sec-31-1|第{n}章 §{n}.1-->[第31章 §31.1](./ch31-congruence-zeta-and-weil-rh.md#sec-31-1)<!--/ref-->において[`[Han96]`](../references/bibliography.md#bib-han96) Theorem 2.4 の有理性$Z(C, u) = \frac{P(u)}{(1 - u)(1 - qu)}$と関数等式を$C$へそのまま適用できます。
2. **$Z(C, 0) = 1$と展開係数の非負整数性（<!--ref:curve-models-zeta#lem-30-2|補題 {n}.2-->[補題 30.2](#lem-30-2)<!--/ref--> (1), (3)）**
   $Z(C, 0) = 1$から分子多項式の定数項$P(0) = 1$が定まり、さらに係数$Z_k \in \mathbb{Z}_{\ge 0}$から多項式$P(u) = (1 - u)(1 - qu)Z(C, u)$がすべて整数係数であること（$P(u) \in \mathbb{Z}[u]$）と、$\zeta_C(s)$の$s = 0, 1$列の極が分子と相殺せず残ることが次章で証明されます。
:::

---

<a id="sec-30-5"></a>
## §30.5 演習問題

---

<a id="col-30-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――無限遠素点とF. K. シュミット（1931年）の関数体ゼータ
#### 1. アフィン座標に留まった初期の定式化と無限遠素点

<!--ch:frobenius-function-field-->[第29章](./ch29-frobenius-and-polynomial-zeta.md)<!--/ch-->の章末コラムで触れたように、**エミール・アルティン**（Emil Artin）は1924年の論文（[`[Art1924]`](../references/bibliography.md#bib-art1924)；[`[Roq18]`](../references/bibliography.md#bib-roq18)）において、多項式環$\mathbb{F}_p[T]$の$2$次拡大の整数環でイデアルを数えるアフィン型のゼータ関数を研究した。この設定では無限遠素点の局所因子（本章<!--ref:curve-models-zeta#prop-30-1|§{n}.2 命題 {n}.1-->[§30.2 命題 30.1](#prop-30-1)<!--/ref-->の$N_n^\infty \in \{0, 1, 2\}$に対応する因子）が除外される。たとえば<!--ex:curve-models-zeta#exr-30-1|問題 {n}.1-->[問題 30.1](../exercises/ex30.md#exr-30-1)<!--/ex--> (2)のように無限遠に$\mathrm{Frob}_q$-共役な$2$点（次数$2$の閉点$1$個）がある場合には、その局所因子$(1 - u^2)^{-1}$を外す際に掛かる因子$1 - u^2 = (1 - u)(1 + u)$のうち$1 - u$が$Z(C, u)$の$u = 1$の単純極と相殺したあと、$1 + u$が残って$u = -1$に余分な「自明零点」が現れる。同様に無限遠に$\mathbb{F}_q$-有理点が$2$個ある場合には$(1 - u)^2$の片方が$u = 1$の極と相殺して$u = 1$に自明零点が残り、$d$が奇数の場合には$1 - u$の相殺で$u = 1$の極が消えるため、$d$の偶奇や最高次係数の平方性に応じて極・自明零点や関数等式の形が場合分けを要する非対称性が残っていた。

#### 2. F. K. シュミット（1931年）の関数体ゼータと因子・リーマン＝ロッホの定理

この壁を越えて「無限遠素点を含むすべての素点を対等に扱う合同ゼータ関数」の現代的定式化を確立したのが、ドイツの数学者フリードリヒ・カール・シュミットによる1931年の仕事である。歴史的整理は**ペーター・ロケッテ**（Peter Roquette）の解説[`[Roq03]`](../references/bibliography.md#bib-roq03) §5.2.2 に基づく。

シュミットは特定のアフィン変数$x$の選択に依らない大域的な関数体の立場をとり、有限素点と無限遠素点を区別せず、すべての素点（本章の言葉では閉点）の非負整数結合である有効**因子**（divisor）を用いてゼータ関数を定義した。この視点に立つと、<!--ref:curve-models-zeta#lem-30-2|§{n}.4 補題 {n}.2-->[§30.4 補題 30.2](#lem-30-2)<!--/ref--> (3)で複素解析のべき級数から示した非負整数係数$Z_k \in \mathbb{Z}_{\ge 0}$は、そのまま「次数$k$の有効因子の総数」という意味を持つ。ここで**リーマン＝ロッホの定理**（Riemann–Roch theorem）が直接与えるのは有効因子の個数そのものではなく因子に付随する$\mathbb{F}_q$上の関数空間の次元$\ell$であり、非零関数の定数倍$\mathbb{F}_q^\times$（$q - 1$通り）が同じ有効因子を定めることから、その次元$\ell$を用いて各因子類の有効因子数$\frac{q^\ell - 1}{q - 1}$が得られる。シュミットはこの関係によって次数の大きい項が等比級数にまとまることを示し、次章<!--ch:congruence-zeta-->[第31章](./ch31-congruence-zeta-and-weil-rh.md)<!--/ch-->で[`[Han96]`](../references/bibliography.md#bib-han96) Theorem 2.4 から引用する有理式表示$Z(C, u) = \frac{P(u)}{(1 - u)(1 - qu)}$（$\deg P = 2g$）と対称な関数等式を導いたのである。
:::
