const a=`# 第<!--chnum:height-product-formula-->78<!--/chnum-->章 基底の補充と数体の積公式——対数高さの演算と定数族の結合不等式

標準エルミート内積を入れた複素ベクトル空間$\\mathbb{C}^2$（有理部分空間$\\mathbb{Q}^2$の標準格子は$\\mathbb{Z}^2$）で、写像$\\Theta_1 = I_2$と捻り写像$\\Theta_\\xi = \\operatorname{diag}(1, 1/3)$を比べる。$\\Theta_\\xi$自身の行列式は$\\frac{1}{3}$であり、随伴との合成で測る空間全体の行列式$Z(\\eta) := \\det(\\Theta_\\eta^*\\Theta_\\eta)$は$Z(1) = 1$から$Z(\\xi) = \\frac{1}{9}$へ縮んで比$Z(1)/Z(\\xi) = 9$を与える。ところがベクトル$y_1 = (1/2, 0)^{\\mathsf{T}}$の像の長さの二乗だけを計ると、$\\Theta_1 y_1$でも$\\Theta_\\xi y_1$でも$\\frac{1}{4}$のままで比は$1$にとどまり、第$2$座標方向の長さの二乗の縮小率$\\frac{1}{9}$が計算から消えてしまう。

<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->（<!--ref:gram-upper-bound#thm-75-3|定理 {n}.3-->[定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->）で解析的な余体積上界$c$と同時整化指数$\\delta$を得たのは、$d_T$次元空間$\\mathcal{H}_0$から抜き出した$n$本（$n \\le d_T$）の一次独立列$y = (y_1, \\dots, y_n)$の像である。一方、前章（<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->の<!--ref:chain-determinant-hecke-ratios#thm-77-2|定理 {n}.2-->[定理 77.2](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-2)<!--/ref-->および<!--ref:chain-determinant-hecke-ratios#sec-77-3|§{n}.3-->[§77.3](./ch77-comparison-lifts-and-hecke-ratios.md#sec-77-3)<!--/ref-->の式\`(77.4)\`）でラリス内積公式と比較リフトから部分ヘッケ$L$値比に結びつけたのは、$\\mathcal{H}_0$全体の$d_T$次グラム行列式比$Z(1)/Z(\\xi)$にほかならない。$y$と無関係な基底に取り替えては<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の同じ列$y$に対する上界が使えず、$n$本のままでは欠けた次元$n' = d_T - n$の縮小率が抜け落ちてしまう。では、**同じ列$y$に欠けた$n'$本を補った共通の基底$w = (y, z)$**を組めば、部分系の上界と空間全体の行列式比をどうやって橋渡しできるだろうか。

第$2$の問いは算術の向きにある。<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->や<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->で得た高い可除性とは、$\\ell$進絶対値$\\lvert\\cdot\\rvert_\\ell$が小さいという上界である。これに対して求めたいのは、余体積上界と同時整化指数を合わせた$c + 2\\delta$に対する**下界**である。しかも$(1 - \\sqrt{2})^n$が$n \\to \\infty$で実数の通常絶対値では$0$に近づくように、$1$つの絶対値だけでは下界は導けない。素数側の上界たちとすべての共役場所の上界を数体の積公式でどう噛み合わせれば、算術的下界へ反転するのだろうか。

本章ではこの$2$つの土台を順に閉じる。まず<!--ref:height-product-formula#sec-78-1|§{n}.1-->[§78.1](#sec-78-1)<!--/ref-->で同じ列$y$を基底$w = (y, z)$へ補充して基底依存因子を比で消し、捻りに依らない正定数$G(1) = G(\\xi)Z(1)/Z(\\xi)$を取り出す。次に<!--ref:height-product-formula#sec-78-2|§{n}.2-->[§78.2](#sec-78-2)<!--/ref-->で有理数体と代数体の積公式を証明し、<!--ref:height-product-formula#sec-78-3|§{n}.3-->[§78.3](#sec-78-3)<!--/ref-->で複素数族の片側対数高さ$\\mathrm{HeightLe}$へ載せて、全共役上界$\\lvert\\sigma(z)\\rvert \\le \\exp(A)$と高さ上界$c$をもつ非零定数$z$に対する結合不等式$0 \\le A + c$を確立する。次章（<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->）でこれを$z = G(1)$に適用し、目標の算術的下界（定理C）へ到達する。

---

<a id="sec-78-1"></a>
## §78.1 補充列と同じ基底で取る比

::: prereq
### 標的空間と制限テータリフト | <!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->・<!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->
有限次元の複素内積空間$\\mathcal{H}_0$（$d_T = \\dim_{\\mathbb{C}} \\mathcal{H}_0 > 0$）、各許容捻り$\\xi$に対する下の鎖の合成リフトの制限$\\Theta_\\xi = \\iota_\\xi|_{\\mathcal{H}_0}\\colon \\mathcal{H}_0 \\to \\mathcal{H}_\\xi'$、および終点空間の標準類和内積。

### グラム行列と複素外積ノルム | <!--ref:covolume-simultaneous-index#def-74-1|第{n}章 定義 {n}.1-->[第74章 定義 74.1](./ch74-gram-determinant-and-simultaneous-index.md#def-74-1)<!--/ref-->・<!--ref:covolume-simultaneous-index#thm-74-1|定理 {n}.1-->[定理 74.1](./ch74-gram-determinant-and-simultaneous-index.md#thm-74-1)<!--/ref-->
複素内積空間におけるベクトルの組のグラム行列式と、アダマールおよび外積版コーシー＝シュワルツの不等式。

### 局所整環$\\mathbb{Z}_{(\\ell)}$ | <!--ref:hermitian-lattices#lem-62-1|第{n}章 補題 {n}.1-->[第62章 補題 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#lem-62-1)<!--/ref-->
素数$\\ell$に対する有理数体内の局所整環$\\mathbb{Z}_{(\\ell)} = \\mathbb{Q} \\cap \\mathbb{Z}_\\ell$（分母に$\\ell$を含まない有理数全体）と共通部分$\\bigcap_{\\ell \\in \\mathcal{P}} \\mathbb{Z}_{(\\ell)} = \\mathbb{Z}$。

### 鎖の行列式の正値性と比の公式 | <!--ref:chain-determinant-hecke-ratios#thm-77-2|第{n}章 定理 {n}.2-->[第77章 定理 77.2](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-2)<!--/ref-->
すべての許容捻り$\\xi$における行列式$Z(\\xi) = \\det(\\Theta_\\xi^*\\Theta_\\xi) > 0$の正値性と、鎖に沿った比の分解公式。
:::

### 2次元の小模型と欠けた次元

冒頭の$\\mathbb{C}^2$の小模型（標準内積$\\langle u, v\\rangle := \\overline{u_1}v_1 + \\overline{u_2}v_2$）では、随伴との合成が$\\Theta_1^*\\Theta_1 = I_2$および$\\Theta_\\xi^*\\Theta_\\xi = \\operatorname{diag}(1, 1/9)$となる。$Z(\\xi) = \\det(\\Theta_\\xi^*\\Theta_\\xi)$はこの固有値の積$1 \\cdot \\frac{1}{9}$を測るのに対し、$y_1 = (1/2, 0)^{\\mathsf{T}}$の$1$本だけのグラム行列式（いずれも$\\frac{1}{4}$）では直交方向の固有値縮小率が抜け落ちる<!--mn:mn-78-1-->。

::: margin mn-78-1 | 部分系と全基底の差異 | 直交方向の固有値縮小率が抜け落ちる
異なる空間への線形写像$\\Theta_\\xi\\colon \\mathcal{H}_0 \\to \\mathcal{H}_\\xi'$には行列式が直接定まりませんが、自己随伴作用素$\\Theta_\\xi^*\\Theta_\\xi \\in \\operatorname{End}_{\\mathbb{C}}(\\mathcal{H}_0)$の行列式$Z(\\xi)$は固有値の積に一致します。一般には直交補空間の像が部分空間の像に直交するとは限りませんが、この対角例では部分空間上で$\\Theta_\\xi$が等長でも、直交補空間側の長さの二乗の縮小率が全体の比$Z(1)/Z(\\xi)$に寄与します。
:::

そこで欠けた$n' = 2 - 1 = 1$本を補うため、$y_1$と一次独立なベクトル$z_1 := (1, 1)^{\\mathsf{T}}$を選んで基底$w := (y_1, z_1)$を組む。像$\\Theta_1 w$と$\\Theta_\\xi w$は

$$
\\begin{aligned}
\\Theta_1 w &= \\bigl((1/2, 0)^{\\mathsf{T}},\\ (1, 1)^{\\mathsf{T}}\\bigr), \\\\
\\Theta_\\xi w &= \\bigl((1/2, 0)^{\\mathsf{T}},\\ (1, 1/3)^{\\mathsf{T}}\\bigr)
\\end{aligned}
$$

となり、それぞれのグラム行列は

$$
\\begin{aligned}
\\operatorname{Gram}(\\Theta_1 w)
&= \\begin{pmatrix} 1/4 & 1/2 \\\\ 1/2 & 2 \\end{pmatrix}, \\\\
\\operatorname{Gram}(\\Theta_\\xi w)
&= \\begin{pmatrix} 1/4 & 1/2 \\\\ 1/2 & 10/9 \\end{pmatrix}
\\end{aligned}
$$

と求まる。したがって行列式$G(1) := \\det\\operatorname{Gram}(\\Theta_1 w)$と$G(\\xi) := \\det\\operatorname{Gram}(\\Theta_\\xi w)$は

$$
\\begin{aligned}
G(1) &= \\frac{1}{4}\\cdot 2 - \\frac{1}{4} = \\frac{1}{4}, \\\\
G(\\xi) &= \\frac{1}{4}\\cdot\\frac{10}{9} - \\frac{1}{4} = \\frac{10 - 9}{36} = \\frac{1}{36}
\\end{aligned}
$$

となり、同じ基底$w$の上で比をとれば$G(1) = G(\\xi)\\frac{Z(1)}{Z(\\xi)} = \\frac{1}{36}\\cdot 9 = \\frac{1}{4}$が成り立つ。ここで$w = (y_1, z_1)$自体は直交基底ではないが、基底自身のグラム行列式$\\det\\operatorname{Gram}(w) = \\bigl\\lvert\\det\\begin{pmatrix} 1/2 & 1 \\\\ 0 & 1 \\end{pmatrix}\\bigr\\rvert^2 = \\frac{1}{4}$が$G(1) = \\frac{1}{4}Z(1)$と$G(\\xi) = \\frac{1}{4}Z(\\xi)$の双方に共通因子として掛かるため、同じ補充基底$w$の上で比をとることで初めて基底の取り方に由来する因子が消えるのである。

この小模型では素数$\\ell$ごとの局所整化の仕組みも見える。$\\mathbb{Q}^2$の標準格子$\\mathbb{Z}^2$に対し、各素数$\\ell$での局所整座標$\\mathbb{Z}_{(\\ell)}^2$（分母に$\\ell$を含まない有理座標の組；全体の格子$\\mathbb{Z}^2 = \\bigcap_{\\ell \\in \\mathcal{P}} \\mathbb{Z}_{(\\ell)}^2$とは区別する）を基準にとる。さらにこの模型では$\\Theta_\\xi = \\operatorname{diag}(1, 1/3)$に応じて$q(\\xi) = 3$と定めてあるため、$\\ell = 3$は条件$\\ell \\nmid q(\\xi)$を満たさず、$\\xi$は$\\ell = 3$での同時整化の対象外である。

すると$\\ell = 2$で行結合行列$u = (2)$、$\\ell \\ne 2$で$u = (1)$を選ぶことで、$\\ell \\ne 3$では$u\\Theta_1 y_1$と$u\\Theta_\\xi y_1$がともに$\\mathbb{Z}_{(\\ell)}^2$に入り、$\\ell = 3$でも対象となる$u\\Theta_1 y_1 = (1/2, 0)^{\\mathsf{T}}$が$\\mathbb{Z}_{(3)}^2$に入る（$\\ell \\ne 2$の$(1/2, 0)^{\\mathsf{T}}$は$\\mathbb{Z}^2$自体には入らないが$\\mathbb{Z}_{(\\ell)}^2$には入る）。一方、補充列$z_1$にはスカラー因子$\\gamma(1) = 1,\\ \\gamma(\\xi) = 3$を掛けて分母を払うと、$\\ell \\ne 3$で$\\gamma(\\xi)\\Theta_\\xi z_1 = (3, 1)^{\\mathsf{T}} \\in \\mathbb{Z}^2 \\subset \\mathbb{Z}_{(\\ell)}^2$となり、積$\\lvert\\gamma(\\xi)\\rvert^2 G(\\xi) = 9 \\cdot \\frac{1}{36} = \\frac{1}{4}$からは$3$の分母が消え、$y_1$に由来する$\\ell = 2$の分母$2^2$だけが残る。

### 標的空間の基底延長とグラム行列式比

ここからは**ルーク・サーナウ**（Luke Sernau）らによる短縮版形式証明[\`[Ser26]\`](../references/bibliography.md#bib-ser26)が固定する許容データ$D$（同資料で\`New.Data\`と表される設定）のもとで議論する。まず、<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->が定めた有限次元の複素内積空間$\\mathcal{H}_0$（次元$d_T := \\dim_{\\mathbb{C}} \\mathcal{H}_0 > 0$）と、<!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->周辺で下の鎖の合成リフト$\\iota_\\xi$を$\\mathcal{H}_0$へ制限した線形写像$\\Theta_\\xi := \\iota_\\xi|_{\\mathcal{H}_0}\\colon \\mathcal{H}_0 \\to \\mathcal{H}_\\xi'$（$\\mathcal{H}_\\xi'$は共通の終点空間$\\mathcal{A}(Y_m)$の中で$\\xi$に応じたレベルや中心指標などの条件を課した部分空間）を考える。

内積はいずれも第$1$変数共役線形・第$2$変数線形とする。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`Lib/Adelic/AutomorphicForms/PAdicGauge.lean\`（L392–396, 602–607）および\`New/Reduction/IntegralTargetForms.lean\`（L64–83, 97–104）に従い、終点空間$\\mathcal{H}_\\xi'$の内積は各レベルの標準類和、すなわち安定化群の位数の逆数を重みとする和（最終レベルでは安定化群が自明で重み$1$）で定める。

この内積は、固定レベル$U$に対する<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](./ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->の式\`(65.1)\`と比べると体積因子$\\operatorname{vol}(U)$を掛けない規約であり、鎖の終域でとる行列式$Z(\\xi) = \\det(\\Theta_\\xi^*\\Theta_\\xi)$等にも一貫して用いる。レベル依存因子を省いて異なるレベルの内積を同一視するものではなく、<!--ref:doubling-rallis#thm-76-2|第{n}章 定理 {n}.2-->[第76章 定理 76.2](./ch76-doubling-method-and-rallis-formula.md#thm-76-2)<!--/ref-->のラリス内積公式に現れる保型商上の積分や体積因子とも別規約として区別する。

許容捻り$\\xi$（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`MFoldTwist\`；<!--ref:seesaw-theta-chains#sec-71-3|第{n}章 §{n}.3-->[第71章 §71.3](./ch71-theta-lifts-and-seesaw-duality.md#sec-71-3)<!--/ref-->・<!--ref:covolume-simultaneous-index#def-74-3|第{n}章 定義 {n}.3-->[第74章 定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->）は、任意の$m$個の指標の組ではなくただ$1$つの$\\mathrm{U}(1)$保型指標による捻りである。各$\\xi$には捻りに応じた有限素点集合$Q(\\xi)$（$Q(\\xi) \\cap \\tau_E(Q(\\xi)) = \\varnothing$）が定まり、各$w \\in Q(\\xi)$と各$1 \\le j \\le m$に対して剰余指標の冪$\\psi_w^j \\ne 1$（$Q(\\xi)$の外では剰余指標自明）を満たす。さらに<!--ref:covolume-simultaneous-index#def-74-3|第{n}章 定義 {n}.3-->[第74章 定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->の同時整化で除外条件を担う正整数

$$
q(\\xi) := \\prod_{w \\in Q(\\xi)} \\mathrm{N}w \\in \\mathbb{N}
$$

（$MN$と互いに素、$Q(1) = \\varnothing$では空積$q(1) = 1$）は、$Q(\\xi)$に属する素点の**絶対ノルムの積**であるため相異なる素数の積とは限らない。なお$1 \\le j \\le m$ではすべての$w \\in Q(\\xi)$で$\\psi_w^j \\ne 1$が保たれるため、冪$\\xi^j$も同じ集合$Q(\\xi^j) = Q(\\xi)$とノルム積$q(\\xi^j) = q(\\xi)$をもつ（<!--ref:chain-determinant-hecke-ratios#sec-77-2|第{n}章 §{n}.2-->[第77章 §77.2](./ch77-comparison-lifts-and-hecke-ratios.md#sec-77-2)<!--/ref-->・<!--ref:chain-determinant-hecke-ratios#sec-77-3|§{n}.3-->[§77.3](./ch77-comparison-lifts-and-hecke-ratios.md#sec-77-3)<!--/ref-->の$Q, q$も当該捻り$\\xi$に応じた$Q(\\xi), q(\\xi)$を指す）。

まず写像$\\Theta_\\xi$の単射性を確認しよう。<!--ref:chain-determinant-hecke-ratios#thm-77-2|第{n}章 定理 {n}.2-->[第77章 定理 77.2](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-2)<!--/ref-->によりすべての許容捻り$\\xi$で$Z(\\xi) := \\det(\\Theta_\\xi^*\\Theta_\\xi) > 0$が成り立つから、線形作用素$\\Theta_\\xi^*\\Theta_\\xi \\in \\operatorname{End}_{\\mathbb{C}}(\\mathcal{H}_0)$は可逆である。もし$v \\in \\mathcal{H}_0$が$\\Theta_\\xi v = 0$を満たせば$(\\Theta_\\xi^*\\Theta_\\xi)v = \\Theta_\\xi^*(\\Theta_\\xi v) = 0$から$v = 0$が従うため、すべての許容捻り$\\xi$に対して$\\Theta_\\xi$は単射である。

いま$\\mathcal{H}_0$の一次独立な$n$本のベクトルの組$y = (y_1, \\dots, y_n)$（$0 \\le n \\le d_T$）が与えられたとする。有限次元ベクトル空間の基底延長により、$n' := d_T - n \\ge 0$本のベクトル$z = (z_1, \\dots, z_{n'})$を補って$\\mathcal{H}_0$の基底

$$
w := (y, z) = (y_1, \\dots, y_n, z_1, \\dots, z_{n'})
$$

を組むことができる（$n' = 0$のときは$z$を空の組とし$w = y$とみなす）。本節では任意の基底延長に対して成り立つ線形代数の等式を示し、次章（<!--ref:arithmetic-lower-bound#sec-79-4|第{n}章 §{n}.4-->[第79章 §79.4](./ch79-rallis-inner-product-and-lower-bound.md#sec-79-4)<!--/ref-->）で導入する補助形式の生成定理から整性とノルム上界を満たす補充列$z$の存在を導く。

単射性から像$\\Theta_\\xi w := (\\Theta_\\xi w_1, \\dots, \\Theta_\\xi w_{d_T})$も一次独立になり、<!--ref:covolume-simultaneous-index#def-74-1|第{n}章 定義 {n}.1-->[第74章 定義 74.1](./ch74-gram-determinant-and-simultaneous-index.md#def-74-1)<!--/ref-->のグラム行列$\\operatorname{Gram}(\\Theta_\\xi w) := \\bigl(\\langle \\Theta_\\xi w_i, \\Theta_\\xi w_j \\rangle_{\\mathcal{H}_\\xi'}\\bigr)_{1 \\le i, j \\le d_T}$は正定値エルミート行列である。次の命題により、その行列式$G(\\xi) := \\det\\operatorname{Gram}(\\Theta_\\xi w)$が空間全体の行列式$Z(\\xi)$で因数分解される（<!--ex:chain-determinant-hecke-ratios#exr-77-2|第{n}章 問題 {n}.2-->[第77章 問題 77.2](../exercises/ex77.md#exr-77-2)<!--/ex-->の一般形にあたる）。

<a id="prop-78-1"></a>
> **命題 78.1（基底上のグラム行列式の因数分解と捻り間の比）**
> 有限次元複素内積空間$\\mathcal{H}_0$（$d_T = \\dim_{\\mathbb{C}} \\mathcal{H}_0 > 0$）の任意の基底$w = (w_1, \\dots, w_{d_T})$と、任意の許容捻り$\\xi$に対し、$G(\\xi) := \\det\\operatorname{Gram}(\\Theta_\\xi w)$とおく。このとき次が成り立つ。
>
> 1. $G(\\xi) = \\det\\operatorname{Gram}(w)\\,Z(\\xi) > 0$。
> 2. すべての許容捻り$\\xi$に対して
>
>    $$
>    G(1) = G(\\xi)\\,\\frac{Z(1)}{Z(\\xi)}
>    \\tag{78.1}
>    $$
>
>    が成り立つ。

**証明.** **(1)** $\\mathcal{H}_0$の正規直交基底$e = (e_1, \\dots, e_{d_T})$を$1$組固定する（有限次元複素内積空間ではグラム＝シュミットの直交化法で構成できる）。$w$も$\\mathcal{H}_0$の基底であるため、展開係数$w_j = \\sum_{a=1}^{d_T} C_{aj} e_a$を並べた行列$C = (C_{aj})$は一般線形群$\\mathrm{GL}_{d_T}(\\mathbb{C})$に属する。

内積は第$1$変数について共役線形、第$2$変数について線形であるから、$\\langle e_a, e_b \\rangle_{\\mathcal{H}_0} = \\delta_{ab}$を用いて$\\operatorname{Gram}(w)$の$(i, j)$成分を計算すると

$$
\\begin{aligned}
\\bigl(\\operatorname{Gram}(w)\\bigr)_{ij}
&= \\left\\langle \\sum_{a=1}^{d_T} C_{ai} e_a,\\ \\sum_{b=1}^{d_T} C_{bj} e_b \\right\\rangle_{\\mathcal{H}_0} \\\\
&= \\sum_{a=1}^{d_T} \\overline{C_{ai}} C_{aj} \\\\
&= (C^* C)_{ij}
\\end{aligned}
$$

となる。したがって$\\operatorname{Gram}(w) = C^* C$であり、$\\det(C^*) = \\overline{\\det C}$より$\\det\\operatorname{Gram}(w) = \\lvert\\det C\\rvert^2 > 0$を得る。

次に線形作用素$T_\\xi := \\Theta_\\xi^*\\Theta_\\xi \\in \\operatorname{End}_{\\mathbb{C}}(\\mathcal{H}_0)$の基底$e$に関する表現行列を$A_\\xi \\in M_{d_T}(\\mathbb{C})$とする。すなわち$T_\\xi e_b = \\sum_{a=1}^{d_T} (A_\\xi)_{ab} e_a$（$1 \\le b \\le d_T$）であり、定義より$\\det A_\\xi = \\det(\\Theta_\\xi^*\\Theta_\\xi) = Z(\\xi) > 0$である。随伴作用素の定義$\\langle \\Theta_\\xi u, \\Theta_\\xi v \\rangle_{\\mathcal{H}_\\xi'} = \\langle u, T_\\xi v \\rangle_{\\mathcal{H}_0}$を用いれば、$\\operatorname{Gram}(\\Theta_\\xi w)$の$(i, j)$成分は

$$
\\begin{aligned}
\\bigl(\\operatorname{Gram}(\\Theta_\\xi w)\\bigr)_{ij}
&= \\langle w_i, T_\\xi w_j \\rangle_{\\mathcal{H}_0} \\\\
&= \\left\\langle \\sum_{a=1}^{d_T} C_{ai} e_a,\\ \\sum_{b=1}^{d_T} C_{bj} \\sum_{k=1}^{d_T} (A_\\xi)_{kb} e_k \\right\\rangle_{\\mathcal{H}_0} \\\\
&= \\sum_{a=1}^{d_T} \\sum_{b=1}^{d_T} \\overline{C_{ai}}\\,(A_\\xi)_{ab}\\,C_{bj} \\\\
&= (C^* A_\\xi C)_{ij}
\\end{aligned}
$$

となる。よって行列の等式$\\operatorname{Gram}(\\Theta_\\xi w) = C^* A_\\xi C$が成立する。両辺の行列式をとると

$$
\\begin{aligned}
G(\\xi)
&= \\det(C^*)\\det(A_\\xi)\\det(C) \\\\
&= \\lvert\\det C\\rvert^2 Z(\\xi) \\\\
&= \\det\\operatorname{Gram}(w)\\,Z(\\xi) > 0
\\end{aligned}
$$

を得る。

**(2)** 特に$\\xi = 1$では$G(1) = \\det\\operatorname{Gram}(w)\\,Z(1) > 0$である。$Z(\\xi) > 0$と$\\det\\operatorname{Gram}(w) > 0$を用いて$\\det\\operatorname{Gram}(w)$を消去すれば、式\`(78.1)\`の$G(1) = G(\\xi)\\frac{Z(1)}{Z(\\xi)}$が従う。$\\blacksquare$

式\`(78.1)\`では、左辺$G(1) > 0$が捻りに一切依存しない単一の正実数である一方、右辺に現れる$\\xi$は各素数$\\ell$と各埋め込み$\\iota$ごとに都合のよい許容捻り$\\xi_\\iota$へ取り替えることができる。$3$次元の具体例でこの等式と同時整化の手計算を確かめる問題は<!--ex:height-product-formula#exr-78-1|問題 {n}.1-->[問題 78.1](../exercises/ex78.md#exr-78-1)<!--/ex-->で扱う。

---

<a id="sec-78-2"></a>
## §78.2 積公式

::: prereq
### 算術の基本定理と有理整数の素因数指数 | <!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->
正の整数の素因数分解の一意性と、各素数$\\ell$での指数$\\nu_\\ell(n)$。

### 代数体の最小多項式と整数環の分数体 | <!--ref:number-fields#def-52-1|第{n}章 定義 {n}.1-->[第52章 定義 52.1](./ch52-number-fields-and-inert-primes.md#def-52-1)<!--/ref-->・<!--ref:number-fields#lem-52-1|補題 {n}.1-->[補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref-->
代数体$K$の元の最小多項式、代数的整数の分母払い、および$\\operatorname{Frac}(\\mathcal{O}_K) = K$。

### 代数体のノルムと最小多項式の定数項 | <!--ref:number-fields#def-52-2|第{n}章 定義 {n}.2-->[第52章 定義 52.2](./ch52-number-fields-and-inert-primes.md#def-52-2)<!--/ref-->・<!--ref:number-fields#prop-52-1|命題 {n}.1-->[命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->
左乗法の行列式によるノルム$\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)$の定義、乗法性、および最小多項式の定数項表示。

### 素イデアル一意分解と単項イデアルの絶対ノルム | <!--ref:prime-ideal-factorization#thm-53-1|第{n}章 §{n}.2 定理 {n}.1-->[第53章 §53.2 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-2|§{n}.3 定理 {n}.2-->[§53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref-->
整数環$\\mathcal{O}_K$での非零整イデアルの素イデアル一意分解、絶対ノルム$\\mathrm{N}(\\mathfrak{a})$の乗法性、および$\\mathrm{N}(\\alpha\\mathcal{O}_K) = \\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)\\rvert$。

### ガウス整数環での素数分解と分岐・不活性・分解 | <!--ref:prime-splitting-quadratic#sec-54-1|第{n}章 §{n}.1-->[第54章 §54.1](./ch54-prime-splitting-and-quadratic-laws.md#sec-54-1)<!--/ref-->・<!--ref:prime-splitting-quadratic#def-54-1|§{n}.2 定義 {n}.1-->[§54.2 定義 54.1](./ch54-prime-splitting-and-quadratic-laws.md#def-54-1)<!--/ref-->
$\\mathbb{Z}[i]$における$2$（分岐）、$3$（不活性）、$5$（分解）の具体構造と、分岐指数・剰余次数。

### $\\overline{\\mathbb{Q}_\\ell}$上の$\\ell$進絶対値 | <!--ref:cm-theta-behrend#def-66-2|第{n}章 定義 {n}.2-->[第66章 定義 66.2](./ch66-cm-theta-and-inert-divisibility.md#def-66-2)<!--/ref-->
$\\overline{\\mathbb{Q}_\\ell} \\subset \\mathbb{C}_\\ell$上で$v_\\ell(\\ell) = 1$と正規化された$\\ell$進絶対値$\\lvert x\\rvert_\\ell := \\ell^{-v_\\ell(x)}$の性質。
:::

ひとつの定数$G(1)$を場所ごとの許容捻り$\\xi_\\iota$で表した式\`(78.1)\`の両辺から不等式を引き出すには、有理数や代数的数の「すべての場所での大きさ」を釣り合わせる道具が必要になる。その土台となるのが**積公式**（product formula）である。

### 有理数体と代数体の積公式

まず有理数体$\\mathbb{Q}$から始める。非零有理数$q = \\pm a/b \\in \\mathbb{Q}^\\times$（$a, b \\in \\mathbb{N}$）に対して、<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->の素因数指数を$v_\\ell(q) := \\nu_\\ell(a) - \\nu_\\ell(b) \\in \\mathbb{Z}$と拡張し、正規化$\\ell$進絶対値を$\\lvert q\\rvert_\\ell := \\ell^{-v_\\ell(q)}$（とくに$\\lvert\\ell\\rvert_\\ell = \\frac{1}{\\ell}$、$\\lvert 0\\rvert_\\ell := 0$）と定める。無限素点の通常絶対値$\\lvert q\\rvert_\\infty := \\lvert q\\rvert$を合わせると、$q$の素因数を渡る積は常に$1$になる（たとえば$q = -\\frac{12}{25} = -2^2 \\cdot 3 \\cdot 5^{-2}$では$\\lvert q\\rvert_\\infty \\lvert q\\rvert_2 \\lvert q\\rvert_3 \\lvert q\\rvert_5 = \\frac{12}{25}\\cdot\\frac{1}{4}\\cdot\\frac{1}{3}\\cdot 25 = 1$と打ち消し合う）。

次に拡大次数$s := [K : \\mathbb{Q}]$の代数体$K$へ広げよう。任意の非零元$\\alpha \\in K^\\times$は<!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (2)より$\\alpha = \\beta/\\gamma$（$\\beta, \\gamma \\in \\mathcal{O}_K \\setminus \\{0\\}$）と書け、非零素イデアル$\\mathfrak{p} \\subset \\mathcal{O}_K$における$\\alpha$の指数は、一意分解から分数表示によらず$v_{\\mathfrak{p}}(\\alpha) := v_{\\mathfrak{p}}(\\beta\\mathcal{O}_K) - v_{\\mathfrak{p}}(\\gamma\\mathcal{O}_K) \\in \\mathbb{Z}$と定まる。そこで素イデアル$\\mathfrak{p}$ごとの有限素点の正規化絶対値を$\\lvert\\alpha\\rvert_{\\mathfrak{p}} := \\mathrm{N}(\\mathfrak{p})^{-v_{\\mathfrak{p}}(\\alpha)}$と定める（後述する$\\overline{\\mathbb{Q}_\\ell}$上で$\\lvert\\ell\\rvert_\\ell = \\ell^{-1}$と正規化した$\\ell$進絶対値とは個々の正規化が異なる）。

無限素点側については、$K$の相異なる$s$個の埋め込み$K \\hookrightarrow \\mathbb{C}$のうち、実数体$\\mathbb{R}$に値をもつ$r_1$個の実埋め込み$\\tau_1, \\dots, \\tau_{r_1}$には指数$1$、残る$2r_2$個の非実埋め込みは複素共役対から$1$つずつ代表$\\tau_{r_1 + 1}, \\dots, \\tau_{r_1 + r_2}$を選んで指数$2$を割り当てる（実素点各$1$、複素対各$2$）。この正規化で積公式を証明しよう。

<a id="lem-78-1"></a>
> **補題 78.1（有理数体と代数体の積公式）**
> 1. 任意の非零有理数$q \\in \\mathbb{Q}^\\times$に対し、有限個を除き$\\lvert q\\rvert_\\ell = 1$であり、
>
>    $$
>    \\begin{aligned}
>    \\lvert q\\rvert_\\infty \\prod_{\\ell \\in \\mathcal{P}} \\lvert q\\rvert_\\ell &= 1, \\\\
>    \\log\\lvert q\\rvert_\\infty + \\sum_{\\ell \\in \\mathcal{P}} \\log\\lvert q\\rvert_\\ell &= 0
>    \\end{aligned}
>    $$
>
>    が成り立つ。
> 2. 拡大次数$s = [K : \\mathbb{Q}]$の代数体$K$の任意の非零元$\\alpha \\in K^\\times$に対し、$K$の実埋め込み$\\tau_1, \\dots, \\tau_{r_1}$と代表複素埋め込み$\\tau_{r_1 + 1}, \\dots, \\tau_{r_1 + r_2}$（$r_1 + 2r_2 = s$）について
>
>    $$
>    \\begin{aligned}
>    &\\left(\\prod_{v=1}^{r_1} \\lvert\\tau_v(\\alpha)\\rvert \\prod_{w=1}^{r_2} \\lvert\\tau_{r_1 + w}(\\alpha)\\rvert^2\\right) \\\\
>    &\\qquad \\cdot \\prod_{\\mathfrak{p}} \\mathrm{N}(\\mathfrak{p})^{-v_{\\mathfrak{p}}(\\alpha)} = 1
>    \\end{aligned}
>    $$
>
>    が成り立つ。全複素埋め込み$\\{\\tau_u\\}_{u=1}^s$、および各素数$\\ell \\in \\mathcal{P}$上で$\\lvert\\ell\\rvert_\\ell = \\ell^{-1}$と正規化した$\\overline{\\mathbb{Q}_\\ell}$への全埋め込み$\\{\\kappa_{\\ell, u}\\colon K \\hookrightarrow \\overline{\\mathbb{Q}_\\ell}\\}_{u=1}^s$で書けば
>
>    $$
>    \\begin{aligned}
>    &\\left(\\prod_{u=1}^s \\lvert\\tau_u(\\alpha)\\rvert\\right)
>    \\prod_{\\ell \\in \\mathcal{P}}\\left(\\prod_{u=1}^s \\lvert\\kappa_{\\ell, u}(\\alpha)\\rvert_\\ell\\right) = 1, \\\\
>    &\\frac{1}{s}\\sum_{u=1}^s \\log\\lvert\\tau_u(\\alpha)\\rvert \\\\
>    &\\qquad + \\frac{1}{s}\\sum_{\\ell \\in \\mathcal{P}}\\sum_{u=1}^s \\log\\lvert\\kappa_{\\ell, u}(\\alpha)\\rvert_\\ell = 0
>    \\end{aligned}
>    $$
>
>    となる。

**証明.** **(1)** $q = \\pm a/b$（$a, b \\in \\mathbb{N}$）を素因数分解すると$a = \\prod_{\\ell \\in \\mathcal{P}} \\ell^{\\nu_\\ell(a)}$、$b = \\prod_{\\ell \\in \\mathcal{P}} \\ell^{\\nu_\\ell(b)}$（有限個を除き指数は$0$）であるから、$\\lvert q\\rvert_\\infty = \\prod_{\\ell \\in \\mathcal{P}} \\ell^{v_\\ell(q)}$となる。$\\lvert q\\rvert_\\ell = \\ell^{-v_\\ell(q)}$を掛ければ$\\ell^{v_\\ell(q)}\\ell^{-v_\\ell(q)} = 1$がすべての$\\ell$で打ち消し合い、積は$1$、対数をとれば$0$になる。

**(2)** $\\alpha = \\beta/\\gamma$（$\\beta, \\gamma \\in \\mathcal{O}_K \\setminus \\{0\\}$）をとる。もし$\\beta/\\gamma = \\beta'/\\gamma'$なら$\\beta\\gamma' = \\beta'\\gamma$ゆえ、<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)の素イデアル分解の一意性より$v_{\\mathfrak{p}}(\\beta\\mathcal{O}_K) - v_{\\mathfrak{p}}(\\gamma\\mathcal{O}_K)$は表示に依らない。<!--ref:prime-ideal-factorization#thm-53-2|同章 定理 {n}.2-->[同章 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1), (2)と$\\mathrm{N}_{K/\\mathbb{Q}}$の乗法性から

$$
\\begin{aligned}
\\prod_{\\mathfrak{p}} \\mathrm{N}(\\mathfrak{p})^{v_{\\mathfrak{p}}(\\alpha)}
&= \\frac{\\prod_{\\mathfrak{p}} \\mathrm{N}(\\mathfrak{p})^{v_{\\mathfrak{p}}(\\beta\\mathcal{O}_K)}}{\\prod_{\\mathfrak{p}} \\mathrm{N}(\\mathfrak{p})^{v_{\\mathfrak{p}}(\\gamma\\mathcal{O}_K)}} \\\\
&= \\frac{\\mathrm{N}(\\beta\\mathcal{O}_K)}{\\mathrm{N}(\\gamma\\mathcal{O}_K)} \\\\
&= \\frac{\\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\beta)\\rvert}{\\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\gamma)\\rvert}
= \\bigl\\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)\\bigr\\rvert
\\end{aligned}
$$

を得る。

一方、$\\alpha$の$\\mathbb{Q}$上の最小多項式を$m_\\alpha(X) = X^d + \\cdots + c_0 \\in \\mathbb{Q}[X]$とおく（$r := [K : \\mathbb{Q}(\\alpha)] = s/d \\in \\mathbb{N}$）。$m_\\alpha(X)$は$\\mathbb{Q}$上既約で標数$0$だから分離的であり、したがって$\\mathbb{C}$上で相異なる$d$個の根$\\alpha_1, \\dots, \\alpha_d \\in \\mathbb{C}$をもち、$\\prod_{j=1}^d \\alpha_j = (-1)^d c_0$を満たす。

各埋め込み$\\mathbb{Q}(\\alpha) \\hookrightarrow \\mathbb{C}$（$\\alpha \\mapsto \\alpha_j$）が$K$全体へちょうど$r$通りに延長される理由を確認しよう。$\\dim_{\\mathbb{Q}(\\alpha)} K = r < \\infty$であるから、有限回の単拡大の塔$\\mathbb{Q}(\\alpha) = F_0 \\subsetneq F_1 \\subsetneq \\cdots \\subsetneq F_t = K$（$F_{i+1} = F_i(\\beta_{i+1})$、各段次数$d_i := [F_{i+1} : F_i]$、$\\prod_{i=0}^{t-1} d_i = r$）を作れる。各段の$\\beta_{i+1}$の$F_i$上の最小多項式$g_i(X) \\in F_i[X]$は標数$0$で既約ゆえ$g_i' \\ne 0$かつ$\\gcd(g_i, g_i') = 1$（分離的）であり、$F_i \\hookrightarrow \\mathbb{C}$の各埋め込みのもとで$\\mathbb{C}$内に相異なる$d_i$個の根をもつため、延長は各段でちょうど$d_i$通り、塔全体で$\\prod_{i=0}^{t-1} d_i = r$通りになる。したがって<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (1)より

$$
\\begin{aligned}
\\prod_{u=1}^s \\tau_u(\\alpha)
&= \\left(\\prod_{j=1}^d \\alpha_j\\right)^r \\\\
&= (-1)^s c_0^r
= \\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)
\\end{aligned}
$$

となる。非実複素埋め込みでは$\\lvert\\overline{\\tau_w(\\alpha)}\\rvert = \\lvert\\tau_w(\\alpha)\\rvert$ゆえ

$$
\\begin{aligned}
\\prod_{v=1}^{r_1}\\lvert\\tau_v(\\alpha)\\rvert \\prod_{w=1}^{r_2}\\lvert\\tau_{r_1 + w}(\\alpha)\\rvert^2
&= \\prod_{u=1}^s \\lvert\\tau_u(\\alpha)\\rvert \\\\
&= \\bigl\\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)\\bigr\\rvert
\\end{aligned}
$$

となり、先の有限素点側の式の**逆数**$\\prod_{\\mathfrak{p}} \\mathrm{N}(\\mathfrak{p})^{-v_{\\mathfrak{p}}(\\alpha)} = \\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)\\rvert^{-1}$と掛け合わせて第$1$の積公式を得る。

さらに各素数$\\ell \\in \\mathcal{P}$と$\\mathbb{Q}_\\ell$の代数閉包$\\overline{\\mathbb{Q}_\\ell}$についても、標数$0$の代数閉体への同じ単拡大の塔の議論から、$K \\hookrightarrow \\overline{\\mathbb{Q}_\\ell}$なる全$s$個の埋め込み$\\kappa_{\\ell, 1}, \\dots, \\kappa_{\\ell, s}$の積は$\\prod_{u=1}^s \\kappa_{\\ell, u}(\\alpha) = \\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) \\in \\mathbb{Q}^\\times$に等しい。<!--ref:cm-theta-behrend#def-66-2|第{n}章 定義 {n}.2-->[第66章 定義 66.2](./ch66-cm-theta-and-inert-divisibility.md#def-66-2)<!--/ref-->で$\\overline{\\mathbb{Q}_\\ell} \\subset \\mathbb{C}_\\ell$へ延長された$\\lvert\\ell\\rvert_\\ell = \\ell^{-1}$の正規化$\\ell$進絶対値$\\lvert\\cdot\\rvert_\\ell$は乗法的であり、$\\mathbb{Q}$上では通常の$\\lvert\\cdot\\rvert_\\ell$に一致するから、$\\prod_{u=1}^s \\lvert\\kappa_{\\ell, u}(\\alpha)\\rvert_\\ell = \\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)\\rvert_\\ell$を得る。ここで素イデアルごとの$\\lvert\\alpha\\rvert_{\\mathfrak{p}} = \\mathrm{N}(\\mathfrak{p})^{-v_{\\mathfrak{p}}(\\alpha)}$と各埋め込みの$\\lvert\\kappa_{\\ell, u}(\\alpha)\\rvert_\\ell$は個々の正規化が異なるが（たとえば$K = \\mathbb{Q}(i)$で不活性な$3$に対し$\\lvert 3\\rvert_{(3)} = \\frac{1}{9}$である一方、$2$本の埋め込みでは各々$\\lvert\\kappa_{3, u}(3)\\rvert_3 = \\frac{1}{3}$で$2$本の積が$\\frac{1}{9}$になる）、ノルム$q := \\mathrm{N}_{K/\\mathbb{Q}}(\\alpha) \\in \\mathbb{Q}^\\times$を経ることで素数$\\ell$上の積$\\prod_{\\mathfrak{p} \\mid \\ell} \\mathrm{N}(\\mathfrak{p})^{-v_{\\mathfrak{p}}(\\alpha)}$と$\\prod_{u=1}^s \\lvert\\kappa_{\\ell, u}(\\alpha)\\rvert_\\ell$はともに$\\lvert q\\rvert_\\ell$へ一致する。したがって$q = \\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)$に(1)を適用して

$$
\\begin{aligned}
&\\left(\\prod_{u=1}^s \\lvert\\tau_u(\\alpha)\\rvert\\right) \\prod_{\\ell \\in \\mathcal{P}}\\left(\\prod_{u=1}^s \\lvert\\kappa_{\\ell, u}(\\alpha)\\rvert_\\ell\\right) \\\\
&\\qquad = \\lvert q\\rvert_\\infty \\prod_{\\ell \\in \\mathcal{P}} \\lvert q\\rvert_\\ell \\\\
&\\qquad = 1
\\end{aligned}
$$

が従い、対数をとって$s$で割れば対数形の積公式も得る。$\\blacksquare$

ガウス数体$K = \\mathbb{Q}(i)$（$s = 2,\\ r_1 = 0,\\ r_2 = 1$）で手計算しよう。たとえば

$$
\\alpha := \\frac{(1 + i)^3(2 + i)^2}{3} \\in \\mathbb{Q}(i)^\\times
$$

を展開すると$(1 + i)^3 = -2 + 2i$、$(2 + i)^2 = 3 + 4i$より$\\alpha = \\frac{-14 - 2i}{3}$となる。$\\mathbb{Q}(i)$は無限素点が$1$個の複素対なので、通常絶対値そのものではなく**二乗**したノルム$\\lvert\\alpha\\rvert^2 = \\frac{(-14)^2 + (-2)^2}{9} = \\frac{200}{9}$をとる。

一方、有限素点側は<!--ref:prime-splitting-quadratic#sec-54-1|第{n}章 §{n}.1-->[第54章 §54.1](./ch54-prime-splitting-and-quadratic-laws.md#sec-54-1)<!--/ref-->および<!--ref:prime-splitting-quadratic#def-54-1|§{n}.2 定義 {n}.1-->[§54.2 定義 54.1](./ch54-prime-splitting-and-quadratic-laws.md#def-54-1)<!--/ref-->で確かめた$3$通りの分解と照らし合わせて計算できる。素数$2$は$\\mathfrak{p}_2 = (1 + i)$（$\\mathrm{N}(\\mathfrak{p}_2) = 2$）へ分岐するため$v_{\\mathfrak{p}_2}(\\alpha) = 3$で$\\lvert\\alpha\\rvert_{\\mathfrak{p}_2} = 2^{-3} = \\frac{1}{8}$となる。

素数$3$は$\\mathfrak{p}_3 = (3)$として不活性のまま残り、剰余次数$2$から絶対ノルム$\\mathrm{N}(\\mathfrak{p}_3) = 3^2 = 9$をもつため、$v_{\\mathfrak{p}_3}(\\alpha) = -1$より$\\lvert\\alpha\\rvert_{\\mathfrak{p}_3} = 9^1 = 9$となる。素数$5$は$\\mathfrak{p}_5 = (2 + i)$と$\\overline{\\mathfrak{p}}_5 = (2 - i)$（各ノルム$5$）に分解し、$v_{\\mathfrak{p}_5}(\\alpha) = 2,\\ v_{\\overline{\\mathfrak{p}}_5}(\\alpha) = 0$から$\\lvert\\alpha\\rvert_{\\mathfrak{p}_5} = 5^{-2} = \\frac{1}{25}$、$\\lvert\\alpha\\rvert_{\\overline{\\mathfrak{p}}_5} = 1$である。

すべてを掛け合わせると

$$
\\lvert\\alpha\\rvert^2 \\cdot \\lvert\\alpha\\rvert_{\\mathfrak{p}_2} \\cdot \\lvert\\alpha\\rvert_{\\mathfrak{p}_3} \\cdot \\lvert\\alpha\\rvert_{\\mathfrak{p}_5}
= \\frac{200}{9} \\cdot \\frac{1}{8} \\cdot 9 \\cdot \\frac{1}{25} = 1
$$

となり、分岐・不活性・分解のすべてが調和して積公式が釣り合う（非単項イデアルを含む$\\mathbb{Q}(\\sqrt{-5})$での手計算は<!--ex:height-product-formula#exr-78-2|問題 {n}.2-->[問題 78.2](../exercises/ex78.md#exr-78-2)<!--/ex-->で確かめる）。

---

<a id="sec-78-3"></a>
## §78.3 族の対数高さと結合不等式

::: prereq
### 代数体の最小多項式とノルム | <!--ref:number-fields#def-52-1|第{n}章 定義 {n}.1-->[第52章 定義 52.1](./ch52-number-fields-and-inert-primes.md#def-52-1)<!--/ref-->・<!--ref:number-fields#def-52-2|定義 {n}.2-->[定義 52.2](./ch52-number-fields-and-inert-primes.md#def-52-2)<!--/ref-->
代数体$K$の元の最小多項式、拡大次数$[K : \\mathbb{Q}]$、およびノルム$\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)$。

### $p$進整数環と$\\overline{\\mathbb{Q}_\\ell}$上の$\\ell$進絶対値 | <!--ref:hermitian-lattices#def-62-3|第{n}章 定義 {n}.3-->[第62章 定義 62.3](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-3)<!--/ref-->・<!--ref:cm-theta-behrend#def-66-2|第{n}章 定義 {n}.2-->[第66章 定義 66.2](./ch66-cm-theta-and-inert-divisibility.md#def-66-2)<!--/ref-->
$\\ell$進整数環$\\mathbb{Z}_\\ell$の定義、分数体$\\mathbb{Q}_\\ell$、および$\\overline{\\mathbb{Q}_\\ell}$上の正規化$\\ell$進絶対値$\\lvert\\cdot\\rvert_\\ell$。

### 有理数体と代数体の積公式 | <!--ref:height-product-formula#lem-78-1|§{n}.2 補題 {n}.1-->[§78.2 補題 78.1](#lem-78-1)<!--/ref-->
有理数体$\\mathbb{Q}$の積公式$\\log\\lvert q\\rvert_\\infty + \\sum_{\\ell \\in \\mathcal{P}}\\log\\lvert q\\rvert_\\ell = 0$と代数体$K$の積公式。
:::

### 超越基底と同型の延長

式\`(78.1)\`自体はグラム行列式の等式であり、右辺の比$Z(1)/Z(\\xi)$に<!--ref:chain-determinant-hecke-ratios#sec-77-3|第{n}章 §{n}.3-->[第77章 §77.3](./ch77-comparison-lifts-and-hecke-ratios.md#sec-77-3)<!--/ref-->の式\`(77.4)\`を代入して初めて部分ヘッケ$L$値の比が入る。それらの因子は選ぶ許容捻り$\\xi$ごとに異なる体に属し得るうえ、途中には周期など超越的な数も混ざり得るため、各因子へ個別に積公式を適用するのではない。特定の数体$K$を先に固定する代わりに、体自己同型$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$と体同型$\\iota\\colon \\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$を用いて複素数族のまま全共役と全有限素点の評価を束ね、最後に定数側の証人へ一度だけ積公式を適用する枠組みを作る。

補題 78.1 (2)の代数体$K \\subset \\mathbb{C}$の各埋め込みを$\\operatorname{Aut}(\\mathbb{C})$や体同型$\\iota\\colon \\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$へ延長するため、**ジェームズ・ミルン**（James S. Milne）の講義録 *Fields and Galois Theory*（[\`[MilneFT22]\`](../references/bibliography.md#bib-milneft22)）から Theorem 9.13（p. 116、超越基底の存在）および代数拡大・代数閉包上の延長を与える Theorem 6.6（p. 90、代数閉包への同型の延長）を証明せず用いる。すなわち超越基底の全単射で先に純超越拡大の部分を揃えたのち、代数閉包への代数拡大に対して Theorem 6.6 を適用する。

まず連続体仮説を用いずに超越基底の濃度を定める。任意の無限体$F$上の非零多項式$f \\in F[X] \\setminus \\{0\\}$は係数の有限列で定まるため全体の濃度は$\\sum_{d=0}^\\infty \\lvert F\\rvert^{d+1} = \\aleph_0 \\cdot \\lvert F\\rvert = \\lvert F\\rvert$であり、各多項式の根は有限個かつ$F \\subseteq \\overline{F}$ゆえ$\\lvert\\overline{F}\\rvert = \\lvert F\\rvert$となる。

<!--ref:hermitian-lattices#def-62-3|第{n}章 定義 {n}.3-->[第62章 定義 62.3](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-3)<!--/ref-->の$\\mathbb{Z}_\\ell$の元$(x_m)_{m=1}^\\infty$は$\\ell$進数字列$(d_0, d_1, \\dots) \\in \\{0, \\dots, \\ell - 1\\}^{\\mathbb{Z}_{\\ge 0}}$（$x_m \\equiv \\sum_{j=0}^{m-1} d_j \\ell^j \\pmod{\\ell^m}$）と$1$対$1$に対応するため$\\lvert\\mathbb{Z}_\\ell\\rvert = \\ell^{\\aleph_0} = 2^{\\aleph_0}$であり、$\\mathbb{Q}_\\ell = \\bigcup_{k=0}^\\infty \\ell^{-k}\\mathbb{Z}_\\ell$と$F = \\mathbb{Q}_\\ell$から$\\lvert\\overline{\\mathbb{Q}_\\ell}\\rvert = \\lvert\\mathbb{Q}_\\ell\\rvert = 2^{\\aleph_0} = \\lvert\\mathbb{C}\\rvert$を得る。

また可算体$K_0$（$\\lvert K_0\\rvert = \\aleph_0$）上の純超越拡大$K_0(B)$の各元は$B$の変数と$K_0$の係数の有限列で表され、かつ$K_0, B \\subseteq K_0(B)$だから$\\lvert K_0(B)\\rvert = \\max(\\aleph_0, \\lvert B\\rvert)$であり、$F = K_0(B)$より$\\lvert\\overline{K_0(B)}\\rvert = \\max(\\aleph_0, \\lvert B\\rvert)$となる。$\\mathbb{C}$内の代数体$K$（有理数体$\\mathbb{Q}$の有限次拡大）と埋め込み$\\tau\\colon K \\hookrightarrow \\mathbb{C}$、$\\kappa\\colon K \\hookrightarrow \\overline{\\mathbb{Q}_\\ell}$の像はいずれも可算ゆえ、Theorem 9.13 で$\\mathbb{C}/K$の超越基底$B$と$\\mathbb{C}/\\tau(K)$（または$\\overline{\\mathbb{Q}_\\ell}/\\kappa(K)$）の超越基底$B'$をとれば、$2^{\\aleph_0} > \\aleph_0$から$\\lvert B\\rvert = \\lvert B'\\rvert = 2^{\\aleph_0}$が従う。

よって基底の全単射$B \\xrightarrow{\\sim} B'$と$\\tau$（または$\\kappa$）が定める純超越拡大間の同型$K(B) \\xrightarrow{\\sim} \\tau(K)(B')$（または$\\kappa(K)(B')$）を Theorem 6.6 によって代数閉包間へ延長すれば、$\\sigma|_K = \\tau$なる$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$（または$\\iota|_K = \\kappa$なる体同型$\\iota\\colon \\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$）が得られる（とくに$K = \\mathbb{Q}$から体同型$\\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$も得られる）。

### 族の対数高さ上界と演算規則

この同型延長と積公式を複素数族へ載せた尺度を定める前に、なぜそこに**添字に依らない共通の乗数$H \\in \\mathbb{C}^\\times$**を許すのかを確かめよう。もし$H = 1$に固定して$\\lvert\\iota(Y_\\iota)\\rvert_\\ell \\le \\ell^{h_\\ell}$（$h_\\ell \\ge 0$）だけを測ると、たとえば定数族$Y_\\iota = 2$はすべての素数で$\\lvert 2\\rvert_\\ell \\le 1$ゆえ最良でも$h_\\ell = 0$にとどまり、$2$進で$\\frac{1}{2}$に縮む分の利得$-\\log 2$を取り込めない。また各$N_\\iota$が代数的整数である族$Y_\\iota = N_\\iota / D_0$に添字に依らない正整数の共通分母$D_0 \\in \\mathbb{N}$があるとき、$D_0$の素因数が複数の$\\ell$にわたっていても$H = D_0$を掛ければ一括して分母を払える。より一般に共通の$H \\in \\mathbb{C}^\\times$（$Y_\\iota = 2$なら$H = \\frac{1}{2}$、正整数の共通分母なら$H = D_0$）を掛けて$\\ell$進側を抑え、同時に一般の$H$に不可欠な全共役の一様有界性$\\lvert\\sigma(H)\\rvert \\le \\exp(\\alpha)$を支払えば、両者を統一的に扱える。

この発想を定式化したのが、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.HeightLe\`にあたる次の定義である。以下、添字集合$\\mathcal{I}$は素数$\\ell \\in \\mathcal{P}$と体同型$\\iota\\colon \\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$の組$(\\ell, \\iota)$全体とし、素数を明示しない添字では組$(\\ell, \\iota) \\in \\mathcal{I}$を単に$\\iota \\in \\mathcal{I}$と略記する。

<a id="def-78-1"></a>
> **定義 78.1（族の対数高さ上界 $\\mathrm{HeightLe}$）**
> 各$\\iota = (\\ell, \\iota_{\\mathrm{iso}}) \\in \\mathcal{I}$に対して複素数$Y_\\iota \\in \\mathbb{C}$を対応させる族$Y = (Y_\\iota)_{\\iota \\in \\mathcal{I}}$と実数$c \\in \\mathbb{R}$に対し、**$Y$が対数高さ上界$c$を満たす**（記法：$\\mathrm{HeightLe}(c, Y)$）とは、族$Y$全体には依存してよいが添字$(\\ell, \\iota_{\\mathrm{iso}}) \\in \\mathcal{I}$ごとには取り替えられない共通の$H \\in \\mathbb{C}^\\times$、実数$\\alpha \\in \\mathbb{R}$、および各素数$\\ell \\in \\mathcal{P}$に対する非負実数$h_\\ell \\ge 0$（有限個を除くすべてで$0$であるという仮定は置かない）が存在して、次の$3$条件を満たすことをいう。
>
> 1. すべての体自己同型$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に対して$\\lvert\\sigma(H)\\rvert \\le \\exp(\\alpha)$。
> 2. すべての組$(\\ell, \\iota) \\in \\mathcal{I}$に対して$\\lvert\\iota(H Y_\\iota)\\rvert_\\ell \\le \\ell^{h_\\ell}$。
> 3. 素数の任意の有限部分集合$T \\subset \\mathcal{P}$に対して$\\alpha + \\sum_{\\ell \\in T} h_\\ell \\log \\ell \\le c$。

定数族の対照的な$2$例で感覚を確かめよう。定数族$z = 2$に対して$H := \\frac{1}{2} \\in \\mathbb{C}^\\times$、$\\alpha := -\\log 2$、$h_\\ell := 0$と選ぶと、全$\\sigma$で$\\lvert\\sigma(1/2)\\rvert = \\frac{1}{2} = \\exp(-\\log 2)$、全$(\\ell, \\iota)$で$\\lvert\\iota(\\frac{1}{2}\\cdot 2)\\rvert_\\ell = 1 = \\ell^0$となるため、$\\mathrm{HeightLe}(-\\log 2, 2)$が成り立つ。

一方、定数族$z = \\frac{1}{2}$に対しては$H := 2$、$\\alpha := \\log 2$、$h_\\ell := 0$（あるいは$H := 1,\\ \\alpha := 0,\\ h_2 := 1,\\ h_\\ell := 0\\ (\\ell \\ne 2)$）ととれば$\\mathrm{HeightLe}(\\log 2, 1/2)$を満たす。後述の<!--ref:height-product-formula#thm-78-1|定理 {n}.1-->[定理 78.1](#thm-78-1)<!--/ref--> (2)で確かめる通り（全$\\sigma$で$\\lvert\\sigma(2)\\rvert = 2$、$\\lvert\\sigma(1/2)\\rvert = 1/2$）、$-\\log 2$と$+\\log 2$はそれぞれ$2$と$1/2$に対する最小の上界である。このように通常のヴェイユ高さが等しい$2$と$1/2$であっても、$\\mathrm{HeightLe}$の最小上界は逆符号になり、通常のヴェイユの高さとは異なる片側の尺度<!--mn:mn-78-2-->を与える。

::: margin mn-78-2 | ヴェイユの高さとの違い | 通常のヴェイユの高さとは異なる片側の尺度
通常のヴェイユ高さは各素点で$\\max(1, \\lvert\\cdot\\rvert_v)$の対数を和して常に非負になりますが、本節の尺度では$H$の無限素点側の縮小によって$\\alpha < 0$や$c < 0$も自然に現れ、たとえば$z = 2$では最小上界が$-\\log 2$、$z = 1/2$では$+\\log 2$になります。
:::

後に何度も使う基本の演算規則をまとめて証明しておこう。

<a id="lem-78-2"></a>
> **補題 78.2（$\\mathrm{HeightLe}$の基本演算規則）**
> 1. **単調性**：$\\mathrm{HeightLe}(c, Y)$かつ$c \\le c'$ならば$\\mathrm{HeightLe}(c', Y)$。
> 2. **対数込み局所上界からの移行**：$H \\in \\mathbb{C}^\\times$、$\\alpha \\in \\mathbb{R}$、および実数列$(e_\\ell)_{\\ell \\in \\mathcal{P}} \\subset \\mathbb{R}$（負の項を含んでよい）が存在し、全$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$で$\\lvert\\sigma(H)\\rvert \\le \\exp(\\alpha)$、全$(\\ell, \\iota) \\in \\mathcal{I}$で$\\lvert\\iota(H Y_\\iota)\\rvert_\\ell \\le \\exp(e_\\ell)$、かつ全有限集合$T \\subset \\mathcal{P}$で$\\alpha + \\sum_{\\ell \\in T} e_\\ell \\le c$ならば、$\\mathrm{HeightLe}(c, Y)$が成り立つ。
> 3. **積と非負整数冪**：$\\mathrm{HeightLe}(c_1, Y)$かつ$\\mathrm{HeightLe}(c_2, Z)$ならば点ごとの積について$\\mathrm{HeightLe}(c_1 + c_2, YZ)$が成り立つ。とくに任意の$k \\in \\mathbb{Z}_{\\ge 0}$に対し$\\mathrm{HeightLe}(c, Y) \\implies \\mathrm{HeightLe}(kc, Y^k)$である。
> 4. **一様有界な非零元の逆数**：$z \\in \\mathbb{C}^\\times$と$A \\in \\mathbb{R}$について、全$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$で$\\lvert\\sigma(z)\\rvert \\le \\exp(A)$が成り立つならば、定数族$1/z$は$\\mathrm{HeightLe}(A, 1/z)$を満たす。
> 5. **$\\ell$と互いに素な正整数の有理数冪**：各$(\\ell, \\iota) \\in \\mathcal{I}$に$\\ell \\nmid q_\\iota$なる正整数$q_\\iota \\in \\mathbb{N}$、有理数$r_\\iota = a_\\iota/b_\\iota \\in \\mathbb{Q}$（$a_\\iota \\in \\mathbb{Z},\\ b_\\iota \\in \\mathbb{N}$）、および位数$L_\\iota \\in \\mathbb{N}$の$1$の冪根$\\zeta_\\iota \\in \\mathbb{C}^\\times$（$\\zeta_\\iota^{L_\\iota} = 1$；冪根因子が無いときは$\\zeta_\\iota = 1,\\ L_\\iota = 1$）が与えられ、正の実数冪$q_\\iota^{r_\\iota} > 0$を用いて$Y_\\iota = \\zeta_\\iota q_\\iota^{r_\\iota}$と表されるとき、$\\mathrm{HeightLe}(0, Y)$が成り立つ。

**証明.** **(1)** 定義 78.1 (3)の右辺$c$を$c'$に取り替えるだけで明らかである。

**(2)** 各素数$\\ell \\in \\mathcal{P}$に対し$h_\\ell := \\frac{\\max(e_\\ell, 0)}{\\log \\ell} \\ge 0$とおく（$\\log\\ell > 0$）。任意の$(\\ell, \\iota) \\in \\mathcal{I}$で$e_\\ell \\le \\max(e_\\ell, 0) = h_\\ell \\log\\ell$ゆえ$\\lvert\\iota(H Y_\\iota)\\rvert_\\ell \\le \\exp(e_\\ell) \\le \\ell^{h_\\ell}$である。また任意の有限集合$T \\subset \\mathcal{P}$に対し$T_+ := \\{\\ell \\in T : e_\\ell > 0\\} \\subseteq T$も有限集合であるから、仮定を$T_+$に適用して

$$
\\alpha + \\sum_{\\ell \\in T} h_\\ell \\log \\ell
= \\alpha + \\sum_{\\ell \\in T_+} e_\\ell
\\le c
$$

を得る。

**(3)** $(H_1, \\alpha_1, (h_{1, \\ell}))$と$(H_2, \\alpha_2, (h_{2, \\ell}))$をそれぞれの証人とすると、$H := H_1 H_2 \\in \\mathbb{C}^\\times$、$\\alpha := \\alpha_1 + \\alpha_2$、$h_\\ell := h_{1, \\ell} + h_{2, \\ell} \\ge 0$について$\\lvert\\sigma(H)\\rvert = \\lvert\\sigma(H_1)\\rvert\\lvert\\sigma(H_2)\\rvert \\le \\exp(\\alpha_1 + \\alpha_2)$、$\\lvert\\iota(H Y_\\iota Z_\\iota)\\rvert_\\ell \\le \\ell^{h_{1, \\ell} + h_{2, \\ell}}$、さらに任意の有限$T \\subset \\mathcal{P}$で

$$
\\begin{aligned}
\\alpha + \\sum_{\\ell \\in T} h_\\ell \\log \\ell
&= \\left(\\alpha_1 + \\sum_{\\ell \\in T} h_{1, \\ell}\\log\\ell\\right) + \\left(\\alpha_2 + \\sum_{\\ell \\in T} h_{2, \\ell}\\log\\ell\\right) \\\\
&\\le c_1 + c_2
\\end{aligned}
$$

となる。$k = 0$のときは$H = 1, \\alpha = 0, h_\\ell = 0$が$\\mathrm{HeightLe}(0, 1)$を与え、$k \\ge 1$は積を$k$回繰り返して従う。

**(4)** $H := z \\in \\mathbb{C}^\\times$、$\\alpha := A$、$h_\\ell := 0$とおく。すべての$\\sigma$で$\\lvert\\sigma(H)\\rvert = \\lvert\\sigma(z)\\rvert \\le \\exp(A)$、すべての$(\\ell, \\iota)$で$\\lvert\\iota(H \\cdot z^{-1})\\rvert_\\ell = \\lvert 1\\rvert_\\ell = 1 = \\ell^0$、すべての有限$T$で$A + \\sum_{\\ell \\in T} 0 = A$となる。

**(5)** $H := 1,\\ \\alpha := 0,\\ h_\\ell := 0$とおく。$\\lvert\\sigma(1)\\rvert = 1 = \\exp(0)$が成り立つ。固定した$(\\ell, \\iota) \\in \\mathcal{I}$に対して$a := a_\\iota \\in \\mathbb{Z},\\ b := b_\\iota \\in \\mathbb{N},\\ L := L_\\iota \\in \\mathbb{N}$とおくと、$\\zeta_\\iota^{bL} = 1$かつ$(q_\\iota^{a/b})^{bL} = q_\\iota^{aL}$ゆえ直接

$$
Y_\\iota^{bL} = \\zeta_\\iota^{bL}(q_\\iota^{a/b})^{bL} = q_\\iota^{aL}
$$

が成立する。$\\ell \\nmid q_\\iota$より$\\lvert\\iota(q_\\iota)\\rvert_\\ell = 1$であるから$\\lvert\\iota(Y_\\iota)\\rvert_\\ell^{bL} = \\lvert\\iota(q_\\iota)\\rvert_\\ell^{aL} = 1$となり、$bL \\ge 1$と非負性から$\\lvert\\iota(Y_\\iota)\\rvert_\\ell = 1 = \\ell^0$を得る。$\\blacksquare$

### 定数族$1$の高さ非負性と結合不等式

<!--ref:height-product-formula#def-78-1|定義 {n}.1-->[定義 78.1](#def-78-1)<!--/ref-->で場所$(\\ell, \\iota)$ごとには取り替えられない$1$つの共通乗数$H \\in \\mathbb{C}^\\times$を選んだことで、定数族$2$と$\\frac{1}{2}$では最小の上界が$-\\log 2$と$+\\log 2$に反転していた。一般の非零定数$z \\in \\mathbb{C}^\\times$ではこの考え方を不等式に生かす。定数族$z$の高さ上界を$c$とし、全共役上界$\\lvert\\sigma(z)\\rvert \\le \\exp(A)$から<!--ref:height-product-formula#lem-78-2|補題 {n}.2-->[補題 78.2](#lem-78-2)<!--/ref--> (4)で定数族$1/z$の高さ上界$A$を得て、同(3)により両者の積である定数族$1 = z \\cdot (1/z)$の高さ上界$A + c$を作り、定数族$1$の高さ非負性から$0 \\le A + c$へ進めばよい。

その際、<!--ref:height-product-formula#lem-78-1|補題 {n}.1-->[補題 78.1](#lem-78-1)<!--/ref-->の積公式を適用する相手は$1$そのものではなく、定数族$1$に対する証人$H \\in \\mathbb{C}^\\times$（正確には$H$が全自己同型での有界性から$\\mathbb{Q}$上代数的であると示したうえでとる有理ノルム$q = \\mathrm{N}_{\\mathbb{Q}(H)/\\mathbb{Q}}(H) \\in \\mathbb{Q}^\\times$）である。この見通しに沿って、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（\`New/Reduction/Lattices/Heights.lean\`）の\`New.HeightLe.nonneg_of_one\`および\`New.HeightLe.neg_le_of_norm_map_le\`にあたる主定理を示そう。

<a id="thm-78-1"></a>
> **定理 78.1（定数族$1$の高さ非負性と非零定数族の結合不等式）**
> 1. 実数$c \\in \\mathbb{R}$に対し、定数族$1$が$\\mathrm{HeightLe}(c, 1)$を満たすならば$0 \\le c$である。
> 2. 非零複素数$z \\in \\mathbb{C}^\\times$および実数$c, A \\in \\mathbb{R}$に対し、定数族$z$が$\\mathrm{HeightLe}(c, z)$を満たし、かつすべての体自己同型$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$について$\\lvert\\sigma(z)\\rvert \\le \\exp(A)$が成り立つならば、
>
>    $$
>    0 \\le A + c
>    \\tag{78.2}
>    $$
>
>    が成立する。

**証明.** **(1)** $\\mathrm{HeightLe}(c, 1)$の証人$(H, \\alpha, (h_\\ell))$をとる。証明は$2$段階に分かれる。まず第$1$の関門として、証人$H \\in \\mathbb{C}^\\times$は勝手な複素数であっても、全自己同型での一様有界性から実は$\\mathbb{Q}$上代数的でなければならないことを突き止める。

背理法により$H$が$\\mathbb{Q}$上超越的であると仮定する。Theorem 9.13 を拡大$\\mathbb{C}/\\mathbb{Q}(H)$に適用して超越基底$B_0$を選べば、$B := \\{H\\} \\sqcup B_0$は$\\mathbb{C}/\\mathbb{Q}$の超越基底になる。正整数$N \\in \\mathbb{N}$を$N > \\lvert H\\rvert + \\exp(\\alpha)$を満たすようにとると、$H + N$は$\\mathbb{Q}(B_0)$上超越的で$\\mathbb{Q}(H, B_0) = \\mathbb{Q}(H + N, B_0)$が成り立つ。

したがって$H \\mapsto H + N$とし$B_0$の各元を固定する$\\mathbb{Q}(B)$の自己同型は、Theorem 6.6 により$\\sigma(H) = H + N$を満たす$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に延長される。しかし

$$
\\lvert\\sigma(H)\\rvert = \\lvert H + N\\rvert \\ge N - \\lvert H\\rvert > \\exp(\\alpha)
$$

となり定義 78.1 (1)に矛盾するから、$H$は$\\mathbb{Q}$上代数的である（なお同資料\`Lib/General/NumberTheory/PadicLimitsValuation.lean\` L50–64 の\`New.isAlgebraic_of_norm_complexToCp_le\`は、固定した素数側で可算集合$\\overline{\\mathbb{Q}}$の補集合の稠密性から上界を超える超越元へ送る体同型を構成して示し、素数$2$で適用している）。

$H$が$\\mathbb{Q}$上代数的と確定したことで第$2$段階へ進める。体$K := \\mathbb{Q}(H) \\subset \\mathbb{C}$は拡大次数$s := [K : \\mathbb{Q}] \\ge 1$の代数体になるため、その全埋め込みを$\\operatorname{Aut}(\\mathbb{C})$および$\\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$へ延長すれば、有理ノルム$q := \\mathrm{N}_{K/\\mathbb{Q}}(H) \\in \\mathbb{Q}^\\times$に対する積公式へ帰着できる。補題 78.1 (2)で用いた$K$の$s$個の複素埋め込み$\\tau_1, \\dots, \\tau_s\\colon K \\hookrightarrow \\mathbb{C}$および各素数$\\ell \\in \\mathcal{P}$上の$s$個の埋め込み$\\kappa_{\\ell, 1}, \\dots, \\kappa_{\\ell, s}\\colon K \\hookrightarrow \\overline{\\mathbb{Q}_\\ell}$を考える。

前項の同型延長により$\\sigma_u|_K = \\tau_u$なる$\\sigma_u \\in \\operatorname{Aut}(\\mathbb{C})$と$\\iota_{\\ell, u}|_K = \\kappa_{\\ell, u}$なる体同型$\\iota_{\\ell, u}\\colon \\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$がとれるから、$\\lvert\\tau_u(H)\\rvert = \\lvert\\sigma_u(H)\\rvert \\le \\exp(\\alpha)$および$\\lvert\\kappa_{\\ell, u}(H)\\rvert_\\ell = \\lvert\\iota_{\\ell, u}(H)\\rvert_\\ell \\le \\ell^{h_\\ell}$が成り立ち、$u = 1, \\dots, s$について掛け合わせれば

$$
\\begin{aligned}
\\lvert q\\rvert_\\infty &= \\prod_{u=1}^s \\lvert\\tau_u(H)\\rvert \\le \\exp(s\\alpha), \\\\
\\lvert q\\rvert_\\ell &= \\prod_{u=1}^s \\lvert\\kappa_{\\ell, u}(H)\\rvert_\\ell \\le \\ell^{s h_\\ell}
\\end{aligned}
$$

すなわち$\\log\\lvert q\\rvert_\\infty \\le s\\alpha$および$\\log\\lvert q\\rvert_\\ell \\le s h_\\ell \\log \\ell$を得る。

いま$q \\in \\mathbb{Q}^\\times$の素因数からなる有限集合$T_q := \\{\\ell \\in \\mathcal{P} : v_\\ell(q) \\ne 0\\}$をとれば、$T_q$の外で$\\log\\lvert q\\rvert_\\ell = 0$である。補題 78.1 (1)の有理数の積公式と定義 78.1 (3)を適用すると

$$
\\begin{aligned}
0 &= \\log\\lvert q\\rvert_\\infty + \\sum_{\\ell \\in T_q} \\log\\lvert q\\rvert_\\ell \\\\
&\\le s\\alpha + \\sum_{\\ell \\in T_q} s h_\\ell \\log \\ell \\\\
&= s\\left(\\alpha + \\sum_{\\ell \\in T_q} h_\\ell \\log \\ell\\right)
\\le s c
\\end{aligned}
$$

となる。$s \\ge 1$で割って$0 \\le c$を得る。

**(2)** 補題 78.2 (4)により定数族$1/z$は$\\mathrm{HeightLe}(A, 1/z)$を満たす。これと仮定$\\mathrm{HeightLe}(c, z)$に補題 78.2 (3)を適用すれば定数族$1 = z \\cdot (1/z)$が$\\mathrm{HeightLe}(A + c, 1)$を満たすことが従い、(1)より$0 \\le A + c$を得る。$\\blacksquare$

式\`(78.2)\`で全$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$にわたる一様上界$\\lvert\\sigma(z)\\rvert \\le \\exp(A)$を課す理由を、$z_n := (1 - \\sqrt{2})^n$（$n \\ge 1$）で確かめよう。モニック多項式$X^d + \\sum_{j=0}^{d-1} c_j X^j \\in \\mathbb{Z}[X]$（$d \\ge 1$）の根$z$は、もし$x := \\iota(z)$が$\\lvert x\\rvert_\\ell > 1$なら超距離の三角不等式より$\\lvert\\sum_{j=0}^{d-1} c_j x^j\\rvert_\\ell \\le \\lvert x\\rvert_\\ell^{d-1} < \\lvert x^d\\rvert_\\ell$となって$x^d + \\sum_{j=0}^{d-1} c_j x^j = 0$に矛盾するため、全$(\\ell, \\iota) \\in \\mathcal{I}$で$\\lvert\\iota(z)\\rvert_\\ell \\le 1$を満たす。

とくに$X^2 - 2X - 1 = 0$の根の冪$z_n$も$\\lvert\\iota(z_n)\\rvert_\\ell = \\lvert\\iota(1 - \\sqrt{2})\\rvert_\\ell^n \\le 1$ゆえ、$(H, \\alpha, h_\\ell) = (1, 0, 0)$で$\\mathrm{HeightLe}(0, z_n)$が成り立つ。恒等埋め込みの$\\lvert z_n\\rvert = (\\sqrt{2} - 1)^n$だけで$A_n = n\\log(\\sqrt{2} - 1) < 0$とおけば$A_n + 0 < 0$となり式\`(78.2)\`に反するが、$\\sqrt{2} \\mapsto -\\sqrt{2}$を延長した$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$では$\\lvert\\sigma(z_n)\\rvert = (1 + \\sqrt{2})^n > 1$となるため、全$\\sigma$一様な上界は$A_n \\ge n\\log(1 + \\sqrt{2}) > 0$となって式\`(78.2)\`と整合する。

### $2$次元小模型での下界への反転

最後に<!--ref:height-product-formula#sec-78-1|§{n}.1-->[§78.1](#sec-78-1)<!--/ref-->の$2$次元小模型へ戻り、式\`(78.2)\`の結合不等式$0 \\le A + c$を実際に動かしてみよう。まず無限素点側の全共役上界$A$を決める。$y_1 = (1/2, 0)^{\\mathsf{T}},\\ z_1 = (1, 1)^{\\mathsf{T}}$が組む基底$w = (y_1, z_1)$の無捻りグラム行列式は有理定数$G(1) = \\frac{1}{4} \\in \\mathbb{Q}^\\times$であり、すべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$で$\\lvert\\sigma(G(1))\\rvert = G(1) = \\frac{1}{4}$を満たす。$G(1)$の値を直接使えば$A = \\log G(1) = -\\log 4$ととれる一方、この模型では値が分かっている$\\lVert \\Theta_1 y_1\\rVert^2$について本番と同様に上界だけを使うこととし、補充列の$\\lVert \\Theta_1 z_1\\rVert^2 = 2$との積で抑えるアダマール上界$\\lvert\\sigma(G(1))\\rvert = G(1) \\le \\lVert \\Theta_1 y_1\\rVert^2 \\lVert \\Theta_1 z_1\\rVert^2 = 2\\lVert \\Theta_1 y_1\\rVert^2$のみを用いる場合は、非直交の分だけ一段弱い$A = \\log\\lVert \\Theta_1 y_1\\rVert^2 + \\log 2$を一様上界の入力にとる。

次に有限素点側では、場所ごとの整性から対数高さ上界$c$を求める。$\\ell \\ne 3$に$\\xi_\\iota = \\xi$（$\\gamma(\\xi) = 3,\\ Z(1)/Z(\\xi) = 9$）、$\\ell = 3$に$\\xi_\\iota = 1$（$\\gamma(1) = 1$）をあてて式\`(78.1)\`を$G(1) = \\bigl(\\lvert\\gamma(\\xi_\\iota)\\rvert^2 G(\\xi_\\iota)\\bigr)\\,\\lvert\\gamma(\\xi_\\iota)\\rvert^{-2}\\,\\frac{Z(1)}{Z(\\xi_\\iota)}$と読むと、$\\ell \\ne 3$では$\\frac{1}{9}\\cdot 9 = 1$が打ち消し合い、$\\lvert\\gamma(\\xi)\\rvert^2 G(\\xi) = \\frac{1}{4}$の分母$2^2$だけが$\\ell = 2$に残って$h_2 = 2$（$\\ell \\ne 2, 3$では$h_\\ell = 0$）となる。$\\ell = 3$では$\\xi_\\iota = 1$により$\\lvert\\iota(G(1))\\rvert_3 = \\lvert 1/4\\rvert_3 = 1$すなわち$h_3 = 0$となるため、$H = 1,\\ \\alpha = 0$で$\\mathrm{HeightLe}(2\\log 2, G(1))$が成り立ち、高さ上界の入力として$c = 2\\log 2$がとれる。

この$A$と$c = 2\\log 2$を<!--ref:height-product-formula#thm-78-1|定理 {n}.1-->[定理 78.1](#thm-78-1)<!--/ref--> (2)の$0 \\le A + c$へ代入する。$G(1)$を直接使った$A = -\\log 4$では$0 \\le -\\log 4 + 2\\log 2$と等号で釣り合う。一方、アダマール上界$A = \\log\\lVert \\Theta_1 y_1\\rVert^2 + \\log 2$を代入すると、$0 \\le (\\log\\lVert \\Theta_1 y_1\\rVert^2 + \\log 2) + 2\\log 2$が得られる。

ここから補充列の分を差し引いて$y_1$自身に対する評価を取り出そう。整化の寄与$c = 2\\log 2$により積公式から生じた下界$-2\\log 2$に対し、補充した列$z_1$の二乗ノルムの対数上界$\\log 2$を補充の損失としてさらに引くと、残したい列$y_1$について$\\log\\lVert \\Theta_1 y_1\\rVert^2 \\ge -3\\log 2$と上界が下界へ反転する。実際の手計算の値$\\log\\lVert \\Theta_1 y_1\\rVert^2 = -2\\log 2$と比べれば、非直交な補充の分だけ$\\log 2$緩むものの、保証した下界$-3\\log 2$を確かに上回っている。

ここで<!--ref:height-product-formula#thm-78-1|定理 {n}.1-->[定理 78.1](#thm-78-1)<!--/ref-->の$c$は$\\mathrm{HeightLe}$の対数高さ上界であり、<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->で$\\mathrm{CovolumeLe}(y, c)$に用いた余体積上界の$c$とは役割が異なる点に注意しよう。次章（<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->）では、この模型と同じく補充後の無捻りグラム行列式$z := G(1) > 0$を式\`(78.2)\`に代入し、無限素点側の全共役上界$A$には<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->の余体積上界（次章ではそちらを$c$と記す）と補充列のノルム上界を、$\\mathrm{HeightLe}$上界の側には式\`(78.1)\`を通じた同時整化費用・補充の分母・<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->のヘッケ$L$値比の評価を入れる。では、有理座標の$2$次元模型を離れた実際の標的空間でも、複素共役を伴う内積の整化、場所ごとの捻り$\\xi_\\iota$の選択、そして補充列の損失を抑えて、$c + 2\\delta$の算術的下界を取り出せるだろうか。これが次章の問いである。

---

<a id="sec-78-4"></a>
## §78.4 演習問題

---

<a id="col-78-01"></a>
::: info 章末余白コラム：積公式から体を捉え直す——アルティンとホワプルズの1945年論文
本章の<!--ref:height-product-formula#sec-78-2|§{n}.2-->[§78.2](#sec-78-2)<!--/ref-->では代数体$K$の素イデアル分解と複素埋め込みから補題 78.1の積公式を導き、<!--ref:height-product-formula#sec-78-3|§{n}.3-->[§78.3](#sec-78-3)<!--/ref-->（定理 78.1）で結合不等式を支える道具として積公式を用いた。続く<!--ref:arithmetic-lower-bound#sec-79-4|第{n}章 §{n}.4-->[第79章 §79.4](./ch79-rallis-inner-product-and-lower-bound.md#sec-79-4)<!--/ref-->（<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->）では、この結合不等式を用いてグラム行列式の算術的下界を導くことになる。実は第VI部で有理関数体$\\mathbb{F}_q(T)$のゼータ関数を調べ、続く第VII部で奇標数の有限体上の二重被覆曲線に対しヴェイユ予想の特別な場合（ハッセ＝ヴェイユ境界）を証明した際にも、よく似た釣り合いが背後にあった。

<!--ch:frobenius-function-field-->[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->（<!--ref:frobenius-function-field#prop-35-1|命題 {n}.1-->[命題 35.1](./ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->）で確かめた有理関数体$\\mathbb{F}_q(T)$の次数釣合い$\\nu_\\infty(R) + \\sum_{P \\in \\mathcal{I}_q}(\\deg P)\\,\\nu_P(R) = 0$は、非零多項式$P \\in \\mathbb{F}_q[T] \\setminus \\{0\\}$に対しても$\\nu_\\infty(P) = -\\deg P$となって成立する。<!--ch:hasse-derivatives..stepanov-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->のステパノフ法の証明自体は多項式の次数比較によって重複度の和を直接抑えたが、その有限側の重複度和の上界$\\le \\deg P = -\\nu_\\infty(P)$は、この積公式の視点から有限素点と無限遠点の次数の釣り合いとして読み直すことができる。

このように「代数体と有限体上の代数関数体」の双方で同じ積公式が成り立つという事実に対し、問いの向きを逆転させて公理的な特徴づけを与えたのが、エミール・アルティンと**ジョージ・ホワプルズ**（George Whaples）による1945年の共著論文 *"Axiomatic characterization of fields by the product formula for valuations"*（[\`[AW45]\`](../references/bibliography.md#bib-aw45)）である。

序と§1の準備に続いて彼らが公理として置いたのは、任意の体$k$上に互いに非同値な非自明付値を$1$つずつとった族$\\{\\lvert\\cdot\\rvert_{\\mathfrak{p}}\\}$において、各非零元$a \\in k^\\times$に対し有限個を除き$\\lvert a\\rvert_{\\mathfrak{p}} = 1$が成り立ち、積公式$\\prod_{\\mathfrak{p}} \\lvert a\\rvert_{\\mathfrak{p}} = 1$が成立するという条件（**Axiom 1**）である。ただし積公式単独では大域体が限定されず、同論文の一般の局所条件（Axiom 2）のもとでの**Theorem 3**では有理関数体の定数体は一般の体であり有限体に限られない。

これに対して同論文§5の**Axiom 2a**では、付値族の中に少なくとも$1$つ「完備化が実数体$\\mathbb{R}$または複素数体$\\mathbb{C}$となるアルキメデス付値、または剰余体が有限集合である離散付値」が存在するという局所条件が課される。Axiom 1とAxiom 2aを併せて課すことで初めて、体$k$が有理数体$\\mathbb{Q}$または有限体上の有理関数体$\\mathbb{F}_q(T)$の有限次拡大に限られることが特徴づけられる。

1924年の論文（[\`[Art1924]\`](../references/bibliography.md#bib-art1924)）では数体との類比から$2$次関数体のゼータ関数を切り開いたアルティンが、1945年の共著論文では逆に付値の積公式と局所条件から数体と有限体上の関数体を統一的に特徴づけたのである。
:::
`,e=`# 第<!--chnum:height-product-formula-->78<!--/chnum-->章 演習問題

<a id="exr-78-1"></a>
### 問題 78.1（計算・証明｜★★☆）
標準エルミート内積$\\langle u, v\\rangle := \\sum_{a=1}^3 \\overline{u_a}v_a$（第$1$変数共役線形・第$2$変数線形）をもつ複素ベクトル空間$\\mathbb{C}^3$において、有理部分空間$\\mathbb{Q}^3$の標準格子$\\mathbb{Z}^3$（体同型$\\iota\\colon \\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$に対しては付値環$\\mathcal{O}_\\iota := \\{z \\in \\mathbb{C} : \\lvert\\iota(z)\\rvert_\\ell \\le 1\\}$による$\\mathcal{O}_\\iota^3$）を基準にとる模型を考え、$2$つの線形写像を$\\Theta_1 := I_3$、$\\Theta_\\xi := \\operatorname{diag}(1, 1/5, 1/5)$（除外因子$q(\\xi) = 5$）と定める。独立な$2$本のベクトル$y_1 := (1/2, 1/2, 0)^{\\mathsf{T}}$、$y_2 := (0, 1/3, 0)^{\\mathsf{T}}$および補充ベクトル$z_1 := (1, 1, 1)^{\\mathsf{T}}$（$w := (y_1, y_2, z_1)$）について、次の各問に答えよ。

1. $Z(\\eta) := \\det(\\Theta_\\eta^*\\Theta_\\eta)$（$\\eta \\in \\{1, \\xi\\}$）に対して比$Z(1)/Z(\\xi)$を求め、部分系$y = (y_1, y_2)$のみでのグラム行列式の比$\\det\\operatorname{Gram}(\\Theta_1 y)/\\det\\operatorname{Gram}(\\Theta_\\xi y)$と比較せよ。さらに基底$w$全体でのグラム行列$\\operatorname{Gram}(\\Theta_1 w)$と$\\operatorname{Gram}(\\Theta_\\xi w)$の行列式$G(1), G(\\xi)$を手計算し、<!--ref:height-product-formula#prop-78-1|第{n}章 §{n}.1 命題 {n}.1-->[第78章 §78.1 命題 78.1](../chapters/ch78-basis-completion-and-product-formula.md#prop-78-1)<!--/ref-->の等式$G(1) = G(\\xi)\\frac{Z(1)}{Z(\\xi)}$を確かめよ。
2. 素数$\\ell \\ne 5$と同型$\\iota\\colon \\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$に対し、$2$本の行結合$f_i := u_{i1}\\Theta_\\eta y_1 + u_{i2}\\Theta_\\eta y_2$（$i = 1, 2$）が$\\eta \\in \\{1, \\xi\\}$の両方で$\\mathcal{O}_\\iota^3$に入るような行列$u \\in M_2(\\mathcal{O}_\\iota) \\cap \\mathrm{GL}_2(\\mathbb{C})$を考える。このような$u$のうち$\\lvert\\iota(\\det u)\\rvert_\\ell \\ge \\ell^{-e_\\ell}$を満たすものが存在するための最小の非負実数$e_\\ell \\ge 0$を、$\\ell = 2$、$\\ell = 3$、$\\ell \\ge 7$の各場合について決定せよ（上記の整化条件を満たす任意の$u$に対する$\\lvert\\iota(\\det u)\\rvert_\\ell$の上界と、下限を達成する$u_\\ell \\in M_2(\\mathbb{Z}) \\cap \\mathrm{GL}_2(\\mathbb{Q})$の構成の両方を示すこと）。さらに$\\gamma(\\xi) = 5$をとるとき、すべての$\\ell \\ne 5$で$\\bigl\\lvert\\iota(\\lvert\\gamma(\\xi)\\rvert^2 G(\\xi))\\bigr\\rvert_\\ell \\le \\ell^{2e_\\ell}$が成り立つことを確かめよ。

::: details ヒント
1. $2 \\times 2$と$3 \\times 3$のグラム行列式を計算し、$z_1 - 2y_1 = (0, 0, 1)^{\\mathsf{T}}$に着目して行・列の基本変形を行うと見通しがよくなります。
2. 任意の$\\ell \\ne 5$で$5$は$\\ell$進単元であるため、$\\eta = 1$での最初の$2$座標の整性が$\\eta = \\xi$の整性と同値になり、行列$A = \\begin{pmatrix} 1/2 & 0 \\\\ 1/2 & 1/3 \\end{pmatrix}$の行列式$\\frac{1}{6}$が$\\det u$の$\\ell$進絶対値を上から縛ります。
:::

::: details 解答
1. **全体比と部分系比の比較**：$\\Theta_1^*\\Theta_1 = I_3$と$\\Theta_\\xi^*\\Theta_\\xi = \\operatorname{diag}(1, 1/25, 1/25)$より$Z(1) = 1$、$Z(\\xi) = \\frac{1}{625}$であり、空間全体の比は$\\frac{Z(1)}{Z(\\xi)} = 625$である。

   一方、$y = (y_1, y_2)$の像は$\\Theta_1 y_1 = (1/2, 1/2, 0)^{\\mathsf{T}},\\ \\Theta_1 y_2 = (0, 1/3, 0)^{\\mathsf{T}}$および$\\Theta_\\xi y_1 = (1/2, 1/10, 0)^{\\mathsf{T}},\\ \\Theta_\\xi y_2 = (0, 1/15, 0)^{\\mathsf{T}}$であるから、それぞれのグラム行列は

   $$
   \\begin{aligned}
   \\operatorname{Gram}(\\Theta_1 y)
   &= \\begin{pmatrix} 1/2 & 1/6 \\\\ 1/6 & 1/9 \\end{pmatrix}, \\\\
   \\operatorname{Gram}(\\Theta_\\xi y)
   &= \\begin{pmatrix} 1/4 + 1/100 & 1/150 \\\\ 1/150 & 1/225 \\end{pmatrix} \\\\
   &= \\begin{pmatrix} 26/100 & 1/150 \\\\ 1/150 & 1/225 \\end{pmatrix}
   \\end{aligned}
   $$

   となる。行列式を求めると

   $$
   \\begin{aligned}
   \\det\\operatorname{Gram}(\\Theta_1 y)
   &= \\frac{1}{18} - \\frac{1}{36} = \\frac{1}{36}, \\\\
   \\det\\operatorname{Gram}(\\Theta_\\xi y)
   &= \\frac{26}{22500} - \\frac{1}{22500} \\\\
   &= \\frac{25}{22500} = \\frac{1}{900}
   \\end{aligned}
   $$

   であり、部分系のみの比は$\\frac{1/36}{1/900} = 25$にとどまって$625$と一致しない（第$3$成分の固有値縮小率$\\frac{1}{25}$が見落とされるためである）。

   **全基底での検算**：$\\Theta_1 z_1 = (1, 1, 1)^{\\mathsf{T}}$と$\\Theta_\\xi z_1 = (1, 1/5, 1/5)^{\\mathsf{T}}$を補うと、内積は$\\langle \\Theta_1 y_1, \\Theta_1 z_1\\rangle = 1$、$\\langle \\Theta_1 y_2, \\Theta_1 z_1\\rangle = \\frac{1}{3}$、$\\langle \\Theta_1 z_1, \\Theta_1 z_1\\rangle = 3$、および$\\langle \\Theta_\\xi y_1, \\Theta_\\xi z_1\\rangle = \\frac{1}{2} + \\frac{1}{50} = \\frac{13}{25}$、$\\langle \\Theta_\\xi y_2, \\Theta_\\xi z_1\\rangle = \\frac{1}{75}$、$\\langle \\Theta_\\xi z_1, \\Theta_\\xi z_1\\rangle = 1 + \\frac{2}{25} = \\frac{27}{25}$であるから、

   $$
   \\begin{aligned}
   \\operatorname{Gram}(\\Theta_1 w)
   &= \\begin{pmatrix} 1/2 & 1/6 & 1 \\\\ 1/6 & 1/9 & 1/3 \\\\ 1 & 1/3 & 3 \\end{pmatrix}, \\\\
   \\operatorname{Gram}(\\Theta_\\xi w)
   &= \\begin{pmatrix} 26/100 & 1/150 & 13/25 \\\\ 1/150 & 1/225 & 1/75 \\\\ 13/25 & 1/75 & 27/25 \\end{pmatrix}
   \\end{aligned}
   $$

   を得る。ここで$\\Theta_1 z_1 - 2\\Theta_1 y_1 = (0, 0, 1)^{\\mathsf{T}}$および$\\Theta_\\xi z_1 - 2\\Theta_\\xi y_1 = (0, 0, 1/5)^{\\mathsf{T}}$であるため、両グラム行列の第$3$列から第$1$列の$2$倍を引き、続いて第$3$行から第$1$行の$2$倍を引く基本変形を行うと、それぞれ第$3$行・第$3$列は$(0, 0, 1)$および$(0, 0, 1/25)$になる。よって

   $$
   \\begin{aligned}
   G(1) &= 1 \\cdot \\det\\operatorname{Gram}(\\Theta_1 y) = \\frac{1}{36}, \\\\
   G(\\xi) &= \\frac{1}{25} \\cdot \\det\\operatorname{Gram}(\\Theta_\\xi y) \\\\
   &= \\frac{1}{25}\\cdot\\frac{1}{900} = \\frac{1}{22500}
   \\end{aligned}
   $$

   が求まり、$36 \\times 625 = 22500$から$G(\\xi)\\frac{Z(1)}{Z(\\xi)} = \\frac{625}{22500} = \\frac{1}{36} = G(1)$が確かめられる。

2. **同時整化の最小指数と構成**：$\\ell \\ne 5$より$\\lvert\\iota(5)\\rvert_\\ell = 1$である。$A := \\begin{pmatrix} 1/2 & 0 \\\\ 1/2 & 1/3 \\end{pmatrix}$とおくと、$f_i = \\bigl((Au^{\\mathsf{T}})_{1i},\\ (Au^{\\mathsf{T}})_{2i},\\ 0\\bigr)^{\\mathsf{T}}$（$\\eta = 1$）、および$\\bigl((Au^{\\mathsf{T}})_{1i},\\ \\frac{1}{5}(Au^{\\mathsf{T}})_{2i},\\ 0\\bigr)^{\\mathsf{T}}$（$\\eta = \\xi$）となる。よってすべての成分が$\\mathcal{O}_\\iota$に入る条件は、ちょうど$M := A u^{\\mathsf{T}} \\in M_2(\\mathbb{C})$の全成分で$\\lvert\\iota(M_{ab})\\rvert_\\ell \\le 1$（$M \\in M_2(\\mathcal{O}_\\iota)$）となることと同値である。

   まず条件を満たす**任意の**$u \\in M_2(\\mathcal{O}_\\iota) \\cap \\mathrm{GL}_2(\\mathbb{C})$に対する上界を示す。$M \\in M_2(\\mathcal{O}_\\iota)$の行列式は積と和から$\\mathcal{O}_\\iota$に属するため$\\lvert\\iota(\\det M)\\rvert_\\ell \\le 1$であり、$\\det M = (\\det A)(\\det u) = \\frac{1}{6}\\det u$から、許容されるすべての$u$について

   $$
   \\lvert\\iota(\\det u)\\rvert_\\ell = \\lvert\\iota(6)\\rvert_\\ell\\,\\lvert\\iota(\\det M)\\rvert_\\ell \\le \\lvert 6\\rvert_\\ell
   $$

   が成り立つ。この上界から$\\lvert\\iota(\\det u)\\rvert_\\ell \\ge \\ell^{-e_\\ell}$を満たす$u$が存在するには$\\ell^{-e_\\ell} \\le \\lvert 6\\rvert_\\ell$が必要となる。続いて各素数で下限を達成する$u_\\ell \\in M_2(\\mathbb{Z}) \\cap \\mathrm{GL}_2(\\mathbb{Q}) \\subset M_2(\\mathcal{O}_\\iota) \\cap \\mathrm{GL}_2(\\mathbb{C})$を構成しよう。
   - $\\ell = 2$：上の全$u$への上界は$\\lvert\\iota(\\det u)\\rvert_2 \\le \\lvert 6\\rvert_2 = 2^{-1}$であり、$e_2 \\ge 1$が必要である。一方$u_2 := \\begin{pmatrix} 2 & 0 \\\\ 0 & 1 \\end{pmatrix} \\in M_2(\\mathbb{Z})$をとれば$A u_2^{\\mathsf{T}} = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1/3 \\end{pmatrix}$（$3$は$2$進単元ゆえ$M \\in M_2(\\mathcal{O}_\\iota)$）かつ$\\lvert\\iota(\\det u_2)\\rvert_2 = \\lvert 2\\rvert_2 = 2^{-1}$となるため、最小値は$e_2 = 1$である。
   - $\\ell = 3$：全$u$への上界は$\\lvert\\iota(\\det u)\\rvert_3 \\le \\lvert 6\\rvert_3 = 3^{-1}$であり、$e_3 \\ge 1$が必要である。一方$u_3 := \\begin{pmatrix} 1 & 0 \\\\ 0 & 3 \\end{pmatrix} \\in M_2(\\mathbb{Z})$をとれば$A u_3^{\\mathsf{T}} = \\begin{pmatrix} 1/2 & 0 \\\\ 1/2 & 1 \\end{pmatrix}$（$2$は$3$進単元ゆえ$M \\in M_2(\\mathcal{O}_\\iota)$）かつ$\\lvert\\iota(\\det u_3)\\rvert_3 = \\lvert 3\\rvert_3 = 3^{-1}$となるため、最小値は$e_3 = 1$である。
   - $\\ell \\ge 7$（$\\ell \\ne 5$）：非負制約$e_\\ell \\ge 0$と$\\lvert 6\\rvert_\\ell = 1$から$e_\\ell \\ge 0$が成り立ち、$u_\\ell := I_2 \\in M_2(\\mathbb{Z})$をとれば$A$の成分$1/2, 1/3$がともに$\\ell$進整で$\\lvert\\iota(\\det u_\\ell)\\rvert_\\ell = 1 = \\ell^0$ゆえ、最小値は$e_\\ell = 0$である。

   最後に$\\gamma(\\xi) = 5$に対して$\\lvert\\gamma(\\xi)\\rvert^2 G(\\xi) = 25 \\cdot \\frac{1}{22500} = \\frac{1}{900} = 2^{-2} 3^{-2} 5^{-2}$となるから、$\\ell = 2$で$2^2 = 2^{2e_2}$、$\\ell = 3$で$3^2 = 3^{2e_3}$、$\\ell \\ge 7$で$1 = \\ell^{2e_\\ell}$となり、すべての$\\ell \\ne 5$で等号が成立する。$\\blacksquare$
:::

---

<a id="exr-78-2"></a>
### 問題 78.2（計算・証明｜★★☆）
非単項イデアルをもつ虚$2$次体$K = \\mathbb{Q}(\\sqrt{-5})$（整数環$\\mathcal{O}_K = \\mathbb{Z}[\\sqrt{-5}]$）と実$2$次体$\\mathbb{Q}(\\sqrt{2})$について、次の各問に答えよ。

1. $K = \\mathbb{Q}(\\sqrt{-5})$の元$\\alpha := \\frac{1 + \\sqrt{-5}}{2} \\in K^\\times$に対し、<!--ref:prime-ideal-factorization#sec-53-1|第{n}章 §{n}.1-->[第53章 §53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#sec-53-1)<!--/ref-->のイデアル$\\mathfrak{p}_2 := 2\\mathcal{O}_K + (1 + \\sqrt{-5})\\mathcal{O}_K$、$\\mathfrak{p}_3 := 3\\mathcal{O}_K + (1 + \\sqrt{-5})\\mathcal{O}_K$、$\\mathfrak{p}_3' := 3\\mathcal{O}_K + (1 - \\sqrt{-5})\\mathcal{O}_K$が素イデアルであることを絶対ノルムから確かめ、また$\\mathfrak{p}_3 \\ne \\mathfrak{p}_3'$であることを示せ。さらに$\\alpha$のすべての有限素点における付値$v_{\\mathfrak{p}}(\\alpha)$と正規化絶対値$\\lvert\\alpha\\rvert_{\\mathfrak{p}} = \\mathrm{N}(\\mathfrak{p})^{-v_{\\mathfrak{p}}(\\alpha)}$を決定し、無限素点の寄与$\\lvert\\alpha\\rvert^2$と合わせた<!--ref:height-product-formula#lem-78-1|第{n}章 §{n}.2 補題 {n}.1-->[第78章 §78.2 補題 78.1](../chapters/ch78-basis-completion-and-product-formula.md#lem-78-1)<!--/ref--> (2)の積公式を手計算で確かめよ。
2. (1)の$\\alpha = \\frac{1 + \\sqrt{-5}}{2}$の定数族について<!--ref:height-product-formula#def-78-1|第{n}章 定義 {n}.1-->[第78章 定義 78.1](../chapters/ch78-basis-completion-and-product-formula.md#def-78-1)<!--/ref-->の$\\mathrm{HeightLe}(c, \\alpha)$を満たす実数$c$の下限（最小値）$c_{\\min}(\\alpha)$を求め、負の値になることを確かめよ。また実$2$次体$\\mathbb{Q}(\\sqrt{2})$の単元$\\varepsilon := 1 + \\sqrt{2}$の定数族について$\\mathrm{HeightLe}(c, \\varepsilon)$を満たす最小値$c_{\\min}(\\varepsilon)$を決定し、$\\lvert\\varepsilon\\rvert > 1$であっても負にできない理由を証明せよ。

::: details ヒント
1. $2\\mathcal{O}_K = \\mathfrak{p}_2^2$および$(1 + \\sqrt{-5})\\mathcal{O}_K = \\mathfrak{p}_2\\mathfrak{p}_3$と<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 定理 {n}.2-->[第53章 定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1), (2)を用いれば、$\\mathfrak{p}_2, \\mathfrak{p}_3, \\mathfrak{p}_3'$の絶対ノルムが素数になることが直ちに求まります。また$\\mathfrak{p}_3$と$\\mathfrak{p}_3'$の相違は法$3$での$\\sqrt{-5} \\mapsto \\mp 1$による剰余体$\\mathbb{F}_3$への写像で確かめられます。
2. $\\alpha$では$H = \\alpha^{-1}$を選ぶ一方、$\\varepsilon = 1 + \\sqrt{2}$では$\\varepsilon$と$\\varepsilon^{-1} = \\sqrt{2} - 1$がともに$2$次整数係数モニック多項式の根であることからすべての$(\\ell, \\iota) \\in \\mathcal{I}$で$\\lvert\\iota(\\varepsilon)\\rvert_\\ell = 1$となることを示して<!--ref:height-product-formula#thm-78-1|第{n}章 定理 {n}.1-->[第78章 定理 78.1](../chapters/ch78-basis-completion-and-product-formula.md#thm-78-1)<!--/ref--> (1)へ帰着します。
:::

::: details 解答
1. **$\\mathfrak{p}_2, \\mathfrak{p}_3, \\mathfrak{p}_3'$の素イデアル性・絶対ノルムと相違**：<!--ref:prime-ideal-factorization#sec-53-1|第{n}章 §{n}.1-->[第53章 §53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#sec-53-1)<!--/ref-->の分解
   $2\\mathcal{O}_K = \\mathfrak{p}_2^2$、$3\\mathcal{O}_K = \\mathfrak{p}_3\\mathfrak{p}_3'$、$(1 + \\sqrt{-5})\\mathcal{O}_K = \\mathfrak{p}_2\\mathfrak{p}_3$、$(1 - \\sqrt{-5})\\mathcal{O}_K = \\mathfrak{p}_2\\mathfrak{p}_3'$に、<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 定理 {n}.2-->[第53章 定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1), (2)の絶対ノルム乗法性と単項イデアルの公式を直接適用する。

   $\\mathrm{N}(2\\mathcal{O}_K) = 2^2 = 4$および$\\mathrm{N}((1 \\pm \\sqrt{-5})\\mathcal{O}_K) = 1^2 + 5 = 6$であるから、

   $$
   \\begin{aligned}
   \\mathrm{N}(\\mathfrak{p}_2)^2 &= \\mathrm{N}(2\\mathcal{O}_K) = 4, \\\\
   \\mathrm{N}(\\mathfrak{p}_2)\\,\\mathrm{N}(\\mathfrak{p}_3) &= \\mathrm{N}\\bigl((1 + \\sqrt{-5})\\mathcal{O}_K\\bigr) = 6, \\\\
   \\mathrm{N}(\\mathfrak{p}_2)\\,\\mathrm{N}(\\mathfrak{p}_3') &= \\mathrm{N}\\bigl((1 - \\sqrt{-5})\\mathcal{O}_K\\bigr) = 6
   \\end{aligned}
   $$

   となり、正整数性から直ちに$\\mathrm{N}(\\mathfrak{p}_2) = 2$、$\\mathrm{N}(\\mathfrak{p}_3) = 3$、$\\mathrm{N}(\\mathfrak{p}_3') = 3$が求まる。剰余環$\\mathcal{O}_K/\\mathfrak{p}_2$は位数$2$、$\\mathcal{O}_K/\\mathfrak{p}_3$および$\\mathcal{O}_K/\\mathfrak{p}_3'$は位数$3$の環であるため、すべて素数位数の体（$\\mathbb{F}_2, \\mathbb{F}_3$）と同型になり、$\\mathfrak{p}_2, \\mathfrak{p}_3, \\mathfrak{p}_3'$は極大イデアルとくに素イデアルである。

   また$\\mathbb{F}_3$上で$(\\pm 1)^2 = 1 \\equiv -5 \\pmod 3$であるから、$\\mathcal{O}_K = \\mathbb{Z}[\\sqrt{-5}] \\cong \\mathbb{Z}[X]/(X^2 + 5)$から$\\mathbb{F}_3$への環準同型$\\varphi_-$（$\\sqrt{-5} \\mapsto -1$）および$\\varphi_+$（$\\sqrt{-5} \\mapsto +1$）が定まる。$\\varphi_-(3) = 0$かつ$\\varphi_-(1 + \\sqrt{-5}) = 1 - 1 = 0$より$\\mathfrak{p}_3 \\subseteq \\ker\\varphi_-$である一方、$\\varphi_-(1 - \\sqrt{-5}) = 1 - (-1) = 2 \\ne 0 \\in \\mathbb{F}_3$ゆえ$1 - \\sqrt{-5} \\notin \\mathfrak{p}_3$となる（同様に$\\mathfrak{p}_3' \\subseteq \\ker\\varphi_+$かつ$\\varphi_+(1 + \\sqrt{-5}) = 2 \\ne 0$）。したがって$\\mathfrak{p}_3 \\ne \\mathfrak{p}_3'$である。

   **$\\alpha$の積公式**：$\\alpha = \\frac{1 + \\sqrt{-5}}{2}$は分子イデアルが$\\mathfrak{p}_2\\mathfrak{p}_3$、分母イデアルが$\\mathfrak{p}_2^2$である。$\\mathfrak{p}_3 \\ne \\mathfrak{p}_3'$と一意分解より非零指数をもつ素イデアルは$\\mathfrak{p}_2, \\mathfrak{p}_3$のみであり、

   $$
   \\begin{aligned}
   v_{\\mathfrak{p}_2}(\\alpha) &= 1 - 2 = -1, &
   \\lvert\\alpha\\rvert_{\\mathfrak{p}_2} &= 2^{-(-1)} = 2, \\\\
   v_{\\mathfrak{p}_3}(\\alpha) &= 1 - 0 = 1, &
   \\lvert\\alpha\\rvert_{\\mathfrak{p}_3} &= 3^{-1} = \\frac{1}{3}
   \\end{aligned}
   $$

   となる（$\\mathfrak{p}_3'$を含む他の全素イデアル$\\mathfrak{p}$では$\\lvert\\alpha\\rvert_{\\mathfrak{p}} = 1$）。一方、$K$は虚$2$次体（$r_1 = 0, r_2 = 1$）なので無限素点の寄与は$\\lvert\\alpha\\rvert^2 = \\frac{1^2 + 5}{4} = \\frac{3}{2}$である。積をとると

   $$
   \\lvert\\alpha\\rvert^2 \\cdot \\lvert\\alpha\\rvert_{\\mathfrak{p}_2} \\cdot \\lvert\\alpha\\rvert_{\\mathfrak{p}_3}
   = \\frac{3}{2} \\cdot 2 \\cdot \\frac{1}{3} = 1
   $$

   となり、非単項素イデアルの舞台でも積公式が成立する。

2. **$\\alpha$の高さ最小値**：任意の$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$は$\\sqrt{-5}$を$\\pm\\sqrt{-5}$へ移すため、$\\lvert\\sigma(\\alpha)\\rvert = \\sqrt{\\frac{1 + 5}{4}} = \\sqrt{\\frac{3}{2}} = \\exp\\bigl(\\frac{1}{2}\\log\\frac{3}{2}\\bigr)$である。$A := \\frac{1}{2}\\log\\frac{3}{2}$とおいて<!--ref:height-product-formula#thm-78-1|第{n}章 定理 {n}.1-->[第78章 定理 78.1](../chapters/ch78-basis-completion-and-product-formula.md#thm-78-1)<!--/ref--> (2)を適用すると、$\\mathrm{HeightLe}(c, \\alpha)$を満たす任意の$c$に対して$0 \\le \\frac{1}{2}\\log\\frac{3}{2} + c$、すなわち$c \\ge -\\frac{1}{2}\\log\\frac{3}{2}$が必要である。

   逆に$H := \\alpha^{-1} = \\frac{1 - \\sqrt{-5}}{3} \\in \\mathbb{C}^\\times$、$\\alpha_0 := -\\frac{1}{2}\\log\\frac{3}{2}$、$h_\\ell := 0$（全$\\ell \\in \\mathcal{P}$）とおくと、全$\\sigma$で$\\lvert\\sigma(H)\\rvert = \\lvert\\sigma(\\alpha)\\rvert^{-1} = \\exp\\bigl(-\\frac{1}{2}\\log\\frac{3}{2}\\bigr)$、全$(\\ell, \\iota) \\in \\mathcal{I}$で$\\lvert\\iota(H\\alpha)\\rvert_\\ell = \\lvert 1\\rvert_\\ell = 1 = \\ell^0$が成り立ち、$\\mathrm{HeightLe}\\bigl(-\\frac{1}{2}\\log\\frac{3}{2}, \\alpha\\bigr)$が成立する。よって最小値は$c_{\\min}(\\alpha) = -\\frac{1}{2}\\log\\frac{3}{2} < 0$である。

   **$\\varepsilon = 1 + \\sqrt{2}$の高さ最小値**：$\\varepsilon$は$X^2 - 2X - 1 = 0$の根、$\\varepsilon^{-1} = \\sqrt{2} - 1$は$X^2 + 2X - 1 = 0$の根である。任意の$(\\ell, \\iota) \\in \\mathcal{I}$に対し、$x := \\iota(\\varepsilon) \\in \\overline{\\mathbb{Q}_\\ell}$は$x^2 = 2x + 1$を満たす。もし$\\lvert x\\rvert_\\ell > 1$ならば$\\lvert 2\\rvert_\\ell \\le 1$より

   $$
   \\begin{aligned}
   \\lvert x^2\\rvert_\\ell
   &= \\lvert x\\rvert_\\ell^2 > \\lvert x\\rvert_\\ell \\\\
   &\\ge \\max\\bigl(\\lvert 2x\\rvert_\\ell, 1\\bigr) \\ge \\lvert 2x + 1\\rvert_\\ell
   \\end{aligned}
   $$

   となり矛盾するから、$\\lvert\\iota(\\varepsilon)\\rvert_\\ell \\le 1$である。まったく同じ議論を$y := \\iota(\\varepsilon^{-1})$（$y^2 = -2y + 1$）に適用すると$\\lvert\\iota(\\varepsilon)\\rvert_\\ell^{-1} = \\lvert\\iota(\\varepsilon^{-1})\\rvert_\\ell \\le 1$が得られ、すべての$(\\ell, \\iota) \\in \\mathcal{I}$で$\\lvert\\iota(\\varepsilon)\\rvert_\\ell = 1$が従う。

   まず$H = 1, \\alpha_0 = 0, h_\\ell = 0$をとれば$\\mathrm{HeightLe}(0, \\varepsilon)$が成り立つため$c_{\\min}(\\varepsilon) \\le 0$である。逆に$\\mathrm{HeightLe}(c, \\varepsilon)$が成り立つとき、その証人$(H, \\alpha_0, (h_\\ell))$は$\\lvert\\iota(H \\cdot 1)\\rvert_\\ell = \\lvert\\iota(H\\varepsilon)\\rvert_\\ell \\cdot \\lvert\\iota(\\varepsilon)\\rvert_\\ell^{-1} = \\lvert\\iota(H\\varepsilon)\\rvert_\\ell \\le \\ell^{h_\\ell}$をすべての$(\\ell, \\iota) \\in \\mathcal{I}$で満たすため、そのまま定数族$1$に対する$\\mathrm{HeightLe}(c, 1)$の証人になる。よって<!--ref:height-product-formula#thm-78-1|第{n}章 定理 {n}.1-->[第78章 定理 78.1](../chapters/ch78-basis-completion-and-product-formula.md#thm-78-1)<!--/ref--> (1)より$c \\ge 0$が従い、$c_{\\min}(\\varepsilon) = 0$を得る（実際、$H = 1/2$のように$\\alpha_0 < 0$となる$H$をとっても、同定理(1)の証明のとおり$H$は$\\mathbb{Q}$上代数的であり、ノルム$\\mathrm{N}_{\\mathbb{Q}(H)/\\mathbb{Q}}(H) \\in \\mathbb{Q}^\\times$の分子・分母を割る全素数を含む有限集合$T \\subset \\mathcal{P}$に対して$\\alpha_0 + \\sum_{\\ell \\in T} h_\\ell \\log \\ell \\ge 0$が成り立つため$c < 0$にはできない）。$\\blacksquare$
:::
`,$={};export{$ as figures,e as rawExerciseMarkdown,a as rawMarkdown};
