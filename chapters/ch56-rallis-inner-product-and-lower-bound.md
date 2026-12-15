# 第<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->章 高さと積公式——グラム行列式の算術的下界（定理C）

標準エルミート内積を入れた複素ベクトル空間$\mathbb{C}^2$（有理部分空間$\mathbb{Q}^2$の標準格子は$\mathbb{Z}^2$）で、写像$\Theta_1 = I_2$と捻り写像$\Theta_\xi = \operatorname{diag}(1, 1/3)$を比べる。$\Theta_\xi$自身の行列式は$\frac{1}{3}$であり、随伴との合成で測る空間全体の行列式$Z(\eta) := \det(\Theta_\eta^*\Theta_\eta)$は$Z(1) = 1$から$Z(\xi) = \frac{1}{9}$へ縮んで比$Z(1)/Z(\xi) = 9$を与える。ところがベクトル$y_1 = (1/2, 0)^{\mathsf{T}}$の像の長さの二乗だけを計ると、$\Theta_1 y_1$でも$\Theta_\xi y_1$でも$\frac{1}{4}$のままで比は$1$にとどまり、第$2$座標方向の縮小率$\frac{1}{9}$が計算から消えてしまう。

<!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->で解析的に上から押さえたのは、$d_T$次元空間$\mathcal{H}_0$の中で一次独立に選んだ$n$本の像のグラム行列式である。一方、<!--ch:doubling-rallis-->[第55章](./ch55-doubling-method-and-rallis-formula.md)<!--/ch-->のラリス内積公式が部分ヘッケ$L$値の比と結びつけるのは、空間全体の$d_T$次行列式$Z(\xi)$の比にほかならない。欠けた次元$n' = d_T - n$があるとき、部分系の上界と空間全体の行列式比をどうやって橋渡しできるだろうか。

第$2$の問いは算術の向きにある。<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->や<!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->で得た高い可除性とは、$\ell$進絶対値$\lvert\cdot\rvert_\ell$が小さいという上界である。これに対して求める定理Cは、余体積上界と同時整化指数を合わせた$c + 2\delta$に対する**下界**である。

しかも$(1 - \sqrt{2})^n$が$n \to \infty$で実数の通常絶対値では$0$に近づくように、$1$つの絶対値だけでは下界は導けない。素数側の上界たちとすべての共役場所の上界を数体の積公式でどう噛み合わせれば、算術的下界が立ち上がるのだろうか。

---

<a id="sec-56-1"></a>
## §56.1 補充列と同じ基底で取る比

::: prereq
### 標的空間と制限テータリフト | <!--ref:theta-lifts#thm-53-5|第{n}章 定理 {n}.5-->[第53章 定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->・<!--ref:gram-upper-bound#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-2)<!--/ref-->
有限次元の複素内積空間$\mathcal{H}_0$（$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）、各許容捻り$\xi$に対する下の鎖の合成リフトの制限$\Theta_\xi = \iota_\xi|_{\mathcal{H}_0}\colon \mathcal{H}_0 \to \mathcal{H}_\xi'$、および終点空間の標準類和内積。

### グラム行列と複素外積ノルム | <!--ref:gram-upper-bound#def-54-1|第{n}章 定義 {n}.1-->[第54章 定義 54.1](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-1)<!--/ref-->・<!--ref:gram-upper-bound#thm-54-1|定理 {n}.1-->[定理 54.1](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-1)<!--/ref-->
複素内積空間におけるベクトルの組のグラム行列式と、アダマールおよび外積版コーシー＝シュワルツの不等式。

### 局所整環$\mathbb{Z}_{(\ell)}$ | <!--ref:hermitian-lattices#lem-48-1|第{n}章 補題 {n}.1-->[第48章 補題 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#lem-48-1)<!--/ref-->
素数$\ell$に対する有理数体内の局所整環$\mathbb{Z}_{(\ell)} = \mathbb{Q} \cap \mathbb{Z}_\ell$（分母に$\ell$を含まない有理数全体）と共通部分$\bigcap_{\ell \in \mathcal{P}} \mathbb{Z}_{(\ell)} = \mathbb{Z}$。

### 鎖の行列式の正値性と比の公式 | <!--ref:doubling-rallis#thm-55-5|第{n}章 定理 {n}.5-->[第55章 定理 55.5](./ch55-doubling-method-and-rallis-formula.md#thm-55-5)<!--/ref-->
すべての許容捻り$\xi$における行列式$Z(\xi) = \det(\Theta_\xi^*\Theta_\xi) > 0$の正値性と、鎖に沿った比の分解公式。
:::

### 2次元の小模型と欠けた次元

冒頭の$\mathbb{C}^2$の小模型（標準内積$\langle u, v\rangle := \overline{u_1}v_1 + \overline{u_2}v_2$）では、随伴との合成が$\Theta_1^*\Theta_1 = I_2$および$\Theta_\xi^*\Theta_\xi = \operatorname{diag}(1, 1/9)$となる。$Z(\xi) = \det(\Theta_\xi^*\Theta_\xi)$はこの固有値の積$1 \cdot \frac{1}{9}$を測るのに対し、$y_1 = (1/2, 0)^{\mathsf{T}}$の$1$本だけのグラム行列式（いずれも$\frac{1}{4}$）では直交方向の固有値縮小率が抜け落ちる<!--mn:mn-56-1-->。

::: margin mn-56-1 | 部分系と全基底の差異 | 直交方向の固有値縮小率が抜け落ちる
異なる空間への線形写像$\Theta_\xi\colon \mathcal{H}_0 \to \mathcal{H}_\xi'$には行列式が直接定まりませんが、自己随伴作用素$\Theta_\xi^*\Theta_\xi \in \operatorname{End}_{\mathbb{C}}(\mathcal{H}_0)$の行列式$Z(\xi)$は固有値の積に一致します。部分空間上で$\Theta_\xi$が等長でも、直交補空間側の縮小率が全体の比$Z(1)/Z(\xi)$に寄与します。
:::

そこで欠けた$n' = 2 - 1 = 1$本を補うため、$y_1$と一次独立なベクトル$z_1 := (1, 1)^{\mathsf{T}}$を選んで基底$w := (y_1, z_1)$を組む。像$\Theta_1 w$と$\Theta_\xi w$は

$$
\begin{aligned}
\Theta_1 w &= \bigl((1/2, 0)^{\mathsf{T}},\ (1, 1)^{\mathsf{T}}\bigr), \\
\Theta_\xi w &= \bigl((1/2, 0)^{\mathsf{T}},\ (1, 1/3)^{\mathsf{T}}\bigr)
\end{aligned}
$$

となり、それぞれのグラム行列は

$$
\begin{aligned}
\operatorname{Gram}(\Theta_1 w)
&= \begin{pmatrix} 1/4 & 1/2 \\ 1/2 & 2 \end{pmatrix}, \\
\operatorname{Gram}(\Theta_\xi w)
&= \begin{pmatrix} 1/4 & 1/2 \\ 1/2 & 10/9 \end{pmatrix}
\end{aligned}
$$

と求まる。したがって行列式$G(1) := \det\operatorname{Gram}(\Theta_1 w)$と$G(\xi) := \det\operatorname{Gram}(\Theta_\xi w)$は

$$
\begin{aligned}
G(1) &= \frac{1}{4}\cdot 2 - \frac{1}{4} = \frac{1}{4}, \\
G(\xi) &= \frac{1}{4}\cdot\frac{10}{9} - \frac{1}{4} = \frac{10 - 9}{36} = \frac{1}{36}
\end{aligned}
$$

となり、同じ基底$w$の上で比をとれば$G(1) = G(\xi)\frac{Z(1)}{Z(\xi)} = \frac{1}{36}\cdot 9 = \frac{1}{4}$が成り立つ。

この小模型では素数$\ell$ごとの局所整化の仕組みも見える。$\mathbb{Q}^2$の標準格子$\mathbb{Z}^2$に対し、各素数$\ell$での局所整座標$\mathbb{Z}_{(\ell)}^2$（分母に$\ell$を含まない有理座標の組；全体の格子$\mathbb{Z}^2 = \bigcap_{\ell \in \mathcal{P}} \mathbb{Z}_{(\ell)}^2$とは区別する）を基準にとる。さらにこの模型では$\Theta_\xi = \operatorname{diag}(1, 1/3)$に応じて$q(\xi) = 3$と定めてあるため、$\ell = 3$は条件$\ell \nmid q(\xi)$を満たさず、$\xi$は$\ell = 3$での同時整化の対象外である。

すると$\ell = 2$で行結合行列$u = (2)$、$\ell \ne 2$で$u = (1)$を選ぶことで、$\ell \ne 3$では$u\Theta_1 y_1$と$u\Theta_\xi y_1$がともに$\mathbb{Z}_{(\ell)}^2$に入り、$\ell = 3$でも対象となる$u\Theta_1 y_1 = (1/2, 0)^{\mathsf{T}}$が$\mathbb{Z}_{(3)}^2$に入る（$\ell \ne 2$の$(1/2, 0)^{\mathsf{T}}$は$\mathbb{Z}^2$自体には入らないが$\mathbb{Z}_{(\ell)}^2$には入る）。一方、補充列$z_1$にはスカラー因子$\gamma(1) = 1,\ \gamma(\xi) = 3$を掛けて分母を払うと、$\ell \ne 3$で$\gamma(\xi)\Theta_\xi z_1 = (3, 1)^{\mathsf{T}} \in \mathbb{Z}^2 \subset \mathbb{Z}_{(\ell)}^2$となり、積$\lvert\gamma(\xi)\rvert^2 G(\xi) = 9 \cdot \frac{1}{36} = \frac{1}{4}$からは$3$の分母が消え、$y_1$に由来する$\ell = 2$の分母$2^2$だけが残る。

### 標的空間の基底延長とグラム行列式比

ここからは**ルーク・サーナウ**（Luke Sernau）らによる短縮版形式証明[`[Ser26]`](../references/bibliography.md#bib-ser26)が固定する許容データ$D$（同資料で`New.Data`と表される設定）のもとで議論する。まず、<!--ref:theta-lifts#thm-53-5|第{n}章 定理 {n}.5-->[第53章 定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->が定めた有限次元の複素内積空間$\mathcal{H}_0$（次元$d_T := \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）と、<!--ref:gram-upper-bound#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-2)<!--/ref-->周辺で下の鎖の合成リフト$\iota_\xi$を$\mathcal{H}_0$へ制限した線形写像$\Theta_\xi := \iota_\xi|_{\mathcal{H}_0}\colon \mathcal{H}_0 \to \mathcal{H}_\xi'$（$\mathcal{H}_\xi'$は重み・レベル・中心指標が$\xi$に依存し得る終点空間$\mathcal{A}(Y_m)$）を考える。

内積はいずれも第$1$変数共役線形・第$2$変数線形とする。[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Lib/Adelic/AutomorphicForms/PAdicGauge.lean`（L392–396, 602–607）および`New/Reduction/IntegralTargetForms.lean`（L64–83, 97–104）に従い、終点空間$\mathcal{H}_\xi'$の内積は各レベルの標準類和、すなわち安定化群の位数の逆数を重みとする和（最終レベルでは安定化群が自明で重み$1$）で定める。

この内積は、固定レベル$U$に対する<!--ref:algebraic-automorphic-forms#def-49-3|第{n}章 定義 {n}.3-->[第49章 定義 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#def-49-3)<!--/ref-->の式`(49.1)`と比べると体積因子$\operatorname{vol}(U)$を掛けない規約であり、鎖の終域でとる行列式$Z(\xi) = \det(\Theta_\xi^*\Theta_\xi)$等にも一貫して用いる。レベル依存因子を省いて異なるレベルの内積を同一視するものではなく、<!--ref:doubling-rallis#thm-55-2|第{n}章 定理 {n}.2-->[第55章 定理 55.2](./ch55-doubling-method-and-rallis-formula.md#thm-55-2)<!--/ref-->のラリス内積公式に現れる保型商上の積分や体積因子とも別規約として区別する。

許容捻り$\xi$（[`[Ser26]`](../references/bibliography.md#bib-ser26)の`MFoldTwist`；<!--ref:seesaw-theta-chains#sec-52-6|第{n}章 §{n}.6-->[第52章 §52.6](./ch52-theta-lifts-and-seesaw-duality.md#sec-52-6)<!--/ref-->・<!--ref:gram-upper-bound#def-54-3|第{n}章 定義 {n}.3-->[第54章 定義 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-3)<!--/ref-->）は、任意の$m$個の指標の組ではなくただ$1$つの$\mathrm{U}(1)$保型指標による捻りである。各$\xi$には捻りに応じた有限素点集合$Q(\xi)$（$Q(\xi) \cap \tau_E(Q(\xi)) = \varnothing$）が定まり、各$w \in Q(\xi)$と各$1 \le j \le m$に対して剰余指標の冪$\psi_w^j \ne 1$（$Q(\xi)$の外では剰余指標自明）を満たす。さらに<!--ref:gram-upper-bound#def-54-3|第{n}章 定義 {n}.3-->[第54章 定義 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-3)<!--/ref-->の同時整化で除外条件を担う正整数

$$
q(\xi) := \prod_{w \in Q(\xi)} \mathrm{N}w \in \mathbb{N}
$$

（$MN$と互いに素、$Q(1) = \varnothing$では空積$q(1) = 1$）は、$Q(\xi)$に属する素点の**絶対ノルムの積**であるため相異なる素数の積とは限らない。なお$1 \le j \le m$ではすべての$w \in Q(\xi)$で$\psi_w^j \ne 1$が保たれるため、冪$\xi^j$も同じ集合$Q(\xi^j) = Q(\xi)$とノルム積$q(\xi^j) = q(\xi)$をもつ（<!--ref:doubling-rallis#sec-55-5|第{n}章 §{n}.5-->[第55章 §55.5](./ch55-doubling-method-and-rallis-formula.md#sec-55-5)<!--/ref-->・<!--ref:doubling-rallis#sec-55-6|§{n}.6-->[§55.6](./ch55-doubling-method-and-rallis-formula.md#sec-55-6)<!--/ref-->の$Q, q$も当該捻り$\xi$に応じた$Q(\xi), q(\xi)$を指す）。

まず写像$\Theta_\xi$の単射性を確認しよう。<!--ref:doubling-rallis#thm-55-5|第{n}章 定理 {n}.5-->[第55章 定理 55.5](./ch55-doubling-method-and-rallis-formula.md#thm-55-5)<!--/ref-->によりすべての許容捻り$\xi$で$Z(\xi) := \det(\Theta_\xi^*\Theta_\xi) > 0$が成り立つから、線形作用素$\Theta_\xi^*\Theta_\xi \in \operatorname{End}_{\mathbb{C}}(\mathcal{H}_0)$は可逆である。もし$v \in \mathcal{H}_0$が$\Theta_\xi v = 0$を満たせば$(\Theta_\xi^*\Theta_\xi)v = \Theta_\xi^*(\Theta_\xi v) = 0$から$v = 0$が従うため、すべての許容捻り$\xi$に対して$\Theta_\xi$は単射である。

いま$\mathcal{H}_0$の一次独立な$n$本のベクトルの組$y = (y_1, \dots, y_n)$（$0 \le n \le d_T$）が与えられたとする。有限次元ベクトル空間の基底延長により、$n' := d_T - n \ge 0$本のベクトル$z = (z_1, \dots, z_{n'})$を補って$\mathcal{H}_0$の基底

$$
w := (y, z) = (y_1, \dots, y_n, z_1, \dots, z_{n'})
$$

を組むことができる（$n' = 0$のときは$z$を空の組とし$w = y$とみなす）。本節では任意の基底延長に対して成り立つ線形代数の等式を示し、<!--ref:arithmetic-lower-bound#sec-56-6|§{n}.6-->[§56.6](#sec-56-6)<!--/ref-->で用いる整性とノルム上界を満たす補充列$z$の存在は後述の生成定理から導く。

単射性から像$\Theta_\xi w := (\Theta_\xi w_1, \dots, \Theta_\xi w_{d_T})$も一次独立になり、<!--ref:gram-upper-bound#def-54-1|第{n}章 定義 {n}.1-->[第54章 定義 54.1](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-1)<!--/ref-->のグラム行列$\operatorname{Gram}(\Theta_\xi w) := \bigl(\langle \Theta_\xi w_i, \Theta_\xi w_j \rangle_{\mathcal{H}_\xi'}\bigr)_{1 \le i, j \le d_T}$は正定値エルミート行列である。次の命題により、その行列式$G(\xi) := \det\operatorname{Gram}(\Theta_\xi w)$が空間全体の行列式$Z(\xi)$で因数分解される（<!--ex:doubling-rallis#exr-55-4|第{n}章 問題 {n}.4-->[第55章 問題 55.4](../exercises/ex55.md#exr-55-4)<!--/ex-->の一般形にあたる）。

<a id="prop-56-1"></a>
> **命題 56.1（基底上のグラム行列式の因数分解と捻り間の比）**
> 有限次元複素内積空間$\mathcal{H}_0$（$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）の任意の基底$w = (w_1, \dots, w_{d_T})$と、任意の許容捻り$\xi$に対し、$G(\xi) := \det\operatorname{Gram}(\Theta_\xi w)$とおく。このとき次が成り立つ。
>
> 1. $G(\xi) = \det\operatorname{Gram}(w)\,Z(\xi) > 0$。
> 2. すべての許容捻り$\xi$に対して
>
>    $$
>    G(1) = G(\xi)\,\frac{Z(1)}{Z(\xi)}
>    \tag{56.1}
>    $$
>
>    が成り立つ。

**証明.** **(1)** $\mathcal{H}_0$の正規直交基底$e = (e_1, \dots, e_{d_T})$を$1$組固定する（有限次元複素内積空間ではグラム＝シュミットの直交化法で構成できる）。$w$も$\mathcal{H}_0$の基底であるため、展開係数$w_j = \sum_{a=1}^{d_T} C_{aj} e_a$を並べた行列$C = (C_{aj})$は一般線形群$\mathrm{GL}_{d_T}(\mathbb{C})$に属する。

内積は第$1$変数について共役線形、第$2$変数について線形であるから、$\langle e_a, e_b \rangle_{\mathcal{H}_0} = \delta_{ab}$を用いて$\operatorname{Gram}(w)$の$(i, j)$成分を計算すると

$$
\begin{aligned}
\bigl(\operatorname{Gram}(w)\bigr)_{ij}
&= \left\langle \sum_{a=1}^{d_T} C_{ai} e_a,\ \sum_{b=1}^{d_T} C_{bj} e_b \right\rangle_{\mathcal{H}_0} \\
&= \sum_{a=1}^{d_T} \overline{C_{ai}} C_{aj} \\
&= (C^* C)_{ij}
\end{aligned}
$$

となる。したがって$\operatorname{Gram}(w) = C^* C$であり、$\det(C^*) = \overline{\det C}$より$\det\operatorname{Gram}(w) = \lvert\det C\rvert^2 > 0$を得る。

次に線形作用素$T_\xi := \Theta_\xi^*\Theta_\xi \in \operatorname{End}_{\mathbb{C}}(\mathcal{H}_0)$の基底$e$に関する表現行列を$A_\xi \in M_{d_T}(\mathbb{C})$とする。すなわち$T_\xi e_b = \sum_{a=1}^{d_T} (A_\xi)_{ab} e_a$（$1 \le b \le d_T$）であり、定義より$\det A_\xi = \det(\Theta_\xi^*\Theta_\xi) = Z(\xi) > 0$である。随伴作用素の定義$\langle \Theta_\xi u, \Theta_\xi v \rangle_{\mathcal{H}_\xi'} = \langle u, T_\xi v \rangle_{\mathcal{H}_0}$を用いれば、$\operatorname{Gram}(\Theta_\xi w)$の$(i, j)$成分は

$$
\begin{aligned}
\bigl(\operatorname{Gram}(\Theta_\xi w)\bigr)_{ij}
&= \langle w_i, T_\xi w_j \rangle_{\mathcal{H}_0} \\
&= \left\langle \sum_{a=1}^{d_T} C_{ai} e_a,\ \sum_{b=1}^{d_T} C_{bj} \sum_{k=1}^{d_T} (A_\xi)_{kb} e_k \right\rangle_{\mathcal{H}_0} \\
&= \sum_{a=1}^{d_T} \sum_{b=1}^{d_T} \overline{C_{ai}}\,(A_\xi)_{ab}\,C_{bj} \\
&= (C^* A_\xi C)_{ij}
\end{aligned}
$$

となる。よって行列の等式$\operatorname{Gram}(\Theta_\xi w) = C^* A_\xi C$が成立する。両辺の行列式をとると

$$
\begin{aligned}
G(\xi)
&= \det(C^*)\det(A_\xi)\det(C) \\
&= \lvert\det C\rvert^2 Z(\xi) \\
&= \det\operatorname{Gram}(w)\,Z(\xi) > 0
\end{aligned}
$$

を得る。

**(2)** 特に$\xi = 1$では$G(1) = \det\operatorname{Gram}(w)\,Z(1) > 0$である。$Z(\xi) > 0$と$\det\operatorname{Gram}(w) > 0$を用いて$\det\operatorname{Gram}(w)$を消去すれば、式`(56.1)`の$G(1) = G(\xi)\frac{Z(1)}{Z(\xi)}$が従う。$\blacksquare$

式`(56.1)`では、左辺$G(1) > 0$が捻りに一切依存しない単一の正実数である一方、右辺に現れる$\xi$は各素数$\ell$と各埋め込み$\iota$ごとに都合のよい許容捻り$\xi_\iota$へ取り替えることができる。$3$次元の具体例でこの等式と同時整化の手計算を確かめる問題は<!--ex:arithmetic-lower-bound#exr-56-1|問題 {n}.1-->[問題 56.1](../exercises/ex56.md#exr-56-1)<!--/ex-->で扱う。

---

<a id="sec-56-2"></a>
## §56.2 積公式

::: prereq
### 算術の基本定理と有理整数の素因数指数 | <!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
正の整数の素因数分解の一意性と、各素数$\ell$での指数$\nu_\ell(n)$。

### 代数体の最小多項式と整数環の分数体 | <!--ref:number-fields#def-42-1|第{n}章 定義 {n}.1-->[第42章 定義 42.1](./ch42-number-fields-and-inert-primes.md#def-42-1)<!--/ref-->・<!--ref:number-fields#lem-42-1|補題 {n}.1-->[補題 42.1](./ch42-number-fields-and-inert-primes.md#lem-42-1)<!--/ref-->
代数体$K$の元の最小多項式、代数的整数の分母払い、および$\operatorname{Frac}(\mathcal{O}_K) = K$。

### 代数体のノルムと最小多項式の定数項 | <!--ref:number-fields#def-42-2|第{n}章 定義 {n}.2-->[第42章 定義 42.2](./ch42-number-fields-and-inert-primes.md#def-42-2)<!--/ref-->・<!--ref:number-fields#prop-42-1|命題 {n}.1-->[命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->
左乗法の行列式によるノルム$\mathrm{N}_{K/\mathbb{Q}}(\alpha)$の定義、乗法性、および最小多項式の定数項表示。

### 素イデアル一意分解と単項イデアルの絶対ノルム | <!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->
整数環$\mathcal{O}_K$での非零整イデアルの素イデアル一意分解、絶対ノルム$\mathrm{N}(\mathfrak{a})$の乗法性、および$\mathrm{N}(\alpha\mathcal{O}_K) = \lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert$。

### ガウス整数環での素数分解 | <!--ref:cm-fields-inert-primes#sec-43-1|第{n}章 §{n}.1-->[第43章 §43.1](./ch43-cm-fields-and-inert-primes.md#sec-43-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#def-43-1|定義 {n}.1-->[定義 43.1](./ch43-cm-fields-and-inert-primes.md#def-43-1)<!--/ref-->
$\mathbb{Z}[i]$における$2$（分岐）、$3$（不活性）、$5$（分解）の具体構造と、分岐指数・剰余次数。

### $\overline{\mathbb{Q}_\ell}$上の$\ell$進絶対値 | <!--ref:cm-theta-behrend#def-50-2|第{n}章 定義 {n}.2-->[第50章 定義 50.2](./ch50-cm-theta-and-inert-divisibility.md#def-50-2)<!--/ref-->
$\overline{\mathbb{Q}_\ell} \subset \mathbb{C}_\ell$上で$v_\ell(\ell) = 1$と正規化された$\ell$進絶対値$\lvert x\rvert_\ell := \ell^{-v_\ell(x)}$の性質。
:::

ひとつの定数$G(1)$を場所ごとの許容捻り$\xi_\iota$で表した式`(56.1)`の両辺から不等式を引き出すには、有理数や代数的数の「すべての場所での大きさ」を釣り合わせる道具が必要になる。その土台となるのが**積公式**（product formula）である。

### 有理数体と代数体の積公式

まず有理数体$\mathbb{Q}$から始める。非零有理数$q = \pm a/b \in \mathbb{Q}^\times$（$a, b \in \mathbb{N}$）に対して、<!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->の素因数指数を$v_\ell(q) := \nu_\ell(a) - \nu_\ell(b) \in \mathbb{Z}$と拡張し、正規化$\ell$進絶対値を$\lvert q\rvert_\ell := \ell^{-v_\ell(q)}$（とくに$\lvert\ell\rvert_\ell = \frac{1}{\ell}$、$\lvert 0\rvert_\ell := 0$）と定める。無限素点の通常絶対値$\lvert q\rvert_\infty := \lvert q\rvert$を合わせると、$q$の素因数を渡る積は常に$1$になる。

次に拡大次数$s := [K : \mathbb{Q}]$の代数体$K$へ広げよう。任意の非零元$\alpha \in K^\times$は<!--ref:number-fields#lem-42-1|第{n}章 補題 {n}.1-->[第42章 補題 42.1](./ch42-number-fields-and-inert-primes.md#lem-42-1)<!--/ref--> (2)より$\alpha = \beta/\gamma$（$\beta, \gamma \in \mathcal{O}_K \setminus \{0\}$）と書け、非零素イデアル$\mathfrak{p} \subset \mathcal{O}_K$における$\alpha$の指数は、一意分解から分数表示によらず$v_{\mathfrak{p}}(\alpha) := v_{\mathfrak{p}}(\beta\mathcal{O}_K) - v_{\mathfrak{p}}(\gamma\mathcal{O}_K) \in \mathbb{Z}$と定まる。そこで有限素点の正規化絶対値を$\lvert\alpha\rvert_{\mathfrak{p}} := \mathrm{N}(\mathfrak{p})^{-v_{\mathfrak{p}}(\alpha)}$と定める。

無限素点側については、$K$の相異なる$s$個の埋め込み$K \hookrightarrow \mathbb{C}$のうち、実数体$\mathbb{R}$に値をもつ$r_1$個の実埋め込み$\tau_1, \dots, \tau_{r_1}$には指数$1$、残る$2r_2$個の非実埋め込みは複素共役対から$1$つずつ代表$\tau_{r_1 + 1}, \dots, \tau_{r_1 + r_2}$を選んで指数$2$を割り当てる（実素点各$1$、複素対各$2$）。この正規化で積公式を証明しよう。

<a id="lem-56-1"></a>
> **補題 56.1（有理数体と代数体の積公式）**
> 1. 任意の非零有理数$q \in \mathbb{Q}^\times$に対し、有限個を除き$\lvert q\rvert_\ell = 1$であり、
>
>    $$
>    \begin{aligned}
>    \lvert q\rvert_\infty \prod_{\ell \in \mathcal{P}} \lvert q\rvert_\ell &= 1, \\
>    \log\lvert q\rvert_\infty + \sum_{\ell \in \mathcal{P}} \log\lvert q\rvert_\ell &= 0
>    \end{aligned}
>    $$
>
>    が成り立つ。
> 2. 拡大次数$s = [K : \mathbb{Q}]$の代数体$K$の任意の非零元$\alpha \in K^\times$に対し、$K$の実埋め込み$\tau_1, \dots, \tau_{r_1}$と代表複素埋め込み$\tau_{r_1 + 1}, \dots, \tau_{r_1 + r_2}$（$r_1 + 2r_2 = s$）について
>
>    $$
>    \begin{aligned}
>    &\left(\prod_{v=1}^{r_1} \lvert\tau_v(\alpha)\rvert \prod_{w=1}^{r_2} \lvert\tau_{r_1 + w}(\alpha)\rvert^2\right) \\
>    &\qquad \cdot \prod_{\mathfrak{p}} \mathrm{N}(\mathfrak{p})^{-v_{\mathfrak{p}}(\alpha)} = 1
>    \end{aligned}
>    $$
>
>    が成り立つ。全埋め込み$\{\tau_u\}_{u=1}^s$および各素数$\ell \in \mathcal{P}$上の全埋め込み$\{\kappa_{\ell, u}\colon K \hookrightarrow \overline{\mathbb{Q}_\ell}\}_{u=1}^s$で書けば
>
>    $$
>    \begin{aligned}
>    &\left(\prod_{u=1}^s \lvert\tau_u(\alpha)\rvert\right)
>    \prod_{\ell \in \mathcal{P}}\left(\prod_{u=1}^s \lvert\kappa_{\ell, u}(\alpha)\rvert_\ell\right) = 1, \\
>    &\frac{1}{s}\sum_{u=1}^s \log\lvert\tau_u(\alpha)\rvert \\
>    &\qquad + \frac{1}{s}\sum_{\ell \in \mathcal{P}}\sum_{u=1}^s \log\lvert\kappa_{\ell, u}(\alpha)\rvert_\ell = 0
>    \end{aligned}
>    $$
>
>    となる。

**証明.** **(1)** $q = \pm a/b$（$a, b \in \mathbb{N}$）を素因数分解すると$a = \prod_{\ell \in \mathcal{P}} \ell^{\nu_\ell(a)}$、$b = \prod_{\ell \in \mathcal{P}} \ell^{\nu_\ell(b)}$（有限個を除き指数は$0$）であるから、$\lvert q\rvert_\infty = \prod_{\ell \in \mathcal{P}} \ell^{v_\ell(q)}$となる。$\lvert q\rvert_\ell = \ell^{-v_\ell(q)}$を掛ければ$\ell^{v_\ell(q)}\ell^{-v_\ell(q)} = 1$がすべての$\ell$で打ち消し合い、積は$1$、対数をとれば$0$になる。

**(2)** $\alpha = \beta/\gamma$（$\beta, \gamma \in \mathcal{O}_K \setminus \{0\}$）をとる。もし$\beta/\gamma = \beta'/\gamma'$なら$\beta\gamma' = \beta'\gamma$ゆえ、<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (1)の素イデアル分解の一意性より$v_{\mathfrak{p}}(\beta\mathcal{O}_K) - v_{\mathfrak{p}}(\gamma\mathcal{O}_K)$は表示に依らない。同定理(2), (3)と$\mathrm{N}_{K/\mathbb{Q}}$の乗法性から

$$
\begin{aligned}
\prod_{\mathfrak{p}} \mathrm{N}(\mathfrak{p})^{v_{\mathfrak{p}}(\alpha)}
&= \frac{\prod_{\mathfrak{p}} \mathrm{N}(\mathfrak{p})^{v_{\mathfrak{p}}(\beta\mathcal{O}_K)}}{\prod_{\mathfrak{p}} \mathrm{N}(\mathfrak{p})^{v_{\mathfrak{p}}(\gamma\mathcal{O}_K)}} \\
&= \frac{\mathrm{N}(\beta\mathcal{O}_K)}{\mathrm{N}(\gamma\mathcal{O}_K)} \\
&= \frac{\lvert\mathrm{N}_{K/\mathbb{Q}}(\beta)\rvert}{\lvert\mathrm{N}_{K/\mathbb{Q}}(\gamma)\rvert}
= \bigl\lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\bigr\rvert
\end{aligned}
$$

を得る。

一方、$\alpha$の$\mathbb{Q}$上の最小多項式を$m_\alpha(X) = X^d + \cdots + c_0 \in \mathbb{Q}[X]$とおく（$r := [K : \mathbb{Q}(\alpha)] = s/d \in \mathbb{N}$）。$m_\alpha(X)$は$\mathbb{Q}$上既約で標数$0$だから分離的であり、したがって$\mathbb{C}$上で相異なる$d$個の根$\alpha_1, \dots, \alpha_d \in \mathbb{C}$をもち、$\prod_{j=1}^d \alpha_j = (-1)^d c_0$を満たす。

各埋め込み$\mathbb{Q}(\alpha) \hookrightarrow \mathbb{C}$（$\alpha \mapsto \alpha_j$）が$K$全体へちょうど$r$通りに延長される理由を確認しよう。$\dim_{\mathbb{Q}(\alpha)} K = r < \infty$であるから、有限回の単拡大の塔$\mathbb{Q}(\alpha) = F_0 \subsetneq F_1 \subsetneq \cdots \subsetneq F_t = K$（$F_{i+1} = F_i(\beta_{i+1})$、各段次数$d_i := [F_{i+1} : F_i]$、$\prod_{i=0}^{t-1} d_i = r$）を作れる。各段の$\beta_{i+1}$の$F_i$上の最小多項式$g_i(X) \in F_i[X]$は標数$0$で既約ゆえ$g_i' \ne 0$かつ$\gcd(g_i, g_i') = 1$（分離的）であり、$F_i \hookrightarrow \mathbb{C}$の各埋め込みのもとで$\mathbb{C}$内に相異なる$d_i$個の根をもつため、延長は各段でちょうど$d_i$通り、塔全体で$\prod_{i=0}^{t-1} d_i = r$通りになる。したがって<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (1)より

$$
\begin{aligned}
\prod_{u=1}^s \tau_u(\alpha)
&= \left(\prod_{j=1}^d \alpha_j\right)^r \\
&= (-1)^s c_0^r
= \mathrm{N}_{K/\mathbb{Q}}(\alpha)
\end{aligned}
$$

となる。非実複素埋め込みでは$\lvert\overline{\tau_w(\alpha)}\rvert = \lvert\tau_w(\alpha)\rvert$ゆえ

$$
\begin{aligned}
\prod_{v=1}^{r_1}\lvert\tau_v(\alpha)\rvert \prod_{w=1}^{r_2}\lvert\tau_{r_1 + w}(\alpha)\rvert^2
&= \prod_{u=1}^s \lvert\tau_u(\alpha)\rvert \\
&= \bigl\lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\bigr\rvert
\end{aligned}
$$

となり、先の有限素点側の式の**逆数**$\prod_{\mathfrak{p}} \mathrm{N}(\mathfrak{p})^{-v_{\mathfrak{p}}(\alpha)} = \lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert^{-1}$と掛け合わせて第$1$の積公式を得る。

さらに各素数$\ell \in \mathcal{P}$と$\mathbb{Q}_\ell$の代数閉包$\overline{\mathbb{Q}_\ell}$についても、標数$0$の代数閉体への同じ単拡大の塔の議論から、$K \hookrightarrow \overline{\mathbb{Q}_\ell}$なる全$s$個の埋め込み$\kappa_{\ell, 1}, \dots, \kappa_{\ell, s}$の積は$\prod_{u=1}^s \kappa_{\ell, u}(\alpha) = \mathrm{N}_{K/\mathbb{Q}}(\alpha) \in \mathbb{Q}^\times$に等しい。<!--ref:cm-theta-behrend#def-50-2|第{n}章 定義 {n}.2-->[第50章 定義 50.2](./ch50-cm-theta-and-inert-divisibility.md#def-50-2)<!--/ref-->で$\overline{\mathbb{Q}_\ell} \subset \mathbb{C}_\ell$へ延長された正規化$\ell$進絶対値$\lvert\cdot\rvert_\ell$は乗法的であり、$\mathbb{Q}$上では通常の$\lvert\cdot\rvert_\ell$に一致するから、$\prod_{u=1}^s \lvert\kappa_{\ell, u}(\alpha)\rvert_\ell = \lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert_\ell$を得る。したがって$q := \mathrm{N}_{K/\mathbb{Q}}(\alpha) \in \mathbb{Q}^\times$に(1)を適用して

$$
\begin{aligned}
&\left(\prod_{u=1}^s \lvert\tau_u(\alpha)\rvert\right) \prod_{\ell \in \mathcal{P}}\left(\prod_{u=1}^s \lvert\kappa_{\ell, u}(\alpha)\rvert_\ell\right) \\
&\qquad = \lvert q\rvert_\infty \prod_{\ell \in \mathcal{P}} \lvert q\rvert_\ell \\
&\qquad = 1
\end{aligned}
$$

が従い、対数をとって$s$で割れば対数形の積公式も得る。$\blacksquare$

ガウス数体$K = \mathbb{Q}(i)$（$s = 2,\ r_1 = 0,\ r_2 = 1$）で手計算しよう。たとえば

$$
\alpha := \frac{(1 + i)^3(2 + i)^2}{3} \in \mathbb{Q}(i)^\times
$$

を展開すると$(1 + i)^3 = -2 + 2i$、$(2 + i)^2 = 3 + 4i$より$\alpha = \frac{-14 - 2i}{3}$となる。$\mathbb{Q}(i)$は無限素点が$1$個の複素対なので、通常絶対値そのものではなく**二乗**したノルム$\lvert\alpha\rvert^2 = \frac{(-14)^2 + (-2)^2}{9} = \frac{200}{9}$をとる。

一方、有限素点側は<!--ref:cm-fields-inert-primes#sec-43-1|第{n}章 §{n}.1-->[第43章 §43.1](./ch43-cm-fields-and-inert-primes.md#sec-43-1)<!--/ref-->で確かめた$3$通りの分解と照らし合わせて計算できる。素数$2$は$\mathfrak{p}_2 = (1 + i)$（$\mathrm{N}(\mathfrak{p}_2) = 2$）へ分岐するため$v_{\mathfrak{p}_2}(\alpha) = 3$で$\lvert\alpha\rvert_{\mathfrak{p}_2} = 2^{-3} = \frac{1}{8}$となる。

素数$3$は$\mathfrak{p}_3 = (3)$として不活性のまま残り、剰余次数$2$から絶対ノルム$\mathrm{N}(\mathfrak{p}_3) = 3^2 = 9$をもつため、$v_{\mathfrak{p}_3}(\alpha) = -1$より$\lvert\alpha\rvert_{\mathfrak{p}_3} = 9^1 = 9$となる。素数$5$は$\mathfrak{p}_5 = (2 + i)$と$\overline{\mathfrak{p}}_5 = (2 - i)$（各ノルム$5$）に分解し、$v_{\mathfrak{p}_5}(\alpha) = 2,\ v_{\overline{\mathfrak{p}}_5}(\alpha) = 0$から$\lvert\alpha\rvert_{\mathfrak{p}_5} = 5^{-2} = \frac{1}{25}$、$\lvert\alpha\rvert_{\overline{\mathfrak{p}}_5} = 1$である。

すべてを掛け合わせると

$$
\lvert\alpha\rvert^2 \cdot \lvert\alpha\rvert_{\mathfrak{p}_2} \cdot \lvert\alpha\rvert_{\mathfrak{p}_3} \cdot \lvert\alpha\rvert_{\mathfrak{p}_5}
= \frac{200}{9} \cdot \frac{1}{8} \cdot 9 \cdot \frac{1}{25} = 1
$$

となり、分岐・不活性・分解のすべてが調和して積公式が釣り合う（非単項イデアルを含む$\mathbb{Q}(\sqrt{-5})$での手計算は<!--ex:arithmetic-lower-bound#exr-56-2|問題 {n}.2-->[問題 56.2](../exercises/ex56.md#exr-56-2)<!--/ex-->で確かめる）。

---

<a id="sec-56-3"></a>
## §56.3 族の対数高さと結合不等式

::: prereq
### 代数体の最小多項式とノルム | <!--ref:number-fields#def-42-1|第{n}章 定義 {n}.1-->[第42章 定義 42.1](./ch42-number-fields-and-inert-primes.md#def-42-1)<!--/ref-->・<!--ref:number-fields#def-42-2|定義 {n}.2-->[定義 42.2](./ch42-number-fields-and-inert-primes.md#def-42-2)<!--/ref-->
代数体$K$の元の最小多項式、拡大次数$[K : \mathbb{Q}]$、およびノルム$\mathrm{N}_{K/\mathbb{Q}}(\alpha)$。

### $p$進整数環と$\overline{\mathbb{Q}_\ell}$上の$\ell$進絶対値 | <!--ref:hermitian-lattices#def-48-3|第{n}章 定義 {n}.3-->[第48章 定義 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-3)<!--/ref-->・<!--ref:cm-theta-behrend#def-50-2|第{n}章 定義 {n}.2-->[第50章 定義 50.2](./ch50-cm-theta-and-inert-divisibility.md#def-50-2)<!--/ref-->
$\ell$進整数環$\mathbb{Z}_\ell$の定義、分数体$\mathbb{Q}_\ell$、および$\overline{\mathbb{Q}_\ell}$上の正規化$\ell$進絶対値$\lvert\cdot\rvert_\ell$。

### 有理数体と代数体の積公式 | <!--ref:arithmetic-lower-bound#lem-56-1|§{n}.2 補題 {n}.1-->[§56.2 補題 56.1](#lem-56-1)<!--/ref-->
有理数体$\mathbb{Q}$の積公式$\log\lvert q\rvert_\infty + \sum_{\ell \in \mathcal{P}}\log\lvert q\rvert_\ell = 0$と代数体$K$の積公式。
:::

### 超越基底と同型の延長

補題 56.1 (2)に現れた代数体$K \subset \mathbb{C}$の各埋め込みを、$\mathbb{C}$の自己同型や体同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$全体へ延長する手順を明確にしておこう。この延長の存在には本書で証明を与えず、**ジェームズ・ミルン**（James S. Milne）の講義録 *Fields and Galois Theory*（[`[MilneFT22]`](../references/bibliography.md#bib-milneft22)）が与える任意の体拡大に対する標準結果、すなわち Theorem 6.6（p. 90、代数閉包への埋め込みと同型の延長）、Theorem 9.13（p. 116、超越基底の存在）、ならびに Proposition 9.16 および Remarks 9.17–9.18（p. 117、超越次数が等しい代数閉体間の体同型と$\mathbb{C}$の自己同型の存在）を用いる。

まず体$\mathbb{C}$と$\overline{\mathbb{Q}_\ell}$の濃度、および超越基底の濃度を連続体仮説を用いずに決定しよう。任意の無限体$F$上の非零の$1$変数多項式$f \in F[X] \setminus \{0\}$は係数の有限列で定まるため、その全体の濃度は$\sum_{d=0}^\infty \lvert F\rvert^{d+1} = \aleph_0 \cdot \lvert F\rvert = \lvert F\rvert$である。代数閉包$\overline{F}$の各元はいずれかの非零多項式の根であり、各々の根は有限個で$F \subseteq \overline{F}$だから、$\lvert\overline{F}\rvert = \lvert F\rvert$が成り立つ。

<!--ref:hermitian-lattices#def-48-3|第{n}章 定義 {n}.3-->[第48章 定義 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-3)<!--/ref-->の$\ell$進整数環$\mathbb{Z}_\ell$の元$(x_m)_{m=1}^\infty$は$\ell$進数字列$(d_0, d_1, \dots) \in \{0, \dots, \ell - 1\}^{\mathbb{Z}_{\ge 0}}$（$x_m \equiv \sum_{j=0}^{m-1} d_j \ell^j \pmod{\ell^m}$）と$1$対$1$に対応するため、$\lvert\mathbb{Z}_\ell\rvert = \ell^{\aleph_0} = 2^{\aleph_0}$であり、分数体$\mathbb{Q}_\ell = \bigcup_{k=0}^\infty \ell^{-k}\mathbb{Z}_\ell$の濃度も$2^{\aleph_0}$になる。これを無限体$F = \mathbb{Q}_\ell$に適用すると、その代数閉包の濃度は$\lvert\overline{\mathbb{Q}_\ell}\rvert = \lvert\mathbb{Q}_\ell\rvert = 2^{\aleph_0} = \lvert\mathbb{C}\rvert$となる。

次に任意の可算体$K_0$（$\lvert K_0\rvert = \aleph_0$）上の純超越拡大$K_0(B)$をとる。その任意の元は$B$の有限個の変数と$K_0$の有限個の係数で書けるため$\lvert K_0(B)\rvert \le \max(\aleph_0, \lvert B\rvert)$であり、同時に$K_0(B)$は$K_0$と$B$をともに含むから$\lvert K_0(B)\rvert = \max(\aleph_0, \lvert B\rvert)$である。無限体$F = K_0(B)$に上の事実を適用すれば、その代数閉包の濃度も$\lvert\overline{K_0(B)}\rvert = \max(\aleph_0, \lvert B\rvert)$に等しい。

素体$\mathbb{Q}$や任意の部分数体$K \subset \mathbb{C}$、および埋め込み$\tau\colon K \hookrightarrow \mathbb{C}$、$\kappa\colon K \hookrightarrow \overline{\mathbb{Q}_\ell}$の像$\tau(K), \kappa(K)$はいずれも可算体である。Theorem 9.13 により$\mathbb{C}/K$の超越基底$B$および$\mathbb{C}/\tau(K)$または$\overline{\mathbb{Q}_\ell}/\kappa(K)$の超越基底$B'$をとると、その代数閉包$\mathbb{C}$や$\overline{\mathbb{Q}_\ell}$の濃度が$2^{\aleph_0} > \aleph_0$であることから$\max(\aleph_0, \lvert B\rvert) = 2^{\aleph_0}$、すなわち$\lvert B\rvert = 2^{\aleph_0}$および$\lvert B'\rvert = 2^{\aleph_0}$が成り立つ（$\mathbb{C}/\mathbb{Q}$と$\overline{\mathbb{Q}_\ell}/\mathbb{Q}$についても同じ）。

したがって全単射$B \xrightarrow{\sim} B'$によって純超越拡大$K(B) \xrightarrow{\sim} \tau(K)(B')$（あるいは$\kappa(K)(B')$）の体同型が定まり、Proposition 9.16 および Remarks 9.17–9.18 により体同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$が存在し、さらに Theorem 6.6 によって$\sigma|_K = \tau$を満たす$\sigma \in \operatorname{Aut}(\mathbb{C})$や、$\iota|_K = \kappa$を満たす体同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$へ延長できる。

### 族の対数高さ上界と演算規則

この同型延長と積公式をそのまま複素数族の上へ載せた尺度が、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.HeightLe`にあたる次の定義である。以下、添字集合$\mathcal{I}$を素数$\ell \in \mathcal{P}$と体同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$の組$(\ell, \iota)$全体とする。抽象体としてはどの$\overline{\mathbb{Q}_\ell}$も$\mathbb{C}$と同型であり体の同型類だけから素数$\ell$は決まらないが、$\mathcal{I}$の元は組$(\ell, \iota)$であるため素数$\ell$を保持している。族の添字や$\iota \in \mathcal{I}$と書くときは組$(\ell, \iota) \in \mathcal{I}$を単に$\iota$と略記し、素数を取り出して明示するときに$(\ell, \iota) \in \mathcal{I}$と記す。

<a id="def-56-1"></a>
> **定義 56.1（族の対数高さ上界 $\mathrm{HeightLe}$）**
> 各$\iota = (\ell, \iota_{\mathrm{iso}}) \in \mathcal{I}$に対して複素数$Y_\iota \in \mathbb{C}$を対応させる族$Y = (Y_\iota)_{\iota \in \mathcal{I}}$と実数$c \in \mathbb{R}$に対し、**$Y$が対数高さ上界$c$を満たす**（記法：$\mathrm{HeightLe}(c, Y)$）とは、族$Y$全体には依存してよいが添字$(\ell, \iota_{\mathrm{iso}}) \in \mathcal{I}$ごとには取り替えられない共通の$H \in \mathbb{C}^\times$、実数$\alpha \in \mathbb{R}$、および各素数$\ell \in \mathcal{P}$に対する非負実数$h_\ell \ge 0$（有限個を除くすべてで$0$であるという仮定は置かない）が存在して、次の$3$条件を満たすことをいう。
>
> 1. すべての体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$に対して$\lvert\sigma(H)\rvert \le \exp(\alpha)$。
> 2. すべての組$(\ell, \iota) \in \mathcal{I}$に対して$\lvert\iota(H Y_\iota)\rvert_\ell \le \ell^{h_\ell}$。
> 3. 素数の任意の有限部分集合$T \subset \mathcal{P}$に対して$\alpha + \sum_{\ell \in T} h_\ell \log \ell \le c$。

定数族の対照的な$2$例で感覚を確かめよう。定数族$z = 2$に対して$H := \frac{1}{2} \in \mathbb{C}^\times$、$\alpha := -\log 2$、$h_\ell := 0$と選ぶと、全$\sigma$で$\lvert\sigma(1/2)\rvert = \frac{1}{2} = \exp(-\log 2)$、全$(\ell, \iota)$で$\lvert\iota(\frac{1}{2}\cdot 2)\rvert_\ell = 1 = \ell^0$となるため、$\mathrm{HeightLe}(-\log 2, 2)$が成り立つ。

一方、定数族$z = \frac{1}{2}$に対しては$H := 2$、$\alpha := \log 2$、$h_\ell := 0$（あるいは$H := 1,\ \alpha := 0,\ h_2 := 1,\ h_\ell := 0\ (\ell \ne 2)$）ととれば$\mathrm{HeightLe}(\log 2, 1/2)$を満たす。直後の定理 56.1 (2)（全$\sigma$で$\lvert\sigma(2)\rvert = 2$、$\lvert\sigma(1/2)\rvert = 1/2$）から、$-\log 2$と$+\log 2$はそれぞれ$2$と$1/2$に対する最小の上界である。このように通常のヴェイユ高さが等しい$2$と$1/2$であっても、$\mathrm{HeightLe}$の最小上界は逆符号になり、通常のヴェイユの高さとは異なる片側の尺度<!--mn:mn-56-2-->を与える。

::: margin mn-56-2 | ヴェイユの高さとの違い | 通常のヴェイユの高さとは異なる片側の尺度
通常のヴェイユ高さは各素点で$\max(1, \lvert\cdot\rvert_v)$の対数を和して常に非負になりますが、本節の尺度では$H$の無限素点側の縮小によって$\alpha < 0$や$c < 0$も自然に現れ、たとえば$z = 2$では最小上界が$-\log 2$、$z = 1/2$では$+\log 2$になります。
:::

後に何度も使う基本の演算規則をまとめて証明しておこう。

<a id="lem-56-2"></a>
> **補題 56.2（$\mathrm{HeightLe}$の基本演算規則）**
> 1. **単調性**：$\mathrm{HeightLe}(c, Y)$かつ$c \le c'$ならば$\mathrm{HeightLe}(c', Y)$。
> 2. **対数込み局所上界からの移行**：$H \in \mathbb{C}^\times$、$\alpha \in \mathbb{R}$、および実数列$(e_\ell)_{\ell \in \mathcal{P}} \subset \mathbb{R}$（負の項を含んでよい）が存在し、全$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\lvert\sigma(H)\rvert \le \exp(\alpha)$、全$(\ell, \iota) \in \mathcal{I}$で$\lvert\iota(H Y_\iota)\rvert_\ell \le \exp(e_\ell)$、かつ全有限集合$T \subset \mathcal{P}$で$\alpha + \sum_{\ell \in T} e_\ell \le c$ならば、$\mathrm{HeightLe}(c, Y)$が成り立つ。
> 3. **積と非負整数冪**：$\mathrm{HeightLe}(c_1, Y)$かつ$\mathrm{HeightLe}(c_2, Z)$ならば点ごとの積について$\mathrm{HeightLe}(c_1 + c_2, YZ)$が成り立つ。とくに任意の$k \in \mathbb{Z}_{\ge 0}$に対し$\mathrm{HeightLe}(c, Y) \implies \mathrm{HeightLe}(kc, Y^k)$である。
> 4. **一様有界な非零元の逆数**：$z \in \mathbb{C}^\times$と$A \in \mathbb{R}$について、全$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\lvert\sigma(z)\rvert \le \exp(A)$が成り立つならば、定数族$1/z$は$\mathrm{HeightLe}(A, 1/z)$を満たす。
> 5. **$\ell$と互いに素な正整数の有理数冪**：各$(\ell, \iota) \in \mathcal{I}$に$\ell \nmid q_\iota$なる正整数$q_\iota \in \mathbb{N}$、有理数$r_\iota = a_\iota/b_\iota \in \mathbb{Q}$（$a_\iota \in \mathbb{Z},\ b_\iota \in \mathbb{N}$）、および位数$L_\iota \in \mathbb{N}$の$1$の冪根$\zeta_\iota \in \mathbb{C}^\times$（$\zeta_\iota^{L_\iota} = 1$；冪根因子が無いときは$\zeta_\iota = 1,\ L_\iota = 1$）が与えられ、正の実数冪$q_\iota^{r_\iota} > 0$を用いて$Y_\iota = \zeta_\iota q_\iota^{r_\iota}$と表されるとき、$\mathrm{HeightLe}(0, Y)$が成り立つ。

**証明.** **(1)** 定義 56.1 (3)の右辺$c$を$c'$に取り替えるだけで明らかである。

**(2)** 各素数$\ell \in \mathcal{P}$に対し$h_\ell := \frac{\max(e_\ell, 0)}{\log \ell} \ge 0$とおく（$\log\ell > 0$）。任意の$(\ell, \iota) \in \mathcal{I}$で$e_\ell \le \max(e_\ell, 0) = h_\ell \log\ell$ゆえ$\lvert\iota(H Y_\iota)\rvert_\ell \le \exp(e_\ell) \le \ell^{h_\ell}$である。また任意の有限集合$T \subset \mathcal{P}$に対し$T_+ := \{\ell \in T : e_\ell > 0\} \subseteq T$も有限集合であるから、仮定を$T_+$に適用して

$$
\alpha + \sum_{\ell \in T} h_\ell \log \ell
= \alpha + \sum_{\ell \in T_+} e_\ell
\le c
$$

を得る。

**(3)** $(H_1, \alpha_1, (h_{1, \ell}))$と$(H_2, \alpha_2, (h_{2, \ell}))$をそれぞれの証人とすると、$H := H_1 H_2 \in \mathbb{C}^\times$、$\alpha := \alpha_1 + \alpha_2$、$h_\ell := h_{1, \ell} + h_{2, \ell} \ge 0$について$\lvert\sigma(H)\rvert = \lvert\sigma(H_1)\rvert\lvert\sigma(H_2)\rvert \le \exp(\alpha_1 + \alpha_2)$、$\lvert\iota(H Y_\iota Z_\iota)\rvert_\ell \le \ell^{h_{1, \ell} + h_{2, \ell}}$、さらに任意の有限$T \subset \mathcal{P}$で

$$
\begin{aligned}
\alpha + \sum_{\ell \in T} h_\ell \log \ell
&= \left(\alpha_1 + \sum_{\ell \in T} h_{1, \ell}\log\ell\right) + \left(\alpha_2 + \sum_{\ell \in T} h_{2, \ell}\log\ell\right) \\
&\le c_1 + c_2
\end{aligned}
$$

となる。$k = 0$のときは$H = 1, \alpha = 0, h_\ell = 0$が$\mathrm{HeightLe}(0, 1)$を与え、$k \ge 1$は積を$k$回繰り返して従う。

**(4)** $H := z \in \mathbb{C}^\times$、$\alpha := A$、$h_\ell := 0$とおく。すべての$\sigma$で$\lvert\sigma(H)\rvert = \lvert\sigma(z)\rvert \le \exp(A)$、すべての$(\ell, \iota)$で$\lvert\iota(H \cdot z^{-1})\rvert_\ell = \lvert 1\rvert_\ell = 1 = \ell^0$、すべての有限$T$で$A + \sum_{\ell \in T} 0 = A$となる。

**(5)** $H := 1,\ \alpha := 0,\ h_\ell := 0$とおく。$\lvert\sigma(1)\rvert = 1 = \exp(0)$が成り立つ。固定した$(\ell, \iota) \in \mathcal{I}$に対して$a := a_\iota \in \mathbb{Z},\ b := b_\iota \in \mathbb{N},\ L := L_\iota \in \mathbb{N}$とおくと、$\zeta_\iota^{bL} = 1$かつ$(q_\iota^{a/b})^{bL} = q_\iota^{aL}$ゆえ直接

$$
Y_\iota^{bL} = \zeta_\iota^{bL}(q_\iota^{a/b})^{bL} = q_\iota^{aL}
$$

が成立する。$\ell \nmid q_\iota$より$\lvert\iota(q_\iota)\rvert_\ell = 1$であるから$\lvert\iota(Y_\iota)\rvert_\ell^{bL} = \lvert\iota(q_\iota)\rvert_\ell^{aL} = 1$となり、$bL \ge 1$と非負性から$\lvert\iota(Y_\iota)\rvert_\ell = 1 = \ell^0$を得る。$\blacksquare$

### 定数族$1$の高さ非負性と結合不等式

ここで本節の主定理を導こう。[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New/Reduction/Lattices/Heights.lean`では、定数族$1$が$\mathrm{HeightLe}(c, 1)$を満たせば$0 \le c$となる命題`New.HeightLe.nonneg_of_one`と、定数族$z \ne 0$に対する結合定理`New.HeightLe.neg_le_of_norm_map_le`が証明されている。次の定理では、補題 56.1と`[MilneFT22]`の同型延長を用いてこの$2$つの命題を証明する。

<a id="thm-56-1"></a>
> **定理 56.1（定数族$1$の高さ非負性と非零定数族の結合不等式）**
> 1. 実数$c \in \mathbb{R}$に対し、定数族$1$が$\mathrm{HeightLe}(c, 1)$を満たすならば$0 \le c$である。
> 2. 非零複素数$z \in \mathbb{C}^\times$および実数$c, A \in \mathbb{R}$に対し、定数族$z$が$\mathrm{HeightLe}(c, z)$を満たし、かつすべての体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$について$\lvert\sigma(z)\rvert \le \exp(A)$が成り立つならば、
>
>    $$
>    0 \le A + c
>    \tag{56.2}
>    $$
>
>    が成立する。

**証明.** **(1)** $\mathrm{HeightLe}(c, 1)$の証人$(H, \alpha, (h_\ell))$をとる。まず$H$が$\mathbb{Q}$上代数的であることを示す。

背理法により$H$が$\mathbb{Q}$上超越的であると仮定する。[`[MilneFT22]`](../references/bibliography.md#bib-milneft22) Theorem 9.13（p. 116）を拡大$\mathbb{C}/\mathbb{Q}(H)$に適用し、超越基底$B_0$を選べば、$B := \{H\} \sqcup B_0$は$\mathbb{C}/\mathbb{Q}$の超越基底になる。ここで正整数$N \in \mathbb{N}$を$N > \lvert H\rvert + \exp(\alpha)$を満たすように選ぶと、$H + N$は$\mathbb{Q}(B_0)$上超越的であり$\mathbb{Q}(H, B_0) = \mathbb{Q}(H + N, B_0)$が成り立つ。

したがって$H \mapsto H + N$とし$B_0$の各元を固定する写像は$\mathbb{Q}(B)$の自己同型を与え、[`[MilneFT22]`](../references/bibliography.md#bib-milneft22) Theorem 6.6（p. 90）により$\sigma(H) = H + N$を満たす体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$に延長される。しかし

$$
\lvert\sigma(H)\rvert = \lvert H + N\rvert \ge N - \lvert H\rvert > \exp(\alpha)
$$

となり、定義 56.1 (1)に矛盾する。よって$H$は$\mathbb{Q}$上代数的である。なお[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Lib/General/NumberTheory/PadicLimitsValuation.lean`（L50–64）にある`New.isAlgebraic_of_norm_complexToCp_le`は固定した任意の素数に対して証明されており、代数的数全体の集合が可算であることからその補集合の稠密性によってノルムが与えられた上界を超える超越元をとり、両側の多項式評価が一致する体同型を構成して矛盾を導いている。`New.HeightLe.nonneg_of_one`ではこれを素数$2$に適用している。

$H \in \mathbb{C}^\times$が$\mathbb{Q}$上代数的であるため、$K := \mathbb{Q}(H) \subset \mathbb{C}$は拡大次数$s := [K : \mathbb{Q}] \ge 1$の代数体になる。ノルム$q := \mathrm{N}_{K/\mathbb{Q}}(H) \in \mathbb{Q}^\times$をとり、補題 56.1 (2)で用いた$K$の$s$個の複素埋め込み$\tau_1, \dots, \tau_s\colon K \hookrightarrow \mathbb{C}$および各素数$\ell \in \mathcal{P}$上の$s$個の埋め込み$\kappa_{\ell, 1}, \dots, \kappa_{\ell, s}\colon K \hookrightarrow \overline{\mathbb{Q}_\ell}$を考える。

前項で述べた延長手続きにより、各$\tau_u$は$\sigma_u|_K = \tau_u$なる$\sigma_u \in \operatorname{Aut}(\mathbb{C})$へ、各$\kappa_{\ell, u}$は$\iota_{\ell, u}|_K = \kappa_{\ell, u}$なる体同型$\iota_{\ell, u}\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$へ延長できる。したがって$\lvert\tau_u(H)\rvert = \lvert\sigma_u(H)\rvert \le \exp(\alpha)$および$\lvert\kappa_{\ell, u}(H)\rvert_\ell = \lvert\iota_{\ell, u}(H)\rvert_\ell \le \ell^{h_\ell}$が成り立ち、$u = 1, \dots, s$について掛け合わせれば

$$
\begin{aligned}
\lvert q\rvert_\infty &= \prod_{u=1}^s \lvert\tau_u(H)\rvert \le \exp(s\alpha), \\
\lvert q\rvert_\ell &= \prod_{u=1}^s \lvert\kappa_{\ell, u}(H)\rvert_\ell \le \ell^{s h_\ell}
\end{aligned}
$$

すなわち$\log\lvert q\rvert_\infty \le s\alpha$および$\log\lvert q\rvert_\ell \le s h_\ell \log \ell$を得る。

いま$q \in \mathbb{Q}^\times$の素因数からなる有限集合$T_q := \{\ell \in \mathcal{P} : v_\ell(q) \ne 0\}$をとれば、$T_q$の外で$\log\lvert q\rvert_\ell = 0$である。補題 56.1 (1)の有理数の積公式と定義 56.1 (3)を適用すると

$$
\begin{aligned}
0 &= \log\lvert q\rvert_\infty + \sum_{\ell \in T_q} \log\lvert q\rvert_\ell \\
&\le s\alpha + \sum_{\ell \in T_q} s h_\ell \log \ell \\
&= s\left(\alpha + \sum_{\ell \in T_q} h_\ell \log \ell\right)
\le s c
\end{aligned}
$$

となる。$s \ge 1$で割って$0 \le c$を得る。

**(2)** 補題 56.2 (4)により定数族$1/z$は$\mathrm{HeightLe}(A, 1/z)$を満たす。これと仮定$\mathrm{HeightLe}(c, z)$に補題 56.2 (3)を適用すれば定数族$1 = z \cdot (1/z)$が$\mathrm{HeightLe}(A + c, 1)$を満たすことが従い、(1)より$0 \le A + c$を得る。$\blacksquare$

式`(56.2)`の仮定において「$1$つの通常絶対値$\lvert z\rvert \le \exp(A)$」ではなく「すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\lvert\sigma(z)\rvert \le \exp(A)$」を課す意味を、代数的整数$z_n := (1 - \sqrt{2})^n$（$n \ge 1$）で確かめよう。モニック整数係数多項式$X^d + \sum_{j=0}^{d-1} c_j X^j \in \mathbb{Z}[X]$（$d \ge 1$）の任意の根$z$は、すべての$(\ell, \iota) \in \mathcal{I}$で$\lvert\iota(z)\rvert_\ell \le 1$を満たす。実際、もし$x := \iota(z)$が$\lvert x\rvert_\ell > 1$ならば、$\lvert c_j\rvert_\ell \le 1$と超距離の三角不等式より下位項の和は$\lvert\sum_{j=0}^{d-1} c_j x^j\rvert_\ell \le \lvert x\rvert_\ell^{d-1} < \lvert x^d\rvert_\ell$となり、$x^d + \sum_{j=0}^{d-1} c_j x^j = 0$に矛盾するからである。

よって$z_n \in \mathbb{Z}[\sqrt{2}]$（$(X - (1 - \sqrt{2}))(X - (1 + \sqrt{2})) = X^2 - 2X - 1$からその冪$z_n$も代数的整数）は$H = 1, \alpha = 0, h_\ell = 0$として$\mathrm{HeightLe}(0, z_n)$を満たす。もし恒等埋め込みでの絶対値$\lvert z_n\rvert = (\sqrt{2} - 1)^n$だけで$A_n = n\log(\sqrt{2} - 1) < 0$をとれるなら$A_n + 0 < 0$となって式`(56.2)`に反する。しかし$\sqrt{2} \mapsto -\sqrt{2}$を含む自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$に対しては$\lvert\sigma(z_n)\rvert = (1 + \sqrt{2})^n > 1$となるため、全$\sigma$に一様な上界は$A_n = n\log(1 + \sqrt{2}) > 0$となり、$A_n + c \ge 0$が正しく保たれるのである。

---

<a id="sec-56-4"></a>
## §56.4 二つの整化とひとつの定数

::: prereq
### 複素グラム行列式と小行列式展開 | <!--ref:gram-upper-bound#thm-54-1|第{n}章 定理 {n}.1-->[第54章 定理 54.1](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-1)<!--/ref-->
表現行列の小行列式によるグラム行列式の展開公式(54.1)と線形従属判定。

### 混合グラム行列と余体積上界 | <!--ref:gram-upper-bound#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-2)<!--/ref-->・<!--ref:gram-upper-bound#lem-54-1|補題 {n}.1-->[補題 54.1](./ch54-inert-factor-extraction-and-gram-upper-bound.md#lem-54-1)<!--/ref-->
体自己同型$\sigma$で$\Theta_1 y$を移した行列$G_\sigma(y)$の条件$\mathrm{CovolumeLe}(y, c)$と、混合グラム行列による$\lvert\sigma(\det G_{\mathrm{id}}(y))\rvert \le \exp(c)$の評価。

### 同時整化指数の上界 | <!--ref:gram-upper-bound#def-54-3|第{n}章 定義 {n}.3-->[第54章 定義 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-3)<!--/ref-->
すべての組$(\ell, \iota) \in \mathcal{I}$で許容捻りを同時に整化する行結合行列の行列式評価$\mathrm{IndexLe}(y, \delta)$。

### 基底補充によるグラム行列式の比 | <!--ref:arithmetic-lower-bound#prop-56-1|§{n}.1 命題 {n}.1-->[§56.1 命題 56.1](#prop-56-1)<!--/ref-->
一次独立な組$y$を補充列$z$で基底$w = (y, z)$に延長したときの等式$G(1) = G(\xi)Z(1)/Z(\xi)$。

### 族の高さと非零定数族の結合不等式 | <!--ref:arithmetic-lower-bound#lem-56-2|§{n}.3 補題 {n}.2-->[§56.3 補題 56.2](#lem-56-2)<!--/ref-->・<!--ref:arithmetic-lower-bound#thm-56-1|定理 {n}.1-->[定理 56.1](#thm-56-1)<!--/ref-->
$\mathrm{HeightLe}$の演算規則と、一様上界$\lvert\sigma(z)\rvert \le \exp(A)$をもつ定数族に対する$0 \le A + c$。
:::

材料はすべて揃った。本節では、<!--ref:gram-upper-bound#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-2)<!--/ref-->の$\mathrm{CovolumeLe}(y, c)$および<!--ref:gram-upper-bound#def-54-3|定義 {n}.3-->[定義 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-3)<!--/ref-->の$\mathrm{IndexLe}(y, \delta)$と、補充列の条件から定数$G(1)$の無限素点側・有限素点側の双方を抑え、定数$c + 2\delta$に対する抽象下界不等式を証明する。

### 共役合成$\iota'$と同時整化の噛み合わせ

まず$\ell$進側の整化を正確に追おう。各組$(\ell, \iota) \in \mathcal{I}$に対し、$\ell \nmid q(\xi_\iota)$を満たす許容捻り$\xi_\iota$が$1$つ選ばれているとする（同じ素数$\ell$の上であっても、同型$\iota$ごとに異なる$\xi_\iota$を選んでよい）。

ここで内積$\langle \phi', \phi \rangle_{\mathcal{H}_\xi'}$が第$1$変数について**複素共役線形**である点に注意しよう。スカラー$a, b \in \mathbb{C}$を掛けて内積$\langle a\phi', b\phi \rangle_{\mathcal{H}_\xi'} = \overline{a}b\langle \phi', \phi \rangle_{\mathcal{H}_\xi'}$をとり、さらに$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$で送ると、第$1$変数のスカラー$a$には合成写像

$$
\iota'(a) := \iota(\overline{a}) \qquad (a \in \mathbb{C})
$$

が作用する。複素共役と体同型$\iota$の合成であるため、$\iota'\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$もまた同じ素数$\ell$の上の体同型であり、$(\ell, \iota') \in \mathcal{I}$をなす。

一般には$\lvert\iota(\gamma)\rvert_\ell$と$\lvert\iota'(\gamma)\rvert_\ell = \lvert\iota(\overline{\gamma})\rvert_\ell$を等しいと置くことはできない。たとえば$\ell = 5$とガウス整数$\gamma := 2 + i$（$\overline{\gamma} = 2 - i$）を考えると、$(2 + i)(2 - i) = 5$ゆえ

$$
\lvert\iota(2 + i)\rvert_5 \cdot \lvert\iota'(2 + i)\rvert_5
= \lvert\iota(2 + i)\rvert_5 \cdot \lvert\iota(2 - i)\rvert_5
= \lvert 5\rvert_5 = \frac{1}{5}
$$

となる。$2 \pm i$は$X^2 - 4X + 5 = 0$の根ゆえともに$5$進絶対値が$1$以下である一方、両者の差$(2 + i) - (2 - i) = 2i$は$(2i)^4 = 16$より$\lvert\iota(2i)\rvert_5 = 1$の単元である。したがって超距離の三角不等式から$2 + i$と$2 - i$の双方が非単元（絶対値$< 1$）にはなれず、一方だけが絶対値$\frac{1}{5}$の非単元、他方は絶対値$1$の単元になる。

このように$(\ell, \iota)$と$(\ell, \iota')$で$\ell$進整性の条件が異なり得るが、<!--ref:gram-upper-bound#def-54-3|第{n}章 定義 {n}.3-->[第54章 定義 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-3)<!--/ref-->の$\mathrm{IndexLe}(y, \delta)$は、各素数$\ell$に共通の非負実数$e_\ell \ge 0$（任意の有限集合$T \subset \mathcal{P}$で$\sum_{\ell \in T} e_\ell \log \ell \le \delta$）のもとで各組ごとに以下の同時整化行列が存在することを主張している。したがって同じ素数$\ell$の上にある$2$つの組$(\ell, \iota)$と$(\ell, \iota')$に対して、行結合を別々に選んでよい<!--mn:mn-56-3-->。

::: margin mn-56-3 | 二つの埋め込みの行結合 | 行結合を別々に選んでよい
$u$と$u'$が偶然一致する場合も妨げられませんが、一般に一致を要請することはできません。第$2$変数側を$\iota$で整にする行結合$u$と、第$1$変数側を$\iota'$で整にする行結合$u'$を、それぞれ$(\ell, \iota)$と$(\ell, \iota')$で別々に選べます。
:::

具体的には、$\mathrm{IndexLe}(y, \delta)$により、$(\ell, \iota)$に対しては$\mathcal{O}_\iota := \{a \in \mathbb{C} : \lvert\iota(a)\rvert_\ell \le 1\}$上の行列$u \in M_n(\mathcal{O}_\iota) \cap \mathrm{GL}_n(\mathbb{C})$で$\lvert\iota(\det u)\rvert_\ell \ge \ell^{-e_\ell}$を満たすものが存在し、$\ell \nmid q(\tilde{\xi})$なる**すべての**許容捻り$\tilde{\xi}$について行結合$\sum_{b=1}^n u_{jb}\Theta_{\tilde{\xi}} y_b$が$\iota$-整になる。同様に$(\ell, \iota')$に対しては、$\mathcal{O}_{\iota'} := \{a \in \mathbb{C} : \lvert\iota'(a)\rvert_\ell \le 1\}$上の行列$u' \in M_n(\mathcal{O}_{\iota'}) \cap \mathrm{GL}_n(\mathbb{C})$で$\lvert\iota'(\det u')\rvert_\ell \ge \ell^{-e_\ell}$を満たすものが存在し、$\ell \nmid q(\tilde{\xi})$なる**すべての**許容捻り$\tilde{\xi}$について行結合$\sum_{a=1}^n u'_{ia}\Theta_{\tilde{\xi}} y_a$が$\iota'$-整になる。

ここで肝心なのは、$\iota'$用の$u'$であっても$(\ell, \iota')$が同じ素数$\ell$の上にあるため条件$\ell \nmid q(\xi_\iota)$を共有し、**両側の変数に同じ許容捻り$\xi := \xi_\iota$**を同時に適用して、単一の内積空間$\mathcal{H}_{\xi_\iota}'$の上で対にできる点である。

そして標的空間の格子の内積が整性を保つ根拠として、本書では[`[Ser26]`](../references/bibliography.md#bib-ser26)の抽象構造`New.TwistedLattice`が課す要件`norm_inner_le_one`を標的空間に対して証明した宣言`New.Data.targetLattice`（同資料`New/Reduction/IntegralTargetForms.lean` L64–78）の結果を用いる。これは、終点空間の類和内積で最終レベルの安定化群の位数が$1$であることから、$\ell \nmid q(\xi)$を満たす許容捻り$\xi$と$(\ell, \iota) \in \mathcal{I}$において、第$1$引数$\phi' \in \mathcal{H}_\xi'$が$\iota'$-整かつ第$2$引数$\phi \in \mathcal{H}_\xi'$が$\iota$-整ならば、内積$\langle \phi', \phi \rangle_{\mathcal{H}_\xi'} \in \mathbb{C}$が$\lvert\iota(\langle \phi', \phi \rangle_{\mathcal{H}_\xi'})\rvert_\ell \le 1$を満たすという定理である。

### 抽象下界不等式の導出

上記の`New.Data.targetLattice`（`norm_inner_le_one`）の結果を前提とし、それ以外のすべての段階を本節で証明して、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.TwistedLattice.covolume_add_index_nonneg`にあたる次の結合定理を導く。

<a id="thm-56-2"></a>
> **定理 56.2（同時整化と補充列・鎖の比からの抽象下界不等式）**
> 固定した補助データ$D$の標的空間$\mathcal{H}_0$（$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）において、一次独立な$n$本のベクトルの組$y = (y_1, \dots, y_n)$（$0 \le n \le d_T$）が$\mathrm{CovolumeLe}(y, c)$および$\mathrm{IndexLe}(y, \delta)$（$c, \delta \in \mathbb{R}$）を満たすとする。さらに$n' := d_T - n$本の補充列$z = (z_1, \dots, z_{n'})$が$w = (y, z)$を$\mathcal{H}_0$の基底にし、許容捻りごとの非零複素数$\gamma(\xi) \in \mathbb{C}^\times$、実数$B_s, B_d, B_v \in \mathbb{R}$、および各$\iota = (\ell, \iota_{\mathrm{iso}}) \in \mathcal{I}$に対する$\ell \nmid q(\xi_\iota)$なる許容捻り$\xi_\iota$が存在して次を満たすと仮定する。
>
> 1. **補充列の局所整性**：すべての$(\ell, \iota) \in \mathcal{I}$、$\ell \nmid q(\xi)$を満たすすべての許容捻り$\xi$、および各$1 \le k \le n'$について、$\gamma(\xi)\Theta_\xi z_k$は$\iota$-整である。
> 2. **補充列の無限素点ノルム上界**：すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$と各$1 \le k \le n'$について、$\sigma$で移した像のノルム二乗が$\lVert\Theta_1 z_k\rVert_\sigma^2 \le \exp(B_s)$を満たす。
> 3. **補充スカラーと鎖の行列式比の高さ上界**：族$\bigl(\lvert\gamma(\xi_\iota)\rvert^{-2}\bigr)_{\iota \in \mathcal{I}}$が$\mathrm{HeightLe}(B_d, \cdot)$を満たし、かつ族$\bigl(Z(1)/Z(\xi_\iota)\bigr)_{\iota \in \mathcal{I}}$が$\mathrm{HeightLe}(B_v, \cdot)$を満たす。
>
> このとき次の不等式が成り立つ。
>
> $$
> 0 \le c + 2\delta + n'(B_s + B_d) + B_v
> \tag{56.3}
> $$

**証明.** 境界の場合、$n = 0$（$n' = d_T,\ w = z$、$y$が空）のときは$0 \times 0$空行列の行列式により$\det u = \det u' = 1$かつ$\det G_\tau(y) = 1 \le \exp(c)$であり、$n' = 0$（$n = d_T,\ w = y$、補充列$z$が空）のときは補充列側の$0 \times 0$ブロックの行列式・空積・$0$乗の空冪をすべて$1$と規約すれば、以下の議論がそのまま通る。

**段階1（非アルキメデス側と$\lvert\gamma(\xi_\iota)\rvert^{2n'} G(\xi_\iota)$の高さ上界）**
任意の$(\ell, \iota) \in \mathcal{I}$を固定し、$\xi := \xi_\iota$、$\gamma := \gamma(\xi) \in \mathbb{C}^\times$とおく。$\mathrm{IndexLe}(y, \delta)$により素数$\ell$にのみ依存する非負実数$e_\ell \ge 0$（全有限集合$T \subset \mathcal{P}$で$\sum_{\ell \in T} e_\ell \log \ell \le \delta$）が存在し、$(\ell, \iota)$に対して$u \in M_n(\mathcal{O}_\iota) \cap \mathrm{GL}_n(\mathbb{C})$、$(\ell, \iota')$（$\iota'(a) = \iota(\overline{a})$）に対して$u' \in M_n(\mathcal{O}_{\iota'}) \cap \mathrm{GL}_n(\mathbb{C})$をとれて、

$$
\begin{aligned}
\lvert\iota(\det u)\rvert_\ell &\ge \ell^{-e_\ell}, \\
\lvert\iota'(\det u')\rvert_\ell &\ge \ell^{-e_\ell}
\end{aligned}
$$

を満たす。これらに$\gamma I_{n'}$を並べてブロック対角行列$v := \operatorname{diag}(u, \gamma I_{n'})$および$v' := \operatorname{diag}(u', \gamma I_{n'})$を作り、変換後のベクトル列$f = (f_1, \dots, f_{d_T})$と$f' = (f'_1, \dots, f'_{d_T})$を次で定める。

$$
\begin{aligned}
f_i &:= \sum_{b=1}^n u_{ib}\,\Theta_\xi y_b && (1 \le i \le n), \\
f_{n+k} &:= \gamma\,\Theta_\xi z_k && (1 \le k \le n'), \\
f'_i &:= \sum_{a=1}^n u'_{ia}\,\Theta_\xi y_a && (1 \le i \le n), \\
f'_{n+k} &:= \gamma\,\Theta_\xi z_k && (1 \le k \le n').
\end{aligned}
$$

$\ell \nmid q(\xi)$が成り立つため、$\mathrm{IndexLe}(y, \delta)$から各$f_i$（$1 \le i \le n$）は$\iota$-整、各$f'_i$（$1 \le i \le n$）は$\iota'$-整である。また仮定(1)を$(\ell, \iota)$と$(\ell, \iota')$の双方（同じ素数$\ell$ゆえ条件$\ell \nmid q(\xi)$が共通に成り立つ）に適用すると、$f_{n+k}$は$\iota$-整かつ$f'_{n+k}$は$\iota'$-整である。

したがって`New.Data.targetLattice`（`norm_inner_le_one`）により、混合グラム行列$M := \bigl(\langle f'_i, f_j \rangle_{\mathcal{H}_\xi'}\bigr)_{1 \le i, j \le d_T}$のすべての成分が$\lvert\iota(M_{ij})\rvert_\ell \le 1$を満たす。行列式のライプニッツ展開$\det M = \sum_{\pi \in S_{d_T}} \operatorname{sgn}(\pi)\prod_{i=1}^{d_T} M_{i, \pi(i)}$に準同型$\iota$と非アルキメデス三角不等式を適用すると、$\lvert\iota(\det M)\rvert_\ell \le 1$が従う。

一方、内積の半双線形性（第$1$変数共役線形・第$2$変数線形）から行列として$M = \overline{v'}\,\operatorname{Gram}(\Theta_\xi w)\,v^{\mathsf{T}}$が成り立つため、複素数体$\mathbb{C}$の内部で

$$
\begin{aligned}
\det M
&= \overline{\det v'}\,\det\operatorname{Gram}(\Theta_\xi w)\,\det v \\
&= \overline{\det u'}\,\det u\,(\overline{\gamma}\gamma)^{n'} G(\xi) \\
&= \overline{\det u'}\,\det u\,\bigl(\lvert\gamma\rvert^{2n'} G(\xi)\bigr)
\end{aligned}
$$

を得る（ここで$\lvert\gamma\rvert^2 = \overline{\gamma}\gamma$は複素数のまま$\iota$で送り、$\lvert\iota(\overline{\gamma})\rvert_\ell$と$\lvert\iota(\gamma)\rvert_\ell$が等しいとは仮定しない）。$\iota(\overline{\det u'}) = \iota'(\det u')$および$\lvert\iota(\det u)\rvert_\ell,\ \lvert\iota'(\det u')\rvert_\ell \ge \ell^{-e_\ell} > 0$を用いて両辺を割ると

$$
\begin{aligned}
\bigl\lvert\iota\bigl(\lvert\gamma(\xi_\iota)\rvert^{2n'} G(\xi_\iota)\bigr)\bigr\rvert_\ell
&= \frac{\lvert\iota(\det M)\rvert_\ell}{\lvert\iota'(\det u')\rvert_\ell\,\lvert\iota(\det u)\rvert_\ell} \\
&\le \ell^{2e_\ell}
\end{aligned}
$$

がすべての$(\ell, \iota) \in \mathcal{I}$で成り立つ。よって$H := 1 \in \mathbb{C}^\times,\ \alpha := 0,\ h_\ell := 2e_\ell \ge 0$をとれば$\alpha + \sum_{\ell \in T} h_\ell \log\ell \le 2\delta$となり、族$\bigl(\lvert\gamma(\xi_\iota)\rvert^{2n'} G(\xi_\iota)\bigr)_{\iota \in \mathcal{I}}$は$\mathrm{HeightLe}(2\delta, \cdot)$を満たす（行列$v, v'$がブロック下三角でも同じ評価が成り立つことは<!--ex:arithmetic-lower-bound#exr-56-3|問題 {n}.3-->[問題 56.3](../exercises/ex56.md#exr-56-3)<!--/ex--> (2)で確かめる）。

**段階2（定数族$G(1)$の高さ上界）**
<!--ref:arithmetic-lower-bound#prop-56-1|§{n}.1 命題 {n}.1-->[§56.1 命題 56.1](#prop-56-1)<!--/ref--> (2)の式`(56.1)`において$\xi = \xi_\iota$とおき、$\gamma(\xi_\iota) \ne 0$から定まる$\lvert\gamma(\xi_\iota)\rvert^{2n'}$とその逆数$\bigl(\lvert\gamma(\xi_\iota)\rvert^{-2}\bigr)^{n'}$を掛け合わせると、すべての$\iota \in \mathcal{I}$で

$$
\begin{aligned}
G(1)
&= \Bigl(\lvert\gamma(\xi_\iota)\rvert^{2n'} G(\xi_\iota)\Bigr) \\
&\qquad \cdot \Bigl(\lvert\gamma(\xi_\iota)\rvert^{-2}\Bigr)^{n'}
  \cdot \frac{Z(1)}{Z(\xi_\iota)}
\end{aligned}
\tag{56.4}
$$

という恒等式が得られる。右辺の第$1$因子は段階1より$\mathrm{HeightLe}(2\delta, \cdot)$、第$2$因子と第$3$因子は仮定(3)と補題 56.2 (3)よりそれぞれ$\mathrm{HeightLe}(n' B_d, \cdot)$および$\mathrm{HeightLe}(B_v, \cdot)$を満たす。したがって補題 56.2 (3)により、非零定数族$G(1) > 0$は$\mathrm{HeightLe}(2\delta + n' B_d + B_v, G(1))$を満たす。

**段階3（アルキメデス側と全共役の一様上界）**
任意の体自己同型$\tau \in \operatorname{Aut}(\mathbb{C})$に対し、$\tau$で座標を移した列ベクトル$z_\tau(w_1), \dots, z_\tau(w_{d_T}) \in \mathbb{C}^K$（<!--ref:gram-upper-bound#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-2)<!--/ref-->）のグラム行列$G_\tau(w)$を考える。まず$z_\tau(w_1), \dots, z_\tau(w_{d_T})$が$\mathbb{C}$上一次独立である理由を確かめよう。$w$は$\mathcal{H}_0$の基底で$\Theta_1$は単射ゆえ$z(w_1), \dots, z(w_{d_T}) \in \mathbb{C}^K$は一次独立であり、各$1 \le s \le d_T$に対して$K \times s$行列$Z_s := \bigl(z(w_1)\;\cdots\;z(w_s)\bigr) \in M_{K, s}(\mathbb{C})$は<!--ref:gram-upper-bound#thm-54-1|第{n}章 定理 {n}.1-->[第54章 定理 54.1](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-1)<!--/ref--> (1), (3)より

$$
\sum_{J \in \mathcal{I}_{s, K}} \lvert\det Z_{s, J}\rvert^2 = \det(Z_s^* Z_s) > 0
$$

を満たすため、ある$s \times s$小行列式$\det Z_{s, J} \ne 0$をもつ。

行列式は成分の整数係数多項式であり$\tau \in \operatorname{Aut}(\mathbb{C})$は単射環準同型ゆえ、$\tau(Z_s) = \bigl(z_\tau(w_1)\;\cdots\;z_\tau(w_s)\bigr)$の同じ位置の小行列式も$\det\bigl(\tau(Z_s)_J\bigr) = \tau(\det Z_{s, J}) \ne 0$となる。よって標準内積に対する定理 54.1 (1), (3)より$\det\bigl(\tau(Z_s)^*\tau(Z_s)\bigr) \ge \lvert\tau(\det Z_{s, J})\rvert^2 > 0$となり、$z_\tau(w_1), \dots, z_\tau(w_s)$は$\mathbb{C}$上一次独立である。したがって正定値内積$\langle u, u'\rangle_H := u^* H u'$（$H \in M_K(\mathbb{Q})$は正定値）を入れた空間$(\mathbb{C}^K, \langle\cdot, \cdot\rangle_H)$でも一次独立であり、グラム行列$G_\tau(w_1, \dots, w_s)$は正定値で可逆になる。

いま$1 \le s < d_T$とし、一次独立な組$x_1, \dots, x_s \in \mathbb{C}^K$（$x_j := z_\tau(w_j)$）に$1$本のベクトル$x_{s+1} := z_\tau(w_{s+1})$を追加する。空間$(\mathbb{C}^K, \langle \cdot, \cdot\rangle_H)$において、$x_{s+1}$を$U_s := \operatorname{Span}_{\mathbb{C}}(x_1, \dots, x_s)$への直交射影$p = \sum_{j=1}^s c_j x_j$と直交成分$x_{s+1}^\perp$へ$x_{s+1} = p + x_{s+1}^\perp$と分解する。

行列$\operatorname{Gram}(x_1, \dots, x_s, x_{s+1})$の第$s+1$列から第$1, \dots, s$列の$c_1, \dots, c_s$倍を引き、続いて第$s+1$行から第$1, \dots, s$行の$\overline{c_1}, \dots, \overline{c_s}$倍を引く基本変形は行列式を変えず、$x_{s+1}^\perp \perp x_j$ゆえ最後の行と列は対角成分$\lVert x_{s+1}^\perp\rVert_H^2$以外すべて$0$になる。したがって

$$
\begin{aligned}
\det\operatorname{Gram}(x_1, \dots, x_s, x_{s+1})
&= \det\operatorname{Gram}(x_1, \dots, x_s)\,\lVert x_{s+1}^\perp\rVert_H^2 \\
&\le \det\operatorname{Gram}(x_1, \dots, x_s)\,\lVert x_{s+1}\rVert_H^2
\end{aligned}
$$

が成り立つ（$p \perp x_{s+1}^\perp$ゆえ$\lVert x_{s+1}\rVert_H^2 = \lVert p\rVert_H^2 + \lVert x_{s+1}^\perp\rVert_H^2 \ge \lVert x_{s+1}^\perp\rVert_H^2$）。ここで$\lVert z_\tau(w_{s+1})\rVert_H^2 = \lVert\Theta_1 w_{s+1}\rVert_\tau^2$であるから、これを$s = n, \dots, d_T - 1$について繰り返せば（$n = 0$のときは$\det G_\tau(z_1) = \lVert\Theta_1 z_1\rVert_\tau^2$と空積$1 \le \exp(c)$から始める）、$\mathrm{CovolumeLe}(y, c)$と仮定(2)によりすべての$\tau \in \operatorname{Aut}(\mathbb{C})$で

$$
\det G_\tau(w)
\le \det G_\tau(y)\prod_{k=1}^{n'} \lVert\Theta_1 z_k\rVert_\tau^2
\le \exp(c + n' B_s)
$$

となり、基底$w$について$\mathrm{CovolumeLe}(w, c + n' B_s)$が従う（一般のブロック版であるフィッシャーの不等式は<!--ex:arithmetic-lower-bound#exr-56-3|問題 {n}.3-->[問題 56.3](../exercises/ex56.md#exr-56-3)<!--/ex--> (1)で証明する）。

ここで元の実数$G(1) = \det G_{\mathrm{id}}(w)$単体を上から押さえるだけでは前節で見たように定理 56.1 (2)に適用できない。しかし<!--ref:gram-upper-bound#lem-54-1|第{n}章 補題 {n}.1-->[第54章 補題 54.1](./ch54-inert-factor-extraction-and-gram-upper-bound.md#lem-54-1)<!--/ref-->（$\mathrm{CovolumeLe}(w, c + n' B_s)$から混合グラム行列の外積版コーシー＝シュワルツ不等式によって全共役を評価する補題）を適用すると、すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$に対して一様に

$$
\lvert\sigma(G(1))\rvert \le \exp(c + n' B_s)
$$

が成り立つ。

**段階4（積公式による結合）**
段階2と段階3の結果を$z := G(1) \in \mathbb{C}^\times$、$A := c + n' B_s$、高さ上界$2\delta + n' B_d + B_v$として定理 56.1 (2)の式`(56.2)`へ代入すれば、

$$
\begin{aligned}
0
&\le (c + n' B_s) + (2\delta + n' B_d + B_v) \\
&= c + 2\delta + n'(B_s + B_d) + B_v
\end{aligned}
$$

が得られ、式`(56.3)`が証明された。$\blacksquare$

残る仕事は$2$つである。第$1$に、鎖の行列式比$Z(1)/Z(\xi_\iota)$の具体的な高さ上界$B_v$を、よい捻り族$\xi_\iota$の選択によって評価すること（<!--ref:arithmetic-lower-bound#sec-56-5|§{n}.5-->[§56.5](#sec-56-5)<!--/ref-->）。第$2$に、定理 56.2の仮定を満たす補充列$z_1, \dots, z_{n'}$と$\gamma(\xi)$を構成し、$B_s, B_d$を代入して定理Cへ結びつけること（<!--ref:arithmetic-lower-bound#sec-56-6|§{n}.6-->[§56.6](#sec-56-6)<!--/ref-->）である。

---

<a id="sec-56-5"></a>
## §56.5 捻りの選択と高さの見積もり

::: prereq
### 有限アーベル群の指標の値と第2直交関係 | <!--ref:dirichlet-characters#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref-->・<!--ref:dirichlet-characters#thm-37-1|定理 {n}.1-->[定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref-->
有限アーベル群$G$の群指標の値域（$1$の$\#G$乗根）、双対群の直交関係、および指標の和による係数抽出。

### ヘッケ量指標とヘッケ$L$関数 | <!--ref:dedekind-hecke#def-44-2|第{n}章 定義 {n}.2-->[第44章 定義 44.2](./ch44-dedekind-zeta-and-hecke-l-functions.md#def-44-2)<!--/ref-->・<!--ref:dedekind-hecke#def-44-3|定義 {n}.3-->[定義 44.3](./ch44-dedekind-zeta-and-hecke-l-functions.md#def-44-3)<!--/ref-->
数体上のユニタリなヘッケ量指標、導手、およびヘッケ$L$関数の定義。

### 尺度パラメータと漸近オーダー | <!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->・<!--ref:behrend-iwasawa-tower#prop-51-2|命題 {n}.2-->[命題 51.2](./ch51-behrend-sphere-and-iwasawa-tower.md#prop-51-2)<!--/ref-->
尺度関数によるパラメータ$m, r, k, t, x_1, b, a$の定義と、$x \to \infty$での漸近オーダー。

### 許容データの存在 | <!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->
固定した$(P, \varepsilon)$に対する十分大きな自然数$x$での許容データ$D$の存在定理。

### 同時整化条件と主項$h_{\mathrm{main}}$・誤差尺度$\mathcal{E}_0, \mathcal{E}$ | <!--ref:gram-upper-bound#def-54-3|第{n}章 定義 {n}.3-->[第54章 定義 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-3)<!--/ref-->・<!--ref:gram-upper-bound#def-54-4|定義 {n}.4-->[定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->
$\ell \nmid q(\xi)$のもとでの同時整化、主項$h_{\mathrm{main}}$、ならびに$\mathcal{E}_0 = f a (\log b)^3$と$\mathcal{E} = \mathcal{E}_0 \log b$。

### 鎖の行列式比と比較リフト・比較作用素の積公式 | <!--ref:doubling-rallis#thm-55-5|第{n}章 定理 {n}.5-->[第55章 定理 55.5](./ch55-doubling-method-and-rallis-formula.md#thm-55-5)<!--/ref-->・<!--ref:doubling-rallis#thm-55-6|定理 {n}.6-->[定理 55.6](./ch55-doubling-method-and-rallis-formula.md#thm-55-6)<!--/ref-->
$Z(\xi)/Z(1)$の鎖分解公式`(55.4)`、および独立した比較リフトの行列式$Z_j(\eta)$と圧縮行列式$D_j(\eta)$の積公式`(55.5)`。

### 族の対数高さ上界と演算規則 | <!--ref:arithmetic-lower-bound#def-56-1|§{n}.3 定義 {n}.1-->[§56.3 定義 56.1](#def-56-1)<!--/ref-->・<!--ref:arithmetic-lower-bound#lem-56-2|補題 {n}.2-->[補題 56.2](#lem-56-2)<!--/ref-->
$\mathrm{HeightLe}$の定義と積・冪・対数上界の移行規則。
:::

定理 56.2の定数$B_v$は族$\bigl(Z(1)/Z(\xi_\iota)\bigr)_{\iota \in \mathcal{I}}$の高さ上界である。前章で示したように$Z(1)/Z(\xi_\iota)$の分母側には$\xi_\iota$で捻ったヘッケ$L$関数の特殊値が現れるため、場所ごとの大きさを制御せずに$\xi_\iota$を選ぶと、分母側が$\iota$のもとで小さくなって必要な高さ上界$B_v$が得られないおそれがある。条件$\ell \nmid q(\xi_\iota)$は当該捻り$\xi_\iota$に対して同時整化を用いるための必要条件にすぎず、すべての許容捻りが同じ役割を果たすわけではない<!--mn:mn-56-4-->。

::: margin mn-56-4 | 捻りの選び方の必要性 | すべての許容捻りが同じ役割を果たすわけではない
$\ell \nmid q(\xi)$は当該捻り$\xi$に同時整化の条件を適用するための前提です。分母にある$Z(\xi_\iota)$側のヘッケ$L$値が$\iota$で小さくなりすぎるのを防ぐには、場所$\iota$に応じて$L$値比の逆数の高さが高くならない捻り$\xi_\iota$を選ぶ必要があります。
:::

### 有限群の指標和による単元抽出と反例

場所$\iota = (\ell, \iota_{\mathrm{iso}})$に応じて捻りを選ぶ仕組みの直観として、**マイケル・ルビンスタイン**（Michael Rubinstein）の短縮版解説[`[Rub26]`](../references/bibliography.md#bib-rub26) v1.5.15 §14 の動機にある有限アーベル群$G$（位数$M_G := \#G$；補助データのレベル$M$とは別）上の指標平均を確かめよう。係数$a\colon G \to \mathbb{C}$が全$g \in G$で$\lvert\iota(a(g))\rvert_\ell \le 1$を満たし、単位元での値$a(1_G)$が$\ell$進単元、すなわち$\lvert\iota(a(1_G))\rvert_\ell = 1$であるとする（任意の$g_0 \in G$へ一般化した場合は<!--ex:arithmetic-lower-bound#exr-56-4|問題 {n}.4-->[問題 56.4](../exercises/ex56.md#exr-56-4)<!--/ex--> (1)で扱う）。

各群指標$\chi \in \widehat{G}$に対して指標和$S(\chi) := \sum_{g \in G} a(g)\chi(g)$とおく。<!--ref:dirichlet-characters#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref--> (2)より各$\chi(g)$は$1$の$M_G$乗根であるため$\lvert\iota(\chi(g))\rvert_\ell = 1$が成り立ち、非アルキメデス三角不等式からすべての$\chi \in \widehat{G}$について$\lvert\iota(S(\chi))\rvert_\ell \le 1$（すなわちすべての$S(\chi)$が$\iota$-整）である。一方、<!--ref:dirichlet-characters#thm-37-1|第{n}章 定理 {n}.1-->[第37章 定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref--> (1)の第$2$直交関係より

$$
\sum_{\chi \in \widehat{G}} S(\chi)
= \sum_{g \in G} a(g)\sum_{\chi \in \widehat{G}} \chi(g)
= M_G\,a(1_G)
$$

が成り立つ。もし$\ell \nmid M_G$ならば$\lvert\iota(M_G a(1_G))\rvert_\ell = \lvert M_G\rvert_\ell\,\lvert\iota(a(1_G))\rvert_\ell = 1$となるため、再び非アルキメデス三角不等式により$\lvert\iota(S(\chi))\rvert_\ell \ge 1$を満たす指標$\chi \in \widehat{G}$が存在し、上の$\le 1$と合わせて$\lvert\iota(S(\chi))\rvert_\ell = 1$が必ず見つかる。

これに対して$\ell \mid M_G$となると前提が崩れる。位数$3$の巡回群$G = C_3 = \{1, g, g^2\}$と素数$\ell = 3$をとり、係数組$(a(1), a(g), a(g^2)) = (1, -1, 0)$で手計算してみよう。$\omega := e(1/3)$とおくと$C_3$の$3$つの指標$\chi_0, \chi_1, \chi_2$は$g$をそれぞれ$1, \omega, \omega^2$へ送るから、指標和は

$$
\begin{aligned}
S(\chi_0) &= 1 - 1 = 0, \\
S(\chi_1) &= 1 - \omega, \\
S(\chi_2) &= 1 - \omega^2
\end{aligned}
$$

になる。多項式$X^2 + X + 1 = (X - \omega)(X - \omega^2)$に$X = 1$を代入すると$(1 - \omega)(1 - \omega^2) = 3$であり、また$1 + \omega = -\omega^2$（$\lvert\iota(\omega^2)\rvert_3 = 1$）から$1 - \omega^2 = (1 - \omega)(1 + \omega) = -\omega^2(1 - \omega)$となる。

したがって$\lvert\iota(1 - \omega)\rvert_3 = \lvert\iota(1 - \omega^2)\rvert_3$であり、積が$\lvert 3\rvert_3 = \frac{1}{3}$に等しいため、すべての指標で$\lvert\iota(S(\chi))\rvert_3 \le 3^{-1/2} < 1$となって$\ell$進単元の指標和が消えてしまう（一般の素数位数巡回群$C_\ell$への拡張は<!--ex:arithmetic-lower-bound#exr-56-4|問題 {n}.4-->[問題 56.4](../exercises/ex56.md#exr-56-4)<!--/ex--> (1)で示す）。もっとも、この$1$変数指標和の議論は「$\ell \nmid M_G$なら良い指標が選べる」という動機の小模型にすぎず、実際のヘッケ$L$値比の族を複数の冪$1 \le j \le m$にわたって同時に抑える証明そのものではない。

### 正則捻り族と尺度条件の検証

以下では、補助組$P = (q_0, d)$と$\varepsilon \in (0, \frac{1}{100})$を固定し、<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->（<!--ref:behrend-iwasawa-tower#def-51-3|定義 {n}.3-->[定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->・<!--ref:behrend-iwasawa-tower#prop-51-2|命題 {n}.2-->[命題 51.2](./ch51-behrend-sphere-and-iwasawa-tower.md#prop-51-2)<!--/ref-->）が十分大きな自然数$x$に対して与える許容データ$D$のもとで議論する。まず[`[Ser26]`](../references/bibliography.md#bib-ser26)が`New/Determinant/Twist/FitTwists.lean`（L112–116, 180–203, 214–231）および`New/Congruences/FitTwistsExist.lean`（L512–521）の定理`New.exists_isRegularFamily`で証明している**正則捻り族**（`IsRegularFamily`）$(\xi_\iota)_{\iota \in \mathcal{I}}$の存在結果を本書では証明せず用いる。その内容は、以下の$3$条件を満たす許容捻り（`MFoldTwist`）の族$(\xi_\iota)_{\iota \in \mathcal{I}}$が存在するというものである。

1. すべての$(\ell, \iota) \in \mathcal{I}$に対して$\ell \nmid q(\xi_\iota)$が成り立つ（各$\xi_\iota$は`MFoldTwist`ゆえ$q(\xi_\iota)$は$MN$と互いに素であり、$\xi_\iota$自身が$\pi_M$を割る素点で分岐することはない）。
2. **分岐対に対する部分$L$値比の高さ評価**（`HasSmallRatios`）：<!--ref:doubling-rallis#sec-55-5|第{n}章 §{n}.5-->[第55章 §55.5](./ch55-doubling-method-and-rallis-formula.md#sec-55-5)<!--/ref-->で導入した`CriticalPair` $p = (\nu, z)$（指定された$\mathrm{U}(1)$保型指標$\nu$と整数$z \ge 1$の組）のうち、**捻る前の$\nu$の剰余指標が$\pi_M$を割る素点集合$S_M$のちょうどすべての素点で非自明（$S_M$外で自明）であるもの**を**分岐対**（ramified pair）という。任意の分岐対$p = (\nu, z)$、任意の$1 \le j \le m$、およびどちらの符号$s \in \{+1, -1\}$に対しても、$\eta := \xi_\iota^j$（$1 \le j \le m$ゆえ$Q(\eta) = Q(\xi_\iota),\ q(\eta) = q(\xi_\iota)$）に対する部分$L$値の比

   $$
   \begin{aligned}
   p.\mathrm{ratio}(\eta, s)
   &:= \rho(\nu, \eta^s, z) \\
   &= \frac{\bigl\lvert L^{S_M \cup Q(\xi_\iota)}\bigl(z, (\nu\eta^s)^{-1}\bigr)\bigr\rvert}{\bigl\lvert L^{S_M}(z, \nu^{-1})\bigr\rvert}
   \end{aligned}
   $$

   （$z = 1$では右極限）の逆数の族$\bigl(p.\mathrm{ratio}(\xi_\iota^j, s)^{-1}\bigr)_{\iota \in \mathcal{I}}$が$\mathrm{HeightLe}(x_1, \cdot)$を満たす。
3. **各段のリフト射影に対する分母上界**（`IsDenominatorBound`、`FitTwists.lean` L180–203, 218–231）：<!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->の$\mathcal{E}_0 = f a (\log b)^3$に対し$B := \frac{\mathcal{E}_0}{mk}$とおくとき、各段$1 \le j \le m$について実数列$(\beta_\ell)_{\ell \in \mathcal{P}} \subset \mathbb{R}$が存在して任意の有限集合$T \subset \mathcal{P}$で$\sum_{\ell \in T} \beta_\ell \le B$を満たし、さらにすべての$(\ell, \iota) \in \mathcal{I}$で冪$\xi_\iota^j$に対して`HasDenominatorsLe`が成り立つ。ここで`HasDenominatorsLe`は、リフト像への射影の分母を制御する作用素の存在（`clearsProjection`）と、主対の試験形式$2$本をリフトの直線に射影した内積の$\ell$進絶対値が$\exp(\beta_\ell)$以下であること（`mainPair`）の$2$条件からなる。本書ではこの技術的定義の内部構成を再構成せず、次項でそこから導かれる値評価として用いる。

ここで用いる補助データ$D$の定数を整理する。<!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->の記法を引き継ぎ、正整数パラメータ$m, k, r, t$および尺度量$f, a, b, x_1$に対して

$$
\begin{aligned}
D_* &:= \frac{h_{\mathrm{main}}}{mk} \\
&= \sum_{\tau \in \Phi}\Bigl(s_\infty\bigl(\kappa(\tau)\bigr) - s_{\mathrm{fin}}\bigl(\kappa(\tau), \tau\bigr)\Bigr), \\
\mathcal{E}_0 &:= f a (\log b)^3, \\
\mathcal{E} &:= \mathcal{E}_0 \log b, \\
B &:= \frac{\mathcal{E}_0}{mk}, \\
A &:= f m b (\log b)^2
\end{aligned}
$$

とおく。

ここで<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->の選び方に沿って、十分大きい$x$（$x \to \infty$、$\varepsilon$固定）のもとでの尺度不等式を具体的に確かめておこう。<!--ref:behrend-iwasawa-tower#prop-51-2|第{n}章 命題 {n}.2-->[第51章 命題 51.2](./ch51-behrend-sphere-and-iwasawa-tower.md#prop-51-2)<!--/ref-->より$m \asymp \sqrt{x}$（$\sqrt{x} \le m < 2\sqrt{x}$）、$k \sim r \asymp x^5$（$x^5 \le r < 3x^5,\ t = 5r$）、$\log b \in [x^\varepsilon, x^\varepsilon + 1]$（$\log b \asymp x^\varepsilon,\ b > \exp(x^\varepsilon)$）、および$x_1 \le \exp(x^{\varepsilon/6})$である。

第$1$に、$2 m^2 t \ll x^6$、$x_1 \le \exp(x^{\varepsilon/6})$、および$b > \exp(x^\varepsilon)$から、$x \to \infty$で

$$
\begin{aligned}
\frac{2 m^2 t x_1}{b} &\ll x^6 \exp(x^{\varepsilon/6} - x^\varepsilon) \to 0, \\
\frac{8x_1^2 + 4/b}{b} &\le 8\exp(2x^{\varepsilon/6} - x^\varepsilon) + \frac{4}{b^2} \to 0
\end{aligned}
$$

となるため、$2 m^2 t x_1 = o(b)$かつ$8 x_1^2 + \frac{4}{b} = o(b)$である。また$f \ge 1,\ x \ge 2,\ \log b \ge 5$より$b \le f x b (\log b)^4 = \mathcal{E}$が成り立つ。したがって十分大きい$x$で

$$
\begin{aligned}
m^2 t x_1 &\le 2 m^2 t x_1 \le b \le \mathcal{E}, \\
8x_1^2 + \frac{4}{b} &\le b
\end{aligned}
$$

が成立する。第$2$に、$(k\log b)B = k\log b \cdot \frac{\mathcal{E}_0}{mk} = \frac{\mathcal{E}}{m} = \frac{f x b (\log b)^4}{m}$で$3A + rB + 10 m x_1 + 6kB$の各項を割ると、$a = xb$より

$$
\begin{aligned}
\frac{3A}{\mathcal{E}/m} &= \frac{3 m^2}{x (\log b)^2}, \\
\frac{rB}{(k\log b)B} &= \frac{r}{k\log b}, \\
\frac{10 m x_1}{\mathcal{E}/m} &= \frac{10 m^2 x_1}{\mathcal{E}}, \\
\frac{6kB}{(k\log b)B} &= \frac{6}{\log b}
\end{aligned}
$$

となる。$m^2 < 4x$、$k \sim r$、$\log b \asymp x^\varepsilon \to \infty$、および$m^2 x_1/\mathcal{E} \le 4x\exp(x^{\varepsilon/6} - x^\varepsilon) \to 0$から$4$項すべてが$o(1)$であるため、十分大きい$x$で

$$
3A + rB + 10 m x_1 + 6kB \le (k\log b)B = \frac{\mathcal{E}}{m}
$$

が成り立つ。

### 鎖の行列式比の高さ上界 $B_v$

続いて、正則捻り族$(\xi_\iota)_{\iota \in \mathcal{I}}$に対する[`[Ser26]`](../references/bibliography.md#bib-ser26)の$3$つの値評価（証明は同資料による）と、それらを組み合わせて$B_v$を導く本書の証明とを区別して述べる。

第$1$に、各段$1 \le j \le m$の比較作用素の圧縮行列式$D_j(\eta) > 0$（<!--ref:doubling-rallis#thm-55-6|第{n}章 定理 {n}.6-->[第55章 定理 55.6](./ch55-doubling-method-and-rallis-formula.md#thm-55-6)<!--/ref-->）について、`New/OneLift/LiftVolumeHeight.lean`の`heightLe_liftDeterminant_ratio`内の局所評価（`h_arch`, `h_padic`）により、上の条件3（`IsDenominatorBound`）の帰結として段$j$の$(\beta_\ell)_{\ell \in \mathcal{P}}$（任意の有限集合$T \subset \mathcal{P}$で$\sum_{\ell \in T} \beta_\ell \le B$）とともに、すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$およびすべての$(\ell, \iota) \in \mathcal{I}$に対して

$$
\begin{aligned}
\lvert\sigma(D_j(1))\rvert &\le \exp(3 d_T A), \\
\bigl\lvert\iota\bigl(D_j(\xi_\iota^j)\bigr)\bigr\rvert_\ell &\le \exp(d_T r \beta_\ell)
\end{aligned}
$$

が成り立つ。

第$2$に、比較定数比$\rho_j(\eta) := \Gamma_j(\eta)/\Gamma_j(1) > 0$（$\eta = \xi_\iota^j$；<!--ref:doubling-rallis#sec-55-6|第{n}章 §{n}.6-->[第55章 §55.6](./ch55-doubling-method-and-rallis-formula.md#sec-55-6)<!--/ref-->）について、`New/OneLift/HeckeValues/TwistedValueHeights.lean`の`heightLe_inv_heckeValueProd_div`により、主な$k/2$個と残る$5m$個のヘッケ値比が二乗で寄与することで、族$\bigl(\rho_j(\xi_\iota^j)^{-1}\bigr)_{\iota \in \mathcal{I}}$は

$$
\mathrm{HeightLe}\bigl(10m x_1 + k(6B - D_*),\ (\rho_j(\xi_\iota^j)^{-1})_\iota\bigr)
$$

を満たす。

第$3$に、<!--ref:doubling-rallis#thm-55-5|第{n}章 定理 {n}.5-->[第55章 定理 55.5](./ch55-doubling-method-and-rallis-formula.md#thm-55-5)<!--/ref-->の鎖の交差因子$D_{ij}(\xi_\iota)$（$1 \le i < j \le m$）の各因子は、ある分岐対から`p.lowerPoint`を用いて引数を$1$から$z \le t$まで動かして部分$L$値比を掛けた積（同じ数の$t$乗ではなく、最大$t$個の分岐対比の積；[`[Ser26]`](../references/bibliography.md#bib-ser26)の`IsRamifiedRatio`）である。組$(i, j)$（$1 \le i < j \le m$）は高々$m^2$個であり、$\ell \nmid q(\xi_\iota)$と合わせると`HasSmallRatios.heightLe_inv_rpow_mul_prod_quotientRatio`（`FitTwists.lean`）により、族

$$
\left(q(\xi_\iota)^{-e/2}\prod_{1 \le i < j \le m} D_{ij}(\xi_\iota)^{-1}\right)_{\iota \in \mathcal{I}}
$$

は高さ上界$m^2 t x_1$をもつ（さらに先述の尺度不等式から$m^2 t x_1 \le b$が成り立つ）。

以上の評価を前提として、鎖の行列式逆比の高さ上界$B_v$を本書で証明しよう。

<a id="thm-56-3"></a>
> **定理 56.3（鎖の行列式比の高さ上界 $B_v$）**
> 補助組$P = (q_0, d)$と$\varepsilon \in (0, \frac{1}{100})$を固定し、十分大きな自然数$x$に対して<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->が与える許容データ$D$、および正則捻り族$(\xi_\iota)_{\iota \in \mathcal{I}}$（存在は[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.exists_isRegularFamily`による）のもとで、鎖の行列式逆比の族$\bigl(Z(1)/Z(\xi_\iota)\bigr)_{\iota \in \mathcal{I}}$は
>
> $$
> B_v := d_T(b + \mathcal{E} - h_{\mathrm{main}})
> \tag{56.5}
> $$
>
> について$\mathrm{HeightLe}\bigl(B_v, (Z(1)/Z(\xi_\iota))_\iota\bigr)$を満たす。

**証明.** まず各段$1 \le j \le m$と各$\iota \in \mathcal{I}$において、$\eta := \xi_\iota^j$および$\eta = 1$に<!--ref:doubling-rallis#thm-55-6|第{n}章 定理 {n}.6-->[第55章 定理 55.6](./ch55-doubling-method-and-rallis-formula.md#thm-55-6)<!--/ref-->の式`(55.5)`を適用する。$\rho_j(1) = 1$より

$$
\begin{aligned}
Z_j(1) D_j(1) &= \det U^\circ, \\
Z_j(\xi_\iota^j) D_j(\xi_\iota^j) &= (\det U^\circ)\,\rho_j(\xi_\iota^j)^{d_T}
\end{aligned}
$$

が得られる。ここで$Z_j(1), Z_j(\xi_\iota^j) > 0$（定理 55.5 (1)）、$\det U^\circ > 0$、$\rho_j(\xi_\iota^j) > 0$、および$D_j(1), D_j(\xi_\iota^j) > 0$であるため、辺々を割って整理すると

$$
\frac{Z_j(1)}{Z_j(\xi_\iota^j)}
= \frac{D_j(\xi_\iota^j)}{D_j(1)}\cdot\bigl(\rho_j(\xi_\iota^j)^{-1}\bigr)^{d_T}
\tag{56.6}
$$

を得る。

式`(56.6)`の右辺第$1$因子に、上の局所評価`h_arch`, `h_padic`と補題 56.2 (2)を適用しよう。共通の乗数として$H := D_j(1) \in \mathbb{C}^\times$、実数$\alpha := 3 d_T A$、および$e_\ell := d_T r \beta_\ell \in \mathbb{R}$をとると、全$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\lvert\sigma(H)\rvert \le \exp(\alpha)$、かつ全$(\ell, \iota) \in \mathcal{I}$で

$$
\left\lvert\iota\!\left(H\cdot\frac{D_j(\xi_\iota^j)}{D_j(1)}\right)\right\rvert_\ell
= \bigl\lvert\iota\bigl(D_j(\xi_\iota^j)\bigr)\bigr\rvert_\ell
\le \exp(d_T r \beta_\ell) = \exp(e_\ell)
$$

が成り立つ。さらに任意の有限素数集合$T \subset \mathcal{P}$について

$$
\alpha + \sum_{\ell \in T} e_\ell
= 3 d_T A + d_T r \sum_{\ell \in T} \beta_\ell
\le d_T(3A + rB)
$$

となるため、補題 56.2 (2)により族$\bigl(D_j(\xi_\iota^j)/D_j(1)\bigr)_{\iota \in \mathcal{I}}$は$\mathrm{HeightLe}\bigl(d_T(3A + rB), \cdot\bigr)$を満たす。

式`(56.6)`の第$2$因子には`heightLe_inv_heckeValueProd_div`の評価と補題 56.2 (3)（$d_T \in \mathbb{N}$乗）を適用して$\mathrm{HeightLe}\bigl(d_T(10m x_1 + 6kB - k D_*), \cdot\bigr)$を得る（証人を書き下す計算は<!--ex:arithmetic-lower-bound#exr-56-4|問題 {n}.4-->[問題 56.4](../exercises/ex56.md#exr-56-4)<!--/ex--> (2)で行う）。再び補題 56.2 (3)で両者の積をとり、先に証明した尺度不等式$3A + rB + 10m x_1 + 6kB \le (k \log b)B = \frac{\mathcal{E}}{m}$と補題 56.2 (1)を用いれば、すべての$1 \le j \le m$について

$$
\mathrm{HeightLe}\!\left(d_T\left(\frac{\mathcal{E}}{m} - k D_*\right),\ \left(\frac{Z_j(1)}{Z_j(\xi_\iota^j)}\right)_\iota\right)
$$

が成り立つ。

次に<!--ref:doubling-rallis#thm-55-5|第{n}章 定理 {n}.5-->[第55章 定理 55.5](./ch55-doubling-method-and-rallis-formula.md#thm-55-5)<!--/ref-->の式`(55.4)`（<!--ref:doubling-rallis#sec-55-6|第{n}章 §{n}.6-->[第55章 §55.6](./ch55-doubling-method-and-rallis-formula.md#sec-55-6)<!--/ref-->の式`(55.6)`と同等）の逆比をとると、すべての$\iota \in \mathcal{I}$に対して

$$
\begin{aligned}
\frac{Z(1)}{Z(\xi_\iota)}
&= \left(q(\xi_\iota)^{-e/2}\prod_{1 \le i < j \le m} D_{ij}(\xi_\iota)^{-1}\right)^{d_T} \\
&\qquad \cdot \prod_{j=1}^m \frac{Z_j(1)}{Z_j(\xi_\iota^j)}
\end{aligned}
\tag{56.7}
$$

を得る（ここで$e \in \mathbb{Z}$は鎖の比に現れる整数指数であり、$q(\xi_\iota) \in \mathbb{N}$は$\ell \nmid q(\xi_\iota)$を満たす）。

式`(56.7)`の先頭の括弧内の族は`HasSmallRatios.heightLe_inv_rpow_mul_prod_quotientRatio`より高さ上界$m^2 t x_1$をもち（なお$q(\xi_\iota)^{-e/2}$単独の族は補題 56.2 (5)から$\mathrm{HeightLe}(0, \cdot)$を満たす）、尺度条件$m^2 t x_1 \le b$と補題 56.2 (1), (3)（$d_T$乗）により、先頭因子全体は$\mathrm{HeightLe}(d_T b, \cdot)$をもつ。

最後に式`(56.7)`の後ろの$m$個の積に補題 56.2 (3)を適用すると、高さ上界の和は

$$
\begin{aligned}
\sum_{j=1}^m d_T\left(\frac{\mathcal{E}}{m} - k D_*\right)
&= d_T(\mathcal{E} - m k D_*) \\
&= d_T(\mathcal{E} - h_{\mathrm{main}})
\end{aligned}
$$

となり、先頭の$d_T b$と足し合わせて式`(56.5)`の$B_v = d_T(b + \mathcal{E} - h_{\mathrm{main}})$を得る。$\blacksquare$

---

<a id="sec-56-6"></a>
## §56.6 補助形式の張る空間と定理Cの結合

::: prereq
### 許容データの尺度選択と存在 | <!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->
固定した$(P, \varepsilon)$に対する十分大きな$x$での許容データ$D$の存在と尺度条件。

### 独立列の個数下界と解析的上界 | <!--ref:gram-upper-bound#thm-54-4|第{n}章 定理 {n}.4-->[第54章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->
定理A+Bが与える一次独立列の本数条件$(1 - 4/b^2)d_T \le n \le d_T$と、その像の余体積および指数の解析的上界。

### 族の高さの演算規則 | <!--ref:arithmetic-lower-bound#lem-56-2|§{n}.3 補題 {n}.2-->[§56.3 補題 56.2](#lem-56-2)<!--/ref-->
$\mathrm{HeightLe}$の単調性と積・冪の演算規則。

### 同時整化と補充列からの抽象下界不等式 | <!--ref:arithmetic-lower-bound#thm-56-2|§{n}.4 定理 {n}.2-->[§56.4 定理 56.2](#thm-56-2)<!--/ref-->
補充列の整性・ノルム上界およびスカラー・鎖の比の高さ上界から従う不等式$0 \le c + 2\delta + n'(B_s + B_d) + B_v$。

### 正則捻り族に沿う鎖の行列式比の高さ | <!--ref:arithmetic-lower-bound#thm-56-3|§{n}.5 定理 {n}.3-->[§56.5 定理 56.3](#thm-56-3)<!--/ref-->
正則捻り族に対する鎖の行列式逆比の高さ上界$B_v = d_T(b + \mathcal{E} - h_{\mathrm{main}})$。
:::

定理 56.2を完結させて定理Cを得るには、仮定に残していた**補充列$z_1, \dots, z_{n'}$の存在**と、スカラー族$\bigl(\lvert\gamma(\xi_\iota)\rvert^{-2}\bigr)_{\iota \in \mathcal{I}}$の高さ上界$B_d$を確定させる必要がある。

### 補助形式による生成と補充スカラーの高さ

ここで補助データ$D$に対する[`[Ser26]`](../references/bibliography.md#bib-ser26)（`New/Determinant/Twist/LongForms.lean`）の空間生成定理`exists_span_isAuxiliaryForm_eq_top`を証明せず用いる。同定理は、共通のスカラー族$\gamma(\xi) \in \mathbb{C}^\times$（とくに$\gamma(1) = 1$）が存在して、次の$2$条件を満たす**補助形式**（auxiliary form）$z \in \mathcal{H}_0$の全体$\mathcal{A}_{\mathrm{aux}} \subseteq \mathcal{H}_0$が標的空間$\mathcal{H}_0$全体を線形に張る、すなわち$\operatorname{Span}_{\mathbb{C}}(\mathcal{A}_{\mathrm{aux}}) = \mathcal{H}_0$が成り立つことを保証している。

1. すべての$(\ell, \iota) \in \mathcal{I}$および$\ell \nmid q(\xi)$を満たすすべての許容捻り$\xi$に対して、$\gamma(\xi)\Theta_\xi z$は$\iota$-整である。
2. $B_s := 2 x_1^2 b^2$とおくとき、すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$に対して$\lVert\Theta_1 z\rVert_\sigma^2 \le \exp(B_s)$が成り立つ。

さらにこのスカラー因子$\gamma(\xi)$の絶対値は、前節の鎖の指数$e$とは別の整数$e' \in \mathbb{Z}$と補充用の折り返し比因子$\mathrm{turnRatio}(i, j, \xi)$（$0 \le i, j < m$；鎖の因子$D_{ij}(\xi)$と同じとは限らない）を用いて

$$
\lvert\gamma(\xi)\rvert = q(\xi)^{e'/2}\prod_{0 \le i, j < m} \mathrm{turnRatio}(i, j, \xi)
$$

と表される。各$\mathrm{turnRatio}(i, j, \xi)$も分岐対から`p.lowerPoint`で$1$からある$z \le t$まで引数を動かした最大$t$個の部分$L$値比の積（`IsRamifiedRatio`）であり、組$(i, j)$は$m^2$個である。

そこで前節でとった正則捻り族$(\xi_\iota)_{\iota \in \mathcal{I}}$がもつ`HasSmallRatios`の性質に[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`HasSmallRatios.heightLe_inv_rpow_mul_prod_turnRatio`を適用すると、まず$\lvert\gamma(\xi_\iota)\rvert^{-1}$の族が$\mathrm{HeightLe}(m^2 t x_1, \cdot)$を満たす。続いて補題 56.2 (3)で二乗（$k = 2$）をとれば上界が$2$倍になり、族$\bigl(\lvert\gamma(\xi_\iota)\rvert^{-2}\bigr)_{\iota \in \mathcal{I}}$は$\mathrm{HeightLe}(2 m^2 t x_1, \cdot)$を満たす。前節で確かめた尺度不等式$2 m^2 t x_1 \le b$と補題 56.2 (1)により、$B_d := b$ととれる。

ここで$B_s = 2 x_1^2 b^2$という単体の上界には$b^2$という大きな因子が含まれるにもかかわらず、総和の誤差が$b$の次数に収まるのは、欠けた本数の少なさが一本当たりの長さを打ち消す<!--mn:mn-56-5-->からである。

::: margin mn-56-5 | 補充列の総コストの相殺 | 欠けた本数の少なさが一本当たりの長さを打ち消す
定理A+Bにより一次独立列の本数$n$は$(1 - 4/b^2)d_T$以上確保されているため、補う本数は$n' = d_T - n \le \frac{4}{b^2}d_T$にとどまります。この因子$4/b^2$が$B_s = 2x_1^2 b^2$の$b^2$と約分し、総コストが$O(d_T x_1^2)$に下がります。
:::

### 定理Cの結合

これらの準備のもとで、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.integral_forms_long`（[`[Rub26]`](../references/bibliography.md#bib-rub26) §14の定理C）を証明しよう。

<a id="thm-56-4"></a>
> **定理 56.4（グラム行列式の算術的下界・定理C）**
> 補助組$P = (q_0, d)$と$\varepsilon \in (0, \frac{1}{100})$を固定し、十分大きな自然数$x$に対して<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->が与える許容データ$D$のもとで、標的空間$\mathcal{H}_0$（次元$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）の一次独立な$n$本の組$y = (y_1, \dots, y_n)$と実数$c, \delta \in \mathbb{R}$が、
>
> $$
> \left(1 - \frac{4}{b^2}\right)d_T \le n \le d_T
> $$
>
> ならびに$\mathrm{CovolumeLe}(y, c)$および$\mathrm{IndexLe}(y, \delta)$を満たすならば、
>
> $$
> d_T(h_{\mathrm{main}} - 3\mathcal{E}) \le c + 2\delta
> \tag{56.8}
> $$
>
> が成り立つ。

**証明.** まず$y = (y_1, \dots, y_n)$を補う補助形式の組$z = (z_1, \dots, z_{n'})$（$n' := d_T - n$）を構成する。$V_0 := \operatorname{Span}_{\mathbb{C}}(y_1, \dots, y_n)$とおき、$\dim_{\mathbb{C}} V_k < d_T$である間は$\operatorname{Span}_{\mathbb{C}}(\mathcal{A}_{\mathrm{aux}}) = \mathcal{H}_0$より$\mathcal{A}_{\mathrm{aux}} \not\subseteq V_k$となるため、$z_{k+1} \in \mathcal{A}_{\mathrm{aux}} \setminus V_k$を$1$本選んで$V_{k+1} := V_k \oplus \mathbb{C} z_{k+1}$とおく操作を$k = 0, \dots, n' - 1$まで繰り返す（$n' = 0$なら操作は空である）。こうして$w = (y, z)$は$\mathcal{H}_0$の基底をなし、すべての$z_k$が上記の局所整性と無限素点ノルム上界$B_s = 2 x_1^2 b^2$を満たす。

次に正則捻り族$(\xi_\iota)_{\iota \in \mathcal{I}}$（<!--ref:arithmetic-lower-bound#sec-56-5|§{n}.5-->[§56.5](#sec-56-5)<!--/ref-->）、補助形式用の共通スカラー$\gamma(\xi)$と$B_d = b$、ならびに定理 56.3が与える$B_v = d_T(b + \mathcal{E} - h_{\mathrm{main}})$をとると、定理 56.2の仮定がすべて満たされる。したがって式`(56.3)`から

$$
0 \le c + 2\delta + n'(2x_1^2 b^2 + b) + d_T(b + \mathcal{E} - h_{\mathrm{main}})
$$

が成立する。

ここで仮定$\bigl(1 - \frac{4}{b^2}\bigr)d_T \le n \le d_T$より$0 \le n' = d_T - n \le \frac{4}{b^2}d_T$であり、$2x_1^2 b^2 + b > 0$を掛けて

$$
\begin{aligned}
n'(2x_1^2 b^2 + b)
&\le \frac{4}{b^2}\,d_T\,(2x_1^2 b^2 + b) \\
&= d_T\!\left(8x_1^2 + \frac{4}{b}\right)
\end{aligned}
$$

を得る。<!--ref:arithmetic-lower-bound#sec-56-5|§{n}.5-->[§56.5](#sec-56-5)<!--/ref-->で確かめた尺度不等式$8x_1^2 + \frac{4}{b} \le b \le \mathcal{E}$より、$n'(B_s + B_d) \le d_T b \le d_T\mathcal{E}$および$B_v = d_T(b + \mathcal{E} - h_{\mathrm{main}}) \le d_T(2\mathcal{E} - h_{\mathrm{main}})$となる。これらを上の不等式へ代入すれば

$$
0 \le c + 2\delta + d_T(3\mathcal{E} - h_{\mathrm{main}})
$$

となり、$d_T(h_{\mathrm{main}} - 3\mathcal{E})$を左辺へ移項して式`(56.8)`を得る。$\blacksquare$

### 章冒頭の問いへの答えと次章への合流

章冒頭に掲げた$2$つの問いが、ここですべて解けた。第$1$に、$n$本の部分系と空間全体の行列式比$Z(1)/Z(\xi)$は、補助形式の生成集合から欠けた$n' = d_T - n$本を補って同じ基底$w = (y, z)$を組むことで式`(56.1)`によって結ばれ、さらに$n' \le \frac{4}{b^2}d_T$という不足本数の上界によって補充コストの$b^2$が相殺されて誤差項$3\mathcal{E}$の中に吸収された。

第$2$に、素数側で得た高い可除性（$\ell$進絶対値の上界）と無限素点での共役一様上界が、数体の積公式を土台とする定理 56.1の結合不等式によって向きを反転し、$c + 2\delta$に対する算術的下界$d_T(h_{\mathrm{main}} - 3\mathcal{E}) \le c + 2\delta$を生み出したのである。

::: tip ここを覚えておこう（後の章への伏線）：解析的上界と算術的下界の合流
<!--ref:gram-upper-bound#thm-54-4|第{n}章 定理 {n}.4-->[第54章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->（定理A+B）は、$(1 - 4/b^2)d_T \le n \le d_T$を満たす整数$n$と、$c = n(h_{\mathrm{main}} - mR + \mathcal{E})$および$\delta = 10 d_T \log(1 + 2b^2)\mathcal{E}_0$の解析的上界を満たす**一次独立列$y = (y_1, \dots, y_n)$の存在**を与えていました（同じ本数条件を満たす任意の列について成り立つという主張ではありません）。次章（<!--ch:main-inequality-->[第57章](../outline.md#ch-main-inequality)<!--/ch-->）では、この存在が保証された組$(y, c, \delta)$に本章の定理 56.4（定理C）の下界式`(56.8)`を適用します。ここで$n < d_T$の場合には主項$n h_{\mathrm{main}}$と$d_T h_{\mathrm{main}}$がすべて相殺されるわけではなく、差$(n - d_T)h_{\mathrm{main}}$が残ります。$n \le d_T$のもとでこの残余項$(n - d_T)h_{\mathrm{main}}$の符号を確かめて抑えることが、合計残差$R$に対する主要不等式$(\star)$を導き、ディリクレ$L$関数のGRHおよびリーマン予想へ結びつける次章の鍵になります。
:::

---

<a id="sec-56-7"></a>
## §56.7 演習問題

---

<a id="col-56-01"></a>
::: info 章末余白コラム：積公式から体を捉え直す——アルティンとホワプルズの1945年論文
本章の<!--ref:arithmetic-lower-bound#sec-56-2|§{n}.2-->[§56.2](#sec-56-2)<!--/ref-->では代数体$K$の素イデアル分解と複素埋め込みから補題 56.1の積公式を導き、<!--ref:arithmetic-lower-bound#sec-56-3|§{n}.3-->[§56.3](#sec-56-3)<!--/ref-->（定理 56.1）および<!--ref:arithmetic-lower-bound#sec-56-6|§{n}.6-->[§56.6](#sec-56-6)<!--/ref-->（定理 56.4）で不等式評価を支える道具として積公式を用いた。実は第IV部で奇標数の有限体上の二重被覆曲線に対しヴェイユ予想の特別な場合（ハッセ＝ヴェイユ境界）を証明した際にも、よく似た釣り合いが背後にあった。

<!--ch:frobenius-function-field-->[第29章](./ch29-frobenius-and-polynomial-zeta.md)<!--/ch-->（<!--ref:frobenius-function-field#prop-29-1|命題 {n}.1-->[命題 29.1](./ch29-frobenius-and-polynomial-zeta.md#prop-29-1)<!--/ref-->）で確かめた有理関数体$\mathbb{F}_q(T)$の次数釣合い$\nu_\infty(R) + \sum_{P \in \mathcal{I}_q}(\deg P)\,\nu_P(R) = 0$は、非零多項式$P \in \mathbb{F}_q[T] \setminus \{0\}$に対しても$\nu_\infty(P) = -\deg P$となって成立する。<!--ch:hasse-derivatives..stepanov-->[第32章](./ch32-character-sums-and-hasse-derivatives.md)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->のステパノフ法の証明自体は多項式の次数比較によって重複度の和を直接抑えたが、その有限側の重複度和の上界$\le \deg P = -\nu_\infty(P)$は、この積公式の視点から有限素点と無限遠点の次数の釣り合いとして読み直すことができる。

このように「代数体と有限体上の代数関数体」の双方で同じ積公式が成り立つという事実に対し、問いの向きを逆転させて公理的な特徴づけを与えたのが、エミール・アルティンと**ジョージ・ホワプルズ**（George Whaples）による1945年の共著論文 *"Axiomatic characterization of fields by the product formula for valuations"*（[`[AW45]`](../references/bibliography.md#bib-aw45)）である。

序と§1の準備に続いて彼らが公理として置いたのは、任意の体$k$上に互いに非同値な非自明付値を$1$つずつとった族$\{\lvert\cdot\rvert_{\mathfrak{p}}\}$において、各非零元$a \in k^\times$に対し有限個を除き$\lvert a\rvert_{\mathfrak{p}} = 1$が成り立ち、積公式$\prod_{\mathfrak{p}} \lvert a\rvert_{\mathfrak{p}} = 1$が成立するという条件（**Axiom 1**）である。ただし積公式単独では大域体が限定されず、同論文の一般の局所条件（Axiom 2）のもとでの**Theorem 3**では有理関数体の定数体は一般の体であり有限体に限られない。

これに対して同論文§5の**Axiom 2a**では、付値族の中に少なくとも$1$つ「完備化が実数体$\mathbb{R}$または複素数体$\mathbb{C}$となるアルキメデス付値、または剰余体が有限集合である離散付値」が存在するという局所条件が課される。Axiom 1とAxiom 2aを併せて課すことで初めて、体$k$が有理数体$\mathbb{Q}$または有限体上の有理関数体$\mathbb{F}_q(T)$の有限次拡大に限られることが特徴づけられる。

1924年の論文（[`[Art1924]`](../references/bibliography.md#bib-art1924)）では数体との類比から$2$次関数体のゼータ関数を切り開いたアルティンが、1945年の共著論文では逆に付値の積公式と局所条件から数体と有限体上の関数体を統一的に特徴づけたのである。
:::
