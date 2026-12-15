# 第<!--chnum:modular-forms-theta-->45<!--/chnum-->章 格子点を数えるテータ級数——多変数ポアソン和とモジュラー形式

<!--ch:dedekind-hecke-->[第44章](../outline.md#ch-dedekind-hecke)<!--/ch-->でガウス整数環$\mathbb{Z}[i]$を扱ったとき、方程式$a^2 + b^2 = m$の整数解の個数は、$\mathbb{Z}[i]$の単項イデアル分解と単元群$\{\pm 1, \pm i\}$を調べることで手計算できた。しかし空間の次元を上げて$8$次元空間内の特別な点配置である$E_8$格子に移ると、代数的整数の掛け算だけでは格子点の数を直接数えることはできない。長さの二乗が$2$の点が$240$本、$4$の点が$2160$本あることは手計算で確かめられても、任意の正整数$n$に対して長さの二乗が$2n$の点は何本あるのだろうか。

その謎を一斉に解き明かす鍵が、すべての格子点$v \in L$の二次形式の値$Q(v)$を指数に乗せて足し上げる母関数、すなわち**格子テータ級数**（lattice theta series）$\theta_L(\tau) := \sum_{v \in L} e(\tau Q(v))$である。<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->では、$1$次元格子$\mathbb{Z}$上のヤコビのテータ関数に対して$\theta(1/t) = \sqrt{t}\,\theta(t)$という反転公式を証明し、リーマンが1859年論文で$\xi(s) = \xi(1 - s)$を導く仕掛けを見た。高次元で複素上半平面$\tau \in \mathbb{H}$へ舞台を移したとき、1次元の反転と何が変わるのだろうか。

第1に、長さと角度が歪んだ一般の格子$L$を反転すると、元の格子自身ではなく双対な格子$L^\vee$が現れ、格子の体積$\operatorname{vol}(L)$で割られる。第2に、すべての格子点で$Q(v) \in \mathbb{Z}$となる偶格子では平行移動$\tau \mapsto \tau + 1$に対する周期性が加わり、さらに$L = L^\vee$を満たす$E_8$のような自己双対格子では、周期移動と反転$\tau \mapsto -1/\tau$が噛み合って**モジュラー群**$\mathrm{SL}_2(\mathbb{Z})$全体の変換則を生み出す。これが**モジュラー形式**（modular form）であり、続く<!--ch:lattice-theta-poincare-->[第46章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->で$E_8$格子の全格子点数の公式$240\sigma_3(n)$を導き、さらに<!--ch:hermitian-lattices-->[第47章](../outline.md#ch-hermitian-lattices)<!--/ch-->〜<!--ch:algebraic-automorphic-forms-->[第48章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->を経て第VIII部（<!--ch:seesaw-theta-chains-->[第51章](../outline.md#ch-seesaw-theta-chains)<!--/ch-->〜<!--ch:main-inequality-->[第56章](../outline.md#ch-main-inequality)<!--/ch-->）の連鎖テータリフトを支える解析的な土台となる。

---

<a id="sec-45-1"></a>
## §45.1 双対格子とポアソン和

::: prereq
### 広義積分の極限交換・積分記号下微分と項別積分 | <!--ref:improper-schwartz#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref-->・<!--ref:improper-schwartz#cor-17-1|§{n}.2 系 {n}.1-->[§17.2 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->
共通の可積分優関数のもとでの極限と積分の交換、パラメータ微分、および無限級数の項別積分。

### 無限領域上のフビニ型積分順序交換定理 | <!--ref:improper-schwartz#thm-17-2|第{n}章 §{n}.2 定理 {n}.2-->[第17章 §17.2 定理 17.2](./ch17-improper-integrals-and-schwartz-space.md#thm-17-2)<!--/ref-->
格子区分的連続性、両方向の局所一様尾部支配、および反復絶対可積分性のもとでの$2$重広義リーマン積分の順序交換。

### $1$変数シュワルツ空間$\mathcal{S}(\mathbb{R})$とフーリエ変換 | <!--ref:improper-schwartz#def-17-2|第{n}章 §{n}.3 定義 {n}.2-->[第17章 §17.3 定義 17.2](./ch17-improper-integrals-and-schwartz-space.md#def-17-2)<!--/ref-->・<!--ref:improper-schwartz#thm-17-3|定理 {n}.3-->[定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref-->
急減少関数空間$\mathcal{S}(\mathbb{R})$の定義、フーリエ変換$\widehat{f}$、微分と乗算の交換則、および平行移動・スケーリング則。

### $1$変数ポアソン和公式と周期化展開 | <!--ref:poisson-theta#thm-19-2|第{n}章 §{n}.2 定理 {n}.2-->[第19章 §19.2 定理 19.2](./ch19-fourier-series-poisson-and-theta.md#thm-19-2)<!--/ref-->
$\mathcal{S}(\mathbb{R})$の関数に対する$1$次元ポアソン和公式$\sum_{n\in\mathbb{Z}} f(n) = \sum_{n\in\mathbb{Z}} \widehat{f}(n)$。
:::

<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->のポアソン和公式は、$\mathbb{R}$上の関数を間隔$1$の整数点$\mathbb{Z}$の上で足し合わせた和が、フーリエ変換側の$\mathbb{Z}$上の和と等しいことを述べた。これに対し高次元の格子は、必ずしも直交座標$\mathbb{Z}^r$の部分集合として与えられるとは限らず、斜めに傾いたり伸び縮みしたりした空間内に張り巡らされる。

まず座標の選び方に縛られない形で、実内積空間とその中のフルランク格子、基本領域の体積、および**双対格子**を定義しよう（以下、ベクトルは列ベクトルを標準とし、行列の転置を$^{\mathsf{T}}$で表す）。

<a id="def-45-1"></a>
> **定義 45.1（ユークリッド格子・グラム行列・体積・双対格子）**
> $r \in \mathbb{N}$とし、$V$を実数体$\mathbb{R}$上の$r$次元ベクトル空間、$B\colon V \times V \to \mathbb{R}$を実正定値対称双線形形式（すべての$u, v \in V$で$B(u, v) = B(v, u)$、かつ$v \ne 0$で$B(v, v) > 0$）とする。
>
> 1. **二次形式とノルム**
>    各$v \in V$に対し、二次形式を$Q(v) := \frac{1}{2}B(v, v)$、ノルムを$\lVert v\rVert_B := \sqrt{B(v, v)} = \sqrt{2Q(v)}$と定める（文脈が明らかなときは$\lVert v\rVert$と略記する）。偏極恒等式により、任意の$u, v \in V$で次が成り立つ。
>
>    $$
>    B(u, v) = Q(u + v) - Q(u) - Q(v).
>    $$
>
> 2. **ユークリッド格子・グラム行列・体積**
>    $V$の$\mathbb{R}$基底$b_1, \dots, b_r \in V$によって生成される離散部分群
>
>    $$
>    L := \bigoplus_{j=1}^r \mathbb{Z}b_j = \left\{\sum_{j=1}^r n_j b_j : n_1, \dots, n_r \in \mathbb{Z}\right\}
>    $$
>
>    と対称双線形形式$B$の組$(L, B)$（略して$L$）を階数$r$の**ユークリッド格子**（Euclidean lattice）という。基底$(b_1, \dots, b_r)$に対する**グラム行列**（Gram matrix）を$G := \bigl(B(b_j, b_k)\bigr)_{1 \le j, k \le r} \in \mathrm{M}_r(\mathbb{R})$と定める。
>
>    また$B$に関する$V$の任意の正規直交基底$\varepsilon_1, \dots, \varepsilon_r$（$B(\varepsilon_j, \varepsilon_k) = \delta_{jk}$）をとって$b_k = \sum_{j=1}^r m_{jk}\varepsilon_j$と表すとき、基底行列$M := (m_{jk}) \in \mathrm{GL}_r(\mathbb{R})$は$G = M^{\mathsf{T}}M$を満たし、**格子の体積**（または余体積、covolume）$\operatorname{vol}(L)$を次で定める。
>
>    $$
>    \operatorname{vol}(L) := \lvert\det M\rvert = \sqrt{\det G} > 0.
>    $$
>
> 3. **双対格子**
>    $B$に関する$L$の**双対格子**（dual lattice）$L^\vee \subset V$を次で定める。
>
>    $$
>    L^\vee := \bigl\{w \in V : \text{すべての } v \in L \text{ に対し } B(w, v) \in \mathbb{Z}\bigr\}.
>    $$

定義 45.1 で、二次形式を$B(v, v)$そのものではなく$\frac{1}{2}B(v, v)$と定義している点に注意しよう。この係数$\frac{1}{2}$のおかげで偏極恒等式$B(u, v) = Q(u + v) - Q(u) - Q(v)$に係数$2$が掛からず、後に偶格子を扱うとき$Q(v) \in \mathbb{Z}$ならば自動的に$B(u, v) \in \mathbb{Z}$となる。

また$\operatorname{vol}(L) = \sqrt{\det G}$は、格子の$\mathbb{Z}$基底の取り替え（$\det U = \pm 1$なる$U \in \mathrm{GL}_r(\mathbb{Z})$による$G \mapsto U^{\mathsf{T}}GU$）でも、正規直交基底の取り替え（直交行列$P \in \mathrm{O}_r(\mathbb{R})$による$M \mapsto PM$）でも不変である。なお、ここで定めた$L^\vee$は実対称形式$B$に関する$\mathbb{Z}$双対格子であり、後の<!--ch:hermitian-lattices-->[第47章](../outline.md#ch-hermitian-lattices)<!--/ch-->ではCM体上でエルミート形式による双対と有理トレースによる$\mathbb{Z}$双対の$2$種類を区別して使うことになる<!--mn:mn-45-1-->。

::: margin mn-45-1 | 2種類の双対格子の伏線 | エルミート形式による双対と有理トレースによる
後の章で数体やCM体の上のエルミート格子を扱う際には、エルミート形式に直接付随する双対格子と、トレースによって$\mathbb{Q}$上の対称双線形形式へ落としてできる$\mathbb{Z}$双対格子の$2$つが現れ、差イデアルの分だけずれます。本節で双対格子を$V$内の対称形式$B$だけで定義しておくと、その一般化を同じ言葉で見通せます。
:::

<a id="prop-45-1"></a>
> **命題 45.1（双対格子の基底・体積と二重双対）**
> 定義 45.1 のユークリッド格子$(L, B)$について、次が成り立つ。
>
> 1. **双対基底と生成**
>    基底$(b_1, \dots, b_r)$とグラム行列$G = (B(b_j, b_k))$に対し、
>
>    $$
>    b_k^\vee := \sum_{j=1}^r (G^{-1})_{jk} b_j \qquad (1 \le k \le r)
>    $$
>
>    とおくと、$B(b_j, b_k^\vee) = \delta_{jk}$が成り立ち、$L^\vee = \bigoplus_{k=1}^r \mathbb{Z}b_k^\vee$となる。とくに正規直交座標$\varepsilon_1, \dots, \varepsilon_r$で$L$を$M\mathbb{Z}^r$と同一視すると、$L^\vee$は$(M^{\mathsf{T}})^{-1}\mathbb{Z}^r$に対応する。
> 2. **双対格子のグラム行列・体積・二重双対**
>    基底$(b_1^\vee, \dots, b_r^\vee)$のグラム行列は$G^{-1}$であり、
>
>    $$
>    \begin{aligned}
>    \operatorname{vol}(L^\vee) &= \frac{1}{\operatorname{vol}(L)}, \\
>    (L^\vee)^\vee &= L
>    \end{aligned}
>    $$
>
>    が成り立つ。

**証明.**

**(1)**
$G = M^{\mathsf{T}}M$は正則な実対称行列ゆえ逆行列$G^{-1}$も対称である。双線形性より、任意の$1 \le i, k \le r$に対して

$$
B(b_i, b_k^\vee) = \sum_{j=1}^r (G^{-1})_{jk} B(b_i, b_j) = (G G^{-1})_{ik} = \delta_{ik}
$$

が成り立つ。したがって各$b_k^\vee$は$B(b_i, b_k^\vee) \in \mathbb{Z}$を満たすので$L^\vee$に属する。逆に任意の$w \in L^\vee$を$V$の基底$(b_1^\vee, \dots, b_r^\vee)$で$w = \sum_{k=1}^r c_k b_k^\vee$（$c_k \in \mathbb{R}$）と展開すると、各$i$に対し$c_i = B(b_i, w) \in \mathbb{Z}$となるから、$L^\vee = \bigoplus_{k=1}^r \mathbb{Z}b_k^\vee$が確定する。

正規直交座標で$b_1, \dots, b_r$を列に並べた行列を$M$とおくと、$(b_1^\vee, \dots, b_r^\vee)$を列に並べた行列は

$$
M G^{-1} = M(M^{\mathsf{T}}M)^{-1} = M M^{-1}(M^{\mathsf{T}})^{-1} = (M^{\mathsf{T}})^{-1}
$$

であり、$L^\vee$の座標表示が$(M^{\mathsf{T}})^{-1}\mathbb{Z}^r$であることも従う。

**(2)**
双対基底$(b_1^\vee, \dots, b_r^\vee)$のグラム行列$G^\vee$の$(i, k)$成分は

$$
B(b_i^\vee, b_k^\vee) = \sum_{j=1}^r (G^{-1})_{ji} B(b_j, b_k^\vee) = (G^{-1})_{ki} = (G^{-1})_{ik}
$$

ゆえ$G^\vee = G^{-1}$である。したがって$\operatorname{vol}(L^\vee) = \sqrt{\det(G^{-1})} = (\det G)^{-1/2} = \operatorname{vol}(L)^{-1}$となる。さらに$b_1^\vee, \dots, b_r^\vee$に同じ(1)の構成を適用すれば、$(G^\vee)^{-1} = G$より二重双対基底は$\sum_{j=1}^r G_{jk} b_j^\vee = b_k$に戻るから$(L^\vee)^\vee = L$を得る。$\blacksquare$

具体的な$2$次元の例で、グラム行列・体積・双対格子の二次形式を手計算しておこう。$V = \mathbb{R}b_1 \oplus \mathbb{R}b_2$上で二次形式を

$$
Q(x b_1 + y b_2) := x^2 + xy + y^2 = \left(x + \frac{1}{2}y\right)^2 + \frac{3}{4}y^2
$$

と定め、$L := \mathbb{Z}b_1 \oplus \mathbb{Z}b_2$とおく（$60^\circ$に交わる正三角形格子$A_2$である）。$Q(x b_1 + y b_2) > 0$（$(x, y) \ne (0, 0)$）かつ偏極恒等式$B(u, v) = Q(u + v) - Q(u) - Q(v)$から、$B(b_1, b_1) = 2Q(b_1) = 2$、$B(b_2, b_2) = 2Q(b_2) = 2$、$B(b_1, b_2) = Q(b_1 + b_2) - Q(b_1) - Q(b_2) = 3 - 1 - 1 = 1$となり、グラム行列は

$$
G = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}
$$

となり、体積は$\operatorname{vol}(L) = \sqrt{\det G} = \sqrt{3}$と求まる。平方完成に現れた成分から正規直交座標の基底行列を$M = \begin{pmatrix} \sqrt{2} & 1/\sqrt{2} \\ 0 & \sqrt{3/2} \end{pmatrix}$にとれば$M^{\mathsf{T}}M = G$かつ$\det M = \sqrt{3}$となり、この$L$は$\mathbb{Z}^2$の部分格子ではない一般的な格子である。

さらに$G^{-1} = \frac{1}{3}\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$から、双対基底と双対格子の体積は

$$
\begin{aligned}
b_1^\vee &= \frac{2}{3}b_1 - \frac{1}{3}b_2, \\
b_2^\vee &= -\frac{1}{3}b_1 + \frac{2}{3}b_2, \\
\operatorname{vol}(L^\vee) &= \frac{1}{\sqrt{3}}
\end{aligned}
$$

となる。ここで双対格子の点$w = x b_1^\vee + y b_2^\vee$（$x = B(w, b_1),\ y = B(w, b_2) \in \mathbb{Z}$）上の二次形式を計算すると、

$$
Q(w) = \frac{1}{2}(x, y) G^{-1} \begin{pmatrix} x \\ y \end{pmatrix} = \frac{x^2 - xy + y^2}{3}
$$

が現れる<!--mn:mn-45-2-->。もし$b_1^\vee, b_2^\vee$の基底展開と$G^{-1}$を省いて元の二次形式$x^2 + xy + y^2$にそのまま$(x/3, y/3)$を代入すると係数の符号を誤ってしまうので、必ず$G^{-1}$と双対基底$b_k^\vee$を介して計算することが大切である。

::: margin mn-45-2 | 双対格子座標での符号の落とし穴 | 代入すると係数の符号を誤ってしまう
双対基底$(b_1^\vee, b_2^\vee)$の座標$(x, y)$で$w = x b_1^\vee + y b_2^\vee$と表すと$Q(w) = \frac{x^2 - xy + y^2}{3}$となり、交差項の符号が元の$+xy$から$-xy$へ反転します。もちろん$b_1^\vee, b_2^\vee$の代わりに$(b_1^\vee, -b_2^\vee)$を基底に選べば符号を$+xy$に戻すこともできますが、符号が保たれるのは基底を適切に取り替えた場合である点に注意が必要です。
:::

次に多変数ポアソン和公式の収束を保証するため、格子の殻（半径$R$以下の点の個数）の評価と、多変数シュワルツ空間$\mathcal{S}(\mathbb{R}^r)$・$\mathcal{S}(V)$のフーリエ変換の安定性を順番に確立しよう。

<a id="lem-45-1"></a>
> **補題 45.1（格子の殻の個数評価と急減少和の収束）**
> 定義 45.1 の階数$r$のユークリッド格子$(L, B)$と基底行列$M \in \mathrm{GL}_r(\mathbb{R})$に対し、次が成り立つ。
>
> 1. **ノルムの同値性**
>    標準ユークリッドノルム$\lvert n\rvert := \sqrt{n_1^2 + \cdots + n_r^2}$に対し、ある定数$0 < c_1 \le c_2$が存在して、すべての$n \in \mathbb{R}^r$で$c_1\lvert n\rvert \le \lVert Mn\rVert \le c_2\lvert n\rvert$が成り立つ。
> 2. **殻の個数上界と最小非零値**
>    任意の$R \ge 0$に対し、
>
>    $$
>    \#\bigl\{v \in L : \lVert v\rVert_B \le R\bigr\} \le \left(\frac{2R}{c_1} + 1\right)^r < \infty.
>    $$
>
>    とくに$\mu_L := \min_{v \in L \setminus \{0\}} Q(v) > 0$が存在し、任意の$c > 0$と$m \in \mathbb{Z}_{\ge 0}$に対し無限級数$\sum_{v \in L} Q(v)^m e^{-c Q(v)}$は絶対収束する。

**証明.**

**(1)**
$M = (m_{jk})$とおき、$\lVert M\rVert_{\mathrm{F}} := \bigl(\sum_{j, k} m_{jk}^2\bigr)^{1/2} > 0$と定める。任意の$n \in \mathbb{R}^r$に対し、コーシー＝シュワルツの不等式より

$$
\lVert Mn\rVert^2 = \sum_{j=1}^r \left(\sum_{k=1}^r m_{jk} n_k\right)^2 \le \sum_{j=1}^r \left(\sum_{k=1}^r m_{jk}^2\right)\lvert n\rvert^2 = \lVert M\rVert_{\mathrm{F}}^2\lvert n\rvert^2
$$

となるので、$c_2 := \lVert M\rVert_{\mathrm{F}} > 0$とおける。同じ不等式を逆行列$M^{-1}$に適用すると$\lvert n\rvert = \lvert M^{-1}(Mn)\rvert \le \lVert M^{-1}\rVert_{\mathrm{F}}\lVert Mn\rVert$となるため、$c_1 := \lVert M^{-1}\rVert_{\mathrm{F}}^{-1} > 0$とすれば$c_1\lvert n\rvert \le \lVert Mn\rVert \le c_2\lvert n\rvert$が成り立つ。

**(2)**
$v \in L$を正規直交座標で$v = Mn$（$n \in \mathbb{Z}^r$）と書く。$\lVert v\rVert_B \le R$ならば(1)より$\max_{1 \le k \le r}\lvert n_k\rvert \le \lvert n\rvert \le R/c_1$となる。各$n_k \in \mathbb{Z}$の候補は$-R/c_1 \le n_k \le R/c_1$を満たす整数に限られ、その個数は高々$2\lfloor R/c_1\rfloor + 1 \le 2R/c_1 + 1$個ゆえ、全体の組数も$(2R/c_1 + 1)^r$以下である。

とくに$R = \lVert b_1\rVert_B > 0$ととれば、集合$\{v \in L \setminus \{0\} : \lVert v\rVert_B \le \lVert b_1\rVert_B\}$は$b_1$を含む有限非空集合であり、その外の格子点はすべて$\lVert v\rVert_B > \lVert b_1\rVert_B$すなわち$Q(v) > Q(b_1)$を満たすから、非零格子点全体での最小値$\mu_L = \min_{v \in L \setminus \{0\}} Q(v) > 0$が存在する。最後に$c > 0$と$m \in \mathbb{Z}_{\ge 0}$に対し（$m = 0$では零ベクトル$v = 0$でも$Q(v)^0 = 1$および$0^0 = 1$とする）、$c_1^2\lvert n\rvert^2 \le 2Q(Mn) \le c_2^2\lvert n\rvert^2$から$\alpha := \frac{c\,c_1^2}{4} > 0$とおくと、すべての$t \ge 0$で$e^{\alpha t} \ge \frac{(\alpha t)^m}{m!}$すなわち$\left(\frac{c_2^2 t}{2}\right)^m e^{-\alpha t} \le m!\left(\frac{c_2^2}{2\alpha}\right)^m =: C_{m, c}$が成り立つ。多項式因子を指数の半分$e^{-\alpha\lvert n\rvert^2}$に吸収すれば、

$$
\begin{aligned}
\sum_{v \in L} Q(v)^m e^{-c Q(v)}
&\le \sum_{n \in \mathbb{Z}^r} \left(\frac{c_2^2\lvert n\rvert^2}{2}\right)^m e^{-2\alpha\lvert n\rvert^2} \\
&\le C_{m, c} \sum_{n \in \mathbb{Z}^r} \prod_{j=1}^r e^{-\alpha n_j^2}
= C_{m, c}\left(\sum_{k \in \mathbb{Z}} e^{-\alpha k^2}\right)^r < \infty
\end{aligned}
$$

と収束する$1$変数ガウス級数の$r$乗で上から抑えられるため、級数は絶対収束する。$\blacksquare$

続いて多変数のシュワルツ空間$\mathcal{S}(\mathbb{R}^r)$と$\mathcal{S}(V)$を定義しよう。<!--ch:improper-schwartz-->[第17章](./ch17-improper-integrals-and-schwartz-space.md)<!--/ch-->で築いた$1$変数の広義リーマン積分の理論（<!--ref:improper-schwartz#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref-->・<!--ref:improper-schwartz#thm-17-2|定理 {n}.2-->[定理 17.2](./ch17-improper-integrals-and-schwartz-space.md#thm-17-2)<!--/ref-->）から外へ出ずにすべての積分交換を正当化するため、積型の優関数による評価と、1座標ずつフーリエ変換を適用する手順を明確に確かめる。

<a id="def-45-2"></a>
> **定義 45.2（多変数シュワルツ空間$\mathcal{S}(\mathbb{R}^r), \mathcal{S}(V)$とフーリエ変換）**
> 1. **多重指数記法と$\mathcal{S}(\mathbb{R}^r)$**
>    $\alpha = (\alpha_1, \dots, \alpha_r) \in \mathbb{Z}_{\ge 0}^r$に対し、$x^\alpha := x_1^{\alpha_1}\cdots x_r^{\alpha_r}$、$\partial^\alpha := \partial_{x_1}^{\alpha_1}\cdots\partial_{x_r}^{\alpha_r}$とおく。複素数値関数$f \in C^\infty(\mathbb{R}^r)$が、すべての多重指数$\alpha, \beta \in \mathbb{Z}_{\ge 0}^r$に対して
>
>    $$
>    \lVert f\rVert_{\alpha, \beta} := \sup_{x \in \mathbb{R}^r} \bigl\lvert x^\alpha \partial^\beta f(x)\bigr\rvert < \infty
>    $$
>
>    を満たすとき、$f$は多変数**急減少関数**であるといい、その空間を$\mathcal{S}(\mathbb{R}^r)$と記す。
> 2. **内積空間上の$\mathcal{S}(V)$とフーリエ変換**
>    定義 45.1 の$(V, B)$において、ある正規直交基底$\varepsilon_1, \dots, \varepsilon_r$による座標写像$\iota_\varepsilon\colon \mathbb{R}^r \to V,\ x \mapsto \sum_{j=1}^r x_j\varepsilon_j$を通して$F \circ \iota_\varepsilon \in \mathcal{S}(\mathbb{R}^r)$となるとき$F \in \mathcal{S}(V)$と定める（直交変換$P \in \mathrm{O}_r(\mathbb{R})$でも多項式乗算と定数係数偏微分が線型変換で保たれるため、この条件は正規直交基底の選び方に依らない）。
>
>    また$f \in \mathcal{S}(\mathbb{R}^r)$のフーリエ変換$\widehat{f}$、および$F \in \mathcal{S}(V)$のフーリエ変換$\widehat{F}$を（周波数変数には$\xi$を用いず$y \in \mathbb{R}^r$および$w \in V$を用いて）次で定める。
>
>    $$
>    \begin{aligned}
>    \widehat{f}(y) &:= \int_{-\infty}^\infty \cdots \int_{-\infty}^\infty f(x) e^{-2\pi i x \cdot y}\,dx_1\cdots dx_r, \\
>    \widehat{F}(w) &:= \int_V F(v) e\bigl(-B(v, w)\bigr)\,dv := \widehat{F \circ \iota_\varepsilon}\bigl(\iota_\varepsilon^{-1}(w)\bigr).
>    \end{aligned}
>    $$

この定義が積分順序や正規直交座標の選び方に依らないこと、および$\widehat{f}$が再び$\mathcal{S}(\mathbb{R}^r)$に属することを次の命題で一気に証明しよう。

<a id="prop-45-2"></a>
> **命題 45.2（積型優関数・多変数置換と偏フーリエ変換の安定性）**
> 1. **積型優関数と反復積分・格子和の絶対収束**
>    任意の$f \in \mathcal{S}(\mathbb{R}^r)$に対し、定数$C_f > 0$が存在してすべての$x = (x_1, \dots, x_r) \in \mathbb{R}^r$で
>
>    $$
>    \lvert f(x)\rvert \le C_f \prod_{j=1}^r \frac{1}{(1 + \lvert x_j\rvert)^2}
>    $$
>
>    が成り立つ（各偏導関数$x^\alpha \partial^\beta f$も同様）。ゆえに$\mathbb{R}^r$上の反復広義リーマン積分はどの座標の順序で積分しても絶対収束して同一の値をとり、また和$\sum_{n \in \mathbb{Z}^r} f(n)$も絶対収束して$r$重反復和$\sum_{n_r\in\mathbb{Z}}\cdots\sum_{n_1\in\mathbb{Z}} f(n_1, \dots, n_r)$に等しい。
> 2. **一般線形変換による変数変換**
>    任意の$h \in \mathcal{S}(\mathbb{R}^r)$と$M \in \mathrm{GL}_r(\mathbb{R})$に対し、$h \circ M \in \mathcal{S}(\mathbb{R}^r)$であり、
>
>    $$
>    \int_{\mathbb{R}^r} h(M u)\,du = \frac{1}{\lvert\det M\rvert}\int_{\mathbb{R}^r} h(x)\,dx
>    $$
>
>    が成り立つ。とくに定義 45.2 の$\widehat{F}(w)$は正規直交基底$\varepsilon$の選び方に依らない。
> 3. **偏フーリエ変換と$\mathcal{S}(\mathbb{R}^r)$の閉性**
>    $f \in \mathcal{S}(\mathbb{R}^r)$と$1 \le j \le r$に対し、第$j$変数のみの偏フーリエ変換
>
>    $$
>    (\mathcal{F}_j f)(x_1, \dots, x_{j-1}, y_j, x_{j+1}, \dots, x_r) := \int_{-\infty}^\infty f(x_1, \dots, x_r) e^{-2\pi i x_j y_j}\,dx_j
>    $$
>
>    も$\mathcal{S}(\mathbb{R}^r)$に属する。したがって$\widehat{f} = \mathcal{F}_r \circ \cdots \circ \mathcal{F}_1(f) \in \mathcal{S}(\mathbb{R}^r)$が成り立つ。

**証明.**

**(1)**
任意の$x = (x_1, \dots, x_r) \in \mathbb{R}^r$に対して$1 + \lvert x_j\rvert \le 1 + \lvert x\rvert$であり、$(1 + \lvert x\rvert)^{2r} \le 2^{2r - 1}(1 + \lvert x\rvert^{2r})$（実数$a, b \ge 0$での$(a + b)^m \le 2^{m-1}(a^m + b^m)$）および$\lvert x\rvert^{2r} = (x_1^2 + \cdots + x_r^2)^r$を多項展開して各項が$\lvert x^\alpha\rvert$（$\sum \alpha_j = 2r$）の和で書けることを用いると、定数$C_f > 0$を半ノルム$\lVert f\rVert_{\alpha, 0}$（$\sum \alpha_j \le 2r$）の線型結合でとって

$$
\lvert f(x)\rvert \prod_{j=1}^r (1 + \lvert x_j\rvert)^2 \le \lvert f(x)\rvert (1 + \lvert x\rvert)^{2r} \le C_f
$$

を得る。ここで積型の優関数$M(x) := C_f \prod_{j=1}^r (1 + \lvert x_j\rvert)^{-2}$は連続かつ各変数ごとに分離して$\int_{-\infty}^\infty (1 + \lvert t\rvert)^{-2}\,dt = 2$となる。

$2$変数ずつ<!--ref:improper-schwartz#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-improper-integrals-and-schwartz-space.md#thm-17-2)<!--/ref-->を帰納的に適用する（たとえば任意の$2$変数の組$(x_a, x_b)$につき、残りの変数と有界閉区間$K_a, K_b$の上で$\lvert f\rvert \le C'\,(1 + \lvert x_a\rvert)^{-2}(1 + \lvert x_b\rvert)^{-2}$が局所一様な可積分優関数を与える）ことで、任意の隣接互換での積分順序交換が正当化され、すべての置換に対し反復広義積分が絶対収束して一致する。同様に$\sum_{n \in \mathbb{Z}} (1 + \lvert n\rvert)^{-2} < \infty$ゆえ、格子和$\sum_{n \in \mathbb{Z}^r} f(n)$も絶対収束し、任意の順序の反復和に等しい。

**(2)**
$M \in \mathrm{GL}_r(\mathbb{R})$に対し、$(h \circ M)(u)$の偏導関数は連鎖律により$h$の偏導関数の線型結合で書け、$u = M^{-1}x$の成分は$x$の一次結合ゆえ$u^\alpha$も$x^\gamma$の線型結合で抑えられるため、$h \circ M \in \mathcal{S}(\mathbb{R}^r)$である。ガウスの消去法により任意の$M \in \mathrm{GL}_r(\mathbb{R})$は基本行列（$1$つの成分を$\lambda \ne 0$倍する行列、$2$行を交換する行列、第$j$行に第$k$行の$c$倍を加える行列）の有限積に分解され、$\lvert\det(AB)\rvert = \lvert\det A\rvert\lvert\det B\rvert$ゆえ各基本行列について示せばよい。

スケーリングは$1$変数置換$t_j = \lambda u_j$で$\lvert\lambda\rvert^{-1}$倍となり、行交換は(1)の積分順序交換で値が変わらず（$\lvert\det\rvert = 1$）、行加算$x_j = u_j + c u_k$は$u_k$を固定した内側の$u_j$積分で平行移動$t = u_j + c u_k$により不変である（$\lvert\det\rvert = 1$）。よって一般の$M$で公式が成り立ち、直交行列$P \in \mathrm{O}_r(\mathbb{R})$では$\lvert\det P\rvert = 1$かつ$B(Pv, Pw) = B(v, w)$ゆえ$\widehat{F}(w)$は正規直交基底に依らない。

**(3)**
添字の対称性から$j = 1$として記法を$x = (t, x')$（$t \in \mathbb{R},\ x' \in \mathbb{R}^{r-1}$）とし、$g(y_1, x') := (\mathcal{F}_1 f)(y_1, x') = \int_{-\infty}^\infty f(t, x') e^{-2\pi i t y_1}\,dt$とおく。任意の$\alpha = (\alpha_1, \alpha') \in \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}^{r-1}$と$\beta = (\beta_1, \beta')$をとる。

まず、$x'$方向の微分$\partial_{x'}^{\beta'}$および$y_1$方向の微分$\partial_{y_1}^{\beta_1}$と積分の交換を<!--ref:improper-schwartz#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref-->(2)で正当化する。被積分関数に$\partial_{y_1}^{\beta_1}\partial_{x'}^{\beta'}\bigl(f(t, x')e^{-2\pi i t y_1}\bigr)$をとると$(-2\pi i t)^{\beta_1}\partial_{x'}^{\beta'} f(t, x')e^{-2\pi i t y_1}$となり、これは全変数で連続であり、しかも(1)より定数$C$が存在して

$$
\bigl\lvert (-2\pi i t)^{\beta_1} \partial_{x'}^{\beta'} f(t, x')\bigr\rvert \le \frac{C}{(1 + t^2)\prod_{\ell=2}^r (1 + \lvert x_\ell\rvert)^2} \le \frac{C}{1 + t^2}
$$

と変数$(y_1, x')$に依らない可積分優関数$C(1 + t^2)^{-1}$で抑えられる。よって$g \in C^\infty(\mathbb{R}^r)$かつ$\partial_{y_1}^{\beta_1}\partial_{x'}^{\beta'} g(y_1, x') = \int_{-\infty}^\infty (-2\pi i t)^{\beta_1} \partial_{x'}^{\beta'} f(t, x') e^{-2\pi i t y_1}\,dt$が成り立つ。

次にこの積分に$y_1^{\alpha_1}(x')^{\alpha'}$を掛け、第$1$変数$t$に関して$\alpha_1$回の部分積分を行う。境界項$\bigl[(2\pi i y_1)^{-1}\cdots\bigr]_{-\infty}^\infty$は$h(t, x') := (-2\pi i t)^{\beta_1} (x')^{\alpha'}\partial_{x'}^{\beta'} f(t, x') \in \mathcal{S}(\mathbb{R}^r)$の急減少性から消えるため（$y_1 = 0$のときは$\alpha_1 = 0$のみ考えればよく$\alpha_1 \ge 1$では左辺が$0$）、

$$
(2\pi i y_1)^{\alpha_1} (x')^{\alpha'} \partial_{y_1}^{\beta_1}\partial_{x'}^{\beta'} g(y_1, x') = \int_{-\infty}^\infty \partial_t^{\alpha_1}\!\Bigl((-2\pi i t)^{\beta_1} (x')^{\alpha'} \partial_{x'}^{\beta'} f(t, x')\Bigr) e^{-2\pi i t y_1}\,dt
$$

を得る。ここで部分積分の後に残る被積分関数は$(x')^{\alpha'}$を含む$f$の導関数の和であり、$f \in \mathcal{S}(\mathbb{R}^r)$に(1)を適用すれば定数$C_{\alpha, \beta} > 0$により

$$
\left\lvert \partial_t^{\alpha_1}\!\Bigl((-2\pi i t)^{\beta_1} (x')^{\alpha'} \partial_{x'}^{\beta'} f(t, x')\Bigr)\right\rvert \le \frac{C_{\alpha, \beta}}{(1 + t^2)\prod_{\ell=2}^r (1 + \lvert x_\ell\rvert)^2} \le \frac{C_{\alpha, \beta}}{1 + t^2}
$$

がすべての$(t, x') \in \mathbb{R}^r$で一様に成り立ち、残る変数の重みも同時に抑えられる<!--mn:mn-45-3-->。これを$t \in \mathbb{R}$上で積分すれば$\lvert y_1^{\alpha_1} (x')^{\alpha'} \partial_{y_1}^{\beta_1}\partial_{x'}^{\beta'} g(y_1, x')\rvert \le \pi(2\pi)^{-\alpha_1} C_{\alpha, \beta} < \infty$となり、$\mathcal{F}_1 f \in \mathcal{S}(\mathbb{R}^r)$が従う。残りの$\mathcal{F}_2, \dots, \mathcal{F}_r$を有限回繰り返せば、(1)の反復積分の一致により$\widehat{f} = \mathcal{F}_r \cdots \mathcal{F}_1(f) \in \mathcal{S}(\mathbb{R}^r)$を得る。$\blacksquare$

::: margin mn-45-3 | 残る変数の評価を落とさない理由 | 残る変数の重みも同時に抑えられる
第$1$変数$t$について部分積分を施すと$y_1^{\alpha_1}$が処理されますが、残りの$r - 1$個の変数$x'$の多項式重み$(x')^{\alpha'}$はそのまま被積分関数の中に残ります。$f$が全変数で急減少だからこそ、$(x')^{\alpha'}$と$(1 + t^2)^{-1}$を同時に抑える定数$C_{\alpha, \beta}$がとれ、次の$\mathcal{F}_2$へ渡す関数が再び$\mathcal{S}(\mathbb{R}^r)$に入ることが保証されます。
:::

<a id="thm-45-1"></a>
> **定理 45.1（多変数ポアソン和公式）**
> 1. **標準格子$\mathbb{Z}^r$版**
>    任意の$f \in \mathcal{S}(\mathbb{R}^r)$に対して、両辺の無限級数は絶対収束し、
>
>    $$
>    \sum_{n \in \mathbb{Z}^r} f(n) = \sum_{m \in \mathbb{Z}^r} \widehat{f}(m)
>    $$
>
>    が成り立つ。
> 2. **一般のユークリッド格子$L$版（シフト付き）**
>    定義 45.1 の階数$r$のユークリッド格子$(L, B)$、任意の$F \in \mathcal{S}(V)$、および任意のシフト$u \in V$に対して、
>
>    $$
>    \sum_{v \in L} F(v + u) = \frac{1}{\operatorname{vol}(L)} \sum_{w \in L^\vee} \widehat{F}(w)\,e\bigl(B(w, u)\bigr)
>    $$
>
>    が成り立つ（両辺とも絶対収束する）。とくに$u = 0$のとき、次が成り立つ。
>
>    $$
>    \sum_{v \in L} F(v) = \frac{1}{\operatorname{vol}(L)} \sum_{w \in L^\vee} \widehat{F}(w).
>    $$

**証明.**

**(1)**
$g_0 := f \in \mathcal{S}(\mathbb{R}^r)$とおき、$j = 1, \dots, r$に対して帰納的に$g_j := \mathcal{F}_j g_{j-1}$と定める。命題 45.2 (3)よりすべての$g_j$は$\mathcal{S}(\mathbb{R}^r)$に属し、$g_r = \widehat{f}$である。

各$j$（$1 \le j \le r$）に対し、$y_1, \dots, y_{j-1}, x_{j+1}, \dots, x_r$を固定した$1$変数関数$t \mapsto g_{j-1}(y_1, \dots, y_{j-1}, t, x_{j+1}, \dots, x_r)$は$\mathcal{S}(\mathbb{R})$に属するから、<!--ref:poisson-theta#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-fourier-series-poisson-and-theta.md#thm-19-2)<!--/ref-->(3)を適用できて

$$
\sum_{n_j \in \mathbb{Z}} g_{j-1}(y_1, \dots, n_j, \dots, x_r) = \sum_{m_j \in \mathbb{Z}} g_j(y_1, \dots, m_j, \dots, x_r)
$$

が成り立つ。命題 45.2 (1)の積型優関数により各変数の無限和は絶対収束して順番を自由に入れ替えられるため、$j = 1$から$r$まで順番に和を置換していくと

$$
\begin{aligned}
\sum_{n_1, \dots, n_r \in \mathbb{Z}} g_0(n_1, \dots, n_r)
&= \sum_{m_1 \in \mathbb{Z}} \sum_{n_2, \dots, n_r \in \mathbb{Z}} g_1(m_1, n_2, \dots, n_r) \\
&= \cdots \\
&= \sum_{m_1, \dots, m_r \in \mathbb{Z}} g_r(m_1, \dots, m_r)
\end{aligned}
$$

となり、結論を得る。

**(2)**
$B$の正規直交基底$\varepsilon_1, \dots, \varepsilon_r$をとり、$\iota_\varepsilon$を通して$V \cong \mathbb{R}^r$、$F \leftrightarrow f \in \mathcal{S}(\mathbb{R}^r)$、$u \leftrightarrow u_0 \in \mathbb{R}^r$、$L = M\mathbb{Z}^r$と表す。命題 45.1 (1)より$L^\vee = (M^{\mathsf{T}})^{-1}\mathbb{Z}^r$であり、また$\operatorname{vol}(L) = \lvert\det M\rvert$である。

そこで$h(z) := f(Mz + u_0)$（$z \in \mathbb{R}^r$）とおく。命題 45.2 (2)と同様にして$h \in \mathcal{S}(\mathbb{R}^r)$であり、そのフーリエ変換は変数変換$x = Mz + u_0$（命題 45.2 (2)および平行移動、$(Mz) \cdot m = z \cdot (M^{\mathsf{T}} m)$）を用いて

$$
\begin{aligned}
\widehat{h}(m)
&= \int_{\mathbb{R}^r} f(Mz + u_0) e^{-2\pi i z \cdot m}\,dz \\
&= \frac{1}{\lvert\det M\rvert} \int_{\mathbb{R}^r} f(x) \exp\!\Bigl(-2\pi i \bigl(M^{-1}(x - u_0)\bigr) \cdot m\Bigr)\,dx \\
&= \frac{1}{\operatorname{vol}(L)} e^{2\pi i u_0 \cdot (M^{\mathsf{T}})^{-1} m} \int_{\mathbb{R}^r} f(x) e^{-2\pi i x \cdot (M^{\mathsf{T}})^{-1} m}\,dx \\
&= \frac{1}{\operatorname{vol}(L)} \widehat{f}\bigl((M^{\mathsf{T}})^{-1} m\bigr)\,e\bigl((M^{\mathsf{T}})^{-1} m \cdot u_0\bigr)
\end{aligned}
$$

と計算される。(1)を$h \in \mathcal{S}(\mathbb{R}^r)$に適用し、$v = Mn \in L$と$w = (M^{\mathsf{T}})^{-1}m \in L^\vee$へ戻せば、

$$
\sum_{v \in L} F(v + u) = \sum_{n \in \mathbb{Z}^r} h(n) = \sum_{m \in \mathbb{Z}^r} \widehat{h}(m) = \frac{1}{\operatorname{vol}(L)} \sum_{w \in L^\vee} \widehat{F}(w)\,e\bigl(B(w, u)\bigr)
$$

を得る（$u = 0$のときは$e(0) = 1$である）。$\blacksquare$

---

<a id="sec-45-2"></a>
## §45.2 格子テータの反転と$E_8$

::: prereq
### 複素指数関数と複素対数・複素べきの主値 | <!--ref:complex-powers#prop-5-2|第{n}章 §{n}.3 命題 {n}.2-->[第5章 §5.3 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->・<!--ref:complex-powers#def-5-5|§{n}.4 定義 {n}.5-->[§5.4 定義 5.5](./ch05-holomorphic-and-complex-powers.md#def-5-5)<!--/ref-->
複素指数関数の加法定理と、スリット平面$\mathbb{C} \setminus (-\infty, 0]$上の主値対数$\operatorname{Log} z$による複素べき$z^s = \exp(s\operatorname{Log} z)$の正則性。

### 一致の定理とワイエルシュトラスの収束定理 | <!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-3|§{n}.2 定理 {n}.3-->[§7.2 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->
領域上の正則関数の集積点での一致による大域一致、および広義一様収束極限の正則性と項別微分。

### ガウス関数のフーリエ変換とヤコビのテータ反転 | <!--ref:fourier#thm-18-1|第{n}章 §{n}.1 定理 {n}.1-->[第18章 §18.1 定理 18.1](./ch18-fourier-transform-and-inversion.md#thm-18-1)<!--/ref-->・<!--ref:poisson-theta#thm-19-3|第{n}章 §{n}.3 定理 {n}.3-->[第19章 §19.3 定理 19.3](./ch19-fourier-series-poisson-and-theta.md#thm-19-3)<!--/ref-->
ガウス関数の自己双対性とスケール変換$\widehat{g_a}(y) = a^{-1/2}e^{-\pi y^2 / a}$、および$1$次元ヤコビのテータ関数。

### 格子の殻評価と多変数ポアソン和公式 | <!--ref:modular-forms-theta#lem-45-1|§{n}.1 補題 {n}.1-->[§45.1 補題 45.1](#lem-45-1)<!--/ref-->・<!--ref:modular-forms-theta#thm-45-1|定理 {n}.1-->[定理 45.1](#thm-45-1)<!--/ref-->
格子点の殻の個数評価、最小非零値$\mu_L > 0$、および一般のユークリッド格子$L$に対するポアソン和公式。
:::

多変数ポアソン和公式（<!--ref:modular-forms-theta#thm-45-1|定理 {n}.1-->[定理 45.1](#thm-45-1)<!--/ref-->）という武器を、いよいよ格子点の個数を数える母関数へ適用しよう。複素上半平面$\mathbb{H} := \{\tau \in \mathbb{C} : \operatorname{Im}(\tau) > 0\}$の上で$Q(v)$の値を指数関数$e(\tau Q(v)) = e^{2\pi i \tau Q(v)}$に乗せると、$\tau = x + iy$（$y > 0$）に対して絶対値が$e^{-2\pi y Q(v)}$となり、$Q$の正定値性によって級数が急速に収束する。

<a id="def-45-3"></a>
> **定義 45.3（格子テータ級数）**
> 定義 45.1 の階数$r$のユークリッド格子$(L, B)$に対して、上半平面$\tau \in \mathbb{H} := \{\tau \in \mathbb{C} : \operatorname{Im}(\tau) > 0\}$上の関数
>
> $$
> \theta_L(\tau) := \sum_{v \in L} e\bigl(\tau Q(v)\bigr) = \sum_{v \in L} \exp\bigl(2\pi i \tau Q(v)\bigr)
> $$
>
> を$L$の**格子テータ級数**（lattice theta series）または単にテータ級数という（本書全体で小文字の$\theta_L(\tau)$を用いる）。

この定義は<!--ref:poisson-theta#def-19-2|第{n}章 定義 {n}.2-->[第19章 定義 19.2](./ch19-fourier-series-poisson-and-theta.md#def-19-2)<!--/ref-->のヤコビのテータ関数$\theta(t) = \sum_{n\in\mathbb{Z}} e^{-\pi n^2 t}$の直接の高次元化である。実際、$1$次元空間$V = \mathbb{R}$に標準内積$B(x, y) = xy$（$Q(x) = \frac{1}{2}x^2$）と格子$L = \mathbb{Z}$を入れ、$\tau = it$（$t > 0$）とおけば、$\theta_{\mathbb{Z}}(it) = \sum_{n\in\mathbb{Z}} e^{-\pi n^2 t} = \theta(t)$にぴったり一致する（一方で$B_{\mathrm{Tr}}(x, y) = 2xy$とすれば$Q(n) = n^2$となり$\theta(2t)$に対応する）。

<a id="prop-45-3"></a>
> **命題 45.3（$\theta_L(\tau)$の正則性・微分評価と無限遠での減衰）**
> 定義 45.1 のユークリッド格子$(L, B)$に対して、次が成り立つ。
>
> 1. **一様収束・正則性と導関数の評価**
>    任意の$y_0 > 0$に対して、級数$\sum_{v \in L} e(\tau Q(v))$および各項を$\tau$について$m$階微分した級数$\sum_{v \in L} (2\pi i Q(v))^m e(\tau Q(v))$（$m \in \mathbb{Z}_{\ge 0}$）は半平面$\operatorname{Im}(\tau) \ge y_0$上で絶対かつ一様に収束する。したがって$\theta_L$は$\mathbb{H}$上で正則であり、$\tau = x + iy \in \mathbb{H}$での偏微分$\partial_x^a \partial_y^b \theta_L$を含め項別微分ができ、すべての$m \in \mathbb{Z}_{\ge 0}$で$\operatorname{Im}(\tau) \ge y_0$上$\lvert \theta_L^{(m)}(\tau)\rvert$および$\lvert \partial_x^a \partial_y^b \theta_L(\tau)\rvert$は定数で上から抑えられる。
> 2. **定数項を除いた無限遠での指数減衰**
>    $\mu_L = \min_{v \in L \setminus \{0\}} Q(v) > 0$（補題 45.1 (2)）および任意の$y_0 > 0$に対し、ある定数$C_{L, y_0} > 0$が存在して、$\operatorname{Im}(\tau) \ge y_0$を満たすすべての$\tau \in \mathbb{H}$で
>
>    $$
>    \bigl\lvert \theta_L(\tau) - 1\bigr\rvert \le C_{L, y_0}\,e^{-2\pi \mu_L \operatorname{Im}(\tau)}
>    $$
>
>    が成り立つ。とくに$\lim_{\operatorname{Im}(\tau) \to +\infty} \theta_L(\tau) = 1$（$x = \operatorname{Re}(\tau)$に関して一様）である。

**証明.**

**(1)**
$\tau = x + iy \in \mathbb{H}$で$y \ge y_0 > 0$とする。任意の$v \in L$に対し$Q(v) \ge 0$ゆえ、

$$
\bigl\lvert (2\pi i Q(v))^m e(\tau Q(v))\bigr\rvert = (2\pi Q(v))^m e^{-2\pi y Q(v)} \le (2\pi)^m Q(v)^m e^{-2\pi y_0 Q(v)}
$$

が成り立つ。補題 45.1 (2)により右辺を$v \in L$にわたって足し上げた級数は有限和に収束する。したがってワイエルシュトラスのM判定法（<!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref-->）より部分和列（たとえば補題 45.1 (2)で有限集合となる$\lVert v\rVert_B \le N$の和）は$\operatorname{Im}(\tau) \ge y_0$上で絶対かつ一様に収束する。

$y_0 > 0$は任意ゆえ各コンパクト集合$K \subset \mathbb{H}$は十分小さい$y_0 > 0$の半平面$\operatorname{Im}(\tau) \ge y_0$に含まれ、有限和は整関数であるからワイエルシュトラスの収束定理（<!--ref:identity-continuation#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->）により$\theta_L$は$\mathbb{H}$上で正則であり、$\theta_L^{(m)}(\tau) = \sum_{v\in L}(2\pi i Q(v))^m e(\tau Q(v))$と項別微分できる。さらにコーシー＝リーマンの方程式より$\partial_x \theta_L = \theta_L'$、$\partial_y \theta_L = i\theta_L'$であるため、$\partial_x^a \partial_y^b \theta_L(\tau) = i^b \theta_L^{(a + b)}(\tau)$も$\operatorname{Im}(\tau) \ge y_0$上で有界定数$\sum_{v\in L}(2\pi Q(v))^{a + b}e^{-2\pi y_0 Q(v)}$に抑えられる。

**(2)**
$v = 0$の項は$e(\tau \cdot 0) = 1$である。$v \in L \setminus \{0\}$に対しては$Q(v) \ge \mu_L > 0$であり、$y \ge y_0$のとき$(y - y_0)(Q(v) - \mu_L) \ge 0$、すなわち$y Q(v) \ge y \mu_L + y_0(Q(v) - \mu_L)$が成り立つ。よって

$$
\begin{aligned}
\bigl\lvert \theta_L(\tau) - 1\bigr\rvert
&\le \sum_{v \in L \setminus \{0\}} e^{-2\pi y Q(v)} \\
&\le e^{-2\pi \mu_L y} \sum_{v \in L \setminus \{0\}} e^{-2\pi y_0(Q(v) - \mu_L)} \\
&= C_{L, y_0}\,e^{-2\pi \mu_L \operatorname{Im}(\tau)}
\end{aligned}
$$

が得られる（ここに$C_{L, y_0} := e^{2\pi y_0 \mu_L}\sum_{v\in L \setminus \{0\}} e^{-2\pi y_0 Q(v)} < \infty$である）。$\blacksquare$

ここで$\theta_L$に対する黄金の反転公式を証明する。係数$(-i\tau)^{r/2}$は$r$が奇数のとき半整数べきを含むため、$\tau \in \mathbb{H}$上での**対数の枝**を明確に固定する必要がある。

<a id="thm-45-2"></a>
> **定理 45.2（格子テータ級数の反転公式）**
> 定義 45.1 の階数$r$のユークリッド格子$(L, B)$に対し、$\tau \in \mathbb{H}$のとき$\operatorname{Re}(-i\tau) = \operatorname{Im}(\tau) > 0$ゆえ、スリット平面$\mathbb{C} \setminus (-\infty, 0]$上の主値対数$\operatorname{Log}(-i\tau)$（<!--ref:complex-powers#thm-5-4|第{n}章 定理 {n}.4-->[第5章 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref-->）を用いて
>
> $$
> (-i\tau)^{r/2} := \exp\!\left(\frac{r}{2}\operatorname{Log}(-i\tau)\right)
> $$
>
> と定める（$\tau = it,\ t > 0$のときは正の実数$t^{r/2}$に一致し、$\mathbb{H}$上で正則である）。このとき、すべての$\tau \in \mathbb{H}$に対して
>
> $$
> \theta_L\!\left(-\frac{1}{\tau}\right) = \frac{(-i\tau)^{r/2}}{\operatorname{vol}(L)}\,\theta_{L^\vee}(\tau)
> $$
>
> が成り立つ。

**証明.**
$\tau = x + iy \in \mathbb{H}$（$y > 0$）に対して$-i\tau = y - ix$は開右半平面$\{z \in \mathbb{C} : \operatorname{Re}(z) > 0\} \subset \mathbb{C} \setminus (-\infty, 0]$に属し、また$-1/\tau = (-x + iy)/\lvert\tau\rvert^2 \in \mathbb{H}$も成り立つ。よって両辺の$\theta_L(-1/\tau)$、$\theta_{L^\vee}(\tau)$、および$(-i\tau)^{r/2}$はすべて$\mathbb{H}$上で一価正則な関数である（命題 45.3 (1)および<!--ref:complex-powers#thm-5-4|第{n}章 定理 {n}.4-->[第5章 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref-->）。

まず虚軸上の点$\tau = it$（$t > 0$）で等式を示す。$B$に関する$V$の正規直交基底$\varepsilon_1, \dots, \varepsilon_r$をとって$v = \sum_{j=1}^r x_j\varepsilon_j$（$x \in \mathbb{R}^r$）と表すと$2Q(v) = \sum_{j=1}^r x_j^2$であるから、関数$F_t(v) := e^{-2\pi t Q(v)}$は$x$座標で

$$
f_t(x) := e^{-\pi t(x_1^2 + \cdots + x_r^2)} = \prod_{j=1}^r e^{-\pi t x_j^2} \in \mathcal{S}(\mathbb{R}^r)
$$

（すなわち$F_t \in \mathcal{S}(V)$）と積に分解される。このフーリエ変換を<!--ref:fourier#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-fourier-transform-and-inversion.md#thm-18-1)<!--/ref-->(2)と命題 45.2 (1)を用いて計算すると、任意の$y \in \mathbb{R}^r$に対して

$$
\widehat{f_t}(y) = \prod_{j=1}^r \int_{-\infty}^\infty e^{-\pi t x_j^2 - 2\pi i x_j y_j}\,dx_j = \prod_{j=1}^r \frac{1}{\sqrt{t}}e^{-\pi y_j^2 / t} = t^{-r/2} e^{-\pi \lvert y\rvert^2 / t}
$$

すなわちすべての$w \in V$に対して$\widehat{F_t}(w) = t^{-r/2} e^{-2\pi Q(w)/t}$となる。<!--ref:modular-forms-theta#thm-45-1|定理 {n}.1-->[定理 45.1](#thm-45-1)<!--/ref-->(2)（$u = 0$）を$F_t \in \mathcal{S}(V)$に適用すれば、すべての$t > 0$で

$$
\theta_L(it) = \sum_{v \in L} e^{-2\pi t Q(v)} = \frac{t^{-r/2}}{\operatorname{vol}(L)} \sum_{w \in L^\vee} e^{-2\pi Q(w)/t} = \frac{t^{-r/2}}{\operatorname{vol}(L)}\,\theta_{L^\vee}\!\left(\frac{i}{t}\right)
$$

が得られる。ここで$t$を$1/t$に置き換えれば$-1/(it) = i/t$および$(-i(it))^{r/2} = t^{r/2}$ゆえ、

$$
\theta_L\!\left(-\frac{1}{it}\right) = \theta_L\!\left(\frac{i}{t}\right) = \frac{t^{r/2}}{\operatorname{vol}(L)}\,\theta_{L^\vee}(it) = \frac{(-i(it))^{r/2}}{\operatorname{vol}(L)}\,\theta_{L^\vee}(it)
$$

となり、虚軸$\{it : t > 0\} \subset \mathbb{H}$上で両辺が一致する。点列$\{i(1 + 1/n)\}_{n=1}^\infty$は領域$\mathbb{H}$内の点$i \in \mathbb{H}$に集積するため、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）によって$\mathbb{H}$全体で等式が成り立つ。$\blacksquare$

定理 45.2 の反転公式$\theta_L(-1/\tau) = \frac{(-i\tau)^{r/2}}{\operatorname{vol}(L)}\theta_{L^\vee}(\tau)$から、もし格子$L$が$L = L^\vee$を満たし、さらに平行移動$\theta_L(\tau + 1) = \theta_L(\tau)$をも持つならば、$\theta_L$は自分自身へ戻ってくるきわめて対称性の高い関数になるはずである。そこで次の格子の性質を整理しておこう。

<a id="def-45-4"></a>
> **定義 45.4（整格子・偶格子・ユニモジュラー格子・自己双対格子）**
> 定義 45.1 のユークリッド格子$(L, B)$に対して、次の用語を定める。
>
> 1. **整格子**（integral lattice）：すべての$u, v \in L$に対して$B(u, v) \in \mathbb{Z}$（すなわち$L \subseteq L^\vee$）が成り立つとき、$L$は**整**（integral）であるという。
> 2. **偶格子**（even lattice）と**奇格子**（odd lattice）：すべての$v \in L$に対して$Q(v) \in \mathbb{Z}$（すなわち$B(v, v) \in 2\mathbb{Z}$）が成り立つとき、$L$は**偶**（even）であるという。偏極恒等式$B(u, v) = Q(u + v) - Q(u) - Q(v)$より、偶格子は自動的に整格子である。整格子であって偶でないものを**奇**（odd）格子という。
> 3. **ユニモジュラー格子**（unimodular lattice）：$L$が整格子であり、かつ$\operatorname{vol}(L) = 1$（すなわち任意の$\mathbb{Z}$基底のグラム行列$G \in \mathrm{M}_r(\mathbb{Z})$に対し$\det G = 1$）であるとき、$L$は**ユニモジュラー**であるという。
> 4. **自己双対格子**（self-dual lattice）：$L = L^\vee$が成り立つとき、$L$は**自己双対**であるという。

<a id="lem-45-2"></a>
> **補題 45.2（ユニモジュラー性と自己双対性の同値および偶格子の周期展開）**
> 1. ユークリッド格子$(L, B)$について、「$L$が自己双対である（$L = L^\vee$）」ことと「$L$がユニモジュラーである（$L$が整格子かつ$\operatorname{vol}(L) = 1$）」ことは同値である。
> 2. $L$が偶格子ならば、すべての$\tau \in \mathbb{H}$で$\theta_L(\tau + 1) = \theta_L(\tau)$が成り立ち、各非負整数$n \in \mathbb{Z}_{\ge 0}$に対する殻の格子点個数$r_L(n) := \#\{v \in L : Q(v) = n\} < \infty$を用いて
>
>    $$
>    \theta_L(\tau) = 1 + \sum_{n=1}^\infty r_L(n)\,e(n\tau)
>    $$
>
>    とフーリエ展開される（$r_L(0) = 1$）。

**証明.**

**(1)**
まず$L = L^\vee$と仮定する。$L \subseteq L^\vee$ゆえ$L$は整格子である。さらに命題 45.1 (2)より$\operatorname{vol}(L) = \operatorname{vol}(L^\vee) = 1/\operatorname{vol}(L)$かつ$\operatorname{vol}(L) > 0$であるため、$\operatorname{vol}(L)^2 = 1$すなわち$\operatorname{vol}(L) = 1$を得る。

逆に$L$が整格子かつ$\operatorname{vol}(L) = 1$と仮定する。$L$の$\mathbb{Z}$基底$(b_1, \dots, b_r)$のグラム行列$G$は、整格子ゆえ整数成分$G \in \mathrm{M}_r(\mathbb{Z})$であり、また$\det G = \operatorname{vol}(L)^2 = 1$を満たす。

クラメルの公式より逆行列$G^{-1} = (\det G)^{-1}\widetilde{G} = \widetilde{G}$は余因子行列に等しいため整数成分$G^{-1} \in \mathrm{M}_r(\mathbb{Z})$である。命題 45.1 (1)の$b_k^\vee = \sum_{j=1}^r (G^{-1})_{jk} b_j$はすべて$L$に属するので$L^\vee \subseteq L$となり、整格子性$L \subseteq L^\vee$と合わせて$L = L^\vee$を得る。

**(2)**
偶格子$L$の任意の元$v \in L$で$Q(v) \in \mathbb{Z}_{\ge 0}$ゆえ、$e((\tau + 1)Q(v)) = e(\tau Q(v))e(Q(v)) = e(\tau Q(v))$となる。したがって$\theta_L(\tau + 1) = \theta_L(\tau)$である。

また補題 45.1 (2)より各$n \in \mathbb{Z}_{\ge 0}$について$\{v \in L : Q(v) = n\}$は有限集合（$n = 0$では$Q$の正定値性から$\{0\}$の$1$元のみ）であり、$\theta_L(\tau)$は絶対収束するため$Q(v) = n$の項ごとにまとめ直せば$\theta_L(\tau) = 1 + \sum_{n=1}^\infty r_L(n)e(n\tau)$を得る。$\blacksquare$

ここでガウス整数環$L = \mathbb{Z}[i] \subset \mathbb{C} \cong \mathbb{R}^2$を例にとって、双線形形式$B$の選び方が偶性と自己双対性をどう分けるかを確かめておこう<!--mn:mn-45-4-->。第$1$に、標準ユークリッド内積$B_{\mathrm{Euc}}(z, w) := \operatorname{Re}(z\overline{w})$を採ると、$G = I_2$、$\operatorname{vol} = 1$で自己双対$L^\vee = L$になるが、$Q_{\mathrm{Euc}}(1) = \frac{1}{2} \notin \mathbb{Z}$であるため**奇格子**（周期は$1$ではなく$2$）となる。

::: margin mn-45-4 | 2次元では偶かつ自己双対が作れない | 偶性と自己双対性をどう分けるかを確かめて
$2$次元の整数格子では偶格子の条件が$\det G$に強い合同条件を課すため偶かつ自己双対な格子は存在しません。実際、後に<!--ref:modular-forms-theta#thm-45-5|定理 {n}.5-->[定理 45.5](#thm-45-5)<!--/ref-->で証明する通り偶自己双対格子の階数は必ず$8$の倍数になり、$8$次元の$E_8$格子こそが最小次元の主役です。
:::

第$2$に、<!--ref:number-fields#def-42-2|第{n}章 定義 {n}.2-->[第42章 定義 42.2](../outline.md#ch-number-fields)<!--/ref-->および<!--ref:dedekind-hecke#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](../outline.md#ch-dedekind-hecke)<!--/ref-->の代数的ノルム$a^2 + b^2$に揃えたトレース形式$B_{\mathrm{Tr}}(z, w) := \operatorname{Tr}_{\mathbb{Q}(i)/\mathbb{Q}}(z\overline{w}) = 2\operatorname{Re}(z\overline{w})$を採ると、$Q_{\mathrm{Tr}}(a + bi) = a^2 + b^2 \in \mathbb{Z}$となって**偶格子**となり$\theta_L(\tau + 1) = \theta_L(\tau)$を得るが、今度は$G = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$、$\operatorname{vol}(L) = 2$、$L^\vee = \frac{1}{2}\mathbb{Z}[i] \supsetneq \mathbb{Z}[i]$となって自己双対性が壊れる。

では$8$次元空間$\mathbb{R}^8$（標準ユークリッド内積$B(x, y) := \sum_{j=1}^8 x_j y_j$、$Q(x) = \frac{1}{2}\sum_{j=1}^8 x_j^2$）の中で、偶かつ自己双対な格子**$E_8$格子**を自分の手で構成しよう。

<a id="def-45-5"></a>
> **定義 45.5（$D_8$格子と$E_8$格子）**
> $\mathbb{R}^8$に標準内積$B(x, y) := \sum_{j=1}^8 x_j y_j$、二次形式$Q(x) := \frac{1}{2}\sum_{j=1}^8 x_j^2$、標準基底$e_1, \dots, e_8$を与える。
>
> 1. **$D_8$格子**
>    座標の和が偶数である整数ベクトルの集合を次で定める。
>
>    $$
>    D_8 := \left\{x = (x_1, \dots, x_8)^{\mathsf{T}} \in \mathbb{Z}^8 : \sum_{j=1}^8 x_j \in 2\mathbb{Z}\right\}.
>    $$
>
> 2. **$E_8$格子**
>    シフトベクトル$v_0 := \left(\frac{1}{2}, \frac{1}{2}, \dots, \frac{1}{2}\right)^{\mathsf{T}} \in \mathbb{R}^8$を用いて、
>
>    $$
>    E_8 := D_8 \cup (v_0 + D_8)
>    $$
>
>    と定める（すなわち$E_8$の元は、全成分が整数で和が偶数、または全成分が半整数$\mathbb{Z} + \frac{1}{2}$で和が偶数のベクトル全体である）。

$D_8$だけでは$\mathbb{Z}^8$の指数$2$の部分格子ゆえ体積が$2$である（$4$次元の$D_4$は<!--ex:modular-forms-theta#exr-45-1|問題 {n}.1-->[問題 45.1](../exercises/ex45.md#exr-45-1)<!--/ex-->で扱う）。そこに半整数の剰余類$v_0 + D_8$を$1$つ貼り合わせて体積を半分にすると、体積が$1$に戻り、しかも$Q(v_0) = \frac{1}{2}\cdot 8\cdot \frac{1}{4} = 1 \in \mathbb{Z}$となるため偶性が保たれる。この奇跡を次の定理で完全に検証しよう。

<a id="thm-45-3"></a>
> **定理 45.3（$E_8$格子の偶自己双対性と最短ベクトル$240$本）**
> 定義 45.5 の$E_8$について、次が成り立つ。
>
> 1. **基底と体積**
>    $E_8$は階数$8$のユークリッド格子であり、$8$本のベクトル
>    $b_1 := 2e_1$、$b_j := e_1 + e_j$（$2 \le j \le 7$）、$b_8 := v_0$
>    がその$\mathbb{Z}$基底をなし、$\operatorname{vol}(E_8) = 1$である。
> 2. **偶性と自己双対性**
>    $E_8$は偶かつ自己双対（偶ユニモジュラー）であり、すべての$\tau \in \mathbb{H}$に対して次の変換則を満たす。
>
>    $$
>    \begin{aligned}
>    \theta_{E_8}(\tau + 1) &= \theta_{E_8}(\tau), \\
>    \theta_{E_8}\!\left(-\frac{1}{\tau}\right) &= \tau^4 \theta_{E_8}(\tau).
>    \end{aligned}
>    $$
>
> 3. **最短非零ベクトルの個数**
>    $E_8$における$Q(w) = 1$（ノルム二乗$\lVert w\rVert^2 = 2$）のベクトルの個数は$r_{E_8}(1) = 240$である。

**証明.**

**(1)**
$b_1, \dots, b_8$を列に並べた行列$M \in \mathrm{M}_8(\mathbb{R})$は上三角行列であり、対角成分は$2, 1, 1, 1, 1, 1, 1, \frac{1}{2}$である。よって$\det M = 2 \cdot 1^6 \cdot \frac{1}{2} = 1$ゆえ$b_1, \dots, b_8$は$\mathbb{R}^8$の基底であり、格子$L' := \bigoplus_{j=1}^8 \mathbb{Z}b_j$は体積$\operatorname{vol}(L') = \lvert\det M\rvert = 1$を持つ。

$L' = E_8$を示す。$b_1, \dots, b_7 \in D_8$であり、$2b_8 = (1, \dots, 1)^{\mathsf{T}} \in D_8$、かつ$D_8$の任意の元$x$と$v_0$に対し$(v_0 + x) + v_0 = 2v_0 + x \in D_8$ゆえ$E_8$は加法群をなし、$L' \subseteq E_8$が成り立つ。

逆に任意の$w \in E_8$をとる。$w = \delta v_0 + x$（$\delta \in \{0, 1\},\ x \in D_8$）と書けるから、$w' := w - \delta b_8 = x \in D_8$とおくと、$2b_8 - \sum_{j=2}^7 b_j = (-5, 0, \dots, 0, 1)^{\mathsf{T}}$に$3b_1$を足して得られる$b_8' := e_1 + e_8 = 2b_8 + 3b_1 - \sum_{j=2}^7 b_j$も$L'$に属する。すると$w' - \sum_{j=2}^7 x_j b_j - x_8 b_8' = \bigl(x_1 - \sum_{j=2}^8 x_j\bigr)e_1$となり、$x \in D_8$より$x_1 - \sum_{j=2}^8 x_j \equiv \sum_{j=1}^8 x_j \equiv 0 \pmod 2$ゆえ$k := \frac{1}{2}\bigl(x_1 - \sum_{j=2}^8 x_j\bigr) \in \mathbb{Z}$ととれば$w' = k b_1 + \sum_{j=2}^7 x_j b_j + x_8 b_8' \in L'$である。したがって$E_8 = L'$であり、$\operatorname{vol}(E_8) = 1$が確定した。

**(2)**
任意の$w = (w_1, \dots, w_8)^{\mathsf{T}} \in E_8$に対し、$w \in D_8$ならば$\sum_{j=1}^8 w_j^2 \equiv \sum_{j=1}^8 w_j \equiv 0 \pmod 2$ゆえ$Q(w) \in \mathbb{Z}$である。また$w = v_0 + x$（$x \in D_8$）ならば、$B(v_0, x) = \frac{1}{2}\sum_{j=1}^8 x_j \in \mathbb{Z}$および$Q(v_0) = 1$ゆえ、

$$
Q(v_0 + x) = Q(v_0) + B(v_0, x) + Q(x) \in \mathbb{Z}
$$

となる。したがって$E_8$は偶格子（とくに整格子）であり、$\operatorname{vol}(E_8) = 1$と補題 45.2 (1)から自己双対$E_8^\vee = E_8$が成り立つ。よって補題 45.2 (2)より$\theta_{E_8}(\tau + 1) = \theta_{E_8}(\tau)$、また定理 45.2（$r = 8$ゆえ$(-i\tau)^4 = \tau^4$）より$\theta_{E_8}(-1/\tau) = \tau^4\theta_{E_8}(\tau)$を得る。

**(3)**
$Q(w) = 1 \iff \sum_{j=1}^8 w_j^2 = 2$となる$w \in E_8$を数える。第1に$w \in D_8 \subset \mathbb{Z}^8$の場合、整数の平方和が$2$になるのは$2$つの成分が$\pm 1$、残り$6$つの成分が$0$のときに限る（これらは和が$\pm 2$または$0$なので自動的に$\sum w_j \in 2\mathbb{Z}$を満たす）。位置の選び方が$\binom{8}{2} = 28$通り、符号の選び方が$2^2 = 4$通りゆえ、$28 \times 4 = 112$本ある。

第2に$w \in v_0 + D_8$の場合、すべての成分は$\mathbb{Z} + \frac{1}{2}$に属するため$w_j^2 \ge \frac{1}{4}$であり、$\sum_{j=1}^8 w_j^2 = 2 = 8 \times \frac{1}{4}$となるのはすべての成分が$w_j = \pm\frac{1}{2}$のときに限る。このとき$w - v_0 = (w_1 - \frac{1}{2}, \dots, w_8 - \frac{1}{2})^{\mathsf{T}} \in \{0, -1\}^8$であり、$w - v_0 \in D_8$の条件は「成分が$-\frac{1}{2}$である個数（$-1$の個数）が偶数であること」と同値である。

最初の$7$成分の符号を任意に選べば（$2^7 = 128$通り）、最後の成分の符号は和の偶奇条件でただ$1$通りに決まるため、ちょうど$128$本ある。両者を合わせて$r_{E_8}(1) = 112 + 128 = 240$本を得る。$\blacksquare$

最短ベクトル$240$本に続く次の殻$Q(w) = 2$（ノルム二乗$4$）のベクトル数$2160$本（整数側$16 + 1120 = 1136$本、半整数側$8 \times 128 = 1024$本）も同じ組合せ論で手計算できる（<!--ex:modular-forms-theta#exr-45-2|問題 {n}.2-->[問題 45.2](../exercises/ex45.md#exr-45-2)<!--/ex-->）。しかし$240, 2160, \dots$と無限に続くすべての係数を支配する公式を予測・証明するには、テータ級数が従う$\tau \mapsto \tau + 1$と$\tau \mapsto -1/\tau$という$2$つの変換が上半平面$\mathbb{H}$全体をどう動かしているかを幾何学的に把握する必要がある。

---

<a id="sec-45-3"></a>
## §45.3 モジュラー群と基本領域

::: prereq
### ベズーの等式と互いに素 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
整数$a, c$が互いに素であるときの$ad - bc = 1$を満たす整数解の存在。

### 複素平面の領域と正則関数 | <!--ref:complex-powers#def-5-1|第{n}章 §{n}.1 定義 {n}.1-->[第5章 §5.1 定義 5.1](./ch05-holomorphic-and-complex-powers.md#def-5-1)<!--/ref-->・<!--ref:complex-powers#def-5-2|定義 {n}.2-->[定義 5.2](./ch05-holomorphic-and-complex-powers.md#def-5-2)<!--/ref-->
開集合・領域の定義と正則関数・合成関数の微分法則。

### 区分的$C^1$級曲線と複素線積分の向き | <!--ref:cauchy-integral#def-6-1|第{n}章 §{n}.1 定義 {n}.1-->[第6章 §6.1 定義 6.1](./ch06-cauchy-integral-and-analyticity.md#def-6-1)<!--/ref-->・<!--ref:cauchy-integral#lem-6-1|補題 {n}.1-->[補題 6.1](./ch06-cauchy-integral-and-analyticity.md#lem-6-1)<!--/ref-->
区分的$C^1$級曲線の向きと連結、逆向き曲線$-\gamma$の線積分の符号反転。
:::

変換$\tau \mapsto \tau + 1$と$\tau \mapsto -1/\tau$を何度も合成すると、任意の整数行列$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$（$ad - bc = 1$）による一次分数変換$\frac{a\tau + b}{c\tau + d}$が生まれる。この変換の全体が$\mathbb{H}$にどのように作用するかを定式化しよう。

<a id="def-45-6"></a>
> **定義 45.6（モジュラー群と一次分数作用）**
> 1. **特殊線形群とモジュラー群**
>    成分が実数で行列式が$1$の$2 \times 2$行列の群を$\mathrm{SL}_2(\mathbb{R})$と記し、整数成分の部分群
>
>    $$
>    \mathrm{SL}_2(\mathbb{Z}) := \left\{\begin{pmatrix} a & b \\ c & d \end{pmatrix} : a, b, c, d \in \mathbb{Z},\ ad - bc = 1\right\}
>    $$
>
>    を（全）**モジュラー群**（modular group）という。また単位行列$I := \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$による中心部分群$\{\pm I\}$で割った商群を$\mathrm{PSL}_2(\mathbb{Z}) := \mathrm{SL}_2(\mathbb{Z})/\{\pm I\}$と記す。
> 2. **生成候補行列と上半平面への作用**
>    $\mathrm{SL}_2(\mathbb{Z})$の$2$つの元を
>
>    $$
>    \begin{aligned}
>    T &:= \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \\
>    S &:= \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}
>    \end{aligned}
>    $$
>
>    と定める（$\langle S, T\rangle$が$\mathrm{SL}_2(\mathbb{Z})$全体を生成することは定理 45.4 で証明する）。また$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{R})$と$\tau \in \mathbb{H}$に対して、**一次分数変換**と**保型因子**（automorphy factor）を次で定める。
>
>    $$
>    \begin{aligned}
>    \gamma\tau &:= \frac{a\tau + b}{c\tau + d}, \\
>    j(\gamma, \tau) &:= c\tau + d.
>    \end{aligned}
>    $$
>
>    各$\tau \in \mathbb{H}$の$\mathrm{SL}_2(\mathbb{Z})$および$\mathrm{PSL}_2(\mathbb{Z})$における**固定化部分群**（stabilizer）をそれぞれ$\Gamma_\tau := \{\gamma \in \mathrm{SL}_2(\mathbb{Z}) : \gamma\tau = \tau\}$、$\overline{\Gamma}_\tau := \{[\gamma] \in \mathrm{PSL}_2(\mathbb{Z}) : \gamma\tau = \tau\}$とおく。

<a id="lem-45-3"></a>
> **補題 45.3（上半平面作用の性質・コサイクル関係と作用の核）**
> 任意の$\gamma, \gamma_1, \gamma_2 \in \mathrm{SL}_2(\mathbb{R})$と$\tau \in \mathbb{H}$に対して、次が成り立つ。
>
> 1. **上半平面の保存と正則性**
>    $c\tau + d \ne 0$であり、$\gamma\tau \in \mathbb{H}$であって
>
>    $$
>    \begin{aligned}
>    \operatorname{Im}(\gamma\tau) &= \frac{\operatorname{Im}(\tau)}{\lvert c\tau + d\rvert^2}, \\
>    \frac{d}{d\tau}(\gamma\tau) &= \frac{1}{(c\tau + d)^2} \ne 0.
>    \end{aligned}
>    $$
>
> 2. **群作用則とコサイクル関係**
>    $I\tau = \tau$、$(\gamma_1\gamma_2)\tau = \gamma_1(\gamma_2\tau)$、および
>
>    $$
>    j(\gamma_1\gamma_2, \tau) = j(\gamma_1, \gamma_2\tau)\,j(\gamma_2, \tau)
>    $$
>
>    が成り立つ。
> 3. **作用の核と$S, T$の関係式**
>    $\gamma \in \mathrm{SL}_2(\mathbb{R})$がすべての$\tau \in \mathbb{H}$で$\gamma\tau = \tau$を満たすことと$\gamma \in \{\pm I\}$であることは同値である。また$S^2 = -I$および$(ST)^3 = -I$が成り立つ。

**証明.**

**(1)**
$(c, d) \ne (0, 0)$かつ$\operatorname{Im}(\tau) > 0$より$c\tau + d \ne 0$である。$ad - bc = 1$を用いて計算すると、

$$
\begin{aligned}
\operatorname{Im}(\gamma\tau)
&= \operatorname{Im}\!\left(\frac{(a\tau + b)(c\overline{\tau} + d)}{\lvert c\tau + d\rvert^2}\right) \\
&= \frac{\operatorname{Im}(ac\lvert\tau\rvert^2 + ad\tau + bc\overline{\tau} + bd)}{\lvert c\tau + d\rvert^2} \\
&= \frac{(ad - bc)\operatorname{Im}(\tau)}{\lvert c\tau + d\rvert^2} = \frac{\operatorname{Im}(\tau)}{\lvert c\tau + d\rvert^2} > 0
\end{aligned}
$$

となり、$\gamma\tau \in \mathbb{H}$である。また$\frac{d}{d\tau}\frac{a\tau + b}{c\tau + d} = \frac{a(c\tau + d) - c(a\tau + b)}{(c\tau + d)^2} = \frac{1}{(c\tau + d)^2}$である。

**(2)**
行列表現の計算を整理するため、列ベクトル$\begin{pmatrix} \tau \\ 1 \end{pmatrix}$に行列$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$を左から掛けると$\begin{pmatrix} a\tau + b \\ c\tau + d \end{pmatrix} = j(\gamma, \tau)\begin{pmatrix} \gamma\tau \\ 1 \end{pmatrix}$が成り立つ。これに$\gamma_1$を掛けて結合律を用いれば

$$
j(\gamma_1\gamma_2, \tau)\begin{pmatrix} (\gamma_1\gamma_2)\tau \\ 1 \end{pmatrix}
= (\gamma_1\gamma_2)\begin{pmatrix} \tau \\ 1 \end{pmatrix}
= \gamma_1\left(j(\gamma_2, \tau)\begin{pmatrix} \gamma_2\tau \\ 1 \end{pmatrix}\right)
= j(\gamma_2, \tau)j(\gamma_1, \gamma_2\tau)\begin{pmatrix} \gamma_1(\gamma_2\tau) \\ 1 \end{pmatrix}
$$

となる。第$2$成分を比べればコサイクル関係$j(\gamma_1\gamma_2, \tau) = j(\gamma_1, \gamma_2\tau)j(\gamma_2, \tau)$が得られ、それで第$1$成分を割れば$(\gamma_1\gamma_2)\tau = \gamma_1(\gamma_2\tau)$が従う。$I\tau = \tau$は明らかである。

**(3)**
$\pm I$が$\mathbb{H}$に恒等写像として働くことは自明である。逆にすべての$\tau \in \mathbb{H}$で$a\tau + b = \tau(c\tau + d)$すなわち$c\tau^2 + (d - a)\tau - b = 0$が成り立てば、$2$次多項式の係数がすべて$0$でなければならないから$c = 0,\ b = 0,\ d = a$、さらに$ad - bc = a^2 = 1$より$a = d = \pm 1$となる。また行列の積から$S^2 = -I$、$ST = \begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix}$、$(ST)^2 = \begin{pmatrix} -1 & -1 \\ 1 & 0 \end{pmatrix}$、$(ST)^3 = -I$を直接確かめられる。$\blacksquare$

ここで$\mathrm{SL}_2(\mathbb{Z})$の作用が$\mathbb{H}$をどのように折り畳むかを幾何学的に捕まえよう。

<a id="def-45-7"></a>
> **定義 45.7（モジュラー群の基本領域$\mathcal{F}$と端点）**
> 上半平面$\mathbb{H}$の閉部分集合
>
> $$
> \mathcal{F} := \bigl\{\tau \in \mathbb{H} : \lvert\operatorname{Re}(\tau)\rvert \le \tfrac{1}{2},\ \lvert\tau\rvert \ge 1\bigr\}
> $$
>
> をモジュラー群$\mathrm{SL}_2(\mathbb{Z})$の**基本領域**（fundamental domain）という（$\mathcal{F}$の開核すなわち内部を$\mathcal{F}^\circ := \{\tau \in \mathbb{H} : \lvert\operatorname{Re}(\tau)\rvert < \frac{1}{2},\ \lvert\tau\rvert > 1\}$と記す）。また境界底円弧の左右の端点および中点を
>
> $$
> \begin{aligned}
> \rho &:= -\frac{1}{2} + i\frac{\sqrt{3}}{2} = e\!\left(\frac{1}{3}\right), \\
> \rho + 1 &= \frac{1}{2} + i\frac{\sqrt{3}}{2} = e\!\left(\frac{1}{6}\right)
> \end{aligned}
> $$
>
> および$i$と定める（本章の$\rho$は基本領域の境界端点を表し、ゼータ関数の非自明零点とは別の記号である）。

基本領域$\mathcal{F}$のどの点でも$y = \operatorname{Im}(\tau) \ge \sqrt{1 - \frac{1}{4}} = \frac{\sqrt{3}}{2}$が成り立つ。次の定理の後半は、**ジェームズ・スチュアート・ミルン**（James Stuart Milne）の講義録[`[MilneMF]`](../references/bibliography.md#bib-milnemf) Theorem 2.12 に対応する標準的な主張を、本書の中で最初から最後まで自力で証明するものである<!--mn:mn-45-5-->。

::: margin mn-45-5 | 生成元$S, T$の証明方法 | 本書の中で最初から最後まで自力で証明する
まず部分群$G = \langle S, T\rangle$の元だけで任意の$\tau \in \mathbb{H}$を$\mathcal{F}$の中へ送り込めることを示し、続いて$\mathcal{F}$内の異なる点が$\mathrm{SL}_2(\mathbb{Z})$全体のどの元によって移り得るかを徹底的に分類します。この$2$つを合わせると、$\mathrm{SL}_2(\mathbb{Z})$が$S$と$T$だけで生成されることまで一挙に従います。
:::

<a id="thm-45-4"></a>
> **定理 45.4（基本領域の構造と$\mathrm{SL}_2(\mathbb{Z}) = \langle S, T\rangle$）**
> 定義 45.6・45.7 の$\mathrm{SL}_2(\mathbb{Z}), \mathcal{F}$について、次が成り立つ。
>
> 1. **$G := \langle S, T\rangle$による被覆**
>    任意の$\tau \in \mathbb{H}$に対し、ある$g \in G$が存在して$g\tau \in \mathcal{F}$となる。
> 2. **内部の非重複と境界の同一視**
>    $\tau_1, \tau_2 \in \mathcal{F}$と$\gamma \in \mathrm{SL}_2(\mathbb{Z})$が$\gamma\tau_1 = \tau_2$を満たすとする。このとき$\tau_1 \ne \tau_2$であれば、$\tau_1$と$\tau_2$は左右の縦辺で平行移動により対応する（$\lvert\operatorname{Re}(\tau_1)\rvert = \frac{1}{2}$かつ$\tau_2 = \tau_1 \pm 1$）か、単位円弧上で$S$移動により対応する（$\lvert\tau_1\rvert = 1$かつ$\tau_2 = -1/\tau_1$）かの少なくとも一方が成り立つ（端点の対$\{\rho, \rho + 1\}$では両方が成立し、$i$は$S$の固定点なので異なる点対には現れない）。また$\mathrm{PSL}_2(\mathbb{Z})$における類$[\gamma]$は次の通りである。
>    - 端点対$\{\rho, \rho + 1\}$以外のとき：左右の縦辺では$[\gamma] = [T]$（$\tau_2 = \tau_1 + 1$）または$[T^{-1}]$（$\tau_2 = \tau_1 - 1$）、単位円弧上では$[\gamma] = [S]$。
>    - 端点対$\{\rho, \rho + 1\}$のとき：$\rho \mapsto \rho + 1$を与える類は$[T], [S], [TST]$であり、反対向きの$\rho + 1 \mapsto \rho$を与える類はその逆元の$3$類$[T^{-1}], [S], [(TST)^{-1}]$である。
>
>    とくに$\mathcal{F}^\circ$内の点$\tau_1$に対し$\gamma\tau_1 \in \mathcal{F}$ならば$\gamma \in \{\pm I\}$であり、$\tau_2 = \tau_1$となる。
> 3. **境界点の固定化部分群**
>    $\tau \in \mathcal{F}$に対する$\mathrm{PSL}_2(\mathbb{Z})$の固定化部分群$\overline{\Gamma}_\tau$は次の通りである。
>    - $\tau = i$のとき、$\overline{\Gamma}_i = \{[I], [S]\}$（位数$2$）。
>    - $\tau = \rho$のとき、$\overline{\Gamma}_\rho = \{[I], [ST], [(ST)^2]\}$（位数$3$）。
>    - $\tau = \rho + 1$のとき、$\overline{\Gamma}_{\rho+1} = \{[I], [TS], [(TS)^2]\}$（位数$3$）。
>    - それ以外のすべての$\tau \in \mathcal{F}$では$\overline{\Gamma}_\tau = \{[I]\}$（位数$1$）。
> 4. **生成定理**
>    モジュラー群全体は$S$と$T$によって生成される：$\mathrm{SL}_2(\mathbb{Z}) = \langle S, T\rangle$。

**証明.**

**(1)**
部分群$G = \langle S, T\rangle \subseteq \mathrm{SL}_2(\mathbb{Z})$と点$\tau \in \mathbb{H}$を固定する。任意の$g = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in G$に対し$\lvert c\tau + d\rvert^2 = (c\operatorname{Re}(\tau) + d)^2 + (c\operatorname{Im}(\tau))^2$となる。$\operatorname{Im}(\tau) > 0$ゆえ、任意の定数$R > 0$に対して$\lvert c\tau + d\rvert \le R$を満たす$(c, d) \in \mathbb{Z}^2 \setminus \{(0, 0)\}$は有限個しか存在しない（実際$\lvert c\rvert \le R/\operatorname{Im}(\tau)$となり、$c$ごとに$\lvert d + c\operatorname{Re}(\tau)\rvert \le R$となる$d$も有限個である）。

したがって集合$\{\lvert c\tau + d\rvert : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in G\}$には正の最小値が存在し、補題 45.3 (1)より$\operatorname{Im}(g\tau) = \operatorname{Im}(\tau)/\lvert c\tau + d\rvert^2$は最大値に達する。その最大値をとる元を$g_0 \in G$とおき、$\tau' := g_0\tau$とする。次に整数$n \in \mathbb{Z}$を$-\frac{1}{2} \le \operatorname{Re}(\tau') + n \le \frac{1}{2}$となるように選び（たとえば$\operatorname{Re}(\tau') + \frac{1}{2}$の小数部分等から存在し、$\operatorname{Re}(\tau') \in \mathbb{Z} + \frac{1}{2}$なら$2$通りから一方を選ぶ）、$g := T^n g_0 \in G$とおく。

すると$g\tau = \tau' + n$は$\lvert\operatorname{Re}(g\tau)\rvert \le \frac{1}{2}$かつ$\operatorname{Im}(g\tau) = \operatorname{Im}(\tau')$を満たす。もし$\lvert g\tau\rvert < 1$であったとすると、$Sg \in G$に対して補題 45.3 (1)より$\operatorname{Im}(Sg\tau) = \operatorname{Im}(g\tau)/\lvert g\tau\rvert^2 > \operatorname{Im}(g\tau) = \operatorname{Im}(\tau')$となって$\operatorname{Im}(\tau')$の最大性に反する。ゆえに$\lvert g\tau\rvert \ge 1$となり、$g\tau \in \mathcal{F}$を得る。

**(2) と (3)**
$\tau_1, \tau_2 \in \mathcal{F}$と$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$が$\gamma\tau_1 = \tau_2$を満たすとする。$\gamma$を$\gamma^{-1}$に、$\tau_1$と$\tau_2$を入れ替えても同値なので、$\operatorname{Im}(\tau_2) \ge \operatorname{Im}(\tau_1)$と仮定してよい（このとき求めた$\gamma$の逆行列を戻せば逆向きの場合も網羅される）。

$\operatorname{Im}(\tau_2) = \operatorname{Im}(\tau_1)/\lvert c\tau_1 + d\rvert^2 \ge \operatorname{Im}(\tau_1)$より$\lvert c\tau_1 + d\rvert \le 1$である。一方、$\tau_1 \in \mathcal{F}$ゆえ$\operatorname{Im}(\tau_1) \ge \frac{\sqrt{3}}{2}$であり、よって

$$
1 \ge \lvert c\tau_1 + d\rvert^2 \ge c^2 \bigl(\operatorname{Im}(\tau_1)\bigr)^2 \ge \frac{3}{4}c^2
$$

が成り立つ。$c \in \mathbb{Z}$ゆえ$c \in \{-1, 0, 1\}$に限られる。$\gamma$を$-\gamma$に取り替えても$\gamma\tau_1$と$[\gamma]$は変わらないため、$c \ge 0$すなわち$c = 0$または$c = 1$の場合を調べれば十分である。

- **場合A（$c = 0$）**
  $ad = 1$より$a = d = 1$（符号反転で$c = 0, a = d = 1$にとれる）、よって$\gamma = T^b$かつ$\tau_2 = \tau_1 + b$（$b \in \mathbb{Z}$）である。$\lvert\operatorname{Re}(\tau_1)\rvert \le \frac{1}{2}$と$\lvert\operatorname{Re}(\tau_1) + b\rvert \le \frac{1}{2}$が両立するのは$\lvert b\rvert \le 1$に限る。$b = 0$なら$\gamma = I$、$b = 1$なら$\operatorname{Re}(\tau_1) = -\frac{1}{2}$かつ$\tau_2 = \tau_1 + 1$、$b = -1$なら$\operatorname{Re}(\tau_1) = \frac{1}{2}$かつ$\tau_2 = \tau_1 - 1$となる。

- **場合B（$c = 1$）**
  $1 \ge \lvert\tau_1 + d\rvert^2 = (\operatorname{Re}(\tau_1) + d)^2 + (\operatorname{Im}(\tau_1))^2$を調べる。$\lvert\operatorname{Re}(\tau_1)\rvert \le \frac{1}{2}$と$\operatorname{Im}(\tau_1) \ge \frac{\sqrt{3}}{2}$より、$\lvert d\rvert \ge 2$では$\lvert\operatorname{Re}(\tau_1) + d\rvert \ge \frac{3}{2}$となって$\lvert\tau_1 + d\rvert^2 \ge \frac{9}{4} + \frac{3}{4} = 3 > 1$で不可能となる。よって$d \in \{-1, 0, 1\}$に限られる。

  - **$d = 0$のとき**
    $-bc = -b = 1$より$b = -1$、すなわち$\gamma = \begin{pmatrix} a & -1 \\ 1 & 0 \end{pmatrix} = T^a S$である。$\lvert\tau_1\rvert \le 1$と$\tau_1 \in \mathcal{F}$より$\lvert\tau_1\rvert = 1$かつ$\tau_2 = a - 1/\tau_1 = a - \overline{\tau_1}$となり、$\operatorname{Re}(\tau_2) = a - \operatorname{Re}(\tau_1) \in [-\frac{1}{2}, \frac{1}{2}]$から$a \in \{-1, 0, 1\}$に限られる。よって$a = 0$では$\gamma = S$・$\tau_2 = -1/\tau_1$（$\tau_1 = \tau_2$なら$i$）、$a = 1$では$\tau_1 = \tau_2 = \rho + 1$・$\gamma = TS$、$a = -1$では$\tau_1 = \tau_2 = \rho$・$\gamma = T^{-1}S = (ST)^2$である。

  - **$d = 1$のとき**
    $1 \ge \lvert\tau_1 + 1\rvert^2 = \lvert\tau_1\rvert^2 + 2\operatorname{Re}(\tau_1) + 1$は$\lvert\tau_1\rvert \ge 1$と$\operatorname{Re}(\tau_1) \ge -\frac{1}{2}$のもとで$\tau_1 = \rho$でのみ等号が成り立つ。$a - b = 1$ゆえ$\tau_2 = a - \frac{1}{\rho + 1} = a + \rho \in \mathcal{F}$となり、$a = 0$なら$\gamma = ST$（$\tau_2 = \rho$固定）、$a = 1$なら$\gamma = TST = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$かつ$[\gamma] = [S][(ST)^2]$（$\tau_2 = \rho + 1 = -1/\rho$）を得る。

  - **$d = -1$のとき**
    同様に$\lvert\tau_1 - 1\rvert^2 \le 1$から$\tau_1 = \rho + 1$に限られ、$-a - b = 1$より$\tau_2 = a - \frac{1}{\rho} = a + \rho + 1$となる。$\tau_2 \in \mathcal{F}$ゆえ$a \in \{0, -1\}$であり、$a = 0$なら$\gamma = \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix} = (TS)^2$で$\tau_2 = \rho + 1$（固定）、$a = -1$なら$\gamma = \begin{pmatrix} -1 & 0 \\ 1 & -1 \end{pmatrix}$で$\tau_2 = \rho = -1/(\rho + 1)$となる。

ここで得られた表を丁寧に突き合わせよう。$\tau_1 \in \mathcal{F}^\circ$（すなわち$\lvert\operatorname{Re}(\tau_1)\rvert < \frac{1}{2}$かつ$\lvert\tau_1\rvert > 1$）のとき、上の場合Aの$b \ne 0$も場合Bのすべての場合も起こらないため、$\gamma \in \{\pm I\}$かつ$\tau_2 = \tau_1$に限られる。また$\tau_1 = \tau_2 \in \mathcal{F}$の固定化元は、$[\gamma] \ne [I]$の場合、上の表から$\tau_1 = i$で$[S]$、$\tau_1 = \rho$で$[ST], [(ST)^2]$、$\tau_1 = \rho + 1$で$[TS], [(TS)^2]$のみであり、他の点では$[I]$のみである（これで(3)が完成する）。

一方$\tau_1 \ne \tau_2$のときは、上の場合A・Bの列挙（および$\gamma$を$\gamma^{-1}$に置き換えた逆向き）から、対応は左右の縦辺における平行移動$\tau_2 = \tau_1 \pm 1$（場合Aの$b = \pm 1$）か、単位円弧上における$S$移動$\tau_2 = -1/\tau_1$（場合B、$i$は固定点ゆえ除かれる）に限られ、端点の対$\{\rho, \rho + 1\}$では両方が成立する。現れる類$[\gamma]$も上の列挙をまとめれば、端点対以外では縦辺の$[T]$（$\tau_2 = \tau_1 + 1$）または$[T^{-1}]$（$\tau_2 = \tau_1 - 1$）と単位円弧上の$[S]$のみであり、端点対では$\rho \mapsto \rho + 1$に対して$[T]$（場合A, $b = 1$）・$[S]$（場合B, $d = 0, a = 0$）・$[TST]$（場合B, $d = 1, a = 1$）の$3$類、反対向きの$\rho + 1 \mapsto \rho$に対してその逆元の$3$類$[T^{-1}]$（場合A, $b = -1$）・$[S]$（場合B, $d = 0, a = 0$）・$[(TST)^{-1}]$（場合B, $d = -1, a = -1$の$\gamma = -(TST)^{-1}$）となる（これで(2)も示された）。

**(4)**
任意の$\gamma \in \mathrm{SL}_2(\mathbb{Z})$をとる。内点$\tau_0 := 2i \in \mathcal{F}^\circ$に対し、$\gamma\tau_0 \in \mathbb{H}$に(1)を適用するとある$g \in G = \langle S, T\rangle$が存在して$(g\gamma)\tau_0 = g(\gamma\tau_0) \in \mathcal{F}$となる。

すると$\tau_0 \in \mathcal{F}^\circ$と$g\gamma \in \mathrm{SL}_2(\mathbb{Z})$に対して(2)を適用でき、$g\gamma \in \{\pm I\}$を得る。補題 45.3 (3)より$-I = S^2 \in G$であるから、$g\gamma = \pm I \in G$より$\gamma = g^{-1}(\pm I) \in G$が成り立つ。$\blacksquare$

次に、<!--ch:lattice-theta-poincare-->[第46章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->の§46.1で基本領域$\mathcal{F}$の境界に沿って対数微分を周回積分するときに不可欠となる、境界の向き・端点の内角・辺の貼り合わせの向きを詳しく確かめよう。

単位上半円$y = \sqrt{1 - x^2}$（$-1 < x < 1$）の接線の傾きは$\frac{dy}{dx} = \frac{-x}{\sqrt{1 - x^2}}$である。したがって左右の端点では傾きがそれぞれ

$$
\begin{aligned}
\left.\frac{dy}{dx}\right|_{x = -1/2} &= +\frac{1}{\sqrt{3}} = \tan\frac{\pi}{6}, \\
\left.\frac{dy}{dx}\right|_{x = 1/2} &= -\frac{1}{\sqrt{3}} = \tan\!\left(-\frac{\pi}{6}\right)
\end{aligned}
$$

となる。垂直線$x = -\frac{1}{2}$の傾き角$\frac{\pi}{2}$と接線の傾き角$\frac{\pi}{6}$の差から、端点$\rho$における$\mathcal{F}$の内角は$\frac{\pi}{2} - \frac{\pi}{6} = \frac{\pi}{3}$であり、$\rho + 1$における内角も対称性から$\frac{\pi}{3}$である。

また$\mathcal{F}$の**正向き**（反時計回り、領域を左手に見る向き）の境界は、左縦辺（$x = -\frac{1}{2}$を上から下へ、$\infty \to \rho$）、底の左半弧（$\rho \to i$）、底の右半弧（$i \to \rho + 1$）、右縦辺（$x = \frac{1}{2}$を下から上へ、$\rho + 1 \to \infty$）の順に走る。この正向き境界に対する$T$と$S$の働きを調べよう。

1. **左右の縦辺と平行移動$T(\tau) = \tau + 1$**
   左縦辺を$\gamma_L(t) := -\frac{1}{2} + i t$（$t$は大きい値$Y$から$\frac{\sqrt{3}}{2}$へ減少する向き、下向き）とおくと、$T(\gamma_L(t)) = \frac{1}{2} + it$は右縦辺を**上から下へ**走るため、$\mathcal{F}$の正向き境界の右縦辺（下から上へ走る上向き）とは**ちょうど逆向き**になる。
2. **底円弧と反転$S(\tau) = -1/\tau$**
   底の左半弧を$\gamma_{\mathrm{arc}, L}(\theta) := e^{i\theta}$（$\theta$は$\frac{2\pi}{3}$から$\frac{\pi}{2}$へ減少、すなわち$\rho \to i$）とおくと、$S(e^{i\theta}) = -e^{-i\theta} = e^{i(\pi - \theta)}$では$\pi - \theta$が$\frac{\pi}{3}$から$\frac{\pi}{2}$へ増加し、右半弧を**$\rho + 1 \to i$**と走る。これは正向き境界の右半弧（$i \to \rho + 1$）と**ちょうど逆向き**である。

注意すべき点として、$T$も$S$も正則写像で微分が非零（$T'(\tau) = 1,\ S'(\tau) = \tau^{-2}$）ゆえ、複素平面全体の向きそのものは保つ。それでも境界の向きが逆転するのは、$T(\mathcal{F})$や$S(\mathcal{F})$が$\mathcal{F}$の**外側（隣り合うタイル）**に接しており、共有する辺において両側の領域の正向き境界が逆方向を向くためである<!--mn:mn-45-6-->。

::: margin mn-45-6 | 辺の向きの逆転と次章の偏角計算 | 両側の領域の正向き境界が逆方向を向く
次の章で基本領域の正向き境界に沿って$\frac{f'(\tau)}{f(\tau)}\,d\tau$を周回積分すると、$f(\tau + 1) = f(\tau)$によって左縦辺と右縦辺の積分が符号反転して打ち消し合い、また$f(-1/\tau) = \tau^k f(\tau)$によって底円弧の左半弧と右半弧が、変換の因子$k$に由来する$\frac{k}{12}$だけを残して相殺します。このとき境界上の零点を避ける小円弧迂回は、通常の点対では左右の半円（合計$\pi + \pi = 2\pi$の$1$周分）が組になるのに対し、$\tau = i$では円弧上の内角$\pi$ゆえ半周（重み$\frac{1}{2}$）、$\rho$と$\rho + 1$では内角$\frac{\pi}{3}$が$2$つ合わさった$\frac{2\pi}{3}$ゆえ重み$\frac{1}{3}$になります。
:::

<a id="fig-45-01"></a>
::: figure fig-45-01 静止図 45.1：基本領域の辺はどこと重なるか（未実装）
基本領域$\mathcal{F} = \{\lvert x\rvert \le \frac{1}{2},\ \lvert\tau\rvert \ge 1\}$の正向き境界において、$T\colon \tau \mapsto \tau + 1$が左縦辺を右縦辺の逆向きへ、$S\colon \tau \mapsto -1/\tau$が底の左半弧を右半弧の逆向きへそれぞれ重ねる対応と、端点$\rho, \rho + 1$および$i$の位置関係を視覚的に確認する。
:::

---

<a id="sec-45-4"></a>
## §45.4 変換則と尖点形式

::: prereq
### べき級数の正則性と一致の定理 | <!--ref:complex-powers#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->・<!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->
べき級数の収束円板内での正則性、および領域上での一致の定理。

### 円環領域のローラン展開と除去可能特異点定理 | <!--ref:residues#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-laurent-series-and-residues.md#thm-8-1)<!--/ref-->・<!--ref:residues#thm-8-2|§{n}.2 定理 {n}.2-->[§8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->
穿孔開円板$D^*(0, 1)$上のローラン展開、および有界性による除去可能特異点の正則補完。

### 素体$\mathbb{F}_2$と格子テータ級数の反転公式 | <!--ref:polynomial-rings#lem-26-1|第{n}章 §{n}.2 補題 {n}.1-->[第26章 §26.2 補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref-->・<!--ref:modular-forms-theta#thm-45-2|§{n}.2 定理 {n}.2-->[§45.2 定理 45.2](#thm-45-2)<!--/ref-->
$2$元体$\mathbb{F}_2 = \mathbb{Z}/2\mathbb{Z}$の演算構造、および格子テータ級数の反転公式。

### $\mathrm{SL}_2(\mathbb{Z})$のコサイクル関係と$S, T$による生成 | <!--ref:modular-forms-theta#lem-45-3|§{n}.3 補題 {n}.3-->[§45.3 補題 45.3](#lem-45-3)<!--/ref-->・<!--ref:modular-forms-theta#thm-45-4|定理 {n}.4-->[定理 45.4](#thm-45-4)<!--/ref-->
保型因子のコサイクル関係$j(\gamma_1\gamma_2, \tau) = j(\gamma_1, \gamma_2\tau)j(\gamma_2, \tau)$と$\mathrm{SL}_2(\mathbb{Z}) = \langle S, T\rangle$。
:::

定理 45.3 で見た$E_8$格子のテータ級数$\theta_{E_8}(\tau)$は、$\mathbb{H}$上で正則であり、$\theta_{E_8}(\tau + 1) = \theta_{E_8}(\tau)$と$\theta_{E_8}(-1/\tau) = \tau^4 \theta_{E_8}(\tau)$を満たし、さらに$\operatorname{Im}(\tau) \to +\infty$で有限値$1$に近づく。この$3$つの性質を抽象したものが、古典的な（全モジュラー群$\mathrm{SL}_2(\mathbb{Z})$に対する）モジュラー形式である。

まず「すべての$\gamma \in \mathrm{SL}_2(\mathbb{Z})$に対する変換則」が$S, T$の$2$つだけで保証されることと、「無限遠点$\operatorname{Im}(\tau) \to +\infty$で正則である」という条件を局所座標$u := e(\tau)$のべき級数展開で厳密に定式化しよう。

<a id="lem-45-4"></a>
> **補題 45.4（重さ$k$のスラッシュ作用素と無限遠点での正則性）**
> $k \in \mathbb{Z}$を整数とし、$f\colon \mathbb{H} \to \mathbb{C}$を$\mathbb{H}$上の正則関数とする。各$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対して、**重さ$k$のスラッシュ作用素**（slash operator）を
>
> $$
> (f \mid_k \gamma)(\tau) := (c\tau + d)^{-k} f(\gamma\tau) \qquad (\tau \in \mathbb{H})
> $$
>
> と定める。このとき次が成り立つ。
>
> 1. **右群作用と生成元への帰着**
>    すべての$\gamma_1, \gamma_2 \in \mathrm{SL}_2(\mathbb{Z})$で$f \mid_k (\gamma_1\gamma_2) = (f \mid_k \gamma_1) \mid_k \gamma_2$および$f \mid_k I = f$が成り立つ。したがって、すべての$\gamma \in \mathrm{SL}_2(\mathbb{Z})$で$f \mid_k \gamma = f$（すなわち$f(\gamma\tau) = (c\tau + d)^k f(\tau)$）となることと、$2$つの等式$f(\tau + 1) = f(\tau)$および$f(-1/\tau) = \tau^k f(\tau)$（$\forall \tau \in \mathbb{H}$）が成り立つことは同値である。また$k$が奇数で$f \mid_k (-I) = f$ならば$f \equiv 0$である。
> 2. **フーリエ展開と無限遠点での正則性の同値条件**
>    $f(\tau + 1) = f(\tau)$がすべての$\tau \in \mathbb{H}$で成り立つと仮定する。このとき写像$\tau \mapsto u := e(\tau) = e^{2\pi i\tau}$は$\mathbb{H}$から穿孔開単位円板$D^*(0, 1) := \{u \in \mathbb{C} : 0 < \lvert u\rvert < 1\}$への全射を与え（とくに任意の$Y > 0$に対し$\{\tau \in \mathbb{H} : \operatorname{Im}(\tau) > Y\}$を$D^*(0, e^{-2\pi Y})$に写す）、$\widetilde{f}\bigl(e(\tau)\bigr) := f(\tau)$は$D^*(0, 1)$上の良定義な正則関数を定めてローラン展開
>
>    $$
>    \begin{aligned}
>    \widetilde{f}(u) &= \sum_{n=-\infty}^\infty a_n u^n \qquad \bigl(u \in D^*(0, 1)\bigr), \\
>    f(\tau) &= \sum_{n=-\infty}^\infty a_n e(n\tau) \qquad (\tau \in \mathbb{H})
>    \end{aligned}
>    $$
>
>    を持つ。さらに次の$3$条件は互いに同値である。
>    - (a) $\widetilde{f}$の孤立特異点$u = 0$は除去可能であり（すなわちすべての$n < 0$で$a_n = 0$）、開単位円板$D(0, 1) = \{\lvert u\rvert < 1\}$上の正則べき級数$\widetilde{f}(u) = \sum_{n=0}^\infty a_n u^n$へ延長される。
>    - (b) ある$Y > 0$と$M > 0$が存在して、$\operatorname{Im}(\tau) > Y$なるすべての$\tau \in \mathbb{H}$で$\lvert f(\tau)\rvert \le M$が成り立つ。
>    - (c) $\lim_{\operatorname{Im}(\tau) \to +\infty} f(\tau)$が有限複素数として存在する（このとき極限値は$a_0$に一致する）。

**証明.**

**(1)**
補題 45.3 (2)のコサイクル関係$j(\gamma_1\gamma_2, \tau) = j(\gamma_1, \gamma_2\tau)j(\gamma_2, \tau)$および$(\gamma_1\gamma_2)\tau = \gamma_1(\gamma_2\tau)$を用いると、

$$
\begin{aligned}
\bigl(f \mid_k (\gamma_1\gamma_2)\bigr)(\tau)
&= j(\gamma_1\gamma_2, \tau)^{-k} f\bigl((\gamma_1\gamma_2)\tau\bigr) \\
&= j(\gamma_2, \tau)^{-k} j(\gamma_1, \gamma_2\tau)^{-k} f\bigl(\gamma_1(\gamma_2\tau)\bigr) \\
&= j(\gamma_2, \tau)^{-k} (f \mid_k \gamma_1)(\gamma_2\tau) = \bigl((f \mid_k \gamma_1) \mid_k \gamma_2\bigr)(\tau)
\end{aligned}
$$

が成り立つ。定理 45.4 (4)より$\mathrm{SL}_2(\mathbb{Z}) = \langle S, T\rangle$であるから、$f \mid_k T = f$（$f(\tau + 1) = f(\tau)$）と$f \mid_k S = f$（$f(-1/\tau) = \tau^k f(\tau)$）が成り立てば、$f \mid_k S^{-1} = (f \mid_k S) \mid_k S^{-1} = f \mid_k I = f$および$f \mid_k T^{-1} = f$と帰納法によりすべての$\gamma \in \mathrm{SL}_2(\mathbb{Z})$で$f \mid_k \gamma = f$を得る。逆は$\gamma = T, S$の代入である。

さらに$k$が奇数なら$\gamma = -I$で$f(\tau) = (f \mid_k (-I))(\tau) = (-1)^{-k} f(\tau) = -f(\tau)$となり$f \equiv 0$である。

**(2)**
$\tau = x + iy \in \mathbb{H}$に対し$\lvert e(\tau)\rvert = e^{-2\pi y} \in (0, 1)$であり、逆に任意の$u = r e^{i\theta} \in D^*(0, 1)$（$0 < r < 1,\ \theta \in \mathbb{R}$）に対して$\tau = \frac{\theta}{2\pi} + i\frac{-\log r}{2\pi} \in \mathbb{H}$をとれば$e(\tau) = u$となるため、写像$e\colon \mathbb{H} \to D^*(0, 1)$は全射である（$y > Y \iff 0 < \lvert u\rvert < e^{-2\pi Y}$も同様）。また<!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->(3)より$e(\tau_1) = e(\tau_2) \iff 2\pi i(\tau_1 - \tau_2) \in 2\pi i\mathbb{Z} \iff \tau_1 - \tau_2 \in \mathbb{Z}$であるから、$f(\tau + 1) = f(\tau)$により$\widetilde{f}(u) := f(\tau)$（$u = e(\tau)$）は代表元$\tau$の選び方に依らず良定義になる。

各$u_0 \in D^*(0, 1)$のスリット平面$\mathbb{C} \setminus L_\alpha$（$-u_0 \in L_\alpha$を避ける半直線、<!--ref:complex-powers#thm-5-4|第{n}章 定理 {n}.4-->[第5章 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref-->）内の小円板$D(u_0, \delta) \subset D^*(0, 1)$上では、正則な対数の枝$\ell(u)$を用いて$\tau(u) := \frac{1}{2\pi i}\ell(u) \in \mathbb{H}$が正則かつ$e(\tau(u)) = u$を満たすため、$\widetilde{f}(u) = f(\tau(u))$は$D^*(0, 1)$全体で正則である。よって<!--ref:residues#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-laurent-series-and-residues.md#thm-8-1)<!--/ref-->から$D^*(0, 1)$上のローラン展開$\widetilde{f}(u) = \sum_{n=-\infty}^\infty a_n u^n$（$f(\tau) = \sum_{n=-\infty}^\infty a_n e(n\tau)$）が一意に得られる。

最後に$3$条件の同値性を確かめる。$\widetilde{f}$に対し、$\operatorname{Im}(\tau) > Y$の像は穿孔開円板$D^*(0, e^{-2\pi Y})$そのものである。したがって(b)は「$u = 0$の穿孔近傍で$\widetilde{f}$が有界である」と言い換えられ、リーマンの除去可能特異点定理（<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->(1)）より(a)と(b)は同値であり、さらに$\lim_{u \to 0}\widetilde{f}(u) = \lim_{\operatorname{Im}(\tau)\to +\infty} f(\tau)$の存在（すなわち(c)）とも同値（極限値は$a_0$）となる。$\blacksquare$

本書全体では、指標の法や有限体位数$q$との衝突を避けるため、記号$q$を使わずフーリエ展開の標準変数として$u = e(\tau)$と展開項$e(n\tau)$を用いる<!--mn:mn-45-7-->。ここで古典的なモジュラー形式と**尖点形式**（カスプ形式）を定義しよう。

::: margin mn-45-7 | フーリエ展開の変数$u = e(\tau)$と重さの記号 | フーリエ展開の標準変数として
保型形式の専門書では通常$q = e^{2\pi i\tau}$として「$q$展開」と書きますが、本書ではディリクレ指標の法$q$や$q_0 = 18480q'$と混ぜないために$u = e(\tau)$と$e(n\tau)$に統一しています。また重さ$k$の定義にも流儀があり、本書の$(c\tau + d)^k$を用いる流儀（`[ZagMF]`）はミルンの講義録`[MilneMF]`で「重さ$k/2$」と呼ばれる流儀と数値が$2$倍異なります。
:::

<a id="def-45-8"></a>
> **定義 45.8（重さ$k$のモジュラー形式と尖点形式）**
> 整数$k \in \mathbb{Z}$に対して、$\mathbb{H}$上の正則関数$f\colon \mathbb{H} \to \mathbb{C}$が次の$2$条件を満たすとき、$f$を（$\mathrm{SL}_2(\mathbb{Z})$に関する）**重さ$k$のモジュラー形式**（modular form of weight $k$）という。
>
> 1. **保型変換則**
>    すべての$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$とすべての$\tau \in \mathbb{H}$に対して、$f(\gamma\tau) = (c\tau + d)^k f(\tau)$（補題 45.4 (1)より$f(\tau + 1) = f(\tau)$かつ$f(-1/\tau) = \tau^k f(\tau)$と同値）が成り立つ。
> 2. **無限遠点での正則性**
>    補題 45.4 (2)の同値条件(a)–(c)（ある$Y > 0$で$\operatorname{Im}(\tau) > Y$上$f$が有界、すなわち展開$f(\tau) = \sum_{n=0}^\infty a_n e(n\tau)$）が成り立つ。
>
> 重さ$k$のモジュラー形式全体のなす$\mathbb{C}$ベクトル空間を$M_k(\mathrm{SL}_2(\mathbb{Z}))$（略記$M_k$）と記す。さらに無限遠点で消える（すなわち$a_0 = \lim_{\operatorname{Im}(\tau) \to +\infty} f(\tau) = 0$を満たす）モジュラー形式を**尖点形式**（カスプ形式、cusp form）といい、その全体がなす部分空間を$S_k(\mathrm{SL}_2(\mathbb{Z}))$（略記$S_k$）と記す。

定義 45.8 の「重さ$k$」は**ドン・ザギエ**（Don Zagier）の講義録[`[ZagMF]`](../references/bibliography.md#bib-zagmf)の規約と同じであり、$\begin{pmatrix} a & b \\ c & d \end{pmatrix}$に対する保型因子$(c\tau + d)^k$の指数$k$が重さである（一方で[`[MilneMF]`](../references/bibliography.md#bib-milnemf)では$(c\tau + d)^{2k}$を重さ$k$と呼ぶため、本書の重さ$k$は[`[MilneMF]`](../references/bibliography.md#bib-milnemf)の重さ$k/2$にあたる）。

定義から直ちに次の代数構造が読み取れる。

- **定数関数と奇数重さ**
  任意の定数関数は$M_0(\mathrm{SL}_2(\mathbb{Z}))$に属する（$M_0 = \mathbb{C}$かつ$S_0 = \{0\}$になることは次章の有限次元性で示す）。また補題 45.4 (1)より、奇数$k$に対しては$M_k(\mathrm{SL}_2(\mathbb{Z})) = S_k(\mathrm{SL}_2(\mathbb{Z})) = \{0\}$である。
- **積と次数付き構造**
  $f \in M_k,\ g \in M_\ell$に対し、コサイクルの指数が足し算になるため$(fg)(\gamma\tau) = (c\tau + d)^{k+\ell}(fg)(\tau)$であり、展開係数の乗法から$fg \in M_{k+\ell}$が成り立つ。さらに$f \in M_k,\ g \in S_\ell$ならば定数項が$a_0(f) \cdot 0 = 0$となるため$fg \in S_{k+\ell}$である。

いよいよ本節の主定理として、偶ユニモジュラー格子の階数が必ず$8$の倍数になり、そのテータ級数が重さ$r/2$のモジュラー形式を生むことを完全証明しよう（[`[ZagMF]`](../references/bibliography.md#bib-zagmf) Proposition 12 とそれに続く階数$8$の例に対応する結果であるが、標準的な証明の本質を1歩も省かず自力で組み上げる）。

<a id="thm-45-5"></a>
> **定理 45.5（偶ユニモジュラー格子の階数制約$8 \mid r$と$\theta_L \in M_{r/2}(\mathrm{SL}_2(\mathbb{Z}))$）**
> $(L, B)$を階数$r \in \mathbb{N}$の偶ユニモジュラー格子（偶格子かつ$\operatorname{vol}(L) = 1$、補題 45.2 (1)より偶かつ自己双対と同値）とする。このとき次が成り立つ。
>
> 1. **階数の偶奇性と$8$による整除**
>    階数$r$は$8$の倍数である（$8 \mid r$）。
> 2. **テータ級数のモジュラー性**
>    重さ$k := \frac{r}{2} \in 4\mathbb{N}$とおくと、$\theta_L \in M_{r/2}(\mathrm{SL}_2(\mathbb{Z}))$が成り立つ。とくに$E_8$格子に対して$\theta_{E_8} \in M_4(\mathrm{SL}_2(\mathbb{Z}))$である。さらに同じ階数$r$をもつ$2$つの偶ユニモジュラー格子$L_1, L_2$の差$\theta_{L_1} - \theta_{L_2}$は尖点形式空間$S_{r/2}(\mathrm{SL}_2(\mathbb{Z}))$に属する。

**証明.**

**(1) ステップ1（標数$2$の交代形式による$2 \mid r$の証明）.**
$L$の$\mathbb{Z}$基底$(b_1, \dots, b_r)$をとると、グラム行列$G = (B(b_j, b_k))$は$G \in \mathrm{M}_r(\mathbb{Z})$、$\det G = \operatorname{vol}(L)^2 = 1$、かつ偶格子ゆえ対角成分は$G_{jj} = 2Q(b_j) \in 2\mathbb{Z}$である。各成分を$2$元体$\mathbb{F}_2 = \mathbb{Z}/2\mathbb{Z}$（<!--ref:polynomial-rings#lem-26-1|第{n}章 補題 {n}.1-->[第26章 補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref-->）へ写した行列を$\overline{G} \in \mathrm{M}_r(\mathbb{F}_2)$とおくと、$\det\overline{G} = \overline{\det G} = 1_{\mathbb{F}_2} \ne 0_{\mathbb{F}_2}$であり、対称性$\overline{G}^{\mathsf{T}} = \overline{G}$かつ対角成分がすべて$0_{\mathbb{F}_2}$となる。

そこで$r$次元$\mathbb{F}_2$ベクトル空間$W := \mathbb{F}_2^r$上の双線形形式$\beta(x, y) := x^{\mathsf{T}}\overline{G}y$を考える。任意の$x = (x_1, \dots, x_r)^{\mathsf{T}} \in W$に対して、$\mathbb{F}_2$では$x_j + x_j = 0$および$G_{jk} = G_{kj}$ゆえ、

$$
\beta(x, x) = \sum_{j=1}^r \overline{G}_{jj} x_j^2 + \sum_{1 \le j < k \le r} 2\overline{G}_{jk} x_j x_k = 0_{\mathbb{F}_2}
$$

（すなわち$\beta$は交代形式）が成り立つ。さらに$\det\overline{G} = 1_{\mathbb{F}_2}$より$\overline{G}$は正則であるから、定義される交代双線形形式は非退化（すべての$y \in W$で$\beta(x, y) = 0 \implies x = 0$）である<!--mn:mn-45-8-->。

::: margin mn-45-8 | なぜ実数上の反対称行列の論法は使えないか | 定義される交代双線形形式は非退化
実数上の反対称行列$A^{\mathsf{T}} = -A$なら$\det A = \det(A^{\mathsf{T}}) = (-1)^r\det A$から奇数次元の行列式が$0$と言えますが、標数$2$の体$\mathbb{F}_2$では$-1 = +1$であるため$(-1)^r = 1$となり、行列式の符号だけでは偶数次元を導けません。その代わりに$2$次元部分空間$P = \mathbb{F}_2 u \oplus \mathbb{F}_2 v$と直交補空間$P^\perp$へ分解する幾何学的な帰納法を使います。
:::

非退化な交代形式$\beta$をもつ有限次元$\mathbb{F}_2$ベクトル空間$W$の次元が偶数であることを次元についての帰納法で示そう。$\dim W = 0$なら偶数である。$\dim W \ge 1$とすれば$0$でない元$u \in W \setminus \{0\}$をとれ、非退化性から$\beta(u, v) = 1_{\mathbb{F}_2}$となる$v \in W$が存在する。$\beta(u, u) = 0$より$u$と$v$は一次独立であり、$2$次元部分空間$P := \mathbb{F}_2 u \oplus \mathbb{F}_2 v$上での$\beta$の行列は$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$（行列式$1_{\mathbb{F}_2}$）である。

その直交補空間$P^\perp := \{w \in W : \beta(u, w) = \beta(v, w) = 0\}$をとると、任意の$w \in W$は

$$
w = \bigl(\beta(w, v)u + \beta(u, w)v\bigr) + w' \qquad (w' \in P^\perp)
$$

と一意に分解されて$W = P \oplus P^\perp$が成り立ち、しかも$P^\perp$への$\beta$の制限も非退化交代形式である。実際、$z \in P^\perp$がすべての$w' \in P^\perp$と直交すればすべての$w \in W$とも直交するため$z = 0$となる。$\dim P^\perp = \dim W - 2$ゆえ帰納法の仮定から$\dim P^\perp$は偶数であり、$r = \dim W = 2 + \dim P^\perp$も偶数となる。

**ステップ2（$F(\tau) = -1/(\tau + 1)$の$3$回反復による$8 \mid r$の証明）.**
ステップ1より$k := \frac{r}{2} \in \mathbb{N}$である。定理 45.2 の主値枝のもとで、$-i\tau$が$\tau \in \mathbb{H}$で右半平面に属することから$(-i\tau)^k = (-i)^k \tau^k$（$k$が整数なので通常の整数乗）と書ける。また補題 45.2 より$L = L^\vee$および偶格子性から、すべての$\tau \in \mathbb{H}$で

$$
\begin{aligned}
\theta_L(\tau + 1) &= \theta_L(\tau), \\
\theta_L\!\left(-\frac{1}{\tau}\right) &= (-i)^k \tau^k \theta_L(\tau)
\end{aligned}
$$

が成り立つ。

ここで写像$F(\tau) := (ST)(\tau) = -\frac{1}{\tau + 1}$（$\tau \in \mathbb{H}$）を考える（補題 45.3 (1)より$F(\mathbb{H}) \subseteq \mathbb{H}$）。任意の$\tau \in \mathbb{H}$に対し上の$2$式を順に用いると、

$$
\theta_L\bigl(F(\tau)\bigr) = \theta_L\!\left(-\frac{1}{\tau + 1}\right) = (-i)^k (\tau + 1)^k \theta_L(\tau + 1) = (-i)^k (\tau + 1)^k \theta_L(\tau)
$$

が成り立つ。さらに$F$の反復を直接計算すると、$F(\tau) + 1 = \frac{\tau}{\tau + 1}$より

$$
\begin{aligned}
F^2(\tau) &= -\frac{1}{F(\tau) + 1} = -\frac{\tau + 1}{\tau}, \\
F^2(\tau) + 1 &= -\frac{1}{\tau}, \\
F^3(\tau) &= -\frac{1}{F^2(\tau) + 1} = \tau
\end{aligned}
$$

（補題 45.3 (3)の$(ST)^3 = -I$の再確認）であり、$3$つの因子の積は

$$
(\tau + 1)\bigl(F(\tau) + 1\bigr)\bigl(F^2(\tau) + 1\bigr) = (\tau + 1)\cdot \frac{\tau}{\tau + 1} \cdot \left(-\frac{1}{\tau}\right) = -1
$$

に等しい。上の変換則を$F(\tau)$および$F^2(\tau)$にも繰り返して代入すると、すべての$\tau \in \mathbb{H}$に対して

$$
\begin{aligned}
\theta_L(\tau)
&= \theta_L\bigl(F^3(\tau)\bigr) \\
&= (-i)^k \bigl(F^2(\tau) + 1\bigr)^k \theta_L\bigl(F^2(\tau)\bigr) \\
&= (-i)^{3k} \Bigl((\tau + 1)\bigl(F(\tau) + 1\bigr)\bigl(F^2(\tau) + 1\bigr)\Bigr)^k \theta_L(\tau) \\
&= (-i)^{3k} (-1)^k \theta_L(\tau) = (-i)^k \theta_L(\tau)
\end{aligned}
$$

が得られる（実際$(-i)^3(-1) = i(-1) = -i$ゆえ$(-i)^{3k}(-1)^k = (-i)^k$である）。

ここで$F$の固定点$\tau = \rho$では$\theta_L(\rho) = 0$となる場合があるため（たとえば$E_8$では<!--ex:modular-forms-theta#exr-45-4|問題 {n}.4-->[問題 45.4](../exercises/ex45.md#exr-45-4)<!--/ex-->で$\theta_{E_8}(\rho) = 0$を示す）、固定点では割らず、代わりに純虚数$\tau = i \in \mathbb{H}$を代入する。$\tau = i$では$e(i Q(v)) = e^{-2\pi Q(v)} > 0$ゆえ$\theta_L(i) = 1 + \sum_{v \in L \setminus \{0\}} e^{-2\pi Q(v)} > 1 > 0$であるから、$\theta_L(i) = (-i)^k \theta_L(i)$の両辺を$\theta_L(i)$で割れて

$$
(-i)^k = 1
$$

を得る。$-i = e^{-i\pi/2}$は位数$4$の$1$の冪根であるから$4 \mid k$、すなわち$8 \mid r$が証明された。

**(2)**
$k = \frac{r}{2}$は$4$の倍数かつ$(-i)^k = 1$であるから、命題 45.3 (1)より$\theta_L$は$\mathbb{H}$上正則、補題 45.2 (2)より$\theta_L(\tau + 1) = \theta_L(\tau)$かつ無限遠で$\lim_{\operatorname{Im}(\tau)\to +\infty}\theta_L(\tau) = 1$であり、さらに定理 45.2 より$\theta_L(-1/\tau) = (-i)^k \tau^k \theta_L(\tau) = \tau^k \theta_L(\tau)$を満たす。したがって補題 45.4 と定義 45.8 により$\theta_L \in M_{r/2}(\mathrm{SL}_2(\mathbb{Z}))$である。

とくに定理 45.3 より$E_8$は階数$8$の偶ユニモジュラー格子ゆえ$\theta_{E_8} \in M_4(\mathrm{SL}_2(\mathbb{Z}))$となる。また同じ階数$r$の$2$つの偶ユニモジュラー格子$L_1, L_2$ではどちらも$\theta_{L_j}$の定数項が$a_0 = 1$ゆえ、差$\theta_{L_1} - \theta_{L_2} \in M_{r/2}$の定数項は$1 - 1 = 0$となり、尖点形式空間$S_{r/2}(\mathrm{SL}_2(\mathbb{Z}))$に属する。$\blacksquare$

定理 45.5 によって、冒頭に掲げた問いの答えまであと一歩のところへ辿り着いた。$8$次元の$E_8$格子のテータ級数$\theta_{E_8}$は重さ$4$のモジュラー形式空間$M_4(\mathrm{SL}_2(\mathbb{Z}))$の元である。続く<!--ch:lattice-theta-poincare-->[第46章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->では、基本領域$\mathcal{F}$の境界（<!--ref:modular-forms-theta#fig-45-01|静止図 {n}.1-->[静止図 45.1](#fig-45-01)<!--/ref-->）に沿う対数微分の積分から$\dim M_4(\mathrm{SL}_2(\mathbb{Z})) = 1$を証明し、$\theta_{E_8}$を重さ$4$のアイゼンシュタイン級数$E_4$と同一視することで、すべての正整数$n$に対するベクトル本数$r_{E_8}(n) = 240\sigma_3(n)$を一挙に決定する。

そして<!--ch:hermitian-lattices-->[第47章](../outline.md#ch-hermitian-lattices)<!--/ch-->〜<!--ch:algebraic-automorphic-forms-->[第48章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->では、この古典的なモジュラー形式と対をなす総定値ユニタリ群上の代数的保型形式の舞台へ進み、第VIII部（<!--ch:seesaw-theta-chains-->[第51章](../outline.md#ch-seesaw-theta-chains)<!--/ch-->〜<!--ch:main-inequality-->[第56章](../outline.md#ch-main-inequality)<!--/ch-->）の連鎖テータリフトへと繋ぐ。

---

<a id="sec-45-5"></a>
## §45.5 演習問題

---

<a id="col-45-01"></a>
::: info 章末余白コラム：格子点とテータ関数
#### 1. ヤコビのテータ級数とリーマンの$1$次元反転から高次元格子へ

$1$変数のテータ関数は、1829年に**カール・グスタフ・ヤコブ・ヤコビ**（Carl Gustav Jacob Jacobi）が大著 *Fundamenta nova theoriae functionum ellipticarum* [`[Jac1829]`](../references/bibliography.md#bib-jac1829) で楕円関数の理論を組み立てる中で体系的に研究された。ヤコビはすでにテータ級数の冪乗を用いて$2$平方和や$4$平方和の表し方の個数を論じており、テータ級数が格子点の個数を数える母関数として働く原型がそこに現れていた。

その$30$年後、1859年のリーマン原論文[`[Rie1859]`](../references/bibliography.md#bib-rie1859)は、このヤコビの$1$次元テータ級数$\theta(t)$の変換公式$\theta(1/t) = \sqrt{t}\,\theta(t)$にメリン変換を施し、ゼータ関数$\zeta(s)$の関数等式$\xi(s) = \xi(1 - s)$を導いた。本章で証明した定理 45.1〜45.5 は、ヤコビやリーマンが$1$変数で行った計算をそのまま写したものではなく、シュワルツ空間$\mathcal{S}(\mathbb{R}^r)$、双対格子$L^\vee$、および保型形式の枠組み（[`[ZagMF]`](../references/bibliography.md#bib-zagmf)の体系化に沿う）を用いた現代的な再構成である。

#### 2. 多変数ポアソン和とヴェイユの1964年論文が見通した対称性

偶自己双対格子のテータ級数が$\mathrm{SL}_2(\mathbb{Z})$のモジュラー変換則を満たす背後には、実は「ガウス関数への多変数ポアソン和の繰り返し適用」という計算技法を超えた統一的な対称性がある。1964年の論文[`[Weil1964]`](../references/bibliography.md#bib-weil1964)で**アンドレ・ヴェイユ**（André Weil）は、局所コンパクトアーベル群（実数体や$p$進数体上のベクトル空間など）の上でポアソン和公式が与える線形汎関数（ディラックの櫛$\sum_{v\in L}\delta_v$）と、フーリエ変換・二次指標（二次形式の指数関数）の掛け算・線形変換（スケーリング）が生成するユニタリ作用素の群（メタプレクティック群、および今日メタプレクティック表現またはヴェイユ表現と呼ばれるその作用）を定式化した。

ヴェイユの定式化では、$1$次元の反転も高次元格子$L \mapsto L^\vee$の変換も、さらにこの先に登場する直交群とシンプレクティック群・ユニタリ群を結ぶ対応も、すべて同じ表現の異なる側面として整理される（アデール言語での対応は<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.4 で概観する）。本章で見た$E_8$格子と$\mathrm{SL}_2(\mathbb{Z})$の対称性は、第VIII部（<!--ch:seesaw-theta-chains-->[第51章](../outline.md#ch-seesaw-theta-chains)<!--/ch-->〜<!--ch:main-inequality-->[第56章](../outline.md#ch-main-inequality)<!--/ch-->）の連鎖テータリフトへと至る長い架け橋の最初の$1$歩である。
:::
