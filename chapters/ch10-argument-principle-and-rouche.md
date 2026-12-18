# 第<!--chnum:argument-products-->10<!--/chnum-->章 境界を歩いて零点を数える——有理型関数・偏角の原理とルーシェの定理

<!--ch:residues-->[第9章](./ch09-laurent-series-and-residues.md)<!--/ch-->の留数定理は、領域の内部を直接覗き込む代わりに**境界を$1$周する線積分**だけで内部の極の留数和を計算する魔法を与えてくれた。本章ではこの視点を「方程式の解やゼータ関数の零点を数える」という全く新しい方向へ押し広げる。

たとえば同じ$1$つの有理関数$f(z) = \frac{(z - 1/2)^2}{z - 2}$について、原点を囲む円周の半径を$r = 1$から$r = 3$へ広げてみよう。対数微分をとると
$$
\frac{f'(z)}{f(z)} = \frac{2}{z - 1/2} - \frac{1}{z - 2}
$$
となり、半径$r = 1$の単位円$C(0, 1)$では内部に$2$位の零点$z = \frac{1}{2}$だけが入るため、$\frac{1}{2\pi i}\int_{C(0, 1)}\frac{f'}{f}\,dz = +2$が返る。ところが半径を広げて$C(0, 3)$にすると$1$位の極$z = 2$も内部に取り込むため留数和は$2 - 1 = +1$へ変化し、広げる途中の$r = 2$（あるいは逆に小さい側へ縮めたときの$r = \frac{1}{2}$）では円周上に極や零点が乗るため積分そのものが壊れる。しかもこの積分の幾何学的な正体は、「$z$が境界を$1$周するとき、像点$w = f(z)$が原点$w = 0$の周りを何回巻き付くか」――すなわち**偏角の増加量を$2\pi$で割った整数**にほかならない。

なぜ一般の有理型関数では境界を$1$周するだけで内部の零点と極の個数の差$N_0 - N_\infty$が読み取れるのか。さらに、極を持たない**正則関数**（$N_\infty = 0$）どうしでは、境界上で小さな正則摂動を加えても「原点へ巻き付く回数（整数）」が連続的には跳べないため内部の零点の総数が保たれる（**ルーシェの定理**）のはなぜか。本章ではまず零点の重複度を正・極の位数を負で統一する**有理型関数**の局所構造と恒等式の伝播を整えたうえで、**偏角の原理**と**ルーシェの定理**を完全証明し、次章の無限積や<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の零点個数計数$N(T)$への橋を架ける。

---

<a id="sec-10-1"></a>
## §10.1 有理型関数と局所構造――零点と極を同じ物差しで測る

::: prereq
### 一致の定理と零点の孤立性 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->
恒等的に零でない正則関数の零点の孤立性と局所因数分解。

### 孤立特異点の分類と極の位数 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
除去可能特異点の補完、$m$位の極の因数分解と$|f(z)| \to +\infty$。
:::

$\zeta(s)$や$\cot(\pi z)$（以下、$\sin z \ne 0$で$\cot z := \frac{\cos z}{\sin z}$、$\cos z \ne 0$で$\tan z := \frac{\sin z}{\cos z}$と定める）のように、領域内の特異点がすべて孤立した極だけからなる関数を**有理型関数**（meromorphic function）という。これに対し、真性特異点を持つ$e^{1/z}$（$z = 0$で極にならずローラン主要部が無限級数になる）は$\mathbb{C}$上の有理型関数ではなく、またスリット平面$\mathbb{C} \setminus (-\infty, 0]$上の主値$\operatorname{Log} z$も、負の実軸$(-\infty, 0)$の各点自体は切断を選び直せば局所的には正則な対数枝を持つ（内在的な特異点ではない）ものの、負の実軸の上下で主値の極限が$2\pi i$異なり、スリット平面全体で主値$\operatorname{Log} z$と一致する有理型関数としては全平面$\mathbb{C}$へ延ばせない。まず有理型関数と、零点の重複度を正・極の位数を負で統一して扱う**位数**を定めよう。

$m$位の零点では$f(z) = (z - a)^m h(z)$、$m$位の極では$f(z) = (z - a)^{-m} h(z)$と書ける（$h(a) \ne 0$）ことに目を向けると、対数微分$\frac{f'(z)}{f(z)}$をとった瞬間にべきの指数$k \in \mathbb{Z}$がそのまま$\frac{k}{z - a}$という単純極の留数として前に落ちてくる！ つまり**対数微分$\frac{f'}{f}$は、積を和に変え、零点と極の重複度をすべて単純極の留数（$+m$と$-m$）へ平坦化する変換器**として働く。

<a id="def-10-1"></a>
> **定義 10.1（有理型関数と点における位数）**
> 1. 領域$\Omega \subset \mathbb{C}$上の**有理型関数**とは、$\Omega$内に集積点を持たない部分集合$P \subset \Omega$が存在して、$f$が$\Omega \setminus P$上で正則であり、各$a \in P$が$f$の極であるような関数をいう<!--mn:mn-10-1-->。除去可能特異点は<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (1)で正則に補完して同一視し、$P$は真の極全体の集合として一意に定める。
>
>    ::: margin mn-10-1 | 集積点を持たない集合 | $\Omega$内に集積点を持たない部分集合$P \subset \Omega$
>    任意の$a \in \Omega$に対し$D(a, r) \subset \Omega$かつ$D^*(a, r) \cap P = \emptyset$なる$r > 0$が存在することを意味します。よって$\Omega \setminus P$は開集合です。なお$P$が領域の境界$\partial\Omega$に集積したり無限遠へ発散したりすることは許されます。
>    :::
>
> 2. 領域$\Omega$上の有理型関数$f$が**恒等的に零でない**（$\Omega \setminus P$上で$f \not\equiv 0$）とき、各$a \in \Omega$の**位数**（order）$\operatorname{ord}_a(f) \in \mathbb{Z}$を次で定める：
>    - $a \in \Omega \setminus P$かつ$f(a) \ne 0$のとき、$\operatorname{ord}_a(f) := 0$。
>    - $a \in \Omega \setminus P$かつ$f(a) = 0$のとき、局所因数分解$f(z) = (z - a)^m h(z)$（$h$は正則かつ$h(a) \ne 0$、下の<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->で一意性を確認）の$m \in \mathbb{N}$を**重複度**（multiplicity）といい、$\operatorname{ord}_a(f) := m$。
>    - $a \in P$が$m$位の極（$m \in \mathbb{N}$）のとき、$\operatorname{ord}_a(f) := -m$。
>
>    なお$f$が恒等的に零の場合（$P = \emptyset$かつ$f \equiv 0$）には、$\operatorname{ord}_a(f)$も対数微分$f'/f$も定義しない。

対数微分$f'/f$へ留数定理を適用するための基礎事実と、有理型関数同士の演算・一致の定理を先に固めておこう。

<a id="lem-10-1"></a>
> **補題 10.1（有理型関数の零点・極の孤立性と対数微分の留数）**
> 領域$\Omega \subset \mathbb{C}$上の恒等的に零でない有理型関数$f$（極集合$P$）について、次が成り立つ：
>
> 1. **穿孔領域の連結性と孤立性**：$\Omega \setminus P$は連結な領域であり、零点集合$Z_f := \{z \in \Omega \setminus P : f(z) = 0\}$は$\Omega$内に集積点を持たない。各$a \in \Omega$に対し$k := \operatorname{ord}_a(f) \in \mathbb{Z}$は一意に定まり、十分小さい$r > 0$の$D^*(a, r) \subset \Omega \setminus (Z_f \cup P)$上で$f(z) = (z - a)^k h(z)$を満たす$D(a, r)$上正則かつ$h(a) \ne 0$な関数$h$が存在する。また$S := Z_f \cup P$と任意のコンパクト集合$K \subset \Omega$の交わり$K \cap S$は有限集合である。
> 2. **対数微分$f'/f$の留数**：$\frac{f'}{f}$は$\Omega \setminus S$上で正則であり$\Omega$上の有理型関数を定める。$a \notin S$なら$a$で正則、$a \in S$なら$a$は$\frac{f'}{f}$の単純極であって、
>
>    $$
>    \operatorname{Res}_{z = a} \frac{f'(z)}{f(z)} = \operatorname{ord}_a(f)
>    $$
>
>    が成り立つ（$m$位の零点で$+m$、$m$位の極で$-m$）。

**証明.** **(1)** 各$a \in \Omega$に対し$D(a, r_a) \subset \Omega$かつ$D^*(a, r_a) \subset \Omega \setminus P$なる$r_a > 0$をとる。$\Omega \ne \emptyset$ゆえ$\Omega \setminus P$は空でない開集合である。もし$\Omega \setminus P$が非連結なら、交わらない空でない開集合$U, V$で$\Omega \setminus P = U \cup V$と分離できる。各$a \in P$の穿孔開円板$D^*(a, r_a)$は弧状連結ゆえ$U, V$の一方だけに含まれるから、
$$
\begin{aligned}
\widetilde{U} &:= U \cup \{a \in P : D^*(a, r_a) \subset U\}, \\
\widetilde{V} &:= V \cup \{a \in P : D^*(a, r_a) \subset V\}
\end{aligned}
$$
とおくと、$\widetilde{U}, \widetilde{V}$は交わらない空でない開集合で$\widetilde{U} \cup \widetilde{V} = \Omega$となり、$\Omega$の連結性に矛盾する。よって$\Omega \setminus P$は連結（領域）である。

次に$Z_f$が$\Omega$内に集積点$a \in \Omega$を持つと仮定する（$z_n \in Z_f \setminus \{a\},\ z_n \to a$）。$a \in \Omega \setminus P$なら領域$\Omega \setminus P$上の<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->より$f \equiv 0$で矛盾、$a \in P$なら<!--ref:residues#thm-9-2|定理 {n}.2-->[定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->(2)より$\lim_{z \to a}|f(z)| = +\infty$で$f(z_n) = 0$に矛盾する。よって$Z_f$と$S = Z_f \cup P$は$\Omega$内に集積点を持たない。

局所因数分解は、$a \notin S$なら$k = 0,\ h = f$、$a \in Z_f$なら<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->の証明の因数分解、$a \in P$なら<!--ref:residues#thm-9-2|定理 {n}.2-->[定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->(2)による。$h(a) \ne 0$と連続性から十分小さい$r > 0$で$D(a, r)$上$h \ne 0$かつ$D^*(a, r) \subset \Omega \setminus S$。別表示$f(z) = (z - a)^{k_1}\widetilde{h}(z)$（$\widetilde{h}(a) \ne 0$）があれば$(z - a)^{k - k_1} = \widetilde{h}(z)/h(z)$が$z \to a$で非零有限極限を持つゆえ$k = k_1$と一意である。さらにコンパクト集合$K \subset \Omega$で$K \cap S$が無限ならボルツァーノ＝ワイエルシュトラスの定理から$K \subset \Omega$内に$S$の集積点が生じて矛盾ゆえ、$K \cap S$は有限集合である。

**(2)** $\Omega \setminus S$上で$f$は正則かつ非零ゆえ$f'/f$は正則。各$a \in \Omega$の$D^*(a, r)$で(1)の$f(z) = (z - a)^k h(z)$（$k = \operatorname{ord}_a(f)$）を微分して割ると、
$$
\frac{f'(z)}{f(z)} = \frac{k}{z - a} + \frac{h'(z)}{h(z)}
$$
を得る。$h'/h$は$D(a, r)$上正則ゆえ、$k = 0$なら$a$で正則、$k \ne 0$なら単純極で留数は$k = \operatorname{ord}_a(f)$である。$\blacksquare$

さらに有理型関数同士の四則と一致の定理も確認しておこう。<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->の$\Gamma(s + 1) = s\Gamma(s)$や相補公式、<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->の関数等式を$\mathbb{C}$全体へ伝播させる根拠である。

<a id="prop-10-1"></a>
> **命題 10.1（有理型関数の演算・一致の定理と恒等式の伝播）**
> 領域$\Omega \subset \mathbb{C}$上の有理型関数について、次が成り立つ：
>
> 1. **代数演算**：$f, g$が$\Omega$上の有理型関数（極集合$P_f, P_g$）のとき、除去可能特異点を補完した$f \pm g,\ fg$は極集合が$P_f \cup P_g$に含まれる$\Omega$上の有理型関数である。さらに$g \not\equiv 0$なら$f/g$も有理型関数で、極集合は$P_f \cup Z_g$に含まれる。
> 2. **有理型関数の一致の定理**：$\Omega$上の有理型関数$f, g$に対し、$E := \{z \in \Omega \setminus (P_f \cup P_g) : f(z) = g(z)\}$が$\Omega$の内部に集積点$a \in \Omega$を持つならば（$a \in P_f \cup P_g$でもよい）、$P_f = P_g$かつすべての$z \in \Omega \setminus P_f$で$f(z) = g(z)$。
> 3. **恒等式の伝播**：$f_1, \dots, f_m$を$\Omega$上の有理型関数（極集合$P_j$、$P := \bigcup_{j=1}^m P_j$）、係数$c_\alpha(z)$が$\Omega$上正則な有限和の多項式$Q(z, w_1, \dots, w_m) := \sum_\alpha c_\alpha(z) w_1^{\alpha_1}\cdots w_m^{\alpha_m}$に対し$F(z) := Q(z, f_1(z), \dots, f_m(z))$とおく。$\{z \in \Omega \setminus P : F(z) = 0\}$が$\Omega$内に集積点を持てば（とくに空でない開集合や実軸の開区間上で$F = 0$なら）、すべての$z \in \Omega \setminus P$で$F(z) = 0$である。

**証明.** **(1)** $P := P_f \cup P_g$は$\Omega$内に集積点を持たず、$f \pm g,\ fg$は$\Omega \setminus P$上正則。各$a \in P$の穿孔近傍で<!--ref:residues#thm-9-2|定理 {n}.2-->[定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (2)より十分大きい$m \in \mathbb{N}$に対し$(z - a)^m f,\ (z - a)^m g$が正則に延びるため、$(z - a)^m(f \pm g)$と$(z - a)^{2m}fg$も正則に延び、$a$は除去可能特異点か極に限る。商$f/g$（$g \not\equiv 0$）は$f \equiv 0$なら自明、$f \not\equiv 0$なら$S := P_f \cup Z_g \cup P_g$の各点$a$の穿孔近傍で<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->(1)の局所表示$f(z) = (z - a)^k h_1(z),\ g(z) = (z - a)^\ell h_2(z)$（$h_1(a), h_2(a) \ne 0$）を割って
$$
\frac{f(z)}{g(z)} = (z - a)^{k - \ell}\frac{h_1(z)}{h_2(z)}
$$
を得る。$k - \ell \ge 0$なら除去可能、$k - \ell < 0$なら$(\ell - k)$位の極であり、$a \in P_g \setminus P_f$では$k \ge 0,\ \ell < 0$より$k - \ell > 0$ゆえ極にならない。よって極集合は$P_f \cup Z_g$に含まれる。

**(2)** (1)より差$h := f - g$（除去可能特異点を補完）は$\Omega$上の有理型関数で極集合$P_h \subset P := P_f \cup P_g$を持つ。もし$h \not\equiv 0$ならば、<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->(1)より$h$の零点集合$Z_h$は$\Omega$内に集積点を持たない。ところが$E \subset Z_h$が$\Omega$内に集積点$a \in \Omega$を持つため矛盾する（$a \in P$であっても同様）。ゆえに$h \equiv 0$、すなわち$P_h = \emptyset$かつ$\Omega \setminus P$全体で$f = g$となる。任意の$b \in P_f$の穿孔近傍$D^*(b, r) \subset \Omega \setminus P$上で$g = f$ゆえ$\lim_{z \to b}|g(z)| = +\infty$から$b \in P_g$、対称に$P_g \subset P_f$ゆえ$P_f = P_g$である。

**(3)** (1)を反復すると$F$は極集合$P_F \subset P$を持つ$\Omega$上の有理型関数ゆえ、(2)を$g \equiv 0$へ適用して$P_F = \emptyset$かつ$\Omega \setminus P$全体で$F = 0$を得る。$\blacksquare$

たとえば実区間$(0, \frac{\pi}{2})$上の倍角公式$2\cot(2z)\sin z\cos z - (\cos^2 z - \sin^2 z) = 0$は、<!--ref:argument-products#prop-10-1|命題 {n}.1-->[命題 10.1](#prop-10-1)<!--/ref--> (3)により$\mathbb{C} \setminus \frac{\pi}{2}\mathbb{Z}$全域の$2\cot(2z) = \cot z - \tan z$へ伝播する<!--mn:mn-10-2-->。一方、非連結な開集合（$\mathbb{C} \setminus \mathbb{R}$で上側$0$・下側$1/z$）や集積点が境界にある場合（$\mathbb{C} \setminus \{0\}$上の$\sin(\pi/z)$と$z_n = 1/n \to 0$）には成り立たない。

::: margin mn-10-2 | 一次変換を含む関数等式 | $\mathbb{C} \setminus \frac{\pi}{2}\mathbb{Z}$全域の$2\cot(2z) = \cot z - \tan z$
有理型関数$f$に正則な一次変換$z \mapsto az + b$（$a \ne 0$）を合成しても有理型関数になるため、<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->の$\Gamma(s + 1) = s\Gamma(s)$や相補公式$\Gamma(s)\Gamma(1 - s) = \frac{\pi}{\sin(\pi s)}$にも<!--ref:argument-products#prop-10-1|命題 {n}.1-->[命題 10.1](#prop-10-1)<!--/ref-->がそのまま適用できます。
:::

---

<a id="sec-10-2"></a>
## §10.2 偏角の原理――境界を歩いて内部の零点と極を数える

::: prereq
### 線積分の連鎖律と導関数の連続性 | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
線積分の合成（<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->）と正則関数の導関数の連続性。

### 巻き数の整数性と留数定理 | <!--ref:residues#thm-9-3|第{n}章 §{n}.3 定理 {n}.3-->[第9章 §9.3 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->
閉曲線の巻き数の定義（<!--ref:residues#def-9-3|定義 {n}.3-->[定義 9.3](./ch09-laurent-series-and-residues.md#def-9-3)<!--/ref-->）、偏角の持ち上げによる計算（<!--ref:residues#lem-9-1|補題 {n}.1-->[補題 9.1](./ch09-laurent-series-and-residues.md#lem-9-1)<!--/ref-->）、および留数定理。

### 対数微分$f'/f$の留数 | <!--ref:argument-products#lem-10-1|§{n}.1 補題 {n}.1-->[§10.1 補題 10.1](#lem-10-1)<!--/ref-->
恒等的に零でない有理型関数の零点・極がコンパクト部分集合内で有限であることと、$\operatorname{Res}_{z=a}(f'/f) = \operatorname{ord}_a(f)$。
:::

いよいよ境界$1$周から内部の零点と極を数える**偏角の原理**（argument principle）を証明しよう。その意味を最も直感的に捉えるには、$z(t)$と像$w(t) = f(z(t))$の「$2$人$3$脚」を思い浮かべるとよい。
- $z = e^{i\theta}$が単位円上を反時計回りに$1$周するとき、単なる$m$次式$w = z^m = e^{im\theta}$は原点$w = 0$の周りを反時計回りにちょうど**$m$周**する（偏角変化は$+2\pi m$、すなわち偏角が$2\pi m$増える）。
- 逆に$w = z^{-m} = e^{-im\theta}$なら、像点は原点周りを逆向き（時計回り）に**$m$周**する（偏角変化は$-2\pi m$、すなわち偏角が$2\pi m$減る）。
- 一般の有理型関数$f$でも、境界上に零点も極も持たない正の向きの単純閉曲線$\gamma$（内部の点の巻き数が$1$、外部が$0$となる場合）に沿って歩けば、像曲線$f \circ \gamma$の原点周りの総回転数$\operatorname{Ind}(f \circ \gamma, 0) = \frac{1}{2\pi}\Delta_\gamma \arg f$が、そのまま「内部の零点重複度和 $-$ 極の位数和」にぴったり一致する！

<a id="thm-10-1"></a>
> **定理 10.1（偏角の原理）**
> 単連結領域$\Omega \subset \mathbb{C}$上の**恒等的に零でない**有理型関数$f$に対し、$S := Z_f \cup P$が**有限集合**であるとする（より広い領域$\widetilde{\Omega}$上の有理型関数でも、$\overline{\Omega} \subset \widetilde{\Omega}$なる有界単連結領域$\Omega$へ制限すれば<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->(1)から自動成立する）。
>
> 区分的$C^1$級閉曲線$\gamma\colon [t_0, t_1] \to \Omega \setminus S$に対して、次が成り立つ：
>
> 1. **零点・極の個数公式**：
>
>    $$
>    \begin{aligned}
>    \frac{1}{2\pi i}\int_\gamma \frac{f'(z)}{f(z)}\,dz
>    &= \sum_{a \in Z_f} \operatorname{Ind}(\gamma, a)\operatorname{ord}_a(f) \\
>    &\quad + \sum_{b \in P} \operatorname{Ind}(\gamma, b)\operatorname{ord}_b(f).
>    \end{aligned}
>    $$
>
>    とくに内部で巻き数$1$・外部で$0$の閉曲線では、内部の零点個数（重複度込み）$N_0$と極の個数（位数込み）$N_\infty$に対し
>
>    $$
>    \frac{1}{2\pi i}\int_\gamma \frac{f'(z)}{f(z)}\,dz = N_0 - N_\infty.
>    $$
>
> 2. **像曲線の巻き数と偏角変化**：$\Gamma := f \circ \gamma\colon [t_0, t_1] \to \mathbb{C} \setminus \{0\}$は原点を通らない区分的$C^1$級閉曲線であり、連続かつ区分的$C^1$級な偏角の持ち上げ$\theta\colon [t_0, t_1] \to \mathbb{R}$（$f(\gamma(t)) = |f(\gamma(t))|e^{i\theta(t)}$、$2\pi\mathbb{Z}$差を除き一意）の増分$\Delta_\gamma\arg f := \theta(t_1) - \theta(t_0)$に対し、
>
>    $$
>    \begin{aligned}
>    \frac{1}{2\pi i}\int_\gamma \frac{f'(z)}{f(z)}\,dz
>    &= \operatorname{Ind}(f \circ \gamma, 0) \\
>    &= \frac{1}{2\pi}\Delta_\gamma \arg f.
>    \end{aligned}
>    $$

**証明.** **(1)** <!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->(2)より$f'/f$は$\Omega \setminus S$上正則、各$c \in S$の留数は$\operatorname{ord}_c(f)$である。<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->（留数定理）を適用し$2\pi i$で割れば、$S = Z_f \cup P$（互いに素）から(1)を得る。

**(2)** $\gamma$の各$C^1$小区間上で$f$は正則（<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)より$f'$は連続）ゆえ、<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (2)の証明中で示した連鎖律により$\Gamma = f \circ \gamma$は区分的$C^1$級で$\Gamma'(t) = f'(\gamma(t))\gamma'(t)$、さらに$\Gamma(t) \ne 0$、$\Gamma(t_0) = \Gamma(t_1)$である。線積分と巻き数の定義（<!--ref:residues#def-9-3|第{n}章 定義 {n}.3-->[第9章 定義 9.3](./ch09-laurent-series-and-residues.md#def-9-3)<!--/ref-->）より、
$$
\begin{aligned}
\frac{1}{2\pi i}\int_\gamma \frac{f'(z)}{f(z)}\,dz
&= \frac{1}{2\pi i}\int_{t_0}^{t_1} \frac{\Gamma'(t)}{\Gamma(t)}\,dt \\
&= \operatorname{Ind}(\Gamma, 0)
\end{aligned}
$$
となり、<!--ref:residues#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-laurent-series-and-residues.md#lem-9-1)<!--/ref--> (2)から$\operatorname{Ind}(\Gamma, 0) = \frac{1}{2\pi}\Delta_\gamma\arg f$を得る。$\blacksquare$

<!--ref:argument-products#thm-10-1|定理 {n}.1-->[定理 10.1](#thm-10-1)<!--/ref-->の仮定が破れる例外を確認しておこう。
- **$f \equiv 0$**：零点が孤立せず$f'/f$も偏角も定義できない。
- **$\gamma$上の零点・極**：$f(z) = z - 1$や$\frac{1}{z - 1}$と$\gamma = C(0, 1)$では$z = 1$で被積分関数が発散し、線積分も連続偏角変化も**未定義**となる<!--mn:mn-10-3-->。
- **単連結性欠如・一般の巻き数**：円環$A(0; \frac{1}{2}, 2)$上の$f(z) = z$と$C(0, 1)$では領域内に零点も極もないのに左辺が$1$になる。また時計回りや$2$重巻きでは各寄与に$\operatorname{Ind}(\gamma, \cdot)$が掛かる。

::: margin mn-10-3 | 境界迂回の具体計算 | 線積分も連続偏角変化も**未定義**となる
境界上の零点を外側・内側へわずかに避けたときの積分値の跳びは<!--ex:argument-products#exr-10-1|問題 {n}.1-->[問題 10.1](../exercises/ex10.md#exr-10-1)<!--/ex-->で計算します。
:::

具体例として相異なる実数$a, b$に対する$f(z) := \frac{(z - a)^2}{z - b}$（$\Omega = \mathbb{C},\ \gamma = C(0, 1)$）を見る。$z = a$が$2$位の零点、$z = b$が$1$位の極であり（$a = b$なら約分で$z - a$に退化）、$|a|, |b| \ne 1$では$\operatorname{Ind}(f \circ C(0, 1), 0) = N_0 - N_\infty$が$4$通りに決まる：$|a| < 1 < |b|$で$+2$、$|a|, |b| < 1$で$+1$、$|b| < 1 < |a|$で$-1$、$|a|, |b| > 1$で$0$。境界$|a| = 1$または$|b| = 1$では未定義となり、そこを境に巻き数が跳ぶ。

<a id="fig-10-01"></a>
::: figure fig-10-01 対話型図解 10.1：偏角の原理の巻き数カウンタ
1. $a = 0.4$（内側）、$b = -1.6$（外側）に置き、$f(z) = \frac{(z - a)^2}{z - b}$の像曲線が原点を反時計回りに$2$周（$\Delta\arg f = 4\pi$）することを確かめよう。
2. 極$b$を$-1.6$から$-0.5$へ単位円内へ入れ、$b = -1$で未定義となった後に巻き数が$+2$から$+1$へ$1$減る理由を<!--ref:argument-products#thm-10-1|定理 {n}.1-->[定理 10.1](#thm-10-1)<!--/ref-->から説明しよう。
3. 零点$a$を$0.4$から$1.6$へ出し、$a = 1$を跨ぐ瞬間に巻き数が$+1$から$-1$へ$2$だけ跳ぶ様子を確かめよう。
:::

::: tip ここを覚えておこう（後の章への伏線）：偏角の原理が$\zeta(s)$の非自明零点を数える
<!--ref:argument-products#thm-10-1|定理 {n}.1-->[定理 10.1](#thm-10-1)<!--/ref-->は<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の**リーマン＝フォン・マンゴルトの零点個数公式**$N(T) = \frac{T}{2\pi}\log\frac{T}{2\pi e} + O(\log T)$の心臓部です。$\xi(s)$は極を持たないため、$T > 0$が零点の虚部と一致せず境界上に零点がない長方形に限れば、上半平面の正の高さ$T$まで（$0 < \operatorname{Im}(s) \le T$）の臨界帯を囲む長方形に沿う$\xi(s)$の偏角変化$\frac{1}{2\pi}\Delta \arg\xi$がそのまま内部の非自明零点総数$N(T)$を返します。

境界上に零点・極が乗った場合の扱いには、本書で使う**3通りの操作**を区別しておきましょう：
1. **境界を内側・外側へずらす比較**：<!--ex:argument-products#exr-10-1|問題 {n}.1-->[問題 10.1](../exercises/ex10.md#exr-10-1)<!--/ex-->のように半径を$1 - \varepsilon$から$1 + \varepsilon$へ動かして跳びの大きさを調べる操作。
2. **計数関数$N(T)$での半整数規約**：<!--ref:zeros#sec-17-3|第{n}章 §{n}.3-->[第17章 §17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#sec-17-3)<!--/ref-->のように境界に零点が乗る高さ$T$では片側極限の平均$\frac{1}{2}(N(T+) + N(T-))$と定める規約。
3. **零点のない高さ$T_*$の選択**：<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->〜<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の明示公式で$-\frac{\zeta'(s)}{\zeta(s)}$を積分する際、<!--ref:perron-distributions#sec-26-2|第{n}章 §{n}.2-->[第26章 §26.2](./ch26-perron-formula-and-horizontal-contours.md#sec-26-2)<!--/ref-->のようにあらかじめ零点を通らない水平高さ$T_*$を隙間から選び出す操作（この留数計算自体も<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->の直接の延長にあります）。
:::

---

<a id="sec-10-3"></a>
## §10.3 ルーシェの定理――犬の散歩と解析接続の安定性

::: prereq
### ML評価 | <!--ref:cauchy-integral#lem-7-1|第{n}章 §{n}.1 補題 {n}.1-->[第7章 §7.1 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->
曲線像上の上界と弧長による積分の絶対値評価。

### 巻き数の整数性 | <!--ref:residues#lem-9-1|第{n}章 §{n}.3 補題 {n}.1-->[第9章 §9.3 補題 9.1](./ch09-laurent-series-and-residues.md#lem-9-1)<!--/ref-->
原点を通らない区分的$C^1$級閉曲線の巻き数が常に整数であること。

### 偏角の原理 | <!--ref:argument-products#thm-10-1|§{n}.2 定理 {n}.1-->[§10.2 定理 10.1](#thm-10-1)<!--/ref-->
コンパクト部分集合内での零点の有限性（<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->）と対数微分の周回積分による零点計数。
:::

$5$次方程式$z^5 + 3z^2 + 1 = 0$の根を$1$つずつ求めずに、単位円板$D(0, 1)$の中に何個あるかを知りたい。実はこれは一瞬で分かる。$|z| = 1$上で
$$
\begin{aligned}
|3z^2| &= 3, \\
|z^5 + 1| &\le |z|^5 + 1 = 2 < 3
\end{aligned}
$$
だからである。なぜこれだけで「$z^5 + 3z^2 + 1$の単位円内の零点個数は、主役$3z^2$の零点個数（$z = 0$が重複度$2$）と同じちょうど$2$個」と言えるのだろうか。

有名な**犬の散歩の例え**を思い浮かべよう<!--mn:mn-10-4-->。飼い主が点$w = f(z)$、犬が点$w' = f(z) + g(z)$を表し、両者を結ぶリードの長さが$|g(z)|$、飼い主と街灯（原点$0$）の距離が$|f(z)|$である。もし境界$\gamma$上のどの位置でもリードの長さ$|g(z)|$が街灯までの距離$|f(z)|$より真に短ければ、犬は絶対に街灯にたどり着けない（原点を通過できない）！ それどころか、リードの長さを$t \in [0, 1]$で$0$から$1$まで連続的に伸ばした軌道$f_t(z) = f(z) + t g(z)$の巻き数は連続に変わり、しかも**整数値しかとれない**から途中で$1$回も跳べない。こうして$t = 0$（飼い主の巻き数）と$t = 1$（犬の巻き数）が一致し、**ウジェーヌ・ルーシェ**（Eugène Rouché）の**ルーシェの定理**（Rouché's theorem）が得られる。

::: margin mn-10-4 | リードの長さと街灯からの距離 | 犬の散歩の例え
実はより対称に「$2$人の人が原点から見て常に反対側の方向へ横切らない（$|f(z) - h(z)| < |f(z)| + |h(z)|$）」という条件だけでも同じ結論が成り立ちます（<!--ex:argument-products#exr-10-2|問題 {n}.2-->[問題 10.2](../exercises/ex10.md#exr-10-2)<!--/ex-->）。
:::

<a id="thm-10-2"></a>
> **定理 10.2（ルーシェの定理）**
> 単連結領域$\Omega \subset \mathbb{C}$上で正則な$2$関数$f, g$と$\Omega$内の区分的$C^1$級閉曲線$\gamma\colon [t_0, t_1] \to \Omega$（像$\gamma^* := \gamma([t_0, t_1])$）が次を満たすとする：
>
> 1. **境界上の支配条件**：すべての$z \in \gamma^*$に対し$|g(z)| < |f(z)|$。
> 2. **零点の有限性**：$\Omega$における零点集合$Z_f$と$Z_{f+g}$がともに有限集合である（開集合$U$上で正則な$f, g$を$\overline{\Omega} \subset U$なる有界単連結領域$\Omega$へ制限すれば、条件(1)より$f, f + g \not\equiv 0$ゆえ<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](#lem-10-1)<!--/ref-->(1)から自動成立する）。
>
> このとき$f$も$f + g$も$\gamma^*$上に零点を持たず、
>
> $$
> \begin{aligned}
> &\sum_{a \in Z_f} \operatorname{Ind}(\gamma, a)\operatorname{ord}_a(f) \\
> &\qquad = \sum_{b \in Z_{f+g}} \operatorname{Ind}(\gamma, b)\operatorname{ord}_b(f + g).
> \end{aligned}
> $$
>
> とくに、開集合$U$上正則な$f, g$と閉円板$\overline{D(z_0, r)} \subset U$（または閉長方形$R \subset U$）の正向き境界$\gamma$上で$|g(z)| < |f(z)|$ならば、$f$と$f + g$は内部に**重複度込みで同数の零点**を持つ。

**証明.** $t \in [0, 1]$に対し$f_t(z) := f(z) + tg(z)$とおく。

**境界上の非零性.** コンパクト集合$\gamma^*$上で連続な$|f| - |g|$は条件(1)より正の最小値$m_0 > 0$をとる。よってすべての$(t, z) \in [0, 1] \times \gamma^*$で
$$
\begin{aligned}
|f_t(z)| &\ge |f(z)| - t|g(z)| \\
&\ge |f(z)| - |g(z)| \ge m_0 > 0
\end{aligned}
$$
となり、$f_t$は$\gamma^*$上に零点を持たない（とくに$f, f + g$は恒等的に零でない）。

**巻き数の連続性と定数性.** 各$t \in [0, 1]$に対し
$$
I(t) := \frac{1}{2\pi i}\int_\gamma \frac{f_t'(z)}{f_t(z)}\,dz
= \operatorname{Ind}(f_t \circ \gamma, 0)
$$
とおくと、<!--ref:residues#lem-9-1|補題 {n}.1-->[補題 9.1](./ch09-laurent-series-and-residues.md#lem-9-1)<!--/ref--> (1)より**すべての$t \in [0, 1]$で$I(t) \in \mathbb{Z}$**である<!--mn:mn-10-5-->。

::: margin mn-10-5 | 中間の$t$での有限性不要 | すべての$t \in [0, 1]$で$I(t) \in \mathbb{Z}$
中間の$t \in (0, 1)$では偏角の原理を使わず、$f_t \circ \gamma$の巻き数が整数であることだけを用います。したがって中間の$f_t$に零点有限性を仮定する必要はありません。
:::

写像$(t, z) \mapsto \frac{f_t'(z)}{f_t(z)} = \frac{f'(z) + tg'(z)}{f(z) + tg(z)}$はコンパクト集合$[0, 1] \times \gamma^*$上で連続（分母は非零）ゆえ一様連続である。よって任意の$\varepsilon > 0$に対しある$\delta > 0$が存在し、$|t - s| < \delta$ならすべての$z \in \gamma^*$で$\left|\frac{f_t'(z)}{f_t(z)} - \frac{f_s'(z)}{f_s(z)}\right| < \varepsilon$。<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)のML評価より
$$
|I(t) - I(s)| \le \frac{L(\gamma)}{2\pi}\varepsilon
$$
となるから、$I\colon [0, 1] \to \mathbb{Z}$は連結区間$[0, 1]$上の連続な整数値関数ゆえ定数であり、$I(0) = I(1)$である。

**両端への適用.** $f$と$f + g$へ条件(2)のもとで<!--ref:argument-products#thm-10-1|定理 {n}.1-->[定理 10.1](#thm-10-1)<!--/ref-->(1)を適用すれば、$I(0) = I(1)$から主張の等式を得る。閉円板$\overline{D(z_0, r)} \subset U$（または閉長方形$R \subset U$）では、少し広げた有界単連結領域$\Omega$（$\overline{\Omega} \subset U$）をとれば条件(2)が自動成立し、内部で巻き数$1$・外部で$0$より零点個数が一致する。$\blacksquare$

境界の通過条件に関する$2$つの反例と、$2$つの強力な応用を押さえておこう。
- **等号の破綻**：$C(0, 1)$上で$f(z) = z,\ g(z) = -1$は$|g| = |f| = 1$だが、$f$は$D(0, 1)$内に零点$1$個、$f + g = z - 1$は境界$z = 1$に零点があり内部に$0$個である。
- **途中の境界通過**：$C(0, 1)$上で$f(z) = 2z - 1$（内部に零点$\frac{1}{2}$）と$h(z) = z - 2$（内部に$0$個）を結ぶ$f_t(z) = (1 - t)f(z) + th(z) = (2 - t)z - (1 + t)$を解くと零点は$z(t) = \frac{1 + t}{2 - t}$となり、$0 \le t < \frac{1}{2}$では$|z(t)| < 1$で円内に留まるが、ちょうど$t = \frac{1}{2}$で$z\!\left(\frac{1}{2}\right) = \frac{3/2}{3/2} = 1 \in C(0, 1)$を通過し、$\frac{1}{2} < t \le 1$では$z(t) > 1$と外へ出ていく。
- **多項式の根分布**：冒頭の$P(z) = z^5 + 3z^2 + 1$は$|z| = 1$で$|z^5 + 1| \le 2 < 3 = |3z^2|$ゆえ$D(0, 1)$内に$2$個、$|z| = 2$で$|3z^2 + 1| \le 13 < 32 = |z^5|$ゆえ$D(0, 2)$内に$5$個の零点を持つ。したがって円環$1 < |z| < 2$にはちょうど$3$個ある。
- **代数学の基本定理の即座の証明**：$n \ge 1$次多項式$P(z) = a_n z^n + \sum_{k=0}^{n - 1} a_k z^k$（$a_n \ne 0$）に対し$M := \sum_{k=0}^{n - 1}|a_k|$とし、$R > \max\bigl(1, \frac{M}{|a_n|}\bigr)$をとれば、$C(0, R)$上で$|P(z) - a_n z^n| \le MR^{n - 1} < |a_n|R^n$。<!--ref:argument-products#thm-10-2|定理 {n}.2-->[定理 10.2](#thm-10-2)<!--/ref-->より$P$は$D(0, R)$内に重複度込みでちょうど$n$個の零点を持つ！

ルーシェの定理の最大の威力は「正則関数列が広義一様収束するとき、恒等的に零でない極限関数の孤立零点のまわりでは重複度込みの零点個数が十分大きい番号で安定し、さらに単射な正則関数列の極限は単射または定数関数に限られる（**フルヴィッツの定理**、<!--ex:argument-products#exr-10-4|問題 {n}.4-->[問題 10.4](../exercises/ex10.md#exr-10-4)<!--/ex-->）」ことにある。また正則関数が値の近傍を何重に覆うか（**局所$m$対$1$性と開写像定理**、<!--ex:argument-products#exr-10-3|問題 {n}.3-->[問題 10.3](../exercises/ex10.md#exr-10-3)<!--/ex-->）も直ちに従う。

::: tip ここを覚えておこう（後の章への伏線）：「何個あるか」から「零点そのもので関数を組む」へ
偏角の原理とルーシェの定理は、領域内の**零点の総個数**（上の$P(z) = z^5 + 3z^2 + 1$では円内に$2$個・円環に$3$個、<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->では零点個数$N(T)$）とその安定性を教えます。しかし個数計数用の積分$\frac{1}{2\pi i}\int_\gamma \frac{f'(z)}{f(z)}\,dz$（境界$1$周の偏角変化）が返すのは重複度込みの「合計何個あるか」だけであり、零点の正確な座標――たとえば同じ高さ$\gamma > 0$に並ぶ左右対称な一対の単純零点$\frac{3}{4} + i\gamma, \frac{1}{4} + i\gamma$と、臨界線上の$2$重零点$\frac{1}{2} + i\gamma$（どちらも合計$2$個）の区別――までは、この計数用積分だけでは決まりません。

他方で、多項式が根をすべて並べて因数分解できるのと同じように、**無限個の零点の一覧から元の関数を無限積として組み立て直す**ことはできるでしょうか。次の<!--ch:infinite-products-->[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->ではこの逆問題を$\sin(\pi z)$で解き明かし、第II部を締めくくったうえで、<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->〜<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->の$\Gamma(s)$・$\xi(s)$のアダマール分解へと進み、<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の零点計数で本章の定理と合流します。
:::

---

<a id="sec-10-4"></a>
## §10.4 演習問題

---

<a id="col-10-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――シュトゥルムの代数根計数からコーシー・ルーシェの幾何へ
#### 1. 実根を数える手法と、閉曲線で複素根を数えるコーシーの定理

方程式を解かずに指定領域内の根の個数を決定する問題は、19世紀前半の重要な主題であった。両端$a, b$が根でない実数区間$(a, b)$内の実根個数については、**シャルル・フランソワ・シュトゥルム**（Charles François Sturm）が1829年に発表した定理（多項式列の符号変化を両端で比較する代数的計数法）が知られていた。

一方、複素平面上の閉曲線内部の複素根（虚根を含む根）の個数を境界の偏角変化から数える定理は、コーシーに帰される定理として1830年代に議論された。1836年、リウヴィル創刊の『純粋および応用数学誌』第$1$巻に、シュトゥルムとリウヴィルは共著論文『方程式の虚根に関するコーシー氏の定理の証明』（[`[StuL1836]`](../references/bibliography.md#bib-stul1836)）を発表し、同巻にシュトゥルム単独の『同じ定理の別証明』（[`[Stu1836]`](../references/bibliography.md#bib-stu1836)）が続いた。

#### 2. 1836年論文の位置づけと、ルーシェの1862年論文

これら$2$編の一次資料から、閉曲線による複素根の計数定理が**コーシーに帰されるもの**として扱われていたこと、またシュトゥルムが続報（[`[Stu1836]`](../references/bibliography.md#bib-stu1836)）で偏角変化だけでなく多項式の因数分解による別証も与えたことが確認できる。「内部を解かず境界の情報から根の個数を読み取る」という問題意識が1830年代のフランスで代数的・幾何学的双方から検証されていたのである。

その後、ルーシェが1862年の論文（[`[Rou1862]`](../references/bibliography.md#bib-rou1862)）で境界支配条件$|g| < |f|$による零点数の不変性（<!--ref:argument-products#thm-10-2|定理 {n}.2-->[定理 10.2](#thm-10-2)<!--/ref-->）を発表し、現代の複素解析における標準道具として確立された（現代的な再構成のもとで、偏角の原理は有理型関数の留数定理、ルーシェの定理は連続な整数値関数の定数性から簡潔に導かれている）。
:::
