const $=`# 第<!--chnum:frobenius-function-field-->35<!--/chnum-->章 多項式環のゼータ関数と平行世界の辞書——既約多項式定理と積公式

前章の<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref-->で私たちは、有限体の拡大$\\mathbb{F}_{q^n}/\\mathbb{F}_q$のフロベニウス軌道分解から次数恒等式$q^n = \\sum_{d \\mid n} d\\,I_q(d)$（たとえば$\\mathbb{F}_4/\\mathbb{F}_2$における$4 = 1 \\cdot 2 + 2 \\cdot 1$）を導いた。しかし軌道分解の計算だけでは、この等式がゼータ関数やオイラー積とどう結びつき、一般の次数$d$に既約多項式が何個あって主項$q^d/d$からどれだけずれるのかまではまだ取り出せていない。また多項式環$\\mathbb{F}_q[T]$の世界ですでに平方根誤差が現れるのだとすれば、なぜ私たちはそこで立ち止まらず、さらに「曲線」へ進む必要があるのだろうか。

第VI部「有限体で素数を数え直す」の締めくくりとなる本章では、多項式環$\\mathbb{F}_q[T]$のモニック多項式を自然数、モニック既約多項式を素数に見立ててゼータ関数を組み、なぜ整数の世界よりはるかに明快な姿が現れるのかを確かめつつ、その到達点と限界の両方を見届ける。実際、整数環$\\mathbb{Z}$のゼータ関数$\\zeta(s) = \\sum_{n=1}^\\infty n^{-s}$（$\\operatorname{Re}(s) > 1$）では、$n^{-s} = \\exp(-s\\log n)$に現れる$\\log n$が等間隔ではなく、整数の素数分布の誤差の評価は零点の実部と関係していた（<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->）。これに対し、$\\mathbb{F}_q[T]$のモニック多項式$f$にはノルム$\\mathrm{N}(f) = q^{\\deg f}$が定まり、次数$d = \\deg f \\in \\mathbb{Z}_{\\ge 0}$に対して$\\mathrm{N}(f)^{-s} = \\exp(-s\\cdot d\\log q)$の$d\\log q$が等間隔になる。ここで$\\frac{1}{n}$と$\\frac{1}{q^d}$は$s = 1$における個々の重みにすぎず、それらの総和（$\\sum_{n=1}^\\infty \\frac{1}{n}$や、次数$d$のモニック多項式$q^d$個にわたる$\\sum_{d=0}^\\infty q^d\\cdot\\frac{1}{q^d}$）はいずれも発散するが、$\\operatorname{Re}(s) > 1$では同じ重み$q^{-ds} = u^d$（$u = q^{-s},\\ 0 < \\lvert u\\rvert < \\frac{1}{q}$）を持つ次数$d$のモニック多項式がちょうど$q^d$個ずつ揃うため、無限和は単一変数$u$の等比級数$\\sum_{d=0}^\\infty q^d u^d$へまとまり、$\\frac{1}{1 - qu}$という初等的な有理関数へ閉じるのである。

本章は次の道筋で進み、多項式環のゼータ関数から数体と関数体の「平行世界の辞書」までを完結させる：

- **<!--ref:frobenius-function-field#sec-35-1|§{n}.1-->[§35.1](#sec-35-1)<!--/ref-->（モニック多項式のゼータ関数）**
  アフィン・ゼータ関数$Z_{\\mathbb{F}_q[T]}(u) = \\frac{1}{1 - qu}$のオイラー積・有理型接続・対数微分を確立し、多項式版チェビシェフ関数$\\psi_q(n) = q^n$を導く。
- **<!--ref:frobenius-function-field#sec-35-2|§{n}.2-->[§35.2](#sec-35-2)<!--/ref-->（既約多項式の個数と平方根誤差）**
  メビウス反転から既約多項式の明示個数公式$I_q(d)$と絶対定数$2$付きの無条件な平方根誤差評価を証明する。
- **<!--ref:frobenius-function-field#sec-35-3|§{n}.3-->[§35.3](#sec-35-3)<!--/ref-->（無限遠と積公式・関数等式）**
  無限遠素点$\\infty$を導入して有理関数体$\\mathbb{F}_q(T)$の積公式と、射影直線$\\mathbb{P}^1$の完備化ゼータ関数$Z_{\\mathbb{P}^1}(u)$の対称な関数等式を証明する。
- **<!--ref:frobenius-function-field#sec-35-4|§{n}.4-->[§35.4](#sec-35-4)<!--/ref-->（数体と関数体の対応）**
  有理数体$\\mathbb{Q}$と$\\mathbb{F}_q(T)$の対応表およびフロベニウス写像の有無をはじめとする$3$つの本質的差異を整理し、$\\mathbb{P}^1$には未知の零点も点個数の誤差も現れないため第VII部（<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）の曲線へ進む必要性を計算例で確かめる。

---

<a id="sec-35-1"></a>
## §35.1 モニック多項式のゼータ関数

::: prereq
### フォン・マンゴルト関数とゼータ関数のオイラー積 | <!--ref:arithmetic-abel#def-2-2|第{n}章 §{n}.2 定義 {n}.2-->[第2章 §2.2 定義 2.2](./ch02-arithmetic-and-abel-summation.md#def-2-2)<!--/ref-->・<!--ref:zeta-euler#thm-4-3|第{n}章 §{n}.3 定理 {n}.3-->[第4章 §4.3 定理 4.3](./ch04-zeta-and-euler-product.md#thm-4-3)<!--/ref-->
整数環上のフォン・マンゴルト関数$\\Lambda(n)$の定義と、正の整数にわたるゼータ級数が素数にわたるオイラー積へ分解される構造。

### べき級数の収束半径・係数一意性・一致の定理と無限積の対数微分 | <!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->・<!--ref:complex-powers#thm-6-3|定理 {n}.3-->[定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->・<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:infinite-products#thm-11-1|第{n}章 §{n}.1 定理 {n}.1-->[第11章 §11.1 定理 11.1](./ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref-->
コーシー＝アダマールの収束半径公式、収束円板内のテイラー係数の一意性、正則関数の一致の定理、および広義一様収束する無限積の収束と項別対数微分。

### $\\mathbb{F}_q[T]$の次数規約・割り算とモニック既約分解の一意性 | <!--ref:polynomial-rings#def-32-3|第{n}章 §{n}.3 定義 {n}.3-->[第32章 §32.3 定義 32.3](./ch32-ideals-and-polynomial-rings.md#def-32-3)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|補題 {n}.2-->[補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->
零多項式の次数$\\deg 0 = -\\infty$の規約、割り算の原理と単元群$(\\mathbb{F}_q[T])^\\times = \\mathbb{F}_q^\\times$、およびモニック既約多項式への一意分解。
:::

<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->でリーマン・ゼータ関数$\\zeta(s) = \\sum_{n=1}^\\infty n^{-s}$を導入したとき、正の整数$n \\in \\mathbb{N}$が素数の積の標準代表になっていたのは、整数環$\\mathbb{Z}$の単元群が$\\mathbb{Z}^\\times = \\{\\pm 1\\}$であり、各非零整数の単元倍の組$\\{\\pm n\\}$から常に正の代表$n > 0$を1つ選べるからであった。多項式環$\\mathbb{F}_q[T]$では単元群が定数非零元$(\\mathbb{F}_q[T])^\\times = \\mathbb{F}_q^\\times$（位数$q - 1$）であるため、各非零多項式$g \\in \\mathbb{F}_q[T] \\setminus \\{0\\}$の単元倍の類から最高次係数を$1$に正規化した**モニック多項式**がただ1つ定まる。そこでモニック多項式全体を$\\mathbb{F}_q[T]$版の自然数に見立て、ゼータ関数を定義しよう。

<a id="def-35-1"></a>
> **定義 35.1（モニック多項式・多項式ノルム・多項式フォン・マンゴルト関数）**
> 素数冪$q = p^r$を固定する。
> 1. $\\mathbb{F}_q[T]$におけるモニック多項式全体の集合を$\\mathcal{M}_q$と表し、次数$d \\in \\mathbb{Z}_{\\ge 0}$ごとの部分集合を$\\mathcal{M}_q(d) := \\{f \\in \\mathcal{M}_q : \\deg f = d\\}$とする。また各次数$d \\in \\mathbb{N}$のモニック既約多項式全体の集合を$\\mathcal{I}_q(d)$、その個数を$I_q(d) := \\#\\mathcal{I}_q(d)$とおき、モニック既約多項式全体の集合を$\\mathcal{I}_q := \\bigsqcup_{d=1}^\\infty \\mathcal{I}_q(d)$と表す（非零の$0$次多項式は単元であり既約元に含めない）。
> 2. 各モニック多項式$f \\in \\mathcal{M}_q$に対し、剰余環$\\mathbb{F}_q[T]/(f)$の元の個数を$f$の**ノルム**（norm）と呼び、
>
>    $$
>    \\mathrm{N}(f) := \\#\\bigl(\\mathbb{F}_q[T]/(f)\\bigr) = q^{\\deg f}
>    $$
>
>    と定める。実際、$d = \\deg f \\ge 1$では割り算の原理（<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)）により各剰余類が$\\deg R < d$なる余り$R$（係数$q^d$通り）で一意に代表され、$f = 1$（$\\deg 1 = 0$）では$(1) = \\mathbb{F}_q[T]$より$\\mathbb{F}_q[T]/(1)$は零元のみの一元環となって$\\mathrm{N}(1) = 1 = q^0$を満たす。また積$fg$に対して$\\mathrm{N}(fg) = q^{\\deg f + \\deg g} = \\mathrm{N}(f)\\mathrm{N}(g)$である。
> 3. **多項式フォン・マンゴルト関数**$\\Lambda_q\\colon \\mathcal{M}_q \\to \\mathbb{Z}_{\\ge 0}$を次で定める（<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)の一意分解により$P$と$k$は一意に定まるため良定義である）：
>
>    $$
>    \\Lambda_q(f) := \\begin{cases} \\deg P & (f = P^k,\\ P \\in \\mathcal{I}_q,\\ k \\in \\mathbb{N}\\text{のとき}), \\\\ 0 & (\\text{それ以外のとき}). \\end{cases}
>    $$
>
>    （なお$\\log\\mathrm{N}(P) = (\\deg P)\\log q$ゆえ、$\\Lambda_q(f)\\log q$が整数版$\\Lambda(n)$の対応物である。）

ここで**次数$d = 0$のモニック定数多項式$f = 1$を数え落とさない**よう注意しよう<!--mn:mn-35-1-->。零多項式$0$は<!--ref:polynomial-rings#def-32-3|第{n}章 定義 {n}.3-->[第32章 定義 32.3](./ch32-ideals-and-polynomial-rings.md#def-32-3)<!--/ref-->の規約により$\\deg 0 = -\\infty$であり$\\mathcal{M}_q$に含まれない一方、定数多項式$f(T) = 1$は次数$0$のモニック多項式であって$\\mathcal{M}_q(0) = \\{1\\}$（元の個数は$1 = q^0$）となる。一般の次数$d \\in \\mathbb{Z}_{\\ge 0}$のモニック多項式は$T^d + c_{d-1}T^{d-1} + \\cdots + c_0$（$c_0, \\dots, c_{d-1} \\in \\mathbb{F}_q$）と一意に書けるため、$d = 0$を含めたすべての$d \\in \\mathbb{Z}_{\\ge 0}$に対して$\\#\\mathcal{M}_q(d) = q^d$が成り立つ。

::: margin mn-35-1 | 落とし穴に注意 | 次数$d = 0$のモニック定数多項式$f = 1$を数え落とさない
$\\mathcal{M}_q(0) = \\{1\\}$を和に含めると$Z_{\\mathbb{F}_q[T]}(u) = 1 + qu + q^2 u^2 + \\cdots = \\frac{1}{1 - qu}$となり、モニック既約多項式にわたるオイラー積$\\prod_{P \\in \\mathcal{I}_q} (1 - u^{\\deg P})^{-1}$の定数項$1$と一致します。$d \\ge 1$だけで和をとると$\\frac{qu}{1 - qu}$となり、このオイラー積と一致しなくなります。
:::

ゼータ関数とオイラー積を扱う際には、**形式べき級数環$\\mathbb{Z}[[u]]$における代数的等式**と**複素数$u \\in \\mathbb{C}$を代入する解析的等式**の2つの層を区別しておこう。各次数$d \\ge 1$のモニック既約多項式の個数は$I_q(d) \\le q^d < \\infty$と有限であるため、$\\mathbb{Z}[[u]]$において任意の固定した次数$N \\in \\mathbb{Z}_{\\ge 0}$以下の係数に寄与する既約多項式は$\\deg P \\le N$の有限個に限られる。よって収束を議論する以前の形式展開として、<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)の一意分解から

$$
\\begin{aligned}
\\prod_{P \\in \\mathcal{I}_q} (1 - u^{\\deg P})^{-1}
&= \\prod_{P \\in \\mathcal{I}_q} \\left(\\sum_{e=0}^\\infty u^{e\\deg P}\\right) \\\\
&= \\sum_{f \\in \\mathcal{M}_q} u^{\\deg f} \\\\
&= \\sum_{n=0}^\\infty q^n u^n \\\\
&= (1 - qu)^{-1}
\\end{aligned}
$$

が成立する。一方、$u$や$s$に複素数を代入して極限や項別対数微分を行うには、絶対収束および広義一様収束の評価が必要になる。次の定理でこのゼータ関数の解析的性質と対数微分による次数恒等式を確立しよう。

<a id="thm-35-1"></a>
> **定理 35.1（無条件：$\\mathbb{F}_q[T]$のゼータ関数・オイラー積と対数微分）**
> 素数冪$q = p^r \\ge 2$を固定し、複素変数$u \\in \\mathbb{C}$および$s = \\sigma + it \\in \\mathbb{C}$を$u = q^{-s} = e^{-s\\log q}$で結ぶ（$\\operatorname{Re}(s) > 1$は$0 < \\lvert u\\rvert < \\frac{1}{q}$に対応し、$u = 0$は$s \\in \\mathbb{C}$のどの点にも対応しない）。
> 1. **絶対収束・オイラー積・有理関数と有理型解析接続**
>    開円板$\\lvert u\\rvert < \\frac{1}{q}$（$u = q^{-s}$のもとで開半平面$\\operatorname{Re}(s) > 1$）において、以下の級数とモニック既約多項式$P \\in \\mathcal{I}_q$にわたる無限積はともに絶対収束かつ広義一様収束し、等式
>
>    $$
>    \\begin{aligned}
>    Z_{\\mathbb{F}_q[T]}(u)
>    &:= \\sum_{f \\in \\mathcal{M}_q} u^{\\deg f} \\\\
>    &= \\prod_{P \\in \\mathcal{I}_q} \\left(1 - u^{\\deg P}\\right)^{-1} \\\\
>    &= \\frac{1}{1 - qu}, \\\\
>    \\zeta_{\\mathbb{F}_q[T]}(s)
>    &:= \\sum_{f \\in \\mathcal{M}_q} \\frac{1}{\\mathrm{N}(f)^s} \\\\
>    &= \\prod_{P \\in \\mathcal{I}_q} \\left(1 - \\mathrm{N}(P)^{-s}\\right)^{-1} \\\\
>    &= \\frac{1}{1 - q^{1 - s}}
>    \\end{aligned}
>    $$
>
>    が成り立つ（$\\lvert u\\rvert \\ge \\frac{1}{q}$すなわち$\\operatorname{Re}(s) \\le 1$において、次数順に並べた級数$\\sum_{n=0}^\\infty q^n u^n$は発散し、したがって和$\\sum_{f \\in \\mathcal{M}_q} u^{\\deg f}$は絶対収束しない。なお境界$\\lvert u\\rvert = \\frac{1}{q}$上でのオイラー積の条件収束性についてはここでは主張しない）。
>
>    さらに右辺$\\frac{1}{1 - qu}$によって$Z_{\\mathbb{F}_q[T]}(u)$は$u$の**有理関数**として$\\mathbb{C} \\setminus \\{\\frac{1}{q}\\}$へ解析接続され、右辺$\\frac{1}{1 - q^{1 - s}}$によって$\\zeta_{\\mathbb{F}_q[T]}(s)$は全平面$\\mathbb{C}$上の**有理型関数**へ一意的に解析接続される。後者は直線$\\operatorname{Re}(s) = 1$上の点$s_k := 1 + \\frac{2\\pi i k}{\\log q}$（$k \\in \\mathbb{Z}$）にのみ留数$\\frac{1}{\\log q}$の単純極を持ち、$\\mathbb{C}$全域に零点を持たない。
> 2. **対数微分と多項式版フォン・マンゴルト恒等式**
>    $\\lvert u\\rvert < \\frac{1}{q}$上では$Z_{\\mathbb{F}_q[T]}(u)$の対数微分を通じて
>
>    $$
>    \\begin{aligned}
>    u\\frac{Z_{\\mathbb{F}_q[T]}'(u)}{Z_{\\mathbb{F}_q[T]}(u)}
>    &= \\frac{qu}{1 - qu} \\\\
>    &= \\sum_{n=1}^\\infty q^n u^n \\\\
>    &= \\sum_{f \\in \\mathcal{M}_q} \\Lambda_q(f)\\,u^{\\deg f}
>    \\end{aligned}
>    $$
>
>    が絶対かつ広義一様収束する級数として成り立つ。したがってすべての次数$n \\in \\mathbb{N}$に対して誤差ゼロの等式
>
>    $$
>    \\begin{aligned}
>    \\psi_q(n)
>    &:= \\sum_{f \\in \\mathcal{M}_q(n)} \\Lambda_q(f) \\\\
>    &= \\sum_{d \\mid n} d\\,I_q(d) = q^n
>    \\end{aligned}
>    $$
>
>    が得られる（$\\psi_q(n)$は多項式版第2チェビシェフ関数である）。

**証明.** **(1)** $\\mathcal{M}_q(n)$の元の個数がすべての$n \\in \\mathbb{Z}_{\\ge 0}$で$q^n$であることから、次数順にまとめた級数はべき級数$\\sum_{n=0}^\\infty q^n u^n$となる。コーシー＝アダマールの公式（<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->）を$c_n = q^n$へ適用すると$\\limsup_{n\\to\\infty}\\lvert c_n\\rvert^{1/n} = q$ゆえ収束半径は$R = \\frac{1}{q}$であり、開円板$\\lvert u\\rvert < \\frac{1}{q}$上で絶対かつ広義一様収束して$\\frac{1}{1 - qu}$に一致する。また$\\sum_{f \\in \\mathcal{M}_q} \\lvert u\\rvert^{\\deg f} = \\sum_{n=0}^\\infty (q\\lvert u\\rvert)^n < \\infty$より順序に依らず絶対収束する。一方$\\lvert u\\rvert \\ge \\frac{1}{q}$では次数$n$ごとの項の絶対値$\\lvert q^n u^n\\rvert \\ge 1$が$0$に収束しないため、次数順に並べた級数$\\sum_{n=0}^\\infty q^n u^n$は発散し、絶対収束も成り立たない。

次にオイラー積の収束と一致を示す。任意の$0 < \\rho < \\frac{1}{q}$に対して閉円板$K := \\overline{D(0, \\rho)}$上で

$$
\\begin{aligned}
\\sum_{P \\in \\mathcal{I}_q} \\sup_{u \\in K} \\lvert u^{\\deg P}\\rvert
&= \\sum_{d=1}^\\infty I_q(d)\\,\\rho^d \\\\
&\\le \\sum_{d=1}^\\infty q^d \\rho^d < \\infty
\\end{aligned}
$$

が成り立つ。したがって正則関数の無限積の収束定理（<!--ref:infinite-products#thm-11-1|第{n}章 定理 {n}.1-->[第11章 定理 11.1](./ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref--> (1), (2)）を$1 + f_P(u) = 1 - u^{\\deg P}$（$\\lvert u\\rvert < \\frac{1}{q}$上では$0$にならない）へ適用すれば、積$\\prod_{P \\in \\mathcal{I}_q}(1 - u^{\\deg P})$は開円板$\\lvert u\\rvert < \\frac{1}{q}$上で広義一様かつ各点絶対収束する非零正則関数を定める。また$u \\in K$では$z := u^{\\deg P}$が$\\lvert z\\rvert \\le \\rho^{\\deg P} \\le \\rho < 1$を満たすから、

$$
\\begin{aligned}
\\bigl\\lvert (1 - z)^{-1} - 1\\bigr\\rvert
&= \\frac{\\lvert z\\rvert}{\\lvert 1 - z\\rvert} \\\\
&\\le \\frac{\\lvert z\\rvert}{1 - \\rho}
\\end{aligned}
$$

より$\\sum_{P \\in \\mathcal{I}_q}\\sup_{u \\in K}\\bigl\\lvert (1 - u^{\\deg P})^{-1} - 1\\bigr\\rvert \\le \\frac{1}{1 - \\rho}\\sum_{d=1}^\\infty q^d \\rho^d < \\infty$も従い、同じ定理より逆数側の無限積$\\prod_{P \\in \\mathcal{I}_q}(1 - u^{\\deg P})^{-1}$も開円板$\\lvert u\\rvert < \\frac{1}{q}$上で絶対かつ広義一様に収束する。

さらにその極限が級数$Z_{\\mathbb{F}_q[T]}(u)$に一致することを確かめるため、有限部分集合$\\mathcal{F}_N := \\{P \\in \\mathcal{I}_q : \\deg P \\le N\\}$に対する有限積との差を評価しよう。任意の$N \\in \\mathbb{N}$と$\\lvert u\\rvert < \\frac{1}{q}$に対し、$P \\in \\mathcal{F}_N$の有限積を絶対収束する等比級数$\\sum_{e=0}^\\infty u^{e\\deg P}$の有限個の積として展開し、<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)の一意分解を用いると、

$$
\\prod_{\\deg P \\le N} \\left(1 - u^{\\deg P}\\right)^{-1}
= \\sum_{\\substack{f \\in \\mathcal{M}_q \\\\ P \\mid f \\implies \\deg P \\le N}} u^{\\deg f}
$$

が得られる。この和には$\\deg f \\le N$であるすべての$f \\in \\mathcal{M}_q$が含まれるため、$Z_{\\mathbb{F}_q[T]}(u)$との差には$\\deg f > N$のモニック多項式しか残らず、

$$
\\begin{aligned}
\\left\\lvert Z_{\\mathbb{F}_q[T]}(u) - \\prod_{\\deg P \\le N} \\left(1 - u^{\\deg P}\\right)^{-1} \\right\\rvert
&\\le \\sum_{n = N + 1}^\\infty q^n \\lvert u\\rvert^n \\\\
&= \\frac{(q\\lvert u\\rvert)^{N+1}}{1 - q\\lvert u\\rvert}
\\xrightarrow{N \\to \\infty} 0
\\end{aligned}
$$

となる。上で示した逆数側の絶対収束性により無限積の値は因子の順序に依らないから、$\\lvert u\\rvert < \\frac{1}{q}$上で$Z_{\\mathbb{F}_q[T]}(u) = \\prod_{P \\in \\mathcal{I}_q}(1 - u^{\\deg P})^{-1} = \\frac{1}{1 - qu}$が成立する。$u = q^{-s}$とおけば$0 < \\lvert u\\rvert < \\frac{1}{q} \\iff \\operatorname{Re}(s) > 1$、かつ$u^{\\deg f} = q^{-(\\deg f)s} = \\mathrm{N}(f)^{-s}$であるから、$\\zeta_{\\mathbb{F}_q[T]}(s) = \\frac{1}{1 - q^{1-s}}$も直ちに従う。

接続の性質については、右辺$\\frac{1}{1 - qu}$は$u = \\frac{1}{q}$のみに単純極を持つ有理関数である。また$s$変数では$\\frac{1}{1 - q^{1-s}} = \\frac{1}{1 - e^{(1 - s)\\log q}}$の分母が整関数であり、零点集合は$(1 - s)\\log q \\in 2\\pi i\\mathbb{Z}$すなわち$s_k = 1 + \\frac{2\\pi i k}{\\log q}$（$k \\in \\mathbb{Z}$）に限られる。各$s_k$で分母の導関数は$(\\log q)q^{1 - s_k} = \\log q \\ne 0$ゆえすべて単純極で留数は$\\frac{1}{\\log q}$、分子は定数$1 \\ne 0$ゆえ$\\mathbb{C}$全域に零点は存在しない（解析接続の一意性は一致の定理<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->による）。

**(2)** $\\lvert u\\rvert < \\frac{1}{q}$上で$Z_{\\mathbb{F}_q[T]}(u)^{-1} = \\prod_{P \\in \\mathcal{I}_q}(1 - u^{\\deg P}) = 1 - qu$に対して、<!--ref:infinite-products#thm-11-1|第{n}章 定理 {n}.1-->[第11章 定理 11.1](./ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref--> (3)（無限積の項別対数微分、各コンパクト部分集合上の絶対・一様収束）を適用し、$-u$を掛けて符号を反転させると、

$$
\\begin{aligned}
u\\frac{Z_{\\mathbb{F}_q[T]}'(u)}{Z_{\\mathbb{F}_q[T]}(u)}
&= \\frac{qu}{1 - qu} \\\\
&= \\sum_{n=1}^\\infty q^n u^n \\\\
&= \\sum_{P \\in \\mathcal{I}_q} \\frac{(\\deg P)\\,u^{\\deg P}}{1 - u^{\\deg P}}
\\end{aligned}
$$

となる。

各既約多項式$P \\in \\mathcal{I}_q$ごとに$\\frac{(\\deg P)\\,u^{\\deg P}}{1 - u^{\\deg P}} = \\sum_{k=1}^\\infty (\\deg P)\\,u^{k\\deg P}$と展開すると、$\\lvert u\\rvert < \\frac{1}{q}$において二重級数は

$$
\\begin{aligned}
\\sum_{P \\in \\mathcal{I}_q} \\sum_{k=1}^\\infty (\\deg P)\\,\\lvert u\\rvert^{k\\deg P}
&= \\sum_{P \\in \\mathcal{I}_q} \\frac{(\\deg P)\\,\\lvert u\\rvert^{\\deg P}}{1 - \\lvert u\\rvert^{\\deg P}} \\\\
&< \\infty
\\end{aligned}
$$

と絶対収束する（$\\frac{1}{1 - \\lvert u\\rvert^{\\deg P}} \\le \\frac{1}{1 - q^{-1}}$かつ$\\sum_P (\\deg P)\\lvert u\\rvert^{\\deg P} \\le \\sum_{d=1}^\\infty d q^d \\lvert u\\rvert^d < \\infty$による）。よって無条件に和の順序を並べ替えて次数$n = k\\deg P$ごとにまとめれば、定義より$\\Lambda_q(P^k) = \\deg P$、その他の$f \\in \\mathcal{M}_q$では$\\Lambda_q(f) = 0$であるから、

$$
\\begin{aligned}
\\sum_{n=1}^\\infty q^n u^n
&= \\sum_{P \\in \\mathcal{I}_q} \\sum_{k=1}^\\infty \\Lambda_q(P^k)\\,u^{\\deg(P^k)} \\\\
&= \\sum_{f \\in \\mathcal{M}_q} \\Lambda_q(f)\\,u^{\\deg f} \\\\
&= \\sum_{n=1}^\\infty \\left(\\sum_{f \\in \\mathcal{M}_q(n)} \\Lambda_q(f)\\right) u^n \\\\
&= \\sum_{n=1}^\\infty \\left(\\sum_{d \\mid n} d\\,I_q(d)\\right) u^n
\\end{aligned}
$$

が$\\lvert u\\rvert < \\frac{1}{q}$上で成り立つ（最後の等号では$\\deg(P^k) = k\\deg P = n$ゆえ$d := \\deg P$が$n$を割り切るごとに$P \\in \\mathcal{I}_q(d)$の寄与$d$がちょうど1回ずつ数えられる）。べき級数のテイラー係数の一意性（<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref--> (3)）により、すべての$n \\in \\mathbb{N}$で$\\psi_q(n) = \\sum_{d \\mid n} d\\,I_q(d) = q^n$が成立する。$\\blacksquare$

---

<a id="sec-35-2"></a>
## §35.2 既約多項式の個数と平方根誤差

::: prereq
### メビウス関数とメビウス反転公式 | <!--ref:arithmetic-abel#def-2-2|第{n}章 §{n}.2 定義 {n}.2-->[第2章 §2.2 定義 2.2](./ch02-arithmetic-and-abel-summation.md#def-2-2)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-2|定理 {n}.2-->[定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref-->
すべての正の整数$n \\in \\mathbb{N}$に対するメビウス関数$\\mu(n)$の定義（$n = 1$で$1$、相異なる$r$個の素数の積で$(-1)^r$、平方因子を持つとき$0$）と、メビウス反転公式$g(n) = \\sum_{d \\mid n} f(d) \\iff f(n) = \\sum_{d \\mid n} \\mu(d) g(n/d)$。

### 素数定理の誤差評価と平方根誤差 | <!--ref:pnt#thm-30-2|第{n}章 §{n}.3 定理 {n}.2-->[第30章 §30.3 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->・<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->
古典的無零点領域から無条件で導かれる誤差評価$\\pi(x) = \\operatorname{li}(x) + O(x\\exp(-c_2\\sqrt{\\log x}))$、およびリーマン予想と同値な平方根誤差評価。

### 任意次数の既約多項式・フロベニウス軌道分解と多項式版フォン・マンゴルト恒等式 | <!--ref:finite-fields#thm-33-1|第{n}章 §{n}.3 定理 {n}.1-->[第33章 §33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->・<!--ref:frobenius-orbits#thm-34-1|第{n}章 §{n}.2 定理 {n}.1-->[第34章 §34.2 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref-->・<!--ref:frobenius-function-field#thm-35-1|§{n}.1 定理 {n}.1-->[§35.1 定理 35.1](#thm-35-1)<!--/ref-->
任意次数既約多項式の存在、$X^{q^n} - X$の既約分解による次数恒等式$q^n = \\sum_{d \\mid n} d\\,I_q(d)$、および対数微分による$\\psi_q(n) = \\sum_{d \\mid n} d\\,I_q(d) = q^n$。
:::

<!--ref:frobenius-function-field#thm-35-1|定理 {n}.1-->[定理 35.1](#thm-35-1)<!--/ref--> (2)で得た恒等式$\\psi_q(n) = \\sum_{d \\mid n} d\\,I_q(d) = q^n$（あるいは<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (4)のフロベニウス軌道分解）では、整数世界の$\\psi(x) \\sim x$とは違って誤差項が一切現れない。ここにメビウスの反転公式を適用すれば、各次数$d$のモニック既約多項式の個数$I_q(d)$が閉じた明示式として求まる。しかも$d$より真に小さい正の約数$m \\mid d$（$m < d$）は必ず元の次数の半分以下（$m \\le \\lfloor d/2\\rfloor \\le d/2$）になるため、ノルム$q^d$で測れば高々$(q^d)^{1/2} = q^{d/2}$の寄与しか持たず、$I_q(d)$の主項$q^d/d$からのずれがすべての素数冪$q$と次数$d$について一様な平方根誤差で抑えられることが直ちに証明できる。

<a id="cor-35-1"></a>
> **系 35.1（無条件：既約多項式の個数公式と平方根誤差の一様上界）**
> 素数冪$q = p^r \\ge 2$を固定する。
> 1. **メビウス反転による既約多項式の個数公式**
>    すべての次数$d \\in \\mathbb{N}$に対して、$\\mathbb{F}_q[T]$内の次数$d$のモニック既約多項式の個数$I_q(d)$はメビウス関数$\\mu$を用いて次の明示公式で与えられる：
>
>    $$
>    I_q(d) = \\frac{1}{d}\\sum_{k \\mid d} \\mu(k)\\,q^{d/k}.
>    $$
>
>    とくにすべての素数冪$q \\ge 2$と$d \\in \\mathbb{N}$に対して$I_q(d) \\ge 1$が成り立つ。
> 2. **一様定数付きの既約多項式定理**
>    すべての素数冪$q \\ge 2$とすべての次数$d \\in \\mathbb{N}$に対して**一様に**（$d = 1$では左辺$= 0$）、次の平方根型の誤差評価が成り立つ：
>
>    $$
>    \\begin{aligned}
>    \\left\\lvert I_q(d) - \\frac{q^d}{d}\\right\\rvert
>    &\\le \\frac{1}{d}\\cdot\\frac{q\\bigl(q^{\\lfloor d/2\\rfloor} - 1\\bigr)}{q - 1} \\\\
>    &\\le \\frac{2\\,q^{d/2}}{d}.
>    \\end{aligned}
>    $$
>
>    すなわち$q, d$に依らない絶対定数$2$（$q \\ge 3$ではさらに$\\frac{3}{2}$）による$I_q(d) = \\frac{q^d}{d} + O\\!\\left(\\frac{q^{d/2}}{d}\\right)$が成立し、誤差オーダー$\\frac{q^{d/2}}{d}$は$d = 2^h$（$h \\in \\mathbb{N}$）において最良である。

**証明.** **(1)** 関数$f(n) := n\\,I_q(n)$および$g(n) := q^n$（$n \\in \\mathbb{N}$）に対して、<!--ref:frobenius-function-field#thm-35-1|定理 {n}.1-->[定理 35.1](#thm-35-1)<!--/ref--> (2)（あるいは<!--ref:frobenius-orbits#thm-34-1|第{n}章 §{n}.2 定理 {n}.1-->[第34章 §34.2 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (4)）より$g(n) = \\sum_{d \\mid n} f(d)$がすべての$n \\in \\mathbb{N}$で成り立つ。したがってメビウスの反転公式（<!--ref:arithmetic-abel#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref--> (1)）を適用すると、すべての$d \\in \\mathbb{N}$に対して

$$
\\begin{aligned}
d\\,I_q(d) &= \\sum_{k \\mid d} \\mu(k)\\,q^{d/k}, \\\\
I_q(d) &= \\frac{1}{d}\\sum_{k \\mid d} \\mu(k)\\,q^{d/k}
\\end{aligned}
$$

が得られる。

さらに$d = 1$では$I_q(1) = q \\ge 2 \\ge 1$であり、$d \\ge 2$では$k = 1$の項を分離して残りの$1$以外の約数$k \\ge 2$に対応する真約数$m := d/k$（$1 \\le m \\le d - 1$）の寄与をすべて上から引くと、等比数列の和公式より

$$
\\begin{aligned}
d\\,I_q(d)
&\\ge q^d - \\sum_{m=1}^{d-1} q^m \\\\
&= q^d - \\frac{q^d - q}{q - 1} \\\\
&= \\frac{(q - 2)q^d + q}{q - 1} > 0
\\end{aligned}
$$

となるため、任意の素数冪$q \\ge 2$と任意の次数$d \\in \\mathbb{N}$に対して$I_q(d) \\ge 1$が従う（これは<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (4)における任意次数既約多項式の存在の数え上げによる別証でもある）。

**(2)** $d = 1$では$I_q(1) - \\frac{q^1}{1} = q - q = 0$であり主張は自明に成り立つ。$d \\ge 2$とする。$k \\mid d$かつ$k \\ge 2$ならば真約数$m := d/k$は必ず元の次数の半分以下、すなわち$1 \\le m \\le \\lfloor d/2\\rfloor$を満たす相異なる正整数を走る。よって$k = 1$の項$q^d$を差し引き、三角不等式と$\\lvert\\mu(k)\\rvert \\le 1$を適用すると、

$$
\\begin{aligned}
\\left\\lvert d\\,I_q(d) - q^d\\right\\rvert
&= \\left\\lvert \\sum_{\\substack{k \\mid d \\\\ k \\ge 2}} \\mu(k)\\,q^{d/k}\\right\\rvert \\\\
&\\le \\sum_{m=1}^{\\lfloor d/2\\rfloor} q^m \\\\
&= \\frac{q\\bigl(q^{\\lfloor d/2\\rfloor} - 1\\bigr)}{q - 1}
\\end{aligned}
$$

を得る。両辺を$d$で割れば第1の不等式が従う。さらにすべての$q \\ge 2$に対して$\\frac{q}{q - 1} = 1 + \\frac{1}{q - 1} \\le 2$（$q \\ge 3$では$\\le \\frac{3}{2}$）であり、$q^{\\lfloor d/2\\rfloor} - 1 < q^{d/2}$ゆえ第2の不等式

$$
\\left\\lvert I_q(d) - \\frac{q^d}{d}\\right\\rvert \\le \\frac{2\\,q^{d/2}}{d}
$$

がすべての素数冪$q \\ge 2$とすべての$d \\in \\mathbb{N}$について一様に成り立つ。

最後に$d = 2^h$（$h \\in \\mathbb{N}$）のとき、$d$の約数$k$のうち$\\mu(k) \\ne 0$すなわち無平方であるものは$k = 1$と$k = 2$のみであるから、

$$
I_q(2^h) = \\frac{q^{2^h} - q^{2^{h-1}}}{2^h} = \\frac{q^d}{d} - \\frac{q^{d/2}}{d}
$$

となり、誤差の絶対値$\\frac{q^{d/2}}{d}$が厳密に達成される。したがってオーダー$O(q^{d/2}/d)$はこれ以上改良できない。$\\blacksquare$<!--mn:mn-35-2-->

::: margin mn-35-2 | 誤差の起源の比較 | 誤差の絶対値$\\frac{q^{d/2}}{d}$が厳密に達成される
整数の世界では、<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->で証明した古典的評価が$\\pi(x) = \\operatorname{li}(x) + O\\bigl(x\\exp(-c_2\\sqrt{\\log x})\\bigr)$であり、平方根誤差$O(\\sqrt{x}\\log x)$はリーマン予想と同値です（<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->）。一方$\\mathbb{F}_q[T]$では$\\zeta_{\\mathbb{F}_q[T]}(s)$に零点がなく$\\psi_q(n) = q^n$が誤差ゼロで成り立つため、$I_q(d)$の平方根規模の誤差$O(q^{d/2}/d)$は$\\psi_q(d)$からメビウス反転によって高次の素数冪（$k \\ge 2$、次数$d/k \\le d/2$の既約多項式のべき）を取り除く際に生まれる寄与です。
:::

まず<!--ref:frobenius-function-field#cor-35-1|系 {n}.1-->[系 35.1](#cor-35-1)<!--/ref--> (1)の公式を$\\mathbb{F}_2$（$q = 2$）の次数$d = 2, 3$に当てはめてみよう。$d = 2$では約数$k = 1, 2$に対して
$I_2(2) = \\frac{1}{2}\\bigl(\\mu(1)\\cdot 2^2 + \\mu(2)\\cdot 2^1\\bigr) = \\frac{4 - 2}{2} = 1$
となり、<!--ref:frobenius-orbits#sec-34-3|第{n}章 §{n}.3-->[第34章 §34.3](./ch34-frobenius-orbits.md#sec-34-3)<!--/ref-->で見つけた唯一の$2$次既約多項式$X^2 + X + 1$の個数と一致する。同様に$d = 3$では約数$k = 1, 3$から$I_2(3) = \\frac{1}{3}(2^3 - 2^1) = 2$を得る（実際$T^3 + T + 1$と$T^3 + T^2 + 1$の$2$個である）。この計算をいくつかの小さな$q$と$d$へ広げた結果を、漸近主項$q^d/d$との比較として次の表にまとめる。

<a id="table-35-1"></a>

| $q$ | $d$ | $\\#\\mathcal{M}_q(d) = q^d$ | $I_q(d)$ | 主項 $q^d/d$ | 誤差 $I_q(d) - q^d/d$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $2$ | $0$ | $1$ | —（定数 $1$） | — | — |
| $2$ | $1$ | $2$ | $2$ | $2$ | $0$ |
| $2$ | $2$ | $4$ | $1$ | $2$ | $-1$ |
| $2$ | $3$ | $8$ | $2$ | $\\frac{8}{3}$ | $-\\frac{2}{3}$ |
| $2$ | $4$ | $16$ | $3$ | $4$ | $-1$ |
| $3$ | $1$ | $3$ | $3$ | $3$ | $0$ |
| $3$ | $2$ | $9$ | $3$ | $\\frac{9}{2}$ | $-\\frac{3}{2}$ |
| $3$ | $3$ | $27$ | $8$ | $9$ | $-1$ |
| $3$ | $4$ | $81$ | $18$ | $\\frac{81}{4}$ | $-\\frac{9}{4}$ |
| $4$ | $1$ | $4$ | $4$ | $4$ | $0$ |
| $4$ | $2$ | $16$ | $6$ | $8$ | $-2$ |
| $4$ | $3$ | $64$ | $20$ | $\\frac{64}{3}$ | $-\\frac{4}{3}$ |
| $9$ | $1$ | $9$ | $9$ | $9$ | $0$ |
| $9$ | $2$ | $81$ | $36$ | $\\frac{81}{2}$ | $-\\frac{9}{2}$ |
| $9$ | $3$ | $729$ | $240$ | $243$ | $-3$ |

<!--ref:frobenius-function-field#table-35-1|表 {n}.1-->[表 35.1](#table-35-1)<!--/ref-->を読む際は、<!--ref:frobenius-function-field#cor-35-1|系 {n}.1-->[系 35.1](#cor-35-1)<!--/ref--> (2)が上から抑えている**誤差の絶対値**$\\left\\lvert I_q(d) - \\frac{q^d}{d}\\right\\rvert$と、右端列に並べた**符号付きの誤差**$I_q(d) - \\frac{q^d}{d}$を区別して見てみよう。$d = 2$と$d = 4$では符号付きの誤差がちょうど$-\\frac{q^{d/2}}{d}$になり、誤差の絶対値が$\\frac{q^{d/2}}{d}$に張り付いているのに対し、奇数の次数$d = 3$では符号付きの誤差が$-\\frac{q}{3}$となり、その絶対値$\\frac{q}{3}$は平方根規模$\\frac{q^{3/2}}{3}$より真に小さくとどまっている（$d = 3$には$1$以外の無平方約数が$k = 3$のみであるためである）。また$d \\ge 2$のどの行でも符号付きの誤差は常に負になっているが、これは<!--ref:frobenius-function-field#thm-35-1|定理 {n}.1-->[定理 35.1](#thm-35-1)<!--/ref--> (2)の等式から$d\\,I_q(d) - q^d = -\\sum_{\\substack{m \\mid d \\\\ m < d}} m\\,I_q(m) < 0$（真約数からの寄与を差し引くため）であることの直接の現れである。

ここで強調しておきたいのは、この平方根誤差の正体である。次数で重み付けして既約式のべき乗（$P^k$）をすべて含めた$\\psi_q(n) = q^n$では誤差が**恒等的に$0$**であり、<!--ref:frobenius-function-field#cor-35-1|系 {n}.1-->[系 35.1](#cor-35-1)<!--/ref--> (2)の誤差$O(q^{d/2}/d)$は既約多項式だけに絞る際に高次べきを差し引くことで生じたにすぎない。整数の世界で対応するのは、<!--ref:prime-map#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->で無条件に証明した$0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x$（素数べきの差し引き）であって、ゼータの非自明零点が引き起こす$\\psi(x) - x$の振動誤差や、次部（第VII部）の曲線で新たに現れる点個数の誤差とは別の起源である。

---

<a id="sec-35-3"></a>
## §35.3 無限遠と積公式・関数等式

::: prereq
### 複素対数のべき級数と$\\zeta(s)$の無限素点因子・関数等式 | <!--ref:complex-powers#thm-6-4|第{n}章 §{n}.4 定理 {n}.4-->[第6章 §6.4 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->・<!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->・<!--ref:functional-equation#sec-14-3|§{n}.3-->[§14.3](./ch14-functional-equation-and-xi.md#sec-14-3)<!--/ref-->
べき級数表示$-\\operatorname{Log}(1 - w) = \\sum_{n=1}^\\infty \\frac{w^n}{n}$（$\\lvert w\\rvert < 1$）、および$\\zeta(s)$に$s = 0$で単純極を持つ無限素点因子$\\Gamma_\\mathbb{R}(s) = \\pi^{-s/2}\\Gamma(s/2)$と因子$\\frac{1}{2}s(s - 1)$を補って整関数$\\xi(s) = \\xi(1 - s)$を得る構造。

### 多項式環の一意分解とその分数体・$\\mathbb{F}_q[T]$のゼータ関数 | <!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->・<!--ref:frobenius-function-field#thm-35-1|§{n}.1 定理 {n}.1-->[§35.1 定理 35.1](#thm-35-1)<!--/ref-->
準同型定理と分数体$\\mathbb{F}_q(T)$、多項式の次数公式・和の次数不等式、$\\mathbb{F}_q[T]$の一意分解、および$\\zeta_{\\mathbb{F}_q[T]}(s) = \\frac{1}{1 - q^{1-s}}$。
:::

<!--ref:frobenius-function-field#thm-35-1|定理 {n}.1-->[定理 35.1](#thm-35-1)<!--/ref-->で得られた$\\zeta_{\\mathbb{F}_q[T]}(s) = \\frac{1}{1 - q^{1 - s}}$を見ると、<!--chtext:functional-equation-->第14章<!--/chtext-->のリーマン・ゼータ関数には$s \\leftrightarrow 1 - s$の関数等式があったのに対し、$\\zeta_{\\mathbb{F}_q[T]}(s)$では$s$を$1 - s$に取り替えると$\\frac{1}{1 - q^s}$となって極の位置さえ$\\operatorname{Re}(s) = 1$から$\\operatorname{Re}(s) = 0$へずれてしまう。なぜ対称にならないのだろうか。

その理由は<!--ref:functional-equation#sec-14-3|第{n}章 §{n}.3-->[第14章 §14.3](./ch14-functional-equation-and-xi.md#sec-14-3)<!--/ref-->と同じである。$\\operatorname{Re}(s) > 1$におけるオイラー積$\\zeta_{\\mathbb{F}_q[T]}(s) = \\prod_{P \\in \\mathcal{I}_q}(1 - \\mathrm{N}(P)^{-s})^{-1}$は多項式環$\\mathbb{F}_q[T]$のモニック既約多項式$P$——幾何学的にはアフィン直線$\\mathbb{A}^1$上の閉点に対応する**有限素点**——だけを掛け合わせた**アフィン・ゼータ関数**であり、有理関数体$\\mathbb{F}_q(T)$が持つもう1つの素点、すなわち**無限遠素点$\\infty$**（射影直線$\\mathbb{P}^1$の無限遠点）を欠いているためである。

有理関数体$\\mathbb{F}_q(T) = \\operatorname{Frac}(\\mathbb{F}_q[T])$の任意の非零元$R = f/g \\in \\mathbb{F}_q(T)^\\times$（$f, g \\in \\mathbb{F}_q[T] \\setminus \\{0\\}$）に対して、各モニック既約多項式$P \\in \\mathcal{I}_q$における$P$-進付値と、変数$U := 1/T$の$U = 0$での零点の位数を測る無限遠付値を次で定める：

$$
\\begin{aligned}
\\nu_P(f/g) &:= \\nu_P(f) - \\nu_P(g) \\in \\mathbb{Z}, \\\\
\\nu_\\infty(f/g) &:= \\deg g - \\deg f \\in \\mathbb{Z}.
\\end{aligned}
$$

これらが分数表示$R = f/g$の選び方によらないことを確かめよう。もし$f/g = f_1/g_1$（$f_1, g_1 \\in \\mathbb{F}_q[T] \\setminus \\{0\\}$）すなわち$f g_1 = f_1 g$ならば、<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)の加法性$\\nu_P(f g_1) = \\nu_P(f) + \\nu_P(g_1)$と<!--ref:polynomial-rings#lem-32-2|補題 {n}.2-->[補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (1)の次数公式$\\deg(f g_1) = \\deg f + \\deg g_1$より$\\nu_P(f) - \\nu_P(g) = \\nu_P(f_1) - \\nu_P(g_1)$かつ$\\deg g - \\deg f = \\deg g_1 - \\deg f_1$が従い、ともに表示によらず一意に定まる。

さらに各素点$v \\in \\mathcal{I}_q \\sqcup \\{\\infty\\}$に対して$\\nu_v(R_1 R_2) = \\nu_v(R_1) + \\nu_v(R_2)$が成り立ち、和$R_1 + R_2 = (f_1 g_2 + f_2 g_1)/(g_1 g_2)$（$R_1 + R_2 \\ne 0$のとき）では$P$のべき乗整除性および和の次数不等式$\\deg(f_1 g_2 + f_2 g_1) \\le \\max(\\deg(f_1 g_2), \\deg(f_2 g_1))$から$\\nu_v(R_1 + R_2) \\ge \\min\\bigl(\\nu_v(R_1), \\nu_v(R_2)\\bigr)$が成立する。よって絶対値を$\\lvert 0\\rvert_v := 0$および非零元$R \\in \\mathbb{F}_q(T)^\\times$に対し

$$
\\begin{aligned}
\\lvert R\\rvert_P &:= q^{-(\\deg P)\\nu_P(R)} = \\mathrm{N}(P)^{-\\nu_P(R)}, \\\\
\\lvert R\\rvert_\\infty &:= q^{-\\nu_\\infty(R)} = q^{\\deg f - \\deg g}
\\end{aligned}
$$

と定めれば、すべての$R_1, R_2 \\in \\mathbb{F}_q(T)$で**乗法性**$\\lvert R_1 R_2\\rvert_v = \\lvert R_1\\rvert_v \\lvert R_2\\rvert_v$および**非アルキメデス三角不等式**$\\lvert R_1 + R_2\\rvert_v \\le \\max(\\lvert R_1\\rvert_v, \\lvert R_2\\rvert_v)$が成り立つ。

無限遠素点$\\infty$の意味を$U := 1/T$への変数変換で詳しく見よう。$\\mathbb{F}_q(T) = \\mathbb{F}_q(U)$において非零元$R = f(T)/g(T)$へ$T = U^{-1}$を代入して整理すると$R = U^{\\deg g - \\deg f}\\cdot\\frac{\\tilde{f}(U)}{\\tilde{g}(U)}$（$\\tilde{f}, \\tilde{g} \\in \\mathbb{F}_q[U],\\ \\tilde{f}(0) \\ne 0,\\ \\tilde{g}(0) \\ne 0$）と書けるため、$\\nu_\\infty(R)$は$U = 0$での零点の位数を表し、$\\nu_\\infty(R) < 0$ならば無限遠における極の位数は$-\\nu_\\infty(R) > 0$である。ここで無限遠で正則な元全体の集合$\\mathcal{O}_\\infty$をとると、任意の$R = f(T)/g(T) \\in \\mathcal{O}_\\infty \\setminus \\{0\\}$（$\\deg f \\le \\deg g =: m$）では分母・分子を$T^m$で割って$F(U) := U^m f(U^{-1}) \\in \\mathbb{F}_q[U]$、$G(U) := U^m g(U^{-1}) \\in \\mathbb{F}_q[U]$とおくことで分母の定数項$G(0)$が$g(T)$の最高次係数に一致して$0$でなくなり、$0 = 0/1$も含めて

$$
\\begin{aligned}
\\mathcal{O}_\\infty
&:= \\{0\\} \\cup \\bigl\\{R \\in \\mathbb{F}_q(T)^\\times : \\nu_\\infty(R) \\ge 0\\bigr\\} \\\\
&= \\left\\{\\frac{F(U)}{G(U)} : F, G \\in \\mathbb{F}_q[U],\\ G(0) \\ne 0\\right\\}
\\end{aligned}
$$

と表される（逆に右辺の任意の元$F(U)/G(U)$も、$F \\ne 0$なら$N := \\max(\\deg F, \\deg G)$として分母・分子に$T^N$を掛ければ分母の次数が$N$、分子の次数が$N$以下となって$\\nu_\\infty \\ge 0$を満たす）。

この表示を用いて、$U = 0$を代入する評価写像$\\mathrm{ev}_\\infty\\colon \\mathcal{O}_\\infty \\to \\mathbb{F}_q$を$\\mathrm{ev}_\\infty\\bigl(F(U)/G(U)\\bigr) := F(0)/G(0)$で定める（$G(0) \\ne 0$ゆえ$\\mathbb{F}_q$内で定まる）。もし$\\frac{F_1(U)}{G_1(U)} = \\frac{F_2(U)}{G_2(U)}$（$G_1(0) \\ne 0,\\ G_2(0) \\ne 0$）であれば、分数の等しさを交差積の多項式等式$F_1(U)G_2(U) = F_2(U)G_1(U)$で見れば、$U = 0$を代入して$F_1(0)G_2(0) = F_2(0)G_1(0)$、すなわち$F_1(0)/G_1(0) = F_2(0)/G_2(0)$となるため代入値は表示の選び方によらない。さらに和と積でも分母の定数項$G_1(0)G_2(0) \\ne 0$が保たれ、多項式への$U = 0$の代入が和と積を保つことから$\\mathcal{O}_\\infty$は部分環、$\\mathrm{ev}_\\infty$は環準同型となる。$\\mathrm{ev}_\\infty$は定数体$\\mathbb{F}_q \\subseteq \\mathcal{O}_\\infty$上で恒等写像ゆえ$\\mathbb{F}_q$上へ**全射**であり、その核は$F(0) = 0$すなわち無限遠で消える元の全体$\\mathfrak{m}_\\infty := \\{0\\} \\cup \\{R \\in \\mathbb{F}_q(T)^\\times : \\nu_\\infty(R) \\ge 1\\}$に一致する。ゆえに準同型定理（<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)）より無限遠素点の剰余体は$\\mathcal{O}_\\infty/\\mathfrak{m}_\\infty \\cong \\mathbb{F}_q$（次数$\\deg(\\infty) = 1$、ノルム$\\mathrm{N}(\\infty) = q^1 = q$）であり、対応する局所オイラー因子は$(1 - \\mathrm{N}(\\infty)^{-s})^{-1} = (1 - q^{-s})^{-1} = (1 - u)^{-1}$となる。

<a id="prop-35-1"></a>
> **命題 35.1（無条件：$\\mathbb{F}_q(T)$の積公式と無限遠因子付き完備化ゼータ関数の関数等式）**
> 1. **積公式**
>    任意の非零有理式$R \\in \\mathbb{F}_q(T)^\\times$に対して、有限素点$P \\in \\mathcal{I}_q$と無限遠素点$\\infty$にわたる付値和および絶対値積は恒等的に釣り合う：
>
>    $$
>    \\begin{aligned}
>    \\nu_\\infty(R) + \\sum_{P \\in \\mathcal{I}_q} (\\deg P)\\,\\nu_P(R) &= 0, \\\\
>    \\lvert R\\rvert_\\infty \\prod_{P \\in \\mathcal{I}_q} \\lvert R\\rvert_P &= 1.
>    \\end{aligned}
>    $$
>
> 2. **アフィン・ゼータと無限遠因子付き完備化ゼータの区別および関数等式**
>    無限遠素点$\\infty$の局所因子$(1 - u)^{-1} = (1 - q^{-s})^{-1}$を$\\mathbb{F}_q[T]$のアフィン・ゼータ関数に掛けた**完備化ゼータ関数**
>
>    $$
>    \\begin{aligned}
>    Z_{\\mathbb{P}^1}(u)
>    &:= (1 - u)^{-1} Z_{\\mathbb{F}_q[T]}(u) \\\\
>    &= \\frac{1}{(1 - u)(1 - qu)}, \\\\
>    \\widehat{\\zeta}_{\\mathbb{F}_q(T)}(s)
>    &:= (1 - q^{-s})^{-1}\\zeta_{\\mathbb{F}_q[T]}(s) \\\\
>    &= \\frac{1}{(1 - q^{-s})(1 - q^{1 - s})}
>    \\end{aligned}
>    $$
>
>    は、$\\lvert u\\rvert < \\frac{1}{q}$で次の指数母関数表示を持つ（ここで$N_n(\\mathbb{P}^1) := q^n + 1$は射影直線$\\mathbb{P}^1(\\mathbb{F}_{q^n}) = \\mathbb{F}_{q^n} \\sqcup \\{\\infty\\}$の有理点個数である）：
>
>    $$
>    Z_{\\mathbb{P}^1}(u) = \\exp\\!\\left(\\sum_{n=1}^\\infty \\frac{q^n + 1}{n}\\,u^n\\right).
>    $$
>
>    さらに
>
>    $$
>    \\begin{aligned}
>    \\xi_{\\mathbb{F}_q(T)}(s)
>    &:= q^{-s}\\widehat{\\zeta}_{\\mathbb{F}_q(T)}(s) \\\\
>    &= \\frac{1}{(q^s - 1)(1 - q^{1 - s})}
>    \\end{aligned}
>    $$
>
>    とおけば、$s \\in \\mathbb{C} \\setminus \\bigcup_{k \\in \\mathbb{Z}}\\{\\frac{2\\pi i k}{\\log q},\\ 1 + \\frac{2\\pi i k}{\\log q}\\}$上で対称な関数等式
>
>    $$
>    \\xi_{\\mathbb{F}_q(T)}(1 - s) = \\xi_{\\mathbb{F}_q(T)}(s)
>    $$
>
>    が成り立ち、これは（$u = q^{-s} \\in \\mathbb{C} \\setminus \\{0, 1, \\frac{1}{q}\\}$のもとで）次の各関数等式と同値である：
>
>    $$
>    \\begin{aligned}
>    \\widehat{\\zeta}_{\\mathbb{F}_q(T)}(1 - s) &= q^{1 - 2s}\\widehat{\\zeta}_{\\mathbb{F}_q(T)}(s), \\\\
>    Z_{\\mathbb{P}^1}\\!\\left(\\frac{1}{qu}\\right) &= qu^2 Z_{\\mathbb{P}^1}(u).
>    \\end{aligned}
>    $$

**証明.** **(1)** $R = f/g$に対し$f = c_1\\prod_{P \\in \\mathcal{I}_q} P^{a_P}$、$g = c_2\\prod_{P \\in \\mathcal{I}_q} P^{b_P}$（$c_1, c_2 \\in \\mathbb{F}_q^\\times$、有限個を除き$a_P = b_P = 0$）と一意分解すると、$\\nu_P(R) = a_P - b_P$であり、次数を比較すれば$\\deg f = \\sum_P a_P\\deg P$、$\\deg g = \\sum_P b_P\\deg P$となる。よって$\\sum_P (\\deg P)\\nu_P(R) = \\deg f - \\deg g = -\\nu_\\infty(R)$（有限和）、すなわち$\\nu_\\infty(R) + \\sum_{P \\in \\mathcal{I}_q}(\\deg P)\\nu_P(R) = 0$が成り立ち、$q$のべき乗をとれば$\\lvert R\\rvert_\\infty\\prod_P \\lvert R\\rvert_P = 1$を得る。

**(2)** $\\lvert u\\rvert < \\frac{1}{q} \\le \\frac{1}{2} < 1$において$\\sum_{n=1}^\\infty \\frac{u^n}{n}$と$\\sum_{n=1}^\\infty \\frac{(qu)^n}{n}$はともに絶対収束し、$w = u$および$w = qu$（$\\lvert w\\rvert < 1$）における複素対数のテイラー級数$\\sum_{n=1}^\\infty \\frac{w^n}{n} = -\\operatorname{Log}(1 - w)$（<!--ref:complex-powers#thm-6-4|第{n}章 定理 {n}.4-->[第6章 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref--> (3)に$-w$を代入して得る）の指数をとれば$(1 - u)^{-1} = \\exp\\bigl(\\sum_{n=1}^\\infty \\frac{u^n}{n}\\bigr)$および$(1 - qu)^{-1} = \\exp\\bigl(\\sum_{n=1}^\\infty \\frac{q^n u^n}{n}\\bigr)$となる。掛け合わせれば

$$
\\begin{aligned}
Z_{\\mathbb{P}^1}(u)
&= \\frac{1}{(1 - u)(1 - qu)} \\\\
&= \\exp\\!\\left(\\sum_{n=1}^\\infty \\frac{q^n + 1}{n}\\,u^n\\right)
\\end{aligned}
$$

を得る（同様に$Z_{\\mathbb{F}_q[T]}(u) = \\exp\\bigl(\\sum_{n=1}^\\infty \\frac{q^n}{n}u^n\\bigr)$であり、指数内の$q^n = \\#\\mathbb{A}^1(\\mathbb{F}_{q^n})$がアフィン直線上の点数、$+1$が無限遠点の寄与である）。最後に$s \\mapsto 1 - s$を$\\xi_{\\mathbb{F}_q(T)}(s)$へ代入すると、分母$(q^s - 1)(1 - q^{1 - s}) = -(1 - q^s)(1 - q^{1 - s})$において2つの因子が入れ替わるだけなので$\\xi_{\\mathbb{F}_q(T)}(1 - s) = \\xi_{\\mathbb{F}_q(T)}(s)$が成り立つ。これを$q^{-s}\\widehat{\\zeta}_{\\mathbb{F}_q(T)}(s)$と$u = q^{-s}$（$\\frac{1}{qu} = q^{s - 1}$）で書き直せば残りの2式も従う。$\\blacksquare$

ここで$\\mathbb{Q}$の積公式$\\lvert r\\rvert_\\infty\\prod_{p \\in \\mathcal{P}}\\lvert r\\rvert_p = 1$（$r \\in \\mathbb{Q}^\\times$；$\\lvert r\\rvert_\\infty$は通常の実絶対値、$\\lvert r\\rvert_p := p^{-\\nu_p(r)}$）と見比べてみよう。有理数体$\\mathbb{Q}$では、$\\operatorname{Re}(s) > 1$で有限素点$p$にわたるオイラー積$\\prod_{p \\in \\mathcal{P}}(1 - p^{-s})^{-1}$として表される$\\zeta(s)$（およびその有理型接続）だけでは非対称であり、$s = 0$に単純極を持つ無限素点因子$\\Gamma_{\\mathbb{R}}(s) = \\pi^{-s/2}\\Gamma(s/2)$を補うことで$\\Gamma_{\\mathbb{R}}(s)\\zeta(s)$が$s \\leftrightarrow 1 - s$で対称となり、さらに$\\frac{1}{2}s(s - 1)$を掛けて整関数$\\xi(s)$を得た（<!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->）。それと平行して、関数体$\\mathbb{F}_q(T)$でもアフィン・ゼータ$\\zeta_{\\mathbb{F}_q[T]}(s)$だけでは極が$s = 1$列にしかなく非対称であり、無限遠素点$\\infty$の局所因子$(1 - q^{-s})^{-1}$と重み$q^{-s}$を補った有理型関数$\\xi_{\\mathbb{F}_q(T)}(s)$において$s = 0$列と$s = 1$列に極を持つ対称な関数等式が現れるのである<!--mn:mn-35-3-->。

::: margin mn-35-3 | 2つのゼータの明確な区別 | アフィン・ゼータ$\\zeta_{\\mathbb{F}_q[T]}(s)$だけでは極が$s = 1$列にしかなく非対称
以降の章でも、多項式環の非零整イデアルを数えるアフィン・ゼータと、無限遠素点を加えた射影曲線の合同ゼータ$Z(C, u)$は必ず区別して扱います。両者の差は無限遠点での点の個数（$\\mathbb{P}^1$なら$+1$点）を数えるかどうかに対応します。
:::

---

<a id="sec-35-4"></a>
## §35.4 数体と関数体の対応

::: prereq
### 算術の基本定理と完備化クシー関数$\\xi(s)$ | <!--ref:arithmetic-abel#thm-2-1|第{n}章 §{n}.1 定理 {n}.1-->[第2章 §2.1 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->・<!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->
素因数分解の一意性、および$\\xi(s) = \\frac{1}{2}s(s - 1)\\pi^{-s/2}\\Gamma(s/2)\\zeta(s)$の整関数性と対称形関数等式$\\xi(s) = \\xi(1 - s)$。

### 素数定理とリーマン予想の誤差同値性 | <!--ref:pnt#thm-30-2|第{n}章 §{n}.3 定理 {n}.2-->[第30章 §30.3 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->・<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->
$\\pi(x)$の無条件誤差評価と、リーマン予想が平方根誤差$\\pi(x) = \\operatorname{li}(x) + O(\\sqrt{x}\\log x)$と同値であること。

### フロベニウス写像・$\\mathbb{F}_q[T]$のゼータ・既約多項式定理と積公式 | <!--ref:frobenius-orbits#def-34-1|第{n}章 §{n}.1 定義 {n}.1-->[第34章 §34.1 定義 34.1](./ch34-frobenius-orbits.md#def-34-1)<!--/ref-->・<!--ref:frobenius-function-field#thm-35-1|§{n}.1 定理 {n}.1-->[§35.1 定理 35.1](#thm-35-1)<!--/ref-->・<!--ref:frobenius-function-field#cor-35-1|§{n}.2 系 {n}.1-->[§35.2 系 35.1](#cor-35-1)<!--/ref-->・<!--ref:frobenius-function-field#prop-35-1|§{n}.3 命題 {n}.1-->[§35.3 命題 35.1](#prop-35-1)<!--/ref-->
$p$乗・$q$乗フロベニウス準同型、$\\zeta_{\\mathbb{F}_q[T]}(s)$と$I_q(d)$の評価、および$\\mathbb{F}_q(T)$の積公式と$\\xi_{\\mathbb{F}_q(T)}(s)$の関数等式。
:::

<!--ref:frobenius-function-field#prop-35-1|命題 {n}.1-->[命題 35.1](#prop-35-1)<!--/ref-->の積公式と2つのゼータの差異を、具体的な有理式と級数展開で手計算して確認しよう。

**手計算による検証（$\\mathbb{F}_2(T)$ の積公式と $Z_{\\mathbb{F}_2[T]}(u)$ 対 $Z_{\\mathbb{P}^1}(u)$）.**
$\\mathbb{F}_2(T)$の有理式$R(T) := \\frac{T^3 + T + 1}{T^2(T + 1)}$を考える。分母・分子の既約因子は$P_1 = T$（次数$1$、$\\nu_T(R) = -2$）、$P_2 = T + 1$（次数$1$、$\\nu_{T+1}(R) = -1$）、および$P_3 = T^3 + T + 1$（$P_3(0) = 1 \\ne 0,\\ P_3(1) = 1 + 1 + 1 = 1 \\ne 0$ゆえ<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より既約、次数$3$、$\\nu_{P_3}(R) = +1$）のみである。一方、無限遠での付値は$\\nu_\\infty(R) = \\deg(T^2(T+1)) - \\deg(T^3 + T + 1) = 3 - 3 = 0$となる。したがって

$$
\\begin{aligned}
\\nu_\\infty(R) + \\sum_{P \\in \\mathcal{I}_2} (\\deg P)\\,\\nu_P(R)
&= 0 + 1 \\cdot (-2) + 1 \\cdot (-1) + 3 \\cdot 1 \\\\
&= 0, \\\\
\\lvert R\\rvert_\\infty \\lvert R\\rvert_T \\lvert R\\rvert_{T+1} \\lvert R\\rvert_{P_3}
&= 2^0 \\cdot 2^2 \\cdot 2^1 \\cdot 2^{-3} = 1
\\end{aligned}
$$

と釣り合う（$\\mathbb{Q}$で$r = \\frac{5}{2^2 \\cdot 3}$に対して$\\lvert r\\rvert_\\infty \\lvert r\\rvert_2 \\lvert r\\rvert_3 \\lvert r\\rvert_5 = \\frac{5}{12} \\cdot 4 \\cdot 3 \\cdot \\frac{1}{5} = 1$となるのと同じ構造である）。

次に$q = 2$でアフィン・ゼータ$Z_{\\mathbb{F}_2[T]}(u) = \\frac{1}{1 - 2u}$と無限遠因子付き完備化ゼータ$Z_{\\mathbb{P}^1}(u) = \\frac{1}{(1 - u)(1 - 2u)}$のべき級数展開を比べよう：

$$
\\begin{aligned}
Z_{\\mathbb{F}_2[T]}(u)
&= 1 + 2u + 4u^2 + 8u^3 + 16u^4 + \\cdots, \\\\
Z_{\\mathbb{P}^1}(u)
&= \\frac{1}{1 - u}\\sum_{m=0}^\\infty 2^m u^m \\\\
&= 1 + 3u + 7u^2 + 15u^3 + 31u^4 + \\cdots.
\\end{aligned}
$$

アフィン版の第$n$項係数が$\\#\\mathcal{M}_2(n) = 2^n$であるのに対し、射影版の第$n$項係数は$1 + 2 + \\cdots + 2^n = 2^{n+1} - 1$であり、その対数微分

$$
\\begin{aligned}
u\\frac{Z_{\\mathbb{P}^1}'(u)}{Z_{\\mathbb{P}^1}(u)}
&= \\frac{u}{1 - u} + \\frac{2u}{1 - 2u} \\\\
&= \\sum_{n=1}^\\infty (2^n + 1)\\,u^n
\\end{aligned}
$$

の係数はちょうど射影直線$\\mathbb{P}^1(\\mathbb{F}_{2^n})$の点数$2^n + 1$（アフィンの$2^n$点と無限遠の$1$点の和）になる。つまり$\\frac{1}{1 - u}$が無限遠素点$\\infty$の局所オイラー因子であり、$\\widehat{\\zeta}_{\\mathbb{F}_q(T)}(s)$に$u = q^{-s}$を掛けたものが$\\xi_{\\mathbb{F}_q(T)}(s) = q^{-s}\\widehat{\\zeta}_{\\mathbb{F}_q(T)}(s)$であって、この因子$u = q^{-s}$は関数等式$\\xi_{\\mathbb{F}_q(T)}(1 - s) = \\xi_{\\mathbb{F}_q(T)}(s)$を左右対称に整える正規化因子である。

ここで数体側と関数体側の完備化ゼータの性質を比較しておこう。<!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->におけるリーマンのクシー関数

$$
\\xi(s) = \\frac{1}{2}s(s - 1)\\pi^{-s/2}\\Gamma\\!\\left(\\frac{s}{2}\\right)\\zeta(s)
$$

では、無限素点因子$\\Gamma_\\mathbb{R}(s) = \\pi^{-s/2}\\Gamma(s/2)$の負の偶数$s = -2, -4, \\dots$での単純極は$\\zeta(s)$の自明零点と相殺し、$s = 0$での単純極と$\\zeta(s)$の$s = 1$での単純極も因子$\\frac{1}{2}s(s - 1)$で打ち消されるため、$\\xi(s)$は$\\mathbb{C}$上の**整関数**になる。これに対し、関数体側の対称形$\\xi_{\\mathbb{F}_q(T)}(s) = q^{-s}\\widehat{\\zeta}_{\\mathbb{F}_q(T)}(s) = \\frac{1}{(q^s - 1)(1 - q^{1 - s})}$は極を消去する因子を持たないため、$\\mathbb{C}$上の**有理型関数**であり、直線$\\operatorname{Re}(s) = 0, 1$上に周期的な単純極を持つ。

しかもここで見落としてはならない限界がある。射影直線$\\mathbb{P}^1$自身が種数$g = 0$の滑らかな射影曲線であるが、無限遠点$\\infty$を補って関数等式まで整えても、$\\mathbb{P}^1(\\mathbb{F}_{q^n})$の有理点の個数は$q^n + 1$ちょうどであって**点個数の誤差が恒等的に$0$**であり、完備化ゼータ$Z_{\\mathbb{P}^1}(u) = \\frac{1}{(1 - u)(1 - qu)}$の**分子は定数$1$**にすぎない。ここには位置を未知のまま評価したいゼータの零点$u$（およびその逆数である逆根$\\alpha = 1/u$）が$1$つも現れないのである。

これに対し、正の種数（$g \\ge 1$）を持つ具体的な曲線へ進むと景色が一変する。たとえば素体$\\mathbb{F}_5 = \\{0, 1, 2, 3, 4\\}$上で$3$次式が定める種数$g = 1$の曲線$y^2 = x^3 + x + 1$の解$(x, y) \\in \\mathbb{F}_5^2$を数えてみよう。平方数は$0^2 = 0,\\ (\\pm 1)^2 = 1,\\ (\\pm 2)^2 = 4$だけなので、$x = 0, 1, 2, 3, 4$に対して右辺$x^3 + x + 1 \\bmod 5$を計算すると順に$1, 3, 1, 1, 4$となり、$y$の解の個数は$2 + 0 + 2 + 2 + 2 = 8$個になる。$x$ごとに$1$個ずつ点を置くアフィン直線の$5$個と比べると計$8$個（$+3$）になっており、無限遠に$1$点を補った点個数$N_1 = 9$も射影直線の$5 + 1 = 6$個から$+3$だけずれる。もっとも、<!--ref:frobenius-function-field#sec-35-3|§{n}.3-->[§35.3](#sec-35-3)<!--/ref-->では直線$\\mathbb{A}^1$に対して無限遠点$1$個を定めただけであり、曲線$y^2 = f(x)$ではなぜこの例で無限遠に$1$個を補えるのか、他の曲線でも無限遠点は常に$1$個なのかをまず確かめなければならない。これが次章（<!--ch:curve-models-zeta-->[第36章](./ch36-curves-and-closed-points.md)<!--/ch-->）の最初の問いになる。

無限遠まで含めた有理点個数$N_n$を漏れなく定めて束ねると、第VII部（<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）で扱う種数$g$の滑らかな射影曲線$C/\\mathbb{F}_q$では、合同ゼータ関数が$Z(C, u) = \\frac{P(u)}{(1 - u)(1 - qu)}$（$P(u) = \\prod_{j=1}^{2g}(1 - \\alpha_j u)$）という有理式にまとまる。$g \\ge 1$になると、**分子多項式$P(u)$の零点$u_j = 1/\\alpha_j$（$u_j = q^{-s_j}$のもとで$\\operatorname{Re}(s_j) = \\frac{1}{2}$すなわち$\\lvert u_j\\rvert = q^{-1/2}$が期待される点）と、その逆数として点個数のずれ$N_n - (q^n + 1)$を生み出す逆根$\\alpha_j$（期待される絶対値$\\sqrt{q}$）が初めて現れる**。零点の位置と平方根誤差の関係を自分の手で証明するために、多項式環$\\mathbb{F}_q[T]$と種数$0$の射影直線$\\mathbb{P}^1$から次章の曲線へと進もう。

この到達点と限界の両方を踏まえ、数体$\\mathbb{Q}$の世界と関数体$\\mathbb{F}_q(T)$の世界を対比する辞書として、両世界の対応を<!--ref:frobenius-function-field#table-35-2|表 {n}.2-->[表 35.2](#table-35-2)<!--/ref-->に整理しよう。

<a id="table-35-2"></a>

| 概念・対象 | 数体側（$\\mathbb{Z}$と$\\mathbb{Q}$） | 関数体側（$\\mathbb{F}_q[T]$と$\\mathbb{F}_q(T)$） | 対照のポイント |
| :--- | :--- | :--- | :--- |
| 整数環 | 有理整数環 $\\mathbb{Z}$ | 多項式環 $\\mathbb{F}_q[T]$ | 単項イデアル整域・一意分解整域 |
| 商体（大域体） | 有理数体 $\\mathbb{Q}$ | 有理関数体 $\\mathbb{F}_q(T)$ | 1次元大域体の2つの基本例 |
| 単元群 | $\\{\\pm 1\\}$（位数$2$） | $\\mathbb{F}_q^\\times$（位数$q - 1$） | 数体側は符号のみ、多項式側は定数非零元のなす乗法群 |
| 標準代表系 | 正の整数 $n \\in \\mathbb{N}$（$1$を含む） | モニック多項式 $f \\in \\mathcal{M}_q$（$1$を含む） | 定数$1$がオイラー積の起点 |
| ノルム（サイズ） | $n = \\#(\\mathbb{Z}/n\\mathbb{Z})$ | $\\mathrm{N}(f) = q^{\\deg f} = \\#(\\mathbb{F}_q[T]/(f))$ | $\\deg(fg) = \\deg f + \\deg g$で乗法的 |
| 素元・素イデアル | 素数 $p \\in \\mathcal{P}$・非零素イデアル $(p)$ | モニック既約多項式 $P \\in \\mathcal{I}_q$・非零素イデアル $(P)$ | どちらも無数に存在（$I_q(d) \\ge 1$） |
| 有限素点の剰余体 | 有限体 $\\mathbb{F}_p = \\mathbb{Z}/p\\mathbb{Z}$ | 有限体 $\\mathbb{F}_{q^{\\deg P}} \\cong \\mathbb{F}_q[T]/(P)$ | どちらも有限体 |
| 無限素点 | 実絶対値 $\\lvert x\\rvert_\\infty$（アルキメデス付値） | 次数付値 $\\lvert R\\rvert_\\infty = q^{-\\nu_\\infty(R)}$（非アルキメデス） | 積公式 $\\lvert x\\rvert_\\infty \\prod_{v\\text{:有限}} \\lvert x\\rvert_v = 1$（$x \\ne 0$） |
| アフィン・ゼータ | $\\zeta(s) = \\sum_{n=1}^\\infty n^{-s}$（級数は$\\operatorname{Re}(s) > 1$、極$s = 1$） | $\\zeta_{\\mathbb{F}_q[T]}(s) = \\sum_{f \\in \\mathcal{M}_q}\\mathrm{N}(f)^{-s} = \\frac{1}{1 - q^{1 - s}}$（級数は$\\operatorname{Re}(s) > 1$、$u = q^{-s}$） | アフィン側は無限遠因子を欠く |
| 無限遠因子・完備化 | $\\xi(s) = \\frac{1}{2}s(s - 1)\\pi^{-s/2}\\Gamma(s/2)\\zeta(s)$ | $\\xi_{\\mathbb{F}_q(T)}(s) = q^{-s}(1 - q^{-s})^{-1}\\zeta_{\\mathbb{F}_q[T]}(s)$ | 数体は整関数、関数体は有理型で$s \\leftrightarrow 1 - s$対称 |
| フォン・マンゴルト和 | $\\psi(x) = \\sum_{n \\le x} \\Lambda(n) \\sim x$（$x$以下の和） | $\\psi_q(n) = \\sum_{f \\in \\mathcal{M}_q(n)} \\Lambda_q(f) = q^n$（次数ちょうど$n$の和） | 整数側は$x$以下、関数体側は次数ちょうど$n$で誤差ゼロ |
| 素数分布の誤差 | RH $\\iff \\pi(x) = \\operatorname{li}(x) + O(\\sqrt{x}\\log x)$ | $I_q(d) = \\frac{q^d}{d} + O\\!\\left(\\frac{q^{d/2}}{d}\\right)$（絶対定数$2$） | 平方根誤差が関数体では無条件 |

しかし、この対応表は「似ている点」だけでなく、両世界の構造的な違いをも照らし出す。本質的な相違は次の3点に集約される：

1. **有限の定数体$\\mathbb{F}_q$の有無**
   多項式環$\\mathbb{F}_q[T]$は有限の定数体$\\mathbb{F}_q$を部分環として含み、幾何学的には$\\mathbb{F}_q$上の直線$\\mathbb{A}^1$（無限遠を足せば$\\mathbb{P}^1$）の座標環になっている。これに対し、整数環$\\mathbb{Z}$は内部に部分体を含まないため、同じ意味での有限の定数体を持たない。
2. **ノルム$q^d$の計数と有理性 vs $\\log p$の$\\mathbb{Q}$上一次独立性**
   $\\mathbb{F}_q[T]$ではすべてのノルムが$q^d$と単一基底$q$の整数べきになるため$u = q^{-s}$のべき級数に書け、さらに各次数$d \\in \\mathbb{Z}_{\\ge 0}$ごとにモニック多項式がちょうど$\\#\\mathcal{M}_q(d) = q^d$個あることから等比級数が閉じて$u$の有理関数$\\frac{1}{1 - qu}$となる。一方$\\mathbb{Q}$では、相異なる任意有限個の素数$p_1, \\dots, p_m$に対して有理係数関係$\\sum_{j=1}^m r_j \\log p_j = 0$（$r_j \\in \\mathbb{Q}$）の共通分母$D \\in \\mathbb{N}$を払えば、整数$a_j := D r_j \\in \\mathbb{Z}$で$\\prod_{j=1}^m p_j^{a_j} = 1$となり、算術の基本定理（<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->）から$a_1 = \\cdots = a_m = 0$すなわち$r_1 = \\cdots = r_m = 0$が従う。したがって$\\{\\log p\\}_{p \\in \\mathcal{P}}$は$\\mathbb{Q}$上一次独立であり、素数のノルム$p$を単一基底の整数べきにそろえて$p^{-s} = e^{-s\\log p}$を1変数$u$のべきにまとめることはできない。
3. **フロベニウス写像$x \\mapsto x^q$の存在と不在**
   最も決定的なのが第3の差である。標数$p$の関数体やその拡大体の上には、$(x + y)^q = x^q + y^q$を満たす体自己準同型$\\mathrm{Frob}_q\\colon x \\mapsto x^q$が存在する。ところが標数$0$の有理数体$\\mathbb{Q}$上の体自己準同型は、$1 \\mapsto 1$から整数$n \\mapsto n$、さらに分数$a/b \\mapsto a/b$が強制されるため**恒等写像ただ1つしか存在しない**。数体$\\mathbb{Q}$自体には、$x^p$のように加法を保ったまま元のサイズをべき乗へ押し上げる写像が存在しないのである。

::: tip ここを覚えておこう（後の章への伏線）：フロベニウスの行方と「整数上の代替装置」
1. **第VII部（<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）：点を漏らさず束ね、ずれから零点の位置を読む**
   次章からの曲線篇は、$3$つの段階で進みます。まず<!--ch:curve-models-zeta-->[第36章](./ch36-curves-and-closed-points.md)<!--/ch-->では、曲線$y^2 = f(x)$に無限遠側の座標を貼り合わせて**点を漏らさない**滑らかなモデルを整えます（貼り合わせが滑らかな射影モデルを与え種数が定まることは文献の結果を借り、無限遠点の個数は自力で決定します）。次に<!--ch:closed-points-euler-product-->[第37章](./ch37-rational-points-and-congruence-euler-product.md)<!--/ch-->では、各拡大体上の有理点を$q$乗フロベニウス写像の**軌道で束ねる**ことで、<!--ref:closed-points-euler-product#sec-37-3|§{n}.3-->[§37.3](./ch37-rational-points-and-congruence-euler-product.md#sec-37-3)<!--/ref-->においてゼータ関数のオイラー積を導きます。そのうえで<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->では、構成したモデルが文献の仮定を満たすことを照合して有理性と関数等式を借り、**点のずれから零点の位置を読む**同値性を証明し、続く<!--ch:hasse-derivatives..stepanov-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で$q$乗写像を用いて高い重複度の零点をもつ補助多項式を作り、点個数の平方根誤差を自力で示します。
2. **第X部・第XIII部〜第XV部（<!--ch:number-fields..cm-fields-inert-primes-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第55章](./ch55-cm-fields-and-inert-primes.md)<!--/ch-->、<!--ch:cm-theta-behrend..grh-rh-completion-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->への類比）**
   有理数体$\\mathbb{Q}$上の$p$乗写像$x \\mapsto x^p$は、$(1 + 1)^p = 2^p \\ne 2 = 1^p + 1^p$となるため加法を保つ体準同型になりません。しかし、整数環$\\mathbb{Z}$に$i$（$i^2 = -1$）を加えた環$\\mathbb{Z}[i] = \\{a + bi : a, b \\in \\mathbb{Z}\\}$を素数$3$で割ると、剰余環$\\mathbb{Z}[i]/(3)$は$\\mathbb{F}_3$上で既約な$T^2 + 1$による$\\mathbb{F}_3[T]/(T^2 + 1)$（$i$の剰余類が$T$の剰余類に対応）と同型な$9$元体になります。この$9$元体全体の元を送る$3$乗写像$x \\mapsto x^3$は加法も乗法も保つ体自己同型であり、しかも$i$の剰余類を$3$乗で$-i$の剰余類（標数$3$ゆえ元の類と異なる）へ移すため、恒等写像でない自己同型として働きます（第X部：<!--ch:number-fields..cm-fields-inert-primes-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第55章](./ch55-cm-fields-and-inert-primes.md)<!--/ch-->で一般の拡大とともに定式化します）。もっとも、これは素数$p$ごとの剰余体に現れる作用であって$\\mathbb{Q}$全体の自己準同型ではありません。第XIII部〜第XV部（<!--ch:cm-theta-behrend..grh-rh-completion-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）で学ぶ**レヴェント・アルポゲ**（Levent Alpöge）らの2026年の証明（[\`[Alp26]\`](../references/bibliography.md#bib-alp26)）では、このような剰余体の拡大から引き出す高い割り切れ方が、関数体のフロベニウス写像と高い重複度の仕組みに対する直接の移植ではなく**構造上の類比**として働きます。
:::

---

<a id="sec-35-5"></a>
## §35.5 演習問題

---

<a id="col-35-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――エミール・アルティンの1924年論文と2次関数体のゼータ関数
#### 1. 1921年学位論文から1924年論文へ

オーストリア出身の数学者**エミール・アルティン**（Emil Artin）は、1921年の学位論文に端を発する研究を発展させ、1924年に学術誌 *Mathematische Zeitschrift* 第19巻へ2編の論文（[\`[Art1924]\`](../references/bibliography.md#bib-art1924)）を発表した（1921年の学位論文と1924年の刊行論文、ならびにそこに収められた数値例の区別と歴史的経緯の詳細は[\`[Roq18]\`](../references/bibliography.md#bib-roq18)に整理されている）。

この2部作（[\`[Art1924]\`](../references/bibliography.md#bib-art1924)）でアルティンは、奇素数$p$上の多項式環$\\mathbb{F}_p[T]$を整数環$\\mathbb{Z}$の平行世界とみなし、前半（算術篇）で無平方多項式$D(T) \\in \\mathbb{F}_p[T]$の平方根を添加した2次拡大体$\\mathbb{F}_p(T)(\\sqrt{D(T)})$における整数環とイデアル論、素多項式の分解法則、および無限遠での振る舞いに応じた「虚2次体」と「実2次体」の類比を構築した。

#### 2. 2次関数体のゼータ・数値例と後の展開

続く後半（解析篇、[\`[Art1924]\`](../references/bibliography.md#bib-art1924)）でアルティンは、この2次関数体の整数環に付随するアフィン・ゼータ関数と2次指標の$L$関数を調べた。そこでアルティンは、変数$u = p^{-s}$を用いるとゼータ関数が有理関数に閉じることと関数等式を導き、<!--ref:frobenius-function-field#sec-35-3|§{n}.3-->[§35.3](#sec-35-3)<!--/ref-->で区別した無限遠素点を除いたための自明零点（$u = 1$または$-1$の生じる例）を除いた2次関数体の非自明零点がすべて臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$上に乗るかを問い、次数$3$または$4$・素数$p \\le 7$の約40例で実際に非自明零点が$\\operatorname{Re}(s) = \\frac{1}{2}$上に並ぶことを数値的に確認した（アルティンは問題を提示して数値例で確かめたものの、刊行論文で予想を主張したとは言えないことが[\`[Roq18]\`](../references/bibliography.md#bib-roq18) §3.1 著者公開稿 pp. 38–42、とくに pp. 41–42 に明記されている）。

その後、**ヘルムート・ハッセ**（Helmut Hasse）が楕円曲線（種数$g = 1$）に対して証明し、**アンドレ・ヴェイユ**（André Weil）が任意の種数$g$の滑らかな射影幾何学的既約曲線に対して証明を与えた。そして1969年に**セルゲイ・ステパノフ**（Sergei Stepanov）が有限素体上の超楕円曲線で同じ平方根オーダーの評価を初等的に得る道を開き（[\`[Ste1969]\`](../references/bibliography.md#bib-ste1969)）、その補助多項式の手法が<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で学ぶステパノフ法の出発点となったのである。
:::
`,n=`# 第<!--chnum:frobenius-function-field-->35<!--/chnum-->章 演習問題

<a id="exr-35-1"></a>
### 問題 35.1（解析・評価｜★★☆）
1. 次数$D \\in \\mathbb{N}$以下のモニック既約多項式の総数を$\\pi_q(D) := \\sum_{d=1}^D I_q(d)$と定義する。<!--ref:frobenius-function-field#cor-35-1|第{n}章 §{n}.2 系 {n}.1-->[第35章 §35.2 系 35.1](../chapters/ch35-frobenius-and-polynomial-zeta.md#cor-35-1)<!--/ref--> (2)を用いて、すべての素数冪$q \\ge 2$とすべての$D \\in \\mathbb{N}$に対して**一様に**

   $$
   \\left\\lvert \\pi_q(D) - \\sum_{d=1}^D \\frac{q^d}{d}\\right\\rvert
   \\le (2 + \\sqrt{2})\\,q^{D/2}
   < 4\\,q^{D/2}
   $$

   が成り立つことを証明せよ。さらに固定した$q$で$D \\to \\infty$としたとき、$\\pi_q(D)$の漸近挙動が

   $$
   \\pi_q(D) = \\frac{q}{q - 1}\\cdot\\frac{q^D}{D} + O_q\\!\\left(\\frac{q^D}{D^2}\\right)
   $$

   となる（$q^D/D$だけでなく因子$\\frac{q}{q - 1}$が付く）ことを示せ。
2. $\\mathcal{M}_q$上のメビウス関数$\\mu_q\\colon \\mathcal{M}_q \\to \\{-1, 0, 1\\}$を、無平方な$f = P_1 \\cdots P_r$（相異なる$r \\ge 0$個のモニック既約多項式の積、$f = 1$のとき$r = 0$）に対して$\\mu_q(f) := (-1)^r$、それ以外（ある$P \\in \\mathcal{I}_q$で$P^2 \\mid f$のとき）に対して$0$と定める。$\\lvert u\\rvert < \\frac{1}{q}$で

   $$
   \\begin{aligned}
   \\sum_{f \\in \\mathcal{M}_q} \\mu_q(f)\\,u^{\\deg f} &= 1 - qu, \\\\
   \\sum_{\\substack{f \\in \\mathcal{M}_q \\\\ f\\text{は無平方}}} u^{\\deg f} &= \\frac{Z_{\\mathbb{F}_q[T]}(u)}{Z_{\\mathbb{F}_q[T]}(u^2)} = \\frac{1 - q u^2}{1 - q u}
   \\end{aligned}
   $$

   が成り立つことを証明し、次数$n \\ge 2$の無平方モニック多項式の個数が誤差項なしに厳密に$q^n - q^{n-1} = \\frac{q^n}{\\zeta_{\\mathbb{F}_q[T]}(2)}$に等しいこと（および$n \\ge 2$で$\\sum_{f \\in \\mathcal{M}_q(n)}\\mu_q(f) = 0$となること）を確かめよ。また$q = 4, n = 2$および$q = 9, n = 2$で直接の組合せ数え上げと一致することを検証せよ。

::: details ヒント
1. 後半の漸近式では$\\sum_{d=1}^D \\frac{q^d}{d}$を$k := D - d$とおき変えて$\\frac{q^D}{D}\\sum_{k=0}^{D-1} \\frac{q^{-k}}{1 - k/D}$と書き、$0 \\le k \\le \\lfloor D/2\\rfloor$と$k > \\lfloor D/2\\rfloor$に分けて$\\frac{1}{1 - k/D} = 1 + \\frac{k}{D - k}$を評価します。
2. 無平方多項式全体の母関数は、オイラー積$\\prod_{P \\in \\mathcal{I}_q}(1 + u^{\\deg P})$に一致することから$Z_{\\mathbb{F}_q[T]}(u)/Z_{\\mathbb{F}_q[T]}(u^2)$へ直結します。
:::

::: details 解答
1. $D = 1$では$\\pi_q(1) = I_q(1) = q = \\frac{q^1}{1}$ゆえ左辺$= 0$で自明に成り立つ。$D \\ge 2$のとき、<!--ref:frobenius-function-field#cor-35-1|第{n}章 系 {n}.1-->[第35章 系 35.1](../chapters/ch35-frobenius-and-polynomial-zeta.md#cor-35-1)<!--/ref--> (2)より$d = 1$では差が$0$、$d \\ge 2$では$\\lvert I_q(d) - \\frac{q^d}{d}\\rvert \\le \\frac{2\\,q^{d/2}}{d} \\le q^{d/2}$であるから、三角不等式により

   $$
   \\begin{aligned}
   \\left\\lvert \\pi_q(D) - \\sum_{d=1}^D \\frac{q^d}{d}\\right\\rvert
   &\\le \\sum_{d=2}^D \\left\\lvert I_q(d) - \\frac{q^d}{d}\\right\\rvert \\\\
   &\\le \\sum_{d=2}^D q^{d/2} \\\\
   &= q^{D/2}\\sum_{k=0}^{D-2} q^{-k/2} \\\\
   &< \\frac{q^{D/2}}{1 - q^{-1/2}}.
   \\end{aligned}
   $$

   すべての$q \\ge 2$で$q^{-1/2} \\le 2^{-1/2} = \\frac{\\sqrt{2}}{2}$ゆえ、

   $$
   \\frac{1}{1 - q^{-1/2}} \\le \\frac{1}{1 - \\frac{\\sqrt{2}}{2}} = \\frac{2}{2 - \\sqrt{2}} = 2 + \\sqrt{2} < 3.42 < 4
   $$

   となり、主張の一様不等式が証明された。

   次に$q$を固定して$D \\ge 4$とし、$S(D) := \\sum_{d=1}^D \\frac{q^d}{d}$において$k := D - d$とおき変えて$M := \\lfloor D/2\\rfloor$で分割する。$k > M$（すなわち$d < D/2$）の項では各$d$で$\\frac{q^d}{d} \\le q^{D/2}$であり、項数が高々$D/2$個ゆえその和は$O(D\\,q^{D/2}) = O_q(q^D/D^2)$である（$\\frac{D\\,q^{D/2}}{q^D/D^2} = D^3 q^{-D/2} \\xrightarrow{D\\to\\infty} 0$による）。一方$0 \\le k \\le M$では$D - k \\ge \\frac{D}{2}$ゆえ$0 \\le \\frac{1}{1 - k/D} - 1 = \\frac{k}{D - k} \\le \\frac{2k}{D}$が成り立ち、

   $$
   \\begin{aligned}
   \\sum_{k=0}^M \\frac{q^{D-k}}{D - k}
   &= \\frac{q^D}{D}\\sum_{k=0}^M q^{-k} + \\sum_{k=0}^M \\frac{q^{D-k}}{D}\\cdot\\frac{k}{D - k} \\\\
   &= \\frac{q^D}{D}\\left(\\frac{1}{1 - q^{-1}} - \\sum_{k = M + 1}^\\infty q^{-k}\\right) + O\\!\\left(\\frac{q^D}{D^2}\\sum_{k=0}^\\infty k q^{-k}\\right) \\\\
   &= \\frac{q}{q - 1}\\cdot\\frac{q^D}{D} + O_q\\!\\left(\\frac{q^D}{D^2}\\right)
   \\end{aligned}
   $$

   となる（尾部和$\\sum_{k = M + 1}^\\infty q^{-k} = \\frac{q^{-(M+1)}}{1 - q^{-1}} \\ll_q q^{-D/2} = O_q(D^{-1})$と$q^{D/2} = O_q(q^D/D^2)$もともに誤差項へ吸収される）。先の誤差$O(q^{D/2}) = O_q(q^D/D^2)$と合わせて主張を得る。

2. $\\lvert u\\rvert < \\frac{1}{q}$で$\\sum_{f \\in \\mathcal{M}_q} \\lvert\\mu_q(f)\\rvert\\,\\lvert u\\rvert^{\\deg f} \\le \\sum_{f \\in \\mathcal{M}_q}\\lvert u\\rvert^{\\deg f} < \\infty$と絶対収束し、<!--ref:frobenius-function-field#thm-35-1|第{n}章 定理 {n}.1-->[第35章 定理 35.1](../chapters/ch35-frobenius-and-polynomial-zeta.md#thm-35-1)<!--/ref--> (1)の証明とまったく同じ有限積評価と一意分解（<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)）により、各既約多項式$P \\in \\mathcal{I}_q$の指数ごとの寄与の和$1 + \\mu_q(P)u^{\\deg P} + \\mu_q(P^2)u^{2\\deg P} + \\cdots = 1 - u^{\\deg P}$を掛けて

   $$
   \\begin{aligned}
   \\sum_{f \\in \\mathcal{M}_q} \\mu_q(f)\\,u^{\\deg f}
   &= \\prod_{P \\in \\mathcal{I}_q}\\left(1 - u^{\\deg P}\\right) \\\\
   &= Z_{\\mathbb{F}_q[T]}(u)^{-1} \\\\
   &= 1 - qu
   \\end{aligned}
   $$

   が成り立つ。$u^n$の係数を比較すれば（<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref--> (3)）、すべての$n \\ge 2$で$\\sum_{f \\in \\mathcal{M}_q(n)}\\mu_q(f) = 0$である。

   同様に無平方モニック多項式の指示関数$\\mu_q(f)^2$（無平方なら$1$、そうでなければ$0$）に対応する級数は、$\\lvert u\\rvert < \\frac{1}{q}$で絶対収束し、各$P$の因子が$1 + u^{\\deg P} = \\frac{1 - u^{2\\deg P}}{1 - u^{\\deg P}}$になるため、

   $$
   \\begin{aligned}
   \\sum_{\\substack{f \\in \\mathcal{M}_q \\\\ f\\text{は無平方}}} u^{\\deg f}
   &= \\prod_{P \\in \\mathcal{I}_q}\\left(1 + u^{\\deg P}\\right) \\\\
   &= \\frac{\\prod_{P \\in \\mathcal{I}_q}(1 - u^{2\\deg P})}{\\prod_{P \\in \\mathcal{I}_q}(1 - u^{\\deg P})} \\\\
   &= \\frac{Z_{\\mathbb{F}_q[T]}(u)}{Z_{\\mathbb{F}_q[T]}(u^2)} \\\\
   &= \\frac{1 - q u^2}{1 - q u}
   \\end{aligned}
   $$

   を得る（$\\lvert u\\rvert < \\frac{1}{q} \\implies \\lvert u^2\\rvert < \\frac{1}{q^2} < \\frac{1}{q}$ゆえ両方の無限積が絶対収束して割れる）。$\\frac{1}{1 - qu} = \\sum_{n=0}^\\infty q^n u^n$に$(1 - q u^2)$を掛けて$n \\ge 2$の$u^n$の係数を取り出すと、$q^n - q\\cdot q^{n-2} = q^n - q^{n-1}$となる。一方、<!--ref:frobenius-function-field#thm-35-1|第{n}章 定理 {n}.1-->[第35章 定理 35.1](../chapters/ch35-frobenius-and-polynomial-zeta.md#thm-35-1)<!--/ref--> (1)で$s = 2$を代入すれば$\\zeta_{\\mathbb{F}_q[T]}(2) = \\frac{1}{1 - q^{-1}}$であるから、$q^n - q^{n-1} = q^n(1 - q^{-1}) = \\frac{q^n}{\\zeta_{\\mathbb{F}_q[T]}(2)}$に誤差ゼロで一致する。

   実際に$n = 2$で直接数えると、$\\mathcal{M}_q(2)$（総数$q^2$個）のうち平方因子を持つものは$1$次モニック式の平方$(T - a)^2$（$a \\in \\mathbb{F}_q$）の$q$個に限られるため、無平方な$2$次モニック多項式の個数は$q^2 - q$個である。よって$q = 4$では$16 - 4 = 12$個、$q = 9$では$81 - 9 = 72$個となり公式と一致する。
:::

---

<a id="exr-35-2"></a>
### 問題 35.2（応用・後続章への架け橋｜★★★）
1. 次数$m \\ge 1$のモニック多項式$M(T) \\in \\mathcal{M}_q(m)$を固定し、剰余環$A := \\mathbb{F}_q[T]/(M(T))$の単元群（可逆元全体のなす有限アーベル群）を$A^\\times$とおく。写像$\\chi\\colon A^\\times \\to \\mathbb{C}^\\times$が群準同型$\\chi(\\bar{a}\\bar{b}) = \\chi(\\bar{a})\\chi(\\bar{b})$であり、かつ恒等的に$1$ではない（すなわちある$\\bar{a}_0 \\in A^\\times$で$\\chi(\\bar{a}_0) \\ne 1$）と仮定する。これを$\\mathbb{F}_q[T]$全体へ

   $$
   \\widetilde{\\chi}(h) := \\begin{cases} \\chi\\bigl(h + (M)\\bigr) & \\bigl(h + (M) \\in A^\\times\\text{のとき}\\bigr), \\\\ 0 & \\bigl(h + (M) \\notin A^\\times\\text{のとき}\\bigr) \\end{cases} \\qquad \\bigl(h \\in \\mathbb{F}_q[T]\\bigr)
   $$

   （とくに非単元類や$h = 0$では$0$、また<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)のベズーの等式より$h + (M) \\in A^\\times \\iff \\gcd(h, M) = 1$）と延長し、多項式環上のディリクレ$L$関数を

   $$
   L(u, \\widetilde{\\chi}) := \\sum_{f \\in \\mathcal{M}_q} \\widetilde{\\chi}(f)\\,u^{\\deg f}
   $$

   で定める。このとき$\\lvert u\\rvert < \\frac{1}{q}$で級数は絶対収束してオイラー積$\\prod_{P \\in \\mathcal{I}_q}(1 - \\widetilde{\\chi}(P)u^{\\deg P})^{-1}$を持ち、さらに有限群和$\\sum_{\\bar{r} \\in A^\\times}\\chi(\\bar{r}) = 0$と多項式環の除算$f = MQ + r$を通じて、すべての$n \\ge m$で係数$\\sum_{f \\in \\mathcal{M}_q(n)}\\widetilde{\\chi}(f) = 0$が成り立ち、$L(u, \\widetilde{\\chi})$は**次数高々$m - 1$の多項式**になることを証明せよ。
2. $q = 3$、$M(T) := T^2 + 1 \\in \\mathcal{M}_3(2)$とおく。このとき$A = \\mathbb{F}_3[T]/(T^2 + 1) = \\mathbb{F}_9 = \\mathbb{F}_3(j)$（$j^2 = -1$）であり、<!--ref:frobenius-orbits#sec-34-1|第{n}章 §{n}.1-->[第34章 §34.1](../chapters/ch34-frobenius-orbits.md#sec-34-1)<!--/ref-->で確認した通り$\\gamma := 1 + j$は位数$8$の$A^\\times = \\mathbb{F}_9^\\times$の原始元である。ここで群準同型$\\chi\\colon \\mathbb{F}_9^\\times \\to \\mathbb{C}^\\times$を$\\chi(\\gamma^k) := e(k/8) = e^{\\pi i k/4}$（$k \\in \\mathbb{Z}$）で定める。
   - $L(u, \\widetilde{\\chi}) = 1 + c_1 u$の$1$次係数$c_1$を明示的に計算して$L(u, \\widetilde{\\chi}) = 1 + (\\sqrt{2} - i)u$を導き、唯一の零点$u_0$（$u_0 = 3^{-s_0}$）に対して$\\lvert u_0\\rvert = 3^{-1/2}$、すなわち$\\operatorname{Re}(s_0) = \\frac{1}{2}$が成り立つことを確かめよ。
   - $\\lvert u\\rvert < \\frac{1}{3}$における対数微分

     $$
     u\\frac{L'(u, \\widetilde{\\chi})}{L(u, \\widetilde{\\chi})} = \\sum_{n=1}^\\infty \\left(\\sum_{f \\in \\mathcal{M}_3(n)}\\Lambda_3(f)\\,\\widetilde{\\chi}(f)\\right)u^n
     $$

     から$n = 2$の係数$\\sum_{f \\in \\mathcal{M}_3(2)}\\Lambda_3(f)\\widetilde{\\chi}(f)$の理論値を求め、それが<!--ref:frobenius-orbits#sec-34-3|第{n}章 §{n}.3-->[第34章 §34.3](../chapters/ch34-frobenius-orbits.md#sec-34-3)<!--/ref-->の計算例2で求めた$\\mathbb{F}_3[T]$の$2$次既約多項式3個および$1$次式の平方3個から直接足し上げた値と一致することを検算せよ。

::: details ヒント
1. まず$S := \\sum_{\\bar{r} \\in A^\\times}\\chi(\\bar{r})$とおき、$\\chi(\\bar{a}_0) \\ne 1$なる$\\bar{a}_0 \\in A^\\times$による置換$\\bar{r} \\mapsto \\bar{a}_0\\bar{r}$から$S = 0$を導きます。次に$n \\ge m$では$f \\in \\mathcal{M}_q(n)$を$M$で割った表示$f = MQ + r$（$\\deg r < m$）の$(Q, r)$の対応を調べ、$\\widetilde{\\chi}(f) = \\widetilde{\\chi}(r)$を使います。
2. $\\gamma = 1 + j$のべき乗を計算して$j, 1 + j, 2 + j$を$\\gamma^k$で表せば$c_1 = \\widetilde{\\chi}(T) + \\widetilde{\\chi}(T + 1) + \\widetilde{\\chi}(T + 2)$が求まります。$n = 2$の和では$T^2 + 1,\\ T^2 + T + 2,\\ T^2 + 2T + 2$と$1$次式の平方それぞれの$\\bmod\\,(T^2 + 1)$の剰余類を調べます。
:::

::: details 解答
1. 有限群$A^\\times$の任意の元は位数有限なので、すべての$\\bar{r} \\in A^\\times$で$\\lvert\\chi(\\bar{r})\\rvert = 1$ゆえ$\\lvert\\widetilde{\\chi}(h)\\rvert \\le 1$である。よって$\\lvert u\\rvert < \\frac{1}{q}$で$\\sum_{f \\in \\mathcal{M}_q}\\lvert\\widetilde{\\chi}(f)\\rvert\\lvert u\\rvert^{\\deg f} \\le \\sum_{n=0}^\\infty (q\\lvert u\\rvert)^n < \\infty$と絶対収束する。

   また$\\widetilde{\\chi}(1) = \\chi(1_A) = 1$であり、$\\widetilde{\\chi}$は完全乗法的（すべての$f, g \\in \\mathbb{F}_q[T]$で$\\widetilde{\\chi}(fg) = \\widetilde{\\chi}(f)\\widetilde{\\chi}(g)$）である。実際、可換環$A$において積$\\bar{f}\\bar{g} \\in A^\\times$が単元ならば、逆元$\\bar{u} \\in A$により$\\bar{f}(\\bar{g}\\bar{u}) = 1_A$かつ$\\bar{g}(\\bar{f}\\bar{u}) = 1_A$となるため各因子$\\bar{f}, \\bar{g}$も単元である（逆に$\\bar{f}, \\bar{g} \\in A^\\times$なら積$\\bar{f}\\bar{g} \\in A^\\times$で$\\chi(\\bar{f}\\bar{g}) = \\chi(\\bar{f})\\chi(\\bar{g})$であり、少なくとも一方が非単元なら積も非単元となって両辺とも$0$になる）。したがって<!--ref:frobenius-function-field#thm-35-1|第{n}章 定理 {n}.1-->[第35章 定理 35.1](../chapters/ch35-frobenius-and-polynomial-zeta.md#thm-35-1)<!--/ref--> (1)と同じ有限積評価と一意分解（<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)）によって、$\\lvert u\\rvert < \\frac{1}{q}$上で

   $$
   L(u, \\widetilde{\\chi}) = \\prod_{P \\in \\mathcal{I}_q}\\left(1 - \\widetilde{\\chi}(P)u^{\\deg P}\\right)^{-1}
   $$

   が絶対収束しつつ成り立つ。

   次に$S := \\sum_{\\bar{r} \\in A^\\times}\\chi(\\bar{r})$とおく。仮定よりある$\\bar{a}_0 \\in A^\\times$で$\\chi(\\bar{a}_0) \\ne 1$である。$\\bar{r} \\mapsto \\bar{a}_0\\bar{r}$は有限群$A^\\times$上の全単射であるから和の添字を置換して

   $$
   \\begin{aligned}
   \\chi(\\bar{a}_0)S
   &= \\sum_{\\bar{r} \\in A^\\times} \\chi(\\bar{a}_0)\\chi(\\bar{r}) \\\\
   &= \\sum_{\\bar{r} \\in A^\\times} \\chi(\\bar{a}_0\\bar{r}) \\\\
   &= S
   \\end{aligned}
   $$

   となり、$(\\chi(\\bar{a}_0) - 1)S = 0$から$S = 0$を得る。

   いま次数$n \\ge m = \\deg M$を固定する。任意のモニック$n$次多項式$f \\in \\mathcal{M}_q(n)$を$M$で割ると（<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)の割り算の原理）、$f = MQ + r$（$\\deg r < m$；$r = 0$では$\\deg 0 = -\\infty < m$）と一意に表される。ここで$n \\ge m > \\deg r$より$\\deg(MQ) = \\deg(f - r) = n \\ge m$であり、かつ$f, M$がともにモニックであるため、商$Q$は必ず$\\mathcal{M}_q(n - m)$に属する（とくに$n = m$では商$Q = 1 \\in \\mathcal{M}_q(0)$である）。逆に任意の$Q \\in \\mathcal{M}_q(n - m)$と次数$m$未満の任意の多項式$r \\in \\mathbb{F}_q[T]$（$0$を含む$q^m$通り）の組$(Q, r)$に対して$MQ + r \\in \\mathcal{M}_q(n)$が一意に定まる。しかも$f \\equiv r \\pmod{(M)}$ゆえ$\\widetilde{\\chi}(f) = \\widetilde{\\chi}(r)$であり、$\\deg r < m$なる$q^m$個の多項式$r$は剰余環$A = \\mathbb{F}_q[T]/(M)$の$q^m$個の剰余類をちょうど$1$回ずつ代表する（非単元類では定義より$\\widetilde{\\chi}(r) = 0$）。したがって

   $$
   \\begin{aligned}
   \\sum_{f \\in \\mathcal{M}_q(n)} \\widetilde{\\chi}(f)
   &= \\sum_{Q \\in \\mathcal{M}_q(n - m)} \\sum_{\\deg r < m} \\widetilde{\\chi}(r) \\\\
   &= q^{n - m} \\sum_{\\bar{r} \\in A^\\times} \\chi(\\bar{r}) \\\\
   &= 0
   \\end{aligned}
   $$

   がすべての$n \\ge m$に対して成り立つ。よって$L(u, \\widetilde{\\chi}) = \\sum_{n=0}^{m-1}\\bigl(\\sum_{f \\in \\mathcal{M}_q(n)}\\widetilde{\\chi}(f)\\bigr)u^n$は次数高々$m - 1$の多項式であり、右辺が全平面$\\mathbb{C}$への解析接続を与える。

2. $m = \\deg(T^2 + 1) = 2$ゆえ(1)より$L(u, \\widetilde{\\chi}) = 1 + c_1 u$（$\\widetilde{\\chi}(1) = \\chi(1) = 1$）である。$\\mathcal{M}_3(1) = \\{T, T + 1, T + 2\\}$の各元の$\\bmod\\,(T^2 + 1)$における像は$j, 1 + j, 2 + j$であるから、

   $$
   c_1 = \\chi(j) + \\chi(1 + j) + \\chi(2 + j)
   $$

   となる。$\\gamma = 1 + j$（$\\gamma^8 = 1$）のべき乗を計算すると、$\\gamma^2 = 1 + 2j + j^2 = 2j$、$\\gamma^3 = 2j(1 + j) = 2j - 2 = 1 + 2j$、$\\gamma^4 = (2j)^2 = -1 = 2$、$\\gamma^6 = \\gamma^4\\gamma^2 = (-1)(2j) = j$、$\\gamma^7 = \\gamma^6\\gamma = j(1 + j) = -1 + j = 2 + j$である。よって

   $$
   \\begin{aligned}
   \\chi(j) &= \\chi(\\gamma^6) = e^{6\\pi i/4} = -i, \\\\
   \\chi(1 + j) &= \\chi(\\gamma^1) = e^{\\pi i/4} = \\frac{\\sqrt{2}}{2} + \\frac{\\sqrt{2}}{2}i, \\\\
   \\chi(2 + j) &= \\chi(\\gamma^7) = e^{7\\pi i/4} = \\frac{\\sqrt{2}}{2} - \\frac{\\sqrt{2}}{2}i
   \\end{aligned}
   $$

   が得られ、足し合わせると$c_1 = \\sqrt{2} - i$、すなわち

   $$
   L(u, \\widetilde{\\chi}) = 1 + (\\sqrt{2} - i)u
   $$

   となる。その唯一の零点$u_0 = -\\frac{1}{\\sqrt{2} - i} = -\\frac{\\sqrt{2} + i}{3}$は$\\lvert\\sqrt{2} - i\\rvert = \\sqrt{2 + 1} = \\sqrt{3}$より$\\lvert u_0\\rvert = \\frac{1}{\\sqrt{3}} = 3^{-1/2}$を満たす。$u_0 = 3^{-s_0}$と書けば$3^{-\\operatorname{Re}(s_0)} = \\lvert u_0\\rvert = 3^{-1/2}$ゆえ$\\operatorname{Re}(s_0) = \\frac{1}{2}$が成り立つ。

   最後に$n = 2$のフォン・マンゴルト和を両辺から計算しよう。$\\lvert u\\rvert < \\frac{1}{3}$上で、オイラー積$\\prod_{P \\in \\mathcal{I}_3}(1 - \\widetilde{\\chi}(P)u^{\\deg P})^{-1} = 1 + c_1 u$の両辺を<!--ref:infinite-products#thm-11-1|第{n}章 定理 {n}.1-->[第11章 定理 11.1](../chapters/ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref--> (3)によって項別対数微分し$u$を掛けると、

   $$
   \\begin{aligned}
   u\\frac{L'(u, \\widetilde{\\chi})}{L(u, \\widetilde{\\chi})}
   &= \\frac{c_1 u}{1 + c_1 u} \\\\
   &= -\\sum_{n=1}^\\infty (-c_1)^n u^n \\\\
   &= \\sum_{n=1}^\\infty \\left(\\sum_{f \\in \\mathcal{M}_3(n)}\\Lambda_3(f)\\,\\widetilde{\\chi}(f)\\right)u^n
   \\end{aligned}
   $$

   を得る。$n = 2$の係数の理論値は$-(-c_1)^2 = -c_1^2 = -(\\sqrt{2} - i)^2 = -(1 - 2\\sqrt{2}i) = -1 + 2\\sqrt{2}i$である。

   これを$\\mathcal{M}_3(2)$の定義から直接足し上げよう。$\\Lambda_3(f) \\ne 0$となる$f \\in \\mathcal{M}_3(2)$は、$1$次既約多項式の平方$3$個（$\\Lambda_3 = 1$）と$2$次既約多項式$3$個（$\\Lambda_3 = 2$；<!--ref:frobenius-orbits#sec-34-3|第{n}章 §{n}.3-->[第34章 §34.3](../chapters/ch34-frobenius-orbits.md#sec-34-3)<!--/ref-->の計算例2で求めた$T^2 + 1,\\ T^2 + T + 2,\\ T^2 + 2T + 2$）の計$6$個である：
   - **$1$次式の平方（$\\Lambda_3 = 1$）**：
     $T^2$では$\\chi(j)^2 = (-i)^2 = -1$、$(T + 1)^2$では$\\chi(\\gamma)^2 = i$、$(T + 2)^2$では$\\chi(\\gamma^7)^2 = -i$。合計は$1 \\cdot (-1 + i - i) = -1$。
   - **$2$次既約式（$\\Lambda_3 = 2$）**：
     $T^2 + 1 = M$では$\\widetilde{\\chi}(M) = 0$。剰余体$A = \\mathbb{F}_3[T]/(M)$で$T^2 + T + 2$の像は$j^2 + j + 2 = 1 + j = \\gamma$であるから$\\chi(\\gamma) = \\frac{\\sqrt{2}}{2}(1 + i)$、また$T^2 + 2T + 2$の像は$j^2 + 2j + 2 = 1 + 2j = \\gamma^3$であるから$\\chi(\\gamma^3) = e^{3\\pi i/4} = \\frac{\\sqrt{2}}{2}(-1 + i)$となる。合計は

     $$
     2 \\cdot \\left(0 + \\frac{\\sqrt{2}}{2}(1 + i) + \\frac{\\sqrt{2}}{2}(-1 + i)\\right) = 2\\sqrt{2}i.
     $$

   両者を足し合わせると$-1 + 2\\sqrt{2}i$となり、対数微分から得た理論値と一致する（$\\lvert -1 + 2\\sqrt{2}i\\rvert = \\sqrt{1 + 8} = 3 = 3^{2/2}$と平方根スケールになることも確認できる）。
:::

---

<a id="exr-35-3"></a>
### 問題 35.3（計算｜★☆☆）
有理関数体$\\mathbb{F}_3(T)$の非零元

$$
R(T) := \\frac{T^3 - T}{(T - 1)^3(T^2 + 1)^2} \\in \\mathbb{F}_3(T)^\\times
$$

について、分母・分子を$\\mathbb{F}_3[T]$のモニック既約多項式の積へ分解し、すべての有限素点$P \\in \\mathcal{I}_3$における付値$\\nu_P(R)$・重み付き付値$(\\deg P)\\nu_P(R)$・絶対値$\\lvert R\\rvert_P$、および無限遠素点$\\infty$における付値$\\nu_\\infty(R)$・絶対値$\\lvert R\\rvert_\\infty$を求めよ。さらに<!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](../chapters/ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref--> (1)の重み付き付値和$\\nu_\\infty(R) + \\sum_{P \\in \\mathcal{I}_3}(\\deg P)\\,\\nu_P(R) = 0$と積公式$\\lvert R\\rvert_\\infty\\prod_{P \\in \\mathcal{I}_3}\\lvert R\\rvert_P = 1$が成り立つことを手計算で確かめよ。

::: details ヒント
分子$T^3 - T$を$\\mathbb{F}_3[T]$で$1$次因子に分解して分母の$(T - 1)^3$との共通因子を整理し、$T^2 + 1$については$T = 0, 1, 2 \\in \\mathbb{F}_3$を代入して既約性を確かめます。$P = T^2 + 1$では$\\deg P = 2$であるため、重み付き付値$(\\deg P)\\nu_P(R)$と絶対値$\\lvert R\\rvert_P = 3^{-(\\deg P)\\nu_P(R)}$の指数に次数$2$が掛かることに注意します。
:::

::: details 解答
まず分子を$\\mathbb{F}_3[T]$で因数分解すると、標数$3$では$-1 = 2$より$T + 1 = T - 2$であり、

$$
T^3 - T = T(T^2 - 1) = T(T - 1)(T + 1)
$$

となる（$T, T - 1, T + 1 \\in \\mathcal{I}_3(1)$は相異なる$1$次モニック既約多項式である）。一方、$Q(T) := T^2 + 1 \\in \\mathbb{F}_3[T]$は$Q(0) = 1,\\ Q(1) = 2,\\ Q(2) = 5 = 2 \\ne 0$と$\\mathbb{F}_3$内に根を持たない$2$次式であるから、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$\\mathbb{F}_3[T]$のモニック既約多項式（$Q \\in \\mathcal{I}_3(2),\\ \\deg Q = 2$）である。

共通因子$T - 1$を約分すると既約表示

$$
R(T) = \\frac{T(T + 1)}{(T - 1)^2(T^2 + 1)^2}
$$

が得られる。これより各素点$v \\in \\mathcal{I}_3 \\sqcup \\{\\infty\\}$における付値・重み付き付値・絶対値は次の通りである（約分前の表示から$\\nu_P(f) - \\nu_P(g)$で計算しても同じ値になる）：

- **$P = T$（$\\deg T = 1$）**
  $\\nu_T(R) = 1 - 0 = +1$、重み付き付値$1 \\cdot 1 = +1$、$\\lvert R\\rvert_T = 3^{-1} = \\frac{1}{3}$。
- **$P = T + 1$（$\\deg(T + 1) = 1$）**
  $\\nu_{T+1}(R) = 1 - 0 = +1$、重み付き付値$1 \\cdot 1 = +1$、$\\lvert R\\rvert_{T+1} = 3^{-1} = \\frac{1}{3}$。
- **$P = T - 1$（$\\deg(T - 1) = 1$）**
  $\\nu_{T-1}(R) = 1 - 3 = -2$、重み付き付値$1 \\cdot (-2) = -2$、$\\lvert R\\rvert_{T-1} = 3^{-(-2)} = 9$。
- **$P = T^2 + 1$（$\\deg(T^2 + 1) = 2$）**
  $\\nu_{T^2+1}(R) = 0 - 2 = -2$、重み付き付値$2 \\cdot (-2) = -4$、$\\lvert R\\rvert_{T^2+1} = 3^{-(-4)} = 3^4 = 81$。
- **上記$4$個以外のモニック既約多項式$P \\in \\mathcal{I}_3$**
  分子にも分母にも現れないため$\\nu_P(R) = 0$、重み付き付値$(\\deg P)\\nu_P(R) = 0$、$\\lvert R\\rvert_P = 3^0 = 1$。
- **無限遠素点$\\infty$（$\\deg(\\infty) = 1$）**
  分母の次数は$\\deg\\bigl((T - 1)^3(T^2 + 1)^2\\bigr) = 3 \\cdot 1 + 2 \\cdot 2 = 7$、分子の次数は$\\deg(T^3 - T) = 3$であるから、$\\nu_\\infty(R) = 7 - 3 = +4$（変数$U = 1/T$では$R = U^4\\frac{1 - U^2}{(1 - U)^3(1 + U^2)^2}$となり$U = 0$で$4$位の零点を持つ）および$\\lvert R\\rvert_\\infty = 3^{-4} = \\frac{1}{81}$。

重み付き付値の和と絶対値の積をとると、

$$
\\begin{aligned}
\\nu_\\infty(R) + \\sum_{P \\in \\mathcal{I}_3}(\\deg P)\\,\\nu_P(R)
&= 4 + 1 + 1 + (-2) + (-4) = 0, \\\\
\\lvert R\\rvert_\\infty \\prod_{P \\in \\mathcal{I}_3} \\lvert R\\rvert_P
&= \\frac{1}{81}\\cdot\\frac{1}{3}\\cdot\\frac{1}{3}\\cdot 9 \\cdot 81
= 3^{-4 - 1 - 1 + 2 + 4} = 1
\\end{aligned}
$$

となり、積公式が厳密に成り立つ。
:::

---

<a id="exr-35-4"></a>
### 問題 35.4（計算・証明｜★★☆）
素数冪$q \\ge 2$を固定し、<!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](../chapters/ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref--> (2)の射影直線$\\mathbb{P}^1$の完備化ゼータ関数

$$
Z_{\\mathbb{P}^1}(u) = \\frac{1}{(1 - u)(1 - qu)}
$$

を考える。

1. $Z_{\\mathbb{P}^1}(u)$を$\\frac{A}{1 - qu} + \\frac{B}{1 - u}$の形に部分分数分解し、開円板$\\lvert u\\rvert < \\frac{1}{q}$におけるべき級数展開$Z_{\\mathbb{P}^1}(u) = \\sum_{n=0}^\\infty a_n u^n$の係数$a_n$を$q$と$n$の閉じた式で表せ。また$q = 2,\\ 0 \\le n \\le 4$において<!--ref:frobenius-function-field#sec-35-4|第{n}章 §{n}.4-->[第35章 §35.4](../chapters/ch35-frobenius-and-polynomial-zeta.md#sec-35-4)<!--/ref-->の検証で求めた展開係数と一致することを確かめよ。
2. $u \\in \\mathbb{C} \\setminus \\{0, 1, \\frac{1}{q}\\}$に対して関数等式$Z_{\\mathbb{P}^1}\\bigl(\\frac{1}{qu}\\bigr) = q u^2 Z_{\\mathbb{P}^1}(u)$を直接計算で確認し、$u = q^{-s}$とおいた完備化関数$\\xi_{\\mathbb{F}_q(T)}(s) = q^{-s}Z_{\\mathbb{P}^1}(q^{-s})$が$\\xi_{\\mathbb{F}_q(T)}(1 - s) = \\xi_{\\mathbb{F}_q(T)}(s)$を満たすことを確かめよ。これに対し、無限遠因子を欠くアフィン・ゼータ$Z_{\\mathbb{F}_q[T]}(u) = \\frac{1}{1 - qu}$では$u \\mapsto \\frac{1}{qu}$によって極の位置がどう移り、なぜ対称な関数等式が成り立たないかを述べよ。

::: details ヒント
1. 通分した分子の恒等式$A(1 - u) + B(1 - qu) = 1$から定数$A, B$を決め、$\\lvert u\\rvert < \\frac{1}{q} \\le \\frac{1}{2} < 1$のもとで両項を等比級数に展開します。
2. $u \\mapsto \\frac{1}{qu}$を代入して分母・分子に$q u^2$を掛けると$2$つの極$u = 1$と$u = \\frac{1}{q}$が入れ替わる一方、$Z_{\\mathbb{F}_q[T]}(u)$には相方の極$u = 1$が存在しないことを確認します。
:::

::: details 解答
1. $q \\ge 2$より$q - 1 \\ne 0$である。$\\frac{A}{1 - qu} + \\frac{B}{1 - u} = \\frac{A(1 - u) + B(1 - qu)}{(1 - u)(1 - qu)}$の分子が恒等的に$1$になる条件$(A + B) - (A + qB)u = 1$を解くと、$A + B = 1$かつ$A + qB = 0$より$(q - 1)B = -1$、すなわち$B = -\\frac{1}{q - 1}$、$A = \\frac{q}{q - 1}$を得る。したがってすべての$u \\in \\mathbb{C} \\setminus \\{1, \\frac{1}{q}\\}$で

   $$
   Z_{\\mathbb{P}^1}(u) = \\frac{1}{q - 1}\\left(\\frac{q}{1 - qu} - \\frac{1}{1 - u}\\right)
   $$

   が成り立つ。

   $\\lvert u\\rvert < \\frac{1}{q}$のとき$\\lvert qu\\rvert < 1$かつ$\\lvert u\\rvert < \\frac{1}{q} \\le \\frac{1}{2} < 1$であるから、$2$つの等比級数$\\frac{1}{1 - qu} = \\sum_{n=0}^\\infty q^n u^n$および$\\frac{1}{1 - u} = \\sum_{n=0}^\\infty u^n$はともに絶対収束する。差し引けば

   $$
   \\begin{aligned}
   Z_{\\mathbb{P}^1}(u)
   &= \\frac{1}{q - 1}\\sum_{n=0}^\\infty \\left(q \\cdot q^n - 1\\right) u^n \\\\
   &= \\sum_{n=0}^\\infty \\frac{q^{n + 1} - 1}{q - 1}\\,u^n
   \\end{aligned}
   $$

   となり、係数$a_n = \\frac{q^{n + 1} - 1}{q - 1} = \\sum_{m=0}^n q^m$（$n \\in \\mathbb{Z}_{\\ge 0}$）が求まる（積$(1 - u)^{-1}Z_{\\mathbb{F}_q[T]}(u) = \\bigl(\\sum_{k=0}^\\infty u^k\\bigr)\\bigl(\\sum_{m=0}^\\infty q^m u^m\\bigr)$で$u^n$の係数が$\\sum_{m=0}^n q^m = \\sum_{m=0}^n \\#\\mathcal{M}_q(m)$になることとも一致する）。とくに$q = 2$では$a_n = 2^{n + 1} - 1$となり、$n = 0, 1, 2, 3, 4$で$1, 3, 7, 15, 31$となって<!--ref:frobenius-function-field#sec-35-4|第{n}章 §{n}.4-->[第35章 §35.4](../chapters/ch35-frobenius-and-polynomial-zeta.md#sec-35-4)<!--/ref-->の検証と一致する。

2. $u \\in \\mathbb{C} \\setminus \\{0, 1, \\frac{1}{q}\\}$ならば$\\frac{1}{qu} \\notin \\{1, \\frac{1}{q}\\}$であり、直接代入して分母・分子に$q u^2$を掛けると、

   $$
   \\begin{aligned}
   Z_{\\mathbb{P}^1}\\!\\left(\\frac{1}{qu}\\right)
   &= \\frac{1}{\\left(1 - \\dfrac{1}{qu}\\right)\\left(1 - \\dfrac{1}{u}\\right)} \\\\
   &= \\frac{q u^2}{(qu - 1)(u - 1)} \\\\
   &= q u^2 Z_{\\mathbb{P}^1}(u)
   \\end{aligned}
   $$

   を得る（極$u = 1$に対応する因子と極$u = \\frac{1}{q}$に対応する因子が$u \\mapsto \\frac{1}{qu}$で互いに移り合う）。$u = q^{-s}$（ただし$s \\notin \\bigcup_{k \\in \\mathbb{Z}}\\{\\frac{2\\pi i k}{\\log q},\\ 1 + \\frac{2\\pi i k}{\\log q}\\}$）を代入すると$\\frac{1}{qu} = q^{s - 1} = q^{-(1 - s)}$かつ$q u^2 = q^{1 - 2s}$であるから、

   $$
   \\begin{aligned}
   \\xi_{\\mathbb{F}_q(T)}(1 - s)
   &= q^{-(1 - s)} Z_{\\mathbb{P}^1}\\bigl(q^{-(1 - s)}\\bigr) \\\\
   &= q^{s - 1} \\cdot q^{1 - 2s} Z_{\\mathbb{P}^1}(q^{-s}) \\\\
   &= q^{-s} Z_{\\mathbb{P}^1}(q^{-s}) \\\\
   &= \\xi_{\\mathbb{F}_q(T)}(s)
   \\end{aligned}
   $$

   となる。

   一方アフィン・ゼータ$Z_{\\mathbb{F}_q[T]}(u) = \\frac{1}{1 - qu}$は$u = \\frac{1}{q}$のみに極を持ち、$u = 1$の極（無限遠素点の因子）を持たないため、$u \\mapsto \\frac{1}{qu}$を代入すると

   $$
   Z_{\\mathbb{F}_q[T]}\\!\\left(\\frac{1}{qu}\\right) = \\frac{1}{1 - u^{-1}} = -\\frac{u}{1 - u}
   $$

   となって極が$u = \\frac{1}{q}$（$\\operatorname{Re}(s) = 1$）から$u = 1$（$\\operatorname{Re}(s) = 0$）へ移り、元の関数と極集合が一致しない。したがって無限遠素点の局所因子$(1 - u)^{-1}$を補わない限り、$s \\leftrightarrow 1 - s$に対称な関数等式は成立しない。
:::
`,e={};export{e as figures,n as rawExerciseMarkdown,$ as rawMarkdown};
