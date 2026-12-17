# 第<!--chnum:modular-forms-theta-->47<!--/chnum-->章 モジュラー群の基本領域——零点を数えてモジュラー形式の次元を測る

<!--ch:lattice-poisson-theta-->[第46章](./ch46-lattice-poisson-and-theta-series.md)<!--/ch-->では、$8$次元の偶自己双対格子$E_8$において長さの二乗が$2$の最短ベクトルが$240$本であることを数えた（<!--ex:lattice-poisson-theta#exr-46-2|第{n}章 問題 {n}.2-->[第46章 問題 46.2](../exercises/ex46.md#exr-46-2)<!--/ex-->では、長さの二乗が$4$のベクトルが$2160$本であることも求めた）。では、すべての$n \in \mathbb{N}$について$B(x, x) = 2n$を満たす$E_8$の格子点個数を決定するにはどうすればよいだろうか。

別の見方から問いを立てよう。テータ級数$\theta_{E_8}(\tau) = 1 + 240u + 2160u^2 + \cdots$（$u = e(\tau) = e^{2\pi i\tau}$）には無限個のフーリエ係数が並んでいるのに、先頭の定数項$1$だけで残りの全係数が一意に決まってしまうのはなぜだろうか。

手がかりは<!--ref:lattice-poisson-theta#thm-46-4|第{n}章 定理 {n}.4-->[第46章 定理 46.4](./ch46-lattice-poisson-and-theta-series.md#thm-46-4)<!--/ref-->の$2$つの変換則$\theta_{E_8}(\tau + 1) = \theta_{E_8}(\tau)$および$\theta_{E_8}(-1/\tau) = \tau^4\theta_{E_8}(\tau)$にある。変換$\tau \mapsto \tau + 1$と$\tau \mapsto -1/\tau$自体は群$\mathrm{PSL}_2(\mathbb{Z})$を、対応する標準行列は$\mathrm{SL}_2(\mathbb{Z})$を生成し、上半平面$\mathbb{H}$は閉基本領域$\mathcal{F}$の像で敷き詰められる。重さ$k \ge 0$のモジュラー形式が無限遠点で持てる零点の位数に上限があると分かれば、先頭の指定個数の係数が一致する$2$つの形式の差は恒等的に$0$となり、とくに$k = 4$では定数項$1$個だけで関数が決まって続く<!--ch:lattice-theta-poincare-->[第48章](./ch48-lattice-theta-and-poincare-series.md)<!--/ch-->での係数決定へつながる。

---

<a id="sec-47-1"></a>
## §47.1 モジュラー群と基本領域

::: prereq
### 正則関数とオイラーの公式 | <!--ref:complex-powers#def-6-2|第{n}章 §{n}.1 定義 {n}.2-->[第6章 §6.1 定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->・<!--ref:complex-powers#prop-6-2|§{n}.3 命題 {n}.2-->[§6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
開集合上の複素微分可能性（正則性）と$e^{i\theta} = \cos\theta + i\sin\theta$。

### $E_8$格子のテータ変換則 | <!--ref:lattice-poisson-theta#thm-46-4|第{n}章 定理 {n}.4-->[第46章 定理 46.4](./ch46-lattice-poisson-and-theta-series.md#thm-46-4)<!--/ref-->
上半平面$\mathbb{H}$上の$\theta_{E_8}(\tau + 1) = \theta_{E_8}(\tau)$および$\theta_{E_8}(-1/\tau) = \tau^4\theta_{E_8}(\tau)$。
:::

<!--ref:lattice-poisson-theta#thm-46-4|第{n}章 定理 {n}.4-->[第46章 定理 46.4](./ch46-lattice-poisson-and-theta-series.md#thm-46-4)<!--/ref-->に現れた$2$つの変換$\tau \mapsto \tau + 1$と$\tau \mapsto -1/\tau$を合成し続けると、複素上半平面$\mathbb{H} := \{\tau \in \mathbb{C} : \operatorname{Im}(\tau) > 0\}$上の離散的な一次分数変換の群が得られる（たとえば$\tau \mapsto 2\tau$のような一般の自己同型は含まれない）。この変換族を行列で表す群が、単位行列を$I$と記す$2$次特殊線形群

$$
\mathrm{SL}_2(\mathbb{Z}) := \left\{\begin{pmatrix} a & b \\ c & d \end{pmatrix} : a, b, c, d \in \mathbb{Z},\ ad - bc = 1\right\}
$$

である。

まず任意の$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$と$\tau = x + iy \in \mathbb{H}$（$x \in \mathbb{R},\ y > 0$）に対し、分母$c\tau + d = (cx + d) + icy$は$c = 0$なら$ad = 1$より$d = \pm 1 \ne 0$、$c \ne 0$なら虚部$cy \ne 0$ゆえ常に$0$でない。さらに$(a\tau + b)\overline{(c\tau + d)}$の虚部は$(ad - bc)y = y > 0$に等しいから、商$\frac{a\tau + b}{c\tau + d}$は$\operatorname{Im}\!\left(\frac{a\tau + b}{c\tau + d}\right) = \frac{y}{\lvert c\tau + d\rvert^2} > 0$を満たし、再び$\mathbb{H}$に入る。

<a id="def-47-1"></a>
> **定義 47.1（モジュラー群の作用・生成元$T, S$と基本領域$\mathcal{F}$）**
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

次の定理は**ジェームズ・ミルン**（J. S. Milne）の講義録[`[MilneMF]`](../references/bibliography.md#bib-milnemf) Theorem 2.12 に対応する基本領域の定理であり、ここで証明を与える。鍵は、単位行列の下段を含む有限非空集合へ絞ってから<!--mn:mn-47-2-->最小元を選ぶことにある。

::: margin mn-47-2 | 最小元の存在保証 | 単位行列の下段を含む有限非空集合へ絞ってから
$S, T$が生成する部分群は無限群なので、すべての元にわたる$\operatorname{Im}(g\tau)$の上限が実際に達成されるかはその場では分かりません。下段$(c, d)$で$\lvert c\tau + d\rvert \le 1$なる有限集合へ絞れば、単位行列の下段$(0, 1)$が必ず属するため空でなく、最小元が確実に存在します。
:::

<a id="thm-47-1"></a>
> **定理 47.1（$\mathrm{SL}_2(\mathbb{Z})$の基本領域・境界同値関係と$S, T$による生成）**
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

これに対し$i$は単独で内角$\pi$（全周の比$\frac{1}{2}$）、$\rho$と$\rho + 1$は合わせて内角$\frac{2\pi}{3}$（全周の比$\frac{1}{3}$）をなす。この角度の比$1, \frac{1}{2}, \frac{1}{3}$そのものが<!--ref:modular-forms-theta#sec-47-4|§{n}.4-->[§47.4](#sec-47-4)<!--/ref-->の零点公式における重みであり、その逆数$1, 2, 3$が分母になる。

次に<!--ref:modular-forms-theta#fig-47-01|静止図 47.1-->[静止図 47.1](#fig-47-01)<!--/ref-->に向けて境界の向きを定義する。$\mathcal{F}^\circ$を常に左手に見る**正の向き**（反時計回り）で$\partial\mathcal{F}$をたどると、左垂直辺$L_-$は上から$\rho$へ向かって下向き、底の左半弧$C_-$は$\rho \to i$、右半弧$C_+$は$i \to \rho + 1$、右垂直辺$L_+$は$\rho + 1$から上向きに進む。写像$T$は$L_-$を$L_+$の上へ下向きに写し、$S(e^{i\theta}) = e^{i(\pi - \theta)}$は$C_-$を$C_+$の上へ$\rho + 1 \to i$と写すため、向き付きの曲線として

$$
\begin{aligned}
T(L_-) &= -L_+, \\
S(C_-) &= -C_+
\end{aligned}
$$

のように境界の進行方向とは逆向きに重なる<!--mn:mn-47-1-->。

::: margin mn-47-1 | 平面の向きと境界の向き | 境界の進行方向とは逆向きに重なる
$T$と$S$自体は正則写像であり、複素平面における角度の回転向き（等角性）を保ちます。境界の矢印が逆向きになるのは、隣接領域$T(\mathcal{F})$・$S(\mathcal{F})$の内部が共有辺の反対側にあるためです。
:::

<a id="fig-47-01"></a>
::: figure fig-47-01 静止図 47.1：基本領域の辺はどこと重なるか
基本領域$\mathcal{F}$の境界を正の向き（内部を左に見る反時計回り）にたどるとき、垂直辺$L_-, L_+$（一重矢羽根）が$T$で、単位円弧$C_-, C_+$（二重矢羽根）が$S$でそれぞれ逆向きに重なる様子を見取ろう。また両端$\rho, \rho + 1$の扇形で示した内角$\frac{\pi}{3}$と、中央の点線で示した上方$i\infty$への開き方に注目しよう。
:::

---

<a id="sec-47-2"></a>
## §47.2 変換則と尖点形式

::: prereq
### 複素対数の枝とスリット平面 | <!--ref:complex-powers#def-6-4|第{n}章 §{n}.4 定義 {n}.4-->[第6章 §6.4 定義 6.4](./ch06-holomorphic-and-complex-powers.md#def-6-4)<!--/ref-->・<!--ref:complex-powers#thm-6-4|定理 {n}.4-->[定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->
半直線$L_\alpha$を除いた領域$\mathbb{C} \setminus L_\alpha$上の正則な複素対数の枝の存在。

### ローラン展開と除去可能特異点定理 | <!--ref:residues#thm-9-1|第{n}章 §{n}.1 定理 {n}.1-->[第9章 §9.1 定理 9.1](./ch09-laurent-series-and-residues.md#thm-9-1)<!--/ref-->・<!--ref:residues#thm-9-2|§{n}.2 定理 {n}.2-->[§9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
穿孔開円板上のローラン展開、および穿孔近傍での有界性による除去可能特異点の判定。

### 格子の体積・テータ級数と変換則 | <!--ref:lattice-poisson-theta#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-lattice-poisson-and-theta-series.md#prop-46-1)<!--/ref-->・<!--ref:lattice-poisson-theta#prop-46-2|命題 {n}.2-->[命題 46.2](./ch46-lattice-poisson-and-theta-series.md#prop-46-2)<!--/ref-->・<!--ref:lattice-poisson-theta#prop-46-3|命題 {n}.3-->[命題 46.3](./ch46-lattice-poisson-and-theta-series.md#prop-46-3)<!--/ref-->
グラム行列による体積$\operatorname{vol}(L)$、テータ級数の正則性と$u$展開、および反転公式。

### モジュラー群の生成元 | <!--ref:modular-forms-theta#def-47-1|§{n}.1 定義 {n}.1-->[§47.1 定義 47.1](#def-47-1)<!--/ref-->・<!--ref:modular-forms-theta#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref-->
$\mathrm{SL}_2(\mathbb{Z}) = \langle S, T\rangle$およびコサイクル関係式$j(\gamma_1\gamma_2, \tau) = j(\gamma_1, \gamma_2\tau)j(\gamma_2, \tau)$。
:::

<!--ref:lattice-poisson-theta#prop-46-3|第{n}章 命題 {n}.3-->[第46章 命題 46.3](./ch46-lattice-poisson-and-theta-series.md#prop-46-3)<!--/ref-->で見た一般の自己双対格子の反転公式$\theta_L(-1/\tau) = (\tau/i)^{r/2}\theta_L(\tau)$では、奇数階数で半整数べきの枝を選ぶ必要がある。また奇格子では$B(x, x) \in \mathbb{Z}$より周期$2$はあるものの、虚軸上の点$\tau = iy$で$\theta_L(\tau)$と$\theta_L(\tau + 1)$を比べると奇数長二乗の項だけ符号が反転し、正の数の和の分だけ値が下がるため周期$1$にならない。これに対し偶自己双対格子では、後の定理 47.2 で証明する通り階数$r$が必ず$8$の倍数になり、$(-i\tau)^{r/2} = \tau^{r/2}$の整数重さと周期$1$をもって$\mathrm{SL}_2(\mathbb{Z})$全体の変換則に収まる。

この整数重さ$k \in \mathbb{Z}$と$\mathrm{SL}_2(\mathbb{Z})$全体の変換則の枠組みを整えれば、<!--ref:modular-forms-theta#sec-47-4|§{n}.4-->[§47.4](#sec-47-4)<!--/ref-->の零点計数と有限次元性がそのまま適用できる。なお本書では$f(\gamma\tau) = (c\tau + d)^k f(\tau)$における変換則の指数そのものを重さと呼ぶ<!--mn:mn-47-3-->。

::: margin mn-47-3 | 文献との規約の違い | 変換則の指数そのものを重さと呼ぶ
[`[MilneMF]`](../references/bibliography.md#bib-milnemf) §4, Proposition 4.7（p. 50）では重さ$2k$のアイゼンシュタイン級数を$G_k$（重さ自体は指数$2k$であり、本書で次章以降$G_{2k}$と書くもの）と表記しており、添字は本書の半分です。
:::

まず$\mathrm{SL}_2(\mathbb{Z})$全体の変換則が$T, S$の$2$式だけで判定できることと、周期$1$関数を局所座標$u = e(\tau)$へ移す際の正則性条件を示す。

<a id="lem-47-1"></a>
> **補題 47.1（重さ$k$変換則の生成元判定と$u = e(\tau)$展開の正則性）**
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

また$\gamma \in G_f$なら$\tau' := \gamma^{-1}\tau \in \mathbb{H}$と$j(\gamma, \tau')j(\gamma^{-1}, \tau) = 1$から$f(\tau) = j(\gamma, \tau')^k f(\tau')$、よって$f(\gamma^{-1}\tau) = j(\gamma^{-1}, \tau)^k f(\tau)$となり$\gamma^{-1} \in G_f$を得る。ゆえに$G_f$は$T, S$を含む$\mathrm{SL}_2(\mathbb{Z})$の部分群であり、<!--ref:modular-forms-theta#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref-->(3)より$G_f = \mathrm{SL}_2(\mathbb{Z})$となる。とくに$k$が奇数なら$\gamma = -I$を(a)に代入して$f(\tau) = -f(\tau)$、すなわち$f \equiv 0$を得る。

**(2)** $\lvert e(\tau)\rvert = e^{-2\pi\operatorname{Im}(\tau)} \in (0, 1)$ゆえ$e(\mathbb{H}) \subseteq D_1^*$であり、$u_0 = r_0 e^{i\theta_0} \in D_1^*$には$\tau_0 := \frac{\theta_0}{2\pi} - i\frac{\log r_0}{2\pi} \in \mathbb{H}$が対応するため$e\colon \mathbb{H} \to D_1^*$は全射である。また$e(\tau_1) = e(\tau_2) \iff \tau_1 - \tau_2 \in \mathbb{Z}$（<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->(3)）と$f(\tau + 1) = f(\tau)$より$\widetilde{f}$は$D_1^*$上で良定義である。

任意の$u_0 = r_0 e^{i\theta_0} \in D_1^*$に対し、半直線$L_{-u_0} := \{-t u_0 : t \ge 0\}$を除く領域$\mathbb{C} \setminus L_{-u_0}$上で<!--ref:complex-powers#thm-6-4|第{n}章 定理 {n}.4-->[第6章 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->(3)の回転による局所対数$g_{u_0}(u) := \operatorname{Log}(e^{-i\theta_0} u) + i\theta_0$をとる。開円板$D(u_0, \delta)$（$\delta := \min(r_0, 1 - r_0) > 0$）上で$\tau(u) := \frac{1}{2\pi i}g_{u_0}(u)$とおけば$\tau(u) \in \mathbb{H}$かつ$e(\tau(u)) = u$ゆえ、$\widetilde{f}(u) = f(\tau(u))$は$u_0$の近傍で正則である。よって$\widetilde{f}$は$D_1^*$全体で正則となり、<!--ref:residues#thm-9-1|第{n}章 定理 {n}.1-->[第9章 定理 9.1](./ch09-laurent-series-and-residues.md#thm-9-1)<!--/ref-->により一意なローラン展開をもつ。

後半では$\lvert u\rvert = e^{-2\pi\operatorname{Im}(\tau)}$より$u \to 0 \iff \operatorname{Im}(\tau) \to +\infty$である。(i)$\implies$(ii)は延長された$\widetilde{f}$の連続性から従う。

(ii)$\implies$(iii)は$u \to 0$で有限極限$a_0$をもつことから十分小さい穿孔円板$0 < \lvert u\rvert \le e^{-2\pi Y_1}$上で極限値の絶対値$+ 1$（$\lvert a_0\rvert + 1$）以下となる。(iii)$\implies$(i)は$D^*(0, e^{-2\pi Y_1})$での有界性からリーマンの除去可能特異点定理（<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->(1)）を適用すれば従う。$\blacksquare$

たとえば$f(\tau) := e(-\tau) = u^{-1}$は$\mathbb{H}$上正則で周期$1$をもつが、$S$による変換則を満たさず$\operatorname{Im}(\tau) \to +\infty$で発散する。格子テータ級数のように正則性と変換則に加え無限遠点での振る舞いまで整った関数を取り出すため、次の空間を定義する。

<a id="def-47-2"></a>
> **定義 47.2（モジュラー形式空間$M_k$と尖点形式空間$S_k$）**
> 整数$k \in \mathbb{Z}$を固定する。関数$f\colon \mathbb{H} \to \mathbb{C}$が次の$3$条件をすべて満たすとき、$f$を$\mathrm{SL}_2(\mathbb{Z})$に関する重さ$k$の**モジュラー形式**（modular form）という：
>
> 1. **上半平面上の正則性**：$f$は$\mathbb{H}$上で正則である。
> 2. **重さ$k$の変換則**：すべての$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$と$\tau \in \mathbb{H}$に対して、$f(\gamma\tau) = (c\tau + d)^k f(\tau)$。
> 3. **無限遠点における正則性**：$f(\tau) = \sum_{n=0}^\infty a_n u^n$（$u = e(\tau) = e^{2\pi i\tau}$）と展開される（補題 47.1(2)より$\lim_{\operatorname{Im}(\tau) \to +\infty} f(\tau) = a_0$が有限値で存在することと同値）。
>
> 重さ$k$のモジュラー形式全体の集合を$M_k(\mathrm{SL}_2(\mathbb{Z}))$と記し、$f(\infty) := a_0 = 0$（$f(\tau) = \sum_{n=1}^\infty a_n u^n$）を満たす$f \in M_k(\mathrm{SL}_2(\mathbb{Z}))$を重さ$k$の**尖点形式**（または**カスプ形式**、cusp form）といい、その全体を$S_k(\mathrm{SL}_2(\mathbb{Z}))$と記す。以後これらを$M_k,\ S_k$と略記する。

各条件が線形結合で保たれるため$M_k$は$\mathbb{C}$上のベクトル空間であり、定数項をとる線形写像$M_k \to \mathbb{C}$（$f \mapsto a_0 = f(\infty)$）の核として$S_k$は$M_k$内で余次元が高々$1$の部分空間をなす（有限次元性は<!--ref:modular-forms-theta#sec-47-4|§{n}.4-->[§47.4](#sec-47-4)<!--/ref-->で証明する）。また$f_1 \in M_{k_1}$と$f_2 \in M_{k_2}$の積は$f_1 f_2 \in M_{k_1 + k_2}$となり、少なくとも一方が尖点形式なら$f_1 f_2 \in S_{k_1 + k_2}$である。

次に<!--ch:lattice-poisson-theta-->[第46章](./ch46-lattice-poisson-and-theta-series.md)<!--/ch-->の格子テータ級数がこの空間に属することを確認する。次の定理は**ドン・ザギエ**（Don Zagier）の概説[`[ZagMF]`](../references/bibliography.md#bib-zagmf) Proposition 12 に対応する結果である。ここでは<!--ref:lattice-poisson-theta#prop-46-3|第{n}章 命題 {n}.3-->[第46章 命題 46.3](./ch46-lattice-poisson-and-theta-series.md#prop-46-3)<!--/ref-->の反転公式から、標数$2$の交代形式の線形代数と$W(\tau) := (ST)\tau = -\frac{1}{\tau + 1}$の$3$回反復を用いて証明する。固定点$\rho = W(\rho)$を直接代入すると$\theta_L(\rho)$で割る議論になりがちだが、固定点では関数値が零になりうるため正当化できない<!--mn:mn-47-4-->。

::: margin mn-47-4 | 固定点での零割りの回避 | 固定点では関数値が零になりうるため正当化できない
実際、後の定理 47.4(3)で証明する通り$\theta_{E_8}(\rho) = 0$となります。固定点で割らずに一般の$\tau \in \mathbb{H}$で$3$回反復し、すべての項が正になる点$\tau = i$を代入して$\theta_L(i) > 0$で割ります。こうすれば零で割る心配がありません。
:::

<a id="thm-47-2"></a>
> **定理 47.2（偶自己双対格子の階数$8 \mid r$とテータ級数のモジュラー性）**
> $r$次元の実内積空間$(V, B)$にある階数$r$の任意の偶自己双対格子$L$（<!--ref:lattice-poisson-theta#def-46-5|第{n}章 定義 {n}.5-->[第46章 定義 46.5](./ch46-lattice-poisson-and-theta-series.md#def-46-5)<!--/ref-->：$L^\vee = L$かつすべての$x \in L$で$B(x, x) \in 2\mathbb{Z}$）に対して、次が成り立つ：
>
> 1. **階数の$8$の倍数性**：$r$は$8$の倍数である（$8 \mid r$）。
> 2. **テータ級数のモジュラー性**：格子テータ級数$\theta_L(\tau) = \sum_{x \in L} e^{\pi i\tau B(x, x)}$は重さ$\frac{r}{2} \in 4\mathbb{N}$のモジュラー形式$\theta_L \in M_{r/2}$であり、定数項$a_0(\theta_L) = 1$（$\theta_L \not\equiv 0$）をもつ。とくに$\theta_{E_8} \in M_4$である。

**証明.** **(1)** まず$r$が偶数であることを示す。$L$の$\mathbb{Z}$-基底$v_1, \dots, v_r$をとり、グラム行列$A := \bigl(B(v_i, v_j)\bigr)_{1 \le i, j \le r}$をおく。整性と自己双対性（<!--ref:lattice-poisson-theta#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-lattice-poisson-and-theta-series.md#prop-46-1)<!--/ref-->(1)・<!--ref:lattice-poisson-theta#prop-46-3|命題 {n}.3-->[命題 46.3](./ch46-lattice-poisson-and-theta-series.md#prop-46-3)<!--/ref-->(1)）より$A \in M_r(\mathbb{Z})$かつ$\det A = \operatorname{vol}(L)^2 = 1$である。

商空間$\overline{L} := L/2L \cong \mathbb{F}_2^r$は素体$\mathbb{F}_2 = \mathbb{Z}/2\mathbb{Z}$上の$r$次元ベクトル空間をなす。$\overline{B}(x + 2L, y + 2L) := B(x, y) \bmod 2$は良定義な双線形形式であり、偶性$B(x, x) \in 2\mathbb{Z}$から$\overline{B}(\overline{x}, \overline{x}) = 0$（交代性）を満たす。基底$v_1 + 2L, \dots, v_r + 2L$に関する表現行列$A \bmod 2 \in M_r(\mathbb{F}_2)$の行列式は$1 \in \mathbb{F}_2^\times$ゆえ、$\overline{B}$は非退化である。

ここで「$\mathbb{F}_2$上の非退化交代双線形形式$(U, \beta)$をもつ有限次元空間の次元$d = \dim_{\mathbb{F}_2} U$は常に偶数である」ことを$d$に関する帰納法で示す。$d = 0$は偶数、$d = 1$は非零元$e_1$で$\beta(e_1, e_1) = 0$となり非退化性に反するため起こらない。$d \ge 2$で非零元$e_1 \in U$をとると非退化性から$\beta(e_1, e_2) = 1$なる$e_2 \in U$が存在し、$\beta(e_1, e_1) = 0$ゆえ$e_1, e_2$は$\mathbb{F}_2$上一次独立である。

$P := \mathbb{F}_2 e_1 \oplus \mathbb{F}_2 e_2$および直交補空間$P^\perp := \{u \in U : \beta(u, e_1) = \beta(u, e_2) = 0\}$をとる。標数$2$では$\beta(e_2, e_1) = \beta(e_1 + e_2, e_1 + e_2) - \beta(e_1, e_2) = 1$ゆえ、任意の$u \in U$に対し$u_P := \beta(u, e_2)e_1 + \beta(u, e_1)e_2 \in P$とおけば$u - u_P \in P^\perp$となり、さらに$P \cap P^\perp = \{0\}$から

$$
U = P \oplus P^\perp
$$

が成り立つ。

直交直和上の非退化性より$\beta|_{P^\perp \times P^\perp}$も非退化交代である。帰納法の仮定から$\dim_{\mathbb{F}_2} P^\perp$は偶数であるから、$d = 2 + \dim_{\mathbb{F}_2} P^\perp$も偶数となる。よって$r = 2m$（$m \in \mathbb{N}$）は偶数である。

次に$m$が$4$の倍数であることを示す。<!--ref:lattice-poisson-theta#prop-46-3|第{n}章 命題 {n}.3-->[第46章 命題 46.3](./ch46-lattice-poisson-and-theta-series.md#prop-46-3)<!--/ref-->(2)より、すべての$\tau \in \mathbb{H}$で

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

**(2)** (1)より$m = \frac{r}{2} \in 4\mathbb{N}$かつ$(-i)^{r/2} = 1$であるから、補題 47.1(1)により全$\gamma \in \mathrm{SL}_2(\mathbb{Z})$の重さ$\frac{r}{2}$の変換則が成り立つ。また<!--ref:lattice-poisson-theta#prop-46-2|第{n}章 命題 {n}.2-->[第46章 命題 46.2](./ch46-lattice-poisson-and-theta-series.md#prop-46-2)<!--/ref-->より$\theta_L$は$\mathbb{H}$上正則で$a_0(\theta_L) = 1$をもつため$\theta_L \in M_{r/2}$であり、<!--ref:lattice-poisson-theta#thm-46-4|第{n}章 定理 {n}.4-->[第46章 定理 46.4](./ch46-lattice-poisson-and-theta-series.md#thm-46-4)<!--/ref-->の$E_8$（$r = 8$）では$\theta_{E_8} \in M_4$を得る。$\blacksquare$

---

<a id="sec-47-3"></a>
## §47.3 軌道と零点の位数

::: prereq
### 複素線積分とML評価 | <!--ref:cauchy-integral#def-7-1|第{n}章 §{n}.1 定義 {n}.1-->[第7章 §7.1 定義 7.1](./ch07-cauchy-integral-and-analyticity.md#def-7-1)<!--/ref-->・<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->
区分的$C^1$級曲線に沿う複素線積分、逆向き曲線の符号反転、および弧長によるML評価。

### 零点の位数と対数微分の留数 | <!--ref:argument-products#def-10-1|第{n}章 §{n}.1 定義 {n}.1-->[第10章 §10.1 定義 10.1](./ch10-argument-principle-and-rouche.md#def-10-1)<!--/ref-->・<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
恒等的に零でない正則関数の局所因数分解、コンパクト集合上の零点の有限性、および$\operatorname{Res}_{z = a}(f'/f) = \operatorname{ord}_a(f)$。

### 基本領域と境界同値分類 | <!--ref:modular-forms-theta#thm-47-1|§{n}.1 定理 {n}.1-->[§47.1 定理 47.1](#thm-47-1)<!--/ref-->
$\mathcal{F}$による$\mathbb{H}$の被覆、内点の非同値性、および境界上の同値対と自己固定変換の分類。

### モジュラー形式と$u$展開 | <!--ref:modular-forms-theta#lem-47-1|§{n}.2 補題 {n}.1-->[§47.2 補題 47.1](#lem-47-1)<!--/ref-->・<!--ref:modular-forms-theta#def-47-2|定義 {n}.2-->[定義 47.2](#def-47-2)<!--/ref-->
重さ$k$の変換則と穿孔開円板上の正則展開$\widetilde{f}(u) = \sum_{n=0}^\infty a_n u^n$（$u = e(\tau)$）。
:::

基本領域$\mathcal{F}$の境界に沿う周回積分で零点を数えるには、$\mathbb{H}$内の軌道と安定化群を確定し、$\mathbb{H}$内の零点位数の軌道不変性と無限遠点での位数を区別して零点の有限性を押さえたうえで、境界上の点を小円板でくりぬく準備を整える必要がある。

点$\tau \in \mathbb{H}$に対する**安定化群**（stabilizer）を$\Gamma_\tau := \{\gamma \in \mathrm{SL}_2(\mathbb{Z}) : \gamma\tau = \tau\}$、$\mathrm{PSL}_2(\mathbb{Z})$における**射影安定化群**（projective stabilizer）を

$$
\overline{\Gamma}_\tau := \bigl\{[\gamma] \in \mathrm{PSL}_2(\mathbb{Z}) : \gamma\tau = \tau\bigr\} = \Gamma_\tau / \{\pm I\}
$$

とおく（$\#\Gamma_\tau = 2\,\#\overline{\Gamma}_\tau$）。$\#\overline{\Gamma}_\tau > 1$となる点$\tau \in \mathbb{H}$を$\mathrm{SL}_2(\mathbb{Z})$の**楕円点**（elliptic point）という。任意の$g \in \mathrm{SL}_2(\mathbb{Z})$に対し$\Gamma_{g\tau} = g\Gamma_\tau g^{-1}$、$\overline{\Gamma}_{g\tau} = [g]\overline{\Gamma}_\tau [g]^{-1}$が成り立つため、位数$e_\tau := \#\overline{\Gamma}_\tau$は軌道$[\tau] := \mathrm{SL}_2(\mathbb{Z})\tau$のみに依存する。

<a id="prop-47-1"></a>
> **命題 47.1（$\mathrm{PSL}_2(\mathbb{Z})$の安定化群と楕円点軌道の分類）**
> 1. $\tau \in \mathcal{F}$における射影安定化群$\overline{\Gamma}_\tau \subset \mathrm{PSL}_2(\mathbb{Z})$と位数$e_\tau := \#\overline{\Gamma}_\tau$は次の通りである：
>    - $\tau = i$：$\overline{\Gamma}_i = \{[I], [S]\}$（$e_i = 2$、$\Gamma_i = \{\pm I, \pm S\}$）。
>    - $\tau = \rho$：$\overline{\Gamma}_\rho = \{[I], [ST], [(ST)^2]\}$（$[(ST)^2] = [T^{-1}S]$、$e_\rho = 3$）。
>    - $\tau = \rho + 1$：$\overline{\Gamma}_{\rho + 1} = \{[I], [ST^{-1}], [(ST^{-1})^2]\}$（$[(ST^{-1})^2] = [TS]$、$e_{\rho + 1} = 3$）。
>    - $\tau \in \mathcal{F} \setminus \{i, \rho, \rho + 1\}$：$\overline{\Gamma}_\tau = \{[I]\}$（$e_\tau = 1$、$\Gamma_\tau = \{\pm I\}$）。
>
> 2. 商空間$\mathrm{SL}_2(\mathbb{Z}) \backslash \mathbb{H}$において楕円点の軌道は$[i]$（$e_i = 2$）と$[\rho]$（$e_\rho = 3$）の$2$軌道のみである。それ以外の軌道$[\tau]$は、$\mathcal{F}^\circ$の$1$点、または$\partial\mathcal{F} \setminus \{i, \rho, \rho + 1\}$上の$1$組の対点で代表される。

**証明.** **(1)** $\tau \in \mathcal{F}$に対し<!--ref:modular-forms-theta#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref-->(2)から自己固定される類$[\gamma]$を読み取ればよい。さらに$(ST)^2 = \begin{pmatrix} -1 & -1 \\ 1 & 0 \end{pmatrix} = T^{-1}S$より$[(ST)^2] = [T^{-1}S]$、$(ST^{-1})^2 = \begin{pmatrix} -1 & 1 \\ -1 & 0 \end{pmatrix} = -TS$より$[(ST^{-1})^2] = [TS]$である。

**(2)** 定理 47.1(1)より任意の軌道は$\mathcal{F}$と交わるため、共役性と(1)および$T\rho = \rho + 1$から楕円点の軌道は$[i], [\rho]$に限られ、他の軌道については定理 47.1(2)より代表元が確定する。$\blacksquare$

次に、恒等的に零でないモジュラー形式$f \in M_k$（$f \not\equiv 0$）に対して、$\mathbb{H}$内の各点における位数$\operatorname{ord}_{\tau_0}(f)$（<!--ref:argument-products#def-10-1|第{n}章 定義 {n}.1-->[第10章 定義 10.1](./ch10-argument-principle-and-rouche.md#def-10-1)<!--/ref-->(2)）と無限遠点の位数を定める<!--mn:mn-47-5-->。

::: margin mn-47-5 | 無限遠点の局所座標 | 無限遠点の位数を定める
写像$u = e(\tau)$は幅$1$の半開帯$\{\tau \in \mathbb{H} : -\frac{1}{2} \le \operatorname{Re}(\tau) < \frac{1}{2}\}$を穿孔開円板$D^*(0, 1)$へ全単射で写し、無限遠点$\infty$に$u = 0$を補います。よって無限遠点での零点位数は$\widetilde{f}(u)$の$u = 0$における零点位数として定めます。
:::

<a id="lem-47-2"></a>
> **補題 47.2（零点位数の軌道不変性と上方無零点性・零点軌道の有限性）**
> 整数$k \in \mathbb{Z}$と$0 \ne f \in M_k$（$f(\tau) = \widetilde{f}(u) = \sum_{n=0}^\infty a_n u^n$）をとる。このとき$\widetilde{f} \not\equiv 0$であり、**無限遠点における零点の位数**を
>
> $$
> \operatorname{ord}_\infty(f) := \operatorname{ord}_0(\widetilde{f}) = \min\{n \in \mathbb{Z}_{\ge 0} : a_n \ne 0\} \in \mathbb{Z}_{\ge 0}
> $$
>
> と定める。さらに次が成り立つ：
>
> 1. **軌道不変性**：すべての$\tau_0 \in \mathbb{H}$と$\gamma \in \mathrm{SL}_2(\mathbb{Z})$に対して、$\operatorname{ord}_{\gamma\tau_0}(f) = \operatorname{ord}_{\tau_0}(f)$（とくに$\operatorname{ord}_{\rho + 1}(f) = \operatorname{ord}_\rho(f)$）。
> 2. **上方無零点性と有限性**：ある実数$Y_0 > 1$が存在して$\operatorname{Im}(\tau) \ge Y_0$上で$f(\tau) \ne 0$となり、$\mathcal{F}_{Y_0} := \{\tau \in \mathcal{F} : \operatorname{Im}(\tau) \le Y_0\}$内の$f$の零点は有限個（よって$\mathrm{SL}_2(\mathbb{Z}) \backslash \mathbb{H}$内の零点軌道も有限個）である。

**証明.** $f \not\equiv 0$ゆえ$\widetilde{f} \not\equiv 0$であり$\operatorname{ord}_\infty(f)$は良定義である。

**(1)** $\tau_0 \in \mathbb{H}$と$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対し$m := \operatorname{ord}_{\gamma\tau_0}(f)$とおく。<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(1)より開円板$D(\gamma\tau_0, r_1) \subset \mathbb{H}$上で$f(w) = (w - \gamma\tau_0)^m h(w)$（$h$は正則かつ$h(\gamma\tau_0) \ne 0$）と書ける。十分小さい$r_2 > 0$の$D(\tau_0, r_2) \subset \mathbb{H}$上では$\gamma\tau \in D(\gamma\tau_0, r_1)$かつ$c\tau + d \ne 0$であり、

$$
\gamma\tau - \gamma\tau_0 = \frac{\tau - \tau_0}{(c\tau + d)(c\tau_0 + d)}
$$

を$f(\tau) = (c\tau + d)^{-k} f(\gamma\tau)$へ代入すれば

$$
\begin{aligned}
f(\tau) &= (\tau - \tau_0)^m H(\tau), \\
H(\tau) &:= \frac{h(\gamma\tau)}{(c\tau + d)^{k + m}(c\tau_0 + d)^m}
\end{aligned}
$$

となる。$H$は$D(\tau_0, r_2)$上正則かつ$H(\tau_0) = \frac{h(\gamma\tau_0)}{(c\tau_0 + d)^{k + 2m}} \ne 0$ゆえ$\operatorname{ord}_{\tau_0}(f) = m$が従う。

**(2)** $m_\infty := \operatorname{ord}_\infty(f)$に対し$D(0, 1)$上で$\widetilde{f}(u) = u^{m_\infty} g(u)$（$g$は正則かつ$g(0) \ne 0$）と書ける。ある$\delta_0 \in (0, e^{-2\pi})$に対し$\lvert u\rvert \le \delta_0$で$g(u) \ne 0$となるから、$Y_0 := -\frac{\log\delta_0}{2\pi} > 1$とおけば$\operatorname{Im}(\tau) \ge Y_0$で$f(\tau) \ne 0$である。さらに$\mathcal{F}_{Y_0}$は$\mathbb{H}$のコンパクト部分集合ゆえ、<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(1)より$\mathcal{F}_{Y_0}$内の零点は有限個であり、定理 47.1(1)と(1)から零点軌道も有限個である。$\blacksquare$

続いて、境界上の点を小円板でくりぬいて迂回する際の極限公式と、$T, S$による境界の切り口の対応を示す。

<a id="lem-47-3"></a>
> **補題 47.3（時計回り小円弧極限と境界の切り口）**
> 1. **閉円板条件のもとでの時計回り小円弧極限**：$z_0 \in \mathbb{C}$と$R > 0$に対し、$g$が$D^*(z_0, R)$上で$g(z) = \frac{c_{-1}}{z - z_0} + \psi(z)$（$c_{-1} \in \mathbb{C}$、$\psi$は$D(z_0, R)$上正則）と表されるとする。$\overline{D(z_0, r_0)} \subset D(z_0, R)$なる$r_0 \in (0, R)$を固定し、各$\varepsilon \in (0, r_0]$に対し$0 \le \beta_\varepsilon - \alpha_\varepsilon \le 2\pi$かつ$\lim_{\varepsilon \to 0+}(\beta_\varepsilon - \alpha_\varepsilon) = \Delta\theta$なる実数$\alpha_\varepsilon, \beta_\varepsilon$をとる。時計回りの円弧$\gamma_\varepsilon^-(t) := z_0 + \varepsilon e^{i(\beta_\varepsilon - t(\beta_\varepsilon - \alpha_\varepsilon))}$（$t \in [0, 1]$）に沿う積分は次を満たす：
>
>    $$
>    \lim_{\varepsilon \to 0+} \frac{1}{2\pi i}\int_{\gamma_\varepsilon^-} g(z)\,dz = -\frac{\Delta\theta}{2\pi}\,c_{-1}.
>    $$
>
> 2. **単位円上の弦角関係と切り口の一致**：単位円周上の$2$点$e^{i\phi}, e^{i\phi_0}$（$\lvert\phi - \phi_0\rvert \le \pi$）と$0 < \varepsilon < 1$に対し、$\delta(\varepsilon) := 2\arcsin(\varepsilon/2)$とおけば
>
>    $$
>    \bigl\lvert e^{i\phi} - e^{i\phi_0}\bigr\rvert \le \varepsilon \quad \Longleftrightarrow \quad \lvert\phi - \phi_0\rvert \le \delta(\varepsilon)
>    $$
>
>    が成り立つ（開円板の不等号$<$でも同値）。さらに切断高さ$Y > 1$に対し、$\partial\mathcal{F}_Y$上の有限集合$B_0$が左右開縦辺の対（$-\frac{1}{2} + iy_m,\ \frac{1}{2} + iy_m$）、左右開半弧の対（$e^{i\phi_j},\ e^{i(\pi - \phi_j)}$）、および$\{i, \rho, \rho + 1\}$からなるとする。$B_0$の有限性により、$\varepsilon_0 \in (0, \frac{1}{2})$を$B_0$の相異なる中心間の距離の半分より小さく、かつ各$z \in B_0$について上辺（$\operatorname{Im}(\tau) = Y$）および$z$を通らない$\partial\mathcal{F}$の辺（$L_-, L_+, C_-, C_+$のうち$z$を含まないもの）にも届かないように選ぶと、閉円板$\overline{D(z, \varepsilon_0)}$（$z \in B_0$）は互いに素となる。このとき任意の$\varepsilon \in (0, \varepsilon_0]$について、$\partial\mathcal{F}_Y$から開円板$\bigcup_{z \in B_0} D(z, \varepsilon)$を除き切り口の端点を残した境界片は$T(L_{-,\varepsilon}) = -L_{+,\varepsilon}$および$S(C_{-,\varepsilon}) = -C_{+,\varepsilon}$を満たす。

**証明.** **(1)** $\gamma_\varepsilon^-$は$\overline{D(z_0, r_0)}$内にあり、$M := \max_{z \in \overline{D(z_0, r_0)}}\lvert\psi(z)\rvert < \infty$とおく。$\int_{\gamma_\varepsilon^-}\frac{dz}{z - z_0} = -i(\beta_\varepsilon - \alpha_\varepsilon)$かつ弧長$L(\gamma_\varepsilon^-) \le 2\pi\varepsilon$ゆえ、<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->(4)より

$$
\left\lvert \frac{1}{2\pi i}\int_{\gamma_\varepsilon^-} g(z)\,dz + \frac{\beta_\varepsilon - \alpha_\varepsilon}{2\pi}\,c_{-1}\right\rvert
= \frac{1}{2\pi}\left\lvert \int_{\gamma_\varepsilon^-} \psi(z)\,dz\right\rvert \le \varepsilon M
$$

となる。$\varepsilon \to 0+$とすれば極限公式を得る。

**(2)** $\lvert e^{i\phi} - e^{i\phi_0}\rvert = 2\bigl\lvert\sin\frac{\phi - \phi_0}{2}\bigr\rvert$と$[0, \frac{\pi}{2}]$上での$\sin$の狭義単調増加性より前半が従う。$T(\tau) = \tau + 1$はユークリッド距離を保つため左右縦辺から開円板を切り取った切り口を対応させ、$T(L_{-,\varepsilon}) = -L_{+,\varepsilon}$を与える。

一方、$S$は中心$z$の開円板全体を$Sz$中心の同半径円板に写すわけではないが、単位円周上の$2$点$z_1, z_2$に対しては$S(z_k) = -\overline{z_k}$ゆえ距離$\lvert S z_1 - S z_2\rvert = \lvert z_1 - z_2\rvert$を保つ。したがって$S$は各開円板と単位円周との交わり（切り取った開円弧）どうしを対応させ、$\varepsilon_0$の分離条件のもとで切り口の端点を残した$C_{-,\varepsilon}, C_{+,\varepsilon}$について$S(C_{-,\varepsilon}) = -C_{+,\varepsilon}$が成り立つ。$\blacksquare$

各$z_0 \in B_0$を$\mathcal{F}$内部側から時計回りに迂回する小円弧の角度幅$\beta_\varepsilon - \alpha_\varepsilon$を計算しておく（$\delta := \delta(\varepsilon) = 2\arcsin(\varepsilon/2)$）：
- **垂直辺上の点$z_0 = \pm\frac{1}{2} + iy_m$**（$\frac{\sqrt{3}}{2} < y_m < Y$）：垂直辺の切り口$z_0 \pm i\varepsilon$を結ぶ半円弧であり$\beta_\varepsilon - \alpha_\varepsilon = \pi$。
- **単位円弧上の点$z_0 = e^{i\phi_0}$**（$\frac{\pi}{3} < \phi_0 < \frac{2\pi}{3}$、$i$を含む）：円弧上の$2$交点は$e^{i(\phi_0 \pm \delta)}$であり、$e^{i(\phi_0 \pm \delta)} - e^{i\phi_0} = \varepsilon e^{i(\phi_0 \pm (\pi/2 + \delta/2))}$ゆえ、左交点から$\mathcal{F}$内部を通って右交点へ時計回りに回る角度幅は$\bigl(\phi_0 + \frac{\pi}{2} + \frac{\delta}{2}\bigr) - \bigl(\phi_0 - \frac{\pi}{2} - \frac{\delta}{2}\bigr) = \pi + \delta(\varepsilon) \to \pi$。
- **端点$\rho = e^{2\pi i/3}$と$\rho + 1 = e^{\pi i/3}$**：$\rho$では左縦辺交点$\rho + \varepsilon e^{i\pi/2}$から円弧交点$e^{i(2\pi/3 - \delta)} = \rho + \varepsilon e^{i(\pi/6 - \delta/2)}$へ回るため角度幅は$\frac{\pi}{2} - \bigl(\frac{\pi}{6} - \frac{\delta}{2}\bigr) = \frac{\pi}{3} + \frac{\delta(\varepsilon)}{2} \to \frac{\pi}{3}$であり、$\rho + 1$でも円弧交点$\rho + 1 + \varepsilon e^{i(5\pi/6 + \delta/2)}$から右縦辺交点$\rho + 1 + \varepsilon e^{i\pi/2}$へ回り同じく$\frac{\pi}{3} + \frac{\delta(\varepsilon)}{2} \to \frac{\pi}{3}$となる。

---

<a id="sec-47-4"></a>
## §47.4 零点公式と有限次元性

::: prereq
### 巻き数と偏角の原理 | <!--ref:residues#prop-9-2|第{n}章 §{n}.3 命題 {n}.2-->[第9章 §9.3 命題 9.2](./ch09-laurent-series-and-residues.md#prop-9-2)<!--/ref-->・<!--ref:argument-products#thm-10-1|第{n}章 §{n}.2 定理 {n}.1-->[第10章 §10.2 定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->
半直線の横断符号による巻き数$\operatorname{Ind}(\gamma, a)$の計算、および$f'/f$の周回積分による内部零点計数。

### 基本領域の境界同値関係 | <!--ref:modular-forms-theta#thm-47-1|§{n}.1 定理 {n}.1-->[§47.1 定理 47.1](#thm-47-1)<!--/ref-->
$T$による左右縦辺の対と$S$による左右単位円半弧の逆向き対。

### モジュラー形式と$\theta_{E_8} \in M_4$ | <!--ref:modular-forms-theta#def-47-2|§{n}.2 定義 {n}.2-->[§47.2 定義 47.2](#def-47-2)<!--/ref-->・<!--ref:modular-forms-theta#thm-47-2|定理 {n}.2-->[定理 47.2](#thm-47-2)<!--/ref-->
空間$M_k,\ S_k$の定義と$\theta_{E_8} \in M_4$。

### 安定化群・零点位数の不変性と小円弧極限 | <!--ref:modular-forms-theta#prop-47-1|§{n}.3 命題 {n}.1-->[§47.3 命題 47.1](#prop-47-1)<!--/ref-->・<!--ref:modular-forms-theta#lem-47-2|補題 {n}.2-->[補題 47.2](#lem-47-2)<!--/ref-->・<!--ref:modular-forms-theta#lem-47-3|補題 {n}.3-->[補題 47.3](#lem-47-3)<!--/ref-->
楕円点軌道$[i], [\rho]$、零点位数の軌道不変性と有限性、および時計回り小円弧極限。
:::

<!--ref:modular-forms-theta#fig-47-01|静止図 47.1-->[静止図 47.1](#fig-47-01)<!--/ref-->で見た境界の対応と<!--ref:argument-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->（偏角の原理）を結びつけ、重さ$k$の非零モジュラー形式に対する零点の位数公式（ザギエ[`[ZagMF]`](../references/bibliography.md#bib-zagmf) Proposition 2, p. 9 に対応する定理）を証明しよう。

<a id="thm-47-3"></a>
> **定理 47.3（モジュラー形式の零点の位数公式）**
> 整数$k \in \mathbb{Z}$と恒等的に零でないモジュラー形式$f \in M_k$に対して、次が成り立つ：
>
> $$
> \operatorname{ord}_\infty(f) + \frac{1}{2}\operatorname{ord}_i(f) + \frac{1}{3}\operatorname{ord}_\rho(f) + \sum_{[\tau]}^{\prime} \operatorname{ord}_\tau(f) = \frac{k}{12}. \tag{47.1}
> $$
>
> ここで$\sum^{\prime}$は楕円点軌道$[i], [\rho]$を除く$\mathrm{SL}_2(\mathbb{Z}) \backslash \mathbb{H}$の各軌道$[\tau]$から代表元$\tau$を$1$つずつ選んでとる和（有限個を除き$0$）である。位数$e_\tau = \#\overline{\Gamma}_\tau$を用いれば、式 (47.1) は$\operatorname{ord}_\infty(f) + \sum_{[\tau] \in \mathrm{SL}_2(\mathbb{Z}) \backslash \mathbb{H}} \frac{\operatorname{ord}_\tau(f)}{e_\tau} = \frac{k}{12}$とも表される。

**証明.** **ステップ1（切断高さ$Y$とくりぬき周回路$\Gamma_{Y, \varepsilon}$）.** <!--ref:modular-forms-theta#lem-47-2|補題 {n}.2-->[補題 47.2](#lem-47-2)<!--/ref-->(2)の$Y := Y_0 > 1$を固定すると、$\operatorname{Im}(\tau) \ge Y$上で$f(\tau) \ne 0$（よって$0 < \lvert u\rvert \le e^{-2\pi Y}$で$\widetilde{f}(u) \ne 0$）である。有界凸開長方形$\Omega := \{\tau = x + iy : -1 < x < 1,\ \frac{1}{2} < y < Y + 1\}$は$\overline{\Omega} \subset \mathbb{H}$なる単連結領域であり、<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(1)より零点集合$Z_f \cap \Omega$は有限である。

補題 47.2(1)より$i$を除く$\partial\mathcal{F}$上の零点は対をなす。端点を含めない開縦辺上の零点$-\frac{1}{2} + iy_m,\ \frac{1}{2} + iy_m$（$\frac{\sqrt{3}}{2} < y_m < Y,\ 1 \le m \le r$）と開半弧上の零点$e^{i\phi_j},\ e^{i(\pi - \phi_j)}$（$\frac{\pi}{2} < \phi_j < \frac{2\pi}{3},\ 1 \le j \le s$）のすべてに、零点かどうかによらず$\{i, \rho, \rho + 1\}$を加えた有限集合を$B_0 \subset \partial\mathcal{F}_Y$とおく。

補題 47.3(2)の$\varepsilon_0 \in (0, \frac{1}{2})$をとり、さらに有限性から次を満たす半径$r_0 \in (0, \min(\varepsilon_0, \frac{1}{4}))$を小さく選ぶ：すべての$z \in B_0$で$\overline{D(z, r_0)} \subset \Omega$は$(Z_f \cap \Omega) \setminus B_0$と交わらず、さらに有限集合$Z_f \cap \mathcal{F}^\circ$のすべての内点零点$a = x_a + iy_a$について$\frac{1}{2} - \lvert x_a\rvert > r_0$かつ$\lvert a\rvert - 1 > r_0$が成り立つようにする。

各$\varepsilon \in (0, r_0]$に対し、$\mathcal{F}_Y \setminus \bigcup_{z \in B_0} D(z, \varepsilon)$の正の向き（反時計回り）の境界閉曲線$\Gamma_{Y, \varepsilon}$を、上端水平辺$H_Y$（$t \mapsto -t + iY,\ t \in [-\frac{1}{2}, \frac{1}{2}]$）の右端$\frac{1}{2} + iY$（$t = -\frac{1}{2}$）を始点かつ終点としてとる。$\Gamma_{Y, \varepsilon}$は$H_Y$、残存縦辺$L_{-,\varepsilon}, L_{+,\varepsilon}$、残存円弧$C_{-,\varepsilon}, C_{+,\varepsilon}$、および$B_0$の各点$z$を$\mathcal{F}$内部側から時計回りに迂回する小円弧$\gamma_{z, \varepsilon}^-$からなる。

各内点零点$a = x_a + iy_a \in Z_f \cap \mathcal{F}^\circ$から上向き開半直線$R_{a, \pi/2} = \{x_a + it : t > y_a\}$を引く。$R_{a, \pi/2}$上の任意の点$w = x_a + it$は縦辺上の中心$z$との距離が実部差より$\lvert w - z\rvert \ge \frac{1}{2} - \lvert x_a\rvert > r_0$、底弧上の中心$z$（$\lvert z\rvert = 1$）との距離が$\lvert w\rvert > \lvert a\rvert > 1 + r_0$より$\lvert w - z\rvert \ge \lvert w\rvert - 1 > r_0$となるため、縦辺・底弧・全小円弧および始点$\frac{1}{2} + iY$を避け、$H_Y$の内点$t_* = -x_a$のみと横断符号$+1$で交わる。よって<!--ref:residues#prop-9-2|第{n}章 命題 {n}.2-->[第9章 命題 9.2](./ch09-laurent-series-and-residues.md#prop-9-2)<!--/ref-->より$\operatorname{Ind}(\Gamma_{Y, \varepsilon}, a) = 1$である。

一方$b \in (Z_f \cap \Omega) \setminus \mathcal{F}^\circ$に対しては、$\Gamma_{Y, \varepsilon}$の像が$\{\tau \in \mathbb{H} : \lvert\operatorname{Re}(\tau)\rvert \le \frac{1}{2},\ \lvert\tau\rvert \ge 1\}$に含まれるため、$\operatorname{Re}(b) \le -\frac{1}{2}$なら左向き、$\operatorname{Re}(b) \ge \frac{1}{2}$なら右向き、$\lvert\operatorname{Re}(b)\rvert < \frac{1}{2}$かつ$\lvert b\rvert \le 1$なら下向き（$\mathbb{H}$内では$\lvert\tau\rvert < \lvert b\rvert \le 1$と単位円の内側に入る）の半直線を選べば$\Gamma_{Y, \varepsilon}$と交わらず$\operatorname{Ind}(\Gamma_{Y, \varepsilon}, b) = 0$である。ゆえに<!--ref:argument-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->(1)より、すべての$\varepsilon \in (0, r_0]$で

$$
\sum_{a \in Z_f \cap \mathcal{F}^\circ} \operatorname{ord}_a(f) = \frac{1}{2\pi i}\int_{\Gamma_{Y, \varepsilon}} \frac{f'(\tau)}{f(\tau)}\,d\tau
$$

が成り立つ。

**ステップ2（上端水平辺$H_Y$の積分）.** $e^{-2\pi Y} < r < 1$なる半径$r$をとり、$\widetilde{f}$を$\overline{D(0, r)} \subset D(0, 1)$なる有界単連結領域$D(0, r)$へ制限すると、<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(1)より$D(0, r)$内の$\widetilde{f}$の零点は有限個（原点を含め無零でもよい）である。$H_Y$上の$\tau(t) = -t + iY$（$t\colon -\frac{1}{2} \to \frac{1}{2}$）の像$u(t) = e^{-2\pi Y} e^{-2\pi i t}$は円周$C(0, e^{-2\pi Y})$を時計回りに$1$周し、$\frac{f'(\tau)}{f(\tau)}\,d\tau = \frac{\widetilde{f}'(u)}{\widetilde{f}(u)}\,du$である。$0 < \lvert u\rvert \le e^{-2\pi Y}$で$\widetilde{f}(u) \ne 0$ゆえ$C(0, e^{-2\pi Y})$の内部にあり得る零点は原点$u = 0$のみであるため、<!--ref:argument-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->(1)より

$$
\frac{1}{2\pi i}\int_{H_Y} \frac{f'(\tau)}{f(\tau)}\,d\tau
= -\frac{1}{2\pi i}\int_{C(0, e^{-2\pi Y})} \frac{\widetilde{f}'(u)}{\widetilde{f}(u)}\,du
= -\operatorname{ord}_\infty(f)
$$

となる。

**ステップ3（有限の$\varepsilon > 0$における縦辺対と底弧対の合算）.** 零点への接近に伴う積分値の発散を避けるため、半径$\varepsilon > 0$を固定したまま対応する辺を先に合算する<!--mn:mn-47-6-->。

::: margin mn-47-6 | 合算と極限の順序 | 半径$\varepsilon > 0$を固定したまま対応する辺を先に合算する
境界上の零点に向かって$\lvert f'/f\rvert$を一方から積分すると対数発散するため、各辺を別々の絶対収束広義積分としては扱えません（$f'/f$そのものの積分なら、同じ辺の内点零点を対称に除いた両側で相殺しえますが、端点$\rho$の零点では片側のみです）。同じ半径$\varepsilon > 0$のまま$L_{-,\varepsilon} + L_{+,\varepsilon}$と$C_{-,\varepsilon} + C_{+,\varepsilon}$を先に足し合わせることで、発散部分が厳密に相殺します。
:::

垂直辺では補題 47.3(2)の$T(L_{-,\varepsilon}) = -L_{+,\varepsilon}$と$f(\tau + 1) = f(\tau)$より$\frac{f'(\tau + 1)}{f(\tau + 1)} = \frac{f'(\tau)}{f(\tau)}$となるため、

$$
\int_{L_{-,\varepsilon}} \frac{f'(\tau)}{f(\tau)}\,d\tau + \int_{L_{+,\varepsilon}} \frac{f'(\tau)}{f(\tau)}\,d\tau = 0
$$

である。単位円弧では$S\tau = -\frac{1}{\tau}$と$f(S\tau) = \tau^k f(\tau)$の対数微分から$\frac{f'(S\tau)}{f(S\tau)} S'(\tau) = \frac{k}{\tau} + \frac{f'(\tau)}{f(\tau)}$を得る。$S(C_{-,\varepsilon}) = -C_{+,\varepsilon}$に沿って置換すると$f'/f$の積分が相殺し、$\tau = e^{i\theta}$（$\theta$は$\frac{2\pi}{3}$から$\frac{\pi}{2}$へ減少、全長$\frac{\pi}{6}$）から両端と$s$個の零点周りの合計$2(s + 1)\delta(\varepsilon)$を除いた弧群の上で

$$
\begin{aligned}
\frac{1}{2\pi i}\left(\int_{C_{-,\varepsilon}} \frac{f'(\tau)}{f(\tau)}\,d\tau + \int_{C_{+,\varepsilon}} \frac{f'(\tau)}{f(\tau)}\,d\tau\right)
&= -\frac{k}{2\pi i}\int_{C_{-,\varepsilon}} \frac{d\tau}{\tau} \\
&= \frac{k}{2\pi}\left(\frac{\pi}{6} - 4(s + 1)\arcsin\!\left(\frac{\varepsilon}{2}\right)\right) \\
&\xrightarrow{\varepsilon \to 0+} \frac{k}{12}
\end{aligned}
$$

となる。

**ステップ4（時計回り小円弧の寄与と極限）.** 各$z \in B_0$において$g(\tau) := \frac{f'(\tau)}{f(\tau)}$は<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(2)より$\operatorname{Res}_{\tau = z} g(\tau) = \operatorname{ord}_z(f)$をもつ。<!--ref:modular-forms-theta#sec-47-3|§{n}.3-->[§47.3](#sec-47-3)<!--/ref-->で求めた各角度幅と補題 47.3(1)（重み$-\frac{\Delta\theta}{2\pi}$）を適用して$\varepsilon \to 0+$をとると、同じ軌道の点について合計した小円弧の寄与は
- $z = i$（$\Delta\theta = \pi$、重み$-\frac{1}{2}$）：$-\frac{1}{2}\operatorname{ord}_i(f)$、
- 両端$z = \rho,\ \rho + 1$（各$\Delta\theta = \frac{\pi}{3}$で重み$-\frac{1}{6}$、$\operatorname{ord}_{\rho + 1}(f) = \operatorname{ord}_\rho(f)$より両端の合計の重み$-\frac{1}{3}$）：$-\frac{1}{3}\operatorname{ord}_\rho(f)$、
- 開縦辺・開半弧の通常の対（各$\Delta\theta = \pi$で重み$-\frac{1}{2}$、対の合計の重み$-1$）：$-\operatorname{ord}_z(f)$

となる。ステップ1〜4を合わせて左辺へ移項すれば、命題 47.1(2)の軌道代表の分類より式 (47.1) が従う。$\blacksquare$

式 (47.1) の右辺$\frac{k}{12}$は重さ$k$だけで決まり、左辺の$4$項はすべて非負である。このことから空間$M_k$の有限次元性と$\dim_{\mathbb{C}} M_4 = 1$が導かれる。

<a id="thm-47-4"></a>
> **定理 47.4（モジュラー形式の有限次元性・先頭係数による一意決定と$M_4 = \mathbb{C}\theta_{E_8}$）**
> 1. **消滅する重さ**：$k < 0$、$k$が奇数、または$k = 2$のとき$M_k = \{0\}$である。また$k < 12$のすべての整数$k$に対して$S_k = \{0\}$である。
> 2. **先頭係数による一意決定と有限次元性**：任意の整数$k \ge 0$に対し、線形写像
>
>    $$
>    \Phi_k\colon M_k \to \mathbb{C}^{\lfloor k/12\rfloor + 1}, \qquad
>    \sum_{n=0}^\infty a_n u^n \longmapsto \bigl(a_0, a_1, \dots, a_{\lfloor k/12\rfloor}\bigr)
>    $$
>
>    は単射である。したがって$M_k$と$S_k$は有限次元複素ベクトル空間であり、
>
>    $$
>    \begin{aligned}
>    \dim_{\mathbb{C}} M_k &\le \left\lfloor\frac{k}{12}\right\rfloor + 1, \\
>    \dim_{\mathbb{C}} S_k &\le \left\lfloor\frac{k}{12}\right\rfloor \qquad (k \in \mathbb{Z}_{\ge 0})
>    \end{aligned}
>    $$
>
>    が成り立つ。
> 3. **重さ$0, 4$の次元決定と$\theta_{E_8}$の零点**：$M_0 = \mathbb{C}$（定数関数全体、$\dim_{\mathbb{C}} M_0 = 1$）であり、重さ$4$では
>
>    $$
>    \begin{aligned}
>    \dim_{\mathbb{C}} M_4 &= 1, \\
>    M_4 &= \mathbb{C}\,\theta_{E_8}
>    \end{aligned}
>    $$
>
>    が成り立つ。さらに$\theta_{E_8}$の$\mathbb{H}$上の零点集合は単一の軌道$[\rho]$（$\mathcal{F}$内では$\rho$と$\rho + 1$の$2$点）のみからなり、いずれも単純零点である（$\operatorname{ord}_\rho(\theta_{E_8}) = \operatorname{ord}_{\rho + 1}(\theta_{E_8}) = 1$）。

**証明.** **(1)** $k < 0$で$0 \ne f \in M_k$があれば式 (47.1) の非負な左辺と$\frac{k}{12} < 0$が矛盾する。$k$が奇数のときは補題 47.1(1)より$M_k = \{0\}$である。

$k = 2$では右辺が$\frac{1}{6}$であるのに対し、左辺の各項は$0$か$\frac{1}{3}$以上ゆえ一致し得ず$M_2 = \{0\}$となる。また$k < 12$で$0 \ne f \in S_k$があれば$\operatorname{ord}_\infty(f) \ge 1 > \frac{k}{12}$となり式 (47.1) に反するため$S_k = \{0\}$である。

**(2)** $f \in \ker\Phi_k$（$2$つの形式の先頭$\lfloor k/12\rfloor + 1$個の係数が一致すれば、その差は$\ker\Phi_k$に属する）をとる。もし$f \not\equiv 0$なら$\operatorname{ord}_\infty(f) \ge \left\lfloor\frac{k}{12}\right\rfloor + 1 > \frac{k}{12}$となり式 (47.1) の$\operatorname{ord}_\infty(f) \le \frac{k}{12}$に反するため$f \equiv 0$、よって$\Phi_k$は単射である。これより$\dim_{\mathbb{C}} M_k \le \lfloor k/12\rfloor + 1$が従い、$S_k$上では$a_0 = 0$ゆえ$(a_1, \dots, a_{\lfloor k/12\rfloor})\colon S_k \to \mathbb{C}^{\lfloor k/12\rfloor}$も単射となって$\dim_{\mathbb{C}} S_k \le \lfloor k/12\rfloor$を得る。

**(3)** $k = 0$では$1 \in M_0 \setminus \{0\}$と(2)より$M_0 = \mathbb{C}$である。$k = 4$では(2)より$\dim_{\mathbb{C}} M_4 \le 1$である一方、定理 47.2 より$\theta_{E_8} \in M_4$は$a_0(\theta_{E_8}) = 1 \ne 0$ゆえ非零であり、$\dim_{\mathbb{C}} M_4 = 1$かつ$M_4 = \mathbb{C}\,\theta_{E_8}$が確定する。また$\operatorname{ord}_\infty(\theta_{E_8}) = 0$を式 (47.1) へ代入すると

$$
\frac{1}{2}\operatorname{ord}_i(\theta_{E_8}) + \frac{1}{3}\operatorname{ord}_\rho(\theta_{E_8}) + \sum_{[\tau]}^{\prime} \operatorname{ord}_\tau(\theta_{E_8}) = \frac{1}{3}
$$

となり、非負整数性から$\operatorname{ord}_\rho(\theta_{E_8}) = 1$、その他はすべて$0$と一意に決まる。補題 47.2(1)と命題 47.1(2)より$\mathbb{H}$上の零点は単一軌道$[\rho]$（すべて単純零点）に限られる。$\blacksquare$

こうして章冒頭の問いに答えられた。$\theta_{E_8}$の変換則から基本領域の零点計数を経て$\dim_{\mathbb{C}} M_4 = 1$が従い、$\theta_{E_8}(\rho) = 0$という具体例は§47.2で固定点での割り算を避けた理由も裏付ける。

::: tip ここを覚えておこう（後の章への伏線）：重さ$4$の$1$次元性から$E_8$の全係数と代数的保型形式へ
次章<!--ch:lattice-theta-poincare-->[第48章](./ch48-lattice-theta-and-poincare-series.md)<!--/ch-->では、定数項$1$で重さ$4$のアイゼンシュタイン級数$E_4(\tau)$を構成します。<!--ref:modular-forms-theta#thm-47-4|定理 {n}.4-->[定理 47.4](#thm-47-4)<!--/ref-->(3)より$\theta_{E_8} = E_4$が直ちに従い、$E_8$格子の長さの二乗$2n$のベクトル個数が$240\sigma_3(n)$本と確定します。さらに<!--ch:hermitian-lattices-->[第49章](./ch49-hermitian-lattices-and-definite-unitary.md)<!--/ch-->〜<!--ch:algebraic-automorphic-forms-->[第50章](./ch50-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->では、本章で扱った安定化群と有限次元空間の構造が総定値ユニタリ群上の代数的保型形式と対比されます。
:::

---

<a id="sec-47-5"></a>
## §47.5 演習問題

---

<a id="col-47-01"></a>
::: info 章末余白コラム：基本領域の境界
#### 1. 境界が作った分数$\frac{1}{2}, \frac{1}{3}$と重さ$8$の狭さ

定理 47.3 の零点公式で目を引くのは、楕円点$i$と$\rho$の前に付く$\frac{1}{2}$と$\frac{1}{3}$である。$\mathcal{F}$の境界では、垂直辺どうしも円弧どうしも$2$辺が貼り合わさって内角$2\pi$を分け合うのに対し、$i$は自分自身と重なって内角$\pi$、両端$\rho$と$\rho + 1$は合わせて内角$\frac{2\pi}{3}$しかもたない。

この幾何学は重さ$k$の空間の次元を厳しく縛る。重さ$k = 8$では零点総量が$\frac{8}{12} = \frac{2}{3}$であり、非零形式は$\rho$に$2$位以上の零点を強制されるため（<!--ex:modular-forms-theta#exr-47-2|問題 {n}.2-->[問題 47.2](../exercises/ex47.md#exr-47-2)<!--/ex-->・<!--ex:modular-forms-theta#exr-47-3|問題 {n}.3-->[問題 47.3](../exercises/ex47.md#exr-47-3)<!--/ex-->）、その$\frac{1}{3} \cdot 2 = \frac{2}{3}$だけで上界に達して$\dim_{\mathbb{C}} M_8 = 1$となる。

その結果、<!--ex:modular-forms-theta#exr-47-4|問題 {n}.4-->[問題 47.4](../exercises/ex47.md#exr-47-4)<!--/ex-->で扱う$16$次元の偶自己双対格子$E_8 \oplus E_8$と$D_{16}^+$（**エルンスト・ヴィット** Ernst Witt が1941年に構成した格子対；[`[NRR23]`](../references/bibliography.md#bib-nrr23) pp. 57–58 では$E_{16}$と書かれている）は格子として等長ではないのに、テータ級数$\theta_{E_8 \oplus E_8} = \theta_{D_{16}^+}$が一致し、すべての半径の球面上の格子点個数が等しくなる。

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

ここで確かめたのは各$w \in L^\vee$に対する平面波$\phi_w$が固有値$4\pi^2 \lVert w\rVert^2$の固有関数になることである。これらが$L^2(\mathbb{R}^r / L)$の完全直交系をなし、全スペクトルが尽くされて各固有値$\lambda$の重複度が$\#\{w \in L^\vee : \lVert w\rVert^2 = \lambda/(4\pi^2)\}$となることは**エリック・ニルソン**（Erik Nilsson）・**ジュリー・ロウレット**（Julie Rowlett）・**フェリックス・リュデル**（Felix Rydell）[`[NRR23]`](../references/bibliography.md#bib-nrr23) Theorem 2.8 に、平坦トーラスのリーマン多様体としての等長性と格子の等長性が同値であることは同[`[NRR23]`](../references/bibliography.md#bib-nrr23) Theorem 2.5 に委ねる。<!--ex:modular-forms-theta#exr-47-4|問題 {n}.4-->[問題 47.4](../exercises/ex47.md#exr-47-4)<!--/ex-->で証明する通り$L_1, L_2$は非等長かつ殻の個数がすべて一致し、どちらも自己双対（$L_1^\vee = L_1,\ L_2^\vee = L_2$）ゆえ双対格子の殻の個数も一致するため、ミルナーの例が成立する。
:::
