# 第<!--chnum:seesaw-theta-chains-->52<!--/chnum-->章 二本のテータリフト鎖——シーソー恒等式とポアンカレ級数

重み$\mu = \bigl(\frac{1}{16}, \frac{1}{8}\bigr)$のベクトル$f = {}^t(2, -1)$と重み$\nu = \bigl(1, \frac{1}{2}\bigr)$のベクトル$g = {}^t(1, i)$を、複素核$K = \begin{pmatrix} 1 & i \\ 2 & 1 - i \end{pmatrix}$で結び合わせる。$f$を重み$\mu$と核$K$で送った順方向像$Lf$と$g$の$\nu$-内積を計算しても、逆に$g$を重み$\nu$と共役核$\overline{K}$で引き戻した逆方向像$L^* g$と$f$の$\mu$-内積を計算しても、値は同じになる（本書の内積は第$1$変数が反線形・第$2$変数が線形）：

$$
\langle g, Lf\rangle_\nu = \langle L^* g, f\rangle_\mu = \frac{3(1 - i)}{16}.
$$

なぜ一本の写像ではなく、二本のテータリフトの鎖を用意するのか。総定値なユニタリ群上の鎖では、リフトが有限類集合上の重み付き和になるため、各段でテータ関数の原点微分の大きさと不活性素数での可除性（<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->）を制御できる一方、独立な保型形式を多数取り出すのが難しい。逆に不定値空間から出発する鎖では、ポアンカレ級数を平行移動して動かすことで多くの独立な形式を検出できる（<!--ch:theta-lifts-->[第53章](./ch53-chained-theta-lifts-and-second-moment.md)<!--/ch-->）。

本章の目標は、両者の長所を終点の同じ空間に効かせるための等式——**保型シーソー恒等式**——を明確に据えることである。<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->で選んだ衝突回数を制御する許容データのもとで、有限和の随伴と分岐射影・定数吸収を本書で証明し、保型積分側の恒等式を適用して「下の鎖と上の鎖の一斉等式」を確立する。

---

<a id="sec-52-1"></a>
## §52.1 重み付きテータ核と随伴

::: prereq
### ピーターソン内積とポアンカレ級数の係数抽出 | <!--ref:lattice-theta-poincare#def-47-2|第{n}章 定義 {n}.2-->[第47章 定義 47.2](./ch47-lattice-theta-and-poincare-series.md#def-47-2)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-47-4|定理 {n}.4-->[定理 47.4](./ch47-lattice-theta-and-poincare-series.md#thm-47-4)<!--/ref-->
第$1$変数反線形・第$2$変数線形のエルミート内積規約と、ポアンカレ級数との内積によるフーリエ係数の抽出。

### 代数的保型形式の関数空間表示と重み付き内積 | <!--ref:algebraic-automorphic-forms#thm-49-2|第{n}章 定理 {n}.2-->[第49章 定理 49.2](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-2)<!--/ref-->・<!--ref:algebraic-automorphic-forms#def-49-3|定義 {n}.3-->[定義 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#def-49-3)<!--/ref-->
自明重みでの有限類集合上の関数空間との同一視、および安定化群重み付き内積。

### ガウス整数環上の格子テータ写像 | <!--ref:algebraic-automorphic-forms#thm-49-4|第{n}章 定理 {n}.4-->[第49章 定理 49.4](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-4)<!--/ref-->
$\mathbb{Z}[i]$上の$2$類のエルミート格子に対する重み付き格子テータ写像。
:::

### 係数抽出から2変数核の随伴へ

<!--ref:algebraic-automorphic-forms#thm-49-4|第{n}章 定理 {n}.4-->[第49章 定理 49.4](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-4)<!--/ref-->では、$\mathbb{Z}[i]$上のエルミート格子$L_1, L_2$（$H_1 = \operatorname{diag}(1, 5)$と$H_2 = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$）に対して、重み$\mu = (\frac{1}{16}, \frac{1}{8})$を伴うテータ写像$\Theta(f) = \frac{1}{16}f_1\theta_{L_1} + \frac{1}{8}f_2\theta_{L_2}$を調べた。$f = (2, -1)$のとき定数項が$0$になり、局所座標$u = e(\tau) = \exp(2\pi i\tau)$の$1$次の係数が$\frac{1}{2}$になることを確かめた。各格子$L_i$がノルム$n$を表す表現数を$r_{L_i}(n)$と書けば、$\Theta(f)$の第$n$フーリエ係数は、重み$\mu$のもとで第$1$変数に各$n$を固定したベクトル$\bigl(r_{L_1}(n), r_{L_2}(n)\bigr)$、第$2$変数に$f$をおいて内積をとった値に等しい。

係数を内積として読み取る視点は、ポアンカレ級数によって尖点形式のフーリエ係数を抽出した<!--ref:lattice-theta-poincare#thm-47-4|第{n}章 定理 {n}.4-->[第47章 定理 47.4](./ch47-lattice-theta-and-poincare-series.md#thm-47-4)<!--/ref-->から一貫して続いている。標数$p$のステパノフ法（<!--ref:stepanov#lem-34-1|第{n}章 補題 {n}.1-->[第34章 補題 34.1](./ch34-stepanov-method-proof.md#lem-34-1)<!--/ref-->・<!--ref:stepanov#thm-34-1|定理 {n}.1-->[定理 34.1](./ch34-stepanov-method-proof.md#thm-34-1)<!--/ref-->）が曲線を定める多項式の単根によって補助多項式の非零性を保証し、その次数と根の重複度を比べたのに対し、数体上では、<!--ref:algebraic-automorphic-forms#thm-49-2|第{n}章 定理 {n}.2-->[第49章 定理 49.2](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-2)<!--/ref-->のように有限集合上の関数空間として捉えられる総定値側の空間などを起点に、$2$変数核で結ばれた二つの空間の間で内積を移し替える操作が要になる。まず有限集合の模型で、重み付き内積と核による順逆二つのリフトの関係を定めよう。

<a id="def-52-1"></a>
> **定義 52.1（有限重み付き内積と$2$変数核のリフト・逆向きリフト）**
> 空でない有限集合$I, J$に正の重み$\mu = (\mu_i)_{i \in I} \in \mathbb{R}_{>0}^I$および$\nu = (\nu_j)_{j \in J} \in \mathbb{R}_{>0}^J$を定める。
>
> 1. **重み付き内積（第$1$変数反線形・第$2$変数線形）**
>    $\mathbb{C}^I$および$\mathbb{C}^J$上の内積をそれぞれ
>
>    $$
>    \begin{aligned}
>    \langle f', f\rangle_\mu &:= \sum_{i \in I} \mu_i\,\overline{f'_i}\,f_i \qquad (f', f \in \mathbb{C}^I), \\
>    \langle g, h\rangle_\nu &:= \sum_{j \in J} \nu_j\,\overline{g_j}\,h_j \qquad (g, h \in \mathbb{C}^J)
>    \end{aligned}
>    $$
>
>    と定める。
> 2. **順方向リフトと逆向きリフト**
>    行列$K = (K_{ji})_{(j, i) \in J \times I} \in \mathbb{C}^{J \times I}$を**$2$変数核**と呼ぶ。$K$が定める$\mathbb{C}$-線形写像$L\colon \mathbb{C}^I \to \mathbb{C}^J$と**逆向きリフト**$L^*\colon \mathbb{C}^J \to \mathbb{C}^I$を
>
>    $$
>    \begin{aligned}
>    (Lf)_j &:= \sum_{i \in I} \mu_i\,K_{ji}\,f_i \qquad (j \in J), \\
>    (L^* g)_i &:= \sum_{j \in J} \nu_j\,\overline{K_{ji}}\,g_j \qquad (i \in I)
>    \end{aligned} \tag{52.1}
>    $$
>
>    によって定義する。

<!--ref:lattice-theta-poincare#def-47-2|第{n}章 定義 {n}.2-->[第47章 定義 47.2](./ch47-lattice-theta-and-poincare-series.md#def-47-2)<!--/ref-->および<!--ref:algebraic-automorphic-forms#def-49-3|第{n}章 定義 {n}.3-->[第49章 定義 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#def-49-3)<!--/ref-->の通り、本書の内積は一貫して第$1$変数が反線形・第$2$変数が線形である。この規約のもとで$L$と$L^*$をともに$\mathbb{C}$-線形写像とし、かつ随伴関係$\langle g, Lf\rangle_\nu = \langle L^* g, f\rangle_\mu$を成り立たせるため、逆向きリフトの核には複素共役が付く<!--mn:mn-52-1-->。

::: margin mn-52-1 | 随伴関係と共役の位置 | 逆向きリフトの核には複素共役が付く
$L$も$L^*$も$\mathbb{C}$-線形写像として定義されます。$\langle g, Lf\rangle_\nu$では核$K_{ji}$に共役は掛かりませんが、$\langle L^* g, f\rangle_\mu$では第$1$変数$(L^* g)_i$全体に共役が掛かるため、$\overline{(L^* g)_i}$の核が$\overline{\overline{K_{ji}}} = K_{ji}$に戻るように$L^*$側の核へ$\overline{K_{ji}}$を入れておきます。
:::

冒頭の例を手計算して、係数と複素共役の働きを確かめよう。$I = J = \{1, 2\}$とし、$\mu = \bigl(\frac{1}{16}, \frac{1}{8}\bigr)$、$\nu = \bigl(1, \frac{1}{2}\bigr)$、核とベクトルを

$$
\begin{aligned}
K &= \begin{pmatrix} 1 & i \\ 2 & 1 - i \end{pmatrix}, \\
f &= \begin{pmatrix} 2 \\ -1 \end{pmatrix}, \qquad
g = \begin{pmatrix} 1 \\ i \end{pmatrix}
\end{aligned}
$$

とおく。まず順方向リフト$Lf$を計算すると、

$$
\begin{aligned}
(Lf)_1
&= \frac{1}{16}\cdot 1\cdot 2 + \frac{1}{8}\cdot i\cdot(-1)
= \frac{1 - i}{8}, \\
(Lf)_2
&= \frac{1}{16}\cdot 2\cdot 2 + \frac{1}{8}(1 - i)(-1)
= \frac{1 + i}{8}
\end{aligned}
$$

を得る。したがって$\nu$-内積の左辺$\langle g, Lf\rangle_\nu$は

$$
\begin{aligned}
\langle g, Lf\rangle_\nu
&= 1\cdot\overline{1}\cdot\frac{1 - i}{8}
+ \frac{1}{2}\cdot\overline{i}\cdot\frac{1 + i}{8} \\
&= \frac{1 - i}{8} + \frac{-i(1 + i)}{16} \\
&= \frac{2 - 2i + 1 - i}{16}
= \frac{3(1 - i)}{16}
\end{aligned}
$$

となる。次に逆向きリフト$L^* g$では$\overline{K_{ji}}$を用いるので、

$$
\begin{aligned}
(L^* g)_1
&= 1\cdot 1\cdot 1 + \frac{1}{2}\cdot 2\cdot i
= 1 + i, \\
(L^* g)_2
&= 1\cdot(-i)\cdot 1 + \frac{1}{2}(1 + i)i
= -\frac{1 + i}{2}
\end{aligned}
$$

となり、$\mu$-内積の右辺$\langle L^* g, f\rangle_\mu$を計算すると

$$
\begin{aligned}
\langle L^* g, f\rangle_\mu
&= \frac{1}{16}\,\overline{1 + i}\cdot 2
+ \frac{1}{8}\,\overline{\left(-\frac{1 + i}{2}\right)}\cdot(-1) \\
&= \frac{2(1 - i)}{16} + \frac{1 - i}{16}
= \frac{3(1 - i)}{16}
\end{aligned}
$$

となって両辺が一致する。一方、$L^*$の定義で核の複素共役を落として$(\widetilde{L}g)_i := \sum_{j \in J}\nu_j K_{ji} g_j$と誤ると、

$$
\begin{aligned}
(\widetilde{L}g)_1 &= 1 + i, \\
(\widetilde{L}g)_2 &= i + \frac{1}{2}(1 - i)i = \frac{1 + 3i}{2}, \\
\langle \widetilde{L}g, f\rangle_\mu
&= \frac{2(1 - i)}{16} - \frac{1 - 3i}{16}
= \frac{1 + i}{16} \ne \frac{3(1 - i)}{16}
\end{aligned}
$$

のように一般には一致が崩れる。実数値核では見えにくい共役の役割が、複素数の核では直ちに現れる。

### 多段合成の順序反転とリース表現

この随伴関係と多段合成の順序反転、および連続商積分による写像を定義する土台となる有限次元空間のリース表現を、まとめて証明しよう。

<a id="thm-52-1"></a>
> **定理 52.1（有限重み付き空間の随伴恒等式・合成の順序反転とリース表現定理）**
> 定義 52.1の重み付き有限次元空間に対して次が成り立つ。
>
> 1. **正定値エルミート性と随伴恒等式**
>    $\langle \cdot, \cdot\rangle_\mu$および$\langle \cdot, \cdot\rangle_\nu$はそれぞれ$\mathbb{C}^I,\ \mathbb{C}^J$上の正定値エルミート内積であり、任意の$f \in \mathbb{C}^I$と$g \in \mathbb{C}^J$に対して
>
>    $$
>    \langle g, Lf\rangle_\nu = \langle L^* g, f\rangle_\mu \tag{52.2}
>    $$
>
>    が成り立つ。さらに(52.2)を全$f, g$で満たす写像$L^*\colon \mathbb{C}^J \to \mathbb{C}^I$は(52.1)によってただ$1$つに定まる。
> 2. **多段合成の順序反転**
>    有限重み付き集合の列$(I_0, \mu^{(0)}), (I_1, \mu^{(1)}), \dots, (I_m, \mu^{(m)})$（$m \in \mathbb{N},\ m \ge 1$）と各段の核リフト$L_s\colon \mathbb{C}^{I_{s-1}} \to \mathbb{C}^{I_s}$（$1 \le s \le m$）に対し、合成写像$L_{\mathrm{comp}} := L_m \circ \cdots \circ L_1$の随伴は
>
>    $$
>    (L_m \circ \cdots \circ L_1)^* = L_1^* \circ \cdots \circ L_m^*
>    $$
>
>    と順序が反転する。
> 3. **有限次元正定値エルミート空間のリース表現**
>    $(V, \langle \cdot, \cdot\rangle_V)$を有限次元複素ベクトル空間上の任意の正定値エルミート内積空間（とくに$(\mathbb{C}^J, \langle \cdot, \cdot\rangle_\nu)$）とし、$\Lambda\colon V \to \mathbb{C}$を反線形汎関数、すなわち任意の$a, b \in \mathbb{C}$と$v_1, v_2 \in V$で$\Lambda(a v_1 + b v_2) = \overline{a}\Lambda(v_1) + \overline{b}\Lambda(v_2)$を満たす写像とする。このとき、すべての$v \in V$に対して$\Lambda(v) = \langle v, h\rangle_V$を満たす元$h \in V$がただ$1$つ存在する。とくに$V = \mathbb{C}^J$のとき、第$j$標準基底ベクトルを$e_j$とおけば$h_j = \nu_j^{-1}\Lambda(e_j)$である。

**証明.** **(1)** 任意の$f, f', f'' \in \mathbb{C}^I$と$a, b \in \mathbb{C}$に対し、第$1$変数の共役線形性・第$2$変数の線形性・エルミート対称性$\overline{\langle f', f\rangle_\mu} = \langle f, f'\rangle_\mu$は和の各項$\mu_i\overline{f'_i}f_i$から直ちに従う。また$\mu_i > 0$ゆえ$\langle f, f\rangle_\mu = \sum_{i \in I}\mu_i\lvert f_i\rvert^2 \ge 0$であり、等号は全$i$で$f_i = 0$のときに限られる。$\langle \cdot, \cdot\rangle_\nu$も同様である。

随伴恒等式(52.2)は有限和の順序交換により

$$
\begin{aligned}
\langle g, Lf\rangle_\nu
&= \sum_{j \in J}\nu_j\,\overline{g_j}\left(\sum_{i \in I}\mu_i K_{ji} f_i\right) \\
&= \sum_{i \in I}\mu_i\left(\sum_{j \in J}\nu_j K_{ji}\,\overline{g_j}\right)f_i \\
&= \sum_{i \in I}\mu_i\,\overline{\left(\sum_{j \in J}\nu_j\,\overline{K_{ji}}\,g_j\right)}\,f_i \\
&= \langle L^* g, f\rangle_\mu
\end{aligned}
$$

と計算される。別の写像$M\colon \mathbb{C}^J \to \mathbb{C}^I$も全$f, g$で$\langle Mg, f\rangle_\mu = \langle g, Lf\rangle_\nu$を満たすなら$\langle Mg - L^* g, f\rangle_\mu = 0$となり、$f = Mg - L^* g$を代入して正定値性から$Mg = L^* g$を得る（一意性）。

**(2)** $m = 1$では自明である。$m \ge 2$のとき$m - 1$段で成立を仮定し、$U := L_{m-1} \circ \cdots \circ L_1$とおくと、任意の$f \in \mathbb{C}^{I_0}$と$g \in \mathbb{C}^{I_m}$に対して(1)と帰納仮定から

$$
\begin{aligned}
\langle g, (L_m \circ U)f\rangle_{\mu^{(m)}}
&= \langle L_m^* g, U f\rangle_{\mu^{(m-1)}} \\
&= \langle U^*(L_m^* g), f\rangle_{\mu^{(0)}} \\
&= \bigl\langle (L_1^* \circ \cdots \circ L_m^*)g, f\bigr\rangle_{\mu^{(0)}}
\end{aligned}
$$

を得る。(1)の一意性より$(L_m \circ \cdots \circ L_1)^* = L_1^* \circ \cdots \circ L_m^*$である。

**(3)** 一意性は(1)と同様に$\langle v, h - h'\rangle_V = 0$へ$v = h - h'$を代入して従う。存在については、$\dim_{\mathbb{C}} V = 0$では$h = 0$が成り立つ。

$d := \dim_{\mathbb{C}} V \ge 1$のとき、正規直交基底$(u_1, \dots, u_d)$の存在を確かめよう。任意の非零元$v \in V \setminus \{0\}$に対して正定値性から$\lVert v\rVert_V := \sqrt{\langle v, v\rangle_V} > 0$である。基底$(v_1, \dots, v_d)$から$v_1 \ne 0$ゆえ$u_1 := \lVert v_1\rVert_V^{-1}v_1$とおくと、$\operatorname{Span}_{\mathbb{C}}(u_1) = \operatorname{Span}_{\mathbb{C}}(v_1)$を張る正規直交系を得る。帰納的に$2 \le s \le d$に対し、$u_1, \dots, u_{s-1}$が$v_1, \dots, v_{s-1}$と同じ部分空間を張る正規直交系であるとき、

$$
w_s := v_s - \sum_{r=1}^{s-1}\langle u_r, v_s\rangle_V u_r
$$

とおく。$\sum_{r=1}^{s-1}\langle u_r, v_s\rangle_V u_r \in \operatorname{Span}_{\mathbb{C}}(v_1, \dots, v_{s-1})$であり、$v_1, \dots, v_d$は線形独立ゆえ$w_s \ne 0$（したがって$\lVert w_s\rVert_V > 0$）である。さらに任意の$r < s$について

$$
\langle u_r, w_s\rangle_V
= \langle u_r, v_s\rangle_V - \sum_{k=1}^{s-1}\langle u_k, v_s\rangle_V\langle u_r, u_k\rangle_V
= \langle u_r, v_s\rangle_V - \langle u_r, v_s\rangle_V
= 0
$$

となるから、$u_s := \lVert w_s\rVert_V^{-1}w_s$を加えれば$u_1, \dots, u_s$は$v_1, \dots, v_s$と同じ空間を張る正規直交系となる。こうして正規直交基底$(u_1, \dots, u_d)$が得られる。

そこで$h := \sum_{s=1}^d \Lambda(u_s)u_s \in V$とおくと、任意の$v = \sum_{s=1}^d c_s u_s \in V$に対し$\Lambda$の反線形性と$\langle \cdot, \cdot\rangle_V$の正規直交性から

$$
\begin{aligned}
\Lambda(v)
&= \sum_{s=1}^d \overline{c_s}\,\Lambda(u_s) \\
&= \left\langle \sum_{s=1}^d c_s u_s,\, \sum_{r=1}^d \Lambda(u_r)u_r\right\rangle_V \\
&= \langle v, h\rangle_V
\end{aligned}
$$

が従う。とくに$V = \mathbb{C}^J$で$v = e_j$を代入すれば$\Lambda(e_j) = \langle e_j, h\rangle_\nu = \nu_j h_j$ゆえ$h_j = \nu_j^{-1}\Lambda(e_j)$である。$\blacksquare$

定理 52.1 (2), (3)を短い例で検算しよう。$I_0 = I_1 = \{1, 2\},\ I_2 = \{1\}$に重み$\mu^{(0)} = (1, \frac{1}{2}),\ \mu^{(1)} = (\frac{1}{3}, 1),\ \mu^{(2)} = (2)$を定め、核とベクトルを

$$
\begin{aligned}
K^{(1)} &= \begin{pmatrix} 1 & i \\ 0 & 2 \end{pmatrix}, &
K^{(2)} &= \begin{pmatrix} 3 & -i \end{pmatrix}, \\
f &= \begin{pmatrix} 1 \\ 2 \end{pmatrix}, &
h &= (i)
\end{aligned}
$$

とおく。順方向は$L_1 f = {}^t(1 + i, 2)$から$(L_2 \circ L_1)f = (1 - i)$となり、逆方向は$L_2^* h = {}^t(6i, -2)$から$(L_1^* \circ L_2^*)h = {}^t(2i, -2)$となる。両者の内積を計算すると

$$
\begin{aligned}
\langle h, (L_2 \circ L_1)f\rangle_{\mu^{(2)}}
&= 2\,\overline{i}\,(1 - i) = -2 - 2i, \\
\bigl\langle (L_1^* \circ L_2^*)h, f\bigr\rangle_{\mu^{(0)}}
&= 1(-2i)\cdot 1 + \frac{1}{2}(-2)\cdot 2 = -2 - 2i
\end{aligned}
$$

となって一致する。

また重み$\mu = \bigl(\frac{1}{16}, \frac{1}{8}\bigr)$の$(\mathbb{C}^2, \langle \cdot, \cdot\rangle_\mu)$上で反線形汎関数$\Lambda(v) := \overline{v_1} + i\overline{v_2}$をとると、$\Lambda(e_1) = 1,\ \Lambda(e_2) = i$に各重みの逆数を掛けて表現ベクトル$h = {}^t(16, 8i)$が定まる。

定理 52.1 の計算では添字集合が有限であったため二重和の順序交換は無条件に成り立った。しかし保型形式では、内積や周期が連続商空間上の積分として与えられるため、積分の収束や順序交換はこの有限和模型とは別に保証が必要になる。次節では有限集合上で「制限」と「同じ核に由来する逆向きリフト」がどう噛み合うかを確かめ、続いて<!--ref:seesaw-theta-chains#sec-52-3|§{n}.3-->[§52.3](#sec-52-3)<!--/ref-->でシンプレクティック空間上の双対対とシーソー原理へ移る。

---

<a id="sec-52-2"></a>
## §52.2 制限・拡張と有限シーソー恒等式

::: prereq
### 有限重み付き空間の随伴恒等式 | <!--ref:seesaw-theta-chains#def-52-1|§{n}.1 定義 {n}.1-->[§52.1 定義 52.1](#def-52-1)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-52-1|定理 {n}.1-->[定理 52.1](#thm-52-1)<!--/ref-->
有限重み付き内積、核リフトと逆向きリフトの随伴恒等式。
:::

### 有限重み付き集合における制限・拡張の模型

大きな空間$G'$へ送った形式を部分集合$H'$へ制限する操作は、逆向きの核による$H' \to G$リフトの$H$への制限と内積でどのように釣り合うだろうか。まず有限集合の模型でこの関係を確かめよう。

空でない有限重み付き集合$(G, \mu_G),\ (G', \nu_{G'})$と、空でない部分集合$H \subseteq G,\ H' \subseteq G'$をとる。一般の群の商積分で起こるように、部分集合側にも独自の正の重み$\mu_H \in \mathbb{R}_{>0}^H,\ \nu_{H'} \in \mathbb{R}_{>0}^{H'}$を許す。制限写像$\operatorname{Res}_H^G\colon \mathbb{C}^G \to \mathbb{C}^H$を$(\operatorname{Res}_H^G F)_h := F_h$（$h \in H$）で定め、重み補正つきの拡張写像$\operatorname{Ext}_H^G\colon \mathbb{C}^H \to \mathbb{C}^G$を

$$
(\operatorname{Ext}_H^G f_H)_g := \begin{cases}
\dfrac{\mu_{H, g}}{\mu_{G, g}}\,f_H(g) & (g \in H), \\[1.2ex]
0 & (g \notin H)
\end{cases}
$$

と定義する（$\mu_H = \mu_G|_H$では$H$の外を$0$で埋める零拡張に一致する）。同様に$\operatorname{Res}_{H'}^{G'},\ \operatorname{Ext}_{H'}^{G'}$も定める。次の命題では記述を簡潔にする便宜上、大きな空間$G' \times G$上の$1$つの核$\Theta$を置いているが、実際にすべての試験関数で等式が成り立つ<!--mn:mn-52-2-->ための必要十分条件は二つの核が共通領域$H' \times H$上で一致することである。

::: margin mn-52-2 | 二つの核の一致条件 | 実際にすべての試験関数で等式が成り立つ
左辺の写像に必要なのは$G' \times H$上の核$K^{(1)}$、右辺に必要なのは$H' \times G$上の核$K^{(2)}$です。すべての$f_H, f_{H'}$で内積等式が成り立つための必要十分条件は$H' \times H$上で$K^{(1)} = K^{(2)}$となることであり、大きな空間$G' \times G$上に単一の核があることは必須ではありません（<!--ex:seesaw-theta-chains#exr-52-2|問題 {n}.2-->[問題 52.2](../exercises/ex52.md#exr-52-2)<!--/ex-->）。
:::

<a id="prop-52-1"></a>
> **命題 52.1（有限集合上の制限・拡張の随伴とシーソー恒等式）**
> $(G, \mu_G),\ (G', \nu_{G'})$および部分集合$(H, \mu_H),\ (H', \nu_{H'})$に対し、便宜上$1$つの核$\Theta = (\Theta_{g', g}) \in \mathbb{C}^{G' \times G}$を固定する。$H$から$G'$への順方向リフト$\Theta_{H \to G'}\colon \mathbb{C}^H \to \mathbb{C}^{G'}$と、$H'$から$G$への逆向きリフト$\Theta^*_{H' \to G}\colon \mathbb{C}^{H'} \to \mathbb{C}^G$を
>
> $$
> \begin{aligned}
> \Theta_{H \to G'}(f_H)_{g'} &:= \sum_{h \in H} \mu_{H, h}\,\Theta_{g', h}\,f_H(h) \qquad (g' \in G'), \\
> \Theta^*_{H' \to G}(f_{H'})_g &:= \sum_{h' \in H'} \nu_{H', h'}\,\overline{\Theta_{h', g}}\,f_{H'}(h') \qquad (g \in G)
> \end{aligned}
> $$
>
> と定めると、次が成り立つ。
>
> 1. **制限と拡張の随伴関係**
>    任意の$f_H \in \mathbb{C}^H$と$F \in \mathbb{C}^G$に対し
>
>    $$
>    \langle f_H, \operatorname{Res}_H^G F\rangle_{\mu_H} = \langle \operatorname{Ext}_H^G f_H, F\rangle_{\mu_G}
>    $$
>
>    が成り立つ（$\mathbb{C}^{H'}, \mathbb{C}^{G'}$でも同様）。
> 2. **有限シーソー恒等式**
>    任意の$f_H \in \mathbb{C}^H$および$f_{H'} \in \mathbb{C}^{H'}$に対して
>
>    $$
>    \bigl\langle f_{H'},\, \operatorname{Res}_{H'}^{G'}\bigl(\Theta_{H \to G'}(f_H)\bigr)\bigr\rangle_{\nu_{H'}}
>    = \bigl\langle \operatorname{Res}_H^G\bigl(\Theta^*_{H' \to G}(f_{H'})\bigr),\, f_H\bigr\rangle_{\mu_H} \tag{52.3}
>    $$
>
>    が成り立ち、両辺は小集合上の二重和
>
>    $$
>    \sum_{h \in H}\sum_{h' \in H'}\mu_{H, h}\nu_{H', h'}\,\overline{f_{H'}(h')}\,\Theta_{h', h}\,f_H(h)
>    $$
>
>    に等しい。

**証明.** **(1)** $\operatorname{Ext}_H^G f_H$が$H$の外で$0$であり、$g = h \in H$で$\mu_{G, h}(\mu_{H, h}/\mu_{G, h}) = \mu_{H, h}$となるため、

$$
\begin{aligned}
\langle \operatorname{Ext}_H^G f_H, F\rangle_{\mu_G}
&= \sum_{h \in H}\mu_{G, h}\,\overline{\left(\frac{\mu_{H, h}}{\mu_{G, h}}f_H(h)\right)}\,F_h \\
&= \sum_{h \in H}\mu_{H, h}\,\overline{f_H(h)}\,(\operatorname{Res}_H^G F)_h \\
&= \langle f_H, \operatorname{Res}_H^G F\rangle_{\mu_H}
\end{aligned}
$$

を得る。

**(2)** 核$\Theta$が定める全体の写像$L_\Theta\colon \mathbb{C}^G \to \mathbb{C}^{G'}$と$L_\Theta^*\colon \mathbb{C}^{G'} \to \mathbb{C}^G$をとると、$g' \in G'$で

$$
(L_\Theta(\operatorname{Ext}_H^G f_H))_{g'}
= \sum_{h \in H}\mu_{G, h}\Theta_{g', h}\frac{\mu_{H, h}}{\mu_{G, h}}f_H(h)
= \Theta_{H \to G'}(f_H)_{g'}
$$

であり、同様に$L_\Theta^*(\operatorname{Ext}_{H'}^{G'} f_{H'}) = \Theta^*_{H' \to G}(f_{H'})$となる。よって(1)と<!--ref:seesaw-theta-chains#thm-52-1|定理 {n}.1-->[定理 52.1](#thm-52-1)<!--/ref--> (1)を続けて用いれば

$$
\begin{aligned}
\bigl\langle f_{H'},\, \operatorname{Res}_{H'}^{G'}\bigl(\Theta_{H \to G'}(f_H)\bigr)\bigr\rangle_{\nu_{H'}}
&= \bigl\langle \operatorname{Ext}_{H'}^{G'} f_{H'},\, L_\Theta(\operatorname{Ext}_H^G f_H)\bigr\rangle_{\nu_{G'}} \\
&= \bigl\langle L_\Theta^*(\operatorname{Ext}_{H'}^{G'} f_{H'}),\, \operatorname{Ext}_H^G f_H\bigr\rangle_{\mu_G} \\
&= \bigl\langle \operatorname{Res}_H^G\bigl(\Theta^*_{H' \to G}(f_{H'})\bigr),\, f_H\bigr\rangle_{\mu_H}
\end{aligned}
$$

が従う。また定義を直接展開しても

$$
\bigl\langle f_{H'},\, \operatorname{Res}_{H'}^{G'}\bigl(\Theta_{H \to G'}(f_H)\bigr)\bigr\rangle_{\nu_{H'}}
= \sum_{h' \in H'}\sum_{h \in H}\mu_{H, h}\nu_{H', h'}\,\overline{f_{H'}(h')}\,\Theta_{h', h}\,f_H(h)
$$

となり、同じ二重和を介して右辺にも一致する。$\blacksquare$

より一般に、順方向リフトを$G' \times H$上の核$K^{(1)}$、逆向きリフトを$H' \times G$上の核$K^{(2)}$で定めたとき、すべての$f_H \in \mathbb{C}^H,\ f_{H'} \in \mathbb{C}^{H'}$で等式(52.3)が成り立つための必要十分条件は、$H' \times H$上で$K^{(1)}_{h', h} = K^{(2)}_{h', h}$が一致することである（十分性は上の二重和展開そのものであり、必要性は標準基底$f_H = e_h,\ f_{H'} = e_{h'}$を代入して$\mu_{H, h}\nu_{H', h'} > 0$で割ることで直ちに得られる）。

<!--ref:seesaw-theta-chains#sec-52-1|§{n}.1-->[§52.1](#sec-52-1)<!--/ref-->の$K = \begin{pmatrix} 1 & i \\ 2 & 1 - i \end{pmatrix}$で$G = G' = \{1, 2\},\ H = \{1\},\ H' = \{2\}$（$\mu_H = (\frac{1}{16}),\ \nu_{H'} = (\frac{1}{2})$）、$f_H = (2),\ f_{H'} = (i)$をとると、左辺も右辺も$-\frac{i}{8}$で一致する。一方、右側に$H' \times H$の成分を変えた核$K^{(2)} = \begin{pmatrix} 1 & i \\ 0 & 1 - i \end{pmatrix}$を用いると、右辺が$0 \ne -\frac{i}{8}$となり等式が成り立たない組が現れる。

---

<a id="sec-52-3"></a>
## §52.3 シンプレクティック空間と双対対

::: prereq
### CM体の内在的複素共役と相対トレース | <!--ref:cm-fields-inert-primes#def-43-3|第{n}章 定義 {n}.3-->[第43章 定義 43.3](./ch43-cm-fields-and-inert-primes.md#def-43-3)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->
総実体$F = E^+$上のCM拡大$E/F$と内在的複素共役$\tau_E$（$\operatorname{Tr}_{E/F}(z) = z + \tau_E(z)$）。

### CM体上のエルミート形式・グラム行列とユニタリ群 | <!--ref:hermitian-lattices#def-48-1|第{n}章 定義 {n}.1-->[第48章 定義 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-1)<!--/ref-->
第$1$変数$\tau_E$-反線形・第$2$変数$E$-線形のエルミート形式、グラム行列、およびユニタリ群$\mathrm{U}(V)$。

### 有限集合上の制限・拡張とシーソー恒等式 | <!--ref:seesaw-theta-chains#prop-52-1|§{n}.2 命題 {n}.1-->[§52.2 命題 52.1](#prop-52-1)<!--/ref-->
制限と重み補正つき拡張の随伴関係、および共通領域上の核の一致による有限シーソー恒等式。
:::

### シンプレクティック空間とエルミート空間のテンソル積

この有限和の仕組みを保型形式の世界へ移す舞台がシンプレクティック群と**双対対**である。必要な定義を整理しよう。

<a id="def-52-2"></a>
> **定義 52.2（シンプレクティック空間・シンプレクティック群と双対対）**
> 標数$2$でない体$F_0$上の有限次元ベクトル空間$\mathbb{W}$を考える（以下、双対対を扱う際は$\operatorname{char}(F_0) = 0$とする）。
>
> 1. **シンプレクティック空間とシンプレクティック群**
>    双線形形式$B\colon \mathbb{W} \times \mathbb{W} \to F_0$が交代的（すべての$w \in \mathbb{W}$で$B(w, w) = 0$、したがって$B(w_1, w_2) = -B(w_2, w_1)$）かつ非退化であるとき、$(\mathbb{W}, B)$を**シンプレクティック空間**（symplectic space）という。この形式を保つ線形同型群
>
>    $$
>    \mathrm{Sp}(\mathbb{W}) := \bigl\{g \in \mathrm{GL}(\mathbb{W}) : \forall w_1, w_2 \in \mathbb{W},\ B(g w_1, g w_2) = B(w_1, w_2)\bigr\}
>    $$
>
>    を**シンプレクティック群**（symplectic group）という。
> 2. **双対対（dual reductive pair）**
>    $\mathrm{Sp}(\mathbb{W})$の二つの簡約部分群$G, G'$が互いに相手全体の中心化群であるとき、すなわち
>
>    $$
>    \begin{aligned}
>    Z_{\mathrm{Sp}(\mathbb{W})}(G) &:= \{h \in \mathrm{Sp}(\mathbb{W}) : hg = gh\ (\forall g \in G)\} = G', \\
>    Z_{\mathrm{Sp}(\mathbb{W})}(G') &= G
>    \end{aligned}
>    $$
>
>    を満たすとき、組$(G, G')$を**双対対**（または簡約双対対、dual reductive pair）という。ここで簡約部分群とは、本章では標数$0$の体$F_0$上の代数群であって、代数閉包$\overline{F_0}$上で連結正規なユニポテント部分群が自明群のみであるものを指す（一般の代数群の構造論は以下では用いない）。

シンプレクティック空間$(\mathbb{W}, B)$が標準基底をもつことと次元が偶数になることを確かめよう。$\mathbb{W} = \{0\}$なら$n = 0$である。$\mathbb{W} \ne \{0\}$のとき、非零元$u \in \mathbb{W} \setminus \{0\}$に対して$B$の非退化性から$B(u, v) \ne 0$なる元があり、スカラー倍して$B(u, v) = 1$となる$v \in \mathbb{W}$を選べる。交代性$B(u, u) = 0$と$B(u, v) = 1$より$u, v$は線形独立であり、$P := \operatorname{Span}_{F_0}(u, v)$は$2$次元部分空間をなす。直交補空間を$P^\perp := \{w \in \mathbb{W} : B(w, u) = B(w, v) = 0\}$とおき、任意の$x \in \mathbb{W}$に対して

$$
\pi(x) := B(x, v)u - B(x, u)v \in P
$$

を定めると、$B(\pi(x), u) = B(x, u)$および$B(\pi(x), v) = B(x, v)$となるため$x - \pi(x) \in P^\perp$である。また$x \in P \cap P^\perp$なら$\pi(x) = 0$かつ$x = a u + b v$に対し$a = B(x, v) = 0,\ b = -B(x, u) = 0$ゆえ$x = 0$となり、直和分解$\mathbb{W} = P \oplus P^\perp$を得る。さらに$w \in P^\perp$がすべての$w' \in P^\perp$と$B(w, w') = 0$を満たせば$P$とも直交するため$\mathbb{W}$全体と直交し、$B$の非退化性から$w = 0$、すなわち$B|_{P^\perp \times P^\perp}$も非退化である。

よって$\dim_{F_0}\mathbb{W}$に関する帰納法により、$\dim_{F_0}\mathbb{W} = 2n$（偶数）であり、標準基底$(u_1, \dots, u_n, v_1, \dots, v_n)$（$B(u_i, v_j) = \delta_{ij},\ B(u_i, u_j) = B(v_i, v_j) = 0$）に関して$B$の表現行列は$J_{2n} := \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix}$となる。とくに$n = 1$（$J_2 = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$）では、任意の$g = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in M_2(F_0)$に対して

$$
{}^t g J_2 g
= \begin{pmatrix} a & c \\ b & d \end{pmatrix} \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} \begin{pmatrix} a & b \\ c & d \end{pmatrix}
= (\det g) J_2
$$

が成り立つから、${}^t g J_2 g = J_2 \iff \det g = 1$、すなわち$\mathrm{Sp}_2(F_0) = \mathrm{SL}_2(F_0)$に一致する。

次にCM拡大とエルミート空間のテンソル積からシンプレクティック空間を作る。総実体$F$上のCM拡大$E/F$（内在的複素共役を$\overline{z} := \tau_E(z)$と書き、相対トレースは$\operatorname{Tr}_{E/F}(z) = z + \overline{z} \in F$）と、正の次元$\dim_E V \ge 1,\ \dim_E V' \ge 1$をもつ$E$上の非退化エルミート空間$(V, h_V),\ (V', h_{V'})$（第$1$変数$\tau_E$-反線形・第$2$変数$E$-線形）をとる。テンソル積空間$\mathbb{W} := V \otimes_E V'$上には、純テンソルに対して

$$
h(v_1 \otimes v'_1,\ v_2 \otimes v'_2) := h_V(v_1, v_2)\,h_{V'}(v'_1, v'_2)
$$

を満たすエルミート形式$h\colon \mathbb{W} \times \mathbb{W} \to E$が定まる。実際、$V, V'$の$E$-基底に関するグラム行列を$H_V, H_{V'}$（ともに正則）とすれば、積基底に関する$h$のグラム行列はテンソル積$H_V \otimes H_{V'}$となり、逆行列$H_V^{-1} \otimes H_{V'}^{-1}$をもつから$h$は非退化である。

さらに$\overline{\delta} = -\delta \ne 0$を満たす元$\delta \in E^\times$を$1$つ固定する（任意の$z \in E \setminus F$をとれば$\overline{z} \ne z$ゆえ$\delta := z - \overline{z}$はこの条件を満たす。たとえば$E = \mathbb{Q}(\sqrt{-d})$では$\delta = \sqrt{-d}$ととれる）。$\mathbb{W}$をスカラー制限により$F$-ベクトル空間と見て

$$
B(x, y) := \operatorname{Tr}_{E/F}\bigl(\delta\,h(x, y)\bigr) \qquad (x, y \in \mathbb{W})
$$

と定める（ここで単に$\operatorname{Tr}_{E/F}(h(x, y))$の虚部をとろうとしても、$\operatorname{Tr}_{E/F}$の値は総実体$F$に入るため「虚部」は$0$になってしまう点に注意する）。この$B$が$F$上のシンプレクティック形式であることを確かめよう。任意の$x \in \mathbb{W}$では$\overline{h(x, x)} = h(x, x)$かつ$\overline{\delta} = -\delta$ゆえ

$$
B(x, x)
= \delta\,h(x, x) + \overline{\delta\,h(x, x)}
= (\delta - \delta)h(x, x)
= 0
$$

と交代的である。また任意の$x \in \mathbb{W} \setminus \{0\}$に対し、$h$の非退化性から$c := h(x, y_0) \ne 0$なる$y_0 \in \mathbb{W}$をとって$y := (c\delta)^{-1} y_0$とおけば、第$2$変数の$E$-線形性から$h(x, y) = c(c\delta)^{-1} = \delta^{-1}$となるため、

$$
B(x, y) = \operatorname{Tr}_{E/F}(1) = 2 \ne 0
$$

を得て非退化性も従う。さらに$g \in \mathrm{U}(V),\ g' \in \mathrm{U}(V')$の作用$g \otimes \operatorname{id}_{V'}$と$\operatorname{id}_V \otimes g'$は純テンソル上で

$$
(g \otimes \operatorname{id}_{V'})(\operatorname{id}_V \otimes g')(v \otimes v')
= g v \otimes g' v'
= (\operatorname{id}_V \otimes g')(g \otimes \operatorname{id}_{V'})(v \otimes v')
$$

と可換であり、それぞれ$h_V, h_{V'}$を保つことから$h$および$B$を不変にするため、$\mathrm{Sp}(\mathbb{W})$内の互いに可換な部分群を与える。なお数体ではなく実素点での$2$次拡大$\mathbb{C}/\mathbb{R}$における最小例として、$V = V' = \mathbb{C}$、$\delta = -\frac{i}{2}$とおくと$B(u_1, u_2) = \operatorname{Im}(\overline{u_1}u_2)$となり、$\mathrm{U}(1)$の実表現$\mathrm{SO}(2) \subset \mathrm{SL}_2(\mathbb{R}) = \mathrm{Sp}_2(\mathbb{R})$については中心化群の一致$Z_{\mathrm{SL}_2(\mathbb{R})}(\mathrm{SO}(2)) = \mathrm{SO}(2)$と簡約性を直接の行列計算で確かめられる（<!--ex:seesaw-theta-chains#exr-52-3|問題 {n}.3-->[問題 52.3](../exercises/ex52.md#exr-52-3)<!--/ex--> (1)）。

保型形式のテータ対応では、このシンプレクティック群$\mathrm{Sp}(\mathbb{W})$の**二重被覆群**（メタプレクティック群；各元の逆像が符号の自由度に対応する$2$点からなる中心拡大）の上に**アンドレ・ヴェイユ**（André Weil [`[Weil1964]`](../references/bibliography.md#bib-weil1964)）が構成した**ヴェイユ表現**を載せる。これは局所体やアデール上のシュワルツ関数空間を保ち、$L^2$空間上でユニタリとなる表現であり、有理点や格子点上の和と合わせて被覆群上の保型的なテータ核を生み出す。**ロジャー・ハウ**（Roger Howe [`[How79]`](../references/bibliography.md#bib-how79)）は双対対$(G, G')$へこの表現を制限し、一方の群の表現と他方の群の表現を対応させる理論を提唱した。

### クドラのシーソー双対対と二つのテータ核

続いて1983年堅田シンポジウムの論集で**スティーヴン・クドラ**（Stephen S. Kudla [`[Kud84]`](../references/bibliography.md#bib-kud84)、序文 p. 244、§1 Definition 1.1・Definition 1.3、および pp. 247–250）は、二つの双対対を交差させる次の定式化を導入した。まず[`[Kud84]`](../references/bibliography.md#bib-kud84) Definition 1.1における**弱い双対対**（weak dual reductive pair）とは、有限拡大$K/k$上のシンプレクティック空間における双対対を基礎体$k$へスカラー制限し、交代形式にトレース$\operatorname{Tr}_{K/k}$を施して得られる$\mathrm{Sp}_k(\mathbb{W})$内の簡約部分群の組をいう。同論文 Definition 1.3（p. 249 図式 (1.13)）は、同一のシンプレクティック空間内に縦の包含関係$G \supseteq H$と$G' \supseteq H'$をもち、斜めの組$(G, H')$および$(H, G')$がともに弱い双対対をなす次の交差図式（**シーソー双対対**）を定める：

$$
\begin{array}{ccc}
G & & G' \\
\lvert & \times & \rvert \\
H & & H'
\end{array}
$$

ここで[`[Kud84]`](../references/bibliography.md#bib-kud84) pp. 247, 249 の式 (1.7)–(1.10), (1.13)–(1.14) の記号と規約を正確に確認しよう。クドラの論文では内積を$(a, b) = \int a\,\overline{b}$（第$1$変数線形・第$2$変数反線形）と定める。記号$[H], [H']$は尖点形式を積分する$H, H'$のアデール商空間（有理点群による商に被覆や中心の商を合わせた領域の略記）を表す。被覆群上の尖点形式$f, f'$（中心指標の整合条件のもとで被積分関数が$[H], [H']$へ降り、不変商測度$dh, dh'$に関して積分可能）とシュワルツ試験関数$\varphi$に対し、前向きリフト$\Theta_\varphi(f)$と逆向きリフト$\Theta_\varphi^\vee(f')$は

$$
\begin{aligned}
\Theta_\varphi(f)(g') &:= \int_{[H]} f(h)\,\theta_\varphi(h, g')\,dh, \\
\Theta_\varphi^\vee(f')(g) &:= \int_{[H']} f'(h')\,\overline{\theta_\varphi(g, h')}\,dh'
\end{aligned}
$$

で与えられる（原論文では$\Theta_\varphi^\vee$を$\Theta$記号の上にバーを付して表すが、出力全体の共役$\overline{\Theta_\varphi(f')}$ではなく核に共役$\overline{\theta_\varphi}$を入れた$\mathbb{C}$-線形なリフトである）。尖点収束条件のもとで積分順序を交換すれば（[`[Kud84]`](../references/bibliography.md#bib-kud84) p. 249 式 (1.14)）、

$$
\begin{aligned}
\bigl(\Theta_\varphi(f)|_{H'},\, f'\bigr)_{H'}
&= \iint_{[H] \times [H']} f(h)\,\theta_\varphi(h, h')\,\overline{f'(h')}\,dh\,dh' \\
&= \bigl(f,\, \Theta_\varphi^\vee(f')|_H\bigr)_H
\end{aligned}
$$

が成り立つ。本書（<!--ref:seesaw-theta-chains#prop-52-1|命題 {n}.1-->[命題 52.1](#prop-52-1)<!--/ref-->）は内積の$2$変数の順序だけを入れ替えた第$2$変数線形規約$\langle b, a\rangle = (a, b)$を採っており、順方向・逆向きの核に共役を置く位置自体は原論文と一致している。

とくに[`[Kud84]`](../references/bibliography.md#bib-kud84) pp. 249–250 (1.15)–(1.16) で強調されている通り、可換なのは斜めの組$(G, H')$と$(H, G')$であって$G$と$G'$自体は可換とは限らないため、**大きな積$G \times G'$の上に自然な単一のテータ核$\theta_\varphi(g, g')$が存在するとは限らない**。そうではなく、$H \times G'$上の核と$G \times H'$上の核という二つのテータ核が共通部分$H \times H'$上で一致することが本質であり、まさに有限模型（命題 52.1 直前および<!--ex:seesaw-theta-chains#exr-52-2|問題 {n}.2-->[問題 52.2](../exercises/ex52.md#exr-52-2)<!--/ex--> (2)）で確認した現象の保型版である。

なお上の式は単一段の交差図式と尖点収束条件のもとでの基本形である。次節以降で扱う二本の空間列$X_j, Y_j$（$0 \le j \le m$）では、途中で階数差の符号が反転し、不定値側から始まる多段リフトと非コンパクト商上のベッセル周期が関わるため、許容データのもとで収束と局所因子を精密に追跡した多段の定式化へ進む必要がある。

---

<a id="sec-52-4"></a>
## §52.4 階数・符号と分岐出発形式

::: prereq
### 有限体の乗法群の巡回性 | <!--ref:finite-fields#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref-->
有限体$F$の単元群$F^\times$が位数$\#F - 1$の巡回群であること。

### CM体の内在的複素共役と標準エルミート空間 | <!--ref:cm-fields-inert-primes#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->・<!--ref:cm-theta-behrend#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-cm-theta-and-inert-divisibility.md#def-50-1)<!--/ref-->
CM拡大$E/F$の内在的複素共役$\tau_E$、CM型$\Phi$、および総正定値な標準エルミート空間の設定。

### 総定値ユニタリ群のコンパクト性と代数的保型形式 | <!--ref:algebraic-automorphic-forms#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#def-49-2|定義 {n}.2-->[定義 49.2](./ch49-definite-unitary-and-algebraic-modular-forms.md#def-49-2)<!--/ref-->
実素点でのコンパクト性、二重剰余類の有限性、および代数的保型形式空間の定義。

### 許容データの存在と尺度・分解素数 | <!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->・<!--ref:behrend-iwasawa-tower#thm-51-3|定理 {n}.3-->[定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->
十分大きな自然数$x$に対する許容データ$D$の存在と、尺度$m, r, k, t, a = xb$および分解$M = p_0 p_1 = \alpha\overline{\alpha},\ N = \beta\overline{\beta}$。
:::

### 許容データと空間列 $X_j, Y_j$ の階数・符号

ここからは有限集合の模型を離れ、実際の証明に使う二本の鎖の空間列を固定する。**ルーク・サーナウ**（Luke Sernau [`[Ser26]`](../references/bibliography.md#bib-ser26)）の`New.eventually_exists_data`にあたり、**マイケル・ルビンスタイン**（Michael Rubinstein [`[Rub26]`](../references/bibliography.md#bib-rub26)）の短縮版解説 Step 11 とも照合した<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->により、固定した補助組$P = (q_0, d)$と$0 < \varepsilon < \frac{1}{100}$に対し、十分大きな自然数$x$において具体的な尺度で選んだ許容データ一式$D$（`New.Data`）を$1$つ固定する。

一般の`New.Data`自体に最小の$2$冪・$3$冪が定義されているわけではないが、<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->に従って具体的な尺度で選んだこの$D$では、$m$が$\sqrt{x}$以上の最小の$2$冪（$x \ge 2$より$m$は正の偶数）、$r$が$x^5$以上の最小の$3$冪であり、$k := r + 1 - m > 0$、$t := 5r$が定まっている。また円分CM体$E$（最大総実部分体$F = E^+$）とそのCM型$\Phi$（$f := \#\Phi$）、および相異なる完全分解素数$p_0, p_1, N$の分解$M := p_0 p_1 = \alpha\overline{\alpha}$（$\pi_M = \alpha$）、$N = \beta\overline{\beta}$（`D.piN` $= \beta$）も組として固定されている。

[`[Ser26]`](../references/bibliography.md#bib-ser26)（`X`, `RowIndex`, `Y`, `signsY`, `isStd_spaceY_of_le`）の空間設定に従い、上段と下段のエルミート空間を定めよう。ここでも「エルミート空間」と「そのユニタリ群上の保型形式空間」を明確に区別する。各添字$j \in \{0, 1, \dots, m\}$に対し、上段の$E$上エルミート空間$X_j$は階数

$$
n_j := \operatorname{rank}_E(X_j) = k + j(t + 1) \qquad (0 \le j \le m) \tag{52.4}
$$

をもち、すべての段$0 \le j \le m$で総正定値（標準正定値）である。一方、下段の$E$上エルミート空間$Y_j$は階数$\operatorname{rank}_E(Y_j) = r + jt$をもち、両者の階数差は

$$
n_j - (r + jt) = 1 - m + j \qquad (0 \le j \le m)
$$

となるため、$j = 0$の$1 - m < 0$から$j = m - 1$の$0$を経て、終点$j = m$では$+1$（$Y_m$の階数は$X_m$より$1$小さい$n_m - 1$）へと途中で符号を反転させる。

さらに$Y_j$のエルミート形式の符号（無限素点での対角符号、実埋め込みごとに共通）は、最初の$r$個の基底番号$u \in \{0, 1, \dots, r - 1\}$について$A(u) := \max(u + 1 - k, 0)$とおくとき

$$
\varepsilon_{j, u} := (-1)^{A(u) + \min(A(u),\, j)} \qquad (0 \le u \le r - 1) \tag{52.5}
$$

と定められ、段$j$に応じて追加される残りの$jt$個の基底の符号はすべて$+1$である。

この式を手で分解すると構造が見える。$0 \le u \le k - 1$では$A(u) = 0$ゆえ全段で$\varepsilon_{j, u} = +1$である。一方$k \le u \le r - 1$では（重み尺度$a = xb$と区別して）$c := A(u) = u + 1 - k$とおくと、$c$は$1$から$r - k = m - 1$までを動き、$c \le j$となる項では指数が$2c$（偶数）になって符号$+1$へ切り替わり、$c > j$となる項では$(-1)^{c + j}$が交互に$\pm 1$をとる（一般の負符号数$\lfloor (m - j)/2\rfloor$は<!--ex:seesaw-theta-chains#exr-52-3|問題 {n}.3-->[問題 52.3](../exercises/ex52.md#exr-52-3)<!--/ex--> (2)）。とくに$j = 0$では負符号がちょうど$m/2 \ge 1$個現れて$Y_0$は不定値空間になり、$j = m - 1, m$ではすべての符号が$+1$となって$Y_{m-1}, Y_m$はともに標準正定値空間である。

尺度の式だけを確認するため、<!--ch:behrend-iwasawa-tower-->[第51章](./ch51-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->の参考尺度$x = 5$（許容データの存在条件ではなく単なる尺度代入の例）を当てはめると、$m = 4,\ r = 6561,\ k = 6558,\ t = 32805$となり、負符号の個数は$j = 0, 1, 2, 3, 4$で順に$2, 1, 1, 0, 0$となる。

| 段$j$ | $c = 1$ | $c = 2$ | $c = 3$ | $Y_j$の負符号数 | 空間の定値性 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $0$ | $-1$ | $+1$ | $-1$ | $2$ | 不定値 |
| $1$ | $+1$ | $-1$ | $+1$ | $1$ | 不定値 |
| $2$ | $+1$ | $+1$ | $-1$ | $1$ | 不定値 |
| $3$ | $+1$ | $+1$ | $+1$ | $0$ | 標準正定値 |
| $4$ | $+1$ | $+1$ | $+1$ | $0$ | 標準正定値 |

総正定値な$X_j$（および終点$Y_m$）では、<!--ref:algebraic-automorphic-forms#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-1)<!--/ref-->の通り無限素点のユニタリ群がコンパクトであるため、固定レベルの代数的保型形式は有限個の二重剰余類上の関数に帰着し、内積も有限和で計算できる。これに対し不定値空間$Y_0$では、符号$+1$の基底（$u = 0$）と符号$-1$の基底（$u = k,\ c = 1$）が張るグラム行列$I_{1, 1} = \operatorname{diag}(1, -1)$の$2$次元部分空間上で、任意の実数$\eta \in \mathbb{R}$に対して双曲線ブロック

$$
B(\eta) := \begin{pmatrix} \cosh\eta & \sinh\eta \\ \sinh\eta & \cosh\eta \end{pmatrix}
$$

が$B(\eta)^* I_{1, 1} B(\eta) = I_{1, 1}$を満たす（残りの座標を恒等写像で延長すれば$\mathrm{U}(Y_0)_\infty$の元になり、$\eta \to +\infty$で$\cosh\eta$が非有界となるため、無限素点の群$\mathrm{U}(Y_0)_\infty$は非コンパクトである）。

そのため次節で導入する$Y_0$上の離散系列空間は、指定レベルと無限素点の離散系列型条件に対する[`[Ser26]`](../references/bibliography.md#bib-ser26)の定理によって$\mathbb{C}$上有限次元に抑えられるものの、各元は連続変数の商空間上の関数<!--mn:mn-52-3-->であり、内積や周期は商空間上の連続積分として測られる。

::: margin mn-52-3 | 空間の有限次元性と定義域の違い | 各元は連続変数の商空間上の関数
ベクトル空間として有限次元であることと、有限集合上の重み付き和で表せることとは別です。$Y_0$上の空間は指定レベルと無限素点の離散系列型条件により[`[Ser26]`](../references/bibliography.md#bib-ser26)で有限次元と定められますが、関数自体は連続変数の商空間上で定義されるため、内積や周期には連続積分が必要です。
:::

### 出発形式空間と中心作用の平均射影

次に鎖の左端（$j = 0$）の$X_0$側における出発形式の空間を定めよう。[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.SourceForm`（これを$\mathcal{A}_0(X_0)$と記す）は、$X_0$上でレベル`levelX 0`（$\pi_M = \alpha$に関する主レベル`chosenLevel`に属し、さらに最終行が法$\beta = \mathrm{D.piN}$で$(0, \dots, 0, 1)$に合同という条件を課したコンパクト開部分群）をもち、指定重み表現$W_0$に値をとる代数的保型形式全体の空間である。

ここで素数$N = \beta\overline{\beta}$は$E$で完全分解するため、$\beta$を割る各素点$w \mid \beta$の剰余体は位数$N$をもち、その単元群は位数$N - 1$の巡回群である（<!--ref:finite-fields#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref--> (2)）。[`[Ser26]`](../references/bibliography.md#bib-ser26)の`scalingGenerator`は、$w$（およびユニタリ条件に対応する共役$\overline{w}$）にこの剰余単元生成元から定まる成分を置き、$w$と$\overline{w}$以外のすべての素点では成分が$1$となる有限アデール中心元である。これが中心表現`centralRep`を通じて$\mathcal{A}_0(X_0)$上に定める線形作用素を$Z_w$と書くと、同文献の`centralRep_scalingGenerator_pow_eq_one`より

$$
Z_w^{N - 1} = \operatorname{id}
$$

が成り立つ。

そして`ramifiedSourceForms`（これを$\mathcal{A}_0^{\mathrm{ram}}(X_0)$と記す）は、$\mathcal{A}_0(X_0)$のうち各素点$w \mid \beta$について

$$
\sum_{i=0}^{N-2} Z_w^i \varphi = 0
$$

を満たす部分空間である。この平均射影による条件が何を取り除くかは、有限位数作用素に関する次の補題から直ちに分かる。なお、中心作用の自明成分かどうかということと、より大きな群に関する不変性とは区別する。たとえば中心作用が自明であることだけから形式の$w$における不分岐性は言えない。

<a id="lem-52-1"></a>
> **補題 52.1（有限位数作用の平均射影と分岐部分空間の分解）**
> 複素ベクトル空間$V$上の線形作用素$Z\colon V \to V$が、正整数$d \in \mathbb{N}$に対して$Z^d = \operatorname{id}_V$を満たすとする。平均作用素$P_Z := \frac{1}{d}\sum_{i=0}^{d-1} Z^i$について次が成り立つ。
>
> 1. **べき等性と不変空間への射影**
>    $Z P_Z = P_Z Z = P_Z$かつ$P_Z^2 = P_Z$が成り立ち、$\operatorname{Im}(P_Z) = V^Z := \{v \in V : Zv = v\}$である。
> 2. **固定部分空間と零和部分空間への直和分解**
>    $\ker(P_Z) = \bigl\{v \in V : \sum_{i=0}^{d-1} Z^i v = 0\bigr\}$であり、空間全体は
>
>    $$
>    V = V^Z \oplus \ker(P_Z)
>    $$
>
>    と直和分解される。さらに$V$が正定値エルミート内積$\langle \cdot, \cdot\rangle_V$をもち$Z$がユニタリ作用素（$\langle Z u, Z v\rangle_V = \langle u, v\rangle_V$）ならば、この直和分解は直交直和である。

**証明.** **(1)** $Z^d = \operatorname{id}_V$より、和の添字を$j = i + 1 \bmod d$と移せば

$$
Z P_Z = \frac{1}{d}\sum_{i=0}^{d-1} Z^{i+1} = \frac{1}{d}\sum_{j=0}^{d-1} Z^j = P_Z = P_Z Z
$$

を得る。したがって任意の$v \in V$で

$$
P_Z(P_Z v)
= \frac{1}{d}\sum_{i=0}^{d-1} Z^i(P_Z v)
= \frac{1}{d}\sum_{i=0}^{d-1} P_Z v
= P_Z v
$$

となり$P_Z^2 = P_Z$が成り立つ。また$Z(P_Z v) = P_Z v$より$\operatorname{Im}(P_Z) \subseteq V^Z$であり、逆に$v \in V^Z$なら$P_Z v = \frac{1}{d}\sum_{i=0}^{d-1} v = v$ゆえ$V^Z \subseteq \operatorname{Im}(P_Z)$となる。

**(2)** $d \ge 1$より$P_Z v = 0 \iff \sum_{i=0}^{d-1} Z^i v = 0$である。任意の$v \in V$は$v = P_Z v + (v - P_Z v)$と分解され、$P_Z v \in \operatorname{Im}(P_Z) = V^Z$かつ$P_Z(v - P_Z v) = P_Z v - P_Z^2 v = 0$より$v - P_Z v \in \ker(P_Z)$である。

さらに$v \in V^Z \cap \ker(P_Z)$なら$v = P_Z v = 0$となるので直和分解$V = V^Z \oplus \ker(P_Z)$が従う。$Z$がユニタリなら$Z^{-1} = Z^*$より$\langle Z^i u, v\rangle_V = \langle u, Z^{-i} v\rangle_V$ゆえ$P_Z^* = \frac{1}{d}\sum_{i=0}^{d-1} Z^{d-i} = P_Z$となり、$u \in V^Z,\ w \in \ker(P_Z)$に対して$\langle u, w\rangle_V = \langle P_Z u, w\rangle_V = \langle u, P_Z w\rangle_V = 0$を得る。$\blacksquare$

補題 52.1 を$d = N - 1$の中心作用$Z_w$に適用すると、$\sum_{i=0}^{N-2} Z_w^i \varphi = 0$という条件は、この中心作用$Z_w$の自明成分（不変部分空間$V^{Z_w}$）だけを平均射影で取り除く条件であることが分かる（巡回固有空間への詳しい直交分解は<!--ex:seesaw-theta-chains#exr-52-4|問題 {n}.4-->[問題 52.4](../exercises/ex52.md#exr-52-4)<!--/ex--> (1)）。

---

<a id="sec-52-5"></a>
## §52.5 ベッセル周期とポアンカレ写像

::: prereq
### 有限次元正定値エルミート空間のリース表現 | <!--ref:seesaw-theta-chains#thm-52-1|§{n}.1 定理 {n}.1-->[§52.1 定理 52.1](#thm-52-1)<!--/ref-->
有限次元正定値エルミート内積空間上の反線形汎関数を表現する元の一意存在。

### 二本の鎖の空間列と出発形式空間 | <!--ref:seesaw-theta-chains#sec-52-4|§{n}.4-->[§52.4](#sec-52-4)<!--/ref-->
許容データ$D$、エルミート空間$X_0, Y_0$、および重み表現$W_0$の出発形式空間$\mathcal{A}_0(X_0)$。
:::

### 主レベル離散系列空間とベッセル周期

本節では[`[Ser26]`](../references/bibliography.md#bib-ser26)の定式化に沿って$Y_0$側の保型形式空間を導入し、ベッセル周期の収束と空間の有限次元性を同文献の結果として用いたうえで、ポアンカレ写像$\Pi_{g, t_0}$の定義と線形性を<!--ref:seesaw-theta-chains#thm-52-1|定理 {n}.1-->[定理 52.1](#thm-52-1)<!--/ref--> (3)（リース表現）から導く。

[`[Ser26]`](../references/bibliography.md#bib-ser26)の`principalForms`は、$Y_0$上の指定された離散系列型をもち、$\pi_M$に関する主レベルの部分群で不変な保型形式からなる空間（これを$\mathcal{P}(Y_0)$と記す）である。同文献において$\mathcal{P}(Y_0)$は商空間上の積分による正定値エルミート内積$\langle \cdot, \cdot\rangle_{Y_0}$（第$1$変数反線形・第$2$変数線形）をもち、$\mathbb{C}$上有限次元であることが確立されている。

さらに[`[Ser26]`](../references/bibliography.md#bib-ser26)の`besselPeriod`および`inner_poincareAt`に従い、$W_0$上の線形汎関数$t_0\colon W_0 \to \mathbb{C}$と無限成分$g \in \mathrm{U}(Y_0)_\infty$を固定する。ベッセル部分群$R_0 = U_0 \rtimes H_0$において、$U_0$はユニポテント部分群、$\psi_{U_0}$はその上の**非退化な指標**（generic character）、$H_0$は$\mathrm{U}(X_0)$に対応する部分群である。元$r = uh \in R_0(\mathbb{A}_F)$と$\varphi \in \mathcal{A}_0(X_0)$に対し、

$$
W_\varphi(uh) := \psi_{U_0}(u)\,t_0\bigl(\rho(h_\infty^{-1})\varphi(h_f)\bigr)
$$

（$\rho$は無限成分の表現）とおくと、任意の$y \in \mathcal{P}(Y_0)$に対する**ベッセル周期**

$$
\Lambda_{g, t_0, \varphi}(y)
:= \int_{R_0(F) \backslash R_0(\mathbb{A}_F)} W_\varphi(r)\,\overline{y\bigl(r(g, 1)\bigr)}\,dr
$$

は絶対収束する（同文献の収束保証による）。

### リース表現によるポアンカレ写像と級数表示

ここで$y \mapsto \Lambda_{g, t_0, \varphi}(y)$は$y$に関して反線形、$\varphi$に関して線形な汎関数を定める。$\mathcal{P}(Y_0)$が有限次元正定値エルミート空間であるから、定理 52.1 (3)を適用すれば、すべての$y \in \mathcal{P}(Y_0)$に対して

$$
\langle y, \Pi_{g, t_0}\varphi\rangle_{Y_0}
= \Lambda_{g, t_0, \varphi}(y) \tag{52.6}
$$

を満たす元$\Pi_{g, t_0}\varphi \in \mathcal{P}(Y_0)$が**ただ$1$つ存在**する。一意性と$\Lambda_{g, t_0, \varphi}$の$\varphi$に関する線形性により、任意の$a, b \in \mathbb{C}$と$\varphi_1, \varphi_2 \in \mathcal{A}_0(X_0)$に対して

$$
\begin{aligned}
\bigl\langle y,\, \Pi_{g, t_0}(a\varphi_1 + b\varphi_2)\bigr\rangle_{Y_0}
&= a\,\Lambda_{g, t_0, \varphi_1}(y) + b\,\Lambda_{g, t_0, \varphi_2}(y) \\
&= \bigl\langle y,\, a\,\Pi_{g, t_0}\varphi_1 + b\,\Pi_{g, t_0}\varphi_2\bigr\rangle_{Y_0}
\end{aligned}
$$

となるから、$\Pi_{g, t_0}(a\varphi_1 + b\varphi_2) = a\,\Pi_{g, t_0}\varphi_1 + b\,\Pi_{g, t_0}\varphi_2$（$\mathbb{C}$-線形性）も直ちに成り立つ。

さらに[`[Ser26]`](../references/bibliography.md#bib-ser26)の`poincare_eq_poincareMap_comp`は、許容データ$D$から定まる選んだ組$(t_0, g) = (\mathrm{D.besselForm}, \mathrm{D.besselPoint})$に対して、$\Pi_{g, t_0}\varphi$が中心平行移動後の類座標を用いたベッセル関数の**ポアンカレ級数**に一致することを示している。以下ではこの選んだ組$(t_0, g)$に対する写像を単に$\Pi\colon \mathcal{A}_0(X_0) \to \mathcal{P}(Y_0)$と略記する（すべての$(t_0, g)$で同様の級数表示になるとは主張しない）。

---

<a id="sec-52-6"></a>
## §52.6 合成を比べる恒等式

::: prereq
### 総定値ユニタリ群上の質量重み付き内積 | <!--ref:algebraic-automorphic-forms#def-49-3|第{n}章 定義 {n}.3-->[第49章 定義 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#def-49-3)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-49-3|定理 {n}.3-->[定理 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-3)<!--/ref-->
体積因子と安定化群位数の逆数を重みとする有限類和の内積。

### $\mathbb{C}_\ell$上の付値と$\ell$整性 | <!--ref:cm-theta-behrend#def-50-2|第{n}章 定義 {n}.2-->[第50章 定義 50.2](./ch50-cm-theta-and-inert-divisibility.md#def-50-2)<!--/ref-->
単位的環準同型$\iota\colon \mathbb{C} \to \mathbb{C}_\ell$と$\ell$進絶対値による$\ell$整性の定義。

### 有限重み付きリフト・多段合成と有限シーソー恒等式 | <!--ref:seesaw-theta-chains#thm-52-1|§{n}.1 定理 {n}.1-->[§52.1 定理 52.1](#thm-52-1)<!--/ref-->・<!--ref:seesaw-theta-chains#prop-52-1|§{n}.2 命題 {n}.1-->[§52.2 命題 52.1](#prop-52-1)<!--/ref-->
$2$変数核による順逆リフトと多段合成の随伴順序反転、および制限を伴うシーソー恒等式。

### 空間列・分岐出発形式とポアンカレ写像 | <!--ref:seesaw-theta-chains#sec-52-4|§{n}.4-->[§52.4](#sec-52-4)<!--/ref-->・<!--ref:seesaw-theta-chains#sec-52-5|§{n}.5-->[§52.5](#sec-52-5)<!--/ref-->
空間列$X_j, Y_j$（$0 \le j \le m$）、分岐出発形式空間$\mathcal{A}_0^{\mathrm{ram}}(X_0)$、およびポアンカレ写像$\Pi_{g, t_0},\ \Pi$。
:::

### 捻り指標と二本のテータリフト鎖

左端$X_0$と$Y_0$をポアンカレ写像$\Pi_{g, t_0}$で結んだので、次は$X_0 \to \cdots \to X_m$の上の鎖と$Y_0 \to \cdots \to Y_m$の下の鎖を定め、終点$Y_m$の空間で両者を比較する。まず後の章（<!--ch:doubling-rallis-->[第55章](./ch55-doubling-method-and-rallis-formula.md)<!--/ch-->・<!--ch:arithmetic-lower-bound-->[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->）で用いる**捻り指標**を[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Twist`に沿って正確に押さえよう。

データ$D$に許容される**捻り指標**（`Twist`）とは、$\mathrm{U}(1)$保型指標$\xi$、$E$の有限素点の有限集合$Q$、および$Q$の各素点$w \in Q$に指定された局所剰余指標の族からなる組であって、次の$3$条件を満たすものをいう：

1. $Q$とその内在的複素共役$\overline{Q}$は交わらず（$Q \cap \overline{Q} = \emptyset$、すなわち共役対$\{w, \overline{w}\}$の片方のみで指定する）、ノルム積$q := \prod_{w \in Q}\mathrm{N}(w)$（$Q = \emptyset$では$q = 1$）は$\gcd(q, MN) = 1$を満たす。
2. $Q$で指定された各局所剰余指標はいずれも非自明である。
3. $\xi$は重み$0$条件（`TameChar.hasWeight 0`）を満たす。すなわち無限素点成分が重み$0$であり、有限部分が局所整単元からなる元の上では$\xi$が$Q$の指定剰余指標の積によって記述される（したがって$Q \cup \overline{Q}$の外の局所整単元上では自明になる）。

ここで$Q = \emptyset$（$q = 1$）のとき、指定剰余指標に関する条件は空条件として満たされるため自明指標$\xi = 1$はこの族に含まれるが、逆に$Q = \emptyset$であっても整単元上で自明な大域的非自明指標が存在し得るため、$\xi$が大域的に自明であるとは限らない。また鎖の各段$j \in \{1, \dots, m\}$の捻りには、固定された基準指標$\mu_j^0$に冪$\xi^j$を掛けた指標（[`[Ser26]`](../references/bibliography.md#bib-ser26)の`chainChar`）を用いる。そのため後で使う`MFoldTwist`は「各$w \in Q$において、その指定剰余指標のすべての冪（$1$乗から$m$乗まで）が非自明である」という条件を課す（$Q = \emptyset$なら空条件により`MFoldTwist`にも含まれる）。本章の定理は一般の`Twist`全体で成り立つ。

なお各段と終点$Y_m$の空間における重み・レベル・中心指標の条件は$\xi$を固定するごとに定まり、下の鎖・上の鎖の像はともにその$\xi$に対応する同じ終点空間に属する。表記の煩雑さを避けるため、以下の空間記号$\mathcal{A}(Y_m), \mathcal{A}(X_m)$では$\xi$を省略する。

許容される捻り指標$\xi$ごとに、二本の鎖は次のように定義される（[`[Ser26]`](../references/bibliography.md#bib-ser26)の`liftY`, `lowerChain`, `IsChainDatum`, `compositeLift`, `restrictToY`）。

- **下の鎖$\iota_\xi$（`liftY`と`lowerChain`）**
  各段$j \to j + 1$（$0 \le j \le m - 1$）では、$\mathrm{U}(Y_j) \times \mathrm{U}(Y_{j+1})$上の指定テータ核（第$j + 1$段の指標$\mu_{j+1}^0\xi^{j+1}$を伴う）に対し、<!--ref:seesaw-theta-chains#def-52-1|定義 {n}.1-->[定義 52.1](#def-52-1)<!--/ref-->の順方向リフトで入力側の添字$i$について和をとったのと同じ構造で、入力形式の変数（$\mathrm{U}(Y_j)$の商空間上の変数）について積分して$\mathrm{U}(Y_{j+1})$側の変数を残し、レベル指数倍を掛けた線形リフト`liftY`を定める。これを$Y_0$から$Y_m$まで$m$段合成した写像`lowerChain`を$\iota_\xi\colon \mathcal{P}(Y_0) \to \mathcal{A}(Y_m)$とおく。終点$Y_m$は標準正定値ゆえ、$\mathcal{A}(Y_m)$は有限類集合上の代数的保型形式空間になる。
- **上の鎖と制限込み合成リフト$B_{\xi, \Psi}$（`compositeLift`）**
  上段$X_0 \to \cdots \to X_m$は全段が総正定値であるため、各段のリフトは連続積分ではなく、定義 52.1 の$(Lf)_j = \sum_i \mu_i K_{ji} f_i$と同様に二重剰余類の代表元にわたる安定化群重み付きの有限和になる。正の偶数$m$に対しては、各段$1$個ずつの有限アデール平行移動をまとめた組$z$から連続する$2$段ずつを貼り合わせてテンソル$T(z)$を作り、上の鎖全体で使う有限台の係数関数$\Psi$（[`[Ser26]`](../references/bibliography.md#bib-ser26)で係数関数に課される条件が`IsChainDatum`である）により一次結合$\sum_z \Psi(z)\,T(z)$を組んで、入力側の類変数を足し上げて$\mathrm{U}(X_m)$側の変数を残すことで$\mathcal{A}(X_m)$へリフトする（$\Psi$はこの和自体ではなく係数関数を表す）。さらに`compositeLift`は$X_m$（階数$n_m$）に到達した後に`restrictToY`——部分群埋め込み$h \mapsto \operatorname{diag}(h, 1)$への制限、値空間の分岐写像、およびスカラー因子$\prod_{\tau \in \Phi} \tau(\overline{\beta})^{-\mathrm{branchExponent}(\tau)}$の乗算——を内部に含んだ合成写像であり、これを$B_{\xi, \Psi}\colon \mathcal{A}_0(X_0) \to \mathcal{A}(Y_m)$と記す。

二つの鎖の配置と終点での比較を次の静止図に整理する。

<a id="fig-52-01"></a>
::: figure fig-52-01 静止図 52.1：二本のテータリフト鎖と終点での比較
縦の矢印が左端の$\Pi$（図における$\Pi_{g, t_0}$の略記）と右端の制限の両端だけにあること、実線の上の道$B_{\xi, \Psi_\xi}$と破線の下の道が共通の終点$Y_m$の形式空間で定数$c_{\mathrm{ss}}$倍を介して一致することを確認しよう。
:::

### 保型シーソー恒等式と定数の一斉吸収

二本の鎖を結びつける中心定理が、**レヴェント・アルポゲ**（Levent Alpöge）らの原版形式証明[`[Alp26]`](../references/bibliography.md#bib-alp26)の戦略を再構成したサーナウ短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の定理`New.Data.seesaw_identity`（ルビンスタインの解説[`[Rub26]`](../references/bibliography.md#bib-rub26)短縮版 Step 11 も参照；定理自体の証明は[`[Ser26]`](../references/bibliography.md#bib-ser26)による）で確立されている次の**保型シーソー恒等式**である。ここでは同定理の正確な量化順序と係数関数の整性・上界を整理したうえで、直後の定理 52.3 を本書で証明する。

<a id="thm-52-2"></a>
> **定理 52.2（二本の鎖の保型シーソー恒等式）**
> 許容データ$D$、値空間$W_0$上の線形汎関数$t_0$、および無限成分$g \in \mathrm{U}(Y_0)_\infty$を固定する。このとき、捻り指標$\xi$にも出発形式$\varphi$にも依存しない非零複素定数$c_{\mathrm{ss}} \in \mathbb{C}^\times$が存在して、$D$に許容される**任意の**捻り指標$\xi$（分岐素点集合$Q$、ノルム積$q$、$\gcd(q, MN) = 1$）に対して、各段$1$個ずつの有限アデール平行移動をまとめた組$z$上の有限台の係数関数$\Psi_\xi$（[`[Ser26]`](../references/bibliography.md#bib-ser26)の条件`IsChainDatum`を満たし、$\xi$には依存し得るが$\varphi$には依存しない）が存在し、次が成り立つ。
>
> 1. **終点$Y_m$における二つの鎖の一致**
>    すべての分岐出発形式$\varphi \in \mathcal{A}_0^{\mathrm{ram}}(X_0)$（`ramifiedSourceForms`）に対して
>
>    $$
>    \iota_\xi(\Pi_{g, t_0}\varphi) = c_{\mathrm{ss}}\,B_{\xi, \Psi_\xi}\varphi \tag{52.7}
>    $$
>
>    が$\mathcal{A}(Y_m)$において成り立つ。
> 2. **係数関数$\Psi_\xi$の台・整性・レベル不変性と係数和上界**
>    - $\Psi_\xi$の台に現れる平行移動の組$z$は、$Mq$と互いに素なすべての有限素点で$0$であり、$\overline{\pi_M}$を掛ければ$q$と互いに素なすべての有限素点で整になる。
>    - 各係数$\Psi_\xi(z) \in \mathbb{C}$は$q$の外で整（`integralAway`、すなわち$\ell \nmid q$なるすべての素数$\ell \in \mathcal{P}$とすべての単位的環準同型$\iota\colon \mathbb{C} \to \mathbb{C}_\ell$に対して$\bigl\lvert\iota\bigl(\Psi_\xi(z)\bigr)\bigr\rvert_\ell \le 1$）である。さらに$2$段ずつ貼り合わせたテンソル$T(z)$の一次結合$\sum_z \Psi_\xi(z)\,T(z)$は、作用をとる際に終点$X_m$の成分へ単位元$1$を入れ、$X_0$から$X_{m-1}$までの各成分をそれぞれのレベル内で動かした同時作用のもとで不変である。
>    - とくに$Q = \emptyset$（したがって$q = 1$）のとき、$f := \#\Phi$として、任意の体自己同型$\sigma\colon \mathbb{C} \to \mathbb{C}$に対して
>
>      $$
>      \sum_{z} \bigl\lvert\sigma\bigl(\Psi_\xi(z)\bigr)\bigr\rvert \le M^{3 f m n_m^2} \tag{52.8}
>      $$
>
>      が成り立つ。

定理 52.2 の証明の骨格は、<!--ref:seesaw-theta-chains#sec-52-1|§{n}.1-->[§52.1](#sec-52-1)<!--/ref-->〜<!--ref:seesaw-theta-chains#sec-52-2|§{n}.2-->[§52.2](#sec-52-2)<!--/ref-->で組んだ有限模型の仕組みを保型積分へ押し広げたものである。終点$\mathcal{A}(Y_m)$の試験形式との内積をとり、下の鎖$\iota_\xi$を<!--ref:seesaw-theta-chains#thm-52-1|定理 {n}.1-->[定理 52.1](#thm-52-1)<!--/ref--> (2)と同様に逆順の随伴で$Y_0$へ戻したうえでベッセル周期(52.6)と組み合わせ、各段を開展する。すると無限素点側の積分や局所因子から定数$c_{\mathrm{ss}}$が切り出され、有限素点側の安定化群重み$\operatorname{vol}(K)/\#\Gamma_i$（<!--ref:algebraic-automorphic-forms#thm-49-3|第{n}章 定理 {n}.3-->[第49章 定理 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-3)<!--/ref-->）を伴う有限類和が、上段全体の係数関数$\Psi_\xi$と$2$段ずつ貼り合わせたテンソル$T(z)$による有限一次結合$\sum_z \Psi_\xi(z)\,T(z)$のリフトへ集約される。

ただし実際の証明では、無限和や連続積分の操作を有限和から安易に類推してはならない。非コンパクトな無限素点群$\mathrm{U}(Y_j)_\infty$（$j < m - 1$）とアデール商空間の性質を区別しつつ多段テータ積分の絶対収束と順序交換を保証し、$2$段ずつの貼り合わせに現れる平行移動$z$の分母と各係数$\Psi_\xi(z)$の`integralAway`整性を制御し、さらに$Q = \emptyset$のときに任意の体自己同型$\sigma$のもとで係数絶対和を$M^{3 f m n_m^2}$以下に抑える緻密な評価が必要になる。

ここで量化子の順序に注目しよう。定理 52.2 では非零定数$c_{\mathrm{ss}}$が捻り指標にも出発形式にも依存しない<!--mn:mn-52-4-->ため、$\xi$に依存しない$1$個の元$z_\varphi \in \mathcal{P}(Y_0)$によって、すべての許容捻り指標$\xi$に対する等式を一斉に成り立たせることができる。

::: margin mn-52-4 | 一斉正規化を支える量化順序 | 捻り指標にも出発形式にも依存しないため
$\exists c_{\mathrm{ss}} \in \mathbb{C}^\times\ \forall \xi\ \exists \Psi_\xi\ \forall \varphi$という量化順序が鍵です。$c_{\mathrm{ss}}$が$\xi$より前に固定されているからこそ、$\xi$に依存しない$1$個のベクトル$z_\varphi := c_{\mathrm{ss}}^{-1}\Pi\varphi$を定められます。
:::

この量化順序と$c_{\mathrm{ss}} \ne 0$を用いて、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`exists_lowerChain_poincare_eq`にあたる次の一斉等式を定理 52.2 から導こう。

<a id="thm-52-3"></a>
> **定理 52.3（定数吸収によるポアンカレ像の一斉等式）**
> $(t_0, g) = (\mathrm{D.besselForm}, \mathrm{D.besselPoint})$に対応するポアンカレ写像$\Pi$と、定理 52.2 の非零定数$c_{\mathrm{ss}} \in \mathbb{C}^\times$をとる。各$\varphi \in \mathcal{A}_0^{\mathrm{ram}}(X_0)$に対して
>
> $$
> z_\varphi := c_{\mathrm{ss}}^{-1}\,\Pi\varphi \in \mathcal{P}(Y_0)
> $$
>
> と定めると、写像$\varphi \mapsto z_\varphi$は$\xi$に依存しない$\mathbb{C}$-線形写像であり、許容される**すべての**捻り指標$\xi$と**すべての**$\varphi \in \mathcal{A}_0^{\mathrm{ram}}(X_0)$に対して一斉に
>
> $$
> \iota_\xi(z_\varphi) = B_{\xi, \Psi_\xi}\varphi \tag{52.9}
> $$
>
> が成り立つ（ここで$\Psi_\xi$は定理 52.2 で$\xi$に対して与えられる係数関数である）。

**証明.** 定理 52.2 で固定された定数$c_{\mathrm{ss}} \in \mathbb{C}^\times$は$\xi$にも$\varphi$にも依存しない非零複素数であるから、$c_{\mathrm{ss}}^{-1}$もまた$\xi, \varphi$から独立に定まる。$\Pi$の$\mathbb{C}$-線形性（<!--ref:seesaw-theta-chains#sec-52-5|§{n}.5-->[§52.5](#sec-52-5)<!--/ref-->）より$\varphi \mapsto z_\varphi = c_{\mathrm{ss}}^{-1}\Pi\varphi$は$\mathcal{A}_0^{\mathrm{ram}}(X_0) \to \mathcal{P}(Y_0)$の$\mathbb{C}$-線形写像である。さらに任意の許容捻り指標$\xi$に対して下の鎖$\iota_\xi\colon \mathcal{P}(Y_0) \to \mathcal{A}(Y_m)$は$\mathbb{C}$-線形であり、定理 52.2 (1)を$(t_0, g) = (\mathrm{D.besselForm}, \mathrm{D.besselPoint})$に適用すれば$\iota_\xi(\Pi\varphi) = c_{\mathrm{ss}}\,B_{\xi, \Psi_\xi}\varphi$となるから、

$$
\begin{aligned}
\iota_\xi(z_\varphi)
&= \iota_\xi\bigl(c_{\mathrm{ss}}^{-1}\,\Pi\varphi\bigr) \\
&= c_{\mathrm{ss}}^{-1}\,\iota_\xi(\Pi\varphi) \\
&= c_{\mathrm{ss}}^{-1}\bigl(c_{\mathrm{ss}}\,B_{\xi, \Psi_\xi}\varphi\bigr) \\
&= B_{\xi, \Psi_\xi}\varphi
\end{aligned}
$$

がすべての$\xi$と$\varphi \in \mathcal{A}_0^{\mathrm{ram}}(X_0)$について同時に成立する。$\blacksquare$

なお$c_{\mathrm{ss}} \ne 0$のもとで等式(52.7)や(52.9)が成り立っても、$\Pi\varphi = 0$や$\iota_\xi(z_\varphi) = 0$のときは両辺がともに$0$で一致する。したがって定理 52.2 と定理 52.3 だけからは各像の非零性も$\Pi, \iota_\xi$の単射性も従わない（有限次元模型は<!--ex:seesaw-theta-chains#exr-52-4|問題 {n}.4-->[問題 52.4](../exercises/ex52.md#exr-52-4)<!--/ex--> (2)）。

これで定理 52.3 の等式$\iota_\xi(z_\varphi) = B_{\xi, \Psi_\xi}\varphi$により、$Y_0$側の出発ベクトル$z_\varphi$を下段の終点像$\iota_\xi(z_\varphi)$として送った結果と、上段の制限込み終点像$B_{\xi, \Psi_\xi}\varphi$が同じ$\mathcal{A}(Y_m)$内のベクトルとして結ばれた。

::: tip ここを覚えておこう（後の章への伏線）：一斉等式(52.9)から主要不等式への道筋
<!--ch:theta-lifts-->[第53章](./ch53-chained-theta-lifts-and-second-moment.md)<!--/ch-->では$Y_0$側でポアンカレ像に平行移動と射影を施し、二次モーメント評価によって多数の線形独立な形式を抽出します。続く<!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->〜<!--ch:main-inequality-->[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->では、等式(52.9)を土台に平行移動との整合やCMテータ微分の可除性、ラリス内積公式と積公式を順に積み上げ、グラム行列式の解析的上界と算術的下界を比較します。
:::

---

<a id="sec-52-7"></a>
## §52.7 演習問題

---

<a id="col-52-01"></a>
::: info 章末余白コラム：双対対のシーソー原理——難しさはどこへ移ったのか
二つの空間を結ぶテータ核の内積公式は、ヴェイユの1964年論文[`[Weil1964]`](../references/bibliography.md#bib-weil1964)でメタプレクティック群上のユニタリ表現（ヴェイユ表現）が定式化され、ハウの1979年論文[`[How79]`](../references/bibliography.md#bib-how79)で「互いに中心化群となる簡約部分群の組」すなわち双対対の概念が整備されたことで現代的な枠組みを得た。

この枠組みの中で「制限」と「テータリフト」を内積で入れ替える原理を**シーソー**（seesaw）と名づけて整理したのがクドラの論文[`[Kud84]`](../references/bibliography.md#bib-kud84)である（p. 249 の脚注では、交互に上下する遊具の辞書的意味も添えて命名の由来に触れている）。同論文の序文（p. 244）が明記している通り、図式を見つければ恒等式自体は形式的に従う一方、両辺を解釈して具体的に計算・評価する段階に本来の困難が集まり、尖点条件の先を扱う際にも（p. 250 で言及される通り）固有の難題が残る。

2026年の証明（[`[Alp26]`](../references/bibliography.md#bib-alp26)、[`[Ser26]`](../references/bibliography.md#bib-ser26)）では、その「移った先の難しさ」が二本の長い鎖の上で分担されている。上段$X_0 \to \cdots \to X_m$の側には、$2$段ずつ貼り合わせたテンソル$T(z)$の和$\sum_z \Psi_\xi(z)\,T(z)$で用いる上段全体の係数関数$\Psi_\xi$の分母・`integralAway`整性と、$Q = \emptyset$における係数絶対和上界$M^{3 f m n_m^2}$を制御する算術的課題が集まる。一方、下段$Y_0 \to \cdots \to Y_m$の側には、左端のポアンカレ像$\Pi\varphi$に平行移動と射影を施した族から多数の線形独立な元を取り出す二次モーメントの解析的課題が集まる。どれほど強い整性や可除性を示してもベクトルが従属でグラム行列式が$0$に潰れては下界が得られず、逆に独立な族を作れても整性と上界がなければ算術的矛盾を引き出せない。本章の恒等式(52.9)は、上段の整性と下段の独立性という二つの要素を同じ終点空間の上で同時に効かせるための蝶番なのである。
:::
