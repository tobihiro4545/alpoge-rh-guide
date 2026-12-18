const n=`# 第<!--chnum:theta-kernels-seesaw-->70<!--/chnum-->章 重み付きテータ核と有限シーソー恒等式——シンプレクティック空間と簡約双対対

<!--ref:mass-inner-product-theta#thm-65-2|第{n}章 定理 {n}.2-->[第65章 定理 65.2](./ch65-mass-inner-product-and-genus-theta.md#thm-65-2)<!--/ref-->で扱った質量重み$\\mu = \\bigl(\\frac{1}{16}, \\frac{1}{8}\\bigr)$とベクトル$f = {}^t(2, -1)$に対し、重み$\\nu = \\bigl(1, \\frac{1}{2}\\bigr)$のベクトル$g = {}^t(1, i)$を複素核$K = \\begin{pmatrix} 1 & i \\\\ 2 & 1 - i \\end{pmatrix}$で結び合わせる。$f$を重み$\\mu$と核$K$で送った順方向像$Lf$と$g$の$\\nu$-内積を計算しても、逆に$g$を重み$\\nu$と共役核$\\overline{K}$で引き戻した逆方向像$L^* g$と$f$の$\\mu$-内積を計算しても、値は同じになる（本書の内積は第$1$変数が反線形・第$2$変数が線形）：

$$
\\langle g, Lf\\rangle_\\nu = \\langle L^* g, f\\rangle_\\mu = \\frac{3(1 - i)}{16}.
$$

直前の第XIII部（<!--ch:cm-theta-behrend..admissible-data-scales-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）では、総正定値側のCMテータ級数の原点高階微分から、CM正規形の条件のもとで$p$進桁和と相手座標との衝突に制約された不活性素数の付値下界を引き出し、各不活性素数$p \\le L$と$2e < \\ell_0$なる各正奇数$e$で座標衝突を半数以下に抑える疎集合と分解素数対を備えた許容データ（<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->）を構成した。しかし「$0$はどの素数冪でも割り切れ、どんな正の上界よりも小さい」ため、作った量が$0$や少数の従属な方向に潰れていないことを別に保証しなければ、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->が求める素数冪残差の片側上界には届かない。

なぜここで二本のテータリフトの鎖が必要になるのか。総定値なユニタリ群上の鎖では、固定レベルのリフトが有限類集合上の重み付き和になるため、その有限性単独から整性が出るわけではないものの、CMテータ微分の一般の整性・可除性評価（<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->で原典から借りる）を鎖の上に活かす側を担う一方、独立な保型形式を多数取り出すのは難しい。逆に不定値空間$Y_0$から出発する鎖では、内積や周期が連続変数をもつ商空間上の積分になるものの、左端の$Y_0$上でポアンカレ像に平行移動と良い型への射影を施すことで多数の一次独立な元を取り出せる（<!--ch:second-moment-preimage..theta-lifts-->[第72章](./ch72-second-moment-and-preimage-dimension.md)〜[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->）。

この両者を同じ終点空間で結び合わせる第一歩として、本章では$2$変数核で結ばれた二つの重み付き空間の間で順方向の和と逆方向の和を内積の中で入れ替え、部分空間への制限と逆向きリフトを釣り合わせる**有限シーソー恒等式**を証明する。さらにこの仕組みを保型形式の連続積分へ移す舞台となる**シンプレクティック空間**と**簡約双対対**の定義までは本章で行う。実際の空間列を定めたうえで原典の保型シーソー恒等式を外部入力として受け取り、非零定数を吸収した一斉等式を導く作業は次章（<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->）で行う。

---

<a id="sec-70-1"></a>
## §70.1 重み付きテータ核と随伴

::: prereq
### ピーターソン内積とポアンカレ級数の係数抽出 | <!--ref:lattice-theta-poincare#def-61-1|第{n}章 定義 {n}.1-->[第61章 定義 61.1](./ch61-lattice-theta-and-poincare-series.md#def-61-1)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-61-3|定理 {n}.3-->[定理 61.3](./ch61-lattice-theta-and-poincare-series.md#thm-61-3)<!--/ref-->
第$1$変数反線形・第$2$変数線形のエルミート内積規約と、ポアンカレ級数との内積によるフーリエ係数の抽出。

### 代数的保型形式の関数空間表示と重み付き内積 | <!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 定理 {n}.2-->[第64章 定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->・<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](./ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->
自明重みでの有限類集合上の関数空間との同一視、および安定化群重み付き内積。

### ガウス整数環上の格子テータ写像 | <!--ref:mass-inner-product-theta#thm-65-2|第{n}章 定理 {n}.2-->[第65章 定理 65.2](./ch65-mass-inner-product-and-genus-theta.md#thm-65-2)<!--/ref-->
$\\mathbb{Z}[i]$上の$2$類のエルミート格子に対する重み付き格子テータ写像。
:::

### 係数抽出から2変数核の随伴へ

<!--ref:mass-inner-product-theta#thm-65-2|第{n}章 定理 {n}.2-->[第65章 定理 65.2](./ch65-mass-inner-product-and-genus-theta.md#thm-65-2)<!--/ref-->では、$\\mathbb{Z}[i]$上のエルミート格子$L_1, L_2$（$H_1 = \\operatorname{diag}(1, 5)$と$H_2 = \\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix}$）に対して、重み$\\mu = (\\frac{1}{16}, \\frac{1}{8})$を伴うテータ写像$\\Theta(f) = \\frac{1}{16}f_1\\theta_{L_1} + \\frac{1}{8}f_2\\theta_{L_2}$を調べた。$f = (2, -1)$は単純和なら$2 + (-1) = 1$になるところ、重み$\\mu$を付けて足すことで定数項が$\\frac{2}{16} - \\frac{1}{8} = 0$と消え、局所座標$u = e(\\tau) = \\exp(2\\pi i\\tau)$の$1$次の係数が$\\frac{1}{2}$になることを確かめた。各格子$L_i$がノルム$n$を表す表現数を$r_{L_i}(n)$と書けば、$\\Theta(f)$の第$n$フーリエ係数は、重み$\\mu$のもとで第$1$変数に各$n$を固定したベクトル$\\bigl(r_{L_1}(n), r_{L_2}(n)\\bigr)$、第$2$変数に$f$をおいて内積をとった値に等しい。

係数を内積として読み取る視点は、ポアンカレ級数によって尖点形式のフーリエ係数を抽出した<!--ref:lattice-theta-poincare#thm-61-3|第{n}章 定理 {n}.3-->[第61章 定理 61.3](./ch61-lattice-theta-and-poincare-series.md#thm-61-3)<!--/ref-->から一貫して続いている。<!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 定理 {n}.2-->[第64章 定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->のように総定値側の空間が有限集合上の重み付き空間として表されるとき、$2$変数核$K_{ji}$による和$(Lf)_j = \\sum_{i \\in I}\\mu_i K_{ji} f_i$の相手側の重み付き空間$(\\mathbb{C}^J, \\langle \\cdot, \\cdot\\rangle_\\nu)$との内積$\\langle g, Lf\\rangle_\\nu$を計算すると、有限和の順序交換から

$$
\\sum_{j \\in J}\\nu_j \\overline{g_j}\\left(\\sum_{i \\in I}\\mu_i K_{ji} f_i\\right)
= \\sum_{i \\in I}\\mu_i\\,\\overline{\\left(\\sum_{j \\in J}\\nu_j \\overline{K_{ji}}\\,g_j\\right)}\\,f_i
$$

が現れ、逆向きの写像には終域の重み$\\nu_j$と核の複素共役$\\overline{K_{ji}}$が必然的に伴う。まず有限集合の模型で、重み付き内積と核による順逆二つのリフトの関係を定めよう。

<a id="def-70-1"></a>
> **定義 70.1（有限重み付き内積と$2$変数核のリフト・逆向きリフト）**
> 空でない有限集合$I, J$に正の重み$\\mu = (\\mu_i)_{i \\in I} \\in \\mathbb{R}_{>0}^I$および$\\nu = (\\nu_j)_{j \\in J} \\in \\mathbb{R}_{>0}^J$を定める。
>
> 1. **重み付き内積（第$1$変数反線形・第$2$変数線形）**
>    $\\mathbb{C}^I$および$\\mathbb{C}^J$上の内積をそれぞれ
>
>    $$
>    \\begin{aligned}
>    \\langle f', f\\rangle_\\mu &:= \\sum_{i \\in I} \\mu_i\\,\\overline{f'_i}\\,f_i \\qquad (f', f \\in \\mathbb{C}^I), \\\\
>    \\langle g, h\\rangle_\\nu &:= \\sum_{j \\in J} \\nu_j\\,\\overline{g_j}\\,h_j \\qquad (g, h \\in \\mathbb{C}^J)
>    \\end{aligned}
>    $$
>
>    と定める。
> 2. **順方向リフトと逆向きリフト**
>    行列$K = (K_{ji})_{(j, i) \\in J \\times I} \\in \\mathbb{C}^{J \\times I}$を**$2$変数核**と呼ぶ。$K$が定める$\\mathbb{C}$-線形写像$L\\colon \\mathbb{C}^I \\to \\mathbb{C}^J$と**逆向きリフト**$L^*\\colon \\mathbb{C}^J \\to \\mathbb{C}^I$を
>
>    $$
>    \\begin{aligned}
>    (Lf)_j &:= \\sum_{i \\in I} \\mu_i\\,K_{ji}\\,f_i \\qquad (j \\in J), \\\\
>    (L^* g)_i &:= \\sum_{j \\in J} \\nu_j\\,\\overline{K_{ji}}\\,g_j \\qquad (i \\in I)
>    \\end{aligned} \\tag{70.1}
>    $$
>
>    によって定義する。

<!--ref:lattice-theta-poincare#def-61-1|第{n}章 定義 {n}.1-->[第61章 定義 61.1](./ch61-lattice-theta-and-poincare-series.md#def-61-1)<!--/ref-->および<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](./ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->の通り、本書の内積は一貫して第$1$変数が反線形・第$2$変数が線形である。この規約のもとで$L$と$L^*$をともに$\\mathbb{C}$-線形写像とし、かつ随伴関係$\\langle g, Lf\\rangle_\\nu = \\langle L^* g, f\\rangle_\\mu$を成り立たせるため、逆向きリフトの核には複素共役が付く<!--mn:mn-70-1-->。

::: margin mn-70-1 | 随伴関係と共役の位置 | 逆向きリフトの核には複素共役が付く
$L$も$L^*$も$\\mathbb{C}$-線形写像として定義されます。$\\langle g, Lf\\rangle_\\nu$では核$K_{ji}$に共役は掛かりませんが、$\\langle L^* g, f\\rangle_\\mu$では第$1$変数$(L^* g)_i$全体に共役が掛かるため、$\\overline{(L^* g)_i}$の核が$\\overline{\\overline{K_{ji}}} = K_{ji}$に戻るように$L^*$側の核へ$\\overline{K_{ji}}$を入れておきます。
:::

冒頭の例を手計算して、係数と複素共役の働きを確かめよう。$I = J = \\{1, 2\\}$とし、$\\mu = \\bigl(\\frac{1}{16}, \\frac{1}{8}\\bigr)$、$\\nu = \\bigl(1, \\frac{1}{2}\\bigr)$、核とベクトルを

$$
\\begin{aligned}
K &= \\begin{pmatrix} 1 & i \\\\ 2 & 1 - i \\end{pmatrix}, \\\\
f &= \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}, \\\\
g &= \\begin{pmatrix} 1 \\\\ i \\end{pmatrix}
\\end{aligned}
$$

とおく。まず順方向リフト$Lf$を計算すると、

$$
\\begin{aligned}
(Lf)_1
&= \\frac{1}{16}\\cdot 1\\cdot 2 + \\frac{1}{8}\\cdot i\\cdot(-1)
= \\frac{1 - i}{8}, \\\\
(Lf)_2
&= \\frac{1}{16}\\cdot 2\\cdot 2 + \\frac{1}{8}(1 - i)(-1)
= \\frac{1 + i}{8}
\\end{aligned}
$$

を得る。したがって$\\nu$-内積の左辺$\\langle g, Lf\\rangle_\\nu$は

$$
\\begin{aligned}
\\langle g, Lf\\rangle_\\nu
&= 1\\cdot\\overline{1}\\cdot\\frac{1 - i}{8}
+ \\frac{1}{2}\\cdot\\overline{i}\\cdot\\frac{1 + i}{8} \\\\
&= \\frac{1 - i}{8} + \\frac{-i(1 + i)}{16} \\\\
&= \\frac{2 - 2i + 1 - i}{16}
= \\frac{3(1 - i)}{16}
\\end{aligned}
$$

となる。次に逆向きリフト$L^* g$では$\\overline{K_{ji}}$を用いるので、

$$
\\begin{aligned}
(L^* g)_1
&= 1\\cdot 1\\cdot 1 + \\frac{1}{2}\\cdot 2\\cdot i
= 1 + i, \\\\
(L^* g)_2
&= 1\\cdot(-i)\\cdot 1 + \\frac{1}{2}(1 + i)i
= -\\frac{1 + i}{2}
\\end{aligned}
$$

となり、$\\mu$-内積の右辺$\\langle L^* g, f\\rangle_\\mu$を計算すると

$$
\\begin{aligned}
\\langle L^* g, f\\rangle_\\mu
&= \\frac{1}{16}\\,\\overline{1 + i}\\cdot 2
+ \\frac{1}{8}\\,\\overline{\\left(-\\frac{1 + i}{2}\\right)}\\cdot(-1) \\\\
&= \\frac{2(1 - i)}{16} + \\frac{1 - i}{16}
= \\frac{3(1 - i)}{16}
\\end{aligned}
$$

となって両辺が一致する。一方、$L^*$の定義で核の複素共役を落として$(\\widetilde{L}g)_i := \\sum_{j \\in J}\\nu_j K_{ji} g_j$と誤ると、

$$
\\begin{aligned}
(\\widetilde{L}g)_1 &= 1 + i, \\\\
(\\widetilde{L}g)_2 &= i + \\frac{1}{2}(1 - i)i = \\frac{1 + 3i}{2}, \\\\
\\langle \\widetilde{L}g, f\\rangle_\\mu
&= \\frac{2(1 - i)}{16} - \\frac{1 - 3i}{16}
= \\frac{1 + i}{16} \\ne \\frac{3(1 - i)}{16}
\\end{aligned}
$$

のように一般には一致が崩れる。実数値核では見えにくい共役の役割が、複素数の核では直ちに現れる。

さらに、逆向きリフトで共役は残しても終域の重み$\\nu$を落として$(\\widehat{L}g)_i := \\sum_{j \\in J}\\overline{K_{ji}}\\,g_j$と誤るとどうなるだろうか。同じ例で計算すると、

$$
\\begin{aligned}
(\\widehat{L}g)_1 &= 1\\cdot 1 + 2\\cdot i = 1 + 2i, \\\\
(\\widehat{L}g)_2 &= (-i)\\cdot 1 + (1 + i)i = -1, \\\\
\\langle \\widehat{L}g, f\\rangle_\\mu
&= \\frac{2(1 - 2i)}{16} + \\frac{1}{8}
= \\frac{1 - i}{4} \\ne \\frac{3(1 - i)}{16}
\\end{aligned}
$$

となってこれも一致しない。第$2$成分の重み$\\nu_2 = \\frac{1}{2}$を落としたことで、二重和の$j = 2$の寄与が$2$倍に膨らんで随伴関係が壊れてしまうのである。

### 多段合成の順序反転とリース表現

この随伴関係と多段合成の順序反転、および連続商積分による写像を定義する土台となる有限次元空間のリース表現を、まとめて証明しよう。

<a id="thm-70-1"></a>
> **定理 70.1（有限重み付き空間の随伴恒等式・合成の順序反転とリース表現定理）**
> 定義 70.1の重み付き有限次元空間に対して次が成り立つ。
>
> 1. **正定値エルミート性と随伴恒等式**
>    $\\langle \\cdot, \\cdot\\rangle_\\mu$および$\\langle \\cdot, \\cdot\\rangle_\\nu$はそれぞれ$\\mathbb{C}^I,\\ \\mathbb{C}^J$上の正定値エルミート内積であり、任意の$f \\in \\mathbb{C}^I$と$g \\in \\mathbb{C}^J$に対して
>
>    $$
>    \\langle g, Lf\\rangle_\\nu = \\langle L^* g, f\\rangle_\\mu \\tag{70.2}
>    $$
>
>    が成り立つ。さらに(70.2)を全$f, g$で満たす写像$L^*\\colon \\mathbb{C}^J \\to \\mathbb{C}^I$は(70.1)によってただ$1$つに定まる。
> 2. **多段合成の順序反転**
>    有限重み付き集合の列$(I_0, \\mu^{(0)}), (I_1, \\mu^{(1)}), \\dots, (I_m, \\mu^{(m)})$（$m \\in \\mathbb{N},\\ m \\ge 1$）と各段の核リフト$L_s\\colon \\mathbb{C}^{I_{s-1}} \\to \\mathbb{C}^{I_s}$（$1 \\le s \\le m$）に対し、合成写像$L_{\\mathrm{comp}} := L_m \\circ \\cdots \\circ L_1$の随伴は
>
>    $$
>    (L_m \\circ \\cdots \\circ L_1)^* = L_1^* \\circ \\cdots \\circ L_m^*
>    $$
>
>    と順序が反転する。
> 3. **有限次元正定値エルミート空間のリース表現**
>    $(V, \\langle \\cdot, \\cdot\\rangle_V)$を有限次元複素ベクトル空間上の任意の正定値エルミート内積空間（とくに$(\\mathbb{C}^J, \\langle \\cdot, \\cdot\\rangle_\\nu)$）とし、$\\Lambda\\colon V \\to \\mathbb{C}$を反線形汎関数、すなわち任意の$a, b \\in \\mathbb{C}$と$v_1, v_2 \\in V$で$\\Lambda(a v_1 + b v_2) = \\overline{a}\\Lambda(v_1) + \\overline{b}\\Lambda(v_2)$を満たす写像とする。このとき、すべての$v \\in V$に対して$\\Lambda(v) = \\langle v, h\\rangle_V$を満たす元$h \\in V$がただ$1$つ存在する。とくに$V = \\mathbb{C}^J$のとき、第$j$標準基底ベクトルを$e_j$とおけば$h_j = \\nu_j^{-1}\\Lambda(e_j)$である。

**証明.** **(1)** 任意の$f, f', f'' \\in \\mathbb{C}^I$と$a, b \\in \\mathbb{C}$に対し、第$1$変数の共役線形性・第$2$変数の線形性・エルミート対称性$\\overline{\\langle f', f\\rangle_\\mu} = \\langle f, f'\\rangle_\\mu$は和の各項$\\mu_i\\overline{f'_i}f_i$から直ちに従う。また$\\mu_i > 0$ゆえ$\\langle f, f\\rangle_\\mu = \\sum_{i \\in I}\\mu_i\\lvert f_i\\rvert^2 \\ge 0$であり、等号は全$i$で$f_i = 0$のときに限られる。$\\langle \\cdot, \\cdot\\rangle_\\nu$も同様である。

随伴恒等式(70.2)は有限和の順序交換により

$$
\\begin{aligned}
\\langle g, Lf\\rangle_\\nu
&= \\sum_{j \\in J}\\nu_j\\,\\overline{g_j}\\left(\\sum_{i \\in I}\\mu_i K_{ji} f_i\\right) \\\\
&= \\sum_{i \\in I}\\mu_i\\left(\\sum_{j \\in J}\\nu_j K_{ji}\\,\\overline{g_j}\\right)f_i \\\\
&= \\sum_{i \\in I}\\mu_i\\,\\overline{\\left(\\sum_{j \\in J}\\nu_j\\,\\overline{K_{ji}}\\,g_j\\right)}\\,f_i \\\\
&= \\langle L^* g, f\\rangle_\\mu
\\end{aligned}
$$

と計算される。別の写像$M\\colon \\mathbb{C}^J \\to \\mathbb{C}^I$も全$f, g$で$\\langle Mg, f\\rangle_\\mu = \\langle g, Lf\\rangle_\\nu$を満たすなら$\\langle Mg - L^* g, f\\rangle_\\mu = 0$となり、$f = Mg - L^* g$を代入して正定値性から$Mg = L^* g$を得る（一意性）。

**(2)** $m = 1$では自明である。$m \\ge 2$のとき$m - 1$段で成立を仮定し、$U := L_{m-1} \\circ \\cdots \\circ L_1$とおくと、任意の$f \\in \\mathbb{C}^{I_0}$と$g \\in \\mathbb{C}^{I_m}$に対して(1)と帰納仮定から

$$
\\begin{aligned}
\\langle g, (L_m \\circ U)f\\rangle_{\\mu^{(m)}}
&= \\langle L_m^* g, U f\\rangle_{\\mu^{(m-1)}} \\\\
&= \\langle U^*(L_m^* g), f\\rangle_{\\mu^{(0)}} \\\\
&= \\bigl\\langle (L_1^* \\circ \\cdots \\circ L_m^*)g, f\\bigr\\rangle_{\\mu^{(0)}}
\\end{aligned}
$$

を得る。(1)の一意性より$(L_m \\circ \\cdots \\circ L_1)^* = L_1^* \\circ \\cdots \\circ L_m^*$である。

**(3)** 一意性は(1)と同様に$\\langle v, h - h'\\rangle_V = 0$へ$v = h - h'$を代入して従う。存在については、$\\dim_{\\mathbb{C}} V = 0$では$h = 0$が成り立つ。

$d := \\dim_{\\mathbb{C}} V \\ge 1$のとき、反線形汎関数$\\Lambda$の値を座標の積に直すため、まず任意の基底からグラム＝シュミットの正規直交化で正規直交基底$(u_1, \\dots, u_d)$の存在を確かめよう。任意の非零元$v \\in V \\setminus \\{0\\}$に対して正定値性から$\\lVert v\\rVert_V := \\sqrt{\\langle v, v\\rangle_V} > 0$である。基底$(v_1, \\dots, v_d)$から$v_1 \\ne 0$ゆえ$u_1 := \\lVert v_1\\rVert_V^{-1}v_1$とおくと、$\\operatorname{Span}_{\\mathbb{C}}(u_1) = \\operatorname{Span}_{\\mathbb{C}}(v_1)$を張る正規直交系を得る。帰納的に$2 \\le s \\le d$に対し、$u_1, \\dots, u_{s-1}$が$v_1, \\dots, v_{s-1}$と同じ部分空間を張る正規直交系であるとき、

$$
w_s := v_s - \\sum_{r=1}^{s-1}\\langle u_r, v_s\\rangle_V u_r
$$

とおく。$\\sum_{r=1}^{s-1}\\langle u_r, v_s\\rangle_V u_r \\in \\operatorname{Span}_{\\mathbb{C}}(v_1, \\dots, v_{s-1})$であり、$v_1, \\dots, v_d$は線形独立ゆえ$w_s \\ne 0$（したがって$\\lVert w_s\\rVert_V > 0$）である。さらに任意の$r < s$について

$$
\\langle u_r, w_s\\rangle_V
= \\langle u_r, v_s\\rangle_V - \\sum_{k=1}^{s-1}\\langle u_k, v_s\\rangle_V\\langle u_r, u_k\\rangle_V
= \\langle u_r, v_s\\rangle_V - \\langle u_r, v_s\\rangle_V
= 0
$$

となるから、$u_s := \\lVert w_s\\rVert_V^{-1}w_s$を加えれば$u_1, \\dots, u_s$は$v_1, \\dots, v_s$と同じ空間を張る正規直交系となる。こうして正規直交基底$(u_1, \\dots, u_d)$が得られる。

そこで$h := \\sum_{s=1}^d \\Lambda(u_s)u_s \\in V$とおくと、任意の$v = \\sum_{s=1}^d c_s u_s \\in V$に対し$\\Lambda$の反線形性と$\\langle \\cdot, \\cdot\\rangle_V$の正規直交性から

$$
\\begin{aligned}
\\Lambda(v)
&= \\sum_{s=1}^d \\overline{c_s}\\,\\Lambda(u_s) \\\\
&= \\left\\langle \\sum_{s=1}^d c_s u_s,\\, \\sum_{r=1}^d \\Lambda(u_r)u_r\\right\\rangle_V \\\\
&= \\langle v, h\\rangle_V
\\end{aligned}
$$

が従う。とくに$V = \\mathbb{C}^J$で$v = e_j$を代入すれば$\\Lambda(e_j) = \\langle e_j, h\\rangle_\\nu = \\nu_j h_j$ゆえ$h_j = \\nu_j^{-1}\\Lambda(e_j)$である。$\\blacksquare$

定理 70.1 (2), (3)を短い例で検算しよう。$I_0 = I_1 = \\{1, 2\\},\\ I_2 = \\{1\\}$に重み$\\mu^{(0)} = (1, \\frac{1}{2}),\\ \\mu^{(1)} = (\\frac{1}{3}, 1),\\ \\mu^{(2)} = (2)$を定め、核とベクトルを

$$
\\begin{aligned}
K^{(1)} &= \\begin{pmatrix} 1 & i \\\\ 0 & 2 \\end{pmatrix}, &
K^{(2)} &= \\begin{pmatrix} 3 & -i \\end{pmatrix}, \\\\
f &= \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}, &
h &= (i)
\\end{aligned}
$$

とおく。順方向は$L_1 f = {}^t(1 + i, 2)$から$(L_2 \\circ L_1)f = (1 - i)$となり、逆方向は$L_2^* h = {}^t(6i, -2)$から$(L_1^* \\circ L_2^*)h = {}^t(2i, -2)$となる。両者の内積を計算すると

$$
\\begin{aligned}
\\langle h, (L_2 \\circ L_1)f\\rangle_{\\mu^{(2)}}
&= 2\\,\\overline{i}\\,(1 - i) = -2 - 2i, \\\\
\\bigl\\langle (L_1^* \\circ L_2^*)h, f\\bigr\\rangle_{\\mu^{(0)}}
&= 1(-2i)\\cdot 1 + \\frac{1}{2}(-2)\\cdot 2 = -2 - 2i
\\end{aligned}
$$

となって一致する。

また重み$\\mu = \\bigl(\\frac{1}{16}, \\frac{1}{8}\\bigr)$の$(\\mathbb{C}^2, \\langle \\cdot, \\cdot\\rangle_\\mu)$上で反線形汎関数$\\Lambda(v) := \\overline{v_1} + i\\overline{v_2}$をとると、$\\Lambda(e_1) = 1,\\ \\Lambda(e_2) = i$に各重みの逆数を掛けて表現ベクトル$h = {}^t(16, 8i)$が定まる。

定理 70.1 の計算では添字集合が有限であったため二重和の順序交換は無条件に成り立った。しかし保型形式では、内積や周期が連続商空間上の積分として与えられるため、積分の収束や順序交換はこの有限和模型とは別に保証が必要になる。次節では有限集合上で「制限」と「同じ核に由来する逆向きリフト」がどう噛み合うかを確かめ、続いて<!--ref:theta-kernels-seesaw#sec-70-3|§{n}.3-->[§70.3](#sec-70-3)<!--/ref-->でシンプレクティック空間上の双対対とシーソー原理へ移る。

---

<a id="sec-70-2"></a>
## §70.2 制限・拡張と有限シーソー恒等式

::: prereq
### 有限重み付き空間の随伴恒等式 | <!--ref:theta-kernels-seesaw#def-70-1|§{n}.1 定義 {n}.1-->[§70.1 定義 70.1](#def-70-1)<!--/ref-->・<!--ref:theta-kernels-seesaw#thm-70-1|定理 {n}.1-->[定理 70.1](#thm-70-1)<!--/ref-->
有限重み付き内積、核リフトと逆向きリフトの随伴恒等式。
:::

### 有限重み付き集合における制限・拡張の模型

大きな空間$G'$へ送った形式を部分集合$H'$へ制限する操作は、逆向きの核による$H' \\to G$リフトの$H$への制限と内積でどのように釣り合うだろうか。まず有限集合の模型でこの関係を確かめよう。

空でない有限重み付き集合$(G, \\mu_G),\\ (G', \\nu_{G'})$と、空でない部分集合$H \\subseteq G,\\ H' \\subseteq G'$をとる。一般の群の商積分で起こるように、部分集合側にも独自の正の重み$\\mu_H \\in \\mathbb{R}_{>0}^H,\\ \\nu_{H'} \\in \\mathbb{R}_{>0}^{H'}$を許す。制限写像$\\operatorname{Res}_H^G\\colon \\mathbb{C}^G \\to \\mathbb{C}^H$を$(\\operatorname{Res}_H^G F)_h := F_h$（$h \\in H$）で定めるとき、拡張写像はどのように定義すべきだろうか。

もし$H$の外を$0$で埋めるだけの単純な零拡張$(\\widetilde{\\operatorname{Ext}}_H^G f_H)_g := f_H(g)$（$g \\in H$）、$0$（$g \\notin H$）を用いると、大きな空間の重みで内積をとったとき$\\sum_{h \\in H} \\mu_{G, h}\\,\\overline{f_H(h)}\\,F_h$となって$G$側の重み$\\mu_{G, h}$が残ってしまい、重みが異なれば（$\\mu_H \\ne \\mu_G|_H$）一般には$\\mu_H$-内積$\\langle f_H, \\operatorname{Res}_H^G F\\rangle_{\\mu_H}$に一致しない。そこで重み比で補正した拡張写像$\\operatorname{Ext}_H^G\\colon \\mathbb{C}^H \\to \\mathbb{C}^G$を

$$
(\\operatorname{Ext}_H^G f_H)_g := \\begin{cases}
\\dfrac{\\mu_{H, g}}{\\mu_{G, g}}\\,f_H(g) & (g \\in H), \\\\[1.2ex]
0 & (g \\notin H)
\\end{cases}
$$

と定義する（$\\mu_H = \\mu_G|_H$では$H$の外を$0$で埋める零拡張に一致する）。同様に$\\operatorname{Res}_{H'}^{G'},\\ \\operatorname{Ext}_{H'}^{G'}$も定める。次の命題では記述を簡潔にする便宜上、大きな空間$G' \\times G$上の$1$つの核$\\Theta$を置いているが、実際にすべての試験関数で等式が成り立つ<!--mn:mn-70-2-->ための必要十分条件は二つの核が共通領域$H' \\times H$上で一致することである。

::: margin mn-70-2 | 二つの核の一致条件 | 実際にすべての試験関数で等式が成り立つ
左辺の写像に必要なのは$G' \\times H$上の核$K^{(1)}$、右辺に必要なのは$H' \\times G$上の核$K^{(2)}$です。すべての$f_H, f_{H'}$で内積等式が成り立つための必要十分条件は$H' \\times H$上で$K^{(1)} = K^{(2)}$となることであり（有限集合なら一致するとき残りの成分を任意に埋めて$G' \\times G$へ延長できますが）、大きな空間$G' \\times G$上の核をあらかじめ用意する必要はありません（<!--ex:theta-kernels-seesaw#exr-70-2|問題 {n}.2-->[問題 70.2](../exercises/ex70.md#exr-70-2)<!--/ex-->）。
:::

<a id="prop-70-1"></a>
> **命題 70.1（有限集合上の制限・拡張の随伴とシーソー恒等式）**
> $(G, \\mu_G),\\ (G', \\nu_{G'})$および部分集合$(H, \\mu_H),\\ (H', \\nu_{H'})$に対し、便宜上$1$つの核$\\Theta = (\\Theta_{g', g}) \\in \\mathbb{C}^{G' \\times G}$を固定する。$H$から$G'$への順方向リフト$\\Theta_{H \\to G'}\\colon \\mathbb{C}^H \\to \\mathbb{C}^{G'}$と、$H'$から$G$への逆向きリフト$\\Theta^*_{H' \\to G}\\colon \\mathbb{C}^{H'} \\to \\mathbb{C}^G$を
>
> $$
> \\begin{aligned}
> \\Theta_{H \\to G'}(f_H)_{g'} &:= \\sum_{h \\in H} \\mu_{H, h}\\,\\Theta_{g', h}\\,f_H(h) \\qquad (g' \\in G'), \\\\
> \\Theta^*_{H' \\to G}(f_{H'})_g &:= \\sum_{h' \\in H'} \\nu_{H', h'}\\,\\overline{\\Theta_{h', g}}\\,f_{H'}(h') \\qquad (g \\in G)
> \\end{aligned}
> $$
>
> と定めると、次が成り立つ。
>
> 1. **制限と拡張の随伴関係**
>    任意の$f_H \\in \\mathbb{C}^H$と$F \\in \\mathbb{C}^G$に対し
>
>    $$
>    \\langle f_H, \\operatorname{Res}_H^G F\\rangle_{\\mu_H} = \\langle \\operatorname{Ext}_H^G f_H, F\\rangle_{\\mu_G}
>    $$
>
>    が成り立つ（$\\mathbb{C}^{H'}, \\mathbb{C}^{G'}$でも同様）。
> 2. **有限シーソー恒等式**
>    任意の$f_H \\in \\mathbb{C}^H$および$f_{H'} \\in \\mathbb{C}^{H'}$に対して
>
>    $$
>    \\bigl\\langle f_{H'},\\, \\operatorname{Res}_{H'}^{G'}\\bigl(\\Theta_{H \\to G'}(f_H)\\bigr)\\bigr\\rangle_{\\nu_{H'}}
>    = \\bigl\\langle \\operatorname{Res}_H^G\\bigl(\\Theta^*_{H' \\to G}(f_{H'})\\bigr),\\, f_H\\bigr\\rangle_{\\mu_H} \\tag{70.3}
>    $$
>
>    が成り立ち、両辺は小集合上の二重和
>
>    $$
>    \\sum_{h \\in H}\\sum_{h' \\in H'}\\mu_{H, h}\\nu_{H', h'}\\,\\overline{f_{H'}(h')}\\,\\Theta_{h', h}\\,f_H(h)
>    $$
>
>    に等しい。

**証明.** **(1)** $\\operatorname{Ext}_H^G f_H$が$H$の外で$0$であり、$g = h \\in H$で$\\mu_{G, h}(\\mu_{H, h}/\\mu_{G, h}) = \\mu_{H, h}$となるため、

$$
\\begin{aligned}
\\langle \\operatorname{Ext}_H^G f_H, F\\rangle_{\\mu_G}
&= \\sum_{h \\in H}\\mu_{G, h}\\,\\overline{\\left(\\frac{\\mu_{H, h}}{\\mu_{G, h}}f_H(h)\\right)}\\,F_h \\\\
&= \\sum_{h \\in H}\\mu_{H, h}\\,\\overline{f_H(h)}\\,(\\operatorname{Res}_H^G F)_h \\\\
&= \\langle f_H, \\operatorname{Res}_H^G F\\rangle_{\\mu_H}
\\end{aligned}
$$

を得る。

**(2)** 核$\\Theta$が定める全体の写像$L_\\Theta\\colon \\mathbb{C}^G \\to \\mathbb{C}^{G'}$と$L_\\Theta^*\\colon \\mathbb{C}^{G'} \\to \\mathbb{C}^G$をとると、$g' \\in G'$で

$$
(L_\\Theta(\\operatorname{Ext}_H^G f_H))_{g'}
= \\sum_{h \\in H}\\mu_{G, h}\\Theta_{g', h}\\frac{\\mu_{H, h}}{\\mu_{G, h}}f_H(h)
= \\Theta_{H \\to G'}(f_H)_{g'}
$$

であり、同様に$L_\\Theta^*(\\operatorname{Ext}_{H'}^{G'} f_{H'}) = \\Theta^*_{H' \\to G}(f_{H'})$となる。よって(1)と<!--ref:theta-kernels-seesaw#thm-70-1|定理 {n}.1-->[定理 70.1](#thm-70-1)<!--/ref--> (1)を続けて用いれば

$$
\\begin{aligned}
\\bigl\\langle f_{H'},\\, \\operatorname{Res}_{H'}^{G'}\\bigl(\\Theta_{H \\to G'}(f_H)\\bigr)\\bigr\\rangle_{\\nu_{H'}}
&= \\bigl\\langle \\operatorname{Ext}_{H'}^{G'} f_{H'},\\, L_\\Theta(\\operatorname{Ext}_H^G f_H)\\bigr\\rangle_{\\nu_{G'}} \\\\
&= \\bigl\\langle L_\\Theta^*(\\operatorname{Ext}_{H'}^{G'} f_{H'}),\\, \\operatorname{Ext}_H^G f_H\\bigr\\rangle_{\\mu_G} \\\\
&= \\bigl\\langle \\operatorname{Res}_H^G\\bigl(\\Theta^*_{H' \\to G}(f_{H'})\\bigr),\\, f_H\\bigr\\rangle_{\\mu_H}
\\end{aligned}
$$

が従う。また定義を直接展開しても

$$
\\bigl\\langle f_{H'},\\, \\operatorname{Res}_{H'}^{G'}\\bigl(\\Theta_{H \\to G'}(f_H)\\bigr)\\bigr\\rangle_{\\nu_{H'}}
= \\sum_{h' \\in H'}\\sum_{h \\in H}\\mu_{H, h}\\nu_{H', h'}\\,\\overline{f_{H'}(h')}\\,\\Theta_{h', h}\\,f_H(h)
$$

となり、同じ二重和を介して右辺にも一致する。$\\blacksquare$

より一般に、順方向リフトを$G' \\times H$上の核$K^{(1)}$、逆向きリフトを$H' \\times G$上の核$K^{(2)}$で定めたとき、すべての$f_H \\in \\mathbb{C}^H,\\ f_{H'} \\in \\mathbb{C}^{H'}$で等式(70.3)が成り立つための必要十分条件は、$H' \\times H$上で$K^{(1)}_{h', h} = K^{(2)}_{h', h}$が一致することである（十分性は上の二重和展開そのものであり、必要性は標準基底$f_H = e_h,\\ f_{H'} = e_{h'}$を代入して$\\mu_{H, h}\\nu_{H', h'} > 0$で割ることで直ちに得られる）。

<!--ref:theta-kernels-seesaw#sec-70-1|§{n}.1-->[§70.1](#sec-70-1)<!--/ref-->の$K = \\begin{pmatrix} 1 & i \\\\ 2 & 1 - i \\end{pmatrix}$で$G = G' = \\{1, 2\\},\\ H = \\{1\\},\\ H' = \\{2\\}$（$\\mu_H = (\\frac{1}{16}),\\ \\nu_{H'} = (\\frac{1}{2})$）、$f_H = (2),\\ f_{H'} = (i)$をとると、左辺も右辺も$-\\frac{i}{8}$で一致する。一方、右側に$H' \\times H$の成分を変えた核$K^{(2)} = \\begin{pmatrix} 1 & i \\\\ 0 & 1 - i \\end{pmatrix}$を用いると、右辺が$0 \\ne -\\frac{i}{8}$となり等式が成り立たない組が現れる。

---

<a id="sec-70-3"></a>
## §70.3 シンプレクティック空間と双対対

::: prereq
### CM体の内在的複素共役と相対トレース | <!--ref:cm-fields-inert-primes#def-55-1|第{n}章 定義 {n}.1-->[第55章 定義 55.1](./ch55-cm-fields-and-inert-primes.md#def-55-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-55-1|命題 {n}.1-->[命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref-->
総実体$F = E^+$上のCM拡大$E/F$と内在的複素共役$\\tau_E$（$\\operatorname{Tr}_{E/F}(z) = z + \\tau_E(z)$）。

### CM体上のエルミート形式・グラム行列とユニタリ群 | <!--ref:hermitian-lattices#def-62-1|第{n}章 定義 {n}.1-->[第62章 定義 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-1)<!--/ref-->
第$1$変数$\\tau_E$-反線形・第$2$変数$E$-線形のエルミート形式、グラム行列、およびユニタリ群$\\mathrm{U}(V)$。

### 有限集合上の制限・拡張とシーソー恒等式 | <!--ref:theta-kernels-seesaw#prop-70-1|§{n}.2 命題 {n}.1-->[§70.2 命題 70.1](#prop-70-1)<!--/ref-->
制限と重み補正つき拡張の随伴関係、および共通領域上の核の一致による有限シーソー恒等式。
:::

### シンプレクティック空間とエルミート空間のテンソル積

この有限和の仕組みを保型形式の世界へ移すには、二つの異なるユニタリ群$G = \\mathrm{U}(V)$と$G' = \\mathrm{U}(V')$を一つの空間に互いに可換な変換として同居させ、一つのテータ核に作用させたい。ここでヴェイユ表現とテータ核を構成する舞台として欲しいのは非退化な交代形式であるが、積のエルミート形式にそのままトレースをとると対称形式になってしまい、交代形式にならない。これに対し、実素点での最小例$\\mathbb{C} \\cong \\mathbb{R}^2$でエルミート積の虚部$\\operatorname{Im}(\\overline{u_1}u_2) = x_1 y_2 - y_1 x_2$（純虚元を掛けてトレースをとった形）を考えると、自分自身との値が常に$0$になる非退化な交代形式が得られ、それを保つ群は行列式$1$の群$\\mathrm{SL}_2(\\mathbb{R})$になる。一般に非退化交代形式を保つ群の中で互いの中心化群として釣り合う組を**双対対**と呼び、それが二つの群を一つの核に載せる舞台を与える。必要な定義を整理しよう。

<a id="def-70-2"></a>
> **定義 70.2（シンプレクティック空間・シンプレクティック群と双対対）**
> 標数$2$でない体$F_0$上の有限次元ベクトル空間$\\mathbb{W}$を考える（以下、双対対を扱う際は$\\operatorname{char}(F_0) = 0$とする）。
>
> 1. **シンプレクティック空間とシンプレクティック群**
>    双線形形式$B\\colon \\mathbb{W} \\times \\mathbb{W} \\to F_0$が交代的（すべての$w \\in \\mathbb{W}$で$B(w, w) = 0$、したがって$B(w_1, w_2) = -B(w_2, w_1)$）かつ非退化であるとき、$(\\mathbb{W}, B)$を**シンプレクティック空間**（symplectic space）という。この形式を保つ線形同型群
>
>    $$
>    \\mathrm{Sp}(\\mathbb{W}) := \\bigl\\{g \\in \\mathrm{GL}(\\mathbb{W}) : \\forall w_1, w_2 \\in \\mathbb{W},\\ B(g w_1, g w_2) = B(w_1, w_2)\\bigr\\}
>    $$
>
>    を**シンプレクティック群**（symplectic group）という。
> 2. **双対対（dual reductive pair）**
>    $\\mathrm{Sp}(\\mathbb{W})$の二つの簡約部分群$G, G'$が互いに相手全体の中心化群であるとき、すなわち
>
>    $$
>    \\begin{aligned}
>    Z_{\\mathrm{Sp}(\\mathbb{W})}(G) &:= \\{h \\in \\mathrm{Sp}(\\mathbb{W}) : hg = gh\\ (\\forall g \\in G)\\} = G', \\\\
>    Z_{\\mathrm{Sp}(\\mathbb{W})}(G') &= G
>    \\end{aligned}
>    $$
>
>    を満たすとき、組$(G, G')$を**双対対**（または簡約双対対、dual reductive pair）という。ここで簡約部分群とは、本章では標数$0$の体$F_0$上の代数群であって、代数閉包$\\overline{F_0}$上で連結正規なユニポテント部分群（各元の表現行列の$\\overline{F_0}$における固有値がすべて$1$となる部分群）が自明群のみであるものを指す（一般の代数群の構造論は以下では用いない）。

シンプレクティック空間$(\\mathbb{W}, B)$が標準基底をもつことと次元が偶数になることを確かめよう。$\\mathbb{W} = \\{0\\}$なら$n = 0$である。$\\mathbb{W} \\ne \\{0\\}$のとき、$B(u, u) = 0$ゆえ正規直交基底は作れないが、対になる$2$次元部分空間を順番に切り出すことができる。まず非零元$u \\in \\mathbb{W} \\setminus \\{0\\}$に対して$B$の非退化性から$B(u, v) \\ne 0$なる元があり、スカラー倍して$B(u, v) = 1$となる$v \\in \\mathbb{W}$を選べる。交代性$B(u, u) = 0$と$B(u, v) = 1$より$u, v$は線形独立であり、$P := \\operatorname{Span}_{F_0}(u, v)$は$2$次元部分空間をなす。直交補空間を$P^\\perp := \\{w \\in \\mathbb{W} : B(w, u) = B(w, v) = 0\\}$とおき、任意の$x \\in \\mathbb{W}$に対して

$$
\\pi(x) := B(x, v)u - B(x, u)v \\in P
$$

を定めると、$B(\\pi(x), u) = B(x, u)$および$B(\\pi(x), v) = B(x, v)$となるため$x - \\pi(x) \\in P^\\perp$である。また$x \\in P \\cap P^\\perp$なら$\\pi(x) = 0$かつ$x = a u + b v$に対し$a = B(x, v) = 0,\\ b = -B(x, u) = 0$ゆえ$x = 0$となり、直和分解$\\mathbb{W} = P \\oplus P^\\perp$を得る。さらに$w \\in P^\\perp$がすべての$w' \\in P^\\perp$と$B(w, w') = 0$を満たせば$P$とも直交するため$\\mathbb{W}$全体と直交し、$B$の非退化性から$w = 0$、すなわち$B|_{P^\\perp \\times P^\\perp}$も非退化である。

よって$\\dim_{F_0}\\mathbb{W}$に関する帰納法により、$\\dim_{F_0}\\mathbb{W} = 2n$（偶数）であり、標準基底$(u_1, \\dots, u_n, v_1, \\dots, v_n)$（$B(u_i, v_j) = \\delta_{ij},\\ B(u_i, u_j) = B(v_i, v_j) = 0$）に関して$B$の表現行列は$J_{2n} := \\begin{pmatrix} 0 & I_n \\\\ -I_n & 0 \\end{pmatrix}$となる。とくに$n = 1$（$J_2 = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$）では、任意の$g = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in M_2(F_0)$に対して

$$
{}^t g J_2 g
= \\begin{pmatrix} a & c \\\\ b & d \\end{pmatrix} \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix} \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}
= (\\det g) J_2
$$

が成り立つから、\${}^t g J_2 g = J_2 \\iff \\det g = 1$、すなわち$\\mathrm{Sp}_2(F_0) = \\mathrm{SL}_2(F_0)$に一致する。

次にCM拡大とエルミート空間のテンソル積からシンプレクティック空間を作る。総実体$F$上のCM拡大$E/F$（内在的複素共役を$\\overline{z} := \\tau_E(z)$と書き、相対トレースは$\\operatorname{Tr}_{E/F}(z) = z + \\overline{z} \\in F$）と、正の次元$m := \\dim_E V \\ge 1,\\ m' := \\dim_E V' \\ge 1$をもつ$E$上の非退化エルミート空間$(V, h_V),\\ (V', h_{V'})$（第$1$変数$\\tau_E$-反線形・第$2$変数$E$-線形）をとる。$V, V'$の$E$-基底をそれぞれ$(e_1, \\dots, e_m),\\ (e'_1, \\dots, e'_{m'})$とするとき、**テンソル積**空間$\\mathbb{W} := V \\otimes_E V'$は純テンソル$v \\otimes v'$（$v \\in V,\\ v' \\in V'$）で張られ、写像$V \\times V' \\to \\mathbb{W},\\ (v, v') \\mapsto v \\otimes v'$が$E$-双線形（どちらか一方を固定すると他方について$E$-線形）であり、$m m'$個の積基底$(e_i \\otimes e'_j)_{1 \\le i \\le m,\\, 1 \\le j \\le m'}$を$E$-基底にもつ次元$(\\dim_E V)(\\dim_E V') = m m'$の$E$-ベクトル空間である。この$\\mathbb{W}$上には、純テンソルに対して

$$
h(v_1 \\otimes v'_1,\\ v_2 \\otimes v'_2) := h_V(v_1, v_2)\\,h_{V'}(v'_1, v'_2)
$$

を満たすエルミート形式$h\\colon \\mathbb{W} \\times \\mathbb{W} \\to E$が定まる。実際、上の$E$-基底に関する$V, V'$のグラム行列を$H_V, H_{V'}$（ともに正則）とすれば、積基底に関する$h$のグラム行列はテンソル積$H_V \\otimes H_{V'}$となり、逆行列$H_V^{-1} \\otimes H_{V'}^{-1}$をもつから$h$は非退化である。

さらに$\\overline{\\delta} = -\\delta \\ne 0$を満たす元$\\delta \\in E^\\times$を$1$つ固定する（任意の$z \\in E \\setminus F$をとれば$\\overline{z} \\ne z$ゆえ$\\delta := z - \\overline{z}$はこの条件を満たす。たとえば$E = \\mathbb{Q}(\\sqrt{-d})$では$\\delta = \\sqrt{-d}$ととれる）。$\\mathbb{W}$をスカラー制限により$F$-ベクトル空間と見て

$$
B(x, y) := \\operatorname{Tr}_{E/F}\\bigl(\\delta\\,h(x, y)\\bigr) \\qquad (x, y \\in \\mathbb{W})
$$

と定める（ここで単に$\\operatorname{Tr}_{E/F}(h(x, y))$の虚部をとろうとしても、$\\operatorname{Tr}_{E/F}$の値は総実体$F$に入るため「虚部」は$0$になってしまう点に注意する）。この$B$が$F$上のシンプレクティック形式であることを確かめよう。まず共役$\\tau_E$は$F$の元を固定する（$a \\in F$で$\\overline{a} = a$）ため、第$1$変数が$\\tau_E$-反線形な$h$も$F$上のスカラーに関しては両変数とも線形となり、$F$-線形な$\\operatorname{Tr}_{E/F}$を通して$B$は$F$-双線形である。次に任意の$x \\in \\mathbb{W}$では$\\overline{h(x, x)} = h(x, x)$かつ$\\overline{\\delta} = -\\delta$ゆえ

$$
B(x, x)
= \\delta\\,h(x, x) + \\overline{\\delta\\,h(x, x)}
= (\\delta - \\delta)h(x, x)
= 0
$$

と交代的である。また任意の$x \\in \\mathbb{W} \\setminus \\{0\\}$に対し、$h$の非退化性から$c := h(x, y_0) \\ne 0$なる$y_0 \\in \\mathbb{W}$をとって$y := (c\\delta)^{-1} y_0$とおけば、第$2$変数の$E$-線形性から$h(x, y) = c(c\\delta)^{-1} = \\delta^{-1}$となるため、

$$
B(x, y) = \\operatorname{Tr}_{E/F}(1) = 2 \\ne 0
$$

を得て非退化性も従う。さらに$g \\in \\mathrm{U}(V),\\ g' \\in \\mathrm{U}(V')$の作用$g \\otimes \\operatorname{id}_{V'}$と$\\operatorname{id}_V \\otimes g'$は純テンソル上で

$$
(g \\otimes \\operatorname{id}_{V'})(\\operatorname{id}_V \\otimes g')(v \\otimes v')
= g v \\otimes g' v'
= (\\operatorname{id}_V \\otimes g')(g \\otimes \\operatorname{id}_{V'})(v \\otimes v')
$$

と可換であり、それぞれ$h_V, h_{V'}$を保つことから$h$および$B$を不変にするため、$\\mathrm{Sp}(\\mathbb{W})$内の互いに可換な部分群を与える（ただし可換であること自体は一方が他方の中心化群に含まれることしか意味せず、それだけで中心化群の一致すなわち双対対であることまでは言えない）。なお数体ではなく実素点での$2$次拡大$\\mathbb{C}/\\mathbb{R}$における最小例として、$V = V' = \\mathbb{C}$、$\\delta = -\\frac{i}{2}$とおくと$B(u_1, u_2) = \\operatorname{Im}(\\overline{u_1}u_2)$となり、$\\mathrm{U}(1)$の実表現$\\mathrm{SO}(2) \\subset \\mathrm{SL}_2(\\mathbb{R}) = \\mathrm{Sp}_2(\\mathbb{R})$については中心化群の一致$Z_{\\mathrm{SL}_2(\\mathbb{R})}(\\mathrm{SO}(2)) = \\mathrm{SO}(2)$と簡約性を直接の行列計算で確かめられる（<!--ex:seesaw-theta-chains#exr-71-1|第{n}章 問題 {n}.1-->[第71章 問題 71.1](../exercises/ex71.md#exr-71-1)<!--/ex--> (1)）。

保型形式のテータ対応では、局所体やアデール上でこのシンプレクティック群$\\mathrm{Sp}(\\mathbb{W})$の**二重被覆群**（メタプレクティック群；各元の逆像が符号の自由度に対応する$2$点からなる中心拡大）を考え、その上に**アンドレ・ヴェイユ**（André Weil [\`[Weil1964]\`](../references/bibliography.md#bib-weil1964)）が構成した**ヴェイユ表現**を載せる。これは局所体やアデール上のシュワルツ関数空間を保ち、$L^2$空間上でユニタリとなる表現であり、有理点や格子点上の和と合わせて被覆群上の保型的なテータ核を生み出す。**ロジャー・ハウ**（Roger Howe [\`[How79]\`](../references/bibliography.md#bib-how79)）は、双対対$(G, G')$をなす両群の被覆群における逆像（分裂を選べる場合はその持ち上げ）へこの表現を制限し、一方の群の表現と他方の群の表現を対応させる理論を提唱した。

### クドラのシーソー双対対と二つのテータ核

続いて1983年堅田シンポジウムの論集で**スティーヴン・クドラ**（Stephen S. Kudla [\`[Kud84]\`](../references/bibliography.md#bib-kud84)、序文 p. 244、§1 Definition 1.1・Definition 1.3、および pp. 247–250）は、二つの双対対を交差させる次の定式化を導入した。まず[\`[Kud84]\`](../references/bibliography.md#bib-kud84) Definition 1.1における**弱い双対対**（weak dual reductive pair）とは、有限拡大$K/k$上のシンプレクティック空間における双対対を基礎体$k$へスカラー制限し、交代形式にトレース$\\operatorname{Tr}_{K/k}$を施して得られる$\\mathrm{Sp}_k(\\mathbb{W})$内の簡約部分群の組をいう。同論文 Definition 1.3（p. 249 図式 (1.13)）は、同一のシンプレクティック空間内に縦の包含関係$G \\supseteq H$と$G' \\supseteq H'$をもち、斜めの組$(G, H')$および$(H, G')$がともに弱い双対対をなす次の交差図式（**シーソー双対対**）を定める：

$$
\\begin{array}{ccc}
G & & G' \\\\
\\lvert & \\times & \\rvert \\\\
H & & H'
\\end{array}
$$

ここで[\`[Kud84]\`](../references/bibliography.md#bib-kud84) pp. 247, 249 の式 (1.7)–(1.10), (1.13)–(1.14) の記号と規約を正確に確認しよう。クドラの論文では内積を$(a, b) = \\int a\\,\\overline{b}$（第$1$変数線形・第$2$変数反線形）と定める。記号$[H], [H']$は尖点形式を積分する$H, H'$のアデール商空間（有理点群による商に被覆や中心の商を合わせた領域の略記）を表す。被覆群上の尖点形式$f, f'$（中心指標の整合条件のもとで被積分関数が$[H], [H']$へ降り、不変商測度$dh, dh'$に関して積分可能）と所定の有限性条件を満たすシュワルツ試験関数$\\varphi$に対し、前向きリフト$\\Theta_\\varphi(f)$と逆向きリフト$\\Theta_\\varphi^\\vee(f')$は

$$
\\begin{aligned}
\\Theta_\\varphi(f)(g') &:= \\int_{[H]} f(h)\\,\\theta_\\varphi(h, g')\\,dh, \\\\
\\Theta_\\varphi^\\vee(f')(g) &:= \\int_{[H']} f'(h')\\,\\overline{\\theta_\\varphi(g, h')}\\,dh'
\\end{aligned}
$$

で与えられる（原論文では$\\Theta_\\varphi^\\vee$を$\\Theta$記号の上にバーを付して表すが、出力全体の共役$\\overline{\\Theta_\\varphi(f')}$ではなく核に共役$\\overline{\\theta_\\varphi}$を入れた$\\mathbb{C}$-線形なリフトである）。尖点収束条件のもとで積分順序を交換すれば（[\`[Kud84]\`](../references/bibliography.md#bib-kud84) p. 249 式 (1.14)）、

$$
\\begin{aligned}
\\bigl(\\Theta_\\varphi(f)|_{H'},\\, f'\\bigr)_{H'}
&= \\iint_{[H] \\times [H']} f(h)\\,\\theta_\\varphi(h, h')\\,\\overline{f'(h')}\\,dh\\,dh' \\\\
&= \\bigl(f,\\, \\Theta_\\varphi^\\vee(f')|_H\\bigr)_H
\\end{aligned}
$$

が成り立つ。本書（<!--ref:theta-kernels-seesaw#prop-70-1|命題 {n}.1-->[命題 70.1](#prop-70-1)<!--/ref-->）は内積の$2$変数の順序だけを入れ替えた第$2$変数線形規約$\\langle b, a\\rangle = (a, b)$を採っており、順方向・逆向きの核に共役を置く位置自体は原論文と一致している。

とくに[\`[Kud84]\`](../references/bibliography.md#bib-kud84) pp. 249–250 (1.15)–(1.16) で強調されている通り、可換なのは斜めの組$(G, H')$と$(H, G')$であって$G$と$G'$自体は可換とは限らないため、**大きな積$G \\times G'$の上に自然な単一のテータ核$\\theta_\\varphi(g, g')$が存在するとは限らない**。そうではなく、$H \\times G'$上の核と$G \\times H'$上の核という二つのテータ核が共通部分$H \\times H'$上で一致することが本質であり、まさに有限模型（命題 70.1 直後および<!--ex:theta-kernels-seesaw#exr-70-2|問題 {n}.2-->[問題 70.2](../exercises/ex70.md#exr-70-2)<!--/ex--> (2)）で確認した現象の保型版である。

なお上の式は単一段の交差図式と尖点収束条件のもとでの基本形であり、有限模型から無限級数や非コンパクト商空間上の積分の収束・順序交換をそのまま結論することはできない。しかし、冒頭で計算した重み$\\mu = \\bigl(\\frac{1}{16}, \\frac{1}{8}\\bigr),\\ f = {}^t(2, -1)$の随伴や、§70.2で共通領域$H' \\times H$の成分を変えた途端に一致が崩れた現象と同じ仕組みによって、二つのリフト鎖を共通の終点空間の内積で比較できる見通しが立った。

次章（<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->）では、許容データ$D$の上で総正定値側の空間列$X_j$と不定値から始まる空間列$Y_j$（$0 \\le j \\le m$）の階数・符号・制限位置を正確に定め、ポアンカレ写像のリース表現による構成を経て、原典の保型シーソー恒等式を外部入力として受け取り非零定数を吸収した一斉等式を導く。これが、CM微分の一般評価を活かす上段側と、平行移動・射影後の$Y_0$上で独立列を取り出す下段側とを同じ終点空間で結び、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の片側評価へ向かう蝶番となる。

---

<a id="sec-70-4"></a>
## §70.4 演習問題

---

<a id="col-70-01"></a>
::: info 章末余白コラム：非対称な行列が対称に見えるとき——質量重みと直交固有ベクトル
<!--ref:mass-inner-product-theta#thm-65-2|第{n}章 定理 {n}.2-->[第65章 定理 65.2](./ch65-mass-inner-product-and-genus-theta.md#thm-65-2)<!--/ref-->および本章冒頭で現れた質量重み$\\mu = \\bigl(\\frac{1}{16}, \\frac{1}{8}\\bigr)$は、内積の随伴だけでなく、作用素の対称性と固有ベクトルの直交性の見え方そのものを変える。重み$\\mu$を入れた空間$(\\mathbb{C}^2, \\langle \\cdot, \\cdot\\rangle_\\mu)$の上で、成分だけ見ると非対称な行列

$$
T := \\begin{pmatrix} 1 & 2 \\\\ 1 & 2 \\end{pmatrix}
$$

の作用を調べてみよう。通常の標準内積（重み$(1, 1)$）では行列の共役転置が$T^* := {}^t\\overline{T} = \\begin{pmatrix} 1 & 1 \\\\ 2 & 2 \\end{pmatrix} \\ne T$ゆえ、$T$は自己随伴ではない。ところが重み$\\mu$を付けて任意の$u = {}^t(u_1, u_2),\\ v = {}^t(v_1, v_2) \\in \\mathbb{C}^2$で内積を計算すると、

$$
\\begin{aligned}
\\langle u, Tv\\rangle_\\mu
&= \\frac{1}{16}\\overline{u_1}(v_1 + 2v_2) + \\frac{1}{8}\\overline{u_2}(v_1 + 2v_2)
= \\frac{\\overline{u_1} + 2\\overline{u_2}}{16}(v_1 + 2v_2), \\\\
\\langle Tu, v\\rangle_\\mu
&= \\frac{1}{16}\\overline{(u_1 + 2u_2)}v_1 + \\frac{1}{8}\\overline{(u_1 + 2u_2)}v_2
= \\frac{\\overline{u_1} + 2\\overline{u_2}}{16}(v_1 + 2v_2)
\\end{aligned}
$$

となって完全に一致する。つまり<!--ex:theta-kernels-seesaw#exr-70-1|問題 {n}.1-->[問題 70.1](../exercises/ex70.md#exr-70-1)<!--/ex--> (2)と同じく$\\langle \\cdot, \\cdot\\rangle_\\mu$に関する重み付き随伴を$T^\\sharp$と記せば、通常の共役転置は$T^* \\ne T$である一方、重み付き内積に関しては自己随伴（$T^\\sharp = T$）である。実際、重みの比$\\mu_2 / \\mu_1 = 2$が$T$の非対角成分の比$T_{12} / T_{21} = 2$と釣り合っているため、対角重み行列$D_\\mu = \\operatorname{diag}\\bigl(\\frac{1}{16}, \\frac{1}{8}\\bigr)$の平方根で座標を$D_\\mu^{1/2} v$へ正規化し直すと

$$
D_\\mu^{1/2} T D_\\mu^{-1/2}
= \\begin{pmatrix} 1 & \\sqrt{2} \\\\ \\sqrt{2} & 2 \\end{pmatrix}
$$

という実対称行列に変わる（同問の公式$A^\\sharp = D_\\mu^{-1} A^* D_\\mu$でも、$\\nu = \\mu$のとき$T^\\sharp = D_\\mu^{-1} T^* D_\\mu = T$と直ちに確かめられる）。

その結果、$T$の相異なる固有値$0$と$3$に属する固有ベクトル$f_0 = {}^t(2, -1)$と$\\mathbf{1} = {}^t(1, 1)$を比べると、標準内積では$2\\cdot 1 + (-1)\\cdot 1 = 1 \\ne 0$と斜めに交わる一方、$\\mu$-内積では

$$
\\langle f_0, \\mathbf{1}\\rangle_\\mu = \\frac{1}{16}\\cdot 2\\cdot 1 + \\frac{1}{8}\\cdot (-1)\\cdot 1 = 0
$$

と直交する。総定値群上のヘッケ作用素はすべてが自己随伴であるとは限らないが、逆元で不変な二重剰余類が定める作用素のように自己随伴となる場合に、単純和では非対称に見えても安定化群の位数逆数の重みのもとで自己随伴になり直交固有基底をもつ仕組みの、$2 \\times 2$模型がここにある。
:::
`,$=`# 第<!--chnum:theta-kernels-seesaw-->70<!--/chnum-->章 演習問題

<a id="exr-70-1"></a>
### 問題 70.1（計算・証明｜★★☆）
<!--ref:theta-kernels-seesaw#def-70-1|第{n}章 §{n}.1 定義 {n}.1-->[第70章 §70.1 定義 70.1](../chapters/ch70-theta-kernels-and-seesaw-duality.md#def-70-1)<!--/ref-->の有限重み付き内積と核リフト（および<!--ref:theta-kernels-seesaw#thm-70-1|定理 {n}.1-->[定理 70.1](../chapters/ch70-theta-kernels-and-seesaw-duality.md#thm-70-1)<!--/ref-->）について、次の各問に答えよ。

1. $I = \\{1, 2\\},\\ J = \\{1, 2, 3\\}$に正の重み$\\mu = \\bigl(\\frac{1}{4}, \\frac{1}{2}\\bigr),\\ \\nu = \\bigl(1, \\frac{1}{2}, \\frac{1}{3}\\bigr)$を定め、核$K \\in \\mathbb{C}^{3 \\times 2}$とベクトル$f \\in \\mathbb{C}^2,\\ g \\in \\mathbb{C}^3$を

   $$
   \\begin{aligned}
   K &= \\begin{pmatrix} 1 & 2i \\\\ 1 - i & 0 \\\\ 3 & -3i \\end{pmatrix}, &
   f &= \\begin{pmatrix} 2 \\\\ i \\end{pmatrix}, &
   g &= \\begin{pmatrix} 1 \\\\ 1 + i \\\\ -i \\end{pmatrix}
   \\end{aligned}
   $$

   とおく。このとき$Lf \\in \\mathbb{C}^3$、$L^* g \\in \\mathbb{C}^2$、および二つの内積$\\langle g, Lf\\rangle_\\nu$と$\\langle L^* g, f\\rangle_\\mu$をそれぞれ直接計算し、両者が一致することを確かめよ。さらに$L^*$の定義で核の複素共役を落とした写像$(\\widetilde{L}g)_i := \\sum_{j \\in J}\\nu_j K_{ji} g_j$では$\\langle \\widetilde{L}g, f\\rangle_\\mu \\ne \\langle g, Lf\\rangle_\\nu$となることも検算せよ。
2. 対角重み行列$D_\\mu := \\operatorname{diag}(\\mu_i)_{i \\in I},\\ D_\\nu := \\operatorname{diag}(\\nu_j)_{j \\in J}$を用いると、$L\\colon \\mathbb{C}^I \\to \\mathbb{C}^J$は標準基底に関して行列$A := K D_\\mu$で表される。通常の共役転置を$A^* := {}^t\\overline{A}$と記すとき、$L^*$を表す行列$A^\\sharp$が$A^\\sharp = D_\\mu^{-1} A^* D_\\nu = K^* D_\\nu$に一致することを示し、さらに$A^\\sharp = A^*$が成り立つための必要十分条件が「$K_{ji} \\ne 0$を満たすすべての$(j, i) \\in J \\times I$に対して$\\mu_i = \\nu_j$」であることを証明せよ（とくに$K$の全成分が非零なら全重みが共通の定数であることと同値である一方、一般には重みが一定でなくても$K = I_2,\\ \\mu = \\nu = (1, 2)$では$A^\\sharp = A^*$となり、逆に小問(1)では$A^\\sharp \\ne A^*$となることを成分比較で確かめよ）。さらにこの行列表現を用いて、$2$段の合成核が

   $$
   K^{(2, 1)}_{ki} := \\sum_{j \\in I_1} \\mu^{(1)}_j\\,K^{(2)}_{kj}\\,K^{(1)}_{ji}
   $$

   で与えられること、および$(L_2 \\circ L_1)^* = L_1^* \\circ L_2^*$が成立することを行列計算から証明せよ。

::: details ヒント
1. $(Lf)_j$は$K$の第$j$行の成分$K_{ji}$に$\\mu_i f_i$を掛けて$i \\in I$にわたり足し、$(L^* g)_i$は$K$の第$i$列の共役成分$\\overline{K_{ji}}$に$\\nu_j g_j$を掛けて$j \\in J$にわたり足します。
2. $A^\\sharp$と$A^*$の$(i, j)$成分を$\\mu_i, \\nu_j, \\overline{K_{ji}}$で表して差を比べ、$2$段合成では$A_2 A_1$に対して$D_{\\mu^{(0)}}^{-1}(A_2 A_1)^* D_{\\mu^{(2)}}$の間に$D_{\\mu^{(1)}} D_{\\mu^{(1)}}^{-1}$を挟みます。
:::

::: details 解答
1. **順方向リフト$Lf$と$\\langle g, Lf\\rangle_\\nu$の計算**：定義式(70.1)より、$\\mu_1 = \\frac{1}{4},\\ \\mu_2 = \\frac{1}{2}$および$f = {}^t(2, i)$を用いて

   $$
   \\begin{aligned}
   (Lf)_1 &= \\frac{1}{4}\\cdot 1\\cdot 2 + \\frac{1}{2}\\cdot 2i\\cdot i = \\frac{1}{2} - 1 = -\\frac{1}{2}, \\\\
   (Lf)_2 &= \\frac{1}{4}(1 - i)\\cdot 2 + \\frac{1}{2}\\cdot 0\\cdot i = \\frac{1 - i}{2}, \\\\
   (Lf)_3 &= \\frac{1}{4}\\cdot 3\\cdot 2 + \\frac{1}{2}(-3i)i = \\frac{3}{2} + \\frac{3}{2} = 3
   \\end{aligned}
   $$

   を得る。よって$\\nu = \\bigl(1, \\frac{1}{2}, \\frac{1}{3}\\bigr)$と$g = {}^t(1, 1 + i, -i)$（$\\overline{g} = {}^t(1, 1 - i, i)$）に対して

   $$
   \\begin{aligned}
   \\langle g, Lf\\rangle_\\nu
   &= 1\\cdot 1\\cdot\\left(-\\frac{1}{2}\\right)
   + \\frac{1}{2}(1 - i)\\frac{1 - i}{2}
   + \\frac{1}{3}\\cdot i\\cdot 3 \\\\
   &= -\\frac{1}{2} + \\frac{1 - 2i - 1}{4} + i \\\\
   &= -\\frac{1}{2} - \\frac{i}{2} + i
   = \\frac{-1 + i}{2}
   \\end{aligned}
   $$

   となる。

   **逆向きリフト$L^* g$と$\\langle L^* g, f\\rangle_\\mu$の計算**：共役転置行列は

   $$
   K^* = {}^t\\overline{K} = \\begin{pmatrix} 1 & 1 + i & 3 \\\\ -2i & 0 & 3i \\end{pmatrix}
   $$

   であるから、定義式(70.1)より

   $$
   \\begin{aligned}
   (L^* g)_1 &= 1\\cdot 1\\cdot 1 + \\frac{1}{2}(1 + i)(1 + i) + \\frac{1}{3}\\cdot 3(-i) = 1 + i - i = 1, \\\\
   (L^* g)_2 &= 1(-2i)\\cdot 1 + \\frac{1}{2}\\cdot 0\\cdot(1 + i) + \\frac{1}{3}(3i)(-i) = -2i + 1 = 1 - 2i
   \\end{aligned}
   $$

   を得る。したがって$\\overline{L^* g} = {}^t(1, 1 + 2i)$より

   $$
   \\begin{aligned}
   \\langle L^* g, f\\rangle_\\mu
   &= \\frac{1}{4}\\cdot 1\\cdot 2 + \\frac{1}{2}(1 + 2i)i \\\\
   &= \\frac{1}{2} + \\frac{i - 2}{2}
   = \\frac{-1 + i}{2}
   \\end{aligned}
   $$

   となり、$\\langle g, Lf\\rangle_\\nu = \\langle L^* g, f\\rangle_\\mu$が確かめられた。

   **複素共役を落としたときの破綻**：$(\\widetilde{L}g)_1 = 1 + \\frac{1}{2}(1 - i)(1 + i) - i = 2 - i$、$(\\widetilde{L}g)_2 = 2i + 0 + (-i)(-i) = -1 + 2i$ゆえ、

   $$
   \\begin{aligned}
   \\langle \\widetilde{L}g, f\\rangle_\\mu
   &= \\frac{1}{4}(2 + i)\\cdot 2 + \\frac{1}{2}(-1 - 2i)i \\\\
   &= 1 + \\frac{i}{2} + 1 - \\frac{i}{2} = 2 \\ne \\frac{-1 + i}{2}
   \\end{aligned}
   $$

   となり一致しない。

2. **表現行列と一致の必要十分条件**：$(Lf)_j = \\sum_{i \\in I} K_{ji}(\\mu_i f_i) = (K D_\\mu f)_j$より$A = K D_\\mu$である。一方$(L^* g)_i = \\sum_{j \\in J} \\overline{K_{ji}}\\nu_j g_j = (K^* D_\\nu g)_i$ゆえ、$L^*$の表現行列は$A^\\sharp = K^* D_\\nu$となる。$K = A D_\\mu^{-1}$と実対角行列$D_\\mu^* = D_\\mu$を用いれば

   $$
   A^\\sharp = (A D_\\mu^{-1})^* D_\\nu = D_\\mu^{-1} A^* D_\\nu
   $$

   を得る。各$(i, j) \\in I \\times J$に対して$(A^*)_{ij} = \\overline{A_{ji}} = \\mu_i \\overline{K_{ji}}$および$(A^\\sharp)_{ij} = \\nu_j \\overline{K_{ji}}$であるから、

   $$
   (A^\\sharp - A^*)_{ij} = (\\nu_j - \\mu_i)\\,\\overline{K_{ji}}
   $$

   が成り立つ。よって$A^\\sharp = A^*$は、すべての$(j, i) \\in J \\times I$で$(\\nu_j - \\mu_i)\\overline{K_{ji}} = 0$、すなわち「$K_{ji} \\ne 0$を満たすすべての$(j, i)$で$\\mu_i = \\nu_j$」と同値である。

   とくに$K$のすべての成分が非零ならば、$i_0 \\in I$を$1$つ固定して$c := \\mu_{i_0} > 0$とおくと任意の$j \\in J$で$K_{j, i_0} \\ne 0$より$\\nu_j = c$、任意の$i \\in I$で$K_{j, i} \\ne 0$より$\\mu_i = \\nu_j = c$となり、全重みが共通定数$c$（$1$とは限らない）に等しいことと同値である。逆に$K = I_2,\\ \\mu = \\nu = (1, 2)$のときは非零成分が$K_{11} = K_{22} = 1$に限られ$\\mu_1 = \\nu_1 = 1,\\ \\mu_2 = \\nu_2 = 2$を満たすため、実際$A = A^* = A^\\sharp = \\operatorname{diag}(1, 2)$と一致する。これに対し小問(1)では$K_{11} = 1 \\ne 0$かつ$\\mu_1 = \\frac{1}{4} \\ne 1 = \\nu_1$ゆえ$(A^*)_{11} = \\frac{1}{4} \\ne 1 = (A^\\sharp)_{11}$となり$A^\\sharp \\ne A^*$である。

   **$2$段合成の核と順序反転**：$L_s$の表現行列を$A_s = K^{(s)} D_{\\mu^{(s-1)}}$（$s = 1, 2$）と書くと、合成$L_2 \\circ L_1$の表現行列は

   $$
   A_2 A_1 = K^{(2)} D_{\\mu^{(1)}} K^{(1)} D_{\\mu^{(0)}} = K^{(2, 1)} D_{\\mu^{(0)}}
   $$

   となり、$(k, i)$成分が$K^{(2, 1)}_{ki} = \\sum_{j \\in I_1}\\mu^{(1)}_j K^{(2)}_{kj} K^{(1)}_{ji}$である核$K^{(2, 1)}$のリフトに一致する。また対角行列の逆行列と$(A_2 A_1)^* = A_1^* A_2^*$より

   $$
   \\begin{aligned}
   (A_2 A_1)^\\sharp
   &= D_{\\mu^{(0)}}^{-1} (A_2 A_1)^* D_{\\mu^{(2)}} \\\\
   &= D_{\\mu^{(0)}}^{-1} A_1^* \\bigl(D_{\\mu^{(1)}} D_{\\mu^{(1)}}^{-1}\\bigr) A_2^* D_{\\mu^{(2)}} \\\\
   &= \\bigl(D_{\\mu^{(0)}}^{-1} A_1^* D_{\\mu^{(1)}}\\bigr)\\bigl(D_{\\mu^{(1)}}^{-1} A_2^* D_{\\mu^{(2)}}\\bigr) \\\\
   &= A_1^\\sharp A_2^\\sharp
   \\end{aligned}
   $$

   となり、$(L_2 \\circ L_1)^* = L_1^* \\circ L_2^*$が従う。$\\blacksquare$
:::

---

<a id="exr-70-2"></a>
### 問題 70.2（証明・反例｜★★☆）
<!--ref:theta-kernels-seesaw#prop-70-1|第{n}章 §{n}.2 命題 {n}.1-->[第70章 §70.2 命題 70.1](../chapters/ch70-theta-kernels-and-seesaw-duality.md#prop-70-1)<!--/ref-->の有限シーソー恒等式における重みと核の役割について、次の各問に答えよ。

1. 有限集合$H \\subseteq G,\\ H' \\subseteq G'$について、全体の重み$\\mu_G \\in \\mathbb{R}_{>0}^G,\\ \\nu_{G'} \\in \\mathbb{R}_{>0}^{G'}$と部分集合上の任意の正の重み$\\mu_H \\in \\mathbb{R}_{>0}^H,\\ \\nu_{H'} \\in \\mathbb{R}_{>0}^{H'}$は独立に与えられているとする。このとき命題 70.1 (2)の両辺が$G \\setminus H$および$G' \\setminus H'$上の重み$\\mu_{G, g},\\ \\nu_{G', g'}$に一切依存せず、さらに$\\mu_G|_H,\\ \\nu_{G'}|_{H'}$の値とも無関係に成立する理由を、重み補正つき拡張$\\operatorname{Ext}_H^G$の定義から直接示せ。
2. $G = G' = \\{1, 2\\}$、$H = \\{1\\}$、$H' = \\{1, 2\\}$とし、$\\mu_H = (1)$、$\\nu_{H'} = (1, 1)$とおく。二つの核$K^{(1)}, K^{(2)} \\in \\mathbb{C}^{2 \\times 2}$に対し、写像$L_1\\colon \\mathbb{C}^H \\to \\mathbb{C}^{G'}$と逆向き写像$L_2^*\\colon \\mathbb{C}^{H'} \\to \\mathbb{C}^G$を

   $$
   \\begin{aligned}
   (L_1 f_H)_{g'} &:= K^{(1)}_{g', 1} f_H(1), \\\\
   (L_2^* f_{H'})_g &:= \\sum_{h' = 1}^2 \\overline{K^{(2)}_{h', g}}\\,f_{H'}(h')
   \\end{aligned}
   $$

   と定める。すべての$f_H \\in \\mathbb{C}^H,\\ f_{H'} \\in \\mathbb{C}^{H'}$で$\\langle f_{H'}, \\operatorname{Res}_{H'}^{G'}(L_1 f_H)\\rangle_{\\nu_{H'}} = \\langle \\operatorname{Res}_H^G(L_2^* f_{H'}), f_H\\rangle_{\\mu_H}$が成り立つための必要十分条件が「$H' \\times H$上の小行列の一致、すなわち$K^{(1)}_{11} = K^{(2)}_{11}$かつ$K^{(1)}_{21} = K^{(2)}_{21}$」であることを示せ。さらに、トレースと行列式がともに等しいにもかかわらずこの等式が破綻する組$(K^{(1)}, K^{(2)})$を$1$組挙げよ。

::: details ヒント
1. $\\operatorname{Ext}_H^G f_H$が$G \\setminus H$で$0$になり、$H$上で$\\mu_{G, h}$が分母と分子で約分されることを確かめます。
2. $f_H = (1)$と標準基底ベクトル$e_1, e_2 \\in \\mathbb{C}^2$を代入して成分を取り出し、反例では対角成分を変えずに対角外で不一致となる行列を比べます。
:::

::: details 解答
1. 全体の核を$\\Theta \\in \\mathbb{C}^{G' \\times G}$とし、$L_\\Theta\\colon \\mathbb{C}^G \\to \\mathbb{C}^{G'}$を$\\mu_G$に関する順方向リフトとする。$f_H \\in \\mathbb{C}^H$に対し、$g \\in G \\setminus H$では$(\\operatorname{Ext}_H^G f_H)_g = 0$であるため、$L_\\Theta(\\operatorname{Ext}_H^G f_H)$の和には$g \\in H$の項しか残らない：

   $$
   \\begin{aligned}
   \\bigl(L_\\Theta(\\operatorname{Ext}_H^G f_H)\\bigr)_{g'}
   &= \\sum_{h \\in H} \\mu_{G, h}\\,\\Theta_{g', h}\\,\\frac{\\mu_{H, h}}{\\mu_{G, h}}\\,f_H(h) \\\\
   &= \\sum_{h \\in H} \\mu_{H, h}\\,\\Theta_{g', h}\\,f_H(h) \\\\
   &= \\Theta_{H \\to G'}(f_H)_{g'}.
   \\end{aligned}
   $$

   この計算の途中で$g \\in G \\setminus H$の項は$0$で消え、$h \\in H$の項でも$\\mu_{G, h}$が約分されて消えている。まったく同様に$L_\\Theta^*(\\operatorname{Ext}_{H'}^{G'} f_{H'}) = \\Theta^*_{H' \\to G}(f_{H'})$は$\\nu_{G'}$のどの成分にも依存しない。

   よって(70.3)の左辺も右辺も$\\mu_G, \\nu_{G'}$に依存しない二重和$\\sum_{h \\in H}\\sum_{h' \\in H'} \\mu_{H, h}\\nu_{H', h'}\\overline{f_{H'}(h')}\\Theta_{h', h}f_H(h)$に一致する（ただし$\\Theta_{h', h}$自体は両辺に共通の核として現れる）。

2. 任意の$f_H = (a) \\in \\mathbb{C}$と$f_{H'} = {}^t(b_1, b_2) \\in \\mathbb{C}^2$に対して両辺を計算する。左辺は

   $$
   \\begin{aligned}
   \\bigl\\langle f_{H'},\\, \\operatorname{Res}_{H'}^{G'}(L_1 f_H)\\bigr\\rangle_{\\nu_{H'}}
   &= \\overline{b_1}\\bigl(K^{(1)}_{11} a\\bigr) + \\overline{b_2}\\bigl(K^{(1)}_{21} a\\bigr) \\\\
   &= \\bigl(\\overline{b_1} K^{(1)}_{11} + \\overline{b_2} K^{(1)}_{21}\\bigr)a
   \\end{aligned}
   $$

   である。一方、$\\operatorname{Res}_H^G(L_2^* f_{H'}) = \\bigl(\\overline{K^{(2)}_{11}} b_1 + \\overline{K^{(2)}_{21}} b_2\\bigr)$ゆえ右辺は

   $$
   \\begin{aligned}
   \\bigl\\langle \\operatorname{Res}_H^G(L_2^* f_{H'}),\\, f_H\\bigr\\rangle_{\\mu_H}
   &= \\overline{\\left(\\overline{K^{(2)}_{11}} b_1 + \\overline{K^{(2)}_{21}} b_2\\right)}\\,a \\\\
   &= \\bigl(\\overline{b_1} K^{(2)}_{11} + \\overline{b_2} K^{(2)}_{21}\\bigr)a
   \\end{aligned}
   $$

   となる。したがって$a = 1,\\ f_{H'} = e_1 = {}^t(1, 0)$を代入すると$K^{(1)}_{11} = K^{(2)}_{11}$、$a = 1,\\ f_{H'} = e_2 = {}^t(0, 1)$を代入すると$K^{(1)}_{21} = K^{(2)}_{21}$が必要条件として得られ、逆にこれら$2$式が成り立てば上式よりすべての$f_H, f_{H'}$で等式が成立する。

   **反例**：たとえば

   $$
   \\begin{aligned}
   K^{(1)} &= \\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix}, &
   K^{(2)} &= \\begin{pmatrix} 1 & 0 \\\\ 1 & 2 \\end{pmatrix}
   \\end{aligned}
   $$

   をとると、ともにトレースは$3$、行列式は$2$で一致しているが、$K^{(1)}_{21} = 0 \\ne 1 = K^{(2)}_{21}$であるため、$f_H = (1),\\ f_{H'} = {}^t(0, 1)$に対して左辺$= 0$、右辺$= 1$となりシーソー等式が成り立たない。$\\blacksquare$
:::
`,e={};export{e as figures,$ as rawExerciseMarkdown,n as rawMarkdown};
