# 第<!--chnum:cm-fields-inert-primes-->43<!--/chnum-->章 素数の分解法則とCM体——「不活性素数」の誕生

<!--ch:number-fields-->[第42章](./ch42-number-fields-and-inert-primes.md)<!--/ch-->では、代数体$K$の整数環$\mathcal{O}_K$において任意の非零真イデアルが素イデアルの積へ順序を除き一意に分解されること（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->）を確立した。

では、ガウス整数環$\mathbb{Z}[i]$で有理素数$p$が生成するイデアル$p\mathbb{Z}[i]$はどう振る舞うだろうか。$3\mathbb{Z}[i]$は素イデアルのまま残り、$5 = (2 + i)(2 - i)$に対する$5\mathbb{Z}[i]$は相異なる$2$つの素イデアル$(2 + i)\mathbb{Z}[i],\ (2 - i)\mathbb{Z}[i]$の積へ割れ、$2 = -i(1 + i)^2$に対する$2\mathbb{Z}[i]$は単一の素イデアル$(1 + i)\mathbb{Z}[i]$の平方になる。しかもこの違いは、合同式$T^2 + 1 \equiv 0 \pmod p$が法$p$で「根を持たない」「相異なる$2$根を持つ」「重根を持つ」という姿そのままに読み取れる。

$2$次体（$[K : \mathbb{Q}] = 2$）ではこの$3$通り（不活性・分解・分岐）で尽きるが、一般の$n$次代数体では素因子の個数$g$・分岐指数$e_i$・剰余次数$f_i$が基本等式$\sum_{i=1}^g e_i f_i = n$を満たす範囲で多様な分解を取り、$n \ge 3$では同じ$p$の上に異なる$(e_i, f_i)$を持つ素イデアルも共存し得る。本章ではこの一般論から$2$次体（および補助法$18480 \mid q_0$）と内在的な複素共役を備える**CM体**・円分体の分解法則を導き、「なぜ剰余体では複素共役がべき乗になるのか」という問いを相対不活性素イデアル上のフロベニウス作用として解き明かす。ここで育てる**不活性素数**とCM体は、第VII部の格子・保型形式を経て、第VIII部で正規化したCMテータ微分に高い可除性をもたらす土台となる。

---

<a id="sec-43-1"></a>
## §43.1 ガウス整数と素イデアル分解

::: prereq
### 準同型定理と極大イデアルの体性 | <!--ref:polynomial-rings#prop-26-1|第{n}章 §{n}.2 命題 {n}.1-->[第26章 §26.2 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref-->・<!--ref:polynomial-rings#lem-26-1|補題 {n}.1-->[補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref-->
環準同型の第一同型定理$R/\ker\varphi \cong \operatorname{Im}\varphi$、および$R/I$が体であることと$I$が極大イデアルであることの同値性。

### 多項式環の一意分解と剰余環の要素数 | <!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:polynomial-rings#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref-->
体上の$1$変数多項式環$\mathbb{F}[T]$のベズーの等式・一意分解、および$\mathbb{F}_p[T]/(P(T))$の要素数$p^{\deg P}$。

### 有限体の素数べき位数と同型一意性 | <!--ref:finite-fields#prop-27-1|第{n}章 §{n}.1 命題 {n}.1-->[第27章 §27.1 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref-->・<!--ref:finite-fields#thm-27-1|定理 {n}.1-->[定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref-->
有限体$F$が素数標数$p$と位数$p^r$を持ち、同じ位数$p^r$の有限体がすべて互いに同型であること。

### 整基底・絶対ノルムと素イデアル分解 | <!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->・<!--ref:number-fields#thm-42-2|定理 {n}.2-->[定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->
整数環$\mathcal{O}_K$の自由$\mathbb{Z}$-基底、素イデアル一意分解、絶対ノルム$\mathrm{N}(\mathfrak{a}) = \#(\mathcal{O}_K/\mathfrak{a})$の乗法性と中国剰余定理。
:::

### ガウス整数環 $\mathbb{Z}[i]$ における $p = 5, 3, 2$ の手計算

$K = \mathbb{Q}(i)$（$D = -1,\ \Delta = -4$）の整数環$\mathcal{O}_K = \mathbb{Z}[i] = \{a + bi : a, b \in \mathbb{Z}\}$（<!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->）で$p = 5, 3, 2$を確かめよう。$\mathbb{Z}[i]$の単元群は$\mathbb{Z}[i]^\times = \{\pm 1, \pm i\}$である（<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->）。

任意の素数$p$について、$\mathbb{Z}[i]/p\mathbb{Z}[i]$と多項式剰余環$\mathbb{F}_p[T]/(T^2 + 1)$の対応を直接確かめておく。写像

$$
\begin{aligned}
\psi_p\colon \mathbb{Z}[i] &\to \mathbb{F}_p[T]/(T^2 + 1), \\
\psi_p(a + bi) &:= (\overline{a} + \overline{b}T) + (T^2 + 1)
\end{aligned}
$$

は（$1, i$の表現の一意性から良定義であり）加法と単位元を保ち、$T^2 \equiv -1 \pmod{T^2 + 1}$より

$$
\begin{aligned}
\psi_p\bigl((a + bi)(c + di)\bigr)
&= \bigl(\overline{ac - bd} + \overline{ad + bc}\,T\bigr) + (T^2 + 1) \\
&= (\overline{a} + \overline{b}T)(\overline{c} + \overline{d}T) + (T^2 + 1)
\end{aligned}
$$

となって全射環準同型をなす。また$\deg(\overline{a} + \overline{b}T) < 2 = \deg(T^2 + 1)$ゆえ$\psi_p(a + bi) = 0 \iff p \mid a \text{ かつ } p \mid b \iff a + bi \in p\mathbb{Z}[i]$となるから、<!--ref:polynomial-rings#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref--> (1)より

$$
\mathbb{Z}[i]/p\mathbb{Z}[i] \cong \mathbb{F}_p[T]/(T^2 + 1)
$$

が成り立つ。それでは$p = 5, 3, 2$での挙動を比べよう。

1. **素数 $p = 5$（分解と合同式の符号）**
   $5 = 2^2 + 1^2 = (2 + i)(2 - i)$より、単項イデアル$\mathfrak{p}_1 := (2 + i)\mathbb{Z}[i]$と$\mathfrak{p}_2 := (2 - i)\mathbb{Z}[i]$を考える。<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (3)から$\mathrm{N}(\mathfrak{p}_1) = \mathrm{N}(\mathfrak{p}_2) = 5$であり、素数位数の剰余環$\mathbb{Z}[i]/\mathfrak{p}_j \cong \mathbb{F}_5$は体ゆえ$\mathfrak{p}_1, \mathfrak{p}_2$は素イデアルである。さらに$(2 + i) + (2 - i) = 4$と$5$より$1 \in \mathfrak{p}_1 + \mathfrak{p}_2$（互いに素）だから、中国剰余定理から$\mathbb{Z}[i]/5\mathbb{Z}[i] \cong \mathbb{F}_5 \times \mathbb{F}_5$および$5\mathbb{Z}[i] = \mathfrak{p}_1 \mathfrak{p}_2$を得る。

   一方、$\mathbb{F}_5[T]$で$T^2 + 1 = (T - 2)(T - 3)$と分解する。根$t = 2, 3$が$\mathfrak{p}_1, \mathfrak{p}_2$のどちらに対応するかを見ると、$i - 2 = -(2 - i)$かつ$i - 3 = (2 + i)(-1 + i)$、$2 + i = 5 + (i - 3)$であるから、

   $$
   \begin{aligned}
   5\mathbb{Z}[i] + (i - 2)\mathbb{Z}[i] &= (2 - i)\mathbb{Z}[i] = \mathfrak{p}_2, \\
   5\mathbb{Z}[i] + (i - 3)\mathbb{Z}[i] &= (2 + i)\mathbb{Z}[i] = \mathfrak{p}_1
   \end{aligned}
   $$

   となる<!--mn:mn-43-1-->。$i$の像が$t \in \mathbb{F}_5$に一致するのは、直積環$\mathbb{Z}[i]/5\mathbb{Z}[i]$全体ではなく、素イデアルごとの剰余体$\mathbb{Z}[i]/(5, i - t) \cong \mathbb{F}_5$においてである。

   ::: margin mn-43-1 | 符号の向きと剰余体の区別 | 素イデアルごとの剰余体
   奇素数$p$が$p = (x_0 + iy_0)(x_0 - iy_0)$と分解する場合（$x_0, y_0 \in \mathbb{Z},\ p \nmid y_0$）、剰余体$\mathbb{Z}[i]/(x_0 - iy_0) \cong \mathbb{F}_p$で$i$の像が$x_0 y_0^{-1} \bmod p$に、剰余体$\mathbb{Z}[i]/(x_0 + iy_0) \cong \mathbb{F}_p$で$-x_0 y_0^{-1} \bmod p$に一致します。直積環$\mathbb{Z}[i]/p\mathbb{Z}[i]$全体では$i$がスカラー合同にはならず、各成分の剰余体での像を別々に表しています。
   :::

2. **素数 $p = 3$（不活性）**
   $\mathbb{F}_3[T]$で$T^2 + 1$は$T = 0, 1, 2$で値$1, 2, 2 \ne 0$をとるため、<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)より$\mathbb{F}_3$上既約である。したがって先に導いた同型$\psi_3$から$\mathbb{Z}[i]/3\mathbb{Z}[i] \cong \mathbb{F}_3[T]/(T^2 + 1) \cong \mathbb{F}_9$は体となり、<!--ref:polynomial-rings#lem-26-1|第{n}章 補題 {n}.1-->[第26章 補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref--> (2)より$3\mathbb{Z}[i]$自身が極大イデアル（よって素イデアル）で$\mathrm{N}(3\mathbb{Z}[i]) = 9$となる。

   幾何学的に見ると、$x^2 + y^2 = 3$に整数格子点が存在しないことと$3$の不活性が噛み合っているが、これは$\mathbb{Z}[i]$のすべてのイデアルが単項イデアルであるという特殊な性質（<!--ch:dedekind-hecke-->[第44章](./ch44-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->で証明する）に依拠している。実際、次節で見る$\mathbb{Z}[\sqrt{-5}]$では$x^2 + 5y^2 = 3$に整数解がないにもかかわらず$3$は分解する。

3. **素数 $p = 2$（分岐）**
   $2 = (1 + i)(1 - i)$において$1 - i = -i(1 + i)$と単元$-i \in \mathbb{Z}[i]^\times$で結ばれるため、元としての分解は単元を伴う$2 = -i(1 + i)^2$である一方、イデアルとしては単元が吸収されて

   $$
   2\mathbb{Z}[i] = \bigl((1 + i)\mathbb{Z}[i]\bigr)^2
   $$

   となる（$\mathrm{N}\bigl((1 + i)\mathbb{Z}[i]\bigr) = 2$より$(1 + i)\mathbb{Z}[i]$は素イデアル）。対応して$\mathbb{F}_2[T]$で$T^2 + 1 = (T - 1)^2$は重根$t = 1$を持ち、$\mathbb{Z}[i]/2\mathbb{Z}[i] \cong \mathbb{F}_2[T]/((T - 1)^2) \cong \mathbb{F}_2[\varepsilon]/(\varepsilon^2)$（$\varepsilon = (1 + i) + 2\mathbb{Z}[i] \ne 0,\ \varepsilon^2 = 0$）は零因子を含む。

<a id="fig-43-01"></a>
::: figure fig-43-01 対話型図解 43.1：ガウス整数で素数はどう分かれるか
素数$p \le 41$を切り替え、左図のノルム円$x^2 + y^2 = p$上の単元倍$4$点軌道と、右図の$t \mapsto (t^2 + 1) \bmod p$の根の個数（$2$根・重根$1$つ・根なし）がどう連動するかを観察しよう。点や剰余$t$を選ぶと、根$t$に対応する$(p, i - t)$は対応軌道の素イデアルに一致し、非根の$t$では単位イデアル$\mathbb{Z}[i]$になることが下の分解結果で確認できる。
:::

---

### 分岐指数・剰余次数と基本等式

<a id="def-43-1"></a>
> **定義 43.1（素数上の素イデアル・分岐指数・剰余次数・分解・不活性・分岐）**
> $n := [K : \mathbb{Q}]$次の代数体$K$とその整数環$\mathcal{O}_K$、および有理素数$p \in \mathcal{P}$を考える。
>
> 1. **非零素イデアルの下への交わりと「上にある」関係**
>    $\mathcal{O}_K$の非零素イデアル$\mathfrak{p}$に対して、有限体$\mathcal{O}_K/\mathfrak{p}$の標数（<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref--> (2)）は唯一の素数$p$に定まり、$\mathfrak{p} \cap \mathbb{Z} = p\mathbb{Z}$が成り立つ。このとき「$\mathfrak{p}$は$p$の**上にある**（lie above $p$）」または「$p$は$\mathfrak{p}$の下にある」という。これは$p\mathcal{O}_K \subseteq \mathfrak{p}$（つまり$p\mathcal{O}_K$の素因子に$\mathfrak{p}$が現れること）と同値である。
> 2. **分岐指数と剰余次数**
>    非零真イデアル$p\mathcal{O}_K$の素イデアル分解（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (1)）を
>
>    $$
>    p\mathcal{O}_K = \mathfrak{p}_1^{e_1} \mathfrak{p}_2^{e_2} \cdots \mathfrak{p}_g^{e_g} \qquad (g \ge 1,\ e_i \in \mathbb{N})
>    $$
>
>    と表す（$\mathfrak{p}_1, \dots, \mathfrak{p}_g$は相異なる素イデアル）。各$i \in \{1, \dots, g\}$に対して、指数$e(\mathfrak{p}_i/p) := e_i \in \mathbb{N}$を**分岐指数**（ramification index）、剰余体$\mathcal{O}_K/\mathfrak{p}_i$の素体$\mathbb{F}_p$上の拡大次数
>
>    $$
>    f(\mathfrak{p}_i/p) := f_i := [\mathcal{O}_K/\mathfrak{p}_i : \mathbb{F}_p] \in \mathbb{N}
>    $$
>
>    （すなわち$\mathrm{N}(\mathfrak{p}_i) = \#(\mathcal{O}_K/\mathfrak{p}_i) = p^{f_i}$）を**剰余次数**（inertia degree）という。
> 3. **分岐・不分岐・完全分解・不活性**
>    素数$p$（およびイデアル$p\mathcal{O}_K$）の振る舞いを次のように分類する。
>    - **分岐**（ramified）：ある$i$で$e_i \ge 2$となるときをいう（すべての$e_i = 1$のとき**不分岐** unramified という）。
>    - **完全分解**（split completely）：$g = n$かつすべての$i$で$e_i = f_i = 1$となるときをいう（$2$次体では単に**分解する** split という）。
>    - **不活性**（inert）：$g = 1$、$e_1 = 1$、かつ$f_1 = n$となるとき、すなわち**分岐せずに$p\mathcal{O}_K$が素イデアルのまま残る**ときをいう。

$p\mathcal{O}_K$が常に非零真イデアルであることは、もし$p\mathcal{O}_K = \mathcal{O}_K$なら$p \in \mathcal{O}_K^\times$となって<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (1)の$\mathrm{N}_{K/\mathbb{Q}}(p) = p^n = \pm 1$に反することから従う。また$\mathfrak{p} \cap \mathbb{Z} = p\mathbb{Z} \implies p\mathcal{O}_K \subseteq \mathfrak{p}$は明らかであり、逆に$p\mathcal{O}_K \subseteq \mathfrak{p}$なら$p \in \mathfrak{p} \cap \mathbb{Z} \subsetneq \mathbb{Z}$（$1 \notin \mathfrak{p}$）から極大イデアル$p\mathbb{Z}$と一致して$\mathfrak{p} \cap \mathbb{Z} = p\mathbb{Z}$となる。さらに$\mathfrak{p}_1^{e_1}\cdots\mathfrak{p}_g^{e_g} = p\mathcal{O}_K \subseteq \mathfrak{p}$のとき$\mathfrak{p}$の素イデアル性からある$\mathfrak{p}_i \subseteq \mathfrak{p}$が存在し、<!--ref:number-fields#lem-42-2|第{n}章 補題 {n}.2-->[第42章 補題 42.2](./ch42-number-fields-and-inert-primes.md#lem-42-2)<!--/ref--> (2)の極大性から$\mathfrak{p}_i = \mathfrak{p}$が従う。

なお、相異なる素イデアルの個数$g$だけを見て不活性と分岐を混同してはならない<!--mn:mn-43-2-->。$2$次体の$\mathbb{Z}[i]$で$p = 3$と$p = 2$はどちらも$g = 1$だが、前者は$(e, f) = (1, 2)$（不活性）、後者は$(e, f) = (2, 1)$（分岐）である。

::: margin mn-43-2 | 個数だけでは区別できない | 不活性と分岐を混同してはならない
不活性は「$g = 1$」ではなく「$e_1 = 1$かつ$f_1 = n$」、つまり分岐せず素イデアルのまま残ることを指します。分岐指数$e_i$はイデアル分解の重複度、剰余次数$f_i$は剰余体の拡大次数を測る不変量です。
:::

---

### 基本等式と単生成整数環の分解定理

整数環が$1$つの元$\theta$の多項式で$\mathcal{O}_K = \mathbb{Z}[\theta]$と書けるとき（**単生成** monogenic という）、素数$p$の分解は最小多項式の法$p$での因数分解に完全に翻訳される。これはクンマーの円分整数の仕事とデデキントのイデアル論（[`[IdealHist]`](../references/bibliography.md#bib-idealhist)）を現代の商環の言葉で定式化した**デデキント＝クンマーの分解定理**であり、ミルンの講義録[`[Milne20]`](../references/bibliography.md#bib-milne20) Theorem 3.41 に対応する結果をここで完全証明する。

<a id="thm-43-1"></a>
> **定理 43.1（基本等式 $\sum e_i f_i = [K : \mathbb{Q}]$ と単生成整数環の分解定理）**
> $K$を拡大次数$n := [K : \mathbb{Q}]$の代数体、$\mathcal{O}_K$をその整数環、$p \in \mathcal{P}$を素数とする。
>
> 1. **基本等式（任意の代数体）**
>    $p\mathcal{O}_K = \mathfrak{p}_1^{e_1} \cdots \mathfrak{p}_g^{e_g}$を素イデアル分解、$f_i := [\mathcal{O}_K/\mathfrak{p}_i : \mathbb{F}_p]$を剰余次数とするとき、
>
>    $$
>    \sum_{i=1}^g e_i f_i = [K : \mathbb{Q}] = n
>    $$
>
>    が成り立つ。
> 2. **単生成整数環の分解定理（$\mathcal{O}_K = \mathbb{Z}[\theta]$ のもとで）**
>    ある元$\theta \in \mathcal{O}_K$が存在して$\mathcal{O}_K = \mathbb{Z}[\theta]$と書けるとし、$\theta$の$\mathbb{Q}$上のモニック最小多項式を$f(T) \in \mathbb{Z}[T]$（$\deg f = n$）とおく。$f(T)$を法$p$へ還元した多項式$\overline{f}(T) \in \mathbb{F}_p[T]$の相異なるモニック既約因子分解を
>
>    $$
>    \overline{f}(T) = \overline{P}_1(T)^{\varepsilon_1} \overline{P}_2(T)^{\varepsilon_2} \cdots \overline{P}_r(T)^{\varepsilon_r} \qquad (\varepsilon_i \in \mathbb{N})
>    $$
>
>    とし、$d_i := \deg \overline{P}_i$とおく。各$\overline{P}_i(T)$をモニック多項式$P_i(T) \in \mathbb{Z}[T]$に持ち上げてイデアル
>
>    $$
>    \mathfrak{p}_i := p\mathcal{O}_K + P_i(\theta)\mathcal{O}_K
>    $$
>
>    を定めると、次がすべて成り立つ。
>    - (a) 環同型$\mathcal{O}_K/p\mathcal{O}_K \cong \mathbb{F}_p[T]/(\overline{f}(T))$が成り立つ。
>    - (b) 各$\mathfrak{p}_i$は$P_i$の選び方に依らない$\mathcal{O}_K$の非零素イデアルで、$\mathfrak{p}_1, \dots, \mathfrak{p}_r$は互いに相異なる。また$\mathcal{O}_K/\mathfrak{p}_i \cong \mathbb{F}_p[T]/(\overline{P}_i(T)) \cong \mathbb{F}_{p^{d_i}}$ゆえ$f_i = d_i$かつ$\mathrm{N}(\mathfrak{p}_i) = p^{d_i}$である。
>    - (c) $p\mathcal{O}_K = \mathfrak{p}_1^{\varepsilon_1} \mathfrak{p}_2^{\varepsilon_2} \cdots \mathfrak{p}_r^{\varepsilon_r}$が成り立ち、$g = r$および$e_i = \varepsilon_i$である。

**証明.** **(1)** <!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (3)より$\mathcal{O}_K \cong \mathbb{Z}^n$で$p\mathcal{O}_K \cong (p\mathbb{Z})^n$に対応するから、$\mathrm{N}(p\mathcal{O}_K) = p^n$である。一方<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (2)の絶対ノルムの乗法性と$\mathrm{N}(\mathfrak{p}_i) = p^{f_i}$より

$$
\begin{aligned}
p^n &= \mathrm{N}(p\mathcal{O}_K) \\
&= \prod_{i=1}^g \mathrm{N}(\mathfrak{p}_i)^{e_i} \\
&= \prod_{i=1}^g \bigl(p^{f_i}\bigr)^{e_i} = p^{\sum_{i=1}^g e_i f_i}
\end{aligned}
$$

となり、$p \ge 2$のべき指数を比較して$\sum_{i=1}^g e_i f_i = n$を得る。

**(2)** <!--ref:number-fields#lem-42-1|第{n}章 補題 {n}.1-->[第42章 補題 42.1](./ch42-number-fields-and-inert-primes.md#lem-42-1)<!--/ref--> (2)の分母払いから$K$は$\mathcal{O}_K$の$\mathbb{Q}$-線形包であるため、$\mathcal{O}_K = \mathbb{Z}[\theta]$より$K = \mathbb{Q}(\theta)$が従う。また$\theta \in \mathcal{O}_K$ゆえ同補題(3)から最小多項式$f(T)$は$f(T) \in \mathbb{Z}[T]$であり、<!--ref:number-fields#sec-42-1|第{n}章 §{n}.1-->[第42章 §42.1](./ch42-number-fields-and-inert-primes.md#sec-42-1)<!--/ref-->の$\mathbb{Q}$-基底$(1, \theta, \dots, \theta^{\deg f - 1})$より$\deg f = [K : \mathbb{Q}] = n$である。

**(a) 商環の同型.**
代入準同型$\mathrm{ev}_\theta\colon \mathbb{Z}[T] \to \mathcal{O}_K$（$g(T) \mapsto g(\theta)$）は仮定$\mathcal{O}_K = \mathbb{Z}[\theta]$より全射である。任意の$u \in \mathbb{Z}[T]$をモニック多項式$f \in \mathbb{Z}[T]$で割れば$u = qf + r$（$q, r \in \mathbb{Z}[T],\ \deg r < n$）と書け、$u(\theta) = 0 \implies r(\theta) = 0 \implies r = 0$（$f$の最小性）より$\ker(\mathrm{ev}_\theta) = f(T)\mathbb{Z}[T]$となる。したがって射影との合成$\phi\colon \mathbb{Z}[T] \twoheadrightarrow \mathcal{O}_K/p\mathcal{O}_K$は核$\ker\phi = p\mathbb{Z}[T] + f(T)\mathbb{Z}[T]$を持つ。係数還元$\mathbb{Z}[T] \twoheadrightarrow \mathbb{F}_p[T]/(\overline{f}(T))$も同じ核を持つため、<!--ref:polynomial-rings#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref--> (1)から環同型

$$
\Phi\colon \mathcal{O}_K/p\mathcal{O}_K \xrightarrow{\sim} \mathbb{F}_p[T]/(\overline{f}(T)), \qquad g(\theta) + p\mathcal{O}_K \mapsto \overline{g}(T) + (\overline{f}(T))
$$

を得る。

**(b) 素イデアル性・次数・相異性.**
同型$\Phi$は商イデアル$\mathfrak{p}_i / p\mathcal{O}_K$を$\overline{P}_i(T) + (\overline{f}(T))$が生成するイデアルへ写すため、$\mathfrak{p}_i$は持ち上げ$P_i$に依らない。$\overline{P}_i \mid \overline{f}$より合成全射$\mathcal{O}_K \twoheadrightarrow \mathbb{F}_p[T]/(\overline{f}(T)) \twoheadrightarrow \mathbb{F}_p[T]/(\overline{P}_i(T))$の核は$\mathfrak{p}_i$であり、準同型定理から$\mathcal{O}_K/\mathfrak{p}_i \cong \mathbb{F}_p[T]/(\overline{P}_i(T))$を得る。$\overline{P}_i$は既約ゆえ$\mathbb{F}_p[T]/(\overline{P}_i(T))$は体（よって<!--ref:polynomial-rings#lem-26-1|第{n}章 補題 {n}.1-->[第26章 補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref--> (2)より$\mathfrak{p}_i$は極大イデアル、とくに非零素イデアル）であり、<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)から元の個数は$\#\bigl(\mathbb{F}_p[T]/(\overline{P}_i(T))\bigr) = p^{d_i}$となる。さらに<!--ref:finite-fields#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref--> (3)の同位数有限体の一意性より$\mathcal{O}_K/\mathfrak{p}_i \cong \mathbb{F}_p[T]/(\overline{P}_i(T)) \cong \mathbb{F}_{p^{d_i}}$となり、$f_i = d_i$かつ$\mathrm{N}(\mathfrak{p}_i) = p^{d_i}$である。

$i \ne j$のとき$\gcd(\overline{P}_i, \overline{P}_j) = 1$ゆえ<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (3)のベズーの等式より$\overline{A}\overline{P}_i + \overline{B}\overline{P}_j = 1$が成り立つ。$\Phi^{-1}$で$\mathcal{O}_K/p\mathcal{O}_K$へ戻して$1$の代表元を比較すれば$1 \in A(\theta)P_i(\theta) + B(\theta)P_j(\theta) + p\mathcal{O}_K \subseteq \mathfrak{p}_i + \mathfrak{p}_j$となり、$\mathfrak{p}_i + \mathfrak{p}_j = \mathcal{O}_K$とくに$\mathfrak{p}_i \ne \mathfrak{p}_j$を得る。

**(c) 積の包含と指数の一致.**
$\mathfrak{b} := \prod_{i=1}^r \mathfrak{p}_i^{\varepsilon_i}$とおく。各$\mathfrak{p}_i = p\mathcal{O}_K + P_i(\theta)\mathcal{O}_K$の積を展開すると、因子$p$を$1$つ以上含む項は$p\mathcal{O}_K$に属する。残る$\prod_{i=1}^r P_i(\theta)^{\varepsilon_i}$も、$\overline{f} = \prod_{i=1}^r \overline{P}_i^{\varepsilon_i}$より$\prod_{i=1}^r P_i(T)^{\varepsilon_i} - f(T) \in p\mathbb{Z}[T]$へ$T = \theta$を代入して$f(\theta) = 0$を使えば$p\mathcal{O}_K$に属するから、$\mathfrak{b} \subseteq p\mathcal{O}_K$である。

一方、<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (2)の絶対ノルムの乗法性と$\sum_{i=1}^r \varepsilon_i d_i = \deg \overline{f} = n$より、

$$
\begin{aligned}
\mathrm{N}(\mathfrak{b})
&= \prod_{i=1}^r \mathrm{N}(\mathfrak{p}_i)^{\varepsilon_i} \\
&= \prod_{i=1}^r p^{d_i \varepsilon_i} \\
&= p^{\sum_{i=1}^r \varepsilon_i d_i} = p^n = \mathrm{N}(p\mathcal{O}_K)
\end{aligned}
$$

が成り立つ<!--mn:mn-43-3-->。包含$\mathfrak{b} \subseteq p\mathcal{O}_K$が誘導する全射写像$\mathcal{O}_K/\mathfrak{b} \twoheadrightarrow \mathcal{O}_K/p\mathcal{O}_K$は要素数が等しい有限集合間の全射であるため全単射となり、$\mathfrak{b} = p\mathcal{O}_K$を得る。素イデアル一意分解から$g = r$かつ$e_i = \varepsilon_i$が確定する。$\blacksquare$

::: margin mn-43-3 | 有限商の要素数比較 | 要素数が等しい有限集合間の全射
逆包含$p\mathcal{O}_K \subseteq \mathfrak{b}$を多項式から直接示す代わりに、絶対ノルム（商の元の個数）がともに$p^n$で一致することを用いると、$\mathfrak{b} \subseteq p\mathcal{O}_K$から直ちに$\mathfrak{b} = p\mathcal{O}_K$が得られます。
:::

単生成仮定$\mathcal{O}_K = \mathbb{Z}[\theta]$の役割に注意しよう。選んだ元$\theta \in \mathcal{O}_K$（$K = \mathbb{Q}(\theta)$）が整数環全体を生成しないとき、指数$[\mathcal{O}_K : \mathbb{Z}[\theta]]$を素数$p$が割り切るならば、最小多項式の法$p$分解が$p\mathcal{O}_K$の素イデアル分解を与えるとは保証されない（前章<!--ex:number-fields#exr-42-4|第{n}章 問題 {n}.4-->[第42章 問題 42.4](../exercises/ex42.md#exr-42-4)<!--/ex-->や本章<!--ex:cm-fields-inert-primes#exr-43-2|問題 {n}.2-->[問題 43.2](../exercises/ex43.md#exr-43-2)<!--/ex--> (2)でそのずれを直接確かめる）。幸い、次節のすべての$2$次体（<!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->）と<!--ref:cm-fields-inert-primes#sec-43-4|§{n}.4-->[§43.4](#sec-43-4)<!--/ref-->の円分体では整数環が単生成になり、定理 43.1 (2)をそのまま適用できる。

---

<a id="sec-43-2"></a>
## §43.2 2次体の分解法則と補助法

::: prereq
### 算術級数定理と平方剰余の相互法則 | <!--ref:primes-in-progressions#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#thm-39-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->
既約剰余類に属する素数の無限性、ルジャンドル記号の定義・乗法性、および相互法則と第1・第2補充法則。

### 素数$d \equiv 7 \pmod 8$の指標と片側帰着 | <!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->・<!--ref:dirichlet-grh#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->
$\chi_{-d}(n) = \left(\frac{n}{d}\right)$、奇素数$p$での$\left(\frac{-d}{p}\right) = \left(\frac{p}{d}\right)$、および目標法$q'$と$\beta$に応じた素数$d$の選択。

### 2次体の整数環と素イデアル分解 | <!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->・<!--ref:number-fields#thm-42-2|定理 {n}.2-->[定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->
無平方整数$D$と基本判別式$\Delta$による$\mathcal{O}_{\mathbb{Q}(\sqrt{D})} = \mathbb{Z}[\omega]$の単生成表示、素イデアル分解の一意性と中国剰余定理。

### 低次既約判定と単生成分解定理 | <!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-1|§{n}.1 定理 {n}.1-->[§43.1 定理 43.1](#thm-43-1)<!--/ref-->
体上の$2$次多項式の既約判定法、および$\mathcal{O}_K = \mathbb{Z}[\theta]$における法$p$分解定理。
:::

### 基本判別式 $\Delta$ の記号 $\chi_\Delta$ と2次体の分解法則

無平方整数$D \in \mathbb{Z} \setminus \{0, 1\}$に対する$2$次体$K := \mathbb{Q}(\sqrt{D})$の整数環$\mathcal{O}_K = \mathbb{Z}[\omega]$と基本判別式$\Delta$は、<!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref--> (2)より次で与えられる：

$$
\begin{aligned}
D \equiv 1 \pmod 4 &\implies \omega = \frac{1 + \sqrt{D}}{2},\quad \Delta = D, \\
D \equiv 2, 3 \pmod 4 &\implies \omega = \sqrt{D},\quad \Delta = 4D.
\end{aligned}
$$

素数$p = 2$の分岐は$D$の偶奇ではなく$\Delta$（とくに$D = -1$で$\Delta = -4$）に支配されるため、$D$と$\Delta$を厳格に区別する。

<a id="def-43-2"></a>
> **定義 43.2（基本判別式 $\Delta$ に対応する記号 $\chi_\Delta$）**
> 無平方整数$D \in \mathbb{Z} \setminus \{0, 1\}$に対する$2$次体$\mathbb{Q}(\sqrt{D})$の基本判別式を$\Delta$とする。各素数$p \in \mathcal{P}$に対して$\chi_\Delta(p) \in \{-1, 0, 1\}$を次のように定める。
>
> 1. **奇素数 $p \ge 3$**：ルジャンドル記号（<!--ref:gauss-sums-functional-eq#def-40-2|第{n}章 定義 {n}.2-->[第40章 定義 40.2](./ch40-gauss-sums-and-functional-equation.md#def-40-2)<!--/ref-->）を用いて
>
>    $$
>    \chi_\Delta(p) := \left(\frac{\Delta}{p}\right) = \left(\frac{D}{p}\right)
>    $$
>
>    と定める（$p \ge 3$ゆえ$\left(\frac{4}{p}\right) = 1$より両者は一致する）。
> 2. **素数 $p = 2$**：
>
>    $$
>    \chi_\Delta(2) :=
>    \begin{cases}
>    0 & (2 \mid \Delta,\ \text{すなわち } D \equiv 2, 3 \pmod 4), \\
>    +1 & (\Delta \equiv 1 \pmod 8,\ \text{すなわち } D \equiv 1 \pmod 8), \\
>    -1 & (\Delta \equiv 5 \pmod 8,\ \text{すなわち } D \equiv 5 \pmod 8).
>    \end{cases}
>    $$
>
> さらに任意の正整数$n \in \mathbb{N}$に対し、$n$を割る素因数のみを動く積として
>
> $$
> \chi_\Delta(n) := \prod_{\substack{p \in \mathcal{P} \\ p \mid n}} \chi_\Delta(p)^{\nu_p(n)}
> $$
>
> （$n = 1$では空積$1$）と完全乗法的に拡張する。

すべての$\Delta$で$\chi_\Delta$が法$\lvert\Delta\rvert$の原始実ディリクレ指標を与えることは<!--ch:dedekind-hecke-->[第44章](./ch44-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->で示す<!--mn:mn-43-4-->。本節で使うのは各素数$p$での定義値$\chi_\Delta(p)$（および<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->で証明済みの素数$d \equiv 7 \pmod 8$に対する$\chi_{-d}$）だけである。

::: margin mn-43-4 | 今ここで証明することの境界 | 原始実ディリクレ指標を与えること
この段階では、一般の$\Delta$について$\chi_\Delta$が法$\lvert\Delta\rvert$の周期性を持つディリクレ指標であることまでは主張しません。素数ごとの値$\chi_\Delta(p)$の定義だけで、定理 43.2の分解法則は完全に証明できます。
:::

<a id="thm-43-2"></a>
> **定理 43.2（$2$次体 $\mathbb{Q}(\sqrt{D})$ における素数の分解法則）**
> $D \in \mathbb{Z} \setminus \{0, 1\}$を無平方整数、$K := \mathbb{Q}(\sqrt{D})$、$\Delta$を基本判別式とし、$\sigma \in \operatorname{Aut}(K)$を$\sigma(a + b\sqrt{D}) := a - b\sqrt{D}$とする。任意の素数$p \in \mathcal{P}$の$p\mathcal{O}_K$の分解は$\chi_\Delta(p)$により次のように定まる。
>
> 1. **$\chi_\Delta(p) = +1$（分解）**：$p\mathcal{O}_K = \mathfrak{p}_1 \mathfrak{p}_2$（$\mathfrak{p}_1 \ne \mathfrak{p}_2,\ \mathfrak{p}_2 = \sigma(\mathfrak{p}_1)$）、$(e_1, f_1) = (e_2, f_2) = (1, 1)$（$g = 2$）、$\mathrm{N}(\mathfrak{p}_1) = \mathrm{N}(\mathfrak{p}_2) = p$、および$\mathcal{O}_K/p\mathcal{O}_K \cong \mathbb{F}_p \times \mathbb{F}_p$。
> 2. **$\chi_\Delta(p) = -1$（不活性）**：$p\mathcal{O}_K$自身が素イデアルのまま残り、$(e_1, f_1) = (1, 2)$（$g = 1$）、$\mathrm{N}(p\mathcal{O}_K) = p^2$、および$\mathcal{O}_K/p\mathcal{O}_K \cong \mathbb{F}_{p^2}$。
> 3. **$\chi_\Delta(p) = 0$（分岐、すなわち $p \mid \Delta$）**：$p\mathcal{O}_K = \mathfrak{p}^2$（$\sigma(\mathfrak{p}) = \mathfrak{p}$）、$(e_1, f_1) = (2, 1)$（$g = 1$）、$\mathrm{N}(\mathfrak{p}) = p$、および$\mathcal{O}_K/p\mathcal{O}_K \cong \mathbb{F}_p[\varepsilon]/(\varepsilon^2)$。

**証明.** <!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->より$\mathcal{O}_K = \mathbb{Z}[\omega]$であり、$u \in \{0, 1\}$を用いて$\omega$の最小多項式は統一的に

$$
f(T) = T^2 - uT + v \in \mathbb{Z}[T]
$$

（$D \equiv 2, 3 \pmod 4$では$u = 0,\ v = -D,\ \Delta = 4D$；$D \equiv 1 \pmod 4$では$u = 1,\ v = \frac{1 - D}{4},\ \Delta = D$）と書ける。このとき$\sigma(\omega) = u - \omega$および多項式恒等式

$$
(2T - u)^2 - \Delta = 4f(T)
$$

が成り立つ。以下、<!--ref:cm-fields-inert-primes#thm-43-1|定理 {n}.1-->[定理 43.1](#thm-43-1)<!--/ref--> (2)を$\overline{f}(T) \in \mathbb{F}_p[T]$へ適用する。

**場合1：奇素数 $p \ge 3$ のとき.**
$2$が$\mathbb{F}_p$で可逆なので$U := 2T - \overline{u}$と変数変換すれば、$\overline{f}(T)$の根と重複度は$U^2 - \overline{\Delta}$に$1$対$1$に対応する。

- **$\chi_\Delta(p) = \left(\frac{\Delta}{p}\right) = +1$**：$U^2 = \overline{\Delta} \ne 0$が相異なる$2$根を持つため$\overline{f}(T) = (T - \overline{t}_1)(T - \overline{t}_2)$（$\overline{t}_1 \ne \overline{t}_2$、和は$\overline{t}_1 + \overline{t}_2 = \overline{u}$）と分解し、定理 43.1 (2)より$p\mathcal{O}_K = \mathfrak{p}_1 \mathfrak{p}_2$（$\mathfrak{p}_j = p\mathcal{O}_K + (\omega - t_j)\mathcal{O}_K$）を得る。$u - t_1 \equiv t_2 \pmod p$と$\sigma(\omega) = u - \omega$から$\sigma(\omega - t_1) = u - t_1 - \omega \equiv -(\omega - t_2) \pmod{p\mathcal{O}_K}$となるため、$\sigma(\mathfrak{p}_1) = \mathfrak{p}_2$である。また$\mathfrak{p}_1 + \mathfrak{p}_2 = \mathcal{O}_K$への中国剰余定理（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (2)）より$\mathcal{O}_K/p\mathcal{O}_K \cong \mathbb{F}_p \times \mathbb{F}_p$となる。
- **$\chi_\Delta(p) = -1$**：$\overline{f}(T)$は$\mathbb{F}_p$に根を持たず<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)より既約ゆえ、$p\mathcal{O}_K$は不活性で$\mathcal{O}_K/p\mathcal{O}_K \cong \mathbb{F}_{p^2}$である。
- **$\chi_\Delta(p) = 0$（$p \mid \Delta$）**：$4\overline{f}(T) = (2T - \overline{u})^2$より$\overline{f}(T) = (T - r)^2$（重根$r := 2^{-1}\overline{u} \in \mathbb{F}_p$）となるため$p\mathcal{O}_K = \mathfrak{p}^2$である。$\sigma(p\mathcal{O}_K) = p\mathcal{O}_K$と素イデアル一意分解より$\sigma(\mathfrak{p}) = \mathfrak{p}$が従い、$\varepsilon := (T - r) + ((T - r)^2)$とおけば$\mathcal{O}_K/p\mathcal{O}_K \cong \mathbb{F}_p[T]/((T - r)^2) \cong \mathbb{F}_p[\varepsilon]/(\varepsilon^2)$を得る。

**場合2：素数 $p = 2$ のとき.**
$2 = 0$の$\mathbb{F}_2[T]$では直接$D \bmod 8$ごとに$\overline{f}(T)$を計算する。

| $D$ の剰余類 | $\Delta$ | $\chi_\Delta(2)$ | $\overline{f}(T) \in \mathbb{F}_2[T]$ | $2\mathcal{O}_K$ の分解と剰余環 |
| :--- | :--- | :--- | :--- | :--- |
| $D \equiv 2 \pmod 4$ | $4D$ | $0$ | $T^2$（重根$0$） | $\mathfrak{p}^2,\ \mathfrak{p} = (2, \sqrt{D}),\ \mathbb{F}_2[\varepsilon]/(\varepsilon^2)$ |
| $D \equiv 3 \pmod 4$ | $4D$ | $0$ | $(T - 1)^2$（重根$1$） | $\mathfrak{p}^2,\ \mathfrak{p} = (2, 1 + \sqrt{D}),\ \mathbb{F}_2[\varepsilon]/(\varepsilon^2)$ |
| $D \equiv 1 \pmod 8$ | $D$ | $+1$ | $T(T - 1)$（$2$単根） | $\mathfrak{p}_1\mathfrak{p}_2,\ \mathfrak{p}_1 = (2, \omega),\ \mathfrak{p}_2 = (2, 1 - \omega),\ \mathbb{F}_2 \times \mathbb{F}_2$ |
| $D \equiv 5 \pmod 8$ | $D$ | $-1$ | $T^2 + T + 1$（既約） | $2\mathcal{O}_K$は素イデアル（不活性）、$\mathbb{F}_4$ |

$2 \mid \Delta$の分岐では奇素数と同様に一意性から$\sigma(\mathfrak{p}) = \mathfrak{p}$、$D \equiv 1 \pmod 8$では$\sigma(\omega) = 1 - \omega$より$\sigma(\mathfrak{p}_1) = \mathfrak{p}_2$となる。$\blacksquare$

定理 43.2 を$2$つの具体例で確かめよう。$\mathbb{Q}(\sqrt{-3})$（$D = -3 \equiv 5 \pmod 8,\ \Delta = -3$）では$\chi_{-3}(2) = -1$より$2$は不活性、$\chi_{-3}(3) = 0$より$3$は分岐する（元としては$(\sqrt{-3})^2 = -3$だが、イデアルとしては単元$-1$が吸収されて$3\mathcal{O}_K = (\sqrt{-3}\,\mathcal{O}_K)^2$となる）。奇素数$p \ge 5$では$\left(\frac{-3}{p}\right) = \left(\frac{p}{3}\right)$（<!--ref:gauss-sums-functional-eq#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->）より$p \equiv 1 \pmod 3$で分解、$p \equiv 2 \pmod 3$で不活性である。

一方、前章<!--ex:number-fields#exr-42-3|第{n}章 問題 {n}.3-->[第42章 問題 42.3](../exercises/ex42.md#exr-42-3)<!--/ex-->の$K = \mathbb{Q}(\sqrt{-5})$（$D = -5 \equiv 3 \pmod 4,\ \Delta = -20,\ \mathcal{O}_K = \mathbb{Z}[\sqrt{-5}]$）では$2, 5 \mid \Delta$ゆえ$p = 2, 5$が分岐する。$p = 3$では$\chi_{-20}(3) = \left(\frac{-5}{3}\right) = \left(\frac{1}{3}\right) = +1$ゆえ$3\mathcal{O}_K = \mathfrak{p}_3\mathfrak{p}_3'$（$\mathfrak{p}_3 = (3, \sqrt{-5} - 1),\ \mathfrak{p}_3' = (3, \sqrt{-5} + 1)$、各ノルム$3$）と**分解する**にもかかわらず、$a^2 + 5b^2 = 3$に整数解がないため$\mathbb{Z}[\sqrt{-5}]$にはノルム$3$の元自体が存在しない（非単項素イデアルへの分解；<!--ex:cm-fields-inert-primes#exr-43-1|問題 {n}.1-->[問題 43.1](../exercises/ex43.md#exr-43-1)<!--/ex--> (2)）。

---

### 素数 $d \equiv 7 \pmod 8$ と補助法 $18480 \mid q_0$ の分解条件

<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の二重フィルタで選んだ虚$2$次体$\mathbb{Q}(\sqrt{-d})$では、補助法$q_0$を割る小さな素数はすべて分解し、かつ残りの素数の中に無数の不活性素数が現れる。

<a id="cor-43-1"></a>
> **系 43.1（素数 $d \equiv 7 \pmod 8$ の虚$2$次体と補助法 $18480 \mid q_0$ の分解条件）**
>
> 1. **素数 $d \equiv 7 \pmod 8$ での分解法則**
>    $d \equiv 7 \pmod 8$を満たす素数$d$に対し、$K = \mathbb{Q}(\sqrt{-d})$の基本判別式は$\Delta = -d \equiv 1 \pmod 8$であり、定義 43.2 の$\chi_{-d}$は<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->の原始実奇指標$\chi_{-d}(n) = \left(\frac{n}{d}\right)$と一致する。よって$p = 2$は分解、$p = d$は分岐、奇素数$p \notin \{2, d\}$は$\left(\frac{p}{d}\right) = +1$で分解、$\left(\frac{p}{d}\right) = -1$で不活性である。
> 2. **補助法 $18480 \mid q_0$ と $d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$**
>    $18480 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$の任意の正の倍数$q_0 \in \mathbb{N}$に対し、$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$を満たす素数$d$をとる。このとき$d \equiv 7 \pmod 8$が成り立ち、さらに$q_0$を割るすべての素数$p \mid q_0$（とくに$2, 3, 5, 7, 11$）は$\mathbb{Q}(\sqrt{-d})$で分解する。

**証明.** **(1)** $-d \equiv 1 \pmod 8$かつ$d$は素数ゆえ無平方であり、基本判別式は$\Delta = -d$である。定理 43.2、定義 43.2、および<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->（$\chi_{-d}(2) = 1$および奇素数$p$で$\left(\frac{-d}{p}\right) = \left(\frac{p}{d}\right)$）から従う。

**(2)** $16 \mid q_0$より$\frac{q_0}{2}$は$8$の倍数ゆえ$d \equiv -1 \equiv 7 \pmod 8$であり、(1)から$p = 2$は分解する。また任意の奇素数$p \mid q_0$に対し$p \mid \frac{q_0}{2}$ゆえ$d \equiv -1 \pmod p$、すなわち$-d \equiv 1 \pmod p$（$p \ne d$）となるため、$\chi_{-d}(p) = \left(\frac{-d}{p}\right) = \left(\frac{1}{p}\right) = +1$となり定理 43.2 (1)より分解する。$\blacksquare$

ここで$\mathbb{Q}(\sqrt{-d})$に無数の不活性素数が存在する理由も確認しておこう。$d$は奇素数ゆえ法$d$の平方非剰余$a \in \{1, \dots, d - 1\}$（$\left(\frac{a}{d}\right) = -1$、したがって$\gcd(a, d) = 1$）が存在する。ディリクレの算術級数定理（<!--ref:primes-in-progressions#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#thm-39-2)<!--/ref--> (3)）より$p \equiv a \pmod d$を満たす奇素数$p \notin \{2, d\}$は無数に存在し、そのすべてで$\chi_{-d}(p) = \left(\frac{p}{d}\right) = \left(\frac{a}{d}\right) = -1$（不活性）となる。

$q_0 = 18480$の具体例で手計算を確かめよう。$\frac{18480}{2} - 1 = 9239$について、$9240 = 2^3 \cdot 3 \cdot 5 \cdot 7 \cdot 11$より$p \in \{2, 3, 5, 7, 11\}$では$9239 \equiv -1 \not\equiv 0 \pmod p$であり、$\lfloor\sqrt{9239}\rfloor = 96$以下の残り$19$素数での余りは次の通りすべて非零ゆえ$d = 9239$は素数（$9239 \equiv 7 \pmod 8$）である。

| $p$ | $9239 \bmod p$ | $p$ | $9239 \bmod p$ | $p$ | $9239 \bmod p$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $13$ | $9$ | $37$ | $26$ | $67$ | $60$ |
| $17$ | $8$ | $41$ | $14$ | $71$ | $9$ |
| $19$ | $5$ | $43$ | $37$ | $73$ | $41$ |
| $23$ | $16$ | $47$ | $27$ | $79$ | $75$ |
| $29$ | $17$ | $53$ | $17$ | $83$ | $26$ |
| $31$ | $1$ | $59$ | $35$ | $89$ | $72$ |
| | | $61$ | $28$ | | |

系 43.1 (2)より$2, 3, 5, 7, 11$は$K = \mathbb{Q}(\sqrt{-9239})$で分解し、さらに$-9239 \equiv 4 \pmod{13},\ \equiv 9 \pmod{17}$から$13, 17$も分解する一方、$p = 19, 23, 29, 31$では相互法則（<!--ref:gauss-sums-functional-eq#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->）より$\left(\frac{-5}{19}\right) = -1$、$\left(\frac{-16}{23}\right) = -1$、$\left(\frac{-17}{29}\right) = -1$、$\left(\frac{-1}{31}\right) = -1$となってすべて不活性になる。

ただし、この固定例$d = 9239$と一般証明のパラメータ依存を混同してはならない<!--mn:mn-43-5-->。<!--ref:dirichlet-grh#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->・<!--ref:dirichlet-grh#cor-41-1|系 {n}.1-->[系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->では、補助法$q_0 = 18480 q'$は目標の法$q'$だけから定まり、素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$は$q'$、$\beta \in (\frac{1}{2}, 1)$、および目標零点候補の高さに応じて$1$つ選んで固定する。そしてその固定した$d$ごとに、<!--ch:main-inequality-->[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->が十分大きなすべての実数$x \ge X_d$に対する上界を示す（$x$に応じて動かすのは第VIII部の構成補助データであり、$d$ではない）。

::: margin mn-43-5 | 具体例と証明構造の区別 | パラメータ依存を混同してはならない
$d = 9239$は$q' = 1,\ q_0 = 18480$に対する最小の具体例です。一般証明では目標の$q',\ \beta$と零点高さに応じて選んだ素数$d$を先に固定し、その$d$に対して十分大きい全$x \ge X_d$での片側上界を示します。
:::

---

<a id="sec-43-3"></a>
## §43.3 CM体と内在的複素共役

::: prereq
### 素因数分解の一意性とオイラーの公式 | <!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->・<!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->
整数の素因数分解の一意性と指数関数$e^{2\pi i x}$の性質。

### 代数学の基本定理と形式微分による単純根判定 | <!--ex:cauchy-integral#exr-6-3|第{n}章 問題 {n}.3-->[第6章 問題 6.3](../exercises/ex06.md#exr-6-3)<!--/ex-->・<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref-->
$\mathbb{C}[T]$の任意の非定数多項式が根を持つこと、および$\gcd(g, g') = 1$による単純根判定。

### 準同型定理と低次既約判定 | <!--ref:polynomial-rings#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref-->・<!--ref:polynomial-rings#lem-26-2|補題 {n}.2-->[補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->
環準同型定理、ベズーの等式、および体上の$2$次・$3$次多項式の既約判定。

### 代数体・整数環と2次体の分類 | <!--ref:number-fields#def-42-1|第{n}章 定義 {n}.1-->[第42章 定義 42.1](./ch42-number-fields-and-inert-primes.md#def-42-1)<!--/ref-->・<!--ref:number-fields#thm-42-1|定理 {n}.1-->[定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->
代数体の定義・最小多項式と、実$2$次体・虚$2$次体の区別。
:::

### 複素埋め込み・総実体・総虚体・CM体

$2$次体$\mathbb{Q}(\sqrt{D})$にもすでに$\sqrt{D} \mapsto \pm\sqrt{D}$という$2$個の複素埋め込みがあり、実$2$次体（$D > 0$）ではともに$\mathbb{R}$に入り、虚$2$次体（$D < 0$）では互いに複素共役で結ばれた$2$個の虚埋め込みになる。高次の代数体では埋め込みの組合せがより豊かになるため、まず代数体の拡大$E/F$における複素埋め込みの延長を確かめよう。

代数体$F, E$（$\mathbb{Q} \subseteq F \subseteq E$）と$F$の複素埋め込み（単射環準同型）$\iota_0\colon F \hookrightarrow \mathbb{C}$をとる。$E$は$F$上の有限次元ベクトル空間ゆえ単拡大の鎖$F = K_0 \subset K_1 \subset \cdots \subset K_s = E$（$K_j = K_{j-1}(\alpha_j)$）で結べる。各段で代入写像$\operatorname{ev}_{\alpha_j}\colon K_{j-1}[T] \to K_j$の像$K_{j-1}[\alpha_j]$は$\mathbb{Q}$上有限次元の整域ゆえ体となり$K_j$に一致し、準同型定理（<!--ref:polynomial-rings#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref--> (1)）から多項式環の商による表示

$$
K_{j-1}[T]/\bigl(g_j(T)\bigr) \xrightarrow{\sim} K_j
$$

を得る（$g_j \in K_{j-1}[T]$はモニック既約で$\deg g_j = [K_j : K_{j-1}]$）。標数$0$より$\deg g_j' = \deg g_j - 1 \ge 0$かつ$g_j$の既約性から$\gcd(g_j, g_j') = 1$となり、ベズーの等式（<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (3)）は埋め込み$\iota_{j-1}$で送った$\iota_{j-1}(g_j)(T) \in \mathbb{C}[T]$でも保たれる。代数学の基本定理（<!--ex:cauchy-integral#exr-6-3|第{n}章 問題 {n}.3-->[第6章 問題 6.3](../exercises/ex06.md#exr-6-3)<!--/ex--> (1)）と形式微分判定（<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (2)）により$\iota_{j-1}(g_j)$は$\mathbb{C}$内に相異なる$\deg g_j$個の単純根を持ち、上の多項式環の商による表示を通して$\alpha_j$を各根へ送ることで$\iota_{j-1}$はちょうど$[K_j : K_{j-1}]$通りに延長される。帰納的に$\iota_0$は$E$のちょうど$[E : F]$個の複素埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$へ延長される（$F = \mathbb{Q}$ととれば代数体$E$の複素埋め込みは$[E : \mathbb{Q}]$個ある）。

<a id="def-43-3"></a>
> **定義 43.3（複素埋め込み・総実体・総虚体・CM体）**
> 代数体$E$とその複素埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$を考える。
>
> 1. **実埋め込みと虚埋め込み**：$\iota(E) \subseteq \mathbb{R}$（全$x \in E$で$\overline{\iota(x)} = \iota(x)$）のとき**実埋め込み**（real embedding）、そうでないとき**虚埋め込み**（complex embedding）という。
> 2. **総実体と総虚体**：すべての複素埋め込みが実埋め込みである代数体を**総実体**（totally real number field）、実埋め込みを持たない代数体を**総虚体**（totally imaginary number field）という。
> 3. **CM体（虚数乗法体）**：総実体$F$上の$2$次拡大体$E$（$[E : F] = 2$）であって、$E$自身が総虚体であるとき、$E$（または$E/F$）を**CM体**（CM field、**虚数乗法体**）という。

たとえば$\mathbb{Q}$や実$2$次体$\mathbb{Q}(\sqrt{D})$（$D > 1$）は総実体、虚$2$次体$\mathbb{Q}(\sqrt{D})$（$D < 0$）は$\mathbb{Q}$上のCM体である。$\mathbb{Q}(\sqrt[3]{2})$は$1$個の実埋め込みと$2$個の虚埋め込みを持つためどちらでもない。

では、総虚体であれば常にCM体になるのか。CM体の本質は、どの複素埋め込み$\iota$で見ても複素共役が同じ体自己同型$\tau_E$（上半平面の変数$\tau$と区別して$\tau_E$と書く）として働く点にある。

<a id="prop-43-1"></a>
> **命題 43.1（CM体の内在的複素共役 $\tau_E$ と最大総実部分体の一意性）**
>
> 1. **CM拡大が導く内在的複素共役**
>    $E/F$をCM体（$F$は総実体、$E$は総虚体、$[E : F] = 2$）とする。このときある$\beta \in E \setminus F$が存在して$E = F(\beta)$かつ$\delta := \beta^2 \in F^\times$は$F$のすべての実埋め込み$\iota_0\colon F \hookrightarrow \mathbb{R}$に対して$\iota_0(\delta) < 0$（総負）を満たす。$F$-自己同型$\tau_E\colon E \to E$を$\tau_E(x + y\beta) := x - y\beta$（$x, y \in F$）で定めると、$\tau_E^2 = \operatorname{id}_E$、固定体$\operatorname{Fix}_E(\tau_E) = F$、$\tau_E(\mathcal{O}_E) = \mathcal{O}_E$、$\mathcal{O}_F = \mathcal{O}_E \cap F$であり、**$E$のすべての複素埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$に対して**
>
>    $$
>    \iota\bigl(\tau_E(z)\bigr) = \overline{\iota(z)} \qquad (\forall z \in E)
>    $$
>
>    が成り立つ（$\tau_E$を**内在的複素共役** intrinsic complex conjugation という）。
> 2. **特徴づけと最大総実部分体 $E^+$ の一意性**
>    逆に、代数体$E$上に$\tau_E \in \operatorname{Aut}(E) \setminus \{\operatorname{id}_E\}$が存在し、$E$のすべての複素埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$で$\iota \circ \tau_E = \overline{\iota}$を満たすならば、そのような$\tau_E$はただ$1$つに定まり（$\tau_E^2 = \operatorname{id}_E$）、固定体$E^+ := \operatorname{Fix}_E(\tau_E)$は総実体であって$E$は$E^+$上のCM体（$[E : E^+] = 2$）となる。さらに$E$の任意の総実部分体$M \subseteq E$は$M \subseteq E^+$を満たし（$E^+$は最大総実部分体）、CM拡大の基礎体は$F = E^+$に一意に定まる。

**証明.** **(1)** $[E : F] = 2$ゆえ$\alpha \in E \setminus F$をとると$F$上の最小多項式は$T^2 + bT + c \in F[T]$であり、$\beta := \alpha + \frac{b}{2} \in E \setminus F$とおけば$\beta^2 = \frac{b^2}{4} - c =: \delta \in F^\times$かつ$E = F(\beta)$である。もしある実埋め込み$\iota_0\colon F \hookrightarrow \mathbb{R}$で$\iota_0(\delta) > 0$なら$\beta \mapsto \sqrt{\iota_0(\delta)} \in \mathbb{R}$により$E$の実埋め込みが作れて$E$の総虚性に反するため、常に$\iota_0(\delta) < 0$である。

$\tau_E(x + y\beta) := x - y\beta$（$x, y \in F$）は$\beta^2 = \delta \in F$より$\tau_E^2 = \operatorname{id}_E$かつ$\operatorname{Fix}_E(\tau_E) = F$なる環自己同型であり、代数的整数の定義から$\tau_E(\mathcal{O}_E) = \mathcal{O}_E$、$\mathcal{O}_E \cap F = \mathcal{O}_F$が成り立つ。また任意の$\iota\colon E \hookrightarrow \mathbb{C}$で$\iota(F) \subseteq \mathbb{R}$かつ$\iota(\beta)^2 = \iota(\delta) < 0$ゆえ$\overline{\iota(\beta)} = -\iota(\beta)$となり、任意の$x, y \in F$に対し

$$
\begin{aligned}
\overline{\iota(x + y\beta)}
&= \overline{\iota(x)} + \overline{\iota(y)}\,\overline{\iota(\beta)} \\
&= \iota(x) - \iota(y)\iota(\beta) \\
&= \iota\bigl(\tau_E(x + y\beta)\bigr)
\end{aligned}
$$

が成立する。

**(2)** $\tau, \tau' \in \operatorname{Aut}(E)$がともに全$\iota$で$\iota \circ \tau = \overline{\iota} = \iota \circ \tau'$を満たせば、$\iota$の単射性から$\tau = \tau'$と一意に定まり、$\iota \circ \tau_E^2 = \overline{\overline{\iota}} = \iota$より$\tau_E^2 = \operatorname{id}_E$である。

$E^+ := \operatorname{Fix}_E(\tau_E)$上の任意の複素埋め込み$\iota_0\colon E^+ \hookrightarrow \mathbb{C}$は$E$の埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$へ延長でき、$x \in E^+$で$\overline{\iota_0(x)} = \overline{\iota(x)} = \iota(\tau_E(x)) = \iota_0(x)$ゆえ$E^+$は総実体である。また$\tau_E \ne \operatorname{id}_E$より$\tau_E(w_0) \ne w_0$なる$w_0 \in E$をとると$\beta := w_0 - \tau_E(w_0) \ne 0$は$\tau_E(\beta) = -\beta$を満たす。したがって全埋め込み$\iota$で$\overline{\iota(\beta)} = -\iota(\beta) \ne 0$となり$E$は総虚体であって、任意の$z \in E$が

$$
z = \frac{z + \tau_E(z)}{2} + \frac{z - \tau_E(z)}{2\beta}\beta \qquad \left(\frac{z + \tau_E(z)}{2},\ \frac{z - \tau_E(z)}{2\beta} \in E^+\right)
$$

と書けるため$[E : E^+] = 2$となる。最後に$E$の任意の総実部分体$M \subseteq E$の元$x \in M$は、埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$の制限$\iota|_M$が実埋め込みゆえ$\iota(\tau_E(x)) = \overline{\iota(x)} = \iota(x)$を満たし、$\iota$の単射性から$\tau_E(x) = x$、すなわち$M \subseteq E^+$である。そして(2)冒頭で示した$\tau_E$の一意性と(1)の$\operatorname{Fix}_E(\tau_E) = F$から、任意のCM拡大$E/F$の基礎体は$F = E^+$に一意に定まる。$\blacksquare$

ここで総虚体でありながらCM体でない例を確かめよう<!--mn:mn-43-6-->。多項式$T^3 - 2 \in \mathbb{Q}[T]$は、仮に有理根$u/v$（$\gcd(u, v) = 1$）を持てば$u^3 = 2v^3$となり、素数$2$の指数を$3$で割った余りが左辺で$0$・右辺で$1$となって<!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->に反するから、<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)より$\mathbb{Q}$上既約で、実体$F_0 := \mathbb{Q}(\sqrt[3]{2}) \subset \mathbb{R}$は次数$3$を持つ。

::: margin mn-43-6 | 総虚体とCM体の違い | 総虚体でありながらCM体でない例
複素数としての共役は「$\mathbb{C}$への埋め込み」を固定した外側の操作です。CM体ではそれが体の内部の自己同型$\tau_E$と完全に両立して埋め込みに依りませんが、一般の総虚体では埋め込みごとに共役の相手が変わってしまいます。
:::

これに非実の$3$乗根$e(1/3) := e^{2\pi i/3}$を付加した$L := F_0(e(1/3)) = \mathbb{Q}(\sqrt[3]{2}, e(1/3))$では、$T^2 + T + 1$が実部分体$F_0 \subset \mathbb{R}$に根を持たず既約なため$[L : F_0] = 2$、よって$[L : \mathbb{Q}] = 6$である。しかも任意の埋め込み先で$e(1/3)$の像は$T^2 + T + 1 = 0$の非実根となるため$L$は総虚体である。しかし標準包含$\iota_1\colon L \hookrightarrow \mathbb{C}$（$\iota_1(\sqrt[3]{2}) = \sqrt[3]{2} \in \mathbb{R}$）と、$F_0$の埋め込み$\sqrt[3]{2} \mapsto \sqrt[3]{2}\,e(1/3)$を本節冒頭の延長によって$L$へ延ばした埋め込み$\iota_2\colon L \hookrightarrow \mathbb{C}$を比べると、内在的複素共役$\tau_L$があるなら$\iota_1$から$\tau_L(\sqrt[3]{2}) = \sqrt[3]{2}$が強制される一方、$\iota_2$では$\overline{\iota_2(\sqrt[3]{2})} = \sqrt[3]{2}\,e(-1/3) \ne \iota_2(\sqrt[3]{2})$となって矛盾する。

---

<a id="sec-43-4"></a>
## §43.4 円分体での素数の分解

::: prereq
### オイラーの公式と周期性 | <!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->
$e(x) = e^{2\pi i x}$の指数法則と$\exp(z) = 1 \iff z \in 2\pi i\mathbb{Z}$による$1$の冪根の記述。

### 形式微分・二項べき公式と乗法位数 | <!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref-->・<!--ref:finite-fields#lem-27-2|§{n}.2 補題 {n}.2-->[§27.2 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref-->
形式微分による単純根判定、標数$p$の$(x + y)^{p^m} = x^{p^m} + y^{p^m}$、および有限体乗法群の巡回構造。

### フロベニウス軌道長と最小多項式 | <!--ref:frobenius-orbits#thm-28-1|第{n}章 §{n}.2 定理 {n}.1-->[第28章 §28.2 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref-->
$\mathbb{F}_p$上の拡大体において$\varphi_p$-軌道長が最小多項式の次数に等しいこと。

### 単生成分解定理とCM体の特徴づけ | <!--ref:cm-fields-inert-primes#thm-43-1|§{n}.1 定理 {n}.1-->[§43.1 定理 43.1](#thm-43-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-43-1|§{n}.3 命題 {n}.1-->[§43.3 命題 43.1](#prop-43-1)<!--/ref-->
単生成整数環における法$p$分解定理と、内在的複素共役$\tau_E$によるCM体の特徴づけ。
:::

### 円分多項式と円分体のCM構造・分解法則

任意の$m \in \mathbb{N}$に対して$e(1/m) := e^{2\pi i/m}$が生成する体$K_m := \mathbb{Q}(e(1/m))$を**円分体**（cyclotomic field）といい（$m = 1, 2$では$K_1 = K_2 = \mathbb{Q}$）、$m \ge 3$の円分体$K_m$はCM体の代表的な無限族をなす。<!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->を用いると、$z = r e^{i\theta} \in \mathbb{C}$（$r > 0,\ \theta \in \mathbb{R}$）に対して$z^m = 1 \iff r^m = 1 \text{ かつ } e^{im\theta} = 1 \iff r = 1 \text{ かつ } m\theta \in 2\pi\mathbb{Z}$となる。したがって$1$の$m$乗根全体$\boldsymbol{\mu}_m := \{z \in \mathbb{C} : z^m = 1\}$は$e(1/m)$が生成する位数$m$の巡回群$\{e(k/m) : 0 \le k \le m - 1\}$をなす。

そのうち乗法位数$m$を持つ元（$\gcd(k, m) = 1$の原始$m$乗根）だけを集めて、第$m$**円分多項式**（cyclotomic polynomial）を

$$
\Phi_m(T) := \prod_{\substack{1 \le k \le m \\ \gcd(k, m) = 1}} \bigl(T - e(k/m)\bigr)
$$

と定めると、$\deg \Phi_m = \varphi(m)$であり、$1$の$m$乗根を位数$d \mid m$ごとにまとめることで

$$
T^m - 1 = \prod_{d \mid m} \Phi_d(T)
$$

が成り立つ。$m$に関する強い帰納法とモニック多項式による$\mathbb{Z}[T]$での除算から、すべての$m \in \mathbb{N}$で$\Phi_m(T)$はモニック整数係数多項式$\Phi_m(T) \in \mathbb{Z}[T]$になる（例：$\Phi_1(T) = T - 1$、$\Phi_2(T) = T + 1$、$\Phi_4(T) = T^2 + 1$、$\Phi_6(T) = T^2 - T + 1$）。

円分体$K_m = \mathbb{Q}(e(1/m))$については、ミルンの講義録[`[Milne20]`](../references/bibliography.md#bib-milne20) Theorem 6.4(a), (b) により拡大次数$[K_m : \mathbb{Q}] = \varphi(m)$および整数環$\mathcal{O}_{K_m} = \mathbb{Z}[e(1/m)]$が成り立つ。すると$\Phi_m(e(1/m)) = 0$から$e(1/m)$の$\mathbb{Q}$上最小多項式はモニック多項式$\Phi_m(T)$を割り切り、両者の次数が$[K_m : \mathbb{Q}] = \varphi(m) = \deg \Phi_m$で一致するため、$\Phi_m(T)$自身が$e(1/m)$の最小多項式、すなわち$\mathbb{Q}$上既約であることが従う。これを土台として、円分体のCM構造と全素数$p$の分解法則を本書で証明する。

<a id="thm-43-3"></a>
> **定理 43.3（円分体のCM構造と素数分解法則）**
> 整数$m \in \mathbb{N}$に対して円分体$K_m := \mathbb{Q}(e(1/m))$を考える。
>
> 1. **CM体としての構造（$m \ge 3$）**
>    $m \ge 3$のとき$K_m$はCM体であり、内在的複素共役は$\tau_{K_m}\bigl(e(1/m)\bigr) = e(-1/m) = e(1/m)^{-1}$、最大総実部分体は
>
>    $$
>    K_m^+ = \mathbb{Q}\bigl(e(1/m) + e(-1/m)\bigr) = \mathbb{Q}\!\left(\cos\frac{2\pi}{m}\right)
>    $$
>
>    （次数$[K_m^+ : \mathbb{Q}] = \frac{\varphi(m)}{2}$）である。
> 2. **円分体における素数 $p$ の分解法則**
>    任意の素数$p \in \mathcal{P}$に対し$m = p^a h$（$a := \nu_p(m) \in \mathbb{Z}_{\ge 0},\ h \in \mathbb{N},\ \gcd(p, h) = 1$）と書くと、$p\mathcal{O}_{K_m}$は相異なる$g$個の素イデアルへ等しい分岐指数$e$と剰余次数$f$をもって分解する：
>
>    $$
>    p\mathcal{O}_{K_m} = (\mathfrak{p}_1 \mathfrak{p}_2 \cdots \mathfrak{p}_g)^e, \qquad \mathrm{N}(\mathfrak{p}_i) = p^f.
>    $$
>
>    ここで$h = 1$のときは$f = 1$とし、$(e, f, g)$は次で与えられる：
>
>    $$
>    e = \varphi(p^a), \qquad
>    f = \begin{cases} 1 & (h = 1), \\ \operatorname{ord}_{(\mathbb{Z}/h\mathbb{Z})^\times}(p) & (h \ge 2), \end{cases} \qquad
>    g = \frac{\varphi(h)}{f}.
>    $$

**証明.** **(1)** $\mathbb{C}$上の通常の複素共役は$K_m = \mathbb{Q}(e(1/m)) \subseteq \mathbb{C}$の生成元$e(1/m)$を$\overline{e(1/m)} = e(-1/m) = e(1/m)^{-1} \in K_m$へ写すため$K_m$を保ち、制限によって自己同型$\tau_{K_m} \in \operatorname{Aut}(K_m)$を定める。任意の複素埋め込み$\iota\colon K_m \hookrightarrow \mathbb{C}$では$\iota(e(1/m))^m = 1$より$\lvert\iota(e(1/m))\rvert = 1$、すなわち$\overline{\iota(e(1/m))} = \iota(e(1/m))^{-1} = \iota\bigl(\tau_{K_m}(e(1/m))\bigr)$が成り立つため、$K_m$全体で$\iota \circ \tau_{K_m} = \overline{\iota}$となる。$m \ge 3$より$e(1/m) \ne e(-1/m)$なので$\tau_{K_m} \ne \operatorname{id}_{K_m}$であり、<!--ref:cm-fields-inert-primes#prop-43-1|§{n}.3 命題 {n}.1-->[§43.3 命題 43.1](#prop-43-1)<!--/ref--> (2)から$K_m$はCM体である。

また$M := \mathbb{Q}(e(1/m) + e(-1/m))$とおくと、$e(1/m) + e(-1/m) = 2\cos(2\pi/m)$は$\tau_{K_m}$で固定されるため$M \subseteq K_m^+$であり、$e(1/m)$は$M$上の$2$次方程式$T^2 - \bigl(e(1/m) + e(-1/m)\bigr)T + 1 = 0$を満たすから$[K_m : M] \le 2$となる。総実体$K_m^+ \subseteq \mathbb{R}$は$e(1/m) \notin \mathbb{R}$を含まず$[K_m : K_m^+] = 2$であるため、$M = K_m^+$および$[K_m^+ : \mathbb{Q}] = \frac{\varphi(m)}{2}$を得る。

**(2)** $\mathcal{O}_{K_m} = \mathbb{Z}[e(1/m)]$と最小多項式$\Phi_m(T)$へ<!--ref:cm-fields-inert-primes#thm-43-1|§{n}.1 定理 {n}.1-->[§43.1 定理 43.1](#thm-43-1)<!--/ref--> (2)を適用する。まず$a \ge 1$のとき$\mathbb{F}_p[T]$で

$$
\overline{\Phi}_{p^a h}(T) = \overline{\Phi}_h(T)^{\varphi(p^a)}
$$

が成り立つことを$h$の正の約数に関する強い帰納法で示す（$a = 0$では$\varphi(1) = 1$より明らか）。恒等式$T^{p^a h} - 1 = (T^{p^{a-1} h} - 1)\prod_{d \mid h}\Phi_{p^a d}(T)$を法$p$へ写すと、<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (3)より$T^{p^a h} - 1 = (T^h - 1)^{p^a}$かつ$T^{p^{a-1} h} - 1 = (T^h - 1)^{p^{a-1}}$となるため、整域$\mathbb{F}_p[T]$で$(T^h - 1)^{p^{a-1}}$を約して

$$
\begin{aligned}
\prod_{d \mid h} \overline{\Phi}_{p^a d}(T)
&= (T^h - 1)^{p^a - p^{a-1}} \\
&= (T^h - 1)^{\varphi(p^a)} = \prod_{d \mid h} \overline{\Phi}_d(T)^{\varphi(p^a)}
\end{aligned}
$$

を得る。$h = 1$なら直ちに$\overline{\Phi}_{p^a} = \overline{\Phi}_1^{\varphi(p^a)}$であり、$h \ge 2$では真の約数$d < h$に対する帰納法の仮定を約して$\overline{\Phi}_{p^a h} = \overline{\Phi}_h^{\varphi(p^a)}$が導かれる。

次に$\gcd(p, h) = 1$のもとで$\overline{\Phi}_h(T) \in \mathbb{F}_p[T]$の既約分解を求める。$h = 1$なら$\overline{\Phi}_1(T) = T - 1$ゆえ$f = g = 1$である。$h \ge 2$とし、$G(T) := T^h - 1 \in \mathbb{F}_p[T]$の分解体$L \supseteq \mathbb{F}_p$（<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (1)）をとる。$L$は有限体であり、形式微分$G'(T) = h T^{h-1}$は$p \nmid h$かつ$G(0) = -1 \ne 0$より$G$と共通根を持たないため、同補題(2)から$T^h - 1 = \prod_{c \mid h}\overline{\Phi}_c(T)$は$L$内に$h$個の相異なる単純根を持つ。

この分離性（および$G(0) = -1 \ne 0$より$\overline{\Phi}_h(0) \ne 0$であること）から、有限体$L$の非零元$\zeta \in L^\times$に対し$\overline{\Phi}_h(\zeta) = 0 \iff \operatorname{ord}_{L^\times}(\zeta) = h$が成り立つ。実際、$\overline{\Phi}_h(\zeta) = 0$なら$\zeta^h = 1$ゆえ$d := \operatorname{ord}_{L^\times}(\zeta) \mid h$であり、もし$d < h$なら$0 = \zeta^d - 1 = \prod_{c \mid d}\overline{\Phi}_c(\zeta)$からある$c \mid d$（$c < h$）で$\overline{\Phi}_c(\zeta) = 0$となって$T^h - 1$が重根を持たないことに矛盾する。逆に$\operatorname{ord}_{L^\times}(\zeta) = h$なら$0 = \zeta^h - 1 = \prod_{c \mid h}\overline{\Phi}_c(\zeta)$からある$c \mid h$で$\overline{\Phi}_c(\zeta) = 0$となり、$\zeta^c = 1$から$h \mid c$すなわち$c = h$が確定する。

<!--ref:frobenius-orbits#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref--> (3)を$\mathbb{F}_p$と$\varphi_p(x) = x^p$へ適用すると、$\overline{\Phi}_h$の任意の根$\zeta \in L$の$\varphi_p$-軌道長（最小多項式の次数）は

$$
\begin{aligned}
\varphi_p^k(\zeta) = \zeta
&\iff \zeta^{p^k - 1} = 1 \\
&\iff h \mid (p^k - 1) \\
&\iff p^k \equiv 1 \pmod h
\end{aligned}
$$

の最小正整数$k \in \mathbb{N}$、すなわち$f := \operatorname{ord}_{(\mathbb{Z}/h\mathbb{Z})^\times}(p)$に等しい。よって$\overline{\Phi}_h(T)$の$\varphi(h)$個の根は長さ$f$の$g = \frac{\varphi(h)}{f}$本の軌道に分かれて$\overline{\Phi}_h(T) = \overline{P}_1(T)\cdots\overline{P}_g(T)$（相異なる$f$次モニック既約因子）と分解し、$\overline{\Phi}_m(T) = \prod_{i=1}^g \overline{P}_i(T)^{\varphi(p^a)}$と定理 43.1 (2)より主張の$(e, f, g)$を得る。$\blacksquare$

$m = 6$の円分体$K_6 = \mathbb{Q}(e(1/6)) = \mathbb{Q}(\sqrt{-3})$で$p = 2$を確かめよう<!--mn:mn-43-7-->。$6 = 2^1 \cdot 3$（$a = 1,\ h = 3$）より$e = \varphi(2) = 1$、$2^2 \equiv 1 \pmod 3$より$f = 2$、$g = \frac{\varphi(3)}{2} = 1$となり、$2 \mid 6$であっても$p = 2$は分岐せず不活性である（§43.2の結果と一致）。分岐が起きるのは$\varphi(p^a) \ge 2$、すなわち奇素数$p \mid m$または$4 \mid m$（$p = 2$）のときに限られる。

::: margin mn-43-7 | 典型的な落とし穴 | 分岐が起きるのは
「$p \mid m$ならば必ず分岐する」という誤解に注意しましょう。$\varphi(2) = 1$のため、$m = 2h$（$h$は奇数）では$\mathbb{Q}(e(1/(2h))) = \mathbb{Q}(e(1/h))$となり、$p = 2$は分岐しません。
:::

次に$m = 5$の円分体$K_5 = \mathbb{Q}(e(1/5))$（$[K_5 : \mathbb{Q}] = 4$）を見る。$\zeta := e(1/5)$とおき$\alpha := \zeta + \zeta^{-1} = 2\cos\frac{2\pi}{5} > 0$をとると、$\Phi_5(\zeta) = \zeta^4 + \zeta^3 + \zeta^2 + \zeta + 1 = 0$を$\zeta^2$で割り$\zeta^2 + \zeta^{-2} = \alpha^2 - 2$を代入して$\alpha^2 + \alpha - 1 = 0$を得る。$\alpha > 0$より正の根$\alpha = \frac{-1 + \sqrt{5}}{2}$が選ばれ、$K_5^+ = \mathbb{Q}(\alpha) = \mathbb{Q}(\sqrt{5})$（$D = 5 \equiv 5 \pmod 8,\ \Delta = 5$）と確定する。$K_5/\mathbb{Q}$では$p = 2$が$f = \operatorname{ord}(2) = 4,\ e = g = 1$（不活性、$\mathrm{N}(2\mathcal{O}_{K_5}) = 16$）、$p = 5$が$e = 4$（完全分岐）、$p = 11$が$11 \equiv 1 \pmod 5$より$(e, f, g) = (1, 1, 4)$（完全分解）となる。

---

<a id="sec-43-5"></a>
## §43.5 相対不活性とフロベニウス

::: prereq
### 根の個数上界と有限体の冪 | <!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref-->
体上の$2$次多項式が持つ根は高々$2$個であること、および位数$q$の有限体上の$a^q = a$。

### フロベニウス自己同型と固定体 | <!--ref:frobenius-orbits#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref-->・<!--ref:frobenius-orbits#thm-28-1|定理 {n}.1-->[定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref-->
有限体上の$q$乗写像の全単射性（とくに標数$2$での平方写像の全単射性）、および$\operatorname{Fix}_{\mathbb{F}_{q^2}}(\mathrm{Frob}_q) = \mathbb{F}_q$。

### 素イデアル分解と2次体の分解法則 | <!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-2|§{n}.2 定理 {n}.2-->[§43.2 定理 43.2](#thm-43-2)<!--/ref-->
素イデアル分解の一意性・中国剰余定理、および$2$次体における素数の分解判定。

### CM体の内在的複素共役と円分体 | <!--ref:cm-fields-inert-primes#prop-43-1|§{n}.3 命題 {n}.1-->[§43.3 命題 43.1](#prop-43-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-3|§{n}.4 定理 {n}.3-->[§43.4 定理 43.3](#thm-43-3)<!--/ref-->
CM拡大$E/F$における$\tau_E$の性質と、円分体$\mathbb{Q}(e(1/5))$での素数$2$の不活性性。
:::

### CM拡大での相対分解と定義 43.4

CM拡大$E/F$（$F$は総実体、$E$は総虚$2$次拡大、内在的複素共役$\tau_E$）をとり、$\mathcal{O}_F$の非零素イデアル$\mathfrak{p}$が$\mathcal{O}_E$でどう振る舞うかを調べる。剰余体$\kappa(\mathfrak{p}) := \mathcal{O}_F/\mathfrak{p}$は要素数$q := \mathrm{N}(\mathfrak{p}) = \#\kappa(\mathfrak{p}) = p^{f(\mathfrak{p}/p)}$（$\mathfrak{p} \cap \mathbb{Z} = p\mathbb{Z}$）の有限体である。$z \in \mathcal{O}_E$の相対トレースと相対ノルムを

$$
\begin{aligned}
\operatorname{Tr}_{E/F}(z) &:= z + \tau_E(z), \\
\mathrm{N}_{E/F}(z) &:= z\,\tau_E(z)
\end{aligned}
$$

とおくと、<!--ref:cm-fields-inert-primes#prop-43-1|§{n}.3 命題 {n}.1-->[§43.3 命題 43.1](#prop-43-1)<!--/ref--> (1)より$\operatorname{Tr}_{E/F}(z), \mathrm{N}_{E/F}(z) \in \mathcal{O}_E \cap F = \mathcal{O}_F$となる。

ここで任意の元$x \in \mathfrak{p}\mathcal{O}_E \cap \mathcal{O}_F$を$x = \sum_{j=1}^k a_j z_j$（$a_j \in \mathfrak{p},\ z_j \in \mathcal{O}_E$）と書くと、$\tau_E(x) = x$かつ$\tau_E(a_j) = a_j$より

$$
\begin{aligned}
x^2 &= \left(\sum_{j=1}^k a_j z_j\right)\left(\sum_{l=1}^k a_l \tau_E(z_l)\right) \\
&= \sum_{j=1}^k a_j^2 \mathrm{N}_{E/F}(z_j) + \sum_{1 \le j < l \le k} a_j a_l \operatorname{Tr}_{E/F}\bigl(z_j \tau_E(z_l)\bigr) \in \mathfrak{p}^2 \subseteq \mathfrak{p}
\end{aligned}
$$

が成り立つ。$\mathfrak{p}$は素イデアルゆえ$x \in \mathfrak{p}$であり、$\mathfrak{p}\mathcal{O}_E \cap \mathcal{O}_F = \mathfrak{p}$を得る。とくに$x = 1 \notin \mathfrak{p}$をこの式に当てはめれば$1 \notin \mathfrak{p}\mathcal{O}_E$、すなわち$\mathfrak{p}\mathcal{O}_E$は非零真イデアル$\mathfrak{p}\mathcal{O}_E \subsetneq \mathcal{O}_E$である。また$\mathfrak{p}\mathcal{O}_E$の任意の素因子$\mathfrak{P}$に対して$\mathfrak{p} \subseteq \mathfrak{P} \cap \mathcal{O}_F \subsetneq \mathcal{O}_F$と$\mathfrak{p}$の極大性から$\mathfrak{P} \cap \mathcal{O}_F = \mathfrak{p}$となり、自然な埋め込み$\kappa(\mathfrak{p}) \hookrightarrow \kappa(\mathfrak{P}) := \mathcal{O}_E/\mathfrak{P}$が定まる。

一般の代数体の有限次拡大$E/F$において$\mathfrak{p}\mathcal{O}_E = \mathfrak{P}_1^{e_1}\cdots\mathfrak{P}_g^{e_g}$を素イデアル分解するとき、相対分岐指数$e(\mathfrak{P}_i/\mathfrak{p}) = e_i$と相対剰余次数$f(\mathfrak{P}_i/\mathfrak{p}) := [\kappa(\mathfrak{P}_i) : \kappa(\mathfrak{p})]$が相対次数等式

$$
\sum_{i=1}^g e(\mathfrak{P}_i/\mathfrak{p})f(\mathfrak{P}_i/\mathfrak{p}) = [E : F]
$$

を満たす（$F = \mathbb{Q}$の場合は<!--ref:cm-fields-inert-primes#thm-43-1|§{n}.1 定理 {n}.1-->[§43.1 定理 43.1](#thm-43-1)<!--/ref--> (1)で証明済み；一般の基礎体$F$についてはミルンの講義録[`[Milne20]`](../references/bibliography.md#bib-milne20) Theorem 3.34 の結果を用いる）。これを$[E : F] = 2$のCM拡大に適用すると、次の$3$通りのみが起こる。

<a id="def-43-4"></a>
> **定義 43.4（CM拡大 $E/F$ における相対分解・相対不活性・相対分岐）**
> $E/F$をCM体（$[E : F] = 2$）、$\mathfrak{p} \subset \mathcal{O}_F$を非零素イデアル、$\kappa(\mathfrak{p}) := \mathcal{O}_F/\mathfrak{p}$（位数$q := \mathrm{N}(\mathfrak{p})$）とする。非零真イデアル$\mathfrak{p}\mathcal{O}_E = \mathfrak{P}_1^{e_1} \cdots \mathfrak{P}_g^{e_g}$（$f_i := [\kappa(\mathfrak{P}_i) : \kappa(\mathfrak{p})]$）の分解は$\sum_{i=1}^g e_i f_i = 2$より次の$3$通りに分類される。
>
> 1. **相対分解**（split in $E/F$）：$g = 2,\ e_1 = e_2 = 1,\ f_1 = f_2 = 1$、すなわち$\mathfrak{p}\mathcal{O}_E = \mathfrak{P}_1 \mathfrak{P}_2$（$\mathfrak{P}_1 \ne \mathfrak{P}_2$、$\kappa(\mathfrak{P}_i) \cong \kappa(\mathfrak{p}) \cong \mathbb{F}_q$）。
> 2. **相対不活性**（inert in $E/F$）：$g = 1,\ e_1 = 1,\ f_1 = 2$、すなわち$\mathfrak{P} := \mathfrak{p}\mathcal{O}_E$が素イデアルのまま残り、$\kappa(\mathfrak{P})$は$\kappa(\mathfrak{p})$上の$2$次拡大体（$\#\kappa(\mathfrak{P}) = q^2$）となる。
> 3. **相対分岐**（ramified in $E/F$）：$g = 1,\ e_1 = 2,\ f_1 = 1$、すなわち$\mathfrak{p}\mathcal{O}_E = \mathfrak{P}^2$（$\kappa(\mathfrak{P}) \cong \kappa(\mathfrak{p}) \cong \mathbb{F}_q$）。

---

### 相対不活性素イデアル上の $\mathrm{N}\mathfrak{p}$ 乗フロベニウス作用

基礎体$F \ne \mathbb{Q}$では、$\kappa(\mathfrak{p}) \cong \mathbb{F}_p$（$q = p$）となる場合だけでなく、素体の真の拡大体$\mathbb{F}_{p^r}$（$r \ge 2$、すなわち$q = p^r > p$）になる場合もある<!--mn:mn-43-8-->。次の定理は、標数$2$（$q = 2$や$q = 4$を含む）であっても、相対不活性素イデアル上の剰余体で$\tau_E$が$\mathrm{N}\mathfrak{p} = q$乗フロベニウスとして働く（$q = p$なら$p$乗で、$q > p$のときは$p$乗と区別する）ことを示す。

::: margin mn-43-8 | 素体 $\mathbb{F}_p$ との区別 | 素体の真の拡大体
$\tau_E$は$\mathcal{O}_F$を各点固定するため、誘導写像$\overline{\tau}_E$も基礎剰余体$\kappa(\mathfrak{p}) \cong \mathbb{F}_q$（$q = \mathrm{N}\mathfrak{p}$）を各点固定します。$q = p$なら$q$乗は$p$乗ですが、$q > p$のときは$p$乗写像の固定点が素体$\mathbb{F}_p$に限られて$\kappa(\mathfrak{p})$上で恒等写像にならないため、$\overline{\tau}_E$は$p$乗と区別される$q$乗写像になります。
:::

<a id="thm-43-4"></a>
> **定理 43.4（相対不活性素イデアル上の剰余体における複素共役と $\mathrm{N}\mathfrak{p}$ 乗フロベニウス）**
> $E/F$をCM体、$\tau_E \in \operatorname{Aut}(E)$を内在的複素共役とし、$\mathfrak{p} \subset \mathcal{O}_F$を非零素イデアル、$q := \mathrm{N}(\mathfrak{p}) = \#\kappa(\mathfrak{p})$とする。
>
> 1. **$\tau_E$ による素イデアルの保ちと置換**
>    $\tau_E$は$\mathfrak{p}\mathcal{O}_E$の素因子集合を置換する。とくに$\mathfrak{p}$が相対不活性または相対分岐で$\mathfrak{p}$上の素イデアルが$\mathfrak{P}$ただ$1$つのとき、$\tau_E(\mathfrak{P}) = \mathfrak{P}$が成り立ち、$\tau_E$は$\kappa(\mathfrak{p})$-体自己同型
>
>    $$
>    \overline{\tau}_E\colon \kappa(\mathfrak{P}) \to \kappa(\mathfrak{P}), \qquad \overline{\tau}_E(z + \mathfrak{P}) := \tau_E(z) + \mathfrak{P}
>    $$
>
>    を誘導する（一方、相対分解$\mathfrak{p}\mathcal{O}_E = \mathfrak{P}_1 \mathfrak{P}_2$では$\tau_E(\mathfrak{P}_1) = \mathfrak{P}_2$となる）。
> 2. **相対不活性での $\mathrm{N}\mathfrak{p}$ 乗フロベニウス恒等式（標数 $2$ を含む）**
>    $\mathfrak{p}$が$E/F$で相対不活性（$\mathfrak{P} = \mathfrak{p}\mathcal{O}_E$が素イデアル、$[\kappa(\mathfrak{P}) : \kappa(\mathfrak{p})] = 2$）のとき、$\operatorname{char}(\kappa(\mathfrak{p})) = 2$の場合を含め、すべての$\overline{z} \in \kappa(\mathfrak{P})$に対して
>
>    $$
>    \overline{\tau}_E(\overline{z}) = \overline{z}^q = \overline{z}^{\mathrm{N}\mathfrak{p}} = \mathrm{Frob}_{\mathrm{N}\mathfrak{p}}(\overline{z})
>    $$
>
>    が成り立つ。

**証明.** **(1)** $\tau_E(\mathcal{O}_E) = \mathcal{O}_E$かつ$\tau_E|_{\mathcal{O}_F} = \operatorname{id}_{\mathcal{O}_F}$ゆえ$\tau_E(\mathfrak{p}\mathcal{O}_E) = \mathfrak{p}\mathcal{O}_E$である。$\mathfrak{p}\mathcal{O}_E = \prod_{i=1}^g \mathfrak{P}_i^{e_i}$に$\tau_E$を施せば$\mathfrak{p}\mathcal{O}_E = \prod_{i=1}^g \tau_E(\mathfrak{P}_i)^{e_i}$となり、素イデアル分解の一意性（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (1)）から$\tau_E$は$\{\mathfrak{P}_1, \dots, \mathfrak{P}_g\}$を置換する。とくに$g = 1$では$\tau_E(\mathfrak{P}) = \mathfrak{P}$となり、$\overline{\tau}_E$は良定義で$\kappa(\mathfrak{p})$を各点固定する体自己同型になる。

相対分解$\mathfrak{p}\mathcal{O}_E = \mathfrak{P}_1\mathfrak{P}_2$（$\mathfrak{P}_1 \ne \mathfrak{P}_2$）で仮に$\tau_E(\mathfrak{P}_1) = \mathfrak{P}_1$なら、中国剰余定理から$z \equiv 0 \pmod{\mathfrak{P}_1}$かつ$z \equiv 1 \pmod{\mathfrak{P}_2}$なる$z \in \mathcal{O}_E$をとると$\mathrm{N}_{E/F}(z) = z\,\tau_E(z) \in \mathfrak{P}_1 \cap \mathcal{O}_F = \mathfrak{p} \subseteq \mathfrak{P}_2$となる一方、$z \equiv \tau_E(z) \equiv 1 \pmod{\mathfrak{P}_2}$より$\mathrm{N}_{E/F}(z) \equiv 1 \pmod{\mathfrak{P}_2}$となって矛盾する。ゆえに$\tau_E(\mathfrak{P}_1) = \mathfrak{P}_2$である。

**(2)** $\mathfrak{p}$が相対不活性で$\mathfrak{P} = \mathfrak{p}\mathcal{O}_E$、$\#\kappa(\mathfrak{p}) = q$、$\#\kappa(\mathfrak{P}) = q^2$とする。$\overline{z} \in \kappa(\mathfrak{p})$では<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref--> (3)と(1)より$\overline{\tau}_E(\overline{z}) = \overline{z} = \overline{z}^q$である。

次に$\overline{z} \in \kappa(\mathfrak{P}) \setminus \kappa(\mathfrak{p})$をとり、代表元$z \in \mathcal{O}_E$へ持ち上げて$t := \operatorname{Tr}_{E/F}(z) \in \mathcal{O}_F$、$n_0 := \mathrm{N}_{E/F}(z) \in \mathcal{O}_F$とおくと、$z$は$P(T) := T^2 - tT + n_0 \in \mathcal{O}_F[T]$の根である。係数還元$\overline{P}(T) := T^2 - \overline{t}T + \overline{n}_0 \in \kappa(\mathfrak{p})[T]$は$\kappa(\mathfrak{P})[T]$で

$$
\overline{P}(T) = (T - \overline{z})\bigl(T - \overline{\tau}_E(\overline{z})\bigr)
$$

と分解する。まず$\overline{\tau}_E(\overline{z}) \ne \overline{z}$を確かめよう。もし$\overline{\tau}_E(\overline{z}) = \overline{z}$なら$\overline{t} = 2\overline{z}$かつ$\overline{n}_0 = \overline{z}^2$が成り立つ。

- $\operatorname{char}(\kappa(\mathfrak{p})) = p \ge 3$のとき：$2$が可逆ゆえ$\overline{z} = 2^{-1}\overline{t} \in \kappa(\mathfrak{p})$となり矛盾する。
- $\operatorname{char}(\kappa(\mathfrak{p})) = 2$のとき：有限体$\kappa(\mathfrak{p})$上では<!--ref:frobenius-orbits#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref--> (2)より平方写像$x \mapsto x^2$が全単射であるため、$c^2 = \overline{n}_0$となる$c \in \kappa(\mathfrak{p})$が存在する。標数$2$より$(\overline{z} - c)^2 = \overline{z}^2 - c^2 = 0$、よって$\overline{z} = c \in \kappa(\mathfrak{p})$となり矛盾する。

したがってすべての標数で$\overline{\tau}_E(\overline{z}) \ne \overline{z}$である。

一方、$\overline{t}, \overline{n}_0 \in \kappa(\mathfrak{p})$は$\overline{t}^q = \overline{t},\ \overline{n}_0^q = \overline{n}_0$を満たし、$q = p^{f(\mathfrak{p}/p)}$乗写像$\mathrm{Frob}_q$は体準同型ゆえ

$$
\begin{aligned}
\overline{P}(\overline{z}^q)
&= (\overline{z}^q)^2 - \overline{t}(\overline{z}^q) + \overline{n}_0 \\
&= \bigl(\overline{z}^2 - \overline{t}\overline{z} + \overline{n}_0\bigr)^q = \bigl(\overline{P}(\overline{z})\bigr)^q = 0
\end{aligned}
$$

となり、$\overline{z}^q$も$\overline{P}(T)$の根である。ところが<!--ref:frobenius-orbits#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref--> (1)より$\operatorname{Fix}_{\kappa(\mathfrak{P})}(\mathrm{Frob}_q) = \kappa(\mathfrak{p})$であり、$\overline{z} \notin \kappa(\mathfrak{p})$ゆえ$\overline{z}^q \ne \overline{z}$である。<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)より$\overline{P}(T)$の根は高々$2$個で、$\{\overline{z}, \overline{\tau}_E(\overline{z})\}$がちょうどその$2$根ゆえ、$\overline{\tau}_E(\overline{z}) = \overline{z}^q = \overline{z}^{\mathrm{N}\mathfrak{p}}$が確定する。$\blacksquare$

標数$2$での$q = 2$と$q = 4$の例を比べておこう。
- **$q = 2$の例（$E/F = \mathbb{Q}(\sqrt{-3})/\mathbb{Q},\ \mathfrak{p} = 2\mathbb{Z}$）**：$\mathcal{O}_E = \mathbb{Z}[\omega]$（$\omega = \frac{1 + \sqrt{-3}}{2},\ \omega^2 - \omega + 1 = 0$）で$2\mathcal{O}_E$は素イデアル（$\kappa(2\mathcal{O}_E) \cong \mathbb{F}_4$）であり、$\overline{\tau}_E(\overline{\omega}) = 1 + \overline{\omega} = \overline{\omega}^2$となる。
- **$q = 4$の例（$E/F = \mathbb{Q}(e(1/5))/\mathbb{Q}(\sqrt{5}),\ \mathfrak{p} = 2\mathcal{O}_F$）**：$F = \mathbb{Q}(\sqrt{5})$（$D = 5 \equiv 5 \pmod 8$）では定理 43.2 より$2\mathcal{O}_F$が素イデアルで$q = \mathrm{N}(2\mathcal{O}_F) = 4$、さらに<!--ref:cm-fields-inert-primes#sec-43-4|§{n}.4-->[§43.4](#sec-43-4)<!--/ref-->で見た通り$2\mathcal{O}_E$も素イデアル（$\mathrm{N}(2\mathcal{O}_E) = 16$）ゆえ$\mathfrak{p}$は$E/F$で相対不活性である。$\kappa(2\mathcal{O}_E) \cong \mathbb{F}_{16}$の元$u := e(1/5) + 2\mathcal{O}_E$は既約多項式$\overline{\Phi}_5(T)$の根ゆえ$u \ne 1$かつ$u^5 = 1$を満たし、$\overline{\tau}_E(u) = u^{-1} = u^4$となる。もし$u^2 = u^4$なら$1 = u^2$から$u = u(u^2)^2 = u^5 = 1$となり矛盾するため$u^2 \ne u^4$であり、$\overline{\tau}_E$は素数$2$乗ではなく$\mathrm{N}\mathfrak{p} = 4$乗フロベニウスである。

::: tip ここを覚えておこう（後の章への伏線）：不活性素数とCM体がつなぐ次の一手
本章の結果は、続く第VI部末尾〜第VIII部で次の役割を担います（証明は各章で行います）。

1. **デデキントゼータ関数とCM体上の格子（<!--ch:dedekind-hecke..algebraic-automorphic-forms-->[第44章](./ch44-dedekind-zeta-and-hecke-l-functions.md)〜[第49章](./ch49-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->）**
   次章<!--ch:dedekind-hecke-->[第44章](./ch44-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->では定理 43.2 の分解法則から$\zeta_{\mathbb{Q}(\sqrt{D})}(s) = \zeta(s)L(s, \chi_\Delta)$を導き、ヘッケ$L$関数を定義します。さらに第VII部では、格子テータ級数とモジュラー形式（<!--ch:lattice-poisson-theta..lattice-theta-poincare-->[第45章](./ch45-lattice-poisson-and-theta-series.md)〜[第47章](./ch47-lattice-theta-and-poincare-series.md)<!--/ch-->）に続いて、CM体$E/F$と内在的複素共役$\tau_E$を舞台に正定値エルミート格子（<!--ch:hermitian-lattices-->[第48章](./ch48-hermitian-lattices-and-definite-unitary.md)<!--/ch-->）と総定値ユニタリ群上の代数的保型形式（<!--ch:algebraic-automorphic-forms-->[第49章](./ch49-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->）を構築します。
2. **不活性素数・補助法と連鎖テータリフト（<!--ch:cm-theta-behrend..main-inequality-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)〜[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->）**
   虚$2$次体$K = \mathbb{Q}(\sqrt{-d})$（$d \equiv 7 \pmod 8$）の不活性素数$p$では基礎素イデアル$p\mathbb{Z}$のノルム$p$と上の素イデアル$p\mathcal{O}_K$のノルム$p^2$が異なり、共役が剰余体上で$p$乗写像として働きます（一般のCM拡大$E/F$では定理 43.4 の$\mathrm{N}\mathfrak{p}$乗）。<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->ではこうした非分解素数（とくに不活性素数）のもとで、周期正規化したCMテータ関数の特定の原点微分が高い素数べき可除性を帯びる仕組みを扱います。また<!--ch:behrend-iwasawa-tower-->[第51章](./ch51-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->では系 43.1 で示した$p \mid q_0$の分解条件がレベル条件の非干渉を支え、連鎖テータリフトを経て<!--ch:main-inequality-->[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->の主要不等式と片側上界へ合流します。
:::

---

<a id="sec-43-6"></a>
## §43.6 演習問題

---

<a id="col-43-01"></a>
::: info 章末余白コラム：格子の虚数乗法と1955年の東京
#### 1. 虚$2$次体の格子が持つ「余分な掛け算」

複素平面$\mathbb{C}$の中に正方形の格子$\Lambda = \mathbb{Z}[i] = \mathbb{Z} \cdot 1 \oplus \mathbb{Z} \cdot i$を思い浮かべよう。任意の格子に対して整数$n \in \mathbb{Z}$を掛ければ$n\Lambda \subseteq \Lambda$となるが、$\mathbb{Z}[i]$では虚数単位$i$を掛けて$90^\circ$回転させても$i\Lambda = \Lambda$、さらには$(2 + i)\Lambda \subseteq \Lambda$のように、**実数ではない複素数の掛け算でも格子が自分自身の中に写る**。同様に$\mathbb{Z}\bigl[\frac{1 + \sqrt{-3}}{2}\bigr]$は正三角形の格子であり、$60^\circ$回転の掛け算で自分自身を保つ。

楕円曲線や楕円関数の周期格子としてこのような対称性を持つ現象は古くから**虚数乗法**（complex multiplication, CM）と呼ばれ、$\mathbb{Z}[i]$のように通常の整数環$\mathbb{Z}$より広い自己準同型環を持つ対象が数論の深い不変量を担うことが知られていた。

#### 2. 1955年の東京——ヴェイユ、志村五郎、谷山豊

1955年、<!--ch:congruence-zeta-->[第31章](./ch31-congruence-zeta-and-weil-rh.md)<!--/ch-->・<!--ch:stepanov-->[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->で出会ったヴェイユが東京を訪れ、$1$次元の楕円曲線からより高次元の**アーベル多様体**（複素数上なら射影空間に埋め込める複素トーラス）への虚数乗法の一般化について話したとき、**志村五郎**（Goro Shimura）と**谷山豊**（Yutaka Taniyama）もすでにこの問題で大きな進展を遂げていたことを知った（[`[CMHist]`](../references/bibliography.md#bib-cmhist), p. 1）。

志村と谷山はこの高次元の虚数乗法の研究を日本語の著書にまとめ、総実体$F$上の総虚$2$次拡大体$E$（本編で定義したCM体）を基礎に、一定の条件を満たすCM型アーベル多様体のゼータ関数が**ヘッケ$L$級数**によって記述される理論へと発展させた。本書ではこのアーベル多様体の高次元理論そのものを証明するわけではないが、ここで予告した**ヘッケ$L$関数**がなぜ解析的整数論と数論幾何の架け橋になるのかは、次章<!--ch:dedekind-hecke-->[第44章](./ch44-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->で正面から学ぶ。また本編<!--ref:cm-fields-inert-primes#sec-43-3|§{n}.3-->[§43.3](#sec-43-3)<!--/ref-->（<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](#prop-43-1)<!--/ref-->）で証明したCM体の内在的複素共役$\tau_E$と最大総実部分体$E^+$の剛性は、後の<!--ch:hermitian-lattices-->[第48章](./ch48-hermitian-lattices-and-definite-unitary.md)<!--/ch-->でCM体上の正定値エルミート格子を定義する直接の足場となる。
:::
