const n=`# 第<!--chnum:twisted-theta-functional-eq-->49<!--/chnum-->章 指標付きテータ反転とルート数——ディリクレ$L$関数の完備化と関数等式

前章（<!--ref:gauss-sums-functional-eq#thm-48-1|第{n}章 §{n}.1 定理 {n}.1-->[第48章 §48.1 定理 48.1](./ch48-gauss-sums-and-functional-equation.md#thm-48-1)<!--/ref-->）で、原始ディリクレ指標$\\chi \\bmod q$に限ってすべての整数$k \\in \\mathbb{Z}$でガウス和の分離公式$G(k, \\chi) = \\overline{\\chi(k)}\\,G(\\chi)$と$\\lvert G(\\chi)\\rvert = \\sqrt{q}$が成り立つことを証明した。いよいよ<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->のリーマン第2証明と同じく、テータ級数の反転公式とメリン変換を組み合わせて$L(s, \\chi)$を全平面へ解析接続し、臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$を挟む関数等式を確立しよう。

ところが$\\zeta(s)$の手順をそのまま指標$\\chi$へ移そうとすると、すぐに$2$つの大きな違いに直面する。第$1$は**奇指標における正負の打ち消し**である。たとえば法$q = 4$の$\\chi_4$や前章<!--ref:gauss-sums-functional-eq#cor-48-1|系 {n}.1-->[系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->の$\\chi_{-7}$のように$\\chi(-1) = -1$となる奇指標で、素朴に$\\sum_{n \\in \\mathbb{Z}} \\chi(n)\\,e^{-\\pi n^2 t/q}$を足してみると、$n = 1$と$n = -1$の対が$\\chi(1)e^{-\\pi t/q} + \\chi(-1)e^{-\\pi t/q} = (1 - 1)e^{-\\pi t/q} = 0$と打ち消し合い、続く$n = \\pm 2, \\pm 3, \\dots$の対もすべて$0$になり、$n = 0$も$\\chi(0) = 0$で消えるため、和全体が恒等的に$0$へ潰れてしまう。この相殺を防ぐには、$\\chi(-1) = (-1)^{\\mathfrak{a}}$（$\\mathfrak{a} \\in \\{0, 1\\}$）に応じた重み$n^{\\mathfrak{a}}$を補って$(-n)^{\\mathfrak{a}}\\chi(-n) = n^{\\mathfrak{a}}\\chi(n)$と複素数値も含め両項が等しくなるよう揃え、メリン変換側のガンマ因子を$\\Gamma\\bigl(\\frac{s + \\mathfrak{a}}{2}\\bigr)$へずらす必要がある。

第$2$は**$q = 1$と$q > 1$における原点項と完備化関数の極の有無の違い**である。$q = 1$の自明指標$\\chi_{0, 1} \\equiv 1$では$\\theta(t)$に$n = 0$の項が$1$として残るため$\\theta(t) - 1$をとる必要があり、そこから$\\zeta(s)$そのものではなくガンマ因子を補った完備化関数$\\xi(s, \\chi_{0, 1}) = \\pi^{-s/2}\\Gamma(s/2)\\zeta(s)$に$s = 0, 1$の単純極$\\frac{1}{s(s - 1)}$が生じた。これに対し$q > 1$の原始指標では$\\chi(0) = 0$で元の$n = 0$の項が消えるほか、$G(0, \\chi) = 0$（$\\overline{\\chi}(0) = 0$）により反転後の双対側でも原点項が消えることから$\\theta(t, \\chi)$が$t \\to \\infty$と$t \\to 0+$の両端で指数減衰し、完備化$L$関数$\\xi(s, \\chi)$は極を持たない**整関数**になる。

本章では<!--ref:twisted-theta-functional-eq#sec-49-1|§{n}.1-->[§49.1](#sec-49-1)<!--/ref-->〜<!--ref:twisted-theta-functional-eq#sec-49-2|§{n}.2-->[§49.2](#sec-49-2)<!--/ref-->でパリティ$\\mathfrak{a}$と根数$\\varepsilon(\\chi)$を導入して原始指標のテータ反転公式を証明し、<!--ref:twisted-theta-functional-eq#sec-49-3|§{n}.3-->[§49.3](#sec-49-3)<!--/ref-->で原始指標の完備化と関数等式$\\xi(s, \\chi) = \\varepsilon(\\chi)\\xi(1 - s, \\overline{\\chi})$までを確立する。その結果を使い、非原始指標も含めた零点配置は次章<!--ref:dirichlet-grh#sec-50-1|§{n}.1-->[§50.1](./ch50-gauss-sums-and-dirichlet-grh.md#sec-50-1)<!--/ref-->（<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->）で調べる。

---

<a id="sec-49-1"></a>
## §49.1 指標の偶奇と$x^{\\mathfrak{a}}e^{-\\pi\\alpha x^2}$のフーリエ変換

::: prereq
### シュワルツ空間とフーリエ変換の微分則 | <!--ref:improper-schwartz#thm-19-1|第{n}章 §{n}.1 定理 {n}.1-->[第19章 §19.1 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref-->
$f \\in \\mathcal{S}(\\mathbb{R})$に対する$\\widehat{f} \\in \\mathcal{S}(\\mathbb{R})$と$(\\widehat{f})'(y) = \\widehat{-2\\pi i x f(x)}(y)$。

### ガウス関数のフーリエ自己双対性とスケール変換 | <!--ref:improper-schwartz#thm-19-2|第{n}章 §{n}.2 定理 {n}.2-->[第19章 §19.2 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref-->
$g_\\alpha(x) = e^{-\\pi\\alpha x^2}$に対する$\\widehat{g_\\alpha}(y) = \\alpha^{-1/2}e^{-\\pi y^2/\\alpha}$。

### シフト付きポアソン和公式とヤコビのテータ関数 | <!--ref:poisson-theta#thm-21-2|第{n}章 §{n}.2 定理 {n}.2-->[第21章 §21.2 定理 21.2](./ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref-->・<!--ref:poisson-theta#def-21-2|§{n}.3 定義 {n}.2-->[§21.3 定義 21.2](./ch21-fourier-series-poisson-and-theta.md#def-21-2)<!--/ref-->・<!--ref:poisson-theta#thm-21-3|定理 {n}.3-->[定理 21.3](./ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref-->
シフト付きポアソン和公式、ヤコビのテータ関数$\\theta(t)$と反転公式$\\theta(1/t) = \\sqrt{t}\\,\\theta(t)$。

### 原始指標のガウス和 | <!--ref:gauss-sums-functional-eq#thm-48-1|第{n}章 §{n}.1 定理 {n}.1-->[第48章 §48.1 定理 48.1](./ch48-gauss-sums-and-functional-equation.md#thm-48-1)<!--/ref-->
全整数$t$での分離公式$G(t, \\chi) = \\overline{\\chi(t)}G(\\chi)$、$\\lvert G(\\chi)\\rvert = \\sqrt{q}$、$G(\\chi)G(\\overline{\\chi}) = \\chi(-1)q$。
:::

まず指標の偶奇に応じたテータ級数と反転公式を整えよう。完全乗法性から$\\chi(-1)^2 = \\chi(1) = 1$ゆえ$\\chi(-1) \\in \\{+1, -1\\}$であり、たとえば$\\chi_5(-1) = \\left(\\frac{4}{5}\\right) = +1$が偶指標、$\\chi_4(-1) = \\chi_4(3) = -1$が奇指標の典型である。重み$n^{\\mathfrak{a}}$（$\\mathfrak{a} \\in \\{0, 1\\}$）を補えば複素数値の指標を含めて$(-n)^{\\mathfrak{a}}\\chi(-n) = n^{\\mathfrak{a}}\\chi(n)$と$n$および$-n$の両項が等しく揃い、次節以降のメリン変換ではガンマ因子の引数を$(s + \\mathfrak{a})/2$へずらすことで$n \\ge 1$に対し$n^{\\mathfrak{a}}(n^2)^{-(s + \\mathfrak{a})/2} = n^{-s}$と約分される。

<a id="def-49-1"></a>
> **定義 49.1（指標のパリティ$\\mathfrak{a}$・指標付きテータ級数$\\theta(t, \\chi)$と根数$\\varepsilon(\\chi)$）**
> 正整数$q \\in \\mathbb{N}$と法$q$のディリクレ指標$\\chi \\bmod q$に対して、次を定める。
>
> 1. **パリティ$\\mathfrak{a}$**
>    $\\chi(-1) = (-1)^{\\mathfrak{a}}$を満たす$\\mathfrak{a} \\in \\{0, 1\\}$を$\\chi$の**パリティ**（parity）という。$\\mathfrak{a} = 0$（$\\chi(-1) = 1$）のとき$\\chi$を**偶指標**（even character）、$\\mathfrak{a} = 1$（$\\chi(-1) = -1$）のとき**奇指標**（odd character）という（共役指標$\\overline{\\chi}$のパリティも同じ$\\mathfrak{a}$である）。
> 2. **指標付きテータ級数**
>    実数$t > 0$に対し、規約$0^0 := 1$のもとで
>
>    $$
>    \\theta(t, \\chi) := \\sum_{n \\in \\mathbb{Z}} n^{\\mathfrak{a}}\\,\\chi(n)\\,e^{-\\pi n^2 t / q} \\qquad (t > 0)
>    $$
>
>    と定める。$q \\ge 2$では$\\chi(0) = 0$ゆえ$n = 0$の項が消えて$\\theta(t, \\chi) = 2\\sum_{n=1}^\\infty n^{\\mathfrak{a}}\\chi(n)e^{-\\pi n^2 t/q}$となる一方、$q = 1$（$\\chi_{0, 1} \\equiv 1,\\ \\mathfrak{a} = 0$）では$n = 0$の項が$1$となり<!--ref:poisson-theta#def-21-2|第{n}章 定義 {n}.2-->[第21章 定義 21.2](./ch21-fourier-series-poisson-and-theta.md#def-21-2)<!--/ref-->のヤコビのテータ関数$\\theta(t)$に一致する。
> 3. **根数（原始指標に対する定義）**
>    $\\chi \\bmod q$が**原始指標**であるとき、$\\chi$の**根数**（root number）$\\varepsilon(\\chi)$を
>
>    $$
>    \\varepsilon(\\chi) := \\frac{i^{-\\mathfrak{a}}\\,G(\\chi)}{\\sqrt{q}}
>    $$
>
>    と定める。

ポアソン和公式を適用するため、ガウス核に$x^{\\mathfrak{a}}$を掛けた関数のフーリエ変換を計算しよう（根数の因子$i^{-\\mathfrak{a}}$がここから生じる）。

<a id="lem-49-1"></a>
> **補題 49.1（$x^{\\mathfrak{a}} e^{-\\pi \\alpha x^2}$のフーリエ変換）**
> 任意の実数$\\alpha > 0$および$\\mathfrak{a} \\in \\{0, 1\\}$に対して、関数$h_{\\alpha, \\mathfrak{a}}(x) := x^{\\mathfrak{a}} e^{-\\pi \\alpha x^2}$はシュワルツ空間$\\mathcal{S}(\\mathbb{R})$に属し、すべての$y \\in \\mathbb{R}$に対してそのフーリエ変換は
>
> $$
> \\widehat{h_{\\alpha, \\mathfrak{a}}}(y) = \\frac{i^{-\\mathfrak{a}}}{\\alpha^{(1 + 2\\mathfrak{a})/2}}\\,y^{\\mathfrak{a}}\\,e^{-\\pi y^2 / \\alpha}
> $$
>
> で与えられる（$\\mathfrak{a} = 0$では$\\alpha^{-1/2}e^{-\\pi y^2/\\alpha}$、$\\mathfrak{a} = 1$では$-i\\alpha^{-3/2}y e^{-\\pi y^2/\\alpha}$）。

**証明.** $g_\\alpha(x) := e^{-\\pi \\alpha x^2}$とおく。$g_\\alpha \\in \\mathcal{S}(\\mathbb{R})$であり、$\\mathcal{S}(\\mathbb{R})$は多項式の乗算で閉じているので$h_{\\alpha, \\mathfrak{a}} \\in \\mathcal{S}(\\mathbb{R})$である。$\\mathfrak{a} = 0$は<!--ref:improper-schwartz#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref--> (2)そのものである。

$\\mathfrak{a} = 1$では<!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref--> (2)（$m = 1$）より$(\\widehat{g_\\alpha})'(y) = -2\\pi i\\,\\widehat{h_{\\alpha, 1}}(y)$ゆえ、

$$
\\begin{aligned}
\\widehat{h_{\\alpha, 1}}(y)
&= -\\frac{1}{2\\pi i}\\,(\\widehat{g_\\alpha})'(y) \\\\
&= \\frac{i}{2\\pi}\\left(\\frac{1}{\\sqrt{\\alpha}}\\cdot\\left(-\\frac{2\\pi y}{\\alpha}\\right)e^{-\\pi y^2 / \\alpha}\\right) \\\\
&= \\frac{i^{-1}}{\\alpha^{(1 + 2)/2}}\\,y^1\\,e^{-\\pi y^2 / \\alpha}
\\end{aligned}
$$

となり、両方で示された。$\\blacksquare$

---

<a id="sec-49-2"></a>
## §49.2 ルート数$\\varepsilon(\\chi)$の性質と指標付きテータ反転公式

::: prereq
### シフト付きポアソン和公式 | <!--ref:poisson-theta#thm-21-2|第{n}章 §{n}.2 定理 {n}.2-->[第21章 §21.2 定理 21.2](./ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref-->
$f \\in \\mathcal{S}(\\mathbb{R})$と任意の実数シフト$u \\in \\mathbb{R}$に対する等式$\\sum_{m \\in \\mathbb{Z}} f(m + u) = \\sum_{k \\in \\mathbb{Z}} \\widehat{f}(k)\\,e(ku)$。

### 原始指標のガウス和の分離公式と絶対値 | <!--ref:gauss-sums-functional-eq#thm-48-1|第{n}章 §{n}.1 定理 {n}.1-->[第48章 §48.1 定理 48.1](./ch48-gauss-sums-and-functional-equation.md#thm-48-1)<!--/ref-->
原始指標$\\chi \\bmod q$に対する全整数$k \\in \\mathbb{Z}$での$G(k, \\chi) = \\overline{\\chi(k)}\\,G(\\chi)$、$\\lvert G(\\chi)\\rvert = \\sqrt{q}$、および$G(\\chi)G(\\overline{\\chi}) = \\chi(-1)q$。

### パリティ・指標付きテータ級数・根数と重み付きガウス核のフーリエ変換 | <!--ref:twisted-theta-functional-eq#def-49-1|§{n}.1 定義 {n}.1-->[§49.1 定義 49.1](#def-49-1)<!--/ref-->・<!--ref:twisted-theta-functional-eq#lem-49-1|補題 {n}.1-->[補題 49.1](#lem-49-1)<!--/ref-->
パリティ$\\mathfrak{a} \\in \\{0, 1\\}$、$\\theta(t, \\chi)$、根数$\\varepsilon(\\chi) = \\frac{i^{-\\mathfrak{a}}G(\\chi)}{\\sqrt{q}}$の定義、および$h_{\\alpha, \\mathfrak{a}}(x) = x^{\\mathfrak{a}}e^{-\\pi\\alpha x^2}$のフーリエ変換公式。
:::

なお本書のフーリエ変換は指数に負符号をとるため$\\mathfrak{a} = 1$の因子が$i^{-1} = -i$となる。これとポアソン和公式、<!--ref:gauss-sums-functional-eq#thm-48-1|第{n}章 定理 {n}.1-->[第48章 定理 48.1](./ch48-gauss-sums-and-functional-equation.md#thm-48-1)<!--/ref-->から次の命題を証明しよう。

<a id="prop-49-1"></a>
> **命題 49.1（原始指標の根数と指標付きテータ反転公式・端の指数減衰）**
> $q \\in \\mathbb{N}$とし、$\\chi \\bmod q$をパリティ$\\mathfrak{a} \\in \\{0, 1\\}$をもつ**原始ディリクレ指標**とする。
>
> 1. **根数の単位絶対値と共役関係**
>    根数$\\varepsilon(\\chi) = \\frac{i^{-\\mathfrak{a}}G(\\chi)}{\\sqrt{q}}$は
>
>    $$
>    \\begin{aligned}
>    \\lvert\\varepsilon(\\chi)\\rvert &= 1, \\\\
>    \\varepsilon(\\chi)\\,\\varepsilon(\\overline{\\chi}) &= 1
>    \\end{aligned}
>    $$
>
>    を満たす（したがって$\\varepsilon(\\overline{\\chi}) = \\varepsilon(\\chi)^{-1} = \\overline{\\varepsilon(\\chi)}$）。
> 2. **級数の絶対収束と指標付きテータ反転公式**
>    すべての実数$t > 0$に対して級数$\\theta(t, \\chi)$は絶対収束し、**指標付きテータ反転公式**
>
>    $$
>    \\theta(t, \\chi) = \\frac{\\varepsilon(\\chi)}{t^{\\mathfrak{a} + 1/2}}\\,\\theta\\!\\left(\\frac{1}{t}, \\overline{\\chi}\\right) \\qquad (t > 0)
>    $$
>
>    が成り立つ。
> 3. **$t \\to \\infty$および$t \\to 0+$における指数減衰評価**
>    定数$C_q := 2\\sum_{n=1}^\\infty n\\,e^{-\\pi n^2 / (2q)} < \\infty$とおく。$q > 1$のときは、
>
>    $$
>    \\begin{aligned}
>    \\lvert\\theta(t, \\chi)\\rvert &\\le C_q\\,e^{-\\pi t / (2q)} && (t \\ge 1), \\\\
>    \\lvert\\theta(t, \\chi)\\rvert &\\le \\frac{C_q}{t^{\\mathfrak{a} + 1/2}}\\,e^{-\\pi / (2qt)} && (0 < t \\le 1)
>    \\end{aligned}
>    $$
>
>    が成り立つ（$\\overline{\\chi}$についても同じ上界が成り立つ）。また$q = 1$（$\\theta(t, \\chi_{0, 1}) = \\theta(t)$）のときは、$n = 0$の定数項$1$を除いた差が$0 < \\theta(t) - 1 \\le C_1\\,e^{-\\pi t/2}$（$t \\ge 1$）を満たす。

**証明.** **(1)** <!--ref:gauss-sums-functional-eq#thm-48-1|第{n}章 定理 {n}.1-->[第48章 定理 48.1](./ch48-gauss-sums-and-functional-equation.md#thm-48-1)<!--/ref--> (3)より$\\lvert G(\\chi)\\rvert = \\sqrt{q}$かつ$G(\\chi)G(\\overline{\\chi}) = \\chi(-1)q = (-1)^{\\mathfrak{a}}q$であり、$\\overline{\\chi}$のパリティも同じ$\\mathfrak{a}$であるから、

$$
\\begin{aligned}
\\lvert\\varepsilon(\\chi)\\rvert
&= \\frac{\\lvert i^{-\\mathfrak{a}}\\rvert\\,\\lvert G(\\chi)\\rvert}{\\sqrt{q}} = 1, \\\\
\\varepsilon(\\chi)\\,\\varepsilon(\\overline{\\chi})
&= \\frac{i^{-2\\mathfrak{a}}\\,G(\\chi)G(\\overline{\\chi})}{q} = (-1)^{\\mathfrak{a}}(-1)^{\\mathfrak{a}} = 1
\\end{aligned}
$$

が成り立つ。

**(2)** $t > 0$を固定する。$n = 0$の単項（$q = 1$なら$1$、$q \\ge 2$なら$0$）を除き、$\\lvert n\\rvert \\ge 1$では$n^2 \\ge \\lvert n\\rvert$かつ$\\lvert n^{\\mathfrak{a}}\\rvert \\le \\lvert n\\rvert$ゆえ

$$
\\left\\lvert n^{\\mathfrak{a}}\\,\\chi(n)\\,e^{-\\pi n^2 t / q}\\right\\rvert \\le \\lvert n\\rvert\\,e^{-\\pi \\lvert n\\rvert t / q}
$$

となる。$r := e^{-\\pi t/q} \\in (0, 1)$とすれば$2\\sum_{n=1}^\\infty n r^n < \\infty$なので$\\theta(t, \\chi)$は絶対収束する。

絶対収束のもとで$n = mq + a$（$a \\in \\{1, \\dots, q\\},\\ m \\in \\mathbb{Z}$）と剰余類ごとに分けると、

$$
\\begin{aligned}
\\theta(t, \\chi)
&= \\sum_{a=1}^q \\chi(a) \\sum_{m \\in \\mathbb{Z}} (mq + a)^{\\mathfrak{a}}\\,e^{-\\pi(mq + a)^2 t/q} \\\\
&= q^{\\mathfrak{a}} \\sum_{a=1}^q \\chi(a) \\sum_{m \\in \\mathbb{Z}} h_{qt, \\mathfrak{a}}\\!\\left(m + \\frac{a}{q}\\right)
\\end{aligned}
$$

となる。各$a$の内側和にシフト付きポアソン和公式（<!--ref:poisson-theta#thm-21-2|第{n}章 定理 {n}.2-->[第21章 定理 21.2](./ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref--> (2)）と<!--ref:twisted-theta-functional-eq#lem-49-1|補題 {n}.1-->[補題 49.1](#lem-49-1)<!--/ref-->（$\\alpha = qt$）を適用すると、

$$
\\begin{aligned}
\\sum_{m \\in \\mathbb{Z}} h_{qt, \\mathfrak{a}}\\!\\left(m + \\frac{a}{q}\\right)
&= \\sum_{k \\in \\mathbb{Z}} \\widehat{h_{qt, \\mathfrak{a}}}(k)\\,e\\!\\left(\\frac{ak}{q}\\right) \\\\
&= \\frac{i^{-\\mathfrak{a}}}{(qt)^{\\mathfrak{a} + 1/2}} \\sum_{k \\in \\mathbb{Z}} k^{\\mathfrak{a}}\\,e^{-\\pi k^2/(qt)}\\,e\\!\\left(\\frac{ak}{q}\\right)
\\end{aligned}
$$

を得る（右辺も$k$について絶対収束する）。これを代入し有限和$\\sum_{a=1}^q$と級数を交換して$q^{\\mathfrak{a}}$を約分すると、

$$
\\begin{aligned}
\\theta(t, \\chi)
&= \\frac{i^{-\\mathfrak{a}}}{\\sqrt{q}\\,t^{\\mathfrak{a} + 1/2}} \\sum_{k \\in \\mathbb{Z}} k^{\\mathfrak{a}}\\,\\left(\\sum_{a=1}^q \\chi(a)\\,e\\!\\left(\\frac{ak}{q}\\right)\\right) e^{-\\pi k^2 / (qt)} \\\\
&= \\frac{i^{-\\mathfrak{a}}}{\\sqrt{q}\\,t^{\\mathfrak{a} + 1/2}} \\sum_{k \\in \\mathbb{Z}} k^{\\mathfrak{a}}\\,G(k, \\chi)\\,e^{-\\pi k^2 / (qt)}
\\end{aligned}
$$

となる。$\\chi$は原始指標ゆえ**全整数$k \\in \\mathbb{Z}$**で<!--ref:gauss-sums-functional-eq#thm-48-1|第{n}章 定理 {n}.1-->[第48章 定理 48.1](./ch48-gauss-sums-and-functional-equation.md#thm-48-1)<!--/ref--> (2)の$G(k, \\chi) = \\overline{\\chi(k)}\\,G(\\chi)$が使え、$\\varepsilon(\\chi) = i^{-\\mathfrak{a}}G(\\chi)/\\sqrt{q}$をくくれば

$$
\\begin{aligned}
\\theta(t, \\chi)
&= \\frac{\\varepsilon(\\chi)}{t^{\\mathfrak{a} + 1/2}} \\sum_{k \\in \\mathbb{Z}} k^{\\mathfrak{a}}\\,\\overline{\\chi(k)}\\,e^{-\\pi k^2 / (qt)} \\\\
&= \\frac{\\varepsilon(\\chi)}{t^{\\mathfrak{a} + 1/2}}\\,\\theta\\!\\left(\\frac{1}{t}, \\overline{\\chi}\\right)
\\end{aligned}
$$

となり、非単元項まで含めて一つのテータ級数へまとまる<!--mn:mn-49-1-->。

::: margin mn-49-1 | 非単元項の扱い | 非単元項まで含めて一つのテータ級数へまとまる
$q > 1$のとき、ポアソン和公式の双対側には$\\gcd(k, q) > 1$の$k$（$k = 0$を含む）もすべて現れます。もし$\\chi$が非原始なら<!--ref:gauss-sums-functional-eq#sec-48-1|第{n}章 §{n}.1-->[第48章 §48.1](./ch48-gauss-sums-and-functional-equation.md#sec-48-1)<!--/ref-->で見た通り$G(q/f, \\chi) \\ne 0$が残るため、右辺が$\\theta(1/t, \\overline{\\chi})$単体にまとまりません。これが関数等式をまず原始指標に限って証明する理由です。
:::

**(3)** すべての$t \\ge 1$と$n \\ge 1$に対し

$$
n^2 t - \\frac{1}{2}n^2 - \\frac{1}{2}t = \\frac{1}{2}(n^2 - 1)(t - 1) + \\frac{1}{2}(n^2 t - 1) \\ge 0
$$

ゆえ$n^2 t \\ge \\frac{1}{2}n^2 + \\frac{1}{2}t$である。$q > 1$では$\\theta(t, \\chi) = 2\\sum_{n=1}^\\infty n^{\\mathfrak{a}}\\chi(n)e^{-\\pi n^2 t/q}$ゆえ、$t \\ge 1$で

$$
\\begin{aligned}
\\lvert\\theta(t, \\chi)\\rvert
&\\le 2\\sum_{n=1}^\\infty n\\,e^{-\\pi n^2 / (2q)}\\,e^{-\\pi t / (2q)} \\\\
&= C_q\\,e^{-\\pi t / (2q)}
\\end{aligned}
$$

を得る（$C_q = 2\\sum_{n=1}^\\infty n e^{-\\pi n^2/(2q)} < \\infty$）。

$0 < t \\le 1$では$1/t \\ge 1$ゆえ$\\overline{\\chi}$への上界$\\lvert\\theta(1/t, \\overline{\\chi})\\rvert \\le C_q e^{-\\pi/(2qt)}$を(2)と$\\lvert\\varepsilon(\\chi)\\rvert = 1$に代入して$\\lvert\\theta(t, \\chi)\\rvert \\le C_q t^{-\\mathfrak{a} - 1/2}e^{-\\pi/(2qt)}$を得る。$q = 1$では$\\theta(t) - 1 = 2\\sum_{n=1}^\\infty e^{-\\pi n^2 t}$の各項が正であり同様に$C_1 e^{-\\pi t/2}$で抑えられる。$\\blacksquare$

最後に、根数の因子が$i^{+\\mathfrak{a}}$ではなく$i^{-\\mathfrak{a}}$である点を$\\chi_4$（$q = 4, \\mathfrak{a} = 1, \\overline{\\chi_4} = \\chi_4$）の$t = 1$で確認しよう。$x \\ge 1$上で$f(x) := x\\,e^{-\\pi x^2 / 4}$とおくと

$$
f'(x) = \\left(1 - \\frac{\\pi x^2}{2}\\right)e^{-\\pi x^2 / 4}
$$

であり、$x \\ge 1$では$\\frac{\\pi x^2}{2} \\ge \\frac{\\pi}{2} > 1$ゆえ$f'(x) < 0$、すなわち**$f(x)$は$[1, \\infty)$上で狭義単調減少**である。

絶対収束級数$\\theta(1, \\chi_4) = 2\\sum_{n=1}^\\infty n\\chi_4(n)e^{-\\pi n^2/4}$を交代対$(4m + 1, 4m + 3)$（$m \\in \\mathbb{Z}_{\\ge 0}$）で束ねると、$\\chi_4(4m + 1) = +1,\\ \\chi_4(4m + 3) = -1$より

$$
\\theta(1, \\chi_4) = 2\\sum_{m=0}^\\infty \\bigl(f(4m + 1) - f(4m + 3)\\bigr) > 0
$$

となる。<!--ref:twisted-theta-functional-eq#prop-49-1|命題 {n}.1-->[命題 49.1](#prop-49-1)<!--/ref--> (2)の$t = 1$より$\\theta(1, \\chi_4) = \\varepsilon(\\chi_4)\\theta(1, \\chi_4)$、よって$\\theta(1, \\chi_4) \\ne 0$から$\\varepsilon(\\chi_4) = +1$であり、<!--ref:gauss-sums-functional-eq#sec-48-1|第{n}章 §{n}.1-->[第48章 §48.1](./ch48-gauss-sums-and-functional-equation.md#sec-48-1)<!--/ref-->の$G(\\chi_4) = 2i$に対して$\\varepsilon(\\chi_4) = \\frac{i^{-1}(2i)}{\\sqrt{4}} = +1$が一致する。

---

<a id="sec-49-3"></a>
## §49.3 完備化$L$関数$\\xi(s, \\chi)$の解析接続と関数等式

::: prereq
### 正底の複素べき$a^s$の整関数性 | <!--ref:complex-powers#prop-6-3|第{n}章 §{n}.4 命題 {n}.3-->[第6章 §6.4 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref-->
$a > 0$に対する$s \\mapsto a^s$の整関数性、無零点性、$\\overline{a^{\\overline{s}}} = a^s$。

### 一致の定理とパラメータ付き広義積分の正則性 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-4|§{n}.3 定理 {n}.4-->[§8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->
一致の定理と、コンパクト一様可積分優関数のもとでの積分の正則性。

### ガンマ関数のオイラー積分・極・共役対称性と$1/\\Gamma(s)$の整関数性 | <!--ref:gamma-function#lem-12-1|第{n}章 §{n}.1 補題 {n}.1-->[第12章 §12.1 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->・<!--ref:gamma-function#thm-12-1|定理 {n}.1-->[定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|§{n}.2 定理 {n}.2-->[§12.2 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->
$\\operatorname{Re}(w) > 0$の積分、$\\overline{\\Gamma(\\overline{w})} = \\Gamma(w)$、極$\\mathbb{Z}_{\\le 0}$・無零点性、$1/\\Gamma(w)$の整関数性。

### 無限級数と広義積分の項別積分交換 | <!--ref:improper-integrals-fubini#cor-18-1|第{n}章 §{n}.3 系 {n}.1-->[第18章 §18.3 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->
絶対積分総和有限かつ局所一様収束のもとでの積分と和の交換。

### メリン変換 | <!--ref:mellin#def-22-1|第{n}章 §{n}.1 定義 {n}.1-->[第22章 §22.1 定義 22.1](./ch22-mellin-transform-and-smoothing.md#def-22-1)<!--/ref-->
メリン変換$\\int_0^\\infty f(t)t^{w-1}\\,dt$。

### リーマン第2証明によるテータ積分表示 | <!--ref:riemann-1859#thm-28-1|第{n}章 §{n}.2 定理 {n}.1-->[第28章 §28.2 定理 28.1](./ch28-reading-riemann-1859.md#thm-28-1)<!--/ref-->
$\\theta(t) - 1$のメリン変換による$q = 1$の極分離と対称表示。

### ディリクレ$L$関数の有限因子分解と$\\operatorname{Re}(s) > 0$への接続 | <!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-45-1|§{n}.2 定理 {n}.1-->[§45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->
非原始指標の有限オイラー因子分解と$\\operatorname{Re}(s) > 0$への解析接続。

### 閉半平面$\\operatorname{Re}(s) \\ge 1$における非主指標$L(s, \\chi)$の無零点性 | <!--ref:l1-nonvanishing#thm-46-2|第{n}章 §{n}.4 定理 {n}.2-->[第46章 §46.4 定理 46.2](./ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-2)<!--/ref-->
非主指標に対する$\\operatorname{Re}(s) \\ge 1$での$L(s, \\chi) \\ne 0$。

### 指標付きテータ反転公式と端の指数減衰 | <!--ref:twisted-theta-functional-eq#def-49-1|§{n}.1 定義 {n}.1-->[§49.1 定義 49.1](#def-49-1)<!--/ref-->・<!--ref:twisted-theta-functional-eq#prop-49-1|§{n}.2 命題 {n}.1-->[§49.2 命題 49.1](#prop-49-1)<!--/ref-->
$\\mathfrak{a}$・$\\varepsilon(\\chi)$・$\\theta(t, \\chi)$の反転公式と指数減衰評価。
:::

<!--ref:twisted-theta-functional-eq#prop-49-1|§{n}.2 命題 {n}.1-->[§49.2 命題 49.1](#prop-49-1)<!--/ref-->をメリン変換に通し、$L(s, \\chi)$の全平面接続と関数等式を完成させよう。$\\operatorname{Re}(s) > 1$では$\\operatorname{Re}\\bigl(\\frac{s + \\mathfrak{a}}{2}\\bigr) > \\frac{1}{2} > 0$ゆえ、各$n \\ge 1$に<!--ref:gamma-function#lem-12-1|第{n}章 補題 {n}.1-->[第12章 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->（$u = \\frac{\\pi n^2 t}{q}$）を適用すると$(n^2)^{-(s + \\mathfrak{a})/2} = n^{-s - \\mathfrak{a}}$より

$$
\\begin{aligned}
\\int_0^\\infty n^{\\mathfrak{a}}\\,e^{-\\pi n^2 t / q}\\,t^{(s + \\mathfrak{a})/2 - 1}\\,dt
&= n^{\\mathfrak{a}}\\left(\\frac{q}{\\pi n^2}\\right)^{(s + \\mathfrak{a})/2}\\Gamma\\!\\left(\\frac{s + \\mathfrak{a}}{2}\\right) \\\\
&= \\left(\\frac{q}{\\pi}\\right)^{(s + \\mathfrak{a})/2}\\Gamma\\!\\left(\\frac{s + \\mathfrak{a}}{2}\\right) n^{-s}
\\end{aligned}
$$

を得る。このガンマ因子を$L(s, \\chi)$に掛けたものが完備化$L$関数である。

<a id="def-49-2"></a>
> **定義 49.2（完備化ディリクレ$L$関数$\\xi(s, \\chi)$）**
> 正整数$q \\in \\mathbb{N}$とパリティ$\\mathfrak{a} \\in \\{0, 1\\}$をもつ法$q$の**原始ディリクレ指標**$\\chi \\bmod q$に対して、$\\operatorname{Re}(s) > 1$上で**完備化ディリクレ$L$関数**（completed Dirichlet $L$-function）を
>
> $$
> \\xi(s, \\chi) := \\left(\\frac{q}{\\pi}\\right)^{(s + \\mathfrak{a})/2} \\Gamma\\!\\left(\\frac{s + \\mathfrak{a}}{2}\\right) L(s, \\chi)
> $$
>
> と定める（$q = 1$では$\\xi(s, \\chi_{0, 1}) = \\pi^{-s/2}\\Gamma(s/2)\\zeta(s)$であり、<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->の整関数$\\xi(s)$との間に$\\xi(s) = \\frac{1}{2}s(s - 1)\\xi(s, \\chi_{0, 1})$の関係がある）。

$q > 1$の原始指標では$\\theta(t, \\chi)$の$n = 0$の項が消え、反転後の$\\theta(1/t, \\overline{\\chi})$にも零モード（原点項）が無いことから$\\xi(s, \\chi)$は整関数となり、$q = 1$では定数項$1$を引くことで$\\xi(s, \\chi_{0, 1})$における$s = 0, 1$の単純極が分離される。

<a id="thm-49-1"></a>
> **定理 49.1（原始指標の完備化$L$関数$\\xi(s, \\chi)$の解析接続と関数等式）**
> $q \\in \\mathbb{N}$とし、$\\chi \\bmod q$をパリティ$\\mathfrak{a} \\in \\{0, 1\\}$をもつ**原始ディリクレ指標**とする。
>
> 1. **$q > 1$の原始指標に対する整関数接続・対称形関数等式と共役対称性**
>    $q > 1$のとき、$\\xi(s, \\chi)$および$L(s, \\chi)$はいずれも$\\mathbb{C}$全体上の**整関数**へただ$1$通りに解析接続される。すべての$s \\in \\mathbb{C}$に対して次の積分表示（両積分とも$\\mathbb{C}$上で絶対かつ広義一様収束する）および**対称形関数等式**が成り立つ：
>
>    $$
>    \\begin{aligned}
>    \\xi(s, \\chi)
>    &= \\frac{1}{2}\\int_1^\\infty \\theta(t, \\chi)\\,t^{(s + \\mathfrak{a})/2 - 1}\\,dt \\\\
>    &\\quad + \\frac{\\varepsilon(\\chi)}{2}\\int_1^\\infty \\theta(t, \\overline{\\chi})\\,t^{(1 - s + \\mathfrak{a})/2 - 1}\\,dt, \\\\
>    \\xi(s, \\chi) &= \\varepsilon(\\chi)\\,\\xi(1 - s, \\overline{\\chi}).
>    \\end{aligned}
>    $$
>
>    さらにすべての$s \\in \\mathbb{C}$に対して複素共役対称性$\\overline{L(\\overline{s}, \\chi)} = L(s, \\overline{\\chi})$および$\\overline{\\xi(\\overline{s}, \\chi)} = \\xi(s, \\overline{\\chi})$が成り立つ。
> 2. **$q = 1$（自明指標$\\chi_{0, 1} \\equiv 1$）における極と関数等式**
>    $q = 1$（$\\mathfrak{a} = 0,\\ \\varepsilon(\\chi_{0, 1}) = 1,\\ \\theta(t, \\chi_{0, 1}) = \\theta(t)$）のときは、$n = 0$の定数項$1$を除いたメリン積分$\\xi(s, \\chi_{0, 1}) = \\frac{1}{2}\\int_0^\\infty \\bigl(\\theta(t) - 1\\bigr)t^{s/2 - 1}\\,dt$（$\\operatorname{Re}(s) > 1$で絶対収束）から
>
>    $$
>    \\begin{aligned}
>    \\xi(s, \\chi_{0, 1})
>    &= \\frac{1}{s(s - 1)} \\\\
>    &\\quad + \\frac{1}{2}\\int_1^\\infty \\bigl(\\theta(t) - 1\\bigr)\\bigl(t^{s/2} + t^{(1 - s)/2}\\bigr)\\frac{dt}{t}
>    \\end{aligned}
>    $$
>
>    が得られ、$\\xi(s, \\chi_{0, 1})$は$\\mathbb{C} \\setminus \\{0, 1\\}$上の正則関数（$s = 0$に留数$-1$、$s = 1$に留数$+1$の単純極をもつ有理型関数）へただ$1$通りに解析接続され、すべての$s \\in \\mathbb{C} \\setminus \\{0, 1\\}$で$\\xi(s, \\chi_{0, 1}) = \\xi(1 - s, \\chi_{0, 1})$を満たす。

**証明.** **(1)** $q > 1$、$\\sigma := \\operatorname{Re}(s) > 1$とする。$\\operatorname{Re}\\bigl(\\frac{s + \\mathfrak{a}}{2}\\bigr) > \\frac{1}{2}$のもと、$u_n(t) := n^{\\mathfrak{a}}\\chi(n)e^{-\\pi n^2 t/q}t^{(s + \\mathfrak{a})/2 - 1}$は$(0, \\infty)$上連続で

$$
\\begin{aligned}
\\sum_{n=1}^\\infty \\int_0^\\infty \\lvert u_n(t)\\rvert\\,dt
&\\le \\sum_{n=1}^\\infty \\left(\\frac{q}{\\pi}\\right)^{(\\sigma + \\mathfrak{a})/2}\\Gamma\\!\\left(\\frac{\\sigma + \\mathfrak{a}}{2}\\right) n^{-\\sigma} \\\\
&= \\left(\\frac{q}{\\pi}\\right)^{(\\sigma + \\mathfrak{a})/2}\\Gamma\\!\\left(\\frac{\\sigma + \\mathfrak{a}}{2}\\right)\\zeta(\\sigma) < \\infty
\\end{aligned}
$$

を満たし、有界閉区間$[a, b] \\subset (0, \\infty)$上でも$t^{(\\sigma + \\mathfrak{a})/2 - 1} \\le \\max\\bigl(a^{(\\sigma + \\mathfrak{a})/2 - 1},\\, b^{(\\sigma + \\mathfrak{a})/2 - 1}\\bigr)$ゆえ$\\sum_{n=1}^\\infty \\sup_{t \\in [a, b]}\\lvert u_n(t)\\rvert < \\infty$（局所一様収束）である。<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->で積分と和を交換すれば

$$
\\xi(s, \\chi) = \\frac{1}{2}\\int_0^\\infty \\theta(t, \\chi)\\,t^{(s + \\mathfrak{a})/2 - 1}\\,dt \\qquad (\\operatorname{Re}(s) > 1)
$$

となる。積分を$(0, 1]$と$[1, \\infty)$に分け（<!--ref:twisted-theta-functional-eq#prop-49-1|命題 {n}.1-->[命題 49.1](#prop-49-1)<!--/ref--> (3)）、$(0, 1]$上で同命題(2)の反転公式と$u = 1/t$を用いると

$$
\\begin{aligned}
\\frac{1}{2}\\int_0^1 \\theta(t, \\chi)\\,t^{(s + \\mathfrak{a})/2}\\,\\frac{dt}{t}
&= \\frac{\\varepsilon(\\chi)}{2}\\int_0^1 \\theta\\!\\left(\\frac{1}{t}, \\overline{\\chi}\\right) t^{(s - \\mathfrak{a} - 1)/2}\\,\\frac{dt}{t} \\\\
&= \\frac{\\varepsilon(\\chi)}{2}\\int_1^\\infty \\theta(u, \\overline{\\chi})\\,u^{(1 - s + \\mathfrak{a})/2 - 1}\\,du
\\end{aligned}
$$

となり、$\\operatorname{Re}(s) > 1$上で対称積分表示を得る。

非空コンパクト集合$K \\subset \\mathbb{C}$で$R := \\max_{s \\in K}\\max(\\lvert\\operatorname{Re}(s)\\rvert, \\lvert 1 - \\operatorname{Re}(s)\\rvert)$とおけば、$t \\ge 1$上で<!--ref:twisted-theta-functional-eq#prop-49-1|命題 {n}.1-->[命題 49.1](#prop-49-1)<!--/ref--> (3)より

$$
\\begin{aligned}
\\left\\lvert\\theta(t, \\chi)\\,t^{(s + \\mathfrak{a})/2 - 1}\\right\\rvert
&\\le C_q\\,t^{(R + \\mathfrak{a})/2 - 1}\\,e^{-\\pi t / (2q)}, \\\\
\\left\\lvert\\theta(t, \\overline{\\chi})\\,t^{(1 - s + \\mathfrak{a})/2 - 1}\\right\\rvert
&\\le C_q\\,t^{(R + \\mathfrak{a})/2 - 1}\\,e^{-\\pi t / (2q)}
\\end{aligned}
$$

と一様な可積分優関数で抑えられる。よって<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->から両積分は整関数であり、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）で$\\xi(s, \\chi)$は全平面へ接続され積分表示が全域で成立する。

<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (2)より$\\frac{1}{\\Gamma(w)}$は整関数ゆえ、

$$
L(s, \\chi) = \\left(\\frac{q}{\\pi}\\right)^{-(s + \\mathfrak{a})/2} \\frac{1}{\\Gamma\\bigl((s + \\mathfrak{a})/2\\bigr)}\\,\\xi(s, \\chi)
$$

も整関数へ接続される（$\\operatorname{Re}(s) > 0$で<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 定理 {n}.1-->[第45章 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)と一致）。また$(s, \\chi) \\mapsto (1 - s, \\overline{\\chi})$と$\\varepsilon(\\chi)\\varepsilon(\\overline{\\chi}) = 1$（<!--ref:twisted-theta-functional-eq#prop-49-1|命題 {n}.1-->[命題 49.1](#prop-49-1)<!--/ref--> (1)）から、全$s \\in \\mathbb{C}$で

$$
\\begin{aligned}
\\varepsilon(\\chi)\\,\\xi(1 - s, \\overline{\\chi})
&= \\frac{\\varepsilon(\\chi)}{2}\\int_1^\\infty \\theta(t, \\overline{\\chi})\\,t^{(1 - s + \\mathfrak{a})/2 - 1}\\,dt \\\\
&\\quad + \\frac{1}{2}\\int_1^\\infty \\theta(t, \\chi)\\,t^{(s + \\mathfrak{a})/2 - 1}\\,dt \\\\
&= \\xi(s, \\chi)
\\end{aligned}
$$

が従う。

続いて共役対称性を示す。$\\Gamma$の極$\\mathbb{Z}_{\\le 0}$を避けるため、まず$\\operatorname{Re}(s) > 1$（$\\operatorname{Re}(\\overline{s}) > 1$かつ$\\operatorname{Re}\\bigl(\\frac{s + \\mathfrak{a}}{2}\\bigr) > \\frac{1}{2}$）で考える。<!--ref:complex-powers#prop-6-3|第{n}章 命題 {n}.3-->[第6章 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (3)の$\\overline{a^{\\overline{w}}} = a^w$および<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref--> (3)の$\\overline{\\Gamma(\\overline{w})} = \\Gamma(w)$より、項別共役から$\\operatorname{Re}(s) > 1$上で

$$
\\begin{aligned}
\\overline{L(\\overline{s}, \\chi)} &= \\sum_{n=1}^\\infty \\overline{\\chi(n)}\\,n^{-s} = L(s, \\overline{\\chi}), \\\\
\\overline{\\xi(\\overline{s}, \\chi)} &= \\xi(s, \\overline{\\chi})
\\end{aligned}
$$

が成り立つ。

任意の整関数$f$に対して$f^\\#(s) := \\overline{f(\\overline{s})}$は、$h \\to 0$で

$$
\\frac{f^\\#(s + h) - f^\\#(s)}{h}
= \\overline{\\left(\\frac{f(\\overline{s} + \\overline{h}) - f(\\overline{s})}{\\overline{h}}\\right)}
\\longrightarrow \\overline{f'(\\overline{s})}
$$

ゆえ整関数である。よって一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）により両等式は全平面$\\mathbb{C}$へ延長される。

**(2)** $q = 1$（$\\chi_{0, 1} \\equiv 1$）では$\\mathfrak{a} = 0,\\ G(\\chi_{0, 1}) = 1,\\ \\varepsilon(\\chi_{0, 1}) = 1,\\ \\theta(t, \\chi_{0, 1}) = \\theta(t)$ゆえ$\\xi(s, \\chi_{0, 1}) = \\pi^{-s/2}\\Gamma(s/2)\\zeta(s)$となる。$q > 1$との違いは$\\theta(t)$に$n = 0$の定数項$1$が残る点にあり、$(0, 1]$上の積分に反転公式$\\theta(t) - 1 = t^{-1/2}\\bigl(\\theta(1/t) - 1\\bigr) + t^{-1/2} - 1$を代入したとき、余り項$t^{-1/2} - 1$の積分$\\frac{1}{2}\\int_0^1 (t^{(s - 1)/2 - 1} - t^{s/2 - 1})\\,dt = \\frac{1}{s - 1} - \\frac{1}{s} = \\frac{1}{s(s - 1)}$が極として分離される。これは<!--ref:riemann-1859#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-reading-riemann-1859.md#thm-28-1)<!--/ref--> (1), (2)で調べた関数そのものであり、同定理から主張の積分表示・$s = 0, 1$の単純極（留数$-1, +1$）・$\\mathbb{C} \\setminus \\{0, 1\\}$上の正則接続および$\\xi(s, \\chi_{0, 1}) = \\xi(1 - s, \\chi_{0, 1})$が直ちに従う。$\\blacksquare$

次に、**非原始指標**$\\chi \\bmod q$（導手$f < q$、誘導元$\\chi^* \\bmod f$）を扱う。<!--ref:twisted-theta-functional-eq#thm-49-1|定理 {n}.1-->[定理 49.1](#thm-49-1)<!--/ref-->は直接使えないが、$\\operatorname{Re}(s) > 1$では<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (2)より

$$
L(s, \\chi) = L(s, \\chi^*) \\prod_{\\substack{p \\in \\mathcal{P} \\\\ p \\mid q,\\ p \\nmid f}} \\bigl(1 - \\chi^*(p)p^{-s}\\bigr)
$$

が成り立つ。有限積は整関数であり、零点があれば$p \\nmid f$より$\\lvert\\chi^*(p)p^{-s}\\rvert = p^{-\\operatorname{Re}(s)} = 1$から虚軸$\\operatorname{Re}(s) = 0$上にある（導手$4$を法$8$へ誘導した場合は空積$= 1$）。一致の定理より、$f > 1$なら$L(s, \\chi)$は整関数、$f = 1$（$\\chi_{0, q}$）なら$L(s, \\chi_{0, q}) = \\zeta(s)\\prod_{p \\mid q}(1 - p^{-s})$は$\\mathbb{C} \\setminus \\{1\\}$で正則（$s = 1$に留数$\\frac{\\varphi(q)}{q}$の単純極）となる。

最後に$q > 1$の原始指標$\\chi$の零点配置を見る。<!--ref:l1-nonvanishing#thm-46-2|第{n}章 §{n}.4 定理 {n}.2-->[第46章 §46.4 定理 46.2](./ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-2)<!--/ref--> (3)の$\\operatorname{Re}(s) \\ge 1$における$L(s, \\overline{\\chi}) \\ne 0$と$\\Gamma$の無零点性、および<!--ref:twisted-theta-functional-eq#thm-49-1|定理 {n}.1-->[定理 49.1](#thm-49-1)<!--/ref--> (1)の関数等式から$\\operatorname{Re}(s) \\le 0$でも$\\xi(s, \\chi) \\ne 0$となる。よって$\\operatorname{Re}(s) \\le 0$での$L(s, \\chi)$の零点は$1/\\Gamma\\bigl((s + \\mathfrak{a})/2\\bigr)$に由来する$s = -2m - \\mathfrak{a}$（$m \\in \\mathbb{Z}_{\\ge 0}$）に限られ、非自明零点は臨界帯$0 < \\operatorname{Re}(s) < 1$に収まる。具体的に奇指標$\\chi_4$（$\\mathfrak{a} = 1$）では負の奇数$-1, -3, \\dots$が自明零点で$s = 0$は非零（<!--ex:twisted-theta-functional-eq#exr-49-2|問題 {n}.2-->[問題 49.2](../exercises/ex49.md#exr-49-2)<!--/ex-->で$L(0, \\chi_4) = \\frac{1}{2}$と各零点の重複度$1$を示す）となるのに対し、偶指標$\\chi_5$（$\\mathfrak{a} = 0$）では負の偶数に加えて$s = 0$も単純零点となり、ガンマ因子を補った$\\xi(s, \\chi_{0, 1}) = \\pi^{-s/2}\\Gamma(s/2)\\zeta(s)$が$s = 0, 1$に極$\\frac{1}{s(s - 1)}$をもつ$q = 1$（$\\zeta(s)$自身の極は$s = 1$のみで$\\zeta(0) = -\\frac{1}{2} \\ne 0$）と振る舞いが分かれる。

では、導手$f < q$の非原始指標を含めた一般の$L(s, \\chi)$の零点はどう分類され、非実指標（$\\overline{\\chi} \\ne \\chi$）のように関数等式の相手が異なる関数へ移る場合、臨界帯$0 < \\operatorname{Re}(s) < 1$の零点は臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$に関してどのような対称性を持つのだろうか。この整理と一般化リーマン予想（GRH）の同値条件を次章（<!--ch:dirichlet-grh-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）で確立する。

::: tip ここを覚えておこう（後の章への伏線）：一般化リーマン予想（GRH）とテータリフトへの道
- **次章（<!--ch:dirichlet-grh-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）と<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の役割**
  次章（<!--ch:dirichlet-grh-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）で誘導指標を含む零点配置と非実指標の鏡像対称性を整理してディリクレ$L$関数の**一般化リーマン予想（GRH）**と右半平面無零点条件の同値性を定式化し、続く<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->で<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->の$(1 - \\chi_{-d}(n))$と$n \\equiv 1 \\pmod q$による実重み残差の片側上界へ帰着させます。
- **第XI部および第XIV〜XV部への接続**
  <!--ref:twisted-theta-functional-eq#sec-49-2|§{n}.2-->[§49.2](#sec-49-2)<!--/ref-->（<!--ref:twisted-theta-functional-eq#prop-49-1|命題 {n}.1-->[命題 49.1](#prop-49-1)<!--/ref-->）の指標付きテータ反転を導いたポアソン和公式は、第XI部（<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->）で多変数へ拡張され、格子テータ級数の反転を導きます。この反転が第XIV〜XV部（<!--ch:theta-kernels-seesaw..grh-rh-completion-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）の連鎖テータリフトを支えます。
:::

---

<a id="sec-49-4"></a>
## §49.4 演習問題

---

<a id="col-49-01"></a>
::: info 章末余白コラム：対称の中心$t = 1$で決まる$G(\\chi_{-7}) = +i\\sqrt{7}$の符号と$s = \\frac{1}{2}$
前章（<!--ch:gauss-sums-functional-eq-->[第48章](./ch48-gauss-sums-and-functional-equation.md)<!--/ch-->）の余白コラムでは、奇素数$p \\equiv 3 \\pmod 4$に対して$G(\\chi_p)^2 = -p$から$G(\\chi_p) = \\pm i\\sqrt{p}$の$2$択に絞られても符号決定が難しいことに触れた。ところが、前章<!--ref:gauss-sums-functional-eq#cor-48-1|系 {n}.1-->[系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->の主役である$d = 7$（$\\chi_{-7}(n) = \\left(\\frac{n}{7}\\right)$、パリティ$\\mathfrak{a} = 1$）については、三角関数の具体的な値を計算せずに、本章<!--ref:twisted-theta-functional-eq#prop-49-1|§{n}.2 命題 {n}.1-->[§49.2 命題 49.1](#prop-49-1)<!--/ref--> (2)の**反転中心$t = 1$**を調べるだけで符号を一発で確定できる。

$t = 1,\\ \\overline{\\chi_{-7}} = \\chi_{-7}$より$\\theta(1, \\chi_{-7}) = \\varepsilon(\\chi_{-7})\\theta(1, \\chi_{-7})$が成り立つから、$\\theta(1, \\chi_{-7}) > 0$さえ確かめれば$\\varepsilon(\\chi_{-7}) = +1$、したがって$G(\\chi_{-7}) = i\\sqrt{7}\\,\\varepsilon(\\chi_{-7}) = +i\\sqrt{7}$が決まる。そこで$\\frac{1}{2}\\theta(1, \\chi_{-7}) = \\sum_{n=1}^\\infty n\\chi_{-7}(n)e^{-\\pi n^2/7}$を最初の$2$項と$n \\ge 3$の尾部に分けよう。

1. $n = 1$では$\\pi < \\frac{7}{2}$かつ$x > 0$で$e^{-x} > 1 - x$ゆえ、$e^{-\\pi/7} > 1 - \\frac{\\pi}{7} > \\frac{1}{2}$である。
2. $n = 2$では<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref--> (1)の**$\\chi_{-7}(2) = +1$**より$+2e^{-4\\pi/7} > 0$と正の側に加勢する。
3. $n \\ge 3$（$k := n - 3 \\ge 0$）では$3n^2 - 7(3 + 2k) = 3k^2 + 4k + 6 > 0$と$\\pi > 3$より$\\frac{\\pi n^2}{7} > 3 + 2k$が成り立つ。さらに$e > 1 + 1 + \\frac{1}{2} = \\frac{5}{2}$より$e^3 > \\frac{125}{8} > 15$かつ$e^2 > \\frac{25}{4} > 4$となるため、尾部の絶対値和は

   $$
   \\sum_{n=3}^\\infty n\\lvert\\chi_{-7}(n)\\rvert e^{-\\pi n^2/7}
   < \\frac{1}{15}\\sum_{k=0}^\\infty \\frac{k + 3}{4^k}
   = \\frac{1}{15}\\left(\\frac{4}{9} + 4\\right)
   = \\frac{8}{27}
   $$

   で抑えられる。

したがって$\\frac{1}{2}\\theta(1, \\chi_{-7}) > \\frac{1}{2} - \\frac{8}{27} = \\frac{11}{54} > 0$となり、$\\varepsilon(\\chi_{-7}) = +1$、すなわち$G(\\chi_{-7}) = +i\\sqrt{7}$が初等的に確定する（法$4$で$\\varepsilon(\\chi_4) = +1$を出した本編と同じ機構である）。

また、<!--ref:twisted-theta-functional-eq#thm-49-1|§{n}.3 定理 {n}.1-->[§49.3 定理 49.1](#thm-49-1)<!--/ref--> (1)の関数等式を臨界線上の中心点$s = \\frac{1}{2}$に代入すると、実原始指標では$\\xi(\\frac{1}{2}, \\chi) = \\varepsilon(\\chi)\\xi(\\frac{1}{2}, \\chi)$となる。仮に$\\varepsilon(\\chi) = -1$なら対称性だけで$L(\\frac{1}{2}, \\chi) = 0$が強制されるが、本章で確かめた法$4$の$\\chi_4$と法$7$の$\\chi_{-7}$では$\\varepsilon(\\chi_4) = \\varepsilon(\\chi_{-7}) = +1$であるため対称性からは中心での零点が強制されない（もっとも、これは関数等式が恒等式になって零点を強制しないというだけで、$L(\\frac{1}{2}, \\chi) \\ne 0$の証明ではない。なお一般の実原始指標に対する根数の符号決定は本書では証明せず用いない）。
:::
`,a=`# 第<!--chnum:twisted-theta-functional-eq-->49<!--/chnum-->章 演習問題

<a id="exr-49-1"></a>
### 問題 49.1（計算・証明｜★★☆）
法$q = 5$の最小正原始根$g = 2$（$2^1 \\equiv 2,\\ 2^2 \\equiv 4,\\ 2^3 \\equiv 3,\\ 2^4 \\equiv 1 \\pmod 5$）を用い、<!--ref:gauss-sums-functional-eq#fig-48-01|第{n}章 図 {n}.1-->[第48章 図 48.1](../chapters/ch48-gauss-sums-and-functional-equation.md#fig-48-01)<!--/ref-->と同じく指標番号$j \\in \\{0, 1, 2, 3\\}$を添字として$\\chi_j(2^k) := e(jk/4)$（$\\chi_j(0) := 0$）と定める（$j = 2$の$\\chi_2$が法$5$の二次指標$\\chi_5(a) = \\left(\\frac{a}{5}\\right)$にあたり、根数$\\varepsilon(\\chi)$は<!--ref:twisted-theta-functional-eq#def-49-1|第{n}章 §{n}.1 定義 {n}.1-->[第49章 §49.1 定義 49.1](../chapters/ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-1)<!--/ref-->で定めた）。実二次指標と位数$4$の複素指標のガウス和を計算せよ。

1. 原始実二次指標$\\chi_2 \\bmod 5$（$\\chi_2(1) = \\chi_2(4) = 1,\\ \\chi_2(2) = \\chi_2(3) = -1$）に対して、$G(\\chi_2) = 2\\bigl(\\cos\\frac{2\\pi}{5} - \\cos\\frac{4\\pi}{5}\\bigr)$を示せ。さらに$1 + \\sum_{a=1}^4 e(a/5) = 0$と倍角公式$\\cos\\frac{4\\pi}{5} = 2\\cos^2\\frac{2\\pi}{5} - 1$から$\\cos\\frac{2\\pi}{5}$と$\\cos\\frac{4\\pi}{5}$の値を求め、符号も含めて$G(\\chi_2) = +\\sqrt{5}$および根数$\\varepsilon(\\chi_2) = 1$を決定せよ。
2. $\\chi_1(2) := i$で定まる原始複素奇指標$\\chi_1 \\bmod 5$（$\\chi_1(1) = 1,\\ \\chi_1(2) = i,\\ \\chi_1(4) = -1,\\ \\chi_1(3) = -i$）とその共役指標$\\overline{\\chi_1}$について、$G(\\chi_1)$と$G(\\overline{\\chi_1})$を$\\sin\\frac{2\\pi}{5},\\ \\sin\\frac{4\\pi}{5}$で表し、<!--ref:gauss-sums-functional-eq#thm-48-1|第{n}章 §{n}.1 定理 {n}.1-->[第48章 §48.1 定理 48.1](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-1)<!--/ref--> (3)の$\\lvert G(\\chi_1)\\rvert^2 = 5$・$G(\\chi_1)G(\\overline{\\chi_1}) = -5$および$\\varepsilon(\\chi_1)\\varepsilon(\\overline{\\chi_1}) = 1$を直接検算せよ。さらに**ヤコビ和**$J(\\chi_1, \\chi_1) := \\sum_{a=1}^4 \\chi_1(a)\\chi_1(1 - a)$を計算し、$G(\\chi_1)^2 = J(\\chi_1, \\chi_1)\\,G(\\chi_2)$が成り立つ（したがって複素指標では$G(\\chi_1)^2$が実数にならない）ことを確かめよ。

::: details ヒント
1. 共役対を$2\\cos\\frac{2\\pi}{5},\\ 2\\cos\\frac{4\\pi}{5}$にまとめたうえで、$\\sum_{a=0}^4 e(a/5) = 0$の実部と倍角公式から$\\cos\\frac{2\\pi}{5}$の$2$次方程式を立てて解きます。
2. $G(\\chi_1)$は共役対の差を$2i\\sin$でまとめ、ヤコビ和との関係は$G(\\chi_1)^2$の二重和を$s \\equiv a + b \\pmod 5$で分類して$s = 0$と$s \\ne 0$に分けて調べます。
:::

::: details 解答
1. $e(4/5) = \\overline{e(1/5)}$および$e(3/5) = \\overline{e(2/5)}$より、$e(1/5) + e(4/5) = 2\\cos\\frac{2\\pi}{5}$、$e(2/5) + e(3/5) = 2\\cos\\frac{4\\pi}{5}$である。したがって

   $$
   \\begin{aligned}
   G(\\chi_2)
   &= e\\!\\left(\\frac{1}{5}\\right) + e\\!\\left(\\frac{4}{5}\\right) - e\\!\\left(\\frac{2}{5}\\right) - e\\!\\left(\\frac{3}{5}\\right) \\\\
   &= 2\\left(\\cos\\frac{2\\pi}{5} - \\cos\\frac{4\\pi}{5}\\right)
   \\end{aligned}
   $$

   となる。また<!--ref:gauss-sums-functional-eq#lem-48-1|第{n}章 補題 {n}.1-->[第48章 補題 48.1](../chapters/ch48-gauss-sums-and-functional-equation.md#lem-48-1)<!--/ref-->（$q = 5, m = 1$）より$1 + \\sum_{a=1}^4 e(a/5) = 0$であるから、実部をとって

   $$
   1 + 2\\cos\\frac{2\\pi}{5} + 2\\cos\\frac{4\\pi}{5} = 0
   $$

   すなわち$\\cos\\frac{2\\pi}{5} + \\cos\\frac{4\\pi}{5} = -\\frac{1}{2}$を得る。ここに倍角公式$\\cos\\frac{4\\pi}{5} = 2\\cos^2\\frac{2\\pi}{5} - 1$を代入すると、

   $$
   4\\cos^2\\frac{2\\pi}{5} + 2\\cos\\frac{2\\pi}{5} - 1 = 0
   $$

   となる。$0 < \\frac{2\\pi}{5} < \\frac{\\pi}{2} < \\frac{4\\pi}{5} < \\pi$より$\\cos\\frac{2\\pi}{5} > 0 > \\cos\\frac{4\\pi}{5}$であるから、$2$次方程式の正の解をとって

   $$
   \\begin{aligned}
   \\cos\\frac{2\\pi}{5} &= \\frac{-1 + \\sqrt{5}}{4}, \\\\
   \\cos\\frac{4\\pi}{5} &= -\\frac{1}{2} - \\cos\\frac{2\\pi}{5} = \\frac{-1 - \\sqrt{5}}{4}
   \\end{aligned}
   $$

   が定まる。よって

   $$
   G(\\chi_2) = 2\\left(\\frac{-1 + \\sqrt{5}}{4} - \\frac{-1 - \\sqrt{5}}{4}\\right) = +\\sqrt{5}
   $$

   となり、$\\chi_2(-1) = 1$（パリティ$\\mathfrak{a} = 0$）より根数は$\\varepsilon(\\chi_2) = \\frac{i^0 G(\\chi_2)}{\\sqrt{5}} = 1$である。

2. $e(1/5) - e(4/5) = 2i\\sin\\frac{2\\pi}{5},\\ e(2/5) - e(3/5) = 2i\\sin\\frac{4\\pi}{5}$を用いると、

   $$
   \\begin{aligned}
   G(\\chi_1)
   &= \\Bigl(e\\!\\left(\\frac{1}{5}\\right) - e\\!\\left(\\frac{4}{5}\\right)\\Bigr) + i\\Bigl(e\\!\\left(\\frac{2}{5}\\right) - e\\!\\left(\\frac{3}{5}\\right)\\Bigr) \\\\
   &= -2\\sin\\frac{4\\pi}{5} + 2i\\sin\\frac{2\\pi}{5}
   \\end{aligned}
   $$

   となり、$\\chi_1(-1) = -1$（パリティ$\\mathfrak{a} = 1$）と<!--ref:gauss-sums-functional-eq#thm-48-1|第{n}章 定理 {n}.1-->[第48章 定理 48.1](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-1)<!--/ref--> (1)より

   $$
   G(\\overline{\\chi_1}) = -\\overline{G(\\chi_1)} = 2\\sin\\frac{4\\pi}{5} + 2i\\sin\\frac{2\\pi}{5}
   $$

   が得られる。ここで(1)の値から

   $$
   \\begin{aligned}
   \\cos^2\\frac{2\\pi}{5} + \\cos^2\\frac{4\\pi}{5}
   &= \\frac{6 - 2\\sqrt{5}}{16} + \\frac{6 + 2\\sqrt{5}}{16} \\\\
   &= \\frac{3}{4}
   \\end{aligned}
   $$

   であるから、

   $$
   \\begin{aligned}
   \\lvert G(\\chi_1)\\rvert^2
   &= 4\\left(\\sin^2\\frac{4\\pi}{5} + \\sin^2\\frac{2\\pi}{5}\\right) \\\\
   &= 4\\left(2 - \\frac{3}{4}\\right) \\\\
   &= 5
   \\end{aligned}
   $$

   が直接確かめられる。さらに$G(\\chi_1)G(\\overline{\\chi_1}) = -\\lvert G(\\chi_1)\\rvert^2 = -5$であり、$\\varepsilon(\\chi_1) = \\frac{-i G(\\chi_1)}{\\sqrt{5}}$、$\\varepsilon(\\overline{\\chi_1}) = \\frac{-i G(\\overline{\\chi_1})}{\\sqrt{5}}$より

   $$
   \\varepsilon(\\chi_1)\\,\\varepsilon(\\overline{\\chi_1}) = \\frac{i^{-2}(-5)}{5} = (-1)(-1) = 1
   $$

   も成り立つ。

   次にヤコビ和を計算する。$\\chi_1(0) = 0$より$a = 2, 3, 4$が残り（$1 - 2 \\equiv 4,\\ 1 - 3 \\equiv 3,\\ 1 - 4 \\equiv 2 \\pmod 5$）、

   $$
   \\begin{aligned}
   J(\\chi_1, \\chi_1)
   &= \\chi_1(2)\\chi_1(4) + \\chi_1(3)\\chi_1(3) + \\chi_1(4)\\chi_1(2) \\\\
   &= i(-1) + (-i)(-i) + (-1)i \\\\
   &= -1 - 2i
   \\end{aligned}
   $$

   である。一方、$G(\\chi_1)^2$を直接展開して和を$s \\equiv a + b \\pmod 5$で分類すると、

   $$
   G(\\chi_1)^2 = \\sum_{s=0}^4 e\\!\\left(\\frac{s}{5}\\right)\\sum_{a=1}^4 \\chi_1(a)\\chi_1(s - a)
   $$

   となる。$s = 0$の内側の和は$\\sum_{a=1}^4 \\chi_1(a)\\chi_1(-a) = -\\sum_{a=1}^4 \\chi_1^2(a) = 0$（$\\chi_1^2 = \\chi_2 \\ne \\chi_0$と第1直交関係）であり、$s \\in \\{1, 2, 3, 4\\}$では$a \\equiv s a' \\pmod 5$と置換すると$\\chi_1(a)\\chi_1(s - a) = \\chi_1(s)^2\\chi_1(a')\\chi_1(1 - a') = \\chi_2(s)\\chi_1(a')\\chi_1(1 - a')$となるため、

   $$
   \\begin{aligned}
   G(\\chi_1)^2
   &= \\sum_{s=1}^4 \\chi_2(s)\\,e\\!\\left(\\frac{s}{5}\\right) J(\\chi_1, \\chi_1) \\\\
   &= J(\\chi_1, \\chi_1)\\,G(\\chi_2) \\\\
   &= (-1 - 2i)\\sqrt{5} \\notin \\mathbb{R}
   \\end{aligned}
   $$

   が得られる。$\\blacksquare$
:::

---

<a id="exr-49-2"></a>
### 問題 49.2（証明・計算｜★★★）
<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 §{n}.3 定理 {n}.1-->[第49章 §49.3 定理 49.1](../chapters/ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->（原始指標の関数等式）を用いて、奇指標の$s = 0$での特殊値と、一般の原始指標における自明な零点の位置および重複度を求めよ。

1. 法$q = 4$の原始奇指標$\\chi_4$（$\\mathfrak{a} = 1$）に対して、定理 49.1 (1)の関数等式$\\xi(0, \\chi_4) = \\varepsilon(\\chi_4)\\xi(1, \\chi_4)$、<!--ref:gamma-function#thm-12-3|第{n}章 §{n}.3 定理 {n}.3-->[第12章 §12.3 定理 12.3](../chapters/ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref--> (2)（$\\Gamma(1/2) = \\sqrt{\\pi}$）、および<!--ex:dirichlet-l-continuation#exr-45-1|第{n}章 問題 {n}.1-->[第45章 問題 45.1](./ex45.md#exr-45-1)<!--/ex--> (1)（$L(1, \\chi_4) = \\frac{\\pi}{4}$）を用いて$L(0, \\chi_4) = \\frac{1}{2}$を求めよ。さらに<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)の積分表示$L(s, \\chi_4) = s\\int_1^\\infty A_{\\chi_4}(x)x^{-s-1}\\,dx$（$\\operatorname{Re}(s) > 0$）で$s \\to 0+$の極限をとることにより、同じ値$L(0, \\chi_4) = \\frac{1}{2}$が直接得られることを確かめよ。
2. $q > 1$の任意の原始ディリクレ指標$\\chi \\bmod q$（パリティ$\\mathfrak{a} \\in \\{0, 1\\}$）に対して、定理 49.1 (1)、<!--ref:l1-nonvanishing#thm-46-2|第{n}章 §{n}.4 定理 {n}.2-->[第46章 §46.4 定理 46.2](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-2)<!--/ref-->（$\\operatorname{Re}(s) \\ge 1$における非主指標の無零点性）、および$\\Gamma$関数の極・留数・無零点性（<!--ref:gamma-function#thm-12-1|第{n}章 §{n}.1 定理 {n}.1-->[第12章 §12.1 定理 12.1](../chapters/ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|§{n}.2 定理 {n}.2-->[§12.2 定理 12.2](../chapters/ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）を用いて、閉半平面$\\operatorname{Re}(s) \\le 0$における$L(s, \\chi)$の零点集合がちょうど

   $$
   \\bigl\\{-2m - \\mathfrak{a} : m \\in \\mathbb{Z}_{\\ge 0}\\bigr\\}
   $$

   に一致し、かつこれらの各零点が重複度$1$の**単純零点**であることを証明せよ（とくに$s = 0$が偶指標$\\mathfrak{a} = 0$では単純零点、奇指標$\\mathfrak{a} = 1$では非零となる理由を明記せよ）。

::: details ヒント
1. 直接計算では$[1, \\infty)$上で$A_{\\chi_4}(x) = \\frac{1}{2} + B(x)$と分け、周期$[1 + 4m, 5 + 4m]$上で積分が$0$になることから原始関数$I(x) = \\int_1^x B(u)\\,du$の有界性を確かめ、区間を整数点で分割して部分積分します。
2. $\\operatorname{Re}(s) \\le 0$のとき$\\operatorname{Re}(1 - s) \\ge 1$と関数等式から$\\xi(s, \\chi) \\ne 0$が従うため、整関数表示の零点は$1/\\Gamma((s + \\mathfrak{a})/2)$のみから生じます。
:::

::: details 解答
1. $\\chi_4$は導手$q = 4$の原始奇指標（$\\mathfrak{a} = 1$）かつ実指標（$\\overline{\\chi_4} = \\chi_4$）であり、$G(\\chi_4) = 2i$より$\\varepsilon(\\chi_4) = \\frac{i^{-1}(2i)}{\\sqrt{4}} = 1$である。<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](../chapters/ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref--> (1)の関数等式に$s = 0$を代入すると$\\xi(0, \\chi_4) = \\xi(1, \\chi_4)$であり、定義式を書き下せば

   $$
   \\left(\\frac{4}{\\pi}\\right)^{1/2}\\Gamma\\!\\left(\\frac{1}{2}\\right)L(0, \\chi_4)
   = \\left(\\frac{4}{\\pi}\\right)^{1}\\Gamma(1)\\,L(1, \\chi_4)
   $$

   となる。$\\Gamma(1) = 1$、<!--ref:gamma-function#thm-12-3|第{n}章 定理 {n}.3-->[第12章 定理 12.3](../chapters/ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref--> (2)より$\\Gamma(1/2) = \\sqrt{\\pi}$、および<!--ex:dirichlet-l-continuation#exr-45-1|第{n}章 問題 {n}.1-->[第45章 問題 45.1](./ex45.md#exr-45-1)<!--/ex--> (1)より$L(1, \\chi_4) = \\frac{\\pi}{4}$を代入すると、

   $$
   2 L(0, \\chi_4) = \\frac{4}{\\pi}\\cdot 1\\cdot\\frac{\\pi}{4} = 1
   $$

   すなわち$L(0, \\chi_4) = \\frac{1}{2}$が得られる。

   次に積分表示からの直接計算を行う。整数$n \\ge 1$に対する累積和$A_{\\chi_4}(n) = \\sum_{k=1}^n \\chi_4(k)$は周期$4$の列$(1, 1, 0, 0, 1, 1, 0, 0, \\dots)$をとるから、$[1, \\infty)$上の階段関数として、各$m \\in \\mathbb{Z}_{\\ge 0}$の周期区間$[1 + 4m,\\, 5 + 4m)$上で

   $$
   A_{\\chi_4}(u) = \\begin{cases} 1 & (1 + 4m \\le u < 3 + 4m), \\\\ 0 & (3 + 4m \\le u < 5 + 4m) \\end{cases}
   $$

   となる。そこで$[1, \\infty)$上で$B(u) := A_{\\chi_4}(u) - \\frac{1}{2}$とおくと、$B(u)$は$[1 + 4m, 3 + 4m)$で$+\\frac{1}{2}$、$[3 + 4m, 5 + 4m)$で$-\\frac{1}{2}$をとるため、各$m \\in \\mathbb{Z}_{\\ge 0}$で周期積分が

   $$
   \\int_{1 + 4m}^{5 + 4m} B(u)\\,du = \\frac{1}{2}\\cdot 2 + \\left(-\\frac{1}{2}\\right)\\cdot 2 = 0
   $$

   と打ち消し合う。よって連続な積分関数$I(x) := \\int_1^x B(u)\\,du$（$x \\ge 1$）を定めると、任意の$x \\ge 1$を$x = 1 + 4m + r$（$m \\in \\mathbb{Z}_{\\ge 0},\\ 0 \\le r < 4$）と表したとき$\\int_1^{1+4m} B(u)\\,du = 0$から$I(x) = \\int_{1+4m}^{1+4m+r} B(u)\\,du$となり、すべての$x \\ge 1$で$0 \\le I(x) \\le 1$と一様に有界である（$I(1) = 0$）。

   また$B$は整数点でのみ跳ぶ階段関数ゆえ、$I$は$[1, \\infty)$全体で連続であり、各開区間$(n, n + 1)$（$n \\in \\mathbb{N}$）上で$I'(u) = B(u)$を満たす区分的$C^1$級関数である。任意の実数$R > 1$（$N := \\lfloor R\\rfloor \\ge 1$）に対し区間$[1, R]$を整数点$1 < 2 < \\cdots < N \\le R$で分割し、各小区間上で通常の部分積分を行って足し合わせると、$I(u)$の連続性により内点の境界項が望遠鏡和としてすべて相殺し、

   $$
   \\begin{aligned}
   \\int_1^R \\frac{B(u)}{u^{s + 1}}\\,du
   &= \\sum_{n=1}^{N-1} \\int_n^{n+1} \\frac{I'(u)}{u^{s + 1}}\\,du + \\int_N^R \\frac{I'(u)}{u^{s + 1}}\\,du \\\\
   &= \\frac{I(R)}{R^{s + 1}} + (s + 1)\\int_1^R \\frac{I(u)}{u^{s + 2}}\\,du
   \\end{aligned}
   $$

   が成り立つ。実数$s > 0$では$0 \\le I(R) \\le 1$より$R \\to \\infty$で境界項が$0$へ収束し、<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 定理 {n}.1-->[第45章 定理 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)の積分表示（$s\\int_1^\\infty \\frac{1}{2}u^{-s-1}\\,du = \\frac{1}{2}$）より

   $$
   L(s, \\chi_4) = \\frac{1}{2} + s(s + 1)\\int_1^\\infty \\frac{I(u)}{u^{s + 2}}\\,du \\qquad (s > 0)
   $$

   となる。残余項は

   $$
   \\begin{aligned}
   \\left\\lvert s(s + 1)\\int_1^\\infty \\frac{I(u)}{u^{s + 2}}\\,du\\right\\rvert
   &\\le s(s + 1)\\int_1^\\infty \\frac{du}{u^{s + 2}} \\\\
   &= s \\xrightarrow{s \\to 0+} 0
   \\end{aligned}
   $$

   を満たし、$L(s, \\chi_4)$は$s = 0$で連続（整関数）であるため、$L(0, \\chi_4) = \\lim_{s \\to 0+} L(s, \\chi_4) = \\frac{1}{2}$となり関数等式から求めた値と一致する。

2. $q > 1$の原始指標$\\chi \\bmod q$（パリティ$\\mathfrak{a} \\in \\{0, 1\\}$）は非主指標であり、<!--ref:gauss-sums-functional-eq#thm-48-1|第{n}章 定理 {n}.1-->[第48章 定理 48.1](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-1)<!--/ref--> (3)より共役$\\overline{\\chi} \\bmod q$も法$q$の原始指標（ゆえに非主指標）である。

   <!--ref:l1-nonvanishing#thm-46-2|第{n}章 §{n}.4 定理 {n}.2-->[第46章 §46.4 定理 46.2](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-2)<!--/ref--> (3)より$\\operatorname{Re}(w) \\ge 1$上で$L(w, \\overline{\\chi}) \\ne 0$であり、<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](../chapters/ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (2)より$\\Gamma$は零点をもたず$\\operatorname{Re}\\bigl(\\frac{w + \\mathfrak{a}}{2}\\bigr) \\ge \\frac{1}{2} > 0$ゆえ極にも当たらない。よって$\\operatorname{Re}(w) \\ge 1$上で$\\xi(w, \\overline{\\chi}) \\ne 0$である。

   いま$\\operatorname{Re}(s) \\le 0$を任意にとると$\\operatorname{Re}(1 - s) \\ge 1$であるから、<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](../chapters/ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref--> (1)の関数等式$\\xi(s, \\chi) = \\varepsilon(\\chi)\\,\\xi(1 - s, \\overline{\\chi})$と$\\lvert\\varepsilon(\\chi)\\rvert = 1 \\ne 0$から、閉半平面$\\operatorname{Re}(s) \\le 0$の**すべての点$s$で$\\xi(s, \\chi) \\ne 0$**が成り立つ。

   他方、全平面$\\mathbb{C}$上の整関数表示

   $$
   L(s, \\chi) = \\left(\\frac{q}{\\pi}\\right)^{-(s + \\mathfrak{a})/2} \\frac{1}{\\Gamma\\bigl((s + \\mathfrak{a})/2\\bigr)}\\,\\xi(s, \\chi)
   $$

   において、$(q/\\pi)^{-(s + \\mathfrak{a})/2}$は$\\mathbb{C}$上非零であり、$\\xi(s, \\chi)$は$\\operatorname{Re}(s) \\le 0$上非零（かつ正則）である。<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](../chapters/ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (2)により、整関数$\\frac{1}{\\Gamma(z)}$の零点は非正整数$z = -m$（$m \\in \\mathbb{Z}_{\\ge 0}$）に限られ、各$-m$で導関数が$(-1)^m m! \\ne 0$となる重複度$1$の単純零点である。

   合成$z(s) := \\frac{s + \\mathfrak{a}}{2}$は$z'(s) = \\frac{1}{2} \\ne 0$ゆえ、$\\operatorname{Re}(s) \\le 0$における$L(s, \\chi) = 0$の解は$\\frac{s + \\mathfrak{a}}{2} = -m$（$m \\in \\mathbb{Z}_{\\ge 0}$）、すなわち

   $$
   s = -2m - \\mathfrak{a} \\qquad (m \\in \\mathbb{Z}_{\\ge 0})
   $$

   に限られる（すべて$-2m - \\mathfrak{a} \\le 0$ゆえ$\\operatorname{Re}(s) \\le 0$に属する）。さらに$s_m := -2m - \\mathfrak{a}$で導関数を計算すると、積の微分法則より

   $$
   L'(s_m, \\chi) = \\left(\\frac{q}{\\pi}\\right)^m \\cdot \\frac{(-1)^m m!}{2}\\,\\xi(s_m, \\chi) \\ne 0
   $$

   となるため、各$s_m$は重複度$1$の**単純零点**である。

   ここで点$s = 0$を別途検討しよう。偶指標（$\\mathfrak{a} = 0$）では$z(0) = 0$（上の列の$m = 0$の点）となって$\\Gamma(s/2)$の$s = 0$における単純極を打ち消すため、$L(0, \\chi) = 0$は単純零点になる。これに対し奇指標（$\\mathfrak{a} = 1$）では上の列は$\\{-1, -3, -5, \\dots\\}$（$m = 0$は$s = -1$）であって$s = 0$を含まず、$z(0) = \\frac{1}{2} \\notin \\mathbb{Z}_{\\le 0}$より$\\Gamma(1/2) = \\sqrt{\\pi} \\ne 0$かつ$\\xi(0, \\chi) \\ne 0$であるため、$L(0, \\chi) \\ne 0$となる（(1)の$L(0, \\chi_4) = \\frac{1}{2}$はその実例である）。$\\blacksquare$
:::
`,$={};export{$ as figures,a as rawExerciseMarkdown,n as rawMarkdown};
