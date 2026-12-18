import{A as $}from"./ChapterNineFigures-rcco9UKP.js";import"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";const r=`# 第<!--chnum:argument-products-->10<!--/chnum-->章 境界を歩いて零点を数える——有理型関数・偏角の原理とルーシェの定理

<!--ch:residues-->[第9章](./ch09-laurent-series-and-residues.md)<!--/ch-->の留数定理は、領域の内部を直接覗き込む代わりに**境界を$1$周する線積分**だけで内部の極の留数和を計算する魔法を与えてくれた。本章ではこの視点を「方程式の解やゼータ関数の零点を数える」という全く新しい方向へ押し広げる。

たとえば同じ$1$つの有理関数$f(z) = \\frac{(z - 1/2)^2}{z - 2}$について、原点を囲む円周の半径を$r = 1$から$r = 3$へ広げてみよう。対数微分をとると
$$
\\frac{f'(z)}{f(z)} = \\frac{2}{z - 1/2} - \\frac{1}{z - 2}
$$
となり、半径$r = 1$の単位円$C(0, 1)$では内部に$2$位の零点$z = \\frac{1}{2}$だけが入るため、$\\frac{1}{2\\pi i}\\int_{C(0, 1)}\\frac{f'}{f}\\,dz = +2$が返る。ところが半径を広げて$C(0, 3)$にすると$1$位の極$z = 2$も内部に取り込むため留数和は$2 - 1 = +1$へ変化し、広げる途中の$r = 2$（あるいは逆に小さい側へ縮めたときの$r = \\frac{1}{2}$）では円周上に極や零点が乗るため積分そのものが壊れる。しかもこの積分の幾何学的な正体は、「$z$が境界を$1$周するとき、像点$w = f(z)$が原点$w = 0$の周りを何回巻き付くか」――すなわち**偏角の増加量を$2\\pi$で割った整数**にほかならない。

なぜ一般の有理型関数では境界を$1$周するだけで内部の零点と極の個数の差$N_0 - N_\\infty$が読み取れるのか。さらに、極を持たない**正則関数**（$N_\\infty = 0$）どうしでは、境界上で小さな正則摂動を加えても「原点へ巻き付く回数（整数）」が連続的には跳べないため内部の零点の総数が保たれる（**ルーシェの定理**）のはなぜか。本章ではまず零点の重複度を正・極の位数を負で統一する**有理型関数**の局所構造と恒等式の伝播を整えたうえで、**偏角の原理**と**ルーシェの定理**を完全証明し、次章の無限積や<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の零点個数計数$N(T)$への橋を架ける。

---

<a id="sec-10-1"></a>
## §10.1 有理型関数と局所構造――零点と極を同じ物差しで測る

::: prereq
### 一致の定理と零点の孤立性 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->
恒等的に零でない正則関数の零点の孤立性と局所因数分解。

### 孤立特異点の分類と極の位数 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
除去可能特異点の補完、$m$位の極の因数分解と$|f(z)| \\to +\\infty$。
:::

$\\zeta(s)$や$\\cot(\\pi z)$（以下、$\\sin z \\ne 0$で$\\cot z := \\frac{\\cos z}{\\sin z}$、$\\cos z \\ne 0$で$\\tan z := \\frac{\\sin z}{\\cos z}$と定める）のように、領域内の特異点がすべて孤立した極だけからなる関数を**有理型関数**（meromorphic function）という。これに対し、真性特異点を持つ$e^{1/z}$（$z = 0$で極にならずローラン主要部が無限級数になる）は$\\mathbb{C}$上の有理型関数ではなく、またスリット平面$\\mathbb{C} \\setminus (-\\infty, 0]$上の主値$\\operatorname{Log} z$も、負の実軸$(-\\infty, 0)$の各点自体は切断を選び直せば局所的には正則な対数枝を持つ（内在的な特異点ではない）ものの、負の実軸の上下で主値の極限が$2\\pi i$異なり、スリット平面全体で主値$\\operatorname{Log} z$と一致する有理型関数としては全平面$\\mathbb{C}$へ延ばせない。まず有理型関数と、零点の重複度を正・極の位数を負で統一して扱う**位数**を定めよう。

$m$位の零点では$f(z) = (z - a)^m h(z)$、$m$位の極では$f(z) = (z - a)^{-m} h(z)$と書ける（$h(a) \\ne 0$）ことに目を向けると、対数微分$\\frac{f'(z)}{f(z)}$をとった瞬間にべきの指数$k \\in \\mathbb{Z}$がそのまま$\\frac{k}{z - a}$という単純極の留数として前に落ちてくる！ つまり**対数微分$\\frac{f'}{f}$は、積を和に変え、零点と極の重複度をすべて単純極の留数（$+m$と$-m$）へ平坦化する変換器**として働く。

<a id="def-10-1"></a>
> **定義 10.1（有理型関数と点における位数）**
> 1. 領域$\\Omega \\subset \\mathbb{C}$上の**有理型関数**とは、$\\Omega$内に集積点を持たない部分集合$P \\subset \\Omega$が存在して、$f$が$\\Omega \\setminus P$上で正則であり、各$a \\in P$が$f$の極であるような関数をいう<!--mn:mn-10-1-->。除去可能特異点は<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (1)で正則に補完して同一視し、$P$は真の極全体の集合として一意に定める。
>
>    ::: margin mn-10-1 | 集積点を持たない集合 | $\\Omega$内に集積点を持たない部分集合$P \\subset \\Omega$
>    任意の$a \\in \\Omega$に対し$D(a, r) \\subset \\Omega$かつ$D^*(a, r) \\cap P = \\emptyset$なる$r > 0$が存在することを意味します。よって$\\Omega \\setminus P$は開集合です。なお$P$が領域の境界$\\partial\\Omega$に集積したり無限遠へ発散したりすることは許されます。
>    :::
>
> 2. 領域$\\Omega$上の有理型関数$f$が**恒等的に零でない**（$\\Omega \\setminus P$上で$f \\not\\equiv 0$）とき、各$a \\in \\Omega$の**位数**（order）$\\operatorname{ord}_a(f) \\in \\mathbb{Z}$を次で定める：
>    - $a \\in \\Omega \\setminus P$かつ$f(a) \\ne 0$のとき、$\\operatorname{ord}_a(f) := 0$。
>    - $a \\in \\Omega \\setminus P$かつ$f(a) = 0$のとき、局所因数分解$f(z) = (z - a)^m h(z)$（$h$は正則かつ$h(a) \\ne 0$、下の<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->で一意性を確認）の$m \\in \\mathbb{N}$を**重複度**（multiplicity）といい、$\\operatorname{ord}_a(f) := m$。
>    - $a \\in P$が$m$位の極（$m \\in \\mathbb{N}$）のとき、$\\operatorname{ord}_a(f) := -m$。
>
>    なお$f$が恒等的に零の場合（$P = \\emptyset$かつ$f \\equiv 0$）には、$\\operatorname{ord}_a(f)$も対数微分$f'/f$も定義しない。

対数微分$f'/f$へ留数定理を適用するための基礎事実と、有理型関数同士の演算・一致の定理を先に固めておこう。

<a id="lem-10-1"></a>
> **補題 10.1（有理型関数の零点・極の孤立性と対数微分の留数）**
> 領域$\\Omega \\subset \\mathbb{C}$上の恒等的に零でない有理型関数$f$（極集合$P$）について、次が成り立つ：
>
> 1. **穿孔領域の連結性と孤立性**：$\\Omega \\setminus P$は連結な領域であり、零点集合$Z_f := \\{z \\in \\Omega \\setminus P : f(z) = 0\\}$は$\\Omega$内に集積点を持たない。各$a \\in \\Omega$に対し$k := \\operatorname{ord}_a(f) \\in \\mathbb{Z}$は一意に定まり、十分小さい$r > 0$の$D^*(a, r) \\subset \\Omega \\setminus (Z_f \\cup P)$上で$f(z) = (z - a)^k h(z)$を満たす$D(a, r)$上正則かつ$h(a) \\ne 0$な関数$h$が存在する。また$S := Z_f \\cup P$と任意のコンパクト集合$K \\subset \\Omega$の交わり$K \\cap S$は有限集合である。
> 2. **対数微分$f'/f$の留数**：$\\frac{f'}{f}$は$\\Omega \\setminus S$上で正則であり$\\Omega$上の有理型関数を定める。$a \\notin S$なら$a$で正則、$a \\in S$なら$a$は$\\frac{f'}{f}$の単純極であって、
>
>    $$
>    \\operatorname{Res}_{z = a} \\frac{f'(z)}{f(z)} = \\operatorname{ord}_a(f)
>    $$
>
>    が成り立つ（$m$位の零点で$+m$、$m$位の極で$-m$）。

**証明.** **(1)** 各$a \\in \\Omega$に対し$D(a, r_a) \\subset \\Omega$かつ$D^*(a, r_a) \\subset \\Omega \\setminus P$なる$r_a > 0$をとる。$\\Omega \\ne \\emptyset$ゆえ$\\Omega \\setminus P$は空でない開集合である。もし$\\Omega \\setminus P$が非連結なら、交わらない空でない開集合$U, V$で$\\Omega \\setminus P = U \\cup V$と分離できる。各$a \\in P$の穿孔開円板$D^*(a, r_a)$は弧状連結ゆえ$U, V$の一方だけに含まれるから、
$$
\\begin{aligned}
\\widetilde{U} &:= U \\cup \\{a \\in P : D^*(a, r_a) \\subset U\\}, \\\\
\\widetilde{V} &:= V \\cup \\{a \\in P : D^*(a, r_a) \\subset V\\}
\\end{aligned}
$$
とおくと、$\\widetilde{U}, \\widetilde{V}$は交わらない空でない開集合で$\\widetilde{U} \\cup \\widetilde{V} = \\Omega$となり、$\\Omega$の連結性に矛盾する。よって$\\Omega \\setminus P$は連結（領域）である。

次に$Z_f$が$\\Omega$内に集積点$a \\in \\Omega$を持つと仮定する（$z_n \\in Z_f \\setminus \\{a\\},\\ z_n \\to a$）。$a \\in \\Omega \\setminus P$なら領域$\\Omega \\setminus P$上の<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->より$f \\equiv 0$で矛盾、$a \\in P$なら<!--ref:residues#thm-9-2|定理 {n}.2-->[定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->(2)より$\\lim_{z \\to a}|f(z)| = +\\infty$で$f(z_n) = 0$に矛盾する。よって$Z_f$と$S = Z_f \\cup P$は$\\Omega$内に集積点を持たない。

局所因数分解は、$a \\notin S$なら$k = 0,\\ h = f$、$a \\in Z_f$なら<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->の証明の因数分解、$a \\in P$なら<!--ref:residues#thm-9-2|定理 {n}.2-->[定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->(2)による。$h(a) \\ne 0$と連続性から十分小さい$r > 0$で$D(a, r)$上$h \\ne 0$かつ$D^*(a, r) \\subset \\Omega \\setminus S$。別表示$f(z) = (z - a)^{k_1}\\widetilde{h}(z)$（$\\widetilde{h}(a) \\ne 0$）があれば$(z - a)^{k - k_1} = \\widetilde{h}(z)/h(z)$が$z \\to a$で非零有限極限を持つゆえ$k = k_1$と一意である。さらにコンパクト集合$K \\subset \\Omega$で$K \\cap S$が無限ならボルツァーノ＝ワイエルシュトラスの定理から$K \\subset \\Omega$内に$S$の集積点が生じて矛盾ゆえ、$K \\cap S$は有限集合である。

**(2)** $\\Omega \\setminus S$上で$f$は正則かつ非零ゆえ$f'/f$は正則。各$a \\in \\Omega$の$D^*(a, r)$で(1)の$f(z) = (z - a)^k h(z)$（$k = \\operatorname{ord}_a(f)$）を微分して割ると、
$$
\\frac{f'(z)}{f(z)} = \\frac{k}{z - a} + \\frac{h'(z)}{h(z)}
$$
を得る。$h'/h$は$D(a, r)$上正則ゆえ、$k = 0$なら$a$で正則、$k \\ne 0$なら単純極で留数は$k = \\operatorname{ord}_a(f)$である。$\\blacksquare$

さらに有理型関数同士の四則と一致の定理も確認しておこう。<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->の$\\Gamma(s + 1) = s\\Gamma(s)$や相補公式、<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->の関数等式を$\\mathbb{C}$全体へ伝播させる根拠である。

<a id="prop-10-1"></a>
> **命題 10.1（有理型関数の演算・一致の定理と恒等式の伝播）**
> 領域$\\Omega \\subset \\mathbb{C}$上の有理型関数について、次が成り立つ：
>
> 1. **代数演算**：$f, g$が$\\Omega$上の有理型関数（極集合$P_f, P_g$）のとき、除去可能特異点を補完した$f \\pm g,\\ fg$は極集合が$P_f \\cup P_g$に含まれる$\\Omega$上の有理型関数である。さらに$g \\not\\equiv 0$なら$f/g$も有理型関数で、極集合は$P_f \\cup Z_g$に含まれる。
> 2. **有理型関数の一致の定理**：$\\Omega$上の有理型関数$f, g$に対し、$E := \\{z \\in \\Omega \\setminus (P_f \\cup P_g) : f(z) = g(z)\\}$が$\\Omega$の内部に集積点$a \\in \\Omega$を持つならば（$a \\in P_f \\cup P_g$でもよい）、$P_f = P_g$かつすべての$z \\in \\Omega \\setminus P_f$で$f(z) = g(z)$。
> 3. **恒等式の伝播**：$f_1, \\dots, f_m$を$\\Omega$上の有理型関数（極集合$P_j$、$P := \\bigcup_{j=1}^m P_j$）、係数$c_\\alpha(z)$が$\\Omega$上正則な有限和の多項式$Q(z, w_1, \\dots, w_m) := \\sum_\\alpha c_\\alpha(z) w_1^{\\alpha_1}\\cdots w_m^{\\alpha_m}$に対し$F(z) := Q(z, f_1(z), \\dots, f_m(z))$とおく。$\\{z \\in \\Omega \\setminus P : F(z) = 0\\}$が$\\Omega$内に集積点を持てば（とくに空でない開集合や実軸の開区間上で$F = 0$なら）、すべての$z \\in \\Omega \\setminus P$で$F(z) = 0$である。

**証明.** **(1)** $P := P_f \\cup P_g$は$\\Omega$内に集積点を持たず、$f \\pm g,\\ fg$は$\\Omega \\setminus P$上正則。各$a \\in P$の穿孔近傍で<!--ref:residues#thm-9-2|定理 {n}.2-->[定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (2)より十分大きい$m \\in \\mathbb{N}$に対し$(z - a)^m f,\\ (z - a)^m g$が正則に延びるため、$(z - a)^m(f \\pm g)$と$(z - a)^{2m}fg$も正則に延び、$a$は除去可能特異点か極に限る。商$f/g$（$g \\not\\equiv 0$）は$f \\equiv 0$なら自明、$f \\not\\equiv 0$なら$S := P_f \\cup Z_g \\cup P_g$の各点$a$の穿孔近傍で<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->(1)の局所表示$f(z) = (z - a)^k h_1(z),\\ g(z) = (z - a)^\\ell h_2(z)$（$h_1(a), h_2(a) \\ne 0$）を割って
$$
\\frac{f(z)}{g(z)} = (z - a)^{k - \\ell}\\frac{h_1(z)}{h_2(z)}
$$
を得る。$k - \\ell \\ge 0$なら除去可能、$k - \\ell < 0$なら$(\\ell - k)$位の極であり、$a \\in P_g \\setminus P_f$では$k \\ge 0,\\ \\ell < 0$より$k - \\ell > 0$ゆえ極にならない。よって極集合は$P_f \\cup Z_g$に含まれる。

**(2)** (1)より差$h := f - g$（除去可能特異点を補完）は$\\Omega$上の有理型関数で極集合$P_h \\subset P := P_f \\cup P_g$を持つ。もし$h \\not\\equiv 0$ならば、<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->(1)より$h$の零点集合$Z_h$は$\\Omega$内に集積点を持たない。ところが$E \\subset Z_h$が$\\Omega$内に集積点$a \\in \\Omega$を持つため矛盾する（$a \\in P$であっても同様）。ゆえに$h \\equiv 0$、すなわち$P_h = \\emptyset$かつ$\\Omega \\setminus P$全体で$f = g$となる。任意の$b \\in P_f$の穿孔近傍$D^*(b, r) \\subset \\Omega \\setminus P$上で$g = f$ゆえ$\\lim_{z \\to b}|g(z)| = +\\infty$から$b \\in P_g$、対称に$P_g \\subset P_f$ゆえ$P_f = P_g$である。

**(3)** (1)を反復すると$F$は極集合$P_F \\subset P$を持つ$\\Omega$上の有理型関数ゆえ、(2)を$g \\equiv 0$へ適用して$P_F = \\emptyset$かつ$\\Omega \\setminus P$全体で$F = 0$を得る。$\\blacksquare$

たとえば実区間$(0, \\frac{\\pi}{2})$上の倍角公式$2\\cot(2z)\\sin z\\cos z - (\\cos^2 z - \\sin^2 z) = 0$は、<!--ref:argument-products#prop-10-1|命題 {n}.1-->[命題 10.1](#prop-10-1)<!--/ref--> (3)により$\\mathbb{C} \\setminus \\frac{\\pi}{2}\\mathbb{Z}$全域の$2\\cot(2z) = \\cot z - \\tan z$へ伝播する<!--mn:mn-10-2-->。一方、非連結な開集合（$\\mathbb{C} \\setminus \\mathbb{R}$で上側$0$・下側$1/z$）や集積点が境界にある場合（$\\mathbb{C} \\setminus \\{0\\}$上の$\\sin(\\pi/z)$と$z_n = 1/n \\to 0$）には成り立たない。

::: margin mn-10-2 | 一次変換を含む関数等式 | $\\mathbb{C} \\setminus \\frac{\\pi}{2}\\mathbb{Z}$全域の$2\\cot(2z) = \\cot z - \\tan z$
有理型関数$f$に正則な一次変換$z \\mapsto az + b$（$a \\ne 0$）を合成しても有理型関数になるため、<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->の$\\Gamma(s + 1) = s\\Gamma(s)$や相補公式$\\Gamma(s)\\Gamma(1 - s) = \\frac{\\pi}{\\sin(\\pi s)}$にも<!--ref:argument-products#prop-10-1|命題 {n}.1-->[命題 10.1](#prop-10-1)<!--/ref-->がそのまま適用できます。
:::

---

<a id="sec-10-2"></a>
## §10.2 偏角の原理――境界を歩いて内部の零点と極を数える

::: prereq
### 線積分の連鎖律と導関数の連続性 | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
線積分の合成（<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->）と正則関数の導関数の連続性。

### 巻き数の整数性と留数定理 | <!--ref:residues#thm-9-3|第{n}章 §{n}.3 定理 {n}.3-->[第9章 §9.3 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->
閉曲線の巻き数の定義（<!--ref:residues#def-9-3|定義 {n}.3-->[定義 9.3](./ch09-laurent-series-and-residues.md#def-9-3)<!--/ref-->）、偏角の持ち上げによる計算（<!--ref:residues#lem-9-1|補題 {n}.1-->[補題 9.1](./ch09-laurent-series-and-residues.md#lem-9-1)<!--/ref-->）、および留数定理。

### 対数微分$f'/f$の留数 | <!--ref:argument-products#lem-10-1|§{n}.1 補題 {n}.1-->[§10.1 補題 10.1](#lem-10-1)<!--/ref-->
恒等的に零でない有理型関数の零点・極がコンパクト部分集合内で有限であることと、$\\operatorname{Res}_{z=a}(f'/f) = \\operatorname{ord}_a(f)$。
:::

いよいよ境界$1$周から内部の零点と極を数える**偏角の原理**（argument principle）を証明しよう。その意味を最も直感的に捉えるには、$z(t)$と像$w(t) = f(z(t))$の「$2$人$3$脚」を思い浮かべるとよい。
- $z = e^{i\\theta}$が単位円上を反時計回りに$1$周するとき、単なる$m$次式$w = z^m = e^{im\\theta}$は原点$w = 0$の周りを反時計回りにちょうど**$m$周**する（偏角変化は$+2\\pi m$、すなわち偏角が$2\\pi m$増える）。
- 逆に$w = z^{-m} = e^{-im\\theta}$なら、像点は原点周りを逆向き（時計回り）に**$m$周**する（偏角変化は$-2\\pi m$、すなわち偏角が$2\\pi m$減る）。
- 一般の有理型関数$f$でも、境界上に零点も極も持たない正の向きの単純閉曲線$\\gamma$（内部の点の巻き数が$1$、外部が$0$となる場合）に沿って歩けば、像曲線$f \\circ \\gamma$の原点周りの総回転数$\\operatorname{Ind}(f \\circ \\gamma, 0) = \\frac{1}{2\\pi}\\Delta_\\gamma \\arg f$が、そのまま「内部の零点重複度和 $-$ 極の位数和」にぴったり一致する！

<a id="thm-10-1"></a>
> **定理 10.1（偏角の原理）**
> 単連結領域$\\Omega \\subset \\mathbb{C}$上の**恒等的に零でない**有理型関数$f$に対し、$S := Z_f \\cup P$が**有限集合**であるとする（より広い領域$\\widetilde{\\Omega}$上の有理型関数でも、$\\overline{\\Omega} \\subset \\widetilde{\\Omega}$なる有界単連結領域$\\Omega$へ制限すれば<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->(1)から自動成立する）。
>
> 区分的$C^1$級閉曲線$\\gamma\\colon [t_0, t_1] \\to \\Omega \\setminus S$に対して、次が成り立つ：
>
> 1. **零点・極の個数公式**：
>
>    $$
>    \\begin{aligned}
>    \\frac{1}{2\\pi i}\\int_\\gamma \\frac{f'(z)}{f(z)}\\,dz
>    &= \\sum_{a \\in Z_f} \\operatorname{Ind}(\\gamma, a)\\operatorname{ord}_a(f) \\\\
>    &\\quad + \\sum_{b \\in P} \\operatorname{Ind}(\\gamma, b)\\operatorname{ord}_b(f).
>    \\end{aligned}
>    $$
>
>    とくに内部で巻き数$1$・外部で$0$の閉曲線では、内部の零点個数（重複度込み）$N_0$と極の個数（位数込み）$N_\\infty$に対し
>
>    $$
>    \\frac{1}{2\\pi i}\\int_\\gamma \\frac{f'(z)}{f(z)}\\,dz = N_0 - N_\\infty.
>    $$
>
> 2. **像曲線の巻き数と偏角変化**：$\\Gamma := f \\circ \\gamma\\colon [t_0, t_1] \\to \\mathbb{C} \\setminus \\{0\\}$は原点を通らない区分的$C^1$級閉曲線であり、連続かつ区分的$C^1$級な偏角の持ち上げ$\\theta\\colon [t_0, t_1] \\to \\mathbb{R}$（$f(\\gamma(t)) = |f(\\gamma(t))|e^{i\\theta(t)}$、$2\\pi\\mathbb{Z}$差を除き一意）の増分$\\Delta_\\gamma\\arg f := \\theta(t_1) - \\theta(t_0)$に対し、
>
>    $$
>    \\begin{aligned}
>    \\frac{1}{2\\pi i}\\int_\\gamma \\frac{f'(z)}{f(z)}\\,dz
>    &= \\operatorname{Ind}(f \\circ \\gamma, 0) \\\\
>    &= \\frac{1}{2\\pi}\\Delta_\\gamma \\arg f.
>    \\end{aligned}
>    $$

**証明.** **(1)** <!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->(2)より$f'/f$は$\\Omega \\setminus S$上正則、各$c \\in S$の留数は$\\operatorname{ord}_c(f)$である。<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->（留数定理）を適用し$2\\pi i$で割れば、$S = Z_f \\cup P$（互いに素）から(1)を得る。

**(2)** $\\gamma$の各$C^1$小区間上で$f$は正則（<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)より$f'$は連続）ゆえ、<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (2)の証明中で示した連鎖律により$\\Gamma = f \\circ \\gamma$は区分的$C^1$級で$\\Gamma'(t) = f'(\\gamma(t))\\gamma'(t)$、さらに$\\Gamma(t) \\ne 0$、$\\Gamma(t_0) = \\Gamma(t_1)$である。線積分と巻き数の定義（<!--ref:residues#def-9-3|第{n}章 定義 {n}.3-->[第9章 定義 9.3](./ch09-laurent-series-and-residues.md#def-9-3)<!--/ref-->）より、
$$
\\begin{aligned}
\\frac{1}{2\\pi i}\\int_\\gamma \\frac{f'(z)}{f(z)}\\,dz
&= \\frac{1}{2\\pi i}\\int_{t_0}^{t_1} \\frac{\\Gamma'(t)}{\\Gamma(t)}\\,dt \\\\
&= \\operatorname{Ind}(\\Gamma, 0)
\\end{aligned}
$$
となり、<!--ref:residues#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-laurent-series-and-residues.md#lem-9-1)<!--/ref--> (2)から$\\operatorname{Ind}(\\Gamma, 0) = \\frac{1}{2\\pi}\\Delta_\\gamma\\arg f$を得る。$\\blacksquare$

<!--ref:argument-products#thm-10-1|定理 {n}.1-->[定理 10.1](#thm-10-1)<!--/ref-->の仮定が破れる例外を確認しておこう。
- **$f \\equiv 0$**：零点が孤立せず$f'/f$も偏角も定義できない。
- **$\\gamma$上の零点・極**：$f(z) = z - 1$や$\\frac{1}{z - 1}$と$\\gamma = C(0, 1)$では$z = 1$で被積分関数が発散し、線積分も連続偏角変化も**未定義**となる<!--mn:mn-10-3-->。
- **単連結性欠如・一般の巻き数**：円環$A(0; \\frac{1}{2}, 2)$上の$f(z) = z$と$C(0, 1)$では領域内に零点も極もないのに左辺が$1$になる。また時計回りや$2$重巻きでは各寄与に$\\operatorname{Ind}(\\gamma, \\cdot)$が掛かる。

::: margin mn-10-3 | 境界迂回の具体計算 | 線積分も連続偏角変化も**未定義**となる
境界上の零点を外側・内側へわずかに避けたときの積分値の跳びは<!--ex:argument-products#exr-10-1|問題 {n}.1-->[問題 10.1](../exercises/ex10.md#exr-10-1)<!--/ex-->で計算します。
:::

具体例として相異なる実数$a, b$に対する$f(z) := \\frac{(z - a)^2}{z - b}$（$\\Omega = \\mathbb{C},\\ \\gamma = C(0, 1)$）を見る。$z = a$が$2$位の零点、$z = b$が$1$位の極であり（$a = b$なら約分で$z - a$に退化）、$|a|, |b| \\ne 1$では$\\operatorname{Ind}(f \\circ C(0, 1), 0) = N_0 - N_\\infty$が$4$通りに決まる：$|a| < 1 < |b|$で$+2$、$|a|, |b| < 1$で$+1$、$|b| < 1 < |a|$で$-1$、$|a|, |b| > 1$で$0$。境界$|a| = 1$または$|b| = 1$では未定義となり、そこを境に巻き数が跳ぶ。

<a id="fig-10-01"></a>
::: figure fig-10-01 対話型図解 10.1：偏角の原理の巻き数カウンタ
1. $a = 0.4$（内側）、$b = -1.6$（外側）に置き、$f(z) = \\frac{(z - a)^2}{z - b}$の像曲線が原点を反時計回りに$2$周（$\\Delta\\arg f = 4\\pi$）することを確かめよう。
2. 極$b$を$-1.6$から$-0.5$へ単位円内へ入れ、$b = -1$で未定義となった後に巻き数が$+2$から$+1$へ$1$減る理由を<!--ref:argument-products#thm-10-1|定理 {n}.1-->[定理 10.1](#thm-10-1)<!--/ref-->から説明しよう。
3. 零点$a$を$0.4$から$1.6$へ出し、$a = 1$を跨ぐ瞬間に巻き数が$+1$から$-1$へ$2$だけ跳ぶ様子を確かめよう。
:::

::: tip ここを覚えておこう（後の章への伏線）：偏角の原理が$\\zeta(s)$の非自明零点を数える
<!--ref:argument-products#thm-10-1|定理 {n}.1-->[定理 10.1](#thm-10-1)<!--/ref-->は<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の**リーマン＝フォン・マンゴルトの零点個数公式**$N(T) = \\frac{T}{2\\pi}\\log\\frac{T}{2\\pi e} + O(\\log T)$の心臓部です。$\\xi(s)$は極を持たないため、$T > 0$が零点の虚部と一致せず境界上に零点がない長方形に限れば、上半平面の正の高さ$T$まで（$0 < \\operatorname{Im}(s) \\le T$）の臨界帯を囲む長方形に沿う$\\xi(s)$の偏角変化$\\frac{1}{2\\pi}\\Delta \\arg\\xi$がそのまま内部の非自明零点総数$N(T)$を返します。

境界上に零点・極が乗った場合の扱いには、本書で使う**3通りの操作**を区別しておきましょう：
1. **境界を内側・外側へずらす比較**：<!--ex:argument-products#exr-10-1|問題 {n}.1-->[問題 10.1](../exercises/ex10.md#exr-10-1)<!--/ex-->のように半径を$1 - \\varepsilon$から$1 + \\varepsilon$へ動かして跳びの大きさを調べる操作。
2. **計数関数$N(T)$での半整数規約**：<!--ref:zeros#sec-17-3|第{n}章 §{n}.3-->[第17章 §17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#sec-17-3)<!--/ref-->のように境界に零点が乗る高さ$T$では片側極限の平均$\\frac{1}{2}(N(T+) + N(T-))$と定める規約。
3. **零点のない高さ$T_*$の選択**：<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->〜<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の明示公式で$-\\frac{\\zeta'(s)}{\\zeta(s)}$を積分する際、<!--ref:perron-distributions#sec-26-2|第{n}章 §{n}.2-->[第26章 §26.2](./ch26-perron-formula-and-horizontal-contours.md#sec-26-2)<!--/ref-->のようにあらかじめ零点を通らない水平高さ$T_*$を隙間から選び出す操作（この留数計算自体も<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->の直接の延長にあります）。
:::

---

<a id="sec-10-3"></a>
## §10.3 ルーシェの定理――犬の散歩と解析接続の安定性

::: prereq
### ML評価 | <!--ref:cauchy-integral#lem-7-1|第{n}章 §{n}.1 補題 {n}.1-->[第7章 §7.1 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->
曲線像上の上界と弧長による積分の絶対値評価。

### 巻き数の整数性 | <!--ref:residues#lem-9-1|第{n}章 §{n}.3 補題 {n}.1-->[第9章 §9.3 補題 9.1](./ch09-laurent-series-and-residues.md#lem-9-1)<!--/ref-->
原点を通らない区分的$C^1$級閉曲線の巻き数が常に整数であること。

### 偏角の原理 | <!--ref:argument-products#thm-10-1|§{n}.2 定理 {n}.1-->[§10.2 定理 10.1](#thm-10-1)<!--/ref-->
コンパクト部分集合内での零点の有限性（<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->）と対数微分の周回積分による零点計数。
:::

$5$次方程式$z^5 + 3z^2 + 1 = 0$の根を$1$つずつ求めずに、単位円板$D(0, 1)$の中に何個あるかを知りたい。実はこれは一瞬で分かる。$|z| = 1$上で
$$
\\begin{aligned}
|3z^2| &= 3, \\\\
|z^5 + 1| &\\le |z|^5 + 1 = 2 < 3
\\end{aligned}
$$
だからである。なぜこれだけで「$z^5 + 3z^2 + 1$の単位円内の零点個数は、主役$3z^2$の零点個数（$z = 0$が重複度$2$）と同じちょうど$2$個」と言えるのだろうか。

有名な**犬の散歩の例え**を思い浮かべよう<!--mn:mn-10-4-->。飼い主が点$w = f(z)$、犬が点$w' = f(z) + g(z)$を表し、両者を結ぶリードの長さが$|g(z)|$、飼い主と街灯（原点$0$）の距離が$|f(z)|$である。もし境界$\\gamma$上のどの位置でもリードの長さ$|g(z)|$が街灯までの距離$|f(z)|$より真に短ければ、犬は絶対に街灯にたどり着けない（原点を通過できない）！ それどころか、リードの長さを$t \\in [0, 1]$で$0$から$1$まで連続的に伸ばした軌道$f_t(z) = f(z) + t g(z)$の巻き数は連続に変わり、しかも**整数値しかとれない**から途中で$1$回も跳べない。こうして$t = 0$（飼い主の巻き数）と$t = 1$（犬の巻き数）が一致し、**ウジェーヌ・ルーシェ**（Eugène Rouché）の**ルーシェの定理**（Rouché's theorem）が得られる。

::: margin mn-10-4 | リードの長さと街灯からの距離 | 犬の散歩の例え
実はより対称に「$2$人の人が原点から見て常に反対側の方向へ横切らない（$|f(z) - h(z)| < |f(z)| + |h(z)|$）」という条件だけでも同じ結論が成り立ちます（<!--ex:argument-products#exr-10-2|問題 {n}.2-->[問題 10.2](../exercises/ex10.md#exr-10-2)<!--/ex-->）。
:::

<a id="thm-10-2"></a>
> **定理 10.2（ルーシェの定理）**
> 単連結領域$\\Omega \\subset \\mathbb{C}$上で正則な$2$関数$f, g$と$\\Omega$内の区分的$C^1$級閉曲線$\\gamma\\colon [t_0, t_1] \\to \\Omega$（像$\\gamma^* := \\gamma([t_0, t_1])$）が次を満たすとする：
>
> 1. **境界上の支配条件**：すべての$z \\in \\gamma^*$に対し$|g(z)| < |f(z)|$。
> 2. **零点の有限性**：$\\Omega$における零点集合$Z_f$と$Z_{f+g}$がともに有限集合である（開集合$U$上で正則な$f, g$を$\\overline{\\Omega} \\subset U$なる有界単連結領域$\\Omega$へ制限すれば、条件(1)より$f, f + g \\not\\equiv 0$ゆえ<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->(1)から自動成立する）。
>
> このとき$f$も$f + g$も$\\gamma^*$上に零点を持たず、
>
> $$
> \\begin{aligned}
> &\\sum_{a \\in Z_f} \\operatorname{Ind}(\\gamma, a)\\operatorname{ord}_a(f) \\\\
> &\\qquad = \\sum_{b \\in Z_{f+g}} \\operatorname{Ind}(\\gamma, b)\\operatorname{ord}_b(f + g).
> \\end{aligned}
> $$
>
> とくに、開集合$U$上正則な$f, g$と閉円板$\\overline{D(z_0, r)} \\subset U$（または閉長方形$R \\subset U$）の正向き境界$\\gamma$上で$|g(z)| < |f(z)|$ならば、$f$と$f + g$は内部に**重複度込みで同数の零点**を持つ。

**証明.** $t \\in [0, 1]$に対し$f_t(z) := f(z) + tg(z)$とおく。

**境界上の非零性.** コンパクト集合$\\gamma^*$上で連続な$|f| - |g|$は条件(1)より正の最小値$m_0 > 0$をとる。よってすべての$(t, z) \\in [0, 1] \\times \\gamma^*$で
$$
\\begin{aligned}
|f_t(z)| &\\ge |f(z)| - t|g(z)| \\\\
&\\ge |f(z)| - |g(z)| \\ge m_0 > 0
\\end{aligned}
$$
となり、$f_t$は$\\gamma^*$上に零点を持たない（とくに$f, f + g$は恒等的に零でない）。

**巻き数の連続性と定数性.** 各$t \\in [0, 1]$に対し
$$
I(t) := \\frac{1}{2\\pi i}\\int_\\gamma \\frac{f_t'(z)}{f_t(z)}\\,dz
= \\operatorname{Ind}(f_t \\circ \\gamma, 0)
$$
とおくと、<!--ref:residues#lem-9-1|補題 {n}.1-->[補題 9.1](./ch09-laurent-series-and-residues.md#lem-9-1)<!--/ref--> (1)より**すべての$t \\in [0, 1]$で$I(t) \\in \\mathbb{Z}$**である<!--mn:mn-10-5-->。

::: margin mn-10-5 | 中間の$t$での有限性不要 | すべての$t \\in [0, 1]$で$I(t) \\in \\mathbb{Z}$
中間の$t \\in (0, 1)$では偏角の原理を使わず、$f_t \\circ \\gamma$の巻き数が整数であることだけを用います。したがって中間の$f_t$に零点有限性を仮定する必要はありません。
:::

写像$(t, z) \\mapsto \\frac{f_t'(z)}{f_t(z)} = \\frac{f'(z) + tg'(z)}{f(z) + tg(z)}$はコンパクト集合$[0, 1] \\times \\gamma^*$上で連続（分母は非零）ゆえ一様連続である。よって任意の$\\varepsilon > 0$に対しある$\\delta > 0$が存在し、$|t - s| < \\delta$ならすべての$z \\in \\gamma^*$で$\\left|\\frac{f_t'(z)}{f_t(z)} - \\frac{f_s'(z)}{f_s(z)}\\right| < \\varepsilon$。<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)のML評価より
$$
|I(t) - I(s)| \\le \\frac{L(\\gamma)}{2\\pi}\\varepsilon
$$
となるから、$I\\colon [0, 1] \\to \\mathbb{Z}$は連結区間$[0, 1]$上の連続な整数値関数ゆえ定数であり、$I(0) = I(1)$である。

**両端への適用.** $f$と$f + g$へ条件(2)のもとで<!--ref:argument-products#thm-10-1|定理 {n}.1-->[定理 10.1](#thm-10-1)<!--/ref-->(1)を適用すれば、$I(0) = I(1)$から主張の等式を得る。閉円板$\\overline{D(z_0, r)} \\subset U$（または閉長方形$R \\subset U$）では、少し広げた有界単連結領域$\\Omega$（$\\overline{\\Omega} \\subset U$）をとれば条件(2)が自動成立し、内部で巻き数$1$・外部で$0$より零点個数が一致する。$\\blacksquare$

境界の通過条件に関する$2$つの反例と、$2$つの強力な応用を押さえておこう。
- **等号の破綻**：$C(0, 1)$上で$f(z) = z,\\ g(z) = -1$は$|g| = |f| = 1$だが、$f$は$D(0, 1)$内に零点$1$個、$f + g = z - 1$は境界$z = 1$に零点があり内部に$0$個である。
- **途中の境界通過**：$C(0, 1)$上で$f(z) = 2z - 1$（内部に零点$\\frac{1}{2}$）と$h(z) = z - 2$（内部に$0$個）を結ぶ$f_t(z) = (1 - t)f(z) + th(z) = (2 - t)z - (1 + t)$を解くと零点は$z(t) = \\frac{1 + t}{2 - t}$となり、$0 \\le t < \\frac{1}{2}$では$|z(t)| < 1$で円内に留まるが、ちょうど$t = \\frac{1}{2}$で$z\\!\\left(\\frac{1}{2}\\right) = \\frac{3/2}{3/2} = 1 \\in C(0, 1)$を通過し、$\\frac{1}{2} < t \\le 1$では$z(t) > 1$と外へ出ていく。
- **多項式の根分布**：冒頭の$P(z) = z^5 + 3z^2 + 1$は$|z| = 1$で$|z^5 + 1| \\le 2 < 3 = |3z^2|$ゆえ$D(0, 1)$内に$2$個、$|z| = 2$で$|3z^2 + 1| \\le 13 < 32 = |z^5|$ゆえ$D(0, 2)$内に$5$個の零点を持つ。したがって円環$1 < |z| < 2$にはちょうど$3$個ある。
- **代数学の基本定理の即座の証明**：$n \\ge 1$次多項式$P(z) = a_n z^n + \\sum_{k=0}^{n - 1} a_k z^k$（$a_n \\ne 0$）に対し$M := \\sum_{k=0}^{n - 1}|a_k|$とし、$R > \\max\\bigl(1, \\frac{M}{|a_n|}\\bigr)$をとれば、$C(0, R)$上で$|P(z) - a_n z^n| \\le MR^{n - 1} < |a_n|R^n$。<!--ref:argument-products#thm-10-2|定理 {n}.2-->[定理 10.2](#thm-10-2)<!--/ref-->より$P$は$D(0, R)$内に重複度込みでちょうど$n$個の零点を持つ！

ルーシェの定理の最大の威力は「正則関数列が広義一様収束するとき、恒等的に零でない極限関数の孤立零点のまわりでは重複度込みの零点個数が十分大きい番号で安定し、さらに単射な正則関数列の極限は単射または定数関数に限られる（**フルヴィッツの定理**、<!--ex:argument-products#exr-10-4|問題 {n}.4-->[問題 10.4](../exercises/ex10.md#exr-10-4)<!--/ex-->）」ことにある。また正則関数が値の近傍を何重に覆うか（**局所$m$対$1$性と開写像定理**、<!--ex:argument-products#exr-10-3|問題 {n}.3-->[問題 10.3](../exercises/ex10.md#exr-10-3)<!--/ex-->）も直ちに従う。

::: tip ここを覚えておこう（後の章への伏線）：「何個あるか」から「零点そのもので関数を組む」へ
偏角の原理とルーシェの定理は、領域内の**零点の総個数**（上の$P(z) = z^5 + 3z^2 + 1$では円内に$2$個・円環に$3$個、<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->では零点個数$N(T)$）とその安定性を教えます。しかし個数計数用の積分$\\frac{1}{2\\pi i}\\int_\\gamma \\frac{f'(z)}{f(z)}\\,dz$（境界$1$周の偏角変化）が返すのは重複度込みの「合計何個あるか」だけであり、零点の正確な座標――たとえば同じ高さ$\\gamma > 0$に並ぶ左右対称な一対の単純零点$\\frac{3}{4} + i\\gamma, \\frac{1}{4} + i\\gamma$と、臨界線上の$2$重零点$\\frac{1}{2} + i\\gamma$（どちらも合計$2$個）の区別――までは、この計数用積分だけでは決まりません。

他方で、多項式が根をすべて並べて因数分解できるのと同じように、**無限個の零点の一覧から元の関数を無限積として組み立て直す**ことはできるでしょうか。次の<!--ch:infinite-products-->[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->ではこの逆問題を$\\sin(\\pi z)$で解き明かし、第II部を締めくくったうえで、<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->〜<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->の$\\Gamma(s)$・$\\xi(s)$のアダマール分解へと進み、<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の零点計数で本章の定理と合流します。
:::

---

<a id="sec-10-4"></a>
## §10.4 演習問題

---

<a id="col-10-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――シュトゥルムの代数根計数からコーシー・ルーシェの幾何へ
#### 1. 実根を数える手法と、閉曲線で複素根を数えるコーシーの定理

方程式を解かずに指定領域内の根の個数を決定する問題は、19世紀前半の重要な主題であった。両端$a, b$が根でない実数区間$(a, b)$内の実根個数については、**シャルル・フランソワ・シュトゥルム**（Charles François Sturm）が1829年に発表した定理（多項式列の符号変化を両端で比較する代数的計数法）が知られていた。

一方、複素平面上の閉曲線内部の複素根（虚根を含む根）の個数を境界の偏角変化から数える定理は、コーシーに帰される定理として1830年代に議論された。1836年、リウヴィル創刊の『純粋および応用数学誌』第$1$巻に、シュトゥルムとリウヴィルは共著論文『方程式の虚根に関するコーシー氏の定理の証明』（[\`[StuL1836]\`](../references/bibliography.md#bib-stul1836)）を発表し、同巻にシュトゥルム単独の『同じ定理の別証明』（[\`[Stu1836]\`](../references/bibliography.md#bib-stu1836)）が続いた。

#### 2. 1836年論文の位置づけと、ルーシェの1862年論文

これら$2$編の一次資料から、閉曲線による複素根の計数定理が**コーシーに帰されるもの**として扱われていたこと、またシュトゥルムが続報（[\`[Stu1836]\`](../references/bibliography.md#bib-stu1836)）で偏角変化だけでなく多項式の因数分解による別証も与えたことが確認できる。「内部を解かず境界の情報から根の個数を読み取る」という問題意識が1830年代のフランスで代数的・幾何学的双方から検証されていたのである。

その後、ルーシェが1862年の論文（[\`[Rou1862]\`](../references/bibliography.md#bib-rou1862)）で境界支配条件$|g| < |f|$による零点数の不変性（<!--ref:argument-products#thm-10-2|定理 {n}.2-->[定理 10.2](#thm-10-2)<!--/ref-->）を発表し、現代の複素解析における標準道具として確立された（現代的な再構成のもとで、偏角の原理は有理型関数の留数定理、ルーシェの定理は連続な整数値関数の定数性から簡潔に導かれている）。
:::
`,m=`# 第<!--chnum:argument-products-->10<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->〜<!--ref:argument-products#sec-10-1|{label}（§{n}.1〜§{n}.3）-->[第10章（§10.1〜§10.3）](../chapters/ch10-argument-principle-and-rouche.md#sec-10-1)<!--/ref-->の定義・補題・命題・定理および大学初年次の微分積分学・線形代数・集合と位相のみで解くことができる。

---

<a id="exr-10-1"></a>
### 問題 10.1（計算・証明｜★★☆）
偏角の原理（<!--ref:argument-products#thm-10-1|定理 {n}.1-->[定理 10.1](../chapters/ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->）とルーシェの定理（<!--ref:argument-products#thm-10-2|定理 {n}.2-->[定理 10.2](../chapters/ch10-argument-principle-and-rouche.md#thm-10-2)<!--/ref-->）を用いて、零点配置・境界上の例外・重み付き計数を調べよ。

1. 多項式$P(z) := z^6 - 5z^4 + z^2 - 2$について、開円板$D(0, 1)$、$D(0, 2)$、$D(0, 3)$のそれぞれに含まれる零点の個数（重複度込み）をルーシェの定理で決定せよ。さらに、閉円環$1 \\le |z| \\le 2$には零点が$1$つも存在しないこと、および開円環$2 < |z| < 3$に属する$2$個の零点が、ある$x_0 \\in (2, 3)$に対する相異なる実根$x_0, -x_0$であることを証明せよ。
2. 正の実数$\\lambda > 0$に対する$h_\\lambda(z) := z^2 - \\lambda$と正の向きの単位円$C(0, 1)$を考える。$\\lambda \\in (0, 1)$と$\\lambda > 1$のそれぞれについて$\\frac{1}{2\\pi i}\\int_{C(0, 1)} \\frac{h_\\lambda'(z)}{h_\\lambda(z)}\\,dz$を求め、$\\lambda = 1$で境界例外が生じる理由（ルーシェの定理の厳密不等号の破綻と線積分の未定義）を説明せよ。さらに$h_1(z) = z^2 - 1$に対し、$0 < \\varepsilon < 1$とする$3$つの正向き円周$C(0, 1 + \\varepsilon)$、$C(0, 1 - \\varepsilon)$、$C(\\frac{1}{2}, 1)$に沿う$\\frac{1}{2\\pi i}\\int_\\gamma \\frac{h_1'(z)}{h_1(z)}\\,dz$の値を求めよ。
3. **重み付き偏角の原理**：単連結領域$\\Omega \\subset \\mathbb{C}$上で$g$が正則、$f$が恒等的に零でない有理型であって、$S := Z_f \\cup P$が有限集合であるとする。$\\Omega \\setminus S$内の任意の区分的$C^1$級閉曲線$\\gamma$に対して、
   $$
   \\begin{aligned}
   &\\frac{1}{2\\pi i}\\int_\\gamma g(z)\\frac{f'(z)}{f(z)}\\,dz \\\\
   &\\qquad = \\sum_{a \\in S} \\operatorname{Ind}(\\gamma, a)\\,\\operatorname{ord}_a(f)\\,g(a)
   \\end{aligned}
   $$
   を証明せよ。さらに$f(z) = z^3 - 1$、$g(z) = z^2$、$\\gamma = C(0, 2)$の場合について、右辺の和と左辺の直接積分（$|z| > 1$上のローラン展開の項別積分）がともに$0$になることを確かめよ。

::: details ヒント
1. $r = 1, 2$では主役を$-5z^4$に、$r = 3$では$z^6$にとる。$2 < |z| < 3$の$2$根は$P(2) < 0 < P(3)$の中間値の定理と偶性$P(-x) = P(x)$を用いる。
2. $\\lambda = 1$では$z = \\pm 1 \\in C(0, 1)$が零点となる。$C(\\frac{1}{2}, 1)$は中心$\\frac{1}{2}$からの距離で内外を判定する。
3. 各$a \\in S$の近傍で$f'(z)/f(z) = \\frac{\\operatorname{ord}_a(f)}{z - a} + \\frac{h_a'(z)}{h_a(z)}$に$g(z)$を掛けて留数を求め、留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](../chapters/ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）を適用する。
:::

::: details 解答
1. 整関数$P(z) = z^6 - 5z^4 + z^2 - 2$へ各円周$C(0, r)$（$r = 1, 2, 3$）でルーシェの定理（<!--ref:argument-products#thm-10-2|定理 {n}.2-->[定理 10.2](../chapters/ch10-argument-principle-and-rouche.md#thm-10-2)<!--/ref-->）を適用する。

   - **$r = 1, 2$**：$f_1(z) := -5z^4$、$g_1(z) := z^6 + z^2 - 2$とおくと（$P = f_1 + g_1$）、$|z| = 1$では
     $$
     |g_1(z)| \\le 1^6 + 1^2 + 2 = 4 < 5 = |f_1(z)|,
     $$
     $|z| = 2$では
     $$
     |g_1(z)| \\le 2^6 + 2^2 + 2 = 70 < 80 = |f_1(z)|.
     $$
     $f_1$の零点は$z = 0$（重複度$4$）のみゆえ、$P$は$D(0, 1)$にも$D(0, 2)$にも重複度込みでちょうど**$4$個**の零点を持ち、$C(0, 1), C(0, 2)$上に零点はない。ゆえに閉円環$1 \\le |z| \\le 2$に零点は存在しない。
   - **$r = 3$**：$f_3(z) := z^6$、$g_3(z) := -5z^4 + z^2 - 2$とおくと、$|z| = 3$上で
     $$
     |g_3(z)| \\le 5 \\cdot 3^4 + 3^2 + 2 = 416 < 729 = 3^6 = |f_3(z)|.
     $$
     $f_3$の零点は$z = 0$（重複度$6$）のみゆえ、$P$は$D(0, 3)$内に重複度込みでちょうど**$6$個**の零点を持つ。したがって開円環$2 < |z| < 3$には重複度込みで$6 - 4 = 2$個の零点がある。

   実軸上で$P(2) = 64 - 80 + 4 - 2 = -14 < 0$、$P(3) = 729 - 405 + 9 - 2 = 331 > 0$ゆえ、中間値の定理よりある$x_0 \\in (2, 3)$で$P(x_0) = 0$となる。偶性$P(-z) = P(z)$から$-x_0 \\in (-3, -2)$も零点である。相異なる$2$実数$x_0, -x_0$はいずれも$2 < |z| < 3$に属するため、これら$2$個が同円環内の零点のすべて（各重複度$1$）である。

2. $h_\\lambda(z) = z^2 - \\lambda$の零点は$\\pm\\sqrt{\\lambda}$（各重複度$1$）の$2$点のみである。単位円$C(0, 1)$の巻き数は$|a| < 1$で$1$、$|a| > 1$で$0$ゆえ、偏角の原理（<!--ref:argument-products#thm-10-1|定理 {n}.1-->[定理 10.1](../chapters/ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->）より：
   - **$\\lambda \\in (0, 1)$**：$|\\pm\\sqrt{\\lambda}| < 1$（$2$点とも内部）ゆえ積分値は**$2$**。
   - **$\\lambda > 1$**：$|\\pm\\sqrt{\\lambda}| > 1$（$2$点とも外部）ゆえ積分値は**$0$**。
   - **$\\lambda = 1$**：零点$z = \\pm 1$が$C(0, 1)$上に乗るため、被積分関数$\\frac{2z}{z^2 - 1}$が曲線上で発散し線積分も連続偏角変化も未定義となる。ルーシェの定理で$f(z) = z^2,\\ g(z) = -\\lambda$と見ても、$C(0, 1)$上で$|g| = \\lambda,\\ |f| = 1$ゆえ$\\lambda = 1$は厳密不等号$|g| < |f|$（および$|f| < |g|$）が破綻する臨界値であり、ここで$2$零点が境界を横切るため値が$2$から$0$へ跳ぶ。

   $h_1(z) = z^2 - 1$（零点$1, -1$、各重複度$1$）の$3$円周での値は、曲線上に零点がないことを確認して<!--ref:argument-products#thm-10-1|定理 {n}.1-->[定理 10.1](../chapters/ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->より：
   - **$C(0, 1 + \\varepsilon)$**：$|\\pm 1| = 1 < 1 + \\varepsilon$（$2$点とも内部）ゆえ**$2$**。
   - **$C(0, 1 - \\varepsilon)$**：$|\\pm 1| = 1 > 1 - \\varepsilon$（$2$点とも外部）ゆえ**$0$**。
   - **$C(\\frac{1}{2}, 1)$**：$|1 - \\frac{1}{2}| = \\frac{1}{2} < 1$（内部）、$|-1 - \\frac{1}{2}| = \\frac{3}{2} > 1$（外部）ゆえ$z = 1$のみを囲み**$1$**。

3. <!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](../chapters/ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (2)より、各$a \\in S$の穿孔近傍$D^*(a, r) \\subset \\Omega \\setminus S$上で$\\frac{f'(z)}{f(z)} = \\frac{\\operatorname{ord}_a(f)}{z - a} + \\frac{h_a'(z)}{h_a(z)}$（$h_a'/h_a$は$D(a, r)$上正則）。正則関数$g$の展開$g(z) = g(a) + (z - a)g_1(z)$（$g_1$は正則）を掛けると、
   $$
   \\begin{aligned}
   g(z)\\frac{f'(z)}{f(z)}
   &= \\frac{\\operatorname{ord}_a(f)\\,g(a)}{z - a} \\\\
   &\\quad + \\operatorname{ord}_a(f)\\,g_1(z) + g(z)\\frac{h_a'(z)}{h_a(z)}
   \\end{aligned}
   $$
   となり、後ろの$2$項は$D(a, r)$上正則ゆえ$\\operatorname{Res}_{z=a}\\bigl(g\\frac{f'}{f}\\bigr) = \\operatorname{ord}_a(f)\\,g(a)$である（$g(a) = 0$の除去可能特異点でも一致）。単連結領域$\\Omega$上の留数定理（<!--ref:residues#thm-9-3|定理 {n}.3-->[定理 9.3](../chapters/ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）を適用して$2\\pi i$で割れば主張の公式を得る。

   具体例$f(z) = z^3 - 1,\\ g(z) = z^2,\\ \\gamma = C(0, 2)$では、零点は$1, \\omega, \\omega^2$（$\\omega := e^{2\\pi i/3}$、すべて重複度$1$で$|a| = 1 < 2$ゆえ巻き数$1$）、極はない。$\\omega^3 = 1$と$1 + \\omega + \\omega^2 = 0$より、右辺は
   $$
   g(1) + g(\\omega) + g(\\omega^2)
   = 1 + \\omega^2 + \\omega = 0.
   $$
   一方$|z| > 1$（とくに$C(0, 2)$上では$|z^{-3}| = \\frac{1}{8} < 1$）で
   $$
   \\begin{aligned}
   g(z)\\frac{f'(z)}{f(z)}
   &= \\frac{3z^4}{z^3 - 1} \\\\
   &= 3z + \\frac{3}{z^2(1 - z^{-3})} \\\\
   &= 3z + 3\\sum_{k=0}^\\infty z^{-3k - 2}
   \\end{aligned}
   $$
   は$C(0, 2)$上一様収束する。<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](../chapters/ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)のML評価により一様収束級数の項別積分が正当化され、どの指数$-3k - 2$（$k \\ge 0$）も$-1$でないため同補題(3)の円周べき積分から各項の積分が$0$となり、左辺も$0$で一致する。$\\blacksquare$
:::

---

<a id="exr-10-2"></a>
### 問題 10.2（証明・計算｜★★☆）
<!--ref:argument-products#thm-10-2|定理 {n}.2-->[定理 10.2](../chapters/ch10-argument-principle-and-rouche.md#thm-10-2)<!--/ref-->（ルーシェの定理）を対称な形へ一般化し、その幾何学的意味と多項式の零点配置への応用を確かめよ。

1. **対称形ルーシェの定理**：開集合$U \\subset \\mathbb{C}$上で正則な$2$関数$f, h$と、閉円板$\\overline{D(z_0, r)} \\subset U$の正向き境界$\\gamma := C(z_0, r)$を考える。すべての$z \\in \\gamma^*$で
   $$
   |f(z) - h(z)| < |f(z)| + |h(z)|
   $$
   が成り立つならば（とくに$|f(z) - h(z)| < |f(z)|$よりも広い条件であることに注意せよ）、$f$と$h$は$\\gamma^*$上に零点を持たず、$D(z_0, r)$内に重複度込みで同数の零点を持つことを証明せよ。
2. 多項式$Q(z) := z^4 - 6z + 3$の$4$個の零点のうち、$D(0, 1)$内、円環$1 < |z| < 2$内、$|z| \\ge 2$の領域にそれぞれ何個ずつ存在するか決定せよ。また、同じ$Q(z)$に対して$D(0, 2)$内に$4$個すべての零点が入ることを示すとき、標準形（$g = Q - f$として$|g| < |f|$）でも対称形でも同様に示せることを確認せよ。

::: details ヒント
1. 仮定より$z \\in \\gamma^*$で$f(z) \\ne 0$かつ$h(z) \\ne 0$（もし$f(z) = 0$なら$|h(z)| < |h(z)|$で矛盾！）。そこで比$q(z) := h(z)/f(z)$を考えると、条件式を$|f(z)|$で割って$|1 - q(z)| < 1 + |q(z)|$。これは$q(z) \\notin (-\\infty, 0]$（すなわち負の実軸を通らない！）と同値である。したがって連続変形$f_t(z) := (1 - t)f(z) + t h(z) = f(z)\\bigl(1 - t + t q(z)\\bigr)$は$t \\in (0, 1)$でも$\\gamma^*$上$0$にならない（$1 - t + t q = 0 \\implies q = -\\frac{1-t}{t} < 0$で矛盾）。あとは<!--ref:argument-products#thm-10-2|定理 {n}.2-->[定理 10.2](../chapters/ch10-argument-principle-and-rouche.md#thm-10-2)<!--/ref-->の証明とまったく同じ巻き数一定性を用いる！
2. $|z| = 1$では主役$-6z$（$|3 + z^4| \\le 4 < 6$）、$|z| = 2$では主役$z^4$（$|-6z + 3| \\le 15 < 16$）。
:::

::: details 解答
1. まず$\\gamma^*$上の任意の点$z$で$f(z) \\ne 0$かつ$h(z) \\ne 0$である。実際、もし$f(z) = 0$ならば仮定は$|h(z)| < |h(z)|$となって矛盾し、同様に$h(z) = 0$でも$|f(z)| < |f(z)|$で矛盾する。

   $t \\in [0, 1]$に対し$f_t(z) := (1 - t)f(z) + t h(z)$とおく。もしある$(t, z) \\in [0, 1] \\times \\gamma^*$で$f_t(z) = 0$になったと仮定すると、$t = 0$なら$f(z) = 0$、$t = 1$なら$h(z) = 0$で直ちに矛盾するから$0 < t < 1$である。このとき$(1 - t)f(z) = -t h(z)$より
   $$
   \\begin{aligned}
   |f(z) - h(z)|
   &= \\left|f(z) + \\frac{1 - t}{t}f(z)\\right| \\\\
   &= |f(z)| + \\frac{1 - t}{t}|f(z)| \\\\
   &= |f(z)| + |h(z)|
   \\end{aligned}
   $$
   となり、厳密不等号$|f(z) - h(z)| < |f(z)| + |h(z)|$に反する（幾何学的には$\\frac{h(z)}{f(z)} \\notin (-\\infty, 0]$、つまり街灯$0$から見て$f(z)$と$h(z)$を結ぶ線分が$0$を通らないことを意味する）。

   よってすべての$(t, z) \\in [0, 1] \\times \\gamma^*$で$f_t(z) \\ne 0$であり、<!--ref:argument-products#thm-10-2|定理 {n}.2-->[定理 10.2](../chapters/ch10-argument-principle-and-rouche.md#thm-10-2)<!--/ref-->の証明と同様に$I(t) := \\frac{1}{2\\pi i}\\int_\\gamma \\frac{f_t'(z)}{f_t(z)}\\,dz$は$[0, 1]$上の連続な整数値関数として定数となり、$I(0) = I(1)$が従う。$\\overline{D(z_0, r)} \\subset U$の少し外側に有界単連結領域$\\Omega$（$\\overline{\\Omega} \\subset U$）をとれば$f, h \\not\\equiv 0$ゆえ零点有限性が成り立ち、偏角の原理（<!--ref:argument-products#thm-10-1|定理 {n}.1-->[定理 10.1](../chapters/ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->）より$f$と$h$は$D(z_0, r)$内に重複度込みで同数の零点を持つ。

2. $Q(z) = z^4 - 6z + 3$は$4$次多項式ゆえ$\\mathbb{C}$全体に重複度込みでちょうど$4$個の零点を持つ。
   - **$|z| = 1$上**：$f_1(z) := -6z$、$g_1(z) := z^4 + 3$とおくと$|g_1(z)| \\le 1 + 3 = 4 < 6 = |f_1(z)|$。よってルーシェの定理より$D(0, 1)$内には$f_1(z) = -6z$と同数、すなわち**$1$個**の零点がある（しかも実軸上で$Q(0) = 3 > 0,\\ Q(1) = -2 < 0$ゆえそれは$(0, 1)$内の実根である）。
   - **$|z| = 2$上**：$f_2(z) := z^4$、$g_2(z) := -6z + 3$とおくと、標準形でも$|g_2(z)| \\le 6\\cdot 2 + 3 = 15 < 16 = |f_2(z)|$が成り立ち、対称形（$h = Q$）では$|Q(z) - f_2(z)| = |-6z + 3| \\le 15 < 16 + |Q(z)|$とさらに余裕をもって成立する。$f_2(z) = z^4$は$D(0, 2)$内に重複度込みで$4$個の零点を持つため、$Q$も$D(0, 2)$内に**$4$個**すべての零点を持つ。

   また$|z| = 1,\\ 2$上に零点はないから、円環$1 < |z| < 2$には$4 - 1 = 3$個の零点が存在し、$|z| \\ge 2$には$0$個である。$\\blacksquare$
:::

---

<a id="exr-10-3"></a>
### 問題 10.3（証明｜★★☆）
ルーシェの定理（<!--ref:argument-products#thm-10-2|定理 {n}.2-->[定理 10.2](../chapters/ch10-argument-principle-and-rouche.md#thm-10-2)<!--/ref-->）を用いて、定数でない正則関数が値の近傍をちょうど重複度個だけ覆うこと（**局所$m$対$1$性**と**開写像定理**）を証明せよ。

領域$\\Omega \\subset \\mathbb{C}$上で正則な非定数関数$f$、点$z_0 \\in \\Omega$、および$w_0 := f(z_0)$に対し、$g(z) := f(z) - w_0$の$z_0$における零点位数を$m := \\operatorname{ord}_{z_0}(f - w_0) \\in \\mathbb{N}$とおく。

1. 十分小さい$r > 0$（$\\overline{D(z_0, r)} \\subset \\Omega$）を選べば、$m = 1$の場合も含め、閉円板から中心を除いた全域$\\overline{D(z_0, r)} \\setminus \\{z_0\\}$上で$f(z) - w_0 \\ne 0$かつ$f'(z) \\ne 0$となることを証明せよ。
2. (1)の$r > 0$に対し$\\mu := \\min_{z \\in C(z_0, r)}|f(z) - w_0| > 0$とおく。任意の$w \\in D(w_0, \\mu)$に対して、方程式$f(z) = w$は$D(z_0, r)$内に重複度込みでちょうど$m$個の解を持ち、とくに$w \\ne w_0$ならばそれらは**相異なる$m$個の単純解**であることを証明せよ。
3. (2)から、領域$\\Omega$上の非定数正則関数$f$は任意の開集合$U \\subset \\Omega$を$\\mathbb{C}$の開集合$f(U)$へ移すこと（**開写像定理**）を導き、さらに$\\operatorname{ord}_{z_0}(f - w_0) = 1 \\iff f'(z_0) \\ne 0$を確認したうえで、それが「$z_0$の十分小さい近傍で$f$が単射になる」ための十分条件であることも示せ。

::: details ヒント
1. 零点の孤立性（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）を$f(z) - w_0 \\not\\equiv 0$および$f'(z) \\not\\equiv 0$の両方に適用して、開円板$D(z_0, r_2) \\subset \\Omega$内の$D^*(z_0, r_2)$上で両者が非零となる$r_2 > 0$を得たあと、境界$C(z_0, r)$上でも非零にするため$r := r_2/2$ととる。
2. (1)より$C(z_0, r) \\subset \\overline{D(z_0, r)} \\setminus \\{z_0\\}$上で$f(z) - w_0 \\ne 0$ゆえ$\\mu > 0$が保証される。$f(z) - w = \\bigl(f(z) - w_0\\bigr) + (w_0 - w)$とおき、$|w_0 - w| < \\mu \\le |f(z) - w_0|$（$z \\in C(z_0, r)$）のもとでルーシェの定理を適用する。$w \\ne w_0$での単純解性は$D^*(z_0, r)$で$f'(z) \\ne 0$による。
3. 任意の$z_0 \\in U$に対し(2)を適用すれば$D(w_0, \\mu) \\subset f(D(z_0, r)) \\subset f(U)$。$m = 1 \\iff f'(z_0) \\ne 0$は$z_0$でのテイラー展開の$1$次係数を見れば分かる。$m = 1$のときは$D(w_0, \\mu)$の各$w$に対し$D(z_0, r)$内の逆像がちょうど$1$個ゆえ、開近傍$U_0 := D(z_0, r) \\cap f^{-1}(D(w_0, \\mu))$上で$f$は単射になる！
:::

::: details 解答
1. $f$は領域$\\Omega$上で定数でないため、$f(z) - w_0 \\not\\equiv 0$かつ$f'(z) \\not\\equiv 0$である。<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->（零点の孤立性）を$f - w_0$と$f'$へ適用すると、十分小さい$r_1 > 0$で$D(z_0, r_1) \\subset \\Omega$かつ$D^*(z_0, r_1)$上に$f - w_0$の零点がないようにでき、また十分小さい$r_2 \\in (0, r_1]$を選べば$D^*(z_0, r_2)$上に$f'$の零点もない。ここで$r := r_2/2 > 0$とおくと、$\\overline{D(z_0, r)} \\subset D(z_0, r_2) \\subset \\Omega$が成り立つから、$\\overline{D(z_0, r)} \\setminus \\{z_0\\} \\subset D^*(z_0, r_2)$の全域で$f(z) - w_0 \\ne 0$かつ$f'(z) \\ne 0$である（この構成はすべての$m \\in \\mathbb{N}$で同様に成り立つ）。

2. (1)より$C(z_0, r) \\subset \\overline{D(z_0, r)} \\setminus \\{z_0\\}$上で$f(z) - w_0 \\ne 0$であるから、コンパクト集合$C(z_0, r)$上で連続な$|f(z) - w_0|$は正の最小値$\\mu := \\min_{z \\in C(z_0, r)}|f(z) - w_0| > 0$をとる。

   いま任意の$w \\in D(w_0, \\mu)$をとる。$C(z_0, r)$上のすべての$z$で
   $$
   |w_0 - w| < \\mu \\le |f(z) - w_0|
   $$
   が成り立つため、$\\bigl(f(z) - w_0\\bigr) + (w_0 - w) = f(z) - w$へルーシェの定理（<!--ref:argument-products#thm-10-2|定理 {n}.2-->[定理 10.2](../chapters/ch10-argument-principle-and-rouche.md#thm-10-2)<!--/ref-->）を適用できる。$f(z) - w_0$の$D(z_0, r)$内の零点は$z_0$（重複度$m$）のみゆえ、$f(z) - w$も$D(z_0, r)$内に重複度込みでちょうど$m$個の零点を持つ。

   とくに$w \\ne w_0$のときは$z = z_0$は解でないため、解はすべて$D^*(z_0, r)$に属する。しかし(1)より$D^*(z_0, r)$上で$f'(z) \\ne 0$であるから、任意の解$z_1 \\in D^*(z_0, r)$に対し$(f - w)'(z_1) = f'(z_1) \\ne 0$となり、重複度は必ず$1$である。したがって$f(z) = w$は$D(z_0, r)$内に相異なるちょうど$m$個の単純解を持つ。

3. $U \\subset \\Omega$を空でない開集合とし（空集合なら自明）、任意の点$w_0 \\in f(U)$をとる。すると$w_0 = f(z_0)$となる$z_0 \\in U$が存在する。$U$は開集合ゆえ(1), (2)で$\\overline{D(z_0, r)} \\subset U$となる$r > 0$と$\\mu > 0$をとると、任意の$w \\in D(w_0, \\mu)$に対して$f(z) = w$の解が$D(z_0, r) \\subset U$内に少なくとも$1$個（重複度を込めて$m$個）存在するため、$D(w_0, \\mu) \\subset f(U)$となる。すなわち$f(U)$の各点は内点であり、$f(U)$は開集合である。

   また$z_0$におけるテイラー展開$f(z) - w_0 = \\sum_{n=1}^\\infty \\frac{f^{(n)}(z_0)}{n!}(z - z_0)^n$の最初の非零項の次数が$m = \\operatorname{ord}_{z_0}(f - w_0)$であることから、$m = 1 \\iff f'(z_0) \\ne 0$が成り立つ。このとき(2)の$r > 0$と$\\mu > 0$のもとで、$f$の連続性より$U_0 := D(z_0, r) \\cap f^{-1}(D(w_0, \\mu))$は$z_0$を含む開集合であり、任意の$w \\in D(w_0, \\mu)$に対して$f(z) = w$は$D(z_0, r)$内に（よって$U_0$内にも）重複度込みでちょうど$1$個の解しか持たないから、$f$は$U_0$上で単射である。$\\blacksquare$
:::

---

<a id="exr-10-4"></a>
### 問題 10.4（証明｜★★★）
ルーシェの定理（<!--ref:argument-products#thm-10-2|定理 {n}.2-->[定理 10.2](../chapters/ch10-argument-principle-and-rouche.md#thm-10-2)<!--/ref-->）の重要な帰結である**アドルフ・フルヴィッツ**（Adolf Hurwitz）の**フルヴィッツの定理**（Hurwitz's theorem）を証明しよう。領域$\\Omega \\subset \\mathbb{C}$上で正則な関数列$\\{f_n\\}_{n=1}^\\infty$が、$\\Omega$上の正則関数$f$に広義一様収束すると仮定する。

1. $f \\not\\equiv 0$であり、点$z_0 \\in \\Omega$が$f$の$m$位の零点（$m \\in \\mathbb{N}$）であるとする。$\\overline{D(z_0, r)} \\subset \\Omega$かつ$\\overline{D(z_0, r)} \\setminus \\{z_0\\}$上に$f$の零点が存在しないような半径$r > 0$（存在することも確認せよ）を$1$つとるとき、ある番号$N \\in \\mathbb{N}$が存在して、すべての$n \\ge N$に対し$f_n$は$D(z_0, r)$内に重複度込みでちょうど$m$個の零点を持つことを証明せよ。
2. すべての$n \\in \\mathbb{N}$に対し$f_n$が$\\Omega$上で一度も$0$にならないとき、極限$f$は「$\\Omega$上で一度も$0$にならない」か「$\\Omega$上で恒等的に$0$」のいずれか一方に限ることを証明せよ。
3. (2)から「恒等的に$0$」を除けないこと、および「$\\Omega$の連結性」を外すと破綻することを具体例で示せ。
4. すべての$n \\in \\mathbb{N}$に対し$f_n\\colon \\Omega \\to \\mathbb{C}$が単射ならば、$f$は「$\\Omega$上で単射」か「$\\Omega$上で定数関数」のいずれか一方に限ることを証明せよ。

::: details ヒント
1. 零点の孤立性（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）で許容半径の存在を示したのち、条件を満たす任意の$r > 0$を固定し、$C(z_0, r)$上の$\\mu := \\min |f| > 0$に対して十分大きい$n$で$g_n := f_n - f$へルーシェの定理を適用する。
2. $f \\not\\equiv 0$かつ$f(z_0) = 0$と仮定して(1)から矛盾を導く。
3. $f_n(z) = \\frac{1}{n}e^z$、および非連結開集合$D(0, 1) \\cup D(3, 1)$上の例を用いる。
4. 任意の$a \\in \\Omega$を固定し、連結領域$\\Omega \\setminus \\{a\\}$（<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](../chapters/ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(1)）上で$h_n(z) := f_n(z) - f_n(a)$に(2)を適用する。
:::

::: details 解答
1. $f$は領域$\\Omega$上で正則かつ$f \\not\\equiv 0$ゆえ、<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->により零点$z_0$は孤立する。よってある$R > 0$で$D(z_0, R) \\subset \\Omega$かつ$D^*(z_0, R)$上に$f$の零点がないから、たとえば$R/2$が条件を満たす（存在確認）。

   次に、$\\overline{D(z_0, r)} \\subset \\Omega$かつ$\\overline{D(z_0, r)} \\setminus \\{z_0\\}$上に$f$の零点がないような**任意の許容半径$r > 0$を$1$つ固定する**。コンパクトな円周$C(z_0, r)$上で連続な$|f|$は正の最小値$\\mu := \\min_{z \\in C(z_0, r)}|f(z)| > 0$をとる。$f_n \\to f$は$C(z_0, r)$上一様収束するから、この固定した$r$に応じて十分大きい番号$N \\in \\mathbb{N}$を選べば、すべての$n \\ge N$で
   $$
   \\sup_{z \\in C(z_0, r)}|f_n(z) - f(z)| < \\mu.
   $$
   よって各$n \\ge N$で$g_n := f_n - f$は$C(z_0, r)$上で$|g_n(z)| < \\mu \\le |f(z)|$を満たす。ルーシェの定理（<!--ref:argument-products#thm-10-2|定理 {n}.2-->[定理 10.2](../chapters/ch10-argument-principle-and-rouche.md#thm-10-2)<!--/ref-->の閉円板版）により、すべての$n \\ge N$に対し$f_n = f + g_n$は$D(z_0, r)$内に$f$と同数、すなわち重複度込みでちょうど$m$個の零点を持つ。

2. 背理法で示す。$f \\not\\equiv 0$かつある$z_0 \\in \\Omega$で$f(z_0) = 0$と仮定すると、$m := \\operatorname{ord}_{z_0}(f) \\in \\mathbb{N}$である。(1)よりある許容半径$r > 0$と$N \\in \\mathbb{N}$が存在し、$n \\ge N$で$f_n$は$D(z_0, r) \\subset \\Omega$内に$m \\ge 1$個の零点を持つことになり、$f_n$の無零点性に矛盾する。

3. 以下の$2$例で確かめる。
   - **恒等的に$0$の例**：$\\Omega = \\mathbb{C}$上で$f_n(z) := \\frac{1}{n}e^z$は常に非零（<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->(1)）だが、任意のコンパクト集合$K \\subset \\mathbb{C}$で$\\sup_K|f_n| = \\frac{1}{n}\\max_K|e^z| \\to 0$ゆえ$f \\equiv 0$へ広義一様収束する。
   - **非連結の反例**：$U := D(0, 1) \\cup D(3, 1)$上で$D(0, 1)$で$\\frac{1}{n}$、$D(3, 1)$で$1$と定める$f_n$は常に非零かつ一様収束するが、極限$f$は$D(0, 1)$で$0$、$D(3, 1)$で$1$となり零点を持ちつつ恒等的に$0$ではない。

4. $f$が単射でないと仮定し、相異なる$2$点$a, b \\in \\Omega$で$f(a) = f(b)$とする。$\\Omega' := \\Omega \\setminus \\{a\\}$は<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](../chapters/ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(1)より連結領域であり、$h_n(z) := f_n(z) - f_n(a)$は$f_n$の単射性から$\\Omega'$上一度も$0$にならない。任意のコンパクト集合$K \\subset \\Omega'$に対し$K \\cup \\{a\\} \\subset \\Omega$もコンパクトゆえ、$f_n \\to f$の広義一様収束から
   $$
   \\begin{aligned}
   &\\sup_{z \\in K}\\bigl|h_n(z) - \\bigl(f(z) - f(a)\\bigr)\\bigr| \\\\
   &\\quad \\le \\sup_{z \\in K}|f_n(z) - f(z)| + |f_n(a) - f(a)|
   \\xrightarrow{n \\to \\infty} 0.
   \\end{aligned}
   $$
   ゆえに$h_n$は連結領域$\\Omega'$上で$h(z) := f(z) - f(a)$へ広義一様収束する。$b \\in \\Omega'$で$h(b) = 0$ゆえ(2)より$\\Omega'$全体で$h \\equiv 0$、すなわちすべての$z \\in \\Omega$で$f(z) = f(a)$（定数）である。$\\blacksquare$
:::
`,t={"fig-10-01":$};export{t as figures,m as rawExerciseMarkdown,r as rawMarkdown};
