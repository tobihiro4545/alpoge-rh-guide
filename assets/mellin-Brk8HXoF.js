const n=`# 第<!--chnum:mellin-->22<!--/chnum-->章 対数スケールのメリン変換——基本帯領域の正則性とメリン反転公式

<!--ch:improper-schwartz..poisson-theta-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)〜[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->を通じて、私たちは加法群$(\\mathbb{R}, +)$上の関数を純粋な波$e^{2\\pi i x y}$へと分解し、また復元する**フーリエ変換**・**フーリエ反転公式**・**ポアソン和公式**・ヤコビのテータ反転$\\theta(1/t) = \\sqrt{t}\\,\\theta(t)$を確立した。

ところが素数分布の解析では、変数は足し算ではなく**掛け算の世界**（乗法群$(\\mathbb{R}_{>0}, \\times)$）で動く。たとえば<!--ref:zeta-wall#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref-->で導いた

$$
-\\frac{\\zeta'(s)}{\\zeta(s)} = s \\int_1^\\infty \\frac{\\psi(x)}{x^{s + 1}}\\,dx \\qquad (s > 1)
$$

や素数冪和のディリクレ級数$\\sum \\Lambda(n)n^{-s}$では、平行移動$x + m$ではなくスケール比$x/n$やべき乗$x^{-s}$が主役になり、積分の背後でも掛け算に対して不変な測度$\\frac{dx}{x}$が働いている<!--mn:mn-22-1-->。しかも<!--ch:zeta-wall-->[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->の段階では、階段関数$\\psi(x)$から$-\\zeta'(s)/\\zeta(s)$を作る「順方向の積分」しか手元になく、複素平面上の対数微分$-\\zeta'(s)/\\zeta(s)$や$\\Gamma(s)$から元の正の実軸上の関数$f(x)$を取り戻す逆変換をまだ持っていなかった。

::: margin mn-22-1 | 掛け算を足し算に翻訳する | 掛け算に対して不変な測度$\\frac{dx}{x}$
微分積分学において$\\frac{d}{du} = x\\frac{d}{dx}$であり、$dx/x = du$です。したがって正の実軸$(0, \\infty)$上でスケール変換$x \\mapsto ax$（$a > 0$）を行うことは、対数座標$u = \\log x$の上で平行移動$u \\mapsto u + \\log a$を行うことと完全に等価です。
:::

そこで本章が解くべき問いは明確である。対数座標変換$x = e^u$（$u = \\log x$）によってフーリエ変換を正の実軸$(0, \\infty)$へ持ち込んだ**メリン変換**（Mellin transform）

$$
\\widetilde{f}(s) := \\int_0^\\infty f(x) x^{s - 1}\\,dx
$$

は、複素平面上のどのような帯領域で正則になり、どのような条件のもとで鉛直直線$\\operatorname{Re}(s) = c$上の複素線積分によって元の関数$f(x)$を復元できるのか。実に<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->で出会ったガンマ関数$\\Gamma(s) = \\int_0^\\infty e^{-x} x^{s - 1}\\,dx$（$\\operatorname{Re}(s) > 0$）は$f(x) = e^{-x}$のメリン変換そのものであり、<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->の$\\Gamma(s)\\zeta(s) = \\int_0^\\infty \\frac{x^{s - 1}}{e^x - 1}\\,dx$（$\\operatorname{Re}(s) > 1$）も、後章（<!--ch:riemann-1859..riemann-prime-formula-->[第28章](./ch28-reading-riemann-1859.md)〜[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->）でリーマンがテータ関数$\\frac{1}{2}(\\theta(x) - 1)$から$\\xi(s)$を導く積分も、すべてこのメリン変換の言葉で統一される。

本章ではまず基本帯領域の正則性とメリン反転公式・メリン＝パーセバル等式・カエン＝メリン積分を証明し、続く<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->でコンパクト台窓関数と軟化子によって素数冪和の絶対収束ペロン表示を組み立てる土台を整える。

---

<a id="sec-22-1"></a>
## §22.1 対数座標変換$x = e^u$とメリン変換の基本帯領域

::: prereq
### 区分的連続関数と広義リーマン積分 | <!--ref:improper-integrals-fubini#def-18-1|第{n}章 §{n}.1 定義 {n}.1-->[第18章 §18.1 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref-->
有界閉区間上の区分的連続関数と実軸上の広義リーマン積分の基本性質。
### フーリエ変換と反転公式 | <!--ref:improper-schwartz#def-19-1|第{n}章 §{n}.1 定義 {n}.1-->[第19章 §19.1 定義 19.1](./ch19-improper-integrals-and-schwartz-space.md#def-19-1)<!--/ref-->・<!--ref:fourier#thm-20-1|第{n}章 §{n}.2 定理 {n}.1-->[第20章 §20.2 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->
実数直線上のフーリエ変換$\\widehat{g}(y) = \\int_{-\\infty}^\\infty g(u)e^{-2\\pi i u y}\\,du$と逆フーリエ核$e^{2\\pi i u y}$。
:::

まず、メリン変換と複素平面上の鉛直積分路を正確に定義する。その前に、なぜ収束域が「半平面」ではなく左右を挟まれた「帯領域」になり得るのかを、2つの具体的な関数で確かめておこう。

1. $f_1(x) = e^{-x}$の場合：$x \\to \\infty$では任意の$\\sigma = \\operatorname{Re}(s)$で指数減衰が勝つ一方、$x \\to 0+$では被積分関数の大きさが$e^{-x}x^{\\sigma - 1} \\sim x^{\\sigma - 1}$となるため、広義積分が絶対収束するには$\\sigma > 0$が必要十分である。ゆえに収束域は右半平面$\\{s \\in \\mathbb{C} : 0 < \\operatorname{Re}(s) < +\\infty\\}$になる。
2. $f_2(x) = \\frac{1}{1 + x}$の場合（<!--ref:residues#thm-9-4|第{n}章 定理 {n}.4-->[第9章 定理 9.4](./ch09-laurent-series-and-residues.md#thm-9-4)<!--/ref-->）：$x \\to 0+$での可積分性から$\\sigma > 0$が課されるだけでなく、$x \\to \\infty$では$\\frac{x^{\\sigma - 1}}{1 + x} \\sim x^{\\sigma - 2}$となるため$\\sigma - 2 < -1$すなわち$\\sigma < 1$も同時に課される。この結果、基本帯領域は有限幅の帯$\\{s \\in \\mathbb{C} : 0 < \\operatorname{Re}(s) < 1\\}$に限られる。

なお<!--ref:zeta-wall#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref-->の積分$\\int_1^\\infty \\psi(x)x^{-s-1}\\,dx$は、$f(x) = \\psi(x)\\mathbf{1}_{[1, \\infty)}(x)$に対する$\\widetilde{f}(-s)$（$\\operatorname{Re}(s) > 1$）にあたる。ここで$0 < x < 1$で$f(x) = 0$かつ$x \\to \\infty$で$f(x) = O(x)$という上界だけから言えるのは実部$c < -1$での絶対収束（収束範囲が$(-\\infty, -1)$を含むこと）までであり、$c = -1$での発散までは従わないが、<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->の$\\psi(x) \\asymp x$（$x \\ge 2$）の下界$\\psi(x) \\ge \\frac{\\log 2}{4}x$を合わせれば$c = -1$で$\\int_2^b \\psi(x)x^{-2}\\,dx \\ge \\frac{\\log 2}{4}\\log(b/2) \\to +\\infty$（$b \\to +\\infty$）と対数発散するため、絶対収束範囲は$(-\\infty, -1)$で限界となる。本書の記号規約に従い、メリン変換を$\\widetilde{f}(s)$、垂線$\\operatorname{Re}(s) = c$上の線積分を$\\frac{1}{2\\pi i}\\int_{(c)}$と表記する。

<a id="def-22-1"></a>
> **定義 22.1（メリン変換・収束帯と鉛直積分記号）**
> 関数$f \\colon (0, \\infty) \\to \\mathbb{C}$が任意の有界閉区間$[a, b] \\subset (0, \\infty)$上で区分的連続であるとき（このとき$f \\in \\mathrm{PC}_{\\mathrm{loc}}((0, \\infty))$と書く）、次のように定める。
>
> 1. **メリン変換（Mellin transform）**
>    複素数$s \\in \\mathbb{C}$に対して広義リーマン積分
>
>    $$
>    \\begin{aligned}
>    \\widetilde{f}(s)
>    &:= \\int_0^\\infty f(x) x^{s - 1}\\,dx \\\\
>    &= \\lim_{\\substack{a \\to 0+ \\\\ b \\to +\\infty}} \\int_a^b f(x) x^{s - 1}\\,dx
>    \\end{aligned}
>    $$
>
>    が収束するとき、これを$f$の**メリン変換**と呼ぶ。拡張実数$-\\infty \\le \\sigma_1 < \\sigma_2 \\le +\\infty$（すなわち$\\sigma_1 = -\\infty$や$\\sigma_2 = +\\infty$も許す）が存在して、すべての$c \\in (\\sigma_1, \\sigma_2)$に対し$\\int_0^\\infty \\lvert f(x)\\rvert x^{c - 1}\\,dx < \\infty$となるとき、開帯領域$S(\\sigma_1, \\sigma_2) := \\{s \\in \\mathbb{C} : \\sigma_1 < \\operatorname{Re}(s) < \\sigma_2\\}$を$f$の（絶対収束）**基本帯領域**と呼ぶ。
> 2. **対数座標とフーリエ変換との対応**
>    変数変換$x = e^u$（$u = \\log x \\in \\mathbb{R},\\ \\frac{dx}{x} = du$）のもとで、各$c \\in (\\sigma_1, \\sigma_2)$に対して関数$G_c \\colon \\mathbb{R} \\to \\mathbb{C}$を
>
>    $$
>    G_c(u) := f(e^u) e^{cu}
>    $$
>
>    とおく。このとき$s = c + 2\\pi i y$（$y \\in \\mathbb{R}$）とおけば、
>
>    $$
>    \\begin{aligned}
>    \\widetilde{f}(c + 2\\pi i y)
>    &= \\int_{-\\infty}^{\\infty} f(e^u) e^{cu} e^{2\\pi i u y}\\,du \\\\
>    &= \\widehat{G_c}(-y)
>    \\end{aligned}
>    $$
>
>    が成り立つ（<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->で定義した逆フーリエ核$e^{2\\pi i u y}$がそのまま現れる）。なお、この変数変換による対応は開帯領域$S(\\sigma_1, \\sigma_2)$がなくとも、単一の実数$c \\in \\mathbb{R}$に対して$\\int_0^\\infty \\lvert f(x)\\rvert x^{c - 1}\\,dx < \\infty$、すなわち単一の縦線$\\operatorname{Re}(s) = c$上の絶対収束さえ成り立てばその$c$でそのまま置換でき、<!--ex:mellin#exr-22-2|問題 {n}.2-->[問題 22.2](../exercises/ex22.md#exr-22-2)<!--/ex--> (3) でもこの形で用いる。
> 3. **鉛直積分記号**
>    実数$c \\in \\mathbb{R}$と関数$F \\colon \\{c + it : t \\in \\mathbb{R}\\} \\to \\mathbb{C}$（$t \\mapsto F(c + it) \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$）に対し、広義リーマン積分$\\int_{-\\infty}^{\\infty} F(c + it)\\,dt$が収束するとき、直線$\\operatorname{Re}(s) = c$を下から上へ辿る広義線積分を
>
>    $$
>    \\begin{aligned}
>    \\frac{1}{2\\pi i}\\int_{(c)} F(s)\\,ds
>    &:= \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} F(c + it)\\,dt \\\\
>    &= \\lim_{\\substack{T_1 \\to +\\infty \\\\ T_2 \\to +\\infty}} \\frac{1}{2\\pi}\\int_{-T_1}^{T_2} F(c + it)\\,dt
>    \\end{aligned}
>    $$
>
>    と定める（$s = c + it$と変数変換すれば$ds = i\\,dt$ゆえ$\\frac{ds}{2\\pi i} = \\frac{dt}{2\\pi}$である）。

メリン変換は「加法群のフーリエ変換を$x = e^u$で指数的に押し広げたもの」にすぎないから、よく見ると基本性質がことごとくフーリエ解析と複素解析から流れ出てくる。ここで一つだけ注意しておこう。フーリエ変換$\\widehat{g}(y)$は実軸$y \\in \\mathbb{R}$上で定義されるのに対し、メリン変換$\\widetilde{f}(s)$は**実部$c = \\operatorname{Re}(s)$を動かせる帯領域$S(\\sigma_1, \\sigma_2) \\subset \\mathbb{C}$上の正則関数**になる！ なぜ実軸の1次元変換から2次元の正則関数が生まれるのかといえば、重み因子$x^c = e^{cu}$が$c$を変えるたびに異なる指数的重みを掛け直した関数$G_c$のフーリエ像$\\widehat{G_c}(-y)$を同時に束ねているからである。この「縦軸$t$でフーリエ変換を行い、横軸$\\sigma$でコーシーの定理によって積分路を平行移動する」二刀流こそが、リーマン・ゼータ関数の明示公式を動かす心臓部にほかならない。

以下の定理で、帯領域上の正則性、フーリエ反転公式から導かれるメリン反転公式、2つの関数の積をスペクトル積へ移すメリン＝パーセバル等式、そしてガンマ関数を反転する**カエン＝メリン積分**（Cahen–Mellin integral）を証明する。この名称は1894年にディリクレ級数の和の解析へ導入した**ウジェーヌ・カエン**（Eugène Cahen、[\`[Cah1894]\`](../references/bibliography.md#bib-cah1894)）と変換論を体系化した**ヤルマル・メリン**（[\`[Mel1910]\`](../references/bibliography.md#bib-mel1910)）に因む。

---

<a id="sec-22-2"></a>
## §22.2 メリン反転公式・パーセバル等式とカエン＝メリン積分

::: prereq
### パラメータ付き広義積分の正則性定理 | <!--ref:identity-continuation#thm-8-4|第{n}章 §{n}.3 定理 {n}.4-->[第8章 §8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->
開領域上でパラメータ正則・広義一様支配される広義積分の正則性と積分記号下の微分。
### ガンマ積分の収束と複素スターリングの公式 | <!--ref:gamma-function#lem-12-1|第{n}章 §{n}.1 補題 {n}.1-->[第12章 §12.1 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->・<!--ref:stirling-jensen#thm-15-1|第{n}章 §{n}.2 定理 {n}.1-->[第15章 §15.2 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->
$\\operatorname{Re}(s) > 0$における$\\Gamma(s) = \\int_0^\\infty e^{-x}x^{s-1}\\,dx$の収束と、角領域における$\\operatorname{Log}\\Gamma(s)$の漸近展開・鉛直方向指数減衰。
### 広義二重積分の順序交換定理（絶対可積分型） | <!--ref:improper-integrals-fubini#thm-18-2|第{n}章 §{n}.3 定理 {n}.2-->[第18章 §18.3 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->
格子区分的連続性（<!--ref:improper-integrals-fubini#lem-18-1|補題 {n}.1-->[補題 18.1](./ch18-improper-integrals-and-fubini.md#lem-18-1)<!--/ref-->）・両方向の局所一様尾部優支配・絶対値の反復可積分性のもとでの順序交換。
### フーリエ反転公式 | <!--ref:fourier#thm-20-1|第{n}章 §{n}.2 定理 {n}.1-->[第20章 §20.2 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->
有界・連続かつ可積分でフーリエ像も可積分な関数の反転公式$f(u) = \\int_{-\\infty}^\\infty \\widehat{f}(y)e^{2\\pi i u y}\\,dy$。
### メリン変換と基本帯領域 | <!--ref:mellin#def-22-1|§{n}.1 定義 {n}.1-->[§22.1 定義 22.1](#def-22-1)<!--/ref-->
基本帯領域$S(\\sigma_1, \\sigma_2)$と対数変数$G_c(u) = f(e^u)e^{cu}$に対する$\\widetilde{f}(c + 2\\pi i y) = \\widehat{G_c}(-y)$。
:::

ところで、$\\widetilde{f}(s)$が基本帯領域で正則になりさえすれば、つねに鉛直積分$\\frac{1}{2\\pi i}\\int_{(c)}\\widetilde{f}(s)x^{-s}\\,ds$が絶対収束して元の$f(x)$へ戻るとは限らない。実際、鋭い切断階段$f(x) = \\mathbf{1}_{(0, 1]}(x)$をとると基本帯領域は$S(0, +\\infty)$で$\\widetilde{f}(s) = \\int_0^1 x^{s-1}\\,dx = \\frac{1}{s}$と正則になるが、任意の$c > 0$に対して$\\lvert\\widetilde{f}(c + it)\\rvert = (c^2 + t^2)^{-1/2} \\sim \\lvert t\\rvert^{-1}$となるため、縦方向の積分$\\int_{-\\infty}^\\infty \\lvert\\widetilde{f}(c + it)\\rvert\\,dt = +\\infty$と絶対可積分性が破綻し、空間側でも$x = 1$に不連続な跳びを持つ。

そこで以下の反転公式では、基本帯領域内の直線$\\operatorname{Re}(s) = c$（$c \\in (\\sigma_1, \\sigma_2)$）を1本とり、$G_c(u) = f(e^u)e^{cu}$の連続性・有界性とメリン像の縦方向可積分性$\\int_{-\\infty}^\\infty \\lvert\\widetilde{f}(c + it)\\rvert\\,dt < \\infty$を仮定する。$c$を基本帯領域内に選ぶだけで空間側の絶対可積分性$\\int_{-\\infty}^\\infty \\lvert G_c(u)\\rvert\\,du = \\int_0^\\infty \\lvert f(x)\\rvert x^{c - 1}\\,dx < \\infty$と$\\widehat{G_c}(y) = \\widetilde{f}(c - 2\\pi i y)$はすでに保証されているため、帯全体ではなく基本帯領域内の1つの$c$でこの2条件が揃えばフーリエ反転公式（<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref--> (2)）の仮定がすべて満たされ、すべての$x > 0$で$f(x)$を絶対収束積分として復元するのに十分となる。

また、この反転式$f(x) = \\frac{1}{2\\pi i}\\int_{(c)}\\widetilde{f}(s)x^{-s}\\,ds$に別の関数$g(x)$を掛けて$(0, \\infty)$上で積分し、積分順序を交換することを考えよう。積分中の$x^{-s}$は$x^{-s} = x^{(1 - s) - 1}$と書けるから、メリン変換の定義$\\int_0^\\infty g(x)x^{w - 1}\\,dx$と見比べれば、ゼータの関数等式などには一切頼らず指数のずれだけで相手側の変換に$\\widetilde{g}(1 - s)$が現れることが分かる。しかもここでは複素共役をとらない積$\\int_0^\\infty f(x)g(x)\\,dx$を扱うため、<!--ref:fourier#thm-20-2|第{n}章 定理 {n}.2-->[第20章 定理 20.2](./ch20-fourier-transform-and-inversion.md#thm-20-2)<!--/ref-->の内積$\\int_{-\\infty}^\\infty f(u)\\overline{g(u)}\\,du$とは形が異なる双線形な等式になる。さらに、指数窓$f(x) = e^{-x}$のメリン変換は$\\operatorname{Re}(s) > 0$で既知の$\\Gamma(s)$であるから、カエン＝メリン積分はスターリングの公式で$\\Gamma(c + it)$の縦方向可積分性を確かめて指数窓$e^{-x}$をそのまま戻す反転公式の特殊例にほかならない。これらを次の主定理で順に証明しよう。

<a id="thm-22-1"></a>
> **定理 22.1（メリン変換の正則性・反転公式・パーセバル等式・カエン＝メリン積分）**
> 関数$f \\in \\mathrm{PC}_{\\mathrm{loc}}((0, \\infty))$が基本帯領域$S(\\sigma_1, \\sigma_2)$（$\\sigma_1 < \\sigma_2$、ただし$\\sigma_1 = -\\infty$や$\\sigma_2 = +\\infty$も許す）を持つとする。すなわちすべての$c \\in (\\sigma_1, \\sigma_2)$に対して$\\int_0^\\infty \\lvert f(x)\\rvert x^{c - 1}\\,dx < \\infty$が成り立つとする。このとき以下が成立する：
>
> 1. **帯領域での正則性と項別微分**
>    $\\widetilde{f}(s)$は開帯領域$S(\\sigma_1, \\sigma_2)$上で正則であり、任意の階数$k \\in \\mathbb{Z}_{\\ge 0}$の導関数は
>
>    $$
>    \\widetilde{f}^{(k)}(s)
>    = \\int_0^\\infty f(x)(\\log x)^k x^{s - 1}\\,dx
>    $$
>
>    がすべての$s \\in S(\\sigma_1, \\sigma_2)$に対して広義積分の記号下で微分して与えられる。
> 2. **メリン反転公式（Mellin inversion formula）**
>    ある$c \\in (\\sigma_1, \\sigma_2)$に対して、関数$G_c(u) := f(e^u)e^{cu}$が$\\mathbb{R}$上で連続かつ有界であり（$G_c$の連続性のみが$f$の$(0, \\infty)$上の連続性と同値で、有界性は別）、さらに
>
>    $$
>    \\int_{(c)} \\lvert \\widetilde{f}(s)\\rvert\\,\\lvert ds\\rvert
>    := \\int_{-\\infty}^{\\infty} \\lvert \\widetilde{f}(c + it)\\rvert\\,dt
>    < \\infty
>    $$
>
>    を満たすとする。このときすべての$x > 0$に対して**メリン反転公式**
>
>    $$
>    f(x) = \\frac{1}{2\\pi i}\\int_{(c)} \\widetilde{f}(s)\\,x^{-s}\\,ds
>    $$
>
>    が絶対収束積分として成り立つ。
> 3. **メリン＝パーセバル等式（Mellin–Parseval identity）**
>    ある$c \\in (\\sigma_1, \\sigma_2)$に対して$f$が(2)の仮定（連続性・$G_c$の有界性および$\\int_{-\\infty}^\\infty \\lvert\\widetilde{f}(c + it)\\rvert\\,dt < \\infty$）を満たし、さらに別の関数$g \\in \\mathrm{PC}_{\\mathrm{loc}}((0, \\infty))$が$u \\mapsto g(e^u)e^{(1-c)u}$の有界性と$\\int_0^\\infty \\lvert g(x)\\rvert x^{-c}\\,dx < \\infty$を満たすとする。このとき$\\widetilde{g}(1 - s)$は$\\operatorname{Re}(s) = c$上で存在して有界であり、
>
>    $$
>    \\int_0^\\infty f(x)g(x)\\,dx
>    = \\frac{1}{2\\pi i}\\int_{(c)} \\widetilde{f}(s)\\,\\widetilde{g}(1 - s)\\,ds
>    $$
>
>    が成り立つ（両辺とも絶対収束する）。
> 4. **カエン＝メリン積分（Cahen–Mellin integral）**
>    任意の$c > 0$と$x > 0$に対して、絶対収束積分
>
>    $$
>    e^{-x} = \\frac{1}{2\\pi i}\\int_{(c)} \\Gamma(s)\\,x^{-s}\\,ds
>    $$
>
>    が成り立つ（右辺の積分値は$c > 0$に依らない）。

**証明.** **(1)** 任意の閉帯領域$S[c_1, c_2] := \\{s \\in \\mathbb{C} : c_1 \\le \\operatorname{Re}(s) \\le c_2\\}$（ただし$\\sigma_1 < c_1 < c_2 < \\sigma_2$）を考える。$s = \\sigma + it \\in S[c_1, c_2]$とすべての$x > 0$に対して$\\lvert x^{s-1}\\rvert = x^{\\sigma - 1} \\le x^{c_1 - 1} + x^{c_2 - 1}$が成り立つ（$0 < x \\le 1$では$x^{\\sigma - 1} \\le x^{c_1 - 1}$、$x \\ge 1$では$x^{\\sigma - 1} \\le x^{c_2 - 1}$である）ため、すべての$s \\in S[c_1, c_2]$で

$$
\\lvert f(x) x^{s - 1}\\rvert
\\le \\lvert f(x)\\rvert \\bigl(x^{c_1 - 1} + x^{c_2 - 1}\\bigr)
=: M(x)
$$

となる。$c_1, c_2 \\in (\\sigma_1, \\sigma_2)$より$\\int_0^\\infty M(x)\\,dx = \\int_0^\\infty \\lvert f(x)\\rvert x^{c_1 - 1}\\,dx + \\int_0^\\infty \\lvert f(x)\\rvert x^{c_2 - 1}\\,dx < \\infty$である。さらに$(0, \\infty)$の任意のコンパクト部分区間$[a, b]$上で$f(x)$は区分的連続であり、各連続小区間上で$(s, x) \\mapsto f(x)x^{s - 1}$は$s$について正則かつ同時連続（端点の片側極限を含めて連続延長可能）ゆえ、パラメータ付き広義積分の正則性定理（<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->）が内点領域$S(c_1, c_2)$上で適用でき、$\\widetilde{f}(s)$は$S(c_1, c_2)$上で正則かつ$\\widetilde{f}'(s) = \\int_0^\\infty f(x)(\\log x) x^{s - 1}\\,dx$が従う。$c_1, c_2$は任意ゆえ$S(\\sigma_1, \\sigma_2)$全体で正則となり、項別微分の高階式は同定理から$k$に関する帰納法で従う（<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->の結論により、$\\widetilde{f}^{(k)}(s)$の右辺に$\\partial_s^k (x^{s - 1}) = (\\log x)^k x^{s - 1}$がそのまま現れ、さらに$\\int_0^\\infty \\lvert f(x)(\\log x)^k x^{s-1}\\rvert\\,dx < \\infty$も$\\lvert\\log x\\rvert^k \\le C_{k,\\delta}(x^\\delta + x^{-\\delta})$を$(c_1-\\delta, c_2+\\delta) \\subset (\\sigma_1,\\sigma_2)$で使うことで同時に保証される）。

**(2)** 仮定の$c \\in (\\sigma_1, \\sigma_2)$に対し$G_c(u) := f(e^u)e^{cu}$とおくと、$G_c \\in C(\\mathbb{R})$かつ$\\mathbb{R}$上有界であり、

$$
\\int_{-\\infty}^{\\infty} \\lvert G_c(u)\\rvert\\,du
= \\int_0^\\infty \\lvert f(x)\\rvert x^{c - 1}\\,dx < \\infty
$$

が成り立つ。また<!--ref:mellin#def-22-1|定義 {n}.1-->[定義 22.1](#def-22-1)<!--/ref--> (2) より$\\widehat{G_c}(y) = \\widetilde{f}(c - 2\\pi i y)$であるから、$t = -2\\pi y$の置換によって

$$
\\int_{-\\infty}^{\\infty} \\lvert \\widehat{G_c}(y)\\rvert\\,dy
= \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\lvert \\widetilde{f}(c + it)\\rvert\\,dt < \\infty
$$

となる。ゆえに<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref--> (2)（フーリエ反転公式）の仮定がすべて満たされ、任意の$x > 0$に対して$u = \\log x$とおけば

$$
\\begin{aligned}
f(x) x^c
&= G_c(\\log x) \\\\
&= \\int_{-\\infty}^{\\infty} \\widehat{G_c}(y) e^{2\\pi i y \\log x}\\,dy \\\\
&= \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\widetilde{f}(c + it) x^{-it}\\,dt.
\\end{aligned}
$$

両辺に$x^{-c}$を掛けて$s = c + it$（$dt = \\frac{ds}{i}$）に戻せば、

$$
\\begin{aligned}
f(x)
&= \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\widetilde{f}(c + it) x^{-(c + it)}\\,dt \\\\
&= \\frac{1}{2\\pi i}\\int_{(c)} \\widetilde{f}(s)\\,x^{-s}\\,ds
\\end{aligned}
$$

を得る（被積分関数の絶対値積分は$\\frac{x^{-c}}{2\\pi}\\int_{-\\infty}^\\infty \\lvert\\widetilde{f}(c + it)\\rvert\\,dt < \\infty$ゆえ絶対収束である）。

**(3)** まず$G_c(u) = f(e^u)e^{cu}$と$H_{1-c}(u) := g(e^u)e^{(1-c)u}$とおくと、仮定より$H_{1-c} \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$は有界かつ$\\int_{-\\infty}^\\infty \\lvert H_{1-c}(u)\\rvert\\,du = \\int_0^\\infty \\lvert g(x)\\rvert x^{-c}\\,dx < \\infty$であり、任意の$s = c + it$に対して$\\widetilde{g}(1 - s) = \\int_0^\\infty g(x)x^{-c - it}\\,dx = \\int_{-\\infty}^\\infty H_{1-c}(u)e^{-itu}\\,du$が存在し、$\\lvert\\widetilde{g}(1 - s)\\rvert \\le \\int_0^\\infty \\lvert g(x)\\rvert x^{-c}\\,dx < \\infty$と一様有界である。したがって右辺も$\\int_{-\\infty}^\\infty \\lvert\\widetilde{f}(c+it)\\widetilde{g}(1-c-it)\\rvert\\,dt < \\infty$として絶対収束する。

次に2変数関数$\\Psi(t, u) := \\frac{1}{2\\pi}\\widetilde{f}(c + it)H_{1-c}(u)e^{-itu}$を$(t, u) \\in \\mathbb{R} \\times \\mathbb{R}$上で考える。$t \\mapsto \\widetilde{f}(c + it)$は連続有界かつ可積分（さらに$\\sup_{t\\in\\mathbb{R}}\\lvert\\widetilde{f}(c+it)\\rvert \\le \\int_0^\\infty \\lvert f(x)\\rvert x^{c-1}\\,dx < \\infty$）であり、$H_{1-c}$も$\\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$に属し有界かつ可積分であるため、$\\Psi$は<!--ref:improper-integrals-fubini#lem-18-1|第{n}章 補題 {n}.1-->[第18章 補題 18.1](./ch18-improper-integrals-and-fubini.md#lem-18-1)<!--/ref-->の格子区分的連続性および<!--ref:improper-integrals-fubini#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->の優支配条件・反復絶対可積分条件をすべて満たす。よって(2)の反転公式$f(e^u)e^{cu} = \\frac{1}{2\\pi}\\int_{-\\infty}^\\infty \\widetilde{f}(c + it)e^{-itu}\\,dt$と順序交換定理を順に適用すると、

$$
\\begin{aligned}
\\int_0^\\infty f(x) g(x)\\,dx
&= \\int_{-\\infty}^{\\infty} \\bigl(f(e^u)e^{cu}\\bigr) H_{1-c}(u)\\,du \\\\
&= \\int_{-\\infty}^{\\infty} \\left(\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\widetilde{f}(c + it)e^{-itu}\\,dt\\right) H_{1-c}(u)\\,du \\\\
&= \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\widetilde{f}(c + it) \\left(\\int_{-\\infty}^{\\infty} H_{1-c}(u)e^{-itu}\\,du\\right)dt \\\\
&= \\frac{1}{2\\pi i}\\int_{(c)} \\widetilde{f}(s)\\,\\widetilde{g}(1 - s)\\,ds
\\end{aligned}
$$

が得られる。

**(4)** $f(x) := e^{-x}$（$x > 0$）を考える。任意の$c > 0$に対して$\\int_0^\\infty e^{-x} x^{c - 1}\\,dx = \\Gamma(c) < \\infty$（<!--ref:gamma-function#lem-12-1|第{n}章 補題 {n}.1-->[第12章 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->）ゆえ基本帯領域は$(0, +\\infty)$であり、そこで$\\widetilde{f}(s) = \\Gamma(s)$が成り立つ。

$G_c(u) = e^{-e^u}e^{cu}$は$\\mathbb{R}$上連続であり、$y := e^u > 0$に対し$y^c e^{-y}$は$y = c$で最大値$(c/e)^c$をとるから$\\mathbb{R}$上有界である。ここでの実質的な確認事項は、縦方向の積分$\\int_{-\\infty}^\\infty \\lvert\\Gamma(c + it)\\rvert\\,dt < \\infty$を<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->（複素スターリングの公式）から導く点にある。以下$\\operatorname{Log}\\Gamma(s)$は<!--ref:stirling-jensen#def-15-1|第{n}章 定義 {n}.1-->[第15章 定義 15.1](./ch15-stirling-formula-and-jensen.md#def-15-1)<!--/ref-->で定めた$U_0 := \\mathbb{C} \\setminus (-\\infty, 0]$上の一価正則な枝（$e^{\\operatorname{Log}\\Gamma(s)} = \\Gamma(s)$ゆえ$\\operatorname{Re}(\\operatorname{Log}\\Gamma(s)) = \\log\\lvert\\Gamma(s)\\rvert$）とする。$c > 0$よりすべての$t \\in \\mathbb{R}$で$s = c + it$は右開半平面$\\{\\operatorname{Re}(s) > 0\\}$に含まれるため主値偏角は$\\lvert\\operatorname{Arg} s\\rvert < \\frac{\\pi}{2} \\le \\pi - \\frac{\\pi}{4}$であり、同定理（$\\delta = \\frac{\\pi}{4}$）より$\\lvert t\\rvert \\ge \\max(1, c)$に対して

$$
\\begin{aligned}
\\operatorname{Log}\\Gamma(s)
&= \\left(s - \\frac{1}{2}\\right)\\operatorname{Log}s - s \\\\
&\\quad + \\frac{1}{2}\\log(2\\pi) + O_c\\!\\left(\\frac{1}{\\lvert t\\rvert}\\right)
\\end{aligned}
$$

が成り立つ。$s = c + it$（$\\lvert t\\rvert \\ge \\max(1, c)$）に対し、$\\log\\lvert c + it\\rvert = \\log\\lvert t\\rvert + O_c(t^{-2})$、かつ$t < 0$も含めて主値偏角は

$$
\\begin{aligned}
\\operatorname{Arg}(c + it)
&= \\operatorname{sgn}(t)\\left(\\frac{\\pi}{2} - \\arctan\\!\\left(\\frac{c}{\\lvert t\\rvert}\\right)\\right) \\\\
&= \\operatorname{sgn}(t)\\frac{\\pi}{2} - \\frac{c}{t} + O_c(\\lvert t\\rvert^{-3})
\\end{aligned}
$$

（$-\\operatorname{sgn}(t)\\frac{c}{\\lvert t\\rvert} = -\\frac{c}{t}$および$0 < u \\le 1$での$\\arctan u = u + O(u^3)$による）であるから、実部をとれば

$$
\\begin{aligned}
\\log\\lvert\\Gamma(c + it)\\rvert
&= \\operatorname{Re}\\bigl(\\operatorname{Log}\\Gamma(c + it)\\bigr) \\\\
&= \\left(c - \\frac{1}{2}\\right)\\log\\lvert c + it\\rvert - t\\operatorname{Arg}(c + it) - c \\\\
&\\quad + \\frac{1}{2}\\log(2\\pi) + O_c\\!\\left(\\frac{1}{\\lvert t\\rvert}\\right) \\\\
&= \\left(c - \\frac{1}{2}\\right)\\log\\lvert t\\rvert - \\frac{\\pi}{2}\\lvert t\\rvert \\\\
&\\quad + \\frac{1}{2}\\log(2\\pi) + O_c\\!\\left(\\frac{1}{\\lvert t\\rvert}\\right)
\\end{aligned}
$$

となる（$-t \\cdot \\left(-\\frac{c}{t}\\right) = +c$と$-c$が$t > 0,\\ t < 0$の両方で相殺する<!--mn:mn-22-2-->！）。したがって$\\lvert t\\rvert \\ge \\max(1, c)$で$\\lvert\\Gamma(c + it)\\rvert \\ll_c \\lvert t\\rvert^{c - 1/2} e^{-\\frac{\\pi}{2}\\lvert t\\rvert}$であり、有界区間$[-\\max(1, c), \\max(1, c)]$上で連続有界ゆえ$\\int_{-\\infty}^\\infty \\lvert\\Gamma(c + it)\\rvert\\,dt < \\infty$が確定する。よって(2)を適用すれば$e^{-x} = \\frac{1}{2\\pi i}\\int_{(c)}\\Gamma(s)x^{-s}\\,ds$がすべての$c > 0,\\ x > 0$で成立する。$\\blacksquare$

::: margin mn-22-2 | 相殺して純粋な指数減衰が残る | $-t \\cdot \\left(-\\frac{c}{t}\\right) = +c$と$-c$が$t > 0,\\ t < 0$の両方で相殺する
スターリング展開の実部において、$\\operatorname{Re}(-s) = -c$と虚軸方向偏角の線形補正$-t \\cdot (-c/t) = +c$がちょうど打ち消し合うため、$\\lvert \\Gamma(c + it)\\rvert$の漸近形$\\sqrt{2\\pi}\\lvert t\\rvert^{c-1/2}e^{-\\frac{\\pi}{2}\\lvert t\\rvert}$には$\\exp(\\pm c)$の因子が現れません。この縦方向の指数減衰$e^{-\\frac{\\pi}{2}\\lvert t\\rvert}$が効くのは、ここのカエン＝メリン反転や<!--ex:weil-explicit-formula#exr-25-3|第{n}章 問題 {n}.3-->[第25章 問題 25.3](../exercises/ex25.md#exr-25-3)<!--/ex-->における指数窓の積分路移動です。これに対し、<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->のリーマン原論文の第2証明を支えるのは実変数$x$での$\\theta(x) - 1$の指数減衰・テータ反転とガンマ積分であり、役割が異なります。
:::

ここで具体的な素数冪和に戻り、カエン＝メリン積分（<!--ref:mellin#thm-22-1|定理 {n}.1-->[定理 22.1](#thm-22-1)<!--/ref--> (4)）がどのような線積分表示を生み、どこに次の課題が残るかを確かめておこう。たとえば$X = 10$のようにスケールを固定して$x = n/X$を代入し$\\Lambda(n)$を掛けて足し上げると、$n \\le 10$では$e^{-n/10}$が$e^{-0.2} \\approx 0.82$から$e^{-1} \\approx 0.37$程度の重みを保ち、$n > 10$でも指数減衰の尾$e^{-n/10}$が残った指数重み付き素数冪和$\\sum_{n=2}^\\infty \\Lambda(n)e^{-n/X}$が得られる。指数重み$e^{-y}$はコンパクト台ではないため次章（<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->）の<!--ref:mollifiers-smoothed-primes#thm-23-2|定理 {n}.2-->[定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref-->の枠外にあるが、$\\operatorname{Re}(s) = c > 1$上では$\\sum_{n=2}^\\infty \\Lambda(n)n^{-c} < \\infty$と、大きい$\\lvert t\\rvert$での減衰評価$\\lvert\\Gamma(c + it)\\rvert \\le C_c\\lvert t\\rvert^{c - 1/2}e^{-\\frac{\\pi}{2}\\lvert t\\rvert}$（定数$C_c > 0$とべき因子$\\lvert t\\rvert^{c - 1/2}$付きの指数減衰）による$\\Gamma(c + it)$の可積分性が揃うため、<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->による和と広義積分の順序交換で

$$
\\sum_{n = 2}^{\\infty} \\Lambda(n) e^{-n / X}
= \\frac{1}{2\\pi i}\\int_{(c)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right) \\Gamma(s)\\,X^s\\,ds
\\qquad (c > 1,\\ X > 0)
$$

が絶対収束等式として成り立つ（このカエン＝メリン反転と項別積分交換の完全な正当化は<!--ex:mellin#exr-22-1|問題 {n}.1-->[問題 22.1](../exercises/ex22.md#exr-22-1)<!--/ex-->で行う）。

ただし、この右辺から$s = 1$の極が与える主項$X$や非自明零点$\\rho$の寄与$-\\Gamma(\\rho)X^\\rho$を取り出して$\\sum_{n=2}^\\infty \\Lambda(n)e^{-n/X} = X + o(X)$を導くには、積分路を$\\operatorname{Re}(s) = c$から臨界帯の左側へ移す際に「未知の零点$\\rho$の隙間を縫う水平高さの選択」「水平辺・左垂直辺での$-\\zeta'(s)/\\zeta(s)$の上界評価」「各零点の$\\operatorname{Re}(\\rho) < 1$（無限和ゆえこれ単独では$o(X)$は従わない）と重複度込みの絶対可和性$\\sum_\\rho \\lvert\\Gamma(\\rho)\\rvert < \\infty$を合わせて零点和$-\\sum_\\rho \\Gamma(\\rho)X^\\rho$を$o(X)$に抑える検証」という実質的な作業が要る。その経路移動の技法は<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->で体系的に構築し、上の指数窓$e^{-n/X}$に対する完全な経路移動と漸近主要項$X$の証明は<!--ex:weil-explicit-formula#exr-25-3|第{n}章 問題 {n}.3-->[第25章 問題 25.3](../exercises/ex25.md#exr-25-3)<!--/ex-->として扱う。

また素数分布の視点では、指数窓$e^{-n/X}$が$n > X$の項まで無限に引きずる点も課題として残る。反対に区間$(0, X]$だけを切り取ろうとして鋭い階段$\\mathbf{1}_{(0, 1]}(n/X)$へ戻せば、先に見た通りメリン像が$\\frac{1}{s}$となって縦方向の絶対収束が壊れてしまう。では有限区間の外で完全に$0$になりながら無限回微分可能な窓関数や軟化子をどう構成し、それで階段$\\psi(x)$の跳びを撫でると何が起きるのか。それが次章（<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->）の課題である。

---

<a id="sec-22-3"></a>
## §22.3 演習問題

---

<a id="col-22-01"></a>
::: info 章末余白コラム：二つの指数関数から$\\frac{1}{1+x}$を戻す――メリン＝パーセバル等式の小さな検算
<!--ref:mellin#thm-22-1|定理 {n}.1-->[定理 22.1](#thm-22-1)<!--/ref--> (3)のメリン＝パーセバル等式を、すでに知っている最も簡単な関数で試してみよう。固定した実数$x > 0$に対し、$f(t) := e^{-t}$と$g(t) := \\frac{1}{x}e^{-t/x}$（$t > 0$）を選ぶ。

まず$0 < c < 1$をとると、$c > 0$より$f$は同定理(4)の証明通り(2)の仮定をすべて満たし、$\\widetilde{f}(s) = \\Gamma(s)$である。一方$1 - c > 0$ゆえ、$u \\mapsto g(e^u)e^{(1 - c)u} = x^{-c}(e^u/x)^{1 - c}e^{-e^u/x}$は$\\mathbb{R}$上で連続有界であり、置換$v = t/x$から$\\int_0^\\infty \\lvert g(t)\\rvert t^{-c}\\,dt = x^{-c}\\Gamma(1 - c) < \\infty$および$\\widetilde{g}(1 - s) = x^{-s}\\Gamma(1 - s)$が成り立つ。したがって仮定がすべて揃い、

$$
\\int_0^\\infty e^{-t} \\cdot \\frac{1}{x}e^{-t/x}\\,dt
= \\frac{1}{2\\pi i}\\int_{(c)} \\Gamma(s)\\Gamma(1 - s)\\,x^{-s}\\,ds
$$

を得る。左辺は初等積分$\\frac{1}{x}\\int_0^\\infty e^{-(1 + 1/x)t}\\,dt = \\frac{1}{1 + x}$に等しく、右辺にオイラーの相補公式$\\Gamma(s)\\Gamma(1 - s) = \\frac{\\pi}{\\sin(\\pi s)}$（<!--ref:gamma-function#thm-12-3|第{n}章 定理 {n}.3-->[第12章 定理 12.3](./ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref--> (1)）を代入すると、

$$
\\frac{1}{1 + x}
= \\frac{1}{2\\pi i}\\int_{(c)} \\frac{\\pi}{\\sin(\\pi s)}\\,x^{-s}\\,ds
\\qquad (0 < c < 1,\\ x > 0)
$$

となる。これは<!--ref:residues#thm-9-4|第{n}章 定理 {n}.4-->[第9章 定理 9.4](./ch09-laurent-series-and-residues.md#thm-9-4)<!--/ref-->で鍵穴周回路から計算したオイラーの反射積分のちょうどメリン反転公式であり、留数計算を一度も行わずに2つの指数関数の積から$\\frac{1}{1 + x}$が復元されたことになる。

さらに$x = 1,\\ c = \\frac{1}{2}$を代入して数値検算してみよう。$s = \\frac{1}{2} + it$（$t \\in \\mathbb{R}$）とおくと$\\sin\\!\\left(\\pi\\left(\\frac{1}{2} + it\\right)\\right) = \\cos(i\\pi t) = \\cosh(\\pi t)$となるため、上式は$\\frac{1}{2} = \\frac{1}{2}\\int_{-\\infty}^\\infty \\frac{dt}{\\cosh(\\pi t)}$すなわち

$$
\\int_{-\\infty}^{\\infty} \\frac{dt}{\\cosh(\\pi t)} = 1
$$

を与える。右辺の値は、$u = e^{\\pi t}$（$dt = \\frac{du}{\\pi u}$）と置換する微積分の計算$\\frac{2}{\\pi}\\int_0^\\infty \\frac{du}{u^2 + 1} = 1$ともぴったり一致する。
:::
`,t=`# 第<!--chnum:mellin-->22<!--/chnum-->章 演習問題

<a id="exr-22-1"></a>
### 問題 22.1（計算・応用｜★★☆）
指数減衰重み$w_k(y) := y^k e^{-y}$（$k \\in \\mathbb{Z}_{\\ge 0},\\ y > 0$）を用いた平滑化素数和を考える。

1. カエン＝メリン積分（<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](../chapters/ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (4)）から、任意の$k \\in \\mathbb{Z}_{\\ge 0}$、$c > -k$、および$y > 0$に対して

   $$
   y^k e^{-y}
   = \\frac{1}{2\\pi i}\\int_{(c)} \\Gamma(s + k)\\,y^{-s}\\,ds
   $$

   が絶対収束積分として成り立つことを示せ。
2. $c > 1$と$x > 0$を固定し、和と積分の交換（<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](../chapters/ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->）を明示的に正当化して

   $$
   \\begin{aligned}
   &\\sum_{n = 2}^{\\infty} \\Lambda(n)\\left(\\frac{n}{x}\\right)^k e^{-n / x} \\\\
   &\\quad = \\frac{1}{2\\pi i}\\int_{(c)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\Gamma(s + k)\\,x^s\\,ds
   \\end{aligned}
   $$

   を証明せよ。

::: details ヒント
1. 変数変換$s' = s + k$を行うと、$(c)$上の線積分は$(c + k)$上の線積分$\\frac{1}{2\\pi i}\\int_{(c + k)}\\Gamma(s') y^{k - s'}\\,ds' = y^k \\cdot \\frac{1}{2\\pi i}\\int_{(c + k)}\\Gamma(s') y^{-s'}\\,ds'$になり、$c + k > 0$より<!--ref:mellin#thm-22-1|定理 {n}.1-->[定理 22.1](../chapters/ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (4) に帰着する！
2. $\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^c} < \\infty$と$\\int_{-\\infty}^\\infty \\lvert\\Gamma(c + k + it)\\rvert\\,dt < \\infty$に加えて、$\\sup_{t \\in \\mathbb{R}}\\lvert\\Gamma(c + k + it)\\rvert < \\infty$を用いたワイエルシュトラスのM判定法で各コンパクト区間上の一様収束を確かめれば、<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](../chapters/ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->の2条件がともに成立する。
:::

::: details 解答
1. $c > -k$ゆえ$c' := c + k > 0$である。直線$\\operatorname{Re}(s) = c$上を$s = c + it$（$t \\in \\mathbb{R}$）とパラメータ表示し、積分変数をそのままで$s' := s + k = c' + it$とおくと、カエン＝メリン積分（<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](../chapters/ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (4)）より

   $$
   \\begin{aligned}
   \\frac{1}{2\\pi i}\\int_{(c)} \\Gamma(s + k)\\,y^{-s}\\,ds
   &= \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\Gamma(c + k + it)\\,y^{-c - it}\\,dt \\\\
   &= y^k \\cdot \\frac{1}{2\\pi i}\\int_{(c + k)} \\Gamma(s')\\,y^{-s'}\\,ds' \\\\
   &= y^k e^{-y}.
   \\end{aligned}
   $$

   線積分$\\int_{(c + k)}\\lvert\\Gamma(s')\\rvert\\,\\lvert ds'\\rvert < \\infty$ゆえ絶対収束である。

2. $c > 1$を固定すると、$y = n/x > 0$（$n \\ge 2$）に対して(1)（$c > 1 > -k$）より

   $$
   \\left(\\frac{n}{x}\\right)^k e^{-n / x}
   = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\Gamma(c + k + it)\\,\\frac{x^{c + it}}{n^{c + it}}\\,dt.
   $$

   各項$u_n(t) := \\frac{1}{2\\pi}\\Lambda(n)\\Gamma(c + k + it)\\frac{x^{c + it}}{n^{c + it}}$（$n \\ge 2$）は$\\mathbb{R}$上連続であり、<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->より$\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^c} < \\infty$、また<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](../chapters/ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (4) の証明より$\\int_{-\\infty}^\\infty \\lvert\\Gamma(c + k + it)\\rvert\\,dt < \\infty$かつ$M_0 := \\sup_{t \\in \\mathbb{R}}\\lvert\\Gamma(c + k + it)\\rvert < \\infty$である。よって

   $$
   \\begin{aligned}
   \\sum_{n = 2}^{\\infty} \\int_{-\\infty}^{\\infty} \\lvert u_n(t)\\rvert\\,dt
   &= \\left(\\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{n^c}\\right)\\left(\\frac{x^c}{2\\pi}\\int_{-\\infty}^{\\infty} \\lvert\\Gamma(c + k + it)\\rvert\\,dt\\right) \\\\
   &< \\infty
   \\end{aligned}
   $$

   が成り立ち、さらに任意の有界閉区間$[-R, R] \\subset \\mathbb{R}$上で

   $$
   \\begin{aligned}
   \\sum_{n = 2}^{\\infty} \\sup_{t \\in [-R, R]} \\lvert u_n(t)\\rvert
   &\\le \\frac{M_0 x^c}{2\\pi}\\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{n^c} \\\\
   &< \\infty
   \\end{aligned}
   $$

   となるため、ワイエルシュトラスのM判定法より$\\sum_{n=2}^\\infty u_n(t)$は各コンパクト区間上で一様収束し和関数も連続である。したがって<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](../chapters/ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->の2条件がともに満たされ、無限和と広義積分の交換が許されて

   $$
   \\begin{aligned}
   \\sum_{n = 2}^{\\infty} \\Lambda(n)\\left(\\frac{n}{x}\\right)^k e^{-n / x}
   &= \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\left(\\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{n^{c + it}}\\right)\\Gamma(c + k + it)\\,x^{c + it}\\,dt \\\\
   &= \\frac{1}{2\\pi i}\\int_{(c)} \\left(-\\frac{\\zeta'(s)}{\\zeta(s)}\\right)\\Gamma(s + k)\\,x^s\\,ds
   \\end{aligned}
   $$

   が証明された。$\\blacksquare$
:::

---

<a id="exr-22-2"></a>
### 問題 22.2（証明｜★★☆）
正の実軸$(0, \\infty)$上の2つの関数$f, g \\in \\mathrm{PC}_{\\mathrm{loc}}((0, \\infty))$が共通の実数$c \\in \\mathbb{R}$において条件

$$
\\begin{aligned}
\\int_0^\\infty \\lvert f(x)\\rvert x^{c - 1}\\,dx &< \\infty, \\\\
\\int_0^\\infty \\lvert g(x)\\rvert x^{c - 1}\\,dx &< \\infty
\\end{aligned}
$$

を満たし、さらに$F_c(u) := f(e^u)e^{cu}$と$G_c(u) := g(e^u)e^{cu}$の少なくとも一方が$\\mathbb{R}$上有界であるとする。このときすべての$x > 0$に対して**乗法的畳み込み**

$$
(f *_\\times g)(x) := \\int_0^\\infty f\\!\\left(\\frac{x}{y}\\right) g(y)\\,\\frac{dy}{y}
$$

について、以下を厳密に証明せよ：

1. すべての$x > 0$に対して広義積分$(f *_\\times g)(x)$は絶対収束してよく定義され、さらに$(f *_\\times g)(x) = (g *_\\times f)(x)$が成り立つ（もし両方の$F_c, G_c$が有界かつ一方が連続なら$f *_\\times g$も$(0, \\infty)$上連続である）。
2. $\\int_0^\\infty \\lvert (f *_\\times g)(x)\\rvert x^{c - 1}\\,dx \\le \\left(\\int_0^\\infty \\lvert f(t)\\rvert t^{c - 1}\\,dt\\right)\\left(\\int_0^\\infty \\lvert g(y)\\rvert y^{c - 1}\\,dy\\right) < \\infty$が成り立つ。
3. すべての$s = c + it$（$t \\in \\mathbb{R}$）に対して、メリン変換は乗法的畳み込みを通常の積へ写す：

   $$
   \\widetilde{f *_\\times g}(s) = \\widetilde{f}(s)\\,\\widetilde{g}(s).
   $$

::: details ヒント
1. 対数座標$x = e^u,\\ y = e^v$（$\\frac{dy}{y} = dv$）に書き直すと、$H(u) := e^{cu}(f *_\\times g)(e^u) = \\int_{-\\infty}^\\infty F_c(u - v) G_c(v)\\,dv = \\int_{-\\infty}^\\infty F_c(w) G_c(u - w)\\,dw$という通常の加法畳み込みに一致する。
2. $F_c(w)G_c(u - w)$にそのまま<!--ref:improper-integrals-fubini#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->を当てようとすると、$G_c(u - w)$の跳びが斜めの直線$u - w = \\text{const}$上に現れるため格子分割では扱えない！ 一般性を失わず$F_c$を有界として、$G_c$をコンパクト台連続関数列$G_j \\in C_c(\\mathbb{R})$で$L^1$近似しよう（尾を切り、有限個の跳びと端点の近くを線形補間する）。すると$H_j(u) := \\int_{-\\infty}^\\infty F_c(w)G_j(u - w)\\,dw$に対しては、$G_j(u - w)$が$\\mathbb{R}^2$上連続ゆえ斜めの跳びが消え、<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->の格子条件・両方向優支配がすべて満たされる。
3. 絶対値版で$\\int_{-\\infty}^\\infty \\lvert H_j(u)\\rvert\\,du$と差$\\int_{-\\infty}^\\infty \\lvert H_j(u) - H_{j'}(u)\\rvert\\,du$の上界を得てから、$H_j \\to H$の一様収束を使って各有限区間$[-A, A]$上で$j' \\to \\infty$、続けて$A \\to +\\infty$とすれば$\\int_{-\\infty}^\\infty \\lvert H_j - H\\rvert\\,du \\le \\bigl(\\int\\lvert F_c\\rvert\\bigr)\\bigl(\\int\\lvert G_j - G_c\\rvert\\bigr) \\to 0$が従う。$e^{+itu}$を掛けた版に同じ近似極限を施せば積公式（<!--ref:mellin#def-22-1|定義 {n}.1-->[定義 22.1](../chapters/ch22-mellin-transform-and-smoothing.md#def-22-1)<!--/ref--> (2) より指数符号は正の$+itu$）も一撃で得られる！
:::

::: details 解答
1. $x = e^u,\\ y = e^v$（$u, v \\in \\mathbb{R},\\ \\frac{dy}{y} = dv$）と置換すると、

   $$
   \\int_0^\\infty \\left\\lvert f\\!\\left(\\frac{x}{y}\\right) g(y)\\right\\rvert\\frac{dy}{y}
   = x^{-c} \\int_{-\\infty}^{\\infty} \\lvert F_c(u - v)\\rvert\\,\\lvert G_c(v)\\rvert\\,dv
   $$

   が成り立つ。$F_c, G_c \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$であり、少なくとも一方が有界（たとえば$\\sup_{w\\in\\mathbb{R}}\\lvert F_c(w)\\rvert = M < \\infty$なら積分の被積分関数は$M\\lvert G_c(v)\\rvert$で抑えられ、$\\sup\\lvert G_c\\rvert = M < \\infty$なら$M\\lvert F_c(u-v)\\rvert$で抑えられる）であるため、右辺の積分はすべての$u \\in \\mathbb{R}$（$x > 0$）で有限（絶対収束）である。さらに$w := u - v$（すなわち$z := x/y$）への置換$dv = -dw$（上下反転で符号が戻る）により$(f *_\\times g)(x) = \\int_0^\\infty f(z)g(x/z)\\,\\frac{dz}{z} = (g *_\\times f)(x)$となる。

   とくに$F_c, G_c$がともに有界でたとえば$F_c$が連続かつ$\\int_{-\\infty}^\\infty \\lvert F_c\\rvert, \\int_{-\\infty}^\\infty \\lvert G_c\\rvert < \\infty$ならば、任意の$u_0 \\in \\mathbb{R}$と$\\varepsilon > 0$に対し十分大きい$R > 0$で$\\int_{\\lvert v\\rvert > R}\\lvert G_c(v)\\rvert\\,dv < \\varepsilon$とし、有界閉区間$[-R, R]$上では$F_c$のコンパクト集合上の一様連続性から$\\lvert h\\rvert \\to 0$で$\\sup_{\\lvert v\\rvert \\le R}\\lvert F_c(u_0 + h - v) - F_c(u_0 - v)\\rvert \\to 0$となるため、$(F_c \\star G_c)(u)$は連続、したがって$f *_\\times g$も$(0, \\infty)$上連続である。

2. (1)の対称性より、一般性を失わず$F_c$が$\\mathbb{R}$上有界（$M := \\sup_{w \\in \\mathbb{R}}\\lvert F_c(w)\\rvert < \\infty$）と仮定してよい。$H(u) := e^{cu}(f *_\\times g)(e^u) = \\int_{-\\infty}^\\infty F_c(w) G_c(u - w)\\,dw$とおく。そのまま$F_c(w)G_c(u - w)$に<!--ref:improper-integrals-fubini#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->を適用しようとすると、$G_c$の不連続点が斜めの直線$u - w = \\text{const}$上に現れるため格子分割（<!--ref:improper-integrals-fubini#lem-18-1|補題 {n}.1-->[補題 18.1](../chapters/ch18-improper-integrals-and-fubini.md#lem-18-1)<!--/ref-->）で処理できない。そこでまず$G_c$をコンパクト台連続関数列$G_j \\in C_c(\\mathbb{R})$で$L^1$近似する。

   **ステップ1（$G_c$の$C_c(\\mathbb{R})$による$L^1$近似）.**
   各$j \\in \\mathbb{N}$に対し、$\\int_{-\\infty}^\\infty \\lvert G_c(v)\\rvert\\,dv < \\infty$より十分大きい$R_j > 0$を選び$\\int_{\\lvert v\\rvert > R_j}\\lvert G_c(v)\\rvert\\,dv < \\frac{1}{2j}$とする。$G_c \\in \\mathrm{PC}([-R_j, R_j])$ゆえ有限分割$-R_j = t_0 < t_1 < \\cdots < t_m = R_j$が存在し、各開区間$(t_{r-1}, t_r)$上で$G_c$は連続かつ両端極限を持つため$B_j := \\sup_{v \\in [-R_j, R_j]}\\lvert G_c(v)\\rvert < \\infty$である。ここで$2\\delta_j < \\min_{1 \\le r \\le m}(t_r - t_{r-1})$かつ$4m B_j \\delta_j < \\frac{1}{2j}$を満たす$\\delta_j > 0$をとり、関数$G_j \\colon \\mathbb{R} \\to \\mathbb{C}$を次のように定める：
   - $\\lvert v\\rvert \\ge R_j$では$G_j(v) := 0$；
   - 各小区間$[t_{r-1} + \\delta_j,\\, t_r - \\delta_j]$（$r = 1, \\dots, m$）上では$G_j(v) := G_c(v)$；
   - 左端$[-R_j,\\, -R_j + \\delta_j]$上では$0$から$G_c(-R_j + \\delta_j)$へ、右端$[R_j - \\delta_j,\\, R_j]$上では$G_c(R_j - \\delta_j)$から$0$へ、各内分点近傍$[t_r - \\delta_j,\\, t_r + \\delta_j]$（$r = 1, \\dots, m - 1$）上では$G_c(t_r - \\delta_j)$から$G_c(t_r + \\delta_j)$へそれぞれ線形補間する。

   このとき$G_j \\in C_c(\\mathbb{R})$（$\\operatorname{supp}(G_j) \\subset [-R_j, R_j]$）であり、線形補間区間上では凸結合ゆえ$\\lvert G_j(v)\\rvert \\le B_j$、したがって$\\lvert G_j(v) - G_c(v)\\rvert \\le 2 B_j$が成り立つ。補間区間の全長は$\\delta_j + \\delta_j + 2(m - 1)\\delta_j = 2m\\delta_j$であり、それ以外の$[-R_j, R_j]$内では$G_j = G_c$ゆえ、

   $$
   \\begin{aligned}
   \\int_{-\\infty}^{\\infty} \\lvert G_j(v) - G_c(v)\\rvert\\,dv
   &\\le \\int_{\\lvert v\\rvert > R_j} \\lvert G_c(v)\\rvert\\,dv + 2 B_j \\cdot 2m\\delta_j \\\\
   &< \\frac{1}{2j} + \\frac{1}{2j}
   = \\frac{1}{j}
   \\xrightarrow{j \\to \\infty} 0
   \\end{aligned}
   $$

   が成り立つ。

   **ステップ2（任意の$G \\in C_c(\\mathbb{R})$に対する順序交換と上界・積公式）.**
   任意の$G \\in C_c(\\mathbb{R})$（$\\operatorname{supp}(G) \\subset [-R, R]$）に対して$H_G(u) := \\int_{-\\infty}^\\infty F_c(w) G(u - w)\\,dw$とおく。$G$は$\\mathbb{R}$上一様連続かつ$\\int_{-\\infty}^\\infty \\lvert F_c(w)\\rvert\\,dw < \\infty$ゆえ、

   $$
   \\begin{aligned}
   \\lvert H_G(u) - H_G(u_0)\\rvert
   &\\le \\sup_{v \\in \\mathbb{R}}\\lvert G(u - v) - G(u_0 - v)\\rvert \\cdot \\int_{-\\infty}^{\\infty} \\lvert F_c(w)\\rvert\\,dw \\\\
   &\\xrightarrow{u \\to u_0} 0
   \\end{aligned}
   $$

   となり、$H_G$は$\\mathbb{R}$上連続である。さらに$(u, w) \\in \\mathbb{R} \\times \\mathbb{R}$上の2変数関数$\\Psi_+(u, w) := \\lvert F_c(w)\\rvert\\,\\lvert G(u - w)\\rvert$および（任意の$t \\in \\mathbb{R}$に対する）$\\Psi_t(u, w) := F_c(w)\\,G(u - w)\\,e^{+itu}$について<!--ref:improper-integrals-fubini#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->の3条件を確かめる：
   - **格子区分的連続性**
     $(u, w) \\mapsto G(u - w)$と$e^{+itu}$は$\\mathbb{R}^2$全体で連続であり、不連続点は$F_c(w)$の局所区分的連続性に由来する横の直線$w = \\text{const}$に限られ、各有界閉長方形において有限本（$\\mathbb{R}^2$全体で局所有限）である。各開小長方形上で連続かつ閉小長方形へ連続延長でき、さらに各格子線$w = w_0$上の制限$u \\mapsto \\Psi_+(u, w_0), \\Psi_t(u, w_0)$は連続ゆえ$\\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$（各有界閉区間上で$\\mathrm{PC}$）に属し、各縦線$u = u_0$上の制限も$\\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$（各有界閉区間上で$\\mathrm{PC}$）に属するため、<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref--> (1)（および各有界閉長方形上の<!--ref:improper-integrals-fubini#lem-18-1|補題 {n}.1-->[補題 18.1](../chapters/ch18-improper-integrals-and-fubini.md#lem-18-1)<!--/ref-->）の格子条件をすべて満たす。
   - **両方向の局所一様尾部支配**
     $w$が有界閉区間$K_2 = [r, s]$に属するとき、$u \\notin [r - R,\\, s + R]$ならば$u - w \\notin [-R, R]$（実際$u < r - R$なら$u - w \\le u - r < -R$、$u > s + R$なら$u - w \\ge u - s > R$）となって$G(u - w) = 0$である（なお逆は一般には成り立たないが上界には十分である）。ゆえにすべての$(u, w) \\in \\mathbb{R} \\times K_2$で$\\lvert F_c(w)G(u - w)\\rvert \\le M\\bigl(\\sup\\lvert G\\rvert\\bigr)\\mathbf{1}_{[r - R,\\, s + R]}(u) \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$（可積分）で支配される。逆に$u$が任意の有界閉区間$K_1 = [p, q]$に属するとき、$\\lvert F_c(w)G(u - w)\\rvert \\le \\bigl(\\sup\\lvert G\\rvert\\bigr)\\lvert F_c(w)\\rvert \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$（可積分）で支配される。
   - **絶対値の反復可積分性**
     内側の$u$-積分で$v = u - w$と置換すれば

     $$
     \\begin{aligned}
     &\\int_{-\\infty}^{\\infty} \\left(\\int_{-\\infty}^{\\infty} \\lvert F_c(w)\\rvert\\,\\lvert G(u - w)\\rvert\\,du\\right)dw \\\\
     &\\quad = \\left(\\int_{-\\infty}^{\\infty} \\lvert F_c(w)\\rvert\\,dw\\right)\\left(\\int_{-\\infty}^{\\infty} \\lvert G(v)\\rvert\\,dv\\right)
     < \\infty.
     \\end{aligned}
     $$

   よって<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->を$\\Psi_+$に適用すれば

   $$
   \\begin{aligned}
   \\int_{-\\infty}^{\\infty} \\lvert H_G(u)\\rvert\\,du
   &\\le \\int_{-\\infty}^{\\infty} \\left(\\int_{-\\infty}^{\\infty} \\lvert F_c(w)\\rvert\\,\\lvert G(u - w)\\rvert\\,dw\\right)du \\\\
   &= \\left(\\int_{-\\infty}^{\\infty} \\lvert F_c(w)\\rvert\\,dw\\right)\\left(\\int_{-\\infty}^{\\infty} \\lvert G(v)\\rvert\\,dv\\right)
   \\end{aligned}
   $$

   が得られ、また$\\Psi_t$に適用して内側で$v = u - w$と置換すれば

   $$
   \\begin{aligned}
   \\int_{-\\infty}^{\\infty} H_G(u)\\,e^{+itu}\\,du
   &= \\int_{-\\infty}^{\\infty} F_c(w) e^{+itw}\\left(\\int_{-\\infty}^{\\infty} G(u - w) e^{+it(u - w)}\\,du\\right)dw \\\\
   &= \\left(\\int_{-\\infty}^{\\infty} F_c(w) e^{+itw}\\,dw\\right)\\left(\\int_{-\\infty}^{\\infty} G(v) e^{+itv}\\,dv\\right)
   \\end{aligned}
   $$

   が成り立つ。

   **ステップ3（極限移行と(2)の証明）.**
   ステップ1の列に対し$H_j := H_{G_j}$とおくと、各$H_j$は$\\mathbb{R}$上連続であり、すべての$u \\in \\mathbb{R}$で

   $$
   \\begin{aligned}
   \\lvert H_j(u) - H(u)\\rvert
   &\\le M \\int_{-\\infty}^{\\infty} \\lvert G_j(u - w) - G_c(u - w)\\rvert\\,dw \\\\
   &= M \\int_{-\\infty}^{\\infty} \\lvert G_j(v) - G_c(v)\\rvert\\,dv \\\\
   &\\xrightarrow{j \\to \\infty} 0
   \\end{aligned}
   $$

   ゆえ$H_j \\to H$は$\\mathbb{R}$上一様収束し、極限$H$も$\\mathbb{R}$上連続（したがって$f *_\\times g \\in C((0, \\infty)) \\subset \\mathrm{PC}_{\\mathrm{loc}}((0, \\infty))$）である。

   また任意の$j, j' \\in \\mathbb{N}$に対し$G_j - G_{j'} \\in C_c(\\mathbb{R})$かつ$H_j - H_{j'} = H_{G_j - G_{j'}}$ゆえ、ステップ2の積分ノルム上界より任意の$A > 0$で

   $$
   \\begin{aligned}
   \\int_{-A}^{A} \\lvert H_j(u) - H_{j'}(u)\\rvert\\,du
   &\\le \\int_{-\\infty}^{\\infty} \\lvert H_j(u) - H_{j'}(u)\\rvert\\,du \\\\
   &\\le \\left(\\int_{-\\infty}^{\\infty} \\lvert F_c(w)\\rvert\\,dw\\right)\\left(\\int_{-\\infty}^{\\infty} \\lvert G_j(v) - G_{j'}(v)\\rvert\\,dv\\right).
   \\end{aligned}
   $$

   ここで$j$と有限区間$[-A, A]$を固定して$j' \\to \\infty$とすると、左辺は$H_{j'} \\to H$の一様収束から$\\int_{-A}^A \\lvert H_j(u) - H(u)\\rvert\\,du$へ、右辺の積分も三角不等式$\\bigl\\lvert\\int\\lvert G_j - G_{j'}\\rvert - \\int\\lvert G_j - G_c\\rvert\\bigr\\rvert \\le \\int\\lvert G_{j'} - G_c\\rvert \\to 0$から$\\int_{-\\infty}^\\infty \\lvert G_j(v) - G_c(v)\\rvert\\,dv$へ収束する。ゆえにすべての$A > 0$で

   $$
   \\begin{aligned}
   &\\int_{-A}^{A} \\lvert H_j(u) - H(u)\\rvert\\,du \\\\
   &\\quad \\le \\left(\\int_{-\\infty}^{\\infty} \\lvert F_c(w)\\rvert\\,dw\\right)\\left(\\int_{-\\infty}^{\\infty} \\lvert G_j(v) - G_c(v)\\rvert\\,dv\\right).
   \\end{aligned}
   $$

   非負連続関数の積分ゆえ$A \\to +\\infty$と区間を尽くすことで

   $$
   \\begin{aligned}
   \\int_{-\\infty}^{\\infty} \\lvert H_j(u) - H(u)\\rvert\\,du
   &\\le \\left(\\int_{-\\infty}^{\\infty} \\lvert F_c(w)\\rvert\\,dw\\right)\\left(\\int_{-\\infty}^{\\infty} \\lvert G_j(v) - G_c(v)\\rvert\\,dv\\right) \\\\
   &\\xrightarrow{j \\to \\infty} 0
   \\end{aligned}
   $$

   を得る。したがって三角不等式とステップ2の上界（$G = G_j$）より

   $$
   \\begin{aligned}
   \\int_{-\\infty}^{\\infty} \\lvert H(u)\\rvert\\,du
   &\\le \\int_{-\\infty}^{\\infty} \\lvert H_j(u)\\rvert\\,du + \\int_{-\\infty}^{\\infty} \\lvert H_j(u) - H(u)\\rvert\\,du \\\\
   &\\le \\left(\\int_{-\\infty}^{\\infty} \\lvert F_c(w)\\rvert\\,dw\\right)\\left(\\int_{-\\infty}^{\\infty} \\lvert G_j(v)\\rvert\\,dv + \\int_{-\\infty}^{\\infty} \\lvert G_j(v) - G_c(v)\\rvert\\,dv\\right)
   \\end{aligned}
   $$

   がすべての$j \\in \\mathbb{N}$で成り立ち、$j \\to \\infty$をとれば$\\int_{-\\infty}^\\infty \\lvert G_j\\rvert\\,dv \\to \\int_{-\\infty}^\\infty \\lvert G_c\\rvert\\,dv$より

   $$
   \\begin{aligned}
   \\int_0^\\infty \\lvert (f *_\\times g)(x)\\rvert x^{c - 1}\\,dx
   &= \\int_{-\\infty}^{\\infty} \\lvert H(u)\\rvert\\,du \\\\
   &\\le \\left(\\int_0^\\infty \\lvert f(t)\\rvert t^{c - 1}\\,dt\\right)\\left(\\int_0^\\infty \\lvert g(y)\\rvert y^{c - 1}\\,dy\\right)
   < \\infty
   \\end{aligned}
   $$

   が証明された（なおこれは単一の直線$\\operatorname{Re}(s) = c$上での絶対可積分性であり、開帯領域の存在までは主張しない）。

3. 任意の$s = c + it$（$t \\in \\mathbb{R}$）に対して、<!--ref:mellin#def-22-1|第{n}章 定義 {n}.1-->[第22章 定義 22.1](../chapters/ch22-mellin-transform-and-smoothing.md#def-22-1)<!--/ref--> (2) より$\\widetilde{f}(c + it) = \\int_{-\\infty}^\\infty F_c(w)e^{+itw}\\,dw$、$\\widetilde{g}(c + it) = \\int_{-\\infty}^\\infty G_c(v)e^{+itv}\\,dv$、および(2)の絶対収束より$\\widetilde{f *_\\times g}(c + it) = \\int_{-\\infty}^\\infty H(u)e^{+itu}\\,du$が成り立つ。

   (2)のステップ2（$G = G_j$）より、すべての$j \\in \\mathbb{N}$に対して

   $$
   \\begin{aligned}
   \\int_{-\\infty}^{\\infty} H_j(u)\\,e^{+itu}\\,du
   &= \\left(\\int_{-\\infty}^{\\infty} F_c(w) e^{+itw}\\,dw\\right)\\left(\\int_{-\\infty}^{\\infty} G_j(v) e^{+itv}\\,dv\\right) \\\\
   &= \\widetilde{f}(c + it)\\int_{-\\infty}^{\\infty} G_j(v) e^{+itv}\\,dv.
   \\end{aligned}
   $$

   ここで$\\lvert e^{+itu}\\rvert = \\lvert e^{+itv}\\rvert = 1$と(2)のステップ1・3より、$j \\to \\infty$のとき

   $$
   \\begin{aligned}
   \\left\\lvert \\int_{-\\infty}^{\\infty} H_j(u) e^{+itu}\\,du - \\widetilde{f *_\\times g}(c + it)\\right\\rvert
   &\\le \\int_{-\\infty}^{\\infty} \\lvert H_j(u) - H(u)\\rvert\\,du \\xrightarrow{j \\to \\infty} 0, \\\\
   \\left\\lvert \\int_{-\\infty}^{\\infty} G_j(v) e^{+itv}\\,dv - \\widetilde{g}(c + it)\\right\\rvert
   &\\le \\int_{-\\infty}^{\\infty} \\lvert G_j(v) - G_c(v)\\rvert\\,dv \\xrightarrow{j \\to \\infty} 0
   \\end{aligned}
   $$

   となるため、両辺で$j \\to \\infty$をとれば

   $$
   \\widetilde{f *_\\times g}(c + it) = \\widetilde{f}(c + it)\\,\\widetilde{g}(c + it)
   $$

   が完全に証明された。$\\blacksquare$
:::
`,i={};export{i as figures,t as rawExerciseMarkdown,n as rawMarkdown};
