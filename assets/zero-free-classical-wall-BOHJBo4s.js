import{P as e}from"./PrimeEstimateFigures-OsbY54zr.js";import"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";import"./PartThreePlot-DpGwYOsV.js";const r=`# 第<!--chnum:zero-free-classical-wall-->31<!--/chnum-->章 無零点半平面と素数誤差の同値性——フォン・コッホの定理と「古典的手法の壁」

前章<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->では、一切の未証明仮定を用いずに無条件の誤差項付き素数定理$\\psi(x) = x + O\\bigl(x\\exp(-c_1\\sqrt{\\log x})\\bigr)$（<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->）を確立し、<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->で立てた第$1$の問い「比$\\pi(x)/\\operatorname{Li}(x)$が$1$に近づくこと」に決着をつけた。しかし第$2$の問い「差$\\pi(x) - \\operatorname{Li}(x)$が平方根規模$O(\\sqrt{x}\\log x)$に収まるか」に対しては、どのべき乗減衰$x^{-\\delta}$（$\\delta > 0$）よりも遅い無条件評価から先へ進む道がまだ開けていない。

ここで、**無条件の結果**と**仮定のもとで成り立つ双方向の主張**を厳密に区別して整理する必要がある。本章§31.1で証明する「非自明零点の実部の上限$\\Theta \\le \\Theta_0$とべき乗誤差$O(x^{\\Theta_0}(\\log x)^2)$の同値性そのもの」（<!--ref:zero-free-classical-wall#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref-->）は、前章の素数定理と同じく一切の仮定を置かない無条件の定理である。これに対し、その中身をなす**順方向**「もし$\\Theta \\le \\Theta_0$（とくにリーマン予想$\\Theta_0 = \\frac{1}{2}$）が成り立つなら誤差評価が従う」と、**逆方向**「もし誤差評価が成り立つなら無零点半平面$\\operatorname{Re}(s) > \\Theta_0$が従う」はいずれも条件付きの含意であり、同値性を証明した時点ではまだどちらの仮定の成立も証明されていない。そこで続く§31.2では、前章の局所不等式法がなぜ幅$o(1)$の壁で止まるのかを見極め、本当に$\\Theta = \\frac{1}{2}$を示すために第VI部（有限体）以降でどんな新しい舞台へ踏み出すのかを見渡そう。

---

<a id="sec-31-1"></a>
## §31.1 無零点半平面$\\Theta \\le \\Theta_0$と素数誤差の同値性（フォン・コッホの定理）

::: prereq
### 打ち切り明示公式と零点密度 | <!--ref:perron-distributions#thm-26-3|第{n}章 §{n}.3 定理 {n}.3-->[第26章 §26.3 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->・<!--ref:pnt#thm-30-2|第{n}章 §{n}.3 定理 {n}.2-->[第30章 §30.3 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->
半整数点での打ち切り明示公式と$\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{1}{\\lvert\\rho\\rvert} \\ll (\\log T)^2$。
### 素数計数関数間の相互変換 | <!--ref:prime-map#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->・<!--ref:prime-map#thm-3-1|定理 {n}.1-->[定理 3.1](./ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref-->
$0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x$および$\\vartheta(x) = \\pi(x)\\log x - \\int_2^x \\frac{\\pi(t)}{t}\\,dt$。
### パラメータ付き広義積分の正則性・一致の定理・$(s - 1)\\zeta(s)$の正則延長 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-4|§{n}.3 定理 {n}.4-->[§8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|§{n}.4 定理 {n}.5-->[§8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->
誤差上界を用いて、主項に由来する$s = 1$の極を除いた$-\\frac{\\zeta'(s)}{\\zeta(s)} - \\frac{1}{s - 1}$の積分表示を$\\operatorname{Re}(s) > 1$から境界を左へ広げた半平面$\\operatorname{Re}(s) > \\Theta_0$へ正則延長し、$g(s) = (s - 1)\\zeta(s)$に対する正則版一致の定理から無零点性を導くための武器。
### リーマン予想と実部の上限$\\Theta$ | <!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->
非自明零点の実部の上限$\\Theta := \\sup\\{\\operatorname{Re}(\\rho) : \\rho \\in Z_\\xi\\} \\in [\\frac{1}{2}, 1]$の定義と、RHが$\\Theta = \\frac{1}{2}$と同値であること。
:::

<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->で私たちが無条件に手に入れた**誤差上界の規模**$x\\exp(-c\\sqrt{\\log x})$は、誤差$\\lvert\\psi(x) - x\\rvert$そのものの真の大きさではなく上からの評価に過ぎないものの、どんな$x^\\alpha$（$\\alpha < 1$）と比べても漸近的にはるかに大きい（実際、任意の固定した$\\delta > 0$に対して比$x^\\delta\\exp(-c\\sqrt{\\log x}) = \\exp(\\delta\\log x - c\\sqrt{\\log x}) \\xrightarrow{x \\to \\infty} \\infty$となるため、どんなべき減衰$x^{-\\delta}$にも漸近的には及ばない）。では、もし**リーマン予想**（RH）が真であったならば、素数分布の誤差上界はどこまで劇的に縮むのだろうか。そして逆に、平方根型の誤差評価の成立はリーマン予想そのものと厳密に同値なのだろうか。

1901年にスウェーデンの数学者**ヘルゲ・フォン・コッホ**（Helge von Koch）がRHのもとでの誤差評価を示した結果（[\`[Koc1901]\`](../references/bibliography.md#bib-koc1901)）を、<!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->で定めた非自明零点の実部の上限$\\Theta := \\sup\\{\\operatorname{Re}(\\rho) : \\rho \\in Z_\\xi\\} \\in [\\frac{1}{2}, 1]$に対する任意の仮定上界$\\Theta_0 \\in [\\frac{1}{2}, 1)$の同値命題へと現代的に定式化したのが次の定理である。順方向では<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (1)の打ち切り明示公式が、逆方向では<!--ref:zeta-wall#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref-->で求めた主項引き算済みの積分表示$-\\frac{\\zeta'(s)}{\\zeta(s)} - \\frac{s}{s - 1} = s\\int_1^\\infty \\frac{\\psi(t) - t}{t^{s + 1}}\\,dt$の解析接続が主役となる。

<a id="thm-31-1"></a>
> **定理 31.1（条件付き誤差評価と無零点領域の厳密な同値性：フォン・コッホの定理の現代的定式化）**
> <!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->の$\\Theta := \\sup\\{\\operatorname{Re}(\\rho) : \\rho \\in Z_\\xi\\}$に対し、任意の定数$\\Theta_0 \\in [\\frac{1}{2}, 1)$を固定するとき、以下の3つの条件は**互いに厳密に同値**である：
>
> - **(Z) 無零点条件**
>   $\\Theta \\le \\Theta_0$が成り立つ（すなわち$\\zeta(s)$のすべての非自明零点$\\rho$が$\\operatorname{Re}(\\rho) \\le \\Theta_0$を満たす。とくに$\\Theta_0 = \\frac{1}{2}$のとき、$\\Theta \\ge \\frac{1}{2}$と関数等式$\\xi(s) = \\xi(1 - s)$よりこれが**リーマン予想**、すなわちRHそのものである）。
> - **($\\mathrm{E}_\\psi$) チェビシェフ関数$\\psi$の誤差評価**
>   すべての$x \\ge 2$に対して$\\psi(x) = x + O_{\\Theta_0}\\!\\left(x^{\\Theta_0}(\\log x)^2\\right)$（したがって任意の$\\varepsilon > 0$で$\\psi(x) = x + O_{\\Theta_0, \\varepsilon}(x^{\\Theta_0 + \\varepsilon})$）が成り立つ。
> - **($\\mathrm{E}_\\pi$) 素数計数関数$\\pi$の誤差評価**
>   すべての$x \\ge 2$に対して$\\pi(x) = \\operatorname{li}(x) + O_{\\Theta_0}\\!\\left(x^{\\Theta_0}\\log x\\right)$（同値に$\\pi(x) = \\operatorname{Li}(x) + O_{\\Theta_0}\\!\\left(x^{\\Theta_0}\\log x\\right)$）が成り立つ。
>
> とくに**（RH仮定下）**、$\\Theta_0 = \\frac{1}{2}$として次の条件付き評価が成り立ち、逆にいずれの評価もRHと同値である：
>
> $$
> \\begin{aligned}
> \\psi(x) &= x + O\\!\\left(\\sqrt{x}\\,(\\log x)^2\\right), \\\\
> \\pi(x) &= \\operatorname{li}(x) + O\\!\\left(\\sqrt{x}\\,\\log x\\right).
> \\end{aligned}
> $$

**証明.** **[(Z) $\\implies$ ($\\mathrm{E}_\\psi$)]** $\\Theta \\le \\Theta_0$（すべての非自明零点が$\\beta = \\operatorname{Re}(\\rho) \\le \\Theta_0$を満たす）と仮定する。任意の$x \\ge 2$に対して半整数$x_* := \\lfloor x\\rfloor + \\frac{1}{2}$をとると$\\psi(x) = \\psi_0(x_*)$、$\\lvert x_* - x\\rvert \\le \\frac{1}{2}$、$x_* \\asymp x$であり、打ち切り高さとして$T := x$を選んで<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (1)を適用すると、

$$
\\begin{aligned}
\\psi(x) - x
&= -\\sum_{\\lvert\\gamma\\rvert \\le x} \\frac{x_*^\\rho}{\\rho} \\\\
&\\quad + O\\!\\left(\\frac{x\\bigl(\\log(x^2)\\bigr)^2}{x} + 1\\right).
\\end{aligned}
$$

仮定(Z)と$0 < \\beta \\le \\Theta_0$、$x_* < x + 1$より各零点で$\\lvert x_*^\\rho\\rvert = x_*^\\beta \\le (x + 1)^\\beta \\le (x + 1)^{\\Theta_0} \\ll x^{\\Theta_0}$であり、<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->の証明で確認した$\\sum_{\\lvert\\gamma\\rvert \\le x}\\frac{1}{\\lvert\\rho\\rvert} \\ll (\\log x)^2$を用いれば、

$$
\\begin{aligned}
\\bigl\\lvert \\psi(x) - x\\bigr\\rvert
&\\ll x^{\\Theta_0} (\\log x)^2 + (\\log x)^2 \\\\
&\\ll x^{\\Theta_0} (\\log x)^2
\\end{aligned}
$$

（$\\Theta_0 \\ge \\frac{1}{2} > 0$より$(\\log x)^2$は$x^{\\Theta_0}(\\log x)^2$に吸収される）が得られ、($\\mathrm{E}_\\psi$)が従う。

**[($\\mathrm{E}_\\psi$) $\\implies$ ($\\mathrm{E}_\\pi$)]** ($\\mathrm{E}_\\psi$)を仮定する。<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)より$0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x \\le x^{\\Theta_0}(\\log x)^2/\\log 2$であるから、$\\Delta(t) := \\vartheta(t) - t = O_{\\Theta_0}\\!\\left(t^{\\Theta_0}(\\log t)^2\\right)$（$t \\ge 2$）が成り立つ。<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref--> (3)の証明で用いた<!--ref:prime-map#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref--> (1)の差の表示へ差し込むと、

$$
\\begin{aligned}
\\bigl\\lvert \\pi(x) - \\operatorname{Li}(x)\\bigr\\rvert
&\\le \\frac{\\lvert\\Delta(x)\\rvert}{\\log x} + \\frac{2}{\\log 2} + \\int_2^x \\frac{\\lvert\\Delta(t)\\rvert}{t(\\log t)^2}\\,dt \\\\
&\\ll_{\\Theta_0} x^{\\Theta_0}\\log x + 1 + \\int_2^x t^{\\Theta_0 - 1}\\,dt \\\\
&\\ll_{\\Theta_0} x^{\\Theta_0}\\log x
\\end{aligned}
$$

となる（最後の積分は$\\int_2^x t^{\\Theta_0 - 1}\\,dt \\le \\frac{x^{\\Theta_0}}{\\Theta_0} \\le 2x^{\\Theta_0}$による）。$\\operatorname{li}(x) - \\operatorname{Li}(x) = \\operatorname{li}(2) = O(1)$ゆえ($\\mathrm{E}_\\pi$)が従う。

**[($\\mathrm{E}_\\pi$) $\\implies$ ($\\mathrm{E}_\\psi$)]** ($\\mathrm{E}_\\pi$)を仮定すると、$\\operatorname{li}(x) - \\operatorname{Li}(x) = O(1)$より$E_\\pi(t) := \\pi(t) - \\operatorname{Li}(t)$はすべての$t \\ge 2$に対して$E_\\pi(t) = O_{\\Theta_0}(t^{\\Theta_0}\\log t)$を満たす。<!--ref:prime-map#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref--> (1)の第1式

$$
\\vartheta(x)
= \\pi(x)\\log x - \\int_2^x \\frac{\\pi(t)}{t}\\,dt
$$

へ$\\pi(t) = \\operatorname{Li}(t) + E_\\pi(t)$を代入する。主項$\\operatorname{Li}(t) = \\int_2^t \\frac{du}{\\log u}$については$\\frac{d}{dt}\\bigl(\\operatorname{Li}(t)\\log t\\bigr) = 1 + \\frac{\\operatorname{Li}(t)}{t}$および$\\operatorname{Li}(2) = 0$より、$[2, x]$上で積分すれば

$$
\\operatorname{Li}(x)\\log x - \\int_2^x \\frac{\\operatorname{Li}(t)}{t}\\,dt = x - 2
$$

が厳密に成り立つ。したがってすべての$x \\ge 2$で

$$
\\vartheta(x) - x
= -2 + E_\\pi(x)\\log x - \\int_2^x \\frac{E_\\pi(t)}{t}\\,dt
$$

である。右辺の誤差項は$\\lvert E_\\pi(x)\\log x\\rvert \\ll_{\\Theta_0} x^{\\Theta_0}(\\log x)^2$であり、また積分項も

$$
\\begin{aligned}
\\left\\lvert \\int_2^x \\frac{E_\\pi(t)}{t}\\,dt \\right\\rvert
&\\ll_{\\Theta_0} \\int_2^x t^{\\Theta_0 - 1}\\log t\\,dt \\\\
&\\le (\\log x)\\int_2^x t^{\\Theta_0 - 1}\\,dt \\\\
&\\le \\frac{x^{\\Theta_0}\\log x}{\\Theta_0} \\\\
&\\ll_{\\Theta_0} x^{\\Theta_0}(\\log x)^2
\\end{aligned}
$$

と抑えられるため、$\\vartheta(x) = x + O_{\\Theta_0}\\!\\left(x^{\\Theta_0}(\\log x)^2\\right)$を得る。再び<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)より$0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x \\ll x^{\\Theta_0}(\\log x)^2$であるから、$\\psi(x) = x + O_{\\Theta_0}\\!\\left(x^{\\Theta_0}(\\log x)^2\\right)$、すなわち($\\mathrm{E}_\\psi$)が従う。

以上で無零点条件(Z)から素数誤差評価($\\mathrm{E}_\\psi$)が従い、($\\mathrm{E}_\\psi$)と($\\mathrm{E}_\\pi$)が互いに移り合うことまで確定したので、残るは逆に実軸上の誤差評価($\\mathrm{E}_\\psi$)だけから複素半平面$\\operatorname{Re}(s) > \\Theta_0$内の零点をすべて排除できるかという問いである。

**[($\\mathrm{E}_\\psi$) $\\implies$ (Z)]** ($\\mathrm{E}_\\psi$)よりすべての$t \\ge 2$で$\\lvert\\psi(t) - t\\rvert \\ll_{\\Theta_0} t^{\\Theta_0}(\\log t)^2$であり、任意の$\\varepsilon > 0$に対して$(\\log t)^2 \\ll_\\varepsilon t^\\varepsilon$（$t \\ge 2$）が成り立つため、定数$C_\\varepsilon > 0$（$\\Theta_0, \\varepsilon$に依存）が存在してすべての$t \\ge 1$で$\\lvert\\psi(t) - t\\rvert \\le C_\\varepsilon t^{\\Theta_0 + \\varepsilon}$が従う（$1 \\le t < 2$は$\\psi(t) = 0$ゆえ自明に抑えられる）。まず$\\operatorname{Re}(s) > 1$で$-\\frac{\\zeta'(s)}{\\zeta(s)} - \\frac{1}{s - 1}$の積分表示を作る。任意の整数$N \\ge 2$と$\\operatorname{Re}(s) > 1$に対して、恒等式$n^{-s} = N^{-s} + s\\int_n^N t^{-s - 1}\\,dt$に$\\Lambda(n)$を掛けて$2 \\le n \\le N$で足し合わせると、

$$
\\sum_{n = 2}^{N} \\frac{\\Lambda(n)}{n^s}
= \\frac{\\psi(N)}{N^s} + s\\int_2^N \\frac{\\psi(t)}{t^{s + 1}}\\,dt.
$$

<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->より$\\psi(N) \\ll N$ゆえ$\\operatorname{Re}(s) > 1$で$\\frac{\\psi(N)}{N^s} \\xrightarrow{N \\to \\infty} 0$となり、また$[1, 2)$上では$\\psi(t) = 0$ゆえ$\\operatorname{Re}(s) > 1$上で

$$
-\\frac{\\zeta'(s)}{\\zeta(s)} = s\\int_1^\\infty \\frac{\\psi(t)}{t^{s + 1}}\\,dt
$$

が成立する。一方、$s\\int_1^\\infty \\frac{t}{t^{s + 1}}\\,dt = s\\int_1^\\infty t^{-s}\\,dt = \\frac{s}{s - 1} = 1 + \\frac{1}{s - 1}$を差し引けば、すべての$\\operatorname{Re}(s) > 1$で

$$
-\\frac{\\zeta'(s)}{\\zeta(s)} - \\frac{1}{s - 1}
= 1 + s\\int_1^\\infty \\frac{\\psi(t) - t}{t^{s + 1}}\\,dt
$$

を得る。ここで右辺を$G(s)$とおき、開半平面$\\Omega_\\varepsilon := \\{s \\in \\mathbb{C} : \\operatorname{Re}(s) > \\Theta_0 + 2\\varepsilon\\}$と区間$I := (1, \\infty)$に対して被積分関数$f(s, t) := \\frac{\\psi(t) - t}{t^{s + 1}}$が<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->の3条件を満たすことを確かめる：

1. 任意の固定した$t \\in (1, \\infty)$に対し、$s \\mapsto f(s, t)$は整関数ゆえ$\\Omega_\\varepsilon$上で正則である。
2. 任意の有界閉区間$[c, d] \\subset (1, \\infty)$に対して、$\\psi(t)$の不連続点は整数点（素数冪）に限られるため、$[c, d]$内の整数点と端点$c, d$を$s$に依らない固定分割点$c = t_0 < t_1 < \\cdots < t_m = d$にとれば、各$(t_{j-1}, t_j)$上で$\\psi(t)$は定数であり$f(s, t)$は$\\Omega_\\varepsilon \\times [t_{j-1}, t_j]$へ連続延長できる。よって任意のコンパクト集合$K \\subset \\Omega_\\varepsilon$上で$t \\to t_{j-1}+$および$t \\to t_j-$の片側極限が一様に存在する。
3. 任意のコンパクト集合$K \\subset \\Omega_\\varepsilon$上の点$s$と$t \\in (1, \\infty)$に対し、

   $$
   \\begin{aligned}
   \\left\\lvert \\frac{\\psi(t) - t}{t^{s + 1}}\\right\\rvert
   &\\le C_\\varepsilon\\,t^{\\Theta_0 + \\varepsilon - (\\Theta_0 + 2\\varepsilon) - 1} \\\\
   &= C_\\varepsilon\\,t^{-1 - \\varepsilon} =: M_K(t)
   \\end{aligned}
   $$

   であり、$\\int_1^\\infty M_K(t)\\,dt = \\frac{C_\\varepsilon}{\\varepsilon} < \\infty$となる。

よって<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->から$G(s)$は$\\Omega_\\varepsilon$上で正則であり、$\\varepsilon > 0$の任意性により開半平面$\\Omega_{\\Theta_0} := \\{s \\in \\mathbb{C} : \\operatorname{Re}(s) > \\Theta_0\\}$全域で正則な関数となる。

ここから正則版の一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）で無零点性を厳密に導こう。<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)より$g(s) := (s - 1)\\zeta(s)$は$\\operatorname{Re}(s) > 0$（とくに$\\Theta_0 \\ge \\frac{1}{2} > 0$ゆえ$\\Omega_{\\Theta_0}$全域）上の正則関数へ延長され、$g(1) = 1 \\ne 0$を満たす。$\\operatorname{Re}(s) > 1$では$\\zeta(s) \\ne 0$であり、$\\frac{g'(s)}{g(s)} = \\frac{1}{s - 1} + \\frac{\\zeta'(s)}{\\zeta(s)} = -G(s)$、すなわち

$$
g'(s) + G(s)g(s) = 0
$$

が成り立つ。左辺は連結領域$\\Omega_{\\Theta_0}$上で**正則**であり、部分開集合$\\{\\operatorname{Re}(s) > 1\\} \\subset \\Omega_{\\Theta_0}$上で$0$に一致するため、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）によって$\\Omega_{\\Theta_0}$全域で$g'(s) + G(s)g(s) = 0$が成立する！

もし$\\zeta(s)$が$\\operatorname{Re}(\\rho) > \\Theta_0$なる非自明零点$\\rho$を持っていたとすると、$\\rho \\ne 1$（$g(1) = 1 \\ne 0$）ゆえ$\\rho \\in \\Omega_{\\Theta_0}$は恒等零でない正則関数$g$の有限位数$m \\ge 1$の零点である。したがって$\\rho$の開近傍上で正則かつ$h(\\rho) \\ne 0$な関数$h$を用いて$g(s) = (s - \\rho)^m h(s)$と書け（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->の証明および<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）、微分して$g'(s) + G(s)g(s) = 0$へ代入すると、

$$
(s - \\rho)^{m - 1}\\Bigl(m h(s) + (s - \\rho)\\bigl(h'(s) + G(s)h(s)\\bigr)\\Bigr) = 0.
$$

$s \\ne \\rho$で$(s - \\rho)^{m - 1}$を割り$s \\to \\rho$とすれば$m h(\\rho) = 0$となり、$m \\ge 1$と$h(\\rho) \\ne 0$に矛盾する（すなわち$g'$の零点位数$m - 1$と$Gg$の零点位数$\\ge m$が食い違う）！ ゆえにすべての非自明零点で$\\operatorname{Re}(\\rho) \\le \\Theta_0$、すなわち$\\Theta \\le \\Theta_0$が成り立つ（$\\Theta_0 = \\frac{1}{2}$では<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)の対称性$\\rho \\mapsto 1 - \\rho$から対称に$\\operatorname{Re}(\\rho) < \\frac{1}{2}$の零点も排除され、すべての非自明零点が$\\operatorname{Re}(\\rho) = \\frac{1}{2}$に並び$\\Theta = \\frac{1}{2}$となる）。$\\blacksquare$

いま証明した逆向き（$(\\mathrm{E}_\\psi) \\implies (\\mathrm{Z})$）の仕組みを、具体的な数値$\\Theta_0 = \\frac{3}{4}$で、($\\mathrm{E}_\\psi$)の$(\\log t)^2$付き評価よりあえて強い仮定$\\lvert\\psi(t) - t\\rvert \\le C t^{3/4}$（$t \\ge 1$）を置いて短く手で確かめておこう。この仮定のもとでは$\\varepsilon > 0$を介さず直接、$\\operatorname{Re}(s) = \\sigma > \\frac{3}{4}$に対して被積分関数が$\\bigl\\lvert\\frac{\\psi(t) - t}{t^{s + 1}}\\bigr\\rvert \\le C t^{-(\\sigma - 3/4) - 1}$で抑えられ、$\\int_1^\\infty t^{-(\\sigma - 3/4) - 1}\\,dt = \\frac{1}{\\sigma - 3/4} < \\infty$となるから、$G(s)$は右半平面$\\operatorname{Re}(s) > \\frac{3}{4}$全体へ正則に延びる（逆に$\\frac{3}{4} \\pm 2i$の零点対に相当する波を入れた模型関数では、積分の有理型延長に直線$\\sigma = \\frac{3}{4}$全体ではなく$2$点$s = \\frac{3}{4} \\pm 2i$で極が現れ、それより左への正則延長が破綻することを<!--ex:zero-free-classical-wall#exr-31-3|問題 {n}.3-->[問題 31.3](../exercises/ex31.md#exr-31-3)<!--/ex-->で直接検算できる）。さらに<!--ref:argument-products#sec-10-1|第{n}章 §{n}.1-->[第10章 §10.1](./ch10-argument-principle-and-rouche.md#sec-10-1)<!--/ref-->の局所分解の視点で見れば、$g(s) = (s - 1)\\zeta(s)$が$\\rho$に位数$m \\ge 1$の零点を持つとき——たとえば$m = 2$で$(s - \\rho)^2$の因子を持つとき——微分した$g'(s)$の$\\rho$における零点位数は必ず$1$つ下がって$m - 1$（$1$位）になる一方、$\\rho$で正則な$G(s)$を掛けた$G(s)g(s)$の零点位数は少なくとも$m$（$2$位以上）のままである。異なる位数の項を足した$g'(s) + G(s)g(s)$は決して恒等的に$0$になれないから、$G(s)$の正則性だけで$\\operatorname{Re}(\\rho) > \\frac{3}{4}$の零点がすべて排除されるのである。

こうして$\\Theta_0 = \\frac{1}{2}$の場合をとれば、<!--ref:preface#sec-1-2|第{n}章 §{n}.2-->[第1章 §1.2](./ch01-preface.md#sec-1-2)<!--/ref-->の第$2$の問い「$\\pi(x) - \\operatorname{Li}(x) = O(\\sqrt{x}\\log x)$が成り立つか」は「すべての非自明零点が臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$上に並ぶ」というリーマン予想と完全に同じ命題であることが無条件に確定した。もっとも、同値性が確立しただけではまだ$\\Theta = \\frac{1}{2}$も$\\Theta < 1$も証明されていない。なぜ前章の道具では一歩も踏み込めないのかを次に解剖しよう。

---

<a id="sec-31-2"></a>
## §31.2 「古典的手法の壁」の構造解析と以降の部への見取り図

::: prereq
### 無零点半平面とべき乗誤差の両向き同値性 | <!--ref:zero-free-classical-wall#thm-31-1|§{n}.1 定理 {n}.1-->[§31.1 定理 31.1](#thm-31-1)<!--/ref-->
$0 < \\varepsilon_0 \\le \\frac{1}{2}$（$\\Theta_0 = 1 - \\varepsilon_0$）に対し、無零点半平面$\\operatorname{Re}(s) > 1 - \\varepsilon_0$と同値なのは$\\psi(x) = x + O_{\\varepsilon_0}\\!\\left(x^{1 - \\varepsilon_0}(\\log x)^2\\right)$および$\\pi(x) = \\operatorname{li}(x) + O_{\\varepsilon_0}\\!\\left(x^{1 - \\varepsilon_0}\\log x\\right)$であり、ある正の幅の無零点半平面の存在はあるべき乗改善$O(x^{1 - \\delta})$（$\\delta > 0$）の存在と同値であること。
### 非負三角多項式と対数微分不等式 | <!--ref:pnt#lem-30-1|第{n}章 §{n}.1 補題 {n}.1-->[第30章 §30.1 補題 30.1](./ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref-->
$3 + 4\\cos\\theta + \\cos 2\\theta \\ge 0$と$\\sigma > 1$における$\\Lambda(n) \\ge 0$から導かれる$-\\frac{\\zeta'}{\\zeta}$の実部線形結合の非負性。
### 古典的無零点領域 | <!--ref:pnt#thm-30-1|第{n}章 §{n}.2 定理 {n}.1-->[第30章 §30.2 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->
非負三角多項式と部分分数展開の評価から得られる、高さとともに幅が縮む無零点領域$\\beta < 1 - \\frac{c_0}{\\log(\\lvert\\gamma\\rvert + 2)}$。
:::

<!--ref:zero-free-classical-wall#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref-->で$\\Theta_0 = 1 - \\varepsilon_0$（$0 < \\varepsilon_0 \\le \\frac{1}{2}$）とおけば、固定幅の無零点半平面$\\operatorname{Re}(s) > 1 - \\varepsilon_0$（とくにRHでは$\\varepsilon_0 = \\frac{1}{2}$、$\\Theta_0 = \\frac{1}{2}$）と同値なのは$\\psi(x)$で$O_{\\varepsilon_0}\\!\\left(x^{1 - \\varepsilon_0}(\\log x)^2\\right)$、$\\pi(x)$で$O_{\\varepsilon_0}\\!\\left(x^{1 - \\varepsilon_0}\\log x\\right)$の誤差評価である。対数因子を除いた純べきの形では$0 < \\delta < \\varepsilon_0$へと少し幅を失えば$O_{\\varepsilon_0, \\delta}(x^{1 - \\delta})$がいえるにとどまるが、「ある正の固定幅$\\varepsilon_0 > 0$の無零点半平面が存在すること」と「ある$\\delta > 0$のべき乗改善$O(x^{1 - \\delta})$が成り立つこと」は完全に同値になる。ところが<!--ref:pnt#lem-30-1|第{n}章 補題 {n}.1-->[第30章 補題 30.1](./ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref-->と<!--ref:pnt#thm-30-1|定理 {n}.1-->[定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->で得た無零点領域の幅は$\\frac{c_0}{\\log(\\lvert\\gamma\\rvert + 2)}$であり、$\\lvert\\gamma\\rvert \\to \\infty$で$0$へ縮んでしまう。ここで第V部を締めくくるにあたり、**非負三角多項式を固定した<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->の見積りにおいてどの項が固定幅への前進を阻んだのか**を数式の形から直視しておこう（ここで確認するのは三角多項式を固定したこの評価式の限界であり、古典的方法全般の不可能性を主張するものではない）。

1. **固定した非負三角多項式と局所不等式の限界**
   <!--ref:pnt#lem-30-1|第{n}章 補題 {n}.1-->[第30章 補題 30.1](./ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref-->で用いた三角恒等式$3 + 4\\cos\\theta + \\cos 2\\theta = 2(1 + \\cos\\theta)^2 \\ge 0$自体は任意の実数$\\theta$で成り立つが、それを$-\\frac{\\zeta'}{\\zeta}$のディリクレ級数へ適用して対数微分不等式を導く段階は、絶対収束域$\\sigma > 1$と非負係数$\\Lambda(n) \\ge 0$を前提としている。より一般の固定した非負三角多項式$P(\\theta) = \\sum_{k=0}^d c_k \\cos(k\\theta) \\ge 0$（$d \\ge 1$、$c_0 > 0$、$c_k \\ge 0$）を使っても、$\\int_0^{2\\pi} P(\\theta)(1 - \\cos\\theta)\\,d\\theta \\ge 0$より必ず$c_0 > \\frac{1}{2}c_1$が強制される（<!--ex:zero-free-classical-wall#exr-31-2|問題 {n}.2-->[問題 31.2](../exercises/ex31.md#exr-31-2)<!--/ex--> (1)）。
   その結果、<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (2)のように極$s = 1$と対象零点$\\rho = \\beta + i\\gamma$の1項だけを残しガンマ因子等の寄与をまとめた不等式$\\frac{c_0}{\\sigma - 1} - \\frac{c_1}{\\sigma - \\beta} + C_P\\log(\\lvert\\gamma\\rvert + 2) \\ge 0$（$1 < \\sigma \\le 2$、$C_P > 0$固定）では、高さとともに増大する背景項$C_P\\log(\\lvert\\gamma\\rvert + 2)$が支障となって、導ける幅は高々$1 - \\beta \\ge \\frac{\\text{定数}}{\\log(\\lvert\\gamma\\rvert + 2)}$型に限られる（$\\sigma$に関する幅の最適化は<!--ex:zero-free-classical-wall#exr-31-2|問題 {n}.2-->[問題 31.2](../exercises/ex31.md#exr-31-2)<!--/ex--> (2)）。実際、任意の$0 < \\varepsilon_0 < 1$に対して帯領域$\\operatorname{Re}(s) > 1 - \\varepsilon_0$の内側の仮想点$\\beta := 1 - \\frac{\\varepsilon_0}{2}$をとると、すべての$1 < \\sigma \\le 2$で$\\sigma - \\beta > 1 - \\beta = \\frac{\\varepsilon_0}{2}$ゆえ対象零点の項は$\\frac{c_1}{\\sigma - \\beta} \\le \\frac{2c_1}{\\varepsilon_0}$と有界にとどまる。したがって十分大きい$\\lvert\\gamma\\rvert$では背景項$C_P\\log(\\lvert\\gamma\\rvert + 2)$だけで$\\frac{c_1}{\\sigma - \\beta}$を上回り、すべての$1 < \\sigma \\le 2$で元の不等式が成り立ってしまうため、**この不等式単独では帯の内側のこの仮想点さえ排除できず、固定幅$\\operatorname{Re}(s) > 1 - \\varepsilon_0$全体の無零点性を導けない**のである。
2. **ヴィノグラードフ＝コロボフ型評価（大きな$\\lvert t\\rvert$）と幅$o(1)$の壁**
   歴史的には、1958年の**イヴァン・ヴィノグラードフ**（Ivan Vinogradov）と**ニコライ・コロボフ**（Nikolai Korobov）による指数和評価を端緒とする改良系統から、現在では**ヴィノグラードフ＝コロボフ型**と呼ばれる評価として、十分に大きな$\\lvert t\\rvert$に対する無零点領域$\\sigma \\ge 1 - c(\\log\\lvert t\\rvert)^{-2/3}(\\log\\log\\lvert t\\rvert)^{-1/3}$と、それに伴う素数定理の誤差上界$O\\bigl(x\\exp(-c'(\\log x)^{3/5}(\\log\\log x)^{-1/5})\\bigr)$が確立されている（標準解説として[\`[Tit86]\`](../references/bibliography.md#bib-tit86), [\`[IK04]\`](../references/bibliography.md#bib-ik04), [\`[MV06]\`](../references/bibliography.md#bib-mv06)を、またヴィノグラードフ＝コロボフ型無零点領域の現代的な定量化については[\`[MTY24]\`](../references/bibliography.md#bib-mty24)を参照）。しかしこの型の評価においても、$\\lvert t\\rvert \\to \\infty$とともに無零点領域の幅$(\\log\\lvert t\\rvert)^{-2/3}(\\log\\log\\lvert t\\rvert)^{-1/3}$は$0$へ縮んでいくため、**この評価単独ではどの固定幅$\\varepsilon_0 > 0$に対しても帯領域$\\operatorname{Re}(s) > 1 - \\varepsilon_0$全体の無零点性は導けない**という「幅$o(1)$の壁」が残る<!--mn:mn-31-1-->。

::: margin mn-31-1 | なぜ$s = 1$の極のそばから離れられないのか | 幅$o(1)$の壁
ディリクレ級数$-\\zeta'(s)/\\zeta(s) = \\sum_{n=2}^\\infty \\Lambda(n)n^{-s}$の絶対収束と$\\Lambda(n) \\ge 0$の正値性が直接使えるのは開半平面$\\operatorname{Re}(s) > 1$の内部に限られ、$\\operatorname{Re}(s) \\le 1$では級数は絶対収束しません。<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->の局所不等式法は$\\sigma > 1$から$s = 1$の極の近傍に迫って対象零点の項$-\\frac{c_1}{\\sigma - \\beta}$を押し返す仕組みであるため、この不等式単独では$\\lvert\\gamma\\rvert \\to \\infty$で固定幅$\\operatorname{Re}(s) > 1 - \\varepsilon_0$全体の無零点性には届きません。
:::

<a id="fig-31-01"></a>
::: figure fig-31-01 対話型図解 31.1：無条件の誤差オーダーとリーマン予想（RH）誤差オーダーの比較
1. 比較上限$\\log_{10} X \\in [2, 18]$と表示対象（相対誤差$\\lvert\\psi(x) - x\\rvert / x$と絶対誤差$\\lvert\\pi(x) - \\operatorname{li}(x)\\rvert$）を切り替え、無条件評価（古典・ヴィノグラードフ＝コロボフ型）とリーマン予想（RH）仮定下の漸近オーダーの乖離を比べよう（定数例$c = 0.30,\\ c' = 0.30$および比例定数$1$を用いたオーダー比較であり、厳密に証明された実際の上界値ではない。また実測点の重ね描きは$x \\le 10^6$に限られる）。
2. <!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->の$\\Theta = \\sup_\\rho \\operatorname{Re}(\\rho)$に対する仮定上界$\\Theta_0 \\in [0.50, 0.95]$（条件$\\Theta \\le \\Theta_0$）を動かし、右パネルの無零点帯$\\sigma > \\Theta_0$と左パネルの<!--ref:zero-free-classical-wall#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref-->の誤差オーダー（相対誤差では$x^{\\Theta_0 - 1}(\\log x)^2$、絶対誤差では$x^{\\Theta_0}\\log x$）が連動する様子、およびある正の固定幅$\\varepsilon_0 \\in (0, \\frac{1}{2}]$の無零点半平面$\\operatorname{Re}(s) > 1 - \\varepsilon_0$なしにはいかなるべき乗改善$O(x^{1 - \\delta})$（$\\delta > 0$）の水準へも降りられないことを視覚的に確かめよう。
:::

では、この壁を越えて非自明零点を直線$\\operatorname{Re}(s) = \\frac{1}{2}$へ絞り込み、素数の誤差へ戻るにはどう進めばよいのだろうか。本書の後半では、まず有限個の数で$0$以外の割り算まで閉じる小さな舞台（有限体）で平方根規模の誤差を自力で導き、「何が効き、何が整数へ移せないか」を見分ける。そのうえで整数の問題へ戻り、**どの重み付き素数冪の和の上側だけを抑えれば零点を縛れるか**を先に定め、その和を扱うために必要な**素数の選別**と**内積による係数の数え方**を用意し、最後に一次独立なベクトルが張る**同じ体積の二乗を上と下の両方から評価して突き合わせる**ことで目標の上界を導く。第VI部〜第XVII部の道筋を、今の時点で追える問いの順に確かめておこう。

- **第VI部（<!--ch:polynomial-rings..frobenius-function-field-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->）・第VII部（<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）：有限体で平方根誤差が出る仕組みを確かめ、整数へ移せない仕組みを見分ける**
  まず有限体上の多項式で素数にあたる既約多項式を数え、ゼータ関数の辞書を作る（第VI部）。続いて奇標数（$1 + 1 \\ne 0$）の有限体上で、重根のない非定数多項式$f$と$y^2 = f(x)$から作る曲線に範囲を限り、滑らかな曲線モデルの性質は[\`[Poo06]\`](../references/bibliography.md#bib-poo06)（<!--ch:curve-models-zeta-->[第36章](./ch36-curves-and-closed-points.md)<!--/ch-->）、ゼータ関数の有理式表示と関数等式は[\`[Han96]\`](../references/bibliography.md#bib-han96)（<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->）から仮定を明示して借り、高い重複度の根を持つ補助多項式を線形代数で構成して点数の平方根誤差とこの曲線のリーマン予想を証明する（<!--ch:hasse-derivatives..stepanov-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）。最後に、この論法のどこが整数では壊れるかを確かめる。
- **第VIII部（<!--ch:landau-positivity..primes-in-progressions-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）・第IX部（<!--ch:gauss-sums-functional-eq..quadratic-twist-reduction-->[第48章](./ch48-gauss-sums-and-functional-equation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）：整数でどの量の上側を抑えれば零点を縛れるかを確定する**
  まず$\\psi(x) - x$に上からの片側上界があれば、上界から引いて調整した差が非負になることを使い、誤差を上下から挟まなくても零点の実部を抑えられることを示す（<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->）。比較用の長い区間による$\\zeta(s)$単独の帰着（<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->、[\`[Rub26]\`](../references/bibliography.md#bib-rub26)）を脇で確認したのち、余りごとに素数を分ける周期重みとディリクレ$L$関数の関数等式を整え（<!--ch:dirichlet-characters..primes-in-progressions-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->、<!--ch:gauss-sums-functional-eq..dirichlet-grh-->[第48章](./ch48-gauss-sums-and-functional-equation.md)〜[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）、主経路[\`[Ser26]\`](../references/bibliography.md#bib-ser26)に沿い、特定の周期重みでねじった素数冪残差の片側上界へ目標を絞る（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）。
- **第X部（<!--ch:number-fields..hecke-l-functions-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->）・第XI部（<!--ch:lattice-poisson-theta..lattice-theta-poincare-->[第58章](./ch58-lattice-poisson-and-theta-series.md)〜[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->）・第XII部（<!--ch:hermitian-lattices..mass-inner-product-theta-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）：素数を選別し、有限次元空間の内積で係数を取り出す舞台を作る**
  有理数に平方根などを補った数の体系と$L$関数を整え、とくに$2$次拡大では二乗に重なる有限個の分岐を除けば素数が「$2$つに分解するもの」と「分解せず残るもの」に分かれる法則を導く（第X部）。次に<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->・<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->のポアソン和とテータ反転を格子へ広げ、格子点数を係数に持つ関数を有限次元空間に収めて点数公式を導き、定数項が$0$になる尖点形式に対して内積で係数を取り出す（第XI部；<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->・<!--ref:modular-forms-theta#sec-59-1|第{n}章 §{n}.1-->[第59章 §59.1](./ch59-lattice-theta-and-modular-forms.md#sec-59-1)<!--/ref-->・<!--ref:valence-formula-eisenstein#sec-60-2|第{n}章 §{n}.2-->[第60章 §60.2](./ch60-valence-formula-and-eisenstein-series.md#sec-60-2)<!--/ref-->・<!--ref:valence-formula-eisenstein#thm-60-3|定理 {n}.3-->[定理 60.3](./ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->・<!--ref:lattice-theta-poincare#sec-61-4|第{n}章 §{n}.4-->[第61章 §61.4](./ch61-lattice-theta-and-poincare-series.md#sec-61-4)<!--/ref-->）。第XII部ではこの有限次元空間と内積の舞台を拡大した数の体系上の格子へ移し、第XIV・XV部の体積比較に備える。
- **第XIII部（<!--ch:cm-theta-behrend..admissible-data-scales-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）・第XIV部（<!--ch:theta-kernels-seesaw..gram-upper-bound-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->）・第XV部（<!--ch:doubling-rallis..grh-rh-completion-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）：体積の共通上界と分母を払う費用を合わせた量を上下から挟んで片側上界を導き、リーマン予想へ戻す**
  2026年11月公開の**レヴェント・アルポゲ**（Levent Alpöge）による原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)を再構成した[\`[Ser26]\`](../references/bibliography.md#bib-ser26)を主経路とし、まず格子上の関数の微分から「分解しない素数」による割り切れやすさを取り出し、座標の衝突を抑える疎集合の配置と$2$つの尺度を整える（第XIII部）。

  次に、移し方を変えると像の向きがどれほど重なるかを見積もるなどして十分な本数の一次独立な組を確保し、短い生成元と分母評価（後の定理A）などの外部入力も借りて、その組を送った先で内積から測るグラム行列式（体積の二乗）のどの測り方にも通用する**共通の上界**に目標の素数冪和を組み込み、あわせて分母を払うための費用も上から抑える（第XIV部）。

  さらに同じ組に対し、送った先で体積が$0$にならないこととは別に、内積と$L$関数の値の対応や拡大した数の体系で$0$でない数がすべての評価で同時には小さくなれない性質から（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)等の外部入力を明示して）、どの測り方にも通用する上界と分母を払う費用を合わせた量に**下界**を与え、同じ量を上下から挟んで<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の片側上界を導き、ディリクレ$L$関数と$\\zeta(s)$の**非自明零点**を直線$\\operatorname{Re}(s) = \\frac{1}{2}$上に確定させる（第XV部）。
- **第XVI部（<!--ch:original-main-inequality-cells..verification-stages-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->）・第XVII部（<!--ch:unconditional-consequences..least-nonresidue-primality-->[第87章](./ch87-consequences-for-primes.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->と<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）：別経路・形式検証を点検し、最初の素数の問いへ帰る**
  [\`[Rub26]\`](../references/bibliography.md#bib-rub26)の長い区間の比較経路と主経路の仮定・結論を照合し、Lean 4の命題定義と独立検査器による機械検証が保証する範囲を、人間の数学的解読・学術誌の査読・クレイ数学研究所の公式認定と区別して確かめる（第XVI部；[\`[LeanFRO26]\`](../references/bibliography.md#bib-leanfro26), [\`[Sut26]\`](../references/bibliography.md#bib-sut26), [\`[CMI26]\`](../references/bibliography.md#bib-cmi26)）。最後に素数を数える問いへ戻り、余りごとや拡大した数の体系での素数分布と素数判定の小さな証人を導き、短い区間や双子素数に残る壁を見極める（第XVII部）。

整数の大掛かりな道具を組み立てる前に、まずは小さな世界で四則演算と素因数分解の仕組みを自分の手で確かめるところから始めよう。たとえば整数を$5$で割った余りでは$0$以外のどの数にも逆数があって割り算ができるのに、$4$で割った余りでは$2 \\times 2 \\equiv 0$となって$2$で割ることができない。では、$4$個の元からなり$0$以外のすべての元で割り算ができる世界はどう作ればよいのだろうか。次の第VI部の入口となる<!--ch:polynomial-rings-->[第32章](./ch32-ideals-and-polynomial-rings.md)<!--/ch-->で、この小さな割り算の実験から出発しよう。

---

<a id="sec-31-3"></a>
## §31.3 演習問題

---

<a id="col-31-01"></a>
::: info 章末余白コラム：なぜ$x/\\log x$やルジャンドルの式では平方根誤差が見えないのか――発散する漸近級数の手計算
<!--ref:zero-free-classical-wall#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref-->では、主項を初等式$\\frac{x}{\\log x}$ではなく積分$\\operatorname{Li}(x) = \\int_2^x \\frac{dt}{\\log t}$（または$\\operatorname{li}(x)$）に取ったとき、RH仮定下で初めて誤差が$O(\\sqrt{x}\\log x)$になった。もし主項に$\\frac{x}{\\log x}$やルジャンドルの経験式$\\frac{x}{\\log x - A}$（[\`[Leg1798]\`](../references/bibliography.md#bib-legendre)、ガウスの書簡[\`[Gau1849]\`](../references/bibliography.md#bib-gauss1849)）を使い続けたら何が起きるか、<!--ex:pnt#exr-30-1|第{n}章 問題 {n}.1-->[第30章 問題 30.1](../exercises/ex30.md#exr-30-1)<!--/ex-->の部分積分からあと$2$段だけ手で進めて見比べてみよう。

$\\frac{d}{dt}\\bigl((\\log t)^{-k}\\bigr) = -k\\,t^{-1}(\\log t)^{-k - 1}$ゆえ部分積分を$3$回繰り返すと、階乗が分子に現れて

$$
\\operatorname{Li}(x)
= \\frac{x}{\\log x} + \\frac{1!\\,x}{(\\log x)^2} + \\frac{2!\\,x}{(\\log x)^3} + O\\!\\left(\\frac{x}{(\\log x)^4}\\right)
$$

となる。一方、ルジャンドル型の分数を等比級数で展開すると

$$
\\frac{x}{\\log x - A}
= \\frac{x}{\\log x} + \\frac{A\\,x}{(\\log x)^2} + \\frac{A^2\\,x}{(\\log x)^3} + O\\!\\left(\\frac{x}{(\\log x)^4}\\right)
$$

である。第$2$項を合わせるには$A = 1$を選ぶほかないが、$A = 1$と置いた瞬間に第$3$項の係数は$1^2 = 1$となって$\\operatorname{Li}(x)$の$2! = 2$と食い違い、差$\\operatorname{Li}(x) - \\frac{x}{\\log x - 1} \\sim \\frac{x}{(\\log x)^3}$が残ってしまう。これは$\\sqrt{x}\\log x$より桁違いに大きく、零点の波を丸ごと覆い隠す。

では部分積分を無限回続けて級数$\\sum_{k = 1}^\\infty \\frac{(k - 1)!\\,x}{(\\log x)^k}$を主項にすればよいかと言えば、任意の固定した$x > 1$で比は$\\frac{k}{\\log x} \\xrightarrow{k \\to \\infty} \\infty$と発散する。実際$\\log x = 4$（$x = e^4 \\approx 54.6$）で第$k$項の係数$a_k := \\frac{(k - 1)!}{4^k}$を計算すると、$k = 1, 2, 3, 4$までは$\\frac{1}{4},\\ \\frac{1}{16},\\ \\frac{1}{32},\\ \\frac{3}{128}$と縮むものの、$k = 5$で$\\frac{24}{1024} = \\frac{3}{128}$と底を打ち、$k = 6$では$\\frac{15}{512}$へと跳ね上がって無限大へ発散してしまう。ここで例示した固定項数の打ち切りやその漸近展開をそのまま無限に足す方法では、初等分数式の有限和でも無限級数でも代用できず、積分$\\operatorname{Li}(x)$そのものを据えて初めて、RH仮定下の平方根規模の零点スペクトルが姿を見せるのである。
:::
`,i=`# 第<!--chnum:zero-free-classical-wall-->31<!--/chnum-->章 演習問題

<a id="exr-31-1"></a>
### 問題 31.1（証明・応用｜★★★）
<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](../chapters/ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->の思想を、$\\Lambda(n)$からメビウス関数$\\mu(n)$の部分和$M(x) := \\sum_{n \\le x}\\mu(n)$へ移し替え、さらに<!--ex:riemann-prime-formula#exr-29-1|第{n}章 問題 {n}.1-->[第29章 問題 29.1](./ex29.md#exr-29-1)<!--/ex-->で予告した2つの古典級数公式を導こう。

1. <!--ex:perron-distributions#exr-26-3|第{n}章 問題 {n}.3-->[第26章 問題 26.3](./ex26.md#exr-26-3)<!--/ex-->の打ち切りペロン公式（半整数$x_* = \\lfloor x\\rfloor + \\frac{1}{2} \\ge \\frac{5}{2}$で$M(x) = M_0(x_*)$、$c = 1 + \\frac{1}{\\log x_*}$）において、<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](../chapters/ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->と<!--ex:pnt#exr-30-2|問題 {n}.2-->[問題 30.2](./ex30.md#exr-30-2)<!--/ex--> (2)から定数$c_4 > 0$を十分小さく選び、積分路を$\\sigma_T := 1 - \\frac{c_4}{(\\log(T + 2))^9}$（$T \\ge 2$）へ左に移動して垂直辺・水平辺を評価することにより、すべての$x \\ge 2$に対してある定数$c' > 0$で

   $$
   M(x) = O\\!\\left(x\\exp\\bigl(-c'(\\log x)^{1/10}\\bigr)\\right)
   $$

   となることを証明せよ（注：ボレル＝カラテオドリの補題によるより精密な評価を使えば$O(x\\exp(-c'\\sqrt{\\log x}))$まで強まるが、本問の手法のみで以下の級数収束には十分である）。
2. (1)の評価から$M(t) \\ll \\frac{t}{(\\log(t + 2))^2}$が得られることを用い、アーベルの部分和分

   $$
   \\sum_{n = 1}^{N} \\frac{\\mu(n)}{n}
   = \\frac{M(N)}{N} + \\int_1^N \\frac{M(t)}{t^2}\\,dt
   $$

   と$\\sigma \\in (1, 2]$での一様な尾部評価により、

   $$
   \\sum_{n = 1}^{\\infty} \\frac{\\mu(n)}{n} = 0
   $$

   を厳密に証明せよ。
3. 同様に(1)から$M(t) \\ll \\frac{t}{(\\log(t + 2))^3}$（$t \\ge 1$）が得られることを用い、関数$\\frac{\\log t}{t^\\sigma}$（$1 \\le \\sigma \\le 2$）に対するアーベルの部分和分と$1 \\le \\sigma \\le 2$での一様な尾部評価により、

   $$
   \\sum_{n = 1}^{\\infty} \\frac{\\mu(n)\\log n}{n}
   = -\\left(\\frac{1}{\\zeta}\\right)'(1) = -1
   $$

   を厳密に証明せよ（<!--ex:riemann-prime-formula#exr-29-1|第{n}章 問題 {n}.1-->[第29章 問題 29.1](./ex29.md#exr-29-1)<!--/ex-->との接続）。

::: details ヒント
1. $x_* = \\lfloor x\\rfloor + \\frac{1}{2} \\ge \\frac{5}{2}$ゆえ$1 < c = 1 + \\frac{1}{\\log x_*} \\le 1 + \\frac{1}{\\log(5/2)} < 3$。<!--ex:pnt#exr-30-2|第{n}章 問題 {n}.2-->[第30章 問題 30.2](./ex30.md#exr-30-2)<!--/ex--> (2)により$2 \\le \\lvert t\\rvert \\le T$では$\\sigma_T \\ge 1 - \\frac{c_4}{(\\log(\\lvert t\\rvert + 2))^9}$が成り立つため、$\\sigma \\in [\\sigma_T, c]$で$\\lvert 1/\\zeta(\\sigma + it)\\rvert \\ll (\\log(\\lvert t\\rvert + 2))^7 \\le (\\log(T + 2))^7$であり、低い矩形$[1 - \\delta_0, 3] \\times [-2, 2]$上も<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](../chapters/ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (2)と$s = 1$の極（そこでは正則に延長され、正則延長値$(1/\\zeta)(1) = 0$をとる！）により$\\delta_0 > 0$と$c_4 > 0$を小さく選べば$1/\\zeta(s)$は有界定数$O(1)$で抑えられる。よって上下水平辺は$\\ll \\frac{x(\\log(T + 2))^7}{T}$、左垂直辺は$\\lvert s\\rvert^{-1} \\ll (1 + \\lvert t\\rvert)^{-1}$の積分から$\\ll x^{\\sigma_T}(\\log(T + 2))^8$！ $\\log T = (\\frac{c_4}{2}\\log x)^{1/10}$とおき、$\\frac{\\log(T + 2)}{\\log T} \\to 1$と多項式吸収$u^{10} e^{-u/2} = O(1)$を使う。
2. $\\lvert M(t)\\rvert / t^2 \\ll t^{-1}(\\log(t + 2))^{-2}$は$[1, \\infty)$で広義絶対可積分ゆえ、$N \\to \\infty$で部分和$\\sum_{n=1}^N \\frac{\\mu(n)}{n}$は有限極限$S := \\int_1^\\infty \\frac{M(t)}{t^2}\\,dt$に収束する。同じ部分和分を$s = \\sigma \\in (1, 2]$に施し、$M(t)$の区分的連続性と一様な尾部評価で$\\sigma \\to 1+$をとれば$S = \\lim_{\\sigma \\to 1+}\\frac{1}{\\zeta(\\sigma)} = 0$が従う！
3. $f_\\sigma(t) := \\frac{\\log t}{t^\\sigma}$の微分は$f_\\sigma'(t) = \\frac{1 - \\sigma\\log t}{t^{\\sigma + 1}}$ゆえ、$\\sum_{n=1}^N \\frac{\\mu(n)\\log n}{n^\\sigma} = \\frac{M(N)\\log N}{N^\\sigma} + \\int_1^N M(t)\\frac{\\sigma\\log t - 1}{t^{\\sigma + 1}}\\,dt$。$M(t) \\ll t(\\log(t + 2))^{-3}$より被積分関数は$1 \\le \\sigma \\le 2$で一様に$\\ll t^{-1}(\\log(t + 2))^{-2}$で抑えられる！ $\\sigma \\to 1+$をとると左辺は$-\\lim_{\\sigma \\to 1+}(1/\\zeta)'(\\sigma)$であり、$g(s) = (s - 1)\\zeta(s)$が$s = 1$で正則かつ$g(1) = 1$であることから、正則延長値$(1/\\zeta)(1) = 0$および$(1/\\zeta)'(1) = \\lim_{s \\to 1}\\frac{1}{(s - 1)\\zeta(s)} = 1$が出る！
:::

::: details 解答
1. $x \\ge 2$に対して半整数$x_* := \\lfloor x\\rfloor + \\frac{1}{2}$をとると$x_* \\ge \\frac{5}{2}$、$x_* \\asymp x$、$M(x) = M_0(x_*)$、$\\langle x_*\\rangle = \\frac{1}{2}$である。$c := 1 + \\frac{1}{\\log x_*}$とおくと$1 < c \\le 1 + \\frac{1}{\\log(5/2)} < 3$かつ$x_*^c = e\\,x_* \\asymp x$であり、<!--ex:perron-distributions#exr-26-3|第{n}章 問題 {n}.3-->[第26章 問題 26.3](./ex26.md#exr-26-3)<!--/ex-->より任意の$T \\ge 2$に対して

   $$
   \\begin{aligned}
   M(x)
   &= \\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT} \\frac{1}{\\zeta(s)}\\frac{x_*^s}{s}\\,ds \\\\
   &\\quad + O\\!\\left(\\frac{x\\log x}{T}\\right).
   \\end{aligned}
   $$

   <!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](../chapters/ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (2)の定数$c_0 > 0$に対して$\\delta_0 := \\frac{c_0}{\\log 4} > 0$とおくと、$\\lvert t\\rvert \\le 2$では$1 - \\frac{c_0}{\\log(\\lvert t\\rvert + 2)} \\le 1 - \\delta_0$であるため、閉矩形$[1 - \\delta_0, 3] \\times [-2, 2]$には$\\zeta(s)$の零点が1つもなく、また$s = 1$は単純極ゆえ$1/\\zeta(s) = \\frac{s - 1}{(s - 1)\\zeta(s)}$は$s = 1$へ正則に延長され、その正則延長値は$(1/\\zeta)(1) = 0$である。よって$1/\\zeta(s)$は$[1 - \\delta_0, 3] \\times [-2, 2]$の開近傍上で正則であり、ある定数$M_0 > 0$で$\\lvert 1/\\zeta(s)\\rvert \\le M_0$（$s \\in [1 - \\delta_0, 3] \\times [-2, 2]$）と抑えられる。

   次に<!--ex:pnt#exr-30-2|第{n}章 問題 {n}.2-->[第30章 問題 30.2](./ex30.md#exr-30-2)<!--/ex--> (2)の定数$c_4 > 0$を必要ならさらに小さく取り直し、すべての$T \\ge 2$で$\\sigma_T := 1 - \\frac{c_4}{(\\log(T + 2))^9} \\ge \\max(1 - \\delta_0, \\frac{3}{4})$となるようにする。すると$[\\sigma_T, c] \\subset [1 - \\delta_0, 3]$であり、$2 \\le \\lvert t\\rvert \\le T$上では$\\sigma_T \\ge 1 - \\frac{c_4}{(\\log(\\lvert t\\rvert + 2))^9}$が成り立つため<!--ex:pnt#exr-30-2|第{n}章 問題 {n}.2-->[第30章 問題 30.2](./ex30.md#exr-30-2)<!--/ex--> (2)より$\\zeta(s) \\ne 0$かつ$\\lvert 1/\\zeta(s)\\rvert \\ll (\\log(\\lvert t\\rvert + 2))^7 \\le (\\log(T + 2))^7$、$\\lvert t\\rvert \\le 2$上では$\\lvert 1/\\zeta(s)\\rvert \\le M_0$が成り立つ。さらに$\\sigma_T \\ge \\frac{3}{4} > 0$ゆえ$s = 0$は長方形の外にあるから、被積分関数$\\frac{1}{\\zeta(s)}\\frac{x_*^s}{s}$は閉長方形$[\\sigma_T, c] \\times [-T, T]$の開近傍で正則であり、コーシーの積分定理（<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->）により積分路を左辺と上下の水平辺へ移せる。

   水平辺$[\\sigma_T, c] \\pm iT$上の積分は$\\lvert s\\rvert \\ge T$と$\\int_{\\sigma_T}^c x_*^\\sigma\\,d\\sigma \\le (c - \\sigma_T)x_*^c \\ll x$より

   $$
   \\ll \\frac{(\\log(T + 2))^7}{T}\\,x
   $$

   で抑えられる。左垂直辺$s = \\sigma_T + it$（$-T \\le t \\le T$）上では、$\\sigma_T \\ge \\frac{3}{4}$より$\\lvert s\\rvert = \\sqrt{\\sigma_T^2 + t^2} \\ge \\frac{1}{\\sqrt{2}}(\\frac{3}{4} + \\lvert t\\rvert) \\gg 1 + \\lvert t\\rvert$、すなわち$\\lvert s\\rvert^{-1} \\ll (1 + \\lvert t\\rvert)^{-1}$であり、また$x_*^{\\sigma_T} \\le (x + 1)^{\\sigma_T} = (x + 1)(x + 1)^{\\sigma_T - 1} \\le (x + 1)\\exp\\!\\left(-\\frac{c_4\\log x}{(\\log(T + 2))^9}\\right)$ゆえ、

   $$
   \\begin{aligned}
   &\\ll x_*^{\\sigma_T}\\bigl(\\log(T + 2)\\bigr)^7 \\int_{-T}^{T} \\frac{dt}{1 + \\lvert t\\rvert} \\\\
   &\\ll x\\exp\\!\\left(-\\frac{c_4\\log x}{\\bigl(\\log(T + 2)\\bigr)^9}\\right)\\bigl(\\log(T + 2)\\bigr)^8.
   \\end{aligned}
   $$

   ここで$x$に対して$\\log T := \\bigl(\\frac{c_4}{2}\\log x\\bigr)^{1/10}$と選ぶ。$x \\to \\infty$のとき$T \\to \\infty$であり$\\frac{\\log(T + 2)}{\\log T} = 1 + \\frac{\\log(1 + 2/T)}{\\log T} \\to 1$となるため、十分大きい$x_0 \\ge 2$をとればすべての$x \\ge x_0$で$T \\ge 2$かつ$\\bigl(\\frac{\\log(T + 2)}{\\log T}\\bigr)^9 \\le 2$が成り立つ。このとき

   $$
   \\begin{aligned}
   \\frac{c_4\\log x}{\\bigl(\\log(T + 2)\\bigr)^9}
   &\\ge \\frac{c_4\\log x}{2(\\log T)^9} \\\\
   &= \\left(\\frac{c_4}{2}\\log x\\right)^{1/10} \\\\
   &= \\log T
   \\end{aligned}
   $$

   となる。$u := \\log T = \\bigl(\\frac{c_4}{2}\\log x\\bigr)^{1/10}$とおくと$\\log x = \\frac{2}{c_4}u^{10}$かつ$\\log(T + 2) \\ll u$ゆえ、垂直辺・水平辺・ペロン誤差を合わせた全体は

   $$
   \\begin{aligned}
   \\bigl\\lvert M(x)\\bigr\\rvert
   &\\ll x\\bigl(u^{10} + u^8 + u^7\\bigr)e^{-u} \\\\
   &\\ll x\\bigl(u^{10} e^{-u/2}\\bigr)e^{-u/2} \\\\
   &\\ll x\\exp\\bigl(-c'(\\log x)^{1/10}\\bigr)
   \\end{aligned}
   $$

   と抑えられる（ただし$c' := \\frac{1}{2}(\\frac{c_4}{2})^{1/10} > 0$とし、$u^{10}e^{-u/2}$の$[0, \\infty)$上の有界性で多項式因子を吸収した）。有限区間$2 \\le x < x_0$は暗黙定数に吸収して、すべての$x \\ge 2$で$M(x) = O\\!\\left(x\\exp(-c'(\\log x)^{1/10})\\right)$が証明された。

2. 整数$N \\ge 2$に対してアーベルの部分和分（<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->）を行うと、

   $$
   \\sum_{n = 1}^{N} \\frac{\\mu(n)}{n}
   = \\frac{M(N)}{N} + \\int_1^N \\frac{M(t)}{t^2}\\,dt.
   $$

   (1)より$v := (\\log t)^{1/10}$として$v^{20} e^{-c' v} = O(1)$を用いれば、すべての$t \\ge 1$で$\\lvert M(t)\\rvert \\ll t\\bigl(\\log(t + 2)\\bigr)^{-2}$が成り立つ（$1 \\le t < 2$では$\\lvert M(t)\\rvert = 1$）。よって$\\lim_{N \\to \\infty}\\frac{M(N)}{N} = 0$かつ$\\int_1^\\infty \\frac{\\lvert M(t)\\rvert}{t^2}\\,dt < \\infty$ゆえ、無限級数$S := \\sum_{n=1}^\\infty \\frac{\\mu(n)}{n} = \\int_1^\\infty \\frac{M(t)}{t^2}\\,dt$は収束する。

   この和$S$の値を確定するため、任意の$\\sigma \\in (1, 2]$で同じアーベルの部分和分を$n^{-\\sigma}$へ行うと（$M(N)N^{-\\sigma} \\to 0$より）、

   $$
   \\begin{aligned}
   \\frac{1}{\\zeta(\\sigma)}
   &= \\sum_{n = 1}^{\\infty} \\frac{\\mu(n)}{n^\\sigma} \\\\
   &= \\sigma\\int_1^\\infty \\frac{M(t)}{t^{1 + \\sigma}}\\,dt.
   \\end{aligned}
   $$

   ここで$M(t)$は各有限区間$[1, B]$上で区分的連続（とくに有界）であり、すべての$\\sigma \\in (1, 2]$と$t \\ge 1$に対して$\\lvert M(t)t^{-1 - \\sigma}\\rvert \\le \\frac{\\lvert M(t)\\rvert}{t^2}$が成り立つ。任意の$\\varepsilon > 0$に対し十分大きい$B \\ge 2$を選んで$\\int_B^\\infty \\frac{\\lvert M(t)\\rvert}{t^2}\\,dt < \\varepsilon$とすれば、区間$[1, B]$上では$t^{1 - \\sigma} \\to 1$（$\\sigma \\to 1+$）が一様収束するため、

   $$
   \\begin{aligned}
   &\\left\\lvert \\int_1^B \\frac{M(t)}{t^{1 + \\sigma}}\\,dt
   - \\int_1^B \\frac{M(t)}{t^2}\\,dt \\right\\rvert \\\\
   &\\quad \\le \\left(\\sup_{t \\in [1, B]} \\lvert t^{1 - \\sigma} - 1\\rvert\\right)
   \\int_1^B \\frac{\\lvert M(t)\\rvert}{t^2}\\,dt \\\\
   &\\quad \\xrightarrow{\\sigma \\to 1+} 0.
   \\end{aligned}
   $$

   残余の尾部も$\\sigma \\in (1, 2]$に依らず一様に$2\\varepsilon$未満に抑えられるため（あるいは<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (2)より）、

   $$
   \\begin{aligned}
   \\lim_{\\sigma \\to 1+} \\sigma\\int_1^\\infty \\frac{M(t)}{t^{1 + \\sigma}}\\,dt
   &= \\int_1^\\infty \\frac{M(t)}{t^2}\\,dt \\\\
   &= S.
   \\end{aligned}
   $$

   一方$\\lim_{\\sigma \\to 1+}\\zeta(\\sigma) = +\\infty$ゆえ$\\lim_{\\sigma \\to 1+}\\frac{1}{\\zeta(\\sigma)} = 0$。したがって$\\sum_{n=1}^\\infty \\frac{\\mu(n)}{n} = S = 0$が証明された。

3. 再び(1)から$v^{30} e^{-c' v} = O(1)$（$v = (\\log t)^{1/10}$）を用いて、すべての$t \\ge 1$に対して

   $$
   \\bigl\\lvert M(t)\\bigr\\rvert
   \\ll \\frac{t}{\\bigl(\\log(t + 2)\\bigr)^3}
   $$

   を得る。任意の$\\sigma \\in [1, 2]$と整数$N \\ge 2$に対し、$f_\\sigma(t) := \\frac{\\log t}{t^\\sigma} \\in C^1([1, N])$（$f_\\sigma'(t) = \\frac{1 - \\sigma\\log t}{t^{\\sigma + 1}}$）へアーベルの部分和分を適用すると、

   $$
   \\begin{aligned}
   \\sum_{n = 1}^{N} \\frac{\\mu(n)\\log n}{n^\\sigma}
   &= \\frac{M(N)\\log N}{N^\\sigma} \\\\
   &\\quad + \\int_1^N M(t)\\,\\frac{\\sigma\\log t - 1}{t^{\\sigma + 1}}\\,dt.
   \\end{aligned}
   $$

   すべての$\\sigma \\in [1, 2]$に対して境界項は$\\left\\lvert \\frac{M(N)\\log N}{N^\\sigma}\\right\\rvert \\ll \\frac{\\log N}{(\\log(N + 2))^3} \\xrightarrow{N \\to \\infty} 0$であり、被積分関数も$1 \\le \\sigma \\le 2$で一様に

   $$
   \\begin{aligned}
   \\left\\lvert M(t)\\,\\frac{\\sigma\\log t - 1}{t^{\\sigma + 1}}\\right\\rvert
   &\\le \\lvert M(t)\\rvert\\,\\frac{2\\log t + 1}{t^2} \\\\
   &\\ll \\frac{1}{t\\bigl(\\log(t + 2)\\bigr)^2}
   \\end{aligned}
   $$

   と広義可積分関数で抑えられる。とくに$\\sigma = 1$で$N \\to \\infty$とすれば、級数

   $$
   \\begin{aligned}
   S_1
   &:= \\sum_{n = 1}^{\\infty} \\frac{\\mu(n)\\log n}{n} \\\\
   &= \\int_1^\\infty M(t)\\,\\frac{\\log t - 1}{t^2}\\,dt
   \\end{aligned}
   $$

   が収束する。一方、$\\sigma \\in (1, 2]$では<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (1), (2)の項別微分により

   $$
   \\begin{aligned}
   \\left(\\frac{1}{\\zeta}\\right)'(\\sigma)
   &= -\\sum_{n = 1}^{\\infty} \\frac{\\mu(n)\\log n}{n^\\sigma} \\\\
   &= -\\int_1^\\infty M(t)\\,\\frac{\\sigma\\log t - 1}{t^{\\sigma + 1}}\\,dt.
   \\end{aligned}
   $$

   (2)と同じく、任意の固定した$B \\ge 2$に対して区間$[1, B]$上で$M(t)$は区分的連続かつ$\\frac{\\sigma\\log t - 1}{t^{\\sigma + 1}} \\to \\frac{\\log t - 1}{t^2}$（$\\sigma \\to 1+$）が一様収束し、$[B, \\infty)$上の尾部は$1 \\le \\sigma \\le 2$で一様に$\\ll \\int_B^\\infty \\frac{dt}{t(\\log(t + 2))^2} \\xrightarrow{B \\to \\infty} 0$となるため、

   $$
   \\begin{aligned}
   S_1
   &= \\lim_{\\sigma \\to 1+} \\int_1^\\infty M(t)\\,\\frac{\\sigma\\log t - 1}{t^{\\sigma + 1}}\\,dt \\\\
   &= -\\lim_{\\sigma \\to 1+} \\left(\\frac{1}{\\zeta}\\right)'(\\sigma).
   \\end{aligned}
   $$

   最後に<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)より$g(s) := (s - 1)\\zeta(s)$は$s = 1$の近傍で正則かつ$g(1) = 1 \\ne 0$であるから、$\\frac{1}{\\zeta(s)} = \\frac{s - 1}{g(s)}$は$s = 1$の近傍へ正則に延長され、その正則延長値は$(1/\\zeta)(1) = 0$であり、その導関数は連続で

   $$
   \\begin{aligned}
   \\left(\\frac{1}{\\zeta}\\right)'(1)
   &= \\lim_{s \\to 1} \\frac{1/\\zeta(s) - 0}{s - 1} \\\\
   &= \\lim_{s \\to 1} \\frac{1}{g(s)} \\\\
   &= \\frac{1}{g(1)} = 1.
   \\end{aligned}
   $$

   よって$\\sum_{n=1}^\\infty \\frac{\\mu(n)\\log n}{n} = S_1 = -\\bigl(\\frac{1}{\\zeta}\\bigr)'(1) = -1$が厳密に証明された。$\\blacksquare$
:::

---

<a id="exr-31-2"></a>
### 問題 31.2（証明｜★★★）
メルテンスの不等式$3 + 4\\cos\\theta + \\cos 2\\theta \\ge 0$を一般の固定した非負三角多項式に拡張しても、<!--ref:pnt#sec-30-1|第{n}章 §{n}.1-->[第30章 §30.1](../chapters/ch30-pnt-and-classical-wall.md#sec-30-1)<!--/ref-->と同じ形の局所不等式だけでは$\\operatorname{Re}(s) = 1 - \\varepsilon_0$の固定幅へ届かないことを検証しよう。次数$d \\ge 1$を固定し、実数係数$c_0 > 0$および$c_k \\ge 0$（$1 \\le k \\le d$）を持つ有限コサイン多項式

$$
P(\\theta) := \\sum_{k = 0}^{d} c_k \\cos(k\\theta)
$$

がすべての$\\theta \\in \\mathbb{R}$で$P(\\theta) \\ge 0$を満たすとする。

1. $P(\\theta)$に$1 - \\cos\\theta \\ge 0$を掛けて区間$[0, 2\\pi]$で積分することにより、必ず

   $$
   c_0 \\ge \\frac{1}{2}c_1
   $$

   が成り立ち、しかも$c_0 > 0$の三角多項式$P(\\theta)$では等号が成立せず厳密に$c_0 > \\frac{1}{2}c_1$（すなわち$\\frac{c_1}{c_0} < 2$）となることを証明せよ。さらに整数$m \\ge 2$に対する**フェイェール核**$K_m(\\theta) := \\frac{1}{m}\\left\\lvert \\sum_{j=0}^{m-1} e^{ij\\theta}\\right\\rvert^2$を展開して係数比が$\\frac{c_1}{c_0} = 2\\bigl(1 - \\frac{1}{m}\\bigr)$となることを確かめ、上界$2$が極限で最良であることを確認せよ（参考：メルテンスの例では$\\frac{c_1}{c_0} = \\frac{4}{3}$である）。
2. この固定した$P(\\theta)$を<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](../chapters/ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (2)と同じ手続きで$\\tau = 0, \\gamma, 2\\gamma, \\dots, d\\gamma$（$\\gamma \\ge 2$、$1 < \\sigma \\le 2$）に適用し、極$s = 1$と対象零点$\\rho = \\beta + i\\gamma$の項だけを残すと、固定した定数$C_P > 0$に対して

   $$
   0 \\le \\frac{c_0}{\\sigma - 1} - \\frac{c_1}{\\sigma - \\beta} + C_P \\log(\\gamma + 2)
   $$

   の形が得られる。$\\alpha := (\\sigma - 1)\\log(\\gamma + 2) > 0$とおいてこの不等式から従う$1 - \\beta$の下界を$F(\\alpha) := \\alpha\\left(\\frac{c_1}{c_0 + C_P\\alpha} - 1\\right)$で表し、$c_1 \\le c_0$では正の幅が得られないこと、また$c_1 > c_0$のときの$F(\\alpha)$の正の最大値を求めよ。さらに、任意の$0 < \\varepsilon_0 < 1$に対して、このタイプの局所不等式単独では帯領域$\\operatorname{Re}(s) > 1 - \\varepsilon_0$の内側の仮想点（たとえば$\\beta = 1 - \\frac{\\varepsilon_0}{2}$）さえ排除できず、したがって固定幅$\\operatorname{Re}(s) > 1 - \\varepsilon_0$全体の無零点性を導けないことを示せ。

::: details ヒント
1. $\\cos(m\\theta)$（$m \\ge 1$）の$[0, 2\\pi]$上の積分は$0$であり、$\\int_0^{2\\pi} \\cos(k\\theta)\\cos\\theta\\,d\\theta$は$k = 1$のときのみ$\\pi$、他の$k \\ne 1$では$0$になる！ よって$0 \\le \\int_0^{2\\pi} P(\\theta)(1 - \\cos\\theta)\\,d\\theta = 2\\pi c_0 - \\pi c_1$。等号なら非負連続関数$P(\\theta)(1 - \\cos\\theta) \\equiv 0$から$P \\equiv 0$（$c_0 = 0$）となり矛盾する。フェイェール核は$\\left\\lvert \\sum_{j=0}^{m-1} e^{ij\\theta}\\right\\rvert^2 = \\sum_{j,\\ell=0}^{m-1} e^{i(j-\\ell)\\theta}$を差$k = j - \\ell$ごとにまとめれば展開できる！
2. 不等式を書き換えると$\\frac{c_1}{\\sigma - \\beta} \\le \\frac{c_0}{\\sigma - 1} + C_P\\log(\\gamma + 2) = \\frac{c_0 + C_P\\alpha}{\\alpha}\\log(\\gamma + 2)$である（$1 < \\sigma \\le 2$ゆえ$\\alpha = (\\sigma - 1)\\log(\\gamma + 2) \\in (0, \\log(\\gamma + 2)]$）。$c_1 = 0$も許されるため逆数はとらず、両辺の正の分母$\\sigma - \\beta > 0$と$(c_0 + C_P\\alpha)\\log(\\gamma + 2) > 0$を払って$\\sigma - \\beta \\ge \\frac{c_1\\alpha}{(c_0 + C_P\\alpha)\\log(\\gamma + 2)}$とし、両辺から$\\sigma - 1 = \\frac{\\alpha}{\\log(\\gamma + 2)}$を引くと$1 - \\beta \\ge \\frac{F(\\alpha)}{\\log(\\gamma + 2)}$を得る！ $c_1 > c_0$のとき$F'(\\alpha) = \\frac{c_0 c_1}{(c_0 + C_P\\alpha)^2} - 1 = 0$を解けば最大点$\\alpha_* = \\frac{\\sqrt{c_0 c_1} - c_0}{C_P}$と最大値$\\frac{(\\sqrt{c_1} - \\sqrt{c_0})^2}{C_P}$が求まる。なお$C_P$も$P$に依存するため、$c_1/c_0$を$2$に近づけるだけで定数が改善するとは言えない点に注意。最後の主張は、任意の$0 < \\varepsilon_0 < 1$に対して帯の内側の仮想点$\\beta = 1 - \\frac{\\varepsilon_0}{2}$とおき、すべての$1 < \\sigma \\le 2$で$\\frac{c_1}{\\sigma - \\beta} \\le \\frac{2c_1}{\\varepsilon_0}$となることから、十分大きい$\\gamma$では$C_P\\log(\\gamma + 2)$だけで上回ることを確かめればよい！
:::

::: details 解答
1. 任意の$\\theta \\in \\mathbb{R}$で$P(\\theta) \\ge 0$かつ$1 - \\cos\\theta \\ge 0$ゆえ、積$P(\\theta)(1 - \\cos\\theta) \\ge 0$も連続な非負関数である。三角関数の直交性$\\int_0^{2\\pi} \\cos(k\\theta)\\,d\\theta = 0$（$k \\ge 1$）および$\\int_0^{2\\pi} \\cos(k\\theta)\\cos\\theta\\,d\\theta = \\pi\\,\\delta_{k, 1}$（$k \\ge 0$）を用いて積分すると、

   $$
   0 \\le \\int_0^{2\\pi} P(\\theta)(1 - \\cos\\theta)\\,d\\theta
   = 2\\pi c_0 - \\pi c_1
   $$

   を得るため、$c_0 \\ge \\frac{1}{2}c_1$が成り立つ。もしここで等号$c_0 = \\frac{1}{2}c_1$が成立したとすると、$\\int_0^{2\\pi} P(\\theta)(1 - \\cos\\theta)\\,d\\theta = 0$となるが、$P(\\theta)(1 - \\cos\\theta)$は連続かつ非負ゆえ、すべての$\\theta \\in [0, 2\\pi]$で$P(\\theta)(1 - \\cos\\theta) = 0$でなければならない。すると$\\theta \\in (0, 2\\pi)$では$1 - \\cos\\theta > 0$ゆえ$P(\\theta) = 0$、連続性より$P(\\theta) \\equiv 0$となり、$c_0 = \\frac{1}{2\\pi}\\int_0^{2\\pi} P(\\theta)\\,d\\theta = 0$となって仮定$c_0 > 0$に反する！ したがって常に厳密に$c_0 > \\frac{1}{2}c_1$（$\\frac{c_1}{c_0} < 2$）が成り立つ。

   さらに整数$m \\ge 2$に対するフェイェール核を展開すると、$j = \\ell$となる組が$m$個、$\\lvert j - \\ell\\rvert = k$（$1 \\le k \\le m - 1$）となる組が$j - \\ell = +k$と$-k$でそれぞれ$m - k$個ずつ現れるため、

   $$
   \\begin{aligned}
   K_m(\\theta)
   &:= \\frac{1}{m}\\left\\lvert \\sum_{j = 0}^{m - 1} e^{i j \\theta}\\right\\rvert^2 \\\\
   &= \\frac{1}{m}\\sum_{j = 0}^{m - 1}\\sum_{\\ell = 0}^{m - 1} e^{i(j - \\ell)\\theta} \\\\
   &= 1 + \\frac{1}{m}\\sum_{k = 1}^{m - 1} (m - k)\\bigl(e^{ik\\theta} + e^{-ik\\theta}\\bigr) \\\\
   &= 1 + 2\\sum_{k = 1}^{m - 1} \\left(1 - \\frac{k}{m}\\right)\\cos(k\\theta) \\ge 0.
   \\end{aligned}
   $$

   これは非負係数$c_0 = 1,\\ c_k = 2\\bigl(1 - \\frac{k}{m}\\bigr) > 0$を持つ非負コサイン多項式であり、係数比は

   $$
   \\frac{c_1}{c_0} = 2\\left(1 - \\frac{1}{m}\\right) \\xrightarrow{m \\to \\infty} 2
   $$

   となるため、上界$\\frac{c_1}{c_0} < 2$は極限において最良である。

2. 固定した$P(\\theta)$および固定した$C_P > 0$に対し、$\\gamma \\ge 2$かつ$1 < \\sigma \\le 2$で不等式

   $$
   \\frac{c_1}{\\sigma - \\beta}
   \\le \\frac{c_0}{\\sigma - 1} + C_P \\log(\\gamma + 2)
   $$

   が成り立つとする。$\\alpha := (\\sigma - 1)\\log(\\gamma + 2)$とおくと、$1 < \\sigma \\le 2$は$0 < \\alpha \\le \\log(\\gamma + 2)$と同値であり、右辺は$\\frac{c_0 + C_P\\alpha}{\\alpha}\\log(\\gamma + 2)$となる。ここで$c_1 = 0$の場合もあり得るため逆数はとらず、両辺の正の分母$\\sigma - \\beta > 0$と$(c_0 + C_P\\alpha)\\log(\\gamma + 2) > 0$を払って整理すると

   $$
   \\sigma - \\beta
   \\ge \\frac{c_1\\alpha}{(c_0 + C_P\\alpha)\\log(\\gamma + 2)}
   $$

   となり、さらに$\\sigma - 1 = \\frac{\\alpha}{\\log(\\gamma + 2)}$を引いて

   $$
   \\begin{aligned}
   1 - \\beta &\\ge \\frac{F(\\alpha)}{\\log(\\gamma + 2)}, \\\\
   F(\\alpha) &:= \\alpha\\left(\\frac{c_1}{c_0 + C_P\\alpha} - 1\\right)
   \\end{aligned}
   $$

   を得る。

   - **$c_1 \\le c_0$の場合**
     任意の$\\alpha > 0$で$c_0 + C_P\\alpha > c_0 \\ge c_1$ゆえ$\\frac{c_1}{c_0 + C_P\\alpha} < 1$、したがって$F(\\alpha) < 0$となる。よってこの不等式から正の無零点幅$1 - \\beta > 0$はまったく得られない。
   - **$c_1 > c_0$の場合**
     (1)より$c_0 < c_1 < 2c_0$である。$\\alpha > 0$上で$F(\\alpha) = \\frac{c_1\\alpha}{c_0 + C_P\\alpha} - \\alpha$を微分すると、

     $$
     \\begin{aligned}
     F'(\\alpha) &= \\frac{c_0 c_1}{(c_0 + C_P\\alpha)^2} - 1, \\\\
     F''(\\alpha) &= -\\frac{2 c_0 c_1 C_P}{(c_0 + C_P\\alpha)^3} < 0.
     \\end{aligned}
     $$

     したがって$F(\\alpha)$は$(0, \\infty)$上で狭義凹であり、唯一の停留点

     $$
     \\alpha_* := \\frac{\\sqrt{c_0 c_1} - c_0}{C_P} > 0
     $$

     において正の最大値

     $$
     \\begin{aligned}
     F(\\alpha_*)
     &= \\frac{\\sqrt{c_0 c_1} - c_0}{C_P}\\left(\\frac{c_1}{\\sqrt{c_0 c_1}} - 1\\right) \\\\
     &= \\frac{(\\sqrt{c_1} - \\sqrt{c_0})^2}{C_P} > 0
     \\end{aligned}
     $$

     をとる。十分に大きな$\\gamma$（$\\log(\\gamma + 2) \\ge \\alpha_*$）では$\\alpha = \\alpha_*$が許容範囲$(0, \\log(\\gamma + 2)]$に入り、$F(\\alpha)$の最大値$F(\\alpha_*)$が達成されて、この局所不等式から導ける下界として最良の$1 - \\beta \\ge \\frac{(\\sqrt{c_1} - \\sqrt{c_0})^2}{C_P\\log(\\gamma + 2)}$を得る（ここで達成されるのは下界$\\frac{F(\\alpha)}{\\log(\\gamma + 2)}$の最適値であり、零点$\\rho = \\beta + i\\gamma$そのものについて等号が成り立つことを意味しない）。

   ここで注意すべき点として、分母の定数$C_P$は選んだ多項式$P$（とくに次数$d$や係数和$\\sum_{k=0}^d c_k$）に依存するため、$C_P$の依存性を無視して「比$\\frac{c_1}{c_0}$を$2$に近づければ無零点領域の定数が必ず改善する」と断定することはできない（実際の定数最適化では分子$(\\sqrt{c_1} - \\sqrt{c_0})^2$と分母$C_P$のバランスを同時に評価する必要がある）。

   そして決定的なことに、$P$と$C_P > 0$を固定している限り、任意の$\\alpha \\in (0, \\log(\\gamma + 2)]$に対して$F(\\alpha)$は定数で上から抑えられる（$c_1 > c_0$なら$\\frac{(\\sqrt{c_1} - \\sqrt{c_0})^2}{C_P}$、$c_1 \\le c_0$なら$0$）ため、この形の局所不等式から得られる下界は高々$1 - \\beta \\ge \\frac{\\text{定数}}{\\log(\\gamma + 2)}$の形に留まる。実際、任意の$0 < \\varepsilon_0 < 1$に対して帯領域$\\operatorname{Re}(s) > 1 - \\varepsilon_0$の内側の仮想点$\\beta := 1 - \\frac{\\varepsilon_0}{2}$とおくと、すべての$1 < \\sigma \\le 2$で$\\sigma - \\beta > 1 - \\beta = \\frac{\\varepsilon_0}{2}$ゆえ$\\frac{c_1}{\\sigma - \\beta} \\le \\frac{2c_1}{\\varepsilon_0}$となる。したがって十分大きい$\\gamma$（$C_P\\log(\\gamma + 2) \\ge \\frac{2c_1}{\\varepsilon_0}$）では背景項$C_P\\log(\\gamma + 2)$だけで$\\frac{c_1}{\\sigma - \\beta}$を上回り、すべての$1 < \\sigma \\le 2$で元の不等式が成り立ってしまう。ゆえにこの不等式単独では帯の内側のこの仮想点さえ排除できず、固定幅$\\operatorname{Re}(s) > 1 - \\varepsilon_0$全体の無零点性を導けないことが厳密に分かる。$\\blacksquare$
:::

---

<a id="exr-31-3"></a>
### 問題 31.3（計算・証明｜★★☆）
<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](../chapters/ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->における逆向きの含意「素数誤差評価から無零点半平面が出る仕組み」を、具体的な模型関数と$\\Theta_0 = \\frac{3}{4}$の場合で確かめよう。

1. 複素数$\\rho_0 = \\frac{3}{4} + 2i$とその共役$\\overline{\\rho_0} = \\frac{3}{4} - 2i$をとり、$t \\ge 1$上の関数

   $$
   \\widetilde{\\psi}(t) := t - \\frac{t^{\\rho_0}}{\\rho_0} - \\frac{t^{\\overline{\\rho_0}}}{\\overline{\\rho_0}}
   $$

   を考える。$\\operatorname{Re}(s) > \\frac{3}{4}$において広義積分

   $$
   I(s) := s\\int_1^\\infty \\frac{\\widetilde{\\psi}(t) - t}{t^{s + 1}}\\,dt
   $$

   が絶対収束することを確かめ、実際に積分を計算して$I(s)$を有理関数として表せ。また、もしある定数$\\Theta_0 < \\frac{3}{4}$に対して$\\widetilde{\\psi}(t) - t = O(t^{\\Theta_0})$（$t \\to \\infty$）が成り立つと仮定すると、<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](../chapters/ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->の逆向きと同じ論法からどのような矛盾が生じるか説明せよ。
2. 素数計数関数$\\pi(x)$について、もし$\\pi(x) = \\operatorname{Li}(x) + O(x^{3/4}\\log x)$（$x \\ge 2$）が成り立つと仮定する。アーベルの部分和分による$\\pi(x)$から$\\vartheta(x),\\ \\psi(x)$への変換、<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](../chapters/ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->、および<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->の対称性$\\rho \\mapsto 1 - \\rho$を用いて、$\\zeta(s)$のすべての非自明零点$\\rho$が閉帯$\\frac{1}{4} \\le \\operatorname{Re}(\\rho) \\le \\frac{3}{4}$に閉じ込められることを証明せよ。

::: details ヒント
1. $\\lvert t^{\\rho_0}\\rvert = t^{3/4}$ゆえ$\\operatorname{Re}(s) = \\sigma > \\frac{3}{4}$では被積分関数の絶対値が$\\frac{2}{\\lvert\\rho_0\\rvert}t^{-(\\sigma - 3/4) - 1}$で抑えられる。直接積分すると$\\int_1^\\infty t^{\\rho_0 - s - 1}\\,dt = \\frac{1}{s - \\rho_0}$であり、恒等式$\\frac{s}{\\rho_0(s - \\rho_0)} = \\frac{1}{s - \\rho_0} + \\frac{1}{\\rho_0}$を使うと$I(s) = -\\frac{1}{s - \\rho_0} - \\frac{1}{s - \\overline{\\rho_0}} - \\frac{24}{73}$とすっきり整理できる！ もし$\\widetilde{\\psi}(t) - t = O(t^{\\Theta_0})$（$\\Theta_0 < \\frac{3}{4}$）なら、<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->によって$I(s)$は$\\operatorname{Re}(s) > \\Theta_0$で正則になり、$\\rho_0$の極と一致の定理で矛盾する。
2. $E_\\pi(t) := \\pi(t) - \\operatorname{Li}(t) = O(t^{3/4}\\log t)$を<!--ref:prime-map#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref--> (1)と$\\operatorname{Li}(x)\\log x - \\int_2^x \\frac{\\operatorname{Li}(t)}{t}\\,dt = x - 2$へ入れて$\\vartheta(x) = x + O(x^{3/4}(\\log x)^2)$を出し、<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](../chapters/ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)より$\\psi(x) = x + O(x^{3/4}(\\log x)^2)$（つまり$\\Theta_0 = \\frac{3}{4}$の($\\mathrm{E}_\\psi$)）を得る。あとは<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](../chapters/ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->で$\\operatorname{Re}(\\rho) \\le \\frac{3}{4}$を出し、$1 - \\rho$にも同じ上界を適用すればよい！
:::

::: details 解答
1. まず$t \\ge 1$上で$\\lvert t^{\\rho_0}\\rvert = \\lvert t^{\\overline{\\rho_0}}\\rvert = t^{3/4}$であるから、$\\lvert\\widetilde{\\psi}(t) - t\\rvert \\le \\frac{2}{\\lvert\\rho_0\\rvert}t^{3/4}$が成り立つ。したがって$\\operatorname{Re}(s) = \\sigma > \\frac{3}{4}$では

   $$
   \\left\\lvert \\frac{\\widetilde{\\psi}(t) - t}{t^{s + 1}}\\right\\rvert
   \\le \\frac{2}{\\lvert\\rho_0\\rvert}\\,t^{-(\\sigma - 3/4) - 1}
   $$

   となり、$\\int_1^\\infty t^{-(\\sigma - 3/4) - 1}\\,dt = \\frac{1}{\\sigma - 3/4} < \\infty$より$I(s)$は絶対収束する。ここで$\\operatorname{Re}(\\rho_0 - s) = \\frac{3}{4} - \\sigma < 0$ゆえ、項別に直接積分すると

   $$
   \\int_1^\\infty t^{\\rho_0 - s - 1}\\,dt
   = \\left[\\frac{t^{\\rho_0 - s}}{\\rho_0 - s}\\right]_1^\\infty
   = \\frac{1}{s - \\rho_0}
   $$

   であり、$\\overline{\\rho_0}$についても同様である。さらに恒等式$\\frac{s}{\\rho_0(s - \\rho_0)} = \\frac{1}{s - \\rho_0} + \\frac{1}{\\rho_0}$および$\\frac{1}{\\rho_0} + \\frac{1}{\\overline{\\rho_0}} = \\frac{2\\cdot(3/4)}{(3/4)^2 + 2^2} = \\frac{3/2}{73/16} = \\frac{24}{73}$を用いれば、$\\operatorname{Re}(s) > \\frac{3}{4}$で

   $$
   \\begin{aligned}
   I(s)
   &= -s\\left(\\frac{1}{\\rho_0(s - \\rho_0)} + \\frac{1}{\\overline{\\rho_0}(s - \\overline{\\rho_0})}\\right) \\\\
   &= -\\frac{1}{s - \\rho_0} - \\frac{1}{s - \\overline{\\rho_0}} - \\frac{24}{73} \\\\
   &= -\\frac{2s - 3/2}{(s - 3/4)^2 + 4} - \\frac{24}{73}
   \\end{aligned}
   $$

   となる。

   もしある定数$\\Theta_0 < \\frac{3}{4}$に対して$\\widetilde{\\psi}(t) - t = O(t^{\\Theta_0})$（$t \\to \\infty$）が成り立つと仮定しよう。$\\widetilde{\\psi}(t) - t$は$[1, \\infty)$上で連続であるから、任意の$\\varepsilon \\in (0, \\frac{3}{4} - \\Theta_0)$に対して$\\Omega_\\varepsilon := \\{\\operatorname{Re}(s) > \\Theta_0 + \\varepsilon\\}$上で<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->（優関数$C t^{-1 - \\varepsilon}$）を適用でき、広義積分は開半平面$H_{\\Theta_0} := \\{s \\in \\mathbb{C} : \\operatorname{Re}(s) > \\Theta_0\\}$全体（とくに$\\rho_0 = \\frac{3}{4} + 2i$の開近傍を含む）で正則な関数$\\widetilde{I}(s)$を定める。一方、有理関数$R_0(s) := -\\frac{1}{s - \\rho_0} - \\frac{1}{s - \\overline{\\rho_0}} - \\frac{24}{73}$は$2$つの極$\\rho_0$とその共役$\\overline{\\rho_0}$を除いた穿孔半平面$\\Omega := H_{\\Theta_0} \\setminus \\{\\rho_0, \\overline{\\rho_0}\\}$上で正則である。開半平面$H_{\\Theta_0}$から孤立した$2$点を除いた$\\Omega$は連結な開集合（領域）であり、$\\Omega$上でともに正則な$\\widetilde{I}(s)$と$R_0(s)$は空でない部分開集合$\\{\\operatorname{Re}(s) > \\frac{3}{4}\\} \\subset \\Omega$（内部に集積点を持つ）上で一致するから、領域$\\Omega$上で一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）を適用することにより、すべての$s \\in \\Omega$に対して$\\widetilde{I}(s) = R_0(s)$が成り立つ。ところが極$\\rho_0$の穿孔近傍$0 < \\lvert s - \\rho_0\\rvert < \\delta$（十分小さい$\\delta > 0$をとれば$\\Omega$に含まれる）において、$\\widetilde{I}(s)$は$s = \\rho_0$での正則性（連続性）から$\\lim_{s \\to \\rho_0}\\widetilde{I}(s) = \\widetilde{I}(\\rho_0) \\in \\mathbb{C}$と有限値に収束し有界である一方、同じ穿孔近傍上で一致している$R_0(s)$は$s = \\rho_0$に$1$位の極を持つため$\\lim_{s \\to \\rho_0,\\, s \\ne \\rho_0}\\lvert R_0(s)\\rvert = \\infty$となり、極$\\rho_0$の近傍で矛盾が生じる。よって$\\Theta_0 < \\frac{3}{4}$のべき乗誤差は成り立たない。

2. $E_\\pi(t) := \\pi(t) - \\operatorname{Li}(t)$とおくと、仮定よりすべての$t \\ge 2$で$\\lvert E_\\pi(t)\\rvert \\le C t^{3/4}\\log t$（ある定数$C > 0$）が成り立つ。<!--ref:prime-map#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref--> (1)より

   $$
   \\vartheta(x) = \\pi(x)\\log x - \\int_2^x \\frac{\\pi(t)}{t}\\,dt
   $$

   であり、$\\frac{d}{dt}\\bigl(\\operatorname{Li}(t)\\log t\\bigr) = 1 + \\frac{\\operatorname{Li}(t)}{t}$および$\\operatorname{Li}(2) = 0$の積分$\\operatorname{Li}(x)\\log x - \\int_2^x \\frac{\\operatorname{Li}(t)}{t}\\,dt = x - 2$を差し引くと、

   $$
   \\vartheta(x) - x = -2 + E_\\pi(x)\\log x - \\int_2^x \\frac{E_\\pi(t)}{t}\\,dt
   $$

   を得る。右辺第$2$項は$\\lvert E_\\pi(x)\\log x\\rvert \\le C x^{3/4}(\\log x)^2$、第$3$項も

   $$
   \\left\\lvert \\int_2^x \\frac{E_\\pi(t)}{t}\\,dt\\right\\rvert
   \\le C\\int_2^x t^{-1/4}\\log t\\,dt
   \\le C(\\log x)\\int_2^x t^{-1/4}\\,dt
   \\le \\frac{4C}{3}x^{3/4}\\log x
   $$

   と抑えられるため、$\\vartheta(x) = x + O(x^{3/4}(\\log x)^2)$が成り立つ。さらに<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](../chapters/ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)より$0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x \\ll x^{3/4}(\\log x)^2$ゆえ、$\\psi(x) = x + O(x^{3/4}(\\log x)^2)$が従う。

   これに対して$\\Theta_0 = \\frac{3}{4}$として<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](../chapters/ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->（($\\mathrm{E}_\\psi$) $\\implies$ (Z)）を適用すれば、すべての非自明零点$\\rho$に対して$\\operatorname{Re}(\\rho) \\le \\frac{3}{4}$が成り立つ。さらに<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)の対称性より、$\\rho$が非自明零点なら$1 - \\rho$も非自明零点であるから、$\\operatorname{Re}(1 - \\rho) = 1 - \\operatorname{Re}(\\rho) \\le \\frac{3}{4}$、すなわち$\\operatorname{Re}(\\rho) \\ge \\frac{1}{4}$も同時に成立する。したがってすべての非自明零点$\\rho$は閉帯$\\frac{1}{4} \\le \\operatorname{Re}(\\rho) \\le \\frac{3}{4}$に含まれる。$\\blacksquare$
:::
`,l={"fig-31-01":e};export{l as figures,i as rawExerciseMarkdown,r as rawMarkdown};
