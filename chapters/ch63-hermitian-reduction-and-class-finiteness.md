# 第<!--chnum:hermitian-class-finiteness-->63<!--/chnum-->章 正定値格子の簡約とエルミート格子の類数有限性——自己同型群と合同レベル

<a id="sec-63-1"></a>
## §63.1 正定値整対称行列のエルミート＝ミンコフスキー簡約と有限性

::: prereq
### 滑らかな階段関数と有界台の窓 | <!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->
左では$0$、右では$1$となる滑らかな階段関数$S_0 \in C^\infty(\mathbb{R})$から、台が有界な窓を作る方法。

### トレース行列の可逆性と整数行列の基本変形 | <!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->
トレース対の非退化性・$d_E \ne 0$、および$\mathrm{GL}_r(\mathbb{Z})$の行基本変形（互除法による基底延長）。

### 球内格子点の有限性とシュワルツ関数の線形変数変換 | <!--ref:lattice-poisson-theta#prop-58-1|第{n}章 命題 {n}.1-->[第58章 命題 58.1](./ch58-lattice-poisson-and-theta-series.md#prop-58-1)<!--/ref-->・<!--ref:lattice-poisson-theta#def-58-3|定義 {n}.3-->[定義 58.3](./ch58-lattice-poisson-and-theta-series.md#def-58-3)<!--/ref-->・<!--ref:lattice-poisson-theta#lem-58-1|補題 {n}.1-->[補題 58.1](./ch58-lattice-poisson-and-theta-series.md#lem-58-1)<!--/ref-->
球内格子点の有限性、多変数シュワルツ空間$\mathcal{S}(\mathbb{R}^r)$、および$\mathcal{S}(\mathbb{R}^r)$の線形変数変換公式。

### 格子の$\mathbb{Z}$-自由性と属の共通整性・行列式不変性 | <!--ref:hermitian-lattices#thm-62-1|第{n}章 §{n}.1 定理 {n}.1-->[第62章 §62.1 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref-->・<!--ref:hermitian-lattices#def-62-4|§{n}.2 定義 {n}.4-->[§62.2 定義 62.4](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref-->・<!--ref:hermitian-lattices#thm-62-2|§{n}.3 定理 {n}.2-->[§62.3 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref-->
$L \in \operatorname{Gen}(L_0)$に対する共通定数$c_0$での$G \in M_r(\mathbb{Z})$、$\det G = \det G_0$、および合同関係からの$H_t$一致。
:::

### 正定値整対称行列の簡約による類数有限性

<!--ref:hermitian-lattices#thm-62-1|第{n}章 §{n}.1 定理 {n}.1-->[第62章 §62.1 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref--> (2)と<!--ref:hermitian-lattices#thm-62-2|第{n}章 §{n}.3 定理 {n}.2-->[第62章 §62.3 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (2)により、属$\operatorname{Gen}(L_0)$のどの格子$L$も固定された階数$r$と行列式$D_0 := \det G_0 \in \mathbb{N}$の正定値整対称行列$G \in M_r(\mathbb{Z})$を与える。まずこのような整対称行列の$\mathrm{GL}_r(\mathbb{Z})$-合同類が有限個に限られることを示そう。

<a id="lem-63-1"></a>
> **補題 63.1（固定階数・固定行列式の正定値整対称行列の有限性）**
> 任意の$r, D_0 \in \mathbb{N}$に対し、行列式$\det S = D_0$を満たす$r \times r$正定値対称整数行列$S \in M_r(\mathbb{Z})$の$\mathrm{GL}_r(\mathbb{Z})$-合同類$\{{}^t U S U : U \in \mathrm{GL}_r(\mathbb{Z})\}$は有限個しか存在しない。

**証明.** まず$B_S(\mathbf{x}, \mathbf{y}) := {}^t\mathbf{x} S \mathbf{y}$の最小非零値$a := \min_{\mathbf{x} \in \mathbb{Z}^r \setminus \{\mathbf{0}\}} B_S(\mathbf{x}, \mathbf{x})$が$1 \le a \le 4r D_0^{1/r}$を満たすことを示す。$\mathbb{R}^r$の標準基底$(\mathbf{e}_j)$に内積$B_S$のグラム＝シュミット直交正規化を施した正規直交基底$(\mathbf{f}_i)$を用い、$\mathbf{e}_j = \sum_{i=1}^r a_{ij}\mathbf{f}_i$の係数行列$A = (a_{ij}) \in \mathrm{GL}_r(\mathbb{R})$をとると$S = {}^t A A$かつ$\lvert\det A\rvert = \sqrt{D_0}$である。

$R := D_0^{1/(2r)} > 0$とおき、<!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref--> (3)の滑らかな階段関数$S_0 \in C^\infty(\mathbb{R})$（$t \le 0$で$0$、$t \ge 1$で$1$、全域で$0 \le S_0 \le 1$）から

$$
w(x) := S_0\!\left(4\left(1 + \frac{x}{R}\right)\right) S_0\!\left(4\left(1 - \frac{x}{R}\right)\right)
$$

と定めると、$w \in C^\infty(\mathbb{R})$は$0 \le w \le 1$、$\lvert x\rvert \ge R$で$w(x) = 0$、$\lvert x\rvert \le \frac{3}{4}R$で$w(x) = 1$を満たす。よって$\Phi(\mathbf{z}) := \prod_{i=1}^r w(z_i)$は台が$[-R, R]^r$に入るため$\Phi \in \mathcal{S}(\mathbb{R}^r)$（<!--ref:lattice-poisson-theta#def-58-3|第{n}章 定義 {n}.3-->[第58章 定義 58.3](./ch58-lattice-poisson-and-theta-series.md#def-58-3)<!--/ref-->）である。

有界集合$A^{-1}([-R, R]^r)$を覆う$[-M_0, M_0]^r$（$M_0 \in \mathbb{N}$）と$F_0 := \{-M_0 - 1, \dots, M_0\}^r$をとれば、$\mathbf{t} \in [0, 1]^r$上で$N(\mathbf{t}) := \sum_{\mathbf{m} \in \mathbb{Z}^r} \Phi(A(\mathbf{t} + \mathbf{m}))$は$F_0$上の有限和となる。平行移動$\mathbf{u} = \mathbf{t} + \mathbf{m}$を施すと、単位立方体の平行移動$\{[0, 1]^r + \mathbf{m}\}_{\mathbf{m} \in F_0}$は境界を除いて重複せず$\Phi(A\mathbf{u})$の台（$\subseteq [-M_0, M_0]^r$）を覆うから、続いて<!--ref:lattice-poisson-theta#lem-58-1|第{n}章 補題 {n}.1-->[第58章 補題 58.1](./ch58-lattice-poisson-and-theta-series.md#lem-58-1)<!--/ref--> (2)の変数変換$\mathbf{z} = A\mathbf{u}$を適用して

$$
\begin{aligned}
\int_{[0, 1]^r} N(\mathbf{t})\,d\mathbf{t}
&= \sum_{\mathbf{m} \in F_0} \int_{[0, 1]^r + \mathbf{m}} \Phi(A\mathbf{u})\,d\mathbf{u} \\
&= \int_{\mathbb{R}^r} \Phi(A\mathbf{u})\,d\mathbf{u} \\
&= \frac{1}{\lvert\det A\rvert} \int_{\mathbb{R}^r} \Phi(\mathbf{z})\,d\mathbf{z} \\
&\ge \frac{(3R/2)^r}{\sqrt{D_0}}
= \left(\frac{3}{2}\right)^r > 1
\end{aligned}
$$

を得る。

ゆえにある$\mathbf{t}_0 \in [0, 1]^r$で$N(\mathbf{t}_0) > 1$となる。和の各項は高々$1$ゆえ、相異なる$\mathbf{m} \ne \mathbf{m}' \in \mathbb{Z}^r$で$\Phi(A(\mathbf{t}_0 + \mathbf{m})), \Phi(A(\mathbf{t}_0 + \mathbf{m}')) > 0$となる$2$項が存在し、差$\mathbf{x}_0 := \mathbf{m} - \mathbf{m}' \in \mathbb{Z}^r \setminus \{\mathbf{0}\}$は$A\mathbf{x}_0 \in [-2R, 2R]^r$から$B_S(\mathbf{x}_0, \mathbf{x}_0) = \lVert A\mathbf{x}_0\rVert^2 \le r(2R)^2 = 4r D_0^{1/r}$を満たす。したがって最小値$a := B_S(\mathbf{v}, \mathbf{v}) \in \mathbb{N}$は$1 \le a \le \lfloor 4r D_0^{1/r}\rfloor$であり、$d := \gcd(v_1, \dots, v_r) \ge 2$なら$B_S(\mathbf{v}/d, \mathbf{v}/d) < a$となるため$\mathbf{v}$は原始的（$\gcd(v_1, \dots, v_r) = 1$）である。

<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (3)と同様の整数行基本変形で$W\mathbf{v} = {}^t(1, 0, \dots, 0)$なる$W \in \mathrm{GL}_r(\mathbb{Z})$を選び、$U_1 := W^{-1} \in \mathrm{GL}_r(\mathbb{Z})$とおくと

$$
S_1 := {}^t U_1 S U_1 = \begin{pmatrix} a & {}^t\mathbf{b} \\ \mathbf{b} & C \end{pmatrix} \qquad \bigl(\mathbf{b} \in \mathbb{Z}^{r-1},\ C \in M_{r-1}(\mathbb{Z})\bigr)
$$

となる（$r = 1$では$S_1 = (D_0)$の$1$通り）。

$r \ge 2$とし、任意の正整数$D_1 \in \mathbb{N}$に対し階数$r - 1$・行列式$D_1$の正定値対称整数行列の$\mathrm{GL}_{r-1}(\mathbb{Z})$-合同類が有限個であると仮定する。$R_0 := \begin{pmatrix} 1 & -\frac{1}{a}{}^t\mathbf{b} \\ \mathbf{0} & I_{r-1} \end{pmatrix} \in \mathrm{GL}_r(\mathbb{Q})$（$\det R_0 = 1$）を掛けると

$$
{}^t R_0\, S_1\, R_0 = \begin{pmatrix} a & \mathbf{0} \\ \mathbf{0} & C - \frac{1}{a}\mathbf{b}{}^t\mathbf{b} \end{pmatrix}
$$

となり、右下ブロックを$a$倍して射影格子のグラム行列を整数行列へ戻す<!--mn:mn-63-1-->と$S' := aC - \mathbf{b}{}^t\mathbf{b} \in M_{r-1}(\mathbb{Z})$を得る。

::: margin mn-63-1 | 直交射影の分母を払う理由 | 射影格子のグラム行列を整数行列へ戻す
$C - \frac{1}{a}\mathbf{b}{}^t\mathbf{b}$は第$1$基底ベクトルの直交補空間へ射影した階数$r - 1$格子のグラム行列ですが、分母$a$を含みます。$a$倍した$S' = aC - \mathbf{b}{}^t\mathbf{b}$を作ると再び整数行列になり、階数$r - 1$の帰納法の仮定がそのまま使えます。
:::

任意の$\mathbf{y} \in \mathbb{R}^{r-1} \setminus \{\mathbf{0}\}$に対し${}^t\mathbf{y} S' \mathbf{y} = a\,{}^t\mathbf{z} S_1 \mathbf{z} > 0$（$\mathbf{z} := R_0\,{}^t(0, {}^t\mathbf{y}) \ne \mathbf{0}$）ゆえ$S'$は正定値対称であり、$D_0 = \det({}^t R_0 S_1 R_0) = a \cdot a^{-(r-1)}\det S'$から$\det S' = a^{r-2}D_0 \in \mathbb{N}$である。

帰納法の仮定より階数$r - 1$・行列式$a^{r-2}D_0$の合同類の代表は有限集合$\mathcal{F}_{r-1}(a^{r-2}D_0)$にとれるため、ある$V' \in \mathrm{GL}_{r-1}(\mathbb{Z})$で$S'' := {}^t V' S' V' \in \mathcal{F}_{r-1}(a^{r-2}D_0)$となる。$\widetilde{V} := \begin{pmatrix} 1 & \mathbf{0} \\ \mathbf{0} & V' \end{pmatrix} \in \mathrm{GL}_r(\mathbb{Z})$で変換し、${}^t\widetilde{V} S_1 \widetilde{V} = \begin{pmatrix} a & {}^t\mathbf{b}_1 \\ \mathbf{b}_1 & C_1 \end{pmatrix}$（$\mathbf{b}_1 = {}^t V'\mathbf{b}$）と書くと$a C_1 - \mathbf{b}_1 {}^t\mathbf{b}_1 = S''$が成り立つ。

最後に$\mathbf{b}_1 = a\mathbf{q} + \mathbf{b}_2$（$\mathbf{q} \in \mathbb{Z}^{r-1},\ \mathbf{b}_2 \in \{0, 1, \dots, a - 1\}^{r-1}$）として変換$U_2 := \begin{pmatrix} 1 & -{}^t\mathbf{q} \\ \mathbf{0} & I_{r-1} \end{pmatrix} \in \mathrm{GL}_r(\mathbb{Z})$を施すと、

$$
S_2 := {}^t U_2 \begin{pmatrix} a & {}^t\mathbf{b}_1 \\ \mathbf{b}_1 & C_1 \end{pmatrix} U_2
= \begin{pmatrix} a & {}^t\mathbf{b}_2 \\ \mathbf{b}_2 & C_2 \end{pmatrix}
$$

において$C_2 = C_1 - \mathbf{q}{}^t\mathbf{b}_1 - \mathbf{b}_1{}^t\mathbf{q} + a\mathbf{q}{}^t\mathbf{q}$となる。したがって$\mathbf{b}_2 = \mathbf{b}_1 - a\mathbf{q}$より

$$
\begin{aligned}
a C_2 - \mathbf{b}_2 {}^t\mathbf{b}_2
&= a(C_1 - \mathbf{q}{}^t\mathbf{b}_1 - \mathbf{b}_1{}^t\mathbf{q} + a\mathbf{q}{}^t\mathbf{q}) - (\mathbf{b}_1 - a\mathbf{q}){}^t(\mathbf{b}_1 - a\mathbf{q}) \\
&= a C_1 - \mathbf{b}_1 {}^t\mathbf{b}_1 = S''
\end{aligned}
$$

が保たれ、$C_2 = \frac{1}{a}(S'' + \mathbf{b}_2 {}^t\mathbf{b}_2)$は$(a, \mathbf{b}_2, S'')$から一意に定まる。$1 \le a \le \lfloor 4r D_0^{1/r}\rfloor$、$\mathbf{b}_2 \in \{0, \dots, a - 1\}^{r-1}$、$S'' \in \mathcal{F}_{r-1}(a^{r-2}D_0)$がいずれも有限通りゆえ、代表$S_2$は有限個に限られる。$\blacksquare$

---

<a id="sec-63-2"></a>
## §63.2 $\mathcal{O}_E$作用行列の有界性とトレース形式からのエルミート形式の復元

トレース・グラム行列$G$を有限個の代表$S$に揃えたうえで、同じ$S$の上に乗る$\mathcal{O}_E$-作用$M_s$の有限性と、$B$および$\mathcal{O}_E$-作用からの$h$の復元を示す。

<a id="prop-63-1"></a>
> **命題 63.1（$\mathcal{O}_E$-乗法行列の有界性・トレースからの$h$復元と同型の$E$-線形延長）**
> $(V, h)$をCM体$E/F$上の$n$次元総正定値エルミート空間、$(\omega_1, \dots, \omega_{2d_0})$を$\mathcal{O}_E$の整基底、$c_0 \in \mathbb{N}$を固定正整数とする。
>
> 1. **$\mathcal{O}_E$-乗法表現行列の成分上界と有限性**
>    正定値対称行列$S \in M_r(\mathbb{Z})$を固定する。$G = S$を満たす任意の$\mathcal{O}_E$-格子$L \subset V$と$\mathbb{Z}$-基底$\mathcal{W} = (w_1, \dots, w_r)$に対し、$K_\alpha := \max_{\iota\colon E \hookrightarrow \mathbb{C}} \lvert\iota(\alpha)\rvert$とおくと、全$1 \le s \le 2d_0$と$1 \le a, b \le r$で
>
>    $$
>    \bigl\lvert (M_s)_{ab}\bigr\rvert
>    \le K_{\omega_s}\sqrt{(S^{-1})_{aa}\,S_{bb}}
>    $$
>
>    が成り立つ。したがって組$(M_1, \dots, M_{2d_0}) \in M_r(\mathbb{Z})^{2d_0}$は有限通りに限られる。
>
> 2. **$B$と$\mathcal{O}_E$-作用からの$h$復元と$E$-線形延長**
>    $2$つの$\mathcal{O}_E$-格子$L_1, L_2 \subset V$の間の$\mathbb{Z}$-加群同型$\varphi\colon L_1 \xrightarrow{\sim} L_2$が、全$x, y \in L_1$と$1 \le s \le 2d_0$で$\varphi(\omega_s x) = \omega_s \varphi(x)$かつ$B(\varphi(x), \varphi(y)) = B(x, y)$を満たすならば、全$x, y \in L_1$で$h(\varphi(x), \varphi(y)) = h(x, y)$となり、$\varphi$は$g(L_1) = L_2$を満たすユニタリ変換$g \in \mathrm{U}(V, h)$へただ$1$通りに延長される。

**証明.** **(1)**
任意の$\alpha \in \mathcal{O}_E$と$x \in V$について$h(\alpha x, \alpha x) = \tau_E(\alpha)\alpha\,h(x, x)$であり、全複素埋め込み$\iota$で$\iota(\tau_E(\alpha)\alpha) = \lvert\iota(\alpha)\rvert^2 \le K_\alpha^2$かつ$\iota(h(x, x)) \ge 0$ゆえ、全$\iota$の和をとって

$$
B(\alpha x, \alpha x)
= \sum_{\iota\colon E \hookrightarrow \mathbb{C}} \lvert\iota(\alpha)\rvert^2 \iota\bigl(h(x, x)\bigr)
\le K_\alpha^2 B(x, x)
$$

を得る。$\mathbb{R}^r$上の内積$\langle\mathbf{u}, \mathbf{v}\rangle_S := {}^t\mathbf{u} S \mathbf{v}$と$M_s$の第$b$列$\mathbf{m}_b \in \mathbb{Z}^r$に対し、$(M_s)_{ab} = {}^t\mathbf{e}_a \mathbf{m}_b = \langle S^{-1}\mathbf{e}_a, \mathbf{m}_b\rangle_S$へコーシー＝シュワルツの不等式を適用すると、$\langle S^{-1}\mathbf{e}_a, S^{-1}\mathbf{e}_a\rangle_S = (S^{-1})_{aa}$および

$$
\langle\mathbf{m}_b, \mathbf{m}_b\rangle_S
= c_0\,B(\omega_s w_b, \omega_s w_b)
\le K_{\omega_s}^2 c_0\,B(w_b, w_b)
= K_{\omega_s}^2 S_{bb}
$$

から$\lvert (M_s)_{ab}\rvert \le K_{\omega_s}\sqrt{(S^{-1})_{aa}\,S_{bb}}$が従う。成分は整数ゆえ候補は有限通りである。

**(2)**
<!--ref:hermitian-lattices#thm-62-1|第{n}章 §{n}.1 定理 {n}.1-->[第62章 §62.1 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref--> (2)より$L_1$の$\mathbb{Z}$-基底$\mathcal{W}_1 = (w_1, \dots, w_r)$と像$\mathcal{W}_2 := (\varphi(w_1), \dots, \varphi(w_r))$はともに$V$の$\mathbb{Q}$-基底をなすため、$\varphi$は一意的な$\mathbb{Q}$-線形同型$g\colon V \xrightarrow{\sim} V$（$g(L_1) = L_2$）へ延長される。$(\omega_1, \dots, \omega_{2d_0})$は$E$の$\mathbb{Q}$-基底でもあり、基底上で$g(\omega_s w_a) = \varphi(\omega_s w_a) = \omega_s \varphi(w_a) = \omega_s g(w_a)$ゆえ、$\mathbb{Q}$-双線形性から$g$は$E$-線形である。

さらに固定した$c_0 \in \mathbb{N}$のまま$(L_1, \mathcal{W}_1)$と$(L_2, \mathcal{W}_2)$に対する有理表現行列$G, H_t \in M_r(\mathbb{Q})$と$M_s \in M_r(\mathbb{Z})$を比べると、仮定より$G$と全$M_s$が両者で一致する。<!--ref:hermitian-lattices#thm-62-2|第{n}章 §{n}.3 定理 {n}.2-->[第62章 §62.3 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (1)の等式$G M_s = \sum_{t=1}^{2d_0} \operatorname{Tr}_{E/\mathbb{Q}}(\omega_s\omega_t) H_t$は整性を要しない有理行列に対する代数的恒等式であるから、トレース行列の$\mathbb{Q}$上の可逆性（$d_E \ne 0$、<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (2), (3)）より全$H_t$、すなわち両者の$c_0 h$の座標が等しい。$c_0 \ne 0$ゆえ基底上で$h(g(w_a), g(w_b)) = h(w_a, w_b)$が成立し、$\mathbb{Q}$-双線形性により全$v, w \in V$で$h(g(v), g(w)) = h(v, w)$、すなわち$g \in \mathrm{U}(V, h)$を得る。$\blacksquare$

---

<a id="sec-63-3"></a>
## §63.3 合同レベル構造・自己同型群とエルミート格子の類数有限性

以上の補題 63.1と命題 63.1を合わせて主定理を証明する。

<a id="thm-63-1"></a>
> **定理 63.1（自己同型群の有限性と固定属・固定合同レベルの類数有限性）**
> $(V, h)$をCM体$E/F$上の$n$次元総正定値エルミート空間とする。
>
> 1. **自己同型群の有限性**
>    $V$内の任意の$\mathcal{O}_E$-格子$L \subset V$の自己同型群$\operatorname{Aut}(L)$は有限群である。また$L \in \operatorname{Gen}(L_0)$上の任意の法$N \in \mathbb{N}$の合同レベル構造$\eta$に対する安定化群$\operatorname{Aut}(L, \eta) \subseteq \operatorname{Aut}(L)$も有限群である。
>
> 2. **固定属の類数有限性**
>    $V$内の任意の参照$\mathcal{O}_E$-格子$L_0 \subset V$に対し、属$\operatorname{Gen}(L_0)$に含まれる大域等長同型類の数（$L_0$の属の**類数** class number）は有限である：
>
>    $$
>    1 \le \#\bigl(\operatorname{Gen}(L_0) / {\cong}\bigr) < \infty.
>    $$
>
> 3. **合同レベル付き格子類の有限性**
>    参照データ（<!--ref:hermitian-lattices#def-62-4|第{n}章 §{n}.2 定義 {n}.4-->[第62章 §62.2 定義 62.4](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref-->）で固定した参照$\mathcal{O}_E$-格子$L_0 \subset V$と許容正整数$c_0 \in \mathbb{N}$、および任意の$N \in \mathbb{N}$に対し、この固定した$c_0$のもとでの$L \in \operatorname{Gen}(L_0)$と法$N$の合同レベル構造$\eta$の組$(L, \eta)$の大域等長同型類全体の集合$X(L_0; N)$は非空の有限集合である。

**証明.** **(1)**
単独の$\mathcal{O}_E$-格子$L$に対し、<!--ref:hermitian-lattices#thm-62-1|第{n}章 定理 {n}.1-->[第62章 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref--> (2), (3)で$\mathbb{Z}$-基底$\mathcal{W}$と$c_L h(L, L) \subseteq \mathcal{O}_E$なる$c_L \in \mathbb{N}$をとって$S := \bigl(c_L B(w_a, w_b)\bigr) \in M_r(\mathbb{Z})$とおく。任意の$g \in \operatorname{Aut}(L)$の$\mathcal{W}$に関する表現行列$U_g \in \mathrm{GL}_r(\mathbb{Z})$は${}^t U_g S U_g = S$を満たすから、第$b$列$\mathbf{u}_b$は${}^t\mathbf{u}_b S \mathbf{u}_b = S_{bb}$を満たす。<!--ref:lattice-poisson-theta#prop-58-1|第{n}章 命題 {n}.1-->[第58章 命題 58.1](./ch58-lattice-poisson-and-theta-series.md#prop-58-1)<!--/ref-->の球内格子点の有限性より$U_g$の候補は有限通りゆえ$\operatorname{Aut}(L)$は有限群であり、部分群$\operatorname{Aut}(L, \eta)$も有限群である。

**(2)**
$L_0 \in \operatorname{Gen}(L_0)$より類数は$1$以上である。$L_0$で固定した$c_0 \in \mathbb{N}$と$D_0 := \det G_0 \in \mathbb{N}$に対し、<!--ref:hermitian-lattices#thm-62-2|第{n}章 §{n}.3 定理 {n}.2-->[第62章 §62.3 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (2)と補題 63.1より、任意の$L \in \operatorname{Gen}(L_0)$はある$\mathbb{Z}$-基底$\mathcal{W}$で$G = S \in \mathcal{F}_r(D_0)$（有限代表集合）を満たし、各$S$に対する$(M_1, \dots, M_{2d_0})$の候補集合$\mathcal{M}(S)$も命題 63.1 (1)より有限である。

$2$つの格子$L_1, L_2 \in \operatorname{Gen}(L_0)$が基底$\mathcal{W}_1 = (w_{1, a}), \mathcal{W}_2 = (w_{2, a})$で同じ$S \in \mathcal{F}_r(D_0)$と$(M_1, \dots, M_{2d_0}) \in \mathcal{M}(S)$を持てば、$\varphi(w_{1, a}) := w_{2, a}$が定める$\mathbb{Z}$-加群同型$\varphi\colon L_1 \xrightarrow{\sim} L_2$は$B$と全$\omega_s$倍を保つため、命題 63.1 (2)より$L_1 \cong L_2$となる。ゆえに

$$
\#\bigl(\operatorname{Gen}(L_0)/{\cong}\bigr) \le \sum_{S \in \mathcal{F}_r(D_0)} \#\mathcal{M}(S) < \infty
$$

を得る。

**(3)**
<!--ref:hermitian-lattices#thm-62-2|第{n}章 定理 {n}.2-->[第62章 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (2)より各$L \in \operatorname{Gen}(L_0)$上に法$N$の合同レベル構造が存在するため$X(L_0; N)$は非空である。(2)より$\operatorname{Gen}(L_0)/{\cong}$の代表格子$L_1, \dots, L_m$（各固定$\mathbb{Z}$-基底$\mathcal{W}_j$）をとれる。任意の組$(L, \eta)$に対して$g(L) = L_j$となる$j$と$g \in \mathrm{U}(V, h)$をとると、$g$が$h, B$と$\mathcal{O}_E$-作用を保つため$\eta' := \eta \circ \overline{g}^{-1}\colon L_j/NL_j \xrightarrow{\sim} L_0/NL_0$は$L_j$上の法$N$の合同レベル構造になり、$(L, \eta) \cong (L_j, \eta')$が成り立つ（$g$の選び方を$\operatorname{Aut}(L_j)$の元だけ変えても同じ類を与える）。各$L_j$上のレベル構造は基底$(\mathcal{W}_j, \mathcal{U})$に関する行列$\overline{P} \in \mathrm{GL}_r(\mathbb{Z}/N\mathbb{Z})$で決まり高々$N^{r^2}$個であるから、$\#X(L_0; N) \le m N^{r^2} < \infty$である。$\blacksquare$

こうして$\mathcal{O}_E$-自由とは限らないエルミート格子でも、総正定値性により$\mathbb{Z}^r$上の正定値整対称行列へ帰着して類数の有限性が従う。

::: tip ここを覚えておこう（後の章への伏線）：有限類集合上の代数的保型形式
本章の$X(L_0; N)$は法$N$の剰余環上の合同条件のみで定めたため、すべての合同レベル構造$\eta$が各素数$p$での$\mathbb{Z}_p$上の局所等長へ持ち上がるとは仮定していない。<!--ch:algebraic-automorphic-forms-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->では局所等長から来る印を扱い、有限類集合の各点$x$の有限安定化群$\Gamma_x$を用いた重み$\operatorname{vol}(K)/\#\Gamma_x$が現れる。
:::

---

<a id="sec-63-4"></a>
## §63.4 演習問題

---

<a id="col-63-01"></a>
::: info 章末余白コラム：ガウスの属の表とジーゲルの重み付き平均
#### 1. 1801年の表にある同じ属の二つの形式

同じ属に大域非同型な類が共存する現象は、二元二次形式の理論で古くから知られていた。**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）の1801年の主著『整数論研究』（*Disquisitiones Arithmeticae*, [`[Gau1801]`](../references/bibliography.md#bib-gau1801)）第5部第231項では、二次形式$ax^2 + 2bxy + cy^2$を行列式$1$の整数変換（$\mathrm{SL}_2(\mathbb{Z})$）による**固有同値**で分類しており、ガウスの行列式$b^2 - ac = -161$の同じ属の表の先頭に$x^2 + 161y^2$と$2x^2 + 2xy + 81y^2$の$2$つが掲げられている。

ここで挙げる$2$つを行列$A_1 := \begin{pmatrix} 1 & 0 \\ 0 & 161 \end{pmatrix}$と$A_2 := \begin{pmatrix} 2 & 1 \\ 1 & 81 \end{pmatrix}$で表せば、$x^2 + 161y^2$は$(\pm 1, 0)$で$1$を表す一方、$2x^2 + 2xy + 81y^2 = 2\bigl(x + \frac{y}{2}\bigr)^2 + \frac{161}{2}y^2$は$1$を表さないため、行列式$\pm 1$を許す$\mathrm{GL}_2(\mathbb{Z})$でも異なる類をなす。ところが、行列式$1$の有理行列

$$
\begin{aligned}
P &:= \frac{1}{9}\begin{pmatrix} 1 & -80 \\ 1 & 1 \end{pmatrix}, \\
P' &:= \frac{1}{11}\begin{pmatrix} 9 & -76 \\ 1 & 5 \end{pmatrix}
\end{aligned}
$$

を計算すると、ともに${}^t P A_1 P = A_2$および${}^t P' A_1 P' = A_2$が成り立つ。$P$は分母が$3^2$のみ、$P'$は分母が$11$のみであるため、$p \ne 3$では$P \in \mathrm{GL}_2(\mathbb{Z}_p)$が、$p = 3$では$P' \in \mathrm{GL}_2(\mathbb{Z}_3)$が$A_1$と$A_2$を結び、すべての素数冪を法として同じ形になる。

なお行列$P, P'$と$\mathbb{Z}_p$によるこの検算は本編<!--ref:hermitian-lattices#sec-62-3|第{n}章 §{n}.3-->[第62章 §62.3](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-3)<!--/ref-->の方法に合わせて補った現代的な確認であり、ガウス自身は$p$進整数環ではなく各二次形式が表す数の平方剰余などの指標によって類を属へ整理していた。

#### 2. ジーゲルの重み付き平均と何が分からないか

では、同じ属に属する有限個の類を並べたとき、それぞれの格子が持つベクトルの本数のばらつきはどのように扱われるのだろうか。ドイツの数学者**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）は1935年の論文[`[Sie1935]`](../references/bibliography.md#bib-sie1935)で、正定値整二次形式の属にわたる表現数の重み付き平均と、各素点での局所密度との関係を明らかにした。そこでは同じ属に属する各類を、その二次形式の自己同型群の位数の逆数で重み付けして表現数を平均する。

これにならい、本編<!--ref:hermitian-lattices#sec-62-3|第{n}章 §{n}.3-->[第62章 §62.3](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-3)<!--/ref-->のガウス格子$L_1, L_2$ではエルミート格子の自己同型群$\operatorname{Aut}(L_j)$（<!--ex:hermitian-class-finiteness#exr-63-2|問題 {n}.2-->[問題 63.2](../exercises/ex63.md#exr-63-2)<!--/ex-->より$\operatorname{Gen}(L_1)$はこの$2$類に尽き、$\#\operatorname{Aut}(L_1) = 16,\ \#\operatorname{Aut}(L_2) = 8$）を用い、$h(x, x) = 1$を表すベクトル数（$L_1$で$4$本、$L_2$で$0$本）の重み付き平均を計算すると

$$
\frac{\dfrac{4}{16} + \dfrac{0}{8}}{\dfrac{1}{16} + \dfrac{1}{8}} = \frac{4}{3}
$$

となる。しかしこの平均値$\frac{4}{3}$だけからは、実際の$4$本が$L_1$に偏り$L_2$では$0$本になるという個々の類ごとの内訳までは分からない。そこで<!--ch:mass-inner-product-theta-->[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->では、類集合上の関数全体に体積$1$（$\operatorname{vol}(K) = 1$）の場合の重み$1/\#\Gamma_x$（一般には$\operatorname{vol}(K)/\#\Gamma_x$）をもつ内積空間を組み、個々の類の差を保型形式として捉え直すことになる。
:::
