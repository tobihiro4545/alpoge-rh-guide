import{R as r}from"./PrimeEstimateFigures-OsbY54zr.js";import"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";import"./PartThreePlot-DpGwYOsV.js";const t=`# 第<!--chnum:riemann-prime-formula-->29<!--/chnum-->章 リーマンの素数計数公式と$R(x)$——原論文の設計図と167年の課題

前章<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->では、リーマンの1859年原論文の記号対照表（<!--ref:riemann-1859#table-28-1|第{n}章 §{n}.1 の記号対照表-->[第28章 §28.1 の記号対照表](./ch28-reading-riemann-1859.md#table-28-1)<!--/ref-->）とテータ変換による関数等式の第2証明に続き、<!--ref:riemann-1859#lem-28-1|補題 {n}.1-->[補題 28.1](./ch28-reading-riemann-1859.md#lem-28-1)<!--/ref-->で素数冪計数関数$\\Pi_0(x) = \\sum'_{p^k \\le x}\\frac{1}{k}$と$\\pi_0(x)$・$\\psi_0(x)$の翻訳関係を確かめ、$x = 8$の具体計算まで見届けた。しかし同時に、<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の$\\psi_0(t)$の明示公式をそのまま補題の積分$\\int_2^x \\frac{\\psi_0(t)}{t(\\log t)^2}\\,dt$へ差し込むと、素数冪の跳び点を含む区間での非一様収束と下端$t = 2$の境界定数という壁に突き当たることも分かった。

そこで本章で解く問いは、この障害を回避して$\\Pi_0(x)$の明示公式と近似関数$R(x)$を全$x > 1$で厳密に確立することである。鍵となる工夫は至って初等的なラプラス積分$\\int_0^\\infty n^{-v}\\,dv = \\frac{1}{\\log n}$（$n \\ge 2$）にある。各項の重みを$\\Lambda(n)n^{-v}$へずらした階段和$A_v(x) := \\sum'_{n \\le x}\\Lambda(n)n^{-v}$にペロン公式を適用し（<!--ref:riemann-prime-formula#sec-29-1|§{n}.1-->[§29.1](#sec-29-1)<!--/ref-->）、パラメータ$v \\ge 0$で積分することで対数因子$\\frac{1}{\\log n}$を最初から自然な形で回収しつつ定数項$-\\log 2$までを確定し（<!--ref:riemann-prime-formula#sec-29-2|§{n}.2-->[§29.2](#sec-29-2)<!--/ref-->）、さらに滑らかな近似関数$R(x)$を構成したうえで、1859年の原論文で示されたこと・後世の古典解析が補ったこと・2026年の形式証明と各検証段階に至る構図を整理する（<!--ref:riemann-prime-formula#sec-29-3|§{n}.3-->[§29.3](#sec-29-3)<!--/ref-->）。

---

<a id="sec-29-1"></a>
## §29.1 複素対数積分$\\operatorname{Li}(x^\\rho)$と重み付き階段和$A_v(x)$の明示公式

::: prereq
### コーシーの積分定理・留数定理と自明な零点の単純性 | <!--ref:cauchy-integral#thm-7-2|第{n}章 §{n}.2 定理 {n}.2-->[第7章 §7.2 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->・<!--ref:residues#thm-9-3|第{n}章 §{n}.3 定理 {n}.3-->[第9章 §9.3 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->・<!--ref:functional-equation#thm-14-1|第{n}章 §{n}.1 定理 {n}.1-->[第14章 §14.1 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->
閉折れ線上の線積分不変性、長方形周回路の留数定理、および負の偶数$s = -2k$における$\\zeta(s)$の単純零点性。
### 非自明零点の配置と単位区間の零点個数上界 | <!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#thm-17-3|§{n}.4 定理 {n}.3-->[§17.4 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->
閉帯$0 \\le \\beta \\le 1$と実軸$[0, \\infty)$上の無零点性（$\\gamma \\ne 0$）、および高さ$T$付近の単位区間内の零点個数上界$O(\\log T)$。
### 打ち切りペロン公式・良い高さ$T_*$と$\\psi_0(x)$明示公式 | <!--ref:perron-distributions#thm-26-1|第{n}章 §{n}.1 定理 {n}.1-->[第26章 §26.1 定理 26.1](./ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref-->・<!--ref:perron-distributions#thm-26-2|§{n}.2 定理 {n}.2-->[§26.2 定理 26.2](./ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref-->・<!--ref:perron-distributions#lem-26-2|§{n}.3 補題 {n}.2-->[§26.3 補題 26.2](./ch26-perron-formula-and-horizontal-contours.md#lem-26-2)<!--/ref-->・<!--ref:explicit-formula#lem-27-1|第{n}章 §{n}.1 補題 {n}.1-->[第27章 §27.1 補題 27.1](./ch27-explicit-formula-and-spectrum.md#lem-27-1)<!--/ref-->・<!--ref:explicit-formula#thm-27-1|§{n}.2 定理 {n}.1-->[§27.2 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref-->
一般ディリクレ級数の打ち切りペロン公式、良い高さ$T_*$における$\\zeta'/\\zeta$の水平・左半平面評価、および$v = 0$に対応する$\\psi_0(x)$の明示公式。
### 中点正規化階段関数の規約 | <!--ref:riemann-1859#sec-28-1|第{n}章 §{n}.1-->[第28章 §28.1](./ch28-reading-riemann-1859.md#sec-28-1)<!--/ref-->・<!--ref:riemann-1859#lem-28-1|§{n}.3 補題 {n}.1-->[§28.3 補題 28.1](./ch28-reading-riemann-1859.md#lem-28-1)<!--/ref-->
端点の項に重み$\\frac{1}{2}$を付ける和$\\sum'_{n \\le x}$の規約と、$\\Pi_0(x)$・$\\psi_0(x)$の積分変換。
:::

<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->で$\\psi_0(x) = \\sum'_{n \\le x}\\Lambda(n)$の明示公式を手に入れたものの、前章の<!--ref:riemann-1859#lem-28-1|補題 {n}.1-->[補題 28.1](./ch28-reading-riemann-1859.md#lem-28-1)<!--/ref--> (2)の積分にそのまま差し込むと、素数冪の跳び点を跨ぐ区間での非一様収束と下端の境界定数に阻まれた。この壁を避けるため、各$n \\ge 2$で成り立つ積分恒等式$\\int_0^\\infty n^{-v}\\,dv = \\frac{1}{\\log n}$を用い、実パラメータ$v \\ge 0$を入れた重み付き階段和$A_v(x) := \\sum'_{n \\le x}\\Lambda(n)n^{-v}$の明示公式を先に確立してから、$v \\in [0, \\infty)$にわたって積分する道をとる。

この道筋に入る前に、本節で$2$つの点だけを整えておこう。第$1$に、のちに$A_v(x)$の零点項$\\frac{x^{\\rho - v}}{\\rho - v}$を$v \\in [0, \\infty)$で積分したときに現れる複素数べきの対数積分$\\operatorname{Li}(x^\\rho)$では、被積分関数$\\frac{e^w}{w}$が持つ$w = 0$の極を避ける水平積分路を曖昧さなく指定して枝を固定しておく必要がある<!--mn:mn-29-1-->（実数に対する主値$\\operatorname{li}(x)$とオフセット$\\operatorname{Li}(x)$の区別は、実際にそれらが現れる次節の定理の直前で確認する）。第$2$に、$A_v(x)$のペロン積分を$s = w + v$と置換した被積分関数$\\bigl(-\\frac{\\zeta'(s)}{\\zeta(s)}\\bigr)\\frac{x^{s - v}}{s - v}$では、$v = 1$のときに限って$\\zeta(s)$の極$s = 1$と分母の極$s = v$が重なって$2$位の極へ合流する。そこで本節では$v = 1$を一時除いた$v \\ge 0,\\ v \\ne 1$だけを扱い、単純極の留数計算のみで$A_v(x)$の明示公式を完結させる。

::: margin mn-29-1 | 複素対数積分$\\operatorname{Li}(x^\\rho)$の厳密定義 | $w = 0$の極を避ける水平積分路
$\\rho = \\beta + i\\gamma$（$\\gamma \\ne 0$）に対して$\\operatorname{Li}(x^\\rho)$は多価関数のように書かれることがありますが、被積分関数$\\frac{e^w}{w}$は$\\mathbb{C} \\setminus \\{0\\}$上で一価正則であり、虚部$\\gamma\\log x \\ne 0$を固定して負の無限遠$-\\infty + i\\gamma\\log x$から$w = 0$の極を避けつつ水平に$\\rho\\log x$へ至る複素指数積分$E_{\\operatorname{sgn}(\\gamma)}(\\rho\\log x)$として一意に定義されます。この水平積分の部分積分から、$\\lvert E_\\pm(\\rho\\log x) - \\frac{x^\\rho}{\\rho\\log x}\\rvert \\le \\frac{x^\\beta}{\\gamma^2(\\log x)^2}$という明快な誤差評価が即座に得られます。
:::

<a id="lem-29-1"></a>
> **補題 29.1（複素指数積分$\\operatorname{Li}(x^\\rho)$の厳密定義・微分と部分積分評価）**
> 実軸外の複素数$z = u + iv$（$v \\ne 0$）に対して、$w = 0$の極を避ける水平路に沿う複素指数積分を
>
> $$
> \\begin{aligned}
> E_{\\operatorname{sgn}(v)}(z)
> &:= \\int_{-\\infty + iv}^{u + iv} \\frac{e^w}{w}\\,dw \\\\
> &= \\int_{-\\infty}^{u} \\frac{e^{\\tau + iv}}{\\tau + iv}\\,d\\tau
> \\end{aligned}
> $$
>
> と定め、$x > 1$と非自明零点$\\rho = \\beta + i\\gamma$（$\\gamma \\ne 0$）に対し$\\operatorname{Li}(x^\\rho) := E_{\\operatorname{sgn}(\\gamma)}(\\rho\\log x)$と定義する。このとき$t > 1$について$\\frac{d}{dt}\\operatorname{Li}(t^\\rho) = \\frac{t^{\\rho - 1}}{\\log t}$が成り立ち、さらに部分積分により
>
> $$
> \\begin{aligned}
> \\operatorname{Li}(x^\\rho) &= \\frac{x^\\rho}{\\rho\\log x} + R_\\rho(x), \\\\
> \\bigl\\lvert R_\\rho(x)\\bigr\\rvert &\\le \\frac{x^\\beta}{\\gamma^2(\\log x)^2}
> \\end{aligned}
> $$
>
> が成立する。

**証明.** $\\tau \\le u$上で$\\lvert\\frac{e^{\\tau + iv}}{\\tau + iv}\\rvert \\le \\frac{e^\\tau}{\\lvert v\\rvert}$ゆえ広義積分は絶対収束する。部分積分を$[A, u]$（$A < u$）上で実行し$A \\to -\\infty$とすると、

$$
\\begin{aligned}
\\int_{-\\infty}^{u} \\frac{e^{\\tau + iv}}{\\tau + iv}\\,d\\tau
&= \\left[\\frac{e^{\\tau + iv}}{\\tau + iv}\\right]_{-\\infty}^{u} + \\int_{-\\infty}^{u} \\frac{e^{\\tau + iv}}{(\\tau + iv)^2}\\,d\\tau \\\\
&= \\frac{e^{u + iv}}{u + iv} + \\int_{-\\infty}^{u} \\frac{e^{\\tau + iv}}{(\\tau + iv)^2}\\,d\\tau
\\end{aligned}
$$

が得られる。$z = \\rho\\log x$（$u = \\beta\\log x,\\ v = \\gamma\\log x$）とおくと主項は$\\frac{x^\\rho}{\\rho\\log x}$、残余項は

$$
\\begin{aligned}
\\lvert R_\\rho(x)\\rvert
&\\le \\int_{-\\infty}^{\\beta\\log x} \\frac{e^\\tau}{\\gamma^2(\\log x)^2}\\,d\\tau \\\\
&= \\frac{x^\\beta}{\\gamma^2(\\log x)^2}
\\end{aligned}
$$

で抑えられる。

次に$E_\\pm(z)$が開半平面$H_\\pm := \\{z \\in \\mathbb{C} : \\pm\\operatorname{Im}(z) > 0\\}$上で正則かつ$E_\\pm'(z) = \\frac{e^z}{z}$を満たすことを確認する。任意の2点$z_0 = u_0 + iv_0,\\ z = u + iv \\in H_\\pm$に対し、$\\delta := \\min(\\lvert v_0\\rvert, \\lvert v\\rvert) > 0$とおく。十分大きい$R > \\max(\\lvert u_0\\rvert, \\lvert u\\rvert)$をとると、水平線分$[-R + iv_0, z_0]$、線分$[z_0, z]$、水平線分$[z, -R + iv]$、および**左端を結ぶ垂直線分$[-R + iv, -R + iv_0]$**から成る閉折れ線は全体が$\\{\\pm\\operatorname{Im}(w) \\ge \\delta\\}$に収まって極$w = 0$を含まないため、コーシーの積分定理（<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->）よりその周回積分は$0$である。左端の垂直線分$w = -R + iy$（$y$は$v$と$v_0$の間）上では$\\lvert\\frac{e^w}{w}\\rvert \\le \\frac{e^{-R}}{\\delta}$ゆえ、その積分の絶対値は

$$
\\begin{aligned}
\\left\\lvert\\int_{-R + iv}^{-R + iv_0} \\frac{e^w}{w}\\,dw\\right\\rvert
&\\le \\frac{\\lvert v - v_0\\rvert}{\\delta}\\,e^{-R} \\\\
&\\xrightarrow{R \\to \\infty} 0
\\end{aligned}
$$

と消滅する。したがって$R \\to \\infty$とすれば$E_\\pm(z) - E_\\pm(z_0) = \\int_{z_0}^z \\frac{e^w}{w}\\,dw$が得られ、$E_\\pm$は$H_\\pm$上で正則かつ$E_\\pm'(z) = \\frac{e^z}{z}$である。よって連鎖律から、すべての$t > 1$に対し$\\frac{d}{dt}\\operatorname{Li}(t^\\rho) = \\frac{d}{dt}E_{\\operatorname{sgn}(\\gamma)}(\\rho\\log t) = \\frac{e^{\\rho\\log t}}{\\rho\\log t}\\cdot\\frac{\\rho}{t} = \\frac{t^{\\rho - 1}}{\\log t}$を得る。$\\blacksquare$

<!--ref:riemann-prime-formula#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref-->の部分積分評価$\\lvert R_\\rho(x)\\rvert \\le \\frac{x^\\beta}{\\gamma^2(\\log x)^2}$は、$\\lvert\\gamma\\rvert\\log x$が大きいとき$\\operatorname{Li}(x^\\rho)$の主項が$\\frac{x^\\rho}{\\rho\\log x}$となり、残差$R_\\rho(x)$が分母に$\\gamma^2$を持つために零点全体にわたる和を絶対収束させることを後段で保証する要となる。もっとも、固定した$v \\ge 0,\\ v \\ne 1$に対する$A_v(x)$の明示公式そのものは$E_\\pm(z)$を一切使わずに<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->の打ち切りペロン公式・良い高さ$T_*$・左半平面評価だけで証明でき、<!--ref:riemann-prime-formula#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref-->の$\\operatorname{Li}(x^\\rho)$は次節で$v \\in [0, \\infty)$にわたって積分する瞬間に初めて現れる。まず$A_v(x)$の明示公式を確立しよう。

<a id="lem-29-2"></a>
> **補題 29.2（重み付き階段和$A_v(x)$の明示公式）**
> 任意の実数$x > 1$と、$v \\ne 1$を満たす任意の実数$v \\ge 0$に対し、端点の項に重み$\\frac{1}{2}$を付ける重み付き階段和
>
> $$
> A_v(x) := \\sum_{n \\le x}{}' \\Lambda(n)\\,n^{-v}
> $$
>
> （$1 < x < 2$では空和$= 0$）を考える。このとき非自明零点$\\rho = \\beta + i\\gamma$を重複度込みでわたる対称和の極限$\\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^{\\rho - v}}{\\rho - v}$が存在し、自明零点にわたる絶対収束級数とともに次式が成り立つ：
>
> $$
> \\begin{aligned}
> A_v(x)
> &= \\frac{x^{1 - v}}{1 - v} - \\frac{\\zeta'(v)}{\\zeta(v)} \\\\
> &\\quad - \\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{x^{\\rho - v}}{\\rho - v}
> + \\sum_{k = 1}^{\\infty} \\frac{x^{-2k - v}}{2k + v}.
> \\end{aligned}
> $$

**証明.** **ステップ1（$A_v(x)$の打ち切りペロン公式と変数置換）.**
実数$x > 1$および実数$v \\ge 0,\\ v \\ne 1$を固定する。係数$a_n := \\Lambda(n)n^{-v}$のディリクレ級数は$\\operatorname{Re}(w) > 1 - v$（とくに$c := 2$）で絶対収束して$F_v(w) = \\sum_{n=1}^\\infty \\Lambda(n)n^{-(w + v)} = -\\frac{\\zeta'(w + v)}{\\zeta(w + v)}$に一致する。<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (1)を$c = 2$および係数$a_n = \\Lambda(n)n^{-v}$に適用すると、任意の$T \\ge 2$に対して

$$
\\begin{aligned}
A_v(x)
&= \\frac{1}{2\\pi i}\\int_{2 - iT}^{2 + iT} \\left(-\\frac{\\zeta'(w + v)}{\\zeta(w + v)}\\right)\\frac{x^w}{w}\\,dw \\\\
&\\quad + E_v(x, T)
\\end{aligned}
$$

が成り立つ。固定した$x > 1$に対して$\\delta_x := \\min\\{\\lvert\\log(x/n)\\rvert : n \\ge 2,\\ n \\ne x\\} > 0$（$1 < x < 2$では$\\delta_x = \\log(2/x) > 0$）ゆえ、誤差項は

$$
\\begin{aligned}
\\bigl\\lvert E_v(x, T)\\bigr\\rvert
&\\le \\frac{x^2}{\\pi T\\delta_x}\\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{n^{2 + v}} \\\\
&\\quad + \\frac{2\\Lambda(x)x^{-v}}{\\pi T} \\\\
&= O_{x, v}\\!\\left(\\frac{1}{T}\\right)
\\end{aligned}
$$

（$x \\notin \\mathbb{N}$のとき$\\Lambda(x) := 0$）と抑えられる。ここで積分の変数を$s = w + v$（すなわち$w = s - v$）と置換すれば、積分路は直線$\\operatorname{Re}(s) = v + 2$に移って

$$
\\begin{aligned}
A_v(x)
&= \\frac{1}{2\\pi i}\\int_{v + 2 - iT}^{v + 2 + iT} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\frac{x^{s - v}}{s - v}\\,ds \\\\
&\\quad + O_{x, v}\\!\\left(\\frac{1}{T}\\right)
\\end{aligned}
$$

を得る。

**ステップ2（長方形移動による$A_v(x)$の明示公式）.**
任意の$T \\ge 2$に対し<!--ref:perron-distributions#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](./ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref--> (2)の良い高さ$T_* \\in (T, T + 1)$をとり、ステップ1を高さ$T_*$で適用する（$T_* \\asymp T$ゆえ誤差は依然$O_{x, v}(1/T)$）。任意の自然数$K \\in \\mathbb{N}$に対して、右辺$\\operatorname{Re}(s) = v + 2$、左辺$\\operatorname{Re}(s) = -(2K + 1)$、上下の水平辺$\\operatorname{Im}(s) = \\pm T_*$で囲まれた正の向きの長方形$\\Gamma_{K, T_*}^v$を考え、被積分関数$g_v(s) := \\bigl(-\\frac{\\zeta'(s)}{\\zeta(s)}\\bigr)\\frac{x^{s - v}}{s - v}$に留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）を適用する。

$v \\ge 0,\\ v \\ne 1$であり、さらに<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)より実軸$[0, \\infty)$上に$\\zeta(s)$の零点はないため、$\\Gamma_{K, T_*}^v$の境界上に極はなく、内部の特異点はすべて1位の極（または$s = v$での可除特異点）に限られる（$v = 1$のときだけ$s = 1$と$s = v$の2つの極が合流して2位の極になる）。各特異点の留数は次の通りである：

- $s = 1$：$-\\frac{\\zeta'(s)}{\\zeta(s)} = \\frac{1}{s - 1} + O(1)$より留数$\\dfrac{x^{1 - v}}{1 - v}$。
- $s = v$：$-\\frac{\\zeta'(s)}{\\zeta(s)}$は$s = v$で正則ゆえ$s = v$は単純極の候補である（仮に対数微分$-\\frac{\\zeta'(v)}{\\zeta(v)}$が$0$なら可除特異点となって留数$0$となるが、いずれの場合も以下の留数式は同じ$-\\dfrac{\\zeta'(v)}{\\zeta(v)}$で与えられる）。
- 非自明零点$\\rho = \\beta + i\\gamma$（$\\lvert\\gamma\\rvert < T_*$）：$\\gamma \\ne 0$ゆえ$\\rho \\ne v$であり、$\\rho$の重複度を$m_\\rho$とすれば留数は$-\\dfrac{m_\\rho x^{\\rho - v}}{\\rho - v}$となる（以下の零点和では重複度込みで数えることにより$-\\dfrac{x^{\\rho - v}}{\\rho - v}$の和として表す）。
- 自明零点$s = -2k$（$1 \\le k \\le K$）：<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->より単純零点ゆえ、留数$-\\dfrac{x^{-2k - v}}{-2k - v} = +\\dfrac{x^{-2k - v}}{2k + v}$。

残りの3辺の積分を<!--ref:perron-distributions#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-perron-formula-and-horizontal-contours.md#lem-26-2)<!--/ref-->の証明と同様に評価しよう：

- **左垂直辺**
  $s = -(2K + 1) + it$（$-T_* \\le t \\le T_*$）では$v \\ge 0$より$\\lvert s - v\\rvert \\ge 2K + 1 + v \\ge 2K + 1$。同補題の証明で得た$\\lvert\\zeta'(s)/\\zeta(s)\\rvert \\le C_2\\log(\\lvert s\\rvert + 2)$（ここで$\\lvert s\\rvert \\le 2K + 1 + T_*$）より、左垂直辺の積分の絶対値は高々$\\frac{C_2 T_*}{\\pi(2K + 1)}\\log(2K + 3 + T_*)x^{-(2K + 1) - v}$となり、固定した$x > 1$に対し$K \\to \\infty$で$0$に収束する。
- **上下の水平辺**
  $[-(2K + 1), v + 2] \\pm i T_*$では全区間で分母は$\\lvert s - v\\rvert \\ge T_* > T$を満たす。
  - $\\sigma \\in [-(2K + 1), -1]$では同補題の証明と同じく$\\lvert\\zeta'(s)/\\zeta(s)\\rvert \\le C_2(\\log(3T) + \\lvert\\sigma\\rvert)$より、$u = -\\sigma \\ge 1$として$\\frac{C_2 x^{-v}}{2\\pi T}\\int_1^\\infty (\\log(3T) + u)x^{-u}\\,du = O_{x, v}\\!\\left(\\frac{\\log T}{T}\\right)$（$K$に依らず一様）。
  - $\\sigma \\in [-1, 2]$では<!--ref:perron-distributions#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](./ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref--> (2)より$\\lvert\\zeta'(s)/\\zeta(s)\\rvert \\le C_1(\\log T)^2$ゆえ、$\\frac{C_1(\\log T)^2 x^{-v}}{2\\pi T}\\int_{-1}^2 x^\\sigma\\,d\\sigma = O_{x, v}\\!\\left(\\frac{(\\log T)^2}{T}\\right)$。
  - $\\sigma \\in [2, v + 2]$（$v > 0$のとき）では$\\lvert\\zeta'(s)/\\zeta(s)\\rvert \\le \\sum_{n=2}^\\infty \\Lambda(n)n^{-2} = -\\frac{\\zeta'(2)}{\\zeta(2)}$と有界であるから、$\\frac{1}{2\\pi T}\\bigl(-\\frac{\\zeta'(2)}{\\zeta(2)}\\bigr)\\int_2^{v + 2} x^{\\sigma - v}\\,d\\sigma \\le \\frac{1}{2\\pi T}\\bigl(-\\frac{\\zeta'(2)}{\\zeta(2)}\\bigr)\\frac{x^2}{\\log x} = O_x\\!\\left(\\frac{1}{T}\\right)$。

したがってまず$K \\to \\infty$をとると左垂直辺は消え、自明零点和は$\\sum_{k=1}^\\infty \\frac{x^{-2k - v}}{2k + v}$に絶対収束する。さらに$T < \\lvert\\gamma\\rvert < T_* < T + 1$の端の零点は<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)より$O(\\log T)$個以下であり、各項は$0 \\le \\beta \\le 1$および$\\lvert\\rho - v\\rvert \\ge \\lvert\\gamma\\rvert > T$ゆえ$\\lvert x^{\\rho - v}/(\\rho - v)\\rvert \\le x^{1 - v}/T$で抑えられるため、和の範囲を$\\lvert\\gamma\\rvert \\le T$に戻す誤差は$O_{x, v}\\!\\left(\\frac{\\log T}{T}\\right)$に収まる。最後に$T \\to \\infty$の極限をとれば、すべての$v \\ge 0,\\ v \\ne 1$に対して求める等式が成立する。$\\blacksquare$

ここで具体的な数値・点に戻って<!--ref:riemann-prime-formula#lem-29-2|補題 {n}.2-->[補題 29.2](#lem-29-2)<!--/ref-->の振る舞いを確かめておこう。まず$v = 0$を代入すると左辺は$A_0(x) = \\psi_0(x)$であり、右辺は$x$と<!--ref:explicit-formula#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-explicit-formula-and-spectrum.md#lem-27-1)<!--/ref-->で計算した$-\\frac{\\zeta'(0)}{\\zeta(0)} = -\\log(2\\pi)$および$\\sum_{k=1}^\\infty \\frac{x^{-2k}}{2k} = -\\frac{1}{2}\\log(1 - x^{-2})$を通じて、<!--ref:explicit-formula#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref--> (1)の$\\psi_0(x)$明示公式にぴったり一致する。一方、$x = \\frac{3}{2}$のように$1 < x < 2$の点をとると左辺はすべての$v \\ge 0,\\ v \\ne 1$で恒等的に$0$であるにもかかわらず、$v \\to 1$とすると右辺の第$1$項$\\frac{(3/2)^{1 - v}}{1 - v} = -\\frac{1}{v - 1} + O(1)$と第$2$項$-\\frac{\\zeta'(v)}{\\zeta(v)} = +\\frac{1}{v - 1} + O(1)$は互いに逆符号の$1$位の極として発散し合っている。次節ではこの除外点$v = 1$の前後を対称にくり抜いて$v \\in [0, \\infty)$で積分することで、発散を相殺させながら$\\Pi_0(x)$の明示公式と定数項$-\\log 2$を一気に取り出す。

---

<a id="sec-29-2"></a>
## §29.2 パラメータ$v$の積分と$\\Pi_0(x)$のリーマン明示公式

::: prereq
### $\\zeta(s)$の$s = 1$の単純極・$\\zeta(0)$・遠方極限と零点の孤立性 | <!--ref:zeta-euler#lem-4-1|第{n}章 §{n}.1 補題 {n}.1-->[第4章 §4.1 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->・<!--ref:continuation#thm-13-2|第{n}章 §{n}.3 定理 {n}.2-->[第13章 §13.3 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->
$\\lim_{V \\to \\infty}\\zeta(V) = 1$、$\\lim_{s \\to 1}(s - 1)\\zeta(s) = 1$、零点の孤立性、および$\\zeta(0) = -\\frac{1}{2}$。
### 非自明零点の閉帯・収束指数と広義積分の順序交換 | <!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#thm-17-2|§{n}.2 定理 {n}.2-->[§17.2 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->・<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 §{n}.3 系 {n}.1-->[第18章 §18.3 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->
閉帯$0 \\le \\beta \\le 1$と$\\gamma \\ne 0$、逆二乗和$\\sum_\\rho \\lvert\\rho\\rvert^{-2} < \\infty$、および絶対積分総和の有限性と局所一様収束（有界閉区間上の一様収束）のもとでの無限和と広義積分の交換。
### $\\psi_0(x)$明示公式の対称極限と対数積分の規約 | <!--ref:explicit-formula#thm-27-1|第{n}章 §{n}.2 定理 {n}.1-->[第27章 §27.2 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref-->・<!--ref:riemann-1859#sec-28-1|第{n}章 §{n}.1-->[第28章 §28.1](./ch28-reading-riemann-1859.md#sec-28-1)<!--/ref-->
対称和の極限$S_0(x) = \\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^\\rho}{\\rho}$の存在、およびオフセット付き$\\operatorname{Li}(x)$とコーシー主値$\\operatorname{li}(x)$の区別。
### 複素対数積分$\\operatorname{Li}(x^\\rho)$と重み付き階段和$A_v(x)$ | <!--ref:riemann-prime-formula#lem-29-1|§{n}.1 補題 {n}.1-->[§29.1 補題 29.1](#lem-29-1)<!--/ref-->・<!--ref:riemann-prime-formula#lem-29-2|補題 {n}.2-->[補題 29.2](#lem-29-2)<!--/ref-->
水平路による$\\operatorname{Li}(x^\\rho) = E_{\\operatorname{sgn}(\\gamma)}(\\rho\\log x)$の定義・部分積分評価、および$v \\ge 0,\\ v \\ne 1$に対する$A_v(x)$の明示公式。
:::

前節の<!--ref:riemann-prime-formula#lem-29-2|補題 {n}.2-->[補題 29.2](#lem-29-2)<!--/ref-->によって各$v \\ge 0,\\ v \\ne 1$ごとの$A_v(x)$明示公式は確立できたが、これをそのまま$v \\in [0, \\infty)$で積分して$\\Pi_0(x) = \\int_0^\\infty A_v(x)\\,dv$へ移ろうとすると、次の$2$つの困りごとが立ちはだかる。第$1$に、右辺の第$1$項$\\frac{x^{1 - v}}{1 - v}$と第$2$項$-\\frac{\\zeta'(v)}{\\zeta(v)}$はどちらも$v = 1$で$\\pm\\frac{1}{v - 1}$の形に発散し、単独では$v = 1$を跨いで可積分ではない。第$2$に、第$3$項の零点和$\\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^{\\rho - v}}{\\rho - v}$は条件収束にすぎず、そのままでは極限$\\lim_{T \\to \\infty}$と広義積分$\\int_0^\\infty$を交換する根拠がない。

そこで本節では、$v = 1$の前後を**左右対称にくり抜いた**区間$I_{\\varepsilon, V} := [0, 1 - \\varepsilon] \\cup [1 + \\varepsilon, V]$上で積分し、まず$\\varepsilon \\to 0+$、続いて$V \\to \\infty$の順に極限をとる。すると第$1$項からはちょうど主値$\\operatorname{li}(x)$が立ち現れ、第$2$項では$v = 1 \\pm \\varepsilon$の極の発散が$\\lvert\\zeta(1 + \\varepsilon)/\\zeta(1 - \\varepsilon)\\rvert \\to 1$と打ち消し合って下端$v = 0$の値$-\\log 2$だけがきれいに取り出される。さらに第$3$項の零点和は$\\frac{1}{\\rho - v} = \\frac{1}{\\rho} + \\frac{v}{\\rho(\\rho - v)}$と切り分けて、<!--ref:explicit-formula#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref--> (1)で存在保証済みの$v$に依らない対称極限$S_0(x)$と、$\\lvert\\rho\\rvert^{-2}$で絶対一様収束する部分へ分解し、積分の交換を安全に完結させたうえで<!--ref:riemann-prime-formula#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref-->の$\\operatorname{Li}(x^\\rho)$へ繋ぐ。

ここで<!--ref:riemann-1859#sec-28-1|第{n}章 §{n}.1-->[第28章 §28.1](./ch28-reading-riemann-1859.md#sec-28-1)<!--/ref-->で立てた$3$つの対数積分記号の使い分けを定理の直前でも確認しておこう。$v = 1$を対称に除いた第$1$項$\\frac{x^{1 - v}}{1 - v}$の積分に変数変換$t = x^{1 - v}$（$v = 0$が$t = x$、$v = 1$が$t = 1$、$v \\to \\infty$が$t \\to 0+$に対応）を施すと、主項には下端$2$から始まるオフセット付きの$\\operatorname{Li}(x) = \\int_2^x \\frac{dt}{\\log t}$（$x \\ge 2$では$\\operatorname{li}(x) - \\operatorname{li}(2)$と定数$\\operatorname{li}(2)$だけ異なる）ではなく、特異点$t = 1$を対称に除いた**コーシーの主値**$\\operatorname{li}(x) = \\mathrm{p.v.}\\int_0^x \\frac{dt}{\\log t}$が自然に現れ、その結果として公式は$1 < x < 2$（素数冪がまだ現れず$\\Pi_0(x) = 0$となる領域）まで含めた全$x > 1$でそのまま成立する。一方、非自明零点$\\rho = \\beta + i\\gamma$（$\\gamma \\ne 0$）に対応する複素項$\\operatorname{Li}(x^\\rho)$は、<!--ref:riemann-prime-formula#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref-->で実軸外の水平半直線$\\tau + i\\gamma\\log x$（$-\\infty < \\tau \\le \\beta\\log x$）に沿う複素指数積分$E_{\\operatorname{sgn}(\\gamma)}(\\rho\\log x)$として一意に枝を固定したものである。

<a id="thm-29-1"></a>
> **定理 29.1（リーマンの$\\Pi_0(x)$明示公式）**
> <!--ref:riemann-prime-formula#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref-->で定めた複素対数積分$\\operatorname{Li}(x^\\rho) := E_{\\operatorname{sgn}(\\gamma)}(\\rho\\log x)$を用いるとき、すべての実数$x > 1$に対して非自明零点$\\rho = \\beta + i\\gamma$を重複度込みでわたる対称和の極限$\\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T} \\operatorname{Li}(x^\\rho)$が存在し、次の等式が成り立つ：
>
> $$
> \\begin{aligned}
> \\Pi_0(x)
> &= \\operatorname{li}(x) - \\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T} \\operatorname{Li}(x^\\rho) \\\\
> &\\quad - \\log 2 + \\int_x^\\infty \\frac{dt}{t(t^2 - 1)\\log t}.
> \\end{aligned}
> $$
>
> 注：リーマン原論文[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)・英訳[\`[Wilk]\`](../references/bibliography.md#bib-wilk) p. 8が最終式に記した定数項は原論文の記号で$+\\log\\xi(0)$、すなわち現代記号の$\\log\\Xi(0) = \\log\\xi(\\frac{1}{2})$にあたり、本書の定数項$-\\log 2$（$= \\log\\lvert\\zeta(0)\\rvert$、現代の完備化関数では$\\log\\xi(0) = \\log\\frac{1}{2}$）とは異なるため混同してはならない。後世の厳密化としては、フォン・マンゴルトが1895年に$\\psi_0(x)$の明示公式を証明し、1905年に零点個数公式$N(T)$の誤差評価を確立した（それぞれ[\`[Man1895]\`](../references/bibliography.md#bib-man1895), [\`[Man1905]\`](../references/bibliography.md#bib-man1905)；解説は[\`[Edw74]\`](../references/bibliography.md#bib-edw74)）。

**証明.** 任意の実数$x > 1$を固定する。任意の$\\varepsilon \\in (0, \\frac{1}{2})$と$V > 2$をとり、<!--ref:riemann-prime-formula#lem-29-2|補題 {n}.2-->[補題 29.2](#lem-29-2)<!--/ref-->の等式の両辺を$v = 1$の前後を対称に抜いた区間$I_{\\varepsilon, V} := [0, 1 - \\varepsilon] \\cup [1 + \\varepsilon, V]$上で積分し、まず$\\varepsilon \\to 0+$、次に$V \\to \\infty$の極限をとる。各項を順に調べよう：

1. **左辺$A_v(x)$の積分**
   固定した$x > 1$に対して$A_v(x) = \\sum'_{2 \\le n \\le x}\\Lambda(n)n^{-v}$は有限和（$1 < x < 2$では恒等的に$0$）かつ各$n \\ge 2$で$\\int_0^\\infty n^{-v}\\,dv = \\frac{1}{\\log n}$であるから、

   $$
   \\begin{aligned}
   \\lim_{V \\to \\infty}\\lim_{\\varepsilon \\to 0+} \\int_{I_{\\varepsilon, V}} A_v(x)\\,dv
   &= \\int_0^\\infty A_v(x)\\,dv \\\\
   &= \\sum_{2 \\le n \\le x}{}' \\frac{\\Lambda(n)}{\\log n} \\\\
   &= \\Pi_0(x).
   \\end{aligned}
   $$

2. **第1項$\\frac{x^{1 - v}}{1 - v}$の積分（主値$\\operatorname{li}(x)$の出現）**
   置換$t = x^{1 - v}$（$\\log t = (1 - v)\\log x,\\ \\frac{x^{1 - v}}{1 - v}\\,dv = -\\frac{dt}{\\log t}$）を行うと、

   $$
   \\int_{I_{\\varepsilon, V}} \\frac{x^{1 - v}}{1 - v}\\,dv
   = \\int_{x^{1 - V}}^{x^{-\\varepsilon}} \\frac{dt}{\\log t}
   + \\int_{x^{\\varepsilon}}^{x} \\frac{dt}{\\log t}
   $$

   となる。ここで穴$(x^{-\\varepsilon}, x^\\varepsilon)$の両幅$\\delta_-(\\varepsilon) := 1 - x^{-\\varepsilon}$と$\\delta_+(\\varepsilon) := x^\\varepsilon - 1$は$\\delta_-(\\varepsilon) < \\delta_+(\\varepsilon)$かつ比$\\frac{\\delta_+(\\varepsilon)}{\\delta_-(\\varepsilon)} = x^\\varepsilon \\xrightarrow{\\varepsilon \\to 0+} 1$を満たす。実際、$\\eta := \\delta_-(\\varepsilon) = 1 - x^{-\\varepsilon}$とおき、すべての$t > 1$で成り立つ初等不等式$\\log t = -\\log\\!\\bigl(1 - \\frac{t - 1}{t}\\bigr) \\ge \\frac{t - 1}{t}$（すなわち$\\frac{1}{\\log t} \\le \\frac{t}{t - 1}$）を用いると、

   $$
   \\begin{aligned}
   0
   < \\int_{1 + \\eta}^{x^\\varepsilon} \\frac{dt}{\\log t}
   &\\le x^\\varepsilon \\int_{1 + \\eta}^{x^\\varepsilon} \\frac{dt}{t - 1} \\\\
   &= x^\\varepsilon \\log\\!\\left(\\frac{x^\\varepsilon - 1}{1 - x^{-\\varepsilon}}\\right) \\\\
   &= \\varepsilon x^\\varepsilon \\log x
   \\xrightarrow{\\varepsilon \\to 0+} 0
   \\end{aligned}
   $$

   である。したがって$\\varepsilon \\to 0+$の極限は標準の対称主値と完全に一致し、続けて$V \\to \\infty$（$x^{1 - V} \\to 0+$）をとれば、

   $$
   \\begin{aligned}
   \\lim_{V \\to \\infty}\\lim_{\\varepsilon \\to 0+} \\int_{I_{\\varepsilon, V}} \\frac{x^{1 - v}}{1 - v}\\,dv
   &= \\mathrm{p.v.}\\int_0^x \\frac{dt}{\\log t} \\\\
   &= \\operatorname{li}(x).
   \\end{aligned}
   $$

3. **第2項$-\\frac{\\zeta'(v)}{\\zeta(v)}$の積分（定数項$-\\log 2$の確定）**
   <!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)および<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->より$[0, 1)$上で$\\zeta(v) < 0$、また$(1, \\infty)$上で$\\zeta(v) = \\sum_{n=1}^\\infty n^{-v} > 1 > 0$であって$[0, 1) \\cup (1, \\infty)$上に零点はない。よって各区間で$-\\frac{\\zeta'(v)}{\\zeta(v)} = \\frac{d}{dv}\\bigl(-\\log\\lvert\\zeta(v)\\rvert\\bigr)$を積分すると、

   $$
   \\begin{aligned}
   \\int_{I_{\\varepsilon, V}} \\left(-\\frac{\\zeta'(v)}{\\zeta(v)}\\right)dv
   &= \\Bigl[-\\log\\lvert\\zeta(v)\\rvert\\Bigr]_0^{1 - \\varepsilon}
   + \\Bigl[-\\log\\lvert\\zeta(v)\\rvert\\Bigr]_{1 + \\varepsilon}^{V} \\\\
   &= \\log\\lvert\\zeta(0)\\rvert - \\log\\zeta(V) \\\\
   &\\quad + \\log\\left\\lvert\\frac{\\zeta(1 + \\varepsilon)}{\\zeta(1 - \\varepsilon)}\\right\\rvert.
   \\end{aligned}
   $$

   <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)の単純極$\\lim_{s \\to 1}(s - 1)\\zeta(s) = 1$より、$v = 1$の両側で

   $$
   \\begin{aligned}
   \\left\\lvert\\frac{\\zeta(1 + \\varepsilon)}{\\zeta(1 - \\varepsilon)}\\right\\rvert
   &= \\left\\lvert\\frac{\\varepsilon\\,\\zeta(1 + \\varepsilon)}{(-\\varepsilon)\\,\\zeta(1 - \\varepsilon)}\\right\\rvert \\\\
   &\\xrightarrow{\\varepsilon \\to 0+} 1
   \\end{aligned}
   $$

   となって極の対数発散が相殺する。さらに<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->より$\\zeta(0) = -\\frac{1}{2}$ゆえ$\\log\\lvert\\zeta(0)\\rvert = -\\log 2$であり、<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1)より$\\lim_{V \\to \\infty}\\zeta(V) = 1$ゆえ$\\lim_{V \\to \\infty}\\log\\zeta(V) = 0$となる。以上より

   $$
   \\lim_{V \\to \\infty}\\lim_{\\varepsilon \\to 0+} \\int_{I_{\\varepsilon, V}} \\left(-\\frac{\\zeta'(v)}{\\zeta(v)}\\right)dv
   = -\\log 2.
   $$

4. **第3項（非自明零点の和）の積分**
   すべての非自明零点$\\rho = \\beta + i\\gamma$とすべての$v \\ge 0$に対して$\\frac{1}{\\rho - v} = \\frac{1}{\\rho} + \\frac{v}{\\rho(\\rho - v)}$と分解する。まず<!--ref:explicit-formula#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref--> (1)より、$v$に依らない対称和の極限$S_0(x) := \\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^\\rho}{\\rho}$は有限値として存在する。一方、第2の部分の一般項$u_\\rho(v) := \\frac{v x^{\\rho - v}}{\\rho(\\rho - v)}$を評価しよう。<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)よりすべての非自明零点は$0 \\le \\beta \\le 1$かつ$\\gamma \\ne 0$を満たす。また<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1)より非自明零点は少なくとも1つ存在するので、1つ選んで$\\rho_* = \\beta_* + i\\gamma_*$とおき$H := \\lvert\\gamma_*\\rvert > 0$とする。有界閉領域$[0, 1] \\times [-H, H]$内の零点は零点の孤立性（<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）より有限個かつ$\\rho_*$を含むため非空であり、その高さ以下の有限個の中で最小をとることで正の最小値$\\gamma_0 := \\min_{\\lvert\\gamma\\rvert \\le H}\\lvert\\gamma\\rvert = \\min_\\rho \\lvert\\gamma\\rvert > 0$が存在する。ゆえに$c_* := \\min\\!\\bigl(\\frac{1}{\\sqrt{2}}, \\frac{\\gamma_0}{\\sqrt{2}}\\bigr) > 0$とおくと、すべての$\\rho$とすべての$v \\ge 0$に対して$\\lvert\\rho - v\\rvert \\ge \\lvert\\gamma\\rvert \\ge c_*\\lvert\\rho\\rvert$が成り立つ。これと$\\lvert x^\\rho\\rvert = x^\\beta \\le x$より、すべての$v \\ge 0$で

   $$
   \\bigl\\lvert u_\\rho(v)\\bigr\\rvert
   \\le \\frac{x}{c_*}\\,\\frac{v x^{-v}}{\\lvert\\rho\\rvert^2}.
   $$

   ここで<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1)より$\\sum_\\rho \\lvert\\rho\\rvert^{-2} < \\infty$、また$\\int_0^\\infty v x^{-v}\\,dv = \\frac{1}{(\\log x)^2}$かつ$[0, \\infty)$上で$v x^{-v} \\le \\frac{1}{e\\log x}$であるから、

   $$
   \\begin{aligned}
   \\sum_{\\rho} \\int_0^\\infty \\bigl\\lvert u_\\rho(v)\\bigr\\rvert\\,dv
   &\\le \\frac{x}{c_*(\\log x)^2}\\sum_{\\rho} \\frac{1}{\\lvert\\rho\\rvert^2} \\\\
   &< \\infty
   \\end{aligned}
   $$

   であり、同時に級数$\\sum_\\rho u_\\rho(v)$は$[0, \\infty)$全体（とくに任意の有界閉区間上）で絶対かつ一様収束して連続関数を定める。よってすべての$v \\ge 0$で

   $$
   \\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T} \\frac{x^{\\rho - v}}{\\rho - v}
   = x^{-v}S_0(x) + \\sum_{\\rho} u_\\rho(v)
   $$

   は$[0, \\infty)$上の連続かつ絶対可積分な関数となり（$v = 1$に特異点はない）、$I_{\\varepsilon, V}$上の積分の2段階極限$\\lim_{V\\to\\infty}\\lim_{\\varepsilon\\to 0+}$は通常の広義積分$\\int_0^\\infty$に一致する。第2項に<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->を適用して無限和と積分を交換すると、

   $$
   \\begin{aligned}
   \\int_0^\\infty \\left(\\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^{\\rho - v}}{\\rho - v}\\right)dv
   &= \\frac{S_0(x)}{\\log x} + \\sum_{\\rho} \\int_0^\\infty \\frac{v x^{\\rho - v}}{\\rho(\\rho - v)}\\,dv \\\\
   &= \\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T} \\biggl(\\int_0^\\infty \\frac{x^{\\rho - v}}{\\rho}\\,dv \\\\
   &\\qquad + \\int_0^\\infty \\frac{v x^{\\rho - v}}{\\rho(\\rho - v)}\\,dv\\biggr) \\\\
   &= \\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T} \\int_0^\\infty \\frac{x^{\\rho - v}}{\\rho - v}\\,dv.
   \\end{aligned}
   $$

   各零点$\\rho = \\beta + i\\gamma$の積分において$w = (\\rho - v)\\log x$（$\\tau = (\\beta - v)\\log x$は$\\beta\\log x$から$-\\infty$へ動き、$\\frac{dv}{\\rho - v} = -\\frac{dw}{w}$）と変数変換すれば、<!--ref:riemann-prime-formula#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref-->より

   $$
   \\begin{aligned}
   \\int_0^\\infty \\frac{x^{\\rho - v}}{\\rho - v}\\,dv
   &= \\int_{-\\infty + i\\gamma\\log x}^{\\rho\\log x} \\frac{e^w}{w}\\,dw \\\\
   &= E_{\\operatorname{sgn}(\\gamma)}(\\rho\\log x) \\\\
   &= \\operatorname{Li}(x^\\rho)
   \\end{aligned}
   $$

   となる。したがって元の式のマイナス符号と合わせて$-\\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\operatorname{Li}(x^\\rho)$を得る（極限の存在も同時に従う）。

5. **第4項（自明零点項）の積分**
   各$k \\ge 1$と$v \\ge 0$に対して正の連続関数$w_k(v) := \\frac{x^{-2k - v}}{2k + v}$を考える。$[0, \\infty)$上で$0 < w_k(v) \\le \\frac{x^{-2k}}{2k}x^{-v} \\le x^{-2k}$かつ$\\sum_{k=1}^\\infty x^{-2k} = \\frac{1}{x^2 - 1} < \\infty$ゆえ、級数$\\sum_{k=1}^\\infty w_k(v)$は$[0, \\infty)$上で一様収束して連続であり、さらに$\\sum_{k=1}^\\infty \\int_0^\\infty w_k(v)\\,dv \\le \\sum_{k=1}^\\infty \\frac{x^{-2k}}{2k\\log x} = -\\frac{\\log(1 - x^{-2})}{2\\log x} < \\infty$である。また各項の積分で変数変換$t = x^{1 + v/(2k)}$（$v = 0 \\implies t = x,\\ v \\to \\infty \\implies t \\to \\infty,\\ \\log t = \\frac{2k + v}{2k}\\log x,\\ \\frac{dt}{t} = \\frac{\\log x}{2k}\\,dv,\\ t^{-2k} = x^{-2k - v}$）を行えば、

   $$
   \\int_0^\\infty \\frac{x^{-2k - v}}{2k + v}\\,dv
   = \\int_x^\\infty \\frac{t^{-2k - 1}}{\\log t}\\,dt.
   $$

   $t \\in [x, \\infty)$上でも$0 < \\frac{t^{-2k - 1}}{\\log t} \\le \\frac{x^{-2k - 1}}{\\log x}$ゆえ一様収束し、かつ絶対積分の総和は上と同じ有限値である。したがって<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->を2度適用し、幾何級数の和$\\sum_{k=1}^\\infty t^{-2k - 1} = \\frac{t^{-3}}{1 - t^{-2}} = \\frac{1}{t(t^2 - 1)}$を代入すれば、

   $$
   \\begin{aligned}
   \\int_0^\\infty \\left(\\sum_{k = 1}^{\\infty} \\frac{x^{-2k - v}}{2k + v}\\right)dv
   &= \\sum_{k = 1}^{\\infty} \\int_x^\\infty \\frac{t^{-2k - 1}}{\\log t}\\,dt \\\\
   &= \\int_x^\\infty \\left(\\sum_{k = 1}^{\\infty} t^{-2k - 1}\\right)\\frac{dt}{\\log t} \\\\
   &= \\int_x^\\infty \\frac{dt}{t(t^2 - 1)\\log t} > 0
   \\end{aligned}
   $$

   を得る（正の積分として符号も確定する）。

以上1〜5を合算することで、すべての$x > 1$に対して明示公式と定数項$-\\log 2$が完全に証明された。$\\blacksquare$

ここで再び<!--ref:riemann-prime-formula#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref-->の部分積分評価$\\operatorname{Li}(x^\\rho) = \\frac{x^\\rho}{\\rho\\log x} + R_\\rho(x)$と$\\lvert R_\\rho(x)\\rvert \\le \\frac{x^\\beta}{\\gamma^2(\\log x)^2}$を振り返っておこう。上の第4段で確認した$\\lvert\\gamma\\rvert \\ge c_*\\lvert\\rho\\rvert$と<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1)の$\\sum_\\rho \\lvert\\rho\\rvert^{-2} < \\infty$により$\\sum_\\rho \\gamma^{-2} < \\infty$が成り立つから、$\\sum_\\rho \\lvert R_\\rho(x)\\rvert \\le \\frac{x}{(\\log x)^2}\\sum_\\rho \\gamma^{-2} < \\infty$となって残差和は項の順序に依らず絶対収束する。したがって固定した$x > 1$に対して、$\\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\operatorname{Li}(x^\\rho)$のうち対称打ち切りを要する条件収束部分は$\\frac{1}{\\log x}\\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^\\rho}{\\rho}$だけである。さらに第$1$項と残差上界の比が$\\lvert R_\\rho(x)\\rvert \\big/ \\bigl\\lvert\\frac{x^\\rho}{\\rho\\log x}\\bigr\\rvert \\le \\frac{\\lvert\\rho\\rvert}{\\gamma^2\\log x}$で抑えられることから、固定した$x > 1$で$\\lvert\\gamma\\rvert \\to \\infty$のとき（あるいは$x \\to \\infty$のとき、$\\lvert\\gamma\\rvert \\ge \\gamma_0 > 0$につきすべての零点について一様に）$\\frac{x^\\rho}{\\rho\\log x}$が$\\operatorname{Li}(x^\\rho)$の主項となり、その振動の規模は$\\frac{x^\\beta}{\\lvert\\rho\\rvert\\log x}$で決まる。

また具体的な数値の側に降りると、$1 < x < 2$では左辺が$\\Pi_0(x) = 0$のまま留まるため、右辺の主値$\\operatorname{li}(x)$、$-\\log 2$、および自明零点の寄与$T(x) := \\int_x^\\infty \\frac{dt}{t(t^2 - 1)\\log t}$が作る和を非自明零点の対称和$\\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\operatorname{Li}(x^\\rho)$がぴったり打ち消している（$T(x)$は$x \\to 1+$で$\\frac{1}{2(x - 1)}$に発散する一方、$x \\ge 2$では$\\frac{1}{2x^2\\log x} + O\\bigl(\\frac{1}{x^2(\\log x)^2}\\bigr)$として急速に減衰することを<!--ex:riemann-prime-formula#exr-29-2|問題 {n}.2-->[問題 29.2](../exercises/ex29.md#exr-29-2)<!--/ex-->で検算する）。こうして$\\Pi_0(x)$の明示公式は全$x > 1$で完成した。次に問うべきは、前章の有限メビウス反転を通じてここから素数の個数$\\pi_0(x)$の滑らかな近似関数$R(x)$をどう取り出し、1859年の原論文全体の中で何が埋まって何が残ったかを整理することである。

---

<a id="sec-29-3"></a>
## §29.3 グラム級数$R(x)$と原論文の総括——167年残されたミッシングリンク

::: prereq
### ワイエルシュトラスのM判定法と項別微分 | <!--ref:zeta-euler#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->
有界閉区間上の優級数による絶対・一様収束判定と、導関数級数の一様収束による項別微分可能性。
### 非自明零点の閉帯閉じ込め | <!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->
関数等式とオイラー積の段階では非自明零点の実部が閉帯$0 \\le \\beta \\le 1$にしか制限されていないこと。
### 関数等式の第2証明と有限メビウス反転 | <!--ref:riemann-1859#thm-28-1|第{n}章 §{n}.2 定理 {n}.1-->[第28章 §28.2 定理 28.1](./ch28-reading-riemann-1859.md#thm-28-1)<!--/ref-->・<!--ref:riemann-1859#lem-28-1|§{n}.3 補題 {n}.1-->[§28.3 補題 28.1](./ch28-reading-riemann-1859.md#lem-28-1)<!--/ref-->
テータ変換による$\\xi(s) = \\xi(1 - s)$の導出と、$\\pi_0(x) = \\sum_{m=1}^{\\lfloor\\log_2 x\\rfloor}\\frac{\\mu(m)}{m}\\Pi_0(x^{1/m})$の有限反転公式。
### 複素対数積分の評価と$\\Pi_0(x)$明示公式 | <!--ref:riemann-prime-formula#lem-29-1|§{n}.1 補題 {n}.1-->[§29.1 補題 29.1](#lem-29-1)<!--/ref-->・<!--ref:riemann-prime-formula#thm-29-1|§{n}.2 定理 {n}.1-->[§29.2 定理 29.1](#thm-29-1)<!--/ref-->
$\\operatorname{Li}(x^\\rho) = \\frac{x^\\rho}{\\rho\\log x} + R_\\rho(x)$の評価および全$x > 1$での$\\Pi_0(x)$のリーマン明示公式。
:::

<!--ref:riemann-prime-formula#thm-29-1|定理 {n}.1-->[定理 29.1](#thm-29-1)<!--/ref-->によって$\\Pi_0(x)$の主項が$\\operatorname{li}(x)$として確定したいま、<!--ref:riemann-1859#lem-28-1|第{n}章 補題 {n}.1-->[第28章 補題 28.1](./ch28-reading-riemann-1859.md#lem-28-1)<!--/ref--> (1)の有限メビウス反転$\\pi_0(x) = \\sum_{m=1}^{\\lfloor\\log_2 x\\rfloor}\\frac{\\mu(m)}{m}\\Pi_0(x^{1/m})$において$\\Pi_0(x^{1/m})$を主項$\\operatorname{li}(x^{1/m})$に置き換えれば、素数個数$\\pi_0(x)$に対する精密な近似が得られそうに見える。ところがこの有限和近似$\\sum_{m=1}^{\\lfloor\\log_2 x\\rfloor}\\frac{\\mu(m)}{m}\\operatorname{li}(x^{1/m})$では、区切り$x = 2^m$で足される第$m$項の値が$\\frac{\\mu(m)}{m}\\operatorname{li}(2)$となるため、$\\mu(m) = 0$（たとえば$m = 4$の$x = 16$）なら足される項は$0$である一方、$\\mu(m) \\ne 0$となる$x = 2^m$を跨ぐたびに不連続な段差が生じる（たとえば$m = 2$の$x = 4$では、直前までの$\\operatorname{li}(x)$に第$2$項$-\\frac{1}{2}\\operatorname{li}(4^{1/2}) = -\\frac{1}{2}\\operatorname{li}(2) \\approx -0.523$が突然加わって段差が出る）。この人工的な段差をなくそうと上限$m \\le \\lfloor\\log_2 x\\rfloor$の打ち切りを外して$m \\to \\infty$へ和を伸ばそうとすると、今度は$x^{1/m} \\to 1+$に伴って各$\\operatorname{li}(x^{1/m}) = \\gamma_{\\mathrm{E}} + \\log\\log x - \\log m + \\cdots$が対数特異点に近づくという困りごとが生じる。

そこで登場する**グラム級数**（Gram series）$R(x)$の独自の意味は、各$\\operatorname{li}(x^{1/m})$に潜む$\\log\\log x$の特異性とオイラー定数$\\gamma_{\\mathrm{E}}$が相殺された結果として、区切りごとに段差を伴って項を増やす必要のない**$(0, \\infty)$全域で単一の滑らかな関数**（$\\log x$に関して収束半径$\\infty$の整べき級数）を与える点にある。ここで論理の順序も明確にしておこう。$R(x)$自身の収束と$C^\\infty$級性は<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->のM判定法のみで無条件に閉じ、無限メビウス和$\\lim_{M \\to \\infty}\\sum_{m=1}^M \\frac{\\mu(m)}{m}\\operatorname{li}(x^{1/m})$との同定は$\\sum_{m=1}^\\infty \\frac{\\mu(m)}{m} = 0$などの条件収束級数を追加仮定する<!--ex:riemann-prime-formula#exr-29-1|問題 {n}.1-->[問題 29.1](../exercises/ex29.md#exr-29-1)<!--/ex-->で行い、その条件自体は次章の無零点領域を経て<!--ex:zero-free-classical-wall#exr-31-1|第{n}章 問題 {n}.1-->[第31章 問題 31.1](../exercises/ex31.md#exr-31-1)<!--/ex-->で無条件に回収する。

<a id="thm-29-2"></a>
> **定理 29.2（リーマンのグラム級数$R(x)$の収束と滑らかさ）**
> **グラム級数**（Gram series）と呼ばれるべき級数
>
> $$
> R(x)
> := 1 + \\sum_{k = 1}^{\\infty} \\frac{(\\log x)^k}{k \\cdot k!\\,\\zeta(k + 1)}
> $$
>
> はすべての$x > 0$に対して絶対収束し（任意のコンパクト区間$[a, b] \\subset (0, \\infty)$上で絶対かつ一様収束し）、$(0, \\infty)$上の$C^\\infty$級関数を定める。
>
> 注：有限和のメビウス反転（<!--ref:riemann-1859#lem-28-1|第{n}章 補題 {n}.1-->[第28章 補題 28.1](./ch28-reading-riemann-1859.md#lem-28-1)<!--/ref--> (1)）において$\\Pi_0(t)$を主要項$\\operatorname{li}(t)$に置き換え、$x > 1$に対して上限$m = \\lfloor\\log_2 x\\rfloor$まで足した**有限和近似**
>
> $$
> \\sum_{m = 1}^{\\lfloor\\log_2 x\\rfloor} \\frac{\\mu(m)}{m}\\,\\operatorname{li}(x^{1/m})
> $$
>
> （$1 < x < 2$では空和$= 0$であり、$x \\ge 2$で第1項$\\operatorname{li}(x)$、$x \\ge 4$で第2項$-\\frac{1}{2}\\operatorname{li}(x^{1/2})$、$x \\ge 8$で第3項$-\\frac{1}{3}\\operatorname{li}(x^{1/3})$が現れる）は$R(x)$とは別の関数である。無限和$\\lim_{M \\to \\infty}\\sum_{m=1}^M \\frac{\\mu(m)}{m}\\operatorname{li}(x^{1/m})$が2つの条件収束級数恒等式のもとで$R(x)$と結びつく仕組みは<!--ex:riemann-prime-formula#exr-29-1|問題 {n}.1-->[問題 29.1](../exercises/ex29.md#exr-29-1)<!--/ex-->で調べる。

**証明.** すべての整数$k \\ge 1$に対して$\\zeta(k + 1) = \\sum_{n=1}^\\infty n^{-k - 1} > 1$であるから、各$x > 0$に対して

$$
\\left\\lvert \\frac{(\\log x)^k}{k \\cdot k!\\,\\zeta(k + 1)}\\right\\rvert
\\le \\frac{\\lvert\\log x\\rvert^k}{k!}
$$

が成り立つ。$u := \\log x$とおくと、任意の$L > 0$に対して閉区間$[-L, L]$上で$\\lvert\\frac{u^k}{k \\cdot k!\\,\\zeta(k + 1)}\\rvert \\le \\frac{L^k}{k!}$かつ$\\sum_{k=1}^\\infty \\frac{L^k}{k!} = e^L - 1 < \\infty$であるから、ワイエルシュトラスのM判定法（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (1)）により級数$G(u) := 1 + \\sum_{k=1}^\\infty \\frac{u^k}{k\\cdot k!\\,\\zeta(k+1)}$は任意の有界閉区間$[-L, L]$（したがって任意のコンパクト区間$[a, b] \\subset (0, \\infty)$に対して$L := \\max(\\lvert\\log a\\rvert, \\lvert\\log b\\rvert)$ととれば$x \\in [a, b]$）上で絶対かつ一様収束する。

さらに任意の自然数$r \\in \\mathbb{N}$に対して、各項を$r$回微分した級数$\\sum_{k=r}^\\infty \\frac{u^{k - r}}{k \\cdot (k - r)!\\,\\zeta(k + 1)}$も$[-L, L]$上で$\\frac{L^{k - r}}{(k - r)!}$に抑えられ、$\\sum_{k=r}^\\infty \\frac{L^{k - r}}{(k - r)!} = e^L < \\infty$ゆえ同様に$[-L, L]$上一様収束する。よって<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (3)を帰納的に適用すれば$G \\in C^\\infty(\\mathbb{R})$（$u \\in \\mathbb{R}$に関して収束半径$\\infty$の整べき級数）であり、合成$u = \\log x \\in C^\\infty((0, \\infty))$より、グラム級数$R(x) = G(\\log x)$は$(0, \\infty)$上で絶対収束し、$C^\\infty((0, \\infty))$級である。$\\blacksquare$

なお有限和近似$\\sum_{m=1}^{\\lfloor\\log_2 x\\rfloor} \\frac{\\mu(m)}{m}\\operatorname{li}(x^{1/m})$は$R(x)$とは異なる関数であるが、その第2項$-\\frac{1}{2}\\operatorname{li}(x^{1/2})$はたとえば$x = 10^6$で$-\\frac{1}{2}\\operatorname{li}(10^3) \\approx -88.8$のように負の大きな補正項として働く（こうした補正項の存在が、小さい$x$の範囲で$\\pi(x) < \\operatorname{li}(x)$が観察されやすい一つの発見的な目安になる。ただし非自明零点の和が振動するため、どの$x$でも常に近似が改善されることや$\\pi(x) - \\operatorname{li}(x)$の符号の偏りが常に消えることは保証されない）。

<a id="fig-29-01"></a>
::: figure fig-29-01 対話型図解 29.1：$\\pi(x)$、$\\operatorname{li}(x)$（主値）、およびリーマンの近似関数$R(x)$の比較
1. 比較区間を小規模$[10, 1000]$（$\\pi(x)$は篩による右連続の厳密階段、誤差は素数位置で跳ぶ折れ線近似）、中規模$[10^2, 10^5]$（等間隔201標本）、対数スケール$[10^2, 10^6]$（既定・対数等間隔201標本）で切り替え、実際の素数個数$\\pi(x)$に対して、実主値$\\operatorname{li}(x)$、2項近似$\\operatorname{li}_2(x) = \\operatorname{li}(x) - \\frac{1}{2}\\operatorname{li}(\\sqrt{x})$、およびリーマンのグラム級数$R(x)$（いずれも45項打切り近似）がこの有限範囲でどのように追尾するかを比較しよう。
2. 座標軸モードを「絶対値グラフ（左：個数 / 右：誤差）」と「誤差プロット（左：全体 / 右：ゼロ近傍拡大、または2項近似と$R(x)$非表示時は$\\operatorname{li}(x)$の相対誤差を百分率で表示）」で切り替え、すべて$\\text{近似}(x) - \\pi(x)$の符号で統一した差と$\\pi(x)$で割った相対誤差を調査点$x_0$で読み取ろう。観察範囲では$\\operatorname{li}(x) - \\pi(x)$が正に出る傾向にあることと、そこに負の補正$\\operatorname{li}_2(x) - \\operatorname{li}(x) = -\\frac{1}{2}\\operatorname{li}(\\sqrt{x})$が加わって正の差を縮めること（たとえば$x_0 = 10^6$では$\\pi(10^6) = 78498$、$\\operatorname{li}(10^6) \\approx 78627.55$、$\\operatorname{li}_2(10^6) \\approx 78538.74$、$R(10^6) \\approx 78527.40$であり、$\\operatorname{li} - \\pi \\approx +129.55$に負の補正約$-88.80$が働いて$\\operatorname{li}_2 - \\pi \\approx +40.74$、さらに$R - \\pi \\approx +29.40$となること）、および$R(x) - \\pi(x)$のゼロ軸近傍の振動を確認できるが、有限範囲と45項近似による数値実験であり、すべての$x$での改善や偏りの継続を保証するものではない（厳密な証明の代わりにはならない）。
:::

最後に、1859年の原論文（全集第2版pp. 145–153、両端を含めて9ページにまたがる；[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859), [\`[Wilk]\`](../references/bibliography.md#bib-wilk)）の中で、**原論文が与えた導出**と、**将来の解析学へ託した宿題**、そして**今日への到達点**を誤解なく区別して整理しておこう：

1. **1859年の原論文が与えた導出**
   ハンケル路による$\\zeta(s)$の全平面有理型接続、テータ変換による$\\xi(s) = \\xi(1 - s)$および整関数対称表示の導出（現代の証明の収束・積分交換の補足を踏まえた定式化が<!--ref:riemann-1859#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-reading-riemann-1859.md#thm-28-1)<!--/ref-->）、および$\\frac{\\log\\zeta(s)}{s}$と$\\Pi_0(x)$の接続式。
2. **リーマンが洞察・宣言し、後世の数学者が厳密に埋めたこと（1893–1932年）**
   - $\\xi(s)$のアダマール因数分解（<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->）：1893年、**ジャック・アダマール**（[\`[Had1893]\`](../references/bibliography.md#bib-had1893)）が整関数の位数理論で完全証明。
   - 零点個数公式$N(T)$（<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）と明示公式（<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->・本章<!--ref:riemann-prime-formula#thm-29-1|定理 {n}.1-->[定理 29.1](#thm-29-1)<!--/ref-->）：**ハンス・フォン・マンゴルト**（1895年[\`[Man1895]\`](../references/bibliography.md#bib-man1895), 1905年[\`[Man1905]\`](../references/bibliography.md#bib-man1905)；解説[\`[Edw74]\`](../references/bibliography.md#bib-edw74)）が1895年に$\\psi_0(x)$の明示公式を証明し、1905年に$N(T)$の誤差評価を確立した（なお本章の$\\Pi_0(x)$明示公式の定数項$-\\log 2$は原論文の$+\\log\\xi(0) = \\log\\Xi(0)$とは異なるため混同しないよう注意を要する）。
   - 数値計算の舞台裏（リーマン＝ジーゲル公式）：1932年、**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）がゲッティンゲン大学のリーマン遺稿（*Nachlass*）から鞍点法に基づく漸近計算公式を復元・証明（[\`[Sie1932]\`](../references/bibliography.md#bib-sie1932)）。
3. **167年間残された原論文の核心課題：リーマン予想（1859年〜2026年）**
   「$\\xi(\\frac{1}{2} + it)$の零点がすべて実数である（$\\operatorname{Re}(\\rho) = \\frac{1}{2}$）」というリーマンの予想（*sehr wahrscheinlich*）は、1896年の素数定理の証明（次章<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->）を経ても解かれず、1859年の原論文から167年間にわたり未解決のまま残り続けた。そして**2026年11月20日**に**レヴェント・アルポゲ**（Levent Alpöge）らがリーマン予想およびディリクレ$L$関数の一般化リーマン予想に対するLean 4形式証明と概説ノートを公表し（[\`[Alp26]\`](../references/bibliography.md#bib-alp26)）、コミュニティの整理リポジトリ（[\`[LeanComm26]\`](../references/bibliography.md#bib-leancomm26)）やLean FRO & Mathlib Initiativeの共同声明（[\`[LeanFRO26]\`](../references/bibliography.md#bib-leanfro26)）、さらには独立した証明チェッカーによる機械検証（[\`[Sut26]\`](../references/bibliography.md#bib-sut26)）が報告された。一方で、形式証明の発表と検査の報告、専門家による数学的理解、学術誌での査読・出版、ならびにクレイ数学研究所（CMI）によるミレニアム懸賞問題の審査（2026年12月4日の公式声明および公式規定[\`[CMI26]\`](../references/bibliography.md#bib-cmi26)）はそれぞれ区別される段階にある（<!--ref:verification-stages#sec-86-4|第{n}章 §{n}.4-->[第86章 §86.4](./ch86-verification-stages.md#sec-86-4)<!--/ref-->で詳説する）。

ここで具体的な点に戻って、本章で完成した明示公式が「まだ証明できていないこと」を確認しよう。前章で手計算した$x = 8$に<!--ref:riemann-prime-formula#thm-29-1|定理 {n}.1-->[定理 29.1](#thm-29-1)<!--/ref-->を当てはめれば、非自明零点の対称極限$-\\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\operatorname{Li}(8^\\rho)$を含む右辺は$\\Pi_0(8) = \\frac{14}{3}$を与え、有限メビウス反転から$\\pi_0(8) = 4$を復元する。しかし、明示公式が各$x > 1$で成り立つことだけでは、$\\Pi_0(x)/\\operatorname{li}(x) \\to 1$（ひいては素数定理$\\pi(x) \\sim \\operatorname{Li}(x)$）すらまだ証明できていない。実際、<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->の時点で分かっている零点の範囲は閉帯$0 \\le \\beta \\le 1$だけであり、もし右端の境界$\\beta = 1$上に零点$\\rho = 1 + i\\gamma$があれば、<!--ref:riemann-prime-formula#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref-->の$\\operatorname{Li}(x^\\rho) = \\frac{x^\\rho}{\\rho\\log x} + R_\\rho(x)$（$\\lvert R_\\rho(x)\\rvert \\le \\frac{x^\\beta}{\\gamma^2(\\log x)^2}$）からその単一の項だけでも$\\frac{x}{\\lvert\\rho\\rvert\\log x}$の規模、すなわち主項$\\operatorname{li}(x) \\sim \\frac{x}{\\log x}$と同じ$x/\\log x$のオーダーを持つ。もちろん零点の寄与は無限和の対称極限$-\\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\operatorname{Li}(x^\\rho)$であるから、ある$1$つの零点の項の大きさだけで他の零点との相殺を考慮せずに総和の挙動を即断することはできないが、逆に総和全体を$o(x/\\log x)$に抑え込むには、まず直線$\\operatorname{Re}(s) = 1$上に零点がないかを調べなければならない。そこで次章<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->では、直線$\\operatorname{Re}(s) = 1$とそのすぐ左側から零点を定量的に追い出して打ち切り和の全体を評価し、一切の未証明仮定に頼らない無条件の素数定理を完成させる。

---

<a id="sec-29-4"></a>
## §29.4 演習問題

---

<a id="col-29-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――1859年・ベルリン学士院での「未完の設計図」とリーマン遺稿の発掘
#### 1. 通信会員選出を記念した短い論文（1859年）

1859年、恩師ディリクレの後任としてゲッティンゲン大学正教授に就任し、ベルリン科学アカデミーの通信会員に選出されたリーマンは、同年11月公刊のアカデミー月報（pp. 671–680；全集第2版pp. 145–153では両端を含めて9ページにまたがり、CMI公開の自筆稿は6頁）に『与えられた数より小さい素数の個数について』（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859), [\`[Wilk]\`](../references/bibliography.md#bib-wilk)）を発表した。

複素関数論・リーマン幾何学・微分方程式論の広範な研究で知られるリーマンが公刊した整数論の論文はこの1編に限られるが、その短い紙幅の中に複素解析と素数分布を結び合わせる解析的整数論の主要課題（解析接続・関数等式・零点分布・明示公式・リーマン予想）が凝縮されている（[\`[Edw74]\`](../references/bibliography.md#bib-edw74)）。

#### 2. ゲッティンゲンの遺稿から復元された計算手法（1932年）

1866年に39歳でリーマンが没した後、ゲッティンゲン大学図書館所蔵の計算草稿（*Nachlass*）を1932年に精査した**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）は、リーマンが複素積分の鞍点法に通じる漸近展開、すなわち今日**リーマン＝ジーゲル公式**（Riemann–Siegel formula）と呼ばれる計算手法をすでに導出し、最初のいくつかの非自明零点の高さを数値的に手計算していたことを報告・証明した（[\`[Sie1932]\`](../references/bibliography.md#bib-sie1932), [\`[Edw74]\`](../references/bibliography.md#bib-edw74)）。リーマンが原論文に記した「*sehr wahrscheinlich*（非常に確からしい）」という言葉と並んで、遺稿には具体的な数値計算の痕跡が残されていたのである。
:::
`,i=`# 第<!--chnum:riemann-prime-formula-->29<!--/chnum-->章 演習問題

<a id="exr-29-1"></a>
### 問題 29.1（計算・評価｜★★☆）
すべての$x > 1$に対し、<!--ref:riemann-prime-formula#thm-29-2|第{n}章 定理 {n}.2-->[第29章 定理 29.2](../chapters/ch29-riemann-explicit-formula-and-gram-series.md#thm-29-2)<!--/ref-->のグラム級数$R(x) := 1 + \\sum_{k=1}^\\infty \\frac{(\\log x)^k}{k \\cdot k!\\,\\zeta(k + 1)}$が、メビウス反転和$S_M(x) := \\sum_{m=1}^M \\frac{\\mu(m)}{m}\\operatorname{li}(x^{1/m})$の$M \\to \\infty$における極限とどのように結びつくのかを、2つの条件収束級数の極限を追加仮定したもとで確かめよ。

1. $u > 0$に対して対数積分のべき級数表示

   $$
   \\operatorname{li}(e^u) = \\gamma_{\\mathrm{E}} + \\log u + \\sum_{k = 1}^{\\infty} \\frac{u^k}{k \\cdot k!}
   $$

   を認め（あるいは$\\frac{d}{du}\\bigl(\\operatorname{li}(e^u) - \\log u\\bigr) = \\frac{e^u - 1}{u} = \\sum_{k=1}^\\infty \\frac{u^{k - 1}}{k!}$を$u = 0$で連続補完して$[0, u]$で積分して導け。ただし$\\lim_{u \\to 0+}(\\operatorname{li}(e^u) - \\log u) = \\gamma_{\\mathrm{E}}$を用いてよい）、任意の$x > 1$に対し$u = \\frac{\\log x}{m}$を代入して有限和$S_M(x) := \\sum_{m=1}^M \\frac{\\mu(m)}{m}\\operatorname{li}(x^{1/m})$を書き下せ。
2. この問題では2つの条件収束級数

   $$
   \\begin{aligned}
   \\sum_{m = 1}^{\\infty} \\frac{\\mu(m)}{m} &= 0, \\\\
   \\sum_{m = 1}^{\\infty} \\frac{\\mu(m)\\log m}{m} &= -1
   \\end{aligned}
   $$

   が成り立つことを**追加仮定**する（これら自体は本章では未証明であり、無条件の証明は<!--ex:zero-free-classical-wall#exr-31-1|第{n}章 問題 {n}.1-->[第31章 問題 31.1](./ex31.md#exr-31-1)<!--/ex-->で与える）。この追加仮定のもとで、$k \\ge 1$の二重和に対する極限交換を厳密に正当化することで、任意の$x > 1$に対して

   $$
   \\begin{aligned}
   \\lim_{M \\to \\infty} S_M(x)
   &= (\\gamma_{\\mathrm{E}} + \\log\\log x)\\sum_{m = 1}^{\\infty} \\frac{\\mu(m)}{m} \\\\
   &\\quad - \\sum_{m = 1}^{\\infty} \\frac{\\mu(m)\\log m}{m} \\\\
   &\\quad + \\sum_{k = 1}^{\\infty} \\frac{(\\log x)^k}{k \\cdot k!}\\sum_{m = 1}^{\\infty} \\frac{\\mu(m)}{m^{k + 1}} \\\\
   &= R(x)
   \\end{aligned}
   $$

   が条件付きで成り立つことを示せ。

::: details ヒント
1. $g(u) := \\operatorname{li}(e^u) - \\log u$とおくと、$g'(u) = \\frac{e^u - 1}{u} = \\sum_{k=1}^\\infty \\frac{u^{k - 1}}{k!}$は$u = 0$で値$1$に連続補完して有界閉区間$[0, u]$上で一様収束するため、項別積分により$g(u) - g(0+) = \\sum_{k=1}^\\infty \\frac{u^k}{k\\cdot k!}$となる。
2. 有限和$S_M(x)$を展開すると$(\\gamma_{\\mathrm{E}} + \\log\\log x)\\sum_{m=1}^M \\frac{\\mu(m)}{m} - \\sum_{m=1}^M \\frac{\\mu(m)\\log m}{m} + \\sum_{k=1}^\\infty \\frac{(\\log x)^k}{k\\cdot k!}\\sum_{m=1}^M \\frac{\\mu(m)}{m^{k + 1}}$。第3項は各$k \\ge 1$で$\\bigl\\lvert\\sum_{m=1}^M \\frac{\\mu(m)}{m^{k + 1}}\\bigr\\rvert \\le \\zeta(k + 1) \\le \\zeta(2) < 2$ゆえ$M$に依らない優級数で抑えられ、$M \\to \\infty$と$\\sum_{k=1}^\\infty$の極限交換が完全に正当化される。残る第1・第2項に仮定した2つの級数値を代入すれば$1 + \\sum_{k=1}^\\infty \\frac{(\\log x)^k}{k\\cdot k!\\,\\zeta(k + 1)} = R(x)$を得る。
:::

::: details 解答
1. $u > 0$に対し$\\operatorname{li}(e^u) - \\operatorname{li}(e) = \\int_1^u \\frac{e^v}{v}\\,dv$（$t = e^v$置換）、また$\\log u - \\log 1 = \\int_1^u \\frac{1}{v}\\,dv$より

   $$
   \\begin{aligned}
   \\frac{d}{du}\\bigl(\\operatorname{li}(e^u) - \\log u\\bigr)
   &= \\frac{e^u - 1}{u} \\\\
   &= \\sum_{k = 1}^{\\infty} \\frac{u^{k - 1}}{k!}
   \\end{aligned}
   $$

   である。右辺のべき級数は$v = 0$での値を$1$と連続補完すれば（すなわち$\\frac{e^v - 1}{v}$を$v = 0$で$1$と定義すれば）、有界閉区間$[0, u]$全体で一様収束するため、<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](../chapters/ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (2)により$[0, u]$上で項別積分できる。極限$\\lim_{u \\to 0+}(\\operatorname{li}(e^u) - \\log u) = \\gamma_{\\mathrm{E}}$（オイラー定数）を用いて$\\operatorname{li}(e^u) = \\gamma_{\\mathrm{E}} + \\log u + \\sum_{k=1}^\\infty \\frac{u^k}{k\\cdot k!}$を得る。ここに$x > 1,\\ u = \\frac{\\log x}{m} > 0$を代入すれば、任意の$M \\ge 1$に対して

   $$
   \\begin{aligned}
   S_M(x)
   &= \\sum_{m = 1}^{M} \\frac{\\mu(m)}{m}\\biggl(\\gamma_{\\mathrm{E}} + \\log\\log x - \\log m \\\\
   &\\qquad + \\sum_{k = 1}^{\\infty} \\frac{(\\log x)^k}{k \\cdot k!\\,m^k}\\biggr) \\\\
   &= (\\gamma_{\\mathrm{E}} + \\log\\log x)\\sum_{m = 1}^{M} \\frac{\\mu(m)}{m} \\\\
   &\\quad - \\sum_{m = 1}^{M} \\frac{\\mu(m)\\log m}{m} \\\\
   &\\quad + \\sum_{k = 1}^{\\infty} \\frac{(\\log x)^k}{k \\cdot k!}\\sum_{m = 1}^{M} \\frac{\\mu(m)}{m^{k + 1}}.
   \\end{aligned}
   $$

2. 第3項の各$k \\ge 1$と$M \\ge 1$に対して、$a_{k, M} := \\frac{(\\log x)^k}{k\\cdot k!}\\sum_{m=1}^M \\frac{\\mu(m)}{m^{k + 1}}$とおく。$\\lvert\\mu(m)\\rvert \\le 1$およびすべての$k \\ge 1$で$\\zeta(k + 1) \\le \\zeta(2) = \\frac{\\pi^2}{6} < 2$（$k = 1$で等号）であるから、

   $$
   \\begin{aligned}
   \\bigl\\lvert a_{k, M}\\bigr\\rvert
   &\\le \\frac{(\\log x)^k}{k \\cdot k!}\\,\\zeta(k + 1) \\\\
   &\\le \\frac{2(\\log x)^k}{k \\cdot k!} =: M_k
   \\end{aligned}
   $$

   かつ$\\sum_{k=1}^\\infty M_k \\le 2\\sum_{k=1}^\\infty \\frac{(\\log x)^k}{k!} = 2(x - 1) < \\infty$が成り立つ。したがってワイエルシュトラスのM判定法（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](../chapters/ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (1)）と同様に、任意の$\\varepsilon > 0$に対して十分大きい$K$をとればすべての$M \\ge 1$で$\\sum_{k > K}\\lvert a_{k, M}\\rvert \\le \\sum_{k > K} M_k < \\varepsilon / 3$と尾部を$M$に依らず一様に抑えられ、さらに各$k \\ge 1$では<!--ref:zeta-wall#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref--> (1)より$\\lim_{M \\to \\infty} a_{k, M} = \\frac{(\\log x)^k}{k\\cdot k!\\,\\zeta(k + 1)}$であるから、有限和$\\sum_{k=1}^K$の極限と合わせて

   $$
   \\lim_{M \\to \\infty}\\sum_{k = 1}^{\\infty} a_{k, M}
   = \\sum_{k = 1}^{\\infty} \\frac{(\\log x)^k}{k \\cdot k!\\,\\zeta(k + 1)}
   $$

   が厳密に正当化される。一方、第1・第2項に本問の追加仮定$\\sum_{m=1}^\\infty \\frac{\\mu(m)}{m} = 0$および$\\sum_{m=1}^\\infty \\frac{\\mu(m)\\log m}{m} = -1$を適用すれば、それぞれ$0$および$+1$に収束するため、極限$\\lim_{M \\to \\infty} S_M(x)$としてグラム級数$R(x) = 1 + \\sum_{k=1}^\\infty \\frac{(\\log x)^k}{k\\cdot k!\\,\\zeta(k + 1)}$が得られる。$\\blacksquare$
:::

---

<a id="exr-29-2"></a>
### 問題 29.2（計算・評価｜★★☆）
<!--ref:riemann-prime-formula#thm-29-1|第{n}章 定理 {n}.1-->[第29章 定理 29.1](../chapters/ch29-riemann-explicit-formula-and-gram-series.md#thm-29-1)<!--/ref-->に現れた、$x > 1$に対して定義された自明零点の寄与（広義積分項）

$$
T(x) := \\int_x^\\infty \\frac{dt}{t(t^2 - 1)\\log t}
$$

の収束性と精密な漸近挙動を調べよ。

1. すべての$x > 1$に対して積分$T(x)$は有限値に収束して$T(x) > 0$であり、さらに$x \\to 1+$のとき

   $$
   T(x) \\sim \\frac{1}{2(x - 1)}
   $$

   となることを証明せよ。
2. $x \\ge 2$のとき、部分積分と初等不等式を用いて

   $$
   T(x) = \\frac{1}{2x^2\\log x} + O\\!\\left(\\frac{1}{x^2(\\log x)^2}\\right)
   $$

   を証明せよ（すなわち$x$が大きくなると$T(x)$は$O(x^{-2}/\\log x)$として急速に小さくなる）。

::: details ヒント
1. $t \\to \\infty$では$t(t^2 - 1)\\log t \\sim t^3\\log t$ゆえ明らかに収束する。一方$t \\to 1+$では$t^2 - 1 = (t - 1)(t + 1) \\sim 2(t - 1)$かつ$\\log t \\sim t - 1$ゆえ被積分関数が$\\frac{1}{2(t - 1)^2}$に漸近する。任意の$\\varepsilon \\in (0, \\frac{1}{2})$に対して十分小さい$\\delta > 0$をとれば$(1, 1 + \\delta]$上で$(1 \\pm \\varepsilon)\\frac{1}{2(t - 1)^2}$と挟み込めるので、$[x, 1 + \\delta]$上で積分し残りの定数$T(1 + \\delta)$と合わせれば$T(x) \\sim \\frac{1}{2(x - 1)}$が出る。
2. まず$\\frac{1}{t(t^2 - 1)} = \\frac{1}{t^3} + \\frac{1}{t^3(t^2 - 1)}$と分解すると、主項は$\\int_x^\\infty \\frac{dt}{t^3\\log t}$である。ここに部分積分$t^{-3} = \\frac{d}{dt}\\bigl(-\\frac{1}{2t^2}\\bigr)$を適用すれば$\\frac{1}{2x^2\\log x} - \\frac{1}{2}\\int_x^\\infty \\frac{dt}{t^3(\\log t)^2}$が得られる。
:::

::: details 解答
1. 任意の$x > 1$に対して、$t \\ge x > 1$上で被積分関数$f(t) := \\frac{1}{t(t^2 - 1)\\log t}$は正かつ連続である。また$t \\ge \\max(2, x)$では$t^2 - 1 \\ge \\frac{3}{4}t^2$かつ$\\log t \\ge \\log 2$より$0 < f(t) \\le \\frac{4}{3\\log 2}t^{-3}$ゆえ$\\int_x^\\infty f(t)\\,dt$は絶対収束し、$T(x) > 0$である。

   次に$x \\to 1+$の漸近挙動を示す。$\\lim_{t \\to 1+} t(t + 1) = 2$および$\\lim_{t \\to 1+}\\frac{\\log t}{t - 1} = \\left.\\frac{d}{dt}\\log t\\right|_{t = 1} = 1$より、

   $$
   \\begin{aligned}
   \\lim_{t \\to 1+} \\frac{2(t - 1)^2}{t(t^2 - 1)\\log t}
   &= \\lim_{t \\to 1+} \\frac{2}{t(t + 1)}\\cdot\\frac{t - 1}{\\log t} \\\\
   &= 1
   \\end{aligned}
   $$

   が成り立つ。したがって任意の$\\varepsilon \\in (0, \\frac{1}{2})$に対して、ある$\\delta \\in (0, 1)$が存在し、すべての$t \\in (1, 1 + \\delta]$で

   $$
   \\begin{aligned}
   \\frac{1 - \\varepsilon}{2(t - 1)^2}
   &\\le \\frac{1}{t(t^2 - 1)\\log t} \\\\
   &\\le \\frac{1 + \\varepsilon}{2(t - 1)^2}
   \\end{aligned}
   $$

   を満たす。$1 < x < 1 + \\delta$に対して$T(x) = \\int_x^{1 + \\delta} f(t)\\,dt + T(1 + \\delta)$と分け、$\\int_x^{1 + \\delta}\\frac{dt}{2(t - 1)^2} = \\frac{1}{2(x - 1)} - \\frac{1}{2\\delta}$を用いて上の不等式を$[x, 1 + \\delta]$上で積分すると、

   $$
   \\begin{aligned}
   (1 - \\varepsilon)\\left(\\frac{1}{2(x - 1)} - \\frac{1}{2\\delta}\\right) + T(1 + \\delta)
   &\\le T(x) \\\\
   &\\le (1 + \\varepsilon)\\left(\\frac{1}{2(x - 1)} - \\frac{1}{2\\delta}\\right) + T(1 + \\delta)
   \\end{aligned}
   $$

   となる。両辺に$2(x - 1) > 0$を掛けると、$T(1 + \\delta)$と$\\frac{1 \\pm \\varepsilon}{2\\delta}$は$x$に依らない定数ゆえ$x \\to 1+$で$2(x - 1)\\bigl(T(1 + \\delta) - \\frac{1 \\pm \\varepsilon}{2\\delta}\\bigr) \\to 0$となる。よって十分$1$に近いすべての$x > 1$で

   $$
   1 - 2\\varepsilon
   \\le 2(x - 1)T(x)
   \\le 1 + 2\\varepsilon
   $$

   が成り立つ。$\\varepsilon \\in (0, \\frac{1}{2})$は任意ゆえ$\\lim_{x \\to 1+} 2(x - 1)T(x) = 1$、すなわち$T(x) \\sim \\frac{1}{2(x - 1)}$（$x \\to 1+$）が証明された（なお$1 < x < 2$では$\\Pi_0(x) = 0$のまま$\\operatorname{li}(x) \\sim \\log(x - 1)$であるから、明示公式においては非自明零点の対称和$\\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\operatorname{Li}(x^\\rho)$の側がこの$\\frac{1}{2(x - 1)}$の特異性を含めてちょうど打ち消している）。

2. $x \\ge 2$とする。恒等式$\\frac{1}{t(t^2 - 1)} = \\frac{1}{t^3} + \\frac{1}{t^3(t^2 - 1)}$を用いて積分を2つに分ける：

   $$
   \\begin{aligned}
   T(x)
   &= \\int_x^\\infty \\frac{dt}{t^3\\log t} \\\\
   &\\quad + \\int_x^\\infty \\frac{dt}{t^3(t^2 - 1)\\log t}.
   \\end{aligned}
   $$

   第2の積分は$t \\ge x \\ge 2$で$t^2 - 1 \\ge \\frac{3}{4}t^2$および$\\log t \\ge \\log x$より

   $$
   \\begin{aligned}
   0
   < \\int_x^\\infty \\frac{dt}{t^3(t^2 - 1)\\log t}
   &\\le \\frac{4}{3\\log x}\\int_x^\\infty \\frac{dt}{t^5} \\\\
   &= \\frac{1}{3x^4\\log x} \\\\
   &= O\\!\\left(\\frac{1}{x^2(\\log x)^2}\\right)
   \\end{aligned}
   $$

   で抑えられる。一方、第1の積分に部分積分（$u = \\frac{1}{\\log t},\\ dv = t^{-3}\\,dt$）を適用すると、$\\lim_{B \\to \\infty}\\frac{1}{2B^2\\log B} = 0$ゆえ

   $$
   \\begin{aligned}
   \\int_x^\\infty \\frac{dt}{t^3\\log t}
   &= \\left[-\\frac{1}{2t^2\\log t}\\right]_x^\\infty
   - \\frac{1}{2}\\int_x^\\infty \\frac{dt}{t^3(\\log t)^2} \\\\
   &= \\frac{1}{2x^2\\log x}
   - \\frac{1}{2}\\int_x^\\infty \\frac{dt}{t^3(\\log t)^2}
   \\end{aligned}
   $$

   となる。最後の残余積分も$t \\ge x$で$\\log t \\ge \\log x$を用いて

   $$
   \\begin{aligned}
   0
   &< \\frac{1}{2}\\int_x^\\infty \\frac{dt}{t^3(\\log t)^2} \\\\
   &\\le \\frac{1}{2(\\log x)^2}\\int_x^\\infty \\frac{dt}{t^3} \\\\
   &= \\frac{1}{4x^2(\\log x)^2}
   \\end{aligned}
   $$

   と厳密に抑えられるため、すべて合算して$T(x) = \\frac{1}{2x^2\\log x} + O\\!\\left(\\frac{1}{x^2(\\log x)^2}\\right)$が証明された。$\\blacksquare$
:::
`,m={"fig-29-01":r};export{m as figures,i as rawExerciseMarkdown,t as rawMarkdown};
