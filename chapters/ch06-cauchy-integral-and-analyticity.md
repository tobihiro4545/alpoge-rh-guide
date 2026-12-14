# 第<!--chnum:cauchy-integral-->6<!--/chnum-->章 複素線積分とコーシーの積分公式——特異点を避けて積分路を自由に動かす

<!--ch:complex-powers-->[第5章](./ch05-holomorphic-and-complex-powers.md)<!--/ch-->では、複素微分可能性とコーシー＝リーマンの方程式を定義し、べき級数と複素べき$n^{-s}$を手に入れた。しかし、ゼータ関数を$s = 1$の壁の向こう側へ運び、さらに先の章で積分路を縦横に動かして零点を数え上げるためには、**複素平面の曲線に沿った積分**の理論が不可欠になる。

実数直線上の積分は始点から終点までの1通りの道しか持たないが、2次元の複素平面では「どの道を通るか」に無限の自由がある。驚くべきことに、被積分関数が正則である領域の内側では、**特異点を跨がない限り積分路をどう変形しても積分の値は一切変わらない（コーシーの積分定理）**。さらにそれどころか、閉曲線の周囲での値を知るだけで内部の任意の点の値が1本の積分で再現され（**コーシーの積分公式**）、その結果として「たった1回複素微分可能なだけで、自動的に無限回微分でき、局所的にべき級数へ展開できる」という驚異的な性質が一気に証明される。

---

<a id="sec-6-1"></a>
## §6.1 複素線積分とグルサの補題——三角形の周回積分はなぜゼロになるのか

::: prereq
### 定義 5.1・定義 5.2（開集合・領域・正則関数） | <!--ref:complex-powers#def-5-2|第{n}章 §{n}.1 定義 {n}.2-->[第5章 §5.1 定義 5.2](./ch05-holomorphic-and-complex-powers.md#def-5-2)<!--/ref-->
領域の定義と正則関数の定義。

### 命題 5.2・定理 5.4（複素指数関数と複素対数の枝） | <!--ref:complex-powers#thm-5-4|第{n}章 §{n}.4 定理 {n}.4-->[第5章 §5.4 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref-->
$\exp(z)$の周期性と、スリット平面および半直線を除いた領域上の複素対数の枝の存在。
:::

実数上のリーマン積分を複素平面の曲線上に拡張しよう。実変数$t \in [a, b]$の複素数値関数$\phi(t) = u(t) + iv(t)$（$u, v$は区間$[a, b]$上で区分的連続な実数値関数）の積分は、実部と虚部を別々に積分して
$$
\int_a^b \phi(t)\,dt := \int_a^b u(t)\,dt + i\int_a^b v(t)\,dt
$$
と定義する。すると積分の線形性に加え、次の基本不等式（複素積分の三角不等式）が成り立つ：
$$
\left\lvert \int_a^b \phi(t)\,dt\right\rvert \le \int_a^b \lvert \phi(t)\rvert\,dt.
$$
念のため1行で確かめておこう。$I := \int_a^b \phi(t)\,dt$とおくとき、$I = 0$なら自明であり、$I \ne 0$なら偏角を揃える単位複素数$\alpha := \frac{\overline{I}}{\lvert I\rvert}$（$\lvert \alpha\rvert = 1$かつ$\alpha I = \lvert I\rvert \in \mathbb{R}$）を掛けて実部をとると、
$$
\begin{aligned}
\left\lvert \int_a^b \phi(t)\,dt\right\rvert
&= \alpha \int_a^b \phi(t)\,dt = \operatorname{Re}\int_a^b \alpha\phi(t)\,dt \\
&= \int_a^b \operatorname{Re}\bigl(\alpha\phi(t)\bigr)\,dt \le \int_a^b \lvert \alpha\phi(t)\rvert\,dt = \int_a^b \lvert \phi(t)\rvert\,dt
\end{aligned}
$$
となる。この「偏角を回転させて実部へ落とす」技巧は複素解析で頻繁に使うので覚えておくとよい。

<a id="def-6-1"></a>
> **定義 6.1（区分的$C^1$級曲線・弧長・複素線積分）**
> 1. 有界閉区間$[a, b]\ (a < b)$上の連続写像$\gamma\colon [a, b] \to \mathbb{C}$について、分割$a = t_0 < t_1 < \dots < t_m = b$が存在し、各小区間$[t_{j-1}, t_j]$上で$\gamma$の制限が$C^1$級（両端点では片側導関数が存在し連続）であるとき、$\gamma$を**区分的$C^1$級曲線**（piecewise $C^1$ curve）という。このとき$\gamma$の**弧長**（arc length）を
>
>    $$
>    L(\gamma) := \int_a^b \lvert \gamma'(t)\rvert\,dt = \sum_{j=1}^m \int_{t_{j-1}}^{t_j} \lvert \gamma'(t)\rvert\,dt
>    $$
>
>    と定める。さらに$\gamma(a) = \gamma(b)$のとき$\gamma$を**閉曲線**（closed curve）または**周回路**（contour）という。
> 2. 曲線$\gamma\colon [a, b] \to \mathbb{C}$の像（集合$\gamma([a, b])$）を含む集合上で定義された連続関数$f$に対して、$\gamma$に沿う$f$の**複素線積分**（complex line integral）を
>
>    $$
>    \begin{aligned}
>    \int_\gamma f(z)\,dz
>    &:= \int_a^b f\bigl(\gamma(t)\bigr)\gamma'(t)\,dt \\
>    &= \sum_{j=1}^m \int_{t_{j-1}}^{t_j} f\bigl(\gamma(t)\bigr)\gamma'(t)\,dt
>    \end{aligned}
>    $$
>
>    と定義する。
> 3. 代表的な曲線として、$z_1, z_2 \in \mathbb{C}$を結ぶ線分$[z_1, z_2]$（$\gamma(t) = (1-t)z_1 + t z_2,\ t \in [0, 1]$）、正の向き（反時計回り）の円周$C(z_0, r)$（$\gamma(t) = z_0 + r e^{it},\ t \in [0, 2\pi]$）、および3頂点$z_1, z_2, z_3$の張る閉三角形$\Delta$の正の向きの境界$\partial\Delta := [z_1, z_2] + [z_2, z_3] + [z_3, z_1]$をよく用いる<!--mn:mn-6-1-->。
>
> ::: margin mn-6-1 | 記法の補足 | 境界$\partial\Delta := [z_1, z_2] + [z_2, z_3] + [z_3, z_1]$
> 2つの曲線$\gamma_1\colon [a_1, b_1] \to \mathbb{C}$と$\gamma_2\colon [a_2, b_2] \to \mathbb{C}$が$\gamma_1(b_1) = \gamma_2(a_2)$を満たすとき、順に辿る連結曲線を$\gamma_1 + \gamma_2$と書き、向きを逆にした曲線を$-\gamma$（パラメータ$t \mapsto \gamma(a+b-t)$）と書きます。
>
> また実線の積分と異なり、複素線積分$\int_\gamma f(z)\,dz$には重み$\gamma'(t)$が掛かっています（1形式の積分です）。
> :::

<a id="lem-6-1"></a>
> **補題 6.1（複素線積分の基本性質・原始関数・ML評価）**
> 区分的$C^1$級曲線$\gamma\colon [a, b] \to \mathbb{C}$とその像の上で連続な関数$f, g$に対して、次が成り立つ。
>
> 1. **線形性・連結・逆向き・パラメータ変換不変性**：任意の$\alpha, \beta \in \mathbb{C}$に対して$\int_\gamma (\alpha f + \beta g)\,dz = \alpha\int_\gamma f\,dz + \beta\int_\gamma g\,dz$が成り立つ。また$\int_{\gamma_1 + \gamma_2} f\,dz = \int_{\gamma_1} f\,dz + \int_{\gamma_2} f\,dz$、$\int_{-\gamma} f\,dz = -\int_\gamma f\,dz$であり、微分可能な全単射$\tau\colon [c, d] \to [a, b]$（$\tau' > 0$）による向きを保つパラメータ付け替え$\widetilde{\gamma} = \gamma \circ \tau$に対して$\int_{\widetilde{\gamma}} f\,dz = \int_\gamma f\,dz$である。
> 2. **原始関数による微積分学の基本定理**：開集合$\Omega \supset \gamma([a, b])$上で正則な関数$F$が$F'(z) = f(z)\ (\forall z \in \Omega)$を満たすとき（このような$F$を$f$の**原始関数**、antiderivativeという）、
>
>    $$
>    \int_\gamma f(z)\,dz = F\bigl(\gamma(b)\bigr) - F\bigl(\gamma(a)\bigr)
>    $$
>
>    が成り立つ。とくに$\gamma$が閉曲線ならば$\int_\gamma f(z)\,dz = 0$である。
> 3. **円周上のべき積分**：任意の$z_0 \in \mathbb{C}$、$r > 0$、および整数$n \in \mathbb{Z}$に対して、正の向きの円周$C(z_0, r)$上で
>
>    $$
>    \int_{C(z_0, r)} (z - z_0)^n\,dz = \begin{cases} 2\pi i & (n = -1), \\ 0 & (n \in \mathbb{Z} \setminus \{-1\}). \end{cases}
>    $$
>
> 4. **ML評価（M-L inequality）**：曲線$\gamma$上のすべての点$z \in \gamma([a, b])$で$\lvert f(z)\rvert \le M$が成り立つならば、
>
>    $$
>    \left\lvert \int_\gamma f(z)\,dz\right\rvert \le M L(\gamma)
>    $$
>
>    が成り立つ。とくに連続関数列$\{f_n\}$が像$\gamma([a, b])$上で$f$に一様収束するならば、$\lim_{n\to\infty}\int_\gamma f_n(z)\,dz = \int_\gamma f(z)\,dz$（項別積分）が成り立つ。

**証明.** **(1)** 積分の線形性と置換積分$\int_c^d f(\gamma(\tau(u)))\gamma'(\tau(u))\tau'(u)\,du = \int_a^b f(\gamma(t))\gamma'(t)\,dt$（小区間ごと）から直ちに従う。

**(2)** 各小区間$[t_{j-1}, t_j]$上で合成関数$t \mapsto F(\gamma(t))$は連続かつ微分の連鎖律（定義より$F(\gamma(t+h)) - F(\gamma(t)) = F'(\gamma(t))(\gamma(t+h) - \gamma(t)) + o(\lvert h\rvert)$を実部・虚部ごとに見ればよい）によって微分可能で、導関数は$F'(\gamma(t))\gamma'(t) = f(\gamma(t))\gamma'(t)$となる。よって微積分学の基本定理を実部・虚部ごとに適用して$\int_{t_{j-1}}^{t_j} f(\gamma(t))\gamma'(t)\,dt = F(\gamma(t_j)) - F(\gamma(t_{j-1}))$を得、$j = 1, \dots, m$について足し合わせると中間項が打ち消し合って$F(\gamma(b)) - F(\gamma(a))$となる。

**(3)** $\gamma(t) = z_0 + re^{it}\ (t \in [0, 2\pi])$とおくと$\gamma'(t) = ire^{it}$である。$n \ne -1$のときは$(z - z_0)^n$の原始関数$\frac{(z - z_0)^{n+1}}{n+1}$が$\mathbb{C} \setminus \{z_0\}$全体で存在するため(2)より積分は$0$になる（直接$\int_0^{2\pi} r^n e^{int} \cdot ire^{it}\,dt = \left[\frac{r^{n+1}e^{i(n+1)t}}{n+1}\right]_0^{2\pi} = 0$と計算してもよい）。$n = -1$のときは
$$
\int_{C(z_0, r)} \frac{dz}{z - z_0} = \int_0^{2\pi} \frac{ire^{it}}{re^{it}}\,dt = i\int_0^{2\pi} dt = 2\pi i
$$
となる。

**(4)** 上で証明した複素積分の三角不等式を各小区間$[t_{j-1}, t_j]$に適用すると、
$$
\begin{aligned}
\left\lvert \int_\gamma f(z)\,dz\right\rvert
&\le \sum_{j=1}^m \left\lvert \int_{t_{j-1}}^{t_j} f(\gamma(t))\gamma'(t)\,dt\right\rvert \\
&\le \sum_{j=1}^m \int_{t_{j-1}}^{t_j} \lvert f(\gamma(t))\rvert\lvert \gamma'(t)\rvert\,dt \\
&\le M\sum_{j=1}^m \int_{t_{j-1}}^{t_j} \lvert \gamma'(t)\rvert\,dt = M L(\gamma)
\end{aligned}
$$
を得る。また$\varepsilon_n := \sup_{z \in \gamma([a, b])}\lvert f_n(z) - f(z)\rvert \to 0$ならば$\left\lvert \int_\gamma f_n\,dz - \int_\gamma f\,dz\right\rvert \le \varepsilon_n L(\gamma) \to 0$となる。$\blacksquare$

<!--ref:cauchy-integral#lem-6-1|補題 {n}.1-->[補題 6.1](#lem-6-1)<!--/ref--> (3)から、$\int_{\lvert z\rvert = r} \frac{dz}{z} = 2\pi i \ne 0$であることが分かった。つまり**囲んだ領域の中に「$1/z$のような特異点」があれば、閉曲線上の積分は$0$にはならない**。では逆に、領域の内部がくまなく正則で特異点が1つもなければ、どんな閉曲線で積分しても必ず$0$になるのではないか？——これが複素解析最大の柱である**コーシーの積分定理**である。

かつて**オーギュスタン＝ルイ・コーシー**（Augustin-Louis Cauchy）は、この定理をグリーンの定理（すなわち「$f'(z)$の連続性」を仮定した上での偏微分交換）によって証明した。しかし後に**エドゥアール・グルサ**（Édouard Goursat）は、三角形を4等分して無限に縮めていくだけで、**「$f'(z)$の連続性」すら仮定せず正則関数の定義だけから**次の基本補題が成り立つことを鮮やかに示した（[`[Gou1900]`](../references/bibliography.md#bib-gou1900)）。さらに後のコーシーの積分公式のために、「ただ1点$p$を除いて正則で、点$p$では連続である」という場合にも成り立つ拡張版を一緒に証明しておこう。

<a id="thm-6-1"></a>
> **定理 6.1（グルサの補題と1点例外版）**
> 1. **グルサの補題**（Goursat's lemma）：開集合$\Omega \subset \mathbb{C}$上で正則な関数$f\colon \Omega \to \mathbb{C}$と、閉三角形$\Delta$（3頂点$z_1, z_2, z_3$の凸包）であって$\Delta \subset \Omega$を満たすものに対して、
>
>    $$
>    \int_{\partial\Delta} f(z)\,dz = 0
>    $$
>
>    が成り立つ。
> 2. **1点例外版**：開集合$\Omega$内のある点$p \in \Omega$に対して、$f$が$\Omega$上で連続であり、かつ$\Omega \setminus \{p\}$上で正則であるとする。このときも$\Delta \subset \Omega$を満たすすべての閉三角形$\Delta$に対して$\int_{\partial\Delta} f(z)\,dz = 0$が成り立つ。

**証明.** **(1)** 三角形$\Delta_0 := \Delta$の周長を$L_0 := L(\partial\Delta_0)$とおき、$I_0 := \int_{\partial\Delta_0} f(z)\,dz$とおく。$\Delta_0$の3辺の中点を結んで4つの合同な小三角形$\Delta_0^{(1)}, \Delta_0^{(2)}, \Delta_0^{(3)}, \Delta_0^{(4)}$に分割すると、内部に追加された3本の中点線分はいずれも隣り合う小三角形の境界で逆向きに2回ずつ辿られて相殺するため、
$$
I_0 = \sum_{j=1}^4 \int_{\partial\Delta_0^{(j)}} f(z)\,dz
$$
が成り立つ。よって三角不等式から、4つの小三角形の中に少なくとも1つ、$\left\lvert \int_{\partial\Delta_0^{(j)}} f(z)\,dz\right\rvert \ge \frac{\lvert I_0\rvert}{4}$を満たすものが存在する。これを$\Delta_1$と名づける。この操作を帰納的に繰り返すと、減少列$\Delta_0 \supset \Delta_1 \supset \Delta_2 \supset \cdots$であって、各$n \ge 0$に対し
$$
\begin{aligned}
L(\partial\Delta_n) &= \frac{L_0}{2^n}, \qquad \operatorname{diam}(\Delta_n) = \frac{\operatorname{diam}(\Delta_0)}{2^n}, \\
\left\lvert \int_{\partial\Delta_n} f(z)\,dz\right\rvert &\ge \frac{\lvert I_0\rvert}{4^n}
\end{aligned}
$$
を満たすものが得られる（$\operatorname{diam}(\Delta_n) := \sup_{z, w \in \Delta_n}\lvert z - w\rvert$は最大辺の長さである）。

各$\Delta_n$は空でない有界閉集合（コンパクト集合）であり、直径が$0$へ収束しながら入れ子になっているため、共通部分$\bigcap_{n=0}^\infty \Delta_n$はただ1つの点$z_* \in \Delta_0 \subset \Omega$を含む<!--mn:mn-6-2-->。$f$は$z_*$で複素微分可能であるから、定義より$f(z) = f(z_*) + f'(z_*)(z - z_*) + \eta(z)(z - z_*)$（ただし$\lim_{z \to z_*}\eta(z) = 0$）と表せる。任意の$\varepsilon > 0$をとると、ある$\delta > 0$が存在して$\lvert z - z_*\rvert < \delta$（$z \in \Omega$）ならば$\lvert \eta(z)\rvert < \varepsilon$となる。十分大きい$n$を選んで$\operatorname{diam}(\Delta_n) < \delta$とすれば、すべての$z \in \Delta_n$に対して$\lvert z - z_*\rvert \le \operatorname{diam}(\Delta_n) < \delta$ゆえ$\lvert \eta(z)\rvert < \varepsilon$が成り立つ。

::: margin mn-6-2 | 位相の補足 | 共通部分$\bigcap_{n=0}^\infty \Delta_n$はただ1つの点$z_* \in \Delta_0 \subset \Omega$を含む
各$\Delta_n$から1点$a_n \in \Delta_n$を選ぶと、$\Delta_0$は有界閉集合ゆえボルツァーノ＝ワイエルシュトラスの定理から収束部分列$a_{n_k} \to z_* \in \Delta_0$がとれます。

任意の$m$に対し$k$が十分大きければ$a_{n_k} \in \Delta_m$であり$\Delta_m$は閉集合なので、極限$z_* \in \Delta_m$となります。しかも$z, w \in \bigcap \Delta_n$なら$\lvert z - w\rvert \le \operatorname{diam}(\Delta_n) \to 0$ゆえ一点のみです。
:::

ここで定数関数$1$と1次関数$z$の原始関数はそれぞれ$z$と$\frac{z^2}{2}$であるため、<!--ref:cauchy-integral#lem-6-1|補題 {n}.1-->[補題 6.1](#lem-6-1)<!--/ref--> (2)より$\int_{\partial\Delta_n} f(z_*)\,dz = 0$および$\int_{\partial\Delta_n} f'(z_*)(z - z_*)\,dz = 0$である。したがって誤差項のみが残り、<!--ref:cauchy-integral#lem-6-1|補題 {n}.1-->[補題 6.1](#lem-6-1)<!--/ref--> (4)のML評価から
$$
\begin{aligned}
\frac{\lvert I_0\rvert}{4^n}
&\le \left\lvert \int_{\partial\Delta_n} f(z)\,dz\right\rvert = \left\lvert \int_{\partial\Delta_n} \eta(z)(z - z_*)\,dz\right\rvert \\
&\le \varepsilon \cdot \operatorname{diam}(\Delta_n) \cdot L(\partial\Delta_n) = \varepsilon \cdot \frac{\operatorname{diam}(\Delta_0) L_0}{4^n}
\end{aligned}
$$
を得る。両辺に$4^n$を掛けると$\lvert I_0\rvert \le \varepsilon\,\operatorname{diam}(\Delta_0)L_0$となるが、$\varepsilon > 0$は任意であるため$I_0 = 0$が証明された。

**(2)** まず$p \notin \Delta$ならば、$\Delta \subset \Omega \setminus \{p\}$上では$f$は正則であるから(1)より直ちに$\int_{\partial\Delta} f(z)\,dz = 0$となる。次に$p \in \Delta$の場合を考える。閉三角形$\Delta$は有界閉集合ゆえ連続関数$f$は$\Delta$上で有界であり、$M := \sup_{z \in \Delta}\lvert f(z)\rvert < \infty$とおける。まず$p$が$\Delta$の頂点$z_1$に一致するとしよう（$p$が辺上にあるなら対角頂点と$p$を結び$\Delta$を2つの小三角形に、内部にあるなら3頂点と$p$を結んで3つの小三角形に分割すれば、いずれも境界の内部辺が逆向きに相殺し頂点に$p$を持つ場合へ帰着する）。任意の縮小率$\lambda \in (0, 1)$に対して、辺上の点$z_2' := (1-\lambda)z_1 + \lambda z_2$および$z_3' := (1-\lambda)z_1 + \lambda z_3$をとり、$\Delta$を小三角形$\widetilde{\Delta} := \operatorname{conv}\{z_1, z_2', z_3'\}$、および$p = z_1$を含まない2つの三角形$\Delta' := \operatorname{conv}\{z_2', z_2, z_3\}$と$\Delta'' := \operatorname{conv}\{z_2', z_3, z_3'\}$に分割する。すると内部の分割線分は相殺し、$\Delta', \Delta'' \subset \Omega \setminus \{p\}$上では(1)により積分が$0$になるため、
$$
\left\lvert \int_{\partial\Delta} f(z)\,dz\right\rvert = \left\lvert \int_{\partial\widetilde{\Delta}} f(z)\,dz\right\rvert \le M L(\partial\widetilde{\Delta}) = M \lambda L(\partial\Delta)
$$
を得る。$\lambda \in (0, 1)$は任意であるため$\lambda \to 0+$として$\int_{\partial\Delta} f(z)\,dz = 0$が従う。$\blacksquare$


---

<a id="sec-6-2"></a>
## §6.2 星形領域におけるコーシーの積分定理と周回路の連続変形

::: prereq
### 補題 5.1（領域の折れ線連結性） | <!--ref:complex-powers#lem-5-1|第{n}章 §{n}.1 補題 {n}.1-->[第5章 §5.1 補題 5.1](./ch05-holomorphic-and-complex-powers.md#lem-5-1)<!--/ref-->
領域内の任意の2点は、実軸または虚軸に平行な折れ線で結べる。

### 定理 5.4（複素対数の枝） | <!--ref:complex-powers#thm-5-4|第{n}章 §{n}.4 定理 {n}.4-->[第5章 §5.4 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref-->
複素対数の枝の正則性・一意性とスリット平面上の主値$\operatorname{Log} z$。

### 定義 6.1・補題 6.1・定理 6.1（複素線積分とグルサの補題） | <!--ref:cauchy-integral#thm-6-1|第{n}章 §{n}.1 定理 {n}.1-->[第6章 §6.1 定理 6.1](#thm-6-1)<!--/ref-->
ML評価、原始関数による積分、および閉三角形周回積分が零になるグルサの補題（1点例外版含む）。
:::

グルサの補題が手に入ると、幾何学的に見通しの良い「星形領域」の上で正則関数が必ず原始関数を持つことが直ちに導かれ、**コーシーの積分定理**が確立される。

<a id="thm-6-2"></a>
> **定理 6.2（星形領域における原始関数の存在とコーシーの積分定理）**
> 領域$\Omega \subset \mathbb{C}$が**星形領域**（star-shaped domain）であるとは、ある中心点$c \in \Omega$が存在して、任意の$z \in \Omega$に対して線分$[c, z]$全体が$\Omega$に含まれることをいう（とくに開円板・半平面・開長方形・垂直帯などの凸領域はすべて星形領域であり、スリット平面$\mathbb{C} \setminus (-\infty, 0]$も$c = 1$を中心とする星形領域である）。
>
> 星形領域$\Omega$上で正則な関数$f$（あるいは1点$p \in \Omega$を除き正則で$\Omega$上で連続な関数$f$）に対して、次が成り立つ：
>
> 1. $\Omega$上に$f$の原始関数$F$が存在する（すなわち$F$は$\Omega$上で正則であり$F'(z) = f(z)$を満たす）。
> 2. **コーシーの積分定理**（Cauchy's integral theorem）：$\Omega$内の任意の区分的$C^1$級閉曲線$\gamma$に対して、
>
>    $$
>    \int_\gamma f(z)\,dz = 0.
>    $$

**証明.** **(1)** 星形の中心$c \in \Omega$を固定し、各$z \in \Omega$に対して
$$
F(z) := \int_{[c, z]} f(w)\,dw
$$
と定義する。任意の$z_0 \in \Omega$をとり、$D(z_0, r) \subset \Omega$となる半径$r > 0$を選ぶ。任意の$z \in D(z_0, r)$に対し、線分$[z_0, z]$は円板$D(z_0, r) \subset \Omega$に含まれ、さらに星形性より$[c, z_0]$も$[c, z]$も$\Omega$に含まれる。もっと強く、$[z_0, z]$上のすべての点$w$に対して線分$[c, w]$が$\Omega$に含まれるため、3頂点$c, z_0, z$が張る閉三角形$\Delta$全体が$\Omega$にすっぽり含まれる<!--mn:mn-6-3-->。

::: margin mn-6-3 | 幾何学的確認 | 3頂点$c, z_0, z$が張る閉三角形$\Delta$全体が$\Omega$にすっぽり含まれる
閉三角形$\Delta$の任意の点は、$t \in [0, 1]$と$w \in [z_0, z]$を用いて$(1-t)c + t w$と表されます。

$[z_0, z] \subset D(z_0, r) \subset \Omega$ゆえ$w \in \Omega$であり、$c$を中心とする星形性から線分$[c, w]$全体が$\Omega$に含まれるため、$\Delta \subset \Omega$が保証されます（$c, z_0, z$が同一直線上にある退化場合も線分積分の相殺から同じく$0$です）。
:::

したがって<!--ref:cauchy-integral#thm-6-1|定理 {n}.1-->[定理 6.1](#thm-6-1)<!--/ref-->（通常版または1点例外版）を$\Delta$に適用すると、
$$
F(z) - F(z_0) = \int_{[c, z]} f(w)\,dw - \int_{[c, z_0]} f(w)\,dw = \int_{[z_0, z]} f(w)\,dw
$$
が得られる。$z \ne z_0$として両辺から$f(z_0)(z - z_0) = \int_{[z_0, z]} f(z_0)\,dw$を引き、$z - z_0$で割って<!--ref:cauchy-integral#lem-6-1|補題 {n}.1-->[補題 6.1](#lem-6-1)<!--/ref--> (4)のML評価を適用すると、
$$
\begin{aligned}
\left\lvert \frac{F(z) - F(z_0)}{z - z_0} - f(z_0)\right\rvert
&= \frac{1}{\lvert z - z_0\rvert}\left\lvert \int_{[z_0, z]} \bigl(f(w) - f(z_0)\bigr)\,dw\right\rvert \\
&\le \sup_{w \in [z_0, z]} \lvert f(w) - f(z_0)\rvert
\end{aligned}
$$
となる。$f$は$z_0$で連続であるため、右辺は$z \to z_0$で$0$に収束する。よって$F'(z_0) = f(z_0)$がすべての$z_0 \in \Omega$で成り立つ。

**(2)** (1)で得られた原始関数$F$に<!--ref:cauchy-integral#lem-6-1|補題 {n}.1-->[補題 6.1](#lem-6-1)<!--/ref--> (2)を適用すれば、任意の閉曲線$\gamma$に対して$\int_\gamma f(z)\,dz = F(\gamma(b)) - F(\gamma(a)) = 0$が直ちに従う。$\blacksquare$

ここで重要な確認をしておこう。スリット平面$\mathbb{C} \setminus (-\infty, 0]$は$c = 1$を中心とする星形領域であった。実際、任意の$z \in \mathbb{C} \setminus (-\infty, 0]$に対して、もし線分$[1, z]$上の点$(1-t) + tz$（$t \in (0, 1]$）が$(-\infty, 0]$に入ったとすれば、虚部が$0$ゆえ$\operatorname{Im}(z) = 0$、よって$z > 0$となり矛盾するからである。

さらに本書では、第II部・第III部・第IV部を通じて「長方形の積分路を横や縦にずらす」「分岐切断の周りを鍵穴型の路で回り込む」「大きな円弧やハンケル路を縮めたり膨らませたりする」といった**積分路の連続変形**を縦横無尽に使いこなす。その際、折れ角を持つ曲線どうしでも間に$C^2$級や$C^1$級の滑らかなホモトピーを仮定せずに済むよう、単に**連続写像によるホモトピー**のもとで線積分の不変性を証明しておこう。

<a id="thm-6-3"></a>
> **定理 6.3（周回路の連続変形定理と単連結領域）**
> 開集合$\Omega \subset \mathbb{C}$上で正則な関数$f\colon \Omega \to \mathbb{C}$を考える。
>
> 1. **ホモトピー不変性（閉曲線版）**：2つの区分的$C^1$級閉曲線$\gamma_0, \gamma_1\colon [0, 1] \to \Omega$の間に、連続写像$H\colon [0, 1] \times [0, 1] \to \Omega$が存在して、すべての$t, s \in [0, 1]$に対し
>
>    $$
>    H(t, 0) = \gamma_0(t), \qquad H(t, 1) = \gamma_1(t), \qquad H(0, s) = H(1, s)
>    $$
>
>    を満たすとする（すなわち$\gamma_0$と$\gamma_1$は$\Omega$内の閉曲線として**自由ホモトープ**、freely homotopicである）。このとき
>
>    $$
>    \int_{\gamma_0} f(z)\,dz = \int_{\gamma_1} f(z)\,dz
>    $$
>
>    が成り立つ。
> 2. **端点固定ホモトピー不変性**：2つの区分的$C^1$級曲線$\gamma_0, \gamma_1\colon [0, 1] \to \Omega$が同じ始点$z_0$と終点$z_1$を持ち、連続写像$H\colon [0, 1]^2 \to \Omega$が$H(t, 0) = \gamma_0(t)$、$H(t, 1) = \gamma_1(t)$、$H(0, s) = z_0$、$H(1, s) = z_1$を満たすときも、$\int_{\gamma_0} f(z)\,dz = \int_{\gamma_1} f(z)\,dz$が成り立つ。
> 3. **単連結領域**（simply connected domain）：領域$\Omega$内の任意の閉曲線$\gamma\colon [0, 1] \to \Omega$が$\Omega$内で一点$c \in \Omega$（定数曲線$t \mapsto c$）に自由ホモトープであるとき、$\Omega$を**単連結領域**という。単連結領域$\Omega$上の任意の正則関数$f$に対して、すべての閉曲線$\gamma$上で$\int_\gamma f(z)\,dz = 0$が成り立ち、したがって$\Omega$上には$f$の原始関数$F$が存在する。

**証明.** **(1)および(2)** まず写像$H\colon [0, 1]^2 \to \Omega$の像$K := H([0, 1]^2)$は、有界閉集合$[0, 1]^2$の連続像ゆえ$\Omega$内のコンパクト集合である。したがって$K$と$\mathbb{C} \setminus \Omega$の距離は正であり（もし$\Omega = \mathbb{C}$なら任意の$\delta_0 > 0$をとれる、そうでなければ連続関数$z \mapsto \inf_{w \in \mathbb{C} \setminus \Omega}\lvert z - w\rvert$が$K$上で最小値$\delta_0 > 0$をとる）、すべての点$z \in K$に対して$D(z, \delta_0) \subset \Omega$が成り立つ。

$H$はコンパクト集合$[0, 1]^2$上で連続ゆえ一様連続であるから、十分大きな自然数$N \in \mathbb{N}$を選べば、$\lvert t - t'\rvert \le \frac{1}{N}$かつ$\lvert s - s'\rvert \le \frac{1}{N}$なる任意の2点$(t, s), (t', s') \in [0, 1]^2$に対して$\lvert H(t, s) - H(t', s')\rvert < \delta_0$となる。格子点$t_j := \frac{j}{N},\ s_k := \frac{k}{N}\ (0 \le j, k \le N)$とおき、各格子点での像を$z_{j, k} := H(t_j, s_k)$と書く。

すると各小正方形$Q_{j, k} := [t_{j-1}, t_j] \times [s_{k-1}, s_k]$の像$H(Q_{j, k})$は、その左下の点の像$z_{j-1, k-1}$を中心とする開円板$D_{j, k} := D(z_{j-1, k-1}, \delta_0) \subset \Omega$に完全に含まれる。開円板$D_{j, k}$は凸ゆえ星形領域であるから、<!--ref:cauchy-integral#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref--> (1)によって$D_{j, k}$上には$f$の原始関数$F_{j, k}$が存在する。これにより、任意の線分対・曲線対に対して「同じ円板$D_{j, k}$内に含まれる始点と終点が同じ曲線どうしは積分が等しい」ことが保証される。

まず各段$k \in \{0, 1, \dots, N\}$の横方向の折れ線$P_k := \sum_{j=1}^N [z_{j-1, k}, z_{j, k}]$を考えよう。

- $k = 0$と$\gamma_0$の比較：各区間$[t_{j-1}, t_j]$に沿う$\gamma_0$の部分曲線$\gamma_0|_{[t_{j-1}, t_j]}$と線分$[z_{j-1, 0}, z_{j, 0}]$はともに円板$D_{j, 1}$（$j=1,\dots,N$）に含まれ、始点$z_{j-1, 0}$と終点$z_{j, 0}$を共有するため、<!--ref:cauchy-integral#lem-6-1|補題 {n}.1-->[補題 6.1](#lem-6-1)<!--/ref--> (2)を$F_{j, 1}$に適用して積分値が等しい。全区間を足し合わせれば$\int_{\gamma_0} f\,dz = \int_{P_0} f\,dz$である。同様に$k = N$でも各小片が$D_{j, N}$に収まるため$\int_{\gamma_1} f\,dz = \int_{P_N} f\,dz$である。
- $P_{k-1}$と$P_k$の比較：各$1 \le k \le N$、$1 \le j \le N$に対し、4頂点$z_{j-1, k-1}, z_{j, k-1}, z_{j, k}, z_{j-1, k}$を結ぶ閉折れ線$\square_{j, k}$は$D_{j, k} \subset \Omega$に含まれるので、<!--ref:cauchy-integral#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref--> (2)より$\int_{\square_{j, k}} f\,dz = 0$である。ここで$j = 1, \dots, N$について$\sum_{j=1}^N \int_{\square_{j, k}} f\,dz = 0$を足し合わせると、隣り合う正方形の内側の縦線分$[z_{j, k-1}, z_{j, k}]\ (1 \le j \le N-1)$は逆向きに相殺し、

  $$
  \begin{aligned}
  \int_{P_{k-1}} f\,dz - \int_{P_k} f\,dz
  + \int_{[z_{N, k-1}, z_{N, k}]} f\,dz - \int_{[z_{0, k-1}, z_{0, k}]} f\,dz = 0
  \end{aligned}
  $$

  を得る。ここで(1)の閉曲線ホモトピーでは$z_{0, s} = z_{N, s}$ゆえ両端の縦線分$[z_{N, k-1}, z_{N, k}]$と$[z_{0, k-1}, z_{0, k}]$が一致して相殺し、(2)の端点固定ホモトピーでは$z_{0, k-1} = z_{0, k} = z_0$かつ$z_{N, k-1} = z_{N, k} = z_1$ゆえ両端の縦線分は長さ$0$で積分が$0$になる。いずれの場合も$\int_{P_{k-1}} f\,dz = \int_{P_k} f\,dz$がすべての$1 \le k \le N$で成り立つ。

以上を$k = 1, \dots, N$まで連鎖させれば、$\int_{\gamma_0} f\,dz = \int_{P_0} f\,dz = \int_{P_N} f\,dz = \int_{\gamma_1} f\,dz$が証明された。

**(3)** 定数曲線$\gamma_1(t) = c$に対する積分は$\gamma_1'(t) = 0$より$0$であるため、(1)から$\Omega$内の任意の閉曲線$\gamma$について$\int_\gamma f(z)\,dz = 0$が成り立つ。そこで基点$z_0 \in \Omega$を固定し、任意の$z \in \Omega$に対して、<!--ref:complex-powers#lem-5-1|第{n}章 補題 {n}.1-->[第5章 補題 5.1](./ch05-holomorphic-and-complex-powers.md#lem-5-1)<!--/ref-->により$z_0$と$z$を結ぶ区分的$C^1$級曲線$\alpha_z$を選んで$F(z) := \int_{\alpha_z} f(w)\,dw$と定義する。同じ2点を結ぶ別の曲線$\widetilde{\alpha}_z$を選ぶと$\alpha_z - \widetilde{\alpha}_z$は閉曲線ゆえ積分が$0$になり、$F(z)$の値は経路$\alpha_z$の選び方によらない。すると$z_0$に依存せず$F(z) - F(z_0) = \int_{[z_0, z]} f(w)\,dw$（十分近い$z$に対し）となるため、<!--ref:cauchy-integral#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref--> (1)の後半と全く同じ評価で$F'(z) = f(z)$が示される。$\blacksquare$

ここで前節<!--ref:complex-powers#thm-5-4|第{n}章 定理 {n}.4-->[第5章 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref-->で予告していた「一般の単連結領域における複素対数の枝の構成」が、たった数行の系として完結する。

<a id="cor-6-1"></a>
> **系 6.1（単連結領域における複素対数の枝と複素べきの存在）**
> $\Omega \subset \mathbb{C} \setminus \{0\}$を原点を含まない単連結領域とする。点$z_0 \in \Omega$と$e^{w_0} = z_0$を満たす$w_0 \in \mathbb{C}$を1つ選んで固定するとき、$\Omega$上にただ1つの正則な複素対数の枝$g\colon \Omega \to \mathbb{C}$であって$g(z_0) = w_0$を満たすものが存在し、
>
> $$
> g(z) = w_0 + \int_{z_0}^z \frac{dw}{w}
> $$
>
> で与えられる（積分は$z_0$から$z$への$\Omega$内の任意の区分的$C^1$級曲線に沿う線積分）。したがって任意の複素数$s \in \mathbb{C}$に対して$\Omega$上で正則な複素べき$z^s = \exp(s g(z))$が定まる。

**証明.** 関数$f(w) := \frac{1}{w}$は$\Omega \subset \mathbb{C} \setminus \{0\}$上で正則であるから、<!--ref:cauchy-integral#thm-6-3|定理 {n}.3-->[定理 6.3](#thm-6-3)<!--/ref--> (3)によって$g(z) := w_0 + \int_{z_0}^z \frac{dw}{w}$は経路に依らずに定まり、$\Omega$上で正則で$g'(z) = \frac{1}{z}$および$g(z_0) = w_0$を満たす。ここで関数$h(z) := z \exp\bigl(-g(z)\bigr)$を微分すると、
$$
\begin{aligned}
h'(z)
&= \exp\bigl(-g(z)\bigr) + z\bigl(-g'(z)\bigr)\exp\bigl(-g(z)\bigr) \\
&= \exp\bigl(-g(z)\bigr)\left(1 - z\cdot\frac{1}{z}\right) = 0
\end{aligned}
$$
となる。<!--ref:complex-powers#prop-5-1|第{n}章 命題 {n}.1-->[第5章 命題 5.1](./ch05-holomorphic-and-complex-powers.md#prop-5-1)<!--/ref--> (1)より$h$は$\Omega$上で定数であり、$h(z) = h(z_0) = z_0 e^{-w_0} = 1$、すなわち$\exp(g(z)) = z$がすべての$z \in \Omega$で成り立つ。一意性は<!--ref:complex-powers#thm-5-4|第{n}章 定理 {n}.4-->[第5章 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref--> (2)と$g(z_0) = w_0$から従う。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）：本書を貫く3大周回路——長方形路・鍵穴路・ハンケル路
<!--ref:cauchy-integral#thm-6-3|定理 {n}.3-->[定理 6.3](#thm-6-3)<!--/ref-->が保証する「特異点を跨がない限り積分値は変わらない」という原理は、本書でこれから登場するほぼすべての複素積分の計算を支えます。とくに次の**3つの標準周回路**は、あとの章で何度も主役になるため、いま名前のイメージを掴んでおきましょう。

1. **長方形周回路（rectangle contour）**

   横幅$[-R, R]$の上下を水平線分で結んだ長方形（あるいは垂直帯$\sigma_1 \le \operatorname{Re}(s) \le \sigma_2$の左右を水平辺で結んだ長方形）です。<!--ch:fourier-->[第14章](../outline.md#ch-fourier)<!--/ch-->のガウス自己双対性（<!--ex:cauchy-integral#exr-6-1|問題 {n}.1-->[問題 6.1](../exercises/ex06.md#exr-6-1)<!--/ex-->で先取りします）や<!--ch:explicit-formula-->[第18章](../outline.md#ch-explicit-formula)<!--/ch-->の明示公式では、長方形を閉じた積分が$0$（または内部の留数の和）になることを使い、上下または左右の辺を無限遠へ飛ばして積分路を平行移動します。
2. **鍵穴周回路（keyhole contour）**

   複素べき$z^s$や$\log z$のように負の実軸（または正の実軸）に分岐切断がある関数を扱うとき、原点周りの小円$\lvert z\rvert = \varepsilon$と大円$\lvert z\rvert = R$の間を切断の上岸と下岸の2本の線分で繋いだ「鍵穴型」の閉曲線をとります。スリット平面内で切断を跨がずに一周でき、上岸と下岸の対数の差$2\pi i$を取り出せるため、<!--ch:residues-->[第8章](../outline.md#ch-residues)<!--/ch-->のオイラーの反射積分などで活躍します。
3. **ハンケル路（Hankel contour）**

   19世紀の数学者**ヘルマン・ハンケル**（Hermann Hankel）が導入した、$+\infty$から実軸の上側を通り、原点周りを小さな円周$\lvert w\rvert = r$で反時計回りに回って再び$+\infty$へ戻る開いた経路$\mathcal{H}$です。これは<!--ch:continuation-->[第11章](../outline.md#ch-continuation)<!--/ch-->でリーマンゼータ関数$\zeta(s)$を$s = 1$の壁を越えて全平面へ解析接続し、さらに<!--ch:riemann-1859-->[第19章](../outline.md#ch-riemann-1859)<!--/ch-->でリーマンの1859年論文を読み解く際の決定的な道具になります。

   形式的には無限長ですが、厳密には任意に大きな$R > 0$と任意の正半径$r > 0$で打ち切った有限長方形（または鍵穴路）に対し、<!--ref:cauchy-integral#thm-6-3|定理 {n}.3-->[定理 6.3](#thm-6-3)<!--/ref-->を適用することで「半径$r$を小さくしても大きくしても（他の特異点を跨がない限り）積分の値は変わらない」ことを保証し、その後$R \to \infty$の極限をとって扱います。
:::

<a id="fig-06-01"></a>
::: figure fig-06-01 対話型図解 6.1：特異点を跨がない周回路の連続変形（未実装）
複素平面上に1つまたは複数の特異点（極）を配置し、閉曲線$\gamma$の制御点をドラッグして自由に変形しながら、特異点を跨がない限り周回積分$\int_\gamma f(z)\,dz$の実部・虚部が完全に不変に保たれる様子、および長方形路・鍵穴路・ハンケル路の形状プリセットを比較できる図解（未実装）。
:::


---

<a id="sec-6-3"></a>
## §6.3 コーシーの積分公式——境界の1周が内部のすべての値を決定する

::: prereq
### 補題 6.1・定理 6.2（円周上のべき積分と1点例外版積分定理） | <!--ref:cauchy-integral#thm-6-2|第{n}章 §{n}.2 定理 {n}.2-->[第6章 §6.2 定理 6.2](#thm-6-2)<!--/ref-->
$\int_{C(z_0, r)}(z - z_0)^{-1}\,dz = 2\pi i$、項別積分、および1点例外を含む星形領域上のコーシーの積分定理。
:::

コーシーの積分定理が「中を見ずに一周すると$0$になる」定理だとすれば、次の**コーシーの積分公式**は**「境界を一周する値を知るだけで、内側の任意の点の値が完全に再現できてしまう」**という魔法のような再現公式である。ここから、正則関数の「無限回微分可能性」「べき級数展開可能性」「一致の定理」が怒涛のように流れ出す。

<a id="thm-6-4"></a>
> **定理 6.4（コーシーの積分公式）**
> 開集合$\Omega \subset \mathbb{C}$上で正則な関数$f\colon \Omega \to \mathbb{C}$と、閉円板$\overline{D(z_0, r)} \subset \Omega$（$r > 0$）をとる。このとき開円板内部の任意の点$z \in D(z_0, r)$に対して、**コーシーの積分公式**（Cauchy's integral formula）
>
> $$
> f(z) = \frac{1}{2\pi i}\int_{C(z_0, r)} \frac{f(w)}{w - z}\,dw
> $$
>
> が成り立つ（$C(z_0, r)$は正の向きの円周）。とくに$z = z_0$とおけば**平均値の性質**（mean value property）
>
> $$
> f(z_0) = \frac{1}{2\pi}\int_0^{2\pi} f\bigl(z_0 + re^{i\theta}\bigr)\,d\theta
> $$
>
> が得られる。

**証明.** 点$z \in D(z_0, r)$を固定する。$\overline{D(z_0, r)}$はコンパクト集合であり$\Omega$は開集合であるから、ある$R > r$が存在して$D(z_0, R) \subset \Omega$となる。そこで補助関数$g\colon D(z_0, R) \to \mathbb{C}$を
$$
g(w) := \begin{cases} \dfrac{f(w) - f(z)}{w - z} & (w \ne z), \\[1ex] f'(z) & (w = z) \end{cases}
$$
と定義しよう。すると$g$は$D(z_0, R) \setminus \{z\}$上で商の法則により正則であり、さらに$f$の点$z$での複素微分可能性$\lim_{w \to z}\frac{f(w) - f(z)}{w - z} = f'(z)$により点$z$でも連続である。すなわち$g$は**1点$z$を除いて正則かつ$D(z_0, R)$全体で連続**である！

開円板$D(z_0, R)$は星形領域であるから、1点例外版グルサの補題に基づく<!--ref:cauchy-integral#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref--> (2)を$D(z_0, R)$上の$g$と閉曲線$C(z_0, r) \subset D(z_0, R)$に適用すると、
$$
\begin{aligned}
0 = \int_{C(z_0, r)} g(w)\,dw
&= \int_{C(z_0, r)} \frac{f(w)}{w - z}\,dw - f(z)\int_{C(z_0, r)} \frac{dw}{w - z}
\end{aligned}
$$
を得る。ここで$\int_{C(z_0, r)} \frac{dw}{w - z}$を計算しよう。$z \in D(z_0, r)$なので、$\lvert w - z_0\rvert = r$上では$\left\lvert \frac{z - z_0}{w - z_0}\right\rvert = \frac{\lvert z - z_0\rvert}{r} < 1$ゆえ等比級数
$$
\frac{1}{w - z} = \frac{1}{(w - z_0)\left(1 - \frac{z - z_0}{w - z_0}\right)} = \sum_{n=0}^\infty \frac{(z - z_0)^n}{(w - z_0)^{n+1}}
$$
が$w \in C(z_0, r)$上で一様に収束する！ したがって<!--ref:cauchy-integral#lem-6-1|補題 {n}.1-->[補題 6.1](#lem-6-1)<!--/ref--> (4)の項別積分と(3)の円周上のべき積分により、
$$
\int_{C(z_0, r)} \frac{dw}{w - z} = \sum_{n=0}^\infty (z - z_0)^n \int_{C(z_0, r)} \frac{dw}{(w - z_0)^{n+1}} = 2\pi i
$$
となる。これを上の式に代入すれば$2\pi i f(z) = \int_{C(z_0, r)} \frac{f(w)}{w - z}\,dw$が得られる。$z = z_0$とおき$w = z_0 + re^{i\theta},\ dw = ire^{i\theta}\,d\theta$を代入すれば平均値の性質も直ちに従う。$\blacksquare$


---

<a id="sec-6-4"></a>
## §6.4 正則関数のべき級数展開とリュービルの定理——1回微分できれば無限回微分できる

::: prereq
### 命題 5.1・定理 5.3（定数判定とべき級数の係数公式） | <!--ref:complex-powers#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->
収束べき級数の係数が$c_n = \frac{f^{(n)}(z_0)}{n!}$に一致すること、および領域上で$f' \equiv 0$なら定数になること。

### 定理 6.3・定理 6.4（ホモトピー不変性とコーシーの積分公式） | <!--ref:cauchy-integral#thm-6-4|第{n}章 §{n}.3 定理 {n}.4-->[第6章 §6.3 定理 6.4](#thm-6-4)<!--/ref-->
周回路の連続変形による積分値不変性、および閉円板内部の値を境界積分で表すコーシーの積分公式。
:::

いまの証明の最後の等比級数展開を$\frac{1}{w - z}$だけでなく$\frac{f(w)}{w - z}$全体に適用すれば、**「たった1回複素微分可能（正則）な関数は、実は自動的にべき級数で表され（解析的であり）、したがって無限回微分可能である」**という複素解析最大の奇跡が証明される。実解析の世界では$1$回微分可能でも$2$回微分できない関数が山ほどあることを思えば、これは驚異的な飛躍である。

<a id="thm-6-5"></a>
> **定理 6.5（正則関数の解析性・高階導関数の積分公式・コーシーの評価式）**
> 開集合$\Omega \subset \mathbb{C}$上で正則な関数$f\colon \Omega \to \mathbb{C}$と、$D(z_0, R) \subset \Omega$（$R > 0$）を満たす任意の開円板をとる。
>
> 1. **べき級数展開可能性（解析性、analyticity）**：$f$は$D(z_0, R)$全体において収束するべき級数
>
>    $$
>    f(z) = \sum_{n=0}^\infty c_n(z - z_0)^n \qquad \bigl(z \in D(z_0, R)\bigr)
>    $$
>
>    として一意に表される。したがって$f$は$\Omega$上で無限回複素微分可能であり、すべての導関数$f^{(n)}$もまた$\Omega$上で正則である。
> 2. **高階導関数の積分公式**：任意の$0 < r < R$（すなわち$\overline{D(z_0, r)} \subset \Omega$）と非負整数$n \in \mathbb{Z}_{\ge 0}$に対して、
>
>    $$
>    c_n = \frac{f^{(n)}(z_0)}{n!} = \frac{1}{2\pi i}\int_{C(z_0, r)} \frac{f(w)}{(w - z_0)^{n+1}}\,dw.
>    $$
>
>    さらに円周内の任意の点$z \in D(z_0, r)$に対しても$f^{(n)}(z) = \frac{n!}{2\pi i}\int_{C(z_0, r)} \frac{f(w)}{(w - z)^{n+1}}\,dw$が成り立つ。
> 3. **コーシーの評価式**（Cauchy's estimate）：$M(r) := \sup_{\lvert w - z_0\rvert = r}\lvert f(w)\rvert$とおくと、すべての$n \in \mathbb{Z}_{\ge 0}$に対して
>
>    $$
>    \lvert f^{(n)}(z_0)\rvert \le \frac{n!\, M(r)}{r^n}.
>    $$

**証明.** **(1)および(2)** まず任意の$r \in (0, R)$をとると$\overline{D(z_0, r)} \subset D(z_0, R) \subset \Omega$である。点$z \in D(z_0, r)$を固定し、$\rho := \lvert z - z_0\rvert < r$とおく。円周$w \in C(z_0, r)$上の点に対しては$\left\lvert \frac{z - z_0}{w - z_0}\right\rvert = \frac{\rho}{r} < 1$であり、また連続関数$f$はコンパクト集合$C(z_0, r)$上で有界ゆえ$M(r) := \sup_{\lvert w - z_0\rvert = r}\lvert f(w)\rvert < \infty$である。したがって
$$
\begin{aligned}
\frac{f(w)}{w - z}
&= \frac{f(w)}{w - z_0}\cdot\frac{1}{1 - \frac{z - z_0}{w - z_0}} \\
&= \sum_{n=0}^\infty \frac{f(w)}{(w - z_0)^{n+1}}(z - z_0)^n
\end{aligned}
$$
の各項の大きさは$\frac{M(r)}{r}\left(\frac{\rho}{r}\right)^n$で抑えられ、この右辺の和は$\frac{\rho}{r} < 1$より収束するから、上の級数は$w \in C(z_0, r)$に関して一様に収束する。よって<!--ref:cauchy-integral#thm-6-4|定理 {n}.4-->[定理 6.4](#thm-6-4)<!--/ref-->（コーシーの積分公式）と<!--ref:cauchy-integral#lem-6-1|補題 {n}.1-->[補題 6.1](#lem-6-1)<!--/ref--> (4)の項別積分により、
$$
\begin{aligned}
f(z)
&= \frac{1}{2\pi i}\int_{C(z_0, r)} \frac{f(w)}{w - z}\,dw \\
&= \sum_{n=0}^\infty \left(\frac{1}{2\pi i}\int_{C(z_0, r)} \frac{f(w)}{(w - z_0)^{n+1}}\,dw\right)(z - z_0)^n
\end{aligned}
$$
を得る。ここで括弧内の係数$c_n(r) := \frac{1}{2\pi i}\int_{C(z_0, r)} \frac{f(w)}{(w - z_0)^{n+1}}\,dw$は$z$に依存しない。しかも<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref--> (3)によってこのべき級数の係数は$c_n(r) = \frac{f^{(n)}(z_0)}{n!}$に一致し、実は$r$の選び方にも依存しないことが直ちに分かる（したがってこのべき級数は$0 < r < R$の和集合である$D(z_0, R)$全体で収束して$f(z)$に一致する）。

また$z \in D(z_0, r)$に対する$f^{(n)}(z)$の公式については、$\varepsilon := \frac{r - \lvert z - z_0\rvert}{2} > 0$とおき、円周$C(z, \varepsilon)$と$C(z_0, r)$を結ぶホモトピー$H(t, s) := (1-s)(z + \varepsilon e^{it}) + s(z_0 + r e^{it})\ (t \in [0, 2\pi],\ s \in [0, 1])$を考える。この像はすべて$\overline{D(z_0, r)} \subset \Omega$に収まり、しかも$H(t, s) - z = \bigl((1-s)\varepsilon + sr\bigr)e^{it} + s(z_0 - z)$であるから、三角不等式より
$$
\lvert H(t, s) - z\rvert \ge (1-s)\varepsilon + sr - s\lvert z - z_0\rvert = (1-s)\varepsilon + 2s\varepsilon \ge \varepsilon > 0
$$
がすべての$(t, s)$で成り立つ。したがって被積分関数$w \mapsto \frac{f(w)}{(w - z)^{n+1}}$は$H$の像の近傍を含む$\Omega \setminus \{z\}$上で正則であり、<!--ref:cauchy-integral#thm-6-3|定理 {n}.3-->[定理 6.3](#thm-6-3)<!--/ref--> (1)により積分路を$C(z_0, r)$から$C(z, \varepsilon)$へ移して、上の$z_0 \mapsto z$の場合を適用すれば直ちに$f^{(n)}(z) = \frac{n!}{2\pi i}\int_{C(z_0, r)}\frac{f(w)}{(w - z)^{n+1}}\,dw$が得られる。

**(3)** (2)の式に<!--ref:cauchy-integral#lem-6-1|補題 {n}.1-->[補題 6.1](#lem-6-1)<!--/ref--> (4)のML評価を適用する。円周$C(z_0, r)$上で$\left\lvert \frac{f(w)}{(w - z_0)^{n+1}}\right\rvert \le \frac{M(r)}{r^{n+1}}$であり、弧長は$L(C(z_0, r)) = 2\pi r$であるから、
$$
\lvert f^{(n)}(z_0)\rvert \le \frac{n!}{2\pi}\cdot \frac{M(r)}{r^{n+1}}\cdot 2\pi r = \frac{n!\,M(r)}{r^n}
$$
が証明された。$\blacksquare$

コーシーの評価式を$n = 1$として使うと、フランスの数学者**ジョゼフ・リュービル**（Joseph Liouville）による驚くべき定理——$\sin x$や$\cos x$のように実軸上では有界だった関数も複素平面全体では決して有界ではいられない（定数でない限り必ずどこかで無限大へ吹き上がる）——が一瞬で導かれる。

<a id="cor-6-2"></a>
> **系 6.2（リュービルの定理）**
> 複素平面$\mathbb{C}$全体で有界な整関数は定数関数に限る。すなわち、整関数$f\colon \mathbb{C} \to \mathbb{C}$に対して定数$M > 0$が存在してすべての$z \in \mathbb{C}$で$\lvert f(z)\rvert \le M$が成り立つならば、$f$は定数である。

**証明.** 任意の点$z_0 \in \mathbb{C}$を固定する。$f$は整関数ゆえ任意の半径$r > 0$に対して$\overline{D(z_0, r)} \subset \mathbb{C}$上で<!--ref:cauchy-integral#thm-6-5|定理 {n}.5-->[定理 6.5](#thm-6-5)<!--/ref--> (3)（$n = 1$）を適用でき、
$$
\lvert f'(z_0)\rvert \le \frac{M}{r}
$$
を得る。$r \to +\infty$とすれば右辺は$0$に収束するため$f'(z_0) = 0$である。$z_0 \in \mathbb{C}$は任意であり、$\mathbb{C}$は領域であるため、<!--ref:complex-powers#prop-5-1|第{n}章 命題 {n}.1-->[第5章 命題 5.1](./ch05-holomorphic-and-complex-powers.md#prop-5-1)<!--/ref--> (1)により$f$は$\mathbb{C}$上で定数関数である。$\blacksquare$


これで正則関数の「無限回微分可能性」と「局所べき級数展開可能性」が手に入った。続く<!--ch:identity-continuation-->[第7章](./ch07-identity-theorem-and-zeta-extension.md)<!--/ch-->では、このべき級数展開から**一致の定理**と**パラメータ付き広義積分の正則性**を導き、ついにリーマンゼータ関数$\zeta(s)$を実数$s = 1$の壁を越えて臨界帯$\operatorname{Re}(s) > 0$の内部へただ一通りに解析接続する。

---

<a id="sec-6-5"></a>
## §6.5 演習問題

本章で確立したコーシーの積分定理（長方形周回路の移動）、コーシーの積分公式・高階導関数公式、リュービルの定理、および平均値の性質を自分の手で使いこなすため、4つの演習問題（<!--ex:cauchy-integral#exr-6-1|問題 {n}.1-->[問題 6.1](../exercises/ex06.md#exr-6-1)<!--/ex-->〜<!--ex:cauchy-integral#exr-6-4|問題 {n}.4-->[問題 6.4](../exercises/ex06.md#exr-6-4)<!--/ex-->）を用意した。特に<!--ex:cauchy-integral#exr-6-1|問題 {n}.1-->[問題 6.1](../exercises/ex06.md#exr-6-1)<!--/ex-->の複素ガウス積分は<!--ch:fourier-->[第14章](../outline.md#ch-fourier)<!--/ch-->のフーリエ反転公式でそのまま主役となる重要な計算であり、<!--ex:cauchy-integral#exr-6-3|問題 {n}.3-->[問題 6.3](../exercises/ex06.md#exr-6-3)<!--/ex-->ではリュービルの定理から「代数学の基本定理」を一撃で証明する。

---

<a id="col-06-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――コーシーの「積分路の自由」（1825年）とグルサの純化（1900年）
#### 1. 「計算の裏ワザ」から生まれたコーシーの積分定理（1825年）

18世紀のオイラーや19世紀初頭のラプラスは、実数の難しい定積分を計算するとき、積分変数に気前よく虚数$i$を代入して実部・虚部を見比べるという大胆な計算を行っていた。たとえば<!--ex:cauchy-integral#exr-6-1|問題 {n}.1-->[問題 6.1](../exercises/ex06.md#exr-6-1)<!--/ex-->で解く複素ガウス積分$\int_{-\infty}^\infty e^{-\pi(x+iy)^2}\,dx = \int_{-\infty}^\infty e^{-\pi x^2}\,dx$のような「積分変数の平行移動」も、当時は厳密な根拠がないまま経験的に使われていたのである。

この曖昧な計算術を一気に厳密な解析学へと引き上げたのが、フランスのコーシーだった。コーシーは1814年にパリ科学アカデミーへ最初の論文を提出したのち、1825年に刊行した小冊子『虚数の限界の間に取られた定積分に関する論文』（[`[Cau1825]`](../references/bibliography.md#bib-cau1825)）において、複素平面内の曲線に沿う線積分という概念を初めて体系的に定義し、「被積分関数が無限大（特異点）にならない領域の内部で積分路を連続的に変形しても、定積分の値は変わらない」という**積分路の自由**を明確に打ち立てた。実軸から離れた虚数の海へ踏み出すことで、実数の積分が幾何学的な経路の問題へと姿を変えたのである。

#### 2. 75年後に不要な仮定を取り払ったグルサの三角形縮小法（1900年）

もっとも、1825年の段階ではコーシーは「導関数$f'(z)$が連続であること」を仮定して変分やグリーンの定理に類する計算を行っていた。そのため、正則関数が$C^\infty$級であることも最初から自明視されがちだったのである。

この技術的な前提が実はまったく不要であり、「すべての点で複素微分可能」という定義だけから三角形分割によって$\int_{\partial\Delta} f(z)\,dz = 0$が従うことを示したのは、約75年後の1900年（原論文は1884年）にグルサが発表したわずか3ページの論文（[`[Gou1900]`](../references/bibliography.md#bib-gou1900)）であった。私たちが§6.1で追ったあの4分割の三角形縮小法によって、$f'(z)$の連続性を仮定せずにコーシーの積分公式と無限回微分可能性（<!--ref:cauchy-integral#thm-6-5|定理 {n}.5-->[定理 6.5](#thm-6-5)<!--/ref-->）を導く、現代の最も純化された論理構造が完成したのである。
:::
