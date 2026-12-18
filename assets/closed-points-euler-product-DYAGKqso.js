const $=`# 第<!--chnum:closed-points-euler-product-->37<!--/chnum-->章 曲線の有理点と合同ゼータ関数——閉点のフロベニウス軌道とオイラー積

<!--ch:curve-models-zeta-->[第36章](./ch36-curves-and-closed-points.md)<!--/ch-->では、無平方多項式$f(x) \\in \\mathbb{F}_q[x]$が定める二重被覆$y^2 = f(x)$に重み付き無限遠チャート$U_\\infty$を貼り合わせ、滑らかな射影モデル$C$と無限遠点数$N_n^\\infty \\in \\{0, 1, 2\\}$を定めた。これで各拡大体$\\mathbb{F}_{q^n}$上の有理点集合$C(\\mathbb{F}_{q^n})$自体は定義されたが、個々の体で点数を数えるだけでは、拡大次数$n$を変えたときの点個数列$\\{N_n\\}_{n=1}^\\infty$がどのような法則で結びつき、オイラー積を持つゼータ関数へどう束ねられるのかがまだ見えない。

そこで本章では、$\\mathbb{F}_5$上の楕円曲線$E\\colon y^2 = x^3 + x + 1$の有理点数を$\\mathbb{F}_5$だけでなく拡大体$\\mathbb{F}_{25}$上でも手計算で追い（<!--ref:closed-points-euler-product#sec-37-1|§{n}.1-->[§37.1](#sec-37-1)<!--/ref-->）、数列$\\{N_n\\}_{n=1}^\\infty$を束ねる合同ゼータ関数$Z(C, u)$を定義する。続いて無限遠点まで含めた全有理点を$q$乗フロベニウス写像の軌道（閉点）へ分解して拡大次数$n$に依らない計数公式$N_n = \\sum_{d \\mid n} d\\,B_d$を確立し（<!--ref:closed-points-euler-product#sec-37-2|§{n}.2-->[§37.2](#sec-37-2)<!--/ref-->）、そこから$Z(C, u)$の収束・無限積表示（閉点オイラー積）とテイラー展開係数の非負整数性を証明しよう（<!--ref:closed-points-euler-product#sec-37-3|§{n}.3-->[§37.3](#sec-37-3)<!--/ref-->）。

<a id="sec-37-1"></a>
## §37.1 有理点の数え上げと合同ゼータ

::: prereq
### 複素指数関数と複素べき | <!--ref:complex-powers#def-6-3|第{n}章 §{n}.3 定義 {n}.3-->[第6章 §6.3 定義 6.3](./ch06-holomorphic-and-complex-powers.md#def-6-3)<!--/ref-->・<!--ref:complex-powers#def-6-5|§{n}.4 定義 {n}.5-->[§6.4 定義 6.5](./ch06-holomorphic-and-complex-powers.md#def-6-5)<!--/ref-->・<!--ref:complex-powers#prop-6-3|命題 {n}.3-->[命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref-->
整関数$\\exp(z)$の定義、および正底の複素べき$q^{-s} = \\exp(-s\\log q)$とその絶対値$\\lvert q^{-s}\\rvert = q^{-\\operatorname{Re}(s)}$。

### 低次既約判定・既約多項式による拡大体と乗法群の巡回性 | <!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->・<!--ref:finite-fields#lem-33-2|第{n}章 §{n}.2 補題 {n}.2-->[第33章 §33.2 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->
$2$次・$3$次既約判定と商環による$2$次拡大体構成、および有限体$\\mathbb{F}_{q^n}$の乗法群$\\mathbb{F}_{q^n}^\\times$の巡回性。

### フロベニウス写像・軌道と射影直線のゼータ関数 | <!--ref:frobenius-orbits#def-34-1|第{n}章 §{n}.1 定義 {n}.1-->[第34章 §34.1 定義 34.1](./ch34-frobenius-orbits.md#def-34-1)<!--/ref-->・<!--ref:frobenius-orbits#thm-34-1|§{n}.2 定理 {n}.1-->[§34.2 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref-->・<!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](./ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->
$\\mathrm{Frob}_q(x) = x^q$の作用、既約多項式の拡大体での根、および射影直線$\\mathbb{P}^1$のゼータ関数表示。

### 二重被覆の射影モデルと無限遠点個数 | <!--ref:curve-models-zeta#lem-36-1|第{n}章 §{n}.1 補題 {n}.1-->[第36章 §36.1 補題 36.1](./ch36-curves-and-closed-points.md#lem-36-1)<!--/ref-->・<!--ref:curve-models-zeta#def-36-1|§{n}.2 定義 {n}.1-->[§36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->・<!--ref:curve-models-zeta#prop-36-1|§{n}.3 命題 {n}.1-->[§36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->
多項式$f$の無平方性とアフィン曲線の非特異性、滑らかな射影モデル$C$の有理点集合、および無限遠点数$N_n^\\infty$の分類。
:::

<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->と<!--ref:curve-models-zeta#prop-36-1|§{n}.3 命題 {n}.1-->[§36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->で確立した滑らかな射影モデルの上で、小さな具体例の有理点個数$N_n$を実際に手で数えてみよう。

### 具体例1（種数$g = 0$）：射影直線$\\mathbb{P}^1$と$1$次モデル$y^2 = a_1 x + a_0$

<!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](./ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->で扱った射影直線$\\mathbb{P}^1$では、$\\mathbb{P}^1(\\mathbb{F}_{q^n}) = \\mathbb{F}_{q^n} \\sqcup \\{\\infty\\}$より$N_n = q^n + 1$である。<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->で$d = 1$（$g = 0$）の放物線モデル$y^2 = a_1 x + a_0$（$a_1 \\ne 0$）をとると、各$y \\in \\mathbb{F}_{q^n}$に対して$x = a_1^{-1}(y^2 - a_0)$がただ$1$通り定まるため$N_n^{\\mathrm{aff}} = q^n$となる。さらに<!--ref:curve-models-zeta#prop-36-1|第{n}章 §{n}.3 命題 {n}.1-->[第36章 §36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->より$N_n^\\infty = 1$であるから、やはり$N_n = q^n + 1$に一致する（$d = 2,\\ g = 0$の$2$次曲線で$N_n^{\\mathrm{aff}}$と$N_n^\\infty$が相殺して常に$N_n = q^n + 1$となる機構は<!--ex:closed-points-euler-product#exr-37-1|問題 {n}.1-->[問題 37.1](../exercises/ex37.md#exr-37-1)<!--/ex-->で確かめる）。

### 具体例2（種数$g = 1$）：$\\mathbb{F}_5$上の楕円曲線$E\\colon y^2 = x^3 + x + 1$の$N_1$と$N_2$

次に種数$g = 1$の代表例として、$q = 5$上の楕円曲線

$$
\\begin{aligned}
E &\\colon y^2 = f(x), \\\\
f(x) &:= x^3 + x + 1 \\in \\mathbb{F}_5[x]
\\end{aligned}
$$

上の点個数$N_1 = \\#E(\\mathbb{F}_5)$と$N_2 = \\#E(\\mathbb{F}_{25})$を、一般理論を使わずに直接数え上げよう。まず$f'(x) = 3x^2 + 1$であり、$\\mathbb{F}_5[x]$で$f(x) - 2x f'(x) = -x + 1$となる。ここで$f'(1) = 4 \\ne 0$ゆえ$\\gcd(f, f') = 1$であり、<!--ref:curve-models-zeta#lem-36-1|第{n}章 §{n}.1 補題 {n}.1-->[第36章 §36.1 補題 36.1](./ch36-curves-and-closed-points.md#lem-36-1)<!--/ref-->より$f$は無平方である。また$d = 3$は奇数なので$g = 1$、<!--ref:curve-models-zeta#prop-36-1|第{n}章 §{n}.3 命題 {n}.1-->[第36章 §36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->よりすべての$n \\ge 1$で$N_n^\\infty = 1$である。

**1. $\\mathbb{F}_5$上の直接計数（$N_1 = 9$）**

$\\mathbb{F}_5 = \\{0, 1, 2, 3, 4\\}$で平方を計算すると$0^2 = 0,\\ (\\pm 1)^2 = 1,\\ (\\pm 2)^2 = 4$である。したがって$0$の平方根は$y = 0$の$1$個、非零平方元$(\\mathbb{F}_5^\\times)^2 = \\{1, 4\\}$に対しては解$y$が$2$個、非平方元$\\{2, 3\\}$に対しては解$y$が$0$個となる。各$x \\in \\mathbb{F}_5$について$f(x) = x^3 + x + 1 \\bmod 5$を計算すると次の表を得る。

<a id="table-37-1"></a>

**表 <!--chnum:closed-points-euler-product-->37<!--/chnum-->.1　$\\mathbb{F}_5$上の$y^2 = x^3 + x + 1$のアフィン有理点**

| $x \\in \\mathbb{F}_5$ | $x^3 + x + 1 \\bmod 5$ | $y^2 = f(x)$の解 | 解の個数 |
| :--- | :--- | :--- | :--- |
| $0$ | $1$ | $y = 1, 4$ | $2$ |
| $1$ | $3$ | なし | $0$ |
| $2$ | $8 + 2 + 1 = 11 \\equiv 1$ | $y = 1, 4$ | $2$ |
| $3$ | $27 + 3 + 1 = 31 \\equiv 1$ | $y = 1, 4$ | $2$ |
| $4$ | $64 + 4 + 1 = 69 \\equiv 4$ | $y = 2, 3$ | $2$ |

アフィン点の合計は$N_1^{\\mathrm{aff}} = 2 + 0 + 2 + 2 + 2 = 8$であり、無限遠点$N_1^\\infty = 1$を加えて**$N_1 = 9$**を得る。

**2. $\\mathbb{F}_{25} = \\mathbb{F}_5(\\theta)$（$\\theta^2 = 2$）上の直接計数（$N_2 = 27$）**

続いて$2$次拡大体$\\mathbb{F}_{25}$を構成して$N_2$を数えよう。後の複素変数$u$との混同を避けるため、生成元は$\\theta$と記す。$2 \\in \\mathbb{F}_5^\\times$は非平方元なので$T^2 - 2 \\in \\mathbb{F}_5[T]$は既約（<!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)）であり、<!--ref:polynomial-rings#thm-32-1|第{n}章 §{n}.4 定理 {n}.1-->[第32章 §32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)により$\\mathbb{F}_{25} = \\mathbb{F}_5[T]/(T^2 - 2) = \\{a + b\\theta : a, b \\in \\mathbb{F}_5\\}$（$\\theta^2 = 2$）が体になる。この体の上のフロベニウス写像（<!--ref:frobenius-orbits#def-34-1|第{n}章 §{n}.1 定義 {n}.1-->[第34章 §34.1 定義 34.1](./ch34-frobenius-orbits.md#def-34-1)<!--/ref-->）は、$\\theta^5 = (\\theta^2)^2 \\theta = 4\\theta = -\\theta$より

$$
(a + b\\theta)^5 = a^5 + b^5 \\theta^5 = a - b\\theta
$$

と作用する。ここで$\\xi = A + B\\theta \\in \\mathbb{F}_{25}$（定数項$A \\in \\mathbb{F}_5$、$\\theta$の係数$B \\in \\mathbb{F}_5$）の**ノルム**を

$$
\\begin{aligned}
\\mathrm{N}(\\xi)
&:= \\xi \\cdot \\xi^5 = \\xi^6 \\\\
&= (A + B\\theta)(A - B\\theta) \\\\
&= A^2 - 2B^2 \\in \\mathbb{F}_5
\\end{aligned}
$$

と定める。まず$\\mathrm{N}(\\xi) = 0$となるのは$\\xi^6 = 0$すなわち$\\xi = 0$のときに限られ、その場合のみ$y^2 = \\xi$は$y = 0$の$1$解を持つ。

次に$\\xi \\in \\mathbb{F}_{25}^\\times$（$\\mathrm{N}(\\xi) \\ne 0$）を考える。巡回群$\\mathbb{F}_{25}^\\times$（位数$24$、<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->）において、$\\xi$が$(\\mathbb{F}_{25}^\\times)^2$に属することは$\\xi^{12} = 1$と同値である。$\\xi^{12} = (\\xi^6)^2 = \\bigl(\\mathrm{N}(\\xi)\\bigr)^2$なので、

$$
\\begin{aligned}
\\xi \\in (\\mathbb{F}_{25}^\\times)^2
&\\iff \\bigl(\\mathrm{N}(\\xi)\\bigr)^2 = 1 \\\\
&\\iff \\mathrm{N}(\\xi) \\in \\{1, 4\\}
\\end{aligned}
$$

となる（逆に$\\mathrm{N}(\\xi) \\in \\{2, 3\\}$なら解なし）。さらに共役対$x = a \\pm b\\theta$（$b \\ne 0$の$20$個）に対しては$f(a - b\\theta) = \\bigl(f(a + b\\theta)\\bigr)^5$ゆえ$\\mathrm{N}\\bigl(f(a - b\\theta)\\bigr) = \\mathrm{N}\\bigl(f(a + b\\theta)\\bigr)$が成り立ち、$10$組の共役対にまとめて平方判定できる<!--mn:mn-37-1-->。

::: margin mn-37-1 | ノルムによる平方判定 | $10$組の共役対にまとめて平方判定できる
$\\mathbb{F}_{25}$で直接$2$乗表を作る代わりに、ノルム$\\mathrm{N}(\\xi) = A^2 - 2B^2$で$\\mathbb{F}_5$へ降ろすことで、$\\xi = 0$（$\\mathrm{N} = 0$）を分けたのち$\\mathbb{F}_5^\\times$の平方元判定「$A^2 - 2B^2 \\in \\{1, 4\\}$」へ帰着できます。$b \\ne 0$の$20$元では共役対$a \\pm b\\theta$が同じノルムを持つため、その検査回数も半分になります。
:::

まず$x \\in \\mathbb{F}_5$（$b = 0$の$5$個）では、<!--ref:closed-points-euler-product#table-37-1|表 {n}.1-->[表 37.1](#table-37-1)<!--/ref-->より$f(x) \\in \\{1, 3, 4\\} \\subset \\mathbb{F}_5^\\times$であり、任意の$c \\in \\mathbb{F}_5^\\times$は$\\mathrm{N}(c) = c^2 \\in \\{1, 4\\}$を満たす（$\\mathbb{F}_5$では非平方元だった$3$も$\\mathbb{F}_{25}$では$(2\\theta)^2 = 4 \\cdot 2 = 3$と平方元になる）。よって$x \\in \\mathbb{F}_5$からは各$x$につき$2$個ずつ、計$5 \\times 2 = 10$個の点が得られる。

次に$x = a + b\\theta$（$b \\ne 0$）について$f(x)$を展開しよう。$(a + b\\theta)^3 = (a^3 + 6ab^2) + b(3a^2 + 2b^2)\\theta$を$\\bmod\\, 5$で整理し、基底$1, \\theta$に関する定数項$A$と$\\theta$の係数$B$を抜き出すと、

$$
\\begin{aligned}
f(a + b\\theta)
&= \\bigl(a^3 + a(b^2 + 1) + 1\\bigr) \\\\
&\\quad + b(3a^2 + 2b^2 + 1)\\theta
\\end{aligned}
$$

となる。$b = \\pm 1$（$b^2 = 1$より定数項$A = a^3 + 2a + 1$、$\\theta$の係数$B = \\pm 3(a^2 + 1)$）と$b = \\pm 2$（$b^2 = 4$より定数項$A = a^3 + 1$、$\\theta$の係数$B = \\pm 2(3a^2 + 9) = \\pm(a^2 - 2)$、$\\bmod\\, 5$で計算）を求めると次の表を得る。

<a id="table-37-2"></a>

**表 <!--chnum:closed-points-euler-product-->37<!--/chnum-->.2　$\\mathbb{F}_{25} \\setminus \\mathbb{F}_5$の共役対における$f(a + b\\theta) = A + B\\theta$とノルム**

| $a \\in \\mathbb{F}_5$ | $b = \\pm 1$ の $A + B\\theta$ | $\\mathrm{N} = A^2 - 2B^2 \\bmod 5$ | $b = \\pm 2$ の $A + B\\theta$ | $\\mathrm{N} = A^2 - 2B^2 \\bmod 5$ |
| :--- | :--- | :--- | :--- | :--- |
| $0$ | $1 \\pm 3\\theta$ | $1 - 18 \\equiv 3$（不可） | $1 \\pm 3\\theta$ | $1 - 18 \\equiv 3$（不可） |
| $1$ | $4 \\pm \\theta$ | $16 - 2 \\equiv 4$（可：計$4$点） | $2 \\pm 4\\theta$ | $4 - 32 \\equiv 2$（不可） |
| $2$ | $3 \\pm 0\\theta$ | $9 \\equiv 4$（可：計$4$点） | $4 \\pm 2\\theta$ | $16 - 8 \\equiv 3$（不可） |
| $3$ | $4 \\pm 0\\theta$ | $16 \\equiv 1$（可：計$4$点） | $3 \\pm 2\\theta$ | $9 - 8 \\equiv 1$（可：計$4$点） |
| $4$ | $3 \\pm \\theta$ | $9 - 2 \\equiv 2$（不可） | $0 \\pm 4\\theta$ | $0 - 32 \\equiv 3$（不可） |

<!--ref:closed-points-euler-product#table-37-1|表 {n}.1-->[表 37.1](#table-37-1)<!--/ref-->より$f$は$\\mathbb{F}_5$に根を持たない$3$次既約多項式（<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)）であり、<!--ref:frobenius-orbits#thm-34-1|第{n}章 §{n}.2 定理 {n}.1-->[第34章 §34.2 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (3), (4)から$\\mathbb{F}_{25}$にも根を持たないため、実際<!--ref:closed-points-euler-product#table-37-2|表 {n}.2-->[表 37.2](#table-37-2)<!--/ref-->で$b \\ne 0$において$\\mathrm{N} = 0$は一度も現れなかった。同表より$b = \\pm 1$から$3 \\times 4 = 12$点、$b = \\pm 2$から$1 \\times 4 = 4$点が得られ、$b = 0$の$10$点と合わせて$N_2^{\\mathrm{aff}} = 10 + 12 + 4 = 26$となる。無限遠点$N_2^\\infty = 1$を加えれば、独立した直接計算によって**$N_2 = 27$**が定まる。

この増加分$N_2 - N_1 = 27 - 9 = 18$点の内訳を覗くと、すでに綺麗な対称性が現れている。たとえば$x = 1$は$\\mathbb{F}_5$では$f(1) = 3$のため解を持たなかったが、$\\mathbb{F}_{25}$では$2$点$(1, 2\\theta), (1, -2\\theta)$が生まれ、フロベニウス写像$\\Phi_5(x, y) = (x^5, y^5)$によって互いに移り合う$2$点組をなす。同様に$b \\ne 0$から現れた$16$点も$(a + b\\theta, y) \\leftrightarrow (a - b\\theta, y^5)$の$8$組に分かれるため、増えた$18$点はちょうど$9$組の長さ$2$の軌道に束ねられている。

では、このようにして得られる数列$\\{N_n\\}_{n=1}^\\infty$をすべて束ねて複素解析の土俵に載せる装置、すなわち**合同ゼータ関数**を定義しよう。これ以降の議論では、$u$は複素変数として用いる。なお無限遠素点を含めた代数関数体のゼータ関数の歴史的定式化は、1931年の**フリードリヒ・カール・シュミット**（Friedrich Karl Schmidt）に遡る（[\`[Roq03]\`](../references/bibliography.md#bib-roq03) §5.2.2）。

<a id="def-37-1"></a>
> **定義 37.1（合同ゼータ関数$Z(C, u)$および$\\zeta_C(s)$）**
> <!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->の曲線$C$およびその有理点個数$N_n = \\#C(\\mathbb{F}_{q^n})$（$n \\in \\mathbb{N}$）に対して、開円板$\\lvert u\\rvert < \\frac{1}{q}$上の複素変数$u$の関数として**合同ゼータ関数**（congruence zeta function）を
>
> $$
> Z(C, u) := \\exp\\!\\left(\\sum_{n=1}^\\infty \\frac{N_n}{n} u^n\\right) \\qquad \\left(\\lvert u\\rvert < \\frac{1}{q}\\right)
> $$
>
> により定義する（級数の収束は<!--ref:closed-points-euler-product#lem-37-2|§{n}.3 補題 {n}.2-->[§37.3 補題 37.2](#lem-37-2)<!--/ref--> (1)で証明する）。また開半平面$\\operatorname{Re}(s) > 1$上の複素変数$s$に対し、$u = q^{-s} = \\exp(-s\\log q)$（このとき<!--ref:complex-powers#prop-6-3|第{n}章 §{n}.4 命題 {n}.3-->[第6章 §6.4 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (3)より$0 < \\lvert u\\rvert = q^{-\\operatorname{Re}(s)} < \\frac{1}{q}$）と置いて
>
> $$
> \\zeta_C(s) := Z(C, q^{-s}) \\qquad \\bigl(\\operatorname{Re}(s) > 1\\bigr)
> $$
>
> と定める。

後の<!--ref:closed-points-euler-product#lem-37-2|§{n}.3 補題 {n}.2-->[§37.3 補題 37.2](#lem-37-2)<!--/ref--> (1)で証明する通り、級数$\\sum_{n=1}^\\infty \\frac{N_n}{n} u^n$は開円板$D(0, \\frac{1}{q})$（$s$変数では開半平面$\\operatorname{Re}(s) > 1$）上で絶対かつ広義一様に収束するため、$Z(C, u)$は$D(0, \\frac{1}{q})$上の正則関数として確定する。

具体例2の楕円曲線$E/\\mathbb{F}_5$で求めた$N_1 = 9,\\ N_2 = 27$を定義 37.1 へ代入して、$\\lvert u\\rvert < \\frac{1}{5}$での$u^2$までのべき級数展開を手で計算してみよう（収束とべき級数展開の正当化は<!--ref:closed-points-euler-product#lem-37-2|§{n}.3 補題 {n}.2-->[§37.3 補題 37.2](#lem-37-2)<!--/ref-->で与える）。$\\exp(w) = 1 + w + \\frac{w^2}{2!} + \\cdots$を用いると、

$$
\\begin{aligned}
Z(E, u)
&= \\exp\\!\\left(9u + \\frac{27}{2}u^2 + \\cdots\\right) \\\\
&= 1 + \\left(9u + \\frac{27}{2}u^2 + \\cdots\\right) + \\frac{1}{2}(9u + \\cdots)^2 + \\cdots \\\\
&= 1 + 9u + \\frac{27 + 81}{2}u^2 + \\cdots \\\\
&= 1 + 9u + 54u^2 + \\cdots
\\end{aligned}
$$

となる。ここで不思議な現象が起きている。指数の中には$\\frac{1}{n}$という分数が掛かり、さらに$\\exp$の展開には$\\frac{1}{k!}$の分母が現れるにもかかわらず、$u^2$の係数$\\frac{27 + 81}{2} = 54$はぴたりと非負の整数になった！ なぜすべての次数で係数が非負整数になるのか、そしてなぜ$\\sum N_n u^n$をそのまま使わず$\\frac{1}{n}$を掛けて$\\exp$に載せたのか。まず次節（<!--ref:closed-points-euler-product#sec-37-2|§{n}.2-->[§37.2](#sec-37-2)<!--/ref-->）で拡大体ごとの有理点をフロベニウス軌道へ束ねて計数公式を確立し、続く<!--ref:closed-points-euler-product#sec-37-3|§{n}.3-->[§37.3](#sec-37-3)<!--/ref-->でその公式からオイラー積と非負整数性を導こう。

---

<a id="sec-37-2"></a>
## §37.2 閉点のフロベニウス軌道と有理点計数公式

::: prereq
### メビウスの反転公式 | <!--ref:arithmetic-abel#thm-2-2|第{n}章 §{n}.2 定理 {n}.2-->[第2章 §2.2 定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref-->
反転公式$g(n) = \\sum_{d \\mid n} f(d) \\iff f(n) = \\sum_{d \\mid n} \\mu(d) g(n/d)$。

### 準同型定理・剰余体と有限体の拡大・同型・既約多項式の存在 | <!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->・<!--ref:finite-fields#thm-33-1|第{n}章 §{n}.3 定理 {n}.1-->[第33章 §33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->
環の準同型定理、体上の多項式の根の個数上界、既約多項式が定める極大イデアルと要素数$q^d$の剰余体、および$\\mathbb{F}_q$上の拡大体の存在・同型一意性・任意次数のモニック既約多項式の存在。

### フロベニウス自己同型・固定体と$X^{q^n}-X$の既約分解 | <!--ref:frobenius-orbits#prop-34-1|第{n}章 §{n}.1 命題 {n}.1-->[第34章 §34.1 命題 34.1](./ch34-frobenius-orbits.md#prop-34-1)<!--/ref-->・<!--ref:frobenius-orbits#thm-34-1|§{n}.2 定理 {n}.1-->[§34.2 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref-->
$\\mathbb{F}_{q^n}$上の$\\mathrm{Frob}_q$の全単射性と$\\mathrm{Frob}_q^n = \\operatorname{id}_{\\mathbb{F}_{q^n}}$、固定体による基礎体と位数$q^d$部分体の一意性、およびフロベニウス軌道と$X^{q^n} - X$のモニック既約分解。

### 二重被覆の滑らかな射影モデル | <!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->
$2$枚のチャート$U_0, U_\\infty$の座標貼り合わせによる曲線$C$の有理点集合$C(\\mathbb{F}_{q^n})$と有理点個数$N_n = \\#C(\\mathbb{F}_{q^n})$。
:::

<!--ref:closed-points-euler-product#sec-37-1|§{n}.1-->[§37.1](#sec-37-1)<!--/ref-->の具体例2では、$E\\colon y^2 = x^3 + x + 1$の有理点数を$\\mathbb{F}_5$上の$N_1 = 9$から$\\mathbb{F}_{25}$上の$N_2 = 27$へ広げたとき、増えた$18$点が$5$乗写像$\\Phi_5(x, y) = (x^5, y^5)$によって$2$点ずつの対$9$組に束ねられていた。また<!--ref:frobenius-orbits#thm-34-1|第{n}章 §{n}.2 定理 {n}.1-->[第34章 §34.2 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (3), (4)で見た通り、アフィン直線$\\mathbb{A}^1$ではモニック既約多項式$P \\in \\mathcal{I}_q(d)$が長さ$d$のフロベニウス軌道$1$組に対応していた。

曲線$C$でも同様に、各点$P \\in C(\\mathbb{F}_{q^n})$に$q$乗フロベニウス写像$\\Phi_q$を反復作用させて得られる最小周期$d$の軌道$\\{P, \\Phi_q(P), \\dots, \\Phi_q^{d-1}(P)\\}$を次数$d$の**閉点**（closed point；スキーム論における閉点との対応は<!--ref:appendix#sec-A-3|{label} §{n}.3-->[巻末補遺 §A.3](./appendix.md#sec-A-3)<!--/ref-->参照）としてまとめたい。しかし曲線$C$はアフィンチャート$U_0$と無限遠チャート$U_\\infty$を移行写像$\\tau(x, y) = (x^{-1}, y x^{-m})$で貼り合わせて定義されているため、まず各チャート上の$q$乗写像が貼り合わせと整合して$C(\\mathbb{F}_{q^n})$全体の全単射になることを確かめる必要がある。さらに、<!--ref:finite-fields#thm-33-1|第{n}章 §{n}.3 定理 {n}.1-->[第33章 §33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (3)による抽象的な体同型は基礎体$\\mathbb{F}_q$を点ごとに固定する保証がないため、異なる拡大体$\\mathbb{F}_{q^n}$の中で数えた周期$d$の軌道の個数$B_d$が、曲線の方程式$y^2 = f(x)$の係数を変えずに拡大次数$n$の取り方に依らず一意に定まることを示さねばならない。次の補題でこの$2$点を解決しよう。

<a id="lem-37-1"></a>
> **補題 37.1（閉点のフロベニウス軌道分解と有理点計数公式）**
> <!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->の曲線$C$と有理点個数$N_n = \\#C(\\mathbb{F}_{q^n})$（$n \\in \\mathbb{N}$）に対して、次が成り立つ。
>
> 1. **フロベニウス写像の良定義性と最小周期**
>    $q$乗写像$\\Phi_q$（$U_0$上で$(x, y) \\mapsto (x^q, y^q)$、$U_\\infty$上で$(w, z) \\mapsto (w^q, z^q)$）はチャートの貼り合わせと整合し、各$C(\\mathbb{F}_{q^n})$上の全単射であって$\\Phi_q^n = \\operatorname{id}_{C(\\mathbb{F}_{q^n})}$を満たす。さらに各点$P \\in C(\\mathbb{F}_{q^n})$の最小周期$d := \\min\\{k \\in \\mathbb{N} : \\Phi_q^k(P) = P\\}$は$d \\mid n$を満たし、軌道$\\{P, \\Phi_q(P), \\dots, \\Phi_q^{d-1}(P)\\}$は相異なる$d$点からなる。
> 2. **閉点軌道数$B_d$の一意性と計数公式**
>    任意の$d \\in \\mathbb{N}$に対し、$C(\\mathbb{F}_{q^n})$における長さ（最小周期）$d$の軌道の総数$B_d \\in \\mathbb{Z}_{\\ge 0}$は$d$の倍数である$n \\in \\mathbb{N}$の取り方に依らず一意に定まり、
>
>    $$
>    N_n = \\sum_{d \\mid n} d\\,B_d \\qquad (\\forall n \\in \\mathbb{N})
>    $$
>
>    を満たす。とくにすべての$d \\in \\mathbb{N}$に対して$0 \\le d\\,B_d \\le N_d$であり、メビウス関数$\\mu$を用いて$B_d = \\frac{1}{d}\\sum_{k \\mid d}\\mu(k) N_{d/k}$と表される。

**証明.** **(1)** まず$\\Phi_q$が射影モデル$C(\\mathbb{F}_{q^n})$全体で全単射となることを確かめよう。多項式$f, \\widetilde{f}$の係数は$\\mathbb{F}_q$に属するため、<!--ref:frobenius-orbits#thm-34-1|第{n}章 §{n}.2 定理 {n}.1-->[第34章 §34.2 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (1)より各係数$a_j$は$a_j^q = a_j$を満たす。また$\\mathrm{Frob}_q\\colon c \\mapsto c^q$は体準同型であるから、$y^2 = f(x)$なら$(y^q)^2 = (y^2)^q = f(x)^q = f(x^q)$、$z^2 = \\widetilde{f}(w)$なら$(z^q)^2 = \\widetilde{f}(w^q)$が成り立つ。さらに$2$枚のチャートの移行写像$\\tau(x, y) := (x^{-1}, y x^{-m})$（$x \\ne 0$）と$\\Phi_q$は

$$
\\begin{aligned}
(\\Phi_q \\circ \\tau)(x, y)
&= \\bigl((x^{-1})^q,\\, (y x^{-m})^q\\bigr) \\\\
&= \\bigl((x^q)^{-1},\\, y^q (x^q)^{-m}\\bigr) \\\\
&= (\\tau \\circ \\Phi_q)(x, y)
\\end{aligned}
$$

と可換である。よって$\\Phi_q$は貼り合わせた集合$C(\\mathbb{F}_{q^n})$上の写像として良定義であり、<!--ref:frobenius-orbits#prop-34-1|第{n}章 §{n}.1 命題 {n}.1-->[第34章 §34.1 命題 34.1](./ch34-frobenius-orbits.md#prop-34-1)<!--/ref--> (2)より各$\\mathbb{F}_{q^n}$上の$\\mathrm{Frob}_q$は全単射かつ$\\mathrm{Frob}_q^n = \\operatorname{id}_{\\mathbb{F}_{q^n}}$であるため、$\\Phi_q$も$C(\\mathbb{F}_{q^n})$上の全単射であって$\\Phi_q^n = \\operatorname{id}_{C(\\mathbb{F}_{q^n})}$を満たす（ここで$U_0$と$U_\\infty$を合わせた射影集合全体への軌道作用が整った）。

ここで$d := \\min\\{k \\in \\mathbb{N} : \\Phi_q^k(P) = P\\}$となる最小周期$d$が存在するのは、点$P \\in C(\\mathbb{F}_{q^n})$に対して$\\Phi_q^n(P) = P$が成り立つからであり、軌道$\\{P, \\Phi_q(P), \\dots, \\Phi_q^{d-1}(P)\\}$は相異なる$d$点からなる。$n$を$d$で割って$n = q_0 d + r_0$（$0 \\le r_0 < d$）と書くと$P = \\Phi_q^n(P) = \\Phi_q^{r_0}(P)$となるため、$d$の最小性から$r_0 = 0$すなわち$d \\mid n$が従い、逆に$\\Phi_q^m(P) = P$となるのは$d \\mid m$のときに限られる。

**(2)** 次に$B_d$の一意性と計数公式を示す。$d \\mid n$に対し、点$P \\in C(\\mathbb{F}_{q^n})$が$\\Phi_q^d(P) = P$を満たすことは、その各座標$c \\in \\mathbb{F}_{q^n}$が$c^{q^d} = c$を満たすこと、すなわち<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (1), (2)によって$\\mathbb{F}_q$を含む$\\mathbb{F}_{q^n}$内の位数$q^d$の唯一の部分体$K_d := \\operatorname{Fix}_{\\mathbb{F}_{q^n}}(\\mathrm{Frob}_q^d)$に属することと同値である。

ここで<!--ref:finite-fields#thm-33-1|第{n}章 §{n}.3 定理 {n}.1-->[第33章 §33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (3)による一般の体同型$K_d \\cong \\mathbb{F}_{q^d}$は、$q$乗写像を保っても$\\mathbb{F}_q$を点ごとに固定するとは限らず、曲線の方程式の係数が変わり得る。そこで$\\mathbb{F}_q$を点ごとに固定する体同型を構成しよう。$d \\mid n$に対し、$K_d$と拡大体$\\mathbb{F}_{q^d}$（<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (1)）はともに$\\mathbb{F}_q$を部分体として含む位数$q^d$の体である。<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (4)により$\\mathbb{F}_q[T]$の次数$d$のモニック既約多項式$H(T)$を選ぶと、<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (4)から$\\mathbb{F}_q[T]$内で$H(T)$は$T^{q^d} - T$を割り切り、$T^{q^d} - T = H(T)Q(T)$（$\\deg Q = q^d - d$）と書ける。$K_d$の定義および<!--ref:frobenius-orbits#prop-34-1|第{n}章 命題 {n}.1-->[第34章 命題 34.1](./ch34-frobenius-orbits.md#prop-34-1)<!--/ref--> (2)（$\\mathrm{Frob}_q^d = \\operatorname{id}_{\\mathbb{F}_{q^d}}$）より、$T^{q^d} - T$は$K_d$と$\\mathbb{F}_{q^d}$のどちらの体でも全$q^d$元を根に持つ一方、<!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$Q(T)$は各体内に高々$q^d - d$個の根しか持たない。したがって根の個数の差から、$H(T)$は$K_d$に根$\\alpha$を、$\\mathbb{F}_{q^d}$に根$\\beta$をそれぞれ持つ。

次に剰余環$\\mathbb{F}_q[T]/(H(T))$を経由して両者を結ぶ。<!--ref:polynomial-rings#thm-32-1|第{n}章 §{n}.4 定理 {n}.1-->[第32章 §32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)より単項イデアル$(H(T))$は極大イデアルかつ$\\mathbb{F}_q[T]/(H(T))$は要素数$q^d$の体であるから、根への代入環準同型$\\mathrm{ev}_\\alpha\\colon \\mathbb{F}_q[T] \\to K_d$と$\\mathrm{ev}_\\beta\\colon \\mathbb{F}_q[T] \\to \\mathbb{F}_{q^d}$の核はいずれも$(H(T))$を含む真イデアルゆえ$(H(T))$に一致する。よって準同型定理（<!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)）により、$A(T) + (H(T))$をそれぞれ$A(\\alpha), A(\\beta)$へ送る単射な体準同型$\\overline{\\mathrm{ev}}_\\alpha\\colon \\mathbb{F}_q[T]/(H(T)) \\to K_d$および$\\overline{\\mathrm{ev}}_\\beta\\colon \\mathbb{F}_q[T]/(H(T)) \\to \\mathbb{F}_{q^d}$が誘導され、要素数$q^d$の一致から両者はともに体同型となる。各定数$c \\in \\mathbb{F}_q$はどちらの同型でも$c + (H(T)) \\mapsto c$と写るため、合成

$$
\\psi_d := \\overline{\\mathrm{ev}}_\\beta \\circ (\\overline{\\mathrm{ev}}_\\alpha)^{-1}\\colon K_d \\xrightarrow{\\sim} \\mathbb{F}_{q^d}
$$

は$c \\mapsto c$と$\\mathbb{F}_q$を点ごとに固定する体同型を与える（これで曲線の方程式$y^2 = f(x)$の係数を変えずに$K_d$の点を$\\mathbb{F}_{q^d}$へ移す足場ができた）。

この$\\psi_d$は$\\mathbb{F}_q$に属する$f, \\widetilde{f}$の各係数を固定し、さらに体同型としてチャートの貼り合わせ$\\tau(x, y) = (x^{-1}, y x^{-m})$（$x \\ne 0$）および$q$乗写像（$\\psi_d(c^q) = \\psi_d(c)^q$）をすべて保つ。ゆえに各座標へ$\\psi_d$を施すことで、$C(\\mathbb{F}_{q^n})$内で$\\Phi_q^d(P) = P$を満たす点全体は$C(\\mathbb{F}_{q^d})$と$\\Phi_q$の作用を含めて$1$対$1$に対応する。したがって最小周期$d$の軌道の総数$B_d \\in \\mathbb{Z}_{\\ge 0}$は$C(\\mathbb{F}_{q^d})$上の最小周期$d$の軌道数に等しく、$d$を約数に持つ$n$の取り方に依らず一意に定まる。有限集合$C(\\mathbb{F}_{q^n})$は周期が$n$を割り切る軌道へ互いに素に分割されるから、

$$
N_n = \\sum_{d \\mid n} d\\,B_d \\qquad (\\forall n \\in \\mathbb{N})
$$

を得る。とくに$n = d$とおけば各項が非負ゆえ$0 \\le d\\,B_d \\le N_d$が成り立ち、さらにメビウス反転公式（<!--ref:arithmetic-abel#thm-2-2|第{n}章 §{n}.2 定理 {n}.2-->[第2章 §2.2 定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref-->）より$B_d = \\frac{1}{d}\\sum_{k \\mid d}\\mu(k) N_{d/k}$と表せる。$\\blacksquare$

<!--ref:closed-points-euler-product#sec-37-1|§{n}.1-->[§37.1](#sec-37-1)<!--/ref-->の具体例2（$E\\colon y^2 = x^3 + x + 1$ over $\\mathbb{F}_5$）で直接求めた$N_1 = 9,\\ N_2 = 27$を補題 37.1 (2)へ入れてみよう。$n = 1$では$N_1 = B_1$より$B_1 = 9$であり、$n = 2$では$N_2 = B_1 + 2 B_2$より

$$
B_2 = \\frac{N_2 - B_1}{2} = \\frac{27 - 9}{2} = 9
$$

となる。$\\mathbb{F}_5$から$\\mathbb{F}_{25}$へ拡大したときに増えた$18$個の有理点は、まさに$2 \\mid 2$ゆえ$N_2$に$2$点ずつ寄与する長さ$2$の軌道（次数$2$の閉点）$9$個分に一致しており、補題 37.1 (2)のおかげでこの$B_2 = 9$は$\\mathbb{F}_{5^4}$や$\\mathbb{F}_{5^6}$へ移っても変わらない。では、こうして確定した計数公式$N_n = \\sum_{d \\mid n} d\\,B_d$を<!--ref:closed-points-euler-product#def-37-1|§{n}.1 定義 {n}.1-->[§37.1 定義 37.1](#def-37-1)<!--/ref-->の合同ゼータ関数$Z(C, u)$へ代入すると何が起きるか、次節で確かめよう。

---

<a id="sec-37-3"></a>
## §37.3 合同ゼータの収束・閉点オイラー積と展開係数の非負整数性

::: prereq
### 素数オイラー積 | <!--ref:zeta-euler#thm-4-3|第{n}章 §{n}.3 定理 {n}.3-->[第4章 §4.3 定理 4.3](./ch04-zeta-and-euler-product.md#thm-4-3)<!--/ref-->
素数ごとの局所因子を束ねるオイラー積の構造。

### 複素べき級数・指数関数・主値対数と無限積の収束 | <!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->・<!--ref:complex-powers#thm-6-3|定理 {n}.3-->[定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->・<!--ref:complex-powers#def-6-3|定義 {n}.3-->[定義 6.3](./ch06-holomorphic-and-complex-powers.md#def-6-3)<!--/ref-->・<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->・<!--ref:complex-powers#thm-6-4|§{n}.4 定理 {n}.4-->[§6.4 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->・<!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->・<!--ref:infinite-products#def-11-1|第{n}章 §{n}.1 定義 {n}.1-->[第11章 §11.1 定義 11.1](./ch11-infinite-products-and-sine.md#def-11-1)<!--/ref-->
コーシー＝アダマールの収束半径公式、正則関数のべき級数展開と係数一意性、整関数$\\exp(z)$の指数法則・無零点性、$\\operatorname{Log}(1 - w)$のべき級数展開、および無限積の収束定義。

### 射影直線のゼータ関数の積表示 | <!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](./ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->
射影直線$\\mathbb{P}^1$のゼータ関数における素点ごとの無限積表示。

### 二重被覆の無限遠点個数・合同ゼータ関数と有理点計数公式 | <!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->・<!--ref:curve-models-zeta#prop-36-1|§{n}.3 命題 {n}.1-->[§36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->・<!--ref:closed-points-euler-product#def-37-1|§{n}.1 定義 {n}.1-->[§37.1 定義 37.1](#def-37-1)<!--/ref-->・<!--ref:closed-points-euler-product#lem-37-1|§{n}.2 補題 {n}.1-->[§37.2 補題 37.1](#lem-37-1)<!--/ref-->
無限遠点数$N_n^\\infty \\le 2$、合同ゼータ関数$Z(C, u)$の定義、および閉点軌道数$B_d \\in \\mathbb{Z}_{\\ge 0}$による計数公式$N_n = \\sum_{d \\mid n} d\\,B_d$。
:::

<!--ref:closed-points-euler-product#lem-37-1|§{n}.2 補題 {n}.1-->[§37.2 補題 37.1](#lem-37-1)<!--/ref--> (2)により、拡大体$\\mathbb{F}_{q^n}$上の有理点個数は$n$に依らない閉点個数$B_d \\in \\mathbb{Z}_{\\ge 0}$を用いて$N_n = \\sum_{d \\mid n} d\\,B_d$と表された。これを<!--ref:closed-points-euler-product#def-37-1|§{n}.1 定義 {n}.1-->[§37.1 定義 37.1](#def-37-1)<!--/ref-->の指数の中身に代入して$n = dk$とおくと、

$$
\\frac{d}{n} u^n = \\frac{1}{k} u^{dk}
$$

となって$d$がちょうど打ち消し合い、対数級数$\\sum_{k=1}^\\infty \\frac{u^{dk}}{k} = -\\operatorname{Log}(1 - u^d)$を通して<!--ref:zeta-euler#thm-4-3|第{n}章 §{n}.3 定理 {n}.3-->[第4章 §4.3 定理 4.3](./ch04-zeta-and-euler-product.md#thm-4-3)<!--/ref-->や<!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](./ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->と同じ形の**閉点オイラー積**$\\prod_{d=1}^\\infty (1 - u^d)^{-B_d}$が現れる。<!--ref:closed-points-euler-product#def-37-1|§{n}.1 定義 {n}.1-->[§37.1 定義 37.1](#def-37-1)<!--/ref-->で$\\sum N_n u^n$をそのまま使わず$\\frac{1}{n}$を掛けて$\\exp$に載せた理由はここにある。

ただし形式的変形を厳密な定理へ仕上げるには、複素解析として$3$つの課題が残っている。第一に、定義 37.1 で予告した級数$L_C(u) := \\sum_{n=1}^\\infty \\frac{N_n}{n}u^n$が開円板$D(0, \\frac{1}{q})$で収束し、$Z(C, u) = \\exp(L_C(u))$が正則かつ零点を持たず$Z(C, 0) = 1$となること。第二に、二重和の並べ替えと無限積への移行が各閉円板$\\overline{D(0, r)}$（$0 < r < \\frac{1}{q}$）上の絶対一様収束によって正当化されること。第三に、<!--ref:closed-points-euler-product#sec-37-1|§{n}.1-->[§37.1](#sec-37-1)<!--/ref-->の$Z(E, u) = 1 + 9u + 54u^2 + \\cdots$で見られた展開係数の非負整数性が、すべての次数$k$で成り立つことである。次の補題でこれらを順に証明しよう。

<a id="lem-37-2"></a>
> **補題 37.2（$Z(C, u)$の収束・閉点オイラー積と展開係数の非負整数性）**
> <!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->、<!--ref:closed-points-euler-product#def-37-1|§{n}.1 定義 {n}.1-->[§37.1 定義 37.1](#def-37-1)<!--/ref-->、および<!--ref:closed-points-euler-product#lem-37-1|§{n}.2 補題 {n}.1-->[§37.2 補題 37.1](#lem-37-1)<!--/ref-->のもとで、次が成り立つ。
>
> 1. **収束と$Z(C, 0) = 1$**
>    すべての$n \\in \\mathbb{N}$に対して自明評価$0 \\le N_n \\le 2q^n + 2 \\le 4q^n$が成り立つ。したがってべき級数$L_C(u) := \\sum_{n=1}^\\infty \\frac{N_n}{n} u^n$の収束半径は少なくとも$\\frac{1}{q}$であり、$Z(C, u) = \\exp(L_C(u))$は開円板$D(0, \\frac{1}{q})$上で正則かつ零点を持たず、$Z(C, 0) = 1$を満たす。
> 2. **閉点のオイラー積**
>    <!--ref:closed-points-euler-product#lem-37-1|§{n}.2 補題 {n}.1-->[§37.2 補題 37.1](#lem-37-1)<!--/ref--> (2)の閉点軌道数$B_d \\in \\mathbb{Z}_{\\ge 0}$に対し、$\\lvert u\\rvert < \\frac{1}{q}$において$Z(C, u)$は次の無限積表示を持つ：
>
>    $$
>    Z(C, u) = \\prod_{d=1}^\\infty (1 - u^d)^{-B_d}.
>    $$
>
>    また、$0 < r < \\frac{1}{q}$となる任意の$r$に対し、この無限積は閉円板$\\overline{D(0, r)}$上で絶対かつ一様に収束する。
> 3. **係数の非負整数性**
>    $D(0, \\frac{1}{q})$上のべき級数展開を$Z(C, u) = \\sum_{k=0}^\\infty Z_k u^k$とおくと、すべての$k \\in \\mathbb{Z}_{\\ge 0}$に対して$Z_k \\in \\mathbb{Z}_{\\ge 0}$である。

**証明.** **(1)** 各$x \\in \\mathbb{F}_{q^n}$に対して$y^2 = f(x)$の解が$y_0 \\in \\mathbb{F}_{q^n}$を持てば$y^2 - y_0^2 = (y - y_0)(y + y_0) = 0$ゆえ解は高々$2$個しか存在しないため、$N_n^{\\mathrm{aff}} \\le 2q^n$である。<!--ref:curve-models-zeta#prop-36-1|第{n}章 §{n}.3 命題 {n}.1-->[第36章 §36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref--> (2)より$N_n^\\infty \\le 2$ゆえ$0 \\le N_n \\le 2q^n + 2 \\le 4q^n$となる。よって$n \\ge 1$に対し$\\bigl(\\frac{N_n}{n}\\bigr)^{1/n} \\le 4^{1/n} q \\xrightarrow{n\\to\\infty} q$であり、$\\limsup_{n\\to\\infty}\\bigl(\\frac{N_n}{n}\\bigr)^{1/n} \\le q$が成り立つから、コーシー＝アダマールの公式（<!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->）より$L_C(u)$の収束半径は$\\frac{1}{q}$以上である。したがって<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->により$L_C(u)$は$D(0, \\frac{1}{q})$上正則、整関数$\\exp$（<!--ref:complex-powers#def-6-3|第{n}章 定義 {n}.3-->[第6章 定義 6.3](./ch06-holomorphic-and-complex-powers.md#def-6-3)<!--/ref-->）との合成$Z(C, u) = \\exp(L_C(u))$も$D(0, \\frac{1}{q})$上正則であり、<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (1)より零点を持たず、$Z(C, 0) = \\exp(0) = 1$である。ここまでで(1)の収束円板$D(0, \\frac{1}{q})$上の解析的性質がすべて閉じた。

**(2)** <!--ref:closed-points-euler-product#lem-37-1|§{n}.2 補題 {n}.1-->[§37.2 補題 37.1](#lem-37-1)<!--/ref--> (2)より、すべての$n \\in \\mathbb{N}$に対して$N_n = \\sum_{d \\mid n} d\\,B_d$（$B_d \\in \\mathbb{Z}_{\\ge 0}$）および$d\\,B_d \\le N_d$が成り立ち、(1)の$N_d \\le 4q^d$と合わせればすべての$d \\in \\mathbb{N}$で$B_d \\le \\frac{4q^d}{d}$を得る。

ここで任意の$r \\in (0, \\frac{1}{q})$を固定し$\\rho := qr \\in (0, 1)$とおき、$\\lvert u\\rvert \\le r$とする。$\\lvert u^d\\rvert \\le r^d \\le r < 1$（$\\frac{1}{q} \\le \\frac{1}{3}$）であり、<!--ref:complex-powers#thm-6-4|第{n}章 §{n}.4 定理 {n}.4-->[第6章 §6.4 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref--> (3)の主値対数の級数$-\\operatorname{Log}(1 - u^d) = \\sum_{k=1}^\\infty \\frac{u^{dk}}{k}$と$B_d \\le \\frac{4q^d}{d}$から、各$d \\ge 1$に対して

$$
\\begin{aligned}
B_d \\bigl\\lvert \\operatorname{Log}(1 - u^d)\\bigr\\rvert
&\\le B_d \\sum_{k=1}^\\infty \\frac{\\lvert u\\rvert^{dk}}{k} \\\\
&\\le B_d \\sum_{k=1}^\\infty r^{dk} \\\\
&= B_d \\frac{r^d}{1 - r^d} \\\\
&\\le \\frac{4(qr)^d}{d(1 - r)}
\\end{aligned}
$$

が成り立つ。右辺の優級数の尾部は$M_1 \\ge 0$に対して

$$
\\begin{aligned}
\\sum_{d = M_1 + 1}^\\infty \\frac{4\\rho^d}{d(1 - r)}
&\\le \\frac{4}{1 - r}\\sum_{d = M_1 + 1}^\\infty \\rho^d \\\\
&= \\frac{4\\rho^{M_1 + 1}}{(1 - r)(1 - \\rho)}
\\xrightarrow{M_1 \\to \\infty} 0
\\end{aligned}
$$

を満たすため、級数$\\sum_{d=1}^\\infty B_d\\bigl(-\\operatorname{Log}(1 - u^d)\\bigr)$は閉円板$\\overline{D(0, r)}$上で絶対かつ一様に収束する。またこの級数が$L_C(u)$に一致することを確かめるため、任意の$N \\in \\mathbb{N}$と$M \\ge N$をとると、部分和$S_M(u) := \\sum_{d=1}^M B_d\\sum_{k=1}^\\infty \\frac{u^{dk}}{k}$から$dk \\le N$の項を$n = dk$ごとに束ねた和は$\\sum_{n=1}^N \\bigl(\\sum_{d \\mid n} d\\,B_d\\bigr)\\frac{u^n}{n} = \\sum_{n=1}^N \\frac{N_n}{n}u^n$に等しく、残余（$dk > N$の項）の絶対値は

$$
\\begin{aligned}
\\sum_{\\substack{1 \\le d \\le M \\\\ dk > N}} \\frac{B_d}{k}\\lvert u\\rvert^{dk}
&\\le \\sum_{n = N + 1}^\\infty \\left(\\sum_{d \\mid n} d\\,B_d\\right)\\frac{r^n}{n} \\\\
&= \\sum_{n = N + 1}^\\infty \\frac{N_n}{n}r^n \\\\
&\\le \\sum_{n = N + 1}^\\infty 4\\rho^n \\\\
&= \\frac{4\\rho^{N + 1}}{1 - \\rho}
\\end{aligned}
$$

で抑えられる。よって$M \\to \\infty$としたあと$N \\to \\infty$とすれば$L_C(u) = \\sum_{d=1}^\\infty B_d\\bigl(-\\operatorname{Log}(1 - u^d)\\bigr)$を得る。

さらに$z_d(u) := -B_d\\operatorname{Log}(1 - u^d)$とおくと、上の優級数評価より$\\overline{D(0, r)}$上で$\\lvert z_d(u)\\rvert, \\lvert S_M(u)\\rvert, \\lvert L_C(u)\\rvert$はいずれも$K_r := \\frac{4\\rho}{(1 - r)(1 - \\rho)}$以下である。任意の複素数$\\xi$に対してべき級数（<!--ref:complex-powers#def-6-3|第{n}章 §{n}.3 定義 {n}.3-->[第6章 §6.3 定義 6.3](./ch06-holomorphic-and-complex-powers.md#def-6-3)<!--/ref-->）より

$$
\\lvert e^\\xi - 1\\rvert
= \\left\\lvert \\sum_{k=1}^\\infty \\frac{\\xi^k}{k!}\\right\\rvert
\\le \\lvert\\xi\\rvert \\sum_{k=1}^\\infty \\frac{\\lvert\\xi\\rvert^{k - 1}}{(k - 1)!}
= \\lvert\\xi\\rvert e^{\\lvert\\xi\\rvert}
$$

が成り立つ。まず$\\xi = z_d(u)$に適用すれば、$(1 - u^d)^{-B_d} = \\exp\\bigl(z_d(u)\\bigr)$と$\\lvert z_d(u)\\rvert \\le K_r$より

$$
\\begin{aligned}
\\bigl\\lvert (1 - u^d)^{-B_d} - 1\\bigr\\rvert
&\\le e^{K_r}\\lvert z_d(u)\\rvert \\\\
&\\le \\frac{4 e^{K_r}\\rho^d}{d(1 - r)}
\\end{aligned}
$$

となり、$\\sum_{d=1}^\\infty \\bigl\\lvert (1 - u^d)^{-B_d} - 1\\bigr\\rvert$は$\\overline{D(0, r)}$上で一様に収束する。また$\\lvert L_C(u) - S_M(u)\\rvert \\le \\lvert L_C(u)\\rvert + \\lvert S_M(u)\\rvert \\le 2K_r$に注意し、<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (1)から部分積$\\Pi_M(u) := \\prod_{d=1}^M (1 - u^d)^{-B_d} = \\exp\\bigl(S_M(u)\\bigr)$（各因子は$\\lvert u\\rvert < 1$で非零）と$\\xi = L_C(u) - S_M(u)$へ上の不等式を適用すると、

$$
\\begin{aligned}
\\left\\lvert Z(C, u) - \\prod_{d=1}^M (1 - u^d)^{-B_d}\\right\\rvert
&= \\lvert e^{S_M(u)}\\rvert\\,\\bigl\\lvert e^{L_C(u) - S_M(u)} - 1\\bigr\\rvert \\\\
&\\le e^{K_r} \\cdot e^{2 K_r}\\lvert L_C(u) - S_M(u)\\rvert \\\\
&= e^{3 K_r}\\lvert L_C(u) - S_M(u)\\rvert
\\end{aligned}
$$

が成り立つ。したがって無限積$\\prod_{d=1}^\\infty (1 - u^d)^{-B_d}$は各閉円板$\\overline{D(0, r)}$上で絶対かつ一様に<!--ref:infinite-products#def-11-1|第{n}章 §{n}.1 定義 {n}.1-->[第11章 §11.1 定義 11.1](./ch11-infinite-products-and-sine.md#def-11-1)<!--/ref-->の意味で$Z(C, u)$へ収束し、$r \\in (0, \\frac{1}{q})$の任意性から開円板$D(0, \\frac{1}{q})$上で広義一様に収束する<!--mn:mn-37-2-->。

::: margin mn-37-2 | 閉点オイラー積との対応 | 開円板$D(0, \\frac{1}{q})$上で広義一様に収束する
<!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](./ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->で見た射影直線$\\mathbb{P}^1$（その有理関数体が$\\mathbb{F}_q(T)$）の積表示$(1 - u)^{-1}\\prod_{P \\in \\mathcal{I}_q}(1 - u^{\\deg P})^{-1}$では、次数$d$の素点$1$個が長さ$d$のフロベニウス軌道$1$組に対応します。本補題はその閉点オイラー積を曲線$C$へ一般化したものです。
:::

**(3)** 最後に無限積を有限次$M$で打ち切り、$u^M$までのテイラー係数が非負整数になることを確かめる。(2)の有限積$\\Pi_M(u) = \\prod_{d=1}^M (1 - u^d)^{-B_d}$は$D(0, 1)$上で正則であり、各因子$(1 - u^d)^{-1} = \\sum_{k=0}^\\infty u^{dk}$はすべて非負整数係数のべき級数であるから、有限積$\\Pi_M(u) = \\sum_{k=0}^\\infty c_{M, k} u^k$の係数もすべての$k \\ge 0$で$c_{M, k} \\in \\mathbb{Z}_{\\ge 0}$である。いま任意の$M \\in \\mathbb{N}$を固定し、差$L_C(u) - S_M(u) = \\sum_{d=M+1}^\\infty B_d\\bigl(-\\operatorname{Log}(1 - u^d)\\bigr)$を考える。この級数は$D(0, \\frac{1}{q})$上で正則であり、$\\overline{D(0, r)}$上の絶対一様収束級数を$n = dk$（$d \\ge M + 1,\\ k \\ge 1$ゆえ$n \\ge M + 1$）ごとに束ねると係数$a_n := \\frac{1}{n}\\sum_{\\substack{d \\mid n \\\\ d > M}} d\\,B_d$を用いて$L_C(u) - S_M(u) = \\sum_{n=M+1}^\\infty a_n u^n = u^{M+1} R_M(u)$と書ける（ここで$R_M(u) := \\sum_{n=M+1}^\\infty a_n u^{n - M - 1}$の収束半径も$\\frac{1}{q}$以上ゆえ$R_M$は$D(0, \\frac{1}{q})$上正則である）。また整関数$g(w) := \\sum_{m=1}^\\infty \\frac{w^{m-1}}{m!}$をとると$\\exp(w) = 1 + w\\,g(w)$が成り立ち、$H_M(u) := R_M(u)\\,g\\bigl(u^{M+1} R_M(u)\\bigr)$も$D(0, \\frac{1}{q})$上正則である。ゆえに

$$
\\begin{aligned}
Z(C, u)
&= \\Pi_M(u)\\exp\\bigl(L_C(u) - S_M(u)\\bigr) \\\\
&= \\Pi_M(u)\\bigl(1 + u^{M+1} H_M(u)\\bigr)
\\end{aligned}
$$

が$D(0, \\frac{1}{q})$上で成り立つ。積$\\Pi_M(u) H_M(u)$は$D(0, \\frac{1}{q})$上正則であるから<!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)により$D(0, \\frac{1}{q})$上で収束するべき級数に展開され、これに$u^{M+1}$を掛けた$u^{M+1}\\Pi_M(u)H_M(u)$は$u^0, u^1, \\dots, u^M$の係数がすべて$0$である。したがって<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref--> (3)のテイラー係数の一意性を適用すれば、$0 \\le k \\le M$に対して$Z_k = c_{M, k} \\in \\mathbb{Z}_{\\ge 0}$が成り立つ。$M$は任意ゆえ、すべての$k \\in \\mathbb{Z}_{\\ge 0}$で$Z_k \\in \\mathbb{Z}_{\\ge 0}$である。$\\blacksquare$

<!--ref:closed-points-euler-product#sec-37-1|§{n}.1-->[§37.1](#sec-37-1)<!--/ref-->の具体例2（$E\\colon y^2 = x^3 + x + 1$ over $\\mathbb{F}_5$）と<!--ref:closed-points-euler-product#sec-37-2|§{n}.2-->[§37.2](#sec-37-2)<!--/ref-->で確定した$B_1 = 9,\\ B_2 = 9$に補題 37.2 (2), (3)を適用して、指数定義の展開$1 + 9u + 54u^2 + \\cdots$と閉点オイラー積が実際に一致するか確かめておこう。以下、$O(u^3)$は$\\lvert u\\rvert < \\frac{1}{5}$で$u^3$と正則関数の積として表される$3$次以上の項を表す。補題 37.2 (3)より$u^2$までの係数は$(1 - u)^{-9}(1 - u^2)^{-9}$から計算でき、$(1 - u)^{-9} = (1 + u + u^2 + O(u^3))^9$の$u^2$の係数は$9 + \\binom{9}{2} = 45$（$1$因子から$u^2$を選ぶ$9$通りと$2$因子から$u$を選ぶ$36$通りの和）であり、$(1 - u^2)^{-9} = 1 + 9u^2 + O(u^4)$である。これらの積をとると、

$$
\\begin{aligned}
(1 - u)^{-9}(1 - u^2)^{-9}
&= \\bigl(1 + 9u + 45u^2 + O(u^3)\\bigr)\\bigl(1 + 9u^2 + O(u^3)\\bigr) \\\\
&= 1 + 9u + 54u^2 + O(u^3)
\\end{aligned}
$$

となって、<!--ref:closed-points-euler-product#sec-37-1|§{n}.1-->[§37.1](#sec-37-1)<!--/ref-->で計算した指数展開$1 + 9u + 54u^2 + \\cdots$にぴったり一致する（この$2$通りの計算を$\\mathbb{F}_3$上の別曲線で確かめる練習は<!--ex:closed-points-euler-product#exr-37-2|問題 {n}.2-->[問題 37.2](../exercises/ex37.md#exr-37-2)<!--/ex-->で扱う）。もっとも、本章の軌道分解と閉点オイラー積$\\prod_{d=1}^\\infty (1 - u^d)^{-B_d}$だけからは、$N_1 = 9,\\ N_2 = 27$によって最初の$2$因子$(1 - u)^{-9}(1 - u^2)^{-9}$が定まっても、$B_3, B_4, \\dots$やその先の$N_n$を求める法則はまだ見えない。実は次章で用いる有理性と関数等式を合わせると、この無限積は分子$2g$次（楕円曲線$g = 1$なら$2$次）の有理式へぴたりと閉じ、$g = 1$のこの例では$N_1$だけから（一般の種数$g$でも最初の$g$項$N_1, \\dots, N_g$から）すべての$N_n$と零点位置が定まる。その仕組みを次章で解き明かそう。

::: tip ここを覚えておこう（後の章への伏線）：次章の有理式表示と整数係数性を支える2つの土台
本章と前章で証明した結果は、次章（<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->）の理論を組み立てるための直接の土台になります。

1. **滑らかな射影幾何学的既約性（<!--ref:curve-models-zeta#sec-36-2|第{n}章 §{n}.2-->[第36章 §36.2](./ch36-curves-and-closed-points.md#sec-36-2)<!--/ref-->）**
   [\`[Poo06]\`](../references/bibliography.md#bib-poo06) §2.8.1 による種数$g = \\lfloor(\\deg f - 1)/2\\rfloor$の滑らかな射影モデル$C$（<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->）について任意の拡大体上の既約性を証明したおかげで、<!--ref:congruence-zeta#sec-38-1|第{n}章 §{n}.1-->[第38章 §38.1](./ch38-congruence-zeta-and-weil-rh.md#sec-38-1)<!--/ref-->において[\`[Han96]\`](../references/bibliography.md#bib-han96) Theorem 2.4 の有理性$Z(C, u) = \\frac{P(u)}{(1 - u)(1 - qu)}$と関数等式を$C$へそのまま適用できます。
2. **$Z(C, 0) = 1$と展開係数の非負整数性（<!--ref:closed-points-euler-product#lem-37-1|補題 {n}.1-->[補題 37.1](#lem-37-1)<!--/ref-->・<!--ref:closed-points-euler-product#lem-37-2|補題 {n}.2-->[補題 37.2](#lem-37-2)<!--/ref--> (1), (2), (3)）**
   <!--ref:closed-points-euler-product#lem-37-2|補題 {n}.2-->[補題 37.2](#lem-37-2)<!--/ref--> (1)の$Z(C, 0) = 1$から分子多項式の定数項$P(0) = 1$が定まり、さらに係数$Z_k \\in \\mathbb{Z}_{\\ge 0}$（補題 37.2 (3)）から多項式$P(u) = (1 - u)(1 - qu)Z(C, u)$がすべて整数係数であること（$P(u) \\in \\mathbb{Z}[u]$）が従います。また<!--ref:closed-points-euler-product#lem-37-1|補題 {n}.1-->[補題 37.1](#lem-37-1)<!--/ref-->の軌道分解と補題 37.2 (2), (3)を合わせることで、$\\zeta_C(s)$の$s = 0, 1$列の極が分子と相殺せず残ることが次章で証明されます。
:::

---

<a id="sec-37-4"></a>
## §37.4 演習問題

---

<a id="col-37-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――無限遠素点とF. K. シュミット（1931年）の関数体ゼータ
#### 1. アフィン座標に留まった初期の定式化と無限遠素点

<!--ch:frobenius-function-field-->[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->の章末コラムで触れたように、**エミール・アルティン**（Emil Artin）は1924年の論文（[\`[Art1924]\`](../references/bibliography.md#bib-art1924)；[\`[Roq18]\`](../references/bibliography.md#bib-roq18)）において、多項式環$\\mathbb{F}_p[T]$の$2$次拡大の整数環でイデアルを数えるアフィン型のゼータ関数を研究した。この設定では無限遠素点の局所因子（<!--ref:curve-models-zeta#prop-36-1|第{n}章 §{n}.3 命題 {n}.1-->[第36章 §36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->の$N_n^\\infty \\in \\{0, 1, 2\\}$に対応する因子）が除外される。たとえば<!--ex:closed-points-euler-product#exr-37-1|問題 {n}.1-->[問題 37.1](../exercises/ex37.md#exr-37-1)<!--/ex--> (2)のように無限遠に$\\mathrm{Frob}_q$-共役な$2$点（次数$2$の閉点$1$個）がある場合には、その局所因子$(1 - u^2)^{-1}$を外す際に掛かる因子$1 - u^2 = (1 - u)(1 + u)$のうち$1 - u$が$Z(C, u)$の$u = 1$の単純極と相殺したあと、$1 + u$が残って$u = -1$に余分な「自明零点」が現れる。同様に無限遠に$\\mathbb{F}_q$-有理点が$2$個ある場合には$(1 - u)^2$の片方が$u = 1$の極と相殺して$u = 1$に自明零点が残り、$d$が奇数の場合には$1 - u$の相殺で$u = 1$の極が消えるため、$d$の偶奇や最高次係数の平方性に応じて極・自明零点や関数等式の形が場合分けを要する非対称性が残っていた。

#### 2. F. K. シュミット（1931年）の関数体ゼータと因子・リーマン＝ロッホの定理

この壁を越えて「無限遠素点を含むすべての素点を対等に扱う合同ゼータ関数」の現代的定式化を確立したのが、ドイツの数学者フリードリヒ・カール・シュミットによる1931年の仕事である。歴史的整理は**ペーター・ロケッテ**（Peter Roquette）の解説[\`[Roq03]\`](../references/bibliography.md#bib-roq03) §5.2.2 に基づく。

シュミットは特定のアフィン変数$x$の選択に依らない大域的な関数体の立場をとり、有限素点と無限遠素点を区別せず、閉点の有限個の整数結合である**因子**（divisor）、とりわけ閉点の有限個の非負整数結合$D = \\sum_P m_P P$（$m_P \\in \\mathbb{Z}_{\\ge 0}$、有限個を除き$m_P = 0$）である**有効因子**（effective divisor）を用いてゼータ関数を定義した。各閉点$P$の次数$\\deg P$に係数$m_P$を掛けた総和$\\deg D := \\sum_P m_P \\deg P$を次数と定めると、<!--ref:closed-points-euler-product#lem-37-2|§{n}.3 補題 {n}.2-->[§37.3 補題 37.2](#lem-37-2)<!--/ref--> (2)の閉点オイラー積$\\prod_{d=1}^\\infty (1 - u^d)^{-B_d}$で閉点$P$ごとの各局所因子$(1 - u^{\\deg P})^{-1} = \\sum_{m_P = 0}^\\infty u^{m_P \\deg P}$を等比級数に展開して重複回数$m_P$を選ぶ操作が$u^{\\deg D}$を作るため、同補題 (3)で示した非負整数係数$Z_k \\in \\mathbb{Z}_{\\ge 0}$はそのまま「次数$k$の有効因子の総数」という意味を持つ。ここで**リーマン＝ロッホの定理**（Riemann–Roch theorem）が直接与えるのは有効因子の個数そのものではなく因子に付随する$\\mathbb{F}_q$上の関数空間の次元$\\ell$であり、非零関数の定数倍$\\mathbb{F}_q^\\times$（$q - 1$通り）が同じ有効因子を定めることから、その次元$\\ell$を用いて各因子類の有効因子数$\\frac{q^\\ell - 1}{q - 1}$が得られる。シュミットはこの関係によって次数の大きい項が等比級数にまとまることを示し、次章<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->で扱う有理式表示$Z(C, u) = \\frac{P(u)}{(1 - u)(1 - qu)}$（$\\deg P = 2g$）と対称な関数等式（[\`[Han96]\`](../references/bibliography.md#bib-han96) Theorem 2.4 参照）を導いたのである。
:::
`,n=`# 第<!--chnum:closed-points-euler-product-->37<!--/chnum-->章 演習問題

<a id="exr-37-1"></a>
### 問題 37.1（計算・証明｜★★☆）
$q$を奇素数冪とし、定数$a_2, a_0 \\in \\mathbb{F}_q^\\times$に対して$f(x) := a_2 x^2 + a_0 \\in \\mathbb{F}_q[x]$が定める種数$g = 0$の曲線$C$（<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](../chapters/ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->）を考える。まず$f$が無平方であることを確かめたうえで、以下を解け。

1. $a_2 \\in (\\mathbb{F}_q^\\times)^2$（すなわち$a_2 = c^2,\\ c \\in \\mathbb{F}_q^\\times$）のとき、$y^2 - a_2 x^2 = (y - cx)(y + cx)$の因数分解を用いてすべての$n \\in \\mathbb{N}$で$N_n^{\\mathrm{aff}} = q^n - 1$となることを示し、<!--ref:curve-models-zeta#prop-36-1|第{n}章 §{n}.3 命題 {n}.1-->[第36章 §36.3 命題 36.1](../chapters/ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->の$N_n^\\infty$と合わせて$N_n = q^n + 1$を求め、<!--ref:closed-points-euler-product#def-37-1|§{n}.1 定義 {n}.1-->[§37.1 定義 37.1](../chapters/ch37-rational-points-and-congruence-euler-product.md#def-37-1)<!--/ref-->の指数定義に代入して$Z(C, u) = \\frac{1}{(1 - u)(1 - qu)}$を確かめよ。
2. $a_2 \\notin (\\mathbb{F}_q^\\times)^2$のとき、偶数$n$では(1)と同様にして$N_n^{\\mathrm{aff}} = q^n - 1$となる一方、奇数$n$では$2$次拡大体$L := \\mathbb{F}_{q^n}(\\alpha) \\cong \\mathbb{F}_{q^{2n}}$（$\\alpha^2 = a_2$）のノルム写像$\\mathrm{N}_{L/\\mathbb{F}_{q^n}}(y + x\\alpha) := (y + x\\alpha)^{q^n + 1} = y^2 - a_2 x^2$が乗法群の全射準同型$L^\\times \\to \\mathbb{F}_{q^n}^\\times$を与えることを示して$N_n^{\\mathrm{aff}} = q^n + 1$を導け。さらに$N_n^\\infty$を足せばすべての$n \\in \\mathbb{N}$で$N_n = q^n + 1$となって$\\lvert u\\rvert < \\frac{1}{q}$で$Z(C, u) = \\frac{1}{(1 - u)(1 - qu)}$（<!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](../chapters/ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->の$Z_{\\mathbb{P}^1}(u)$）に一致し、有理関数として関数等式$Z\\bigl(C, \\frac{1}{qu}\\bigr) = q u^2 Z(C, u)$を満たすこと、これに対してアフィン母関数$Z^{\\mathrm{aff}}(C, u) := \\exp\\bigl(\\sum_{n=1}^\\infty \\frac{N_n^{\\mathrm{aff}}}{n}u^n\\bigr)$（$\\lvert u\\rvert < \\frac{1}{q}$）は有理関数$\\frac{1 + u}{1 - qu}$となって無限遠の閉点因子$(1 - u^2)^{-1}$を欠くために$Z_{\\mathbb{P}^1}(u)$の形にならず、同じ形の関数等式$Z^{\\mathrm{aff}}\\bigl(C, \\frac{1}{qu}\\bigr) = q u^2 Z^{\\mathrm{aff}}(C, u)$も有理関数として成り立たないことを確かめよ。

::: details ヒント
1. $u_1 := y - cx$とおくと$y + cx = a_0 u_1^{-1}$となります。この$2$式を$x, y$について解き、$\\mathbb{F}_{q^n}^\\times$との全単射を作ったうえで$N_n = q^n + 1$を<!--ref:closed-points-euler-product#def-37-1|§{n}.1 定義 {n}.1-->[§37.1 定義 37.1](../chapters/ch37-rational-points-and-congruence-euler-product.md#def-37-1)<!--/ref-->に代入します。
2. 奇数$n$では<!--ref:curve-models-zeta#prop-36-1|第{n}章 §{n}.3 命題 {n}.1-->[第36章 §36.3 命題 36.1](../chapters/ch36-curves-and-closed-points.md#prop-36-1)<!--/ref--> (2)と同様に$a_2$が$\\mathbb{F}_{q^n}$の非平方元となり、$X^2 - a_2 \\in \\mathbb{F}_{q^n}[X]$は既約です。巡回群$L^\\times$から$\\mathbb{F}_{q^n}^\\times$への準同型$\\xi \\mapsto \\xi^{q^n + 1}$の像と核の位数を調べ、有理関数$Z^{\\mathrm{aff}}(C, u)$へ$u \\mapsto \\frac{1}{qu}$を代入して射影版$Z(C, u)$のような対称性が崩れることを確かめましょう。
:::

::: details 解答
まず$f(x) = a_2 x^2 + a_0$の形式導関数は$f'(x) = 2a_2 x$である。$q$が奇数かつ$a_2, a_0 \\ne 0$であるため、多項式環$\\mathbb{F}_q[x]$で$f(x) - \\frac{x}{2}f'(x) = a_0 \\in \\mathbb{F}_q^\\times$が成り立ち、$\\gcd(f, f') = 1$である。ゆえに<!--ref:curve-models-zeta#lem-36-1|第{n}章 §{n}.1 補題 {n}.1-->[第36章 §36.1 補題 36.1](../chapters/ch36-curves-and-closed-points.md#lem-36-1)<!--/ref-->より$f$は無平方であり、次数$d = 2$なので種数は$g = \\lfloor(2 - 1)/2\\rfloor = 0$である。

1. $a_2 = c^2$（$c \\in \\mathbb{F}_q^\\times$）とし、任意の$n \\in \\mathbb{N}$をとる。$(x, y) \\in C^{\\mathrm{aff}}(\\mathbb{F}_{q^n})$に対して$(y - cx)(y + cx) = a_0 \\ne 0$が成り立つから、$u_1 := y - cx$とおくと必ず$u_1 \\in \\mathbb{F}_{q^n}^\\times$であり、$y + cx = a_0 u_1^{-1}$を満たす。

   逆に任意の$u_1 \\in \\mathbb{F}_{q^n}^\\times$に対して連立方程式$y - cx = u_1,\\ y + cx = a_0 u_1^{-1}$を解くと、$q$が奇素数冪で$2 \\ne 0$かつ$c \\ne 0$であるから、

   $$
   \\begin{aligned}
   y &= \\frac{1}{2}\\left(u_1 + \\frac{a_0}{u_1}\\right), \\\\
   x &= \\frac{1}{2c}\\left(\\frac{a_0}{u_1} - u_1\\right)
   \\end{aligned}
   $$

   とただ$1$通りに解け、$(y - cx)(y + cx) = u_1(a_0 u_1^{-1}) = a_0$より$(x, y) \\in C^{\\mathrm{aff}}(\\mathbb{F}_{q^n})$となる。したがって$C^{\\mathrm{aff}}(\\mathbb{F}_{q^n})$と$\\mathbb{F}_{q^n}^\\times$は$1$対$1$に対応し、

   $$
   N_n^{\\mathrm{aff}} = \\#\\mathbb{F}_{q^n}^\\times = q^n - 1
   $$

   を得る。さらに<!--ref:curve-models-zeta#prop-36-1|第{n}章 §{n}.3 命題 {n}.1-->[第36章 §36.3 命題 36.1](../chapters/ch36-curves-and-closed-points.md#prop-36-1)<!--/ref--> (2)より$d = 2$（偶数）かつ$a_2 \\in (\\mathbb{F}_q^\\times)^2$なので$N_n^\\infty = 2$であり、合計は

   $$
   N_n = N_n^{\\mathrm{aff}} + N_n^\\infty = (q^n - 1) + 2 = q^n + 1
   $$

   となる。これを<!--ref:closed-points-euler-product#def-37-1|§{n}.1 定義 {n}.1-->[§37.1 定義 37.1](../chapters/ch37-rational-points-and-congruence-euler-product.md#def-37-1)<!--/ref-->へ代入し、$\\lvert w\\rvert < 1$での展開$-\\operatorname{Log}(1 - w) = \\sum_{n=1}^\\infty \\frac{w^n}{n}$（<!--ref:complex-powers#thm-6-4|第{n}章 §{n}.4 定理 {n}.4-->[第6章 §6.4 定理 6.4](../chapters/ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref--> (3)）を用いれば、$\\lvert u\\rvert < \\frac{1}{q}$で

   $$
   \\begin{aligned}
   Z(C, u)
   &= \\exp\\!\\left(\\sum_{n=1}^\\infty \\frac{q^n + 1}{n}u^n\\right) \\\\
   &= \\exp\\bigl(-\\operatorname{Log}(1 - qu) - \\operatorname{Log}(1 - u)\\bigr) \\\\
   &= \\frac{1}{(1 - u)(1 - qu)}
   \\end{aligned}
   $$

   が確かめられる（閉点オイラー積の見方では、各拡大体で相殺が起きた結果$N_n = q^n + 1$となり、<!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](../chapters/ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref--> (2)の$Z_{\\mathbb{P}^1}(u)$と完全に一致する）。

2. $a_2 \\notin (\\mathbb{F}_q^\\times)^2$とする。<!--ref:curve-models-zeta#prop-36-1|第{n}章 §{n}.3 命題 {n}.1-->[第36章 §36.3 命題 36.1](../chapters/ch36-curves-and-closed-points.md#prop-36-1)<!--/ref--> (2)の証明中で示した関係式$a_2^{(q^n - 1)/2} = \\bigl(a_2^{(q - 1)/2}\\bigr)^{1 + q + \\dots + q^{n - 1}} = (-1)^n$を用いる。

   - **$n$が偶数のとき**
     $a_2^{(q^n - 1)/2} = +1$ゆえ$a_2$は$\\mathbb{F}_{q^n}^\\times$の平方元（$a_2 = c_n^2,\\ c_n \\in \\mathbb{F}_{q^n}^\\times$）となる。よって(1)と同じ全単射により$N_n^{\\mathrm{aff}} = q^n - 1$であり、<!--ref:curve-models-zeta#prop-36-1|第{n}章 命題 {n}.1-->[第36章 命題 36.1](../chapters/ch36-curves-and-closed-points.md#prop-36-1)<!--/ref--> (2)より$N_n^\\infty = 2$となるため、$N_n = q^n + 1$を得る。
   - **$n$が奇数のとき**
     $a_2^{(q^n - 1)/2} = -1$ゆえ$a_2$は$\\mathbb{F}_{q^n}$で平方根を持たず、$X^2 - a_2 \\in \\mathbb{F}_{q^n}[X]$は既約多項式である。<!--ref:polynomial-rings#thm-32-1|第{n}章 §{n}.4 定理 {n}.1-->[第32章 §32.4 定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)の構成により商環$L := \\mathbb{F}_{q^n}[X]/(X^2 - a_2) = \\mathbb{F}_{q^n}(\\alpha) \\cong \\mathbb{F}_{q^{2n}}$（$\\alpha^2 = a_2$）は体となり、元の個数は$q^{2n}$である。$1, \\alpha$は$\\mathbb{F}_{q^n}$上の基底なので、すべての組$(x, y) \\in \\mathbb{F}_{q^n}^2$は$\\xi = y + x\\alpha \\in L$と$1$対$1$に対応する。

     さらに$\\alpha \\notin \\mathbb{F}_{q^n}$より、フロベニウス自己同型$\\mathrm{Frob}_{q^n}\\colon \\xi \\mapsto \\xi^{q^n}$は<!--ref:frobenius-orbits#thm-34-1|第{n}章 §{n}.2 定理 {n}.1-->[第34章 §34.2 定理 34.1](../chapters/ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (1)から$\\alpha^{q^n} \\ne \\alpha$を満たす。一方$(\\alpha^{q^n})^2 = (\\alpha^2)^{q^n} = a_2^{q^n} = a_2 = \\alpha^2$より$\\alpha^{q^n} = -\\alpha$である。よって$(y + x\\alpha)^{q^n} = y - x\\alpha$となり、ノルム写像$\\mathrm{N}_{L/\\mathbb{F}_{q^n}}$は

     $$
     \\begin{aligned}
     \\mathrm{N}_{L/\\mathbb{F}_{q^n}}(y + x\\alpha)
     &= (y + x\\alpha)^{q^n + 1} \\\\
     &= (y + x\\alpha)(y - x\\alpha) \\\\
     &= y^2 - a_2 x^2
     \\end{aligned}
     $$

     と表される。任意の$\\xi \\in L^\\times$に対し$\\mathrm{N}_{L/\\mathbb{F}_{q^n}}(\\xi)^{q^n - 1} = \\xi^{q^{2n} - 1} = 1$（<!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)）ゆえ、値は$\\operatorname{Fix}_L(\\mathrm{Frob}_{q^n}) = \\mathbb{F}_{q^n}$内の非零元$\\mathbb{F}_{q^n}^\\times$に収まり、$(\\xi\\eta)^{q^n + 1} = \\xi^{q^n + 1}\\eta^{q^n + 1}$から乗法群の準同型$L^\\times \\to \\mathbb{F}_{q^n}^\\times$を与える。巡回群$L^\\times = \\langle\\gamma\\rangle$（位数$q^{2n} - 1 = (q^n - 1)(q^n + 1)$、<!--ref:finite-fields#lem-33-2|第{n}章 §{n}.2 補題 {n}.2-->[第33章 §33.2 補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (1), (2)）の生成元$\\gamma$に対し$\\gamma^{q^n + 1}$の位数は$\\frac{q^{2n} - 1}{q^n + 1} = q^n - 1 = \\#\\mathbb{F}_{q^n}^\\times$となるため、この準同型は全射である。したがって各元$a_0 \\in \\mathbb{F}_{q^n}^\\times$は$a_0 = (\\gamma^{k_0})^{q^n + 1}$と表せ、$(\\gamma^m)^{q^n + 1} = a_0$を満たす$0 \\le m < q^{2n} - 1$は$(q^{2n} - 1) \\mid (m - k_0)(q^n + 1)$、すなわち$(q^n - 1) \\mid (m - k_0)$となるちょうど$\\frac{q^{2n} - 1}{q^n - 1} = q^n + 1$個に限られる（$a_0 \\ne 0$ゆえ$\\xi = 0$は解にならない）。すなわち$N_n^{\\mathrm{aff}} = q^n + 1$であり、<!--ref:curve-models-zeta#prop-36-1|第{n}章 命題 {n}.1-->[第36章 命題 36.1](../chapters/ch36-curves-and-closed-points.md#prop-36-1)<!--/ref--> (2)より奇数$n$では$N_n^\\infty = 0$であるから、やはり$N_n = (q^n + 1) + 0 = q^n + 1$となる。

   以上により、すべての$n \\in \\mathbb{N}$で$N_n = q^n + 1$、したがって(1)と同じく$\\lvert u\\rvert < \\frac{1}{q}$で$Z(C, u) = \\frac{1}{(1 - u)(1 - qu)} = Z_{\\mathbb{P}^1}(u)$が成り立ち、有理関数として接続すれば<!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](../chapters/ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref--> (2)の関数等式$Z\\bigl(C, \\frac{1}{qu}\\bigr) = q u^2 Z(C, u)$（$u \\in \\mathbb{C} \\setminus \\{0, 1, \\frac{1}{q}\\}$）を有理関数として満たす。

   これに対し、無限遠点を除いたアフィン点数$N_n^{\\mathrm{aff}} = q^n - (-1)^n$だけで作る母関数は$\\lvert u\\rvert < \\frac{1}{q}$で

   $$
   \\begin{aligned}
   Z^{\\mathrm{aff}}(C, u)
   &:= \\exp\\!\\left(\\sum_{n=1}^\\infty \\frac{q^n - (-1)^n}{n}u^n\\right) \\\\
   &= \\exp\\bigl(-\\operatorname{Log}(1 - qu) + \\operatorname{Log}(1 + u)\\bigr) \\\\
   &= \\frac{1 + u}{1 - qu} \\\\
   &= \\frac{1 - u^2}{(1 - u)(1 - qu)}
   \\end{aligned}
   $$

   となる（<!--ref:curve-models-zeta#sec-36-2|第{n}章 §{n}.2-->[第36章 §36.2](../chapters/ch36-curves-and-closed-points.md#sec-36-2)<!--/ref-->の関係式$Z^{\\mathrm{aff}}(C, u) = (1 - u^2)Z(C, u)$に一致する）。ここでは無限遠の方程式$z^2 = a_2$が$2$次拡大体上で$\\mathrm{Frob}_q$-共役な$2$点（長さ$2$の閉点$1$組）をなし、その局所因子$(1 - u^2)^{-1}$を欠くために、外す因子$1 - u^2 = (1 - u)(1 + u)$のうち$1 - u$が$Z(C, u)$の$u = 1$の極と相殺したあと$1 + u$が残り、$Z_{\\mathbb{P}^1}(u)$の分子$1$ではなく余分な自明零点$u = -1$（分子$1 + u$）が現れる。さらに$Z^{\\mathrm{aff}}(C, u) = \\frac{1 + u}{1 - qu}$を有理関数として接続したのち$u \\mapsto \\frac{1}{qu}$を代入すると、$u$の有理関数として

   $$
   \\begin{aligned}
   Z^{\\mathrm{aff}}\\!\\left(C, \\frac{1}{qu}\\right)
   &= \\frac{1 + \\dfrac{1}{qu}}{1 - \\dfrac{1}{u}} \\\\
   &= -\\frac{1 + qu}{q(1 - u)} \\\\
   &\\not\\equiv q u^2 Z^{\\mathrm{aff}}(C, u)
   \\end{aligned}
   $$

   となる（$u = \\pm 1/\\sqrt{q}$など特定の点では両辺の値が一致し得るが、左辺は$u = 1$に極を持つのに対し右辺$q u^2\\frac{1 + u}{1 - qu}$は$u = 1$で正則で極は$u = \\frac{1}{q}$にある）。したがって射影版と同じ形の関数等式$Z^{\\mathrm{aff}}\\bigl(C, \\frac{1}{qu}\\bigr) = q u^2 Z^{\\mathrm{aff}}(C, u)$は有理関数として成り立たない。$\\blacksquare$
:::

---

<a id="exr-37-2"></a>
### 問題 37.2（計算｜★★☆）
<!--ex:curve-models-zeta#exr-36-2|第{n}章 問題 {n}.2-->[第36章 問題 36.2](./ex36.md#exr-36-2)<!--/ex-->と同じ$\\mathbb{F}_3$上の楕円曲線$E\\colon y^2 = x^3 - x$（$N_1 = 4,\\ N_2 = 16$）について、以下を確かめよ。

1. <!--ref:closed-points-euler-product#lem-37-1|第{n}章 §{n}.2 補題 {n}.1-->[第37章 §37.2 補題 37.1](../chapters/ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref--> (2)の軌道計数公式$N_n = \\sum_{d \\mid n} d\\,B_d$を用いて、次数$1$および次数$2$の閉点軌道数$B_1, B_2$を求めよ。
2. 開円板$\\lvert u\\rvert < \\frac{1}{3}$において、合同ゼータ関数$Z(E, u)$の閉点オイラー積表示$\\prod_{d=1}^\\infty (1 - u^d)^{-B_d}$（<!--ref:closed-points-euler-product#lem-37-2|第{n}章 §{n}.3 補題 {n}.2-->[第37章 §37.3 補題 37.2](../chapters/ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref--> (2)）と指数定義$\\exp\\bigl(\\sum_{n=1}^\\infty \\frac{N_n}{n}u^n\\bigr)$をそれぞれ$u^2$の項まで展開し、両者が一致することを確かめよ。

::: details ヒント
1. $n = 1, 2$に対して関係式$N_1 = B_1,\\ N_2 = B_1 + 2B_2$を連立させます。
2. 閉点オイラー積側では<!--ref:closed-points-euler-product#lem-37-2|補題 {n}.2-->[補題 37.2](../chapters/ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref--> (3)の通り$u^2$の項までは有限積$(1 - u)^{-B_1}(1 - u^2)^{-B_2}$だけを展開すればよく、指数側は$\\exp(w) = 1 + w + \\frac{w^2}{2!} + \\cdots$の$2$次までの項を集めます。
:::

::: details 解答
1. <!--ref:closed-points-euler-product#lem-37-1|第{n}章 §{n}.2 補題 {n}.1-->[第37章 §37.2 補題 37.1](../chapters/ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref--> (2)の関係式$N_n = \\sum_{d \\mid n} d\\,B_d$に$n = 1$および$n = 2$を代入すると、

   $$
   \\begin{aligned}
   N_1 &= B_1, \\\\
   N_2 &= B_1 + 2 B_2
   \\end{aligned}
   $$

   を得る。<!--ex:curve-models-zeta#exr-36-2|第{n}章 問題 {n}.2-->[第36章 問題 36.2](./ex36.md#exr-36-2)<!--/ex-->で求めた$N_1 = 4,\\ N_2 = 16$を代入すれば、

   $$
   \\begin{aligned}
   B_1 &= 4, \\\\
   B_2 &= \\frac{16 - 4}{2} = 6
   \\end{aligned}
   $$

   と定まる。実際、$\\mathbb{F}_9 = \\mathbb{F}_3[u_0]/(u_0^2 + 1)$と置くと、$E(\\mathbb{F}_9) \\setminus E(\\mathbb{F}_3)$の$12$個のアフィン点は$3$乗フロベニウス写像$\\Phi_3(x, y) = (x^3, y^3)$が$u_0 \\mapsto -u_0$で作用するため、長さ$2$の$6$本の軌道に分かれる。

2. まず閉点オイラー積$\\prod_{d=1}^\\infty (1 - u^d)^{-B_d}$を展開する。以下、$O(u^3)$は$\\lvert u\\rvert < \\frac{1}{3}$において$u^3$と正則関数の積として表される$3$次以上の項を表す。<!--ref:closed-points-euler-product#lem-37-2|補題 {n}.2-->[補題 37.2](../chapters/ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref--> (3)の証明中で示した関係式$Z(E, u) = \\Pi_2(u)\\bigl(1 + O(u^3)\\bigr)$より、$u^2$までの係数は有限積

   $$
   \\Pi_2(u) = (1 - u)^{-4}(1 - u^2)^{-6}
   $$

   の展開係数に一致する。ここで$\\lvert u\\rvert < \\frac{1}{3}$において$(1 - u)^{-1} = 1 + u + u^2 + O(u^3)$を順に掛け合わせると、

   $$
   \\begin{aligned}
   (1 - u)^{-2}
   &= \\bigl(1 + u + u^2 + O(u^3)\\bigr)^2 \\\\
   &= 1 + 2u + 3u^2 + O(u^3), \\\\
   (1 - u)^{-4}
   &= \\bigl(1 + 2u + 3u^2 + O(u^3)\\bigr)^2 \\\\
   &= 1 + 4u + 10u^2 + O(u^3)
   \\end{aligned}
   $$

   となり、また$(1 - u^2)^{-6} = (1 + u^2 + O(u^4))^6 = 1 + 6u^2 + O(u^4)$である。したがって両者の積は

   $$
   \\begin{aligned}
   Z(E, u)
   &= \\bigl(1 + 4u + 10u^2 + O(u^3)\\bigr)\\bigl(1 + 6u^2 + O(u^3)\\bigr) \\\\
   &= 1 + 4u + 16u^2 + O(u^3)
   \\end{aligned}
   $$

   となる。

   一方、<!--ref:closed-points-euler-product#def-37-1|§{n}.1 定義 {n}.1-->[§37.1 定義 37.1](../chapters/ch37-rational-points-and-congruence-euler-product.md#def-37-1)<!--/ref-->の指数定義に$N_1 = 4,\\ N_2 = 16$を代入すると、$L_E(u) = 4u + \\frac{16}{2}u^2 + O(u^3) = 4u + 8u^2 + O(u^3)$となる。整関数$\\exp(w) = 1 + w + \\frac{w^2}{2!} + \\cdots$のべき級数展開に代入して$u^2$の項まで集めると、

   $$
   \\begin{aligned}
   Z(E, u)
   &= \\exp\\bigl(4u + 8u^2 + O(u^3)\\bigr) \\\\
   &= 1 + (4u + 8u^2) + \\frac{1}{2}(4u)^2 + O(u^3) \\\\
   &= 1 + 4u + (8 + 8)u^2 + O(u^3) \\\\
   &= 1 + 4u + 16u^2 + O(u^3)
   \\end{aligned}
   $$

   となり、$u^2$の項まで$1 + 4u + 16u^2$で完全に一致することが確かめられる。$\\blacksquare$
:::
`,e={};export{e as figures,n as rawExerciseMarkdown,$ as rawMarkdown};
