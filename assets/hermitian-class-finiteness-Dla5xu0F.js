const $=`# 第<!--chnum:hermitian-class-finiteness-->63<!--/chnum-->章 正定値格子の簡約とエルミート格子の類数有限性——自己同型群と合同レベル

前章<!--ref:hermitian-lattices#sec-62-3|第{n}章 §{n}.3-->[第62章 §62.3](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-3)<!--/ref-->では、ガウス数体$E = \\mathbb{Q}(i)$のエルミート格子$L_1$（$H_1 = \\operatorname{diag}(1, 5)$）と同じ属$\\operatorname{Gen}(L_1)$に属しながら大域的には同型でない第$2$の格子$L_2 = C L_1$（$H_2 = \\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix}$）を構成し、同じ属に属する任意の格子で共通の分母定数$c_0$による整性とトレース・グラム行列の行列式不変性$\\det G = \\det G_0$（<!--ref:hermitian-lattices#thm-62-2|第{n}章 定理 {n}.2-->[第62章 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (2)）を証明した。

しかし、行列式が一定の$D_0 = \\det G_0$に揃うという事実だけからは、個々のグラム行列の成分が有界になるとは限らず、そのままでは類の有限性が見えてこない。たとえば任意の整数$m \\in \\mathbb{Z}$と$U := \\begin{pmatrix} 1 & m \\\\ 0 & 1 \\end{pmatrix} \\in \\mathrm{SL}_2(\\mathbb{Z})$に対して

$$
G_m := {}^t U U = \\begin{pmatrix} 1 & m \\\\ m & m^2 + 1 \\end{pmatrix}
$$

を作ると、$G_m$はすべて正定値で行列式$1$をもつにもかかわらず、$\\lvert m\\rvert \\to \\infty$とともに成分はいくらでも大きくなる。もちろんこの$G_m$は単位行列$I_2$の基底を取り替えた同じ$\\mathrm{GL}_2(\\mathbb{Z})$-合同類にすぎないから、成分が無制限に動き得ること自体は類が無限個あることを意味しないが、実際に類が有限個しかないと示すには、基底を選び直して各類の代表を成分が有界な範囲へ収める簡約の工夫が欠かせない。しかもエルミート格子では、有理トレース形式$B$のグラム行列$G$だけでなく整数環$\\mathcal{O}_E$の乗法作用$M_s$も同時に制御してエルミート形式$h$へ戻す必要がある。さらに一般論で「類の総数が有限である」と示せたとしても、その粗い上界だけでは$L_1, L_2$の属$\\operatorname{Gen}(L_1)$が本当にこの$2$類だけで尽きるのか、また各格子が何個の自己同型を持つのかまでは決まらない。

本章では、まず有理トレース形式が定める正定値整対称行列の簡約（<!--ref:hermitian-class-finiteness#sec-63-1|§{n}.1-->[§63.1](#sec-63-1)<!--/ref-->）と$\\mathcal{O}_E$-乗法行列の成分有界性および$h$の一意復元（<!--ref:hermitian-class-finiteness#sec-63-2|§{n}.2-->[§63.2](#sec-63-2)<!--/ref-->）を組み合わせて、$\\mathcal{O}_E$-自由性や単項イデアル性を仮定しない一般のCM体上で自己同型群・固定属の類数・合同レベル付き格子類集合の有限性を証明する（<!--ref:hermitian-class-finiteness#sec-63-3|§{n}.3-->[§63.3](#sec-63-3)<!--/ref-->）。続いて<!--ref:hermitian-class-finiteness#sec-63-4|§{n}.4-->[§63.4](#sec-63-4)<!--/ref-->では、ガウス格子$L_1, L_2$の属$\\operatorname{Gen}(L_1)$がこの$2$類に尽きることと自己同型群の位数$\\#\\operatorname{Aut}(L_1) = 16,\\ \\#\\operatorname{Aut}(L_2) = 8$（<!--ref:hermitian-class-finiteness#prop-63-2|命題 {n}.2-->[命題 63.2](#prop-63-2)<!--/ref-->）を決定し、逆数重み（質量）$\\frac{1}{16}, \\frac{1}{8}$を<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->の保型形式空間と質量重み付き内積へ引き渡す。

---

<a id="sec-63-1"></a>
## §63.1 正定値整対称行列のエルミート＝ミンコフスキー簡約と有限性

::: prereq
### 滑らかな階段関数と有界台の窓 | <!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->
左では$0$、右では$1$となる滑らかな階段関数$S_0 \\in C^\\infty(\\mathbb{R})$から、台が有界な窓を作る方法。

### 整数行列の基本変形による基底延長 | <!--ref:prime-ideal-factorization#thm-53-2|第{n}章 §{n}.3 定理 {n}.2-->[第53章 §53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref-->
単項イデアルの絶対ノルム公式の証明で用いた、ユークリッド互除法による$\\mathrm{GL}_r(\\mathbb{Z})$の整数行基本変形。

### 球内格子点の有限性とシュワルツ関数の線形変数変換 | <!--ref:lattice-poisson-theta#prop-58-1|第{n}章 命題 {n}.1-->[第58章 命題 58.1](./ch58-lattice-poisson-and-theta-series.md#prop-58-1)<!--/ref-->・<!--ref:lattice-poisson-theta#def-58-3|定義 {n}.3-->[定義 58.3](./ch58-lattice-poisson-and-theta-series.md#def-58-3)<!--/ref-->・<!--ref:lattice-poisson-theta#lem-58-1|補題 {n}.1-->[補題 58.1](./ch58-lattice-poisson-and-theta-series.md#lem-58-1)<!--/ref-->
球内格子点の有限性、多変数シュワルツ空間$\\mathcal{S}(\\mathbb{R}^r)$、および$\\mathcal{S}(\\mathbb{R}^r)$の線形変数変換公式。

### 格子の$\\mathbb{Z}$-自由性と属の共通整性・行列式不変性 | <!--ref:hermitian-lattices#thm-62-1|第{n}章 §{n}.1 定理 {n}.1-->[第62章 §62.1 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref-->・<!--ref:hermitian-lattices#def-62-4|§{n}.2 定義 {n}.4-->[§62.2 定義 62.4](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref-->・<!--ref:hermitian-lattices#thm-62-2|§{n}.3 定理 {n}.2-->[§62.3 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref-->
$L \\in \\operatorname{Gen}(L_0)$に対する共通定数$c_0$での$G \\in M_r(\\mathbb{Z})$、$\\det G = \\det G_0$、および合同関係からの$H_t$一致。
:::

### 正定値整対称行列の簡約による類数有限性

<!--ref:hermitian-lattices#thm-62-1|第{n}章 §{n}.1 定理 {n}.1-->[第62章 §62.1 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref--> (2)と<!--ref:hermitian-lattices#thm-62-2|第{n}章 §{n}.3 定理 {n}.2-->[第62章 §62.3 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (2)により、属$\\operatorname{Gen}(L_0)$のどの格子$L$も固定された階数$r$と行列式$D_0 := \\det G_0 \\in \\mathbb{N}$の正定値整対称行列$G \\in M_r(\\mathbb{Z})$を与える。

もし行列式が自由に動いてよければ対角行列$\\operatorname{diag}(1, \\dots, 1, D)$（$D \\in \\mathbb{N}$）は互いに異なる行列式をもつため無限個の類が現れ、また行列式$D_0$を固定しても冒頭の$G_m = \\begin{pmatrix} 1 & m \\\\ m & m^2 + 1 \\end{pmatrix}$のように基底を傾ければ成分自体はいくらでも大きくなり得る。これに対し、**正定値**かつ**行列式$D_0$固定**のもとでは、任意の格子が必ず値$4r D_0^{1/r}$以下の短い非零格子点を捉えるため、最短非零ベクトルを第$1$基底ベクトルに据え、直交補空間への射影と剰余での丸めによって階数を$1$つずつ落として成分が有界な有限個の代表へ絞り込める。まずこのような正定値整対称行列の$\\mathrm{GL}_r(\\mathbb{Z})$-合同類が有限個に限られることを示そう。

<a id="lem-63-1"></a>
> **補題 63.1（固定階数・固定行列式の正定値整対称行列の有限性）**
> 任意の$r, D_0 \\in \\mathbb{N}$に対し、行列式$\\det S = D_0$を満たす$r \\times r$正定値対称整数行列$S \\in M_r(\\mathbb{Z})$の$\\mathrm{GL}_r(\\mathbb{Z})$-合同類$\\{{}^t U S U : U \\in \\mathrm{GL}_r(\\mathbb{Z})\\}$は有限個しか存在しない。

**証明.** まず第$1$段階として、箱の平行移動を平均する積分により、$B_S(\\mathbf{x}, \\mathbf{y}) := {}^t\\mathbf{x} S \\mathbf{y}$の最小非零値$a := \\min_{\\mathbf{x} \\in \\mathbb{Z}^r \\setminus \\{\\mathbf{0}\\}} B_S(\\mathbf{x}, \\mathbf{x})$が$1 \\le a \\le 4r D_0^{1/r}$を満たすことを示す。$\\mathbb{R}^r$の標準基底$(\\mathbf{e}_j)$に内積$B_S$のグラム＝シュミット直交正規化を施した正規直交基底$(\\mathbf{f}_i)$を用い、$\\mathbf{e}_j = \\sum_{i=1}^r a_{ij}\\mathbf{f}_i$の係数行列$A = (a_{ij}) \\in \\mathrm{GL}_r(\\mathbb{R})$をとると$S = {}^t A A$かつ$\\lvert\\det A\\rvert = \\sqrt{D_0}$である。

$R := D_0^{1/(2r)} > 0$とおき、<!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref--> (3)の滑らかな階段関数$S_0 \\in C^\\infty(\\mathbb{R})$（$t \\le 0$で$0$、$t \\ge 1$で$1$、全域で$0 \\le S_0 \\le 1$）から

$$
w(x) := S_0\\!\\left(4\\left(1 + \\frac{x}{R}\\right)\\right) S_0\\!\\left(4\\left(1 - \\frac{x}{R}\\right)\\right)
$$

と定めると、$w \\in C^\\infty(\\mathbb{R})$は$0 \\le w \\le 1$、$\\lvert x\\rvert \\ge R$で$w(x) = 0$、$\\lvert x\\rvert \\le \\frac{3}{4}R$で$w(x) = 1$を満たす。よって$\\Phi(\\mathbf{z}) := \\prod_{i=1}^r w(z_i)$は台が$[-R, R]^r$に入るため$\\Phi \\in \\mathcal{S}(\\mathbb{R}^r)$（<!--ref:lattice-poisson-theta#def-58-3|第{n}章 定義 {n}.3-->[第58章 定義 58.3](./ch58-lattice-poisson-and-theta-series.md#def-58-3)<!--/ref-->）である。

有界集合$A^{-1}([-R, R]^r)$を覆う$[-M_0, M_0]^r$（$M_0 \\in \\mathbb{N}$）と$F_0 := \\{-M_0 - 1, \\dots, M_0\\}^r$をとれば、$\\mathbf{t} \\in [0, 1]^r$上で$N(\\mathbf{t}) := \\sum_{\\mathbf{m} \\in \\mathbb{Z}^r} \\Phi(A(\\mathbf{t} + \\mathbf{m}))$は$F_0$上の有限和となる。平行移動$\\mathbf{u} = \\mathbf{t} + \\mathbf{m}$を施すと、単位立方体の平行移動$\\{[0, 1]^r + \\mathbf{m}\\}_{\\mathbf{m} \\in F_0}$は境界を除いて重複せず$\\Phi(A\\mathbf{u})$の台（$\\subseteq [-M_0, M_0]^r$）を覆うから、続いて<!--ref:lattice-poisson-theta#lem-58-1|第{n}章 補題 {n}.1-->[第58章 補題 58.1](./ch58-lattice-poisson-and-theta-series.md#lem-58-1)<!--/ref--> (2)の変数変換$\\mathbf{z} = A\\mathbf{u}$を適用して

$$
\\begin{aligned}
\\int_{[0, 1]^r} N(\\mathbf{t})\\,d\\mathbf{t}
&= \\sum_{\\mathbf{m} \\in F_0} \\int_{[0, 1]^r + \\mathbf{m}} \\Phi(A\\mathbf{u})\\,d\\mathbf{u} \\\\
&= \\int_{\\mathbb{R}^r} \\Phi(A\\mathbf{u})\\,d\\mathbf{u} \\\\
&= \\frac{1}{\\lvert\\det A\\rvert} \\int_{\\mathbb{R}^r} \\Phi(\\mathbf{z})\\,d\\mathbf{z} \\\\
&\\ge \\frac{(3R/2)^r}{\\sqrt{D_0}}
= \\left(\\frac{3}{2}\\right)^r > 1
\\end{aligned}
$$

を得る。

ゆえにある$\\mathbf{t}_0 \\in [0, 1]^r$で$N(\\mathbf{t}_0) > 1$となる。和の各項は高々$1$ゆえ、相異なる$\\mathbf{m} \\ne \\mathbf{m}' \\in \\mathbb{Z}^r$で$\\Phi(A(\\mathbf{t}_0 + \\mathbf{m})), \\Phi(A(\\mathbf{t}_0 + \\mathbf{m}')) > 0$となる$2$項が存在し、差$\\mathbf{x}_0 := \\mathbf{m} - \\mathbf{m}' \\in \\mathbb{Z}^r \\setminus \\{\\mathbf{0}\\}$は$A\\mathbf{x}_0 \\in [-2R, 2R]^r$から$B_S(\\mathbf{x}_0, \\mathbf{x}_0) = \\lVert A\\mathbf{x}_0\\rVert^2 \\le r(2R)^2 = 4r D_0^{1/r}$を満たす。したがって最小値$a := B_S(\\mathbf{v}, \\mathbf{v}) \\in \\mathbb{N}$は$1 \\le a \\le \\lfloor 4r D_0^{1/r}\\rfloor$であり、$d := \\gcd(v_1, \\dots, v_r) \\ge 2$なら$B_S(\\mathbf{v}/d, \\mathbf{v}/d) < a$となるため$\\mathbf{v}$は原始的（$\\gcd(v_1, \\dots, v_r) = 1$）である。

<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 §{n}.3 定理 {n}.2-->[第53章 §53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (2)の証明と同様の整数行基本変形で$W\\mathbf{v} = {}^t(1, 0, \\dots, 0)$なる$W \\in \\mathrm{GL}_r(\\mathbb{Z})$を選び、$U_1 := W^{-1} \\in \\mathrm{GL}_r(\\mathbb{Z})$とおくと

$$
S_1 := {}^t U_1 S U_1 = \\begin{pmatrix} a & {}^t\\mathbf{b} \\\\ \\mathbf{b} & C \\end{pmatrix} \\qquad \\bigl(\\mathbf{b} \\in \\mathbb{Z}^{r-1},\\ C \\in M_{r-1}(\\mathbb{Z})\\bigr)
$$

となる（$r = 1$では$S_1 = (D_0)$の$1$通り）。

第$2$段階として$r \\ge 2$を扱い、任意の正整数$D_1 \\in \\mathbb{N}$に対し階数$r - 1$・行列式$D_1$の正定値対称整数行列の$\\mathrm{GL}_{r-1}(\\mathbb{Z})$-合同類が有限個であると仮定する。$R_0 := \\begin{pmatrix} 1 & -\\frac{1}{a}{}^t\\mathbf{b} \\\\ \\mathbf{0} & I_{r-1} \\end{pmatrix} \\in \\mathrm{GL}_r(\\mathbb{Q})$（$\\det R_0 = 1$）を掛けると

$$
{}^t R_0\\, S_1\\, R_0 = \\begin{pmatrix} a & \\mathbf{0} \\\\ \\mathbf{0} & C - \\frac{1}{a}\\mathbf{b}{}^t\\mathbf{b} \\end{pmatrix}
$$

となり、右下ブロックを$a$倍して射影格子のグラム行列を整数行列へ戻す<!--mn:mn-63-1-->と$S' := aC - \\mathbf{b}{}^t\\mathbf{b} \\in M_{r-1}(\\mathbb{Z})$を得る。

::: margin mn-63-1 | 直交射影の分母を払う理由 | 射影格子のグラム行列を整数行列へ戻す
$C - \\frac{1}{a}\\mathbf{b}{}^t\\mathbf{b}$は第$1$基底ベクトルの直交補空間へ射影した階数$r - 1$格子のグラム行列ですが、分母$a$を含みます。$a$倍した$S' = aC - \\mathbf{b}{}^t\\mathbf{b}$を作ると再び整数行列になり、階数$r - 1$の帰納法の仮定がそのまま使えます。
:::

任意の$\\mathbf{y} \\in \\mathbb{R}^{r-1} \\setminus \\{\\mathbf{0}\\}$に対し\${}^t\\mathbf{y} S' \\mathbf{y} = a\\,{}^t\\mathbf{z} S_1 \\mathbf{z} > 0$（$\\mathbf{z} := R_0\\,{}^t(0, {}^t\\mathbf{y}) \\ne \\mathbf{0}$）ゆえ$S'$は正定値対称であり、$D_0 = \\det({}^t R_0 S_1 R_0) = a \\cdot a^{-(r-1)}\\det S'$から$\\det S' = a^{r-2}D_0 \\in \\mathbb{N}$である。

帰納法の仮定より階数$r - 1$・行列式$a^{r-2}D_0$の合同類の代表は有限集合$\\mathcal{F}_{r-1}(a^{r-2}D_0)$にとれるため、ある$V' \\in \\mathrm{GL}_{r-1}(\\mathbb{Z})$で$S'' := {}^t V' S' V' \\in \\mathcal{F}_{r-1}(a^{r-2}D_0)$となる。$\\widetilde{V} := \\begin{pmatrix} 1 & \\mathbf{0} \\\\ \\mathbf{0} & V' \\end{pmatrix} \\in \\mathrm{GL}_r(\\mathbb{Z})$で変換し、\${}^t\\widetilde{V} S_1 \\widetilde{V} = \\begin{pmatrix} a & {}^t\\mathbf{b}_1 \\\\ \\mathbf{b}_1 & C_1 \\end{pmatrix}$（$\\mathbf{b}_1 = {}^t V'\\mathbf{b}$）と書くと$a C_1 - \\mathbf{b}_1 {}^t\\mathbf{b}_1 = S''$が成り立つ。

最後に第$3$段階として、$\\mathbf{b}_1$を法$a$で代表へ落とす整数変換で残りの成分も有限通りに確定させる。$\\mathbf{b}_1 = a\\mathbf{q} + \\mathbf{b}_2$（$\\mathbf{q} \\in \\mathbb{Z}^{r-1},\\ \\mathbf{b}_2 \\in \\{0, 1, \\dots, a - 1\\}^{r-1}$）として変換$U_2 := \\begin{pmatrix} 1 & -{}^t\\mathbf{q} \\\\ \\mathbf{0} & I_{r-1} \\end{pmatrix} \\in \\mathrm{GL}_r(\\mathbb{Z})$を施すと、

$$
S_2 := {}^t U_2 \\begin{pmatrix} a & {}^t\\mathbf{b}_1 \\\\ \\mathbf{b}_1 & C_1 \\end{pmatrix} U_2
= \\begin{pmatrix} a & {}^t\\mathbf{b}_2 \\\\ \\mathbf{b}_2 & C_2 \\end{pmatrix}
$$

において$C_2 = C_1 - \\mathbf{q}{}^t\\mathbf{b}_1 - \\mathbf{b}_1{}^t\\mathbf{q} + a\\mathbf{q}{}^t\\mathbf{q}$となる。したがって$\\mathbf{b}_2 = \\mathbf{b}_1 - a\\mathbf{q}$より

$$
\\begin{aligned}
a C_2 - \\mathbf{b}_2 {}^t\\mathbf{b}_2
&= a(C_1 - \\mathbf{q}{}^t\\mathbf{b}_1 - \\mathbf{b}_1{}^t\\mathbf{q} + a\\mathbf{q}{}^t\\mathbf{q}) - (\\mathbf{b}_1 - a\\mathbf{q}){}^t(\\mathbf{b}_1 - a\\mathbf{q}) \\\\
&= a C_1 - \\mathbf{b}_1 {}^t\\mathbf{b}_1 = S''
\\end{aligned}
$$

が保たれ、$C_2 = \\frac{1}{a}(S'' + \\mathbf{b}_2 {}^t\\mathbf{b}_2)$は$(a, \\mathbf{b}_2, S'')$から一意に定まる。$1 \\le a \\le \\lfloor 4r D_0^{1/r}\\rfloor$、$\\mathbf{b}_2 \\in \\{0, \\dots, a - 1\\}^{r-1}$、$S'' \\in \\mathcal{F}_{r-1}(a^{r-2}D_0)$がいずれも有限通りゆえ、代表$S_2$は有限個に限られる。$\\blacksquare$

冒頭の例$G_m = \\begin{pmatrix} 1 & m \\\\ m & m^2 + 1 \\end{pmatrix}$（$r = 2,\\ D_0 = 1$）にこの手続きを当てはめると、第$1$段階で最小値$a = 1$（$\\mathbf{v} = \\mathbf{e}_1,\\ U_1 = I_2$）、第$2$段階で$S' = \\bigl(1(m^2 + 1) - m^2\\bigr) = (1)$となり、第$3$段階で$b_1 = m = 1 \\cdot m + 0$（$q = m,\\ b_2 = 0$）に対する$U_2 = \\begin{pmatrix} 1 & -m \\\\ 0 & 1 \\end{pmatrix} \\in \\mathrm{GL}_2(\\mathbb{Z})$がすべての$G_m$を単一の代表$S_2 = I_2$へ引き戻すことが確かめられる（$r = 2,\\ D_0 = 4$での具体的な分類は<!--ex:hermitian-class-finiteness#exr-63-1|問題 {n}.1-->[問題 63.1](../exercises/ex63.md#exr-63-1)<!--/ex--> (1)で行う）。

---

<a id="sec-63-2"></a>
## §63.2 $\\mathcal{O}_E$作用行列の有界性とトレース形式からのエルミート形式の復元

::: prereq
### トレース対の非退化性と整基底 | <!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->
体判別式$d_E \\ne 0$、および整数環$\\mathcal{O}_E$の整基底$(\\omega_1, \\dots, \\omega_{2d_0})$によるトレース行列の$\\mathbb{Q}$上の可逆性。

### 総正定値エルミート空間・$\\mathcal{O}_E$-格子と表現行列の恒等式 | <!--ref:hermitian-lattices#def-62-1|第{n}章 定義 {n}.1-->[第62章 定義 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-1)<!--/ref-->・<!--ref:hermitian-lattices#thm-62-1|定理 {n}.1-->[定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref-->・<!--ref:hermitian-lattices#def-62-4|定義 {n}.4-->[定義 62.4](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref-->・<!--ref:hermitian-lattices#thm-62-2|定理 {n}.2-->[定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref-->
ユニタリ群$\\mathrm{U}(V, h)$、$\\mathcal{O}_E$-格子の自由$\\mathbb{Z}$-基底、表現行列$(G, M_s, H_t)$、および関係式$G M_s = \\sum_{t=1}^{2d_0} \\operatorname{Tr}_{E/\\mathbb{Q}}(\\omega_s \\omega_t)H_t$。
:::

前節の補題 63.1 により、トレース・グラム行列$G$を有限個の代表$S \\in \\mathcal{F}_r(D_0)$に揃えることができた。しかし有理トレース形式$B = \\operatorname{Tr}_{E/\\mathbb{Q}}(h)$は虚部を落とした実対称形式であるため、たとえば$E = \\mathbb{Q}(i)$上の同じ形式$h(x, y) = \\overline{x}y$と格子$L = \\mathbb{Z}[i]$（$c_0 = 1$）でも、$\\mathbb{Z}$-基底$(1, i)$と$(1, -i)$をとると$G$は同じ$2I_2$になる一方、$i$の作用行列は$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$と$\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$で互いに負となり、$h$の基底間の値も$h(1, i) = i$と$h(1, -i) = -i$に分かれる。したがって$G = S$だけでは基底上の$h$の座標を復元できない。

ところが$\\mathcal{O}_E$-乗法作用$M_s$を同時に見ればこの符号差まで区別がつく。しかも$E = \\mathbb{Q}(i)$で$i$倍の作用が$B(ix, ix) = B(x, x)$として実内積の「長さ」を保つように、$M_s$の列ベクトルは$S$が定める楕円体の中に閉じ込められ、整数成分の候補が有限通りに限られる。さらに$G$と全$M_s$を合わせればトレース行列の可逆性から$h$の座標行列$H_t$がただ$1$通りに復元されることを次に証明しよう。

<a id="prop-63-1"></a>
> **命題 63.1（$\\mathcal{O}_E$-乗法行列の有界性・トレースからの$h$復元と同型の$E$-線形延長）**
> $(V, h)$をCM体$E/F$上の$n$次元総正定値エルミート空間、$(\\omega_1, \\dots, \\omega_{2d_0})$を$\\mathcal{O}_E$の整基底、$c_0 \\in \\mathbb{N}$を固定正整数とする。
>
> 1. **$\\mathcal{O}_E$-乗法表現行列の成分上界と有限性**
>    正定値対称行列$S \\in M_r(\\mathbb{Z})$を固定する。$G = S$を満たす任意の$\\mathcal{O}_E$-格子$L \\subset V$と$\\mathbb{Z}$-基底$\\mathcal{W} = (w_1, \\dots, w_r)$に対し、$K_\\alpha := \\max_{\\iota\\colon E \\hookrightarrow \\mathbb{C}} \\lvert\\iota(\\alpha)\\rvert$とおくと、全$1 \\le s \\le 2d_0$と$1 \\le a, b \\le r$で
>
>    $$
>    \\bigl\\lvert (M_s)_{ab}\\bigr\\rvert
>    \\le K_{\\omega_s}\\sqrt{(S^{-1})_{aa}\\,S_{bb}}
>    $$
>
>    が成り立つ。したがって組$(M_1, \\dots, M_{2d_0}) \\in M_r(\\mathbb{Z})^{2d_0}$は有限通りに限られる。
>
> 2. **$B$と$\\mathcal{O}_E$-作用からの$h$復元と$E$-線形延長**
>    $2$つの$\\mathcal{O}_E$-格子$L_1, L_2 \\subset V$の間の$\\mathbb{Z}$-加群同型$\\varphi\\colon L_1 \\xrightarrow{\\sim} L_2$が、全$x, y \\in L_1$と$1 \\le s \\le 2d_0$で$\\varphi(\\omega_s x) = \\omega_s \\varphi(x)$かつ$B(\\varphi(x), \\varphi(y)) = B(x, y)$を満たすならば、全$x, y \\in L_1$で$h(\\varphi(x), \\varphi(y)) = h(x, y)$となり、$\\varphi$は$g(L_1) = L_2$を満たすユニタリ変換$g \\in \\mathrm{U}(V, h)$へただ$1$通りに延長される。

**証明.** **(1)**
任意の$\\alpha \\in \\mathcal{O}_E$と$x \\in V$について$h(\\alpha x, \\alpha x) = \\tau_E(\\alpha)\\alpha\\,h(x, x)$であり、全複素埋め込み$\\iota$で$\\iota(\\tau_E(\\alpha)\\alpha) = \\lvert\\iota(\\alpha)\\rvert^2 \\le K_\\alpha^2$かつ$\\iota(h(x, x)) \\ge 0$ゆえ、全$\\iota$の和をとって

$$
B(\\alpha x, \\alpha x)
= \\sum_{\\iota\\colon E \\hookrightarrow \\mathbb{C}} \\lvert\\iota(\\alpha)\\rvert^2 \\iota\\bigl(h(x, x)\\bigr)
\\le K_\\alpha^2 B(x, x)
$$

を得る。$\\mathbb{R}^r$上の内積$\\langle\\mathbf{u}, \\mathbf{v}\\rangle_S := {}^t\\mathbf{u} S \\mathbf{v}$と$M_s$の第$b$列$\\mathbf{m}_b \\in \\mathbb{Z}^r$に対し、$(M_s)_{ab} = {}^t\\mathbf{e}_a \\mathbf{m}_b = \\langle S^{-1}\\mathbf{e}_a, \\mathbf{m}_b\\rangle_S$へコーシー＝シュワルツの不等式を適用すると、$\\langle S^{-1}\\mathbf{e}_a, S^{-1}\\mathbf{e}_a\\rangle_S = (S^{-1})_{aa}$および

$$
\\langle\\mathbf{m}_b, \\mathbf{m}_b\\rangle_S
= c_0\\,B(\\omega_s w_b, \\omega_s w_b)
\\le K_{\\omega_s}^2 c_0\\,B(w_b, w_b)
= K_{\\omega_s}^2 S_{bb}
$$

から$\\lvert (M_s)_{ab}\\rvert \\le K_{\\omega_s}\\sqrt{(S^{-1})_{aa}\\,S_{bb}}$が従う。成分は整数ゆえ候補は有限通りである。

**(2)**
<!--ref:hermitian-lattices#thm-62-1|第{n}章 §{n}.1 定理 {n}.1-->[第62章 §62.1 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref--> (2)より$L_1$の$\\mathbb{Z}$-基底$\\mathcal{W}_1 = (w_1, \\dots, w_r)$と像$\\mathcal{W}_2 := (\\varphi(w_1), \\dots, \\varphi(w_r))$はともに$V$の$\\mathbb{Q}$-基底をなすため、$\\varphi$は一意的な$\\mathbb{Q}$-線形同型$g\\colon V \\xrightarrow{\\sim} V$（$g(L_1) = L_2$）へ延長される。$(\\omega_1, \\dots, \\omega_{2d_0})$は$E$の$\\mathbb{Q}$-基底でもあり、基底上で$g(\\omega_s w_a) = \\varphi(\\omega_s w_a) = \\omega_s \\varphi(w_a) = \\omega_s g(w_a)$ゆえ、$\\mathbb{Q}$-双線形性から$g$は$E$-線形である。

さらに固定した$c_0 \\in \\mathbb{N}$のまま$(L_1, \\mathcal{W}_1)$と$(L_2, \\mathcal{W}_2)$に対する有理表現行列$G, H_t \\in M_r(\\mathbb{Q})$と$M_s \\in M_r(\\mathbb{Z})$を比べると、仮定より$G$と全$M_s$が両者で一致する。<!--ref:hermitian-lattices#thm-62-2|第{n}章 §{n}.3 定理 {n}.2-->[第62章 §62.3 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (1)の等式$G M_s = \\sum_{t=1}^{2d_0} \\operatorname{Tr}_{E/\\mathbb{Q}}(\\omega_s\\omega_t) H_t$は整性を要しない有理行列に対する代数的恒等式であるから、トレース行列の$\\mathbb{Q}$上の可逆性（$d_E \\ne 0$、<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (2), (3)）より全$H_t$、すなわち両者の$c_0 h$の座標が等しい。$c_0 \\ne 0$ゆえ基底上で$h(g(w_a), g(w_b)) = h(w_a, w_b)$が成立し、$\\mathbb{Q}$-双線形性により全$v, w \\in V$で$h(g(v), g(w)) = h(v, w)$、すなわち$g \\in \\mathrm{U}(V, h)$を得る。$\\blacksquare$

本節冒頭の$1$次元例$E = \\mathbb{Q}(i)$（整基底$\\omega_1 = 1,\\ \\omega_2 = i$）、$L = \\mathbb{Z}[i]$（$\\mathbb{Z}$-基底$\\mathcal{W} = (1, i),\\ c_0 = 1$）、$h(x, y) = \\overline{x}y$で命題 63.1 を確かめると、$S = G = 2 I_2$（$S^{-1} = \\frac{1}{2}I_2$）かつ$K_i = 1$より(1)の上界は$\\lvert(M_2)_{ab}\\rvert \\le 1 \\cdot \\sqrt{\\frac{1}{2} \\cdot 2} = 1$となり、実際の$i$倍の表現行列$M_2 = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$はちょうどこの範囲に収まる。さらに$\\operatorname{Tr}_{E/\\mathbb{Q}}(1) = 2,\\ \\operatorname{Tr}_{E/\\mathbb{Q}}(i) = 0,\\ \\operatorname{Tr}_{E/\\mathbb{Q}}(i^2) = -2$に対する関係式$G M_1 = 2 H_1$と$G M_2 = -2 H_2$から$H_1 = I_2,\\ H_2 = -M_2 = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$（すなわち$h(1, i) = i$）が一意に復元される。

---

<a id="sec-63-3"></a>
## §63.3 合同レベル構造・自己同型群とエルミート格子の類数有限性

::: prereq
### 球内格子点の有限性 | <!--ref:lattice-poisson-theta#prop-58-1|第{n}章 命題 {n}.1-->[第58章 命題 58.1](./ch58-lattice-poisson-and-theta-series.md#prop-58-1)<!--/ref-->
実正定値形式が定める有界球内にある格子点が有限個であること。

### 格子の$\\mathbb{Z}$-自由性と属・合同レベル構造 | <!--ref:hermitian-lattices#thm-62-1|第{n}章 定理 {n}.1-->[第62章 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref-->・<!--ref:hermitian-lattices#def-62-4|定義 {n}.4-->[定義 62.4](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref-->・<!--ref:hermitian-lattices#thm-62-2|定理 {n}.2-->[定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref-->
$\\mathcal{O}_E$-格子の自由$\\mathbb{Z}$-基底、合同レベル構造と安定化群、および属における共通定数$c_0$の整性・行列式一致とレベル構造の存在。

### 正定値整対称行列の簡約と$h$の復元 | <!--ref:hermitian-class-finiteness#lem-63-1|§{n}.1 補題 {n}.1-->[§63.1 補題 63.1](#lem-63-1)<!--/ref-->・<!--ref:hermitian-class-finiteness#prop-63-1|§{n}.2 命題 {n}.1-->[§63.2 命題 63.1](#prop-63-1)<!--/ref-->
$\\mathrm{GL}_r(\\mathbb{Z})$-合同類の有限集合$\\mathcal{F}_r(D_0)$、表現行列$M_s$の成分上界、および$B$と$\\mathcal{O}_E$-作用からの$h$の一意復元。
:::

<!--ref:hermitian-class-finiteness#sec-63-1|§{n}.1-->[§63.1](#sec-63-1)<!--/ref-->〜<!--ref:hermitian-class-finiteness#sec-63-2|§{n}.2-->[§63.2](#sec-63-2)<!--/ref-->により、固定した属$\\operatorname{Gen}(L_0)$のどの格子$L$も有理トレース行列$G$を有限集合$\\mathcal{F}_r(D_0)$の代表$S$に揃えられ、各$S$に対する$\\mathcal{O}_E$-作用行列の組$(M_1, \\dots, M_{2d_0})$も有限通りに絞られて$h$を一意に復元できることが分かった。残る課題は、整数環$\\mathcal{O}_E$の単項イデアル性や格子の$\\mathcal{O}_E$-自由性を一切仮定しない一般のCM体上で、この有界性を束ねて属の類数と法$N$の合同レベル付き類集合$X(L_0; N)$、さらに各格子自身の自己同型群$\\operatorname{Aut}(L)$がすべて有限に収まることを確定させることである。連続的な回転群$\\mathrm{SO}(2)$は無限群であり、不定値形式$x^2 - 2y^2$を保つ整変換群にもペルの単位元$(3 + 2\\sqrt{2})^k$から生まれる無限個の自己同型が現れるが、総正定値エルミート格子$L$の自己同型は各基底ベクトルを同じ長さの格子点へしか移せず、その候補が有限球内にしか存在しないため$\\operatorname{Aut}(L)$も必ず有限群になる。以上の<!--ref:hermitian-class-finiteness#lem-63-1|補題 {n}.1-->[補題 63.1](#lem-63-1)<!--/ref-->と<!--ref:hermitian-class-finiteness#prop-63-1|命題 {n}.1-->[命題 63.1](#prop-63-1)<!--/ref-->を合わせて主定理を証明しよう。

<a id="thm-63-1"></a>
> **定理 63.1（自己同型群の有限性と固定属・固定合同レベルの類数有限性）**
> $(V, h)$をCM体$E/F$上の$n$次元総正定値エルミート空間とする。
>
> 1. **自己同型群の有限性**
>    $V$内の任意の$\\mathcal{O}_E$-格子$L \\subset V$の自己同型群$\\operatorname{Aut}(L)$は有限群である。また$L \\in \\operatorname{Gen}(L_0)$上の任意の法$N \\in \\mathbb{N}$の合同レベル構造$\\eta$に対する安定化群$\\operatorname{Aut}(L, \\eta) \\subseteq \\operatorname{Aut}(L)$も有限群である。
>
> 2. **固定属の類数有限性**
>    $V$内の任意の参照$\\mathcal{O}_E$-格子$L_0 \\subset V$に対し、属$\\operatorname{Gen}(L_0)$に含まれる大域等長同型類の数（$L_0$の属の**類数** class number）は有限である：
>
>    $$
>    1 \\le \\#\\bigl(\\operatorname{Gen}(L_0) / {\\cong}\\bigr) < \\infty.
>    $$
>
> 3. **合同レベル付き格子類の有限性**
>    参照データ（<!--ref:hermitian-lattices#def-62-4|第{n}章 §{n}.2 定義 {n}.4-->[第62章 §62.2 定義 62.4](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref-->）で固定した参照$\\mathcal{O}_E$-格子$L_0 \\subset V$と許容正整数$c_0 \\in \\mathbb{N}$、および任意の$N \\in \\mathbb{N}$に対し、この固定した$c_0$のもとでの$L \\in \\operatorname{Gen}(L_0)$と法$N$の合同レベル構造$\\eta$の組$(L, \\eta)$の大域等長同型類全体の集合$X(L_0; N)$は非空の有限集合である。

**証明.** **(1)**
単独の$\\mathcal{O}_E$-格子$L$に対し、<!--ref:hermitian-lattices#thm-62-1|第{n}章 定理 {n}.1-->[第62章 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref--> (2), (3)で$\\mathbb{Z}$-基底$\\mathcal{W}$と$c_L h(L, L) \\subseteq \\mathcal{O}_E$なる$c_L \\in \\mathbb{N}$をとって$S := \\bigl(c_L B(w_a, w_b)\\bigr) \\in M_r(\\mathbb{Z})$とおく。任意の$g \\in \\operatorname{Aut}(L)$の$\\mathcal{W}$に関する表現行列$U_g \\in \\mathrm{GL}_r(\\mathbb{Z})$は\${}^t U_g S U_g = S$を満たすから、第$b$列$\\mathbf{u}_b$は\${}^t\\mathbf{u}_b S \\mathbf{u}_b = S_{bb}$を満たす。<!--ref:lattice-poisson-theta#prop-58-1|第{n}章 命題 {n}.1-->[第58章 命題 58.1](./ch58-lattice-poisson-and-theta-series.md#prop-58-1)<!--/ref-->の球内格子点の有限性より$U_g$の候補は有限通りゆえ$\\operatorname{Aut}(L)$は有限群であり、部分群$\\operatorname{Aut}(L, \\eta)$も有限群である。

**(2)**
$L_0 \\in \\operatorname{Gen}(L_0)$より類数は$1$以上である。$L_0$で固定した$c_0 \\in \\mathbb{N}$と$D_0 := \\det G_0 \\in \\mathbb{N}$に対し、<!--ref:hermitian-lattices#thm-62-2|第{n}章 §{n}.3 定理 {n}.2-->[第62章 §62.3 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (2)と補題 63.1より、任意の$L \\in \\operatorname{Gen}(L_0)$はある$\\mathbb{Z}$-基底$\\mathcal{W}$で$G = S \\in \\mathcal{F}_r(D_0)$（有限代表集合）を満たし、各$S$に対する$(M_1, \\dots, M_{2d_0})$の候補集合$\\mathcal{M}(S)$も命題 63.1 (1)より有限である。

$2$つの格子$L_1, L_2 \\in \\operatorname{Gen}(L_0)$が基底$\\mathcal{W}_1 = (w_{1, a}), \\mathcal{W}_2 = (w_{2, a})$で同じ$S \\in \\mathcal{F}_r(D_0)$と$(M_1, \\dots, M_{2d_0}) \\in \\mathcal{M}(S)$を持てば、$\\varphi(w_{1, a}) := w_{2, a}$が定める$\\mathbb{Z}$-加群同型$\\varphi\\colon L_1 \\xrightarrow{\\sim} L_2$は$B$と全$\\omega_s$倍を保つため、命題 63.1 (2)より$L_1 \\cong L_2$となる。ゆえに

$$
\\#\\bigl(\\operatorname{Gen}(L_0)/{\\cong}\\bigr) \\le \\sum_{S \\in \\mathcal{F}_r(D_0)} \\#\\mathcal{M}(S) < \\infty
$$

を得る。

**(3)**
<!--ref:hermitian-lattices#thm-62-2|第{n}章 定理 {n}.2-->[第62章 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (2)より各$L \\in \\operatorname{Gen}(L_0)$上に法$N$の合同レベル構造が存在するため$X(L_0; N)$は非空である。(2)より$\\operatorname{Gen}(L_0)/{\\cong}$の代表格子$L_1, \\dots, L_m$（各固定$\\mathbb{Z}$-基底$\\mathcal{W}_j$）をとれる。任意の組$(L, \\eta)$に対して$g(L) = L_j$となる$j$と$g \\in \\mathrm{U}(V, h)$をとると、$g$が$h, B$と$\\mathcal{O}_E$-作用を保つため$\\eta' := \\eta \\circ \\overline{g}^{-1}\\colon L_j/NL_j \\xrightarrow{\\sim} L_0/NL_0$は$L_j$上の法$N$の合同レベル構造になり、$(L, \\eta) \\cong (L_j, \\eta')$が成り立つ（$g$の選び方を$\\operatorname{Aut}(L_j)$の元だけ変えても同じ類を与える）。各$L_j$上のレベル構造は基底$(\\mathcal{W}_j, \\mathcal{U})$に関する行列$\\overline{P} \\in \\mathrm{GL}_r(\\mathbb{Z}/N\\mathbb{Z})$で決まり高々$N^{r^2}$個であるから、$\\#X(L_0; N) \\le m N^{r^2} < \\infty$である。$\\blacksquare$

こうして整数環$\\mathcal{O}_E$が単項イデアル整域とは限らず、格子が$\\mathcal{O}_E$-自由基底を持たない一般のCM体上でも、総正定値性により$\\mathbb{Z}^r$上の正定値整対称行列と作用行列の有界性へ帰着して、自己同型群・属の類数・合同レベル付き類集合の有限性が従う。ただし定理 63.1 が与える一般的な上界をたとえば$\\mathbb{Z}$-階数$r = 4$・トレース行列式$D_0 = 400$にそのまま当てはめると、<!--ref:hermitian-class-finiteness#lem-63-1|§{n}.1 補題 {n}.1-->[§63.1 補題 63.1](#lem-63-1)<!--/ref-->の初段だけでも最小値$a$の範囲は$1 \\le a \\le \\lfloor 16 \\cdot 400^{1/4}\\rfloor = \\lfloor 16\\sqrt{20}\\rfloor = 71$に広がり、各$a$ごとに剰余代表$\\mathbf{b}_2 \\in \\{0, \\dots, a - 1\\}^3$の$a^3$通りと階数$3$・行列式$a^2 D_0$の候補集合$\\mathcal{F}_3(a^2 D_0)$、さらに<!--ref:hermitian-class-finiteness#prop-63-1|§{n}.2 命題 {n}.1-->[§63.2 命題 63.1](#prop-63-1)<!--/ref--> (1)の作用行列候補$\\#\\mathcal{M}(S)$を足し上げることになり、法$N = 2$のレベル構造の粗い上界$N^{r^2} = 2^{16} = 65536$倍も大きく膨らむ。有限個であると保証することと、具体的な属の類や自己同型群を過不足なく決定することの間にはなお大きな隔たりがあり、それを次節で解決しよう。

---

<a id="sec-63-4"></a>
## §63.4 ガウス格子の属の完全分類と自己同型群の位数

::: prereq
### ガウス整数環の単項イデアル性と単元群 | <!--ref:dedekind-hecke#lem-56-1|第{n}章 補題 {n}.1-->[第56章 補題 56.1](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-1)<!--/ref-->
$\\mathbb{Z}[i]$のすべての非零イデアルが単項イデアルであること、および単元群$\\mathbb{Z}[i]^\\times = \\{\\pm 1, \\pm i\\}$。

### 属の不変量とガウス格子$L_1, L_2$の構成 | <!--ref:hermitian-lattices#thm-62-1|第{n}章 定理 {n}.1-->[第62章 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref-->・<!--ref:hermitian-lattices#thm-62-2|定理 {n}.2-->[定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref-->・<!--ref:hermitian-lattices#sec-62-3|§{n}.3-->[§62.3](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-3)<!--/ref-->
格子の自由$\\mathbb{Z}$-基底、共通定数$c_0$の整性と行列式一致$\\det G = \\det G_0$、および同じ属に属する非同型なガウス格子$L_1, L_2$の構成。

### エルミート格子の類数と自己同型群の一般有限性 | <!--ref:hermitian-class-finiteness#thm-63-1|§{n}.3 定理 {n}.1-->[§63.3 定理 63.1](#thm-63-1)<!--/ref-->
固定した属$\\operatorname{Gen}(L_0)$の類数と各格子の自己同型群$\\operatorname{Aut}(L)$が有限であること。
:::

<!--ref:hermitian-class-finiteness#thm-63-1|§{n}.3 定理 {n}.1-->[§63.3 定理 63.1](#thm-63-1)<!--/ref-->により、<!--ref:hermitian-lattices#sec-62-3|第{n}章 §{n}.3-->[第62章 §62.3](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-3)<!--/ref-->で構成したガウス数体$E = \\mathbb{Q}(i)$上の共通例

$$
\\begin{aligned}
V &= E^2, \\qquad h(\\mathbf{x}, \\mathbf{y}) = \\mathbf{x}^* H_1 \\mathbf{y}, \\qquad H_1 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 5 \\end{pmatrix}, \\\\
L_1 &= \\mathbb{Z}[i]e_1 \\oplus \\mathbb{Z}[i]e_2, \\qquad L_2 = C L_1, \\qquad H_2 = \\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix}
\\end{aligned}
$$

についても、属$\\operatorname{Gen}(L_1)$の類数と自己同型群$\\operatorname{Aut}(L_j)$が有限であることは保証された。しかし、互いに非同型な候補$L_1, L_2 \\in \\operatorname{Gen}(L_1)$を$2$つ構成したという事実だけでは$\\#\\bigl(\\operatorname{Gen}(L_1)/{\\cong}\\bigr) \\ge 2$という下界しか分からず、この$2$つで属全体が尽くされたとは言えない。実際、$L_2 = C L_1$は分母$3$の行列$C$のみで定め（分母$7$の$C'$は$p = 3$での局所同型を確かめるために用いた）$1$つの格子にすぎないから、たとえば$11$や$13$など別の素数を分母にもつ変換から$L_1$にも$L_2$にも同型でない第$3$の格子$L_3 \\in \\operatorname{Gen}(L_1)$が現れない保証はまだどこにもなく、前節末で見た一般上界（$r = 4,\\ D_0 = 400$で初段の$a \\le 71$）からも類の個数は絞り込めない。しかも後続章で属全体にわたる重み付き和を組む際、もし第$3$の類を見落としたり各類の自己同型群の位数を誤ったりすれば、和の項数も重みも変わってしまう。

そこで本節では、$\\mathbb{Z}[i]$の単項イデアル性を活かして$2 \\times 2$エルミート行列の簡約を直接実行し、$\\operatorname{Gen}(L_1)$が$L_1, L_2$のちょうど$2$類に尽きることと両者の自己同型群の位数を決定する。

<a id="prop-63-2"></a>
> **命題 63.2（ガウス格子$\\operatorname{Gen}(L_1)$の$2$類への完全分類と自己同型群の位数）**
> ガウス数体$E = \\mathbb{Q}(i)$（$\\mathcal{O}_E = \\mathbb{Z}[i]$）上の総正定値エルミート空間$V = E^2$、$h(\\mathbf{x}, \\mathbf{y}) = \\mathbf{x}^* H_1 \\mathbf{y}$（$H_1 = \\operatorname{diag}(1, 5)$）と上記の格子$L_1, L_2 = C L_1 \\in \\operatorname{Gen}(L_1)$（基底$(f_1, f_2) = (e_1, e_2)C$に関するグラム行列$H_2 = \\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix}$）について次が成り立つ。
>
> 1. **$\\mathbb{Z}[i]$-自由性と属の完全分類**
>    $V$内の任意の$\\mathbb{Z}[i]$-格子$L \\subset V$は階数$2$の自由$\\mathbb{Z}[i]$-加群である。さらに任意の$L \\in \\operatorname{Gen}(L_1)$は$L \\cong L_1$または$L \\cong L_2$を満たし、属$\\operatorname{Gen}(L_1)$の大域等長同型類は互いに非同型なちょうど$2$類に尽きる：
>
>    $$
>    \\operatorname{Gen}(L_1) / {\\cong} = \\bigl\\{[L_1], [L_2]\\bigr\\}, \\qquad \\#\\bigl(\\operatorname{Gen}(L_1) / {\\cong}\\bigr) = 2.
>    $$
>
> 2. **自己同型群の決定と位数**
>    $\\boldsymbol{\\mu}_4 := \\mathbb{Z}[i]^\\times = \\{\\pm 1, \\pm i\\}$とおく。標準基底$(e_1, e_2)$に関する$\\operatorname{Aut}(L_1)$の表現行列は対角行列$\\operatorname{diag}(x_1, y_2)$（$x_1, y_2 \\in \\boldsymbol{\\mu}_4$）の$16$個、基底$(f_1, f_2)$に関する$\\operatorname{Aut}(L_2)$の表現行列は$x_1 I_2$および$x_1 \\begin{pmatrix} 1 & 1 \\\\ 0 & -1 \\end{pmatrix}$（$x_1 \\in \\boldsymbol{\\mu}_4$）の$8$個であり、位数はそれぞれ
>
>    $$
>    \\#\\operatorname{Aut}(L_1) = 16, \\qquad \\#\\operatorname{Aut}(L_2) = 8
>    $$
>
>    である（群としては$\\operatorname{Aut}(L_1) \\cong \\boldsymbol{\\mu}_4 \\times \\boldsymbol{\\mu}_4$、$\\operatorname{Aut}(L_2) \\cong \\boldsymbol{\\mu}_4 \\times \\boldsymbol{\\mu}_2$）。

**証明.**
**第1段階：任意の$\\mathbb{Z}[i]$-格子の自由性とグラム行列の行列式$\\det H = 5$**
まず$V = E^2$内の任意の$\\mathbb{Z}[i]$-格子$L \\subset V$が階数$2$の自由$\\mathbb{Z}[i]$-加群（$L = \\mathbb{Z}[i]w_1 \\oplus \\mathbb{Z}[i]w_2$）になることを確かめる。第$2$座標への射影$\\pi_2\\colon E^2 \\to E$をとると、$L$は有限生成$\\mathbb{Z}[i]$-加群かつ$E \\cdot L = E^2$ゆえ$\\pi_2(L)$は$E$の非零の有限生成$\\mathbb{Z}[i]$-部分加群である。生成元の分母の公倍数$d \\in \\mathbb{N}$を掛けると$d\\,\\pi_2(L)$は$\\mathbb{Z}[i]$の非零イデアルとなるため、<!--ref:dedekind-hecke#lem-56-1|第{n}章 補題 {n}.1-->[第56章 補題 56.1](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-1)<!--/ref--> (1)より$d\\,\\pi_2(L) = \\alpha_0\\mathbb{Z}[i]$（$\\alpha_0 \\ne 0$）、すなわち$\\pi_2(L) = \\alpha\\mathbb{Z}[i]$（$\\alpha := \\alpha_0/d \\in E^\\times$）を得る。

$\\pi_2(w_2) = \\alpha$なる$w_2 \\in L$をとる。$E \\cdot L = E^2$より$L \\not\\subseteq E w_2$ゆえ$v_0 \\in L \\setminus E w_2$が存在し、$\\pi_2(v_0) = \\beta_0 \\alpha$（$\\beta_0 \\in \\mathbb{Z}[i]$）とおけば$v_0 - \\beta_0 w_2 \\in \\bigl(L \\cap (E \\times \\{0\\})\\bigr) \\setminus \\{0\\}$となる。また任意の$v \\in L$で$\\pi_2(v) = \\beta\\alpha$（$\\beta \\in \\mathbb{Z}[i]$）とすれば$v - \\beta w_2 \\in L \\cap (E \\times \\{0\\})$である。<!--ref:hermitian-lattices#thm-62-1|第{n}章 定理 {n}.1-->[第62章 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref--> (2)より$L$は有限生成自由$\\mathbb{Z}$-加群であり、$L \\cap (E \\times \\{0\\})$はその部分群ゆえ有限生成$\\mathbb{Z}$-加群（したがって有限生成$\\mathbb{Z}[i]$-加群）である。分母を払って再び<!--ref:dedekind-hecke#lem-56-1|第{n}章 補題 {n}.1-->[第56章 補題 56.1](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-1)<!--/ref--> (1)を用いれば$L \\cap (E \\times \\{0\\}) = \\mathbb{Z}[i]w_1$（$w_1 \\ne 0$）となり、$L = \\mathbb{Z}[i]w_1 \\oplus \\mathbb{Z}[i]w_2$を得る。

いま$L \\in \\operatorname{Gen}(L_1)$と仮定する。$H_1 \\in M_2(\\mathbb{Z}[i])$より$c_0 = 1$が許容されるため、<!--ref:hermitian-lattices#thm-62-2|第{n}章 定理 {n}.2-->[第62章 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (2)から$h(L, L) \\subseteq \\mathbb{Z}[i]$が成り立つ。すなわち$\\mathbb{Z}[i]$-基底$(w_1, w_2)$に関するグラム行列

$$
H = \\begin{pmatrix} a_0 & z_0 \\\\ \\overline{z_0} & c_0' \\end{pmatrix} \\qquad (a_0, c_0' \\in \\mathbb{N},\\ z_0 \\in \\mathbb{Z}[i])
$$

は$M_2(\\mathbb{Z}[i])$に属する。$\\mathbb{Z}$-基底$\\mathcal{W} := (w_1, i w_1, w_2, i w_2)$に関する$L$の表現行列は$G = 2 P_H$（$P_H = \\begin{pmatrix} a_0 I_2 & Z \\\\ {}^t Z & c_0' I_2 \\end{pmatrix}$）であり、$z_0 = x + iy$のブロック$Z = \\begin{pmatrix} x & -y \\\\ y & x \\end{pmatrix}$が\${}^t Z Z = \\lvert z_0\\rvert^2 I_2$を満たすため、ブロック消去により

$$
\\begin{aligned}
\\det P_H
&= \\det(a_0 I_2)\\,\\det\\!\\left(c_0' I_2 - \\frac{1}{a_0}{}^t Z Z\\right) \\\\
&= a_0^2 \\left(c_0' - \\frac{\\lvert z_0\\rvert^2}{a_0}\\right)^2 \\\\
&= (\\det H)^2
\\end{aligned}
$$

を得る。参照格子$L_1$（$\\mathbb{Z}$-基底$\\mathcal{U} = (e_1, i e_1, e_2, i e_2)$）の表現行列$G_0 = 2 P_{H_1}$に対する<!--ref:hermitian-lattices#thm-62-2|第{n}章 定理 {n}.2-->[第62章 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (2)の等式$\\det G = \\det G_0 = 16(\\det H_1)^2 = 400$と$\\det G = 16 \\det P_H = 16(\\det H)^2$から$(\\det H)^2 = 25$となる。さらに$h$の総正定値性より非零ベクトル$\\mathbf{v} := {}^t(-z_0/a_0, 1) \\in E^2 \\setminus \\{\\mathbf{0}\\}$に対して

$$
\\mathbf{v}^* H \\mathbf{v}
= a_0\\left\\lvert -\\frac{z_0}{a_0} + \\frac{z_0}{a_0}\\right\\rvert^2 + \\frac{\\det H}{a_0}
= \\frac{\\det H}{a_0} > 0
$$

が成り立つため、$a_0 > 0$から$\\det H > 0$、すなわち$\\det H = 5$が確定する。

**第2段階：$\\mathbb{Z}[i]$上の簡約によるちょうど$2$類の完全分類**
非空集合$\\{h(v, v) : v \\in L \\setminus \\{0\\}\\} \\subseteq \\mathbb{N}$の最小値$a := h(v_1, v_1)$を達成する$v_1 = \\alpha w_1 + \\beta w_2 \\in L \\setminus \\{0\\}$（$\\alpha, \\beta \\in \\mathbb{Z}[i]$）をとる。<!--ref:dedekind-hecke#lem-56-1|第{n}章 補題 {n}.1-->[第56章 補題 56.1](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-1)<!--/ref--> (1)よりイデアル$(\\alpha, \\beta)\\mathbb{Z}[i] = \\delta\\mathbb{Z}[i]$と表せ、もし$\\delta \\notin \\mathbb{Z}[i]^\\times$（すなわち$\\lvert\\delta\\rvert^2 \\ge 2$）なら$\\delta^{-1} v_1 = (\\alpha/\\delta)w_1 + (\\beta/\\delta)w_2 \\in L \\setminus \\{0\\}$の値が$\\lvert\\delta\\rvert^{-2} a < a$となって最小性に反する。ゆえに$\\delta \\in \\mathbb{Z}[i]^\\times$であり、ある$\\gamma, \\eta \\in \\mathbb{Z}[i]$で$\\alpha\\eta - \\beta\\gamma = 1$を満たすものがとれる。このとき$v_2' := \\gamma w_1 + \\eta w_2 \\in L$とおくと、基底変換行列$\\begin{pmatrix} \\alpha & \\gamma \\\\ \\beta & \\eta \\end{pmatrix} \\in \\mathrm{GL}_2(\\mathbb{Z}[i])$により$(v_1, v_2')$は$L$の$\\mathbb{Z}[i]$-基底となる。

続いて$h(v_1, v_2')/a$の実部と虚部をそれぞれ最も近い整数に丸めたガウス整数を$-q \\in \\mathbb{Z}[i]$として$v_2 := v_2' + q v_1$とおく。すると$z := h(v_1, v_2) = h(v_1, v_2') + q a = z_1 + i z_2 \\in \\mathbb{Z}[i]$（$z_1, z_2 \\in \\mathbb{Z}$）は$\\lvert z_1\\rvert \\le \\frac{a}{2}$かつ$\\lvert z_2\\rvert \\le \\frac{a}{2}$（よって$\\lvert z\\rvert^2 = z_1^2 + z_2^2 \\le \\frac{a^2}{2}$）を満たす。基底$(v_1, v_2)$に関するグラム行列は

$$
H' = \\begin{pmatrix} a & z \\\\ \\overline{z} & c \\end{pmatrix} \\qquad \\bigl(c := h(v_2, v_2) \\ge a\\bigr)
$$

となり、$(w_1, w_2)$から$(v_1, v_2)$への基底変換行列$Q \\in \\mathrm{GL}_2(\\mathbb{Z}[i])$の行列式は単元ゆえ$\\lvert\\det Q\\rvert = 1$、したがって$\\det H' = \\lvert\\det Q\\rvert^2 \\det H = 5$である。よって

$$
5 = ac - \\lvert z\\rvert^2 \\ge a^2 - \\frac{a^2}{2} = \\frac{a^2}{2}
$$

すなわち$a^2 \\le 10$となり、$a \\in \\{1, 2, 3\\}$に限られる。それぞれを調べる。

- **$a = 3$のとき**：$\\lvert z_1\\rvert, \\lvert z_2\\rvert \\le \\frac{3}{2}$かつ$z_1, z_2 \\in \\mathbb{Z}$より$\\lvert z_1\\rvert, \\lvert z_2\\rvert \\le 1$ゆえ$\\lvert z\\rvert^2 \\le 2$である。ところが$c \\ge 3$より$5 = 3c - \\lvert z\\rvert^2 \\ge 9 - 2 = 7$となり矛盾するため、$a = 3$は起こらない。
- **$a = 1$のとき**：$\\lvert z_1\\rvert, \\lvert z_2\\rvert \\le \\frac{1}{2}$より$z = 0$、よって$c = 5$となり$H' = H_1$を得る。このとき$e_j \\mapsto v_j$（$j = 1, 2$）を$E$-線形に延ばした写像$g \\in \\mathrm{GL}_E(V)$はグラム行列が等しいことから$h$を保ち、$g(L_1) = L$すなわち$L \\cong L_1$を与える。
- **$a = 2$のとき**：$\\lvert z_1\\rvert, \\lvert z_2\\rvert \\le 1$より$\\lvert z\\rvert^2 \\in \\{0, 1, 2\\}$である。$2c - \\lvert z\\rvert^2 = 5$を偶奇で見ると$\\lvert z\\rvert^2 = 1$（すなわち$z \\in \\mathbb{Z}[i]^\\times$）かつ$c = 3$に限られる。そこで基底を$(v_1, z^{-1}v_2)$に取り替えると$h(v_1, z^{-1}v_2) = z^{-1}z = 1$および$h(z^{-1}v_2, z^{-1}v_2) = \\lvert z\\rvert^{-2} c = 3$よりグラム行列は$H_2$に一致する。同じ空間$(V, h)$内で$L_2$の基底$(f_1, f_2) = (e_1, e_2)C$に関するグラム行列も$H_2$であるため、$f_1 \\mapsto v_1,\\ f_2 \\mapsto z^{-1}v_2$を$E$-線形に延ばした写像が$g \\in \\mathrm{U}(V, h)$（$g(L_2) = L$）、すなわち$L \\cong L_2$を与える。

<!--ref:hermitian-lattices#sec-62-3|第{n}章 §{n}.3-->[第62章 §62.3](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-3)<!--/ref-->で既に証明した通り$L_1 \\not\\cong L_2$であるから、属$\\operatorname{Gen}(L_1)$はちょうど$2$類$\\operatorname{Gen}(L_1)/{\\cong} = \\{[L_1], [L_2]\\}$に尽きる。

**第3段階：自己同型群$\\operatorname{Aut}(L_1), \\operatorname{Aut}(L_2)$の完全決定**
$g \\in \\operatorname{Aut}(L_1)$は標準基底$(e_1, e_2)$上の表現行列$U \\in \\mathrm{GL}_2(\\mathbb{Z}[i])$であって$U^* H_1 U = H_1$を満たすものと$1$対$1$に対応する。第$1$列\${}^t(x_1, y_1) \\in \\mathbb{Z}[i]^2$は$(1, 1)$成分から$\\lvert x_1\\rvert^2 + 5\\lvert y_1\\rvert^2 = 1$を満たすため、$y_1 = 0$かつ$x_1 \\in \\mathbb{Z}[i]^\\times = \\{\\pm 1, \\pm i\\}$（$4$通り）に限られる。第$2$列\${}^t(x_2, y_2) \\in \\mathbb{Z}[i]^2$は$(1, 2)$成分の条件$\\overline{x_1} x_2 + 5\\overline{y_1} y_2 = \\overline{x_1} x_2 = 0$から$x_2 = 0$、$(2, 2)$成分の条件$5\\lvert y_2\\rvert^2 = 5$から$y_2 \\in \\{\\pm 1, \\pm i\\}$（$4$通り）に定まる。逆にこれら$16$個の対角行列$\\operatorname{diag}(x_1, y_2)$はすべて$U^* H_1 U = H_1$と$\\det U = x_1 y_2 \\in \\mathbb{Z}[i]^\\times$を満たすから、$\\#\\operatorname{Aut}(L_1) = 16$（群としては$\\boldsymbol{\\mu}_4 \\times \\boldsymbol{\\mu}_4$）である。

同様に$g \\in \\operatorname{Aut}(L_2)$は$L_2$の$\\mathbb{Z}[i]$-基底$(f_1, f_2) = (e_1, e_2)C$に関する表現行列$U \\in \\mathrm{GL}_2(\\mathbb{Z}[i])$であって$U^* H_2 U = H_2$を満たすものと$1$対$1$に対応する（標準基底$(e_1, e_2)$上では$C U C^{-1}$にあたる）。第$1$列\${}^t(x_1, y_1) \\in \\mathbb{Z}[i]^2$は$(1, 1)$成分より

$$
2\\left\\lvert x_1 + \\frac{y_1}{2}\\right\\rvert^2 + \\frac{5}{2}\\lvert y_1\\rvert^2 = 2
$$

を満たすため、$y_1 \\ne 0$なら左辺$\\ge \\frac{5}{2} > 2$となり不適であり、$y_1 = 0$かつ$x_1 \\in \\{\\pm 1, \\pm i\\}$（$4$通り）に限られる。そこで$U = x_1 U_0$とおくと、$U_0 \\in \\mathrm{GL}_2(\\mathbb{Z}[i])$は$U_0^* H_2 U_0 = H_2$と第$1$列\${}^t(1, 0)$を持つ。第$2$列を\${}^t(x, y) \\in \\mathbb{Z}[i]^2$とおくと、$\\det U_0 = y \\in \\mathbb{Z}[i]^\\times$（すなわち$y \\in \\{\\pm 1, \\pm i\\}$）であり、かつ$U_0^* H_2 U_0 = H_2$の$(1, 2)$成分から

$$
(1, 0)\\, H_2 \\begin{pmatrix} x \\\\ y \\end{pmatrix} = 2x + y = 1
$$

が成り立つ。これを満たす$x = \\frac{1 - y}{2} \\in \\mathbb{Z}[i]$が存在するのは$y \\in \\{\\pm 1, \\pm i\\}$のうち$y = 1$（$x = 0$）と$y = -1$（$x = 1$）の$2$通りだけであり、どちらでも$(2, 2)$成分は$2\\lvert x\\rvert^2 + 2\\operatorname{Re}(\\overline{x}y) + 3\\lvert y\\rvert^2 = 3$（$x = 0, y = 1$で$3$、$x = 1, y = -1$で$2 - 2 + 3 = 3$）と一致する。よって$\\operatorname{Aut}(L_2)$の$(f_1, f_2)$に関する表現行列は次のちょうど$8$個となる：

$$
\\begin{aligned}
&x_1 \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}, \\\\
&x_1 \\begin{pmatrix} 1 & 1 \\\\ 0 & -1 \\end{pmatrix} \\qquad \\bigl(x_1 \\in \\{\\pm 1, \\pm i\\}\\bigr).
\\end{aligned}
$$

ここで非自明な行列$S := \\begin{pmatrix} 1 & 1 \\\\ 0 & -1 \\end{pmatrix}$は$S^2 = I_2$を満たし、スカラー行列$x_1 I_2$と可換で$\\boldsymbol{\\mu}_4 I_2 \\cap \\{I_2, S\\} = \\{I_2\\}$であるから、$\\#\\operatorname{Aut}(L_2) = 8$（群としては$\\boldsymbol{\\mu}_4 \\times \\boldsymbol{\\mu}_2$）が従い、命題のすべてが示された。$\\blacksquare$

命題 63.2 により、同じ属$\\operatorname{Gen}(L_1)$に属する$2$つの類$[L_1], [L_2]$の間でも、自己同型群の位数は$16$と$8$で$2$倍も異なることが確定した（別の行列式での分類や合同レベルによる安定化群$\\operatorname{Aut}(L_j, \\eta)$の位数は<!--ex:hermitian-class-finiteness#exr-63-2|問題 {n}.2-->[問題 63.2](../exercises/ex63.md#exr-63-2)<!--/ex-->で検算する）。この対称性の大きさを逆数にとった各類の重み（**質量**）は

$$
\\frac{1}{\\#\\operatorname{Aut}(L_1)} = \\frac{1}{16}, \\qquad \\frac{1}{\\#\\operatorname{Aut}(L_2)} = \\frac{1}{8}
$$

となり、属全体の総質量は$\\frac{1}{16} + \\frac{1}{8} = \\frac{3}{16}$となる。たとえば$2$つの類$([L_1], [L_2])$の上に組$(2, -1)$を置いたとき、重みを付けない単純和は$2 + (-1) = 1 \\ne 0$であるが、この質量$\\frac{1}{16}, \\frac{1}{8}$を掛けて足した定数組$(1, 1)$との重み付き内積は$\\frac{2}{16} - \\frac{1}{8} = 0$となってちょうど打ち消し合う。また<!--ref:hermitian-lattices#sec-62-3|第{n}章 §{n}.3-->[第62章 §62.3](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-3)<!--/ref-->で求めた$h(x, x) = 1$のベクトル本数（$L_1$で$4$本、$L_2$で$0$本）も、質量$\\frac{1}{16}, \\frac{1}{8}$で重み付けすると$\\frac{4}{16} + \\frac{0}{8} = \\frac{1}{4}$、総質量$\\frac{3}{16}$で割った属平均は$\\frac{4}{3}$となる。

こうして一般の属における類の有限性（<!--ref:hermitian-class-finiteness#thm-63-1|定理 {n}.1-->[定理 63.1](#thm-63-1)<!--/ref-->）と、ガウス格子の$2$類および自己同型群の位数$16, 8$（<!--ref:hermitian-class-finiteness#prop-63-2|命題 {n}.2-->[命題 63.2](#prop-63-2)<!--/ref-->）が揃ったが、ここで一つ肝心な疑問が残る。なぜ、ただ二つの数の平均を取らず、自己同型が多い$L_1$の側を$\\frac{1}{16}$と軽く、少ない$L_2$の側を$\\frac{1}{8}$と重く数えるのだろうか。格子に法$N$などの印を細かく付け直すと一つの類が複数の類に分かれたり自己同型が減ったりするが、印を細かく付け直しても同じ関数から同じ和を得たいとき、この逆数の重みはどう働くのか。次章<!--ch:algebraic-automorphic-forms-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->では各素数の局所同型を束ねて印付きの類と有限次元の関数空間を定め、とくに印を付けない場合には<!--ref:algebraic-automorphic-forms#sec-64-3|第{n}章 §{n}.3-->[第64章 §64.3](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-3)<!--/ref-->で上の$2$類$[L_1], [L_2]$と位数$16, 8$がそのまま受け取られる。続く<!--ch:mass-inner-product-theta-->[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->では印を細かく付け直しても値が変わらない重み付き内積を組み立て（<!--ref:mass-inner-product-theta#sec-65-1|§{n}.1-->[§65.1](./ch65-mass-inner-product-and-genus-theta.md#sec-65-1)<!--/ref-->）、組$(2, -1)$における$\\frac{2}{16} - \\frac{1}{8} = 0$の打ち消しを上半平面のテータ級数の定数項消滅と変換則へ結び付ける（<!--ref:mass-inner-product-theta#sec-65-3|§{n}.3-->[§65.3](./ch65-mass-inner-product-and-genus-theta.md#sec-65-3)<!--/ref-->）。

::: tip ここを覚えておこう（後の章への伏線）：法$N$の印と$\\mathbb{Z}_p$への持ち上げ
本章の$X(L_0; N)$は法$N$の剰余環上の合同条件のみで定めたため、<!--ref:hermitian-lattices#sec-62-2|第{n}章 §{n}.2-->[第62章 §62.2](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-2)<!--/ref-->で見た$x^2 \\equiv 9 \\pmod{2^m}$の例と同様に、すべての合同レベル構造$\\eta$が各素数$p$での$\\mathbb{Z}_p$上の局所同型へ持ち上がるとは限らない。次章<!--ch:algebraic-automorphic-forms-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->の<!--ref:algebraic-automorphic-forms#sec-64-1|§{n}.1-->[§64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-1)<!--/ref-->では法$4$で持ち上がらない具体例を確かめ、各素数の局所同型から来る印だけを扱う。
:::

---

<a id="sec-63-5"></a>
## §63.5 演習問題

---

<a id="col-63-01"></a>
::: info 章末余白コラム：ガウスの属の表とジーゲルの重み付き平均
#### 1. 1801年の表にある同じ属の二つの形式

同じ属に大域非同型な類が共存する現象は、二元二次形式の理論で古くから知られていた。**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）の1801年の主著『整数論研究』（*Disquisitiones Arithmeticae*, [\`[Gau1801]\`](../references/bibliography.md#bib-gau1801)）第5部第231項では、二次形式$ax^2 + 2bxy + cy^2$を行列式$1$の整数変換（$\\mathrm{SL}_2(\\mathbb{Z})$）による**固有同値**で分類しており、ガウスの行列式$b^2 - ac = -161$の同じ属の表の先頭に$x^2 + 161y^2$と$2x^2 + 2xy + 81y^2$の$2$つが掲げられている。

ここで挙げる$2$つを行列$A_1 := \\begin{pmatrix} 1 & 0 \\\\ 0 & 161 \\end{pmatrix}$と$A_2 := \\begin{pmatrix} 2 & 1 \\\\ 1 & 81 \\end{pmatrix}$で表せば、$x^2 + 161y^2$は$(\\pm 1, 0)$で$1$を表す一方、$2x^2 + 2xy + 81y^2 = 2\\bigl(x + \\frac{y}{2}\\bigr)^2 + \\frac{161}{2}y^2$は$1$を表さないため、行列式$\\pm 1$を許す$\\mathrm{GL}_2(\\mathbb{Z})$でも異なる類をなす。ところが、行列式$1$の有理行列

$$
\\begin{aligned}
P &:= \\frac{1}{9}\\begin{pmatrix} 1 & -80 \\\\ 1 & 1 \\end{pmatrix}, \\\\
P' &:= \\frac{1}{11}\\begin{pmatrix} 9 & -76 \\\\ 1 & 5 \\end{pmatrix}
\\end{aligned}
$$

を計算すると、ともに\${}^t P A_1 P = A_2$および\${}^t P' A_1 P' = A_2$が成り立つ。$P$は分母が$3^2$のみ、$P'$は分母が$11$のみであるため、$p \\ne 3$では$P \\in \\mathrm{GL}_2(\\mathbb{Z}_p)$が、$p = 3$では$P' \\in \\mathrm{GL}_2(\\mathbb{Z}_3)$が$A_1$と$A_2$を結び、すべての素数冪を法として同じ形になる。

なお行列$P, P'$と$\\mathbb{Z}_p$によるこの検算は本編<!--ref:hermitian-lattices#sec-62-3|第{n}章 §{n}.3-->[第62章 §62.3](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-3)<!--/ref-->の方法に合わせて補った現代的な確認であり、ガウス自身は$p$進整数環ではなく各二次形式が表す数の平方剰余などの指標によって類を属へ整理していた。

#### 2. ジーゲルの重み付き平均と何が分からないか

では、同じ属に属する有限個の類を並べたとき、それぞれの格子が持つベクトルの本数のばらつきはどのように扱われるのだろうか。ドイツの数学者**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）は1935年の論文[\`[Sie1935]\`](../references/bibliography.md#bib-sie1935)で、正定値整二次形式の属にわたる表現数の重み付き平均と、各素点での局所密度との関係を明らかにした。そこでは同じ属に属する各類を、その二次形式の自己同型群の位数の逆数で重み付けして表現数を平均する。

これにならい、本編<!--ref:hermitian-lattices#sec-62-3|第{n}章 §{n}.3-->[第62章 §62.3](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-3)<!--/ref-->のガウス格子$L_1, L_2$ではエルミート格子の自己同型群$\\operatorname{Aut}(L_j)$（本編<!--ref:hermitian-class-finiteness#sec-63-4|§{n}.4-->[§63.4](#sec-63-4)<!--/ref-->の<!--ref:hermitian-class-finiteness#prop-63-2|命題 {n}.2-->[命題 63.2](#prop-63-2)<!--/ref-->で証明した通り$\\operatorname{Gen}(L_1)$はこの$2$類に尽き、$\\#\\operatorname{Aut}(L_1) = 16,\\ \\#\\operatorname{Aut}(L_2) = 8$）を用い、$h(x, x) = 1$を表すベクトル数（$L_1$で$4$本、$L_2$で$0$本）の重み付き平均を計算すると

$$
\\frac{\\dfrac{4}{16} + \\dfrac{0}{8}}{\\dfrac{1}{16} + \\dfrac{1}{8}} = \\frac{4}{3}
$$

となる。しかしこの平均値$\\frac{4}{3}$だけからは、実際の$4$本が$L_1$に偏り$L_2$では$0$本になるという個々の類ごとの内訳までは分からない。そこで<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->では、類集合上の関数全体に体積$1$（$\\operatorname{vol}(K) = 1$）の場合の重み$1/\\#\\Gamma_x$（一般には$\\operatorname{vol}(K)/\\#\\Gamma_x$）をもつ内積空間を組み、個々の類の差を保型形式として捉え直すことになる。
:::
`,a=`# 第<!--chnum:hermitian-class-finiteness-->63<!--/chnum-->章 演習問題

<a id="exr-63-1"></a>
### 問題 63.1（計算・証明｜★★★）
階数$2$・行列式$4$の正定値整対称形式の分類と、合同レベル構造を保つ自己同型群の役割について、次の各問に答えよ。

1. 行列式$\\det S = 4$を満たす$2 \\times 2$正定値対称整数行列$S \\in M_2(\\mathbb{Z})$は、$\\mathrm{GL}_2(\\mathbb{Z})$-合同同値類（$\\{{}^t U S U : U \\in \\mathrm{GL}_2(\\mathbb{Z})\\}$）として

   $$
   \\begin{aligned}
   S_1 &:= \\begin{pmatrix} 1 & 0 \\\\ 0 & 4 \\end{pmatrix}, \\\\
   S_2 &:= \\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}
   \\end{aligned}
   $$

   のちょうど$2$類に限られることを、<!--ref:hermitian-class-finiteness#lem-63-1|第{n}章 補題 {n}.1-->[第63章 補題 63.1](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#lem-63-1)<!--/ref-->の簡約法に従って証明せよ。
2. $S_2 = \\operatorname{diag}(2, 2)$の直交群$\\mathrm{O}_{\\mathbb{Z}}(S_2) := \\{U \\in \\mathrm{GL}_2(\\mathbb{Z}) : {}^t U S_2 U = S_2\\}$および主合同部分群$\\mathrm{O}_{\\mathbb{Z}}(S_2; N) := \\{U \\in \\mathrm{O}_{\\mathbb{Z}}(S_2) : U \\equiv I_2 \\pmod N\\}$の位数を、$N = 1, 2, 3$について求めよ。さらに<!--ref:hermitian-lattices#def-62-4|第{n}章 定義 {n}.4-->[第62章 定義 62.4](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref--> (3)の格子$L \\in \\operatorname{Gen}(L_0)$上の法$N$の合同レベル構造全体の集合を$\\Sigma_N(L)$とおくとき、$\\operatorname{Aut}(L)$の作用による軌道分解から

   $$
   \\sum_{[\\eta] \\subseteq \\Sigma_N(L)} \\frac{1}{\\#\\operatorname{Aut}(L, \\eta)} = \\frac{\\#\\Sigma_N(L)}{\\#\\operatorname{Aut}(L)}
   $$

   が成り立つことを示し、<!--ch:algebraic-automorphic-forms-->[第64章](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->を経て<!--ch:mass-inner-product-theta-->[第65章](../chapters/ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->で導入する重み付き和においてレベルを保つ安定化群$\\operatorname{Aut}(L, \\eta)$を数える理由を説明せよ。

::: details ヒント
1. 最小値$a = \\min_{\\mathbf{x} \\in \\mathbb{Z}^2 \\setminus \\{\\mathbf{0}\\}} {}^t\\mathbf{x} S \\mathbf{x}$を与える原始ベクトルを第1基底にとり、第2基底を$\\pm(\\mathbf{v}_2' + q \\mathbf{v}_1)$で調整して$0 \\le b \\le a/2$かつ$c \\ge a$の簡約形へ移し、行列式$4 = ac - b^2$から$a$を絞ります。
2. \${}^t U S_2 U = S_2$は\${}^t U U = I_2$と同値なので列の長さ$1$の整数ベクトルを調べます。後半は$\\Sigma_N(L)$への$\\operatorname{Aut}(L)$の右作用$\\eta \\cdot g := \\eta \\circ \\overline{g}$における各ファイバーの濃度を安定化群$\\operatorname{Aut}(L, \\eta)$と比べます。
:::

::: details 解答
1. **簡約形への帰着と$2$類への分類**
   非空集合$\\{{}^t\\mathbf{x} S \\mathbf{x} : \\mathbf{x} \\in \\mathbb{Z}^2 \\setminus \\{\\mathbf{0}\\}\\} \\subseteq \\mathbb{N}$の最小値$a := {}^t\\mathbf{v}_1 S \\mathbf{v}_1$を達成する$\\mathbf{v}_1 \\in \\mathbb{Z}^2 \\setminus \\{\\mathbf{0}\\}$は原始的（$\\gcd(v_{11}, v_{12}) = 1$）ゆえ、<!--ref:hermitian-class-finiteness#lem-63-1|第{n}章 補題 {n}.1-->[第63章 補題 63.1](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#lem-63-1)<!--/ref-->と同様に$\\mathbf{v}_1$を第1列とする$U_1 = (\\mathbf{v}_1, \\mathbf{v}_2') \\in \\mathrm{GL}_2(\\mathbb{Z})$で\${}^t U_1 S U_1 = \\begin{pmatrix} a & b_0 \\\\ b_0 & c_0 \\end{pmatrix}$とできる。

   $b_1 := b_0 + q a$が$\\lvert b_1\\rvert \\le \\frac{a}{2}$となる$q \\in \\mathbb{Z}$と符号$\\varepsilon \\in \\{\\pm 1\\}$（$\\varepsilon b_1 \\ge 0$）を選び、$U_2 := \\begin{pmatrix} 1 & q \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & \\varepsilon \\end{pmatrix} \\in \\mathrm{GL}_2(\\mathbb{Z})$を掛けると、第2列は$\\mathbf{v}_2 := \\varepsilon(\\mathbf{v}_2' + q\\mathbf{v}_1) \\ne \\mathbf{0}$へ移り、

   $$
   S' := {}^t(U_1 U_2) S (U_1 U_2) = \\begin{pmatrix} a & b \\\\ b & c \\end{pmatrix}
   \\qquad \\left(0 \\le b \\le \\frac{a}{2},\\quad c \\ge a\\right)
   $$

   を得る（$c = {}^t\\mathbf{v}_2 S \\mathbf{v}_2 \\ge a$）。よって$4 = \\det S' = ac - b^2 \\ge a^2 - \\frac{a^2}{4} = \\frac{3}{4}a^2$から$a^2 \\le \\frac{16}{3} < 6$、すなわち$a \\in \\{1, 2\\}$である。
   - **$a = 1$のとき**：$0 \\le b \\le \\frac{1}{2}$より$b = 0$、$c = 4$となって$S' = S_1$を得る。
   - **$a = 2$のとき**：$0 \\le b \\le 1$で、$b = 1$なら$2c - 1 = 4$となり整数解がなく不適、$b = 0$なら$c = 2$となって$S' = S_2$を得る。

   さらに$\\min_{\\mathbf{x} \\ne \\mathbf{0}} {}^t\\mathbf{x} S_1 \\mathbf{x} = 1 \\ne 2 = \\min_{\\mathbf{x} \\ne \\mathbf{0}} {}^t\\mathbf{x} S_2 \\mathbf{x}$ゆえ$S_1$と$S_2$は$\\mathrm{GL}_2(\\mathbb{Z})$-合同でなく、ちょうど$2$類である。

2. **$\\mathrm{O}_{\\mathbb{Z}}(S_2; N)$の位数**
   $S_2 = 2I_2$より\${}^t U S_2 U = S_2$は\${}^t U U = I_2$と同値である。$U = (\\mathbf{u}_1, \\mathbf{u}_2) \\in M_2(\\mathbb{Z})$では$\\lVert\\mathbf{u}_1\\rVert^2 = 1$より$\\mathbf{u}_1 \\in \\{\\pm\\mathbf{e}_1, \\pm\\mathbf{e}_2\\}$（$4$通り）、$\\mathbf{u}_2$は直交する単位ベクトル（$2$通り）に限られ、全$8$個が符号変更と座標交換の組合せ

   $$
   \\begin{aligned}
   &\\begin{pmatrix} \\pm 1 & 0 \\\\ 0 & \\pm 1 \\end{pmatrix}, \\\\
   &\\begin{pmatrix} 0 & \\pm 1 \\\\ \\pm 1 & 0 \\end{pmatrix}
   \\end{aligned}
   $$

   をなす。よって$\\#\\mathrm{O}_{\\mathbb{Z}}(S_2; 1) = 8$である。$N = 2$では$-1 \\equiv 1 \\pmod 2$かつ$0 \\not\\equiv 1 \\pmod 2$より対角行列$\\operatorname{diag}(\\pm 1, \\pm 1)$の$4$個のみが残り$\\#\\mathrm{O}_{\\mathbb{Z}}(S_2; 2) = 4$、$N = 3$では$-1 \\not\\equiv 1 \\pmod 3$より$I_2$のみが残り$\\#\\mathrm{O}_{\\mathbb{Z}}(S_2; 3) = 1$である。

   **レベルを保つ安定化群を数える理由**
   固定した格子$L \\in \\operatorname{Gen}(L_0)$上のレベル構造集合$\\Sigma_N(L)$に対し、有限群$G_L := \\operatorname{Aut}(L)$（一般には非可換）は右作用$\\eta \\cdot g := \\eta \\circ \\overline{g}$（$g \\in G_L$）を定める。<!--ref:hermitian-lattices#def-62-4|第{n}章 定義 {n}.4-->[第62章 定義 62.4](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref--> (3)より$(L, \\eta) \\cong (L, \\eta')$は$\\eta, \\eta'$が同じ$G_L$-軌道に属することと同値である。

   点$\\eta \\in \\Sigma_N(L)$の安定化群は$\\operatorname{Stab}(\\eta) := \\{g \\in G_L : \\eta \\cdot g = \\eta\\} = \\operatorname{Aut}(L, \\eta)$に一致する。軌道$[\\eta] := \\{\\eta \\cdot g : g \\in G_L\\}$への全射$g \\mapsto \\eta \\cdot g$のファイバーを調べると、任意の$g, g' \\in G_L$に対して

   $$
   \\eta \\cdot g = \\eta \\cdot g' \\iff g(g')^{-1} \\in \\operatorname{Aut}(L, \\eta) \\iff g \\in \\operatorname{Aut}(L, \\eta)\\,g'
   $$

   が成り立つ。右乗法$h \\mapsto h g'$は$\\operatorname{Aut}(L, \\eta)$から右剰余類$\\operatorname{Aut}(L, \\eta)\\,g'$への全単射ゆえ、各ファイバーの濃度はすべて$\\#\\operatorname{Aut}(L, \\eta)$で一定である。したがって$\\#G_L = \\#[\\eta]\\cdot\\#\\operatorname{Aut}(L, \\eta)$が従い、固定した$L$上の全軌道$[\\eta] \\subseteq \\Sigma_N(L)$にわたる和をとれば

   $$
   \\sum_{[\\eta] \\subseteq \\Sigma_N(L)} \\frac{1}{\\#\\operatorname{Aut}(L, \\eta)}
   = \\sum_{[\\eta] \\subseteq \\Sigma_N(L)} \\frac{\\#[\\eta]}{\\#\\operatorname{Aut}(L)}
   = \\frac{\\#\\Sigma_N(L)}{\\#\\operatorname{Aut}(L)}
   $$

   を得る。このようにレベルを保つ安定化群$\\operatorname{Aut}(L, \\eta)$の位数の逆数を各同型類$[(L, \\eta)]$の重みにすると、その$L$の上の相異なる同型類を重複なく数えながら和が$\\#\\Sigma_N(L)/\\#\\operatorname{Aut}(L)$と自然に整合する。大域自己同型$g \\in \\operatorname{Aut}(L)$は各素数でも局所等長ゆえ、<!--ch:algebraic-automorphic-forms-->[第64章](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->で全素数の局所等長へ持ち上がる印の集合に制限しても軌道と安定化群の数え方は同じであり、<!--ch:mass-inner-product-theta-->[第65章](../chapters/ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->ではさらにレベルの体積因子も掛けた重みを用いる。また$L$の$\\mathbb{Z}$-基底に関する有限個の非単位元$g \\in \\operatorname{Aut}(L) \\setminus \\{\\operatorname{id}_V\\}$の表現行列$U_g \\ne I_r$に対し、各$U_g - I_r$の非零成分の絶対値より大きく$N$を選べば$U_g \\not\\equiv I_r \\pmod N$となり、安定化群$\\operatorname{Aut}(L, \\eta)$を自明化できる。$\\blacksquare$
:::

---

<a id="exr-63-2"></a>
### 問題 63.2（計算・証明｜★★★）
ガウス数体$E := \\mathbb{Q}(i)$（$\\mathcal{O}_E = \\mathbb{Z}[i]$）上のエルミート格子について、本編<!--ref:hermitian-class-finiteness#sec-63-4|第{n}章 §{n}.4-->[第63章 §63.4](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->の簡約法と安定化群の計算を別の行列式と合同レベルで確かめる。

1. 行列式$\\det H = 3$を満たす$2 \\times 2$正定値エルミート行列$H \\in M_2(\\mathbb{Z}[i])$の$\\mathrm{GL}_2(\\mathbb{Z}[i])$-合同類（$\\{Q^* H Q : Q \\in \\mathrm{GL}_2(\\mathbb{Z}[i])\\}$）は、

   $$
   \\begin{aligned}
   H_1^{(3)} &:= \\begin{pmatrix} 1 & 0 \\\\ 0 & 3 \\end{pmatrix}, \\\\
   H_2^{(3)} &:= \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}
   \\end{aligned}
   $$

   のちょうど$2$類に限られることを本編<!--ref:hermitian-class-finiteness#sec-63-4|第{n}章 §{n}.4-->[第63章 §63.4](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->の簡約法で証明せよ。さらに$V = E^2$上で$H_1^{(3)}, H_2^{(3)}$が標準格子$\\mathbb{Z}[i]^2$に定める$2$つのエルミート格子は（$\\det H = 5$の$L_1, L_2$とは異なり）素数$p = 2$で局所同型にならず**異なる属**に属することを、任意の$\\mathbf{x} \\in \\mathbb{Z}[i]^2$に対する$\\mathbf{x}^* H_2^{(3)} \\mathbf{x} \\bmod 2$と<!--ref:hermitian-lattices#def-62-4|第{n}章 定義 {n}.4-->[第62章 定義 62.4](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref--> (1)の定義を用いて証明せよ。
2. (1)の$H_1^{(3)}, H_2^{(3)}$に対するユニタリ自己同型群$\\mathrm{U}_{\\mathbb{Z}[i]}(H_j^{(3)}) := \\{U \\in \\mathrm{GL}_2(\\mathbb{Z}[i]) : U^* H_j^{(3)} U = H_j^{(3)}\\}$の位数をそれぞれ求め、$\\#\\mathrm{U}_{\\mathbb{Z}[i]}(H_1^{(3)}) = 16$および$\\#\\mathrm{U}_{\\mathbb{Z}[i]}(H_2^{(3)}) = 24$であることを証明せよ。さらに本編<!--ref:hermitian-class-finiteness#sec-63-4|第{n}章 §{n}.4-->[第63章 §63.4](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->（<!--ref:hermitian-class-finiteness#prop-63-2|命題 {n}.2-->[命題 63.2](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#prop-63-2)<!--/ref-->）で扱った$\\det H = 5$の$2$類$L_1, L_2 \\in \\operatorname{Gen}(L_1)$上の任意の法$N$合同レベル構造$\\eta$（<!--ref:hermitian-lattices#def-62-4|第{n}章 定義 {n}.4-->[第62章 定義 62.4](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref--> (3)）に対し、安定化群$\\operatorname{Aut}(L_1, \\eta)$と$\\operatorname{Aut}(L_2, \\eta)$の位数を$N = 2$および$N = 3$について決定せよ。

::: details ヒント
1. 最小値$a := \\min_{\\mathbf{v} \\in \\mathbb{Z}[i]^2 \\setminus \\{\\mathbf{0}\\}} \\mathbf{v}^* H \\mathbf{v}$を達成するベクトルを第$1$基底ベクトルにとり、$\\lvert z_1\\rvert, \\lvert z_2\\rvert \\le \\frac{a}{2}$となる簡約形から$3 = ac - \\lvert z\\rvert^2 \\ge \\frac{a^2}{2}$で$a \\in \\{1, 2\\}$に絞ります。後半は$\\mathbb{Z}$-基底$(e_1, i e_1, e_2, i e_2)$でのトレース行列$G_j^{(3)} = 2 P_{H_j^{(3)}}$を$2$で割り、法$2$で対角成分を比べます。
2. $H_2^{(3)}$の条件$\\mathbf{v}^* H_2^{(3)} \\mathbf{v} = 2$は$\\lvert x_1\\rvert^2 + \\lvert y_1\\rvert^2 + \\lvert x_1 + y_1\\rvert^2 = 2$と書き換えられます。また$R := \\begin{pmatrix} 0 & -1 \\\\ 1 & 1 \\end{pmatrix}$が$H_2^{(3)}$を保つことに注目すると第$1$列が$12$本あることが直ちに追えます。$\\operatorname{Aut}(L_j, \\eta)$は表現行列$U$に対する条件$U \\equiv I_2 \\pmod{N\\mathbb{Z}[i]}$を解きます。
:::

::: details 解答
1. **$\\det H = 3$の簡約による$2$類への分類**
   正定値エルミート行列$H \\in M_2(\\mathbb{Z}[i])$（$\\det H = 3$）が定める形式$h(\\mathbf{x}, \\mathbf{y}) := \\mathbf{x}^* H \\mathbf{y}$に対し、非空集合$\\{\\mathbf{v}^* H \\mathbf{v} : \\mathbf{v} \\in \\mathbb{Z}[i]^2 \\setminus \\{\\mathbf{0}\\}\\} \\subseteq \\mathbb{N}$の最小値$a := \\mathbf{v}_1^* H \\mathbf{v}_1$をとる。$\\mathbf{v}_1 = {}^t(\\alpha, \\beta)$では最小性から$(\\alpha, \\beta)\\mathbb{Z}[i] = \\mathbb{Z}[i]$であり（そうでなければ共通因子で割ったベクトルの値が$a$より小さくなる）、本編<!--ref:hermitian-class-finiteness#sec-63-4|第{n}章 §{n}.4-->[第63章 §63.4](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->と同様にベズーの等式で第$2$列$\\mathbf{v}_2' \\in \\mathbb{Z}[i]^2$を補って$Q_1 := (\\mathbf{v}_1, \\mathbf{v}_2') \\in \\mathrm{GL}_2(\\mathbb{Z}[i])$とできる。

   さらに$\\mathbf{v}_2 := \\mathbf{v}_2' + q\\mathbf{v}_1$（$q \\in \\mathbb{Z}[i]$）で$h(\\mathbf{v}_1, \\mathbf{v}_2) = h(\\mathbf{v}_1, \\mathbf{v}_2') + q a$の実部・虚部を$\\bigl[-\\frac{a}{2}, \\frac{a}{2}\\bigr]$へ丸めると、変換行列$Q \\in \\mathrm{GL}_2(\\mathbb{Z}[i])$に対し

   $$
   H' := Q^* H Q = \\begin{pmatrix} a & z \\\\ \\overline{z} & c \\end{pmatrix}
   \\qquad \\left(c \\ge a,\\ z = z_1 + i z_2 \\in \\mathbb{Z}[i],\\ \\lvert z_1\\rvert, \\lvert z_2\\rvert \\le \\frac{a}{2}\\right)
   $$

   となる。$\\lvert\\det Q\\rvert = 1$ゆえ$3 = \\det H' = ac - \\lvert z\\rvert^2$であり、$\\lvert z\\rvert^2 \\le \\frac{a^2}{2}$から

   $$
   3 = ac - \\lvert z\\rvert^2 \\ge a^2 - \\frac{a^2}{2} = \\frac{a^2}{2}
   $$

   すなわち$a^2 \\le 6$、よって$a \\in \\{1, 2\\}$に限られる。
   - **$a = 1$のとき**：$\\lvert z_1\\rvert, \\lvert z_2\\rvert \\le \\frac{1}{2}$より$z = 0$、$c = 3$となって$H' = H_1^{(3)}$を得る。
   - **$a = 2$のとき**：$\\lvert z_1\\rvert, \\lvert z_2\\rvert \\le 1$より$\\lvert z\\rvert^2 \\in \\{0, 1, 2\\}$であり、$2c - \\lvert z\\rvert^2 = 3$を法$2$で比べると$\\lvert z\\rvert^2 = 1$（$z \\in \\mathbb{Z}[i]^\\times$）かつ$c = 2$に限られる。さらに$\\operatorname{diag}(1, z^{-1}) \\in \\mathrm{GL}_2(\\mathbb{Z}[i])$を掛けて$(1, 2)$成分を$1$に揃えれば$H_2^{(3)}$に合同となる。

   最後に$\\min_{\\mathbf{v} \\ne \\mathbf{0}} \\mathbf{v}^* H_1^{(3)} \\mathbf{v} = 1$に対し、任意の$\\mathbf{v} = {}^t(x_1, x_2) \\in \\mathbb{Z}[i]^2 \\setminus \\{\\mathbf{0}\\}$では

   $$
   \\mathbf{v}^* H_2^{(3)} \\mathbf{v}
   = 2\\left\\lvert x_1 + \\frac{x_2}{2}\\right\\rvert^2 + \\frac{3}{2}\\lvert x_2\\rvert^2
   $$

   が$x_2 = 0$なら偶数（$\\ge 2$）、$x_2 \\ne 0$なら$\\ge \\frac{3}{2} > 1$となって$1$を表さないため、$H_1^{(3)}$と$H_2^{(3)}$は$\\mathrm{GL}_2(\\mathbb{Z}[i])$-合同でなく、ちょうど$2$類をなす。

   **$p = 2$における局所非同型性**
   <!--ref:hermitian-lattices#def-62-4|第{n}章 定義 {n}.4-->[第62章 定義 62.4](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref-->の固定された空間内での属を使うため、$V = E^2$上の有理エルミート形式$h(\\mathbf{x}, \\mathbf{y}) := \\mathbf{x}^* H_1^{(3)} \\mathbf{y}$を固定し、行列

   $$
   T := \\begin{pmatrix} 1 + i & \\frac{1 + i}{2} \\\\ 0 & \\frac{1 + i}{2} \\end{pmatrix} \\in \\mathrm{GL}_2(E)
   $$

   （$\\det T = \\frac{(1 + i)^2}{2} = i$）をとると$T^* H_1^{(3)} T = H_2^{(3)}$が成り立つ。ゆえに$\\bigl(\\mathbb{Z}[i]^2, H_2^{(3)}\\bigr)$は$\\mathbf{x} \\mapsto T\\mathbf{x}$により$(V, h)$内の格子$T\\mathbb{Z}[i]^2$と等長同型となり、同じ有理エルミート空間$(V, h)$内で$\\mathbb{Z}[i]^2$と$T\\mathbb{Z}[i]^2$（それぞれ$\\mathbb{Z}[i]$-基底$(e_1, e_2)$と$(T e_1, T e_2)$）を見比べればよい。対応する実部・虚部交互の$\\mathbb{Z}$-基底（$c_0 = 1$）に関する有理トレース行列は、<!--ref:hermitian-lattices#sec-62-3|第{n}章 §{n}.3-->[第62章 §62.3](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#sec-62-3)<!--/ref-->のブロック対応$X \\mapsto P_X$によりそれぞれ

   $$
   \\begin{aligned}
   G_1^{(3)} &= 2 P_{H_1^{(3)}} = 2 \\operatorname{diag}(1, 1, 3, 3), \\\\
   G_2^{(3)} &= 2 P_{H_2^{(3)}} = 2 \\begin{pmatrix} 2 & 0 & 1 & 0 \\\\ 0 & 2 & 0 & 1 \\\\ 1 & 0 & 2 & 0 \\\\ 0 & 1 & 0 & 2 \\end{pmatrix}
   \\end{aligned}
   $$

   となる（任意の$\\mathbf{x} = {}^t(x_1, x_2) \\in \\mathbb{Z}[i]^2$で$\\mathbf{x}^* H_2^{(3)} \\mathbf{x} = 2\\lvert x_1\\rvert^2 + 2\\operatorname{Re}(\\overline{x_1}x_2) + 2\\lvert x_2\\rvert^2 \\equiv 0 \\pmod 2$であるため、$P_{H_2^{(3)}}$の対角成分はすべて偶数である）。

   もし$2$つの格子が$p = 2$で局所同型ならば、<!--ref:hermitian-lattices#def-62-4|第{n}章 定義 {n}.4-->[第62章 定義 62.4](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref--> (1)よりある$P_2 \\in \\mathrm{GL}_4(\\mathbb{Z}_2)$が\${}^t P_2 G_1^{(3)} P_2 = G_2^{(3)}$を満たす。$2$進整数環$\\mathbb{Z}_2$は整域（$2 \\ne 0$）であるため両辺を$2$で割ることができ、$M_4(\\mathbb{Z}_2)$内で\${}^t P_2 \\operatorname{diag}(1, 1, 3, 3) P_2 = P_{H_2^{(3)}}$を得てから法$2$への剰余射影$\\overline{P} := \\pi_1(P_2) \\in \\mathrm{GL}_4(\\mathbb{F}_2)$をとると、$3 \\equiv 1 \\pmod 2$より$\\mathbb{F}_2$上で\${}^t\\overline{P} I_4 \\overline{P} = \\overline{P_{H_2^{(3)}}}$が成り立つ。この等式の対角成分$(j, j)$（$1 \\le j \\le 4$）は

   $$
   \\sum_{a=1}^4 \\overline{P}_{aj}^2 = \\sum_{a=1}^4 \\overline{P}_{aj} = 0 \\in \\mathbb{F}_2
   $$

   を与えるため、$\\overline{P}$の$4$つの行ベクトルの和が零ベクトルとなって$\\det \\overline{P} = 0 \\in \\mathbb{F}_2$が強制され、$P_2 \\in \\mathrm{GL}_4(\\mathbb{Z}_2)$（<!--ref:hermitian-lattices#lem-62-1|第{n}章 補題 {n}.1-->[第62章 補題 62.1](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#lem-62-1)<!--/ref--> (1)より$\\det \\overline{P} \\ne 0$）に矛盾する。よって両者は$p = 2$で局所同型でなく、異なる属に属する。

2. **$\\mathrm{U}_{\\mathbb{Z}[i]}(H_1^{(3)})$と$\\mathrm{U}_{\\mathbb{Z}[i]}(H_2^{(3)})$の位数**
   $H_1^{(3)} = \\operatorname{diag}(1, 3)$では、本編<!--ref:hermitian-class-finiteness#sec-63-4|第{n}章 §{n}.4-->[第63章 §63.4](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->の$H_1 = \\operatorname{diag}(1, 5)$とまったく同じ計算により、第$1$列は$\\lvert x_1\\rvert^2 + 3\\lvert y_1\\rvert^2 = 1$から\${}^t(x_1, 0)$（$x_1 \\in \\boldsymbol{\\mu}_4$）、第$2$列は$\\overline{x_1}x_2 = 0$と$3\\lvert y_2\\rvert^2 = 3$から\${}^t(0, y_2)$（$y_2 \\in \\boldsymbol{\\mu}_4$）に限られるため、$\\mathrm{U}_{\\mathbb{Z}[i]}(H_1^{(3)}) = \\{\\operatorname{diag}(x_1, y_2) : x_1, y_2 \\in \\boldsymbol{\\mu}_4\\}$となって位数$16$である。

   次に$U = (\\mathbf{v}_1, \\mathbf{v}_2) \\in \\mathrm{U}_{\\mathbb{Z}[i]}(H_2^{(3)})$を決定する。任意の列$\\mathbf{v} = {}^t(x, y) \\in \\mathbb{Z}[i]^2$について

   $$
   \\mathbf{v}^* H_2^{(3)} \\mathbf{v}
   = 2\\lvert x\\rvert^2 + (\\overline{x}y + x\\overline{y}) + 2\\lvert y\\rvert^2
   = \\lvert x\\rvert^2 + \\lvert y\\rvert^2 + \\lvert x + y\\rvert^2
   $$

   と分解できる。したがって第$1$列$\\mathbf{v}_1 = {}^t(x_1, y_1)$の条件$\\mathbf{v}_1^* H_2^{(3)} \\mathbf{v}_1 = 2$は$3$つの非負整数$\\lvert x_1\\rvert^2, \\lvert y_1\\rvert^2, \\lvert x_1 + y_1\\rvert^2 \\in \\mathbb{Z}_{\\ge 0}$の和が$2$になることと同値である。非負整数$3$個の和が$2$になる組には$(2, 0, 0)$の並べ替えも考えられるが、$x_1, y_1, x_1 + y_1$のうちいずれか$2$つが$0$なら$3$つとも$0$になって和が$0$になるため除外され、$3$つのうち$1$つが$0$で残る$2$つが$1$になる場合に限られる。よって第$1$列の候補は

   $$
   \\begin{pmatrix} u \\\\ 0 \\end{pmatrix}, \\qquad
   \\begin{pmatrix} 0 \\\\ u \\end{pmatrix}, \\qquad
   \\begin{pmatrix} u \\\\ -u \\end{pmatrix} \\qquad (u \\in \\boldsymbol{\\mu}_4 = \\{\\pm 1, \\pm i\\})
   $$

   の相異なるちょうど$12$個に限られる。また行列$R := \\begin{pmatrix} 0 & -1 \\\\ 1 & 1 \\end{pmatrix} \\in \\mathrm{GL}_2(\\mathbb{Z}[i])$は$R^* H_2^{(3)} R = H_2^{(3)}$を満たし、

   $$
   R \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}, \\qquad
   R \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ 1 \\end{pmatrix}
   $$

   と巡るため、$u R^k$（$u \\in \\boldsymbol{\\mu}_4,\\ k \\in \\{0, 1, 2\\}$）を左から掛けることで上の$12$本の第$1$列はすべて\${}^t(1, 0)$から移り合い、各第$1$列に対する第$2$列の選び方の個数は一定である。

   $\\mathbf{v}_1 = {}^t(1, 0)$のとき、第$2$列$\\mathbf{v}_2 = {}^t(x_2, y_2) \\in \\mathbb{Z}[i]^2$は$\\mathbf{v}_1^* H_2^{(3)} \\mathbf{v}_2 = 2x_2 + y_2 = 1$（よって$y_2 = 1 - 2x_2$）かつ$\\lvert x_2\\rvert^2 + \\lvert y_2\\rvert^2 + \\lvert x_2 + y_2\\rvert^2 = 2$を満たす。$y_2 = 1 - 2x_2$を代入すると

   $$
   \\lvert x_2\\rvert^2 + \\lvert 1 - 2x_2\\rvert^2 + \\lvert 1 - x_2\\rvert^2 = 2
   \\iff 6\\lvert x_2\\rvert^2 - 6\\operatorname{Re}(x_2) = 0
   $$

   となる。$x_2 = a + bi$（$a, b \\in \\mathbb{Z}$）とおけば$\\bigl(a - \\frac{1}{2}\\bigr)^2 + b^2 = \\frac{1}{4}$より$b = 0$かつ$a \\in \\{0, 1\\}$に限られるため、$(x_2, y_2) = (0, 1)$（$I_2$）と$(x_2, y_2) = (1, -1)$（$S := \\begin{pmatrix} 1 & 1 \\\\ 0 & -1 \\end{pmatrix}$）のちょうど$2$個が得られ、どちらも$\\det \\in \\{\\pm 1\\}$かつ$(2, 2)$成分は$2$に一致する。したがって$\\mathrm{U}_{\\mathbb{Z}[i]}(H_2^{(3)}) = \\{u R^k,\\ u R^k S : u \\in \\boldsymbol{\\mu}_4,\\ k \\in \\{0, 1, 2\\}\\}$となり、位数は$12 \\cdot 2 = 24$である。

   **$L_1, L_2$上の法$N$安定化群$\\operatorname{Aut}(L_j, \\eta)$（$N = 2, 3$）**
   <!--ref:hermitian-lattices#def-62-4|第{n}章 定義 {n}.4-->[第62章 定義 62.4](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref--> (3)より$\\operatorname{Aut}(L_j, \\eta) = \\{g \\in \\operatorname{Aut}(L_j) : g(x) - x \\in N L_j\\ (\\forall x \\in L_j)\\}$はレベル構造$\\eta$の具体形には依存せず、$\\operatorname{Aut}(L_j)$の固定基底に関する表現行列$U$が$U \\equiv I_2 \\pmod{N\\mathbb{Z}[i]}$を満たす条件に一致する。本編<!--ref:hermitian-class-finiteness#sec-63-4|第{n}章 §{n}.4-->[第63章 §63.4](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->の<!--ref:hermitian-class-finiteness#prop-63-2|命題 {n}.2-->[命題 63.2](../chapters/ch63-hermitian-reduction-and-class-finiteness.md#prop-63-2)<!--/ref--> (2)の決定結果に当てはめると次の通りになる。

   - **$L_1$（$U = \\operatorname{diag}(x_1, y_2),\\ x_1, y_2 \\in \\boldsymbol{\\mu}_4$）**：
     - $N = 2$では$1 \\equiv -1 \\pmod{2\\mathbb{Z}[i]}$かつ$i \\not\\equiv 1 \\pmod{2\\mathbb{Z}[i]}$（$1 - i$は$2$で割れない）ゆえ、$x_1, y_2 \\in \\{\\pm 1\\}$の$2 \\cdot 2 = 4$個が残り$\\#\\operatorname{Aut}(L_1, \\eta) = 4$である。
     - $N = 3$では$\\boldsymbol{\\mu}_4$の$4$元が法$3\\mathbb{Z}[i]$で相異なる（差の絶対値の$2$乗は$2, 4$で$9$の倍数でない）ため$x_1 = y_2 = 1$に限られ、$\\#\\operatorname{Aut}(L_1, \\eta) = 1$である。
   - **$L_2$（$(f_1, f_2)$上で$x_1 I_2$および$x_1 \\begin{pmatrix} 1 & 1 \\\\ 0 & -1 \\end{pmatrix},\\ x_1 \\in \\boldsymbol{\\mu}_4$）**：
     - $N = 2$では後者の$(1, 2)$成分$x_1$が単元ゆえ決して$0 \\pmod{2\\mathbb{Z}[i]}$にならず除外され、前者から$x_1 \\in \\{\\pm 1\\}$の$2$個だけが残って$\\#\\operatorname{Aut}(L_2, \\eta) = 2$である。
     - $N = 3$では同様に後者が$(1, 2)$成分で除外され、前者からも$x_1 = 1$のみが残って$\\#\\operatorname{Aut}(L_2, \\eta) = 1$である。$\\blacksquare$
:::
`,t={};export{t as figures,a as rawExerciseMarkdown,$ as rawMarkdown};
