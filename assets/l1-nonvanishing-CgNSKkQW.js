const $=`# 第<!--chnum:l1-nonvanishing-->46<!--/chnum-->章 なぜ$L(1,\\chi)$はゼロにならないのか——非実指標の積不等式と実指標の正値性

直前の<!--ch:dirichlet-l-continuation-->[第45章](./ch45-dirichlet-l-and-prime-sums.md)<!--/ch-->では、$\\gcd(a, q) = 1$に対する素数和の指標平均表示（<!--ref:dirichlet-l-continuation#prop-45-2|§{n}.3 命題 {n}.2-->[§45.3 命題 45.2](./ch45-dirichlet-l-and-prime-sums.md#prop-45-2)<!--/ref-->）を導き、実数$s \\in (1, 2]$を右から$1$へ近づけると主指標$\\chi_0$の項が発散する一方、非主指標$\\chi \\ne \\chi_0$の項は**$L(1, \\chi) \\ne 0$を仮定すれば**有界に留まること（<!--ref:dirichlet-l-continuation#lem-45-2|§{n}.4 補題 {n}.2-->[§45.4 補題 45.2](./ch45-dirichlet-l-and-prime-sums.md#lem-45-2)<!--/ref-->）を示した。

しかも、個別の法$q = 4$では$L(1, \\chi_4) = 1 - \\frac{1}{3} + \\frac{1}{5} - \\frac{1}{7} + \\cdots$を隣り合う$2$項ずつ組にするだけで$L(1, \\chi_4) \\ge \\frac{2}{3} > 0$と確かめられたが、一般の法では同じ手は通用しない。たとえば法$q = 5$の指標$\\chi_1$（$\\chi_1(2) = i$）では$5$の倍数を除く項の係数が$1, i, -i, -1$と複素数を回り、法$q = 8$の実非主指標$\\eta_3$（$n \\equiv 1, 3, 5, 7 \\pmod 8$の順に$\\eta_3(n) = 1, -1, -1, 1$）では奇数項の符号が$+, -, -, +$となって単純に交互には並ばない。<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)で得られたのは級数$\\sum_{n=1}^\\infty \\frac{\\chi(n)}{n}$の収束と$s = 1$での正則性までであり、万一$L(1, \\chi) = 0$となる非主指標が$1$つでもあれば、$\\operatorname{Re}\\log L(s, \\chi) = \\log\\lvert L(s, \\chi)\\rvert$は$s \\to 1+$で負の無限大へ発散し、主指標の極の発散$\\log\\frac{1}{s - 1}$を打ち消してしまい得る。

では、すべての非主ディリクレ指標$\\chi \\ne \\chi_0$に対して**なぜ$L(1, \\chi) \\ne 0$が成り立つのか**、さらに境界直線$\\operatorname{Re}(s) = 1$上の点$s = 1 + it$（$t \\ne 0$）でもなぜ零点が現れないのか——これが本章の問いである。まず<!--ref:l1-nonvanishing#sec-46-1|§{n}.1-->[§46.1](#sec-46-1)<!--/ref-->では、非実指標（$\\chi^2 \\ne \\chi_0$）の場合を三角多項式の積不等式によって退ける。残る実非主指標（$\\chi^2 = \\chi_0$）について、ディリクレは1837年の[\`[Dir1837]\`](../references/bibliography.md#bib-dir1837) §11で、対応する二次形式の類が少なくとも$1$つ存在することから$L(1, \\chi)$の非消滅を説明し、詳しい証明を後の研究に委ねた。

これに対し本書の<!--ref:l1-nonvanishing#sec-46-2|§{n}.2-->[§46.2](#sec-46-2)<!--/ref-->〜<!--ref:l1-nonvanishing#sec-46-3|§{n}.3-->[§46.3](#sec-46-3)<!--/ref-->では、積$\\zeta(s)L(s, \\chi)$のディリクレ級数（係数$\\mathbf{1} * \\chi$は非負で、平方数の項で少なくとも$1$）に1905年のランダウの定理（[\`[Lan1905]\`](../references/bibliography.md#bib-lan1905)、<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->）を適用して実非主指標の$L(1, \\chi) > 0$を証明する。あわせて<!--ref:l1-nonvanishing#sec-46-4|§{n}.4-->[§46.4](#sec-46-4)<!--/ref-->で高さ$t \\ne 0$の境界点$s = 1 + it$における$L(1 + it, \\chi) \\ne 0$も本編内で完結させ、閉半平面$\\operatorname{Re}(s) \\ge 1$の無零点性を確立して次章（<!--ch:primes-in-progressions-->[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）の算術級数定理へ渡す。

---

<a id="sec-46-1"></a>
## §46.1 非実指標での非消滅

::: prereq
### メルテンスの非負三角多項式 | <!--ref:pnt#lem-30-1|第{n}章 §{n}.1 補題 {n}.1-->[第30章 §30.1 補題 30.1](./ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref-->・<!--ref:pnt#thm-30-1|§{n}.2 定理 {n}.1-->[§30.2 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->
すべての実数$\\theta \\in \\mathbb{R}$に対して$3 + 4\\cos\\theta + \\cos 2\\theta = 2(1 + \\cos\\theta)^2 \\ge 0$が成り立つこと。

### 複素指数関数の絶対値・群指標・法$q$のディリクレ指標 | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->・<!--ref:dirichlet-characters#lem-44-1|第{n}章 §{n}.1 補題 {n}.1-->[第44章 §44.1 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref-->・<!--ref:dirichlet-characters#def-44-2|§{n}.2 定義 {n}.2-->[§44.2 定義 44.2](./ch44-dirichlet-characters-and-l-functions.md#def-44-2)<!--/ref-->
$\\lvert e^z\\rvert = e^{\\operatorname{Re} z}$、有限アーベル群の元$g$に対する$g^{\\#G} = 1$、および$\\gcd(n, q) = 1$で$\\lvert\\chi(n)\\rvert = 1$、$\\gcd(n, q) > 1$で$\\chi(n) = 0$となる法$q$の指標の性質。

### ディリクレ$L$関数の正則対数と$\\operatorname{Re}(s) > 0$への接続 | <!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-45-1|§{n}.2 定理 {n}.1-->[§45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->
$\\operatorname{Re}(s) > 1$上の正則対数$\\log L(s, \\chi) = \\sum_{p \\in \\mathcal{P}}\\sum_{k=1}^\\infty \\frac{\\chi(p)^k}{k p^{ks}}$（$\\exp(\\log L(s, \\chi)) = L(s, \\chi)$）、および$\\chi \\ne \\chi_0$の$\\operatorname{Re}(s) > 0$での正則性と$(s - 1)L(s, \\chi_0) \\to \\frac{\\varphi(q)}{q}$。
:::

非主ディリクレ指標$\\chi \\bmod q$は、値域が実数に収まる**実指標**（real character、$\\chi(n) \\in \\{0, 1, -1\\}$）と、虚数を含む**非実指標**（non-real character、あるいは複素指標）の$2$種類に分かれる。法$q = 1, 2, 3, 4, 6$では$\\varphi(q) \\le 2$なので、非実指標は$1$つも現れない。非実指標が初めて登場する最小の法は**$q = 5$**（$\\varphi(5) = 4$）である。

具体的に法$5$で確認してみよう。$(\\mathbb{Z}/5\\mathbb{Z})^\\times$は$2 \\bmod 5$を生成元とする位数$4$の巡回群（$2^1 \\equiv 2,\\ 2^2 \\equiv 4,\\ 2^3 \\equiv 3,\\ 2^4 \\equiv 1 \\pmod 5$）である。ここで$\\chi_1(2) = i$とおく非実指標$\\chi_1 \\bmod 5$と、その$2$乗$\\chi_1^2(n) := \\chi_1(n)^2$の値を並べてみる。

| $n \\bmod 5$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $\\chi_0(n)$ | $0$ | $1$ | $1$ | $1$ | $1$ |
| $\\chi_1(n)$ | $0$ | $1$ | $i$ | $-i$ | $-1$ |
| $\\chi_1^2(n)$ | $0$ | $1$ | $-1$ | $-1$ | $1$ |

この表から読み取れる重要な点は、**$\\chi_1^2(2) = i^2 = -1 \\ne 1 = \\chi_0(2)$**であること、すなわち**$\\chi_1^2$は主指標$\\chi_0$に一致しない**ことである。<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 定理 {n}.1-->[第45章 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)により、主指標でない$\\chi_1^2$に付随する$L(s, \\chi_1^2)$は$s = 1$で極を持たず、正則な有限値$L(1, \\chi_1^2) \\in \\mathbb{C}$をとる。

ではなぜこれが$L(1, \\chi_1) \\ne 0$に直結するのだろうか。<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->で$t \\ne 0$に対し$\\zeta(1 + it) \\ne 0$を示したときに使った非負三角多項式$3 + 4\\cos\\theta + \\cos 2\\theta \\ge 0$を思い出そう。$\\zeta(s)$では$s = \\sigma + it$（虚部は$t$）に対して虚部が$0, t, 2t$の$3$点$\\sigma, \\sigma + it, \\sigma + 2it$を並べたが、$L(s, \\chi)$では実数$s > 1$を保ったまま指標を$\\chi_0, \\chi, \\chi^2$と並べる<!--mn:mn-46-1-->。すると$\\chi$が非実指標である限り$\\chi^2 \\ne \\chi_0$が成り立って$L(s, \\chi^2)$は$s = 1$で正則となり、実軸$s \\to 1+$で$L(s, \\chi_0)^3 = O_q\\bigl((s - 1)^{-3}\\bigr)$である一方、仮定$L(1, \\chi) = 0$（重零点でもよい）の下で$\\lvert L(s, \\chi)\\rvert^4 = O_{q, \\chi}\\bigl((s - 1)^4\\bigr)$となるため、積不等式$L(s, \\chi_0)^3\\lvert L(s, \\chi)\\rvert^4\\lvert L(s, \\chi^2)\\rvert \\ge 1$の左辺が$0$に収束して矛盾が起きる。

::: margin mn-46-1 | 虚数方向の移動との対比 | 指標を$\\chi_0, \\chi, \\chi^2$と並べる
$n^{-\\sigma - it} = n^{-\\sigma}e^{-it\\log n}$において虚部を$t \\mapsto 2t$とすることは位相因子$e^{-it\\log n}$を$2$乗することに相当します。ディリクレ$L$関数で実数$s > 1$に固定したまま$\\chi \\mapsto \\chi^2$とすることも、$p \\nmid q$なる素数$p$ごとの位相因子$\\chi(p) = e^{i\\theta_p}$を$2$乗して$\\chi^2(p) = e^{2i\\theta_p}$を作っている点で同じ構造を持っています（$p \\mid q$では$\\chi(p) = \\chi^2(p) = 0$です）。
:::

この仕組みを一般の法$q \\in \\mathbb{N}$に対して厳密に定式化し、証明しよう。

<a id="thm-46-1"></a>
> **定理 46.1（非実ディリクレ指標の特徴づけと$L(1, \\chi) \\ne 0$）**
> $q \\in \\mathbb{N}$とし、$\\chi \\bmod q$を法$q$のディリクレ指標とする。
>
> 1. **非実指標と$\\chi^2 \\ne \\chi_0$の同値性**
>    各$n \\in \\mathbb{Z}$に対して$\\chi^2(n) := \\chi(n)^2$および$\\overline{\\chi}(n) := \\overline{\\chi(n)}$と定めると、$\\chi^2$と$\\overline{\\chi}$はいずれも法$q$のディリクレ指標である。また、次の$3$つの条件は互いに同値である。
>
>    - (a) $\\chi$は**非実指標**である（ある$n \\in \\mathbb{Z}$に対して$\\chi(n) \\notin \\mathbb{R}$となる）。
>    - (b) $\\overline{\\chi} \\ne \\chi$。
>    - (c) $\\chi^2 \\ne \\chi_0$。
> 2. **実半直線$s > 1$上の$3$-$4$-$1$積不等式**
>    任意の実数$s > 1$および任意の法$q$のディリクレ指標$\\chi$（実指標であってもよい）に対して、
>
>    $$
>    L(s, \\chi_0)^3\\,\\bigl\\lvert L(s, \\chi)\\bigr\\rvert^4\\,\\bigl\\lvert L(s, \\chi^2)\\bigr\\rvert \\ge 1
>    $$
>
>    が成り立つ。
> 3. **非実指標における非消滅**
>    $\\chi$が法$q$の非実ディリクレ指標であるならば、$L(1, \\chi) \\ne 0$が成り立つ。

**証明.** **(1)** $\\chi^2$と$\\overline{\\chi}$が周期$q$・完全乗法性・$\\gcd(n, q) > 1$で$0$・$\\gcd(n, q) = 1$で非零という法$q$のディリクレ指標の条件（<!--ref:dirichlet-characters#def-44-2|第{n}章 定義 {n}.2-->[第44章 定義 44.2](./ch44-dirichlet-characters-and-l-functions.md#def-44-2)<!--/ref-->）を満たすことは、積と複素共役がそれぞれ乗法的であることから、定義に沿って順に確かめられる。

次に、$\\gcd(n, q) > 1$を満たす整数$n$では常に$\\chi(n) = 0 \\in \\mathbb{R}$であり、$\\overline{\\chi(n)} = 0 = \\chi(n)$および$\\chi^2(n) = 0 = \\chi_0(n)$が成り立つ。他方、$\\gcd(n, q) = 1$のときは<!--ref:dirichlet-characters#lem-44-1|第{n}章 §{n}.1 補題 {n}.1-->[第44章 §44.1 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref-->と<!--ref:dirichlet-characters#def-44-2|§{n}.2 定義 {n}.2-->[§44.2 定義 44.2](./ch44-dirichlet-characters-and-l-functions.md#def-44-2)<!--/ref-->より$\\chi(n)^{\\varphi(q)} = 1$（$q = 1$でも$\\varphi(1) = 1$で成立）であるから、$\\lvert\\chi(n)\\rvert = 1$であり、$\\overline{\\chi(n)} = \\chi(n)^{-1}$かつ$\\chi_0(n) = 1$が成り立つ。

絶対値$1$の複素数$z \\in \\mathbb{C}$（$\\lvert z\\rvert = 1$）に対しては、$\\overline{z} = z^{-1}$ゆえ

$$
z \\in \\mathbb{R}
\\iff \\overline{z} = z
\\iff z^{-1} = z
\\iff z^2 = 1
$$

が成り立つ。これをすべての$\\gcd(n, q) = 1$なる$n$について$z = \\chi(n)$へ適用して否定をとれば、(a)「ある$n$で$\\chi(n) \\notin \\mathbb{R}$」、(b)「ある$n$で$\\overline{\\chi(n)} \\ne \\chi(n)$」、(c)「ある$n$で$\\chi^2(n) \\ne \\chi_0(n)$」の$3$条件が互いに同値であることが示される。

**(2)** 実数$s > 1$を固定する。$p \\in \\mathcal{P}$について、$p \\mid q$ならばすべての指標で$\\chi_0(p) = \\chi(p) = \\chi^2(p) = 0$である。一方、$p \\nmid q$ならば$\\lvert\\chi(p)\\rvert = 1$ゆえある実数$\\theta_p \\in \\mathbb{R}$をとって$\\chi(p) = e^{i\\theta_p}$と書ける。このとき任意の$k \\in \\mathbb{N}$に対して

$$
\\begin{aligned}
\\chi_0(p)^k &= 1, \\\\
\\operatorname{Re}\\bigl(\\chi(p)^k\\bigr) &= \\operatorname{Re}\\bigl(e^{ik\\theta_p}\\bigr) = \\cos(k\\theta_p), \\\\
\\operatorname{Re}\\bigl(\\chi^2(p)^k\\bigr) &= \\operatorname{Re}\\bigl(e^{2ik\\theta_p}\\bigr) = \\cos(2k\\theta_p)
\\end{aligned}
$$

が成り立つ。<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)の級数表示$\\log L(s, \\psi) = \\sum_{p \\in \\mathcal{P}}\\sum_{k=1}^\\infty \\frac{\\psi(p)^k}{k p^{ks}}$は$s > 1$で絶対収束するので実部と和を交換でき、<!--ref:pnt#lem-30-1|第{n}章 §{n}.1 補題 {n}.1-->[第30章 §30.1 補題 30.1](./ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref--> (1)（$3 + 4\\cos\\theta + \\cos 2\\theta = 2(1 + \\cos\\theta)^2 \\ge 0$）より

$$
\\begin{aligned}
&3\\log L(s, \\chi_0) + 4\\operatorname{Re}\\log L(s, \\chi) \\\\
&\\qquad + \\operatorname{Re}\\log L(s, \\chi^2) \\\\
&\\quad = \\sum_{p \\nmid q}\\sum_{k=1}^\\infty \\frac{3 + 4\\cos(k\\theta_p) + \\cos(2k\\theta_p)}{k\\,p^{ks}} \\\\
&\\quad \\ge 0
\\end{aligned}
$$

を得る。

実数$s > 1$では$\\log L(s, \\chi_0) \\in \\mathbb{R}$かつ$\\exp\\bigl(\\log L(s, \\psi)\\bigr) = L(s, \\psi)$（<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)）が成り立つため、<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (2)の公式$\\lvert e^z\\rvert = e^{\\operatorname{Re} z}$と$e^x$の単調増加性から、両辺の指数関数をとれば

$$
\\begin{aligned}
&L(s, \\chi_0)^3\\,\\bigl\\lvert L(s, \\chi)\\bigr\\rvert^4\\,\\bigl\\lvert L(s, \\chi^2)\\bigr\\rvert \\\\
&\\quad = \\exp\\bigl(3\\log L(s, \\chi_0) + 4\\operatorname{Re}\\log L(s, \\chi) \\\\
&\\qquad\\qquad + \\operatorname{Re}\\log L(s, \\chi^2)\\bigr) \\ge e^0 = 1
\\end{aligned}
$$

が証明される。

**(3)** $\\chi$を法$q$の非実指標とする。$\\chi_0$は実数値のみをとるため$\\chi \\ne \\chi_0$であり、さらに(1)の同値性から**$\\chi^2 \\ne \\chi_0$**である。背理法により$L(1, \\chi) = 0$と仮定して矛盾を導こう。

<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 定理 {n}.1-->[第45章 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)により、$\\chi \\ne \\chi_0$かつ$\\chi^2 \\ne \\chi_0$であるから、$L(s, \\chi)$と$L(s, \\chi^2)$の双方が開半平面$\\operatorname{Re}(s) > 0$で正則である。とくに$s = 1$で$L(s, \\chi)$は微分可能であり、$L(1, \\chi) = 0$の仮定のもとで

$$
\\begin{aligned}
\\lim_{s \\to 1+}\\frac{L(s, \\chi)}{s - 1}
&= \\lim_{s \\to 1+}\\frac{L(s, \\chi) - L(1, \\chi)}{s - 1} \\\\
&= L'(1, \\chi) \\in \\mathbb{C}
\\end{aligned}
$$

および連続性から$\\lim_{s \\to 1+} L(s, \\chi^2) = L(1, \\chi^2) \\in \\mathbb{C}$が有限値として存在する。一方、主指標に対しては<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 定理 {n}.1-->[第45章 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (2)より$\\lim_{s \\to 1+}(s - 1)L(s, \\chi_0) = \\frac{\\varphi(q)}{q}$が成り立つ。

ここで実数$s > 1$に対して(2)の不等式を整理すると、$s - 1 > 0$ゆえ

$$
\\begin{aligned}
&(s - 1)\\cdot\\bigl((s - 1)L(s, \\chi_0)\\bigr)^3 \\\\
&\\qquad \\cdot\\left\\lvert\\frac{L(s, \\chi)}{s - 1}\\right\\rvert^4\\cdot\\bigl\\lvert L(s, \\chi^2)\\bigr\\rvert \\\\
&\\quad = L(s, \\chi_0)^3\\,\\bigl\\lvert L(s, \\chi)\\bigr\\rvert^4\\,\\bigl\\lvert L(s, \\chi^2)\\bigr\\rvert \\ge 1
\\end{aligned}
$$

となる。左辺の$4$つの因子のうち、$(s - 1)$は$s \\to 1+$で$0$に収束し、残る$3$つの因子はいずれも有限極限（$\\bigl(\\frac{\\varphi(q)}{q}\\bigr)^3$、$\\lvert L'(1, \\chi)\\rvert^4$、$\\lvert L(1, \\chi^2)\\rvert$）に収束する。したがって左辺全体は$s \\to 1+$で$0$に収束し、$0 \\ge 1$という矛盾が生じる。よって$L(1, \\chi) \\ne 0$である。$\\blacksquare$

なぜこの論証は**実非主指標**では止まってしまうのだろうか。その理由は<!--ref:l1-nonvanishing#thm-46-1|定理 {n}.1-->[定理 46.1](#thm-46-1)<!--/ref--> (1)の対偶にある。$\\chi$が実非主指標（すなわち$\\chi \\ne \\chi_0$かつすべての$n$で$\\chi(n) \\in \\{0, 1, -1\\}$）であるとき、$\\chi^2 = \\chi_0$が成り立ってしまう。

すると(2)の左辺の第$3$因子$L(s, \\chi^2)$は$L(s, \\chi_0)$に一致し、**実点$s = 1$（高さ$t = 0$）に**やはり$1$位の極を持つ。したがって$L(s, \\chi_0)^3 \\lvert L(s, \\chi)\\rvert^4 L(s, \\chi_0) = L(s, \\chi_0)^4 \\lvert L(s, \\chi)\\rvert^4$の形になり、仮に$s = 1$が$L(s, \\chi)$の単純零点（$L(1, \\chi) = 0,\\ L'(1, \\chi) \\ne 0$）であるとすると、$s \\to 1+$で$(s - 1)^{-4}\\cdot(s - 1)^4 = 1$と極の位数と零点の位数が相殺し、正の有限定数に収束するため、次数比較だけでは矛盾を引き出せない<!--mn:mn-46-2-->。

::: margin mn-46-2 | 実指標における相殺 | 次数比較だけでは矛盾を引き出せない
実指標のもう$1$つの見方として、法$q$の全指標を掛け合わせた積$P_q(s) := \\prod_{\\psi \\bmod q} L(s, \\psi) \\ge 1$（実数$s > 1$）を使う方法があります（<!--ex:l1-nonvanishing#exr-46-1|問題 {n}.1-->[問題 46.1](../exercises/ex46.md#exr-46-1)<!--/ex-->）。非実指標$\\chi$で$L(1, \\chi) = 0$なら共役$\\overline{\\chi} \\ne \\chi$も$L(1, \\overline{\\chi}) = 0$となるため$2$個以上の零点因子が得られますが、実指標では$\\overline{\\chi} = \\chi$ゆえ仮定からは零点因子が$1$個しか保証されず、単純零点で他の因子がすべて非零なら主指標の極と$1$対$1$に相殺し得るため、次数比較だけでは排除できません。
:::

つまり、実指標で止まるのはあくまで**$t = 0$の実点$s = 1$**において第$3$因子の極$s = 1$と衝突するためである（高さ$t \\ne 0$の境界点$s = 1 + it$では第$3$因子の評価点が$1 + 2it \\ne 1$に外れるため、この障害は消える）。まず実点$s = 1$における実非主指標の壁を乗り越える仕掛けを次節で用意しよう。

---

<a id="sec-46-2"></a>
## §46.2 実非主指標の畳み込み$\\mathbf{1}*\\chi$の非負性と$\\zeta(s)L(s,\\chi)$の収束軸

::: prereq
### 算術の基本定理・定数関数$\\mathbf{1}$・ディリクレ畳み込み | <!--ref:arithmetic-abel#thm-2-1|第{n}章 §{n}.1 定理 {n}.1-->[第2章 §2.1 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->・<!--ref:arithmetic-abel#def-2-2|§{n}.2 定義 {n}.2-->[§2.2 定義 2.2](./ch02-arithmetic-and-abel-summation.md#def-2-2)<!--/ref-->・<!--ref:arithmetic-abel#def-2-3|定義 {n}.3-->[定義 2.3](./ch02-arithmetic-and-abel-summation.md#def-2-3)<!--/ref-->
素因数分解の一意性、定数関数$\\mathbf{1}(n) = 1$、およびディリクレ畳み込み$(f * g)(n) = \\sum_{d \\mid n} f(d)g(n/d)$。

### ディリクレ級数の積公式・乗法的関数・調和級数の発散 | <!--ref:zeta-euler#lem-4-1|第{n}章 §{n}.1 補題 {n}.1-->[第4章 §4.1 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->・<!--ref:zeta-euler#thm-4-2|§{n}.2 定理 {n}.2-->[§4.2 定理 4.2](./ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref-->・<!--ref:zeta-euler#def-4-2|§{n}.3 定義 {n}.2-->[§4.3 定義 4.2](./ch04-zeta-and-euler-product.md#def-4-2)<!--/ref-->
$\\sum_{n=1}^\\infty n^{-1} = \\infty$、絶対収束ディリクレ級数の畳み込み積公式、および乗法的関数の定義。

### べき級数・一致の定理・$\\zeta(s)$の$\\Omega_+$接続・除去可能特異点 | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->・<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|§{n}.4 定理 {n}.5-->[§8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
正則関数のテイラー展開（零点での因数分解$(s - s_0)h(s)$）、除去可能特異点の正則補完、一致の定理、および$(s - 1)\\zeta(s)$の$\\operatorname{Re}(s) > 0$上の正則性。

### 非負係数ディリクレ級数の収束軸とランダウの定理 | <!--ref:landau-positivity#def-42-1|第{n}章 §{n}.1 定義 {n}.1-->[第42章 §42.1 定義 42.1](./ch42-landau-positivity-and-oscillation.md#def-42-1)<!--/ref-->・<!--ref:landau-positivity#thm-42-1|定理 {n}.1-->[定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->
非負係数ディリクレ級数の収束軸$\\sigma_c$の定義、および$\\sigma_c \\in \\mathbb{R}$が有限のとき和関数は実点$s = \\sigma_c$のいかなる近傍へも正則延長できないというランダウの定理。

### ディリクレ$L$関数の正則接続と非実指標の非消滅 | <!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-45-1|§{n}.2 定理 {n}.1-->[§45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->・<!--ref:l1-nonvanishing#thm-46-1|§{n}.1 定理 {n}.1-->[§46.1 定理 46.1](#thm-46-1)<!--/ref-->
$\\operatorname{Re}(s) > 1$上の絶対収束級数、$\\chi \\ne \\chi_0$の$\\operatorname{Re}(s) > 0$上の正則性、および非実指標に対する$L(1, \\chi) \\ne 0$。
:::

実非主指標$\\chi \\bmod q$（$\\chi \\ne \\chi_0$、値は$\\{0, 1, -1\\}$）で$L(1, \\chi) = 0$という事態を排除するには、極の性質ではなく**係数の非負性**から制約を引き出す発想に転じる。注目するのは、主指標との積$L(s, \\chi_0)L(s, \\chi)$ではなく、リーマンゼータ関数$\\zeta(s)$との積

$$
F(s) := \\zeta(s)L(s, \\chi)
$$

である。

もし万一$L(1, \\chi) = 0$が起きたとすると、$\\zeta(s)$が$s = 1$に持つ$1$位の極と$L(s, \\chi)$の$s = 1$の零点が打ち消し合い、積$\\zeta(s)L(s, \\chi)$は右半平面$\\operatorname{Re}(s) > 0$全体で極を$1$つも持たない正則関数になってしまう。では、この積$F(s)$をディリクレ級数$\\sum_{n=1}^\\infty f(n)n^{-s}$に展開したとき、係数$f(n)$はどのような姿をしているだろうか。

ここで$\\zeta(s)$の係数は主指標$\\chi_0$ではなく、すべての$n \\in \\mathbb{N}$に対して$\\mathbf{1}(n) = 1$をとる定数関数$\\mathbf{1}$であることに注意したい。したがって係数関数$f$は**$f := \\mathbf{1} * \\chi$**、すなわち

$$
f(n) := (\\mathbf{1} * \\chi)(n) = \\sum_{d \\mid n} \\chi(d) \\qquad (n \\in \\mathbb{N})
$$

で与えられる。<!--ex:dirichlet-characters#exr-44-3|第{n}章 問題 {n}.3-->[第44章 問題 44.3](../exercises/ex44.md#exr-44-3)<!--/ex--> (2)では奇素数法の二次指標についてこの畳み込みを観察したが、一般の法$q$の実指標$\\chi$でも同じ非負性が成り立つかを、まず法$q = 4$の実指標$\\chi_4$について小さな自然数$n$で手計算してみよう。

| $n$ | 約数$d \\mid n$ | $\\chi_4(d)$の並び | $f(n) = \\sum_{d \\mid n}\\chi_4(d)$ | 備考 |
| :--- | :--- | :--- | :--- | :--- |
| $1$ | $1$ | $1$ | $1$ | 平方数$1^2$ |
| $2$ | $1, 2$ | $1, 0$ | $1$ | 法$4$を割る素数$2$の冪 |
| $3$ | $1, 3$ | $1, -1$ | $0$ | $\\chi_4(3) = -1$ |
| $4$ | $1, 2, 4$ | $1, 0, 0$ | $1$ | 平方数$2^2$（法$4$を割る素数$2$の冪） |
| $5$ | $1, 5$ | $1, 1$ | $2$ | $\\chi_4(5) = +1$ |
| $6$ | $1, 2, 3, 6$ | $1, 0, -1, 0$ | $0$ | $2 \\cdot 3$ |
| $8$ | $1, 2, 4, 8$ | $1, 0, 0, 0$ | $1$ | 法$4$を割る素数$2$の冪 |
| $9$ | $1, 3, 9$ | $1, -1, 1$ | $1$ | 平方数$3^2$ |
| $12$ | $1, 2, 3, 4, 6, 12$ | $1, 0, -1, 0, 0, 0$ | $0$ | $4 \\cdot 3$ |
| $16$ | $1, 2, 4, 8, 16$ | $1, 0, 0, 0, 0$ | $1$ | 平方数$4^2$ |
| $25$ | $1, 5, 25$ | $1, 1, 1$ | $3$ | 平方数$5^2$ |

この表には$2$つの重要な事実がはっきりと現れている。第$1$に、法$4$を割り切る素数$p = 2$では$\\chi_4(2^j) = 0$（$j \\ge 1$）であっても、$d = 1$の項$\\chi_4(1) = 1$が必ず残るため、**$f(2^k) = 1$**となって$0$には潰れない。第$2$に、$\\chi_4(3) = -1$となる素数$p = 3$でも偶数乗の$9 = 3^2$では$1 - 1 + 1 = 1$と正に戻り、表のすべての$n$で**$f(n) \\ge 0$**となり、しかもすべての平方数$n = m^2$では**$f(m^2) \\ge 1$**と常に正の下界で抑えられている<!--mn:mn-46-3-->。

::: margin mn-46-3 | 定数関数との畳み込みを使う理由 | 常に正の下界で抑えられている
もし$\\mathbf{1}$の代わりに主指標$\\chi_0$を使って$L(s, \\chi_0)L(s, \\chi)$を考えると、$p \\mid q$で$\\chi_0(p^k) = \\chi(p^k) = 0$（$k \\ge 1$）となるため$(\\chi_0 * \\chi)(p^k) = 0$になります。もっとも$m \\equiv 1 \\pmod q$（$m = kq + 1$）の項に限った部分和を$\\frac{1}{q}\\sum_{k=0}^{K-1}\\frac{1}{k + 1}$と比べれば$\\sum_{\\gcd(m, q)=1} \\frac{1}{m} = \\infty$の発散は同様に導けますが、$\\mathbf{1} * \\chi$ではすべての素数$p \\mid q$で$f(p^k) = 1$となり、全平方数$m^2$で一様に$f(m^2) \\ge 1$が保たれます。
:::

この$2$つの性質は、一般の法$q$の任意の実指標$\\chi$に対してそのまま成り立ち、$\\sum_{n=1}^\\infty f(n)n^{-s}$の収束軸$\\sigma_c$を$\\frac{1}{2} \\le \\sigma_c \\le 1$の有限区間に閉じ込める。

<a id="lem-46-1"></a>
> **補題 46.1（実指標に対する$\\mathbf{1} * \\chi$の非負性・平方数下界と収束軸）**
> $q \\in \\mathbb{N}$とし、$\\chi \\bmod q$を実ディリクレ指標（すべての$n \\in \\mathbb{Z}$で$\\chi(n) \\in \\{0, 1, -1\\}$）とする。数論的関数$f := \\mathbf{1} * \\chi$（すなわち$f(n) := \\sum_{d \\mid n}\\chi(d)$）に対して次が成り立つ。
>
> 1. **乗法性と素数冪での値**
>    $f$は乗法的関数であり、任意の素数$p \\in \\mathcal{P}$と整数$k \\in \\mathbb{N}$に対して
>
>    $$
>    f(p^k) = \\sum_{j=0}^k \\chi(p)^j
>    = \\begin{cases}
>    1 & (p \\mid q,\\text{ すなわち }\\chi(p) = 0), \\\\
>    k + 1 & (p \\nmid q\\text{ かつ }\\chi(p) = 1), \\\\
>    1 & (p \\nmid q,\\ \\chi(p) = -1\\text{ かつ }k\\text{ が偶数}), \\\\
>    0 & (p \\nmid q,\\ \\chi(p) = -1\\text{ かつ }k\\text{ が奇数})
>    \\end{cases}
>    $$
>
>    が成り立つ（また$f(1) = 1$である）。
> 2. **非負性と平方数での下界**
>    すべての$n \\in \\mathbb{N}$に対して$f(n) \\ge 0$が成り立つ。さらにすべての平方数$n = m^2$（$m \\in \\mathbb{N}$）に対して$f(m^2) \\ge 1$が成り立つ。
> 3. **積表示と収束軸の範囲**
>    ディリクレ級数$F(s) := \\sum_{n=1}^\\infty \\frac{f(n)}{n^s}$は開半平面$\\operatorname{Re}(s) > 1$上で絶対収束して正則関数を定め、$\\operatorname{Re}(s) > 1$全体で
>
>    $$
>    F(s) = \\zeta(s)L(s, \\chi)
>    $$
>
>    を満たす。さらに<!--ref:landau-positivity#def-42-1|第{n}章 §{n}.1 定義 {n}.1-->[第42章 §42.1 定義 42.1](./ch42-landau-positivity-and-oscillation.md#def-42-1)<!--/ref-->の意味における非負係数ディリクレ級数$F(s)$の収束軸$\\sigma_c$は有限の実数であり、
>
>    $$
>    \\frac{1}{2} \\le \\sigma_c \\le 1
>    $$
>
>    を満たす。

**証明.** **(1)** 互いに素な自然数$m, n \\in \\mathbb{N}$（$\\gcd(m, n) = 1$）をとる。<!--ref:arithmetic-abel#thm-2-1|第{n}章 §{n}.1 定理 {n}.1-->[第2章 §2.1 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->（算術の基本定理）により、$mn$の正の約数$d$は$m$の約数$d_1 \\mid m$と$n$の約数$d_2 \\mid n$の積$d = d_1 d_2$としてただ$1$通りに表され、その逆も成り立つ。$\\chi$は完全乗法的（$\\chi(d_1 d_2) = \\chi(d_1)\\chi(d_2)$）であるから、

$$
\\begin{aligned}
f(mn)
&= \\sum_{d \\mid mn}\\chi(d) \\\\
&= \\sum_{d_1 \\mid m}\\sum_{d_2 \\mid n}\\chi(d_1)\\chi(d_2) \\\\
&= \\left(\\sum_{d_1 \\mid m}\\chi(d_1)\\right)\\left(\\sum_{d_2 \\mid n}\\chi(d_2)\\right) \\\\
&= f(m)f(n)
\\end{aligned}
$$

が成り立つ。また$f(1) = \\chi(1) = 1 \\ne 0$であるため、$f$は乗法的関数である（<!--ref:zeta-euler#def-4-2|第{n}章 定義 {n}.2-->[第4章 定義 4.2](./ch04-zeta-and-euler-product.md#def-4-2)<!--/ref-->）。

次に$p \\in \\mathcal{P}$と$k \\in \\mathbb{N}$に対して、$p^k$の正の約数は$1, p, p^2, \\dots, p^k$のみである。$\\chi(p^j) = \\chi(p)^j$（$j \\ge 1$、かつ$j = 0$のときは$\\chi(1) = 1$）であるから、規約$0^0 := 1$のもとで$f(p^k) = \\sum_{j=0}^k \\chi(p)^j$となる。$p \\mid q$のときは$\\chi(p) = 0$より$j = 0$の項$1$のみが残り$f(p^k) = 1$となる（$L(s, \\chi)$のオイラー積でも$p \\mid q$の局所因子は$1$であり、$\\zeta(s)$の局所因子$(1 - p^{-s})^{-1} = \\sum_{k=0}^\\infty p^{-ks}$だけがそのまま残る）。$p \\nmid q$では$\\chi(p) \\in \\{1, -1\\}$であり、$\\chi(p) = 1$なら$k + 1$個すべての項が$1$ゆえ$k + 1$、$\\chi(p) = -1$なら$(-1)^j$の和が$k$の偶奇に応じて$1$または$0$となる。

**(2)** 任意の$n \\in \\mathbb{N}$をとり、素因数分解を$n = \\prod_{p \\mid n} p^{\\nu_p(n)}$とする。各素数冪$p^{\\nu_p(n)}$は互いに素であるため、$f$の乗法性より

$$
f(n) = \\prod_{p \\mid n} f\\bigl(p^{\\nu_p(n)}\\bigr)
$$

である（$n = 1$では空積$1$）。(1)によりすべての素数冪因子$f(p^k)$が$0$以上であるから、積$f(n)$も$0$以上となる。さらに$n = m^2$（$m \\in \\mathbb{N}$）のときは、すべての素数$p$で指数$\\nu_p(m^2) = 2\\nu_p(m)$が**偶数**になる。(1)より偶数乗の素数冪$p^{2r}$（$r \\ge 1$）では$\\chi(p) = 0, 1, -1$のいずれの場合も$f(p^{2r}) \\ge 1$が成り立つため、すべての因子が$1$以上となり$f(m^2) \\ge 1$が従う。

**(3)** まず任意の実数$\\sigma_0 > 1$で$\\sum_{n=1}^\\infty n^{-\\sigma_0} < \\infty$かつ$\\sum_{n=1}^\\infty \\lvert\\chi(n)\\rvert n^{-\\sigma_0} \\le \\sum_{n=1}^\\infty n^{-\\sigma_0} < \\infty$である。よって実数$s = \\sigma_0 > 1$では<!--ref:zeta-euler#thm-4-2|第{n}章 §{n}.2 定理 {n}.2-->[第4章 §4.2 定理 4.2](./ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref--> (2)（畳み込み積公式）を適用でき、級数$F(\\sigma_0) = \\sum_{n=1}^\\infty \\frac{(\\mathbf{1} * \\chi)(n)}{n^{\\sigma_0}}$は絶対収束して$F(\\sigma_0) = \\zeta(\\sigma_0)L(\\sigma_0, \\chi)$を満たす。

任意の実数$\\sigma_0 > 1$で$F(\\sigma_0)$が絶対収束するため、<!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (1)により$F(s)$は$\\operatorname{Re}(s) > 1$全体で絶対収束し正則な関数を定める。他方、$\\zeta(s)L(s, \\chi)$も$\\operatorname{Re}(s) > 1$で正則であり、実区間$(1, \\infty)$上で$F(s) = \\zeta(s)L(s, \\chi)$に一致するから、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）によって$\\operatorname{Re}(s) > 1$全体で$F(s) = \\zeta(s)L(s, \\chi)$が成り立つ。

最後に収束軸$\\sigma_c$の範囲を定める。任意の実数$s > 1$で$F(s)$は収束するため、<!--ref:landau-positivity#def-42-1|第{n}章 定義 {n}.1-->[第42章 定義 42.1](./ch42-landau-positivity-and-oscillation.md#def-42-1)<!--/ref-->により$\\sigma_c \\le 1$である。一方、実数$s = \\frac{1}{2}$における部分和を下から評価しよう。任意の整数$M \\in \\mathbb{N}$に対し、$1 \\le m \\le M$を満たす平方数$n = m^2$はすべて$1 \\le n \\le M^2$に含まれる。(2)の$f(n) \\ge 0$と$f(m^2) \\ge 1$を用いると、

$$
\\sum_{n=1}^{M^2} \\frac{f(n)}{n^{1/2}}
\\ge \\sum_{m=1}^M \\frac{f(m^2)}{(m^2)^{1/2}}
\\ge \\sum_{m=1}^M \\frac{1}{m}
$$

が成り立つ。<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1)により調和級数$\\sum_{m=1}^M \\frac{1}{m}$は$M \\to \\infty$で$+\\infty$へ発散するため、$\\sum_{n=1}^\\infty f(n)n^{-1/2}$は発散する。したがって収束軸の定義より$\\sigma_c \\ge \\frac{1}{2}$でなければならず、あわせて$\\frac{1}{2} \\le \\sigma_c \\le 1$が確定する。$\\blacksquare$

このように$F(s) = \\zeta(s)L(s, \\chi)$の収束軸$\\sigma_c$が必ず閉区間$[\\frac{1}{2}, 1]$——すなわち開半平面$\\operatorname{Re}(s) > 0$の内部——に閉じ込められたことで、もし$L(1, \\chi) = 0$なら$F(s)$が$\\operatorname{Re}(s) > 0$全域で正則になってしまい、ランダウの定理と正面から衝突する舞台が整った。次節（<!--ref:l1-nonvanishing#sec-46-3|§{n}.3-->[§46.3](#sec-46-3)<!--/ref-->）でその矛盾から実点$s = 1$での非消滅$L(1, \\chi) \\ne 0$を確定させ、続く<!--ref:l1-nonvanishing#sec-46-4|§{n}.4-->[§46.4](#sec-46-4)<!--/ref-->で境界直線$\\operatorname{Re}(s) = 1$全体および閉半平面$\\operatorname{Re}(s) \\ge 1$の無零点性まで閉じよう。

---

<a id="sec-46-3"></a>
## §46.3 ランダウの正値性定理による実非主指標の$L(1,\\chi) \\ne 0$の証明

::: prereq
### べき級数展開・一致の定理・$\\zeta(s)$の$\\Omega_+$接続・除去可能特異点 | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->・<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|§{n}.4 定理 {n}.5-->[§8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
正則関数のテイラー展開、一致の定理、$(s - 1)\\zeta(s)$の$\\operatorname{Re}(s) > 0$上の正則性、および除去可能特異点の正則補完。

### 非負係数ディリクレ級数に対するランダウの正値性定理 | <!--ref:landau-positivity#thm-42-1|第{n}章 §{n}.1 定理 {n}.1-->[第42章 §42.1 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->
収束軸$\\sigma_c \\in \\mathbb{R}$が有限である非負係数ディリクレ級数の和関数は、実点$s = \\sigma_c$のいかなる開近傍へも正則延長できないこと。

### ディリクレ指標・正則対数と非主指標$L(s, \\chi)$の$\\operatorname{Re}(s) > 0$への接続 | <!--ref:dirichlet-characters#def-44-2|第{n}章 §{n}.2 定義 {n}.2-->[第44章 §44.2 定義 44.2](./ch44-dirichlet-characters-and-l-functions.md#def-44-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-45-1|§{n}.2 定理 {n}.1-->[§45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->
法$q$のディリクレ指標の定義、$\\operatorname{Re}(s) > 1$上の正則対数級数$\\log L(s, \\chi)$（$\\exp(\\log L(s, \\chi)) = L(s, \\chi)$）、および非主指標$\\chi \\ne \\chi_0$に対する$L(s, \\chi)$の$\\operatorname{Re}(s) > 0$での正則性。

### 非実指標の非消滅と$\\mathbf{1} * \\chi$の収束軸評価 | <!--ref:l1-nonvanishing#thm-46-1|§{n}.1 定理 {n}.1-->[§46.1 定理 46.1](#thm-46-1)<!--/ref-->・<!--ref:l1-nonvanishing#lem-46-1|§{n}.2 補題 {n}.1-->[§46.2 補題 46.1](#lem-46-1)<!--/ref-->
非実指標に対する$L(1, \\chi) \\ne 0$、および実指標に対する$F(s) = \\zeta(s)L(s, \\chi) = \\sum_{n=1}^\\infty (\\mathbf{1} * \\chi)(n)n^{-s}$の収束軸評価$\\frac{1}{2} \\le \\sigma_c \\le 1$。
:::

ここで準備は整った。**エドムント・ランダウ**（Edmund Landau）の正値性定理（<!--ref:landau-positivity#thm-42-1|第{n}章 §{n}.1 定理 {n}.1-->[第42章 §42.1 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (1)）によれば、有限の収束軸$\\sigma_c \\in \\mathbb{R}$を持つ非負係数ディリクレ級数の和関数は、実点$s = \\sigma_c$を含むいかなる開近傍へも正則に延長できない。この事実と$F(s) = \\zeta(s)L(s, \\chi)$の解析接続を突き合わせて$L(1, \\chi) = 0$を排除しよう。

<a id="prop-46-1"></a>
> **命題 46.1（実非主指標および一般の非主指標に対する$L(1, \\chi) \\ne 0$）**
> 1. **実非主指標に対する非消滅と正値性**
>    $q \\in \\mathbb{N}$とし、$\\chi \\bmod q$を実非主ディリクレ指標（$\\chi \\ne \\chi_0$かつすべての$n \\in \\mathbb{Z}$で$\\chi(n) \\in \\{0, 1, -1\\}$）とする。このとき
>
>    $$
>    L(1, \\chi) > 0
>    $$
>
>    が成り立つ（とくに$L(1, \\chi) \\ne 0$である）。
> 2. **すべての非主指標に対する非消滅**
>    任意の$q \\in \\mathbb{N}$と任意の非主ディリクレ指標$\\chi \\bmod q$（$\\chi \\ne \\chi_0$）に対して、$L(1, \\chi) \\ne 0$が成り立つ。

**証明.** **(1)** 背理法により$L(1, \\chi) = 0$と仮定して矛盾を導く。

まず<!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)により、$g_0(s) := (s - 1)\\zeta(s)$（$s = 1$では値$1$で補完したもの）は開半平面$\\Omega_0 := \\{s \\in \\mathbb{C} : \\operatorname{Re}(s) > 0\\}$全体で正則な関数である。一方、$\\chi \\ne \\chi_0$に対して<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 定理 {n}.1-->[第45章 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)より$L(s, \\chi)$は$\\Omega_0$全体で正則である。

いま$L(1, \\chi) = 0$と仮定しているので、<!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)（べき級数展開）を点$s = 1$の周りの開円板$D(1, 1) \\subset \\Omega_0$に適用すると、定数項が$L(1, \\chi) = 0$であるから

$$
\\begin{aligned}
L(s, \\chi)
&= \\sum_{k=1}^\\infty c_k (s - 1)^k \\\\
&= (s - 1)\\sum_{k=1}^\\infty c_k (s - 1)^{k-1} \\qquad (s \\in D(1, 1))
\\end{aligned}
$$

と表される（$c_1 = L'(1, \\chi)$）。したがって

$$
h_\\chi(s) := \\begin{cases}
\\dfrac{L(s, \\chi)}{s - 1} & (s \\in \\Omega_0 \\setminus \\{1\\}), \\\\[1.2ex]
L'(1, \\chi) & (s = 1)
\\end{cases}
$$

と定めると、$h_\\chi$は$s = 1$で除去可能特異点（<!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (1)）を補完した形で$\\Omega_0$全体で正則な関数になる。

そこで積関数

$$
G(s) := g_0(s)h_\\chi(s) \\qquad (s \\in \\Omega_0)
$$

を考える。$G$は$\\Omega_0 = \\{\\operatorname{Re}(s) > 0\\}$上の正則関数であり、$\\operatorname{Re}(s) > 1$においては$(s - 1)$が約分されて<!--ref:l1-nonvanishing#lem-46-1|補題 {n}.1-->[補題 46.1](#lem-46-1)<!--/ref--> (3)の$F(s)$と一致する：

$$
\\begin{aligned}
G(s)
&= (s - 1)\\zeta(s)\\cdot\\frac{L(s, \\chi)}{s - 1} \\\\
&= \\zeta(s)L(s, \\chi) = F(s) \\qquad (\\operatorname{Re}(s) > 1).
\\end{aligned}
$$

ところが<!--ref:l1-nonvanishing#lem-46-1|補題 {n}.1-->[補題 46.1](#lem-46-1)<!--/ref--> (3)により、非負係数ディリクレ級数$F(s) = \\sum_{n=1}^\\infty \\frac{f(n)}{n^s}$の収束軸$\\sigma_c$は$\\frac{1}{2} \\le \\sigma_c \\le 1$を満たす有限の実数である。<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (1)により$F$は連結領域$\\Omega_c := \\{s \\in \\mathbb{C} : \\operatorname{Re}(s) > \\sigma_c\\}$上で正則であり、$\\sigma_c \\ge \\frac{1}{2} > 0$ゆえ$\\Omega_c \\subset \\Omega_0$上で$G$も正則である。両者は空でない開集合$\\{\\operatorname{Re}(s) > 1\\} \\subset \\Omega_c$上で一致するため、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）によって$\\operatorname{Re}(s) > \\sigma_c$全体で$G(s) = F(s)$が成り立つ。さらに点$s = \\sigma_c$を中心とする開円板$D(\\sigma_c, \\frac{1}{4})$は$\\Omega_0$に含まれるため、$G$は$F$を点$s = \\sigma_c$の開近傍$D(\\sigma_c, \\frac{1}{4})$上へ正則に延長していることになる<!--mn:mn-46-4-->。

::: margin mn-46-4 | ランダウの定理の適用 | 正則に延長していることになる
ここでの論点は「$F(s)$の収束軸$\\sigma_c$の具体的な値が$\\frac{1}{2}$か$1$かを決める」ことではなく、「$\\sigma_c$が$\\frac{1}{2}$以上$1$以下のどこにあるとしても、$s = \\sigma_c$は$\\operatorname{Re}(s) > 0$の内点になる」という点です。そのため$G(s)$の$\\operatorname{Re}(s) > 0$全体での正則性だけで、実点$s = \\sigma_c$における特異点の存在と矛盾します。
:::

これは、非負係数のディリクレ級数は有限の収束軸上の実点$s = \\sigma_c$に必ず特異点を持つという<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (1)（ランダウの定理、[\`[Lan1905]\`](../references/bibliography.md#bib-lan1905) p. 536）に反する。よって$L(1, \\chi) \\ne 0$が証明された。

さらに、任意の実数$s > 1$では$\\chi(n) \\in \\mathbb{R}$より正則対数級数$\\log L(s, \\chi) = \\sum_{p}\\sum_{k=1}^\\infty \\frac{\\chi(p)^k}{k p^{ks}}$が実数値をとるため、$L(s, \\chi) = \\exp\\bigl(\\log L(s, \\chi)\\bigr) > 0$である。<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 定理 {n}.1-->[第45章 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)により$L(s, \\chi)$は$s = 1$で連続であるため、$L(1, \\chi) = \\lim_{s \\to 1+} L(s, \\chi) \\ge 0$となり、いま示した$L(1, \\chi) \\ne 0$と合わせて$L(1, \\chi) > 0$が従う。

**(2)** 法$q$の任意の非主指標$\\chi \\ne \\chi_0$は、非実指標であるか、実非主指標であるかのいずれかである。非実指標の場合は<!--ref:l1-nonvanishing#thm-46-1|定理 {n}.1-->[定理 46.1](#thm-46-1)<!--/ref--> (3)により、実非主指標の場合は(1)により、いずれの場合も$L(1, \\chi) \\ne 0$が成り立つ。$\\blacksquare$

なお、[\`[Lan1905]\`](../references/bibliography.md#bib-lan1905)（p. 536）が与えるのは非負係数ディリクレ級数の収束軸上の実特異点に関する一般定理（<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (1)）そのものであり、それを$\\mathbf{1} * \\chi$へ当てはめてディリクレの類数論を経ずに算術級数定理へつなぐ本節の証明は後世の再構成である。

ここまでで実軸上の点$s = 1$における非消滅$L(1, \\chi) \\ne 0$（$\\chi \\ne \\chi_0$）は完全に閉じた。たとえば<!--ref:l1-nonvanishing#sec-46-1|§{n}.1-->[§46.1](#sec-46-1)<!--/ref-->の表に挙げた法$q = 5$に戻ると、非実指標$\\chi_1$（および$\\overline{\\chi_1}$）では$L(1, \\chi_1) \\ne 0$が<!--ref:l1-nonvanishing#thm-46-1|定理 {n}.1-->[定理 46.1](#thm-46-1)<!--/ref--> (3)から従い、実非主指標$\\chi_1^2$では$1 - \\frac{1}{2} - \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{6} - \\cdots$と負の項が$2$つ続いて隣り合う$2$項の組分けが効かないにもかかわらず、$f = \\mathbf{1} * \\chi_1^2$が$f(4) = 1 - 1 + 1 = 1,\\ f(9) = 1 - 1 + 1 = 1,\\ f(25) = 1$と平方数で正の下界を保つおかげで<!--ref:l1-nonvanishing#prop-46-1|命題 {n}.1-->[命題 46.1](#prop-46-1)<!--/ref--> (1)から$L(1, \\chi_1^2) > 0$が保証される。次章（<!--ch:primes-in-progressions-->[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）の算術級数定理そのものは実数極限$s \\to 1+$しか使わないためこれだけで足りるが、続く第IX部（<!--ch:twisted-theta-functional-eq..dirichlet-grh-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)〜[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）で関数等式により$\\operatorname{Re}(s) \\ge 1$を$\\operatorname{Re}(s) \\le 0$へ折り返して非自明零点を臨界帯$0 < \\operatorname{Re}(s) < 1$に閉じ込めたり、第XVII部（<!--ch:unconditional-consequences-->[第87章](./ch87-consequences-for-primes.md)<!--/ch-->）で算術級数の誤差評価を行ったりする段階では、**境界直線$\\operatorname{Re}(s) = 1$の複素点$s = 1 + it$（$t \\ne 0$）を含めた閉半平面$\\operatorname{Re}(s) \\ge 1$全体での無零点性**が必要になる。次節（<!--ref:l1-nonvanishing#sec-46-4|§{n}.4-->[§46.4](#sec-46-4)<!--/ref-->）でその論証まで閉じ切っておこう。

---

<a id="sec-46-4"></a>
## §46.4 直線$\\operatorname{Re}(s)=1$での非消滅と閉半平面への拡張

::: prereq
### 複素指数関数の絶対値 | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
すべての$z \\in \\mathbb{C}$に対する$\\lvert e^z\\rvert = e^{\\operatorname{Re} z}$。

### メルテンスの非負三角多項式 | <!--ref:pnt#lem-30-1|第{n}章 §{n}.1 補題 {n}.1-->[第30章 §30.1 補題 30.1](./ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref-->
すべての実数$\\theta \\in \\mathbb{R}$に対して$3 + 4\\cos\\theta + \\cos 2\\theta = 2(1 + \\cos\\theta)^2 \\ge 0$が成り立つこと。

### ディリクレ$L$関数の無零点域・正則対数と$\\operatorname{Re}(s) > 0$への接続 | <!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-45-1|§{n}.2 定理 {n}.1-->[§45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->
$\\operatorname{Re}(s) > 1$上の無零点性・有限因子関係$L(s, \\chi_0) = \\zeta(s)\\prod_{p \\mid q}(1 - p^{-s})$と正則対数級数、$\\chi \\ne \\chi_0$の$\\operatorname{Re}(s) > 0$での正則性、および主指標$L(s, \\chi_0)$の$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$での正則性と$s = 1$の留数$\\frac{\\varphi(q)}{q}$。

### 実半直線上の$3$-$4$-$1$積不等式と実点$s = 1$での非消滅 | <!--ref:l1-nonvanishing#thm-46-1|§{n}.1 定理 {n}.1-->[§46.1 定理 46.1](#thm-46-1)<!--/ref-->・<!--ref:l1-nonvanishing#prop-46-1|§{n}.3 命題 {n}.1-->[§46.3 命題 46.1](#prop-46-1)<!--/ref-->
実数$s > 1$における$L(s, \\chi_0)^3\\lvert L(s, \\chi)\\rvert^4\\lvert L(s, \\chi^2)\\rvert \\ge 1$、およびすべての非主指標$\\chi \\ne \\chi_0$に対する$L(1, \\chi) \\ne 0$。
:::

前節（<!--ref:l1-nonvanishing#prop-46-1|§{n}.3 命題 {n}.1-->[§46.3 命題 46.1](#prop-46-1)<!--/ref-->）で実軸上の境界点$s = 1$における$L(1, \\chi) \\ne 0$（$\\chi \\ne \\chi_0$）は確定したが、境界直線$\\operatorname{Re}(s) = 1$上の高さ$t \\ne 0$の複素点$s = 1 + it$（主指標$\\chi_0$を含む）には前節の正値性論法をそのまま持ち込めない。実指標や主指標$\\chi_0$では係数$(\\mathbf{1} * \\chi)(n)$自体は非負であるものの、ランダウの定理が特異点の存在を保証するのは収束軸上の**実点**$s = \\sigma_c$に限られるうえ、非実指標では$(\\mathbf{1} * \\chi)(n)$が非負実数になるとも限らないからである。

そこで<!--ref:l1-nonvanishing#sec-46-1|§{n}.1-->[§46.1](#sec-46-1)<!--/ref-->の<!--ref:l1-nonvanishing#thm-46-1|定理 {n}.1-->[定理 46.1](#thm-46-1)<!--/ref-->の$3$-$4$-$1$積不等式に立ち返り、高さ$t \\in \\mathbb{R}$を動かして複素点$\\sigma + it$（$\\sigma > 1$）へ拡張してみよう。このとき第$3$因子$L(\\sigma + 2it, \\chi^2)$の振る舞いが指標の種別と$t$の有無でどう変わるかを整理しておこう。

| 指標$\\chi \\bmod q$の種別 | $\\chi^2$の正体 | $t = 0$での第$3$因子（$s = 1$近傍） | $t \\ne 0$での第$3$因子（$s = 1 + 2it$近傍） |
| :--- | :--- | :--- | :--- |
| 非実指標 | $\\chi^2 \\ne \\chi_0$ | $s = 1$で正則（有限値$L(1, \\chi^2)$） | $1 + 2it$で正則（有限値$L(1 + 2it, \\chi^2)$） |
| 実非主指標 | $\\chi^2 = \\chi_0$ | $s = 1$に極（単純零点を仮定すると相殺し論法が停止；実際は$L(1, \\chi) > 0$） | $1 + 2it \\ne 1$ゆえ正則（有限値$L(1 + 2it, \\chi_0)$） |
| 主指標$\\chi_0$ | $\\chi_0^2 = \\chi_0$ | $s = 1$に極（$L(s, \\chi_0)$自身が極） | $1 + 2it \\ne 1$ゆえ正則（有限値$L(1 + 2it, \\chi_0)$） |

この表から分かる通り、実指標（$\\chi^2 = \\chi_0$）で障害が起きたのは$t = 0$（$1 + 2it = 1$が主指標の極に直撃するとき）に限られる。**$t \\ne 0$のときは$\\chi$が非実指標であっても実非主指標であっても、さらには主指標$\\chi_0$であっても、第$3$因子の評価点$1 + 2it$は極$s = 1$から外れるため、$L(s, \\chi^2)$は$s = 1 + 2it \\in \\Omega_+$の近傍で正則かつ有限値に収束する**。

もう一点、第$1$因子の選び方による有限個の素因数$p \\mid q$の扱いも確認しておこう。<!--ref:l1-nonvanishing#thm-46-1|定理 {n}.1-->[定理 46.1](#thm-46-1)<!--/ref--> (2)のように第$1$因子を$L(\\sigma, \\chi_0)$に選べば、$p \\mid q$の素数では$\\chi_0(p) = \\chi(p) = \\chi^2(p) = 0$となって$3$項とも消え、$p \\nmid q$のみの和となる。一方、第$1$因子を$\\zeta(\\sigma)$に選べば、$p \\mid q$の素数でも$3\\log\\zeta(\\sigma)$側に正の項$\\frac{3}{k p^{k\\sigma}} > 0$が加わるだけ（オイラー積では$L(\\sigma, \\chi_0) = \\zeta(\\sigma)\\prod_{p \\mid q}(1 - p^{-\\sigma})$かつ$0 < 1 - p^{-\\sigma} < 1$より$L(\\sigma, \\chi_0) \\le \\zeta(\\sigma)$）であるため、$L(\\sigma, \\chi_0)$を用いた不等式が成り立てば$\\zeta(\\sigma)$を用いた不等式も直ちに成り立ち、$\\sigma \\to 1+$では$\\zeta(\\sigma) = O\\bigl((\\sigma - 1)^{-1}\\bigr)$と$L(\\sigma, \\chi_0) = O_q\\bigl((\\sigma - 1)^{-1}\\bigr)$のどちらも同じ$1$位の極として機能する。

<a id="thm-46-2"></a>
> **定理 46.2（直線$\\operatorname{Re}(s) = 1$および閉半平面$\\operatorname{Re}(s) \\ge 1$におけるディリクレ$L$関数の無零点性）**
> 1. **複素半平面$\\operatorname{Re}(s) > 1$上の$3$-$4$-$1$積不等式**
>    任意の正整数$q \\in \\mathbb{N}$、任意の法$q$のディリクレ指標$\\chi \\bmod q$（主指標・実非主指標・非実指標、原始・非原始のいずれでもよい）、および任意の実数$\\sigma > 1,\\ t \\in \\mathbb{R}$に対して、
>
>    $$
>    \\begin{aligned}
>    &\\zeta(\\sigma)^3\\,\\bigl\\lvert L(\\sigma + it, \\chi)\\bigr\\rvert^4\\,\\bigl\\lvert L(\\sigma + 2it, \\chi^2)\\bigr\\rvert \\\\
>    &\\quad \\ge L(\\sigma, \\chi_0)^3\\,\\bigl\\lvert L(\\sigma + it, \\chi)\\bigr\\rvert^4\\,\\bigl\\lvert L(\\sigma + 2it, \\chi^2)\\bigr\\rvert \\\\
>    &\\quad \\ge 1
>    \\end{aligned}
>    $$
>
>    が成り立つ。
> 2. **高さ$t \\ne 0$の境界点における非消滅**
>    任意の$q \\in \\mathbb{N}$、任意の法$q$のディリクレ指標$\\chi \\bmod q$（主指標$\\chi_0$を含む）、および任意の$t \\in \\mathbb{R} \\setminus \\{0\\}$に対して、
>
>    $$
>    L(1 + it, \\chi) \\ne 0
>    $$
>
>    が成り立つ。
> 3. **閉半平面$\\operatorname{Re}(s) \\ge 1$の無零点性**
>    任意の$q \\in \\mathbb{N}$と非主ディリクレ指標$\\chi \\ne \\chi_0 \\bmod q$（非原始指標でもよい）に対して、$L(s, \\chi)$は閉半平面$\\{s \\in \\mathbb{C} : \\operatorname{Re}(s) \\ge 1\\}$上で正則かつ零点を持たない。また主指標$\\chi_0 \\bmod q$に対して、$L(s, \\chi_0)$は単純極$s = 1$を除いた$\\{s \\in \\mathbb{C} : \\operatorname{Re}(s) \\ge 1\\} \\setminus \\{1\\}$上で正則かつ零点を持たない。

**証明.** **(1)** 実数$\\sigma > 1$と$t \\in \\mathbb{R}$を固定する。$p \\mid q$の素数では$\\chi_0(p) = \\chi(p) = \\chi^2(p) = 0$である。一方、$p \\nmid q$の素数では$\\lvert\\chi(p)\\rvert = 1$ゆえ、ある実数$\\theta_p \\in \\mathbb{R}$をとって$\\chi(p) = e^{i\\theta_p}$と書ける。したがって任意の$k \\in \\mathbb{N}$に対して、

$$
\\begin{aligned}
\\chi_0(p)^k p^{-k\\sigma} &= p^{-k\\sigma}, \\\\
\\operatorname{Re}\\bigl(\\chi(p)^k p^{-k(\\sigma + it)}\\bigr)
&= \\frac{\\cos\\bigl(k(\\theta_p - t\\log p)\\bigr)}{p^{k\\sigma}}, \\\\
\\operatorname{Re}\\bigl(\\chi^2(p)^k p^{-k(\\sigma + 2it)}\\bigr)
&= \\frac{\\cos\\bigl(2k(\\theta_p - t\\log p)\\bigr)}{p^{k\\sigma}}
\\end{aligned}
$$

が成り立つ。

<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)の級数$\\log L(s, \\psi) = \\sum_{p \\in \\mathcal{P}}\\sum_{k=1}^\\infty \\frac{\\psi(p)^k}{k p^{ks}}$は$\\operatorname{Re}(s) > 1$で絶対収束し、$\\exp\\bigl(\\log L(s, \\psi)\\bigr) = L(s, \\psi)$を満たす。実部と絶対収束和を交換し、$\\phi_{p, k} := k(\\theta_p - t\\log p)$とおいて<!--ref:pnt#lem-30-1|第{n}章 §{n}.1 補題 {n}.1-->[第30章 §30.1 補題 30.1](./ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref--> ($3 + 4\\cos\\phi + \\cos 2\\phi \\ge 0$)を適用すると、

$$
\\begin{aligned}
&3\\log L(\\sigma, \\chi_0) + 4\\operatorname{Re}\\log L(\\sigma + it, \\chi) \\\\
&\\qquad + \\operatorname{Re}\\log L(\\sigma + 2it, \\chi^2) \\\\
&\\quad = \\sum_{p \\nmid q}\\sum_{k=1}^\\infty \\frac{3 + 4\\cos\\phi_{p, k} + \\cos(2\\phi_{p, k})}{k\\,p^{k\\sigma}} \\\\
&\\quad \\ge 0
\\end{aligned}
$$

を得る。$\\log L(\\sigma, \\chi_0) \\in \\mathbb{R}$と<!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->の$\\lvert e^z\\rvert = e^{\\operatorname{Re} z}$から両辺の指数をとれば、

$$
L(\\sigma, \\chi_0)^3\\,\\bigl\\lvert L(\\sigma + it, \\chi)\\bigr\\rvert^4\\,\\bigl\\lvert L(\\sigma + 2it, \\chi^2)\\bigr\\rvert \\ge 1
$$

が従う。また<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (2)より$L(\\sigma, \\chi_0) = \\zeta(\\sigma)\\prod_{p \\mid q}(1 - p^{-\\sigma})$であり、$q = 1$では空積$1$、$q \\ge 2$でも各$p \\mid q$で$0 < 1 - p^{-\\sigma} < 1$が成り立つから$0 < L(\\sigma, \\chi_0) \\le \\zeta(\\sigma)$であり、第$1$不等式も同時に示される。

**(2)** $t \\in \\mathbb{R} \\setminus \\{0\\}$を固定し、背理法により$L(1 + it, \\chi) = 0$と仮定して矛盾を導く。

<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->により、任意の法$q$の指標$\\psi \\bmod q$について$L(s, \\psi)$は$\\Omega_+ = \\{s \\in \\mathbb{C} : \\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上で正則である。いま$t \\ne 0$であるため、点$1 + it$も点$1 + 2it$も極の候補$s = 1$とは一致せず、ともに開領域$\\Omega_+$に属する。

したがって第$2$因子$L(s, \\chi)$は$s = 1 + it$で正則であり、仮定$L(1 + it, \\chi) = 0$より

$$
\\begin{aligned}
\\lim_{\\sigma \\to 1+}\\frac{L(\\sigma + it, \\chi)}{\\sigma - 1}
&= \\lim_{\\sigma \\to 1+}\\frac{L\\bigl(1 + it + (\\sigma - 1), \\chi\\bigr) - L(1 + it, \\chi)}{\\sigma - 1} \\\\
&= L'(1 + it, \\chi) \\in \\mathbb{C}
\\end{aligned}
$$

が有限値に収束する。第$3$因子$L(s, \\chi^2)$についても、たとえ$\\chi$が実指標で$\\chi^2 = \\chi_0$（あるいは$\\chi = \\chi_0$）であっても$1 + 2it \\in \\Omega_+$ゆえ点$1 + 2it$で連続であり、$\\lim_{\\sigma \\to 1+} L(\\sigma + 2it, \\chi^2) = L(1 + 2it, \\chi^2) \\in \\mathbb{C}$が有限値として存在する。さらに第$1$因子については<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (2)より$\\lim_{\\sigma \\to 1+}(\\sigma - 1)L(\\sigma, \\chi_0) = \\frac{\\varphi(q)}{q}$である。

ここで任意の実数$\\sigma > 1$に対し(1)の不等式を整理すると、$\\sigma - 1 > 0$ゆえ

$$
\\begin{aligned}
&(\\sigma - 1)\\cdot\\bigl((\\sigma - 1)L(\\sigma, \\chi_0)\\bigr)^3 \\\\
&\\qquad \\cdot\\left\\lvert\\frac{L(\\sigma + it, \\chi)}{\\sigma - 1}\\right\\rvert^4\\cdot\\bigl\\lvert L(\\sigma + 2it, \\chi^2)\\bigr\\rvert \\\\
&\\quad = L(\\sigma, \\chi_0)^3\\,\\bigl\\lvert L(\\sigma + it, \\chi)\\bigr\\rvert^4\\,\\bigl\\lvert L(\\sigma + 2it, \\chi^2)\\bigr\\rvert \\ge 1
\\end{aligned}
$$

となる。$\\sigma \\to 1+$の極限をとると、左辺の$(\\sigma - 1)$に続く$3$因子がいずれも有限極限（$\\bigl(\\frac{\\varphi(q)}{q}\\bigr)^3$、$\\lvert L'(1 + it, \\chi)\\rvert^4$、$\\lvert L(1 + 2it, \\chi^2)\\rvert$）に収束する一方、先頭の$(\\sigma - 1)$が$0$に収束するため左辺全体は$0$に収束し、$0 \\ge 1$という矛盾が生じる。よってすべての$t \\in \\mathbb{R} \\setminus \\{0\\}$で$L(1 + it, \\chi) \\ne 0$である。

**(3)** 任意の法$q$の指標$\\chi \\bmod q$に対し、<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (1)より開半平面$\\operatorname{Re}(s) > 1$上で$L(s, \\chi) \\ne 0$であり、境界$\\operatorname{Re}(s) = 1$上の点$s = 1 + it$（$t \\ne 0$）でも(2)により$L(1 + it, \\chi) \\ne 0$である。

非主指標$\\chi \\ne \\chi_0$では<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)より$s = 1$も含めて$\\operatorname{Re}(s) > 0$（とくに$\\operatorname{Re}(s) \\ge 1$）で正則であり、さらに残る一点$s = 1$でも<!--ref:l1-nonvanishing#prop-46-1|§{n}.3 命題 {n}.1-->[§46.3 命題 46.1](#prop-46-1)<!--/ref--> (2)より$L(1, \\chi) \\ne 0$が成り立つから、閉半平面$\\operatorname{Re}(s) \\ge 1$全体で零点を持たない。また主指標$\\chi_0$は<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (2)により$\\{\\operatorname{Re}(s) \\ge 1\\} \\setminus \\{1\\}$で正則（$s = 1$は単純極）であり、同集合上で零点を持たない。$\\blacksquare$

ここで最初の具体例である法$q = 4$に立ち返ってみよう。主指標$L(s, \\chi_{0, 4}) = (1 - 2^{-s})\\zeta(s)$は$s = 1$に留数$\\frac{\\varphi(4)}{4} = \\frac{1}{2}$の単純極を持ち、$\\zeta(s)$自身が$\\operatorname{Re}(s) > 1$（オイラー積、<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (1)の$q = 1$）でも境界$s = 1 + it$（$t \\ne 0$、上の<!--ref:l1-nonvanishing#thm-46-2|定理 {n}.2-->[定理 46.2](#thm-46-2)<!--/ref--> (2)の$q = 1$）でも消えないことに加え、因子$1 - 2^{-s}$の零点$s = \\frac{2\\pi i k}{\\log 2}$（$k \\in \\mathbb{Z}$）もすべて虚軸$\\operatorname{Re}(s) = 0$上に並んでいるため、$\\{\\operatorname{Re}(s) \\ge 1\\} \\setminus \\{1\\}$上で確かに零点を持たない。また実非主指標$L(s, \\chi_4)$は$L(1, \\chi_4) = \\frac{\\pi}{4} > 0$をとるだけでなく、$\\operatorname{Re}(s) = 1$上のあらゆる高さ$1 + it$（$t \\ne 0$）でも消えないことが、交代級数の隣り合う$2$項の組分けではなく、正則対数級数の実部に非負三角多項式を適用した<!--ref:l1-nonvanishing#thm-46-2|定理 {n}.2-->[定理 46.2](#thm-46-2)<!--/ref-->から保証された。

こうして実点$s = 1$での非消滅が確立されたことで、次章（<!--ch:primes-in-progressions-->[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）では$s \\to 1+$の極限から直ちにディリクレの算術級数定理と均等なディリクレ密度$\\frac{1}{\\varphi(q)}$を導ける。一方、閉半平面$\\operatorname{Re}(s) \\ge 1$全体の無零点性は、後に関数等式（<!--ch:twisted-theta-functional-eq-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->〜<!--ch:dirichlet-grh-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）で$\\operatorname{Re}(s) \\le 0$を折り返したとき非自明零点を開臨界帯$0 < \\operatorname{Re}(s) < 1$に閉じ込める要となり、さらに第XVII部（<!--ch:unconditional-consequences-->[第87章](./ch87-consequences-for-primes.md)<!--/ch-->）の誤差評価にもそのまま効いてくる。しかし、まずは実数$s \\to 1+$の解析だけで素数の並び方についてどこまで言い切れるのか——次章でその答えと限界を見極めよう。

---

<a id="sec-46-5"></a>
## §46.5 演習問題

---

<a id="col-46-01"></a>
::: info 章末余白コラム：ディリクレと類数公式
- **1837年論文第11節と1838–1839年の二部作・類数公式**
  <!--ch:dirichlet-characters-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)<!--/ch-->の余白コラムで触れた1837年の算術級数定理論文（[\`[Dir1837]\`](../references/bibliography.md#bib-dir1837)）において、最大の難関はまさに本編<!--ref:l1-nonvanishing#sec-46-2|§{n}.2-->[§46.2](#sec-46-2)<!--/ref-->〜<!--ref:l1-nonvanishing#sec-46-3|§{n}.3-->[§46.3](#sec-46-3)<!--/ref-->で扱った「一般の法における実非主指標で$L(1)$に相当する級数の和が$0$にならないこと」であった。公刊論文の**原著第11節**でディリクレ自身が記している通り、彼は発表時の複雑な証明を省略し、代わりにこの級数が$2$次形式の類数と結びつくことを説明したうえで詳細な研究を別論文へ委ねた。

  その続編として1838年から1839年にかけて刊行された二部作『*Recherches sur diverses applications de l'analyse infinitésimale à la théorie des nombres*』において、ディリクレは$2$次形式の**類数公式**を確立した（[\`[DirHist]\`](../references/bibliography.md#bib-dirhist) p. 2）。歴史的背景と後の展望を述べると、原始実非主指標と$2$次体の基本判別式の対応および類数公式は本書では証明していない代数的整数論の結果であるが、この公式によって**原始**実非主指標$\\chi^*$の$L(1, \\chi^*)$は正の整数である類数$h$と、虚$2$次体では円周率$\\pi$を、実$2$次体では基本単数の**対数**を含む正の因子の積として表されるため$L(1, \\chi^*) > 0$が従う。次章（<!--ref:primes-in-progressions#sec-47-2|第{n}章 §{n}.2-->[第47章 §47.2](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#sec-47-2)<!--/ref-->）で確かめる$L(1, \\chi_4) = \\frac{\\pi}{4}$や$L(1, \\chi_3) = \\frac{\\pi}{3\\sqrt{3}}$に現れる$\\pi$、および<!--ex:primes-in-progressions#exr-47-1|第{n}章 問題 {n}.1-->[第47章 問題 47.1](../exercises/ex47.md#exr-47-1)<!--/ex-->の$L(1, \\chi_8) = \\frac{\\log(1 + \\sqrt{2})}{\\sqrt{2}}$に現れる対数因子はこれに対応する。他方、**非原始**実非主指標$\\chi \\bmod q$（導手$f > 1$）では、原始指標の値$L(1, \\chi^*)$に余分な素因数の正のオイラー因子$\\prod_{p \\mid q,\\, p \\nmid f}\\bigl(1 - \\frac{\\chi^*(p)}{p}\\bigr) > 0$が掛かる（<!--ex:primes-in-progressions#exr-47-1|第{n}章 問題 {n}.1-->[第47章 問題 47.1](../exercises/ex47.md#exr-47-1)<!--/ex--> (1)で証明する）。ただし類数公式を通じる歴史的経路では土台の$L(1, \\chi^*) > 0$に上記の証明を省いた事実を要するのに対し、本編<!--ref:l1-nonvanishing#sec-46-3|§{n}.3-->[§46.3](#sec-46-3)<!--/ref-->（<!--ref:l1-nonvanishing#prop-46-1|命題 {n}.1-->[命題 46.1](#prop-46-1)<!--/ref--> (1)）は原始・非原始を分けずに直接$L(1, \\chi) > 0$を自己完結的に証明している。

- **1837年原典・続編・後年の別証の区別**
  歴史的経緯としては、①1837年の算術級数定理論文（[\`[Dir1837]\`](../references/bibliography.md#bib-dir1837)）、②類数公式によって実非主指標の非消滅を示した1838–1839年の続編二部作（[\`[DirHist]\`](../references/bibliography.md#bib-dirhist) p. 2）、③類数公式を経由せず解析的に$L(1, \\chi) \\ne 0$を示す後年の別証の$3$つが区別される。本章<!--ref:l1-nonvanishing#sec-46-2|§{n}.2-->[§46.2](#sec-46-2)<!--/ref-->〜<!--ref:l1-nonvanishing#sec-46-3|§{n}.3-->[§46.3](#sec-46-3)<!--/ref-->の証明は、そのうち後年の別証にあたり、ランダウが1905年論文[\`[Lan1905]\`](../references/bibliography.md#bib-lan1905)（p. 536）で与えた非負係数ディリクレ級数の一般定理（<!--ref:landau-positivity#thm-42-1|第{n}章 §{n}.1 定理 {n}.1-->[第42章 §42.1 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (1)）を$\\mathbf{1} * \\chi$へ応用して構成したものである。
:::
`,n=`# 第<!--chnum:l1-nonvanishing-->46<!--/chnum-->章 演習問題

<a id="exr-46-1"></a>
### 問題 46.1（計算・証明｜★★☆）
法$5$・法$8$のディリクレ指標と、実数$s > 1$における全指標積$\\prod_{\\chi \\bmod q} L(s, \\chi) \\ge 1$について、次の各問に答えよ。

1. 法$q = 5$と法$q = 8$のすべてのディリクレ指標（各$4$個）の値を表に書き下し、それぞれについて実指標か非実指標かを分類せよ。さらに法$8$の各実指標$\\chi \\bmod 8$と$n = 1, 4, 9$に対して$f_\\chi(n) := (\\mathbf{1} * \\chi)(n)$を計算し、<!--ref:l1-nonvanishing#lem-46-1|第{n}章 §{n}.2 補題 {n}.1-->[第46章 §46.2 補題 46.1](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#lem-46-1)<!--/ref--> (2)の$f_\\chi(m^2) \\ge 1$を確かめよ。
2. 任意の$q \\in \\mathbb{N}$と実数$s > 1$に対し、法$q$の全指標の積$P_q(s) := \\prod_{\\chi \\bmod q} L(s, \\chi)$が

   $$
   P_q(s) = \\exp\\!\\left(\\varphi(q)\\sum_{p \\in \\mathcal{P}}\\sum_{\\substack{k \\ge 1 \\\\ p^k \\equiv 1 \\pmod q}} \\frac{1}{k\\,p^{ks}}\\right) \\ge 1
   $$

   を満たすことを証明せよ。さらに実数$s > 1$に対する$P_q(s) \\ge 1$を用いて<!--ref:l1-nonvanishing#thm-46-1|第{n}章 §{n}.1 定理 {n}.1-->[第46章 §46.1 定理 46.1](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-1)<!--/ref--> (3)（非実指標に対する$L(1, \\chi) \\ne 0$）の別証を与え、同じ不等式だけでは実非主指標に対して$L(1, \\chi) \\ne 0$を結論できない理由を説明せよ。

::: details ヒント
1. $(\\mathbb{Z}/5\\mathbb{Z})^\\times$は位数$4$の巡回群、$(\\mathbb{Z}/8\\mathbb{Z})^\\times = \\{1, 3, 5, 7\\}$は単位元以外の元の位数がすべて$2$の群です。
2. $\\log L(s, \\chi)$を全指標で足し合わせて$a = 1$の直交関係を適用します。非実指標では$L(1, \\chi) = 0$のとき共役$\\overline{\\chi} \\ne \\chi$も零点になります。
:::

::: details 解答
1. まず法$q = 5$について考える。$(\\mathbb{Z}/5\\mathbb{Z})^\\times$は$2 \\bmod 5$を生成元とする位数$\\varphi(5) = 4$の巡回群であり、$2^1 \\equiv 2,\\ 2^2 \\equiv 4,\\ 2^3 \\equiv 3,\\ 2^4 \\equiv 1 \\pmod 5$となる。したがって生成元$2$の像は$1$の$4$乗根$\\{1, i, -1, -i\\}$のいずれかをとり、$4$個の指標$\\psi_0, \\psi_1, \\psi_2, \\psi_3 \\bmod 5$（ただし$5 \\mid n$のときはすべて$0$）が次のように定まる：

   | $n \\bmod 5$ | $0$ | $1$ | $2$ | $3$ | $4$ | 種別 |
   | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
   | $\\psi_0$（主指標$\\chi_0$） | $0$ | $1$ | $1$ | $1$ | $1$ | 実（主指標） |
   | $\\psi_1$ | $0$ | $1$ | $i$ | $-i$ | $-1$ | 非実（複素） |
   | $\\psi_2 = \\psi_1^2$ | $0$ | $1$ | $-1$ | $-1$ | $1$ | 実非主 |
   | $\\psi_3 = \\overline{\\psi_1}$ | $0$ | $1$ | $-i$ | $i$ | $-1$ | 非実（複素） |

   ここで$\\psi_1$と$\\psi_3 = \\overline{\\psi_1}$は非実指標であり、$\\psi_1^2 = \\psi_3^2 = \\psi_2 \\ne \\psi_0$を満たす。一方$\\psi_2$は実非主指標で$\\psi_2^2 = \\psi_0$である。

   次に法$q = 8$では、$(\\mathbb{Z}/8\\mathbb{Z})^\\times = \\{1, 3, 5, 7\\}$の各元が$3^2 = 9 \\equiv 1,\\ 5^2 = 25 \\equiv 1,\\ 7^2 = 49 \\equiv 1 \\pmod 8$と位数$2$以下であり、$7 \\equiv 3 \\cdot 5 \\pmod 8$を満たす。よって任意の指標$\\chi \\bmod 8$は$\\chi(3) \\in \\{1, -1\\}$と$\\chi(5) \\in \\{1, -1\\}$の組で決まり、$\\chi(7) = \\chi(3)\\chi(5)$となる（偶数ではすべて$0$）：

   | $n \\bmod 8$ | 偶数 | $1$ | $3$ | $5$ | $7$ | 種別 |
   | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
   | $\\eta_0$（主指標$\\chi_0$） | $0$ | $1$ | $1$ | $1$ | $1$ | 実（主指標） |
   | $\\eta_1$ | $0$ | $1$ | $-1$ | $1$ | $-1$ | 実非主 |
   | $\\eta_2$ | $0$ | $1$ | $1$ | $-1$ | $-1$ | 実非主 |
   | $\\eta_3$ | $0$ | $1$ | $-1$ | $-1$ | $1$ | 実非主 |

   すべての指標$\\eta_0, \\eta_1, \\eta_2, \\eta_3$は値域が$\\{0, 1, -1\\}$に含まれる実指標であり、$\\eta_j^2 = \\eta_0$（$j = 0, 1, 2, 3$）が成り立つ。

   次に$n = 1, 4, 9$に対して$f_{\\eta_j}(n) = \\sum_{d \\mid n}\\eta_j(d)$を計算する。

   - $n = 1$：約数は$1$のみゆえ、すべての$j$で$f_{\\eta_j}(1) = \\eta_j(1) = 1 \\ge 1$。
   - $n = 4$：約数は$1, 2, 4$であり、偶数$2, 4$で$\\eta_j(2) = \\eta_j(4) = 0$となるため、すべての$j$で$f_{\\eta_j}(4) = \\eta_j(1) = 1 \\ge 1$。
   - $n = 9$：約数は$1, 3, 9$（$9 \\equiv 1 \\pmod 8$）であり、$f_{\\eta_j}(9) = 1 + \\eta_j(3) + 1 = 2 + \\eta_j(3)$となる。よって$\\eta_0, \\eta_2$では$2 + 1 = 3 \\ge 1$、$\\eta_1, \\eta_3$では$2 - 1 = 1 \\ge 1$であり、確かにすべての$j$で$f_{\\eta_j}(m^2) \\ge 1$を満たす。

2. 実数$s > 1$を固定する。<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)により、各指標$\\chi \\bmod q$について$\\exp(\\log L(s, \\chi)) = L(s, \\chi)$かつ$\\log L(s, \\chi) = \\sum_{p \\in \\mathcal{P}}\\sum_{k=1}^\\infty \\frac{\\chi(p)^k}{k p^{ks}}$（絶対収束）が成り立つ。法$q$の指標は有限個（$\\varphi(q)$個）であるから、指数法則と有限和の順序交換、さらに<!--ref:dirichlet-characters#thm-44-1|第{n}章 §{n}.2 定理 {n}.1-->[第44章 §44.2 定理 44.1](../chapters/ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref--> (2)（$a = 1$の直交関係、$\\overline{\\chi(1)} = 1$）を適用すると、

   $$
   \\begin{aligned}
   P_q(s)
   &= \\prod_{\\chi \\bmod q} \\exp\\bigl(\\log L(s, \\chi)\\bigr) \\\\
   &= \\exp\\!\\left(\\sum_{\\chi \\bmod q} \\log L(s, \\chi)\\right) \\\\
   &= \\exp\\!\\left(\\sum_{p \\in \\mathcal{P}}\\sum_{k=1}^\\infty \\left(\\sum_{\\chi \\bmod q}\\chi(p^k)\\right)\\frac{1}{k\\,p^{ks}}\\right) \\\\
   &= \\exp\\!\\left(\\varphi(q)\\sum_{p \\in \\mathcal{P}}\\sum_{\\substack{k \\ge 1 \\\\ p^k \\equiv 1 \\pmod q}} \\frac{1}{k\\,p^{ks}}\\right)
   \\end{aligned}
   $$

   が得られる（$\\gcd(p^k, q) > 1$ではすべての$\\chi$で$\\chi(p^k) = 0$かつ$p^k \\not\\equiv 1 \\pmod q$で一致する）。指数関数内の級数は非負実数の和であるため$0$以上であり、したがってすべての実数$s > 1$で$P_q(s) \\ge e^0 = 1$が成り立つ。

   いま$\\chi$を非実指標とする。<!--ref:l1-nonvanishing#thm-46-1|第{n}章 §{n}.1 定理 {n}.1-->[第46章 §46.1 定理 46.1](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-1)<!--/ref--> (1)より$\\overline{\\chi} \\ne \\chi$であり、また$\\chi, \\overline{\\chi}$はいずれも主指標$\\chi_0$とは異なる。ここで実数$s > 1$に対しては$n^{-s} \\in \\mathbb{R}$なので、

   $$
   \\begin{aligned}
   \\overline{L(s, \\chi)}
   &= \\overline{\\sum_{n=1}^\\infty \\frac{\\chi(n)}{n^s}} \\\\
   &= \\sum_{n=1}^\\infty \\frac{\\overline{\\chi(n)}}{n^s}
   = L(s, \\overline{\\chi}) \\qquad (s > 1)
   \\end{aligned}
   $$

   が成り立つ。<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)により$L(s, \\chi)$と$L(s, \\overline{\\chi})$はともに$s = 1$で連続（さらに正則）であるため、$s \\to 1+$の極限をとれば$L(1, \\overline{\\chi}) = \\overline{L(1, \\chi)}$が従う。

   背理法により$L(1, \\chi) = 0$と仮定すると、$L(1, \\overline{\\chi}) = 0$も同時に成り立つ。$\\chi_0, \\chi, \\overline{\\chi}$は互いに相異なる法$q$の指標であるから、実数$s > 1$に対して積$P_q(s)$は

   $$
   \\begin{aligned}
   P_q(s)
   &= (s - 1)\\cdot\\bigl((s - 1)L(s, \\chi_0)\\bigr) \\\\
   &\\quad \\cdot\\frac{L(s, \\chi)}{s - 1}\\cdot\\frac{L(s, \\overline{\\chi})}{s - 1}
   \\cdot\\prod_{\\substack{\\psi \\bmod q \\\\ \\psi \\notin \\{\\chi_0, \\chi, \\overline{\\chi}\\}}} L(s, \\psi)
   \\end{aligned}
   $$

   と書き換えられる。$s \\to 1+$のとき、$(s - 1)L(s, \\chi_0) \\to \\frac{\\varphi(q)}{q}$、$\\frac{L(s, \\chi)}{s - 1} \\to L'(1, \\chi)$、$\\frac{L(s, \\overline{\\chi})}{s - 1} \\to L'(1, \\overline{\\chi})$、残りの有限積は正則性より有限値$\\prod_{\\psi} L(1, \\psi)$に収束し、先頭の因子$(s - 1) \\to 0$が掛かるため$P_q(s) \\to 0$となる。これは$P_q(s) \\ge 1$と矛盾し、よって$L(1, \\chi) \\ne 0$が証明された。

   一方、$\\chi$が実非主指標のときは$\\overline{\\chi} = \\chi$となるため、仮定$L(1, \\chi) = 0$からは積$P_q(s)$の中で$s = 1$において消える因子がこの$L(s, \\chi)$の$1$個しか保証されない。もしこの零点が単純零点（$L'(1, \\chi) \\ne 0$）であり、他のすべての非主指標$\\psi \\ne \\chi$で$L(1, \\psi) \\ne 0$であれば、主指標$L(s, \\chi_0)$の$1$位の極と$1$対$1$に相殺して有限の正値に留まり得るため、$P_q(s) \\ge 1$だけからは矛盾を引き出すことができない。$\\blacksquare$
:::

---

<a id="exr-46-2"></a>
### 問題 46.2（証明・計算｜★★★）
本文の<!--ref:l1-nonvanishing#thm-46-2|第{n}章 §{n}.4 定理 {n}.2-->[第46章 §46.4 定理 46.2](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-2)<!--/ref-->では正則対数$\\log L(s, \\psi)$の指数をとる形で直線$\\operatorname{Re}(s) = 1$上の無零点性を証明した。本問では**対数微分**$-L'(s, \\psi)/L(s, \\psi)$から直接$3$-$4$-$1$不等式を立てて零点位数の別証を与え、さらに実非主指標の$t = 0$では重零点（$2$位以上）まではこの不等式で排除できること、および法$q = 4$での$t = 0$と$t = 1$の第$3$因子の違いを検算せよ。

1. 任意の$q \\in \\mathbb{N}$、任意の法$q$のディリクレ指標$\\chi \\bmod q$、および任意の実数$\\sigma > 1,\\ t \\in \\mathbb{R}$に対し、<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)の対数微分表示$-\\frac{L'(s, \\psi)}{L(s, \\psi)} = \\sum_{n=1}^\\infty \\frac{\\psi(n)\\Lambda(n)}{n^s}$と<!--ref:pnt#lem-30-1|第{n}章 §{n}.1 補題 {n}.1-->[第30章 §30.1 補題 30.1](../chapters/ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref--> (1)を用いて、

   $$
   -3\\frac{L'(\\sigma, \\chi_0)}{L(\\sigma, \\chi_0)}
   - 4\\operatorname{Re}\\frac{L'(\\sigma + it, \\chi)}{L(\\sigma + it, \\chi)}
   - \\operatorname{Re}\\frac{L'(\\sigma + 2it, \\chi^2)}{L(\\sigma + 2it, \\chi^2)} \\ge 0
   $$

   を証明せよ（第$1$項$-3\\frac{L'(\\sigma, \\chi_0)}{L(\\sigma, \\chi_0)}$を$-3\\frac{\\zeta'(\\sigma)}{\\zeta(\\sigma)}$に替えた不等式も成り立つことを確かめよ）。さらに<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](../chapters/ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (2)を用いて、$t \\ne 0$（任意の$\\chi$）または$t = 0$かつ$\\chi$が非実指標（$\\chi^2 \\ne \\chi_0$）の場合に、点$1 + it$における$L(s, \\chi)$の零点位数$m_1 \\in \\mathbb{Z}_{\\ge 0}$と点$1 + 2it$における$L(s, \\chi^2)$の零点位数$m_2 \\in \\mathbb{Z}_{\\ge 0}$が$4m_1 + m_2 \\le 3$を満たすことを示し、$m_1 = 0$すなわち$L(1 + it, \\chi) \\ne 0$（<!--ref:l1-nonvanishing#thm-46-1|定理 {n}.1-->[定理 46.1](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-1)<!--/ref--> (3)および<!--ref:l1-nonvanishing#thm-46-2|定理 {n}.2-->[定理 46.2](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-2)<!--/ref--> (2)）の別証を与えよ。
2. $t = 0$かつ$\\chi \\ne \\chi_0$が実非主指標（$\\chi^2 = \\chi_0$）のとき、(1)の不等式に$(\\sigma - 1) > 0$を掛けて$\\sigma \\to 1+$の極限をとることで、$s = 1$における$L(s, \\chi)$の零点位数$m_1 = \\operatorname{ord}_{s=1} L(s, \\chi)$が$m_1 \\le 1$を満たす（すなわち$2$位以上の重零点はこの位数比較だけで排除でき、この位数比較からは排除できない単純零点$m_1 = 1$に対して本書では<!--ref:l1-nonvanishing#prop-46-1|第{n}章 §{n}.3 命題 {n}.1-->[第46章 §46.3 命題 46.1](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref--> (1)の正値性論法を用いる）ことを示せ。さらに法$q = 4$の実非主指標$\\chi_4$（$\\chi_4^2 = \\chi_{0, 4}$）に対し、第$3$因子$L(\\sigma + 2it, \\chi_{0, 4}) = (1 - 2^{-(\\sigma + 2it)})\\zeta(\\sigma + 2it)$の$\\sigma \\to 1+$における振る舞いを$t = 0$と$t = 1$のそれぞれで比較し、$t = 1$で極の障害が消える仕組みを直接確かめよ。

::: details ヒント
1. 素数冪$n = p^k$で$\\chi(p) = e^{i\\theta_p}$（$p \\nmid q$）または$0$（$p \\mid q$）とおき、$\\operatorname{Re}(\\chi(n)n^{-it})$を$\\cos$で表します。$\\sigma \\to 1+$では、正則点$s_0$（零点位数$m \\ge 0$）における対数微分が$\\frac{f'(s)}{f(s)} = \\frac{m}{s - s_0} + O(1)$（<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](../chapters/ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (2)）、$1$位の極$s = 1$では$-\\frac{L'(\\sigma, \\chi_0)}{L(\\sigma, \\chi_0)} = \\frac{1}{\\sigma - 1} + O_q(1)$（<!--ref:dirichlet-l-continuation#lem-45-2|第{n}章 §{n}.4 補題 {n}.2-->[第45章 §45.4 補題 45.2](../chapters/ch45-dirichlet-l-and-prime-sums.md#lem-45-2)<!--/ref--> (2)）となることを用い、全体に$(\\sigma - 1)$を掛けて$\\sigma \\to 1+$をとります。
2. $\\chi^2 = \\chi_0,\\ t = 0$では第$3$因子も$-\\frac{L'(\\sigma, \\chi_0)}{L(\\sigma, \\chi_0)} = \\frac{1}{\\sigma - 1} + O_q(1)$となって係数が$3 + 1 = 4$になり、$4 - 4m_1 \\ge 0$から$m_1 \\le 1$が出ます。法$q = 4$の$t = 1$では$1 + 2i \\ne 1$であり、$\\lvert 1 - 2^{-1 - 2i}\\rvert \\ge \\frac{1}{2}$かつ$\\zeta(1 + 2i)$が有限値になります。
:::

::: details 解答
1. 実数$\\sigma > 1$と$t \\in \\mathbb{R}$を固定する。<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)より$\\operatorname{Re}(s) > 1$上で$-\\frac{L'(s, \\psi)}{L(s, \\psi)} = \\sum_{n=1}^\\infty \\frac{\\psi(n)\\Lambda(n)}{n^s}$は絶対収束する。ここで$\\Lambda(n)$が非零となるのは素数冪$n = p^k$（$p \\in \\mathcal{P},\\ k \\in \\mathbb{N}$）のみである。

   $p \\mid q$の素数では$\\chi_0(p^k) = \\chi(p^k) = \\chi^2(p^k) = 0$であり、$p \\nmid q$の素数では$\\lvert\\chi(p)\\rvert = 1$ゆえ実数$\\theta_p \\in \\mathbb{R}$をとって$\\chi(p) = e^{i\\theta_p}$と書ける。$\\phi_{p, k} := k(\\theta_p - t\\log p) \\in \\mathbb{R}$とおくと、完全乗法性より

   $$
   \\begin{aligned}
   \\chi_0(p^k) &= 1, \\\\
   \\operatorname{Re}\\bigl(\\chi(p^k)p^{-ikt}\\bigr) &= \\cos\\phi_{p, k}, \\\\
   \\operatorname{Re}\\bigl(\\chi^2(p^k)p^{-2ikt}\\bigr) &= \\cos(2\\phi_{p, k})
   \\end{aligned}
   $$

   が成り立つ。絶対収束和の実部との交換および<!--ref:pnt#lem-30-1|第{n}章 §{n}.1 補題 {n}.1-->[第30章 §30.1 補題 30.1](../chapters/ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref--> (1)（$3 + 4\\cos\\phi + \\cos 2\\phi \\ge 0$）より、

   $$
   \\begin{aligned}
   &-3\\frac{L'(\\sigma, \\chi_0)}{L(\\sigma, \\chi_0)}
   - 4\\operatorname{Re}\\frac{L'(\\sigma + it, \\chi)}{L(\\sigma + it, \\chi)}
   - \\operatorname{Re}\\frac{L'(\\sigma + 2it, \\chi^2)}{L(\\sigma + 2it, \\chi^2)} \\\\
   &\\quad = \\sum_{p \\nmid q}\\sum_{k=1}^\\infty \\frac{\\log p}{p^{k\\sigma}}\\Bigl(3 + 4\\cos\\phi_{p, k} + \\cos(2\\phi_{p, k})\\Bigr) \\ge 0
   \\end{aligned}
   $$

   を得る。なお第$1$項$-3\\frac{L'(\\sigma, \\chi_0)}{L(\\sigma, \\chi_0)}$を$-3\\frac{\\zeta'(\\sigma)}{\\zeta(\\sigma)} = 3\\sum_{p \\in \\mathcal{P}}\\sum_{k=1}^\\infty \\frac{\\log p}{p^{k\\sigma}}$に替えれば、$p \\mid q$の項にも$\\frac{3\\log p}{p^{k\\sigma}} > 0$が加わるため（$q = 1$では両者一致）、やはり左辺は$0$以上となる。

   次に、$t \\ne 0$（任意の$\\chi \\bmod q$）または$t = 0$かつ$\\chi$が非実指標（<!--ref:l1-nonvanishing#thm-46-1|定理 {n}.1-->[定理 46.1](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-1)<!--/ref--> (1)より$\\chi^2 \\ne \\chi_0$）と仮定する。<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->により、$L(s, \\chi)$は$s_1 := 1 + it$の近傍で正則、かつ$L(s, \\chi^2)$は$s_2 := 1 + 2it$の近傍で正則である（$t \\ne 0$なら$s_1, s_2 \\ne 1$、$t = 0$なら$\\chi \\ne \\chi_0$かつ$\\chi^2 \\ne \\chi_0$ゆえ$s = 1$でも正則）。

   それぞれの点における零点の位数を$m_1 := \\operatorname{ord}_{s_1}\\bigl(L(\\cdot, \\chi)\\bigr) \\in \\mathbb{Z}_{\\ge 0}$および$m_2 := \\operatorname{ord}_{s_2}\\bigl(L(\\cdot, \\chi^2)\\bigr) \\in \\mathbb{Z}_{\\ge 0}$とおく（$m_j = 0$は非零を意味する）。<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](../chapters/ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (2)より、十分小さい$\\sigma - 1 > 0$に対して

   $$
   \\begin{aligned}
   \\frac{L'(\\sigma + it, \\chi)}{L(\\sigma + it, \\chi)} &= \\frac{m_1}{\\sigma - 1} + O(1), \\\\
   \\frac{L'(\\sigma + 2it, \\chi^2)}{L(\\sigma + 2it, \\chi^2)} &= \\frac{m_2}{\\sigma - 1} + O(1)
   \\end{aligned}
   $$

   が成り立ち（暗黙定数は$q, \\chi, t$に依存し得る）、両者の実部もそれぞれ$\\frac{m_1}{\\sigma - 1} + O(1)$、$\\frac{m_2}{\\sigma - 1} + O(1)$となる。一方、<!--ref:dirichlet-l-continuation#lem-45-2|第{n}章 §{n}.4 補題 {n}.2-->[第45章 §45.4 補題 45.2](../chapters/ch45-dirichlet-l-and-prime-sums.md#lem-45-2)<!--/ref--> (2)より$-\\frac{L'(\\sigma, \\chi_0)}{L(\\sigma, \\chi_0)} = \\frac{1}{\\sigma - 1} + O_q(1)$であるから、不等式の第$1$項$-3\\frac{L'(\\sigma, \\chi_0)}{L(\\sigma, \\chi_0)}$は$\\frac{3}{\\sigma - 1} + O_q(1)$となる。

   これらを上の不等式に代入し、正数$\\sigma - 1 > 0$を両辺に掛けると、

   $$
   0 \\le (3 - 4m_1 - m_2) + O_{q, \\chi, t}(\\sigma - 1)
   $$

   となる。$\\sigma \\to 1+$の極限をとれば$3 - 4m_1 - m_2 \\ge 0$、すなわち$4m_1 + m_2 \\le 3$が従う。$m_1, m_2 \\in \\mathbb{Z}_{\\ge 0}$であるため$4m_1 \\le 3$は$m_1 = 0$を強制し、$L(1 + it, \\chi) \\ne 0$（$t = 0$では<!--ref:l1-nonvanishing#thm-46-1|第{n}章 §{n}.1 定理 {n}.1-->[第46章 §46.1 定理 46.1](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-1)<!--/ref--> (3)、$t \\ne 0$では<!--ref:l1-nonvanishing#thm-46-2|第{n}章 §{n}.4 定理 {n}.2-->[第46章 §46.4 定理 46.2](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-2)<!--/ref--> (2)）が証明された。

2. $t = 0$かつ$\\chi \\ne \\chi_0$が実非主指標であるとき、$\\chi^2 = \\chi_0$である。<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)より$L(s, \\chi)$は$s = 1$の近傍で正則であり、$m_1 := \\operatorname{ord}_{s=1}\\bigl(L(\\cdot, \\chi)\\bigr) \\in \\mathbb{Z}_{\\ge 0}$とおくと、十分小さい$\\sigma - 1 > 0$に対して$\\frac{L'(\\sigma, \\chi)}{L(\\sigma, \\chi)} = \\frac{m_1}{\\sigma - 1} + O_{q, \\chi}(1)$である（$L(\\sigma, \\chi) \\in \\mathbb{R}$）。

   一方、$\\chi^2$が主指標$\\chi_0$に一致するため、<!--ref:dirichlet-l-continuation#lem-45-2|第{n}章 §{n}.4 補題 {n}.2-->[第45章 §45.4 補題 45.2](../chapters/ch45-dirichlet-l-and-prime-sums.md#lem-45-2)<!--/ref--> (2)の$-\\frac{L'(\\sigma, \\chi_0)}{L(\\sigma, \\chi_0)} = \\frac{1}{\\sigma - 1} + O_q(1)$より、不等式の第$1$項は$\\frac{3}{\\sigma - 1} + O_q(1)$、第$3$項は$\\frac{1}{\\sigma - 1} + O_q(1)$の寄与を持つ。(1)の不等式（$t = 0$）に代入すると、

   $$
   0 \\le \\frac{3 - 4m_1 + 1}{\\sigma - 1} + O_{q, \\chi}(1) = \\frac{4(1 - m_1)}{\\sigma - 1} + O_{q, \\chi}(1)
   $$

   となる。両辺に$\\sigma - 1 > 0$を掛けて$\\sigma \\to 1+$の極限をとれば$4(1 - m_1) \\ge 0$、すなわち$\\operatorname{ord}_{s=1} L(s, \\chi) = m_1 \\le 1$を得る。したがって$2$位以上の重零点（$m_1 \\ge 2$）は$3$-$4$-$1$不等式の位数比較だけで排除される一方、単純零点（$m_1 = 1$）だけは主極の係数$3 + 1 = 4$とちょうど釣り合って極限が$0 \\ge 0$となるためこの位数比較からは排除できず、本書ではその排除に<!--ref:l1-nonvanishing#prop-46-1|第{n}章 §{n}.3 命題 {n}.1-->[第46章 §46.3 命題 46.1](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref--> (1)の正値性論法を用いる。

   最後に法$q = 4$の実非主指標$\\chi_4$（$\\chi_4^2 = \\chi_{0, 4}$）で第$3$因子の違いを直接確かめる。<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (2)より$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上で$L(s, \\chi_{0, 4}) = (1 - 2^{-s})\\zeta(s)$である。

   - **$t = 0$の場合**
     $1 - 2^{-\\sigma} = \\frac{1}{2} + \\frac{\\log 2}{2}(\\sigma - 1) + O\\bigl((\\sigma - 1)^2\\bigr)$および$\\zeta(\\sigma) = \\frac{1}{\\sigma - 1} + O(1)$より、$\\sigma \\to 1+$で$L(\\sigma, \\chi_{0, 4}) = \\frac{1}{2(\\sigma - 1)} + O(1)$と$1$位の極として発散する。
   - **$t = 1$の場合**
     $s = 1 + 2i \\ne 1$は$\\Omega_+$に属し、$\\zeta(s)$は$s = 1 + 2i$で正則である。また有限因子は$\\lvert 2^{-1 - 2i}\\rvert = \\frac{1}{2}$より$\\lvert 1 - 2^{-1 - 2i}\\rvert \\ge 1 - \\frac{1}{2} = \\frac{1}{2} > 0$と非零有限値に収束する。よって$\\lim_{\\sigma \\to 1+} L(\\sigma + 2i, \\chi_{0, 4}) = (1 - 2^{-1 - 2i})\\zeta(1 + 2i) \\in \\mathbb{C}$と有限値に収束し、$t = 0$で起きていた極の障害が完全に消える。$\\blacksquare$
:::
`,i={};export{i as figures,n as rawExerciseMarkdown,$ as rawMarkdown};
