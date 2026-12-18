import{Z as n}from"./ChapterTwoFigures-C7einbz1.js";import"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";const t=`# 第<!--chnum:zeta-wall-->5<!--/chnum-->章 対数微分と実数$s = 1$の壁——ゼータと素数階段の直結から複素平面へ

<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->で私たちは、実数$s > 1$の上で$\\zeta(s)$のオイラー積を証明し、素数だけの無限積から$\\pi^2/6$が湧き出す瞬間を目撃した。しかし$\\zeta(s) = \\sum_{n=1}^\\infty n^{-s}$の係数はどの自然数$n$でも$1$であり、素数も合成数も一様に混ざっていて、<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->の主役だったチェビシェフ階段$\\psi(x) = \\sum_{n \\le x}\\Lambda(n)$とはまだ結びついていない。はたして$\\zeta(s)$から、どのようにして$\\Lambda(n)$と誤差$\\psi(x) - x$の情報を引き出せるのだろうか。

その鍵を握るのが、<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->で準備した$2$本の恒等式$\\mu * \\mathbf{1} = \\delta_1$と$\\log = \\mathbf{1} * \\Lambda$である。本章では、まず$1$つの素数のオイラー因子での計算を確かめたうえで、$\\zeta(s)$の逆数と**対数微分**（logarithmic derivative）$\\frac{\\zeta'(s)}{\\zeta(s)}$の符号を反転させた$-\\frac{\\zeta'(s)}{\\zeta(s)}$を計算し、さらにアーベルの部分和分を通じて$\\zeta(s)$と誤差$\\psi(x) - x$を$1$本の積分表示で直結する（§5.1〜§5.2）。続いて$s = 1$の壁の手前と向こう側（$s \\in (0, 1)$）を覗き込み、実数軸上の極限だけではなぜ「素数定理の完全証明」や「誤差の波の解析」に届かないのかを見極めて、第II部「複素関数の零点を読む」（<!--ch:complex-powers..infinite-products-->[第6章](./ch06-holomorphic-and-complex-powers.md)〜[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->）への船出を決断する（§5.3〜§5.4）。

---

<a id="sec-5-1"></a>
## §5.1 $\\zeta(s)$の逆数と対数微分——素数階段の重み$\\Lambda(n)$を取り出す

::: prereq
### 命題 2.1・定理 2.2（メビウス反転と$\\log = \\mathbf{1} * \\Lambda$） | <!--ref:arithmetic-abel#thm-2-2|第{n}章 §{n}.2 定理 {n}.2-->[第2章 §2.2 定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref-->
$\\mu * \\mathbf{1} = \\delta_1$および$\\log = \\mathbf{1} * \\Lambda$。

### 補題 4.1・定理 4.2（ディリクレ級数の微分と畳み込み積公式） | <!--ref:zeta-euler#thm-4-2|第{n}章 §{n}.2 定理 {n}.2-->[第4章 §4.2 定理 4.2](./ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref-->
絶対収束域の内部での項別微分（ここでは実数$s > 1$）による$\\zeta'(s) = -\\sum \\frac{\\log n}{n^s}$と畳み込み積公式$F(s)G(s) = \\sum \\frac{(f*g)(n)}{n^s}$。

### 定理 4.3・系 4.1（オイラー積と$s > 1$での正値性） | <!--ref:zeta-euler#cor-4-1|第{n}章 §{n}.3 系 {n}.1-->[第4章 §4.3 系 4.1](./ch04-zeta-and-euler-product.md#cor-4-1)<!--/ref-->
$s > 1$に対するオイラー積表示、乗法的関数のオイラー積（<!--ref:zeta-euler#prop-4-1|第{n}章 命題 {n}.1-->[第4章 命題 4.1](./ch04-zeta-and-euler-product.md#prop-4-1)<!--/ref-->）、および$\\zeta(s) > 1 > 0$。
:::

<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->で導いた2つの美しい数論的恒等式$\\mu * \\mathbf{1} = \\delta_1$と$\\log = \\mathbf{1} * \\Lambda$の出番が、ついにやってきた。<!--ref:zeta-euler#thm-4-2|第{n}章 定理 {n}.2-->[第4章 定理 4.2](./ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref-->によってディリクレ畳み込みはディリクレ級数の積そのものに翻訳されるから、これら2本の恒等式をゼータ関数に適用すると、素数冪の階段$\\psi(x)$を刻むフォン・マンゴルト関数$\\Lambda(n)$が、$\\zeta(s)$の対数微分$\\frac{\\zeta'(s)}{\\zeta(s)}$の符号を反転させた$-\\frac{\\zeta'(s)}{\\zeta(s)}$の係数として姿を現す。

なぜ対数と微分をとると$\\Lambda(n)$だけが抜き出されるのかを、まず素数$p = 2$のオイラー因子$f_2(s) := (1 - 2^{-s})^{-1}$（$s > 0$）だけで試してみよう。$\\log f_2(s) = -\\log(1 - 2^{-s})$を$s$で微分して符号を反転させると、$(2^{-s})' = -(\\log 2)2^{-s}$より

$$
-\\frac{f_2'(s)}{f_2(s)} = \\frac{(\\log 2)2^{-s}}{1 - 2^{-s}} = \\frac{\\log 2}{2^s} + \\frac{\\log 2}{4^s} + \\frac{\\log 2}{8^s} + \\cdots
$$

となる。ここで$8^{-s}$（$8 = 2^3$）の係数を比べてみるとよい。実数$s > 1$における$-\\zeta'(s) = \\sum_{n=1}^\\infty (\\log n)n^{-s}$では$8^{-s}$の係数が約数$2, 4, 8$の寄与の重なった$\\log 8 = 3\\log 2$（<!--ref:arithmetic-abel#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref-->の$\\sum_{d \\mid 8}\\Lambda(d) = 3\\log 2$）になるのに対し、上の$f_2(s)$の負の対数微分（ひいては$s > 1$で$\\zeta(s)$全体を割った$-\\zeta'(s)/\\zeta(s)$）では$1$回分の跳び$\\Lambda(8) = \\log 2$だけが現れる。また$2$と$3$の$2$因子$f_2(s)f_3(s)$を掛けてから対数をとれば$\\log f_2(s) + \\log f_3(s)$と和に分かれるため、複数の相異なる素因数をもつ整数$6 = 2\\cdot 3$や$12 = 2^2\\cdot 3$に対応する$6^{-s}$や$12^{-s}$の項は生まれず、係数は$0 = \\Lambda(6) = \\Lambda(12)$になる。この仕組みを$\\zeta(s)$全体（実数$s > 1$）で厳密に証明しよう。

<a id="thm-5-1"></a>
> **定理 5.1（$\\zeta(s)$の逆数・対数微分・対数展開）**
> すべての実数$s > 1$に対して、以下に現れる無限級数はいずれも絶対収束し、次の3つの等式が成り立つ：
>
> 1. $\\displaystyle \\frac{1}{\\zeta(s)} = \\sum_{n=1}^\\infty \\frac{\\mu(n)}{n^s} = \\prod_{p \\in \\mathcal{P}} \\left(1 - \\frac{1}{p^s}\\right)$。
> 2. 対数微分$\\frac{\\zeta'(s)}{\\zeta(s)} = \\bigl(\\log\\zeta(s)\\bigr)'$の符号を反転させた表示：
>
>    $$
>    -\\frac{\\zeta'(s)}{\\zeta(s)} = \\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^s}.
>    $$
>
> 3. $\\displaystyle \\log\\zeta(s) = \\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{\\log n}\\cdot\\frac{1}{n^s} = \\sum_{p \\in \\mathcal{P}} \\sum_{k=1}^\\infty \\frac{1}{k\\,p^{ks}}$。

**証明.** 実数$s > 1$を固定する。

**(1)** すべての$n \\in \\mathbb{N}$に対して$\\lvert \\mu(n)\\rvert \\le 1$であるから、$\\sum_{n=1}^\\infty \\frac{\\lvert \\mu(n)\\rvert}{n^s} \\le \\sum_{n=1}^\\infty \\frac{1}{n^s} = \\zeta(s) < \\infty$となり絶対収束する。<!--ref:zeta-euler#thm-4-2|第{n}章 定理 {n}.2-->[第4章 定理 4.2](./ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref--> (2)と<!--ref:arithmetic-abel#prop-2-1|第{n}章 命題 {n}.1-->[第2章 命題 2.1](./ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref--> (2)（$\\mu * \\mathbf{1} = \\delta_1$）を適用すると、

$$
\\begin{aligned}
\\left(\\sum_{n=1}^\\infty \\frac{\\mu(n)}{n^s}\\right)\\zeta(s)
&= \\left(\\sum_{n=1}^\\infty \\frac{\\mu(n)}{n^s}\\right)\\left(\\sum_{n=1}^\\infty \\frac{\\mathbf{1}(n)}{n^s}\\right) \\\\
&= \\sum_{n=1}^\\infty \\frac{(\\mu * \\mathbf{1})(n)}{n^s} = \\sum_{n=1}^\\infty \\frac{\\delta_1(n)}{n^s} = 1
\\end{aligned}
$$

となる。$\\zeta(s) > 0$（<!--ref:zeta-euler#cor-4-1|第{n}章 系 {n}.1-->[第4章 系 4.1](./ch04-zeta-and-euler-product.md#cor-4-1)<!--/ref--> (1)）で割れば第1の等号を得る。また$\\mu$は乗法的関数であり、$\\mu(p) = -1$、$k \\ge 2$で$\\mu(p^k) = 0$であるから、<!--ref:zeta-euler#prop-4-1|第{n}章 命題 {n}.1-->[第4章 命題 4.1](./ch04-zeta-and-euler-product.md#prop-4-1)<!--/ref--> (1)により$\\sum_{n=1}^\\infty \\mu(n)n^{-s} = \\prod_{p \\in \\mathcal{P}} (1 - p^{-s})$が直ちに従う（<!--ref:zeta-euler#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-zeta-and-euler-product.md#thm-4-3)<!--/ref-->の有限積の逆数の$P \\to \\infty$における極限とも一致する）。

**(2)** フォン・マンゴルト関数は常に$0 \\le \\Lambda(n) \\le \\log n$を満たすため、<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (2)より$\\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^s}$は絶対収束する。再び<!--ref:zeta-euler#thm-4-2|第{n}章 定理 {n}.2-->[第4章 定理 4.2](./ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref--> (1), (2)と<!--ref:arithmetic-abel#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref--> (2)（$\\mathbf{1} * \\Lambda = \\log$）を用いれば、

$$
\\begin{aligned}
\\zeta(s)\\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^s}
&= \\sum_{n=1}^\\infty \\frac{(\\mathbf{1} * \\Lambda)(n)}{n^s} \\\\
&= \\sum_{n=1}^\\infty \\frac{\\log n}{n^s} = -\\zeta'(s)
\\end{aligned}
$$

となる。両辺を$\\zeta(s) > 0$で割ることで$-\\frac{\\zeta'(s)}{\\zeta(s)} = \\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^s}$が証明された<!--mn:mn-5-1-->。

::: margin mn-5-1 | 別視点 | $-\\frac{\\zeta'(s)}{\\zeta(s)} = \\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^s}$
(3)の級数$\\log\\zeta(s) = \\sum_{p \\in \\mathcal{P}}\\sum_{k=1}^\\infty \\frac{1}{k\\,p^{ks}}$を素数ごとに項別微分する操作からも、同じ式

$$
\\sum_{p\\in\\mathcal{P}}\\sum_{k=1}^\\infty \\frac{\\log p}{p^{ks}} = \\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^s}
$$

が直感的に見えます。

本証明では(2)を畳み込み積公式から、さらに(3)を次の項別微分と$s \\to +\\infty$の極限比較から厳密に導きました。
:::

**(3)** 関数$L(s) := \\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{\\log n}\\cdot\\frac{1}{n^s}\\ (s > 1)$を考える。$n \\ge 2$で$0 \\le \\frac{\\Lambda(n)}{\\log n} \\le 1$であるから、級数$L(s)$は$s > 1$で絶対収束し、<!--ref:zeta-euler#thm-4-2|第{n}章 定理 {n}.2-->[第4章 定理 4.2](./ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref--> (1)によって$(1, \\infty)$上で微分可能かつ項別微分できて、

$$
\\begin{aligned}
L'(s)
&= -\\sum_{n=2}^\\infty \\Lambda(n)\\frac{\\log n}{\\log n}\\cdot\\frac{1}{n^s} \\\\
&= -\\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^s} = \\frac{\\zeta'(s)}{\\zeta(s)} = \\bigl(\\log\\zeta(s)\\bigr)' \\qquad (\\forall s > 1)
\\end{aligned}
$$

が成り立つ（$\\Lambda(1) = 0$であり、$\\zeta(s) > 1$より$\\log\\zeta(s)$は微分可能）。したがって関数$\\log\\zeta(s) - L(s)$は区間$(1, \\infty)$上で導関数が恒等的に$0$であるため、ある定数$C \\in \\mathbb{R}$に等しい。

この定数$C$を決めるために$s \\to +\\infty$の極限をとろう。<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1)で$N = 2$とおくと、任意の$s \\ge 2$に対して

$$
0 \\le \\zeta(s) - 1 = \\sum_{n=2}^\\infty \\frac{1}{n^s} \\le \\frac{1}{2^s} + \\frac{1}{(s - 1)2^{s-1}} \\le \\frac{3}{2^s} \\xrightarrow{s \\to +\\infty} 0
$$

が成り立つ。よって$\\lim_{s \\to +\\infty}\\log\\zeta(s) = \\log 1 = 0$である。同様に$0 \\le L(s) \\le \\sum_{n=2}^\\infty n^{-s} = \\zeta(s) - 1 \\xrightarrow{s \\to +\\infty} 0$であるから、$C = \\lim_{s \\to +\\infty}(\\log\\zeta(s) - L(s)) = 0$となる。すなわちすべての$s > 1$で$\\log\\zeta(s) = L(s)$が成り立つ。最後に$L(s)$の非零項は$n = p^k\\ (p \\in \\mathcal{P},\\ k \\in \\mathbb{N})$のみであり、そのときの係数は$\\frac{\\Lambda(p^k)}{\\log(p^k)} = \\frac{\\log p}{k\\log p} = \\frac{1}{k} \\le 1$である。各素数$p$に対する級数$\\sum_{k=1}^\\infty \\frac{1}{k\\,p^{ks}}$は等比級数$\\sum_{k=1}^\\infty p^{-ks}$で抑えられて収束し、素数を$p \\le P$に限った和と$L(s)$との差（$p > P$の素数冪からなる取り残し）は$0 \\le L(s) - \\sum_{p \\le P}\\sum_{k=1}^\\infty \\frac{1}{k\\,p^{ks}} \\le \\sum_{n > P} \\frac{1}{n^s}$を満たすため、$P \\to \\infty$とすれば$\\log\\zeta(s) = \\sum_{p \\in \\mathcal{P}}\\sum_{k=1}^\\infty \\frac{1}{k\\,p^{ks}}$を得る。$\\blacksquare$

ここで立ち止まり、なぜ$\\zeta(s)$そのもの以上に対数微分$\\frac{\\zeta'(s)}{\\zeta(s)}$（符号を反転させた$-\\frac{\\zeta'(s)}{\\zeta(s)}$）が素数論の主役になるのかを2つの側面から見極めておこう。

第1に、数論側では$-\\frac{\\zeta'(s)}{\\zeta(s)}$の係数がそのまま$\\Lambda(n)$であり、その部分和こそがチェビシェフの階段関数$\\psi(x) = \\sum_{n \\le x} \\Lambda(n)$である。

第2に、解析側では対数微分が**「零点と極の探知機」**として働く。例として$d$次多項式$P(s) = c\\prod_{j=1}^d (s - \\rho_j)$（$c \\ne 0$）の対数微分を、零点以外の点（$P(s) \\ne 0$）で計算してみよう。積の微分法則より

$$
\\frac{P'(s)}{P(s)} = \\sum_{j=1}^d \\frac{1}{s - \\rho_j}
$$

となる。もし同じ値$\\rho$が重複度$m$の零点（因子$(s - \\rho)^m$）として現れれば、右辺には係数$m$の項$\\frac{m}{s - \\rho}$が立つ。すなわち、元の関数の零点$\\rho$が対数微分をとった瞬間に$1$位の極へと姿を変え、その係数が重複度$m$を記録するのである。符号を反転させたゼータの対数微分$-\\frac{\\zeta'(s)}{\\zeta(s)}$でも、複素平面へ延長した先で（<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の予告になるが）重複度$m$の零点$\\rho$の近くには係数$-m$の項$-\\frac{m}{s - \\rho}$が現れる（もっとも、実際の$-\\frac{\\zeta'(s)}{\\zeta(s)}$には$s = 1$の極や無限個の零点を足し合わせるための補正項なども伴い、零点だけの単純和そのものではない）。<!--ch:residues,explicit-formula-->[第9章](./ch09-laurent-series-and-residues.md)・[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->で複素積分と留数定理を手にすると、この「数論側の素数和$\\sum \\Lambda(n)n^{-s}$」と「解析側の零点に由来する極の情報」が結びつき、素数の階段$\\psi(x)$（正確には跳びの点で左右極限の平均をとった$\\psi_0(x)$）を主項$x$と非自明零点たちの波、さらに定数項と自明な零点からの項へ分解する**明示公式**が誕生する。

---

<a id="sec-5-2"></a>
## §5.2 ディリクレ級数のメリン積分表示——$\\zeta(s)$と誤差$\\psi(x) - x$の直結

::: prereq
### 定理 2.3・定義 2.5（アーベルの部分和分とスティルチェス積分） | <!--ref:arithmetic-abel#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->
部分和関数$A(x) = \\sum_{1 \\le n \\le x} a_n$と$f \\in C^1([1, x])$に対する部分和分公式$\\sum_{1 \\le n \\le x} a_n f(n) = A(x)f(x) - \\int_1^x A(t)f'(t)\\,dt$。

### 定理 3.2（チェビシェフの不等式） | <!--ref:prime-map#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->
すべての$x \\ge 2$に対して$\\psi(x) \\asymp x$（とくに$\\psi(x) = O(x)$）が成り立つ。

### 定理 5.1（$\\zeta(s)$の対数微分） | <!--ref:zeta-wall#thm-5-1|第{n}章 §{n}.1 定理 {n}.1-->[第5章 §5.1 定理 5.1](#thm-5-1)<!--/ref-->
すべての$s > 1$に対して$-\\frac{\\zeta'(s)}{\\zeta(s)} = \\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^s}$が成り立つ。
:::

その第1歩として、まずは実変数$s > 1$の舞台で、アーベルの部分和分（<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->）を使ってディリクレ級数$\\sum a_n n^{-s}$を階段関数$A(x) = \\sum_{n \\le x} a_n$の積分に直結させよう。

無限和に進む前に、有限の端点$X = 2$で部分和分（$f(x) = x^{-s}$）がどう働くかを確かめておくと見通しがよい。左辺の和$a_1 + a_2 2^{-s}$に対し、右辺は端点項$A(2)2^{-s} = (a_1 + a_2)2^{-s}$と区間$[1, 2)$上の定数$A(x) = a_1$の積分$s\\int_1^2 a_1 x^{-s-1}\\,dx = a_1(1 - 2^{-s})$の和となり、余分な$a_1 2^{-s}$が相殺して正確に一致する。同様に任意の$X \\ge 1$から$X \\to \\infty$の極限へ進むには、右端点項$A(X)X^{-s}$が$0$に消えるだけでなく、残る広義積分$\\int_1^\\infty A(x)x^{-s-1}\\,dx$も収束する必要がある。端点項の消滅だけでは広義積分の収束は保証されないが、次の定理では評価$\\lvert A(x)\\rvert \\le C x^\\sigma$に対する条件$s > \\sigma$がこの両方を同時に保証する。

<a id="thm-5-2"></a>
> **定理 5.2（ディリクレ級数の積分表示と$-\\zeta'(s)/\\zeta(s)$・誤差項の直結）**
> 1. 任意の複素数列$\\{a_n\\}_{n=1}^\\infty$とその部分和関数$A(x) := \\sum_{1 \\le n \\le x} a_n$に対し、ある実数$\\sigma \\ge 0$と（$\\{a_n\\}$と$\\sigma$に依存してよい）定数$C > 0$が存在して
>
>    $$
>    \\lvert A(x)\\rvert \\le C x^\\sigma \\qquad (x \\ge 1)
>    $$
>
>    （すなわち暗黙定数が$\\{a_n\\}$と$\\sigma$に依存してよい意味で$A(x) = O(x^\\sigma)$）を満たすと仮定する。このとき、**すべての実数$s > \\sigma$に対して**ディリクレ級数$\\sum_{n=1}^\\infty \\frac{a_n}{n^s}$と広義積分$\\int_1^\\infty \\frac{A(x)}{x^{s+1}}\\,dx$はともに収束し（後者は絶対収束する）、次の積分表示が成り立つ：
>
>    $$
>    \\begin{aligned}
>    \\sum_{n=1}^\\infty \\frac{a_n}{n^s}
>    &= \\lim_{X \\to \\infty} \\int_{0+}^X x^{-s}\\,dA(x) \\\\
>    &= s \\int_1^\\infty \\frac{A(x)}{x^{s+1}}\\,dx \\qquad (s > \\sigma)
>    \\end{aligned}
>    $$
>
>    （ただし$\\int_{0+}^X x^{-s}\\,dA(x)$は<!--ref:arithmetic-abel#def-2-5|第{n}章 定義 {n}.5-->[第2章 定義 2.5](./ch02-arithmetic-and-abel-summation.md#def-2-5)<!--/ref-->の記法に従い、和に現れない$x = 0$での値は便宜上任意に補うものとする）。
>
> 2. とくに$a_n = \\Lambda(n)$とおけば$A(x) = \\psi(x) = O(x)$であるから、すべての実数$s > 1$に対して
>
>    $$
>    -\\frac{\\zeta'(s)}{\\zeta(s)} = s \\int_1^\\infty \\frac{\\psi(x)}{x^{s+1}}\\,dx
>    $$
>
>    が成り立つ。さらに主項$x$を引くことで、誤差項$E_\\psi(x) = \\psi(x) - x$とゼータ関数を直接結ぶ恒等式
>
>    $$
>    -\\frac{\\zeta'(s)}{\\zeta(s)} - \\frac{s}{s - 1} = s \\int_1^\\infty \\frac{\\psi(x) - x}{x^{s+1}}\\,dx \\qquad (s > 1)
>    $$
>
>    が得られる。

**証明.** **(1)** 仮定の定数$C > 0$（$\\{a_n\\}$と$\\sigma$に依存してよい）をとる。$s > \\sigma \\ge 0$（よって$s > 0$）を固定する。任意の実数$X \\ge 1$に対し、$f(x) := x^{-s} \\in C^1([1, X])$（$f'(x) = -s x^{-s-1}$）として<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (2)（$m_0 = 1$）を適用すると（<!--ref:arithmetic-abel#def-2-5|第{n}章 定義 {n}.5-->[第2章 定義 2.5](./ch02-arithmetic-and-abel-summation.md#def-2-5)<!--/ref-->のスティルチェス積分記法では和は$0 < n \\le X$の整数$n$のみをとるため$x^{-s}$の$x = 0$での値は使われず、$x = 0$での値を便宜上任意に補えば$\\sum_{1 \\le n \\le X} a_n n^{-s} = \\int_{0+}^X x^{-s}\\,dA(x)$と表せる）、

$$
\\sum_{1 \\le n \\le X} \\frac{a_n}{n^s} = \\frac{A(X)}{X^s} + s \\int_1^X \\frac{A(x)}{x^{s+1}}\\,dx
$$

が得られる。ここで$X \\to \\infty$のとき、第1項は$s - \\sigma > 0$より

$$
\\left\\lvert \\frac{A(X)}{X^s}\\right\\rvert \\le \\frac{C}{X^{s - \\sigma}} \\xrightarrow{X \\to \\infty} 0
$$

となる。一方、第2項の被積分関数は区分的連続であり、すべての$x \\ge 1$で$\\left\\lvert \\frac{A(x)}{x^{s+1}}\\right\\rvert \\le \\frac{C}{x^{s - \\sigma + 1}}$と抑えられる。任意の$X \\ge 1$に対して

$$
\\int_1^X \\frac{C}{x^{s - \\sigma + 1}}\\,dx = \\frac{C}{s - \\sigma}\\left(1 - \\frac{1}{X^{s - \\sigma}}\\right) \\le \\frac{C}{s - \\sigma} < \\infty
$$

であるから、広義積分$\\int_1^\\infty \\frac{A(x)}{x^{s+1}}\\,dx$は絶対収束する<!--mn:mn-5-2-->。したがって右辺全体が$X \\to \\infty$で$s \\int_1^\\infty \\frac{A(x)}{x^{s+1}}\\,dx$に収束するため、とくに$X = N \\in \\mathbb{N}$ととればディリクレ級数$\\sum_{n=1}^\\infty \\frac{a_n}{n^s}$も同じ値に収束する。

::: margin mn-5-2 | 広義積分の補足 | 広義積分$\\int_1^\\infty \\frac{A(x)}{x^{s+1}}\\,dx$は絶対収束する
まず実数値の区分的連続関数$h(x)$について$\\int_1^\\infty \\lvert h(x)\\rvert\\,dx < \\infty$のとき、正の部分と負の部分$h_\\pm(x) := \\frac{1}{2}\\bigl(\\lvert h(x)\\rvert \\pm h(x)\\bigr) \\ge 0$は$0 \\le h_\\pm(x) \\le \\lvert h(x)\\rvert$を満たすため、$\\int_1^X h_\\pm(x)\\,dx$はともに単調非減少かつ上に有界で収束し、差$h(x) = h_+(x) - h_-(x)$の広義積分$\\int_1^\\infty h(x)\\,dx$も収束します。複素数値関数の場合は実部・虚部それぞれにこの正負分解を適用すれば収束が従います。

また注意したいのは、<!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](#thm-5-2)<!--/ref--> (1)は「$A(x) = O(x^\\sigma)$」という**部分和の打ち消し**しか仮定していない点です。そのため元のディリクレ級数の絶対収束域よりも左側の領域でも、条件収束するディリクレ級数を積分表示できる強力な道具になります（たとえば<!--ex:zeta-wall#exr-5-1|問題 {n}.1-->[問題 5.1](../exercises/ex05.md#exr-5-1)<!--/ex-->の交代ゼータ級数）。
:::

**(2)** $a_n = \\Lambda(n)$とおくと$A(x) = \\psi(x)$である。<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->により$\\psi(x) = O(x)$（$\\sigma = 1$）が成り立つため、(1)と<!--ref:zeta-wall#thm-5-1|定理 {n}.1-->[定理 5.1](#thm-5-1)<!--/ref--> (2)から、すべての$s > 1$に対して

$$
-\\frac{\\zeta'(s)}{\\zeta(s)} = \\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^s} = s \\int_1^\\infty \\frac{\\psi(x)}{x^{s+1}}\\,dx
$$

が成り立つ。さらに主項$x$に対応する積分を対数変換$x = e^u$（$u = \\log x \\ge 0$、よって$x^{-s-1}\\,dx = e^{-su}\\,du$）で計算すると、$s > 1$に対して

$$
\\begin{aligned}
s \\int_1^\\infty \\frac{x}{x^{s+1}}\\,dx
&= s \\int_1^\\infty x^{-s}\\,dx \\\\
&= s \\int_0^\\infty e^{-(s-1)u}\\,du = \\frac{s}{s - 1}
\\end{aligned}
$$

となる。積分の側で$\\psi(x)$から主項$x$を差し引く操作が、左辺では$-\\frac{\\zeta'(s)}{\\zeta(s)}$から$\\frac{s}{s - 1} = 1 + \\frac{1}{s - 1}$（$s = 1$の極を含む主項）を差し引く操作に対応しているのである。したがって上の式から辺々を引けば、

$$
-\\frac{\\zeta'(s)}{\\zeta(s)} - \\frac{s}{s - 1} = s \\int_1^\\infty \\frac{\\psi(x) - x}{x^{s+1}}\\,dx = s \\int_0^\\infty \\bigl(\\psi(e^u) - e^u\\bigr)e^{-su}\\,du \\qquad (s > 1)
$$

を得る。$\\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）：メリン変換と「誤差の大きさ」が零点の位置を縛る仕組み
<!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](#thm-5-2)<!--/ref-->に現れた積分$\\int_1^\\infty \\frac{\\psi(x)}{x^{s+1}}\\,dx$は、$0 < x < 1$では$0$に延長し$x \\ge 1$では$f(x) = \\psi(x)$とおいた関数に対して、フィンランドの数学者**ヤルマール・メリン**（Hjalmar Mellin）に因む標準的な**メリン変換**（Mellin transform）$\\widetilde{f}(z) = \\int_0^\\infty f(x) x^{z-1}\\,dx$（<!--ref:mellin#def-22-1|第{n}章 定義 {n}.1-->[第22章 定義 22.1](./ch22-mellin-transform-and-smoothing.md#def-22-1)<!--/ref-->）の規約において、引数を$z = -s$に取った値$\\widetilde{f}(-s) = \\int_1^\\infty \\psi(x) x^{-s-1}\\,dx$に相当します。逆に左辺の$-\\frac{\\zeta'(s)}{\\zeta(s)}$から階段$\\psi(x)$を取り戻す逆変換が、第IV部〜第V部（<!--ch:mellin..explicit-formula-->[第22章](./ch22-mellin-transform-and-smoothing.md)〜[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->）の主役になります。

いま実数$s > 1$に対して得られた等式

$$
-\\frac{\\zeta'(s)}{\\zeta(s)} - \\frac{s}{s - 1} = s \\int_1^\\infty \\frac{\\psi(x) - x}{x^{s+1}}\\,dx \\qquad (s > 1)
$$

が、誤差項$\\psi(x) - x$とゼータ関数の零点の結びつきをどう予告しているかを見ておきましょう。もし任意の$\\varepsilon > 0$に対して$\\psi(x) - x = O_\\varepsilon(x^{1/2 + \\varepsilon})\\ (x \\ge 1)$が成り立つと仮定すると、固定した実数$s > \\frac{1}{2}$に対して$0 < \\varepsilon < s - \\frac{1}{2}$を選ぶことで、ある定数$C_\\varepsilon > 0$により

$$
\\left\\lvert \\frac{\\psi(x) - x}{x^{s+1}}\\right\\rvert \\le \\frac{C_\\varepsilon}{x^{1 + (s - 1/2 - \\varepsilon)}} \\qquad (x \\ge 1)
$$

と抑えられます。$s - \\frac{1}{2} - \\varepsilon > 0$なので、べき関数の広義積分$\\int_1^\\infty x^{-1 - (s - 1/2 - \\varepsilon)}\\,dx < \\infty$との比較から、右辺の積分はすべての実数$s > \\frac{1}{2}$で絶対収束します。

ここから先は複素平面へ進んだ後（<!--ch:complex-powers..functional-equation-->[第6章](./ch06-holomorphic-and-complex-powers.md)〜[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->および<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->）の予告です。変数$s = \\sigma + it$を複素数に広げても$\\lvert x^{-s-1}\\rvert = x^{-\\sigma - 1}$であるため同じべき比較が成り立ち、右辺の積分は半平面$\\operatorname{Re}(s) > \\frac{1}{2}$上で局所一様に収束して正則関数を定めます。一方、左辺の$-\\frac{\\zeta'(s)}{\\zeta(s)} - \\frac{s}{s - 1}$は複素平面へ有理型に接続でき、$s = 1$の極は両項の差で打ち消されます。したがって実数$s > 1$での一致だけで有理型関数に対する複素解析の**一致の定理**が適用でき、左辺は$\\operatorname{Re}(s) > \\frac{1}{2}$に極を持てません。もし仮に$\\beta = \\operatorname{Re}(\\rho) > \\frac{1}{2}$を満たす非自明零点$\\rho = \\beta + i\\gamma$が存在すると、左辺は$s = \\rho$で極を生じて矛盾します。

つまり「任意の$\\varepsilon > 0$に対して誤差$\\psi(x) - x$が$O_\\varepsilon(x^{1/2 + \\varepsilon})\\ (x \\ge 1)$に収まる」ことは、非自明零点の実部の上限$\\Theta := \\sup_\\rho \\operatorname{Re}(\\rho)$が$\\frac{1}{2}$以下であることを含意します（さらに後の関数等式による$\\rho$と$1 - \\rho$の対称性と合わせることで、すべての非自明零点の実部が$\\frac{1}{2}$であるというリーマン予想が従います）。なお、積分の絶対収束域と解析接続できる限界は一般には同一ではないため、逆向きに「$\\Theta$から誤差$\\psi(x) - x$の上界を導く」段階には単なる積分の収束判定では足りず、本書では<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の**明示公式**を用います。
:::

---

<a id="sec-5-3"></a>
## §5.3 実数$s > 0$への延長と$s = 1$の特異点——壁の手前と向こう側

::: prereq
### 定理 2.3（アーベルの部分和分） | <!--ref:arithmetic-abel#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->
部分和関数$A(x) = \\sum_{1 \\le n \\le x} a_n$と$f \\in C^1([1, x])$に対する部分和分公式$\\sum_{1 \\le n \\le x} a_n f(n) = A(x)f(x) - \\int_1^x A(t)f'(t)\\,dt$。

### 定理 5.2（ディリクレ級数の積分表示） | <!--ref:zeta-wall#thm-5-2|第{n}章 §{n}.2 定理 {n}.2-->[第5章 §5.2 定理 5.2](#thm-5-2)<!--/ref-->
$A(x) = O(x^\\sigma)$のもとで$\\sum_{n=1}^\\infty a_n n^{-s} = s\\int_1^\\infty \\frac{A(x)}{x^{s+1}}\\,dx\\ (s > \\sigma)$が成り立つ。
:::

<!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](#thm-5-2)<!--/ref-->の最後で、$\\psi(x)$から主項$x$を引いたところ左辺から$\\frac{s}{s-1}$が現れた。同じ発想を今度は$\\zeta(s)$そのもの（$a_n = 1,\\ A(x) = \\lfloor x\\rfloor$）に試してみよう。すると、元の級数$\\sum_{n=1}^\\infty n^{-s}$が発散してしまう$s = 1$の壁の向こう側（$0 < s < 1$）が、実数だけの計算でもちらりと姿を覗かせる。

<a id="thm-5-3"></a>
> **定理 5.3（$s > 0$への実数延長・$s = 1$の特異点とオイラー・マスケローニ定数$\\gamma_{\\mathrm{E}}$）**
> 1. すべての実数$s > 1$に対して、
>
>    $$
>    \\zeta(s) = \\frac{s}{s - 1} - s \\int_1^\\infty \\frac{\\{x\\}}{x^{s+1}}\\,dx
>    $$
>
>    が成り立つ（ただし$\\{x\\} = x - \\lfloor x\\rfloor \\in [0, 1)$は$x$の小数部分）。さらに右辺の広義積分$I(s) := \\int_1^\\infty \\frac{\\{x\\}}{x^{s+1}}\\,dx$は$s > 1$に限らず**すべての実数$s > 0$**において絶対収束する。そこで、この右辺を用いて$\\zeta(s)$を$s \\in (0, 1)$へも定義する。
> 2. **オイラー・マスケローニ定数**（Euler–Mascheroni constant）と呼ばれる極限
>
>    $$
>    \\gamma_{\\mathrm{E}} := \\lim_{N \\to \\infty}\\left(\\sum_{n=1}^N \\frac{1}{n} - \\log N\\right) = 1 - \\int_1^\\infty \\frac{\\{x\\}}{x^2}\\,dx \\in (0, 1)
>    $$
>
>    はオイラーと**ロレンツォ・マスケローニ**（Lorenzo Mascheroni）に因んで名づけられており（数値は約$0.57721\\dots$）、$s \\to 1$（$s \\in (0, \\infty) \\setminus \\{1\\}$）のとき
>
>    $$
>    \\zeta(s) = \\frac{1}{s - 1} + \\gamma_{\\mathrm{E}} + O\\bigl(\\lvert s - 1\\rvert\\bigr)
>    $$
>
>    が成り立つ。
> 3. 開区間$(0, 1)$上のすべての実数$s$に対して$\\zeta(s) < 0$が成り立つ。とくに実軸上の区間$(0, 1)$には$\\zeta(s)$の零点は1つも存在しない。

**証明.** **(1)** $a_n = 1\\ (n \\in \\mathbb{N})$とおくと$A(x) = \\lfloor x\\rfloor = O(x)$であるから、<!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](#thm-5-2)<!--/ref--> (1)（$\\sigma = 1$）より、すべての$s > 1$に対して

$$
\\begin{aligned}
\\zeta(s)
&= s \\int_1^\\infty \\frac{\\lfloor x\\rfloor}{x^{s+1}}\\,dx = s \\int_1^\\infty \\frac{x - \\{x\\}}{x^{s+1}}\\,dx \\\\
&= \\frac{s}{s - 1} - s \\int_1^\\infty \\frac{\\{x\\}}{x^{s+1}}\\,dx
\\end{aligned}
$$

が成り立つ。ここで任意の$s > 0$に対して、$0 \\le \\{x\\} < 1$より$0 \\le \\frac{\\{x\\}}{x^{s+1}} < \\frac{1}{x^{s+1}}$であり、

$$
\\int_1^X \\frac{dx}{x^{s+1}} = \\frac{1}{s}\\left(1 - \\frac{1}{X^s}\\right) \\le \\frac{1}{s} < \\infty \\qquad (\\forall X \\ge 1)
$$

となるため、広義積分$I(s) = \\int_1^\\infty \\frac{\\{x\\}}{x^{s+1}}\\,dx$はすべての$s > 0$で（絶対）収束し、$0 \\le I(s) \\le \\frac{1}{s}$を満たす。

**(2)** まず$\\gamma_{\\mathrm{E}}$の存在を確かめる（<!--ex:arithmetic-abel#exr-2-2|第{n}章 問題 {n}.2-->[第2章 問題 2.2](../exercises/ex02.md#exr-2-2)<!--/ex-->と同じ計算である）。$N \\in \\mathbb{N}$に対して$a_n = 1,\\ f(x) = \\frac{1}{x} \\in C^1([1, N])$として<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (2)を適用すると、

$$
\\begin{aligned}
\\sum_{n=1}^N \\frac{1}{n}
&= \\frac{\\lfloor N\\rfloor}{N} + \\int_1^N \\frac{\\lfloor x\\rfloor}{x^2}\\,dx \\\\
&= 1 + \\int_1^N \\frac{x - \\{x\\}}{x^2}\\,dx = 1 + \\log N - \\int_1^N \\frac{\\{x\\}}{x^2}\\,dx
\\end{aligned}
$$

となる。両辺から$\\log N$を引くと

$$
\\sum_{n=1}^N \\frac{1}{n} - \\log N = 1 - \\int_1^N \\frac{\\{x\\}}{x^2}\\,dx
$$

であるから、$N \\to \\infty$の極限をとれば右辺は$1 - I(1)$に収束し、極限$\\gamma_{\\mathrm{E}} := \\lim_{N \\to \\infty}\\left(\\sum_{n=1}^N \\frac{1}{n} - \\log N\\right) = 1 - I(1)$が存在する。さらに(1)で$s = 1$とおくと$I(1) \\le 1$であり、区間$(1, 2)$上では$\\{x\\} = x - 1$ゆえ

$$
\\begin{aligned}
I(1) &> \\int_1^2 \\frac{x - 1}{x^2}\\,dx = \\log 2 - \\frac{1}{2} > 0, \\\\
\\int_2^\\infty \\frac{\\{x\\}}{x^2}\\,dx &< \\int_2^\\infty \\frac{dx}{x^2} = \\frac{1}{2}, \\qquad \\int_1^2 \\frac{\\{x\\}}{x^2}\\,dx < \\frac{1}{2}
\\end{aligned}
$$

が成り立つため、$0 < I(1) < 1$、すなわち$\\gamma_{\\mathrm{E}} = 1 - I(1) \\in (0, 1)$である。

次に$s \\in \\left[\\frac{1}{2}, \\frac{3}{2}\\right] \\setminus \\{1\\}$をとり、$I(s) - I(1)$の大きさを評価しよう。各固定した$x \\ge 1$に対し、関数$u \\mapsto x^{-u-1} = e^{-(u+1)\\log x}$を$u$に関して$1$と$s$の間で平均値の定理に掛けると、$1$と$s$の間のある$\\xi \\ge \\frac{1}{2}$が存在して

$$
\\left\\lvert \\frac{1}{x^{s+1}} - \\frac{1}{x^2}\\right\\rvert = \\lvert s - 1\\rvert \\frac{\\log x}{x^{\\xi + 1}} \\le \\lvert s - 1\\rvert \\frac{\\log x}{x^{3/2}}
$$

が成り立つ。したがって$0 \\le \\{x\\} < 1$と部分積分による評価

$$
\\int_1^\\infty \\frac{\\log x}{x^{3/2}}\\,dx = \\lim_{X \\to \\infty} \\left[-\\frac{2\\log x + 4}{x^{1/2}}\\right]_1^X = 4
$$

を用いれば、$\\lvert I(s) - I(1)\\rvert \\le \\lvert s - 1\\rvert \\int_1^\\infty \\frac{\\log x}{x^{3/2}}\\,dx = 4\\lvert s - 1\\rvert$が得られる。

ここで$\\frac{s}{s - 1} = \\frac{1}{s - 1} + 1$と書き直して(1)の定義式に代入し、$\\gamma_{\\mathrm{E}} = 1 - I(1)$を引くと、

$$
\\begin{aligned}
\\zeta(s) - \\frac{1}{s - 1} - \\gamma_{\\mathrm{E}}
&= \\bigl(1 - s I(s)\\bigr) - \\bigl(1 - I(1)\\bigr) \\\\
&= (1 - s)I(1) - s\\bigl(I(s) - I(1)\\bigr)
\\end{aligned}
$$

となる。$s \\in \\left[\\frac{1}{2}, \\frac{3}{2}\\right] \\setminus \\{1\\}$に対して$0 < I(1) < 1$かつ$s \\le \\frac{3}{2}$ゆえ、

$$
\\left\\lvert \\zeta(s) - \\frac{1}{s - 1} - \\gamma_{\\mathrm{E}}\\right\\rvert \\le \\lvert s - 1\\rvert + \\frac{3}{2}\\cdot 4\\lvert s - 1\\rvert = 7\\lvert s - 1\\rvert = O\\bigl(\\lvert s - 1\\rvert\\bigr)
$$

が証明された。

**(3)** $0 < s < 1$とする。このとき$s - 1 < 0$かつ$s > 0$であるから第1項$\\frac{s}{s-1}$は厳密に負である。一方、区間$(1, 2)$上で$\\{x\\} = x - 1 > 0$であるため$I(s) \\ge \\int_1^2 \\frac{x-1}{x^{s+1}}\\,dx > 0$であり、したがって$s I(s) > 0$である。ゆえに$\\zeta(s) = \\frac{s}{s-1} - s I(s) < 0$となる。$\\blacksquare$

たとえば$s = \\frac{1}{2}$を代入すると$\\zeta(1/2) = -1 - \\frac{1}{2}I(1/2) < -1 < 0$である。元の級数$\\sum_{n=1}^\\infty \\frac{1}{\\sqrt{n}}$は正の無限大に発散していたのに対し、引き算で得た延長値では負の有限値になる。複素解析で全域へ延長した値も$s = \\frac{1}{2}$ではこの負の値と一致し、後の章で再び検証する。

<a id="fig-05-01"></a>
::: figure fig-05-01 対話型図解 5.1：区間$(0, 1)$での$\\zeta(s)$の負値と$\\zeta(s) - \\frac{1}{s-1}$の連続性
実軸$s > 0$上で$\\zeta(s)$、$\\frac{1}{s-1}$、および差$\\zeta(s) - \\frac{1}{s-1}$のグラフを比較し、区間$(0, 1)$で$\\zeta(s) < 0$となることと、$s = 1$の極を引いた差が$s \\to 1$で$\\gamma_{\\mathrm{E}}$に収束して連続に繋がる様子を観察する。
:::

---

<a id="sec-5-4"></a>
## §5.4 チェビシェフの1848年定理と実数解析の限界——なぜ虚数が必要なのか

::: prereq
### 定義 2.4（漸近記号と上極限・下極限） | <!--ref:arithmetic-abel#def-2-4|第{n}章 §{n}.3 定義 {n}.4-->[第2章 §2.3 定義 2.4](./ch02-arithmetic-and-abel-summation.md#def-2-4)<!--/ref-->
$\\limsup, \\liminf$の規約と$O(\\cdot)$記号の定義。

### 命題 2.2（階乗の対数評価） | <!--ref:arithmetic-abel#prop-2-2|第{n}章 §{n}.3 命題 {n}.2-->[第2章 §2.3 命題 2.2](./ch02-arithmetic-and-abel-summation.md#prop-2-2)<!--/ref-->
すべての$x \\ge 2$に対して$\\sum_{1 \\le n \\le x}\\log n = x\\log x - x + O(\\log x)$。

### 補題 3.1（$\\psi(x)$と$\\vartheta(x)$の差の評価） | <!--ref:prime-map#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->
すべての$x \\ge 1$に対して$0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x$。

### 定理 3.1（$\\pi(x)$と$\\vartheta(x)$の相互変換） | <!--ref:prime-map#thm-3-1|第{n}章 §{n}.1 定理 {n}.1-->[第3章 §3.1 定理 3.1](./ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref-->
すべての$x \\ge 2$に対して$\\vartheta(x) = \\pi(x)\\log x - \\int_2^x \\frac{\\pi(t)}{t}\\,dt$。

### 定理 3.2（チェビシェフの不等式） | <!--ref:prime-map#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->
すべての$x \\ge 2$に対して$\\psi(x) \\asymp x$および$\\pi(x) \\asymp \\frac{x}{\\log x}$。

### 定理 4.2（ディリクレ級数の項別微分） | <!--ref:zeta-euler#thm-4-2|第{n}章 §{n}.2 定理 {n}.2-->[第4章 §4.2 定理 4.2](./ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref-->
$s > 1$において$-\\zeta'(s) = \\sum_{n=1}^\\infty \\frac{\\log n}{n^s}$が成り立つ。

### 定理 5.2（対数微分の積分表示） | <!--ref:zeta-wall#thm-5-2|第{n}章 §{n}.2 定理 {n}.2-->[第5章 §5.2 定理 5.2](#thm-5-2)<!--/ref-->
$s > 1$において$-\\frac{\\zeta'(s)}{\\zeta(s)} = s\\int_1^\\infty \\frac{\\psi(x)}{x^{s+1}}\\,dx$が成り立つ。

### 定理 5.3（$s \\to 1$での漸近展開） | <!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](#thm-5-3)<!--/ref-->
$s \\to 1$のとき$\\zeta(s) = \\frac{1}{s-1} + \\gamma_{\\mathrm{E}} + O(\\lvert s-1\\rvert)$が成り立つ。
:::

実数$s \\to 1+$での挙動がこれほど精密に分かった今、<!--ref:prime-map#col-03-01|第{n}章の章末余白コラム-->[第3章の章末余白コラム](./ch03-chebyshev-and-prime-error.md#col-03-01)<!--/ref-->で予告したチェビシェフの1848年の第1論文（[\`[Che1850]\`](../references/bibliography.md#bib-che1850)）の結果を、ここまでに整えた対数微分と積分表示の道具を用いて現代的に再構成し、手持ちの道具だけで証明しよう。

<a id="thm-5-4"></a>
> **定理 5.4（チェビシェフの1848年アーベル型定理の現代的再構成——極限が存在するなら$1$以外にない）**
> 1. $s \\to 1+$のとき、
>
>    $$
>    \\begin{aligned}
>    -\\zeta'(s) &= \\frac{1}{(s - 1)^2} + O(1), \\\\
>    \\lim_{s \\to 1+}(s - 1)\\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right) &= 1
>    \\end{aligned}
>    $$
>
>    が成り立つ。
> 2. 無条件に次の不等式が成り立つ（[\`[Che1850]\`](../references/bibliography.md#bib-che1850)の結果の現代的再構成）：
>
>    $$
>    \\begin{aligned}
>    \\liminf_{x \\to \\infty} \\frac{\\psi(x)}{x} &\\le 1 \\le \\limsup_{x \\to \\infty} \\frac{\\psi(x)}{x}, \\\\
>    \\liminf_{x \\to \\infty} \\frac{\\pi(x)}{x / \\log x} &\\le 1 \\le \\limsup_{x \\to \\infty} \\frac{\\pi(x)}{x / \\log x}.
>    \\end{aligned}
>    $$
>
>    とくに、もし比$\\frac{\\pi(x)}{x / \\log x}$（または$\\frac{\\psi(x)}{x}$）が$x \\to \\infty$で極限を持つならば、その極限値は必ず$1$である。

**証明.** **(1)** <!--ref:zeta-euler#thm-4-2|第{n}章 定理 {n}.2-->[第4章 定理 4.2](./ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref--> (1)より、すべての$s > 1$に対して$-\\zeta'(s) = \\sum_{n=1}^\\infty \\frac{\\log n}{n^s}$である。係数$a_n = \\log n$の部分和を$L_1(x) := \\sum_{1 \\le n \\le x} \\log n$とおくと、<!--ref:arithmetic-abel#prop-2-2|第{n}章 命題 {n}.2-->[第2章 命題 2.2](./ch02-arithmetic-and-abel-summation.md#prop-2-2)<!--/ref-->によりすべての$x \\ge 1$で

$$
L_1(x) = x\\log x - x + R(x), \\qquad \\lvert R(x)\\rvert \\le C_0 \\log(x + 1)
$$

を満たす定数$C_0 > 0$が存在する（$1 \\le x < 2$では$L_1(x) = 0$なので有限区間上で抑えられる）。任意の$\\delta > 0$と実数$x \\ge 1$に対し、<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (2)の証明と同じ不等式$\\log u < u\\ (u \\ge 1)$に$u = x^\\delta$を代入すれば$\\log x < \\frac{1}{\\delta} x^\\delta$であり、さらに$x \\ge 1$より$\\log(x + 1) \\le \\log(2x) = \\log 2 + \\log x \\le \\bigl(\\log 2 + \\frac{1}{\\delta}\\bigr)x^\\delta$を得る。よって任意の$\\sigma > 1$に対し$\\delta := \\sigma - 1 > 0$とおけば$L_1(x) = O_\\sigma(x^\\sigma)$（暗黙定数は$\\sigma$に依存する）が成り立つ。そこで実数$s > 1$を固定するごとに$\\sigma := \\frac{s + 1}{2} \\in (1, s)$を選んで<!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](#thm-5-2)<!--/ref--> (1)を適用すると（右辺の各項の広義積分も$s > 1$と上の対数のべき評価から個別に絶対収束するため分割できる）、

$$
\\begin{aligned}
-\\zeta'(s)
&= s \\int_1^\\infty \\frac{x\\log x - x + R(x)}{x^{s+1}}\\,dx \\\\
&= s\\int_1^\\infty \\frac{\\log x}{x^s}\\,dx - s\\int_1^\\infty \\frac{dx}{x^s} + s\\int_1^\\infty \\frac{R(x)}{x^{s+1}}\\,dx
\\end{aligned}
$$

を得る。ここで部分積分（$\\bigl(\\frac{x^{1-s}}{1-s}\\bigr)' = x^{-s}$）により

$$
\\begin{aligned}
\\int_1^\\infty \\frac{\\log x}{x^s}\\,dx
&= \\lim_{X \\to \\infty}\\left[\\frac{\\log x}{(1 - s)x^{s-1}}\\right]_1^X - \\frac{1}{1 - s}\\int_1^\\infty \\frac{dx}{x^s} \\\\
&= \\frac{1}{(s - 1)^2}
\\end{aligned}
$$

が成り立つから、最初の2項の和は

$$
\\begin{aligned}
\\frac{s}{(s - 1)^2} - \\frac{s}{s - 1}
&= \\frac{s - s(s - 1)}{(s - 1)^2} = \\frac{2s - s^2}{(s - 1)^2} \\\\
&= \\frac{1 - (s - 1)^2}{(s - 1)^2} = \\frac{1}{(s - 1)^2} - 1
\\end{aligned}
$$

となる。また$1 < s \\le 2$では、第3項は$\\left\\lvert s\\int_1^\\infty \\frac{R(x)}{x^{s+1}}\\,dx\\right\\rvert \\le 2 C_0 \\int_1^\\infty \\frac{\\log(x+1)}{x^2}\\,dx < \\infty$と$s$に依らない定数で抑えられるため、$s \\to 1+$で$-\\zeta'(s) = \\frac{1}{(s-1)^2} + O(1)$が示された。これと<!--ref:zeta-wall#thm-5-3|定理 {n}.3-->[定理 5.3](#thm-5-3)<!--/ref--> (2)の$(s - 1)\\zeta(s) = 1 + \\gamma_{\\mathrm{E}}(s - 1) + O\\bigl((s - 1)^2\\bigr) \\xrightarrow{s \\to 1+} 1$を合わせれば、

$$
\\begin{aligned}
\\lim_{s \\to 1+}(s - 1)\\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)
&= \\lim_{s \\to 1+} \\frac{(s - 1)^2\\bigl(-\\zeta'(s)\\bigr)}{(s - 1)\\zeta(s)} \\\\
&= \\frac{1}{1} = 1
\\end{aligned}
$$

を得る。

**(2)** 上極限と下極限の記号は<!--ref:arithmetic-abel#def-2-4|第{n}章 定義 {n}.4-->[第2章 定義 2.4](./ch02-arithmetic-and-abel-summation.md#def-2-4)<!--/ref-->の規約に従う。まず$\\alpha := \\limsup_{x \\to \\infty} \\frac{\\psi(x)}{x}$とおき（<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->より$\\alpha$は有限の正数である）、任意の$M > \\alpha$をとる。するとある$X_0 \\ge 1$が存在して、すべての$x \\ge X_0$に対して$\\psi(x) \\le Mx$が成り立つ。<!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](#thm-5-2)<!--/ref--> (2)の積分を$[1, X_0]$と$[X_0, \\infty)$に分割し、両辺に$s - 1 > 0$を掛けると、

$$
\\begin{aligned}
(s - 1)\\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)
&= s(s - 1)\\int_1^{X_0} \\frac{\\psi(x)}{x^{s+1}}\\,dx \\\\
&\\qquad + s(s - 1)\\int_{X_0}^\\infty \\frac{\\psi(x)}{x^{s+1}}\\,dx \\\\
&\\le s(s - 1)\\int_1^{X_0} \\psi(x)\\,dx + M s(s - 1)\\int_{X_0}^\\infty \\frac{dx}{x^s} \\\\
&= s(s - 1)\\int_1^{X_0} \\psi(x)\\,dx + M s X_0^{1-s}
\\end{aligned}
$$

となる。ここで$s \\to 1+$の極限をとると、左辺は(1)より$1$に収束し、右辺第1項は$0$、第2項は$M$に収束するから$1 \\le M$を得る。$M > \\alpha$は任意であるため$1 \\le \\alpha = \\limsup_{x \\to \\infty}\\frac{\\psi(x)}{x}$である。全く同様に、$\\beta := \\liminf_{x \\to \\infty}\\frac{\\psi(x)}{x}$に対して任意の$m < \\beta$（$m > 0$）をとれば、ある$X_1 \\ge 1$以上で$\\psi(x) \\ge mx$となるから

$$
(s - 1)\\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right) \\ge m s(s - 1)\\int_{X_1}^\\infty \\frac{dx}{x^s} = m s X_1^{1-s} \\xrightarrow{s \\to 1+} m
$$

となり、$1 \\ge m$、ゆえに$\\liminf_{x \\to \\infty}\\frac{\\psi(x)}{x} \\le 1$を得る。

最後に$\\frac{\\pi(x)}{x / \\log x}$への翻訳を確かめよう。<!--ref:prime-map#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref--> (1)の第1式より、$x \\ge 2$で

$$
\\frac{\\pi(x)}{x / \\log x} - \\frac{\\vartheta(x)}{x} = \\frac{1}{x}\\int_2^x \\frac{\\pi(t)}{t}\\,dt
$$

である。<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->より、ある定数$C_1 > 0$が存在してすべての$t \\ge 2$で$\\pi(t) \\le C_1\\frac{t}{\\log t}$が成り立つ。$x \\ge 4$（よって$2 \\le \\sqrt{x} \\le x$）とし、積分を$[2, \\sqrt{x}]$と$[\\sqrt{x}, x]$に分けると、

$$
\\begin{aligned}
0 \\le \\frac{1}{x}\\int_2^x \\frac{\\pi(t)}{t}\\,dt
&\\le \\frac{1}{x}\\int_2^{\\sqrt{x}} \\frac{C_1}{\\log 2}\\,dt + \\frac{1}{x}\\int_{\\sqrt{x}}^x \\frac{C_1}{\\log\\sqrt{x}}\\,dt \\\\
&\\le \\frac{C_1}{(\\log 2)\\sqrt{x}} + \\frac{2C_1}{\\log x}
\\end{aligned}
$$

が得られる（第1項では$t \\ge 2$より$\\log t \\ge \\log 2$かつ区間長$\\sqrt{x} - 2 \\le \\sqrt{x}$を、第2項では$t \\ge \\sqrt{x}$より$\\log t \\ge \\frac{1}{2}\\log x$かつ区間長$x - \\sqrt{x} \\le x$を用いた）。右辺は$x \\to \\infty$で$0$に収束するため$\\lim_{x\\to\\infty}\\frac{1}{x}\\int_2^x \\frac{\\pi(t)}{t}\\,dt = 0$である。また<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)より$0 \\le \\frac{\\psi(x) - \\vartheta(x)}{x} \\le \\frac{\\log x}{\\sqrt{x}} \\xrightarrow{x \\to \\infty} 0$である。よって$\\lim_{x\\to\\infty}\\left(\\frac{\\psi(x)}{x} - \\frac{\\pi(x)}{x/\\log x}\\right) = 0$が成り立ち、$\\frac{\\pi(x)}{x/\\log x}$の上極限と下極限は$\\frac{\\psi(x)}{x}$のそれらに一致する。$\\blacksquare$

ここまで来て、私たちはついに**実軸上だけで扱ってきた方法の縁**に立った。これ以上先へ進むには、なぜ実数$s$のままでは次の一歩が踏み出しにくいのかをはっきりと理解しておく必要がある。

まず<!--ref:zeta-wall#thm-5-4|定理 {n}.4-->[定理 5.4](#thm-5-4)<!--/ref-->がどんな意味の極限だったかを、<!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](#thm-5-2)<!--/ref--> (2)の積分で覗いてみよう。両辺に$\\frac{s - 1}{s}$を掛けて$x = e^u$（$u = \\log x \\ge 0,\\ x^{-s-1}\\,dx = e^{-su}\\,du$）と置換すると、すべての$s > 1$に対して

$$
\\frac{s - 1}{s}\\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right) = \\int_0^\\infty \\frac{\\psi(e^u)}{e^u}\\,(s - 1)e^{-(s - 1)u}\\,du
$$

と表せる。重み$w_s(u) := (s - 1)e^{-(s - 1)u}$は$u \\ge 0$で正かつ積分$\\int_0^\\infty w_s(u)\\,du = 1$を持つから、<!--ref:zeta-wall#thm-5-4|定理 {n}.4-->[定理 5.4](#thm-5-4)<!--/ref--> (1)は「$\\frac{\\psi(e^u)}{e^u}$を指数重み$(s - 1)e^{-(s - 1)u}$で平均した値が$s \\to 1+$で$1$に近づく」ことを意味している。

しかし平均が$1$に近づくだけでは、関数自身も$1$に収束するとは言えない。試しに$h(u) := 1 + \\sin u$（$u \\ge 0$）という振動する関数で同じ平均を計算してみよう。$a := s - 1 > 0$とおくと、$\\lvert e^{-au}\\sin u\\rvert \\le e^{-au}$および$\\lvert e^{-au}\\cos u\\rvert \\le e^{-au}$かつ$\\int_0^\\infty e^{-au}\\,du = \\frac{1}{a} < \\infty$であるから、広義積分

$$
\\begin{aligned}
I &:= \\int_0^\\infty e^{-au}\\sin u\\,du, \\\\
J &:= \\int_0^\\infty e^{-au}\\cos u\\,du
\\end{aligned}
$$

はともに絶対収束する。任意の$U > 0$に対して区間$[0, U]$でそれぞれ部分積分を行うと、$(\\cos u)' = -\\sin u$および$(\\sin u)' = \\cos u$より

$$
\\begin{aligned}
\\int_0^U e^{-au}\\sin u\\,du
&= \\bigl[-e^{-au}\\cos u\\bigr]_0^U - a\\int_0^U e^{-au}\\cos u\\,du \\\\
&= 1 - e^{-aU}\\cos U - a\\int_0^U e^{-au}\\cos u\\,du, \\\\
\\int_0^U e^{-au}\\cos u\\,du
&= \\bigl[e^{-au}\\sin u\\bigr]_0^U + a\\int_0^U e^{-au}\\sin u\\,du \\\\
&= e^{-aU}\\sin U + a\\int_0^U e^{-au}\\sin u\\,du
\\end{aligned}
$$

となる。下端$u = 0$では$-e^0\\cos 0 = -1$から$1$が出現し、$e^0\\sin 0 = 0$は消える。一方、上端$U \\to \\infty$では$a > 0$より$\\lvert e^{-aU}\\cos U\\rvert \\le e^{-aU} \\to 0$かつ$\\lvert e^{-aU}\\sin U\\rvert \\le e^{-aU} \\to 0$であるから、$U \\to \\infty$の極限をとれば関係式$I = 1 - aJ$および$J = aI$が得られる。$J = aI$を第1式へ代入すると$(1 + a^2)I = 1$より$I = \\frac{1}{a^2 + 1}$となる。ここで積分$I = \\frac{1}{a^2 + 1}$自体は$a \\to 0+$で$1$へ近づき$0$にはならないが、平均重み$a e^{-au}$の係数$a$を掛けて初めて振動項の寄与$aI = \\frac{a}{a^2 + 1}$が$a \\to 0+$で$0$へ近づき、

$$
\\int_0^\\infty (1 + \\sin u)\\,a e^{-au}\\,du = 1 + aI = 1 + \\frac{a}{a^2 + 1} \\xrightarrow{a \\to 0+} 1 \\qquad (s \\to 1+)
$$

となる。平均は$1$に近づくのに、比$\\frac{\\psi(e^u)}{e^u}$の位置に置いた$h(u) = 1 + \\sin u$自身は$0$と$2$の間をいつまでも振動し続ける。ここで実際の素数階段で単調非減少なのは分子の$\\psi(e^u)$であって比較対象の比$\\frac{\\psi(e^u)}{e^u}$ではない（$h(u) = 1 + \\sin u$では対応する分子$e^u h(u)$も単調にならないが、比を$1 + \\frac{1}{3}\\sin u$に取り直せば分子$e^u(1 + \\frac{1}{3}\\sin u)$の導関数は$e^u(1 + \\frac{1}{3}\\sin u + \\frac{1}{3}\\cos u) \\ge \\frac{1}{3}e^u > 0$となって単調増加であるにもかかわらず、平均は$1 + \\frac{a}{3(a^2+1)} \\to 1$となり比は振動し続ける）。すなわち「$s \\to 1+$での平均極限だけからは比$\\frac{\\psi(e^u)}{e^u}$自身の振動を排除できない」という推論の限界がここから一目で分かる。こうして実軸上の解析には、次の**2つの大きな壁**が残る。

1. **「揺らぎ（波）」を直接分析しにくい壁**

   <!--ref:zeta-wall#thm-5-4|定理 {n}.4-->[定理 5.4](#thm-5-4)<!--/ref-->が示したのは「$\\psi(x)/x$が極限を持つならば$1$に限る」という片道（アーベル型）の制約にすぎず、上の指数平均の極限だけから$\\psi(x)/x$の点ごとの収束は言えない。実数$s > 1$全体での値から$\\psi(x)$の情報が完全に失われるわけではないものの、固定した実数$s > 1$に対する重み$n^{-s}$は$n$について、積分核$x^{-s-1}$は$x$についていずれも正の単調減少関数であるため、$\\psi(x)$の主項$x$に対する誤差$\\psi(x) - x$の細かい増減を周波数ごとに分解して取り出すには向いていない。振動する誤差を正面から解析するには、次に見る複素変数の振動因子$n^{-it}$が極めて便利な道具となる。
2. **分断された実軸$s = 1$と「滑らかな延長」の一意性の欠如**

   <!--ref:zeta-wall#thm-5-3|定理 {n}.3-->[定理 5.3](#thm-5-3)<!--/ref-->では巧みな引き算によって$s \\in (0, 1)$へ式を伸ばすことができたが、1次元の実数直線の上では、極を持つ点$s = 1$が領域を$(0, 1)$と$(1, \\infty)$へ完全に分断している。さらに、極の主部$\\frac{1}{s - 1}$を引いた残り$\\zeta(s) - \\frac{1}{s - 1}$について考えても、実関数としての滑らかさ（$C^\\infty$級であること）だけを課したのでは延長の一意性は保証されない<!--mn:mn-5-3-->。各点で収束べき級数に展開できる「実解析的」な関数とは異なり、$C^\\infty$級関数には$s \\ge 1$で恒等的に$0$でありながら$s < 1$で$0$以外の値をとるものがいくらでも存在するため、$s > 1$での値だけからは$s < 1$側での滑らかな延長先をただ1通りに縛れないのである。

::: margin mn-5-3 | 実解析との対比 | 実関数としての滑らかさ（$C^\\infty$級であること）だけを課したのでは延長の一意性は保証されない
たとえば$s < 1$で$e^{-1/(1-s)^2}$、$s \\ge 1$で$0$と定義した実関数は、$s < 1$側の各階導関数が$\\frac{1}{1 - s}$の多項式と$e^{-1/(1-s)^2}$の積となり$s \\to 1-$ですべて$0$に収束するため、継ぎ目$s = 1$でも滑らかに繋がり、実数全体で何度でも微分可能（$C^\\infty$級）でありながら$s \\ge 1$では恒等的に$0$です。もし主部$\\frac{1}{s - 1}$を引いた残りを$s = 1$で値$\\gamma_{\\mathrm{E}}$として$s > 0$上へ滑らかに延長できたとしても、この関数を足せば$s > 1$側を少しも変えずに$s < 1$側だけを滑らかに書き換えることができます（各点でべき級数展開できる実解析的関数に制限すればこうした書き換えは防げますが、$C^\\infty$級という条件だけでは防げません）。

ところが複素解析（<!--ch:complex-powers..identity-continuation-->[第6章](./ch06-holomorphic-and-complex-powers.md)〜[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->）に進むと、連結な開集合の**すべての点**で複素微分可能（正則）であることを課すだけで自動的に局所べき級数展開が可能になり、このような勝手な貼り合わせは一切不可能になります。
:::

しかし、変数$s$を実軸から**複素数$s = \\sigma + it\\ (\\sigma, t \\in \\mathbb{R})$の2次元平面**へ解き放った瞬間、これら2つの壁に対応する課題がはっきりと切り分けられる。

- **一意な延長のために正則性を築く（第II部〜第III部：<!--ch:complex-powers..functional-equation-->[第6章](./ch06-holomorphic-and-complex-powers.md)〜[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->）**

  2次元の複素平面では、$s = 1$は領域を分断する壁ではなく「ぐるりと回り込んで反対側へ渡れるたった1つの点」であり、$\\mathbb{C} \\setminus \\{1\\}$は連結な開集合になる。そして連結な開集合の全点で複素微分可能な関数（正則関数）には、小さな領域で値が決まれば延長先が存在する限りただ1通りにしか定まらないという驚異の剛性（**一致の定理**）が備わっている。まず<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->で右半平面$\\operatorname{Re}(s) > 0$への延長と一意性を示し、さらに<!--ch:continuation..functional-equation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)〜[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->でハンケル積分表示によって$\\zeta(s)$の$\\mathbb{C} \\setminus \\{1\\}$への正則な延長（$s = 1$では$1$位の極）を具体的に構成する。こうして定まった大域的な$\\zeta(s)$の上に、**完璧な鏡像対称性（関数等式）**が姿を現す。
- **波を取り出して零点と誤差を結ぶ（<!--ch:complex-powers-->[第6章](./ch06-holomorphic-and-complex-powers.md)<!--/ch-->および第IV部〜第V部：<!--ch:fourier..riemann-prime-formula-->[第20章](./ch20-fourier-transform-and-inversion.md)〜[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->）**

  $s = \\sigma + it$に対して$n^{-s}$を計算すると、

  $$
  \\begin{aligned}
  n^{-s} = n^{-\\sigma - it}
  &= n^{-\\sigma} e^{-it\\log n} \\\\
  &= n^{-\\sigma}\\bigl(\\cos(t\\log n) - i\\sin(t\\log n)\\bigr)
  \\end{aligned}
  $$

  のように虚部$t$が**対数軸上の回転（波）**を生み出す。この振動因子を<!--ch:complex-powers-->[第6章](./ch06-holomorphic-and-complex-powers.md)<!--/ch-->で厳密に定義し、第IV部のフーリエ・メリン反転（<!--ch:fourier..mellin-->[第20章](./ch20-fourier-transform-and-inversion.md)〜[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->）と、第IV部末から第V部にまたがる明示公式（<!--ch:weil-explicit-formula..riemann-prime-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)〜[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->）へ進むことで、$\\psi(x)$の階段から零点に対応する固有振動のスペクトルを明示的に切り出せるようになる。また<!--ref:zeta-wall#thm-5-3|定理 {n}.3-->[定理 5.3](#thm-5-3)<!--/ref--> (3)で確かめた「実軸の$(0, 1)$には$\\zeta(s)$の零点が1つもない」という事実は、素数の秘密を握る非自明零点たちがすべて**実軸から離れた虚数の海**に浮かんでいることを、すでに静かに予告している。

ここで<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->で立てた$x + x^{3/4}$の例へ戻ってみよう。$x + x^{3/4}$を$x$で割った比は$1$に近づくから、<!--ref:zeta-wall#thm-5-4|定理 {n}.4-->[定理 5.4](#thm-5-4)<!--/ref-->と同じ平均極限では見分けがつかない。しかし差$x^{3/4}$を<!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](#thm-5-2)<!--/ref--> (2)の積分に差し込むと、実数$s > \\frac{3}{4}$で$s\\int_1^\\infty x^{3/4 - s - 1}\\,dx = \\frac{s}{s - 3/4}$となり、境界の$s = \\frac{3}{4} > \\frac{1}{2}$自体では$\\frac{3}{4}\\int_1^X x^{-1}\\,dx = \\frac{3}{4}\\log X \\to +\\infty\\ (X \\to \\infty)$と対数発散して、特異点の位置$s = \\frac{3}{4}$に差の指数がそのまま露呈する。では実際の素数階段$\\psi(x)$では、複素平面へ延ばした左辺$-\\frac{\\zeta'(s)}{\\zeta(s)} - \\frac{s}{s - 1}$が開半平面$\\operatorname{Re}(s) > \\frac{1}{2}$に極を持つのか、それとも極が一つもないと言えるのか——それを見極めるため、ここで**第I部「数えるものを選ぶ」**を閉じ、<!--ch:complex-powers-->[第6章](./ch06-holomorphic-and-complex-powers.md)<!--/ch-->から始まる**第II部「複素関数の零点を読む」**へ漕ぎ出そう。

---

<a id="sec-5-5"></a>
## §5.5 演習問題

---

<a id="col-05-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ディリクレ（1837年）の極限法とチェビシェフ（1848年）の問い
#### 1. 「$s \\to 1+$の無限大」を素数分布の探知機に変えたディリクレ（1837年）

オイラー積から100年が過ぎた1837年、ドイツの数学者**ペーター・グスタフ・ディリクレ**（Peter Gustav Lejeune Dirichlet）は、初項となる自然数$a$と公差となる正の整数$q$が互いに素な算術級数$a, a+q, a+2q, \\dots$の中に無数の素数が存在することを証明した記念碑的論文（[\`[Dir1837]\`](../references/bibliography.md#bib-dir1837)）を発表した。

この論文でディリクレが取った戦略は、実数変数$s > 1$の$L$級数の対数$\\log L(s, \\chi)$を$s \\to 1+$へと近づける「$s \\to 1+$の極限法」であった。法$q$の主指標を$\\chi_0$とおくと、現代の記法では$L(s, \\chi_0) = \\zeta(s)\\prod_{p \\mid q}(1 - p^{-s})$と表される。$s \\to 1+$では$\\zeta(s)$が$\\frac{1}{s-1}$の大きさで発散し、有限積$\\prod_{p \\mid q}(1 - p^{-s})$は正の定数$\\prod_{p \\mid q}(1 - p^{-1})$に収束するので、主指標に対応する対数は$\\log L(s, \\chi_0) = \\log\\frac{1}{s-1} + O_q(1)$となって$+\\infty$へ発散する。一方、非主指標$\\chi$については$s > 1$でオイラー積から連続に選んだ対数の枝$\\log L(s, \\chi)$を考えると、$L(s, \\chi)$が$s = 1$で有限値に収束し、しかも**非零**（$L(1, \\chi) \\ne 0$）であれば$s \\to 1+$で$\\log L(s, \\chi)$は有界に留まる（もし$L(1, \\chi) = 0$なら対数が発散して主指標の$\\log\\frac{1}{s-1}$と打ち消し合いかねないため、非主指標での$L(1, \\chi) \\ne 0$を示すことこそが証明の核心となった）。<!--ref:zeta-euler#col-04-01|第{n}章の章末余白コラム-->[第4章の章末余白コラム](./ch04-zeta-and-euler-product.md#col-04-01)<!--/ref-->で見たように、オイラー自身は18世紀の無限級数計算によってオイラー積と調和級数の発散から素数全体の逆数和の発散を見抜いた（その論法を$s \\to 1+$の極限として現代的に再構成したものが<!--ref:zeta-euler#cor-4-1|第{n}章 系 {n}.1-->[第4章 系 4.1](./ch04-zeta-and-euler-product.md#cor-4-1)<!--/ref--> (3)である）。ディリクレはその発想を実変数$s \\to 1+$の厳密な極限操作と指標$\\chi$に結びつけることで、現代の解析的整数論すべての雛形を作り上げたのである（このディリクレの定理は<!--ch:primes-in-progressions-->[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->で完全証明する）。

#### 2. チェビシェフの1848年論文が示した「実軸解析の到達点と限界」

その11年後の1848年、チェビシェフは第1論文（[\`[Che1850]\`](../references/bibliography.md#bib-che1850)）において、実数$s > 1$のゼータ級数およびその導関数の$s \\to 1+$での挙動を調べることで、「もし$\\frac{\\pi(x)}{x/\\log x}$に極限があるなら$1$に限る」という結果を含む一連の評価を導いた。本節の<!--ref:zeta-wall#thm-5-4|定理 {n}.4-->[定理 5.4](#thm-5-4)<!--/ref-->は、その原論文の結果の一つを現代の記法と積分表示の方法で再構成して示したものである。

もっとも、ここで見えた制約は、実変数だけでは素数定理を原理的に証明できないというものではなく、あくまで本節で用いた実軸上$s \\to 1+$の平均極限のみからは極限の存在や誤差の振動までを導けない、という点にある。1848年の第1論文と1850年の第2論文（[\`[Che1852]\`](../references/bibliography.md#bib-che1852)）によって実軸上の解析的・初等的評価が大きく押し進められたあと、1859年にリーマンが複素平面へ踏み出したことで、ゼータ関数の零点と素数誤差の振動を直接結びつける道筋が開かれた。本書が次章から複素平面を舞台に取るのも、まさにその道筋を辿るためである。
:::
`,r=`# 第<!--chnum:zeta-wall-->5<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->、<!--ref:arithmetic-abel#sec-2-1|{label}-->[第2章](../chapters/ch02-arithmetic-and-abel-summation.md#sec-2-1)<!--/ref-->、<!--ref:prime-map#sec-3-1|{label}-->[第3章](../chapters/ch03-chebyshev-and-prime-error.md#sec-3-1)<!--/ref-->、<!--ref:zeta-euler#sec-4-1|{label}-->[第4章](../chapters/ch04-zeta-and-euler-product.md#sec-4-1)<!--/ref-->、および<!--ref:zeta-wall#sec-5-1|{label}（§{n}.1〜§{n}.4）-->[第5章（§5.1〜§5.4）](../chapters/ch05-log-derivative-and-real-wall.md#sec-5-1)<!--/ref-->で導入した定義・補題・命題・定理と大学初年次の微分積分学のみを用いて解くことができる。

---

<a id="exr-5-1"></a>
### 問題 5.1（計算・証明｜★★☆）
実数$s > 0$に対して、交代級数

$$
S_-(s) := \\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n^s} = 1 - \\frac{1}{2^s} + \\frac{1}{3^s} - \\frac{1}{4^s} + \\cdots
$$

とその部分和関数$B(x) := \\sum_{1 \\le n \\le x} (-1)^{n-1}\\ (x \\in \\mathbb{R})$を考え、<!--ref:zeta-wall#thm-5-3|定理 {n}.3-->[定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->の$(0, 1)$への延長を別の角度から検証せよ。

1. すべての$x \\ge 0$に対して$B(x) \\in \\{0, 1\\}$であることを確かめ、<!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref--> (1)により、**すべての実数$s > 0$**に対して$S_-(s)$が収束し、$S_-(s) = s \\int_1^\\infty \\frac{B(x)}{x^{s+1}}\\,dx > 0$が成り立つことを示せ。
2. 任意の実数$x \\ge 0$に対して$B(x) = \\lfloor x\\rfloor - 2\\left\\lfloor \\frac{x}{2}\\right\\rfloor = 2\\left\\{\\frac{x}{2}\\right\\} - \\{x\\}$が成り立つことを示せ。これと変数変換$x = 2u$を用いて、<!--ref:zeta-wall#thm-5-3|定理 {n}.3-->[定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->で定めた延長$\\zeta(s) = \\frac{s}{s-1} - s\\int_1^\\infty \\frac{\\{x\\}}{x^{s+1}}\\,dx$が**すべての$s > 0\\ (s \\ne 1)$**において

   $$
   (1 - 2^{1-s})\\zeta(s) = S_-(s)
   $$

   を満たすことを直接証明せよ。
3. (2)と<!--ref:zeta-wall#thm-5-3|定理 {n}.3-->[定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)から極限$s \\to 1$をとることで$\\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n} = \\log 2$を導け。また(1), (2)から$s \\in (0, 1)$での$\\zeta(s) < 0$（<!--ref:zeta-wall#thm-5-3|定理 {n}.3-->[定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (3)）が直ちに再確認できることを確かめよ。

::: details ヒント
1. $B(x)$は$\\lfloor x\\rfloor$が奇数のとき$1$、偶数のとき$0$をとる。$S_-(s) > 0$は区間$[1, 2)$で$B(x) = 1$であることから従う。
2. $\\int_1^\\infty \\frac{2\\{x/2\\}}{x^{s+1}}\\,dx$で$x = 2u$と置換すると$2^{1-s}\\int_{1/2}^\\infty \\frac{\\{u\\}}{u^{s+1}}\\,du$となる。区間$[1/2, 1)$上では$\\{u\\} = u$であることに注意して$\\int_{1/2}^1 u^{-s}\\,du$を書き出す。
3. $s \\to 1$では$1 - 2^{1-s} = 1 - e^{-(s-1)\\log 2} = (s - 1)\\log 2 + O\\bigl((s - 1)^2\\bigr)$を用いる。さらに$S_-(s)$の$s = 1$での連続性を示すには、部分和分$\\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n^s} = s\\int_1^\\infty \\frac{B(x)}{x^{s+1}}\\,dx$に対して<!--ref:zeta-wall#thm-5-3|定理 {n}.3-->[定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)と同様の平均値の定理評価を行う。
:::

::: details 解答
1. $N := \\lfloor x\\rfloor \\ge 0$とおくと、$B(x) = \\sum_{n=1}^N (-1)^{n-1}$であるから、$N$が偶数のとき$B(x) = 0$、奇数のとき$B(x) = 1$である。よってすべての$x \\ge 0$で$B(x) \\in \\{0, 1\\}$かつ$B(x) = O(x^0)$であり、<!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref--> (1)（$\\sigma = 0$）よりすべての実数$s > 0$で$S_-(s)$は収束し、

   $$
   S_-(s) = s \\int_1^\\infty \\frac{B(x)}{x^{s+1}}\\,dx
   $$

   となる。区間$[1, 2)$で$B(x) = 1$、他でも$B(x) \\ge 0$ゆえ、

   $$
   S_-(s) \\ge s \\int_1^2 \\frac{1}{x^{s+1}}\\,dx = 1 - 2^{-s} > 0
   $$

   である。
2. $\\lfloor x\\rfloor = 2k + r\\ (k \\in \\mathbb{Z}_{\\ge 0},\\ r \\in \\{0, 1\\})$とおくと、$k + \\frac{r}{2} \\le \\frac{x}{2} < k + \\frac{r+1}{2} \\le k + 1$より$\\lfloor x/2\\rfloor = k$ゆえ、$\\lfloor x\\rfloor - 2\\lfloor x/2\\rfloor = r = B(x)$である。さらに$\\lfloor u\\rfloor = u - \\{u\\}$より

   $$
   B(x) = (x - \\{x\\}) - 2\\left(\\frac{x}{2} - \\left\\{\\frac{x}{2}\\right\\}\\right) = 2\\left\\{\\frac{x}{2}\\right\\} - \\{x\\}
   $$

   を得る。$0 \\le \\{u\\} < 1$より各項の積分は$s > 0$で絶対収束するため、(1)より

   $$
   S_-(s) = 2s \\int_1^\\infty \\frac{\\{x/2\\}}{x^{s+1}}\\,dx - s \\int_1^\\infty \\frac{\\{x\\}}{x^{s+1}}\\,dx
   $$

   と分解でき、第1項で$x = 2u$と置換すると$2^{1-s} s \\int_{1/2}^\\infty \\frac{\\{u\\}}{u^{s+1}}\\,du$となる。$u \\in [\\frac{1}{2}, 1)$では$\\{u\\} = u$ゆえ、$s \\ne 1$で

   $$
   \\begin{aligned}
   \\int_{1/2}^1 \\frac{\\{u\\}}{u^{s+1}}\\,du
   &= \\int_{1/2}^1 u^{-s}\\,du = \\left[\\frac{u^{1-s}}{1 - s}\\right]_{1/2}^1 \\\\
   &= \\frac{1 - 2^{s-1}}{1 - s} = \\frac{2^{s-1} - 1}{s - 1}
   \\end{aligned}
   $$

   である。$I(s) = \\int_1^\\infty \\frac{\\{u\\}}{u^{s+1}}\\,du$（<!--ref:zeta-wall#thm-5-3|定理 {n}.3-->[定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (1)）を用いると、

   $$
   \\begin{aligned}
   S_-(s)
   &= 2^{1-s} s \\left(\\frac{2^{s-1} - 1}{s - 1} + I(s)\\right) - s I(s) \\\\
   &= \\frac{s(1 - 2^{1-s})}{s - 1} - (1 - 2^{1-s}) s I(s) \\\\
   &= (1 - 2^{1-s})\\left(\\frac{s}{s - 1} - s I(s)\\right) \\\\
   &= (1 - 2^{1-s})\\zeta(s)
   \\end{aligned}
   $$

   が証明された。
3. $s \\in [\\frac{1}{2}, \\frac{3}{2}]$に対し、<!--ref:zeta-wall#thm-5-3|定理 {n}.3-->[定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)の証明と同様に平均値の定理から$\\lvert x^{-s-1} - x^{-2}\\rvert \\le \\lvert s - 1\\rvert (\\log x)x^{-3/2}\\ (x \\ge 1)$が成り立つ。$0 \\le B(x) \\le 1$より

   $$
   \\begin{aligned}
   \\left\\lvert \\int_1^\\infty \\frac{B(x)}{x^{s+1}}\\,dx - \\int_1^\\infty \\frac{B(x)}{x^2}\\,dx\\right\\rvert
   &\\le \\lvert s - 1\\rvert \\int_1^\\infty \\frac{\\log x}{x^{3/2}}\\,dx \\\\
   &= 4\\lvert s - 1\\rvert
   \\end{aligned}
   $$

   ゆえ$S_-(s)$は$s = 1$で連続であり、$\\lim_{s \\to 1} S_-(s) = S_-(1) = \\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n}$である。一方、$f(t) = e^{-t\\log 2}$の$f'(0) = -\\log 2$より$\\lim_{s \\to 1}\\frac{1 - 2^{1-s}}{s - 1} = \\log 2$であり、<!--ref:zeta-wall#thm-5-3|定理 {n}.3-->[定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)の$\\lim_{s \\to 1}(s - 1)\\zeta(s) = 1$と(2)より、

   $$
   \\begin{aligned}
   \\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n}
   &= S_-(1) = \\lim_{s \\to 1} \\frac{1 - 2^{1-s}}{s - 1}\\cdot (s - 1)\\zeta(s) \\\\
   &= (\\log 2)\\cdot 1 = \\log 2
   \\end{aligned}
   $$

   を得る。また$0 < s < 1$では$1 - 2^{1-s} < 0$かつ(1)より$S_-(s) > 0$ゆえ、(2)から$\\zeta(s) = \\frac{S_-(s)}{1 - 2^{1-s}} < 0$が直ちに再確認できる。$\\blacksquare$
:::

---

<a id="exr-5-2"></a>
### 問題 5.2（証明｜★★★）
実数$x \\ge 1$に対して、$x$以下の無平方な自然数の個数$Q(x) := \\sum_{1 \\le n \\le x} \\lvert \\mu(n)\\rvert$について、次を証明せよ。

1. 任意の自然数$n \\in \\mathbb{N}$に対して、次の恒等式が成り立つことを示せ：

   $$
   \\lvert \\mu(n)\\rvert = \\sum_{d^2 \\mid n} \\mu(d).
   $$

   （和は$d^2$が$n$を割り切るようなすべての正の整数$d \\in \\mathbb{N}$を走る。）
2. 和の順序を入れ替えることと$\\sum_{d=1}^\\infty \\frac{\\mu(d)}{d^2} = \\frac{6}{\\pi^2}$を用いて、すべての実数$x \\ge 1$に対して

   $$
   \\sum_{1 \\le n \\le x} \\lvert \\mu(n)\\rvert = \\frac{6}{\\pi^2} x + O\\bigl(\\sqrt{x}\\bigr)
   $$

   が成り立つことを証明せよ。すなわち、無平方な自然数が全体に占める割合（自然密度）は$\\frac{6}{\\pi^2}$である。

::: details ヒント
1. <!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->を用いて$n = m^2 k$（$k$は無平方な自然数、$m \\in \\mathbb{N}$）と一意に表し、条件「$d^2 \\mid n$」が「$d \\mid m$」と同値であることを示して<!--ref:arithmetic-abel#prop-2-1|第{n}章 命題 {n}.1-->[第2章 命題 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref--> (2)を適用する。
2. $Q(x) = \\sum_{1 \\le d \\le \\sqrt{x}} \\mu(d)\\left\\lfloor \\frac{x}{d^2}\\right\\rfloor$において$\\left\\lfloor \\frac{x}{d^2}\\right\\rfloor = \\frac{x}{d^2} - \\left\\{\\frac{x}{d^2}\\right\\}$と分け、$\\sum_{1 \\le d \\le \\sqrt{x}} 1 \\le \\sqrt{x}$および<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](../chapters/ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1)による尾部和$\\sum_{d > \\sqrt{x}} d^{-2}$を評価する。
:::

::: details 解答
1. 任意の$n \\in \\mathbb{N}$を<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->により素因数分解し、各素数$p$の指数を$\\nu_p(n) = 2a_p + b_p$（$a_p \\in \\mathbb{Z}_{\\ge 0},\\ b_p \\in \\{0, 1\\}$）と分けて$m := \\prod_p p^{a_p},\\ k := \\prod_p p^{b_p}$とおくと$n = m^2 k$（$k$は無平方）となる。任意の$d \\in \\mathbb{N}$に対し、$2\\nu_p(d)$が偶数かつ$b_p \\in \\{0, 1\\}$ゆえ各素数$p$ごとに$2\\nu_p(d) \\le 2a_p + b_p \\iff \\nu_p(d) \\le a_p$であるから、素因数分解の一意性より$d^2 \\mid n \\iff d \\mid m$を得る。また$n$自身が無平方であることと$m = 1$は同値ゆえ、<!--ref:arithmetic-abel#prop-2-1|第{n}章 命題 {n}.1-->[第2章 命題 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref--> (2)より

   $$
   \\sum_{d^2 \\mid n} \\mu(d) = \\sum_{d \\mid m} \\mu(d) = \\delta_1(m) = \\begin{cases} 1 & (m = 1), \\\\ 0 & (m > 1) \\end{cases}
   $$

   となり、$\\lvert \\mu(n)\\rvert$に一致する。
2. $x \\ge 1$とする。(1)を$1 \\le n \\le x$で足し合わせて和の順序を入れ替えると、各$1 \\le d \\le \\sqrt{x}$に対し$1 \\le n \\le x$中の$d^2$の倍数は$\\left\\lfloor \\frac{x}{d^2}\\right\\rfloor$個なので、

   $$
   Q(x) = \\sum_{1 \\le n \\le x} \\sum_{d^2 \\mid n} \\mu(d) = \\sum_{1 \\le d \\le \\sqrt{x}} \\mu(d) \\left\\lfloor \\frac{x}{d^2}\\right\\rfloor
   $$

   となる。ここで$\\left\\lfloor \\frac{x}{d^2}\\right\\rfloor = \\frac{x}{d^2} - \\left\\{\\frac{x}{d^2}\\right\\}$と分解し、さらに有限和を無限和と尾部の差に書き換えると、<!--ref:zeta-wall#thm-5-1|定理 {n}.1-->[定理 5.1](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref--> (1)および<!--ref:zeta-euler#thm-4-4|第{n}章 定理 {n}.4-->[第4章 定理 4.4](../chapters/ch04-zeta-and-euler-product.md#thm-4-4)<!--/ref-->より$\\sum_{d=1}^\\infty \\frac{\\mu(d)}{d^2} = \\frac{1}{\\zeta(2)} = \\frac{6}{\\pi^2}$であるから、

   $$
   \\begin{aligned}
   Q(x)
   &= x\\sum_{d=1}^\\infty \\frac{\\mu(d)}{d^2} - x\\sum_{d > \\sqrt{x}} \\frac{\\mu(d)}{d^2} - \\sum_{1 \\le d \\le \\sqrt{x}} \\mu(d)\\left\\{\\frac{x}{d^2}\\right\\} \\\\
   &= \\frac{6}{\\pi^2}x + E_Q(x)
   \\end{aligned}
   $$

   と表せる。第2の誤差和は$\\lvert \\mu(d)\\rvert \\le 1$と$0 \\le \\{x/d^2\\} < 1$より

   $$
   \\left\\lvert \\sum_{1 \\le d \\le \\sqrt{x}} \\mu(d)\\left\\{\\frac{x}{d^2}\\right\\} \\right\\rvert \\le \\sum_{1 \\le d \\le \\sqrt{x}} 1 = \\lfloor \\sqrt{x}\\rfloor \\le \\sqrt{x}
   $$

   と抑えられる。第1の尾部和は$N := \\lfloor \\sqrt{x}\\rfloor + 1 > \\sqrt{x}$とおき<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](../chapters/ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1)（$s = 2$）を適用すると

   $$
   \\begin{aligned}
   x\\left\\lvert \\sum_{d > \\sqrt{x}} \\frac{\\mu(d)}{d^2}\\right\\rvert
   &\\le x\\sum_{d = N}^\\infty \\frac{1}{d^2} \\le x\\left(\\frac{1}{N^2} + \\frac{1}{N}\\right) \\\\
   &\\le x\\left(\\frac{1}{x} + \\frac{1}{\\sqrt{x}}\\right) = 1 + \\sqrt{x} \\le 2\\sqrt{x}
   \\end{aligned}
   $$

   となる（$x \\ge 1$より$1 \\le \\sqrt{x}$）。よって$\\lvert E_Q(x)\\rvert \\le 3\\sqrt{x}$、すなわちすべての$x \\ge 1$で$Q(x) = \\frac{6}{\\pi^2}x + O(\\sqrt{x})$が成り立ち、特に$\\lim_{x \\to \\infty}\\frac{Q(x)}{x} = \\frac{6}{\\pi^2}$を得る。$\\blacksquare$
:::

---

<a id="exr-5-3"></a>
### 問題 5.3（計算・証明｜★★☆）
対数微分$\\frac{\\zeta'(s)}{\\zeta(s)}$を微分した関数$\\left(\\frac{\\zeta'(s)}{\\zeta(s)}\\right)'$の級数表示と$s \\to 1+$での発散の主部を決定せよ。

1. <!--ref:zeta-euler#thm-4-2|第{n}章 定理 {n}.2-->[第4章 定理 4.2](../chapters/ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref--> (1)と<!--ref:zeta-wall#thm-5-1|定理 {n}.1-->[定理 5.1](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref--> (2)を用いて、すべての実数$s > 1$に対して
   $$
   \\left(\\frac{\\zeta'(s)}{\\zeta(s)}\\right)' = \\sum_{n=1}^\\infty \\frac{\\Lambda(n)\\log n}{n^s}
   $$
   が成り立つことを示せ。
2. $L_2(x) := \\sum_{1 \\le n \\le x} (\\log n)^2$に<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (2)（$a_n = 1,\\ f(t) = (\\log t)^2$）を適用して得られる漸近評価と<!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref--> (1)を用いて、$s \\to 1+$のとき
   $$
   \\zeta''(s) = \\frac{2}{(s - 1)^3} + O(1)
   $$
   が成り立つことを示し、これと<!--ref:zeta-wall#thm-5-3|定理 {n}.3-->[定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->・<!--ref:zeta-wall#thm-5-4|定理 {n}.4-->[定理 5.4](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-4)<!--/ref-->を商の微分法に組み合わせることで、$s \\to 1+$において
   $$
   \\left(\\frac{\\zeta'(s)}{\\zeta(s)}\\right)' = \\frac{1}{(s - 1)^2} + O(1)
   $$
   が成り立つことを証明せよ。

::: details ヒント
1. $-\\frac{\\zeta'(s)}{\\zeta(s)} = \\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^s}$は$s > 1$で絶対収束するため、<!--ref:zeta-euler#thm-4-2|第{n}章 定理 {n}.2-->[第4章 定理 4.2](../chapters/ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref--> (1)により項別微分できます。
2. $L_2(x) = \\sum_{1 \\le n \\le x}(\\log n)^2$は$f(t) = (\\log t)^2$に対するアーベルの部分和分（$m_0 = 1$）により$L_2(x) = x(\\log x)^2 - 2x\\log x + 2x + O\\bigl((\\log(x+1))^2\\bigr)$となります。これを$\\zeta''(s) = s\\int_1^\\infty L_2(x)x^{-s-1}\\,dx$へ代入し、$\\int_1^\\infty (\\log x)^2 x^{-s}\\,dx = \\frac{2}{(s-1)^3}$を計算します。最後に$\\left(\\frac{\\zeta'}{\\zeta}\\right)' = \\frac{\\zeta\\zeta'' - (\\zeta')^2}{\\zeta^2}$の分子において$(s-1)^{-4}$と$(s-1)^{-3}$の係数を比べます。
:::

::: details 解答
1. <!--ref:zeta-wall#thm-5-1|定理 {n}.1-->[定理 5.1](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref--> (2)より、$-\\frac{\\zeta'(s)}{\\zeta(s)} = \\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^s}$は任意の$s > 1$で絶対収束する。したがって<!--ref:zeta-euler#thm-4-2|第{n}章 定理 {n}.2-->[第4章 定理 4.2](../chapters/ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref--> (1)（$k = 1$）を適用すると、すべての$s > 1$で項別微分が可能となり、
   $$
   \\begin{aligned}
   \\left(\\frac{\\zeta'(s)}{\\zeta(s)}\\right)'
   &= -\\frac{d}{ds}\\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right) \\\\
   &= -\\left(-\\sum_{n=1}^\\infty \\frac{\\Lambda(n)\\log n}{n^s}\\right) = \\sum_{n=1}^\\infty \\frac{\\Lambda(n)\\log n}{n^s}
   \\end{aligned}
   $$
   が成り立つ。
2. まず$L_2(x) := \\sum_{1 \\le n \\le x}(\\log n)^2\\ (x \\ge 1)$を<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (2)（$a_n = 1,\\ A(t) = t - \\{t\\},\\ f(t) = (\\log t)^2,\\ m_0 = 1$）で計算する。$f'(t) = \\frac{2\\log t}{t}$より、
   $$
   \\begin{aligned}
   L_2(x)
   &= (x - \\{x\\})(\\log x)^2 - \\int_1^x (t - \\{t\\})\\frac{2\\log t}{t}\\,dt \\\\
   &= x(\\log x)^2 - 2\\int_1^x \\log t\\,dt - \\{x\\}(\\log x)^2 + 2\\int_1^x \\{t\\}\\frac{\\log t}{t}\\,dt \\\\
   &= x(\\log x)^2 - 2x\\log x + 2x + R_2(x)
   \\end{aligned}
   $$
   となる（ただし$R_2(x) := -2 - \\{x\\}(\\log x)^2 + 2\\int_1^x \\{t\\}\\frac{\\log t}{t}\\,dt$）。$0 \\le \\{t\\} < 1$より$\\int_1^x \\{t\\}\\frac{\\log t}{t}\\,dt \\le \\int_1^x \\frac{\\log t}{t}\\,dt = \\frac{1}{2}(\\log x)^2$であるから、定数$C_2 > 0$が存在してすべての$x \\ge 1$で$\\lvert R_2(x)\\rvert \\le C_2\\bigl(1 + (\\log x)^2\\bigr)$が成り立つ。各実数$s > 1$に対し$1 < \\sigma := \\frac{1+s}{2} < s$、$\\delta := \\sigma - 1 > 0$とおく。<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](../chapters/ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (2)の証明と同じ実数評価$\\log u < u\\ (u \\ge 1)$に$u = x^{\\delta/2}$を代入すれば$(\\log x)^2 < (2/\\delta)^2 x^\\delta$ゆえ、$0 \\le L_2(x) \\le x(\\log x)^2 = O_\\sigma(x^\\sigma)\\ (x \\ge 1)$である。よって<!--ref:zeta-euler#thm-4-2|第{n}章 定理 {n}.2-->[第4章 定理 4.2](../chapters/ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref--> (1)（$k = 2$）および<!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref--> (1)を適用して（各項の広義積分も絶対収束して分割できる）、
   $$
   \\begin{aligned}
   \\zeta''(s) = \\sum_{n=1}^\\infty \\frac{(\\log n)^2}{n^s}
   &= s\\int_1^\\infty \\frac{L_2(x)}{x^{s+1}}\\,dx \\\\
   &= s\\int_1^\\infty \\frac{(\\log x)^2 - 2\\log x + 2}{x^s}\\,dx + s\\int_1^\\infty \\frac{R_2(x)}{x^{s+1}}\\,dx
   \\end{aligned}
   $$
   を得る。部分積分を2回繰り返すと（$s > 1$）、
   $$
   \\begin{aligned}
   \\int_1^\\infty \\frac{(\\log x)^2}{x^s}\\,dx &= \\frac{2}{s-1}\\int_1^\\infty \\frac{\\log x}{x^s}\\,dx = \\frac{2}{(s-1)^3}, \\\\
   \\int_1^\\infty \\frac{\\log x}{x^s}\\,dx &= \\frac{1}{(s-1)^2}, \\qquad \\int_1^\\infty \\frac{dx}{x^s} = \\frac{1}{s-1}
   \\end{aligned}
   $$
   となるため、主要部の積分は
   $$
   \\begin{aligned}
   s\\left(\\frac{2}{(s-1)^3} - \\frac{2}{(s-1)^2} + \\frac{2}{s-1}\\right)
   &= \\frac{2\\bigl(1 + (s-1)\\bigr)\\bigl(1 - (s-1) + (s-1)^2\\bigr)}{(s-1)^3} \\\\
   &= \\frac{2\\bigl(1 + (s-1)^3\\bigr)}{(s-1)^3} = \\frac{2}{(s-1)^3} + 2
   \\end{aligned}
   $$
   と驚くほど綺麗に簡約される！ また$1 < s \\le 2$では残余項の積分が$2 C_2 \\int_1^\\infty \\frac{1 + (\\log x)^2}{x^2}\\,dx < \\infty$で一様に抑えられるため、$s \\to 1+$で$\\zeta''(s) = \\frac{2}{(s-1)^3} + O(1)$を得る。

   あとは<!--ref:zeta-wall#thm-5-3|定理 {n}.3-->[定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)の$\\zeta(s) = \\frac{1}{s-1} + \\gamma_{\\mathrm{E}} + O(s-1)$および<!--ref:zeta-wall#thm-5-4|定理 {n}.4-->[定理 5.4](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-4)<!--/ref--> (1)の$\\zeta'(s) = -\\frac{1}{(s-1)^2} + O(1)$と合わせて$1 < s \\le 2$で計算する。$h := s - 1 > 0$とおくと、
   $$
   \\begin{aligned}
   \\zeta(s)\\zeta''(s) - \\zeta'(s)^2
   &= \\left(\\frac{1}{h} + \\gamma_{\\mathrm{E}} + O(h)\\right)\\left(\\frac{2}{h^3} + O(1)\\right) \\\\
   &\\qquad - \\left(-\\frac{1}{h^2} + O(1)\\right)^2 \\\\
   &= \\left(\\frac{2}{h^4} + \\frac{2\\gamma_{\\mathrm{E}}}{h^3} + O\\left(\\frac{1}{h^2}\\right)\\right) - \\left(\\frac{1}{h^4} + O\\left(\\frac{1}{h^2}\\right)\\right) \\\\
   &= \\frac{1}{h^4}\\bigl(1 + 2\\gamma_{\\mathrm{E}} h + O(h^2)\\bigr)
   \\end{aligned}
   $$
   であり、一方分母は
   $$
   \\zeta(s)^2 = \\left(\\frac{1}{h} + \\gamma_{\\mathrm{E}} + O(h)\\right)^2 = \\frac{1}{h^2}\\bigl(1 + 2\\gamma_{\\mathrm{E}} h + O(h^2)\\bigr)
   $$
   である。両者の比をとると$1 + 2\\gamma_{\\mathrm{E}} h$の項がちょうど相殺し、
   $$
   \\begin{aligned}
   \\left(\\frac{\\zeta'(s)}{\\zeta(s)}\\right)'
   &= \\frac{\\zeta(s)\\zeta''(s) - \\zeta'(s)^2}{\\zeta(s)^2} \\\\
   &= \\frac{1}{h^2}\\cdot\\frac{1 + 2\\gamma_{\\mathrm{E}} h + O(h^2)}{1 + 2\\gamma_{\\mathrm{E}} h + O(h^2)} \\\\
   &= \\frac{1}{h^2}\\bigl(1 + O(h^2)\\bigr) = \\frac{1}{(s - 1)^2} + O(1)
   \\end{aligned}
   $$
   が証明された。$\\blacksquare$
:::

---

<a id="exr-5-4"></a>
### 問題 5.4（計算・証明｜★☆☆）
<!--ref:zeta-wall#thm-5-4|定理 {n}.4-->[定理 5.4](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-4)<!--/ref--> (1)では$s \\to 1+$で$-\\frac{\\zeta'(s)}{\\zeta(s)} \\sim \\frac{1}{s - 1}$となることを直接計算したが、逆に<!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref--> (2)のメリン積分表示と<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->（チェビシェフの不等式）を組み合わせるだけで、$-\\frac{\\zeta'(s)}{\\zeta(s)}$の$s \\to 1+$での発散速度を直接上下から挟めることを確かめよ。

1. $c_1 := \\frac{\\log 2}{4}$、$c_2 := 4\\log 2 + 2$とおく。すべての実数$s > 1$に対して
   $$
   c_1 \\frac{s}{s - 1} - c_1 s \\int_1^2 x^{-s}\\,dx \\le -\\frac{\\zeta'(s)}{\\zeta(s)} \\le c_2 \\frac{s}{s - 1}
   $$
   が成り立つことを示せ（下界の積分では$\\psi(x) = 0$となる区間$[1, 2)$に注意する）。
2. これより、$1 < s \\le 2$において
   $$
   \\frac{c_1}{s - 1} - c_1 \\le -\\frac{\\zeta'(s)}{\\zeta(s)} \\le \\frac{2 c_2}{s - 1}
   $$
   が成り立つことを示し、特に$-\\frac{\\zeta'(s)}{\\zeta(s)} \\asymp \\frac{1}{s - 1}\\ (1 < s \\le 2)$を導け。

::: details ヒント
1. <!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref--> (2)の$-\\frac{\\zeta'(s)}{\\zeta(s)} = s\\int_1^\\infty \\frac{\\psi(x)}{x^{s+1}}\\,dx$の積分を$[1, 2]$と$[2, \\infty)$に分け、$[2, \\infty)$上で<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->の$c_1 x \\le \\psi(x) \\le c_2 x$を適用します。
2. $\\int_1^2 x^{-s}\\,dx \\le \\int_1^2 1\\,dx = 1$および$1 < s \\le 2$を用います。
:::

::: details 解答
1. <!--ref:zeta-wall#thm-5-2|定理 {n}.2-->[定理 5.2](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref--> (2)より$-\\frac{\\zeta'(s)}{\\zeta(s)} = s\\int_1^\\infty \\frac{\\psi(x)}{x^{s+1}}\\,dx$である。$x \\in [1, 2)$で$\\psi(x) = 0$、$x \\ge 2$で<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->より$c_1 x \\le \\psi(x) \\le c_2 x$なので、$[1, \\infty)$全体で$\\psi(x) \\le c_2 x$を用いて
   $$
   -\\frac{\\zeta'(s)}{\\zeta(s)} \\le c_2 s\\int_1^\\infty x^{-s}\\,dx = c_2 \\frac{s}{s - 1}
   $$
   を得る。また$[2, \\infty)$上で$\\psi(x) \\ge c_1 x$より
   $$
   \\begin{aligned}
   -\\frac{\\zeta'(s)}{\\zeta(s)}
   &\\ge c_1 s\\int_2^\\infty x^{-s}\\,dx \\\\
   &= c_1 s\\left(\\int_1^\\infty x^{-s}\\,dx - \\int_1^2 x^{-s}\\,dx\\right) \\\\
   &= c_1 \\frac{s}{s - 1} - c_1 s\\int_1^2 x^{-s}\\,dx.
   \\end{aligned}
   $$
2. $1 < s \\le 2$とする。$x \\in [1, 2]$上で$0 < x^{-s} \\le 1$ゆえ$\\int_1^2 x^{-s}\\,dx \\le 1$であり、$\\frac{s}{s-1} = 1 + \\frac{1}{s-1}$と$s \\le 2$を(1)に用いると、
   $$
   -\\frac{\\zeta'(s)}{\\zeta(s)} \\ge c_1\\left(1 + \\frac{1}{s-1}\\right) - 2c_1 = \\frac{c_1}{s-1} - c_1
   $$
   および$-\\frac{\\zeta'(s)}{\\zeta(s)} \\le c_2\\frac{s}{s-1} \\le \\frac{2c_2}{s-1}$を得る。また(1)の下界の途中式と$s > 1,\\ 2^{1-s} \\ge \\frac{1}{2}$から直接に
   $$
   \\begin{aligned}
   -\\frac{\\zeta'(s)}{\\zeta(s)}
   &\\ge c_1 s\\int_2^\\infty x^{-s}\\,dx \\\\
   &= \\frac{c_1 s\\,2^{1-s}}{s - 1} \\ge \\frac{c_1}{2(s - 1)}
   \\end{aligned}
   $$
   が成り立つため、$1 < s \\le 2$全体で$-\\frac{\\zeta'(s)}{\\zeta(s)} \\asymp \\frac{1}{s - 1}$を得る。$\\blacksquare$
:::
`,s={"fig-05-01":n};export{s as figures,r as rawExerciseMarkdown,t as rawMarkdown};
