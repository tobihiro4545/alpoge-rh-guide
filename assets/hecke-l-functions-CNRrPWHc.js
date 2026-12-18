const a=`# 第<!--chnum:hecke-l-functions-->57<!--/chnum-->章 ヘッケ量指標とヘッケ$L$関数——無限位数の指標と完備化関数等式

<!--ch:dedekind-hecke-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->ではデデキントゼータ関数$\\zeta_K(s)$のオイラー積を証明し、$2$次体では$\\zeta_K(s) = \\zeta(s)L(s, \\chi_\\Delta)$となることを導いた。しかし同章の最後に見えた通り、ガウス整数環$\\mathbb{Z}[i]$において同じノルム$5$をもつ共役素イデアル$\\mathfrak{p}_5 = (2 + i)\\mathbb{Z}[i]$と$\\overline{\\mathfrak{p}}_5 = (2 - i)\\mathbb{Z}[i]$は、ノルムだけで数える$\\zeta_{\\mathbb{Q}(i)}(s)$の係数$a_{\\mathbb{Q}(i)}(5) = 2$の中では$1 + 1 = 2$と合算されてしまい、複素平面上での向きの違いを区別できない。

では、生成元$2 + i$と$2 - i$の偏角を重みにして両者を分離できないだろうか。素朴にイデアル$\\alpha\\mathbb{Z}[i]$へ$\\alpha/\\lvert\\alpha\\rvert$を割り当てようとすると、同じイデアルを表す単元倍$u\\alpha$（$u \\in \\mathbb{Z}[i]^\\times = \\{\\pm 1, \\pm i\\}$）の選び方によって値が$u$倍だけずれてしまい、イデアルの関数として定まらない。また法$\\mathfrak{m} = \\mathbb{Z}[i]$の有限剰余類群$(\\mathbb{Z}[i]/\\mathbb{Z}[i])^\\times$は$1$元しかないため、有限商群の指標だけでも何も区別できない。ところが位相を$4$乗した$(\\alpha/\\lvert\\alpha\\rvert)^4$を選べば$u^4 = 1$によって単元の不定性が消え、$\\mathfrak{p}_5$と$\\overline{\\mathfrak{p}}_5$の$2$つの寄与に異なる値$\\frac{-7 + 24i}{25}$と$\\frac{-7 - 24i}{25}$がついて区別され、ノルム$5$の係数も$1 + 1 = 2$からその和$-\\frac{14}{25}$へと変わる。

本章の問いは、一般の代数体$K$で有限法$\\mathfrak{m}$の合同条件と実・複素埋め込みでの連続位相因子（**ユニタリ無限型**）を矛盾なく両立させた**ヘッケ量指標**$\\psi_{\\mathrm{H}}$をどう定式化し、その**ヘッケ$L$関数**$L(s, \\psi_{\\mathrm{H}})$にオイラー積と関数等式を与えられるか、そしてこの数体の世界からなぜ次章以降で「格子とフーリエ係数」へ舞台を乗り換えるのか、である。<!--ref:hecke-l-functions#sec-57-1|§{n}.1-->[§57.1](#sec-57-1)<!--/ref-->で量指標と$\\mathbb{Q}(i)$の無限位数例・イデール類指標との対応を整え、<!--ref:hecke-l-functions#sec-57-2|§{n}.2-->[§57.2](#sec-57-2)<!--/ref-->でヘッケ$L$関数のオイラー積と原始指標への還元を証明し、<!--ref:hecke-l-functions#sec-57-3|§{n}.3-->[§57.3](#sec-57-3)<!--/ref-->では一般の完備ヘッケ$L$関数の有理型接続と関数等式を[\`[Paulin]\`](../references/bibliography.md#bib-paulin)等から引用したうえで、有限$L$関数の極・零点位数と$\\mathbb{Q}$および虚$2$次体の自明指標を手計算で検算する（実$2$次体は<!--ex:hecke-l-functions#exr-57-2|問題 {n}.2-->[問題 57.2](../exercises/ex57.md#exr-57-2)<!--/ex-->で扱う）。

---

<a id="sec-57-1"></a>
## §57.1 ヘッケ量指標と類数$1$の無限位数例

::: prereq
### 剰余環の演算と有限群の群指標 | <!--ref:polynomial-rings#def-32-2|第{n}章 §{n}.1 定義 {n}.2-->[第32章 §32.1 定義 32.2](./ch32-ideals-and-polynomial-rings.md#def-32-2)<!--/ref-->・<!--ref:dirichlet-characters#def-44-1|第{n}章 §{n}.1 定義 {n}.1-->[第44章 §44.1 定義 44.1](./ch44-dirichlet-characters-and-l-functions.md#def-44-1)<!--/ref-->
イデアル・剰余環の演算、および有限アーベル群$G$の群指標$G \\to \\mathbb{C}^\\times$。

### イデアルの互いに素と素イデアル一意分解 | <!--ref:prime-ideal-factorization#def-53-2|第{n}章 §{n}.1 定義 {n}.2-->[第53章 §53.1 定義 53.2](./ch53-ideals-and-prime-ideal-factorization.md#def-53-2)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-1|§{n}.2 定理 {n}.1-->[§53.2 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-2|§{n}.3 定理 {n}.2-->[§53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref-->
イデアルの積・互いに素、素イデアル一意分解、および単項イデアルの絶対ノルム。

### 複素埋め込みの延長とCM体 | <!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#def-55-1|定義 {n}.1-->[定義 55.1](./ch55-cm-fields-and-inert-primes.md#def-55-1)<!--/ref-->
$[K : \\mathbb{Q}]$個の複素埋め込み$K \\hookrightarrow \\mathbb{C}$の存在、実・虚埋め込みの分類、およびCM体。

### ガウス整数環の単項性と$1$の冪根 | <!--ref:dedekind-hecke#lem-56-1|第{n}章 §{n}.1 補題 {n}.1-->[第56章 §56.1 補題 56.1](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-1)<!--/ref-->
$\\mathbb{Z}[i]$の全イデアルの単項性、および$\\mathbb{Q}(i)$の$1$の冪根が$\\{\\pm 1, \\pm i\\}$に限られること。
:::

ディリクレ$L$関数を一般の代数体$K$へ広げるにあたり、まず$K = \\mathbb{Q}$を見直そう。法$q$のディリクレ指標$\\chi$について、<!--ref:twisted-theta-functional-eq#def-49-1|第{n}章 定義 {n}.1-->[第49章 定義 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-1)<!--/ref-->のパリティを本章ではイデアル$\\mathfrak{a}$と区別して$\\varepsilon_1 \\in \\{0, 1\\}$（$\\chi(-1) = (-1)^{\\varepsilon_1}$）と書く。任意の$a \\in \\mathbb{Z} \\setminus \\{0\\}$（$\\gcd(a, q) = 1$）でイデアル$a\\mathbb{Z}$の値を生成元の符号によらず定めるには、

$$
\\psi_{\\mathrm{H}}(a\\mathbb{Z}) = \\chi(\\lvert a\\rvert) = \\chi(a)\\operatorname{sgn}(a)^{\\varepsilon_1}
$$

と実無限素点の符号因子を添える必要がある。たとえば法$4$の**奇指標$\\chi_4$**（主指標とは異なり$\\chi_4(3) = -1,\\ \\varepsilon_1 = 1$）で$a = -3 \\equiv 1 \\pmod 4$をとると、$\\chi_4(-3) = 1$なのに対し$\\psi_{\\mathrm{H}}((-3)\\mathbb{Z}) = \\chi_4(3) = -1 = \\chi_4(-3)\\operatorname{sgn}(-3)^1$となる。

一般の代数体$K$（$m = [K : \\mathbb{Q}]$）では、<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->冒頭（<!--ref:cm-fields-inert-primes#def-55-1|定義 {n}.1-->[定義 55.1](./ch55-cm-fields-and-inert-primes.md#def-55-1)<!--/ref-->の直前）の埋め込み延長により、標数$0$では各単拡大の最小多項式が分離的であるため各段の根の数を掛けてちょうど$m$個の埋め込み$K \\hookrightarrow \\mathbb{C}$が存在する。実埋め込み$\\sigma_1, \\dots, \\sigma_{r_1}\\colon K \\hookrightarrow \\mathbb{R}$と、非実埋め込みの共役対$(\\tau_1, \\overline{\\tau}_1), \\dots, (\\tau_{r_2}, \\overline{\\tau}_{r_2})$の代表$\\tau_1, \\dots, \\tau_{r_2}$をとれば$r_1 + 2r_2 = m$である（虚$2$次体で$r_1 = 0, r_2 = 1$、CM体で$r_1 = 0, r_2 = m/2$）。

非零整イデアル$\\mathfrak{m} \\subseteq \\mathcal{O}_K$に対し$\\mathcal{I}_K(\\mathfrak{m}) := \\{\\mathfrak{a} \\subseteq \\mathcal{O}_K : \\mathfrak{a} \\ne (0),\\ \\mathfrak{a} + \\mathfrak{m} = \\mathcal{O}_K\\}$とおく。$\\mathfrak{a}, \\mathfrak{b} \\in \\mathcal{I}_K(\\mathfrak{m})$ならば$\\mathcal{O}_K = (\\mathfrak{a} + \\mathfrak{m})(\\mathfrak{b} + \\mathfrak{m}) \\subseteq \\mathfrak{a}\\mathfrak{b} + \\mathfrak{m}$かつ$\\mathfrak{a}\\mathfrak{b} \\ne (0)$ゆえ、$\\mathcal{I}_K(\\mathfrak{m})$はイデアルの積で閉じている。

<a id="def-57-1"></a>
> **定義 57.1（ユニタリ無限型とヘッケ量指標・導手）**
> 代数体$K$の実埋め込みを$\\sigma_1, \\dots, \\sigma_{r_1}$、代表複素埋め込みを$\\tau_1, \\dots, \\tau_{r_2}$とし、$S^1 := \\{z \\in \\mathbb{C} : \\lvert z\\rvert = 1\\}$とおく。
>
> 1. **ユニタリ無限型**
>    $\\varepsilon_v \\in \\{0, 1\\}$、$k_w \\in \\mathbb{Z}$、$t_v, s_w \\in \\mathbb{R}$が定める準同型$\\psi_\\infty\\colon K^\\times \\to S^1$、
>
>    $$
>    \\begin{aligned}
>    \\psi_\\infty(\\alpha)
>    &:= \\prod_{v=1}^{r_1} \\operatorname{sgn}\\bigl(\\sigma_v(\\alpha)\\bigr)^{\\varepsilon_v} \\lvert\\sigma_v(\\alpha)\\rvert^{i t_v} \\\\
>    &\\quad \\times \\prod_{w=1}^{r_2} \\left(\\frac{\\tau_w(\\alpha)}{\\lvert\\tau_w(\\alpha)\\rvert}\\right)^{k_w} \\lvert\\tau_w(\\alpha)\\rvert^{2 i s_w}
>    \\end{aligned}
>    $$
>
>    を**ユニタリ無限型**（unitary infinity type）という。
> 2. **法$\\mathfrak{m}$のヘッケ量指標**
>    非零整イデアル$\\mathfrak{m} \\subseteq \\mathcal{O}_K$とユニタリ無限型$\\psi_\\infty$に対し、写像$\\psi_{\\mathrm{H}}\\colon \\mathcal{I}_K(\\mathfrak{m}) \\to S^1$が次を満たすとき、法$\\mathfrak{m}$・無限型$\\psi_\\infty$の**ヘッケ量指標**（Hecke character / Größencharakter）という：
>    - **乗法性**：$\\psi_{\\mathrm{H}}(\\mathcal{O}_K) = 1$かつ任意の$\\mathfrak{a}, \\mathfrak{b} \\in \\mathcal{I}_K(\\mathfrak{m})$で$\\psi_{\\mathrm{H}}(\\mathfrak{a}\\mathfrak{b}) = \\psi_{\\mathrm{H}}(\\mathfrak{a})\\psi_{\\mathrm{H}}(\\mathfrak{b})$。
>    - **剰余一致条件**：$\\alpha - 1 \\in \\mathfrak{m}$を満たすすべての$\\alpha \\in \\mathcal{O}_K \\setminus \\{0\\}$で$\\psi_{\\mathrm{H}}(\\alpha\\mathcal{O}_K) = \\psi_\\infty(\\alpha)$。
>
>    また$\\mathfrak{a} \\notin \\mathcal{I}_K(\\mathfrak{m})$に対しては$\\psi_{\\mathrm{H}}(\\mathfrak{a}) := 0$と拡張する。
> 3. **誘導指標・導手・原始量指標**
>    $\\mathfrak{m}' \\mid \\mathfrak{m}$なるイデアル$\\mathfrak{m}'$の量指標$\\psi_{\\mathrm{H}}'$（同じ無限型）を$\\mathcal{I}_K(\\mathfrak{m})$へ制限したものを$\\psi_{\\mathrm{H}}'$から**誘導された**指標という。$\\psi_{\\mathrm{H}}$を誘導する最大のイデアル（最小の法）$\\mathfrak{f}_{\\psi_{\\mathrm{H}}} \\mid \\mathfrak{m}$を**導手**（conductor）、対応する法$\\mathfrak{f}_{\\psi_{\\mathrm{H}}}$の量指標$\\psi_{\\mathrm{H}}^*$を**原始量指標**（primitive Hecke character）という。

定義 57.1 (2)より、単元$u \\in \\mathcal{O}_K^\\times$が$u \\equiv 1 \\pmod{\\mathfrak{m}}$を満たせば$u\\mathcal{O}_K = \\mathcal{O}_K$から$\\psi_\\infty(u) = 1$が必要になる。また単項イデアル上で、法$\\mathfrak{m} = \\mathcal{O}_K$のときはすべての非零元$\\alpha \\in \\mathcal{O}_K \\setminus \\{0\\}$で$\\psi_{\\mathrm{H}}(\\alpha\\mathcal{O}_K) = \\psi_\\infty(\\alpha)$となり剰余類因子は自明である。

真イデアル$\\mathfrak{m} \\subsetneq \\mathcal{O}_K$のときは、$\\alpha\\mathcal{O}_K \\in \\mathcal{I}_K(\\mathfrak{m})$なる非零元$\\alpha$に$\\alpha\\gamma - 1 \\in \\mathfrak{m}$なる$\\gamma \\in \\mathcal{O}_K$（$1 \\notin \\mathfrak{m}$ゆえ$\\gamma \\ne 0$、$\\gamma\\mathcal{O}_K \\in \\mathcal{I}_K(\\mathfrak{m})$）がとれる。$\\beta \\equiv \\alpha \\pmod{\\mathfrak{m}}$なる非零元$\\beta$（$\\alpha\\gamma, \\beta\\gamma \\ne 0$）をとると$\\beta\\gamma \\equiv \\alpha\\gamma \\equiv 1 \\pmod{\\mathfrak{m}}$だから剰余一致条件より比の式

$$
\\begin{aligned}
\\frac{\\psi_{\\mathrm{H}}(\\beta\\mathcal{O}_K)}{\\psi_\\infty(\\beta)}
&= \\frac{\\psi_{\\mathrm{H}}(\\beta\\gamma\\mathcal{O}_K)}{\\psi_\\infty(\\beta\\gamma)}\\cdot\\frac{\\psi_\\infty(\\gamma)}{\\psi_{\\mathrm{H}}(\\gamma\\mathcal{O}_K)} \\\\
&= \\frac{\\psi_\\infty(\\gamma)}{\\psi_{\\mathrm{H}}(\\gamma\\mathcal{O}_K)}
= \\frac{\\psi_{\\mathrm{H}}(\\alpha\\mathcal{O}_K)}{\\psi_\\infty(\\alpha)}
\\end{aligned}
$$

が成り立つため、$\\chi_{\\mathfrak{m}}(\\alpha + \\mathfrak{m}) := \\psi_{\\mathrm{H}}(\\alpha\\mathcal{O}_K)\\psi_\\infty(\\alpha)^{-1}$は$(\\mathcal{O}_K/\\mathfrak{m})^\\times$の群指標を定め、$\\psi_{\\mathrm{H}}(\\alpha\\mathcal{O}_K) = \\chi_{\\mathfrak{m}}(\\alpha + \\mathfrak{m})\\psi_\\infty(\\alpha)$と分解される。

任意の法$\\mathfrak{m}$のヘッケ量指標$\\psi_{\\mathrm{H}}$に対する導手$\\mathfrak{f}_{\\psi_{\\mathrm{H}}} \\mid \\mathfrak{m}$と原始量指標$\\psi_{\\mathrm{H}}^*$の一意存在については、本書では証明せず**デイヴィッド・ローリック**（David E. Rohrlich）の講義録 *Root numbers*（[\`[Rohr]\`](../references/bibliography.md#bib-rohr) Lecture 1 §2, p. 8）に記された結果を用いる。同書は$\\mathfrak{m}$と互いに素な分数イデアルを用いるが、素イデアル一意分解により定義 57.1 の$\\psi_{\\mathrm{H}}$は$\\widetilde{\\psi}_{\\mathrm{H}}(\\mathfrak{a}\\mathfrak{b}^{-1}) := \\psi_{\\mathrm{H}}(\\mathfrak{a})\\psi_{\\mathrm{H}}(\\mathfrak{b})^{-1}$（$\\mathfrak{a}, \\mathfrak{b} \\in \\mathcal{I}_K(\\mathfrak{m})$）として乗法的に一意に延長される。

実際、$\\alpha = a/b \\in K^\\times$（$a, b \\in \\mathcal{O}_K \\setminus \\{0\\}$が$\\mathfrak{m}$と互いに素で$a \\equiv b \\pmod{\\mathfrak{m}}$）に対しても、$\\chi_{\\mathfrak{m}}(a + \\mathfrak{m}) = \\chi_{\\mathfrak{m}}(b + \\mathfrak{m})$（$\\mathfrak{m} = \\mathcal{O}_K$なら自明）から$\\widetilde{\\psi}_{\\mathrm{H}}(\\alpha\\mathcal{O}_K) = \\psi_\\infty(\\alpha)$となる。逆に最小法$\\mathfrak{f}_{\\psi_{\\mathrm{H}}}$上の原始指標を$\\mathcal{I}_K(\\mathfrak{f}_{\\psi_{\\mathrm{H}}})$へ制限すれば定義 57.1 (3)に戻る。

無限型$\\psi_\\infty \\equiv 1$に限れば類数$1$・法$\\mathcal{O}_K$では自明指標しか生まれないが、無限型を許すと類数$1$・導手$\\mathcal{O}_K$でも無限位数の量指標が存在する。ここでいう類数$1$とは、すべての非零整イデアルが単項であることだ。ガウス数体$K = \\mathbb{Q}(i)$でその具体例を見よう。

<a id="prop-57-1"></a>
> **命題 57.1（$\\mathbb{Q}(i)$上の無限位数ヘッケ量指標）**
> ガウス数体$K = \\mathbb{Q}(i)$（$\\tau_1$は恒等埋め込み）で$\\psi_\\infty(\\alpha) := (\\alpha/\\lvert\\alpha\\rvert)^4$（$k_1 = 4,\\ s_1 = 0$）と定める。
>
> 1. **良定義性と原始性**：任意の非零イデアル$\\mathfrak{a} = \\alpha\\mathbb{Z}[i]$に対し$\\psi_{\\mathrm{H}}(\\mathfrak{a}) := (\\alpha/\\lvert\\alpha\\rvert)^4$は良定義であり、法$\\mathbb{Z}[i]$（導手$\\mathbb{Z}[i]$）の原始ヘッケ量指標を定める。
> 2. **具体値と無限位数**：$\\mathfrak{p}_2 := (1 + i)$、$(p)$（$p \\equiv 3 \\pmod 4$）、および$\\mathfrak{p}_5 := (2 + i),\\ \\overline{\\mathfrak{p}}_5 := (2 - i)$での値は
>
>    $$
>    \\begin{aligned}
>    \\psi_{\\mathrm{H}}(\\mathfrak{p}_2) &= -1, &
>    \\psi_{\\mathrm{H}}((p)) &= 1 \\quad (p \\equiv 3 \\pmod 4), \\\\
>    \\psi_{\\mathrm{H}}(\\mathfrak{p}_5) &= \\frac{-7 + 24i}{25}, &
>    \\psi_{\\mathrm{H}}(\\overline{\\mathfrak{p}}_5) &= \\frac{-7 - 24i}{25}
>    \\end{aligned}
>    $$
>
>    であり、全$m \\in \\mathbb{N}$で$\\psi_{\\mathrm{H}}(\\mathfrak{p}_5^m) \\ne 1$（無限位数）である。

**証明.** **(1)** <!--ref:dedekind-hecke#lem-56-1|第{n}章 補題 {n}.1-->[第56章 補題 56.1](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-1)<!--/ref--> (1), (2)より全イデアルは単項で$\\mathbb{Z}[i]^\\times = \\{\\pm 1, \\pm i\\}$の元$u$は$u^4 = 1$を満たすため、$(u\\alpha/\\lvert u\\alpha\\rvert)^4 = (\\alpha/\\lvert\\alpha\\rvert)^4$と良定義になる。乗法性と法$\\mathbb{Z}[i]$での剰余一致条件は定義から直ちに従い、単位イデアル$\\mathbb{Z}[i]$の約数イデアル$\\mathfrak{m}' \\mid \\mathbb{Z}[i]$は$\\mathbb{Z}[i] \\subseteq \\mathfrak{m}' \\subseteq \\mathbb{Z}[i]$より$\\mathbb{Z}[i]$自身に限られるため導手も$\\mathbb{Z}[i]$（原始的）である。

**(2)** $(1 + i)^2 = 2i,\\ \\lvert 1 + i\\rvert^2 = 2$より$\\psi_{\\mathrm{H}}(\\mathfrak{p}_2) = -1$、$p > 0$の実数ゆえ$\\psi_{\\mathrm{H}}((p)) = 1$、$(2 + i)^2 = 3 + 4i$より$\\psi_{\\mathrm{H}}(\\mathfrak{p}_5) = \\frac{(3 + 4i)^2}{25} = \\frac{-7 + 24i}{25}$と共役$\\frac{-7 - 24i}{25}$を得る。もしある$m \\in \\mathbb{N}$で$\\zeta_0 := \\psi_{\\mathrm{H}}(\\mathfrak{p}_5) \\in K$が$\\zeta_0^m = 1$を満たす（$1$の冪根になる）なら、$\\zeta_0$はモニック整数係数多項式$X^m - 1$の根ゆえ$\\mathcal{O}_K = \\mathbb{Z}[i]$に属し、逆元も$\\zeta_0^{-1} = \\zeta_0^{m - 1} \\in \\mathcal{O}_K$と冪で書けるため$\\zeta_0 \\in \\mathcal{O}_K^\\times = \\{\\pm 1, \\pm i\\}$（<!--ref:dedekind-hecke#lem-56-1|第{n}章 補題 {n}.1-->[第56章 補題 56.1](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-1)<!--/ref--> (2)）となるが、$\\frac{-7 + 24i}{25} \\notin \\mathbb{Z}[i]$で矛盾する。$\\blacksquare$

なお$k_1 = 1$へ下げても、法を$\\mathfrak{m} = (1 + i)^3$に強めて$u \\equiv 1 \\pmod{\\mathfrak{m}}$を満たす単元を$u = 1$だけに絞れば原始量指標を作れる（<!--ex:hecke-l-functions#exr-57-1|問題 {n}.1-->[問題 57.1](../exercises/ex57.md#exr-57-1)<!--/ex-->）。

次に、原始量指標$\\psi_{\\mathrm{H}}^*$をイデール類指標として読む手順を述べる（アデール・イデールや完備化の一般定義は<!--ref:appendix#sec-A-4|{label} §{n}.4-->[巻末補遺 §A.4](./appendix.md#sec-A-4)<!--/ref-->へ譲る）。イデアル上の定義 57.1 だけでも次節<!--ref:hecke-l-functions#sec-57-2|§{n}.2-->[§57.2](#sec-57-2)<!--/ref-->のオイラー積までは進めるが、この対応がここで必要になるのは、<!--ref:hecke-l-functions#sec-57-3|§{n}.3-->[§57.3](#sec-57-3)<!--/ref-->で無限型を無限素点の完備化$\\Gamma$因子$L_\\infty(s, \\chi)$へ渡し、さらに後の<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->で部分$L$値の局所除外規約を合わせるためである（初読では上の命題 57.1 から直ちに<!--ref:hecke-l-functions#sec-57-2|§{n}.2-->[§57.2](#sec-57-2)<!--/ref-->へ進み、<!--ref:hecke-l-functions#sec-57-3|§{n}.3-->[§57.3](#sec-57-3)<!--/ref-->に入る際にここへ戻って無限成分の逆符号を確認してもよい）。

イデール群$\\mathbb{A}_K^\\times$とは、各素数（非零素イデアル$\\mathfrak{p}$）の側と無限（実・複素埋め込み）の側の非零元を、有限個を除くすべての素イデアルで付随する絶対値が$1$になるように一組へ束ねた群であり、体の非零元$\\alpha \\in K^\\times$を全成分に同じ数として並べた対角元$(\\alpha)_v$を**主イデール**という。

「同じ数を各素数の側と無限側で一緒に眺める」意味を$K = \\mathbb{Q}$の$\\alpha = 3$で確かめておこう。<!--ref:frobenius-function-field#sec-35-3|第{n}章 §{n}.3-->[第35章 §35.3](./ch35-frobenius-and-polynomial-zeta.md#sec-35-3)<!--/ref-->で見た$\\mathbb{Q}$の積公式$\\lvert r\\rvert_\\infty\\prod_{p \\in \\mathcal{P}}\\lvert r\\rvert_p = 1$（$r \\in \\mathbb{Q}^\\times$）を主イデール$(3)_v$に当てると、各有限素点の絶対値は$p = 3$で$\\lvert 3\\rvert_3 = \\frac{1}{3}$、他のすべての素数$p \\ne 3$で$\\lvert 3\\rvert_p = 1$、実素点で$\\lvert 3\\rvert_\\infty = 3$となるから、全素点にわたる積は$3 \\cdot \\frac{1}{3} = 1$と釣り合う。

この積公式の例は正の実数である絶対値の掛け算だが、単位円周$S^1$に値をとる指標でも全素点の成分を掛け合わせる。イデール群からの連続準同型$\\chi = \\prod_v \\chi_v\\colon \\mathbb{A}_K^\\times \\to S^1$が**主イデール部分群$K^\\times$上で自明**であるとは、任意の$\\alpha \\in K^\\times$の主イデール$(\\alpha)_v$に対して無限側の値$\\chi_\\infty(\\alpha)$と全有限素点側の積$\\prod_{\\mathfrak{p}}\\chi_{\\mathfrak{p}}(\\alpha)$を掛け合わせた値が恒等的に$\\chi\\bigl((\\alpha)_v\\bigr) = 1$となることをいう。このとき商群上の連続準同型$\\mathbb{A}_K^\\times / K^\\times \\to S^1$が誘導され、主イデール上自明な$\\chi$（および対応する商群上の準同型）を**イデール類指標**（idele class character）という。

各非零素イデアル$\\mathfrak{p}$に関する$K$の完備化を$K_{\\mathfrak{p}}$、その整数環を$\\mathcal{O}_{\\mathfrak{p}}$と書くと、局所成分$\\chi_{\\mathfrak{p}}$は$K_{\\mathfrak{p}}^\\times$上の連続指標$\\chi_{\\mathfrak{p}}\\colon K_{\\mathfrak{p}}^\\times \\to S^1$である。ここで局所単元群は$\\mathcal{O}_{\\mathfrak{p}}^\\times$、一様化元$\\varpi_{\\mathfrak{p}}$は$\\mathcal{O}_{\\mathfrak{p}}$の極大イデアルを生成する元である。$K_{\\mathfrak{p}}^\\times$の各非零元$x$は$\\varpi_{\\mathfrak{p}}$の整数冪と単元の積$x = \\varpi_{\\mathfrak{p}}^m u$（$m \\in \\mathbb{Z},\\ u \\in \\mathcal{O}_{\\mathfrak{p}}^\\times$）と書けるため、$\\chi_{\\mathfrak{p}}$が未分岐（$\\mathcal{O}_{\\mathfrak{p}}^\\times$上で自明）ならば$\\chi_{\\mathfrak{p}}(x) = \\chi_{\\mathfrak{p}}(\\varpi_{\\mathfrak{p}})^m$となり、一様化元での値$\\chi_{\\mathfrak{p}}(\\varpi_{\\mathfrak{p}})$だけで決まる。分岐する素イデアルたちの冪積として$\\chi$の導手$\\mathfrak{f}_\\chi$が定まり、$\\mathfrak{p} \\nmid \\mathfrak{f}_\\chi$は$\\chi_{\\mathfrak{p}}$が未分岐であることに対応する。

たとえば全有限素点で未分岐（$\\mathfrak{f}_\\chi = \\mathcal{O}_K$）のとき$\\chi_{\\mathfrak{p}}(\\varpi_{\\mathfrak{p}}) = \\psi_{\\mathrm{H}}^*(\\mathfrak{p})$と置けば、非零元$\\alpha \\in \\mathcal{O}_K \\setminus \\{0\\}$の主イデール$(\\alpha)_v$では単項イデアルの分解$\\alpha\\mathcal{O}_K = \\prod_{\\mathfrak{p}}\\mathfrak{p}^{m_{\\mathfrak{p}}}$（$m_{\\mathfrak{p}} \\in \\mathbb{Z}_{\\ge 0}$は有限個を除き$0$、単元ではすべて$0$）と同じ指数で局所的に$\\alpha = \\varpi_{\\mathfrak{p}}^{m_{\\mathfrak{p}}} u_{\\mathfrak{p}}$（$u_{\\mathfrak{p}} \\in \\mathcal{O}_{\\mathfrak{p}}^\\times$）となるため、有限素点側の積は定義 57.1 (2)より

$$
\\begin{aligned}
\\prod_{\\mathfrak{p}}\\chi_{\\mathfrak{p}}(\\alpha)
&= \\prod_{\\mathfrak{p}}\\psi_{\\mathrm{H}}^*(\\mathfrak{p})^{m_{\\mathfrak{p}}} \\\\
&= \\psi_{\\mathrm{H}}^*(\\alpha\\mathcal{O}_K) \\\\
&= \\psi_\\infty(\\alpha)
\\end{aligned}
$$

となる。よって主イデール上で全体の積$\\chi_\\infty(\\alpha)\\prod_{\\mathfrak{p}}\\chi_{\\mathfrak{p}}(\\alpha) = 1$を保つには、無限側が有限側の積を打ち消す$\\chi_\\infty(\\alpha) = \\psi_\\infty(\\alpha)^{-1}$でなければならない。

もっとも、一般の導手$\\mathfrak{f}_\\chi$と合同条件がある場合に、分岐素点での局所成分まで含めて量指標とイデール類指標が過不足なく対応することは上の未分岐計算だけでは示せない。[\`[Rohr]\`](../references/bibliography.md#bib-rohr)では、導手$\\mathfrak{f}_{\\psi_{\\mathrm{H}}}$の原始ヘッケ量指標$\\psi_{\\mathrm{H}}^*$と導手$\\mathfrak{f}_\\chi = \\mathfrak{f}_{\\psi_{\\mathrm{H}}}$のイデール類指標$\\chi$の$1$対$1$対応が与えられている。すなわち[\`[Rohr]\`](../references/bibliography.md#bib-rohr) Lecture 2 の式 (2.14) が量指標から$\\chi$を作り、同 Proposition 2.1 (a) により未分岐な$\\mathfrak{p} \\nmid \\mathfrak{f}_\\chi$での値は$\\chi_{\\mathfrak{p}}(\\varpi_{\\mathfrak{p}}) = \\psi_{\\mathrm{H}}^*(\\mathfrak{p})$となる。

一方、分母を払って法$\\mathfrak{f}_\\chi$で$1$に合同な主元$\\alpha \\in K^\\times$に対する剰余一致条件は[\`[Rohr]\`](../references/bibliography.md#bib-rohr) Lecture 1 の式 (1.10) で$\\widetilde{\\psi}_{\\mathrm{H}}^*(\\alpha\\mathcal{O}_K) = \\chi_\\infty(\\alpha)^{-1}$と定められている。同じ Lecture 1 §2, p. 8 の式 (1.12) 直後に記されたとおり、この合同条件を満たす主元の埋め込み像は$(\\mathbb{R}^\\times)^{r_1} \\times (\\mathbb{C}^\\times)^{r_2}$で稠密である。無限成分の積$\\chi_\\infty$と定義 57.1 (1)の$\\psi_\\infty$はいずれもこの直積上の連続準同型から定まるので、そこでの一致は直積全体の一致を導く。したがって本書の定義 57.1 (2)の延長$\\widetilde{\\psi}_{\\mathrm{H}}^*(\\alpha\\mathcal{O}_K) = \\psi_\\infty(\\alpha)$とこの合同条件のもとで比べれば、$\\chi_\\infty$と$\\psi_\\infty$は$K^\\times$全体でも

$$
\\chi_\\infty(\\alpha) = \\psi_\\infty(\\alpha)^{-1} \\qquad (\\alpha \\in K^\\times)
$$

という逆符号で結ばれる<!--mn:mn-57-1-->（実素点で$\\mu_v = -t_v$、複素素点で$m_w = -k_w,\\ \\nu_w = -s_w$）。

::: margin mn-57-1 | イデール無限成分との逆符号規約 | という逆符号で結ばれる
たとえば$\\chi = \\lvert\\cdot\\rvert_{\\mathbb{A}_K}^{-i\\tau}$（$\\tau \\in \\mathbb{R}$、導手$\\mathcal{O}_K$）では、$\\varpi_{\\mathfrak{p}}$の局所絶対値が$\\mathrm{N}(\\mathfrak{p})^{-1}$ゆえ$\\chi_{\\mathfrak{p}}(\\varpi_{\\mathfrak{p}}) = \\mathrm{N}(\\mathfrak{p})^{i\\tau}$（イデアル側$\\psi_{\\mathrm{H}}^*(\\mathfrak{a}) = \\mathrm{N}(\\mathfrak{a})^{i\\tau}$）となる一方、イデール無限成分は$\\chi_\\infty(\\alpha) = \\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)\\rvert^{-i\\tau}$と指数が逆符号になります。
:::

---

<a id="sec-57-2"></a>
## §57.2 ヘッケ$L$関数のオイラー積と原始指標への還元

::: prereq
### 一致の定理とディリクレ級数の正則性 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|§{n}.4 定理 {n}.5-->[§8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
一致の定理、および絶対収束半平面におけるディリクレ級数の正則性。

### デデキントゼータ関数の絶対収束とオイラー積 | <!--ref:dedekind-hecke#thm-56-1|第{n}章 §{n}.2 定理 {n}.1-->[第56章 §56.2 定理 56.1](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-1)<!--/ref-->
$\\operatorname{Re}(s) > 1$における$\\sum a_K(n)n^{-\\sigma} \\le \\zeta(\\sigma)^m < \\infty$、絶対収束と素イデアル・オイラー積。

### ヘッケ量指標と$\\mathbb{Q}(i)$の無限位数例 | <!--ref:hecke-l-functions#def-57-1|§{n}.1 定義 {n}.1-->[§57.1 定義 57.1](#def-57-1)<!--/ref-->・<!--ref:hecke-l-functions#prop-57-1|命題 {n}.1-->[命題 57.1](#prop-57-1)<!--/ref-->
法$\\mathfrak{m}$のヘッケ量指標の乗法性・導手、および$\\mathbb{Q}(i)$上の$\\psi_{\\mathrm{H}}((\\alpha)) = (\\alpha/\\lvert\\alpha\\rvert)^4$。
:::

ヘッケ量指標$\\psi_{\\mathrm{H}}$を重みに載せてヘッケ$L$関数を定義しよう。

<a id="def-57-2"></a>
> **定義 57.2（ヘッケ$L$関数$L(s, \\psi_{\\mathrm{H}})$）**
> 法$\\mathfrak{m}$のヘッケ量指標$\\psi_{\\mathrm{H}}$に対し、少なくとも$\\operatorname{Re}(s) > 1$において
>
> $$
> L(s, \\psi_{\\mathrm{H}})
> := \\sum_{\\substack{\\mathfrak{a} \\subseteq \\mathcal{O}_K \\\\ \\mathfrak{a} \\ne (0)}} \\frac{\\psi_{\\mathrm{H}}(\\mathfrak{a})}{\\mathrm{N}(\\mathfrak{a})^s}
> = \\sum_{n=1}^\\infty \\frac{c_{\\psi_{\\mathrm{H}}}(n)}{n^s}
> $$
>
> （$c_{\\psi_{\\mathrm{H}}}(n) := \\sum_{\\mathrm{N}(\\mathfrak{a}) = n} \\psi_{\\mathrm{H}}(\\mathfrak{a})$）を$\\psi_{\\mathrm{H}}$の**ヘッケ$L$関数**（Hecke $L$-function）という。

<!--ref:hecke-l-functions#prop-57-1|命題 {n}.1-->[命題 57.1](#prop-57-1)<!--/ref-->の$\\psi_{\\mathrm{H}}((\\alpha)) = (\\alpha/\\lvert\\alpha\\rvert)^4$では、$n = 1, 2, 3, 4$で$c_{\\psi_{\\mathrm{H}}}(n) = 1, -1, 0, 1$となり、ノルム$5$では共役素イデアル対$\\mathfrak{p}_5, \\overline{\\mathfrak{p}}_5$の和として

$$
c_{\\psi_{\\mathrm{H}}}(5)
= \\frac{-7 + 24i}{25} + \\frac{-7 - 24i}{25}
= -\\frac{14}{25}
$$

が現れる。$\\zeta_{\\mathbb{Q}(i)}(s)$の係数$a_{\\mathbb{Q}(i)}(5) = 2$が$-\\frac{14}{25}$へ変わり、同じノルムでも偏角を区別している。

<a id="prop-57-2"></a>
> **命題 57.2（ヘッケ$L$関数のオイラー積と原始・誘導の有限因子差）**
> 法$\\mathfrak{m}$のヘッケ量指標$\\psi_{\\mathrm{H}}$について次が成り立つ。
>
> 1. **絶対収束とオイラー積**：$L(s, \\psi_{\\mathrm{H}})$は$\\operatorname{Re}(s) > 1$で絶対かつ広義一様収束して正則・非零であり、
>
>    $$
>    L(s, \\psi_{\\mathrm{H}})
>    = \\prod_{\\mathfrak{p}} \\left(1 - \\frac{\\psi_{\\mathrm{H}}(\\mathfrak{p})}{\\mathrm{N}(\\mathfrak{p})^s}\\right)^{-1}
>    = \\prod_{\\mathfrak{p} \\nmid \\mathfrak{m}} \\left(1 - \\frac{\\psi_{\\mathrm{H}}(\\mathfrak{p})}{\\mathrm{N}(\\mathfrak{p})^s}\\right)^{-1}
>    $$
>
>    が絶対かつ広義一様収束する。
> 2. **原始と誘導の有限因子関係**：$\\psi_{\\mathrm{H}}$の導手を$\\mathfrak{f}_{\\psi_{\\mathrm{H}}} \\mid \\mathfrak{m}$、原始量指標を$\\psi_{\\mathrm{H}}^*$とすると、$\\operatorname{Re}(s) > 1$（解析接続後の正則域全体）で
>
>    $$
>    L(s, \\psi_{\\mathrm{H}})
>    = L(s, \\psi_{\\mathrm{H}}^*) \\prod_{\\substack{\\mathfrak{p} \\mid \\mathfrak{m} \\\\ \\mathfrak{p} \\nmid \\mathfrak{f}_{\\psi_{\\mathrm{H}}}}} \\left(1 - \\frac{\\psi_{\\mathrm{H}}^*(\\mathfrak{p})}{\\mathrm{N}(\\mathfrak{p})^s}\\right)
>    $$
>
>    が成り立つ。

**証明.** **(1)** $\\sigma := \\operatorname{Re}(s) > 1$とおく。$\\lvert c_{\\psi_{\\mathrm{H}}}(n)\\rvert \\le a_K(n)$と<!--ref:dedekind-hecke#thm-56-1|第{n}章 定理 {n}.1-->[第56章 定理 56.1](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-1)<!--/ref--> (1)、<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (1)から絶対・広義一様収束と正則性が従い、$\\lvert\\psi_{\\mathrm{H}}(\\mathfrak{p})\\mathrm{N}(\\mathfrak{p})^{-s}\\rvert \\le \\mathrm{N}(\\mathfrak{p})^{-\\sigma}$から<!--ref:dedekind-hecke#thm-56-1|第{n}章 定理 {n}.1-->[第56章 定理 56.1](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-1)<!--/ref--> (2)と同様にオイラー積と無零点性を得る。

**(2)** $\\mathfrak{p} \\nmid \\mathfrak{m}$では$\\psi_{\\mathrm{H}}(\\mathfrak{p}) = \\psi_{\\mathrm{H}}^*(\\mathfrak{p})$、$\\mathfrak{p} \\mid \\mathfrak{f}_{\\psi_{\\mathrm{H}}}$（このとき$\\mathfrak{p} \\mid \\mathfrak{m}$）では$\\psi_{\\mathrm{H}}(\\mathfrak{p}) = \\psi_{\\mathrm{H}}^*(\\mathfrak{p}) = 0$と双方$0$であり、$\\mathfrak{p} \\mid \\mathfrak{m}$かつ$\\mathfrak{p} \\nmid \\mathfrak{f}_{\\psi_{\\mathrm{H}}}$では$\\psi_{\\mathrm{H}}(\\mathfrak{p}) = 0$となる。よって$\\operatorname{Re}(s) > 1$で(1)のオイラー積を$L(s, \\psi_{\\mathrm{H}}^*)$の積から分離して等式を得て、一致の定理で正則域全体へ延ばす。$\\blacksquare$

---

<a id="sec-57-3"></a>
## §57.3 完備ヘッケ$L$関数の有理型接続と関数等式

::: prereq
### $\\Gamma(s)$の無零点性と倍数公式 | <!--ref:gamma-function#thm-12-2|第{n}章 §{n}.2 定理 {n}.2-->[第12章 §12.2 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->・<!--ref:gamma-function#thm-12-3|§{n}.3 定理 {n}.3-->[§12.3 定理 12.3](./ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref-->
$1/\\Gamma(s)$の整関数性（零点は$\\mathbb{Z}_{\\le 0}$）およびルジャンドルの倍数公式。

### $\\xi(s)$とディリクレ$L$関数の関数等式・GRH | <!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->・<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 §{n}.3 定理 {n}.1-->[第49章 §49.3 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->・<!--ref:dirichlet-grh#def-50-1|第{n}章 §{n}.2 定義 {n}.1-->[第50章 §50.2 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->
$\\Gamma_{\\mathbb{R}}(s)\\zeta(s) = \\Gamma_{\\mathbb{R}}(1 - s)\\zeta(1 - s)$、原始ディリクレ$L$関数の関数等式と根数$\\varepsilon(\\chi)$、およびディリクレGRHの定式化。

### $2$次体の判別式・原始指標$\\chi_\\Delta$とゼータ分解 | <!--ref:number-fields#thm-52-1|第{n}章 §{n}.3 定理 {n}.1-->[第52章 §52.3 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->・<!--ref:dedekind-hecke#lem-56-2|第{n}章 §{n}.3 補題 {n}.2-->[第56章 §56.3 補題 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-2)<!--/ref-->・<!--ref:dedekind-hecke#thm-56-2|定理 {n}.2-->[定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref-->
$d_K = \\Delta$、$\\chi_\\Delta$の原始性と偶奇性、および$\\zeta_K(s) = \\zeta(s)L(s, \\chi_\\Delta)$。

### ヘッケ量指標のイデール対応とオイラー積 | <!--ref:hecke-l-functions#def-57-1|§{n}.1 定義 {n}.1-->[§57.1 定義 57.1](#def-57-1)<!--/ref-->・<!--ref:hecke-l-functions#def-57-2|§{n}.2 定義 {n}.2-->[§57.2 定義 57.2](#def-57-2)<!--/ref-->・<!--ref:hecke-l-functions#prop-57-2|命題 {n}.2-->[命題 57.2](#prop-57-2)<!--/ref-->
$\\chi_\\infty = \\psi_\\infty^{-1}$の対応、$L(s, \\psi_{\\mathrm{H}})$の定義、および非原始量指標の有限因子関係。
:::

非原始指標に掛かる追加因子$1 - \\psi_{\\mathrm{H}}^*(\\mathfrak{p})\\mathrm{N}(\\mathfrak{p})^{-s}$（$\\mathfrak{p} \\mid \\mathfrak{m},\\ \\mathfrak{p} \\nmid \\mathfrak{f}_{\\psi_{\\mathrm{H}}}$）の零点では、$\\psi_{\\mathrm{H}}^*(\\mathfrak{p}) = e^{i\\theta_{\\mathfrak{p}}}$（$\\theta_{\\mathfrak{p}} \\in \\mathbb{R}$）とおくと$e^{s\\log\\mathrm{N}(\\mathfrak{p})} = e^{i\\theta_{\\mathfrak{p}}}$の両辺の絶対値$\\mathrm{N}(\\mathfrak{p})^{\\operatorname{Re}(s)} = 1$（$\\mathrm{N}(\\mathfrak{p}) \\ge 2$）から実部$\\operatorname{Re}(s) = 0$が従い、偏角の比較から**虚軸**上の点列$s = \\frac{i(\\theta_{\\mathfrak{p}} + 2\\pi k)}{\\log\\mathrm{N}(\\mathfrak{p})}$（$k \\in \\mathbb{Z}$）を得る。よって$\\operatorname{Re}(s) > 0$内の零点は変わらないが、追加因子のみに注目すると、$s$側が$\\operatorname{Re}(s) = 0$上に無数の零点列を持つのに対し、対応する$1 - s$側の追加因子$1 - \\psi_{\\mathrm{H}}^*(\\mathfrak{p})^{-1}\\mathrm{N}(\\mathfrak{p})^{-(1 - s)}$は実部$\\operatorname{Re}(1 - s) = 1$上で$\\lvert\\psi_{\\mathrm{H}}^*(\\mathfrak{p})^{-1}\\mathrm{N}(\\mathfrak{p})^{-(1 - s)}\\rvert = \\mathrm{N}(\\mathfrak{p})^{-1} \\le \\frac{1}{2} < 1$となって零にならないため、原始指標の関数等式をそのまま余分な有限因子付きの$L(s, \\psi_{\\mathrm{H}})$に使うことはできない。したがって関数等式は**原始量指標**に対して定める。

<a id="thm-57-1"></a>
> **定理 57.1（完備ヘッケ$L$関数の解析接続と関数等式）**
> 代数体$K$（体判別式$d_K$、実埋め込み$r_1$個、代表複素埋め込み$r_2$個）上のユニタリなイデール類指標$\\chi = \\prod_v \\chi_v$（導手$\\mathfrak{f}_\\chi$の原始量指標$\\psi_{\\mathrm{H}}^*$に対応）をとる。実・複素ガンマ因子$\\Gamma_{\\mathbb{R}}(s) := \\pi^{-s/2}\\Gamma\\bigl(\\frac{s}{2}\\bigr),\\ \\Gamma_{\\mathbb{C}}(s) := 2(2\\pi)^{-s}\\Gamma(s)$と無限成分（実素点で$\\chi_v(x) = \\operatorname{sgn}(x)^{\\varepsilon_v}\\lvert x\\rvert^{i\\mu_v}$、複素素点で$\\chi_w(z) = (z/\\lvert z\\rvert)^{m_w}\\lvert z\\rvert^{2i\\nu_w}$；$\\varepsilon_v \\in \\{0, 1\\},\\ m_w \\in \\mathbb{Z},\\ \\mu_v = -t_v,\\ m_w = -k_w,\\ \\nu_w = -s_w$）を用いて
>
> $$
> L_\\infty(s, \\chi)
> := \\prod_{v\\text{ 実}} \\Gamma_{\\mathbb{R}}(s + i\\mu_v + \\varepsilon_v)
> \\prod_{w\\text{ 複素}} \\Gamma_{\\mathbb{C}}\\!\\left(s + i\\nu_w + \\frac{\\lvert m_w\\rvert}{2}\\right)
> $$
>
> と定め、判別式・導手の冪を含めない完備$L$関数を$\\widehat{L}(s, \\chi) := L_\\infty(s, \\chi)\\,L(s, \\chi)$（$\\operatorname{Re}(s) > 1$、$L(s, \\chi) = L(s, \\psi_{\\mathrm{H}}^*)$）とおく。このとき次が成り立つ。
>
> 1. **有理型解析接続と極の位置**
>    $\\widehat{L}(s, \\chi)$は$\\mathbb{C}$上の有理型関数へ接続される。ある$\\tau \\in \\mathbb{R}$で$\\chi = \\lvert\\cdot\\rvert_{\\mathbb{A}_K}^{-i\\tau}$（すなわち$\\psi_{\\mathrm{H}}^*(\\mathfrak{a}) = \\mathrm{N}(\\mathfrak{a})^{i\\tau},\\ \\mathfrak{f}_\\chi = \\mathcal{O}_K,\\ L(s, \\chi) = \\zeta_K(s - i\\tau)$）となるときに限り、$\\widehat{L}(s, \\chi)$は**$s = i\\tau$と$s = 1 + i\\tau$に単純極**を持ち$\\mathbb{C} \\setminus \\{i\\tau, 1 + i\\tau\\}$で正則であり、すべての$\\tau \\in \\mathbb{R}$で$\\chi \\ne \\lvert\\cdot\\rvert_{\\mathbb{A}_K}^{-i\\tau}$なら$\\widehat{L}(s, \\chi)$は**$\\mathbb{C}$上の整関数**である。
> 2. **関数等式**
>    $\\lvert W(\\chi)\\rvert = 1$なる定数$W(\\chi) \\in \\mathbb{C}$が存在し、$\\mathbb{C}$上有理型関数として
>
>    $$
>    \\widehat{L}(s, \\chi)
>    = W(\\chi)\\,\\bigl(\\lvert d_K\\rvert\\,\\mathrm{N}(\\mathfrak{f}_\\chi)\\bigr)^{1/2 - s}\\,\\widehat{L}(1 - s, \\chi^{-1})
>    $$
>
>    が成り立つ。

定理 57.1 の一般の場合は**アレクサンダー・ポーリン**（Alexander Paulin）の講義録[\`[Paulin]\`](../references/bibliography.md#bib-paulin) §10.7, Definition 10.7.1, Theorem 10.7.2, p. 95 による。判別式と導手の冪を外に出す<!--mn:mn-57-2-->この規約では、同書の$\\Lambda(\\chi, s)$が本書の$\\widehat{L}(s, \\chi)$に当たる。証明は**ディナカル・ラマクリシュナン**（Dinakar Ramakrishnan）と**ロバート・J・ヴァレンザ**（Robert J. Valenza）の[\`[RV99]\`](../references/bibliography.md#bib-rv99) §7.4, Theorem 7-19 を参照されたい。また後の第XV部の<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->で鎖のグラム行列式比に部分ヘッケ$L$値の比を組み込む際には、特定の有限素点を除いた部分オイラー積の正規化や絶対収束域の境界$s = 1$への右極限・正値性が必要になり、それは本章の一般定理だけでは済まないため同章で改めて検証する。

::: margin mn-57-2 | 完備化の規約と参考文献の向き | 判別式と導手の冪を外に出す
[\`[RV99]\`](../references/bibliography.md#bib-rv99) §7.4 Theorem 7-19 では$1 - s$側を左辺に、$s$側と$\\varepsilon$因子を右辺に置くので、因子をそのまま本書の右辺へ写せません。なお本書の式で$A = \\lvert d_K\\rvert\\mathrm{N}(\\mathfrak{f}_\\chi)$とし$\\Lambda(s, \\chi) = A^{s/2}\\widehat{L}(s, \\chi)$と置くなら$\\Lambda(s, \\chi) = W(\\chi)\\Lambda(1 - s, \\chi^{-1})$となります（<!--ch:twisted-theta-functional-eq-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->の$\\xi(s, \\chi)$はパリティ$\\varepsilon_1 \\in \\{0, 1\\}$を含む$q^{(s + \\varepsilon_1)/2}$を用いています）。
:::

なお定理 57.1 の無限素点成分と$\\Gamma$因子$L_\\infty(s, \\chi)$は[\`[Rohr]\`](../references/bibliography.md#bib-rohr) Lecture 2 の式 (2.24)–(2.26) に一致している。以下ではこの定理 57.1 と本書の既習事項から、有限部分$L(s, \\chi)$の極・零点位数と虚$2$次体の関数等式を手計算で導く。

<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (2)より$1/L_\\infty(s, \\chi)$は整関数である。よってすべての$\\tau \\in \\mathbb{R}$で$\\chi \\ne \\lvert\\cdot\\rvert_{\\mathbb{A}_K}^{-i\\tau}$ならば有限部分$L(s, \\chi) = \\widehat{L}(s, \\chi)/L_\\infty(s, \\chi)$も整関数である。

一方、ある$\\tau \\in \\mathbb{R}$で$\\chi = \\lvert\\cdot\\rvert_{\\mathbb{A}_K}^{-i\\tau}$のときは、逆符号規約より$\\mu_v = \\nu_w = -\\tau$（$\\varepsilon_v = m_w = 0$）ゆえ$L_\\infty(s, \\chi) = \\Gamma_{\\mathbb{R}}(s - i\\tau)^{r_1}\\Gamma_{\\mathbb{C}}(s - i\\tau)^{r_2} = L_\\infty(s - i\\tau, \\mathbf{1})$、すなわち$\\widehat{L}(s, \\chi) = \\widehat{L}(s - i\\tau, \\mathbf{1})$とシフトで表される。

ここで自明指標$\\mathbf{1}$の関数等式において$s$を$s - i\\tau$に置き換えると、$\\widehat{L}(1 - (s - i\\tau), \\mathbf{1}) = \\widehat{L}(1 - s, \\chi^{-1})$かつ$\\lvert d_K\\rvert^{1/2 - (s - i\\tau)} = \\lvert d_K\\rvert^{i\\tau}\\lvert d_K\\rvert^{1/2 - s}$となるため、絶対値$1$の位相因子$\\lvert d_K\\rvert^{i\\tau}$が定数に入り

$$
W\\bigl(\\lvert\\cdot\\rvert_{\\mathbb{A}_K}^{-i\\tau}\\bigr) = \\lvert d_K\\rvert^{i\\tau} W(\\mathbf{1})
$$

を満たす。

$2$つの極のうち$s = 1 + i\\tau$では、$L_\\infty(1 + i\\tau, \\chi) = \\Gamma_{\\mathbb{R}}(1)^{r_1}\\Gamma_{\\mathbb{C}}(1)^{r_2} = \\pi^{-r_2} \\ne 0$（正則非零）ゆえ、割り算$\\zeta_K(s - i\\tau) = \\widehat{L}(s, \\chi)/L_\\infty(s, \\chi)$により有限部分$\\zeta_K(s - i\\tau)$も$s = 1 + i\\tau$に単純極を持つ。

もう一つの$s = i\\tau$では、分子$\\widehat{L}(s, \\chi)$が$1$位の極を持つのに対し、分母$L_\\infty(s, \\chi)$は$\\Gamma_{\\mathbb{R}}(s - i\\tau),\\ \\Gamma_{\\mathbb{C}}(s - i\\tau)$が各々$1$位の極を持つため$r_1 + r_2$位の極を持つ。よって割り算$\\widehat{L}(s, \\chi)/L_\\infty(s, \\chi)$における極の位数の差から、有限部分$\\zeta_K(s - i\\tau)$は$s = i\\tau$で正則かつ零点位数$r_1 + r_2 - 1$（$r_1 + r_2 = 1$なら有限非零、実$2$次体は<!--ex:hecke-l-functions#exr-57-2|問題 {n}.2-->[問題 57.2](../exercises/ex57.md#exr-57-2)<!--/ex-->）となり、完備化すると極の振る舞いが変わる<!--mn:mn-57-3-->。

::: margin mn-57-3 | 完備$L$関数と有限$L$関数の極の差 | 完備化すると極の振る舞いが変わる
$K = \\mathbb{Q},\\ \\tau = 0$のとき$\\widehat{L}(s, \\mathbf{1}) = \\pi^{-s/2}\\Gamma(s/2)\\zeta(s)$は$s = 0, 1$に単純極を持ちますが、有限部分$\\zeta(s)$は$s = 1$のみに極を持ち$\\zeta(0) = -\\frac{1}{2} \\ne 0$（$r_1 + r_2 - 1 = 0$）です。$s = i\\tau$の極は完備化のみに現れます。
:::

次に虚$2$次体$K = \\mathbb{Q}(\\sqrt{D})$（$D < 0,\\ d_K = \\Delta < 0,\\ r_1 = 0,\\ r_2 = 1$）の**自明指標$\\chi = \\mathbf{1}$（$\\tau = 0$）**を検算する。$L(s, \\mathbf{1}) = \\zeta(s)L(s, \\chi_\\Delta)$（<!--ref:dedekind-hecke#thm-56-2|第{n}章 定理 {n}.2-->[第56章 定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref--> (1)）かつ$L_\\infty(s, \\mathbf{1}) = \\Gamma_{\\mathbb{C}}(s)$であり、<!--ref:gamma-function#thm-12-3|第{n}章 定理 {n}.3-->[第12章 定理 12.3](./ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref--> (3)（倍数公式）を$\\frac{s}{2}$に適用すると

$$
\\Gamma_{\\mathbb{R}}(s)\\Gamma_{\\mathbb{R}}(s + 1)
= \\pi^{-s - 1/2}\\cdot 2^{1 - s}\\sqrt{\\pi}\\,\\Gamma(s)
= \\Gamma_{\\mathbb{C}}(s)
$$

を得る。<!--ref:dedekind-hecke#lem-56-2|第{n}章 補題 {n}.2-->[第56章 補題 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-2)<!--/ref-->より$\\chi_\\Delta$は法$q := \\lvert\\Delta\\rvert = \\lvert d_K\\rvert$の原始奇実指標（$\\chi_\\Delta(-1) = -1$）ゆえ、<!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref--> (1)と<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref--> (1)（$\\xi(s, \\chi_\\Delta) = q^{(s + 1)/2}\\Gamma_{\\mathbb{R}}(s + 1)L(s, \\chi_\\Delta)$）を掛けて

$$
\\begin{aligned}
q^{(s + 1)/2}\\widehat{L}(s, \\mathbf{1})
&= \\bigl(\\Gamma_{\\mathbb{R}}(s)\\zeta(s)\\bigr)\\bigl(q^{(s + 1)/2}\\Gamma_{\\mathbb{R}}(s + 1)L(s, \\chi_\\Delta)\\bigr) \\\\
&= \\varepsilon(\\chi_\\Delta)\\,q^{(2 - s)/2}\\widehat{L}(1 - s, \\mathbf{1})
\\end{aligned}
$$

を得る。$q^{(s + 1)/2}$で割れば指数差が$\\frac{1}{2} - s$となり、$\\widehat{L}(s, \\mathbf{1}) = \\varepsilon(\\chi_\\Delta)\\,\\lvert d_K\\rvert^{1/2 - s}\\,\\widehat{L}(1 - s, \\mathbf{1})$が導かれ、定理 57.1 (2)との一致から$W(\\mathbf{1}) = \\varepsilon(\\chi_\\Delta)$と読める。とくに$K = \\mathbb{Q}(i)$（$q = 4$）では$G(\\chi_{-4}) = e(1/4) - e(3/4) = 2i$より$\\tau = 0$で$\\varepsilon(\\chi_{-4}) = i^{-1}\\frac{2i}{2} = 1$すなわち$W(\\mathbf{1}) = 1$である（$\\tau \\ne 0$では$W(\\lvert\\cdot\\rvert_{\\mathbb{A}_{\\mathbb{Q}(i)}}^{-i\\tau}) = 4^{i\\tau}$）。

なお本書が<!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->で定式化し<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で主要な定理を用いて導くのは$\\zeta(s)$のリーマン予想とディリクレ$L$関数のGRHであり、$2$次体・アーベル拡大のゼータへの帰結は<!--ch:unconditional-consequences..abelian-dedekind-short-intervals-->[第87章](./ch87-consequences-for-primes.md)〜[第88章](./ch88-abelian-fields-and-short-interval-primes.md)<!--/ch-->で、本書と別に公表された一般の数体の結果は<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->で扱う。

ここで第X部（<!--ch:number-fields..hecke-l-functions-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->）全体を振り返り、なぜ次の第XI部から**格子とテータ級数のフーリエ係数**へ舞台を乗り換えるのかを確認しよう。整数$n \\ge 1$に対し、<!--ch:dedekind-hecke-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->の$a_{\\mathbb{Q}(i)}(n) = \\frac{1}{4}\\#\\{(x, y) \\in \\mathbb{Z}^2 : x^2 + y^2 = n\\}$と、<!--ref:hecke-l-functions#sec-57-1|§{n}.1-->[§57.1](#sec-57-1)<!--/ref-->〜<!--ref:hecke-l-functions#sec-57-2|§{n}.2-->[§57.2](#sec-57-2)<!--/ref-->の$\\psi_{\\mathrm{H}}((\\alpha)) = (\\alpha/\\lvert\\alpha\\rvert)^4$に対する係数$c_{\\psi_{\\mathrm{H}}}(n)$を見直すと、ノルム$n$の各単項イデアルには単元倍$u \\in \\{\\pm 1, \\pm i\\}$による$4$個ずつの生成元$x + iy$（$x^2 + y^2 = n$）があり、そのすべてで$4$乗の値$\\bigl(\\frac{x + iy}{\\sqrt{n}}\\bigr)^4$が等しいため、生成元で数えた和を$4$で割ると$c_{\\psi_{\\mathrm{H}}}(n) = \\frac{1}{4}\\sum_{x^2 + y^2 = n}\\bigl(\\frac{x + iy}{\\sqrt{n}}\\bigr)^4$（$n \\ge 1$）と書ける。いずれも$2$次元**格子**$\\mathbb{Z}^2 \\cong \\mathbb{Z}[i]$上の同じ長さの円周に乗る格子点を重み付きで数えた係数になっている。

第X部によって、<!--ch:prime-splitting-quadratic-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)<!--/ch-->の設定のもとで<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の残差$R_{q_0}(x)$に$\\lambda(p^k) = 2\\log p$として生き残るのが合同条件$p^k \\equiv 1 \\pmod{q_0}$も満たす虚$2$次体$\\mathbb{Q}(\\sqrt{-d})$の不活性素数の奇数冪に限られること、CM体の相対不活性素イデアル上で複素共役が$\\mathrm{N}\\mathfrak{p}$乗になること（<!--ch:cm-fields-inert-primes-->[第55章](./ch55-cm-fields-and-inert-primes.md)<!--/ch-->）、そしてヘッケ$L$関数の仕組み（本章）がすべて揃った。しかし、<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->で見た通りオイラー積と関数等式$s \\leftrightarrow 1 - s$を眺めているだけでは片側上界$R_{q_0}(x) \\le x^{\\beta - 1}$は出てこない。有限体のステパノフ法に代わり、「高い可除性をもつ補助対象から独立な組を選び、送った先で体積を測って、どの測り方にも通用する上界と分母を払うための費用を合わせた量を上下から挟む」ための舞台を整数上に築くには、格子の点数を**テータ級数のフーリエ係数**として読み込み、変換則と**内積**を使って必要な係数を取り出す道具が要る。これが次章<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->（第XI部）から格子と保型形式へ乗り換える理由である。

::: tip ここを覚えておこう（後の章への伏線）：虚2次体からCM体へ、そしてヘッケ$L$値の比へ
本章のヘッケ$L$関数が出番を持つのは、送った像で測る体積の共通上界と分母を払う費用を合わせた量に算術的な下界を与える第XV部です。<!--ch:doubling-rallis-->[第76章](./ch76-doubling-method-and-rallis-formula.md)<!--/ch-->で像の内積を積分で表したあと、<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->でひねりのない側と指標でひねった側を比べる比の因子として、有限個の素点を除いた**部分ヘッケ$L$値の比**を取り出します。<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->では、この部分ヘッケ$L$値の評価をひねりの前後を比べる比の高さ（大きさと分母の規模）を抑えるのに使い、積公式と合わせて、どの測り方にも通用する体積の上界に像の分母を払う費用を加えた量への算術的な下界（[\`[Ser26]\`](../references/bibliography.md#bib-ser26) 定理C）を導きます。

そこへ至る舞台を整えるため、次章<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->からは格子の点数と内積（<!--ch:lattice-poisson-theta..lattice-theta-poincare-->[第58章](./ch58-lattice-poisson-and-theta-series.md)〜[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->）、CM体上の格子（<!--ch:hermitian-lattices..mass-inner-product-theta-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）へ進み、不活性素数からの割り切れ方を使って同じ独立な像の体積の上界を作ります（<!--ch:cm-theta-behrend..gram-upper-bound-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->）。この上界と上の下界を<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->の主要不等式で突き合わせ、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の片側上界へ結びます。
:::

---

<a id="sec-57-4"></a>
## §57.4 演習問題

---

<a id="col-57-01"></a>
::: info 章末余白コラム：エーリッヒ・ヘッケ——1917年のデデキントゼータ関数から量指標へ
1870年代にデデキントはイデアル論を築き（[\`[IdealHist]\`](../references/bibliography.md#bib-idealhist)）、素イデアルのノルムに基づくゼータ関数$\\zeta_K(s)$を導入した（[\`[Cart93]\`](../references/bibliography.md#bib-cart93)）。本編<!--ref:dedekind-hecke#sec-56-3|第{n}章 §{n}.3-->[第56章 §56.3](./ch56-dedekind-zeta-and-hecke-l-functions.md#sec-56-3)<!--/ref-->で扱った$2$次体では、$\\zeta(s)L(s, \\chi_\\Delta)$という因数分解が関数等式への近道だった。では、この近道に頼らず、どんな数体にも通用する証明を与えられるだろうか。

伝記資料[\`[HeckeHist]\`](../references/bibliography.md#bib-heckehist)および**ピエール・カルティエ**（Pierre Cartier）のゼータ関数史論考[\`[Cart93]\`](../references/bibliography.md#bib-cart93)（同論考の文献表で \`[H1917]\`・\`[H1918-1920]\` と記される）が区別する通り、**エーリッヒ・ヘッケ**（Erich Hecke）はこれを$2$段階で解決した。まず**1917年**の論文では$K$の実・複素埋め込み空間上の多変数テータ関数とポアソン和公式により、一般の代数体$K$の$\\zeta_K(s)$の解析接続と関数等式を確立した。

続いて**1918年と1920年の2論文**でヘッケは、生成元の無限埋め込みにおける偏角・大きさの連続因子（本編<!--ref:hecke-l-functions#def-57-1|§{n}.1 定義 {n}.1-->[§57.1 定義 57.1](#def-57-1)<!--/ref-->の無限型）を取り込んだ**量指標**（Größencharaktere）とその$L$関数を導入し、関数等式を証明した。本編で見た$\\mathbb{Z}[i]$の$p = 5$の例では、$\\zeta_{\\mathbb{Q}(i)}(s)$が素イデアル$(2 + i)\\mathbb{Z}[i]$と$(2 - i)\\mathbb{Z}[i]$に同じ値$1$を与えて$1 + 1 = 2$と合算し区別できなかったのに対し、量指標は$2$つの寄与に異なる値$\\frac{-7 + 24i}{25}$と$\\frac{-7 - 24i}{25}$をつけ（その結果ノルム$5$の係数は和$-\\frac{14}{25}$となる）、角度方向の素イデアル分布まで解析可能にしたのである。

この枠組みは**1950年**のテイトの博士論文（[\`[Tat1950]\`](../references/bibliography.md#bib-tat1950)）でアデール・イデール上の調和解析へ統合され、定理 57.1 の現代的定式化へ受け継がれている。
:::
`,t=`# 第<!--chnum:hecke-l-functions-->57<!--/chnum-->章 演習問題

<a id="exr-57-1"></a>
### 問題 57.1（計算・証明｜★★★）
ガウス数体$K = \\mathbb{Q}(i)$（$\\mathcal{O}_K = \\mathbb{Z}[i]$）における、分岐イデアルを法とする無限位数のヘッケ量指標を次の手順で構成・解析せよ。

1. 法イデアルを$\\mathfrak{m} := (1 + i)^3 \\subset \\mathbb{Z}[i]$（$\\mathrm{N}(\\mathfrak{m}) = 8$）と定める。単元群$\\mathbb{Z}[i]^\\times = \\{1, -1, i, -i\\}$の$4$元は法$\\mathfrak{m}$で互いに異なる剰余類に属することを示し、さらに$\\alpha \\notin (1 + i)$なる任意の$\\alpha \\in \\mathbb{Z}[i]$に対して$\\alpha_0 \\equiv 1 \\pmod{\\mathfrak{m}}$を満たす同伴元$\\alpha_0 = u\\alpha$（$u \\in \\mathbb{Z}[i]^\\times$）が**ただ$1$つ**存在することを証明せよ。これを用いて$\\psi_{\\mathrm{H}, 1}(\\alpha_0\\mathbb{Z}[i]) := \\frac{\\alpha_0}{\\lvert\\alpha_0\\rvert}$（$\\alpha_0 \\equiv 1 \\pmod{\\mathfrak{m}}$）が法$\\mathfrak{m}$・無限型$\\psi_\\infty(\\alpha) = \\frac{\\alpha}{\\lvert\\alpha\\rvert}$（$k_1 = 1,\\ s_1 = 0$）のヘッケ量指標となり、その導手が$\\mathfrak{f}_{\\psi_{\\mathrm{H}, 1}} = \\mathfrak{m} = (1 + i)^3$（原始的）であることを示せ。
2. $\\psi_{\\mathrm{H}, 1}((3))$、$\\psi_{\\mathrm{H}, 1}((2 + i))$、$\\psi_{\\mathrm{H}, 1}((2 - i))$の値をそれぞれ求め、$\\psi_{\\mathrm{H}, 1}$が無限位数であることおよび$L(s, \\psi_{\\mathrm{H}, 1}) = \\sum_{n=1}^\\infty c_{\\psi_{\\mathrm{H}, 1}}(n)n^{-s}$における$n = 3, 5, 9$の係数$c_{\\psi_{\\mathrm{H}, 1}}(n)$を計算せよ。さらに$\\psi_{\\mathrm{H}, 1}^4(\\mathfrak{a}) := \\bigl(\\psi_{\\mathrm{H}, 1}(\\mathfrak{a})\\bigr)^4$は<!--ref:hecke-l-functions#prop-57-1|第{n}章 §{n}.1 命題 {n}.1-->[第57章 §57.1 命題 57.1](../chapters/ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->の指標$\\psi_{\\mathrm{H}}$から誘導された法$(1 + i)^3$（導手$\\mathbb{Z}[i]$）の非原始量指標であって、全平面で

   $$
   L(s, \\psi_{\\mathrm{H}, 1}^4) = (1 + 2^{-s})L(s, \\psi_{\\mathrm{H}})
   $$

   を満たし、余分な因子$(1 + 2^{-s})$が虚軸$\\operatorname{Re}(s) = 0$上に零点列$s = \\frac{i\\pi(2k + 1)}{\\log 2}$（$k \\in \\mathbb{Z}$）を生むことを確かめよ。

::: details ヒント
1. $\\mathrm{N}(\\mathfrak{m}) = 8$より単元の差のノルムが$2, 4 < 8$であることから単射性を示し、剰余環の要素数$8$から$(1 + i)$の倍数を除いて$(\\mathbb{Z}[i]/\\mathfrak{m})^\\times$の位数$4$と比べます。
2. $\\mathfrak{m} = (-2 + 2i)$ゆえ$-3 - 1 = -4 \\in \\mathfrak{m}$、$(-1 + 2i) - 1 = -2 + 2i \\in \\mathfrak{m}$、$(-1 - 2i) - 1 = i(-2 + 2i) \\in \\mathfrak{m}$で代表元を選び、$4$乗して<!--ref:hecke-l-functions#prop-57-1|命題 {n}.1-->[命題 57.1](../chapters/ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->と比較します。
:::

::: details 解答
1. **$\\mathbb{Z}[i]^\\times \\to (\\mathbb{Z}[i]/\\mathfrak{m})^\\times$の全単射性と一意代表元**：$\\mathrm{N}(\\mathfrak{m}) = \\mathrm{N}((1 + i))^3 = 8$であるから、$\\mathfrak{m} \\setminus \\{0\\}$のすべての元は絶対ノルムが$8$の倍数（$\\ge 8$）となる。一方、単元群$\\mathbb{Z}[i]^\\times = \\{1, -1, i, -i\\}$の相異なる$2$元の差は$\\pm 2, \\pm 2i$（ノルム$4$）または$\\pm 1 \\pm i$（ノルム$2$）であり、いずれもノルムが$2, 4 < 8$ゆえ$\\mathfrak{m}$に属さない。したがって$4$個の単元は法$\\mathfrak{m}$で互いに異なる剰余類に入る。

   さらに$\\#(\\mathbb{Z}[i]/\\mathfrak{m}) = 8$であり、素イデアル$\\mathfrak{p}_2 := (1 + i)$は$\\mathrm{N}(\\mathfrak{p}_2) = 2$かつ$\\mathfrak{m} \\subset \\mathfrak{p}_2$ゆえ、$\\mathbb{Z}[i]/\\mathfrak{m}$には$\\mathfrak{p}_2/\\mathfrak{m}$の元が$8/2 = 4$個含まれる。$\\mathfrak{m}$と互いに素な剰余類は$\\mathfrak{p}_2$に含まれない元全体と一致するため、$\\#(\\mathbb{Z}[i]/\\mathfrak{m})^\\times = 8 - 4 = 4$となる。よって自然な群準同型$\\mathbb{Z}[i]^\\times \\to (\\mathbb{Z}[i]/\\mathfrak{m})^\\times$は同位数の有限集合間の単射ゆえ全単射である。したがって任意の$\\alpha \\notin (1 + i)$（すなわち$\\alpha + \\mathfrak{m} \\in (\\mathbb{Z}[i]/\\mathfrak{m})^\\times$）に対して、$\\alpha_0 = u\\alpha \\equiv 1 \\pmod{\\mathfrak{m}}$を満たす単元$u \\in \\mathbb{Z}[i]^\\times$がただ$1$つ存在する。

   **良定義性・量指標性・原始性**：<!--ref:dedekind-hecke#lem-56-1|第{n}章 補題 {n}.1-->[第56章 補題 56.1](../chapters/ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-1)<!--/ref--> (1)より$\\mathfrak{a} \\in \\mathcal{I}_{\\mathbb{Q}(i)}(\\mathfrak{m})$は単項イデアル$\\alpha\\mathbb{Z}[i]$（$\\alpha \\notin (1 + i)$）であり、$\\alpha_0 \\equiv 1 \\pmod{\\mathfrak{m}}$なる生成元$\\alpha_0$が一意に定まるから$\\psi_{\\mathrm{H}, 1}(\\mathfrak{a}) := \\alpha_0/\\lvert\\alpha_0\\rvert \\in S^1$は良定義である。乗法性は$\\alpha_0, \\beta_0 \\equiv 1 \\pmod{\\mathfrak{m}} \\implies \\alpha_0\\beta_0 \\equiv 1 \\pmod{\\mathfrak{m}}$から従い、剰余一致条件も定義から成り立つ。

   最後に$\\mathfrak{m} = (1 + i)^3$の真の約数イデアルは$(1 + i)^j$（$0 \\le j \\le 2$）である。$-1$はどの真の約数イデアルを法としても$1$に合同である。実際、$-1 - 1 = -2 \\in (2) = (1 + i)^2 \\subseteq (1 + i)^j$（$0 \\le j \\le 2$）が成り立つ。よってもし$\\psi_{\\mathrm{H}, 1}$がそのいずれかの法$(1 + i)^j$（$0 \\le j \\le 2$）の量指標$\\psi'$から誘導されれば、剰余一致条件より$\\psi'((-1)\\mathbb{Z}[i]) = \\psi_\\infty(-1) = -1$となり$\\psi'(\\mathbb{Z}[i]) = 1$に矛盾する。したがって導手は$\\mathfrak{f}_{\\psi_{\\mathrm{H}, 1}} = (1 + i)^3$であり原始的である。

2. **代表元・具体値と無限位数**：$(1 + i)^3 = -2 + 2i$は$\\mathfrak{m}$の生成元であるから、$-3 - 1 = -4 = (-2 + 2i)(1 + i) \\in \\mathfrak{m}$、$(-1 + 2i) - 1 = -2 + 2i \\in \\mathfrak{m}$、$(-1 - 2i) - 1 = -2 - 2i = i(-2 + 2i) \\in \\mathfrak{m}$より、$(3),\\ (2 + i),\\ (2 - i)$の$1 \\pmod{\\mathfrak{m}}$代表元はそれぞれ$-3,\\ i(2 + i) = -1 + 2i,\\ -i(2 - i) = -1 - 2i$である。よって

   $$
   \\psi_{\\mathrm{H}, 1}((3)) = -1, \\quad
   \\psi_{\\mathrm{H}, 1}((2 + i)) = \\frac{-1 + 2i}{\\sqrt{5}}, \\quad
   \\psi_{\\mathrm{H}, 1}((2 - i)) = \\frac{-1 - 2i}{\\sqrt{5}}
   $$

   となる。ここで素数$3$は$\\chi_{-4}(3) = -1$より不活性（$a_{\\mathbb{Q}(i)}(3) = 0,\\ a_{\\mathbb{Q}(i)}(9) = 1$）であり、ノルム$3$のイデアルはなく素イデアル$(3)$がノルム$9$の唯一のイデアルであるから、$c_{\\psi_{\\mathrm{H}, 1}}(3) = 0$、$c_{\\psi_{\\mathrm{H}, 1}}(5) = \\frac{-1 + 2i}{\\sqrt{5}} + \\frac{-1 - 2i}{\\sqrt{5}} = -\\frac{2}{\\sqrt{5}}$、$c_{\\psi_{\\mathrm{H}, 1}}(9) = \\psi_{\\mathrm{H}, 1}((3)) = -1$である。

   また$\\bigl(\\psi_{\\mathrm{H}, 1}((2 + i))\\bigr)^4 = \\psi_{\\mathrm{H}}((2 + i)) = \\frac{-7 + 24i}{25}$が<!--ref:hecke-l-functions#prop-57-1|命題 {n}.1-->[命題 57.1](../chapters/ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref--> (2)より無限位数（全$m \\in \\mathbb{N}$で$\\bigl(\\psi_{\\mathrm{H}, 1}((2 + i))\\bigr)^{4m} \\ne 1$、とくに$m$乗も$1$にならない）であるため、$\\psi_{\\mathrm{H}, 1}$自身も無限位数である。

   **$\\psi_{\\mathrm{H}, 1}^4$と零点列**：$\\mathfrak{a} \\in \\mathcal{I}_{\\mathbb{Q}(i)}(\\mathfrak{m})$（代表$\\alpha_0 \\equiv 1 \\pmod{\\mathfrak{m}}$）に対し$\\psi_{\\mathrm{H}, 1}^4(\\mathfrak{a}) = (\\alpha_0/\\lvert\\alpha_0\\rvert)^4 = \\psi_{\\mathrm{H}}(\\mathfrak{a})$であり、$\\mathfrak{p}_2 = (1 + i) \\mid \\mathfrak{a}$では$0$となるから、$\\psi_{\\mathrm{H}, 1}^4$は法$\\mathbb{Z}[i]$の原始量指標$\\psi_{\\mathrm{H}}$から法$(1 + i)^3$へ誘導された非原始量指標である。$\\mathfrak{p} \\mid \\mathfrak{m}$かつ$\\mathfrak{p} \\nmid \\mathbb{Z}[i]$なる素イデアルは$\\mathfrak{p}_2$（$\\mathrm{N}(\\mathfrak{p}_2) = 2$）のみで$\\psi_{\\mathrm{H}}(\\mathfrak{p}_2) = -1$ゆえ、<!--ref:hecke-l-functions#prop-57-2|命題 {n}.2-->[命題 57.2](../chapters/ch57-hecke-characters-and-l-functions.md#prop-57-2)<!--/ref--> (2)より

   $$
   L(s, \\psi_{\\mathrm{H}, 1}^4)
   = L(s, \\psi_{\\mathrm{H}})\\left(1 - \\frac{\\psi_{\\mathrm{H}}(\\mathfrak{p}_2)}{\\mathrm{N}(\\mathfrak{p}_2)^s}\\right)
   = (1 + 2^{-s})L(s, \\psi_{\\mathrm{H}})
   $$

   を得る。ここで$\\psi_{\\mathrm{H}}(\\mathfrak{p}_5) = \\frac{-7 + 24i}{25} \\ne \\frac{-7 - 24i}{25} = \\psi_{\\mathrm{H}}(\\overline{\\mathfrak{p}}_5)$であるのに対し、どの$\\tau \\in \\mathbb{R}$でも$\\mathrm{N}(\\mathfrak{p}_5)^{i\\tau} = 5^{i\\tau} = \\mathrm{N}(\\overline{\\mathfrak{p}}_5)^{i\\tau}$は両者で等しいため、$\\psi_{\\mathrm{H}}$はどの$\\tau \\in \\mathbb{R}$に対しても$\\mathrm{N}^{i\\tau}$ではない。よって<!--ref:hecke-l-functions#thm-57-1|定理 {n}.1-->[定理 57.1](../chapters/ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref--> (1)と$1/L_\\infty$の整関数性より$L(s, \\psi_{\\mathrm{H}})$は$\\mathbb{C}$上の整関数となり、上の等式は全平面で成り立つ。

   最後に$1 + 2^{-s} = 0 \\iff e^{-s\\log 2} = -1$を解くと$-s\\log 2 = i\\pi(2m + 1)$（$m \\in \\mathbb{Z}$）、すなわち$s = -\\frac{i\\pi(2m + 1)}{\\log 2}$となり、整数$k := -m - 1 \\in \\mathbb{Z}$（$-(2m + 1) = 2k + 1$）とおけば虚軸$\\operatorname{Re}(s) = 0$上の零点列$s = \\frac{i\\pi(2k + 1)}{\\log 2}$（$k \\in \\mathbb{Z}$）を得る。$\\blacksquare$
:::

---

<a id="exr-57-2"></a>
### 問題 57.2（証明｜★★★）
無平方整数$D > 1$に対する実$2$次体$K = \\mathbb{Q}(\\sqrt{D})$（$r_1 = 2,\\ r_2 = 0,\\ d_K = \\Delta > 0$）と自明イデール類指標$\\chi = \\mathbf{1}$（$\\mathfrak{f}_{\\mathbf{1}} = \\mathcal{O}_K$）について、次の各問に答えよ。

1. <!--ref:dedekind-hecke#thm-56-2|第{n}章 §{n}.3 定理 {n}.2-->[第56章 §56.3 定理 56.2](../chapters/ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref-->の分解$\\zeta_K(s) = \\zeta(s)L(s, \\chi_\\Delta)$に、<!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](../chapters/ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->の関数等式および<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 §{n}.3 定理 {n}.1-->[第49章 §49.3 定理 49.1](../chapters/ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->による原始偶ディリクレ指標$\\chi_\\Delta \\bmod \\Delta$の関数等式を結合して、完備$L$関数$\\widehat{L}(s, \\mathbf{1}) := \\Gamma_{\\mathbb{R}}(s)^2 \\zeta_K(s)$に対する関数等式

   $$
   \\widehat{L}(s, \\mathbf{1}) = \\varepsilon(\\chi_\\Delta)\\,\\lvert d_K\\rvert^{1/2 - s}\\,\\widehat{L}(1 - s, \\mathbf{1})
   $$

   を導出せよ。さらに$D = 2$（$\\Delta = 8$）の場合にガウス和$G(\\chi_8)$を直接計算して$\\varepsilon(\\chi_8) = 1$を確かめよ。
2. 実$2$次体$K = \\mathbb{Q}(\\sqrt{D})$（$D > 1$）では無限素点因子$L_\\infty(s, \\mathbf{1}) = \\Gamma_{\\mathbb{R}}(s)^2$が$s = 0$に$2$位の極を持つにもかかわらず、完備関数$\\widehat{L}(s, \\mathbf{1})$の$s = 0$における極が$1$位にとどまることを<!--ref:hecke-l-functions#thm-57-1|定理 {n}.1-->[定理 57.1](../chapters/ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref-->および(1)の関数等式から説明し、さらに$L(s, \\chi_\\Delta)$が$s = 0$に**$1$位の零点**（したがって$\\zeta_K(0) = 0$）を持つことを<!--ref:l1-nonvanishing#prop-46-1|第{n}章 §{n}.3 命題 {n}.1-->[第46章 §46.3 命題 46.1](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->（$L(1, \\chi_\\Delta) > 0$）を用いて証明せよ。

::: details ヒント
1. <!--ref:dedekind-hecke#lem-56-2|第{n}章 補題 {n}.2-->[第56章 補題 56.2](../chapters/ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-2)<!--/ref-->より実$2$次体では$\\chi_\\Delta(-1) = +1$（偶指標）となるため、$\\xi(s, \\chi_\\Delta) = \\Delta^{s/2}\\Gamma_{\\mathbb{R}}(s)L(s, \\chi_\\Delta)$を$\\Gamma_{\\mathbb{R}}(s)\\zeta(s)$と掛け合わせて整理します。
2. $s = 1$における$\\widehat{L}(s, \\mathbf{1})$の単純極の留数$L(1, \\chi_\\Delta) > 0$を、変数変換$t = 1 - s$（$s = -(t - 1)$）による負号に注意して$s = 0$へ移し、$\\lim_{s \\to 0} s\\Gamma_{\\mathbb{R}}(s) = 2$および$\\zeta(0) = -\\frac{1}{2}$と比べます。
:::

::: details 解答
1. **実$2$次体の関数等式**：$D > 1$は無平方ゆえ$d_K = \\Delta > 0$かつ$r_1 = 2,\\ r_2 = 0$である。<!--ref:dedekind-hecke#lem-56-2|第{n}章 補題 {n}.2-->[第56章 補題 56.2](../chapters/ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-2)<!--/ref-->より$\\chi_\\Delta$は法$q := \\Delta = \\lvert d_K\\rvert$の原始実偶指標（$\\chi_\\Delta(-1) = +1$、パリティ$0$、$\\overline{\\chi_\\Delta} = \\chi_\\Delta$）である。

   <!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](../chapters/ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref--> (1)より$\\Gamma_{\\mathbb{R}}(s)\\zeta(s) = \\Gamma_{\\mathbb{R}}(1 - s)\\zeta(1 - s)$、また<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](../chapters/ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref--> (1)より$\\xi(s, \\chi_\\Delta) := q^{s/2}\\Gamma_{\\mathbb{R}}(s)L(s, \\chi_\\Delta)$に対して$\\xi(s, \\chi_\\Delta) = \\varepsilon(\\chi_\\Delta)\\xi(1 - s, \\chi_\\Delta)$が成り立つ。<!--ref:dedekind-hecke#thm-56-2|第{n}章 定理 {n}.2-->[第56章 定理 56.2](../chapters/ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref--> (1)の$\\zeta_K(s) = \\zeta(s)L(s, \\chi_\\Delta)$を掛けて

   $$
   \\begin{aligned}
   q^{s/2}\\widehat{L}(s, \\mathbf{1})
   &= \\bigl(\\Gamma_{\\mathbb{R}}(s)\\zeta(s)\\bigr)\\bigl(q^{s/2}\\Gamma_{\\mathbb{R}}(s)L(s, \\chi_\\Delta)\\bigr) \\\\
   &= \\varepsilon(\\chi_\\Delta)\\bigl(\\Gamma_{\\mathbb{R}}(1 - s)\\zeta(1 - s)\\bigr)\\bigl(q^{(1 - s)/2}\\Gamma_{\\mathbb{R}}(1 - s)L(1 - s, \\chi_\\Delta)\\bigr) \\\\
   &= \\varepsilon(\\chi_\\Delta)\\,q^{(1 - s)/2}\\widehat{L}(1 - s, \\mathbf{1})
   \\end{aligned}
   $$

   を得る。両辺を$q^{s/2} = \\lvert d_K\\rvert^{s/2}$で割れば、指数$\\frac{1 - s}{2} - \\frac{s}{2} = \\frac{1}{2} - s$より

   $$
   \\widehat{L}(s, \\mathbf{1})
   = \\varepsilon(\\chi_\\Delta)\\,\\lvert d_K\\rvert^{1/2 - s}\\,\\widehat{L}(1 - s, \\mathbf{1})
   $$

   が導かれる。

   **$D = 2$（$\\Delta = 8$）のガウス和検算**：$\\chi_8(1) = \\chi_8(7) = 1,\\ \\chi_8(3) = \\chi_8(5) = -1$（偶数で$0$）と<!--ref:gauss-sums-functional-eq#def-48-1|第{n}章 定義 {n}.1-->[第48章 定義 48.1](../chapters/ch48-gauss-sums-and-functional-equation.md#def-48-1)<!--/ref-->より、

   $$
   \\begin{aligned}
   G(\\chi_8)
   &= e\\!\\left(\\frac{1}{8}\\right) - e\\!\\left(\\frac{3}{8}\\right) - e\\!\\left(\\frac{5}{8}\\right) + e\\!\\left(\\frac{7}{8}\\right) \\\\
   &= 2\\cos\\!\\left(\\frac{\\pi}{4}\\right) - 2\\cos\\!\\left(\\frac{3\\pi}{4}\\right) \\\\
   &= \\sqrt{2} - (-\\sqrt{2}) = 2\\sqrt{2}
   \\end{aligned}
   $$

   となる。偶指標かつ$q = 8$ゆえ根数は$\\varepsilon(\\chi_8) = i^0 \\frac{G(\\chi_8)}{\\sqrt{8}} = \\frac{2\\sqrt{2}}{2\\sqrt{2}} = 1$である。

2. **$s = 0$での極の相殺と$L(s, \\chi_\\Delta)$の単純零点**：まず$s = 1$において$\\Gamma_{\\mathbb{R}}(1) = \\pi^{-1/2}\\Gamma(1/2) = 1$、$\\zeta(s)$は留数$1$の単純極（<!--ref:continuation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->）、そして<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref--> (1)より$L(1, \\chi_\\Delta) > 0$（正則非零）であるから、

   $$
   \\lim_{s \\to 1}(s - 1)\\widehat{L}(s, \\mathbf{1})
   = 1^2 \\cdot 1 \\cdot L(1, \\chi_\\Delta) = L(1, \\chi_\\Delta) > 0
   $$

   となり、$\\widehat{L}(s, \\mathbf{1})$は$s = 1$に単純極を持つ。これを(1)の関数等式に代入し、$t := 1 - s$とおくと**$s = -(t - 1)$**（$s \\to 0$で$t \\to 1$）となるから、負号に注意して

   $$
   \\begin{aligned}
   \\lim_{s \\to 0} s\\widehat{L}(s, \\mathbf{1})
   &= \\lim_{t \\to 1}\\bigl(-(t - 1)\\bigr)\\varepsilon(\\chi_\\Delta)\\,\\lvert d_K\\rvert^{t - 1/2}\\,\\widehat{L}(t, \\mathbf{1}) \\\\
   &= -\\varepsilon(\\chi_\\Delta)\\sqrt{\\lvert d_K\\rvert}\\,L(1, \\chi_\\Delta) \\ne 0
   \\end{aligned}
   $$

   を得る（$\\varepsilon(\\chi_\\Delta) \\ne 0,\\ \\sqrt{\\lvert d_K\\rvert} > 0$）。したがって$\\widehat{L}(s, \\mathbf{1})$の$s = 0$における極は$1$位にとどまり、<!--ref:hecke-l-functions#thm-57-1|定理 {n}.1-->[定理 57.1](../chapters/ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref--> (1)の$\\tau = 0$と一致する。

   一方で、<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](../chapters/ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref--> (2)より$\\Gamma\\bigl(\\frac{s}{2}\\bigr) = \\frac{2}{s}\\Gamma\\bigl(\\frac{s}{2} + 1\\bigr)$（$\\Gamma(1) = 1$）ゆえ、$\\Gamma_{\\mathbb{R}}(s) = \\pi^{-s/2}\\Gamma\\bigl(\\frac{s}{2}\\bigr)$の$s = 0$における留数は$\\lim_{s \\to 0} s\\Gamma_{\\mathbb{R}}(s) = 2$であり、$L_\\infty(s, \\mathbf{1}) = \\Gamma_{\\mathbb{R}}(s)^2$は$s = 0$に**$2$位の極**を持つ。

   また<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref--> (2)より$\\zeta(0) = -\\frac{1}{2}$であるから、$\\lim_{s \\to 0} s\\Gamma_{\\mathbb{R}}(s)\\zeta(s) = 2 \\cdot \\bigl(-\\frac{1}{2}\\bigr) = -1$となる。そこで$\\widehat{L}(s, \\mathbf{1}) = \\bigl(\\Gamma_{\\mathbb{R}}(s)\\zeta(s)\\bigr)\\bigl(\\Gamma_{\\mathbb{R}}(s)L(s, \\chi_\\Delta)\\bigr)$を書き直すと、

   $$
   \\lim_{s \\to 0} \\Gamma_{\\mathbb{R}}(s)L(s, \\chi_\\Delta)
   = \\frac{\\lim_{s \\to 0} s\\widehat{L}(s, \\mathbf{1})}{\\lim_{s \\to 0} s\\Gamma_{\\mathbb{R}}(s)\\zeta(s)}
   = \\varepsilon(\\chi_\\Delta)\\lvert d_K\\rvert^{1/2} L(1, \\chi_\\Delta) \\ne 0
   $$

   を得る。これを$s\\Gamma_{\\mathbb{R}}(s) \\to 2$で割れば

   $$
   \\lim_{s \\to 0}\\frac{L(s, \\chi_\\Delta)}{s}
   = \\frac{1}{2}\\varepsilon(\\chi_\\Delta)\\lvert d_K\\rvert^{1/2} L(1, \\chi_\\Delta) \\ne 0
   $$

   となる。$L(s, \\chi_\\Delta)$は$s = 0$で正則ゆえ、$L(0, \\chi_\\Delta) = 0$かつ$L'(0, \\chi_\\Delta) \\ne 0$、すなわち$L(s, \\chi_\\Delta)$は$s = 0$に**$1$位の零点**を持つ。この$1$位の零点が$\\Gamma_{\\mathbb{R}}(s)$の一方を相殺するため$\\widehat{L}(s, \\mathbf{1})$の極が$1$位に抑えられ、同時に$\\zeta_K(0) = \\zeta(0)L(0, \\chi_\\Delta) = 0$が成り立つ。$\\blacksquare$
:::
`,$={};export{$ as figures,t as rawExerciseMarkdown,a as rawMarkdown};
