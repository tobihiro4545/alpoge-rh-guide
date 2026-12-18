import{P as n,a as $}from"./FourierFigures-CLIenuqw.js";import"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";import"./PartThreePlot-DpGwYOsV.js";const r=`# 第<!--chnum:poisson-theta-->21<!--/chnum-->章 周期化が生む鏡——フーリエ級数・ポアソン和公式とヤコビのテータ反転

<!--ch:improper-schwartz..fourier-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)〜[第20章](./ch20-fourier-transform-and-inversion.md)<!--/ch-->で私たちは、ガウス関数の自己双対性$\\widehat{e^{-\\pi x^2}}(y) = e^{-\\pi y^2}$とフーリエ反転公式を手に入れた。この反転公式は、$\\mathcal{S}(\\mathbb{R})$の関数（より広く、有界連続で$f, \\widehat{f}$がともに絶対可積分な関数）を実数直線$\\mathbb{R}$全体を連続に走る「波の積分」から復元し、とくに$\\mathcal{S}(\\mathbb{R})$の上で空間側と周波数側を$1$対$1$に結ぶものであった。

しかし整数論の本質は、連続な実数直線の中にある**離散的な整数点$n \\in \\mathbb{Z}$**の和（$\\sum_{n=1}^\\infty n^{-s}$や$\\sum_{n\\in\\mathbb{Z}} e^{-\\pi n^2 t}$）にある。連続のフーリエ解析をどうやって整数点の上の離散和へ降ろせばよいのだろうか。その架け橋となる魔法の操作が**周期化**（periodization）である。

関数$f \\in \\mathcal{S}(\\mathbb{R})$を整数だけ平行移動して足し合わせた関数

$$
F(x) := \\sum_{m \\in \\mathbb{Z}} f(x + m)
$$

を作ってみよう。$f \\in \\mathcal{S}(\\mathbb{R})$は導関数まで急減少するため、この和は$F(x + 1) = F(x)$を満たす周期$1$の滑らかな関数になる！ この滑らかな周期関数$F$は整数周波数$n \\in \\mathbb{Z}$だけのフーリエ級数$F(x) = \\sum_{n\\in\\mathbb{Z}} c_n(F)e^{2\\pi i n x}$に展開でき、しかもその係数$c_n(F) = \\int_0^1 F(x)e^{-2\\pi i n x}\\,dx$を計算すると、$[0, 1]$上の積分が$\\mathbb{R}$全体の積分にぴったり貼り合わさって**$c_n(F) = \\widehat{f}(n)$**に一致する！ そこに$x = 0$を代入すれば、空間側の整数点和と周波数側の整数点和が等号で結ばれる**ポアソン和公式**（Poisson summation formula）

$$
\\sum_{n \\in \\mathbb{Z}} f(n) = \\sum_{n \\in \\mathbb{Z}} \\widehat{f}(n)
$$

が立ち現れる。

さらにこのポアソン和公式に、<!--ch:improper-schwartz-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)<!--/ch-->で証明したガウス関数$f(x) = e^{-\\pi t x^2}$を放り込むと、空間側の指数$-t$が周波数側の指数$-1/t$へと反転する**ヤコビのテータ変換公式**

$$
\\theta\\!\\left(\\frac{1}{t}\\right) = \\sqrt{t}\\,\\theta(t)
$$

（ただし$\\theta(t) := \\sum_{n \\in \\mathbb{Z}} e^{-\\pi n^2 t}$）が導かれる。これこそが、<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->のリーマン1859年論文第$2$証明で$\\xi(s) = \\xi(1 - s)$を生み出し、さらに指標付きの和や高次元格子のテータ級数へと広がる対称性の原点である。

まず<!--ref:poisson-theta#sec-21-1|§{n}.1-->[§21.1](#sec-21-1)<!--/ref-->で、ポアソン和公式のみならず後の章で周期階段・のこぎり波を扱う際にも必須となる**フーリエ級数の中点収束定理（ディリクレ＝ジョルダンの定理の区分的$C^1$級版）**と$C^2$級関数の一様絶対収束を完全証明する。次に<!--ref:poisson-theta#sec-21-2|§{n}.2-->[§21.2](#sec-21-2)<!--/ref-->で周期化による**ポアソン和公式**を$\\mathcal{S}(\\mathbb{R})$および緩やかな減衰条件のもとで完全証明し、<!--ref:poisson-theta#sec-21-3|§{n}.3-->[§21.3](#sec-21-3)<!--/ref-->で**ヤコビのテータ関数と反転公式**、ならびに正整数和だけを取り出したときに現れる境界項と$t \\to 0+,\\ t \\to \\infty$の精密評価を確立しよう。

---

<a id="sec-21-1"></a>
## §21.1 フーリエ級数とディリクレ＝ジョルダンの定理（中点収束）

::: prereq
### 一様収束と項別微積分・ワイエルシュトラスのM判定法 | <!--ref:zeta-euler#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->
M判定法による関数項級数の絶対一様収束と、極限の連続性および項別微積分。

### 区分的連続関数と広義リーマン積分の極限交換 | <!--ref:improper-integrals-fubini#def-18-1|第{n}章 §{n}.1 定義 {n}.1-->[第18章 §18.1 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref-->
区分的連続関数のクラス$\\mathrm{PC}([a, b])$・$\\mathrm{PC}_{\\mathrm{loc}}(I)$と、そのリーマン積分可能性および有限個の点での値の変更が積分を変えないこと。
:::

実数直線$\\mathbb{R}$上で周期$1$を持つ関数$F(x + 1) = F(x)$を、基本波$e^{2\\pi i n x}$（$n \\in \\mathbb{Z}$）の重ね合わせとして表すことを考えよう。このとき基底関数$e_n(x) := e^{2\\pi i n x}$たちは区間$[0, 1]$（あるいは任意の長さ$1$の区間$[a, a + 1]$）上で見事な**正規直交関係**

$$
\\begin{aligned}
\\int_0^1 e^{2\\pi i n x} \\overline{e^{2\\pi i m x}}\\,dx
&= \\int_0^1 e^{2\\pi i (n - m)x}\\,dx \\\\
&= \\begin{cases} 1 & (n = m), \\\\ 0 & (n \\ne m) \\end{cases}
\\end{aligned}
$$

を満たす。したがって、もし$F(x) = \\sum_{n \\in \\mathbb{Z}} c_n e^{2\\pi i n x}$が項別積分を許すなら、両辺に$e^{-2\\pi i m x}$を掛けて$[0, 1]$で積分した瞬間に$n = m$以外の項がすべて$0$となって消え、係数$c_m$は$c_m = \\int_0^1 F(x)e^{-2\\pi i m x}\\,dx$とただ一通りに決定されるはずである。

では逆に、区分的連続な周期関数$F$からこの式で**フーリエ係数**$c_n(F)$を定義し、対称部分和

$$
S_N(F; x) := \\sum_{n = -N}^{N} c_n(F) e^{2\\pi i n x}
$$

を作ったとき、$N \\to \\infty$で$S_N(F; x)$は元の$F(x)$に本当に収束するのだろうか。もし$F(x)$が滑らかでなく、ある点$x$で段差（跳び）を持っている場合、連続関数の有限和である$S_N(F; x)$は一体どの値に近づくのか。

その答えは、部分和$S_N(F; x)$を**ディリクレ核**（Dirichlet kernel）との畳み込み積分として書き換えるとくっきりと浮かび上がる。

<a id="def-21-1"></a>
> **定義 21.1（周期$1$関数のフーリエ係数・部分和・ディリクレ核）**
> 1. **フーリエ係数とフーリエ級数の部分和**
>    周期$1$を持つ区分的連続関数$F \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$（すなわちすべての$x \\in \\mathbb{R}$で$F(x + 1) = F(x)$かつ$F|_{[0, 1]} \\in \\mathrm{PC}([0, 1])$）に対して、各$n \\in \\mathbb{Z}$における**フーリエ係数**（Fourier coefficient）を
>
>    $$
>    c_n(F) := \\int_0^1 F(t) e^{-2\\pi i n t}\\,dt
>    $$
>
>    と定め、第$N$対称部分和（$N \\in \\mathbb{Z}_{\\ge 0}$）を
>
>    $$
>    S_N(F; x) := \\sum_{n = -N}^{N} c_n(F) e^{2\\pi i n x}
>    $$
>
>    と定義する（$F$の周期性より、任意の$a \\in \\mathbb{R}$に対して$\\int_a^{a+1} F(t)e^{-2\\pi i n t}\\,dt = c_n(F)$である）。
> 2. **ディリクレ核**
>    各$N \\in \\mathbb{Z}_{\\ge 0}$に対して、**ディリクレ核**（Dirichlet kernel）$D_N\\colon \\mathbb{R} \\to \\mathbb{R}$を
>
>    $$
>    D_N(u) := \\sum_{n = -N}^{N} e^{2\\pi i n u}
>    $$
>
>    と定める。$D_N$は周期$1$の偶関数であり、$\\int_{-1/2}^{1/2} D_N(u)\\,du = 1$、かつ$u \\notin \\mathbb{Z}$で閉形式
>
>    $$
>    D_N(u) = \\frac{\\sin\\bigl((2N + 1)\\pi u\\bigr)}{\\sin(\\pi u)}
>    $$
>
>    を満たす（$u \\in \\mathbb{Z}$では$D_N(u) = 2N + 1$）。

ディリクレ核の閉形式は、等比級数に$e^{\\pi i u} - e^{-\\pi i u} = 2i\\sin(\\pi u)$を掛けて

$$
\\begin{aligned}
\\bigl(e^{\\pi i u} - e^{-\\pi i u}\\bigr) D_N(u)
&= \\sum_{n = -N}^{N} \\Bigl(e^{(2n + 1)\\pi i u} - e^{(2n - 1)\\pi i u}\\Bigr) \\\\
&= e^{(2N + 1)\\pi i u} - e^{-(2N + 1)\\pi i u} \\\\
&= 2i\\sin\\bigl((2N + 1)\\pi u\\bigr)
\\end{aligned}
$$

と望遠鏡和で相殺させれば1行で確認できる。さらに$c_n(F)$の積分を$S_N(F; x)$の和の中へ入れて有限和と積分を交換すると、変数変換$u = x - t$および$D_N(-u) = D_N(u)$・周期$1$性より

$$
\\begin{aligned}
S_N(F; x)
&= \\int_0^1 F(t) \\left(\\sum_{n = -N}^{N} e^{2\\pi i n(x - t)}\\right) dt \\\\
&= \\int_{-1/2}^{1/2} F(x - u) D_N(u)\\,du \\\\
&= \\int_0^{1/2} \\bigl(F(x + u) + F(x - u)\\bigr) D_N(u)\\,du
\\end{aligned}
$$

という美しい積分表示が得られる！

この積分表示において、$u = 0$の近傍以外の寄与が$N \\to \\infty$で消滅することを保証するのが、次に証明する**リーマン＝ルベーグの補題**（Riemann–Lebesgue lemma）の区分的連続版である<!--mn:mn-21-1-->。

::: margin mn-21-1 | 高速振動の積分がゼロへ潰れる理由 | リーマン＝ルベーグの補題
$\\sin(\\lambda u)$や$e^{i\\lambda u}$のように周波数$\\lambda \\to \\infty$で激しく符号を反転させる波を$C^1$級の滑らかな重み$\\varphi(u)$に掛けて積分すると、隣り合う山と谷の面積が打ち消し合い、部分積分1回分の$\\frac{1}{\\lvert\\lambda\\rvert}$の速さでゼロへ潰れます。一般の区分的連続関数$\\psi$でも、各連続小区間ごとに連続延長して折れ線（区分的$C^1$級関数）で一様近似してから部分積分すれば、ルベーグ積分なしで極限が$0$になることを証明できます。ただし近似誤差を詰めるたびに折れ線の傾きの定数が変わるため、区分的連続性だけの仮定ではこの証明から$1/\\lvert\\lambda\\rvert$という収束の速さまで主張しているわけではありません。
:::

<a id="lem-21-1"></a>
> **補題 21.1（区分的連続関数に対するリーマン＝ルベーグの補題）**
> 有界閉区間$[a, b]$（$a < b$）上の任意の区分的連続関数$\\psi \\in \\mathrm{PC}([a, b])$に対して、実数パラメータ$\\lambda \\to \\pm\\infty$のとき
>
> $$
> \\lim_{\\lvert\\lambda\\rvert \\to \\infty} \\int_a^b \\psi(u) e^{i\\lambda u}\\,du = 0
> $$
>
> が成り立つ。したがってとくに$\\int_a^b \\psi(u)\\sin(\\lambda u)\\,du \\to 0$および$\\int_a^b \\psi(u)\\cos(\\lambda u)\\,du \\to 0$（$\\lvert\\lambda\\rvert \\to \\infty$）が成立する。

**証明.** まず$\\psi$が$[a, b]$上で連続な場合を示す（$\\psi \\in \\mathrm{PC}([a, b])$のときは有限個の分割点$[t_{j-1}, t_j]$ごとに連続関数へ延長して和をとればただちに従う）。

任意の$\\varepsilon > 0$を固定する。$\\psi$はコンパクト区間$[a, b]$上連続ゆえ一様連続であるから、ある$\\delta > 0$が存在して、$\\lvert u - v\\rvert \\le \\delta$（$u, v \\in [a, b]$）ならば$\\lvert\\psi(u) - \\psi(v)\\rvert < \\frac{\\varepsilon}{2(b - a)}$が成り立つ。そこで$[a, b]$の等分割幅$h := \\frac{b - a}{M} < \\delta$となる自然数$M \\in \\mathbb{N}$をとり、分点$u_k := a + k h$（$k = 0, 1, \\dots, M$）を結ぶ**折れ線関数**（区分的$C^1$級連続関数）$\\ell(u)$を各$[u_{k-1}, u_k]$上で

$$
\\ell(u) := \\psi(u_{k-1}) + \\frac{\\psi(u_k) - \\psi(u_{k-1})}{h}(u - u_{k-1})
$$

と定める。任意の$u \\in [u_{k-1}, u_k]$では$\\ell(u)$が$\\psi(u_{k-1})$と$\\psi(u_k)$の凸結合ゆえ、

$$
\\begin{aligned}
\\lvert \\psi(u) - \\ell(u)\\rvert
&\\le \\frac{u_k - u}{h}\\lvert\\psi(u) - \\psi(u_{k-1})\\rvert \\\\
&\\quad + \\frac{u - u_{k-1}}{h}\\lvert\\psi(u) - \\psi(u_k)\\rvert \\\\
&< \\frac{\\varepsilon}{2(b - a)}
\\end{aligned}
$$

が$[a, b]$全体で成り立つ。一方$\\ell$は各小閉区間$[u_{k-1}, u_k]$上$C^1$級かつ導関数が定数$\\ell_k' := \\frac{\\psi(u_k) - \\psi(u_{k-1})}{h}$であるから、$\\lambda \\ne 0$に対して部分積分を行うと

$$
\\begin{aligned}
\\int_a^b \\ell(u) e^{i\\lambda u}\\,du
&= \\sum_{k=1}^M \\Biggl(\\left[\\ell(u)\\frac{e^{i\\lambda u}}{i\\lambda}\\right]_{u_{k-1}}^{u_k} \\\\
&\\qquad\\quad - \\frac{1}{i\\lambda}\\int_{u_{k-1}}^{u_k} \\ell_k' e^{i\\lambda u}\\,du\\Biggr) \\\\
&= \\frac{\\psi(b)e^{i\\lambda b} - \\psi(a)e^{i\\lambda a}}{i\\lambda} \\\\
&\\quad - \\frac{1}{i\\lambda}\\int_a^b \\ell'(u)e^{i\\lambda u}\\,du
\\end{aligned}
$$

となる（連続性より内点$u_1, \\dots, u_{M-1}$の境界項は望遠鏡和で相殺する）。ここで$\\lvert\\ell'(u)\\rvert \\le C_\\varepsilon := \\max_{1\\le k\\le M}\\lvert\\ell_k'\\rvert$より

$$
\\left\\lvert \\int_a^b \\ell(u)e^{i\\lambda u}\\,du\\right\\rvert
\\le \\frac{\\lvert\\psi(a)\\rvert + \\lvert\\psi(b)\\rvert + (b - a)C_\\varepsilon}{\\lvert\\lambda\\rvert}.
$$

よって$\\lvert\\lambda\\rvert > \\frac{2(\\lvert\\psi(a)\\rvert + \\lvert\\psi(b)\\rvert + (b - a)C_\\varepsilon)}{\\varepsilon}$と選べばこの項は$\\frac{\\varepsilon}{2}$未満になり、三角不等式から

$$
\\begin{aligned}
\\left\\lvert \\int_a^b \\psi(u)e^{i\\lambda u}\\,du\\right\\rvert
&\\le \\int_a^b \\lvert\\psi(u) - \\ell(u)\\rvert\\,du \\\\
&\\quad + \\left\\lvert \\int_a^b \\ell(u)e^{i\\lambda u}\\,du\\right\\rvert \\\\
&< (b - a)\\frac{\\varepsilon}{2(b - a)} + \\frac{\\varepsilon}{2} \\\\
&= \\varepsilon
\\end{aligned}
$$

を得る。後半の$\\sin(\\lambda u),\\ \\cos(\\lambda u)$はオイラーの公式$e^{\\pm i\\lambda u}$の線形結合より従う。$\\blacksquare$

ここで1つ繊細な注意をしておこう。連続性だけを考えても、実はフーリエ級数がある点で発散する連続周期関数の存在が知られている。すべての点での収束を確実に保証する代表的な十分条件が、**区分的$C^1$級**（piecewise $C^1$）という条件、すなわち各連続区間$(t_{j-1}, t_j)$の内部で$C^1$級であり、$F$自身とその導関数$F'$が両端で有限の片側極限を持つこと（したがって跳びの点でも、左右それぞれの側を片側極限で連続延長した関数は片側導関数$F'(x+), F'(x-)$を持つこと）である。一般のディリクレ＝ジョルダンの定理はより広い有界変動関数に対して成り立つが、本書では以下の区分的$C^1$級版で十分に事足りる。この条件のもとで、跳びの点では**左右極限の平均値（中点）**に必ず収束するという美しい定理が成り立つ！

<a id="thm-21-1"></a>
> **定理 21.1（ディリクレ＝ジョルダンの定理と滑らかな周期関数の収束）**
> 1. **ディリクレ＝ジョルダンの中点収束定理**
>    $F\\colon \\mathbb{R} \\to \\mathbb{C}$を周期$1$の**区分的$C^1$級関数**とする（すなわち$[0, 1]$の有限分割$0 = t_0 < t_1 < \\cdots < t_m = 1$が存在し、各開区間$(t_{j-1}, t_j)$上で$F$は$C^1$級であって、$F(t_{j-1}+),\\ F(t_j-),\\ F'(t_{j-1}+),\\ F'(t_j-)$がすべて有限値として存在する）。このとき、すべての$x \\in \\mathbb{R}$においてフーリエ級数の対称部分和$S_N(F; x)$は左右極限の中点へ収束する：
>
>    $$
>    \\lim_{N \\to \\infty} \\sum_{n = -N}^{N} c_n(F) e^{2\\pi i n x}
>    = \\frac{F(x+) + F(x-)}{2}.
>    $$
>
>    とくに$F$が連続な点では極限は$F(x)$に一致する。
> 2. **$C^2$級周期関数の一様絶対収束**
>    もし$F \\in C^2(\\mathbb{R})$かつ$F(x + 1) = F(x)$ならば、すべての$n \\in \\mathbb{Z} \\setminus \\{0\\}$に対して
>
>    $$
>    \\lvert c_n(F)\\rvert \\le \\frac{\\sup_{t\\in[0,1]}\\lvert F''(t)\\rvert}{4\\pi^2 n^2}
>    $$
>
>    が成り立つ。したがって級数$\\sum_{n\\in\\mathbb{Z}} c_n(F)e^{2\\pi i n x}$は$\\mathbb{R}$上で**絶対かつ一様収束**し、すべての$x \\in \\mathbb{R}$で$F(x)$に等しい。

**証明.** **(1)** 任意の$x \\in \\mathbb{R}$を固定し、$A(x) := \\frac{F(x+) + F(x-)}{2}$とおく。<!--ref:poisson-theta#def-21-1|定義 {n}.1-->[定義 21.1](#def-21-1)<!--/ref-->直後の積分表示と$\\int_0^{1/2} 2 D_N(u)\\,du = \\int_{-1/2}^{1/2} D_N(u)\\,du = 1$を用いると、誤差は

$$
\\begin{aligned}
S_N(F; x) - A(x)
&= \\int_0^{1/2} \\bigl(F(x + u) + F(x - u) - 2A(x)\\bigr) D_N(u)\\,du \\\\
&= \\int_0^{1/2} \\varphi_x(u) \\sin\\bigl((2N + 1)\\pi u\\bigr)\\,du
\\end{aligned}
$$

と書ける。ただし$u \\in (0, \\frac{1}{2}]$に対して補助関数$\\varphi_x(u)$を

$$
\\varphi_x(u)
:= \\frac{\\bigl(F(x + u) - F(x+)\\bigr) + \\bigl(F(x - u) - F(x-)\\bigr)}{\\sin(\\pi u)}
$$

と定めた。もし$\\varphi_x(u)$が$u \\to 0+$で有限極限を持ち$\\varphi_x \\in \\mathrm{PC}([0, \\frac{1}{2}])$に属するなら、直ちに<!--ref:poisson-theta#lem-21-1|補題 {n}.1-->[補題 21.1](#lem-21-1)<!--/ref-->（$\\lambda = (2N + 1)\\pi \\to \\infty$）によって右辺が$0$へ収束することが従う！

実際、$F$は周期$1$かつ区分的$C^1$級であるから、$(0, \\frac{1}{2}]$上で$\\sin(\\pi u) > 0$ゆえ$\\varphi_x$は有限個の点を除き連続で、各不連続点（$x \\pm u$が分割点$t_j + \\mathbb{Z}$を跨ぐ点）でも左右極限を有限に持つ。さらに$u \\to 0+$の極限を確かめると、十分小さい$u > 0$に対して$(x, x + u)$および$(x - u, x)$の内部には$F$の特異点が存在せず、$F(x + u) - F(x+) = \\int_0^u F'(x + s)\\,ds$および$F(x - u) - F(x-) = -\\int_0^u F'(x - s)\\,ds$より

$$
\\begin{aligned}
\\lim_{u \\to 0+} \\frac{F(x + u) - F(x+)}{u} &= F'(x+), \\\\
\\lim_{u \\to 0+} \\frac{F(x - u) - F(x-)}{u} &= -F'(x-)
\\end{aligned}
$$

がともに有限値として存在する（片側連続延長の導関数の存在<!--mn:mn-21-2-->）。

::: margin mn-21-2 | 左右極限と片側連続延長の導関数が働く仕組み | 片側連続延長の導関数の存在
跳びの点$x$では$F(x+) \\ne F(x-)$のため、$F(x)$と片側極限が異なる側（跳びの点なら少なくとも一方の側）では通常の片側微分係数$\\lim_{u\\to 0+}\\frac{F(x+u)-F(x)}{u}$または$\\lim_{u\\to 0+}\\frac{F(x)-F(x-u)}{u}$は存在しません（たとえば$F(x) = F(x+)$なら右側は存在し得ますが、左側では存在しません）。そのためその側で$F(x \\pm u) - F(x)$を使うと$O(1)$の段差が消えず$\\frac{1}{\\sin(\\pi u)}$で発散してしまいます。しかし$F(x + u) - F(x+)$と$F(x - u) - F(x-)$のように左右それぞれの片側極限で連続延長した関数の差分をとれば、分母の$u$と片側連続延長の導関数$F'(x+), F'(x-)$でちょうど打ち消し合い、$0$近傍でも有界な関数$\\varphi_x(u)$になります。
:::

よって$\\lim_{u \\to 0+}\\frac{\\pi u}{\\sin(\\pi u)} = 1$と合わせて

$$
\\lim_{u \\to 0+} \\varphi_x(u) = \\frac{F'(x+) - F'(x-)}{\\pi}
$$

が有限に存在するため、$u = 0$での値をこの極限値で補えば$\\varphi_x \\in \\mathrm{PC}([0, \\frac{1}{2}])$である。したがって<!--ref:poisson-theta#lem-21-1|補題 {n}.1-->[補題 21.1](#lem-21-1)<!--/ref-->より$\\lim_{N\\to\\infty}(S_N(F; x) - A(x)) = 0$、すなわち(1)が証明された。

**(2)** $F \\in C^2(\\mathbb{R})$かつ$F(t + 1) = F(t)$であるから、$F'(t + 1) = F'(t)$および$F''(t + 1) = F''(t)$も成り立つ。$n \\ne 0$に対して部分積分を2回実行すると、周期性から境界項$\\bigl[F(t)\\frac{e^{-2\\pi i n t}}{-2\\pi i n}\\bigr]_0^1 = 0$および$\\bigl[F'(t)\\frac{e^{-2\\pi i n t}}{(-2\\pi i n)^2}\\bigr]_0^1 = 0$がすべて消えるため、

$$
\\begin{aligned}
c_n(F)
&= \\frac{1}{(2\\pi i n)^2} \\int_0^1 F''(t) e^{-2\\pi i n t}\\,dt \\\\
&= -\\frac{1}{4\\pi^2 n^2} \\int_0^1 F''(t) e^{-2\\pi i n t}\\,dt.
\\end{aligned}
$$

よって$\\lvert c_n(F)\\rvert \\le \\frac{\\sup_{t\\in[0,1]}\\lvert F''(t)\\rvert}{4\\pi^2 n^2}$。$\\sum_{n\\ne 0} \\frac{1}{n^2} < \\infty$と$\\lvert c_n(F)e^{2\\pi i n x}\\rvert = \\lvert c_n(F)\\rvert$より、ワイエルシュトラスのM判定法（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (1)）により$\\sum_{n\\in\\mathbb{Z}} c_n(F)e^{2\\pi i n x}$は$\\mathbb{R}$上で絶対かつ一様収束する。一方$F$は$C^2 \\subset C^1$かつ連続ゆえ(1)より各点極限は$F(x)$に一致する。$\\blacksquare$

<a id="fig-21-01"></a>
::: figure fig-21-01 対話型図解 21.1：フーリエ部分和のギブズ現象と不連続点における中点収束
1. のこぎり波$\\widetilde{B}_1(x) = \\{x\\} - \\frac{1}{2}$や矩形波に対して打ち切り次数$N$を大きくしよう。有限個の跳びの点で関数値を変えてもフーリエ係数$c_n(F)$は変わらないため、跳びの点での部分和$S_N(F; x)$はその点の定義値に依らず常に左右極限の中点$\\frac{1}{2}(F(x+)+F(x-))$へ収束する（のこぎり波では$x \\in \\mathbb{Z}$での元の値$-\\frac{1}{2}$ではなく中点$0$へ収束し、図の矩形波はもともと跳びの点を$0$と定義しているため中点$0$と一致する）。あわせて、跳びのすぐ両脇に跳び幅に対する極限の割合として約$9\\%$（約$8.95\\%$）のオーバーシュート（ギブズ現象）が生き残る様子を確認しよう。
2. ディリクレ核部分和$S_N$とチェザロ（フェイェール）平均$\\sigma_N$を重ね合わせ・切り替え、さらにディリクレ核$D_N(u)$と非負のフェイェール核$K_N^{\\mathrm{F}}(u)$を比較して、非負核の平準化でオーバーシュートが消滅する対比を観察しよう。
:::

ここで$2$つの収束の役割の違いを整理しておこう。のこぎり波$\\widetilde{B}_1(x) = \\{x\\} - \\frac{1}{2}$のように跳びを持つ関数では、整数点$x \\in \\mathbb{Z}$における元の定義値$\\widetilde{B}_1(x) = -\\frac{1}{2}$と、対称部分和の極限である中点$0$とが食い違う（この「跳びの点で中点が返る」性質は、<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->の対称軟化子や<!--ch:perron-distributions..explicit-formula-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)〜[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->で素数階段を中点規約$\\psi_0(x)$として復元する場面に直結する）。これに対して次節の**ポアソン和公式**では、シュワルツ空間$\\mathcal{S}(\\mathbb{R})$（または適度に減衰する$C^2$級関数）を整数平行移動で足し上げた**滑らかな周期化関数$F \\in C^2(\\mathbb{R})$**に<!--ref:poisson-theta#thm-21-1|定理 {n}.1-->[定理 21.1](#thm-21-1)<!--/ref--> (2) を適用するため、打ち切り順序に依らない絶対・一様収束としてすべての点$x$（とくに$x = 0$）で元の値そのものとの等号が得られる。

---

<a id="sec-21-2"></a>
## §21.2 周期化とポアソン和公式の完全証明

::: prereq
### 関数項級数のM判定法と項別微積分 | <!--ref:zeta-euler#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->
M判定法による絶対一様収束、項別積分・項別微分、および$\\alpha > 1$に対する$\\sum_{n=1}^\\infty n^{-\\alpha} < \\infty$（<!--ref:zeta-euler#lem-4-1|補題 {n}.1-->[補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->）。

### シュワルツ空間の性質とフーリエ変換 | <!--ref:improper-schwartz#thm-19-1|第{n}章 §{n}.1 定理 {n}.1-->[第19章 §19.1 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref-->
$f \\in \\mathcal{S}(\\mathbb{R})$の急減少性およびスケーリング則・平行移動則。

### 滑らかな周期関数のフーリエ展開 | <!--ref:poisson-theta#thm-21-1|§{n}.1 定理 {n}.1-->[§21.1 定理 21.1](#thm-21-1)<!--/ref-->
$C^2$級周期$1$関数のフーリエ級数が元の関数へ絶対一様収束すること。
:::

いよいよ本題の**ポアソン和公式**を証明しよう。発想は驚くほどシンプルである。まずシュワルツ関数$f \\in \\mathcal{S}(\\mathbb{R})$を想定して、整数平行移動の総和

$$
F(x) := \\sum_{m \\in \\mathbb{Z}} f(x + m)
$$

を考える。$f$とその各階導関数は無限遠で急減少するため和は項別微分できて滑らかであり、さらに$x$を$x + 1$に変えても和の添字を$k = m + 1$と置換するだけで同じ値に戻るため、$F$は**周期$1$の滑らかな関数**になる。この周期化$F(x)$のフーリエ係数$c_n(F)$を計算してみよう。もし$[0, 1]$上で積分と和の順序を交換してよければ、

$$
\\begin{aligned}
c_n(F)
&= \\int_0^1 \\left(\\sum_{m \\in \\mathbb{Z}} f(x + m)\\right) e^{-2\\pi i n x}\\,dx \\\\
&= \\sum_{m \\in \\mathbb{Z}} \\int_0^1 f(x + m) e^{-2\\pi i n(x + m)}\\,dx \\\\
&= \\sum_{m \\in \\mathbb{Z}} \\int_m^{m + 1} f(u) e^{-2\\pi i n u}\\,du \\\\
&= \\int_{-\\infty}^{\\infty} f(u) e^{-2\\pi i n u}\\,du \\\\
&= \\widehat{f}(n)
\\end{aligned}
$$

となり、長さ$1$の区間$[m, m + 1]$たちがぴったり数直線$(-\\infty, \\infty)$を埋め尽くして**$\\widehat{f}(n)$**に一致する<!--mn:mn-21-3-->！

::: margin mn-21-3 | 周期化で指数因子$e^{-2\\pi i n m} = 1$が消える奇跡 | 長さ$1$の区間$[m, m + 1]$
$m, n \\in \\mathbb{Z}$なので、任意の整数$m$に対して$e^{-2\\pi i n m} = 1$となります。これのおかげで、$[0, 1]$上の$e^{-2\\pi i n x}$がそのまま各区間$[m, m + 1]$上の$e^{-2\\pi i n(x + m)}$になり、足し合わせると実軸全体のフーリエ変換$\\widehat{f}(n)$にぴったり戻ります。
:::

あとは<!--ref:poisson-theta#thm-21-1|定理 {n}.1-->[定理 21.1](#thm-21-1)<!--/ref--> (2) により$F(x) = \\sum_{n\\in\\mathbb{Z}} c_n(F)e^{2\\pi i n x}$と展開できるので、

$$
\\sum_{m \\in \\mathbb{Z}} f(x + m) = \\sum_{n \\in \\mathbb{Z}} \\widehat{f}(n) e^{2\\pi i n x}
$$

がすべての$x \\in \\mathbb{R}$で成り立ち、$x = 0$とおけばポアソン和公式が得られる！

この証明をあらゆる場面で安心して使えるように、シュワルツ空間$f \\in \\mathcal{S}(\\mathbb{R})$だけでなく、もう少し緩い「導関数まで適度に減衰する$C^2$級関数」にまで一括で適用できる形で定式化・証明しておこう。もし無限遠での減衰が$(1 + x^2)^{-1/2} \\approx \\lvert x\\rvert^{-1}$止まりだと整数点の和$\\sum_{m\\in\\mathbb{Z}} f(x + m)$が調和級数$\\sum \\lvert m\\rvert^{-1}$と同様に発散しかねないうえ、周期化$F$を$C^2$級にするには項別微分した$f', f''$の和も一様収束させる必要があるため、$f, f', f''$すべてに指数へわずかな余裕$\\delta > 0$を付けた評価$O\\bigl((1 + x^2)^{-1/2 - \\delta}\\bigr)$を仮定する。これだけでたとえば$(a^2 + x^2)^{-1}$（$a \\in \\mathbb{R} \\setminus \\{0\\}$、$\\delta = \\frac{1}{2}$）のような関数もすべて射程に入る。

<a id="thm-21-2"></a>
> **定理 21.2（ポアソン和公式と周期化展開）**
> 関数$f \\in C^2(\\mathbb{R})$が、ある定数$C > 0$と$\\delta > 0$に対してすべての$x \\in \\mathbb{R}$および$k \\in \\{0, 1, 2\\}$で
>
> $$
> \\bigl\\lvert f^{(k)}(x)\\bigr\\rvert \\le \\frac{C}{(1 + x^2)^{1/2 + \\delta}}
> $$
>
> を満たすと仮定する（**とくに任意のシュワルツ関数$f \\in \\mathcal{S}(\\mathbb{R})$は$\\delta = \\frac{1}{2}$としてこの仮定を満たす**）。このとき次が成り立つ：
>
> 1. **周期化関数の滑らかさとフーリエ係数**
>    無限級数$F(x) := \\sum_{m \\in \\mathbb{Z}} f(x + m)$は$\\mathbb{R}$上で絶対かつ広義一様収束して$C^2(\\mathbb{R})$に属する周期$1$の関数を定め（$f \\in \\mathcal{S}(\\mathbb{R})$なら$F \\in C^\\infty(\\mathbb{R})$）、すべての$n \\in \\mathbb{Z}$に対するフーリエ係数は$c_n(F) = \\widehat{f}(n)$である。
> 2. **シフト付きポアソン和公式（周期化展開）**
>    左辺は$\\mathbb{R}$上で絶対かつコンパクト集合上一様（広義一様）収束し、右辺は$\\mathbb{R}$全体で絶対かつ一様収束して、すべての$x \\in \\mathbb{R}$に対し次が成り立つ：
>
>    $$
>    \\sum_{m \\in \\mathbb{Z}} f(x + m) = \\sum_{n \\in \\mathbb{Z}} \\widehat{f}(n) e^{2\\pi i n x}.
>    $$
>
> 3. **ポアソン和公式**
>    とくに$x = 0$とおくと、
>
>    $$
>    \\sum_{n \\in \\mathbb{Z}} f(n) = \\sum_{n \\in \\mathbb{Z}} \\widehat{f}(n).
>    $$
>
> 4. **スケーリング・シフト・変調付きポアソン和公式**
>    任意の実数$a > 0$および$u, v \\in \\mathbb{R}$に対し、
>
>    $$
>    \\begin{aligned}
>    &\\sum_{m \\in \\mathbb{Z}} f\\bigl(a(m + u)\\bigr) e^{2\\pi i m v} \\\\
>    &\\quad = \\frac{1}{a} \\sum_{n \\in \\mathbb{Z}} \\widehat{f}\\!\\left(\\frac{n - v}{a}\\right) e^{2\\pi i u(n - v)}.
>    \\end{aligned}
>    $$

**証明.** **(1)** 仮定の減衰条件は$\\alpha := 1 + 2\\delta > 1$とおくと$\\lvert f^{(k)}(x)\\rvert \\le C(1 + x^2)^{-\\alpha/2}$である。任意の有界閉区間$[-R, R]$（$R \\ge 1$）をとる。$\\lvert m\\rvert \\ge 2R$かつ$x \\in [-R, R]$のとき$\\lvert x + m\\rvert \\ge \\frac{1}{2}\\lvert m\\rvert$であるから、$k \\in \\{0, 1, 2\\}$に対して

$$
\\begin{aligned}
\\sup_{x \\in [-R, R]} \\bigl\\lvert f^{(k)}(x + m)\\bigr\\rvert
&\\le \\frac{C}{\\bigl(1 + \\frac{1}{4}m^2\\bigr)^{\\alpha/2}} \\\\
&\\le \\frac{2^\\alpha C}{\\lvert m\\rvert^\\alpha}.
\\end{aligned}
$$

$\\alpha = 1 + 2\\delta > 1$より$\\sum_{\\lvert m\\rvert \\ge 2R} \\lvert m\\rvert^{-\\alpha} < \\infty$（<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->）であるから、残る有限個の$\\lvert m\\rvert < 2R$を合わせても各$k \\in \\{0, 1, 2\\}$の級数$\\sum_{m\\in\\mathbb{Z}} f^{(k)}(x + m)$は$[-R, R]$上で絶対かつ一様収束する。ワイエルシュトラスの項別微分の定理（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (3)）を$k = 0, 1, 2$に適用すれば、$F(x) = \\sum_{m\\in\\mathbb{Z}} f(x + m)$は$C^2(\\mathbb{R})$に属し、$F'(x) = \\sum_{m\\in\\mathbb{Z}} f'(x + m),\\ F''(x) = \\sum_{m\\in\\mathbb{Z}} f''(x + m)$となる（$f \\in \\mathcal{S}(\\mathbb{R})$のときは任意の$k \\in \\mathbb{Z}_{\\ge 0}$で同じ評価が成り立つため$F \\in C^\\infty(\\mathbb{R})$）。さらに絶対収束ゆえ和の順序変更が自由であり、$F(x + 1) = \\sum_{m\\in\\mathbb{Z}} f(x + m + 1) = \\sum_{m'\\in\\mathbb{Z}} f(x + m') = F(x)$から周期$1$性を持つ。

次にフーリエ係数$c_n(F)$を計算する。$[0, 1]$上で$\\sum_{m\\in\\mathbb{Z}} f(x + m)e^{-2\\pi i n x}$は絶対かつ一様収束するから（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (2)）、積分の線形性と項別積分を適用でき、さらに$m \\in \\mathbb{Z}$に対し$e^{-2\\pi i n m} = 1$および$u = x + m$を用いて

$$
\\begin{aligned}
c_n(F)
&= \\int_0^1 \\left(\\sum_{m \\in \\mathbb{Z}} f(x + m) e^{-2\\pi i n x}\\right) dx \\\\
&= \\sum_{m \\in \\mathbb{Z}} \\int_0^1 f(x + m) e^{-2\\pi i n(x + m)}\\,dx \\\\
&= \\lim_{M \\to \\infty} \\sum_{m = -M}^{M} \\int_m^{m + 1} f(u) e^{-2\\pi i n u}\\,du \\\\
&= \\lim_{M \\to \\infty} \\int_{-M}^{M + 1} f(u) e^{-2\\pi i n u}\\,du \\\\
&= \\widehat{f}(n)
\\end{aligned}
$$

を得る（ここで$\\lvert f(u)\\rvert \\le C(1 + u^2)^{-\\alpha/2}$は$\\mathbb{R}$上で絶対可積分であるため、広義積分$\\widehat{f}(n)$は存在し$M \\to \\infty$の極限と一致する）。

**(2), (3)** (1) より左辺$\\sum_{m\\in\\mathbb{Z}} f(x + m)$は$\\mathbb{R}$上で絶対かつコンパクト集合上一様収束して$F \\in C^2(\\mathbb{R})$（周期$1$）を定め、さらに$c_n(F) = \\widehat{f}(n)$であるから、<!--ref:poisson-theta#thm-21-1|定理 {n}.1-->[定理 21.1](#thm-21-1)<!--/ref--> (2) をそのまま適用すると、右辺$\\sum_{n\\in\\mathbb{Z}} \\widehat{f}(n)e^{2\\pi i n x}$は$\\mathbb{R}$全体で絶対かつ一様収束して$F(x)$に一致する（なお左辺は一般に$\\mathbb{R}$全体では一様収束しない。たとえばガウス関数$f(x) = e^{-\\pi x^2}$であっても、各$m \\in \\mathbb{Z}$に対し$x = -m$をとれば第$m$項は$f(0) = 1$となるため$\\sup_{x\\in\\mathbb{R}}\\lvert f(x + m)\\rvert = 1 \\not\\to 0$である）。$x = 0$とおけば(3)を得る。

**(4)** $h(x) := f\\bigl(a(x + u)\\bigr) e^{2\\pi i x v}$とおくと、$h \\in C^2(\\mathbb{R})$でありライプニッツ則から$h$も定理の減衰仮定を満たす。$h$のフーリエ変換を$w = a(x + u)$（$dw = a\\,dx$）と変数変換して計算すると、

$$
\\begin{aligned}
\\widehat{h}(n)
&= \\int_{-\\infty}^{\\infty} f\\bigl(a(x + u)\\bigr) e^{-2\\pi i x(n - v)}\\,dx \\\\
&= \\frac{1}{a} \\int_{-\\infty}^{\\infty} f(w) \\exp\\!\\left(-2\\pi i \\left(\\frac{w}{a} - u\\right)(n - v)\\right) dw \\\\
&= \\frac{1}{a} e^{2\\pi i u(n - v)} \\widehat{f}\\!\\left(\\frac{n - v}{a}\\right).
\\end{aligned}
$$

したがって(3)を$h$に適用すれば(4)が得られる。$\\blacksquare$

なお、仮定「$f \\in C^2(\\mathbb{R})$」を緩めて「$f \\in C(\\mathbb{R})$かつ$f$と$\\widehat{f}$が適切な減衰を持つ区分的$C^1$級関数」にしても、同様の議論（またはガウス核での畳み込み）からポアソン和公式が成り立つ場合がある（たとえば<!--ex:fourier#exr-20-1|第{n}章 問題 {n}.1-->[第20章 問題 20.1](../exercises/ex20.md#exr-20-1)<!--/ex-->の両側指数減衰$e^{-2\\pi a\\lvert x\\rvert}$とコーシー核$\\frac{a/\\pi}{a^2+y^2}$）。しかし実際の応用では、$f \\in \\mathcal{S}(\\mathbb{R})$または上記の$C^2$級減衰条件だけで驚くほど広い公式がカバーでき、証明も一点の曇りもない。

---

<a id="sec-21-3"></a>
## §21.3 ヤコビのテータ関数と反転対称性$\\theta(1/t)=\\sqrt{t}\\theta(t)$

::: prereq
### 一致の定理 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->
正の実軸上で証明した$\\theta(1/t) = \\sqrt{t}\\,\\theta(t)$を複素右半平面$\\operatorname{Re}(w) > 0$へ延ばすための根拠。

### ガウス関数の自己双対性とスケール変換 | <!--ref:improper-schwartz#thm-19-2|第{n}章 §{n}.2 定理 {n}.2-->[第19章 §19.2 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref-->
$g_t(x) = e^{-\\pi t x^2}$のフーリエ変換が$\\widehat{g_t}(y) = t^{-1/2}e^{-\\pi y^2 / t}$であること。

### ポアソン和公式と周期化展開 | <!--ref:poisson-theta#thm-21-2|§{n}.2 定理 {n}.2-->[§21.2 定理 21.2](#thm-21-2)<!--/ref-->
$f \\in \\mathcal{S}(\\mathbb{R})$に対する$\\sum_{m\\in\\mathbb{Z}} f(x + m) = \\sum_{n\\in\\mathbb{Z}} \\widehat{f}(n)e^{2\\pi i n x}$。
:::

いま、<!--ch:improper-schwartz-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)<!--/ch-->の**ガウス関数の自己双対性**と、前節の**ポアソン和公式**という2本の刃がついに噛み合う瞬間がやってきた。

<a id="def-21-2"></a>
> **定義 21.2（ヤコビのテータ関数）**
> 正の実数$t > 0$（より一般に複素右半平面$\\operatorname{Re}(t) > 0$、あるいは上半平面$\\tau \\in \\mathbb{H}$上の$\\sum_{n\\in\\mathbb{Z}} e^{\\pi i n^2 \\tau}$に対応）に対して、**ヤコビのテータ関数**（Jacobi theta function）を
>
> $$
> \\begin{aligned}
> \\theta(t) &:= \\sum_{n \\in \\mathbb{Z}} e^{-\\pi n^2 t} \\\\
> &= 1 + 2\\sum_{n = 1}^{\\infty} e^{-\\pi n^2 t}
> \\end{aligned}
> $$
>
> と定義する（<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->で読む1859年のリーマン原論文における$\\sum_{n=1}^\\infty e^{-\\pi n^2 x}$は、この記号を用いて$\\frac{1}{2}(\\theta(x) - 1)$と表される）。

なぜ$\\theta(t)$が数論においてこれほど決定的な関数なのか。まず$t \\to +\\infty$では、$n \\ne 0$の項が$e^{-\\pi t}, e^{-4\\pi t}, e^{-9\\pi t}, \\dots$と$t$に関して指数的に消えていくため、$\\theta(t)$はほぼ$1$であり、その差$\\theta(t) - 1 = O(e^{-\\pi t})$はどんな$t^k$を掛けても積分が収束するほど速く落ちる。

ところが反対側の極限$t \\to 0+$を覗くと、様相は一変する。たとえば$t = 0.01$なら$e^{-\\pi n^2 \\cdot 0.01}$は$n = 10$でもまだ$e^{-\\pi} \\approx 0.043$もあり、非常にたくさんの項がぎっしり重なって$\\theta(t)$は大きく発散していく。この「$t \\to 0+$での発散の正体」を暴き、しかもその誤差項まで$t^{-1/2}e^{-\\pi/t}$の速さで支配してしまうのが、次の**ヤコビのテータ反転公式**である！

<a id="thm-21-3"></a>
> **定理 21.3（ヤコビのテータ反転公式と$t \\to 0+, t \\to \\infty$の精密評価）**
> 1. **シフト付きテータ変換公式**
>    すべての$t > 0$と$x \\in \\mathbb{R}$に対して、
>
>    $$
>    \\sum_{m \\in \\mathbb{Z}} e^{-\\pi t(x + m)^2}
>    = \\frac{1}{\\sqrt{t}} \\sum_{n \\in \\mathbb{Z}} e^{-\\pi n^2 / t} e^{2\\pi i n x}.
>    $$
>
> 2. **ヤコビのテータ反転公式**
>    とくに$x = 0$とおくと、すべての$t > 0$に対して（$\\operatorname{Re}(t) > 0$上正則関数として解析接続されても一致の定理により）
>
>    $$
>    \\theta\\!\\left(\\frac{1}{t}\\right) = \\sqrt{t}\\,\\theta(t)
>    $$
>
>    が成り立つ。
> 3. **両端$t \\to \\infty$および$t \\to 0+$での指数的漸近評価**
>    すべての$t \\ge 1$に対して
>
>    $$
>    \\begin{aligned}
>    2 e^{-\\pi t}
>    &< \\theta(t) - 1 \\\\
>    &\\le \\frac{2 e^{-\\pi t}}{1 - e^{-3\\pi t}} \\\\
>    &< \\frac{2001}{1000} e^{-\\pi t}
>    \\end{aligned}
>    $$
>
>    が成り立つ（またすべての$t > 0$で$0 < \\theta(t) - 1 \\le \\frac{2 e^{-\\pi t}}{1 - e^{-\\pi t}}$）。さらに反転公式により、すべての$0 < t \\le 1$に対して
>
>    $$
>    \\begin{aligned}
>    \\theta(t)
>    &= \\frac{1}{\\sqrt{t}} + O\\!\\left(\\frac{e^{-\\pi / t}}{\\sqrt{t}}\\right), \\\\
>    0 < \\theta(t) - \\frac{1}{\\sqrt{t}} &\\le \\frac{2001}{1000\\sqrt{t}}e^{-\\pi / t}.
>    \\end{aligned}
>    $$

**証明.** **(1)** $t > 0$を固定し、ガウス関数$g_t(u) := e^{-\\pi t u^2} \\in \\mathcal{S}(\\mathbb{R})$を考える。<!--ref:improper-schwartz#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref--> (2) より$\\widehat{g_t}(y) = \\frac{1}{\\sqrt{t}}e^{-\\pi y^2 / t}$であるから、シフト付きポアソン和公式（<!--ref:poisson-theta#thm-21-2|定理 {n}.2-->[定理 21.2](#thm-21-2)<!--/ref--> (2)）を$f = g_t$に適用すれば、すべての$x \\in \\mathbb{R}$に対して

$$
\\sum_{m \\in \\mathbb{Z}} e^{-\\pi t(x + m)^2}
= \\sum_{n \\in \\mathbb{Z}} \\frac{1}{\\sqrt{t}} e^{-\\pi n^2 / t} e^{2\\pi i n x}
$$

がただちに得られる。

**(2)** (1) において$x = 0$とおくと、$\\theta(t) = \\frac{1}{\\sqrt{t}}\\theta(1/t)$、すなわち$\\theta(1/t) = \\sqrt{t}\\,\\theta(t)$がすべての$t > 0$で成立する（なお、複素変数$w$で$\\operatorname{Re}(w) > 0$を考えるとき、$\\lvert e^{-\\pi n^2 w}\\rvert = e^{-\\pi n^2 \\operatorname{Re}(w)}$ゆえ$\\theta(w)$は右半平面$\\operatorname{Re}(w) > 0$上で広義一様収束する正則関数であり、主値平方根$\\sqrt{w}$も$\\operatorname{Re}(w) > 0$上正則ゆえ、一致の定理<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->より$\\operatorname{Re}(w) > 0$全域で$\\theta(1/w) = \\sqrt{w}\\,\\theta(w)$が成り立つ<!--mn:mn-21-4-->）。

::: margin mn-21-4 | 実軸から複素右半平面$\\operatorname{Re}(w) > 0$への延長 | 複素変数$w$で$\\operatorname{Re}(w) > 0$
$\\operatorname{Re}(w) > 0$のとき$\\operatorname{Re}(1/w) = \\frac{\\operatorname{Re}(w)}{\\lvert w\\rvert^2} > 0$となるため、右半平面は反転$w \\mapsto 1/w$でぴったり閉じます。よって実軸$w = t > 0$で証明した$\\theta(1/t) = \\sqrt{t}\\,\\theta(t)$は、一致の定理によって自動的に複素右半平面（つまり上半平面$\\tau = i w \\in \\mathbb{H}$）全体へ延長されます。
:::

**(3)** 任意の$t > 0$に対し、$n \\ge 1$では$n^2 \\ge 1 + 3(n - 1)$が成り立つ（実際$n^2 - 1 - 3(n - 1) = (n - 1)(n - 2) \\ge 0$）。したがって

$$
\\begin{aligned}
2 e^{-\\pi t}
< \\theta(t) - 1
&= 2\\sum_{n = 1}^{\\infty} e^{-\\pi n^2 t} \\\\
&\\le 2 e^{-\\pi t}\\sum_{n = 1}^{\\infty} e^{-3\\pi (n - 1)t} \\\\
&= \\frac{2 e^{-\\pi t}}{1 - e^{-3\\pi t}}.
\\end{aligned}
$$

とくに$t \\ge 1$では$e^{-3\\pi t} \\le e^{-3\\pi} < e^{-9} < \\frac{1}{8000}$ゆえ$\\frac{2}{1 - e^{-3\\pi t}} < \\frac{2001}{1000}$である（また$n^2 \\ge n$よりすべての$t > 0$で$\\theta(t) - 1 \\le \\frac{2e^{-\\pi t}}{1 - e^{-\\pi t}}$も明らか）。

最後に$0 < t \\le 1$のとき、$1/t \\ge 1$ゆえ上の不等式を$1/t$に適用すると、

$$
0 < \\theta\\!\\left(\\frac{1}{t}\\right) - 1 \\le \\frac{2001}{1000} e^{-\\pi / t}.
$$

これに(2) の関係$\\theta(t) = t^{-1/2}\\theta(1/t)$を代入すれば、

$$
\\begin{aligned}
0 < \\theta(t) - \\frac{1}{\\sqrt{t}}
&= \\frac{1}{\\sqrt{t}}\\left(\\theta\\!\\left(\\frac{1}{t}\\right) - 1\\right) \\\\
&\\le \\frac{2001}{1000\\sqrt{t}} e^{-\\pi / t}
\\end{aligned}
$$

がすべての$0 < t \\le 1$で成り立つ。$\\blacksquare$

<!--ref:poisson-theta#thm-21-3|定理 {n}.3-->[定理 21.3](#thm-21-3)<!--/ref-->の(3)にある評価$\\theta(t) = \\frac{1}{\\sqrt{t}} + O\\bigl(t^{-1/2}e^{-\\pi/t}\\bigr)$が、いかに恐ろしい破壊力を持っているかを味わってみよう。

もし$t = 0.1$のとき$\\theta(0.1)$を直接計算しようとすれば、十数個の項を足さなければ精度が出ない。しかし反転公式$\\theta(0.1) = \\sqrt{10}\\,\\theta(10)$を使えば、$e^{-10\\pi} \\approx 2.27 \\times 10^{-14}$であるため、なんと**たった$1$項だけ**計算した主項$\\sqrt{10} \\approx 3.16227766016838$と$\\theta(0.1)$との差$2\\sqrt{10}e^{-10\\pi} + \\cdots$はすでに約$1.44 \\times 10^{-13}$にまで収まっている！

ここで$1$つ、整数論で実際に使うときに必ず押さえておきたい計算を確かめよう。$\\theta(t) = 1 + 2\\sum_{n=1}^\\infty e^{-\\pi n^2 t}$がこれほど簡潔な等式$\\theta(t) = \\frac{1}{\\sqrt{t}}\\theta(1/t)$を満たすのは、**$n = 0$の項（値$1$）と正負の対$\\pm n$（係数$2$）を合わせた整数全体$\\mathbb{Z}$**で和をとっているからである。では、$\\zeta(s) = \\sum_{n=1}^\\infty n^{-s}$と結びつけるために$n = 0$の項を落とした片側和$\\frac{\\theta(t) - 1}{2} = \\sum_{n=1}^\\infty e^{-\\pi n^2 t}$だけを見ると、反転公式はどう変わるだろうか（なお本書の<!--ref:riemann-1859#sec-28-1|第{n}章 §{n}.1-->[第28章 §28.1](./ch28-reading-riemann-1859.md#sec-28-1)<!--/ref-->の記号対照表で整理する通り、1859年のリーマン原論文はこの片側テータ和を$\\psi(x)$と記しており、本書のチェビシェフ関数$\\psi(x)$と記号が衝突するため、本書では常に$\\frac{1}{2}(\\theta(t) - 1)$と書き分ける）。$\\theta(t) = \\frac{1}{\\sqrt{t}}\\theta(1/t)$の両辺から$1$を引いて$2$で割ると、

$$
\\frac{\\theta(t) - 1}{2}
= \\frac{1}{\\sqrt{t}}\\,\\frac{\\theta(1/t) - 1}{2} + \\frac{1}{2\\sqrt{t}} - \\frac{1}{2}
$$

となり、両辺の$n = 0$項が欠けた分だけ**余分な境界項$+\\frac{1}{2\\sqrt{t}} - \\frac{1}{2}$**が現れる。さきの$t = 0.1$で検算すれば、第$1$項$\\sqrt{10}\\,\\frac{\\theta(10) - 1}{2} \\approx 7.18 \\times 10^{-14}$はほぼ消えており、まさにこの余り項$\\frac{\\sqrt{10} - 1}{2} \\approx 1.0811388\\dots$が片側和の主部を担っている。そして<!--ref:riemann-1859#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-reading-riemann-1859.md#thm-28-1)<!--/ref-->で$(0, 1]$上に$t^{s/2 - 1}$を掛けて積分したとき、この$\\frac{1}{2\\sqrt{t}} - \\frac{1}{2}$が$\\frac{1}{s - 1} - \\frac{1}{s}$を吐き出し、$\\Gamma$因子まで含めた$\\pi^{-s/2}\\Gamma(s/2)\\zeta(s)$における$s = 1$の極（$\\zeta(s)$由来）とその鏡像$s = 0$の極（$\\zeta(s)$自体には極はなく$\\Gamma(s/2)$由来）の正体になるのだ。

<a id="fig-21-02"></a>
::: figure fig-21-02 対話型図解 21.2：ポアソン和公式の双対格子和とヤコビのテータ反転
1. パラメータ$t$を$0.05$〜$5.0$で動かし、$x = 0$での空間側ガウス格子和$\\theta(t) = \\sum_{m\\in\\mathbb{Z}} e^{-\\pi m^2 t}$と双対側格子和$\\frac{1}{\\sqrt{t}}\\theta(1/t)$の極限（高精度の近似値）が常に一致する一方、同じ打ち切り半径$N$の有限打切り和同士は一般に異なり、$t \\to 0+$では反転側が第$0$項$t^{-1/2}$だけで驚くべき高精度に達する「収束速度の交換」を体験しよう。
2. シフト$x \\in [0, 1]$を動かして、$0 < x < 1$では双対側に$\\cos(2\\pi n x)$因子が現れて正負の項が打ち消し合いながら周期和$F_t(x) = \\sum_{m\\in\\mathbb{Z}} e^{-\\pi t(x+m)^2}$の極限に一致する様子と、$t$が小さいほど$F_t(x)$が定数$1/\\sqrt{t}$へ平坦化する挙動を観察しよう（なお$x = 0, 1$では$\\cos(2\\pi n x)$因子はすべて$1$となり無限和はいずれも$\\theta(t)$に一致するが、$x = 1$の空間側有限打切り和は$x = 0$の有限和と必ずしも同じではない）。
:::

::: tip ここを覚えておこう（後の章への伏線）：ポアソン和とガウス自己双対性の発想がどんな和に広がるか
周期化によるポアソン和公式にガウス関数の自己双対性を組み合わせる本章の発想は、何を足し上げるかに応じて、単一の定理番号の使い回しではなく用いる公式自体を広げながら次の$3$つの和へ展開します。
1. **整数$\\mathbb{Z}$上のガウス和：1859年リーマン論文の第2証明（第V部・<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->）**
   $\\operatorname{Re} s > 1$で成り立つメリン積分$\\pi^{-s/2}\\Gamma(s/2)\\zeta(s) = \\int_0^\\infty \\frac{\\theta(t)-1}{2}t^{s/2-1}\\,dt$の$[0, 1]$区間を<!--ref:poisson-theta#thm-21-3|定理 {n}.3-->[定理 21.3](#thm-21-3)<!--/ref--> (2) のテータ反転$\\theta(1/t) = \\sqrt{t}\\,\\theta(t)$そのもので折り返すと、上の境界項から$\\frac{1}{s - 1} - \\frac{1}{s} = -\\frac{1}{s(1 - s)}$が飛び出し、関数等式$\\xi(s) = \\xi(1 - s)$が一瞬で完結します。
2. **周期的指標$\\chi(n)$付きの整数和：ディリクレ$L$関数の関数等式（第IX部・<!--ch:twisted-theta-functional-eq-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->）**
   <!--ref:poisson-theta#thm-21-2|定理 {n}.2-->[定理 21.2](#thm-21-2)<!--/ref--> (4)（シフト・変調付きポアソン和公式）とガウス和$G(\\chi)$を組み合わせることで、原始指標$\\chi \\bmod q$に付随するテータ級数$\\theta(t, \\chi)$の反転公式が得られ、ディリクレ$L$関数$L(s, \\chi)$の関数等式が証明されます。
3. **高次元格子上のベクトル和：格子テータ級数と連鎖テータリフト（第XI部・<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->、第XII部・<!--ch:hermitian-lattices..mass-inner-product-theta-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->、第XIV部〜第XV部・<!--ch:theta-kernels-seesaw..grh-rh-completion-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）**
   $1$次元格子$\\mathbb{Z}$上の和を正定値格子・エルミート格子上のベクトル和へ一般化したものも、第XI部（<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->）の多次元ポアソン和公式によって双対格子の和へ移り、第XIV部〜第XV部における連鎖テータリフトの土台になります。
:::

ここまで私たちは、実数直線$(\\mathbb{R}, +)$の**足し算**のもとでフーリエ反転公式と整数点のポアソン和公式を完成させた。しかし、素数分布を支配するディリクレ級数$-\\frac{\\zeta'(s)}{\\zeta(s)} = \\sum_{n=1}^\\infty \\Lambda(n)n^{-s}$が住んでいるのは、足し算ではなく正の実軸$(\\mathbb{R}_{>0}, \\times)$の**掛け算**と複素べき$x^s$の世界である。次章（<!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->）では対数座標$x = e^u$によってフーリエ反転公式を掛け算の世界の**メリン反転公式**へと翻訳し、素数階段$\\psi(x)$を滑らかな窓で戻す準備へ進む。

---

<a id="sec-21-4"></a>
## §21.4 演習問題

---

<a id="col-21-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ディリクレの1829年厳密証明とヤコビのテータ変換
#### 1. ディリクレによるフーリエ級数の収束証明（1829年）

**ジョゼフ・フーリエ**（Jean-Baptiste Joseph Fourier）が1807年の報告や1822年の著書[\`[Fou1822]\`](../references/bibliography.md#bib-fou1822) で「きわめて広い関数が三角級数で表せる」と主張した際、不連続な関数まで滑らかな三角関数の無限和で表せるのかという点は大きな論点となった。この問題に対し、適切な十分条件のもとで厳密な収束証明を与えたのが、**ペーター・グスタフ・ディリクレ**（Peter Gustav Lejeune Dirichlet）の**1829年の論文**（Crelle 誌第4巻 [\`[Dir1829]\`](../references/bibliography.md#bib-dir1829)）である。

ディリクレは部分和を$\\int D_N(u)\\dots du$の形に書き直す手法（今日「ディリクレ核」と呼ばれる）を用い、1周期を有限個の区間に分けると各区間で単調かつ連続で、各端点で有限な片側極限を持つ有界な周期関数という十分条件のもとで、連続点では関数値に、跳びの点では左右極限の平均値$\\frac{1}{2}(F(x+) + F(x-))$へ収束することを厳密に証明した。のちに1881年に**カミーユ・ジョルダン**（Camille Jordan）がこれを有界変動関数へと拡張したため[\`[Jor1881]\`](../references/bibliography.md#bib-jor1881)、今日では**ディリクレ＝ジョルダンの定理**と呼ばれている。なお、ディリクレは1837年の算術級数定理の論文（[\`[Dir1837]\`](../references/bibliography.md#bib-dir1837)）では現代の有限群論の記法ではなく$1$の冪根の冪和による直交性を用いて合同類を取り出しており、本書ではそれを現代的に整理した<!--ch:dirichlet-characters-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)<!--/ch-->の指標直交性によって<!--ch:primes-in-progressions-->[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->の算術級数定理を証明するが、連続と離散の両面にわたる調和解析的な視点は彼の研究を象徴する特徴の1つであった。

#### 2. ポアソンとヤコビ、そして1859年のリーマンへ

一方、**シメオン・ドニ・ポアソン**（Siméon Denis Poisson）の1823年論文[\`[Poi1823]\`](../references/bibliography.md#bib-poi1823) には、空間点の和とフーリエ側の和を結ぶ和公式の原型が記されており、同論文 p.420 にはすでにガウス関数の場合に相当する公式も現れている（ただし、本章で定式化した一般形とは設定や厳密化の枠組みを区別しておく必要がある）。

続いて**カール・グスタフ・ヤコブ・ヤコビ**（Carl Gustav Jacob Jacobi）は、1828年の先行発表などを経た1829年刊の楕円関数論の大著『楕円関数論の新しい基礎』（*Fundamenta nova theoriae functionum ellipticarum*）[\`[Jac1829]\`](../references/bibliography.md#bib-jac1829) において、虚数変換（$\\tau \\mapsto -1/\\tau$）のもとでの変換法則も収めて楕円関数とテータ関数の研究を体系化した。本章の現代記法で表せば、これがまさにテータ関数$\\theta(t)$の反転公式$\\theta(1/t) = \\sqrt{t}\\,\\theta(t)$にあたる。そしてその30年後の1859年、**ベルンハルト・リーマン**（Bernhard Riemann）がこのテータ変換をメリン積分$\\int_0^\\infty \\frac{\\theta(t)-1}{2}t^{s/2-1}\\,dt$に差し込んだ瞬間、楕円関数論の道具は一気に素数分布の核心であるゼータ関数の関数等式へと変貌を遂げたのである（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859), [\`[Edw74]\`](../references/bibliography.md#bib-edw74)）。
:::
`,m=`# 第<!--chnum:poisson-theta-->21<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->〜<!--ref:poisson-theta#sec-21-1|{label}（§{n}.1〜§{n}.3）-->[第21章（§21.1〜§21.3）](../chapters/ch21-fourier-series-poisson-and-theta.md#sec-21-1)<!--/ref-->の定義・補題・命題・定理・系および大学初年次の微分積分学・線形代数・集合と位相のみで解くことができる。

---

<a id="exr-21-1"></a>
### 問題 21.1（計算・証明｜★☆☆）
<!--ch:stirling-jensen-->[第15章](../chapters/ch15-stirling-formula-and-jensen.md)<!--/ch-->で登場した周期$1$の**のこぎり波関数**$\\widetilde{B}_1(x) := \\{x\\} - \\frac{1}{2}$にディリクレ＝ジョルダンの定理（<!--ref:poisson-theta#thm-21-1|定理 {n}.1-->[定理 21.1](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-1)<!--/ref--> (1)）を適用せよ。

1. $\\widetilde{B}_1(x)$が<!--ref:poisson-theta#thm-21-1|定理 {n}.1-->[定理 21.1](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-1)<!--/ref--> (1) の仮定を満たすことを確かめ、フーリエ係数$c_n(\\widetilde{B}_1)$を計算して、すべての$x \\in \\mathbb{R}$に対して

   $$
   \\begin{aligned}
   &\\lim_{N \\to \\infty}\\left(-\\sum_{n=1}^{N} \\frac{\\sin(2\\pi n x)}{\\pi n}\\right) \\\\
   &\\quad = \\begin{cases} \\{x\\} - \\frac{1}{2} & (x \\notin \\mathbb{Z}), \\\\ 0 & (x \\in \\mathbb{Z}) \\end{cases}
   \\end{aligned}
   $$

   が成り立つことを証明せよ。
2. 同様に$[0, 1]$上で$G(x) := \\frac{1}{2}x(x - 1) + \\frac{1}{12}$（標準の第$2$ベルヌーイ多項式$B_2(x) = x^2 - x + \\frac{1}{6}$の半分$\\frac{1}{2}B_2(x)$の周期化$G(x + 1) = G(x)$）を定め、$G \\in C(\\mathbb{R})$かつ区分的$C^1$級（実際には連続で左右微分が存在）であることを確かめて$c_n(G)$を求めよ。さらに$x = 0$を代入することでバーゼル問題$\\zeta(2) = \\frac{\\pi^2}{6}$の別証を与えよ（また$x = \\frac{1}{2}$から$\\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n^2} = \\frac{\\pi^2}{12}$も求めよ）。

::: details ヒント
1. 半開区間$[0, 1)$上で$\\widetilde{B}_1(x) = x - \\frac{1}{2}$であり、$(0, 1)$で$C^1$級かつ導関数は定数$1$である。$c_0 = 0$、$n \\ne 0$では$\\int_0^1 (t - \\frac{1}{2})e^{-2\\pi i n t}\\,dt = \\frac{i}{2\\pi n}$となり、$\\pm n$のペアを足すと$\\frac{i}{2\\pi n}(e^{2\\pi i n x} - e^{-2\\pi i n x}) = -\\frac{\\sin(2\\pi n x)}{\\pi n}$になる。
2. $G'(x) = x - \\frac{1}{2} = \\widetilde{B}_1(x)$（$x \\in (0, 1)$）であり、$G(0+) = \\frac{1}{12} = G(1-)$ゆえ$G$は$\\mathbb{R}$全体で連続かつ区分的$C^1$級（さらには$C^1$ではないが連続）である。部分積分1回で$c_n(G) = \\frac{1}{2\\pi i n}c_n(\\widetilde{B}_1) = \\frac{1}{4\\pi^2 n^2}$（$n \\ne 0$）、$c_0(G) = 0$が直ちに得られる。
:::

::: details 解答
1. $\\widetilde{B}_1(x) = \\{x\\} - \\frac{1}{2}$は周期$1$であり、開区間$(0, 1)$上で$\\widetilde{B}_1(x) = x - \\frac{1}{2}$は$C^1$級、両端極限$\\widetilde{B}_1(0+) = -\\frac{1}{2},\\ \\widetilde{B}_1(1-) = +\\frac{1}{2}$および導関数極限$\\widetilde{B}_1'(0+) = \\widetilde{B}_1'(1-) = 1$がすべて有限である。したがって<!--ref:poisson-theta#thm-21-1|定理 {n}.1-->[定理 21.1](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-1)<!--/ref--> (1) の全仮定を満たす。

   フーリエ係数を計算すると、$n = 0$では

   $$
   c_0(\\widetilde{B}_1) = \\int_0^1 \\left(t - \\frac{1}{2}\\right)dt = 0,
   $$

   $n \\in \\mathbb{Z} \\setminus \\{0\\}$では部分積分（$[0, 1]$で$\\int e^{-2\\pi i n t}\\,dt = 0$）より

   $$
   \\begin{aligned}
   c_n(\\widetilde{B}_1)
   &= \\int_0^1 \\left(t - \\frac{1}{2}\\right) e^{-2\\pi i n t}\\,dt \\\\
   &= \\left[\\left(t - \\frac{1}{2}\\right)\\frac{e^{-2\\pi i n t}}{-2\\pi i n}\\right]_0^1 \\\\
   &\\quad + \\frac{1}{2\\pi i n}\\int_0^1 e^{-2\\pi i n t}\\,dt \\\\
   &= -\\frac{1}{2\\pi i n}\\left(\\frac{1}{2} + \\frac{1}{2}\\right) \\\\
   &= \\frac{i}{2\\pi n}.
   \\end{aligned}
   $$

   対称部分和$S_N(\\widetilde{B}_1; x)$において$n$と$-n$のペア（$n = 1, \\dots, N$）をまとめると、

   $$
   \\begin{aligned}
   S_N(\\widetilde{B}_1; x)
   &= \\sum_{n = 1}^{N} \\frac{i}{2\\pi n}\\left(e^{2\\pi i n x} - e^{-2\\pi i n x}\\right) \\\\
   &= -\\sum_{n = 1}^{N} \\frac{\\sin(2\\pi n x)}{\\pi n}.
   \\end{aligned}
   $$

   <!--ref:poisson-theta#thm-21-1|定理 {n}.1-->[定理 21.1](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-1)<!--/ref--> (1) よりこれはすべての$x \\in \\mathbb{R}$で中点$\\frac{1}{2}(\\widetilde{B}_1(x+) + \\widetilde{B}_1(x-))$に収束する。$x \\notin \\mathbb{Z}$なら連続点ゆえ$\\{x\\} - \\frac{1}{2}$、$x \\in \\mathbb{Z}$なら$\\widetilde{B}_1(x+) = -\\frac{1}{2},\\ \\widetilde{B}_1(x-) = +\\frac{1}{2}$の平均$0$に一致する。

2. $G(x) := \\frac{1}{2}\\{x\\}(\\{x\\} - 1) + \\frac{1}{12} = \\widetilde{B}_2(x) + \\frac{1}{12}$（ただし$\\widetilde{B}_2(x)$は<!--ch:stirling-jensen-->[第15章](../chapters/ch15-stirling-formula-and-jensen.md)<!--/ch-->の周期関数）である。$G(0+) = \\frac{1}{12} = G(1-)$ゆえ$G$は$\\mathbb{R}$上連続な周期$1$関数であり、$(0, 1)$上で$G'(x) = x - \\frac{1}{2} = \\widetilde{B}_1(x)$は$C^1$級で両端極限$G'(0+) = -\\frac{1}{2},\\ G'(1-) = +\\frac{1}{2}$も有限に存在する。よって<!--ref:poisson-theta#thm-21-1|定理 {n}.1-->[定理 21.1](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-1)<!--/ref--> (1) がすべての$x \\in \\mathbb{R}$で成り立ち、極限は$G(x)$自身に等しい。

   係数を求めると、$n = 0$では

   $$
   \\begin{aligned}
   c_0(G)
   &= \\int_0^1 \\left(\\frac{t^2 - t}{2} + \\frac{1}{12}\\right)dt \\\\
   &= \\frac{1}{6} - \\frac{1}{4} + \\frac{1}{12} \\\\
   &= 0,
   \\end{aligned}
   $$

   $n \\ne 0$では連続性$G(0) = G(1)$より境界項が消えて

   $$
   \\begin{aligned}
   c_n(G)
   &= \\int_0^1 G(t) e^{-2\\pi i n t}\\,dt \\\\
   &= \\frac{1}{2\\pi i n}\\int_0^1 \\left(t - \\frac{1}{2}\\right)e^{-2\\pi i n t}\\,dt \\\\
   &= \\frac{1}{2\\pi i n} \\cdot \\frac{i}{2\\pi n} \\\\
   &= \\frac{1}{4\\pi^2 n^2}.
   \\end{aligned}
   $$

   したがってすべての$x \\in \\mathbb{R}$に対して絶対かつ一様収束（$\\sum n^{-2} < \\infty$）のもとで

   $$
   \\frac{1}{2}\\{x\\}\\bigl(\\{x\\} - 1\\bigr) + \\frac{1}{12}
   = \\sum_{n = 1}^{\\infty} \\frac{\\cos(2\\pi n x)}{2\\pi^2 n^2}
   $$

   が成り立つ。$x = 0$を代入すると$\\frac{1}{12} = \\frac{1}{2\\pi^2}\\sum_{n=1}^\\infty \\frac{1}{n^2}$より$\\zeta(2) = \\frac{\\pi^2}{6}$を得る。また$x = \\frac{1}{2}$を代入すると左辺は$\\frac{1}{2}(\\frac{1}{2})(-\\frac{1}{2}) + \\frac{1}{12} = -\\frac{1}{24}$、右辺は$\\frac{1}{2\\pi^2}\\sum_{n=1}^\\infty \\frac{(-1)^n}{n^2}$ゆえ、両辺に$-2\\pi^2$を掛けて$\\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n^2} = \\frac{\\pi^2}{12}$が得られる。$\\blacksquare$
:::

---

<a id="exr-21-2"></a>
### 問題 21.2（証明｜★★☆）
周期$1$の**連続関数**$F \\in C(\\mathbb{R})$（微分可能性を仮定しない）は、フーリエ部分和$S_N(F; x)$がある点で発散する反例があるものの、部分和の算術平均（**チェザロ平均**）をとれば常に$\\mathbb{R}$上で$F(x)$へ一様収束する（**フェイェールの定理**）。以下の手順でこれを完全証明せよ。

1. $N \\in \\mathbb{Z}_{\\ge 0}$に対し、**フェイェール核**（Fejér kernel）$K_N^{\\mathrm{F}}(u) := \\frac{1}{N + 1}\\sum_{k = 0}^{N} D_k(u)$とおく。等比和または三角恒等式を用いて$u \\notin \\mathbb{Z}$で

   $$
   K_N^{\\mathrm{F}}(u)
   = \\frac{1}{N + 1}\\left(\\frac{\\sin\\bigl((N + 1)\\pi u\\bigr)}{\\sin(\\pi u)}\\right)^2 \\ge 0
   $$

   （$u \\in \\mathbb{Z}$では$N + 1$）となることを証明し、さらに$\\int_{-1/2}^{1/2} K_N^{\\mathrm{F}}(u)\\,du = 1$および任意の$\\delta \\in (0, \\frac{1}{2})$に対する$\\lim_{N \\to \\infty}\\sup_{\\delta \\le \\lvert u\\rvert \\le 1/2} K_N^{\\mathrm{F}}(u) = 0$を示せ。
2. チェザロ平均$\\sigma_N(F; x) := \\frac{1}{N + 1}\\sum_{k = 0}^{N} S_k(F; x) = \\int_{-1/2}^{1/2} F(x - u) K_N^{\\mathrm{F}}(u)\\,du$を用いて、$F \\in C(\\mathbb{R})$（周期$1$）ならば$\\lim_{N \\to \\infty}\\sup_{x\\in\\mathbb{R}}\\lvert \\sigma_N(F; x) - F(x)\\rvert = 0$（$\\mathbb{R}$上一様収束）となること、および任意の$F \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$（周期$1$）の跳びの点でも$\\sigma_N(F; x) \\to \\frac{1}{2}(F(x+) + F(x-))$となることを証明せよ。

::: details ヒント
1. $D_k(u) = \\frac{\\sin((2k+1)\\pi u)}{\\sin(\\pi u)}$の分子に$\\sin(\\pi u)$をもう1つ掛けて積和公式$2\\sin A\\sin B = \\cos(A-B) - \\cos(A+B)$を使うと、望遠鏡和$\\sum_{k=0}^N (\\cos(2k\\pi u) - \\cos(2(k+1)\\pi u)) = 1 - \\cos(2(N+1)\\pi u) = 2\\sin^2((N+1)\\pi u)$が1発で現れる！
2. 非負性$K_N^{\\mathrm{F}}(u) \\ge 0$と$\\int_{-1/2}^{1/2} K_N^{\\mathrm{F}}(u)\\,du = 1$および$K_N^{\\mathrm{F}}(-u) = K_N^{\\mathrm{F}}(u)$があるため、<!--ref:fourier#lem-20-1|第{n}章 補題 {n}.1-->[第20章 補題 20.1](../chapters/ch20-fourier-transform-and-inversion.md#lem-20-1)<!--/ref-->のガウス近似単位元とまったく同じ「$\\lvert u\\rvert < \\delta$と$\\delta \\le \\lvert u\\rvert \\le 1/2$の分割」で証明できる！ 連続周期関数$F$は周期性よりコンパクト集合$[0, 1]$での一様連続性が$\\mathbb{R}$全体での一様連続性に自動昇格する。
:::

::: details 解答
1. $u \\in \\mathbb{Z}$のとき$D_k(u) = 2k + 1$より$K_N^{\\mathrm{F}}(u) = \\frac{1}{N + 1}\\sum_{k=0}^N (2k + 1) = \\frac{(N + 1)^2}{N + 1} = N + 1 > 0$。

   $u \\notin \\mathbb{Z}$のとき、<!--ref:poisson-theta#def-21-1|定義 {n}.1-->[定義 21.1](../chapters/ch21-fourier-series-poisson-and-theta.md#def-21-1)<!--/ref--> (2) より$D_k(u)\\sin(\\pi u) = \\sin\\bigl((2k + 1)\\pi u\\bigr)$。両辺にもう一度$\\sin(\\pi u)$を掛けて積和公式を用いると、

   $$
   \\begin{aligned}
   \\sin^2(\\pi u)\\sum_{k = 0}^{N} D_k(u)
   &= \\sum_{k = 0}^{N} \\sin\\bigl((2k + 1)\\pi u\\bigr)\\sin(\\pi u) \\\\
   &= \\frac{1}{2}\\sum_{k = 0}^{N} \\Bigl(\\cos(2k\\pi u) - \\cos\\bigl(2(k + 1)\\pi u\\bigr)\\Bigr) \\\\
   &= \\frac{1 - \\cos\\bigl(2(N + 1)\\pi u\\bigr)}{2} \\\\
   &= \\sin^2\\bigl((N + 1)\\pi u\\bigr).
   \\end{aligned}
   $$

   両辺を$(N + 1)\\sin^2(\\pi u) > 0$で割れば、求める閉形式と非負性$K_N^{\\mathrm{F}}(u) \\ge 0$を得る。

   さらに$\\int_{-1/2}^{1/2} D_k(u)\\,du = 1$（$\\forall k \\ge 0$）ゆえその算術平均も$\\int_{-1/2}^{1/2} K_N^{\\mathrm{F}}(u)\\,du = 1$である。任意の$\\delta \\in (0, \\frac{1}{2})$と$\\delta \\le \\lvert u\\rvert \\le \\frac{1}{2}$に対して$\\lvert\\sin(\\pi u)\\rvert \\ge \\sin(\\pi\\delta) > 0$かつ$\\sin^2((N + 1)\\pi u) \\le 1$ゆえ、

   $$
   \\sup_{\\delta \\le \\lvert u\\rvert \\le 1/2} K_N^{\\mathrm{F}}(u)
   \\le \\frac{1}{(N + 1)\\sin^2(\\pi\\delta)} \\xrightarrow{N \\to \\infty} 0.
   $$

2. $S_k(F; x) = \\int_{-1/2}^{1/2} F(x - u)D_k(u)\\,du$の平均をとれば$\\sigma_N(F; x) = \\int_{-1/2}^{1/2} F(x - u)K_N^{\\mathrm{F}}(u)\\,du$である。まず周期$1$の連続関数$F \\in C(\\mathbb{R})$の場合を示す。$F$は$[0, 2]$上で連続ゆえ一様連続かつ有界（$M := \\sup_{t\\in\\mathbb{R}}\\lvert F(t)\\rvert = \\max_{t\\in[0,1]}\\lvert F(t)\\rvert < \\infty$）であり、周期$1$性より$\\mathbb{R}$全体で一様連続である。よって任意の$\\varepsilon > 0$に対し$\\delta \\in (0, \\frac{1}{2})$が存在して、$\\lvert u\\rvert < \\delta$ならすべての$x \\in \\mathbb{R}$で$\\lvert F(x - u) - F(x)\\rvert < \\frac{\\varepsilon}{2}$となる。このとき$K_N^{\\mathrm{F}}(u) \\ge 0$と$\\int_{-1/2}^{1/2} K_N^{\\mathrm{F}}(u)\\,du = 1$から、すべての$x \\in \\mathbb{R}$に対して

   $$
   \\begin{aligned}
   \\lvert \\sigma_N(F; x) - F(x)\\rvert
   &= \\left\\lvert \\int_{-1/2}^{1/2} \\bigl(F(x - u) - F(x)\\bigr) K_N^{\\mathrm{F}}(u)\\,du\\right\\rvert \\\\
   &\\le \\int_{\\lvert u\\rvert < \\delta} \\frac{\\varepsilon}{2} K_N^{\\mathrm{F}}(u)\\,du \\\\
   &\\quad + 2M \\int_{\\delta \\le \\lvert u\\rvert \\le 1/2} K_N^{\\mathrm{F}}(u)\\,du \\\\
   &\\le \\frac{\\varepsilon}{2} + \\frac{2M}{(N + 1)\\sin^2(\\pi\\delta)}.
   \\end{aligned}
   $$

   $N > \\frac{4M}{\\varepsilon\\sin^2(\\pi\\delta)} - 1$ととれば右辺$< \\varepsilon$が$x$に依らず成り立ち、一様収束が示された。

   次に$F \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$（周期$1$）の跳びの点（あるいは一般の左右極限点）$x$でも、$K_N^{\\mathrm{F}}$が偶関数ゆえ$\\int_0^{1/2} K_N^{\\mathrm{F}}(u)\\,du = \\int_{-1/2}^0 K_N^{\\mathrm{F}}(u)\\,du = \\frac{1}{2}$および$M := \\sup_{t\\in[0,1]}\\lvert F(t)\\rvert < \\infty$が成り立つ。$A(x) := \\frac{1}{2}(F(x+) + F(x-))$とおき、$\\delta \\in (0, \\frac{1}{2})$を$0 < u < \\delta$で$\\lvert F(x + u) - F(x+)\\rvert < \\frac{\\varepsilon}{2}$かつ$\\lvert F(x - u) - F(x-)\\rvert < \\frac{\\varepsilon}{2}$となるようにとれば、

   $$
   \\begin{aligned}
   \\lvert\\sigma_N(F; x) - A(x)\\rvert
   &= \\Biggl\\lvert \\int_0^{1/2} \\Bigl(\\bigl(F(x + u) - F(x+)\\bigr) \\\\
   &\\qquad\\qquad + \\bigl(F(x - u) - F(x-)\\bigr)\\Bigr) K_N^{\\mathrm{F}}(u)\\,du\\Biggr\\rvert \\\\
   &\\le \\varepsilon \\int_0^\\delta K_N^{\\mathrm{F}}(u)\\,du + 4M \\int_\\delta^{1/2} K_N^{\\mathrm{F}}(u)\\,du \\\\
   &\\le \\frac{\\varepsilon}{2} + \\frac{2M}{(N + 1)\\sin^2(\\pi\\delta)} \\\\
   &\\xrightarrow{N \\to \\infty} \\frac{\\varepsilon}{2}
   \\end{aligned}
   $$

   となる。したがって十分大きい$N$に対して$\\lvert\\sigma_N(F; x) - A(x)\\rvert < \\varepsilon$が成り立ち、$\\varepsilon > 0$の任意性より$\\lim_{N\\to\\infty}\\sigma_N(F; x) = \\frac{1}{2}(F(x+) + F(x-))$が証明された。$\\blacksquare$
:::

---

<a id="exr-21-3"></a>
### 問題 21.3（計算・応用｜★★☆）
ポアソン和公式（<!--ref:poisson-theta#thm-21-2|定理 {n}.2-->[定理 21.2](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref-->）の適度減衰条件のもとでの適用例として、以下の古典的公式を導出・評価せよ。

1. $a > 0$を固定し、関数$f(x) := \\frac{a/\\pi}{a^2 + x^2}$を考える。$f$が<!--ref:poisson-theta#thm-21-2|定理 {n}.2-->[定理 21.2](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref-->の仮定（$\\delta = \\frac{1}{2}$）を満たすことを確かめ、<!--ex:fourier#exr-20-1|第{n}章 問題 {n}.1-->[第20章 問題 20.1](./ex20.md#exr-20-1)<!--/ex-->の結果$\\widehat{f}(n) = e^{-2\\pi a\\lvert n\\rvert}$と組み合わせることで、すべての$a > 0$に対する**双曲線余接関数の部分分数展開**

   $$
   \\begin{aligned}
   \\sum_{n \\in \\mathbb{Z}} \\frac{1}{a^2 + n^2}
   &= \\frac{\\pi}{a} \\coth(\\pi a) \\\\
   &= \\frac{\\pi}{a}\\frac{1 + e^{-2\\pi a}}{1 - e^{-2\\pi a}}
   \\end{aligned}
   $$

   を証明せよ（左辺は$n$と$-n$を対にして$\\frac{1}{a^2} + 2\\sum_{n=1}^\\infty \\frac{1}{a^2 + n^2}$としても表せる）。
2. (1) で得た等式から$n = 0$の項$\\frac{1}{a^2}$を引いて$a \\to 0+$の極限をとることで、改めてバーゼル問題$\\zeta(2) = \\frac{\\pi^2}{6}$を導け。
3. 同様に、シフト版ポアソン和公式（<!--ref:poisson-theta#thm-21-2|定理 {n}.2-->[定理 21.2](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref--> (2) を$f(x) = \\frac{a/\\pi}{a^2 + x^2}$に適用）を用いて、すべての$a > 0$および$x \\in \\mathbb{R}$に対する閉形式

   $$
   \\sum_{n \\in \\mathbb{Z}} e^{-2\\pi a\\lvert n\\rvert} e^{2\\pi i n x}
   = \\frac{\\sinh(2\\pi a)}{\\cosh(2\\pi a) - \\cos(2\\pi x)}
   $$

   を計算し、ポアソン和公式が左辺の幾何級数を$\\sum_{m\\in\\mathbb{Z}} \\frac{a/\\pi}{a^2 + (x + m)^2}$へ変換する仕組みを確かめよ。

::: details ヒント
1. $f(x) = \\frac{a/\\pi}{a^2 + x^2}$は$C^\\infty(\\mathbb{R})$に属し、$f'(x) = -\\frac{2a}{\\pi}\\frac{x}{(a^2 + x^2)^2}$、$f''(x) = \\frac{2a}{\\pi}\\frac{3x^2 - a^2}{(a^2 + x^2)^3}$より、すべて$O_a((1 + x^2)^{-1})$（すなわち$\\delta = \\frac{1}{2}$）で抑えられる！ なお$\\widehat{f}(n) = \\int_{-\\infty}^\\infty \\frac{a/\\pi}{a^2+x^2}e^{-2\\pi i n x}\\,dx = e^{-2\\pi a\\lvert n\\rvert}$は<!--ex:fourier#exr-20-1|第{n}章 問題 {n}.1-->[第20章 問題 20.1](./ex20.md#exr-20-1)<!--/ex-->の反転公式そのものである（$e^{-2\\pi i n x}$は$x \\mapsto -x$で$e^{2\\pi i n x}$に移り$f$は偶関数）。
2. $\\frac{1}{a^2} + 2\\sum_{n=1}^\\infty \\frac{1}{a^2 + n^2} = \\frac{\\pi}{a}\\coth(\\pi a)$から$\\frac{1}{a^2}$を移項し、右辺は$a \\to 0+$で$\\coth u = \\frac{\\cosh u}{\\sinh u} = \\frac{1}{u} + \\frac{u}{3} + O(u^3)$を用いる。左辺は$a = 0$を含む$a \\ge 0$上で$0 \\le \\frac{1}{a^2 + n^2} \\le \\frac{1}{n^2}$ゆえワイエルシュトラスのM判定法より$a = 0$で連続である。
3. 定数項$1$に等比級数$\\sum_{n=1}^\\infty r^n e^{2\\pi i n x} = \\frac{r e^{2\\pi i x}}{1 - r e^{2\\pi i x}}$（$r = e^{-2\\pi a} < 1$）とその共役を足せば$\\frac{1 - r^2}{1 - 2r\\cos(2\\pi x) + r^2}$となり、分母分子に$r^{-1} = e^{2\\pi a}$を掛けると$\\frac{\\sinh(2\\pi a)}{\\cosh(2\\pi a) - \\cos(2\\pi x)}$になる！
:::

::: details 解答
1. $f(x) = \\frac{a/\\pi}{a^2 + x^2}$は$\\mathbb{R}$上で$C^\\infty$級であり、1階・2階導関数は

   $$
   \\begin{aligned}
   f'(x) &= -\\frac{2a}{\\pi}\\frac{x}{(a^2 + x^2)^2}, \\\\
   f''(x) &= \\frac{2a}{\\pi}\\frac{3x^2 - a^2}{(a^2 + x^2)^3}
   \\end{aligned}
   $$

   である。$\\lvert x\\rvert \\le \\frac{a^2 + x^2}{2a}$および$a^2 + x^2 \\ge \\min(1, a^2)(1 + x^2)$を用いると、$k = 0, 1, 2$のすべてに対し定数$C_a > 0$が存在して$\\lvert f^{(k)}(x)\\rvert \\le \\frac{C_a}{1 + x^2} = \\frac{C_a}{(1 + x^2)^{1/2 + 1/2}}$がすべての$x \\in \\mathbb{R}$で成り立つ。よって<!--ref:poisson-theta#thm-21-2|定理 {n}.2-->[定理 21.2](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref-->（$\\delta = \\frac{1}{2}$）が適用できる。

   また<!--ex:fourier#exr-20-1|第{n}章 問題 {n}.1-->[第20章 問題 20.1](./ex20.md#exr-20-1)<!--/ex--> (2) において$f$の偶関数性より$\\widehat{f}(n) = \\int_{-\\infty}^\\infty \\frac{a/\\pi}{a^2 + x^2}e^{-2\\pi i n x}\\,dx = \\int_{-\\infty}^\\infty \\frac{a/\\pi}{a^2 + x^2}e^{2\\pi i n x}\\,dx = e^{-2\\pi a\\lvert n\\rvert}$であるから、<!--ref:poisson-theta#thm-21-2|定理 {n}.2-->[定理 21.2](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref--> (3) より

   $$
   \\begin{aligned}
   \\frac{a}{\\pi}\\sum_{n \\in \\mathbb{Z}} \\frac{1}{a^2 + n^2}
   &= \\sum_{n \\in \\mathbb{Z}} e^{-2\\pi a\\lvert n\\rvert} \\\\
   &= 1 + 2\\sum_{n = 1}^{\\infty} e^{-2\\pi a n} \\\\
   &= 1 + \\frac{2 e^{-2\\pi a}}{1 - e^{-2\\pi a}} \\\\
   &= \\frac{1 + e^{-2\\pi a}}{1 - e^{-2\\pi a}} \\\\
   &= \\coth(\\pi a).
   \\end{aligned}
   $$

   両辺に$\\frac{\\pi}{a}$を掛ければ$\\sum_{n\\in\\mathbb{Z}}\\frac{1}{a^2 + n^2} = \\frac{\\pi}{a}\\coth(\\pi a)$が証明された。

2. (1) の等式から$n = 0$の項$\\frac{1}{a^2}$を右辺へ移項すると、任意の$a > 0$で

   $$
   2\\sum_{n = 1}^{\\infty} \\frac{1}{a^2 + n^2}
   = \\frac{\\pi}{a}\\coth(\\pi a) - \\frac{1}{a^2}.
   $$

   右辺で$u := \\pi a > 0$とおくと、$\\sinh u = u + \\frac{u^3}{6} + O(u^5),\\ \\cosh u = 1 + \\frac{u^2}{2} + O(u^4)$より$u \\to 0+$で

   $$
   \\begin{aligned}
   \\frac{\\pi^2}{u}\\left(\\frac{\\cosh u}{\\sinh u} - \\frac{1}{u}\\right)
   &= \\pi^2 \\frac{u\\cosh u - \\sinh u}{u^2 \\sinh u} \\\\
   &= \\pi^2 \\frac{\\bigl(u + \\frac{u^3}{2} + O(u^5)\\bigr) - \\bigl(u + \\frac{u^3}{6} + O(u^5)\\bigr)}{u^3\\bigl(1 + O(u^2)\\bigr)} \\\\
   &\\xrightarrow{u \\to 0+} \\frac{\\pi^2}{3}.
   \\end{aligned}
   $$

   一方、左辺では項$u_n(a) := \\frac{1}{a^2 + n^2}$が$a = 0$を含むすべての$a \\ge 0$で$0 \\le u_n(a) \\le \\frac{1}{n^2}$かつ$\\sum_{n=1}^\\infty \\frac{1}{n^2} < \\infty$を満たすため、ワイエルシュトラスのM判定法による連続性（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](../chapters/ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (2)）から$\\lim_{a\\to 0+}2\\sum_{n=1}^\\infty \\frac{1}{a^2 + n^2} = 2\\zeta(2)$。ゆえに$2\\zeta(2) = \\frac{\\pi^2}{3}$、すなわち$\\zeta(2) = \\frac{\\pi^2}{6}$を得る。

3. $r := e^{-2\\pi a} \\in (0, 1)$とおくと、等比級数の和公式より

   $$
   \\begin{aligned}
   \\sum_{n \\in \\mathbb{Z}} e^{-2\\pi a\\lvert n\\rvert} e^{2\\pi i n x}
   &= 1 + \\sum_{n = 1}^{\\infty} r^n e^{2\\pi i n x} + \\sum_{n = 1}^{\\infty} r^n e^{-2\\pi i n x} \\\\
   &= 1 + \\frac{r e^{2\\pi i x}}{1 - r e^{2\\pi i x}} + \\frac{r e^{-2\\pi i x}}{1 - r e^{-2\\pi i x}} \\\\
   &= \\frac{1 - r^2}{1 - 2r\\cos(2\\pi x) + r^2}.
   \\end{aligned}
   $$

   分母分子に$r^{-1} = e^{2\\pi a}$を掛けると、$r^{-1} - r = 2\\sinh(2\\pi a)$、$r^{-1} + r = 2\\cosh(2\\pi a)$ゆえ

   $$
   \\frac{e^{2\\pi a} - e^{-2\\pi a}}{e^{2\\pi a} + e^{-2\\pi a} - 2\\cos(2\\pi x)}
   = \\frac{\\sinh(2\\pi a)}{\\cosh(2\\pi a) - \\cos(2\\pi x)}
   $$

   となる。一方<!--ref:poisson-theta#thm-21-2|定理 {n}.2-->[定理 21.2](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref--> (2) を$f(x) = \\frac{a/\\pi}{a^2 + x^2}$に適用すれば、この和は$\\sum_{m \\in \\mathbb{Z}} \\frac{a/\\pi}{a^2 + (x + m)^2}$と一致する（いわゆる**ポアソン核**の円周上の周期展開であり、これが単位円板調和関数の境界値問題と結びつく）。$\\blacksquare$
:::

---

<a id="exr-21-4"></a>
### 問題 21.4（証明・計算｜★★☆）
ヤコビのテータ関数$\\theta(t) = \\sum_{n\\in\\mathbb{Z}} e^{-\\pi n^2 t}$（$t > 0$）と反転公式$\\theta(1/t) = \\sqrt{t}\\,\\theta(t)$（<!--ref:poisson-theta#thm-21-3|定理 {n}.3-->[定理 21.3](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref-->）について、次の性質を証明せよ。

1. **項別微分と$t = 1$での特殊関係式**
   $\\theta(t)$は$(0, \\infty)$上で$C^\\infty$級であり、任意の$k \\in \\mathbb{Z}_{\\ge 0}$に対して項別微分

   $$
   \\theta^{(k)}(t) = \\sum_{n \\in \\mathbb{Z}} (-\\pi n^2)^k e^{-\\pi n^2 t}
   $$

   が許されることを<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](../chapters/ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (3) より厳密に証明せよ。さらに$\\theta(1/t) = \\sqrt{t}\\,\\theta(t)$を$t$で微分して$t = 1$を代入することにより、正確な恒等式

   $$
   \\sum_{n = 1}^{\\infty} (4\\pi n^2 - 1) e^{-\\pi n^2} = \\frac{1}{2}
   $$

   （すなわち$\\sum_{n\\in\\mathbb{Z}} (1 - 4\\pi n^2)e^{-\\pi n^2} = 0$）を導け。
2. **全区間$t > 0$にわたる大域的上界**
   すべての$t > 0$に対して$\\theta(t) \\le 1 + \\frac{1}{\\sqrt{t}}$が成り立ち、さらに区間を分けた評価として$t \\ge 1$で$\\theta(t) \\le 1 + \\frac{2e^{-\\pi}}{1 - e^{-3\\pi}} < 1.09$、$0 < t < 1$で$\\theta(t) < \\frac{1.09}{\\sqrt{t}}$が成り立つことを、積分比較および<!--ref:poisson-theta#thm-21-3|定理 {n}.3-->[定理 21.3](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (2), (3) を用いて証明せよ（どちらの上界がより小さいかは$t$の範囲によって異なる）。
3. **2次元格子への拡張（円周内の格子点和）**
   シフト付きポアソン和公式と(1)の考え方を2次元に拡張する準備として、$t > 0$に対し$\\theta(t)^2 = \\sum_{(m, n)\\in\\mathbb{Z}^2} e^{-\\pi (m^2 + n^2) t}$とおくと、反転公式$\\theta(1/t)^2 = t\\,\\theta(t)^2$が成り立つことを確かめ、2乗和関数$r_2(k) := \\#\\{(m, n) \\in \\mathbb{Z}^2 : m^2 + n^2 = k\\}$（$k \\in \\mathbb{Z}_{\\ge 0}$）を用いて$\\sum_{k=0}^\\infty r_2(k)e^{-\\pi k t} \\sim \\frac{1}{t}$（$t \\to 0+$）が従うことを示せ。

::: details ヒント
1. 任意のコンパクト区間$[t_0, T_0] \\subset (0, \\infty)$上で、$u_n(t) = (-\\pi n^2)^k e^{-\\pi n^2 t}$は$(\\pi n^2)^k e^{-\\pi n^2 t_0} = \\pi^k n^{2k} e^{-\\pi n^2 t_0}$で抑えられ、比判定法・M判定法により一様収束する。また$\\theta(1/t) = t^{1/2}\\theta(t)$の両辺を微分すると$-t^{-2}\\theta'(1/t) = \\frac{1}{2}t^{-1/2}\\theta(t) + t^{1/2}\\theta'(t)$となり、$t = 1$を代入すれば$2\\theta'(1) = -\\frac{1}{2}\\theta(1)$が得られる！
2. $t \\ge 1$では<!--ref:poisson-theta#thm-21-3|定理 {n}.3-->[定理 21.3](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (3) から$\\theta(t) - 1 \\le \\frac{2e^{-\\pi}}{1 - e^{-3\\pi}} < \\frac{2001}{1000}e^{-\\pi} < \\frac{2001}{1000 \\cdot 23} < 0.09$ゆえ$\\theta(t) < 1.09$であり、$0 < t < 1$では$\\theta(t) = t^{-1/2}\\theta(1/t) < \\frac{1.09}{\\sqrt{t}}$が従う。また全区間$t > 0$に対する簡明な上界$\\theta(t) \\le 1 + \\frac{1}{\\sqrt{t}}$については、単調減少関数に対する積分比較$\\sum_{n=1}^\\infty e^{-\\pi n^2 t} \\le \\int_0^\\infty e^{-\\pi x^2 t}\\,dx = \\frac{1}{2\\sqrt{t}}$を用いれば直接導ける。
3. $\\theta(t) = 1 + 2\\sum_{n=1}^\\infty e^{-\\pi n^2 t}$の両辺を2乗し、絶対収束級数の積として整理すると$r_2(k)$が現れ、$\\theta(t)^2 = t^{-1}\\theta(1/t)^2 = t^{-1}(1 + O(e^{-\\pi/t}))^2$から$t\\theta(t)^2 \\to 1$（$t \\to 0+$）が得られる。
:::

::: details 解答
1. 任意のコンパクト区間$[t_0, T_0] \\subset (0, \\infty)$（$0 < t_0 < T_0$）と$k \\in \\mathbb{Z}_{\\ge 0}$を固定する。$n \\in \\mathbb{Z}$に対し$v_n^{(k)}(t) := (-\\pi n^2)^k e^{-\\pi n^2 t}$とおくと、すべての$t \\in [t_0, T_0]$で

   $$
   \\lvert v_n^{(k)}(t)\\rvert \\le (\\pi n^2)^k e^{-\\pi n^2 t_0}.
   $$

   $u := \\pi n^2 t_0 \\ge 0$に対し$e^u \\ge \\frac{u^{k+1}}{(k+1)!}$であるから、$n \\ne 0$で

   $$
   (\\pi n^2)^k e^{-\\pi n^2 t_0}
   \\le \\frac{(k + 1)!}{t_0^{k+1}} \\cdot \\frac{1}{\\pi n^2}
   $$

   が成り立ち、$\\sum_{n\\ne 0} \\frac{1}{n^2} < \\infty$ゆえワイエルシュトラスのM判定法（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](../chapters/ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (1)）により$\\sum_{n\\in\\mathbb{Z}} v_n^{(k)}(t)$は$[t_0, T_0]$上で絶対かつ一様収束する。同定理(3)（項別微分）を$k = 0, 1, 2, \\dots$について帰納的に適用すれば、$\\theta \\in C^\\infty((0, \\infty))$かつすべての$k \\in \\mathbb{Z}_{\\ge 0}$で$\\theta^{(k)}(t) = \\sum_{n\\in\\mathbb{Z}} (-\\pi n^2)^k e^{-\\pi n^2 t}$となる。

   次に反転公式$\\theta(1/t) = t^{1/2}\\theta(t)$の両辺を$t > 0$で微分すると、

   $$
   -\\frac{1}{t^2}\\theta'\\!\\left(\\frac{1}{t}\\right)
   = \\frac{1}{2\\sqrt{t}}\\theta(t) + \\sqrt{t}\\,\\theta'(t).
   $$

   ここに$t = 1$を代入すると$-\\theta'(1) = \\frac{1}{2}\\theta(1) + \\theta'(1)$、すなわち

   $$
   4\\theta'(1) + \\theta(1) = 0
   $$

   を得る。$\\theta(1) = 1 + 2\\sum_{n=1}^\\infty e^{-\\pi n^2}$および$\\theta'(1) = -2\\pi\\sum_{n=1}^\\infty n^2 e^{-\\pi n^2}$を代入すれば、

   $$
   1 + 2\\sum_{n = 1}^{\\infty} (1 - 4\\pi n^2) e^{-\\pi n^2} = 0
   $$

   （すなわち$\\sum_{n\\in\\mathbb{Z}} (1 - 4\\pi n^2)e^{-\\pi n^2} = 0$）となり、移項して$2$で割れば

   $$
   \\sum_{n = 1}^{\\infty} (4\\pi n^2 - 1) e^{-\\pi n^2} = \\frac{1}{2}
   $$

   が従う。

2. すべての$t > 0$に対し、関数$x \\mapsto e^{-\\pi x^2 t}$は$[0, \\infty)$上で単調減少かつ正であるから、各$n \\in \\mathbb{N}$に対して$e^{-\\pi n^2 t} \\le \\int_{n-1}^n e^{-\\pi x^2 t}\\,dx$が成り立つ。$n = 1, 2, \\dots$で和をとれば、<!--ref:improper-schwartz#lem-19-1|第{n}章 補題 {n}.1-->[第19章 補題 19.1](../chapters/ch19-improper-integrals-and-schwartz-space.md#lem-19-1)<!--/ref-->（$u = \\sqrt{t}\\,x$と置換）より

   $$
   \\begin{aligned}
   \\theta(t)
   &= 1 + 2\\sum_{n = 1}^{\\infty} e^{-\\pi n^2 t} \\\\
   &\\le 1 + 2\\int_0^\\infty e^{-\\pi x^2 t}\\,dx \\\\
   &= 1 + \\frac{1}{\\sqrt{t}}\\int_{-\\infty}^{\\infty} e^{-\\pi u^2}\\,du \\\\
   &= 1 + \\frac{1}{\\sqrt{t}}.
   \\end{aligned}
   $$

   さらに区間を分けた数値評価については、$t \\ge 1$では$e^{-\\pi t} \\le e^{-\\pi}$および$e^{-3\\pi t} \\le e^{-3\\pi}$と$e^\\pi > 23$より<!--ref:poisson-theta#thm-21-3|定理 {n}.3-->[定理 21.3](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (3) から$\\theta(t) \\le 1 + \\frac{2e^{-\\pi t}}{1 - e^{-3\\pi t}} \\le 1 + \\frac{2e^{-\\pi}}{1 - e^{-3\\pi}} < 1 + \\frac{2001}{1000}e^{-\\pi} < 1 + \\frac{2.001}{23} < 1.09$を得る。また$0 < t < 1$では$1/t > 1$に適用して$\\theta(t) = t^{-1/2}\\theta(1/t) < \\frac{1.09}{\\sqrt{t}}$が従う。

3. 各$t > 0$で$\\sum_{n\\in\\mathbb{Z}} e^{-\\pi n^2 t}$は絶対収束するから、$2$乗$\\theta(t)^2$は組$(m, n) \\in \\mathbb{Z}^2$にわたる絶対収束二重級数として展開でき、$k = m^2 + n^2 \\in \\mathbb{Z}_{\\ge 0}$ごとに束ねれば

   $$
   \\begin{aligned}
   \\theta(t)^2
   &= \\sum_{(m, n) \\in \\mathbb{Z}^2} e^{-\\pi(m^2 + n^2)t} \\\\
   &= \\sum_{k = 0}^{\\infty} r_2(k) e^{-\\pi k t}
   \\end{aligned}
   $$

   と表せる。一方<!--ref:poisson-theta#thm-21-3|定理 {n}.3-->[定理 21.3](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (2) を2乗すれば$\\theta(1/t)^2 = t\\,\\theta(t)^2$、すなわちすべての$0 < t \\le 1$に対して同定理(3)より

   $$
   \\begin{aligned}
   t\\sum_{k = 0}^{\\infty} r_2(k) e^{-\\pi k t}
   &= \\theta\\!\\left(\\frac{1}{t}\\right)^2 \\\\
   &= \\left(1 + O\\bigl(e^{-\\pi / t}\\bigr)\\right)^2 \\\\
   &\\xrightarrow{t \\to 0+} 1
   \\end{aligned}
   $$

   が従う（よって$\\sum_{k=0}^\\infty r_2(k)e^{-\\pi k t} \\sim \\frac{1}{t}\\ (t \\to 0+)$）。$\\blacksquare$
:::
`,h={"fig-21-01":$,"fig-21-02":n};export{h as figures,m as rawExerciseMarkdown,r as rawMarkdown};
