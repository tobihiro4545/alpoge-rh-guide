# 第<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->章 高さと積公式——グラム行列式の算術的下界（定理C）

複素数体$\mathbb{C}^2$に標準エルミート内積と標準格子$\mathbb{Z}^2$を入れ、写像$\Theta_1 = I_2$と捻り写像$\Theta_\xi = \operatorname{diag}(1, 1/3)$を比べる。空間全体の行列式は$Z(1) = 1$から$Z(\xi) = \frac{1}{9}$へ縮み、比は$Z(1)/Z(\xi) = 9$となる。ところがベクトル$y_1 = (1/2, 0)^{\mathsf{T}}$の像の長さの二乗だけを計ると、$\Theta_1 y_1$でも$\Theta_\xi y_1$でも$\frac{1}{4}$のままで比は$1$にとどまり、第$2$座標の縮小率$\frac{1}{9}$が計算から消えてしまう。

<!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->で解析的に上から押さえたのは、$d_T$次元空間$\mathcal{H}_0$の中で一次独立に選んだ$n$本の像のグラム行列式である。一方、<!--ch:doubling-rallis-->[第55章](./ch55-doubling-method-and-rallis-formula.md)<!--/ch-->のラリス内積公式がヘッケ$L$値の比と結びつけるのは、空間全体の$d_T$次行列式$Z(\xi)$の比にほかならない。欠けた次元$n' = d_T - n$があるとき、部分系の上界と空間全体の行列式比をどうやって橋渡しできるだろうか。

第$2$の問いは算術の向きにある。<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->や<!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->で得た高い可除性とは、$\ell$進絶対値$\lvert\cdot\rvert_\ell$が小さいという上界である。これに対して求める定理Cは、余体積上界と同時整化指数を合わせた$c + 2\delta$に対する**下界**である。しかも$(1 - \sqrt{2})^{10}$が実数の通常絶対値では$0$に近づくように、$1$つの絶対値だけでは下界は導けない。素数側の上界たちとすべての共役場所の上界を数体の積公式でどう噛み合わせれば、算術的下界が立ち上がるのだろうか。

---

<a id="sec-56-1"></a>
## §56.1 補充列と同じ基底で取る比

::: prereq
### 標的空間と捻りテータリフトの制限 | <!--ref:theta-lifts#thm-53-5|第{n}章 定理 {n}.5-->[第53章 定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->
有限次元の複素内積空間$\mathcal{H}_0$（$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）と、各許容捻り$\xi$に対する線形写像$\Theta_\xi\colon \mathcal{H}_0 \to \mathcal{H}_\xi'$。

### グラム行列と複素外積ノルム | <!--ref:gram-upper-bound#def-54-1|第{n}章 定義 {n}.1-->[第54章 定義 54.1](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-1)<!--/ref-->・<!--ref:gram-upper-bound#thm-54-1|定理 {n}.1-->[定理 54.1](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-1)<!--/ref-->
複素内積空間におけるベクトルの組のグラム行列式と、アダマールおよび外積版コーシー＝シュワルツの不等式。

### 鎖の行列式の正値性と比の公式 | <!--ref:doubling-rallis#thm-55-5|第{n}章 定理 {n}.5-->[第55章 定理 55.5](./ch55-doubling-method-and-rallis-formula.md#thm-55-5)<!--/ref-->
すべての許容捻り$\xi$における行列式$Z(\xi) = \det(\Theta_\xi^*\Theta_\xi) > 0$の正値性と、鎖に沿った比の分解公式。
:::

### 2次元の小模型と欠けた次元の罠

現実の保型形式や補助データに入る前に、構造の核心だけを抜き出した$\mathbb{C}^2$上の小模型で手計算してみよう。$\mathbb{C}^2$に第$1$変数共役線形・第$2$変数線形の標準内積$\langle u, v\rangle := \overline{u_1}v_1 + \overline{u_2}v_2$と標準格子$\mathbb{Z}^2$を入れ、$2$つの線形写像$\Theta_1 := I_2$と$\Theta_\xi := \operatorname{diag}(1, 1/3)$を考える。

それぞれの随伴との合成は$\Theta_1^*\Theta_1 = I_2$および$\Theta_\xi^*\Theta_\xi = \operatorname{diag}(1, 1/9)$であるから、行列式は$Z(1) = 1$、$Z(\xi) = \frac{1}{9}$、比は$Z(1)/Z(\xi) = 9$になる。いま一次独立な$1$本のベクトル$y_1 := (1/2, 0)^{\mathsf{T}}$をとると、$\Theta_1 y_1 = (1/2, 0)^{\mathsf{T}}$と$\Theta_\xi y_1 = (1/2, 0)^{\mathsf{T}}$のグラム行列式はいずれも$\frac{1}{4}$となり、比は$1$であって$Z(1)/Z(\xi) = 9$とは一致しない。

なぜ一致しないのか。空間全体の行列式$Z(\xi)$はすべての直交方向の縮小率の積を測っているのに対し、$1$本だけのグラム行列式では直交方向の縮小率が抜け落ちる<!--mn:mn-56-1-->からである。

::: margin mn-56-1 | 部分系と全基底の差異 | 直交方向の縮小率が抜け落ちる
写像$\Theta_\xi$の行列式は固有値の積に依存するため、$y_1$が張る$1$次元部分空間の上で$\Theta_\xi$が等長であっても、直交補空間の縮小率$1/3$が空間全体の行列式比$Z(1)/Z(\xi) = 9$に現れます。
:::

そこで欠けた$n' = 2 - 1 = 1$本を補うため、$y_1$と一次独立なベクトル$z_1 := (1, 1)^{\mathsf{T}}$を選んで基底$w := (y_1, z_1)$を組む。写像$\Theta_1$および$\Theta_\xi$で移した像は

$$
\begin{aligned}
\Theta_1 w &= \bigl((1/2, 0)^{\mathsf{T}},\ (1, 1)^{\mathsf{T}}\bigr), \\
\Theta_\xi w &= \bigl((1/2, 0)^{\mathsf{T}},\ (1, 1/3)^{\mathsf{T}}\bigr)
\end{aligned}
$$

となり、それぞれのグラム行列$\operatorname{Gram}(\Theta_1 w)$と$\operatorname{Gram}(\Theta_\xi w)$を計算すると

$$
\begin{aligned}
\operatorname{Gram}(\Theta_1 w)
&= \begin{pmatrix} 1/4 & 1/2 \\ 1/2 & 2 \end{pmatrix}, \\
\operatorname{Gram}(\Theta_\xi w)
&= \begin{pmatrix} 1/4 & 1/2 \\ 1/2 & 10/9 \end{pmatrix}
\end{aligned}
$$

を得る。行列式$G(1) := \det\operatorname{Gram}(\Theta_1 w)$と$G(\xi) := \det\operatorname{Gram}(\Theta_\xi w)$を求めると

$$
\begin{aligned}
G(1) &= \frac{1}{4}\cdot 2 - \frac{1}{4} = \frac{1}{4}, \\
G(\xi) &= \frac{1}{4}\cdot\frac{10}{9} - \frac{1}{4} = \frac{10 - 9}{36} = \frac{1}{36}
\end{aligned}
$$

であり、同じ基底$w$の上で比をとれば$G(1) = G(\xi)\frac{Z(1)}{Z(\xi)} = \frac{1}{36}\cdot 9 = \frac{1}{4}$がぴったり成り立つ。

この小模型では整化の構造も見える。$y_1 = (1/2, 0)^{\mathsf{T}}$は素数$\ell = 2$で行結合行列$u = (2)$、$\ell \ne 2$で$u = (1)$を掛けると$\Theta_1 y_1$と$\Theta_\xi y_1$（$\ell \ne 3$）が同時に整座標$\mathbb{Z}^2$に入る。一方、補充列$z_1$にはスカラー因子$\gamma(1) = 1,\ \gamma(\xi) = 3$を掛けて分母を払うと$\gamma(\xi)\Theta_\xi z_1 = (3, 1)^{\mathsf{T}} \in \mathbb{Z}^2$となり、$\lvert\gamma(\xi)\rvert^2 G(\xi) = 9 \cdot \frac{1}{36} = \frac{1}{4}$は$3$を分母に含まない。

### 標的空間の基底延長とグラム行列式比

現実の証明の舞台へ戻ろう。以下ではサーナウらによる短縮版の読みやすい版[`[Ser26]`](../references/bibliography.md#bib-ser26)が固定する補助データ$D$（同資料で`New.Data`と表される設定）のもとで議論する。

<!--ref:theta-lifts#thm-53-5|第{n}章 定理 {n}.5-->[第53章 定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->が定めた有限次元の複素内積空間$\mathcal{H}_0$（次元$d_T := \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）と、各許容捻り$\xi$に対する線形写像$\Theta_\xi\colon \mathcal{H}_0 \to \mathcal{H}_\xi'$を考える。内積はいずれも第$1$変数共役線形・第$2$変数線形とする。

ここで許容捻り$\xi$は同資料で`MFoldTwist`と呼ばれ、任意の$m$個の指標の組ではなく**ただ$1$つの指標の捻り**であって、固定した補助素点集合$Q$の各元$w \in Q$と各$1 \le j \le m$に対して局所指標の冪$\psi_w^j \ne 1$を満たすものである。各許容捻り$\xi$には<!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の同時整化で除外素数の積を担う正整数$q(\xi) \in \mathbb{N}$が定まっている。

まず写像$\Theta_\xi$の単射性を確認しよう。<!--ref:doubling-rallis#thm-55-5|第{n}章 定理 {n}.5-->[第55章 定理 55.5](./ch55-doubling-method-and-rallis-formula.md#thm-55-5)<!--/ref-->によりすべての許容捻り$\xi$で$Z(\xi) := \det(\Theta_\xi^*\Theta_\xi) > 0$が成り立つから、線形作用素$\Theta_\xi^*\Theta_\xi \in \operatorname{End}_{\mathbb{C}}(\mathcal{H}_0)$は可逆である。もし$v \in \mathcal{H}_0$が$\Theta_\xi v = 0$を満たせば$(\Theta_\xi^*\Theta_\xi)v = \Theta_\xi^*(\Theta_\xi v) = 0$から$v = 0$が従うため、すべての許容捻り$\xi$に対して$\Theta_\xi$は単射である。

いま$\mathcal{H}_0$の一次独立な$n$本のベクトルの組$y = (y_1, \dots, y_n)$（$0 \le n \le d_T$）が与えられたとする。有限次元ベクトル空間の基底延長の定理により、$n' := d_T - n \ge 0$本のベクトル$z = (z_1, \dots, z_{n'})$を補って$\mathcal{H}_0$の基底

$$
w := (y, z) = (y_1, \dots, y_n, z_1, \dots, z_{n'})
$$

を組むことができる（$n' = 0$、すなわち$n = d_T$のときは$z$を空の組とし$w = y$とみなす）。なお本節では任意の基底延長に対して成立する線形代数の等式を示し、実際に<!--ref:arithmetic-lower-bound#sec-56-5|§{n}.5-->[§56.5](#sec-56-5)<!--/ref-->で用いる整性とノルム上界を満たす補充列$z$の存在は[`[Ser26]`](../references/bibliography.md#bib-ser26)の生成定理から後ほど導く。

単射性から像$w(\xi) := (\Theta_\xi w_1, \dots, \Theta_\xi w_{d_T})$も一次独立になり、<!--ref:gram-upper-bound#def-54-1|第{n}章 定義 {n}.1-->[第54章 定義 54.1](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-1)<!--/ref-->のグラム行列$\operatorname{Gram}(\Theta_\xi w) := \bigl(\langle \Theta_\xi w_i, \Theta_\xi w_j \rangle_{\mathcal{H}_\xi'}\bigr)_{1 \le i, j \le d_T}$は正定値エルミート行列である。この行列式が$G(\xi) := \det\operatorname{Gram}(\Theta_\xi w) = \det\operatorname{Gram}(w)\,Z(\xi)$と因数分解されることを、正規直交基底の行列表示で証明しよう（<!--ex:doubling-rallis#exr-55-4|第{n}章 問題 {n}.4-->[第55章 問題 55.4](../exercises/ex55.md#exr-55-4)<!--/ex-->の一般形にあたる）。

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

**証明.** **(1)** $\mathcal{H}_0$の正規直交基底$e = (e_1, \dots, e_{d_T})$を$1$組固定する（有限次元複素内積空間ではグラム＝シュミットの直交化法で構成できる）。$w$も$\mathcal{H}_0$の基底であるため、展開係数$w_j = \sum_{a=1}^{d_T} C_{aj} e_a$を並べた行列$C = (C_{aj}) \in M_{d_T}(\mathbb{C})$は正則行列$\mathrm{GL}_{d_T}(\mathbb{C})$に属する。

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

**(2)** 特に$\xi = 1$では$G(1) = \det\operatorname{Gram}(w)\,Z(1) > 0$である。$Z(\xi) > 0$と$\det\operatorname{Gram}(w) > 0$を用いて$\det\operatorname{Gram}(w)$を消去すれば、式(56.1)の$G(1) = G(\xi)\frac{Z(1)}{Z(\xi)}$が従う。$\blacksquare$

式(56.1)の核心は見かけ以上に深い。左辺$G(1) > 0$は捻り$\xi$に一切依存しないただ$1$つの正の実数であるのに対し、右辺に現れる$\xi$は、次に導入する各素数$\ell$と各埋め込み$\iota$ごとに都合のよい許容捻り$\xi_\iota$へ自由に取り替えられる。$3$次元の具体例でこの等式と同時整化の手計算を確かめる問題は<!--ex:arithmetic-lower-bound#exr-56-1|問題 {n}.1-->[問題 56.1](../exercises/ex56.md#exr-56-1)<!--/ex-->で扱う。

---

<a id="sec-56-2"></a>
## §56.2 積公式と族の高さ

::: prereq
### 算術の基本定理と有理整数の素因数指数 | <!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
正の整数の素因数分解の一意性と、各素数$\ell$での指数$\nu_\ell(n)$。

### 代数体の最小多項式とノルム | <!--ref:number-fields#def-42-1|第{n}章 定義 {n}.1-->[第42章 定義 42.1](./ch42-number-fields-and-inert-primes.md#def-42-1)<!--/ref-->・<!--ref:number-fields#prop-42-1|命題 {n}.1-->[命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->
代数体$K$の元の最小多項式、左乗法の行列式としてのノルム$\mathrm{N}_{K/\mathbb{Q}}(\alpha)$、および最小多項式の定数項表示。

### 素イデアル一意分解と単項イデアルの絶対ノルム | <!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->
整数環$\mathcal{O}_K$での非零整イデアルの素イデアル一意分解、絶対ノルム$\mathrm{N}(\mathfrak{a})$の乗法性、および$\mathrm{N}(\alpha\mathcal{O}_K) = \lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert$。

### ガウス整数環での素数分解 | <!--ref:cm-fields-inert-primes#sec-43-1|第{n}章 §{n}.1-->[第43章 §43.1](./ch43-cm-fields-and-inert-primes.md#sec-43-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#def-43-1|定義 {n}.1-->[定義 43.1](./ch43-cm-fields-and-inert-primes.md#def-43-1)<!--/ref-->
$\mathbb{Z}[i]$における$2$（分岐）、$3$（不活性）、$5$（分解）の具体構造と、分岐指数・剰余次数。
:::

ひとつの定数$G(1)$を、場所ごとに違う許容捻り$\xi_\iota$で表した式(56.1)の両辺から不等式を引き出すには、有理数や代数的数の「すべての場所での大きさ」を釣り合わせる道具が必要になる。その土台となるのが**積公式**（product formula）である。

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
>    \left(\prod_{v=1}^{r_1} \lvert\tau_v(\alpha)\rvert \prod_{w=1}^{r_2} \lvert\tau_{r_1 + w}(\alpha)\rvert^2\right)
>    \prod_{\mathfrak{p}} \mathrm{N}(\mathfrak{p})^{-v_{\mathfrak{p}}(\alpha)} = 1
>    $$
>
>    が成り立つ。全埋め込み$\{\tau_u\}_{u=1}^s$および各素数$\ell \in \mathcal{P}$上の全埋め込み$\{\kappa_{\ell, u}\colon K \hookrightarrow \overline{\mathbb{Q}_\ell}\}_{u=1}^s$で書けば
>
>    $$
>    \frac{1}{s}\sum_{u=1}^s \log\lvert\tau_u(\alpha)\rvert + \frac{1}{s}\sum_{\ell \in \mathcal{P}}\sum_{u=1}^s \log\lvert\kappa_{\ell, u}(\alpha)\rvert_\ell = 0
>    $$
>
>    となる（全次数$s$で割らない形では$\prod_{u=1}^s \lvert\tau_u(\alpha)\rvert \prod_{\ell \in \mathcal{P}}\prod_{u=1}^s \lvert\kappa_{\ell, u}(\alpha)\rvert_\ell = 1$）。

**証明.** **(1)** $q = \pm a/b$（$a, b \in \mathbb{N}$）を素因数分解すると$a = \prod_{\ell \in \mathcal{P}} \ell^{\nu_\ell(a)}$、$b = \prod_{\ell \in \mathcal{P}} \ell^{\nu_\ell(b)}$（有限個を除き指数は$0$）であるから、$\lvert q\rvert_\infty = \prod_{\ell \in \mathcal{P}} \ell^{v_\ell(q)}$となる。$\lvert q\rvert_\ell = \ell^{-v_\ell(q)}$を掛ければ$\ell^{v_\ell(q)}\ell^{-v_\ell(q)} = 1$がすべての$\ell$で打ち消し合い、積は$1$、対数をとれば$0$になる。

**(2)** $\alpha = \beta/\gamma$（$\beta, \gamma \in \mathcal{O}_K \setminus \{0\}$）をとる。もし$\beta/\gamma = \beta'/\gamma'$なら$\beta\gamma' = \beta'\gamma$ゆえ、<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (1)の素イデアル分解の一意性より$v_{\mathfrak{p}}(\beta\mathcal{O}_K) - v_{\mathfrak{p}}(\gamma\mathcal{O}_K)$は表示に依らない。同定理(2), (3)と$\mathrm{N}_{K/\mathbb{Q}}$の乗法性から

$$
\begin{aligned}
\prod_{\mathfrak{p}} \mathrm{N}(\mathfrak{p})^{v_{\mathfrak{p}}(\alpha)}
&= \frac{\prod_{\mathfrak{p}} \mathrm{N}(\mathfrak{p})^{v_{\mathfrak{p}}(\beta\mathcal{O}_K)}}{\prod_{\mathfrak{p}} \mathrm{N}(\mathfrak{p})^{v_{\mathfrak{p}}(\gamma\mathcal{O}_K)}} \\
&= \frac{\mathrm{N}(\beta\mathcal{O}_K)}{\mathrm{N}(\gamma\mathcal{O}_K)}
= \frac{\lvert\mathrm{N}_{K/\mathbb{Q}}(\beta)\rvert}{\lvert\mathrm{N}_{K/\mathbb{Q}}(\gamma)\rvert}
= \bigl\lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\bigr\rvert
\end{aligned}
$$

を得る。

一方、$\alpha$の$\mathbb{Q}$上の最小多項式を$m_\alpha(X) = X^d + \cdots + c_0 \in \mathbb{Q}[X]$とおく（$r := s/d \in \mathbb{N}$）。複素数体$\mathbb{C}$上で$m_\alpha(X)$は分離多項式（$\operatorname{char}\mathbb{Q} = 0$で既約）ゆえ相異なる$d$個の根$\alpha_1, \dots, \alpha_d \in \mathbb{C}$をもち、$\prod_{j=1}^d \alpha_j = (-1)^d c_0$を満たす。各$\mathbb{Q}(\alpha) \hookrightarrow \mathbb{C}$（$\alpha \mapsto \alpha_j$）を$K$全体へ延長する方法はちょうど$r = [K : \mathbb{Q}(\alpha)]$通りあるため、<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (1)より

$$
\prod_{u=1}^s \tau_u(\alpha) = \left(\prod_{j=1}^d \alpha_j\right)^r = (-1)^s c_0^r = \mathrm{N}_{K/\mathbb{Q}}(\alpha)
$$

となる。非実複素埋め込みでは$\lvert\overline{\tau_w(\alpha)}\rvert = \lvert\tau_w(\alpha)\rvert$ゆえ$\prod_{v=1}^{r_1}\lvert\tau_v(\alpha)\rvert \prod_{w=1}^{r_2}\lvert\tau_{r_1 + w}(\alpha)\rvert^2 = \prod_{u=1}^s \lvert\tau_u(\alpha)\rvert = \lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert$となり、上式と掛け合わせて第$1$の積公式を得る。

さらに各素数$\ell \in \mathcal{P}$と$\mathbb{Q}_\ell$の代数閉包$\overline{\mathbb{Q}_\ell}$についても、$m_\alpha(X)$は$\overline{\mathbb{Q}_\ell}$上で$d$個の相異なる根に分かれ、$K \hookrightarrow \overline{\mathbb{Q}_\ell}$なる全$s$個の埋め込み$\kappa_{\ell, 1}, \dots, \kappa_{\ell, s}$にわたる積は同じ代数計算で$\prod_{u=1}^s \kappa_{\ell, u}(\alpha) = \mathrm{N}_{K/\mathbb{Q}}(\alpha) \in \mathbb{Q}^\times$に等しい。$\overline{\mathbb{Q}_\ell}$上の$\ell$進絶対値$\lvert\cdot\rvert_\ell$は乗法的であり有理数上では通常の$\lvert\cdot\rvert_\ell$に一致するから、$\prod_{u=1}^s \lvert\kappa_{\ell, u}(\alpha)\rvert_\ell = \lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert_\ell$を得る。したがって$q := \mathrm{N}_{K/\mathbb{Q}}(\alpha) \in \mathbb{Q}^\times$に(1)を適用して

$$
\left(\prod_{u=1}^s \lvert\tau_u(\alpha)\rvert\right) \prod_{\ell \in \mathcal{P}}\left(\prod_{u=1}^s \lvert\kappa_{\ell, u}(\alpha)\rvert_\ell\right)
= \lvert q\rvert_\infty \prod_{\ell \in \mathcal{P}} \lvert q\rvert_\ell = 1
$$

が従い、対数をとって$s$で割れば所望の等式を得る。$\blacksquare$

ガウス数体$K = \mathbb{Q}(i)$（$s = 2,\ r_1 = 0,\ r_2 = 1$）で手計算しよう。たとえば

$$
\alpha := \frac{(1 + i)^3(2 + i)^2}{3} \in \mathbb{Q}(i)^\times
$$

を展開すると$(1 + i)^3 = -2 + 2i$、$(2 + i)^2 = 3 + 4i$より$\alpha = \frac{-14 - 2i}{3}$となる。$\mathbb{Q}(i)$は無限素点が$1$個の複素対なので、通常絶対値そのものではなく**二乗**したノルム$N = \lvert\alpha\rvert^2 = \frac{(-14)^2 + (-2)^2}{9} = \frac{200}{9}$をとる。

一方、有限素点側は<!--ref:cm-fields-inert-primes#sec-43-1|第{n}章 §{n}.1-->[第43章 §43.1](./ch43-cm-fields-and-inert-primes.md#sec-43-1)<!--/ref-->で確かめた$3$通りの分解と照らし合わせて計算できる。素数$2$は$\mathfrak{p}_2 = (1 + i)$（$\mathrm{N}(\mathfrak{p}_2) = 2$）へ分岐するため$v_{\mathfrak{p}_2}(\alpha) = 3$で$\lvert\alpha\rvert_{\mathfrak{p}_2} = 2^{-3} = \frac{1}{8}$となる。

素数$3$は$\mathfrak{p}_3 = (3)$として不活性のまま残り、剰余次数$2$から絶対ノルム$\mathrm{N}(\mathfrak{p}_3) = 3^2 = 9$をもつため、$v_{\mathfrak{p}_3}(\alpha) = -1$より$\lvert\alpha\rvert_{\mathfrak{p}_3} = 9^1 = 9$となる。素数$5$は$\mathfrak{p}_5 = (2 + i)$と$\overline{\mathfrak{p}}_5 = (2 - i)$（各ノルム$5$）に分解し、$v_{\mathfrak{p}_5}(\alpha) = 2,\ v_{\overline{\mathfrak{p}}_5}(\alpha) = 0$から$\lvert\alpha\rvert_{\mathfrak{p}_5} = 5^{-2} = \frac{1}{25}$、$\lvert\alpha\rvert_{\overline{\mathfrak{p}}_5} = 1$である。

すべてを掛け合わせると

$$
\lvert\alpha\rvert^2 \cdot \lvert\alpha\rvert_{\mathfrak{p}_2} \cdot \lvert\alpha\rvert_{\mathfrak{p}_3} \cdot \lvert\alpha\rvert_{\mathfrak{p}_5}
= \frac{200}{9} \cdot \frac{1}{8} \cdot 9 \cdot \frac{1}{25} = 1
$$

となり、分岐・不活性・分解のすべてが調和して積公式が釣り合う（非単項イデアルを含む$\mathbb{Q}(\sqrt{-5})$での手計算は<!--ex:arithmetic-lower-bound#exr-56-2|問題 {n}.2-->[問題 56.2](../exercises/ex56.md#exr-56-2)<!--/ex-->で確かめる）。

### 超越基底と同型の延長

補題 56.1 (2)に現れた代数体$K \subset \mathbb{C}$の各埋め込みを、$\mathbb{C}$の自己同型や体同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$全体へ延長する手順を明確にしておこう。ここでは本書で証明せず、ミルンの講義録 *Fields and Galois Theory*（[`[MilneFT22]`](../references/bibliography.md#bib-milneft22)）の体論の標準結果を用いる。具体的には、同書 Theorem 6.6（p. 90、代数閉包への埋め込みと同型の延長）、Theorem 9.13（p. 116、任意の体拡大における超越基底の存在）、ならびに Proposition 9.16 および Remarks 9.17–9.18（p. 117、超越次数が等しい代数閉体間の体同型と$\mathbb{C}$の自己同型の存在）である。

ここで、$\mathbb{C}$と$\overline{\mathbb{Q}_\ell}$が同型であることと、個々の部分体の埋め込みを全同型へ延長することの$2$段階を区別しておく。第$1$に、標数$0$の代数閉体$\mathbb{C}$と$\overline{\mathbb{Q}_\ell}$はともに素体$\mathbb{Q}$上同じ非可算濃度（連続体濃度$2^{\aleph_0}$）の超越基底をもつため、[`[MilneFT22]`](../references/bibliography.md#bib-milneft22) Proposition 9.16 および Remarks 9.17–9.18 により体同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$が存在する。

第$2$に、任意の部分数体$K \subset \mathbb{C}$と個別の埋め込み$\tau\colon K \hookrightarrow \mathbb{C}$または$\kappa\colon K \hookrightarrow \overline{\mathbb{Q}_\ell}$をとる。[`[MilneFT22]`](../references/bibliography.md#bib-milneft22) Theorem 9.13 により$\mathbb{C}/K$の超越基底$B$および$\mathbb{C}/\tau(K)$（あるいは$\overline{\mathbb{Q}_\ell}/\kappa(K)$）の超越基底$B'$をとると、同じ連続体濃度をもつため全単射$B \xrightarrow{\sim} B'$が存在し、$K(B)$から$\tau(K)(B')$（あるいは$\kappa(K)(B')$）への体同型が定まる。$\mathbb{C}$や$\overline{\mathbb{Q}_\ell}$はその代数閉包ゆえ、[`[MilneFT22]`](../references/bibliography.md#bib-milneft22) Theorem 6.6 により$\sigma|_K = \tau$を満たす$\sigma \in \operatorname{Aut}(\mathbb{C})$や、$\iota|_K = \kappa$を満たす体同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$へ延長できる。

### 族の対数高さ上界と演算規則

この同型延長と積公式をそのまま複素数族の上へ載せた尺度が、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.HeightLe`にあたる次の定義である。以下、添字集合$\mathcal{I}$を、素数$\ell \in \mathcal{P}$と体同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$の組$(\ell, \iota)$全体とする。

<a id="def-56-1"></a>
> **定義 56.1（族の対数高さ上界 $\mathrm{HeightLe}$）**
> 各組$\iota = (\ell, \iota) \in \mathcal{I}$に対して複素数$Y_\iota \in \mathbb{C}$を対応させる族$Y = (Y_\iota)_{\iota \in \mathcal{I}}$と実数$c \in \mathbb{R}$に対し、**$Y$が対数高さ上界$c$を満たす**（記法：$\mathrm{HeightLe}(c, Y)$）とは、$Y$の各元と無関係に選んだ共通の$H \in \mathbb{C}^\times$、実数$\alpha \in \mathbb{R}$、および各素数$\ell \in \mathcal{P}$に対する非負実数$h_\ell \ge 0$（有限個を除くすべてで$0$であるという仮定は置かない）が存在して、次の$3$条件を満たすことをいう。
>
> 1. すべての体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$に対して$\lvert\sigma(H)\rvert \le \exp(\alpha)$。
> 2. すべての組$(\ell, \iota) \in \mathcal{I}$に対して$\lvert\iota(H Y_\iota)\rvert_\ell \le \ell^{h_\ell}$。
> 3. 素数の任意の有限部分集合$T \subset \mathcal{P}$に対して$\alpha + \sum_{\ell \in T} h_\ell \log \ell \le c$。

定数族の簡単な例で感覚を確かめよう。定数族$Y_\iota \equiv 2$に対して$H := \frac{1}{2} \in \mathbb{C}^\times$、$\alpha := -\log 2$、$h_\ell := 0$と選ぶと、全$\sigma$で$\lvert\sigma(1/2)\rvert = \frac{1}{2} = \exp(-\log 2)$、全$(\ell, \iota)$で$\lvert\iota(\frac{1}{2}\cdot 2)\rvert_\ell = 1 = \ell^0$となるため、$\mathrm{HeightLe}(-\log 2, 2)$が成り立つ。

このように$\mathrm{HeightLe}(c, Y)$における$\alpha$や$c$は負の値もとることができ、非負値に正規化された通常のヴェイユの高さとは異なる片側の尺度<!--mn:mn-56-2-->である。

::: margin mn-56-2 | ヴェイユの高さとの違い | 通常のヴェイユの高さとは異なる片側の尺度
通常のヴェイユ高さは各素点で$\max(1, \lvert\cdot\rvert_v)$の対数を和して常に非負になりますが、本節の尺度では有限個でない$h_\ell$を許し、$H$の無限素点側の縮小によって$\alpha < 0$や$c < 0$も自然に現れます。定数族$Y_\iota \equiv z$では$- \log(\text{高さ})$に似た上界を与えます。
:::

後に何度も使う基本の演算規則をまとめて証明しておこう。

<a id="lem-56-2"></a>
> **補題 56.2（$\mathrm{HeightLe}$の基本演算規則）**
> 1. **単調性**：$\mathrm{HeightLe}(c, Y)$かつ$c \le c'$ならば$\mathrm{HeightLe}(c', Y)$。
> 2. **対数込み局所上界からの移行**：$H \in \mathbb{C}^\times$、$\alpha \in \mathbb{R}$、および実数列$(e_\ell)_{\ell \in \mathcal{P}} \subset \mathbb{R}$（負の項を含んでよい）が存在し、全$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\lvert\sigma(H)\rvert \le \exp(\alpha)$、全$(\ell, \iota) \in \mathcal{I}$で$\lvert\iota(H Y_\iota)\rvert_\ell \le \exp(e_\ell)$、かつ全有限集合$T \subset \mathcal{P}$で$\alpha + \sum_{\ell \in T} e_\ell \le c$ならば、$\mathrm{HeightLe}(c, Y)$が成り立つ。
> 3. **積と非負整数冪**：$\mathrm{HeightLe}(c_1, Y)$かつ$\mathrm{HeightLe}(c_2, Z)$ならば点ごとの積について$\mathrm{HeightLe}(c_1 + c_2, YZ)$が成り立つ。とくに任意の$k \in \mathbb{Z}_{\ge 0}$に対し$\mathrm{HeightLe}(c, Y) \implies \mathrm{HeightLe}(kc, Y^k)$である。
> 4. **一様有界な非零元の逆数**：$z \in \mathbb{C}^\times$と$A \in \mathbb{R}$について、全$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\lvert\sigma(z)\rvert \le \exp(A)$が成り立つならば、定数族$1/z$は$\mathrm{HeightLe}(A, 1/z)$を満たす。
> 5. **$\ell$と互いに素な正整数の有理数冪**：各$(\ell, \iota) \in \mathcal{I}$に$\ell \nmid q_\iota$なる正整数$q_\iota \in \mathbb{N}$と有理数$r_\iota \in \mathbb{Q}$が与えられ、$Y_\iota$が$\mathbb{C}$内で$q_\iota^{r_\iota}$の（実数としての）値あるいはそれに$1$の冪根を掛けた値であるとき、$\mathrm{HeightLe}(0, Y)$が成り立つ。

**証明.** **(1)** 定義 56.1 (3)の右辺$c$を$c'$に取り替えるだけで明らかである。

**(2)** 各素数$\ell \in \mathcal{P}$に対し$h_\ell := \frac{\max(e_\ell, 0)}{\log \ell} \ge 0$とおく（$\log\ell > 0$）。任意の$(\ell, \iota) \in \mathcal{I}$で$e_\ell \le \max(e_\ell, 0) = h_\ell \log\ell$ゆえ$\lvert\iota(H Y_\iota)\rvert_\ell \le \exp(e_\ell) \le \ell^{h_\ell}$である。また任意の有限集合$T \subset \mathcal{P}$に対し$T_+ := \{\ell \in T : e_\ell > 0\} \subseteq T$も有限集合であるから、仮定を$T_+$に適用して

$$
\alpha + \sum_{\ell \in T} h_\ell \log \ell = \alpha + \sum_{\ell \in T_+} e_\ell \le c
$$

を得る。

**(3)** $(H_1, \alpha_1, (h_{1, \ell}))$と$(H_2, \alpha_2, (h_{2, \ell}))$をそれぞれの証人とすると、$H := H_1 H_2 \in \mathbb{C}^\times$、$\alpha := \alpha_1 + \alpha_2$、$h_\ell := h_{1, \ell} + h_{2, \ell} \ge 0$について$\lvert\sigma(H)\rvert = \lvert\sigma(H_1)\rvert\lvert\sigma(H_2)\rvert \le \exp(\alpha_1 + \alpha_2)$、$\lvert\iota(H Y_\iota Z_\iota)\rvert_\ell \le \ell^{h_{1, \ell} + h_{2, \ell}}$、さらに任意の有限$T \subset \mathcal{P}$で

$$
\alpha + \sum_{\ell \in T} h_\ell \log \ell
= \left(\alpha_1 + \sum_{\ell \in T} h_{1, \ell}\log\ell\right) + \left(\alpha_2 + \sum_{\ell \in T} h_{2, \ell}\log\ell\right)
\le c_1 + c_2
$$

となる。$k = 0$のときは$H = 1, \alpha = 0, h_\ell = 0$が$\mathrm{HeightLe}(0, 1)$を与え、$k \ge 1$は積を$k$回繰り返して従う。

**(4)** $H := z \in \mathbb{C}^\times$、$\alpha := A$、$h_\ell := 0$とおく。すべての$\sigma$で$\lvert\sigma(H)\rvert = \lvert\sigma(z)\rvert \le \exp(A)$、すべての$(\ell, \iota)$で$\lvert\iota(H \cdot z^{-1})\rvert_\ell = \lvert 1\rvert_\ell = 1 = \ell^0$、すべての有限$T$で$A + \sum_{\ell \in T} 0 = A$となる。

**(5)** $H := 1,\ \alpha := 0,\ h_\ell := 0$とおく。$\lvert\sigma(1)\rvert = 1 = \exp(0)$であり、各$(\ell, \iota)$で$r_\iota = a/b$（$a \in \mathbb{Z},\ b \in \mathbb{N}$）かつ$Y_\iota^{2b} = q_\iota^{2a}$（$1$の冪根を含む場合はさらにその位数乗をとる）とすれば、$\ell \nmid q_\iota$より$\lvert\iota(q_\iota)\rvert_\ell = 1$であるから$\lvert\iota(Y_\iota)\rvert_\ell^{2b} = \lvert\iota(q_\iota)\rvert_\ell^{2a} = 1$、よって$\lvert\iota(Y_\iota)\rvert_\ell = 1 = \ell^0$となる。$\blacksquare$

### 定数族$1$の高さ非負性と結合不等式

ここで本節の主定理を導こう。[`[Ser26]`](../references/bibliography.md#bib-ser26)では、定数族$1$が$\mathrm{HeightLe}(c, 1)$を満たせば$0 \le c$となる命題`New.HeightLe.nonneg_of_one`（そこで$H$の代数性を示す箇所が`isAlgebraic_of_norm_complexToCp_le`である）と、定数族$z \ne 0$に対する結合定理`New.HeightLe.neg_le_of_norm_map_le`が証明されている。次の定理では、補題 56.1と`[MilneFT22]`の同型延長を用いてこの$2$つの命題を自力で証明する。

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

背理法により$H$が$\mathbb{Q}$上超越的であると仮定する。[`[MilneFT22]`](../references/bibliography.md#bib-milneft22) Theorem 9.13（p. 116）を拡大$\mathbb{C}/\mathbb{Q}(H)$に適用し、超越基底$B_0$を選べば、$B := \{H\} \sqcup B_0$は$\mathbb{C}/\mathbb{Q}$の超越基底になる。ここで正整数$N \in \mathbb{N}$を$N > \lvert H\rvert + \exp(\alpha)$を満たすように選ぶと、$H + N$は$\mathbb{Q}(B_0)$上超越的であり$\mathbb{Q}(H, B_0) = \mathbb{Q}(H + N, B_0)$が成り立つ。したがって$H \mapsto H + N$とし$B_0$の各元を固定する写像は$\mathbb{Q}(B)$の自己同型を与え、[`[MilneFT22]`](../references/bibliography.md#bib-milneft22) Theorem 6.6（p. 90）により$\sigma(H) = H + N$を満たす体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$に延長される。しかし

$$
\lvert\sigma(H)\rvert = \lvert H + N\rvert \ge N - \lvert H\rvert > \exp(\alpha)
$$

となり、定義 56.1 (1)に矛盾する。よって$H$は$\mathbb{Q}$上代数的である。なお[`[Ser26]`](../references/bibliography.md#bib-ser26)の`isAlgebraic_of_norm_complexToCp_le`では、$2$進側の全同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_2}$に対する一様上界$\lvert\iota(H)\rvert_2 \le 2^{h_2}$を用い、同様の超越基底の対応で$H$を$2^{-M} t_0$（$\lvert t_0\rvert_2 = 1$なる超越元）へ移す同型の存在から同じ矛盾を導いている。

$H \in \mathbb{C}^\times$が$\mathbb{Q}$上代数的であるため、$K := \mathbb{Q}(H) \subset \mathbb{C}$は拡大次数$s := [K : \mathbb{Q}] \ge 1$の代数体になる。ノルム$q := \mathrm{N}_{K/\mathbb{Q}}(H) \in \mathbb{Q}^\times$をとり、補題 56.1 (2)の証明で用いた$K$の$s$個の複素埋め込み$\tau_1, \dots, \tau_s\colon K \hookrightarrow \mathbb{C}$および各素数$\ell \in \mathcal{P}$上の$s$個の埋め込み$\kappa_{\ell, 1}, \dots, \kappa_{\ell, s}\colon K \hookrightarrow \overline{\mathbb{Q}_\ell}$を考える。

前項で述べた通り、[`[MilneFT22]`](../references/bibliography.md#bib-milneft22) Theorem 9.13 と Theorem 6.6 により、各$\tau_u$は$\sigma_u|_K = \tau_u$なる$\sigma_u \in \operatorname{Aut}(\mathbb{C})$へ、各$\kappa_{\ell, u}$は$\iota_{\ell, u}|_K = \kappa_{\ell, u}$なる体同型$\iota_{\ell, u}\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$へ延長できる。したがって$\lvert\tau_u(H)\rvert = \lvert\sigma_u(H)\rvert \le \exp(\alpha)$および$\lvert\kappa_{\ell, u}(H)\rvert_\ell = \lvert\iota_{\ell, u}(H)\rvert_\ell \le \ell^{h_\ell}$が成り立ち、$u = 1, \dots, s$について掛け合わせれば

$$
\begin{aligned}
\lvert q\rvert_\infty &= \prod_{u=1}^s \lvert\tau_u(H)\rvert \le \exp(s\alpha), \\
\lvert q\rvert_\ell &= \prod_{u=1}^s \lvert\kappa_{\ell, u}(H)\rvert_\ell \le \ell^{s h_\ell}
\end{aligned}
$$

すなわち$\log\lvert q\rvert_\infty \le s\alpha$および$\log\lvert q\rvert_\ell \le s h_\ell \log \ell$を得る。

いま$q \in \mathbb{Q}^\times$の素因数からなる有限集合$T_q := \{\ell \in \mathcal{P} : v_\ell(q) \ne 0\}$をとれば、$T_q$の外で$\log\lvert q\rvert_\ell = 0$である。補題 56.1 (1)の有理数の積公式と定義 56.1 (3)を適用すると

$$
0 = \log\lvert q\rvert_\infty + \sum_{\ell \in T_q} \log\lvert q\rvert_\ell
\le s\alpha + \sum_{\ell \in T_q} s h_\ell \log \ell
= s\left(\alpha + \sum_{\ell \in T_q} h_\ell \log \ell\right)
\le s c
$$

となる。$s \ge 1$で割って$0 \le c$を得る。

**(2)** 補題 56.2 (4)により定数族$1/z$は$\mathrm{HeightLe}(A, 1/z)$を満たす。これと仮定$\mathrm{HeightLe}(c, z)$に補題 56.2 (3)を適用すれば定数族$1 = z \cdot (1/z)$が$\mathrm{HeightLe}(A + c, 1)$を満たすことが従い、(1)より$0 \le A + c$を得る。$\blacksquare$

式(56.2)の仮定において「$1$つの通常絶対値$\lvert z\rvert \le \exp(A)$」ではなく「すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\lvert\sigma(z)\rvert \le \exp(A)$」を課す意味を、代数的整数$z_n := (1 - \sqrt{2})^n$（$n \in \mathbb{N}$）で確かめよう。$\mathbb{Z}[\sqrt{2}]$の元$z_n$はモニック整数係数多項式の根であり、すべての$(\ell, \iota) \in \mathcal{I}$で$\lvert\iota(z_n)\rvert_\ell \le 1$ゆえ$H = 1, \alpha = 0, h_\ell = 0$として$\mathrm{HeightLe}(0, z_n)$を満たす。

もし恒等埋め込みでの絶対値$\lvert z_n\rvert = (\sqrt{2} - 1)^n$だけで$A_n = n\log(\sqrt{2} - 1) < 0$をとれるなら$A_n + 0 < 0$となって式(56.2)に反する。しかし$\sqrt{2} \mapsto -\sqrt{2}$を含む自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$に対しては$\lvert\sigma(z_n)\rvert = (1 + \sqrt{2})^n > 1$となるため、全$\sigma$に一様な上界は$A_n = n\log(1 + \sqrt{2}) > 0$まで膨らみ、$A_n + c \ge 0$が正しく保たれるのである。

---

<a id="sec-56-3"></a>
## §56.3 二つの整化とひとつの定数

::: prereq
### 混合グラム行列と余体積上界 | <!--ref:gram-upper-bound#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-2)<!--/ref-->・<!--ref:gram-upper-bound#lem-54-1|補題 {n}.1-->[補題 54.1](./ch54-inert-factor-extraction-and-gram-upper-bound.md#lem-54-1)<!--/ref-->
体自己同型$\sigma$で$\Theta_1 y$を移した行列$G_\sigma(y)$の条件$\mathrm{CovolumeLe}(y, c)$と、混合グラム行列による$\lvert\sigma(\det G_{\mathrm{id}}(y))\rvert \le \exp(c)$の評価。

### 同時整化指数の上界 | <!--ref:gram-upper-bound#def-54-3|第{n}章 定義 {n}.3-->[第54章 定義 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-3)<!--/ref-->
すべての組$(\ell, \iota) \in \mathcal{I}$で許容捻りを同時に整化する行結合行列の行列式評価$\mathrm{IndexLe}(y, \delta)$。

### 基底補充によるグラム行列式の比 | <!--ref:arithmetic-lower-bound#prop-56-1|§{n}.1 命題 {n}.1-->[§56.1 命題 56.1](#prop-56-1)<!--/ref-->
一次独立な組$y$を補充列$z$で基底$w = (y, z)$に延長したときの等式$G(1) = G(\xi)Z(1)/Z(\xi)$。

### 族の高さと非零定数族の結合不等式 | <!--ref:arithmetic-lower-bound#lem-56-2|§{n}.2 補題 {n}.2-->[§56.2 補題 56.2](#lem-56-2)<!--/ref-->・<!--ref:arithmetic-lower-bound#thm-56-1|定理 {n}.1-->[定理 56.1](#thm-56-1)<!--/ref-->
$\mathrm{HeightLe}$の演算規則と、一様上界$\lvert\sigma(z)\rvert \le \exp(A)$をもつ定数族に対する$0 \le A + c$。
:::

材料はすべて揃った。本節では、<!--ref:gram-upper-bound#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-2)<!--/ref-->の$\mathrm{CovolumeLe}(y, c)$および<!--ref:gram-upper-bound#def-54-3|定義 {n}.3-->[定義 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-3)<!--/ref-->の$\mathrm{IndexLe}(y, \delta)$と、補充列の条件から定数$G(1)$の無限素点側・有限素点側の双方を抑え、定数$c + 2\delta$に対する抽象下界不等式を自力で証明する。

### 共役合成$\iota'$と同時整化の噛み合わせ

まず$\ell$進側の整化を正確に追おう。各組$\iota = (\ell, \iota) \in \mathcal{I}$に対し、$\ell \nmid q(\xi_\iota)$を満たす許容捻り$\xi_\iota$が$1$つ選ばれているとする（同じ素数$\ell$の上であっても、同型$\iota$ごとに異なる$\xi_\iota$を選んでよい）。

ここで内積$\langle \phi', \phi \rangle_{\mathcal{H}_\xi'}$が第$1$変数について**複素共役線形**である点に注意しよう。スカラー$a, b \in \mathbb{C}$を掛けて内積$\langle a\phi', b\phi \rangle_{\mathcal{H}_\xi'} = \overline{a}b\langle \phi', \phi \rangle_{\mathcal{H}_\xi'}$をとり、さらに$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$で送ると、第$1$変数のスカラー$a$には合成写像

$$
\iota'(a) := \iota(\overline{a}) \qquad (a \in \mathbb{C})
$$

が作用する。複素共役と体同型$\iota$の合成であるため、$\iota'\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$もまた同じ素数$\ell$の上の体同型であり、$(\ell, \iota') \in \mathcal{I}$をなす。

よって<!--ref:gram-upper-bound#def-54-3|第{n}章 定義 {n}.3-->[第54章 定義 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-3)<!--/ref-->の$\mathrm{IndexLe}(y, \delta)$（すなわち各素数$\ell$に共通の非負実数$e_\ell \ge 0$が存在し、任意の有限集合$T \subset \mathcal{P}$で$\sum_{\ell \in T} e_\ell \log \ell \le \delta$となる性質）を用いると、同じ素数$\ell$の上にある$2$つの埋め込み$(\ell, \iota)$と$(\ell, \iota')$に対し、互いに異なる行結合行列をとる必要がある<!--mn:mn-56-3-->。

::: margin mn-56-3 | 二つの埋め込みの行結合 | 互いに異なる行結合行列をとる必要がある
任意の体同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$は複素共役と可換とは限らないため、第$2$変数側を$\iota$で整にする行結合$u$と、第$1$変数側を$\iota'$で整にする行結合$u'$を同じ素数$\ell$の上でも別々に選ぶ必要があります。
:::

すなわち、$(\ell, \iota)$に対しては$\lvert\iota(\det u)\rvert_\ell \ge \ell^{-e_\ell}$なる$u \in \mathrm{GL}_n(\mathbb{C})$が存在して、$\ell \nmid q(\tilde{\xi})$を満たす**すべての**許容捻り$\tilde{\xi}$について行結合$\sum_{b=1}^n u_{jb}\Theta_{\tilde{\xi}} y_b$が$\iota$で整になる。同時に、$(\ell, \iota')$に対しては$\lvert\iota'(\det u')\rvert_\ell \ge \ell^{-e_\ell}$なる$u' \in \mathrm{GL}_n(\mathbb{C})$が存在して、$\ell \nmid q(\tilde{\xi})$を満たす**すべての**許容捻り$\tilde{\xi}$について行結合$\sum_{a=1}^n u'_{ia}\Theta_{\tilde{\xi}} y_a$が$\iota'$で整になる。

ここで$\mathrm{IndexLe}(y, \delta)$の「$\ell \nmid q(\tilde{\xi})$なるすべての許容捻り$\tilde{\xi}$を同時に整化する」という性質が効いてくる。$\iota'$用の$u'$は本来$(\ell, \iota')$に属するものであっても、$\ell \nmid q(\xi_\iota)$を共有するため、**両側の変数に同じ許容捻り$\xi := \xi_\iota$**を代入して、単一の内積空間$\mathcal{H}_{\xi_\iota}'$の上で対にできるのである。

そして標的格子の内積が整性を保つ根拠として、本書では[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.TwistedLattice.norm_inner_le_one`の結果を用いる。その内容は、$\ell \nmid q(\xi)$を満たす許容捻り$\xi$と$(\ell, \iota) \in \mathcal{I}$において、第$1$引数$\phi' \in \mathcal{H}_\xi'$が$\iota'$-整であり、かつ第$2$引数$\phi \in \mathcal{H}_\xi'$が$\iota$-整であるならば、内積$\langle \phi', \phi \rangle_{\mathcal{H}_\xi'} \in \mathbb{C}$が$\iota$において$\ell$進整、すなわち$\lvert\iota(\langle \phi', \phi \rangle_{\mathcal{H}_\xi'})\rvert_\ell \le 1$を満たすというものである。

### 抽象下界不等式の導出

上記の`New.TwistedLattice.norm_inner_le_one`のみを外部から用い、それ以外のすべての段階を本節で証明して、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.TwistedLattice.covolume_add_index_nonneg`にあたる次の結合定理を導く。

<a id="thm-56-2"></a>
> **定理 56.2（同時整化と補充列・鎖の比からの抽象下界不等式）**
> 固定した補助データ$D$の標的空間$\mathcal{H}_0$（$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）において、一次独立な$n$本のベクトルの組$y = (y_1, \dots, y_n)$（$0 \le n \le d_T$）が$\mathrm{CovolumeLe}(y, c)$および$\mathrm{IndexLe}(y, \delta)$（$c, \delta \in \mathbb{R}$）を満たすとする。さらに$n' := d_T - n$本の補充列$z = (z_1, \dots, z_{n'})$が$w = (y, z)$を$\mathcal{H}_0$の基底にし、許容捻りごとの非零複素数$\gamma(\xi) \in \mathbb{C}^\times$、実数$B_s, B_d, B_v \in \mathbb{R}$、および各$\iota = (\ell, \iota) \in \mathcal{I}$に対する$\ell \nmid q(\xi_\iota)$なる許容捻り$\xi_\iota$が存在して次を満たすと仮定する。
>
> 1. **補充列の局所整性**：すべての$(\ell, \iota) \in \mathcal{I}$、$\ell \nmid q(\xi)$を満たすすべての許容捻り$\xi$、および各$1 \le k \le n'$について、$\gamma(\xi)\Theta_\xi z_k$は$\iota$で整である。
> 2. **補充列の無限素点ノルム上界**：すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$と各$1 \le k \le n'$について、$\sigma$で移した像のノルム二乗が$\lVert\Theta_1 z_k\rVert_\sigma^2 \le \exp(B_s)$を満たす。
> 3. **補充スカラーと鎖の行列式比の高さ上界**：族$\bigl(\lvert\gamma(\xi_\iota)\rvert^{-2}\bigr)_{\iota \in \mathcal{I}}$が$\mathrm{HeightLe}(B_d, \cdot)$を満たし、かつ族$\bigl(Z(1)/Z(\xi_\iota)\bigr)_{\iota \in \mathcal{I}}$が$\mathrm{HeightLe}(B_v, \cdot)$を満たす。
>
> このとき次の不等式が成り立つ。
>
> $$
> 0 \le c + 2\delta + n'(B_s + B_d) + B_v
> \tag{56.4}
> $$

**証明.** まず$n' = 0$のときは$w = y$、補充列は空であり、$n'$に比例する項はすべて$0$（空行列の行列式や空積は$1$）として以下の議論がそのまま通る。

**段階1（非アルキメデス側と$\lvert\gamma(\xi_\iota)\rvert^{2n'} G(\xi_\iota)$の高さ上界）**
任意の$\iota = (\ell, \iota) \in \mathcal{I}$を固定し、$\xi := \xi_\iota$、$\gamma := \gamma(\xi) \in \mathbb{C}^\times$とおく。$\mathrm{IndexLe}(y, \delta)$により素数$\ell$にのみ依存する非負実数$e_\ell \ge 0$（全有限集合$T \subset \mathcal{P}$で$\sum_{\ell \in T} e_\ell \log \ell \le \delta$）が存在し、$(\ell, \iota)$に対して$u \in \mathrm{GL}_n(\mathbb{C})$、$(\ell, \iota')$（$\iota'(a) = \iota(\overline{a})$）に対して$u' \in \mathrm{GL}_n(\mathbb{C})$をとれて、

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

$\ell \nmid q(\xi)$が成り立つため、$\mathrm{IndexLe}(y, \delta)$から各$f_i$（$1 \le i \le n$）は$\iota$で整、各$f'_i$（$1 \le i \le n$）は$\iota'$で整である。また仮定(1)を$(\ell, \iota)$と$(\ell, \iota')$の双方（同じ素数$\ell$ゆえ条件$\ell \nmid q(\xi)$が共通に成り立つ）に適用すると、$f_{n+k}$は$\iota$で整かつ$f'_{n+k}$は$\iota'$で整である。

したがって`New.TwistedLattice.norm_inner_le_one`により、混合グラム行列$M := \bigl(\langle f'_i, f_j \rangle_{\mathcal{H}_\xi'}\bigr)_{1 \le i, j \le d_T}$のすべての成分が$\lvert\iota(M_{ij})\rvert_\ell \le 1$を満たす。行列式のライプニッツ展開$\det M = \sum_{\pi \in S_{d_T}} \operatorname{sgn}(\pi)\prod_{i=1}^{d_T} M_{i, \pi(i)}$に準同型$\iota$と非アルキメデス三角不等式を適用すると、$\lvert\iota(\det M)\rvert_\ell \le 1$が従う。

一方、内積の双線形性（第$1$変数共役線形・第$2$変数線形）から行列として$M = \overline{v'}\,\operatorname{Gram}(\Theta_\xi w)\,v^{\mathsf{T}}$が成り立つため、複素数体$\mathbb{C}$の内部で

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
\bigl\lvert\iota\bigl(\lvert\gamma(\xi_\iota)\rvert^{2n'} G(\xi_\iota)\bigr)\bigr\rvert_\ell
= \frac{\lvert\iota(\det M)\rvert_\ell}{\lvert\iota'(\det u')\rvert_\ell\,\lvert\iota(\det u)\rvert_\ell}
\le \ell^{2e_\ell}
$$

がすべての$(\ell, \iota) \in \mathcal{I}$で成り立つ。よって$H := 1 \in \mathbb{C}^\times,\ \alpha := 0,\ h_\ell := 2e_\ell \ge 0$をとれば$\alpha + \sum_{\ell \in T} h_\ell \log\ell \le 2\delta$となり、族$\bigl(\lvert\gamma(\xi_\iota)\rvert^{2n'} G(\xi_\iota)\bigr)_{\iota \in \mathcal{I}}$は$\mathrm{HeightLe}(2\delta, \cdot)$を満たす（行列$v, v'$がブロック下三角でも同じ評価が成り立つことは<!--ex:arithmetic-lower-bound#exr-56-3|問題 {n}.3-->[問題 56.3](../exercises/ex56.md#exr-56-3)<!--/ex--> (2)で確かめる）。

**段階2（定数族$G(1)$の高さ上界）**
<!--ref:arithmetic-lower-bound#prop-56-1|§{n}.1 命題 {n}.1-->[§56.1 命題 56.1](#prop-56-1)<!--/ref--> (2)の式(56.1)において$\xi = \xi_\iota$とおき、$\gamma(\xi_\iota) \ne 0$の逆数を掛け合わせると、すべての$\iota \in \mathcal{I}$で

$$
G(1)
= \Bigl(\lvert\gamma(\xi_\iota)\rvert^{2n'} G(\xi_\iota)\Bigr)
  \cdot \Bigl(\lvert\gamma(\xi_\iota)\rvert^{-2}\Bigr)^{n'}
  \cdot \frac{Z(1)}{Z(\xi_\iota)}
\tag{56.3}
$$

という恒等式が得られる。右辺の第$1$因子は段階1より$\mathrm{HeightLe}(2\delta, \cdot)$、第$2$因子と第$3$因子は仮定(3)と補題 56.2 (3)よりそれぞれ$\mathrm{HeightLe}(n' B_d, \cdot)$および$\mathrm{HeightLe}(B_v, \cdot)$を満たす。したがって補題 56.2 (3)により、非零定数族$G(1) > 0$は$\mathrm{HeightLe}(2\delta + n' B_d + B_v, G(1))$を満たす。

**段階3（アルキメデス側と全共役の一様上界）**
任意の体自己同型$\tau \in \operatorname{Aut}(\mathbb{C})$に対し、$\tau$で座標を移した像$\Theta_1 y_1, \dots, \Theta_1 y_n, \Theta_1 z_1, \dots, \Theta_1 z_{n'}$のグラム行列$G_\tau(w)$を考える。いま$\tau$で移した内積空間において、一次独立な組$x_1, \dots, x_m$に$1$本のベクトル$x_{m+1}$を追加したとき、$x_{m+1}$を$U_m := \operatorname{Span}_{\mathbb{C}}(x_1, \dots, x_m)$への直交射影$p$と直交成分$x_{m+1}^\perp$へ$x_{m+1} = p + x_{m+1}^\perp$（$p = \sum_{j=1}^m c_j x_j$）と分解する。

行列$\operatorname{Gram}(x_1, \dots, x_m, x_{m+1})$の第$m+1$列から第$1, \dots, m$列の$c_1, \dots, c_m$倍を引き、続いて第$m+1$行から第$1, \dots, m$行の$\overline{c_1}, \dots, \overline{c_m}$倍を引く基本変形は行列式を変えず、$x_{m+1}^\perp \perp x_j$ゆえ最後の行と列は対角成分$\lVert x_{m+1}^\perp\rVert_\tau^2$以外すべて$0$になる。したがって

$$
\begin{aligned}
\det\operatorname{Gram}(x_1, \dots, x_m, x_{m+1})
&= \det\operatorname{Gram}(x_1, \dots, x_m)\,\lVert x_{m+1}^\perp\rVert_\tau^2 \\
&\le \det\operatorname{Gram}(x_1, \dots, x_m)\,\lVert x_{m+1}\rVert_\tau^2
\end{aligned}
$$

が成り立つ（$p \perp x_{m+1}^\perp$ゆえ$\lVert x_{m+1}\rVert_\tau^2 = \lVert p\rVert_\tau^2 + \lVert x_{m+1}^\perp\rVert_\tau^2 \ge \lVert x_{m+1}^\perp\rVert_\tau^2$）。この操作を$z_1, \dots, z_{n'}$について$n'$回繰り返せば、$\mathrm{CovolumeLe}(y, c)$と仮定(2)からすべての$\tau \in \operatorname{Aut}(\mathbb{C})$で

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
段階2と段階3の結果を$z := G(1) \in \mathbb{C}^\times$、$A := c + n' B_s$、高さ上界$2\delta + n' B_d + B_v$として定理 56.1 (2)の式(56.2)へ代入すれば、

$$
0 \le (c + n' B_s) + (2\delta + n' B_d + B_v) = c + 2\delta + n'(B_s + B_d) + B_v
$$

が得られ、式(56.4)が証明された。$\blacksquare$

残る仕事は$2$つである。第$1$に、鎖の行列式比$Z(1)/Z(\xi_\iota)$の具体的な高さ上界$B_v$を、よい捻り族$\xi_\iota$の選択によって評価すること（<!--ref:arithmetic-lower-bound#sec-56-4|§{n}.4-->[§56.4](#sec-56-4)<!--/ref-->）。第$2$に、定理 56.2の仮定を満たす補充列$z_1, \dots, z_{n'}$と$\gamma(\xi)$を構成し、$B_s, B_d$を代入して定理Cへ結びつけること（<!--ref:arithmetic-lower-bound#sec-56-5|§{n}.5-->[§56.5](#sec-56-5)<!--/ref-->）である。

---

<a id="sec-56-4"></a>
## §56.4 捻りの選択と高さの見積もり

::: prereq
### 有限アーベル群の第2直交関係 | <!--ref:dirichlet-characters#thm-37-1|第{n}章 定理 {n}.1-->[第37章 定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref-->
有限アーベル群$G$上の指標たちの直交和と、指標の和から特定元の係数を取り出すフーリエ逆変換。

### ヘッケ量指標とヘッケ$L$関数 | <!--ref:dedekind-hecke#def-44-2|第{n}章 定義 {n}.2-->[第44章 定義 44.2](./ch44-dedekind-zeta-and-hecke-l-functions.md#def-44-2)<!--/ref-->・<!--ref:dedekind-hecke#def-44-3|定義 {n}.3-->[定義 44.3](./ch44-dedekind-zeta-and-hecke-l-functions.md#def-44-3)<!--/ref-->
数体上のユニタリなヘッケ量指標、導手、およびヘッケ$L$関数の定義。

### 主項$h_{\mathrm{main}}$と誤差尺度$\mathcal{E}_0, \mathcal{E}$ | <!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->
尺度パラメータ$b, f, a, m, k$、余体積主項$h_{\mathrm{main}}$、ならびに誤差尺度$\mathcal{E}_0 = f a (\log b)^3$と$\mathcal{E} = \mathcal{E}_0 \log b$。

### 鎖の行列式比と比較作用素の圧縮行列式 | <!--ref:doubling-rallis#thm-55-5|第{n}章 定理 {n}.5-->[第55章 定理 55.5](./ch55-doubling-method-and-rallis-formula.md#thm-55-5)<!--/ref-->・<!--ref:doubling-rallis#thm-55-6|定理 {n}.6-->[定理 55.6](./ch55-doubling-method-and-rallis-formula.md#thm-55-6)<!--/ref-->
$Z(\xi)/Z(1)$の鎖分解公式と、各段の行列式$Z_j(\eta)$を比較作用素の圧縮行列式$D_j(\eta)$およびヘッケ$L$値比$\rho_j(\eta)$で表す等式。
:::

定理 56.2の定数$B_v$は族$\bigl(Z(1)/Z(\xi_\iota)\bigr)_{\iota \in \mathcal{I}}$の高さ上界である。前章で示したように$Z(1)/Z(\xi_\iota)$の分母側には$\xi_\iota$で捻ったヘッケ$L$関数の特殊値が並ぶため、もし$\xi_\iota$を無頓着に選ぶと、その$L$値が$\iota$のもとで高い$\ell$冪で割り切れて$B_v$が破綻してしまう。たとえ法が$\ell$と互いに素であっても、すべての許容捻りが同じ役割を果たすわけではない<!--mn:mn-56-4-->。

::: margin mn-56-4 | 捻りの選び方の必要性 | すべての許容捻りが同じ役割を果たすわけではない
$\ell \nmid q(\xi)$は格子内積が$\ell$進整になるための条件にすぎません。分母にある$Z(\xi_\iota)$側のヘッケ$L$値が$\iota$で消えすぎるのを防ぐには、場所$\iota$に応じて$L$値比の逆数が高くならない捻り$\xi_\iota$を能動的に選ぶ必要があります。
:::

### 有限群の指標和による単元抽出と反例

場所$\iota = (\ell, \iota)$に応じて捻りを選ぶ仕組みの直観として、ルビンスタインの解説[`[Rub26]`](../references/bibliography.md#bib-rub26) §14の動機にある有限アーベル群$G$（位数$M := \#G$）上の指標平均を確かめよう。係数$a\colon G \to \mathbb{C}$が全$g \in G$で$\lvert\iota(a(g))\rvert_\ell \le 1$を満たし、ある元の値（たとえば$a(1_G)$）が$\ell$進単元、すなわち$\lvert\iota(a(1_G))\rvert_\ell = 1$であるとする。

各群指標$\chi \in \widehat{G}$に対して指標和$S(\chi) := \sum_{g \in G} a(g)\chi(g)$とおくと、<!--ref:dirichlet-characters#thm-37-1|第{n}章 定理 {n}.1-->[第37章 定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref--> (1)の第$2$直交関係より

$$
\sum_{\chi \in \widehat{G}} S(\chi)
= \sum_{g \in G} a(g)\sum_{\chi \in \widehat{G}} \chi(g)
= M\,a(1_G)
$$

が成り立つ。もし$\ell \nmid M$ならば$\lvert\iota(M a(1_G))\rvert_\ell = \lvert M\rvert_\ell\,\lvert\iota(a(1_G))\rvert_\ell = 1$となり、非アルキメデス三角不等式から$\lvert\iota(S(\chi))\rvert_\ell = 1$を満たす指標$\chi \in \widehat{G}$が必ず少なくとも$1$つ見つかる。

これに対して$\ell \mid M$となると前提が崩れる。位数$3$の巡回群$G = C_3 = \{1, g, g^2\}$と素数$\ell = 3$をとり、係数組$(a(1), a(g), a(g^2)) = (1, -1, 0)$で手計算してみよう。$\omega := e(1/3)$とおくと$C_3$の$3$つの指標$\chi_0, \chi_1, \chi_2$は$g$をそれぞれ$1, \omega, \omega^2$へ送るから、指標和は

$$
\begin{aligned}
S(\chi_0) &= 1 - 1 = 0, \\
S(\chi_1) &= 1 - \omega, \\
S(\chi_2) &= 1 - \omega^2
\end{aligned}
$$

になる。ここで多項式$X^2 + X + 1 = (X - \omega)(X - \omega^2)$に$X = 1$を代入すると$(1 - \omega)(1 - \omega^2) = 3$であり、また$1 + \omega = -\omega^2$（$\omega^2$は$1$の$3$乗根ゆえ$\lvert\iota(\omega^2)\rvert_3 = 1$）から$1 - \omega^2 = (1 - \omega)(1 + \omega) = -\omega^2(1 - \omega)$となる。

したがって$\lvert\iota(1 - \omega)\rvert_3 = \lvert\iota(1 - \omega^2)\rvert_3$であり、積が$\lvert 3\rvert_3 = \frac{1}{3}$に等しいため、すべての指標で$\lvert\iota(S(\chi))\rvert_3 \le 3^{-1/2} < 1$となって$\ell$進単元の指標和が消えてしまう（一般の素数位数巡回群$C_\ell$への拡張は<!--ex:arithmetic-lower-bound#exr-56-4|問題 {n}.4-->[問題 56.4](../exercises/ex56.md#exr-56-4)<!--/ex--> (1)で示す）。もっとも、この$1$変数指標和の議論は「$\ell \nmid M$なら良い指標が選べる」という動機の小模型にすぎず、実際のヘッケ$L$値比の族を複数の冪$1 \le j \le m$にわたって同時に抑える証明そのものではない。

### 正則捻り族と鎖の行列式比の高さ評価

以下では[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data`に属する補助データ$D$と、そこで用いられる十分な大きさの尺度条件のもとで議論する。同資料は合同条件やセルマー群などを駆使した深い存在定理`New.exists_isRegularFamily`によって、次の性質（`IsRegularFamily`）を満たす許容捻りの族$(\xi_\iota)_{\iota \in \mathcal{I}}$が存在することを示している。

- すべての$(\ell, \iota) \in \mathcal{I}$に対して$\ell \nmid q(\xi_\iota)$が成り立つ。
- 各$\xi_\iota$は**分岐対**をなす。すなわちその残余指標が$\pi_M$を割る素点でのみ分岐し、かつそれらの素点すべてで非自明である。
- 各$1 \le j \le m$について$\xi_\iota^{\pm j}$で捻ったヘッケ$L$値比の逆数が尺度$x_1$による高さ評価（`HasSmallRatios`）を満たし、さらに各段$j$の比較用射影の分母に対する対数評価が存在する。

ここで用いる補助データ$D$の定数を整理する。<!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->の記法を引き継ぎ、正整数パラメータ$m, k, r, t$および尺度量$f, a, b, x_1$に対して

$$
\begin{aligned}
D_* &:= \frac{h_{\mathrm{main}}}{mk} = \sum_{\tau \in \Phi}\bigl(s_\infty(\tau) - s_{\mathrm{fin}}(\tau)\bigr), \\
\mathcal{E}_0 &:= f a (\log b)^3, \\
\mathcal{E} &:= \mathcal{E}_0 \log b, \\
B &:= \frac{\mathcal{E}_0}{mk}, \\
A &:= f m b (\log b)^2
\end{aligned}
$$

とおく（記号$\Phi$の重みに対する局所寄与の和が$D_*$であり、$h_{\mathrm{main}} = mk D_*$を満たす）。

このとき正則捻り族$(\xi_\iota)_{\iota \in \mathcal{I}}$に対する各評価を、[`[Ser26]`](../references/bibliography.md#bib-ser26)の深い値評価から引用する部分と、本書でそれらを橋渡しする部分に分けて記述しよう。

まず`[Ser26]`において、各段$1 \le j \le m$の比較作用素の圧縮行列式$D_j(\eta) \ne 0$（<!--ref:doubling-rallis#thm-55-6|第{n}章 定理 {n}.6-->[第55章 定理 55.6](./ch55-doubling-method-and-rallis-formula.md#thm-55-6)<!--/ref-->）に対して`heightLe_liftDeterminant_ratio`の局所評価（同資料で`h_arch`, `h_padic`と記される主張）が成立する。すなわち、すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$で

$$
\lvert\sigma(D_j(1))\rvert \le \exp(3 d_T A)
$$

が成り立ち、さらに各素数$\ell \in \mathcal{P}$に実数$\beta_\ell \in \mathbb{R}$（対数込み、段$j$に依存し得る）が存在して、すべての$(\ell, \iota) \in \mathcal{I}$で$\lvert\iota(D_j(\xi_\iota^j))\rvert_\ell \le \exp(d_T r \beta_\ell)$、かつすべての有限素数集合$T \subset \mathcal{P}$で$\sum_{\ell \in T} \beta_\ell \le B$が成り立つ。

第$2$に、比較定数比$\rho_j(\eta) := \Gamma_j(\eta)/\Gamma_j(1) \ne 0$（$\eta = \xi_\iota^j$）について、同資料の`heightLe_inv_heckeValueProd_div`により、主な$k/2$個と残る$5m$個のヘッケ値比が二乗で寄与することで、族$\bigl(\rho_j(\xi_\iota^j)^{-1}\bigr)_{\iota \in \mathcal{I}}$は

$$
\mathrm{HeightLe}\bigl(10m x_1 + k(6B - D_*),\ (\rho_j(\xi_\iota^j)^{-1})_\iota\bigr)
$$

を満たす。

第$3$に、<!--ref:doubling-rallis#thm-55-5|第{n}章 定理 {n}.5-->[第55章 定理 55.5](./ch55-doubling-method-and-rallis-formula.md#thm-55-5)<!--/ref-->の鎖の交差因子$D_{ij}(\xi_\iota)$（$1 \le i < j \le m$）について、各$\xi_\iota$が分岐対であることと`HasSmallRatios`から、交差因子積の逆数$\prod_{1 \le i < j \le m} D_{ij}(\xi_\iota)^{-1}$の族は高さ上界$m^2 t x_1$をもつ（さらに$D$の十分大きい尺度条件のもとで$m^2 t x_1 \le b$および$3A + rB + 10m x_1 + 6kB \le (k \log b)B$が成り立つ）。

以上の文献評価を前提として、鎖の行列式逆比の高さ上界$B_v$を本書で導出しよう。

<a id="thm-56-3"></a>
> **定理 56.3（鎖の行列式比の高さ上界 $B_v$）**
> 十分大きい尺度条件を満たす補助データ$D$と上記の正則捻り族$(\xi_\iota)_{\iota \in \mathcal{I}}$（存在は[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.exists_isRegularFamily`による）のもとで、鎖の行列式逆比の族$\bigl(Z(1)/Z(\xi_\iota)\bigr)_{\iota \in \mathcal{I}}$は
>
> $$
> B_v := d_T(b + \mathcal{E} - h_{\mathrm{main}})
> \tag{56.7}
> $$
>
> について$\mathrm{HeightLe}\bigl(B_v, (Z(1)/Z(\xi_\iota))_\iota\bigr)$を満たす。

**証明.** まず各段$1 \le j \le m$と各$\iota = (\ell, \iota) \in \mathcal{I}$において、$\eta := \xi_\iota^j$および$\eta = 1$に<!--ref:doubling-rallis#thm-55-6|第{n}章 定理 {n}.6-->[第55章 定理 55.6](./ch55-doubling-method-and-rallis-formula.md#thm-55-6)<!--/ref-->を適用する。$\rho_j(1) = \Gamma_j(1)/\Gamma_j(1) = 1$より

$$
\begin{aligned}
Z_j(1) D_j(1) &= \det(U^\circ), \\
Z_j(\xi_\iota^j) D_j(\xi_\iota^j) &= \det(U^\circ)\,\rho_j(\xi_\iota^j)^{d_T}
\end{aligned}
$$

が得られる。ここで$Z_j(1), Z_j(\xi_\iota^j) > 0$かつ$D_j(1), D_j(\xi_\iota^j) \ne 0$であるため$\det(U^\circ) \ne 0$および$\rho_j(\xi_\iota^j) \ne 0$が従い、上式を割って整理すると

$$
\frac{Z_j(1)}{Z_j(\xi_\iota^j)}
= \frac{D_j(\xi_\iota^j)}{D_j(1)}\cdot\bigl(\rho_j(\xi_\iota^j)^{-1}\bigr)^{d_T}
\tag{56.5}
$$

を得る。

式(56.5)の右辺第$1$因子に、上の局所評価`h_arch`, `h_padic`と補題 56.2 (2)を適用しよう。共通の乗数として$H := D_j(1) \in \mathbb{C}^\times$、実数$\alpha := 3 d_T A$、および$e_\ell := d_T r \beta_\ell \in \mathbb{R}$をとると、全$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\lvert\sigma(H)\rvert \le \exp(\alpha)$、かつ全$(\ell, \iota) \in \mathcal{I}$で

$$
\left\lvert\iota\!\left(H\cdot\frac{D_j(\xi_\iota^j)}{D_j(1)}\right)\right\rvert_\ell
= \bigl\lvert\iota\bigl(D_j(\xi_\iota^j)\bigr)\bigr\rvert_\ell
\le \exp(d_T r \beta_\ell) = \exp(e_\ell)
$$

が成り立つ。さらに任意の有限素数集合$T \subset \mathcal{P}$について$\alpha + \sum_{\ell \in T} e_\ell = 3 d_T A + d_T r \sum_{\ell \in T} \beta_\ell \le d_T(3A + rB)$となるため、補題 56.2 (2)により族$\bigl(D_j(\xi_\iota^j)/D_j(1)\bigr)_{\iota \in \mathcal{I}}$は$\mathrm{HeightLe}\bigl(d_T(3A + rB), \cdot\bigr)$を満たす。

式(56.5)の第$2$因子には`heightLe_inv_heckeValueProd_div`による評価と補題 56.2 (3)（$d_T \in \mathbb{N}$乗）を適用して$\mathrm{HeightLe}\bigl(d_T(10m x_1 + 6kB - k D_*), \cdot\bigr)$を得る。再び補題 56.2 (3)で両者の積をとり、十分大きい尺度条件$3A + rB + 10m x_1 + 6kB \le (k \log b)B$と等式

$$
(k \log b)B = k \log b \cdot \frac{\mathcal{E}_0}{mk} = \frac{\mathcal{E}_0 \log b}{m} = \frac{\mathcal{E}}{m}
$$

および補題 56.2 (1)を用いれば、すべての$1 \le j \le m$について

$$
\mathrm{HeightLe}\!\left(d_T\left(\frac{\mathcal{E}}{m} - k D_*\right),\ \left(\frac{Z_j(1)}{Z_j(\xi_\iota^j)}\right)_\iota\right)
$$

が成り立つ（個別の証人の具体的な書き下しは<!--ex:arithmetic-lower-bound#exr-56-4|問題 {n}.4-->[問題 56.4](../exercises/ex56.md#exr-56-4)<!--/ex--> (2)で行う）。

次に<!--ref:doubling-rallis#thm-55-5|第{n}章 定理 {n}.5-->[第55章 定理 55.5](./ch55-doubling-method-and-rallis-formula.md#thm-55-5)<!--/ref-->の比の公式の両辺の逆数をとると、すべての$\iota \in \mathcal{I}$に対して

$$
\frac{Z(1)}{Z(\xi_\iota)}
= \left(q(\xi_\iota)^{-e/2}\prod_{1 \le i < j \le m} D_{ij}(\xi_\iota)^{-1}\right)^{d_T}
  \prod_{j=1}^m \frac{Z_j(1)}{Z_j(\xi_\iota^j)}
\tag{56.6}
$$

を得る（ここで$e \in \mathbb{Z}$は鎖の比に現れる整数指数であり、$q(\xi_\iota) \in \mathbb{N}$は$\ell \nmid q(\xi_\iota)$を満たす）。

先頭の括弧内にある$q(\xi_\iota)^{-e/2}$の族は$\ell \nmid q(\xi_\iota)$ゆえ補題 56.2 (5)から$\mathrm{HeightLe}(0, \cdot)$を満たす。一方、$\prod_{1 \le i < j \le m} D_{ij}(\xi_\iota)^{-1}$の族は上述の`HasSmallRatios`の評価と尺度条件$m^2 t x_1 \le b$により$\mathrm{HeightLe}(b, \cdot)$を満たす。これらを掛けて$d_T$乗すれば、式(56.6)の先頭因子は$\mathrm{HeightLe}(d_T b, \cdot)$をもつ。

最後に式(56.6)の後ろの$m$個の積に補題 56.2 (3)を適用すると、高さ上界の和は

$$
\sum_{j=1}^m d_T\left(\frac{\mathcal{E}}{m} - k D_*\right)
= d_T(\mathcal{E} - m k D_*)
= d_T(\mathcal{E} - h_{\mathrm{main}})
$$

となり、先頭の$d_T b$と足し合わせて式(56.7)の$B_v = d_T(b + \mathcal{E} - h_{\mathrm{main}})$を得る。$\blacksquare$

---

<a id="sec-56-5"></a>
## §56.5 補助形式の張る空間と定理Cの結合

::: prereq
### 独立列の個数下界と解析的上界 | <!--ref:gram-upper-bound#thm-54-4|第{n}章 定理 {n}.4-->[第54章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->
定理A+Bが与える一次独立列の本数条件$(1 - 4/b^2)d_T \le n \le d_T$と、その像の余体積および指数の解析的上界。

### 同時整化と補充列からの抽象下界不等式 | <!--ref:arithmetic-lower-bound#thm-56-2|§{n}.3 定理 {n}.2-->[§56.3 定理 56.2](#thm-56-2)<!--/ref-->
補充列の整性・ノルム上界およびスカラー・鎖の比の高さ上界から従う不等式$0 \le c + 2\delta + n'(B_s + B_d) + B_v$。

### 正則捻り族に沿う鎖の行列式比の高さ | <!--ref:arithmetic-lower-bound#thm-56-3|§{n}.4 定理 {n}.3-->[§56.4 定理 56.3](#thm-56-3)<!--/ref-->
正則捻り族に対する鎖の行列式逆比の高さ上界$B_v = d_T(b + \mathcal{E} - h_{\mathrm{main}})$。
:::

定理 56.2を完結させて定理Cを得るには、仮定に残していた**補充列$z_1, \dots, z_{n'}$の存在**と、スカラー族$\bigl(\lvert\gamma(\xi_\iota)\rvert^{-2}\bigr)_{\iota \in \mathcal{I}}$の高さ上界$B_d$を確定させる必要がある。

### 補助形式による生成と補充スカラーの高さ

ここで補助データ$D$に対する[`[Ser26]`](../references/bibliography.md#bib-ser26)の空間生成定理`exists_span_isAuxiliaryForm_eq_top`を用いる。同定理は、共通のスカラー族$\gamma(\xi) \in \mathbb{C}^\times$（とくに$\gamma(1) = 1$）が存在して、次の$2$条件を満たす**補助形式**（auxiliary form）$z \in \mathcal{H}_0$の全体$\mathcal{A}_{\mathrm{aux}} \subseteq \mathcal{H}_0$が標的空間$\mathcal{H}_0$全体を線形に張る、すなわち$\operatorname{Span}_{\mathbb{C}}(\mathcal{A}_{\mathrm{aux}}) = \mathcal{H}_0$が成り立つことを保証している。

1. すべての$(\ell, \iota) \in \mathcal{I}$および$\ell \nmid q(\xi)$を満たすすべての許容捻り$\xi$に対して、$\gamma(\xi)\Theta_\xi z$は$\iota$で整である。
2. $B_s := 2 x_1^2 b^2$とおくとき、すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$に対して$\lVert\Theta_1 z\rVert_\sigma^2 \le \exp(B_s)$が成り立つ。

さらにこのスカラー因子$\gamma(\xi)$の絶対値は、前節の鎖の指数$e$とは別の整数$e' \in \mathbb{Z}$と補充用の折り返し比因子$\mathrm{turnRatio}(i, j, \xi)$（$0 \le i, j < m$；鎖の因子$D_{ij}(\xi)$と同じとは限らない）を用いて

$$
\lvert\gamma(\xi)\rvert = q(\xi)^{e'/2}\prod_{0 \le i, j < m} \mathrm{turnRatio}(i, j, \xi)
$$

と表される。前節でとった正則捻り族$(\xi_\iota)_{\iota \in \mathcal{I}}$がもつ`HasSmallRatios`の性質に[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`HasSmallRatios.heightLe_inv_rpow_mul_prod_turnRatio`を適用すると、族$\bigl(\lvert\gamma(\xi_\iota)\rvert^{-2}\bigr)_{\iota \in \mathcal{I}}$は高さ上界$2 m^2 t x_1$をもつ（十分大きい尺度条件$2 m^2 t x_1 \le b$のもとで、補題 56.2 (1)より$B_d := b$ととれる）。

ここで注意しておきたいのは、$B_s = 2 x_1^2 b^2$という単体の上界には$b^2$という大きな因子が含まれる点である。それにもかかわらず総和の誤差が$b$の次数に収まるのは、欠けた本数の少なさが一本当たりの長さを打ち消す<!--mn:mn-56-5-->からである。

::: margin mn-56-5 | 補充列の総コストの相殺 | 欠けた本数の少なさが一本当たりの長さを打ち消す
定理A+Bにより一次独立列の本数$n$は$(1 - 4/b^2)d_T$以上確保されているため、補う本数は$n' = d_T - n \le \frac{4}{b^2}d_T$にとどまります。この因子$4/b^2$が$B_s = 2x_1^2 b^2$の$b^2$とちょうど約分し、総コストが$O(d_T x_1^2)$に下がります。
:::

### 定理Cの結合

これらの準備のもとで、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.integral_forms_long`（[`[Rub26]`](../references/bibliography.md#bib-rub26) §14の定理C）を証明しよう。

<a id="thm-56-4"></a>
> **定理 56.4（グラム行列式の算術的下界・定理C）**
> 十分大きい尺度条件を満たす補助データ$D$において、標的空間$\mathcal{H}_0$（次元$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）の一次独立な$n$本の組$y = (y_1, \dots, y_n)$と実数$c, \delta \in \mathbb{R}$が、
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

次に正則捻り族$(\xi_\iota)_{\iota \in \mathcal{I}}$（<!--ref:arithmetic-lower-bound#sec-56-4|§{n}.4-->[§56.4](#sec-56-4)<!--/ref-->）、補助形式用の共通スカラー$\gamma(\xi)$と$B_d = b$、ならびに定理 56.3が与える$B_v = d_T(b + \mathcal{E} - h_{\mathrm{main}})$をとると、定理 56.2の仮定がすべて満たされる。したがって式(56.4)から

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

を得る。十分大きい尺度条件のもとで$8x_1^2 + \frac{4}{b} \le b$かつ$b \le \mathcal{E}$が成り立つため、$n'(B_s + B_d) \le d_T b \le d_T\mathcal{E}$および$B_v = d_T(b + \mathcal{E} - h_{\mathrm{main}}) \le d_T(2\mathcal{E} - h_{\mathrm{main}})$となる。これらを上の不等式へ代入すれば

$$
0 \le c + 2\delta + d_T(3\mathcal{E} - h_{\mathrm{main}})
$$

となり、$d_T(h_{\mathrm{main}} - 3\mathcal{E})$を左辺へ移項して式(56.8)を得る。$\blacksquare$

### 章冒頭の問いへの答えと次章への合流

章冒頭に掲げた$2$つの問いが、ここですべて解けた。第$1$に、$n$本の部分系と空間全体の行列式比$Z(1)/Z(\xi)$は、補助形式の生成集合から欠けた$n' = d_T - n$本を補って同じ基底$w = (y, z)$を組むことで式(56.1)によって厳密に結ばれ、さらに$n' \le \frac{4}{b^2}d_T$という本数下界によって補充コストの$b^2$が相殺されて誤差項$3\mathcal{E}$の中に吸収された。

第$2$に、素数側で得た高い可除性（$\ell$進絶対値の上界）と無限素点での共役一様上界が、数体の積公式を土台とする定理 56.1の結合不等式によって向きを反転し、$c + 2\delta$に対する算術的下界$d_T(h_{\mathrm{main}} - 3\mathcal{E}) \le c + 2\delta$を生み出したのである。

::: tip ここを覚えておこう（後の章への伏線）：解析的上界と算術的下界の合流
<!--ref:gram-upper-bound#thm-54-4|第{n}章 定理 {n}.4-->[第54章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->（定理A+B）は、$(1 - 4/b^2)d_T \le n \le d_T$を満たす独立列に対し$c = n(h_{\mathrm{main}} - mR + \mathcal{E})$と$\delta = 10 d_T \log(1 + 2b^2)\mathcal{E}_0$による解析的上界を与えていました。次章（<!--ch:main-inequality-->[第57章](../outline.md#ch-main-inequality)<!--/ch-->）では、この上界のペア$(c, \delta)$を本章の定理 56.4（定理C）の下界式(56.8)へそのまま代入します。すると$n \le d_T$と主項$d_T h_{\mathrm{main}}$の相殺が起きて、合計残差$R$に対する主要不等式$(\star)$が導かれ、そこからディリクレ$L$関数のGRHおよびリーマン予想への帰着が完結します。
:::

---

<a id="sec-56-6"></a>
## §56.6 演習問題

---

<a id="col-56-01"></a>
::: info 章末余白コラム：積公式から体を捉え直す——アルティンとホワプルズの1945年論文
本章の<!--ref:arithmetic-lower-bound#sec-56-2|§{n}.2-->[§56.2](#sec-56-2)<!--/ref-->では代数体$K$の素イデアル分解と複素埋め込みから補題 56.1の積公式を導き、定理 56.1および定理 56.4（定理C）で不等式評価を支える道具として積公式を用いた。実は第IV部で有限体上の曲線に対するリーマン予想（ハッセ＝ヴェイユ境界）を証明した際にも、同じ原理が働いていた。

<!--ch:frobenius-function-field-->[第29章](./ch29-frobenius-and-polynomial-zeta.md)<!--/ch-->（<!--ref:frobenius-function-field#prop-29-1|命題 {n}.1-->[命題 29.1](./ch29-frobenius-and-polynomial-zeta.md#prop-29-1)<!--/ref-->）で確かめた有理関数体$\mathbb{F}_q(T)$の次数釣合い$\nu_\infty(R) + \sum_{P \in \mathcal{I}_q}(\deg P)\,\nu_P(R) = 0$、およびその一般化である射影曲線上の有理関数の零点・極の次数総和$0$は、関数体における積公式そのものである。<!--ch:hasse-derivatives..stepanov-->[第32章](./ch32-character-sums-and-hasse-derivatives.md)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->のステパノフ法では、非零の補助多項式が持つ重複度の総和をその次数で上から押さえることで有理点個数の境界を得た。数体側の定理Cが$\mathrm{HeightLe}(c, 1) \implies 0 \le c$という形でアルキメデスと非アルキメデスの釣り合いを使うのに対し、関数体側のステパノフ法は有限素点と無限遠点の次数の釣り合いを直接使っていたことになる。

このように「代数体と有限体上の代数関数体」の双方で同じ積公式が成り立つという事実に対し、問いの向きを逆転させて公理的な特徴づけを与えたのが、エミール・アルティンと**ジョージ・ホワプルズ**（George Whaples）による1945年の共著論文 *"Axiomatic characterization of fields by the product formula for valuations"*（[`[AW45]`](../references/bibliography.md#bib-aw45) 序および§1）である。

彼らは既に知っている体に対して積公式を**使う側**に立つのではなく、任意の体$k$の上に非自明な付値（絶対値）の族$\{\lvert\cdot\rvert_{\mathfrak{p}}\}$が与えられ、すべての非零元$a \in k^\times$に対して$\prod_{\mathfrak{p}} \lvert a\rvert_{\mathfrak{p}} = 1$（積公式）が成り立つ状況から出発した。ただし注意すべき点として、積公式単独から数体・関数体が直ちに分級されるわけではなく、`[AW45]`の序および§1が明示している通り、付値のうち少なくとも$1$つがアルキメデス付値であるか、あるいは有限の剰余体をもつ離散付値であるといった適切な局所条件を積公式に併せて課すことで、体$k$が有理数体$\mathbb{Q}$または有限体上の有理関数体$\mathbb{F}_q(T)$の有限次拡大に限られることが特徴づけられる。

1924年の論文（[`[Art1924]`](../references/bibliography.md#bib-art1924)）で2次関数体のゼータ関数を調べたアルティンにとって、数体と関数体を同じ公理系のもとに並べるこの1945年の視点は、2つの大域体の共通骨格を浮かび上がらせるものであった。本書で第IV部の関数体路線と第VIII部の数体路線を歩み終えた読者には、その双方の最後の一押しがともに「全素点にわたる積公式」に支えられていることが鮮明に見えているはずである。
:::
