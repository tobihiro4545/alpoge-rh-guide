const $=`# 第<!--chnum:mass-inner-product-theta-->65<!--/chnum-->章 質量重み付き内積と二つの保型形式——総定値群から上半平面のテータ級数へ

前章<!--ref:algebraic-automorphic-forms#sec-64-3|第{n}章 §{n}.3-->[第64章 §64.3](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-3)<!--/ref-->ではガウス整数環上の$2$類$L_1, L_2$が$X_{K_0} = \\{x_1, x_2\\}$と安定化群位数$\\#\\Gamma_1 = 16,\\ \\#\\Gamma_2 = 8$を与えることを見、続く<!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 §{n}.4 定理 {n}.2-->[第64章 §64.4 定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->で総定値ユニタリ群上の代数的保型形式空間$M(K, W)$が代表元ごとの固定部分空間の直和$\\bigoplus_{i=1}^t W^{\\Gamma_i}$に分解し、上の$2$類では自明表現で$M(K_0, \\mathbb{C}) \\cong \\mathbb{C}^2$となることを証明した。

しかし空間を直和へ分けただけでは、異なる類や異なるレベル$K$の間を比べる「計量」がまだ定まらない。実際$M(K_0, \\mathbb{C}) \\cong \\mathbb{C}^2$上で定数形式$\\mathbf{1} = (1, 1)$と組$f_0 := (2, -1)$を比べると、重みを付けない単純和では$1 \\cdot 2 + 1 \\cdot (-1) = 1 \\ne 0$となり、さらにレベル$K$を細かくして$1$つの類が複数点に分裂すれば単純和の値自体が変わってしまう。ところが各類に安定化群位数の逆数$\\frac{1}{16}, \\frac{1}{8}$を重みに付けて足すと

$$
\\frac{2}{16} - \\frac{1}{8} = 0
$$

となって$f_0$は$\\mathbf{1}$と直交し、さらに同じ重みで<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->の格子テータ級数を組み合わせた関数

$$
\\frac{2}{16}\\,\\theta_{L_1}(\\tau) - \\frac{1}{8}\\,\\theta_{L_2}(\\tau)
= \\frac{1}{8}\\bigl(\\theta_{L_1}(\\tau) - \\theta_{L_2}(\\tau)\\bigr)
= \\frac{1}{2}e(\\tau) + \\cdots
$$

を作ると、定数項が消えるだけでなく上半平面$\\mathbb{H}$上で重さ$2$の反転則$\\tau \\mapsto -\\frac{1}{20\\tau}$が現れる。

なぜ大域非同型な$2$つの格子$L_1, L_2$のテータ級数が**共通の反転則**をもつのか。そしてなぜ安定化群位数の逆数$\\frac{1}{\\#\\Gamma_i}$と体積因子$\\operatorname{vol}(K)$を掛けると、レベル$K$を細かくしても不変な内積が定まり、定数形式との直交性が定数項の消滅に対応するのか。本章は第XII部の結びとして**質量重み付き内積**とレベル精密化不変性を証明し（<!--ref:mass-inner-product-theta#sec-65-1|§{n}.1-->[§65.1](#sec-65-1)<!--/ref-->）、古典的モジュラー形式との構造比較（<!--ref:mass-inner-product-theta#sec-65-2|§{n}.2-->[§65.2](#sec-65-2)<!--/ref-->）と$1$変数テータ写像$\\Theta$の具体例（<!--ref:mass-inner-product-theta#sec-65-3|§{n}.3-->[§65.3](#sec-65-3)<!--/ref-->）を通じて、以後のテータリフト鎖で使う基盤とこの模型の射程を確定する。

---

<a id="sec-65-1"></a>
## §65.1 質量と重み付き内積

::: prereq
### 第2変数線形のエルミート内積規約 | <!--ref:lattice-theta-poincare#def-61-1|第{n}章 定義 {n}.1-->[第61章 定義 61.1](./ch61-lattice-theta-and-poincare-series.md#def-61-1)<!--/ref-->
第$1$変数反線形・第$2$変数線形の複素内積の正定値性とエルミート対称性の規約。

### 主合同部分群の近傍基・二重剰余類の有限性と直和分解 | <!--ref:algebraic-automorphic-forms#sec-64-1|第{n}章 §{n}.1-->[第64章 §64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-64-1|§{n}.2 定理 {n}.1-->[§64.2 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#def-64-2|§{n}.4 定義 {n}.2-->[§64.4 定義 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#def-64-2)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-64-2|定理 {n}.2-->[定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->
主合同部分群$\\{K_0(M)\\}_{M \\in \\mathbb{N}}$からなる単位元の開近傍基、固定レベル$K$での$X_K$と$\\Gamma_i$の有限性、および直和分解$M(K, W) \\cong \\bigoplus_{i=1}^t W^{\\Gamma_i}$。
:::

### 安定化群の位数逆数が自然な重みになる理由

有限次元空間$M(K, W)$上に自然な内積を定めよう。<!--ref:lattice-theta-poincare#def-61-1|第{n}章 定義 {n}.1-->[第61章 定義 61.1](./ch61-lattice-theta-and-poincare-series.md#def-61-1)<!--/ref-->で導入したピーターソン内積に合わせ、本書ではすべてのエルミート内積を**第$1$変数反線形・第$2$変数線形**に統一する。表現空間$W$には$G(F)$-不変な正定値エルミート内積$\\langle \\cdot, \\cdot \\rangle_W$、すなわちすべての$\\gamma \\in G(F)$と$w_1, w_2 \\in W$に対して

$$
\\bigl\\langle \\rho(\\gamma)w_1,\\ \\rho(\\gamma)w_2 \\bigr\\rangle_W = \\langle w_1, w_2 \\rangle_W
$$

を満たす内積が存在して$1$つ固定されていると仮定する（たとえば自明表現$\\mathbb{C}$の標準内積$\\overline{z_1}z_2$や、<!--ref:algebraic-automorphic-forms#sec-64-4|第{n}章 §{n}.4-->[第64章 §64.4](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-4)<!--/ref-->の$S_3$模型の$W_{\\mathrm{std}} \\subset \\mathbb{C}^3$における標準内積である）。

前章<!--ref:algebraic-automorphic-forms#sec-64-4|第{n}章 §{n}.4-->[第64章 §64.4](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-4)<!--/ref-->末尾の$S_3 \\curvearrowright \\Omega = \\{0, 1\\}^3$に戻り、なぜ各軌道$\\tilde{x}_m$の寄与を単純和でも確率平均$\\frac{1}{4}\\sum_{m=0}^3$でもなく、**安定化群の位数の逆数$\\frac{1}{\\#\\Gamma_m}$を重みにして足すのか**を確かめよう。自明表現$W = \\mathbb{C}$における定数関数$\\mathbf{1}(b) \\equiv 1$に対し、各軌道に$\\frac{1}{\\#\\Gamma_m}$を掛けて足すと

$$
\\frac{1}{6} + \\frac{1}{2} + \\frac{1}{2} + \\frac{1}{6} = \\frac{4}{3} = \\frac{8}{6} = \\frac{\\#\\Omega}{\\#S_3}
$$

となり、平均$1$にはならない。理由は明快である。各軌道$\\Gamma \\cdot \\tilde{x}_m$上では等変性と$W$の内積の$\\Gamma$-不変性から$\\langle f_1(b), f_2(b)\\rangle_W$が一定値$\\langle f_1(\\tilde{x}_m), f_2(\\tilde{x}_m)\\rangle_W$をとり、しかも軌道点数$\\#(\\Gamma \\cdot \\tilde{x}_m) = \\frac{\\#\\Gamma}{\\#\\Gamma_m}$を掛けると$\\frac{1}{\\#\\Gamma}$と約分されて重み$\\frac{1}{\\#\\Gamma_m}$になる。実際、位数$2$の安定化群をもつ$\\tilde{x}_1, \\tilde{x}_2$の各軌道は、位数$6$の安定化群をもち各$1$点からなる$\\tilde{x}_0, \\tilde{x}_3$の軌道の$3$倍にあたる$3$点ずつを$\\Omega$内で代表しているため、$\\frac{1}{\\#\\Gamma_m}$の重みを付けることで初めて上階の集合$\\Omega$全体の一様な和$\\frac{1}{\\#\\Gamma}\\sum_{b \\in \\Omega}\\langle f_1(b), f_2(b)\\rangle_W$に一致する（一般の等式と正規直交基底の計算例は<!--ex:algebraic-automorphic-forms#exr-64-2|第{n}章 問題 {n}.2-->[第64章 問題 64.2](../exercises/ex64.md#exr-64-2)<!--/ex-->）。

### 体積因子と質量重み付き内積

同じ理由から、レベル$K$を別の部分群へ細かくするときも注意が要る。$K \\subseteq K_0$で指数$[K_0 : K]$だけレベルを細かくすると、自然な写像$G_f / K \\to G_f / K_0$において右の$1$点$g K_0$の上に$[K_0 : K]$個の点$g u K$（$u \\in K_0$）が載って空間が膨張するため、同じ関数をどちらのレベルで測っても同じ内積値を保つには、レベル$K$の**体積因子**$\\operatorname{vol}(K)$を掛ける必要がある。ここで$1$点$g K_0$の上にある$G_f / K$の繊維の点数$[K_0 : K]$と、その繊維を$g K_0$の安定化群$G(F) \\cap g K_0 g^{-1}$で割った軌道の個数（対応する$X_{K_0}$の$1$つの類の上にある$X_K$の類の個数であり、$X_K$全体の類数ではない）とを混同してはならない。抽象的な場合分けとして、指数$[K_0 : K] = 4$（$\\operatorname{vol}(K) = \\frac{1}{4}$）の細分で、位数$16$の安定化群をもっていた$X_{K_0}$のある$1$類の代表点$g K_0$の上に載る$G_f / K$の$4$点を考えよう。もし位数$16$の安定化群がこの$4$点を推移的に動かすなら、その$1$類の上にある$X_K$の類は$1$つのままで安定化群の位数が$\\frac{16}{4} = 4$へ縮み、重みは$\\frac{1/4}{4} = \\frac{1}{16}$となる。逆に$4$点すべてを固定するなら、その$1$類の上で$X_K$の$4$つの類へ分かれる代わりに各安定化群の位数は$16$のまま保たれ、重みの和は$4 \\times \\frac{1/4}{16} = \\frac{1}{16}$となる。いずれの場合も元の類$1$つ分の重み$\\frac{1}{16}$が正確に保たれるのである。基準レベル$K_0 \\subset G_f$を固定して$\\operatorname{vol}(K_0) := 1$と正規化すると、$K \\subseteq K_0$のときの体積は$\\operatorname{vol}(K) := [K_0 : K]^{-1}$、一般のコンパクト開部分群$K \\subset G_f$に対しては共通の開部分群$K \\cap K_0$を介した指数比

$$
\\operatorname{vol}(K) := \\frac{[K : K \\cap K_0]}{[K_0 : K \\cap K_0]} > 0
$$

となる（<!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 §{n}.2 定理 {n}.1-->[第64章 §64.2 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref--> (4)と同様に、$K \\cap K_0$は$K$と$K_0$の双方で有限指数をもつ開部分群である）。

<a id="def-65-1"></a>
> **定義 65.1（代数的保型形式の質量重み付き内積）**
> 基準のコンパクト開部分群$K_0 \\subset G_f$（$\\operatorname{vol}(K_0) := 1$）と、$W$上の$G(F)$-不変な正定値エルミート内積$\\langle \\cdot, \\cdot \\rangle_W$（第$1$変数反線形・第$2$変数線形）を固定する。任意のレベル$K \\subset G_f$と$X_K = \\{x_1, \\dots, x_t\\}$の代表元$g_1, \\dots, g_t$（安定化群$\\Gamma_i = G(F) \\cap g_i K g_i^{-1}$）に対し、$f_1, f_2 \\in M(K, W)$の**質量重み付き内積**を
>
> $$
> \\langle f_1, f_2 \\rangle_K := \\operatorname{vol}(K) \\sum_{i=1}^t \\frac{1}{\\#\\Gamma_i}\\,\\bigl\\langle f_1(g_i), f_2(g_i) \\bigr\\rangle_W
> \\tag{65.1}
> $$
>
> と定める（とくに$K \\subseteq K_0$では各類の重みが$\\frac{[K_0 : K]^{-1}}{\\#\\Gamma_i}$となる）。

<a id="thm-65-1"></a>
> **定理 65.1（内積の代表元不変性・正定値性とレベル精密化の整合性）**
>
> 1. **代表元不変性と正定値性**：式(65.1)の右辺は代表元$g_1, \\dots, g_t$の選び方に依らず、$M(K, W)$上の第$1$変数反線形・第$2$変数線形の正定値エルミート内積を定める。
> 2. **レベル精密化に対する不変性**：コンパクト開部分群の包含$K \\subseteq K' \\subseteq G_f$に対し、$M(K', W) \\subseteq M(K, W)$かつ$\\operatorname{vol}(K') = [K' : K]\\operatorname{vol}(K)$が成り立ち、任意の$f_1, f_2 \\in M(K', W)$について
>
>    $$
>    \\langle f_1, f_2 \\rangle_K = \\langle f_1, f_2 \\rangle_{K'}
>    $$
>
>    が成立する。したがって任意の滑らかな形式$f_1, f_2 \\in M^\\infty(W)$に対し、両者がともに右不変となる共通レベル$K$を選んで$\\langle f_1, f_2 \\rangle := \\langle f_1, f_2 \\rangle_K$と定めれば、値は共通レベル$K$の選び方に依らず$M^\\infty(W)$上の正定値エルミート内積を与える。

**証明.** **(1)** $X_K$の別の代表元$g_i' = \\gamma_i g_i k_i$（$\\gamma_i \\in G(F),\\ k_i \\in K$）をとる（$X_K$の並び替えは有限和を変えない）。<!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref--> (2)より$\\#\\Gamma_i' = \\#\\Gamma_i$、<!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 §{n}.4 定理 {n}.2-->[第64章 §64.4 定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref--> (2)より$f_\\ell(g_i') = \\rho(\\gamma_i)f_\\ell(g_i)$（$\\ell = 1, 2$）であり、$\\langle \\cdot, \\cdot \\rangle_W$の$G(F)$-不変性から

$$
\\begin{aligned}
\\frac{1}{\\#\\Gamma_i'}\\bigl\\langle f_1(g_i'), f_2(g_i') \\bigr\\rangle_W
&= \\frac{1}{\\#\\Gamma_i}\\bigl\\langle \\rho(\\gamma_i)f_1(g_i),\\ \\rho(\\gamma_i)f_2(g_i) \\bigr\\rangle_W \\\\
&= \\frac{1}{\\#\\Gamma_i}\\bigl\\langle f_1(g_i), f_2(g_i) \\bigr\\rangle_W
\\end{aligned}
$$

が成り立つため、和は代表元に依らない。第$1$変数反線形性・第$2$変数線形性・エルミート対称性$\\overline{\\langle f_1, f_2 \\rangle_K} = \\langle f_2, f_1 \\rangle_K$は$\\langle \\cdot, \\cdot \\rangle_W$の性質と$\\operatorname{vol}(K), \\#\\Gamma_i > 0$から直ちに従う。さらに$\\langle f, f \\rangle_K = 0$ならばすべての$i$で$\\langle f(g_i), f(g_i) \\rangle_W = 0$ゆえ$f(g_i) = 0$となり、<!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 定理 {n}.2-->[第64章 定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref--> (1)の単射性から$f = 0$を得る。

**(2)** $K \\subseteq K'$より右$K'$-不変な写像は右$K$-不変ゆえ$M(K', W) \\subseteq M(K, W)$である。また$D := K \\cap K_0$とおくと$D \\subseteq K \\subseteq K'$かつ$D \\subseteq K_0$が成り立つため（$D \\subseteq K' \\cap K_0$より$\\frac{[K' : K' \\cap K_0]}{[K_0 : K' \\cap K_0]} = \\frac{[K' : D]}{[K_0 : D]}$）、指数の乗法性より

$$
\\begin{aligned}
\\operatorname{vol}(K')
&= \\frac{[K' : D]}{[K_0 : D]} \\\\
&= \\frac{[K' : K][K : D]}{[K_0 : D]} \\\\
&= [K' : K]\\operatorname{vol}(K)
\\end{aligned}
$$

を得る。

いま各類$y_j \\in X_{K'}$の上に載る$X_K$の類を繊維ごとに軌道分割で数え直す。$X_{K'} = \\{y_1, \\dots, y_m\\}$の代表元$g_1, \\dots, g_m$（安定化群$\\Gamma_j' := G(F) \\cap g_j K' g_j^{-1}$）および$n := [K' : K] < \\infty$の左剰余類分解$K' = \\bigsqcup_{a=1}^n u_a K$（$u_a \\in K'$）を固定し、各$1 \\le j \\le m$に対して左剰余類空間$G_f / K$の$n$点部分集合

$$
\\mathcal{F}_j := \\bigl\\{g_j u_1 K,\\ \\dots,\\ g_j u_n K\\bigr\\} \\subset G_f / K
$$

を考える。$G_f = \\bigsqcup_{j=1}^m G(F) g_j K'$かつ各$g_j K' = \\bigsqcup_{a=1}^n g_j u_a K$ゆえ、任意の$z \\in G_f / K$はある$j$と$\\gamma \\in G(F)$により$\\gamma \\cdot \\mathcal{F}_j$に属する。

ここで$\\gamma \\in G(F)$と$a, b \\in \\{1, \\dots, n\\}$について$\\gamma(g_j u_a K) = g_{j'} u_b K$が成り立つと、右から$K'$を掛けて$\\gamma g_j K' = g_{j'} K'$を得るため、必ず$j = j'$かつ$\\gamma \\in \\Gamma_j'$となる。とくに$\\Gamma_j'$は$\\mathcal{F}_j$を左から保ち、$\\mathcal{F}_j$の$\\Gamma_j'$-軌道分解$\\mathcal{F}_j = \\bigsqcup_{s=1}^{r_j} \\mathcal{O}_{j, s}$がそのまま$y_j$の上にある$X_K$の繊維$\\{x_{j, 1}, \\dots, x_{j, r_j}\\}$との$1$対$1$対応を与える。

各軌道$\\mathcal{O}_{j, s}$の代表$g_{j, s} K = g_j u_{a_s} K$をとると、$G(F)$内の安定化群$\\Gamma_{j, s} = G(F) \\cap g_{j, s} K g_{j, s}^{-1}$はすべて$\\Gamma_j'$に含まれるから、$\\Gamma_{j, s} = \\operatorname{Stab}_{\\Gamma_j'}(g_{j, s} K)$に一致する。全射$\\Gamma_j' \\to \\mathcal{O}_{j, s}$（$\\gamma \\mapsto \\gamma(g_{j, s}K)$）の各ファイバーは左剰余類$\\gamma\\Gamma_{j, s}$となって同じ大きさ$\\#\\Gamma_{j, s}$をもつため、$\\#\\mathcal{O}_{j, s} = \\#\\Gamma_j' / \\#\\Gamma_{j, s}$が成り立つ。よって$j$ごとに和をとると

$$
\\begin{aligned}
\\sum_{s=1}^{r_j} \\frac{1}{\\#\\Gamma_{j, s}}
&= \\frac{1}{\\#\\Gamma_j'} \\sum_{s=1}^{r_j} \\#\\mathcal{O}_{j, s} \\\\
&= \\frac{\\#\\mathcal{F}_j}{\\#\\Gamma_j'} \\\\
&= \\frac{[K' : K]}{\\#\\Gamma_j'}
\\end{aligned}
$$

を得る（同じ数え方をする有限群模型を<!--ex:mass-inner-product-theta#exr-65-1|問題 {n}.1-->[問題 65.1](../exercises/ex65.md#exr-65-1)<!--/ex-->で手計算する）。一方、$f_1, f_2 \\in M(K', W)$は右$K'$-不変かつ$u_{a_s} \\in K'$ゆえ$f_\\ell(g_{j, s}) = f_\\ell(g_j u_{a_s}) = f_\\ell(g_j)$（$\\ell = 1, 2$）が成り立つ。したがって

$$
\\begin{aligned}
\\langle f_1, f_2 \\rangle_K
&= \\operatorname{vol}(K) \\sum_{j=1}^m \\sum_{s=1}^{r_j} \\frac{1}{\\#\\Gamma_{j, s}}\\,\\bigl\\langle f_1(g_{j, s}), f_2(g_{j, s}) \\bigr\\rangle_W \\\\
&= \\operatorname{vol}(K) \\sum_{j=1}^m \\frac{[K' : K]}{\\#\\Gamma_j'}\\,\\bigl\\langle f_1(g_j), f_2(g_j) \\bigr\\rangle_W \\\\
&= \\operatorname{vol}(K') \\sum_{j=1}^m \\frac{1}{\\#\\Gamma_j'}\\,\\bigl\\langle f_1(g_j), f_2(g_j) \\bigr\\rangle_W \\\\
&= \\langle f_1, f_2 \\rangle_{K'}
\\end{aligned}
$$

が成立する。最後に$f_1, f_2 \\in M^\\infty(W)$がともに右不変となる任意の$2$つの共通レベル$K_a, K_b$をとると、$K_a \\cap K_b$も共通のコンパクト開部分群ゆえ上の等式を$2$回適用して

$$
\\langle f_1, f_2 \\rangle_{K_a} = \\langle f_1, f_2 \\rangle_{K_a \\cap K_b} = \\langle f_1, f_2 \\rangle_{K_b}
$$

となる。よって$M^\\infty(W)$上の正定値エルミート内積が定まる。$\\blacksquare$

ここで**ルーク・サーナウ**（Luke Sernau）らによる短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（「数体と類和」の箇所）との対応を整理しておこう。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の空間\`New.Space.forms\`では重みは任意の表現$W$ではなく各空間に所定の重み表現\`weightRep\`に固定されており、そこへ値をとる左$G(F)$-等変写像$f$に対し、右固定部分群$H_f := \\{h \\in G_f : f(gh) = f(g)\\ (\\forall g \\in G_f)\\}$が$G_f$の開部分群となる条件として滑らかさを定めている。この滑らかさの条件は、$W$をその所定の重み表現にとったときの<!--ref:algebraic-automorphic-forms#def-64-2|第{n}章 定義 {n}.2-->[第64章 定義 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#def-64-2)<!--/ref--> (2)の「あるコンパクト開部分群$K \\subset G_f$に対して右$K$-不変」と同値である。

実際、右$K$-不変なら$K \\subseteq H_f$より各$h \\in H_f$は$H_f$内の開近傍$hK$をもつため$H_f$は開であり、逆に$H_f$が開部分群なら単位元$1 \\in H_f$の基本開近傍としてある主合同部分群$K_0(M) \\subseteq H_f$がとれ、$K_0(M)$はコンパクト開部分群ゆえ右$K_0(M)$-不変となる。

この空間上で[\`[Ser26]\`](../references/bibliography.md#bib-ser26)は、複素数体$\\mathbb{C}$の環準同型$\\sigma$に関して第$1$変数$\\sigma$-半線形・第$2$変数線形な\`weightRep\`上の$G(F)$-不変形式に対するペアリング\`New.smoothPairing\`（展開補題\`smoothPairing_apply\`）を定義している。本節の式(65.1)は、$W$を所定の\`weightRep\`にとり、$\\sigma$を複素共役、不変形式を正定値エルミート内積$\\langle \\cdot, \\cdot \\rangle_W$とした場合に対応する。

さらに\`New.classAut\`は各類の安定化群を与え、類集合と安定化群が有限となる有限型の設定で$K \\subseteq K_0$かつ被積分関数が左$G(F)$-不変・右$K$-不変であるとき、安定化群位数の逆数を重みにした類和\`New.classSum\`に対する宣言\`New.classIntegral_eq_inv_smul_classSum\`は

$$
\\text{類積分} = [K_0 : K]^{-1} \\times \\text{類和}
$$

を示しており、定理 65.1 (2)の体積因子$\\operatorname{vol}(K) = [K_0 : K]^{-1}$にそのまま対応する。

---

<a id="sec-65-2"></a>
## §65.2 古典的モジュラー形式と総定値保型形式の構造比較

::: prereq
### モジュラー形式の零点公式とピーターソン内積による係数抽出 | <!--ref:valence-formula-eisenstein#thm-60-1|第{n}章 定理 {n}.1-->[第60章 定理 60.1](./ch60-valence-formula-and-eisenstein-series.md#thm-60-1)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-61-3|第{n}章 定理 {n}.3-->[第61章 定理 61.3](./ch61-lattice-theta-and-poincare-series.md#thm-61-3)<!--/ref-->
$\\mathrm{SL}_2(\\mathbb{Z})$上の重さ$k$のモジュラー形式に対する零点の位数公式、および偶数$k \\ge 4$の尖点形式に対するピーターソン内積によるフーリエ係数抽出。

### 二重剰余類・代数的保型形式の直和分解と質量重み付き内積 | <!--ref:algebraic-automorphic-forms#sec-64-3|第{n}章 §{n}.3-->[第64章 §64.3](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-3)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-64-1|§{n}.2 定理 {n}.1-->[§64.2 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-64-2|§{n}.4 定理 {n}.2-->[§64.4 定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->・<!--ref:mass-inner-product-theta#thm-65-1|§{n}.1 定理 {n}.1-->[§65.1 定理 65.1](#thm-65-1)<!--/ref-->
$X_{K_0}$の$2$類$L_1, L_2$、直和分解$M(K, W) \\cong \\bigoplus_{i=1}^t W^{\\Gamma_i}$（自明表現で$\\mathbb{C}^{X_K}$）、および代表元に依らない質量重み付き内積。
:::

### 古典的モジュラー形式との構造比較と内積の役割

第XI部の<!--ch:modular-forms-theta..lattice-theta-poincare-->[第59章](./ch59-lattice-theta-and-modular-forms.md)〜[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->で扱った上半平面上の古典的モジュラー形式と、第XII部の<!--ch:algebraic-automorphic-forms-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->〜本章で扱う総定値ユニタリ群上の代数的保型形式——これら「二つの保型形式」の対比を次の表に整理しよう。

| 比較項目 | 古典的モジュラー形式（第XI部の<!--ch:modular-forms-theta..lattice-theta-poincare-->[第59章](./ch59-lattice-theta-and-modular-forms.md)〜[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->） | 総定値代数的保型形式（第XII部の<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->） |
| :--- | :--- | :--- |
| 舞台と実素点の群 | $\\mathrm{SL}_2(\\mathbb{R})/\\mathrm{SO}(2) \\cong \\mathbb{H}$上の複素正則関数 | 実素点でコンパクトな群と有限集合上の対称性 |
| 空間の記述 | 変換則・正則性・尖点有界性で縛られる関数空間 | $G(F)$-等変・右$K$-不変写像の空間（代表で$\\bigoplus_{i=1}^t W^{\\Gamma_i}$） |
| 有限次元性の根拠 | $\\mathbb{H}$上の正則性・尖点有界性と零点公式 | 固定レベル$K$での$\\#X_K < \\infty$（<!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref--> (4)と<!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 定理 {n}.2-->[第64章 定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref--> (1)） |
| 安定化群の役割 | 楕円点$i, \\rho$で零点位数に分数重み$\\frac{1}{2}, \\frac{1}{3}$が付く | 各代表$g_i$で固定空間$W^{\\Gamma_i}$へ制限し重み$\\frac{1}{\\#\\Gamma_i}$が付く |
| 内積（第$2$変数線形） | 尖点形式上のピーターソン内積（減衰条件が必要） | $W$に$G(F)$-不変正定値内積があるとき$M(K, W)$全体上の有限質量和(65.1) |

この質量重み付き内積には<!--ref:lattice-theta-poincare#thm-61-3|第{n}章 定理 {n}.3-->[第61章 定理 61.3](./ch61-lattice-theta-and-poincare-series.md#thm-61-3)<!--/ref-->のピーターソン内積と同じ係数抽出の役割がある。<!--ref:algebraic-automorphic-forms#sec-64-3|第{n}章 §{n}.3-->[第64章 §64.3](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-3)<!--/ref-->の$2$類$L_1, L_2$上で$h(x, x) = n$を満たす格子点の個数を$r_{L_j}(n) := \\#\\{x \\in L_j : h(x, x) = n\\}$とし、その組$r_n := \\bigl(r_{L_1}(n), r_{L_2}(n)\\bigr) \\in M(K_0, \\mathbb{C})$（$n \\in \\mathbb{Z}_{\\ge 0}$）をとる。次節で定める質量重み付きテータ写像$\\Theta$によって、$\\Theta(f)$の第$n$フーリエ係数は第$2$変数線形の質量重み付き内積により

$$
c_n\\bigl(\\Theta(f)\\bigr) = \\langle r_n, f \\rangle_{K_0} \\qquad (n \\in \\mathbb{Z}_{\\ge 0})
$$

と抽出される。とくに$n = 0$では$r_0 = (1, 1) =: \\mathbf{1}$（定数形式）ゆえ定数項は$c_0\\bigl(\\Theta(f)\\bigr) = \\langle \\mathbf{1}, f \\rangle_{K_0}$に等しい。単純和では$2 + (-1) = 1 \\ne 0$であった$f_0 = (2, -1)$も、質量重み付き内積では$\\frac{2}{16} - \\frac{1}{8} = 0$となって定数形式$\\mathbf{1}$と直交し、章冒頭に掲げた$2$つ目の疑問——なぜ質量重み付き内積で定数形式と直交する組$(2, -1)$をとると定数項が消えるのか——に明快な答えが得られる。

---

<a id="sec-65-3"></a>
## §65.3 同じ属の格子テータ平均と上半平面へのテータ写像$\\Theta(f)$

::: prereq
### 双対格子・格子テータ級数の正則性と反転公式・偶格子の周期性 | <!--ref:lattice-poisson-theta#def-58-2|第{n}章 定義 {n}.2-->[第58章 定義 58.2](./ch58-lattice-poisson-and-theta-series.md#def-58-2)<!--/ref-->・<!--ref:lattice-poisson-theta#prop-58-2|命題 {n}.2-->[命題 58.2](./ch58-lattice-poisson-and-theta-series.md#prop-58-2)<!--/ref-->・<!--ref:lattice-poisson-theta#thm-58-3|定理 {n}.3-->[定理 58.3](./ch58-lattice-poisson-and-theta-series.md#thm-58-3)<!--/ref-->・<!--ref:lattice-poisson-theta#def-58-5|定義 {n}.5-->[定義 58.5](./ch58-lattice-poisson-and-theta-series.md#def-58-5)<!--/ref-->・<!--ref:lattice-poisson-theta#prop-58-3|命題 {n}.3-->[命題 58.3](./ch58-lattice-poisson-and-theta-series.md#prop-58-3)<!--/ref-->
実正定値対称形式$B$に関する$\\mathbb{Z}$-双対格子$L^\\vee$、格子テータ級数$\\theta_L(\\tau)$の正則性と反転公式、および偶格子の周期性$\\theta_L(\\tau + 1) = \\theta_L(\\tau)$。

### $\\mathrm{SL}_2(\\mathbb{Z})$上の零点の位数公式 | <!--ref:valence-formula-eisenstein#thm-60-1|第{n}章 定理 {n}.1-->[第60章 定理 60.1](./ch60-valence-formula-and-eisenstein-series.md#thm-60-1)<!--/ref-->
全モジュラー群上の重さ$2$の形式が$0$に限られる理由を与える零点位数公式。

### 有理トレース形式の実正定値性 | <!--ref:hermitian-lattices#thm-62-1|第{n}章 定理 {n}.1-->[第62章 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref-->
有理トレース形式$B(x, y) = \\operatorname{Tr}_{E/\\mathbb{Q}}(h(x, y))$の$\\mathbb{R}^R$への実延長の実正定値性と$\\det G_B > 0$。

### ガウス格子の2類と代数的保型形式の質量内積 | <!--ref:algebraic-automorphic-forms#sec-64-3|第{n}章 §{n}.3-->[第64章 §64.3](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-3)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-64-1|§{n}.2 定理 {n}.1-->[§64.2 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-64-2|§{n}.4 定理 {n}.2-->[§64.4 定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->・<!--ref:mass-inner-product-theta#def-65-1|§{n}.1 定義 {n}.1-->[§65.1 定義 65.1](#def-65-1)<!--/ref-->
$X_{K_0}$の$2$類$L_1, L_2$と代表元$g^{(1)}, g^{(2)}$、代表元の取り替えに対する安定化群の共役性と位数$\\#\\Gamma_1, \\#\\Gamma_2$の不変性、直和分解$M(K_0, \\mathbb{C}) \\cong \\mathbb{C}^2$、および質量重み付き内積。
:::

### 双対格子の相似と共通のレベル$20$反転則

前節の式$c_0\\bigl(\\Theta(f)\\bigr) = \\langle \\mathbf{1}, f \\rangle_{K_0}$により、質量$\\frac{1}{16}, \\frac{1}{8}$のもとで定数形式$\\mathbf{1} = (1, 1)$と直交する$f_0 = (2, -1)$を選べば定数項が消えることは見通せた。しかし、特定の線形結合$1$個だけでなく、任意の組$f = (f_1, f_2) \\in M(K_0, \\mathbb{C})$に対して重ね合わせ$\\frac{f_1}{16}\\theta_{L_1}(\\tau) + \\frac{f_2}{8}\\theta_{L_2}(\\tau)$が上半平面$\\mathbb{H}$全体で共通の変換則を満たすことを保証したい（それには個々の$\\theta_{L_1}(\\tau)$と$\\theta_{L_2}(\\tau)$が同じ反転則を共有していればよい）。そこで章冒頭の$1$つ目の疑問——なぜ大域非同型な$L_1, L_2$のテータ級数が$\\mathbb{H}$上で**共通の反転則**$\\tau \\mapsto -\\frac{1}{20\\tau}$を満たすのか——を<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->のテータ反転公式から定数と符号まで確かめて証明しよう。

<!--ref:algebraic-automorphic-forms#sec-64-3|第{n}章 §{n}.3-->[第64章 §64.3](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-3)<!--/ref-->の$E = \\mathbb{Q}(i)$上の$2$類$L_1, L_2 \\subset V = \\mathbb{Q}(i)^2$（固定$\\mathbb{Z}[i]$-基底$(e_1, e_2), (f_1, f_2)$のグラム行列$H_1, H_2$はいずれも行列式$5$の実対称行列）を考える。

$V = \\mathbb{Q}(i)^2$上の有理トレース形式$B(x, y) = \\operatorname{Tr}_{E/\\mathbb{Q}}(h(x, y)) = 2\\operatorname{Re}(h(x, y))$を実空間$V_{\\mathbb{R}} := \\mathbb{C}^2 \\cong \\mathbb{R}^4$上へ実双線形に延長すると、<!--ref:hermitian-lattices#thm-62-1|第{n}章 定理 {n}.1-->[第62章 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref--> (1)より実正定値対称双線形形式$B_{\\mathbb{R}}(x, y) := 2\\operatorname{Re}(x^* H_1 y)$が得られる。対応する二次形式$Q(x) := \\frac{1}{2}B_{\\mathbb{R}}(x, x)$は$x \\in V$上で$Q(x) = h(x, x)$に一致するから、格子点$x \\in L_j$（$j = 1, 2$）では$Q(x) \\in \\mathbb{Z}_{\\ge 0}$かつ$B_{\\mathbb{R}}(x, x) \\in 2\\mathbb{Z}$が成り立ち、$(L_j, B_{\\mathbb{R}})$はともに<!--ref:lattice-poisson-theta#def-58-5|第{n}章 定義 {n}.5-->[第58章 定義 58.5](./ch58-lattice-poisson-and-theta-series.md#def-58-5)<!--/ref-->の階数$4$の偶格子である。

各格子$L_j$の固定した$\\mathbb{Z}[i]$-基底$(v_1, v_2)$（$L_1$では$(e_1, e_2)$で$H = H_1$、$L_2$では$(f_1, f_2)$で$H = H_2$）において、複素座標列ベクトル$w = (z_1, z_2)^t \\in \\mathbb{C}^2$に対する二次形式を

$$
Q_H(w) := Q(z_1 v_1 + z_2 v_2) = w^* H w
$$

と定める。実部・虚部の順に実基底$(v_1, v_2, iv_1, iv_2)$をとって座標を$w = a + ib,\\ \\tilde{w} = c + id$（$a, b, c, d \\in \\mathbb{R}^2$）と書くと、$H \\in \\{H_1, H_2\\}$が実対称行列であるため$a^t H d$と$b^t H c$は実数となり、交差項$2\\operatorname{Re}\\bigl(i(a^t H d - b^t H c)\\bigr) = 0$が消えて

$$
B_{\\mathbb{R}}(z_1 v_1 + z_2 v_2,\\ \\tilde{z}_1 v_1 + \\tilde{z}_2 v_2) = 2 a^t H c + 2 b^t H d
$$

となる。したがって実基底$(v_1, v_2, iv_1, iv_2)$に関する$B_{\\mathbb{R}}$のグラム行列はブロック対角行列$2H \\oplus 2H$（$4 \\times 4$実対称行列）であり、$\\det H = 5$より行列式は$(\\det(2H))^2 = (4 \\cdot 5)^2 = 400$、ゆえに階数$4$の格子$L_j$の余体積は$\\operatorname{vol}(L_j) = \\sqrt{400} = 20$（$j = 1, 2$）である。

さらに$B_{\\mathbb{R}}$に関する$\\mathbb{Z}$-双対格子$L_j^\\vee$（<!--ref:lattice-poisson-theta#def-58-2|第{n}章 定義 {n}.2-->[第58章 定義 58.2](./ch58-lattice-poisson-and-theta-series.md#def-58-2)<!--/ref-->）は、上の実基底で$(2H \\oplus 2H)^{-1}\\mathbb{Z}^4$、すなわち固定した$\\mathbb{Z}[i]$-基底$(v_1, v_2)$の複素座標では$(2H)^{-1}\\mathbb{Z}[i]^2$に対応する。ここで交代行列$J := \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix} \\in \\mathrm{SL}_2(\\mathbb{Z})$をとると、任意の可逆な$2$次実対称行列$H = \\begin{pmatrix} \\alpha & \\beta \\\\ \\beta & \\gamma \\end{pmatrix}$に対して恒等式$J^t H J = (\\det H)H^{-1}$が成り立つ。いま$H \\in \\{H_1, H_2\\}$はいずれも$\\det H = \\alpha\\gamma - \\beta^2 = 5$の$2$次実対称行列であるから、

$$
\\begin{aligned}
J^t H J
&= \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix} \\begin{pmatrix} \\alpha & \\beta \\\\ \\beta & \\gamma \\end{pmatrix} \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix} \\\\
&= \\begin{pmatrix} \\gamma & -\\beta \\\\ -\\beta & \\alpha \\end{pmatrix} \\\\
&= (\\det H)H^{-1} \\\\
&= 5 H^{-1}
\\end{aligned}
$$

を得る。$H^{-1} = \\frac{1}{5}J^t H J$を任意の$w \\in \\mathbb{Z}[i]^2$に対する$Q_H\\bigl((2H)^{-1}w\\bigr)$へ代入すると、$J^* = J^t$かつ$H^* = H$より

$$
\\begin{aligned}
Q_H\\bigl((2H)^{-1}w\\bigr)
&= \\frac{1}{4} w^* H^{-1} H H^{-1} w \\\\
&= \\frac{1}{4} w^* H^{-1} w \\\\
&= \\frac{1}{20} w^* J^t H J w \\\\
&= \\frac{1}{20} Q_H(Jw)
\\end{aligned}
$$

が得られる。$J \\in \\mathrm{SL}_2(\\mathbb{Z})$は$\\mathbb{Z}[i]^2$上の全単射であるから、双対格子のテータ級数$\\theta_{L_j^\\vee}(\\tau) = \\sum_{y \\in L_j^\\vee} e\\bigl(Q(y)\\tau\\bigr)$（$\\tau \\in \\mathbb{H},\\ e(z) = e^{2\\pi i z}$）は

$$
\\begin{aligned}
\\theta_{L_j^\\vee}(\\tau)
&= \\sum_{w \\in \\mathbb{Z}[i]^2} e\\!\\left(\\frac{Q_H(Jw)}{20}\\tau\\right) \\\\
&= \\theta_{L_j}\\!\\left(\\frac{\\tau}{20}\\right)
\\end{aligned}
$$

を満たす。ここで階数$r = 4$・体積$20$に対する<!--ref:lattice-poisson-theta#thm-58-3|第{n}章 定理 {n}.3-->[第58章 定理 58.3](./ch58-lattice-poisson-and-theta-series.md#thm-58-3)<!--/ref-->（格子テータ反転公式）を適用すると、$\\bigl(\\frac{\\tau}{i}\\bigr)^{4/2} = -\\tau^2$ゆえすべての$\\tau \\in \\mathbb{H}$で

$$
\\begin{aligned}
\\theta_{L_j}\\!\\left(-\\frac{1}{\\tau}\\right)
&= \\frac{1}{20}\\left(\\frac{\\tau}{i}\\right)^2 \\theta_{L_j^\\vee}(\\tau) \\\\
&= -\\frac{\\tau^2}{20}\\,\\theta_{L_j}\\!\\left(\\frac{\\tau}{20}\\right)
\\end{aligned}
$$

となる。$\\tau$を$20\\tau \\in \\mathbb{H}$に置き換えれば、係数$20$と符号のマイナスが現れて

$$
\\theta_{L_j}\\!\\left(-\\frac{1}{20\\tau}\\right)
= -20\\tau^2\\,\\theta_{L_j}(\\tau) \\qquad (\\tau \\in \\mathbb{H},\\ j = 1, 2)
\\tag{65.2}
$$

が成り立つ。また$(L_j, B_{\\mathbb{R}})$が偶格子であるため<!--ref:lattice-poisson-theta#prop-58-3|第{n}章 命題 {n}.3-->[第58章 命題 58.3](./ch58-lattice-poisson-and-theta-series.md#prop-58-3)<!--/ref--> (2)より周期性$\\theta_{L_j}(\\tau + 1) = \\theta_{L_j}(\\tau)$も従う。

なお、双対格子$L_j^\\vee$が$J \\in \\mathrm{SL}_2(\\mathbb{Z})$によって元の格子$L_j$自身のスケール変換と等長になり、$\\theta_{L_j^\\vee}(\\tau) = \\theta_{L_j}(\\tau/20)$と単独の格子のテータ級数へ戻ったのは、グラム行列$H_1, H_2$がともに（$\\det H = 5$の）$2$次実対称行列であり、可逆な$2$次実対称行列がもつ性質$J^t H J = (\\det H)H^{-1}$をそのまま使えたためである。たとえば$3$次対角行列$\\operatorname{diag}(1, 1, 5)$では$5\\operatorname{diag}(1, 1, 5)^{-1} = \\operatorname{diag}(5, 5, 1)$となって最小非零値$1$を与える格子点の本数自体が変わるように、一般の格子では双対格子が元の格子と相似になるとは限らない。

### 質量重み付きテータ写像$\\Theta$と定数項の消滅

共通の周期$1$とレベル$20$の反転則(65.2)が$L_1, L_2$の双方で揃ったが、個々の$\\theta_{L_1}(\\tau)$も$\\theta_{L_2}(\\tau)$も原点$0 \\in L_j$からの定数項$1$をもつため、単独では無限遠点$u \\to 0$で消えない。そこで両者を質量$\\frac{1}{16}, \\frac{1}{8}$で重ね合わせ、変換則を保ったまま定数形式$\\mathbf{1}$との直交性によって定数項を消し去る写像を組み立てよう。$M(K_0, \\mathbb{C}) \\cong \\mathbb{C}^2$（$f \\leftrightarrow (f_1, f_2) := (f(g^{(1)}), f(g^{(2)}))$、$\\langle f, \\tilde{f} \\rangle_{K_0} = \\frac{1}{16}\\overline{f_1}\\tilde{f}_1 + \\frac{1}{8}\\overline{f_2}\\tilde{f}_2$）から$\\mathbb{H}$上の正則関数空間$\\mathcal{O}(\\mathbb{H})$への質量重み付きテータ写像を次の通り定式化する。フーリエ展開には$u := e(\\tau) = e^{2\\pi i\\tau}$を用いる（$\\tau \\in \\mathbb{H}$で$0 < \\lvert u\\rvert < 1$）。

<a id="thm-65-2"></a>
> **定理 65.2（質量重み付き格子テータ写像の変換則・直交成分と単射性）**
> 上記の$2$類$L_1, L_2$および$M(K_0, \\mathbb{C}) \\cong \\mathbb{C}^2$に対し、線形写像$\\Theta\\colon M(K_0, \\mathbb{C}) \\to \\mathcal{O}(\\mathbb{H})$を
>
> $$
> \\begin{aligned}
> \\Theta(f)(\\tau)
> &:= \\sum_{i=1}^2 \\frac{f(g^{(i)})}{\\#\\Gamma_i}\\,\\theta_{L_i}(\\tau) \\\\
> &= \\frac{f_1}{16}\\,\\theta_{L_1}(\\tau) + \\frac{f_2}{8}\\,\\theta_{L_2}(\\tau)
> \\qquad (\\tau \\in \\mathbb{H})
> \\end{aligned}
> \\tag{65.3}
> $$
>
> と定め、$u := e(\\tau)$とおく。このとき次が成り立つ。
>
> 1. **周期性とレベル$20$の反転変換則**：任意の$f \\in M(K_0, \\mathbb{C})$に対し、$\\Theta(f)$は代表元の選び方に依らず$\\mathbb{H}$上正則であり、すべての$\\tau \\in \\mathbb{H}$で
>
>    $$
>    \\begin{aligned}
>    \\Theta(f)(\\tau + 1) &= \\Theta(f)(\\tau), \\\\
>    \\Theta(f)\\!\\left(-\\frac{1}{20\\tau}\\right) &= -20\\tau^2\\,\\Theta(f)(\\tau)
>    \\end{aligned}
>    $$
>
>    を満たす。
> 2. **初期フーリエ係数と定数に直交する形式の像**：$\\theta_{L_1}(\\tau)$と$\\theta_{L_2}(\\tau)$の$u$展開の最初の$3$項（$n = 0, 1, 2$）は
>
>    $$
>    \\begin{aligned}
>    \\theta_{L_1}(\\tau) &= 1 + 4u + 4u^2 + \\sum_{n=3}^\\infty r_{L_1}(n)u^n, \\\\
>    \\theta_{L_2}(\\tau) &= 1 + 4u^2 + \\sum_{n=3}^\\infty r_{L_2}(n)u^n
>    \\end{aligned}
>    $$
>
>    となる。また定数形式$\\mathbf{1} = (1, 1)$に質量重み付き内積$\\langle \\cdot, \\cdot \\rangle_{K_0}$で直交する空間$(\\mathbb{C}\\mathbf{1})^\\perp$は$f_0 := (2, -1)$で張られ、その像
>
>    $$
>    \\begin{aligned}
>    \\Theta(f_0)(\\tau)
>    &= \\frac{\\theta_{L_1}(\\tau) - \\theta_{L_2}(\\tau)}{8} \\\\
>    &= \\frac{1}{2}u + \\sum_{n=3}^\\infty \\frac{r_{L_1}(n) - r_{L_2}(n)}{8}u^n
>    \\end{aligned}
>    $$
>
>    は$u \\to 0$の定数項が$0$、$u^1$の係数が$\\frac{1}{2}$、$u^2$の係数が$0$である。
> 3. **最初の$2$係数による単射性**：線形写像$\\Theta\\colon M(K_0, \\mathbb{C}) \\to \\mathcal{O}(\\mathbb{H})$は単射であり、任意の$f \\in M(K_0, \\mathbb{C})$はその像$\\Theta(f)(\\tau) = \\sum_{n=0}^\\infty c_n\\bigl(\\Theta(f)\\bigr)u^n$の最初の$2$係数$c_0, c_1$から$(f_1, f_2) = (4c_1,\\ 8c_0 - 2c_1)$と一意に復元される。

**証明.** **(1)** 同じ二重剰余類の別の代表元$g_i' = \\gamma_i g^{(i)} k_i$（$\\gamma_i \\in G(\\mathbb{Q}),\\ k_i \\in K_0$）をとっても、対応する格子$L_{g_i'} = \\gamma_i(L_i)$は$L_i$と大域等長である。等長同型$\\gamma_i$は$Q(x) = h(x, x)$の値の分布を保つため$\\theta_{\\gamma_i(L_i)}(\\tau) = \\theta_{L_i}(\\tau)$が変わらない。さらに安定化群位数$\\#\\Gamma_i$は<!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref--> (2)より不変であり、自明表現$W = \\mathbb{C}$ゆえ値$f(g^{(i)})$も<!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 定理 {n}.2-->[第64章 定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref--> (3)より変わらない。

<!--ref:lattice-poisson-theta#prop-58-2|第{n}章 命題 {n}.2-->[第58章 命題 58.2](./ch58-lattice-poisson-and-theta-series.md#prop-58-2)<!--/ref--> (1)より各$\\theta_{L_i}$は$\\mathbb{H}$上正則であり、$(L_i, B_{\\mathbb{R}})$が偶格子であることと<!--ref:lattice-poisson-theta#prop-58-3|第{n}章 命題 {n}.3-->[第58章 命題 58.3](./ch58-lattice-poisson-and-theta-series.md#prop-58-3)<!--/ref--> (2)から$\\theta_{L_i}(\\tau + 1) = \\theta_{L_i}(\\tau)$が成り立つ。これに式(65.2)を合わせて線形結合(65.3)に代入すれば所望の$2$つの変換則を得る。

**(2)** 各$n \\in \\{0, 1, 2\\}$に対して$r_{L_1}(n)$と$r_{L_2}(n)$を固定基底の座標$(z_1, z_2) \\in \\mathbb{Z}[i]^2$で数えよう。

- **$L_1$の計数**：$Q_{H_1}(z_1, z_2) = \\lvert z_1\\rvert^2 + 5\\lvert z_2\\rvert^2$である。$n \\le 2$では$z_2 \\ne 0$なら$5\\lvert z_2\\rvert^2 \\ge 5$となるため$z_2 = 0$に限られ、$\\lvert z_1\\rvert^2 = n$を数えればよい。$n = 0$では$(0, 0)$の$1$個、$n = 1$では$(\\pm 1, 0), (\\pm i, 0)$の$4$個、$n = 2$では$(\\pm 1 \\pm i, 0)$の$4$個であり、$r_{L_1}(0) = 1,\\ r_{L_1}(1) = 4,\\ r_{L_1}(2) = 4$を得る。
- **$L_2$の計数**：グラム行列$H_2$を与える$L_2$の固定$\\mathbb{Z}[i]$-基底$(v_1, v_2)$（<!--ref:hermitian-lattices#sec-62-3|第{n}章 §{n}.3-->[第62章 §62.3](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-3)<!--/ref-->の基底$(e_1, e_2)C$を、定理中の$f$の値の組$(f_1, f_2)$と区別して上と同様に$(v_1, v_2)$と書く）に関する座標$(z_1, z_2) \\in \\mathbb{Z}[i]^2$に対し、$Q_{H_2}(z_1, z_2) = 2\\bigl\\lvert z_1 + \\frac{z_2}{2}\\bigr\\rvert^2 + \\frac{5}{2}\\lvert z_2\\rvert^2$である。$n \\le 2$では$z_2 \\ne 0$なら$\\frac{5}{2}\\lvert z_2\\rvert^2 \\ge \\frac{5}{2} > 2$となるため再び$z_2 = 0$に限られ、$2\\lvert z_1\\rvert^2 = n$を数える。$n = 0$では$z_1 = 0$の$1$個、$n = 1$では整数解がなく$0$個、$n = 2$では$(\\pm 1, 0), (\\pm i, 0)$の$4$個となり、$r_{L_2}(0) = 1,\\ r_{L_2}(1) = 0,\\ r_{L_2}(2) = 4$を得る。

次に$f = (f_1, f_2) \\in M(K_0, \\mathbb{C})$が$\\mathbf{1} = (1, 1)$と直交する条件は

$$
\\langle \\mathbf{1}, f \\rangle_{K_0} = \\frac{1}{16}f_1 + \\frac{1}{8}f_2 = 0 \\iff f_1 = -2f_2
$$

ゆえ、$(\\mathbb{C}\\mathbf{1})^\\perp = \\mathbb{C} f_0$（$f_0 := (2, -1)$）である。式(65.3)に代入すると$\\Theta(f_0)(\\tau) = \\frac{1}{8}\\bigl(\\theta_{L_1}(\\tau) - \\theta_{L_2}(\\tau)\\bigr)$となり、$n = 0, 1, 2$の係数を引いて$8$で割れば、$u^0$の係数が$0$、$u^1$の係数が$\\frac{4 - 0}{8} = \\frac{1}{2}$、$u^2$の係数が$\\frac{4 - 4}{8} = 0$を得る。

**(3)** 式(65.3)へ(2)の展開を代入すると、$c_0\\bigl(\\Theta(f)\\bigr) = \\frac{1}{16}f_1 + \\frac{1}{8}f_2$、$c_1\\bigl(\\Theta(f)\\bigr) = \\frac{1}{4}f_1$となる。係数行列$\\begin{pmatrix} 1/16 & 1/8 \\\\ 1/4 & 0 \\end{pmatrix}$の行列式は$-\\frac{1}{32} \\ne 0$ゆえ可逆であり、$f_1 = 4c_1$、$f_2 = 8c_0 - \\frac{1}{2}f_1 = 8c_0 - 2c_1$が一意に定まる（とくに$\\Theta(f) = 0 \\implies c_0 = c_1 = 0 \\implies f = 0$）。$\\blacksquare$

### $\\mathrm{SL}_2(\\mathbb{Z})$の零点公式との違いと射程の限定

定理 65.2 で構成した$\\Theta(f_0)(\\tau) = \\frac{1}{2}u + \\cdots$は、式(65.2)および定理 65.2 (1)の通り$\\tau \\mapsto -\\frac{1}{20\\tau}$のもとで$-20\\tau^2$という因子を出し、しかも恒等的に$0$ではない。ここで<!--ref:valence-formula-eisenstein#thm-60-1|第{n}章 定理 {n}.1-->[第60章 定理 60.1](./ch60-valence-formula-and-eisenstein-series.md#thm-60-1)<!--/ref-->を振り返ろう。

もし仮に恒等的に零でない関数$F$が全モジュラー群$\\mathrm{SL}_2(\\mathbb{Z})$上の重さ$k = 2$のモジュラー形式であったなら、変換$\\tau \\mapsto -\\frac{1}{\\tau}$の固定点$\\tau = i$で$F(i) = i^2 F(i) = -F(i)$から必ず$F(i) = 0$、すなわち$\\operatorname{ord}_i(F) \\ge 1$が強制される。すると零点の位数公式の左辺は他の点の非負の位数を加えて少なくとも$\\frac{1}{2}\\operatorname{ord}_i(F) \\ge \\frac{1}{2}$となるが、右辺は$\\frac{2}{12} = \\frac{1}{6}$であり矛盾するため、$M_2(\\mathrm{SL}_2(\\mathbb{Z})) = \\{0\\}$に限られる。

それにもかかわらず$\\Theta(f_0)$が非零として生き残れたのは、双対格子$L_j^\\vee$の座標$(2H)^{-1}w$と$Jw$（$w \\in \\mathbb{Z}[i]^2$）の比較が与える相似$Q_H\\bigl((2H)^{-1}w\\bigr) = \\frac{1}{20}Q_H(Jw)$から$\\theta_{L_j^\\vee}(\\tau) = \\theta_{L_j}(\\tau/20)$となり、反転則が$\\tau \\mapsto -\\frac{1}{\\tau}$から$\\tau \\mapsto -\\frac{1}{20\\tau}$へと変わったからである（その固定点$\\tau = \\frac{i}{\\sqrt{20}}$での変換因子は$-20\\bigl(\\frac{i}{\\sqrt{20}}\\bigr)^2 = +1$であり、零点が強制されない）。さらに定理 65.2 (1)の周期$1$と反転$\\tau \\mapsto -\\frac{1}{20\\tau}$を組み合わせると、追加の$1$元$\\begin{pmatrix} 1 & 0 \\\\ 20 & 1 \\end{pmatrix} \\in \\mathrm{SL}_2(\\mathbb{Z})$に対する重さ$2$の変換則も従う（<!--ex:mass-inner-product-theta#exr-65-2|問題 {n}.2-->[問題 65.2](../exercises/ex65.md#exr-65-2)<!--/ex--> (1)で証明する）。

同時に、ここで証明した射程を正確に区切っておこう。無限遠点$u \\to 0$で定数項が消えるのは$\\mathbf{1}$と直交する$f = f_0$の定数倍であり、$\\Theta$の像全体ではない。また定理 65.2 と<!--ex:mass-inner-product-theta#exr-65-2|問題 {n}.2-->[問題 65.2](../exercises/ex65.md#exr-65-2)<!--/ex--> (1)で確認するのは周期$\\tau \\mapsto \\tau + 1$、反転$\\tau \\mapsto -\\frac{1}{20\\tau}$、および$\\begin{pmatrix} 1 & 0 \\\\ 20 & 1 \\end{pmatrix}$の変換則と、無限遠点$\\infty$での定数項消滅ならびに虚軸$\\tau = iy$に沿う$y \\to 0+$の挙動までであり、レベル$20$の合同部分群全体の変換則や、すべての尖点での性質までは示さない<!--mn:mn-65-1-->。

::: margin mn-65-1 | 合同部分群$\\Gamma_0(20)$の尖点 | すべての尖点での性質までは示さない
合同部分群$\\Gamma_0(20) := \\bigl\\{\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\mathrm{SL}_2(\\mathbb{Z}) : c \\equiv 0 \\pmod{20}\\bigr\\}$の元$\\gamma$は、$\\infty$を$c = 0$のとき$\\infty$へ、$c \\ne 0$のとき$a/c$へ移します。$ad - bc = 1$と$20 \\mid c$より$\\gcd(a, c) = \\gcd(b, d) = 1$かつ$\\gcd(d, 20) = 1$（$d \\ne 0$）となるため、$\\infty$の像は分母$c$が$0$（すなわち$\\infty$）か既約分母$\\lvert c\\rvert$が$20$の倍数である一方、$0$の像$b/d$の既約分母$\\lvert d\\rvert$は$20$と互いに素となり、$\\infty$・$0 = \\frac{0}{1}$・$\\frac{1}{2}$は互いに別軌道の尖点をなします。$\\infty$と虚軸に沿う$y \\to 0+$の手計算だけでは全尖点の性質までは尽くしません。
:::

ここで**後へ持ち越す基盤とこの模型限りの性質**を整理しておこう。後の<!--ch:theta-kernels-seesaw..arithmetic-lower-bound-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->および<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->へそのまま持ち越すのは、<!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 定理 {n}.2-->[第64章 定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->の有限次元空間$M(K, W)$と<!--ref:mass-inner-product-theta#thm-65-1|定理 {n}.1-->[定理 65.1](#thm-65-1)<!--/ref-->のレベル精密化に不変な**質量重み付き内積**$\\langle \\cdot, \\cdot \\rangle$である。空間の間で関数を移す写像とその逆向きの写像の随伴関係を組み、像のグラム行列式を測る土台がこの重みと内積だからである。一方、<!--ref:mass-inner-product-theta#thm-65-2|定理 {n}.2-->[定理 65.2](#thm-65-2)<!--/ref-->の$1$変数の**格子テータ写像**$\\Theta\\colon M(K_0, \\mathbb{C}) \\to \\mathcal{O}(\\mathbb{H})$は、質量重み付き和が離散的な類集合上の関数を上半平面の変換則をもつ正則関数へ移す仕組みを手計算で確かめる模型であり、$2$次元空間で最初の$2$係数から従った定理 65.2 (3)の単射性はこの模型固有のものである。一般の空間の間で像が潰れずに独立な列を何本とれるか、またその内積をどう計算するかは、後に<!--ch:second-moment-preimage..theta-lifts-->[第72章](./ch72-second-moment-and-preimage-dimension.md)〜[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->と<!--ch:doubling-rallis..chain-determinant-hecke-ratios-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->で改めて示す。

第XII部では、総定値ユニタリ群上の有限な類空間とレベルに依らない質量重み付き内積が整った。次に第XIII部（<!--ch:cm-theta-behrend..admissible-data-scales-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）の入口となる次章<!--ch:cm-theta-behrend-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)<!--/ch-->では、有限体のステパノフ法に代わって素数ごとの可除性を取り出すため、CM体上のテータ関数の原点における高階偏微分へと進む。

::: tip ここを覚えておこう（後の章への伏線）：素数で割り切れることと大きさの比較
$0$でない整数が多くの素数で割り切れるなら、その絶対値はどこまで小さくできるだろうか。たとえば$0$でない整数$a$が$2$と$3$で割り切れるなら$6 \\mid a$ゆえ$\\lvert a\\rvert \\ge 6$となり、$0$に潰れない限り素数による可除性は大きさの下からの制約を生む（<!--ref:cm-theta-behrend#sec-66-3|第{n}章 §{n}.3-->[第66章 §66.3](./ch66-cm-theta-and-inert-divisibility.md#sec-66-3)<!--/ref-->）。もっとも本筋では、個々の微分値にこの整数の議論を直に当てるわけではない。微分の整性と不活性素数での可除性を重みの設計に生かし、後に一次独立な列が張る同じ体積について、素数冪の残差を含む上からの見積り（<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->）と、すべての素数側・複素側の評価を合わせた下からの見積り（<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->）を比べることになる。
:::

---

<a id="sec-65-4"></a>
## §65.4 演習問題

---

<a id="col-65-01"></a>
::: info 章末余白コラム：代数的保型形式の発展
**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）の『整数論研究』（[\`[Gau1801]\`](../references/bibliography.md#bib-gau1801)）が二元二次形式の類と属の階層を見いだし、**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）の1935年論文（[\`[Sie1935]\`](../references/bibliography.md#bib-sie1935)）が、同じ属に属する格子類を自己同型群の位数の逆数$\\frac{1}{\\#\\operatorname{Aut}(L)}$で重み付けした平均と局所密度の公式を確立した。

この重み付きの属の視点を、実素点群がコンパクトとなる簡約代数群（正定値直交群や総定値ユニタリ群などの総定値群）上の保型形式として体系化したのがグロスの1999年論文[\`[Gro99]\`](../references/bibliography.md#bib-gro99)である。グロスは$\\mathbb{H}$上の微分方程式を介さず、二重剰余類と重み表現の固定空間による直和$M(K, W) \\cong \\bigoplus_{i=1}^t W^{\\Gamma_i}$の上に保型形式・ヘッケ作用素・質量内積を純粋に代数的に定式化した。

続いてグリーンバーグとヴォイトの論文[\`[GV]\`](../references/bibliography.md#bib-gv)がこの有限次元直和と軌道分解を用いる計算手法を整備した。**レヴェント・アルポゲ**（Levent Alpöge）らの2026年の形式証明[\`[Alp26]\`](../references/bibliography.md#bib-alp26)を再構成したサーナウらの短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（短縮版解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26)）でも、総定値ユニタリ群上の有限類和空間がテータリフト鎖の舞台として実装されている。

### 格子の殻の差と楕円曲線の点数

本編<!--ref:mass-inner-product-theta#thm-65-2|§{n}.3 定理 {n}.2-->[§65.3 定理 65.2](#thm-65-2)<!--/ref-->で得た直交成分$\\Theta(f_0)(\\tau) = \\frac{1}{8}\\bigl(\\theta_{L_1}(\\tau) - \\theta_{L_2}(\\tau)\\bigr) = \\frac{1}{2}u + \\cdots$を、先頭係数が$1$になるよう$2$倍した級数

$$
\\begin{aligned}
F(\\tau) &:= 2\\,\\Theta(f_0)(\\tau) \\\\
&= \\frac{\\theta_{L_1}(\\tau) - \\theta_{L_2}(\\tau)}{4} = \\sum_{n=1}^\\infty a_n u^n
\\end{aligned}
$$

を考えよう。各テータ級数が$\\mathbb{H}$上絶対収束する（<!--ref:lattice-poisson-theta#prop-58-2|第{n}章 命題 {n}.2-->[第58章 命題 58.2](./ch58-lattice-poisson-and-theta-series.md#prop-58-2)<!--/ref--> (1)）ため格子点の複素座標$(z_1, z_2) \\in \\mathbb{Z}[i]^2$を実部と虚部に分けた和を積へ分離でき、$\\theta_{L_1}(\\tau) = A_1(u)^2$および$\\theta_{L_2}(\\tau) = A_2(u)^2$（$A_1, A_2$はそれぞれ$2$変数二次形式$a^2 + 5b^2$と$2a^2 + 2ab + 3b^2$のテータ級数）となる。$0 \\le n \\le 5$の係数は<!--ex:mass-inner-product-theta#exr-65-2|問題 {n}.2-->[問題 65.2](../exercises/ex65.md#exr-65-2)<!--/ex--> (2)で計算した通り$F(\\tau) = u - 2u^3 - u^5 + O(u^6)$（とくに$a_3 = -2$）である。

ここで$n = 6, 7$の新しい係数だけを確かめ足してみよう。$a^2 + 5b^2 = 6, 7$の整数解を調べると、$n = 6$は$(\\pm 1, \\pm 1)$の$4$個、$n = 7$は解がない。一方、$2a^2 + 2ab + 3b^2 = 2\\bigl(a + \\frac{b}{2}\\bigr)^2 + \\frac{5}{2}b^2 \\in \\{6, 7\\}$では$\\lvert b\\rvert \\le 1$に限られ、$n = 6$に解はなく、$n = 7$には$(1, 1), (-2, 1), (-1, -1), (2, -1)$の$4$個があるため、

$$
\\begin{aligned}
A_1(u) &= 1 + 2u + 2u^4 + 2u^5 + 4u^6 + O(u^8), \\\\
A_2(u) &= 1 + 2u^2 + 4u^3 + 4u^7 + O(u^8)
\\end{aligned}
$$

を得る。

それぞれを$2$乗して$u^7$の係数を拾うと、$A_1(u)^2$では$2 \\cdot 2 \\cdot 4 = 16$、$A_2(u)^2$では$2 \\cdot 1 \\cdot 4 = 8$となる。したがって$u^7$の係数は

$$
a_7 = \\frac{16 - 8}{4} = +2
$$

と求まる。

次に、同じ$2$つの素数$p = 3, 7$上で曲線$C\\colon y^2 = x^3 + x^2 - x = x(x^2 + x - 1)$の$\\mathbb{F}_p$-有理点の総数$N_1$（無限遠の$1$点を含む）を数えてみる。$x^2 + x - 1$の判別式は$5$ゆえ$p \\nmid 20$なる奇素数（とくに$p = 3, 7$）では右辺が無平方となり、$x \\in \\mathbb{F}_p$をすべて代入すると、どちらの素数でも$x = 0$が$y = 0$の$1$個、$x = \\pm 1$が$y^2 = 1$のそれぞれ$2$個を与える。$p = 7$の残る$x = 2, 3, 4, 5$では右辺が順に$3, 5, 6, 5 \\pmod 7$となって$\\mathbb{F}_7$の平方元$\\{0, 1, 2, 4\\}$に入らないため、$p = 3, 7$ともに総数$N_1 = 6$を得る。

<!--ref:congruence-zeta#sec-38-2|第{n}章 §{n}.2-->[第38章 §38.2](./ch38-congruence-zeta-and-weil-rh.md#sec-38-2)<!--/ref-->で扱った種数$1$の曲線における合同ゼータ分子$P(u) = 1 + c_1 u + p u^2$の関係式$-c_1 = (p + 1) - N_1$をこの$C$に当てはめると、$p = 3$で$4 - 6 = -2 = a_3$、$p = 7$で$8 - 6 = +2 = a_7$となり、上の格子の殻の差と一致する（曲線$C$と級数$F(\\tau)$の少数の係数はLMFDBの楕円曲線\`20.a3\`および重さ$2$・レベル$20$の新形式\`20.2.a.a\`[\`[LMFDB20]\`](../references/bibliography.md#bib-lmfdb20)でも照合できる）。

なお$p = 2, 5$ではこの方程式$y^2 - (x^3 + x^2 - x) = 0$が特異になり（法$2$では$(1, 1)$、法$5$では$(2, 0)$で方程式と両偏微分が消える）、また$p = 3, 7$での手計算やデータベース上の限られた係数の照合は、$p \\nmid 20$なるすべての素数$p$での一致や保型性を証明したものではない。一般の素数で両者を結ぶには合同部分群上の保型性とヘッケ固有値の比較を要するが、同じ属の格子の重み付き差からテータ級数を介して別の空間へ算術情報を渡す発想そのものは、第XIII部のCMテータ関数の原点微分と第XIV〜XV部のテータリフト鎖へとつながっていく。
:::
`,a=`# 第<!--chnum:mass-inner-product-theta-->65<!--/chnum-->章 演習問題

<a id="exr-65-1"></a>
### 問題 65.1（計算・証明｜★★★）
本編<!--ref:algebraic-automorphic-forms#sec-64-3|第{n}章 §{n}.3-->[第64章 §64.3](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-3)<!--/ref-->で扱った$\\mathbb{Z}[i]$上の$2$つのエルミート形式$h_1(v, v) = \\lvert x\\rvert^2 + 5\\lvert y\\rvert^2$および$h_2(v, v) = 2\\lvert x\\rvert^2 + 2\\operatorname{Re}(\\overline{x}y) + 3\\lvert y\\rvert^2$（$v = (x, y)^t \\in \\mathbb{Z}[i]^2$）に対し、剰余環$R := \\mathbb{Z}[i]/2\\mathbb{Z}[i]$上への自然な射影を$[z] := z + 2\\mathbb{Z}[i]$、$[v] := ([x], [y])^t \\in R^2$と書いて法$2$の標点模型を調べる（$R = \\{[0], [1], [i], [1 + i]\\}$）。

1. 任意の$v = (x, y)^t \\in \\mathbb{Z}[i]^2$について、$h_j(v, v) \\bmod 2$（$j = 1, 2$）が剰余類$[v] \\in R^2$のみに依存して定まることを示せ。さらに奇数ノルムの標点集合

   $$
   T_j := \\bigl\\{[v] = ([x], [y])^t \\in R^2 : h_j(v, v) \\equiv 1 \\pmod 2\\bigr\\} \\qquad (j = 1, 2)
   $$

   の元を$[x], [y]$の条件で特徴づけ、$\\#T_1$と$\\#T_2$を求めよ。
2. <!--ref:hermitian-class-finiteness#sec-63-4|第{n}章 §{n}.4-->[第63章 §63.4](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->の<!--ref:hermitian-class-finiteness#prop-63-2|命題 {n}.2-->[命題 63.2](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#prop-63-2)<!--/ref-->で決定した各格子基底上の自己同型群$\\Gamma_1 := \\operatorname{Aut}(H_1)$と$\\Gamma_2 := \\operatorname{Aut}(H_2)$（ここで$\\operatorname{Aut}(H_j) := \\{U \\in \\mathrm{GL}_2(\\mathbb{Z}[i]) : U^* H_j U = H_j\\}$）の、それぞれ$T_1$および$T_2$への左作用を考える。各作用の軌道分解（軌道の個数と各軌道に含まれる点の一覧）および各軌道$\\mathcal{O} \\in \\Gamma_j \\backslash T_j$の代表点$b_{\\mathcal{O}} \\in \\mathcal{O}$における安定化群$\\operatorname{Stab}_{\\Gamma_j}(b_{\\mathcal{O}})$とその位数をすべて求めよ。さらに一様な繊維因子$\\frac{1}{8}$を掛けた軌道和$\\sum_{\\mathcal{O} \\in \\Gamma_j \\backslash T_j} \\frac{1}{8\\,\\#\\operatorname{Stab}_{\\Gamma_j}(b_{\\mathcal{O}})}$を計算し、軌道数・軌道サイズと安定化群位数の関係から各格子の元の質量が保たれる理由を説明せよ。なお、本問は各格子上の有限群作用$\\Gamma_j \\curvearrowright T_j$の実例であり、$T_j$が$2$進局所群の単一軌道や単一の開部分群の剰余類空間であることを意味するものではない。

::: details ヒント
1. $\\lvert z + 2w\\rvert^2$を$2$を法として展開し、$R$の$4$元それぞれのノルム偶奇を調べます。
2. $R$上で$\\boldsymbol{\\mu}_4$や<!--ref:hermitian-class-finiteness#sec-63-4|第{n}章 §{n}.4-->[第63章 §63.4](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->の<!--ref:hermitian-class-finiteness#prop-63-2|命題 {n}.2-->[命題 63.2](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#prop-63-2)<!--/ref-->で求めた表現行列がどのように働くかを順に追い、軌道・安定化群の公式を適用します。
:::

::: details 解答
1. **$h_j(v, v) \\bmod 2$の良定義性**：任意の$z, w \\in \\mathbb{Z}[i]$について$\\overline{z}w + z\\overline{w} = 2\\operatorname{Re}(\\overline{z}w) \\in 2\\mathbb{Z}$であるから、

   $$
   \\lvert z + 2w\\rvert^2 = \\lvert z\\rvert^2 + 4\\operatorname{Re}(\\overline{z}w) + 4\\lvert w\\rvert^2 \\equiv \\lvert z\\rvert^2 \\pmod 2
   $$

   が成り立つ。また$2\\operatorname{Re}(\\overline{x}y) \\in 2\\mathbb{Z}$は法$2$でつねに$0$ゆえ、任意の$v = (x, y)^t \\in \\mathbb{Z}[i]^2$に対して

   $$
   \\begin{aligned}
   h_1(v, v) &\\equiv \\lvert x\\rvert^2 + \\lvert y\\rvert^2 \\pmod 2, \\\\
   h_2(v, v) &\\equiv \\lvert y\\rvert^2 \\pmod 2
   \\end{aligned}
   $$

   となり、いずれも剰余類$[v] = ([x], [y])^t \\in R^2$のみに依存して定まる。

   **$T_1, T_2$の特徴づけと個数**：$R = \\{[0], [1], [i], [1 + i]\\}$の代表元で$\\lvert z\\rvert^2 \\bmod 2$を計算すると、$\\lvert 0\\rvert^2 = 0,\\ \\lvert 1\\rvert^2 = 1,\\ \\lvert i\\rvert^2 = 1,\\ \\lvert 1 + i\\rvert^2 = 2 \\equiv 0 \\pmod 2$である。したがって

   - $T_1$は「$[x], [y]$の一方が$\\{[1], [i]\\}$に属し、他方が$\\{[0], [1 + i]\\}$に属する」点全体の集合（$\\#T_1 = 2 \\cdot 2 + 2 \\cdot 2 = 8$）、
   - $T_2$は「$[y] \\in \\{[1], [i]\\}$かつ$[x] \\in R$は任意」の点全体の集合（$\\#T_2 = 4 \\cdot 2 = 8$）

   となる。具体的な$8$点ずつの一覧は次の(2)の軌道分解で挙げる。

2. **$\\Gamma_1 \\curvearrowright T_1$の軌道と安定化群**：<!--ref:hermitian-class-finiteness#sec-63-4|第{n}章 §{n}.4-->[第63章 §63.4](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->の<!--ref:hermitian-class-finiteness#prop-63-2|命題 {n}.2-->[命題 63.2](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#prop-63-2)<!--/ref--> (2)より$\\Gamma_1 = \\{\\operatorname{diag}(\\zeta_1, \\zeta_2) : \\zeta_1, \\zeta_2 \\in \\boldsymbol{\\mu}_4\\}$（位数$16$）である。法$2$では$[-1] = [1]$および$[i][1 + i] = [-1 + i] = [1 + i]$ゆえ、$\\boldsymbol{\\mu}_4$が$R$に左から掛かる作用は$[0]$と$[1 + i]$を各$1$点固定し（安定化群は$\\boldsymbol{\\mu}_4$全体で位数$4$）、$\\{[1], [i]\\}$を互いに移し合う（各点の安定化群は$\\{\\pm 1\\}$で位数$2$）。$\\Gamma_1$は第$1$・第$2$成分に独立に作用するため、$T_1$はちょうど次の$4$個の$2$点軌道に分かれる：

   $$
   \\begin{aligned}
   \\mathcal{O}_1^{(1)} &= \\bigl\\{([1], [0])^t,\\ ([i], [0])^t\\bigr\\}, \\\\
   \\mathcal{O}_2^{(1)} &= \\bigl\\{([1], [1 + i])^t,\\ ([i], [1 + i])^t\\bigr\\}, \\\\
   \\mathcal{O}_3^{(1)} &= \\bigl\\{([0], [1])^t,\\ ([0], [i])^t\\bigr\\}, \\\\
   \\mathcal{O}_4^{(1)} &= \\bigl\\{([1 + i], [1])^t,\\ ([1 + i], [i])^t\\bigr\\}.
   \\end{aligned}
   $$

   代表点をそれぞれ$b_1 := ([1], [0])^t$、$b_2 := ([1], [1 + i])^t$、$b_3 := ([0], [1])^t$、$b_4 := ([1 + i], [1])^t$にとると、各安定化群は

   $$
   \\begin{aligned}
   \\operatorname{Stab}_{\\Gamma_1}(b_1) &= \\operatorname{Stab}_{\\Gamma_1}(b_2) = \\bigl\\{\\operatorname{diag}(\\zeta_1, \\zeta_2) : \\zeta_1 \\in \\{\\pm 1\\},\\ \\zeta_2 \\in \\boldsymbol{\\mu}_4\\bigr\\}, \\\\
   \\operatorname{Stab}_{\\Gamma_1}(b_3) &= \\operatorname{Stab}_{\\Gamma_1}(b_4) = \\bigl\\{\\operatorname{diag}(\\zeta_1, \\zeta_2) : \\zeta_1 \\in \\boldsymbol{\\mu}_4,\\ \\zeta_2 \\in \\{\\pm 1\\}\\bigr\\}
   \\end{aligned}
   $$

   （すべて位数$2 \\cdot 4 = 8$）となる。よって$\\Gamma_1 \\backslash T_1$の軌道和は

   $$
   \\sum_{\\mathcal{O} \\in \\Gamma_1 \\backslash T_1} \\frac{1}{8\\,\\#\\operatorname{Stab}_{\\Gamma_1}(b_{\\mathcal{O}})}
   = 4 \\times \\frac{1}{8 \\cdot 8} = \\frac{4}{64} = \\frac{1}{16}
   $$

   である。

   **$\\Gamma_2 \\curvearrowright T_2$の軌道と安定化群**：同じく<!--ref:hermitian-class-finiteness#sec-63-4|第{n}章 §{n}.4-->[第63章 §63.4](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->の<!--ref:hermitian-class-finiteness#prop-63-2|命題 {n}.2-->[命題 63.2](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#prop-63-2)<!--/ref--> (2)より、$S := \\begin{pmatrix} 1 & 1 \\\\ 0 & -1 \\end{pmatrix}$とおくと$\\Gamma_2 = \\{\\zeta I_2,\\ \\zeta S : \\zeta \\in \\boldsymbol{\\mu}_4\\}$（位数$8$）は$i I_2$と$S$で生成され、法$2$では$i I_2\\colon ([x], [y])^t \\mapsto ([ix], [iy])^t$および$S\\colon ([x], [y])^t \\mapsto ([x + y], [y])^t$として働く。計算すると、$([0], [1])^t$の軌道は

   $$
   \\begin{aligned}
   ([0], [1])^t
   &\\xrightarrow{\\;S\\;} ([1], [1])^t
   \\xrightarrow{iI_2} ([i], [i])^t \\\\
   &\\xrightarrow{\\;S\\;} ([0], [i])^t
   \\xrightarrow{iI_2} ([0], [1])^t
   \\end{aligned}
   $$

   の$4$点軌道$\\mathcal{O}_1^{(2)} := \\{([0], [1])^t, ([1], [1])^t, ([0], [i])^t, ([i], [i])^t\\}$となり、残る$4$点は$([i], [1])^t$から

   $$
   \\begin{aligned}
   ([i], [1])^t
   &\\xrightarrow{\\;S\\;} ([1 + i], [1])^t
   \\xrightarrow{iI_2} ([1 + i], [i])^t \\\\
   &\\xrightarrow{\\;S\\;} ([1], [i])^t
   \\xrightarrow{iI_2} ([i], [1])^t
   \\end{aligned}
   $$

   と巡る$4$点軌道$\\mathcal{O}_2^{(2)} := \\{([i], [1])^t, ([1 + i], [1])^t, ([1], [i])^t, ([1 + i], [i])^t\\}$をなす。代表点$b_1' := ([0], [1])^t \\in \\mathcal{O}_1^{(2)}$および$b_2' := ([i], [1])^t \\in \\mathcal{O}_2^{(2)}$をとると、軌道・安定化群の公式より安定化群の位数は$\\frac{8}{4} = 2$であり、$-I_2 = (iI_2)^2$が法$2$で全点を固定するため$\\operatorname{Stab}_{\\Gamma_2}(b_1') = \\operatorname{Stab}_{\\Gamma_2}(b_2') = \\{\\pm I_2\\}$（位数$2$）に一致する。したがって$\\Gamma_2 \\backslash T_2$の軌道和は

   $$
   \\sum_{\\mathcal{O} \\in \\Gamma_2 \\backslash T_2} \\frac{1}{8\\,\\#\\operatorname{Stab}_{\\Gamma_2}(b_{\\mathcal{O}})}
   = 2 \\times \\frac{1}{8 \\cdot 2} = \\frac{2}{16} = \\frac{1}{8}
   $$

   である。

   **元の質量が保たれる理由**：$T_1$側では軌道数が$4$と多いが各軌道が$2$点に留まるため安定化群が大きく（位数$8$）残り、$1$軌道あたりの重みが$\\frac{1}{64}$に抑えられる。他方$T_2$側では軌道数が$2$と少ないが各軌道が$4$点へ広がるため安定化群が位数$2$まで縮み、$1$軌道あたりの重みが$\\frac{1}{16}$となる。全体として<!--ref:mass-inner-product-theta#thm-65-1|第{n}章 §{n}.1 定理 {n}.1-->[第65章 §65.1 定理 65.1](../chapters/ch65-mass-inner-product-and-genus-theta.md#thm-65-1)<!--/ref--> (2)の証明と同じ機構

   $$
   \\begin{aligned}
   \\sum_{\\mathcal{O} \\in \\Gamma_j \\backslash T_j} \\frac{1}{8\\,\\#\\operatorname{Stab}_{\\Gamma_j}(b_{\\mathcal{O}})}
   &= \\frac{1}{8\\,\\#\\Gamma_j}\\sum_{\\mathcal{O} \\in \\Gamma_j \\backslash T_j} \\#\\mathcal{O} \\\\
   &= \\frac{\\#T_j}{8\\,\\#\\Gamma_j} \\\\
   &= \\frac{1}{\\#\\Gamma_j}
   \\end{aligned}
   $$

   が働き、元の質量$\\frac{1}{16}, \\frac{1}{8}$が正確に保たれる。$\\blacksquare$
:::

---

<a id="exr-65-2"></a>
### 問題 65.2（計算・証明｜★★★）
本編<!--ref:mass-inner-product-theta#thm-65-2|第{n}章 §{n}.3 定理 {n}.2-->[第65章 §65.3 定理 65.2](../chapters/ch65-mass-inner-product-and-genus-theta.md#thm-65-2)<!--/ref-->の質量重み付きテータ写像$\\Theta\\colon M(K_0, \\mathbb{C}) \\to \\mathcal{O}(\\mathbb{H})$と$2$類$L_1, L_2$について、次の各問に答えよ。

1. 上半平面$\\mathbb{H}$上の関数$F$がすべての$\\tau \\in \\mathbb{H}$で$F(\\tau + 1) = F(\\tau)$および$F\\bigl(-\\frac{1}{20\\tau}\\bigr) = -20\\tau^2 F(\\tau)$を満たすとする。写像$W_{20}(\\tau) := -\\frac{1}{20\\tau}$と点$\\tau_1 := W_{20}(\\tau) - 1 \\in \\mathbb{H}$を用いて$W_{20}(\\tau_1)$を計算することにより、行列$\\begin{pmatrix} 1 & 0 \\\\ 20 & 1 \\end{pmatrix} \\in \\mathrm{SL}_2(\\mathbb{Z})$に対する重さ$2$の変換則

   $$
   F\\!\\left(\\frac{\\tau}{20\\tau + 1}\\right) = (20\\tau + 1)^2 F(\\tau) \\qquad (\\forall \\tau \\in \\mathbb{H})
   $$

   を証明せよ。さらに$\\tau = iy$（$y > 0$）で$y \\to 0+$とするとき、$\\Theta(f_0)(iy)$（$f_0 = (2, -1)$）と$\\Theta(\\mathbf{1})(iy)$（$\\mathbf{1} = (1, 1)$）の極限挙動を比較し、とくに$\\lim_{y \\to 0+} y^2\\,\\Theta(\\mathbf{1})(iy)$の値を求めよ。
2. $M(K_0, \\mathbb{C}) \\cong \\mathbb{C}^2$の質量重み付き内積$\\langle \\cdot, \\cdot \\rangle_{K_0}$に関して、任意の形式$f = (f_1, f_2)$の$\\mathbb{C}\\mathbf{1}$への直交射影と$(\\mathbb{C}\\mathbf{1})^\\perp = \\mathbb{C}f_0$への直交分解を求めよ。さらに正規化質量平均テータ級数$E_{\\mathrm{gen}}(\\tau) := \\frac{1}{\\langle \\mathbf{1}, \\mathbf{1}\\rangle_{K_0}}\\Theta(\\mathbf{1})(\\tau)$および$2\\,\\Theta(f_0)(\\tau)$の$u = e(\\tau)$展開において、$0 \\le n \\le 5$までの係数をすべて決定せよ。

::: details ヒント
1. $\\tau_1 = W_{20}(\\tau) - 1$に$W_{20}$をもう一度施して反転則と周期$1$を順に適用し、$y \\to 0+$は$t := \\frac{1}{20y} \\to +\\infty$へ移して<!--ref:lattice-poisson-theta#prop-58-2|第{n}章 命題 {n}.2-->[第58章 命題 58.2](../chapters/ch58-lattice-poisson-and-theta-series.md#prop-58-2)<!--/ref--> (3)の$u$展開の正則性を用います。
2. 実部と虚部を分けることで$\\theta_{L_1}, \\theta_{L_2}$を$2$変数二次形式のテータ級数の$2$乗に直し、$2$乗する前の級数を$u^5$まで数え上げてから展開します。
:::

::: details 解答
1. **合同変換則の証明**：$\\tau \\in \\mathbb{H}$に対して$\\operatorname{Im}\\bigl(W_{20}(\\tau)\\bigr) = \\frac{\\operatorname{Im}(\\tau)}{20\\lvert\\tau\\rvert^2} > 0$ゆえ$\\tau_1 := W_{20}(\\tau) - 1 = -\\frac{1 + 20\\tau}{20\\tau} \\in \\mathbb{H}$であり、

   $$
   W_{20}(\\tau_1) = -\\frac{1}{20\\tau_1} = \\frac{\\tau}{20\\tau + 1} \\in \\mathbb{H}
   $$

   となる。条件の反転則を$\\tau_1$に適用し、周期性$F(\\tau_1) = F\\bigl(W_{20}(\\tau) - 1\\bigr) = F\\bigl(W_{20}(\\tau)\\bigr)$を経て再び反転則を$\\tau$に適用すると、

   $$
   \\begin{aligned}
   F\\!\\left(\\frac{\\tau}{20\\tau + 1}\\right)
   &= F\\bigl(W_{20}(\\tau_1)\\bigr) \\\\
   &= -20\\tau_1^2 F(\\tau_1) \\\\
   &= -20\\tau_1^2 F\\bigl(W_{20}(\\tau)\\bigr) \\\\
   &= (-20\\tau_1^2)(-20\\tau^2) F(\\tau) \\\\
   &= (20\\tau_1 \\tau)^2 F(\\tau)
   \\end{aligned}
   $$

   を得る。$20\\tau_1\\tau = 20\\bigl(-\\frac{1 + 20\\tau}{20\\tau}\\bigr)\\tau = -(20\\tau + 1)$より$(20\\tau_1\\tau)^2 = (20\\tau + 1)^2$となり、所望の変換則が示された。

   **$\\tau = iy$（$y \\to 0+$）の挙動比較**：$t := \\frac{1}{20y} > 0$とおくと$W_{20}(iy) = it$であり、$y \\to 0+$は$t \\to +\\infty$に対応する。<!--ref:mass-inner-product-theta#thm-65-2|第{n}章 §{n}.3 定理 {n}.2-->[第65章 §65.3 定理 65.2](../chapters/ch65-mass-inner-product-and-genus-theta.md#thm-65-2)<!--/ref--> (1)の反転則から$\\Theta(f)(it) = 20y^2\\Theta(f)(iy)$、すなわち

   $$
   \\Theta(f)(iy) = \\frac{1}{20y^2}\\Theta(f)(it) = 20 t^2\\,\\Theta(f)(it)
   $$

   が成り立つ。$u_t := e(it) = e^{-2\\pi t} \\in (0, 1)$とおく。<!--ref:lattice-poisson-theta#prop-58-2|第{n}章 命題 {n}.2-->[第58章 命題 58.2](../chapters/ch58-lattice-poisson-and-theta-series.md#prop-58-2)<!--/ref--> (3)より$\\theta_{L_1}, \\theta_{L_2}$の$u$べき級数$\\widetilde{\\theta}_{L_j}(u)$は開単位円板$D(0, 1)$上で正則であるため、任意の$f \\in M(K_0, \\mathbb{C})$に対しても$\\Theta(f)(\\tau) = \\widetilde{\\Theta}_f(e(\\tau))$となる$D(0, 1)$上の正則関数$\\widetilde{\\Theta}_f(u)$が定まる。

   - $f = f_0 = (2, -1)$のとき、定理 65.2 (2)より$\\widetilde{\\Theta}_{f_0}(u) = \\frac{1}{2}u + \\sum_{n=3}^\\infty c_n u^n = \\frac{1}{2}u + u^3 g(u)$（$g$は$D(0, 1)$上正則）と書ける。コンパクト円板$\\lvert u\\rvert \\le e^{-2\\pi}$上で$\\lvert g(u)\\rvert \\le C$（$C \\ge 0$定数）と有界ゆえ、$t \\ge 1$（$u_t \\le e^{-2\\pi}$）で$\\Theta(f_0)(it) = \\frac{1}{2}u_t + O(u_t^3)$となる。したがって

     $$
     \\Theta(f_0)(iy) = 10 t^2 e^{-2\\pi t}\\bigl(1 + O(e^{-4\\pi t})\\bigr) \\xrightarrow{\\;y \\to 0+\\;} 0
     $$

     と指数的に$0$へ減衰する。
   - $f = \\mathbf{1} = (1, 1)$のときは$\\widetilde{\\Theta}_{\\mathbf{1}}(0) = \\frac{1}{16} + \\frac{1}{8} = \\frac{3}{16} \\ne 0$であり、$\\widetilde{\\Theta}_{\\mathbf{1}}$の$u = 0$での連続性から$t \\to +\\infty$（$u_t \\to 0$）で$\\Theta(\\mathbf{1})(it) \\to \\frac{3}{16}$となる。よって

     $$
     \\begin{aligned}
     \\lim_{y \\to 0+} y^2\\,\\Theta(\\mathbf{1})(iy)
     &= \\lim_{t \\to +\\infty} \\frac{1}{20}\\,\\Theta(\\mathbf{1})(it) \\\\
     &= \\frac{1}{20}\\cdot\\frac{3}{16} \\\\
     &= \\frac{3}{320} \\ne 0
     \\end{aligned}
     $$

     が得られ、$\\Theta(\\mathbf{1})(iy)$は$y \\to 0+$で$\\frac{3}{320 y^2}$の速さで発散する。

2. **直交分解**：$\\langle \\mathbf{1}, \\mathbf{1}\\rangle_{K_0} = \\frac{1}{16} + \\frac{1}{8} = \\frac{3}{16}$および$\\langle \\mathbf{1}, f\\rangle_{K_0} = \\frac{1}{16}f_1 + \\frac{1}{8}f_2 = \\frac{f_1 + 2f_2}{16}$であるから、任意の$f = (f_1, f_2)$の$\\mathbb{C}\\mathbf{1}$への直交射影と直交補空間$\\mathbb{C}f_0$への分解は

   $$
   \\begin{aligned}
   \\operatorname{proj}_{\\mathbb{C}\\mathbf{1}}(f)
   &= \\frac{\\langle \\mathbf{1}, f\\rangle_{K_0}}{\\langle \\mathbf{1}, \\mathbf{1}\\rangle_{K_0}}\\,\\mathbf{1}
   = \\frac{f_1 + 2f_2}{3}(1, 1), \\\\
   f - \\operatorname{proj}_{\\mathbb{C}\\mathbf{1}}(f)
   &= \\frac{f_1 - f_2}{3}\\,(2, -1)
   = \\frac{f_1 - f_2}{3}\\,f_0
   \\end{aligned}
   $$

   となる（実際$\\langle \\mathbf{1}, f_0\\rangle_{K_0} = \\frac{2 - 2}{16} = 0$）。また$\\langle \\mathbf{1}, \\mathbf{1}\\rangle_{K_0} = \\frac{3}{16}$より

   $$
   \\begin{aligned}
   E_{\\mathrm{gen}}(\\tau)
   &= \\frac{16}{3}\\left(\\frac{1}{16}\\theta_{L_1}(\\tau) + \\frac{1}{8}\\theta_{L_2}(\\tau)\\right)
   = \\frac{1}{3}\\theta_{L_1}(\\tau) + \\frac{2}{3}\\theta_{L_2}(\\tau), \\\\
   2\\,\\Theta(f_0)(\\tau)
   &= \\frac{1}{4}\\bigl(\\theta_{L_1}(\\tau) - \\theta_{L_2}(\\tau)\\bigr)
   \\end{aligned}
   $$

   である。

   **$0 \\le n \\le 5$までの係数決定**：基底座標の列ベクトルを$v = (z_1, z_2)^t = (x_1 + iy_1,\\ x_2 + iy_2)^t \\in \\mathbb{Z}[i]^2$（$x_k, y_k \\in \\mathbb{Z}$）と実部・虚部に分けると、$H_1, H_2$が実対称行列ゆえ

   $$
   \\begin{aligned}
   h_1(v, v) &= (x_1^2 + 5x_2^2) + (y_1^2 + 5y_2^2), \\\\
   h_2(v, v) &= (2x_1^2 + 2x_1 x_2 + 3x_2^2) + (2y_1^2 + 2y_1 y_2 + 3y_2^2)
   \\end{aligned}
   $$

   と分離する。<!--ref:lattice-poisson-theta#prop-58-2|第{n}章 命題 {n}.2-->[第58章 命題 58.2](../chapters/ch58-lattice-poisson-and-theta-series.md#prop-58-2)<!--/ref--> (1)より$\\theta_{L_1}(\\tau), \\theta_{L_2}(\\tau)$は$\\mathbb{H}$上で絶対収束するため多重級数を実部と虚部の積へ分解でき、$\\theta_{L_1}(\\tau) = A_1(u)^2$、$\\theta_{L_2}(\\tau) = A_2(u)^2$となる（ここで$A_1(u) := \\sum_{a, b \\in \\mathbb{Z}} u^{a^2 + 5b^2},\\ A_2(u) := \\sum_{a, b \\in \\mathbb{Z}} u^{2a^2 + 2ab + 3b^2}$）。

   $0 \\le m \\le 5$の解$(a, b) \\in \\mathbb{Z}^2$をそれぞれ数え上げると：
   - $a^2 + 5b^2 \\le 5$：$b = 0$で$a = 0$（値$0$、$1$個）、$a = \\pm 1$（値$1$、$2$個）、$a = \\pm 2$（値$4$、$2$個）；$\\lvert b\\rvert = 1$で$a = 0$（値$5$、$2$個）。よって$A_1(u) = 1 + 2u + 2u^4 + 2u^5 + O(u^6)$。
   - $2a^2 + 2ab + 3b^2 = 2\\bigl(a + \\frac{b}{2}\\bigr)^2 + \\frac{5}{2}b^2 \\le 5$：$\\lvert b\\rvert \\ge 2$では$\\frac{5}{2}b^2 \\ge 10 > 5$ゆえ$\\lvert b\\rvert \\le 1$に限られる。$b = 0$で$a = 0$（値$0$、$1$個）、$a = \\pm 1$（値$2$、$2$個）；$b = 1$で$2a^2 + 2a + 3 \\le 5 \\iff a(a + 1) \\le 1$ゆえ$a \\in \\{0, -1\\}$（値$3$、$2$個）；$b = -1$で対称に$a \\in \\{0, 1\\}$（値$3$、$2$個）。よって$A_2(u) = 1 + 2u^2 + 4u^3 + O(u^6)$。

   これらを$2$乗して$u^5$まで展開すると、

   $$
   \\begin{aligned}
   \\theta_{L_1}(\\tau) &= 1 + 4u + 4u^2 + 4u^4 + 12u^5 + O(u^6), \\\\
   \\theta_{L_2}(\\tau) &= 1 + 4u^2 + 8u^3 + 4u^4 + 16u^5 + O(u^6)
   \\end{aligned}
   $$

   となる（$(1 + 2u + 2u^4 + 2u^5)^2$の$u^5$係数は$2 \\cdot 1 \\cdot 2 + 2 \\cdot 2 \\cdot 2 = 12$、$(1 + 2u^2 + 4u^3)^2$の$u^5$係数は$2 \\cdot 2 \\cdot 4 = 16$）。よって求める$2$つの形式の展開は

   $$
   \\begin{aligned}
   E_{\\mathrm{gen}}(\\tau)
   &= 1 + \\frac{4}{3}u + 4u^2 + \\frac{16}{3}u^3 + 4u^4 + \\frac{44}{3}u^5 + O(u^6), \\\\
   2\\,\\Theta(f_0)(\\tau)
   &= u - 2u^3 - u^5 + O(u^6)
   \\end{aligned}
   $$

   である。$\\blacksquare$
:::
`,n={};export{n as figures,a as rawExerciseMarkdown,$ as rawMarkdown};
