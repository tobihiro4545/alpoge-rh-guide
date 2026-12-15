# 第<!--chnum:modular-forms-theta-->46<!--/chnum-->章 モジュラー群の基本領域——零点を数えてモジュラー形式の次元を測る

<!--ch:lattice-poisson-theta-->[第45章](./ch45-lattice-poisson-and-theta-series.md)<!--/ch-->では、$8$次元の偶自己双対格子$E_8$について、長さの二乗が$2$の最短ベクトルが$240$本であることを座標の場合分けで数え上げた（<!--ex:lattice-poisson-theta#exr-45-2|第{n}章 問題 {n}.2-->[第45章 問題 45.2](../exercises/ex45.md#exr-45-2)<!--/ex-->では、長さの二乗が$4$の第$2$殻のベクトルが$2160$本であることも求めた）。では、半径をさらに大きくしていったとき、球面$B(x, x) = 2n$（$n \in \mathbb{N}$）上の$E_8$の格子点の個数をすべて決定するにはどうすればよいだろうか。

もっと根本的な問いを立てよう。テータ級数$\theta_{E_8}(\tau) = 1 + 240u + 2160u^2 + \cdots$（$u = e(\tau) = e^{2\pi i\tau}$）には無限に多くのフーリエ係数が並んでいるのに、先頭の定数項$1$だけで残りの全係数が一意に決まってしまうのはなぜだろうか。

手がかりは<!--ref:lattice-poisson-theta#thm-45-4|第{n}章 定理 {n}.4-->[第45章 定理 45.4](./ch45-lattice-poisson-and-theta-series.md#thm-45-4)<!--/ref-->で証明した$2$つの変換則$\theta_{E_8}(\tau + 1) = \theta_{E_8}(\tau)$および$\theta_{E_8}(-1/\tau) = \tau^4\theta_{E_8}(\tau)$にある。平行移動$\tau \mapsto \tau + 1$と反転$\tau \mapsto -1/\tau$を反復すると、上半平面$\mathbb{H}$に作用するモジュラー群$\mathrm{SL}_2(\mathbb{Z})$全体が生成され、$\mathbb{H}$は単一の閉基本領域$\mathcal{F}$の像によって隙間なく敷き詰められる。

この基本領域の境界に沿って、重さ$k$の非零モジュラー形式$f$の対数微分$f'/f$を周回積分すると（<!--ch:argument-products-->[第9章](./ch09-argument-principle-and-rouche.md)<!--/ch-->の偏角の原理）、無限遠点と$\mathcal{F}$内の各軌道における零点位数を安定化群の位数で重み付けした総和が$\frac{k}{12}$に等しいという零点の位数公式が導かれる。零点位数は非負整数であるから、もし重さ$k$の$2$つのモジュラー形式の先頭$\lfloor k/12\rfloor + 1$個のフーリエ係数が一致すれば、その差は許容される零点総数を超えてしまい、恒等的に$0$にならざるを得ない。とくに$k = 4$では定数項$1$個だけで関数全体が決まり、続く<!--ch:lattice-theta-poincare-->[第47章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->で別の重さ$4$の級数を構成して比較するだけで$E_8$の全係数を得られる。

---

<a id="sec-46-1"></a>
## §46.1 モジュラー群と基本領域

::: prereq
### 整数の除法とベズーの等式 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
整数の除法、最大公約数$\gcd(a, b)$、およびベズーの等式。

### 正則関数とオイラーの公式 | <!--ref:complex-powers#def-5-2|第{n}章 §{n}.1 定義 {n}.2-->[第5章 §5.1 定義 5.2](./ch05-holomorphic-and-complex-powers.md#def-5-2)<!--/ref-->・<!--ref:complex-powers#prop-5-2|§{n}.3 命題 {n}.2-->[§5.3 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->
開集合上の複素微分可能性（正則性）と$e^{i\theta} = \cos\theta + i\sin\theta$。

### $E_8$格子のテータ変換則 | <!--ref:lattice-poisson-theta#thm-45-4|第{n}章 定理 {n}.4-->[第45章 定理 45.4](./ch45-lattice-poisson-and-theta-series.md#thm-45-4)<!--/ref-->
上半平面$\mathbb{H}$上の$\theta_{E_8}(\tau + 1) = \theta_{E_8}(\tau)$および$\theta_{E_8}(-1/\tau) = \tau^4\theta_{E_8}(\tau)$。
:::

<!--ref:lattice-poisson-theta#thm-45-4|第{n}章 定理 {n}.4-->[第45章 定理 45.4](./ch45-lattice-poisson-and-theta-series.md#thm-45-4)<!--/ref-->で得られた$\tau \mapsto \tau + 1$と$\tau \mapsto -1/\tau$という$2$つの変換は、単独では素朴に見えるが、交互に合成を繰り返すと複素上半平面$\mathbb{H} := \{\tau \in \mathbb{C} : \operatorname{Im}(\tau) > 0\}$の対称性をすべて織り上げる。この構造を正確に記述する群が、整数成分で表現される$2$次特殊線形群

$$
\mathrm{SL}_2(\mathbb{Z}) := \left\{\begin{pmatrix} a & b \\ c & d \end{pmatrix} : a, b, c, d \in \mathbb{Z},\ ad - bc = 1\right\}
$$

（以下、単位行列を$I := \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$と書く）である。

まず任意の行列$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$と点$\tau = x + iy \in \mathbb{H}$（$x \in \mathbb{R},\ y > 0$）に対して一次分数変換$\gamma\tau := \frac{a\tau + b}{c\tau + d}$が良定義であり、再び$\mathbb{H}$に入ることを確かめよう。行列式が$ad - bc = 1$ゆえ$c$と$d$は同時に$0$にならず、実数$c, d$と$y > 0$から$c\tau + d = (cx + d) + icy$となるため、$c = 0$なら$d = \pm 1 \ne 0$、$c \ne 0$なら虚部$cy \ne 0$ゆえ、常に$c\tau + d \ne 0$である。

さらに分子と分母に共役$\overline{c\tau + d}$を掛けて実部・虚部を計算すると、$a, b, c, d \in \mathbb{R}$と$ad - bc = 1$から

$$
\begin{aligned}
(a\tau + b)\overline{(c\tau + d)}
&= ac\lvert\tau\rvert^2 + bd + (ad\tau + bc\overline{\tau}) \\
&= ac\lvert\tau\rvert^2 + bd + (ad + bc)x + i(ad - bc)y \\
&= ac\lvert\tau\rvert^2 + bd + (ad + bc)x + iy
\end{aligned}
$$

となるため、虚部をとって

$$
\operatorname{Im}(\gamma\tau) = \frac{\operatorname{Im}(\tau)}{\lvert c\tau + d\rvert^2} = \frac{y}{(cx + d)^2 + c^2 y^2} > 0
$$

を得る。したがって$\gamma\tau \in \mathbb{H}$であり、$\tau \mapsto \gamma\tau$は$c\tau + d \ne 0$なる$\mathbb{H}$上の正則関数で、商の微分法により

$$
\frac{d}{d\tau}(\gamma\tau) = \frac{a(c\tau + d) - c(a\tau + b)}{(c\tau + d)^2} = \frac{ad - bc}{(c\tau + d)^2} = \frac{1}{(c\tau + d)^2}
$$

を満たす。

ここで分母に現れた関数を**保型因子**（automorphy factor）$j(\gamma, \tau) := c\tau + d$とおく。$2$つの行列$\gamma_1 = \begin{pmatrix} a_1 & b_1 \\ c_1 & d_1 \end{pmatrix}$と$\gamma_2 = \begin{pmatrix} a_2 & b_2 \\ c_2 & d_2 \end{pmatrix}$の積の定義を行列・ベクトル積$\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} \tau \\ 1 \end{pmatrix} = \begin{pmatrix} a\tau + b \\ c\tau + d \end{pmatrix}$で読むと、$\gamma_1\bigl(\gamma_2\begin{pmatrix} \tau \\ 1 \end{pmatrix}\bigr) = \gamma_1\bigl(j(\gamma_2, \tau)\begin{pmatrix} \gamma_2\tau \\ 1 \end{pmatrix}\bigr)$の両成分を比較して

$$
(\gamma_1\gamma_2)\tau = \gamma_1(\gamma_2\tau), \qquad
j(\gamma_1\gamma_2, \tau) = j(\gamma_1, \gamma_2\tau)\,j(\gamma_2, \tau)
$$

の$2$式（群作用の結合律と**コサイクル関係式** cocycle relation）が直ちに確かめられる。とくに$I\tau = \tau$かつ$j(I, \tau) = 1$であり、$\gamma_1 = \gamma^{-1},\ \gamma_2 = \gamma$ととれば$\gamma^{-1}(\gamma\tau) = \tau$および$j(\gamma^{-1}, \gamma\tau)j(\gamma, \tau) = 1$が従うため、各$\gamma \in \mathrm{SL}_2(\mathbb{Z})$は$\mathbb{H}$から$\mathbb{H}$への双正則全単射を定める。

次にどの行列が$\mathbb{H}$を各点固定するか（作用の核）を調べよう。すべての$\tau \in \mathbb{H}$で$\gamma\tau = \tau$が成り立つとすると、分母を払って$c\tau^2 + (d - a)\tau - b = 0$が$\mathbb{H}$上の恒等式となる。$2$次多項式は高々$2$個の根しか持たないため（あるいは$\tau = i, 2i, 3i$を代入してもよい）、すべての係数が$0$となり$c = 0,\ b = 0,\ a = d$が従う。

さらに$\det\gamma = ad - bc = a^2 = 1$（$a \in \mathbb{Z}$）より$a = d = \pm 1$、すなわち$\gamma = \pm I$に限られる。実際$(-\gamma)\tau = \frac{-a\tau - b}{-c\tau - d} = \gamma\tau$であるから、$\mathrm{SL}_2(\mathbb{Z})$の$\mathbb{H}$への作用は正規部分群$\{\pm I\}$を通して**射影モジュラー群**（projective modular group）$\mathrm{PSL}_2(\mathbb{Z}) := \mathrm{SL}_2(\mathbb{Z})/\{\pm I\}$の忠実な作用へ降りる。

<a id="def-46-1"></a>
> **定義 46.1（モジュラー群の作用・生成元$T, S$と基本領域$\mathcal{F}$）**
> 1. $\mathrm{SL}_2(\mathbb{Z})$および商群$\mathrm{PSL}_2(\mathbb{Z}) := \mathrm{SL}_2(\mathbb{Z})/\{\pm I\}$（$\gamma \in \mathrm{SL}_2(\mathbb{Z})$の剰余類を$[\gamma] := \{\gamma, -\gamma\}$と記す）の、上半平面$\mathbb{H}$への一次分数変換による作用を
>
>    $$
>    \gamma\tau := \frac{a\tau + b}{c\tau + d}, \qquad
>    j(\gamma, \tau) := c\tau + d \qquad
>    \left(\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z}),\ \tau \in \mathbb{H}\right)
>    $$
>
>    と定める。本群を（古典）**モジュラー群**（modular group）という。
>
> 2. 特別な行列$T, S \in \mathrm{SL}_2(\mathbb{Z})$を
>
>    $$
>    T := \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \qquad
>    S := \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}
>    $$
>
>    と定める。これらは$T\tau = \tau + 1,\ S\tau = -\frac{1}{\tau}$として働き、$S^2 = -I$および$(ST)^3 = -I$を満たす。
>
> 3. 上半平面$\mathbb{H}$内の閉部分集合$\mathcal{F}$および開部分集合$\mathcal{F}^\circ$を
>
>    $$
>    \mathcal{F} := \left\{\tau \in \mathbb{H} : \lvert\operatorname{Re}(\tau)\rvert \le \frac{1}{2},\ \lvert\tau\rvert \ge 1\right\}, \qquad
>    \mathcal{F}^\circ := \left\{\tau \in \mathbb{H} : \lvert\operatorname{Re}(\tau)\rvert < \frac{1}{2},\ \lvert\tau\rvert > 1\right\}
>    $$
>
>    と定め、$\mathcal{F}$をモジュラー群の（標準）**基本領域**（fundamental domain）という。さらに$\mathcal{F}$の境界$\partial\mathcal{F}$上の特別な点として、$i \in \mathbb{H}$と$1$の原始$3$乗根
>
>    $$
>    \rho := e\!\left(\frac{1}{3}\right) = e^{2\pi i/3} = -\frac{1}{2} + i\frac{\sqrt{3}}{2} \in \mathbb{H}, \qquad
>    \rho + 1 = T\rho = e^{\pi i/3} = \frac{1}{2} + i\frac{\sqrt{3}}{2} = -\overline{\rho} \in \mathbb{H}
>    $$
>
>    をおく（$\rho^2 + \rho + 1 = 0$かつ$\rho^3 = 1$）。

$(ST)^3 = -I$は直接の行列乗算で確かめられる：$ST = \begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix}$より$(ST)^2 = \begin{pmatrix} -1 & -1 \\ 1 & 0 \end{pmatrix}$、$(ST)^3 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -I$となる。同様に$S T^{-1} = \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}$も$(S T^{-1})^3 = I$（$T^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}$）を満たす。

まず具体的な複素数$\tau_0 := \frac{7 + i}{5} \in \mathbb{H}$を手で動かして、$T$と$S$の反復がどう点$\tau_0$を基本領域$\mathcal{F}$へ引き上げるかを体験しよう。$\operatorname{Re}(\tau_0) = \frac{7}{5}$を$[-\frac{1}{2}, \frac{1}{2}]$へ入れるには$T^{-1}$を$1$回掛ければよく、$T^{-1}\tau_0 = \frac{2 + i}{5}$となる。この点は絶対値の二乗が$\frac{4 + 1}{25} = \frac{1}{5} < 1$と単位円の内側にあるため、$S$を施すと虚部が大きくなって

$$
S T^{-1}\tau_0 = -\frac{5}{2 + i} = -\frac{5(2 - i)}{5} = -2 + i
$$

へ跳び上がる。最後に実部を戻すために$T^2$を施せば$T^2 S T^{-1}\tau_0 = i \in \mathcal{F}$に到達する。

基本領域$\mathcal{F}$の境界$\partial\mathcal{F}$の形も接線の傾きから確かめておこう。$\partial\mathcal{F}$は左縦辺$\{-\frac{1}{2} + iy : y \ge \frac{\sqrt{3}}{2}\}$、底の単位円弧$\{e^{i\theta} : \frac{\pi}{3} \le \theta \le \frac{2\pi}{3}\}$、および右縦辺$\{\frac{1}{2} + iy : y \ge \frac{\sqrt{3}}{2}\}$の$3$片からなる。単位円上半円$y(x) = \sqrt{1 - x^2}$の導関数は$y'(x) = \frac{-x}{\sqrt{1 - x^2}}$であるから、左端$\rho = -\frac{1}{2} + i\frac{\sqrt{3}}{2}$における接線の傾きは$y'(-\frac{1}{2}) = \frac{1}{\sqrt{3}} = \tan\frac{\pi}{6}$となる。

すなわち底弧が$\rho$から$i$へ向かう接線方向は正の実軸から角$\frac{\pi}{6}$にあり、左縦辺が上向きに伸びる方向は角$\frac{\pi}{2}$であるから、両者が$\mathcal{F}$の内側になす角は$\frac{\pi}{2} - \frac{\pi}{6} = \frac{\pi}{3}$である。同様に右端$\rho + 1$でも$y'(\frac{1}{2}) = -\frac{1}{\sqrt{3}} = \tan\frac{5\pi}{6}$より、左向き接線方向（角$\frac{5\pi}{6}$）と上向き縦辺（角$\frac{\pi}{2}$）のなす$\mathcal{F}$の内角は$\frac{5\pi}{6} - \frac{\pi}{2} = \frac{\pi}{3}$となる。一方、点$i = (0, 1)$では$y'(0) = 0$ゆえ単位円弧が水平接線を持ち、$\mathcal{F}$の内角は$\pi$である。

さて、上の手計算では都合よく$\mathcal{F}$にたどり着いたが、一般の点$\tau \in \mathbb{H}$でもこの手順は必ず有限回で止まるだろうか。また一度$\mathcal{F}$に入った点が$\mathrm{SL}_2(\mathbb{Z})$の別の変換で$\mathcal{F}$の別の場所へ移ることがあるとすれば、どこまでが同一視されるのか。次の定理（ミルンの講義録[`[MilneMF]`](../references/bibliography.md#bib-milnemf) Theorem 2.12 に対応する基本領域の定理）を自力で証明しよう。証明の鍵は「$\lvert c\tau + d\rvert$を最小化する」ことにあり、そのためには単位行列の下段を含む有限非空集合へ絞ってから<!--mn:mn-46-2-->最小元を選ぶことが肝要である。

::: margin mn-46-2 | 最小元の存在保証 | 単位行列の下段を含む有限非空集合へ絞ってから
$\mathrm{SL}_2(\mathbb{Z})$は無限群なので、すべての$\gamma \in G$にわたる$\operatorname{Im}(\gamma\tau)$の上限が実際に達成されるかはその場では分かりません。下段$(c, d)$で$\lvert c\tau + d\rvert \le 1$なる有限集合へ絞れば、$(0, 1)$が必ず属するため空でなく、最小元が確実に存在します。
:::

<a id="thm-46-1"></a>
> **定理 46.1（$\mathrm{SL}_2(\mathbb{Z})$の基本領域・境界同値関係と$S, T$による生成）**
> 1. **基本領域による被覆**：$G := \langle S, T\rangle \subseteq \mathrm{SL}_2(\mathbb{Z})$（$S, T$が生成する部分群）とおくとき、任意の$\tau \in \mathbb{H}$に対して$g\tau \in \mathcal{F}$を満たす$g \in G$が存在する。とくに$\mathbb{H} = \bigcup_{\gamma \in \mathrm{SL}_2(\mathbb{Z})} \gamma\mathcal{F}$が成り立つ。
>
> 2. **内部の非同値性と境界の同値関係の完全分類**：$\tau \in \mathcal{F}$と$\gamma \in \mathrm{SL}_2(\mathbb{Z})$が$\tau' := \gamma\tau \in \mathcal{F}$を満たすとする。$[\gamma] \ne [I]$（すなわち$\gamma \ne \pm I$）となるのは$\tau, \tau' \in \partial\mathcal{F}$のときに限られ、組$(\tau, \tau')$と$\mathrm{PSL}_2(\mathbb{Z})$の類$[\gamma] \ne [I]$は次のすべての場合で尽くされる：
>    - **垂直辺の対**：$\operatorname{Re}(\tau) = -\frac{1}{2}$のとき$\tau' = \tau + 1$かつ$[\gamma] = [T]$（ただし端点の組$(\tau, \tau') = (\rho, \rho + 1)$では$[T], [S], [TST]$の$3$類）、逆に$\operatorname{Re}(\tau) = \frac{1}{2}$のとき$\tau' = \tau - 1$かつ$[\gamma] = [T^{-1}]$（ただし$(\rho + 1, \rho)$では$[T^{-1}], [S], [T^{-1}ST^{-1}]$の$3$類）。
>    - **単位円弧の対**：$\lvert\tau\rvert = 1$かつ$\tau \notin \{i, \rho, \rho + 1\}$のとき、$\tau' = -\frac{1}{\tau} = -\overline{\tau} \ne \tau$かつ$[\gamma] = [S]$。
>    - **自己固定される境界点**：$\tau = \tau' = i$における$[\gamma] = [S]$、$\tau = \tau' = \rho$における$[\gamma] \in \{[ST], [T^{-1}S]\}$（$[T^{-1}S] = [(ST)^2]$）、および$\tau = \tau' = \rho + 1$における$[\gamma] \in \{[ST^{-1}], [TS]\}$（$[TS] = [(ST^{-1})^2]$）。
>
>    とくに$\tau \in \mathcal{F}^\circ$かつ$\gamma\tau \in \mathcal{F}$ならば$\gamma = \pm I$かつ$\gamma\tau = \tau$である。
>
> 3. **$S$と$T$による生成**：$\mathrm{SL}_2(\mathbb{Z}) = \langle S, T\rangle$が成り立つ。

**証明.** **(1)** $\tau = x + iy \in \mathbb{H}$（$y > 0$）を固定し、部分群$G = \langle S, T\rangle$の行列の下段の集合

$$
C_\tau := \left\{(c, d) \in \mathbb{Z}^2 : \exists a, b \in \mathbb{Z},\ \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in G\right\}
$$

を考える。単位行列$I \in G$の下段$(0, 1)$は$C_\tau$に属し$\lvert 0\cdot\tau + 1\rvert = 1$を満たすから、部分集合

$$
C_{\tau, \le 1} := \bigl\{(c, d) \in C_\tau : \lvert c\tau + d\rvert \le 1\bigr\}
$$

は$(0, 1)$を含み空でない。また$(c, d) \in C_{\tau, \le 1}$に対して$(cx + d)^2 + c^2 y^2 = \lvert c\tau + d\rvert^2 \le 1$より$\lvert c\rvert \le \frac{1}{y}$かつ$\lvert cx + d\rvert \le 1$（したがって$\lvert d\rvert \le 1 + \lvert c\rvert\lvert x\rvert \le 1 + \frac{\lvert x\rvert}{y}$）となるため、整数対の集合$C_{\tau, \le 1}$は有限集合である。よって$\lvert c\tau + d\rvert$は$C_{\tau, \le 1}$上で（したがって$C_\tau$全体の上で）最小値をとり、対応する行列$g_0 = \begin{pmatrix} a_0 & b_0 \\ c_0 & d_0 \end{pmatrix} \in G$が存在する。この$g_0$は$\operatorname{Im}(g\tau) = \frac{y}{\lvert c\tau + d\rvert^2}$を全$g \in G$の中で最大化する。

次に実数$\operatorname{Re}(g_0\tau)$に対して$n := -\lfloor\operatorname{Re}(g_0\tau) + \frac{1}{2}\rfloor \in \mathbb{Z}$を選び、$g := T^n g_0 \in G$とおく。$T^n$は実部のみを$n$だけ平行移動して$\lvert\operatorname{Re}(g\tau)\rvert \le \frac{1}{2}$とし、虚部を変えない（行列の下段$(c_0, d_0)$も変わらない）ため、$\operatorname{Im}(g\tau) = \operatorname{Im}(g_0\tau)$も依然として$G$上の最大値である。もし$\lvert g\tau\rvert < 1$であったならば、$Sg \in G$について

$$
\operatorname{Im}(Sg\tau) = \frac{\operatorname{Im}(g\tau)}{\lvert g\tau\rvert^2} > \operatorname{Im}(g\tau)
$$

となって最大性に矛盾する。ゆえに$\lvert g\tau\rvert \ge 1$かつ$\lvert\operatorname{Re}(g\tau)\rvert \le \frac{1}{2}$、すなわち$g\tau \in \mathcal{F}$が成り立つ。

**(2)** $\tau = x + iy \in \mathcal{F}$および$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対し$\tau' := \gamma\tau \in \mathcal{F}$とおく。$\mathcal{F}$の定義から$x^2 \le \frac{1}{4}$かつ$x^2 + y^2 \ge 1$ゆえ$y^2 \ge \frac{3}{4}$、すなわち$y \ge \frac{\sqrt{3}}{2}$であり、$\tau' \in \mathcal{F}$についても同様に$\operatorname{Im}(\tau') \ge \frac{\sqrt{3}}{2}$が成り立つ。虚部変換式と$(cx + d)^2 \ge 0$から

$$
\frac{\sqrt{3}}{2} \le \operatorname{Im}(\tau') = \frac{y}{(cx + d)^2 + c^2 y^2}
$$

となる。もし$c \ne 0$なら分母は$c^2 y^2$以上ゆえ$c^2 y \operatorname{Im}(\tau') \le 1$であり、$y \operatorname{Im}(\tau') \ge \frac{3}{4}$から$c^2 \le \frac{4}{3}$、すなわち$\lvert c\rvert \le 1$を得る。よって$c \in \{0, 1, -1\}$に限られる。$[\gamma] = \{\gamma, -\gamma\}$ゆえ、符号を適切に選んで$c \ge 0$の代表元$\gamma$（すなわち$c \in \{0, 1\}$）をとり、すべての場合を網羅する。

- **$c = 0$のとき**
  $ad - bc = ad = 1$より$a = d = \pm 1$であり、必要なら$\gamma$を$-\gamma$に替えて$a = d = 1$、すなわち$\gamma = T^b$（$\tau' = \tau + b,\ b \in \mathbb{Z}$）とおける。$\lvert x\rvert \le \frac{1}{2}$と$\lvert x + b\rvert \le \frac{1}{2}$より$\lvert b\rvert \le \lvert x + b\rvert + \lvert x\rvert \le 1$ゆえ$b \in \{0, 1, -1\}$のみである。$b = 0$なら$\gamma = I$、$b = 1$なら$x = -\frac{1}{2},\ \tau' = \tau + 1,\ [\gamma] = [T]$、$b = -1$なら$x = \frac{1}{2},\ \tau' = \tau - 1,\ [\gamma] = [T^{-1}]$である。

- **$c = 1$のとき**
  $ad - b = 1$より$b = ad - 1$となり、行列乗算から$\gamma = \begin{pmatrix} a & ad - 1 \\ 1 & d \end{pmatrix} = T^a S T^d$（すなわち$\tau' = a - \frac{1}{\tau + d}$）と一意に表される。もし整数$d$が$\lvert d\rvert \ge 2$を満たすならば、$\lvert x\rvert \le \frac{1}{2}$より$\lvert x + d\rvert \ge \frac{3}{2}$かつ$y \ge \frac{\sqrt{3}}{2}$ゆえ相加相乗平均より$(x + d)^2 + y^2 \ge \frac{9}{4} + y^2 \ge 3y$となり、$\operatorname{Im}(\tau') = \frac{y}{(x + d)^2 + y^2} \le \frac{1}{3} < \frac{\sqrt{3}}{2}$となって$\tau' \in \mathcal{F}$に矛盾する。したがって$d \in \{0, 1, -1\}$に限られる。以下$d$の値ごとにすべての$a \in \mathbb{Z}$を調べる。

  1. **$d = 0$（$\gamma = T^a S,\ \tau' = a - \frac{1}{\tau} = a - \frac{x - iy}{\lvert\tau\rvert^2}$）**
     $\lvert\operatorname{Re}(\tau')\rvert = \left\lvert a - \frac{x}{\lvert\tau\rvert^2}\right\rvert \le \frac{1}{2}$と$\left\lvert\frac{x}{\lvert\tau\rvert^2}\right\rvert \le \frac{1/2}{1} = \frac{1}{2}$から$\lvert a\rvert \le 1$ゆえ$a \in \{0, 1, -1\}$に限る。$a = 0$では$\lvert\tau'\rvert = \frac{1}{\lvert\tau\rvert} \ge 1$と$\lvert\tau\rvert \ge 1$から$\lvert\tau\rvert = 1$かつ$\tau' = -\frac{1}{\tau} = -\overline{\tau}$を得る（とくに$\tau' = \tau \iff x = 0 \iff \tau = i$で$[\gamma] = [S]$、$(\tau, \tau') = (\rho, \rho + 1)$および$(\rho + 1, \rho)$でも$[\gamma] = [S]$）。

     $a = 1$では$\operatorname{Re}(\tau') = 1 - \frac{x}{\lvert\tau\rvert^2} \le \frac{1}{2}$から$\frac{x}{\lvert\tau\rvert^2} \ge \frac{1}{2}$が必要であり、$x \le \frac{1}{2}$かつ$\lvert\tau\rvert \ge 1$から等号$x = \frac{1}{2}$と$\lvert\tau\rvert = 1$すなわち$\tau = \rho + 1$が強制される（このとき$\tau' = 1 - \frac{1}{\rho + 1} = 1 - (-\rho) = \rho + 1 = \tau'$であり、$\gamma = TS = (ST^{-1})^2$）。$a = -1$では$-1 - \frac{x}{\lvert\tau\rvert^2} \ge -\frac{1}{2}$から$-\frac{x}{\lvert\tau\rvert^2} \ge \frac{1}{2}$となり同様に$x = -\frac{1}{2},\ \lvert\tau\rvert = 1$すなわち$\tau = \rho = \tau'$（$\gamma = T^{-1}S = (ST)^2$）を得る。
  2. **$d = 1$（$\gamma = T^a S T,\ \tau' = a - \frac{1}{\tau + 1}$）**
     $\operatorname{Im}(\tau') = \frac{y}{(x + 1)^2 + y^2} \ge \frac{\sqrt{3}}{2}$を平方完成すると$(x + 1)^2 + \bigl(y - \frac{1}{\sqrt{3}}\bigr)^2 \le \frac{1}{3}$となる。一方、$\tau \in \mathcal{F}$では$x + 1 \ge \frac{1}{2}$かつ$y - \frac{1}{\sqrt{3}} \ge \frac{\sqrt{3}}{2} - \frac{1}{\sqrt{3}} = \frac{1}{2\sqrt{3}} > 0$であるため左辺は$\frac{1}{4} + \frac{1}{12} = \frac{1}{3}$以上であり、等号$x = -\frac{1}{2},\ y = \frac{\sqrt{3}}{2}$すなわち$\tau = \rho$が強制される。このとき$\rho + 1 = e^{\pi i/3}$ゆえ$-\frac{1}{\rho + 1} = -e^{-\pi i/3} = \rho$となり、$\tau' = a + \rho = (a - \frac{1}{2}) + i\frac{\sqrt{3}}{2}$となる。$\lvert a - \frac{1}{2}\rvert \le \frac{1}{2}$を満たす整数は$a = 0$（$\gamma = ST,\ \tau' = \rho$）と$a = 1$（$\gamma = TST,\ \tau' = \rho + 1$）のみである。
  3. **$d = -1$（$\gamma = T^a S T^{-1},\ \tau' = a - \frac{1}{\tau - 1}$）**
     同様に$(x - 1)^2 + \bigl(y - \frac{1}{\sqrt{3}}\bigr)^2 \le \frac{1}{3}$であり、$1 - x \ge \frac{1}{2}$と$y - \frac{1}{\sqrt{3}} \ge \frac{1}{2\sqrt{3}}$から$\tau = \rho + 1$が強制される。このとき$\rho = e^{2\pi i/3}$ゆえ$-\frac{1}{\tau - 1} = -\frac{1}{\rho} = \rho + 1$となり、$\tau' = a + \rho + 1 = (a + \frac{1}{2}) + i\frac{\sqrt{3}}{2}$を得る。$\lvert a + \frac{1}{2}\rvert \le \frac{1}{2}$を満たす整数は$a = 0$（$\gamma = ST^{-1},\ \tau' = \rho + 1$）と$a = -1$（$\gamma = T^{-1}ST^{-1},\ \tau' = \rho$）のみである。

以上により、非自明な類$[\gamma] \ne [I]$が生じる組$(\tau, \tau')$と類$[\gamma]$が主張(2)のリストに尽くされること（とくに$\rho \mapsto \rho + 1$を送る類が$[T], [S], [TST]$のちょうど$3$類であること）が示され、内点$\tau \in \mathcal{F}^\circ$はいずれの境界条件も満たさないため$\gamma = \pm I$に限られる。

**(3)** 内点$\tau_0 := 2i \in \mathcal{F}^\circ$をとる。任意の$\gamma \in \mathrm{SL}_2(\mathbb{Z})$に対し$\gamma\tau_0 \in \mathbb{H}$であるから、(1)より$g(\gamma\tau_0) = (g\gamma)\tau_0 \in \mathcal{F}$を満たす$g \in G$が存在する。(2)を$\tau_0 \in \mathcal{F}^\circ$と$g\gamma$へ適用すれば$g\gamma = \pm I$となる。$-I = S^2 \in G$ゆえ$\gamma = \pm g^{-1} \in G = \langle S, T\rangle$が従う。$\blacksquare$

後の<!--ref:modular-forms-theta#sec-46-4|§{n}.4-->[§46.4](#sec-46-4)<!--/ref-->で零点の個数を周回積分で数えるために、基本領域$\mathcal{F}$の境界$\partial\mathcal{F}$の向きと貼り合わせの対応を見抜いておこう。$\mathcal{F}$の内部$\mathcal{F}^\circ$を常に左手に見る**正の向き**（反時計回り）で境界を辿ると、左の垂直辺$L_-$は上から下（$\rho$へ向かう向き）へ進み、底の左半弧$C_-$は$\rho \to i$へ進み、底の右半弧$C_+$は$i \to \rho + 1$へ進み、右の垂直辺$L_+$は下（$\rho + 1$）から上へ進む。

ここに写像$T$と$S$を施すと、$T$は左垂直辺$L_-$（下向き）を右垂直辺$L_+$の上へ移すが、写された矢印は下向きであるから右垂直辺の正の向き（上向き）とは逆向きになる。同様に$S(e^{i\theta}) = -e^{-i\theta} = e^{i(\pi - \theta)}$であるから、$S$は底の左半弧$C_-$（$\rho \to i$）を右半弧の上へ$\rho + 1 \to i$と移し、これも基本領域の境界に沿う進行方向とは逆向きに重なる<!--mn:mn-46-1-->。

::: margin mn-46-1 | 平面の向きと境界の向き | 基本領域の境界に沿う進行方向とは逆向きに重なる
$T$と$S$自体は正則写像であり、複素平面における回転の向き（等角性）を保ちます。境界の矢印が逆向きになるのは、$T$や$S$が$\mathcal{F}$の左側や下側の境界を隣接タイル$T(\mathcal{F})$・$S(\mathcal{F})$との共有辺へ移す際、隣り合う$2$つの領域の内側が互いに反対側にあるためです。
:::

さらに、境界上の**普通の点の組**と特別な点（後の<!--ref:modular-forms-theta#sec-46-3|§{n}.3-->[§46.3](#sec-46-3)<!--/ref-->で確定する楕円点）の幾何学的な違いも確認しておこう。$\tau \in \partial\mathcal{F} \setminus \{i, \rho, \rho + 1\}$は$\mathcal{F}$内にちょうど$1$つの相棒$\tau' \ne \tau$を持ち、両点での$\mathcal{F}$の内角はともに$\pi$であるから、$2$点を合わせると$2\pi$（全周$1$周分）をなす。

これに対して$i$は$\mathcal{F}$内に相棒を持たず自分自身に重なり、内角は$\pi$（全周の$\frac{1}{2}$）だけである。また端点$\rho$と$\rho + 1$は$T\rho = \rho + 1$で結ばれる$2$点であるが、接線計算で確かめた通り各点での内角は$\frac{\pi}{3}$にとどまるため、$2$点を合わせても$\frac{2\pi}{3}$（全周の$\frac{1}{3}$）にしかならない。この角度の比$1 : \frac{1}{2} : \frac{1}{3}$が、そのまま<!--ref:modular-forms-theta#sec-46-4|§{n}.4-->[§46.4](#sec-46-4)<!--/ref-->の零点公式における分母$1, 2, 3$となる。

<a id="fig-46-01"></a>
::: figure fig-46-01 静止図 46.1：基本領域の辺はどこと重なるか（未実装）
上半平面$\mathbb{H}$上の閉基本領域$\mathcal{F} = \{\tau = x + iy \in \mathbb{H} : \lvert x\rvert \le \frac{1}{2},\ \lvert\tau\rvert \ge 1\}$と、正の向き（反時計回り）の境界辺の対応を示す。左縦辺（下向き）は$T\colon \tau \mapsto \tau + 1$で右縦辺（上向き）に、底の左半弧（$\rho \to i$）は$S\colon \tau \mapsto -1/\tau$で右半弧（$i \to \rho + 1$）にそれぞれ逆向きで重なる一方、上端は$i\infty$へ無限に開いている。また端点$\rho = -\frac{1}{2} + i\frac{\sqrt{3}}{2},\ \rho + 1$の内角$\frac{\pi}{3}$と点$i$の内角$\pi$が、<!--ref:modular-forms-theta#sec-46-4|§{n}.4-->[§46.4](#sec-46-4)<!--/ref-->で偏角の原理を適用する際の重みを定める。
:::

---

<a id="sec-46-2"></a>
## §46.2 変換則と尖点形式

::: prereq
### 複素対数の枝とスリット平面 | <!--ref:complex-powers#def-5-4|第{n}章 §{n}.4 定義 {n}.4-->[第5章 §5.4 定義 5.4](./ch05-holomorphic-and-complex-powers.md#def-5-4)<!--/ref-->・<!--ref:complex-powers#thm-5-4|定理 {n}.4-->[定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref-->
任意の半直線$L_\alpha$を除いた領域$\mathbb{C} \setminus L_\alpha$上の正則な複素対数の枝の存在。

### ローラン展開と除去可能特異点定理 | <!--ref:residues#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-laurent-series-and-residues.md#thm-8-1)<!--/ref-->・<!--ref:residues#thm-8-2|§{n}.2 定理 {n}.2-->[§8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->
穿孔開円板上のローラン展開、および穿孔近傍での有界性による除去可能特異点の判定。

### 格子テータ級数と偶自己双対格子の変換則 | <!--ref:lattice-poisson-theta#prop-45-2|第{n}章 命題 {n}.2-->[第45章 命題 45.2](./ch45-lattice-poisson-and-theta-series.md#prop-45-2)<!--/ref-->・<!--ref:lattice-poisson-theta#prop-45-3|命題 {n}.3-->[命題 45.3](./ch45-lattice-poisson-and-theta-series.md#prop-45-3)<!--/ref-->
格子テータ級数の正則性・$u = e(\tau)$展開と、偶自己双対格子の周期性および反転公式。

### モジュラー群の生成元 | <!--ref:modular-forms-theta#thm-46-1|§{n}.1 定理 {n}.1-->[§46.1 定理 46.1](#thm-46-1)<!--/ref-->
$\mathrm{SL}_2(\mathbb{Z}) = \langle S, T\rangle$およびコサイクル関係式$j(\gamma_1\gamma_2, \tau) = j(\gamma_1, \gamma_2\tau)j(\gamma_2, \tau)$。
:::

<!--ref:lattice-poisson-theta#prop-45-3|第{n}章 命題 {n}.3-->[第45章 命題 45.3](./ch45-lattice-poisson-and-theta-series.md#prop-45-3)<!--/ref-->で見た一般の自己双対格子に対する反転公式$\theta_L(-1/\tau) = (\tau/i)^{r/2}\theta_L(\tau)$では、階数$r$が奇数であれば$\tau^{r/2}$の半整数べきの枝を選ぶ必要が生じ、また奇格子では$\theta_L(\tau + 1) = \theta_L(\tau)$ではなく$\tau + 2$の周期しか持たないため$\mathrm{SL}_2(\mathbb{Z})$の真部分群しか保たない。しかし$E_8$のように偶かつ自己双対な格子では、後に本節の定理 46.2 で証明する通り階数$r$が必ず$8$の倍数になり、$(\tau/i)^{r/2} = \tau^{r/2}$と**整数重さ**の係数因子に落ち、しかも周期$1$を保つため全モジュラー群$\mathrm{SL}_2(\mathbb{Z})$の対称性の中にぴたりと収まる。

この幸運な枠組み――整数$k \in \mathbb{Z}$を重さとし、古典の全モジュラー群$\mathrm{SL}_2(\mathbb{Z})$に対して変換則を満たす関数――に舞台を絞ることで、<!--ref:modular-forms-theta#sec-46-4|§{n}.4-->[§46.4](#sec-46-4)<!--/ref-->の零点計数と有限次元性がそのまま適用でき、次章<!--ch:lattice-theta-poincare-->[第47章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->での$E_8$の全フーリエ係数の決定へと直結する。なお本節では変換則$f(\gamma\tau) = (c\tau + d)^k f(\tau)$の指数$k$そのものを重さと呼ぶ<!--mn:mn-46-3-->。

::: margin mn-46-3 | 参考文献における重さの規約 | の指数$k$そのものを重さと呼ぶ
古典的な文献の中には（[`[MilneMF]`](../references/bibliography.md#bib-milnemf) のように）、$(c\tau + d)^{2k}$の変換則を満たすものを「重さ$k$」と表記する流儀もあります。本書では現代の標準（[`[ZagMF]`](../references/bibliography.md#bib-zagmf) 等）に揃え、$(c\tau + d)^k$の指数$k \in \mathbb{Z}$を重さと呼びます。
:::

まず、$\mathrm{SL}_2(\mathbb{Z})$全体の変換則を$2$つの生成元$T, S$だけで判定できることと、周期$1$関数を変数$u = e(\tau) = e^{2\pi i\tau}$の関数へ翻訳する際の正則性条件を補題として確立しよう。

<a id="lem-46-1"></a>
> **補題 46.1（重さ$k$変換則の生成元判定と$u = e(\tau)$展開の正則性）**
> 1. **生成元による変換則の判定と奇数重さの消滅**
>    整数$k \in \mathbb{Z}$と関数$f\colon \mathbb{H} \to \mathbb{C}$に対して、次の$2$条件は同値である：
>    - (a) すべての$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$とすべての$\tau \in \mathbb{H}$に対して、$f(\gamma\tau) = (c\tau + d)^k f(\tau)$。
>    - (b) すべての$\tau \in \mathbb{H}$に対して、$f(\tau + 1) = f(\tau)$かつ$f(-1/\tau) = \tau^k f(\tau)$。
>
>    とくに$k$が奇数のとき、(a)を満たす関数は恒等的に零（$f \equiv 0$）に限られる。
>
> 2. **穿孔開円板$D_1^*$への変数変換と無限遠での有界性・正則性**
>    $\mathbb{H}$上の正則関数$f$が$f(\tau + 1) = f(\tau)$（$\forall \tau \in \mathbb{H}$）を満たすとする。写像$e\colon \mathbb{H} \to D_1^* := \{u \in \mathbb{C} : 0 < \lvert u\rvert < 1\}$（$e(\tau) = e^{2\pi i\tau}$）は全射であり、$\widetilde{f}(e(\tau)) := f(\tau)$によって$D_1^*$上の関数$\widetilde{f}$が良定義かつ**$D_1^*$上で正則**となり、一意なローラン展開
>
>    $$
>    f(\tau) = \widetilde{f}(u) = \sum_{n=-\infty}^\infty a_n u^n \qquad \bigl(u = e(\tau),\ \tau \in \mathbb{H}\bigr)
>    $$
>
>    をもつ。さらに次の$3$条件は互いに同値である：
>    - (i) すべての負の整数$n < 0$に対して$a_n = 0$（すなわち$\widetilde{f}$が開円板$D(0, 1)$上の正則関数へ延長でき、$\widetilde{f}(0) = a_0$）。
>    - (ii) 有限極限$\lim_{\operatorname{Im}(\tau) \to +\infty} f(\tau)$が存在する（その極限値は$a_0$）。
>    - (iii) ある実数$Y_1 > 0$と定数$M > 0$が存在して、$\operatorname{Im}(\tau) \ge Y_1$を満たすすべての$\tau \in \mathbb{H}$で$\lvert f(\tau)\rvert \le M$。

**証明.** **(1)** (a)$\implies$(b)は$\gamma = T, S$の代入から自明である。逆に(b)を仮定し、$H := \{\gamma \in \mathrm{SL}_2(\mathbb{Z}) : \forall\tau \in \mathbb{H},\ f(\gamma\tau) = j(\gamma, \tau)^k f(\tau)\}$とおく。任意の$z_1, z_2 \in \mathbb{C} \setminus \{0\}$と整数$k \in \mathbb{Z}$について指数法則$(z_1 z_2)^k = z_1^k z_2^k$が成り立つため、$\gamma_1, \gamma_2 \in H$ならコサイクル関係式より

$$
\begin{aligned}
f\bigl((\gamma_1\gamma_2)\tau\bigr)
&= f\bigl(\gamma_1(\gamma_2\tau)\bigr)
= j(\gamma_1, \gamma_2\tau)^k f(\gamma_2\tau) \\
&= j(\gamma_1, \gamma_2\tau)^k j(\gamma_2, \tau)^k f(\tau)
= j(\gamma_1\gamma_2, \tau)^k f(\tau)
\end{aligned}
$$

となり$\gamma_1\gamma_2 \in H$である。また$\gamma \in H$なら$\tau' := \gamma^{-1}\tau \in \mathbb{H}$と$1 = j(I, \tau') = j(\gamma, \gamma^{-1}\tau)j(\gamma^{-1}, \tau)$から$f(\tau) = f(\gamma\tau') = j(\gamma, \gamma^{-1}\tau)^k f(\gamma^{-1}\tau)$ゆえ$f(\gamma^{-1}\tau) = j(\gamma^{-1}, \tau)^k f(\tau)$、すなわち$\gamma^{-1} \in H$を得る。したがって$H$は$T, S$を含む$\mathrm{SL}_2(\mathbb{Z})$の部分群であり、<!--ref:modular-forms-theta#thm-46-1|定理 {n}.1-->[定理 46.1](#thm-46-1)<!--/ref-->(3)の$\mathrm{SL}_2(\mathbb{Z}) = \langle S, T\rangle$より$H = \mathrm{SL}_2(\mathbb{Z})$となって(a)が従う。とくに$k$が奇数なら$\gamma = -I$を(a)に代入して$f(\tau) = (-1)^k f(\tau) = -f(\tau)$を得るため$f \equiv 0$である。

**(2)** $\tau = x + iy \in \mathbb{H}$に対し$\lvert e(\tau)\rvert = e^{-2\pi y} \in (0, 1)$ゆえ$e(\mathbb{H}) \subseteq D_1^*$である。任意の$u_0 \in D_1^*$を極形式で$u_0 = r_0 e^{i\theta_0}$（$0 < r_0 < 1,\ \theta_0 \in \mathbb{R}$）と書けば、$\tau_0 := \frac{\theta_0}{2\pi} + i\frac{-\log r_0}{2\pi} \in \mathbb{H}$が$e(\tau_0) = u_0$を満たすから$e\colon \mathbb{H} \to D_1^*$は全射である。また$e(\tau_1) = e(\tau_2) \iff e^{2\pi i(\tau_1 - \tau_2)} = 1 \iff \tau_1 - \tau_2 \in \mathbb{Z}$（<!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->(3)）および仮定$f(\tau + 1) = f(\tau)$から、$\widetilde{f}(u)$は$D_1^*$上で代表元$\tau$の選び方に依らず一意に定まる。

$\widetilde{f}$の$D_1^*$上の正則性を確かめるため、任意の点$u_0 = r_0 e^{i\theta_0} \in D_1^*$を固定する。$-u_0$方向の半直線$L_{-u_0} := \{-t u_0 : t \ge 0\}$を除いた領域$\mathbb{C} \setminus L_{-u_0}$上で、<!--ref:complex-powers#thm-5-4|第{n}章 定理 {n}.4-->[第5章 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref-->(3)と同じ回転により局所対数

$$
g_{u_0}(u) := \operatorname{Log}\bigl(e^{-i\theta_0} u\bigr) + i\theta_0
$$

を定める。半径$\delta := \min(r_0, 1 - r_0) > 0$の開円板$D(u_0, \delta)$は$D_1^* \setminus L_{-u_0}$に含まれる（$-t u_0$との距離が$r_0$以上）。この上で$g_{u_0}$は正則であり$\exp(g_{u_0}(u)) = u$を満たすから、$\tau(u) := \frac{1}{2\pi i}g_{u_0}(u)$とおけば$\operatorname{Im}(\tau(u)) = -\frac{\log\lvert u\rvert}{2\pi} > 0$（よって$\tau(u) \in \mathbb{H}$）かつ$e(\tau(u)) = u$である。したがって$D(u_0, \delta)$上で$\widetilde{f}(u) = f(\tau(u))$が成り立ち、正則関数の合成として$\widetilde{f}$は$u_0$の近傍で正則である。$u_0 \in D_1^*$は任意ゆえ$\widetilde{f}$は穿孔開円板$D_1^*$全体で正則となり、<!--ref:residues#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-laurent-series-and-residues.md#thm-8-1)<!--/ref-->によりローラン展開$\widetilde{f}(u) = \sum_{n=-\infty}^\infty a_n u^n$（$u \in D_1^*$）が一意に定まる。

後半の同値性では、$\lvert u\rvert = e^{-2\pi\operatorname{Im}(\tau)}$より$0 < \lvert u\rvert \le e^{-2\pi Y_1} \iff \operatorname{Im}(\tau) \ge Y_1$、および$u \to 0 \iff \operatorname{Im}(\tau) \to +\infty$に注意する。(i)$\implies$(ii)では延長された正則関数$\widetilde{f}$の連続性から$\lim_{\operatorname{Im}(\tau) \to +\infty} f(\tau) = \lim_{u \to 0}\widetilde{f}(u) = \widetilde{f}(0) = a_0$。(ii)$\implies$(iii)では$u \to 0$で有限極限を持つことから十分小さい穿孔円板$0 < \lvert u\rvert \le e^{-2\pi Y_1}$上で有界（$u = 0$の極限値に$1$を足した上界で抑えられる）。(iii)$\implies$(i)では$D^*(0, e^{-2\pi Y_1})$上で$\lvert\widetilde{f}(u)\rvert \le M$となるため、リーマンの除去可能特異点定理（<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->(1)）から$u = 0$は除去可能特異点となり全$n < 0$で$a_n = 0$を得る。$\blacksquare$

なぜ補題 46.1(2)の無限遠での正則性条件をわざわざ課すのだろうか。たとえば$f(\tau) := e(-\tau) = u^{-1}$は$\mathbb{H}$上で正則であり$f(\tau + 1) = f(\tau)$を満たすが、$\operatorname{Im}(\tau) \to +\infty$で$\lvert u^{-1}\rvert = e^{2\pi\operatorname{Im}(\tau)} \to +\infty$と発散する。また後に構成する多項式比や極のある保型関数を排除し、格子テータ級数のように整った対象だけを取り出すために、次の空間を定義する。

<a id="def-46-2"></a>
> **定義 46.2（モジュラー形式空間$M_k(\mathrm{SL}_2(\mathbb{Z}))$と尖点形式空間$S_k(\mathrm{SL}_2(\mathbb{Z}))$）**
> 整数$k \in \mathbb{Z}$を固定する。関数$f\colon \mathbb{H} \to \mathbb{C}$が次の$3$条件をすべて満たすとき、$f$を$\mathrm{SL}_2(\mathbb{Z})$に関する重さ$k$の**モジュラー形式**（modular form）という：
>
> 1. **上半平面上の正則性**：$f$は$\mathbb{H}$上で正則である。
> 2. **重さ$k$のモジュラー変換則**：すべての$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$とすべての$\tau \in \mathbb{H}$に対して、$f(\gamma\tau) = (c\tau + d)^k f(\tau)$。
> 3. **無限遠点における正則性**：$f(\tau) = \sum_{n=0}^\infty a_n u^n$（$u = e(\tau) = e^{2\pi i\tau}$、$\tau \in \mathbb{H}$）の形に展開される（補題 46.1(2)より、$\lim_{\operatorname{Im}(\tau) \to +\infty} f(\tau) = a_0$が有限値として存在することと同値）。
>
> 重さ$k$のモジュラー形式全体の集合を$M_k(\mathrm{SL}_2(\mathbb{Z}))$（文脈が明らかなときは$M_k$）と記す。また、条件(3)において定数項が消えているもの、すなわち
>
> $$
> f(\infty) := a_0 = \lim_{\operatorname{Im}(\tau) \to +\infty} f(\tau) = 0 \qquad
> \left(f(\tau) = \sum_{n=1}^\infty a_n u^n\right)
> $$
>
> を満たす$f \in M_k(\mathrm{SL}_2(\mathbb{Z}))$を重さ$k$の**尖点形式**（または**カスプ形式**、cusp form）といい、その全体を$S_k(\mathrm{SL}_2(\mathbb{Z}))$（または$S_k$）と記す。

各条件が線形結合で保たれるため$M_k(\mathrm{SL}_2(\mathbb{Z}))$は$\mathbb{C}$上のベクトル空間であり、線形汎関数$M_k \to \mathbb{C}$（$f \mapsto a_0 = f(\infty)$）の核として$S_k(\mathrm{SL}_2(\mathbb{Z}))$は部分空間をなす（とくに$\dim_{\mathbb{C}} M_k \le \dim_{\mathbb{C}} S_k + 1$）。また積についても、$f_1 \in M_{k_1}$と$f_2 \in M_{k_2}$なら$(f_1 f_2)(\gamma\tau) = (c\tau + d)^{k_1 + k_2}(f_1 f_2)(\tau)$かつ定数項は$a_0(f_1)a_0(f_2)$となるため、$f_1 f_2 \in M_{k_1 + k_2}$であり、少なくとも一方が尖点形式ならば$f_1 f_2 \in S_{k_1 + k_2}$となる。

それではいよいよ、<!--ch:lattice-poisson-theta-->[第45章](./ch45-lattice-poisson-and-theta-series.md)<!--/ch-->の格子テータ級数がこの空間に属することを確認しよう。次の定理はザギエの解説[`[ZagMF]`](../references/bibliography.md#bib-zagmf) Proposition 12 に対応する結果であるが、ここでは<!--ref:lattice-poisson-theta#prop-45-3|第{n}章 命題 {n}.3-->[第45章 命題 45.3](./ch45-lattice-poisson-and-theta-series.md#prop-45-3)<!--/ref-->の反転公式から、標数$2$の交代形式の線形代数と$W(\tau) := (ST)\tau = -\frac{1}{\tau + 1}$の$3$回反復を用いて自力で完全に証明する。なお$W(\tau)$で$\rho = W(\rho)$を代入すると$\theta_L(\rho)$で割る誘惑に駆られるが、固定点で関数値が零になりうるため正当化できない<!--mn:mn-46-4-->点に注意が必要である。

::: margin mn-46-4 | 固定点での零割りの落とし穴 | 固定点で関数値が零になりうるため正当化できない
実際、後の定理 46.4(3)で証明する通り、$E_8$格子のテータ級数$\theta_{E_8}(\tau)$は$\tau = \rho$でまさに$\theta_{E_8}(\rho) = 0$となります。固定点で割らずに$\tau \in \mathbb{H}$のまま$3$回反復して$(\tau + 1)(W\tau + 1)(W^2\tau + 1) = -1$を求め、すべての項が正になる点$\tau = i$を代入するのが正確な道筋です。
:::

<a id="thm-46-2"></a>
> **定理 46.2（偶自己双対格子の階数$8 \mid r$とテータ級数のモジュラー性）**
> 階数$r \in \mathbb{N}$の実正定値内積空間$(V, B)$内の任意の偶自己双対格子$L$（<!--ref:lattice-poisson-theta#def-45-5|第{n}章 定義 {n}.5-->[第45章 定義 45.5](./ch45-lattice-poisson-and-theta-series.md#def-45-5)<!--/ref-->：$L^\vee = L$かつすべての$x \in L$で$B(x, x) \in 2\mathbb{Z}$）に対して、次が成り立つ：
>
> 1. **階数の$8$の倍数性**：$r$は$8$の倍数である（$8 \mid r$）。
> 2. **テータ級数のモジュラー性**：格子テータ級数$\theta_L(\tau) = \sum_{x \in L} e^{\pi i\tau B(x, x)}$は重さ$\frac{r}{2} \in 4\mathbb{N}$のモジュラー形式$\theta_L \in M_{r/2}(\mathrm{SL}_2(\mathbb{Z}))$であり、定数項$a_0(\theta_L) = 1$（すなわち$\theta_L \not\equiv 0$）をもつ。とくに$\theta_{E_8} \in M_4(\mathrm{SL}_2(\mathbb{Z}))$である。

**証明.** **(1)** まず$L$が偶格子かつ自己双対であることから$r$が偶数であることを示す。$L$の$\mathbb{Z}$-基底$v_1, \dots, v_r$をとり、グラム行列$A := \bigl(B(v_i, v_j)\bigr)_{1 \le i, j \le r}$をおく。<!--ref:lattice-poisson-theta#def-45-5|第{n}章 定義 {n}.5-->[第45章 定義 45.5](./ch45-lattice-poisson-and-theta-series.md#def-45-5)<!--/ref-->の整性と<!--ref:lattice-poisson-theta#thm-45-1|第{n}章 定理 {n}.1-->[第45章 定理 45.1](./ch45-lattice-poisson-and-theta-series.md#thm-45-1)<!--/ref-->より$A \in M_r(\mathbb{Z})$かつ$\det A = \operatorname{covol}(L)^2 = \frac{\operatorname{covol}(L)}{\operatorname{covol}(L^\vee)} = 1$である。

商空間$\overline{L} := L/2L \cong \mathbb{F}_2^r$は素体$\mathbb{F}_2 = \mathbb{Z}/2\mathbb{Z}$上の$r$次元ベクトル空間をなす。$x, y \in L$に対し$\overline{B}(x + 2L, y + 2L) := B(x, y) \bmod 2 \in \mathbb{F}_2$とおけば、$B$の整数値双線形性から$\overline{B}\colon \overline{L} \times \overline{L} \to \mathbb{F}_2$は良定義な双線形形式であり、偶性$B(x, x) \in 2\mathbb{Z}$から全$\overline{x} \in \overline{L}$で$\overline{B}(\overline{x}, \overline{x}) = 0$（交代性）を満たす。さらに基底$v_1 + 2L, \dots, v_r + 2L$に関する表現行列$A \bmod 2 \in M_r(\mathbb{F}_2)$の行列式は$1 \bmod 2 = 1 \in \mathbb{F}_2^\times$ゆえ可逆であり、$\overline{B}$は非退化（全$\overline{y}$で$\overline{B}(\overline{x}, \overline{y}) = 0 \implies \overline{x} = 0$）である。

ここで「$\mathbb{F}_2$上の非退化交代双線形形式$(U, \beta)$をもつ有限次元ベクトル空間の次元$d = \dim_{\mathbb{F}_2} U$は常に偶数である」ことを$d$に関する帰納法で示す。$d = 0$なら$0$で偶数、$d = 1$なら非零元$e_1$で$\beta(e_1, e_1) = 0$となり非退化性に反するため不可能である。$d \ge 2$とし非零元$e_1 \in U$をとると、非退化性から$\beta(e_1, e_2) = 1$を満たす$e_2 \in U$が存在する。$\beta(e_1, e_1) = 0$ゆえ$e_1, e_2$は$\mathbb{F}_2$上一次独立であり、$2$次元部分空間$P := \mathbb{F}_2 e_1 \oplus \mathbb{F}_2 e_2$とその直交補空間$P^\perp := \{u \in U : \beta(u, e_1) = \beta(u, e_2) = 0\}$をとる。標数$2$では$\beta(e_2, e_1) = \beta(e_1 + e_2, e_1 + e_2) - \beta(e_1, e_2) = 1$（あるいは単に$-1 = 1$）ゆえ、任意の$u \in U$に対し$u_P := \beta(u, e_2)e_1 + \beta(u, e_1)e_2 \in P$とおけば$\beta(u - u_P, e_1) = \beta(u, e_1) - \beta(u, e_1)\beta(e_2, e_1) = 0$かつ$\beta(u - u_P, e_2) = 0$となって$u - u_P \in P^\perp$である。また$c_1 e_1 + c_2 e_2 \in P \cap P^\perp$なら$e_2, e_1$とのペアから$c_1 = c_2 = 0$となるため$U = P \oplus P^\perp$が成り立ち、直交直和上の非退化性から$\beta|_{P^\perp \times P^\perp}$も非退化交代である。帰納法の仮定より$\dim_{\mathbb{F}_2} P^\perp$は偶数であるから、$d = 2 + \dim_{\mathbb{F}_2} P^\perp$も偶数となる。よって$r = 2m$（$m \in \mathbb{N}$）は偶数である。

次に$m$が$4$の倍数であることを示す。<!--ref:lattice-poisson-theta#prop-45-3|第{n}章 命題 {n}.3-->[第45章 命題 45.3](./ch45-lattice-poisson-and-theta-series.md#prop-45-3)<!--/ref-->より、すべての$\tau \in \mathbb{H}$に対して

$$
\theta_L(\tau + 1) = \theta_L(\tau), \qquad
\theta_L\!\left(-\frac{1}{\tau}\right) = \left(\frac{\tau}{i}\right)^m \theta_L(\tau) = (-i)^m \tau^m \theta_L(\tau)
$$

が成り立つ。$W(\tau) := (ST)\tau = -\frac{1}{\tau + 1}$とおき、第$2$式の$\tau$を$\tau + 1$に置き換えて第$1$式を用いれば、すべての$\tau \in \mathbb{H}$で

$$
\theta_L\bigl(W(\tau)\bigr) = (-i)^m (\tau + 1)^m \theta_L(\tau)
$$

を得る。ここで$W$の連続した像を計算すると

$$
W(\tau) + 1 = \frac{\tau}{\tau + 1}, \qquad
W^2(\tau) = -\frac{1}{W(\tau) + 1} = -\frac{\tau + 1}{\tau}, \qquad
W^2(\tau) + 1 = -\frac{1}{\tau}, \qquad
W^3(\tau) = \tau
$$

となり、$3$つの因子の積は$(\tau + 1)\bigl(W(\tau) + 1\bigr)\bigl(W^2(\tau) + 1\bigr) = (\tau + 1)\cdot\frac{\tau}{\tau + 1}\cdot\left(-\frac{1}{\tau}\right) = -1$に等しい。変換則を$3$回適用すれば、すべての$\tau \in \mathbb{H}$に対して

$$
\begin{aligned}
\theta_L(\tau)
&= \theta_L\bigl(W^3(\tau)\bigr) \\
&= (-i)^m \bigl(W^2(\tau) + 1\bigr)^m \theta_L\bigl(W^2(\tau)\bigr) \\
&= (-i)^{3m} \Bigl((\tau + 1)\bigl(W(\tau) + 1\bigr)\bigl(W^2(\tau) + 1\bigr)\Bigr)^m \theta_L(\tau) \\
&= (-i)^{3m}(-1)^m \theta_L(\tau) = (-i)^m \theta_L(\tau)
\end{aligned}
$$

が導かれる（最後の等式は$(-i)^2 = -1$より$(-i)^{3m}(-1)^m = (-i)^{5m} = (-i)^m$による）。ここで$\tau = i \in \mathbb{H}$を代入すると、実正定値性から$x \in L \setminus \{0\}$に対し$B(x, x) > 0$かつ$0 \in L$の項が$1$であるため、

$$
\theta_L(i) = 1 + \sum_{x \in L \setminus \{0\}} e^{-\pi B(x, x)} \ge 1 > 0
$$

となる。両辺を正数$\theta_L(i) \ne 0$で割れば$(-i)^m = 1$、すなわち$4 \mid m$（よって$8 \mid r$）が確定する。

**(2)** (1)より$m = \frac{r}{2} \in 4\mathbb{N}$かつ$(-i)^{r/2} = 1$であるから、すべての$\tau \in \mathbb{H}$で$\theta_L(\tau + 1) = \theta_L(\tau)$と$\theta_L(-1/\tau) = \tau^{r/2}\theta_L(\tau)$が成り立つ。補題 46.1(1)により全$\gamma \in \mathrm{SL}_2(\mathbb{Z})$の重さ$\frac{r}{2}$の変換則が従う。また<!--ref:lattice-poisson-theta#prop-45-2|第{n}章 命題 {n}.2-->[第45章 命題 45.2](./ch45-lattice-poisson-and-theta-series.md#prop-45-2)<!--/ref-->により$\theta_L$は$\mathbb{H}$上正則で$\lim_{\operatorname{Im}(\tau) \to +\infty}\theta_L(\tau) = 1$（$a_0(\theta_L) = 1$）を満たすため、定義 46.2 より$\theta_L \in M_{r/2}(\mathrm{SL}_2(\mathbb{Z}))$である。最後に<!--ref:lattice-poisson-theta#thm-45-4|第{n}章 定理 {n}.4-->[第45章 定理 45.4](./ch45-lattice-poisson-and-theta-series.md#thm-45-4)<!--/ref-->より$E_8$は階数$8$の偶自己双対格子ゆえ$\theta_{E_8} \in M_4(\mathrm{SL}_2(\mathbb{Z}))$を得る。$\blacksquare$

こうして$\theta_{E_8} \in M_4(\mathrm{SL}_2(\mathbb{Z}))$と定まったが、その第$n$フーリエ係数（長さの二乗$2n$のベクトル個数）の明示公式は続く<!--ch:lattice-theta-poincare-->[第47章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->で決定される。そのためにはまず、$M_k(\mathrm{SL}_2(\mathbb{Z}))$（とくに$M_4$）の次元を測り上げる道具――零点の位数公式――を次節と<!--ref:modular-forms-theta#sec-46-4|§{n}.4-->[§46.4](#sec-46-4)<!--/ref-->で構築しよう。

---

<a id="sec-46-3"></a>
## §46.3 軌道と零点の位数

::: prereq
### 複素線積分とML評価 | <!--ref:cauchy-integral#def-6-1|第{n}章 §{n}.1 定義 {n}.1-->[第6章 §6.1 定義 6.1](./ch06-cauchy-integral-and-analyticity.md#def-6-1)<!--/ref-->・<!--ref:cauchy-integral#lem-6-1|補題 {n}.1-->[補題 6.1](./ch06-cauchy-integral-and-analyticity.md#lem-6-1)<!--/ref-->
区分的$C^1$級曲線に沿う複素線積分、逆向き曲線の符号反転、および弧長によるML評価。

### 零点の位数と対数微分の留数 | <!--ref:argument-products#def-9-1|第{n}章 §{n}.1 定義 {n}.1-->[第9章 §9.1 定義 9.1](./ch09-argument-principle-and-rouche.md#def-9-1)<!--/ref-->・<!--ref:argument-products#lem-9-1|補題 {n}.1-->[補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->
恒等的に零でない正則関数の局所因数分解、コンパクト集合上の零点の有限性、および$\operatorname{Res}_{z = a}(f'/f) = \operatorname{ord}_a(f)$。

### 基本領域と境界同値分類 | <!--ref:modular-forms-theta#thm-46-1|§{n}.1 定理 {n}.1-->[§46.1 定理 46.1](#thm-46-1)<!--/ref-->
$\mathcal{F}$による$\mathbb{H}$の被覆、内点の非同値性、および境界上の同値対と自己固定変換の分類。

### モジュラー形式と$u$展開 | <!--ref:modular-forms-theta#lem-46-1|§{n}.2 補題 {n}.1-->[§46.2 補題 46.1](#lem-46-1)<!--/ref-->・<!--ref:modular-forms-theta#def-46-2|定義 {n}.2-->[定義 46.2](#def-46-2)<!--/ref-->
重さ$k$の変換則と穿孔開円板上の正則展開$\widetilde{f}(u) = \sum_{n=0}^\infty a_n u^n$（$u = e(\tau)$）。
:::

基本領域$\mathcal{F}$に沿う周回積分でモジュラー形式$f$の零点を数えるには、$3$つの予備事実を正確に整える必要がある。第$1$に、同じ$\mathrm{SL}_2(\mathbb{Z})$軌道に入る点どうしを同じ零点として$1$回だけ数えるため、各点の安定化群と軌道の構造を確定しなければならない。第$2$に、無限遠点や境界の点での零点位数が軌道ごとに不変であり、零点の軌道が高々有限個しかないことを示さなければならない。第$3$に、零点が基本領域の境界$\partial\mathcal{F}$の上に乗ったとき、境界上の対称な$2$点を同じ半径$\varepsilon$の閉円板でくりぬいて時計回りの小円弧で迂回する際の切り口の対応と極限公式を用意しなければならない。

まず点$\tau \in \mathbb{H}$に対する**安定化群**（stabilizer）を$\Gamma_\tau := \{\gamma \in \mathrm{SL}_2(\mathbb{Z}) : \gamma\tau = \tau\}$、および$\mathrm{PSL}_2(\mathbb{Z})$における**射影安定化群**（projective stabilizer）を

$$
\overline{\Gamma}_\tau := \bigl\{[\gamma] \in \mathrm{PSL}_2(\mathbb{Z}) : \gamma\tau = \tau\bigr\} = \Gamma_\tau / \{\pm I\}
$$

とおく（任意の$\gamma \in \Gamma_\tau$で$\pm\gamma \in \Gamma_\tau$ゆえ$\#\Gamma_\tau = 2\,\#\overline{\Gamma}_\tau$である）。$\#\overline{\Gamma}_\tau > 1$を満たす点$\tau \in \mathbb{H}$を$\mathrm{SL}_2(\mathbb{Z})$の**楕円点**（elliptic point）という。任意の$g \in \mathrm{SL}_2(\mathbb{Z})$に対して$\gamma(g\tau) = g\tau \iff (g^{-1}\gamma g)\tau = \tau$ゆえ$\Gamma_{g\tau} = g\Gamma_\tau g^{-1}$、従って$\overline{\Gamma}_{g\tau} = [g]\overline{\Gamma}_\tau [g]^{-1}$が成り立ち、位数$e_\tau := \#\overline{\Gamma}_\tau$は軌道$[\tau] := \mathrm{SL}_2(\mathbb{Z})\tau$のみに依存する。

この安定化群は<!--ref:modular-forms-theta#thm-46-1|§{n}.1 定理 {n}.1-->[§46.1 定理 46.1](#thm-46-1)<!--/ref-->(2)の全数分類をそのまま当てはめれば計算の重複なく確定する。

<a id="prop-46-1"></a>
> **命題 46.1（$\mathrm{PSL}_2(\mathbb{Z})$の安定化群と楕円点軌道の分類）**
> 1. 基本領域$\mathcal{F}$内の各点$\tau \in \mathcal{F}$における射影安定化群$\overline{\Gamma}_\tau \subset \mathrm{PSL}_2(\mathbb{Z})$と位数$e_\tau := \#\overline{\Gamma}_\tau$は次の通りに確定する：
>    - $\tau = i$：$\overline{\Gamma}_i = \{[I], [S]\}$（位数$e_i = 2$、$\Gamma_i = \{\pm I, \pm S\}$は位数$4$）。
>    - $\tau = \rho$：$\overline{\Gamma}_\rho = \{[I], [ST], [(ST)^2]\}$（ただし$[(ST)^2] = [T^{-1}S]$、位数$e_\rho = 3$、$\Gamma_\rho$は位数$6$）。
>    - $\tau = \rho + 1 = T\rho$：$\overline{\Gamma}_{\rho + 1} = \{[I], [ST^{-1}], [(ST^{-1})^2]\}$（ただし$[(ST^{-1})^2] = [TS]$、位数$e_{\rho + 1} = 3$、$\Gamma_{\rho + 1}$は位数$6$）。
>    - $\tau \in \mathcal{F} \setminus \{i, \rho, \rho + 1\}$：$\overline{\Gamma}_\tau = \{[I]\}$（位数$e_\tau = 1$、$\Gamma_\tau = \{\pm I\}$）。
>
> 2. 商空間$\mathrm{SL}_2(\mathbb{Z}) \backslash \mathbb{H}$において楕円点の軌道は$[i]$（$e_i = 2$）と$[\rho]$（$e_\rho = 3$）の$2$軌道のみである。それ以外の各軌道$[\tau]$（$e_\tau = 1$）は、$\mathcal{F}^\circ$のただ$1$点、あるいは$\partial\mathcal{F} \setminus \{i, \rho, \rho + 1\}$上のただ$1$組の対点（$-\frac{1}{2} + iy$と$\frac{1}{2} + iy$、または$e^{i\phi}$と$e^{i(\pi - \phi)}$）で代表される。

**証明.** **(1)** $\tau \in \mathcal{F}$かつ$\gamma \in \Gamma_\tau$は$\gamma\tau = \tau \in \mathcal{F}$を満たすから、<!--ref:modular-forms-theta#thm-46-1|定理 {n}.1-->[定理 46.1](#thm-46-1)<!--/ref-->(2)で$\tau' = \tau$となる場合をすべて拾えばよい。$\tau = i$では$[\gamma] \in \{[I], [S]\}$、$\tau = \rho$では$[\gamma] \in \{[I], [ST], [T^{-1}S]\}$、$\tau = \rho + 1$では$[\gamma] \in \{[I], [ST^{-1}], [TS]\}$、それ以外の$\tau \in \mathcal{F}$では$[\gamma] = [I]$のみとなる。なお$(ST)^2 = \begin{pmatrix} -1 & -1 \\ 1 & 0 \end{pmatrix} = -T^{-1}S$ゆえ$[(ST)^2] = [T^{-1}S]$、また$(ST^{-1})^2 = \begin{pmatrix} -1 & 1 \\ -1 & 0 \end{pmatrix} = -TS$ゆえ$[(ST^{-1})^2] = [TS]$である。

**(2)** 定理 46.1(1)より任意の軌道$[\tau]$は$\mathcal{F}$と交わるため、共役$\overline{\Gamma}_{g\tau} = [g]\overline{\Gamma}_\tau [g]^{-1}$と(1)から楕円点の軌道は$[i]$と$[\rho] = [\rho + 1]$（$T\rho = \rho + 1$）に限られる。その他の軌道$[\tau]$は$\mathcal{F}^\circ$または$\partial\mathcal{F} \setminus \{i, \rho, \rho + 1\}$と交わり、定理 46.1(2)の境界同値分類から前者は$\mathcal{F}$内の$1$点のみ、後者は垂直辺の対または単位円弧の対のちょうど$2$点からなる。$\blacksquare$

次に、恒等的に零でないモジュラー形式$f \in M_k(\mathrm{SL}_2(\mathbb{Z}))$（$f \not\equiv 0$）に対して、$\mathbb{H}$内の点と無限遠点の双方における零点の位数を整えよう。$\mathbb{H}$内の点$\tau_0$における位数$\operatorname{ord}_{\tau_0}(f)$は<!--ref:argument-products#def-9-1|第{n}章 定義 {n}.1-->[第9章 定義 9.1](./ch09-argument-principle-and-rouche.md#def-9-1)<!--/ref-->(2)により定められ、無限遠点での位数は周期を反映した局所座標のべき指数として測る<!--mn:mn-46-5-->。

::: margin mn-46-5 | 無限遠点の局所座標 | 周期を反映した局所座標のべき指数として測る
$\tau \in \mathbb{H}$のまま$\tau \to i\infty$を見ても距離が定まりませんが、写像$u = e^{2\pi i\tau}$は幅$1$の帯領域を原点の開円板$D(0, 1)$へ畳み込み、$i\infty$を原点$u = 0$へ移します。したがって無限遠点での零点位数は、$\widetilde{f}(u)$の$u = 0$におけるテイラー展開の最小非零次数として測ります。
:::

<a id="lem-46-2"></a>
> **補題 46.2（零点位数の軌道不変性と上方無零点性・零点軌道の有限性）**
> 整数$k \in \mathbb{Z}$と恒等的に零でないモジュラー形式$f \in M_k(\mathrm{SL}_2(\mathbb{Z}))$（$f(\tau) = \widetilde{f}(u) = \sum_{n=0}^\infty a_n u^n$）をとる。このとき$\widetilde{f}$も$D(0, 1)$上で恒等的に零ではなく、**無限遠点における零点の位数**を
>
> $$
> \operatorname{ord}_\infty(f) := \operatorname{ord}_0(\widetilde{f}) = \min\{n \in \mathbb{Z}_{\ge 0} : a_n \ne 0\} \in \mathbb{Z}_{\ge 0}
> $$
>
> と定める。さらに次が成り立つ：
>
> 1. **軌道不変性**：すべての$\tau_0 \in \mathbb{H}$と$\gamma \in \mathrm{SL}_2(\mathbb{Z})$に対して、$\operatorname{ord}_{\gamma\tau_0}(f) = \operatorname{ord}_{\tau_0}(f)$（とくに$\operatorname{ord}_{\rho + 1}(f) = \operatorname{ord}_\rho(f)$）。
> 2. **上方領域での無零点性と$\mathcal{F}$内の零点の有限性**：ある実数$Y_0 > 1$が存在して、$\operatorname{Im}(\tau) \ge Y_0$を満たすすべての$\tau \in \mathbb{H}$で$f(\tau) \ne 0$が成り立つ。さらに切断基本領域$\mathcal{F}_{Y_0} := \{\tau \in \mathcal{F} : \operatorname{Im}(\tau) \le Y_0\}$内に含まれる$f$の零点は高々有限個であり、$\mathrm{SL}_2(\mathbb{Z}) \backslash \mathbb{H}$内の零点軌道も高々有限個である。

**証明.** もし$\widetilde{f} \equiv 0$なら$f(\tau) = \widetilde{f}(e(\tau)) \equiv 0$となり$f \not\equiv 0$に反するから、ある$n \ge 0$で$a_n \ne 0$となり$\operatorname{ord}_\infty(f)$が良定義である。

**(1)** $\tau_0 \in \mathbb{H}$と$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$をとる。$m := \operatorname{ord}_{\gamma\tau_0}(f) \in \mathbb{Z}_{\ge 0}$とおくと、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->(1)より$\gamma\tau_0$のある開円板近傍$D(\gamma\tau_0, r_1) \subset \mathbb{H}$上で$f(w) = (w - \gamma\tau_0)^m h(w)$（$h$は正則かつ$h(\gamma\tau_0) \ne 0$）と因数分解される。$\gamma$の連続性より、十分小さい$r_2 > 0$の$D(\tau_0, r_2) \subset \mathbb{H}$上で$\gamma\tau \in D(\gamma\tau_0, r_1)$かつ$c\tau + d \ne 0$である。さらに

$$
\gamma\tau - \gamma\tau_0
= \frac{(a\tau + b)(c\tau_0 + d) - (a\tau_0 + b)(c\tau + d)}{(c\tau + d)(c\tau_0 + d)}
= \frac{\tau - \tau_0}{(c\tau + d)(c\tau_0 + d)}
$$

が成り立つから、$f(\tau) = (c\tau + d)^{-k} f(\gamma\tau)$へ代入して整理すると、$D(\tau_0, r_2)$上で

$$
f(\tau) = (\tau - \tau_0)^m \, H(\tau), \qquad
H(\tau) := \frac{h(\gamma\tau)}{(c\tau + d)^{k + m}(c\tau_0 + d)^m}
$$

を得る。$H$は$D(\tau_0, r_2)$上で正則であり$H(\tau_0) = \frac{h(\gamma\tau_0)}{(c\tau_0 + d)^{k + 2m}} \ne 0$であるから、局所因数分解の一意性より$\operatorname{ord}_{\tau_0}(f) = m = \operatorname{ord}_{\gamma\tau_0}(f)$が従う。

**(2)** $m_\infty := \operatorname{ord}_\infty(f)$とおくと$D(0, 1)$上で$\widetilde{f}(u) = u^{m_\infty} g(u)$（$g$は正則かつ$g(0) = a_{m_\infty} \ne 0$）と書ける。連続性よりある$\delta_0 \in (0, e^{-2\pi})$が存在して$\lvert u\rvert \le \delta_0$上で$g(u) \ne 0$（したがって$0 < \lvert u\rvert \le \delta_0$で$\widetilde{f}(u) \ne 0$）となる。$Y_0 := -\frac{\log\delta_0}{2\pi} > 1$とおけば、$\operatorname{Im}(\tau) \ge Y_0 \implies \lvert e(\tau)\rvert = e^{-2\pi\operatorname{Im}(\tau)} \le \delta_0$ゆえ$f(\tau) = \widetilde{f}(e(\tau)) \ne 0$である。さらに切断基本領域$\mathcal{F}_{Y_0} = \{\tau \in \mathbb{H} : \lvert\operatorname{Re}(\tau)\rvert \le \frac{1}{2},\ \lvert\tau\rvert \ge 1,\ \operatorname{Im}(\tau) \le Y_0\}$は$\mathbb{H}$内の有界閉集合（コンパクト集合）ゆえ、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->(1)から$\mathcal{F}_{Y_0}$内の$f$の零点は高々有限個（従って$\mathcal{F}$全体の零点も高々有限個）である。定理 46.1(1)と(1)より任意の零点軌道は$\mathcal{F}$内に代表元をもつため、零点軌道も高々有限個である。$\blacksquare$

最後に、境界上の点（零点や$i, \rho, \rho + 1$）を小円板でくりぬいて迂回する際の複素線積分の極限と、単位円弧の切り口を精密に求める補題を示す。

<a id="lem-46-3"></a>
> **補題 46.3（時計回り小円弧極限と単位円弧の切り口）**
> 1. **閉円板条件のもとでの時計回り小円弧極限**
>    点$z_0 \in \mathbb{C}$と半径$R > 0$に対し、$g$が穿孔開円板$D^*(z_0, R)$上で$g(z) = \frac{c_{-1}}{z - z_0} + \psi(z)$（$c_{-1} \in \mathbb{C}$、$\psi$は$D(z_0, R)$上正則）と表されるとする。閉円板条件$\overline{D(z_0, r_0)} \subset D(z_0, R)$を満たす$r_0 \in (0, R)$を固定し、各$\varepsilon \in (0, r_0]$に対して$0 \le \beta_\varepsilon - \alpha_\varepsilon \le 2\pi$かつ$\lim_{\varepsilon \to 0+}(\beta_\varepsilon - \alpha_\varepsilon) = \Delta\theta$を満たす実数$\alpha_\varepsilon, \beta_\varepsilon$をとる。時計回りの円弧$\gamma_\varepsilon^-(t) := z_0 + \varepsilon e^{i(\beta_\varepsilon - t(\beta_\varepsilon - \alpha_\varepsilon))}$（$t \in [0, 1]$）に沿う積分は次を満たす：
>
>    $$
>    \lim_{\varepsilon \to 0+} \frac{1}{2\pi i}\int_{\gamma_\varepsilon^-} g(z)\,dz = -\frac{\Delta\theta}{2\pi}\,c_{-1}.
>    $$
>
> 2. **単位円上の除く角度$2\arcsin(\varepsilon/2)$と$T, S$による切り口の一致**
>    単位円周上の$2$点$e^{i\phi}, e^{i\phi_0}$（$\lvert\phi - \phi_0\rvert \le \pi$）と$0 < \varepsilon < 1$に対し、
>
>    $$
>    \bigl\lvert e^{i\phi} - e^{i\phi_0}\bigr\rvert \le \varepsilon \quad \Longleftrightarrow \quad \lvert\phi - \phi_0\rvert \le \delta(\varepsilon) := 2\arcsin\!\left(\frac{\varepsilon}{2}\right)
>    $$
>
>    が成り立つ。さらに$\partial\mathcal{F}$上の零点対（左縦辺$-\frac{1}{2} + iy_m$と右縦辺$\frac{1}{2} + iy_m$、左開半弧$e^{i\phi_j}$と右開半弧$e^{i(\pi - \phi_j)}$）および$i, \rho, \rho + 1$を**同じ半径$\varepsilon$**の閉円板$\overline{D(z, \varepsilon)}$で一斉にくりぬくとき、$T$は残存する左右垂直線分$L_{-,\varepsilon}$を$L_{+,\varepsilon}$へ逆向きに全単射に写し、$S$は残存する左右半円弧$C_{-,\varepsilon}$を$C_{+,\varepsilon}$へ逆向きに全単射に写す。

**証明.** **(1)** $\gamma_\varepsilon^-$は閉円板$\overline{D(z_0, r_0)}$内に含まれ、$\psi$はコンパクト集合$\overline{D(z_0, r_0)}$上で連続ゆえ最大値$M := \max_{z \in \overline{D(z_0, r_0)}}\lvert\psi(z)\rvert < \infty$をとる。$\gamma_\varepsilon^-(t) - z_0 = \varepsilon e^{i\theta(t)}$（$\theta'(t) = -(\beta_\varepsilon - \alpha_\varepsilon)$）ゆえ$\int_{\gamma_\varepsilon^-}\frac{dz}{z - z_0} = \int_0^1 (-i(\beta_\varepsilon - \alpha_\varepsilon))\,dt = -i(\beta_\varepsilon - \alpha_\varepsilon)$となり、さらに弧長$L(\gamma_\varepsilon^-) = \varepsilon(\beta_\varepsilon - \alpha_\varepsilon) \le 2\pi\varepsilon$と<!--ref:cauchy-integral#lem-6-1|第{n}章 補題 {n}.1-->[第6章 補題 6.1](./ch06-cauchy-integral-and-analyticity.md#lem-6-1)<!--/ref-->(4)のML評価から

$$
\left\lvert \frac{1}{2\pi i}\int_{\gamma_\varepsilon^-} g(z)\,dz + \frac{\beta_\varepsilon - \alpha_\varepsilon}{2\pi}\,c_{-1}\right\rvert
= \frac{1}{2\pi}\left\lvert \int_{\gamma_\varepsilon^-} \psi(z)\,dz\right\rvert
\le \frac{1}{2\pi}\cdot M\cdot 2\pi\varepsilon = \varepsilon M
$$

を得る。$\varepsilon \to 0+$とすれば$\beta_\varepsilon - \alpha_\varepsilon \to \Delta\theta$より極限公式が従う。

**(2)** $\lvert e^{i\phi} - e^{i\phi_0}\rvert = \lvert e^{i(\phi - \phi_0)/2} - e^{-i(\phi - \phi_0)/2}\rvert = 2\bigl\lvert\sin\frac{\phi - \phi_0}{2}\bigr\rvert$である。$\frac{\lvert\phi - \phi_0\rvert}{2} \in [0, \frac{\pi}{2}]$上では$\sin$が狭義単調増加ゆえ、$\lvert e^{i\phi} - e^{i\phi_0}\rvert \le \varepsilon \iff \frac{\lvert\phi - \phi_0\rvert}{2} \le \arcsin\bigl(\frac{\varepsilon}{2}\bigr)$を得る。

垂直辺では$T(\tau) = \tau + 1$がユークリッド距離を保つため、$\lvert\tau - (-\frac{1}{2} + iy_m)\rvert \le \varepsilon \iff \lvert T\tau - (\frac{1}{2} + iy_m)\rvert \le \varepsilon$（$\rho$と$\rho + 1$も同様）となり、$T(L_{-,\varepsilon}) = -L_{+,\varepsilon}$が成り立つ。単位円$\lvert\tau\rvert = 1$上では$S(e^{i\theta}) = -e^{-i\theta} = e^{i(\pi - \theta)} = -\overline{e^{i\theta}}$であるため、任意の$z_1, z_2$（$\lvert z_1\rvert = \lvert z_2\rvert = 1$）に対して$\lvert S z_1 - S z_2\rvert = \lvert \overline{z_1 - z_2}\rvert = \lvert z_1 - z_2\rvert$が成り立つ。よって$S$は$\rho$の円板を$\rho + 1$の円板へ、$i$の円板を$i$自身の円板へ、開半弧の零点$e^{i\phi_j}$の円板を対点$e^{i(\pi - \phi_j)}$の円板へそれぞれ写し、$S(C_{-,\varepsilon}) = -C_{+,\varepsilon}$が成り立つ。$\blacksquare$

後の計数のために、$\mathcal{F}$内のくりぬき中心$z_0 \in \partial\mathcal{F}$を内部側から時計回りに迂回する小円弧の角度幅$\beta_\varepsilon - \alpha_\varepsilon$を具体的に求めておこう。
- **垂直辺上の零点$z_0 = \pm\frac{1}{2} + iy_m$**（$y_m > \frac{\sqrt{3}}{2} + r_0$）：$-\frac{1}{2} + iy_m$では上側交点$z_0 + i\varepsilon$（角$\frac{\pi}{2}$）から下側交点$z_0 - i\varepsilon$（角$-\frac{\pi}{2}$）へ回るため$\beta_\varepsilon - \alpha_\varepsilon = \pi$、$\frac{1}{2} + iy_m$では下側交点（角$\frac{3\pi}{2}$）から上側交点（角$\frac{\pi}{2}$）へ回るため$\beta_\varepsilon - \alpha_\varepsilon = \pi$。
- **単位円弧上の点$z_0 = e^{i\phi_0}$（$\phi_0 \in (\frac{\pi}{3}, \frac{2\pi}{3})$；$i$を含む）**：補題 46.3(2)より円弧上の$2$交点は$e^{i(\phi_0 + \delta)}$と$e^{i(\phi_0 - \delta)}$（$\delta := \delta(\varepsilon) = 2\arcsin(\varepsilon/2)$）である。$e^{i(\phi_0 \pm \delta)} - e^{i\phi_0} = \pm 2i\sin(\frac{\delta}{2})e^{i(\phi_0 \pm \delta/2)} = \varepsilon e^{i(\phi_0 \pm (\pi/2 + \delta/2))}$ゆえ、左交点（$\phi_0 + \delta$）から$\mathcal{F}$内部を通って右交点（$\phi_0 - \delta$）へ時計回りに回る角度幅は$\bigl(\phi_0 + \frac{\pi}{2} + \frac{\delta}{2}\bigr) - \bigl(\phi_0 - \frac{\pi}{2} - \frac{\delta}{2}\bigr) = \pi + \delta(\varepsilon) \to \pi$（$\varepsilon \to 0+$）。
- **左端点$\rho = e^{2\pi i/3}$と右端点$\rho + 1 = e^{\pi i/3}$**：$\rho$では左縦辺交点$\rho + \varepsilon e^{i\pi/2}$から円弧交点$e^{i(2\pi/3 - \delta)} = \rho + \varepsilon e^{i(\pi/6 - \delta/2)}$へ時計回りに回るため、角度幅は$\frac{\pi}{2} - \bigl(\frac{\pi}{6} - \frac{\delta}{2}\bigr) = \frac{\pi}{3} + \frac{\delta(\varepsilon)}{2} \to \frac{\pi}{3}$。同様に$\rho + 1$では円弧交点$e^{i(\pi/3 + \delta)} = (\rho + 1) + \varepsilon e^{i(5\pi/6 + \delta/2)}$から右縦辺交点$(\rho + 1) + \varepsilon e^{i\pi/2}$へ時計回りに回るため、角度幅は$\bigl(\frac{5\pi}{6} + \frac{\delta}{2}\bigr) - \frac{\pi}{2} = \frac{\pi}{3} + \frac{\delta(\varepsilon)}{2} \to \frac{\pi}{3}$となる。

---

<a id="sec-46-4"></a>
## §46.4 零点公式と有限次元性

::: prereq
### 巻き数と偏角の原理 | <!--ref:residues#prop-8-2|第{n}章 §{n}.3 命題 {n}.2-->[第8章 §8.3 命題 8.2](./ch08-laurent-series-and-residues.md#prop-8-2)<!--/ref-->・<!--ref:argument-products#thm-9-1|第{n}章 §{n}.2 定理 {n}.1-->[第9章 §9.2 定理 9.1](./ch09-argument-principle-and-rouche.md#thm-9-1)<!--/ref-->
半直線の横断符号による巻き数$\operatorname{Ind}(\gamma, a)$の計算、および$f'/f$の周回積分による内部零点計数。

### 基本領域の境界同値関係 | <!--ref:modular-forms-theta#thm-46-1|§{n}.1 定理 {n}.1-->[§46.1 定理 46.1](#thm-46-1)<!--/ref-->
$T$による左右縦辺の対と$S$による左右単位円半弧の逆向き対。

### モジュラー形式と$\theta_{E_8} \in M_4$ | <!--ref:modular-forms-theta#def-46-2|§{n}.2 定義 {n}.2-->[§46.2 定義 46.2](#def-46-2)<!--/ref-->・<!--ref:modular-forms-theta#thm-46-2|定理 {n}.2-->[定理 46.2](#thm-46-2)<!--/ref-->
空間$M_k(\mathrm{SL}_2(\mathbb{Z})),\ S_k(\mathrm{SL}_2(\mathbb{Z}))$の定義と$\theta_{E_8} \in M_4(\mathrm{SL}_2(\mathbb{Z}))$。

### 安定化群・零点位数の不変性と小円弧極限 | <!--ref:modular-forms-theta#prop-46-1|§{n}.3 命題 {n}.1-->[§46.3 命題 46.1](#prop-46-1)<!--/ref-->・<!--ref:modular-forms-theta#lem-46-3|補題 {n}.3-->[補題 46.3](#lem-46-3)<!--/ref-->
楕円点軌道$[i], [\rho]$、零点位数の軌道不変性と有限性（<!--ref:modular-forms-theta#lem-46-2|補題 {n}.2-->[補題 46.2](#lem-46-2)<!--/ref-->）、および時計回り小円弧極限。
:::

準備がすべて整った。<!--ref:modular-forms-theta#fig-46-01|静止図 46.1-->[静止図 46.1](#fig-46-01)<!--/ref-->（未実装）で可視化した境界の対応と、<!--ref:argument-products#thm-9-1|第{n}章 定理 {n}.1-->[第9章 定理 9.1](./ch09-argument-principle-and-rouche.md#thm-9-1)<!--/ref-->（偏角の原理）を結びつけ、重さ$k$の任意の非零モジュラー形式に対する零点の位数公式（ザギエ[`[ZagMF]`](../references/bibliography.md#bib-zagmf) Proposition 2）を自力で証明しよう。

<a id="thm-46-3"></a>
> **定理 46.3（モジュラー形式の零点の位数公式）**
> 整数$k \in \mathbb{Z}$と恒等的に零でないモジュラー形式$f \in M_k(\mathrm{SL}_2(\mathbb{Z}))$（$f \not\equiv 0$）に対して、次が成り立つ：
>
> $$
> \operatorname{ord}_\infty(f) + \frac{1}{2}\operatorname{ord}_i(f) + \frac{1}{3}\operatorname{ord}_\rho(f) + \sum_{\substack{[\tau] \in \mathrm{SL}_2(\mathbb{Z}) \backslash \mathbb{H} \\ [\tau] \ne [i],\, [\rho]}}^{\prime} \operatorname{ord}_\tau(f) = \frac{k}{12} \tag{46.1}
> $$
>
> ここで$\sum^{\prime}$は$[i], [\rho]$を除く$\mathrm{SL}_2(\mathbb{Z}) \backslash \mathbb{H}$の各軌道から代表元$\tau$を$1$つずつ選んでとる和（有限個を除き$0$）である。射影安定化群$\overline{\Gamma}_\tau$の位数$e_\tau = \#\overline{\Gamma}_\tau$を用いれば、式 (46.1) は$\operatorname{ord}_\infty(f) + \sum_{[\tau] \in \mathrm{SL}_2(\mathbb{Z}) \backslash \mathbb{H}} \frac{\operatorname{ord}_\tau(f)}{e_\tau} = \frac{k}{12}$と表される。

**証明.** **ステップ1（切断高さ$Y$とくりぬき周回路$\Gamma_{Y, \varepsilon}$）.** <!--ref:modular-forms-theta#lem-46-2|補題 {n}.2-->[補題 46.2](#lem-46-2)<!--/ref-->(2)により、$Y := Y_0 > 1$を固定すると$\operatorname{Im}(\tau) \ge Y$上で$f(\tau) \ne 0$（したがって$0 < \lvert u\rvert \le e^{-2\pi Y}$で$\widetilde{f}(u) \ne 0$）であり、$\mathcal{F}_Y := \{\tau \in \mathcal{F} : \operatorname{Im}(\tau) \le Y\}$内の$f$の零点は有限個である（なおこの上端線$y = Y$は証明のための一時的な切断線であり、基本領域$\mathcal{F}$本来の境界ではない）。有界凸開長方形$\Omega := \{\tau = x + iy : -1 < x < 1,\ \frac{1}{2} < y < Y + 1\}$は$\overline{\Omega} \subset \mathbb{H}$なる単連結領域であり、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->(1)より$Z_f \cap \Omega$は有限集合である。

$\partial\mathcal{F}$上の$f$の零点は補題 46.2(1)により対になって現れるため、左縦辺上の零点$-\frac{1}{2} + iy_m$と右縦辺の$\frac{1}{2} + iy_m$（$1 \le m \le r$）、左開半弧上の零点$e^{i\phi_j}$と右開半弧の$e^{i(\pi - \phi_j)}$（$1 \le j \le s$）のすべてに$\{i, \rho, \rho + 1\}$を合わせた有限集合を$B_0 \subset \partial\mathcal{F}_Y$とおく。十分小さい$r_0 \in (0, \frac{1}{4})$をとり、すべての$z \in B_0$について閉円板$\overline{D(z, r_0)} \subset \Omega$が互いに素で、上端$y = Y$にも$(Z_f \cap \Omega) \setminus B_0$にも交わらず、各$z \in B_0$の$\overline{D(z, r_0)}$内で$f$が$z$以外の零点を持たないようにする。

任意の$\varepsilon \in (0, r_0]$に対し、$\mathcal{F}_Y \setminus \bigcup_{z \in B_0} D(z, \varepsilon)$の正の向き（内部を左に見る反時計回り）の区分的$C^1$級境界閉曲線を$\Gamma_{Y, \varepsilon}$とおく。$\Gamma_{Y, \varepsilon}$は、上端水平線分$H_Y$（$t \mapsto -t + iY,\ t \in [-\frac{1}{2}, \frac{1}{2}]$）、残存左縦辺$L_{-,\varepsilon}$、残存右縦辺$L_{+,\varepsilon}$、残存左半弧$C_{-,\varepsilon}$、残存右半弧$C_{+,\varepsilon}$、および$B_0$の各点$z$を$\mathcal{F}$内部側から回る**時計回り**の小円弧$\gamma_{z, \varepsilon}^-$からなる。

$a = x_a + iy_a \in Z_f \cap \mathcal{F}^\circ$に対しては、上向き半直線$R_{a, \pi/2}$は$\lvert x_a\rvert < \frac{1}{2} - r_0$かつ$\lvert a\rvert > 1 + r_0$ゆえ縦辺・底弧・全小円弧と交わらず、上端$H_Y$の内点$t_* = -x_a$のみと$1$回交わり$\operatorname{Im}\bigl(e^{-i\pi/2}(-1)\bigr) = +1 > 0$となるから、<!--ref:residues#prop-8-2|第{n}章 命題 {n}.2-->[第8章 命題 8.2](./ch08-laurent-series-and-residues.md#prop-8-2)<!--/ref-->より$\operatorname{Ind}(\Gamma_{Y, \varepsilon}, a) = 1$である。一方$b \in (Z_f \cap \Omega) \setminus \mathcal{F}^\circ$は、$b \in B_0$なら円板$D(b, \varepsilon)$の除去により外部に出ており、どの$b \in (Z_f \cap \Omega) \setminus \mathcal{F}^\circ$も$\Gamma_{Y, \varepsilon}$に交わらない半直線（$\operatorname{Re}(b) \le -\frac{1}{2}$なら左向き、$\operatorname{Re}(b) \ge \frac{1}{2}$なら右向き、$\lvert b\rvert \le 1$なら下向き）を引けるため$\operatorname{Ind}(\Gamma_{Y, \varepsilon}, b) = 0$である。ゆえに<!--ref:argument-products#thm-9-1|第{n}章 定理 {n}.1-->[第9章 定理 9.1](./ch09-argument-principle-and-rouche.md#thm-9-1)<!--/ref-->(1)より、すべての$\varepsilon \in (0, r_0]$で

$$
\sum_{a \in Z_f \cap \mathcal{F}^\circ} \operatorname{ord}_a(f) = \frac{1}{2\pi i}\int_{\Gamma_{Y, \varepsilon}} \frac{f'(\tau)}{f(\tau)}\,d\tau
$$

が成り立つ。

**ステップ2（上端水平辺$H_Y$の積分）.** $H_Y$では$\tau(t) = -t + iY$（$t\colon -\frac{1}{2} \to \frac{1}{2}$）が動くにつれ、$u(t) = e(\tau(t)) = e^{-2\pi Y} e^{-2\pi i t}$は原点中心の円周$C(0, e^{-2\pi Y})$を**時計回り**にちょうど$1$周する（$-C(0, e^{-2\pi Y})$）。連鎖律$f'(\tau) = \widetilde{f}'(u)\cdot 2\pi i u$より$\frac{f'(\tau)}{f(\tau)}\,d\tau = \frac{\widetilde{f}'(u)}{\widetilde{f}(u)}\,du$である。$\overline{D(0, e^{-2\pi Y})}$内の$\widetilde{f}$の零点は原点$u = 0$（位数$\operatorname{ord}_\infty(f)$）のみであるから、<!--ref:argument-products#thm-9-1|第{n}章 定理 {n}.1-->[第9章 定理 9.1](./ch09-argument-principle-and-rouche.md#thm-9-1)<!--/ref-->(1)より

$$
\frac{1}{2\pi i}\int_{H_Y} \frac{f'(\tau)}{f(\tau)}\,d\tau
= -\frac{1}{2\pi i}\int_{C(0, e^{-2\pi Y})} \frac{\widetilde{f}'(u)}{\widetilde{f}(u)}\,du
= -\operatorname{ord}_\infty(f).
$$

**ステップ3（有限の$\varepsilon > 0$における縦辺対と底弧対の合算）.** ここで注意すべき点として、各辺の積分は零点に近づくとき発散しうるため、半径を固定したまま対応する辺を先に合算してから<!--mn:mn-46-6-->$\varepsilon \to 0+$の極限をとる。

::: margin mn-46-6 | 合算と極限の順序 | 半径を固定したまま対応する辺を先に合算してから
境界上に零点がある場合、$L_{-,\varepsilon}$や$C_{-,\varepsilon}$の積分の絶対値は$\varepsilon \to 0+$で対数発散します。同じ半径$\varepsilon$で対称に切ったまま$L_{-,\varepsilon} + L_{+,\varepsilon}$と$C_{-,\varepsilon} + C_{+,\varepsilon}$を先に足し合わせることで、発散部分が$\varepsilon > 0$の段階で厳密に相殺します。
:::

まず垂直辺では、補題 46.3(2)より$T(L_{-,\varepsilon}) = -L_{+,\varepsilon}$であり、$f(\tau + 1) = f(\tau)$から$\frac{f'(\tau + 1)}{f(\tau + 1)} = \frac{f'(\tau)}{f(\tau)}$ゆえ、各$\varepsilon \in (0, r_0]$に対して

$$
\int_{L_{-,\varepsilon}} \frac{f'(\tau)}{f(\tau)}\,d\tau + \int_{L_{+,\varepsilon}} \frac{f'(\tau)}{f(\tau)}\,d\tau = 0
$$

となる。次に単位円弧では、$S\tau = -\frac{1}{\tau}$に対し$f(S\tau) = \tau^k f(\tau)$の両辺を微分して割ると

$$
\frac{f'(S\tau)}{f(S\tau)} S'(\tau) = \frac{k}{\tau} + \frac{f'(\tau)}{f(\tau)}
$$

を得る（$S(C_{-,\varepsilon}) = -C_{+,\varepsilon}$上で$f \ne 0$）。$w = S\tau$と置換すると$\int_{C_{+,\varepsilon}}\frac{f'(w)}{f(w)}\,dw = -\int_{C_{-,\varepsilon}}\frac{f'(S\tau)}{f(S\tau)}S'(\tau)\,d\tau$であるから、$f'/f$の積分が各$\varepsilon \in (0, r_0]$で完全に打ち消し合い、

$$
\int_{C_{-,\varepsilon}} \frac{f'(\tau)}{f(\tau)}\,d\tau + \int_{C_{+,\varepsilon}} \frac{f'(\tau)}{f(\tau)}\,d\tau
= -k\int_{C_{-,\varepsilon}} \frac{d\tau}{\tau}
$$

のみが残る。$C_{-,\varepsilon}$は単位円周$\tau = e^{i\theta}$上で$\theta$が$\frac{2\pi}{3}$から$\frac{\pi}{2}$へ減少する弧（全長$\frac{\pi}{6}$）から、$\rho$側の$\delta(\varepsilon)$、$i$側の$\delta(\varepsilon)$、および$s$個の零点周りの各幅$2\delta(\varepsilon)$（合計$2(s + 1)\delta(\varepsilon)$）を除いた区間群（$\delta(\varepsilon) = 2\arcsin(\varepsilon/2)$）である。よって$\frac{d\tau}{\tau} = i\,d\theta$より

$$
\frac{1}{2\pi i}\left(\int_{C_{-,\varepsilon}} \frac{f'(\tau)}{f(\tau)}\,d\tau + \int_{C_{+,\varepsilon}} \frac{f'(\tau)}{f(\tau)}\,d\tau\right)
= -\frac{k}{2\pi i}\cdot(-i)\left(\frac{\pi}{6} - 4(s + 1)\arcsin\!\left(\frac{\varepsilon}{2}\right)\right)
\xrightarrow{\varepsilon \to 0+} \frac{k}{12}.
$$

**ステップ4（時計回り小円弧の寄与と極限）.** $g(\tau) := \frac{f'(\tau)}{f(\tau)}$は各$z \in B_0$で<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->(2)より$\operatorname{Res}_{\tau = z} g(\tau) = \operatorname{ord}_z(f)$をもつ（零でない点でも$\operatorname{ord}_z(f) = 0$かつ正則ゆえ成り立つ）。<!--ref:modular-forms-theta#sec-46-3|§{n}.3-->[§46.3](#sec-46-3)<!--/ref-->末尾で求めた各小円弧の角度幅と補題 46.3(1)を適用して$\varepsilon \to 0+$をとると、
- $z = i$（$\Delta\theta = \pi$）：$-\frac{1}{2}\operatorname{ord}_i(f)$、
- $z = \rho,\ \rho + 1$（各$\Delta\theta = \frac{\pi}{3}$、$\operatorname{ord}_{\rho + 1}(f) = \operatorname{ord}_\rho(f)$）：$-\frac{1}{6}\operatorname{ord}_\rho(f) - \frac{1}{6}\operatorname{ord}_\rho(f) = -\frac{1}{3}\operatorname{ord}_\rho(f)$、
- 垂直辺の対点（$-\frac{1}{2} + iy_m$と$\frac{1}{2} + iy_m$、各$\Delta\theta = \pi$）および開円弧の対点（$e^{i\phi_j}$と$e^{i(\pi - \phi_j)}$、各$\Delta\theta = \pi$）：同じ軌道の$2$点で$-\frac{1}{2} - \frac{1}{2} = -1$倍、すなわち各軌道につき$-\operatorname{ord}_z(f)$

を得る。ステップ1〜4の和を$\varepsilon \to 0+$で結合して左辺へ移項すれば、命題 46.1(2)の軌道代表の分類から式 (46.1) が導かれる。$\blacksquare$

式 (46.1) の右辺$\frac{k}{12}$は重さ$k$だけで決まり、左辺に並ぶ$4$つの項はすべて$0$以上である。この非負性から、モジュラー形式空間$M_k(\mathrm{SL}_2(\mathbb{Z}))$の有限次元性と$\dim_{\mathbb{C}} M_4(\mathrm{SL}_2(\mathbb{Z})) = 1$が段階的な論証によって導かれる。

<a id="thm-46-4"></a>
> **定理 46.4（モジュラー形式の有限次元性・先頭係数による一意決定と$M_4 = \mathbb{C}\theta_{E_8}$）**
> 1. **消滅する重さ**：$k < 0$、$k$が奇数、または$k = 2$のとき、$M_k(\mathrm{SL}_2(\mathbb{Z})) = \{0\}$である。また$k < 12$のすべての整数$k$に対して$S_k(\mathrm{SL}_2(\mathbb{Z})) = \{0\}$である。
> 2. **先頭フーリエ係数による一意決定と有限次元性**：任意の整数$k \ge 0$に対して、先頭$\left\lfloor\frac{k}{12}\right\rfloor + 1$個のフーリエ係数を取り出す線形写像
>
>    $$
>    \Phi_k\colon M_k(\mathrm{SL}_2(\mathbb{Z})) \to \mathbb{C}^{\lfloor k/12\rfloor + 1}, \qquad
>    f(\tau) = \sum_{n=0}^\infty a_n u^n \longmapsto \bigl(a_0, a_1, \dots, a_{\lfloor k/12\rfloor}\bigr)
>    $$
>
>    は単射である。したがって$M_k(\mathrm{SL}_2(\mathbb{Z}))$と$S_k(\mathrm{SL}_2(\mathbb{Z}))$は有限次元複素ベクトル空間であり、
>
>    $$
>    \dim_{\mathbb{C}} M_k(\mathrm{SL}_2(\mathbb{Z})) \le \left\lfloor\frac{k}{12}\right\rfloor + 1, \qquad
>    \dim_{\mathbb{C}} S_k(\mathrm{SL}_2(\mathbb{Z})) \le \left\lfloor\frac{k}{12}\right\rfloor \qquad (k \in \mathbb{Z}_{\ge 0})
>    $$
>
>    が成り立つ。
> 3. **重さ$0, 4$の次元決定と$\theta_{E_8}$の零点**：$M_0(\mathrm{SL}_2(\mathbb{Z})) = \mathbb{C}$（定数関数全体、$\dim_{\mathbb{C}} M_0 = 1$）であり、重さ$4$では
>
>    $$
>    \dim_{\mathbb{C}} M_4(\mathrm{SL}_2(\mathbb{Z})) = 1, \qquad
>    M_4(\mathrm{SL}_2(\mathbb{Z})) = \mathbb{C}\,\theta_{E_8}
>    $$
>
>    が成り立つ。さらに$\theta_{E_8}$の$\mathbb{H}$上の零点集合は単一の軌道$[\rho] = \mathrm{SL}_2(\mathbb{Z})\rho$（基本領域$\mathcal{F}$内では両端$\rho$と$\rho + 1$の$2$点）のみからなり、いずれも位数$1$の単純零点である（$\operatorname{ord}_\rho(\theta_{E_8}) = \operatorname{ord}_{\rho + 1}(\theta_{E_8}) = 1$）。

**証明.** **(1)** もし$k < 0$で$f \in M_k \setminus \{0\}$が存在すれば、式 (46.1) の左辺は非負であるのに右辺$\frac{k}{12} < 0$となり矛盾する。$k$が奇数のときは補題 46.1(1)より$M_k = \{0\}$である。$k = 2$では式 (46.1) の右辺が$\frac{1}{6}$であるのに対し、左辺に現れる非負整数倍の項$\operatorname{ord}_\infty(f),\ \frac{1}{2}\operatorname{ord}_i(f),\ \frac{1}{3}\operatorname{ord}_\rho(f),\ \operatorname{ord}_\tau(f)$はいずれも$0$か$\frac{1}{3}$以上であるため、和が$\frac{1}{6}$に一致し得ず$M_2 = \{0\}$となる。また$k < 12$で$f \in S_k \setminus \{0\}$が存在すれば$\operatorname{ord}_\infty(f) \ge 1 > \frac{k}{12}$となり式 (46.1) に矛盾するため$S_k = \{0\}$を得る。

**(2)** 線形写像$\Phi_k$の単射性を示すため、$f \in \ker\Phi_k \subseteq M_k$すなわち$a_0(f) = a_1(f) = \cdots = a_{\lfloor k/12\rfloor}(f) = 0$を満たす$f \in M_k$をとる（差$h = f_1 - f_2$の先頭係数が一致するとき$h \in \ker\Phi_k$にあたる）。もし$f \not\equiv 0$であったならば、$a_0 = \cdots = a_{\lfloor k/12\rfloor} = 0$ゆえ$\operatorname{ord}_\infty(f) \ge \left\lfloor\frac{k}{12}\right\rfloor + 1 > \frac{k}{12}$となり、式 (46.1) の非負性から従う$\operatorname{ord}_\infty(f) \le \frac{k}{12}$に反する。よって$f \equiv 0$、すなわち$\ker\Phi_k = \{0\}$ゆえ$\Phi_k$は単射である。線形代数の次元定理より$\dim_{\mathbb{C}} M_k \le \dim_{\mathbb{C}} \mathbb{C}^{\lfloor k/12\rfloor + 1} = \lfloor k/12\rfloor + 1$を得る。さらに$S_k$上では常に$a_0 = 0$であるから、係数写像$(a_1, \dots, a_{\lfloor k/12\rfloor})\colon S_k \to \mathbb{C}^{\lfloor k/12\rfloor}$の核も$\ker\Phi_k = \{0\}$と一致して単射となり（$k < 12$なら(1)の$S_k = \{0\}$と整合し）、$\dim_{\mathbb{C}} S_k \le \lfloor k/12\rfloor$が従う。

**(3)** $k = 0$では定数関数$1 \in M_0$が非零であり、(2)より$\dim_{\mathbb{C}} M_0 \le 1$ゆえ$M_0 = \mathbb{C}$である。$k = 4$では(2)より$\dim_{\mathbb{C}} M_4 \le \lfloor 4/12\rfloor + 1 = 1$である一方、定理 46.2 より$\theta_{E_8} \in M_4$は$a_0(\theta_{E_8}) = 1 \ne 0$ゆえ非零であるから、$\dim_{\mathbb{C}} M_4 = 1$かつ$M_4 = \mathbb{C}\,\theta_{E_8}$が確定する。

最後に$\theta_{E_8}$の零点を求める。$a_0(\theta_{E_8}) = 1$ゆえ$\operatorname{ord}_\infty(\theta_{E_8}) = 0$であり、これを式 (46.1) へ代入すると

$$
\frac{1}{2}\operatorname{ord}_i(\theta_{E_8}) + \frac{1}{3}\operatorname{ord}_\rho(\theta_{E_8}) + \sum_{[\tau] \ne [i],\, [\rho]}^{\prime} \operatorname{ord}_\tau(\theta_{E_8}) = \frac{4}{12} = \frac{1}{3}
$$

となる。$\operatorname{ord}_\tau(\theta_{E_8}) \in \mathbb{Z}_{\ge 0}$の非負性より$\operatorname{ord}_i(\theta_{E_8}) = 0$かつ$[\tau] \ne [i], [\rho]$で$\operatorname{ord}_\tau(\theta_{E_8}) = 0$が強制され、$\operatorname{ord}_\rho(\theta_{E_8}) = 1$と一意に定まる。補題 46.2(1)と命題 46.1(2)より$\mathcal{F}$内の零点は$\rho$と$\rho + 1$の$2$点のみ、$\mathbb{H}$全体では単一の軌道$[\rho]$（すべて単純零点）となる。$\blacksquare$

これで本章冒頭の問いに完全に答えられた。$\theta_{E_8}$が持つ$2$つの変換則はモジュラー群$\mathrm{SL}_2(\mathbb{Z})$全体の対称性を生み、基本領域の零点計数から重さ$4$のモジュラー形式空間が$1$次元（定数項だけで一意決定）に潰れることを強いる。また$\theta_{E_8}(\rho) = 0$という具体的な結果から、§46.2 で固定点における割り算を避けた理由もはっきりと裏付けられた。

::: tip ここを覚えておこう（後の章への伏線）：重さ$4$の$1$次元性から$E_8$の全係数と代数的保型形式へ
次章<!--ch:lattice-theta-poincare-->[第47章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->では、定数項が$1$で重さ$4$のモジュラー形式となるアイゼンシュタイン級数$E_4(\tau)$（および重さ$12$の尖点形式$\Delta(\tau)$）を具体的に構成します。すると<!--ref:modular-forms-theta#thm-46-4|定理 {n}.4-->[定理 46.4](#thm-46-4)<!--/ref-->(3)の$\dim_{\mathbb{C}} M_4(\mathrm{SL}_2(\mathbb{Z})) = 1$により直ちに$\theta_{E_8} = E_4$が得られ、$E_8$格子の長さの二乗$2n$のベクトル個数が$240\sigma_3(n)$本と全$n \in \mathbb{N}$について決定されます。さらにその先、<!--ch:hermitian-lattices-->[第48章](../outline.md#ch-hermitian-lattices)<!--/ch-->〜<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->では、本章で扱った$\mathrm{SL}_2(\mathbb{Z})$の安定化群と有限次元空間の構造が総定値ユニタリ群上の代数的保型形式と対比され、第VIII部の連鎖テータリフトの舞台へつながります。
:::

---

<a id="sec-46-5"></a>
## §46.5 演習問題

---

<a id="col-46-01"></a>
::: info 章末余白コラム：基本領域の境界
#### 1. 境界が作った分数$\frac{1}{2}, \frac{1}{3}$と重さ$8$の狭さ

定理 46.3 の零点公式で最も目を引くのは、楕円点$i$と$\rho$の前に付く分数係数$\frac{1}{2}$と$\frac{1}{3}$である。基本領域$\mathcal{F}$の上では、垂直辺どうしも円弧どうしも$2$辺が貼り合わさって内角$2\pi$を分け合うのに対し、中点$i$は自分自身と重なって内角$\pi$（全周の$\frac{1}{2}$）しか持たず、両端$\rho$と$\rho + 1$は$2$点を合わせても内角$\frac{\pi}{3} + \frac{\pi}{3} = \frac{2\pi}{3}$（全周の$\frac{1}{3}$）しか持たない。

この境界の幾何学は、重さ$k$のモジュラー形式が許容できる零点の総量を厳しく縛り上げる。重さ$k = 4$では総量が$\frac{1}{3}$でしかなく、重さ$k = 8$になっても総量は$\frac{8}{12} = \frac{2}{3}$にとどまる。重さ$8$の非零モジュラー形式は楕円点$\rho$に少なくとも$2$位の零点を強制されるため（<!--ex:modular-forms-theta#exr-46-2|問題 {n}.2-->[問題 46.2](../exercises/ex46.md#exr-46-2)<!--/ex-->・<!--ex:modular-forms-theta#exr-46-3|問題 {n}.3-->[問題 46.3](../exercises/ex46.md#exr-46-3)<!--/ex-->）、その$\frac{1}{3} \cdot 2 = \frac{2}{3}$だけで右辺を使い切ってしまい、独立な係数は先頭の定数項$1$個しか残らない（$\dim_{\mathbb{C}} M_8(\mathrm{SL}_2(\mathbb{Z})) = 1$）。

この空間の狭さが生む著しい数論的帰結が、<!--ex:modular-forms-theta#exr-46-4|問題 {n}.4-->[問題 46.4](../exercises/ex46.md#exr-46-4)<!--/ex-->で扱う$16$次元の$2$つの偶自己双対格子$E_8 \oplus E_8$と$D_{16}^+$（**エルンスト・ヴィット** Ernst Witt が1941年に構成した対；[`[NRR23]`](../references/bibliography.md#bib-nrr23) pp. 57–58 では$E_{16}$と書かれている）のテータ級数の一致である。最短ベクトルの非直交グラフで見れば一方は非連結、他方は連結であって格子として等長ではないのに、重さ$8$の空間が$1$次元しかないために、どの半径の球面で切り取っても格子点の個数が完全に一致してしまう。

#### 2. ヴィットの格子からミルナーの平坦トーラスへ

1964年、**ジョン・ミルナー**（John Milnor）はわずか$1$ページの短い論文（[`[Mil64]`](../references/bibliography.md#bib-mil64) p. 542）において、ヴィットが構成したこの$16$次元格子$L_1 = E_8 \oplus E_8$と$L_2 = D_{16}^+$を$16$次元トーラス$\mathbb{R}^{16} / L_1$と$\mathbb{R}^{16} / L_2$の「太鼓の形」の問いへ結びつけた。

一般に$\mathbb{R}^r$のフルランク格子$L$（標準内積$B(x, y) = \sum_{j=1}^r x_j y_j$）と双対格子$L^\vee$を考える。双対格子の元$w = (w_1, \dots, w_r) \in L^\vee$をとると、すべての格子ベクトル$\ell \in L$に対して$B(w, \ell) \in \mathbb{Z}$となるため、平面波

$$
\phi_w(x) := e\bigl(B(w, x)\bigr) = \exp\!\left(2\pi i \sum_{j=1}^r w_j x_j\right) \qquad (x \in \mathbb{R}^r)
$$

は$\phi_w(x + \ell) = \phi_w(x)$を満たし、商多様体（平坦トーラス）$\mathbb{R}^r / L$上の滑らかな周期関数を定める。各座標$x_j$について$2$階偏微分を計算すると$\frac{\partial^2 \phi_w}{\partial x_j^2}(x) = (2\pi i w_j)^2 \phi_w(x) = -4\pi^2 w_j^2 \phi_w(x)$であるから、非負のラプラス作用素$-\Delta := -\sum_{j=1}^r \frac{\partial^2}{\partial x_j^2}$を作用させると

$$
(-\Delta \phi_w)(x) = 4\pi^2 \sum_{j=1}^r w_j^2 \, \phi_w(x) = 4\pi^2 \lVert w\rVert^2 \, \phi_w(x)
$$

となる。すなわち各双対格子ベクトル$w \in L^\vee$は固有値$4\pi^2 \lVert w\rVert^2$の固有関数$\phi_w$を即座に与え、ある固有値$\lambda = 4\pi^2 \cdot 2n$の重複度は$\#\{w \in L^\vee : \lVert w\rVert^2 = 2n\}$と直接に結びつく。

自己双対格子$L_1 = E_8 \oplus E_8$と$L_2 = D_{16}^+$（ともに$L_j^\vee = L_j$）において、これらがユークリッド格子として等長ではないのに全殻の点数$\#\{w \in L_j : \lVert w\rVert^2 = 2n\}$が一致すること自体は、<!--ex:modular-forms-theta#exr-46-4|問題 {n}.4-->[問題 46.4](../exercises/ex46.md#exr-46-4)<!--/ex-->で自力証明する純粋な格子とモジュラー形式の事実である。一方、関数族$\{\phi_w\}_{w \in L^\vee}$が$L^2(\mathbb{R}^r / L)$の完全直交系をなしてそれ以外にラプラス作用素の固有値が存在しないこと、および$2$つの平坦トーラス$\mathbb{R}^r / L_1,\ \mathbb{R}^r / L_2$がリーマン多様体として等長であることと$L_1, L_2$が格子として等長であることが同値であることは解析学・リーマン幾何学の文献（[`[Mil64]`](../references/bibliography.md#bib-mil64) p. 542、[`[NRR23]`](../references/bibliography.md#bib-nrr23) pp. 57–58）に委ねる結果であり、この両者を合わせることで「固有値スペクトルが重複度込みで完全に一致しても等長でない$16$次元リーマン多様体が存在する」というミルナーの定理が得られる。
:::
