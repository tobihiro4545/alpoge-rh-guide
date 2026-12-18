const $=`# 第<!--chnum:lattice-poisson-theta-->58<!--/chnum-->章 格子とポアソン和——テータ級数の反転と$E_8$の240本

<!--ch:dedekind-hecke-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->では、$\\mathbb{Z}[i]$の素イデアル一意分解から$x^2 + y^2 = n$の整数解の個数（<!--ref:dedekind-hecke#thm-56-2|定理 {n}.2-->[定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref--> (3)）を求め、<!--ch:hecke-l-functions-->[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->では数体上のヘッケ量指標と$L$関数の解析接続へ進んだ。二平方和公式は、$2$次元平面上の格子点のうち原点から等距離にある点の個数を数える問題でもあった。

では次元を上げて、$8$次元空間$\\mathbb{R}^8$で次の点集合$E_8$を考えよう。$E_8$は、$8$個の座標がすべて整数であるか、すべて半整数（$\\mathbb{Z} + \\frac{1}{2}$）であり、かつ座標の総和が偶数となる点全体の集合である。このとき、原点以外の点で長さの二乗$\\sum_{j=1}^8 x_j^2$は最小値$2$をとり、その長さのベクトルはちょうど$240$本、長さの二乗が$4$のベクトルは$2160$本ある。ではより一般に、長さの二乗が$2n$（$n \\in \\mathbb{N}$）となる$E_8$の点は何個あるのだろうか。

$2$次元の$x^2 + y^2 = (x + iy)(x - iy)$では$2$次体のノルムから直ちに素イデアル分解によるイデアル計数へ移れたが、$8$次元の平方和$\\sum_{j=1}^8 x_j^2$では$2$次体のノルムから直ちに同じイデアル計数へ移ることはできず、座標の組合せだけで$n = 3, 4, \\dots$と数え続けるのも急激に難しくなる。そこで各長さの点の個数$r_L(n)$を係数に並べた上半平面$\\mathbb{H}$上の母関数、すなわち**格子テータ級数**$\\theta_L(\\tau)$を導入し、フーリエ解析の対称性から個数を一斉に決定するのが第XI部（<!--ch:lattice-poisson-theta..lattice-theta-poincare-->[第58章](./ch58-lattice-poisson-and-theta-series.md)〜[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->）の立場である。

<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->の$1$次元格子$\\mathbb{Z}$では体積$1$かつ双対格子も$\\mathbb{Z}$自身で自明だったが、一般の$r$次元格子$L$のポアソン和には基本平行多面体の体積$\\operatorname{vol}(L)$と**双対格子**$L^\\vee$が現れ、$r$重ガウス積分から因子$(-i\\tau)^{r/2}$が生じる。本章では<!--ref:lattice-poisson-theta#sec-58-1|§{n}.1-->[§58.1](#sec-58-1)<!--/ref-->〜<!--ref:lattice-poisson-theta#sec-58-4|§{n}.4-->[§58.4](#sec-58-4)<!--/ref-->で格子の体積・双対・多変数ポアソン和と$\\theta_L(-1/\\tau)$の反転公式を証明し、<!--ref:lattice-poisson-theta#sec-58-5|§{n}.5-->[§58.5](#sec-58-5)<!--/ref-->で偶自己双対格子$E_8$を構成して最短ベクトル$240$本と$\\theta_{E_8}$の変換則を導く。その後、<!--ch:modular-forms-theta-->[第59章](./ch59-lattice-theta-and-modular-forms.md)<!--/ch-->で基本領域とモジュラー形式の空間を整え、<!--ch:valence-formula-eisenstein-->[第60章](./ch60-valence-formula-and-eisenstein-series.md)<!--/ch-->ですべての$n$に対する殻の個数$r_{E_8}(n)$を決定する。

---

<a id="sec-58-1"></a>
## §58.1 格子の体積と双対

::: prereq
### $2$次体の整基底・ノルムと二平方和公式 | <!--ref:number-fields#thm-52-1|第{n}章 §{n}.3 定理 {n}.1-->[第52章 §52.3 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->・<!--ref:dedekind-hecke#thm-56-2|第{n}章 §{n}.3 定理 {n}.2-->[第56章 §56.3 定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref-->
$2$次体$\\mathbb{Q}(\\sqrt{D})$の整基底$(1, \\omega)$とノルム、および$\\mathbb{Z}[i]$における二平方和$x^2 + y^2 = n$の計数。

### 標準複素指数の周期性 | <!--ref:poisson-theta#def-21-1|第{n}章 §{n}.1 定義 {n}.1-->[第21章 §21.1 定義 21.1](./ch21-fourier-series-poisson-and-theta.md#def-21-1)<!--/ref-->
$e^{2\\pi i n x}$の周期$1$性と整数での値$1$。
:::

格子を最初から$\\mathbb{Z}^r$の部分格子に限ると、正方形格子$\\mathbb{Z}^2$（長さの二乗$x^2 + y^2$、面積$1$）はそのまま表せるものの、$\\mathbb{Q}(\\sqrt{-3})$の整数環$\\mathbb{Z}[\\omega]$（<!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->の$\\omega := \\frac{1 + \\sqrt{-3}}{2}$）のノルム$\\mathrm{N}_{\\mathbb{Q}(\\sqrt{-3})/\\mathbb{Q}}(x + y\\omega) = x^2 + xy + y^2$を二次形式$Q(v)$とし長さの二乗を$B(v, v) = 2Q(v)$で定める六角形格子$A_2$のように、正規直交座標で成分が整数に収まらない格子や、<!--ch:hermitian-lattices-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)<!--/ch-->で同じ空間に$2$種類の双対を入れる場面を統一的に扱えない。そのため、まず正定値対称形式を備えた実ベクトル空間$(V, B)$上の格子として定義を出発させる。

<a id="def-58-1"></a>
> **定義 58.1（実正定値対称形式・フルランク格子と体積）**
> $r \\in \\mathbb{N}$、$V$を$\\dim_{\\mathbb{R}} V = r$の実ベクトル空間とし、$e(t) := \\exp(2\\pi i t)$（$t \\in \\mathbb{C}$）と記す。
>
> 1. **正定値対称形式と二次形式**
>    対称かつ正定値（$v \\ne 0 \\implies B(v, v) > 0$）な双線形写像$B\\colon V \\times V \\to \\mathbb{R}$を$V$上の内積といい、ノルム$\\lVert v\\rVert_B := \\sqrt{B(v, v)}$と**二次形式**（quadratic form）
>
>    $$
>    Q(v) := \\frac{1}{2} B(v, v) \\qquad (v \\in V)
>    $$
>
>    を定める。このとき**偏極恒等式**$B(u, w) = Q(u + w) - Q(u) - Q(w)$が成り立つ。
> 2. **フルランク格子とグラム行列**
>    $V$の$\\mathbb{R}$-基底$(b_1, \\dots, b_r)$が張る自由アーベル群
>
>    $$
>    L := \\mathbb{Z}b_1 \\oplus \\cdots \\oplus \\mathbb{Z}b_r = \\left\\{\\sum_{j=1}^r n_j b_j : n_1, \\dots, n_r \\in \\mathbb{Z}\\right\\} \\subset V
>    $$
>
>    を$(V, B)$の階数$r$の**フルランク格子**（以下単に**格子**）、$(b_1, \\dots, b_r)$を$L$の$\\mathbb{Z}$-基底とよぶ。また$\\mathcal{P}(b_1, \\dots, b_r) := \\bigl\\{\\sum_{j=1}^r t_j b_j : 0 \\le t_j < 1\\bigr\\}$を**基本平行多面体**、$G := \\bigl(B(b_i, b_j)\\bigr)_{1 \\le i, j \\le r} \\in M_r(\\mathbb{R})$を**グラム行列**（Gram matrix）という。
> 3. **格子の体積**
>    $V$の$B$-正規直交基底$(e_1, \\dots, e_r)$（グラム＝シュミット直交化で存在する）に関して$b_j = \\sum_{i=1}^r m_{ij} e_i$と表す表現行列を$M := (m_{ij}) \\in \\mathrm{GL}_r(\\mathbb{R})$とおき、$L$の**体積**（余体積、covolume）を
>
>    $$
>    \\operatorname{vol}(L) := \\lvert\\det M\\rvert > 0
>    $$
>
>    と定める（基底の選び方に依らないことは<!--ref:lattice-poisson-theta#prop-58-1|命題 {n}.1-->[命題 58.1](#prop-58-1)<!--/ref-->で示す）。

体積$\\operatorname{vol}(L)$の基底不変性と、格子点が原点の周りに集積せず球内の格子点数が有限であることから最短非零ベクトルが存在することをまず確かめる。

<a id="prop-58-1"></a>
> **命題 58.1（体積の基底不変性と球内格子点の有限性）**
> $(V, B)$を$r$次元実内積空間、$L \\subset V$を基底$(b_1, \\dots, b_r)$とグラム行列$G$をもつ格子とする。
>
> 1. **体積のグラム行列式表示**
>    任意の$B$-正規直交基底$(e_1, \\dots, e_r)$に関する表現行列$M$に対し$G = M^{\\mathsf{T}}M$が成り立ち、
>
>    $$
>    \\operatorname{vol}(L) = \\sqrt{\\det G}
>    $$
>
>    は$B$-正規直交基底および$L$の$\\mathbb{Z}$-基底の選び方に依らない。
> 2. **球内点数上界と最短ベクトル**
>    $M^{-1} = (\\widetilde{m}_{ij})$から$c_1 := \\bigl(\\sum_{i, j = 1}^r \\widetilde{m}_{ij}^2\\bigr)^{-1/2} > 0$とおくと、全$n \\in \\mathbb{R}^r$で
>
>    $$
>    \\begin{aligned}
>    \\left\\lVert \\sum_{j=1}^r n_j b_j\\right\\rVert_B
>    &\\ge c_1 \\sqrt{\\sum_{j=1}^r n_j^2} \\\\
>    &\\ge c_1 \\max_{1 \\le j \\le r} \\lvert n_j\\rvert
>    \\end{aligned}
>    $$
>
>    が成り立つ。よって任意の$R \\ge 0$に対し$\\{v \\in L : \\lVert v\\rVert_B \\le R\\}$は有限で個数は$(2R/c_1 + 1)^r$以下となり、とくに$\\rho_{\\min} := \\min_{v \\in L \\setminus \\{0\\}} Q(v) > 0$を達成する最短非零ベクトルが存在する。

**証明.** **(1)** $b_j = \\sum_{a=1}^r m_{aj} e_a$と$B(e_a, e_b) = \\delta_{ab}$より$G_{ij} = \\sum_{a=1}^r m_{ai} m_{aj} = (M^{\\mathsf{T}}M)_{ij}$、よって$\\det G = (\\det M)^2 > 0$かつ$\\lvert\\det M\\rvert = \\sqrt{\\det G}$である。別の$B$-正規直交基底への変換行列$O$は$O^{\\mathsf{T}}O = I_r$ゆえ$\\det O = \\pm 1$となり、$M' = O^{-1}M$の行列式の絶対値は変わらない。

同様に$L$の別の$\\mathbb{Z}$-基底への変換行列$U \\in M_r(\\mathbb{Z})$には逆行列$U' \\in M_r(\\mathbb{Z})$が存在し、$(\\det U)(\\det U') = 1$と整数性より$\\det U = \\pm 1$となるため、$G' = U^{\\mathsf{T}}GU$でも$\\det G' = \\det G$が保たれる。

**(2)** $v = \\sum_{j=1}^r n_j b_j$の$B$-正規直交座標を$x = M n$とおくと、$\\lVert v\\rVert_B^2 = \\lvert x\\rvert^2$かつ$n = M^{-1} x$である。各成分$n_j = \\sum_{i=1}^r \\widetilde{m}_{ji} x_i$にコーシー＝シュワルツの不等式を適用して和をとれば、

$$
\\begin{aligned}
\\sum_{j=1}^r n_j^2
&\\le \\sum_{j=1}^r \\left(\\sum_{i=1}^r \\widetilde{m}_{ji}^2\\right)\\lvert x\\rvert^2 \\\\
&= \\frac{1}{c_1^2}\\lVert v\\rVert_B^2
\\end{aligned}
$$

を得る。平方根をとれば主張の不等式が従う。

$\\lVert v\\rVert_B \\le R$を満たす$v \\in L$では係数$n_j \\in \\mathbb{Z}$が$\\lvert n_j\\rvert \\le R/c_1$に入り、各座標高々$2\\lfloor R/c_1\\rfloor + 1 \\le 2R/c_1 + 1$通りゆえ総数は$(2R/c_1 + 1)^r$以下である。とくに$R_0 := \\lVert b_1\\rVert_B > 0$ととれば$\\{v \\in L \\setminus \\{0\\} : \\lVert v\\rVert_B \\le R_0\\}$は$b_1$を含む非空有限集合となり、$Q(v) \\ge \\frac{1}{2}c_1^2 > 0$ゆえ正の最小値$\\rho_{\\min}$を達成するベクトルが存在する。$\\blacksquare$

次にポアソン和公式の周波数側に現れる**双対格子**を定義しよう。$1$次元で格子を$L = 2\\mathbb{Z} \\subset \\mathbb{R}$（$B(x, y) = xy$）に$2$倍すると、$e(w \\cdot 2n) = 1$（$\\forall n \\in \\mathbb{Z}$）すなわち$2w \\in \\mathbb{Z}$を満たす周波数$w$は逆に半分に縮んで$\\frac{1}{2}\\mathbb{Z}$になる。これと同様に、一般の格子の双対格子も内積が整数値をとる点全体として定まる<!--mn:mn-58-1-->。

::: margin mn-58-1 | 双対格子の選び方と後章での使い分け | 内積が整数値をとる点全体として定まる
実内積空間$(V, B)$上では$\\mathbb{Z}$-双対格子$L^\\vee$が基準になります。一方、<!--ch:hermitian-lattices..hermitian-class-finiteness-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第63章](./ch63-hermitian-reduction-and-class-finiteness.md)<!--/ch-->でCM体上のエルミート格子を扱う際には、エルミート形式の双対とトレース形式の$\\mathbb{Z}$-双対の$2$種類を区別し、差イデアルのずれを含めて使い分けます。
:::

<a id="def-58-2"></a>
> **定義 58.2（$B$に関する$\\mathbb{Z}$-双対格子）**
> $(V, B)$を$r$次元実内積空間、$L \\subset V$を格子とする。$L$の$B$に関する**$\\mathbb{Z}$-双対格子**（単に**双対格子**）を
>
> $$
> L^\\vee := \\bigl\\{w \\in V : B(w, v) \\in \\mathbb{Z} \\quad (\\forall v \\in L)\\bigr\\}
> $$
>
> と定義する（すなわち$e\\bigl(B(w, v)\\bigr) = 1\\ (\\forall v \\in L)$を満たす$w \\in V$の全体）。

双対格子$L^\\vee$が$V$の格子になること、その体積が元の体積の逆数になること、および同体積の包含格子に対する等号判定を示そう。

<a id="thm-58-1"></a>
> **定理 58.1（双対格子の基底・体積の逆数公式と部分格子の等号判定）**
> $(V, B)$を$r$次元実内積空間、$L \\subset V$を基底$(b_1, \\dots, b_r)$とグラム行列$G$をもつ格子とし、$B$-正規直交基底に関する表現行列を$M$とする。
>
> 1. **双対基底と表現行列**
>    $b_k^\\vee := \\sum_{i=1}^r (G^{-1})_{ik} b_i$（$1 \\le k \\le r$）とおくと$B(b_j, b_k^\\vee) = \\delta_{jk}$が成り立ち、$L^\\vee = \\mathbb{Z}b_1^\\vee \\oplus \\cdots \\oplus \\mathbb{Z}b_r^\\vee$は表現行列$(M^{\\mathsf{T}})^{-1}$、グラム行列$G^{-1}$をもつ$V$の格子である。
> 2. **二重双対と体積の逆数公式**
>    次が成り立つ：
>
>    $$
>    \\begin{aligned}
>    (L^\\vee)^\\vee &= L, \\\\
>    \\operatorname{vol}(L^\\vee) &= \\frac{1}{\\operatorname{vol}(L)}.
>    \\end{aligned} \\tag{58.1}
>    $$
>
> 3. **部分格子の体積比と等号判定**
>    格子$L_1 \\subseteq L_2 \\subset V$に対し$L_2^\\vee \\subseteq L_1^\\vee$が成り立ち、基底の遷移行列$A \\in M_r(\\mathbb{Z})$により$\\operatorname{vol}(L_1) = \\lvert\\det A\\rvert\\,\\operatorname{vol}(L_2)$（$\\lvert\\det A\\rvert \\in \\mathbb{N}$）を満たす。とくに$L_1 \\subseteq L_2$かつ$\\operatorname{vol}(L_1) = \\operatorname{vol}(L_2)$ならば$L_1 = L_2$である。

**証明.** **(1)** 定義より$B(b_j, b_k^\\vee) = (G G^{-1})_{jk} = \\delta_{jk}$である。任意の$w \\in V$を$\\mathbb{R}$-基底$(b_1^\\vee, \\dots, b_r^\\vee)$で$w = \\sum_{k=1}^r c_k b_k^\\vee$と展開すると$c_j = B(w, b_j)$ゆえ、$w \\in L^\\vee \\iff \\forall j,\\ c_j \\in \\mathbb{Z}$、すなわち$L^\\vee = \\bigoplus_{k=1}^r \\mathbb{Z}b_k^\\vee$となる。表現行列は$M^\\vee = M G^{-1} = M(M^{\\mathsf{T}}M)^{-1} = (M^{\\mathsf{T}})^{-1}$、グラム行列は$(M^\\vee)^{\\mathsf{T}} M^\\vee = G^{-1}$である。

**(2)** (1)を$L^\\vee$に適用すると$((L^\\vee)^\\vee)$の基底の表現行列は$(((M^{\\mathsf{T}})^{-1})^{\\mathsf{T}})^{-1} = M$に戻り$(L^\\vee)^\\vee = L$が成り立つ。体積も$\\operatorname{vol}(L^\\vee) = \\lvert\\det(M^{\\mathsf{T}})^{-1}\\rvert = \\operatorname{vol}(L)^{-1}$となる。

**(3)** $L_1 \\subseteq L_2$ならば定義 58.2より直ちに$L_2^\\vee \\subseteq L_1^\\vee$である。$L_1, L_2$の表現行列$M_1, M_2$は整数遷移行列$A \\in M_r(\\mathbb{Z})$で$M_1 = M_2 A$と結ばれ、$\\det M_1 \\ne 0$より$\\lvert\\det A\\rvert \\in \\mathbb{N}$かつ$\\operatorname{vol}(L_1) = \\lvert\\det A\\rvert\\,\\operatorname{vol}(L_2)$を得る。とくに$\\operatorname{vol}(L_1) = \\operatorname{vol}(L_2)$なら$\\det A = \\pm 1$となり、余因子行列表示から$A^{-1} \\in M_r(\\mathbb{Z})$、よって$M_2 = M_1 A^{-1}$より$L_1 = L_2$が従う。$\\blacksquare$

具体例として、$\\mathbb{Z}[\\omega]$のノルムが与える二次形式$x^2 + xy + y^2$を実現する$2$次元格子$A_2$を手計算しよう。基底$(b_1, b_2)$で$Q(x b_1 + y b_2) = x^2 + xy + y^2$とおく。

ここで$Q(v) = \\frac{1}{2}B(v, v)$の係数$\\frac{1}{2}$を落とす**落とし穴**に注意する。$B(b_1, b_1) = 2Q(b_1) = 2$、$B(b_2, b_2) = 2$、および$B(b_1, b_2) = Q(b_1 + b_2) - Q(b_1) - Q(b_2) = 1$より、

$$
\\begin{aligned}
G &= \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}, \\\\
\\det G &= 3, \\\\
\\operatorname{vol}(A_2) &= \\sqrt{3}
\\end{aligned}
$$

を得る（$\\mathbb{R}^2$では$b_1 = {}^t(\\sqrt{2}, 0),\\ b_2 = {}^t(1/\\sqrt{2}, \\sqrt{3/2})$が表現行列$M = \\begin{pmatrix} \\sqrt{2} & 1/\\sqrt{2} \\\\ 0 & \\sqrt{3/2} \\end{pmatrix}$を与える）。この体積$\\operatorname{vol}(A_2) = \\sqrt{3} \\notin \\mathbb{N}$と<!--ref:lattice-poisson-theta#thm-58-1|定理 {n}.1-->[定理 58.1](#thm-58-1)<!--/ref--> (3)から、$A_2$はどの$B$-正規直交座標を選んでも$\\mathbb{Z}^2$（体積$1$）の部分格子にはなり得ないことが分かる。

最短非零ベクトルを求めるには、平方完成

$$
Q(x b_1 + y b_2) = x^2 + xy + y^2 = \\frac{(2x + y)^2 + 3y^2}{4}
$$

を見るのが早い。非零の$(x, y) \\in \\mathbb{Z}^2 \\setminus \\{(0, 0)\\}$では$(2x + y)^2 + 3y^2 > 0$かつ$x^2 + xy + y^2 \\in \\mathbb{Z}$ゆえ$Q(v)$は正の整数（$Q(v) \\ge 1$）であり、$Q(b_1) = 1$より最小値$Q(v) = 1$の解を探せばよい。$\\lvert y\\rvert \\ge 2$では$(2x + y)^2 + 3y^2 \\ge 12$となって$Q \\ge 3$であり、$Q = 1$では$y = 0$のとき$x^2 = 1$より$x = \\pm 1$、$y = \\pm 1$のとき$(2x \\pm 1)^2 + 3 = 4$すなわち$2x \\pm 1 = \\pm 1$より$(x, y) = (0, 1), (-1, 1), (0, -1), (1, -1)$を得る。よって最小値$Q(v) = 1$をとる最短非零ベクトルは$\\pm b_1, \\pm b_2, \\pm(b_1 - b_2)$の$6$本である（$\\mathbb{Z}[\\omega]$全体の計数や他格子の類例は<!--ex:dedekind-hecke#exr-56-1|第{n}章 問題 {n}.1-->[第56章 問題 56.1](../exercises/ex56.md#exr-56-1)<!--/ex-->でも扱っている）。双対基底は$G^{-1} = \\frac{1}{3}\\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}$より$b_1^\\vee = \\frac{2}{3}b_1 - \\frac{1}{3}b_2,\\ b_2^\\vee = -\\frac{1}{3}b_1 + \\frac{2}{3}b_2$となり、$w = m b_1^\\vee + n b_2^\\vee$（$m, n \\in \\mathbb{Z}$）に対して

$$
\\begin{aligned}
Q(w) &= \\frac{m^2 - mn + n^2}{3}, \\\\
\\operatorname{vol}(A_2^\\vee) &= \\frac{1}{\\sqrt{3}}
\\end{aligned}
$$

を得る。さらに$w = m b_1^\\vee + n b_2^\\vee = \\bigl(m - \\frac{m + n}{3}\\bigr)b_1 + \\bigl(n - \\frac{m + n}{3}\\bigr)b_2$より$w \\in A_2 \\iff m + n \\equiv 0 \\pmod 3$が成り立つから、係数の和をとる準同型$A_2^\\vee \\to \\mathbb{Z}/3\\mathbb{Z}$（$(m, n) \\mapsto m + n \\bmod 3$）は全射で核が$A_2$となる。したがって商群$A_2^\\vee / A_2$は位数$3$の巡回群となり、$A_2$は$A_2^\\vee$の指数$3$の部分格子である。

---

<a id="sec-58-2"></a>
## §58.2 多変数シュワルツ空間$\\mathcal{S}(\\mathbb{R}^r)$とフーリエ反転公式

::: prereq
### 広義リーマン積分の極限交換・微分とフビニ型順序交換 | <!--ref:improper-integrals-fubini#thm-18-1|第{n}章 §{n}.1 定理 {n}.1-->[第18章 §18.1 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->・<!--ref:improper-integrals-fubini#thm-18-2|§{n}.3 定理 {n}.2-->[§18.3 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->
共通の可積分優関数による積分記号下の微分と、反復絶対可積分な$2$変数積分の順序交換。

### $1$変数シュワルツ空間とフーリエ変換の基本性質 | <!--ref:improper-schwartz#def-19-1|第{n}章 §{n}.1 定義 {n}.1-->[第19章 §19.1 定義 19.1](./ch19-improper-integrals-and-schwartz-space.md#def-19-1)<!--/ref-->・<!--ref:improper-schwartz#thm-19-1|定理 {n}.1-->[定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref-->・<!--ref:fourier#thm-20-1|第{n}章 §{n}.2 定理 {n}.1-->[第20章 §20.2 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->
$\\mathcal{S}(\\mathbb{R})$とフーリエ変換の正規化・平行移動・変調・スケーリング則、および$1$変数フーリエ反転公式。

### ガウス自己双対性と$1$変数シフト付きポアソン和公式 | <!--ref:improper-schwartz#thm-19-2|第{n}章 §{n}.2 定理 {n}.2-->[第19章 §19.2 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref-->・<!--ref:poisson-theta#thm-21-2|第{n}章 §{n}.2 定理 {n}.2-->[第21章 §21.2 定理 21.2](./ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref-->
ガウス核のフーリエ変換と、$1$変数シフト付きポアソン和公式。

### 格子の体積と双対格子の行列表示 | <!--ref:lattice-poisson-theta#prop-58-1|§{n}.1 命題 {n}.1-->[§58.1 命題 58.1](#prop-58-1)<!--/ref-->・<!--ref:lattice-poisson-theta#thm-58-1|定理 {n}.1-->[定理 58.1](#thm-58-1)<!--/ref-->
表現行列$M$に対する$\\operatorname{vol}(L) = \\lvert\\det M\\rvert$と双対格子の表現行列$(M^{\\mathsf{T}})^{-1}$。
:::

多変数のフーリエ級数収束定理やルベーグ測度論を一から導入する代わりに、積型優関数$\\prod_{j=1}^r (1 + \\lvert x_j\\rvert)^{-2}$と「$1$座標だけの部分フーリエ変換が$r$変数シュワルツ性を保つこと」を示せば、<!--ref:poisson-theta#thm-21-2|第{n}章 定理 {n}.2-->[第21章 定理 21.2](./ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref-->の$1$変数ポアソン和公式を$r$回繰り返して多変数ポアソン和公式を証明できる。一般の傾いた格子から変数変換$g(u) = f(Mu)$で$\\mathbb{Z}^r$へ戻すと、標準ガウス関数$e^{-\\pi\\lvert x\\rvert^2}$であっても交差項が現れて一般に座標ごとの積へ分離しないため、各座標方向での滑らかさと急減少を保ったまま$1$軸ずつ変換できるこの性質が要になる。

<a id="def-58-3"></a>
> **定義 58.3（多変数シュワルツ空間$\\mathcal{S}(\\mathbb{R}^r)$・反復広義積分とフーリエ変換）**
> $r \\in \\mathbb{N}$とし、多重指数$\\alpha = (\\alpha_1, \\dots, \\alpha_r) \\in \\mathbb{Z}_{\\ge 0}^r$に対して$x^\\alpha := \\prod_{j=1}^r x_j^{\\alpha_j}$、$\\lvert\\alpha\\rvert_1 := \\sum_{j=1}^r \\alpha_j$、$\\partial^\\alpha f := \\partial_{x_1}^{\\alpha_1}\\cdots\\partial_{x_r}^{\\alpha_r} f$とおく。
>
> 1. **多変数シュワルツ空間$\\mathcal{S}(\\mathbb{R}^r)$**
>    $f \\in C^\\infty(\\mathbb{R}^r)$が、すべての$\\alpha, \\beta \\in \\mathbb{Z}_{\\ge 0}^r$に対して
>
>    $$
>    \\lVert f\\rVert_{\\alpha, \\beta} := \\sup_{x \\in \\mathbb{R}^r} \\bigl\\lvert x^\\alpha \\partial^\\beta f(x)\\bigr\\rvert < \\infty
>    $$
>
>    を満たすとき、$f$を$\\mathbb{R}^r$上の**シュワルツ関数**といい、その全体を$\\mathcal{S}(\\mathbb{R}^r)$と記す。
> 2. **反復広義積分**
>    ある定数$C > 0$に対し$\\lvert g(x)\\rvert \\le C \\prod_{j=1}^r (1 + \\lvert x_j\\rvert)^{-2}$（$\\forall x \\in \\mathbb{R}^r$）を満たす連続関数$g\\colon \\mathbb{R}^r \\to \\mathbb{C}$について、反復広義リーマン積分を
>
>    $$
>    \\int_{\\mathbb{R}^r} g(x)\\,dx
>    := \\int_{-\\infty}^{\\infty} \\cdots \\left(\\int_{-\\infty}^{\\infty} g(x_1, \\dots, x_r)\\,dx_r\\right)\\cdots dx_1
>    $$
>
>    と定める（順序独立性は<!--ref:lattice-poisson-theta#lem-58-1|補題 {n}.1-->[補題 58.1](#lem-58-1)<!--/ref--> (1)で示す）。
> 3. **多変数フーリエ変換**
>    $f \\in \\mathcal{S}(\\mathbb{R}^r)$に対して、その**フーリエ変換**$\\widehat{f}\\colon \\mathbb{R}^r \\to \\mathbb{C}$を
>
>    $$
>    \\widehat{f}(y) := \\int_{\\mathbb{R}^r} f(x) e(-x \\cdot y)\\,dx \\qquad (y \\in \\mathbb{R}^r)
>    $$
>
>    と定める（ただし$x \\cdot y := \\sum_{j=1}^r x_j y_j$）。

$(1 + \\lvert t\\rvert)^2 \\le 2(1 + t^2)$を$j = 1, \\dots, r$で掛け合わせると$\\prod_{j=1}^r (1 + \\lvert x_j\\rvert)^2 \\le 2^r \\sum_{\\varepsilon \\in \\{0, 1\\}^r} x^{2\\varepsilon}$となるため、$f \\in \\mathcal{S}(\\mathbb{R}^r)$は定数$C_{\\alpha, \\beta}(f) := 2^r \\sum_{\\varepsilon \\in \\{0, 1\\}^r} \\lVert f\\rVert_{\\alpha + 2\\varepsilon, \\beta} < \\infty$による**積型優関数評価**

$$
\\bigl\\lvert x^\\alpha \\partial^\\beta f(x)\\bigr\\rvert
\\le \\frac{C_{\\alpha, \\beta}(f)}{\\prod_{j=1}^r (1 + \\lvert x_j\\rvert)^2} \\qquad (\\forall x \\in \\mathbb{R}^r)
$$

を満たす。この評価から積分順序交換・線形変数変換・部分フーリエ変換の不変性とフーリエ反転公式を示す。部分フーリエ変換の証明では、微分した積分から正の冪を左辺に降ろす<!--mn:mn-58-2-->ため、周波数$y_k = 0$で割らずに全点で上界が得られる。

::: margin mn-58-2 | ゼロ除算を避ける部分積分の向き | 微分した積分から正の冪を左辺に降ろす
$e(-x_k y_k)$を積分して$y_k$で割る向きに部分積分すると、$y_k = 0$の近傍を別扱いする必要があります。代わりに$\\partial_{x_k}^{\\alpha_k} h$と$e(-x_k y_k)$の積から部分積分すれば、$e(-x_k y_k)$に微分がかかり正の冪$(2\\pi i y_k)^{\\alpha_k}$が左辺に出るため、$y_k = 0$を含む全点で等式が成立します。
:::

<a id="lem-58-1"></a>
> **補題 58.1（積型優関数・変数変換と部分フーリエ変換の不変性）**
> 1. **積分の順序不変性**
>    連続関数$g\\colon \\mathbb{R}^r \\to \\mathbb{C}$が定数$C > 0$に対して$\\lvert g(x)\\rvert \\le C\\prod_{j=1}^r (1 + \\lvert x_j\\rvert)^{-2}$を満たすとき、任意の変数順序での反復広義積分が存在してすべて$\\int_{\\mathbb{R}^r} g(x)\\,dx$に一致する。
> 2. **可逆線形変換と$\\mathcal{S}(V)$の定義**
>    任意の$A \\in \\mathrm{GL}_r(\\mathbb{R})$と$f \\in \\mathcal{S}(\\mathbb{R}^r)$に対し$f \\circ A \\in \\mathcal{S}(\\mathbb{R}^r)$であり、
>
>    $$
>    \\int_{\\mathbb{R}^r} f(Ax)\\,dx = \\frac{1}{\\lvert\\det A\\rvert}\\int_{\\mathbb{R}^r} f(z)\\,dz
>    $$
>
>    が成り立つ。よって$(V, B)$上のシュワルツ空間$\\mathcal{S}(V)$、積分$\\int_V f(v)\\,d\\mu_B(v)$、およびフーリエ変換$\\widehat{f}(w) := \\int_V f(v)e\\bigl(-B(v, w)\\bigr)\\,d\\mu_B(v)$は$B$-正規直交基底の選び方に依らず定まる。
> 3. **部分フーリエ変換の$\\mathcal{S}(\\mathbb{R}^r)$不変性**
>    各$k \\in \\{1, \\dots, r\\}$と$f \\in \\mathcal{S}(\\mathbb{R}^r)$に対し、第$k$座標の部分フーリエ変換
>
>    $$
>    (\\mathcal{F}_k f)(x_1, \\dots, x_{k-1}, y_k, x_{k+1}, \\dots, x_r)
>    := \\int_{-\\infty}^{\\infty} f(x_1, \\dots, x_k, \\dots, x_r)e(-x_k y_k)\\,dx_k
>    $$
>
>    は$\\mathcal{S}(\\mathbb{R}^r)$に属し、$\\widehat{f} = (\\mathcal{F}_1 \\circ \\cdots \\circ \\mathcal{F}_r f) \\in \\mathcal{S}(\\mathbb{R}^r)$である。さらにすべての$x \\in \\mathbb{R}^r$に対して二重変換$\\widehat{\\widehat{f}}(x) = f(-x)$、したがって**多変数フーリエ反転公式**
>
>    $$
>    f(x) = \\int_{\\mathbb{R}^r} \\widehat{f}(y)e(x \\cdot y)\\,dy
>    $$
>
>    が成り立つ。

**証明.** **(1)** $\\int_{-\\infty}^\\infty (1 + \\lvert t\\rvert)^{-2}\\,dt = 2$を用いる。第$k$変数を除く残りの変数を$x' \\in \\mathbb{R}^{r-1}$と書き、$G(x') := \\int_{-\\infty}^\\infty g(x)\\,dx_k$とおく。任意の収束列$x'^{(m)} \\to x'^{(0)}$（ある有界閉箱$[-B, B]^{r-1}$に含まれる）と任意の$[c, d] \\subset \\mathbb{R}$に対し、コンパクト箱$[-B, B]^{r-1} \\times [c, d]$上での$g$の一様連続性から$x_k \\mapsto g(x'^{(m)}, x_k)$は$[c, d]$上で$g(x'^{(0)}, x_k)$に一様収束する。

また$x_k \\mapsto g(x'^{(m)}, x_k)$は共通の可積分優関数$C(1 + \\lvert x_k\\rvert)^{-2}$で抑えられるため、<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (1)より$G(x'^{(m)}) \\to G(x'^{(0)})$となる。よって$G$は$\\mathbb{R}^{r-1}$上同時連続で$\\lvert G(x')\\rvert \\le 2C\\prod_{j \\ne k}(1 + \\lvert x_j\\rvert)^{-2}$を満たす。

反復積分の途中で残っている添字の集合を$J \\subseteq \\{1, \\dots, r\\}$（$\\lvert J\\rvert \\ge 2$）とすると、この段階の被積分関数も$\\mathbb{R}^J$上同時連続で、$C_J := 2^{r - \\lvert J\\rvert}C$により積型上界$C_J\\prod_{j \\in J}(1 + \\lvert x_j\\rvert)^{-2}$を満たす。残りの変数を固定すれば、隣接する$2$変数$x_a, x_b$（$a, b \\in J,\\ a \\ne b$）について両方向の局所一様優関数をもち、反復絶対積分もどちらの順でも$4C_J\\prod_{j \\in J \\setminus \\{a, b\\}}(1 + \\lvert x_j\\rvert)^{-2}$以下となるから、<!--ref:improper-integrals-fubini#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->より積分順序を交換でき、隣接互換の積から全順序の一致を得る。

**(2)** 多変数の連鎖律と$x = A^{-1}z$（$z := Ax$）の各成分の線形表示より、$x^\\alpha \\partial^\\beta(f \\circ A)(x)$は$z^\\delta(\\partial^\\gamma f)(z)$（$\\lvert\\delta\\rvert_1 \\le \\lvert\\alpha\\rvert_1,\\ \\lvert\\gamma\\rvert_1 \\le \\lvert\\beta\\rvert_1$）の有限定数係数一次結合ゆえ$f \\circ A \\in \\mathcal{S}(\\mathbb{R}^r)$である。次に$A \\in \\mathrm{GL}_r(\\mathbb{R})$を$3$種の基本行列の積に分解して$1$回ずつ示せばよい。

$2$座標の入替は(1)より不変である。第$k$座標の$a \\ne 0$倍と第$k$座標への$c x_j$加算（$j \\ne k$）は、(1)を用いて第$k$座標を最内積分に回して$1$変数置換を行えば各々$\\lvert a\\rvert^{-1}$倍と$1$倍となり、変数変換公式を得る。直交変換$O \\in \\mathrm{O}_r(\\mathbb{R})$は$\\lvert\\det O\\rvert = 1$かつ$B$-正規直交基底による同一視のもとで$B(Ox, Ow) = (Ox) \\cdot (Ow) = x \\cdot w$ゆえ、$\\mathcal{S}(V)$、$\\int_V f\\,d\\mu_B$、および$\\widehat{f}$は基底に依らない。

**(3)** 第$k$以外の変数を$x' = (x_1, \\dots, x_{k-1}, x_{k+1}, \\dots, x_r) \\in \\mathbb{R}^{r-1}$、評価点を$z = (x_1, \\dots, x_{k-1}, y_k, x_{k+1}, \\dots, x_r) \\in \\mathbb{R}^r$と記し、対応する多重指数を$\\alpha' := (\\alpha_j)_{j \\ne k},\\ \\beta' := (\\beta_j)_{j \\ne k}$とおく。各座標方向への偏微分では残りの$r - 1$変数を固定して$1$変数パラメータ積分とみなせる。被積分関数の各偏導関数は積型優関数より$z$に依らない可積分優関数$C(1 + \\lvert x_k\\rvert)^{-2}$で抑えられるため、<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (2)を$1$変数ずつ反復適用して全偏導関数の積分表示式

$$
\\partial_{x'}^{\\beta'} \\partial_{y_k}^{\\beta_k} (\\mathcal{F}_k f)(z)
= \\int_{-\\infty}^{\\infty} (-2\\pi i x_k)^{\\beta_k} (\\partial_{x'}^{\\beta'} f)(x)\\,e(-x_k y_k)\\,dx_k
$$

を得る。さらに各偏導関数も(1)と同じ収束列の議論により$\\mathbb{R}^r$上同時連続であるから、$\\mathcal{F}_k f \\in C^\\infty(\\mathbb{R}^r)$が従う。任意の$\\alpha, \\beta \\in \\mathbb{Z}_{\\ge 0}^r$に対し$h(x) := (-2\\pi i x_k)^{\\beta_k} (x')^{\\alpha'} (\\partial_{x'}^{\\beta'} f)(x) \\in \\mathcal{S}(\\mathbb{R}^r)$とおき、$[-R, R]$上で$(\\partial_{x_k}^{\\alpha_k} h)(x)\\,e(-x_k y_k)$を$\\alpha_k$回部分積分すると、$R \\to \\infty$で境界項は$\\partial_{x_k}^j h$の積型優関数より消え、

$$
(2\\pi i y_k)^{\\alpha_k} (x')^{\\alpha'} \\partial^\\beta(\\mathcal{F}_k f)(z)
= \\int_{-\\infty}^{\\infty} (\\partial_{x_k}^{\\alpha_k} h)(x)\\,e(-x_k y_k)\\,dx_k
$$

が$y_k = 0$を含む全$z \\in \\mathbb{R}^r$で成り立つ。第$k$成分のみが$\\alpha_k$で他の成分がすべて$0$である多重指数を$\\gamma := (0, \\dots, 0, \\alpha_k, 0, \\dots, 0) \\in \\mathbb{Z}_{\\ge 0}^r$とし、積型優関数定数$C_h := C_{0, \\gamma}(h)$を用いれば

$$
\\begin{aligned}
\\bigl\\lvert y_k^{\\alpha_k} (x')^{\\alpha'} \\partial^\\beta(\\mathcal{F}_k f)(z)\\bigr\\rvert
&\\le \\frac{C_h}{(2\\pi)^{\\alpha_k}} \\int_{-\\infty}^{\\infty}\\frac{dx_k}{(1 + \\lvert x_k\\rvert)^2} \\\\
&= \\frac{2 C_h}{(2\\pi)^{\\alpha_k}} < \\infty
\\end{aligned}
$$

を得るから$\\mathcal{F}_k f \\in \\mathcal{S}(\\mathbb{R}^r)$である。(1)より$\\widehat{f} = \\mathcal{F}_1 \\circ \\cdots \\circ \\mathcal{F}_r f \\in \\mathcal{S}(\\mathbb{R}^r)$も従う。さらに$j \\ne k$と$g \\in \\mathcal{S}(\\mathbb{R}^r)$に対し、他の変数を固定した$2$変数連続関数$(x_j, x_k) \\mapsto g(x)e(-x_j y_j - x_k y_k)$は積型優関数評価より$C_{0, 0}(g)(1 + \\lvert x_j\\rvert)^{-2}(1 + \\lvert x_k\\rvert)^{-2}$で抑えられるため、(1)と$\\mathcal{F}_k g, \\mathcal{F}_j g \\in \\mathcal{S}(\\mathbb{R}^r)$から積分順序を交換でき、別座標の部分変換は可換（$\\mathcal{F}_j \\circ \\mathcal{F}_k = \\mathcal{F}_k \\circ \\mathcal{F}_j$）である。また第$k$座標以外を固定した$1$変数関数$t \\mapsto g(x_1, \\dots, t, \\dots, x_r)$は$\\mathcal{S}(\\mathbb{R})$に属するから、<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref--> (2)を$-x_k$に適用すれば$(\\mathcal{F}_k^2 g)(x_1, \\dots, x_k, \\dots, x_r) = g(x_1, \\dots, -x_k, \\dots, x_r)$と第$k$座標のみの符号反転になる。よって可換性から$\\widehat{\\widehat{f}} = (\\mathcal{F}_1 \\circ \\cdots \\circ \\mathcal{F}_r)^2 f = (\\mathcal{F}_1^2 \\circ \\cdots \\circ \\mathcal{F}_r^2)f$は全座標の符号を反転して$\\widehat{\\widehat{f}}(x) = f(-x)$を与え、$x$を$-x$に替えて$f(x) = \\widehat{\\widehat{f}}(-x) = \\int_{\\mathbb{R}^r} \\widehat{f}(y)e(x \\cdot y)\\,dy$を得る。$\\blacksquare$

---

<a id="sec-58-3"></a>
## §58.3 一般格子と双対格子上の多変数ポアソン和公式

::: prereq
### フーリエ変換の平行移動則とガウス自己双対性 | <!--ref:improper-schwartz#thm-19-1|第{n}章 §{n}.1 定理 {n}.1-->[第19章 §19.1 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref-->・<!--ref:improper-schwartz#thm-19-2|§{n}.2 定理 {n}.2-->[§19.2 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref-->
$f_h(x) = f(x - h)$に対する$\\widehat{f_h}(y) = e^{-2\\pi i h y}\\widehat{f}(y)$と、ガウス関数$e^{-\\pi x^2}$のフーリエ自己双対性。

### $1$変数シフト付きポアソン和公式 | <!--ref:poisson-theta#thm-21-2|第{n}章 §{n}.2 定理 {n}.2-->[第21章 §21.2 定理 21.2](./ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref-->
$f \\in \\mathcal{S}(\\mathbb{R})$に対する周期化展開$\\sum_{m \\in \\mathbb{Z}} f(x + m) = \\sum_{n \\in \\mathbb{Z}} \\widehat{f}(n)e^{2\\pi i n x}$（左辺は絶対かつコンパクト集合上一様収束、右辺は$\\mathbb{R}$全体で絶対一様収束）。

### 格子の体積と双対格子の座標表示 | <!--ref:lattice-poisson-theta#def-58-1|§{n}.1 定義 {n}.1-->[§58.1 定義 58.1](#def-58-1)<!--/ref-->・<!--ref:lattice-poisson-theta#def-58-2|定義 {n}.2-->[定義 58.2](#def-58-2)<!--/ref-->・<!--ref:lattice-poisson-theta#thm-58-1|定理 {n}.1-->[定理 58.1](#thm-58-1)<!--/ref-->
表現行列$M$に対する$\\operatorname{vol}(L) = \\lvert\\det M\\rvert$と、$m \\mapsto (M^{\\mathsf{T}})^{-1}m$による$\\mathbb{Z}^r$から双対格子$L^\\vee$への全単射。

### 多変数シュワルツ空間の変数変換と部分フーリエ変換 | <!--ref:lattice-poisson-theta#def-58-3|§{n}.2 定義 {n}.3-->[§58.2 定義 58.3](#def-58-3)<!--/ref-->・<!--ref:lattice-poisson-theta#lem-58-1|補題 {n}.1-->[補題 58.1](#lem-58-1)<!--/ref-->
積型優関数評価、線形変数変換のヤコビアン$\\lvert\\det A\\rvert^{-1}$、および第$k$座標の部分フーリエ変換$\\mathcal{F}_k\\colon \\mathcal{S}(\\mathbb{R}^r) \\to \\mathcal{S}(\\mathbb{R}^r)$による分解$\\widehat{f} = \\mathcal{F}_1 \\circ \\cdots \\circ \\mathcal{F}_r f$。
:::

部分フーリエ変換の反復で$\\mathcal{S}(\\mathbb{R}^r)$が保たれるため、<!--ref:poisson-theta#thm-21-2|第{n}章 定理 {n}.2-->[第21章 定理 21.2](./ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref--> (2)を$1$座標ずつ適用して一般の格子$L$のポアソン和公式を証明しよう。平行移動では<!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref--> (4)の$f_h(x) = f(x - h)$と逆の$x + v$をとるため位相の符号が$+$になる。

<a id="thm-58-2"></a>
> **定理 58.2（多変数ポアソン和公式）**
> 1. **$\\mathbb{Z}^r$上のシフト付きポアソン和公式**
>    任意の$f \\in \\mathcal{S}(\\mathbb{R}^r)$と$x \\in \\mathbb{R}^r$に対し、両辺の多重級数は絶対収束し（左辺はコンパクト集合上一様、右辺は$\\mathbb{R}^r$全体で一様収束し）、
>
>    $$
>    \\sum_{n \\in \\mathbb{Z}^r} f(x + n)
>    = \\sum_{m \\in \\mathbb{Z}^r} \\widehat{f}(m) e(m \\cdot x)
>    $$
>
>    が成り立つ。
> 2. **一般の格子$L$上のシフト付きポアソン和公式**
>    $(V, B)$を$r$次元実内積空間、$L \\subset V$を格子、$L^\\vee$を双対格子とする。任意の$f \\in \\mathcal{S}(V)$と$v \\in V$に対し両辺は絶対収束し、
>
>    $$
>    \\sum_{\\ell \\in L} f(v + \\ell)
>    = \\frac{1}{\\operatorname{vol}(L)} \\sum_{\\eta \\in L^\\vee} \\widehat{f}(\\eta)\\,e\\bigl(B(\\eta, v)\\bigr) \\tag{58.2}
>    $$
>
>    が成り立つ（とくに$v = 0$で$\\sum_{\\ell \\in L} f(\\ell) = \\operatorname{vol}(L)^{-1}\\sum_{\\eta \\in L^\\vee} \\widehat{f}(\\eta)$）。

**証明.** **(1)** $x \\in K \\subset [-R, R]^r$（$R \\ge 0$）と任意の$n \\in \\mathbb{Z}^r$に対して、各成分で$1 + \\lvert n_j\\rvert \\le 1 + \\lvert x_j\\rvert + \\lvert x_j + n_j\\rvert \\le (1 + R)(1 + \\lvert x_j + n_j\\rvert)$が成り立つから、

$$
\\sup_{x \\in K}\\lvert f(x + n)\\rvert
\\le (1 + R)^{2r} C_{0, 0}(f)\\prod_{j=1}^r \\frac{1}{(1 + \\lvert n_j\\rvert)^2}
$$

で全項が一括して抑えられ、$\\sum_{m \\in \\mathbb{Z}}(1 + \\lvert m\\rvert)^{-2} < \\infty$より左辺は$K$上絶対一様収束する。右辺も<!--ref:lattice-poisson-theta#lem-58-1|補題 {n}.1-->[補題 58.1](#lem-58-1)<!--/ref--> (3)の$\\widehat{f} \\in \\mathcal{S}(\\mathbb{R}^r)$と$\\lvert e(m \\cdot x)\\rvert = 1$に$R = 0$の上界を適用して$\\mathbb{R}^r$全体で絶対一様収束する。

次に$h_r := f$、$h_{k-1} := \\mathcal{F}_k h_k \\in \\mathcal{S}(\\mathbb{R}^r)$（$k = r, \\dots, 1$）とおく。中間段階$k$における和の一般項

$$
h_k(x_1 + n_1, \\dots, x_k + n_k, m_{k+1}, \\dots, m_r)
\\prod_{j=k+1}^r e(m_j x_j)
$$

は、先頭$k$変数のシフト$x_j + n_j$、残り$r - k$変数の無シフト$m_j$、および絶対値$1$の位相因子からなるため、上と同じ積型評価

$$
(1 + R)^{2k} C_{0, 0}(h_k)
\\left(\\prod_{j=1}^k \\frac{1}{(1 + \\lvert n_j\\rvert)^2}\\right)
\\left(\\prod_{j=k+1}^r \\frac{1}{(1 + \\lvert m_j\\rvert)^2}\\right)
$$

で抑えられて$\\mathbb{Z}^r$上絶対収束する。よって第$k$座標の$1$変数関数に<!--ref:poisson-theta#thm-21-2|第{n}章 定理 {n}.2-->[第21章 定理 21.2](./ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref--> (2)を適用しつつ和の順序を自由に入れ替えることができ、

$$
\\begin{aligned}
\\sum_{n \\in \\mathbb{Z}^r} f(x + n)
&= \\sum_{n_1, \\dots, n_{r-1} \\in \\mathbb{Z}} \\sum_{m_r \\in \\mathbb{Z}}
h_{r-1}(x_1 + n_1, \\dots, x_{r-1} + n_{r-1}, m_r) e(m_r x_r) \\\\
&= \\cdots \\\\
&= \\sum_{m \\in \\mathbb{Z}^r} h_0(m) e(m \\cdot x)
\\end{aligned}
$$

となる。$h_0 = \\mathcal{F}_1 \\circ \\cdots \\circ \\mathcal{F}_r f = \\widehat{f}$より(1)が証明された。

**(2)** まず$v = 0$を示す。$B$-正規直交座標で$L = M\\mathbb{Z}^r$（$M \\in \\mathrm{GL}_r(\\mathbb{R})$）と表し$g(u) := f(Mu) \\in \\mathcal{S}(\\mathbb{R}^r)$（<!--ref:lattice-poisson-theta#lem-58-1|補題 {n}.1-->[補題 58.1](#lem-58-1)<!--/ref--> (2)）とおくと、$z = Mu$の変数変換より

$$
\\begin{aligned}
\\widehat{g}(m)
&= \\frac{1}{\\lvert\\det M\\rvert} \\int_{\\mathbb{R}^r} f(z) e\\bigl(-z \\cdot (M^{\\mathsf{T}})^{-1}m\\bigr)\\,dz \\\\
&= \\frac{1}{\\operatorname{vol}(L)} \\widehat{f}\\bigl((M^{\\mathsf{T}})^{-1}m\\bigr)
\\end{aligned}
$$

となる。<!--ref:lattice-poisson-theta#thm-58-1|定理 {n}.1-->[定理 58.1](#thm-58-1)<!--/ref--> (1)より$m \\mapsto (M^{\\mathsf{T}})^{-1}m$は$\\mathbb{Z}^r$と$L^\\vee$の全単射ゆえ、(1)の$x = 0$を$g$に適用して$v = 0$の公式を得る。

一般の$v \\in V$では$T_v f(x) := f(x + v)$をおく。座標$w = x + v$で$x^\\alpha \\partial^\\beta(f(x + v)) = (w - v)^\\alpha (\\partial^\\beta f)(w)$が$w^\\gamma(\\partial^\\beta f)(w)$の有限一次結合となるため$T_v f \\in \\mathcal{S}(V)$であり、<!--ref:lattice-poisson-theta#lem-58-1|補題 {n}.1-->[補題 58.1](#lem-58-1)<!--/ref--> (1)のもとで各座標の$1$変数平行移動から

$$
\\widehat{T_v f}(\\eta)
= \\int_V f(w) e\\bigl(-B(w - v, \\eta)\\bigr)\\,d\\mu_B(w)
= \\widehat{f}(\\eta)\\,e\\bigl(B(\\eta, v)\\bigr)
$$

を得る。よって$v = 0$の公式を$T_v f$に適用すれば式$(58.2)$が従う。$\\blacksquare$

$A_2$格子（$r = 2,\\ \\operatorname{vol}(A_2) = \\sqrt{3}$）に$2$変数ガウス関数$f(v) := e^{-\\pi B(v, v)} = e^{-2\\pi Q(v)}$を入れて参考数値で検算しよう（$B$-正規直交座標で$f(x) = e^{-\\pi x_1^2}e^{-\\pi x_2^2}$と分離されるため、<!--ref:improper-schwartz#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref--> (2)より$\\widehat{f} = f$）。$A_2$の平方完成$(2x + y)^2 + 3y^2 = 4n$では$n = 2$で非負となる$8 - 3y^2$は$8, 5$のみで平方数にならず、同様に双対側の$\\eta = m b_1^\\vee + n b_2^\\vee \\in A_2^\\vee$に対する$Q(\\eta) = \\frac{m^2 - mn + n^2}{3}$では$(2m - n)^2 + 3n^2 = 4k$として$k = 3Q(\\eta)$の解を数えられる。これにより$A_2$で$Q(v) = 0, 1, 2, 3$の解数はそれぞれ$1, 6, 0, 6$個、双対$A_2^\\vee$で$3Q(\\eta) = 0, 1, 2, 3, 4, 5, 6, 7$の解数はそれぞれ$1, 6, 0, 6, 6, 0, 0, 12$個である。

実験として双方の和を基底座標$\\lvert x\\rvert, \\lvert y\\rvert \\le 10$および$\\lvert m\\rvert, \\lvert n\\rvert \\le 10$までとって数値丸めすると（ここに示す数値は証明ではなく近似検算である）、

$$
\\begin{aligned}
1 + 6 e^{-2\\pi} + \\cdots
&\\approx 1.011205, \\\\
\\frac{1}{\\sqrt{3}}\\left(1 + 6 e^{-2\\pi/3} + 6 e^{-2\\pi} + 6 e^{-8\\pi/3} + 12 e^{-14\\pi/3} + \\cdots\\right)
&\\approx 1.011205
\\end{aligned}
$$

となる（$6 e^{-8\\pi/3}$までの部分和は約$1.011202$であり、$12 e^{-14\\pi/3}/\\sqrt{3} \\approx 0.000003$を加えると$1.011205$で揃う）。第$1$項の体積逆数$1/\\sqrt{3} \\approx 0.577350$に、双対格子の初項群$6e^{-2\\pi/3}/\\sqrt{3} \\approx 0.426586$のほかに残りの殻の寄与も合わさって左右が一致することが分かる。

ここまでで、一般の急減少関数$f \\in \\mathcal{S}(V)$に対して原格子$L$上の和を、体積の逆数$\\operatorname{vol}(L)^{-1}$を掛けた双対格子$L^\\vee$側の$\\widehat{f}$の和へ書き換える公式（<!--ref:lattice-poisson-theta#thm-58-2|定理 {n}.2-->[定理 58.2](#thm-58-2)<!--/ref-->）が一つ完成した。長い本章を途中で区切って読み直すときはこの等式から再開すればよく、次節では上の検算にならってここにガウス関数を入れ、同じ長さの格子点を束ねた母関数とその反転公式を導く。

---

<a id="sec-58-4"></a>
## §58.4 テータ級数の反転

::: prereq
### べき級数の収束半径・オイラーの公式と複素対数の主値 | <!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->・<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->・<!--ref:complex-powers#def-6-5|§{n}.4 定義 {n}.5-->[§6.4 定義 6.5](./ch06-holomorphic-and-complex-powers.md#def-6-5)<!--/ref-->
べき級数の収束半径判定、$e^{x + iy} = e^x(\\cos y + i\\sin y)$、および$\\mathbb{C} \\setminus (-\\infty, 0]$上の主値対数による複素べき$z^s$。

### 一致の定理とワイエルシュトラスの正則収束定理 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-3|§{n}.2 定理 {n}.3-->[§8.2 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->
連結領域内の集積点による一意延長と、広義一様収束極限の正則性・項別微分。

### パラメータ付き広義積分の正則性とガウス自己双対性 | <!--ref:identity-continuation#thm-8-4|第{n}章 §{n}.3 定理 {n}.4-->[第8章 §8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->・<!--ref:improper-schwartz#thm-19-2|第{n}章 §{n}.2 定理 {n}.2-->[第19章 §19.2 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref-->
優関数のもとでの積分の正則性と、スケール付きガウス関数のフーリエ変換。

### ヤコビの$1$次元テータ反転と多変数ポアソン和公式 | <!--ref:poisson-theta#thm-21-3|第{n}章 §{n}.3 定理 {n}.3-->[第21章 §21.3 定理 21.3](./ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref-->・<!--ref:lattice-poisson-theta#thm-58-2|§{n}.3 定理 {n}.2-->[§58.3 定理 58.2](#thm-58-2)<!--/ref-->
$1$次元テータ関数$\\theta(t)$の反転公式$\\theta(1/t) = \\sqrt{t}\\,\\theta(t)$、および一般格子$L$のポアソン和公式。

### 格子の最短ベクトル評価と双対格子 | <!--ref:lattice-poisson-theta#prop-58-1|§{n}.1 命題 {n}.1-->[§58.1 命題 58.1](#prop-58-1)<!--/ref-->・<!--ref:lattice-poisson-theta#thm-58-1|定理 {n}.1-->[定理 58.1](#thm-58-1)<!--/ref-->
$Q(v)$の下界評価および$\\operatorname{vol}(L)$と$L^\\vee$の関係。
:::

<!--ref:lattice-poisson-theta#thm-58-2|定理 {n}.2-->[定理 58.2](#thm-58-2)<!--/ref-->に上半平面$\\mathbb{H} := \\{\\tau \\in \\mathbb{C} : \\operatorname{Im}(\\tau) > 0\\}$の複素ガウス核を入れると、格子上の点の個数を係数にもつ正則関数$\\theta_L(\\tau)$とその反転公式が得られる。<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (2)より$\\tau = x + iy \\in \\mathbb{H}$（$y > 0$）で$e(\\tau Q(v)) = e^{-2\\pi y Q(v)} e^{2\\pi i x Q(v)}$となるため、虚部$y = \\operatorname{Im}(\\tau) > 0$が級数を絶対収束させるガウス減衰を、実部$x = \\operatorname{Re}(\\tau)$が殻$Q(v)$の値を周波数として記録する位相を担う。

<a id="def-58-4"></a>
> **定義 58.4（格子テータ級数と殻計数関数）**
> $(V, B)$を$r$次元実内積空間、$L \\subset V$を格子とし、$\\mathbb{H} := \\{\\tau \\in \\mathbb{C} : \\operatorname{Im}(\\tau) > 0\\}$とおく。
>
> 1. $\\tau \\in \\mathbb{H}$に対して、$L$の**格子テータ級数**（lattice theta series）を
>
>    $$
>    \\begin{aligned}
>    \\theta_L(\\tau)
>    &:= \\sum_{v \\in L} e\\bigl(\\tau Q(v)\\bigr) \\\\
>    &= \\sum_{v \\in L} \\exp\\bigl(\\pi i \\tau B(v, v)\\bigr)
>    \\end{aligned}
>    $$
>
>    と定義する（正則性は次の<!--ref:lattice-poisson-theta#prop-58-2|命題 {n}.2-->[命題 58.2](#prop-58-2)<!--/ref-->で示す）。
> 2. 任意の実数$\\rho \\ge 0$に対し、$r_L(\\rho) := \\#\\{v \\in L : Q(v) = \\rho\\}$と記す（<!--ref:lattice-poisson-theta#prop-58-1|命題 {n}.1-->[命題 58.1](#prop-58-1)<!--/ref--> (2)より有限で$r_L(0) = 1$）。

$r = 1,\\ L = \\mathbb{Z},\\ B(x, y) = xy$（$Q(n) = \\frac{1}{2}n^2$）で$\\tau = it$（$t > 0$）をとれば、$\\theta_{\\mathbb{Z}}(it) = \\theta(t)$となり<!--ref:poisson-theta#def-21-2|第{n}章 定義 {n}.2-->[第21章 定義 21.2](./ch21-fourier-series-poisson-and-theta.md#def-21-2)<!--/ref-->のヤコビのテータ関数に一致する。次に$\\theta_L(\\tau)$の正則性、偏微分の評価、および$\\operatorname{Im}(\\tau) \\to +\\infty$での指数減衰を示そう。後続の章で無限遠点での振る舞いを扱うとき<!--mn:mn-58-3-->、展開変数$u := e(\\tau)$を用いる。

::: margin mn-58-3 | 展開変数$u = e(\\tau)$の定義域 | 無限遠点での振る舞いを扱うとき
$\\operatorname{Im}(\\tau) > 0$では$0 < \\lvert e(\\tau)\\rvert = e^{-2\\pi\\operatorname{Im}(\\tau)} < 1$ゆえ、$\\tau \\mapsto u = e(\\tau)$は$\\mathbb{H}$を穿孔開単位円板$D(0, 1) \\setminus \\{0\\}$へ全射で移し、$\\operatorname{Im}(\\tau) \\to +\\infty$が$u \\to 0$に対応します。
:::

<a id="prop-58-2"></a>
> **命題 58.2（格子テータ級数の正則性・微分評価・$\\operatorname{Im}(\\tau) \\to +\\infty$減衰と$u$展開）**
> $(V, B)$を$r$次元実内積空間、$L \\subset V$を格子とし、$\\rho_{\\min} := \\min_{v \\in L \\setminus \\{0\\}} Q(v) > 0$とおく。
>
> 1. **正則性と項別偏微分**
>    $\\theta_L(\\tau)$は$\\mathbb{H}$上で絶対かつ広義一様収束する正則関数であり、$\\tau = x + iy \\in \\mathbb{H}$について
>
>    $$
>    \\begin{aligned}
>    \\theta_L^{(k)}(\\tau) &= \\sum_{v \\in L} \\bigl(2\\pi i Q(v)\\bigr)^k e\\bigl(\\tau Q(v)\\bigr), \\\\
>    \\frac{\\partial^{a + b}\\theta_L}{\\partial x^a \\partial y^b}(\\tau) &= i^b\\,\\theta_L^{(a + b)}(\\tau) \\qquad (a, b, k \\in \\mathbb{Z}_{\\ge 0})
>    \\end{aligned}
>    $$
>
>    が同じ意味で絶対かつ広義一様収束して成り立つ。
> 2. **$\\operatorname{Im}(\\tau) \\to +\\infty$での指数減衰**
>    任意の$t_0 > 0$と$k \\in \\mathbb{Z}_{\\ge 0}$に対し定数$C_k(L, t_0) > 0$が存在し、$\\mathbb{H}_{t_0} := \\{\\tau \\in \\mathbb{C} : \\operatorname{Im}(\\tau) \\ge t_0\\}$上で
>
>    $$
>    \\begin{aligned}
>    \\lvert\\theta_L(\\tau) - 1\\rvert &\\le C_0(L, t_0)\\,e^{-2\\pi\\rho_{\\min}\\operatorname{Im}(\\tau)}, \\\\
>    \\bigl\\lvert\\theta_L^{(k)}(\\tau)\\bigr\\rvert &\\le C_k(L, t_0)\\,e^{-2\\pi\\rho_{\\min}\\operatorname{Im}(\\tau)} \\qquad (k \\ge 1)
>    \\end{aligned}
>    $$
>
>    が成り立つ。
> 3. **整数値$Q$の$u = e(\\tau)$べき級数展開**
>    全$v \\in L$で$Q(v) \\in \\mathbb{Z}_{\\ge 0}$のとき、$\\tau \\in \\mathbb{H}$と$u := e(\\tau) \\in D(0, 1) \\setminus \\{0\\}$に対し
>
>    $$
>    \\begin{aligned}
>    \\theta_L(\\tau)
>    &= \\sum_{n=0}^\\infty r_L(n)e(n\\tau) \\\\
>    &= \\sum_{n=0}^\\infty r_L(n)u^n
>    \\end{aligned}
>    $$
>
>    と表され、$\\widetilde{\\theta}_L(u) := \\sum_{n=0}^\\infty r_L(n)u^n$は収束半径$R \\ge 1$をもつ（$D(0, 1)$上正則かつ$\\widetilde{\\theta}_L(0) = 1$）。

**証明.** **(1), (2)** <!--ref:lattice-poisson-theta#prop-58-1|命題 {n}.1-->[命題 58.1](#prop-58-1)<!--/ref--> (2)の定数$c_1 > 0$により、$v = \\sum_{j=1}^r n_j b_j \\in L$で$Q(v) \\ge \\frac{1}{2}c_1^2 \\lvert n\\rvert^2$が成り立つ。$\\mathbb{H}$内のコンパクト集合はすべてある$\\mathbb{H}_{t_0}$（$t_0 > 0$）に含まれる。$\\tau \\in \\mathbb{H}_{t_0}$では$\\lvert e(\\tau Q(v))\\rvert \\le e^{-2\\pi t_0 Q(v)}$であり、$\\frac{s^k}{k!} \\le e^s$（$s = \\pi t_0 Q(v)$）より$(2\\pi Q(v))^k e^{-\\pi t_0 Q(v)} \\le k!(2/t_0)^k$となるため、

$$
\\bigl\\lvert \\bigl(2\\pi i Q(v)\\bigr)^k e\\bigl(\\tau Q(v)\\bigr)\\bigr\\rvert
\\le k!\\left(\\frac{2}{t_0}\\right)^k \\prod_{j=1}^r e^{-\\frac{1}{2}\\pi t_0 c_1^2 n_j^2}
$$

が成り立つ。右辺の$n \\in \\mathbb{Z}^r$にわたる和は$k!(2/t_0)^k\\bigl(\\sum_{m \\in \\mathbb{Z}} e^{-\\frac{1}{2}\\pi t_0 c_1^2 m^2}\\bigr)^r < \\infty$ゆえ、M判定法とワイエルシュトラスの収束定理（<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref--> (2)）およびコーシー＝リーマンの方程式から(1)が従う。さらに$v \\ne 0$では$Q(v) \\ge \\rho_{\\min}$と$\\operatorname{Im}(\\tau) - t_0 \\ge 0$より$2\\pi\\operatorname{Im}(\\tau)Q(v) \\ge 2\\pi(\\operatorname{Im}(\\tau) - t_0)\\rho_{\\min} + 2\\pi t_0 Q(v)$となり、$C_k(L, t_0) := e^{2\\pi t_0 \\rho_{\\min}} \\sum_{v \\in L \\setminus \\{0\\}} (2\\pi Q(v))^k e^{-2\\pi t_0 Q(v)} < \\infty$とおいて(2)を得る。

**(3)** 絶対収束より$\\theta_L(\\tau) = \\sum_{n=0}^\\infty r_L(n)u^n$と項を集約でき、任意の実数$s \\in (0, 1)$に対し$\\tau_0 := i\\frac{\\log(1/s)}{2\\pi} \\in \\mathbb{H}$で$\\sum_{n=0}^\\infty r_L(n)s^n = \\theta_L(\\tau_0) < \\infty$となるため、<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref--> (2)より収束半径$R \\ge 1$を得る。$\\blacksquare$

次章<!--ch:modular-forms-theta-->[第59章](./ch59-lattice-theta-and-modular-forms.md)<!--/ch-->で扱う全モジュラー群$\\mathrm{SL}_2(\\mathbb{Z})$のモジュラー形式では、変数$u = e(\\tau)$についての展開の定数項が$0$であるものを**尖点形式**（カスプ形式）とよぶ。$Q$が整数値をとる格子テータ級数がこの意味で$\\mathrm{SL}_2(\\mathbb{Z})$のモジュラー形式になるとき、展開の定数項は$\\widetilde{\\theta}_L(0) = 1 \\ne 0$であるため尖点形式にはならない。

続いて複素ガウス核のフーリエ変換を計算し、主値枝$(-i\\tau)^{r/2}$を明確にしたうえで格子テータ反転公式を証明する。

<a id="thm-58-3"></a>
> **定理 58.3（複素ガウス核のフーリエ変換と格子テータ反転公式）**
> $(V, B)$を$r$次元実内積空間、$L \\subset V$を格子、$L^\\vee$を双対格子とする。
>
> 1. **主値枝$(-i\\tau)^{r/2}$の設定**
>    任意の$\\tau \\in \\mathbb{H}$に対し$\\operatorname{Re}(-i\\tau) = \\operatorname{Im}(\\tau) > 0$ゆえ$-i\\tau \\in \\mathbb{C} \\setminus (-\\infty, 0]$（$\\operatorname{Arg}(-i\\tau) \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$）である。したがって<!--ref:complex-powers#def-6-5|第{n}章 定義 {n}.5-->[第6章 定義 6.5](./ch06-holomorphic-and-complex-powers.md#def-6-5)<!--/ref--> (2)の主値対数による$(-i\\tau)^{\\pm r/2} := \\exp\\bigl(\\pm\\frac{r}{2}\\operatorname{Log}(-i\\tau)\\bigr)$は$\\mathbb{H}$上正則で、$\\tau = it$（$t > 0$）上で$t^{\\pm r/2}$に一致し、偶次元$r = 2k$（$k \\in \\mathbb{N}$）では$(-i\\tau)^{\\pm k}$に等しい。また$\\tau' := -1/\\tau \\in \\mathbb{H}$に対し$\\operatorname{Log}(-i\\tau') = -\\operatorname{Log}(-i\\tau)$ゆえ$(-i\\tau')^{-r/2} = (-i\\tau)^{r/2}$が成り立つ。
> 2. **複素ガウス核のフーリエ変換**
>    各$\\tau \\in \\mathbb{H}$に対し$f_\\tau(v) := e\\bigl(\\tau Q(v)\\bigr) \\in \\mathcal{S}(V)$であり、全$w \\in V$で
>
>    $$
>    \\widehat{f_\\tau}(w) = (-i\\tau)^{-r/2} e\\!\\left(-\\frac{1}{\\tau} Q(w)\\right)
>    $$
>
>    が成り立つ。
> 3. **格子テータ反転公式**
>    すべての$\\tau \\in \\mathbb{H}$に対して次が成り立つ：
>
>    $$
>    \\theta_L\\!\\left(-\\frac{1}{\\tau}\\right)
>    = \\frac{(-i\\tau)^{r/2}}{\\operatorname{vol}(L)}\\,\\theta_{L^\\vee}(\\tau). \\tag{58.3}
>    $$

**証明.** **(1)** $\\tau = x + iy \\in \\mathbb{H}$（$y > 0$）では$\\operatorname{Re}(-i\\tau) = y > 0$ゆえ$-i\\tau$は右半平面$\\subset \\mathbb{C} \\setminus (-\\infty, 0]$に入り、$\\operatorname{Log}(-i\\tau)$は$\\mathbb{H}$上正則で$\\tau = it$では$\\log t$となる。また$-i\\tau' = i/\\tau = (-i\\tau)^{-1}$の偏角主値も$-\\operatorname{Arg}(-i\\tau) \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$となるから$\\operatorname{Log}(-i\\tau') = -\\operatorname{Log}(-i\\tau)$が成り立つ。

**(2)** $\\tau \\in \\mathbb{H}$を固定し、$B$-正規直交基底で座標表示すると$f_\\tau(x) = \\prod_{j=1}^r e^{\\pi i \\tau x_j^2}$となる。各偏導関数は$x$の多項式と$f_\\tau(x)$の積であり、絶対値$\\lvert f_\\tau(x)\\rvert = e^{-\\pi\\operatorname{Im}(\\tau)\\lvert x\\rvert^2}$は正の減衰率$\\operatorname{Im}(\\tau) > 0$のガウス減衰をもつため$f_\\tau \\in \\mathcal{S}(\\mathbb{R}^r)$である。したがって$\\widehat{f_\\tau}(w) = \\prod_{j=1}^r I(\\tau; w_j)$（ただし実数$a \\in \\mathbb{R}$に対し$I(\\tau; a) := \\int_{-\\infty}^\\infty e^{\\pi i \\tau x^2 - 2\\pi i a x}\\,dx$）となる。ここでの難所は、複素パラメータ$\\tau \\in \\mathbb{H}$を実軸上の積分に直接取り込むのではなく、パラメータ積分の正則性と純虚軸$\\tau = it$での既知の実ガウス変換を結んで$\\mathbb{H}$全域へ延ばす点にある。$\\mathbb{H}$内の任意のコンパクト集合$K$で$t_0 := \\min_{\\tau \\in K}\\operatorname{Im}(\\tau) > 0$とおくと$\\lvert e^{\\pi i \\tau x^2 - 2\\pi i a x}\\rvert \\le e^{-\\pi t_0 x^2}$が$K \\times \\mathbb{R}$上で成り立つため、<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->より$\\tau \\mapsto I(\\tau; a)$は$\\mathbb{H}$上正則である。

一方、$J(\\tau; a) := (-i\\tau)^{-1/2} e^{-\\pi i a^2/\\tau}$も(1)より$\\mathbb{H}$上正則であり、純虚軸$\\tau = it$（$t > 0$）上では<!--ref:improper-schwartz#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref--> (2)より$I(it; a) = t^{-1/2}e^{-\\pi a^2/t} = J(it; a)$を満たす。したがって一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）より$\\mathbb{H}$全体で$I(\\tau; a) = J(\\tau; a)$となり、$r$個掛けて公式を得る。

**(3)** $\\tau' = -1/\\tau \\in \\mathbb{H}$に対し(1), (2)より$\\widehat{f_{-1/\\tau}}(\\eta) = (-i\\tau)^{r/2} e(\\tau Q(\\eta))$となるから、<!--ref:lattice-poisson-theta#thm-58-2|定理 {n}.2-->[定理 58.2](#thm-58-2)<!--/ref--> (2)の$v = 0$を$f_{-1/\\tau} \\in \\mathcal{S}(V)$に適用して式$(58.3)$を得る。$\\blacksquare$

式$(58.3)$は$r = 1,\\ L = \\mathbb{Z},\\ \\tau = it$で$\\theta(1/t) = \\sqrt{t}\\,\\theta(t)$（<!--ref:poisson-theta#thm-21-3|第{n}章 定理 {n}.3-->[第21章 定理 21.3](./ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (2)）を回復する。一方、偶次元$r = 2k$でも反転因子に付く符号を取り違えてはならない<!--mn:mn-58-4-->：たとえば$r = 4$では$(-i\\tau)^2 = -\\tau^2$、$r = 8$では$(-i\\tau)^4 = +\\tau^4$となる。

::: margin mn-58-4 | 反転因子$(-i\\tau)^{r/2}$の符号と$\\tau = i$での値 | 反転因子に付く符号を取り違えてはならない
$\\tau = i$は$-1/\\tau = \\tau$の不動点であり、主値枝では$-i\\tau = 1$ゆえ$(-i\\tau)^{r/2} = +1$です。もし$r = 4$で$(-i)^2 = -1$を落として$\\tau^2$と書くと$\\tau = i$で$-1$になり、正値の和$\\theta_L(i) > 0$と符号が矛盾します。
:::

また$A_2$格子（$r = 2,\\ \\operatorname{vol}(A_2) = \\sqrt{3}$）では$\\theta_{A_2}(-1/\\tau) = \\frac{-i\\tau}{\\sqrt{3}}\\theta_{A_2^\\vee}(\\tau)$となり、$\\tau = i/t$（$t \\to 0+$）を代入して<!--ref:lattice-poisson-theta#prop-58-2|命題 {n}.2-->[命題 58.2](#prop-58-2)<!--/ref--> (2)を$A_2^\\vee$（$\\rho_{\\min}^\\vee = \\frac{1}{3}$）に適用すると、

$$
\\theta_{A_2}(it) = \\frac{1}{\\sqrt{3}t} + O\\!\\left(\\frac{e^{-2\\pi/(3t)}}{t}\\right) \\qquad (t \\to 0+)
$$

が導かれ、空間密度$\\operatorname{vol}(A_2)^{-1} = 1/\\sqrt{3}$が主漸近の係数として現れる。

---

<a id="sec-58-5"></a>
## §58.5 $E_8$の最短ベクトル

::: prereq
### $2$次体の整数環とトレース | <!--ref:number-fields#def-52-2|第{n}章 §{n}.2 定義 {n}.2-->[第52章 §52.2 定義 52.2](./ch52-number-fields-and-inert-primes.md#def-52-2)<!--/ref-->・<!--ref:number-fields#thm-52-1|§{n}.3 定理 {n}.1-->[§52.3 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->
$\\mathbb{Q}(i)$の整数環$\\mathbb{Z}[i]$およびトレース$\\operatorname{Tr}_{\\mathbb{Q}(i)/\\mathbb{Q}}$。

### 格子の体積・双対格子と部分格子の等号判定 | <!--ref:lattice-poisson-theta#prop-58-1|§{n}.1 命題 {n}.1-->[§58.1 命題 58.1](#prop-58-1)<!--/ref-->・<!--ref:lattice-poisson-theta#thm-58-1|定理 {n}.1-->[定理 58.1](#thm-58-1)<!--/ref-->
体積$\\operatorname{vol}(L)$、$(L^\\vee)^\\vee = L$、および同体積部分格子の等号判定。

### 格子テータ級数の正則性と反転公式 | <!--ref:lattice-poisson-theta#prop-58-2|§{n}.4 命題 {n}.2-->[§58.4 命題 58.2](#prop-58-2)<!--/ref-->・<!--ref:lattice-poisson-theta#thm-58-3|定理 {n}.3-->[定理 58.3](#thm-58-3)<!--/ref-->
$\\theta_L(\\tau)$の$u = e(\\tau)$展開と反転公式$(58.3)$。
:::

式$(58.3)$で$L^\\vee = L$（自己双対）であれば右辺の格子は元の$L$と同じになり、さらに全格子点で$Q(v) \\in \\mathbb{Z}$（偶）であれば周期$1$の対称性$\\theta_L(\\tau + 1) = \\theta_L(\\tau)$も得られる。まず整性・偶性・自己双対性を正確に区別しよう。

<a id="def-58-5"></a>
> **定義 58.5（整格子・奇格子・偶格子・自己双対格子）**
> $(V, B)$を$r$次元実内積空間、$L \\subset V$を格子とする。
>
> 1. **整格子**：すべての$u, w \\in L$で$B(u, w) \\in \\mathbb{Z}$のとき、$L$を**整格子**（integral lattice）という。
> 2. **偶格子と奇整格子**：すべての$v \\in L$で$B(v, v) \\in 2\\mathbb{Z}$（すなわち$Q(v) \\in \\mathbb{Z}$）を満たす整格子を**偶格子**（even lattice）、偶でない整格子を**奇整格子**（単に**奇格子**）という。
> 3. **ユニモジュラー格子と自己双対格子**：整格子$L$が$\\operatorname{vol}(L) = 1$のとき**ユニモジュラー格子**（unimodular lattice）、$L^\\vee = L$のとき**自己双対格子**（self-dual lattice）という。

ここで内積の整性と$Q(v)$の整数値を混同してはならない。整格子でも$Q(v) = \\frac{1}{2}B(v, v)$は半整数になり得るし、逆に全$v \\in L$で$B(v, v) \\in \\mathbb{Z}$と仮定するだけでは$\\frac{1}{\\sqrt{2}}A_2$（$B(\\frac{b_1}{\\sqrt{2}}, \\frac{b_2}{\\sqrt{2}}) = \\frac{1}{2} \\notin \\mathbb{Z}$）のように整格子にすらならない。一方、全$v \\in L$で$Q(v) \\in \\mathbb{Z}$ならば偏極恒等式$B(u, w) = Q(u + w) - Q(u) - Q(w) \\in \\mathbb{Z}$から整格子性が自動に従う。

<a id="prop-58-3"></a>
> **命題 58.3（整性・偶性・自己双対性の関係とテータ変換則）**
> $(V, B)$を$r$次元実内積空間、$L \\subset V$を格子とする。
>
> 1. $L$が整格子であることは$L \\subseteq L^\\vee$と同値であり、$L$が自己双対（$L^\\vee = L$）であることは$L$が整格子かつ$\\operatorname{vol}(L) = 1$であることと同値である。また偶格子は整格子である。
> 2. $L$が偶ならばすべての$\\tau \\in \\mathbb{H}$で$\\theta_L(\\tau + 1) = \\theta_L(\\tau)$が成り立つ。さらに$L$が偶かつ自己双対ならば、すべての$\\tau \\in \\mathbb{H}$で
>
>    $$
>    \\begin{aligned}
>    \\theta_L(\\tau + 1) &= \\theta_L(\\tau), \\\\
>    \\theta_L\\!\\left(-\\frac{1}{\\tau}\\right) &= (-i\\tau)^{r/2}\\theta_L(\\tau)
>    \\end{aligned}
>    $$
>
>    が成り立つ。

**証明.** **(1)** 定義 58.2より$L$が整格子 $\\iff L \\subseteq L^\\vee$である。$L^\\vee = L$なら<!--ref:lattice-poisson-theta#thm-58-1|定理 {n}.1-->[定理 58.1](#thm-58-1)<!--/ref--> (2)より$\\operatorname{vol}(L) = \\operatorname{vol}(L)^{-1}$ゆえ$\\operatorname{vol}(L) = 1$を得る。逆に$L \\subseteq L^\\vee$かつ$\\operatorname{vol}(L) = 1$なら$\\operatorname{vol}(L^\\vee) = 1 = \\operatorname{vol}(L)$ゆえ同定理 (3)より$L = L^\\vee$となる。

**(2)** 偶格子では$Q(v) \\in \\mathbb{Z}$から$e\\bigl((\\tau + 1)Q(v)\\bigr) = e\\bigl(\\tau Q(v)\\bigr)$が成り立ち、さらに$L^\\vee = L$なら$\\operatorname{vol}(L) = 1$と<!--ref:lattice-poisson-theta#thm-58-3|定理 {n}.3-->[定理 58.3](#thm-58-3)<!--/ref--> (3)から反転公式が従う。$\\blacksquare$

これらの関係と変換則は、**ドン・ザギエ**（Don Zagier）の講義録[\`[ZagMF]\`](../references/bibliography.md#bib-zagmf)のProposition 12で扱われている一般論に対応する。

なぜ$2$次元の$\\mathbb{Z}[i]$では偶かつ自己双対にならないのか、$2$種類の内積を比べて確認しよう。複素平面$V = \\mathbb{C} \\cong \\mathbb{R}^2$に標準のユークリッド内積$B_{\\mathrm{Euc}}(z, w) := \\operatorname{Re}(z\\overline{w}) = x_1 y_1 + x_2 y_2$を入れると、$\\mathbb{Z}[i]$は$\\operatorname{vol} = 1$の自己双対格子になるが$Q_{\\mathrm{Euc}}(1) = \\frac{1}{2}$ゆえ奇格子である。実際、任意の$y > 0$で$\\tau = iy$と$1 + iy$を比べると、奇数ノルムの項が符号反転して

$$
\\begin{aligned}
&\\theta_{(\\mathbb{Z}[i], B_{\\mathrm{Euc}})}(iy) - \\theta_{(\\mathbb{Z}[i], B_{\\mathrm{Euc}})}(1 + iy) \\\\
&\\quad = 2\\sum_{\\substack{x_1, x_2 \\in \\mathbb{Z} \\\\ x_1^2 + x_2^2 \\equiv 1 \\pmod 2}} e^{-\\pi(x_1^2 + x_2^2)y} \\\\
&\\quad \\ge 8 e^{-\\pi y} > 0
\\end{aligned}
$$

となり、周期$1$をもたない。一方、$K = \\mathbb{Q}(i)$のトレース形式$(\\alpha, \\beta) \\mapsto \\operatorname{Tr}_{\\mathbb{Q}(i)/\\mathbb{Q}}(\\alpha\\overline{\\beta})$を$V = \\mathbb{C}$全体へ実双線形に延長した形式$B_{\\mathrm{Tr}}(z, w) := 2\\operatorname{Re}(z\\overline{w})$を入れると、$Q_{\\mathrm{Tr}}(x_1 + i x_2) = x_1^2 + x_2^2 \\in \\mathbb{Z}$ゆえ偶格子になるが、グラム行列$2I_2$から$\\operatorname{vol} = 2$、双対格子は$\\frac{1}{2}\\mathbb{Z}[i] \\supsetneq \\mathbb{Z}[i]$となって自己双対ではない。

正定値実内積空間上の偶自己双対格子の階数$r$が必ず$8$の倍数になることは、次章の<!--ref:modular-forms-theta#thm-59-2|第{n}章 定理 {n}.2-->[第59章 定理 59.2](./ch59-lattice-theta-and-modular-forms.md#thm-59-2)<!--/ref-->でテータ変換則から証明する。最小の次元$r = 8$で偶自己双対格子を作るため、まず$r \\ge 2$の$\\mathbb{R}^r$（標準内積$B(x, y) = \\sum_{j=1}^r x_j y_j$、標準基底$(e_1, \\dots, e_r)$）でチェッカーボード格子

$$
D_r := \\left\\{x = (x_1, \\dots, x_r) \\in \\mathbb{Z}^r : \\sum_{j=1}^r x_j \\in 2\\mathbb{Z}\\right\\}
$$

を考える。$D_r$は$d_j := e_j - e_r$（$1 \\le j \\le r - 1$）と$d_r := 2e_r$を$\\mathbb{Z}$-基底にもち（$\\sum_{j=1}^r x_j = 2m$とおけば$x = \\sum_{j=1}^{r-1} x_j d_j + m d_r$と展開できる）、表現行列は対角成分$(1, \\dots, 1, 2)$の下三角行列ゆえ$\\operatorname{vol}(D_r) = 2$であり、$\\sum x_j^2 \\equiv \\sum x_j \\equiv 0 \\pmod 2$より偶格子である。

ここで$r = 8$とし、$v := (\\frac{1}{2}, \\dots, \\frac{1}{2}) \\in \\mathbb{R}^8$を用いて$E_8 := D_8 \\cup (v + D_8)$を定める（[\`[ZagMF]\`](../references/bibliography.md#bib-zagmf) Proposition 12直後の例）。半整数シフトによって体積が半分になり、各$y \\in D_8$に対して$B(v, y) \\in \\mathbb{Z}$かつ$B(v, v) = 2$が偶数であるため偶性まで保たれる<!--mn:mn-58-5-->。

::: margin mn-58-5 | 次元$r = 8$で偶性が生き残る理由 | が偶数であるため偶性まで保たれる
半整数シフト$v = (\\frac{1}{2}, \\dots, \\frac{1}{2}) \\in \\mathbb{R}^r$では、各$y \\in D_r$に対し$B(v, y) = \\frac{1}{2}\\sum_{j=1}^r y_j \\in \\mathbb{Z}$ゆえ$2B(v, y)$は常に偶数であり、$B(v, v) = \\frac{r}{4}$すなわち$Q(v) = \\frac{r}{8}$となります。したがって$r = 8$では$B(v, v) = 2$となって偶性が保たれますが、$r = 4$では$B(v, v) = 1$すなわち$Q(v) = \\frac{1}{2}$となり奇自己双対格子に変わります（<!--ex:lattice-poisson-theta#exr-58-1|問題 {n}.1-->[問題 58.1](../exercises/ex58.md#exr-58-1)<!--/ex-->）。
:::

<a id="thm-58-4"></a>
> **定理 58.4（$E_8$格子の偶自己双対性・最短ベクトル$240$本とテータ変換則）**
> 標準内積を備えた$\\mathbb{R}^8$の部分集合$E_8 := D_8 \\cup (v + D_8)$について次が成り立つ。
>
> 1. **基底・体積$1$と偶自己双対性**
>    組$(b_1, b_2, \\dots, b_8) := (v,\\ e_2 - e_8,\\ \\dots,\\ e_7 - e_8,\\ 2e_8)$は$E_8$の$\\mathbb{Z}$-基底である。よって$E_8$は$\\mathbb{R}^8$の格子であり、$\\operatorname{vol}(E_8) = 1$、偶格子、かつ自己双対格子（$E_8^\\vee = E_8$）である。
> 2. **最短非零ベクトル$240$本の計数**
>    最小値は$\\rho_{\\min} = 1$（$B(x, x) = 2$）であり、最短非零ベクトルは$D_8$の$112$本と$v + D_8$の$128$本の計$r_{E_8}(1) = 240$本である。
> 3. **テータ級数の変換則**
>    $\\theta_{E_8}(\\tau) = 1 + 240e(\\tau) + \\sum_{n=2}^\\infty r_{E_8}(n)e(n\\tau)$はすべての$\\tau \\in \\mathbb{H}$で次を満たす：
>
>    $$
>    \\begin{aligned}
>    \\theta_{E_8}(\\tau + 1) &= \\theta_{E_8}(\\tau), \\\\
>    \\theta_{E_8}\\!\\left(-\\frac{1}{\\tau}\\right) &= \\tau^4 \\theta_{E_8}(\\tau).
>    \\end{aligned} \\tag{58.4}
>    $$

**証明.** **(1)** $D_8$の基底$(d_1, \\dots, d_8)$について、$2v = (1, \\dots, 1) \\in D_8$は$d_1 + \\cdots + d_7 + 4d_8$に等しく（$d_1$の係数が$1$）、$d_1 = 2v - \\sum_{j=2}^7 d_j - 4d_8$を得る。よって$L' := \\mathbb{Z}v + \\mathbb{Z}d_2 + \\cdots + \\mathbb{Z}d_8$とおけば$E_8 \\subseteq L'$であり、逆に$v$の係数$c_1$の偶奇（$2k$か$2k + 1$）に応じて各元が$D_8$または$v + D_8$に入るため$L' = E_8$である。

表現行列$M_{E_8}$は第$1$行が$(\\frac{1}{2}, 0, \\dots, 0)$、第$2$〜$8$小行列が対角成分$(1, \\dots, 1, 2)$の下三角行列ゆえ、第$1$行展開で$\\det M_{E_8} = \\frac{1}{2}\\cdot 2 = 1$、すなわち$\\operatorname{vol}(E_8) = 1$の格子である。さらに$x = v + y \\in v + D_8$（$y \\in D_8$）に対して

$$
\\begin{aligned}
B(v + y, v + y)
&= B(y, y) + 2B(v, y) + B(v, v) \\\\
&= B(y, y) + \\sum_{j=1}^8 y_j + 2 \\in 2\\mathbb{Z}
\\end{aligned}
$$

が成り立つため$E_8$は偶格子であり、<!--ref:lattice-poisson-theta#prop-58-3|命題 {n}.3-->[命題 58.3](#prop-58-3)<!--/ref--> (1)から$E_8^\\vee = E_8$が従う。

**(2)** 偶格子ゆえ非零元は$Q(x) \\ge 1$を満たし、$Q(x) = 1$（$\\sum_{j=1}^8 x_j^2 = 2$）の解を重なりのない$2$つの集合$D_8$と$v + D_8$に分けて数える。
- **$D_8$の側**：
  異なる$2$座標が$\\pm 1$・残り$6$座標が$0$の組に限られ、座標和は$\\pm 1 \\pm 1 \\in 2\\mathbb{Z}$ゆえすべて$D_8$に属するから$\\binom{8}{2}\\times 4 = 112$本である。
- **$v + D_8$の側**：
  各成分$x_j \\in \\mathbb{Z} + \\frac{1}{2}$より$x_j^2 \\ge \\frac{1}{4}$ゆえ、和が$2 = 8 \\cdot \\frac{1}{4}$となるのは全成分が$\\pm\\frac{1}{2}$のときのみである。$x - v \\in D_8$は「$-\\frac{1}{2}$の個数が偶数」と同値ゆえ、最初の$7$成分の符号を自由に選び最後の符号を一意に決める$2^7 = 128$本である。

合計$r_{E_8}(1) = 112 + 128 = 240$本となり、$\\rho_{\\min} = 1$が従う。

**(3)** $r = 8$では$(-i\\tau)^{8/2} = \\tau^4$ゆえ、<!--ref:lattice-poisson-theta#prop-58-2|命題 {n}.2-->[命題 58.2](#prop-58-2)<!--/ref--> (3)と<!--ref:lattice-poisson-theta#prop-58-3|命題 {n}.3-->[命題 58.3](#prop-58-3)<!--/ref--> (2)から式$(58.4)$を得る。$\\blacksquare$

冒頭の問いの前半——「$E_8$の長さの二乗$2$の最短ベクトルはなぜ$240$本なのか」——はこうして手計算で解けた。次の殻$r_{E_8}(2) = 2160$も同様に数え上げられるが（<!--ex:lattice-poisson-theta#exr-58-2|問題 {n}.2-->[問題 58.2](../exercises/ex58.md#exr-58-2)<!--/ex-->）、すべての$n \\ge 3$に対しても座標を数え直す必要があるのだろうか。変換則$(58.4)$を手に入れた今、次の問いは「この対称性を満たす関数全体がどれほど狭い空間に制限されるか」へと移る。

::: tip ここを覚えておこう（後の章への伏線）：$E_8$の対称性からモジュラー形式・エルミート格子へ
式$(58.4)$の一次分数変換$\\tau \\mapsto \\tau + 1$と$\\tau \\mapsto -1/\\tau$自体は$\\mathrm{PSL}_2(\\mathbb{Z})$を生成し、対応する標準行列$T = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$と$S = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$が$\\mathrm{SL}_2(\\mathbb{Z})$を生成します。次章<!--ch:modular-forms-theta-->[第59章](./ch59-lattice-theta-and-modular-forms.md)<!--/ch-->で基本領域とモジュラー形式の空間$M_4(\\mathrm{SL}_2(\\mathbb{Z}))$を定め、続く<!--ch:valence-formula-eisenstein-->[第60章](./ch60-valence-formula-and-eisenstein-series.md)<!--/ch-->で$\\dim_{\\mathbb{C}} M_4(\\mathrm{SL}_2(\\mathbb{Z})) = 1$と$\\theta_{E_8} = E_4$から全$n \\ge 1$に対し$r_{E_8}(n) = 240\\sigma_3(n)$（$\\sigma_3(n) := \\sum_{d \\mid n} d^3$）を一斉に決定します。$8$次元の格子点を数える問題が、正の約数の立方和を求める問題に変わります。

もっとも、$E_8$の$240$本という個数自体から素数計数の誤差が抑えられるわけではありません。長さごとに束ねた点の個数を関数の係数に並べ、関数が従う変換則を利用して係数を調べる発想が、第XII部（<!--ch:hermitian-lattices..mass-inner-product-theta-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）以降のCM体上の重み付きの格子に生き、第XIII部〜第XV部（<!--ch:cm-theta-behrend..grh-rh-completion-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）を通じて<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->で立てた素数冪残差の片側上界という目標へ結び付きます。
:::

---

<a id="sec-58-6"></a>
## §58.6 演習問題

---

<a id="col-58-01"></a>
::: info 章末余白コラム：格子点とテータ関数
#### 1. 四平方和からテータ級数の恒等式へ

「すべての正の整数は$4$個の平方数の和で表せるか」という問いに対し、オイラーは1750年のゴールドバッハ宛書簡などで、変数$u$を用いた母関数$(1 + u + u^4 + u^9 + \\cdots)^4$の全係数が正であればよいという見通しを論じた（ピーパー[\`[Pie05]\`](../references/bibliography.md#bib-pie05) pp. 104–105）。与えられた正の整数$n$を$0$も使ってよい$4$個の整数の平方和として表せるかだけを問うなら、符号の区別は不要で非負整数の平方だけを並べてよく、$u^2$の係数は$1 + 1 + 0 + 0$の並べ替えで$\\binom{4}{2} = 6$になる。**ジョゼフ＝ルイ・ラグランジュ**（Joseph-Louis Lagrange）は1770年に無限降下法に基づく別の道で四平方和定理を証明し、存在の問題に決着をつけた。

これに対しヤコビは、負の整数や符号の区別も入れた$1$変数のテータ級数$1 + 2u + 2u^4 + 2u^9 + \\cdots$の$4$乗（$u^2$の係数は$\\binom{4}{2} \\times 4 = 24$通り）を調べ、まず四平方和の通り数の公式を証明なしで発表し、次の短報でこの$4$乗に関する恒等式を述べ、1829年の著書[\`[Jac1829]\`](../references/bibliography.md#bib-jac1829)でその恒等式を証明した（[\`[Pie05]\`](../references/bibliography.md#bib-pie05) pp. 104–105）。これにより「平方和で表せるか」という存在の問いは、「何通りの表し方があるか」を母関数の係数から読み解く理論へ進んだ。

<!--ex:lattice-poisson-theta#exr-58-2|問題 {n}.2-->[問題 58.2](../exercises/ex58.md#exr-58-2)<!--/ex-->では、ヤコビの$3$つの$1$次元テータ級数を$8$乗して$E_8$格子の点数$r_{E_8}(1) = 240,\\ r_{E_8}(2) = 2160$を手計算で辿り直すことができる。

#### 2. ジーゲルの二次形式論からヴェイユの1964年論文へ

<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->で見たとおり、リーマンは1859年論文[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)で$1$次元のテータ反転公式を用いて$\\zeta(s)$の関数等式を導いた。では、格子テータ級数でも成り立つこのような変換則を背後で支える対称性は何か。**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）の二次形式の解析的理論[\`[Sie1935]\`](../references/bibliography.md#bib-sie1935)を受け、ヴェイユは1964年の論文[\`[Weil1964]\`](../references/bibliography.md#bib-weil1964)冒頭で、テータ級数とジーゲルの二次形式研究になぜシンプレクティック群が現れるのかを問うている。

同論文でヴェイユは、フーリエ変換と二次式の指数による乗算作用素に注目し、それらの背後にある対称性をシンプレクティック群の中心拡大のユニタリ表現（後のヴェイユ表現）として定式化した。

実際、[\`[Weil1964]\`](../references/bibliography.md#bib-weil1964)ではTheorem 4とTheorem 5の間で、Theorem 4の特別な場合が古典的なポアソン和公式に帰着することが明記されている。第XIV部・第XV部のうち<!--ch:theta-kernels-seesaw..doubling-rallis-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第76章](./ch76-doubling-method-and-rallis-formula.md)<!--/ch-->で扱うテータリフトや後の保型対応のすべてが1964年の時点で完成していたわけではなく、その後の双対対やリフトの理論（[\`[How79]\`](../references/bibliography.md#bib-how79)、[\`[Ral84]\`](../references/bibliography.md#bib-ral84)）を経て発展したものであり、本章で用いた多変数シュワルツ空間の$1$座標ずつの証明も現代的な初等的再構成である。
:::
`,t=`# 第<!--chnum:lattice-poisson-theta-->58<!--/chnum-->章 演習問題

<a id="exr-58-1"></a>
### 問題 58.1（計算・証明｜★★☆）
標準内積$B(x, y) := \\sum_{j=1}^4 x_j y_j$（$Q(x) := \\frac{1}{2}B(x, x)$、標準正規直交基底$(e_1, e_2, e_3, e_4)$）を備えた$\\mathbb{R}^4$において、$4$次元チェッカーボード格子

$$
D_4 := \\left\\{x = (x_1, x_2, x_3, x_4) \\in \\mathbb{Z}^4 : \\sum_{j=1}^4 x_j \\in 2\\mathbb{Z}\\right\\}
$$

およびシフトベクトル$v := (\\frac{1}{2}, \\frac{1}{2}, \\frac{1}{2}, \\frac{1}{2}) \\in \\mathbb{R}^4$を考える。

1. $D_4$が$d_1 := e_1 - e_4,\\ d_2 := e_2 - e_4,\\ d_3 := e_3 - e_4,\\ d_4 := 2e_4$を$\\mathbb{Z}$-基底とする体積$\\operatorname{vol}(D_4) = 2$の偶格子であり、最短非零ベクトル（$Q(x) = 1$）が$24$本であることを示せ。さらに双対格子$D_4^\\vee$が

   $$
   D_4^\\vee = \\mathbb{Z}^4 \\cup (v + \\mathbb{Z}^4)
   $$

   に一致することを証明せよ。
2. 和集合$D_4^+ := D_4 \\cup (v + D_4)$をとるとき、$(v, d_2, d_3, d_4)$が$D_4^+$の$\\mathbb{Z}$-基底を与えることを示し、$D_4^+$が体積$1$の**奇自己双対格子**であることを証明せよ。また$D_4^+$の最短非零ベクトルが$B(x, x) = 1$（$Q(x) = \\frac{1}{2}$）の$8$本に限られることを確かめよ。

::: details ヒント
1. $L_0 := \\mathbb{Z}^4 \\cup (v + \\mathbb{Z}^4)$は$(v, e_2, e_3, e_4)$を$\\mathbb{Z}$-基底にもちます。$L_0 \\subseteq D_4^\\vee$と双方の体積が$\\frac{1}{2}$に一致することを示し、<!--ref:lattice-poisson-theta#thm-58-1|第{n}章 定理 {n}.1-->[第58章 定理 58.1](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-1)<!--/ref--> (3)を適用してください。
2. $2v = d_1 + d_2 + d_3 + 2d_4$（第$1$係数が$1$）を用いて$D_4^+$の基底と体積$1$を示し、内積の整性と体積$1$を確かめて<!--ref:lattice-poisson-theta#prop-58-3|命題 {n}.3-->[命題 58.3](../chapters/ch58-lattice-poisson-and-theta-series.md#prop-58-3)<!--/ref--> (1)から自己双対性を導いたうえで$Q(v)$の値を調べます。
:::

::: details 解答
1. **基底・体積と最短ベクトル**：
   任意の$x = (x_1, x_2, x_3, x_4) \\in D_4$に対して$x_1 + x_2 + x_3 + x_4 = 2m$（$m \\in \\mathbb{Z}$）とおくと、$x_4 = 2m - (x_1 + x_2 + x_3)$より

   $$
   x = x_1 d_1 + x_2 d_2 + x_3 d_3 + m d_4
   $$

   と一意に書ける。表現行列$M_{D_4}$は対角成分$(1, 1, 1, 2)$の下三角行列ゆえ$\\operatorname{vol}(D_4) = \\lvert\\det M_{D_4}\\rvert = 2$であり、$x_j^2 \\equiv x_j \\pmod 2$より$\\sum_{j=1}^4 x_j^2 \\equiv \\sum_{j=1}^4 x_j \\equiv 0 \\pmod 2$ゆえ$D_4$は偶格子である。したがって非零ベクトルの最小値は$Q(x) \\ge 1$（$\\sum_{j=1}^4 x_j^2 \\ge 2$）であり、等号を満たすのは$\\pm e_i \\pm e_j$（$1 \\le i < j \\le 4$）に限られ、すべての符号組が和偶数となるため$\\binom{4}{2} \\times 4 = 24$本である。

   **双対格子$D_4^\\vee$の決定**：
   $L_0 := \\mathbb{Z}^4 \\cup (v + \\mathbb{Z}^4)$とおく。$2v = e_1 + e_2 + e_3 + e_4$より$e_1 = 2v - e_2 - e_3 - e_4$であり、$c_1 v + c_2 e_2 + c_3 e_3 + c_4 e_4$は$c_1$の偶奇に応じて$\\mathbb{Z}^4$と$v + \\mathbb{Z}^4$を尽くすから、$(v, e_2, e_3, e_4)$は$L_0$の$\\mathbb{Z}$-基底である。その表現行列の第$1$行は$(\\frac{1}{2}, 0, 0, 0)$、残る$3 \\times 3$小行列は$I_3$ゆえ、$L_0$は体積$\\operatorname{vol}(L_0) = \\frac{1}{2}$の格子である。

   任意の$x \\in D_4$に対して$B(e_k, x) = x_k \\in \\mathbb{Z}$（$k = 2, 3, 4$）かつ$B(v, x) = \\frac{1}{2}\\sum_{j=1}^4 x_j \\in \\mathbb{Z}$であるから、$L_0 \\subseteq D_4^\\vee$が成り立つ。一方、<!--ref:lattice-poisson-theta#thm-58-1|定理 {n}.1-->[定理 58.1](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-1)<!--/ref--> (2)より$\\operatorname{vol}(D_4^\\vee) = \\operatorname{vol}(D_4)^{-1} = \\frac{1}{2} = \\operatorname{vol}(L_0)$であるから、同定理 (3)より$D_4^\\vee = L_0 = \\mathbb{Z}^4 \\cup (v + \\mathbb{Z}^4)$を得る。

2. **$D_4^+$の基底・奇自己双対性**：
   $2v = (1, 1, 1, 1) = d_1 + d_2 + d_3 + 2d_4$（第$1$係数$1$）より、$d_1 = 2v - d_2 - d_3 - 2d_4$である。よって<!--ref:lattice-poisson-theta#thm-58-4|定理 {n}.4-->[定理 58.4](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-4)<!--/ref--> (1)と同様の偶奇分けから$(v, d_2, d_3, d_4)$が$D_4^+ = D_4 \\cup (v + D_4)$を$\\mathbb{Z}$上生成する。表現行列の第$1$行は$(\\frac{1}{2}, 0, 0, 0)$、第$2$〜$4$行・第$2$〜$4$列の小行列は対角成分$(1, 1, 2)$の下三角行列ゆえ行列式は$\\frac{1}{2} \\cdot 2 = 1$となり、$D_4^+$は$\\operatorname{vol}(D_4^+) = 1$の格子である。

   整性を確かめると、$D_4$は偶格子ゆえ対角値は$B(y, y) \\in 2\\mathbb{Z}$（$y \\in D_4$）であり、混合項は$B(d_1, d_2) = 1$のように奇数もとり得るが整格子ゆえ$B(D_4, D_4) \\subseteq \\mathbb{Z}$が成り立つ。さらに(1)より$v \\in D_4^\\vee$ゆえ$B(v, D_4) \\subseteq \\mathbb{Z}$であり、$B(v, v) = 4 \\cdot \\frac{1}{4} = 1 \\in \\mathbb{Z}$である。よって$D_4^+$は整格子かつ$\\operatorname{vol}(D_4^+) = 1$であり、<!--ref:lattice-poisson-theta#prop-58-3|命題 {n}.3-->[命題 58.3](../chapters/ch58-lattice-poisson-and-theta-series.md#prop-58-3)<!--/ref--> (1)から自己双対格子（$(D_4^+)^\\vee = D_4^+$）である。しかし$Q(v) = \\frac{1}{2}B(v, v) = \\frac{1}{2} \\notin \\mathbb{Z}$ゆえ偶格子ではなく、**奇自己双対格子**である（$r = 8$の$E_8$では$Q(v) = \\frac{8}{8} = 1 \\in \\mathbb{Z}$であったため偶性が保たれた）。

   **最短非零ベクトルの計数**：
   整格子ゆえ任意の$x \\in D_4^+ \\setminus \\{0\\}$で$B(x, x) \\in \\mathbb{N}$（すなわち$B(x, x) \\ge 1$）。$D_4$に属する非零元は偶性より$B(x, x) \\ge 2$しかない。残る$v + D_4$の元は各成分が$x_j \\in \\mathbb{Z} + \\frac{1}{2}$ゆえ$x_j^2 \\ge \\frac{1}{4}$であり、$\\sum_{j=1}^4 x_j^2 = 1$の等号は全$4$成分が$\\pm\\frac{1}{2}$のときのみ成り立つ。ここで$x - v \\in D_4 \\iff \\sum_{j=1}^4 (x_j - \\frac{1}{2}) \\in 2\\mathbb{Z}$は「$-\\frac{1}{2}$の個数が偶数であること」と同値ゆえ、最初の$3$成分の符号を任意に選んで最後の$1$成分の符号を一意に決める$2^3 = 8$本（すなわち$\\binom{4}{0} + \\binom{4}{2} + \\binom{4}{4} = 8$本）が$B(x, x) = 1$の最短非零ベクトルである。$\\blacksquare$
:::

---

<a id="exr-58-2"></a>
### 問題 58.2（計算・証明｜★★☆）
<!--ref:lattice-poisson-theta#thm-58-4|第{n}章 §{n}.5 定理 {n}.4-->[第58章 §58.5 定理 58.4](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-4)<!--/ref-->で構成した$E_8$格子について、次の各問に答えよ。

1. $Q(x) = 2$（すなわち$\\sum_{j=1}^8 x_j^2 = 4$）を満たす$x \\in E_8$を$D_8$側と$v + D_8$側に分けて直接数え、それぞれ$16 + 1120 = 1136$本および$8 \\times 2^7 = 1024$本、合計$r_{E_8}(2) = 2160$本であることを示せ。
2. 固定した$\\tau \\in \\mathbb{H}$に対して$z := e(\\tau / 2)$および$z^{1/4} := e(\\tau / 8)$と略記し、ヤコビの$3$つの$1$次元テータ級数を

   $$
   \\begin{aligned}
   \\vartheta_2(\\tau) &:= \\sum_{n \\in \\mathbb{Z}} e\\!\\left(\\frac{(n + 1/2)^2}{2}\\tau\\right) = z^{1/4}\\sum_{n \\in \\mathbb{Z}} z^{n(n + 1)}, \\\\
   \\vartheta_3(\\tau) &:= \\sum_{n \\in \\mathbb{Z}} z^{n^2}, \\\\
   \\vartheta_4(\\tau) &:= \\sum_{n \\in \\mathbb{Z}} (-1)^n z^{n^2}
   \\end{aligned}
   $$

   と定める。このとき恒等式

   $$
   \\theta_{E_8}(\\tau) = \\frac{\\vartheta_2(\\tau)^8 + \\vartheta_3(\\tau)^8 + \\vartheta_4(\\tau)^8}{2}
   $$

   がすべての$\\tau \\in \\mathbb{H}$で成り立つことを証明し、右辺を$z^4 = e(2\\tau)$の項まで展開して$r_{E_8}(1) = 240$および$r_{E_8}(2) = 2160$を再確認せよ。

::: details ヒント
1. 整数組では$x_j^2$の和が$4$になる場合を$4 = 2^2$と$4 = 1^2 + 1^2 + 1^2 + 1^2$に分けます。半整数組では$4\\sum_{j=1}^8 x_j^2 = 16$を奇数の平方$1, 9, 25, \\dots$の和で表します。
2. $D_8$では$(1 + (-1)^{\\sum n_j})/2$がパリティの指示関数になります。$v + D_8$の側でも同様に$\\sum_{n \\in \\mathbb{Z}}(-1)^n e\\bigl(\\frac{(n+1/2)^2}{2}\\tau\\bigr)$を作ると、添字変換$m = -1 - n$によって和が$0$へ消えます。
:::

::: details 解答
1. **$D_8$の側**：
   $x \\in \\mathbb{Z}^8$で$\\sum_{j=1}^8 x_j^2 = 4$を満たすのは次の$2$型に限られる。
   - **$1$個の座標が$\\pm 2$で残り$7$個が$0$の組**：
     座標和は$\\pm 2 \\in 2\\mathbb{Z}$ゆえすべて$D_8$に属する。位置$8$通りと符号$2$通りより$8 \\times 2 = 16$本である。
   - **$4$個の座標が$\\pm 1$で残り$4$個が$0$の組**：
     座標和は$4$個の奇数の和なので必ず偶数となりすべて$D_8$に属する。位置$\\binom{8}{4} = 70$通りと符号$2^4 = 16$通りより$70 \\times 16 = 1120$本である。

   よって$D_8$側の本数は$16 + 1120 = 1136$本である。

   **$v + D_8$の側**：
   $x = v + y \\in v + D_8$の各成分は半整数$x_j = y_j + \\frac{1}{2} \\in \\mathbb{Z} + \\frac{1}{2}$であるから、$2x_j$は奇数（$(2x_j)^2 \\in \\{1, 9, 25, \\dots\\}$）であり、条件は

   $$
   \\sum_{j=1}^8 (2x_j)^2 = 16
   $$

   となる。奇数の平方を$8$個足して$16$にするには、$1$個が$9$（すなわち$\\lvert x_j\\rvert = \\frac{3}{2}$）で残り$7$個が$1$（すなわち$\\lvert x_k\\rvert = \\frac{1}{2}$）の組み合わせしかあり得ない（$25 > 16$かつ$9 + 9 = 18 > 16$）。

   さらに$x - v \\in D_8$の条件は$\\sum_{j=1}^8 (x_j - \\frac{1}{2}) \\in 2\\mathbb{Z}$である。$\\pm\\frac{3}{2}$を置く$1$箇所の位置（$8$通り）と、その成分の符号（$2$通り）、および残り$7$箇所のうち最初の$6$箇所の$\\pm\\frac{1}{2}$の符号（$2^6$通り）を自由に選ぶと、最後の$1$箇所（$\\pm\\frac{1}{2}$）については$\\frac{1}{2} - \\frac{1}{2} = 0$と$-\\frac{1}{2} - \\frac{1}{2} = -1$で奇偶がちょうど$1$変わるため、$\\sum_{j=1}^8 (x_j - \\frac{1}{2}) \\in 2\\mathbb{Z}$を満たすように符号が一意に定まる。よって$v + D_8$側は$8 \\times 2 \\times 2^6 = 8 \\times 2^7 = 1024$本である。

   $2$つの集合$D_8$と$v + D_8$に重なりはないから、合計$r_{E_8}(2) = 1136 + 1024 = 2160$本を得る。

2. **恒等式の証明**：
   $\\tau \\in \\mathbb{H}$を固定する。まず$n \\in \\mathbb{Z}$について$\\bigl(n + \\frac{1}{2}\\bigr)^2 = n(n + 1) + \\frac{1}{4}$ゆえ$e\\bigl(\\frac{(n+1/2)^2}{2}\\tau\\bigr) = e(\\tau/8)\\,e\\bigl(\\frac{n(n+1)}{2}\\tau\\bigr) = z^{1/4}z^{n(n+1)}$であり、$3$つの級数はいずれも$\\lvert z\\rvert = e^{-\\pi\\operatorname{Im}(\\tau)} < 1$より絶対収束する。絶対収束する無限級数の積を展開すると、

   $$
   \\begin{aligned}
   \\vartheta_3(\\tau)^8 &= \\sum_{n \\in \\mathbb{Z}^8} z^{\\sum_{j=1}^8 n_j^2}, \\\\
   \\vartheta_4(\\tau)^8 &= \\sum_{n \\in \\mathbb{Z}^8} (-1)^{\\sum_{j=1}^8 n_j} z^{\\sum_{j=1}^8 n_j^2}
   \\end{aligned}
   $$

   となる。各$n \\in \\mathbb{Z}^8$に対して$\\frac{1}{2}\\bigl(1 + (-1)^{\\sum_{j=1}^8 n_j}\\bigr)$は$\\sum_{j=1}^8 n_j$が偶数のとき$1$、奇数のとき$0$をとるから、

   $$
   \\frac{\\vartheta_3(\\tau)^8 + \\vartheta_4(\\tau)^8}{2}
   = \\sum_{n \\in D_8} z^{\\sum_{j=1}^8 n_j^2}
   = \\sum_{n \\in D_8} e\\bigl(\\tau Q(n)\\bigr)
   = \\theta_{D_8}(\\tau)
   $$

   を得る。同様に$v + D_8$の側でも、$n \\in \\mathbb{Z}^8$に対して$n + v \\in v + D_8 \\iff \\sum_{j=1}^8 n_j \\in 2\\mathbb{Z}$であるから、符号付き$1$次元和

   $$
   S_-(\\tau) := \\sum_{n \\in \\mathbb{Z}} (-1)^n e\\!\\left(\\frac{(n + 1/2)^2}{2}\\tau\\right)
   $$

   を考えると、全単射な添字置換$m = -1 - n$（$m \\in \\mathbb{Z}$）のもとで$(m + \\frac{1}{2})^2 = (-n - \\frac{1}{2})^2 = (n + \\frac{1}{2})^2$かつ$(-1)^m = -(-1)^n$となるため、絶対収束和の並べ替えにより$S_-(\\tau) = -S_-(\\tau)$、すなわち$S_-(\\tau) = 0$が成り立つ。したがって

   $$
   \\begin{aligned}
   \\sum_{x \\in v + D_8} e\\bigl(\\tau Q(x)\\bigr)
   &= \\sum_{n \\in \\mathbb{Z}^8} \\frac{1 + (-1)^{\\sum_{j=1}^8 n_j}}{2} e\\!\\left(\\frac{\\tau}{2}\\sum_{j=1}^8 \\left(n_j + \\frac{1}{2}\\right)^2\\right) \\\\
   &= \\frac{\\vartheta_2(\\tau)^8 + S_-(\\tau)^8}{2} \\\\
   &= \\frac{\\vartheta_2(\\tau)^8}{2}
   \\end{aligned}
   $$

   となる。$E_8 = D_8 \\sqcup (v + D_8)$より両式を加えて目的の恒等式を得る。

   **展開による$r_{E_8}(1), r_{E_8}(2)$の再確認**：
   以下、$\\operatorname{Im}(\\tau) \\to +\\infty$すなわち$\\lvert z\\rvert = e^{-\\pi\\operatorname{Im}(\\tau)} \\to 0$における展開として、$z^4 = e(2\\tau)$の項まで展開する。まず$\\vartheta_3(\\tau) = 1 + 2z + 2z^4 + O(\\lvert z\\rvert^9)$、$\\vartheta_4(\\tau) = 1 - 2z + 2z^4 + O(\\lvert z\\rvert^9)$より、$\\frac{1}{2}(\\vartheta_3^8 + \\vartheta_4^8)$は$(1 + 2z + 2z^4 + \\cdots)^8$における$z$の偶数冪の項のみを残したものである。二項展開

   $$
   \\begin{aligned}
   (1 + 2z + 2z^4)^8
   &= 1 + 8(2z + 2z^4) + 28(2z + 2z^4)^2 \\\\
   &\\quad + 56(2z)^3 + 70(2z)^4 + O(\\lvert z\\rvert^5)
   \\end{aligned}
   $$

   から偶数冪を拾うと、$z^0$の係数は$1$、$z^2$の係数は$28 \\cdot 4 = 112$、$z^4$の係数は$8 \\cdot 2 + 70 \\cdot 16 = 16 + 1120 = 1136$である。

   一方$\\vartheta_2(\\tau)$では$n = 0, -1$が$n(n+1) = 0$、$n = 1, -2$が$n(n+1) = 2$、$\\lvert n + \\frac{1}{2}\\rvert \\ge \\frac{5}{2}$が$n(n+1) \\ge 6$を与えるため、$\\vartheta_2(\\tau) = 2z^{1/4}\\bigl(1 + z^2 + O(\\lvert z\\rvert^6)\\bigr)$となる。よって$(z^{1/4})^8 = z^2 = e(\\tau)$に注意して

   $$
   \\begin{aligned}
   \\frac{\\vartheta_2(\\tau)^8}{2}
   &= \\frac{2^8 z^2}{2}\\bigl(1 + 8 z^2 + O(\\lvert z\\rvert^4)\\bigr) \\\\
   &= 128 z^2 + 1024 z^4 + O(\\lvert z\\rvert^6)
   \\end{aligned}
   $$

   を得る。双方を合算すると$1 + (112 + 128)e(\\tau) + (1136 + 1024)e(2\\tau) + \\cdots = 1 + 240e(\\tau) + 2160e(2\\tau) + \\cdots$となり、(1)および<!--ref:lattice-poisson-theta#thm-58-4|定理 {n}.4-->[定理 58.4](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-4)<!--/ref--> (2)と完全に一致する。$\\blacksquare$
:::

---

<a id="exr-58-3"></a>
### 問題 58.3（証明｜★★☆）
$(V, B)$を$r$次元の実内積空間、$L \\subset V$を階数$r$の格子、$L^\\vee$を双対格子とし、任意の平行移動ベクトル$v \\in V$に対して平行移動付きテータ級数を

$$
\\theta_{L + v}(\\tau) := \\sum_{\\ell \\in L} e\\bigl(\\tau Q(\\ell + v)\\bigr) \\qquad (\\tau \\in \\mathbb{H})
$$

と定める。

1. $\\theta_{L + v}(\\tau)$が$\\mathbb{H}$上で絶対収束することを確かめ、すべての$\\tau \\in \\mathbb{H}$に対して次の反転公式が成り立つことを証明せよ：

   $$
   \\theta_{L + v}\\!\\left(-\\frac{1}{\\tau}\\right)
   = \\frac{(-i\\tau)^{r/2}}{\\operatorname{vol}(L)} \\sum_{\\eta \\in L^\\vee} e\\bigl(\\tau Q(\\eta)\\bigr)\\,e\\bigl(B(\\eta, v)\\bigr).
   $$

2. **純虚数$\\tau = it$（$t > 0$）**において、すべての$v \\in V$に対して不等式

   $$
   \\theta_{L + v}(it) \\le \\theta_L(it)
   $$

   が成り立ち、等号が成立するための必要十分条件が$v \\in L$であることを証明せよ。さらに任意の$v \\in V$を固定するとき、$t \\to 0+$における漸近挙動$\\theta_{L + v}(it) \\sim \\operatorname{vol}(L)^{-1} t^{-r/2}$を示せ。

::: details ヒント
1. 平行移動された級数は<!--ref:lattice-poisson-theta#thm-58-2|第{n}章 定理 {n}.2-->[第58章 定理 58.2](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-2)<!--/ref--> (2)の式$(58.2)$を$f_{-1/\\tau}$に適用することで直接得られます。位相$e(+B(\\eta, v))$の符号に注意してください。
2. 反転公式で$\\tau = i/t$とおくと右辺の指数因子$e(B(\\eta, v))$の虚部が打ち消し合い、$\\theta_L(it) - \\theta_{L + v}(it)$が非負項$1 - \\cos(2\\pi B(\\eta, v))$の和に書けます。等号条件には<!--ref:lattice-poisson-theta#thm-58-1|定理 {n}.1-->[定理 58.1](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-1)<!--/ref--> (2)の$(L^\\vee)^\\vee = L$を用います。
:::

::: details 解答
1. **絶対収束と反転公式**：
   任意の$\\tau \\in \\mathbb{H}$と$v \\in V$を固定する。三角不等式$\\lVert\\ell\\rVert_B \\le \\lVert\\ell + v\\rVert_B + \\lVert v\\rVert_B$の両辺は非負なのでそのまま平方でき、実数$a, b$に対する$(a + b)^2 \\le 2(a^2 + b^2)$を適用して$\\lVert\\ell\\rVert_B^2 \\le 2\\lVert\\ell + v\\rVert_B^2 + 2\\lVert v\\rVert_B^2$、すなわち$Q(\\ell + v) \\ge \\frac{1}{2}Q(\\ell) - Q(v)$を得る。したがって

   $$
   \\begin{aligned}
   \\bigl\\lvert e\\bigl(\\tau Q(\\ell + v)\\bigr)\\bigr\\rvert
   &= e^{-2\\pi\\operatorname{Im}(\\tau)Q(\\ell + v)} \\\\
   &\\le e^{2\\pi\\operatorname{Im}(\\tau)Q(v)} e^{-\\pi\\operatorname{Im}(\\tau)Q(\\ell)}
   \\end{aligned}
   $$

   となり、<!--ref:lattice-poisson-theta#prop-58-2|命題 {n}.2-->[命題 58.2](../chapters/ch58-lattice-poisson-and-theta-series.md#prop-58-2)<!--/ref--> (1)（$\\frac{1}{2}\\tau \\in \\mathbb{H}$での絶対収束）から$\\theta_{L + v}(\\tau)$は$\\mathbb{H}$上で絶対収束する。

   次に$\\tau \\in \\mathbb{H}$に対し$\\tau' := -1/\\tau \\in \\mathbb{H}$とおき、<!--ref:lattice-poisson-theta#thm-58-3|定理 {n}.3-->[定理 58.3](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-3)<!--/ref--> (2)のガウス核$f_{-1/\\tau} \\in \\mathcal{S}(V)$にシフト付きポアソン和公式（<!--ref:lattice-poisson-theta#thm-58-2|定理 {n}.2-->[定理 58.2](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-2)<!--/ref--> (2)の式$(58.2)$）を適用する。<!--ref:lattice-poisson-theta#thm-58-3|定理 {n}.3-->[定理 58.3](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-3)<!--/ref--> (1), (2)より$\\widehat{f_{-1/\\tau}}(\\eta) = (-i\\tau)^{r/2}e(\\tau Q(\\eta))$であるから、

   $$
   \\begin{aligned}
   \\theta_{L + v}\\!\\left(-\\frac{1}{\\tau}\\right)
   &= \\sum_{\\ell \\in L} f_{-1/\\tau}(v + \\ell) \\\\
   &= \\frac{1}{\\operatorname{vol}(L)} \\sum_{\\eta \\in L^\\vee} \\widehat{f_{-1/\\tau}}(\\eta)\\,e\\bigl(B(\\eta, v)\\bigr) \\\\
   &= \\frac{(-i\\tau)^{r/2}}{\\operatorname{vol}(L)} \\sum_{\\eta \\in L^\\vee} e\\bigl(\\tau Q(\\eta)\\bigr)\\,e\\bigl(B(\\eta, v)\\bigr)
   \\end{aligned}
   $$

   がすべての$\\tau \\in \\mathbb{H}$で成り立つ。

2. **純虚軸上での最大性と漸近挙動**：
   $t > 0$とし、(1)において$\\tau = i/t \\in \\mathbb{H}$を代入すると$-1/\\tau = it$および$-i\\tau = 1/t > 0$ゆえ$(-i\\tau)^{r/2} = t^{-r/2}$となり、

   $$
   \\theta_{L + v}(it)
   = \\frac{t^{-r/2}}{\\operatorname{vol}(L)} \\sum_{\\eta \\in L^\\vee} e^{-2\\pi Q(\\eta)/t} e\\bigl(B(\\eta, v)\\bigr)
   $$

   を得る。左辺$\\theta_{L + v}(it) = \\sum_{\\ell \\in L} e^{-2\\pi t Q(\\ell + v)}$は正の実数値であり、右辺も絶対収束ゆえ実部をとることで

   $$
   \\theta_{L + v}(it)
   = \\frac{t^{-r/2}}{\\operatorname{vol}(L)} \\sum_{\\eta \\in L^\\vee} e^{-2\\pi Q(\\eta)/t} \\cos\\bigl(2\\pi B(\\eta, v)\\bigr)
   $$

   となる（$\\eta \\mapsto -\\eta$で虚部$\\sin(2\\pi B(\\eta, v))$が打ち消し合うことからも直ちに従う）。$v = 0$の場合から差し引くと、

   $$
   \\theta_L(it) - \\theta_{L + v}(it)
   = \\frac{t^{-r/2}}{\\operatorname{vol}(L)} \\sum_{\\eta \\in L^\\vee} e^{-2\\pi Q(\\eta)/t}\\Bigl(1 - \\cos\\bigl(2\\pi B(\\eta, v)\\bigr)\\Bigr)
   \\ge 0
   $$

   が得られる。よってすべての$v \\in V$で$\\theta_{L + v}(it) \\le \\theta_L(it)$である。

   さらに右辺の各項は非負かつ$e^{-2\\pi Q(\\eta)/t} > 0$であるため、等号$\\theta_{L + v}(it) = \\theta_L(it)$が成り立つのはすべての$\\eta \\in L^\\vee$で$\\cos\\bigl(2\\pi B(\\eta, v)\\bigr) = 1$、すなわちすべての$\\eta \\in L^\\vee$で$B(\\eta, v) \\in \\mathbb{Z}$のときに限られる。定義 58.2と<!--ref:lattice-poisson-theta#thm-58-1|定理 {n}.1-->[定理 58.1](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-1)<!--/ref--> (2)よりこれは$v \\in (L^\\vee)^\\vee = L$と同値である。

   最後に$t \\to 0+$の漸近挙動については、$\\eta = 0$の項が$1$であり、$\\eta \\ne 0$の和の絶対値は$\\lvert e(B(\\eta, v))\\rvert = 1$ゆえ

   $$
   \\left\\lvert \\sum_{\\eta \\in L^\\vee \\setminus \\{0\\}} e^{-2\\pi Q(\\eta)/t} e\\bigl(B(\\eta, v)\\bigr)\\right\\rvert
   \\le \\theta_{L^\\vee}\\!\\left(\\frac{i}{t}\\right) - 1
   $$

   で抑えられる。<!--ref:lattice-poisson-theta#prop-58-2|命題 {n}.2-->[命題 58.2](../chapters/ch58-lattice-poisson-and-theta-series.md#prop-58-2)<!--/ref--> (2)より$\\theta_{L^\\vee}(i/t) - 1 = O\\bigl(e^{-2\\pi \\rho_{\\min}^\\vee / t}\\bigr) \\to 0$（$t \\to 0+$、$\\rho_{\\min}^\\vee := \\min_{\\eta \\in L^\\vee \\setminus \\{0\\}} Q(\\eta) > 0$）であるから、$\\theta_{L + v}(it) \\sim \\operatorname{vol}(L)^{-1} t^{-r/2}$（$t \\to 0+$）を得る。$\\blacksquare$
:::

---

<a id="exr-58-4"></a>
### 問題 58.4（計算・証明｜★★☆）
$r_1$次元の実内積空間$(V_1, B_1)$の階数$r_1$の格子$L_1$と、$r_2$次元の実内積空間$(V_2, B_2)$の階数$r_2$の格子$L_2$に対し、直交直和$V := V_1 \\oplus V_2$上に正定値対称双線形形式$B\\bigl((u_1, u_2), (w_1, w_2)\\bigr) := B_1(u_1, w_1) + B_2(u_2, w_2)$を入れ、直和格子$L_1 \\oplus L_2 := \\{(\\ell_1, \\ell_2) : \\ell_1 \\in L_1,\\ \\ell_2 \\in L_2\\} \\subset V$を考える。

1. $L_1 \\oplus L_2$は階数$r_1 + r_2$の格子であり、

   $$
   \\begin{aligned}
   \\operatorname{vol}(L_1 \\oplus L_2) &= \\operatorname{vol}(L_1)\\operatorname{vol}(L_2), \\\\
   (L_1 \\oplus L_2)^\\vee &= L_1^\\vee \\oplus L_2^\\vee, \\\\
   \\theta_{L_1 \\oplus L_2}(\\tau) &= \\theta_{L_1}(\\tau)\\theta_{L_2}(\\tau) \\qquad (\\tau \\in \\mathbb{H})
   \\end{aligned}
   $$

   が成り立つことを証明せよ。さらに$L_1, L_2$が偶格子ならば$L_1 \\oplus L_2$も偶格子であり、$r_{L_1 \\oplus L_2}(n) = \\sum_{k=0}^n r_{L_1}(k) r_{L_2}(n - k)$（$n \\in \\mathbb{Z}_{\\ge 0}$）が成り立つことを示せ。
2. (1)を用いて、$\\mathbb{R}^{16}$の階数$16$の直和格子$E_8 \\oplus E_8 \\subset \\mathbb{R}^{16}$は偶自己双対格子であり、すべての$\\tau \\in \\mathbb{H}$で$\\theta_{E_8 \\oplus E_8}(\\tau + 1) = \\theta_{E_8 \\oplus E_8}(\\tau)$および$\\theta_{E_8 \\oplus E_8}(-1/\\tau) = \\tau^8 \\theta_{E_8 \\oplus E_8}(\\tau)$を満たすことを示せ。また<!--ref:lattice-poisson-theta#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-4)<!--/ref-->と<!--ex:lattice-poisson-theta#exr-58-2|問題 {n}.2-->[問題 58.2](#exr-58-2)<!--/ex-->の結果を用いて、$r_{E_8 \\oplus E_8}(1)$および$r_{E_8 \\oplus E_8}(2)$の値を求めよ。

::: details ヒント
1. $L_1, L_2$の$\\mathbb{Z}$-基底を並べて直和基底を作るとグラム行列がブロック対角になり、双対格子の定義式で片方の成分を$0$とおくと各成分の条件に分解します。
2. $r = 16$では$(-i\\tau)^{16/2} = \\tau^8$であり、$r_{E_8}(0) = 1,\\ r_{E_8}(1) = 240,\\ r_{E_8}(2) = 2160$を畳み込み和に代入します。
:::

::: details 解答
1. **基底と体積**：
   $L_1$の$\\mathbb{Z}$-基底$(b_1^{(1)}, \\dots, b_{r_1}^{(1)})$と$L_2$の$\\mathbb{Z}$-基底$(b_1^{(2)}, \\dots, b_{r_2}^{(2)})$を並べた組$\\bigl((b_1^{(1)}, 0), \\dots, (b_{r_1}^{(1)}, 0), (0, b_1^{(2)}), \\dots, (0, b_{r_2}^{(2)})\\bigr)$は$V = V_1 \\oplus V_2$の$\\mathbb{R}$-基底であって整数係数一次結合全体が$L_1 \\oplus L_2$に一致するため、$L_1 \\oplus L_2$は階数$r_1 + r_2$の格子である。直交性よりグラム行列は$G = \\operatorname{diag}(G_1, G_2)$（ブロック対角行列）となるため、<!--ref:lattice-poisson-theta#prop-58-1|命題 {n}.1-->[命題 58.1](../chapters/ch58-lattice-poisson-and-theta-series.md#prop-58-1)<!--/ref--> (1)より

   $$
   \\operatorname{vol}(L_1 \\oplus L_2)
   = \\sqrt{\\det G_1 \\cdot \\det G_2}
   = \\operatorname{vol}(L_1)\\operatorname{vol}(L_2)
   $$

   を得る。

   **双対格子**：
   $(w_1, w_2) \\in V_1 \\oplus V_2$が$(L_1 \\oplus L_2)^\\vee$に属するならば、任意の$\\ell_1 \\in L_1$に対して$(\\ell_1, 0) \\in L_1 \\oplus L_2$をとることで$B_1(w_1, \\ell_1) = B\\bigl((w_1, w_2), (\\ell_1, 0)\\bigr) \\in \\mathbb{Z}$、よって$w_1 \\in L_1^\\vee$が得られ、同様に$(0, \\ell_2)$をとって$w_2 \\in L_2^\\vee$が従う。逆に$w_1 \\in L_1^\\vee,\\ w_2 \\in L_2^\\vee$ならば任意の$(\\ell_1, \\ell_2) \\in L_1 \\oplus L_2$に対し$B\\bigl((w_1, w_2), (\\ell_1, \\ell_2)\\bigr) = B_1(w_1, \\ell_1) + B_2(w_2, \\ell_2) \\in \\mathbb{Z}$ゆえ$(L_1 \\oplus L_2)^\\vee = L_1^\\vee \\oplus L_2^\\vee$である。

   **テータ級数の積と偶格子の係数畳み込み**：
   $Q(\\ell_1, \\ell_2) = Q_1(\\ell_1) + Q_2(\\ell_2)$であり、$\\tau \\in \\mathbb{H}$で$\\theta_{L_1}(\\tau),\\ \\theta_{L_2}(\\tau)$はいずれも絶対収束するから（<!--ref:lattice-poisson-theta#prop-58-2|命題 {n}.2-->[命題 58.2](../chapters/ch58-lattice-poisson-and-theta-series.md#prop-58-2)<!--/ref--> (1)）、無限級数の積を組み替えて

   $$
   \\begin{aligned}
   \\theta_{L_1 \\oplus L_2}(\\tau)
   &= \\sum_{\\ell_1 \\in L_1} \\sum_{\\ell_2 \\in L_2} e\\bigl(\\tau Q_1(\\ell_1)\\bigr) e\\bigl(\\tau Q_2(\\ell_2)\\bigr) \\\\
   &= \\theta_{L_1}(\\tau)\\theta_{L_2}(\\tau)
   \\end{aligned}
   $$

   が成り立つ。とくに$L_1, L_2$が偶格子ならば$Q(\\ell_1, \\ell_2) = Q_1(\\ell_1) + Q_2(\\ell_2) \\in \\mathbb{Z}_{\\ge 0}$ゆえ$L_1 \\oplus L_2$も偶格子であり、$u = e(\\tau) \\in D(0, 1) \\setminus \\{0\\}$のべき級数展開の積（コーシー積）から

   $$
   r_{L_1 \\oplus L_2}(n) = \\sum_{k=0}^n r_{L_1}(k) r_{L_2}(n - k) \\qquad (n \\in \\mathbb{Z}_{\\ge 0})
   $$

   を得る。

2. **$E_8 \\oplus E_8$の対称性と計数**：
   <!--ref:lattice-poisson-theta#thm-58-4|定理 {n}.4-->[定理 58.4](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-4)<!--/ref--> (1)より$E_8$は偶自己双対格子であるから、(1)より$E_8 \\oplus E_8$は階数$r = 16$の偶格子かつ$(E_8 \\oplus E_8)^\\vee = E_8^\\vee \\oplus E_8^\\vee = E_8 \\oplus E_8$（自己双対格子）である。$r = 16$では$(-i\\tau)^{16/2} = (-i)^8 \\tau^8 = \\tau^8$であるから、<!--ref:lattice-poisson-theta#prop-58-3|命題 {n}.3-->[命題 58.3](../chapters/ch58-lattice-poisson-and-theta-series.md#prop-58-3)<!--/ref--> (2)よりすべての$\\tau \\in \\mathbb{H}$で

   $$
   \\begin{aligned}
   \\theta_{E_8 \\oplus E_8}(\\tau + 1) &= \\theta_{E_8 \\oplus E_8}(\\tau), \\\\
   \\theta_{E_8 \\oplus E_8}\\!\\left(-\\frac{1}{\\tau}\\right) &= \\tau^8 \\theta_{E_8 \\oplus E_8}(\\tau)
   \\end{aligned}
   $$

   が成り立つ。さらに$r_{E_8}(0) = 1$、$r_{E_8}(1) = 240$（<!--ref:lattice-poisson-theta#thm-58-4|定理 {n}.4-->[定理 58.4](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-4)<!--/ref--> (2)）、$r_{E_8}(2) = 2160$（<!--ex:lattice-poisson-theta#exr-58-2|問題 {n}.2-->[問題 58.2](#exr-58-2)<!--/ex--> (1)）を(1)の畳み込み和に代入すると、

   $$
   \\begin{aligned}
   r_{E_8 \\oplus E_8}(1)
   &= r_{E_8}(0)r_{E_8}(1) + r_{E_8}(1)r_{E_8}(0) \\\\
   &= 1 \\cdot 240 + 240 \\cdot 1 \\\\
   &= 480, \\\\
   r_{E_8 \\oplus E_8}(2)
   &= r_{E_8}(0)r_{E_8}(2) + r_{E_8}(1)^2 + r_{E_8}(2)r_{E_8}(0) \\\\
   &= 2160 + 240^2 + 2160 \\\\
   &= 4320 + 57600 \\\\
   &= 61920
   \\end{aligned}
   $$

   を得る。$\\blacksquare$
:::
`,e={};export{e as figures,t as rawExerciseMarkdown,$ as rawMarkdown};
