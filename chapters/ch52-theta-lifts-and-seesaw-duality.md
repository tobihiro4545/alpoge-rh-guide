# 第<!--chnum:seesaw-theta-chains-->52<!--/chnum-->章 二本のテータリフト鎖——シーソー恒等式とポアンカレ級数

重み$\mu = \bigl(\frac{1}{16}, \frac{1}{8}\bigr)$をもつベクトル$f = (2, -1)$と、重み$\nu = \bigl(1, \frac{1}{2}\bigr)$をもつベクトル$g = (1, i)$を、$2 \times 2$の複素核$K = \begin{pmatrix} 1 & i \\ 2 & 1 - i \end{pmatrix}$で結び合わせてみよう。$f$を$K$によって順方向に送った像と$g$の$\nu$-内積も、$g$を複素共役核$\overline{K}$によって逆方向に送った像と$f$の$\mu$-内積も、どちらも同じ値$\frac{3(1 - i)}{16}$になる。

なぜ一本の写像ではなく、二本のテータリフトの鎖を往復する必要があるのか。総定値なユニタリ群上の鎖では、リフトが有限集合上の重み付き和になるため、各段でテータ関数の原点微分の大きさと不活性素数での可除性（<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->）を制御できる一方、独立な保型形式を多数取り出すのが難しい。逆に不定値空間から出発する鎖では、ポアンカレ級数を平行移動して動かすことで多くの独立な形式を検出できる（次章<!--ch:theta-lifts-->[第53章](../outline.md#ch-theta-lifts)<!--/ch-->）。

本章の目標は、両者の長所を終点の同じグラム行列式に効かせるための等式——**保型シーソー恒等式**——を明確に据えることである。<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->で選んだ非干渉な許容データのもとで、有限和の随伴と分岐射影・定数吸収を本書で証明し、保型積分側の恒等式を適用して「下の鎖と上の鎖の一斉等式」を確立する。

---

<a id="sec-52-1"></a>
## §52.1 重み付きテータ核と随伴

::: prereq
### ピーターソン内積とポアンカレ級数の係数抽出 | <!--ref:lattice-theta-poincare#thm-47-4|第{n}章 定理 {n}.4-->[第47章 定理 47.4](./ch47-lattice-theta-and-poincare-series.md#thm-47-4)<!--/ref-->
第2変数線形のピーターソン内積とポアンカレ級数の再生核公式によるフーリエ係数の抽出。

### 総定値ユニタリ群の類集合と代数的保型形式 | <!--ref:algebraic-automorphic-forms#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-49-2|定理 {n}.2-->[定理 49.2](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-2)<!--/ref-->
有限二重剰余類としての類集合と、代数的保型形式空間の安定化群固定ベクトルへの直和分解。

### 安定化群の重み付き内積と格子テータ写像 | <!--ref:algebraic-automorphic-forms#def-49-3|第{n}章 定義 {n}.3-->[第49章 定義 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#def-49-3)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-49-4|定理 {n}.4-->[定理 49.4](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-4)<!--/ref-->
安定化群の位数逆数を重みとする内積（第2変数線形）と$\mathbb{Z}[i]$上の格子テータ写像の例。
:::

<!--ref:algebraic-automorphic-forms#thm-49-4|第{n}章 定理 {n}.4-->[第49章 定理 49.4](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-4)<!--/ref-->では、$\mathbb{Z}[i]$上のエルミート格子$L_1, L_2$（$H_1 = \operatorname{diag}(1, 5),\ H_2 = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$）に対して、重み$\mu = (\frac{1}{16}, \frac{1}{8})$を伴うテータ写像$\Theta(f) = \frac{1}{16}f_1\theta_{L_1} + \frac{1}{8}f_2\theta_{L_2}$を調べ、$f = (2, -1)$のとき定数項が$0$になり、$u = e(2\tau)$の係数が$\frac{1}{2}$（$2$倍して初項$1$）になることを確かめた。各格子$L_i$がノルム$n$を表す表現数を$r(L_i, n)$と書けば、$\Theta(f)$の第$n$フーリエ係数は、重み$\mu$のもとで定ベクトル$\bigl(r(L_1, n), r(L_2, n)\bigr)$と$f$の内積をとった値にほかならない。

係数を内積として読み取る視点は、ポアンカレ級数によって尖点形式のフーリエ係数を抽出した<!--ref:lattice-theta-poincare#thm-47-4|第{n}章 定理 {n}.4-->[第47章 定理 47.4](./ch47-lattice-theta-and-poincare-series.md#thm-47-4)<!--/ref-->から一貫して続いている。標数$p$のステパノフ法（<!--ch:stepanov-->[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->）が1つの多項式環上で次数を比べたのに対し、数体上では$2$変数核で結ばれた2つの空間の間で内積を移し替える操作が要になる。まず有限集合の模型で、重み付き内積と核による順逆二つのリフトの関係を厳密に定めよう。

<a id="def-52-1"></a>
> **定義 52.1（有限重み付き内積と$2$変数核のリフト・逆向きリフト）**
> 空でない有限集合$I, J$に正の重み$\mu = (\mu_i)_{i \in I} \in \mathbb{R}_{>0}^I$および$\nu = (\nu_j)_{j \in J} \in \mathbb{R}_{>0}^J$を定める。
>
> 1. **重み付き内積（第1変数反線形・第2変数線形）**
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

<!--ref:algebraic-automorphic-forms#def-49-3|第{n}章 定義 {n}.3-->[第49章 定義 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#def-49-3)<!--/ref-->で定めた通り、本書の内積は一貫して第1変数が反線形・第2変数が線形である。この規約のもとでは、$L$の$\mathbb{C}$-線形性を保ったまま内積を移すため、逆向きリフトの核には複素共役が付く<!--mn:mn-52-1-->点に注意したい。

::: margin mn-52-1 | 第2変数線形内積と共役の位置 | 逆向きリフトの核には複素共役が付く
$L$も$L^*$も$\mathbb{C}$-線形写像として定義されます。第1変数$\langle g, Lf\rangle_\nu$では$g$に共役が掛かる一方、$\langle L^* g, f\rangle_\mu$では$(L^* g)_i$全体に共役が掛かるため、$\overline{(L^* g)_i}$の核が$\overline{\overline{K_{ji}}} = K_{ji}$に戻るように$L^*$側の核へ$\overline{K_{ji}}$を入れておきます。
:::

冒頭で予告した例を手計算して、係数と複素共役の働きを確かめよう。$I = J = \{1, 2\}$とし、$\mu = \bigl(\frac{1}{16}, \frac{1}{8}\bigr)$、$\nu = \bigl(1, \frac{1}{2}\bigr)$、核とベクトルを

$$
\begin{aligned}
K &= \begin{pmatrix} 1 & i \\ 2 & 1 - i \end{pmatrix}, \\
f &= \begin{pmatrix} 2 \\ -1 \end{pmatrix}, \\
g &= \begin{pmatrix} 1 \\ i \end{pmatrix}
\end{aligned}
$$

とおく。まず順方向リフト$Lf$を計算すると、

$$
\begin{aligned}
(Lf)_1 &= \frac{1}{16}\cdot 1\cdot 2 + \frac{1}{8}\cdot i\cdot(-1) = \frac{1 - i}{8}, \\
(Lf)_2 &= \frac{1}{16}\cdot 2\cdot 2 + \frac{1}{8}(1 - i)(-1) = \frac{2 - (1 - i)}{8} = \frac{1 + i}{8}
\end{aligned}
$$

を得る。したがって$\nu$-内積の左辺$\langle g, Lf\rangle_\nu$は

$$
\begin{aligned}
\langle g, Lf\rangle_\nu
&= 1\cdot\overline{1}\cdot\frac{1 - i}{8} + \frac{1}{2}\cdot\overline{i}\cdot\frac{1 + i}{8} \\
&= \frac{1 - i}{8} + \frac{-i(1 + i)}{16} \\
&= \frac{2 - 2i + 1 - i}{16} = \frac{3(1 - i)}{16}
\end{aligned}
$$

となる。次に逆向きリフト$L^* g$では$\overline{K_{ji}}$を用いるので、

$$
\begin{aligned}
(L^* g)_1 &= 1\cdot 1\cdot 1 + \frac{1}{2}\cdot 2\cdot i = 1 + i, \\
(L^* g)_2 &= 1\cdot(-i)\cdot 1 + \frac{1}{2}(1 + i)i = -i + \frac{-1 + i}{2} = -\frac{1 + i}{2}
\end{aligned}
$$

となり、$\mu$-内積の右辺$\langle L^* g, f\rangle_\mu$を計算すると

$$
\begin{aligned}
\langle L^* g, f\rangle_\mu
&= \frac{1}{16}\,\overline{1 + i}\cdot 2 + \frac{1}{8}\,\overline{\left(-\frac{1 + i}{2}\right)}\cdot(-1) \\
&= \frac{2(1 - i)}{16} + \frac{1 - i}{16} = \frac{3(1 - i)}{16}
\end{aligned}
$$

となって両辺が一致する。ここで落とし穴を一つ確かめておく。もし$L^*$の定義で核の複素共役を落として$(\widetilde{L}g)_i := \sum_{j \in J}\nu_j K_{ji} g_j$と誤ると、$(\widetilde{L}g)_1 = 1 + i$のままだが$(\widetilde{L}g)_2 = i + \frac{1}{2}(1 - i)i = \frac{1 + 3i}{2}$にずれ、$\langle \widetilde{L}g, f\rangle_\mu = \frac{2(1 - i)}{16} - \frac{1 - 3i}{16} = \frac{1 + i}{16} \ne \frac{3(1 - i)}{16}$へと破綻する。実数値核では隠れていた共役の誤りが、複素数の核では直ちに現れる。

この随伴関係と多段合成の順序反転、および次節以降で連続商積分による写像を定義する土台となる有限次元空間のリース表現を、まとめて証明しよう。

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
>    が成り立つ。さらに(52.2)を全$f, g$で満たす写像$L^*\colon \mathbb{C}^J \to \mathbb{C}^I$は(52.1)によってただ1つに定まる。
> 2. **多段合成の順序反転**
>    有限重み付き集合の列$(I_0, \mu^{(0)}), (I_1, \mu^{(1)}), \dots, (I_m, \mu^{(m)})$（$m \in \mathbb{N}$）と各段の核リフト$L_s\colon \mathbb{C}^{I_{s-1}} \to \mathbb{C}^{I_s}$（$1 \le s \le m$）に対し、合成写像$L_{\mathrm{comp}} := L_m \circ \cdots \circ L_1$の随伴は
>
>    $$
>    (L_m \circ \cdots \circ L_1)^* = L_1^* \circ \cdots \circ L_m^*
>    $$
>
>    と順序が反転する。
> 3. **有限次元正定値エルミート空間のリース表現**
>    $(V, \langle \cdot, \cdot\rangle_V)$を有限次元複素ベクトル空間上の任意の正定値エルミート内積空間（とくに$(\mathbb{C}^J, \langle \cdot, \cdot\rangle_\nu)$）とし、$\Lambda\colon V \to \mathbb{C}$を反線形汎関数、すなわち任意の$a, b \in \mathbb{C}$と$v_1, v_2 \in V$で$\Lambda(a v_1 + b v_2) = \overline{a}\Lambda(v_1) + \overline{b}\Lambda(v_2)$を満たす写像とする。このとき、すべての$v \in V$に対して$\Lambda(v) = \langle v, h\rangle_V$を満たす元$h \in V$がただ1つ存在する。とくに$V = \mathbb{C}^J$のとき、第$j$標準基底ベクトルを$e_j$とおけば$h_j = \nu_j^{-1}\Lambda(e_j)$である。

**証明.** **(1)** 任意の$f, f', f'' \in \mathbb{C}^I$と$a, b \in \mathbb{C}$に対し、第1変数の共役線形性・第2変数の線形性・エルミート対称性$\overline{\langle f', f\rangle_\mu} = \langle f, f'\rangle_\mu$は和の各項$\mu_i\overline{f'_i}f_i$から直ちに従う。また$\mu_i > 0$ゆえ$\langle f, f\rangle_\mu = \sum_{i \in I}\mu_i\lvert f_i\rvert^2 \ge 0$であり、等号は全$i$で$f_i = 0$のときに限られる。$\langle \cdot, \cdot\rangle_\nu$も同様である。

随伴恒等式(52.2)は有限和の順序交換により

$$
\begin{aligned}
\langle g, Lf\rangle_\nu
&= \sum_{j \in J}\nu_j\,\overline{g_j}\left(\sum_{i \in I}\mu_i K_{ji} f_i\right) \\
&= \sum_{i \in I}\mu_i\left(\sum_{j \in J}\nu_j K_{ji}\,\overline{g_j}\right)f_i \\
&= \sum_{i \in I}\mu_i\,\overline{\left(\sum_{j \in J}\nu_j\,\overline{K_{ji}}\,g_j\right)}\,f_i
= \langle L^* g, f\rangle_\mu
\end{aligned}
$$

と計算される。一意性は、別の写像$M\colon \mathbb{C}^J \to \mathbb{C}^I$も全$f, g$で$\langle M g, f\rangle_\mu = \langle g, Lf\rangle_\nu$を満たすなら$\langle M g - L^* g, f\rangle_\mu = 0$となり、$f = M g - L^* g$を代入して$\langle M g - L^* g, M g - L^* g\rangle_\mu = 0$、正定値性から$M g = L^* g$が得られることで示される。

**(2)** $m = 1$では自明である。$m - 1$段で成立を仮定し、$U := L_{m-1} \circ \cdots \circ L_1$とおくと、任意の$f \in \mathbb{C}^{I_0}$と$g \in \mathbb{C}^{I_m}$に対して(1)を順に用いて

$$
\begin{aligned}
\langle g, (L_m \circ U)f\rangle_{\mu^{(m)}}
&= \langle L_m^* g, U f\rangle_{\mu^{(m-1)}} \\
&= \langle U^*(L_m^* g), f\rangle_{\mu^{(0)}} \\
&= \bigl\langle (L_1^* \circ \cdots \circ L_m^*)g, f\bigr\rangle_{\mu^{(0)}}
\end{aligned}
$$

を得る。一意性より$(L_m \circ \cdots \circ L_1)^* = L_1^* \circ \cdots \circ L_m^*$である。

**(3)** 一意性は(1)と同様に$\langle v, h - h'\rangle_V = 0$に$v = h - h'$を代入し正定値性から従う。存在については、$\dim_{\mathbb{C}} V = 0$では$h = 0$が成り立つ。

$d := \dim_{\mathbb{C}} V \ge 1$のとき、正規直交基底$(u_1, \dots, u_d)$の存在を$d$に関する帰納法で確かめよう。任意の線形独立系$(v_1, \dots, v_d)$から$u_1 := \lVert v_1\rVert_V^{-1}v_1$をとり（$\lVert v\rVert_V := \sqrt{\langle v, v\rangle_V} > 0$）、すでに正規直交系$u_1, \dots, u_{s-1}$が得られた段階で$w_s := v_s - \sum_{r=1}^{s-1}\langle u_r, v_s\rangle_V u_r$とおけば、線形独立性より$w_s \ne 0$であり、全$r < s$で$\langle u_r, w_s\rangle_V = \langle u_r, v_s\rangle_V - \langle u_r, v_s\rangle_V = 0$となるため、$u_s := \lVert w_s\rVert_V^{-1}w_s$を足して正規直交基底を得る。

そこで$h := \sum_{s=1}^d \Lambda(u_s)u_s \in V$とおくと、任意の$v = \sum_{s=1}^d c_s u_s \in V$に対し$\Lambda$の反線形性と$\langle \cdot, \cdot\rangle_V$の正規直交性から

$$
\Lambda(v)
= \sum_{s=1}^d \overline{c_s}\,\Lambda(u_s)
= \left\langle \sum_{s=1}^d c_s u_s,\, \sum_{r=1}^d \Lambda(u_r)u_r\right\rangle_V
= \langle v, h\rangle_V
$$

が従う。とくに$V = \mathbb{C}^J$で$v = e_j$を代入すれば$\Lambda(e_j) = \langle e_j, h\rangle_\nu = \nu_j h_j$ゆえ$h_j = \nu_j^{-1}\Lambda(e_j)$である。$\blacksquare$

定理 52.1 の多段合成(2)とリース表現(3)を短い具体例で検算しておこう。まず2段の順序反転として、$I_0 = \{1, 2\},\ I_1 = \{1, 2\},\ I_2 = \{1\}$に重み$\mu^{(0)} = (1, \frac{1}{2}),\ \mu^{(1)} = (\frac{1}{3}, 1),\ \mu^{(2)} = (2)$を定め、核とベクトルを

$$
\begin{aligned}
K^{(1)} &= \begin{pmatrix} 1 & i \\ 0 & 2 \end{pmatrix}, \\
K^{(2)} &= \begin{pmatrix} 3 & -i \end{pmatrix}, \\
f &= \begin{pmatrix} 1 \\ 2 \end{pmatrix}, \\
h &= (i)
\end{aligned}
$$

とおく。$L_1 f$と$L_2(L_1 f)$を順に計算すると、

$$
\begin{aligned}
L_1 f &= \begin{pmatrix} 1\cdot 1\cdot 1 + \frac{1}{2}\cdot i\cdot 2 \\ 1\cdot 0\cdot 1 + \frac{1}{2}\cdot 2\cdot 2 \end{pmatrix} = \begin{pmatrix} 1 + i \\ 2 \end{pmatrix}, \\
(L_2 \circ L_1)f &= \left(\frac{1}{3}\cdot 3(1 + i) + 1(-i)\cdot 2\right) = (1 - i)
\end{aligned}
$$

となり、終点での内積は$\langle h, (L_2 \circ L_1)f\rangle_{\mu^{(2)}} = 2\cdot\overline{i}(1 - i) = -2 - 2i$になる。逆に$L_2^*$から先へ戻して$L_1^*(L_2^* h)$を計算すると、

$$
\begin{aligned}
L_2^* h &= \begin{pmatrix} 2\cdot 3\cdot i \\ 2\cdot i\cdot i \end{pmatrix} = \begin{pmatrix} 6i \\ -2 \end{pmatrix}, \\
(L_1^* \circ L_2^*)h &= \begin{pmatrix} \frac{1}{3}\cdot 1\cdot 6i + 1\cdot 0\cdot(-2) \\ \frac{1}{3}(-i)\cdot 6i + 1\cdot 2\cdot(-2) \end{pmatrix} = \begin{pmatrix} 2i \\ -2 \end{pmatrix}
\end{aligned}
$$

となり、始点での内積は$\langle (L_1^* \circ L_2^*)h, f\rangle_{\mu^{(0)}} = 1\cdot(-2i)\cdot 1 + \frac{1}{2}(-2)\cdot 2 = -2 - 2i$と一致する。

またリース表現(3)では重みの逆数$\nu_j^{-1}$が効く点に注意する。たとえば$(\mathbb{C}^2, \langle \cdot, \cdot\rangle_\mu)$（$\mu = (\frac{1}{16}, \frac{1}{8})$）上の反線形汎関数$\Lambda(v) := \overline{v_1} + i\overline{v_2}$を$\langle v, h\rangle_\mu$と表したいとき、標準基底で$\Lambda(e_1) = 1,\ \Lambda(e_2) = i$となるため、$h$は$(1, i)$ではなく$h = (16\cdot 1,\, 8\cdot i) = (16, 8i)$に定まる。

定理 52.1 の計算では添字集合が有限であったため、二重和の順序交換は無条件に正当化された。しかし本番の下段の保型形式では、たとえ空間が有限次元であっても内積や周期が連続商空間上の積分として与えられるため、一般の保型積分の収束や順序交換までこの有限和模型から導かれたと混同してはならない。次節ではまず有限集合の上で「制限」と「同じ核に由来する逆向きリフト」がどう噛み合うかを確かめ、続いて本来の保型形式における双対対とシーソー原理へ移る。

---

<a id="sec-52-2"></a>
## §52.2 双対対とシーソー原理

::: prereq
### ポアソン和公式とテータ級数 | <!--ref:poisson-theta#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-fourier-series-poisson-and-theta.md#thm-19-2)<!--/ref-->・<!--ch:lattice-poisson-theta-->[第45章](./ch45-lattice-poisson-and-theta-series.md)<!--/ch-->
ポアソン和公式と多変数格子テータ級数の基本性質。

### CM体上のエルミート空間とユニタリ群 | <!--ch:hermitian-lattices-->[第48章](./ch48-hermitian-lattices-and-definite-unitary.md)<!--/ch-->・<!--ref:algebraic-automorphic-forms#def-49-1|第{n}章 定義 {n}.1-->[第49章 定義 49.1](./ch49-definite-unitary-and-algebraic-modular-forms.md#def-49-1)<!--/ref-->
CM体上のエルミート形式・エルミート格子とユニタリ群の二重剰余類。

### 有限重み付き空間の随伴恒等式 | <!--ref:seesaw-theta-chains#def-52-1|定義 {n}.1-->[定義 52.1](#def-52-1)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-52-1|定理 {n}.1-->[定理 52.1](#thm-52-1)<!--/ref-->
有限重み付き内積、核リフト・逆向きリフト、および有限和の随伴恒等式。
:::

同じ一つの核によって大きな空間$G'$へ送った形式を部分集合$H'$へ制限して調べたいとき、その操作は逆向きの核による$H' \to G$リフトの$H$への制限と内積で釣り合うだろうか。有限集合の模型でこの「制限と拡張の随伴」を確かめておくと、後の保型シーソー恒等式の骨格が見通しよくなる。

空でない有限重み付き集合$(G, \mu_G),\ (G', \nu_{G'})$と、空でない部分集合$H \subseteq G,\ H' \subseteq G'$をとる。ここでは一般の群の商積分で起こるように、部分集合側にも独自の正の重み$\mu_H \in \mathbb{R}_{>0}^H,\ \nu_{H'} \in \mathbb{R}_{>0}^{H'}$が与えられている状況を許す。制限写像$\operatorname{Res}_H^G\colon \mathbb{C}^G \to \mathbb{C}^H$を$(\operatorname{Res}_H^G F)_h := F_h$（$h \in H$）で定め、重み補正つきの拡張写像$\operatorname{Ext}_H^G\colon \mathbb{C}^H \to \mathbb{C}^G$を

$$
(\operatorname{Ext}_H^G f_H)_g := \begin{cases}
\dfrac{\mu_{H, g}}{\mu_{G, g}}\,f_H(g) & (g \in H), \\[1.2ex]
0 & (g \notin H)
\end{cases}
$$

と定義しよう（$\mu_H$が$\mu_G$の単なる制限$\mu_G|_H$であるときは、これは$H$の外を$0$で埋める通常の零拡張に一致する）。同様に$\operatorname{Res}_{H'}^{G'},\ \operatorname{Ext}_{H'}^{G'}$を定める。ここで肝心なのは、同じ大きな核を二つの部分集合へ制限する<!--mn:mn-52-2-->ことである。

::: margin mn-52-2 | 共通の核が必要になる理由 | 同じ大きな核を二つの部分集合へ制限する
左右のリフトに別々の核$K^{(1)}, K^{(2)}$を使ってしまうと、$H \times H'$上の小行列が一致しないかぎり内積は合いません。大きな空間$G \times G'$上で定まるただ1つの核$\Theta$をそれぞれ制限して使うからこそ、両辺が同じ二重和へ降りてきます。
:::

<a id="prop-52-1"></a>
> **命題 52.1（有限集合上の制限・拡張の随伴とシーソー恒等式）**
> $(G, \mu_G),\ (G', \nu_{G'})$および部分集合$(H, \mu_H),\ (H', \nu_{H'})$に対し、1つの核$\Theta = (\Theta_{g', g}) \in \mathbb{C}^{G' \times G}$を固定する。$H$から$G'$への順方向リフト$\Theta_{H \to G'}\colon \mathbb{C}^H \to \mathbb{C}^{G'}$と、$H'$から$G$への逆向きリフト$\Theta^*_{H' \to G}\colon \mathbb{C}^{H'} \to \mathbb{C}^G$を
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
>    任意の$f_H \in \mathbb{C}^H$と$F \in \mathbb{C}^G$に対し$\langle f_H, \operatorname{Res}_H^G F\rangle_{\mu_H} = \langle \operatorname{Ext}_H^G f_H, F\rangle_{\mu_G}$が成り立つ（$\mathbb{C}^{H'}, \mathbb{C}^{G'}$でも同様）。
> 2. **有限シーソー恒等式**
>    任意の$f_H \in \mathbb{C}^H$および$f_{H'} \in \mathbb{C}^{H'}$に対して
>
>    $$
>    \bigl\langle f_{H'},\, \operatorname{Res}_{H'}^{G'}\bigl(\Theta_{H \to G'}(f_H)\bigr)\bigr\rangle_{\nu_{H'}}
>    = \bigl\langle \operatorname{Res}_H^G\bigl(\Theta^*_{H' \to G}(f_{H'})\bigr),\, f_H\bigr\rangle_{\mu_H} \tag{52.3}
>    $$
>
>    が成り立ち、両辺は小集合上の二重和$\sum_{h \in H}\sum_{h' \in H'}\mu_{H, h}\nu_{H', h'}\overline{f_{H'}(h')}\,\Theta_{h', h}\,f_H(h)$に等しい。

**証明.** **(1)** $\operatorname{Ext}_H^G f_H$が$H$の外で$0$であり、$g = h \in H$で$\mu_{G, h}(\mu_{H, h}/\mu_{G, h}) = \mu_{H, h}$となるため、

$$
\begin{aligned}
\langle \operatorname{Ext}_H^G f_H, F\rangle_{\mu_G}
&= \sum_{h \in H}\mu_{G, h}\,\overline{\left(\frac{\mu_{H, h}}{\mu_{G, h}}f_H(h)\right)}\,F_h \\
&= \sum_{h \in H}\mu_{H, h}\,\overline{f_H(h)}\,(\operatorname{Res}_H^G F)_h
= \langle f_H, \operatorname{Res}_H^G F\rangle_{\mu_H}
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

例えば§52.1の$K = \begin{pmatrix} 1 & i \\ 2 & 1 - i \end{pmatrix}$で$G = G' = \{1, 2\}$とし、$H = \{1\}$（$\mu_H = (\frac{1}{16})$）、$H' = \{2\}$（$\nu_{H'} = (\frac{1}{2})$）、$f_H = (2)$、$f_{H'} = (i)$をとってみよう。$\Theta_{H \to G'}(f_H)$の第$2$成分は$\frac{1}{16}\cdot 2\cdot 2 = \frac{1}{4}$ゆえ左辺は$\frac{1}{2}(-i)\cdot\frac{1}{4} = -\frac{i}{8}$、$\Theta^*_{H' \to G}(f_{H'})$の第$1$成分は$\frac{1}{2}\cdot 2\cdot i = i$ゆえ右辺は$\frac{1}{16}(-i)\cdot 2 = -\frac{i}{8}$で一致する。一方、もし左側に$K^{(1)} = K$を使い、右側に$(2, 1)$成分だけを変えた別核$K^{(2)} = \begin{pmatrix} 1 & i \\ 0 & 1 - i \end{pmatrix}$を用いると、右辺が$0 \ne -\frac{i}{8}$になって恒等式は崩れる。

この有限和の仕組みが連続的な保型形式の世界ではどのように現れるのか。その舞台となるのがシンプレクティック群と**双対対**である。線形代数の範囲から必要な定義を整理しよう。

<a id="def-52-2"></a>
> **定義 52.2（シンプレクティック空間・シンプレクティック群と双対対）**
> 標数$2$でない体$F_0$上の有限次元ベクトル空間$\mathbb{W}$を考える。
>
> 1. **シンプレクティック空間とシンプレクティック群**
>    双線形形式$\langle \cdot, \cdot\rangle_{\mathbb{W}}\colon \mathbb{W} \times \mathbb{W} \to F_0$が交代的（すべての$w \in \mathbb{W}$で$\langle w, w\rangle_{\mathbb{W}} = 0$、従って$\langle w_1, w_2\rangle_{\mathbb{W}} = -\langle w_2, w_1\rangle_{\mathbb{W}}$）かつ非退化であるとき、$(\mathbb{W}, \langle \cdot, \cdot\rangle_{\mathbb{W}})$を**シンプレクティック空間**（symplectic space）という。この形式を保つ線形同型群
>
>    $$
>    \mathrm{Sp}(\mathbb{W}) := \bigl\{g \in \mathrm{GL}(\mathbb{W}) : \langle g w_1, g w_2\rangle_{\mathbb{W}} = \langle w_1, w_2\rangle_{\mathbb{W}}\ \ (\forall w_1, w_2 \in \mathbb{W})\bigr\}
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
>    を満たすとき、組$(G, G')$を**双対対**（または簡約双対対、dual reductive pair）という。

シンプレクティック空間では$w_1, w_2$の張る平面で非退化対を切り出していくと次元は必ず偶数$2n$となり、適当な基底で表現行列は$J_{2n} = \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix}$となる（とくに$n = 1$では$\det g = 1$と同値になり$\mathrm{Sp}_2(F_0) = \mathrm{SL}_2(F_0)$に一致する）。

1979年に**ロジャー・ハウ**（Roger Howe [`[How79]`](../references/bibliography.md#bib-how79)）は、古典群の不変式論とテータ級数を表現論から統一し、双対対$(G, G')$の上で$\mathrm{Sp}(\mathbb{W})$のメタプレクティック被覆群がもつ**ヴェイユ表現**（[`[Weil1964]`](../references/bibliography.md#bib-weil1964)）を制限して$G$と$G'$の表現を結ぶ理論を提唱した。総実体$F$上のCM拡大$E/F$とエルミート空間$V, V'$があるとき、テンソル積空間$\mathbb{W} := V \otimes_E V'$にトレースの虚部で交代形式を入れると、$\mathrm{U}(V)$と$\mathrm{U}(V')$は互いに可換な作用として$\mathrm{Sp}(\mathbb{W})$に入り、双対対$(\mathrm{U}(V), \mathrm{U}(V'))$をなす。

低次元の線形代数でその仕組みを確かめよう。$\mathbb{C}$を$\mathbb{R}^2$（$u = x + iy \leftrightarrow {}^t(x, y)$）と見て標準エルミート内積$(u_1, u_2) = \overline{u_1}u_2$の虚部$\omega(u_1, u_2) := \operatorname{Im}(\overline{u_1}u_2) = x_1 y_2 - y_1 x_2$をとると、これは表現行列$J_2 = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$をもつシンプレクティック形式になる。絶対値$1$の複素数$e^{i\theta} \in \mathrm{U}(1)$を掛ける作用は$\mathbb{R}^2$上では回転行列$R(\theta) \in \mathrm{SO}(2) \subset \mathrm{SL}_2(\mathbb{R}) = \mathrm{Sp}_2(\mathbb{R})$を与え、$\mathrm{SL}_2(\mathbb{R})$の中で$\mathrm{SO}(2)$と可換な行列全体は$\mathrm{SO}(2)$自身に一致する（具体的な行列計算は<!--ex:seesaw-theta-chains#exr-52-3|問題 {n}.3-->[問題 52.3](../exercises/ex52.md#exr-52-3)<!--/ex--> (1)）。このように互いに相手全体の中心化群となる組が双対対である。

続いて1983年堅田シンポジウムの論集で**スティーヴン・クドラ**（Stephen S. Kudla [`[Kud84]`](../references/bibliography.md#bib-kud84)、序文、§1 Definition 1.3、および p. 249 の図式(1.13)・式(1.14)）は、1つのシンプレクティック空間$\mathbb{W}$の中に縦の包含関係$G \supseteq H$と$G' \supseteq H'$をもち、斜めに対をなす組$(G, H')$と$(H, G')$がともに双対対（クドラの枠組みでは一方の正規化群まで含める**弱い双対対** weak dual reductive pair も扱う）となる次の交差図式を導入した：

$$
\begin{array}{ccc}
G & & G' \\
\lvert & \times & \rvert \\
H & & H'
\end{array}
$$

ここで同じヴェイユ表現に由来する単一のテータ核$\theta(g; \varphi)$を$H$と$H'$に制限すると、一方の$H \to G'$リフトを$H'$へ制限したものと、他方の$H' \to G$リフトを$H$へ制限したものが、同じ$H \times H'$上の二重積分を通じて結ばれる。

クドラの原論文[`[Kud84]`](../references/bibliography.md#bib-kud84) p. 249 式(1.14)では、被覆群の中心指標を相殺して尖点形式$f, f'$を積分する規約を採っているため、テータリフト自体に$\overline{f(h)}$と複素共役が入り、内積$\langle \psi_1, \psi_2\rangle = \int \psi_1\overline{\psi_2}$のもとで

$$
\langle \theta_\varphi(f)|_{H'}, f'\rangle_{H'}
= \iint \theta(h h'; \varphi)\,\overline{f(h)}\,\overline{f'(h')}\,dh\,dh'
= \langle \theta_\varphi(f')|_H, f\rangle_H
$$

の形で書かれる。これに対し、本書では命題 52.1 や次節以降のリフトを常に第1引数について$\mathbb{C}$-線形に保つため、共役を内積の側と逆向きリフトの核に預ける別の規約を用いている。

歴史上重要な点として、クドラ自身も[`[Kud84]`](../references/bibliography.md#bib-kud84)の序文で指摘している通り、図式が与える内積の対称性だけでは終わらず、実際には非尖点的な級数の収束や両辺の周期の大きさを評価する側に固有の難しさが残る。さらに、次節以降で使う空間列$X_j, Y_j$は途中で階数差の符号が逆転するため、全段で上の古典的図式のような単純な群の包含関係そのものと同一視してはならず、クドラの式(1.14)一発で本章の主定理が導かれるわけでもない。

---

<a id="sec-52-3"></a>
## §52.3 二本の鎖とポアンカレ写像

::: prereq
### CM体の内在的複素共役とCMテータ核 | <!--ref:cm-fields-inert-primes#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->・<!--ref:cm-theta-behrend#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-cm-theta-and-inert-divisibility.md#def-50-1)<!--/ref-->
CM拡大$E/F$における内在的複素共役$\tau_E$と、補助組・CM型$\Phi$・テータ核の構成。

### 許容データの存在と尺度の関係 | <!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->・<!--ref:behrend-iwasawa-tower#thm-51-3|定理 {n}.3-->[定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->
許容データ$D$の存在と、パラメータ$m, r, k, t, M, N$およびCM型$\Phi$の選択。

### 有限巡回作用の位数と冪 | <!--ref:dirichlet-characters#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref-->
有限群の元の位数と剰余類群の基本性質。

### 有限次元正定値内積空間のリース表現 | <!--ref:seesaw-theta-chains#thm-52-1|定理 {n}.1-->[定理 52.1](#thm-52-1)<!--/ref-->
有限次元正定値エルミート空間における反線形汎関数の一意な表現。
:::

ここからは有限集合の模型を離れ、実際の証明に使う二本の鎖の舞台と左端の写像を固定する。まず<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->（サーナウの短縮版形式証明[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.eventually_exists_data`、解説[`[Rub26]`](../references/bibliography.md#bib-rub26) Step 11と照合）に基づき、固定した補助組$P = (q_0, d)$と$0 < \varepsilon < \frac{1}{100}$に対し、十分大きな自然数$x$に対して与えられる許容データ一式$D$（`New.Data`のすべての条件を満たす組）を$1$つ固定する。

このデータ$D$には次の整数・数体パラメータが組み込まれている。$m$は$\sqrt{x}$以上の最小の$2$冪（$x \ge 2$より$m$は正の偶数）、$r$は$x^5$以上の最小の$3$冪であり、$k := r + 1 - m > 0$、$t := 5r$とおく。また円分CM体$E$（最大総実部分体$F = E^+$）とそのCM型$\Phi$（$f := \#\Phi$）、および相異なる完全分解素数$p_0, p_1, N$の分解$M := p_0 p_1 = \alpha\overline{\alpha}$（$\pi_M = \alpha$）、$N = \beta\overline{\beta}$（`D.piN` $= \beta$）が定まっている。

[`[Ser26]`](../references/bibliography.md#bib-ser26)（`LabelsAndIndexTypes`の`X`, `RowIndex`, `Y`、`Parameters`の`signsY`、`Rows`の`isStd_spaceY_of_le`）の空間設定に従い、上段と下段のエルミート空間を定義しよう。ここでも「エルミート空間」と「そのユニタリ群上の保型形式空間」を明確に区別する。各添字$j \in \{0, 1, \dots, m\}$に対し、上段の$E$上エルミート空間$X_j$は階数

$$
n_j := \operatorname{rank}_E(X_j) = k + j(t + 1) \qquad (0 \le j \le m) \tag{52.4}
$$

をもち、すべての段$0 \le j \le m$で総正定値（標準正定値）である。一方、下段の$E$上エルミート空間$Y_j$は階数$\operatorname{rank}_E(Y_j) = r + jt$をもち、両者の階数差は

$$
n_j - (r + jt) = 1 - m + j \qquad (0 \le j \le m)
$$

となるため、$j = 0$の$1 - m < 0$から$j = m - 1$の$0$を経て、終点$j = m$では$+1$（すなわち$Y_m$の階数は$X_m$より$1$だけ小さい$n_m - 1$）へと途中で符号を反転させる。

さらに$Y_j$のエルミート形式の符号（無限素点での対角符号、実埋め込みごとに共通）は、最初の$r$個の基底番号$u \in \{0, 1, \dots, r - 1\}$について$A(u) := \max(u + 1 - k, 0)$とおくとき

$$
\varepsilon_{j, u} := (-1)^{A(u) + \min(A(u),\, j)} \qquad (0 \le u \le r - 1) \tag{52.5}
$$

と定められ、段$j$に応じて追加される残りの$jt$個の基底の符号はすべて$+1$である。

この式を手で分解すると構造が見える。$0 \le u \le k - 1$では$A(u) = 0$ゆえ全段で$\varepsilon_{j, u} = +1$である。一方$k \le u \le r - 1$では$a := A(u) = u + 1 - k$が$1$から$r - k = m - 1$までを動き、$a \le j$となる項では指数が$a + a = 2a$（偶数）になって符号$+1$へ切り替わり、$a > j$となる項では$(-1)^{a + j}$が交互に$\pm 1$をとる。

とくに$j = 0$では$a = 1, \dots, m - 1$に対する$(-1)^a$が並び、$m$が正の偶数ゆえ負符号がちょうど$m/2 \ge 1$個現れて$Y_0$は不定値空間になる。これに対し$j = m - 1$および$j = m$ではすべての$a \le m - 1 \le j$に対して$a \le j$が成り立つため、すべての符号が$+1$となり、$Y_{m-1}$と$Y_m$はともに標準正定値空間である（したがって「途中の$Y_j$がすべて不定値である」とは言えない）。

尺度の式だけを確認するため、<!--ch:behrend-iwasawa-tower-->[第51章](./ch51-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->の参考尺度$x = 5$（ここでは許容データの存在条件ではなく単なる尺度代入の例にすぎない）に数値を当てはめると、$m = 4,\ r = 6561,\ k = 6558,\ t = 32805$となる。このとき$a \in \{1, 2, 3\}$に対する$(-1)^{a + \min(a, j)}$は各$j$で次のように変化し、負符号の個数は$j = 0, 1, 2, 3, 4$で順に$2, 1, 1, 0, 0$となる。

| 段$j$ | $a = 1$ | $a = 2$ | $a = 3$ | $Y_j$の負符号数 | 空間の定値性 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $0$ | $-1$ | $+1$ | $-1$ | $2$ | 不定値 |
| $1$ | $+1$ | $-1$ | $+1$ | $1$ | 不定値 |
| $2$ | $+1$ | $+1$ | $-1$ | $1$ | 不定値 |
| $3$ | $+1$ | $+1$ | $+1$ | $0$ | 標準正定値 |
| $4$ | $+1$ | $+1$ | $+1$ | $0$ | 標準正定値 |

ここで総定値空間と不定値空間における保型形式の本質的な違いを確認しておこう。総正定値な$X_j$（および終点$Y_m$）では、<!--ref:algebraic-automorphic-forms#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-1)<!--/ref-->の通り無限素点のユニタリ群がコンパクトであるため、固定レベルの代数的保型形式は有限個の二重剰余類上のベクトル値関数（本質的に有限集合上の関数）に帰着し、内積も有限和で計算できる。これに対し不定値空間$Y_0$では無限素点の群$\mathrm{U}(Y_0)_\infty$が非コンパクトであり、指定した離散系列型の保型形式がなす空間が$\mathbb{C}$上有限次元であっても、各元は連続変数の商空間上で定義された関数<!--mn:mn-52-3-->であるため、その内積や周期には商空間上の連続積分が必要になる。

::: margin mn-52-3 | 有限次元空間と有限集合上の関数の違い | 連続変数の商空間上で定義された関数
有限次元ベクトル空間だからといって、ただちに有限集合上の重み付き和になるわけではありません。$Y_0$上の離散系列形式は微分方程式や重みの条件で次元が有限に抑えられていますが、関数自体は連続変数の商空間上で定義されているため、内積や周期は積分として測られます。
:::

次に、鎖の左端（$j = 0$）における$X_0$側の出発点と$Y_0$側の到着点、そして両者を結ぶポアンカレ写像を定式化しよう。[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Columns.SourceForm`は、$X_0$上でレベル`levelX 0`（不分岐素点の超特殊部分群を基本とし分岐素点に条件を課したコンパクト開部分群）をもち、列数と行列式指数で定まる指定重み表現$W_0$の代数的保型形式全体の空間（これを$\mathcal{A}_0(X_0)$と記す）を表す。さらに`ShortColumns.ramifiedSourceForms`は、$\mathcal{A}_0(X_0)$のうち$N = \beta\overline{\beta}$（$\beta = \mathrm{D.piN}$）に関して各素点$w \mid \beta$について次の分岐条件を満たす部分空間（これを$\mathcal{A}_0^{\mathrm{ram}}(X_0)$と記す）である。すなわち、$w$およびその共役$\overline{w}$以外の素点でレベル$1$を保ち、$w$においては剰余体の単元群に由来する位数$N - 1$の中心作用$Z_w$（`scalingGenerator`の`centralRep`による作用）が

$$
\sum_{i=0}^{N-2} Z_w^i \varphi = 0
$$

を満たす形式の全体である。この条件がなぜ不分岐成分を取り除くのか、有限巡回群の平均射影に関する次の初等補題から直ちに分かる。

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

を得る。したがって任意の$v \in V$で$P_Z(P_Z v) = \frac{1}{d}\sum_{i=0}^{d-1} Z^i(P_Z v) = \frac{1}{d}\sum_{i=0}^{d-1} P_Z v = P_Z v$となり$P_Z^2 = P_Z$が成り立つ。また$Z(P_Z v) = P_Z v$より$\operatorname{Im}(P_Z) \subseteq V^Z$であり、逆に$v \in V^Z$なら$P_Z v = \frac{1}{d}\sum_{i=0}^{d-1} v = v$ゆえ$V^Z \subseteq \operatorname{Im}(P_Z)$となる。

**(2)** $d \ge 1$より$P_Z v = 0 \iff \sum_{i=0}^{d-1} Z^i v = 0$である。任意の$v \in V$は$v = P_Z v + (v - P_Z v)$と分解され、$P_Z v \in \operatorname{Im}(P_Z) = V^Z$かつ$P_Z(v - P_Z v) = P_Z v - P_Z^2 v = 0$より$v - P_Z v \in \ker(P_Z)$である。

さらに$v \in V^Z \cap \ker(P_Z)$なら$v = P_Z v = 0$となるので直和分解$V = V^Z \oplus \ker(P_Z)$が従う。$Z$がユニタリなら$Z^{-1} = Z^*$より$\langle Z^i u, v\rangle_V = \langle u, Z^{-i} v\rangle_V$ゆえ$P_Z^* = \frac{1}{d}\sum_{i=0}^{d-1} Z^{d-i} = P_Z$となり、$u \in V^Z,\ w \in \ker(P_Z)$に対して$\langle u, w\rangle_V = \langle P_Z u, w\rangle_V = \langle u, P_Z w\rangle_V = 0$を得る。$\blacksquare$

補題 52.1 を$d = N - 1$の中心作用$Z_w$に適用すると、$\sum_{i=0}^{N-2} Z_w^i \varphi = 0$という条件は、不分岐レベルに落ちる中心不変成分$V^{Z_w}$を射影で除去し、$w$で真に分岐する中心指標成分だけを抜き出す操作であることが分かる。

続いて$Y_0$側の形式空間とポアンカレ写像$\Pi_{g, t_0}$の導入に移ろう。ここからは[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Rows`および`PoincareMap`の定式化を用い、収束と有限次元性を同文献の結果として整理したうえで、写像の定義と線形性を定理 52.1 (3)（リース表現）から導く。

[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Rows.principalForms`は、$Y_0$上の指定された離散系列型をもち、$M = p_0 p_1$の$\pi_M$を割る指定素点において単位元に還元される主レベルの部分群で不変な保型形式からなる空間（これを$\mathcal{P}(Y_0)$と記す）である。同文献において$\mathcal{P}(Y_0)$は商空間上の積分による正定値エルミート内積$\langle \cdot, \cdot\rangle_{Y_0}$（第1変数反線形・第2変数線形）をもち、$\mathbb{C}$上有限次元である。

さらに[`[Ser26]`](../references/bibliography.md#bib-ser26)の`PoincareMap`（`besselPeriod`および`inner_poincareAt`）に従い、$W_0$上の線形汎関数$t_0\colon W_0 \to \mathbb{C}$と無限成分$g \in \mathrm{U}(Y_0)_\infty$を固定する。ベッセル部分群$R_0 = U_0 \rtimes H_0$の元$r = uh$に対し、$\varphi \in \mathcal{A}_0(X_0)$の関数$W_\varphi(uh) := \psi_{U_0}(u)\,t_0\bigl(\rho(h_\infty^{-1})\varphi(h_f)\bigr)$をとると（$\psi_{U_0}$は非自明加法指標、$\rho$は無限成分の表現）、任意の$y \in \mathcal{P}(Y_0)$に対する**ベッセル周期**

$$
\Lambda_{g, t_0, \varphi}(y)
:= \int_{R_0(F) \backslash R_0(\mathbb{A}_F)} W_\varphi(r)\,\overline{y\bigl(r(g, 1)\bigr)}\,dr
$$

は絶対収束する（同文献の収束保証による）。このとき$y \mapsto \Lambda_{g, t_0, \varphi}(y)$は$y$に関して反線形、$\varphi$に関して線形な汎関数を定める。$\mathcal{P}(Y_0)$が有限次元正定値エルミート空間であるから、定理 52.1 (3)を適用すれば、すべての$y \in \mathcal{P}(Y_0)$に対して

$$
\langle y, \Pi_{g, t_0}\varphi\rangle_{Y_0}
= \int_{R_0(F) \backslash R_0(\mathbb{A}_F)} W_\varphi(r)\,\overline{y\bigl(r(g, 1)\bigr)}\,dr \tag{52.6}
$$

を満たす元$\Pi_{g, t_0}\varphi \in \mathcal{P}(Y_0)$が**ただ1つ存在**する。一意性と$\Lambda_{g, t_0, \varphi}$の$\varphi$に関する線形性により、$\Pi_{g, t_0}(a\varphi_1 + b\varphi_2) = a\,\Pi_{g, t_0}\varphi_1 + b\,\Pi_{g, t_0}\varphi_2$も直ちに成り立つ。

さらに[`[Ser26]`](../references/bibliography.md#bib-ser26)の`SeriesPeriod`（`poincare_eq_poincareMap_comp`）は、許容データ$D$が特別に選んだ組$(t_0, g) = (\mathrm{D.besselForm}, \mathrm{D.besselPoint})$に対して、$\Pi_{g, t_0}\varphi$が中心平行移動後の類座標を用いたベッセル関数の**ポアンカレ級数**に一致することを示している。以下ではこの特選点$(t_0, g)$に対する写像を単に$\Pi\colon \mathcal{A}_0(X_0) \to \mathcal{P}(Y_0)$と略記する（すべての$(t_0, g)$で同様の級数表示になるとは主張しない）。

---

<a id="sec-52-4"></a>
## §52.4 合成を比べる恒等式

::: prereq
### CMテータの原点微分と整性 | <!--ref:cm-theta-behrend#def-50-2|第{n}章 定義 {n}.2-->[第50章 定義 50.2](./ch50-cm-theta-and-inert-divisibility.md#def-50-2)<!--/ref-->・<!--ref:cm-theta-behrend#thm-50-1|定理 {n}.1-->[定理 50.1](./ch50-cm-theta-and-inert-divisibility.md#thm-50-1)<!--/ref-->
CM正規形での原点微分と、分母素数を避けたときの$p$進整性の制御。

### 許容データの分解素数とCM型 | <!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->・<!--ref:behrend-iwasawa-tower#prop-51-2|命題 {n}.2-->[命題 51.2](./ch51-behrend-sphere-and-iwasawa-tower.md#prop-51-2)<!--/ref-->
分解素数$M = p_0 p_1,\ N = \beta\overline{\beta}$、CM型$\Phi$（$f = \#\Phi$）、および大きさの条件。

### 多段合成の随伴とシーソー原理 | <!--ref:seesaw-theta-chains#thm-52-1|定理 {n}.1-->[定理 52.1](#thm-52-1)<!--/ref-->・<!--ref:seesaw-theta-chains#prop-52-1|命題 {n}.1-->[命題 52.1](#prop-52-1)<!--/ref-->
多段リフトの随伴順序反転、および共通核の制限による有限シーソー恒等式。

### 二本の鎖の空間列とポアンカレ写像 | <!--ref:seesaw-theta-chains#sec-52-3|§{n}.3-->[§52.3](#sec-52-3)<!--/ref-->
空間列$X_j, Y_j$（$0 \le j \le m$）、分岐部分空間$\mathcal{A}_0^{\mathrm{ram}}(X_0)$、およびポアンカレ写像$\Pi_{g, t_0}$。
:::

左端$X_0$と$Y_0$をポアンカレ写像$\Pi_{g, t_0}$で結んだので、次はいよいよ$X_0 \to \cdots \to X_m$の上の鎖と$Y_0 \to \cdots \to Y_m$の下の鎖を定義し、終点$Y_m$の空間で両者を比較する。その前に、後の章（<!--ch:doubling-rallis-->[第55章](../outline.md#ch-doubling-rallis)<!--/ch-->・<!--ch:arithmetic-lower-bound-->[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->）でグラム行列式比からヘッケ$L$値を取り出すために必要な**捻り指標**の定義を[`[Ser26]`](../references/bibliography.md#bib-ser26)（`LevelAndTwists.Twist`）に沿って正確に押さえておこう。

$\xi$を重み$0$の$\mathrm{U}(1)$保型指標とする。有限素点の集合$Q$で、$\xi$の局所剰余指標が非自明となる有限素点全体の集合がちょうど$Q$に一致し、$Q$とその内在的複素共役$\overline{Q}$が交わらず（$Q \cap \overline{Q} = \emptyset$）、さらにノルム積$q := \prod_{v \in Q}\mathrm{N}(v)$（$Q = \emptyset$のときは$q = 1$）が$\gcd(q, MN) = 1$を満たすとき、$\xi$を（データ$D$に許容される）**捻り指標**（twist）という。なお<!--ch:doubling-rallis..arithmetic-lower-bound-->[第55章](../outline.md#ch-doubling-rallis)〜[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->で使う`MFoldTwist`は$\xi, \xi^2, \dots, \xi^m$のすべてが非自明分岐をもつという強い条件を課すが、本章の定理では$Q = \emptyset$（自明指標、$q = 1$）も含む一般の`Twist`全体を扱う。

許容される捻り指標$\xi$ごとに、二本の鎖が次のように定義される（[`[Ser26]`](../references/bibliography.md#bib-ser26)の`RowChain`および`Columns`）。

- **下の鎖$\iota_\xi$（`RowChain.liftY`と`lowerChain`）**
  各段$j \to j + 1$（$0 \le j \le m - 1$）に対して、指定テータ核の積分にレベル指数を掛けた線形リフト`liftY`を定め、$Y_0$から$Y_m$まで$m$段合成した線形写像を$\iota_\xi\colon \mathcal{P}(Y_0) \to \mathcal{A}(Y_m)$とおく。終点$Y_m$は§52.3で確かめた通り標準正定値であるため、$\mathcal{A}(Y_m)$は有限集合上の代数的保型形式空間になる。
- **上の鎖と制限込み合成リフト$B_{\xi, \Psi}$（`Columns.compositeLift`）**
  上段$X_0 \to \cdots \to X_m$では、正の偶数$m$に対して連続する$2$段ずつを束ね、各組における有限アデール平行移動テンソルの有限一次結合（貼り合わせた鎖データ$\Psi$、`IsChainDatum`）を核に挿入して$X_m$の保型形式空間$\mathcal{A}(X_m)$へリフトする。さらに`Columns.compositeLift`は$X_m$に到達した後に`restrictToY`——すなわち部分群埋め込み$\operatorname{diag}(h, 1)$への制限、値空間の分岐写像、およびスカラー因子$\prod_{\tau \in \Phi} \tau(\overline{\beta})^{-\mathrm{branchExponent}(\tau)}$の乗算——を**すでに内部に含んだ合成写像**として定義される。これを$B_{\xi, \Psi}\colon \mathcal{A}_0(X_0) \to \mathcal{A}(Y_m)$と記す（すでに制限を含んでいるので、終点で二重に制限を重ねてはならない）。

二つの鎖がどこで分岐し、どこで出会うのかを次の静止図に整理する。

<a id="fig-52-01"></a>
::: figure fig-52-01 静止図 52.1：二本のテータリフト鎖と終点での比較（未実装）
上段$X_0 \to \cdots \to X_m$と下段$Y_0 \to \cdots \to Y_m$はそれぞれ各ユニタリ群上の保型形式空間の略記であり、左端の$\Pi_{g, t_0}$と右端の`restrictToY`のみが縦の矢印として結ばれる。中間段には縦矢印が存在しないため、§52.2で見た単一の弱い双対対の包含図式とは別の構造であり、終点$Y_m$において下の経路$\iota_\xi(\Pi_{g, t_0}\varphi)$が$c_{\mathrm{ss}}$倍の上の制限後経路$B_{\xi, \Psi_\xi}\varphi$に一致することが読み取れる。
:::

二本の鎖を結びつける中心定理が、[`[Ser26]`](../references/bibliography.md#bib-ser26)（`SeesawIdentity`の`New.Data.seesaw_identity`、解説[`[Rub26]`](../references/bibliography.md#bib-rub26) Step 11、原版[`[Alp26]`](../references/bibliography.md#bib-alp26)）で証明されている次の**保型シーソー恒等式**である。ここでは文献の結果の正確な主張・量化の順序・鎖データの整性条件と係数和上界を明示したうえで、直後の定理 52.3 を本書で導く。

<a id="thm-52-2"></a>
> **定理 52.2（二本の鎖の保型シーソー恒等式）**
> 許容データ$D$、値空間$W_0$上の線形汎関数$t_0$、および無限成分$g \in \mathrm{U}(Y_0)_\infty$を固定する。このとき、捻り指標$\xi$にも保型形式$\varphi$にも依存しない非零複素定数$c_{\mathrm{ss}} \in \mathbb{C}^\times$が存在して、$D$に許容される**任意の**捻り指標$\xi$（分岐素点集合$Q$、ノルム積$q$、$\gcd(q, MN) = 1$）に対して、有限アデール平行移動の組上の有限台関数$\Psi_\xi$（`IsChainDatum`；$\xi$には依存し得るが$\varphi$には依存しない）が存在し、次が成り立つ。
>
> 1. **終点$Y_m$における二つの鎖の一致**
>    すべての分岐出発形式$\varphi \in \mathcal{A}_0^{\mathrm{ram}}(X_0)$（`ramifiedSourceForms`）に対して
>
>    $$
>    \iota_\xi(\Pi_{g, t_0}\varphi) = c_{\mathrm{ss}}\,B_{\xi, \Psi_\xi}\varphi \tag{52.7}
>    $$
>
>    が$\mathcal{A}(Y_m)$において成り立つ。
> 2. **鎖データ$\Psi_\xi$の台・整性・不変性と係数上界**
>    - $\Psi_\xi$の台に現れる有限アデール平行移動の組は、$Mq$と互いに素なすべての有限素点で$0$であり、$\overline{\pi_M}$を掛ければ$q$と互いに素なすべての有限素点で整になる。
>    - 各係数$\Psi_\xi(z)$は$q$の外で整（$q$を割らないすべての素点で代数的整数として整）であり、貼り合わせたテンソルは各段のレベルの同時作用（終点では単位元のみからなる自明群）のもとで不変である。
>    - とくに$Q = \emptyset$（捻りなし、$q = 1$）のとき、任意の体自己同型$\sigma\colon \mathbb{C} \to \mathbb{C}$に対して
>
>      $$
>      \sum_{z} \bigl\lvert\sigma\bigl(\Psi_\xi(z)\bigr)\bigr\rvert \le M^{3 f m n_m^2} \qquad (f := \#\Phi) \tag{52.8}
>      $$
>
>      が成り立つ。

定理 52.2 の証明の道筋は、§52.1〜§52.2で組んだ有限模型の構造を保型積分へ押し広げたものである。終点$\mathcal{A}(Y_m)$の任意の試験形式との内積をとり、下の鎖$\iota_\xi$を定理 52.1 (2)と同様に逆順の随伴で$Y_0$へ戻したうえで、ベッセル周期(52.6)の積分を各段で順次開展する。すると外側の連続な実積分が定数$c_{\mathrm{ss}}$（および局所テータ因子の積）を切り出し、有限素点側の安定化群の重み$\operatorname{vol}(K)/\#\Gamma_i$（<!--ref:algebraic-automorphic-forms#thm-49-3|第{n}章 定理 {n}.3-->[第49章 定理 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-3)<!--/ref-->）を伴う有限類和が、$2$段ずつ束ねた上段$X_0 \to \cdots \to X_m$の平行移動テンソルの有限一次結合$\Psi_\xi$へ集約される。

ただし実際の証明では、再生核公式や無限次元の交換を安易に自動成立と仮定することはできない。非コンパクトな商空間上の多段テータ積分が各段で絶対収束すること、そして局所テータ級数の貼り合わせから生じる分母が$q$と$\overline{\pi_M}$以外に出ず、すべての複素埋め込み（体自己同型$\sigma$）のもとでも係数絶対和が$M^{3 f m n_m^2}$を超えないことの厳密な制御が別途必要になる。

ここで量化子の順序に注目したい。もし$c_{\mathrm{ss}}$が$\xi$ごとに変わるなら、後続の章で捻り$\xi$を動かして$\iota_\xi(z)$の比をとったときに定数が相殺されないが、定理 52.2 では非零定数が捻り指標にも形式にもよらない<!--mn:mn-52-4-->ため、一斉に吸収することができる。

::: margin mn-52-4 | 一斉正規化を可能にする量化の順序 | 非零定数が捻り指標にも形式にもよらない
$\exists c_{\mathrm{ss}} \in \mathbb{C}^\times\ \forall \xi\ \exists \Psi_\xi\ \forall \varphi$という量化順序が鍵です。$c_{\mathrm{ss}}$が$\xi$より前に固定されているからこそ、$\xi$に依存しない1つのベクトル$z_\varphi := c_{\mathrm{ss}}^{-1}\Pi\varphi$を定められます。
:::

この量化順序と$c_{\mathrm{ss}} \ne 0$を用いて、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`ShortAndEnough.exists_lowerChain_poincare_eq`にあたる一斉等式を定理 52.2 から導こう。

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
> が成り立つ（ここで$\Psi_\xi$は定理 52.2 で$\xi$に対して与えられる鎖データである）。

**証明.** 定理 52.2 で固定された定数$c_{\mathrm{ss}} \in \mathbb{C}^\times$は$\xi$にも$\varphi$にも依存しない非零複素数であるから、$c_{\mathrm{ss}}^{-1}$もまた$\xi, \varphi$から独立に定まり、$\Pi$の$\mathbb{C}$-線形性（§52.3）より$\varphi \mapsto z_\varphi = c_{\mathrm{ss}}^{-1}\Pi\varphi$は$\mathcal{A}_0^{\mathrm{ram}}(X_0) \to \mathcal{P}(Y_0)$の$\mathbb{C}$-線形写像である。さらに任意の許容捻り指標$\xi$に対して下の鎖$\iota_\xi\colon \mathcal{P}(Y_0) \to \mathcal{A}(Y_m)$は$\mathbb{C}$-線形であり、定理 52.2 (1)を$(t_0, g) = (\mathrm{D.besselForm}, \mathrm{D.besselPoint})$に適用すれば$\iota_\xi(\Pi\varphi) = c_{\mathrm{ss}}\,B_{\xi, \Psi_\xi}\varphi$となるから、

$$
\iota_\xi(z_\varphi)
= \iota_\xi\bigl(c_{\mathrm{ss}}^{-1}\,\Pi\varphi\bigr)
= c_{\mathrm{ss}}^{-1}\,\iota_\xi(\Pi\varphi)
= c_{\mathrm{ss}}^{-1}\bigl(c_{\mathrm{ss}}\,B_{\xi, \Psi_\xi}\varphi\bigr)
= B_{\xi, \Psi_\xi}\varphi
$$

がすべての$\xi$と$\varphi \in \mathcal{A}_0^{\mathrm{ram}}(X_0)$について同時に成立する。$\blacksquare$

ここで重要な落とし穴を確認しておこう。$c_{\mathrm{ss}} \ne 0$であって等式(52.7)や(52.9)が成り立ったとしても、もしある$\varphi \ne 0$について$\Pi\varphi = 0$（あるいは$\iota_\xi(z_\varphi) = 0$）であれば、両辺がともに$0 = c_{\mathrm{ss}}\cdot 0$として一致する。したがって**定理 52.2 および定理 52.3 だけからは、各像の非零性も写像$\Pi$や$\iota_\xi$の単射性も一切従わない**。

冒頭に掲げた「なぜ二本の鎖を往復する必要があるのか」という問いに対する答えがここで揃った。定理 52.3 の等式$\iota_\xi(z_\varphi) = B_{\xi, \Psi_\xi}\varphi$によって、出発点$\varphi$（およびその平行移動と射影）の族は、下段の終点像$\iota_\xi(z_\varphi)$としても上段の終点像$B_{\xi, \Psi_\xi}\varphi$としてもまったく同じベクトルを$\mathcal{A}(Y_m)$内に与える。次章以降の目標は、まさにこの両辺の利点を同じグラム行列式の上で噛み合わせることにある。

::: tip ここを覚えておこう（後の章への伏線）：等式(52.9)の右辺と左辺が分担する二つの評価
次章<!--ch:theta-lifts-->[第53章](../outline.md#ch-theta-lifts)<!--/ch-->では、$\Pi$を平行移動・射影した族に対し一次評価と二次モーメント上界を組み合わせて多数の線形独立列を抽出する（定理B）。続いて<!--ch:gram-upper-bound-->[第54章](../outline.md#ch-gram-upper-bound)<!--/ch-->では等式(52.9)の右辺$B_{\xi, \Psi_\xi}$の整性と係数和上界(52.8)から独立列の長さ・同時整化指数の解析的上界（定理A）を導き、<!--ch:doubling-rallis-->[第55章](../outline.md#ch-doubling-rallis)<!--/ch-->〜<!--ch:arithmetic-lower-bound-->[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->では左辺$\iota_\xi(z_\varphi)$の捻り比にラリス内積公式と数体の積公式を適用して算術的下界（定理C）を導き、<!--ch:main-inequality-->[第57章](../outline.md#ch-main-inequality)<!--/ch-->の主要不等式へ合流させます。
:::

---

<a id="sec-52-5"></a>
## §52.5 演習問題

---

<a id="col-52-01"></a>
::: info 章末余白コラム：双対対のシーソー原理——難しさはどこへ移ったのか
二つの空間を結ぶテータ核の内積公式は、**アンドレ・ヴェイユ**（André Weil）の1964年論文[`[Weil1964]`](../references/bibliography.md#bib-weil1964)でメタプレクティック群上のユニタリ表現（ヴェイユ表現）が定式化され、**ロジャー・ハウ**（Roger Howe）の1979年論文[`[How79]`](../references/bibliography.md#bib-how79)で「互いに中心化群となる簡約部分群の組」すなわち双対対の概念が整備されたことで現代的な枠組みを得た。

この枠組みの中で「制限」と「テータリフト」を内積で入れ替える原理を初めて**シーソー**（seesaw）と名づけて整理したのが、**スティーヴン・クドラ**（Stephen S. Kudla）である。1983年夏の堅田シンポジウムの報告集（1984年刊）に収録された論文[`[Kud84]`](../references/bibliography.md#bib-kud84)の序文と第1節（Definition 1.3、p. 249 の図式(1.13)・式(1.14)）で、クドラは交差する二つの双対対$(G, H')$と$(H, G')$（およびその一般化である弱い双対対）を描き、同じ大きなヴェイユ表現から生まれるテータ核の積分順序を交換することで、一方の制限と他方の制限が内積のもとで釣り合うことを示した。

クドラの時代、シーソー原理は主に低次元の保型形式の周期計算や非消滅問題において、未知の大きな空間上の積分を扱いやすい小さな部分群上の積分に置き換えるために使われた。ただしクドラ自身が序文で明記していた通り、図式の対称性そのものは形式的であり、非尖点的な級数の収束や両辺の量を実際に評価する難しさは別の側へ移るにすぎない。

それから40年余りを経た2026年の証明（[`[Alp26]`](../references/bibliography.md#bib-alp26)、[`[Ser26]`](../references/bibliography.md#bib-ser26)）では、その「移った先の難しさ」が二本の長い鎖の上で正面から姿を変えている。上段$X_0 \to \cdots \to X_m$の側には、$2$段ずつ束ねた平行移動の鎖データ$\Psi_\xi$の分母と係数絶対和$M^{3 f m n_m^2}$を制御する算術的な課題が集中し、下段$Y_0 \to \cdots \to Y_m$の側には、左端のポアンカレ像$\Pi\varphi$が零に潰れず多数の独立列を張ることを二次モーメントで確かめる解析的な課題が集中する。本章の恒等式(52.9)は、その二つの難題を一つの同じ終点ベクトルの上で噛み合わせる蝶番なのである。
:::
