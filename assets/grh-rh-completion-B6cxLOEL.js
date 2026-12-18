const e=`# 第<!--chnum:grh-rh-completion-->81<!--/chnum-->章 二尺度補間からディリクレGRHとリーマン予想へ——片側帰着の完結

<!--ref:main-inequality#thm-80-2|第{n}章 定理 {n}.2-->[第80章 定理 80.2](./ch80-main-inequality-and-completion.md#thm-80-2)<!--/ref-->の式\`(80.3)\`で到達したのは、十分大きな自然数$x \\ge X_0'$に対する単一法$q_0$の残差上界

$$
R_{q_0}(x) \\le \\frac{\\varphi(q_0)(\\log b)^6}{m} + \\lvert R_{q_0}(x_1)\\rvert + (\\log b)\\lvert R_1(x_1)\\rvert
$$

であった。第1項は分母に$m \\ge \\sqrt{x}$をもつものの分子に$(\\log b)^6$（$\\log b \\le 2x^\\varepsilon$）があるため、厳密な$O(x^{-1/2})$ではなく$64\\varphi(q_0)x^{-1/2 + 6\\varepsilon} = O_{q_0}(x^{-1/2 + 6\\varepsilon})$にとどまるが、許容される正の$\\varepsilon \\in (0, \\frac{1}{100})$を小さく選べば第1項の指数$-\\frac{1}{2} + 6\\varepsilon$を$-\\frac{1}{2}$にいくらでも近づけられる。一方、<!--ref:quadratic-twist-reduction#sec-51-4|第{n}章 §{n}.4-->[第51章 §51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->（<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->）が求める条件は「各素数$d \\equiv d_0 \\pmod{q_0}$ごとに、ある閾値$X_d$以上の**すべての実数$u \\ge X_d$**について$R_{q_0}(u) \\le u^{\\beta - 1}$」という、余計な補助項も前置定数も持たない片側評価である。

まだ越えるべき壁は3つ残っている。

第1に、GRHを先取りして循環論法に陥ることなく、第2尺度$x_1 = \\lfloor\\exp(x^{\\varepsilon/6})\\rfloor$を伴う$\\lvert R_{q_0}(x_1)\\rvert$と$(\\log b)\\lvert R_1(x_1)\\rvert$をどう消すのか。

第2に、許容データが存在する離散の自然数$x$からすべての実数$u \\ge X_d$へどう補間し、$\\beta \\in (\\frac{1}{2}, 1)$の余裕を使って定数$1$の上界$u^{\\beta - 1}$へ収めるのか。

第3に、補助法$q_0 = 18480 q'$の帰着を任意の対象法$q'$（とくに$q' = 1$の$\\zeta(s)$）へ引き戻すとき、有限オイラー因子が邪魔をせず、<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->の素数誤差の問いまでどう帰還するのか。

本章は<!--ref:grh-rh-completion#sec-81-1|§{n}.1-->[§81.1](#sec-81-1)<!--/ref-->〜<!--ref:grh-rh-completion#sec-81-3|§{n}.3-->[§81.3](#sec-81-3)<!--/ref-->でこれらを順に解き、ディリクレGRHとリーマン予想への帰着を完結させる。

---

<a id="sec-81-1"></a>
## §81.1 無条件の対数冪評価と実数への補間

::: prereq
### 二次ひねり残差$R_q(u)$と帰着すべき実数評価 | <!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#sec-51-4|§{n}.4-->[§51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->
$u \\ge 1$における残差$R_q(u)$と重み$\\lambda_q(\\nu)$の定義、および固定した$(q', \\beta)$・各素数$d \\equiv d_0 \\pmod{q_0}$ごとの全実数$u \\ge X_d$にわたる目標$R_{q_0}(u) \\le u^{\\beta - 1}$。

### 許容データの尺度条件と存在 | <!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](./ch69-admissible-data-and-scale-parameters.md#prop-69-1)<!--/ref-->・<!--ref:admissible-data-scales#thm-69-1|定理 {n}.1-->[定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->
自然数$x$に対する許容データの存在と、$x_1 = \\lfloor\\exp(x^{\\varepsilon/6})\\rfloor$および$m \\ge \\sqrt{x},\\ \\log b \\le 2x^\\varepsilon$の条件。

### 主項の非負性と単一残差$R_{q_0}(x)$の二尺度上界 | <!--ref:main-inequality#lem-80-1|第{n}章 補題 {n}.1-->[第80章 補題 80.1](./ch80-main-inequality-and-completion.md#lem-80-1)<!--/ref-->・<!--ref:main-inequality#thm-80-2|定理 {n}.2-->[定理 80.2](./ch80-main-inequality-and-completion.md#thm-80-2)<!--/ref-->
$(\\log x_1)^2 = o(\\log b)$に基づく$h_{\\mathrm{main}} \\ge 0$と、閾値$X_0'$以上の自然数$x \\ge X_0'$に対する上界$R_{q_0}(x) \\le \\frac{\\varphi(q_0)(\\log b)^6}{m} + \\lvert R_{q_0}(x_1)\\rvert + (\\log b)\\lvert R_1(x_1)\\rvert$。
:::

### 無条件評価の出所と循環論法の回避

ここで循環論法を避けるための境界線を引いておく必要がある。最終目標は$R_{q_0}(u)$の冪型の片側上界$u^{\\beta - 1}$（$\\beta \\in (\\frac{1}{2}, 1)$）からGRHを導くことであるから、補助尺度の誤差項$\\lvert R_{q_0}(x_1)\\rvert$や$\\lvert R_1(x_1)\\rvert$を抑える際に、GRHを仮定した冪誤差評価（後の第XVII部・<!--ch:unconditional-consequences-->[第87章](./ch87-consequences-for-primes.md)<!--/ch-->で導く結果）を使ってはならない。他方で、$\\zeta(s)$単体の無条件素数定理（<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->）だけでは、指標ひねり$\\chi_{-d}$と合同条件$n \\equiv 1 \\pmod q$を同時に含む$R_q(u)$の評価を直接は供給しない。

使えるのは、ディリクレ$L$関数に対するGRHを仮定しない無条件の評価である。サーナウ[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26)）では、一般の奇素数$d$（ルジャンドル記号$\\left(\\frac{n}{d}\\right)$を用いる）、$\\gcd(q, d) = 1$なる固定法$q \\in \\mathbb{N}$、および任意の自然数$B \\in \\mathbb{N}$に対し、$q, d, B$に依存する閾値$U_0$以上のすべての実数$u$で

$$
\\lvert R_q(u)\\rvert \\le \\frac{1}{(\\log u)^B}
$$

が成り立つことを宣言\`New.eventually_abs_primeRemainder_le\`として証明している。これはディリクレ$L$関数に対する無条件の定量的な無零点領域と対数微分の上界を用い、ラプラス変換へのタウバー型定理から導かれる古典解析の無条件結果である。本書ではこの無条件の対数任意冪評価を外部結果として用い、<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->の設定に合わせて素数$d \\equiv 7 \\pmod 8$（$\\gcd(q_0, d) = \\gcd(1, d) = 1$）の下で$q = q_0$と$q = 1$の双方（$u = x_1,\\ B = \\lceil 24/\\varepsilon\\rceil$）へ適用する。

### なぜ対数の任意冪だけで$x^{-2}$が得られるのか——$x_1$の項と$\\sqrt{x}$

対数の任意冪$(\\log u)^{-B}$は、$u$そのものの冪に比べれば遥かに弱い減衰にすぎない。2つの尺度を直接比べてみよう。もし第2尺度として多項式尺度$u = x^{100}$をとったならば$\\log u = 100\\log x$であるから、$(\\log u)^{-B} = (100\\log x)^{-B}$はどんな固定指数$B \\in \\mathbb{N}$を選んでも任意の負冪$x^{-\\delta}$（$\\delta > 0$）より遅くしか減らず、目的の$x^{-1/2 + 6\\varepsilon}$には到底届かない（一般の多項式尺度$u = x^A$での失敗は<!--ex:grh-rh-completion#exr-81-1|問題 {n}.1-->[問題 81.1](../exercises/ex81.md#exr-81-1)<!--/ex--> (1)で確かめる）。

これに対し第2尺度$x_1 = \\lfloor\\exp(x^{\\varepsilon/6})\\rfloor$を選べば、対数$\\log x_1$が$x$の正の冪$x^{\\varepsilon/12}$以上になるため、自然数$B := \\lceil 24/\\varepsilon\\rceil$を1つ選ぶだけで$\\lvert R_{q_0}(x_1)\\rvert$と$\\lvert R_1(x_1)\\rvert$の双方が$x^{-2}$以下へ落ちる。しかもこの同じ$x_1$は対数の2乗$(\\log x_1)^2 \\le x^{\\varepsilon/3} = o(\\log b)$を満たしていたおかげで、すでに<!--ref:main-inequality#lem-80-1|第{n}章 補題 {n}.1-->[第80章 補題 80.1](./ch80-main-inequality-and-completion.md#lem-80-1)<!--/ref-->において主項の非負性$h_{\\mathrm{main}} \\ge 0$も崩さずに支えていた。この2つの役割の両立を命題として確立しよう（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の宣言\`New.eventually_primeRemainder_natCast_le\`に対応する）。

<a id="prop-81-1"></a>
> **命題 81.1（十分大きな自然数$x$における残差$R_{q_0}(x)$の冪上界）**
> $18480 \\mid q_0$なる正整数$q_0$、素数$d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}$、および$0 < \\varepsilon < \\frac{1}{100}$を固定する。このとき、$(q_0, d, \\varepsilon)$に依存する閾値$X_1 = X_1(q_0, d, \\varepsilon) \\in \\mathbb{N}$が存在して、すべての自然数$x \\ge X_1$に対して
>
> $$
> R_{q_0}(x) \\le \\bigl(64\\varphi(q_0) + 3\\bigr)x^{-1/2 + 6\\varepsilon}
> \\tag{81.1}
> $$
>
> が成り立つ。

**証明.**
まず床関数を含む$x_1 = \\lfloor\\exp(x^{\\varepsilon/6})\\rfloor$の下界を確認する。$x \\ge 2^{12/\\varepsilon}$のとき$x^{\\varepsilon/12} \\ge 2$であるから、$x^{\\varepsilon/6} = (x^{\\varepsilon/12})^2 \\ge 2x^{\\varepsilon/12} \\ge 4 > 2\\log 2$が成り立ち、$\\exp(x^{\\varepsilon/6}) \\ge e^4 > 2$および$\\frac{1}{2}x^{\\varepsilon/6} \\ge x^{\\varepsilon/12}$を得る。任意の実数$t \\ge 2$に対し$\\lfloor t\\rfloor > t - 1 \\ge \\frac{t}{2}$であるから、$x \\ge 2^{12/\\varepsilon}$では

$$
\\begin{aligned}
x_1 = \\bigl\\lfloor\\exp(x^{\\varepsilon/6})\\bigr\\rfloor
&\\ge \\frac{1}{2}\\exp(x^{\\varepsilon/6}) \\\\
&= \\exp(x^{\\varepsilon/6} - \\log 2) \\\\
&\\ge \\exp\\!\\left(\\frac{1}{2}x^{\\varepsilon/6}\\right) \\ge \\exp(x^{\\varepsilon/12})
\\end{aligned}
$$

が成り立つ。両辺の自然対数をとれば$\\log x_1 \\ge x^{\\varepsilon/12} \\ge 2$を得る。

ここで自然数$B := \\lceil 24/\\varepsilon\\rceil \\in \\mathbb{N}$とおく（$B \\ge 24/\\varepsilon > 0$）。固定した$q_0, d$（$d \\equiv 7 \\pmod 8$かつ$\\gcd(q_0, d) = \\gcd(1, d) = 1$）とこの$B$に対して\`New.eventually_abs_primeRemainder_le\`を$q = q_0$および$q = 1$へ適用すると、閾値$U_0 = U_0(q_0, d, \\varepsilon) \\ge 2$が存在して、$u \\ge U_0$を満たすすべての実数$u$で$\\lvert R_{q_0}(u)\\rvert \\le (\\log u)^{-B}$および$\\lvert R_1(u)\\rvert \\le (\\log u)^{-B}$が成り立つ。

そこで$X_1 \\in \\mathbb{N}$を、<!--ref:main-inequality#thm-80-2|第{n}章 定理 {n}.2-->[第80章 定理 80.2](./ch80-main-inequality-and-completion.md#thm-80-2)<!--/ref-->の閾値$X_0'$以上、$2^{12/\\varepsilon}$以上、かつ$x \\ge X_1 \\implies x_1 \\ge U_0$を満たすように選ぶ（$x_1 \\ge \\exp(x^{\\varepsilon/12}) \\to \\infty$ゆえ有限の閾値で実現する）。すると$x \\ge X_1$なるすべての自然数$x$に対して、

$$
\\begin{aligned}
\\lvert R_{q_0}(x_1)\\rvert &\\le (\\log x_1)^{-B} \\le (x^{\\varepsilon/12})^{-24/\\varepsilon} = x^{-2}, \\\\
\\lvert R_1(x_1)\\rvert &\\le (\\log x_1)^{-B} \\le x^{-2}
\\end{aligned}
$$

が成り立つ。

他方、許容データの尺度条件$m \\ge \\sqrt{x} = x^{1/2}$および$\\log b \\le 2x^\\varepsilon$を式\`(80.3)\`に代入し、$x \\ge 1$より$x^{-2} \\le x^{-1/2 + 6\\varepsilon}$かつ$x^{\\varepsilon - 2} \\le x^{-1/2 + 6\\varepsilon}$であることに注意すると、すべての自然数$x \\ge X_1$に対し

$$
\\begin{aligned}
R_{q_0}(x)
&\\le \\frac{\\varphi(q_0)(2x^\\varepsilon)^6}{x^{1/2}} + x^{-2} + (2x^\\varepsilon)x^{-2} \\\\
&= 64\\varphi(q_0)x^{-1/2 + 6\\varepsilon} + x^{-2} + 2x^{\\varepsilon - 2} \\\\
&\\le \\bigl(64\\varphi(q_0) + 3\\bigr)x^{-1/2 + 6\\varepsilon}
\\end{aligned}
$$

が得られ、式\`(81.1)\`が証明された。$\\blacksquare$

ここで右辺の3項の出所を見比べると、$x_1$に由来する後ろ2項が$x^{-2} + 2x^{\\varepsilon - 2}$へと小さく沈んだ結果、残る主項の指数$-\\frac{1}{2} + 6\\varepsilon$における平方根の指数$-\\frac{1}{2}$は、<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->のテータリフト鎖の段数$m \\ge \\sqrt{x} = x^{1/2}$の逆数$\\frac{1}{m} \\le x^{-1/2}$からそのまま運び込まれていることが分かる。

### 離散点から実数点への直接補間

<!--ref:quadratic-twist-reduction#sec-51-3|第{n}章 §{n}.3-->[第51章 §51.3](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-3)<!--/ref-->の<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->とそれを具体化した<!--ref:quadratic-twist-reduction#sec-51-4|§{n}.4-->[§51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->の<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->は十分大きな**すべての実数$u \\ge X_d$**について$R_{q_0}(u) \\le u^{\\beta - 1}$を要求する一方、<!--ref:grh-rh-completion#prop-81-1|命題 {n}.1-->[命題 81.1](#prop-81-1)<!--/ref-->が与えたのは自然数$x \\in \\mathbb{N}$上の評価である。許容データ（<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->）は自然数$x$に対して組まれているため、離散の構成へ実数を直接代入しない<!--mn:mn-81-1-->ことが重要になる。

::: margin mn-81-1 | 離散パラメータと連続変数の分離 | 離散の構成へ実数を直接代入しない
テータリフト鎖の許容データでは$a = xb$や合同類・素数選択が整数変数に依拠しています。そのため実数$u$をそのまま許容データへ入れることはせず、まず整数$x = \\lfloor u\\rfloor$で<!--ref:grh-rh-completion#prop-81-1|命題 {n}.1-->[命題 81.1](#prop-81-1)<!--/ref-->を適用したうえで、$u$と$x$の差を$R_{q_0}$の定義式から直接補間します。
:::

実数$u \\ge 2$に対し$x := \\lfloor u\\rfloor$とおくと、たとえば$u = 4.5$では$x = 4$となり、$4 < \\nu \\le 4.5$を満たす整数$\\nu$は存在しない。この仕組みを初等的な補間不等式として確かめよう。

<a id="lem-81-1"></a>
> **補題 81.1（自然数点から実数点への直接補間評価）**
> 素数$d \\equiv 7 \\pmod 8$と$\\gcd(q_0, d) = 1$なる正整数$q_0 \\in \\mathbb{N}$をとる。任意の実数$u \\ge 2$に対して$x := \\lfloor u\\rfloor \\in \\mathbb{N}$とおくと、$x \\ge 2$および$x \\ge \\frac{u}{2}$が成り立ち、さらに
>
> $$
> \\begin{aligned}
> R_{q_0}(u) - R_{q_0}(x)
> &= \\left(\\frac{1}{x} - \\frac{1}{u}\\right)\\sum_{1 \\le \\nu \\le x} \\lambda_{q_0}(\\nu) - \\frac{\\log(u/x)}{\\varphi(q_0)} \\\\
> &\\le \\frac{2\\log x}{x}
> \\end{aligned}
> $$
>
> が成り立つ。

**証明.**
$u \\ge 2$より$x = \\lfloor u\\rfloor \\ge 2$であり、$u < x + 1 \\le 2x$より$x \\ge \\frac{u}{2}$を得る。整数$\\nu \\in \\mathbb{N}$については$\\nu \\le u \\iff \\nu \\le \\lfloor u\\rfloor = x$が成り立つため、$R_{q_0}(u)$の和と$R_{q_0}(x)$の和はまったく同じ添字集合$\\{1, \\dots, x\\}$を走る。

したがって定義式を辺々引くと定数$c_{q_0}$が消え、

$$
R_{q_0}(u) - R_{q_0}(x) = \\left(\\frac{1}{x} - \\frac{1}{u}\\right)\\sum_{1 \\le \\nu \\le x} \\lambda_{q_0}(\\nu) - \\frac{\\log(u/x)}{\\varphi(q_0)}
$$

となる。ここで$u \\ge x$ゆえ$\\log(u/x) \\ge 0$、すなわち$-\\frac{\\log(u/x)}{\\varphi(q_0)} \\le 0$であり、また$0 \\le u - x < 1$と$u \\ge x$から

$$
0 \\le \\frac{1}{x} - \\frac{1}{u} = \\frac{u - x}{xu} \\le \\frac{1}{x^2}
$$

が成り立つ。さらに各$1 \\le \\nu \\le x$で$\\Lambda(\\nu) \\le \\log\\nu \\le \\log x$、$0 \\le 1 - \\chi_{-d}(\\nu) \\le 2$、$\\mathbf{1}_{\\nu \\equiv 1 \\pmod{q_0}} \\le 1$ゆえ$\\lambda_{q_0}(\\nu) \\le 2\\log x$となり、総和は$0 \\le \\sum_{1 \\le \\nu \\le x} \\lambda_{q_0}(\\nu) \\le 2x\\log x$で抑えられる。以上を合わせると、

$$
R_{q_0}(u) - R_{q_0}(x) \\le \\frac{1}{x^2}(2x\\log x) = \\frac{2\\log x}{x}
$$

が得られ、補題が証明された。$\\blacksquare$

### 定数$1$を伴う実数上の片側上界と$\\beta$の余裕

<!--ref:grh-rh-completion#prop-81-1|命題 {n}.1-->[命題 81.1](#prop-81-1)<!--/ref-->と<!--ref:grh-rh-completion#lem-81-1|補題 {n}.1-->[補題 81.1](#lem-81-1)<!--/ref-->を合わせると$K u^{-1/2 + 6\\varepsilon}$の形の評価が得られる。ここで重要になるのが、固定した$\\beta \\in (\\frac{1}{2}, 1)$が臨界線$\\frac{1}{2}$の右側に厳密な余裕$\\beta - \\frac{1}{2} > 0$をもっている点である。この余裕のおかげで、外部の任意素数$d$や動かす$u$より先に、$6\\varepsilon < \\beta - \\frac{1}{2}$かつ$0 < \\varepsilon < \\frac{1}{100}$を満たす内部尺度パラメータ$\\varepsilon$を1つ選んで固定でき、指数差$\\delta_0 := \\beta - 1 - (-\\frac{1}{2} + 6\\varepsilon) > 0$によって十分大きな実数$u \\ge X_d$で前置定数$K$も補間誤差も係数$1$の$u^{\\beta - 1}$へ完全に吸収できる（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の宣言\`New.eventually_primeRemainder_le_rpow\`に対応する）。

<a id="thm-81-1"></a>
> **定理 81.1（十分大きなすべての実数$u$における残差$R_{q_0}(u)$の片側上界）**
> $18480 \\mid q_0$なる正整数$q_0 \\in \\mathbb{N}$、$d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}$を満たす素数$d \\in \\mathcal{P}$、および実数$\\beta \\in (\\frac{1}{2}, 1)$を任意に固定する。このとき、\`New.eventually_abs_primeRemainder_le\`と<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->・<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->（定理B）・<!--ref:gram-upper-bound#thm-75-2|第{n}章 定理 {n}.2-->[第75章 定理 75.2](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-2)<!--/ref-->（定理A）・<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->（定理C）を用いると、$(q_0, d, \\beta)$に依存する閾値$X_d = X_d(q_0, d, \\beta) \\ge 1$が存在して、すべての実数$u \\ge X_d$に対して
>
> $$
> R_{q_0}(u) \\le u^{\\beta - 1}
> \\tag{81.2}
> $$
>
> が成り立つ。

**証明.**
$\\beta \\in (\\frac{1}{2}, 1)$より$\\beta - \\frac{1}{2} > 0$である。そこで正の実数$\\varepsilon$を

$$
\\varepsilon := \\frac{1}{2}\\min\\!\\left(\\frac{1}{100},\\ \\frac{\\beta - \\frac{1}{2}}{6}\\right)
$$

と選んで固定すると、$0 < \\varepsilon < \\frac{1}{100}$かつ$6\\varepsilon < \\beta - \\frac{1}{2}$が成り立つ。指数$t := -\\frac{1}{2} + 6\\varepsilon$とおけば、

$$
-1 < -\\frac{1}{2} < t < \\beta - 1 < 0
$$

である（とくに$t \\in (-1, 0)$かつ$\\beta - 1 - t > 0$）。

この$(q_0, d, \\varepsilon)$に対して<!--ref:grh-rh-completion#prop-81-1|命題 {n}.1-->[命題 81.1](#prop-81-1)<!--/ref-->を適用し、閾値$X_1 = X_1(q_0, d, \\varepsilon) \\in \\mathbb{N}$（必要なら$\\max(X_1, 2)$に置き換えて$X_1 \\ge 2$とする）をとる。実数$u \\ge X_1$を任意にとり、$x := \\lfloor u\\rfloor \\in \\mathbb{N}$とおくと$x \\ge X_1 \\ge 2$かつ$x \\ge \\frac{u}{2}$が成り立つ。$t < 0$かつ$-t < 1$より

$$
x^t \\le \\left(\\frac{u}{2}\\right)^t = 2^{-t} u^t \\le 2 u^t
$$

であり、また$u \\ge x$より$\\log x \\le \\log u$、$x \\ge \\frac{u}{2}$より$\\frac{1}{x} \\le \\frac{2}{u}$である。

したがって<!--ref:grh-rh-completion#prop-81-1|命題 {n}.1-->[命題 81.1](#prop-81-1)<!--/ref-->の式\`(81.1)\`と<!--ref:grh-rh-completion#lem-81-1|補題 {n}.1-->[補題 81.1](#lem-81-1)<!--/ref-->を組み合わせると、すべての実数$u \\ge X_1$に対して

$$
\\begin{aligned}
R_{q_0}(u)
&= R_{q_0}(x) + \\bigl(R_{q_0}(u) - R_{q_0}(x)\\bigr) \\\\
&\\le \\bigl(64\\varphi(q_0) + 3\\bigr)x^t + \\frac{2\\log x}{x} \\\\
&\\le \\bigl(128\\varphi(q_0) + 6\\bigr)u^t + \\frac{4\\log u}{u}
\\end{aligned}
$$

が成り立つ。

ここで$t > -1$ゆえ$\\delta_1 := t + 1 > 0$とおく。任意の$u \\ge 1$に対し$v := u^{\\delta_1} \\ge 1$へ基本不等式$\\log v \\le v$を適用すると、$\\log u \\le \\frac{1}{\\delta_1} u^{\\delta_1} = \\frac{1}{t + 1} u^{t + 1}$、したがって

$$
\\frac{4\\log u}{u} \\le \\frac{4}{t + 1} u^t
$$

が成り立つ。そこで定数$K := 128\\varphi(q_0) + 6 + \\frac{4}{t + 1} > 0$および$\\delta_0 := \\beta - 1 - t > 0$とおけば、すべての$u \\ge X_1$で

$$
R_{q_0}(u) \\le K u^t = K u^{-\\delta_0} u^{\\beta - 1}
$$

と抑えられる。最後に$X_d := \\max(X_1,\\ K^{1/\\delta_0}) \\ge 1$と定めれば、すべての実数$u \\ge X_d$に対して$K u^{-\\delta_0} \\le 1$となり、式\`(81.2)\`が証明された。$\\blacksquare$

式\`(81.2)\`と文献および<!--ref:quadratic-twist-reduction#sec-51-4|第{n}章 §{n}.4-->[第51章 §51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->の接続を、2つの点から正確に照合しておこう。第1に、サーナウ[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.eventually_primeRemainder_le_rpow\`（および解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26)）では外部の任意の正の実数$\\varepsilon > 0$に対して上界を$u^{-1/2 + \\varepsilon}$の形に定式化しており、ここで$\\beta \\in (\\frac{1}{2}, 1)$に対して用いる範囲$0 < \\varepsilon < \\frac{1}{2}$では、<!--ref:grh-rh-completion#thm-81-1|定理 {n}.1-->[定理 81.1](#thm-81-1)<!--/ref-->の指数$\\beta - 1$と**$\\varepsilon = \\beta - \\frac{1}{2}$**（すなわち$\\beta = \\frac{1}{2} + \\varepsilon$）で対応する（なお<!--ref:grh-rh-completion#thm-81-1|定理 {n}.1-->[定理 81.1](#thm-81-1)<!--/ref-->の証明中で使った$\\varepsilon$は<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->に属するより小さい内部尺度パラメータであり、$6\\varepsilon < \\beta - \\frac{1}{2}$を満たすよう選んだ別変数である）。

第2に、量化子の順序を<!--ref:quadratic-twist-reduction#sec-51-3|第{n}章 §{n}.3-->[第51章 §51.3](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-3)<!--/ref-->の<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->を具体化した<!--ref:quadratic-twist-reduction#sec-51-4|§{n}.4-->[§51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->の<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->が定めた設計図と突き合わせる：

1. まず対象法$q' \\in \\mathbb{N}$（したがって補助法$q_0 = 18480 q'$と基準類$d_0 = q_0/2 - 1$）および$\\beta \\in (\\frac{1}{2}, 1)$を任意に固定する。
2. 次に剰余類$d \\equiv d_0 \\pmod{q_0}$を満たす各素数$d \\in \\mathcal{P}$ごとに、上の$\\varepsilon$は$q', \\beta$のみから決まり、それに応じた閾値$X_d = X_d(q_0, d, \\beta) \\ge 1$（$q', d, \\beta$に依存してよい）が1つ定まる。
3. その閾値以上の**すべての実数$u \\ge X_d$**について$R_{q_0}(u) \\le u^{\\beta - 1}$が成り立つ。

この量化の順序と全実数$u$への条件は、次節（<!--ref:grh-rh-completion#sec-81-2|§{n}.2-->[§81.2](#sec-81-2)<!--/ref-->）を経て<!--ref:grh-rh-completion#sec-81-3|§{n}.3-->[§81.3](#sec-81-3)<!--/ref-->で用いる<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->の仮定を満たす。

---

<a id="sec-81-2"></a>
## §81.2 補助法$18480$の素数選択と片側帰着の仕組み

::: prereq
### リーマンゼータ関数の非自明零点とリーマン予想 | <!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->
$\\zeta(s)$の非自明零点がすべて$\\operatorname{Re}(\\rho) = \\frac{1}{2}$を満たすというリーマン予想の定式化。

### ランダウの正値性定理と算術級数定理 | <!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->・<!--ref:primes-in-progressions#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref-->
非負尾部積分の収束軸上の実点特異性と、既約剰余類に属する素数の無限性。

### ディリクレ$L$関数の零点配置とGRHの同値条件 | <!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->・<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->・<!--ref:dirichlet-grh#thm-50-1|定理 {n}.1-->[定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->
誘導元の原始指標との零点関係、関数等式と共役対称性、および全$\\beta \\in (\\frac{1}{2}, 1)$の$\\operatorname{Re}(s) > \\beta$無零点性との同値。

### メリン表示・同時非消滅と片側帰着 | <!--ref:quadratic-twist-reduction#lem-51-1|第{n}章 補題 {n}.1-->[第51章 補題 51.1](./ch51-quadratic-twist-one-sided-reduction.md#lem-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](./ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#thm-51-1|定理 {n}.1-->[定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->・<!--ref:quadratic-twist-reduction#sec-51-4|§{n}.4-->[§51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->・<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->
$L^*$の正則化、$I_{q_0}(s)$の$s = 1$での除去可能性と留数公式、良い素数$d$を選ぶ同時非消滅定理、および$q_0 = 18480 q'$への帰着。

### 補助法$18480 \\mid q_0$の分解条件と実数上の片側上界 | <!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->・<!--ref:behrend-iwasawa-tower#lem-68-3|第{n}章 補題 {n}.3-->[第68章 補題 68.3](./ch68-behrend-sphere-and-iwasawa-tower.md#lem-68-3)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-1|§{n}.1 定理 {n}.1-->[§81.1 定理 81.1](#thm-81-1)<!--/ref-->
$18480 \\mid q_0$のもとでの素数分解と$2$-進条件、および各素数$d \\equiv d_0 \\pmod{q_0}$ごとの$R_{q_0}(u) \\le u^{\\beta - 1}$。
:::

いよいよ第IX部（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->、とくに<!--ref:quadratic-twist-reduction#sec-51-4|§{n}.4-->[§51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->）で準備した帰着機構と、前節の<!--ref:grh-rh-completion#thm-81-1|定理 {n}.1-->[定理 81.1](#thm-81-1)<!--/ref-->を接続する地点へ到達した。本節では、ここで3つの問い——「なぜあらかじめ$1$個の素数$d$に固定せず基準類のすべての素数$d$を対象にするのか」「なぜ片側だけでよいのか」「なぜ法$18480$が関わるのか」——に答えを与えたうえで、ディリクレGRHとリーマン予想への帰着の仕組みを確認する。

### なぜ基準類$d_0 = q_0/2 - 1$に属する「すべての素数$d$」が必要なのか

任意の対象法$q' \\in \\mathbb{N}$に対し、<!--ref:quadratic-twist-reduction#sec-51-4|第{n}章 §{n}.4-->[第51章 §51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->（<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->）では

$$
\\begin{aligned}
q_0 &:= 18480 q', \\\\
d_0 &:= \\frac{q_0}{2} - 1 = 9240 q' - 1
\\end{aligned}
$$

とおく。$18480 = 16 \\times 1155 = 2^4 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11$であるから$18480 \\mid q_0$（とくに$8 \\mid q_0$）が成り立ち、$d_0 \\equiv 7 \\pmod 8$かつ$q_0 - 2d_0 = 2$ゆえ$\\gcd(d_0, q_0) = 1$である。

ここで$d_0$自身は素数とは限らない。たとえば$q' = 2$では$q_0 = 36960$・$d_0 = 18479 = 17 \\times 1087$と合成数になるが、$\\gcd(d_0, q_0) = 1$と算術級数定理（<!--ref:primes-in-progressions#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref-->）により剰余類$d \\equiv d_0 \\pmod{q_0}$には無数の素数が含まれる（$q' = 2$なら$18479 + 36960 = 55439$が素数である）。

さらに$q' = 1$のように$d_0 = 9239$自身が素数であっても、<!--ref:quadratic-twist-reduction#thm-51-1|第{n}章 定理 {n}.1-->[第51章 定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->の同時非消滅定理は高さ上限ごとに素数$d$の存在を与える主張であり、全高さに共通の$1$個の$d$を保証しない。

実際、任意の実数$\\beta \\in (\\frac{1}{2}, 1)$と、$\\operatorname{Re}(\\rho) > \\beta$かつ$\\rho \\ne 1$を満たす零点候補$\\rho$が与えられたとき、同定理は高さ上限$H_0 := \\lvert\\operatorname{Im}(\\rho)\\rvert \\ge 0$を先に定めてから良い素数$d \\equiv d_0 \\pmod{q_0}$の存在を保証し、領域$\\{\\operatorname{Re}(s) \\ge \\beta,\\ \\lvert\\operatorname{Im}(s)\\rvert \\le H_0\\}$内の**すべての点$s$**と**すべての指標$\\psi \\bmod q_0$**に対して同時に$L(s, \\psi\\chi_{-d}) \\ne 0$、すなわち$N_{\\mathrm{tw}}(s) = 0$を与える。高さ上限$H_0$に応じてどの素数$d \\equiv d_0 \\pmod{q_0}$が選ばれても適用できるよう、<!--ref:grh-rh-completion#thm-81-1|定理 {n}.1-->[定理 81.1](#thm-81-1)<!--/ref-->を「$d \\equiv d_0 \\pmod{q_0}$を満たす各素数$d$ごとに閾値$X_d$（$d$に依存してよい）をもつ」形で証明しておく必要があったのである。

### 片側評価・法$18480$・主指標と$\\zeta(s)$の仕組み

残る問いにもこれまでの証明に沿って答えよう。

第1に、**なぜ上からの片側評価$R_{q_0}(u) \\le u^{\\beta - 1}$だけで十分なのか**。<!--ref:quadratic-twist-reduction#thm-51-2|第{n}章 定理 {n}.2-->[第51章 定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->の核心を辿ると、$A(u) := u\\bigl(u^{\\beta - 1} - R_{q_0}(u)\\bigr)$（$u \\ge 1$；$u \\ge X_d$で$A(u) \\ge 0$）に対し、まず$\\operatorname{Re}(s) > 1$において$[1, \\infty)$全体のメリン変換を

$$
M_A(s) := \\int_1^\\infty A(u)u^{-s - 1}\\,du = \\frac{1}{s - \\beta} - I_{q_0}(s)
$$

と表す。積分を有限区間$[1, X_d]$と尾部$[X_d, \\infty)$に分ければ、有限区間分は$\\mathbb{C}$上の整関数であり、非負尾部の収束軸は$\\sigma_c \\le 1$を満たし、右辺の有理型接続は収束領域$\\operatorname{Re}(s) > \\sigma_c$で積分に一致する。

もし$\\sigma_c > \\beta$であったと仮定すると、<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->により実点$s = \\sigma_c$で$I_{q_0}(s)$が極をもたねばならない。ここで<!--ref:quadratic-twist-reduction#prop-51-1|第{n}章 命題 {n}.1-->[第51章 命題 51.1](./ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref--> (3)の$H(1) = c_{q_0}$により$s = 1$は$I_{q_0}(s)$の除去可能特異点であるため（<!--ref:quadratic-twist-reduction#lem-51-1|同章 補題 {n}.1-->[同章 補題 51.1](./ch51-quadratic-twist-one-sided-reduction.md#lem-51-1)<!--/ref--> (2)は各$L^*$の正則化を担う）、$\\beta < \\sigma_c < 1$となる。

さらに$s = \\sigma_c$は$\\operatorname{Im}(\\sigma_c) = 0 \\le H_0$より$N_{\\mathrm{tw}}(\\sigma_c) = 0$かつ極ゆえ$N_{\\mathrm{un}}(\\sigma_c) \\ge 1$であるから、<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](./ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref--> (3)の留数公式により

$$
\\operatorname{Res}_{s = \\sigma_c} I_{q_0}(s) = \\frac{N_{\\mathrm{un}}(\\sigma_c) - N_{\\mathrm{tw}}(\\sigma_c)}{\\varphi(q_0)\\,\\sigma_c(1 - \\sigma_c)} > 0
$$

となる。すると右辺$\\frac{1}{s - \\beta} - I_{q_0}(s)$の$s = \\sigma_c$での留数は負になり、$\\sigma \\to \\sigma_c+$で$M_A(\\sigma) \\to -\\infty$へ発散する。一方で非負尾部$A(u) \\ge 0$（$u \\ge X_d$）の積分はそのような$-\\infty$発散を許さないため矛盾が生じる（逆向きの下界$R_{q_0}(u) \\ge -u^{\\beta - 1}$で矛盾が起きない理由は<!--ex:grh-rh-completion#exr-81-2|問題 {n}.2-->[問題 81.2](../exercises/ex81.md#exr-81-2)<!--/ex--> (2)で確かめる）。

したがって$\\sigma_c \\le \\beta$が従い、$\\operatorname{Re}(s) > \\beta$では$M_A(s)$、ゆえに$I_{q_0}(s)$は正則である。選んだ高さ$H_0$内の零点候補$\\rho$（$\\operatorname{Re}(\\rho) > \\beta,\\ \\rho \\ne 1$）では$N_{\\mathrm{tw}}(\\rho) = 0$であるから、留数公式は$N_{\\mathrm{un}}(\\rho) = 0$を強制し、すべての$\\psi \\bmod q_0$で$L(\\rho, \\psi) \\ne 0$が導かれる。

第2に、**なぜ$\\zeta(s)$を調べるのにも補助法$18480 = 2^4 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11$が関わるのか**。<!--ch:behrend-iwasawa-tower-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->〜<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->で構成した許容データと連鎖テータリフトは、$18480 \\mid q_0$と$d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}$によって多くの局所・合同条件を一括して満たすよう組まれている。

たとえば$v := \\nu_2(q_0) \\ge 4$（$16 \\mid q_0$）のもとでは、<!--ref:behrend-iwasawa-tower#lem-68-3|第{n}章 補題 {n}.3-->[第68章 補題 68.3](./ch68-behrend-sphere-and-iwasawa-tower.md#lem-68-3)<!--/ref--> (1)において$g = 1 + 3\\ell_0 q_0$が$\\nu_2(g - 1) = v \\ge 2$を満たし、$g \\bmod 2^{s+v}$および$g \\bmod q_1$の乗法位数がちょうど$2^s$に定まる。これとは別に、<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (2)では$16 \\mid q_0$から$\\frac{q_0}{2}$が$8$の倍数となって$d \\equiv 7 \\pmod 8$が従い、素数$2$が$K = \\mathbb{Q}(\\sqrt{-d})$で分解する。さらに$q_0$の各奇素因数$p$も$p \\mid \\frac{q_0}{2}$より$-d \\equiv 1 \\pmod p$を満たして$K$で分解するため、$p \\mid q_0$なる全素数の分解が<!--ref:main-inequality#lem-80-2|第{n}章 補題 {n}.2-->[第80章 補題 80.2](./ch80-main-inequality-and-completion.md#lem-80-2)<!--/ref--> (2)の非単元消滅を支える（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の鎖構成でこれらを一括して満たす補助倍数として$18480$を用いている）。

任意の法$q' \\in \\mathbb{N}$は$q_0 = 18480 q'$を割り切るから、$\\chi \\bmod q'$を法$q_0$の指標$\\psi(n) = \\chi_{0, q_0}(n)\\chi(n)$へ誘導すると、両者は同じ導手$f \\mid q'$と原始指標$\\chi^* \\bmod f$を共有する。このとき$L(s, \\chi^*)$から$L(s, \\psi)$へ移る際に掛かる有限オイラー因子は

$$
\\prod_{\\substack{p \\in \\mathcal{P} \\\\ p \\mid q_0,\\ p \\nmid f}} \\bigl(1 - \\chi^*(p)p^{-s}\\bigr)
$$

であり（$L(s, \\chi)$から$L(s, \\psi)$への誘導で新たに掛かるのはそのうち$p \\mid q_0,\\ p \\nmid q'$にわたる部分積である）、これが右半平面$\\operatorname{Re}(s) > 0$で決して消えないことを直接確かめよう。$\\operatorname{Re}(s) = \\sigma > 0$のとき、任意の素数$p \\ge 2$に対して$\\lvert p^{-s}\\rvert = p^{-\\sigma} < 1$であり、$\\lvert\\chi^*(p)\\rvert \\in \\{0, 1\\}$より$\\lvert\\chi^*(p)p^{-s}\\rvert \\le p^{-\\sigma} < 1$が成り立つ。ゆえに三角不等式から

$$
\\bigl\\lvert 1 - \\chi^*(p)p^{-s}\\bigr\\rvert \\ge 1 - p^{-\\sigma} > 0
$$

となり、各有限因子は$\\operatorname{Re}(s) > 0$で非零である（因子が零点をもつには$\\lvert\\chi^*(p)\\rvert = 1$かつ$\\lvert p^{-s}\\rvert = 1$が必要条件となるため、零点は虚軸$\\operatorname{Re}(s) = 0$上の点に限られる）。したがって誘導因子が$\\operatorname{Re}(s) > 0\\ (s \\ne 1)$の零点を隠すことは決してない（<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (3)）。

第3に、**$q' = 1$における主指標$L(s, \\chi_{0, 18480})$と$\\zeta(s)$の関係**を確認しよう。$q' = 1$では本来の対象は$L(s, \\chi_{0, 1}) = \\zeta(s)$であるが、補助法$q_0 = 18480$（基準類$d_0 = 9239$）のもとで直接零点が排除されるのは、有限個の素数因子を除いた主指標<!--mn:mn-81-2-->の$L$関数である。

::: margin mn-81-2 | 補助法の主指標とゼータ関数の違い | 有限個の素数因子を除いた主指標
法$18480$の主指標$\\chi_{0, 18480}$は$2, 3, 5, 7, 11$のいずれかで割り切れる整数で$0$になるため、$L(s, \\chi_{0, 18480})$は$\\zeta(s)$に$5$つの有限オイラー因子$(1 - p^{-s})$を掛けた関数になります。$s = 1$の極の留数は$1$から$\\frac{16}{77}$へ変わりますが、$0 < \\operatorname{Re}(s) < 1$内の零点集合は$\\zeta(s)$と完全に一致します。
:::

具体的には、

$$
L(s, \\chi_{0, 18480}) = \\zeta(s)\\prod_{p \\in \\{2, 3, 5, 7, 11\\}} (1 - p^{-s})
$$

であり、$s = 1$では$\\zeta(s)$の単純極（留数$1$）も$L(s, \\chi_{0, 18480})$の単純極（留数$\\frac{\\varphi(18480)}{18480} = \\frac{16}{77}$）も零点ではない。しかも上の理由通り、$\\operatorname{Re}(s) = \\sigma > 0$の任意の点では5つの素数すべてで$\\lvert p^{-s}\\rvert = p^{-\\sigma} \\le 2^{-\\sigma} < 1$ゆえ$1 - p^{-s} \\ne 0$が成り立ち、5個の有限オイラー因子は右半平面$\\operatorname{Re}(s) > 0$全体で決して消えない。追加される零点は$s = 0$および虚軸$\\operatorname{Re}(s) = 0$上に限られ（これら虚軸上の重複度や無理数比の詳細は<!--ex:grh-rh-completion#exr-81-2|問題 {n}.2-->[問題 81.2](../exercises/ex81.md#exr-81-2)<!--/ex--> (1)で調べる）、したがって$\\operatorname{Re}(s) > \\beta$における$L(s, \\chi_{0, 18480})$の無零点性はそのまま$\\zeta(s)$の無零点性を与える。

第4に、**$\\operatorname{Re}(s) > \\frac{1}{2}$の無零点性から非自明零点について臨界線$\\operatorname{Re}(\\rho) = \\frac{1}{2}$が従う理由**である。すべての$\\beta \\in (\\frac{1}{2}, 1)$で$\\operatorname{Re}(s) > \\beta\\ (s \\ne 1)$に零点がなければ$\\operatorname{Re}(s) > \\frac{1}{2}\\ (s \\ne 1)$に零点はない。さらに**非自明零点**$\\rho$（$0 < \\operatorname{Re}(\\rho) < 1$；自明な零点や虚軸上の追加零点は$\\operatorname{Re}(s) \\le 0$に属する）に限れば、原始指標$\\chi^* \\bmod f$の関数等式と複素共役対称性（<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (3)・<!--ref:dirichlet-grh#thm-50-1|定理 {n}.1-->[定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->）によって$\\rho$と$1 - \\overline{\\rho}$がともに同じ$L(s, \\chi^*)$の非自明零点になるため、$0 < \\operatorname{Re}(\\rho) < \\frac{1}{2}$も排除されて$\\operatorname{Re}(\\rho) = \\frac{1}{2}$のみが残る。

---

<a id="sec-81-3"></a>
## §81.3 ディリクレ$L$関数のGRHとリーマン予想の帰着完結

::: prereq
### 素数計数の誤差と無零点半平面の同値性 | <!--ref:preface#sec-1-2|第{n}章 §{n}.2-->[第1章 §1.2](./ch01-preface.md#sec-1-2)<!--/ref-->・<!--ref:prime-map#sec-3-1|第{n}章 §{n}.1-->[第3章 §3.1](./ch03-chebyshev-and-prime-error.md#sec-3-1)<!--/ref-->・<!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->・<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->
$\\pi(x) - \\operatorname{Li}(x) = O(\\sqrt{x}\\log x)$の問い、チェビシェフ階段$\\psi(x)$、$\\Theta \\le \\frac{1}{2}$の定式化、およびRHと誤差評価の無条件同値性。

### ディリクレGRHの同値条件と二次ひねり片側帰着 | <!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->・<!--ref:dirichlet-grh#thm-50-1|定理 {n}.1-->[定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#thm-51-1|第{n}章 定理 {n}.1-->[第51章 定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->・<!--ref:quadratic-twist-reduction#sec-51-4|§{n}.4-->[§51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->・<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->
一般化リーマン予想の定義と右半平面無零点性との同値、同時非消滅、ランダウ型片側帰着、および$q_0 = 18480 q'$への帰着設計。

### 許容データ・上下界の三定理と二尺度分解 | <!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->・<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->・<!--ref:gram-upper-bound#thm-75-2|第{n}章 定理 {n}.2-->[第75章 定理 75.2](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-2)<!--/ref-->・<!--ref:gram-upper-bound#thm-75-3|定理 {n}.3-->[定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->・<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->・<!--ref:main-inequality#thm-80-1|第{n}章 定理 {n}.1-->[第80章 定理 80.1](./ch80-main-inequality-and-completion.md#thm-80-1)<!--/ref-->・<!--ref:main-inequality#thm-80-2|定理 {n}.2-->[定理 80.2](./ch80-main-inequality-and-completion.md#thm-80-2)<!--/ref-->
許容データの存在、定理B・定理A・定理Cの結合による主要不等式$(\\star)$、および合計残差$R$の二尺度分解。

### 実数上の片側上界と補助法$18480$の帰着確認 | <!--ref:grh-rh-completion#thm-81-1|§{n}.1 定理 {n}.1-->[§81.1 定理 81.1](#thm-81-1)<!--/ref-->・<!--ref:grh-rh-completion#sec-81-2|§{n}.2-->[§81.2](#sec-81-2)<!--/ref-->
すべての$\\beta \\in (\\frac{1}{2}, 1)$および各素数$d \\equiv d_0 \\pmod{q_0}$に対する$R_{q_0}(u) \\le u^{\\beta - 1}$（$u \\ge X_d$）と、対象法$q'$への引き戻し。
:::

以上で<!--ref:quadratic-twist-reduction#sec-51-4|第{n}章 §{n}.4-->[第51章 §51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->の帰着の仮定がすべて揃った。最終定理を述べる前に、第IX部後半から第XV部までに積み上げた論証のうち、**本書が自力で証明を閉じた鎖**と、サーナウ[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26)）の固定版などから**証明を省いて借りた入力部品**を、該当する節・定理ごとに正確に切り分けておこう：

1. **二次ひねり族の同時非消滅**：<!--ref:quadratic-twist-reduction#thm-51-1|第{n}章 定理 {n}.1-->[第51章 定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->（背後の零点密度評価\`zero_density_quadTwist\`を[\`[Ser26]\`](../references/bibliography.md#bib-ser26)から借用）。これを受け取った上でのメリン表示・留数公式・ランダウ型片側帰着・補助法$18480 q'$への帰着設計（<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](./ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->・<!--ref:quadratic-twist-reduction#sec-51-4|§{n}.4-->[§51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->・<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->）は本書で証明した。
2. **対数窓内の分解素数存在**：<!--ref:admissible-data-scales#sec-69-3|第{n}章 §{n}.3-->[第69章 §69.3](./ch69-admissible-data-and-scale-parameters.md#sec-69-3)<!--/ref-->で用いた窓素数存在定理\`New.exists_prime_modEq_one_log_mem\`。これと本書で証明したベーレント疎集合の個数評価（<!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](./ch69-admissible-data-and-scale-parameters.md#prop-69-1)<!--/ref-->）および鳩の巣原理による相対ノルム表示・窓下端評価（<!--ref:admissible-data-scales#lem-69-1|補題 {n}.1-->[補題 69.1](./ch69-admissible-data-and-scale-parameters.md#lem-69-1)<!--/ref-->）を組み合わせて、許容データの存在（<!--ref:admissible-data-scales#thm-69-1|定理 {n}.1-->[定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->）を導いた。
3. **保型シーソー恒等式・二次モーメント・分岐余次元（定理Bの入力）**：<!--ref:seesaw-theta-chains#sec-71-2|第{n}章 §{n}.2-->[第71章 §71.2](./ch71-theta-lifts-and-seesaw-duality.md#sec-71-2)<!--/ref-->のポアンカレ級数同定、<!--ref:seesaw-theta-chains#thm-71-1|§{n}.3 定理 {n}.1-->[§71.3 定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->の保型シーソー恒等式（これを用いた定数一斉吸収<!--ref:seesaw-theta-chains#thm-71-2|定理 {n}.2-->[定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->は本書で証明）、<!--ref:second-moment-preimage#thm-72-1|第{n}章 §{n}.2 定理 {n}.1-->[第72章 §72.2 定理 72.1](./ch72-second-moment-and-preimage-dimension.md#thm-72-1)<!--/ref-->の一次評価と<!--ref:second-moment-preimage#thm-72-2|§{n}.3 定理 {n}.2-->[§72.3 定理 72.2](./ch72-second-moment-and-preimage-dimension.md#thm-72-2)<!--/ref--> (1)の二次モーメント・目標次元質量上界、ならびに<!--ref:theta-lifts#sec-73-2|第{n}章 §{n}.2-->[第73章 §73.2](./ch73-chained-theta-lifts-and-second-moment.md#sec-73-2)<!--/ref-->の分岐出発空間の余次元評価を[\`[Ser26]\`](../references/bibliography.md#bib-ser26)から借りた。これらを受け取ってからの質量消去・逆像次元評価（<!--ref:second-moment-preimage#thm-72-2|定理 {n}.2-->[定理 72.2](./ch72-second-moment-and-preimage-dimension.md#thm-72-2)<!--/ref--> (2)・<!--ref:second-moment-preimage#thm-72-3|定理 {n}.3-->[定理 72.3](./ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref-->）および貪欲法による独立列抽出の定理B（<!--ref:theta-lifts#thm-73-2|第{n}章 §{n}.3 定理 {n}.2-->[第73章 §73.3 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->）は、本書で有限次元線形代数から証明した。
4. **短い分岐整形式の生成と同時整化指数（定理Aの入力）**：<!--ref:gram-upper-bound#thm-75-2|第{n}章 §{n}.3 定理 {n}.2-->[第75章 §75.3 定理 75.2](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-2)<!--/ref-->（\`span_short_integralRamified_eq_top\`および\`indexLe_normalizedPoincare\`；内部では<!--ref:seesaw-theta-chains#thm-71-1|第{n}章 定理 {n}.1-->[第71章 定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->のシーソー恒等式や上段ジェット整性評価を用いている）を[\`[Ser26]\`](../references/bibliography.md#bib-ser26)から受け取り、局所素数和の利得相殺（<!--ref:gram-upper-bound#thm-75-1|第{n}章 定理 {n}.1-->[第75章 定理 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-1)<!--/ref-->）および定理A＋Bの結合による解析的上界（<!--ref:gram-upper-bound#thm-75-3|定理 {n}.3-->[定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->）を本書で証明した。
5. **二重化ラリス公式・比較リフト分解・高さ比評価と補助形式生成（定理Cの入力）**：<!--ref:doubling-rallis#thm-76-2|第{n}章 §{n}.3 定理 {n}.2-->[第76章 §76.3 定理 76.2](./ch76-doubling-method-and-rallis-formula.md#thm-76-2)<!--/ref-->・<!--ref:doubling-rallis#thm-76-3|§{n}.4 定理 {n}.3-->[§76.4 定理 76.3](./ch76-doubling-method-and-rallis-formula.md#thm-76-3)<!--/ref-->の二重化ラリス公式・分離公式を内部機構とし、<!--ref:chain-determinant-hecke-ratios#thm-77-1|第{n}章 §{n}.1 定理 {n}.1-->[第77章 §77.1 定理 77.1](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-1)<!--/ref-->・<!--ref:chain-determinant-hecke-ratios#thm-77-2|§{n}.2 定理 {n}.2-->[§77.2 定理 77.2](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-2)<!--/ref-->の正値性と行列式比分解・<!--ref:chain-determinant-hecke-ratios#sec-77-3|§{n}.3-->[§77.3](./ch77-comparison-lifts-and-hecke-ratios.md#sec-77-3)<!--/ref-->の比較作用素構成、さらに<!--ref:arithmetic-lower-bound#sec-79-1|第{n}章 §{n}.1-->[第79章 §79.1](./ch79-rallis-inner-product-and-lower-bound.md#sec-79-1)<!--/ref-->の終点格子整性・<!--ref:arithmetic-lower-bound#sec-79-2|§{n}.2-->[§79.2](./ch79-rallis-inner-product-and-lower-bound.md#sec-79-2)<!--/ref-->〜<!--ref:arithmetic-lower-bound#sec-79-3|§{n}.3-->[§79.3](./ch79-rallis-inner-product-and-lower-bound.md#sec-79-3)<!--/ref-->の正則捻り族と3種の比の高さ評価・<!--ref:arithmetic-lower-bound#sec-79-4|§{n}.4-->[§79.4](./ch79-rallis-inner-product-and-lower-bound.md#sec-79-4)<!--/ref-->の補助形式生成定理および折り返し比評価を[\`[Ser26]\`](../references/bibliography.md#bib-ser26)から借りた（抽象体同型延長の道具として<!--ref:height-product-formula#sec-78-3|第{n}章 §{n}.3-->[第78章 §78.3](./ch78-basis-completion-and-product-formula.md#sec-78-3)<!--/ref-->でミルン[\`[MilneFT22]\`](../references/bibliography.md#bib-milneft22)の基本定理も用いた）。これに対して圧縮行列式の積公式（<!--ref:chain-determinant-hecke-ratios#thm-77-3|第{n}章 定理 {n}.3-->[第77章 定理 77.3](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-3)<!--/ref-->）、基底延長・数体の積公式・対数高さの結合不等式（<!--ref:height-product-formula#prop-78-1|第{n}章 命題 {n}.1-->[第78章 命題 78.1](./ch78-basis-completion-and-product-formula.md#prop-78-1)<!--/ref-->・<!--ref:height-product-formula#lem-78-1|補題 {n}.1-->[補題 78.1](./ch78-basis-completion-and-product-formula.md#lem-78-1)<!--/ref-->・<!--ref:height-product-formula#thm-78-1|定理 {n}.1-->[定理 78.1](./ch78-basis-completion-and-product-formula.md#thm-78-1)<!--/ref-->）、および不足本数$n' \\le \\frac{4}{b^2}d_T$の相殺による算術的下界の定理C（<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->）は本書で証明した。
6. **無条件の対数任意冪残差評価**：<!--ref:grh-rh-completion#sec-81-1|§{n}.1-->[§81.1](#sec-81-1)<!--/ref-->で初めて用いる\`New.eventually_abs_primeRemainder_le\`。それ以前の主項非負性・主要不等式$(\\star)$・二尺度分解（<!--ref:main-inequality#lem-80-1|第{n}章 補題 {n}.1-->[第80章 補題 80.1](./ch80-main-inequality-and-completion.md#lem-80-1)<!--/ref-->・<!--ref:main-inequality#thm-80-1|定理 {n}.1-->[定理 80.1](./ch80-main-inequality-and-completion.md#thm-80-1)<!--/ref-->・<!--ref:main-inequality#lem-80-2|補題 {n}.2-->[補題 80.2](./ch80-main-inequality-and-completion.md#lem-80-2)<!--/ref-->・<!--ref:main-inequality#thm-80-2|定理 {n}.2-->[定理 80.2](./ch80-main-inequality-and-completion.md#thm-80-2)<!--/ref-->）はこの無条件評価に依存せず本書で証明しており、<!--ref:grh-rh-completion#sec-81-1|§{n}.1-->[§81.1](#sec-81-1)<!--/ref-->でこの評価を用いた$x^{-2}$への変換と実数補間・定数$1$吸収（<!--ref:grh-rh-completion#prop-81-1|命題 {n}.1-->[命題 81.1](#prop-81-1)<!--/ref-->・<!--ref:grh-rh-completion#lem-81-1|補題 {n}.1-->[補題 81.1](#lem-81-1)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-1|定理 {n}.1-->[定理 81.1](#thm-81-1)<!--/ref-->）もすべて本書で証明を閉じている。

この切り分けを明示した上で、最終定理を述べよう。

<a id="thm-81-2"></a>
> **定理 81.2（ディリクレ$L$関数の一般化リーマン予想とリーマン予想への帰着の完結）**
> サーナウ[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26)）における次の外部入力——
> 1. 二次ひねり族の同時非消滅（<!--ref:quadratic-twist-reduction#thm-51-1|第{n}章 定理 {n}.1-->[第51章 定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->）、
> 2. 対数窓内の分解素数存在（<!--ref:admissible-data-scales#sec-69-3|第{n}章 §{n}.3-->[第69章 §69.3](./ch69-admissible-data-and-scale-parameters.md#sec-69-3)<!--/ref-->の\`New.exists_prime_modEq_one_log_mem\`；<!--ref:admissible-data-scales#thm-69-1|定理 {n}.1-->[定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->の根拠）、
> 3. 定理B（<!--ref:theta-lifts#thm-73-2|第{n}章 §{n}.3 定理 {n}.2-->[第73章 §73.3 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->）・定理A（<!--ref:gram-upper-bound#thm-75-2|第{n}章 §{n}.3 定理 {n}.2-->[第75章 §75.3 定理 75.2](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-2)<!--/ref-->）・定理C（<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 §{n}.4 定理 {n}.3-->[第79章 §79.4 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->）の背後に置かれた保型・算術入力（<!--ref:seesaw-theta-chains#sec-71-2|第{n}章 §{n}.2-->[第71章 §71.2](./ch71-theta-lifts-and-seesaw-duality.md#sec-71-2)<!--/ref-->〜<!--ref:seesaw-theta-chains#thm-71-1|定理 {n}.1-->[定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->、<!--ref:second-moment-preimage#thm-72-1|第{n}章 定理 {n}.1-->[第72章 定理 72.1](./ch72-second-moment-and-preimage-dimension.md#thm-72-1)<!--/ref-->〜<!--ref:second-moment-preimage#thm-72-2|定理 {n}.2-->[定理 72.2](./ch72-second-moment-and-preimage-dimension.md#thm-72-2)<!--/ref--> (1)、<!--ref:theta-lifts#sec-73-2|第{n}章 §{n}.2-->[第73章 §73.2](./ch73-chained-theta-lifts-and-second-moment.md#sec-73-2)<!--/ref-->、<!--ref:gram-upper-bound#thm-75-2|第{n}章 定理 {n}.2-->[第75章 定理 75.2](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-2)<!--/ref-->、<!--ref:doubling-rallis#thm-76-2|第{n}章 定理 {n}.2-->[第76章 定理 76.2](./ch76-doubling-method-and-rallis-formula.md#thm-76-2)<!--/ref-->〜<!--ref:doubling-rallis#thm-76-3|定理 {n}.3-->[定理 76.3](./ch76-doubling-method-and-rallis-formula.md#thm-76-3)<!--/ref-->、<!--ref:chain-determinant-hecke-ratios#thm-77-1|第{n}章 定理 {n}.1-->[第77章 定理 77.1](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-1)<!--/ref-->〜<!--ref:chain-determinant-hecke-ratios#sec-77-3|§{n}.3-->[§77.3](./ch77-comparison-lifts-and-hecke-ratios.md#sec-77-3)<!--/ref-->、<!--ref:arithmetic-lower-bound#sec-79-1|第{n}章 §{n}.1-->[第79章 §79.1](./ch79-rallis-inner-product-and-lower-bound.md#sec-79-1)<!--/ref-->〜<!--ref:arithmetic-lower-bound#sec-79-4|§{n}.4-->[§79.4](./ch79-rallis-inner-product-and-lower-bound.md#sec-79-4)<!--/ref-->）、
> 4. <!--ref:grh-rh-completion#sec-81-1|§{n}.1-->[§81.1](#sec-81-1)<!--/ref-->で用いた無条件の対数任意冪誤差評価\`New.eventually_abs_primeRemainder_le\`
>
> ——を受け取ると、本書で証明した各定理を経て次が成り立つ。
>
> - **ディリクレ$L$関数の一般化リーマン予想（GRH）**
>   すべての正整数$q' \\in \\mathbb{N}$とすべてのディリクレ指標$\\chi \\bmod q'$に対し、$L(s, \\chi)$のすべての非自明零点$\\rho$（$0 < \\operatorname{Re}(\\rho) < 1$）は$\\operatorname{Re}(\\rho) = \\frac{1}{2}$を満たす（<!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->）。
> - **リーマン予想（RH）**
>   とくに$q' = 1$（$L(s, \\chi_{0, 1}) = \\zeta(s)$）の場合として、リーマンゼータ関数$\\zeta(s)$のすべての非自明零点$\\rho$は$\\operatorname{Re}(\\rho) = \\frac{1}{2}$を満たす（<!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->）。

**証明.**
任意の対象法$q' \\in \\mathbb{N}$と任意の実数$\\beta \\in (\\frac{1}{2}, 1)$をとる。<!--ref:quadratic-twist-reduction#sec-51-4|第{n}章 §{n}.4-->[第51章 §51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->の<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->の通りに

$$
\\begin{aligned}
q_0 &:= 18480 q', \\\\
d_0 &:= \\frac{q_0}{2} - 1 = 9240 q' - 1
\\end{aligned}
$$

とおくと、$18480 \\mid q_0$（とくに$8 \\mid q_0$）、$d_0 \\equiv 7 \\pmod 8$、$\\gcd(d_0, q_0) = 1$、および$q' \\mid q_0$が成り立つ。

続いて$d \\equiv d_0 \\pmod{q_0}$を満たす各素数$d \\in \\mathcal{P}$を任意にとる。この$(q_0, d, \\beta)$は<!--ref:grh-rh-completion#thm-81-1|定理 {n}.1-->[定理 81.1](#thm-81-1)<!--/ref-->の仮定を満たすため、$(q_0, d, \\beta)$すなわち$(q', \\beta, d)$に依存する閾値$X_d \\ge 1$が存在して、すべての実数$u \\ge X_d$に対し$R_{q_0}(u) \\le u^{\\beta - 1}$が成り立つ。

これで<!--ref:quadratic-twist-reduction#sec-51-4|第{n}章 §{n}.4-->[第51章 §51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->が課した目標と量化順がすべての$q' \\in \\mathbb{N}$・$\\beta \\in (\\frac{1}{2}, 1)$・各素数$d \\equiv d_0 \\pmod{q_0}$に対して満たされ、同節の<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->（内部で<!--ref:quadratic-twist-reduction#thm-51-1|第{n}章 定理 {n}.1-->[第51章 定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->および<!--ref:dirichlet-grh#thm-50-1|第{n}章 定理 {n}.1-->[第50章 定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->を経由する）により、ディリクレ$L$関数の一般化リーマン予想、および$q' = 1$の特別な場合として$\\zeta(s)$のリーマン予想が従う。$\\blacksquare$

### 出発点の問いと$\\pi(x) - \\operatorname{Li}(x)$への帰還

ここで$q' = 1$の場合を取り出し、出発点であった<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->の素数を数える問いへ戻ろう。<!--ref:grh-rh-completion#thm-81-2|定理 {n}.2-->[定理 81.2](#thm-81-2)<!--/ref-->で$q' = 1$（補助法$q_0 = 18480$、基準類$d_0 = 9239$）とおくと、<!--ref:grh-rh-completion#sec-81-2|§{n}.2-->[§81.2](#sec-81-2)<!--/ref-->で確かめた通り$5$つの有限オイラー因子$\\prod_{p \\in \\{2, 3, 5, 7, 11\\}}(1 - p^{-s})$は$\\operatorname{Re}(s) > 0$で消えないため、$\\zeta(s)$のすべての非自明零点$\\rho$は$\\operatorname{Re}(\\rho) = \\frac{1}{2}$を満たし、実部の上限は$\\Theta = \\frac{1}{2}$となる。これを無条件の同値定理である<!--ref:zero-free-classical-wall#sec-31-1|第{n}章 §{n}.1-->[第31章 §31.1](./ch31-zero-free-equivalence-and-classical-wall.md#sec-31-1)<!--/ref-->の<!--ref:zero-free-classical-wall#thm-31-1|定理 {n}.1-->[定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->へ$\\Theta_0 = \\frac{1}{2}$として代入すれば、<!--ref:prime-map#sec-3-1|第{n}章 §{n}.1-->[第3章 §3.1](./ch03-chebyshev-and-prime-error.md#sec-3-1)<!--/ref-->の階段関数$\\psi(x), \\vartheta(x), \\pi(x)$の相互変換を経て、<!--ref:grh-rh-completion#thm-81-2|定理 {n}.2-->[定理 81.2](#thm-81-2)<!--/ref-->の外部入力のもとで

$$
\\begin{aligned}
\\psi(x) &= x + O\\!\\left(\\sqrt{x}\\,(\\log x)^2\\right), \\\\
\\pi(x) &= \\operatorname{Li}(x) + O\\!\\left(\\sqrt{x}\\,\\log x\\right) \\qquad (x \\ge 2)
\\end{aligned}
$$

が導かれる。すなわち、すべての$x \\ge 2$に共通のある定数$C > 0$が存在して、つねに$\\lvert\\pi(x) - \\operatorname{Li}(x)\\rvert \\le C\\sqrt{x}\\log x$が成り立つという結論に到達した。

この結論が<!--ref:preface#sec-1-2|第{n}章 §{n}.2-->[第1章 §1.2](./ch01-preface.md#sec-1-2)<!--/ref-->で切り分けた第2の問いにどう答えているかを、同節で比と差の違いを見るために置いた比較模型$x + x^{3/4}$（素数計数関数$\\pi(x)$そのものではなく、主項$x$にずれ$x^{3/4}$を足した関数）で確かめよう。比$\\frac{x + x^{3/4}}{x} = 1 + x^{-1/4}$は$x \\to \\infty$で$1$に近づくから、比の極限だけでは$x^{3/4}$規模の差を排除できない。同様に$\\pi(x)$の主項は$\\operatorname{Li}(x) \\sim \\frac{x}{\\log x}$であるが、たとえ$\\pi(x) - \\operatorname{Li}(x)$に$x^{3/4}$規模のずれがあっても$x^{3/4}/\\operatorname{Li}(x) \\to 0$となるため、<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->の素数定理$\\pi(x)/\\operatorname{Li}(x) \\to 1$だけではそのずれを否定できなかった。これに対し、比較模型の差$(x + x^{3/4}) - x = x^{3/4}$を$\\sqrt{x}\\log x = x^{1/2}\\log x$で割った比を計算すると、

$$
\\frac{x^{3/4}}{\\sqrt{x}\\log x} = \\frac{x^{1/4}}{\\log x}
$$

となる。$x > 1$のとき$v := \\frac{1}{4}\\log x > 0$に指数関数の展開から従う初等不等式$e^v > \\frac{v^2}{2}$を当てはめれば$x^{1/4} = e^v > \\frac{(\\log x)^2}{32}$であるから、$\\frac{x^{1/4}}{\\log x} > \\frac{\\log x}{32} \\to +\\infty$（$x \\to \\infty$）と発散する。したがって先にどんな定数$C > 0$を$1$つ固定しても、十分大きな$x$では$x^{3/4} > C\\sqrt{x}\\log x$となって共通の定数倍に収まらない。差の上界$\\pi(x) - \\operatorname{Li}(x) = O(\\sqrt{x}\\log x)$が得られたことで、$\\pi(x) - \\operatorname{Li}(x)$が$x^{3/4}$のような速さで増大する可能性は排除されたのである。

具体的な数値$x = 10^8$（$\\sqrt{x} = 10^4$、$\\sqrt{x}\\log x \\approx 1.84 \\times 10^5$）でも検算しておこう。比較模型の差$x^{3/4} = 10^6$は$\\sqrt{x}$の$100$倍、$\\sqrt{x}\\log x$の約$5.43$倍である一方、実際の素数について<!--ref:preface#table-1-1|第{n}章 §{n}.2 の数値表-->[第1章 §1.2 の数値表](./ch01-preface.md#table-1-1)<!--/ref-->の$10^8$の行を見ると、実測の差は$\\operatorname{Li}(10^8) - \\pi(10^8) \\approx 753.33$にとどまっている。ただし$O(\\sqrt{x}\\log x)$（<!--ref:arithmetic-abel#def-2-4|第{n}章 定義 {n}.4-->[第2章 定義 2.4](./ch02-arithmetic-and-abel-summation.md#def-2-4)<!--/ref-->）の意味を取り違えてはならない。$1$つの有限点$x = 10^8$で比が$1$倍より大きい（たとえば模型の約$5.43$倍である）ことだけでは、$C = 6$のような定数が残るため$O(\\sqrt{x}\\log x)$は否定できず、否定の根拠はあくまで$x \\to \\infty$での比の発散$\\frac{x^{1/4}}{\\log x} \\to +\\infty$にある。逆に、有限の範囲で差が$753.33$のように$\\sqrt{x}\\log x$より小さく見えても、それだけでは先の桁で定数倍を超えない証明にはならない。$\\zeta(s)$の非自明零点がすべて直線$\\operatorname{Re}(s) = \\frac{1}{2}$上にあることから<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->が保証したのは、有限表の観察ではなく、半直線$x \\ge 2$の全域に共通のある定数$C > 0$で差$\\lvert\\pi(x) - \\operatorname{Li}(x)\\rvert$が一様に抑えられるという事実である。なお$q' \\ge 2$の一般化リーマン予想から従う算術級数中の素数誤差や導手に一様な指標和評価は、第XVII部（<!--ch:unconditional-consequences..least-nonresidue-primality-->[第87章](./ch87-consequences-for-primes.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->）で引き出す。

ここで<!--ref:grh-rh-completion#thm-81-2|定理 {n}.2-->[定理 81.2](#thm-81-2)<!--/ref-->が示す範囲と限界を明確に区切っておこう。第1に、本書の論証は前半で構築した解析・整数論・代数的保型形式とランダウ型片側帰着の上に、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の形式証明で与えられた上記の入力部品を結合して帰着を完結させたものであり、入力となった全定理を本書の紙幅だけで証明したわけではない。第2に、結論の対象は$\\zeta(s)$とすべてのディリクレ$L$関数$L(s, \\chi)$に限られ、一般の代数体のデデキントゼータ関数や保型$L$関数に対するGRH（<!--ch:abelian-dedekind-short-intervals-->[第88章](./ch88-abelian-fields-and-short-interval-primes.md)<!--/ch-->や<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->で射程を整理する）まで自動的に従うわけではない。第3に、原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)および固定短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)のLean 4コードに対する形式検証の完了（本書の記述そのものを形式検証したわけではない）と、学術誌での査読やクレイ数学研究所の公式規定に基づく認定とは別の段階に属する（<!--ch:verification-stages-->[第86章](./ch86-verification-stages.md)<!--/ch-->で詳しく扱う）。

なお本章で第XV部の主経路である[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の二次ひねり帰着は完了しており、次章から始まる第XVI部（<!--ch:original-main-inequality-cells..verification-stages-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->）はこの論証の不足や未証明の隙間を後から補うための章ではない。次章<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->では、原版解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26)v2が採る$\\zeta(s)$単体の長い窓（<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->）における主要不等式$(M)$を独立の比較経路として対比し、続く<!--ch:lean-verification..verification-stages-->[第84章](./ch84-lean-formal-verification.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->で原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)および固定短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)のLean 4コードを対象に定義・非循環性・公理と検算記録の監査を行う。

---

<a id="sec-81-4"></a>
## §81.4 演習問題

---

<a id="col-81-01"></a>
::: info 章末余白コラム：1859年の問いから2026年の形式証明へ
1859年11月にベルリン科学アカデミーへ提出された論文[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)（pp. 671–680）で、リーマンは$s = \\frac{1}{2} + it$に関する整関数$\\xi(t)$のすべての零点$t$が実数であるという予想（現代の複素変数$s$では$\\zeta(s)$の非自明零点がすべて$\\operatorname{Re}(s) = \\frac{1}{2}$上に並ぶというリーマン予想）を記しつつ、当時は厳密な証明には至らなかったことを書き残した。その後、整関数の分解や素数定理を経て、本章の帰着を直接支えた3つの道具が現代へ連なっている。

第1に、1905年にランダウが発表した非負係数の収束軸上における実点特異性定理（[\`[Lan1905]\`](../references/bibliography.md#bib-lan1905)）がある。これがなければ、$mR \\le 128\\mathcal{E}$という絶対値のない片側不等式だけで実極を退ける<!--ref:grh-rh-completion#sec-81-2|§{n}.2-->[§81.2](#sec-81-2)<!--/ref-->の帰着は成り立たなかった。

第2に、1946年にベーレントが$3$項等差数列を避けるために構成した高次元球面（[\`[Beh1946]\`](../references/bibliography.md#bib-beh1946)）がある。これが<!--ch:behrend-iwasawa-tower-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->で$p \\le L$や$2e < \\ell_0$（正奇数$e$）といった同章の条件内において不活性素数の軌道衝突を半数以下に抑え、疎集合$T \\subseteq \\Phi_-$だけで$\\kappa = \\frac{a}{x}$、$\\Phi$全体の残り$\\Phi \\setminus T$で$\\kappa = \\frac{a}{x_1}$とおく$2$尺度構成の土台になった。

第3に、ラリスによる1984年のテータリフトの単射性研究（[\`[Ral84]\`](../references/bibliography.md#bib-ral84)）、および1987年のピアテツキ＝シャピロとの二重化法（[\`[PSR87]\`](../references/bibliography.md#bib-psr87)）と単独講義録の内積公式（[\`[Ral87]\`](../references/bibliography.md#bib-ral87)）がある。これらが<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->でグラム行列式の比をヘッケ$L$値の比へ結び付ける道を開いた。

2026年11月20日、アルポゲは内部版Claudeとの共同作業により作成した、リーマン予想（RH）およびディリクレ$L$関数の一般化リーマン予想（GRH）のLean 4形式証明と概説ノート\`remark.pdf\`を公開した（[\`[Alp26]\`](../references/bibliography.md#bib-alp26)）。翌11月21日にはLean FRO & Mathlib Initiativeの共同声明（[\`[LeanFRO26]\`](../references/bibliography.md#bib-leanfro26)）が公表され、この原版コードがエラーなくコンパイルされ、\`Mathlib\`に登録された\`RiemannHypothesis\`の命題と一致して証明検査を通過したことが確認された（依存公理が標準3公理のみであることや原版・固定短縮版の独立検算記録は[\`[Sut26]\`](../references/bibliography.md#bib-sut26)に報告されており、詳細は<!--ch:verification-stages-->[第86章](./ch86-verification-stages.md)<!--/ch-->で扱う）。

その4日後の11月25日、サーナウは[\`[Alp26]\`](../references/bibliography.md#bib-alp26)の形式証明を整理・圧縮した短縮・再構成版\`grh-lean\`を公開し（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)）、これが本章で辿った主要不等式$(\\star)$と二尺度分解・実数補間の骨格を与えている（あわせてルビンスタイン[\`[Rub26]\`](../references/bibliography.md#bib-rub26)による短縮版解説と原版ゼータ専用解説が公開されている）。なお2026年12月4日にはクレイ数学研究所が公式声明（[\`[CMI26]\`](../references/bibliography.md#bib-cmi26)）を出し、計算機による形式検証の完了と人間の数学者による理解・学術的検証とは区別されることを表明した（賞の規定や査読・受容の段階については<!--ch:verification-stages-->[第86章](./ch86-verification-stages.md)<!--/ch-->で扱う）。私たちが本章で1行ずつ確かめた$n \\le d_T$と$h_{\\mathrm{main}} \\ge 0$の符号、定数$c_{q_0}$の相殺、床関数の補間評価、そして$\\rho \\mapsto 1 - \\overline{\\rho}$の鏡像対称性は、機械が検証した骨格を人間の手で腑に落とす作業そのものである。
:::
`,n=`# 第<!--chnum:grh-rh-completion-->81<!--/chnum-->章 演習問題

<a id="exr-81-1"></a>
### 問題 81.1（計算・証明｜★★☆）
<!--ref:grh-rh-completion#sec-81-1|第{n}章 §{n}.1-->[第81章 §81.1](../chapters/ch81-two-scale-interpolation-and-grh-completion.md#sec-81-1)<!--/ref-->における第2尺度の選択と、自然数点から実数点への直接補間を詳しく調べよ。

1. 実数定数$A \\ge 1$を固定し、実数変数$x > 1$に対して多項式尺度$u = x^A$（許容データではない）を考える。無条件の対数任意冪評価\`New.eventually_abs_primeRemainder_le\`が与える上界$(\\log u)^{-B} = (A\\log x)^{-B}$は、任意の固定した$A \\ge 1$、$B \\in \\mathbb{N}$、および任意の冪$\\delta > 0$に対して

   $$
   \\lim_{x \\to \\infty} \\frac{(A\\log x)^{-B}}{x^{-\\delta}} = +\\infty
   $$

   を満たし、とくに式\`(81.1)\`の冪減衰$x^{-1/2 + 6\\varepsilon}$よりも必ず大きくなることを証明せよ。

2. $q_0 = 4,\\ d = 7$（$\\gcd(4, 7) = 1,\\ \\varphi(4) = 2$）のとき、実数区間$[4, 5)$および$[5, 6)$の上で補間差$D(u) := R_4(u) - R_4(\\lfloor u\\rfloor)$を$u$の具体的な関数として書き下せ。次に、$D(u)$が各半開区間で連続かつ開区間$(4, 5), (5, 6)$上で微分可能（左端点では右微分可能）であり$u = 5$では不連続であることを確認し、初等不等式$e < 2.8$を用いて開区間上の導関数$D'(u)$の符号を調べよ。さらに各半開区間上での$\\sup D(u)$の値と最大値達成の有無を決定したうえで、<!--ref:grh-rh-completion#lem-81-1|第{n}章 補題 {n}.1-->[第81章 補題 81.1](../chapters/ch81-two-scale-interpolation-and-grh-completion.md#lem-81-1)<!--/ref-->の一般上界$\\frac{2\\log\\lfloor u\\rfloor}{\\lfloor u\\rfloor}$と比較せよ。

::: details ヒント
1. $x^\\delta = \\exp(\\delta\\log x)$に対して指数関数の冪級数展開による多項式下界（たとえば$v > 0$で$e^v > \\frac{v^{B+1}}{(B+1)!}$）を用いると初等的に比較できます。
2. $1 \\le \\nu \\le 5$で$\\nu \\equiv 1 \\pmod 4$となる素数冪を探し、$\\bmod\\,7$の平方剰余の列挙から$\\chi_{-7}(\\nu)$の値を定めて<!--ref:grh-rh-completion#lem-81-1|第{n}章 補題 {n}.1-->[第81章 補題 81.1](../chapters/ch81-two-scale-interpolation-and-grh-completion.md#lem-81-1)<!--/ref-->の等式へ代入します。
:::

::: details 解答
1. 任意の正の実数$v > 0$と自然数$B \\in \\mathbb{N}$に対し、指数関数の冪級数展開のすべての項は正であるから、$(B + 1)$次項だけを残せば$e^v > \\frac{v^{B+1}}{(B+1)!}$が成り立つ。$x > 1$に対して$v := \\delta\\log x > 0$を代入すると、

   $$
   x^\\delta = e^{\\delta\\log x} > \\frac{\\delta^{B+1}}{(B+1)!}(\\log x)^{B+1}
   $$

   を得る。したがってすべての$x > 1$に対し、

   $$
   \\frac{(A\\log x)^{-B}}{x^{-\\delta}} = \\frac{x^\\delta}{A^B (\\log x)^B} > \\frac{\\delta^{B+1}}{A^B (B+1)!}\\log x
   $$

   が成り立つ。$\\frac{\\delta^{B+1}}{A^B(B+1)!} > 0$は$x$に依存しない正定数であり、$\\lim_{x \\to \\infty} \\log x = +\\infty$ゆえ、

   $$
   \\lim_{x \\to \\infty} \\frac{(A\\log x)^{-B}}{x^{-\\delta}} = +\\infty
   $$

   が証明された。

   とくに$\\delta = \\frac{1}{2} - 6\\varepsilon > 0$をとれば、この対数任意冪評価$(\\log u)^{-B}$を用いる限り、いかなる多項式尺度$u = x^A$でも式\`(81.1)\`の冪減衰$O(x^{-1/2 + 6\\varepsilon})$には届かず、超多項式的な尺度が必要になる（<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](../chapters/ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->の$x_1 = \\lfloor\\exp(x^{\\varepsilon/6})\\rfloor$は、<!--ref:main-inequality#sec-80-1|第{n}章 §{n}.1-->[第80章 §80.1](../chapters/ch80-main-inequality-and-completion.md#sec-80-1)<!--/ref-->の$(\\log x_1)^2 = o(\\log b)$と<!--ref:grh-rh-completion#sec-81-1|§{n}.1-->[§81.1](../chapters/ch81-two-scale-interpolation-and-grh-completion.md#sec-81-1)<!--/ref-->の$x_1 \\ge \\exp(x^{\\varepsilon/12})$を両立させる具体的な選び方の$1$つである）。

2. $q_0 = 4,\\ d = 7$（$\\varphi(4) = 2$）において、$1 \\le \\nu \\le 5$かつ$\\nu \\equiv 1 \\pmod 4$を満たす整数は$\\nu = 1$と$\\nu = 5$のみである。$\\Lambda(1) = 0$より$\\lambda_4(1) = 0$である。また$\\bmod\\,7$の非零平方剰余をすべて列挙すると$(\\pm 1)^2 \\equiv 1$、$(\\pm 2)^2 \\equiv 4$、$(\\pm 3)^2 \\equiv 2$の$\\{1, 2, 4\\}$であり、$5 \\notin \\{1, 2, 4\\}$かつ$5$は素数ゆえ<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](../chapters/ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->より$\\chi_{-7}(5) = \\left(\\frac{5}{7}\\right) = -1$、したがって$\\lambda_4(5) = 2\\log 5$となる。

   <!--ref:grh-rh-completion#lem-81-1|第{n}章 補題 {n}.1-->[第81章 補題 81.1](../chapters/ch81-two-scale-interpolation-and-grh-completion.md#lem-81-1)<!--/ref-->の等式へそれぞれ代入する。

   - **区間$[4, 5)$**：$\\lfloor u\\rfloor = 4$であり、$\\sum_{1 \\le \\nu \\le 4} \\lambda_4(\\nu) = 0$ゆえ、

     $$
     D(u) = -\\frac{\\log(u/4)}{2} \\qquad (4 \\le u < 5).
     $$

     これは$[4, 5)$上で連続であり、開区間$(4, 5)$上では微分可能で$D'(u) = -\\frac{1}{2u} < 0$（左端点$u = 4$での右微分係数も$-\\frac{1}{8} < 0$）となる。よって$D$は$[4, 5)$上で狭義単調減少し、左端点$u = 4$で最大値$0$をとる：

     $$
     \\sup_{u \\in [4, 5)} D(u) = D(4) = 0 < \\frac{2\\log 4}{4} = \\log 2 \\approx 0.693.
     $$

     なお左極限は$\\lim_{u \\to 5-} D(u) = -\\frac{1}{2}\\log\\frac{5}{4} < 0$である。

   - **区間$[5, 6)$**：$\\lfloor u\\rfloor = 5$であり、$\\sum_{1 \\le \\nu \\le 5} \\lambda_4(\\nu) = \\lambda_4(5) = 2\\log 5$ゆえ、

     $$
     D(u) = (2\\log 5)\\left(\\frac{1}{5} - \\frac{1}{u}\\right) - \\frac{\\log(u/5)}{2} \\qquad (5 \\le u < 6).
     $$

     まず$D(5) = 0 \\ne -\\frac{1}{2}\\log\\frac{5}{4} = \\lim_{u \\to 5-} D(u)$であるため、$D(u)$は$u = 5$で不連続である。半開区間$[5, 6)$上では連続であり、開区間$(5, 6)$上では微分可能で

     $$
     D'(u) = \\frac{2\\log 5}{u^2} - \\frac{1}{2u} = \\frac{4\\log 5 - u}{2u^2} \\qquad (5 < u < 6)
     $$

     となる（左端点$u = 5$での右微分係数は$\\frac{4\\log 5 - 5}{50}$である）。ここで$e < 2.8$より$e^3 < 2.8^3 = 21.952 < 25 = 5^2$であるから、対数をとって$3 < 2\\log 5$、すなわち$6 < 4\\log 5$が成り立つ。

     したがって開区間$(5, 6)$上のすべての$u$で$4\\log 5 - u > 4\\log 5 - 6 > 0$すなわち$D'(u) > 0$（左端点$u = 5$での右微分係数も正）となり、$D(u)$は$[5, 6)$上で狭義単調増加である。ゆえに$[5, 6)$内に最大値は存在せず、上限は左極限$u \\to 6-$としてのみ

     $$
     \\sup_{u \\in [5, 6)} D(u) = \\lim_{u \\to 6-} D(u) = \\frac{\\log 5}{15} - \\frac{\\log(6/5)}{2}
     $$

     と定まる。これと<!--ref:grh-rh-completion#lem-81-1|補題 {n}.1-->[補題 81.1](../chapters/ch81-two-scale-interpolation-and-grh-completion.md#lem-81-1)<!--/ref-->の一般上界$\\frac{2\\log 5}{5}$を比べると、$\\frac{\\log 5}{15} - \\frac{\\log(6/5)}{2} < \\frac{\\log 5}{15} < \\frac{2\\log 5}{5}$となり、一般上界より遥かに小さい（$\\frac{\\log 5}{15} - \\frac{\\log 1.2}{2} \\approx 0.016$に対し$\\frac{2\\log 5}{5} \\approx 0.644$）。$\\blacksquare$
:::

---

<a id="exr-81-2"></a>
### 問題 81.2（推論・証明｜★★★）
<!--ref:grh-rh-completion#sec-81-2|第{n}章 §{n}.2-->[第81章 §81.2](../chapters/ch81-two-scale-interpolation-and-grh-completion.md#sec-81-2)<!--/ref-->における補助法$q_0 = 18480$の主指標と$\\zeta(s)$の関係、および片側不等式の向きについて次の各問に答えよ。

1. $q' = 1$のとき補助法は$q_0 = 18480 = 2^4 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11$であり、主指標$\\chi_{0, 18480}$の$L$関数は

   $$
   L(s, \\chi_{0, 18480}) = \\zeta(s)\\prod_{p \\in \\{2, 3, 5, 7, 11\\}}(1 - p^{-s})
   $$

   である。この関数について次の各項目を示せ。
   - (i) $s = 1$における単純極の留数。
   - (ii) $s = 0$における零点位数。
   - (iii) すべての追加零点（$1 - p^{-s} = 0$となる点であり、かつ$\\zeta(s) \\ne 0$であること）の集合と重複度、ならびに開臨界帯$0 < \\operatorname{Re}(s) < 1$における零点集合と重複度が$\\zeta(s)$のそれと完全に一致すること。

2. 正整数$q_0 \\in \\mathbb{N}$、$\\gcd(q_0, d) = 1$なる素数$d \\equiv 7 \\pmod 8$、および実数$\\beta \\in (\\frac{1}{2}, 1)$を固定する。いまある閾値$X_d \\ge 1$以上のすべての実数$u \\ge X_d$で、<!--ref:grh-rh-completion#thm-81-1|第{n}章 定理 {n}.1-->[第81章 定理 81.1](../chapters/ch81-two-scale-interpolation-and-grh-completion.md#thm-81-1)<!--/ref-->の上からの片側評価ではなく逆向きの**下からの片側評価**$R_{q_0}(u) \\ge -u^{\\beta - 1}$のみが得られたとする。そこで$B(u) := u\\bigl(u^{\\beta - 1} + R_{q_0}(u)\\bigr)$（$u \\ge 1$；$u \\ge X_d$で$B(u) \\ge 0$）とおき、整関数部分$K_0(s) := \\int_1^{X_d} B(u)u^{-s - 1}\\,du$および非負尾部積分$K_\\infty(s) := \\int_{X_d}^\\infty B(u)u^{-s - 1}\\,du$を定め、$K_\\infty(s)$の収束軸（<!--ref:landau-positivity#def-42-1|第{n}章 定義 {n}.1-->[第42章 定義 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#def-42-1)<!--/ref-->）を$\\sigma_c$とする。
   - (i) まず$\\operatorname{Re}(s) > 1$でメリン変換$M_B(s) := \\int_1^\\infty B(u)u^{-s - 1}\\,du$を計算し、右辺が与える有理型接続が$\\operatorname{Re}(s) > \\max(\\beta, \\sigma_c)$上で$K_0(s) + K_\\infty(s)$と一致することを示せ。
   - (ii) もし$\\beta < \\sigma_c < 1$かつ$N_{\\mathrm{tw}}(\\sigma_c) = 0,\\ N_{\\mathrm{un}}(\\sigma_c) \\ge 1$であったとしても、$\\lim_{\\sigma \\to \\sigma_c+}\\bigl(K_0(\\sigma) + K_\\infty(\\sigma)\\bigr) = +\\infty$となって尾部非負性$B(u) \\ge 0$（$u \\ge X_d$）と矛盾せず、この留数符号の議論では実極$\\sigma_c$を排除できないことを証明せよ。

::: details ヒント
1. 留数は有限積の$s = 1$での値から求まります。$s = 0$での$\\zeta(0)$は<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->、純虚軸上の$\\zeta(it)$（$t \\ne 0$）の非零性は<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](../chapters/ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->と<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->の対称性、対数比の無理性は<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->を用います。
2. (i)では<!--ref:quadratic-twist-reduction#prop-51-1|第{n}章 命題 {n}.1-->[第51章 命題 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref--> (2)と<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->・<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](../chapters/ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->で一致領域を延ばし、(ii)では<!--ref:quadratic-twist-reduction#prop-51-1|同命題-->[同命題](../chapters/ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref--> (3)から$s = \\sigma_c$における留数の符号を調べます。
:::

::: details 解答
1. $L(s, \\chi_{0, 18480}) = \\zeta(s)\\prod_{p \\in \\{2, 3, 5, 7, 11\\}}(1 - p^{-s})$は<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](../chapters/ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (1)より$\\mathbb{C} \\setminus \\{1\\}$上正則である。

   **(i) $s = 1$での留数**：$\\zeta(s)$は$s = 1$に留数$1$の単純極をもち、有限積は$s = 1$で正則ゆえ、留数は

   $$
   \\begin{aligned}
   \\operatorname{Res}_{s = 1} L(s, \\chi_{0, 18480})
   &= \\prod_{p \\in \\{2, 3, 5, 7, 11\\}} \\left(1 - \\frac{1}{p}\\right) \\\\
   &= \\frac{1}{2} \\cdot \\frac{2}{3} \\cdot \\frac{4}{5} \\cdot \\frac{6}{7} \\cdot \\frac{10}{11} \\\\
   &= \\frac{16}{77}
   \\end{aligned}
   $$

   である。

   **(ii) $s = 0$での零点位数**：<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->より$\\zeta(0) = -\\frac{1}{2} \\ne 0$であるから$\\operatorname{ord}_0(\\zeta) = 0$である。各素数$p \\in \\{2, 3, 5, 7, 11\\}$に対して$g_p(s) := 1 - p^{-s}$は$g_p(0) = 0$、$g_p'(0) = \\log p \\ne 0$ゆえ$\\operatorname{ord}_0(g_p) = 1$の単純零点をもつ。よって重複度は

   $$
   \\operatorname{ord}_0\\bigl(L(\\cdot, \\chi_{0, 18480})\\bigr) = 0 + 5 \\times 1 = 5
   $$

   となる。

   **(iii) 追加零点集合と臨界帯での一致**：各因子$1 - p^{-s}$は整関数であり、$1 - p^{-s} = 0 \\iff e^{-s\\log p} = 1 \\iff s\\log p \\in 2\\pi i\\mathbb{Z}$である。よって有限積の零点集合は

   $$
   Z_{\\mathrm{add}} = \\bigcup_{p \\in \\{2, 3, 5, 7, 11\\}} \\left\\{\\frac{2\\pi i k}{\\log p} : k \\in \\mathbb{Z}\\right\\} \\subset \\{\\operatorname{Re}(s) = 0\\}
   $$

   である。これらすべての点$s \\in Z_{\\mathrm{add}}$において$\\zeta(s) \\ne 0$が成り立つ理由は次の通りである：
   - **$s = 0$のとき**：上述の通り$\\zeta(0) = -\\frac{1}{2} \\ne 0$である。
   - **$s = it$（$t \\in \\mathbb{R} \\setminus \\{0\\}$）のとき**：<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](../chapters/ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (1)より$\\zeta(1 - it) \\ne 0$である。もし$\\zeta(it) = 0$ならば$it \\notin \\{-2m : m \\in \\mathbb{N}\\}$は非自明零点となり、関数等式に基づく<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (1), (3)の対称性$s \\mapsto 1 - s$から$\\zeta(1 - it) = 0$が従い矛盾する。よって$\\zeta(it) \\ne 0$である。

   したがって$Z_{\\mathrm{add}}$の点はすべて真に有限積から生じる追加零点である。さらに相異なる素数$p_1 \\ne p_2$に対し、もし$\\frac{\\log p_1}{\\log p_2} = \\frac{a}{b}$（$a, b \\in \\mathbb{N}$）と有理数になったとすれば$p_1^b = p_2^a$となり素因数分解の一意性（<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->）に反するから、$\\frac{\\log p_1}{\\log p_2}$は無理数である。ゆえに$k \\ne 0$の点は異なる$p$間で重複せずすべて重複度$1$の単純零点、$k = 0$（$s = 0$）のみ重複度$5$となる。

   最後に、$Z_{\\mathrm{add}}$はすべて$\\operatorname{Re}(s) = 0$上に乗っているため、開臨界帯$0 < \\operatorname{Re}(s) < 1$上ではすべての因子$1 - p^{-s}$が正則かつ非零であり、

   $$
   \\operatorname{ord}_\\rho\\bigl(L(\\cdot, \\chi_{0, 18480})\\bigr) = \\operatorname{ord}_\\rho(\\zeta) \\qquad (0 < \\operatorname{Re}(\\rho) < 1)
   $$

   が成り立つ。

2. **(i) 有理型接続と収束積分の一致**：$B(u) := u\\bigl(u^{\\beta - 1} + R_{q_0}(u)\\bigr) = u^\\beta + u R_{q_0}(u)$（$u \\ge 1$）とおく。<!--ref:quadratic-twist-reduction#prop-51-1|第{n}章 命題 {n}.1-->[第51章 命題 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref--> (1)より$B$は$[1, \\infty)$上連続であり、$\\operatorname{Re}(s) > 1$（$> \\beta$）において同命題(2)より積分$\\int_1^\\infty R_{q_0}(u)u^{-s}\\,du = I_{q_0}(s)$および$\\int_1^\\infty u^{\\beta - s - 1}\\,du = \\frac{1}{s - \\beta}$が絶対収束するため、

   $$
   \\begin{aligned}
   M_B(s)
   &= \\int_1^\\infty u^{\\beta - s - 1}\\,du + \\int_1^\\infty R_{q_0}(u)u^{-s}\\,du \\\\
   &= \\frac{1}{s - \\beta} + I_{q_0}(s) \\qquad (\\operatorname{Re}(s) > 1)
   \\end{aligned}
   $$

   が成り立つ。

   いま仮定から$u \\ge X_d$で$B(u) \\ge 0$であり、$\\operatorname{Re}(s) > 1$で収束するため$K_\\infty(s)$の収束軸は$\\sigma_c \\le 1$を満たす。<!--ref:landau-positivity#cor-42-1|第{n}章 系 {n}.1-->[第42章 系 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref--> (1)より$K_0(s)$は$\\mathbb{C}$上の整関数、<!--ref:landau-positivity#thm-42-1|定理 {n}.1-->[定理 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (2)より$K_\\infty(s)$は開半平面$\\{\\operatorname{Re}(s) > \\sigma_c\\}$上で収束して正則関数を定める。したがって和$K_0(s) + K_\\infty(s)$は領域$\\Omega := \\{\\operatorname{Re}(s) > \\max(\\beta, \\sigma_c)\\}$上で正則であり、部分領域$\\{\\operatorname{Re}(s) > 1\\} \\subseteq \\Omega$上で有理型関数$\\frac{1}{s - \\beta} + I_{q_0}(s)$に一致する。有理型関数の一致の定理（<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](../chapters/ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->）により、

   $$
   K_0(s) + K_\\infty(s) = \\frac{1}{s - \\beta} + I_{q_0}(s)
   $$

   は$\\{\\operatorname{Re}(s) > \\max(\\beta, \\sigma_c)\\}$全域で成り立つ。

   **(ii) 留数符号と極限**：仮に$\\beta < \\sigma_c < 1$かつ$N_{\\mathrm{tw}}(\\sigma_c) = 0,\\ N_{\\mathrm{un}}(\\sigma_c) \\ge 1$となったとする。任意の実数$\\sigma > \\sigma_c$は$\\sigma > \\max(\\beta, \\sigma_c)$を満たすため、(i)より$K_0(\\sigma) + K_\\infty(\\sigma) = \\frac{1}{\\sigma - \\beta} + I_{q_0}(\\sigma)$である。

   <!--ref:quadratic-twist-reduction#prop-51-1|第{n}章 命題 {n}.1-->[第51章 命題 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref--> (3)より$I_{q_0}(s)$の$s = \\sigma_c$における留数は

   $$
   \\kappa := \\operatorname{Res}_{s = \\sigma_c} I_{q_0}(s) = \\frac{N_{\\mathrm{un}}(\\sigma_c)}{\\varphi(q_0)\\,\\sigma_c(1 - \\sigma_c)} > 0
   $$

   であり、$\\frac{1}{s - \\beta}$は$s = \\sigma_c > \\beta$で正則ゆえ、$\\frac{1}{s - \\beta} + I_{q_0}(s)$から主要部$\\frac{\\kappa}{s - \\sigma_c}$を引いた関数は$s = \\sigma_c$に除去可能特異点をもつ（<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](../chapters/ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->）。したがって$\\sigma_c$の開近傍で正則な関数$h(s)$を用いて

   $$
   \\frac{1}{s - \\beta} + I_{q_0}(s) = \\frac{\\kappa}{s - \\sigma_c} + h(s)
   $$

   と書け、$\\kappa > 0$から右極限は

   $$
   \\lim_{\\sigma \\to \\sigma_c+} \\bigl(K_0(\\sigma) + K_\\infty(\\sigma)\\bigr) = \\lim_{\\sigma \\to \\sigma_c+}\\left(\\frac{\\kappa}{\\sigma - \\sigma_c} + h(\\sigma)\\right) = +\\infty
   $$

   と発散する。

   他方、$\\sigma \\to \\sigma_c+$で$K_0(\\sigma) \\to K_0(\\sigma_c) \\in \\mathbb{R}$は有限であり、非負尾部積分$K_\\infty(\\sigma) = \\int_{X_d}^\\infty B(u)u^{-\\sigma - 1}\\,du \\ge 0$は収束軸に向かって$+\\infty$へ発散し得るため、この発散は尾部非負性$B(u) \\ge 0$（$u \\ge X_d$）と矛盾しない（<!--ref:quadratic-twist-reduction#thm-51-2|第{n}章 定理 {n}.2-->[第51章 定理 51.2](../chapters/ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->で矛盾が生じたのは$I_{q_0}(s)$の前の符号が負で$-\\infty$発散が起きたからである）。よってこの留数符号の議論では実極$\\sigma_c$を排除できない。$\\blacksquare$
:::
`,r={};export{r as figures,n as rawExerciseMarkdown,e as rawMarkdown};
