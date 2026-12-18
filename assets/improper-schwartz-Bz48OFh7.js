import{S as $}from"./FourierFigures-CLIenuqw.js";import"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";import"./PartThreePlot-DpGwYOsV.js";const r=`# 第<!--chnum:improper-schwartz-->19<!--/chnum-->章 シュワルツ空間$\\mathcal{S}(\\mathbb{R})$とガウス関数——滑らかさ・急減少と自己双対性

<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->で私たちは、ルベーグ積分を仮定せず大学初年次の微積分学だけで無限積分の極限交換と順序交換を保証する$2$本の定理（<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->・<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->）を確立した。<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->では有界閉区間上の一様収束と共通の可積分優関数（積分記号下の微分では偏導関数側への同様の連続性・可積分優関数条件も）によって極限交換と微分を実行でき、<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->では$(x^2 - y^2)/(x^2 + y^2)^2$のように両方向の局所一様尾部支配があっても反復積分が食い違う反例を踏まえ、局所有限格子の区分的連続性と両方向の局所一様尾部支配に加えて絶対値の反復積分の有限性を確かめることで$2$重積分の順序交換を実行できる。

ところが、素数の階段を「波（周波数）」へ分解し、逆に波の積分から元の関数を復元するという第IV部本来の課題に進むと、新たな壁が現れる。関数$f(x)$のフーリエ変換$\\widehat{f}(y) := \\int_{-\\infty}^\\infty f(x)e^{-2\\pi i x y}\\,dx$を作ったとき、元の関数$f(x)$に「絶対可積分である」と課しただけでは、変換先の$\\widehat{f}(y)$の絶対可積分性や微分可能性、速い減衰は保証されず、次の一手（反転公式やポアソン和公式）に必要な優関数が取れるとは限らないのだ。では、空間側と周波数側を行き来するたびに性質が落ちないよう、あらかじめどのような関数空間を舞台に選んでおけばよいのだろうか。

本章ではこの問いに答えるため、<!--ref:improper-schwartz#sec-19-1|§{n}.1-->[§19.1](#sec-19-1)<!--/ref-->で「任意の階数の導関数にどんな多項式を掛けても有界である」という**シュワルツ空間**$\\mathcal{S}(\\mathbb{R})$を導入し、微分と多項式乗算がフーリエ変換で入れ替わることで$\\mathcal{S}(\\mathbb{R})$がフーリエ変換のもとで自分自身へ写る（$\\mathcal{F}(\\mathcal{S}(\\mathbb{R})) \\subset \\mathcal{S}(\\mathbb{R})$）ことを完全証明する。続いて<!--ref:improper-schwartz#sec-19-2|§{n}.2-->[§19.2](#sec-19-2)<!--/ref-->では、$\\mathcal{S}(\\mathbb{R})$の最も基本的な具体例である**ガウス関数**$g(x) = e^{-\\pi x^2}$を取り上げ、<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->の複素長方形周回路によってそのフーリエ変換が自分自身$\\widehat{g}(y) = e^{-\\pi y^2}$に一致する**自己双対性**とスケール変換公式を証明し、次章（<!--ch:fourier-->[第20章](./ch20-fourier-transform-and-inversion.md)<!--/ch-->）の反転公式を駆動する狭幅の「ぼかし核」を手に入れる。

---

<a id="sec-19-1"></a>
## §19.1 シュワルツ空間$\\mathcal{S}(\\mathbb{R})$とフーリエ変換の双対性

::: prereq
### 広義リーマン積分の極限交換と積分記号下微分 | <!--ref:improper-integrals-fubini#thm-18-1|第{n}章 §{n}.1 定理 {n}.1-->[第18章 §18.1 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->
優関数のもとでの極限交換および$\\partial_y$に関する積分記号下微分。

### 無限領域上のフビニ型積分順序交換 | <!--ref:improper-integrals-fubini#thm-18-2|第{n}章 §{n}.3 定理 {n}.2-->[第18章 §18.3 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->
反復絶対収束のもとでの2重積分の順序交換。
:::

<!--ref:complex-powers#sec-6-4|第{n}章 §{n}.4-->[第6章 §6.4](./ch06-holomorphic-and-complex-powers.md#sec-6-4)<!--/ref-->でゼータ級数の各項$n^{-s} = n^{-\\sigma}e^{-it\\log n}$を調べたとき、長さ$1$の因子$n^{-it} = e^{-it\\log n}$は対数変数$u = \\log n$に対して単位円周上を一定の速さで回る波であった（$t = 2\\pi y$とおけば$e^{-2\\pi i u y}$と書ける）。一般の実数変数$x$の上でも、$e^{2\\pi i y x} = \\cos(2\\pi y x) + i\\sin(2\\pi y x)$は$x$が$1$増えるあいだに単位円周を反時計回りに$y$周（$y < 0$では時計回りに$\\lvert y\\rvert$周）する波を表す。では、絶対可積分な関数$f \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$に逆向きの回転$e^{-2\\pi i x y}$を掛けて積分する**フーリエ変換**

$$
\\widehat{f}(y) := \\int_{-\\infty}^{\\infty} f(x) e^{-2\\pi i x y}\\,dx
$$

を作ると、なぜ波の強さが読み取れるのだろうか。

まず$1$つの区間$[0, 1]$の外では$0$、$[0, 1]$の上では$f(x) = 2e^{2\\pi i x} + e^{4\\pi i x}$で定まる小さな例で検算してみよう。$x$が$0$から$1$まで$1$だけ動くあいだに、$e^{2\\pi i x}$は単位円を$1$周、$e^{4\\pi i x}$は$2$周する。これに逆回転$e^{-2\\pi i x y}$を掛けて積分すると、$[0, 1]$の外では被積分関数が$0$だから

$$
\\begin{aligned}
\\widehat{f}(y)
&= \\int_0^1 \\bigl(2e^{2\\pi i x} + e^{4\\pi i x}\\bigr)e^{-2\\pi i x y}\\,dx \\\\
&= 2\\int_0^1 e^{2\\pi i(1 - y)x}\\,dx + \\int_0^1 e^{2\\pi i(2 - y)x}\\,dx
\\end{aligned}
$$

となる。同じ周波数どうし（ずれが$0$）では回転が打ち消し合って定数$e^0 = 1$になり、$\\int_0^1 1\\,dx = 1$を返す。一方、周波数のずれ$m \\in \\mathbb{Z} \\setminus \\{0\\}$が$0$でない整数のときは、$e^{2\\pi i m x}$が$[0, 1]$上でちょうど$\\lvert m\\rvert$周して始点$e^{2\\pi i m} = 1$へ戻るため、

$$
\\begin{aligned}
\\int_0^1 e^{2\\pi i m x}\\,dx
&= \\left[\\frac{e^{2\\pi i m x}}{2\\pi i m}\\right]_0^1 \\\\
&= \\frac{1 - 1}{2\\pi i m} = 0
\\end{aligned}
$$

と積分が$0$になる。したがって$y = 1$では第$1$項だけ定数$2$が残って$\\widehat{f}(1) = 2\\cdot 1 + 1\\cdot 0 = 2$となり、$y = 2$では第$2$項だけ定数$1$が残って$\\widehat{f}(2) = 2\\cdot 0 + 1\\cdot 1 = 1$となって、確かにそれぞれの波の係数が取り出される。もっとも、ここで他方の波が消えたのは区間$[0, 1]$上で周波数のずれが$0$でない整数だったからであり、ずれが整数でないときには個々の積分が$0$になるとは限らないうえ（たとえばずれ$\\frac{1}{2}$では$\\int_0^1 e^{\\pi i x}\\,dx = \\frac{2i}{\\pi} \\ne 0$）、$\\mathbb{R}$全体では純粋な波$e^{2\\pi i y x}$自体が可積分でないので、一般の実周波数どうしが直交しているわけではない。また、こうして得た$\\widehat{f}(y)$から元の$f(x)$を積分で戻せるかどうか（反転公式）もまだ示していない。

次章以降でやりたいのは、「連続な周波数$y \\in \\mathbb{R}$にわたって$\\widehat{f}(y)$を積分し元の$f(x)$を復元する」や「整数点の和$\\sum_{n\\in\\mathbb{Z}} f(n)$を$\\sum_{n\\in\\mathbb{Z}} \\widehat{f}(n)$へ変換する」といった操作である。そのためにまず、関数にどんな性質を課せば**微分しても多項式を掛けても$\\mathbb{R}$上で積分可能なままであり、変換先でも同じ性質が返ってくるのか**を見極めたい。片方の性質だけでは困る次の$2$つの具体例を比べてみよう。

1. **減衰は最高だが滑らかでない例（矩形窓と三角窓）**
   不連続な矩形窓$f(x) = \\mathbf{1}_{[-1, 1]}(x)$は$[-1, 1]$の外で$0$ゆえどんな$x^m$を掛けても可積分だが、区間$[-1, 1]$上で部分積分しても端点の跳びにより境界項$\\bigl[\\frac{e^{-2\\pi i x y}}{-2\\pi i y}\\bigr]_{-1}^1$が消えずに残るため、そのフーリエ変換は$y = 0$で$\\widehat{f}(0) = 2$、$y \\ne 0$で$\\widehat{f}(y) = \\frac{\\sin(2\\pi y)}{\\pi y}$となる。この関数は各区間$[n/2, (n+1)/2]$（$n \\in \\mathbb{N}$）上の絶対値積分が$\\frac{2}{\\pi^2(n+1)}$以上で下から抑えられ調和級数により発散するため、**$\\widehat{f}(y)$自身が絶対可積分ではなくなってしまう**。また連続だが折れ目を持つ偶関数・三角窓$\\Delta(x) := \\max(0, 1 - \\lvert x\\rvert)$でも、$\\widehat{\\Delta}(0) = 1$であり、$y \\ne 0$では$\\widehat{\\Delta}(y) = 2\\int_0^1 (1 - x)\\cos(2\\pi x y)\\,dx$を部分積分すると$\\widehat{\\Delta}(y) = \\frac{1 - \\cos(2\\pi y)}{2\\pi^2 y^2} = \\bigl(\\frac{\\sin(\\pi y)}{\\pi y}\\bigr)^2$となって$O(\\lvert y\\rvert^{-2})$の減衰にとどまる。このとき$y^2\\widehat{\\Delta}(y) = \\frac{\\sin^2(\\pi y)}{\\pi^2}$は恒等的に$0$でない非負の周期$1$関数ゆえ$\\mathbb{R}$上の積分が$+\\infty$へ発散し、もはや可積分ではない。
2. **滑らかだが減衰が遅い例**
   逆に$h(x) := \\frac{1}{1 + x^2}$は$C^\\infty(\\mathbb{R})$に属し$\\int_{-\\infty}^\\infty h(x)\\,dx = \\pi < \\infty$だが、$\\widehat{h}(y)$を$y$で$1$回微分しようとして積分記号下に$-2\\pi i x$を出した途端、$\\int_{-\\infty}^\\infty \\frac{\\lvert x\\rvert}{1 + x^2}\\,dx = +\\infty$と発散してしまい、<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (2) が要求する偏導関数側の可積分優関数を取れない（実際、<!--ex:fourier#exr-20-1|第{n}章 問題 {n}.1-->[第20章 問題 20.1](../exercises/ex20.md#exr-20-1)<!--/ex-->で見るように$\\widehat{h}(y) = \\pi e^{-2\\pi \\lvert y\\rvert}$は原点$y = 0$に尖点を持ち、微分可能性を失う）。

一方、もし$f \\in C^k(\\mathbb{R})$かつ$f, f', \\dots, f^{(k)}$がすべて絶対可積分で$\\lvert x\\rvert \\to \\infty$において$f^{(j)}(x) \\to 0$（$0 \\le j \\le k - 1$）を満たすならば、部分積分を$k$回繰り返すことで境界項が消え、$\\widehat{f}(y) = O(\\lvert y\\rvert^{-k})$と速く減衰する。つまり、**「空間側での滑らかさ（微分可能性の階数）」が「周波数側での無限遠減衰の速さ」に翻訳され、逆に「空間側での無限遠減衰の速さ（$x^m$を掛けても可積分）」が「周波数側での微分可能性の階数」に翻訳される**<!--mn:mn-19-1-->。そこで「すべての導関数$f^{(k)}(x)$にどんなべき$x^m$を掛けても有界である」と課せば、後で見る不等式$(1 + x^2)\\lvert x^m f^{(k)}(x)\\rvert \\le \\sup\\lvert x^m f^{(k)}\\rvert + \\sup\\lvert x^{m+2} f^{(k)}\\rvert$から$x^m f^{(k)}(x)$の絶対可積分性まで一斉に従うのである。

::: margin mn-19-1 | なぜ$C^\\infty$かつ急減少を両方要求するのか | 空間側での滑らかさ
「滑らかさ（$C^k$）」と「無限遠の減衰（$x^{-m}$）」がフーリエ変換によってちょうど逆に入れ替わります。もし片方だけを制限すると、フーリエ変換で写した先の空間が元の空間より狭くなったり広くなったりして対称性が崩れます。両方をまとめて**無限回（$\\forall m, k \\ge 0$）**課した空間こそが、フーリエ変換で自分自身へぴったり写り合う理想の舞台$\\mathcal{S}(\\mathbb{R})$です。
:::

このように滑らかさと無限遠での減衰がフーリエ変換で入れ替わるため、変換先でも微分可能性と減衰をともに保つには、無限回微分可能であることと、関数自身を含む各階の導関数に$x$の任意の非負整数乗を掛けても$\\mathbb{R}$上で有界であることとを同時に求めればよい。フランスの数学者**ローラン・シュワルツ**（Laurent Schwartz）が著作『超関数論』（[\`[Sch50]\`](../references/bibliography.md#bib-sch50)）でフーリエ解析の舞台として体系化したこの関数空間を**シュワルツ空間**（Schwartz space）$\\mathcal{S}(\\mathbb{R})$と呼び、次のように定義する。

<a id="def-19-1"></a>
> **定義 19.1（シュワルツ空間$\\mathcal{S}(\\mathbb{R})$・半ノルム・フーリエ変換）**
> 1. **シュワルツ空間$\\mathcal{S}(\\mathbb{R})$**
>    複素数値関数$f \\in C^\\infty(\\mathbb{R})$が、すべての非負整数$m, k \\in \\mathbb{Z}_{\\ge 0}$に対して
>
>    $$
>    \\lVert f\\rVert_{m, k}
>    := \\sup_{x \\in \\mathbb{R}} \\bigl\\lvert x^m f^{(k)}(x)\\bigr\\rvert < \\infty
>    $$
>
>    を満たすとき、$f$を**急減少関数**（rapidly decreasing function）または**シュワルツ関数**といい、その全体を**シュワルツ空間**$\\mathcal{S}(\\mathbb{R})$と記す（$\\lVert \\cdot\\rVert_{m, k}$を**シュワルツ半ノルム**という）。
> 2. **フーリエ変換（本書の正規化規約）**
>    任意の絶対可積分関数$f \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$（$\\int_{-\\infty}^\\infty \\lvert f(x)\\rvert\\,dx < \\infty$）に対して、すべての$y \\in \\mathbb{R}$におけるその**フーリエ変換**（Fourier transform）$\\widehat{f}\\colon \\mathbb{R} \\to \\mathbb{C}$を
>
>    $$
>    \\widehat{f}(y) := \\int_{-\\infty}^{\\infty} f(x) e^{-2\\pi i x y}\\,dx
>    $$
>
>    と定める（本書では完備化ゼータ関数$\\xi(s)$との衝突を避けるため、周波数変数には$\\xi$を用いず$y$などを用いる）。

実際に$\\mathcal{S}(\\mathbb{R})$が空でない豊かな空間であることを確かめておこう。まず任意の$a > 0$に対するガウス関数$g_a(x) := e^{-\\pi a x^2}$は$C^\\infty(\\mathbb{R})$に属し、帰納法より$k$階導関数は$k$次多項式$P_k(x)$によって$g_a^{(k)}(x) = P_k(x)e^{-\\pi a x^2}$の形に書ける。さらに任意の$n \\in \\mathbb{Z}_{\\ge 0}$に対して指数級数$e^u \\ge \\frac{u^n}{n!}$（$u = \\pi a x^2 \\ge 0$）より

$$
\\lvert x\\rvert^{2n} e^{-\\pi a x^2} \\le \\frac{n!}{(\\pi a)^n}
$$

がすべての$x \\in \\mathbb{R}$で成り立つため、すべての$m, k \\in \\mathbb{Z}_{\\ge 0}$で$\\lVert g_a\\rVert_{m, k} < \\infty$、すなわち$g_a \\in \\mathcal{S}(\\mathbb{R})$である。さらに多項式と$g_a$の積$P(x)e^{-\\pi a x^2}$も、あるいは<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->で構成するコンパクト台を持つ滑らかな関数族$C_c^\\infty(\\mathbb{R})$（台が有界閉区間$[-R, R]$に収まる$C^\\infty$級関数は$\\lvert x\\rvert > R$で恒等的に$0$ゆえ、自動的に$\\lVert f\\rVert_{m,k} < \\infty$となる）もすべて$\\mathcal{S}(\\mathbb{R})$に属する！

また、任意の$f \\in \\mathcal{S}(\\mathbb{R})$に対して、$(1 + x^2)\\lvert f(x)\\rvert = \\lvert f(x)\\rvert + \\lvert x^2 f(x)\\rvert \\le \\lVert f\\rVert_{0,0} + \\lVert f\\rVert_{2,0}$と足せば、すべての$x \\in \\mathbb{R}$で直ちに

$$
\\lvert f(x)\\rvert \\le \\frac{\\lVert f\\rVert_{0,0} + \\lVert f\\rVert_{2,0}}{1 + x^2}
$$

が従う。同様に任意の$m, k \\in \\mathbb{Z}_{\\ge 0}$に対しても、$(1 + x^2)\\lvert x^m f^{(k)}(x)\\rvert = \\lvert x^m f^{(k)}(x)\\rvert + \\lvert x^{m+2} f^{(k)}(x)\\rvert \\le \\lVert f\\rVert_{m,k} + \\lVert f\\rVert_{m+2,k}$より$\\lvert x^m f^{(k)}(x)\\rvert \\le \\frac{\\lVert f\\rVert_{m,k} + \\lVert f\\rVert_{m+2,k}}{1 + x^2}$がすべての$x \\in \\mathbb{R}$で成り立つ。$\\int_{-\\infty}^{\\infty}\\frac{dx}{1 + x^2} = \\pi < \\infty$ゆえ、$f$および多項式$x^m$を掛けたすべての導関数$x^m f^{(k)}(x)$（したがって任意の多項式を掛けた導関数）は$\\mathbb{R}$上で**絶対可積分**であり、$\\widehat{f}(y)$はすべての$y \\in \\mathbb{R}$で絶対収束する。

さらに$\\mathcal{S}(\\mathbb{R})$は線型空間であり、$f, g \\in \\mathcal{S}(\\mathbb{R})$の積$fg$（ライプニッツ則より）、多項式乗算$x^m f(x)$、微分$f^{(k)}(x)$について閉じている（<!--ex:improper-schwartz#exr-19-2|問題 {n}.2-->[問題 19.2](../exercises/ex19.md#exr-19-2)<!--/ex-->）。加えて平行移動$f_h(x) := f(x - h)$（$h \\in \\mathbb{R}$）と定数倍スケーリング$D_a f(x) := f(ax)$（$a \\in \\mathbb{R} \\setminus \\{0\\}$）についても閉じている：実際、$u = x - h$とおいて$x^m = (u + h)^m$を二項展開すれば$\\lVert f_h\\rVert_{m, k} \\le \\sum_{j=0}^m \\binom{m}{j}\\lvert h\\rvert^{m-j}\\lVert f\\rVert_{j, k} < \\infty$が得られ、また$u = ax$とおけば$(D_a f)^{(k)}(x) = a^k f^{(k)}(u)$より$\\lVert D_a f\\rVert_{m, k} = \\lvert a\\rvert^{k - m}\\lVert f\\rVert_{m, k} < \\infty$となる。

ではいよいよ、フーリエ変換が$\\mathcal{S}(\\mathbb{R})$の上でどのように作用し、なぜ**$\\mathcal{S}(\\mathbb{R})$を$\\mathcal{S}(\\mathbb{R})$自身へ写す**のかを証明しよう。

<a id="thm-19-1"></a>
> **定理 19.1（微分と多項式乗算の交換則と$\\mathcal{S}(\\mathbb{R})$の不変性）**
> 任意の$f \\in \\mathcal{S}(\\mathbb{R})$に対して次が成り立つ：
>
> 1. **微分のフーリエ変換（滑らかさ$\\to$高周波減衰）**
>    すべての$k \\in \\mathbb{Z}_{\\ge 0}$と$y \\in \\mathbb{R}$に対し、
>
>    $$
>    \\widehat{f^{(k)}}(y) = (2\\pi i y)^k \\widehat{f}(y).
>    $$
>
> 2. **フーリエ変換の微分（空間減衰$\\to$周波数側の滑らかさ）**
>    $\\widehat{f} \\in C^\\infty(\\mathbb{R})$であり、すべての$m \\in \\mathbb{Z}_{\\ge 0}$と$y \\in \\mathbb{R}$に対し、
>
>    $$
>    \\begin{aligned}
>    (\\widehat{f})^{(m)}(y)
>    &= \\widehat{(-2\\pi i x)^m f(x)}(y) \\\\
>    &= \\int_{-\\infty}^{\\infty} (-2\\pi i x)^m f(x) e^{-2\\pi i x y}\\,dx.
>    \\end{aligned}
>    $$
>
> 3. **$\\mathcal{S}(\\mathbb{R})$の不変性と半ノルム評価**
>    $\\widehat{f} \\in \\mathcal{S}(\\mathbb{R})$である。具体的にはすべての$m, k \\in \\mathbb{Z}_{\\ge 0}$に対して
>
>    $$
>    \\begin{aligned}
>    \\lVert \\widehat{f}\\rVert_{k, m}
>    &\\le (2\\pi)^{m - k} \\pi \\bigl(\\lVert x^m f\\rVert_{0, k} + \\lVert x^m f\\rVert_{2, k}\\bigr) \\\\
>    &< \\infty
>    \\end{aligned}
>    $$
>
>    が成り立つ（ここで$x^m f$も$\\mathcal{S}(\\mathbb{R})$に属するから右辺は有限、さらに明示的な$\\lVert f\\rVert_{p, q}$たちの線形結合でも抑えられる）。
> 4. **基本対称性（平行移動・変調・スケーリング・共役反転）**
>    任意の実数$h \\in \\mathbb{R}$および$a \\in \\mathbb{R} \\setminus \\{0\\}$に対して、$f_h(x) := f(x - h)$、$M_h f(x) := e^{2\\pi i h x}f(x)$、$D_a f(x) := f(ax)$とおくと、
>
>    $$
>    \\begin{aligned}
>    \\widehat{f_h}(y) &= e^{-2\\pi i h y}\\widehat{f}(y), \\\\
>    \\widehat{M_h f}(y) &= \\widehat{f}(y - h), \\\\
>    \\widehat{D_a f}(y) &= \\frac{1}{\\lvert a\\rvert}\\widehat{f}\\!\\left(\\frac{y}{a}\\right), \\\\
>    \\widehat{\\overline{f}}(y) &= \\overline{\\widehat{f}(-y)}.
>    \\end{aligned}
>    $$

**証明.** **(1)** $k = 0$は自明である。$k = 1$を示す。任意の有界閉区間$[-R, R]$（$R > 0$）上で部分積分を実行すると、

$$
\\begin{aligned}
\\int_{-R}^{R} f'(x) e^{-2\\pi i x y}\\,dx
&= \\Bigl[f(x) e^{-2\\pi i x y}\\Bigr]_{-R}^{R} \\\\
&\\quad + 2\\pi i y \\int_{-R}^{R} f(x) e^{-2\\pi i x y}\\,dx.
\\end{aligned}
$$

ここで$\\lvert f(\\pm R)e^{\\mp 2\\pi i R y}\\rvert = \\lvert f(\\pm R)\\rvert \\le \\frac{\\lVert f\\rVert_{0,0} + \\lVert f\\rVert_{2,0}}{1 + R^2} \\xrightarrow{R \\to \\infty} 0$であり、右辺第2項も$f$の絶対可積分性より$2\\pi i y\\,\\widehat{f}(y)$へ収束する（左辺の$f'$も$\\mathcal{S}(\\mathbb{R})$に属するため独立に$R_1 \\to -\\infty,\\ R_2 \\to +\\infty$をとってもよいが、同じ極限値ゆえ両側極限は$R \\to \\infty$で一致する<!--mn:mn-19-2-->）。よって$\\widehat{f'}(y) = 2\\pi i y\\,\\widehat{f}(y)$がすべての$y \\in \\mathbb{R}$で成り立つ。一般の$k \\in \\mathbb{Z}_{\\ge 0}$は$f \\in \\mathcal{S}(\\mathbb{R}) \\implies f^{(j)} \\in \\mathcal{S}(\\mathbb{R})$と$k$に関する数学的帰納法より直ちに従う。

::: margin mn-19-2 | 上下限を別々に飛ばすこととの整合性 | 両側極限は$R \\to \\infty$で一致する
すでに$f' \\in \\mathcal{S}(\\mathbb{R})$ゆえ広義積分$\\int_{-\\infty}^\\infty f'(x)e^{-2\\pi i x y}\\,dx$の収束自体（$\\lim_{A\\to -\\infty,\\ B\\to +\\infty}\\int_A^B$の存在）が保証されているため、その値を計算する段になって対称区間$[-R, R]$で$R \\to \\infty$の極限をとっても、極限値が変わることはありません。
:::

**(2)** $m = 1$を<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (2)（積分記号下の微分）を用いて示す。被積分関数$K(y, x) := f(x) e^{-2\\pi i x y}$は$\\mathbb{R} \\times \\mathbb{R}$上連続であり、$y$に関する偏導関数

$$
\\frac{\\partial K}{\\partial y}(y, x) = (-2\\pi i x) f(x) e^{-2\\pi i x y}
$$

も$\\mathbb{R} \\times \\mathbb{R}$上連続である。そしてすべての$(y, x) \\in \\mathbb{R} \\times \\mathbb{R}$に対して$y$に依らない優関数

$$
\\begin{aligned}
\\lvert K(y, x)\\rvert
&= \\lvert f(x)\\rvert \\\\
&\\le \\frac{\\lVert f\\rVert_{0, 0} + \\lVert f\\rVert_{2, 0}}{1 + x^2}, \\\\
\\left\\lvert \\frac{\\partial K}{\\partial y}(y, x)\\right\\rvert
&= 2\\pi \\lvert x f(x)\\rvert \\\\
&\\le 2\\pi \\frac{\\lVert f\\rVert_{1, 0} + \\lVert f\\rVert_{3, 0}}{1 + x^2}
\\end{aligned}
$$

が存在し、右辺はいずれも$\\mathbb{R}$上で広義リーマン可積分である。よって<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (2)より$\\widehat{f} \\in C^1(\\mathbb{R})$かつ$(\\widehat{f})'(y) = \\widehat{(-2\\pi i x)f(x)}(y)$を得る。$x f(x)$もまた$\\mathcal{S}(\\mathbb{R})$に属するから、$m$に関する帰納法によりすべての$m \\in \\mathbb{Z}_{\\ge 0}$で$\\widehat{f} \\in C^m(\\mathbb{R})$（ゆえに$\\widehat{f} \\in C^\\infty(\\mathbb{R})$）かつ$(\\widehat{f})^{(m)}(y) = \\widehat{(-2\\pi i x)^m f(x)}(y)$が成り立つ。

**(3)** 任意の$m, k \\in \\mathbb{Z}_{\\ge 0}$を固定する。$g(x) := (-2\\pi i x)^m f(x)$とおくと$g \\in \\mathcal{S}(\\mathbb{R})$であり、(2)と(1)を順に適用すれば、すべての$y \\in \\mathbb{R}$に対して

$$
\\begin{aligned}
(2\\pi i y)^k (\\widehat{f})^{(m)}(y)
&= (2\\pi i y)^k \\widehat{g}(y) \\\\
&= \\widehat{g^{(k)}}(y) \\\\
&= (-2\\pi i)^m \\int_{-\\infty}^{\\infty} \\bigl(x^m f(x)\\bigr)^{(k)} e^{-2\\pi i x y}\\,dx
\\end{aligned}
$$

が成り立つ。絶対値をとると、$\\lvert (2\\pi i y)^k (\\widehat{f})^{(m)}(y)\\rvert = (2\\pi)^k \\lvert y^k (\\widehat{f})^{(m)}(y)\\rvert$より

$$
\\begin{aligned}
\\lvert y^k (\\widehat{f})^{(m)}(y)\\rvert
&\\le (2\\pi)^{m - k} \\int_{-\\infty}^{\\infty} \\bigl\\lvert (x^m f(x))^{(k)}\\bigr\\rvert\\,dx \\\\
&\\le (2\\pi)^{m - k} \\bigl(\\lVert x^m f\\rVert_{0, k} + \\lVert x^m f\\rVert_{2, k}\\bigr)\\int_{-\\infty}^{\\infty} \\frac{dx}{1 + x^2} \\\\
&= (2\\pi)^{m - k} \\pi \\bigl(\\lVert x^m f\\rVert_{0, k} + \\lVert x^m f\\rVert_{2, k}\\bigr).
\\end{aligned}
$$

右辺は$y \\in \\mathbb{R}$に依らない有限定数であるから、$y$について上限をとって$\\lVert \\widehat{f}\\rVert_{k, m} < \\infty$、すなわち$\\widehat{f} \\in \\mathcal{S}(\\mathbb{R})$が証明された。

**(4)** いずれも$\\mathbb{R}$上の変数変換で直接導かれる。平行移動では$u = x - h$（$du = dx$）とおくと

$$
\\begin{aligned}
\\widehat{f_h}(y)
&= \\int_{-\\infty}^{\\infty} f(u) e^{-2\\pi i (u + h) y}\\,du \\\\
&= e^{-2\\pi i h y}\\widehat{f}(y).
\\end{aligned}
$$

変調は$\\int f(x)e^{2\\pi i h x}e^{-2\\pi i x y}\\,dx = \\int f(x)e^{-2\\pi i x(y - h)}\\,dx = \\widehat{f}(y - h)$。スケーリングは$a > 0$のとき$u = ax$（$dx = a^{-1}du$）で積分の向きはそのまま、$a < 0$のとき$u = ax$（$dx = a^{-1}du = -\\lvert a\\rvert^{-1}du$）で積分の上下限が$\\infty$から$-\\infty$へ反転するため符号が打ち消し合い、いずれの場合も$\\frac{1}{\\lvert a\\rvert}\\widehat{f}\\bigl(\\frac{y}{a}\\bigr)$となる。最後の共役は積分の複素共役をとれば$\\overline{e^{-2\\pi i x y}} = e^{-2\\pi i x(-y)}$ゆえ$\\overline{\\widehat{f}(-y)}$を得る<!--mn:mn-19-3-->。$\\blacksquare$

::: margin mn-19-3 | 2π のついた正規化がなぜ美しいのか | スケーリング
フーリエ変換の指数に$e^{-2\\pi i x y}$と$2\\pi$を含めたことで、平行移動$f_h \\leftrightarrow e^{-2\\pi i h y}\\widehat{f}$の指数とスケーリング則の対称性がきれいになり、さらに次節（<!--ref:improper-schwartz#thm-19-2|定理 {n}.2-->[定理 19.2](#thm-19-2)<!--/ref-->）で示す$\\widehat{e^{-\\pi x^2}}(y) = e^{-\\pi y^2}$や<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->のポアソン和公式$\\sum f(n) = \\sum \\widehat{f}(n)$に一切の$\\sqrt{2\\pi}$や$(2\\pi)^{-1}$の余分な係数が付かなくなります。
:::

<!--ref:improper-schwartz#thm-19-1|定理 {n}.1-->[定理 19.1](#thm-19-1)<!--/ref-->の(4)にあるスケーリング則$\\widehat{D_a f}(y) = \\frac{1}{\\lvert a\\rvert}\\widehat{f}\\bigl(\\frac{y}{a}\\bigr)$は、波の解析において極めて重要な直観を表している。空間側で関数$f(ax)$（$a > 1$）のように横幅を$\\frac{1}{a}$倍にぎゅっと**縮めて**狭い領域に閉じ込めると、周波数側では$y/a$となってグラフが横に$a$倍に**広がる**。逆に空間側でゆっくり広がる波を作ると、周波数側では原点近くに鋭く集中する。この「位置の局在と周波数の広がりの反比例」と「滑らかさ$\\leftrightarrow$減衰の双対性」を、以下の対話型図解で確認しておこう。

<a id="fig-19-01"></a>
::: figure fig-19-01 対話型図解 19.1：滑らかさと無限遠減衰のフーリエ双対性
1. 不連続な矩形窓$\\mathbf{1}_{[-a, a]}(x)$（$O(\\lvert y\\rvert^{-1})$減衰）、折れ目のある三角窓$\\max(0, 1 - \\lvert x\\rvert/a)$（$O(\\lvert y\\rvert^{-2})$減衰）、および$\\mathcal{S}(\\mathbb{R})$に属するガウス関数$e^{-\\pi a x^2}$・1次エルミート×ガウス関数$2\\pi x e^{-\\pi a x^2}$を切り替え、空間側の滑らかさが周波数側の減衰速度を決める様子を比較しよう。なおガウス系$2$種のフーリエ像は次節の<!--ref:improper-schwartz#thm-19-2|定理 {n}.2-->[定理 19.2](#thm-19-2)<!--/ref-->と<!--ref:improper-schwartz#thm-19-1|定理 {n}.1-->[定理 19.1](#thm-19-1)<!--/ref--> (2) から導かれ、とくに$f(x) = 2\\pi x e^{-\\pi a x^2}$のフーリエ像$(-2\\pi i y)a^{-3/2}e^{-\\pi y^2/a}$は純虚関数のため、線形プロットでは虚部$\\operatorname{Im}\\widehat{f}(y)$を描画している。
2. パラメータ$a \\in [0.25, 4.0]$を動かして、スケーリング則$\\widehat{D_a f}(y) = \\frac{1}{\\lvert a\\rvert}\\widehat{f}(y/a)$による空間幅と周波数幅の反比例関係を観察しよう。半幅を表す矩形窓・三角窓では$a$の増加で空間側が拡幅・周波数側が縮小し、指数係数を表すガウス系2種では$a$の増加で空間側が縮小・周波数側が拡幅する。
3. 冪指数$k \\in \\{0, 1, 2, 3\\}$の重み付き裾野$\\lvert y\\rvert^k\\lvert\\widehat{f}(y)\\rvert$や対数減衰プロットを確かめよう。矩形窓の$k \\ge 2$や三角窓の$k = 3$では$\\widehat{f}(y)$の零点列上で$0$をとりつつ振幅が非有界に増大して$\\sup_{y\\in\\mathbb{R}}\\lvert y\\rvert^k\\lvert\\widehat{f}(y)\\rvert = \\infty$となり（$+\\infty$への極限ではない）、一方$\\mathcal{S}(\\mathbb{R})$の2関数では任意の$k$で有界に抑えられる。なお有限区間上の数値描画は直観の確認であり、全実軸上の<!--ref:improper-schwartz#thm-19-1|定理 {n}.1-->[定理 19.1](#thm-19-1)<!--/ref-->の証明に代わるものではない。
:::

<!--ref:improper-schwartz#thm-19-1|定理 {n}.1-->[定理 19.1](#thm-19-1)<!--/ref-->によって、$\\mathcal{S}(\\mathbb{R})$の関数はフーリエ変換しても$\\mathcal{S}(\\mathbb{R})$の外へ出ないことが確定した。しかしここまでの議論は抽象的な閉包性であり、まだ具体的な$\\mathcal{S}(\\mathbb{R})$の関数を$1$つもフーリエ変換していない。そこで次節では、$\\mathcal{S}(\\mathbb{R})$の中で最も基本的な関数であるガウス関数$e^{-\\pi x^2}$のフーリエ変換を直接計算し、この空間に具体的な「自己双対の核」が住んでいることを確かめよう。

---

<a id="sec-19-2"></a>
## §19.2 長方形周回路によるガウス関数$e^{-\\pi x^2}$の自己双対性

::: prereq
### 星形領域におけるコーシーの積分定理とML評価 | <!--ref:cauchy-integral#thm-7-2|第{n}章 §{n}.2 定理 {n}.2-->[第7章 §7.2 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->
整関数$e^{-\\pi z^2}$の長方形周回路に沿う複素線積分が$0$になること、および線積分のML評価（<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->）。

### ガンマ関数の相補公式と特殊値 | <!--ref:gamma-function#thm-12-3|第{n}章 §{n}.3 定理 {n}.3-->[第12章 §12.3 定理 12.3](./ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref-->
$\\Gamma(1/2) = \\sqrt{\\pi}$（ガウス積分をガンマ関数から導く方法1で使用）。

### 広義リーマン積分の積分記号下微分 | <!--ref:improper-integrals-fubini#thm-18-1|第{n}章 §{n}.1 定理 {n}.1-->[第18章 §18.1 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->
優関数のもとでの広義積分の連続性とパラメータ微分（ガウス積分の初等証明・方法2で使用）。

### シュワルツ空間とフーリエ変換の対称性 | <!--ref:improper-schwartz#thm-19-1|第{n}章 §{n}.1 定理 {n}.1-->[第19章 §19.1 定理 19.1](#thm-19-1)<!--/ref-->
フーリエ変換の定義（<!--ref:improper-schwartz#def-19-1|定義 {n}.1-->[定義 19.1](#def-19-1)<!--/ref-->）とスケーリング則・平行移動則。
:::

フーリエ変換の計算において、ガウス関数$e^{-\\pi x^2}$ほど特別な存在はない。なぜなら、まず$x = 0$でのフーリエ変換の値$\\widehat{g}(0) = \\int_{-\\infty}^\\infty e^{-\\pi x^2}\\,dx$がぴったり$1$になるだけでなく、任意の周波数$y \\in \\mathbb{R}$に対しても

$$
\\begin{aligned}
\\widehat{g}(y)
&= \\int_{-\\infty}^{\\infty} e^{-\\pi x^2} e^{-2\\pi i x y}\\,dx \\\\
&= e^{-\\pi y^2} \\int_{-\\infty}^{\\infty} e^{-\\pi (x + i y)^2}\\,dx
\\end{aligned}
$$

と**平方完成**（completing the square）ができるからだ！

もし積分変数$x$の右に付いた複素数のズレ$+iy$を、平行移動の変数変換$z = x + iy$で吸収してよいのなら、積分の値は$\\int_{-\\infty}^\\infty e^{-\\pi z^2}\\,dz = 1$に戻り、$\\widehat{g}(y) = e^{-\\pi y^2}$となるはずである。しかし$x \\in \\mathbb{R}$を動かすとき、$z = x + iy$は実軸ではなく高さ$y$の**水平直線**$\\operatorname{Im}(z) = y$を走っている。この水平直線上の積分が実軸上の積分と等しいことを保証してくれるのが、まさに<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->で証明した**コーシーの積分定理**（長方形周回路の縦辺が$R \\to \\infty$で消滅する議論）である<!--mn:mn-19-4-->！

::: margin mn-19-4 | 実数変数変換では不可能な移動 | 長方形周回路
実数の範囲で変数変換$u = x + c$（$c \\in \\mathbb{R}$）を行うのは実軸上の平行移動ですが、$c = iy$という純虚数方向のシフトは複素平面内の積分路移動にほかなりません。被積分関数$e^{-\\pi z^2}$が複素平面$\\mathbb{C}$全体で極を1つも持たない整関数であり、かつ横へ行くほど$e^{-\\pi R^2}$の速さで暴落してくれるからこそ、長方形の左右の縦辺が完全に消えてくれます。
:::

その前にまず、ガウス積分の基本値$\\int_{-\\infty}^\\infty e^{-\\pi x^2}\\,dx = 1$（すなわち$\\int_0^\\infty e^{-u^2}\\,du = \\frac{\\sqrt{\\pi}}{2}$）を確かめておこう。<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->の$\\Gamma(1/2) = \\sqrt{\\pi}$で$t = u^2$と置換すればすぐ得られるが、実は<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->（積分記号下の微分）だけを使えば、2変数重積分の極座標変換（ヤコビアン）すら使わずにわずか数行で直接証明することもできる。検算も兼ねて両面を押さえておこう。

<a id="lem-19-1"></a>
> **補題 19.1（ガウス積分の厳密値）**
> 広義リーマン積分として次が成り立つ：
>
> $$
> \\int_{-\\infty}^{\\infty} e^{-\\pi x^2}\\,dx = 1.
> $$

**証明.** ガウス関数$x \\mapsto e^{-\\pi x^2}$は$\\mathbb{R}$上連続かつ偶関数であり、$\\lvert x\\rvert \\ge 1$で$e^{-\\pi x^2} \\le e^{-\\pi \\lvert x\\rvert}$ゆえ$\\mathbb{R}$上で絶対収束する。変数変換$u = \\sqrt{\\pi}\\,x$（$du = \\sqrt{\\pi}\\,dx$）により、示すべき等式は$\\int_0^\\infty e^{-u^2}\\,du = \\frac{\\sqrt{\\pi}}{2}$と同値である。

方法1として<!--ref:gamma-function#thm-12-3|第{n}章 定理 {n}.3-->[第12章 定理 12.3](./ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref-->の$\\Gamma(1/2) = \\sqrt{\\pi}$を用いれば、$t = u^2$（$dt = 2u\\,du$）の置換で

$$
\\begin{aligned}
\\sqrt{\\pi}
&= \\Gamma\\!\\left(\\frac{1}{2}\\right) \\\\
&= \\int_0^\\infty e^{-t} t^{-1/2}\\,dt \\\\
&= 2\\int_0^\\infty e^{-u^2}\\,du
\\end{aligned}
$$

となり直ちに従う。

方法2として1変数微積分のみで自己完結に示すには、$t \\ge 0$に対して関数

$$
\\begin{aligned}
G(t) &:= \\left(\\int_0^t e^{-u^2}\\,du\\right)^2 \\\\
&\\quad + \\int_0^1 \\frac{e^{-t^2(1 + v^2)}}{1 + v^2}\\,dv
\\end{aligned}
$$

を考える（各$t \\ge 0$に対して第2項の被積分関数は有界閉区間$[0, 1]$上で連続である）。$f(t, v) := \\frac{e^{-t^2(1 + v^2)}}{1 + v^2}$と$\\partial_t f(t, v) = -2t e^{-t^2(1 + v^2)}$は$[0, \\infty) \\times [0, 1]$上で連続であり、任意の$T > 0$に対し$[0, T] \\times [0, 1]$上で有界ゆえ、各$[0, T]$に<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (2) を適用することで$G$は$[0, \\infty)$上$C^1$級となる。第1項では微積分学の基本定理と連鎖律を用いて、

$$
\\begin{aligned}
G'(t)
&= 2 e^{-t^2}\\int_0^t e^{-u^2}\\,du \\\\
&\\quad - 2t e^{-t^2}\\int_0^1 e^{-t^2 v^2}\\,dv
\\end{aligned}
$$

を得る。$t = 0$では両項とも直接$0$ゆえ$G'(0) = 0$であり、$t > 0$では第2項で$w = t v$（$dw = t\\,dv$）と置換することで

$$
\\begin{aligned}
G'(t)
&= 2 e^{-t^2}\\int_0^t e^{-u^2}\\,du \\\\
&\\quad - 2 e^{-t^2}\\int_0^t e^{-w^2}\\,dw \\\\
&= 0
\\end{aligned}
$$

となる。よって$G(t)$は$[0, \\infty)$上で定数であり、$G(0) = \\int_0^1 \\frac{dv}{1 + v^2} = \\frac{\\pi}{4}$に等しい。一方、$t \\ge 1$では第2項について

$$
\\begin{aligned}
0
&\\le \\int_0^1 \\frac{e^{-t^2(1 + v^2)}}{1 + v^2}\\,dv \\\\
&\\le e^{-t^2}\\int_0^1 dv \\\\
&= e^{-t^2} \\xrightarrow{t \\to \\infty} 0
\\end{aligned}
$$

であるから、$t \\to \\infty$の極限をとれば$\\bigl(\\int_0^\\infty e^{-u^2}\\,du\\bigr)^2 = \\frac{\\pi}{4}$を得る。被積分関数は正ゆえ$\\int_0^\\infty e^{-u^2}\\,du = \\frac{\\sqrt{\\pi}}{2}$、すなわち$\\int_{-\\infty}^\\infty e^{-\\pi x^2}\\,dx = 1$である。$\\blacksquare$

なお、<!--ref:improper-schwartz#lem-19-1|補題 {n}.1-->[補題 19.1](#lem-19-1)<!--/ref-->を複素平面の水平直線へ広げ、複素定数$w$についての「シフト不変性」を組み込んだものが、次の**ガウス関数の自己双対性定理**である。

<a id="thm-19-2"></a>
> **定理 19.2（ガウス関数$e^{-\\pi x^2}$のフーリエ自己双対性とスケール変換）**
> 1. **複素平行移動不変性**
>    すべての複素数$w \\in \\mathbb{C}$に対して広義リーマン積分$\\int_{-\\infty}^\\infty e^{-\\pi(x + w)^2}\\,dx$は絶対収束し、その値は$w$に依らず一定である：
>
>    $$
>    \\int_{-\\infty}^{\\infty} e^{-\\pi (x + w)^2}\\,dx = 1.
>    $$
>
> 2. **フーリエ自己双対性とスケール変換**
>    $g(x) := e^{-\\pi x^2} \\in \\mathcal{S}(\\mathbb{R})$とおくと、すべての$y \\in \\mathbb{R}$に対して
>
>    $$
>    \\widehat{g}(y) = e^{-\\pi y^2} = g(y)
>    $$
>
>    が成り立つ。さらに任意の正の実数$a > 0$と$g_a(x) := e^{-\\pi a x^2}$に対して、すべての$y \\in \\mathbb{R}$で
>
>    $$
>    \\widehat{g_a}(y) = \\frac{1}{\\sqrt{a}}e^{-\\pi y^2 / a}.
>    $$

**証明.** **(1)** $w = u + i v$（$u, v \\in \\mathbb{R}$）とおく。実数の平行移動$x' = x + u$により

$$
\\int_{-\\infty}^{\\infty} e^{-\\pi(x + u + iv)^2}\\,dx
= \\int_{-\\infty}^{\\infty} e^{-\\pi(x' + iv)^2}\\,dx'
$$

と帰着でき、また$\\lvert e^{-\\pi(x' + iv)^2}\\rvert = e^{\\pi v^2} e^{-\\pi (x')^2}$ゆえ任意の$w \\in \\mathbb{C}$に対して積分は絶対収束する。よって最初から$w = iv$（$v \\in \\mathbb{R}$）の場合を示せばよい。$v = 0$なら<!--ref:improper-schwartz#lem-19-1|補題 {n}.1-->[補題 19.1](#lem-19-1)<!--/ref-->そのものゆえ、以下$v \\ne 0$とする（対称性または同じ手順で$v > 0,\\ v < 0$の両方を一括で扱えるが、向きを明瞭にするためまず$v > 0$を扱い、$v < 0$は$\\overline{e^{-\\pi(x - i\\lvert v\\rvert)^2}} = e^{-\\pi(x + i\\lvert v\\rvert)^2}$と複素共役から即座に出ることに注意しよう<!--mn:mn-19-5-->）。

::: margin mn-19-5 | 下半平面の場合を共役1行で片付ける理由 | $\\overline{e^{-\\pi(x - i\\lvert v\\rvert)^2}} = e^{-\\pi(x + i\\lvert v\\rvert)^2}$と複素共役から即座に出る
$v < 0$では$v = -\\lvert v\\rvert$とおくと、被積分関数$e^{-\\pi(x - i\\lvert v\\rvert)^2}$は$e^{-\\pi(x + i\\lvert v\\rvert)^2}$の複素共役そのものです。したがって$v > 0$のケースで積分値が実数$1$であると証明できさえすれば、共役をとることで$v < 0$の積分値も$\\overline{1} = 1$と自動的に確定します。
:::

いま$v > 0$を固定し、各$R > 0$に対して4頂点$-R, R, R + iv, -R + iv$を反時計回りに結ぶ長方形閉曲線$\\Gamma_R := \\gamma_1 + \\gamma_2 + \\gamma_3 + \\gamma_4$を考える：
- 下辺$\\gamma_1$：$z = t$（$t \\colon -R \\to R$）
- 右辺$\\gamma_2$：$z = R + i s$（$s \\colon 0 \\to v$）
- 上辺$\\gamma_3$：$z = t + i v$（$t \\colon R \\to -R$、左向き）
- 左辺$\\gamma_4$：$z = -R + i s$（$s \\colon v \\to 0$）

被積分関数$h(z) := e^{-\\pi z^2}$は$\\mathbb{C}$全体で正則（整関数）であるから、星形領域$\\mathbb{C}$におけるコーシーの積分定理（<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->）より

$$
\\int_{\\Gamma_R} e^{-\\pi z^2}\\,dz = 0.
$$

各辺の積分を書き下すと、

$$
\\begin{aligned}
\\int_{-R}^{R} e^{-\\pi t^2}\\,dt &- \\int_{-R}^{R} e^{-\\pi (t + i v)^2}\\,dt \\\\
&= -\\int_{\\gamma_2} e^{-\\pi z^2}\\,dz - \\int_{\\gamma_4} e^{-\\pi z^2}\\,dz.
\\end{aligned}
$$

右辺の縦2辺$\\gamma_2, \\gamma_4$上の絶対値をML評価（<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->）で抑えよう。$z = \\pm R + i s$（$0 \\le s \\le v$）上では$\\operatorname{Re}(z^2) = R^2 - s^2 \\ge R^2 - v^2$ゆえ、

$$
\\bigl\\lvert e^{-\\pi z^2}\\bigr\\rvert
= e^{-\\pi (R^2 - s^2)}
\\le e^{\\pi v^2} e^{-\\pi R^2}
$$

が成り立つ。両辺とも弧長$L(\\gamma_2) = L(\\gamma_4) = v$であるから、

$$
\\begin{aligned}
\\left\\lvert \\int_{\\gamma_2} e^{-\\pi z^2}\\,dz + \\int_{\\gamma_4} e^{-\\pi z^2}\\,dz\\right\\rvert
&\\le 2 v e^{\\pi v^2} e^{-\\pi R^2} \\\\
&\\xrightarrow{R \\to \\infty} 0.
\\end{aligned}
$$

また左辺の第1項は$R \\to \\infty$で<!--ref:improper-schwartz#lem-19-1|補題 {n}.1-->[補題 19.1](#lem-19-1)<!--/ref-->より$1$へ、第2項は$\\int_{-\\infty}^\\infty e^{-\\pi(t + iv)^2}\\,dt$へ収束する（絶対収束ゆえ対称極限$\\lim_{R\\to\\infty}\\int_{-R}^R$は両側極限に一致する）。したがって

$$
\\int_{-\\infty}^{\\infty} e^{-\\pi(t + iv)^2}\\,dt = 1.
$$

$v < 0$の場合は$v = -\\lvert v\\rvert$として両辺の複素共役をとれば$\\overline{1} = 1$となり、すべての$w \\in \\mathbb{C}$で(1)が証明された。

**(2)** 任意の$y \\in \\mathbb{R}$に対し、指数部分を平方完成すると

$$
-\\pi x^2 - 2\\pi i x y
= -\\pi(x + iy)^2 - \\pi y^2
$$

であるから、(1)で$w = iy$とおいて

$$
\\begin{aligned}
\\widehat{g}(y)
&= \\int_{-\\infty}^{\\infty} e^{-\\pi x^2 - 2\\pi i x y}\\,dx \\\\
&= e^{-\\pi y^2} \\int_{-\\infty}^{\\infty} e^{-\\pi(x + iy)^2}\\,dx \\\\
&= e^{-\\pi y^2}.
\\end{aligned}
$$

さらに$a > 0$に対し$g_a(x) = g(\\sqrt{a}\\,x)$であるから、スケーリング則（<!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](#thm-19-1)<!--/ref--> (4)）を適用すれば、

$$
\\widehat{g_a}(y)
= \\frac{1}{\\sqrt{a}}\\,\\widehat{g}\\!\\left(\\frac{y}{\\sqrt{a}}\\right)
= \\frac{1}{\\sqrt{a}} e^{-\\pi y^2 / a}
$$

を得る。$\\blacksquare$

<!--ref:improper-schwartz#thm-19-2|定理 {n}.2-->[定理 19.2](#thm-19-2)<!--/ref-->のスケール変換の式$\\widehat{g_a}(y) = a^{-1/2}e^{-\\pi y^2/a}$を、具体的な数値で試してみよう。$a = 1$では$\\widehat{e^{-\\pi x^2}}(y) = e^{-\\pi y^2}$と完全に同じ形に戻る。一方$a = \\varepsilon^2$（たとえば$\\varepsilon = 0.1,\\ a = 0.01$）にとると、周波数側で$h_{0.1}(y) = e^{-0.01\\pi y^2}$と横に広くゆるやかに広がる重みのフーリエ変換が、空間側では中心値$10$・幅$0.1$程度に鋭く尖りながら全面積$\\int_{-\\infty}^\\infty K_{0.1}(x)\\,dx = 1$を保つ関数

$$
K_\\varepsilon(x) := \\frac{1}{\\varepsilon}e^{-\\pi x^2 / \\varepsilon^2}
$$

へと変身する。この「幅$\\varepsilon$で鋭く尖り、面積は常に$1$の釣鐘」こそが、次章（<!--ch:fourier-->[第20章](./ch20-fourier-transform-and-inversion.md)<!--/ch-->）でフーリエ反転公式を証明する鍵である。

::: tip ここを覚えておこう（後の章への伏線）：シュワルツ空間$\\mathcal{S}(\\mathbb{R})$とガウス関数が第IV部を貫く
<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->の極限・順序交換定理と本章の$\\mathcal{S}(\\mathbb{R})$・ガウス自己双対性は、第IV部の以降の展開を支える共通の土台になります。<!--ch:fourier-->[第20章](./ch20-fourier-transform-and-inversion.md)<!--/ch-->では$K_\\varepsilon$を用いてフーリエ反転公式と$L^2$内積保存を示し、<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->では$\\mathcal{S}(\\mathbb{R})$の周期化とガウス関数からポアソン和公式とヤコビのテータ反転を導きます。さらに<!--ch:mellin..weil-explicit-formula-->[第22章](./ch22-mellin-transform-and-smoothing.md)〜[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->で横軸を対数$u = \\log x$へ取り直して素数の階段$\\psi(e^u)$を扱う段階では、階段の高さが$e^u$程度の速さで増えるため、任意のべき$\\lvert u\\rvert^{-m}$より速いだけの減衰では遠方の積分を抑えきれなくなります。そこで対数横軸では、有限区間の外で$0$になる滑らかな関数やガウス関数のようにさらに速く落ちる窓を選び直して、平滑化した素数和をメリン反転と零点の和へ結びつけます。
:::

もっとも、本章で証明したのは「$\\mathcal{F}$が$\\mathcal{S}(\\mathbb{R})$を$\\mathcal{S}(\\mathbb{R})$の中へ写すこと（$\\mathcal{F}(\\mathcal{S}(\\mathbb{R})) \\subset \\mathcal{S}(\\mathbb{R})$）」と「ガウス関数族の具体的な変換」までである。任意の$f \\in \\mathcal{S}(\\mathbb{R})$について、分解された波$\\widehat{f}(y)$から元の$f(x)$を本当に取り戻せるのか、また空間側と周波数側のエネルギーは保存されるのかという問いはまだ残っている。次章（<!--ch:fourier-->[第20章](./ch20-fourier-transform-and-inversion.md)<!--/ch-->）では、いま作った狭幅の釣鐘$K_\\varepsilon$を使ってこのフーリエ反転公式を証明する。

---

<a id="sec-19-3"></a>
## §19.3 演習問題

---

<a id="col-19-01"></a>
::: info 章末余白コラム：フーリエ変換で形が変わらない関数はガウス関数だけか——固有値$1, -i, -1, i$の循環
<!--ref:improper-schwartz#thm-19-2|定理 {n}.2-->[定理 19.2](#thm-19-2)<!--/ref-->で見たように、ガウス関数$f_0(x) := e^{-\\pi x^2}$は$\\widehat{f_0} = f_0$を満たす。では、フーリエ変換しても「元の関数と同じ形（定数倍）」に戻る関数は$f_0$だけだろうか。既習の<!--ref:improper-schwartz#thm-19-1|定理 {n}.1-->[定理 19.1](#thm-19-1)<!--/ref-->を使って、小さな計算を手で試してみよう。

まず$f_1(x) := x e^{-\\pi x^2}$に<!--ref:improper-schwartz#thm-19-1|定理 {n}.1-->[定理 19.1](#thm-19-1)<!--/ref--> (2)（$m = 1$）を適用すると、$(\\widehat{f_0})'(y) = -2\\pi i\\,\\widehat{f_1}(y)$である。左辺は$f_0'(y) = -2\\pi y e^{-\\pi y^2}$に等しいから、両辺を$-2\\pi i$で割れば

$$
\\widehat{f_1}(y) = -i\\,y e^{-\\pi y^2} = (-i) f_1(y)
$$

となり、$f_1$もまた固有値$-i$で同じ形に戻る！ 次に$x^2 f_0(x)$を試すと、今度は$2$回微分より$f_0''(y) = (4\\pi^2 y^2 - 2\\pi)e^{-\\pi y^2} = -4\\pi^2\\,\\widehat{x^2 f_0}(y)$となるため、$\\widehat{x^2 f_0}(y) = \\bigl(-y^2 + \\frac{1}{2\\pi}\\bigr)e^{-\\pi y^2}$と余分な定数項が現れ、単独では定数倍にならない。そこで定数項がちょうど釣り合うように$f_2(x) := (4\\pi x^2 - 1)e^{-\\pi x^2}$を組んでみると、

$$
\\begin{aligned}
\\widehat{f_2}(y)
&= 4\\pi\\left(-y^2 + \\frac{1}{2\\pi}\\right)e^{-\\pi y^2} - e^{-\\pi y^2} \\\\
&= -(4\\pi y^2 - 1)e^{-\\pi y^2} \\\\
&= (-1) f_2(y)
\\end{aligned}
$$

と見事に固有値$-1$の固有関数が生まれる。同様に$f_3(x) := (4\\pi x^3 - 3x)e^{-\\pi x^2}$では$f_0'''(y) = (-8\\pi^3 y^3 + 12\\pi^2 y)e^{-\\pi y^2} = 8\\pi^3 i\\,\\widehat{x^3 f_0}(y)$から$\\widehat{f_3} = (+i) f_3$が得られる（これは<!--ex:improper-schwartz#exr-19-1|問題 {n}.1-->[問題 19.1](../exercises/ex19.md#exr-19-1)<!--/ex--> (2) で扱うエルミート多項式$\\mathrm{He}_k(\\sqrt{2\\pi}\\,x)e^{-\\pi x^2}$の定数倍の系列である）。

なぜこうした多項式×ガウス関数の系列が次々と固有関数になり、固有値が$-i$倍ずつ巡回するのか。<!--ref:improper-schwartz#thm-19-1|定理 {n}.1-->[定理 19.1](#thm-19-1)<!--/ref--> (1), (2) を見ると、$2$階微分作用素$-\\frac{d^2}{dx^2}$と乗算作用素$4\\pi^2 x^2$は$\\widehat{-f''}(y) = 4\\pi^2 y^2\\widehat{f}(y)$、$\\widehat{4\\pi^2 x^2 f}(y) = -(\\widehat{f})''(y)$と役割を入れ替えるため、対称和$(Lf)(x) := -f''(x) + 4\\pi^2 x^2 f(x)$は$\\widehat{Lf} = L\\widehat{f}$とフーリエ変換に可換になり、$L$の各固有空間を$\\mathcal{F}$が不変に保つ（ただし可換性だけでは固有空間が$1$次元と分かるまで個々の固有関数の一致は言えない）。また次章（<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref--> (3)）で示す$\\mathcal{F}^4 = \\mathrm{id}$からは固有値が$1$の$4$乗根に限られることが分かるが、巡る順序までは決まらない。そこで$1$階の作用素$(Af)(x) := 2\\pi x f(x) - f'(x)$をとると、<!--ref:improper-schwartz#thm-19-1|定理 {n}.1-->[定理 19.1](#thm-19-1)<!--/ref--> (1), (2) より$\\mathcal{F}(Af)(y) = i(\\widehat{f})'(y) - 2\\pi i y\\,\\widehat{f}(y) = -i(A\\widehat{f})(y)$が成り立ち、しかも$A\\bigl(P(x)e^{-\\pi x^2}\\bigr) = \\bigl(4\\pi x P(x) - P'(x)\\bigr)e^{-\\pi x^2}$は非零の$k$次多項式$P$を次数が$1$高い非零の$(k + 1)$次多項式へ移す。したがって$f_0(x) = e^{-\\pi x^2}$から出発して$A^k f_0$を作れば（上の$f_0, f_1, f_2, f_3$とは非零定数倍$Af_0 = 4\\pi f_1,\\ A^2 f_0 = 4\\pi f_2,\\ A^3 f_0 = 16\\pi^2 f_3$で対応する）、各$A^k f_0 \\ne 0$が$\\mathcal{F}(A^k f_0) = (-i)^k A^k f_0$を満たし、固有値が$1, -i, -1, i$の順に巡回することが直ちに従うのである。また$\\widehat{f_2} = -f_2$を<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->のポアソン和公式へ入れれば$\\sum_{n\\in\\mathbb{Z}}(4\\pi n^2 - 1)e^{-\\pi n^2} = -\\sum_{n\\in\\mathbb{Z}}(4\\pi n^2 - 1)e^{-\\pi n^2}$、すなわち$\\sum_{n\\in\\mathbb{Z}}(4\\pi n^2 - 1)e^{-\\pi n^2} = 0$（<!--ex:poisson-theta#exr-21-4|第{n}章 問題 {n}.4-->[第21章 問題 21.4](../exercises/ex21.md#exr-21-4)<!--/ex--> (1)）が一瞬で得られる点も面白い。
:::
`,a=`# 第<!--chnum:improper-schwartz-->19<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->〜<!--ref:improper-schwartz#sec-19-1|{label}（§{n}.1〜§{n}.2）-->[第19章（§19.1〜§19.2）](../chapters/ch19-improper-integrals-and-schwartz-space.md#sec-19-1)<!--/ref-->の定義・補題・命題・定理・系および大学初年次の微分積分学・線形代数・集合と位相のみで解くことができる。

---

<a id="exr-19-1"></a>
### 問題 19.1（計算・証明｜★★☆）
次の各関数について、シュワルツ空間$\\mathcal{S}(\\mathbb{R})$に属するか否かを判定し、その根拠を厳密に示せ。また後半ではエルミート多項式を通じた$\\mathcal{S}(\\mathbb{R})$の半ノルム評価を行う。

1. 次の2つの関数が$\\mathcal{S}(\\mathbb{R})$に属するか判定せよ：
   - （a）$f(x) := \\frac{1}{1 + x^2}$
   - （b）$g(x) := e^{-x^2}\\sin(e^{x^2})$
2. 各$k \\in \\mathbb{Z}_{\\ge 0}$に対し、本問限定の記号として$\\mathrm{He}_k(x) := (-1)^k e^{x^2}\\frac{d^k}{dx^k}(e^{-x^2})$とおく（物理学者型の**エルミート多項式**であり、調和数$H_N$やヘビサイド関数$H(x)$とは区別する）。$\\mathrm{He}_k(x)$が最高次項$2^k x^k$を持つ$k$次多項式であることを数学的帰納法で示し、すべての$k \\in \\mathbb{Z}_{\\ge 0}$に対して関数$\\varphi_k(x) := \\mathrm{He}_k(x)e^{-x^2/2}$が$\\mathcal{S}(\\mathbb{R})$に属すること、および$\\lVert e^{-x^2}\\rVert_{m, k}$に対する具体的な上界評価を導け。

::: details ヒント
1. （a）は$C^\\infty(\\mathbb{R})$だが$x^m f(x)$が$m \\ge 3$で有界でなくなる。（b）は有界かつ$\\sin$の項が消えるわけではないうえ、1回微分すると$\\frac{d}{dx}\\sin(e^{x^2}) = 2x e^{x^2}\\cos(e^{x^2})$となり指数因子が相殺して$e^{-x^2}$が消えてしまうため$g'(x)$すら無限遠で有界でない！
2. $\\frac{d}{dx}(\\mathrm{He}_k(x)e^{-x^2}) = -\\mathrm{He}_{k+1}(x)e^{-x^2}$を計算すると漸化式$\\mathrm{He}_{k+1}(x) = 2x\\,\\mathrm{He}_k(x) - \\mathrm{He}_k'(x)$が得られ、最高次項$2^k x^k$が従う。また$u^n e^{-u} \\le n!$（$u \\ge 0$）に$u = x^2/2,\\ n = \\lceil p/2\\rceil$を当てはめれば、$\\lvert x\\rvert \\le 1$と$\\lvert x\\rvert > 1$に分けて$\\sup_{x\\in\\mathbb{R}}\\lvert x^p e^{-x^2/2}\\rvert \\le \\max(1, 2^n n!)$の有界性が得られる。
:::

::: details 解答
1. - **（a）$f(x) = \\frac{1}{1 + x^2}$は$\\mathcal{S}(\\mathbb{R})$に属さない**
     $f \\in C^\\infty(\\mathbb{R})$であるが、$m = 3,\\ k = 0$ととると

     $$
     \\begin{aligned}
     \\lvert x^3 f^{(0)}(x)\\rvert
     &= \\frac{\\lvert x\\rvert^3}{1 + x^2} \\\\
     &\\xrightarrow{\\lvert x\\rvert \\to \\infty} +\\infty
     \\end{aligned}
     $$

     となり、$\\lVert f\\rVert_{3, 0} = \\infty$である。ゆえに$f \\notin \\mathcal{S}(\\mathbb{R})$。
   - **（b）$g(x) = e^{-x^2}\\sin(e^{x^2})$も$\\mathcal{S}(\\mathbb{R})$に属さない**
     $\\lvert x^m g(x)\\rvert \\le \\lvert x\\rvert^m e^{-x^2}$ゆえ任意の$m \\ge 0$で$\\lVert g\\rVert_{m, 0} < \\infty$を満たし、$g(x)$自身の値は任意の多項式より速く減衰する。しかし1階導関数を計算すると、

     $$
     g'(x) = -2x e^{-x^2}\\sin(e^{x^2}) + 2x\\cos(e^{x^2})
     $$

     となり、第2項で$e^{-x^2}$と$e^{x^2}$が相殺する。点列$x_n := \\sqrt{\\log(2\\pi n)} \\to \\infty$（$n \\in \\mathbb{N}$）では$\\cos(e^{x_n^2}) = \\cos(2\\pi n) = 1$であるから、

     $$
     \\begin{aligned}
     \\lvert g'(x_n)\\rvert
     &\\ge 2x_n - 2x_n e^{-x_n^2} \\\\
     &\\xrightarrow{n \\to \\infty} +\\infty
     \\end{aligned}
     $$

     となり$\\lVert g\\rVert_{0, 1} = \\infty$、したがって$g \\notin \\mathcal{S}(\\mathbb{R})$である（$f$は滑らかだが減衰不足、$g$は値自体はどの多項式よりも速く減衰するが導関数の減衰が成り立たない例）。

2. $k = 0$のとき$\\mathrm{He}_0(x) = 1 = 2^0 x^0$で成り立つ。ある$k \\in \\mathbb{Z}_{\\ge 0}$で$\\mathrm{He}_k(x)$が最高次項$2^k x^k$の$k$次多項式であると仮定する。定義$(-1)^k \\mathrm{He}_k(x)e^{-x^2} = \\frac{d^k}{dx^k}(e^{-x^2})$の両辺を$x$で微分すると、

   $$
   \\begin{aligned}
   (-1)^{k+1} \\mathrm{He}_{k+1}(x) e^{-x^2}
   &= \\frac{d}{dx}\\bigl((-1)^k \\mathrm{He}_k(x) e^{-x^2}\\bigr) \\\\
   &= (-1)^k \\bigl(\\mathrm{He}_k'(x) - 2x\\,\\mathrm{He}_k(x)\\bigr) e^{-x^2}.
   \\end{aligned}
   $$

   両辺に$(-1)^{k+1}e^{x^2}$を掛けて

   $$
   \\mathrm{He}_{k+1}(x) = 2x\\,\\mathrm{He}_k(x) - \\mathrm{He}_k'(x)
   $$

   を得る。仮定より$2x\\,\\mathrm{He}_k(x)$は最高次項$2^{k+1} x^{k+1}$の$(k+1)$次多項式であり、$\\mathrm{He}_k'(x)$は高々$k-1$次（$k = 0$なら$0$）であるから、$\\mathrm{He}_{k+1}(x)$も最高次項$2^{k+1}x^{k+1}$の$(k+1)$次多項式である。帰納法によりすべての$k \\in \\mathbb{Z}_{\\ge 0}$で主張が示された。

   次に$\\varphi_k(x) = \\mathrm{He}_k(x)e^{-x^2/2}$について、帰納法より任意の$r \\in \\mathbb{Z}_{\\ge 0}$に対し$\\varphi_k^{(r)}(x) = Q_{k, r}(x) e^{-x^2/2}$（$Q_{k, r}$は多項式）と書ける。任意の実数$u \\ge 0$と$n \\in \\mathbb{Z}_{\\ge 0}$に対して$e^u \\ge \\frac{u^n}{n!}$であるから、任意の実数$x \\in \\mathbb{R}$と非負整数$p \\in \\mathbb{Z}_{\\ge 0}$に対して$u = \\frac{x^2}{2}$、$n = \\lceil p/2\\rceil$とおくと、$\\lvert x\\rvert \\le 1$では$\\lvert x\\rvert^p e^{-x^2/2} \\le 1$、$\\lvert x\\rvert > 1$では$\\lvert x\\rvert^p \\le \\lvert x\\rvert^{2n} = 2^n u^n$ゆえ

   $$
   \\sup_{x \\in \\mathbb{R}} \\bigl\\lvert x^p e^{-x^2/2}\\bigr\\rvert \\le \\max\\!\\left(1,\\, 2^n n!\\right) < \\infty.
   $$

   多項式$x^m Q_{k, r}(x) = \\sum_{p=0}^D c_p x^p$の各項へこれを適用すれば、すべての$m, r \\in \\mathbb{Z}_{\\ge 0}$で$\\lVert \\varphi_k\\rVert_{m, r} \\le \\sum_{p=0}^D \\lvert c_p\\rvert \\max(1, 2^{\\lceil p/2\\rceil}\\lceil p/2\\rceil!) < \\infty$となり、$\\varphi_k \\in \\mathcal{S}(\\mathbb{R})$が示された。

   またとくに$f(x) := e^{-x^2}$に対しては$f^{(k)}(x) = (-1)^k \\mathrm{He}_k(x)e^{-x^2}$であり、$\\mathrm{He}_k(x) = \\sum_{j=0}^k h_{k,j}x^j$の絶対値評価$\\lvert \\mathrm{He}_k(x)\\rvert \\le \\sum_{j=0}^k \\lvert h_{k,j}\\rvert \\lvert x\\rvert^j$と上の基本不等式（$\\lvert x\\rvert \\le 1$では$\\lvert x\\rvert^{m+j}e^{-x^2} \\le 1$、$\\lvert x\\rvert > 1$側では$n = \\lceil\\frac{m+j}{2}\\rceil$に対し$\\lvert x\\rvert^{m+j} \\le x^{2n}$かつ$e^{-x^2} \\le \\frac{n!}{x^{2n}}$）から、$\\lVert e^{-x^2}\\rVert_{m, k} \\le \\sum_{j=0}^k \\lvert h_{k,j}\\rvert \\max\\bigl(1,\\, \\lceil\\frac{m+j}{2}\\rceil!\\bigr)$という明示的な上界評価が得られる（たとえば$m = 0, k = 1$では$\\sup_{x\\in\\mathbb{R}}\\lvert 2x e^{-x^2}\\rvert = \\sqrt{2/e}$のように厳密最大値も求まる）。$\\blacksquare$
:::

---

<a id="exr-19-2"></a>
### 問題 19.2（証明｜★★☆）
シュワルツ空間$\\mathcal{S}(\\mathbb{R})$が持つ代数的・解析的安定性について、以下の性質をすべて<!--ref:improper-schwartz#def-19-1|定義 {n}.1-->[定義 19.1](../chapters/ch19-improper-integrals-and-schwartz-space.md#def-19-1)<!--/ref-->から厳密に証明せよ。

1. **導関数・多項式乗算・線形結合での閉包性**
   $f, g \\in \\mathcal{S}(\\mathbb{R})$、$\\alpha, \\beta \\in \\mathbb{C}$、および多項式$P(x) = \\sum_{j=0}^d c_j x^j$に対し、$\\alpha f + \\beta g \\in \\mathcal{S}(\\mathbb{R})$、$f' \\in \\mathcal{S}(\\mathbb{R})$、$P f \\in \\mathcal{S}(\\mathbb{R})$を示せ。とくに$\\lVert P f\\rVert_{m, k}$を有限個の半ノルム$\\lVert f\\rVert_{p, q}$で上から抑えよ。
2. **積の閉包性**
   $f, g \\in \\mathcal{S}(\\mathbb{R})$に対して積$fg$も$\\mathcal{S}(\\mathbb{R})$に属することをライプニッツの公式から証明し、$\\lVert fg\\rVert_{m, k}$を$f$と$g$の半ノルムの積の和で上から評価せよ。
3. **重み因子$(1 + x^2)^{-1/2}$の乗算安定性**
   $h(x) := (1 + x^2)^{-1/2}$は$C^\\infty(\\mathbb{R})$に属し、すべての導関数が有界であるため、任意の$f \\in \\mathcal{S}(\\mathbb{R})$に対して$h f \\in \\mathcal{S}(\\mathbb{R})$が成り立つことを示せ（ヒント：$\\bigl(\\frac{d}{dx}\\bigr)^r (1 + x^2)^{-1/2} = Q_r(x)(1 + x^2)^{-r - 1/2}$の形の多項式$Q_r$の次数評価を用いよ）。

::: details ヒント
1. $x^m (\\alpha f + \\beta g)^{(k)} = \\alpha x^m f^{(k)} + \\beta x^m g^{(k)}$と$x^m (f')^{(k)} = x^m f^{(k+1)}$は定義そのまま。$P(x)f(x)$についてはライプニッツの公式$(x^j f)^{(k)} = \\sum_{r=0}^{\\min(k, j)} \\binom{k}{r}\\frac{j!}{(j-r)!} x^{j-r} f^{(k-r)}(x)$を用いる。
2. $(fg)^{(k)}(x) = \\sum_{r=0}^k \\binom{k}{r} f^{(r)}(x) g^{(k-r)}(x)$に$x^m$を掛け、$g^{(k-r)}(x)$の有界性$\\lVert g\\rVert_{0, k-r}$と$x^m f^{(r)}(x)$の上界$\\lVert f\\rVert_{m, r}$を掛ければ$\\lVert fg\\rVert_{m, k} \\le \\sum_{r=0}^k \\binom{k}{r}\\lVert f\\rVert_{m, r}\\lVert g\\rVert_{0, k-r}$と1行で抑えられる！
3. $h^{(r)}(x) = Q_r(x)(1 + x^2)^{-r - 1/2}$のとき$Q_0(x) = 1$（$0$次）、微分すると$Q_{r+1}(x) = (1 + x^2)Q_r'(x) - (2r + 1)x Q_r(x)$となるため、$\\deg Q_r \\le r$が帰納法で分かり、すべての$x \\in \\mathbb{R}$で$\\lvert h^{(r)}(x)\\rvert \\le C_r (1 + x^2)^{-(r+1)/2} \\le C_r$（有界！）が従う。
:::

::: details 解答
1. $f, g \\in \\mathcal{S}(\\mathbb{R})$とする。
   - **線形結合**
     $\\alpha f + \\beta g \\in C^\\infty(\\mathbb{R})$であり、任意の$m, k \\in \\mathbb{Z}_{\\ge 0}$に対し

     $$
     \\begin{aligned}
     \\lVert \\alpha f + \\beta g\\rVert_{m, k}
     &\\le \\lvert\\alpha\\rvert\\lVert f\\rVert_{m, k} + \\lvert\\beta\\rvert\\lVert g\\rVert_{m, k} \\\\
     &< \\infty
     \\end{aligned}
     $$

     ゆえ$\\alpha f + \\beta g \\in \\mathcal{S}(\\mathbb{R})$。
   - **微分**
     $f' \\in C^\\infty(\\mathbb{R})$であり、$(f')^{(k)} = f^{(k+1)}$ゆえ$\\lVert f'\\rVert_{m, k} = \\lVert f\\rVert_{m, k+1} < \\infty$。よって$f' \\in \\mathcal{S}(\\mathbb{R})$。
   - **多項式乗算**
     線形性より単項式$u_j(x) := x^j f(x)$（$j \\in \\mathbb{Z}_{\\ge 0}$）が$\\mathcal{S}(\\mathbb{R})$に属することを示せば十分である。$u_j \\in C^\\infty(\\mathbb{R})$であり、ライプニッツの公式と$(x^j)^{(r)} = \\frac{j!}{(j-r)!}x^{j-r}$（$r \\le j$）、$0$（$r > j$）より、

     $$
     \\begin{aligned}
     x^m u_j^{(k)}(x)
     &= \\sum_{r=0}^{\\min(k, j)} \\binom{k}{r}\\frac{j!}{(j - r)!} x^{m + j - r} f^{(k - r)}(x).
     \\end{aligned}
     $$

     三角不等式をとれば

     $$
     \\begin{aligned}
     \\lVert x^j f\\rVert_{m, k}
     &\\le \\sum_{r=0}^{\\min(k, j)} \\binom{k}{r}\\frac{j!}{(j - r)!} \\lVert f\\rVert_{m + j - r,\\, k - r} \\\\
     &< \\infty
     \\end{aligned}
     $$

     となる。よって$P(x)f(x) = \\sum_{j=0}^d c_j u_j(x) \\in \\mathcal{S}(\\mathbb{R})$であり、

     $$
     \\begin{aligned}
     \\lVert P f\\rVert_{m, k}
     &\\le \\sum_{j=0}^d \\lvert c_j\\rvert \\sum_{r=0}^{\\min(k, j)} \\binom{k}{r}\\frac{j!}{(j - r)!} \\lVert f\\rVert_{m + j - r,\\, k - r} \\\\
     &< \\infty
     \\end{aligned}
     $$

     が成り立つ。

2. $f, g \\in \\mathcal{S}(\\mathbb{R})$に対し、積$fg \\in C^\\infty(\\mathbb{R})$であり、任意の$k \\in \\mathbb{Z}_{\\ge 0}$でライプニッツの公式により

   $$
   (fg)^{(k)}(x) = \\sum_{r=0}^k \\binom{k}{r} f^{(r)}(x) g^{(k - r)}(x).
   $$

   両辺に$x^m$を掛けて絶対値をとると、各$r$に対して$\\lvert x^m f^{(r)}(x)\\rvert \\le \\lVert f\\rVert_{m, r}$かつ$\\lvert g^{(k - r)}(x)\\rvert \\le \\lVert g\\rVert_{0, k - r}$がすべての$x \\in \\mathbb{R}$で成り立つため、

   $$
   \\begin{aligned}
   \\bigl\\lvert x^m (fg)^{(k)}(x)\\bigr\\rvert
   &\\le \\sum_{r=0}^k \\binom{k}{r} \\bigl\\lvert x^m f^{(r)}(x)\\bigr\\rvert \\bigl\\lvert g^{(k - r)}(x)\\bigr\\rvert \\\\
   &\\le \\sum_{r=0}^k \\binom{k}{r} \\lVert f\\rVert_{m, r}\\lVert g\\rVert_{0, k - r}.
   \\end{aligned}
   $$

   $x \\in \\mathbb{R}$について上限をとれば

   $$
   \\begin{aligned}
   \\lVert fg\\rVert_{m, k}
   &\\le \\sum_{r=0}^k \\binom{k}{r} \\lVert f\\rVert_{m, r}\\lVert g\\rVert_{0, k - r} \\\\
   &< \\infty
   \\end{aligned}
   $$

   が得られ、$fg \\in \\mathcal{S}(\\mathbb{R})$が証明された。

3. まず$h(x) = (1 + x^2)^{-1/2}$がすべての$r \\in \\mathbb{Z}_{\\ge 0}$に対し

   $$
   h^{(r)}(x) = Q_r(x)(1 + x^2)^{-r - 1/2}
   $$

   （ただし$Q_r$は次数高々$r$の多項式）と書けることを数学的帰納法で示す。$r = 0$では$Q_0(x) = 1$（次数$0$）で正しい。ある$r \\ge 0$での成立を仮定して$x$で微分すると、

   $$
   \\begin{aligned}
   h^{(r+1)}(x)
   &= Q_r'(x)(1 + x^2)^{-r - 1/2} \\\\
   &\\quad - (2r + 1)x Q_r(x)(1 + x^2)^{-r - 3/2} \\\\
   &= \\bigl((1 + x^2)Q_r'(x) - (2r + 1)x Q_r(x)\\bigr) \\\\
   &\\qquad \\times (1 + x^2)^{-(r+1) - 1/2}.
   \\end{aligned}
   $$

   ここで$Q_{r+1}(x) := (1 + x^2)Q_r'(x) - (2r + 1)x Q_r(x)$とおくと、$\\deg((1+x^2)Q_r') \\le 2 + (r - 1) = r + 1$（$r = 0$なら第1項は零多項式なので除いて考える；$Q_r' = 0$のときも同様）かつ$\\deg(x Q_r) \\le r + 1$より$\\deg Q_{r+1} \\le r + 1$となる。ゆえにすべての$r \\in \\mathbb{Z}_{\\ge 0}$で成り立つ（とくに$h \\in C^\\infty(\\mathbb{R})$）。

   ここで$Q_r(x) = \\sum_{j=0}^r a_{r, j} x^j$と書くと、すべての$x \\in \\mathbb{R}$で$\\lvert x\\rvert \\le (1 + x^2)^{1/2}$より

   $$
   \\begin{aligned}
   \\lvert h^{(r)}(x)\\rvert
   &\\le \\sum_{j=0}^r \\lvert a_{r, j}\\rvert \\lvert x\\rvert^j (1 + x^2)^{-r - 1/2} \\\\
   &\\le \\sum_{j=0}^r \\lvert a_{r, j}\\rvert (1 + x^2)^{-r - 1/2 + j/2} \\\\
   &\\le \\sum_{j=0}^r \\lvert a_{r, j}\\rvert =: C_r < \\infty
   \\end{aligned}
   $$

   となり（$-r - \\frac{1}{2} + \\frac{j}{2} \\le -\\frac{r + 1}{2} \\le -\\frac{1}{2} < 0$）、すべての導関数$h^{(r)}$は$\\mathbb{R}$上有界である。したがって任意の$f \\in \\mathcal{S}(\\mathbb{R})$と$m, k \\in \\mathbb{Z}_{\\ge 0}$に対して(2)と同じくライプニッツの公式を適用すると、

   $$
   \\begin{aligned}
   \\bigl\\lvert x^m (hf)^{(k)}(x)\\bigr\\rvert
   &\\le \\sum_{r=0}^k \\binom{k}{r} \\lvert h^{(r)}(x)\\rvert \\bigl\\lvert x^m f^{(k - r)}(x)\\bigr\\rvert \\\\
   &\\le \\sum_{r=0}^k \\binom{k}{r} C_r \\lVert f\\rVert_{m, k - r} < \\infty
   \\end{aligned}
   $$

   となり、$hf \\in \\mathcal{S}(\\mathbb{R})$が証明された。$\\blacksquare$
:::
`,m={"fig-19-01":$};export{m as figures,a as rawExerciseMarkdown,r as rawMarkdown};
