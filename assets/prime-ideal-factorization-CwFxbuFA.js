const a=`# 第<!--chnum:prime-ideal-factorization-->53<!--/chnum-->章 元の分解の破綻からイデアルへ——素イデアル一意分解と絶対ノルム

<!--ch:number-fields-->[第52章](./ch52-number-fields-and-inert-primes.md)<!--/ch-->では、代数体$K$における代数的整数環$\\mathcal{O}_K$が自由$\\mathbb{Z}$-基底と判別式$d_K$を持ち、$2$次体$\\mathbb{Q}(\\sqrt{D})$の整数環$\\mathcal{O}_K = \\mathbb{Z}[\\omega]$（$D \\equiv 1 \\pmod 4$で半整数係数の元が入る）と判別式$d_K = \\Delta$を余さず決定した（<!--ref:number-fields#thm-52-1|定理 {n}.1-->[定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->）。ところが同章の最後に見た通り、真の整数環$\\mathcal{O}_K = \\mathbb{Z}[\\sqrt{-5}]$（$D = -5 \\equiv 3 \\pmod 4,\\ \\Delta = -20$）においては、有理整数$6$に

$$
6 = 2 \\cdot 3 = (1 + \\sqrt{-5})(1 - \\sqrt{-5})
$$

という$2$通りの掛け算が現れてしまう。

<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->でリーマンゼータ関数$\\zeta(s)$のオイラー積を組み立てられたのは、すべての正整数が素数の積へただ$1$通りに分解し、かつ積の大きさが乗法的だったからである。元の素因数分解が一意でない環では、<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->と同じやり方で元をそのまま並べて元のオイラー積を組むことはできない。そこで主役を「元」から「（一般には$1$つの元の倍数全体とは限らない）加法と$\\mathcal{O}_K$倍で閉じた部分集合である**イデアル**$\\mathfrak{a} \\subseteq \\mathcal{O}_K$」へ乗り換え、イデアルの大きさを剰余環の要素数（**絶対ノルム**$\\mathrm{N}(\\mathfrak{a}) := \\#(\\mathcal{O}_K/\\mathfrak{a})$）で測ることにする。しかもこの乗り換えで一意分解を取り戻すには、土台となる環が前章で選んだ半整数係数の元を漏らさない整閉な整数環$\\mathcal{O}_K$であることが欠かせない（後の<!--ex:prime-ideal-factorization#exr-53-2|問題 {n}.2-->[問題 53.2](../exercises/ex53.md#exr-53-2)<!--/ex-->では、$\\frac{1 + \\sqrt{-3}}{2}$を抜いた部分環$\\mathbb{Z}[\\sqrt{-3}]$で素イデアル分解そのものが不可能になる例を確かめる）。

本章の問いは、任意の代数体の整数環$\\mathcal{O}_K$においてイデアルの素イデアル分解の一意性と絶対ノルムの乗法性を自力で証明できるか、である。<!--ref:prime-ideal-factorization#sec-53-1|§{n}.1-->[§53.1](#sec-53-1)<!--/ref-->ではまず$\\mathbb{Z}[\\sqrt{-5}]$で元の分解が破綻する理由をノルム計算で確かめ、$\\mathcal{O}_K$が**デデキント環**であることを示したうえで各非零素イデアルの**逆イデアル**$\\mathfrak{p}^{-1}$を構成する（<!--ref:prime-ideal-factorization#lem-53-1|補題 {n}.1-->[補題 53.1](#lem-53-1)<!--/ref-->）。続いて<!--ref:prime-ideal-factorization#sec-53-2|§{n}.2-->[§53.2](#sec-53-2)<!--/ref-->で逆イデアルによる素イデアル一意分解（<!--ref:prime-ideal-factorization#thm-53-1|定理 {n}.1-->[定理 53.1](#thm-53-1)<!--/ref-->）と中国剰余定理（<!--ref:prime-ideal-factorization#prop-53-1|命題 {n}.1-->[命題 53.1](#prop-53-1)<!--/ref-->）を証明し、上の$6\\mathcal{O}_K$の$2$通りの分解が単一の素イデアル分解へ合流することを確かめる。最後に<!--ref:prime-ideal-factorization#sec-53-3|§{n}.3-->[§53.3](#sec-53-3)<!--/ref-->で絶対ノルムの乗法性と単項イデアル公式$\\mathrm{N}(\\alpha\\mathcal{O}_K) = \\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)\\rvert$（<!--ref:prime-ideal-factorization#thm-53-2|定理 {n}.2-->[定理 53.2](#thm-53-2)<!--/ref-->）を証明し、デデキントゼータ関数のオイラー積へつなぐ。

---

<a id="sec-53-1"></a>
## §53.1 元の分解の破綻とイデアル

::: prereq
### 準同型定理と素イデアル・極大イデアル・有限整域の体性 | <!--ref:polynomial-rings#def-32-2|第{n}章 §{n}.1 定義 {n}.2-->[第32章 §32.1 定義 32.2](./ch32-ideals-and-polynomial-rings.md#def-32-2)<!--/ref-->・<!--ref:polynomial-rings#prop-32-1|§{n}.2 命題 {n}.1-->[§32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-1|補題 {n}.1-->[補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref-->
イデアル、剰余環$R/I$、第一同型定理$R/\\ker\\varphi \\cong \\operatorname{Im}\\varphi$、素イデアルと極大イデアルの定義、$R/I$の整域性・体性との同値性、および有限整域の体性。

### 行列式トリックと最小多項式判定 | <!--ref:number-fields#lem-52-1|第{n}章 §{n}.1 補題 {n}.1-->[第52章 §52.1 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref-->
ある非零有限生成$\\mathbb{Z}$加群を保つ乗数による整性判定（行列式トリック）と$\\mathcal{O}_K \\cap \\mathbb{Q} = \\mathbb{Z}$。

### 単元判定・整基底と2次体の整数環 | <!--ref:number-fields#prop-52-1|第{n}章 §{n}.2 命題 {n}.1-->[第52章 §52.2 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->・<!--ref:number-fields#thm-52-1|§{n}.3 定理 {n}.1-->[§52.3 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->
整基底、$\\alpha \\in \\mathcal{O}_K^\\times \\iff \\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) = \\pm 1$、および$\\mathbb{Q}(\\sqrt{D})$の整数環。
:::

$\\mathbb{Z}$や体上の多項式環$\\mathbb{F}[T]$では既約元と素元が一致し、非零非単元は単元倍と順序を除いて一意に分解できた。一般の整数環$\\mathcal{O}_K$でもこの法則は成り立つだろうか。まず整域における基本語彙を定義しよう。

<a id="def-53-1"></a>
> **定義 53.1（整域の同伴・既約元・素元）**
> $R$を整域とし、$x, y \\in R$とする（$x \\mid y$は$y = xz$なる$z \\in R$の存在を意味する）。
>
> 1. **同伴**
>    $x = uy$となる単元$u \\in R^\\times$が存在するとき、$x$と$y$は**同伴**（associate）であるといい、$x \\sim y$と書く（単項イデアルの一致$xR = yR$と同値である。実際$xR = yR$なら、$x = y = 0$か、非零で$x = ry,\\ y = sx$から$x = rsx$を簡約して$rs = 1$を得る）。
> 2. **既約元**
>    $\\pi \\in R \\setminus (\\{0\\} \\cup R^\\times)$が、$\\pi = xy$（$x, y \\in R$）と分解されるならば必ず$x \\in R^\\times$または$y \\in R^\\times$となるとき、$\\pi$を$R$の**既約元**（irreducible element）という。
> 3. **素元**
>    $\\pi \\in R \\setminus (\\{0\\} \\cup R^\\times)$が、任意の$x, y \\in R$に対して$\\pi \\mid xy \\implies \\pi \\mid x \\text{ または } \\pi \\mid y$を満たすとき、$\\pi$を$R$の**素元**（prime element）という（単項イデアル$\\pi R$が$R$の素イデアルであることと同値）。

素元$\\pi$は常に既約元である。実際$\\pi = xy$なら素元性よりたとえば$\\pi \\mid x$（$x = \\pi z$）となり、$\\pi = \\pi zy$を簡約して$zy = 1$（$y \\in R^\\times$）を得る。しかし逆は$\\mathcal{O}_K$では一般に成り立たない。

実例として$D = -5 \\equiv 3 \\pmod 4$の$K = \\mathbb{Q}(\\sqrt{-5})$をとると、<!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (2)より$\\mathcal{O}_K = \\mathbb{Z}[\\sqrt{-5}]$（$\\Delta = -20$）、$\\mathrm{N}(a + b\\sqrt{-5}) = a^2 + 5b^2$であり、<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (1)から単元は$a^2 + 5b^2 = 1$すなわち$\\mathcal{O}_K^\\times = \\{1, -1\\}$に限られる。この環で整数$6$は

$$
6 = 2 \\cdot 3 = (1 + \\sqrt{-5})(1 - \\sqrt{-5})
$$

と分解され、各因子のノルムは$\\mathrm{N}(2) = 4$、$\\mathrm{N}(3) = 9$、$\\mathrm{N}(1 \\pm \\sqrt{-5}) = 6$である。ところが$\\lvert b\\rvert \\ge 1$なら$a^2 + 5b^2 \\ge 5$、$b = 0$なら$a^2 \\in \\{0, 1, 4, 9, \\dots\\}$ゆえ、**$\\mathbb{Z}[\\sqrt{-5}]$にはノルム$2$または$3$の元が存在しない**。

もし$2, 3, 1 + \\sqrt{-5}, 1 - \\sqrt{-5}$のいずれかが非単元$x, y$の積$\\pi = xy$に分解すれば、$\\mathrm{N}(x), \\mathrm{N}(y) \\ge 2$かつ$\\mathrm{N}(x)\\mathrm{N}(y) \\in \\{4, 6, 9\\}$からノルム$2$または$3$の元が必要になり矛盾する。よってこの$4$元はすべて既約元であり、単元が$\\pm 1$のみゆえ互いに非同伴である。とくに$2 \\mid (1 + \\sqrt{-5})(1 - \\sqrt{-5})$である一方$\\mathrm{N}(2) = 4 \\nmid 6 = \\mathrm{N}(1 \\pm \\sqrt{-5})$から$2 \\nmid (1 \\pm \\sqrt{-5})$となり、**$2$は既約元でありながら素元ではない**。

19世紀に円分整数に関して同様の破綻に直面した**エルンスト・クンマー**（Ernst Kummer）は一意分解を回復する「理想数」を導入し、**リヒャルト・デデキント**（Richard Dedekind）は1871年の『数論講義』第2版補遺X（[\`[IdealHist]\`](../references/bibliography.md#bib-idealhist)）でそれを環の部分集合である**イデアル**として定式化した。

実際$\\mathbb{Z}[\\sqrt{-5}]$でも$\\mathfrak{p}_2 := 2\\mathcal{O}_K + (1 + \\sqrt{-5})\\mathcal{O}_K$、$\\mathfrak{p}_3 := 3\\mathcal{O}_K + (1 + \\sqrt{-5})\\mathcal{O}_K$、$\\mathfrak{p}_3' := 3\\mathcal{O}_K + (1 - \\sqrt{-5})\\mathcal{O}_K$とおくと、

$$
\\begin{aligned}
2\\mathcal{O}_K &= \\mathfrak{p}_2^2, \\\\
3\\mathcal{O}_K &= \\mathfrak{p}_3\\mathfrak{p}_3', \\\\
(1 + \\sqrt{-5})\\mathcal{O}_K &= \\mathfrak{p}_2\\mathfrak{p}_3, \\\\
(1 - \\sqrt{-5})\\mathcal{O}_K &= \\mathfrak{p}_2\\mathfrak{p}_3'
\\end{aligned}
$$

となって$2$通りの分解がともに$6\\mathcal{O}_K = \\mathfrak{p}_2^2\\mathfrak{p}_3\\mathfrak{p}_3'$へ合流する（検算は<!--ex:prime-ideal-factorization#exr-53-1|問題 {n}.1-->[問題 53.1](../exercises/ex53.md#exr-53-1)<!--/ex-->）。この一意分解を一般の$\\mathcal{O}_K$で証明するため、イデアルの積、デデキント環、絶対ノルムを定義しよう。

<a id="def-53-2"></a>
> **定義 53.2（イデアルの積・デデキント環と絶対ノルム$\\mathrm{N}(\\mathfrak{a})$）**
> $R$を単位的可換環とし、$\\mathfrak{a}, \\mathfrak{b} \\subseteq R$を$R$のイデアルとする。
>
> 1. **イデアルの積・冪と互いに素**
>    積の有限和全体の集合
>
>    $$
>    \\mathfrak{a}\\mathfrak{b} := \\left\\{\\sum_{i=1}^m x_i y_i : m \\in \\mathbb{N},\\ x_i \\in \\mathfrak{a},\\ y_i \\in \\mathfrak{b}\\right\\}
>    $$
>
>    を**イデアルの積**（ideal product）という。これは$R$のイデアルをなし、結合律・交換律・和への分配律$\\mathfrak{a}(\\mathfrak{b} + \\mathfrak{c}) = \\mathfrak{a}\\mathfrak{b} + \\mathfrak{a}\\mathfrak{c}$および$\\mathfrak{a}\\mathfrak{b} \\subseteq \\mathfrak{a} \\cap \\mathfrak{b}$を満たす（単項イデアルでは$(\\alpha R)(\\beta R) = (\\alpha\\beta)R$）。冪を$\\mathfrak{a}^0 := R$、$\\mathfrak{a}^k := \\mathfrak{a}^{k-1}\\mathfrak{a}$（$k \\in \\mathbb{N}$）と定め、$\\mathfrak{a} + \\mathfrak{b} = R$のとき$\\mathfrak{a}$と$\\mathfrak{b}$は**互いに素**（coprime / comaximal）であるという。
> 2. **デデキント環**
>    体ではない整域$A$が次の$3$条件を満たすとき、$A$を**デデキント環**（Dedekind domain）という。
>    - **ネーター性**：$A$のすべてのイデアルは有限生成である。
>    - **整閉性**：分数体$F := \\operatorname{Frac}(A)$の元$x$が$f(X) \\in A[X]$のモニック多項式の根なら$x \\in A$である。
>    - **非零素イデアルの極大性**：$A$のすべての非零素イデアルは極大イデアルである。
> 3. **イデアルの絶対ノルム**
>    整数環$\\mathcal{O}_K$の非零イデアル$\\mathfrak{a}$に対し、剰余環$\\mathcal{O}_K/\\mathfrak{a}$の元の個数
>
>    $$
>    \\mathrm{N}(\\mathfrak{a}) := \\#(\\mathcal{O}_K / \\mathfrak{a})
>    $$
>
>    を$\\mathfrak{a}$の**絶対ノルム**（absolute norm）と定義する（直後の補題 53.1 で有限の正整数であることを示す）。

定義 53.2 (2)は**ジェームズ・S・ミルン**（James S. Milne）の講義録[\`[Milne20]\`](../references/bibliography.md#bib-milne20) Definition 3.3 とその直後の「体を除く」規約に沿っている。イデアルの積に積の有限和をとるのは、加法についての閉性を保つためである<!--mn:mn-53-1-->。

::: margin mn-53-1 | 積に有限和をとる理由 | 加法についての閉性を保つためである
単なる積の集合$\\{xy : x \\in \\mathfrak{a},\\ y \\in \\mathfrak{b}\\}$は和について閉じるとは限りません。有限和をとることでイデアルになり、たとえば$(\\alpha R + \\beta R)(\\gamma R + \\delta R) = \\alpha\\gamma R + \\alpha\\delta R + \\beta\\gamma R + \\beta\\delta R$のように生成元の積の和として計算できます。
:::

たとえば$R = \\mathbb{Z}[\\sqrt{-5}]$の$\\mathfrak{p}_2 = 2R + (1 + \\sqrt{-5})R$について$\\mathfrak{p}_2^2$を定義通りに計算しよう。生成元の積は$2 \\cdot 2 = 4$、$2(1 + \\sqrt{-5})$、$(1 + \\sqrt{-5})^2 = 2(-2 + \\sqrt{-5})$であり、どの有限和も$2R$に属するため$\\mathfrak{p}_2^2 \\subseteq 2R$となる。逆に、積の差による有限和$2 = 2(1 + \\sqrt{-5}) - 2 \\cdot 2 - (1 + \\sqrt{-5})^2 \\in \\mathfrak{p}_2^2$が成り立つから$2R \\subseteq \\mathfrak{p}_2^2$、すなわち$\\mathfrak{p}_2^2 = 2R$を得る（$-5 \\equiv 1 \\pmod 2$より$a + b\\sqrt{-5} \\mapsto (a + b) \\bmod 2$は$R \\to \\mathbb{F}_2$の全射環準同型で$\\mathfrak{p}_2$はその核に入る真イデアルであり、$2$は既約ゆえ$x, y \\in \\mathfrak{p}_2$の単なる積$xy$には$2$が含まれず、有限和をとることで初めて回収される）。

では、$\\mathfrak{p}_2$のように$1$つの元では生成されない素イデアルを、どうやってイデアルの式から「割り算で取り除く」のだろうか。まず有理整数環$\\mathbb{Z}$で$6 = 2 \\cdot 3$から素因子$2$を$1$つ取り除く操作をイデアルで見直すと、$6$の倍数全体$(6) = 6\\mathbb{Z}$は$2$の倍数全体$(2) = 2\\mathbb{Z}$の部分集合$6\\mathbb{Z} \\subsetneq 2\\mathbb{Z}$である。

ここで分母$2$を許して有理数体$\\mathbb{Q}$の中に$(2)^{-1} := \\frac{1}{2}\\mathbb{Z} = \\{\\frac{m}{2} : m \\in \\mathbb{Z}\\}$をとると、イデアルと同じく元の積の有限和で積を定めるとき、$(2a)(\\frac{b}{2}) = ab \\in \\mathbb{Z}$かつ$2 \\cdot \\frac{1}{2} = 1$より$2\\mathbb{Z} \\cdot \\frac{1}{2}\\mathbb{Z} = \\mathbb{Z}$となる。さらに$(6) = 6\\mathbb{Z}$へ$(2)^{-1} = \\frac{1}{2}\\mathbb{Z}$を掛ければ$6\\mathbb{Z} \\cdot \\frac{1}{2}\\mathbb{Z} = 3\\mathbb{Z} = (3)$となり、$6\\mathbb{Z} \\subsetneq 2\\mathbb{Z}$から$3\\mathbb{Z} \\subsetneq \\mathbb{Z}$が得られるとともに、素因子を$1$つ取り除いたのに倍数全体の集合としては$6\\mathbb{Z} \\subsetneq 3\\mathbb{Z}$と**真に大きくなる**。

一般の$R := \\mathcal{O}_K$でも同じように、分母を許すため分数体$K$の中で考え、各非零素イデアル$\\mathfrak{p}$に対して「$\\mathfrak{p}$のどの元を掛けても$R$へ戻る$K$の元全体」として$R$を真に含む**逆イデアル**$\\mathfrak{p}^{-1} \\subseteq K$を構成するのが素イデアル一意分解の鍵になる。ここで**$K$内の$R$-部分加群**とは、$R$の元を掛けても閉じる$K$の加法部分群をいう。$K$内の$R$-部分加群$M, N \\subseteq K$どうしの積も同様に積の有限和$MN := \\{\\sum_{i=1}^m x_i y_i : m \\in \\mathbb{N},\\ x_i \\in M,\\ y_i \\in N\\} \\subseteq K$と定める（これも$K$内の$R$-部分加群であり、結合律・交換律・分配律が成り立つ）。それでは$\\mathcal{O}_K$のデデキント性と逆イデアルの存在を証明しよう。

<a id="lem-53-1"></a>
> **補題 53.1（剰余環の有限性・$\\mathcal{O}_K$のデデキント性と素イデアルの逆イデアル）**
> $K$を拡大次数$n = [K : \\mathbb{Q}]$の代数体、$R := \\mathcal{O}_K$とする。
>
> 1. **非零イデアルの剰余環の有限性**
>    任意の非零イデアル$I \\subseteq R$に対し、ある正整数$m \\in I \\cap \\mathbb{N}$が存在して$mR \\subseteq I$が成り立ち、$R/I$は有限環（$1 \\le \\mathrm{N}(I) \\le m^n$）である。とくに$I$を含む$R$のイデアルは有限個しか存在しない。
> 2. **$\\mathcal{O}_K$のデデキント性とイデアルを保つ乗数**
>    $R = \\mathcal{O}_K$はデデキント環である。また任意の非零イデアル$I \\subseteq R$と$x \\in K$について、$xI \\subseteq I$ならば$x \\in R$である。
> 3. **非零素イデアルの逆イデアル**
>    任意の非零素イデアル$\\mathfrak{p} \\subsetneq R$に対して、
>
>    $$
>    \\mathfrak{p}^{-1} := \\{x \\in K : x\\mathfrak{p} \\subseteq R\\}
>    $$
>
>    は$K$内の$R$-部分加群をなし、$R \\subsetneq \\mathfrak{p}^{-1}$かつ$\\mathfrak{p}\\mathfrak{p}^{-1} = R$を満たす。

**証明.** **(1)**
非零元$\\alpha \\in I \\setminus \\{0\\}$を選ぶ。<!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (3)より$m_\\alpha(X) \\in \\mathbb{Z}[X]$であり、既約性と$\\alpha \\ne 0$（$X \\nmid m_\\alpha$）から定数項$c_0 \\in \\mathbb{Z} \\setminus \\{0\\}$を得る。$m_\\alpha(X) = X g(X) + c_0$（$g \\in \\mathbb{Z}[X]$）とおけば$m_\\alpha(\\alpha) = 0$より

$$
c_0 = -\\alpha\\,g(\\alpha) \\in \\alpha R \\subseteq I
$$

となるから、$m := \\lvert c_0\\rvert \\in I \\cap \\mathbb{N}$ととると$mR \\subseteq I$が従う。<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (3)の整基底$(\\omega_1, \\dots, \\omega_n)$を用いると、任意の元$\\sum_{j=1}^n x_j\\omega_j \\in R$は各$x_j$を$m$で割った余り$0 \\le r_j < m$をとって剰余環$R/mR$内で$\\sum_{j=1}^n r_j\\omega_j + mR$と一意に表され、$\\#(R/mR) = m^n$となる。全射準同型$R/mR \\twoheadrightarrow R/I$より$1 \\le \\mathrm{N}(I) \\le m^n < \\infty$であり、射影$\\pi_I\\colon R \\to R/I$に対し$I$を含むイデアル$J$は$J = \\pi_I^{-1}(\\pi_I(J))$で復元されるため高々$2^{\\#(R/I)}$個に限られる。

**(2)**
<!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (2)より$R$は整域で$\\operatorname{Frac}(R) = K$、また$\\frac{1}{2} \\notin R$ゆえ体ではない。以下、定義 53.2 (2)の$3$条件を示す。

- **ネーター性**
  任意のイデアル$I \\subseteq R$は<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (3)の自由アーベル群$R \\cong \\mathbb{Z}^n$の部分群であり、同証明内の部分群の事実から高々$n$個の元で$\\mathbb{Z}$上（したがって$R$上）生成される。
- **非零素イデアルの極大性**
  非零素イデアル$\\mathfrak{p} \\subsetneq R$に対し、<!--ref:polynomial-rings#lem-32-1|第{n}章 補題 {n}.1-->[第32章 補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref--> (1)と本補題(1)より$R/\\mathfrak{p}$は有限整域である。有限整域$R/\\mathfrak{p}$では任意の非零元$a$を掛ける写像$x \\mapsto ax$が簡約律より単射、したがって有限集合上の全射となって$ab = 1$なる逆元$b$を与えるから$R/\\mathfrak{p}$は体であり（同補題(4)）、再び同補題(2)より$\\mathfrak{p}$は極大イデアルである。
- **整閉性とイデアルを保つ乗数**
  $x \\in K$がモニック多項式$X^m + r_{m-1}X^{m-1} + \\cdots + r_0 \\in R[X]$（$m \\ge 1$）の根なら、整基底$(\\omega_1, \\dots, \\omega_n)$を用いて

  $$
  R[x] = \\sum_{l=0}^{m-1}\\sum_{j=1}^n \\mathbb{Z}\\,(\\omega_j x^l)
  $$

  と有限個の元の$\\mathbb{Z}$-一次結合で書け、$1 \\in R[x]$かつ$x R[x] \\subseteq R[x]$を満たすから<!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (1)より$x \\in R$を得る。同様に任意の非零イデアル$I \\subseteq R$はネーター性で見た通り有限個の元の$\\mathbb{Z}$-一次結合で書け$I \\ne \\{0\\}$ゆえ、$x \\in K$が$xI \\subseteq I$を満たせば<!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (1)より$x \\in R$となる。

**(3)**
$\\mathfrak{p} \\subseteq R$はイデアルゆえ$1 \\in R \\subseteq \\mathfrak{p}^{-1}$であり、$x, y \\in \\mathfrak{p}^{-1},\\ r \\in R$なら$(x - ry)\\mathfrak{p} \\subseteq R$より$x - ry \\in \\mathfrak{p}^{-1}$となるから、$\\mathfrak{p}^{-1}$は$K$内の$R$-部分加群をなす。

$R \\subsetneq \\mathfrak{p}^{-1}$を示すため、非零元$a \\in \\mathfrak{p} \\setminus \\{0\\}$をとる。証明の転換点は、$aR$がある有限個の非零素イデアルの積を**内部に含む**こと（$\\mathfrak{q}_1 \\cdots \\mathfrak{q}_t \\subseteq aR$；$t = 0$の空積は$R$とする）を極大反例からの背理法で示し、その最小個数$t$の積から$R$の外へ飛び出す元$x \\in \\mathfrak{p}^{-1} \\setminus R$を取り出すところにある。

仮に「$aR$を含む$R$のイデアルのうち、どのような非零素イデアルの積も含まないもの」の族$\\mathcal{F}$が空でないとすれば、(1)より$aR$を含むイデアルは有限個しかないため包含関係に関し極大な$J \\in \\mathcal{F}$を選べる。$R$は空積$R$を含むので$J \\subsetneq R$であり、また非零イデアル$J$（$a \\in J$）が素イデアルなら自身を含んで矛盾するため$J$は素イデアルではない。よって$u, v \\in R \\setminus J$で$uv \\in J$なる元が存在し、$J$の極大性から$J + uR$はある非零素イデアルの積$P_1$を、$J + vR$は同様に$P_2$を含む。すると

$$
P_1 P_2 \\subseteq (J + uR)(J + vR) \\subseteq J + uvR = J
$$

となり$J \\in \\mathcal{F}$に矛盾する。よって$aR$は非零素イデアルの積を含む。

そこで$\\mathfrak{q}_1 \\cdots \\mathfrak{q}_t \\subseteq aR$なる非零素イデアルの積のうち因子数$t$が最小のものをとる。$aR \\subseteq \\mathfrak{p} \\subsetneq R$ゆえ$t \\ge 1$であり、$\\mathfrak{q}_1 \\cdots \\mathfrak{q}_t \\subseteq aR \\subseteq \\mathfrak{p}$と$\\mathfrak{p}$の素イデアル性からある因子$\\mathfrak{q}_{i_0} \\subseteq \\mathfrak{p}$が存在する（全因子で$\\mathfrak{q}_i \\not\\subseteq \\mathfrak{p}$なら$y_i \\in \\mathfrak{q}_i \\setminus \\mathfrak{p}$の積$y_1 \\cdots y_t \\in \\mathfrak{p}$となり反する）。

(2)より$\\mathfrak{q}_{i_0}$は極大イデアルゆえ$\\mathfrak{q}_{i_0} = \\mathfrak{p}$である。並べ替えて$\\mathfrak{q}_1 = \\mathfrak{p}$、残りの積を$B := \\mathfrak{q}_2 \\cdots \\mathfrak{q}_t$（$t = 1$なら$R$）とおくと、$\\mathfrak{p}B \\subseteq aR$であり、$t$の最小性から$B \\not\\subseteq aR$となる。

したがって$b \\in B \\setminus aR$を選び$x := b/a \\in K$とおくと、$x \\notin R$の一方

$$
b\\mathfrak{p} \\subseteq \\mathfrak{p}B \\subseteq aR
$$

を$a$で割って$x\\mathfrak{p} \\subseteq R$、すなわち$x \\in \\mathfrak{p}^{-1} \\setminus R$を得る。たとえば$R = \\mathbb{Z}[\\sqrt{-5}]$の$\\mathfrak{p}_2 = 2R + (1 + \\sqrt{-5})R$と$a = 2$では、$x := \\frac{1 + \\sqrt{-5}}{2} \\notin R$に対して$2x = 1 + \\sqrt{-5} \\in R$かつ$(1 + \\sqrt{-5})x = -2 + \\sqrt{-5} \\in R$ゆえ$x\\mathfrak{p}_2 \\subseteq R$を満たす。

最後に$\\mathfrak{p}\\mathfrak{p}^{-1}$は$R$のイデアルであり、$1 \\in \\mathfrak{p}^{-1}$より$\\mathfrak{p} \\subseteq \\mathfrak{p}\\mathfrak{p}^{-1} \\subseteq R$となる。(2)の$\\mathfrak{p}$の極大性より$\\mathfrak{p}\\mathfrak{p}^{-1}$は$\\mathfrak{p}$か$R$に等しいが、もし$\\mathfrak{p}\\mathfrak{p}^{-1} = \\mathfrak{p}$なら上の$x \\in \\mathfrak{p}^{-1} \\setminus R$が$x\\mathfrak{p} \\subseteq \\mathfrak{p}$を満たして(2)に反する。ゆえに$\\mathfrak{p}\\mathfrak{p}^{-1} = R$である。$\\blacksquare$

---

<a id="sec-53-2"></a>
## §53.2 素イデアル一意分解と中国剰余定理

::: prereq
### 素イデアル・極大イデアルと環の準同型定理 | <!--ref:polynomial-rings#def-32-2|第{n}章 §{n}.1 定義 {n}.2-->[第32章 §32.1 定義 32.2](./ch32-ideals-and-polynomial-rings.md#def-32-2)<!--/ref-->・<!--ref:polynomial-rings#prop-32-1|§{n}.2 命題 {n}.1-->[§32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->
素イデアルと極大イデアルの定義、および環の第一同型定理$R/\\ker\\varphi \\cong \\operatorname{Im}\\varphi$。

### イデアルの積・デデキント性と逆イデアル | <!--ref:prime-ideal-factorization#def-53-2|§{n}.1 定義 {n}.2-->[§53.1 定義 53.2](#def-53-2)<!--/ref-->・<!--ref:prime-ideal-factorization#lem-53-1|補題 {n}.1-->[補題 53.1](#lem-53-1)<!--/ref-->
イデアルの積と冪・互いに素、$I$を含むイデアルの有限性、非零素イデアルの極大性、および逆イデアル$\\mathfrak{p}^{-1}$。
:::

<!--ref:prime-ideal-factorization#sec-53-1|§{n}.1-->[§53.1](#sec-53-1)<!--/ref-->では、$\\mathbb{Z}$で$6\\mathbb{Z} \\subsetneq 2\\mathbb{Z}$の両辺に$(2)^{-1} = \\frac{1}{2}\\mathbb{Z}$を掛けると$3\\mathbb{Z} \\subsetneq \\mathbb{Z}$となり、素因子が$1$つ外れて元の$6\\mathbb{Z}$より大きなイデアル$3\\mathbb{Z}$へ移ることを見本に、各非零素イデアル$\\mathfrak{p}$に対して体$K$内の逆イデアル$\\mathfrak{p}^{-1} \\supsetneq \\mathcal{O}_K$（$\\mathfrak{p}\\mathfrak{p}^{-1} = \\mathcal{O}_K$）を構成した（<!--ref:prime-ideal-factorization#lem-53-1|補題 {n}.1-->[補題 53.1](#lem-53-1)<!--/ref--> (3)）。

すると一般の非零真イデアル$\\mathfrak{a} \\subsetneq \\mathcal{O}_K$に対しても、$\\mathfrak{a}$を含む素イデアル$\\mathfrak{p}$を$1$つ選んで$\\mathfrak{p}^{-1}$を掛ければ$\\mathfrak{a} \\subsetneq \\mathfrak{p}^{-1}\\mathfrak{a} \\subseteq \\mathcal{O}_K$と集合が真に大きくなり、$\\mathfrak{a}$を含む$\\mathcal{O}_K$のイデアルは有限個しかない（同補題(1)）から有限回で必ず$\\mathcal{O}_K$へ到達して素イデアル分解が得られるし、$2$通りの分解の両辺に$\\mathfrak{p}_1^{-1}$を掛ければ素因子を$1$つずつ消去して一意性も示せる。さらに分解$\\mathfrak{a} = \\prod_{i=1}^s \\mathfrak{p}_i^{e_i}$を得たあと、剰余環$\\mathcal{O}_K/\\mathfrak{a}$を素イデアル冪ごとの剰余環$\\mathcal{O}_K/\\mathfrak{p}_i^{e_i}$へ切り分けられれば、次章で合同式を素イデアルごとに調べられるようになる。

本節ではこの方針で$\\mathcal{O}_K$における素イデアル一意分解を証明し、あわせて互いに素なイデアルに対する中国剰余定理と、素イデアルの極大性から従う冪の互いの素性を確立する。なおミルンの講義録[\`[Milne20]\`](../references/bibliography.md#bib-milne20)では数体の整数環のデデキント性が Theorem 3.29、一般のデデキント環での素イデアル一意分解が Theorem 3.7 で扱われており、ここでは$\\mathcal{O}_K$に対して直接証明を与える。

<a id="thm-53-1"></a>
> **定理 53.1（整数環の素イデアル一意分解と逆イデアル）**
> $K$を代数体、$\\mathcal{O}_K$をその整数環とする。
>
> 1. **素イデアル分解の存在と一意性**
>    $\\mathcal{O}_K$の任意の非零真イデアル$\\mathfrak{a}$（$(0) \\ne \\mathfrak{a} \\subsetneq \\mathcal{O}_K$）は、有限個の非零素イデアル$\\mathfrak{p}_1, \\dots, \\mathfrak{p}_r$の積
>
>    $$
>    \\mathfrak{a} = \\mathfrak{p}_1 \\mathfrak{p}_2 \\cdots \\mathfrak{p}_r
>    $$
>
>    として表され、この分解は因子の順序を除いて**ただ$1$通り**である。同じ因子をまとめれば相異なる非零素イデアル$\\mathfrak{p}_1, \\dots, \\mathfrak{p}_s$と$e_1, \\dots, e_s \\in \\mathbb{N}$が一意に定まり$\\mathfrak{a} = \\prod_{i=1}^s \\mathfrak{p}_i^{e_i}$と書ける（$\\mathcal{O}_K$は空積と規約する）。
> 2. **非零イデアルの逆イデアルと包含・整除の同値性**
>    非零イデアル$I = \\prod_{i=1}^r \\mathfrak{p}_i \\subseteq \\mathcal{O}_K$（$r = 0$の$I = \\mathcal{O}_K$では$I^{-1} := \\mathcal{O}_K$）に対して$I^{-1} := \\prod_{i=1}^r \\mathfrak{p}_i^{-1}$は$K$内の$\\mathcal{O}_K$-部分加群として因子の順序に依らず定まり、$I I^{-1} = \\mathcal{O}_K$を満たす。また非零イデアル$I, J \\subseteq \\mathcal{O}_K$について「$J \\subseteq I \\iff$ ある$\\mathcal{O}_K$のイデアル$H \\subseteq \\mathcal{O}_K$で$J = IH$（このとき$H = I^{-1}J$）」が成り立つ。

**証明.** 記号を簡潔にするため$R := \\mathcal{O}_K$とおく。

**(1) 分解の存在.**
$I = R$は$0$個の空積である。非零真イデアル$(0) \\ne I \\subsetneq R$をとる。<!--ref:prime-ideal-factorization#lem-53-1|補題 {n}.1-->[補題 53.1](#lem-53-1)<!--/ref--> (1)より$I$を含む$R$の真イデアル全体は非空の有限集合ゆえ、包含関係について極大な真イデアル$\\mathfrak{p}$（$I \\subseteq \\mathfrak{p} \\subsetneq R$、したがって非零素イデアル）を選べる。ここで同補題(3)の逆イデアル$\\mathfrak{p}^{-1}$を掛けて$I$を真に大きいイデアルへ押し上げ、有限個の真上昇列で分解を終える。

同補題(3)の逆イデアル$\\mathfrak{p}^{-1}$を用いると、$1 \\in \\mathfrak{p}^{-1}$かつ$I \\subseteq \\mathfrak{p}$より

$$
I \\subseteq \\mathfrak{p}^{-1} I \\subseteq \\mathfrak{p}^{-1}\\mathfrak{p} = R
$$

となり、$I_1 := \\mathfrak{p}^{-1}I$は$R$のイデアルである。もし$I = \\mathfrak{p}^{-1}I$なら補題 53.1 (3)で得た$x \\in \\mathfrak{p}^{-1} \\setminus R$が$xI \\subseteq I$を満たし同補題(2)に反する。よって真の包含$I \\subsetneq I_1 \\subseteq R$と等式$\\mathfrak{p}I_1 = (\\mathfrak{p}\\mathfrak{p}^{-1})I = I$を得る。

$I_1 \\subsetneq R$なら同じ操作を繰り返して上昇列$I \\subsetneq I_1 \\subsetneq I_2 \\subsetneq \\cdots \\subseteq R$を作る。補題 53.1 (1)より$I$を含む$R$のイデアルは有限個ゆえ有限回$r \\ge 1$で$I_r = R$となり、$I_{k-1} = \\mathfrak{p}_k I_k$を辿って$I = \\mathfrak{p}_1 \\cdots \\mathfrak{p}_r$を得る。

**分解の一意性.**
非零素イデアルの積として$2$通りに

$$
\\mathfrak{p}_1 \\cdots \\mathfrak{p}_r = \\mathfrak{q}_1 \\cdots \\mathfrak{q}_s
$$

（$r, s \\in \\mathbb{Z}_{\\ge 0}$）と書けたとし、$r$の帰納法で示す。$r = 0$なら左辺$= R$であり、もし$s \\ge 1$なら右辺$\\subseteq \\mathfrak{q}_1 \\subsetneq R$で矛盾するため$s = 0$に限る。

$r \\ge 1$とし$r - 1$個で一意性を仮定する。左辺$\\subseteq \\mathfrak{p}_1 \\subsetneq R$より$s \\ge 1$であり、$\\mathfrak{q}_1 \\cdots \\mathfrak{q}_s \\subseteq \\mathfrak{p}_1$と$\\mathfrak{p}_1$の素イデアル性からある$j$で$\\mathfrak{q}_j \\subseteq \\mathfrak{p}_1$となる。補題 53.1 (2)より$\\mathfrak{q}_j$は極大イデアルゆえ$\\mathfrak{q}_j = \\mathfrak{p}_1$である。並べ替えて$\\mathfrak{q}_1 = \\mathfrak{p}_1$とし、両辺に$\\mathfrak{p}_1^{-1}$を掛けると$\\mathfrak{p}_1^{-1}\\mathfrak{p}_1 = R$より

$$
\\mathfrak{p}_2 \\cdots \\mathfrak{p}_r = \\mathfrak{q}_2 \\cdots \\mathfrak{q}_s
$$

と消去され、帰納法の仮定から順序を除いた一致が従う。

**(2)**
(1)の一意性より非零イデアル$I = \\prod_{i=1}^r \\mathfrak{p}_i$（$I = R$なら$R^{-1} := R$）の素因子は順序を除いて一意に定まり、$K$内の$R$-部分加群$I^{-1} := \\prod_{i=1}^r \\mathfrak{p}_i^{-1}$は$I I^{-1} = \\prod_{i=1}^r (\\mathfrak{p}_i\\mathfrak{p}_i^{-1}) = R$を満たす。また非零イデアル$I, J \\subseteq R$で$J = IH$（$H \\subseteq R$）なら$J \\subseteq IR = I$、逆に$J \\subseteq I$なら$H := I^{-1}J \\subseteq I^{-1}I = R$が$R$のイデアルをなして$IH = J$となる（$I$を掛けて戻せるため消去や真の包含が保たれる）。$\\blacksquare$

素イデアル冪への分解を剰余環の直積分解へ移すため、次章以降の分解法則の基礎となる**中国剰余定理**もここで確立しておこう。

<a id="prop-53-1"></a>
> **命題 53.1（中国剰余定理と相異なる素イデアルの冪の互いの素性）**
>
> 1. **中国剰余定理**
>    単位的可換環$R$のイデアル$\\mathfrak{a}_1, \\dots, \\mathfrak{a}_s$（$s \\in \\mathbb{N}$）が対ごとに互いに素（$i \\ne j$で$\\mathfrak{a}_i + \\mathfrak{a}_j = R$）ならば、環準同型$\\Phi\\colon R \\to \\prod_{i=1}^s (R/\\mathfrak{a}_i)$（$\\Phi(x) := (x + \\mathfrak{a}_1, \\dots, x + \\mathfrak{a}_s)$）は全射で核が$\\ker\\Phi = \\bigcap_{i=1}^s \\mathfrak{a}_i = \\mathfrak{a}_1 \\cdots \\mathfrak{a}_s$に一致し、環同型
>
>    $$
>    R / (\\mathfrak{a}_1 \\cdots \\mathfrak{a}_s) \\cong \\prod_{i=1}^s (R/\\mathfrak{a}_i)
>    $$
>
>    が成り立つ。
> 2. **相異なる素イデアルの冪の互いの素性**
>    代数体$K$の整数環$\\mathcal{O}_K$において、相異なる非零素イデアル$\\mathfrak{p} \\ne \\mathfrak{q}$と任意の$e, f \\in \\mathbb{N}$に対して$\\mathfrak{p}^e + \\mathfrak{q}^f = \\mathcal{O}_K$が成り立つ。とくに非零真イデアル$\\mathfrak{a} = \\prod_{i=1}^s \\mathfrak{p}_i^{e_i}$（$\\mathfrak{p}_1, \\dots, \\mathfrak{p}_s$は相異なる非零素イデアル、$e_i \\in \\mathbb{N}$）に対して環同型
>
>    $$
>    \\mathcal{O}_K / \\mathfrak{a} \\cong \\prod_{i=1}^s (\\mathcal{O}_K / \\mathfrak{p}_i^{e_i})
>    $$
>
>    が成り立つ。

**証明.** **(1)**
各$i$ごとに$j \\ne i$に対して$u_j + v_j = 1$（$u_j \\in \\mathfrak{a}_i,\\ v_j \\in \\mathfrak{a}_j$）を選べば、$w_i := \\prod_{j \\ne i} v_j \\in \\prod_{j \\ne i}\\mathfrak{a}_j$（$s = 1$なら空積$1$）は$1 - w_i = 1 - \\prod_{j \\ne i}(1 - u_j) \\in \\mathfrak{a}_i$（すなわち$w_i \\equiv 1 \\pmod{\\mathfrak{a}_i}$）を満たすため、$x := \\sum_{i=1}^s r_i w_i$が任意の$(r_1 + \\mathfrak{a}_1, \\dots, r_s + \\mathfrak{a}_s)$の逆像を与える。

次に核については、まず$s = 2$で$u + v = 1$（$u \\in \\mathfrak{a}_1,\\ v \\in \\mathfrak{a}_2$）なら任意の$x \\in \\mathfrak{a}_1 \\cap \\mathfrak{a}_2$が$x = ux + xv \\in \\mathfrak{a}_1\\mathfrak{a}_2$を満たすため$\\mathfrak{a}_1 \\cap \\mathfrak{a}_2 = \\mathfrak{a}_1\\mathfrak{a}_2$となる。さらに全射性で構成した元$w_k$（前$k - 1$個だけから作る積）は$1 = (1 - w_k) + w_k \\in \\mathfrak{a}_k + \\mathfrak{a}_1 \\cdots \\mathfrak{a}_{k-1}$を同時に示すから、$k$に関する帰納法により$\\ker\\Phi = \\bigcap_{i=1}^s \\mathfrak{a}_i = \\mathfrak{a}_1 \\cdots \\mathfrak{a}_s$が成り立つ。したがって<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)より環同型$R / (\\mathfrak{a}_1 \\cdots \\mathfrak{a}_s) \\cong \\prod_{i=1}^s (R/\\mathfrak{a}_i)$を得る。

**(2)**
整数環$\\mathcal{O}_K$の相異なる非零素イデアル$\\mathfrak{p} \\ne \\mathfrak{q}$に対し、<!--ref:prime-ideal-factorization#lem-53-1|補題 {n}.1-->[補題 53.1](#lem-53-1)<!--/ref--> (2)の極大性から$\\mathfrak{q} \\not\\subseteq \\mathfrak{p}$ゆえ$\\mathfrak{p} \\subsetneq \\mathfrak{p} + \\mathfrak{q} \\subseteq \\mathcal{O}_K$となって$\\mathfrak{p} + \\mathfrak{q} = \\mathcal{O}_K$である。$x + y = 1$（$x \\in \\mathfrak{p},\\ y \\in \\mathfrak{q}$）をとれば任意の$e, f \\in \\mathbb{N}$に対して二項展開

$$
1 = (x + y)^{e + f - 1} = \\sum_{k=0}^{e + f - 1} \\binom{e + f - 1}{k} x^{e + f - 1 - k} y^k
$$

において$k \\le f - 1$の項は$x^e \\in \\mathfrak{p}^e$、$k \\ge f$の項は$y^f \\in \\mathfrak{q}^f$を含むから$\\mathfrak{p}^e + \\mathfrak{q}^f = \\mathcal{O}_K$が従う。よって$\\mathfrak{a} = \\prod_{i=1}^s \\mathfrak{p}_i^{e_i}$の因子$\\mathfrak{p}_i^{e_i}$は対ごとに互いに素であり、(1)を適用して$\\mathcal{O}_K / \\mathfrak{a} \\cong \\prod_{i=1}^s (\\mathcal{O}_K / \\mathfrak{p}_i^{e_i})$を得る。$\\blacksquare$

ここで冒頭の$K = \\mathbb{Q}(\\sqrt{-5})$（$\\mathcal{O}_K = \\mathbb{Z}[\\sqrt{-5}]$）へ戻り、定理 53.1 と命題 53.1 を具体的なイデアル分解で確かめよう。まず$-5 \\equiv 1 \\pmod 2$および$-5 \\equiv 1 \\pmod 3$より、$\\sqrt{-5}$を順に$1 \\bmod 2,\\ -1 \\bmod 3,\\ +1 \\bmod 3$へ送る写像は$\\mathcal{O}_K$から体$\\mathbb{F}_2, \\mathbb{F}_3, \\mathbb{F}_3$への全射環準同型を定め、$\\mathfrak{p}_2, \\mathfrak{p}_3, \\mathfrak{p}_3'$はそれぞれの核に一致する極大イデアルであり、$2 \\in \\mathfrak{p}_2 \\setminus (\\mathfrak{p}_3 \\cup \\mathfrak{p}_3')$かつ$1 + \\sqrt{-5} \\in \\mathfrak{p}_3 \\setminus \\mathfrak{p}_3'$ゆえ互いに相異なる素イデアルである（詳細は<!--ex:prime-ideal-factorization#exr-53-1|問題 {n}.1-->[問題 53.1](../exercises/ex53.md#exr-53-1)<!--/ex--> (1)）。また共役$\\sigma(a + b\\sqrt{-5}) = a - b\\sqrt{-5}$について$1 - \\sqrt{-5} = 2 - (1 + \\sqrt{-5}) \\in \\mathfrak{p}_2$より$\\mathfrak{p}_2$は共役で不変であり、$\\sigma(\\mathfrak{p}_3) = \\mathfrak{p}_3'$を満たす。<!--ref:prime-ideal-factorization#sec-53-1|§{n}.1-->[§53.1](#sec-53-1)<!--/ref-->で見た$2\\mathcal{O}_K = \\mathfrak{p}_2^2$に加えて、$3\\mathcal{O}_K = \\mathfrak{p}_3\\mathfrak{p}_3'$（生成元の積$9,\\ 3(1\\pm\\sqrt{-5}),\\ 6$がすべて$3$の倍数であり、かつ$3 = 9 - (1 + \\sqrt{-5})(1 - \\sqrt{-5}) \\in \\mathfrak{p}_3\\mathfrak{p}_3'$）と$(1 + \\sqrt{-5})\\mathcal{O}_K = \\mathfrak{p}_2\\mathfrak{p}_3$（生成元の積$6,\\ 2(1+\\sqrt{-5}),\\ 3(1+\\sqrt{-5}),\\ (1+\\sqrt{-5})^2$がすべて$1 + \\sqrt{-5}$の倍数で、かつ$1 + \\sqrt{-5} = (3 - 2)(1 + \\sqrt{-5}) \\in \\mathfrak{p}_2\\mathfrak{p}_3$、共役を送って$(1 - \\sqrt{-5})\\mathcal{O}_K = \\mathfrak{p}_2\\mathfrak{p}_3'$）が成り立つ。したがって$6$の$2$通りの分解は、イデアルとして

$$
(2\\mathcal{O}_K)(3\\mathcal{O}_K)
= \\mathfrak{p}_2^2\\mathfrak{p}_3\\mathfrak{p}_3'
= \\bigl((1 + \\sqrt{-5})\\mathcal{O}_K\\bigr)\\bigl((1 - \\sqrt{-5})\\mathcal{O}_K\\bigr)
$$

へ合流し、命題 53.1 (2)から剰余環も$\\mathcal{O}_K/6\\mathcal{O}_K \\cong (\\mathcal{O}_K/\\mathfrak{p}_2^2) \\times (\\mathcal{O}_K/\\mathfrak{p}_3) \\times (\\mathcal{O}_K/\\mathfrak{p}_3')$へ切り分けられる（なお補題 53.1 の整閉性を外した部分環$\\mathbb{Z}[\\sqrt{-3}]$で素イデアル分解が破綻する反例は<!--ex:prime-ideal-factorization#exr-53-2|問題 {n}.2-->[問題 53.2](../exercises/ex53.md#exr-53-2)<!--/ex-->で確かめる）。

---

<a id="sec-53-3"></a>
## §53.3 絶対ノルムの乗法性と単項イデアルのノルム

::: prereq
### 環の準同型定理と極大イデアル | <!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-1|§{n}.2 補題 {n}.1-->[§32.2 補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref-->
環の第一同型定理、および剰余環の体性と極大イデアルの同値性。

### 有限アーベル群のラグランジュの定理 | <!--ref:dirichlet-characters#lem-44-1|第{n}章 §{n}.1 補題 {n}.1-->[第44章 §44.1 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref-->
有限群の剰余類分割と部分群の位数公式。

### 元のノルム・表現行列と整基底 | <!--ref:number-fields#def-52-2|第{n}章 §{n}.2 定義 {n}.2-->[第52章 §52.2 定義 52.2](./ch52-number-fields-and-inert-primes.md#def-52-2)<!--/ref-->・<!--ref:number-fields#prop-52-1|命題 {n}.1-->[命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->・<!--ref:number-fields#thm-52-1|§{n}.3 定理 {n}.1-->[§52.3 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->
左乗法の表現行列、元の体ノルムと単元判定、整基底の存在、および$2$次体の整数環。

### 絶対ノルム・素イデアル一意分解と逆イデアル | <!--ref:prime-ideal-factorization#def-53-2|§{n}.1 定義 {n}.2-->[§53.1 定義 53.2](#def-53-2)<!--/ref-->・<!--ref:prime-ideal-factorization#lem-53-1|補題 {n}.1-->[補題 53.1](#lem-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-1|§{n}.2 定理 {n}.1-->[§53.2 定理 53.1](#thm-53-1)<!--/ref-->
絶対ノルム$\\mathrm{N}(\\mathfrak{a})$と剰余環の有限性、素イデアル一意分解、および非零イデアルの逆イデアル$I^{-1}$と消去法則。
:::

<!--ref:prime-ideal-factorization#sec-53-2|§{n}.2-->[§53.2](#sec-53-2)<!--/ref-->の<!--ref:prime-ideal-factorization#thm-53-1|定理 {n}.1-->[定理 53.1](#thm-53-1)<!--/ref-->によって素イデアルへの一意分解が得られ、オイラー積を組む第$1$条件は整った。しかしイデアルの大きさ$\\mathrm{N}(\\mathfrak{a}) = \\#(\\mathcal{O}_K/\\mathfrak{a})$をディリクレ級数$\\sum \\mathrm{N}(\\mathfrak{a})^{-s}$へ載せて具体的に計算するには、まだ$2$つの問題が残っている。第$1$に、互いに素なイデアルどうしの積なら<!--ref:prime-ideal-factorization#prop-53-1|命題 {n}.1-->[命題 53.1](#prop-53-1)<!--/ref--> (1)の直積同型から要素数の積がすぐ分かるものの、$\\mathfrak{p}_2 \\cdot \\mathfrak{p}_2 = \\mathfrak{p}_2^2$のように同じ素イデアルを掛ける段では中国剰余定理が使えず、一般の積で$\\mathrm{N}(\\mathfrak{a}\\mathfrak{b}) = \\mathrm{N}(\\mathfrak{a})\\mathrm{N}(\\mathfrak{b})$が成り立つかは自明でない。第$2$に、単項イデアル$\\alpha\\mathcal{O}_K$の剰余類の個数$\\mathrm{N}(\\alpha\\mathcal{O}_K)$が、<!--ch:number-fields-->[第52章](./ch52-number-fields-and-inert-primes.md)<!--/ch-->で左乗法の行列式として定義した元の体ノルム$\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)$の絶対値と一致することもまだ示していない。

本節では、逆イデアル$I^{-1}$を用いて商加群$I/I\\mathfrak{p}$と剰余体$\\mathcal{O}_K/\\mathfrak{p}$の加法群同型を構成しラグランジュの定理へ帰着させることで一般の乗法性を示し、続いて整基底上の表現行列$M_\\alpha \\in M_n(\\mathbb{Z})$をユークリッド互除法による整数行基本変形で上三角化して$\\mathrm{N}(\\alpha\\mathcal{O}_K) = \\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)\\rvert$を証明する。なお一般のデデキント環では非零イデアルによる剰余環が有限とは限らないが、数体の整数環$\\mathcal{O}_K$におけるイデアルノルムの乗法性はミルンの講義録[\`[Milne20]\`](../references/bibliography.md#bib-milne20) Proposition 4.2(a) で扱われている。

<a id="thm-53-2"></a>
> **定理 53.2（絶対ノルムの有限性・乗法性と単項イデアルのノルム公式）**
> $K$を拡大次数$n = [K : \\mathbb{Q}]$の代数体、$\\mathcal{O}_K$をその整数環とする。
>
> 1. **絶対ノルムの有限性と乗法性**
>    任意の非零イデアル$\\mathfrak{a} \\subseteq \\mathcal{O}_K$に対し$\\mathrm{N}(\\mathfrak{a}) \\in \\mathbb{N}$であり（$\\mathrm{N}(\\mathcal{O}_K) = 1$、真イデアルで$\\mathrm{N}(\\mathfrak{a}) \\ge 2$、非零素イデアル$\\mathfrak{p}$では$\\mathcal{O}_K/\\mathfrak{p}$は位数$\\mathrm{N}(\\mathfrak{p})$の有限体）、任意の非零イデアル$\\mathfrak{a}, \\mathfrak{b} \\subseteq \\mathcal{O}_K$に対して
>
>    $$
>    \\mathrm{N}(\\mathfrak{a}\\mathfrak{b}) = \\mathrm{N}(\\mathfrak{a})\\,\\mathrm{N}(\\mathfrak{b})
>    $$
>
>    が成り立つ。
> 2. **単項イデアル（主イデアル）の絶対ノルム**
>    任意の非零元$\\alpha \\in \\mathcal{O}_K \\setminus \\{0\\}$に対して
>
>    $$
>    \\mathrm{N}(\\alpha\\mathcal{O}_K) = \\bigl\\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)\\bigr\\rvert
>    $$
>
>    が成り立つ。とくに非零有理整数$m \\in \\mathbb{Z} \\setminus \\{0\\}$に対しては$\\mathrm{N}(m\\mathcal{O}_K) = \\lvert m\\rvert^n$である。

**証明.** 記号を簡潔にするため$R := \\mathcal{O}_K$とおく。

**(1)**
<!--ref:prime-ideal-factorization#lem-53-1|補題 {n}.1-->[補題 53.1](#lem-53-1)<!--/ref--> (1), (2)より$\\mathrm{N}(\\mathfrak{a}) \\in \\mathbb{N}$、$\\mathrm{N}(R) = 1$、$\\mathfrak{a} \\subsetneq R$で$\\mathrm{N}(\\mathfrak{a}) \\ge 2$、非零素イデアル$\\mathfrak{p}$で$R/\\mathfrak{p}$は有限体である。

一般の$\\mathrm{N}(\\mathfrak{a}\\mathfrak{b}) = \\mathrm{N}(\\mathfrak{a})\\mathrm{N}(\\mathfrak{b})$を示す要点は、非零イデアル$I \\subseteq R$と非零素イデアル$\\mathfrak{p} \\subsetneq R$に対して商加群$I/I\\mathfrak{p}$を体$R/\\mathfrak{p}$と加法群として同型に結び、ラグランジュの定理へ帰着させることである。<!--ref:prime-ideal-factorization#thm-53-1|定理 {n}.1-->[定理 53.1](#thm-53-1)<!--/ref--> (2)の消去法則から$I\\mathfrak{p} \\subsetneq I$ゆえ元$z \\in I \\setminus I\\mathfrak{p}$をとれる。すると

$$
I\\mathfrak{p} \\subsetneq zR + I\\mathfrak{p} \\subseteq I
$$

の両辺に$I^{-1}$を掛けて$\\mathfrak{p} \\subsetneq I^{-1}(zR + I\\mathfrak{p}) \\subseteq R$となり、$\\mathfrak{p}$の極大性から$I^{-1}(zR + I\\mathfrak{p}) = R$、すなわち

$$
zR + I\\mathfrak{p} = I
$$

を得る。

加法群準同型$\\varphi\\colon R \\to I/I\\mathfrak{p}$（$\\varphi(t) := tz + I\\mathfrak{p}$）は$I = zR + I\\mathfrak{p}$より全射である。また$\\ker\\varphi = \\{t \\in R : tz \\in I\\mathfrak{p}\\}$は$R$のイデアルで$\\mathfrak{p} \\subseteq \\ker\\varphi$（$\\mathfrak{p}z \\subseteq I\\mathfrak{p}$）かつ$1 \\notin \\ker\\varphi$（$z \\notin I\\mathfrak{p}$）ゆえ、$\\mathfrak{p}$の極大性より$\\ker\\varphi = \\mathfrak{p}$となり加法群同型$R/\\mathfrak{p} \\cong I/I\\mathfrak{p}$を得る。有限群$R/I\\mathfrak{p}$の部分群$I/I\\mathfrak{p}$について$(R/I\\mathfrak{p})/(I/I\\mathfrak{p}) \\cong R/I$であるから、<!--ref:dirichlet-characters#lem-44-1|第{n}章 §{n}.1 補題 {n}.1-->[第44章 §44.1 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref--> (1)（ラグランジュの定理）より

$$
\\mathrm{N}(I\\mathfrak{p}) = \\#(R/I) \\cdot \\#(I/I\\mathfrak{p}) = \\mathrm{N}(I)\\,\\mathrm{N}(\\mathfrak{p})
$$

が成り立つ。一般の非零イデアル$\\mathfrak{a}, \\mathfrak{b} \\subseteq R$には定理 53.1 (1)の分解$\\mathfrak{b} = \\mathfrak{p}_1 \\cdots \\mathfrak{p}_r$を代入して上式を$r$回適用すれば、

$$
\\mathrm{N}(\\mathfrak{a}\\mathfrak{b}) = \\mathrm{N}(\\mathfrak{a})\\,\\mathrm{N}(\\mathfrak{p}_1)\\cdots\\mathrm{N}(\\mathfrak{p}_r) = \\mathrm{N}(\\mathfrak{a})\\,\\mathrm{N}(\\mathfrak{b})
$$

を得る。

**(2)**
単項イデアルの絶対ノルムが体のノルムの絶対値に一致する理由は、整基底を通して$\\alpha R$を行列$M_\\alpha \\mathbb{Z}^n$と同一視し、指数を変えない整数行基本変形で$M_\\alpha$を上三角行列へ揃えると剰余類の個数が対角成分の積になることにある。非零元$\\alpha \\in R \\setminus \\{0\\}$をとり、<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (3)の整基底$(\\omega_1, \\dots, \\omega_n)$を固定して加法群$R$を$\\mathbb{Z}^n$と同一視する。$\\alpha\\omega_j \\in R$ゆえ表現行列$M := M_\\alpha \\in M_n(\\mathbb{Z})$は整数行列であり、$\\det M = \\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) \\ne 0$である。この同一視で$\\alpha R$は$M\\mathbb{Z}^n \\subseteq \\mathbb{Z}^n$に対応するから、$\\mathrm{N}(\\alpha R) = \\#(\\mathbb{Z}^n / M\\mathbb{Z}^n)$となる。

正則整数行列$M$に対する行の整数基本変形——①$2$行の交換、②$1$行の$-1$倍、③ある行の整数倍を他行へ加える操作——は、行列式$\\pm 1$のユニモジュラ行列$U \\in M_n(\\mathbb{Z})$（$U^{-1} \\in M_n(\\mathbb{Z})$）を左から掛ける操作である。左掛け$U\\colon \\mathbb{Z}^n \\xrightarrow{\\sim} \\mathbb{Z}^n$は$M\\mathbb{Z}^n$を$(UM)\\mathbb{Z}^n$へ全単射に写す加法群自己同型ゆえ、$\\mathbb{Z}^n / M\\mathbb{Z}^n \\cong \\mathbb{Z}^n / (UM)\\mathbb{Z}^n$となり、商群の位数と$\\lvert\\det M\\rvert$は不変に保たれる。

第$k$列（$k = 1, \\dots, n$）ごとに、前の列の$0$を壊さないよう操作を$k$行目以降に限定して進める。すでに先頭$k - 1$列の$k$行目以降はすべて$0$であるため、もし第$k$列も$k$行目以降がすべて$0$なら先頭$k$列が高々$k - 1$次元の部分空間に入って正則性（$\\det \\ne 0$）に反するから、第$k$列の$k$行目以降には非零成分が必ず残る。そのうち絶対値最小の非零成分を$k$行目に移し、第$k$行の整数倍を$k + 1$行目以降の各行から引いて第$k$列成分を除算の余りに置き換える。$k + 1$行目以降に非零の余りが残れば、$k$行目以降での新しい絶対値最小の非零成分を再び選んで$k$行目に移し同じ除算を行う。その最小絶対値は反復ごとに真に減少するため、有限回で$k + 1$行目以降の第$k$列成分がすべて$0$になり、最後に必要なら第$k$行を$-1$倍して$(k, k)$成分を正にする。これを$k = 1, \\dots, n$の順に行えば、$M$は対角成分が正整数$r_{11}, \\dots, r_{nn} \\in \\mathbb{N}$の上三角整数行列$T = (r_{ij}) = UM$へ変形でき、商群の位数と行列式の絶対値が変わらない<!--mn:mn-53-2-->。

::: margin mn-53-2 | 行基本変形の不変性 | 商群の位数と行列式の絶対値が変わらない
行基本変形を行うと部分群$M\\mathbb{Z}^n$自体は別の部分群$UM\\mathbb{Z}^n$へ変わることがあります（たとえば$\\operatorname{diag}(2, 1)$の$2$行を交換すると$2\\mathbb{Z} \\oplus \\mathbb{Z}$が$\\mathbb{Z} \\oplus 2\\mathbb{Z}$へ移ります）。しかし周囲の$\\mathbb{Z}^n$の自己同型$U$が商群同型$\\mathbb{Z}^n/M\\mathbb{Z}^n \\cong \\mathbb{Z}^n/(UM)\\mathbb{Z}^n$を保つため、指数と$\\lvert\\det M\\rvert$は不変です。
:::

$\\mathbb{Z}^n / T\\mathbb{Z}^n$の位数を数える。任意の$\\mathbf{y} = {}^t(y_1, \\dots, y_n) \\in \\mathbb{Z}^n$から$T\\mathbf{q}$（$\\mathbf{q} \\in \\mathbb{Z}^n$）を引く際、下から$i = n, n - 1, \\dots, 1$の順に、すでに決まった$q_{i+1}, \\dots, q_n$を用いて$y_i - \\sum_{j > i} r_{ij} q_j$を$r_{ii}$で割った商$q_i \\in \\mathbb{Z}$と余り$0 \\le c_i < r_{ii}$をとれば$\\mathbf{y} - T\\mathbf{q} = \\mathbf{c} = {}^t(c_1, \\dots, c_n)$と表せる。また$2$つの代表$\\mathbf{c}, \\mathbf{c}'$（$0 \\le c_i, c_i' < r_{ii}$）が$\\mathbf{c} - \\mathbf{c}' = T\\mathbf{q}$（$\\mathbf{q} \\in \\mathbb{Z}^n$）を満たせば、$i = n, n - 1, \\dots, 1$の順に$c_i - c_i' = r_{ii} q_i$と$\\lvert c_i - c_i'\\rvert < r_{ii}$から$q_i = 0$かつ$c_i = c_i'$が確定する。よって剰余類は組$(c_1, \\dots, c_n)$（$0 \\le c_i < r_{ii}$）と$1$対$1$に対応し、

$$
\\begin{aligned}
\\mathrm{N}(\\alpha R)
&= \\#(\\mathbb{Z}^n / T\\mathbb{Z}^n) \\\\
&= \\prod_{i=1}^n r_{ii} = \\det T = \\bigl\\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)\\bigr\\rvert
\\end{aligned}
$$

を得る。とくに$m \\in \\mathbb{Z} \\setminus \\{0\\}$では<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (1)より$\\mathrm{N}(mR) = \\lvert m\\rvert^n$である。$\\blacksquare$

定理 53.2 (2)の絶対値の役割を実$2$次体$K = \\mathbb{Q}(\\sqrt{2})$（$\\mathcal{O}_K = \\mathbb{Z}[\\sqrt{2}]$）で確かめよう。$\\alpha := 1 + 2\\sqrt{2}$は$\\mathrm{N}(\\alpha) = 1^2 - 2 \\cdot 2^2 = -7 < 0$をもち、表現行列$M_\\alpha = \\begin{pmatrix} 1 & 4 \\\\ 2 & 1 \\end{pmatrix}$にユニモジュラ行列$U = \\begin{pmatrix} 1 & 0 \\\\ 2 & -1 \\end{pmatrix}$を左から掛けると

$$
T = U M_\\alpha = \\begin{pmatrix} 1 & 4 \\\\ 0 & 7 \\end{pmatrix}
$$

となる。商$\\mathcal{O}_K/\\alpha\\mathcal{O}_K \\cong \\mathbb{Z}^2/T\\mathbb{Z}^2$の代表元は変形後の座標で\${}^t(0, j)$（$0 \\le j < 7$）の$7$個（位数$7$）となり、確かに$\\mathrm{N}(\\alpha\\mathcal{O}_K) = \\lvert -7\\rvert = 7$である。さらに$\\alpha \\notin \\mathcal{O}_K^\\times$より$1 + \\alpha\\mathcal{O}_K \\ne 0$であり、加法群の素数位数$7$から$1 + \\alpha\\mathcal{O}_K$の加法位数は$7$となるため、自然な準同型$\\mathbb{Z} \\to \\mathcal{O}_K/\\alpha\\mathcal{O}_K$は全射で核が$7\\mathbb{Z}$、よって環同型$\\mathcal{O}_K/\\alpha\\mathcal{O}_K \\cong \\mathbb{Z}/7\\mathbb{Z}$も得る。

<!--ref:prime-ideal-factorization#sec-53-2|§{n}.2-->[§53.2](#sec-53-2)<!--/ref-->で合流を確かめた$\\mathbb{Z}[\\sqrt{-5}]$の分解$2\\mathcal{O}_K = \\mathfrak{p}_2^2$、$3\\mathcal{O}_K = \\mathfrak{p}_3\\mathfrak{p}_3'$、$6\\mathcal{O}_K = \\mathfrak{p}_2^2\\mathfrak{p}_3\\mathfrak{p}_3'$にも定理 53.2 (1), (2)を当てはめると、$\\mathrm{N}(2\\mathcal{O}_K) = 2^2 = 4 = \\mathrm{N}(\\mathfrak{p}_2)^2$から$\\mathrm{N}(\\mathfrak{p}_2) = 2$、$\\mathrm{N}(3\\mathcal{O}_K) = 3^2 = 9 = \\mathrm{N}(\\mathfrak{p}_3)\\mathrm{N}(\\mathfrak{p}_3')$と$\\mathrm{N}(\\mathfrak{p}_3), \\mathrm{N}(\\mathfrak{p}_3') \\ge 2$から$\\mathrm{N}(\\mathfrak{p}_3) = \\mathrm{N}(\\mathfrak{p}_3') = 3$が定まり、全体の絶対ノルムも$\\mathrm{N}(6\\mathcal{O}_K) = 6^2 = 36 = 2^2 \\cdot 3 \\cdot 3$と一致する。さらに$\\mathbb{Z}[\\sqrt{-5}]$にノルム$\\pm 2, \\pm 3$の元がないことから定理 53.2 (2)より$\\mathfrak{p}_2, \\mathfrak{p}_3, \\mathfrak{p}_3'$はいずれも非単項であり、有限体$\\mathbb{F}_2, \\mathbb{F}_3$への環準同型による直接検証は<!--ex:prime-ideal-factorization#exr-53-1|問題 {n}.1-->[問題 53.1](../exercises/ex53.md#exr-53-1)<!--/ex-->で行う。そして<!--ref:prime-ideal-factorization#thm-53-1|定理 {n}.1-->[定理 53.1](#thm-53-1)<!--/ref-->の素イデアル一意分解と<!--ref:prime-ideal-factorization#thm-53-2|定理 {n}.2-->[定理 53.2](#thm-53-2)<!--/ref-->の絶対ノルムの乗法性$\\mathrm{N}(\\mathfrak{a}\\mathfrak{b}) = \\mathrm{N}(\\mathfrak{a})\\mathrm{N}(\\mathfrak{b})$をもとに、<!--ch:dedekind-hecke-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->では$\\operatorname{Re}(s) > 1$における絶対収束も確認して**デデキントゼータ関数**

$$
\\zeta_K(s) := \\sum_{\\mathfrak{a} \\ne (0)} \\mathrm{N}(\\mathfrak{a})^{-s} = \\prod_{\\mathfrak{p} \\ne (0)} \\bigl(1 - \\mathrm{N}(\\mathfrak{p})^{-s}\\bigr)^{-1}
$$

のオイラー積を証明する。それに先立つ次章<!--ch:prime-splitting-quadratic-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)<!--/ch-->では、有理素数$p$が生成する$p\\mathcal{O}_K$がいつ上のように素イデアルへ割れ、いつ素イデアルのまま残るのか、その分解法則を決定する。

::: tip ここを覚えておこう（後の章への伏線）：素数の分解法則・不活性素数とデデキントゼータ関数
- **不活性素数とCM体への道（<!--ch:prime-splitting-quadratic..cm-fields-inert-primes-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)〜[第55章](./ch55-cm-fields-and-inert-primes.md)<!--/ch-->の予告）**
  <!--ref:prime-ideal-factorization#thm-53-2|定理 {n}.2-->[定理 53.2](#thm-53-2)<!--/ref--> (2)より$2$次体では有理素数$p$に対し$\\mathrm{N}(p\\mathcal{O}_K) = p^2$です。次章では基本判別式$\\Delta$の二次指標$\\chi_\\Delta(p)$によって$p\\mathcal{O}_K$が「$2$つの異なる素イデアルへ分解する（$\\chi_\\Delta(p) = 1$）」「素イデアルのまま留まる不活性素数（$\\chi_\\Delta(p) = -1$）」「平方になる分岐素数（$\\chi_\\Delta(p) = 0$）」の$3$通りに分かれる法則を証明し、CM体（虚数乗法体）の構造へ進みます。
- **デデキントゼータ関数とヘッケ$L$関数（<!--ch:dedekind-hecke..hecke-l-functions-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->の予告）**
  そこでは$\\zeta_K(s)$のオイラー積を厳密に証明したうえで、$2$次体では$\\zeta_K(s) = \\zeta(s)L(s, \\chi_\\Delta)$と分解することを導き、さらにヘッケ$L$関数を構成します。
:::

---

<a id="sec-53-4"></a>
## §53.4 演習問題

---

<a id="col-53-01"></a>
::: info 章末余白コラム：クンマーの理想数（1846〜1847年）とデデキントのイデアル（1871年）
#### 1. クンマーの理想数（1846〜1847年）

$1$の冪根から作る円分整数の環で<!--ref:prime-ideal-factorization#sec-53-1|§{n}.1-->[§53.1](#sec-53-1)<!--/ref-->と同様の一意分解の破綻に直面したドイツの数学者クンマーは、分解を回復する「理想複素数（理想数）」を導入した。

しばしば「1847年に**ガブリエル・ラメ**（Gabriel Lamé）がフェルマーの最終定理について誤った証明を発表したあと、その対処として理想数が生まれた」と語られるが、この時系列は歴史的事実と異なる。クンマーはすでに**1846年**の報告で理想数の考えを発表し、続いて**1847年**の『クレレ誌』（*Journal für die reine und angewandte Mathematik*）第35巻にもその理論を掲載している（[\`[IdealHist]\`](../references/bibliography.md#bib-idealhist)）。

#### 2. デデキントによるイデアルの定式化（1871年）

クンマーの理想数が環の元の積を通じて間接的に定義されていたのに対し、一般の代数体の整数環の内部に実在する部分集合として分解理論を再構成したのがドイツの数学者デデキントである。

デデキントはディリクレの講義録を編集・増補した『数論講義』（*Vorlesungen über Zahlentheorie*）の**1871年**刊行の**第2版補遺X**（Supplement X）において、クンマーの理想数にちなみ**イデアル**（Ideal）と呼ばれる部分集合を導入して素イデアル一意分解の枠組みを築いた（[\`[IdealHist]\`](../references/bibliography.md#bib-idealhist)）。なお本編（<!--ref:prime-ideal-factorization#lem-53-1|補題 {n}.1-->[補題 53.1](#lem-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-1|定理 {n}.1-->[定理 53.1](#thm-53-1)<!--/ref-->）の行列式トリックと逆イデアル$\\mathfrak{p}^{-1}$による証明は、1871年補遺Xの原証明そのままではなく、デデキント環の条件に基づく現代の再構成である。
:::
`,$=`# 第<!--chnum:prime-ideal-factorization-->53<!--/chnum-->章 演習問題

<a id="exr-53-1"></a>
### 問題 53.1（計算・証明｜★★★）
虚$2$次体$K = \\mathbb{Q}(\\sqrt{-5})$の整数環$\\mathcal{O}_K = \\mathbb{Z}[\\sqrt{-5}]$において、$3$つのイデアル

$$
\\begin{aligned}
\\mathfrak{p}_2 &:= 2\\mathcal{O}_K + (1 + \\sqrt{-5})\\mathcal{O}_K, \\\\
\\mathfrak{p}_3 &:= 3\\mathcal{O}_K + (1 + \\sqrt{-5})\\mathcal{O}_K, \\\\
\\mathfrak{p}_3' &:= 3\\mathcal{O}_K + (1 - \\sqrt{-5})\\mathcal{O}_K
\\end{aligned}
$$

を定める。以下の手順で、$6 = 2 \\cdot 3 = (1 + \\sqrt{-5})(1 - \\sqrt{-5})$の$2$通りの元の既約分解が、イデアルの世界で同一の素イデアル分解へ合流することを証明せよ。

1. $3$つの写像$\\varphi_2\\colon \\mathcal{O}_K \\to \\mathbb{F}_2$、$\\varphi_3\\colon \\mathcal{O}_K \\to \\mathbb{F}_3$、$\\varphi_3'\\colon \\mathcal{O}_K \\to \\mathbb{F}_3$を、任意の$a, b \\in \\mathbb{Z}$に対して
   $$
   \\begin{aligned}
   \\varphi_2(a + b\\sqrt{-5}) &:= (a + b) \\bmod 2, \\\\
   \\varphi_3(a + b\\sqrt{-5}) &:= (a - b) \\bmod 3, \\\\
   \\varphi_3'(a + b\\sqrt{-5}) &:= (a + b) \\bmod 3
   \\end{aligned}
   $$
   と定める。これらがいずれも全射環準同型であり、核が$\\ker\\varphi_2 = \\mathfrak{p}_2$、$\\ker\\varphi_3 = \\mathfrak{p}_3$、$\\ker\\varphi_3' = \\mathfrak{p}_3'$に一致することを示せ。さらに$\\mathfrak{p}_2, \\mathfrak{p}_3, \\mathfrak{p}_3'$が相異なる極大イデアル（したがって素イデアル）であって$\\mathrm{N}(\\mathfrak{p}_2) = 2,\\ \\mathrm{N}(\\mathfrak{p}_3) = \\mathrm{N}(\\mathfrak{p}_3') = 3$を満たし、いずれも単項イデアルではないことを証明せよ。
2. イデアルの積の定義に従って$2\\mathcal{O}_K = \\mathfrak{p}_2^2$、$3\\mathcal{O}_K = \\mathfrak{p}_3\\mathfrak{p}_3'$、$(1 + \\sqrt{-5})\\mathcal{O}_K = \\mathfrak{p}_2\\mathfrak{p}_3$、$(1 - \\sqrt{-5})\\mathcal{O}_K = \\mathfrak{p}_2\\mathfrak{p}_3'$の$4$つの等式を証明せよ。さらにこれらから$6\\mathcal{O}_K = \\mathfrak{p}_2^2\\mathfrak{p}_3\\mathfrak{p}_3'$が$2$通りの分解から共通に得られ、両辺の絶対ノルムが一致することを確かめよ。

::: details ヒント
1. $p \\in \\{2, 3\\}$で共通に成り立つ$-5 \\equiv 1 \\pmod p$と、$\\sqrt{-5} \\mapsto \\varepsilon \\in \\{+1, -1\\}$の代入$\\varphi_{p, \\varepsilon}(a + b\\sqrt{-5}) := (a + \\varepsilon b) \\bmod p$を用います（$\\varphi_3' = \\varphi_3 \\circ \\sigma$という共役自己同型による関係も使えます）。単項でないことはノルム$2, 3$の元が存在しないことから従います。
2. 最初の$3$式は生成元の積が左辺で割り切れることと左辺の生成元が積の有限和で表せることを確かめ、第$4$式は共役自己同型$\\sigma$を適用して得られます。
:::

::: details 解答
1. 任意の$\\alpha = a + b\\sqrt{-5},\\ \\beta = c + d\\sqrt{-5} \\in \\mathcal{O}_K$（$a, b, c, d \\in \\mathbb{Z}$）に対し、$(1, \\sqrt{-5})$の表現の一意性より$\\varphi_2, \\varphi_3, \\varphi_3'$は良定義である。

   $p \\in \\{2, 3\\}$と符号$\\varepsilon \\in \\{+1, -1\\}$に対して共通の写像
   $$
   \\begin{aligned}
   \\varphi_{p, \\varepsilon}\\colon \\mathcal{O}_K &\\to \\mathbb{F}_p, \\\\
   \\varphi_{p, \\varepsilon}(a + b\\sqrt{-5}) &:= (a + \\varepsilon b) \\bmod p
   \\end{aligned}
   $$
   を考える（$\\varphi_2 = \\varphi_{2, +1}$、$\\varphi_3 = \\varphi_{3, -1}$、$\\varphi_3' = \\varphi_{3, +1}$である）。成分ごとの定義から加法と$\\varphi_{p, \\varepsilon}(1) = 1 \\bmod p$は保たれ、後者より全射性が直ちに従う。乗法については、$p \\in \\{2, 3\\}$で共通に$-5 \\equiv 1 = \\varepsilon^2 \\pmod p$が成り立つため、$\\alpha\\beta = (ac - 5bd) + (ad + bc)\\sqrt{-5}$に対して

   $$
   \\begin{aligned}
   \\varphi_{p, \\varepsilon}(\\alpha\\beta)
   &\\equiv (ac - 5bd) + \\varepsilon(ad + bc) \\\\
   &\\equiv ac + \\varepsilon^2 bd + \\varepsilon ad + \\varepsilon bc \\\\
   &= (a + \\varepsilon b)(c + \\varepsilon d) \\pmod p
   \\end{aligned}
   $$

   となり、すべて全射環準同型である（また<!--ref:number-fields#thm-52-1|第{n}章 §{n}.3 定理 {n}.1-->[第52章 §52.3 定理 52.1](../chapters/ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (1)の共役自己同型$\\sigma(a + b\\sqrt{-5}) = a - b\\sqrt{-5}$を用いれば$\\varphi_3' = \\varphi_3 \\circ \\sigma$とも書ける）。

   核を共通に決定しよう。$\\mathfrak{p}_{p, \\varepsilon} := p\\mathcal{O}_K + (1 - \\varepsilon\\sqrt{-5})\\mathcal{O}_K$とおくと、$\\varphi_{p, \\varepsilon}(p) = 0$かつ$\\varphi_{p, \\varepsilon}(1 - \\varepsilon\\sqrt{-5}) = (1 - \\varepsilon^2) \\bmod p = 0$より$\\mathfrak{p}_{p, \\varepsilon} \\subseteq \\ker\\varphi_{p, \\varepsilon}$である。逆に$a + b\\sqrt{-5} \\in \\ker\\varphi_{p, \\varepsilon}$なら$a + \\varepsilon b = pk$（$k \\in \\mathbb{Z}$）と書け、

   $$
   a + b\\sqrt{-5} = (pk - \\varepsilon b) + b\\sqrt{-5} = pk - \\varepsilon b(1 - \\varepsilon\\sqrt{-5}) \\in \\mathfrak{p}_{p, \\varepsilon}
   $$

   となるため$\\ker\\varphi_{p, \\varepsilon} = \\mathfrak{p}_{p, \\varepsilon}$が確定する。ここで$p = 2, \\varepsilon = +1$では$1 + \\sqrt{-5} = 2 - (1 - \\sqrt{-5})$ゆえ$\\mathfrak{p}_{2, +1} = \\mathfrak{p}_2$であり、$(p, \\varepsilon) = (3, -1), (3, +1)$ではそれぞれ$\\mathfrak{p}_{3, -1} = \\mathfrak{p}_3,\\ \\mathfrak{p}_{3, +1} = \\mathfrak{p}_3'$（$= \\sigma(\\mathfrak{p}_3)$）に一致する。よって$\\ker\\varphi_2 = \\mathfrak{p}_2$、$\\ker\\varphi_3 = \\mathfrak{p}_3$、$\\ker\\varphi_3' = \\mathfrak{p}_3'$である。

   <!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)により$\\mathcal{O}_K/\\mathfrak{p}_2 \\cong \\mathbb{F}_2$、$\\mathcal{O}_K/\\mathfrak{p}_3 \\cong \\mathbb{F}_3$、$\\mathcal{O}_K/\\mathfrak{p}_3' \\cong \\mathbb{F}_3$はいずれも体であるため、<!--ref:polynomial-rings#lem-32-1|第{n}章 §{n}.2 補題 {n}.1-->[第32章 §32.2 補題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref--> (2)から$\\mathfrak{p}_2, \\mathfrak{p}_3, \\mathfrak{p}_3'$は極大イデアル（よって素イデアル）であり、$\\mathrm{N}(\\mathfrak{p}_2) = 2,\\ \\mathrm{N}(\\mathfrak{p}_3) = \\mathrm{N}(\\mathfrak{p}_3') = 3$である。$\\varphi_3'(1 + \\sqrt{-5}) = 2 \\bmod 3 \\ne 0$より$1 + \\sqrt{-5} \\in \\mathfrak{p}_3 \\setminus \\mathfrak{p}_3'$であるため$\\mathfrak{p}_3 \\ne \\mathfrak{p}_3'$であり、ノルムが$2 \\ne 3$ゆえ$\\mathfrak{p}_2$は他の$2$つと異なる。

   もしこの$3$つのうちのいずれかが単項イデアル$\\alpha\\mathcal{O}_K$に等しければ、<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 §{n}.3 定理 {n}.2-->[第53章 §53.3 定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (2)より$a^2 + 5b^2 = \\mathrm{N}(\\alpha) \\in \\{2, 3\\}$となる$\\alpha = a + b\\sqrt{-5} \\in \\mathcal{O}_K$が存在せねばならないが、<!--ref:prime-ideal-factorization#sec-53-1|§{n}.1-->[§53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#sec-53-1)<!--/ref-->で確認した通りノルム$2$または$3$の元は$\\mathbb{Z}[\\sqrt{-5}]$に存在しないため、$3$つとも単項イデアルではない。

2. イデアルの積が生成元の積すべての$\\mathcal{O}_K$-一次結合で生成されることを用いて、まず最初の$3$式を確かめる。

   - **$2\\mathcal{O}_K = \\mathfrak{p}_2^2$**
     生成元の積は$2\\cdot 2 = 4$、$2(1 + \\sqrt{-5})$、$(1 + \\sqrt{-5})^2 = 2(-2 + \\sqrt{-5})$であり、すべて$2$の倍数ゆえ$\\mathfrak{p}_2^2 \\subseteq 2\\mathcal{O}_K$である。逆に
     $$
     2 = 2(1 + \\sqrt{-5}) - 2\\cdot 2 - (1 + \\sqrt{-5})^2 \\in \\mathfrak{p}_2^2
     $$
     ゆえ$2\\mathcal{O}_K \\subseteq \\mathfrak{p}_2^2$、よって$2\\mathcal{O}_K = \\mathfrak{p}_2^2$が成り立つ。
   - **$3\\mathcal{O}_K = \\mathfrak{p}_3\\mathfrak{p}_3'$**
     生成元の積は$3 \\cdot 3 = 9$、$3(1 - \\sqrt{-5})$、$3(1 + \\sqrt{-5})$、$(1 + \\sqrt{-5})(1 - \\sqrt{-5}) = 6 = 3 \\cdot 2$であり、すべて$3$の倍数ゆえ$\\mathfrak{p}_3\\mathfrak{p}_3' \\subseteq 3\\mathcal{O}_K$である。逆に$3 = 3\\cdot 3 - (1 + \\sqrt{-5})(1 - \\sqrt{-5}) \\in \\mathfrak{p}_3\\mathfrak{p}_3'$ゆえ$3\\mathcal{O}_K = \\mathfrak{p}_3\\mathfrak{p}_3'$が成り立つ。
   - **$(1 + \\sqrt{-5})\\mathcal{O}_K = \\mathfrak{p}_2\\mathfrak{p}_3$**
     生成元の積$2\\cdot 3 = (1 + \\sqrt{-5})(1 - \\sqrt{-5})$、$2(1 + \\sqrt{-5})$、$3(1 + \\sqrt{-5})$、$(1 + \\sqrt{-5})^2$はいずれも$(1 + \\sqrt{-5})\\mathcal{O}_K$に属するため$\\mathfrak{p}_2\\mathfrak{p}_3 \\subseteq (1 + \\sqrt{-5})\\mathcal{O}_K$である。逆に$1 + \\sqrt{-5} = 3(1 + \\sqrt{-5}) - 2(1 + \\sqrt{-5}) \\in \\mathfrak{p}_2\\mathfrak{p}_3$ゆえ両辺は一致する。
   - **$(1 - \\sqrt{-5})\\mathcal{O}_K = \\mathfrak{p}_2\\mathfrak{p}_3'$**
     体自己同型$\\sigma$は$\\mathcal{O}_K$を保ち、$\\sigma(2) = 2$かつ$\\sigma(1 + \\sqrt{-5}) = 1 - \\sqrt{-5} = 2 - (1 + \\sqrt{-5}) \\in \\mathfrak{p}_2$より$\\sigma(\\mathfrak{p}_2) = \\mathfrak{p}_2$、また$\\sigma(\\mathfrak{p}_3) = 3\\mathcal{O}_K + (1 - \\sqrt{-5})\\mathcal{O}_K = \\mathfrak{p}_3'$である。したがって直前の等式$(1 + \\sqrt{-5})\\mathcal{O}_K = \\mathfrak{p}_2\\mathfrak{p}_3$の両辺を$\\sigma$で移せば（$\\sigma$は環同型ゆえイデアルの積を保つ）、直ちに$(1 - \\sqrt{-5})\\mathcal{O}_K = \\sigma(\\mathfrak{p}_2)\\sigma(\\mathfrak{p}_3) = \\mathfrak{p}_2\\mathfrak{p}_3'$が得られる。

   以上により、$2$通りの元の分解はイデアルとして

   $$
   \\begin{aligned}
   6\\mathcal{O}_K &= (2\\mathcal{O}_K)(3\\mathcal{O}_K) = \\mathfrak{p}_2^2 \\mathfrak{p}_3 \\mathfrak{p}_3', \\\\
   6\\mathcal{O}_K &= \\bigl((1 + \\sqrt{-5})\\mathcal{O}_K\\bigr)\\bigl((1 - \\sqrt{-5})\\mathcal{O}_K\\bigr) = (\\mathfrak{p}_2\\mathfrak{p}_3)(\\mathfrak{p}_2\\mathfrak{p}_3') = \\mathfrak{p}_2^2\\mathfrak{p}_3\\mathfrak{p}_3'
   \\end{aligned}
   $$

   と同一の素イデアル分解に合流する。また絶対ノルムは<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 §{n}.3 定理 {n}.2-->[第53章 §53.3 定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1), (2)より$\\mathrm{N}(6\\mathcal{O}_K) = 6^2 = 36$であり、右辺も$\\mathrm{N}(\\mathfrak{p}_2)^2\\mathrm{N}(\\mathfrak{p}_3)\\mathrm{N}(\\mathfrak{p}_3') = 2^2 \\cdot 3 \\cdot 3 = 36$となって一致する。$\\blacksquare$
:::

---

<a id="exr-53-2"></a>
### 問題 53.2（証明｜★★★）
<!--ref:prime-ideal-factorization#lem-53-1|第{n}章 §{n}.1 補題 {n}.1-->[第53章 §53.1 補題 53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#lem-53-1)<!--/ref--> (2)と<!--ref:prime-ideal-factorization#thm-53-1|§{n}.2 定理 {n}.1-->[§53.2 定理 53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)で確立した整数環の素イデアル分解の一意性において、「整閉であること」が不可欠な仮定であることを、$K = \\mathbb{Q}(\\sqrt{-3})$の部分環$R := \\mathbb{Z}[\\sqrt{-3}] \\subsetneq \\mathcal{O}_K$の反例によって確かめよう。

1. $R = \\mathbb{Z}[\\sqrt{-3}]$が体でない整域であって、<!--ref:prime-ideal-factorization#def-53-2|第{n}章 §{n}.1 定義 {n}.2-->[第53章 §53.1 定義 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#def-53-2)<!--/ref--> (2)のデデキント環の$3$条件のうち**ネーター性**と**非零素イデアルの極大性**はともに成立する一方、分数体$K$における**整閉性**だけを満たさないことを証明せよ。次にイデアル$\\mathfrak{m} := 2R + (1 + \\sqrt{-3})R$について、$R/\\mathfrak{m} \\cong \\mathbb{F}_2$（よって$\\mathfrak{m}$は$R$の極大イデアル）であり、かつ$2R$を含む$R$の素イデアルが$\\mathfrak{m}$に限られることを示せ。さらに$\\mathfrak{m}^2 = 2\\mathfrak{m}$を証明して$\\mathfrak{m}^2 \\subsetneq 2R \\subsetneq \\mathfrak{m}$を導き、非零真イデアル$2R$が$R$の素イデアルの積として一切表せないことを証明せよ。
2. 整閉包である整数環$\\mathcal{O}_K = \\mathbb{Z}[\\omega]$（$\\omega := \\frac{1 + \\sqrt{-3}}{2}$）へ移ると、$\\mathcal{O}_K/2\\mathcal{O}_K$が<!--ref:polynomial-rings#sec-32-4|第{n}章 §{n}.4-->[第32章 §32.4](../chapters/ch32-ideals-and-polynomial-rings.md#sec-32-4)<!--/ref-->で構成した$4$元体$\\mathbb{F}_4 = \\mathbb{F}_2[T]/(T^2 + T + 1)$と同型になり、$2\\mathcal{O}_K$自身が絶対ノルム$\\mathrm{N}(2\\mathcal{O}_K) = 4$の素イデアルとなって素イデアル分解が回復することを確かめよ。

::: details ヒント
1. $R$の加法群は$\\mathbb{Z}^2$と同型であり、任意の非零イデアル$I$は元$\\alpha \\in I \\setminus \\{0\\}$とその共役$\\overline{\\alpha}$の積$m = a^2 + 3b^2 \\in I \\cap \\mathbb{N}$を含みます。また$\\omega = \\frac{1 + \\sqrt{-3}}{2} \\in K \\setminus R$が$\\omega^2 - \\omega + 1 = 0$を満たします。
2. 写像$\\Phi\\colon \\mathcal{O}_K \\to \\mathbb{F}_4$を$\\Phi(a + b\\omega) := (a \\bmod 2) + (b \\bmod 2)\\alpha$（$\\alpha^2 = \\alpha + 1$）と定めて準同型性と核を確かめます。
:::

::: details 解答
1. $R = \\mathbb{Z}[\\sqrt{-3}]$は$K = \\mathbb{Q}(\\sqrt{-3})$の部分環であり、$\\mathbb{Z} \\subseteq R$ゆえ分数体$\\operatorname{Frac}(R)$は$\\mathbb{Q}$を含み、さらに$\\sqrt{-3} \\in R$を含むから$\\operatorname{Frac}(R) = K$、また$\\frac{1}{2} \\notin R$ゆえ体でない整域である。まず整閉性以外の$2$条件が$R$で成り立つことを確かめる。
   - **ネーター性**：$R = \\mathbb{Z} \\oplus \\mathbb{Z}\\sqrt{-3}$の加法群は階数$2$の自由アーベル群$\\mathbb{Z}^2$と同型である。<!--ref:number-fields#prop-52-1|第{n}章 §{n}.2 命題 {n}.1-->[第52章 §52.2 命題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (3)の証明で示した通り、自由アーベル群$\\mathbb{Z}^2$の任意の部分群（したがって$R$の任意のイデアル）は高々$2$個の元で$\\mathbb{Z}$上有限生成、よって$R$上も有限生成である。
   - **非零素イデアルの極大性**：任意の非零イデアル$I \\subseteq R$（$I \\ne (0)$）から非零元$\\alpha = a + b\\sqrt{-3} \\in I \\setminus \\{0\\}$（$a, b \\in \\mathbb{Z}$）を選ぶと、共役元$\\overline{\\alpha} = a - b\\sqrt{-3} \\in R$との積$m := \\alpha\\overline{\\alpha} = a^2 + 3b^2 \\in \\mathbb{N}$は$I$に属する。よって$mR \\subseteq I$であり、$R = \\mathbb{Z} \\oplus \\mathbb{Z}\\sqrt{-3}$より$R/mR$は加法群として$(\\mathbb{Z}/m\\mathbb{Z})^2$と同型な位数$m^2$の有限環、したがって全射準同型$R/mR \\twoheadrightarrow R/I$より$R/I$も有限環である。とくに非零素イデアル$\\mathfrak{p} \\subsetneq R$に対し$R/\\mathfrak{p}$は有限整域ゆえ体（<!--ref:polynomial-rings#lem-32-1|第{n}章 補題 {n}.1-->[第32章 補題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref--> (4)）となり、同補題(2)より$\\mathfrak{p}$は極大イデアルである。なお$R/mR$は$(\\mathbb{Z}/m\\mathbb{Z})^2$と環同型とは限らない（$\\alpha = \\sqrt{-3}$を選んだときのノルム$m = 3$では、$R/3R$の非零元$\\sqrt{-3} + 3R$は平方が$0$になるが、直積環$(\\mathbb{Z}/3\\mathbb{Z})^2$にそのような元はない）。
   - **整閉性の破綻**：$\\omega := \\frac{1 + \\sqrt{-3}}{2} \\in K = \\operatorname{Frac}(R)$は基底$(1, \\sqrt{-3})$に関する$\\sqrt{-3}$の係数が$\\frac{1}{2} \\notin \\mathbb{Z}$ゆえ$R$に属さないが、$R$係数モニック多項式$X^2 - X + 1 \\in R[X]$の根である。したがって$R$は整閉性だけを満たさない（整閉性を外せない反例となる）。

   次に写像$\\psi\\colon R \\to \\mathbb{F}_2$を$\\psi(a + b\\sqrt{-3}) := (a + b) \\bmod 2$（$a, b \\in \\mathbb{Z}$）と定める。$-3 \\equiv 1 \\pmod 2$より$(ac - 3bd) + (ad + bc) \\equiv (a + b)(c + d) \\pmod 2$となるため$\\psi$は全射環準同型であり、$\\psi(2) = \\psi(1 + \\sqrt{-3}) = 0$と$a + b = 2k \\implies a + b\\sqrt{-3} = 2(k - b) + b(1 + \\sqrt{-3}) \\in \\mathfrak{m}$から$\\ker\\psi = \\mathfrak{m}$を得る。よって$R/\\mathfrak{m} \\cong \\mathbb{F}_2$は体、$\\mathfrak{m}$は$R$の極大イデアルである。

   いま$2R \\subseteq \\mathfrak{p}$を満たす$R$の素イデアル$\\mathfrak{p}$をとる。$(1 + \\sqrt{-3})^2 = 2(-1 + \\sqrt{-3}) \\in 2R \\subseteq \\mathfrak{p}$であるから、$\\mathfrak{p}$の素イデアル性より$1 + \\sqrt{-3} \\in \\mathfrak{p}$でなければならない。したがって$\\mathfrak{m} = 2R + (1 + \\sqrt{-3})R \\subseteq \\mathfrak{p} \\subsetneq R$となり、$\\mathfrak{m}$の極大性から$\\mathfrak{p} = \\mathfrak{m}$が強制される。

   ここで$\\mathfrak{m}^2$を計算する。$\\mathfrak{m}^2 = 4R + 2(1 + \\sqrt{-3})R + (1 + \\sqrt{-3})^2 R$において、$4 = 2\\cdot 2 \\in 2\\mathfrak{m}$、$2(1 + \\sqrt{-3}) \\in 2\\mathfrak{m}$、かつ$(1 + \\sqrt{-3})^2 = -4 + 2(1 + \\sqrt{-3}) \\in 2\\mathfrak{m}$より$\\mathfrak{m}^2 \\subseteq 2\\mathfrak{m}$が成り立つ。逆に$2\\mathfrak{m} \\subseteq \\mathfrak{m}^2$は$2 \\in \\mathfrak{m}$より従うので、$\\mathfrak{m}^2 = 2\\mathfrak{m}$である。

   さらに$\\frac{1 + \\sqrt{-3}}{2} \\notin R$ゆえ$1 + \\sqrt{-3} \\in \\mathfrak{m} \\setminus 2R$となり$2R \\subsetneq \\mathfrak{m}$である。また仮に$2 \\in 2\\mathfrak{m}$とすれば$2 = 2\\gamma$（$\\gamma \\in \\mathfrak{m}$）から整域$R$の簡約律より$1 = \\gamma \\in \\mathfrak{m}$となって$\\mathfrak{m} \\ne R$に反する。よって$2 \\in 2R \\setminus \\mathfrak{m}^2$、すなわち

   $$
   \\mathfrak{m}^2 \\subsetneq 2R \\subsetneq \\mathfrak{m}
   $$

   を得る。もし$2R = \\mathfrak{p}_1 \\cdots \\mathfrak{p}_r$（$r \\ge 1$、$\\mathfrak{p}_i$は$R$の素イデアル）と書けたとすれば、すべての$i$で$2R \\subseteq \\mathfrak{p}_i$より$\\mathfrak{p}_i = \\mathfrak{m}$、よって$2R = \\mathfrak{m}^r$となる。しかし$r = 1$なら$2R \\subsetneq \\mathfrak{m}$に反し、$r \\ge 2$なら$\\mathfrak{m}^r \\subseteq \\mathfrak{m}^2 \\subsetneq 2R$に反する。したがって$R$では$2R$を素イデアルの積に分解すること自体が不可能である。

2. <!--ref:number-fields#thm-52-1|第{n}章 §{n}.3 定理 {n}.1-->[第52章 §52.3 定理 52.1](../chapters/ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (2)より$\\mathcal{O}_K = \\mathbb{Z} \\oplus \\mathbb{Z}\\omega$（$\\omega^2 = \\omega - 1$）である。<!--ref:polynomial-rings#sec-32-4|第{n}章 §{n}.4-->[第32章 §32.4](../chapters/ch32-ideals-and-polynomial-rings.md#sec-32-4)<!--/ref-->の$\\mathbb{F}_4 = \\mathbb{F}_2[T]/(T^2 + T + 1) = \\{c_0 + c_1\\alpha : c_0, c_1 \\in \\mathbb{F}_2\\}$（$\\alpha^2 = \\alpha + 1$、$\\mathbb{F}_2$では$-1 = +1$）に対して、写像

   $$
   \\begin{aligned}
   \\Phi\\colon \\mathcal{O}_K &\\to \\mathbb{F}_4, \\\\
   \\Phi(a + b\\omega) &:= (a \\bmod 2) + (b \\bmod 2)\\alpha
   \\end{aligned}
   $$

   を定める。加法の保存と$\\Phi(1) = 1$は$\\mathbb{F}_2$の合同の性質から成り立ち、$\\mathcal{O}_K$の乗法$(a + b\\omega)(c + d\\omega) = (ac - bd) + (ad + bc + bd)\\omega$の像を計算すると、$\\mathbb{F}_2$で$-1 = +1$および$\\alpha^2 = \\alpha + 1$より

   $$
   \\begin{aligned}
   \\bigl((a \\bmod 2) + (b \\bmod 2)\\alpha\\bigr)\\bigl((c \\bmod 2) + (d \\bmod 2)\\alpha\\bigr)
   &= (ac + bd)\\bmod 2 + \\bigl((ad + bc + bd)\\bmod 2\\bigr)\\alpha \\\\
   &= \\Phi\\bigl((a + b\\omega)(c + d\\omega)\\bigr)
   \\end{aligned}
   $$

   となって全射環準同型である。また$\\Phi(a + b\\omega) = 0 \\iff 2 \\mid a \\text{ かつ } 2 \\mid b \\iff a + b\\omega \\in 2\\mathcal{O}_K$ゆえ$\\ker\\Phi = 2\\mathcal{O}_K$が成り立つ。したがって<!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)より

   $$
   \\mathcal{O}_K / 2\\mathcal{O}_K \\cong \\mathbb{F}_4
   $$

   は体であり、$2\\mathcal{O}_K$自身が絶対ノルム$\\mathrm{N}(2\\mathcal{O}_K) = \\#\\mathbb{F}_4 = 4$の素イデアル（極大イデアル）となって一意分解が回復する（これは<!--ch:prime-splitting-quadratic-->[第54章](../chapters/ch54-prime-splitting-and-quadratic-laws.md)<!--/ch-->で学ぶ不活性素数の実例でもある）。$\\blacksquare$
:::
`,t={};export{t as figures,$ as rawExerciseMarkdown,a as rawMarkdown};
