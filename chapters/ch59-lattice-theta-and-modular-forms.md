# 第<!--chnum:modular-forms-theta-->59<!--/chnum-->章 モジュラー群の基本領域とモジュラー形式——変換則・格子テータと楕円点軌道

<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->では、$8$次元の偶自己双対格子$E_8$において長さの二乗が$2$の最短ベクトルが$240$本であることを数え、さらに<!--ref:lattice-poisson-theta#thm-58-4|定理 {n}.4-->[定理 58.4](./ch58-lattice-poisson-and-theta-series.md#thm-58-4)<!--/ref-->でテータ級数$\theta_{E_8}(\tau)$の$2$つの変換則$\theta_{E_8}(\tau + 1) = \theta_{E_8}(\tau)$および$\theta_{E_8}(-1/\tau) = \tau^4\theta_{E_8}(\tau)$を導いた（<!--ex:lattice-poisson-theta#exr-58-2|第{n}章 問題 {n}.2-->[第58章 問題 58.2](../exercises/ex58.md#exr-58-2)<!--/ex-->では、長さの二乗が$4$のベクトルが$2160$本であることも確認した）。

しかし、周期$1$をもつ正則関数だけなら$1, u, u^2, \dots$（$u = e(\tau) = e^{2\pi i\tau}$）という無限個の波が自由に並び、係数$240, 2160, \dots$を縛ることはできない。では、周期$1$の対称性に反転$\tau \mapsto -1/\tau$を合わせると、上半平面$\mathbb{H}$全体で関数はどれほど狭い領域と変換則の制約を受けるのだろうか。

本章では<!--ref:modular-forms-theta#sec-59-1|§{n}.1-->[§59.1](#sec-59-1)<!--/ref-->でこの$2$つの変換を表す行列$T, S$が生成する群$\mathrm{SL}_2(\mathbb{Z})$（および$\mathbb{H}$への作用の群$\mathrm{PSL}_2(\mathbb{Z})$）と基本領域$\mathcal{F}$による敷き詰め・境界の貼り合わせを証明し、<!--ref:modular-forms-theta#sec-59-2|§{n}.2-->[§59.2](#sec-59-2)<!--/ref-->で無限遠点での正則性を備えた**モジュラー形式空間**$M_k$・$S_k$を定めて、任意の偶自己双対格子の階数が$8$の倍数になり$\theta_{E_8} \in M_4$に収まることを示す。さらに<!--ref:modular-forms-theta#sec-59-3|§{n}.3-->[§59.3](#sec-59-3)<!--/ref-->で基本領域の境界に現れる特別な固定点（楕円点$i, \rho$）の安定化群を分類し、変換則だけで関数値がゼロに強制される様子を確かめて、続く<!--ch:valence-formula-eisenstein-->[第60章](./ch60-valence-formula-and-eisenstein-series.md)<!--/ch-->の零点計数と空間次元の決定へ橋を架ける。

---

<a id="sec-59-1"></a>
## §59.1 モジュラー群と基本領域

::: prereq
### 正則関数とオイラーの公式 | <!--ref:complex-powers#def-6-2|第{n}章 §{n}.1 定義 {n}.2-->[第6章 §6.1 定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->・<!--ref:complex-powers#prop-6-2|§{n}.3 命題 {n}.2-->[§6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
開集合上の複素微分可能性（正則性）と$e^{i\theta} = \cos\theta + i\sin\theta$。

### $E_8$格子のテータ変換則 | <!--ref:lattice-poisson-theta#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-lattice-poisson-and-theta-series.md#thm-58-4)<!--/ref-->
上半平面$\mathbb{H}$上の$\theta_{E_8}(\tau + 1) = \theta_{E_8}(\tau)$および$\theta_{E_8}(-1/\tau) = \tau^4\theta_{E_8}(\tau)$。
:::

<!--ref:lattice-poisson-theta#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-lattice-poisson-and-theta-series.md#thm-58-4)<!--/ref-->に現れた$2$つの変換$\tau \mapsto \tau + 1$と$\tau \mapsto -1/\tau$を合成し続けると、複素上半平面$\mathbb{H} := \{\tau \in \mathbb{C} : \operatorname{Im}(\tau) > 0\}$上の離散的な一次分数変換の群が得られる（たとえば$\tau \mapsto 2\tau$のような一般の自己同型は含まれない）。この変換族を行列で表す群が、単位行列を$I$と記す$2$次特殊線形群

$$
\mathrm{SL}_2(\mathbb{Z}) := \left\{\begin{pmatrix} a & b \\ c & d \end{pmatrix} : a, b, c, d \in \mathbb{Z},\ ad - bc = 1\right\}
$$

である。

まず任意の$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$と$\tau = x + iy \in \mathbb{H}$（$x \in \mathbb{R},\ y > 0$）に対し、分母$c\tau + d = (cx + d) + icy$は$c = 0$なら$ad = 1$より$d = \pm 1 \ne 0$、$c \ne 0$なら虚部$cy \ne 0$ゆえ常に$0$でない。さらに$(a\tau + b)\overline{(c\tau + d)}$の虚部は$(ad - bc)y = y > 0$に等しいから、商$\frac{a\tau + b}{c\tau + d}$は$\operatorname{Im}\!\left(\frac{a\tau + b}{c\tau + d}\right) = \frac{y}{\lvert c\tau + d\rvert^2} > 0$を満たし、再び$\mathbb{H}$に入る。なお$\gamma$を$-\gamma$に替えると分子・分母の符号が揃って消えるため$\mathbb{H}$上の点としては同じ位置へ移るが、分母$c\tau + d$の符号は反転して変換則の奇数乗の効き方を変えるため、行列の群$\mathrm{SL}_2(\mathbb{Z})$と作用の群$\mathrm{PSL}_2(\mathbb{Z})$を区別しておく必要がある。

<a id="def-59-1"></a>
> **定義 59.1（モジュラー群の作用・生成元$T, S$と基本領域$\mathcal{F}$）**
> 1. $\mathrm{SL}_2(\mathbb{Z})$の$\mathbb{H}$への一次分数変換による作用と、$\mathrm{SL}_2(\mathbb{Z}) \times \mathbb{H}$上の**保型因子**（automorphy factor）$j$を
>
>    $$
>    \begin{aligned}
>    \gamma\tau &:= \frac{a\tau + b}{c\tau + d}, \\
>    j(\gamma, \tau) &:= c\tau + d
>    \end{aligned}
>    $$
>
>    と定める。$\gamma$を$-\gamma$に替えると$j(-\gamma, \tau) = -j(\gamma, \tau)$と符号が変わる一方、$(-\gamma)\tau = \gamma\tau$であるから、剰余類$[\gamma] := \{\gamma, -\gamma\}$からなる商群$\mathrm{PSL}_2(\mathbb{Z}) := \mathrm{SL}_2(\mathbb{Z})/\{\pm I\}$にも作用$[\gamma]\tau := \gamma\tau$が定まる。$\mathrm{SL}_2(\mathbb{Z})$を**モジュラー群**（modular group）、$\mathrm{PSL}_2(\mathbb{Z})$を**射影モジュラー群**（projective modular group）という。
>
> 2. 特別な行列$T, S \in \mathrm{SL}_2(\mathbb{Z})$を
>
>    $$
>    \begin{aligned}
>    T &:= \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \\
>    S &:= \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}
>    \end{aligned}
>    $$
>
>    と定める（$\mathbb{H}$上に$T\tau = \tau + 1,\ S\tau = -\frac{1}{\tau}$として作用する）。
>
> 3. $\mathbb{H}$内の閉部分集合$\mathcal{F}$および開部分集合$\mathcal{F}^\circ$を
>
>    $$
>    \begin{aligned}
>    \mathcal{F} &:= \left\{\tau \in \mathbb{H} : \lvert\operatorname{Re}(\tau)\rvert \le \frac{1}{2},\ \lvert\tau\rvert \ge 1\right\}, \\
>    \mathcal{F}^\circ &:= \left\{\tau \in \mathbb{H} : \lvert\operatorname{Re}(\tau)\rvert < \frac{1}{2},\ \lvert\tau\rvert > 1\right\}
>    \end{aligned}
>    $$
>
>    と定め、$\mathcal{F}$を（標準）**基本領域**（fundamental domain）という。境界$\partial\mathcal{F}$上の特別な点として$i \in \mathbb{H}$および
>
>    $$
>    \begin{aligned}
>    \rho &:= e\!\left(\frac{1}{3}\right) = e^{2\pi i/3} = -\frac{1}{2} + i\frac{\sqrt{3}}{2}, \\
>    \rho + 1 &= T\rho = e^{\pi i/3} = \frac{1}{2} + i\frac{\sqrt{3}}{2} = -\overline{\rho}
>    \end{aligned}
>    $$
>
>    をおく（$\rho^2 + \rho + 1 = 0$かつ$\rho^3 = 1$）。

列ベクトル$v(\tau) := (\tau, 1)^t$に対する行列積は$\gamma v(\tau) = j(\gamma, \tau)v(\gamma\tau)$を満たす。これを用いれば、任意の$\gamma_1, \gamma_2 \in \mathrm{SL}_2(\mathbb{Z})$に対し

$$
\begin{aligned}
(\gamma_1\gamma_2)v(\tau)
&= \gamma_1\bigl(j(\gamma_2, \tau)v(\gamma_2\tau)\bigr) \\
&= j(\gamma_1, \gamma_2\tau)\,j(\gamma_2, \tau)\,v\bigl(\gamma_1(\gamma_2\tau)\bigr)
\end{aligned}
$$

の両成分を$(\gamma_1\gamma_2)v(\tau) = j(\gamma_1\gamma_2, \tau)v\bigl((\gamma_1\gamma_2)\tau\bigr)$と比べることで、結合律と**コサイクル関係式**（cocycle relation）

$$
\begin{aligned}
(\gamma_1\gamma_2)\tau &= \gamma_1(\gamma_2\tau), \\
j(\gamma_1\gamma_2, \tau) &= j(\gamma_1, \gamma_2\tau)\,j(\gamma_2, \tau)
\end{aligned}
$$

が直ちに得られる。

とくに$I\tau = \tau,\ j(I, \tau) = 1$ゆえ$\gamma^{-1}(\gamma\tau) = \tau$かつ$j(\gamma^{-1}, \gamma\tau)j(\gamma, \tau) = 1$が成り立ち、各$\gamma$は$\mathbb{H}$上の双正則全単射である。さらに虚部と導関数は

$$
\begin{aligned}
\operatorname{Im}(\gamma\tau) &= \frac{\operatorname{Im}(\tau)}{\lvert j(\gamma, \tau)\rvert^2}, \\
\frac{d}{d\tau}(\gamma\tau) &= \frac{1}{j(\gamma, \tau)^2}
\end{aligned}
$$

で与えられる。

またすべての$\tau \in \mathbb{H}$で$\gamma\tau = \tau$が成り立てば、$c\tau^2 + (d - a)\tau - b = 0$が$\mathbb{H}$上の恒等式となり$c = b = 0,\ a = d$、さらに$ad = 1$から$\gamma = \pm I$に限られるため、$\mathrm{PSL}_2(\mathbb{Z})$の$\mathbb{H}$への作用は忠実である。生成元$T, S$については$S^2 = -I$、$ST = \begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix}$、$ST^{-1} = \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}$の直接乗算から

$$
\begin{aligned}
(ST)^2 &= \begin{pmatrix} -1 & -1 \\ 1 & 0 \end{pmatrix} = T^{-1}S, \\
(ST)^3 &= -I, \\
(ST^{-1})^2 &= \begin{pmatrix} -1 & 1 \\ -1 & 0 \end{pmatrix} = -TS, \\
(ST^{-1})^3 &= I
\end{aligned}
$$

が得られる（$\mathrm{PSL}_2(\mathbb{Z})$では$[(ST)^2] = [T^{-1}S]$かつ$[(ST^{-1})^2] = [TS]$）。

ここで点$\tau_0 := \frac{7 + i}{5} \in \mathbb{H}$を$T$と$S$で$\mathcal{F}$へ動かしてみよう。$\operatorname{Re}(\tau_0) = \frac{7}{5}$を$[-\frac{1}{2}, \frac{1}{2}]$へ戻すため$T^{-1}\tau_0 = \frac{2 + i}{5}$をとると、$\lvert T^{-1}\tau_0\rvert^2 = \frac{1}{5} < 1$と単位円の内側に入る。そこで$S$を施して虚部を増やし、さらに$T^2$を掛ければ

$$
\begin{aligned}
S T^{-1}\tau_0 &= -\frac{5}{2 + i} = -2 + i, \\
T^2 S T^{-1}\tau_0 &= i \in \mathcal{F}
\end{aligned}
$$

に到達する。

次に$\partial\mathcal{F}$の角を接線の傾きから測ろう。$\partial\mathcal{F}$は左縦辺（$x = -\frac{1}{2},\ y \ge \frac{\sqrt{3}}{2}$）、底の単位円弧（$e^{i\theta},\ \frac{\pi}{3} \le \theta \le \frac{2\pi}{3}$）、右縦辺（$x = \frac{1}{2},\ y \ge \frac{\sqrt{3}}{2}$）からなる。単位円上半円$y(x) = \sqrt{1 - x^2}$の導関数$y'(x) = \frac{-x}{\sqrt{1 - x^2}}$を$\rho$で評価すると$y'(-\frac{1}{2}) = \frac{1}{\sqrt{3}} = \tan\frac{\pi}{6}$となり、円弧の右向き接線（角$\frac{\pi}{6}$）と上向き左縦辺（角$\frac{\pi}{2}$）が$\mathcal{F}$の内側になす角は$\frac{\pi}{2} - \frac{\pi}{6} = \frac{\pi}{3}$である。虚軸に関する対称性$\tau \mapsto -\overline{\tau}$により右端点$\rho + 1$の内角も$\frac{\pi}{3}$であり、点$i$では$y'(0) = 0$ゆえ円弧が水平接線をもって内角は$\pi$となる。

一般の点$\tau \in \mathbb{H}$でも、上の実部調整と単位円内での反転を繰り返す手順は必ず有限回で止まるだろうか。後述の通り$\lvert c\tau + d\rvert \le 1$を満たす整数組$(c, d)$は有限個しかないため、反転のたびに虚部が狭義に増える操作は無限には続かない。

次の定理は**ジェームズ・ミルン**（J. S. Milne）の講義録[`[MilneMF]`](../references/bibliography.md#bib-milnemf) Theorem 2.12 に対応する基本領域の定理であり、ここで証明を与える。鍵は、単位行列の下段を含む有限非空集合へ絞ってから<!--mn:mn-59-1-->最小元を選ぶことにある。

::: margin mn-59-1 | 最小元の存在保証 | 単位行列の下段を含む有限非空集合へ絞ってから
$S, T$が生成する部分群は無限群なので、すべての元にわたる$\operatorname{Im}(g\tau)$の上限が実際に達成されるかはその場では分かりません。下段$(c, d)$で$\lvert c\tau + d\rvert \le 1$なる有限集合へ絞れば、単位行列の下段$(0, 1)$が必ず属するため空でなく、最小元が確実に存在します。
:::

<a id="thm-59-1"></a>
> **定理 59.1（$\mathrm{SL}_2(\mathbb{Z})$の基本領域・境界同値関係と$S, T$による生成）**
> 1. **基本領域による被覆**：$G := \langle S, T\rangle \subseteq \mathrm{SL}_2(\mathbb{Z})$とおくとき、任意の$\tau \in \mathbb{H}$に対して$g\tau \in \mathcal{F}$を満たす$g \in G$が存在する。とくに$\mathbb{H} = \bigcup_{\gamma \in \mathrm{SL}_2(\mathbb{Z})} \gamma\mathcal{F}$が成り立つ。
>
> 2. **内部の非同値性と境界の同値関係の完全分類**：$\tau \in \mathcal{F}$と$\gamma \in \mathrm{SL}_2(\mathbb{Z})$が$\tau' := \gamma\tau \in \mathcal{F}$を満たすとする。非自明な類$[\gamma] \ne [I]$（$\gamma \ne \pm I$）が生じるのは$\tau, \tau' \in \partial\mathcal{F}$のときに限られ、点の組$(\tau, \tau')$と類$[\gamma] \ne [I]$は次のすべての場合で尽くされ、いずれも実際に起こる：
>    - **両垂直辺の開部分の対**（$y > \frac{\sqrt{3}}{2}$）：$\bigl(-\frac{1}{2} + iy,\ \frac{1}{2} + iy\bigr)$では$[\gamma] = [T]$、逆の$\bigl(\frac{1}{2} + iy,\ -\frac{1}{2} + iy\bigr)$では$[\gamma] = [T^{-1}]$。
>    - **底の開半弧の対**（$\lvert\tau\rvert = 1,\ \tau \notin \{i, \rho, \rho + 1\}$）：$(\tau, -\overline{\tau})$（$-\overline{\tau} = -1/\tau \ne \tau$）では$[\gamma] = [S]$。
>    - **両端点を結ぶ対**：$(\rho, \rho + 1)$では$[\gamma] \in \{[T], [S], [TST]\}$の$3$類、逆の$(\rho + 1, \rho)$では$[\gamma] \in \{[T^{-1}], [S], [T^{-1}ST^{-1}]\}$の$3$類。
>    - **自己固定される境界点**：$\tau = \tau' = i$では$[\gamma] = [S]$、$\tau = \tau' = \rho$では$[\gamma] \in \{[ST], [T^{-1}S]\}$（$T^{-1}S = (ST)^2$）、$\tau = \tau' = \rho + 1$では$[\gamma] \in \{[ST^{-1}], [TS]\}$（$-TS = (ST^{-1})^2$）。
>
>    とくに$\tau \in \mathcal{F}^\circ$かつ$\gamma\tau \in \mathcal{F}$ならば$\gamma = \pm I$かつ$\tau' = \tau$である。
>
> 3. **$S$と$T$による生成**：$\mathrm{SL}_2(\mathbb{Z}) = \langle S, T\rangle$が成り立つ。

**証明.** **(1)** $\tau = x + iy \in \mathbb{H}$（$y > 0$）を固定し、$G = \langle S, T\rangle$の行列の下段の集合

$$
C_\tau := \left\{(c, d) \in \mathbb{Z}^2 : \exists a, b \in \mathbb{Z},\ \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in G\right\}
$$

および部分集合$C_{\tau, \le 1} := \bigl\{(c, d) \in C_\tau : \lvert c\tau + d\rvert \le 1\bigr\}$を考える。単位行列$I \in G$の下段$(0, 1)$は$\lvert 0\cdot\tau + 1\rvert = 1$を満たすから$C_{\tau, \le 1}$は空でない。また$(c, d) \in C_{\tau, \le 1}$では$(cx + d)^2 + c^2 y^2 \le 1$ゆえ$\lvert c\rvert \le \frac{1}{y}$かつ$\lvert d\rvert \le 1 + \lvert c\rvert\lvert x\rvert \le 1 + \frac{\lvert x\rvert}{y}$となり、$C_{\tau, \le 1}$は有限集合である。よって$\lvert c\tau + d\rvert$は最小値をとり、対応する$g_0 \in G$が全$g \in G$の中で$\operatorname{Im}(g\tau) = \frac{y}{\lvert c\tau + d\rvert^2}$を最大化する。

次に$n := -\bigl\lfloor\operatorname{Re}(g_0\tau) + \frac{1}{2}\bigr\rfloor \in \mathbb{Z}$を選んで$g := T^n g_0 \in G$とおく。平行移動$T^n$は実部を$\lvert\operatorname{Re}(g\tau)\rvert \le \frac{1}{2}$へ移し虚部を変えないため、$\operatorname{Im}(g\tau) = \operatorname{Im}(g_0\tau)$も最大値である。もし$\lvert g\tau\rvert < 1$なら$Sg \in G$が$\operatorname{Im}(Sg\tau) = \frac{\operatorname{Im}(g\tau)}{\lvert g\tau\rvert^2} > \operatorname{Im}(g\tau)$を与えて最大性に反するため$\lvert g\tau\rvert \ge 1$、すなわち$g\tau \in \mathcal{F}$を得る。

**(2)** まず任意の$\tau = x + iy \in \mathcal{F}$（$\lvert x\rvert \le \frac{1}{2},\ \lvert\tau\rvert \ge 1,\ y \ge \frac{\sqrt{3}}{2}$）と$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対し$\lvert c\tau + d\rvert \ge 1$を示す。$\lvert c\rvert \ge 2$なら$\lvert c\tau + d\rvert \ge \lvert cy\rvert \ge \sqrt{3} > 1$、$c = 0$なら$ad = 1$より$\lvert d\rvert = 1$で$\lvert c\tau + d\rvert = 1$である。残る$\lvert c\rvert = 1$は代表の符号を選んで$c = 1$とすると、$2dx \ge -\lvert d\rvert$と$\lvert\tau\rvert^2 \ge 1$より

$$
\begin{aligned}
\lvert\tau + d\rvert^2
&= \lvert\tau\rvert^2 + 2dx + d^2 \\
&\ge 1 + \lvert d\rvert(\lvert d\rvert - 1) \\
&\ge 1
\end{aligned}
$$

を得る。

いま$\tau \in \mathcal{F}$かつ$\tau' = \gamma\tau \in \mathcal{F}$とすると、この下界を$\gamma$と$\gamma^{-1}$に適用して$\operatorname{Im}(\tau') \le \operatorname{Im}(\tau)$および$\operatorname{Im}(\tau) = \operatorname{Im}(\gamma^{-1}\tau') \le \operatorname{Im}(\tau')$を得るため、等号$\lvert c\tau + d\rvert = 1$（すなわち$\operatorname{Im}(\tau') = \operatorname{Im}(\tau)$）のみが生じる。

- **$c = 0$のとき**
  代表を$a = d = 1$と選べば$\gamma = T^b$（$\tau' = \tau + b,\ b \in \mathbb{Z}$）となる。$\lvert x\rvert \le \frac{1}{2}$と$\lvert x + b\rvert \le \frac{1}{2}$から$b \in \{0, 1, -1\}$に限られる。$b = 0$は$[I]$、$b = 1$は$x = -\frac{1}{2}$のとき$(\tau, \tau + 1) \in \mathcal{F}^2$を実現し、$b = -1$は$x = \frac{1}{2}$のとき$(\tau, \tau - 1) \in \mathcal{F}^2$を実現する。
- **$c = 1$のとき**
  $ad - b = 1$より$b = ad - 1$、すなわち$\gamma = T^a S T^d$と表される。先の不等式の等号$\lvert\tau + d\rvert^2 = 1$より、$\lvert\tau\rvert = 1$、$\lvert d\rvert(\lvert d\rvert - 1) = 0$（よって$d \in \{0, 1, -1\}$）、および$2dx = -\lvert d\rvert$が成り立つ。
  1. **$d = 0$（$\gamma = T^a S$）**：$\lvert\tau\rvert = 1$ゆえ$\gamma\tau = a - \frac{1}{\tau} = a - \overline{\tau} = (a - x) + iy$である。$\lvert a - x\rvert \le \frac{1}{2}$と$\lvert x\rvert \le \frac{1}{2}$から$a \in \{0, 1, -1\}$に限る。$a = 0$（$[\gamma] = [S]$）は$\lvert\tau\rvert = 1$のすべての点で$\tau' = -\overline{\tau} \in \mathcal{F}$を実現し、$i$の固定、開半弧の対、$(\rho, \rho + 1)$と$(\rho + 1, \rho)$を与える。$a = 1$は$x = \frac{1}{2}$（$\tau = \rho + 1$）のみ、$a = -1$は$x = -\frac{1}{2}$（$\tau = \rho$）のみで許され、$TS(\rho + 1) = \rho + 1$および$T^{-1}S(\rho) = \rho$が実現する。
  2. **$d = 1$（$\gamma = T^a S T$）**：$2x = -1$かつ$\lvert\tau\rvert = 1$より$\tau = \rho$のみである。$-\frac{1}{\rho + 1} = \rho$から$\gamma\rho = a + \rho$となるため、$\lvert a - \frac{1}{2}\rvert \le \frac{1}{2}$より$a = 0$（$ST\rho = \rho$）と$a = 1$（$TST\rho = \rho + 1$）が実現する。
  3. **$d = -1$（$\gamma = T^a S T^{-1}$）**：$-2x = -1$かつ$\lvert\tau\rvert = 1$より$\tau = \rho + 1$のみである。$-\frac{1}{\rho} = \rho + 1$から$\gamma(\rho + 1) = a + \rho + 1$となるため、$\lvert a + \frac{1}{2}\rvert \le \frac{1}{2}$より$a = 0$（$ST^{-1}(\rho + 1) = \rho + 1$）と$a = -1$（$T^{-1}ST^{-1}(\rho + 1) = \rho$）が実現する。

以上により非自明な類$[\gamma] \ne [I]$は主張(2)のすべての場合で尽くされ、内点$\tau \in \mathcal{F}^\circ$は境界条件を満たさず$\gamma = \pm I$に限られる。

**(3)** 内点$\tau_0 := 2i \in \mathcal{F}^\circ$をとる。任意の$\gamma \in \mathrm{SL}_2(\mathbb{Z})$に対し(1)より$(g\gamma)\tau_0 \in \mathcal{F}$なる$g \in G$が存在するため、(2)から$g\gamma = \pm I$となる。$-I = S^2 \in G$ゆえ$\gamma = \pm g^{-1} \in G$が従う。$\blacksquare$

ここで境界上の各点の周りに集まる内角の比を比べておこう。$\partial\mathcal{F} \setminus \{i, \rho, \rho + 1\}$の点$\tau$は$\mathcal{F}$内に相棒$\tau' \ne \tau$をもち、両点の内角はともに$\pi$、合計$2\pi$（全周の比$1$）をなす。

これに対し$i$は単独で内角$\pi$（全周の比$\frac{1}{2}$）、$\rho$と$\rho + 1$は合わせて内角$\frac{2\pi}{3}$（全周の比$\frac{1}{3}$）をなす。この角度の比$1, \frac{1}{2}, \frac{1}{3}$そのものが<!--ref:valence-formula-eisenstein#sec-60-2|第{n}章 §{n}.2-->[第60章 §60.2](./ch60-valence-formula-and-eisenstein-series.md#sec-60-2)<!--/ref-->の零点公式における重みであり、その逆数$1, 2, 3$が分母になる。

次に<!--ref:modular-forms-theta#fig-59-01|静止図 {n}.1-->[静止図 59.1](#fig-59-01)<!--/ref-->に向けて境界の向きを定義する。$\mathcal{F}^\circ$を常に左手に見る**正の向き**（反時計回り）で$\partial\mathcal{F}$をたどると、左垂直辺$L_-$は上から$\rho$へ向かって下向き、底の左半弧$C_-$は$\rho \to i$、右半弧$C_+$は$i \to \rho + 1$、右垂直辺$L_+$は$\rho + 1$から上向きに進む。写像$T$は$L_-$を$L_+$の上へ下向きに写し、$S(e^{i\theta}) = e^{i(\pi - \theta)}$は$C_-$を$C_+$の上へ$\rho + 1 \to i$と写すため、向き付きの曲線として

$$
\begin{aligned}
T(L_-) &= -L_+, \\
S(C_-) &= -C_+
\end{aligned}
$$

のように境界の進行方向とは逆向きに重なる<!--mn:mn-59-2-->。

::: margin mn-59-2 | 平面の向きと境界の向き | 境界の進行方向とは逆向きに重なる
$T$と$S$自体は正則写像であり、複素平面における角度の回転向き（等角性）を保ちます。境界の矢印が逆向きになるのは、隣接領域$T(\mathcal{F})$・$S(\mathcal{F})$の内部が共有辺の反対側にあるためです。
:::

<a id="fig-59-01"></a>
::: figure fig-59-01 静止図 59.1：基本領域の辺はどこと重なるか
基本領域$\mathcal{F}$の境界を正の向き（内部を左に見る反時計回り）にたどるとき、垂直辺$L_-, L_+$（一重矢羽根）が$T$で、単位円弧$C_-, C_+$（二重矢羽根）が$S$でそれぞれ逆向きに重なる様子を見取ろう。また両端$\rho, \rho + 1$の扇形で示した内角$\frac{\pi}{3}$と、中央の点線で示した上方$i\infty$への開き方に注目しよう。
:::

---

<a id="sec-59-2"></a>
## §59.2 変換則と尖点形式

::: prereq
### 複素対数の枝とスリット平面 | <!--ref:complex-powers#def-6-4|第{n}章 §{n}.4 定義 {n}.4-->[第6章 §6.4 定義 6.4](./ch06-holomorphic-and-complex-powers.md#def-6-4)<!--/ref-->・<!--ref:complex-powers#thm-6-4|定理 {n}.4-->[定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->
半直線$L_\alpha$を除いた領域$\mathbb{C} \setminus L_\alpha$上の正則な複素対数の枝の存在。

### ローラン展開と除去可能特異点定理 | <!--ref:residues#thm-9-1|第{n}章 §{n}.1 定理 {n}.1-->[第9章 §9.1 定理 9.1](./ch09-laurent-series-and-residues.md#thm-9-1)<!--/ref-->・<!--ref:residues#thm-9-2|§{n}.2 定理 {n}.2-->[§9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
穿孔開円板上のローラン展開、および穿孔近傍での有界性による除去可能特異点の判定。

### 格子の体積・テータ級数と変換則 | <!--ref:lattice-poisson-theta#prop-58-1|第{n}章 命題 {n}.1-->[第58章 命題 58.1](./ch58-lattice-poisson-and-theta-series.md#prop-58-1)<!--/ref-->・<!--ref:lattice-poisson-theta#prop-58-2|命題 {n}.2-->[命題 58.2](./ch58-lattice-poisson-and-theta-series.md#prop-58-2)<!--/ref-->・<!--ref:lattice-poisson-theta#prop-58-3|命題 {n}.3-->[命題 58.3](./ch58-lattice-poisson-and-theta-series.md#prop-58-3)<!--/ref-->
グラム行列による体積$\operatorname{vol}(L)$、テータ級数の正則性と$u$展開、および反転公式。

### モジュラー群の生成元 | <!--ref:modular-forms-theta#def-59-1|§{n}.1 定義 {n}.1-->[§59.1 定義 59.1](#def-59-1)<!--/ref-->・<!--ref:modular-forms-theta#thm-59-1|定理 {n}.1-->[定理 59.1](#thm-59-1)<!--/ref-->
$\mathrm{SL}_2(\mathbb{Z}) = \langle S, T\rangle$およびコサイクル関係式$j(\gamma_1\gamma_2, \tau) = j(\gamma_1, \gamma_2\tau)j(\gamma_2, \tau)$。
:::

<!--ref:lattice-poisson-theta#prop-58-3|第{n}章 命題 {n}.3-->[第58章 命題 58.3](./ch58-lattice-poisson-and-theta-series.md#prop-58-3)<!--/ref-->で見た一般の自己双対格子の反転公式$\theta_L(-1/\tau) = (\tau/i)^{r/2}\theta_L(\tau)$では、奇数階数で半整数べきの枝を選ぶ必要がある。また奇格子では$B(x, x) \in \mathbb{Z}$より周期$2$はあるものの、虚軸上の点$\tau = iy$で$\theta_L(\tau)$と$\theta_L(\tau + 1)$を比べると奇数長二乗の項だけ符号が反転し、正の数の和の分だけ値が下がるため周期$1$にならない。これに対し偶自己双対格子では、後の定理 59.2 で証明する通り階数$r$が必ず$8$の倍数になり、$(-i\tau)^{r/2} = \tau^{r/2}$の整数重さと周期$1$をもって$\mathrm{SL}_2(\mathbb{Z})$全体の変換則に収まる。

この整数重さ$k \in \mathbb{Z}$の$\mathrm{SL}_2(\mathbb{Z})$変換則に、$\mathbb{H}$上および無限遠点での正則性を合わせて枠組みを整えれば、<!--ref:valence-formula-eisenstein#sec-60-2|第{n}章 §{n}.2-->[第60章 §60.2](./ch60-valence-formula-and-eisenstein-series.md#sec-60-2)<!--/ref-->の零点計数と有限次元性がそのまま適用できる。なお本書では$f(\gamma\tau) = (c\tau + d)^k f(\tau)$における変換則の指数そのものを重さと呼ぶ<!--mn:mn-59-3-->。

::: margin mn-59-3 | 文献との規約の違い | 変換則の指数そのものを重さと呼ぶ
[`[MilneMF]`](../references/bibliography.md#bib-milnemf) §4, Proposition 4.7（p. 50）では重さ$2k$のアイゼンシュタイン級数を$G_k$（重さ自体は指数$2k$であり、本書で次章以降$G_{2k}$と書くもの）と表記しており、添字は本書の半分です。
:::

まず$\mathrm{SL}_2(\mathbb{Z})$全体の変換則が$T, S$の$2$式だけで判定できることと、周期$1$関数を局所座標$u = e(\tau)$へ移す際の正則性条件を示す。

<a id="lem-59-1"></a>
> **補題 59.1（重さ$k$変換則の生成元判定と$u = e(\tau)$展開の正則性）**
> 1. **生成元による変換則の判定と奇数重さの消滅**：整数$k \in \mathbb{Z}$と関数$f\colon \mathbb{H} \to \mathbb{C}$に対して、次の$2$条件は同値である：
>    - (a) すべての$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$とすべての$\tau \in \mathbb{H}$に対して、$f(\gamma\tau) = (c\tau + d)^k f(\tau)$。
>    - (b) すべての$\tau \in \mathbb{H}$に対して、$f(\tau + 1) = f(\tau)$かつ$f(-1/\tau) = \tau^k f(\tau)$。
>
>    とくに$k$が奇数のとき、(a)を満たす関数は$f \equiv 0$に限られる。
>
> 2. **穿孔開円板$D_1^*$への変数変換と無限遠での正則性**：$\mathbb{H}$上の正則関数$f$が$f(\tau + 1) = f(\tau)$（$\forall\tau \in \mathbb{H}$）を満たすとする。写像$e\colon \mathbb{H} \to D_1^* := \{u \in \mathbb{C} : 0 < \lvert u\rvert < 1\}$（$e(\tau) = e^{2\pi i\tau}$）は全射であり、$\widetilde{f}(e(\tau)) := f(\tau)$によって$D_1^*$上の正則関数$\widetilde{f}$が定まり、一意なローラン展開
>
>    $$
>    f(\tau) = \widetilde{f}(u) = \sum_{n=-\infty}^\infty a_n u^n \qquad \bigl(u = e(\tau),\ \tau \in \mathbb{H}\bigr)
>    $$
>
>    をもつ。さらに次の$3$条件は互いに同値である：
>    - (i) すべての$n < 0$に対して$a_n = 0$（$\widetilde{f}$が$D(0, 1)$上正則に延長でき、$\widetilde{f}(0) = a_0$）。
>    - (ii) 有限極限$\lim_{\operatorname{Im}(\tau) \to +\infty} f(\tau)$が存在する（その極限値は$a_0$）。
>    - (iii) ある実数$Y_1 > 0$と定数$M > 0$が存在して、$\operatorname{Im}(\tau) \ge Y_1$なるすべての$\tau \in \mathbb{H}$で$\lvert f(\tau)\rvert \le M$。

**証明.** **(1)** (a)$\implies$(b)は$\gamma = T, S$の代入による。逆に(b)を仮定し、$G_f := \{\gamma \in \mathrm{SL}_2(\mathbb{Z}) : \forall\tau \in \mathbb{H},\ f(\gamma\tau) = j(\gamma, \tau)^k f(\tau)\}$とおく。$\gamma_1, \gamma_2 \in G_f$ならばコサイクル関係式より

$$
\begin{aligned}
f\bigl((\gamma_1\gamma_2)\tau\bigr)
&= j(\gamma_1, \gamma_2\tau)^k f(\gamma_2\tau) \\
&= j(\gamma_1, \gamma_2\tau)^k j(\gamma_2, \tau)^k f(\tau) \\
&= j(\gamma_1\gamma_2, \tau)^k f(\tau)
\end{aligned}
$$

となり$\gamma_1\gamma_2 \in G_f$である。

また$\gamma \in G_f$なら$\tau' := \gamma^{-1}\tau \in \mathbb{H}$と$j(\gamma, \tau')j(\gamma^{-1}, \tau) = 1$から$f(\tau) = j(\gamma, \tau')^k f(\tau')$、よって$f(\gamma^{-1}\tau) = j(\gamma^{-1}, \tau)^k f(\tau)$となり$\gamma^{-1} \in G_f$を得る。ゆえに$G_f$は$T, S$を含む$\mathrm{SL}_2(\mathbb{Z})$の部分群であり、<!--ref:modular-forms-theta#thm-59-1|定理 {n}.1-->[定理 59.1](#thm-59-1)<!--/ref-->(3)より$G_f = \mathrm{SL}_2(\mathbb{Z})$となる。とくに$k$が奇数なら$\gamma = -I$を(a)に代入して$f(\tau) = -f(\tau)$、すなわち$f \equiv 0$を得る。

**(2)** $\lvert e(\tau)\rvert = e^{-2\pi\operatorname{Im}(\tau)} \in (0, 1)$ゆえ$e(\mathbb{H}) \subseteq D_1^*$であり、$u_0 = r_0 e^{i\theta_0} \in D_1^*$には$\tau_0 := \frac{\theta_0}{2\pi} - i\frac{\log r_0}{2\pi} \in \mathbb{H}$が対応するため$e\colon \mathbb{H} \to D_1^*$は全射である。また$e(\tau_1) = e(\tau_2) \iff \tau_1 - \tau_2 \in \mathbb{Z}$（<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->(3)）と$f(\tau + 1) = f(\tau)$より$\widetilde{f}$は$D_1^*$上で良定義である。

任意の$u_0 = r_0 e^{i\theta_0} \in D_1^*$に対し、半直線$L_{-u_0} := \{-t u_0 : t \ge 0\}$を除く領域$\mathbb{C} \setminus L_{-u_0}$上で<!--ref:complex-powers#thm-6-4|第{n}章 定理 {n}.4-->[第6章 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->(3)の回転による局所対数$g_{u_0}(u) := \operatorname{Log}(e^{-i\theta_0} u) + i\theta_0$をとる。開円板$D(u_0, \delta)$（$\delta := \min(r_0, 1 - r_0) > 0$）上で$\tau(u) := \frac{1}{2\pi i}g_{u_0}(u)$とおけば$\tau(u) \in \mathbb{H}$かつ$e(\tau(u)) = u$ゆえ、$\widetilde{f}(u) = f(\tau(u))$は$u_0$の近傍で正則である。よって$\widetilde{f}$は$D_1^*$全体で正則となり、<!--ref:residues#thm-9-1|第{n}章 定理 {n}.1-->[第9章 定理 9.1](./ch09-laurent-series-and-residues.md#thm-9-1)<!--/ref-->により一意なローラン展開をもつ。

後半では$\lvert u\rvert = e^{-2\pi\operatorname{Im}(\tau)}$より$u \to 0 \iff \operatorname{Im}(\tau) \to +\infty$である。(i)$\implies$(ii)は延長された$\widetilde{f}$の連続性から従う。

(ii)$\implies$(iii)は$u \to 0$で有限極限$a_0$をもつことから十分小さい穿孔円板$0 < \lvert u\rvert \le e^{-2\pi Y_1}$上で極限値の絶対値$+ 1$（$\lvert a_0\rvert + 1$）以下となる。(iii)$\implies$(i)は$D^*(0, e^{-2\pi Y_1})$での有界性からリーマンの除去可能特異点定理（<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->(1)）を適用すれば従う。$\blacksquare$

たとえば$f(\tau) := e(-\tau) = u^{-1}$は$\mathbb{H}$上正則で周期$1$をもつが、$S$による変換則を満たさず$\operatorname{Im}(\tau) \to +\infty$で発散する。また変換則と$\mathbb{H}$上の正則性を満たす関数でも、無限遠点$u = 0$に極（負べきの項）を許して極の位数を制限しないと、偶数重さでは空間が無限次元になり得る。実際、次章の<!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 定理 {n}.3-->[第60章 定理 60.3](./ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->では定数項$1$・重さ$4$の$E_4$と、重さ$12$で$\mathbb{H}$上非零な$\Delta = u - 24u^2 + \cdots$を構成する。そこから商$E_4^3/\Delta$を作ると、分子$E_4^3$と分母$\Delta$がともに重さ$12$ゆえ比は重さ$0$かつ$\mathbb{H}$上正則であり、$E_4^3$の定数項$1$と$\Delta$の先頭項$u$から$E_4^3/\Delta = u^{-1} + \cdots$と尖点$u = 0$に単純極をもつので、その非負整数べき$(E_4^3/\Delta)^m$（$m \in \mathbb{Z}_{\ge 0}$）は極の位数がすべて異なり一次独立となる。格子テータ級数のように$\mathbb{H}$上の正則性と変換則に加え無限遠点での正則性まで整った関数を取り出すため、次の空間を定義する。

<a id="def-59-2"></a>
> **定義 59.2（モジュラー形式空間$M_k$と尖点形式空間$S_k$）**
> 整数$k \in \mathbb{Z}$を固定する。関数$f\colon \mathbb{H} \to \mathbb{C}$が次の$3$条件をすべて満たすとき、$f$を$\mathrm{SL}_2(\mathbb{Z})$に関する重さ$k$の**モジュラー形式**（modular form）という：
>
> 1. **上半平面上の正則性**：$f$は$\mathbb{H}$上で正則である。
> 2. **重さ$k$の変換則**：すべての$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$と$\tau \in \mathbb{H}$に対して、$f(\gamma\tau) = (c\tau + d)^k f(\tau)$。
> 3. **無限遠点における正則性**：$f(\tau) = \sum_{n=0}^\infty a_n u^n$（$u = e(\tau) = e^{2\pi i\tau}$）と展開される（補題 59.1(2)より$\lim_{\operatorname{Im}(\tau) \to +\infty} f(\tau) = a_0$が有限値で存在することと同値）。
>
> 重さ$k$のモジュラー形式全体の集合を$M_k(\mathrm{SL}_2(\mathbb{Z}))$と記し、$f(\infty) := a_0 = 0$（$f(\tau) = \sum_{n=1}^\infty a_n u^n$）を満たす$f \in M_k(\mathrm{SL}_2(\mathbb{Z}))$を重さ$k$の**尖点形式**（または**カスプ形式**、cusp form）といい、その全体を$S_k(\mathrm{SL}_2(\mathbb{Z}))$と記す。以後これらを$M_k,\ S_k$と略記する。

各条件が線形結合で保たれるため$M_k$は$\mathbb{C}$上のベクトル空間であり、定数項をとる線形写像$M_k \to \mathbb{C}$（$f \mapsto a_0 = f(\infty)$）の核として$S_k$は$M_k$内で余次元が高々$1$の部分空間をなす（有限次元性は<!--ref:valence-formula-eisenstein#sec-60-2|第{n}章 §{n}.2-->[第60章 §60.2](./ch60-valence-formula-and-eisenstein-series.md#sec-60-2)<!--/ref-->で証明する）。また$f_1 \in M_{k_1}$と$f_2 \in M_{k_2}$の積は$f_1 f_2 \in M_{k_1 + k_2}$となり、少なくとも一方が尖点形式なら$f_1 f_2 \in S_{k_1 + k_2}$である。

次に<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->の格子テータ級数がこの空間に属することを確認する。次の定理はザギエの概説[`[ZagMF]`](../references/bibliography.md#bib-zagmf) Proposition 12 に対応する結果である。ここでは<!--ref:lattice-poisson-theta#prop-58-3|第{n}章 命題 {n}.3-->[第58章 命題 58.3](./ch58-lattice-poisson-and-theta-series.md#prop-58-3)<!--/ref-->の反転公式から、標数$2$の交代形式の線形代数と$W(\tau) := (ST)\tau = -\frac{1}{\tau + 1}$の$3$回反復を用いて証明する。固定点$\rho = W(\rho)$を直接代入すると$\theta_L(\rho)$で割る議論になりがちだが、固定点では関数値が零になりうるため正当化できない<!--mn:mn-59-4-->。

::: margin mn-59-4 | 固定点での零割りの回避 | 固定点では関数値が零になりうるため正当化できない
実際、後の<!--ref:valence-formula-eisenstein#thm-60-2|第{n}章 定理 {n}.2-->[第60章 定理 60.2](./ch60-valence-formula-and-eisenstein-series.md#thm-60-2)<!--/ref-->(3)で証明する通り$\theta_{E_8}(\rho) = 0$となります。固定点で割らずに一般の$\tau \in \mathbb{H}$で$3$回反復し、すべての項が正になる点$\tau = i$を代入して$\theta_L(i) > 0$で割ります。こうすれば零で割る心配がありません。
:::

<a id="thm-59-2"></a>
> **定理 59.2（偶自己双対格子の階数$8 \mid r$とテータ級数のモジュラー性）**
> $r$次元の実内積空間$(V, B)$にある階数$r$の任意の偶自己双対格子$L$（<!--ref:lattice-poisson-theta#def-58-5|第{n}章 定義 {n}.5-->[第58章 定義 58.5](./ch58-lattice-poisson-and-theta-series.md#def-58-5)<!--/ref-->：$L^\vee = L$かつすべての$x \in L$で$B(x, x) \in 2\mathbb{Z}$）に対して、次が成り立つ：
>
> 1. **階数の$8$の倍数性**：$r$は$8$の倍数である（$8 \mid r$）。
> 2. **テータ級数のモジュラー性**：格子テータ級数$\theta_L(\tau) = \sum_{x \in L} e^{\pi i\tau B(x, x)}$は重さ$\frac{r}{2} \in 4\mathbb{N}$のモジュラー形式$\theta_L \in M_{r/2}$であり、定数項$a_0(\theta_L) = 1$（$\theta_L \not\equiv 0$）をもつ。とくに$\theta_{E_8} \in M_4$である。

**証明.** **(1)** まず$r$が偶数であることを示す。$L$の$\mathbb{Z}$-基底$v_1, \dots, v_r$をとり、グラム行列$A := \bigl(B(v_i, v_j)\bigr)_{1 \le i, j \le r}$をおく。整性と自己双対性（<!--ref:lattice-poisson-theta#prop-58-1|第{n}章 命題 {n}.1-->[第58章 命題 58.1](./ch58-lattice-poisson-and-theta-series.md#prop-58-1)<!--/ref-->(1)・<!--ref:lattice-poisson-theta#prop-58-3|命題 {n}.3-->[命題 58.3](./ch58-lattice-poisson-and-theta-series.md#prop-58-3)<!--/ref-->(1)）より$A \in M_r(\mathbb{Z})$かつ$\det A = \operatorname{vol}(L)^2 = 1$である。

商空間$\overline{L} := L/2L \cong \mathbb{F}_2^r$は素体$\mathbb{F}_2 = \mathbb{Z}/2\mathbb{Z}$上の$r$次元ベクトル空間をなす。$\overline{B}(x + 2L, y + 2L) := B(x, y) \bmod 2$は良定義な双線形形式であり、偶性$B(x, x) \in 2\mathbb{Z}$から$\overline{B}(\overline{x}, \overline{x}) = 0$（交代性）を満たす。基底$v_1 + 2L, \dots, v_r + 2L$に関する表現行列$A \bmod 2 \in M_r(\mathbb{F}_2)$の行列式は$1 \in \mathbb{F}_2^\times$ゆえ、$\overline{B}$は非退化である。

ここで「$\mathbb{F}_2$上の非退化交代双線形形式$(U, \beta)$をもつ有限次元空間の次元$d = \dim_{\mathbb{F}_2} U$は常に偶数である」ことを$d$に関する帰納法で示す。$d = 0$は偶数、$d = 1$は非零元$e_1$で$\beta(e_1, e_1) = 0$となり非退化性に反するため起こらない。$d \ge 2$で非零元$e_1 \in U$をとると非退化性から$\beta(e_1, e_2) = 1$なる$e_2 \in U$が存在し、$\beta(e_1, e_1) = 0$ゆえ$e_1, e_2$は$\mathbb{F}_2$上一次独立である。

$P := \mathbb{F}_2 e_1 \oplus \mathbb{F}_2 e_2$および直交補空間$P^\perp := \{u \in U : \beta(u, e_1) = \beta(u, e_2) = 0\}$をとる。標数$2$では$\beta(e_2, e_1) = \beta(e_1 + e_2, e_1 + e_2) - \beta(e_1, e_2) = 1$ゆえ、任意の$u \in U$に対し$u_P := \beta(u, e_2)e_1 + \beta(u, e_1)e_2 \in P$とおけば$u - u_P \in P^\perp$となり、さらに$P \cap P^\perp = \{0\}$から

$$
U = P \oplus P^\perp
$$

が成り立つ。

直交直和上の非退化性より$\beta|_{P^\perp \times P^\perp}$も非退化交代である。帰納法の仮定から$\dim_{\mathbb{F}_2} P^\perp$は偶数であるから、$d = 2 + \dim_{\mathbb{F}_2} P^\perp$も偶数となる。よって$r = 2m$（$m \in \mathbb{N}$）は偶数である。

次に$m$が$4$の倍数であることを示す。<!--ref:lattice-poisson-theta#prop-58-3|第{n}章 命題 {n}.3-->[第58章 命題 58.3](./ch58-lattice-poisson-and-theta-series.md#prop-58-3)<!--/ref-->(2)より、すべての$\tau \in \mathbb{H}$で

$$
\begin{aligned}
\theta_L(\tau + 1) &= \theta_L(\tau), \\
\theta_L\!\left(-\frac{1}{\tau}\right) &= (-i)^m \tau^m \theta_L(\tau)
\end{aligned}
$$

が成り立つ。$W(\tau) := (ST)\tau = -\frac{1}{\tau + 1}$とおき、第$2$式の$\tau$を$\tau + 1$に替えて第$1$式を用いれば$\theta_L\bigl(W(\tau)\bigr) = (-i)^m (\tau + 1)^m \theta_L(\tau)$を得る。さらに

$$
\begin{aligned}
W(\tau) + 1 &= \frac{\tau}{\tau + 1}, \\
W^2(\tau) &= -\frac{\tau + 1}{\tau}, \\
W^2(\tau) + 1 &= -\frac{1}{\tau}, \\
W^3(\tau) &= \tau
\end{aligned}
$$

となるため、$3$つの因子の積は$(\tau + 1)\bigl(W(\tau) + 1\bigr)\bigl(W^2(\tau) + 1\bigr) = -1$に等しい。変換則を$3$回適用すると、すべての$\tau \in \mathbb{H}$に対して

$$
\begin{aligned}
\theta_L(\tau)
&= \theta_L\bigl(W^3(\tau)\bigr) \\
&= (-i)^m \bigl(W^2(\tau) + 1\bigr)^m \theta_L\bigl(W^2(\tau)\bigr) \\
&= (-i)^{3m} \Bigl((\tau + 1)\bigl(W(\tau) + 1\bigr)\bigl(W^2(\tau) + 1\bigr)\Bigr)^m \theta_L(\tau) \\
&= (-i)^{3m}(-1)^m \theta_L(\tau) \\
&= (-i)^m \theta_L(\tau)
\end{aligned}
$$

が従う。ここで$\tau = i$を代入すると、実正定値性から$x \in L \setminus \{0\}$で$B(x, x) > 0$ゆえ

$$
\theta_L(i) = 1 + \sum_{x \in L \setminus \{0\}} e^{-\pi B(x, x)} \ge 1 > 0
$$

となる。正数$\theta_L(i)$で両辺を割れば$(-i)^m = 1$、すなわち$4 \mid m$（よって$8 \mid r$）が確定する。

**(2)** (1)より$m = \frac{r}{2} \in 4\mathbb{N}$かつ$(-i)^{r/2} = 1$であるから、補題 59.1(1)により全$\gamma \in \mathrm{SL}_2(\mathbb{Z})$の重さ$\frac{r}{2}$の変換則が成り立つ。また<!--ref:lattice-poisson-theta#prop-58-2|第{n}章 命題 {n}.2-->[第58章 命題 58.2](./ch58-lattice-poisson-and-theta-series.md#prop-58-2)<!--/ref-->より$\theta_L$は$\mathbb{H}$上正則で$a_0(\theta_L) = 1$をもつため$\theta_L \in M_{r/2}$であり、<!--ref:lattice-poisson-theta#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-lattice-poisson-and-theta-series.md#thm-58-4)<!--/ref-->の$E_8$（$r = 8$）では$\theta_{E_8} \in M_4$を得る。$\blacksquare$

---

<a id="sec-59-3"></a>
## §59.3 モジュラー群の固定部分群と楕円点$i, \rho$の軌道分類

::: prereq
### 基本領域と境界同値分類 | <!--ref:modular-forms-theta#def-59-1|§{n}.1 定義 {n}.1-->[§59.1 定義 59.1](#def-59-1)<!--/ref-->・<!--ref:modular-forms-theta#thm-59-1|定理 {n}.1-->[定理 59.1](#thm-59-1)<!--/ref-->
$\mathcal{F}$による$\mathbb{H}$の被覆、内点の非同値性、および境界上の同値対と自己固定変換の分類。

### モジュラー形式の定義と$\theta_{E_8} \in M_4$ | <!--ref:modular-forms-theta#def-59-2|§{n}.2 定義 {n}.2-->[§59.2 定義 59.2](#def-59-2)<!--/ref-->・<!--ref:modular-forms-theta#thm-59-2|定理 {n}.2-->[定理 59.2](#thm-59-2)<!--/ref-->
重さ$k$の変換則および偶自己双対格子の階数条件$8 \mid r$と$\theta_{E_8} \in M_4$。
:::

基本領域$\mathcal{F}$の内点$\tau \in \mathcal{F}^\circ$が$\gamma = \pm I$でしか自分自身に戻らないのに対し、境界$\partial\mathcal{F}$の滑らかな円弧上の点$i$や両端の角点$\rho, \rho + 1$では非自明な変換が点を固定し、全周$2\pi$に対する内角の比も$i$で$\frac{1}{2}$、同一軌道の両端$\rho$と$\rho + 1$を合わせて$\frac{1}{3}$になる。この固定部分群の構造を軌道ごとに分類しよう。

点$\tau \in \mathbb{H}$に対する**安定化群**（stabilizer）を$\Gamma_\tau := \{\gamma \in \mathrm{SL}_2(\mathbb{Z}) : \gamma\tau = \tau\}$、$\mathrm{PSL}_2(\mathbb{Z})$における**射影安定化群**（projective stabilizer）を

$$
\overline{\Gamma}_\tau := \bigl\{[\gamma] \in \mathrm{PSL}_2(\mathbb{Z}) : \gamma\tau = \tau\bigr\} = \Gamma_\tau / \{\pm I\}
$$

とおく（$\#\Gamma_\tau = 2\,\#\overline{\Gamma}_\tau$）。$\#\overline{\Gamma}_\tau > 1$となる点$\tau \in \mathbb{H}$を$\mathrm{SL}_2(\mathbb{Z})$の**楕円点**（elliptic point）という。任意の$g \in \mathrm{SL}_2(\mathbb{Z})$に対し$\Gamma_{g\tau} = g\Gamma_\tau g^{-1}$、$\overline{\Gamma}_{g\tau} = [g]\overline{\Gamma}_\tau [g]^{-1}$が成り立つため、位数$e_\tau := \#\overline{\Gamma}_\tau$は軌道$[\tau] := \mathrm{SL}_2(\mathbb{Z})\tau$のみに依存する。

<a id="prop-59-1"></a>
> **命題 59.1（$\mathrm{PSL}_2(\mathbb{Z})$の安定化群と楕円点軌道の分類）**
> 1. $\tau \in \mathcal{F}$における射影安定化群$\overline{\Gamma}_\tau \subset \mathrm{PSL}_2(\mathbb{Z})$と位数$e_\tau := \#\overline{\Gamma}_\tau$は次の通りである：
>    - $\tau = i$：$\overline{\Gamma}_i = \{[I], [S]\}$（$e_i = 2$、$\Gamma_i = \{\pm I, \pm S\}$）。
>    - $\tau = \rho$：$\overline{\Gamma}_\rho = \{[I], [ST], [(ST)^2]\}$（$[(ST)^2] = [T^{-1}S]$、$e_\rho = 3$）。
>    - $\tau = \rho + 1$：$\overline{\Gamma}_{\rho + 1} = \{[I], [ST^{-1}], [(ST^{-1})^2]\}$（$[(ST^{-1})^2] = [TS]$、$e_{\rho + 1} = 3$）。
>    - $\tau \in \mathcal{F} \setminus \{i, \rho, \rho + 1\}$：$\overline{\Gamma}_\tau = \{[I]\}$（$e_\tau = 1$、$\Gamma_\tau = \{\pm I\}$）。
>
> 2. 商空間$\mathrm{SL}_2(\mathbb{Z}) \backslash \mathbb{H}$において楕円点の軌道は$[i]$（$e_i = 2$）と$[\rho]$（$e_\rho = 3$）の$2$軌道のみである。それ以外の軌道$[\tau]$は、$\mathcal{F}^\circ$の$1$点、または$\partial\mathcal{F} \setminus \{i, \rho, \rho + 1\}$上の$1$組の対点で代表される。

**証明.** **(1)** $\tau \in \mathcal{F}$に対し<!--ref:modular-forms-theta#thm-59-1|定理 {n}.1-->[定理 59.1](#thm-59-1)<!--/ref-->(2)から自己固定される類$[\gamma]$を読み取ればよい。さらに$(ST)^2 = \begin{pmatrix} -1 & -1 \\ 1 & 0 \end{pmatrix} = T^{-1}S$より$[(ST)^2] = [T^{-1}S]$、$(ST^{-1})^2 = \begin{pmatrix} -1 & 1 \\ -1 & 0 \end{pmatrix} = -TS$より$[(ST^{-1})^2] = [TS]$である。

**(2)** 定理 59.1(1)より任意の軌道は$\mathcal{F}$と交わるため、共役性と(1)および$T\rho = \rho + 1$から楕円点の軌道は$[i], [\rho]$に限られ、他の軌道については定理 59.1(2)より代表元が確定する。$\blacksquare$

楕円点の存在がモジュラー形式の値にどう効くかを具体例で確かめよう。$\tau = i$は$S = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$で固定されるから、任意の$f \in M_k$に$f(Si) = i^k f(i)$を当てはめると$f(i) = i^k f(i)$となる。たとえば重さ$k = 6$では$i^6 = -1$ゆえ$f(i) = -f(i)$となり、**両辺を$f(i)$で約分することはできず、$f(i) = 0$が強制される**。同様に$\tau = \rho = e(1/3)$は$ST = \begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix}$で固定され、$\rho + 1 = -\rho^2$ゆえ$f \in M_4$では

$$
f(\rho) = (\rho + 1)^4 f(\rho) = (-\rho^2)^4 f(\rho) = \rho^2 f(\rho)
$$

となる。$\rho^2 \ne 1$であるから、任意の$f \in M_4$、とくに<!--ref:modular-forms-theta#thm-59-2|定理 {n}.2-->[定理 59.2](#thm-59-2)<!--/ref-->の$\theta_{E_8} \in M_4$は**$\theta_{E_8}(\rho) = \theta_{E_8}(\rho + 1) = 0$を必ず満たす**（だからこそ<!--ref:modular-forms-theta#sec-59-2|§{n}.2-->[§59.2](#sec-59-2)<!--/ref-->で固定点$\rho$を避けて$\theta_L(i) > 0$を使ったのである）。

こうして「変換則を満たす関数が境界の固定点でどう縛られるか」は見えたが、まだ謎が残る。$\theta_{E_8}$には強制された軌道$[\rho]$以外にも零点があるのか、また重さ$4$の非零な尖点形式が存在し得るのか。さらに、楕円点$i, \rho$で$\mathrm{PSL}_2(\mathbb{Z})$における射影安定化群の位数が$e_i = 2, e_\rho = 3$となるのに応じて、全周$2\pi$に対する$\mathcal{F}$の内角の比が$i$で$\frac{1}{2}$、両端$\rho$と$\rho + 1$を合わせて$\frac{1}{3}$になるこの現象は、次章<!--ch:valence-formula-eisenstein-->[第60章](./ch60-valence-formula-and-eisenstein-series.md)<!--/ch-->で零点の重み$\frac{1}{2}, \frac{1}{3}$として空間の次元を確定するだけでなく、のちの第XII部（<!--ch:hermitian-lattices..mass-inner-product-theta-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）で対称性の多いエルミート格子を自己同型群の位数の逆数で重み付けする発想にも直結していく。

---

<a id="sec-59-4"></a>
## §59.4 演習問題

---

<a id="col-59-01"></a>
::: info 章末余白コラム：基本領域の境界
#### 1. 境界が作った分数$\frac{1}{2}, \frac{1}{3}$と重さ$8$の狭さ

<!--ref:valence-formula-eisenstein#thm-60-1|第{n}章 定理 {n}.1-->[第60章 定理 60.1](./ch60-valence-formula-and-eisenstein-series.md#thm-60-1)<!--/ref--> の零点公式で目を引くのは、楕円点$i$と$\rho$の前に付く$\frac{1}{2}$と$\frac{1}{3}$である。$\mathcal{F}$の境界では、垂直辺どうしも開半弧どうしも対になる$2$点が貼り合わさって内角$2\pi$（全周との比$1$）を分け合うのに対し、滑らかな円弧上の点$i$は単独で内角$\pi$（比$\frac{1}{2}$）、両端の角点$\rho$と$\rho + 1$は合わせて内角$\frac{2\pi}{3}$（比$\frac{1}{3}$）をなし、$\mathrm{PSL}_2(\mathbb{Z})$での射影安定化群の位数$e_i = 2, e_\rho = 3$の逆数がそのまま現れる。

この幾何学は重さ$k$の空間の次元を厳しく縛る。重さ$k = 8$では零点総量が$\frac{8}{12} = \frac{2}{3}$であり、非零形式は$\rho$に$2$位以上の零点を強制されて$\frac{1}{3} \cdot 2 = \frac{2}{3}$だけで総量を使い切るため、尖点形式は零に限られ（$S_8 = \{0\}$、よって$\dim_{\mathbb{C}} M_8 \le 1$）、かつ$\theta_{E_8}^2 \in M_8$が定数項$1$をもつ非零元であることからちょうど$\dim_{\mathbb{C}} M_8 = 1$となる（<!--ex:valence-formula-eisenstein#exr-60-1|第{n}章 問題 {n}.1-->[第60章 問題 60.1](../exercises/ex60.md#exr-60-1)<!--/ex-->・<!--ex:valence-formula-eisenstein#exr-60-2|問題 {n}.2-->[問題 60.2](../exercises/ex60.md#exr-60-2)<!--/ex-->）。

その結果、<!--ex:valence-formula-eisenstein#exr-60-3|第{n}章 問題 {n}.3-->[第60章 問題 60.3](../exercises/ex60.md#exr-60-3)<!--/ex-->で扱う$16$次元の偶自己双対格子$E_8 \oplus E_8$と$D_{16}^+$（**エルンスト・ヴィット** Ernst Witt が1941年に構成した格子対；[`[NRR23]`](../references/bibliography.md#bib-nrr23) pp. 57–58 では$E_{16}$と書かれている）は格子として等長ではないのに、テータ級数$\theta_{E_8 \oplus E_8} = \theta_{D_{16}^+}$が一致し、すべての半径の球面上の格子点個数が等しくなる。

#### 2. ヴィットの格子から平坦トーラスのスペクトルへ

1964年、**ジョン・ミルナー**（John Milnor）はわずか$1$ページの論文[`[Mil64]`](../references/bibliography.md#bib-mil64)（p. 542）において、ヴィットが構成した$16$次元格子$L_1 = E_8 \oplus E_8$と$L_2 = D_{16}^+$を$16$次元平坦トーラス$\mathbb{R}^{16}/L_1$と$\mathbb{R}^{16}/L_2$へ結びつけ、ラプラス作用素の固有値スペクトルが等しくても等長でないリーマン多様体の最初の例を与えた（現代では「太鼓の形を耳で聞き分けられるか」という問いに例えて語られることもある）。

一般に$\mathbb{R}^r$のフルランク格子$L$（標準内積$B(x, y) = \sum_{j=1}^r x_j y_j$）と双対格子$L^\vee$をとる。$w = (w_1, \dots, w_r) \in L^\vee$に対し平面波

$$
\phi_w(x) := e\bigl(B(w, x)\bigr) = \exp\!\left(2\pi i \sum_{j=1}^r w_j x_j\right) \qquad (x \in \mathbb{R}^r)
$$

は任意の$\ell \in L$で$\phi_w(x + \ell) = \phi_w(x)$を満たし、平坦トーラス$\mathbb{R}^r / L$上の滑らかな周期関数を定める。各座標の$2$階偏微分が$\frac{\partial^2 \phi_w}{\partial x_j^2} = -4\pi^2 w_j^2 \phi_w$となるから、ラプラス作用素$-\Delta := -\sum_{j=1}^r \frac{\partial^2}{\partial x_j^2}$を施すと

$$
(-\Delta \phi_w)(x) = 4\pi^2 \lVert w\rVert^2 \, \phi_w(x)
$$

を得る。

ここで確かめたのは各$w \in L^\vee$に対する平面波$\phi_w$が固有値$4\pi^2 \lVert w\rVert^2$の固有関数になることである。これらが$L^2(\mathbb{R}^r / L)$の完全直交系をなし、全スペクトルが尽くされて各固有値$\lambda$の重複度が$\#\{w \in L^\vee : \lVert w\rVert^2 = \lambda/(4\pi^2)\}$となることは**エリック・ニルソン**（Erik Nilsson）・**ジュリー・ロウレット**（Julie Rowlett）・**フェリックス・リュデル**（Felix Rydell）[`[NRR23]`](../references/bibliography.md#bib-nrr23) Theorem 2.8 に、平坦トーラスのリーマン多様体としての等長性と格子の等長性が同値であることは同[`[NRR23]`](../references/bibliography.md#bib-nrr23) Theorem 2.5 に委ねる。<!--ex:valence-formula-eisenstein#exr-60-3|第{n}章 問題 {n}.3-->[第60章 問題 60.3](../exercises/ex60.md#exr-60-3)<!--/ex-->で証明する通り$L_1, L_2$は非等長かつ殻の個数がすべて一致し、どちらも自己双対（$L_1^\vee = L_1,\ L_2^\vee = L_2$）ゆえ双対格子の殻の個数も一致するため、ミルナーの例が成立する。
:::
