import{C as e}from"./PrimeEstimateFigures-OsbY54zr.js";import"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";import"./PartThreePlot-DpGwYOsV.js";const $=`# 第<!--chnum:pnt-->30<!--/chnum-->章 直線$\\operatorname{Re}(s)=1$の無零点領域と誤差項付き素数定理の証明

<!--ch:perron-distributions..riemann-prime-formula-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)〜[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->で私たちは、素数の階段を非自明零点の和で表す明示公式を確立した。しかし同時に、非自明零点の位置について$0 \\le \\beta \\le 1$しか分からないままでは、右端の境界$\\beta = 1$上の零点が$\\psi(x)$では主項$x$と、また前章<!--ch:riemann-prime-formula-->[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->の末尾で確かめた$\\Pi_0(x)$（ひいては$\\pi(x)$）では主項$\\operatorname{li}(x)$と同じ桁の大きさで振動しかねず、<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->以来の目標である$\\psi(x) \\sim x$や$\\pi(x) \\sim \\operatorname{li}(x)$という**素数定理**すらまだ証明できていない。

ここで各$t \\in \\mathbb{R} \\setminus \\{0\\}$に対する非消滅$\\zeta(1 + it) \\ne 0$自体は漸近式としての素数定理を導くのに足りるが、本章のように高さ$T = T(x) \\to \\infty$を動かす打ち切り明示公式（<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (1)）で零点和$\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^\\rho}{\\rho}$を評価し、誤差の具体的な減衰率まで出すにはそれだけでは済まない。零点の実部$\\beta$が$\\lvert t\\rvert \\to \\infty$とともに$1$へ近づき過ぎないよう、境界から左へ高さ一様の定量的な幅を切り出す必要がある。

本章では**ジャック・アダマール**（Jacques Hadamard）と**シャルル＝ジャン・ド・ラ・ヴァレ・プーサン**（Charles-Jean de la Vallée Poussin）が1896年にそれぞれ到達した直線$\\operatorname{Re}(s) = 1$上の非消滅と素数定理（[\`[Had1896]\`](../references/bibliography.md#bib-had1896), [\`[dlVP1896]\`](../references/bibliography.md#bib-dlvp1896)）を、非消滅の段階では**フランツ・メルテンス**（Franz Mertens）による1898年の非負三角多項式（[\`[Mer1898]\`](../references/bibliography.md#bib-mer1898)）に沿って自分でも証明し、さらに定量的な**古典的無零点領域**（classical zero-free region）

$$
\\operatorname{Re}(s) \\ge 1 - \\frac{c_0}{\\log(\\lvert t\\rvert + 2)}
$$

を確立する。わずか3つの角度の釣り合い$3 + 4\\cos\\theta + \\cos 2\\theta = 2(1 + \\cos\\theta)^2 \\ge 0$という三角関数の恒等式を打ち切り明示公式と結合することで、誤差評価付きの**素数定理**が一切の未証明仮定なし、すなわち無条件の定理として本章で完結する（リーマン予想など条件付きのべき乗誤差との同値性、およびこの古典的手法がなぜ固定幅$\\operatorname{Re}(s) = 1 - \\varepsilon_0$へ届かないかという構造解析は、第V部の締めくくりとなる次章<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->で扱う）。

---

<a id="sec-30-1"></a>
## §30.1 $3$・$4$・$1$の三角多項式の非負性とゼータ積の下界

::: prereq
### $\\zeta(s)$と$\\zeta'/\\zeta$のオイラー積・級数表示と実数$s > 1$の対数級数 | <!--ref:zeta-wall#thm-5-1|第{n}章 §{n}.1 定理 {n}.1-->[第5章 §5.1 定理 5.1](./ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|§{n}.4 定理 {n}.5-->[§8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
実数$s > 1$での対数級数$\\log\\zeta(s) = \\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{\\log n}n^{-s}$（<!--ref:zeta-wall#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](./ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref--> (3)）、$\\operatorname{Re}(s) > 1$上での絶対収束表示$-\\frac{\\zeta'(s)}{\\zeta(s)} = \\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^s}$（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)）、および$\\operatorname{Re}(s) > 1$上の正則関数に対する一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）。
:::

なぜ$t \\ne 0$のとき$\\zeta(1 + it)$はゼロにならないのだろうか。直観的な手がかりとして、$\\sigma > 1$における標準枝の実部$\\log\\lvert\\zeta(\\sigma + it)\\rvert = \\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^\\sigma\\log n}\\cos(t\\log n)$を眺めてみよう。もしある$t \\ne 0$で$\\zeta(1 + it) = 0$が起きたなら、$\\sigma \\to 1+$で$\\log\\lvert\\zeta(\\sigma + it)\\rvert \\to -\\infty$とならねばならず、重み付き和の中で$\\cos(t\\log n)$が負（とくに$-1$付近）に強く偏る寄与が支配的になるはずである。ところが、角度$\\theta = t\\log n$が$\\pi$付近にあり$\\cos\\theta \\approx -1$となるとき、その倍角$2\\theta = 2t\\log n$は$2\\pi$付近に回り込み、$\\cos(2\\theta) \\approx +1$となって**正の向きに跳ね返ってしまう**！ この「倍角の位相を打ち消せない」という幾何学的制約を厳密な数式に落とし込んだのが、メルテンスが活用した次の**$3$・$4$・$1$の三角多項式の非負性**である<!--mn:mn-30-1-->。

::: margin mn-30-1 | 1と倍角の自動的釣り合い | 倍角の位相を打ち消せない
$\\theta = t\\log n$が$\\pi$（$\\bmod\\, 2\\pi$）に一致すると$\\cos\\theta = -1$で$4\\cos\\theta = -4$と最も強く足を引っ張りますが、同時に$2\\theta \\equiv 0 \\pmod{2\\pi}$で$\\cos 2\\theta = +1$となるため、$3 + 4(-1) + 1 = 0$となって負には落ち込みません。$\\theta$が$\\pi$に近いだけの場合も$\\cos\\theta \\approx -1$かつ$\\cos 2\\theta \\approx +1$であり、$3 + 4\\cos\\theta + \\cos 2\\theta = 2(1 + \\cos\\theta)^2 > 0$と厳密に正に留まります。この非負性こそが、$s = 1 + it$（$t \\ne 0$）に零点を作ろうとすると$s = 1$の極と$s = 1 + 2it$の正則性との間で矛盾を引き起こす仕掛けです。
:::

<a id="lem-30-1"></a>
> **補題 30.1（$3 + 4\\cos\\theta + \\cos 2\\theta \\ge 0$と$\\operatorname{Re}(s) > 1$の対数微分不等式）**
> 1. **非負三角多項式**
>    すべての実数$\\theta \\in \\mathbb{R}$に対して
>
>    $$
>    3 + 4\\cos\\theta + \\cos 2\\theta = 2(1 + \\cos\\theta)^2 \\ge 0.
>    $$
>
> 2. **対数微分および絶対値積の不等式**
>    任意の$\\sigma > 1$と$t \\in \\mathbb{R}$に対して次の2つの不等式が成り立つ：
>
>    $$
>    \\begin{aligned}
>    -3\\frac{\\zeta'(\\sigma)}{\\zeta(\\sigma)}
>    &- 4\\operatorname{Re}\\frac{\\zeta'(\\sigma + it)}{\\zeta(\\sigma + it)} \\\\
>    &- \\operatorname{Re}\\frac{\\zeta'(\\sigma + 2it)}{\\zeta(\\sigma + 2it)} \\ge 0,
>    \\end{aligned}
>    $$
>
>    $$
>    \\bigl\\lvert \\zeta(\\sigma)\\bigr\\rvert^3\\,\\bigl\\lvert \\zeta(\\sigma + it)\\bigr\\rvert^4\\,\\bigl\\lvert \\zeta(\\sigma + 2it)\\bigr\\rvert \\ge 1.
>    $$

**証明.** **(1)** 倍角公式$\\cos 2\\theta = 2\\cos^2\\theta - 1$を代入すると、

$$
\\begin{aligned}
3 + 4\\cos\\theta + \\cos 2\\theta
&= 3 + 4\\cos\\theta + (2\\cos^2\\theta - 1) \\\\
&= 2 + 4\\cos\\theta + 2\\cos^2\\theta \\\\
&= 2(1 + \\cos\\theta)^2 \\ge 0.
\\end{aligned}
$$

**(2)** $\\sigma > 1$において<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)より$-\\frac{\\zeta'(\\sigma + i\\tau)}{\\zeta(\\sigma + i\\tau)} = \\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^\\sigma}e^{-i\\tau\\log n}$が絶対収束するため、実部をとると$\\operatorname{Re}\\bigl(-\\frac{\\zeta'(\\sigma + i\\tau)}{\\zeta(\\sigma + i\\tau)}\\bigr) = \\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^\\sigma}\\cos(\\tau\\log n)$となる。係数$3, 4, 1$を掛けて$\\tau = 0, t, 2t$で足し合わせると、$\\Lambda(n) \\ge 0$と(1)（$\\theta = t\\log n$）より

$$
\\begin{aligned}
&-3\\frac{\\zeta'(\\sigma)}{\\zeta(\\sigma)}
- 4\\operatorname{Re}\\frac{\\zeta'(\\sigma + it)}{\\zeta(\\sigma + it)} \\\\
&\\quad - \\operatorname{Re}\\frac{\\zeta'(\\sigma + 2it)}{\\zeta(\\sigma + 2it)} \\\\
&\\quad = \\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{n^\\sigma}
\\Bigl(3 + 4\\cos(t\\log n) + \\cos(2t\\log n)\\Bigr) \\\\
&\\quad \\ge 0
\\end{aligned}
$$

が得られる。まったく同様に、$\\operatorname{Re}(s) > 1$上でディリクレ級数$L_1(s) := \\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{\\log n}n^{-s}$を定義する。すべての$n \\ge 2$で$0 \\le \\frac{\\Lambda(n)}{\\log n} \\le 1$であるから、この級数は任意の$\\sigma_1 > 1$で絶対収束し、<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (1)より$\\operatorname{Re}(s) > 1$上で広義一様絶対収束して正則関数を定める。さらに<!--ref:zeta-wall#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](./ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref--> (3)より実軸$s > 1$上で$L_1(s) = \\log\\zeta(s)$すなわち$\\exp(L_1(s)) = \\zeta(s)$が成り立つため、$\\operatorname{Re}(s) > 1$上の正則関数$\\exp(L_1(s))$と$\\zeta(s)$に一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）を適用すれば、$\\operatorname{Re}(s) > 1$全域で$\\exp(L_1(s)) = \\zeta(s)$、したがって$\\operatorname{Re}L_1(s) = \\log\\lvert\\zeta(s)\\rvert$が成り立つ（<!--ex:riemann-1859#exr-28-2|第{n}章 問題 {n}.2-->[第28章 問題 28.2](../exercises/ex28.md#exr-28-2)<!--/ex--> (1)も参照）。同じ重み$3, 4, 1$で$\\tau = 0, t, 2t$の実部を足し合わせると、

$$
\\begin{aligned}
&\\log\\Bigl(\\bigl\\lvert\\zeta(\\sigma)\\bigr\\rvert^3\\,\\bigl\\lvert\\zeta(\\sigma + it)\\bigr\\rvert^4\\,\\bigl\\lvert\\zeta(\\sigma + 2it)\\bigr\\rvert\\Bigr) \\\\
&\\quad = 3\\operatorname{Re}L_1(\\sigma) + 4\\operatorname{Re}L_1(\\sigma + it) \\\\
&\\qquad + \\operatorname{Re}L_1(\\sigma + 2it) \\\\
&\\quad = \\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{n^\\sigma\\log n}
\\Bigl(3 + 4\\cos(t\\log n) + \\cos(2t\\log n)\\Bigr) \\\\
&\\quad \\ge 0
\\end{aligned}
$$

となるため、指数をとって第2式を得る。$\\blacksquare$

---

<a id="sec-30-2"></a>
## §30.2 直線$\\operatorname{Re}(s)=1$上の非零性と古典的無零点領域

::: prereq
### $\\zeta(s)$の$s = 1$の単純極と零点の孤立性 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|§{n}.4 定理 {n}.5-->[§8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上の正則延長と$s = 1$の単純極、および有界閉領域内の零点の有限性。
### 複素スターリング評価・$\\xi$の零点対称性・$\\zeta'/\\zeta$の部分分数展開 | <!--ref:stirling-jensen#thm-15-1|第{n}章 §{n}.2 定理 {n}.1-->[第15章 §15.2 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->・<!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#thm-17-2|§{n}.2 定理 {n}.2-->[§17.2 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->
$\\Gamma'(s)/\\Gamma(s)$の対数漸近、$0 \\le \\beta \\le 1$および$\\rho \\mapsto 1 - \\rho$の対称性、$\\zeta'(s)/\\zeta(s)$の部分分数表示。
### $3$・$4$・$1$の三角多項式の非負性とゼータ積の下界 | <!--ref:pnt#lem-30-1|§{n}.1 補題 {n}.1-->[§30.1 補題 30.1](#lem-30-1)<!--/ref-->
$\\operatorname{Re}(s) > 1$上の対数微分不等式と$\\lvert\\zeta(\\sigma)\\rvert^3\\lvert\\zeta(\\sigma + it)\\rvert^4\\lvert\\zeta(\\sigma + 2it)\\rvert \\ge 1$。
:::

いま得た2つの不等式は、2段階に分かれて力を発揮する。まず第1段では、第2式$\\lvert\\zeta(\\sigma)\\rvert^3\\lvert\\zeta(\\sigma + it)\\rvert^4\\lvert\\zeta(\\sigma + 2it)\\rvert \\ge 1$を$\\sigma \\to 1+$へ近づけるだけで境界線上の零点を1個ずつ排除でき、すべての非自明零点が厳密に$0 < \\beta' < 1$を満たすことが確定する。続く第2段では$\\sigma > 1$上で第1式と<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3)の部分分数展開を組み合わせる。<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->の$0 \\le \\beta' \\le 1$（$\\gamma' \\ne 0$）だけでも$\\sigma > 1$では$\\operatorname{Re}\\frac{1}{s - \\rho'} > 0$かつ$\\operatorname{Re}\\frac{1}{\\rho'} \\ge 0$が従うため、$-\\operatorname{Re}\\frac{\\zeta'(s)}{\\zeta(s)}$に現れる零点和$-\\sum_{\\rho'}\\operatorname{Re}\\bigl(\\frac{1}{s - \\rho'} + \\frac{1}{\\rho'}\\bigr)$の各項はすべて負になる。したがって負の項を捨てれば上界は大きくなる向きに働き、調べたい零点$\\rho = \\beta + i\\gamma$から生じる負の寄与$-\\frac{1}{\\sigma - \\beta}$だけを残して他の未知の零点項をすべて捨てた上界を第1式の左辺（$\\ge 0$）へ入れられる。これに低高さの有限個の零点に対する第1段の$\\beta' < 1$を合わせることで、高さ$\\lvert\\gamma\\rvert$に応じた定量幅$\\frac{c_0}{\\log(\\lvert\\gamma\\rvert + 2)}$を持つ**古典的無零点領域**が確立される。

<a id="thm-30-1"></a>
> **定理 30.1（無条件：$t \\ne 0$での$\\zeta(1 + it) \\ne 0$と古典的無零点領域）**
> 1. **直線$\\operatorname{Re}(s) = 1$上の無零点性**
>    すべての実数$t \\in \\mathbb{R} \\setminus \\{0\\}$に対して$\\zeta(1 + it) \\ne 0$が成り立つ（既知の$s = 1$の単純極および$\\operatorname{Re}(s) > 1$の無零点性と合わせて、$\\zeta(s)$は閉半平面$\\{\\operatorname{Re}(s) \\ge 1\\} \\setminus \\{1\\}$上で零点を持たない）。さらに<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->の対称性$\\rho \\mapsto 1 - \\rho$と合わせて、すべての非自明零点$\\rho = \\beta + i\\gamma$は開臨界帯$0 < \\beta < 1$に属する。
> 2. **ド・ラ・ヴァレ・プーサンの古典的無零点領域**
>    絶対定数$c_0 > 0$が存在し、$\\zeta(s)$のすべての非自明零点$\\rho = \\beta + i\\gamma$に対して厳密な不等式
>
>    $$
>    \\beta < 1 - \\frac{c_0}{\\log(\\lvert\\gamma\\rvert + 2)}
>    $$
>
>    が成り立つ（しかも$c_0$は$1 - \\frac{c_0}{\\log(\\lvert t\\rvert + 2)} > 0$を満たすようにとれる）。したがって領域
>
>    $$
>    \\left\\{\\sigma + it \\in \\mathbb{C} : \\sigma \\ge 1 - \\frac{c_0}{\\log(\\lvert t\\rvert + 2)}\\right\\} \\setminus \\{1\\}
>    $$
>
>    上（境界を含む）には、自明零点$s = -2k$（$k \\in \\mathbb{N}$）を含め$\\zeta(s)$の零点は1つも存在しない。

**証明.** **(1)** もしある$t_0 \\in \\mathbb{R} \\setminus \\{0\\}$で$\\zeta(1 + it_0) = 0$であったと仮定する。<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)より$\\zeta(s)$は$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上で正則であり、$s = 1$に単純極（$\\lim_{s \\to 1}(s - 1)\\zeta(s) = 1$）を持つ。したがって$1 + it_0$の近傍での正則性と仮定$\\zeta(1 + it_0) = 0$より$\\sigma \\to 1+$のとき$\\zeta(\\sigma + it_0) = O_{t_0}(\\sigma - 1)$、また$1 + 2it_0 \\in \\Omega_+$での正則性より$\\zeta(\\sigma + 2it_0) = O_{t_0}(1)$、さらに$s = 1$の単純極より$\\zeta(\\sigma) = O((\\sigma - 1)^{-1})$が成り立つ。よって<!--ref:pnt#lem-30-1|補題 {n}.1-->[補題 30.1](#lem-30-1)<!--/ref--> (2)の第2式を適用すると、$\\sigma \\to 1+$で

$$
\\begin{aligned}
1
&\\le \\bigl\\lvert\\zeta(\\sigma)\\bigr\\rvert^3\\,\\bigl\\lvert\\zeta(\\sigma + it_0)\\bigr\\rvert^4\\,\\bigl\\lvert\\zeta(\\sigma + 2it_0)\\bigr\\rvert \\\\
&= O_{t_0}\\!\\left((\\sigma - 1)^{-3}(\\sigma - 1)^4 \\cdot 1\\right) \\\\
&= O_{t_0}(\\sigma - 1) \\\\
&\\xrightarrow{\\sigma \\to 1+} 0
\\end{aligned}
$$

となり矛盾が生じる！ よってすべての$t \\in \\mathbb{R} \\setminus \\{0\\}$で$\\zeta(1 + it) \\ne 0$である。

さらに<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)より、すべての非自明零点$\\rho = \\beta + i\\gamma$は$0 \\le \\beta \\le 1$かつ$\\gamma \\ne 0$を満たす。いま示した結果から$\\beta = 1$は排除され、また同定理(3)の対称性$\\rho \\mapsto 1 - \\rho$によって$\\beta = 0$なら$1 - \\rho = 1 - i\\gamma$が$\\beta = 1$の非自明零点となって矛盾するため$\\beta = 0$も排除される。こうして(1)と<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->によって初めて、すべての非自明零点が$0 < \\beta < 1$を満たすことが確定する。

**(2)** 共役対称性（<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)）より$\\gamma > 0$の非自明零点$\\rho = \\beta + i\\gamma$について示せば十分である。<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3)の第1式から符号を反転して実部をとると、$\\sigma \\in (1, 2]$かつ$\\tau \\in \\mathbb{R}$に対して

$$
\\begin{aligned}
-\\operatorname{Re}\\frac{\\zeta'(\\sigma + i\\tau)}{\\zeta(\\sigma + i\\tau)}
&= \\operatorname{Re}\\frac{1}{\\sigma - 1 + i\\tau} \\\\
&\\quad + \\frac{1}{2}\\operatorname{Re}\\frac{\\Gamma'\\!\\left(\\frac{\\sigma + i\\tau}{2} + 1\\right)}{\\Gamma\\!\\left(\\frac{\\sigma + i\\tau}{2} + 1\\right)} \\\\
&\\quad - \\sum_{\\rho'} \\operatorname{Re}\\left(\\frac{1}{\\sigma + i\\tau - \\rho'} + \\frac{1}{\\rho'}\\right)
+ O(1)
\\end{aligned}
$$

が成り立つ（定数$-B - \\frac{1}{2}\\log\\pi$を$O(1)$に含めた）。ここで右辺のガンマ項は$\\operatorname{Re}(\\frac{\\sigma + i\\tau}{2} + 1) > \\frac{3}{2}$ゆえ<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3)より$O(\\log(\\lvert\\tau\\rvert + 2))$で抑えられる。

そして決定的なのが零点和の各項の**符号**である！ (1)で確定した通り、すべての非自明零点$\\rho' = \\beta' + i\\gamma'$は$0 < \\beta' < 1 < \\sigma$を満たすため、

$$
\\begin{aligned}
\\operatorname{Re}\\frac{1}{\\rho'} &= \\frac{\\beta'}{\\lvert\\rho'\\rvert^2} > 0, \\\\
\\operatorname{Re}\\frac{1}{\\sigma + i\\tau - \\rho'} &= \\frac{\\sigma - \\beta'}{(\\sigma - \\beta')^2 + (\\tau - \\gamma')^2} > 0
\\end{aligned}
$$

が**すべての$\\rho'$で厳密に正**になる<!--mn:mn-30-2-->。よって和の前のマイナス符号を考慮すれば、和からどんな非自明零点を残して残りをすべて捨てても上界が大きくなる一方である！

::: margin mn-30-2 | すべての項の符号が同じになる奇跡 | すべての$\\rho'$で厳密に正
部分分数展開の中で$-\\operatorname{Re}\\bigl(\\frac{1}{s - \\rho'} + \\frac{1}{\\rho'}\\bigr) < 0$がすべての零点$\\rho'$について負であるため、評価したい対象の零点$\\rho$1個だけを取り出して、残り無数の未知の零点$\\rho' \\ne \\rho$をすべて丸ごと捨て去ることができます。これが局所的な比較を可能にする核心です。
:::

いま与えられた非自明零点$\\rho = \\beta + i\\gamma$のうち、まず$\\gamma \\ge 2$の場合を考えよう（$0 < \\lvert\\gamma\\rvert < 2$の零点は有界閉集合$[0, 1] \\times [-2, 2]$内の整関数$\\xi$の零点ゆえ有限個であり、空の場合もある。いずれにせよ(1)からすべて$\\beta' < 1$ゆえ最後にまとめて$c_0$を調整する）。$\\sigma \\in (1, 2]$として3点$\\tau = 0, \\gamma, 2\\gamma$を評価しよう（$\\gamma \\ge 2$で$\\operatorname{Re}\\frac{1}{\\sigma - 1 + i\\gamma} = \\frac{\\sigma - 1}{(\\sigma - 1)^2 + \\gamma^2} \\le \\frac{1}{4}$であり、$\\tau = 2\\gamma$も同様に$O(1)$）：

1. $\\tau = 0$のとき：極項は$\\frac{1}{\\sigma - 1}$であり、零点項をすべて捨てて$-\\frac{\\zeta'(\\sigma)}{\\zeta(\\sigma)} \\le \\frac{1}{\\sigma - 1} + A\\log(\\gamma + 2)$。
2. $\\tau = \\gamma$のとき：極項は$O(1)$、零点項では$\\rho' = \\rho$だけを残し（他の$\\rho'$は正実部ゆえすべて捨てる）、$-\\operatorname{Re}\\frac{\\zeta'(\\sigma + i\\gamma)}{\\zeta(\\sigma + i\\gamma)} \\le -\\frac{1}{\\sigma - \\beta} + A\\log(\\gamma + 2)$。
3. $\\tau = 2\\gamma$のとき：極項は$O(1)$、零点項はすべて捨てて$-\\operatorname{Re}\\frac{\\zeta'(\\sigma + 2i\\gamma)}{\\zeta(\\sigma + 2i\\gamma)} \\le A\\log(\\gamma + 2)$。

ここで$A \\ge 1$は上の3評価を同時に満たす絶対定数である。これらを<!--ref:pnt#lem-30-1|補題 {n}.1-->[補題 30.1](#lem-30-1)<!--/ref--> (2)第1式へ代入すると、すべての$\\sigma \\in (1, 2]$で

$$
0 \\le \\frac{3}{\\sigma - 1} - \\frac{4}{\\sigma - \\beta} + 8A\\log(\\gamma + 2)
$$

が成り立つ！ ここで$\\sigma := 1 + \\frac{c}{\\log(\\gamma + 2)}$（ただし$c := \\frac{1}{16A} \\le \\frac{1}{16}$ゆえ$\\sigma \\in (1, 2]$）と選ぶと、$8A\\log(\\gamma + 2) = \\frac{1}{2(\\sigma - 1)}$となるから、

$$
\\begin{aligned}
\\frac{4}{\\sigma - \\beta} &\\le \\frac{7}{2(\\sigma - 1)}, \\\\
\\sigma - \\beta &\\ge \\frac{8}{7}(\\sigma - 1), \\\\
1 - \\beta &\\ge \\frac{1}{7}(\\sigma - 1) = \\frac{c}{7\\log(\\gamma + 2)}
\\end{aligned}
$$

を得る！

最後に、すべての非自明零点$\\rho = \\beta + i\\gamma \\in Z_\\xi$（$0 < \\lvert\\gamma\\rvert < 2$のものも含む）を一括で覆う。整関数$\\xi$は$\\xi(0) = \\frac{1}{2} \\ne 0$ゆえ恒等零でなく、零点の孤立性（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）と$[0, 1] \\times [-2, 2]$のコンパクト性により、$0 < \\lvert\\gamma'\\rvert < 2$を満たす非自明零点$\\rho' = \\beta' + i\\gamma'$は高々有限個である（空集合であっても構わない）。各元は(1)より$1 - \\beta' > 0$かつ$\\log(\\lvert\\gamma'\\rvert + 2) > \\log 2 > 0$を満たすので、有限非空集合の最小値の半分として

$$
\\begin{aligned}
c_0 := \\frac{1}{2}\\min\\Bigl(\\Bigl\\{\\frac{c}{7}\\Bigr\\}
&\\cup \\bigl\\{(1 - \\beta')\\log(\\lvert\\gamma'\\rvert + 2) : \\\\
&\\qquad \\rho' = \\beta' + i\\gamma' \\in Z_\\xi,\\ 0 < \\lvert\\gamma'\\rvert < 2\\bigr\\}\\Bigr) > 0
\\end{aligned}
$$

が常に厳密に正の絶対定数として定まる（$0 < \\lvert\\gamma'\\rvert < 2$の零点が空なら$c_0 = \\frac{c}{14}$である）。すると、$\\lvert\\gamma\\rvert \\ge 2$の非自明零点では$c_0 \\le \\frac{c}{14} < \\frac{c}{7}$より$1 - \\beta \\ge \\frac{c}{7\\log(\\lvert\\gamma\\rvert + 2)} > \\frac{c_0}{\\log(\\lvert\\gamma\\rvert + 2)}$、また$0 < \\lvert\\gamma\\rvert < 2$の非自明零点でも$c_0 \\le \\frac{1}{2}(1 - \\beta)\\log(\\lvert\\gamma\\rvert + 2) < (1 - \\beta)\\log(\\lvert\\gamma\\rvert + 2)$より同様に厳密な不等式

$$
\\beta < 1 - \\frac{c_0}{\\log(\\lvert\\gamma\\rvert + 2)}
$$

がすべての非自明零点に対して成り立つ。さらに$c_0 \\le \\frac{c}{14} \\le \\frac{1}{224}$ゆえ、すべての$t \\in \\mathbb{R}$で$1 - \\frac{c_0}{\\log(\\lvert t\\rvert + 2)} \\ge 1 - \\frac{1}{224\\log 2} > 0$である。したがって負の偶数にある自明零点$s = -2k$（$k \\in \\mathbb{N}$）もすべて領域$\\bigl\\{\\sigma + it : \\sigma \\ge 1 - \\frac{c_0}{\\log(\\lvert t\\rvert + 2)}\\bigr\\} \\setminus \\{1\\}$の外側にあり、この領域上（境界を含む）には$\\zeta(s)$の零点は1つも存在しない。$\\blacksquare$

<a id="fig-30-01"></a>
::: figure fig-30-01 対話型図解 30.1：3点釣り合い$3 + 4\\cos\\theta + \\cos 2\\theta \\ge 0$と$\\sigma = 1$の極押し出し（数値模型）
1. メルテンス標準多項式$P(\\theta) = 3 + 4\\cos\\theta + \\cos 2\\theta$とフェイェール核型の一般比可変プリセット（混合比$r = c_1/c_0 \\in [1.0, 1.9]$）を切り替え、位相$\\theta \\in [0, 2\\pi]$を動かして、1倍角の谷$c_1\\cos\\theta$を定数項と高調波の和が持ち上げ$P(\\theta) \\ge 0$を保つ仕組みを観察しよう。
2. 右側パネルでは背景項の定数を$C_P = c_0$（多項式の定数係数であり、<!--ref:pnt#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->の無零点幅定数とは別）、$L = \\log(\\gamma + 2)$と仮置きした数値模型$0 \\le \\Phi(\\sigma) := \\frac{c_0}{\\sigma - 1} - \\frac{c_1}{\\sigma - \\beta} + C_P L$に対し、テスト実部$\\beta \\in [0.50, 0.999]$と高さ$\\gamma \\in [14, 10^4]$を動かそう。模型境界$\\sigma = 1 - \\frac{D}{\\log(t + 2)}$、一律評価点$\\sigma_{\\mathrm{unif}}$での値、$\\sigma > 1$全域の最小値（$c_1 = c_0$では正の幅が出ず下限$C_P L$）の違いを確かめよう（仮置き定数による教育用模型であり、実際の$\\zeta(s)$の零点の存在・排除判定ではない）。
:::

---

<a id="sec-30-3"></a>
## §30.3 素数定理の完全証明（無条件・誤差項付き）

::: prereq
### 打ち切り明示公式（全領域一様形） | <!--ref:perron-distributions#thm-26-3|第{n}章 §{n}.3 定理 {n}.3-->[第26章 §26.3 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->
半整数点$x_* = \\lfloor x\\rfloor + \\frac{1}{2}$における打ち切り明示公式（誤差$O\\!\\left(\\frac{x(\\log(xT))^2}{T}\\right)$）。
### 古典的無零点領域と零点局所密度 | <!--ref:pnt#thm-30-1|§{n}.2 定理 {n}.1-->[§30.2 定理 30.1](#thm-30-1)<!--/ref-->・<!--ref:zeros#thm-17-3|第{n}章 §{n}.4 定理 {n}.3-->[第17章 §17.4 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->
$\\beta < 1 - \\frac{c_0}{\\log(\\lvert\\gamma\\rvert + 2)}$と、$n \\ge 2$に対する単位高さ閉区間$[n, n + 1]$内の零点個数評価$O(\\log n)$。
### 素数計数関数間の標準移行 | <!--ref:prime-map#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->・<!--ref:prime-map#thm-3-1|定理 {n}.1-->[定理 3.1](./ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref-->・<!--ref:riemann-1859#lem-28-1|第{n}章 §{n}.3 補題 {n}.1-->[第28章 §28.3 補題 28.1](./ch28-reading-riemann-1859.md#lem-28-1)<!--/ref-->
$0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x$、およびアーベルの部分和分による$\\vartheta(x)$と$\\pi(x)$の相互変換公式。
:::

無零点領域（<!--ref:pnt#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->）が手に入った今、<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->の打ち切り明示公式で上界の両項を同じ指数で抑えるように打ち切り高さ$T = T(x)$を選ぶだけで、<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->からの大目標であった**素数定理**が誤差項付きで無条件に完成する！ たとえば$x = 8$に対して半整数$x_* = \\lfloor 8\\rfloor + \\frac{1}{2} = 8.5$をとると、$8$と$9$の間に整数がないため$\\psi(8) = \\psi_0(8.5)$がそのまま取り出せ、しかも最寄りの整数までの距離が$\\langle 8.5\\rangle = \\frac{1}{2}$に固定されるため<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (1)の分母$\\langle x\\rangle$による悪化が一様に消えるという仕掛けである。

<a id="thm-30-2"></a>
> **定理 30.2（無条件・誤差項付き素数定理：アダマール＝ド・ラ・ヴァレ・プーサンの定理）**
> 絶対定数$c_1 > 0,\\ c_2 > 0$が存在し、すべての実数$x \\ge 2$に対して次が成り立つ：
>
> 1. $\\psi(x) = x + O\\!\\left(x\\exp\\bigl(-c_1\\sqrt{\\log x}\\bigr)\\right)$。
> 2. $\\vartheta(x) = x + O\\!\\left(x\\exp\\bigl(-c_1\\sqrt{\\log x}\\bigr)\\right)$。
> 3. $\\pi(x) = \\operatorname{li}(x) + O\\!\\left(x\\exp\\bigl(-c_2\\sqrt{\\log x}\\bigr)\\right) = \\operatorname{Li}(x) + O\\!\\left(x\\exp\\bigl(-c_2\\sqrt{\\log x}\\bigr)\\right)$。
>    とくに$\\lim_{x \\to \\infty} \\frac{\\pi(x)}{x / \\log x} = 1$（**素数定理**、Prime Number Theorem）が成り立つ。

**証明.** **(1)** 任意の実数$x \\ge 2$に対して半整数$x_* := \\lfloor x\\rfloor + \\frac{1}{2}$を選ぶ。$\\lfloor x_*\\rfloor = \\lfloor x\\rfloor$かつ$x_* \\notin \\mathbb{Z}$であるから$\\psi(x) = \\psi_0(x_*)$と$\\langle x_*\\rangle = \\frac{1}{2}$が成り立ち、さらに$\\lfloor x\\rfloor \\le x < \\lfloor x\\rfloor + 1$より$\\lvert x_* - x\\rvert \\le \\frac{1}{2}$および$\\frac{1}{2}x < x_* < x + 1 \\le \\frac{3}{2}x$（すなわち$x_* \\asymp x$、かつ$x_* \\ge \\frac{5}{2} > 2$）を満たす。任意の$T \\ge 2$に対して<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (1)を$x_*$に適用し、定数項と$-\\frac{1}{2}\\log(1 - x_*^{-2})$および$x_* - x$を$O(1)$にまとめると（$x_* \\asymp x$ゆえ誤差項の$x_*$は$x$に置き換えられる）、

$$
\\begin{aligned}
\\psi(x) - x
&= -\\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{x_*^\\rho}{\\rho} \\\\
&\\quad + O\\!\\left(\\frac{x\\bigl(\\log(xT)\\bigr)^2}{T} + 1\\right).
\\end{aligned}
$$

まず$\\lvert\\gamma\\rvert \\le T$における逆数和を見積もる。共役対称性より$\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{1}{\\lvert\\rho\\rvert} = 2\\sum_{0 < \\gamma \\le T}\\frac{1}{\\lvert\\rho\\rvert}$である。低い零点$0 < \\gamma < 2$は有界閉集合$[0, 1] \\times [-2, 2]$内の整関数$\\xi$の零点ゆえ有限個（各零点で$\\lvert\\rho\\rvert > 0$）であり、その寄与は$O(1)$である。残る$2 \\le \\gamma \\le T$は閉単位区間$[n, n + 1]$（整数$2 \\le n \\le T$）で覆え、各$[n, n + 1]$上の零点では$\\lvert\\rho\\rvert \\ge \\gamma \\ge n$であり、重複度込み個数$m_n := \\sum_{\\substack{\\rho \\in Z_\\xi \\\\ n \\le \\gamma \\le n + 1}} \\operatorname{ord}_\\rho(\\xi)$は<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)より$m_n = O(\\log n)$を満たす。よってすべての$T \\ge 2$に対して

$$
\\begin{aligned}
\\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{1}{\\lvert\\rho\\rvert}
&\\le O(1) + 2\\sum_{2 \\le n \\le T} \\frac{m_n}{n} \\\\
&\\ll 1 + \\sum_{2 \\le n \\le T} \\frac{\\log n}{n} \\\\
&\\ll (\\log T)^2
\\end{aligned}
$$

が成り立つ。

一方、<!--ref:pnt#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref--> (2)よりすべての$\\lvert\\gamma\\rvert \\le T$について$0 < \\beta < 1 - \\frac{c_0}{\\log(T + 2)}$である。ここで$x_* < x + 1$かつ$\\beta > 0$、さらに$\\beta - 1 < -\\frac{c_0}{\\log(T + 2)} < 0$かつ$\\log(x + 1) > \\log x > 0$を用いると、

$$
\\begin{aligned}
x_*^\\beta
&\\le (x + 1)^\\beta \\\\
&= (x + 1)(x + 1)^{\\beta - 1} \\\\
&\\le (x + 1)\\exp\\!\\left(-\\frac{c_0\\log x}{\\log(T + 2)}\\right)
\\end{aligned}
$$

が成り立つ。したがって$x + 1 \\ll x$と合わせて

$$
\\begin{aligned}
\\bigl\\lvert \\psi(x) - x\\bigr\\rvert
&\\ll x(\\log T)^2 \\exp\\!\\left(-\\frac{c_0\\log x}{\\log(T + 2)}\\right) \\\\
&\\quad + \\frac{x\\bigl(\\log(xT)\\bigr)^2}{T} + 1.
\\end{aligned}
$$

ここで2つの指数減衰因子$\\exp\\!\\left(-\\frac{c_0\\log x}{\\log(T + 2)}\\right)$と$T^{-1} = \\exp(-\\log T)$がともに同じ指数で上から抑えられるように高さ$T$を選ぼう！ 具体的には$x \\ge x_0 := e^{4/c_0}$に対し$\\log T := \\sqrt{\\frac{c_0}{2}\\log x}$とおく。すると$\\frac{c_0}{2}\\log x \\ge 2$より$\\log T \\ge \\sqrt{2}$、すなわち$T = \\exp\\!\\left(\\sqrt{\\frac{c_0}{2}\\log x}\\right) \\ge \\exp(\\sqrt{2}) > 2$となる。$T > 2$では$T + 2 < 2T < T^2$ゆえ$\\log(T + 2) \\le 2\\log T$であり、

$$
\\begin{aligned}
\\frac{c_0\\log x}{\\log(T + 2)}
&\\ge \\frac{c_0\\log x}{2\\sqrt{\\frac{c_0}{2}\\log x}} \\\\
&= \\sqrt{\\frac{c_0}{2}\\log x} \\\\
&= \\log T
\\end{aligned}
$$

が成り立つ。さらに$x \\ge x_0$では$\\log T = \\sqrt{\\frac{c_0}{2}\\log x} \\ll \\log x$ゆえ$\\log(xT) = \\log x + \\log T \\ll \\log x$となるから、両項ともに

$$
\\bigl\\lvert \\psi(x) - x\\bigr\\rvert
\\ll x(\\log x)^2 \\exp\\!\\left(-\\sqrt{\\frac{c_0}{2}\\log x}\\right)
$$

で抑えられる。ここで$u := \\sqrt{\\frac{c_0}{2}\\log x}$および$c_1 := \\frac{1}{2}\\sqrt{\\frac{c_0}{2}} > 0$とおくと、$\\log x = \\frac{2}{c_0}u^2$であり、$u^4 e^{-u/2}$が$[0, \\infty)$上で有界であることから

$$
\\begin{aligned}
(\\log x)^2 \\exp(-u)
&= \\frac{4}{c_0^2}\\,u^4 e^{-u/2}\\cdot \\exp\\bigl(-c_1\\sqrt{\\log x}\\bigr) \\\\
&\\ll \\exp\\bigl(-c_1\\sqrt{\\log x}\\bigr)
\\end{aligned}
$$

と吸収される。残る有限区間$2 \\le x < x_0$は$O$の暗黙定数に吸収して(1)が証明される！

**(2)** <!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)より、すべての$x \\ge 2$に対して$0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x$である。ここで$\\sqrt{x}\\log x = x\\cdot x^{-1/2}\\log x \\ll x\\exp(-c_1\\sqrt{\\log x})$ゆえ、(1)から直ちに(2)を得る。

**(3)** <!--ref:prime-map#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref--> (1)（<!--ref:riemann-1859#lem-28-1|第{n}章 補題 {n}.1-->[第28章 補題 28.1](./ch28-reading-riemann-1859.md#lem-28-1)<!--/ref--> (2)と同様のアーベルの部分和分）より、すべての$x \\ge 2$で

$$
\\pi(x)
= \\frac{\\vartheta(x)}{\\log x} + \\int_2^x \\frac{\\vartheta(t)}{t(\\log t)^2}\\,dt
$$

が成り立つ。一方、$\\operatorname{Li}(x) = \\int_2^x \\frac{dt}{\\log t} = \\frac{x}{\\log x} - \\frac{2}{\\log 2} + \\int_2^x \\frac{dt}{(\\log t)^2}$であるから、両式の差をとり$\\Delta(t) := \\vartheta(t) - t$とおくと、

$$
\\pi(x) - \\operatorname{Li}(x)
= \\frac{\\Delta(x)}{\\log x} + \\frac{2}{\\log 2} + \\int_2^x \\frac{\\Delta(t)}{t(\\log t)^2}\\,dt.
$$

(2)より絶対定数$A > 0$が存在して、すべての$t \\ge 2$で$\\lvert\\Delta(t)\\rvert \\le A t\\exp(-c_1\\sqrt{\\log t})$が成り立つ。第1項は$x \\ge 2$で$\\frac{1}{\\log x} \\le \\frac{1}{\\log 2}$ゆえ$\\frac{\\lvert\\Delta(x)\\rvert}{\\log x} \\le \\frac{A}{\\log 2}\\,x\\exp(-c_1\\sqrt{\\log x})$と抑えられる。第3項の積分についてはまず$x \\ge 4$とし、$\\sqrt{x} \\ge 2$に注意して積分範囲を$[2, \\sqrt{x}]$と$[\\sqrt{x}, x]$に分割する。$[2, \\sqrt{x}]$上では$\\frac{\\lvert\\Delta(t)\\rvert}{t(\\log t)^2} \\le \\frac{A}{(\\log 2)^2}$より積分は$\\ll \\sqrt{x}$、$[\\sqrt{x}, x]$上では$\\log t \\ge \\frac{1}{2}\\log x$から$\\exp(-c_1\\sqrt{\\log t}) \\le \\exp(-\\frac{c_1}{\\sqrt{2}}\\sqrt{\\log x})$かつ$(\\log t)^{-2} \\le (\\log 2)^{-2}$より積分は$\\ll x\\exp(-\\frac{c_1}{\\sqrt{2}}\\sqrt{\\log x})$で抑えられる。したがって$x \\ge 4$で

$$
\\left\\lvert \\int_2^x \\frac{\\Delta(t)}{t(\\log t)^2}\\,dt \\right\\rvert
\\ll \\sqrt{x} + x\\exp\\!\\left(-\\frac{c_1}{\\sqrt{2}}\\sqrt{\\log x}\\right)
$$

となる。$c_2 := \\frac{c_1}{2} < \\frac{c_1}{\\sqrt{2}}$とおけば、$x \\ge 4$で$\\pi(x) - \\operatorname{Li}(x) = O(x\\exp(-c_2\\sqrt{\\log x}))$であり、残る有界区間$2 \\le x < 4$は暗黙定数に吸収してすべての$x \\ge 2$で$\\pi(x) = \\operatorname{Li}(x) + O(x\\exp(-c_2\\sqrt{\\log x}))$が成り立つ。さらに$\\operatorname{li}(x) - \\operatorname{Li}(x) = \\operatorname{li}(2) = O(1)$より$\\operatorname{li}(x)$版も同様であり、また部分積分$\\operatorname{Li}(x) = \\frac{x}{\\log x} + O\\bigl(\\frac{x}{(\\log x)^2}\\bigr)$と合わせて$\\lim_{x \\to \\infty}\\frac{\\pi(x)}{x/\\log x} = 1$が完全に証明された。$\\blacksquare$

こうして<!--ref:preface#sec-1-2|第{n}章 §{n}.2-->[第1章 §1.2](./ch01-preface.md#sec-1-2)<!--/ref-->の数値表と伏線コラムで切り分けた$2$つの問いのうち、第$1$の問いは無条件の定理として決着した。(3)と$\\operatorname{Li}(x) \\sim \\frac{x}{\\log x}$から比$\\pi(x)/\\operatorname{Li}(x)$は$1$に近づいた。しかし、残る第$2$の問い「差$\\pi(x) - \\operatorname{Li}(x)$や$\\psi(x) - x$はどれほど小さいか」についてはどこまで言えたのだろうか。

まず<!--ref:pnt#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref--> (1)の$\\lvert\\psi(x) - x\\rvert$の上界$O\\bigl(x\\exp(-c_1\\sqrt{\\log x})\\bigr)$を、<!--ref:preface#sec-1-2|第{n}章 §{n}.2-->[第1章 §1.2](./ch01-preface.md#sec-1-2)<!--/ref-->で例に挙げた差$x^{3/4} = x\\cdot x^{-1/4}$と比べてみよう。主項$x$に対する減衰因子の比を計算すると

$$
\\begin{aligned}
\\frac{\\exp\\bigl(-c_1\\sqrt{\\log x}\\bigr)}{x^{-1/4}}
&= \\exp\\!\\left(\\frac{\\log x}{4} - c_1\\sqrt{\\log x}\\right) \\\\
&\\xrightarrow{x \\to \\infty} +\\infty
\\end{aligned}
$$

となる（$\\frac{1}{4}$を任意の正数$\\delta > 0$に替えても同じである）。つまり**この証明が与える上界だけでは、誤差$\\lvert\\psi(x) - x\\rvert$が$x^{3/4}$以下かどうかさえ分からない**。もちろんこれは今回の証明で得た上界の限界であって、実際の誤差が大きいと結論するものではない。また(3)のように部分和分で$\\psi(x)$から$\\pi(x)$へ移すと$\\log x$で割る分だけ対数因子が$1$つ減り、固定した$\\Theta_0$（$\\frac{1}{2} \\le \\Theta_0 < 1$）に対して仮に$\\psi(x) - x = O\\bigl(x^{\\Theta_0}(\\log x)^2\\bigr)$が言えれば$\\pi(x) - \\operatorname{Li}(x) = O(x^{\\Theta_0}\\log x)$（とくに$\\Theta_0 = \\frac{1}{2}$のリーマン予想下では$O(\\sqrt{x}\\log x)$）へ移るが、本章で得た$\\lvert\\pi(x) - \\operatorname{Li}(x)\\rvert$の上界$O\\bigl(x\\exp(-c_2\\sqrt{\\log x})\\bigr)$からは、任意の固定した$\\delta > 0$に対する$O(x^{1 - \\delta})$までは導けない。

上界がここで止まった原因は、<!--ref:pnt#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref--> (2)で切り出した無零点領域の幅$\\frac{c_0}{\\log(T + 2)}$が高さ$T$とともに$0$へ痩せていくことにあった。では高さに依らない固定幅の無零点半平面$\\operatorname{Re}(s) > \\Theta_0$があれば上のべき乗誤差が従い、**逆に素数側のべき乗誤差から無零点半平面$\\operatorname{Re}(s) > \\Theta_0$を導くこともできるのだろうか**。そしてなぜ本章の非負三角多項式では固定幅の帯領域へ踏み込めないのかを、次章<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->で見極めよう。

---

<a id="sec-30-4"></a>
## §30.4 演習問題

---

<a id="col-30-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――1896年の奇跡とメルテンスの3行不等式
#### 1. アダマールとド・ラ・ヴァレ・プーサンによる独立同時証明（1896年）

ガウスが1792〜1793年頃から素数の頻度に関心を持ったことを1849年の手紙で回想し（[\`[Gau1849]\`](../references/bibliography.md#bib-gauss1849)）、ルジャンドルが1798年に経験的な近似式を提案して（[\`[Leg1798]\`](../references/bibliography.md#bib-legendre)）から約100年、チェビシェフの不等式（1852年）から44年を経た**1896年**、ついに素数定理$\\pi(x) \\sim x/\\log x$は2人の若い数学者、すなわちフランスの**ジャック・アダマール**（Jacques Hadamard）とベルギーの**シャルル＝ジャン・ド・ラ・ヴァレ・プーサン**（Charles-Jean de la Vallée Poussin）によって**まったく独立かつ同時に**完全証明された（[\`[Had1896]\`](../references/bibliography.md#bib-had1896), [\`[dlVP1896]\`](../references/bibliography.md#bib-dlvp1896)）。

両者とも直線$\\operatorname{Re}(s) = 1$上の無零点性$\\zeta(1 + it) \\ne 0$（$t \\ne 0$）を確立して素数定理$\\pi(x) \\sim x/\\log x$へ到達した。さらにド・ラ・ヴァレ・プーサンは、3年後の1899年に本章<!--ref:pnt#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref--> (2)と同型の**定量的無零点領域**を確立し、素数定理の誤差評価$O\\bigl(x\\exp(-c\\sqrt{\\log x})\\bigr)$を導いた（[\`[dlVP1899]\`](../references/bibliography.md#bib-dlvp1899), [\`[Edw74]\`](../references/bibliography.md#bib-edw74), [\`[Dav00]\`](../references/bibliography.md#bib-dav00)）。

#### 2. 1898年、メルテンスによる不等式の活用と劇的な単純化

アダマールとド・ラ・ヴァレ・プーサンの最初の1896年論文は、複素解析の議論が大部であった。その2年後の**1898年**、オーストリア＝ポーランドの数学者**フランツ・メルテンス**（Franz Mertens、<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->のメルテンスの初等評価の提唱者）が、その初等評価とは別の1898年の仕事（[\`[Mer1898]\`](../references/bibliography.md#bib-mer1898)）で、わずか1行の非負不等式

$$
3 + 4\\cos\\theta + \\cos 2\\theta = 2(1 + \\cos\\theta)^2 \\ge 0
$$

を$\\zeta(1 + it) \\ne 0$（$t \\ne 0$）の証明へ直接活用したことで、本章の議論のように証明は数行へと見通しよく整理された（[\`[Edw74]\`](../references/bibliography.md#bib-edw74), [\`[Dav00]\`](../references/bibliography.md#bib-dav00)；なお[\`[MV06]\`](../references/bibliography.md#bib-mv06) Ch. 6 の注記にある通り、ド・ラ・ヴァレ・プーサンの1896年の長論文[\`[dlVP1896]\`](../references/bibliography.md#bib-dlvp1896)の第2証明にも同値な不等式$1 - \\cos(2\\theta) \\le 4(1 + \\cos\\theta)$がすでに現れており、発案の優先権を一方へ断定することはしない）。そしてこの「1896年の奇跡」をもって古典的な複素解析による素数定理の理論は一つの頂点を極めるとともに、次章<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->で確かめる「古典的手法の壁」を経て、第VI部以降のより深い構造への冒険が始まるのである。
:::
`,l=`# 第<!--chnum:pnt-->30<!--/chnum-->章 演習問題

<a id="exr-30-1"></a>
### 問題 30.1（計算・応用｜★★☆）
無条件の素数定理（<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](../chapters/ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref--> (3)）から、$n$番目の素数$p_n$（$p_1 = 2,\\ p_2 = 3,\\ \\dots$）の正確な漸近展開を導こう。

1. $x \\ge 4$のとき部分積分を2回繰り返すことにより、

   $$
   \\operatorname{Li}(x)
   = \\frac{x}{\\log x} + \\frac{x}{(\\log x)^2} + O\\!\\left(\\frac{x}{(\\log x)^3}\\right)
   $$

   が成り立つことを確かめ、したがって<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](../chapters/ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref--> (3)から

   $$
   \\pi(x)
   = \\frac{x}{\\log x} + \\frac{x}{(\\log x)^2} + O\\!\\left(\\frac{x}{(\\log x)^3}\\right)
   $$

   が成り立つことを示せ。
2. $x = p_n$（このとき$\\pi(p_n) = n$）を(1)へ代入し、両辺の対数から得られる$\\log n / \\log p_n \\to 1$から出発して漸近反転（ブートストラップ法）を実行し、

   $$
   p_n = n\\log n + n\\log\\log n + O(n)
   $$

   （とくに$\\lim_{n \\to \\infty} \\frac{p_n}{n\\log n} = 1$）を厳密に証明せよ。

::: details ヒント
1. $\\int_2^x \\frac{dt}{\\log t} = \\bigl[\\frac{t}{\\log t}\\bigr]_2^x + \\int_2^x \\frac{dt}{(\\log t)^2}$に続き、もう一度$\\int_2^x \\frac{dt}{(\\log t)^2} = \\bigl[\\frac{t}{(\\log t)^2}\\bigr]_2^x + 2\\int_2^x \\frac{dt}{(\\log t)^3}$を行う！ 誤差$x\\exp(-c_2\\sqrt{\\log x})$は$x(\\log x)^{-3}$よりはるかに小さい（すなわち$x\\exp(-c_2\\sqrt{\\log x}) = o\\bigl(x(\\log x)^{-3}\\bigr)$）。
2. $n = \\pi(p_n) = \\frac{p_n}{\\log p_n}\\bigl(1 + \\frac{1}{\\log p_n} + O(\\frac{1}{(\\log p_n)^2})\\bigr)$の両辺の対数をとると$\\log n = \\log p_n - \\log\\log p_n + O(\\frac{1}{\\log p_n})$。両辺を$\\log p_n$で割れば$\\frac{\\log n}{\\log p_n} \\to 1$となり、$\\log p_n - \\log n = O(\\log\\log n)$を経て$\\frac{\\log p_n}{\\log n} = 1 + \\frac{\\log\\log p_n}{\\log n} + O\\bigl(\\frac{1}{(\\log n)^2}\\bigr)$を得る。再び対数をとって$\\log\\log p_n = \\log\\log n + O(\\frac{\\log\\log n}{\\log n})$を出し、元の式へ戻せば$\\log p_n = \\log n + \\log\\log n + O(\\frac{\\log\\log n}{\\log n})$が求まる。最後に$p_n = n\\log p_n\\bigl(1 - \\frac{1}{\\log p_n} + O(\\frac{1}{(\\log p_n)^2})\\bigr)$へ代入すれば$n\\log n + n\\log\\log n + O(n)$が一発で出る！
:::

::: details 解答
1. $x \\ge 4$に対して$\\operatorname{Li}(x) = \\int_2^x \\frac{dt}{\\log t}$へ部分積分を2回適用すると、

   $$
   \\begin{aligned}
   \\operatorname{Li}(x)
   &= \\frac{x}{\\log x} - \\frac{2}{\\log 2} + \\left[\\frac{t}{(\\log t)^2}\\right]_2^x \\\\
   &\\quad + 2\\int_2^x \\frac{dt}{(\\log t)^3} \\\\
   &= \\frac{x}{\\log x} + \\frac{x}{(\\log x)^2} + 2\\int_2^x \\frac{dt}{(\\log t)^3} + O(1).
   \\end{aligned}
   $$

   ここで積分を$[2, \\sqrt{x}]$と$[\\sqrt{x}, x]$に分けると、$\\int_2^{\\sqrt{x}} \\frac{dt}{(\\log t)^3} \\ll \\sqrt{x}$かつ$\\int_{\\sqrt{x}}^x \\frac{dt}{(\\log t)^3} \\le \\frac{x}{(\\log\\sqrt{x})^3} = \\frac{8x}{(\\log x)^3}$ゆえ、$\\operatorname{Li}(x) = \\frac{x}{\\log x} + \\frac{x}{(\\log x)^2} + O\\bigl(\\frac{x}{(\\log x)^3}\\bigr)$である。また$u := \\sqrt{\\log x} \\to \\infty$で$u^6 e^{-c_2 u} \\to 0$より$x\\exp(-c_2\\sqrt{\\log x}) = o\\bigl(x(\\log x)^{-3}\\bigr)$であり、<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](../chapters/ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref--> (3)の誤差$O\\bigl(x\\exp(-c_2\\sqrt{\\log x})\\bigr)$は$O\\bigl(\\frac{x}{(\\log x)^3}\\bigr)$に吸収されるため、$\\pi(x) = \\frac{x}{\\log x} + \\frac{x}{(\\log x)^2} + O\\bigl(\\frac{x}{(\\log x)^3}\\bigr)$が成り立つ。

2. $x = p_n$（$n \\ge 3$で$p_n \\ge 5$）とおくと$\\pi(p_n) = n$であるから、(1)より

   $$
   n = \\frac{p_n}{\\log p_n}\\left(1 + \\frac{1}{\\log p_n} + O\\!\\left(\\frac{1}{(\\log p_n)^2}\\right)\\right).
   $$

   $n \\to \\infty$で$p_n \\to \\infty$ゆえ、十分大きい$n$で括弧内の第2項以下は絶対値$\\frac{1}{2}$以下となり、$\\log(1 + u) = O(\\lvert u\\rvert)$（$\\lvert u\\rvert \\le \\frac{1}{2}$）を用いて両辺の対数をとると、

   $$
   \\log n
   = \\log p_n - \\log\\log p_n + O\\!\\left(\\frac{1}{\\log p_n}\\right)
   $$

   を得る。両辺を$\\log p_n$で割ると

   $$
   \\begin{aligned}
   \\frac{\\log n}{\\log p_n}
   &= 1 - \\frac{\\log\\log p_n}{\\log p_n} + O\\!\\left(\\frac{1}{(\\log p_n)^2}\\right) \\\\
   &\\xrightarrow{n \\to \\infty} 1
   \\end{aligned}
   $$

   となるため、$\\log p_n \\sim \\log n$（とくに$\\log p_n \\asymp \\log n$、さらに$\\log\\log p_n = \\log\\log n + o(1) = O(\\log\\log n)$）が従う。したがって上の対数式から

   $$
   \\begin{aligned}
   \\log p_n - \\log n
   &= \\log\\log p_n + O\\!\\left(\\frac{1}{\\log n}\\right) \\\\
   &= O(\\log\\log n)
   \\end{aligned}
   $$

   であり、両辺を$\\log n$で割れば

   $$
   \\begin{aligned}
   \\frac{\\log p_n}{\\log n}
   &= 1 + \\frac{\\log\\log p_n}{\\log n} + O\\!\\left(\\frac{1}{(\\log n)^2}\\right) \\\\
   &= 1 + O\\!\\left(\\frac{\\log\\log n}{\\log n}\\right)
   \\end{aligned}
   $$

   を得る。再び対数をとると（$\\frac{\\log\\log n}{\\log n} \\to 0$ゆえ）、

   $$
   \\begin{aligned}
   \\log\\log p_n - \\log\\log n
   &= \\log\\frac{\\log p_n}{\\log n} \\\\
   &= O\\!\\left(\\frac{\\log\\log n}{\\log n}\\right),
   \\end{aligned}
   $$

   すなわち$\\log\\log p_n = \\log\\log n + O\\!\\left(\\frac{\\log\\log n}{\\log n}\\right)$となる。これを$\\log n$の式へ戻せば、

   $$
   \\log p_n
   = \\log n + \\log\\log n + O\\!\\left(\\frac{\\log\\log n}{\\log n}\\right).
   $$

   さらに$n$の式を$p_n$について解くと、$(1 + u)^{-1} = 1 - u + O(u^2)$（$\\lvert u\\rvert \\le \\frac{1}{2}$）および$\\log p_n \\asymp \\log n$より

   $$
   \\begin{aligned}
   p_n
   &= n\\log p_n \\left(1 - \\frac{1}{\\log p_n} + O\\!\\left(\\frac{1}{(\\log n)^2}\\right)\\right) \\\\
   &= n\\log p_n - n + O\\!\\left(\\frac{n}{\\log n}\\right) \\\\
   &= n\\left(\\log n + \\log\\log n + O\\!\\left(\\frac{\\log\\log n}{\\log n}\\right)\\right) + O(n) \\\\
   &= n\\log n + n\\log\\log n + O(n)
   \\end{aligned}
   $$

   が得られる（有限個の$n \\ge 2$は$O(n)$に吸収される）。$\\blacksquare$
:::

---

<a id="exr-30-2"></a>
### 問題 30.2（評価｜★★☆）
<!--ref:pnt#lem-30-1|第{n}章 補題 {n}.1-->[第30章 補題 30.1](../chapters/ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref--> (2)第2式を出発点にして、$\\sigma = 1$の近くおよび直線$\\operatorname{Re}(s) = 1$上で$\\lvert\\zeta(s)\\rvert$がどれほど小さくしか成り得ないか（すなわち$1/\\zeta(s)$の上界）を初等的に評価しよう。

1. 任意の$\\sigma \\ge 1 - \\frac{1}{\\log(\\lvert\\tau\\rvert + 3)}$かつ$\\lvert\\tau\\rvert \\ge 2$に対して、$1 - \\frac{1}{\\log(\\lvert\\tau\\rvert + 3)} \\le \\sigma \\le 2$では<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)の積分表示$\\zeta(s) = \\frac{s}{s - 1} - s\\int_1^\\infty \\{x\\}x^{-s - 1}\\,dx$（およびその項別微分）を、$\\sigma \\ge 2$ではディリクレ級数を直接用いることにより、

   $$
   \\begin{aligned}
   \\bigl\\lvert \\zeta(\\sigma + i\\tau)\\bigr\\rvert &\\ll \\log(\\lvert\\tau\\rvert + 2), \\\\
   \\bigl\\lvert \\zeta'(\\sigma + i\\tau)\\bigr\\rvert &\\ll \\bigl(\\log(\\lvert\\tau\\rvert + 2)\\bigr)^2
   \\end{aligned}
   $$

   が成り立つことを示せ（ヒント：$1 - \\frac{1}{\\log(\\lvert\\tau\\rvert + 3)} \\le \\sigma \\le 2$では積分を$x = N := \\lfloor\\lvert\\tau\\rvert\\rfloor + 2$で分割する）。
2. <!--ref:pnt#lem-30-1|第{n}章 補題 {n}.1-->[第30章 補題 30.1](../chapters/ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref--> (2)と(1)を組み合わせて、すべての$1 < \\sigma \\le 2$と$\\lvert t\\rvert \\ge 2$で

   $$
   \\bigl\\lvert \\zeta(\\sigma + it)\\bigr\\rvert
   \\ge c_3\\,(\\sigma - 1)^{3/4}\\,\\bigl(\\log(\\lvert t\\rvert + 2)\\bigr)^{-1/4}
   $$

   が成り立つことを示せ（$\\sigma \\ge 2$では別途$\\lvert\\zeta(\\sigma + it)\\rvert \\ge 2 - \\zeta(2) > 0$を用いる）。ここから適当な$\\sigma_0 = 1 + \\frac{c_4}{(\\log(\\lvert t\\rvert + 2))^9}$を選び、$1 - \\frac{c_4}{(\\log(\\lvert t\\rvert + 2))^9} \\le \\sigma \\le \\sigma_0$の場合に線積分$\\lvert\\zeta(\\sigma + it) - \\zeta(\\sigma_0 + it)\\rvert \\le \\int_\\sigma^{\\sigma_0}\\lvert\\zeta'(u + it)\\rvert\\,du$を適用する（$\\sigma > \\sigma_0$では前の下界と$\\sigma \\ge 2$の評価を用いる）ことにより、**すべての$\\sigma \\ge 1 - \\frac{c_4}{(\\log(\\lvert t\\rvert + 2))^9}$と$\\lvert t\\rvert \\ge 2$**で

   $$
   \\left\\lvert \\frac{1}{\\zeta(\\sigma + it)}\\right\\rvert
   \\ll \\bigl(\\log(\\lvert t\\rvert + 2)\\bigr)^7
   $$

   が成り立つことを証明せよ。

::: details ヒント
1. $\\sigma \\ge 2$では$\\lvert\\zeta(\\sigma + i\\tau)\\rvert \\le \\zeta(2) = O(1)$および$\\lvert\\zeta'(\\sigma + i\\tau)\\rvert \\le \\sum_{n=2}^\\infty (\\log n)n^{-2} = O(1)$と直ちに抑えられる。$1 - \\frac{1}{\\log(\\lvert\\tau\\rvert + 3)} \\le \\sigma \\le 2$では、$\\zeta(s) = \\sum_{n=1}^N n^{-s} + \\frac{N^{1 - s}}{s - 1} - s\\int_N^\\infty \\{x\\}x^{-s - 1}\\,dx$（$N = \\lfloor\\lvert\\tau\\rvert\\rfloor + 2 < \\lvert\\tau\\rvert + 3$）を用いると、各$1 \\le n \\le N$で$n^{1 - \\sigma} \\le \\max\\bigl(1, N^{1/\\log(\\lvert\\tau\\rvert + 3)}\\bigr) \\le e$ゆえ$n^{-\\sigma} \\le \\frac{e}{n}$となり、$\\sum_{n=1}^N n^{-\\sigma} \\le e\\sum_{n=1}^N \\frac{1}{n} \\ll \\log N \\ll \\log(\\lvert\\tau\\rvert + 2)$。残り2項は$\\sigma \\ge 1 - \\frac{1}{\\log 5} > 0$を使って$O(1)$で抑えられる！ 導関数$\\zeta'(s)$も同様に$\\sum_{n=1}^N \\frac{\\log n}{n^\\sigma} \\le e\\sum_{n=1}^N \\frac{\\log n}{n} \\ll (\\log N)^2$から$(\\log(\\lvert\\tau\\rvert + 2))^2$が出る！
2. 十分大きい絶対定数$M \\ge 10$をとって$\\sigma_0 := 1 + \\frac{1}{M(\\log(\\lvert t\\rvert + 2))^9} \\in (1, 2]$とおくと、$\\lvert\\zeta(\\sigma_0 + it)\\rvert \\ge c_3 M^{-3/4}(\\log(\\lvert t\\rvert + 2))^{-7}$である一方、$\\sigma \\in [1 - \\frac{1}{M(\\log(\\lvert t\\rvert + 2))^9},\\, \\sigma_0]$上の差は$(\\sigma_0 - \\sigma)\\cdot C_2(\\log(\\lvert t\\rvert + 2))^2 \\le \\frac{2C_2}{M(\\log(\\lvert t\\rvert + 2))^7}$となる！ $M^{-3/4}$の方が$M^{-1}$より大きいため、$M$を十分大きくとれば逆三角不等式で$\\frac{1}{2}c_3 M^{-3/4}(\\log(\\lvert t\\rvert + 2))^{-7}$以上の下界が残る！ $\\sigma \\in [\\sigma_0, 2]$は$1 < \\sigma \\le 2$の下界、$\\sigma > 2$は$2 - \\zeta(2) > 0$で処理する。
:::

::: details 解答
1. まず$\\sigma \\ge 2$のときは、<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (1), (2)のディリクレ級数と項別微分から直ちに

   $$
   \\begin{aligned}
   \\bigl\\lvert \\zeta(\\sigma + i\\tau)\\bigr\\rvert
   &\\le \\sum_{n = 1}^{\\infty} \\frac{1}{n^2} = \\zeta(2) = O(1), \\\\
   \\bigl\\lvert \\zeta'(\\sigma + i\\tau)\\bigr\\rvert
   &\\le \\sum_{n = 2}^{\\infty} \\frac{\\log n}{n^2} = O(1)
   \\end{aligned}
   $$

   が成り立つため、$\\lvert\\tau\\rvert \\ge 2$で主張の上界は明らかに成り立つ。

   次に$s = \\sigma + i\\tau$（$\\lvert\\tau\\rvert \\ge 2,\\ 1 - \\frac{1}{\\log(\\lvert\\tau\\rvert + 3)} \\le \\sigma \\le 2$）を考える。この範囲では$\\sigma_* := 1 - \\frac{1}{\\log 5} > 0$（$5 > e$ゆえ$\\log 5 > 1$）とおけば常に$\\sigma_* \\le \\sigma \\le 2$であり、また$\\lvert s - 1\\rvert \\ge \\lvert\\tau\\rvert$、$\\lvert s\\rvert \\le \\sigma + \\lvert\\tau\\rvert \\le 2 + \\lvert\\tau\\rvert \\le 2\\lvert\\tau\\rvert$が成り立つ。$N := \\lfloor\\lvert\\tau\\rvert\\rfloor + 2$をとると$\\lvert\\tau\\rvert + 1 < N \\le \\lvert\\tau\\rvert + 2 < \\lvert\\tau\\rvert + 3$（したがって$N \\asymp \\lvert\\tau\\rvert$）である。<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)の積分表示$\\zeta(s) = \\frac{s}{s - 1} - s\\int_1^\\infty \\{x\\}x^{-s - 1}\\,dx$（$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上で正則）において、$\\operatorname{Re}(s) > 1$での部分和分恒等式$\\sum_{n=1}^N n^{-s} = 1 + \\frac{1 - N^{1 - s}}{s - 1} - s\\int_1^N \\{x\\}x^{-s - 1}\\,dx$を用いて積分を$x = N$で分割すると、

   $$
   \\zeta(s)
   = \\sum_{n = 1}^{N} n^{-s} + \\frac{N^{1 - s}}{s - 1} - s\\int_N^\\infty \\frac{\\{x\\}}{x^{s + 1}}\\,dx
   $$

   を得る。右辺は$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$全体で正則（$s = 1$を除いた領域で正則）ゆえ、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）により$\\Omega_+$全域で成立する。ここで$1 \\le n \\le N$および$1 - \\frac{1}{\\log(\\lvert\\tau\\rvert + 3)} \\le \\sigma \\le 2$では、$\\sigma \\ge 1$なら$n^{1 - \\sigma} \\le 1 < e$、$\\sigma < 1$でも$\\log N < \\log(\\lvert\\tau\\rvert + 3)$より$n^{1 - \\sigma} \\le N^{1/\\log(\\lvert\\tau\\rvert + 3)} < e$が成り立つ（同様に$N^{1 - \\sigma} \\le e$）。よって$n^{-\\sigma} \\le \\frac{e}{n}$であり、

   $$
   \\begin{aligned}
   \\left\\lvert \\sum_{n = 1}^{N} n^{-s}\\right\\rvert
   &\\le e\\sum_{n = 1}^{N} \\frac{1}{n} \\\\
   &\\ll \\log N \\\\
   &\\ll \\log(\\lvert\\tau\\rvert + 2).
   \\end{aligned}
   $$

   残り2項も$\\lvert s - 1\\rvert \\ge \\lvert\\tau\\rvert$、$\\lvert s\\rvert \\le 2\\lvert\\tau\\rvert$、$N > \\lvert\\tau\\rvert$、$\\sigma \\ge \\sigma_* > 0$より

   $$
   \\begin{aligned}
   &\\left\\lvert \\frac{N^{1 - s}}{s - 1}\\right\\rvert
   + \\left\\lvert s\\int_N^\\infty \\frac{\\{x\\}}{x^{s + 1}}\\,dx\\right\\rvert \\\\
   &\\quad \\le \\frac{e}{\\lvert\\tau\\rvert} + \\frac{2\\lvert\\tau\\rvert}{\\sigma N^\\sigma} \\\\
   &\\quad = \\frac{e}{\\lvert\\tau\\rvert} + \\frac{2\\lvert\\tau\\rvert}{\\sigma N}\\,N^{1 - \\sigma} \\\\
   &\\quad \\le \\frac{e}{2} + \\frac{2e}{\\sigma_*} = O(1)
   \\end{aligned}
   $$

   となるため、$\\lvert\\zeta(s)\\rvert \\ll \\log(\\lvert\\tau\\rvert + 2)$を得る。

   さらに上の表示を$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上で$s$について微分すると（広義積分項は<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->により$\\operatorname{Re}(s) > 0$で項別微分可能）、

   $$
   \\begin{aligned}
   \\zeta'(s)
   &= -\\sum_{n = 1}^{N} \\frac{\\log n}{n^s} - \\frac{N^{1 - s}\\log N}{s - 1} - \\frac{N^{1 - s}}{(s - 1)^2} \\\\
   &\\quad - \\int_N^\\infty \\frac{\\{x\\}}{x^{s + 1}}\\,dx + s\\int_N^\\infty \\frac{\\{x\\}\\log x}{x^{s + 1}}\\,dx.
   \\end{aligned}
   $$

   各$1 \\le n \\le N$で$\\frac{\\log n}{n^\\sigma} \\le \\frac{e\\log n}{n}$ゆえ第1項は$\\ll (\\log N)^2 \\ll (\\log(\\lvert\\tau\\rvert + 2))^2$である。残りの4項も部分積分$\\int_N^\\infty \\frac{\\log x}{x^{\\sigma + 1}}\\,dx = \\frac{\\log N}{\\sigma N^\\sigma} + \\frac{1}{\\sigma^2 N^\\sigma}$と$\\sigma \\ge \\sigma_* > 0,\\ N^{1 - \\sigma} \\le e,\\ N > \\lvert\\tau\\rvert$より、

   $$
   \\begin{aligned}
   &\\frac{e\\log N}{\\lvert\\tau\\rvert} + \\frac{e}{\\lvert\\tau\\rvert^2} + \\frac{e}{\\sigma_* N}
   + 2e\\frac{\\lvert\\tau\\rvert}{N}\\left(\\frac{\\log N}{\\sigma_*} + \\frac{1}{\\sigma_*^2}\\right) \\\\
   &\\quad \\ll \\log(\\lvert\\tau\\rvert + 2)
   \\end{aligned}
   $$

   で抑えられるため、$\\lvert\\zeta'(s)\\rvert \\ll (\\log(\\lvert\\tau\\rvert + 2))^2$が従う。

2. $1 < \\sigma \\le 2$と$\\lvert t\\rvert \\ge 2$に対して、<!--ref:pnt#lem-30-1|第{n}章 補題 {n}.1-->[第30章 補題 30.1](../chapters/ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref--> (2)より$\\lvert\\zeta(\\sigma + it)\\rvert^4 \\ge \\lvert\\zeta(\\sigma)\\rvert^{-3}\\lvert\\zeta(\\sigma + 2it)\\rvert^{-1}$である。ここで$1 < \\sigma \\le 2$では$\\zeta(\\sigma) \\ll (\\sigma - 1)^{-1}$（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)）および(1)より$\\lvert\\zeta(\\sigma + 2it)\\rvert \\ll \\log(\\lvert t\\rvert + 2)$ゆえ、4乗根をとれば絶対定数$c_3 > 0$が存在して

   $$
   \\bigl\\lvert \\zeta(\\sigma + it)\\bigr\\rvert
   \\ge c_3\\,(\\sigma - 1)^{3/4}\\,\\bigl(\\log(\\lvert t\\rvert + 2)\\bigr)^{-1/4}
   $$

   が成り立つ。一方、$\\sigma \\ge 2$では

   $$
   \\begin{aligned}
   \\bigl\\lvert \\zeta(\\sigma + it)\\bigr\\rvert
   &\\ge 1 - \\sum_{n = 2}^{\\infty} \\frac{1}{n^\\sigma} \\\\
   &\\ge 1 - \\sum_{n = 2}^{\\infty} \\frac{1}{n^2} \\\\
   &= 2 - \\zeta(2) = 2 - \\frac{\\pi^2}{6} > 0
   \\end{aligned}
   $$

   がすべての$t \\in \\mathbb{R}$で一様に成り立つ。

   いま(1)の$\\zeta'$上界定数を$C_2 > 0$とし、十分大きい絶対定数$M \\ge 10$を$\\frac{2C_2}{M} \\le \\frac{1}{2}c_3 M^{-3/4}$（すなわち$M^{1/4} \\ge \\frac{4C_2}{c_3}$）を満たすように固定し、$c_4 := \\frac{1}{M} \\le \\frac{1}{10}$および$\\sigma_0 := 1 + \\frac{c_4}{(\\log(\\lvert t\\rvert + 2))^9}$とおく。$\\lvert t\\rvert \\ge 2$では$\\log(\\lvert t\\rvert + 2) \\ge \\log 4 > 1$ゆえ$\\sigma_0 \\in (1, 2]$であり、上の$1 < \\sigma \\le 2$の下界を$\\sigma = \\sigma_0$へ適用すると

   $$
   \\bigl\\lvert \\zeta(\\sigma_0 + it)\\bigr\\rvert
   \\ge \\frac{c_3 M^{-3/4}}{\\bigl(\\log(\\lvert t\\rvert + 2)\\bigr)^7}.
   $$

   一方、$\\lvert t\\rvert + 3 \\le (\\lvert t\\rvert + 2)^2$より$\\log(\\lvert t\\rvert + 3) \\le 2\\log(\\lvert t\\rvert + 2)$であり、$c_4 \\le \\frac{1}{10}$と$\\log(\\lvert t\\rvert + 2) > 1$から$\\frac{c_4}{(\\log(\\lvert t\\rvert + 2))^9} \\le \\frac{1}{10\\log(\\lvert t\\rvert + 2)} \\le \\frac{1}{\\log(\\lvert t\\rvert + 3)}$となるから、任意の$\\sigma \\in \\bigl[1 - \\frac{c_4}{(\\log(\\lvert t\\rvert + 2))^9},\\, \\sigma_0\\bigr]$に対して$\\sigma \\ge 1 - \\frac{1}{\\log(\\lvert t\\rvert + 3)}$が成り立つため(1)が適用でき、

   $$
   \\begin{aligned}
   \\bigl\\lvert \\zeta(\\sigma_0 + it) - \\zeta(\\sigma + it)\\bigr\\rvert
   &= \\left\\lvert \\int_{\\sigma}^{\\sigma_0} \\zeta'(u + it)\\,du\\right\\rvert \\\\
   &\\le (\\sigma_0 - \\sigma)\\cdot C_2\\bigl(\\log(\\lvert t\\rvert + 2)\\bigr)^2 \\\\
   &\\le \\frac{2C_2}{M\\bigl(\\log(\\lvert t\\rvert + 2)\\bigr)^7}.
   \\end{aligned}
   $$

   $M$の選び方より$\\frac{2C_2}{M} \\le \\frac{1}{2}c_3 M^{-3/4}$であるから、すべての$\\sigma \\in \\bigl[1 - \\frac{c_4}{(\\log(\\lvert t\\rvert + 2))^9},\\, \\sigma_0\\bigr]$に対して

   $$
   \\begin{aligned}
   \\bigl\\lvert \\zeta(\\sigma + it)\\bigr\\rvert
   &\\ge \\bigl\\lvert \\zeta(\\sigma_0 + it)\\bigr\\rvert - \\bigl\\lvert \\zeta(\\sigma_0 + it) - \\zeta(\\sigma + it)\\bigr\\rvert \\\\
   &\\ge \\frac{c_3 M^{-3/4}}{2\\bigl(\\log(\\lvert t\\rvert + 2)\\bigr)^7}.
   \\end{aligned}
   $$

   さらに$\\sigma \\in [\\sigma_0, 2]$では$1 < \\sigma \\le 2$の下界から$\\lvert\\zeta(\\sigma + it)\\rvert \\ge c_3 M^{-3/4}(\\log(\\lvert t\\rvert + 2))^{-7}$、$\\sigma > 2$では定数下界$2 - \\zeta(2) > 0$が成り立つ。逆数をとればすべての$\\sigma \\ge 1 - \\frac{c_4}{(\\log(\\lvert t\\rvert + 2))^9}$と$\\lvert t\\rvert \\ge 2$で$\\bigl\\lvert 1/\\zeta(\\sigma + it)\\bigr\\rvert \\ll \\bigl(\\log(\\lvert t\\rvert + 2)\\bigr)^7$が証明された。$\\blacksquare$
:::
`,i={"fig-30-01":e};export{i as figures,l as rawExerciseMarkdown,$ as rawMarkdown};
