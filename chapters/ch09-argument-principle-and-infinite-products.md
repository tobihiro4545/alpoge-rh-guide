# 第<!--chnum:argument-products-->9<!--/chnum-->章 境界を歩いて零点を数える——偏角の原理・無限積と$\sin\pi z$の分解

<!--ch:residues-->[第8章](./ch08-laurent-series-and-residues.md)<!--/ch-->の留数定理は、単連結領域内の有限個の特異点を囲む周回積分を留数和へ還元した。本章ではこれを2方向へ押し広げる。

第1の問いは「境界を歩くだけで内部の零点と極を数えられるか」である。たとえば$f(z) = \frac{(z - 1/2)^2}{z - 2}$は単位円板$D(0, 1)$の内部に$2$位の零点$z = \frac{1}{2}$、外部に$1$位の極$z = 2$を持つ。対数微分をとると
$$
\frac{f'(z)}{f(z)} = \frac{2}{z - 1/2} - \frac{1}{z - 2}
$$
となり、正の向きの単位円$C(0, 1)$上で積分して$2\pi i$で割ると内部の零点重複度$2$だけが返る。極を内部の$z = -\frac{1}{2}$へ移した$\frac{(z - 1/2)^2}{z + 1/2}$なら$2 - 1 = 1$である。一般の有理型関数でも境界1周だけで零点と極の差が決まり、さらに境界上の支配項を小さく摂動しても零点数が変わらないのはなぜか。

第2の問いは「無限個の零点から関数を組み立てられるか」である。整数点$\mathbb{Z}$に単純零点を持つ$\sin(\pi z)$を
$$
\sin(\pi z) = \pi z \prod_{n=1}^\infty \left(1 - \frac{z^2}{n^2}\right)
$$
と厳密に表せるのか。<!--ch:zeta-euler-->[第3章](./ch03-zeta-and-euler-product.md)<!--/ch--><!--ref:zeta-euler#sec-3-4|§{n}.4-->[§3.4](./ch03-zeta-and-euler-product.md#sec-3-4)<!--/ref-->で触れた1735年のオイラーの着想（[`[Eul1735]`](../references/bibliography.md#bib-eul1735)）を複素解析で正当化するには、同じ零点を持つ関数同士の無零点因子$e^{g(z)}$の自由度を封じる必要がある。

本章では<!--ref:argument-products#sec-9-1|§{n}.1-->[§9.1](#sec-9-1)<!--/ref-->で有理型関数と**偏角の原理**（argument principle）、<!--ref:argument-products#sec-9-2|§{n}.2-->[§9.2](#sec-9-2)<!--/ref-->で**ルーシェの定理**と有理型恒等式の伝播を証明する。続く<!--ref:argument-products#sec-9-3|§{n}.3-->[§9.3](#sec-9-3)<!--/ref-->で**無限積**（infinite product）の収束理論と$\pi\cot(\pi z)$の部分分数展開を導き、<!--ref:argument-products#sec-9-4|§{n}.4-->[§9.4](#sec-9-4)<!--/ref-->で正弦関数の無限積表示を完成させる。これらは<!--ch:gamma-function-->[第10章](./ch10-gamma-function-and-reflection.md)<!--/ch-->の$\Gamma(s)$、<!--ch:hadamard-product-->[第12章](./ch12-stirling-jensen-and-hadamard-product.md)<!--/ch-->のアダマール積、<!--ch:zeros-->[第13章](./ch13-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の$N(T)$へ直結する柱である。

---

<a id="sec-9-1"></a>
## §9.1 有理型関数と偏角の原理——境界を一周すれば内部の零点と極が数えられる

::: prereq
### 定理 7.1（一致の定理と零点の孤立性） | <!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->
恒等的に零でない正則関数の零点の孤立性と局所因数分解。

### 定理 8.2（孤立特異点の分類と極の位数） | <!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->
除去可能特異点の補完、$m$位の極の因数分解と$|f(z)| \to +\infty$。

### 補題 8.1（巻き数の整数性と偏角の持ち上げ） | <!--ref:residues#lem-8-1|第{n}章 §{n}.3 補題 {n}.1-->[第8章 §8.3 補題 8.1](./ch08-laurent-series-and-residues.md#lem-8-1)<!--/ref-->
閉曲線の巻き数の整数性と連続・区分的$C^1$級な偏角の持ち上げ。

### 定理 8.3（留数定理） | <!--ref:residues#thm-8-3|第{n}章 §{n}.3 定理 {n}.3-->[第8章 §8.3 定理 8.3](./ch08-laurent-series-and-residues.md#thm-8-3)<!--/ref-->
単連結領域内の有限個特異点を除く閉曲線積分の留数和表示。
:::

$\zeta(s)$や$\cot(\pi z)$（以下、$\sin z \ne 0$で$\cot z := \frac{\cos z}{\sin z}$、$\cos z \ne 0$で$\tan z := \frac{\sin z}{\cos z}$と定める）のように、領域内の特異点がすべて極だけからなる関数を**有理型関数**（meromorphic function）という。まず有理型関数と、零点の重複度を正・極の位数を負で統一する**位数**を定めよう。

<a id="def-9-1"></a>
> **定義 9.1（有理型関数と点における位数）**
> 1. 領域$\Omega \subset \mathbb{C}$上の**有理型関数**とは、$\Omega$内に集積点を持たない部分集合$P \subset \Omega$が存在して、$f$が$\Omega \setminus P$上で正則であり、各$a \in P$が$f$の極であるような関数をいう<!--mn:mn-9-1-->。除去可能特異点は<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref--> (1)で正則に補完して同一視し、$P$は真の極全体の集合として一意に定める。
>
>    ::: margin mn-9-1 | 集積点を持たない集合 | $\Omega$内に集積点を持たない部分集合$P \subset \Omega$
>    任意の$a \in \Omega$に対し$D(a, r) \subset \Omega$かつ$D^*(a, r) \cap P = \emptyset$なる$r > 0$が存在することを意味します。よって$\Omega \setminus P$は開集合です（$P$が$\partial\Omega$に集積したり無限遠へ発散したりすることは許されます）。
>    :::
>
> 2. 領域$\Omega$上の有理型関数$f$が**恒等的に零でない**（$\Omega \setminus P$上で$f \not\equiv 0$）とき、各$a \in \Omega$の**位数**（order）$\operatorname{ord}_a(f) \in \mathbb{Z}$を次で定める：
>    - $a \in \Omega \setminus P$かつ$f(a) \ne 0$のとき、$\operatorname{ord}_a(f) := 0$。
>    - $a \in \Omega \setminus P$かつ$f(a) = 0$のとき、局所因数分解$f(z) = (z - a)^m h(z)$（$h$は正則かつ$h(a) \ne 0$、下の<!--ref:argument-products#lem-9-1|補題 {n}.1-->[補題 9.1](#lem-9-1)<!--/ref-->で一意性を確認）の$m \in \mathbb{N}$を**重複度**（multiplicity）といい、$\operatorname{ord}_a(f) := m$。
>    - $a \in P$が$m$位の極（$m \in \mathbb{N}$）のとき、$\operatorname{ord}_a(f) := -m$。
>
>    なお$f$が恒等的に零の場合（$P = \emptyset$かつ$f \equiv 0$）には、$\operatorname{ord}_a(f)$も対数微分$f'/f$も定義しない。

対数微分$f'/f$へ留数定理を適用するための基礎事実をまとめる。

<a id="lem-9-1"></a>
> **補題 9.1（有理型関数の零点・極の孤立性と対数微分の留数）**
> 領域$\Omega \subset \mathbb{C}$上の恒等的に零でない有理型関数$f$（極集合$P$）について、次が成り立つ：
>
> 1. **穿孔領域の連結性と孤立性**：$\Omega \setminus P$は連結な領域であり、零点集合$Z_f := \{z \in \Omega \setminus P : f(z) = 0\}$は$\Omega$内に集積点を持たない。各$a \in \Omega$に対し$k := \operatorname{ord}_a(f) \in \mathbb{Z}$は一意に定まり、十分小さい$r > 0$の$D^*(a, r) \subset \Omega \setminus (Z_f \cup P)$上で$f(z) = (z - a)^k h(z)$を満たす$D(a, r)$上正則かつ$h(a) \ne 0$な関数$h$が存在する。また$S := Z_f \cup P$と任意のコンパクト集合$K \subset \Omega$の交わり$K \cap S$は有限集合である。
> 2. **対数微分$f'/f$の留数**：$\frac{f'}{f}$は$\Omega \setminus S$上で正則であり$\Omega$上の有理型関数を定める。$a \notin S$なら$a$で正則、$a \in S$なら$a$は$\frac{f'}{f}$の単純極であって、
>
>    $$
>    \operatorname{Res}_{z=a} \frac{f'(z)}{f(z)} = \operatorname{ord}_a(f)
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

次に$Z_f$が$\Omega$内に集積点$a \in \Omega$を持つと仮定する（$z_n \in Z_f \setminus \{a\},\ z_n \to a$）。$a \in \Omega \setminus P$なら領域$\Omega \setminus P$上の<!--ref:identity-continuation#thm-7-1|定理 {n}.1-->[定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->より$f \equiv 0$で矛盾、$a \in P$なら<!--ref:residues#thm-8-2|定理 {n}.2-->[定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->(2)より$\lim_{z \to a}|f(z)| = +\infty$で$f(z_n) = 0$に矛盾する。よって$Z_f$と$S = Z_f \cup P$は$\Omega$内に集積点を持たない。

局所因数分解は、$a \notin S$なら$k = 0,\ h = f$、$a \in Z_f$なら<!--ref:identity-continuation#thm-7-1|定理 {n}.1-->[定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->の証明の因数分解、$a \in P$なら<!--ref:residues#thm-8-2|定理 {n}.2-->[定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->(2)による。$h(a) \ne 0$と連続性から十分小さい$r > 0$で$D(a, r)$上$h \ne 0$かつ$D^*(a, r) \subset \Omega \setminus S$。別表示$f(z) = (z - a)^{k_1}\widetilde{h}(z)$（$\widetilde{h}(a) \ne 0$）があれば$(z - a)^{k - k_1} = \widetilde{h}(z)/h(z)$が$z \to a$で非零有限極限を持つゆえ$k = k_1$と一意である。さらにコンパクト集合$K \subset \Omega$で$K \cap S$が無限ならボルツァーノ＝ワイエルシュトラスの定理から$K \subset \Omega$内に$S$の集積点が生じて矛盾ゆえ、$K \cap S$は有限集合である。

**(2)** $\Omega \setminus S$上で$f$は正則かつ非零ゆえ$f'/f$は正則。各$a \in \Omega$の$D^*(a, r)$で(1)の$f(z) = (z - a)^k h(z)$（$k = \operatorname{ord}_a(f)$）を微分して割ると、
$$
\frac{f'(z)}{f(z)} = \frac{k}{z - a} + \frac{h'(z)}{h(z)}
$$
を得る。$h'/h$は$D(a, r)$上正則ゆえ、$k = 0$なら$a$で正則、$k \ne 0$なら単純極で留数は$k = \operatorname{ord}_a(f)$である。$\blacksquare$

単連結領域条件を保ちつつ、**偏角の原理**を確立しよう。

<a id="thm-9-1"></a>
> **定理 9.1（偏角の原理）**
> 単連結領域$\Omega \subset \mathbb{C}$上の**恒等的に零でない**有理型関数$f$に対し、$S := Z_f \cup P$が**有限集合**であるとする（より広い領域$\widetilde{\Omega}$上の有理型関数でも、$\overline{\Omega} \subset \widetilde{\Omega}$なる有界単連結領域$\Omega$へ制限すれば<!--ref:argument-products#lem-9-1|補題 {n}.1-->[補題 9.1](#lem-9-1)<!--/ref-->(1)から自動成立する）。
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

**証明.** **(1)** <!--ref:argument-products#lem-9-1|補題 {n}.1-->[補題 9.1](#lem-9-1)<!--/ref-->(2)より$f'/f$は$\Omega \setminus S$上正則、各$c \in S$の留数は$\operatorname{ord}_c(f)$である。<!--ref:residues#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-laurent-series-and-residues.md#thm-8-3)<!--/ref-->（留数定理）を適用し$2\pi i$で割れば、$S = Z_f \cup P$（互いに素）から(1)を得る。

**(2)** $\gamma$の各$C^1$小区間上で$f$は正則（<!--ref:cauchy-integral#thm-6-5|第{n}章 定理 {n}.5-->[第6章 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (1)より$f'$は連続）ゆえ、<!--ref:cauchy-integral#lem-6-1|第{n}章 補題 {n}.1-->[第6章 補題 6.1](./ch06-cauchy-integral-and-analyticity.md#lem-6-1)<!--/ref-->の連鎖律により$\Gamma = f \circ \gamma$は区分的$C^1$級で$\Gamma'(t) = f'(\gamma(t))\gamma'(t)$、さらに$\Gamma(t) \ne 0$、$\Gamma(t_0) = \Gamma(t_1)$である。線積分と巻き数の定義（<!--ref:residues#def-8-3|第{n}章 定義 {n}.3-->[第8章 定義 8.3](./ch08-laurent-series-and-residues.md#def-8-3)<!--/ref-->）より、
$$
\begin{aligned}
\frac{1}{2\pi i}\int_\gamma \frac{f'(z)}{f(z)}\,dz
&= \frac{1}{2\pi i}\int_{t_0}^{t_1} \frac{\Gamma'(t)}{\Gamma(t)}\,dt \\
&= \operatorname{Ind}(\Gamma, 0)
\end{aligned}
$$
となり、<!--ref:residues#lem-8-1|第{n}章 補題 {n}.1-->[第8章 補題 8.1](./ch08-laurent-series-and-residues.md#lem-8-1)<!--/ref--> (2)から$\operatorname{Ind}(\Gamma, 0) = \frac{1}{2\pi}\Delta_\gamma\arg f$を得る。$\blacksquare$

<!--ref:argument-products#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref-->の仮定が破れる例外を確認しておこう。
- **$f \equiv 0$**：零点が孤立せず$f'/f$も偏角も定義できない。
- **$\gamma$上の零点・極**：$f(z) = z - 1$や$\frac{1}{z - 1}$と$\gamma = C(0, 1)$では$z = 1$で被積分関数が発散し、線積分も連続偏角変化も**未定義**となる<!--mn:mn-9-2-->。

  ::: margin mn-9-2 | 境界迂回の具体計算 | 線積分も連続偏角変化も**未定義**となる
  境界上の零点を外側・内側へわずかに避けたときの積分値の跳びは<!--ex:argument-products#exr-9-1|問題 {n}.1-->[問題 9.1](../exercises/ex09.md#exr-9-1)<!--/ex-->で計算します。
  :::

- **単連結性欠如・一般の巻き数**：円環$A(0; \frac{1}{2}, 2)$上の$f(z) = z$と$C(0, 1)$では領域内に零点も極もないのに左辺が$1$になる。また時計回りや2重巻きでは各寄与に$\operatorname{Ind}(\gamma, \cdot)$が掛かる。

具体例として相異なる実数$a, b$に対する$f(z) := \frac{(z - a)^2}{z - b}$（$\Omega = \mathbb{C},\ \gamma = C(0, 1)$）を見る。$z = a$が$2$位の零点、$z = b$が$1$位の極であり（$a = b$なら約分で$z - a$に退化）、$|a|, |b| \ne 1$では$\operatorname{Ind}(f \circ C(0, 1), 0) = N_0 - N_\infty$が4通りに決まる：$|a| < 1 < |b|$で$+2$、$|a|, |b| < 1$で$+1$、$|b| < 1 < |a|$で$-1$、$|a|, |b| > 1$で$0$。境界$|a| = 1$または$|b| = 1$では未定義となり、そこを境に巻き数が跳ぶ。

<a id="fig-09-01"></a>
::: figure fig-09-01 対話型図解 9.1：偏角の原理の巻き数カウンタ
1. $a = 0.4$（内側）、$b = -1.6$（外側）に置き、$f(z) = \frac{(z - a)^2}{z - b}$の像曲線が原点を反時計回りに$2$周（$\Delta\arg f = 4\pi$）することを確かめよう。
2. 極$b$を$-1.6$から$-0.5$へ単位円内へ入れ、$b = -1$で未定義となった後に巻き数が$+2$から$+1$へ$1$減る理由を<!--ref:argument-products#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref-->から説明しよう。
3. 零点$a$を$0.4$から$1.6$へ出し、$a = 1$を跨ぐ瞬間に巻き数が$+1$から$-1$へ$2$だけ跳ぶ様子を確かめよう。
:::

::: tip ここを覚えておこう（後の章への伏線）：偏角の原理が$\zeta(s)$の非自明零点を数える
<!--ref:argument-products#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref-->は<!--ch:zeros-->[第13章](./ch13-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の**リーマン＝フォン・マンゴルトの零点個数公式**$N(T) = \frac{T}{2\pi}\log\frac{T}{2\pi e} + O(\log T)$の心臓部です。臨界帯を囲む長方形に沿う$\xi(s)$の偏角変化から内部の零点総数が決まり、<!--ch:explicit-formula-->[第18章](../outline.md#ch-explicit-formula)<!--/ch-->の明示公式における$-\frac{\zeta'(s)}{\zeta(s)}$の留数和も<!--ref:argument-products#lem-9-1|補題 {n}.1-->[補題 9.1](#lem-9-1)<!--/ref-->の直接の延長にあります。
:::

---

<a id="sec-9-2"></a>
## §9.2 ルーシェの定理と解析接続における恒等式不変性

::: prereq
### 補題 6.1（ML評価） | <!--ref:cauchy-integral#lem-6-1|第{n}章 §{n}.1 補題 {n}.1-->[第6章 §6.1 補題 6.1](./ch06-cauchy-integral-and-analyticity.md#lem-6-1)<!--/ref-->
曲線像上の上界と弧長による積分の絶対値評価。

### 補題 8.1（巻き数の整数性） | <!--ref:residues#lem-8-1|第{n}章 §{n}.3 補題 {n}.1-->[第8章 §8.3 補題 8.1](./ch08-laurent-series-and-residues.md#lem-8-1)<!--/ref-->
原点を通らない区分的$C^1$級閉曲線の巻き数が常に整数であること。

### 補題 9.1（有理型関数の零点・極の孤立性） | <!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](#lem-9-1)<!--/ref-->
恒等的に零でない有理型関数の零点の孤立性・局所表示・コンパクト集合内の有限性。

### 定理 9.1（偏角の原理） | <!--ref:argument-products#thm-9-1|第{n}章 §{n}.1 定理 {n}.1-->[第9章 §9.1 定理 9.1](#thm-9-1)<!--/ref-->
対数微分の周回積分と巻き数による零点・極の計数公式。
:::

5次方程式$z^5 + 3z^2 + 1 = 0$の根を一つずつ求めずに、単位円板$D(0, 1)$の中に何個あるかを知りたい。実はこれはすぐ分かる。$|z| = 1$上で
$$
\begin{aligned}
|3z^2| &= 3, \\
|z^5 + 1| &\le |z|^5 + 1 = 2 < 3
\end{aligned}
$$
だからである。主役$f(z) = 3z^2$が摂動$g(z) = z^5 + 1$より境界上で真に大きいとき、連続変形$f_t(z) = f(z) + tg(z)$（$0 \le t \le 1$）は境界上で$0$にならず、整数値の巻き数は途中で跳べない。これを定式化したのが**ウジェーヌ・ルーシェ**（Eugène Rouché）の**ルーシェの定理**（Rouché's theorem）である。

<a id="thm-9-2"></a>
> **定理 9.2（ルーシェの定理）**
> 単連結領域$\Omega \subset \mathbb{C}$上で正則な2関数$f, g$と$\Omega$内の区分的$C^1$級閉曲線$\gamma\colon [t_0, t_1] \to \Omega$（像$\gamma^* := \gamma([t_0, t_1])$）が次を満たすとする：
>
> 1. **境界上の支配条件**：すべての$z \in \gamma^*$に対し$|g(z)| < |f(z)|$。
> 2. **零点の有限性**：$\Omega$における零点集合$Z_f$と$Z_{f+g}$がともに有限集合である（開集合$U$上で正則な$f, g$を$\overline{\Omega} \subset U$なる有界単連結領域$\Omega$へ制限すれば、条件(1)より$f, f + g \not\equiv 0$ゆえ<!--ref:argument-products#lem-9-1|補題 {n}.1-->[補題 9.1](#lem-9-1)<!--/ref-->(1)から自動成立する）。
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
とおくと、<!--ref:residues#lem-8-1|補題 {n}.1-->[補題 8.1](./ch08-laurent-series-and-residues.md#lem-8-1)<!--/ref--> (1)より**すべての$t \in [0, 1]$で$I(t) \in \mathbb{Z}$**である<!--mn:mn-9-3-->。

::: margin mn-9-3 | 中間の$t$での有限性不要 | **すべての$t \in [0, 1]$で$I(t) \in \mathbb{Z}$**である
中間の$t \in (0, 1)$では偏角の原理を使わず、$f_t \circ \gamma$の巻き数が整数であることだけを用います。したがって中間の$f_t$に零点有限性を仮定する必要はありません。
:::

写像$(t, z) \mapsto \frac{f_t'(z)}{f_t(z)} = \frac{f'(z) + tg'(z)}{f(z) + tg(z)}$はコンパクト集合$[0, 1] \times \gamma^*$上で連続（分母は非零）ゆえ一様連続である。よって任意の$\varepsilon > 0$に対しある$\delta > 0$が存在し、$|t - s| < \delta$ならすべての$z \in \gamma^*$で$\left|\frac{f_t'(z)}{f_t(z)} - \frac{f_s'(z)}{f_s(z)}\right| < \varepsilon$。<!--ref:cauchy-integral#lem-6-1|補題 {n}.1-->[補題 6.1](./ch06-cauchy-integral-and-analyticity.md#lem-6-1)<!--/ref--> (4)のML評価より
$$
|I(t) - I(s)| \le \frac{L(\gamma)}{2\pi}\varepsilon
$$
となるから、$I\colon [0, 1] \to \mathbb{Z}$は連結区間$[0, 1]$上の連続な整数値関数ゆえ定数であり、$I(0) = I(1)$である。

**両端への適用.** $f$と$f + g$へ条件(2)のもとで<!--ref:argument-products#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref-->(1)を適用すれば、$I(0) = I(1)$から主張の等式を得る。閉円板$\overline{D(z_0, r)} \subset U$（または閉長方形$R \subset U$）では、少し広げた有界単連結領域$\Omega$（$\overline{\Omega} \subset U$）をとれば条件(2)が自動成立し、内部で巻き数$1$・外部で$0$より零点個数が一致する。$\blacksquare$

境界の通過条件に関する2つの反例と、2つの応用を押さえておこう。
- **等号の破綻**：$C(0, 1)$上で$f(z) = z,\ g(z) = -1$は$|g| = |f| = 1$だが、$f$は$D(0, 1)$内に零点$1$個、$f + g = z - 1$は境界$z = 1$に零点があり内部に$0$個である。
- **途中の境界通過**：$C(0, 1)$上で$f(z) = 2z - 1$（内部に零点$\frac{1}{2}$）と$h(z) = z - 2$（内部に$0$個）を結ぶ$f_t(z) = (1 - t)f(z) + th(z) = (2 - t)z - (1 + t)$は、$t = \frac{1}{2}$で零点$z(t) = \frac{1 + t}{2 - t}$が$z = 1 \in C(0, 1)$を跨いで外へ出る（なお境界上で対称条件$|f - h| < |f| + |h|$なら通過しない）。
- **多項式の根分布**：冒頭の$P(z) = z^5 + 3z^2 + 1$は$|z| = 1$で$|z^5 + 1| \le 2 < 3 = |3z^2|$ゆえ$D(0, 1)$内に$2$個、$|z| = 2$で$|3z^2 + 1| \le 13 < 32 = |z^5|$ゆえ$D(0, 2)$内に$5$個の零点を持つ。したがって円環$1 < |z| < 2$にはちょうど$3$個ある。
- **代数学の基本定理の別証**：$n \ge 1$次多項式$P(z) = a_n z^n + \sum_{k=0}^{n-1} a_k z^k$（$a_n \ne 0$）に対し$M := \sum_{k=0}^{n-1}|a_k|$とし、$R > \max\bigl(1, \frac{M}{|a_n|}\bigr)$をとれば、$C(0, R)$上で$|P(z) - a_n z^n| \le MR^{n-1} < |a_n|R^n$。<!--ref:argument-products#thm-9-2|定理 {n}.2-->[定理 9.2](#thm-9-2)<!--/ref-->より$P$は$D(0, R)$内に重複度込みでちょうど$n$個の零点を持つ。

次に、解析接続した有理型関数同士の関係式が領域全体へそのまま伝播することを証明しよう。<!--ch:gamma-function-->[第10章](./ch10-gamma-function-and-reflection.md)<!--/ch-->の$\Gamma(s + 1) = s\Gamma(s)$や相補公式、<!--ch:continuation-->[第11章](./ch11-analytic-continuation-and-functional-equation.md)<!--/ch-->の関数等式を全平面へ広げる根拠である。

<a id="prop-9-1"></a>
> **命題 9.1（有理型関数の演算・一致の定理と恒等式の伝播）**
> 領域$\Omega \subset \mathbb{C}$上の有理型関数について、次が成り立つ：
>
> 1. **代数演算**：$f, g$が$\Omega$上の有理型関数（極集合$P_f, P_g$）のとき、除去可能特異点を補完した$f \pm g,\ fg$は極集合が$P_f \cup P_g$に含まれる$\Omega$上の有理型関数である。さらに$g \not\equiv 0$なら$f/g$も有理型関数で、極集合は$P_f \cup Z_g$に含まれる。
> 2. **有理型関数の一致の定理**：$\Omega$上の有理型関数$f, g$に対し、$E := \{z \in \Omega \setminus (P_f \cup P_g) : f(z) = g(z)\}$が$\Omega$の内部に集積点$a \in \Omega$を持つならば（$a \in P_f \cup P_g$でもよい）、$P_f = P_g$かつすべての$z \in \Omega \setminus P_f$で$f(z) = g(z)$。
> 3. **恒等式の伝播**：$f_1, \dots, f_m$を$\Omega$上の有理型関数（極集合$P_j$、$P := \bigcup_{j=1}^m P_j$）、係数$c_\alpha(z)$が$\Omega$上正則な有限和の多項式$Q(z, w_1, \dots, w_m) := \sum_\alpha c_\alpha(z) w_1^{\alpha_1}\cdots w_m^{\alpha_m}$に対し$F(z) := Q(z, f_1(z), \dots, f_m(z))$とおく。$\{z \in \Omega \setminus P : F(z) = 0\}$が$\Omega$内に集積点を持てば（とくに空でない開集合や実軸の開区間上で$F = 0$なら）、すべての$z \in \Omega \setminus P$で$F(z) = 0$である。

**証明.** **(1)** $P := P_f \cup P_g$は$\Omega$内に集積点を持たず、$f \pm g,\ fg$は$\Omega \setminus P$上正則。各$a \in P$の穿孔近傍で<!--ref:residues#thm-8-2|定理 {n}.2-->[定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref--> (2)より十分大きい$m \in \mathbb{N}$に対し$(z - a)^m f,\ (z - a)^m g$が正則に延びるため、$(z - a)^m(f \pm g)$と$(z - a)^{2m}fg$も正則に延び、$a$は除去可能特異点か極に限る。商$f/g$（$g \not\equiv 0$）は$f \equiv 0$なら自明、$f \not\equiv 0$なら$S := P_f \cup Z_g \cup P_g$の各点$a$の穿孔近傍で<!--ref:argument-products#lem-9-1|補題 {n}.1-->[補題 9.1](#lem-9-1)<!--/ref-->(1)の局所表示$f(z) = (z - a)^k h_1(z),\ g(z) = (z - a)^\ell h_2(z)$（$h_1(a), h_2(a) \ne 0$）を割って
$$
\frac{f(z)}{g(z)} = (z - a)^{k - \ell}\frac{h_1(z)}{h_2(z)}
$$
を得る。$k - \ell \ge 0$なら除去可能、$k - \ell < 0$なら$(\ell - k)$位の極であり、$a \in P_g \setminus P_f$では$k \ge 0,\ \ell < 0$より$k - \ell > 0$ゆえ極にならない。よって極集合は$P_f \cup Z_g$に含まれる。

**(2)** (1)より差$h := f - g$（除去可能特異点を補完）は$\Omega$上の有理型関数で極集合$P_h \subset P := P_f \cup P_g$を持つ。もし$h \not\equiv 0$ならば、<!--ref:argument-products#lem-9-1|補題 {n}.1-->[補題 9.1](#lem-9-1)<!--/ref-->(1)より$h$の零点集合$Z_h$は$\Omega$内に集積点を持たない。ところが$E \subset Z_h$が$\Omega$内に集積点$a \in \Omega$を持つため矛盾する（$a \in P$であっても同様）。ゆえに$h \equiv 0$、すなわち$P_h = \emptyset$かつ$\Omega \setminus P$全体で$f = g$となる。任意の$b \in P_f$の穿孔近傍$D^*(b, r) \subset \Omega \setminus P$上で$g = f$ゆえ$\lim_{z \to b}|g(z)| = +\infty$から$b \in P_g$、対称に$P_g \subset P_f$ゆえ$P_f = P_g$である。

**(3)** (1)を反復すると$F$は極集合$P_F \subset P$を持つ$\Omega$上の有理型関数ゆえ、(2)を$g \equiv 0$へ適用して$P_F = \emptyset$かつ$\Omega \setminus P$全体で$F = 0$を得る。$\blacksquare$

たとえば実区間$(0, \frac{\pi}{2})$上の倍角公式$2\cot(2z)\sin z\cos z - (\cos^2 z - \sin^2 z) = 0$は、<!--ref:argument-products#prop-9-1|命題 {n}.1-->[命題 9.1](#prop-9-1)<!--/ref--> (3)により$\mathbb{C} \setminus \frac{\pi}{2}\mathbb{Z}$全域の$2\cot(2z) = \cot z - \tan z$へ伝播する<!--mn:mn-9-4-->。一方、非連結な開集合（$\mathbb{C} \setminus \mathbb{R}$で上側$0$・下側$1/z$）や集積点が境界にある場合（$\mathbb{C} \setminus \{0\}$上の$\sin(\pi/z)$と$z_n = 1/n \to 0$）には成り立たない。

::: margin mn-9-4 | 一次変換を含む関数等式 | $\mathbb{C} \setminus \frac{\pi}{2}\mathbb{Z}$全域の$2\cot(2z) = \cot z - \tan z$
有理型関数$f$に正則な一次変換$z \mapsto az + b$（$a \ne 0$）を合成しても有理型関数になるため、<!--ch:gamma-function-->[第10章](./ch10-gamma-function-and-reflection.md)<!--/ch-->の$\Gamma(s + 1) = s\Gamma(s)$や相補公式$\Gamma(s)\Gamma(1 - s) = \frac{\pi}{\sin(\pi s)}$にも<!--ref:argument-products#prop-9-1|命題 {n}.1-->[命題 9.1](#prop-9-1)<!--/ref-->がそのまま適用できます。
:::

---

<a id="sec-9-3"></a>
## §9.3 無限積の収束理論と$\pi\cot\pi z$の部分分数展開

::: prereq
### 定理 3.1（ワイエルシュトラスのM判定法） | <!--ref:zeta-euler#thm-3-1|第{n}章 §{n}.1 定理 {n}.1-->[第3章 §3.1 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref-->
優級数による絶対かつ一様な収束判定。

### 命題 5.2（複素指数・三角関数） | <!--ref:complex-powers#prop-5-2|第{n}章 §{n}.3 命題 {n}.2-->[第5章 §5.3 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->
指数法則、無零点性、$\sin z, \cos z$の指数表示、周期性$2\pi i\mathbb{Z}$。

### 定理 5.4（主値対数$\operatorname{Log}$） | <!--ref:complex-powers#thm-5-4|第{n}章 §{n}.4 定理 {n}.4-->[第5章 §5.4 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref-->
スリット平面上の正則性、$(\operatorname{Log} z)' = 1/z$、$|w| < 1$でのべき級数展開。

### 定理 7.3（ワイエルシュトラスの収束定理） | <!--ref:identity-continuation#thm-7-3|第{n}章 §{n}.2 定理 {n}.3-->[第7章 §7.2 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->
正則関数列の広義一様極限の正則性と項別微分。

### 定理 8.3（留数定理） | <!--ref:residues#thm-8-3|第{n}章 §{n}.3 定理 {n}.3-->[第8章 §8.3 定理 8.3](./ch08-laurent-series-and-residues.md#thm-8-3)<!--/ref-->
単連結領域内の有限個特異点を除く閉曲線積分の留数和表示。
:::

無限積$\prod_{n=1}^\infty a_n$の収束を「部分積の極限の存在」だけで定めると、$\prod_{n=1}^\infty \frac{1}{2}$のように全因子が非零なのに$0$へ潰れる例や、$a_1 = 0,\ a_n = n\ (n \ge 2)$のように残りが発散しても$P_N = 0$となる例まで収束扱いになり、「積が$0 \iff$ある因子が$0$」が壊れる。そこで複素解析では次の規約を採る。

<a id="def-9-2"></a>
> **定義 9.2（複素無限積の収束）**
> 複素数列$\{a_n\}_{n=1}^\infty$に対する無限積$\prod_{n=1}^\infty a_n$が**収束する**（converges）とは、ある番号$N_0 \in \mathbb{N}$が存在して、
>
> 1. すべての$n \ge N_0$に対し$a_n \ne 0$であり、
> 2. 尾部部分積$Q_N := \prod_{n=N_0}^N a_n$（$N \ge N_0$）が$N \to \infty$で**$0$でない複素数**$Q \in \mathbb{C} \setminus \{0\}$に収束する
>
> ことをいう。このとき値を$\prod_{n=1}^\infty a_n := \bigl(\prod_{n=1}^{N_0 - 1} a_n\bigr)Q$（$N_0 = 1$なら$Q$）と定め、満たさないとき**発散する**（diverges）という<!--mn:mn-9-5-->。

::: margin mn-9-5 | $N_0$の独立性と必要条件 | 尾部部分積$Q_N := \prod_{n=N_0}^N a_n$（$N \ge N_0$）
別の$N_1 > N_0$をとっても$\prod_{n=N_0}^{N_1 - 1} a_n \ne 0$より収束性も値も不変です。収束積では$\prod_{n=1}^\infty a_n = 0 \iff \exists n,\ a_n = 0$が成り立ち、$a_N = Q_N / Q_{N-1} \to 1$ゆえ$a_n = 1 + u_n$と書いたとき$u_n \to 0$が必要条件です。
:::

積を対数で和へ移す基本評価を用意しよう。

<a id="lem-9-2"></a>
> **補題 9.2（主値対数$\operatorname{Log}(1 + w)$の線形近似評価）**
> $|w| \le \frac{1}{2}$を満たすすべての$w \in \mathbb{C}$に対し、
>
> $$
> |\operatorname{Log}(1 + w) - w| \le |w|^2,
> $$
>
> とくに$\frac{1}{2}|w| \le |\operatorname{Log}(1 + w)| \le \frac{3}{2}|w|$が成り立つ。

**証明.** <!--ref:complex-powers#thm-5-4|第{n}章 定理 {n}.4-->[第5章 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref--> (3)の展開$\operatorname{Log}(1 + w) = \sum_{k=1}^\infty \frac{(-1)^{k-1}}{k}w^k$と$|w| \le \frac{1}{2}$より、
$$
\begin{aligned}
|\operatorname{Log}(1 + w) - w|
&\le \frac{1}{2}\sum_{k=2}^\infty |w|^k \\
&= \frac{|w|^2}{2(1 - |w|)} \\
&\le |w|^2 \le \frac{1}{2}|w|.
\end{aligned}
$$
三角不等式から$\frac{1}{2}|w| \le |\operatorname{Log}(1 + w)| \le \frac{3}{2}|w|$を得る。$\blacksquare$

これを土台に、正則関数の無限積の収束・零点と重複度・項別対数微分を一挙に証明する。

<a id="thm-9-3"></a>
> **定理 9.3（正則関数の無限積の収束・零点と位数・項別対数微分）**
> 開集合$\Omega \subset \mathbb{C}$上で正則な関数列$\{f_n\}_{n=1}^\infty$が、$\Omega$内の任意の非空コンパクト集合$K \subset \Omega$に対して
>
> $$
> \sum_{n=1}^\infty \sup_{z \in K}|f_n(z)| < \infty
> $$
>
> を満たすとする。このとき次が成り立つ：
>
> 1. **広義一様収束と正則性**：部分積$P_N(z) := \prod_{n=1}^N (1 + f_n(z))$は$\Omega$上のある正則関数$F(z) = \prod_{n=1}^\infty (1 + f_n(z))$に広義一様収束し、各$z \in \Omega$で数値積も<!--ref:argument-products#def-9-2|定義 {n}.2-->[定義 9.2](#def-9-2)<!--/ref-->の意味で$F(z)$へ収束する。
> 2. **零点と重複度**：任意の$z_0 \in \Omega$で$F(z_0) = 0 \iff \exists n \in \mathbb{N},\ 1 + f_n(z_0) = 0$。さらに$z_0$を含む連結成分$\Omega_0$上で各$1 + f_n \not\equiv 0$ならば、$\Omega_0$上で$F \not\equiv 0$であり、$1 + f_n(z_0) = 0$となる$n$は高々有限個で
>
>    $$
>    \operatorname{ord}_{z_0}(F) = \sum_{n=1}^\infty \operatorname{ord}_{z_0}(1 + f_n)
>    $$
>
>    が成り立つ（右辺は有限個を除き$0$の和）。
> 3. **項別対数微分**：$Z_F := \{z \in \Omega : F(z) = 0\}$を除いた$\Omega \setminus Z_F$上で、
>
>    $$
>    \frac{F'(z)}{F(z)} = \sum_{n=1}^\infty \frac{f_n'(z)}{1 + f_n(z)}
>    $$
>
>    が広義一様かつ各コンパクト集合上で絶対収束する。

**証明.** **(1)** 任意の非空コンパクト集合$K \subset \Omega$に対し$\delta > 0$を次のようにとる：$\Omega = \mathbb{C}$なら$\delta := 1$、$\Omega \ne \mathbb{C}$なら補集合$\mathbb{C} \setminus \Omega$への距離$d(z) := \inf_{w \in \mathbb{C} \setminus \Omega}|z - w|$は連続（$|d(z) - d(z')| \le |z - z'|$）かつ$K$上正ゆえ最小値$d_0 > 0$をとり、$\delta := d_0/2 > 0$とおく。開近傍と閉近傍を
$$
\begin{aligned}
U_\delta &:= \{w \in \mathbb{C} : \exists z \in K,\ |w - z| < \delta\}, \\
K_\delta &:= \{w \in \mathbb{C} : \exists z \in K,\ |w - z| \le \delta\}
\end{aligned}
$$
とおくと、$K \subset U_\delta \subset K_\delta \subset \Omega$である。$K_\delta$は有界であり、また$w_k \in K_\delta$が$w_k \to w$なら$|w_k - z_k| \le \delta$なる$z_k \in K$がコンパクト性より収束部分列$z_{k_j} \to z \in K$を持って$|w - z| \le \delta$ゆえ閉集合、したがってコンパクトである。

仮定より$M_n := \sup_{w \in K_\delta}|f_n(w)|$は$\sum_{n=1}^\infty M_n < \infty$ゆえ、ある$N_0 \in \mathbb{N}$が存在し$n \ge N_0$で$M_n \le \frac{1}{2}$となる。すると$K_\delta$上で$g_n(w) := \operatorname{Log}(1 + f_n(w))$（$n \ge N_0$）が定まり、開近傍$U_\delta$上で正則かつ$K_\delta$上で<!--ref:argument-products#lem-9-2|補題 {n}.2-->[補題 9.2](#lem-9-2)<!--/ref-->より$|g_n(w)| \le \frac{3}{2}M_n$を満たす。<!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref--> (1)（M判定法）より$G_N := \sum_{n=N_0}^N g_n$は$K_\delta$上で絶対・一様に極限$G$へ収束し、<!--ref:identity-continuation#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref--> (2)より$G$は$U_\delta$上正則である。

$R := 1 + \frac{3}{2}\sum_{n=N_0}^\infty M_n > 0$とおけば$K_\delta$上で$|G_N|, |G| \le R$であり、指数写像$\zeta \mapsto e^\zeta$はコンパクトな閉円板$\overline{D(0, R)}$上で一様連続である。よって尾部部分積$Q_N(w) := \prod_{n=N_0}^N (1 + f_n(w)) = e^{G_N(w)}$（<!--ref:complex-powers#prop-5-2|命題 {n}.2-->[命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref--> (1)）は$K$上で$e^{G(w)}$へ一様収束する。ここで$N_0 = 1$のときは空積として$P_0 \equiv 1$と規約する。$e^{G(z)} \ne 0$ゆえ各$z \in K$で数値積は<!--ref:argument-products#def-9-2|定義 {n}.2-->[定義 9.2](#def-9-2)<!--/ref--> の意味で$P_{N_0 - 1}(z)e^{G(z)}$へ収束する。さらに前半の有限積$P_{N_0 - 1}$は連続ゆえ$K$上有界であり、$P_N = P_{N_0 - 1}Q_N$も$K$上で$F := P_{N_0 - 1}e^G$へ一様収束し、$K$の任意性と<!--ref:identity-continuation#thm-7-3|定理 {n}.3-->[定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->(2)から$F$は$\Omega$上正則である。

**(2)** $K = \{z_0\}$へ(1)を適用すると、ある$D(z_0, r) \subset U_\delta$上で$n \ge N_0$のとき$1 + f_n \ne 0$かつ$F(z) = P_{N_0 - 1}(z)e^{G(z)}$である。$e^{G(z)} \ne 0$ゆえ$F(z_0) = 0 \iff \exists n < N_0,\ 1 + f_n(z_0) = 0$。$\Omega_0$上で各$1 + f_n \not\equiv 0$なら、$1 \le n < N_0$の有限個の各因子は$\Omega_0$上で恒等的に零でないため、零点の孤立性（<!--ref:identity-continuation#thm-7-1|定理 {n}.1-->[定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）より十分小さい共通の穿孔円板$D^*(z_0, r') \subset D(z_0, r) \cap \Omega_0$上ですべて非零となり、$F = P_{N_0 - 1}e^G$も$D^*(z_0, r')$上で非零ゆえ$\Omega_0$上で$F \not\equiv 0$である。各$n < N_0$の局所表示$1 + f_n(z) = (z - z_0)^{m_n}h_n(z)$（$m_n = \operatorname{ord}_{z_0}(1 + f_n),\ h_n(z_0) \ne 0$）を掛けて
$$
\begin{aligned}
F(z) &= (z - z_0)^{\sum_{n=1}^{N_0 - 1} m_n} \\
&\quad \times \left(\prod_{n=1}^{N_0 - 1} h_n(z)\right)e^{G(z)}
\end{aligned}
$$
を得、後ろの積は$z_0$で非零、$n \ge N_0$は$\operatorname{ord}_{z_0}(1 + f_n) = 0$ゆえ位数の一意性から主張を得る。

**(3)** 任意の非空コンパクト集合$K \subset \Omega \setminus Z_F$に対し、開集合$\Omega \setminus Z_F$内で(1)と同様に$\delta > 0$と$K \subset U_\delta \subset K_\delta \subset \Omega \setminus Z_F$および$N_0$をとる。(2)より全$n$で$1 + f_n$は$K_\delta$上非零であり、$U_\delta$上で$F = P_{N_0 - 1}e^G$の対数微分をとると
$$
\frac{F'(z)}{F(z)} = \sum_{n=1}^{N_0 - 1}\frac{f_n'(z)}{1 + f_n(z)} + G'(z).
$$
<!--ref:identity-continuation#thm-7-3|定理 {n}.3-->[定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->(2)より$G'(z) = \sum_{n=N_0}^\infty g_n'(z) = \sum_{n=N_0}^\infty \frac{f_n'(z)}{1 + f_n(z)}$が$U_\delta$上広義一様収束する。各$z \in K$で$\overline{D(z, \delta/2)} \subset D(z, \delta) \subset U_\delta$ゆえ、半径$\delta/2$のコーシーの評価式（<!--ref:cauchy-integral#thm-6-5|定理 {n}.5-->[定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (3)）から$n \ge N_0$に対し
$$
\begin{aligned}
\sup_{z \in K}\left|\frac{f_n'(z)}{1 + f_n(z)}\right|
&= \sup_{z \in K}|g_n'(z)| \\
&\le \frac{2}{\delta}\sup_{w \in K_\delta}|g_n(w)|
\le \frac{3}{\delta}M_n
\end{aligned}
$$
となり、M判定法より$K$上で絶対・一様収束する。$\blacksquare$

続いて次節の正弦積表示の鍵となる、余接関数$\pi\cot(\pi z)$の部分分数展開を留数定理で証明する。まず<!--ref:complex-powers#prop-5-2|命題 {n}.2-->[命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->(2)の指数表示から
$$
\begin{aligned}
\sin(\pi w) &= \frac{e^{i\pi w} - e^{-i\pi w}}{2i} \\
&= \frac{e^{-i\pi w}}{2i}(e^{2\pi i w} - 1)
\end{aligned}
$$
であり、同命題(1)(3)の無零点性と周期性（$e^\zeta = 1 \iff \zeta \in 2\pi i\mathbb{Z}$）から$\sin(\pi w) = 0 \iff w \in \mathbb{Z}$である。よって$\cot(\pi w) = \frac{\cos(\pi w)}{\sin(\pi w)}$は$\mathbb{C} \setminus \mathbb{Z}$上で正則である。

各$N \in \mathbb{N}$に対し$R_N := N + \frac{1}{2}$とおき、4頂点$-R_N - iR_N \to R_N - iR_N \to R_N + iR_N \to -R_N + iR_N \to -R_N - iR_N$を反時計回りに巡る**半整数辺の正方形周回路**$\Gamma_N$をとる。

<a id="lem-9-3"></a>
> **補題 9.3（半整数辺の正方形周回路上における$\cot(\pi w)$の一様有界性）**
> 任意の$N \in \mathbb{N}$と$\Gamma_N$上のすべての点$w \in \Gamma_N$に対し、$|\cot(\pi w)| \le 2$が成り立つ（定数$2$は$N, w$に依存しない）。

**証明.** $w = x + iy \in \Gamma_N$（整数でないため$\sin(\pi w) \ne 0$）に対し、<!--ref:complex-powers#prop-5-2|命題 {n}.2-->[命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->(2)より$\cot(\pi w) = i\frac{e^{2\pi i w} + 1}{e^{2\pi i w} - 1}$かつ$|e^{2\pi i w}| = e^{-2\pi y}$である。
- **水平辺（$y = \pm R_N$）**：上辺$y = R_N \ge \frac{3}{2}$では$e^{2\pi R_N} \ge e^{3\pi} > 1 + 3\pi > 3$より$e^{-2\pi R_N} < \frac{1}{3}$ゆえ、
  $$
  \begin{aligned}
  |\cot(\pi w)| &\le \frac{1 + e^{-2\pi R_N}}{1 - e^{-2\pi R_N}} \\
  &< \frac{1 + 1/3}{1 - 1/3} = 2.
  \end{aligned}
  $$
  下辺$y = -R_N$は奇性$\cot(-\pi w) = -\cot(\pi w)$より同じく$< 2$である。
- **垂直辺（$x = \pm R_N$）**：$e^{2\pi i x} = e^{\pm(2N + 1)\pi i} = -1$ゆえ$e^{2\pi i w} = -e^{-2\pi y}$であり、$e^{-2\pi y} > 0$から
  $$
  |\cot(\pi w)| = \frac{|1 - e^{-2\pi y}|}{1 + e^{-2\pi y}} \le 1 \le 2.
  $$

よって全4辺上で$|\cot(\pi w)| \le 2$である。$\blacksquare$

ここで$z \in \mathbb{C} \setminus \mathbb{Z}$を固定すると、$\frac{\pi\cot(\pi w)}{w - z}$は$\Gamma_N$上で$O_z(1/R_N)$（暗黙定数は固定した$z$に依存）だが、周長が$8R_N$であるため、このML評価だけでは積分が$0$に収束するとは結論できない。そこで対称化した補助関数$\Phi_z(w) := \frac{\pi\cot(\pi w)}{w^2 - z^2}$を用いると、$\Gamma_N$上で$O_z(1/R_N^2)$へ減衰し、しかも特異点の候補はいずれも単純極か除去可能で済む<!--mn:mn-9-6-->。

::: margin mn-9-6 | 補助関数の仕組み | $\Phi_z(w) := \frac{\pi\cot(\pi w)}{w^2 - z^2}$
$\frac{1}{w - z} - \frac{1}{w + z} = \frac{2z}{w^2 - z^2}$と対にすることで（$z$を固定したもとで）$\Gamma_N$上の大きさが$O_z(1/R_N^2)$へ落ち、周長$8R_N$を掛けても$O_z(1/R_N) \to 0$となります。また$w = 0$も単純極のまま扱えます。
:::

<a id="prop-9-2"></a>
> **命題 9.2（余接関数$\pi\cot(\pi z)$の部分分数展開）**
> すべての$z \in \mathbb{C} \setminus \mathbb{Z}$に対して、
>
> $$
> \begin{aligned}
> \pi\cot(\pi z)
> &= \frac{1}{z} + \sum_{n=1}^\infty \frac{2z}{z^2 - n^2} \\
> &= \frac{1}{z} + \lim_{N \to \infty}\sum_{\substack{n = -N \\ n \ne 0}}^{N}\left(\frac{1}{z - n} + \frac{1}{n}\right)
> \end{aligned}
> $$
>
> が成り立つ。さらに$\sum_{n=1}^\infty \frac{2z}{z^2 - n^2}$は$\mathbb{C} \setminus (\mathbb{Z} \setminus \{0\})$上で広義一様かつ各コンパクト集合上で絶対収束する（とくに$D(0, 1)$上で正則な関数を定め、$D^*(0, 1)$上では$\pi\cot(\pi z) - \frac{1}{z}$に一致する）。

**証明.** $z \in \mathbb{C} \setminus \mathbb{Z}$を固定する（とくに$z \ne 0$ゆえ$z \ne -z$）。$R_N = N + \frac{1}{2} > |z|$なる$N \in \mathbb{N}$をとり、凸（単連結）な開正方形
$$
\begin{aligned}
\Omega_N := \Bigl\{w \in \mathbb{C} :\;
&|\operatorname{Re}(w)| < R_N + \frac{1}{4}, \\
&|\operatorname{Im}(w)| < R_N + \frac{1}{4}\Bigr\}
\end{aligned}
$$
を考える。$\sin(\pi w) = 0 \iff w \in \mathbb{Z}$かつ$z \notin \mathbb{Z}$より、$\Phi_z(w) := \frac{\pi\cot(\pi w)}{w^2 - z^2}$の$\Omega_N$内の孤立特異点候補は相異なる$2N + 3$点
$$
S_N := \{z, -z\} \cup \{n \in \mathbb{Z} : |n| \le N\}
$$
のみである。全点が$\Gamma_N$の厳密内部に属するため、<!--ref:residues#prop-8-2|第{n}章 命題 {n}.2-->[第8章 命題 8.2](./ch08-laurent-series-and-residues.md#prop-8-2)<!--/ref-->よりすべての$a \in S_N$で$\operatorname{Ind}(\Gamma_N, a) = 1$である。各留数を<!--ref:residues#prop-8-1|第{n}章 命題 {n}.1-->[第8章 命題 8.1](./ch08-laurent-series-and-residues.md#prop-8-1)<!--/ref--> (3)で求める：
1. **$w = \pm z$**：分母$h(w) := w^2 - z^2$は$h(\pm z) = 0,\ h'(\pm z) = \pm 2z \ne 0$であり、分子$\pi\cot(\pi w)$は$w = \pm z$で正則である。$\cot(\pi z) \ne 0$なら単純極、$z \in \mathbb{Z} + \frac{1}{2}$のように$\cot(\pi z) = 0$なら除去可能特異点で留数$0$であり、いずれの場合も奇性$\cot(-\pi z) = -\cot(\pi z)$と合わせて
   $$
   \begin{aligned}
   \operatorname{Res}_{w=z}\Phi_z(w)
   &= \operatorname{Res}_{w=-z}\Phi_z(w) \\
   &= \frac{\pi\cot(\pi z)}{2z}.
   \end{aligned}
   $$
2. **$w = n$（$|n| \le N$）**：$\Phi_z(w) = \frac{\pi\cos(\pi w)/(w^2 - z^2)}{\sin(\pi w)}$において、$h_1(w) := \sin(\pi w)$は$h_1(n) = 0,\ h_1'(n) = (-1)^n\pi \ne 0$、分子の値は$\frac{(-1)^n\pi}{n^2 - z^2} \ne 0$ゆえ単純極で、
   $$
   \operatorname{Res}_{w=n}\Phi_z(w) = \frac{1}{n^2 - z^2}.
   $$

単連結領域$\Omega_N$上の留数定理を適用し、$n = 0$の留数$-\frac{1}{z^2}$と$1 \le n \le N$の正負の対$\frac{1}{n^2 - z^2} + \frac{1}{(-n)^2 - z^2} = -\frac{2}{z^2 - n^2}$を束ねて両辺に$z$を掛けると、
$$
\begin{aligned}
\frac{z}{2\pi i}\int_{\Gamma_N} \Phi_z(w)\,dw
&= \pi\cot(\pi z) - \frac{1}{z} \\
&\quad - \sum_{n=1}^N \frac{2z}{z^2 - n^2}.
\end{aligned}
$$
$w \in \Gamma_N$上で$|w| \ge R_N$より$|w^2 - z^2| \ge R_N^2 - |z|^2 > 0$、<!--ref:argument-products#lem-9-3|補題 {n}.3-->[補題 9.3](#lem-9-3)<!--/ref-->より$|\cot(\pi w)| \le 2$、$L(\Gamma_N) = 8R_N$ゆえ、ML評価から
$$
\begin{aligned}
\left|\frac{z}{2\pi i}\int_{\Gamma_N} \Phi_z(w)\,dw\right|
&\le \frac{|z|}{2\pi}\cdot\frac{2\pi}{R_N^2 - |z|^2}\cdot 8R_N \\
&= \frac{8|z|R_N}{R_N^2 - |z|^2}
\xrightarrow{N \to \infty} 0.
\end{aligned}
$$
よって$N \to \infty$で第1式を得る。さらに$\left(\frac{1}{z - n} + \frac{1}{n}\right) + \left(\frac{1}{z + n} - \frac{1}{n}\right) = \frac{2z}{z^2 - n^2}$ゆえ第2式も従う。

最後に任意の非空コンパクト集合$K \subset \mathbb{C} \setminus (\mathbb{Z} \setminus \{0\})$上で$M := \max_{z \in K}|z|$とおくと、$n > \sqrt{2}M$で$|z^2 - n^2| \ge n^2 - M^2 \ge \frac{n^2}{2}$ゆえ$\left|\frac{2z}{z^2 - n^2}\right| \le \frac{4M}{n^2}$。$\sum \frac{1}{n^2} < \infty$（<!--ref:zeta-euler#lem-3-1|補題 {n}.1-->[補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref-->）とM判定法より尾部級数（および有限項を加えた全級数）は$K$上絶対・一様収束し、<!--ref:identity-continuation#thm-7-3|定理 {n}.3-->[定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->(2)から$\mathbb{C} \setminus (\mathbb{Z} \setminus \{0\})$上で正則な関数を定める。$\blacksquare$

---

<a id="sec-9-4"></a>
## §9.4 正弦関数の無限積表示$\sin\pi z = \pi z\prod_{n=1}^\infty(1 - z^2/n^2)$

::: prereq
### 命題 5.1（導関数が零の正則関数） | <!--ref:complex-powers#prop-5-1|第{n}章 §{n}.2 命題 {n}.1-->[第5章 §5.2 命題 5.1](./ch05-holomorphic-and-complex-powers.md#prop-5-1)<!--/ref-->
領域上で$q' \equiv 0$を満たす正則関数は定数関数に限ること。

### 命題 5.2（複素三角関数） | <!--ref:complex-powers#prop-5-2|第{n}章 §{n}.3 命題 {n}.2-->[第5章 §5.3 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->
$\sin(\pi z)$の整関数性、零点が$\mathbb{Z}$であること、$\sin'(0) = 1$。

### 定理 7.3（ワイエルシュトラスの収束定理） | <!--ref:identity-continuation#thm-7-3|第{n}章 §{n}.2 定理 {n}.3-->[第7章 §7.2 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->
広義一様収束級数の項別微分。

### 定理 9.3（正則関数の無限積） | <!--ref:argument-products#thm-9-3|第{n}章 §{n}.3 定理 {n}.3-->[第9章 §9.3 定理 9.3](#thm-9-3)<!--/ref-->
無限積の広義一様収束・正則性・零点と重複度・項別対数微分。

### 命題 9.2（余接関数の部分分数展開） | <!--ref:argument-products#prop-9-2|第{n}章 §{n}.3 命題 {n}.2-->[第9章 §9.3 命題 9.2](#prop-9-2)<!--/ref-->
$\mathbb{C} \setminus \mathbb{Z}$上での$\pi\cot(\pi z) = \frac{1}{z} + \sum_{n=1}^\infty \frac{2z}{z^2 - n^2}$。
:::

オイラー（[`[Eul1735]`](../references/bibliography.md#bib-eul1735)）の正弦積表示には、「同じ単純零点$\mathbb{Z}$を持つ整関数には$e^{g(z)}$の自由度がある（たとえば$e^{z^2}\sin(\pi z)$も零点と原点微分係数まで同じ）」という壁があった。この壁を打ち破るのが、**対数微分の一致**（商の導関数$0$から定数倍へ絞る）と**原点での規格化**である。

<a id="thm-9-4"></a>
> **定理 9.4（正弦関数の無限積表示）**
> すべての$z \in \mathbb{C}$に対して、
>
> $$
> \sin(\pi z) = \pi z \prod_{n=1}^\infty \left(1 - \frac{z^2}{n^2}\right)
> $$
>
> が成り立ち、部分積$P_N(z) := \pi z \prod_{n=1}^N \left(1 - \frac{z^2}{n^2}\right)$は$\mathbb{C}$上で$\sin(\pi z)$に広義一様収束する。

**証明.** $f_n(z) := -\frac{z^2}{n^2}$は任意の非空コンパクト集合$K \subset \mathbb{C}$（$M := \max_{z \in K}|z|$）上で$\sum_{n=1}^\infty \sup_{z \in K}|f_n(z)| = M^2\sum_{n=1}^\infty \frac{1}{n^2} < \infty$を満たす。よって<!--ref:argument-products#thm-9-3|定理 {n}.3-->[定理 9.3](#thm-9-3)<!--/ref-->(1), (2)より$H(z) := \prod_{n=1}^\infty \left(1 - \frac{z^2}{n^2}\right)$は$\mathbb{C}$上で広義一様収束する整関数で零点は$\mathbb{Z} \setminus \{0\}$に限られ、$G(z) := \pi z H(z)$は$P_N \to G$（広義一様収束）を満たす整関数で零点集合は$Z_G = \mathbb{Z}$である。

同定理(3)と<!--ref:argument-products#prop-9-2|命題 {n}.2-->[命題 9.2](#prop-9-2)<!--/ref-->より、すべての$z \in \mathbb{C} \setminus \mathbb{Z}$で
$$
\begin{aligned}
\frac{G'(z)}{G(z)}
&= \frac{1}{z} + \frac{H'(z)}{H(z)} \\
&= \frac{1}{z} + \sum_{n=1}^\infty \frac{2z}{z^2 - n^2} \\
&= \pi\cot(\pi z) \\
&= \frac{(\sin\pi z)'}{\sin(\pi z)}.
\end{aligned}
$$
連結領域$\mathbb{C} \setminus \mathbb{Z}$（<!--ref:argument-products#lem-9-1|補題 {n}.1-->[補題 9.1](#lem-9-1)<!--/ref-->(1)）上で正則な商$q(z) := \frac{\sin(\pi z)}{G(z)}$は
$$
\begin{aligned}
q'(z) &= q(z)\left(\frac{(\sin\pi z)'}{\sin(\pi z)} - \frac{G'(z)}{G(z)}\right) \\
&= 0
\end{aligned}
$$
ゆえ、<!--ref:complex-powers#prop-5-1|命題 {n}.1-->[命題 5.1](./ch05-holomorphic-and-complex-powers.md#prop-5-1)<!--/ref--> (1)より定数$C \in \mathbb{C}$に対し$\mathbb{C} \setminus \mathbb{Z}$上で$\sin(\pi z) = C G(z)$である。

原点規格化により$C$を確定する。$H$は連続かつ$H(0) = \prod_{n=1}^\infty 1 = 1$、$\lim_{z \to 0}\frac{\sin(\pi z)}{\pi z} = \sin'(0) = 1$ゆえ、$z \in \mathbb{C} \setminus \mathbb{Z}$で$z \to 0$として
$$
C = \lim_{z \to 0}\frac{\sin(\pi z)}{\pi z H(z)} = 1.
$$
$z \in \mathbb{Z}$では両辺とも$0$ゆえ、すべての$z \in \mathbb{C}$で$\sin(\pi z) = G(z)$である。$\blacksquare$

<!--ref:argument-products#thm-9-4|定理 {n}.4-->[定理 9.4](#thm-9-4)<!--/ref-->と<!--ref:argument-products#prop-9-2|命題 {n}.2-->[命題 9.2](#prop-9-2)<!--/ref-->から、**ジョン・ウォリス**（John Wallis）の積公式とバーゼル問題（<!--ref:zeta-euler#thm-3-4|第{n}章 定理 {n}.4-->[第3章 定理 3.4](./ch03-zeta-and-euler-product.md#thm-3-4)<!--/ref-->）の厳密別証が直ちに得られる。

<a id="cor-9-1"></a>
> **系 9.1（ウォリスの積公式とバーゼル問題の厳密別証）**
> 1. **ウォリスの積公式**（Wallis product）：
>
>    $$
>    \begin{aligned}
>    \frac{\pi}{2}
>    &= \prod_{n=1}^\infty \frac{4n^2}{4n^2 - 1} \\
>    &= \prod_{n=1}^\infty \frac{(2n)(2n)}{(2n - 1)(2n + 1)}.
>    \end{aligned}
>    $$
>
> 2. **バーゼル問題の厳密別証**：$\zeta(2) = \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$。

**証明.** **(1)** <!--ref:argument-products#thm-9-4|定理 {n}.4-->[定理 9.4](#thm-9-4)<!--/ref-->に$z = \frac{1}{2}$を代入すると$1 = \frac{\pi}{2}\prod_{n=1}^\infty \frac{4n^2 - 1}{4n^2}$。部分積$A_N := \prod_{n=1}^N \frac{4n^2 - 1}{4n^2}$は非零極限$\frac{2}{\pi}$へ収束するから、逆数部分積$A_N^{-1}$も$\frac{\pi}{2} \ne 0$へ収束し(1)を得る。

**(2)** $u(z) := \sum_{n=1}^\infty \frac{2z}{z^2 - n^2}$は$D(0, 1)$上正則（$u(0) = 0$）かつ$D^*(0, 1)$上で$\pi\cot(\pi z) - \frac{1}{z}$に一致する。<!--ref:identity-continuation#thm-7-3|定理 {n}.3-->[定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref--> (2)の項別微分から$u'(z) = \sum_{n=1}^\infty \frac{-2(z^2 + n^2)}{(z^2 - n^2)^2}$ゆえ$u'(0) = -2\zeta(2)$。他方$s_0(z) := \frac{\sin(\pi z)}{\pi z} = 1 - \frac{\pi^2}{6}z^2 + O(z^4)$と$\cos(\pi z) = 1 - \frac{\pi^2}{2}z^2 + O(z^4)$（$z \to 0$）より
$$
\begin{aligned}
\frac{u(z) - u(0)}{z}
&= \frac{\cos(\pi z) - s_0(z)}{z^2 s_0(z)} \\
&= \frac{-\frac{\pi^2}{3} + O(z^2)}{1 - \frac{\pi^2}{6}z^2 + O(z^4)}
\xrightarrow{z \to 0} -\frac{\pi^2}{3}.
\end{aligned}
$$
ゆえに$-2\zeta(2) = u'(0) = -\frac{\pi^2}{3}$、すなわち$\zeta(2) = \frac{\pi^2}{6}$を得る<!--mn:mn-9-7-->。$\blacksquare$

::: margin mn-9-7 | 高次の偶数ゼータ値 | すなわち$\zeta(2) = \frac{\pi^2}{6}$を得る
余接展開をさらに微分・展開して係数を比較すると、$\zeta(4) = \frac{\pi^4}{90}$（<!--ex:argument-products#exr-9-3|問題 {n}.3-->[問題 9.3](../exercises/ex09.md#exr-9-3)<!--/ex-->）をはじめ全偶数ゼータ値$\zeta(2k)$が$\pi^{2k}$の有理数倍として求まります。
:::

実軸上で$\sin(\pi x)$と有限積$P_N(x)$を比べると、$(2N + 1)$次多項式$P_N(x)$は$N$を増やすごとに零点$\pm N$を1対ずつ獲得し、任意の固定した有界閉区間$[-R, R]$上で$N \to \infty$のとき$\sin(\pi x)$へ一様収束する。一方、有限な各点$x$では$P_N(x)$の値は有限であるものの、各$N$を固定して$|x| \to \infty$とすると多項式ゆえ$|P_N(x)| \to \infty$となるため、有界な$\sin(\pi x)$へ実軸$\mathbb{R}$全体で一様収束することはない。また$N = 3$では区間$[-3, 3]$内の零点集合こそ一致するものの波形はまだ大きく異なる。

<a id="fig-09-02"></a>
::: figure fig-09-02 対話型図解 9.2：正弦関数と有限積の実軸上の比較と零点
1. $R = 3$に固定して$N = 1, 2, 3, 4, 8, 12$と増やしたとき、標本での最大誤差は毎回減るだろうか（最初に一度増える様子に注意しよう）。また$N = 3$では$[-3, 3]$内の零点集合が一致しても波形はまだ大きく異なり、たとえば$x_0 = 2.5$での$P_3(x_0)$と$\sin(\pi x_0)$の差はどうなっているか確かめよう。
2. $N = 5$に固定したまま$R$を$4$から$6$、$8$へと広げ、$|x| \to \infty$とすると$|P_5(x)| \to \infty$となって有界な$\sin(\pi x)$から大きく離れる様子を観察し、固定区間上で$N \to \infty$とする「広義一様収束」との違いを説明しよう。
:::

::: tip ここを覚えておこう（後の章への伏線）：対の組み方と収束因子
<!--ref:argument-products#thm-9-4|定理 {n}.4-->[定理 9.4](#thm-9-4)<!--/ref-->の証明で$\sum_{n=1}^\infty \sup_{z \in K}|z^2/n^2| < \infty$が成り立ったのは、正負の零点を$\left(1 - \frac{z}{n}\right)\left(1 + \frac{z}{n}\right) = 1 - \frac{z^2}{n^2}$と束ねたおかげです。片側だけの零点$-1, -2, \dots$に対する素朴な積$\prod_{n=1}^\infty (1 + z/n)$は、$z = 1$で部分積が$\prod_{n=1}^N \frac{n + 1}{n} = N + 1 \to \infty$と発散します。これを収束させる一つの方法は、指数因子$e^{-z/n}$を添えて$\left(1 + \frac{z}{n}\right)e^{-z/n} = 1 + O_K(1/n^2)$（任意のコンパクト集合$K \subset \mathbb{C}$上、<!--ex:argument-products#exr-9-2|問題 {n}.2-->[問題 9.2](../exercises/ex09.md#exr-9-2)<!--/ex-->）とすることです。これが<!--ch:gamma-function-->[第10章](./ch10-gamma-function-and-reflection.md)<!--/ch-->の$1/\Gamma(s)$の無限積、さらに<!--ch:hadamard-product-->[第12章](./ch12-stirling-jensen-and-hadamard-product.md)<!--/ch-->のアダマール積の原型です。
:::

---

<a id="sec-9-5"></a>
## §9.5 演習問題

本章の定着のため4問（<!--ex:argument-products#exr-9-1|問題 {n}.1-->[問題 9.1](../exercises/ex09.md#exr-9-1)<!--/ex-->〜<!--ex:argument-products#exr-9-4|問題 {n}.4-->[問題 9.4](../exercises/ex09.md#exr-9-4)<!--/ex-->）を用意した。<!--ex:argument-products#exr-9-1|問題 {n}.1-->[問題 9.1](../exercises/ex09.md#exr-9-1)<!--/ex-->はルーシェの定理による円環ごとの零点計数・境界例外・重み付き偏角の原理、<!--ex:argument-products#exr-9-2|問題 {n}.2-->[問題 9.2](../exercises/ex09.md#exr-9-2)<!--/ex-->は無限積の収束と発散の境界および収束因子付き無限積、<!--ex:argument-products#exr-9-3|問題 {n}.3-->[問題 9.3](../exercises/ex09.md#exr-9-3)<!--/ex-->は余接展開の微分・$\zeta(4) = \frac{\pi^4}{90}$・余弦と双曲線正弦の積表示、<!--ex:argument-products#exr-9-4|問題 {n}.4-->[問題 9.4](../exercises/ex09.md#exr-9-4)<!--/ex-->は広義一様極限における零点と単射性の安定性を示すフルヴィッツの定理を扱う。

---

<a id="col-09-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――シュトゥルムの代数根計数からコーシーの巻き数幾何へ
#### 1. 実根を数える手法と、閉曲線で複素根を数えるコーシーの定理

方程式を解かずに指定領域内の根の個数を決定する問題は、19世紀前半の重要な主題であった。両端$a, b$が根でない実数区間$(a, b)$内の実根個数については、**シャルル・フランソワ・シュトゥルム**（Charles François Sturm）が1829年に発表した定理（多項式列の符号変化を両端で比較する代数的計数法）が知られていた。

一方、複素平面上の閉曲線内部の複素根（虚根を含む根）の個数を境界の偏角変化から数える定理は、コーシーに帰される定理として1830年代に議論された。1836年、リウヴィル創刊の『純粋および応用数学誌』第1巻に、シュトゥルムとリウヴィルは共著論文『方程式の虚根に関するコーシー氏の定理の証明』（[`[StuL1836]`](../references/bibliography.md#bib-stul1836)）を発表し、同巻にシュトゥルム単独の『同じ定理の別証明』（[`[Stu1836]`](../references/bibliography.md#bib-stu1836)）が続いた。

#### 2. 1836年論文の位置づけと現代の再構成との区別

これら2編の一次資料から、閉曲線による複素根の計数定理が**コーシーに帰されるもの**として扱われていたこと、またシュトゥルムが続報（[`[Stu1836]`](../references/bibliography.md#bib-stu1836)）で偏角変化だけでなく多項式の因数分解による別証も与えたことが確認できる。実根の計数法から複素根の定理への単純な因果を推測で補うことは避けるべきだが、「内部を解かず境界の情報から根の個数を読み取る」という問題意識が1830年代のフランスで代数的・幾何学的双方から検証されていたことが読み取れる。

なお、本章の一般の有理型関数に対する対数微分$f'/f$の留数定理としての偏角の原理・ルーシェの定理、および余接展開と無限積理論による$\sin(\pi z)$の積表示（源流はオイラーの1735年論文[`[Eul1735]`](../references/bibliography.md#bib-eul1735)）は、いずれも後代の複素関数論で整備された**現代的な再構成**である。
:::
