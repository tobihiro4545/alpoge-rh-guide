const $=`# 第<!--chnum:curve-models-zeta-->36<!--/chnum-->章 二重被覆曲線の滑らかな射影モデル——二枚のチャートと無限遠点・種数$g$

第VI部「有限体で素数を数え直す」（<!--ch:polynomial-rings..frobenius-function-field-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->）では、多項式環の一意分解（<!--ch:polynomial-rings-->[第32章](./ch32-ideals-and-polynomial-rings.md)<!--/ch-->）、有限体$\\mathbb{F}_q$の存在と一意性（<!--ch:finite-fields-->[第33章](./ch33-polynomial-rings-and-finite-fields.md)<!--/ch-->）、標数$p$のフロベニウス写像（<!--ch:frobenius-orbits-->[第34章](./ch34-frobenius-orbits.md)<!--/ch-->）を築いて既約多項式を数え直し、そこで得た具体例として射影直線$\\mathbb{P}^1$のゼータ関数が有理式$\\frac{1}{(1 - u)(1 - qu)}$へ閉じること（<!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](./ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->）を確かめた。

しかし射影直線$\\mathbb{P}^1$の点個数は$q^n + 1$で誤差がなく、ゼータ関数にも零点が現れない。そこで第VII部「曲線で平方根誤差を作る」（<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）からは対象を広げ、奇素数冪$q = p^r$（$p \\ge 3$）の有限体$\\mathbb{F}_q$上で平方因子を持たない非定数多項式$f(x) \\in \\mathbb{F}_q[x]$が定める**二重被覆**$y^2 = f(x)$を主役に迎える。この曲線の「無限遠点」を含めた有理点はどのように構成して数えればよいのか。そして拡大体$\\mathbb{F}_{q^n}$ごとの点個数列$\\{N_n\\}_{n=1}^\\infty$を束ねたゼータ関数は、なぜ閉点オイラー積を持ち、零点が臨界線上に並ぶのか。

第VII部の冒頭である本章ではまず、アフィンと無限遠の$2$枚の座標（チャート）を貼り合わせて滑らかな射影モデル$C$を定めるとともに幾何学的既約性を確かめ（<!--ref:curve-models-zeta#sec-36-1|§{n}.1-->[§36.1](#sec-36-1)<!--/ref-->・<!--ref:curve-models-zeta#sec-36-2|§{n}.2-->[§36.2](#sec-36-2)<!--/ref-->）、無限遠点の個数分類と種数$g$の役割を整理する（<!--ref:curve-models-zeta#sec-36-3|§{n}.3-->[§36.3](#sec-36-3)<!--/ref-->）。次章（<!--ch:closed-points-euler-product-->[第37章](./ch37-rational-points-and-congruence-euler-product.md)<!--/ch-->）でこのモデルの有理点を$\\mathbb{F}_5, \\mathbb{F}_{25}$上で直接数え上げて**合同ゼータ関数**$Z(C, u)$と閉点オイラー積を築き、続く<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->では有理式表示$Z(C, u) = \\frac{P(u)}{(1 - u)(1 - qu)}$（$\\deg P = 2g$）と関数等式を文献の既知結果として用いて曲線版リーマン予想と平方根誤差評価の同値性を導く。そのうえで<!--ch:hasse-derivatives..stepanov-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->のステパノフ法では、それらに依らず独立に有理点個数の平方根誤差評価を自力で証明し、この同値性と合わせてヴェイユ予想（曲線版リーマン予想）の特別な場合に到達する（本章ではモデルの構成と無限遠点の分類に専念する）。

---

<a id="sec-36-1"></a>
## §36.1 無平方多項式とアフィン二重被覆$y^2 = f(x)$の非特異性

::: prereq
### 多項式環の単元・既約判定・互除法と一意分解 | <!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->
体上の多項式環の単元群・$2$次既約判定・ベズーの等式、および既約元の素元性・既約分解の一意性と付値$\\nu_P$。

### 分解体・形式微分・標数$p$の二項べき公式と有限体$\\mathbb{F}_{q^n}$ | <!--ref:finite-fields#lem-33-1|第{n}章 §{n}.1 補題 {n}.1-->[第33章 §33.1 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref-->・<!--ref:finite-fields#thm-33-1|§{n}.3 定理 {n}.1-->[§33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->
分解体の逐次構成、形式微分のライプニッツ則・単純根判定、標数$p$の二項べき公式、および拡大体$\\mathbb{F}_{q^n}$の存在と同型一意性。

### フロベニウス自己同型とアフィン直線・射影直線のゼータ関数 | <!--ref:frobenius-orbits#def-34-1|第{n}章 §{n}.1 定義 {n}.1-->[第34章 §34.1 定義 34.1](./ch34-frobenius-orbits.md#def-34-1)<!--/ref-->・<!--ref:frobenius-orbits#prop-34-1|命題 {n}.1-->[命題 34.1](./ch34-frobenius-orbits.md#prop-34-1)<!--/ref-->・<!--ref:frobenius-function-field#thm-35-1|第{n}章 §{n}.1 定理 {n}.1-->[第35章 §35.1 定理 35.1](./ch35-frobenius-and-polynomial-zeta.md#thm-35-1)<!--/ref-->・<!--ref:frobenius-function-field#prop-35-1|§{n}.3 命題 {n}.1-->[§35.3 命題 35.1](./ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->
有限体上の絶対フロベニウス$\\varphi_p$の全単射性、アフィン側の$Z_{\\mathbb{F}_q[T]}(u) = \\frac{1}{1 - qu}$と無限遠因子を補った$Z_{\\mathbb{P}^1}(u) = \\frac{1}{(1 - u)(1 - qu)}$および関数等式。
:::

これから私たちが主役として扱うのは、位数$q$（$q$は奇素数冪）の有限体$\\mathbb{F}_q$上の曲線$y^2 = f(x)$である。拡大体$K \\supseteq \\mathbb{F}_q$に対し、この座標でいう**$K$-有理点**とは両座標を$K$から選んだ解$(x, y) \\in K^2$のことであり、$x \\in K$を決めると$y$の候補は二乗の条件$y^2 = f(x)$で指定され、$K$の中では$0, 1, 2$個（代数閉包では$f(x) \\ne 0$なる各$x$に通常$2$点）現れるという意味で$x$直線上の**二重被覆**をなす。しかしすべての多項式$f$で滑らかな曲線が得られるわけではない。この平面上では曲線$F(x, y) := y^2 - f(x) = 0$の両偏導関数が同時に消える曲線上の点を**特異点**（そうでない点を**非特異**な点）と呼ぶが、たとえば$\\mathbb{F}_5$上で$f_1(x) = x^3 - x^2 = x^2(x - 1)$のように平方因子を持つと、曲線$y^2 - f_1(x) = y^2 + x^2 - x^3 = 0$は原点$(0, 0)$で偏導関数ベクトル$\\bigl(-f_1'(0),\\, 2\\cdot 0\\bigr) = (0, 0)$が消え、最低次部分$y^2 + x^2 = (y - 2x)(y + 2x)$が異なる$2$直線に分かれて交差する特異点が生じてしまう。

しかも標数$p$の体$\\mathbb{F}_q$にはもう$1$つ落とし穴がある。たとえば$\\mathbb{F}_5$上の$f_2(x) = x^5 - 1$は定数でないのに形式導関数$f_2'(x) = 5x^4 = 0$が恒等的に消えてしまい、実は$x^5 - 1 = (x - 1)^5$と$5$乗の形で重根を抱えている。それでも$\\mathbb{F}_q$上の絶対フロベニウス$\\varphi_p$が全単射であるおかげで、$f(X)$が平方因子を持たないことと$\\gcd(f, f') = 1$が厳密に同値になり、すべての拡大体で重根と特異点を排除できる。このことを多項式環の微分で確かめよう。

<a id="lem-36-1"></a>
> **補題 36.1（無平方多項式の特徴づけとアフィン曲線の非特異性）**
> $q = p^r$を奇素数冪（$p \\ge 3$）とし、$f(X) = \\sum_{j=0}^d a_j X^j \\in \\mathbb{F}_q[X]$を次数$d \\ge 1$（$a_d \\ne 0$）の多項式、$f'(X) := \\sum_{j=1}^d j a_j X^{j-1} \\in \\mathbb{F}_q[X]$をその形式導関数とする。
>
> 1. **無平方性の微分判定**
>    $f(X)$が$\\mathbb{F}_q[X]$内で平方因子を持たない（次数$1$以上のどの$h \\in \\mathbb{F}_q[X]$に対しても$h^2 \\nmid f$である）ための必要十分条件は、$\\gcd(f, f') = 1$が成り立つことである。
> 2. **任意の拡大体における重根の不在と非特異性**
>    $f(X)$が$\\mathbb{F}_q[X]$で無平方ならば、ある$A, B \\in \\mathbb{F}_q[X]$が存在して$A(X)f(X) + B(X)f'(X) = 1$を満たす。したがって任意の拡大体$K \\supseteq \\mathbb{F}_q$（とくに$K = \\mathbb{F}_{q^n}$や$f$の分解体）と任意の$x_0 \\in K$に対して$f(x_0)$と$f'(x_0)$が同時に$0$になることはなく、アフィン曲線$F(x, y) := y^2 - f(x) = 0$上のすべての点$(x_0, y_0) \\in K^2$において偏導関数ベクトルの値$\\bigl(-f'(x_0),\\, 2y_0\\bigr)$は$(0, 0)$でない。

**証明.** **(1)** <!--ref:polynomial-rings#thm-32-1|第{n}章 §{n}.4 定理 {n}.1-->[第32章 §32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)の一意分解により、$f(X)$が平方因子を持つならあるモニック既約多項式$P(X) \\in \\mathbb{F}_q[X]$（$\\deg P \\ge 1$）と多項式$g(X) \\in \\mathbb{F}_q[X]$を用いて$f(X) = P(X)^2 g(X)$と書ける。ライプニッツ則（<!--ref:finite-fields#lem-33-1|第{n}章 §{n}.1 補題 {n}.1-->[第33章 §33.1 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (2)）より

$$
f'(X) = 2P(X)P'(X)g(X) + P(X)^2 g'(X)
$$

となるため$P(X) \\mid f'(X)$かつ$P(X) \\mid f(X)$より$P(X) \\mid \\gcd(f, f')$が成り立ち、$\\gcd(f, f') \\ne 1$となる。

逆に$\\gcd(f, f') \\ne 1$とし、$f$と$f'$の共通のモニック既約因子$P(X) \\in \\mathbb{F}_q[X]$（$\\deg P \\ge 1$）をとる。$f(X) = P(X)g(X)$とおけば$f'(X) = P'(X)g(X) + P(X)g'(X)$が$P(X)$で割り切れるため、$P(X) \\mid P'(X)g(X)$を得る。

ここで$\\deg P' < \\deg P$なので、もし$P'(X) \\ne 0$なら既約性より$P(X) \\nmid P'(X)$であり、<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)の素元性から$P(X) \\mid g(X)$、すなわち$P(X)^2 \\mid f(X)$となる。一方、もし$P'(X) = 0$が起きたなら、$P(X) = \\sum_{k=0}^m b_k X^k$（$b_m \\ne 0$）の各非零項の指数$k$は標数$p$の倍数でなければならない。するとすべての非零項の指数が$k = p\\ell$の形に書け、さらに<!--ref:frobenius-orbits#def-34-1|第{n}章 §{n}.1 定義 {n}.1-->[第34章 §34.1 定義 34.1](./ch34-frobenius-orbits.md#def-34-1)<!--/ref-->・<!--ref:frobenius-orbits#prop-34-1|命題 {n}.1-->[命題 34.1](./ch34-frobenius-orbits.md#prop-34-1)<!--/ref--> (2)より絶対フロベニウス$\\varphi_p\\colon \\mathbb{F}_q \\to \\mathbb{F}_q$（$c \\mapsto c^p$）は全単射ゆえ各係数に対し$c_\\ell^p = b_{p\\ell}$を満たす$c_\\ell \\in \\mathbb{F}_q$がとれる。二項展開の標数$p$における加法性（<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)）から

$$
\\begin{aligned}
P(X)
&= \\sum_{\\ell} c_\\ell^p X^{p\\ell} \\\\
&= \\left(\\sum_{\\ell} c_\\ell X^\\ell\\right)^p
\\end{aligned}
$$

となり、$p \\ge 3$ゆえ$P(X)$が既約であることに反する<!--mn:mn-36-1-->。したがって$P'(X) = 0$の場合は排除されて$P'(X) \\ne 0$に帰着し、$P(X)^2 \\mid f(X)$が導かれる。

::: margin mn-36-1 | 標数$p$の有限体の性質 | $P(X)$が既約であることに反する
有限体$\\mathbb{F}_q$は「完全体」と呼ばれ、フロベニウス写像$c \\mapsto c^p$が全単射になるため、標数$p$でも既約多項式の形式導関数が恒等的に$0$になることはありません。これにより$\\mathbb{F}_q[X]$で無平方な多項式$f$は、どの拡大体へ持ち上げても重根を持たなくなります。
:::

**(2)** $\\gcd(f, f') = 1$より、<!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)（多項式環のベズーの等式）から$A(X)f(X) + B(X)f'(X) = 1$を満たす$A, B \\in \\mathbb{F}_q[X]$が存在する。任意の拡大体$K \\supseteq \\mathbb{F}_q$の元$x_0 \\in K$を代入すれば$A(x_0)f(x_0) + B(x_0)f'(x_0) = 1 \\ne 0$となるため、$f(x_0) = f'(x_0) = 0$は起こり得ない。

さらに点$(x_0, y_0) \\in K^2$が$y_0^2 = f(x_0)$を満たすとき、もし偏導関数値が$(-f'(x_0), 2y_0) = (0, 0)$であったとすると、$q$が奇素数冪であるため$2 \\ne 0$から$y_0 = 0$、よって$f(x_0) = y_0^2 = 0$かつ$f'(x_0) = 0$となって矛盾する。$\\blacksquare$

---

<a id="sec-36-2"></a>
## §36.2 重み付き二枚貼り合わせによる滑らかな射影モデル

::: prereq
### 無平方性とアフィン曲線の非特異性 | <!--ref:curve-models-zeta#lem-36-1|§{n}.1 補題 {n}.1-->[§36.1 補題 36.1](#lem-36-1)<!--/ref-->
$f(X)$の無平方性と$\\gcd(f, f') = 1$の同値性、および無平方性から従うベズー関係式$Af + Bf' = 1$と全拡大体$K \\supseteq \\mathbb{F}_q$上のアフィン曲線$y^2 = f(x)$の非特異性。

### 剰余環と素イデアル・多項式環の一意分解と分解体 | <!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-1|補題 {n}.1-->[補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->・<!--ref:finite-fields#lem-33-1|第{n}章 §{n}.1 補題 {n}.1-->[第33章 §33.1 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref-->
環の準同型定理、剰余環の整域性と素イデアルの同値性、$K[X]$の単元・割り算・一意分解と付値$\\nu_P$・剰余体の構成、および分解体の構成と単純根判定。
:::

補題 36.1 により、平面上の**アフィン部分**$C^{\\mathrm{aff}}(\\mathbb{F}_{q^n}) := \\{(x, y) \\in \\mathbb{F}_{q^n}^2 : y^2 = f(x)\\}$はどの点でも滑らかである。では、このアフィン点数$N_n^{\\mathrm{aff}} := \\#C^{\\mathrm{aff}}(\\mathbb{F}_{q^n})$だけを数えて母関数

$$
Z^{\\mathrm{aff}}(C, u) := \\exp\\!\\left(\\sum_{n=1}^\\infty \\frac{N_n^{\\mathrm{aff}}}{n}u^n\\right) \\qquad \\left(\\lvert u\\rvert < \\frac{1}{q}\\right)
$$

を作ってよいだろうか。

アフィン点個数から作った$Z^{\\mathrm{aff}}(C, u)$も、実は$u$の有理関数になる。すでに<!--ref:frobenius-function-field#thm-35-1|第{n}章 §{n}.1 定理 {n}.1-->[第35章 §35.1 定理 35.1](./ch35-frobenius-and-polynomial-zeta.md#thm-35-1)<!--/ref-->と<!--ref:frobenius-function-field#prop-35-1|§{n}.3 命題 {n}.1-->[§35.3 命題 35.1](./ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->で見た通り、アフィン直線$\\mathbb{A}^1$のゼータ関数も$Z_{\\mathbb{F}_q[T]}(u) = \\frac{1}{1 - qu}$という有理関数であったが、無限遠点$\\infty$の局所因子$(1 - u)^{-1}$を欠くために関数等式が成立しなかった。

曲線$y^2 = f(x)$でも同様に、次節の<!--ref:curve-models-zeta#prop-36-1|§{n}.3 命題 {n}.1-->[§36.3 命題 36.1](#prop-36-1)<!--/ref-->で決定する無限遠点の個数$N_n^\\infty$を除いた$Z^{\\mathrm{aff}}(C, u)$は、<!--ref:closed-points-euler-product#sec-37-1|第{n}章 §{n}.1-->[第37章 §37.1](./ch37-rational-points-and-congruence-euler-product.md#sec-37-1)<!--/ref-->で定義する滑らかな射影曲線の合同ゼータ関数$Z(C, u)$に無限遠点のオイラー因子の逆数を掛けた$\\lvert u\\rvert < \\frac{1}{q}$における次の式に等しくなる（ここで$a_d$は$f(X)$の最高次係数である）：

$$
Z^{\\mathrm{aff}}(C, u)
= \\begin{cases}
(1 - u)\\,Z(C, u) & (d\\text{ が奇数}), \\\\
(1 - u)^2\\,Z(C, u) & \\bigl(d\\text{ が偶数},\\ a_d \\in (\\mathbb{F}_q^\\times)^2\\bigr), \\\\
(1 - u^2)\\,Z(C, u) & \\bigl(d\\text{ が偶数},\\ a_d \\notin (\\mathbb{F}_q^\\times)^2\\bigr).
\\end{cases}
$$

そのため$Z^{\\mathrm{aff}}(C, u)$は有理関数ではあっても、滑らかな射影曲線における標準分母$(1 - u)(1 - qu)$や対称な関数等式が崩れてしまう（種数$g = 0$の具体例での崩れ方は<!--ex:closed-points-euler-product#exr-37-1|第{n}章 問題 {n}.1-->[第37章 問題 37.1](../exercises/ex37.md#exr-37-1)<!--/ex-->で確かめる）。

無限遠点を補う際、**$d \\ge 3$における素朴な射影閉包の落とし穴**にも注意しよう。次数$d \\ge 3$の場合に射影平面$\\mathbb{P}^2$の斉次座標$[X : Y : Z]$（非零の$3$つ組$(X, Y, Z)$を共通の非零倍で同一視した座標であり、$Z \\ne 0$なら$Z = 1$へ、$Y \\ne 0$なら$Y = 1$へ正規化できる）へ$x = X/Z,\\ y = Y/Z$を代入して$Z^d$を掛けると、斉次方程式

$$
Y^2 Z^{d - 2} = a_d X^d + a_{d - 1} X^{d - 1} Z + \\dots + a_0 Z^d
$$

が得られる。$d = 3$（楕円曲線）なら無限遠直線$Z = 0$との交点は$[0 : 1 : 0]$の$1$点だけで、チャート$Y = 1$（$\\tilde{x} := X/Y,\\ \\tilde{z} := Z/Y$）の方程式$\\tilde{z} = a_3 \\tilde{x}^3 + a_2 \\tilde{x}^2\\tilde{z} + a_1 \\tilde{x}\\tilde{z}^2 + a_0 \\tilde{z}^3$の原点も非特異だからうまくいく。

ところが$d \\ge 4$になると、$Z = 0$との交点は$a_d X^d = 0$よりやはり$[0 : 1 : 0]$の$1$点しか現れない一方、チャート$Y = 1$の方程式$\\tilde{z}^{d - 2} - \\sum_{j=0}^d a_j \\tilde{x}^j \\tilde{z}^{d - j} = 0$は$d - 2 \\ge 2$かつ$d \\ge 4$ゆえ全項の次数が$2$以上となり、原点$(\\tilde{x}, \\tilde{z}) = (0, 0)$で両偏導関数が同時に$0$になる特異点を持つ。たとえば$d = 4$の曲線$y^2 = x^4 + 1$では、$x \\ne 0$上の代数的な変数変換$w = 1/x,\\ z = y/x^2$を施すと$z^2 = 1 + w^4$となり、$w = 0$に対して$z^2 = 1$から$2$個の非特異点$(w, z) = (0, +1)$および$(0, -1)$が現れるにもかかわらず、素朴な$\\mathbb{P}^2$閉包はそれらを単一の特異点$[0 : 1 : 0]$へ潰してしまう<!--mn:mn-36-2-->。

::: margin mn-36-2 | 重み付き座標変換の意味 | 単一の特異点$[0 : 1 : 0]$へ潰してしまう
$\\mathbb{P}^2$の標準斉次化は$x$と$y$を同じ次数$1$の座標で扱いますが、$y^2 = f(x)$（$d = \\deg f$）では$y^2$と$x^d$が釣り合うため、$y$に重み$m = \\lceil d/2\\rceil$を与えた変換$w = x^{-1},\\ z = y x^{-m}$が自然な無限遠チャートを与えます。
:::

$d \\ge 4$で生じるこの無限遠の特異点を避け、すべての次数$d \\ge 1$を統一的に扱うため、私たちは$\\mathbb{P}^2$の素朴な閉包を使わず、$x \\ne 0$の上で貼り合わせた**$2$枚の非特異チャートからなる滑らかな射影モデル**を直接定義する。なお、$y^2 = f(x)$（$f$は無平方非定数多項式）の形の曲線は一般の種数$g \\in \\mathbb{Z}_{\\ge 0}$を含む総称として**二重被覆**（double cover）と呼ばれ、通常、**超楕円曲線**（hyperelliptic curve）という語は種数$g \\ge 2$（$d \\ge 5$）の場合を指し、$g = 0, 1$と区別する。とくに$d = 3$のときは唯一の無限遠の有理点を原点に選ぶと楕円曲線になる。

<a id="def-36-1"></a>
> **定義 36.1（二重被覆の滑らかな射影モデル・種数・有理点個数）**
> $q$を奇素数冪、$f(X) = \\sum_{j=0}^d a_j X^j \\in \\mathbb{F}_q[X]$（$d = \\deg f \\ge 1,\\ a_d \\ne 0$）を無平方多項式とする。非負整数$g$および正の整数$m$を
>
> $$
> \\begin{aligned}
> g &:= \\left\\lfloor \\frac{d - 1}{2}\\right\\rfloor \\in \\mathbb{Z}_{\\ge 0}, \\\\
> m &:= g + 1 = \\left\\lceil \\frac{d}{2}\\right\\rceil \\in \\mathbb{N}
> \\end{aligned}
> $$
>
> と定め（したがって$d$が奇数なら$2m = d + 1$、$d$が偶数なら$2m = d$である）、$2$枚のチャートを貼り合わせて曲線$C$を構成する。
>
> 1. **アフィンチャート$U_0$と無限遠チャート$U_\\infty$**
>    任意の拡大体$\\mathbb{F}_{q^n}$（$n \\in \\mathbb{N}$）に対して、アフィン有理点集合を
>
>    $$
>    C^{\\mathrm{aff}}(\\mathbb{F}_{q^n}) := \\bigl\\{(x, y) \\in \\mathbb{F}_{q^n}^2 : y^2 = f(x)\\bigr\\}
>    $$
>
>    と定める。一方、変換$w = x^{-1},\\ z = y x^{-m}$（逆変換は$x = w^{-1},\\ y = z w^{-m}$）に対応して反転多項式を
>
>    $$
>    \\begin{aligned}
>    \\widetilde{f}(W)
>    &:= W^{2m} f(W^{-1}) \\\\
>    &= \\sum_{j=0}^d a_j W^{2m - j} \\in \\mathbb{F}_q[W]
>    \\end{aligned}
>    $$
>
>    とおき、無限遠チャート上の集合$U_\\infty(\\mathbb{F}_{q^n}) := \\{(w, z) \\in \\mathbb{F}_{q^n}^2 : z^2 = \\widetilde{f}(w)\\}$を考える。$x \\ne 0$の点と$w \\ne 0$の点は全単射$(x, y) \\leftrightarrow (x^{-1}, y x^{-m})$で同一視されるため、$w = 0$に対応する**無限遠点の集合**は
>
>    $$
>    C^\\infty(\\mathbb{F}_{q^n}) := \\bigl\\{(0, z) \\in \\mathbb{F}_{q^n}^2 : z^2 = \\widetilde{f}(0)\\bigr\\}
>    $$
>
>    となる。
> 2. **滑らかな射影モデル上の有理点個数**
>    曲線$C$の$\\mathbb{F}_{q^n}$-有理点集合を、$U_0$上の$C^{\\mathrm{aff}}(\\mathbb{F}_{q^n})$と$U_\\infty$の$w = 0$上の$C^\\infty(\\mathbb{F}_{q^n})$の非交和$C(\\mathbb{F}_{q^n}) := C^{\\mathrm{aff}}(\\mathbb{F}_{q^n}) \\sqcup C^\\infty(\\mathbb{F}_{q^n})$と定め、それぞれの個数を
>
>    $$
>    \\begin{aligned}
>    N_n^{\\mathrm{aff}} &:= \\#C^{\\mathrm{aff}}(\\mathbb{F}_{q^n}), \\\\
>    N_n^\\infty &:= \\#C^\\infty(\\mathbb{F}_{q^n}), \\\\
>    N_n &:= \\#C(\\mathbb{F}_{q^n}) = N_n^{\\mathrm{aff}} + N_n^\\infty
>    \\end{aligned}
>    $$
>
>    と記す。

ここで$2$枚のチャート$U_0\\colon y^2 = f(x)$と$U_\\infty\\colon z^2 = \\widetilde{f}(w)$の貼り合わせが、$U_0$を稠密な開部分として含む**滑らかな射影モデル**$C/\\mathbb{F}_q$を与え、定義 36.1 の$g = \\bigl\\lfloor\\frac{d - 1}{2}\\bigr\\rfloor$がその**種数**（genus）に一致することは、本書では証明せず**ビョルン・プーネン**（Bjorn Poonen）の講義録[\`[Poo06]\`](../references/bibliography.md#bib-poo06) §2.8.1 の結果を用いる（一般の非特異射影曲線やスキーム論での定式化との対応は<!--ref:appendix#sec-A-3|{label} §{n}.3-->[巻末補遺 §A.3](./appendix.md#sec-A-3)<!--/ref-->で整理する）。

ここで「$U_0$が稠密」「曲線が既約」と言うときの空間$C$を、定義 36.1 で個数を数えた単一の有限集合$C(\\mathbb{F}_{q^n})$と混同しないようにしよう。有限個の有理点集合$C(\\mathbb{F}_q)$に位相を入れて$C^{\\mathrm{aff}}(\\mathbb{F}_q)$が稠密だと言っているのではない。

空間としての曲線$C$は拡大体まで含めた方程式系そのものが定める対象であり、<!--ref:appendix#sec-A-3|{label} §{n}.3-->[巻末補遺 §A.3](./appendix.md#sec-A-3)<!--/ref-->で扱う定式化では各チャートの座標環の素イデアル全体を点にとり、イデアル$I$に属する式がすべて消える集合$V(I) := \\{\\mathfrak{p} : I \\subseteq \\mathfrak{p}\\}$を**閉集合**（ザリスキ閉集合）と定める（$x \\ne 0$と$w \\ne 0$で貼り合わせた空間$C = U_0 \\cup U_\\infty$では、両チャートとの交わりがともに閉集合となる部分集合を閉集合とする）。この位相で$U_0$を含む最小の閉集合（閉包）が$C$全体になることが「$U_0$が$C$で稠密」という意味であり、空でない空間が$2$つの真の閉部分集合の和に分かれないことを空間の**既約性**という。

この意味での既約性について、<!--ch:closed-points-euler-product-->[第37章](./ch37-rational-points-and-congruence-euler-product.md)<!--/ch-->の合同ゼータ関数を経て<!--ref:congruence-zeta#sec-38-1|第{n}章 §{n}.1-->[第38章 §38.1](./ch38-congruence-zeta-and-weil-rh.md#sec-38-1)<!--/ref-->で有理性と関数等式に用いる[\`[Han96]\`](../references/bibliography.md#bib-han96) Theorem 2.4 は、係数体を任意の拡大体$K \\supseteq \\mathbb{F}_q$（とくに代数閉包）へ広げても曲線が既約であり続ける「滑らかな射影**幾何学的既約**曲線」を前提とする。したがって、上で引用した滑らかな射影モデルに続けて次に確かめるべき仮定は、定義 36.1 の曲線$C$が幾何学的既約であることである。

任意の拡大体$K \\supseteq \\mathbb{F}_q$をとり、<!--ref:finite-fields#lem-33-1|第{n}章 §{n}.1 補題 {n}.1-->[第33章 §33.1 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (1)により多項式$f(X) \\in K[X]$の$K$上の分解体$L \\supseteq K$をとる。$d = \\deg f \\ge 1$ゆえ$f(X)$は$L$内に根$\\gamma_1 \\in L$を持ち、<!--ref:curve-models-zeta#lem-36-1|補題 {n}.1-->[補題 36.1](#lem-36-1)<!--/ref--> (2)のベズー関係式$A(\\gamma_1)f(\\gamma_1) + B(\\gamma_1)f'(\\gamma_1) = 1$より$f'(\\gamma_1) \\ne 0$である。したがって<!--ref:finite-fields#lem-33-1|第{n}章 §{n}.1 補題 {n}.1-->[第33章 §33.1 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (2)により$\\gamma_1$は$f(X)$の単純根（$L[X]$の一意分解における因子$X - \\gamma_1$の指数が$\\nu_{X - \\gamma_1}(f) = 1$）である。

もし有理関数体$L(X)$内で$f(X) = \\bigl(u(X)/v(X)\\bigr)^2$（$u, v \\in L[X],\\ v \\ne 0$）と書けたとすると、多項式環$L[X]$で$v(X)^2 f(X) = u(X)^2$が成り立つ。<!--ref:polynomial-rings#thm-32-1|第{n}章 §{n}.4 定理 {n}.1-->[第32章 §32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)の付値$\\nu_{X - \\gamma_1}$を比較すると、左辺は$2\\nu_{X - \\gamma_1}(v) + 1$（奇数）、右辺は$2\\nu_{X - \\gamma_1}(u)$（偶数）となって矛盾する。ゆえに$f(X)$は$L(X)$内で平方元ではなく、$Y$の$2$次多項式$Y^2 - f(X) \\in L(X)[Y]$は$L(X)$（したがって部分体$K(X)$）に根を持たないため、<!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)により$L(X)[Y]$でも$K(X)[Y]$でも既約である。

さらに$Y^2 - f(X)$は$Y$についてモニックであるから、$2$変数多項式環$L[X, Y] = (L[X])[Y]$で$Y^2 - f(X) = G(X, Y)H(X, Y)$と分解したとする。$L(X)[Y]$での既約性より一方（たとえば$G$）は$Y$の次数が$0$、すなわち$G(X, Y) = g_0(X) \\in L[X]$でなければならず、$Y^2$の係数を比べると$1 = g_0(X) h_2(X)$となるため<!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (1)により$g_0 \\in (L[X])^\\times = L^\\times$（非零定数）に確定し、$Y^2 - f(X)$は$L[X, Y]$（したがって部分環$K[X, Y]$）でも既約多項式である。

この式の既約性から、任意の拡大体$K \\supseteq \\mathbb{F}_q$上でのチャート$U_0$と曲線$C$の空間としての既約性を導こう。任意の$P(X, Y) \\in K[X, Y] = (K[X])[Y]$は、$Y^2$を$f(X)$へ繰り返し置き換えることで$P(X, Y) = Q(X, Y)\\bigl(Y^2 - f(X)\\bigr) + A(X) + B(X)Y$（$Q \\in K[X, Y],\\ A, B \\in K[X]$）と表せる。体$K(X)$上の$1$変数多項式環$K(X)[Y]$における割り算の余り$A(X) + B(X)Y$の一意性（<!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)）により、$P(X, Y)$が$K(X)[Y]$内で$Y^2 - f(X)$に割り切れることと$A(X) = B(X) = 0$（すなわち$K[X, Y]$内で割り切れること）は同値である。よって準同型定理（<!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)）から、自然な環準同型

$$
R_{0, K} := K[X, Y]/\\bigl(Y^2 - f(X)\\bigr) \\hookrightarrow K(X)[Y]/\\bigl(Y^2 - f(X)\\bigr)
$$

は単射になる。右辺は$K(X)$上の既約多項式による剰余環ゆえ体（<!--ref:polynomial-rings#thm-32-1|第{n}章 §{n}.4 定理 {n}.1-->[第32章 §32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)）であるから、その部分環に同型な座標環$R_{0, K}$は**整域**である。

したがって$R_{0, K}$の素イデアルからなる$K$上のチャート$U_0$では零イデアル$(0)$が素イデアル（<!--ref:polynomial-rings#lem-32-1|第{n}章 §{n}.2 補題 {n}.1-->[第32章 §32.2 補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref--> (1)）であり、$(0)$を含む閉集合$V(I)$は$I \\subseteq (0)$すなわち$I = (0)$に対する$U_0$全体しかない。つまり$1$点$\\{(0)\\}$の閉包が$U_0$全体に一致するため、$U_0$が$2$つの閉集合の和であれば$(0)$を含む側が$U_0$全体となって$U_0$は既約である。

一方、無限遠チャート$U_\\infty$側でも、変数変換$W = 1/X$により$f(X) = X^{2m}\\widetilde{f}(1/X)$が成り立つ。もしある$h(W) \\in K(W)$によって$\\widetilde{f}(W) = h(W)^2$と書けたとすると、$f(X) = \\bigl(X^m h(1/X)\\bigr)^2$となって$f(X)$が$K(X)$の平方元でないことに反する。したがって$\\widetilde{f}(W)$は$K(W)$の平方元になり得ず、$Z^2 - \\widetilde{f}(W)$は$K(W)[Z]$で既約になる。

よって直前の$U_0$の場合と同様に、$Z$に関するモニックな割り算から自然な環準同型

$$
R_{\\infty, K} := K[W, Z]/\\bigl(Z^2 - \\widetilde{f}(W)\\bigr) \\hookrightarrow K(W)[Z]/\\bigl(Z^2 - \\widetilde{f}(W)\\bigr)
$$

は体への単射となり、$R_{\\infty, K}$も整域である。また$K(W)[Z]$で$W$を$Z^2 - \\widetilde{f}(W)$で割った余りは$Z$について定数の$W \\ne 0$であり、余りの一意性から$R_{\\infty, K}$内で$W$の剰余類$\\overline{W}$は$0$でない。ゆえに素イデアル$(0) \\in U_\\infty$は$V((\\overline{W}))$の補集合（貼り合わせ領域$w \\ne 0$）に属し、$U_\\infty$でも$\\{(0)\\}$の閉包は$U_\\infty$全体であるから、この開部分$w \\ne 0$も$U_\\infty$で稠密になる。

したがって$2$枚を貼り合わせた$C = U_0 \\cup U_\\infty$で$U_0$を含む閉集合は、$U_\\infty$との交わりが貼り合わせ領域$w \\ne 0$を含むため$U_\\infty$全体も含み、$U_0$の閉包は$C$全体に一致する。もし$C$が$2$つの閉部分集合の和に分かれたら、既約な$U_0$との交わりから一方の閉部分集合が$U_0$を含み、閉包をとって$C$全体になるため、既約な$U_0$の閉包である$C$も既約になる。任意の拡大体$K \\supseteq \\mathbb{F}_q$上でこれが成り立つから、滑らかな射影モデル$C$は幾何学的既約である。

こうして$2$枚の座標の定義と幾何学的既約性が揃った。次節では無限遠点$w = 0$の近傍の非特異性と無限遠有理点の個数を決定する。

---

<a id="sec-36-3"></a>
## §36.3 無限遠点の個数と種数

::: prereq
### 多項式の次数公式と有限体の乗法群の巡回性 | <!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:finite-fields#lem-33-2|第{n}章 §{n}.2 補題 {n}.2-->[第33章 §33.2 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->
多項式の積の次数公式、および拡大体$\\mathbb{F}_{q^n}$の乗法群$\\mathbb{F}_{q^n}^\\times$が位数$q^n - 1$の巡回群であること。

### アフィン曲線の非特異性と二重被覆の2枚チャートモデル | <!--ref:curve-models-zeta#lem-36-1|§{n}.1 補題 {n}.1-->[§36.1 補題 36.1](#lem-36-1)<!--/ref-->・<!--ref:curve-models-zeta#def-36-1|§{n}.2 定義 {n}.1-->[§36.2 定義 36.1](#def-36-1)<!--/ref-->
無平方多項式の非特異性、および反転多項式$\\widetilde{f}(W) = W^{2m}f(W^{-1})$による無限遠チャート$U_\\infty$と$N_n = N_n^{\\mathrm{aff}} + N_n^\\infty$の定義。
:::

<!--ref:curve-models-zeta#def-36-1|§{n}.2 定義 {n}.1-->[§36.2 定義 36.1](#def-36-1)<!--/ref-->で構成した$2$枚のチャート$U_0, U_\\infty$の貼り合わせは、とくに$d \\ge 4$において射影平面$\\mathbb{P}^2$の通常の平面射影閉包$Y^2 Z^{d - 2} = \\sum_{j=0}^d a_j X^j Z^{d - j}$が無限遠点$[0 : 1 : 0]$に特異点を持つ場合に対し、重み$m = \\lceil d/2\\rceil$の座標変換で無限遠をほぐした非特異モデルを与えている（$d = 1, 2, 3$では通常の平面射影閉包自体がすでに非特異である）。任意の$d \\ge 1$に対してこの貼り合わせが滑らかな射影モデル$C/\\mathbb{F}_q$を与え、$g = \\lfloor(d - 1)/2\\rfloor$がその**種数**となることは、[\`[Poo06]\`](../references/bibliography.md#bib-poo06) §2.8.1 による（この種数$g$が、<!--ch:closed-points-euler-product-->[第37章](./ch37-rational-points-and-congruence-euler-product.md)<!--/ch-->の閉点オイラー積ののちに<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->で合同ゼータ関数の分子次数$2g$と誤差評価の係数$2g$を決定することになる）。

ここでは$w = 0$における無限遠チャート$U_\\infty$の非特異性と、$\\mathbb{F}_{q^n}$-有理な無限遠点の個数$N_n^\\infty$が$d = \\deg f$の偶奇・最高次係数$a_d$の平方性・拡大次数$n$だけで$0, 1, 2$のいずれかに決まることを初等的に証明しよう。

<a id="prop-36-1"></a>
> **命題 36.1（無限遠チャートの非特異性と無限遠有理点個数$N_n^\\infty$の決定）**
> <!--ref:curve-models-zeta#def-36-1|§{n}.2 定義 {n}.1-->[§36.2 定義 36.1](#def-36-1)<!--/ref-->の曲線$C$に対して、次が成り立つ。
>
> 1. **無限遠チャートの無平方性と非特異性**
>    $w \\ne 0$の上で$z^2 = \\widetilde{f}(w)$は$y^2 = f(x)$と同値であり、かつ$U_\\infty$を定める方程式$\\widetilde{F}(w, z) := z^2 - \\widetilde{f}(w) = 0$は任意の$n \\in \\mathbb{N}$とすべての点$(0, z_0) \\in C^\\infty(\\mathbb{F}_{q^n})$において非特異（偏導関数ベクトル$\\bigl(-\\widetilde{f}'(0),\\, 2z_0\\bigr) \\ne (0, 0)$）である。さらに$\\widetilde{f}(W)$自身も$\\mathbb{F}_q[W]$で無平方である。
> 2. **無限遠有理点個数$N_n^\\infty$の分類**
>    すべての$n \\in \\mathbb{N}$に対して、$N_n^\\infty \\in \\{0, 1, 2\\}$は次の通りに定まる：
>    - **$d$が奇数のとき**
>      $2m = d + 1$であり、$N_n^\\infty = 1$（点$(0, 0)$ただ$1$個）。
>    - **$d$が偶数かつ$a_d \\in (\\mathbb{F}_q^\\times)^2$のとき**
>      $2m = d$かつ$a_d$は$\\mathbb{F}_q^\\times$の平方元であり、$N_n^\\infty = 2$。
>    - **$d$が偶数かつ$a_d \\notin (\\mathbb{F}_q^\\times)^2$のとき**
>      $2m = d$かつ$a_d$は$\\mathbb{F}_q^\\times$の非平方元であり、$N_n^\\infty = 1 + (-1)^n$（すなわち$n$が奇数なら$N_n^\\infty = 0$、$n$が偶数なら$N_n^\\infty = 2$）。

**証明.** **(1)** $w \\ne 0$のとき$x = w^{-1},\\ y = z w^{-m}$を$y^2 = f(x)$に代入すると$z^2 w^{-2m} = f(w^{-1})$すなわち$z^2 = w^{2m} f(w^{-1}) = \\widetilde{f}(w)$となり、逆に$z^2 = \\widetilde{f}(w)$に$w = x^{-1},\\ z = y x^{-m}$を戻せば$y^2 = f(x)$が復元される。

また$\\widetilde{f}(W)$について、$d$が奇数なら$j = d$の項$a_d W \\ne 0$が現れ、$d \\ge 2$が偶数なら$f$の無平方性より$f(X) \\ne a_d X^d$ゆえある$0 \\le j < d$で$a_j W^{d - j} \\ne 0$が現れるため、$1 \\le \\deg\\widetilde{f} \\le 2m$が成り立つ。もし$\\widetilde{f}(W)$が平方因子を持つならば、多項式$h, r \\in \\mathbb{F}_q[W]$（$\\deg h \\ge 1$）を用いて$\\widetilde{f}(W) = h(W)^2 r(W)$と書ける。まず<!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (1)の次数公式から$2\\deg h + \\deg r = \\deg \\widetilde{f} \\le 2m$より$\\deg r \\le 2m - 2\\deg h$が成り立つ。次に、もし$W \\mid h(W)$なら$W^2 \\mid \\widetilde{f}(W)$となるが、$d$が偶数なら$\\widetilde{f}(0) = a_d \\ne 0$、$d$が奇数なら$\\widetilde{f}(W) = a_d W + a_{d-1}W^2 + \\dots$より$\\widetilde{f}'(0) = a_d \\ne 0$であるため不可能である。したがって$h(0) \\ne 0$でなければならない。そこで

$$
\\begin{aligned}
\\widetilde{h}(X) &:= X^{\\deg h} h(X^{-1}), \\\\
\\widetilde{r}(X) &:= X^{2m - 2\\deg h} r(X^{-1})
\\end{aligned}
$$

とおくと、$\\deg r \\le 2m - 2\\deg h$より$\\widetilde{r}(X)$に負べきは現れず$\\widetilde{h}, \\widetilde{r} \\in \\mathbb{F}_q[X]$となり、さらに$h(0) \\ne 0$ゆえ$\\deg\\widetilde{h} = \\deg h \\ge 1$である。ところが反転公式$X^{2m}\\widetilde{f}(X^{-1}) = f(X)$より$\\mathbb{F}_q[X]$内で$f(X) = \\widetilde{h}(X)^2 \\widetilde{r}(X)$が成り立ち、$f$の無平方性に矛盾する。ゆえに$\\widetilde{f}(W)$も無平方であり、<!--ref:curve-models-zeta#lem-36-1|§{n}.1 補題 {n}.1-->[§36.1 補題 36.1](#lem-36-1)<!--/ref--> (2)より$U_\\infty$も全点で非特異である。

**(2)** $d$が奇数のとき、$2m - d = 1$より$\\widetilde{f}(0) = 0$であるから、$z^2 = \\widetilde{f}(0) = 0$の解は$z = 0$のみとなり、$N_n^\\infty = 1$がすべての$n \\ge 1$で成り立つ。

$d$が偶数のとき、$2m - d = 0$より$\\widetilde{f}(0) = a_d \\in \\mathbb{F}_q^\\times$であり、方程式$z^2 = a_d$の$\\mathbb{F}_{q^n}$上の解の個数は$a_d$が$\\mathbb{F}_{q^n}^\\times$の平方元であれば$2$個（$(z - z_0)(z + z_0) = 0$かつ$q$奇数ゆえ$z_0 \\ne -z_0$で$\\pm z_0$の$2$個）、非平方元であれば$0$個となる。<!--ref:finite-fields#lem-33-2|第{n}章 §{n}.2 補題 {n}.2-->[第33章 §33.2 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (1), (2)より乗法群$\\mathbb{F}_{q^n}^\\times$は位数$q^n - 1$（偶数）の巡回群であるため、生成元$\\gamma$をとれば$a_d = \\gamma^k$が平方元であることは$k$が偶数であることと同値であり、それは$\\bigl(\\gamma^k\\bigr)^{(q^n - 1)/2} = 1$と同値である（非平方元なら$\\gamma^{k(q^n - 1)/2} = -1$）。

このべき乗を$\\mathbb{F}_q^\\times$での値$a_d^{(q - 1)/2} \\in \\{\\pm 1\\}$と結びつけるため、指数を等比級数で分解する：

$$
\\frac{q^n - 1}{2} = \\frac{q - 1}{2}\\bigl(1 + q + q^2 + \\dots + q^{n - 1}\\bigr).
$$

よって

$$
a_d^{(q^n - 1)/2} = \\Bigl(a_d^{(q - 1)/2}\\Bigr)^{1 + q + \\dots + q^{n - 1}}
$$

が成り立つ。$q$は奇数なので各$q^j \\equiv 1 \\pmod 2$であり、指数の和は$1 + q + \\dots + q^{n - 1} \\equiv n \\pmod 2$を満たす。したがって$a_d \\in (\\mathbb{F}_q^\\times)^2$なら$a_d^{(q - 1)/2} = 1$ゆえ全$n \\ge 1$で$a_d^{(q^n - 1)/2} = 1^n = 1$（すなわち$N_n^\\infty = 2$）、一方$a_d \\notin (\\mathbb{F}_q^\\times)^2$なら$a_d^{(q - 1)/2} = -1$ゆえ$a_d^{(q^n - 1)/2} = (-1)^n$（すなわち$N_n^\\infty = 1 + (-1)^n$）となる。$\\blacksquare$

後の検算で参照できるよう、命題 36.1 の結論を表に整理しておく。

<a id="table-36-1"></a>

**表 <!--chnum:curve-models-zeta-->36<!--/chnum-->.1　無限遠有理点個数$N_n^\\infty$の分類**

| $\\deg f = d$ の偶奇 | 最高次係数$a_d$ | $2m$（反転時に掛ける$W$の指数） | $\\widetilde{f}(0)$ | $N_n^\\infty$（$n \\in \\mathbb{N}$） |
| :--- | :--- | :--- | :--- | :--- |
| 奇数（$d = 2g + 1$） | 任意（$a_d \\ne 0$） | $d + 1 = 2g + 2$ | $0$ | 常に$1$ |
| 偶数（$d = 2g + 2$） | $a_d \\in (\\mathbb{F}_q^\\times)^2$ | $d = 2g + 2$ | $a_d$ | 常に$2$ |
| 偶数（$d = 2g + 2$） | $a_d \\notin (\\mathbb{F}_q^\\times)^2$ | $d = 2g + 2$ | $a_d$ | $n$が奇数で$0$、$n$が偶数で$2$ |

<!--ref:curve-models-zeta#table-36-1|表 {n}.1-->[表 36.1](#table-36-1)<!--/ref-->が示す通り、同じ種数$g = 1$であっても$d = 3$（奇数）では常に$N_n^\\infty = 1$であるのに対し、$d = 4$（偶数）では最高次係数$a_4$が平方元なら常に$N_n^\\infty = 2$となり、非平方元$a_4 \\notin (\\mathbb{F}_q^\\times)^2$の場合には拡大次数$n$の偶奇によって$N_n^\\infty$が$0$個と$2$個の間で切り替わる。また$2$枚のチャート$U_0, U_\\infty$は$x \\ne 0 \\leftrightarrow w \\ne 0$の上で$1$対$1$に重なり合っているため、射影モデル全体の有理点個数は重複分を差し引いて

$$
\\begin{aligned}
N_n
&= \\#U_0(\\mathbb{F}_{q^n}) + \\#U_\\infty(\\mathbb{F}_{q^n})
   - \\#\\bigl\\{(w, z) \\in U_\\infty(\\mathbb{F}_{q^n}) : w \\ne 0\\bigr\\} \\\\
&= N_n^{\\mathrm{aff}} + N_n^\\infty
\\end{aligned}
$$

として求められる（$\\mathbb{F}_5$上の$y^2 = 2(x^4 - 1)$における非特異性と$n = 1, 2$での無限遠点個数の変化は<!--ex:curve-models-zeta#exr-36-1|問題 {n}.1-->[問題 36.1](../exercises/ex36.md#exr-36-1)<!--/ex-->で扱う）。

同じ種数$g = 1$の$\\mathbb{F}_5$上曲線でも、たとえば$y^2 = x^3 + x + 1$（$d = 3$）ではすべての拡大体$\\mathbb{F}_{5^n}$で無限遠点がちょうど$1$個であるのに対し、$y^2 = x^4 + 2$（$d = 4,\\ a_4 = 1 \\in (\\mathbb{F}_5^\\times)^2$）では常に$2$個、$y^2 = 2(x^4 - 1)$（$d = 4,\\ a_4 = 2 \\notin (\\mathbb{F}_5^\\times)^2$）では$\\mathbb{F}_5$で$0$個・$\\mathbb{F}_{25}$で$2$個と無限遠点の現れ方が分かれる。ここまでで滑らかな射影モデル$C$のすべての点$C(\\mathbb{F}_{q^n}) = C^{\\mathrm{aff}}(\\mathbb{F}_{q^n}) \\sqcup C^\\infty(\\mathbb{F}_{q^n})$を定義通り数えられるようになった。では、こうして得られる点個数列$\\{N_n\\}_{n=1}^\\infty$を実際に$\\mathbb{F}_5, \\mathbb{F}_{25}$上で計算して束ねると、なぜ無限遠点まで含めた完全なオイラー積へと因数分解されるのだろうか。この問いを<!--ch:closed-points-euler-product-->[第37章](./ch37-rational-points-and-congruence-euler-product.md)<!--/ch-->で引き継ごう。

---

<a id="sec-36-4"></a>
## §36.4 演習問題

---

<a id="col-36-01"></a>
::: info 章末余白コラム：座標を取り替えると「無限遠点」と$d = 3, 4$が入れ替わる
本節の<!--ref:curve-models-zeta#table-36-1|表 {n}.1-->[表 36.1](#table-36-1)<!--/ref-->では、$d = 3$（無限遠点$1$個）と$d = 4$（無限遠点$0$または$2$個）が別の行に分かれている（もちろん種数$g = 1$の曲線がすべて互いに同型なわけではない）。しかし具体的な$\\mathbb{F}_5$上の曲線$C\\colon y^2 = x^3 - x$に重み付き座標変換$x = 2 + u^{-1},\\ y = v u^{-2}$を当ててみると、この曲線の同じ滑らかな射影モデルに対して、どの点を無限遠へ送るかで$d = 3$と$d = 4$の異なるアフィン方程式を使い分けられることが手計算で確かめられる。

$f(x) = x^3 - x$に$x = 2 + u^{-1}$を代入する前に平行移動$x' = x - 2$を行うと、$\\mathbb{F}_5$上では$6 \\equiv 1,\\ 11 \\equiv 1$ゆえ$(x' + 2)^3 - (x' + 2) = x'^3 + x'^2 + x' + 1$となる。ここで$x' = u^{-1},\\ y = v u^{-2}$とおいて$u^4$を掛ければ、$3$次式だった曲線は$4$次式

$$
v^2 = u^4 + u^3 + u^2 + u
$$

へ移る。$x = 2$（$x' = 0$）には$\\mathbb{F}_5$-有理点$(x, y) = (2, \\pm 1)$が$2$個あったが、新しい$u$座標ではこれが$u = \\infty$へ送られ、反転チャート$w_2 = u^{-1},\\ z_2 = v u^{-2}$で$z_2^2 = 1 + w_2 + w_2^2 + w_2^3$の$w_2 = 0$における$2$個の無限遠点$(w_2, z_2) = (0, \\pm 1)$として現れる。逆に元の無限遠点$x = \\infty$（$1$個）は新座標の有限点$(u, v) = (0, 0)$へ降りており、$\\mathbb{F}_5$-有理点全体の個数も元の$7 + 1 = 8$個から新座標の$6 + 2 = 8$個へぴったり保存されている。重み$m = \\lceil d/2 \\rceil = 2$で貼り合わせたモデルは、こうして無限遠の座標軸の選び方によらない曲線の実体を切り出している。
:::
`,n=`# 第<!--chnum:curve-models-zeta-->36<!--/chnum-->章 演習問題

<a id="exr-36-1"></a>
### 問題 36.1（計算・確認｜★★☆）
素体$\\mathbb{F}_5$上の$4$次二重被覆$C\\colon y^2 = f(x)$（$f(x) := 2(x^4 - 1) \\in \\mathbb{F}_5[x]$）を考える。

1. $C$の種数$g$と重み$m$、および無限遠チャート$U_\\infty$の方程式$z^2 = \\widetilde{f}(w)$を求めよ。さらに任意の拡大体$K \\supseteq \\mathbb{F}_5$上のすべての点$(w_0, z_0) \\in U_\\infty(K)$（とくに$w_0 = 0$の無限遠点）において、偏導関数ベクトル$\\bigl(-\\widetilde{f}'(w_0),\\, 2z_0\\bigr)$が$(0, 0)$にならないこと（非特異性）を直接確かめよ。
2. 基礎体$K = \\mathbb{F}_5$（$n = 1$）と$2$次拡大体$K = \\mathbb{F}_{25} = \\mathbb{F}_5[u]/(u^2 - 2)$（$n = 2,\\ u^2 = 2$）のそれぞれについて、無限遠点集合$C^\\infty(K)$をすべて書き出して個数$N_1^\\infty, N_2^\\infty$を求め、$n = 1 \\to 2$で無限遠点の個数が$0 \\to 2$へ変化することを確かめよ。あわせて$n = 1$におけるアフィン有理点$C^{\\mathrm{aff}}(\\mathbb{F}_5)$をすべて列挙し、$N_1 = N_1^{\\mathrm{aff}} + N_1^\\infty$を求めよ。

::: details ヒント
1. <!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](../chapters/ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->の式に$d = 4,\\ m = 2$を代入して$\\widetilde{f}(W) = W^4 f(W^{-1})$を計算します。$-\\widetilde{f}'(w_0) = 0$かつ$2z_0 = 0$を$z_0^2 = \\widetilde{f}(w_0)$と連立させると矛盾が出ます。
2. $w = 0$での方程式は$z^2 = 2$です。$\\mathbb{F}_5$で平方元をすべて調べたあと、$\\mathbb{F}_{25}$では生成元$u$が$u^2 = 2$を満たすことを使います。
:::

::: details 解答
1. まず$f'(x) = 8x^3 = 3x^3$より$\\mathbb{F}_5[x]$で$f(x) - 4x f'(x) = -2 = 3 \\in \\mathbb{F}_5^\\times$が成り立つため$\\gcd(f, f') = 1$であり、<!--ref:curve-models-zeta#lem-36-1|第{n}章 §{n}.1 補題 {n}.1-->[第36章 §36.1 補題 36.1](../chapters/ch36-curves-and-closed-points.md#lem-36-1)<!--/ref--> (1)より$f$は無平方である。$d = \\deg f = 4$であるから、<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](../chapters/ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->より種数と重みは

   $$
   \\begin{aligned}
   g &= \\left\\lfloor\\frac{4 - 1}{2}\\right\\rfloor = 1, \\\\
   m &= \\left\\lceil\\frac{4}{2}\\right\\rceil = 2
   \\end{aligned}
   $$

   である。反転多項式は

   $$
   \\begin{aligned}
   \\widetilde{f}(W)
   &= W^4 \\cdot 2(W^{-4} - 1) \\\\
   &= 2(1 - W^4) \\in \\mathbb{F}_5[W]
   \\end{aligned}
   $$

   となるため、無限遠チャート$U_\\infty$の方程式は$z^2 = 2(1 - w^4)$である。

   $\\widetilde{F}(w, z) := z^2 - \\widetilde{f}(w) = 0$の偏導関数を計算すると、$\\mathbb{F}_5$では$-8 \\equiv 2 \\pmod 5$ゆえ$\\widetilde{f}'(w) = -8w^3 = 2w^3$となり、

   $$
   \\bigl(-\\widetilde{f}'(w_0),\\, 2z_0\\bigr) = \\bigl(3w_0^3,\\, 2z_0\\bigr)
   $$

   を得る。もし点$(w_0, z_0) \\in U_\\infty(K)$で$(3w_0^3, 2z_0) = (0, 0)$になったとすると、標数$5$の体$K$では$3 \\ne 0$かつ$2 \\ne 0$ゆえ$w_0 = 0$かつ$z_0 = 0$が強制される。しかしこれを方程式$z_0^2 = 2(1 - w_0^4)$に代入すると$0 = 2$（$\\mathbb{F}_5$で矛盾）となる。したがって任意の拡大体$K \\supseteq \\mathbb{F}_5$上で$U_\\infty(K)$のすべての点（とくに$w_0 = 0$の無限遠点）は非特異である。

2. 無限遠点集合$C^\\infty(K) = \\{(0, z) \\in K^2 : z^2 = \\widetilde{f}(0) = 2\\}$を調べる。

   - **$n = 1$（$K = \\mathbb{F}_5$）のとき**
     $\\mathbb{F}_5 = \\{0, 1, 2, 3, 4\\}$で各元の平方は$0^2 = 0,\\ (\\pm 1)^2 = 1,\\ (\\pm 2)^2 = 4$であるから、$2 \\notin (\\mathbb{F}_5^\\times)^2$である。よって$z^2 = 2$は$\\mathbb{F}_5$に解を持たず、$C^\\infty(\\mathbb{F}_5) = \\varnothing$、すなわち**$N_1^\\infty = 0$**となる。
   - **$n = 2$（$K = \\mathbb{F}_{25} = \\mathbb{F}_5[u]/(u^2 - 2)$）のとき**
     定義関係式より$u^2 = 2$であるから、$z^2 = 2$は$z = u$および$z = -u = 4u$の相異なる$2$解を持つ（$2u \\ne 0$）。よって$C^\\infty(\\mathbb{F}_{25}) = \\{(0, u),\\, (0, 4u)\\}$、すなわち**$N_2^\\infty = 2$**となり、$n = 1 \\to 2$で無限遠点の個数が$0$個から$2$個へ増える（これは<!--ref:curve-models-zeta#prop-36-1|§{n}.3 命題 {n}.1-->[§36.3 命題 36.1](../chapters/ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->の分類$N_n^\\infty = 1 + (-1)^n$と一致する）。

   最後に$n = 1$でのアフィン有理点$C^{\\mathrm{aff}}(\\mathbb{F}_5)$を列挙する。$x = 0$では$f(0) = -2 \\equiv 3 \\pmod 5$となり平方元でないため解なし。$x \\in \\{1, 2, 3, 4\\} = \\mathbb{F}_5^\\times$ではフェルマーの小定理（<!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)）より$x^4 = 1$ゆえ$f(x) = 2(1 - 1) = 0$となり、各$x$に$y = 0$の$1$点ずつが対応する。したがって

   $$
   C^{\\mathrm{aff}}(\\mathbb{F}_5) = \\bigl\\{(1, 0),\\, (2, 0),\\, (3, 0),\\, (4, 0)\\bigr\\}
   $$

   であり、$N_1^{\\mathrm{aff}} = 4$、よって$N_1 = N_1^{\\mathrm{aff}} + N_1^\\infty = 4 + 0 = 4$を得る。$\\blacksquare$
:::

---

<a id="exr-36-2"></a>
### 問題 36.2（計算｜★★☆）
素体$\\mathbb{F}_3$上の曲線$E\\colon y^2 = f(x)$（$f(x) := x^3 - x \\in \\mathbb{F}_3[x]$）と、$2$次拡大体$\\mathbb{F}_9 := \\mathbb{F}_3[u]/(u^2 + 1) = \\{a + bu : a, b \\in \\mathbb{F}_3\\}$（$u^2 = -1$）を考える。

1. $f(x) = x^3 - x$が$\\mathbb{F}_3[x]$内で無平方であることを確かめ、$\\mathbb{F}_3$上の有理点個数$N_1 = \\#E(\\mathbb{F}_3)$を求めよ。
2. 任意の元$x = a + bu \\in \\mathbb{F}_9$（$a, b \\in \\mathbb{F}_3$）に対して$x^3 - x = bu$が成り立つこと、および非零元$\\pm u \\in \\mathbb{F}_9^\\times$がいずれも$\\mathbb{F}_9$の平方元であることを示し、$\\mathbb{F}_9$上の有理点個数$N_2 = \\#E(\\mathbb{F}_9)$を求めよ。

::: details ヒント
1. 形式導関数$f'(x)$を標数$3$で計算し、<!--ref:curve-models-zeta#lem-36-1|第{n}章 §{n}.1 補題 {n}.1-->[第36章 §36.1 補題 36.1](../chapters/ch36-curves-and-closed-points.md#lem-36-1)<!--/ref-->と<!--ref:curve-models-zeta#prop-36-1|§{n}.3 命題 {n}.1-->[§36.3 命題 36.1](../chapters/ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->を適用したうえで、$\\mathbb{F}_3 = \\{0, 1, 2\\}$を代入します。
2. 標数$3$では$(a + bu)^3 = a^3 + b^3 u^3$となります。$a^3 = a,\\ b^3 = b,\\ u^3 = -u$を使って$x^3 - x$を整理し、$(1 - u)^2$および$(1 + u)^2$を展開して$\\pm u$の平方根を具体的に見つけましょう。
:::

::: details 解答
1. 標数$3$において$f'(x) = 3x^2 - 1 = -1 \\in \\mathbb{F}_3^\\times$であるから、$\\gcd(f, f') = 1$が成り立つ。ゆえに<!--ref:curve-models-zeta#lem-36-1|第{n}章 §{n}.1 補題 {n}.1-->[第36章 §36.1 補題 36.1](../chapters/ch36-curves-and-closed-points.md#lem-36-1)<!--/ref-->より$f$は無平方であり、次数$d = 3$（奇数）なので種数は$g = 1$、<!--ref:curve-models-zeta#prop-36-1|§{n}.3 命題 {n}.1-->[§36.3 命題 36.1](../chapters/ch36-curves-and-closed-points.md#prop-36-1)<!--/ref--> (2)よりすべての$n \\in \\mathbb{N}$に対して$N_n^\\infty = 1$である。

   $\\mathbb{F}_3 = \\{0, 1, 2\\}$上のすべての元$x$は<!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)により$x^3 - x = 0$を満たす。よって各$x \\in \\mathbb{F}_3$に対して$y^2 = 0$の解は$y = 0$の$1$個ずつ（$(0, 0), (1, 0), (2, 0)$の$3$点）となり、$N_1^{\\mathrm{aff}} = 3$、無限遠点$N_1^\\infty = 1$を加えて

   $$
   N_1 = N_1^{\\mathrm{aff}} + N_1^\\infty = 3 + 1 = 4
   $$

   を得る。

2. $x = a + bu \\in \\mathbb{F}_9$（$a, b \\in \\mathbb{F}_3$）をとる。標数$3$の二項べき公式（<!--ref:finite-fields#lem-33-1|第{n}章 §{n}.1 補題 {n}.1-->[第33章 §33.1 補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)）より$(a + bu)^3 = a^3 + b^3 u^3$であり、$a, b \\in \\mathbb{F}_3$については$a^3 = a,\\ b^3 = b$、また$u^2 = -1$より$u^3 = u^2 \\cdot u = -u$が成り立つ。したがって$\\mathbb{F}_3$で$-2 = 1$に注意すれば、

   $$
   \\begin{aligned}
   x^3 - x
   &= (a - bu) - (a + bu) \\\\
   &= -2bu = bu
   \\end{aligned}
   $$

   が得られる。

   次に非零元$\\pm u \\in \\mathbb{F}_9^\\times$の平方性を調べる。$u^2 = -1$かつ$\\mathbb{F}_3$で$2 = -1,\\ -2 = 1$を用いると、

   $$
   \\begin{aligned}
   (1 - u)^2 &= 1 - 2u + u^2 = -2u = u, \\\\
   (1 + u)^2 &= 1 + 2u + u^2 = 2u = -u
   \\end{aligned}
   $$

   が成り立つ。$1 \\mp u \\ne 0$であるため、$y^2 = u$は相異なる$2$解$y = \\pm(1 - u)$（すなわち$1 - u$と$2 + u$）を持ち、$y^2 = -u$は相異なる$2$解$y = \\pm(1 + u)$（すなわち$1 + u$と$2 + 2u$）を持つ。よって$\\pm u$はいずれも$\\mathbb{F}_9^\\times$の平方元である。

   以上を$b \\in \\mathbb{F}_3 = \\{0, 1, 2\\}$ごとに集計する（各$b$につき$a \\in \\mathbb{F}_3$は$3$通り）：
   - **$b = 0$のとき**
     $x^3 - x = 0$ゆえ$y = 0$の$1$解ずつで計$3 \\times 1 = 3$点。
   - **$b = 1$のとき**
     $x^3 - x = u$ゆえ$y = \\pm(1 - u)$の$2$解ずつで計$3 \\times 2 = 6$点。
   - **$b = 2$のとき**
     $x^3 - x = 2u = -u$ゆえ$y = \\pm(1 + u)$の$2$解ずつで計$3 \\times 2 = 6$点。

   ゆえに$N_2^{\\mathrm{aff}} = 3 + 6 + 6 = 15$であり、無限遠点$N_2^\\infty = 1$を加えて

   $$
   N_2 = N_2^{\\mathrm{aff}} + N_2^\\infty = 15 + 1 = 16
   $$

   を得る。$\\blacksquare$
:::
`,e={};export{e as figures,n as rawExerciseMarkdown,$ as rawMarkdown};
