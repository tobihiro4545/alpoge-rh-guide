const e=`# 第<!--chnum:arithmetic-lower-bound-->79<!--/chnum-->章 正則捻り族と補助形式の補充——グラム行列式の算術的下界（定理C）

前章（<!--ch:height-product-formula-->[第78章](./ch78-basis-completion-and-product-formula.md)<!--/ch-->）の<!--ref:height-product-formula#prop-78-1|命題 {n}.1-->[命題 78.1](./ch78-basis-completion-and-product-formula.md#prop-78-1)<!--/ref-->（式\`(78.1)\`）と<!--ref:height-product-formula#thm-78-1|定理 {n}.1-->[定理 78.1](./ch78-basis-completion-and-product-formula.md#thm-78-1)<!--/ref-->（式\`(78.2)\`）により、<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->が与えた$n$本の一次独立列$y = (y_1, \\dots, y_n)$に欠けた$n' = d_T - n$本の列$z = (z_1, \\dots, z_{n'})$を補って同じ基底$w = (y, z)$を組めば、単一の正定数$G(1) = G(\\xi)Z(1)/Z(\\xi)$に対して全共役上界と対数高さ上界から不等式$0 \\le A + (\\text{高さ上界})$を立てられるようになった。

<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の解析的上界$c, \\delta$と突き合わせるには、**同じ列$y$をそのまま基底の一部として保ったまま**、$G(1)$に対する無限素点側の全共役上界と有限素点側の対数高さ上界を組み合わせなければならない。有理座標で共役が$1$通りだった前章の小模型と異なり、一般には無捻り終点像$\\Theta_1 y$の座標を体自己同型で移すと、グラム行列式の値が変わらない場合もあれば、自己同型の選び方によって値が変わる場合もある。ここで下から制限されるのは、各埋め込みでのグラム行列式の値でも、$c$や$\\delta$の個々の値でもない。すべての体自己同型に共通なグラム行列式の対数上界$c$と、同時整化の対数費用$\\delta$の$2$倍の和$c + 2\\delta$に対して、算術的下界$d_T(h_{\\mathrm{main}} - 3\\mathcal{E}) \\le c + 2\\delta$（定理C）が得られる。そこに到達するために、次の$3$つの問いを順に確かめる。

- グラム行列では内積の両変数に整化行列が掛かるため、片側の対数尺度$\\delta$で測った整化の費用は$2$倍の$2\\delta$になる。さらに終点空間の内積は第$1$変数について複素共役線形であるため、体同型$\\iota\\colon \\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$で内積を送ると第$1$変数側には$\\iota$をそのまま使えず、同じ素数$\\ell$上の別の体同型となる共役合成$\\iota'(a) := \\iota(\\overline{a})$が現れる。この$2$つの同型に対する整化をどう噛み合わせて費用を$2\\delta$に収めるのか（<!--ref:arithmetic-lower-bound#sec-79-1|§{n}.1-->[§79.1](#sec-79-1)<!--/ref-->）。
- 無捻りの単一定数$G(1)$を左辺に保ったまま、右辺$G(\\xi_\\iota)Z(1)/Z(\\xi_\\iota)$の許容捻り$\\xi_\\iota$だけを場所$\\iota$ごとに取り替えられるか。さらに<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->の式\`(77.4)\`で部分ヘッケ$L$値比や圧縮行列式比に分かれる逆比の族$\\bigl(Z(1)/Z(\\xi_\\iota)\\bigr)_{\\iota \\in \\mathcal{I}}$に対し、共通乗数$H$を伴う対数高さ上界$\\mathrm{HeightLe}$をどう抑えて主項$-d_T h_{\\mathrm{main}}$を引き出すか（<!--ref:arithmetic-lower-bound#sec-79-2|§{n}.2-->[§79.2](#sec-79-2)<!--/ref-->〜<!--ref:arithmetic-lower-bound#sec-79-3|§{n}.3-->[§79.3](#sec-79-3)<!--/ref-->）。
- 欠けた$n' = d_T - n$方向を補う補助形式$z_k$は、$1$本あたりの二乗ノルムの対数上界に$b^2$を含む大きな長さを持つ。それでも補う本数$n'$が十分少なければ、補充の損失は主項$d_T h_{\\mathrm{main}}$を打ち消さず誤差$3 d_T \\mathcal{E}$の内に収まるか（<!--ref:arithmetic-lower-bound#sec-79-4|§{n}.4-->[§79.4](#sec-79-4)<!--/ref-->）。

---

<a id="sec-79-1"></a>
## §79.1 二つの整化とひとつの定数

::: prereq
### 複素グラム行列式と小行列式展開 | <!--ref:covolume-simultaneous-index#thm-74-1|第{n}章 定理 {n}.1-->[第74章 定理 74.1](./ch74-gram-determinant-and-simultaneous-index.md#thm-74-1)<!--/ref-->
表現行列の小行列式によるグラム行列式の展開公式(74.1)と線形従属判定。

### 混合グラム行列と余体積上界 | <!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->・<!--ref:covolume-simultaneous-index#lem-74-1|補題 {n}.1-->[補題 74.1](./ch74-gram-determinant-and-simultaneous-index.md#lem-74-1)<!--/ref-->
体自己同型$\\sigma$で$\\Theta_1 y$を移した行列$G_\\sigma(y)$の条件$\\mathrm{CovolumeLe}(y, c)$と、混合グラム行列による$\\lvert\\sigma(\\det G_{\\mathrm{id}}(y))\\rvert \\le \\exp(c)$の評価。

### 同時整化指数の上界 | <!--ref:covolume-simultaneous-index#def-74-3|第{n}章 定義 {n}.3-->[第74章 定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->
すべての組$(\\ell, \\iota) \\in \\mathcal{I}$で許容捻りを同時に整化する行結合行列の行列式評価$\\mathrm{IndexLe}(y, \\delta)$。

### 基底補充によるグラム行列式の比 | <!--ref:height-product-formula#prop-78-1|第{n}章 §{n}.1 命題 {n}.1-->[第78章 §78.1 命題 78.1](./ch78-basis-completion-and-product-formula.md#prop-78-1)<!--/ref-->
一次独立な組$y$を補充列$z$で基底$w = (y, z)$に延長したときの等式$G(1) = G(\\xi)Z(1)/Z(\\xi)$。

### 族の高さと非零定数族の結合不等式 | <!--ref:height-product-formula#lem-78-2|第{n}章 §{n}.3 補題 {n}.2-->[第78章 §78.3 補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref-->・<!--ref:height-product-formula#thm-78-1|定理 {n}.1-->[定理 78.1](./ch78-basis-completion-and-product-formula.md#thm-78-1)<!--/ref-->
$\\mathrm{HeightLe}$の演算規則と、一様上界$\\lvert\\sigma(z)\\rvert \\le \\exp(A)$をもつ定数族に対する$0 \\le A + c$。
:::

まず補充後の単一の無捻りグラム行列式$G(1) := \\det\\operatorname{Gram}(\\Theta_1 w) > 0$（$w = (y, z)$）に対して<!--ref:height-product-formula#thm-78-1|第{n}章 定理 {n}.1-->[第78章 定理 78.1](./ch78-basis-completion-and-product-formula.md#thm-78-1)<!--/ref--> (2)から引き出すべき不等式の費用を、最初に$3$つの群へ分けて見通しておこう：

$$
0 \\le \\underbrace{c + n' B_s}_{\\text{全共役の上界}}
   + \\underbrace{2\\delta + n' B_d}_{\\text{整化と補充の分母}}
   + \\underbrace{B_v}_{\\text{捻りの比の高さ}},
\\qquad n' = d_T - n.
$$

本節では、<!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->の$\\mathrm{CovolumeLe}(y, c)$および<!--ref:covolume-simultaneous-index#def-74-3|定義 {n}.3-->[定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->の$\\mathrm{IndexLe}(y, \\delta)$と、補充列および捻り族の抽象仮定のみから定数$G(1)$の無限素点側（第$1$群）と有限素点側（第$2$・第$3$群）を評価し、上の結合不等式を証明する。

### 共役合成$\\iota'$と同時整化の噛み合わせ

まず$\\ell$進側の整化を正確に追おう。各組$(\\ell, \\iota) \\in \\mathcal{I}$に対し、$\\ell \\nmid q(\\xi_\\iota)$を満たす許容捻り$\\xi_\\iota$が$1$つ選ばれているとする（同じ素数$\\ell$の上であっても、同型$\\iota$ごとに異なる$\\xi_\\iota$を選んでよい）。

ここで内積$\\langle \\phi', \\phi \\rangle_{\\mathcal{H}_\\xi'}$が第$1$変数について**複素共役線形**である点に注意しよう。スカラー$a, b \\in \\mathbb{C}$を掛けて内積$\\langle a\\phi', b\\phi \\rangle_{\\mathcal{H}_\\xi'} = \\overline{a}b\\langle \\phi', \\phi \\rangle_{\\mathcal{H}_\\xi'}$をとり、さらに$\\iota\\colon \\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$で送ると、第$1$変数のスカラー$a$には合成写像

$$
\\iota'(a) := \\iota(\\overline{a}) \\qquad (a \\in \\mathbb{C})
$$

が作用する。複素共役と体同型$\\iota$の合成であるため、$\\iota'\\colon \\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$もまた同じ素数$\\ell$の上の体同型であり、$(\\ell, \\iota') \\in \\mathcal{I}$をなす。

一般には$\\lvert\\iota(\\gamma)\\rvert_\\ell$と$\\lvert\\iota'(\\gamma)\\rvert_\\ell = \\lvert\\iota(\\overline{\\gamma})\\rvert_\\ell$を等しいと置くことはできない。たとえば$\\ell = 5$とガウス整数$\\gamma := 2 + i$（$\\overline{\\gamma} = 2 - i$）を考えると、$(2 + i)(2 - i) = 5$ゆえ

$$
\\lvert\\iota(2 + i)\\rvert_5 \\cdot \\lvert\\iota'(2 + i)\\rvert_5
= \\lvert\\iota(2 + i)\\rvert_5 \\cdot \\lvert\\iota(2 - i)\\rvert_5
= \\lvert 5\\rvert_5 = \\frac{1}{5}
$$

となる。$2 \\pm i$は$X^2 - 4X + 5 = 0$の根ゆえともに$5$進絶対値が$1$以下である一方、両者の差$(2 + i) - (2 - i) = 2i$は$(2i)^4 = 16$より$\\lvert\\iota(2i)\\rvert_5 = 1$の単元である。したがって超距離の三角不等式から$2 + i$と$2 - i$の双方が非単元（絶対値$< 1$）にはなれず、一方だけが絶対値$\\frac{1}{5}$の非単元、他方は絶対値$1$の単元になる。

このように$(\\ell, \\iota)$と$(\\ell, \\iota')$では$\\ell$進整性が異なり得るが、<!--ref:covolume-simultaneous-index#def-74-3|第{n}章 定義 {n}.3-->[第74章 定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->の$\\mathrm{IndexLe}(y, \\delta)$は素数$\\ell$のみに依存する$e_\\ell \\ge 0$（任意の有限集合$T \\subset \\mathcal{P}$で$\\sum_{\\ell \\in T} e_\\ell \\log \\ell \\le \\delta$）のもとで各組ごとに同時整化行列を与えるから、$(\\ell, \\iota)$と$(\\ell, \\iota')$で行結合を別々に選んでよい<!--mn:mn-79-1-->。

::: margin mn-79-1 | 二つの埋め込みの行結合 | 行結合を別々に選んでよい
$u$と$u'$が偶然一致する場合も妨げられませんが、一般に一致を要請することはできません。第$2$変数側を$\\iota$で整にする行結合$u$と、第$1$変数側を$\\iota'$で整にする行結合$u'$を、それぞれ$(\\ell, \\iota)$と$(\\ell, \\iota')$で別々に選べます。
:::

各$\\tilde{\\iota} \\in \\{\\iota, \\iota'\\}$に対し$\\mathcal{O}_{\\tilde{\\iota}} := \\{a \\in \\mathbb{C} : \\lvert\\tilde{\\iota}(a)\\rvert_\\ell \\le 1\\}$を局所整環とする。各成分がそれぞれの局所整環に属し、$\\mathbb{C}$上で可逆な行列$u \\in M_n(\\mathcal{O}_\\iota) \\cap \\mathrm{GL}_n(\\mathbb{C})$、$u' \\in M_n(\\mathcal{O}_{\\iota'}) \\cap \\mathrm{GL}_n(\\mathbb{C})$で$\\lvert\\iota(\\det u)\\rvert_\\ell \\ge \\ell^{-e_\\ell}$かつ$\\lvert\\iota'(\\det u')\\rvert_\\ell \\ge \\ell^{-e_\\ell}$を満たすものがとれ、$\\ell \\nmid q(\\tilde{\\xi})$なる**すべての**許容捻り$\\tilde{\\xi}$に対して同時に$\\sum_{b=1}^n u_{jb}\\Theta_{\\tilde{\\xi}} y_b$を$\\iota$-整、$\\sum_{a=1}^n u'_{ia}\\Theta_{\\tilde{\\xi}} y_a$を$\\iota'$-整にできる。

しかも$(\\ell, \\iota)$と$(\\ell, \\iota')$は同じ素数$\\ell$を共有するため、$\\ell \\nmid q(\\xi_\\iota)$なる**固定した$1$つの許容捻り$\\xi := \\xi_\\iota$**を両方に適用し、単一の内積空間$\\mathcal{H}_{\\xi_\\iota}'$上で対にできる。

さらに内積の局所整性には、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の抽象構造\`New.TwistedLattice\`の要件\`norm_inner_le_one\`を検証した\`New.Data.targetLattice\`（\`New/Reduction/IntegralTargetForms.lean\` L64–78）を用いる。終点空間の類和内積で最終レベルの安定化群の位数が$1$であることに加え、値空間の整構造に対する同資料の内積評価\`norm_nsmul_inner_le_one\`を用いることで、$\\ell \\nmid q(\\xi)$なる許容捻り$\\xi$と$(\\ell, \\iota) \\in \\mathcal{I}$に対し、$\\phi' \\in \\mathcal{H}_\\xi'$が$\\iota'$-整かつ$\\phi \\in \\mathcal{H}_\\xi'$が$\\iota$-整ならば$\\lvert\\iota(\\langle \\phi', \\phi \\rangle_{\\mathcal{H}_\\xi'})\\rvert_\\ell \\le 1$が成り立つ。

### 抽象下界不等式の導出

この内積評価のみを前提とし、残る段階をすべて証明して[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.TwistedLattice.covolume_add_index_nonneg\`にあたる結合定理を導く。

<a id="thm-79-1"></a>
> **定理 79.1（同時整化と補充列・鎖の比からの抽象下界不等式）**
> 固定した補助データ$D$の標的空間$\\mathcal{H}_0$（$d_T = \\dim_{\\mathbb{C}} \\mathcal{H}_0 > 0$）において、一次独立な$n$本のベクトルの組$y = (y_1, \\dots, y_n)$（$0 \\le n \\le d_T$）が$\\mathrm{CovolumeLe}(y, c)$および$\\mathrm{IndexLe}(y, \\delta)$（$c, \\delta \\in \\mathbb{R}$）を満たすとする。さらに$n' := d_T - n$本の補充列$z = (z_1, \\dots, z_{n'})$が$w = (y, z)$を$\\mathcal{H}_0$の基底にし、許容捻りごとの非零複素数$\\gamma(\\xi) \\in \\mathbb{C}^\\times$、実数$B_s, B_d, B_v \\in \\mathbb{R}$、および各$\\iota = (\\ell, \\iota_{\\mathrm{iso}}) \\in \\mathcal{I}$に対する$\\ell \\nmid q(\\xi_\\iota)$なる許容捻り$\\xi_\\iota$が存在して次を満たすと仮定する。
>
> 1. **補充列の局所整性**：すべての$(\\ell, \\iota) \\in \\mathcal{I}$、$\\ell \\nmid q(\\xi)$を満たすすべての許容捻り$\\xi$、および各$1 \\le k \\le n'$について、$\\gamma(\\xi)\\Theta_\\xi z_k$は$\\iota$-整である。
> 2. **補充列の無限素点ノルム上界**：すべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$と各$1 \\le k \\le n'$について、$\\sigma$で移した像のノルム二乗が$\\lVert\\Theta_1 z_k\\rVert_\\sigma^2 \\le \\exp(B_s)$を満たす。
> 3. **補充スカラーと鎖の行列式比の高さ上界**：族$\\bigl(\\lvert\\gamma(\\xi_\\iota)\\rvert^{-2}\\bigr)_{\\iota \\in \\mathcal{I}}$が$\\mathrm{HeightLe}(B_d, \\cdot)$を満たし、かつ族$\\bigl(Z(1)/Z(\\xi_\\iota)\\bigr)_{\\iota \\in \\mathcal{I}}$が$\\mathrm{HeightLe}(B_v, \\cdot)$を満たす。
>
> このとき次の不等式が成り立つ。
>
> $$
> 0 \\le c + 2\\delta + n'(B_s + B_d) + B_v
> \\tag{79.1}
> $$

**証明.** 境界の場合、$n = 0$（$n' = d_T,\\ w = z$、$y$が空）のときは$0 \\times 0$空行列の行列式により$\\det u = \\det u' = 1$かつ$\\det G_\\tau(y) = 1 \\le \\exp(c)$であり、$n' = 0$（$n = d_T,\\ w = y$、補充列$z$が空）のときは補充列側の$0 \\times 0$ブロックの行列式・空積・$0$乗をすべて$1$と規約すれば、以下の議論がそのまま通る。

**段階1（第$2$群の前半：非アルキメデス側と$\\lvert\\gamma(\\xi_\\iota)\\rvert^{2n'} G(\\xi_\\iota)$の高さ上界$2\\delta$）**
任意の$(\\ell, \\iota) \\in \\mathcal{I}$を固定し、$\\xi := \\xi_\\iota$（$\\ell \\nmid q(\\xi)$）、$\\gamma := \\gamma(\\xi) \\in \\mathbb{C}^\\times$とおく。前項のとおり$\\mathrm{IndexLe}(y, \\delta)$から、素数$\\ell$ごとの$e_\\ell \\ge 0$（任意の有限集合$T \\subset \\mathcal{P}$で$\\sum_{\\ell \\in T} e_\\ell \\log \\ell \\le \\delta$）に対し$u \\in M_n(\\mathcal{O}_\\iota) \\cap \\mathrm{GL}_n(\\mathbb{C})$と$u' \\in M_n(\\mathcal{O}_{\\iota'}) \\cap \\mathrm{GL}_n(\\mathbb{C})$をとれて、

$$
\\begin{aligned}
\\lvert\\iota(\\det u)\\rvert_\\ell &\\ge \\ell^{-e_\\ell}, \\\\
\\lvert\\iota'(\\det u')\\rvert_\\ell &\\ge \\ell^{-e_\\ell}
\\end{aligned}
$$

を満たす。ブロック対角行列$v := \\operatorname{diag}(u, \\gamma I_{n'})$および$v' := \\operatorname{diag}(u', \\gamma I_{n'})$により、変換後の組$f = (f_1, \\dots, f_{d_T})$と$f' = (f'_1, \\dots, f'_{d_T})$を

$$
\\begin{aligned}
f_i &:= \\sum_{b=1}^n u_{ib}\\,\\Theta_\\xi y_b && (1 \\le i \\le n), \\\\
f_{n+k} &:= \\gamma\\,\\Theta_\\xi z_k && (1 \\le k \\le n'), \\\\
f'_i &:= \\sum_{a=1}^n u'_{ia}\\,\\Theta_\\xi y_a && (1 \\le i \\le n), \\\\
f'_{n+k} &:= \\gamma\\,\\Theta_\\xi z_k && (1 \\le k \\le n')
\\end{aligned}
$$

と定めれば、$\\mathrm{IndexLe}(y, \\delta)$と仮定(1)（$(\\ell, \\iota), (\\ell, \\iota')$に共通の$\\ell \\nmid q(\\xi)$で適用）より全$1 \\le j \\le d_T$で$f_j$は$\\iota$-整、$f'_j$は$\\iota'$-整である。

したがって\`New.Data.targetLattice\`により混合グラム行列$M := \\bigl(\\langle f'_i, f_j \\rangle_{\\mathcal{H}_\\xi'}\\bigr)_{1 \\le i, j \\le d_T}$は全成分で$\\lvert\\iota(M_{ij})\\rvert_\\ell \\le 1$を満たし、ライプニッツ展開$\\det M = \\sum_{\\pi \\in S_{d_T}} \\operatorname{sgn}(\\pi)\\prod_{i=1}^{d_T} M_{i, \\pi(i)}$に準同型$\\iota$と非アルキメデス三角不等式を適用して$\\lvert\\iota(\\det M)\\rvert_\\ell \\le 1$が従う。

一方、内積の半双線形性（第$1$変数共役線形・第$2$変数線形）から行列として$M = \\overline{v'}\\,\\operatorname{Gram}(\\Theta_\\xi w)\\,v^{\\mathsf{T}}$が成り立つため、複素数体$\\mathbb{C}$の内部で

$$
\\begin{aligned}
\\det M
&= \\overline{\\det v'}\\,\\det\\operatorname{Gram}(\\Theta_\\xi w)\\,\\det v \\\\
&= \\overline{\\det u'}\\,\\det u\\,(\\overline{\\gamma}\\gamma)^{n'} G(\\xi) \\\\
&= \\overline{\\det u'}\\,\\det u\\,\\bigl(\\lvert\\gamma\\rvert^{2n'} G(\\xi)\\bigr)
\\end{aligned}
$$

を得る（ここで$\\lvert\\gamma\\rvert^2 = \\overline{\\gamma}\\gamma$は複素数のまま$\\iota$で送り、$\\lvert\\iota(\\overline{\\gamma})\\rvert_\\ell$と$\\lvert\\iota(\\gamma)\\rvert_\\ell$が等しいとは仮定しない）。$\\iota(\\overline{\\det u'}) = \\iota'(\\det u')$および$\\lvert\\iota(\\det u)\\rvert_\\ell,\\ \\lvert\\iota'(\\det u')\\rvert_\\ell \\ge \\ell^{-e_\\ell} > 0$を用いて両辺を割ると

$$
\\begin{aligned}
\\bigl\\lvert\\iota\\bigl(\\lvert\\gamma(\\xi_\\iota)\\rvert^{2n'} G(\\xi_\\iota)\\bigr)\\bigr\\rvert_\\ell
&= \\frac{\\lvert\\iota(\\det M)\\rvert_\\ell}{\\lvert\\iota'(\\det u')\\rvert_\\ell\\,\\lvert\\iota(\\det u)\\rvert_\\ell} \\\\
&\\le \\ell^{2e_\\ell}
\\end{aligned}
$$

がすべての$(\\ell, \\iota) \\in \\mathcal{I}$で成り立つ。よって$H := 1 \\in \\mathbb{C}^\\times,\\ \\alpha := 0,\\ h_\\ell := 2e_\\ell \\ge 0$をとれば$\\alpha + \\sum_{\\ell \\in T} h_\\ell \\log\\ell \\le 2\\delta$となり、族$\\bigl(\\lvert\\gamma(\\xi_\\iota)\\rvert^{2n'} G(\\xi_\\iota)\\bigr)_{\\iota \\in \\mathcal{I}}$は$\\mathrm{HeightLe}(2\\delta, \\cdot)$を満たす（行列$v, v'$がブロック下三角でも同じ評価が成り立つことは<!--ex:arithmetic-lower-bound#exr-79-1|問題 {n}.1-->[問題 79.1](../exercises/ex79.md#exr-79-1)<!--/ex--> (2)で確かめる）。

**段階2（第$2$群の後半と第$3$群の合流：定数族$G(1)$の高さ上界$2\\delta + n' B_d + B_v$）**
<!--ref:height-product-formula#prop-78-1|第{n}章 §{n}.1 命題 {n}.1-->[第78章 §78.1 命題 78.1](./ch78-basis-completion-and-product-formula.md#prop-78-1)<!--/ref--> (2)の式\`(78.1)\`において$\\xi = \\xi_\\iota$とおき、$\\gamma(\\xi_\\iota) \\ne 0$から定まる$\\lvert\\gamma(\\xi_\\iota)\\rvert^{2n'}$とその逆数$\\bigl(\\lvert\\gamma(\\xi_\\iota)\\rvert^{-2}\\bigr)^{n'}$を掛け合わせると、すべての$\\iota \\in \\mathcal{I}$で

$$
\\begin{aligned}
G(1)
&= \\Bigl(\\lvert\\gamma(\\xi_\\iota)\\rvert^{2n'} G(\\xi_\\iota)\\Bigr) \\\\
&\\qquad \\cdot \\Bigl(\\lvert\\gamma(\\xi_\\iota)\\rvert^{-2}\\Bigr)^{n'}
  \\cdot \\frac{Z(1)}{Z(\\xi_\\iota)}
\\end{aligned}
\\tag{79.2}
$$

という恒等式が得られる。右辺の第$1$因子は段階1より$\\mathrm{HeightLe}(2\\delta, \\cdot)$、第$2$因子と第$3$因子は仮定(3)と<!--ref:height-product-formula#lem-78-2|第{n}章 補題 {n}.2-->[第78章 補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref--> (3)よりそれぞれ$\\mathrm{HeightLe}(n' B_d, \\cdot)$および$\\mathrm{HeightLe}(B_v, \\cdot)$を満たす。したがって<!--ref:height-product-formula#lem-78-2|第{n}章 補題 {n}.2-->[第78章 補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref--> (3)により、非零定数族$G(1) > 0$は$\\mathrm{HeightLe}(2\\delta + n' B_d + B_v, G(1))$を満たす。

**段階3（第$1$群：アルキメデス側と全共役の一様上界$c + n' B_s$）**
任意の$\\tau \\in \\operatorname{Aut}(\\mathbb{C})$に対し、座標を$\\tau$で移した列ベクトル$z_\\tau(w_1), \\dots, z_\\tau(w_{d_T}) \\in \\mathbb{C}^K$（<!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->）のグラム行列$G_\\tau(w)$を考える。$w$は基底で$\\Theta_1$は単射ゆえ$z(w_1), \\dots, z(w_{d_T})$は一次独立であり、各$1 \\le s \\le d_T$で行列$Z_s := \\bigl(z(w_1)\\;\\cdots\\;z(w_s)\\bigr) \\in M_{K, s}(\\mathbb{C})$は<!--ref:covolume-simultaneous-index#thm-74-1|第{n}章 定理 {n}.1-->[第74章 定理 74.1](./ch74-gram-determinant-and-simultaneous-index.md#thm-74-1)<!--/ref--> (1), (3)より

$$
\\sum_{J \\in \\mathcal{I}_{s, K}} \\lvert\\det Z_{s, J}\\rvert^2 = \\det(Z_s^* Z_s) > 0
$$

を満たし、ある$s \\times s$小行列式$\\det Z_{s, J} \\ne 0$をもつ。行列式は整数係数多項式で$\\tau$は体自己同型ゆえ$\\det\\bigl(\\tau(Z_s)_J\\bigr) = \\tau(\\det Z_{s, J}) \\ne 0$となり、再び同定理より$\\det\\bigl(\\tau(Z_s)^*\\tau(Z_s)\\bigr) \\ge \\lvert\\tau(\\det Z_{s, J})\\rvert^2 > 0$、すなわち$z_\\tau(w_1), \\dots, z_\\tau(w_s)$も一次独立で、正定値内積$\\langle u, u'\\rangle_H := u^* H u'$（$H \\in M_K(\\mathbb{Q})$は正定値）に関する$G_\\tau(w_1, \\dots, w_s)$は正定値となる。

いま$1 \\le s < d_T$とし、一次独立な組$x_1, \\dots, x_s \\in \\mathbb{C}^K$（$x_j := z_\\tau(w_j)$）に$1$本のベクトル$x_{s+1} := z_\\tau(w_{s+1})$を追加する。空間$(\\mathbb{C}^K, \\langle \\cdot, \\cdot\\rangle_H)$において、$x_{s+1}$を$U_s := \\operatorname{Span}_{\\mathbb{C}}(x_1, \\dots, x_s)$への直交射影$p = \\sum_{j=1}^s c_j x_j$と直交成分$x_{s+1}^\\perp$へ$x_{s+1} = p + x_{s+1}^\\perp$と分解する。

行列$\\operatorname{Gram}(x_1, \\dots, x_s, x_{s+1})$の第$s+1$列から第$1, \\dots, s$列の$c_1, \\dots, c_s$倍を引き、続いて第$s+1$行から第$1, \\dots, s$行の$\\overline{c_1}, \\dots, \\overline{c_s}$倍を引く基本変形は行列式を変えず、$x_{s+1}^\\perp \\perp x_j$ゆえ最後の行と列は対角成分$\\lVert x_{s+1}^\\perp\\rVert_H^2$以外すべて$0$になる。したがって

$$
\\begin{aligned}
\\det\\operatorname{Gram}(x_1, \\dots, x_s, x_{s+1})
&= \\det\\operatorname{Gram}(x_1, \\dots, x_s)\\,\\lVert x_{s+1}^\\perp\\rVert_H^2 \\\\
&\\le \\det\\operatorname{Gram}(x_1, \\dots, x_s)\\,\\lVert x_{s+1}\\rVert_H^2
\\end{aligned}
$$

が成り立つ（$p \\perp x_{s+1}^\\perp$ゆえ$\\lVert x_{s+1}\\rVert_H^2 = \\lVert p\\rVert_H^2 + \\lVert x_{s+1}^\\perp\\rVert_H^2 \\ge \\lVert x_{s+1}^\\perp\\rVert_H^2$）。ここで$\\lVert z_\\tau(w_{s+1})\\rVert_H^2 = \\lVert\\Theta_1 w_{s+1}\\rVert_\\tau^2$であるから、これを$s = n, \\dots, d_T - 1$について繰り返せば（$n = 0$のときは$\\det G_\\tau(z_1) = \\lVert\\Theta_1 z_1\\rVert_\\tau^2$と空積$1 \\le \\exp(c)$から始める）、$\\mathrm{CovolumeLe}(y, c)$と仮定(2)によりすべての$\\tau \\in \\operatorname{Aut}(\\mathbb{C})$で

$$
\\det G_\\tau(w)
\\le \\det G_\\tau(y)\\prod_{k=1}^{n'} \\lVert\\Theta_1 z_k\\rVert_\\tau^2
\\le \\exp(c + n' B_s)
$$

となり、基底$w$について$\\mathrm{CovolumeLe}(w, c + n' B_s)$が従う（ここで$1$本ずつの直交射影分解の反復により定理 79.1に必要な評価は本文中で完結しており、<!--ex:covolume-simultaneous-index#exr-74-1|第{n}章 問題 {n}.1-->[第74章 問題 74.1](../exercises/ex74.md#exr-74-1)<!--/ex--> (2)で小行列式展開から示した一般の$2$ブロック版フィッシャーの不等式と等号条件を、ブロック行列と固有値評価で再証明する発展は<!--ex:arithmetic-lower-bound#exr-79-1|問題 {n}.1-->[問題 79.1](../exercises/ex79.md#exr-79-1)<!--/ex--> (1)で扱う）。

ここで元の実数$G(1) = \\det G_{\\mathrm{id}}(w)$単体の上界では<!--ref:height-product-formula#sec-78-3|第{n}章 §{n}.3-->[第78章 §78.3](./ch78-basis-completion-and-product-formula.md#sec-78-3)<!--/ref-->の$(1 - \\sqrt{2})^n$の例で見たように<!--ref:height-product-formula#thm-78-1|同章 定理 {n}.1-->[同章 定理 78.1](./ch78-basis-completion-and-product-formula.md#thm-78-1)<!--/ref--> (2)に適用できないが、<!--ref:covolume-simultaneous-index#lem-74-1|第{n}章 補題 {n}.1-->[第74章 補題 74.1](./ch74-gram-determinant-and-simultaneous-index.md#lem-74-1)<!--/ref-->を$\\mathrm{CovolumeLe}(w, c + n' B_s)$に適用すると、すべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に対して一様に

$$
\\lvert\\sigma(G(1))\\rvert \\le \\exp(c + n' B_s)
$$

が成り立つ。

**段階4（積公式による$3$群の結合）**
段階2で得た第$2$・第$3$群の高さ上界$2\\delta + n' B_d + B_v$と段階3で得た第$1$群の全共役上界$A := c + n' B_s$を、定数族$z := G(1) \\in \\mathbb{C}^\\times$として<!--ref:height-product-formula#thm-78-1|第{n}章 定理 {n}.1-->[第78章 定理 78.1](./ch78-basis-completion-and-product-formula.md#thm-78-1)<!--/ref--> (2)の式\`(78.2)\`へ代入すれば、

$$
\\begin{aligned}
0
&\\le (c + n' B_s) + (2\\delta + n' B_d + B_v) \\\\
&= c + 2\\delta + n'(B_s + B_d) + B_v
\\end{aligned}
$$

が得られ、式\`(79.1)\`が証明された。$\\blacksquare$

ここで一度区切ろう。与えられた独立列$y$に対する$c + 2\\delta$は既に<!--ref:arithmetic-lower-bound#thm-79-1|定理 {n}.1-->[定理 79.1](#thm-79-1)<!--/ref-->の式\`(79.1)\`に入ったので、これ以降は式\`(79.1)\`に未計算のまま残っている$3$つの量$B_v$と$B_s, B_d$を順に埋める作業になる。まず<!--ref:arithmetic-lower-bound#sec-79-2|§{n}.2-->[§79.2](#sec-79-2)<!--/ref-->〜<!--ref:arithmetic-lower-bound#sec-79-3|§{n}.3-->[§79.3](#sec-79-3)<!--/ref-->で場所ごとの捻り$\\xi_\\iota$を選んで第$3$群の$B_v$を定め、続いて<!--ref:arithmetic-lower-bound#sec-79-4|§{n}.4-->[§79.4](#sec-79-4)<!--/ref-->で補充列$z_1, \\dots, z_{n'}$と分母スカラー$\\gamma(\\xi)$をとって$B_s$と$B_d$を代入し、$c + 2\\delta$の下界を導く。

---

<a id="sec-79-2"></a>
## §79.2 正則捻り族の選択と尺度条件の検証

::: prereq
### 有限アーベル群の指標の値と第2直交関係 | <!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-1|定理 {n}.1-->[定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->
有限アーベル群$G$の群指標の値域（$1$の$\\#G$乗根）、双対群の直交関係、および指標の和による係数抽出。

### ヘッケ量指標とヘッケ$L$関数 | <!--ref:hecke-l-functions#def-57-1|第{n}章 定義 {n}.1-->[第57章 定義 57.1](./ch57-hecke-characters-and-l-functions.md#def-57-1)<!--/ref-->・<!--ref:hecke-l-functions#def-57-2|定義 {n}.2-->[定義 57.2](./ch57-hecke-characters-and-l-functions.md#def-57-2)<!--/ref-->
数体上のユニタリなヘッケ量指標、導手、およびヘッケ$L$関数の定義。

### 尺度パラメータと漸近オーダー | <!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](./ch69-admissible-data-and-scale-parameters.md#prop-69-1)<!--/ref-->
尺度関数によるパラメータ$m, r, k, t, x_1, b, a$の定義と、$x \\to \\infty$での漸近オーダー。

### 許容データの存在 | <!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->
固定した$(P, \\varepsilon)$に対する十分大きな自然数$x$での許容データ$D$の存在定理。

### 同時整化条件と主項$h_{\\mathrm{main}}$・誤差尺度$\\mathcal{E}_0, \\mathcal{E}$ | <!--ref:covolume-simultaneous-index#def-74-3|第{n}章 定義 {n}.3-->[第74章 定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->・<!--ref:gram-upper-bound#def-75-1|第{n}章 定義 {n}.1-->[第75章 定義 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#def-75-1)<!--/ref-->
$\\ell \\nmid q(\\xi)$のもとでの同時整化、主項$h_{\\mathrm{main}}$、ならびに$\\mathcal{E}_0 = f a (\\log b)^3$と$\\mathcal{E} = \\mathcal{E}_0 \\log b$。

### 鎖の行列式比と分岐対の比率 | <!--ref:chain-determinant-hecke-ratios#sec-77-2|第{n}章 §{n}.2-->[第77章 §77.2](./ch77-comparison-lifts-and-hecke-ratios.md#sec-77-2)<!--/ref-->・<!--ref:chain-determinant-hecke-ratios#thm-77-2|定理 {n}.2-->[定理 77.2](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-2)<!--/ref-->
部分ヘッケ$L$値の絶対値比$\\rho(\\nu, \\eta, z)$（\`CriticalPair\`）、および鎖の行列式$Z(\\xi)/Z(1)$の因数分解公式\`(77.2)\`。

### 族の対数高さ上界 | <!--ref:height-product-formula#def-78-1|第{n}章 §{n}.3 定義 {n}.1-->[第78章 §78.3 定義 78.1](./ch78-basis-completion-and-product-formula.md#def-78-1)<!--/ref-->
複素数族に対する片側対数高さ上界条件$\\mathrm{HeightLe}(c, Y)$の定義。
:::

定理 79.1の定数$B_v$は、グラム行列式$Z(1)$と$Z(\\xi_\\iota)$の比からなる族$\\bigl(Z(1)/Z(\\xi_\\iota)\\bigr)_{\\iota \\in \\mathcal{I}}$の対数高さ上界である。<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->（<!--ref:chain-determinant-hecke-ratios#sec-77-3|§{n}.3-->[§77.3](./ch77-comparison-lifts-and-hecke-ratios.md#sec-77-3)<!--/ref-->の式\`(77.4)\`）で示したように、比$Z(1)/Z(\\xi_\\iota)$の分解には捻った部分ヘッケ$L$値比の逆数や圧縮行列式比が現れ、しかも$\\mathrm{HeightLe}$は各場所ごとの単なる絶対値条件ではなく共通乗数$H \\in \\mathbb{C}^\\times$を掛けて族全体を一括制御する条件である。そのため捻りを適切に選ばずに$\\xi_\\iota$をとると、必要な高さ上界$B_v$が得られないおそれがある。条件$\\ell \\nmid q(\\xi_\\iota)$は当該捻り$\\xi_\\iota$に対して同時整化を用いるための必要条件にすぎず、すべての許容捻りが同じ役割を果たすわけではない<!--mn:mn-79-2-->。

::: margin mn-79-2 | 捻りの選び方の必要性 | すべての許容捻りが同じ役割を果たすわけではない
$\\ell \\nmid q(\\xi)$は当該捻り$\\xi$に同時整化の条件を適用するための前提です。グラム行列式の比$Z(1)/Z(\\xi_\\iota)$を分解して現れる部分ヘッケ$L$値比の逆数や圧縮行列式比の族に対し、共通乗数を伴う高さ上界$\\mathrm{HeightLe}$を小さく保つには、場所$\\iota$に応じて正則な性質をもつ捻り$\\xi_\\iota$を選ぶ必要があります。
:::

### 有限群の指標和による単元抽出と反例

場所$\\iota = (\\ell, \\iota_{\\mathrm{iso}})$に応じて捻りを選ぶ仕組みの直観として、**マイケル・ルビンスタイン**（Michael Rubinstein）の短縮版解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26) v1.5.15 §14 の動機にある有限アーベル群$G$（位数$M_G := \\#G$；補助データのレベル$M$とは別）上の指標平均を確かめよう。係数$a\\colon G \\to \\mathbb{C}$が全$g \\in G$で$\\lvert\\iota(a(g))\\rvert_\\ell \\le 1$を満たし、単位元での値$a(1_G)$が$\\ell$進単元、すなわち$\\lvert\\iota(a(1_G))\\rvert_\\ell = 1$であるとする（任意の$g_0 \\in G$へ一般化した場合は<!--ex:arithmetic-lower-bound#exr-79-2|問題 {n}.2-->[問題 79.2](../exercises/ex79.md#exr-79-2)<!--/ex--> (1)で扱う）。

各群指標$\\chi \\in \\widehat{G}$に対して指標和$S(\\chi) := \\sum_{g \\in G} a(g)\\chi(g)$とおく。<!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref--> (2)より各$\\chi(g)$は$1$の$M_G$乗根であるため$\\lvert\\iota(\\chi(g))\\rvert_\\ell = 1$が成り立ち、非アルキメデス三角不等式からすべての$\\chi \\in \\widehat{G}$について$\\lvert\\iota(S(\\chi))\\rvert_\\ell \\le 1$（すなわちすべての$S(\\chi)$が$\\iota$-整）である。一方、<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref--> (1)の第$2$直交関係より

$$
\\sum_{\\chi \\in \\widehat{G}} S(\\chi)
= \\sum_{g \\in G} a(g)\\sum_{\\chi \\in \\widehat{G}} \\chi(g)
= M_G\\,a(1_G)
$$

が成り立つ。もし$\\ell \\nmid M_G$ならば$\\lvert\\iota(M_G a(1_G))\\rvert_\\ell = \\lvert M_G\\rvert_\\ell\\,\\lvert\\iota(a(1_G))\\rvert_\\ell = 1$となるため、再び非アルキメデス三角不等式により$\\lvert\\iota(S(\\chi))\\rvert_\\ell \\ge 1$を満たす指標$\\chi \\in \\widehat{G}$が存在し、上の$\\le 1$と合わせて$\\lvert\\iota(S(\\chi))\\rvert_\\ell = 1$が必ず見つかる。

これに対して$\\ell \\mid M_G$となると前提が崩れる。位数$3$の巡回群$G = C_3 = \\{1, g, g^2\\}$と素数$\\ell = 3$をとり、係数組$(a(1), a(g), a(g^2)) = (1, -1, 0)$で手計算してみよう。$\\omega := e(1/3)$とおくと$C_3$の$3$つの指標$\\chi_0, \\chi_1, \\chi_2$は$g$をそれぞれ$1, \\omega, \\omega^2$へ送るから、指標和は

$$
\\begin{aligned}
S(\\chi_0) &= 1 - 1 = 0, \\\\
S(\\chi_1) &= 1 - \\omega, \\\\
S(\\chi_2) &= 1 - \\omega^2
\\end{aligned}
$$

になる。多項式$X^2 + X + 1 = (X - \\omega)(X - \\omega^2)$に$X = 1$を代入すると$(1 - \\omega)(1 - \\omega^2) = 3$であり、また$1 + \\omega = -\\omega^2$（$\\lvert\\iota(\\omega^2)\\rvert_3 = 1$）から$1 - \\omega^2 = (1 - \\omega)(1 + \\omega) = -\\omega^2(1 - \\omega)$となる。

したがって$\\lvert\\iota(1 - \\omega)\\rvert_3 = \\lvert\\iota(1 - \\omega^2)\\rvert_3$であり、積が$\\lvert 3\\rvert_3 = \\frac{1}{3}$に等しいため、すべての指標で$\\lvert\\iota(S(\\chi))\\rvert_3 \\le 3^{-1/2} < 1$となって$\\ell$進単元の指標和が消えてしまう（一般の素数位数巡回群$C_\\ell$への拡張は<!--ex:arithmetic-lower-bound#exr-79-2|問題 {n}.2-->[問題 79.2](../exercises/ex79.md#exr-79-2)<!--/ex--> (1)で示す）。もっとも、この$1$変数指標和の議論は「$\\ell \\nmid M_G$なら良い指標が選べる」という動機の小模型にすぎず、実際のヘッケ$L$値比の族を複数の冪$1 \\le j \\le m$にわたって同時に抑える証明そのものではない。

### 正則捻り族と尺度条件の検証

以下では、補助組$P = (q_0, d)$と$\\varepsilon \\in (0, \\frac{1}{100})$を固定し、<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->（<!--ref:admissible-data-scales#def-69-1|定義 {n}.1-->[定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](./ch69-admissible-data-and-scale-parameters.md#prop-69-1)<!--/ref-->）が十分大きな自然数$x$に与える許容データ$D$のもとで議論する。まず[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（\`New/Determinant/Twist/FitTwists.lean\` L112–116, 180–203, 214–231、\`New/Congruences/FitTwistsExist.lean\` L512–521）の定理\`New.exists_isRegularFamily\`により、次の$3$条件を満たす許容捻り（\`MFoldTwist\`）の族である**正則捻り族**（\`IsRegularFamily\`）$(\\xi_\\iota)_{\\iota \\in \\mathcal{I}}$が存在する（存在証明は同資料による；なお原典の\`HasSmallRatios\`は次の条件1と条件2の組を指す）。

1. すべての$(\\ell, \\iota) \\in \\mathcal{I}$に対して$\\ell \\nmid q(\\xi_\\iota)$が成り立つ（各$\\xi_\\iota$は\`MFoldTwist\`ゆえ$q(\\xi_\\iota)$は$MN$と互いに素であり、$\\xi_\\iota$自身が$\\pi_M$を割る素点で分岐することはない）。
2. **分岐対に対する部分$L$値比の高さ評価**（条件1と合わせて\`HasSmallRatios\`）：<!--ref:chain-determinant-hecke-ratios#sec-77-2|第{n}章 §{n}.2-->[第77章 §77.2](./ch77-comparison-lifts-and-hecke-ratios.md#sec-77-2)<!--/ref-->で導入した\`CriticalPair\` $p = (\\nu, z)$（指定された範囲の条件を満たす$\\mathrm{U}(1)$保型指標$\\nu$と整数$z \\ge 1$の組のみからなる）のうち、**捻る前の$\\nu$の剰余指標が$\\pi_M$を割る素点集合$S_M$のちょうどすべての素点で非自明（$S_M$外で自明）であるもの**を**分岐対**（ramified pair）という。任意の分岐対$p = (\\nu, z)$、任意の$1 \\le j \\le m$、およびどちらの符号$s \\in \\{+1, -1\\}$に対しても、$\\eta := \\xi_\\iota^j$（$1 \\le j \\le m$ゆえ$Q(\\eta) = Q(\\xi_\\iota),\\ q(\\eta) = q(\\xi_\\iota)$）に対する部分$L$値の比

   $$
   \\begin{aligned}
   p.\\mathrm{ratio}(\\eta, s)
   &:= \\rho(\\nu, \\eta^s, z) \\\\
   &= \\frac{\\bigl\\lvert L^{S_M \\cup Q(\\xi_\\iota)}\\bigl(z, (\\nu\\eta^s)^{-1}\\bigr)\\bigr\\rvert}{\\bigl\\lvert L^{S_M}(z, \\nu^{-1})\\bigr\\rvert}
   \\end{aligned}
   $$

   （$z = 1$では右極限）の逆数の族$\\bigl(p.\\mathrm{ratio}(\\xi_\\iota^j, s)^{-1}\\bigr)_{\\iota \\in \\mathcal{I}}$が$\\mathrm{HeightLe}(x_1, \\cdot)$を満たす。
3. **各段のリフト射影に対する分母上界**（\`IsDenominatorBound\`）：<!--ref:gram-upper-bound#def-75-1|第{n}章 定義 {n}.1-->[第75章 定義 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#def-75-1)<!--/ref-->の$\\mathcal{E}_0 = f a (\\log b)^3$に対し$B := \\frac{\\mathcal{E}_0}{mk}$とおくとき、各段$1 \\le j \\le m$について実数列$(\\beta_\\ell)_{\\ell \\in \\mathcal{P}} \\subset \\mathbb{R}$が存在し、任意の有限集合$T \\subset \\mathcal{P}$で$\\sum_{\\ell \\in T} \\beta_\\ell \\le B$を満たし、かつ全$(\\ell, \\iota) \\in \\mathcal{I}$で冪$\\xi_\\iota^j$に\`HasDenominatorsLe\`が成り立つ。

   ここで\`HasDenominatorsLe\`は、整な元のうち指定された直交条件を満たすものに対してリフト像への射影の分母を払う条件（\`clearsProjection\`）と、該当する任意の試験形式の組をリフト直線へ射影した内積の$\\ell$進絶対値が$\\exp(\\beta_\\ell)$以下であること（\`mainPair\`）からなる。本書ではこの内部構成には立ち入らず、次節（<!--ref:arithmetic-lower-bound#sec-79-3|§{n}.3-->[§79.3](#sec-79-3)<!--/ref-->）でそこから従う定量的帰結を用いる。

ここで用いる補助データ$D$の定数を整理する。<!--ref:gram-upper-bound#def-75-1|第{n}章 定義 {n}.1-->[第75章 定義 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#def-75-1)<!--/ref-->の記法を引き継ぎ、正整数パラメータ$m, k, r, t$および尺度量$f, a, b, x_1$に対して

$$
\\begin{aligned}
D_* &:= \\frac{h_{\\mathrm{main}}}{mk} \\\\
&= \\sum_{\\tau \\in \\Phi}\\Bigl(s_\\infty\\bigl(\\kappa(\\tau)\\bigr) - s_{\\mathrm{fin}}\\bigl(\\kappa(\\tau), \\tau\\bigr)\\Bigr), \\\\
\\mathcal{E}_0 &:= f a (\\log b)^3, \\\\
\\mathcal{E} &:= \\mathcal{E}_0 \\log b, \\\\
B &:= \\frac{\\mathcal{E}_0}{mk}, \\\\
A &:= f m b (\\log b)^2
\\end{aligned}
$$

とおく。

ここで<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->の選び方に沿って、十分大きい$x$（$x \\to \\infty$、$\\varepsilon$固定）のもとでの尺度不等式を具体的に確かめておこう。<!--ref:admissible-data-scales#prop-69-1|第{n}章 命題 {n}.1-->[第69章 命題 69.1](./ch69-admissible-data-and-scale-parameters.md#prop-69-1)<!--/ref-->より$m \\asymp \\sqrt{x}$（$\\sqrt{x} \\le m < 2\\sqrt{x}$）、$k \\sim r \\asymp x^5$（$x^5 \\le r < 3x^5,\\ t = 5r$）、$\\log b \\in [x^\\varepsilon, x^\\varepsilon + 1]$（$\\log b \\asymp x^\\varepsilon,\\ b > \\exp(x^\\varepsilon)$）、および$x_1 \\le \\exp(x^{\\varepsilon/6})$である。

第$1$に、$2 m^2 t \\ll x^6$、$x_1 \\le \\exp(x^{\\varepsilon/6})$、および$b > \\exp(x^\\varepsilon)$から、$x \\to \\infty$で

$$
\\begin{aligned}
\\frac{2 m^2 t x_1}{b} &\\ll x^6 \\exp(x^{\\varepsilon/6} - x^\\varepsilon) \\to 0, \\\\
\\frac{8x_1^2 + 4/b}{b} &\\le 8\\exp(2x^{\\varepsilon/6} - x^\\varepsilon) + \\frac{4}{b^2} \\to 0
\\end{aligned}
$$

となるため、$2 m^2 t x_1 = o(b)$かつ$8 x_1^2 + \\frac{4}{b} = o(b)$である。また$f \\ge 1,\\ x \\ge 2,\\ \\log b \\ge 5$より$b \\le f x b (\\log b)^4 = \\mathcal{E}$が成り立つ。したがって十分大きい$x$で

$$
\\begin{aligned}
m^2 t x_1 &\\le 2 m^2 t x_1 \\le b \\le \\mathcal{E}, \\\\
8x_1^2 + \\frac{4}{b} &\\le b
\\end{aligned}
$$

が成立する。第$2$に、$(k\\log b)B = k\\log b \\cdot \\frac{\\mathcal{E}_0}{mk} = \\frac{\\mathcal{E}}{m} = \\frac{f x b (\\log b)^4}{m}$で$3A + rB + 10 m x_1 + 6kB$の各項を割ると、$a = xb$より

$$
\\begin{aligned}
\\frac{3A}{\\mathcal{E}/m} &= \\frac{3 m^2}{x (\\log b)^2}, \\\\
\\frac{rB}{(k\\log b)B} &= \\frac{r}{k\\log b}, \\\\
\\frac{10 m x_1}{\\mathcal{E}/m} &= \\frac{10 m^2 x_1}{\\mathcal{E}}, \\\\
\\frac{6kB}{(k\\log b)B} &= \\frac{6}{\\log b}
\\end{aligned}
$$

となる。$m^2 < 4x$、$k \\sim r$、$\\log b \\asymp x^\\varepsilon \\to \\infty$、および$m^2 x_1/\\mathcal{E} \\le 4x\\exp(x^{\\varepsilon/6} - x^\\varepsilon) \\to 0$から$4$項すべてが$o(1)$であるため、十分大きい$x$で

$$
3A + rB + 10 m x_1 + 6kB \\le (k\\log b)B = \\frac{\\mathcal{E}}{m}
$$

が成り立つ。

---

<a id="sec-79-3"></a>
## §79.3 鎖の行列式比の高さ上界$B_v$

::: prereq
### 許容データと主項・誤差尺度 | <!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->・<!--ref:gram-upper-bound#def-75-1|第{n}章 定義 {n}.1-->[第75章 定義 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#def-75-1)<!--/ref-->
十分大きな$x$に対する許容データ$D$、ならびに余体積主項$h_{\\mathrm{main}}$と誤差尺度$\\mathcal{E}_0, \\mathcal{E}$の定義。

### 鎖の行列式比と比較リフト・比較作用素の積公式 | <!--ref:chain-determinant-hecke-ratios#thm-77-2|第{n}章 定理 {n}.2-->[第77章 定理 77.2](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-2)<!--/ref-->・<!--ref:chain-determinant-hecke-ratios#thm-77-3|定理 {n}.3-->[定理 77.3](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-3)<!--/ref-->
$Z(\\xi)/Z(1)$の比較リフト分解公式\`(77.2)\`、および比較リフト行列式$Z_j(\\eta)$と圧縮行列式$D_j(\\eta)$の積公式\`(77.3)\`と逆比\`(77.4)\`。

### 族の対数高さ上界と基本演算規則 | <!--ref:height-product-formula#def-78-1|第{n}章 §{n}.3 定義 {n}.1-->[第78章 §78.3 定義 78.1](./ch78-basis-completion-and-product-formula.md#def-78-1)<!--/ref-->・<!--ref:height-product-formula#lem-78-2|補題 {n}.2-->[補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref-->
$\\mathrm{HeightLe}$の定義と単調性・対数上界からの移行・積と冪・互いに素な正整数の有理数冪の規則。

### 正則捻り族と尺度不等式 | <!--ref:arithmetic-lower-bound#sec-79-2|§{n}.2-->[§79.2](#sec-79-2)<!--/ref-->
正則捻り族$(\\xi_\\iota)_{\\iota \\in \\mathcal{I}}$の$3$条件と、十分大きな$x$での尺度不等式$m^2 t x_1 \\le b$および$3A + rB + 10m x_1 + 6kB \\le \\mathcal{E}/m$。
:::

<!--ref:chain-determinant-hecke-ratios#sec-77-3|第{n}章 §{n}.3-->[第77章 §77.3](./ch77-comparison-lifts-and-hecke-ratios.md#sec-77-3)<!--/ref-->の式\`(77.4)\`が与えた逆比$Z(1)/Z(\\xi_\\iota)$には、$3$種類の比——①圧縮行列式比$D_j(\\xi_\\iota^j)/D_j(1)$（これだけが捻り側分子・無捻り側分母）、②比較定数比の逆数$\\rho_j(\\xi_\\iota^j)^{-1}$、③鎖の$q$冪と交差因子の逆数$q(\\xi_\\iota)^{-e/2}\\prod_{1 \\le i < j \\le m} D_{ij}(\\xi_\\iota)^{-1}$——が現れる。以下では、正則捻り族$(\\xi_\\iota)_{\\iota \\in \\mathcal{I}}$に対して[\`[Ser26]\`](../references/bibliography.md#bib-ser26)から外部入力として受け取るこれら$3$つの比ごとの定量的評価（証明は同資料による）と、それらを束ねて式\`(79.3)\`の$B_v$を導く本書の証明を切り分けよう。

第$1$に、各段$1 \\le j \\le m$の比較作用素の圧縮行列式$D_j(\\eta) > 0$（<!--ref:chain-determinant-hecke-ratios#thm-77-3|第{n}章 定理 {n}.3-->[第77章 定理 77.3](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-3)<!--/ref-->）は、\`New/OneLift/LiftVolumeHeight.lean\`の\`heightLe_liftDeterminant_ratio\`内の局所評価（\`h_arch\`, \`h_padic\`）により、<!--ref:arithmetic-lower-bound#sec-79-2|§{n}.2-->[§79.2](#sec-79-2)<!--/ref-->の条件3の数列$(\\beta_\\ell)$のもとで全$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$および全$(\\ell, \\iota) \\in \\mathcal{I}$に対し

$$
\\begin{aligned}
\\lvert\\sigma(D_j(1))\\rvert &\\le \\exp(3 d_T A), \\\\
\\bigl\\lvert\\iota\\bigl(D_j(\\xi_\\iota^j)\\bigr)\\bigr\\rvert_\\ell &\\le \\exp(d_T r \\beta_\\ell)
\\end{aligned}
$$

が成り立つ。

第$2$に、比較定数比$\\rho_j(\\eta) := \\Gamma_j(\\eta)/\\Gamma_j(1) > 0$（$\\eta = \\xi_\\iota^j$；<!--ref:chain-determinant-hecke-ratios#sec-77-3|第{n}章 §{n}.3-->[第77章 §77.3](./ch77-comparison-lifts-and-hecke-ratios.md#sec-77-3)<!--/ref-->）について、\`New/OneLift/HeckeValues/TwistedValueHeights.lean\`の\`heightLe_inv_heckeValueProd_div\`により、主な$k/2$個と残る$5m$個のヘッケ値比が二乗で寄与することで、族$\\bigl(\\rho_j(\\xi_\\iota^j)^{-1}\\bigr)_{\\iota \\in \\mathcal{I}}$は

$$
\\mathrm{HeightLe}\\bigl(10m x_1 + k(6B - D_*),\\ (\\rho_j(\\xi_\\iota^j)^{-1})_\\iota\\bigr)
$$

を満たす。

第$3$に、<!--ref:chain-determinant-hecke-ratios#thm-77-2|第{n}章 定理 {n}.2-->[第77章 定理 77.2](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-2)<!--/ref-->の鎖の交差因子$D_{ij}(\\xi_\\iota)$（$1 \\le i < j \\le m$）の各因子は、ある分岐対から\`p.lowerPoint\`を用いて引数を$1$から$z \\le t$まで動かして部分$L$値比を掛けた積（同じ数の$t$乗ではなく、最大$t$個の分岐対比の積；[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`IsRamifiedRatio\`）である。組$(i, j)$（$1 \\le i < j \\le m$）は高々$m^2$個であり、$\\ell \\nmid q(\\xi_\\iota)$と合わせると\`HasSmallRatios.heightLe_inv_rpow_mul_prod_quotientRatio\`（\`New/Determinant/Chain/NormOfChain.lean\`）により、族

$$
\\left(q(\\xi_\\iota)^{-e/2}\\prod_{1 \\le i < j \\le m} D_{ij}(\\xi_\\iota)^{-1}\\right)_{\\iota \\in \\mathcal{I}}
$$

は高さ上界$m^2 t x_1$をもつ（さらに<!--ref:arithmetic-lower-bound#sec-79-2|§{n}.2-->[§79.2](#sec-79-2)<!--/ref-->の尺度不等式から$m^2 t x_1 \\le b$が成り立つ）。

以上の評価を前提として、鎖の行列式逆比の高さ上界$B_v$を本書で証明しよう。

<a id="thm-79-2"></a>
> **定理 79.2（鎖の行列式比の高さ上界 $B_v$）**
> 補助組$P = (q_0, d)$と$\\varepsilon \\in (0, \\frac{1}{100})$を固定し、十分大きな自然数$x$に対して<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->が与える許容データ$D$、および正則捻り族$(\\xi_\\iota)_{\\iota \\in \\mathcal{I}}$（存在は[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.exists_isRegularFamily\`による）のもとで、鎖の行列式逆比の族$\\bigl(Z(1)/Z(\\xi_\\iota)\\bigr)_{\\iota \\in \\mathcal{I}}$は
>
> $$
> B_v := d_T(b + \\mathcal{E} - h_{\\mathrm{main}})
> \\tag{79.3}
> $$
>
> について$\\mathrm{HeightLe}\\bigl(B_v, (Z(1)/Z(\\xi_\\iota))_\\iota\\bigr)$を満たす。

**証明.** まず各段$1 \\le j \\le m$と各$\\iota \\in \\mathcal{I}$において、$\\eta := \\xi_\\iota^j$および$\\eta = 1$に<!--ref:chain-determinant-hecke-ratios#thm-77-3|第{n}章 定理 {n}.3-->[第77章 定理 77.3](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-3)<!--/ref-->の式\`(77.3)\`を適用する。$\\rho_j(1) = 1$より

$$
\\begin{aligned}
Z_j(1) D_j(1) &= \\det U^\\circ, \\\\
Z_j(\\xi_\\iota^j) D_j(\\xi_\\iota^j) &= (\\det U^\\circ)\\,\\rho_j(\\xi_\\iota^j)^{d_T}
\\end{aligned}
$$

が得られる。ここで$Z_j(1), Z_j(\\xi_\\iota^j) > 0$（<!--ref:chain-determinant-hecke-ratios#thm-77-2|定理 {n}.2-->[定理 77.2](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-2)<!--/ref--> (1)）、$\\det U^\\circ > 0$、$\\rho_j(\\xi_\\iota^j) > 0$、および$D_j(1), D_j(\\xi_\\iota^j) > 0$であるため、辺々を割って整理すると

$$
\\frac{Z_j(1)}{Z_j(\\xi_\\iota^j)}
= \\frac{D_j(\\xi_\\iota^j)}{D_j(1)}\\cdot\\bigl(\\rho_j(\\xi_\\iota^j)^{-1}\\bigr)^{d_T}
\\tag{79.4}
$$

を得る。

式\`(79.4)\`の右辺第$1$因子に、上の局所評価\`h_arch\`, \`h_padic\`と<!--ref:height-product-formula#lem-78-2|第{n}章 補題 {n}.2-->[第78章 補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref--> (2)を適用しよう。共通の乗数として$H := D_j(1) \\in \\mathbb{C}^\\times$、実数$\\alpha := 3 d_T A$、および$e_\\ell := d_T r \\beta_\\ell \\in \\mathbb{R}$をとると、全$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$で$\\lvert\\sigma(H)\\rvert \\le \\exp(\\alpha)$、かつ全$(\\ell, \\iota) \\in \\mathcal{I}$で

$$
\\left\\lvert\\iota\\!\\left(H\\cdot\\frac{D_j(\\xi_\\iota^j)}{D_j(1)}\\right)\\right\\rvert_\\ell
= \\bigl\\lvert\\iota\\bigl(D_j(\\xi_\\iota^j)\\bigr)\\bigr\\rvert_\\ell
\\le \\exp(d_T r \\beta_\\ell) = \\exp(e_\\ell)
$$

が成り立つ。さらに任意の有限素数集合$T \\subset \\mathcal{P}$について

$$
\\alpha + \\sum_{\\ell \\in T} e_\\ell
= 3 d_T A + d_T r \\sum_{\\ell \\in T} \\beta_\\ell
\\le d_T(3A + rB)
$$

となるため、<!--ref:height-product-formula#lem-78-2|第{n}章 補題 {n}.2-->[第78章 補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref--> (2)により族$\\bigl(D_j(\\xi_\\iota^j)/D_j(1)\\bigr)_{\\iota \\in \\mathcal{I}}$は$\\mathrm{HeightLe}\\bigl(d_T(3A + rB), \\cdot\\bigr)$を満たす。

式\`(79.4)\`の第$2$因子には外部入力\`heightLe_inv_heckeValueProd_div\`の評価を既知として<!--ref:height-product-formula#lem-78-2|第{n}章 補題 {n}.2-->[第78章 補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref--> (3)（$d_T \\in \\mathbb{N}$乗）を適用し、$\\mathrm{HeightLe}\\bigl(d_T(10m x_1 + 6kB - k D_*), \\cdot\\bigr)$を得る。この外部入力$(\\rho_j(\\xi_\\iota^j)^{-1})_\\iota$の証人を$(H_\\rho, \\alpha_\\rho, (h_{\\rho, \\ell}))$と書けば、式\`(79.4)\`の$2$因子（因子$q(\\xi_\\iota)^{-e/2}$を含まない$e = 0$の形）に対して各素点で一組の証人を直接合わせる共通乗数は$H = D_j(1)\\,H_\\rho^{d_T}$になる。なお外部入力である$\\rho^{-1}$側の高さ上界を既知としたうえで、さらに因子$q(\\xi_\\iota)^{-e/2}$を合わせた一般形の複合証人を定義から書き下す発展的な計算は<!--ex:arithmetic-lower-bound#exr-79-2|問題 {n}.2-->[問題 79.2](../exercises/ex79.md#exr-79-2)<!--/ex--> (2)で行う。再び<!--ref:height-product-formula#lem-78-2|第{n}章 補題 {n}.2-->[第78章 補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref--> (3)で両者の積をとり、<!--ref:arithmetic-lower-bound#sec-79-2|§{n}.2-->[§79.2](#sec-79-2)<!--/ref-->で証明した尺度不等式$3A + rB + 10m x_1 + 6kB \\le (k \\log b)B = \\frac{\\mathcal{E}}{m}$と<!--ref:height-product-formula#lem-78-2|第{n}章 補題 {n}.2-->[第78章 補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref--> (1)を用いれば、すべての$1 \\le j \\le m$について

$$
\\mathrm{HeightLe}\\!\\left(d_T\\left(\\frac{\\mathcal{E}}{m} - k D_*\\right),\\ \\left(\\frac{Z_j(1)}{Z_j(\\xi_\\iota^j)}\\right)_\\iota\\right)
$$

が成り立つ。

次に<!--ref:chain-determinant-hecke-ratios#thm-77-2|第{n}章 定理 {n}.2-->[第77章 定理 77.2](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-2)<!--/ref-->の式\`(77.2)\`（<!--ref:chain-determinant-hecke-ratios#sec-77-3|第{n}章 §{n}.3-->[第77章 §77.3](./ch77-comparison-lifts-and-hecke-ratios.md#sec-77-3)<!--/ref-->の式\`(77.4)\`と同等）の逆比をとると、すべての$\\iota \\in \\mathcal{I}$に対して

$$
\\begin{aligned}
\\frac{Z(1)}{Z(\\xi_\\iota)}
&= \\left(q(\\xi_\\iota)^{-e/2}\\prod_{1 \\le i < j \\le m} D_{ij}(\\xi_\\iota)^{-1}\\right)^{d_T} \\\\
&\\qquad \\cdot \\prod_{j=1}^m \\frac{Z_j(1)}{Z_j(\\xi_\\iota^j)}
\\end{aligned}
\\tag{79.5}
$$

を得る（ここで$e \\in \\mathbb{Z}$は鎖の比に現れる整数指数であり、$q(\\xi_\\iota) \\in \\mathbb{N}$は$\\ell \\nmid q(\\xi_\\iota)$を満たす）。

式\`(79.5)\`の先頭の括弧内の族は\`HasSmallRatios.heightLe_inv_rpow_mul_prod_quotientRatio\`より高さ上界$m^2 t x_1$をもち（なお$q(\\xi_\\iota)^{-e/2}$単独の族は<!--ref:height-product-formula#lem-78-2|第{n}章 補題 {n}.2-->[第78章 補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref--> (5)から$\\mathrm{HeightLe}(0, \\cdot)$を満たす）、尺度条件$m^2 t x_1 \\le b$と<!--ref:height-product-formula#lem-78-2|第{n}章 補題 {n}.2-->[第78章 補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref--> (1), (3)（$d_T$乗）により、先頭因子全体は$\\mathrm{HeightLe}(d_T b, \\cdot)$をもつ。

最後に式\`(79.5)\`の後ろの$m$個の積に<!--ref:height-product-formula#lem-78-2|第{n}章 補題 {n}.2-->[第78章 補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref--> (3)を適用すると、高さ上界の和は

$$
\\begin{aligned}
\\sum_{j=1}^m d_T\\left(\\frac{\\mathcal{E}}{m} - k D_*\\right)
&= d_T(\\mathcal{E} - m k D_*) \\\\
&= d_T(\\mathcal{E} - h_{\\mathrm{main}})
\\end{aligned}
$$

となり、先頭の$d_T b$と足し合わせて式\`(79.3)\`の$B_v = d_T(b + \\mathcal{E} - h_{\\mathrm{main}})$を得る。$\\blacksquare$

---

<a id="sec-79-4"></a>
## §79.4 補助形式の張る空間と定理Cの結合

::: prereq
### 許容データの尺度選択と存在 | <!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->
固定した$(P, \\varepsilon)$に対する十分大きな$x$での許容データ$D$の存在と尺度条件。

### 独立列の個数下界と解析的上界 | <!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->
定理A+Bが与える一次独立列の本数条件$(1 - 4/b^2)d_T \\le n \\le d_T$と、その像の余体積および指数の解析的上界。

### 族の高さの演算規則 | <!--ref:height-product-formula#lem-78-2|第{n}章 §{n}.3 補題 {n}.2-->[第78章 §78.3 補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref-->
$\\mathrm{HeightLe}$の単調性と積・冪の演算規則。

### 同時整化と補充列からの抽象下界不等式 | <!--ref:arithmetic-lower-bound#thm-79-1|§{n}.1 定理 {n}.1-->[§79.1 定理 79.1](#thm-79-1)<!--/ref-->
補充列の整性・ノルム上界およびスカラー・鎖の比の高さ上界から従う不等式$0 \\le c + 2\\delta + n'(B_s + B_d) + B_v$。

### 正則捻り族・尺度不等式と鎖の行列式比の高さ | <!--ref:arithmetic-lower-bound#sec-79-2|§{n}.2-->[§79.2](#sec-79-2)<!--/ref-->・<!--ref:arithmetic-lower-bound#thm-79-2|§{n}.3 定理 {n}.2-->[§79.3 定理 79.2](#thm-79-2)<!--/ref-->
正則捻り族$(\\xi_\\iota)_{\\iota \\in \\mathcal{I}}$の性質、十分大きな$x$での尺度不等式、および鎖の行列式逆比の高さ上界$B_v = d_T(b + \\mathcal{E} - h_{\\mathrm{main}})$。
:::

既に証明した定理 79.1を適用して定理Cを得るには、仮定に残していた**補充列$z_1, \\dots, z_{n'}$の存在**と、スカラー族$\\bigl(\\lvert\\gamma(\\xi_\\iota)\\rvert^{-2}\\bigr)_{\\iota \\in \\mathcal{I}}$の高さ上界$B_d$を確定させる必要がある。

### 補助形式による生成と補充スカラーの高さ

ここで補助データ$D$に対する[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（\`New/Determinant/Twist/LongForms.lean\`）の空間生成定理\`exists_span_isAuxiliaryForm_eq_top\`を証明せず用いる。同定理は、共通のスカラー族$\\gamma(\\xi) \\in \\mathbb{C}^\\times$（とくに$\\gamma(1) = 1$）が存在して、次の$2$条件を満たす**補助形式**（auxiliary form）$z \\in \\mathcal{H}_0$の全体$\\mathcal{A}_{\\mathrm{aux}} \\subseteq \\mathcal{H}_0$が標的空間$\\mathcal{H}_0$全体を線形に張る、すなわち$\\operatorname{Span}_{\\mathbb{C}}(\\mathcal{A}_{\\mathrm{aux}}) = \\mathcal{H}_0$が成り立つことを保証している。

1. すべての$(\\ell, \\iota) \\in \\mathcal{I}$および$\\ell \\nmid q(\\xi)$を満たすすべての許容捻り$\\xi$に対して、$\\gamma(\\xi)\\Theta_\\xi z$は$\\iota$-整である。
2. $B_s := 2 x_1^2 b^2$とおくとき、すべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に対して$\\lVert\\Theta_1 z\\rVert_\\sigma^2 \\le \\exp(B_s)$が成り立つ。

さらにこのスカラー因子$\\gamma(\\xi)$の絶対値は、前節の鎖の指数$e$とは別の整数$e' \\in \\mathbb{Z}$と補充用の折り返し比因子$\\mathrm{turnRatio}(i, j, \\xi)$（$0 \\le i, j < m$；鎖の因子$D_{ij}(\\xi)$と同じとは限らない）を用いて

$$
\\lvert\\gamma(\\xi)\\rvert = q(\\xi)^{e'/2}\\prod_{0 \\le i, j < m} \\mathrm{turnRatio}(i, j, \\xi)
$$

と表される。各$\\mathrm{turnRatio}(i, j, \\xi)$も分岐対から\`p.lowerPoint\`で$1$からある$z \\le t$まで引数を動かした最大$t$個の部分$L$値比の積（\`IsRamifiedRatio\`）であり、組$(i, j)$は$m^2$個である。

そこで<!--ref:arithmetic-lower-bound#sec-79-2|§{n}.2-->[§79.2](#sec-79-2)<!--/ref-->でとった**同じ正則捻り族$(\\xi_\\iota)_{\\iota \\in \\mathcal{I}}$**がもつ\`HasSmallRatios\`の性質に[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の宣言\`HasSmallRatios.heightLe_inv_rpow_mul_prod_turnRatio\`を適用すると、まず$\\lvert\\gamma(\\xi_\\iota)\\rvert^{-1}$の族が$\\mathrm{HeightLe}(m^2 t x_1, \\cdot)$を満たす。続いて<!--ref:height-product-formula#lem-78-2|第{n}章 補題 {n}.2-->[第78章 補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref--> (3)のべき乗則を二乗（べき指数$2$；許容データの尺度$k$とは別）に適用すれば上界が$2$倍になり、族$\\bigl(\\lvert\\gamma(\\xi_\\iota)\\rvert^{-2}\\bigr)_{\\iota \\in \\mathcal{I}}$は$\\mathrm{HeightLe}(2 m^2 t x_1, \\cdot)$を満たす。<!--ref:arithmetic-lower-bound#sec-79-2|§{n}.2-->[§79.2](#sec-79-2)<!--/ref-->で確かめた尺度不等式$2 m^2 t x_1 \\le b$と<!--ref:height-product-formula#lem-78-2|第{n}章 補題 {n}.2-->[第78章 補題 78.2](./ch78-basis-completion-and-product-formula.md#lem-78-2)<!--/ref--> (1)により、同じ捻り族$(\\xi_\\iota)_{\\iota \\in \\mathcal{I}}$を保ったまま$B_d := b$ととれる。

ここで$B_s = 2 x_1^2 b^2$という単体の上界には$b^2$という大きな因子が含まれるにもかかわらず、補充の総費用$n'(B_s + B_d)$が$d_T$で割ると$b$以下（全体で$d_T b$以下）に収まるのは、欠けた本数の少なさが一本当たりの長さを打ち消す<!--mn:mn-79-3-->からである。

::: margin mn-79-3 | 補充列の総コストの相殺 | 欠けた本数の少なさが一本当たりの長さを打ち消す
定理A+Bにより一次独立列の本数$n$は$(1 - 4/b^2)d_T$以上確保されているため、補う本数は$n' = d_T - n \\le \\frac{4}{b^2}d_T$にとどまります。この因子$4/b^2$が$B_s = 2x_1^2 b^2$の$b^2$と約分し、$B_d = b$と合わせた総費用$n'(B_s + B_d)$を$d_T$で割った量は$8x_1^2 + 4/b$以下であり、したがって$b$以下に下がります。
:::

### 定理Cの結合

ここまで外部入力として[\`[Ser26]\`](../references/bibliography.md#bib-ser26)から受け取った宣言——<!--ref:arithmetic-lower-bound#sec-79-1|§{n}.1-->[§79.1](#sec-79-1)<!--/ref-->の終点内積の局所整性\`targetLattice\`、<!--ref:arithmetic-lower-bound#sec-79-2|§{n}.2-->[§79.2](#sec-79-2)<!--/ref-->〜<!--ref:arithmetic-lower-bound#sec-79-3|§{n}.3-->[§79.3](#sec-79-3)<!--/ref-->の正則捻り族の存在\`exists_isRegularFamily\`と$3$種の比の高さ・局所評価、および本節の補助形式生成定理\`exists_span_isAuxiliaryForm_eq_top\`と折り返し比評価\`heightLe_inv_rpow_mul_prod_turnRatio\`——のもとで、本書で証明した定理 79.1・定理 79.2と$n' \\le \\frac{4}{b^2}d_T$による相殺を組み合わせ、同資料の\`New.Data.integral_forms_long\`（[\`[Rub26]\`](../references/bibliography.md#bib-rub26) §14の定理C）を導こう。

<a id="thm-79-3"></a>
> **定理 79.3（グラム行列式の算術的下界・定理C）**
> 補助組$P = (q_0, d)$と$\\varepsilon \\in (0, \\frac{1}{100})$を固定し、十分大きな自然数$x$に対して<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->が与える許容データ$D$のもとで、標的空間$\\mathcal{H}_0$（次元$d_T = \\dim_{\\mathbb{C}} \\mathcal{H}_0 > 0$）の一次独立な$n$本の組$y = (y_1, \\dots, y_n)$と実数$c, \\delta \\in \\mathbb{R}$が、
>
> $$
> \\left(1 - \\frac{4}{b^2}\\right)d_T \\le n \\le d_T
> $$
>
> ならびに$\\mathrm{CovolumeLe}(y, c)$および$\\mathrm{IndexLe}(y, \\delta)$を満たすならば、
>
> $$
> d_T(h_{\\mathrm{main}} - 3\\mathcal{E}) \\le c + 2\\delta
> \\tag{79.6}
> $$
>
> が成り立つ。

**証明.** まず$y = (y_1, \\dots, y_n)$を補う補助形式の組$z = (z_1, \\dots, z_{n'})$（$n' := d_T - n$）を構成する。$V_0 := \\operatorname{Span}_{\\mathbb{C}}(y_1, \\dots, y_n)$とおき、$\\dim_{\\mathbb{C}} V_k < d_T$である間は$\\operatorname{Span}_{\\mathbb{C}}(\\mathcal{A}_{\\mathrm{aux}}) = \\mathcal{H}_0$より$\\mathcal{A}_{\\mathrm{aux}} \\not\\subseteq V_k$となるため、$z_{k+1} \\in \\mathcal{A}_{\\mathrm{aux}} \\setminus V_k$を$1$本選んで$V_{k+1} := V_k \\oplus \\mathbb{C} z_{k+1}$とおく操作を$k = 0, \\dots, n' - 1$まで繰り返す（$n' = 0$なら操作は空である）。こうして$w = (y, z)$は$\\mathcal{H}_0$の基底をなし、すべての$z_k$が上記の局所整性と無限素点ノルム上界$B_s = 2 x_1^2 b^2$を満たす。

次に正則捻り族$(\\xi_\\iota)_{\\iota \\in \\mathcal{I}}$（<!--ref:arithmetic-lower-bound#sec-79-2|§{n}.2-->[§79.2](#sec-79-2)<!--/ref-->）、補助形式用の共通スカラー$\\gamma(\\xi)$と$B_d = b$、ならびに定理 79.2が与える$B_v = d_T(b + \\mathcal{E} - h_{\\mathrm{main}})$をとると、定理 79.1の仮定がすべて満たされる。したがって式\`(79.1)\`から

$$
0 \\le c + 2\\delta + n'(2x_1^2 b^2 + b) + d_T(b + \\mathcal{E} - h_{\\mathrm{main}})
$$

が成立する。

ここで仮定$\\bigl(1 - \\frac{4}{b^2}\\bigr)d_T \\le n \\le d_T$より$0 \\le n' = d_T - n \\le \\frac{4}{b^2}d_T$であり、$2x_1^2 b^2 + b > 0$を掛けて

$$
\\begin{aligned}
n'(2x_1^2 b^2 + b)
&\\le \\frac{4}{b^2}\\,d_T\\,(2x_1^2 b^2 + b) \\\\
&= d_T\\!\\left(8x_1^2 + \\frac{4}{b}\\right)
\\end{aligned}
$$

を得る。<!--ref:arithmetic-lower-bound#sec-79-2|§{n}.2-->[§79.2](#sec-79-2)<!--/ref-->で確かめた尺度不等式$8x_1^2 + \\frac{4}{b} \\le b \\le \\mathcal{E}$より、$n'(B_s + B_d) \\le d_T b \\le d_T\\mathcal{E}$および$B_v = d_T(b + \\mathcal{E} - h_{\\mathrm{main}}) \\le d_T(2\\mathcal{E} - h_{\\mathrm{main}})$となる。これらを上の不等式へ代入すれば

$$
0 \\le c + 2\\delta + d_T(3\\mathcal{E} - h_{\\mathrm{main}})
$$

となり、$d_T(h_{\\mathrm{main}} - 3\\mathcal{E})$を左辺へ移項して式\`(79.6)\`を得る。$\\blacksquare$

### 章冒頭の問いへの答えと次章への合流

たとえば$d_T = b^2$の規模で独立列が$n = b^2 - 4$本取れていれば、欠けた$n' = 4$本に$1$本あたり二乗ノルムの対数上界$B_s = 2x_1^2 b^2$を割り当てても、その合計上界は$8x_1^2 b^2 = 8x_1^2 d_T$にとどまり、$1$本ごとの大きな因子$b^2$が消えて$d_T b \\le d_T\\mathcal{E}$へ吸収される。

こうして、本章冒頭の問いおよび<!--ch:height-product-formula-->[第78章](./ch78-basis-completion-and-product-formula.md)<!--/ch-->冒頭から引き継いだ$2$つの問いにすべて答えが出た。第$1$に、$n$本の同じ列$y$を補助形式の生成集合から補った$n' = d_T - n$本で延長して基底$w = (y, z)$を組むことで式\`(78.1)\`により空間全体の行列式比$Z(1)/Z(\\xi)$と結び、さらに$n' \\le \\frac{4}{b^2}d_T$という不足本数の上界によって補充コストの$b^2$が相殺されて誤差項$3 d_T \\mathcal{E}$の中に吸収された。

第$2$に、素数側で得た高い可除性（$\\ell$進絶対値の上界）と無限素点での共役一様上界が、数体の積公式を土台とする<!--ref:height-product-formula#thm-78-1|第{n}章 定理 {n}.1-->[第78章 定理 78.1](./ch78-basis-completion-and-product-formula.md#thm-78-1)<!--/ref-->の結合不等式によって向きを反転し、$c + 2\\delta$に対する算術的下界$d_T(h_{\\mathrm{main}} - 3\\mathcal{E}) \\le c + 2\\delta$を生み出したのである。

::: tip ここを覚えておこう（後の章への伏線）：解析的上界と算術的下界の合流
<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->（定理A+B）は、$(1 - 4/b^2)d_T \\le n \\le d_T$を満たす整数$n$と、$c = n(h_{\\mathrm{main}} - mR + \\mathcal{E})$および$\\delta = 10 d_T \\log(1 + 2b^2)\\mathcal{E}_0$の解析的上界を満たす**一次独立列$y = (y_1, \\dots, y_n)$の存在**を与えていました（同じ本数条件を満たす任意の列について成り立つという主張ではありません）。次章（<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->）では、この存在が保証された組$(y, c, \\delta)$に本章の定理 79.3（定理C）の下界式\`(79.6)\`を適用します。ここで$n < d_T$の場合には主項$n h_{\\mathrm{main}}$と$d_T h_{\\mathrm{main}}$がすべて相殺されるわけではなく、差$(n - d_T)h_{\\mathrm{main}}$が残ります。$n \\le d_T$のもとでこの残余項$(n - d_T)h_{\\mathrm{main}}$の符号を確かめて抑えることが、合計残差$R$に対する主要不等式$(\\star)$を導き、ディリクレ$L$関数のGRHおよびリーマン予想へ結びつける次章の鍵になります。
:::

---

<a id="sec-79-5"></a>
## §79.5 演習問題

---

<a id="col-79-01"></a>
::: info 章末余白コラム：共役埋め込みで整化が変わるとき、変わらないとき——ガウス整数環で有理素数$5$と$3$を比べる
本編<!--ref:arithmetic-lower-bound#sec-79-1|§{n}.1-->[§79.1](#sec-79-1)<!--/ref-->の<!--ref:arithmetic-lower-bound#thm-79-1|定理 {n}.1-->[定理 79.1](#thm-79-1)<!--/ref-->では、第$2$変数を$\\iota$で整にする行結合$u$と第$1$変数を$\\iota'(\\cdot) := \\iota(\\overline{\\cdot})$で整にする行結合$u'$の双方で割るため、同時整化の費用が$\\delta$の$2$倍の$2\\delta$（各素数で$\\ell^{2e_\\ell}$）になった。ではこの係数$2$はどの素数でも限界まで使われているのか、それとも片方しか分母が出ないこともあるのかを、標準エルミート内積$\\langle x, y\\rangle := \\overline{x_1}y_1 + \\overline{x_2}y_2$をもつ$\\mathbb{C}^2$上の$1$本のベクトル（$n = 1$、基準格子は$\\mathcal{O}_\\iota^2$）で手計算して比べてみよう。

#### 1. 分解素数 $\\ell = 5$ で片側だけ分母が出る非対称な例

まず$\\mathbb{Q}(i)$で分解する素数$\\ell = 5$とベクトル$y_1 := \\bigl(\\frac{1}{2 + i},\\ 0\\bigr)^{\\mathsf{T}}$をとる。そのグラム行列式は

$$
G(y_1) = \\frac{1}{2 - i}\\cdot\\frac{1}{2 + i} = \\frac{1}{5}
$$

であり、$5$進絶対値は$\\lvert\\iota(G(y_1))\\rvert_5 = 5^1$と$5$の**$1$乗**しか分母に出ない。なぜ$2$乗にならないのだろうか。<!--ref:arithmetic-lower-bound#sec-79-1|§{n}.1-->[§79.1](#sec-79-1)<!--/ref-->で確かめた通り、$\\iota \\mid 5$は$2 + i$と$2 - i$のうち一方だけを絶対値$\\frac{1}{5}$の非単元へ送り、他方を絶対値$1$の単元へ送る。$\\lvert\\iota(2 + i)\\rvert_5 = \\frac{1}{5},\\ \\lvert\\iota(2 - i)\\rvert_5 = 1$となる$\\iota$を選ぶと、

$$
\\begin{aligned}
\\left\\lvert\\iota\\!\\left(\\frac{1}{2 + i}\\right)\\right\\rvert_5 &= 5 > 1, \\\\
\\left\\lvert\\iota'\\!\\left(\\frac{1}{2 + i}\\right)\\right\\rvert_5 &= \\left\\lvert\\iota\\!\\left(\\frac{1}{2 - i}\\right)\\right\\rvert_5 = 1
\\end{aligned}
$$

となる。したがって第$2$変数側には整化因子$u = (2 + i)$（$\\lvert\\iota(u)\\rvert_5 = 5^{-1}$）が要る一方、共役合成$\\iota'$側では$y_1$が**最初から$\\iota'$-整**であり、$u' = (1)$（$\\lvert\\iota'(u')\\rvert_5 = 1$）で済む（混合内積$M = \\langle y_1, (2 + i)y_1\\rangle = \\frac{1}{2 - i}$は$\\lvert\\iota(M)\\rvert_5 = 1$となり、$\\lvert\\iota'(u')\\rvert_5\\lvert\\iota(u)\\rvert_5 = 5^{-1}$で割ればちょうど$5^1$が復元される）。ただし<!--ref:covolume-simultaneous-index#def-74-3|第{n}章 定義 {n}.3-->[第74章 定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->の$\\mathrm{IndexLe}$は素数$5$の上の全埋め込み（$\\iota$も$\\iota'$も含む）を単一の指数$e_5 \\ge 1$で一様に抑えるため、最小の$e_5 = 1$をとった一様評価では$5^{2e_5} = 5^2 > 5^1$と$1$乗分の余裕が生じる。

#### 2. 不活性素数 $\\ell = 3$ で等号 $2e_3$ に達する対称な例

これに対し、有理数座標のベクトル$y_2 := \\bigl(\\frac{1}{3},\\ 0\\bigr)^{\\mathsf{T}}$を$\\ell = 3$で見ると、グラム行列式は$G(y_2) = \\frac{1}{9}$で$\\lvert\\iota(G(y_2))\\rvert_3 = 3^2$となる。有理数は複素共役で動かず$\\iota'(\\frac{1}{3}) = \\iota(\\frac{1}{3})$であるため、$\\iota$でも$\\iota'$でも$\\bigl\\lvert\\iota\\bigl(\\frac{1}{3}\\bigr)\\bigr\\rvert_3 = \\bigl\\lvert\\iota'\\bigl(\\frac{1}{3}\\bigr)\\bigr\\rvert_3 = 3$から双方に$\\lvert\\iota(u)\\rvert_3, \\lvert\\iota'(u')\\rvert_3 \\le 3^{-1}$（最小指数$e_3 = 1$）が不可欠になり、達成例の$1$つである$u = u' = (3)$をとれば$3^{2e_3} = 3^2 = \\lvert\\iota(G(y_2))\\rvert_3$と**等号が成立**する（<!--ex:height-product-formula#exr-78-1|第{n}章 問題 {n}.1-->[第78章 問題 78.1](../exercises/ex78.md#exr-78-1)<!--/ex--> (2)の$\\ell = 2, 3$でも同様である）。

もっとも、$\\mathbb{C}^2$上の$1$列の小模型で局所評価の等号を見ただけでは、実際の標的空間$\\mathcal{H}_0$における定理 79.3（定理C）の式\`(79.6)\`で$2\\delta$の係数$2$が最良であるとまでは言えない。この定式化における最良性は、有理スケーリングで直接証明できる。十分大きな$x$と許容データ$D$を固定し、<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->により定理 79.3の仮定を満たす$n \\ge 1$の組$(y, c, \\delta)$を$1$つとる。任意の正整数$h \\in \\mathbb{N}$に対し$y' := 3^{-h}y = (3^{-h}y_1, \\dots, 3^{-h}y_n)$も一次独立である。各$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$は有理倍率$3^{-h}$を固定するため、無捻り像について$\\det G_\\sigma(y') = 3^{-2nh}\\det G_\\sigma(y)$が成り立ち、$c' := c - 2nh\\log 3$が$\\mathrm{CovolumeLe}(y', c')$を満たす。一方、$y_k = 3^h y'_k$に<!--ex:covolume-simultaneous-index#exr-74-2|第{n}章 問題 {n}.2-->[第74章 問題 74.2](../exercises/ex74.md#exr-74-2)<!--/ex--> (2)を$A = 3^h I_n$（$\\lvert\\det A\\rvert = 3^{nh}$）で適用すれば（直接には$y$の各行結合行列$u$を$3^h u$に置き換え、$e_3$に$nh$を加えれば）、$\\delta' := \\delta + nh\\log 3$が$\\mathrm{IndexLe}(y', \\delta')$を満たす。もし固定した$D$のもとで定理 79.3の仮定を満たす全許容組について係数$\\lambda < 2$で$d_T(h_{\\mathrm{main}} - 3\\mathcal{E}) \\le c + \\lambda\\delta$が成り立てば、組$(y', c', \\delta')$に対する右辺

$$
c' + \\lambda\\delta' = c + \\lambda\\delta - (2 - \\lambda)nh\\log 3
$$

は$2 - \\lambda > 0,\\ n \\ge 1,\\ \\log 3 > 0$より十分大きな$h \\in \\mathbb{N}$で固定左辺$d_T(h_{\\mathrm{main}} - 3\\mathcal{E})$より小さくなり矛盾する。これが全許容組に対する定理 79.3（定理C）の定式化での最良性である。
:::
`,$=`# 第<!--chnum:arithmetic-lower-bound-->79<!--/chnum-->章 演習問題

<a id="exr-79-1"></a>
### 問題 79.1（証明｜★★★）
<!--ref:arithmetic-lower-bound#sec-79-1|第{n}章 §{n}.1-->[第79章 §79.1](../chapters/ch79-rallis-inner-product-and-lower-bound.md#sec-79-1)<!--/ref-->（<!--ref:arithmetic-lower-bound#thm-79-1|定理 {n}.1-->[定理 79.1](../chapters/ch79-rallis-inner-product-and-lower-bound.md#thm-79-1)<!--/ref-->）で示した$1$本ずつの直交射影評価およびブロック対角整化を、それぞれ一般のブロック行列へ拡張する次の$2$問を証明せよ。

1. **フィッシャーの不等式と等号条件**：第$1$変数共役線形・第$2$変数線形の複素内積空間$V$において、一次独立な組$x = (x_1, \\dots, x_n)$と任意の組$z = (z_1, \\dots, z_{n'})$（$n, n' \\ge 1$）をとる。$G_x := \\operatorname{Gram}(x) \\in M_n(\\mathbb{C})$、$B := \\bigl(\\langle x_i, z_k\\rangle\\bigr)_{1 \\le i \\le n, 1 \\le k \\le n'} \\in M_{n, n'}(\\mathbb{C})$とおくとき、直交射影係数行列$C := G_x^{-1} B$を用いて$p_k := \\sum_{j=1}^n C_{jk} x_j$、$z_k^\\perp := z_k - p_k$と定め、ブロック分解とエルミート正定値行列の対角化により

   $$
   \\begin{aligned}
   \\det\\operatorname{Gram}(x, z)
   &= \\det\\operatorname{Gram}(x)\\,\\det\\operatorname{Gram}(z^\\perp) \\\\
   &\\le \\det\\operatorname{Gram}(x)\\,\\det\\operatorname{Gram}(z)
   \\end{aligned}
   $$

   を証明せよ。さらに$\\det\\operatorname{Gram}(x, z) > 0$のとき等号が成り立つための必要十分条件が「すべての$1 \\le i \\le n,\\ 1 \\le k \\le n'$について$\\langle x_i, z_k\\rangle = 0$」であることを示せ。
2. **ブロック下三角型の整化**：定理 79.1の仮定(1)を緩め、「各$(\\ell, \\iota) \\in \\mathcal{I}$と$\\ell \\nmid q(\\xi)$なる各許容捻り$\\xi$に対し、ある行列$R_{\\iota, \\xi} \\in M_{n', n}(\\mathbb{C})$が存在して、$\\gamma(\\xi)\\Theta_\\xi z_k + \\sum_{b=1}^n (R_{\\iota, \\xi})_{kb}\\,\\Theta_\\xi y_b$（$1 \\le k \\le n'$）が$\\iota$-整である」と仮定する（$u, u'$の整化行列自体は定理 79.1と同じ$y$のみの行列とする）。ブロック下三角行列$v := \\begin{pmatrix} u & 0 \\\\ R_{\\iota, \\xi} & \\gamma(\\xi) I_{n'} \\end{pmatrix}$および$v' := \\begin{pmatrix} u' & 0 \\\\ R_{\\iota', \\xi} & \\gamma(\\xi) I_{n'} \\end{pmatrix}$を用いることで、依然として族$\\bigl(\\lvert\\gamma(\\xi_\\iota)\\rvert^{2n'} G(\\xi_\\iota)\\bigr)_{\\iota \\in \\mathcal{I}}$が$\\mathrm{HeightLe}(2\\delta, \\cdot)$を満たし、結論の式\`(79.1)\`が成り立つことを証明せよ。

::: details ヒント
1. ブロック三角行列を両側から掛ける合同変換で$x$の張る部分空間への直交射影成分を分離し、$\\det\\operatorname{Gram}(z^\\perp) > 0$のときは正定値エルミート行列$A := \\operatorname{Gram}(z^\\perp)$の逆平方根を用いた合同変換$A^{-1/2} H A^{-1/2}$（$H := \\operatorname{Gram}(p)$）によって、半正定値エルミート行列の固有値評価へ帰着します。
2. ブロック下三角行列の行列式が対角ブロックの行列式の積に等しいことを確認し、第$1$変数側の$\\iota' = \\iota \\circ \\text{conj}$と第$2$変数側の$\\iota$を別々の行結合で整化して標的格子の内積整性を適用します。
:::

::: details 解答
1. **直交射影分解と行列式分解**：$x = (x_1, \\dots, x_n)$が一次独立ゆえ$G_x = \\operatorname{Gram}(x)$は正定値エルミート行列であり可逆である。$C := G_x^{-1} B$と定めると$G_x C = B$、すなわちすべての$1 \\le i \\le n,\\ 1 \\le k \\le n'$に対して

   $$
   \\langle x_i, z_k^\\perp\\rangle
   = \\langle x_i, z_k\\rangle - \\sum_{j=1}^n (G_x)_{ij} C_{jk}
   = B_{ik} - (G_x C)_{ik} = 0
   $$

   が成り立つ。よって$z_k^\\perp \\perp p_l$（すべての$k, l$）であり、$z_k = p_k + z_k^\\perp$より$\\operatorname{Gram}(z) = \\operatorname{Gram}(p) + \\operatorname{Gram}(z^\\perp)$、かつ$\\operatorname{Gram}(p) = C^* G_x C$である。

   またブロック行列$\\operatorname{Gram}(x, z) = \\begin{pmatrix} G_x & B \\\\ B^* & G_z \\end{pmatrix}$（$G_z := \\operatorname{Gram}(z)$）に両側から三角ブロック行列を掛けると、$B - G_x C = 0$および$B^* - C^* G_x = (B - G_x C)^* = 0$より

   $$
   \\begin{aligned}
   &\\begin{pmatrix} I_n & 0 \\\\ -C^* & I_{n'} \\end{pmatrix}
   \\begin{pmatrix} G_x & B \\\\ B^* & G_z \\end{pmatrix}
   \\begin{pmatrix} I_n & -C \\\\ 0 & I_{n'} \\end{pmatrix} \\\\
   &\\qquad = \\begin{pmatrix} G_x & 0 \\\\ 0 & G_z - C^* G_x C \\end{pmatrix} \\\\
   &\\qquad = \\begin{pmatrix} G_x & 0 \\\\ 0 & \\operatorname{Gram}(z^\\perp) \\end{pmatrix}
   \\end{aligned}
   $$

   となる。左右に掛けた行列の行列式がいずれも$1$であるため、

   $$
   \\det\\operatorname{Gram}(x, z) = \\det\\operatorname{Gram}(x)\\,\\det\\operatorname{Gram}(z^\\perp)
   $$

   が成り立つ。

   **不等式と等号条件**：$A := \\operatorname{Gram}(z^\\perp)$、$H := \\operatorname{Gram}(p) = C^* G_x C$とおく。$\\det A = 0$のときは$\\operatorname{Gram}(z)$が半正定値（ユニタリ対角化で固有値がすべて非負）ゆえ$\\det\\operatorname{Gram}(z) \\ge 0 = \\det A$が直ちに成り立つ。

   $\\det A > 0$（したがって$\\det\\operatorname{Gram}(x, z) > 0$）の場合を考える。正定値エルミート行列$A$はユニタリ行列$U$により$U^* A U = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_{n'})$（全$\\lambda_k > 0$）と対角化できるため、$A^{1/2} := U\\operatorname{diag}(\\sqrt{\\lambda_1}, \\dots, \\sqrt{\\lambda_{n'}})U^*$およびその逆行列$A^{-1/2}$も正定値エルミート行列となる。このとき$S := A^{-1/2} H A^{-1/2}$はエルミートであり、任意の$\\mathbf{v} \\in \\mathbb{C}^{n'}$に対して$\\mathbf{v}^* S \\mathbf{v} = (A^{-1/2}\\mathbf{v})^* H (A^{-1/2}\\mathbf{v}) \\ge 0$（$H = \\operatorname{Gram}(p)$が半正定値なため）を満たす。

   $S$をユニタリ対角化して得る固有値$\\mu_1, \\dots, \\mu_{n'}$はすべて$\\mu_k \\ge 0$であり、

   $$
   \\begin{aligned}
   \\det\\operatorname{Gram}(z)
   &= \\det(A + H) \\\\
   &= \\det(A^{1/2})\\det(I_{n'} + S)\\det(A^{1/2}) \\\\
   &= \\det(A)\\prod_{k=1}^{n'}(1 + \\mu_k) \\\\
   &\\ge \\det(A)
   \\end{aligned}
   $$

   を得る。等号$\\det\\operatorname{Gram}(z) = \\det A$が成り立つのは、すべての$k$で$\\mu_k = 0$すなわち$S = 0$のときかつそのときに限られる。

   $A^{1/2}$は可逆ゆえ$S = 0 \\iff H = C^* G_x C = 0$である。$G_x$は正定値であるから、各列$C_{\\bullet, k}$について$C_{\\bullet, k}^* G_x C_{\\bullet, k} = 0 \\iff C_{\\bullet, k} = 0$、すなわち$C = 0 \\iff B = G_x C = 0$となり、これはすべての$1 \\le i \\le n,\\ 1 \\le k \\le n'$で$\\langle x_i, z_k\\rangle = 0$であることと同値である。

2. **ブロック下三角行列による整化**：任意の$(\\ell, \\iota) \\in \\mathcal{I}$を固定し、$\\xi := \\xi_\\iota,\\ \\gamma := \\gamma(\\xi)$とおく。$\\mathrm{IndexLe}(y, \\delta)$から$(\\ell, \\iota)$に対する$u \\in M_n(\\mathcal{O}_\\iota) \\cap \\mathrm{GL}_n(\\mathbb{C})$と$(\\ell, \\iota')$に対する$u' \\in M_n(\\mathcal{O}_{\\iota'}) \\cap \\mathrm{GL}_n(\\mathbb{C})$を選び、仮定の行列$R_{\\iota, \\xi}, R_{\\iota', \\xi} \\in M_{n', n}(\\mathbb{C})$を用いてブロック下三角行列$v$および$v'$を定める。

   $f = (f_1, \\dots, f_{d_T})$を$v$による行結合、$f' = (f'_1, \\dots, f'_{d_T})$を$v'$による行結合として
   - $1 \\le i \\le n$では$f_i = \\sum_{b=1}^n u_{ib}\\Theta_\\xi y_b$（$\\iota$-整）および$f'_i = \\sum_{a=1}^n u'_{ia}\\Theta_\\xi y_a$（$\\iota'$-整）、
   - $1 \\le k \\le n'$では$f_{n+k} = \\gamma\\Theta_\\xi z_k + \\sum_{b=1}^n (R_{\\iota, \\xi})_{kb}\\Theta_\\xi y_b$（仮定より$\\iota$-整）および$f'_{n+k} = \\gamma\\Theta_\\xi z_k + \\sum_{a=1}^n (R_{\\iota', \\xi})_{ka}\\Theta_\\xi y_a$（$(\\ell, \\iota')$への仮定適用より$\\iota'$-整）

   と定めると、$M := \\bigl(\\langle f'_i, f_j\\rangle_{\\mathcal{H}_\\xi'}\\bigr)_{1 \\le i, j \\le d_T} = \\overline{v'}\\,\\operatorname{Gram}(\\Theta_\\xi w)\\,v^{\\mathsf{T}}$に\`New.Data.targetLattice\`（\`norm_inner_le_one\`）が適用でき、$\\lvert\\iota(\\det M)\\rvert_\\ell \\le 1$を得る。

   ブロック下三角行列の行列式（対角ブロックの上の零ブロックによる余因子展開を帰納的に適用して得られる）は対角ブロックの行列式の積に等しいため、

   $$
   \\begin{aligned}
   \\det v &= (\\det u)\\,\\gamma^{n'}, \\\\
   \\det v' &= (\\det u')\\,\\gamma^{n'}
   \\end{aligned}
   $$

   となり、$R_{\\iota, \\xi}$や$R_{\\iota', \\xi}$に依らず$\\det M = \\overline{\\det u'}\\,\\det u\\,\\bigl(\\lvert\\gamma\\rvert^{2n'} G(\\xi)\\bigr)$が成り立つ。あとは<!--ref:arithmetic-lower-bound#thm-79-1|第{n}章 定理 {n}.1-->[第79章 定理 79.1](../chapters/ch79-rallis-inner-product-and-lower-bound.md#thm-79-1)<!--/ref-->の段階1〜段階4とまったく同じ計算で$\\mathrm{HeightLe}(2\\delta, (\\lvert\\gamma(\\xi_\\iota)\\rvert^{2n'} G(\\xi_\\iota))_\\iota)$と式\`(79.1)\`が従う。$\\blacksquare$
:::

---

<a id="exr-79-2"></a>
### 問題 79.2（計算・証明｜★★☆）
<!--ref:arithmetic-lower-bound#sec-79-2|第{n}章 §{n}.2-->[第79章 §79.2](../chapters/ch79-rallis-inner-product-and-lower-bound.md#sec-79-2)<!--/ref-->の指標和の仕組みと、<!--ref:arithmetic-lower-bound#sec-79-3|§{n}.3-->[§79.3](../chapters/ch79-rallis-inner-product-and-lower-bound.md#sec-79-3)<!--/ref-->で$\\rho^{-1}$の高さ上界を既知としたときの複合族の証人構成について、次の各問に答えよ。

1. 有限アーベル群$G$（$M := \\#G$）上の複素数値関数$a\\colon G \\to \\mathbb{C}$と素数$\\ell \\in \\mathcal{P}$、体同型$\\iota\\colon \\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$に対し、すべての$g \\in G$で$\\lvert\\iota(a(g))\\rvert_\\ell \\le 1$、かつある$g_0 \\in G$で$\\lvert\\iota(a(g_0))\\rvert_\\ell = 1$が成り立つとする。$\\ell \\nmid M$ならば、<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](../chapters/ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref--> (1)を用いて$\\lvert\\iota(S(\\chi))\\rvert_\\ell = 1$（$S(\\chi) := \\sum_{g \\in G} a(g)\\chi(g)$）を満たす群指標$\\chi \\in \\widehat{G}$が存在することを証明せよ。逆に、任意の素数$\\ell$と位数$\\ell$の巡回群$G = C_\\ell = \\{1, g, \\dots, g^{\\ell - 1}\\}$上の$a(1) = 1,\\ a(g) = -1$、$a(g^r) = 0$（$2 \\le r \\le \\ell - 1$）では、すべての$\\chi \\in \\widehat{C_\\ell}$に対して$\\lvert\\iota(S(\\chi))\\rvert_\\ell \\le \\ell^{-1/(\\ell - 1)} < 1$となることを証明せよ。
2. $\\mathcal{I}$を添字とする非零複素数値の$2$つの族$\\bigl(D(\\xi_\\iota)\\bigr)_{\\iota \\in \\mathcal{I}},\\ \\bigl(\\rho(\\xi_\\iota)\\bigr)_{\\iota \\in \\mathcal{I}}$（各$D(\\xi_\\iota), \\rho(\\xi_\\iota) \\in \\mathbb{C}^\\times$）、正整数値の族$\\bigl(q(\\xi_\\iota)\\bigr)_{\\iota \\in \\mathcal{I}}$（各$q(\\xi_\\iota) \\in \\mathbb{N}$）、ならびに$D(1) \\in \\mathbb{C}^\\times$、$d_T \\in \\mathbb{N},\\ e \\in \\mathbb{Z}$が与えられ、すべての$(\\ell, \\iota) \\in \\mathcal{I}$で$\\ell \\nmid q(\\xi_\\iota)$が成り立つとする。ある$\\alpha_D \\in \\mathbb{R}$、負の項を含み得る実数列$(\\beta_\\ell)_{\\ell \\in \\mathcal{P}} \\subset \\mathbb{R}$（任意の有限集合$T \\subset \\mathcal{P}$で$\\sum_{\\ell \\in T}\\beta_\\ell \\le B$）、および定数$c_\\rho \\in \\mathbb{R}$が存在して、
   - 全$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$で$\\lvert\\sigma(D(1))\\rvert \\le \\exp(\\alpha_D)$、
   - 全$(\\ell, \\iota) \\in \\mathcal{I}$で$\\lvert\\iota(D(\\xi_\\iota))\\rvert_\\ell \\le \\exp(d_T \\beta_\\ell)$、
   - $\\mathrm{HeightLe}\\bigl(c_\\rho, (\\rho(\\xi_\\iota)^{-1})_\\iota\\bigr)$（証人を$(H_\\rho, \\alpha_\\rho, (h_{\\rho, \\ell}))$とおく）

   を満たすとき、族

   $$
   Y_\\iota := \\frac{D(\\xi_\\iota)}{D(1)}\\cdot q(\\xi_\\iota)^{-e/2}\\cdot \\rho(\\xi_\\iota)^{-d_T} \\qquad (\\iota \\in \\mathcal{I})
   $$

   （$q(\\xi_\\iota)^{-e/2} > 0$は正の実数冪）が$\\mathrm{HeightLe}\\bigl(\\alpha_D + d_T(B + c_\\rho), Y\\bigr)$を満たすことを、<!--ref:height-product-formula#def-78-1|第{n}章 定義 {n}.1-->[第78章 定義 78.1](../chapters/ch78-basis-completion-and-product-formula.md#def-78-1)<!--/ref-->の証人$(H, \\alpha, (h_\\ell))$を明示的に書き下して証明せよ。

::: details ヒント
1. 前半は指標和に$\\overline{\\chi(g_0)}$を掛けて第$2$直交関係を用い、後半は$\\zeta := e(1/\\ell)$に対して多項式$(X^\\ell - 1)/(X - 1)$の分解から$\\prod_{k=1}^{\\ell - 1}(1 - \\zeta^k) = \\ell$を示したあと、$1 - \\zeta^k$たちが$\\mathbb{Z}[\\zeta]$で互いに同伴であることを確かめます。
2. まず$Y_\\iota$に含まれる添字$\\iota$に依らない分母因子を打ち消すよう、$(\\rho(\\xi_\\iota)^{-1})_\\iota$の証人の乗数を組み合わせて共通の乗数$H \\in \\mathbb{C}^\\times$を構成します。また$\\ell \\nmid q(\\xi_\\iota)$の部分が$\\ell$進絶対値$1$になること、および<!--ref:height-product-formula#def-78-1|第{n}章 定義 {n}.1-->[第78章 定義 78.1](../chapters/ch78-basis-completion-and-product-formula.md#def-78-1)<!--/ref-->が$h_\\ell \\ge 0$を要求する点に注意して$\\beta_\\ell$の負の項を処理します。
:::

::: details 解答
1. **$\\ell \\nmid M$での単元抽出**：各指標$\\chi \\in \\widehat{G}$に対し$\\chi(g)^M = 1$ゆえ$\\lvert\\iota(\\chi(g))\\rvert_\\ell^M = \\lvert 1\\rvert_\\ell = 1$、すなわち$\\lvert\\iota(\\chi(g))\\rvert_\\ell = 1$である。非アルキメデス三角不等式から、任意の$\\chi \\in \\widehat{G}$で$\\lvert\\iota(S(\\chi))\\rvert_\\ell \\le \\max_{g \\in G} \\lvert\\iota(a(g))\\rvert_\\ell\\lvert\\iota(\\chi(g))\\rvert_\\ell \\le 1$となる。

   一方、<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](../chapters/ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref--> (1)の第$2$直交関係より

   $$
   \\begin{aligned}
   \\sum_{\\chi \\in \\widehat{G}} \\overline{\\chi(g_0)}\\,S(\\chi)
   &= \\sum_{g \\in G} a(g) \\sum_{\\chi \\in \\widehat{G}} \\overline{\\chi(g_0)}\\,\\chi(g) \\\\
   &= M\\,a(g_0)
   \\end{aligned}
   $$

   が成り立つ。$\\ell \\nmid M$より$\\lvert\\iota(M a(g_0))\\rvert_\\ell = \\lvert M\\rvert_\\ell \\lvert\\iota(a(g_0))\\rvert_\\ell = 1$であるから、再び非アルキメデス三角不等式と$\\lvert\\iota(\\overline{\\chi(g_0)})\\rvert_\\ell = 1$により、ある$\\chi \\in \\widehat{G}$で$\\lvert\\iota(S(\\chi))\\rvert_\\ell \\ge 1$、すなわち$\\lvert\\iota(S(\\chi))\\rvert_\\ell = 1$が成り立つ。

   **$\\ell \\mid M$（$G = C_\\ell$）での反例**：$\\zeta := e(1/\\ell)$とおくと、$C_\\ell$の$\\ell$個の指標は$k = 0, 1, \\dots, \\ell - 1$に対して$\\chi_k(g) = \\zeta^k$で与えられる。主指標$\\chi_0$では$S(\\chi_0) = 1 - 1 = 0$（絶対値$0$）である。

   $1 \\le k \\le \\ell - 1$では$S(\\chi_k) = 1 - \\zeta^k$である。恒等式$X^{\\ell - 1} + \\cdots + X + 1 = \\prod_{k=1}^{\\ell - 1}(X - \\zeta^k)$に$X = 1$を代入すると

   $$
   \\prod_{k=1}^{\\ell - 1}(1 - \\zeta^k) = \\ell
   $$

   を得る。さらに各$1 \\le k \\le \\ell - 1$は$\\gcd(k, \\ell) = 1$ゆえ$km \\equiv 1 \\pmod \\ell$なる$m \\in \\mathbb{N}$が存在し、等比級数の和から

   $$
   \\begin{aligned}
   \\frac{1 - \\zeta^k}{1 - \\zeta} &= 1 + \\zeta + \\cdots + \\zeta^{k-1} \\in \\mathbb{Z}[\\zeta], \\\\
   \\frac{1 - \\zeta}{1 - \\zeta^k} &= \\frac{1 - (\\zeta^k)^m}{1 - \\zeta^k} \\\\
   &= 1 + \\zeta^k + \\cdots + \\zeta^{k(m-1)} \\in \\mathbb{Z}[\\zeta]
   \\end{aligned}
   $$

   がいずれも$\\mathbb{Z}[\\zeta]$に入る（各$\\zeta^r$は$1$の冪根ゆえ$\\lvert\\iota(\\zeta^r)\\rvert_\\ell = 1$、よって$\\mathbb{Z}[\\zeta]$の元$w$は$\\lvert\\iota(w)\\rvert_\\ell \\le 1$を満たす）。したがって$\\lvert\\iota(1 - \\zeta^k)\\rvert_\\ell \\le \\lvert\\iota(1 - \\zeta)\\rvert_\\ell$かつ逆向きも成り立ち、すべての$1 \\le k \\le \\ell - 1$で$\\lvert\\iota(1 - \\zeta^k)\\rvert_\\ell$は等しい値$r_\\ell$をとる。積をとれば$r_\\ell^{\\ell - 1} = \\lvert\\ell\\rvert_\\ell = \\ell^{-1}$となるから、すべての$\\chi \\in \\widehat{C_\\ell}$に対して

   $$
   \\lvert\\iota(S(\\chi))\\rvert_\\ell \\le \\ell^{-1/(\\ell - 1)} < 1
   $$

   が成り立つ。

2. **高さ証人の直接構成**：共通の乗数$H \\in \\mathbb{C}^\\times$、実数$\\alpha \\in \\mathbb{R}$、および各素数$\\ell \\in \\mathcal{P}$に対する非負実数$h_\\ell \\ge 0$を次で定める。

   $$
   \\begin{aligned}
   H &:= D(1)\\,H_\\rho^{d_T} \\in \\mathbb{C}^\\times, \\\\
   \\alpha &:= \\alpha_D + d_T \\alpha_\\rho, \\\\
   h_\\ell &:= d_T h_{\\rho, \\ell} + \\frac{d_T \\max(\\beta_\\ell, 0)}{\\log \\ell} \\ge 0 \\qquad (\\ell \\in \\mathcal{P}).
   \\end{aligned}
   $$

   <!--ref:height-product-formula#def-78-1|第{n}章 定義 {n}.1-->[第78章 定義 78.1](../chapters/ch78-basis-completion-and-product-formula.md#def-78-1)<!--/ref-->の$3$条件を順番に検証しよう。

   第$1$に、任意の$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に対して$\\sigma$は乗法的ゆえ$\\sigma(H) = \\sigma(D(1))\\,\\sigma(H_\\rho)^{d_T}$であり、仮定から

   $$
   \\begin{aligned}
   \\lvert\\sigma(H)\\rvert
   &= \\lvert\\sigma(D(1))\\rvert\\,\\lvert\\sigma(H_\\rho)\\rvert^{d_T} \\\\
   &\\le \\exp(\\alpha_D)\\exp(d_T \\alpha_\\rho)
   = \\exp(\\alpha)
   \\end{aligned}
   $$

   が成り立つ。

   第$2$に、任意の$(\\ell, \\iota) \\in \\mathcal{I}$に対して$\\ell \\nmid q(\\xi_\\iota)$ゆえ$(q(\\xi_\\iota)^{-e/2})^2 = q(\\xi_\\iota)^{-e}$の$\\ell$進絶対値は$1$であり、$\\lvert\\iota(q(\\xi_\\iota)^{-e/2})\\rvert_\\ell = 1$が成り立つ。また$H Y_\\iota = D(\\xi_\\iota)\\,q(\\xi_\\iota)^{-e/2}\\,\\bigl(H_\\rho\\,\\rho(\\xi_\\iota)^{-1}\\bigr)^{d_T}$であるから、

   $$
   \\begin{aligned}
   \\lvert\\iota(H Y_\\iota)\\rvert_\\ell
   &= \\lvert\\iota(D(\\xi_\\iota))\\rvert_\\ell \\cdot 1 \\cdot \\bigl\\lvert\\iota\\bigl(H_\\rho\\,\\rho(\\xi_\\iota)^{-1}\\bigr)\\bigr\\rvert_\\ell^{d_T} \\\\
   &\\le \\exp(d_T \\beta_\\ell)\\,\\ell^{d_T h_{\\rho, \\ell}} \\\\
   &\\le \\exp\\bigl(d_T \\max(\\beta_\\ell, 0)\\bigr)\\,\\ell^{d_T h_{\\rho, \\ell}} \\\\
   &= \\ell^{h_\\ell}
   \\end{aligned}
   $$

   を得る。

   第$3$に、素数の任意の有限部分集合$T \\subset \\mathcal{P}$をとり、その中の正の寄与だけを集めた部分集合$T_+ := \\{\\ell \\in T : \\beta_\\ell > 0\\} \\subseteq T$を考える（空集合のときは和を$0$と規約し、仮定の$\\sum_{\\ell \\in \\emptyset} \\beta_\\ell \\le B$より$0 \\le B$に注意する）。このとき

   $$
   \\begin{aligned}
   \\alpha + \\sum_{\\ell \\in T} h_\\ell \\log \\ell
   &= \\alpha_D + d_T\\!\\left(\\alpha_\\rho + \\sum_{\\ell \\in T} h_{\\rho, \\ell}\\log\\ell\\right) + d_T \\sum_{\\ell \\in T_+} \\beta_\\ell \\\\
   &\\le \\alpha_D + d_T c_\\rho + d_T B \\\\
   &= \\alpha_D + d_T(B + c_\\rho)
   \\end{aligned}
   $$

   がすべての有限集合$T \\subset \\mathcal{P}$で成り立つ。したがって<!--ref:height-product-formula#def-78-1|第{n}章 定義 {n}.1-->[第78章 定義 78.1](../chapters/ch78-basis-completion-and-product-formula.md#def-78-1)<!--/ref-->の条件がすべて満たされ、$\\mathrm{HeightLe}\\bigl(\\alpha_D + d_T(B + c_\\rho), Y\\bigr)$が証明された。$\\blacksquare$
:::
`,a={};export{a as figures,$ as rawExerciseMarkdown,e as rawMarkdown};
