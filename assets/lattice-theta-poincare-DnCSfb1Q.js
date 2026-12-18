const a=`# 第<!--chnum:lattice-theta-poincare-->61<!--/chnum-->章 ピーターソン内積とポアンカレ級数——基本領域の開展とフーリエ係数の抽出

<!--ch:valence-formula-eisenstein-->[第60章](./ch60-valence-formula-and-eisenstein-series.md)<!--/ch-->では、重さ$4$のように尖点形式空間$S_k = \\{0\\}$となる重さでは定数項$1$だけで$\\theta_{E_8} = E_4$が決まり、全係数が一斉に定まる様子を見た。しかし重さ$12$では$M_{12} = \\mathbb{C}E_{12} \\oplus \\mathbb{C}\\Delta$と$1$次元の尖点形式空間$S_{12} = \\mathbb{C}\\Delta$が現れる。$\\Delta(\\tau) = u - 24u^2 + \\cdots$は定数項$0$かつ$u$の係数が$1$であるため、$f \\in M_{12}$に$\\Delta$の定数倍を加えても無限遠の定数項は変わらず、第$1$フーリエ係数$a_f(1)$が変わって形式は$1$つに決まらない。

区間$[0, 1]$上のフーリエ級数なら単一波$e(mx)$との内積で係数$a_m$を抽出できた。では同じ発想で上半平面$\\mathbb{H}$上の偶数$k \\ge 4$の尖点形式$f \\in S_k$から、任意の整数$m \\ge 1$に対する係数$a_f(m)$を取り出すにはどうすればよいだろうか。単一波$e(m\\tau)$は$\\tau \\mapsto -1/\\tau$の変換則を満たさず、非零の形式に対して積分を$\\mathbb{H}$全体に広げても、平行移動の周期像ごとに同じ正の絶対値積分が無限に重なって絶対発散する。本章は「欲しい番号$m \\ge 1$の単一波$e(m\\tau)$をモジュラー群の剰余類にわたって足し上げて変換則を守る**ポアンカレ級数**$P_m \\in S_k$を作り、群作用で不変な**ピーターソン内積**$\\langle P_m, f\\rangle$を基本領域$\\mathcal{F}$から縦帯$\\mathcal{U}$へ開展して第$m$係数$a_f(m)$だけを拾い出す」ことに焦点を絞る。この仕組みは、のちの第XIV部のうち<!--ch:theta-kernels-seesaw..seesaw-theta-chains-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->で保型周期を内積として読み替える発想の予行演習でもある。

以下、本章を通じて$\\Gamma := \\mathrm{SL}_2(\\mathbb{Z})$、$M_k := M_k(\\Gamma)$、$S_k := S_k(\\Gamma)$、$u := e(\\tau) = e^{2\\pi i\\tau}$（$\\tau \\in \\mathbb{H}$）と略記し、$f \\in M_k$のフーリエ展開を$f(\\tau) = \\sum_{n=0}^\\infty a_f(n)u^n$と書く。

---

<a id="sec-61-1"></a>
## §61.1 ピーターソン内積

::: prereq
### コーシー＝リーマンの方程式と一致の定理 | <!--ref:complex-powers#thm-6-1|第{n}章 §{n}.2 定理 {n}.1-->[第6章 §6.2 定理 6.1](./ch06-holomorphic-and-complex-powers.md#thm-6-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->
正則写像の実ヤコビ行列式$\\lvert f'(z)\\rvert^2$と、空でない開部分集合上で消える正則関数の恒等零性。

### 広義リーマン積分と絶対収束 | <!--ref:improper-integrals-fubini#def-18-1|第{n}章 §{n}.1 定義 {n}.1-->[第18章 §18.1 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref-->
無限区間上の広義リーマン積分の絶対収束と、実部・虚部を非負関数に分けて単調性で扱う方法。

### モジュラー群の基本領域と尖点形式 | <!--ref:modular-forms-theta#def-59-1|第{n}章 §{n}.1 定義 {n}.1-->[第59章 §59.1 定義 59.1](./ch59-lattice-theta-and-modular-forms.md#def-59-1)<!--/ref-->・<!--ref:modular-forms-theta#thm-59-1|定理 {n}.1-->[定理 59.1](./ch59-lattice-theta-and-modular-forms.md#thm-59-1)<!--/ref-->・<!--ref:modular-forms-theta#def-59-2|§{n}.2 定義 {n}.2-->[§59.2 定義 59.2](./ch59-lattice-theta-and-modular-forms.md#def-59-2)<!--/ref-->
基本領域の閉包$\\mathcal{F}$による$\\mathbb{H}$の被覆性と内点$\\tau \\in \\mathcal{F}^\\circ$の非同値性、および$M_k, S_k$の定義。
:::

区間$[0, 1]$上の有限フーリエ和$g(x) = \\sum_{n=1}^N a_n e(nx)$で第$m$係数$a_m$（$1 \\le m \\le N$）を取り出したいとき、単一波$e_m(x) := e(mx)$とのエルミート内積$\\int_0^1 \\overline{e_m(x)}\\,g(x)\\,dx = a_m$をとれば、直交性から他の項が消えて$a_m$だけが残る。本書では内積$\\langle \\cdot, \\cdot\\rangle$を一貫して**第$1$変数に関して反線形・第$2$変数に関して線形**に定める（<!--ref:fourier#thm-20-2|第{n}章 定理 {n}.2-->[第20章 定理 20.2](./ch20-fourier-transform-and-inversion.md#thm-20-2)<!--/ref-->(1)の積分$\\int_{-\\infty}^\\infty f(x)\\overline{g(x)}\\,dx$はこの規約で$\\langle g, f\\rangle$にあたり、上の例では第$1$変数に単一波$e_m$、第$2$変数に展開したい関数$g$を置くと$\\langle e_m, g\\rangle = a_m$と共役をとらずに$a_m$が得られる）。

この仕組みを上半平面$\\mathbb{H}$上の重さ$k$モジュラー形式へ移すには、積分する被積分密度が$\\Gamma$の作用で不変になるよう調整する必要がある。まず$\\mathrm{SL}_2(\\mathbb{R})$の作用のもとでの虚部と面積要素の変換則を確かめよう。

任意の行列$\\gamma = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\mathrm{SL}_2(\\mathbb{R})$（$ad - bc = 1$）と$\\tau = x + iy \\in \\mathbb{H}$に対し、$w := \\gamma\\tau = x' + iy'$とおくと、直接の計算から

$$
\\begin{aligned}
\\operatorname{Im}(\\gamma\\tau)
&= \\frac{1}{2i}\\left(\\frac{a\\tau + b}{c\\tau + d} - \\frac{a\\overline{\\tau} + b}{c\\overline{\\tau} + d}\\right) \\\\
&= \\frac{(ad - bc)(\\tau - \\overline{\\tau})}{2i\\lvert c\\tau + d\\rvert^2} \\\\
&= \\frac{y}{\\lvert c\\tau + d\\rvert^2}
\\end{aligned}
\\tag{61.1}
$$

が成り立つ。一方、正則写像$\\tau \\mapsto \\gamma\\tau$の複素導関数は$(\\gamma\\tau)' = \\frac{1}{(c\\tau + d)^2}$であるから、<!--ref:complex-powers#thm-6-1|第{n}章 定理 {n}.1-->[第6章 定理 6.1](./ch06-holomorphic-and-complex-powers.md#thm-6-1)<!--/ref-->(1)より実座標$(x, y) \\mapsto (x', y')$のヤコビ行列式は

$$
\\begin{aligned}
\\det\\frac{\\partial(x', y')}{\\partial(x, y)}
&= \\lvert(\\gamma\\tau)'\\rvert^2 \\\\
&= \\frac{1}{\\lvert c\\tau + d\\rvert^4} > 0
\\end{aligned}
$$

となる。これと式$(61.1)$から$\\frac{dx'\\,dy'}{(y')^2} = \\frac{dx\\,dy}{y^2}$が得られ、**双曲面積要素**$\\frac{dx\\,dy}{y^2}$は$\\mathrm{SL}_2(\\mathbb{R})$の作用で不変に保たれる。

さらに整数$k \\ge 0$と$f, g \\in M_k$に対し$H_{f, g}(\\tau) := \\overline{f(\\tau)}\\,g(\\tau)\\,y^k$とおくと、任意の$\\gamma = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\Gamma$と$\\tau \\in \\mathbb{H}$に対して

$$
\\begin{aligned}
H_{f, g}(\\gamma\\tau)
&= \\overline{(c\\tau + d)^k f(\\tau)}\\,(c\\tau + d)^k g(\\tau)\\,\\frac{y^k}{\\lvert c\\tau + d\\rvert^{2k}} \\\\
&= H_{f, g}(\\tau)
\\end{aligned}
$$

となり、被積分密度$H_{f, g}(\\tau)\\,\\frac{dx\\,dy}{y^2}$は$\\Gamma$不変である。$\\mathbb{H}$全体で積分すると同じ$\\Gamma$-軌道の像の上で値が重なり、たとえば$f = g \\ne 0$なら整数平行移動$T^n(\\mathcal{F})$（$n \\in \\mathbb{Z}$）ごとに同じ正の積分が無限に加わって発散する。そこで基本領域$\\mathcal{F}$の上で積分する。

閉基本領域$\\mathcal{F} = \\{\\tau = x + iy \\in \\mathbb{H} : \\lvert x\\rvert \\le \\frac{1}{2},\\ x^2 + y^2 \\ge 1\\}$の最小虚部は$\\frac{\\sqrt{3}}{2}$である（<!--ref:modular-forms-theta#def-59-1|第{n}章 定義 {n}.1-->[第59章 定義 59.1](./ch59-lattice-theta-and-modular-forms.md#def-59-1)<!--/ref-->）。各$Y \\ge 1$に対し切断したコンパクト領域

$$
\\mathcal{F}_Y
:= \\{\\tau \\in \\mathcal{F} : \\operatorname{Im}(\\tau) \\le Y\\}
= \\left\\{x + iy : -\\frac{1}{2} \\le x \\le \\frac{1}{2},\\ \\sqrt{1 - x^2} \\le y \\le Y\\right\\}
$$

上の反復リーマン積分$\\iint_{\\mathcal{F}_Y} \\Phi(\\tau)\\,\\frac{dx\\,dy}{y^2} := \\int_{-1/2}^{1/2}\\bigl(\\int_{\\sqrt{1 - x^2}}^Y \\Phi(x + iy)\\,\\frac{dy}{y^2}\\bigr)\\,dx$に対し、$\\mathcal{F}$上の連続関数$\\Phi$の広義積分を

$$
\\iint_{\\mathcal{F}} \\Phi(\\tau)\\,\\frac{dx\\,dy}{y^2}
:= \\lim_{Y \\to +\\infty} \\iint_{\\mathcal{F}_Y} \\Phi(\\tau)\\,\\frac{dx\\,dy}{y^2}
$$

と定める。$\\lim_{Y \\to +\\infty} \\iint_{\\mathcal{F}_Y}\\lvert\\Phi(\\tau)\\rvert\\,\\frac{dx\\,dy}{y^2} < \\infty$のとき積分は絶対収束するといい、<!--ref:improper-integrals-fubini#def-18-1|第{n}章 定義 {n}.1-->[第18章 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref-->直後の議論と同様に実部・虚部を非負関数に分けて単調性から元の広義積分の収束が従う。

たとえば$\\Phi(\\tau) \\equiv 1$では$x = \\sin\\theta$（$-\\frac{\\pi}{6} \\le \\theta \\le \\frac{\\pi}{6}$）と置換して

$$
\\begin{aligned}
\\iint_{\\mathcal{F}_Y} \\frac{dx\\,dy}{y^2}
&= \\int_{-1/2}^{1/2} \\left(\\frac{1}{\\sqrt{1 - x^2}} - \\frac{1}{Y}\\right)dx \\\\
&= \\frac{\\pi}{3} - \\frac{1}{Y} \\xrightarrow{Y \\to +\\infty} \\frac{\\pi}{3}
\\end{aligned}
$$

となり、$\\mathcal{F}$の双曲面積は有限値$\\frac{\\pi}{3}$である。したがって定数関数$f, g \\in M_0 = \\mathbb{C}$の組でも$k = 0$なら$\\mathcal{F}$上の積分は収束する。一方、正の重さでは因子$y^k$が加わるため、$y \\to +\\infty$での挙動を押さえる必要がある。

<a id="lem-61-1"></a>
> **補題 61.1（尖点形式の指数減衰と$y^{k/2}\\lvert f(\\tau)\\rvert$の大域有界性）**
> 整数$k \\ge 0$とし、$\\tau = x + iy \\in \\mathbb{H}$と書く。このとき次が成り立つ。
>
> 1. $g \\in M_k$と任意の$y_0 > 0$に対し、ある定数$A_{g, y_0} \\ge 0$が存在して、$y \\ge y_0$を満たすすべての$\\tau \\in \\mathbb{H}$で$\\lvert g(\\tau)\\rvert \\le A_{g, y_0}$が成り立つ。さらに$f \\in S_k$ならば、ある定数$C_{f, y_0} \\ge 0$が存在して、$y \\ge y_0$なるすべての$\\tau \\in \\mathbb{H}$で
>
>    $$
>    \\lvert f(\\tau)\\rvert \\le C_{f, y_0}\\,e^{-2\\pi y}
>    $$
>
>    が成り立つ。
> 2. $f \\in S_k$に対し、関数$\\tau \\mapsto y^{k/2}\\lvert f(\\tau)\\rvert$は$\\Gamma$不変かつ$\\mathbb{H}$全体で有界である。すなわち、ある定数$M_f \\ge 0$が存在して、すべての$\\tau \\in \\mathbb{H}$で
>
>    $$
>    y^{k/2}\\lvert f(\\tau)\\rvert \\le M_f
>    \\tag{61.2}
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:modular-forms-theta#def-59-2|第{n}章 定義 {n}.2-->[第59章 定義 59.2](./ch59-lattice-theta-and-modular-forms.md#def-59-2)<!--/ref-->より$g(\\tau) = \\widetilde{g}(u)$（$u = e(\\tau)$）を与える関数$\\widetilde{g}$は$D(0, 1)$上で正則かつ連続である。$y_0 > 0$に対し$r_0 := e^{-2\\pi y_0} \\in (0, 1)$とおくと、$\\lvert\\widetilde{g}(u)\\rvert$はコンパクト集合$\\overline{D(0, r_0)}$上で最大値$A_{g, y_0} \\ge 0$をとり、$y \\ge y_0$ならば$\\lvert u\\rvert \\le r_0$ゆえ$\\lvert g(\\tau)\\rvert \\le A_{g, y_0}$である。

とくに$f \\in S_k$ではべき級数展開$\\widetilde{f}(u) = \\sum_{n=1}^\\infty a_f(n)u^n = u\\,h(u)$により$h(u) := \\sum_{n=1}^\\infty a_f(n)u^{n - 1}$が$D(0, 1)$上で正則となる。$C_{f, y_0} := \\max_{\\lvert u\\rvert \\le r_0}\\lvert h(u)\\rvert \\ge 0$とおけば、$y \\ge y_0$で$\\lvert f(\\tau)\\rvert = \\lvert u\\rvert\\,\\lvert h(u)\\rvert \\le C_{f, y_0}\\,e^{-2\\pi y}$が成り立つ。

**(2)** 任意の$\\gamma = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\Gamma$と$\\tau \\in \\mathbb{H}$に対し、式$(61.1)$と変換則から

$$
\\begin{aligned}
\\bigl(\\operatorname{Im}(\\gamma\\tau)\\bigr)^{k/2}\\lvert f(\\gamma\\tau)\\rvert
&= \\frac{y^{k/2}}{\\lvert c\\tau + d\\rvert^k}\\,\\lvert c\\tau + d\\rvert^k\\lvert f(\\tau)\\rvert \\\\
&= y^{k/2}\\lvert f(\\tau)\\rvert
\\end{aligned}
$$

となり$\\Gamma$不変性が成り立つ。$y_0 := \\frac{\\sqrt{3}}{2}$へ(1)を適用すると$\\mathcal{F} \\subset \\{y \\ge \\frac{\\sqrt{3}}{2}\\}$上で$y^{k/2}\\lvert f(\\tau)\\rvert \\le C_{f, \\sqrt{3}/2}\\,y^{k/2}e^{-2\\pi y}$となる。$m := \\lceil k/2\\rceil$をとると$e^{2\\pi y} \\ge \\frac{(2\\pi y)^{m + 1}}{(m + 1)!}$より$y^{k/2}e^{-2\\pi y} \\to 0$（$y \\to +\\infty$）ゆえ、連続関数$y \\mapsto y^{k/2}e^{-2\\pi y}$は$[\\frac{\\sqrt{3}}{2}, \\infty)$上で有限の最大値をもつ。したがって定数$M_f \\ge 0$が存在して$\\mathcal{F}$上で$y^{k/2}\\lvert f(\\tau)\\rvert \\le M_f$となり、<!--ref:modular-forms-theta#thm-59-1|第{n}章 定理 {n}.1-->[第59章 定理 59.1](./ch59-lattice-theta-and-modular-forms.md#thm-59-1)<!--/ref-->(1)で任意の$\\tau \\in \\mathbb{H}$を$\\gamma\\tau \\in \\mathcal{F}$へ移せば$\\Gamma$不変性から式$(61.2)$が$\\mathbb{H}$全体で従う。$\\blacksquare$

<a id="def-61-1"></a>
> **定義 61.1（ピーターソン内積）**
> 整数$k \\ge 0$と$f, g \\in M_k$のうち少なくとも一方が$S_k$に属する組に対し、**ピーターソン内積**（Petersson inner product）を
>
> $$
> \\langle f, g\\rangle
> := \\iint_{\\mathcal{F}} \\overline{f(\\tau)}\\,g(\\tau)\\,y^k\\,\\frac{dx\\,dy}{y^2} \\qquad (\\tau = x + iy)
> $$
>
> で定める。

<!--ref:lattice-theta-poincare#def-61-1|定義 {n}.1-->[定義 61.1](#def-61-1)<!--/ref-->で少なくとも一方に尖点形式を要求する理由<!--mn:mn-61-1-->と、$S_k$上の正定値エルミート内積性を次の定理で確かめよう。

::: margin mn-61-1 | 混合内積の収束と直交性 | 少なくとも一方に尖点形式を要求する理由
$E_k$同士では無限遠で定数項$1$が残り積分が発散しますが、片方が$f \\in S_k$なら指数減衰が勝って$\\langle E_k, f\\rangle$は収束します。さらに開展を用いると$\\langle E_k, f\\rangle = 0$となることが分かり、<!--ex:lattice-theta-poincare#exr-61-1|問題 {n}.1-->[問題 61.1](../exercises/ex61.md#exr-61-1)<!--/ex-->で証明します。
:::

<a id="thm-61-1"></a>
> **定理 61.1（ピーターソン内積の絶対収束とエルミート正定値性）**
> 整数$k \\ge 0$に対して次が成り立つ。
>
> 1. **収束と非尖点形式の発散**
>    $f, g \\in M_k$のうち少なくとも一方が$S_k$に属するとき、積分$\\langle f, g\\rangle$は絶対収束する。一方、偶数$k \\ge 4$のアイゼンシュタイン級数$E_k$自身に対する積分$\\iint_{\\mathcal{F}}\\lvert E_k(\\tau)\\rvert^2 y^{k - 2}\\,dx\\,dy$は$+\\infty$へ発散する。
> 2. **正定値エルミート内積**
>    $\\langle\\cdot, \\cdot\\rangle$は$S_k$上の正定値エルミート内積を定める。すなわち$S_k$上の任意元で第$2$変数線形・共役対称（$\\langle g, f\\rangle = \\overline{\\langle f, g\\rangle}$）を満たし、さらにすべての$f \\in S_k$で$\\langle f, f\\rangle \\ge 0$、かつ$\\langle f, f\\rangle = 0 \\iff f = 0$が成り立つ。

**証明.** **(1)** 共役をとれば同じことなので$g \\in S_k$としてよい。$\\mathcal{F}$上で$y \\ge y_0 := \\frac{\\sqrt{3}}{2}$ゆえ、<!--ref:lattice-theta-poincare#lem-61-1|補題 {n}.1-->[補題 61.1](#lem-61-1)<!--/ref-->(1)より$\\mathcal{F}$上で$\\lvert f(\\tau)\\rvert \\le A$および$\\lvert g(\\tau)\\rvert \\le C e^{-2\\pi y}$となる定数$A, C \\ge 0$がとれる。よって任意の$Y \\ge 1$に対し、

$$
\\begin{aligned}
\\iint_{\\mathcal{F}_Y} \\lvert\\overline{f(\\tau)}\\,g(\\tau)\\rvert\\,y^{k - 2}\\,dx\\,dy
&\\le AC \\int_{-1/2}^{1/2} \\left(\\int_{\\sqrt{1 - x^2}}^{Y} y^{k - 2}e^{-2\\pi y}\\,dy\\right)dx \\\\
&\\le AC \\int_{\\sqrt{3}/2}^{\\infty} y^{k - 2}e^{-2\\pi y}\\,dy < \\infty
\\end{aligned}
$$

となり、$Y \\to +\\infty$で単調性により$\\langle f, g\\rangle$は絶対収束する。

一方、$k \\ge 4$では$u \\to 0$でのべき級数$\\widetilde{E}_k(u)$の連続性（$\\widetilde{E}_k(0) = 1$）と$\\lvert u\\rvert = e^{-2\\pi y}$より、$y \\to +\\infty$のとき$x \\in \\mathbb{R}$について一様に$E_k(x + iy) \\to 1$となる。よって高さ$Y_0 \\ge 1$を十分大きくとれば$y \\ge Y_0$全体で$\\lvert E_k(\\tau)\\rvert \\ge \\frac{1}{2}$が成り立つ。任意の$Y > Y_0$で長方形$[-1/2, 1/2] \\times [Y_0, Y] \\subset \\mathcal{F}_Y$に制限すると

$$
\\begin{aligned}
\\iint_{\\mathcal{F}_Y} \\lvert E_k(\\tau)\\rvert^2\\,y^{k - 2}\\,dx\\,dy
&\\ge \\frac{1}{4}\\int_{Y_0}^{Y} y^{k - 2}\\,dy \\\\
&= \\frac{Y^{k - 1} - Y_0^{k - 1}}{4(k - 1)} \\xrightarrow{Y \\to +\\infty} +\\infty
\\end{aligned}
$$

（$k - 1 \\ge 3$）となり発散する。

**(2)** 第$2$変数線形性、共役対称性、および$\\langle f, f\\rangle \\ge 0$は積分の定義から従う。いま$f \\in S_k$が$\\langle f, f\\rangle = 0$を満たすとする。単調性から$\\iint_{\\mathcal{F}_2}\\lvert f(\\tau)\\rvert^2 y^{k - 2}\\,dx\\,dy = 0$である。もし開集合$U := \\mathcal{F}^\\circ \\cap \\{y < 2\\}$のある点$\\tau_0 = x_0 + iy_0$で$f(\\tau_0) \\ne 0$なら、連続性より小長方形$Q := [x_0 - \\delta, x_0 + \\delta] \\times [y_0 - \\delta, y_0 + \\delta] \\subset U$（$\\delta > 0$）上で$\\lvert f(\\tau)\\rvert^2 y^{k - 2} \\ge c_0 > 0$とでき、積分が$4\\delta^2 c_0 > 0$以上となって矛盾する。よって$U$全体で$f(\\tau) = 0$であり、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）から$\\mathbb{H}$全体で$f \\equiv 0$が従う。$\\blacksquare$

双曲面積に基づくこの内積は**ハンス・ピーターソン**（Hans Petersson）が1939年の論文[\`[Pet1939]\`](../references/bibliography.md#bib-pet1939)で導入し、本節から<!--ref:lattice-theta-poincare#sec-61-4|§{n}.4-->[§61.4](#sec-61-4)<!--/ref-->までの構成は**ゼーヴ・ルドニック**（Zeev Rudnick）の講義録[\`[Rud19]\`](../references/bibliography.md#bib-rud19) Lemma 2.1, Theorem 2.2 に沿っている（同講義録では内積が第$1$変数に関して線形にとられている点に注意されたい）。

また合同部分群$\\Gamma_0(N)$のように$\\Gamma$の中で有限指数をもつ部分群でも、基本領域を有限個の剰余類像で貼り合わせた領域上で同じ形の積分を考えられる。そこでは一般に複数の尖点が現れるため各尖点で条件を見る必要があり、少なくとも片方がすべての尖点で消える形式（尖点形式）なら積分は絶対収束し、すべての尖点で消える形式の空間上では正定値エルミート内積が定まる。これに対し、<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->の総定値ユニタリ群上の代数的保型形式では、連続的な積分領域の代わりに有限個の格子類の集合上で安定化群の位数の逆数を重みとする有限和の内積が現れる。

---

<a id="sec-61-2"></a>
## §61.2 ポアンカレ級数の構成

::: prereq
### ベズーの補題・べき級数とワイエルシュトラスの定理 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->・<!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->・<!--ref:identity-continuation#thm-8-3|第{n}章 §{n}.2 定理 {n}.3-->[第8章 §8.2 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->・<!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
$ad - bc = 1$の整数解の存在、べき級数の収束円板上の広義一様収束、極限の正則性、および有界孤立特異点の正則延長。

### 保型因子・尖点形式の判定と格子和の一様評価 | <!--ref:modular-forms-theta#def-59-1|第{n}章 §{n}.1 定義 {n}.1-->[第59章 §59.1 定義 59.1](./ch59-lattice-theta-and-modular-forms.md#def-59-1)<!--/ref-->・<!--ref:modular-forms-theta#lem-59-1|§{n}.2 補題 {n}.1-->[§59.2 補題 59.1](./ch59-lattice-theta-and-modular-forms.md#lem-59-1)<!--/ref-->・<!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 §{n}.3 定理 {n}.3-->[第60章 §60.3 定理 60.3](./ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->
$j(\\gamma_1\\gamma_2, \\tau) = j(\\gamma_1, \\gamma_2\\tau)j(\\gamma_2, \\tau)$、$u$展開による$S_k$の判定、および$V_{A, y_0}$上の$\\sum^{\\prime}\\lvert c\\tau + d\\rvert^{-k}$の一様収束。
:::

§61.1の区間$[0, 1]$の模型では単一波$e(mx)$との内積が第$m$フーリエ係数を取り出した。$\\mathbb{H}$上で$m \\in \\mathbb{N}$に対する種関数$e(m\\tau)$をとると周期$1$をもち$y \\to +\\infty$で$0$へ減衰するが、$S$の変換則を満たさない（実際$\\tau = iy$で$y \\to +\\infty$とすれば、$e(m(-1/\\tau)) = e^{-2\\pi m/y} \\to 1$に対し$(iy)^k e(m\\tau) = (iy)^k e^{-2\\pi m y} \\to 0$となる）。そこで$e(m\\tau)$に重さ因子を付けて$\\Gamma$の作用で足し合わせ、$S_k$の元を作ることを考える。

ただし$\\Gamma$には無限遠点$\\infty$の安定化群

$$
\\Gamma_\\infty
:= \\left\\{\\pm\\begin{pmatrix} 1 & n \\\\ 0 & 1 \\end{pmatrix} : n \\in \\mathbb{Z}\\right\\}
= \\{\\pm T^n : n \\in \\mathbb{Z}\\} \\subset \\Gamma
$$

が含まれる。任意の$\\gamma_0 = \\varepsilon T^n \\in \\Gamma_\\infty$（$\\varepsilon \\in \\{\\pm 1\\},\\ n \\in \\mathbb{Z}$）は$\\tau \\mapsto \\tau + n$と作用するため$e(m(\\tau + n)) = e(m\\tau)$を保ち、さらに$\\gamma' = \\varepsilon T^n \\gamma$（$\\gamma \\in \\Gamma$）に対し$\\gamma'\\tau = \\gamma\\tau + n$かつ最下行$(c', d') = \\varepsilon(c, d)$より変換因子$c'\\tau + d' = \\varepsilon(c\\tau + d)$が$\\pm 1$倍になる。よって偶数$k$では$(c'\\tau + d')^{-k} e(m\\,\\gamma'\\tau) = (c\\tau + d)^{-k} e(m\\,\\gamma\\tau)$が代表元の選び方によらず一定である（$\\Gamma$全体で和をとると同じ項を無限回足して発散し、また奇数$k$では$\\varepsilon = -1$で符号が反転するため剰余類上で項が定まらない）。したがって和は右剰余類集合$\\Gamma_\\infty \\backslash \\Gamma$にわたってとる必要がある。

この$\\Gamma_\\infty \\backslash \\Gamma$が互いに素な整数組とどう対応するかを整理しよう。

<a id="lem-61-2"></a>
> **補題 61.2（右剰余類$\\Gamma_\\infty \\backslash \\Gamma$と互いに素な最下行の対応）**
> 1. $\\gamma = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix},\\ \\gamma' = \\begin{pmatrix} a' & b' \\\\ c' & d' \\end{pmatrix} \\in \\Gamma$に対して、$\\Gamma_\\infty \\gamma' = \\Gamma_\\infty \\gamma$が成り立つための必要十分条件は$(c', d') = \\pm(c, d)$である。
> 2. 整数組$(c, d) \\in \\mathbb{Z}^2$がある$\\gamma \\in \\Gamma$の最下行になるための必要十分条件は$\\gcd(c, d) = 1$である。したがって集合$\\mathcal{C}_+ := \\{(c, d) \\in \\mathbb{Z}^2 : c \\ge 1,\\ \\gcd(c, d) = 1\\}$の各元$(c, d)$に対し最下行が$(c, d)$である行列$\\gamma_{c, d} \\in \\Gamma$を$1$つずつ固定すれば、
>
>    $$
>    \\mathcal{R} := \\{I\\} \\cup \\{\\gamma_{c, d} : (c, d) \\in \\mathcal{C}_+\\}
>    $$
>
>    は$\\Gamma_\\infty \\backslash \\Gamma$の完全代表系を与える（$I$が単位剰余類$\\Gamma_\\infty I$に対応する）。

**証明.** **(1)** $\\Gamma_\\infty \\gamma' = \\Gamma_\\infty \\gamma \\iff \\gamma'\\gamma^{-1} \\in \\Gamma_\\infty$であり、$g \\in \\Gamma$が$\\Gamma_\\infty$に属することは$g$の最下行が$(0, \\pm 1)$であることと同値である（最下行が$(0, \\varepsilon)$かつ$\\det g = 1$なら左上の成分も$\\varepsilon$に決まる）。$\\gamma^{-1} = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$を掛けると$\\gamma'\\gamma^{-1}$の最下行は$(c'd - d'c,\\ -bc' + ad')$である。もし$(c', d') = \\varepsilon(c, d)$（$\\varepsilon \\in \\{\\pm 1\\}$）なら最下行は$(\\varepsilon(cd - dc),\\ \\varepsilon(ad - bc)) = (0, \\varepsilon)$ゆえ$\\gamma'\\gamma^{-1} \\in \\Gamma_\\infty$であり、逆に$\\gamma'\\gamma^{-1} = \\varepsilon T^n \\in \\Gamma_\\infty$なら$\\gamma' = \\varepsilon T^n \\gamma$の最下行を比較して$(c', d') = \\varepsilon(c, d)$を得る。

**(2)** $\\gamma = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\Gamma$では$ad - bc = 1$より$\\gcd(c, d) = 1$であり、逆に$\\gcd(c, d) = 1$ならば<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->より$ad - bc = 1$の整数解$a, b$がとれる。(1)より各剰余類は対$\\{\\pm(c, d)\\}$と$1$対$1$に対応し、$c = 0$は$\\{\\pm(0, 1)\\}$（$\\Gamma_\\infty I$）、$c \\ne 0$は対のうちちょうど一方が$c \\ge 1$を満たすため、$\\mathcal{R}$は完全代表系である。$\\blacksquare$

<a id="def-61-2"></a>
> **定義 61.2（ポアンカレ級数$P_m(\\tau)$）**
> 偶数$k \\ge 4$および正の整数$m \\in \\mathbb{N}$に対し、**重さ$k$の第$m$ポアンカレ級数**（Poincaré series）を
>
> $$
> P_m(\\tau)
> := \\sum_{\\gamma \\in \\Gamma_\\infty \\backslash \\Gamma} (c\\tau + d)^{-k}\\,e(m\\,\\gamma\\tau) \\qquad (\\tau \\in \\mathbb{H})
> $$
>
> で定める（各右剰余類の代表元$\\gamma = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$による和であり、重さ$k$を明示するときは$P_{m, k}$とも書く）。

次は<!--ref:lattice-theta-poincare#def-61-2|定義 {n}.2-->[定義 61.2](#def-61-2)<!--/ref-->の級数が収束して$S_k$の元を定めることを証明しよう。

<a id="thm-61-2"></a>
> **定理 61.2（ポアンカレ級数の広義一様絶対収束と尖点性）**
> 任意の偶数$k \\ge 4$および$m \\in \\mathbb{N}$に対して次が成り立つ。
>
> 1. **広義一様絶対収束と変換則**
>    <!--ref:lattice-theta-poincare#def-61-2|定義 {n}.2-->[定義 61.2](#def-61-2)<!--/ref-->の級数は任意の半帯領域$V_{A, y_0} = \\{\\tau = x + iy \\in \\mathbb{H} : \\lvert x\\rvert \\le A,\\ y \\ge y_0\\}$（$A > 0,\\ y_0 > 0$）上で絶対かつ一様に収束し、$\\mathbb{H}$上の正則関数を定める。さらにすべての$g = \\begin{pmatrix} a_g & b_g \\\\ c_g & d_g \\end{pmatrix} \\in \\Gamma$に対して
>
>    $$
>    P_m(g\\tau) = (c_g\\tau + d_g)^k\\,P_m(\\tau) \\qquad (\\tau \\in \\mathbb{H})
>    $$
>
>    が成り立つ。
> 2. **尖点性と各高さでのフーリエ展開の一様収束**
>    $\\operatorname{Im}(\\tau) \\to +\\infty$のとき$\\operatorname{Re}(\\tau) \\in \\mathbb{R}$に関して一様に$P_m(\\tau) \\to 0$が成り立ち、$P_m \\in S_k$である。とくに任意の尖点形式$f \\in S_k$と任意に固定した高さ$y > 0$に対し、フーリエ展開$f(x + iy) = \\sum_{n=1}^\\infty a_f(n)e(nx)e^{-2\\pi n y}$は$x \\in \\mathbb{R}$に関して絶対かつ一様に収束する。

**証明.** **(1)** <!--ref:lattice-theta-poincare#lem-61-2|補題 {n}.2-->[補題 61.2](#lem-61-2)<!--/ref-->の代表系$\\mathcal{R} = \\{I\\} \\cup \\{\\gamma_{c, d} : (c, d) \\in \\mathcal{C}_+\\}$を用いる。任意の$\\tau \\in \\mathbb{H}$と$\\gamma \\in \\Gamma$に対し$\\operatorname{Im}(\\gamma\\tau) > 0$かつ$m \\ge 1$ゆえ$\\lvert e(m\\,\\gamma\\tau)\\rvert = e^{-2\\pi m\\operatorname{Im}(\\gamma\\tau)} < 1$である。$\\mathcal{C}_+ \\subset \\mathbb{Z}^2 \\setminus \\{(0, 0)\\}$に対して<!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 定理 {n}.3-->[第60章 定理 60.3](./ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->(1)の証明で得た$V_{A, y_0}$上の同じ絶対値上界を適用すれば、

$$
\\begin{aligned}
\\sum_{\\gamma \\in \\mathcal{R}} \\sup_{\\tau \\in V_{A, y_0}} \\left\\lvert (c\\tau + d)^{-k} e(m\\,\\gamma\\tau)\\right\\rvert
&\\le 1 + \\sum_{(c, d) \\in \\mathcal{C}_+} \\sup_{\\tau \\in V_{A, y_0}} \\frac{1}{\\lvert c\\tau + d\\rvert^k} \\\\
&< \\infty
\\end{aligned}
$$

となる。よって同級数は$V_{A, y_0}$上で絶対かつ一様に収束し、<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->(2)より$\\mathbb{H}$上で正則である。

また$j(\\gamma, \\tau) := c\\tau + d$とおくと、<!--ref:modular-forms-theta#def-59-1|第{n}章 定義 {n}.1-->[第59章 定義 59.1](./ch59-lattice-theta-and-modular-forms.md#def-59-1)<!--/ref-->直後のコサイクル関係式$j(\\gamma g, \\tau) = j(\\gamma, g\\tau)j(g, \\tau)$および$\\Gamma_\\infty \\backslash \\Gamma$上の全単射$\\Gamma_\\infty\\gamma \\mapsto \\Gamma_\\infty(\\gamma g)$から、絶対収束のもとで和を並べ替えて

$$
\\begin{aligned}
P_m(g\\tau)
&= \\sum_{\\gamma \\in \\Gamma_\\infty \\backslash \\Gamma} j(\\gamma, g\\tau)^{-k}\\,e\\bigl(m\\,(\\gamma g)\\tau\\bigr) \\\\
&= j(g, \\tau)^k \\sum_{\\gamma \\in \\Gamma_\\infty \\backslash \\Gamma} j(\\gamma g, \\tau)^{-k}\\,e\\bigl(m\\,(\\gamma g)\\tau\\bigr) \\\\
&= (c_g\\tau + d_g)^k\\,P_m(\\tau)
\\end{aligned}
$$

を得る。

**(2)** (1)の$g = T$より$P_m(\\tau + 1) = P_m(\\tau)$ゆえ、$\\sup_{x \\in \\mathbb{R}}\\lvert P_m(x + iy)\\rvert = \\sup_{\\lvert x\\rvert \\le 1/2}\\lvert P_m(x + iy)\\rvert$である。任意の$\\varepsilon > 0$をとると、$V_{1/2, 1}$上の収束からある$N \\in \\mathbb{N}$が存在して

$$
\\sum_{\\substack{(c, d) \\in \\mathcal{C}_+ \\\\ \\max(c, \\lvert d\\rvert) > N}} \\sup_{\\tau \\in V_{1/2, 1}} \\frac{1}{\\lvert c\\tau + d\\rvert^k}
< \\frac{\\varepsilon}{2}
$$

となる。一方、$\\mathcal{C}_+$の元は$c \\ge 1$ゆえ$\\lvert c\\tau + d\\rvert \\ge cy \\ge y$であり、残りの有限個$K_N := \\#\\{(c, d) \\in \\mathcal{C}_+ : \\max(c, \\lvert d\\rvert) \\le N\\}$の項と$e(m\\tau)$は$y \\ge 1$で

$$
\\begin{aligned}
\\lvert e(m\\tau)\\rvert + \\sum_{\\substack{(c, d) \\in \\mathcal{C}_+ \\\\ \\max(c, \\lvert d\\rvert) \\le N}} \\frac{1}{\\lvert c\\tau + d\\rvert^k}
&\\le e^{-2\\pi m y} + \\frac{K_N}{y^k} \\\\
&\\xrightarrow{y \\to +\\infty} 0
\\end{aligned}
$$

と減衰するため、十分大きい$Y_1 \\ge 1$に対し$y \\ge Y_1$で$\\frac{\\varepsilon}{2}$未満となる。よって$y \\ge Y_1$なるすべての$\\tau = x + iy \\in \\mathbb{H}$で$\\lvert P_m(\\tau)\\rvert < \\varepsilon$となり、$\\operatorname{Im}(\\tau) \\to +\\infty$で$x \\in \\mathbb{R}$に関し一様に$P_m(\\tau) \\to 0$が従う。

したがって<!--ref:modular-forms-theta#lem-59-1|第{n}章 補題 {n}.1-->[第59章 補題 59.1](./ch59-lattice-theta-and-modular-forms.md#lem-59-1)<!--/ref-->および<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->(1)より$P_m \\in S_k$である。さらに任意の$f \\in S_k$に対し$\\widetilde{f}(u) = \\sum_{n=1}^\\infty a_f(n)u^n$は$D(0, 1)$上で絶対収束するため（<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->）、固定した$y > 0$の円周$\\lvert u\\rvert = e^{-2\\pi y}$上で$\\sum_{n=1}^\\infty \\lvert a_f(n)\\rvert e^{-2\\pi n y} < \\infty$となり、$x \\in \\mathbb{R}$に関し絶対かつ一様に収束する。$\\blacksquare$

<!--ref:lattice-theta-poincare#thm-61-2|定理 {n}.2-->[定理 61.2](#thm-61-2)<!--/ref-->が示すのは$P_m \\in S_k$という所属だけであり、恒等的に零でないことまでは保証していない<!--mn:mn-61-2-->。実際、偶数$k \\in \\{4, 6, 8, 10\\}$では$S_k = \\{0\\}$ゆえすべての$m \\ge 1$で$P_m \\equiv 0$となる。そこで次節<!--ref:lattice-theta-poincare#sec-61-3|§{n}.3-->[§61.3](#sec-61-3)<!--/ref-->ではまずピーターソン内積を縦帯へ開展する公式を用意し、その次の<!--ref:lattice-theta-poincare#sec-61-4|§{n}.4-->[§61.4](#sec-61-4)<!--/ref-->で係数抽出から$P_m$の非零性や比例関係を導く。

::: margin mn-61-2 | ポアンカレ級数の消滅と線形従属性 | 恒等的に零でないことまでは保証していない
$S_k$は有限次元空間なので、無限個ある$\\{P_m\\}_{m \\ge 1}$は決して線形独立にはならず、重さ$12$未満ではすべて$0$に潰れます。直交系や基底であることを仮定せず、次節の開展を経て<!--ref:lattice-theta-poincare#sec-61-4|§{n}.4-->[§61.4](#sec-61-4)<!--/ref-->で内積の値から逆に非零性や比例関係を読み取ります。
:::

なお後に<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->・<!--ch:second-moment-preimage..theta-lifts-->[第72章](./ch72-second-moment-and-preimage-dimension.md)〜[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->で現れるポアンカレ写像$\\Pi$は別の群の保型形式空間どうしを結ぶ写像であり、本節の級数$P_m(\\tau)$そのものではないが、対称性をもつ対象を構成して内積と組み合わせ、必要な情報を抽出する動機は共通している。

---

<a id="sec-61-3"></a>
## §61.3 基本領域$\\mathcal{F}$から垂直帯$\\mathcal{U}$への開展公式

::: prereq
### 広義リーマン積分と絶対収束 | <!--ref:improper-integrals-fubini#def-18-1|第{n}章 §{n}.1 定義 {n}.1-->[第18章 §18.1 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref-->
無限区間上の広義リーマン積分の絶対収束と、絶対収束のもとでの単調性・極限移行。

### 基本領域の被覆性と内部の非同値性 | <!--ref:modular-forms-theta#thm-59-1|第{n}章 §{n}.1 定理 {n}.1-->[第59章 §59.1 定理 59.1](./ch59-lattice-theta-and-modular-forms.md#thm-59-1)<!--/ref-->
$\\mathcal{F}$による$\\mathbb{H}$の被覆性と、$\\tau \\in \\mathcal{F}^\\circ$かつ$\\gamma\\tau \\in \\mathcal{F} \\implies \\gamma = \\pm I$。

### ピーターソン内積・右剰余類代表系と収束保証 | <!--ref:lattice-theta-poincare#def-61-1|§{n}.1 定義 {n}.1-->[§61.1 定義 61.1](#def-61-1)<!--/ref-->・<!--ref:lattice-theta-poincare#lem-61-2|§{n}.2 補題 {n}.2-->[§61.2 補題 61.2](#lem-61-2)<!--/ref-->・<!--ref:lattice-theta-poincare#def-61-2|定義 {n}.2-->[定義 61.2](#def-61-2)<!--/ref-->
ピーターソン内積、完全代表系$\\mathcal{R}$、およびポアンカレ級数$P_m$の定義。
:::

ポアンカレ級数$P_m$と尖点形式$f \\in S_k$（偶数$k \\ge 4$）の内積$\\langle P_m, f\\rangle$を計算しよう。<!--ref:lattice-theta-poincare#lem-61-2|補題 {n}.2-->[補題 61.2](#lem-61-2)<!--/ref-->の代表系$\\mathcal{R}$により<!--ref:lattice-theta-poincare#def-61-2|定義 {n}.2-->[定義 61.2](#def-61-2)<!--/ref-->を展開し、各$\\gamma = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\mathcal{R}$で$f(\\tau) = (c\\tau + d)^{-k} f(\\gamma\\tau)$と式$(61.1)$を用いると、

$$
\\overline{(c\\tau + d)^{-k} e(m\\,\\gamma\\tau)}\\,f(\\tau)\\,y^k
= \\overline{e(m\\,\\gamma\\tau)}\\,f(\\gamma\\tau)\\,\\bigl(\\operatorname{Im}(\\gamma\\tau)\\bigr)^k
$$

となり、$\\mathbb{H}$上連続な周期$1$関数$\\psi(z) := \\overline{e(mz)}\\,f(z)\\bigl(\\operatorname{Im}(z)\\bigr)^k$の像$\\psi(\\gamma\\tau)$にまとまる。

実直線上の$1$次元模型では、たとえばコンパクト台をもつ連続関数$\\phi\\colon \\mathbb{R} \\to \\mathbb{C}$に対し、周期$1$区間上で平行移動の和を積分すると有限和のつなぎ合わせにより全実数の積分$\\int_{-1/2}^{1/2}\\bigl(\\sum_{n \\in \\mathbb{Z}}\\phi(x + n)\\bigr)\\,dx = \\int_{-\\infty}^\\infty \\phi(u)\\,du$へ開ける。同様に基本領域$\\mathcal{F}$上で$\\sum_{\\gamma \\in \\mathcal{R}}\\psi(\\gamma\\tau)$を積分すると、各$\\gamma(\\mathcal{F})$を平行移動$T^{-n}$で折り返した小片たちが境界の面積$0$を除いて重複なく基本縦帯

$$
\\mathcal{U} := \\left\\{z = x + iy \\in \\mathbb{H} : -\\frac{1}{2} \\le x \\le \\frac{1}{2},\\ y > 0\\right\\}
$$

を埋め尽くす（**開展**、unfolding）。ただしここでは円弧境界をもつ像$\\gamma(\\mathcal{F})$が現れるうえ、各像$\\gamma(\\mathcal{F})$自身の双曲面積は不変性から有限値$\\frac{\\pi}{3}$であるものの、$c \\ne 0$の像は密度$y^{-2}$が発散する実軸（$y \\to 0+$）へいくらでも近づく。そのため<!--ref:improper-integrals-fubini#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->を長方形分割のまま適用することはできず、有限切断$\\mathcal{F}_Y$の上で有限個の像を折り畳んでから極限$Y \\to +\\infty$をとる手順で、広義リーマン積分の枠内で直接証明する。

以下、双曲面積要素を$d\\mu(z) := \\frac{dx\\,dy}{y^2}$（$z = x + iy$）と書き、$0 < a < b < \\infty$のコンパクト長方形$\\mathcal{U}_{a, b} := \\{x + iy \\in \\mathcal{U} : a \\le y \\le b\\}$による$\\mathcal{U}$上の広義積分を

$$
\\iint_{\\mathcal{U}} \\Phi(z)\\,d\\mu(z)
:= \\lim_{\\substack{a \\to 0+ \\\\ b \\to +\\infty}} \\int_a^b \\left(\\int_{-1/2}^{1/2} \\Phi(x + iy)\\,dx\\right)\\frac{dy}{y^2}
$$

と定める（$\\lim_{a \\to 0+,\\, b \\to +\\infty}\\iint_{\\mathcal{U}_{a, b}}\\lvert\\Phi\\rvert\\,d\\mu < \\infty$のとき絶対収束）。

<a id="lem-61-3"></a>
> **補題 61.3（周期$1$関数に対する基本領域から縦帯への開展公式）**
> $\\mathcal{R}$を<!--ref:lattice-theta-poincare#lem-61-2|補題 {n}.2-->[補題 61.2](#lem-61-2)<!--/ref-->の$\\Gamma_\\infty \\backslash \\Gamma$の完全代表系とする。連続関数$\\psi\\colon \\mathbb{H} \\to \\mathbb{C}$がすべての$z \\in \\mathbb{H}$で$\\psi(z + 1) = \\psi(z)$を満たし、$\\iint_{\\mathcal{U}} \\lvert\\psi(z)\\rvert\\,d\\mu(z) < \\infty$であり、さらに各切断基本領域$\\mathcal{F}_Y$（$Y \\ge 1$）上で
>
> $$
> \\sum_{\\gamma \\in \\mathcal{R}} \\sup_{\\tau \\in \\mathcal{F}_Y} \\lvert\\psi(\\gamma\\tau)\\rvert < \\infty
> $$
>
> が成り立つと仮定する。$H_\\psi(\\tau) := \\sum_{\\gamma \\in \\mathcal{R}} \\psi(\\gamma\\tau)$とおくと、広義積分$\\iint_{\\mathcal{F}} H_\\psi(\\tau)\\,d\\mu(\\tau)$は絶対収束し、
>
> $$
> \\iint_{\\mathcal{F}} \\left(\\sum_{\\gamma \\in \\mathcal{R}} \\psi(\\gamma\\tau)\\right)\\frac{dx\\,dy}{y^2}
> = \\iint_{\\mathcal{U}} \\psi(z)\\,\\frac{dx\\,dy}{y^2}
> \\tag{61.3}
> $$
>
> が成り立つ。

**証明.** 広義リーマン積分の枠内で扱うため、境界の面積$0$と有限切断での変数変換を先に確かめる。有界閉区間$[t_0, t_1]$上の有界導関数をもつ$C^1$級弧$c$（$L_c := \\max_{[t_0, t_1]}\\lvert c'(t)\\rvert < \\infty$）は、区間を$m$等分すると各小区間の像が幅$\\frac{2L_c(t_1 - t_0)}{m}$（直径$O_c(1/m)$、定数は$t_1 - t_0$と$L_c$にのみ依存）の小正方形で覆われ、面積和が$\\frac{4L_c^2(t_1 - t_0)^2}{m} \\to 0$となるため面積$0$である。$\\partial\\mathcal{F}_Y$は$4$本のこのような弧からなり面積$0$であり、$\\mathcal{F}_Y$の縦断面は単一区間$[\\sqrt{1 - x^2}, Y]$ゆえ$\\mathcal{F}_Y$上の連続関数の$2$次元リーマン積分は先に定めた反復積分と一致する。

一方、非有界な$\\mathcal{F}$では、$\\gamma \\in \\Gamma$の下段が$(c, d)$で$c \\ne 0$のとき$iy \\in \\mathcal{F}$（$y \\ge 1$）に対して$\\operatorname{Im}\\bigl(\\gamma(iy)\\bigr) = \\frac{y}{c^2 y^2 + d^2} \\to 0$（$y \\to +\\infty$）となり、像$\\gamma(\\mathcal{F}) \\subset \\mathbb{H}$が実軸（密度$y^{-2}$が発散する境界）へいくらでも近づく。そのため、像が$\\mathbb{H}$内のコンパクト領域にとどまり$c\\tau + d$も$0$から離れる有限切断$\\mathcal{F}_Y$上で変数変換を行う。

**ステップ1（有限個の像の折り畳み）.**
$Y \\ge 1$と$\\gamma \\in \\mathcal{R}$を固定する。$\\gamma(\\mathcal{F}_Y)$は$\\mathbb{H}$内のコンパクト集合ゆえ、整数$N_{\\gamma, Y} \\in \\mathbb{N}$を$N_{\\gamma, Y} > \\sup_{w \\in \\gamma(\\mathcal{F}_Y)}\\lvert\\operatorname{Re}(w)\\rvert + 1$と選ぶと$\\lvert n\\rvert > N_{\\gamma, Y}$で$\\mathcal{U} \\cap T^{-n}\\gamma(\\mathcal{F}_Y) = \\emptyset$となり境界の点も漏れない。各$\\lvert n\\rvert \\le N_{\\gamma, Y}$に対し

$$
\\begin{aligned}
E_{\\gamma, Y, n} &:= \\left\\{w \\in \\gamma(\\mathcal{F}_Y) : n - \\frac{1}{2} \\le \\operatorname{Re}(w) \\le n + \\frac{1}{2}\\right\\}, \\\\
\\widetilde{E}_{\\gamma, Y, n} &:= T^{-n}(E_{\\gamma, Y, n}) = \\mathcal{U} \\cap T^{-n}\\gamma(\\mathcal{F}_Y)
\\end{aligned}
$$

とおく。これらの各境界は、元の境界$\\partial\\mathcal{F}_Y$の滑らかな像と切断用の有限な縦線分（およびそれらの平行移動）の合併に含まれるため面積$0$である。よって$d\\mu$の$\\Gamma$不変性および$\\psi(z + n) = \\psi(z)$により、$\\Phi = \\psi$と$\\Phi = \\lvert\\psi\\rvert$の双方に対し

$$
\\begin{aligned}
\\iint_{\\mathcal{F}_Y} \\Phi(\\gamma\\tau)\\,d\\mu(\\tau)
&= \\iint_{\\gamma(\\mathcal{F}_Y)} \\Phi(w)\\,d\\mu(w) \\\\
&= \\sum_{\\lvert n\\rvert \\le N_{\\gamma, Y}} \\iint_{\\widetilde{E}_{\\gamma, Y, n}} \\Phi(z)\\,d\\mu(z)
\\end{aligned}
$$

が成り立つ。

$\\mathcal{F}_Y^\\circ := \\{\\tau \\in \\mathcal{F}^\\circ : \\operatorname{Im}(\\tau) < Y\\}$とおく。異なる$(\\gamma, n), (\\gamma', n') \\in \\mathcal{R} \\times \\mathbb{Z}$の開内部$T^{-n}\\gamma(\\mathcal{F}_Y^\\circ)$と$T^{-n'}\\gamma'(\\mathcal{F}_Y^\\circ)$が点$z$を共有すれば、$\\gamma^{-1}T^n z, (\\gamma')^{-1}T^{n'} z \\in \\mathcal{F}^\\circ$ゆえ<!--ref:modular-forms-theta#thm-59-1|第{n}章 定理 {n}.1-->[第59章 定理 59.1](./ch59-lattice-theta-and-modular-forms.md#thm-59-1)<!--/ref-->(2)から$(\\gamma')^{-1}T^{n' - n}\\gamma = \\pm I$、すなわち$T^{n' - n}\\gamma = \\pm\\gamma'$となり、<!--ref:lattice-theta-poincare#lem-61-2|補題 {n}.2-->[補題 61.2](#lem-61-2)<!--/ref-->から$\\gamma = \\gamma'$および$n = n'$が従う。よって有限部分集合$\\mathcal{R}_0 \\subset \\mathcal{R}$に対し

$$
D(\\mathcal{R}_0, Y)
:= \\bigcup_{\\gamma \\in \\mathcal{R}_0} \\bigcup_{\\lvert n\\rvert \\le N_{\\gamma, Y}} \\widetilde{E}_{\\gamma, Y, n}
\\subset \\mathcal{U}
$$

とおけば（$N_{\\gamma, Y}$の選び方から全$n \\in \\mathbb{Z}$の和に等しいため$D(\\mathcal{R}_0, Y)$は$\\mathcal{R}_0$と$Y$の双方に関して単調増加である）、小片同士は面積$0$の境界でのみ交わり

$$
\\sum_{\\gamma \\in \\mathcal{R}_0} \\iint_{\\mathcal{F}_Y} \\Phi(\\gamma\\tau)\\,d\\mu(\\tau)
= \\iint_{D(\\mathcal{R}_0, Y)} \\Phi(z)\\,d\\mu(z)
$$

が成立する。

**ステップ2（コンパクト長方形$\\mathcal{U}_{a, b}$の有限被覆）.**
任意の$0 < a < b < \\infty$をとる。$\\mathcal{U}_{a, b}$上の各点$z = x + iy$に対し、<!--ref:modular-forms-theta#thm-59-1|第{n}章 定理 {n}.1-->[第59章 定理 59.1](./ch59-lattice-theta-and-modular-forms.md#thm-59-1)<!--/ref-->(1)より$w := gz \\in \\mathcal{F}$なる$g = \\begin{pmatrix} a_0 & b_0 \\\\ c_0 & d_0 \\end{pmatrix} \\in \\Gamma$がとれる。式$(61.1)$より$\\frac{\\sqrt{3}}{2} \\le \\operatorname{Im}(w) = \\frac{y}{(c_0 x + d_0)^2 + c_0^2 y^2}$であり、$c_0 = 0$なら$\\lvert d_0\\rvert = 1$より$\\operatorname{Im}(w) = y \\le b$、$c_0 \\ne 0$なら分母$\\ge y^2$より$\\operatorname{Im}(w) \\le \\frac{1}{y} \\le \\frac{1}{a}$であるから、$Y_{a, b} := \\max\\bigl(1, b, \\frac{1}{a}\\bigr)$とおけば常に$w \\in \\mathcal{F}_{Y_{a, b}}$となる。

また$a \\le y \\le b$と$\\lvert x\\rvert \\le \\frac{1}{2}$から$c_0^2 a^2 \\le \\frac{2b}{\\sqrt{3}}$および$(c_0 x + d_0)^2 \\le \\frac{2b}{\\sqrt{3}}$が従うため、下段$(c_0, d_0) \\in \\mathbb{Z}^2$の候補は有限個に限られる。各$(c_0, d_0)$に固定した行列$g_{c_0, d_0} \\in \\Gamma$に対し<!--ref:lattice-theta-poincare#lem-61-2|補題 {n}.2-->[補題 61.2](#lem-61-2)<!--/ref-->(1)より$g = \\pm T^m g_{c_0, d_0}$（$m \\in \\mathbb{Z}$）と書け、$\\mathcal{U}_{a, b}$上での$\\operatorname{Re}(g_{c_0, d_0} z)$の有界性と$\\lvert\\operatorname{Re}(g_{c_0, d_0} z) + m\\rvert = \\lvert\\operatorname{Re}(gz)\\rvert \\le \\frac{1}{2}$より$m$も有限通りに絞られる。よって$\\mathcal{U}_{a, b}$を覆う行列$g$の有限集合$G_{a, b} \\subset \\Gamma$がとれる。

各$g \\in G_{a, b}$に対し逆元を$g^{-1} = \\pm T^{-n}\\gamma$（$\\gamma \\in \\mathcal{R},\\ n \\in \\mathbb{Z}$）と表し、現れる$\\gamma$の有限集合を$\\mathcal{R}_{a, b} \\subset \\mathcal{R}$とおく。$z \\in \\mathcal{U}_{a, b}$と対応する$w = gz \\in \\mathcal{F}_{Y_{a, b}}$では$z = T^{-n}(\\gamma w) \\in \\mathcal{U}$であるため、$\\gamma w \\in \\gamma(\\mathcal{F}_{Y_{a, b}})$かつ$\\operatorname{Re}(\\gamma w) = \\operatorname{Re}(z) + n \\in [n - \\frac{1}{2}, n + \\frac{1}{2}]$（よって$\\lvert n\\rvert \\le \\lvert\\operatorname{Re}(\\gamma w)\\rvert + \\frac{1}{2} < N_{\\gamma, Y_{a, b}}$）が成り立つ。したがって$z \\in \\widetilde{E}_{\\gamma, Y_{a, b}, n}$、すなわち$\\mathcal{U}_{a, b} \\subseteq D(\\mathcal{R}_{a, b}, Y_{a, b})$を得る。

**ステップ3（極限移行）.**
任意の$\\varepsilon > 0$をとる。$\\iint_{\\mathcal{U}}\\lvert\\psi\\rvert\\,d\\mu < \\infty$ゆえ、$\\iint_{\\mathcal{U}}\\lvert\\psi\\rvert\\,d\\mu - \\iint_{\\mathcal{U}_{a, b}}\\lvert\\psi\\rvert\\,d\\mu < \\varepsilon$となる$0 < a < b < \\infty$を選ぶ。すべての$Y \\ge Y_{a, b}$と有限集合$\\mathcal{R}_0 \\supseteq \\mathcal{R}_{a, b}$に対し$\\mathcal{U}_{a, b} \\subseteq D(\\mathcal{R}_0, Y) \\subset \\mathcal{U}$が成り立つから、ステップ1の等式（$D(\\mathcal{R}_0, Y) \\subset \\mathcal{U}_{a', b'}$なる十分大きい長方形で挟んで$a' \\to 0+,\\ b' \\to +\\infty$をとる）により$\\Phi = \\psi, \\lvert\\psi\\rvert$の両方で

$$
\\left\\lvert \\sum_{\\gamma \\in \\mathcal{R}_0} \\iint_{\\mathcal{F}_Y} \\Phi(\\gamma\\tau)\\,d\\mu(\\tau)
- \\iint_{\\mathcal{U}} \\Phi(z)\\,d\\mu(z)\\right\\rvert
\\le \\iint_{\\mathcal{U}} \\lvert\\psi(z)\\rvert\\,d\\mu(z)
- \\iint_{\\mathcal{U}_{a, b}} \\lvert\\psi(z)\\rvert\\,d\\mu(z)
< \\varepsilon
$$

が成り立つ。

一方、各$Y \\ge 1$を固定すると$\\mathcal{F}_Y$の双曲面積$\\le \\frac{\\pi}{3}$と仮定$\\sum_{\\gamma \\in \\mathcal{R}}\\sup_{\\tau \\in \\mathcal{F}_Y}\\lvert\\psi(\\gamma\\tau)\\rvert < \\infty$より、$H_\\Phi(\\tau) := \\sum_{\\gamma \\in \\mathcal{R}}\\Phi(\\gamma\\tau)$は$\\mathcal{F}_Y$上一様収束する連続関数であり、

$$
\\left\\lvert \\iint_{\\mathcal{F}_Y} H_\\Phi(\\tau)\\,d\\mu(\\tau)
- \\sum_{\\gamma \\in \\mathcal{R}_0} \\iint_{\\mathcal{F}_Y} \\Phi(\\gamma\\tau)\\,d\\mu(\\tau)\\right\\rvert
\\le \\frac{\\pi}{3}\\sum_{\\gamma \\in \\mathcal{R} \\setminus \\mathcal{R}_0} \\sup_{\\tau \\in \\mathcal{F}_Y}\\lvert\\psi(\\gamma\\tau)\\rvert
$$

は$\\mathcal{R}_0$を増やすと$0$に収束する。よってすべての$Y \\ge Y_{a, b}$で$\\bigl\\lvert\\iint_{\\mathcal{F}_Y} H_\\Phi\\,d\\mu - \\iint_{\\mathcal{U}} \\Phi\\,d\\mu\\bigr\\rvert \\le \\varepsilon$となり、$Y \\to +\\infty$をとれば$\\Phi = \\psi$から式$(61.3)$が、$\\Phi = \\lvert\\psi\\rvert$から$\\iint_{\\mathcal{F}} H_{\\lvert\\psi\\rvert}\\,d\\mu = \\iint_{\\mathcal{U}}\\lvert\\psi\\rvert\\,d\\mu < \\infty$が従う。とくに$\\lvert H_\\psi(\\tau)\\rvert \\le H_{\\lvert\\psi\\rvert}(\\tau)$より$\\iint_{\\mathcal{F}}\\lvert H_\\psi(\\tau)\\rvert\\,d\\mu(\\tau) \\le \\iint_{\\mathcal{F}} H_{\\lvert\\psi\\rvert}(\\tau)\\,d\\mu(\\tau) < \\infty$（絶対収束）も成り立つ。$\\blacksquare$

<!--ref:lattice-theta-poincare#lem-61-3|補題 {n}.3-->[補題 61.3](#lem-61-3)<!--/ref-->を$\\langle P_m, f\\rangle$へ適用する際、縦帯の底に近い領域での絶対可積分性<!--mn:mn-61-3-->は<!--ref:lattice-theta-poincare#lem-61-1|補題 {n}.1-->[補題 61.1](#lem-61-1)<!--/ref-->(2)の大域評価である式$(61.2)$によって保証される。これにより第$m$フーリエ係数の抽出公式と$S_k$の生成が同時に従う。

::: margin mn-61-3 | 縦帯の底における収束の仕組み | 縦帯の底に近い領域での絶対可積分性
基本領域$\\mathcal{F}$は$y \\ge \\sqrt{3}/2$に浮いていますが、開展後の縦帯$\\mathcal{U}$は実軸$y \\to 0+$まで届きます。そこでは$e^{-2\\pi m y} \\to 1$となり指数減衰が効きませんが、$y^{k/2}\\lvert f\\rvert \\le M_f$と測度$y^{-2}$を合わせた$y^{k/2 - 2}$が$k \\ge 4$で非負べきになるため可積分性が保たれます。
:::

---

<a id="sec-61-4"></a>
## §61.4 ポアンカレ級数によるフーリエ係数の抽出と$S_k$の生成

::: prereq
### 一様収束級数の項別積分とガンマ積分 | <!--ref:zeta-euler#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->・<!--ref:gamma-function#lem-12-1|第{n}章 §{n}.1 補題 {n}.1-->[第12章 §12.1 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->
一様収束する連続関数列の有界閉区間上の項別積分と、$\\int_0^\\infty e^{-t} t^{k - 2}\\,dt = \\Gamma(k - 1)$。

### 尖点形式空間の有限次元性と判別式形式$\\Delta$ | <!--ref:valence-formula-eisenstein#thm-60-2|第{n}章 §{n}.2 定理 {n}.2-->[第60章 §60.2 定理 60.2](./ch60-valence-formula-and-eisenstein-series.md#thm-60-2)<!--/ref-->・<!--ref:valence-formula-eisenstein#thm-60-3|§{n}.3 定理 {n}.3-->[§60.3 定理 60.3](./ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->
$\\dim_{\\mathbb{C}} S_k \\le \\lfloor k/12\\rfloor$、先頭$\\lfloor k/12\\rfloor + 1$係数による一意決定、および$S_{12} = \\mathbb{C}\\Delta$。

### ピーターソン内積・ポアンカレ級数と開展公式 | <!--ref:lattice-theta-poincare#lem-61-1|§{n}.1 補題 {n}.1-->[§61.1 補題 61.1](#lem-61-1)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-61-1|定理 {n}.1-->[定理 61.1](#thm-61-1)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-61-2|§{n}.2 定理 {n}.2-->[§61.2 定理 61.2](#thm-61-2)<!--/ref-->・<!--ref:lattice-theta-poincare#lem-61-3|§{n}.3 補題 {n}.3-->[§61.3 補題 61.3](#lem-61-3)<!--/ref-->
$y^{k/2}\\lvert f(\\tau)\\rvert \\le M_f$、ピーターソン内積の正定値性、$P_m \\in S_k$と各高さでのフーリエ展開の一様収束、および$\\mathcal{F}$から$\\mathcal{U}$への開展公式。
:::

開展公式によって$\\mathcal{F}$上の内積が幅$1$の縦帯$\\mathcal{U}$上の積分に帰着すると、あとは横方向と縦方向を順に積分するだけで目的の係数が浮かび上がる。横方向$x \\in [-\\frac{1}{2}, \\frac{1}{2}]$の積分では単一波$e(-mx)$と$e(nx)$の直交性$\\int_{-1/2}^{1/2} e((n - m)x)\\,dx = \\delta_{m, n}$が第$m$項以外をすべて消し去り、残った単一項の縦方向$y \\in (0, \\infty)$の積分がガンマ因子を与えて抽出公式を閉じる。

<a id="thm-61-3"></a>
> **定理 61.3（ピーターソンの係数抽出公式と$S_k$の生成）**
> 偶数$k \\ge 4$および$m \\in \\mathbb{N}$に対して次が成り立つ。
>
> 1. **フーリエ係数の抽出公式**
>    任意の尖点形式$f(\\tau) = \\sum_{n=1}^\\infty a_f(n)e(n\\tau) \\in S_k$に対し、
>
>    $$
>    \\langle P_m, f\\rangle
>    = \\frac{\\Gamma(k - 1)}{(4\\pi m)^{k - 1}}\\,a_f(m)
>    \\tag{61.4}
>    $$
>
>    が成り立つ（ここで$\\Gamma(k - 1) = (k - 2)!$）。
> 2. **ポアンカレ級数による$S_k$の生成**
>    $d := \\lfloor k/12\\rfloor$とおくと、有限集合$\\{P_1, \\dots, P_d\\}$（したがって$\\{P_m : m \\in \\mathbb{N}\\}$全体）は$S_k$を張る（$d = 0$のときは空集合が零空間$\\{0\\}$を張るとみなす）。

**証明.** **(1)** $\\psi(z) := \\overline{e(mz)}\\,f(z)\\bigl(\\operatorname{Im}(z)\\bigr)^k$に対し<!--ref:lattice-theta-poincare#lem-61-3|補題 {n}.3-->[補題 61.3](#lem-61-3)<!--/ref-->の仮定を確かめる。各$Y \\ge 1$では$\\mathcal{F}_Y \\subset V_{1/2, \\sqrt{3}/2}$上の連続性より$B_Y := \\max_{\\tau \\in \\mathcal{F}_Y}\\lvert f(\\tau)\\rvert y^k < \\infty$であり、<!--ref:lattice-theta-poincare#thm-61-2|定理 {n}.2-->[定理 61.2](#thm-61-2)<!--/ref-->(1)の証明の評価から

$$
\\begin{aligned}
\\sum_{\\gamma \\in \\mathcal{R}} \\sup_{\\tau \\in \\mathcal{F}_Y} \\lvert\\psi(\\gamma\\tau)\\rvert
&= \\sum_{\\gamma \\in \\mathcal{R}} \\sup_{\\tau \\in \\mathcal{F}_Y} \\left\\lvert (c\\tau + d)^{-k} e(m\\,\\gamma\\tau) f(\\tau) y^k\\right\\rvert \\\\
&\\le B_Y \\left(1 + \\sum_{(c, d) \\in \\mathcal{C}_+} \\sup_{\\tau \\in V_{1/2, \\sqrt{3}/2}} \\frac{1}{\\lvert c\\tau + d\\rvert^k}\\right) \\\\
&< \\infty
\\end{aligned}
$$

となる。また縦帯$\\mathcal{U}$上では<!--ref:lattice-theta-poincare#lem-61-1|補題 {n}.1-->[補題 61.1](#lem-61-1)<!--/ref-->(2)の大域評価である式$(61.2)$（$y^{k/2}\\lvert f(z)\\rvert \\le M_f$）より

$$
\\begin{aligned}
\\frac{\\lvert\\psi(x + iy)\\rvert}{y^2}
&= e^{-2\\pi m y}\\bigl(y^{k/2}\\lvert f(x + iy)\\rvert\\bigr)y^{k/2 - 2} \\\\
&\\le M_f\\,y^{k/2 - 2} e^{-2\\pi m y}
\\end{aligned}
$$

であり、$k \\ge 4$（$k/2 - 2 \\ge 0$）と$m \\ge 1$から$\\iint_{\\mathcal{U}}\\lvert\\psi(z)\\rvert\\,d\\mu(z) < \\infty$が従う。

よって式$(61.3)$を適用できる。各$y > 0$を固定すると<!--ref:lattice-theta-poincare#thm-61-2|定理 {n}.2-->[定理 61.2](#thm-61-2)<!--/ref-->(2)により$f(x + iy) = \\sum_{n=1}^\\infty a_f(n)e^{-2\\pi n y}e(nx)$が$x \\in [-\\frac{1}{2}, \\frac{1}{2}]$上一様収束するため、まず$x$方向の積分だけを<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->で項別計算すると、$\\int_{-1/2}^{1/2} e\\bigl((n - m)x\\bigr)\\,dx = \\delta_{m, n}$より

$$
\\begin{aligned}
\\int_{-1/2}^{1/2} \\psi(x + iy)\\,dx
&= \\sum_{n=1}^\\infty a_f(n)\\,y^k e^{-2\\pi(m + n)y}\\,\\delta_{m, n} \\\\
&= a_f(m)\\,y^k e^{-4\\pi m y}
\\end{aligned}
$$

を得る。続いて$y$について積分し、置換$t = 4\\pi m y$と<!--ref:gamma-function#lem-12-1|第{n}章 補題 {n}.1-->[第12章 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->を用いると、

$$
\\begin{aligned}
\\langle P_m, f\\rangle
&= \\lim_{\\substack{a \\to 0+ \\\\ b \\to +\\infty}} \\int_a^b a_f(m)\\,y^{k - 2} e^{-4\\pi m y}\\,dy \\\\
&= \\frac{a_f(m)}{(4\\pi m)^{k - 1}} \\int_0^\\infty t^{k - 2} e^{-t}\\,dt \\\\
&= \\frac{\\Gamma(k - 1)}{(4\\pi m)^{k - 1}}\\,a_f(m)
\\end{aligned}
$$

となり式$(61.4)$が示される。

**(2)** $W := \\operatorname{span}_{\\mathbb{C}}\\{P_1, \\dots, P_d\\} \\subseteq S_k$とおく。$S_k$は有限次元（<!--ref:valence-formula-eisenstein#thm-60-2|第{n}章 定理 {n}.2-->[第60章 定理 60.2](./ch60-valence-formula-and-eisenstein-series.md#thm-60-2)<!--/ref-->(2)）かつ<!--ref:lattice-theta-poincare#thm-61-1|定理 {n}.1-->[定理 61.1](#thm-61-1)<!--/ref-->(2)より$\\langle\\cdot, \\cdot\\rangle$は正定値エルミート内積ゆえ、$W$の正規直交基底$e_1, \\dots, e_r$（$0 \\le r \\le d$）をとれる。任意の$g \\in S_k$に対し$h := g - \\sum_{j=1}^r \\langle e_j, g\\rangle e_j \\in S_k$とおくと、全$1 \\le m \\le d$で$\\langle P_m, h\\rangle = 0$が成り立つ。すると(1)の式$(61.4)$と$h \\in S_k$から$a_h(0) = a_h(1) = \\cdots = a_h(d) = 0$が従い、<!--ref:valence-formula-eisenstein#thm-60-2|第{n}章 定理 {n}.2-->[第60章 定理 60.2](./ch60-valence-formula-and-eisenstein-series.md#thm-60-2)<!--/ref-->(2)より$h = 0$、すなわち$g \\in W$となって$S_k = W$を得る。$\\blacksquare$

具体的な重さで$\\{P_m\\}_{m \\ge 1}$の振る舞いを確かめよう。重さ$k = 12$では<!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 定理 {n}.3-->[第60章 定理 60.3](./ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->(3)より$S_{12} = \\mathbb{C}\\Delta$かつ$a_\\Delta(1) = 1,\\ a_\\Delta(2) = -24$である。式$(61.4)$に$f = \\Delta,\\ m = 1$を代入すれば$\\langle P_1, \\Delta\\rangle = \\frac{10!}{(4\\pi)^{11}} > 0$となるから、無限級数の各項を直接計算することなく**$P_1 \\ne 0$**および$S_{12} = \\mathbb{C}P_1$が従う。

さらに$\\dim_{\\mathbb{C}} S_{12} = 1$より$P_2 = \\lambda P_1$（$\\lambda \\in \\mathbb{C}$）と表せるため、$\\Delta$との内積で第$1$変数の反線形性を使うと

$$
\\begin{aligned}
\\overline{\\lambda}\\langle P_1, \\Delta\\rangle
&= \\langle P_2, \\Delta\\rangle \\\\
&= \\frac{10!}{(8\\pi)^{11}}(-24) \\\\
&= -\\frac{3}{256}\\langle P_1, \\Delta\\rangle
\\end{aligned}
$$

となる。よって実係数$\\lambda = -\\frac{3}{256}$が定まり、無限剰余類級数同士の間の比例関係

$$
P_2(\\tau) = -\\frac{3}{256}\\,P_1(\\tau) \\qquad (k = 12)
$$

が得られる（重さ$16$での比例関係や、$2$次元となる最小の重さ$24$で$P_1, P_2$が線形独立になることは<!--ex:lattice-theta-poincare#exr-61-2|問題 {n}.2-->[問題 61.2](../exercises/ex61.md#exr-61-2)<!--/ex-->で調べる）。

こうして、望む波$e(m\\tau)$に重さ因子を付けて右剰余類$\\Gamma_\\infty \\backslash \\Gamma$にわたり足し上げたポアンカレ級数$P_m$を作り、内積の開展で得た$\\langle P_m, f\\rangle$に式$(61.4)$の明示因子の逆数$\\frac{(4\\pi m)^{k - 1}}{\\Gamma(k - 1)}$を掛けて係数$a_f(m)$を取り出す道筋が見えた。本章のこの仕組みこそが、のちに第XIV部のうち<!--ch:theta-kernels-seesaw..seesaw-theta-chains-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->で保型周期を内積として読み替える議論の予行演習にあたる。ただしユニタリ群上の設定では、周期積分の収束・保型形式空間の有限次元性・表現ベクトルを保証する手続きがそちらの文脈で改めて必要になる。

一方、第XI部（<!--ch:lattice-poisson-theta..lattice-theta-poincare-->[第58章](./ch58-lattice-poisson-and-theta-series.md)〜[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->）では$1$つの格子を固定し、上半平面$\\mathbb{H}$でも基本領域$\\mathcal{F}$に切り出すことで同じ軌道の重複を避けて内積を計算した。次の第XII部（<!--ch:hermitian-lattices..mass-inner-product-theta-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）では舞台をCM体上の格子へ移すが、多数の格子をひとまとめに扱うときには「どれを同じ格子と数え、どんな重みで足し合わせればよいか」という新しい疑問が生じる。まず次章<!--ch:hermitian-lattices-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)<!--/ch-->ではCM体上の内積をもつ格子と二つの双対格子を定め、どの素数冪$p^m$を法としても見分けがつかないのに全体では移り合わない格子（たとえば$\\mathbb{Z}[i]^2$上で同じ行列式$5$をもちながら、値$1$を表すものと表さないもの）が共存することを確かめる。では、続く<!--ch:hermitian-class-finiteness-->[第63章](./ch63-hermitian-reduction-and-class-finiteness.md)<!--/ch-->でその型が有限個に限られることをどう示し、<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->で対称性の多さに応じた重み付きの内積をどう組めばよいだろうか。そこで組む内積が、のちに<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の素数冪残差の片側上界から零点の位置を制限し、<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->の無零点半平面との同値性と<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->の$\\psi(x)$から$\\pi(x)$への換算を通じて素数計数誤差の評価へ戻る土台になる。

---

<a id="sec-61-5"></a>
## §61.5 演習問題

---

<a id="col-61-01"></a>
::: info 章末余白コラム：内積が取り出す係数
第XI部（<!--ch:lattice-poisson-theta..lattice-theta-poincare-->[第58章](./ch58-lattice-poisson-and-theta-series.md)〜[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->）は$E_8$格子の長さの二乗$2n$のベクトル数を求める問い（二次形式による自然数の表現個数の問題）から出発し、本章で尖点形式のフーリエ係数を内積で取り出す公式へ到達した。実はこの$2$つの主題は、ピーターソン自身の研究の歩みとも重なっている。

<!--ch:hecke-l-functions-->[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->で登場したヘッケは、ピーターソンの博士論文の指導教員でもある。ピーターソンはハンブルクで二次形式による自然数の表現を主題として**1925年**に博士号を取得し、のちに**1939年**の論文[\`[Pet1939]\`](../references/bibliography.md#bib-pet1939)でモジュラー形式の空間に双曲面積に基づく内積を導入した。

実際、重さ$12$では尖点形式の成分が格子の表現個数そのものを左右する。たとえば$E_8$を$3$つ直交直和した階数$24$の偶自己双対格子$L_{24} := E_8 \\oplus E_8 \\oplus E_8$のテータ級数は$\\theta_{L_{24}}(\\tau) = \\theta_{E_8}(\\tau)^3 = E_4(\\tau)^3 \\in M_{12}$であり、長さの二乗が$2$の最短ベクトルは各成分の$240$本を合わせて$720$本ある。一方、$E_4(\\tau)^3$のアイゼンシュタイン成分$E_{12}$の第$1$係数は<!--ex:valence-formula-eisenstein#exr-60-5|第{n}章 問題 {n}.5-->[第60章 問題 60.5](../exercises/ex60.md#exr-60-5)<!--/ex-->で求める通り$\\frac{65520}{691}$となり整数にすらならない。その非整数のずれを尖点形式成分$\\frac{432000}{691}\\Delta(\\tau)$が埋めることで、$n \\ge 1$のすべての殻のベクトル個数$\\frac{65520}{691}\\sigma_{11}(n) + \\frac{432000}{691}a_\\Delta(n)$が整数として実現される。

内積によって保型形式から算術的データを抽出する視点は、<!--ch:mass-inner-product-theta-->[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->の質量重み付き内積や<!--ch:doubling-rallis-->[第76章](./ch76-doubling-method-and-rallis-formula.md)<!--/ch-->のラリス内積公式へと引き継がれる。
:::
`,n=`# 第<!--chnum:lattice-theta-poincare-->61<!--/chnum-->章 演習問題

<a id="exr-61-1"></a>
### 問題 61.1（証明｜★★☆）
アイゼンシュタイン級数$E_k$と尖点形式空間$S_k$のピーターソン内積に関する直交性について、次を示せ（$\\Gamma := \\mathrm{SL}_2(\\mathbb{Z}),\\ S_k := S_k(\\Gamma)$）。

1. 偶数$k \\ge 4$に対し、$(a, b) \\in \\mathbb{Z}^2 \\setminus \\{(0, 0)\\}$を$g := \\gcd(\\lvert a\\rvert, \\lvert b\\rvert) \\in \\mathbb{N}$で括り出すことにより、

   $$
   \\begin{aligned}
   E_k(\\tau)
   &= \\frac{1}{2}\\sum_{\\substack{(c, d) \\in \\mathbb{Z}^2 \\\\ \\gcd(c, d) = 1}} \\frac{1}{(c\\tau + d)^k} \\\\
   &= \\sum_{\\gamma \\in \\Gamma_\\infty \\backslash \\Gamma} \\frac{1}{(c\\tau + d)^k} \\qquad (\\tau \\in \\mathbb{H})
   \\end{aligned}
   $$

   が成り立つことを示せ。
2. 任意の偶数$k \\ge 4$と任意の$f \\in S_k$に対して、<!--ref:lattice-theta-poincare#lem-61-3|第{n}章 補題 {n}.3-->[第61章 補題 61.3](../chapters/ch61-lattice-theta-and-poincare-series.md#lem-61-3)<!--/ref-->の仮定がすべて満たされることを確かめ、直交関係

   $$
   \\langle E_k, f\\rangle
   = \\iint_{\\mathcal{F}} \\overline{E_k(\\tau)}\\,f(\\tau)\\,y^k\\,\\frac{dx\\,dy}{y^2}
   = 0
   $$

   を証明せよ。

::: details ヒント
1. <!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 定理 {n}.3-->[第60章 定理 60.3](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->(1)の絶対収束下で$(a, b) = (gc, gd)$と分解して$\\zeta(k)$を括り出し、<!--ref:lattice-theta-poincare#lem-61-2|補題 {n}.2-->[補題 61.2](../chapters/ch61-lattice-theta-and-poincare-series.md#lem-61-2)<!--/ref-->を適用します。
2. $\\psi_0(z) := f(z)\\bigl(\\operatorname{Im}(z)\\bigr)^k$に対し、$\\mathcal{F}_Y$上の上限和には<!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 定理 {n}.3-->[第60章 定理 60.3](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->(1)の上界を、縦帯$\\mathcal{U}$上の可積分性には<!--ref:lattice-theta-poincare#lem-61-1|補題 {n}.1-->[補題 61.1](../chapters/ch61-lattice-theta-and-poincare-series.md#lem-61-1)<!--/ref-->の(1)と(2)を$y \\ge 1$と$0 < y \\le 1$で使い分けます。
:::

::: details 解答
1. 固定した$\\tau \\in \\mathbb{H}$で$G_k(\\tau)$は絶対収束する（<!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 定理 {n}.3-->[第60章 定理 60.3](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->(1)）。各$(a, b) \\in \\mathbb{Z}^2 \\setminus \\{(0, 0)\\}$は$g := \\gcd(\\lvert a\\rvert, \\lvert b\\rvert) \\in \\mathbb{N}$と$\\gcd(c, d) = 1$なる$(c, d) \\in \\mathbb{Z}^2$により$(a, b) = (gc, gd)$とただ$1$通りに表されるため、二重和に組み替えて

   $$
   \\begin{aligned}
   G_k(\\tau)
   &= \\sum_{g=1}^\\infty \\frac{1}{g^k} \\sum_{\\substack{(c, d) \\in \\mathbb{Z}^2 \\\\ \\gcd(c, d) = 1}} \\frac{1}{(c\\tau + d)^k} \\\\
   &= \\zeta(k) \\sum_{\\substack{(c, d) \\in \\mathbb{Z}^2 \\\\ \\gcd(c, d) = 1}} \\frac{1}{(c\\tau + d)^k}
   \\end{aligned}
   $$

   を得る。$2\\zeta(k)$で割れば第$1$式が成り立ち、$k$が偶数ゆえ$(-c\\tau - d)^{-k} = (c\\tau + d)^{-k}$であることと、<!--ref:lattice-theta-poincare#lem-61-2|第{n}章 補題 {n}.2-->[第61章 補題 61.2](../chapters/ch61-lattice-theta-and-poincare-series.md#lem-61-2)<!--/ref-->による互いに素な下段$(c, d)$を符号の違いを除いて取った集合と右剰余類集合$\\Gamma_\\infty \\backslash \\Gamma$の$1$対$1$対応から第$2$式を得る。

2. <!--ref:lattice-theta-poincare#lem-61-2|補題 {n}.2-->[補題 61.2](../chapters/ch61-lattice-theta-and-poincare-series.md#lem-61-2)<!--/ref-->の代表系$\\mathcal{R}$と$\\psi_0(z) := f(z)\\bigl(\\operatorname{Im}(z)\\bigr)^k$をとる。$\\psi_0$は$\\mathbb{H}$上連続かつ周期$1$をもち、各$\\gamma = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\mathcal{R}$で$f(\\tau) = (c\\tau + d)^{-k}f(\\gamma\\tau)$および$\\operatorname{Im}(\\gamma\\tau) = y/\\lvert c\\tau + d\\rvert^2$から$\\overline{(c\\tau + d)^{-k}}\\,f(\\tau)\\,y^k = \\psi_0(\\gamma\\tau)$が成り立つ。各$Y \\ge 1$では$\\mathcal{F}_Y \\subset V_{1/2, \\sqrt{3}/2}$上で$B_Y := \\max_{\\tau \\in \\mathcal{F}_Y}\\lvert f(\\tau)\\rvert y^k < \\infty$であり、<!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 定理 {n}.3-->[第60章 定理 60.3](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->(1)の証明で得た$V_{1/2, \\sqrt{3}/2}$上の絶対値上界より

   $$
   \\begin{aligned}
   \\sum_{\\gamma \\in \\mathcal{R}} \\sup_{\\tau \\in \\mathcal{F}_Y} \\lvert\\psi_0(\\gamma\\tau)\\rvert
   &\\le B_Y \\left(1 + \\sum_{(c, d) \\in \\mathcal{C}_+} \\sup_{\\tau \\in V_{1/2, \\sqrt{3}/2}} \\frac{1}{\\lvert c\\tau + d\\rvert^k}\\right) \\\\
   &< \\infty
   \\end{aligned}
   $$

   が成り立つ。

   次に縦帯$\\mathcal{U}$上の絶対可積分性を確かめる。$0 < y \\le 1$では<!--ref:lattice-theta-poincare#lem-61-1|補題 {n}.1-->[補題 61.1](../chapters/ch61-lattice-theta-and-poincare-series.md#lem-61-1)<!--/ref-->(2)の$y^{k/2}\\lvert f(x + iy)\\rvert \\le M_f$より$\\frac{\\lvert\\psi_0(x + iy)\\rvert}{y^2} \\le M_f y^{k/2 - 2}$（$k \\ge 4$ゆえ$k/2 - 2 \\ge 0$）、$y \\ge 1$では同補題(1)の$\\lvert f(x + iy)\\rvert \\le C_{f, 1}e^{-2\\pi y}$より$\\frac{\\lvert\\psi_0(x + iy)\\rvert}{y^2} \\le C_{f, 1}y^{k - 2}e^{-2\\pi y}$となるため、

   $$
   \\iint_{\\mathcal{U}} \\lvert\\psi_0(z)\\rvert\\,\\frac{dx\\,dy}{y^2}
   \\le M_f \\int_0^1 y^{k/2 - 2}\\,dy + C_{f, 1}\\int_1^\\infty y^{k - 2} e^{-2\\pi y}\\,dy < \\infty
   $$

   が成り立つ。よって<!--ref:lattice-theta-poincare#lem-61-3|補題 {n}.3-->[補題 61.3](../chapters/ch61-lattice-theta-and-poincare-series.md#lem-61-3)<!--/ref-->を適用できて

   $$
   \\begin{aligned}
   \\langle E_k, f\\rangle
   &= \\iint_{\\mathcal{F}} \\left(\\sum_{\\gamma \\in \\mathcal{R}}\\psi_0(\\gamma\\tau)\\right)\\frac{dx\\,dy}{y^2} \\\\
   &= \\iint_{\\mathcal{U}} f(x + iy)\\,y^{k - 2}\\,dx\\,dy
   \\end{aligned}
   $$

   となる。各$y > 0$で<!--ref:lattice-theta-poincare#thm-61-2|定理 {n}.2-->[定理 61.2](../chapters/ch61-lattice-theta-and-poincare-series.md#thm-61-2)<!--/ref-->(2)の展開$f(x + iy) = \\sum_{n=1}^\\infty a_f(n)e^{-2\\pi n y}e(nx)$を<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](../chapters/ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->で項別積分すると、$\\int_{-1/2}^{1/2} e(nx)\\,dx = 0$（$n \\ge 1$）より内側の積分が全$y > 0$で$0$になり、$\\langle E_k, f\\rangle = 0$が従う。$\\blacksquare$
:::

---

<a id="exr-61-2"></a>
### 問題 61.2（計算・証明｜★★☆）
ピーターソン内積における表現ベクトルの反線形性と、低重みにおけるポアンカレ級数の従属・独立の対比を確かめよ（$S_k := S_k(\\mathrm{SL}_2(\\mathbb{Z}))$）。

1. 有限次元正定値エルミート内積空間$(V, \\langle\\cdot, \\cdot\\rangle)$（第$1$変数反線形・第$2$変数線形）において、$v_1, v_2 \\in V$が定める線形汎関数$L_j(f) := \\langle v_j, f\\rangle$（$j = 1, 2$）の線形結合$\\alpha L_1 + \\beta L_2$（$\\alpha, \\beta \\in \\mathbb{C}$）を表すベクトルは、ただ$1$つ$\\overline{\\alpha}v_1 + \\overline{\\beta}v_2$であることを示せ。これと<!--ex:valence-formula-eisenstein#exr-60-4|第{n}章 問題 {n}.4-->[第60章 問題 60.4](./ex60.md#exr-60-4)<!--/ex-->および<!--ref:lattice-theta-poincare#thm-61-3|第{n}章 定理 {n}.3-->[第61章 定理 61.3](../chapters/ch61-lattice-theta-and-poincare-series.md#thm-61-3)<!--/ref-->を用いて、重さ$k = 16$の空間$S_{16} = \\mathbb{C}(\\Delta E_4)$において$P_1 \\ne 0$および

   $$
   P_2(\\tau) = \\frac{27}{4096}\\,P_1(\\tau) \\qquad (k = 16)
   $$

   を導け。
2. 重さ$k = 24$の空間$S_{24}$において、$g_1 := \\Delta E_4^3$と$g_2 := \\Delta^2$の第$1$・第$2$フーリエ係数を計算し、両者とのピーターソン内積をとることによって重さ$24$のポアンカレ級数$P_1, P_2$が線形独立であり$S_{24}$の基底をなすことを証明せよ。さらに重さ$16$と$24$における$P_1, P_2$の張る空間・線形独立性・直交性について、これらの結果から分かる事実とこの証明だけでは決まらない点を述べよ。

::: details ヒント
1. 第$1$変数の反線形性に注意し、$\\Delta E_4$の先頭$2$項から$S_{16}$上の第$1$・第$2$係数汎関数を比べます。
2. $g_1, g_2$の先頭$2$項を求め、$c_1 P_1 + c_2 P_2 = 0$と$g_2, g_1$の内積を考えます。
:::

::: details 解答
1. 第$1$変数の反線形性より、任意の$f \\in V$に対し

   $$
   \\begin{aligned}
   \\langle\\overline{\\alpha}v_1 + \\overline{\\beta}v_2,\\, f\\rangle
   &= \\alpha\\langle v_1, f\\rangle + \\beta\\langle v_2, f\\rangle \\\\
   &= (\\alpha L_1 + \\beta L_2)(f)
   \\end{aligned}
   $$

   が成り立つ。また$w, w' \\in V$がすべての$f \\in V$で$\\langle w, f\\rangle = \\langle w', f\\rangle$を満たすなら、$f = w - w'$を代入して$\\langle w - w', w - w'\\rangle = 0$、正定値性から$w = w'$と一意に定まる。

   重さ$k = 16$では<!--ex:valence-formula-eisenstein#exr-60-4|第{n}章 問題 {n}.4-->[第60章 問題 60.4](./ex60.md#exr-60-4)<!--/ex-->(2)より$\\dim_{\\mathbb{C}} S_{16} = 1$かつ$f_{16} := \\Delta E_4 \\in S_{16}$であり、<!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 定理 {n}.3-->[第60章 定理 60.3](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->(2), (3)より

   $$
   \\begin{aligned}
   f_{16}(\\tau)
   &= (u - 24u^2 + \\cdots)(1 + 240u + \\cdots) \\\\
   &= u + 216u^2 + \\cdots
   \\end{aligned}
   $$

   となるため、$S_{16} = \\mathbb{C}f_{16}$の任意の元$f$で$a_f(2) = 216\\,a_f(1)$が成り立つ。とくに$a_{f_{16}}(1) = 1$より<!--ref:lattice-theta-poincare#thm-61-3|第{n}章 定理 {n}.3-->[第61章 定理 61.3](../chapters/ch61-lattice-theta-and-poincare-series.md#thm-61-3)<!--/ref-->(1)から$\\langle P_1, f_{16}\\rangle = \\frac{14!}{(4\\pi)^{15}} > 0$となるため$P_1 \\ne 0$である。さらに全$f \\in S_{16}$で$a_f(m) = \\langle\\frac{(4\\pi m)^{15}}{14!}P_m, f\\rangle$と書けるから、$a_f(2) = 216\\,a_f(1)$へ前半の一意性を適用すると（$\\overline{216} = 216$）、

   $$
   \\frac{(8\\pi)^{15}}{14!}\\,P_2
   = 216\\,\\frac{(4\\pi)^{15}}{14!}\\,P_1
   $$

   となり、$2^{15} = 32768$で割って$P_2(\\tau) = \\frac{216}{32768}P_1(\\tau) = \\frac{27}{4096}\\,P_1(\\tau)$を得る。

2. $g_1 = \\Delta E_4^3,\\ g_2 = \\Delta^2 \\in S_{24}$の先頭$2$項を計算すると、

   $$
   \\begin{aligned}
   g_1(\\tau)
   &= (u - 24u^2 + \\cdots)(1 + 720u + \\cdots) \\\\
   &= u + 696u^2 + \\cdots, \\\\
   g_2(\\tau)
   &= (u - 24u^2 + \\cdots)^2 \\\\
   &= u^2 - 48u^3 + \\cdots
   \\end{aligned}
   $$

   より$a_{g_1}(1) = 1,\\ a_{g_1}(2) = 696,\\ a_{g_2}(1) = 0,\\ a_{g_2}(2) = 1$である。$c_1 P_1 + c_2 P_2 = 0$（$c_1, c_2 \\in \\mathbb{C}$）のとき、まず$g_2$との内積をとれば

   $$
   \\begin{aligned}
   0
   &= \\langle c_1 P_1 + c_2 P_2,\\, g_2\\rangle \\\\
   &= \\overline{c_1}\\,\\frac{22!}{(4\\pi)^{23}}\\,a_{g_2}(1) + \\overline{c_2}\\,\\frac{22!}{(8\\pi)^{23}}\\,a_{g_2}(2) \\\\
   &= \\overline{c_2}\\,\\frac{22!}{(8\\pi)^{23}}
   \\end{aligned}
   $$

   から$c_2 = 0$が従い、次に$0 = \\langle c_1 P_1, g_1\\rangle = \\overline{c_1}\\,\\frac{22!}{(4\\pi)^{23}}$から$c_1 = 0$を得る。よって$P_1, P_2$は線形独立であり、<!--ex:valence-formula-eisenstein#exr-60-4|第{n}章 問題 {n}.4-->[第60章 問題 60.4](./ex60.md#exr-60-4)<!--/ex-->(2)の$\\dim_{\\mathbb{C}} S_{24} = 2$より$S_{24}$の基底をなす。

   重さ$16$では(1)の$P_1 \\ne 0$と$P_2 = \\frac{27}{4096}P_1$により、$\\{P_1, P_2\\}$は$S_{16}$を張るが線形従属であり、さらに$\\langle P_1, P_2\\rangle = \\frac{27}{4096}\\langle P_1, P_1\\rangle > 0$となるため直交しないことが確定する。一方、重さ$24$では$P_1, P_2$は線形独立であり$S_{24}$を張るが、$\\langle P_1, P_2\\rangle = 0$（直交するかどうか）はここで行った内積行列の非退化性だけからは決まらない。$\\blacksquare$
:::
`,e={};export{e as figures,n as rawExerciseMarkdown,a as rawMarkdown};
