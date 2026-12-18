import{M as $}from"./FiniteFieldFigures-BPE0jo7u.js";import"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";import"./PartThreePlot-DpGwYOsV.js";const i=`# 第<!--chnum:finite-fields-->33<!--/chnum-->章 有限体$\\mathbb{F}_q$の存在と一意性——分解体と乗法群の巡回構造

<!--ref:polynomial-rings#sec-32-5|第{n}章 §{n}.5-->[第32章 §32.5](./ch32-ideals-and-polynomial-rings.md#sec-32-5)<!--/ref-->では、$\\mathbb{F}_2[T]$を既約多項式$T^2 + T + 1$で割った剰余環として$\\mathbb{F}_2$にその根を付け加え、$4$元体$\\mathbb{F}_4$を構成した。ここには**エヴァリスト・ガロア**（Évariste Galois）が1830年の[\`[Gal1830]\`](../references/bibliography.md#bib-gal1830)で既約な合同式に「虚の根」を導入した発想が現代の剰余環の形で現れている。

しかし前章末に残った通り、この構成だけでは次の$3$つの問いにまだ答えられない。第$1$に、そもそも有限個の元からなる体の大きさは素数べき$q = p^r$に限られるのか。第$2$に、「次数$r$の既約多項式で割る」方法だけで任意の素数べき$q = p^r$に対する体の存在を示そうとすると、すべての次数$r$で既約多項式が存在することを先に示す必要が生じ、有限体から既約多項式を得る議論と循環してしまう。第$3$に、たとえば$\\mathbb{F}_3[T]$の$T^2 + 1$と$T^2 + T + 2$のように同じ次数の既約多項式が複数あるとき、それらから作られる体は同型なのか。

そこで本章では、次の$3$つの役割を区別して有限体の基本定理（<!--ref:finite-fields#thm-33-1|定理 {n}.1-->[定理 33.1](#thm-33-1)<!--/ref-->）を証明する。

1. **分解体の役割（<!--ref:finite-fields#sec-33-1|§{n}.1-->[§33.1](#sec-33-1)<!--/ref-->）**
   有限体の位数が素数べき$q = p^r$に限られることを示し（<!--ref:finite-fields#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref-->）、多項式が$1$次式の積に分解し基礎体と根全体で生成される最小の拡大体（分解体）の存在、形式微分、標数$p$の二項べき公式を用意する（<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref-->）。
2. **乗法群の役割（<!--ref:finite-fields#sec-33-2|§{n}.2-->[§33.2](#sec-33-2)<!--/ref-->）**
   存在や一意性とは独立に、任意の有限体$F$の乗法群$F^\\times$が巡回群であり原始元を持つことを示す（<!--ref:finite-fields#lem-33-2|補題 {n}.2-->[補題 33.2](#lem-33-2)<!--/ref-->）。本章はここで一度区切って中断・再開できる。
3. **同型を除く一意性と存在（<!--ref:finite-fields#sec-33-3|§{n}.3-->[§33.3](#sec-33-3)<!--/ref-->）**
   $X^{p^r} - X$の分解体の中で$p^r$個の単純根が部分体（実は分解体自身）をなすことから存在を示し、原始元の最小多項式を用いて同じ位数$q$の体の**同型を除く一意性**と任意次数の既約多項式の存在を導く。

なお$(x + y)^{p^m} = x^{p^m} + y^{p^m}$は本章では二項係数からの恒等式としてのみ使い、自己同型（フロベニウス写像）としての理論は<!--ch:frobenius-orbits-->[第34章](./ch34-frobenius-orbits.md)<!--/ch-->で扱う。

---

<a id="sec-33-1"></a>
## §33.1 標数と分解体

::: prereq
### ベズーの等式とユークリッドの補題 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->
整数$a, b$に対する$\\gcd(a, b)$とベズーの等式、および素数$p$が$k!(p - k)!\\binom{p}{k} = p!$のどの因子を割るかを判定するためのユークリッドの補題。

### 準同型定理と整数剰余環の整域性・素体$\\mathbb{F}_p$ | <!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-1|補題 {n}.1-->[補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref-->
環準同型$\\varphi$に対する$R/\\ker\\varphi \\cong \\operatorname{Im}\\varphi$、および$n \\ge 2$に対する$\\mathbb{Z}/n\\mathbb{Z}$の整域性・体性と素数$p$（素体$\\mathbb{F}_p = \\mathbb{Z}/p\\mathbb{Z}$）の同値性。

### 次数公式・因数定理と既約多項式による剰余体 | <!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->
体上の多項式の次数公式と因数定理、非定数多項式がモニック既約因子を持つこと、および既約多項式$P$による剰余体$K[Y]/(P(Y))$の構成。
:::

<!--ref:polynomial-rings#lem-32-1|第{n}章 補題 {n}.1-->[第32章 補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref-->と<!--ref:polynomial-rings#sec-32-5|§{n}.5-->[§32.5](./ch32-ideals-and-polynomial-rings.md#sec-32-5)<!--/ref-->では、素数位数の素体$\\mathbb{F}_p$に加えて$4 = 2^2$元体$\\mathbb{F}_4$が手に入った。思い出してみると、$\\mathbb{F}_4 = \\{0, 1, \\alpha, \\alpha + 1\\}$が要素数$2^2 = 4$になったのは、素体$\\mathbb{F}_2$上の$2$次元ベクトル空間（基底$1, \\alpha$）として表せたからであり、さらに非零元$1, \\alpha, \\alpha + 1$はいずれも$a^3 = 1$（全$4$元が$a^4 = a$）を満たしていた。では、**任意の有限体$F$の大きさが必ず素数べき$q = p^r$に限られ、全元が$X^q - X = 0$の根になる**ことは一般にも成り立つのだろうか。大学初年次の線形代数そのものの武器――ベクトル空間の基底――を使って次の命題を証明しよう。

<a id="prop-33-1"></a>
> **命題 33.1（有限体の標数・素数べき位数と$X^q - X$の完全分解）**
> 1. **環の標数と整域の標数**
>    可換環$R$に対して、写像$\\iota\\colon \\mathbb{Z} \\to R$を$\\iota(n) := n\\cdot 1_R$（$n > 0$なら$1_R + \\cdots + 1_R$の$n$個の和、$n = 0$なら$0_R$、$n < 0$なら$-((-n)\\cdot 1_R)$）と定めると、$\\iota$は環準同型であり、その核$\\ker\\iota = (m)$となる非負整数$m \\in \\mathbb{Z}_{\\ge 0}$がただ$1$つ定まる。この$m$を$R$の**標数**（characteristic）といい$\\operatorname{char}(R)$と記す。
>    とくに$R$が整域（特に体）ならば、$\\operatorname{char}(R)$は$0$またはある素数$p \\in \\mathcal{P}$に限られる。
> 2. **有限体の位数**
>    任意の有限体$F$（すなわち要素数$\\#F < \\infty$の体）に対して、その標数はある素数$p = \\operatorname{char}(F) \\in \\mathcal{P}$であり、$F$は素体$\\mathbb{F}_p$と同型な最小の部分体を含む。しかも$F$はこの素体上の有限次元ベクトル空間（次元を$r \\in \\mathbb{N}$とおく）をなすため、$F$の要素数は必ず素数のべきである：
>
>    $$
>    \\#F = p^r \\qquad (p \\in \\mathcal{P},\\ r \\in \\mathbb{N}).
>    $$
>
> 3. **有限体上の$X^q - X$の分解公式**
>    位数$q := \\#F$の任意の有限体$F$において、すべての非零元$a \\in F^\\times$に対して$a^{q - 1} = 1_F$、したがってすべての元$a \\in F$に対して$a^q = a$が成り立つ。さらに$F[X]$における多項式として、次の完全分解が成立する：
>
>    $$
>    X^q - X = \\prod_{a \\in F} (X - a).
>    $$

**証明.** **(1)** $\\iota(1) = 1_R$および加法・乗法の分配律から$\\iota(m + n) = \\iota(m) + \\iota(n)$、$\\iota(mn) = \\iota(m)\\iota(n)$（たとえば$m, n > 0$なら$m$個の$1_R$と$n$個の$1_R$の積は$mn$個の$1_R$の和）が成り立つため、$\\iota$は環準同型である。$\\ker\\iota$は$\\mathbb{Z}$のイデアルゆえ、$\\ker\\iota = \\{0\\}$のときは$m := 0$、$\\ker\\iota \\ne \\{0\\}$のときは$\\ker\\iota \\cap \\mathbb{N}$の最小元$m$をとれば、整数除法の原理より$\\ker\\iota = m\\mathbb{Z} = (m)$と一意に定まる。もし$R$が整域であれば、<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)より$\\mathbb{Z}/\\ker\\iota = \\mathbb{Z}/m\\mathbb{Z} \\cong \\operatorname{Im}\\iota \\subseteq R$は$R$の部分環として整域である（$1_R \\ne 0_R$ゆえ$m \\ne 1$）。したがって$m = 0$か、さもなければ$m \\ge 2$であり<!--ref:polynomial-rings#lem-32-1|第{n}章 補題 {n}.1-->[第32章 補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref--> (3)から$m = p \\in \\mathcal{P}$は素数である。

**(2)** 有限体$F$は整域かつ有限集合であるため、環準同型$\\iota\\colon \\mathbb{Z} \\to F$は単射になり得ない（$\\mathbb{Z}$は無限集合で$F$は有限集合のため）。よって$\\ker\\iota \\ne \\{0\\}$であり、(1)から$\\operatorname{char}(F) = p \\in \\mathcal{P}$となる。<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)により$\\mathbb{F}_p = \\mathbb{Z}/p\\mathbb{Z} \\cong \\operatorname{Im}\\iota \\subseteq F$となるため、$F$は$\\mathbb{F}_p$と同型な部分体（$F$のすべての部分体は$1_F$を含むため最小の部分体）を内部に含む。以下、この部分体を$\\mathbb{F}_p$と同一視する。

このとき$F$の加法と、$\\mathbb{F}_p$の元によるスカラー乗法$(c, v) \\mapsto c \\cdot v$（$c \\in \\mathbb{F}_p \\subseteq F,\\ v \\in F$）を考えると、体$F$の結合律・分配律・単位元律$1_{\\mathbb{F}_p}\\cdot v = 1_F\\cdot v = v$そのものによって、$F$は体$\\mathbb{F}_p$上の**ベクトル空間**になる<!--mn:mn-33-1-->。$F$は有限集合ゆえ有限個の元全体によって張られるため、線形代数の基本定理により有限個の基底$e_1, e_2, \\dots, e_r \\in F$（$1_F \\ne 0_F$より$F \\ne \\{0_F\\}$ゆえ$r \\ge 1$）が存在する。

::: margin mn-33-1 | 線形代数との接続 | $F$は体$\\mathbb{F}_p$上のベクトル空間になる
実数$\\mathbb{R}$上のベクトル空間$\\mathbb{R}^r$とまったく同じように、体$\\mathbb{F}_p$をスカラー体とするベクトル空間でも「有限個の元で生成されれば基底がとれて次元$r$が一意に定まる」という線形代数の定理が、体公理だけからそのまま成り立ちます。この見方をすれば、$F$が有限集合のときに要素数が$p^r$以外になり得ないことが一瞬で見抜けます。
:::

したがって$F$のすべての元$v$は$c_1, \\dots, c_r \\in \\mathbb{F}_p$によって

$$
v = c_1 e_1 + c_2 e_2 + \\cdots + c_r e_r
$$

と**ただ$1$通り**に表される。係数組$(c_1, \\dots, c_r) \\in \\mathbb{F}_p^r$は全部で$(\\#\\mathbb{F}_p)^r = p^r$通りあるから、$\\#F = p^r$が確定する。

**(3)** 有限体$F$（$q = \\#F$）の非零元全体$F^\\times = F \\setminus \\{0_F\\}$は要素数$q - 1$の有限集合である。任意の$a \\in F^\\times$を固定し、左から$a$を掛ける写像$L_a\\colon F^\\times \\to F^\\times$（$L_a(u) := au$）を考える。$F^\\times$の積の閉性より値は$F^\\times$に入り、$L_a(u) = L_a(v) \\implies au = av \\implies u = v$（$a^{-1}$を掛ける）より$L_a$は単射である。有限集合から自分自身への単射は全単射であるから、$u$が$F^\\times$全体を$1$回ずつ動くとき$au$もまた$F^\\times$全体を順番を変えてちょうど$1$回ずつ動く。そこで$F^\\times$の全元の積$P_* := \\prod_{u \\in F^\\times} u \\in F^\\times$を比較すると、

$$
P_* = \\prod_{u \\in F^\\times} (au) = a^{q - 1} \\prod_{u \\in F^\\times} u = a^{q - 1} P_*
$$

となる。$P_* \\in F^\\times$は$0_F$ではないので逆元$P_*^{-1}$を掛けて消去でき、$a^{q - 1} = 1_F$を得る（これは$\\mathbb{Z}/p\\mathbb{Z}$における**フェルマーの小定理**$a^{p-1} \\equiv 1 \\pmod p$の有限体全体への一般化である）。両辺に$a$を掛ければ$a^q = a$となり、$a = 0_F$に対しても$0_F^q = 0_F$が成り立つから、$F$のすべての元$a \\in F$が$f(X) := X^q - X \\in F[X]$の根である。

最後に多項式$g(X) := \\prod_{a \\in F}(X - a) \\in F[X]$（次数$q$のモニック多項式）を考える。$F$の各元$a$は$f(X)$の根であるから、因数定理（<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)）の反復により$g(X)$は$f(X)$を割り切る（実際、$F = \\{a_1, \\dots, a_q\\}$の異なる元に対し$(X - a_1) \\mid f(X)$ゆえ$f(X) = (X - a_1)h_1(X)$と書け、$a_2 \\ne a_1$を代入して$h_1(a_2) = 0$から$(X - a_2) \\mid h_1(X)$と順に割り切れていく）。よって$X^q - X = Q(X)\\prod_{a \\in F}(X - a)$と書けるが、両辺とも次数$q$のモニック多項式ゆえ$\\deg Q = 0$かつ最高次係数$1_F$、すなわち$Q(X) = 1_F$となる。$\\blacksquare$

命題 33.1 により、有限体が存在し得る位数は素数べき$q = p^r$に限られること、さらに存在するなら$X^q - X$の根ちょうど$q$個からできていることがわかった。そこで発想を逆転させよう。**$\\mathbb{F}_p$の上で多項式$X^{p^r} - X$の根をすべて含む大きな体$L$をまず作ってしまい、その$L$の中で$x^{p^r} - x = 0$を満たす元だけを集めた集合$E := \\{x \\in L : x^{p^r} = x\\}$が、ちょうど$p^r$個の元からなる部分体になることを証明する**のである。

この構成を$1$行の飛躍もなくやり切るために必要な$3$つの道具――①多項式が$1$次式の積に分解し基礎体と根全体で生成される最小の拡大体（**分解体**）の逐次構成、②根が重複しないことを保証する**形式微分**、③素数標数で$p$乗が和を保つための二項係数可除性――を、次の補題 33.1 にまとめよう。なお繰り返しになるが、(3)で扱うのは二項定理からの純粋な恒等式$(x + y)^{p^m} = x^{p^m} + y^{p^m}$だけであり、これを「フロベニウス自己準同型」という写像の理論として扱うのは次章（<!--ch:frobenius-orbits-->[第34章](./ch34-frobenius-orbits.md)<!--/ch-->）の仕事である。

<a id="lem-33-1"></a>
> **補題 33.1（分解体の逐次構成・形式微分による単純根判定・素数標数の二項べき公式）**
> 1. **分解体の逐次構成**
>    任意の体$K$と任意の非定数多項式$f(X) \\in K[X]$（$n := \\deg f \\ge 1$）に対して、$K$を部分体として含む拡大体$L \\supseteq K$が存在し、$L[X]$において$f(X)$が$1$次式の積に完全分解される。すなわち$f$の最高次係数$c \\in K^\\times$と（重複を許す）元$\\alpha_1, \\dots, \\alpha_n \\in L$が存在して
>
>    $$
>    f(X) = c\\,(X - \\alpha_1)(X - \\alpha_2)\\cdots(X - \\alpha_n)
>    $$
>
>    が$L[X]$内で成り立つ。とくに、このような拡大体$L$の中で$K$と根全体$\\alpha_1, \\dots, \\alpha_n$を含む部分体すべての共通部分として定まる最小の部分体$K(\\alpha_1, \\dots, \\alpha_n) \\subseteq L$を$f$の$K$上の**分解体**（splitting field）という。
> 2. **形式微分と単純根判定**
>    体$L$上の多項式$f(X) = \\sum_{k=0}^n a_k X^k \\in L[X]$に対して、その**形式微分**（formal derivative）$f'(X) \\in L[X]$を
>
>    $$
>    f'(X) := \\sum_{k=1}^n (k\\cdot a_k) X^{k - 1}
>    $$
>
>    と定める（$k\\cdot a_k$は$a_k$の$k$個の和であり、定数多項式では$0$と定める）。このとき任意の$f, g \\in L[X]$と$c \\in L$に対して線形性$(cf + g)' = c f' + g'$および**ライプニッツ則**$(fg)' = f'g + fg'$が成り立つ。
>    さらに$\\alpha \\in L$に対し、$(X - \\alpha)^2 \\mid f(X) \\iff f(\\alpha) = 0 \\text{ かつ } f'(\\alpha) = 0$が成立する。とくに(1)のように$L[X]$内で$1$次式の積$f(X) = c\\prod_{j=1}^n (X - \\alpha_j)$に分解するとき、すべての根$\\alpha \\in L$（$f(\\alpha) = 0$）で$f'(\\alpha) \\ne 0$が成り立てば、$\\alpha_1, \\dots, \\alpha_n$は互いに相異なり（すべて重複度$1$の**単純根** simple root であり）、$f(X)$は$L$内に**ちょうど$n$個の相異なる根**を持つ。
> 3. **二項係数の素数可除性と$p^m$乗の加法性**
>    素数$p \\in \\mathcal{P}$と整数$1 \\le k \\le p - 1$に対して、二項係数$\\binom{p}{k} = \\frac{p!}{k!(p - k)!}$は$p$で割り切れる：$p \\mid \\binom{p}{k}$。
>    したがって標数$p = \\operatorname{char}(R)$の任意の可換環$R$において、すべての$x, y \\in R$およびすべての整数$m \\in \\mathbb{Z}_{\\ge 0}$に対して
>
>    $$
>    \\begin{aligned}
>    (x + y)^{p^m} &= x^{p^m} + y^{p^m}, \\\\
>    (-x)^{p^m} &= -x^{p^m}
>    \\end{aligned}
>    $$
>
>    が成り立つ。

**証明.** **(1)** 次数$n = \\deg f \\ge 1$に関する数学的帰納法で証明する。$n = 1$のときは$f(X) = c X + b = c(X + c^{-1}b)$（$c \\in K^\\times$）とすでに$K[X]$内で$1$次式に分解しているため、$L := K$ととればよい。

$n \\ge 2$とし、任意の体上の次数$n - 1$以下の非定数多項式に対して主張が成り立つと仮定する。<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)により、$f(X)$は$K[X]$においてモニック既約多項式$P(X) \\in K[X]$（$\\deg P \\ge 1$）を因子として持つ（すなわち$f(X) = P(X)h(X)$）。<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)により剰余環

$$
K_1 := K[Y]/(P(Y))
$$

は体であり、$K$を部分体として含み（定数埋め込み）、元$\\alpha_1 := Y + (P(Y)) \\in K_1$は$P(\\alpha_1) = 0$を満たす。したがって$K_1[X]$において$f(\\alpha_1) = P(\\alpha_1)h(\\alpha_1) = 0$となり、因数定理（<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)）から$K_1[X]$において

$$
f(X) = (X - \\alpha_1) g(X)
$$

と分解される。ここで$g \\in K_1[X]$の次数は$\\deg g = n - 1 \\ge 1$で最高次係数は$c$である。体$K_1$と次数$n - 1$の多項式$g \\in K_1[X]$に帰納法の仮定を適用すると、拡大体$L \\supseteq K_1$（よって$L \\supseteq K_1 \\supseteq K$）が存在し、$L[X]$内で$g(X) = c(X - \\alpha_2)\\cdots(X - \\alpha_n)$と分解される。これを代入すれば$L[X]$内で$f(X) = c(X - \\alpha_1)(X - \\alpha_2)\\cdots(X - \\alpha_n)$が得られる。ここで$K$と$\\alpha_1, \\dots, \\alpha_n$を含む$L$の部分体全体の族は$L$自身を元にもつため空でなく、そのような各部分体が$0_L, 1_L$を含み$L$の和・差・積および非零元の逆元$x^{-1} \\in L$について閉じていることから、それらすべての共通部分$K(\\alpha_1, \\dots, \\alpha_n)$もまた同じ演算で閉じた$L$の部分体となり、$K$と$\\alpha_1, \\dots, \\alpha_n$を含む最小の部分体を与える。しかも$c, \\alpha_1, \\dots, \\alpha_n \\in K(\\alpha_1, \\dots, \\alpha_n)$ゆえ上の$1$次式分解は$K(\\alpha_1, \\dots, \\alpha_n)[X]$内でも成り立ち、$f$の$K$上の分解体が得られる。

**(2)** 線形性$(cf + g)' = cf' + g'$は係数の和の定義と$k\\cdot(c a_k + b_k) = c(k\\cdot a_k) + (k\\cdot b_k)$から直ちに従う。ライプニッツ則は、まず単項式$f(X) = X^i,\\ g(X) = X^j$（$i, j \\ge 0$）で確かめる。$i = 0$のとき$(1 \\cdot X^j)' = (X^j)' = 0\\cdot X^j + 1\\cdot (X^j)'$、$j = 0$のときも同様である。$i, j \\ge 1$のときは$(X^i X^j)' = (X^{i+j})' = (i + j)X^{i + j - 1} = (i X^{i - 1})X^j + X^i (j X^{j - 1}) = (X^i)' X^j + X^i (X^j)'$が成り立つ。一般の$f = \\sum_{i=0}^n a_i X^i,\\ g = \\sum_{j=0}^m b_j X^j$に対しては、積の定義と微分の線形性から

$$
\\begin{aligned}
(fg)'
&= \\sum_{i=0}^n \\sum_{j=0}^m a_i b_j (X^{i+j})' \\\\
&= \\sum_{i=0}^n \\sum_{j=0}^m a_i b_j \\bigl((X^i)' X^j + X^i (X^j)'\\bigr) \\\\
&= f' g + f g'
\\end{aligned}
$$

として形式微分のライプニッツ則が得られる<!--mn:mn-33-2-->。

::: margin mn-33-2 | 標数$p$での注意点 | 形式微分のライプニッツ則
極限や連続性を一切使わず、純代数的な係数操作だけで微分法則$(fg)' = f'g + fg'$が任意の体（もちろん有限体上でも）で成り立ちます。ただし標数$p$の体では$(X^p)' = p X^{p-1} = 0$のように、定数でない多項式の形式微分が恒等的に$0$になる現象が起きます。この「通常の微分が標数$p$で消えてしまう」壁を乗り越えるために、後に<!--ch:hasse-derivatives-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)<!--/ch-->で**ハッセ微分作用素**$D^{(k)}$を導入することになります。
:::

次に$\\alpha \\in L$に対して$(X - \\alpha)^2 \\mid f(X) \\iff f(\\alpha) = f'(\\alpha) = 0$を確かめる。因数定理（$f(\\alpha) = 0 \\iff (X - \\alpha) \\mid f(X)$）より、どちらの主張にも$f(X) = (X - \\alpha)q_0(X)$（$q_0 \\in L[X]$）という分解が含まれる。この式にライプニッツ則を適用すると、$(X - \\alpha)' = 1_L$ゆえ

$$
f'(X) = q_0(X) + (X - \\alpha) q_0'(X)
$$

を得る。$X = \\alpha$を代入すれば$f'(\\alpha) = q_0(\\alpha)$である。よって$f'(\\alpha) = 0 \\iff q_0(\\alpha) = 0 \\iff (X - \\alpha) \\mid q_0(X) \\iff (X - \\alpha)^2 \\mid f(X)$が同値である。とくに$f(X) = c\\prod_{j=1}^n (X - \\alpha_j)$のとき、もしある$i \\ne j$で$\\alpha_i = \\alpha_j =: \\alpha$となったなら$(X - \\alpha)^2 \\mid f(X)$となって$f(\\alpha) = f'(\\alpha) = 0$が成り立たねばならない。したがってすべての根$\\alpha$で$f'(\\alpha) \\ne 0$ならば$\\alpha_1, \\dots, \\alpha_n$に重複は一切なく、$f(X)$は$L$内にちょうど$n$個の相異なる根を持つ。

**(3)** まず整数としての二項係数$\\binom{p}{k} = \\frac{p!}{k!(p - k)!}$（$1 \\le k \\le p - 1$）を考える。整理すると$k!(p - k)!\\binom{p}{k} = p!$であり、左辺は$p$を素因数に持つ右辺と等しいので$p \\mid k!(p - k)!\\binom{p}{k}$である。ここで$k!(p - k)!$は$1$以上$p - 1$以下の整数の積であり、素数$p$は$1 \\le j \\le p - 1$のどの整数も割り切らないから、<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref--> (2)（ユークリッドの補題）より$p \\nmid k!(p - k)!$である。再びユークリッドの補題を適用すれば、$p \\mid \\binom{p}{k}$が確定する。

次に標数$p = \\operatorname{char}(R)$の可換環$R$において、環準同型$\\iota(n) = n\\cdot 1_R$は$\\iota(p) = 0_R$を満たす。可換環$R$の任意の$2$元$x, y$と任意の$n \\in \\mathbb{N}$に対して二項定理

$$
(x + y)^n = \\sum_{k=0}^n \\binom{n}{k} x^{n - k} y^k
$$

が成り立つことは、パスカルの恒等式$\\binom{n}{k - 1} + \\binom{n}{k} = \\binom{n + 1}{k}$を用いた$n$に関する数学的帰納法によって整数環$\\mathbb{Z}$とまったく同じ計算で確かめられる（ここで係数$\\binom{n}{k}$は$R$における$\\iota\\bigl(\\binom{n}{k}\\bigr)$倍を意味する）。$n = p$のとき、$1 \\le k \\le p - 1$の中間項の係数$\\binom{p}{k}$はすべて$p$の倍数であるため、$R$の中で$\\iota\\bigl(\\binom{p}{k}\\bigr) = 0_R$となって消滅し、両端の$k = 0,\\ k = p$だけが残る：

$$
(x + y)^p = x^p + y^p.
$$

さらに任意の非負整数$m \\in \\mathbb{Z}_{\\ge 0}$に対して$(x + y)^{p^m} = x^{p^m} + y^{p^m}$が成り立つことを$m$に関する帰納法で示す。$m = 0$のときは$(x + y)^1 = x^1 + y^1$で明らかである。ある$m \\ge 0$で成立すると仮定すると、$p^{m+1} = (p^m) \\cdot p$と指数法則より

$$
\\begin{aligned}
(x + y)^{p^{m+1}}
&= \\bigl((x + y)^{p^m}\\bigr)^p \\\\
&= (x^{p^m} + y^{p^m})^p \\\\
&= (x^{p^m})^p + (y^{p^m})^p = x^{p^{m+1}} + y^{p^{m+1}}
\\end{aligned}
$$

となり、すべての$m \\in \\mathbb{Z}_{\\ge 0}$で成立する。最後に$(-x)^{p^m} = (-1_R)^{p^m} x^{p^m}$について、$p = 2$のときは標数$2$より$1_R + 1_R = 0_R$すなわち$-1_R = 1_R$ゆえ$(-1_R)^{2^m} = 1_R = -1_R$であり、奇素数$p \\ge 3$のときはすべての$m \\ge 0$で$p^m$が奇数ゆえ$(-1_R)^{p^m} = -1_R$である。したがって常に$(-x)^{p^m} = -x^{p^m}$が成り立つ。$\\blacksquare$

これで分解体・形式微分・$p^m$乗の加法性という$3$つの道具が揃った。次節では、一意性の構成にも直結する**乗法群$F^\\times$の巡回性**を証明する。

---

<a id="sec-33-2"></a>
## §33.2 乗法群の巡回性

::: prereq
### 整数のベズーの等式 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->
整数$k, d$の最大公約数$g = \\gcd(k, d)$を表すベズーの等式$ku + dv = g$。

### 多項式の根の個数上界 | <!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->
体上の$d$次非零多項式$X^d - 1_F$が持つ根は高々$d$個であること。

### 有限体上の$a^{q - 1} = 1_F$ | <!--ref:finite-fields#prop-33-1|§{n}.1 命題 {n}.1-->[§33.1 命題 33.1](#prop-33-1)<!--/ref-->
位数$q = \\#F$の有限体$F$のすべての非零元$a \\in F^\\times$が$a^{q - 1} = 1_F$を満たすこと。
:::

ここでいったん、多項式$X^{p^r} - X$へ進む前に、もう$1$つの主役である**乗法群$F^\\times$の巡回性**を先に手に入れておこう。

実例で感覚を掴むため、$\\mathbb{F}_4$と$9$元体$\\mathbb{F}_9$の掛け算を見比べてみよう。$\\mathbb{F}_4 = \\mathbb{F}_2[T]/(T^2 + T + 1)$では、体を生成する根$\\alpha$のべき乗を計算すると$\\alpha^1 = \\alpha,\\ \\alpha^2 = \\alpha + 1,\\ \\alpha^3 = 1$となり、$\\alpha$のべき乗だけで非零元$3$個すべてが一巡した。ところが$\\mathbb{F}_3 = \\{0, 1, 2\\}$上の既約多項式$T^2 + 1$（$0, 1, 2$を代入すると$1, 2, 2 \\ne 0$）で作った$9$元体$\\mathbb{F}_9 := \\mathbb{F}_3[T]/(T^2 + 1)$（$\\omega := T + (T^2 + 1),\\ \\omega^2 = -1 = 2$）では事情が違う。$\\omega$は加法も使って体全体$\\mathbb{F}_9 = \\{a + b\\omega : a, b \\in \\mathbb{F}_3\\}$を生成するにもかかわらず、掛け算だけを繰り返すと$\\omega^1 = \\omega,\\ \\omega^2 = 2,\\ \\omega^3 = 2\\omega,\\ \\omega^4 = 1$とわずか$4$歩で$1$に戻ってしまい、非零元$8$個の半分しか巡れない（一方、$1 + \\omega$を選べば$2$乗が$2\\omega$、$4$乗が$2 \\ne 1$、$8$乗で初めて$1$となり全$8$個を一巡する）。さらに体でない環$\\mathbb{Z}/8\\mathbb{Z}$の単元群$\\{\\overline{1}, \\overline{3}, \\overline{5}, \\overline{7}\\}$では、$\\overline{1}^2 = \\overline{3}^2 = \\overline{5}^2 = \\overline{7}^2 = \\overline{1}$となって$1$個の元のべき乗で全体を作ることはそもそも不可能である。

では、**有限体$F$でさえあれば、加法と乗法で体を生成する元と乗法群$F^\\times$を生成する元は一般には別であっても、非零元全体$F^\\times$を$1$個の元のべき乗だけで巡り尽くす元が必ず存在するのだろうか**。この巡回性は存在や一意性を仮定せずに任意の有限体$F$に対して証明でき、しかも一意性（同型写像の構成）と任意次数の既約多項式の存在の両方で決定的な役割を果たす！

少しだけ基本用語を整理しよう。要素数$N := q - 1$の有限体非零元群$F^\\times$の元$x \\in F^\\times$をとる。$x^0 := 1_F,\\ x^1, x^2, \\dots, x^N$という$N + 1$個のべき乗はいずれも$F^\\times$に属するため、鳩の巣原理によって必ずどこかで一致$x^i = x^j$（$0 \\le i < j \\le N$）が起き、両辺に$x^{-i}$を掛けて$x^{j - i} = 1_F$となる正整数$j - i \\in \\mathbb{N}$が存在する。そこで$x^d = 1_F$を満たす**最小の正整数**$d \\in \\mathbb{N}$を、元$x$の乗法群$F^\\times$における**乗法位数**（multiplicative order、あるいは単に位数）と呼んで$\\operatorname{ord}_{F^\\times}(x)$（文脈が明らかなときは$\\operatorname{ord}(x)$）と記す<!--mn:mn-33-3-->。元$g \\in F^\\times$のべき乗全体$\\langle g \\rangle := \\{g^k : k \\in \\mathbb{Z}\\}$が$F^\\times$全体に一致するとき、$F^\\times$は$g$によって生成される**巡回群**（cyclic group）であるといい、$g$を$F^\\times$の**原始元**（primitive element、素体$\\mathbb{F}_p$では**原始根** primitive root）という。

::: margin mn-33-3 | 記号の区別 | 元$x$の乗法群$F^\\times$における乗法位数
<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->では有理型関数$f$の点$a$における零点・極の位数を$\\operatorname{ord}_a(f)$と書きましたが、本章の$\\operatorname{ord}_{F^\\times}(x)$（文脈固定時は$\\operatorname{ord}(x)$）は有限乗法群の元$x$に対して$x^d = 1$となる最小の正整数$d$を表す別概念です。また、各約数$d$に対して位数$d$の元の個数を数える記号には、<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->以来のチェビシェフ関数$\\psi(x)$との衝突を避けるため$N_{F^\\times}(d)$を用います。
:::

<a id="lem-33-2"></a>
> **補題 33.2（任意の有限体$F$における乗法群$F^\\times$の巡回性）**
> 位数$q = \\#F$の任意の有限体$F$について、その乗法群$F^\\times$（要素数$q - 1$）は次の性質を満たす。
>
> 1. **位数の整除性とべき乗の位数**
>    任意の$x \\in F^\\times$の乗法位数$d := \\operatorname{ord}_{F^\\times}(x)$について、整数$m \\in \\mathbb{Z}$が$x^m = 1_F$を満たすことと$d \\mid m$は同値である（とくに<!--ref:finite-fields#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref--> (3)より$x^{q - 1} = 1_F$ゆえ$d \\mid (q - 1)$である）。また$1_F, x, x^2, \\dots, x^{d - 1}$はすべて相異なる$d$個の元からなり、任意の整数$k \\in \\mathbb{Z}$に対して
>
>    $$
>    \\operatorname{ord}_{F^\\times}(x^k) = \\frac{d}{\\gcd(k, d)}
>    $$
>
>    が成り立つ（$\\gcd(0, d) := d$と約束する）。とくに$\\operatorname{ord}_{F^\\times}(x^k) = d \\iff \\gcd(k, d) = 1$である。
> 2. **位数$d$の元の個数公式と巡回性**
>    $q - 1$の各正の約数$d \\mid (q - 1)$に対して、$F^\\times$内でちょうど乗法位数$d$を持つ元の個数を
>
>    $$
>    N_{F^\\times}(d) := \\#\\bigl\\{x \\in F^\\times : \\operatorname{ord}_{F^\\times}(x) = d\\bigr\\}
>    $$
>
>    とおくとき、オイラーのトーシェント関数$\\varphi(d) := \\#\\{1 \\le k \\le d : \\gcd(k, d) = 1\\}$を用いて
>
>    $$
>    N_{F^\\times}(d) = \\varphi(d) \\qquad \\bigl(\\forall d \\mid (q - 1)\\bigr)
>    $$
>
>    が成り立つ。とくに$d = q - 1$ととれば$N_{F^\\times}(q - 1) = \\varphi(q - 1) \\ge 1$であるから、**$F^\\times$は位数$q - 1$の巡回群であり、ちょうど$\\varphi(q - 1)$個の原始元を持つ**。

**証明.** **(1)** 整数$m \\in \\mathbb{Z}$を$d$で割って$m = q_0 d + r_0$（$0 \\le r_0 < d$）と書く。すると$x^m = (x^d)^{q_0} x^{r_0} = 1_F^{q_0} x^{r_0} = x^{r_0}$である。もし$d \\mid m$なら$r_0 = 0$ゆえ$x^m = 1_F$であり、逆に$x^m = 1_F$なら$x^{r_0} = 1_F$となる。ここで$1 \\le r_0 < d$だと$d$が$x^t = 1_F$となる最小の正整数であることに反するため$r_0 = 0$、すなわち$d \\mid m$である。とくに<!--ref:finite-fields#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref--> (3)より$x^{q - 1} = 1_F$ゆえ$d \\mid (q - 1)$である。また$0 \\le i < j \\le d - 1$で$x^i = x^j$となれば$x^{j - i} = 1_F$かつ$1 \\le j - i < d$となり$d$の最小性に反するため、$1_F, x, \\dots, x^{d - 1}$は相異なる$d$個の元からなる（さらに$x^m = x^{r_0}$ゆえ$\\langle x\\rangle = \\{1_F, x, \\dots, x^{d-1}\\}$、つまり$\\#\\langle x\\rangle = d$である）。

次に$k \\in \\mathbb{Z}$と$g := \\gcd(k, d)$（$k = 0$なら$g = d$、以下$k \\ne 0$も含めて扱う）に対して$m' := \\operatorname{ord}_{F^\\times}(x^k)$とおく。まず$(x^k)^{d/g} = (x^d)^{k/g} = 1_F^{k/g} = 1_F$であるから、いま示した整除性により$m' \\mid \\frac{d}{g}$である。逆に$1_F = (x^k)^{m'} = x^{k m'}$より$d \\mid k m'$、すなわちある整数$t$で$k m' = d t$となる。両辺を$g = \\gcd(k, d)$で割ると$\\frac{k}{g} m' = \\frac{d}{g} t$を得る。ここで<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref--> (1)のベズーの等式より$k u + d v = g$を満たす整数$u, v \\in \\mathbb{Z}$が存在し、両辺を$g$で割ると$\\frac{k}{g} u + \\frac{d}{g} v = 1$を得る。この両辺に$m'$を掛けて$\\frac{k}{g} m' = \\frac{d}{g} t$を代入すると

$$
m' = \\left(\\frac{k}{g} m'\\right) u + \\frac{d}{g} m' v = \\frac{d}{g}(t u + m' v)
$$

となるため、$\\frac{d}{g}$の素数性を仮定せずに$\\frac{d}{g} \\mid m'$が直ちに従う。正整数同士の相互整除より$m' = \\frac{d}{g} = \\frac{d}{\\gcd(k, d)}$が証明された（$k = 0$のときも$m' = \\operatorname{ord}(1_F) = 1 = d/d$で成立する）。

**(2)** まず任意の正整数$N \\in \\mathbb{N}$に対して$\\sum_{d \\mid N} \\varphi(d) = N$（<!--ex:arithmetic-abel#exr-2-1|第{n}章 問題 {n}.1-->[第2章 問題 2.1](../exercises/ex02.md#exr-2-1)<!--/ex--> (1)）が成り立つことを本編内で確かめておく。$1 \\le a \\le N$の各整数$a$を$g := \\gcd(a, N)$（$N$の正の約数）ごとに分類すると、$a = gb$（$1 \\le b \\le N/g$）において$\\gcd(gb, N) = g \\iff \\gcd(b, N/g) = 1$が成り立つ（実際、$g$で割った最大公約数のベズー等式による）。ゆえに$\\gcd(a, N) = g$を満たす$a$はちょうど$\\varphi(N/g)$個あり、$d := N/g$も$N$の正の約数をくまなく動くため

$$
N = \\sum_{g \\mid N} \\varphi\\left(\\frac{N}{g}\\right) = \\sum_{d \\mid N} \\varphi(d)
$$

が成り立つ。

さて$N := q - 1$とおき、任意の正の約数$d \\mid N$に対して**$N_{F^\\times}(d) \\le \\varphi(d)$**となることを証明しよう<!--mn:mn-33-4-->。もし$N_{F^\\times}(d) = 0$ならば$\\varphi(d) \\ge 1 > 0$ゆえ不等式$N_{F^\\times}(d) \\le \\varphi(d)$は自明に成り立つ。そこで$N_{F^\\times}(d) \\ge 1$とし、$\\operatorname{ord}_{F^\\times}(x) = d$を満たす元$x \\in F^\\times$を$1$つ固定する。(1)より$1_F, x, x^2, \\dots, x^{d - 1}$は相異なる$d$個の元であり、しかも各$0 \\le k \\le d - 1$に対して$(x^k)^d = (x^d)^k = 1_F^k = 1_F$を満たす。したがって多項式$X^d - 1_F \\in F[X]$は$F$内にすでに相異なる$d$個の根$1_F, x, \\dots, x^{d - 1}$を持っている。

::: margin mn-33-4 | 証明の心臓部 | $N_{F^\\times}(d) \\le \\varphi(d)$となることを証明しよう
ここでは$F^\\times$が可換群であるだけでなく、「**体$F$の部分集合である**」という事実を決定的に使います。実際、体ではない環$\\mathbb{Z}/8\\mathbb{Z}$の単元群$(\\mathbb{Z}/8\\mathbb{Z})^\\times = \\{\\overline{1}, \\overline{3}, \\overline{5}, \\overline{7}\\}$で考えると、$d = 2$に対して$X^2 - \\overline{1}$の根が$4$個（$\\overline{1}$のほかに位数$2$の元が$\\overline{3}, \\overline{5}, \\overline{7}$の$3$個）現れて$N(2) = 3 > \\varphi(2) = 1$となり、巡回群になりません。体の中では$X^d - 1$の根が高々$d$個に限られるため、位数$d$の元が$1$つの巡回部分群$\\langle x\\rangle$の外に漏れ出す余地がないのです。
:::

ところが<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)により、体$F$上で$d$次多項式$X^d - 1_F$は$F$内に**高々$d$個の根しか持ち得ない**！ 一方、$F^\\times$の元のうち乗法位数$d$を持つ任意の元$y$は$y^d = 1_F$を満たすから、$X^d - 1_F$の根でなければならない。よって乗法位数$d$の元はすべて集合$\\langle x\\rangle = \\{1_F, x, \\dots, x^{d - 1}\\}$の中に収まっている。そして(1)より$x^k$（$0 \\le k \\le d - 1$、あるいは$1 \\le k \\le d$と添字をずらしても同じ）が乗法位数$d$を持つための必要十分条件は$\\gcd(k, d) = 1$であるから、$N_{F^\\times}(d)$はちょうど$\\#\\{1 \\le k \\le d : \\gcd(k, d) = 1\\} = \\varphi(d)$に等しい！

以上により、すべての正の約数$d \\mid (q - 1)$について$N_{F^\\times}(d) \\le \\varphi(d)$（$N_{F^\\times}(d) \\ge 1$なら等号、$0$なら厳密に$<$）が成り立つことが分かった。ところが$F^\\times$の各元は必ず(1)により$q - 1$のただ$1$つの正の約数$d$を乗法位数として持つため、元の個数を位数ごとに足し上げると

$$
\\sum_{d \\mid (q - 1)} N_{F^\\times}(d) = \\#F^\\times = q - 1 = \\sum_{d \\mid (q - 1)} \\varphi(d)
$$

となる。非負の差$\\varphi(d) - N_{F^\\times}(d) \\ge 0$の総和が$0$であるから、**すべての正の約数$d \\mid (q - 1)$に対して等号$N_{F^\\times}(d) = \\varphi(d)$が成り立たねばならない**！ とくに$d = q - 1$では$N_{F^\\times}(q - 1) = \\varphi(q - 1) \\ge 1$であり（$\\gcd(1, q - 1) = 1$ゆえ常に$\\varphi(q - 1) \\ge 1$）、少なくとも$1$つの元$g \\in F^\\times$が$\\operatorname{ord}_{F^\\times}(g) = q - 1$を満たす。このとき$\\langle g\\rangle = \\{1_F, g, \\dots, g^{q - 2}\\} \\subseteq F^\\times$は相異なる$q - 1$個の元からなり、$\\#F^\\times = q - 1$と一致するため$F^\\times = \\langle g\\rangle$、すなわち$F^\\times$は巡回群である。$\\blacksquare$

これで任意の有限体の乗法群が巡回群であることが確立した。ここで一区切り置くこともできる。次節<!--ref:finite-fields#sec-33-3|§{n}.3-->[§33.3](#sec-33-3)<!--/ref-->を再開するときに必要なのは、①$X^q - X$の分解体における$(X^q - X)' = -1 \\ne 0$と$(x + y)^q = x^q + y^q$（<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref-->）、②任意の有限体$F$の乗法群が$1$個の原始元$\\gamma$で生成されること（<!--ref:finite-fields#lem-33-2|補題 {n}.2-->[補題 33.2](#lem-33-2)<!--/ref-->）の$2$点だけである。いよいよ次節ではこれらを結合し、有限体の存在・一意性・既約多項式の存在を一気に証明する。

---

<a id="sec-33-3"></a>
## §33.3 有限体の存在と一意性

::: prereq
### 準同型定理・根の個数上界・単項生成元と剰余体 | <!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->
環の準同型定理、多項式の根の個数上界、$\\mathbb{F}[T]$の非零イデアルがただ$1$つのモニック生成元を持つこと、および既約多項式$P$による剰余体$\\mathbb{F}[T]/(P(T))$の要素数公式。

### 有限体の標数・分解体・形式微分・$p^m$乗公式 | <!--ref:finite-fields#prop-33-1|§{n}.1 命題 {n}.1-->[§33.1 命題 33.1](#prop-33-1)<!--/ref-->・<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref-->
有限体が素体$\\mathbb{F}_p$を含むこと、$X^q - X$の分解、および分解体・形式微分による単純根判定・$(x + y)^{p^m} = x^{p^m} + y^{p^m}$。

### 乗法群の巡回性 | <!--ref:finite-fields#lem-33-2|§{n}.2 補題 {n}.2-->[§33.2 補題 33.2](#lem-33-2)<!--/ref-->
位数$q = \\#F$の任意の有限体$F$において乗法群$F^\\times$が巡回群であり、各約数$d \\mid (q - 1)$に対し位数$d$の元がちょうど$\\varphi(d)$個存在すること。
:::

いよいよ本章の頂点である主定理に辿り着いた！ 命題 33.1、補題 33.1、補題 33.2 を1つに結び合わせることで、有限体$\\mathbb{F}_q$の**存在**・**同型を除く一意性**・**乗法群の巡回性と最小多項式表示**・**任意次数の既約多項式の存在**という$4$本の柱が、一切の循環なく同時に立ち上がる。

<a id="thm-33-1"></a>
> **定理 33.1（有限体$\\mathbb{F}_q$の存在・同型を除く一意性・乗法群の巡回性と任意次数の既約多項式の存在）**
> 1. **有限体の存在（素体上および任意の有限体上の拡大）**
>    任意の素数$p \\in \\mathcal{P}$と任意の正整数$r \\in \\mathbb{N}$に対して、要素数$q = p^r$の体が存在する。
>    より一般に、要素数$q = p^r$の任意の有限体$K$と任意の正整数$n \\in \\mathbb{N}$に対して、$K$を部分体として含む要素数$q^n$の拡大体$E_n \\supseteq K$が存在する。
> 2. **乗法群の巡回性と原始元の最小多項式表示**
>    要素数$q = p^r$の任意の有限体$F$について、その乗法群$F^\\times$は位数$q - 1$の巡回群である（原始元はちょうど$\\varphi(q - 1)$個存在する）。
>    さらに任意の原始元$\\gamma \\in F^\\times$（$F^\\times = \\langle\\gamma\\rangle$）をとると、代入環準同型$\\mathrm{ev}_\\gamma\\colon \\mathbb{F}_p[T] \\to F$（$f(T) \\mapsto f(\\gamma)$）は全射であり、その核$\\ker(\\mathrm{ev}_\\gamma) = (P(T))$の一意なモニック生成元$P(T) \\in \\mathbb{F}_p[T]$は次数$r$の既約多項式であって$P(T) \\mid (T^q - T)$を満たし、誘導写像
>
>    $$
>    \\begin{aligned}
>    \\overline{\\mathrm{ev}}_\\gamma\\colon \\mathbb{F}_p[T]/(P(T)) &\\xrightarrow{\\sim} F, \\\\
>    f(T) + (P(T)) &\\mapsto f(\\gamma)
>    \\end{aligned}
>    $$
>
>    は体同型を与える。
> 3. **同型を除く一意性**
>    同じ要素数$q = p^r$を持つ任意の$2$つの有限体$F_1, F_2$は互いに同型である：$F_1 \\cong F_2$。したがって各素数べき$q = p^r$に対して要素数$q$の有限体は同型を除きただ$1$つ定まり、これを**$\\mathbb{F}_q$**と記す。
> 4. **任意次数の既約多項式の存在**
>    任意の有限体$\\mathbb{F}_q$（$q = p^r$）と任意の正整数$n \\in \\mathbb{N}$に対して、$\\mathbb{F}_q[T]$には次数$n$のモニック既約多項式が少なくとも$1$つ存在する。

**証明.** **(1)** *ここでの目標は、次数$r$の既約多項式の存在をまだ仮定せずに、$X^q - X$の分解体$L$の中からちょうど$q = p^r$個の元をもつ部分体$E$を切り出すことである。*

まず素数$p \\in \\mathcal{P}$と$r \\in \\mathbb{N}$を固定し、$q := p^r$とおく。素体$\\mathbb{F}_p$上の多項式$F(X) := X^q - X \\in \\mathbb{F}_p[X]$を考える。<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref--> (1)を$K = \\mathbb{F}_p$と$F(X)$に適用すると、拡大体$L \\supseteq \\mathbb{F}_p$が存在して、$L[X]$において$F(X)$は$1$次式の積に完全分解される。この$L$の標数は$\\mathbb{F}_p \\subseteq L$より$\\operatorname{char}(L) = p$である。ここで$F(X)$の形式微分を$L[X]$で計算すると、$q = p^r$は$p$の倍数（$p^r\\cdot 1_L = 0_L$）であるから、

$$
F'(X) = q\\cdot X^{q - 1} - 1_L = -1_L \\ne 0_L
$$

となり、$F'(X)$は定数$-1_L$であって零にはならない<!--mn:mn-33-5-->。よって<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref--> (2)より$F(X) = X^q - X$の根はすべて単純根であり、$L$内に**ちょうど$q = p^r$個の相異なる根**を持つ。

::: margin mn-33-5 | 証明の仕掛け | 定数$-1_L$であって零にはならない
多項式$X^{p^r} - X$では、先頭の項$X^{p^r}$が標数$p$の微分で丸ごと消えて定数$-1$だけが残るため、$F(X)$と$F'(X)$が共通根を持つ余地がありません。その結果、分解体$L$の中で$p^r$個の根が$1$つも重ならずに並ぶ（根の単純性）ことが保証されます。
:::

そこで根の集合

$$
E := \\{x \\in L : x^q = x\\}
$$

とおくと、$\\#E = p^r$である。

次に$E$が$L$の部分体になること（根の閉性）を確かめる。$0_L^q = 0_L$かつ$1_L^q = 1_L$ゆえ$0_L, 1_L \\in E$である。任意の$x, y \\in E$（すなわち$x^q = x$かつ$y^q = y$）をとると、$\\operatorname{char}(L) = p$と$q = p^r$に対して<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref--> (3)を適用すれば、

$$
\\begin{aligned}
(x + y)^q &= x^q + y^q = x + y, \\\\
(-x)^q &= -x^q = -x, \\\\
(xy)^q &= x^q y^q = xy
\\end{aligned}
$$

が成り立つため、$x + y,\\ -x,\\ x - y = x + (-y),\\ xy$はすべて$E$に属する。さらに$x \\in E \\setminus \\{0_L\\}$ならば$L$内の逆元$x^{-1} \\in L^\\times$について$(x^{-1})^q = (x^q)^{-1} = x^{-1}$となるから$x^{-1} \\in E$である。こうして$E$は$L$の部分体であり、とくに体であって$\\#E = q = p^r$を満たす！ なお$L$として$F(X)$の$\\mathbb{F}_p$上の分解体をとっておけば、$E$は素体$\\mathbb{F}_p$と$F(X)$の根全体を含む$L$の部分体であるから、その最小性により$E = L$となる。

後半の一般化もまったく同様である。要素数$q = p^r$の有限体$K$と$n \\in \\mathbb{N}$をとり、$K[X]$内の多項式$G(X) := X^{q^n} - X$の分解体$L_n \\supseteq K$（<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref--> (1)）をとる。$K \\subseteq L_n$ゆえ$\\operatorname{char}(L_n) = p$であり、$q^n = p^{rn}$は$p$の倍数なので$G'(X) = -1_{L_n} \\ne 0_{L_n}$、したがって根集合$E_n := \\{x \\in L_n : x^{q^n} = x\\}$はちょうど$q^n$個の元からなり、$p^{rn}$乗の加法性と逆元閉性（<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref--> (3)）から$L_n$の部分体になる。最後に$K \\subseteq E_n$を確かめよう：<!--ref:finite-fields#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref--> (3)よりすべての$a \\in K$で$a^q = a$が成り立つから、$k \\in \\mathbb{N}$に関する帰納法で$a^{q^k} = (a^{q^{k-1}})^q = a^q = a$、とくに$k = n$で$a^{q^n} = a$となる。ゆえに$K \\subseteq E_n$であり、$E_n$は$K$を部分体として含む要素数$q^n$の拡大体である。

こうして分解体の根集合として位数$q = p^r$の有限体が少なくとも$1$つ存在することは確定したが、同じ位数$q$を持つ任意の有限体がすべて互いに同型になることを示すには、乗法群の原始元を手がかりに各有限体をどのような標準形へ表せばよいだろうか。

**(2)** *ここでの目標は、要素数$q = p^r$の任意の有限体$F$を、原始元$\\gamma \\in F^\\times$への代入写像によって$1$本の$r$次既約多項式の剰余体$\\mathbb{F}_p[T]/(P(T))$として表すことである。*

要素数$q = p^r$の任意の有限体$F$に対して、<!--ref:finite-fields#lem-33-2|補題 {n}.2-->[補題 33.2](#lem-33-2)<!--/ref--> (2)より$F^\\times$は位数$q - 1$の巡回群であり、原始元はちょうど$\\varphi(q - 1)$個存在する。また<!--ref:finite-fields#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref--> (2)より$F$は素体$\\mathbb{F}_p$を部分体として含むから、任意の原始元$\\gamma \\in F^\\times$をとって代入環準同型

$$
\\begin{aligned}
\\mathrm{ev}_\\gamma\\colon \\mathbb{F}_p[T] &\\to F, \\\\
\\mathrm{ev}_\\gamma\\bigl(f(T)\\bigr) &:= f(\\gamma)
\\end{aligned}
$$

を考えることができる。$F^\\times = \\langle\\gamma\\rangle = \\{1_F, \\gamma, \\dots, \\gamma^{q - 2}\\}$であり、$0_F = \\mathrm{ev}_\\gamma(0),\\ \\gamma^k = \\mathrm{ev}_\\gamma(T^k)$であるから、$\\mathrm{ev}_\\gamma$は**全射**である。

したがって環の準同型定理（<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)）により、$\\ker(\\mathrm{ev}_\\gamma)$は$\\mathbb{F}_p[T]$のイデアルであり、$\\mathbb{F}_p[T]/\\ker(\\mathrm{ev}_\\gamma) \\cong F$となる。$\\mathbb{F}_p[T]$は無限集合で$F$は有限集合ゆえ$\\ker(\\mathrm{ev}_\\gamma) \\ne (0)$であり、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)によって$\\ker(\\mathrm{ev}_\\gamma) = (P(T))$となるただ$1$つのモニック多項式$P(T) \\in \\mathbb{F}_p[T]$（$1_F \\ne 0_F$ゆえ$\\deg P \\ge 1$）が存在する。商環$\\mathbb{F}_p[T]/(P(T)) \\cong F$が体であることから<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)によって$P(T)$は$\\mathbb{F}_p[T]$の**既約多項式**であり、さらに両側の要素数を比較すると<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)より$p^{\\deg P} = \\#\\bigl(\\mathbb{F}_p[T]/(P(T))\\bigr) = \\#F = p^r$ゆえ**$\\deg P = r$**が確定する。最後に<!--ref:finite-fields#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref--> (3)から$\\gamma^q - \\gamma = 0_F$すなわち$T^q - T \\in \\ker(\\mathrm{ev}_\\gamma) = (P(T))$であるから、$P(T) \\mid (T^q - T)$が成り立つ。

**(3)** *ここでの目標は、(2)で$F_1 \\cong \\mathbb{F}_p[T]/(P(T))$を表すのに使った同じ既約多項式$P(T)$の根$\\beta$が、もう一方の体$F_2$の中にも少なくとも$1$つ存在することを根の個数比較で示し、同型$F_1 \\xrightarrow{\\sim} F_2$を結ぶことである。*

同じ要素数$q = p^r$を持つ$2$つの有限体$F_1, F_2$を任意にとる。まず(2)を$F_1$に適用し、$F_1^\\times$の原始元$\\gamma \\in F_1^\\times$をとることで、次数$r$のモニック既約多項式$P(T) \\in \\mathbb{F}_p[T]$であって$\\overline{\\mathrm{ev}}_\\gamma\\colon \\mathbb{F}_p[T]/(P(T)) \\xrightarrow{\\sim} F_1$かつ$P(T) \\mid (T^q - T)$を満たすものを得る。すなわち$\\mathbb{F}_p[T]$内で

$$
T^q - T = P(T) Q(T) \\qquad \\bigl(Q(T) \\in \\mathbb{F}_p[T],\\ \\deg Q = q - r\\bigr)
$$

が成り立つ。一方、<!--ref:finite-fields#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref--> (2)より$F_2$もまた素体$\\mathbb{F}_p$を部分体として含むため、上の多項式等式は$F_2[T]$内の等式としてもそのまま成立する。

ここで<!--ref:finite-fields#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref--> (3)を$F_2$に適用すると、$F_2$の**すべての元$b \\in F_2$**（全部で$q$個！）が$b^q - b = 0$、すなわち$P(b)Q(b) = 0$を満たす。他方、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より次数$q - r$の非零多項式$Q(T)$は体$F_2$内に高々$q - r$個の根しか持てない。$r \\ge 1$ゆえ$q > q - r$であるから、$Q(\\beta) \\ne 0$となる元をとれば、積$P(\\beta)Q(\\beta) = 0$なので整域性より**$P(\\beta) = 0$を満たす元$\\beta \\in F_2$が少なくとも$1$つ存在する**<!--mn:mn-33-6-->（実は$Q$の根が$F_2$内に高々$q - r$個しかないため$P$の根が少なくとも$r$個あり、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)の次数上界から高々$r$個でもあるのでちょうど$r$個存在する）。

::: margin mn-33-6 | 証明の核心 | $P(\\beta) = 0$を満たす元$\\beta \\in F_2$が少なくとも$1$つ存在する
この段階で$F_2$に「$P(T)$の根$\\beta$が見つかる」ことこそが、$F_1$と$F_2$を繋ぐ橋です。$P$は既約なので単項イデアル$(P(T))$は極大イデアルであり、$P(\\beta) = 0$を満たす代入準同型$\\mathrm{ev}_\\beta\\colon \\mathbb{F}_p[T] \\to F_2$の核は$(P(T))$を含む真イデアルとして$(P(T))$そのものに一致せざるを得ません。こうして$F_1 \\cong \\mathbb{F}_p[T]/(P(T))$のコピーが$F_2$の中へ単射に埋め込まれ、有限要素数$q = q$の比較だけで同型が完成します。
:::

そこでこの$\\beta \\in F_2$を用いて代入環準同型$\\mathrm{ev}_\\beta\\colon \\mathbb{F}_p[T] \\to F_2$（$f(T) \\mapsto f(\\beta)$）を作る。$P(\\beta) = 0$ゆえ$(P(T)) \\subseteq \\ker(\\mathrm{ev}_\\beta)$であり、また$\\mathrm{ev}_\\beta(1) = 1_{F_2} \\ne 0_{F_2}$ゆえ$\\ker(\\mathrm{ev}_\\beta) \\ne \\mathbb{F}_p[T]$である。ところが$P(T)$は既約多項式なので、<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)により$(P(T))$は$\\mathbb{F}_p[T]$の**極大イデアル**である！ したがって極大性の定義そのものから$\\ker(\\mathrm{ev}_\\beta) = (P(T))$が強制される。

ゆえに準同型定理（<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)）によって、誘導写像

$$
\\begin{aligned}
\\overline{\\mathrm{ev}}_\\beta\\colon \\mathbb{F}_p[T]/(P(T)) &\\to F_2, \\\\
f(T) + (P(T)) &\\mapsto f(\\beta)
\\end{aligned}
$$

は**単射**な環準同型になる。しかも始域$\\mathbb{F}_p[T]/(P(T))$の要素数は$p^{\\deg P} = p^r = q$であり、終域$F_2$の要素数もまた$q$であるから、同じ有限個数の集合間の単射として$\\overline{\\mathrm{ev}}_\\beta$は自動的に全単射（体同型）になる！ したがって合成$\\overline{\\mathrm{ev}}_\\beta \\circ (\\overline{\\mathrm{ev}}_\\gamma)^{-1}\\colon F_1 \\xrightarrow{\\sim} F_2$は体同型であり、同じ位数$q$の有限体は同型を除きただ$1$通りに決まる。

**(4)** *ここでの目標は、(1)で存在を確定させた要素数$q^n$の拡大体$E_n \\supseteq \\mathbb{F}_q$に原始元をとり、指定した任意の次数$n$のモニック既約多項式$P_n(T) \\in \\mathbb{F}_q[T]$を逆向きに取り出すことである。*

任意の有限体$\\mathbb{F}_q$（$q = p^r$）と任意の正整数$n \\in \\mathbb{N}$を固定する。(1)の後半により、$\\mathbb{F}_q$を部分体として含む要素数$q^n$の拡大体$E_n \\supseteq \\mathbb{F}_q$が存在する。<!--ref:finite-fields#lem-33-2|補題 {n}.2-->[補題 33.2](#lem-33-2)<!--/ref--> (2)を有限体$E_n$に適用すると、乗法群$E_n^\\times$は巡回群であるから原始元$\\eta \\in E_n^\\times$（$E_n^\\times = \\langle\\eta\\rangle$）がとれる。そこで今度は基礎体を$\\mathbb{F}_q$とする代入環準同型

$$
\\begin{aligned}
\\mathrm{ev}_\\eta\\colon \\mathbb{F}_q[T] &\\to E_n, \\\\
\\mathrm{ev}_\\eta\\bigl(f(T)\\bigr) &:= f(\\eta)
\\end{aligned}
$$

を考えると、$E_n = \\{0\\} \\cup \\{1, \\eta, \\dots, \\eta^{q^n - 2}\\}$ゆえ$\\mathrm{ev}_\\eta$は全射である。$\\mathbb{F}_q[T]$は無限集合で$E_n$は有限集合なので$\\ker(\\mathrm{ev}_\\eta) \\ne (0)$であり、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)からただ$1$つのモニック多項式$P_n(T) \\in \\mathbb{F}_q[T]$（$\\deg P_n \\ge 1$）によって$\\ker(\\mathrm{ev}_\\eta) = (P_n(T))$と書ける。準同型定理（<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)）より$\\mathbb{F}_q[T]/(P_n(T)) \\cong E_n$は体となるから、<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)により$P_n(T)$は$\\mathbb{F}_q[T]$の**既約多項式**であり、さらに両側の要素数を比較すると

$$
q^{\\deg P_n} = \\#\\bigl(\\mathbb{F}_q[T]/(P_n(T))\\bigr) = \\#E_n = q^n
$$

となる（$q \\ge 2$ゆえ$q^d$は$d$に関して狭義単調増加）。よって$\\deg P_n = n$であり、$\\mathbb{F}_q[T]$における次数$n$のモニック既約多項式の存在が一切の循環なしに証明された。$\\blacksquare$

定理 33.1 の中身を自分の手で触って確かめるため、一貫した例である$\\mathbb{F}_4$と、初学者が陥りやすい落とし穴を見せてくれる$\\mathbb{F}_9$の$2$つの例を具体的に計算してみよう。

**具体例 1（$\\mathbb{F}_4$における定理 33.1 の全ステップ確認）**
<!--ref:polynomial-rings#sec-32-5|第{n}章 §{n}.5-->[第32章 §32.5](./ch32-ideals-and-polynomial-rings.md#sec-32-5)<!--/ref-->で構成した$\\mathbb{F}_4 = \\mathbb{F}_2[T]/(T^2 + T + 1) = \\{0, 1, \\alpha, \\alpha + 1\\}$（$\\alpha^2 = \\alpha + 1$）について、$\\mathbb{F}_4^\\times = \\{1, \\alpha, \\alpha + 1\\}$は位数$3$の群である。$\\alpha^1 = \\alpha,\\ \\alpha^2 = \\alpha + 1,\\ \\alpha^3 = 1$であるから$\\operatorname{ord}(\\alpha) = 3$、同様に$(\\alpha + 1)^1 = \\alpha + 1,\\ (\\alpha + 1)^2 = \\alpha,\\ (\\alpha + 1)^3 = 1$ゆえ$\\operatorname{ord}(\\alpha + 1) = 3$であり、位数$3$の元が$\\varphi(3) = 2$個、位数$1$の元（$1$）が$\\varphi(1) = 1$個で、合計$2 + 1 = 3$となって補題 33.2 にぴったり一致している。さらに$\\mathbb{F}_4[X]$の中で$X^4 - X$を因数分解すると（標数$2$では$-a = +a$）、

$$
\\begin{aligned}
X^4 - X
&= X(X - 1)(X^2 + X + 1) \\\\
&= X(X - 1)(X - \\alpha)(X - (\\alpha + 1))
\\end{aligned}
$$

となり、命題 33.1 (3)および定理 33.1 (2)の分解式$P(X) \\mid (X^4 - X)$が具体的な式として目の前に現れる。

**具体例 2（$\\mathbb{F}_9$における原始元の計算と体同型の構成）**
次に<!--ref:finite-fields#sec-33-2|§{n}.2-->[§33.2](#sec-33-2)<!--/ref-->の冒頭で触れた$\\mathbb{F}_9 := \\mathbb{F}_3[T]/(T^2 + 1) = \\{a + b\\omega : a, b \\in \\mathbb{F}_3\\}$（$\\omega := T + (T^2 + 1),\\ \\omega^2 = -1 = 2$）に戻り、原始元と同型写像をすべて手で確かめよう。$\\omega$自身は$\\operatorname{ord}(\\omega) = 4 < 8$であって$\\mathbb{F}_9^\\times$の原始元ではない（既約多項式の根であっても乗法群を生成するとは限らない）。一方、$\\gamma := 1 + \\omega$のべき乗を$8$乗まで順次計算すると、

$$
\\begin{aligned}
\\gamma^1 &= 1 + \\omega, \\\\
\\gamma^2 &= 1 + 2\\omega + \\omega^2 = 2\\omega, \\\\
\\gamma^3 &= 2\\omega(1 + \\omega) = 1 + 2\\omega, \\\\
\\gamma^4 &= (\\gamma^2)^2 = 4\\omega^2 = -1 = 2, \\\\
\\gamma^5 &= 2 + 2\\omega, \\\\
\\gamma^6 &= \\omega, \\\\
\\gamma^7 &= 2 + \\omega, \\\\
\\gamma^8 &= (\\gamma^4)^2 = 1
\\end{aligned}
$$

となり、$\\gamma^4 = 2 \\ne 1$かつ$\\gamma^8 = 1$ゆえ$\\operatorname{ord}(\\gamma) = 8$（原始元）である！ この原始元$\\gamma$が満たす最小多項式は$\\gamma^2 + \\gamma + 2 = (2\\omega) + (1 + \\omega) + 2 = 3 + 3\\omega = 0$ゆえ$P_2(T) = T^2 + T + 2 \\in \\mathbb{F}_3[T]$であり、定理 33.1 (2)の証明通り$\\mathbb{F}_3[T]/(T^2 + T + 2) \\xrightarrow{\\sim} \\mathbb{F}_3[T]/(T^2 + 1)$（$T \\mapsto 1 + \\omega$、あるいは別の根$1 + 2\\omega$へ送る写像）という体同型を与える<!--mn:mn-33-7-->。すなわち定理 33.1 (3)の「同型を除き一意」とは、「体としての構造が$1$通り」という意味であって、「$\\mathbb{F}_p$上の次数$r$既約多項式が$1$個しかない」とか「同型写像が$1$通りしかない」という意味ではない点にも注意しよう（演習<!--ex:finite-fields#exr-33-1|問題 {n}.1-->[問題 33.1](../exercises/ex33.md#exr-33-1)<!--/ex-->で$\\mathbb{F}_9^\\times$の$\\varphi(8) = 4$個の原始元をすべて求める）。

さらに同じ計算を別の角度から眺めると、次章の主役が見えてくる。$\\mathbb{F}_9$の中で$T^2 + 1$の根は$\\omega$と$2\\omega$の$2$個であり、$T^2 + T + 2$の根は$\\gamma = 1 + \\omega$と$\\gamma^3 = 1 + 2\\omega$の$2$個である。原始元$\\gamma$を掛ける写像$L(x) = \\gamma x$は加法を保つが$L(1) = \\gamma \\ne 1$、$L(1 \\cdot 1) = \\gamma \\ne \\gamma^2 = L(1)L(1)$のように乗法を保たず、これを繰り返す$1$つの巡回順$1, \\gamma, \\gamma^2, \\dots, \\gamma^7$では既約因子ごとに軌道が分かれない。一方、加法と乗法の両方を保つ**$3$乗の写像**$x \\mapsto x^3$は、$\\mathbb{F}_3$の元$0, 1, 2$を各点固定し、$\\omega^3 = 2\\omega$や$(1 + \\omega)^3 = 1 + 2\\omega$のようにこれら$2$組の根もそれぞれ対に分ける。では、一般の有限体$\\mathbb{F}_{q^n}$の中でどの元が基礎体に固定され、どの元どうしが$1$つの既約多項式を作るのか――この問いを次章（<!--ch:frobenius-orbits-->[第34章](./ch34-frobenius-orbits.md)<!--/ch-->）で解き明かす。

::: margin mn-33-7 | 落とし穴の整理 | 同型を除き一意
$\\mathbb{F}_9$のように、次数$2$のモニック既約多項式自体は$\\mathbb{F}_3[T]$に$3$個（$T^2 + 1$, $T^2 + T + 2$, $T^2 + 2T + 2$）存在します。どれを法として選んでも得られる体はすべて$\\mathbb{F}_9$に同型になりますが、$T^2 + 1$の根は乗法位数$4$であるのに対し、$T^2 + T + 2$や$T^2 + 2T + 2$の根は乗法位数$8$の原始元になります。また$\\mathbb{F}_9$から$\\mathbb{F}_9$自身への体同型も恒等写像だけでなく$\\omega \\mapsto -\\omega$が存在します（こうした体の対称性の構造こそが<!--ch:frobenius-orbits-->[第34章](./ch34-frobenius-orbits.md)<!--/ch-->のフロベニウス写像によって統一的に解明されます）。
:::

<a id="fig-33-01"></a>
::: figure fig-33-01 対話型図解 33.1：乗法群$\\mathbb{F}_q^\\times$の巡回軌道、位数分布$\\varphi(d)$、および最小多項式
既定の$\\mathbb{F}_9$で$\\omega$（図では$T$）と$1 + \\omega$（$1 + T$）を見比べると、最小多項式$X^2 + 1$の根$\\omega$は$4$歩で$1$に戻り半数の元しか巡らないのに対し、$1 + \\omega$（最小多項式$X^2 + X + 2$）は非零全$8$元を一巡し、各約数$d \\mid 8$に対する位数$d$の元の個数も$\\varphi(d)$に揃うことが確かめられる。
:::

::: tip ここを覚えておこう（後の章への伏線）：次章以降のどこで使うか
- **$p^m$乗の加法性と$\\mathbb{F}_q$の一意性**
  <!--ch:frobenius-orbits-->[第34章](./ch34-frobenius-orbits.md)<!--/ch-->で$x \\mapsto x^p, x^q$をフロベニウス自己同型として捉え直し、部分体と軌道の決定から<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->の代数曲線の合同ゼータ関数へ進む土台になります。
- **任意次数の既約多項式の存在**
  $\\mathbb{F}_q[T]$のゼータ関数がモニック既約多項式にわたるオイラー積に分解できるのは一意分解と各次数の多項式の有限性によります。それに対し本定理の主張は、どの次数にも実際に因子が存在することを保証するものであり、<!--ch:frobenius-function-field-->[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->ではさらにその個数を問います。
- **乗法群$\\mathbb{F}_q^\\times$の巡回性と最小多項式表示**
  奇素数べき$q$における非零元$a \\in \\mathbb{F}_q^\\times$の平方元判定$a \\mapsto a^{(q - 1)/2} \\in \\{1, -1\\}$（<!--ex:finite-fields#exr-33-2|問題 {n}.2-->[問題 33.2](../exercises/ex33.md#exr-33-2)<!--/ex--> (2)）を通じて<!--ch:quadratic-twists-auxiliary..stepanov-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->の二次指標和の基礎となり、さらに第VIII部（<!--ch:dirichlet-characters-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)<!--/ch-->）のディリクレ指標や第X部（<!--ch:number-fields..cm-fields-inert-primes-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第55章](./ch55-cm-fields-and-inert-primes.md)<!--/ch-->）の数体における素数の分解法則へ合流します。
:::

---

<a id="sec-33-4"></a>
## §33.4 演習問題

---

<a id="col-33-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ガロアの「虚の根」と有限体の誕生（1830年）
#### 1. 合同式の「虚の根」――1830年のガロア論文

素数$p$を法とする整数の合同計算$a \\equiv b \\pmod p$や原始根の存在は、1801年に**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）が『算術研究』（*Disquisitiones Arithmeticae*）で体系化していた。しかし「素数ではない位数$p^r$（$r \\ge 2$）の加減乗除が閉じた有限の数の体系」を明確な形で公表したのは、フランスの数学者**エヴァリスト・ガロア**（Évariste Galois、1811年生—1832年没）である。

1830年6月に刊行された論文『数論について』（*« Sur la théorie des nombres »*, [\`[Gal1830]\`](../references/bibliography.md#bib-gal1830)）の中で、ガロアは素数$p$を法とする合同方程式$F(x) \\equiv 0 \\pmod p$（ただし$F(x)$は$\\bmod\\,p$で因数分解できない既約な$\\nu$次多項式）を考えた。実数上で解を持たない$x^2 + 1 = 0$に対して「虚数単位$i$」を記号として導入したのと同じ精神で、ガロアはこの合同方程式が$\\bmod\\,p$に整数の解を持たないときにも、形式的な「**虚の根**（racine imaginaire）」を記号$i$とおいて計算することを提案したのである。

すると各係数$a_k \\in \\{0, 1, \\dots, p - 1\\}$に対する

$$
a_0 + a_1 i + a_2 i^2 + \\cdots + a_{\\nu - 1} i^{\\nu - 1}
$$

の形の表現がちょうど$p^\\nu$個現れ、四則演算が完全に閉じること、すべての元が方程式$x^{p^\\nu} = x$を満たすこと、そして$0$を除く$p^\\nu - 1$個の元がある$1$つの原始元を選べばそのべき乗としてすべて生成されること（<!--ref:finite-fields#lem-33-2|§{n}.2 補題 {n}.2-->[§33.2 補題 33.2](#lem-33-2)<!--/ref-->と<!--ref:finite-fields#thm-33-1|§{n}.3 定理 {n}.1-->[§33.3 定理 33.1](#thm-33-1)<!--/ref-->に相当する基本構造）が、ガロアの短い論文の中で見抜かれた。

#### 2. 具体表現から抽象「有限体」の公理的一意性へ（1893年〜1896年）

ガロアの1830年論文は、あらかじめ既約多項式$F$を$1$つ仮定した「具体的な記号表現」として構成されていた。その後19世紀後半に**リヒャルト・デデキント**（Richard Dedekind）や**ハインリッヒ・ヴェーバー**（Heinrich Weber）らによって「体」の抽象公理が整備され（[\`[Roq10]\`](../references/bibliography.md#bib-roq10), [\`[Ste1910]\`](../references/bibliography.md#bib-ste1910)）、今度は逆向きの問い――「多項式の剰余環として作られたものとは限らない、**任意の**有限個の元を持つ抽象的な体はすべて素数べき位数$p^r$を持ち、ガロアが構成した体系と同型になるのか」――が問題となった。

この問いに明快な決着をつけたのが、アメリカの数学者**イライアキム・ヘイスティングス・ムーア**（Eliakim Hastings Moore）である。ムーアは1893年のシカゴ万博国際数学会議でこの一意性定理を主張し、1896年刊の改訂版講演録（[\`[Moore1896]\`](../references/bibliography.md#bib-moore1896)）で証明を与えて、公理的に定義された任意の有限体が必ず素数べきの位数$p^r$を持ち、同じ位数に対して同型を除きただ$1$つであることを示し、これをガロアに因んで**ガロア体**（Galois field, $\\mathrm{GF}(p^r)$）と名付けた。

現代の教科書では、<!--ref:finite-fields#sec-33-1|§{n}.1-->[§33.1](#sec-33-1)<!--/ref-->〜<!--ref:finite-fields#sec-33-3|§{n}.3-->[§33.3](#sec-33-3)<!--/ref-->で辿ったように「分解体の逐次構成＋形式微分＋素数標数の$p$乗公式」と「乗法群の巡回性」を組み合わせて存在・一意性・任意次数の既約多項式の存在を一度に証明する流儀が標準となっている。こうして1830年に誕生した有限体の小宇宙は、20世紀に入って**エミール・アルティン**（Emil Artin）や**アンドレ・ヴェイユ**（André Weil）によって整数論の「平行世界」の舞台へと引き上げられ、続く<!--ch:frobenius-orbits..stepanov-->[第34章](./ch34-frobenius-orbits.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で学ぶフロベニウス写像・関数体と曲線のゼータ関数（[\`[Art1924]\`](../references/bibliography.md#bib-art1924), [\`[Weil1940]\`](../references/bibliography.md#bib-weil1940)）およびステパノフ法（[\`[Ste1969]\`](../references/bibliography.md#bib-ste1969), [\`[IK04]\`](../references/bibliography.md#bib-ik04)）を生み出す母胎となったのである。
:::
`,t=`# 第<!--chnum:finite-fields-->33<!--/chnum-->章 演習問題

<a id="exr-33-1"></a>
### 問題 33.1（計算・証明｜★★★）
$\\mathbb{F}_9$における原始元と同型写像の明示的構成、および任意の有限体$\\mathbb{F}_q$に共通する$2$つの基本恒等式を確かめよう。

1. 素体$\\mathbb{F}_3 = \\{0, 1, 2\\}$（$2 = -1$）上の$2$次多項式$P_1(T) := T^2 + 1$および$P_2(T) := T^2 + T + 2$がともに$\\mathbb{F}_3[T]$で既約であることを示せ。次に$\\mathbb{F}_9 := \\mathbb{F}_3[T]/(T^2 + 1)$（$\\omega := T + (T^2 + 1),\\ \\omega^2 = 2 = -1$）において、$\\mathbb{F}_9^\\times$（位数$8$）のすべての元$a + b\\omega$（$(a, b) \\ne (0, 0)$）の乗法位数を決定し、$\\operatorname{ord}(\\omega) = 4$である一方、$\\gamma := 1 + \\omega$を含む$\\varphi(8) = 4$個の原始元をすべて求めよ。さらに体同型$\\mathbb{F}_3[T]/(T^2 + T + 2) \\xrightarrow{\\sim} \\mathbb{F}_3[T]/(T^2 + 1)$がちょうど$2$通り存在することを明示せよ。
2. **有限体版ウィルソンの定理**
   任意の有限体$\\mathbb{F}_q$において、非零元全体の積が$-1$（すなわち標数$2$では$1$）に等しいこと、すなわち
   $$
   \\prod_{a \\in \\mathbb{F}_q^\\times} a = -1_{\\mathbb{F}_q}
   $$
   が成り立つことを次の$2$通りの方法で証明せよ：(a) <!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)の両辺を$X$で割った多項式等式$X^{q - 1} - 1 = \\prod_{a \\in \\mathbb{F}_q^\\times}(X - a)$の定数項比較による方法、および(b) <!--ref:finite-fields#thm-33-1|定理 {n}.1-->[定理 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (2)の巡回群$\\mathbb{F}_q^\\times = \\langle g\\rangle$における指数の和$0 + 1 + \\cdots + (q - 2) = \\frac{(q - 1)(q - 2)}{2}$を用いる方法。さらに$q = p$（素数）の場合から古典的な**ウィルソンの定理**$(p - 1)! \\equiv -1 \\pmod p$を導け。
3. **べき乗和の直交消滅公式**
   任意の有限体$\\mathbb{F}_q$と任意の整数$k \\in \\mathbb{Z}_{\\ge 0}$に対して、
   $$
   \\sum_{a \\in \\mathbb{F}_q^\\times} a^k =
   \\begin{cases}
   -1_{\\mathbb{F}_q} & \\bigl((q - 1) \\mid k\\bigr), \\\\
   0_{\\mathbb{F}_q} & \\bigl((q - 1) \\nmid k\\bigr)
   \\end{cases}
   $$
   が成り立つことを、原始元$g \\in \\mathbb{F}_q^\\times$を用いた等比和により証明せよ（これは<!--ch:quadratic-twists-auxiliary-->[第40章](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->の二次指標和および<!--ch:dirichlet-characters-->[第44章](../chapters/ch44-dirichlet-characters-and-l-functions.md)<!--/ch-->の指標直交性の原型である）。

::: details ヒント
1. $P_1, P_2$に$\\mathbb{F}_3$の元$0, 1, 2$を代入して根の有無を確かめる。$\\gamma = 1 + \\omega$のべき乗を計算して原始元であることを確認したうえで、<!--ref:finite-fields#lem-33-2|補題 {n}.2-->[補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (1)の公式$\\operatorname{ord}(\\gamma^k) = \\frac{8}{\\gcd(k, 8)}$を使うと各元の位数と原始元が整理できる。同型写像は$T + (P_2)$の行き先が$P_2$の$\\mathbb{F}_9$内の根に限られることに注目しよう。
2. (a) $X^{q - 1} - 1 = \\prod_{a \\in \\mathbb{F}_q^\\times}(X - a)$に$X = 0$を代入し、$(-1)^{q - 1}$が$q$の偶奇（および標数$2$）に応じてどうなるかを見る。(b) 原始元$g$を用いて全積を指数和で表す。$q$が奇数のときは$h := g^{(q - 1)/2}$が$h^2 = 1$と$h \\ne 1$から$-1$に決まる点を利用する。
3. $(q - 1) \\mid k$のときは各項が$1_{\\mathbb{F}_q}$になり、$(q - 1) \\nmid k$のときは原始元$g$を用いて和$S_k = \\sum_{j=0}^{q-2}(g^k)^j$に$g^k - 1_{\\mathbb{F}_q}$を掛けると望遠鏡和にまとまる。
:::

::: details 解答
1. $\\mathbb{F}_3 = \\{0, 1, 2\\}$上で$P_1(T) = T^2 + 1$および$P_2(T) = T^2 + T + 2$に各元を代入すると、
   $$
   \\begin{aligned}
   P_1(0) &= 1, \\\\
   P_1(1) &= 2, \\\\
   P_1(2) &= 5 = 2, \\\\
   P_2(0) &= 2, \\\\
   P_2(1) &= 4 = 1, \\\\
   P_2(2) &= 8 = 2
   \\end{aligned}
   $$
   といずれも$0$にならない。これら$2$つの$2$次多項式はいずれも$\\mathbb{F}_3$内に根を持たないため、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$P_1, P_2$はともに$\\mathbb{F}_3[T]$で既約である。

   $\\mathbb{F}_9 = \\mathbb{F}_3[T]/(T^2 + 1)$において$\\omega^2 = -1 = 2$であり、$\\gamma := 1 + \\omega$のべき乗を$0$乗から$8$乗まで順次計算すると（すべて$3$で割った余りで簡約する）、
   $$
   \\begin{aligned}
   \\gamma^0 &= 1, \\\\
   \\gamma^1 &= 1 + \\omega, \\\\
   \\gamma^2 &= (1 + \\omega)^2 = 1 + 2\\omega + \\omega^2 = 2\\omega, \\\\
   \\gamma^3 &= 2\\omega(1 + \\omega) = 2\\omega + 2\\omega^2 = 1 + 2\\omega, \\\\
   \\gamma^4 &= (2\\omega)^2 = 4\\omega^2 = 1 \\cdot 2 = 2, \\\\
   \\gamma^5 &= 2(1 + \\omega) = 2 + 2\\omega, \\\\
   \\gamma^6 &= 2(2\\omega) = \\omega, \\\\
   \\gamma^7 &= 2(1 + 2\\omega) = 2 + \\omega, \\\\
   \\gamma^8 &= 2^2 = 1
   \\end{aligned}
   $$
   となる。$1 \\le k \\le 7$で$\\gamma^k \\ne 1$かつ$\\gamma^8 = 1$ゆえ、$\\gamma = 1 + \\omega$は乗法位数$8$の原始元である。ここで<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (1)の公式$\\operatorname{ord}(\\gamma^k) = \\frac{8}{\\gcd(k, 8)}$を適用すると、$\\mathbb{F}_9^\\times$の全$8$元の乗法位数が一挙に決まる：
   - **位数$1$（$\\varphi(1) = 1$個）**
     $\\gamma^0 = 1$。
   - **位数$2$（$\\varphi(2) = 1$個）**
     $\\gamma^4 = 2 = -1$。
   - **位数$4$（$\\varphi(4) = 2$個）**
     $\\gamma^2 = 2\\omega$、および$\\gamma^6 = \\omega$（$\\omega$自身は位数$4$であり原始元ではない）。
   - **位数$8$の原始元（$\\varphi(8) = 4$個）**
     $\\gamma^1 = 1 + \\omega,\\ \\gamma^3 = 1 + 2\\omega,\\ \\gamma^5 = 2 + 2\\omega,\\ \\gamma^7 = 2 + \\omega$。

   最後に体同型$\\psi\\colon \\mathbb{F}_3[T]/(T^2 + T + 2) \\xrightarrow{\\sim} \\mathbb{F}_9$（ただし$\\mathbb{F}_9 = \\mathbb{F}_3[T]/(T^2 + 1)$）をすべて求める。任意の環準同型$\\psi$は$\\psi(1) = 1$ゆえ部分体$\\mathbb{F}_3 = \\{0, 1, 2\\}$を固定し、したがって$\\beta := \\psi\\bigl(T + (T^2 + T + 2)\\bigr) \\in \\mathbb{F}_9$の値だけで完全に決まる（しかも$P_2(\\beta) = \\psi(P_2(T) + (P_2)) = 0$を満たさねばならない）。$\\mathbb{F}_9$内で$P_2(T) = T^2 + T + 2$の根を調べると、
   $$
   \\begin{aligned}
   \\bigl(T - (1 + \\omega)\\bigr)\\bigl(T - (1 + 2\\omega)\\bigr)
   &= T^2 - (2 + 3\\omega)T + (1 + 3\\omega + 2\\omega^2) \\\\
   &= T^2 + T + (1 + 4) = T^2 + T + 2
   \\end{aligned}
   $$
   と因数分解される（$2$次多項式は高々$2$個しか根を持たないため根はこの$2$個のみ）。よって$\\beta = 1 + \\omega = \\gamma$と$\\beta = 1 + 2\\omega = \\gamma^3$の$2$つが唯一の候補である。実際、$\\beta \\in \\{1 + \\omega,\\, 1 + 2\\omega\\}$のそれぞれに対して代入写像$\\mathrm{ev}_\\beta\\colon \\mathbb{F}_3[T] \\to \\mathbb{F}_9$は$P_2(\\beta) = 0$ゆえ極大イデアル$(P_2(T))$を核に持ち、要素数$9 = 9$の単射準同型として体同型$\\overline{\\mathrm{ev}}_\\beta\\colon \\mathbb{F}_3[T]/(T^2 + T + 2) \\xrightarrow{\\sim} \\mathbb{F}_9$を誘導する（具体的に$a + b T + (P_2) \\mapsto a + b(1 + \\omega)$および$a + b(1 + 2\\omega)$のちょうど$2$通り）。

2. **(a) 多項式の定数項比較による方法**
   <!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)より$X^q - X = \\prod_{a \\in \\mathbb{F}_q}(X - a)$であるから、$\\mathbb{F}_q[X]$の整域性で因子$X - 0 = X$を消去すれば、
   $$
   X^{q - 1} - 1 = \\prod_{a \\in \\mathbb{F}_q^\\times} (X - a)
   $$
   を得る。両辺に$X = 0$を代入（定数項を比較）すると、左辺は$-1_{\\mathbb{F}_q}$、右辺は$(-1_{\\mathbb{F}_q})^{q - 1} \\prod_{a \\in \\mathbb{F}_q^\\times} a$となる。ここで$q = p^r$について場合分けする：
   - $p \\ge 3$（奇素数）のとき、$q$は奇数ゆえ$q - 1$は偶数であり、$(-1_{\\mathbb{F}_q})^{q - 1} = 1_{\\mathbb{F}_q}$である。
   - $p = 2$のとき、標数$2$ゆえ$-1_{\\mathbb{F}_q} = 1_{\\mathbb{F}_q}$であり、任意のべき乗でも$(-1_{\\mathbb{F}_q})^{q - 1} = 1_{\\mathbb{F}_q}$である。
   したがっていずれの場合も$\\prod_{a \\in \\mathbb{F}_q^\\times} a = -1_{\\mathbb{F}_q}$が成り立つ。

   **(b) 巡回群の生成元による方法**
   <!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (2)より$\\mathbb{F}_q^\\times = \\langle g\\rangle = \\{g^0, g^1, \\dots, g^{q - 2}\\}$となる原始元$g \\in \\mathbb{F}_q^\\times$が存在する。ゆえに
   $$
   \\prod_{a \\in \\mathbb{F}_q^\\times} a
   = \\prod_{j=0}^{q - 2} g^j
   = g^{\\sum_{j=0}^{q - 2} j}
   = g^{(q - 1)(q - 2)/2}.
   $$
   $p = 2$のときは$q = 2^r$ゆえ$q - 2$が偶数で$k_0 := \\frac{q - 2}{2} \\in \\mathbb{Z}_{\\ge 0}$とおけ、$(g^{q - 1})^{k_0} = 1_{\\mathbb{F}_q}^{k_0} = 1_{\\mathbb{F}_q} = -1_{\\mathbb{F}_q}$となる。一方$p \\ge 3$（奇素数）のときは$q - 1$が偶数かつ$q - 2$が奇数である。$h := g^{(q - 1)/2}$とおくと、$h^2 = g^{q - 1} = 1_{\\mathbb{F}_q}$であるが$\\operatorname{ord}(g) = q - 1 > \\frac{q - 1}{2}$ゆえ$h \\ne 1_{\\mathbb{F}_q}$である。体$\\mathbb{F}_q$において$X^2 - 1 = (X - 1)(X + 1)$の根は$1_{\\mathbb{F}_q}$と$-1_{\\mathbb{F}_q}$しかないため、$h = -1_{\\mathbb{F}_q}$が確定する。よって$q - 2$が奇数であることから、
   $$
   g^{(q - 1)(q - 2)/2} = h^{q - 2} = (-1_{\\mathbb{F}_q})^{q - 2} = -1_{\\mathbb{F}_q}
   $$
   を得る。とくに$q = p$（素体$\\mathbb{F}_p = \\mathbb{Z}/p\\mathbb{Z}$）にとれば、$\\mathbb{F}_p^\\times = \\{\\overline{1}, \\overline{2}, \\dots, \\overline{p - 1}\\}$の積は$\\overline{(p - 1)!} = \\overline{-1}$、すなわち整数合同式$(p - 1)! \\equiv -1 \\pmod p$（ウィルソンの定理）が得られる。

3. <!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (2)より$\\mathbb{F}_q^\\times$の原始元$g$が存在し、$\\mathbb{F}_q^\\times = \\{g^0, g^1, \\dots, g^{q - 2}\\}$と表せる。求めるべき乗和を$S_k := \\sum_{a \\in \\mathbb{F}_q^\\times} a^k = \\sum_{j=0}^{q - 2} (g^k)^j$とおく。
   - **$(q - 1) \\mid k$の場合**
     $k = (q - 1)m$（$m \\in \\mathbb{Z}_{\\ge 0}$）と書け、すべての$a \\in \\mathbb{F}_q^\\times$で$a^{q - 1} = 1_{\\mathbb{F}_q}$ゆえ$a^k = (a^{q - 1})^m = 1_{\\mathbb{F}_q}$である。したがって
     $$
     S_k = \\sum_{a \\in \\mathbb{F}_q^\\times} 1_{\\mathbb{F}_q} = (q - 1)\\cdot 1_{\\mathbb{F}_q} = q\\cdot 1_{\\mathbb{F}_q} - 1_{\\mathbb{F}_q} = -1_{\\mathbb{F}_q}
     $$
     となる（ここで$q = p^r$は標数$p$の倍数ゆえ$q\\cdot 1_{\\mathbb{F}_q} = 0_{\\mathbb{F}_q}$を用いた）。
   - **$(q - 1) \\nmid k$の場合**
     $\\operatorname{ord}_{\\mathbb{F}_q^\\times}(g) = q - 1$であり$(q - 1) \\nmid k$であるから、<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (1)より$g^k \\ne 1_{\\mathbb{F}_q}$、すなわち$g^k - 1_{\\mathbb{F}_q} \\ne 0_{\\mathbb{F}_q}$である。和$S_k$に$g^k - 1_{\\mathbb{F}_q}$を掛けると、入れ替えにより中間項がすべて打ち消し合い（望遠鏡和）、
     $$
     \\begin{aligned}
     (g^k - 1_{\\mathbb{F}_q}) S_k
     &= \\sum_{j=0}^{q - 2} \\bigl((g^k)^{j + 1} - (g^k)^j\\bigr) \\\\
     &= (g^k)^{q - 1} - 1_{\\mathbb{F}_q} = (g^{q - 1})^k - 1_{\\mathbb{F}_q} = 0_{\\mathbb{F}_q}
     \\end{aligned}
     $$
     となる。$\\mathbb{F}_q$は体（整域）であり$g^k - 1_{\\mathbb{F}_q} \\ne 0_{\\mathbb{F}_q}$であるから、$(g^k - 1_{\\mathbb{F}_q})^{-1}$を掛けて$S_k = 0_{\\mathbb{F}_q}$を得る。$\\blacksquare$
:::

---

<a id="exr-33-2"></a>
### 問題 33.2（証明｜★★★）
<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->の考え方を一般の体（無限体を含む）へ押し広げ、さらに奇素数べきの有限体$\\mathbb{F}_q$で「平方元」を見分ける完全な判定法を導こう。

1. **一般の体の乗法群の有限部分群は必ず巡回群になる**
   任意の体$K$（無限体$\\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{F}_p(T)$等を含む）の乗法群$K^\\times$の任意の有限部分群$G \\subseteq K^\\times$（すなわち$1_K \\in G$かつ乗法と逆元について閉じる有限集合、$N := \\#G \\in \\mathbb{N}$）を考える。<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->を一般化することで、$G$は必ず位数$N$の巡回群であることを証明せよ（まず各元$x \\in G$の位数$d = \\operatorname{ord}_G(x)$が$N$を割り切る理由として、同値関係$u \\sim v \\iff u^{-1}v \\in \\langle x\\rangle$による$G$の類分割が各類同じサイズ$d$を持つことも自分の手で示せ。とくに複素数体$\\mathbb{C}$内の$1$の$m$乗根全体の群$\\boldsymbol{\\mu}_m := \\{z \\in \\mathbb{C}^\\times : z^m = 1\\}$が巡回群であることもこの一般論から従う）。一方、可換環$\\mathbb{Z}/8\\mathbb{Z}$の単元群$(\\mathbb{Z}/8\\mathbb{Z})^\\times = \\{\\overline{1}, \\overline{3}, \\overline{5}, \\overline{7}\\}$がなぜ巡回群にならないかを$X^2 - \\overline{1}$の根の個数から説明せよ。
2. **奇素数べき$\\mathbb{F}_q$における非零平方元の個数と有限体版オイラーの規準**
   $p \\ge 3$を奇素数、$q = p^r$（$r \\in \\mathbb{N}$）とし、有限体$\\mathbb{F}_q$において非零の平方元全体のなす部分集合$S := \\{x^2 : x \\in \\mathbb{F}_q^\\times\\} \\subseteq \\mathbb{F}_q^\\times$を考える。
   (a) $\\mathbb{F}_q^\\times$の原始元$g$を用いて、$a \\in S \\iff a \\text{ が } g \\text{ の偶数べきで表せる}$ことを示し、$\\#S = \\frac{q - 1}{2}$であることを証明せよ。
   (b) すべての$a \\in \\mathbb{F}_q^\\times$に対して$a^{(q - 1)/2} \\in \\{1, -1\\}$であり、さらに**有限体版オイラーの規準**
   $$
   \\begin{aligned}
   a \\in S &\\iff a^{(q - 1)/2} = 1, \\\\
   a \\notin S &\\iff a^{(q - 1)/2} = -1
   \\end{aligned}
   $$
   が成り立つことを証明せよ。一方、標数$2$（$q = 2^r$）では写像$x \\mapsto x^2$が$\\mathbb{F}_q \\to \\mathbb{F}_q$の**全単射**になり、すべての元が平方元になることを示せ（<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)の応用）。
3. **$\\mathbb{F}_p[T]$における$T^2 + 1$の可約性・既約性（$p \\equiv 1, 3 \\pmod 4$の分岐）**
   奇素数$p \\ge 3$に対して、(2)の規準を$q = p$および$a = -1 \\in \\mathbb{F}_p^\\times$へ適用することにより、多項式$T^2 + 1 \\in \\mathbb{F}_p[T]$が可約であること（すなわち$-1 \\in (\\mathbb{F}_p^\\times)^2$）と$p \\equiv 1 \\pmod 4$が同値であり、$p \\equiv 3 \\pmod 4$のとき$T^2 + 1$は$\\mathbb{F}_p[T]$で既約となって$\\mathbb{F}_p[T]/(T^2 + 1) \\cong \\mathbb{F}_{p^2}$を与えることを証明せよ（<!--ch:number-fields..cm-fields-inert-primes-->[第52章](../chapters/ch52-number-fields-and-inert-primes.md)〜[第55章](../chapters/ch55-cm-fields-and-inert-primes.md)<!--/ch-->におけるガウス整数環$\\mathbb{Z}[i]$での素数$p$の分解・不活性法則の直接の土台である）。

::: details ヒント
1. 任意の$x \\in G$に対し、$H := \\langle x\\rangle = \\{1_K, x, \\dots, x^{d-1}\\}$（$d := \\operatorname{ord}_G(x)$）は$d$元集合である。$G$上の関係$u \\sim v \\iff u^{-1}v \\in H$が同値関係であることと、各同値類$uH$が$H$と同じ要素数$d$を持つことを確かめれば$d \\mid N$が従う。その先は体$K$上で$X^d - 1_K$が持つ根の個数の上限を用いて<!--ref:finite-fields#lem-33-2|補題 {n}.2-->[補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->と同様に示せる。
2. (a) $x = g^m$（$x \\in \\mathbb{F}_q^\\times$）とおくと$x^2 = g^{2m}$であり、$g^{q - 1} = 1$より$x^2 = g^{r_0}$の指数$r_0$は指数$2m$を$q - 1$で割った余りになる。$q - 1$が偶数であることから$r_0$の偶奇を調べ、$0 \\le k \\le q - 2$にある偶数の個数を数える。(b) 任意の$a \\in \\mathbb{F}_q^\\times$で$(a^{(q - 1)/2})^2 = a^{q - 1} = 1$となり、非零平方元$a \\in S$は$X^{(q - 1)/2} - 1$の根になる。この多項式の根の個数の上限と$\\#S = \\frac{q - 1}{2}$を比べる。標数$2$では$(x + y)^2 = x^2 + y^2$を使って$x \\mapsto x^2$の単射性を確かめよう。
3. $T^2 + 1 \\in \\mathbb{F}_p[T]$は$2$次多項式ゆえ<!--ref:polynomial-rings#lem-32-2|補題 {n}.2-->[補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より可約であることと$\\mathbb{F}_p$内に根を持つこと（すなわち$-1 \\in S \\subseteq \\mathbb{F}_p^\\times$）が同値である。これに(2)の規準を$q = p,\\ a = -1$で適用してみよう。
:::

::: details 解答
1. $G \\subseteq K^\\times$を要素数$N := \\#G \\in \\mathbb{N}$の有限部分群とする。任意の$x \\in G$に対して$1_K, x, x^2, \\dots, x^N \\in G$の鳩の巣原理から最小の正整数$d := \\operatorname{ord}_G(x)$（$x^d = 1_K$）が存在し、<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (1)と同じ議論で$H := \\langle x\\rangle = \\{1_K, x, \\dots, x^{d - 1}\\}$は要素数$d$の部分群、かつ$x^m = 1_K \\iff d \\mid m$、$\\operatorname{ord}_G(x^k) = \\frac{d}{\\gcd(k, d)}$が成り立つ。

   まず$d \\mid N$を証明する。$G$上に二項関係$u \\sim v \\iff u^{-1}v \\in H$を定める。$u^{-1}u = 1_K \\in H$（反射律）、$u^{-1}v \\in H \\implies v^{-1}u = (u^{-1}v)^{-1} \\in H$（対称律）、$u^{-1}v \\in H$かつ$v^{-1}w \\in H \\implies u^{-1}w = (u^{-1}v)(v^{-1}w) \\in H$（推移律）より$\\sim$は$G$上の同値関係であり、$G$は互いに素な同値類（剰余類）に分割される。$u \\in G$が属する同値類は$C_u := \\{v \\in G : u^{-1}v \\in H\\} = \\{uh : h \\in H\\} = uH$である。写像$h \\mapsto uh$（$H \\to uH$）は$K^\\times$の逆元$u^{-1}$により逆写像$v \\mapsto u^{-1}v$を持つ全単射であるため、**すべての同値類が同じ要素数$\\#H = d$を持つ**。同値類の個数を$m \\in \\mathbb{N}$とおけば$N = \\#G = m d$、すなわち$d \\mid N$が従う（有限群における**ラグランジュの定理**のこの部分群での証明）。

   次に$N$の各正の約数$d \\mid N$に対して$N_G(d) := \\#\\{x \\in G : \\operatorname{ord}_G(x) = d\\}$とおく。もし$N_G(d) \\ge 1$なら位数$d$の元$x \\in G$を$1$つ固定するとき、$1_K, x, \\dots, x^{d - 1} \\in G \\subseteq K$はすべて$K[X]$内の多項式$X^d - 1_K$の相異なる$d$個の根である。体$K$上で$d$次多項式$X^d - 1_K$は<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$K$内に高々$d$個の根しか持たず、しかも$G$内の任意の位数$d$の元$y$は$y^d = 1_K$ゆえ$X^d - 1_K$の根でなければならない。よって位数$d$の元はすべて$H = \\langle x\\rangle$に属し、その個数は$\\#\\{1 \\le k \\le d : \\gcd(k, d) = 1\\} = \\varphi(d)$に等しい。以上より全約数$d \\mid N$で$0 \\le N_G(d) \\le \\varphi(d)$であり、<!--ref:finite-fields#lem-33-2|補題 {n}.2-->[補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (2)で確認した恒等式$\\sum_{d \\mid N}\\varphi(d) = N$と合わせると

   $$
   \\sum_{d \\mid N} N_G(d) = \\#G = N = \\sum_{d \\mid N} \\varphi(d)
   $$

   となるため、すべての$d \\mid N$で$N_G(d) = \\varphi(d)$、とくに$d = N$で$N_G(N) = \\varphi(N) \\ge 1$が確定する。ゆえに位数$N$の元$g \\in G$が存在して$G = \\langle g\\rangle$（巡回群）である。とくに$\\mathbb{C}$内の有限部分群$\\boldsymbol{\\mu}_m = \\{z \\in \\mathbb{C}^\\times : z^m = 1\\}$（実は複素指数関数で$\\{e(k/m) : 0 \\le k \\le m - 1\\}$と直接書けるが、この純代数的定理からも直ちに）は巡回群になる。

   一方、$R = \\mathbb{Z}/8\\mathbb{Z}$は$\\overline{2}\\cdot\\overline{4} = \\overline{0}$ゆえ体ではなく整域でもない。その結果、単元群$U := (\\mathbb{Z}/8\\mathbb{Z})^\\times = \\{\\overline{1}, \\overline{3}, \\overline{5}, \\overline{7}\\}$においては、$2$次多項式$X^2 - \\overline{1}$が$\\overline{1}^2 = \\overline{1},\\ \\overline{3}^2 = \\overline{1},\\ \\overline{5}^2 = \\overline{1},\\ \\overline{7}^2 = \\overline{1}$と**$4$個もの根を持ってしまう**！ このため位数$2$の元が$\\varphi(2) = 1$個ではなく$3$個も存在して$U$のどの元の位数も$2$以下（$1$または$2$）に潰れてしまい、位数$4$の生成元が存在せず$U$は巡回群にならない。

2. **(a)** <!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (2)より$\\mathbb{F}_q^\\times = \\langle g\\rangle = \\{g^0, g^1, \\dots, g^{q - 2}\\}$となる原始元$g$が存在し、指数$0 \\le k \\le q - 2$と元$g^k \\in \\mathbb{F}_q^\\times$は$1$対$1$に対応する（<!--ref:finite-fields#lem-33-2|補題 {n}.2-->[補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (1)）。ここで$q$は奇素数$p$のべきゆえ奇数であり、$q - 1$は偶数であることに注意する。

   まず$a \\in S$ならばある$x \\in \\mathbb{F}_q^\\times$で$a = x^2$と書け、$x = g^m$（$m \\in \\mathbb{Z}_{\\ge 0}$）とおけば$a = g^{2m}$となる。$2m$を偶数$q - 1$で割って$2m = q_0(q - 1) + r_0$（$0 \\le r_0 < q - 1$）とおくと、$r_0 = 2m - q_0(q - 1)$は**偶数から偶数を引いた差ゆえ必ず偶数**であり、$g^{q - 1} = 1$から$a = g^{r_0}$と$g$の偶数べきで表される。逆に$a = g^{2j}$（$j \\in \\mathbb{Z}_{\\ge 0}$）ならば$x := g^j \\in \\mathbb{F}_q^\\times$として$a = x^2 \\in S$である。したがって$S$の元は$0 \\le k \\le q - 2$における偶数$k = 0, 2, 4, \\dots, q - 3$と$1$対$1$に対応し、その個数は

   $$
   \\#S = \\frac{q - 1}{2}
   $$

   である。

   **(b)** 任意の$a \\in \\mathbb{F}_q^\\times$をとると、<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)より$a^{q - 1} = 1$であるから、$y := a^{(q - 1)/2}$は$y^2 - 1 = (y - 1)(y + 1) = 0$を満たす。体$\\mathbb{F}_q$は整域であり、標数$p \\ge 3$ゆえ$1 \\ne -1$であるから、$a^{(q - 1)/2} \\in \\{1, -1\\}$である。

   もし$a \\in S$ならば$a = x^2$（$x \\in \\mathbb{F}_q^\\times$）と書けて、$a^{(q - 1)/2} = (x^2)^{(q - 1)/2} = x^{q - 1} = 1$となる。すなわち$S$の$\\frac{q - 1}{2}$個の元はすべて多項式$f(X) := X^{(q - 1)/2} - 1 \\in \\mathbb{F}_q[X]$の根である。ところが<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)により、次数$\\frac{q - 1}{2}$の多項式$f(X)$は$\\mathbb{F}_q$内に**高々$\\frac{q - 1}{2}$個の根しか持ち得ない**！ したがって$f(X)$の$\\mathbb{F}_q$内の根全体は$S$にちょうど一致する。よって$a \\in \\mathbb{F}_q^\\times$について

   $$
   \\begin{aligned}
   a \\in S &\\iff a^{(q - 1)/2} = 1, \\\\
   a \\notin S &\\iff a^{(q - 1)/2} = -1
   \\end{aligned}
   $$

   が成り立つ。

   一方、標数$2$（$q = 2^r$）の有限体$\\mathbb{F}_q$で写像$\\sigma\\colon \\mathbb{F}_q \\to \\mathbb{F}_q$（$\\sigma(x) := x^2$）を考えると、<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)（$p = 2, m = 1$）より$(x + y)^2 = x^2 + y^2$および$(-y)^2 = y^2$（標数$2$では$-y = y$）が成り立つ。よってもし$\\sigma(x) = \\sigma(y)$すなわち$x^2 = y^2$ならば、$(x - y)^2 = x^2 + (-y)^2 = x^2 - y^2 = 0$となり、体$\\mathbb{F}_q$の整域性から$x - y = 0$すなわち$x = y$を得る。よって$\\sigma$は単射であり、有限集合$\\mathbb{F}_q$から自分自身への単射は全単射であるから、標数$2$の有限体ではすべての元がちょうど$1$通りの平方根を持つ（実際$x = (x^{q/2})^2$）。

3. $p \\ge 3$を奇素数とする。$2$次多項式$T^2 + 1 \\in \\mathbb{F}_p[T]$に対して、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)の$2$次既約判定法より、$T^2 + 1$が$\\mathbb{F}_p[T]$で可約であるための必要十分条件は、ある$x \\in \\mathbb{F}_p$で$x^2 + 1 = 0$、すなわち$x^2 = -1$となることである。$-1 \\ne 0$（よって$x \\ne 0$）ゆえ、これは$-1 \\in (\\mathbb{F}_p^\\times)^2$と同値である。

   (2)の有限体版オイラーの規準を$q = p$（$\\mathbb{F}_p$）および$a = -1 \\in \\mathbb{F}_p^\\times$へ適用すると、

   $$
   -1 \\in (\\mathbb{F}_p^\\times)^2 \\iff (-1)^{(p - 1)/2} = 1 \\quad (\\text{in } \\mathbb{F}_p)
   $$

   が得られる。ここで$p \\ge 3$ゆえ$\\mathbb{F}_p$において$1 \\ne -1$であるから、整数$(-1)^{(p - 1)/2} \\in \\{1, -1\\}$が$\\mathbb{F}_p$で$1$に等しいことと整数として$1$に等しいこと（すなわち$\\frac{p - 1}{2}$が偶数であること）は厳密に同値である。$\\frac{p - 1}{2} = 2k$（$k \\in \\mathbb{N}$）と$p = 4k + 1$、すなわち$p \\equiv 1 \\pmod 4$は同値である。

   逆に奇素数$p$が$p \\equiv 3 \\pmod 4$を満たすときは$\\frac{p - 1}{2}$が奇数ゆえ$(-1)^{(p - 1)/2} = -1 \\ne 1$となり、$T^2 + 1$は$\\mathbb{F}_p$に根を持たず$\\mathbb{F}_p[T]$で既約である。したがって<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)および<!--ref:finite-fields#thm-33-1|定理 {n}.1-->[定理 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (3)により、商環$\\mathbb{F}_p[T]/(T^2 + 1)$は位数$p^2$の有限体$\\mathbb{F}_{p^2}$と同型になる（実際、例としてすでに見た$p = 3$では$3 \\equiv 3 \\pmod 4$ゆえ$\\mathbb{F}_3[T]/(T^2 + 1) \\cong \\mathbb{F}_9$となり、一方$p = 5 \\equiv 1 \\pmod 4$では$T^2 + 1 = (T - 2)(T - 3)$と$\\mathbb{F}_5[T]$上で可約になる）。$\\blacksquare$
:::

---

<a id="exr-33-3"></a>
### 問題 33.3（計算・証明｜★★☆）
素数$p \\in \\mathcal{P}$に対して素体$\\mathbb{F}_p = \\mathbb{Z}/p\\mathbb{Z}$上の$2$種類の$p$次多項式を比べ、標数$p$における形式微分と重根・単純根の振る舞いを確かめよう。

1. 任意の元$a \\in \\mathbb{F}_p$に対して$f_a(X) := X^p - a \\in \\mathbb{F}_p[X]$（とくに$a = 1$のとき$f_1(X) = X^p - 1$）とおく。$\\deg f_a = p \\ge 2$の非定数多項式であるにもかかわらず形式微分が恒等的に$f_a'(X) = 0$となることを示し、さらに<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)と<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)を用いて$f_a(X) = (X - a)^p$と分解され、$X = a$ただ$1$つを重複度$p$の重根（とくに$(X - a)^2 \\mid f_a(X)$）として持つことを証明せよ。
2. これに対し、定数項$-a$を一次の項$-X$に替えた$g(X) := X^p - X \\in \\mathbb{F}_p[X]$では形式微分$g'(X)$が非零定数になることを確かめ、$g(X)$は重根を一切持たず$\\mathbb{F}_p$の$p$個の元すべてを単純根として持つ（$\\mathbb{F}_p[X]$内で$g(X) = \\prod_{a \\in \\mathbb{F}_p}(X - a)$と完全分解される）ことを示せ。また$p = 3$のときに$\\mathbb{F}_3[X]$上で$(X - 1)^3$と$X(X - 1)(X - 2)$を直接展開してそれぞれ$X^3 - 1$と$X^3 - X$に一致することを検算せよ。

::: details ヒント
1. 形式微分の定義$(X^p)' = p\\cdot X^{p - 1}$に標数$p$（$p\\cdot 1_{\\mathbb{F}_p} = 0$）を適用し、$a \\in \\mathbb{F}_p$に対する$a^p = a$と$p$乗の加法性$(X - a)^p = X^p + (-a)^p$を組み合わせる。
2. $g'(X)$を計算して<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (2)の単純根判定と<!--ref:finite-fields#prop-33-1|命題 {n}.1-->[命題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)を適用し、$p = 3$では係数を$3$で割った余りで整理する。
:::

::: details 解答
1. 標数$\\operatorname{char}(\\mathbb{F}_p) = p$より$p\\cdot 1_{\\mathbb{F}_p} = 0$である。形式微分の定義（<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (2)）を$f_a(X) = X^p - a$へ適用すると、

   $$
   f_a'(X) = p\\cdot X^{p - 1} - 0 = 0
   $$

   となり、$p \\ge 2$の非定数多項式でありながら形式微分は恒等的に零になる。一方、<!--ref:finite-fields#prop-33-1|命題 {n}.1-->[命題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)を素体$F = \\mathbb{F}_p$へ適用するとすべての$a \\in \\mathbb{F}_p$で$a^p = a$が成り立ち、さらに多項式環$R = \\mathbb{F}_p[X]$（標数$p$の可換環）に<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)（$m = 1$）を適用すると、

   $$
   (X - a)^p = X^p + (-a)^p = X^p - a^p = X^p - a = f_a(X)
   $$

   を得る。$p \\ge 2$ゆえ$(X - a)^2 \\mid (X - a)^p = f_a(X)$が成り立ち、実際$f_a(a) = a^p - a = 0$かつ$f_a'(a) = 0$（補題 33.1 (2)の重根判定とも一致）である。また任意の拡大体$L \\supseteq \\mathbb{F}_p$の中でも$f_a(X) = (X - a)^p$のままとどまり、整域性から$\\beta^p - a = (\\beta - a)^p = 0 \\iff \\beta = a$となるため、$f_a(X)$は重複度$p$の重根$X = a$ただ$1$つしか持たない。

2. $g(X) = X^p - X \\in \\mathbb{F}_p[X]$の形式微分は、$p\\cdot 1_{\\mathbb{F}_p} = 0$より

   $$
   g'(X) = p\\cdot X^{p - 1} - 1 = -1 \\ne 0
   $$

   と非零定数になる。したがって任意の拡大体$L \\supseteq \\mathbb{F}_p$の元$\\alpha \\in L$に対しても$g'(\\alpha) = -1 \\ne 0$であり、<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (2)より$(X - \\alpha)^2 \\nmid g(X)$、すなわち$g(X)$は重根を一切持たない。さらに<!--ref:finite-fields#prop-33-1|命題 {n}.1-->[命題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)を素体$F = \\mathbb{F}_p$（$q = p$）に適用すれば、$\\mathbb{F}_p$の相異なる$p$個の元すべてが$g(X)$の根になり、$\\mathbb{F}_p[X]$内で

   $$
   X^p - X = \\prod_{a \\in \\mathbb{F}_p} (X - a)
   $$

   と$p$個の単純根へ完全分解される（とくに$X^p - X$の$\\mathbb{F}_p$上の分解体は$\\mathbb{F}_p$自身である）。最後に$p = 3$（$\\mathbb{F}_3 = \\{0, 1, 2\\}$、$3 = 0$かつ$2 = -1$）のとき直接展開して検算すると、

   $$
   \\begin{aligned}
   (X - 1)^3 &= X^3 - 3X^2 + 3X - 1 = X^3 - 1, \\\\
   X(X - 1)(X - 2) &= X(X^2 - 3X + 2) = X^3 + 2X = X^3 - X
   \\end{aligned}
   $$

   となり、前者は$3$重根$X = 1$のみを持ち、後者は$0, 1, 2$の$3$つの単純根を持つことが確認できる。$\\blacksquare$
:::

---

<a id="exr-33-4"></a>
### 問題 33.4（計算・構成｜★★☆）
素体$\\mathbb{F}_2 = \\{0, 1\\}$上の多項式$X^8 - X \\in \\mathbb{F}_2[X]$の$\\mathbb{F}_2$上の分解体を$F$とする。フロベニウス軌道や$X^8 - X$全体の既約分解（次章<!--ch:frobenius-orbits-->[第34章](../chapters/ch34-frobenius-orbits.md)<!--/ch-->の主題）は使わずに、本章の結果だけから次を決定・構成せよ。

1. 分解体$F$自身が要素数$8$の有限体になる理由を確かめたうえで、乗法群$F^\\times$のすべての元の乗法位数の内訳を求め、$F^\\times$の元のうち**原始元**になるものを位数と個数によって決定せよ。
2. 多項式$P(T) := T^3 + T + 1 \\in \\mathbb{F}_2[T]$が$\\mathbb{F}_2$上で既約であることを示し、剰余体$\\mathbb{F}_2[T]/(T^3 + T + 1)$と<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (2)(3)を用いて、$F^\\times$のある原始元$\\gamma \\in F^\\times$に対する$\\mathbb{F}_2$上のモニック最小多項式を$1$つ具体的に構成せよ。

::: details ヒント
1. <!--ref:finite-fields#thm-33-1|定理 {n}.1-->[定理 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (1)の証明にある根集合$E = \\{x \\in F : x^8 = x\\}$がすでに$\\mathbb{F}_2$と全根を含む$8$元の部分体であることから$F = E$を確かめ、$\\#F^\\times = 7$（素数）の正の約数に対して<!--ref:finite-fields#lem-33-2|補題 {n}.2-->[補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (2)を適用する。
2. <!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)で$3$次多項式$P(T) = T^3 + T + 1$の既約性を判定し、体同型$\\psi\\colon \\mathbb{F}_2[T]/(P(T)) \\xrightarrow{\\sim} F$による$\\alpha = T + (P(T))$の像$\\gamma = \\psi(\\alpha)$が$0_F, 1_F$と異なることに注目しよう。
:::

::: details 解答
1. $F$は$X^8 - X \\in \\mathbb{F}_2[X]$の$\\mathbb{F}_2$上の分解体であるから、$F[X]$内で$X^8 - X$が$1$次式の積に完全分解され、しかも$F$は$\\mathbb{F}_2$とその根全体から生成される最小の体である（<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (1)）。$\\operatorname{char}(F) = 2$より$8\\cdot 1_F = 0_F$であるから、形式微分は$(X^8 - X)' = 8X^7 - 1 = -1 = 1_F \\ne 0_F$となる。したがって<!--ref:finite-fields#thm-33-1|定理 {n}.1-->[定理 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (1)の証明とまったく同様に、根全体の集合$E := \\{x \\in F : x^8 = x\\}$はちょうど$8$個の相異なる元からなり、$0_F, 1_F$（すなわち素体$\\mathbb{F}_2$）を含んで四則に閉じるため$F$の部分体をなす。分解体の最小性により$F = E$であり、$\\#F = 8$、$\\#F^\\times = 8 - 1 = 7$が確定する。

   ここで<!--ref:finite-fields#lem-33-2|補題 {n}.2-->[補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (1)(2)を適用すると、$F^\\times$の任意の元$x$の乗法位数$d = \\operatorname{ord}_{F^\\times}(x)$は$7$の正の約数でなければならない。$7$は素数ゆえ正の約数は$d = 1$と$d = 7$の$2$つに限られ、それぞれの個数は

   $$
   \\begin{aligned}
   N_{F^\\times}(1) &= \\varphi(1) = 1, \\\\
   N_{F^\\times}(7) &= \\varphi(7) = 6
   \\end{aligned}
   $$

   となる。乗法位数$1$の元は$x^1 = 1_F$を満たす単位元$1_F$のみであるから、**$F^\\times$の元$7$個のうち$1_F$を除く残りの$6$個の元$F^\\times \\setminus \\{1_F\\}$がすべて乗法位数$7$の原始元**である。

2. $\\mathbb{F}_2 = \\{0, 1\\}$上で$P(T) = T^3 + T + 1$に各元を代入すると、

   $$
   \\begin{aligned}
   P(0) &= 0 + 0 + 1 = 1 \\ne 0, \\\\
   P(1) &= 1 + 1 + 1 = 1 \\ne 0
   \\end{aligned}
   $$

   となる。$\\deg P = 3$の多項式が$\\mathbb{F}_2$内に根を持たないため、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)の$3$次多項式既約判定法より$P(T)$は$\\mathbb{F}_2[T]$上のモニック既約多項式である。よって<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)により剰余環$F_0 := \\mathbb{F}_2[T]/(T^3 + T + 1)$は要素数$2^3 = 8$の体であり、元$\\alpha := T + (T^3 + T + 1) \\in F_0$は$1, \\alpha, \\alpha^2$が$\\mathbb{F}_2$上線形独立であることから$\\alpha \\notin \\{0_{F_0}, 1_{F_0}\\}$かつ$P(\\alpha) = \\alpha^3 + \\alpha + 1 = 0$を満たす。

   いま$F_0$と分解体$F$はどちらも位数$8$の有限体であるから、<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (3)の同型を除く一意性によって体同型$\\psi\\colon F_0 \\xrightarrow{\\sim} F$が存在する。そこで$\\gamma := \\psi(\\alpha) \\in F$とおくと、$\\psi$は全単射で$\\psi(0_{F_0}) = 0_F,\\ \\psi(1_{F_0}) = 1_F$を保つため$\\gamma \\in F^\\times \\setminus \\{1_F\\}$となる。$\\#F^\\times = 7$が素数であることから$7$の正の約数は$1$と$7$しかなく、(1)で決定した通り$1_F$以外の$F^\\times$の元はすべて乗法位数$7$を持つため、べき乗を逐一計算せずとも**$\\gamma$は$F^\\times$の原始元**とわかる。さらに$\\psi$は素体$\\mathbb{F}_2$を固定するため$P(\\gamma) = \\psi(P(\\alpha)) = 0_F$が成り立ち、代入環準同型$\\mathrm{ev}_\\gamma\\colon \\mathbb{F}_2[T] \\to F$の核$\\ker(\\mathrm{ev}_\\gamma)$は極大イデアル$(P(T))$を含む真イデアル（$\\mathrm{ev}_\\gamma(1) = 1_F \\ne 0_F$）として$\\ker(\\mathrm{ev}_\\gamma) = (T^3 + T + 1)$に一致する。したがって$P(T) = T^3 + T + 1$は$F^\\times$の原始元$\\gamma$に対する$\\mathbb{F}_2$上のモニック最小多項式を$1$つ与える。$\\blacksquare$
:::
`,r={"fig-33-01":$};export{r as figures,t as rawExerciseMarkdown,i as rawMarkdown};
