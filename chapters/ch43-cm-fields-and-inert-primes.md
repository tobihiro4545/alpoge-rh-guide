# 第<!--chnum:cm-fields-inert-primes-->43<!--/chnum-->章 素数の分解法則とCM体——「不活性素数」の誕生

前章<!--ch:number-fields-->[第42章](./ch42-number-fields-and-inert-primes.md)<!--/ch-->では、代数体$K$の整数環$\mathcal{O}_K$がデデキント環をなし、任意の非零真イデアルが素イデアルの積へ順序を除き一意に分解されること（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->）を確立した。とくに無平方整数$D \in \mathbb{Z} \setminus \{0, 1\}$に対する$2$次体$\mathbb{Q}(\sqrt{D})$の整数環$\mathcal{O}_K = \mathbb{Z}[\omega]$と基本判別式$\Delta$（<!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->）を決定し、元の素因数分解が破綻する環でもイデアルの世界では分解の一意性が保たれることを見た。

では、代数体$K$を$1$つ固定して有理素数$p = 2, 3, 5, 7, \dots$を次々に動かしたとき、整数環$\mathcal{O}_K$の中で生成される単項イデアル$p\mathcal{O}_K$はどのような法則に従って分解するだろうか。ある素数$p$は相異なる素イデアルの積へ分裂し、ある素数$p$は素イデアルのまま残り、限られた素数$p$だけが素イデアルの$2$乗以上のべきを含む。第VII部（<!--ch:cm-theta-behrend..main-inequality-->[第49章](../outline.md#ch-cm-theta-behrend)〜[第56章](../outline.md#ch-main-inequality)<!--/ch-->）においてテータ関数の原点高階微分に高い素数べき可除性をもたらす**不活性素数**は、まさにこの$3$通りの運命の中から生まれる。

本章ではまず<!--ref:cm-fields-inert-primes#sec-43-1|§{n}.1-->[§43.1](#sec-43-1)<!--/ref-->で、ガウス整数環$\mathbb{Z}[i]$の手計算から出発し、**分岐指数**$e$・**剰余次数**$f$・基本等式$\sum e_i f_i = [K : \mathbb{Q}]$と単生成整数環$\mathcal{O}_K = \mathbb{Z}[\theta]$の分解定理を完全に証明する。続いて<!--ref:cm-fields-inert-primes#sec-43-2|§{n}.2-->[§43.2](#sec-43-2)<!--/ref-->では、無平方整数$D$と基本判別式$\Delta$を区別したうえで、$p = 2$を含むすべての素数$p$での$2$次体の分解法則を記号$\chi_\Delta(p)$で証明する。さらに<!--ref:cm-fields-inert-primes#sec-43-3|§{n}.3-->[§43.3](#sec-43-3)<!--/ref-->で円分体を典型例とする**CM体**（総実体上の総虚$2$次拡大）と内在的複素共役を導入し、<!--ref:cm-fields-inert-primes#sec-43-4|§{n}.4-->[§43.4](#sec-43-4)<!--/ref-->でCM拡大の相対不活性素イデアル上の剰余体において複素共役が$\mathrm{N}\mathfrak{p}$乗フロベニウス写像として作用することを証明したのち、補助法$18480 \mid q_0$の合同条件と固定例$d = 9239$を確認して次章（<!--ch:dedekind-hecke-->[第44章](../outline.md#ch-dedekind-hecke)<!--/ch-->）以降へ繋ぐ。

---

<a id="sec-43-1"></a>
## §43.1 分岐指数・剰余次数と単生成整数環の分解定理

::: prereq
### 剰余環・準同型定理と極大イデアルの体性 | <!--ref:polynomial-rings#prop-26-1|第{n}章 §{n}.2 命題 {n}.1-->[第26章 §26.2 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref-->・<!--ref:polynomial-rings#lem-26-1|補題 {n}.1-->[補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref-->
環準同型に対する第一同型定理$R/\ker\varphi \cong \operatorname{Im}\varphi$、および剰余環$R/I$が体であることと$I$が極大イデアルであることの同値性。

### 多項式環の一意分解と剰余環の基底表示 | <!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:polynomial-rings#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref-->
体上の$1$変数多項式環$\mathbb{F}[T]$におけるベズーの等式・一意分解、および$\mathbb{F}_p[T]/(P(T))$の要素数公式$p^{\deg P}$。

### 有限体の素数べき位数 | <!--ref:finite-fields#prop-27-1|第{n}章 §{n}.1 命題 {n}.1-->[第27章 §27.1 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref-->
有限体$F$の標数が素数$p$であり、部分体$\mathbb{F}_p$上の線形空間として位数$p^r$を持つこと。

### 整基底・絶対ノルムと素イデアル一意分解 | <!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->・<!--ref:number-fields#thm-42-2|定理 {n}.2-->[定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->
代数体$K$の整数環$\mathcal{O}_K$が自由$\mathbb{Z}$-基底を持つこと、非零真イデアルの素イデアル分解の一意性、および絶対ノルム$\mathrm{N}(\mathfrak{a}) = \#(\mathcal{O}_K/\mathfrak{a})$の乗法性と中国剰余定理。
:::

### ガウス整数環 $\mathbb{Z}[i]$ における $p = 2, 3, 5$ の実験

体を固定して素数を動かすとき何が起きるかを掴むため、$K = \mathbb{Q}(i)$（$D = -1,\ \Delta = -4$）の整数環$\mathcal{O}_K = \mathbb{Z}[i] = \{a + bi : a, b \in \mathbb{Z}\}$（<!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->）で$p = 5, 3, 2$を手計算しよう。<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->により$\mathbb{Z}[i]$の単元群は$\mathbb{Z}[i]^\times = \{\pm 1, \pm i\}$である。

**1. 素数 $p = 5$ の場合（分解）.**
整数環$\mathbb{Z}[i]$では$5 = 2^2 + 1^2 = (2 + i)(2 - i)$が成り立つ。単項イデアル$\mathfrak{p}_1 := (2 + i)\mathbb{Z}[i]$と$\mathfrak{p}_2 := (2 - i)\mathbb{Z}[i]$は、<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (3)より絶対ノルム$\mathrm{N}(\mathfrak{p}_1) = \mathrm{N}(\mathfrak{p}_2) = \lvert 2^2 + 1^2\rvert = 5$を持つ。要素数$5$の剰余環$\mathbb{Z}[i]/\mathfrak{p}_j$は素数位数ゆえ体$\mathbb{F}_5$に同型であり、$\mathfrak{p}_1, \mathfrak{p}_2$はともに極大イデアル（したがって素イデアル）である。

さらに$2 + i$と$2 - i$の比は$\frac{2 + i}{2 - i} = \frac{3 + 4i}{5} \notin \mathbb{Z}[i]$であるため両者は同伴でなく、和イデアル$\mathfrak{p}_1 + \mathfrak{p}_2$には$(2 + i) + (2 - i) = 4$と$5$が含まれるから$1 = 5 - 4 \in \mathfrak{p}_1 + \mathfrak{p}_2$となり$\mathfrak{p}_1 + \mathfrak{p}_2 = \mathbb{Z}[i]$である。よって中国剰余定理から

$$
\mathbb{Z}[i]/5\mathbb{Z}[i]
\cong \mathbb{Z}[i]/\mathfrak{p}_1 \times \mathbb{Z}[i]/\mathfrak{p}_2
\cong \mathbb{F}_5 \times \mathbb{F}_5
$$

が得られ、イデアルとして$5\mathbb{Z}[i] = \mathfrak{p}_1 \mathfrak{p}_2$と相異なる$2$つの素イデアルへ分解する。

この分解は多項式$T^2 + 1$の法$5$での因数分解と正確に対応する。実際$\mathbb{F}_5[T]$において$T^2 + 1 = (T - 2)(T - 3)$と分解し、$2$つの根は$t_+ = 2$および$t_- = 3 \equiv -2 \pmod 5$である。

$$
\begin{aligned}
5\mathbb{Z}[i] + (i - 2)\mathbb{Z}[i] &= (2 - i)\mathbb{Z}[i] = \mathfrak{p}_2, \\
5\mathbb{Z}[i] + (i - 3)\mathbb{Z}[i] &= 5\mathbb{Z}[i] + (i + 2)\mathbb{Z}[i] = (2 + i)\mathbb{Z}[i] = \mathfrak{p}_1.
\end{aligned}
$$

ここで根$t_+ = 2$が共役な素イデアルのどちらに対応するかに注意したい<!--mn:mn-43-1-->。実際、$(2 - i)$を法とすれば$2 - i \equiv 0$すなわち$i \equiv 2$が成り立つから$i - 2 \in (2 - i)$となり、逆に$(2 + i)$を法とすれば$i \equiv -2 \equiv 3 \pmod 5$となる。

::: margin mn-43-1 | 符号の向きを検算する | どちらに対応するかに注意したい
$p = (x_0 + iy_0)(x_0 - iy_0)$のとき、$(x_0 - iy_0)$を法とすると$i \equiv x_0 y_0^{-1} \pmod p$となり、$(x_0 + iy_0)$を法とすると$i \equiv -x_0 y_0^{-1} \pmod p$となります。$i - t$の符号を取り違えると、$2$つの共役素イデアルが逆転してしまいます。
:::

**2. 素数 $p = 3$ の場合（不活性）.**
多項式$T^2 + 1 \in \mathbb{F}_3[T]$は$0^2 + 1 = 1,\ 1^2 + 1 = 2,\ 2^2 + 1 = 2$といずれも$0$にならないため、<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)より$\mathbb{F}_3$上既約である。後述の<!--ref:cm-fields-inert-primes#thm-43-1|定理 {n}.1-->[定理 43.1](#thm-43-1)<!--/ref--> (2)で証明する同型により$\mathbb{Z}[i]/3\mathbb{Z}[i] \cong \mathbb{F}_3[T]/(T^2 + 1) \cong \mathbb{F}_9$は位数$9 = 3^2$の体となるため、$3\mathbb{Z}[i]$自身が極大イデアル（したがって素イデアル）であり、$\mathrm{N}(3\mathbb{Z}[i]) = 3^2 = 9$となる。

この状況を複素平面上の格子$\mathbb{Z}[i]$で見ると、方程式$x^2 + y^2 = 3$は$x^2 \le 3$より$\lvert x\rvert \le 1,\ \lvert y\rvert \le 1$の有限個の格子点を調べれば整数解を持たないと分かる。しかしここで一つ重要な注意がある<!--mn:mn-43-2-->。半径$\sqrt{p}$の円上に整数格子点がないことだけから「$p$は不活性である」と判定できるのは、$\mathbb{Z}[i]$のすべてのイデアルが単項イデアルである場合に限られる。実際、<!--ex:number-fields#exr-42-3|第{n}章 問題 {n}.3-->[第42章 問題 42.3](../exercises/ex42.md#exr-42-3)<!--/ex-->で調べた$\mathbb{Z}[\sqrt{-5}]$では$x^2 + 5y^2 = 3$に整数解がないにもかかわらず$3\mathbb{Z}[\sqrt{-5}]$は不活性にならず、非単項の$2$つの素イデアルへ分解する。

::: margin mn-43-2 | 一般の虚2次体との違い | イデアルが単項イデアルである場合に限られる
$\mathbb{Z}[i]$では任意の素イデアルが単項$(x + iy)$なので「ノルム$p$の素イデアルが存在する $\iff x^2 + y^2 = p$に整数解がある」が成り立ちます。一般の整数環$\mathcal{O}_K$では非単項イデアルが現れ得るため、素数の分解判定は必ず多項式の法$p$分解や判別式に基づいて行う必要があります。
:::

**3. 素数 $p = 2$ の場合（分岐）.**
整数環$\mathbb{Z}[i]$では$2 = 1^2 + 1^2 = (1 + i)(1 - i)$と因数分解される。ところが$p = 5$のときとは異なり、共役元$1 - i$は単元$-i \in \mathbb{Z}[i]^\times$を用いて$1 - i = -i(1 + i)$と書けるため、$1 + i$と$1 - i$は**同伴**（<!--ref:number-fields#def-42-4|第{n}章 定義 {n}.4-->[第42章 定義 42.4](./ch42-number-fields-and-inert-primes.md#def-42-4)<!--/ref-->）であり、同じ単項素イデアル$\mathfrak{p}_2 := (1 + i)\mathbb{Z}[i]$（$\mathrm{N}(\mathfrak{p}_2) = 2$）を生成する。

したがって**元としての分解**は単元因子$-i$を伴う$2 = -i(1 + i)^2$である一方、**イデアルとしての分解**は単元$-i$がイデアルに吸収されて

$$
2\mathbb{Z}[i] = (1 + i)^2\mathbb{Z}[i] = \mathfrak{p}_2^2
$$

となる。対応する多項式$T^2 + 1 \in \mathbb{F}_2[T]$も標数$2$で$T^2 + 1 = (T + 1)^2$と重根$t = 1$を持ち、剰余環$\mathbb{Z}[i]/2\mathbb{Z}[i] \cong \mathbb{F}_2[T]/((T + 1)^2) \cong \mathbb{F}_2[\varepsilon]/(\varepsilon^2)$（$\varepsilon = (1 + i) + 2\mathbb{Z}[i] \ne 0,\ \varepsilon^2 = 0$）は零因子$\varepsilon$を含むため体にならない。

<a id="fig-43-01"></a>
::: figure fig-43-01 対話型図解 43.1：ガウス整数で素数はどう分かれるか（未実装）
素数$p \in \{2, 3, 5, \dots, 41\}$を切り替えて、ガウス整数環$\mathbb{Z}[i]$上のノルム円$x^2 + y^2 = p$における単元倍・複素共役の配置（左）と、$\mathbb{F}_p$上の多項式$t \mapsto t^2 + 1 \bmod p$の根・剰余環の分解（右）が対応する様子を直観的に観察しよう。この幾何判定は$\mathbb{Z}[i]$限定の性質に依拠する。
:::

---

### 分岐指数・剰余次数と基本等式

ガウス整数環の$p = 5, 3, 2$で観察した現象を、一般の代数体$K/\mathbb{Q}$に対して厳密に定式化しよう。

<a id="def-43-1"></a>
> **定義 43.1（素数上の素イデアル・分岐指数・剰余次数・分解・不活性・分岐）**
> $n := [K : \mathbb{Q}]$次の代数体$K$とその整数環$\mathcal{O}_K$、および有理素数$p \in \mathcal{P}$を考える。
>
> 1. **非零素イデアルの下への交わりと「上にある」関係**
>    $\mathcal{O}_K$の任意の非零素イデアル$\mathfrak{p}$に対して、剰余環$\mathcal{O}_K/\mathfrak{p}$は有限整域（<!--ref:number-fields#def-42-5|第{n}章 定義 {n}.5-->[第42章 定義 42.5](./ch42-number-fields-and-inert-primes.md#def-42-5)<!--/ref-->）ゆえ有限体であり、その標数（<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref--> (2)）は唯一の素数$p$に定まる。すなわち$\mathfrak{p} \cap \mathbb{Z} = p\mathbb{Z}$が成り立ち、このとき「$\mathfrak{p}$は$p$の**上にある**（lie above $p$）」または「$p$は$\mathfrak{p}$の下にある」という。これは$p\mathcal{O}_K \subseteq \mathfrak{p}$（つまり素イデアル分解で$\mathfrak{p} \mid p\mathcal{O}_K$）と同値である。
> 2. **分岐指数と剰余次数**
>    非零真イデアル$p\mathcal{O}_K$の素イデアル分解（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (1)）を
>
>    $$
>    p\mathcal{O}_K = \mathfrak{p}_1^{e_1} \mathfrak{p}_2^{e_2} \cdots \mathfrak{p}_g^{e_g} \qquad (g \ge 1,\ e_i \in \mathbb{N})
>    $$
>
>    と表す（$\mathfrak{p}_1, \dots, \mathfrak{p}_g$は相異なる素イデアル）。各$i \in \{1, \dots, g\}$に対して：
>    - 指数$e(\mathfrak{p}_i / p) := e_i \in \mathbb{N}$を$\mathfrak{p}_i$の$p$上の**分岐指数**（ramification index）という。
>    - 剰余体$\mathcal{O}_K / \mathfrak{p}_i$が素体$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$上の拡大体として持つ次数
>
>      $$
>      f(\mathfrak{p}_i / p) := f_i := [\mathcal{O}_K / \mathfrak{p}_i : \mathbb{F}_p] \in \mathbb{N}
>      $$
>
>      （すなわち$\mathrm{N}(\mathfrak{p}_i) = \#(\mathcal{O}_K / \mathfrak{p}_i) = p^{f_i}$）を$\mathfrak{p}_i$の$p$上の**剰余次数**（residue class degree / inertia degree）という。
> 3. **分岐・不分岐・完全分解・不活性**
>    素数$p$（およびイデアル$p\mathcal{O}_K$）の$K/\mathbb{Q}$における振る舞いを次のように分類する。
>    - **分岐**（ramified）：ある$i$で$e_i \ge 2$となるとき、$p$は$K$で分岐するという（$\mathfrak{p}_i$が分岐するともいう）。とくにすべての$e_i = 1$のとき**不分岐**（unramified）という。
>    - **完全分解**（split completely）：$g = n$かつすべての$i$で$e_i = f_i = 1$となるときをいう。$2$次体（$n = 2$）では単に**分解する**（split）という。
>    - **不活性**（inert）：$g = 1$、$e_1 = 1$、かつ$f_1 = n$となるとき、すなわち**$p$が分岐せず$p\mathcal{O}_K$が素イデアルのまま残る**ときをいう。

定義 43.1 について、$2$つの混同しやすい点をあらかじめ明確にしておこう。第1に、$p\mathcal{O}_K$が単位イデアル$\mathcal{O}_K$にならない理由である。もし$p\mathcal{O}_K = \mathcal{O}_K$なら$p \in \mathcal{O}_K^\times$となり、<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->より$\mathrm{N}_{K/\mathbb{Q}}(p) = p^n = \pm 1$となって$p \ge 2,\ n \ge 1$に矛盾する。よって$p\mathcal{O}_K$は常に非零真イデアルである。

第2に、相異なる素イデアルの個数だけを見て不活性・分岐・分解を区別してはならない<!--mn:mn-43-3-->。実際、$2$次体（$n = 2$）においてガウス整数環の$p = 3$（不活性：$(e, f, g) = (1, 2, 1)$）と$p = 2$（分岐：$(e, f, g) = (2, 1, 1)$）はどちらも$g = 1$個の素イデアルしか持たない。前者は$p\mathcal{O}_K = \mathfrak{p}_1$と$1$乗のまま残り剰余体が$2$次拡大$\mathbb{F}_9$になるのに対し、後者は$\mathfrak{p}_1^2$と$2$乗が現れ剰余体は素体$\mathbb{F}_2$のままという決定的な違いがある。

::: margin mn-43-3 | 指数と次数の区別 | 相異なる素イデアルの個数だけを見て
不活性とは「$g = 1$であること」ではなく、「$e_1 = 1$かつ$f_1 = n$」、すなわち分岐せずに素イデアルのまま残ることです。また分岐指数$e_i$はイデアル分解における冪乗の指数、剰余次数$f_i$は剰余体の拡大次数であり、一方が重複度、他方が体の大きさを測ります。
:::

### 次数公式と単生成整数環の分解定理

有理素数$p$の分解データ$(e_i, f_i, g)$の間には、拡大次数$n = [K : \mathbb{Q}]$に縛られる美しい保存則が成り立つ。さらに整数環が単元生成$\mathcal{O}_K = \mathbb{Z}[\theta]$で書ける場合には、$\theta$の最小多項式$f(T) \in \mathbb{Z}[T]$を法$p$に還元して因数分解するだけで、$p\mathcal{O}_K$の素イデアル分解が完全に決定される。

<a id="thm-43-1"></a>
> **定理 43.1（無条件：基本等式 $\sum e_i f_i = [K : \mathbb{Q}]$ と単生成整数環のデデキント＝クンマー分解定理）**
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
> 2. **単生成整数環の分解定理（$\mathcal{O}_K = \mathbb{Z}[\theta]$ の仮定のもとで）**
>    ある元$\theta \in \mathcal{O}_K$が存在して$\mathcal{O}_K = \mathbb{Z}[\theta]$（**単生成整数環**、monogenic ring of integers）と書けると仮定し、$\theta$の$\mathbb{Q}$上のモニック最小多項式を$f(T) \in \mathbb{Z}[T]$（$\deg f = n$）とおく。$f(T)$を法$p$で還元した多項式$\overline{f}(T) \in \mathbb{F}_p[T]$の相異なるモニック既約因子分解（<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (2)）を
>
>    $$
>    \overline{f}(T) = \overline{P}_1(T)^{\varepsilon_1} \overline{P}_2(T)^{\varepsilon_2} \cdots \overline{P}_r(T)^{\varepsilon_r} \qquad (\varepsilon_i \in \mathbb{N})
>    $$
>
>    とし、$d_i := \deg \overline{P}_i$とおく。各$i \in \{1, \dots, r\}$について$\overline{P}_i(T)$をモニック多項式$P_i(T) \in \mathbb{Z}[T]$に持ち上げてイデアル
>
>    $$
>    \mathfrak{p}_i := p\mathcal{O}_K + P_i(\theta)\mathcal{O}_K
>    $$
>
>    を定めると、次がすべて成り立つ。
>    - (a) 環同型$\mathcal{O}_K/p\mathcal{O}_K \cong \mathbb{F}_p[T]/(\overline{f}(T))$が成り立つ。
>    - (b) 各$\mathfrak{p}_i$は持ち上げ$P_i$の選び方に依らない$\mathcal{O}_K$の非零素イデアルであり、$\mathfrak{p}_1, \dots, \mathfrak{p}_r$は互いに相異なる。また$\mathcal{O}_K/\mathfrak{p}_i \cong \mathbb{F}_p[T]/(\overline{P}_i(T)) \cong \mathbb{F}_{p^{d_i}}$であるから、剰余次数は$f_i = d_i$、絶対ノルムは$\mathrm{N}(\mathfrak{p}_i) = p^{d_i}$となる。
>    - (c) $\mathcal{O}_K$においてイデアルの等式
>
>      $$
>      p\mathcal{O}_K = \mathfrak{p}_1^{\varepsilon_1} \mathfrak{p}_2^{\varepsilon_2} \cdots \mathfrak{p}_r^{\varepsilon_r}
>      $$
>
>      が成り立ち、したがって$g = r$および各分岐指数は$e_i = \varepsilon_i$である。

**証明.** **(1)** <!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->より$\mathcal{O}_K$は自由$\mathbb{Z}$-基底$\omega_1, \dots, \omega_n$を持つため、加法群として$\mathcal{O}_K \cong \mathbb{Z}^n$であり、$p\mathcal{O}_K \cong (p\mathbb{Z})^n$に対応する。よって剰余環の元の個数（絶対ノルム）は$\mathrm{N}(p\mathcal{O}_K) = \#(\mathcal{O}_K/p\mathcal{O}_K) = \#(\mathbb{Z}/p\mathbb{Z})^n = p^n$である。

一方、<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (2)の絶対ノルムの乗法性と$\mathrm{N}(\mathfrak{p}_i) = p^{f_i}$を適用すると、

$$
\begin{aligned}
p^n &= \mathrm{N}(p\mathcal{O}_K) \\
&= \prod_{i=1}^g \mathrm{N}(\mathfrak{p}_i)^{e_i} \\
&= \prod_{i=1}^g \bigl(p^{f_i}\bigr)^{e_i} \\
&= p^{\sum_{i=1}^g e_i f_i}
\end{aligned}
$$

が得られる。$p \ge 2$のべき指数を比較すれば$\sum_{i=1}^g e_i f_i = n = [K : \mathbb{Q}]$が確定する。

**(2)** まず$\theta \in \mathcal{O}_K$の$\mathbb{Q}$上最小多項式$f(T)$が整数係数$\mathbb{Z}[T]$に入る理由を確認する。$\theta$は代数的整数ゆえあるモニック整数係数多項式$h(T) \in \mathbb{Z}[T]$の根であり、ガウスの補題（または<!--ref:number-fields#lem-42-1|第{n}章 補題 {n}.1-->[第42章 補題 42.1](./ch42-number-fields-and-inert-primes.md#lem-42-1)<!--/ref-->による最小多項式の整性）から$f(T) \in \mathbb{Z}[T]$（$\deg f = [K:\mathbb{Q}] = n$、なぜなら$\mathcal{O}_K = \mathbb{Z}[\theta]$と$1, \theta, \dots, \theta^{\deg f - 1}$の$K$の$\mathbb{Q}$-基底性より$\deg f = n$）である。

**ステップ1（(a) 剰余環の同型）.**
代入写像に法$p$射影を合成した環準同型$\phi\colon \mathbb{Z}[T] \to \mathcal{O}_K/p\mathcal{O}_K$を$\phi(g(T)) := g(\theta) + p\mathcal{O}_K$で定める。仮定$\mathcal{O}_K = \mathbb{Z}[\theta]$より$\phi$は全射である。また整数係数の代入写像$\mathrm{ev}_\theta\colon \mathbb{Z}[T] \to \mathcal{O}_K$（$g(T) \mapsto g(\theta)$）の核を考えると、任意の$u(T) \in \mathbb{Z}[T]$はモニック多項式$f(T) \in \mathbb{Z}[T]$で割り算して$u(T) = q(T)f(T) + r(T)$（$q, r \in \mathbb{Z}[T],\ \deg r < n$）と書け、$u(\theta) = 0$なら$r(\theta) = 0$ゆえ最小多項式$f$の最小性から$r = 0$となる。したがって$\ker(\mathrm{ev}_\theta) = f(T)\mathbb{Z}[T]$である。

これより$g(T) \in \ker\phi$であることは、ある$h(T) \in \mathbb{Z}[T]$が存在して$g(\theta) = p h(\theta)$となること、すなわち$g(T) - p h(T) \in \ker(\mathrm{ev}_\theta) = f(T)\mathbb{Z}[T]$と同値である。よって$\ker\phi = p\mathbb{Z}[T] + f(T)\mathbb{Z}[T]$が確定する。一方、係数還元$\mathbb{Z}[T] \twoheadrightarrow \mathbb{F}_p[T] \twoheadrightarrow \mathbb{F}_p[T]/(\overline{f}(T))$も全射環準同型であり、その核は同じく$p\mathbb{Z}[T] + f(T)\mathbb{Z}[T]$に一致する。したがって<!--ref:polynomial-rings#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref--> (1)（準同型定理）から両方の商環が自然に同型となり、$\mathcal{O}_K/p\mathcal{O}_K \cong \mathbb{F}_p[T]/(\overline{f}(T))$を得る。

**ステップ2（(b) $\mathfrak{p}_i$ の素イデアル性と相異性）.**
同じ$\overline{P}_i(T)$の異なる持ち上げ$P_i'(T) \in \mathbb{Z}[T]$をとれば$P_i'(T) - P_i(T) \in p\mathbb{Z}[T]$ゆえ$P_i'(\theta) - P_i(\theta) \in p\mathcal{O}_K$となり、$\mathfrak{p}_i = p\mathcal{O}_K + P_i(\theta)\mathcal{O}_K$は持ち上げに依らない。次に環準同型$\psi_i\colon \mathbb{Z}[T] \to \mathcal{O}_K/\mathfrak{p}_i$を$\psi_i(g(T)) := g(\theta) + \mathfrak{p}_i$と定めると、$\mathcal{O}_K = \mathbb{Z}[\theta]$ゆえ全射である。

$g(T) \in \ker\psi_i$であることは、$g(\theta) = p a(\theta) + P_i(\theta) b(\theta)$（$a, b \in \mathbb{Z}[T]$）、すなわち$g(T) - p a(T) - P_i(T) b(T) \in f(T)\mathbb{Z}[T]$と同値である。ここで$\overline{P}_i(T) \mid \overline{f}(T)$より$f(T) \in p\mathbb{Z}[T] + P_i(T)\mathbb{Z}[T]$が成り立つから、$\ker\psi_i = p\mathbb{Z}[T] + P_i(T)\mathbb{Z}[T]$となる。したがって準同型定理から$\mathcal{O}_K/\mathfrak{p}_i \cong \mathbb{F}_p[T]/(\overline{P}_i(T))$が得られる。$\overline{P}_i(T)$は$\mathbb{F}_p[T]$で既約なので<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)よりこの剰余環は位数$p^{d_i}$の有限体$\mathbb{F}_{p^{d_i}}$であり、<!--ref:polynomial-rings#lem-26-1|第{n}章 補題 {n}.1-->[第26章 補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref--> (2)より$\mathfrak{p}_i$は極大イデアル（よって素イデアル）、$f_i = d_i$かつ$\mathrm{N}(\mathfrak{p}_i) = p^{d_i}$となる。

相異性を確かめよう。$i \ne j$のとき$\overline{P}_i(T)$と$\overline{P}_j(T)$は相異なるモニック既約多項式なので$\gcd(\overline{P}_i, \overline{P}_j) = 1$である。<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (3)（ベズーの等式）より$\overline{A}\overline{P}_i + \overline{B}\overline{P}_j = 1$を満たす多項式が存在し、$A, B \in \mathbb{Z}[T]$へ持ち上げればある$C \in \mathbb{Z}[T]$で$A(T)P_i(T) + B(T)P_j(T) = 1 + p C(T)$が成り立つ。$T = \theta$を代入すると

$$
1 = A(\theta)P_i(\theta) + B(\theta)P_j(\theta) - p C(\theta) \in \mathfrak{p}_i + \mathfrak{p}_j
$$

を得るため$\mathfrak{p}_i + \mathfrak{p}_j = \mathcal{O}_K$、とくに$\mathfrak{p}_i \ne \mathfrak{p}_j$である。

**ステップ3（(c) イデアル分解の確立）.**
積イデアル$\mathfrak{b} := \prod_{i=1}^r \mathfrak{p}_i^{\varepsilon_i}$を調べよう。各$\mathfrak{p}_i = p\mathcal{O}_K + P_i(\theta)\mathcal{O}_K$を展開したとき、$\mathfrak{b}$の生成元のうち因子$p$を$1$つ以上含む項はすべて$p\mathcal{O}_K$に属する。残る唯一の積は$\prod_{i=1}^r P_i(\theta)^{\varepsilon_i}$であるが、$\overline{f}(T) = \prod_{i=1}^r \overline{P}_i(T)^{\varepsilon_i}$より$\prod_{i=1}^r P_i(T)^{\varepsilon_i} - f(T) \in p\mathbb{Z}[T]$であり、$T = \theta$を代入して$f(\theta) = 0$を用いれば$\prod_{i=1}^r P_i(\theta)^{\varepsilon_i} \in p\mathcal{O}_K$が従う。よって$\mathfrak{b} \subseteq p\mathcal{O}_K$である。

さらに<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (2)の絶対ノルムの乗法性と$\sum_{i=1}^r \varepsilon_i d_i = \deg \overline{f} = n$より、

$$
\begin{aligned}
\mathrm{N}(\mathfrak{b})
&= \prod_{i=1}^r \mathrm{N}(\mathfrak{p}_i)^{\varepsilon_i} \\
&= \prod_{i=1}^r p^{d_i \varepsilon_i} \\
&= p^{\sum_{i=1}^r \varepsilon_i d_i} \\
&= p^n = \mathrm{N}(p\mathcal{O}_K)
\end{aligned}
$$

が成り立つ<!--mn:mn-43-4-->。包含$\mathfrak{b} \subseteq p\mathcal{O}_K$が誘導する自然な全射写像$\mathcal{O}_K/\mathfrak{b} \twoheadrightarrow \mathcal{O}_K/p\mathcal{O}_K$は、要素数が等しい有限集合間の全射（ともに要素数$p^n$）であるから全単射であり、その核$p\mathcal{O}_K/\mathfrak{b}$は零、すなわち$\mathfrak{b} = p\mathcal{O}_K$となる。素イデアル分解の一意性（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (1)）から$g = r$かつ$e_i = \varepsilon_i$が確定する。$\blacksquare$

::: margin mn-43-4 | 有限商の要素数比較 | 要素数が等しい有限集合間の全射
包含$\mathfrak{b} \subseteq p\mathcal{O}_K$の逆向き$\supseteq$を多項式から直接示す代わりに、絶対ノルムがともに$p^n$で一致することを使うと、商集合のサイズ比較だけで$\mathfrak{b} = p\mathcal{O}_K$が一気に従います。
:::

定理 43.1 を一般の代数体へ適用する際の範囲と注意点を整理しておこう。まず(1)の$\sum_{i=1}^g e_i f_i = [K : \mathbb{Q}]$は整数環が単生成であるか否かに依らず常に成り立つ。また基礎体を$\mathbb{Q}$から一般の代数体$F$へ取り替え、有限拡大$E/F$の非零素イデアル$\mathfrak{p} \subset \mathcal{O}_F$の上に$\mathfrak{p}\mathcal{O}_E = \mathfrak{P}_1^{e_1} \cdots \mathfrak{P}_g^{e_g}$を分解したときにも相対次数等式$\sum_{i=1}^g e(\mathfrak{P}_i/\mathfrak{p})f(\mathfrak{P}_i/\mathfrak{p}) = [E : F]$が成り立つが、この一般の相対版は本書で詳細を証明せず[`[Milne20]`](../references/bibliography.md#bib-milne20) Theorem 3.34 の定理として条件付きで引用する（ただし本編で実際に使うのは、定理 43.1 (1)の$K/\mathbb{Q}$の場合と、<!--ref:cm-fields-inert-primes#sec-43-4|§{n}.4-->[§43.4](#sec-43-4)<!--/ref-->で扱う$2$次拡大$E/F$の場合に限られる）。

一方(2)では**$\mathcal{O}_K = \mathbb{Z}[\theta]$という単生成仮定**を置いた。一般には$3$次以上の代数体で$\mathcal{O}_K$がどんな$1$元でも単生成にならない例が存在し、より一般的にはある$\theta \in \mathcal{O}_K$に対して指数$[\mathcal{O}_K : \mathbb{Z}[\theta]]$を素数$p$が割り切らなければ同じ分解則が成り立つ（[`[Milne20]`](../references/bibliography.md#bib-milne20) Theorem 3.41）。逆に$p \mid [\mathcal{O}_K : \mathbb{Z}[\theta]]$のときは破綻する。たとえば<!--ex:number-fields#exr-42-4|第{n}章 問題 {n}.4-->[第42章 問題 42.4](../exercises/ex42.md#exr-42-4)<!--/ex-->の$K = \mathbb{Q}(\sqrt{-3})$で指数$2$の部分環$R = \mathbb{Z}[\sqrt{-3}]$を使うと$T^2 + 3 \equiv (T + 1)^2 \pmod 2$から$p = 2$が分岐するように見えるが、真の整数環$\mathcal{O}_K = \mathbb{Z}\bigl[\frac{1 + \sqrt{-3}}{2}\bigr]$では$T^2 - T + 1$が法$2$で既約となり$p = 2$は不活性になる（<!--ex:cm-fields-inert-primes#exr-43-2|問題 {n}.2-->[問題 43.2](../exercises/ex43.md#exr-43-2)<!--/ex--> (2)）。幸い、次節のすべての$2$次体（<!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->）および<!--ref:cm-fields-inert-primes#sec-43-3|§{n}.3-->[§43.3](#sec-43-3)<!--/ref-->の円分体（[`[Milne20]`](../references/bibliography.md#bib-milne20) Theorem 6.4）では単生成性が成り立つ。

---

<a id="sec-43-2"></a>
## §43.2 $2$次体の基本判別式と素数の分解法則

::: prereq
### $2$次・$3$次多項式の既約判定 | <!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->
体$\mathbb{F}$上の$2$次多項式が$\mathbb{F}$で既約であることと、$\mathbb{F}$内に根を持たないことの同値性。

### ルジャンドル記号と平方剰余の相互法則 | <!--ref:gauss-sums-functional-eq#def-40-2|第{n}章 定義 {n}.2-->[第40章 定義 40.2](./ch40-gauss-sums-and-functional-equation.md#def-40-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#thm-40-2|定理 {n}.2-->[定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->
奇素数$p$に対するルジャンドル記号$\left(\frac{a}{p}\right)$の定義・乗法性と、平方剰余の相互法則・第1および第2補充法則。

### $2$次体の整数環・基本判別式と単生成分解定理 | <!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-1|§{n}.1 定理 {n}.1-->[§43.1 定理 43.1](#thm-43-1)<!--/ref-->
無平方整数$D$と基本判別式$\Delta$による$\mathcal{O}_{\mathbb{Q}(\sqrt{D})} = \mathbb{Z}[\omega]$の単生成表示、および定理 43.1 (2)の法$p$分解定理。
:::

### 無平方整数 $D$ と基本判別式 $\Delta$ の記号 $\chi_\Delta$

前章（<!--ref:number-fields#def-42-3|第{n}章 定義 {n}.3-->[第42章 定義 42.3](./ch42-number-fields-and-inert-primes.md#def-42-3)<!--/ref-->・<!--ref:number-fields#thm-42-1|定理 {n}.1-->[定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->）に従い、$D \in \mathbb{Z} \setminus \{0, 1\}$を無平方整数（すなわち平方因子$m^2\ (m \ge 2)$で割り切れない整数）とし、$2$次体$K := \mathbb{Q}(\sqrt{D})$を考える。その整数環$\mathcal{O}_K = \mathbb{Z}[\omega]$の生成元$\omega$と**基本判別式**$\Delta = d_K$は、$D \bmod 4$によって次の$2$通りに定まる。

$$
\begin{aligned}
D \equiv 1 \pmod 4 &\implies \omega = \frac{1 + \sqrt{D}}{2},\quad \Delta = D, \\
D \equiv 2, 3 \pmod 4 &\implies \omega = \sqrt{D},\quad \Delta = 4D.
\end{aligned}
$$

ここで無平方整数$D$と基本判別式$\Delta$を別の記号として厳格に区別しておくことは極めて重要である。$D \equiv 2, 3 \pmod 4$では$\Delta = 4D \ne D$であり、たとえば$D = -1$（$D \equiv 3 \pmod 4$）のときは$2 \nmid D$であるにもかかわらず$2 \mid \Delta = -4$が成り立つ。素数$2$の分岐を決めるのは$D$の偶奇ではなく、まさに基本判別式$\Delta$なのである。

<a id="def-43-2"></a>
> **定義 43.2（基本判別式 $\Delta$ に対応する記号 $\chi_\Delta$）**
> 無平方整数$D \in \mathbb{Z} \setminus \{0, 1\}$に対する$2$次体$\mathbb{Q}(\sqrt{D})$の基本判別式を$\Delta$とする（$D \equiv 1 \pmod 4$なら$\Delta = D$、$D \equiv 2, 3 \pmod 4$なら$\Delta = 4D$）。各素数$p \in \mathcal{P}$に対して値$\chi_\Delta(p) \in \{-1, 0, 1\}$を次のように定める。
>
> 1. **奇素数 $p \ge 3$ の場合**
>    ルジャンドル記号（<!--ref:gauss-sums-functional-eq#def-40-2|第{n}章 定義 {n}.2-->[第40章 定義 40.2](./ch40-gauss-sums-and-functional-equation.md#def-40-2)<!--/ref-->）を用いて
>
>    $$
>    \chi_\Delta(p) := \left(\frac{\Delta}{p}\right) = \left(\frac{D}{p}\right)
>    $$
>
>    と定める（$\Delta = D$または$\Delta = 4D$であり、$p$が奇素数なので$\left(\frac{4}{p}\right) = \left(\frac{2}{p}\right)^2 = 1$より両者は一致する）。
> 2. **素数 $p = 2$ の場合**
>
>    $$
>    \chi_\Delta(2) :=
>    \begin{cases}
>    0 & \text{（$2 \mid \Delta$、すなわち $D \equiv 2, 3 \pmod 4$ のとき）}, \\
>    +1 & \text{（$\Delta \equiv 1 \pmod 8$、すなわち $D \equiv 1 \pmod 8$ のとき）}, \\
>    -1 & \text{（$\Delta \equiv 5 \pmod 8$、すなわち $D \equiv 5 \pmod 8$ のとき）}.
>    \end{cases}
>    $$
>
> さらに任意の正整数$n = \prod_{p \in \mathcal{P}} p^{\nu_p(n)} \in \mathbb{N}$に対して、完全乗法的に$\chi_\Delta(1) := 1$および$\chi_\Delta(n) := \prod_{p \in \mathcal{P}} \chi_\Delta(p)^{\nu_p(n)}$と拡張する。

$\chi_\Delta$がすべての$\Delta$について法$\lvert\Delta\rvert$の原始実ディリクレ指標を与えるという一般事実（クロネッカー指標の周期性）は、次章（<!--ch:dedekind-hecke-->[第44章](../outline.md#ch-dedekind-hecke)<!--/ch-->）で$\zeta_{\mathbb{Q}(\sqrt{D})}(s) = \zeta(s)L(s, \chi_\Delta)$を証明する際に示す<!--mn:mn-43-5-->。本章では上記の素数ごとの値$\chi_\Delta(p)$と乗法的拡張（および既に<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->で原始実ディリクレ指標として証明済みの素数$d \equiv 7 \pmod 8,\ \Delta = -d$の場合）のみを用いる。

::: margin mn-43-5 | 今ここで証明することの境界 | 原始実ディリクレ指標を与えるという一般事実
$p = 2$を含めて$\chi_\Delta(p)$を定義した時点では、$\chi_\Delta$が「法$\lvert\Delta\rvert$の周期を持つディリクレ指標か」はまだ主張していません。素数ごとの値$\chi_\Delta(p)$の定義だけで、次の定理 43.2の$2$次体の分解法則は完全に証明できます。
:::

### $2$次体 $\mathbb{Q}(\sqrt{D})$ における素数の分解法則

<!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->により$2$次体の整数環$\mathcal{O}_K = \mathbb{Z}[\omega]$は常に単生成であるため、<!--ref:cm-fields-inert-primes#thm-43-1|§{n}.1 定理 {n}.1-->[§43.1 定理 43.1](#thm-43-1)<!--/ref--> (2)を外部引用なしで適用でき、すべての素数$p$の分解法則を初等的に完全証明できる。

<a id="thm-43-2"></a>
> **定理 43.2（無条件：$2$次体 $\mathbb{Q}(\sqrt{D})$ における素数の分解・不活性・分岐法則）**
> $D \in \mathbb{Z} \setminus \{0, 1\}$を無平方整数、$K := \mathbb{Q}(\sqrt{D})$、$\Delta$をその基本判別式とし、$\sigma \in \operatorname{Aut}(K)$を$\sigma(a + b\sqrt{D}) := a - b\sqrt{D}$で定まる非自明自己同型とする。任意の素数$p \in \mathcal{P}$について、$p\mathcal{O}_K$の分解は$\chi_\Delta(p)$の値によって次のように完全に分類される。
>
> 1. **$\chi_\Delta(p) = +1$ のとき（分解）**
>    $p\mathcal{O}_K = \mathfrak{p}_1 \mathfrak{p}_2$（$\mathfrak{p}_1 \ne \mathfrak{p}_2$）と相異なる$2$つの素イデアルへ分解し、$\mathfrak{p}_2 = \sigma(\mathfrak{p}_1)$、$(e_1, f_1) = (e_2, f_2) = (1, 1)$（$g = 2$）、$\mathrm{N}(\mathfrak{p}_1) = \mathrm{N}(\mathfrak{p}_2) = p$、および$\mathcal{O}_K/p\mathcal{O}_K \cong \mathbb{F}_p \times \mathbb{F}_p$が成り立つ。
> 2. **$\chi_\Delta(p) = -1$ のとき（不活性）**
>    $p\mathcal{O}_K$自身が素イデアルのまま残り（不活性）、$(e_1, f_1) = (1, 2)$（$g = 1$）、$\mathrm{N}(p\mathcal{O}_K) = p^2$、および$\mathcal{O}_K/p\mathcal{O}_K \cong \mathbb{F}_{p^2}$が成り立つ。
> 3. **$\chi_\Delta(p) = 0$（すなわち $p \mid \Delta$）のとき（分岐）**
>    $p\mathcal{O}_K = \mathfrak{p}^2$と単一素イデアルの平方に分岐し、$\sigma(\mathfrak{p}) = \mathfrak{p}$、$(e_1, f_1) = (2, 1)$（$g = 1$）、$\mathrm{N}(\mathfrak{p}) = p$、および$\mathcal{O}_K/p\mathcal{O}_K \cong \mathbb{F}_p[\varepsilon]/(\varepsilon^2)$が成り立つ。

**証明.** <!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->により$\mathcal{O}_K = \mathbb{Z}[\omega]$であり、$\omega$の最小多項式$f(T) \in \mathbb{Z}[T]$は$D \equiv 2, 3 \pmod 4$で$f(T) = T^2 - D$、$D \equiv 1 \pmod 4$で$f(T) = T^2 - T + \frac{1 - D}{4}$である。以下、奇素数$p \ge 3$と素数$p = 2$に分けて$\overline{f}(T) \in \mathbb{F}_p[T]$の因数分解を調べ、<!--ref:cm-fields-inert-primes#thm-43-1|定理 {n}.1-->[定理 43.1](#thm-43-1)<!--/ref--> (2)を適用する。

**場合1：奇素数 $p \ge 3$ のとき.**
$D \equiv 2, 3 \pmod 4$では$\overline{f}(T) = T^2 - \overline{D}$である。一方$D \equiv 1 \pmod 4$では$p \ge 3$ゆえ$2$が$\mathbb{F}_p$で可逆（$4 = 2^2 \ne 0$）であり、平方完成によって$\mathbb{F}_p[T]$内で

$$
4\overline{f}(T) = (2T - 1)^2 - \overline{D}
$$

と変形できる。いずれの場合も、$1$次変数変換$U := T$（$D \equiv 2, 3 \pmod 4$）または$U := 2T - 1$（$D \equiv 1 \pmod 4$）を通じ、$\overline{f}(T) \in \mathbb{F}_p[T]$が根を持つこと（および重根の有無）は$U^2 - \overline{D} \in \mathbb{F}_p[U]$の根の個数と$1$対$1$に対応する。

- **$\chi_\Delta(p) = \left(\frac{D}{p}\right) = +1$のとき**：$t^2 \equiv D \pmod p$を満たす$t \in \mathbb{Z}$（$p \nmid t$）が存在する。$D \equiv 2, 3 \pmod 4$なら$\overline{f}(T) = (T - \overline{t})(T + \overline{t})$であり、$p \ge 3$と$p \nmid t$より$\overline{t} \ne -\overline{t}$である。したがって定理 43.1 (2)より$p\mathcal{O}_K = \mathfrak{p}_1 \mathfrak{p}_2$（$\mathfrak{p}_1 = p\mathcal{O}_K + (\sqrt{D} - t)\mathcal{O}_K$、$\mathfrak{p}_2 = p\mathcal{O}_K + (\sqrt{D} + t)\mathcal{O}_K$）と相異なる$2$素イデアルへ分解し、$\sigma(\sqrt{D} - t) = -(\sqrt{D} + t)$より$\sigma(\mathfrak{p}_1) = \mathfrak{p}_2$となる。

  $D \equiv 1 \pmod 4$では$t$を$t + p$に取り替えて奇数にできるため、$s := \frac{t + 1}{2} \in \mathbb{Z}$とおけば$2s - 1 = t$かつ$s^2 - s + \frac{1 - D}{4} = \frac{t^2 - D}{4} \equiv 0 \pmod p$が成り立つ。また$1 - s = \frac{1 - t}{2}$とおくと$s + (1 - s) = 1$かつ$s(1 - s) = \frac{1 - t^2}{4} \equiv \frac{1 - D}{4} \pmod p$ゆえ、$\overline{f}(T) = (T - \overline{s})\bigl(T - (\overline{1 - s})\bigr)$と分解し、$p \nmid t$より$\overline{s} - (\overline{1 - s}) = \overline{t} \ne 0$で相異なる$2$因子になる。よって$\mathfrak{p}_1 = p\mathcal{O}_K + (\omega - s)\mathcal{O}_K$、$\mathfrak{p}_2 = p\mathcal{O}_K + (\omega - 1 + s)\mathcal{O}_K$と表され、$\sigma(\omega) = 1 - \omega$から$\sigma(\omega - s) = 1 - \omega - s = -(\omega - 1 + s)$となり$\sigma(\mathfrak{p}_1) = \mathfrak{p}_2$が成り立つ。

- **$\chi_\Delta(p) = \left(\frac{D}{p}\right) = -1$のとき**：$U^2 \equiv D \pmod p$に解がないため$\overline{f}(T)$は$\mathbb{F}_p$に根を持たず、<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)より$\mathbb{F}_p[T]$上既約である。よって定理 43.1 (2)より$p\mathcal{O}_K$は素イデアル（不活性）であり、$\mathcal{O}_K/p\mathcal{O}_K \cong \mathbb{F}_p[T]/(\overline{f}(T)) \cong \mathbb{F}_{p^2}$が成り立つ。

- **$\chi_\Delta(p) = \left(\frac{D}{p}\right) = 0$（$p \mid \Delta$ かつ $p \ge 3$ ゆえ $p \mid D$）のとき**：$D \equiv 2, 3 \pmod 4$なら$\overline{f}(T) = T^2$ゆえ$p\mathcal{O}_K = \mathfrak{p}^2$（$\mathfrak{p} = p\mathcal{O}_K + \sqrt{D}\mathcal{O}_K$）、$D \equiv 1 \pmod 4$なら$4\overline{f}(T) = (2T - 1)^2$ゆえ$t_0 := \frac{p + 1}{2} \in \mathbb{Z}$とおくと$\overline{f}(T) = (T - \overline{t_0})^2$となり$p\mathcal{O}_K = \mathfrak{p}^2$（$\mathfrak{p} = p\mathcal{O}_K + (\omega - t_0)\mathcal{O}_K$）を得る。いずれの場合も$\tau_0 := \sigma$は$p\mathcal{O}_K$を保つため素イデアル分解の一意性より$\sigma(\mathfrak{p}) = \mathfrak{p}$であり、剰余環は$\mathbb{F}_p[U]/(U^2) = \mathbb{F}_p[\varepsilon]/(\varepsilon^2)$となる。

**場合2：素数 $p = 2$ のとき.**
$p = 2$では$2 = 0$ゆえ標準的な平方完成が使えないため、$D$の剰余類ごとに$\overline{f}(T) \in \mathbb{F}_2[T]$を直接計算する<!--mn:mn-43-6-->。

- **$D \equiv 2 \pmod 4$（$2 \mid \Delta,\ \chi_\Delta(2) = 0$）**：$\overline{f}(T) = T^2 - \overline{D} = T^2 \in \mathbb{F}_2[T]$ゆえ、$2\mathcal{O}_K = \mathfrak{p}^2$（$\mathfrak{p} = 2\mathcal{O}_K + \sqrt{D}\mathcal{O}_K$）と分岐し、$\mathcal{O}_K/2\mathcal{O}_K \cong \mathbb{F}_2[\varepsilon]/(\varepsilon^2)$である。
- **$D \equiv 3 \pmod 4$（$2 \mid \Delta,\ \chi_\Delta(2) = 0$）**：$\overline{f}(T) = T^2 - \overline{D} = T^2 + 1 = (T + 1)^2 \in \mathbb{F}_2[T]$ゆえ、$2\mathcal{O}_K = \mathfrak{p}^2$（$\mathfrak{p} = 2\mathcal{O}_K + (1 + \sqrt{D})\mathcal{O}_K$）と分岐し、同じく$\mathcal{O}_K/2\mathcal{O}_K \cong \mathbb{F}_2[\varepsilon]/(\varepsilon^2)$である。
- **$D \equiv 1 \pmod 8$（$\Delta \equiv 1 \pmod 8,\ \chi_\Delta(2) = +1$）**：$\frac{1 - D}{4}$が偶数となるため$\overline{f}(T) = T^2 - T = T(T + 1) \in \mathbb{F}_2[T]$と相異なる$2$因子へ分解する。したがって$2\mathcal{O}_K = \mathfrak{p}_1 \mathfrak{p}_2$（$\mathfrak{p}_1 = 2\mathcal{O}_K + \omega\mathcal{O}_K$、$\mathfrak{p}_2 = 2\mathcal{O}_K + (1 - \omega)\mathcal{O}_K = \sigma(\mathfrak{p}_1)$）と分解し、$\mathcal{O}_K/2\mathcal{O}_K \cong \mathbb{F}_2 \times \mathbb{F}_2$である。
- **$D \equiv 5 \pmod 8$（$\Delta \equiv 5 \pmod 8,\ \chi_\Delta(2) = -1$）**：$\frac{1 - D}{4}$が奇数となるため$\overline{f}(T) = T^2 + T + 1 \in \mathbb{F}_2[T]$となる。$T = 0, 1$でともに値$1 \ne 0$をとるため既約であり、$2\mathcal{O}_K$は不活性、$\mathcal{O}_K/2\mathcal{O}_K \cong \mathbb{F}_2[T]/(T^2 + T + 1) \cong \mathbb{F}_4$となる。

また$\chi_\Delta(p) = +1$のとき中国剰余定理（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (2)）より$\mathcal{O}_K/p\mathcal{O}_K \cong \mathcal{O}_K/\mathfrak{p}_1 \times \mathcal{O}_K/\mathfrak{p}_2 \cong \mathbb{F}_p \times \mathbb{F}_p$であり、すべての主張が証明された。$\blacksquare$

::: margin mn-43-6 | 素数 $2$ の例外処理 | 標準的な平方完成が使えないため
奇素数$p \ge 3$では$2$が可逆なため$T^2 - T + \frac{1-D}{4}$を平方完成して$\Delta = D$を直接抜き出せますが、$p = 2$では$2 = 0$となって平方完成が崩れます。そこで定数項$\frac{1 - D}{4}$の偶奇を見るために$D \bmod 8$（すなわち$\Delta \bmod 8$）が必要になります。
:::

定理 43.2 の威力を、代表的な$3$つの虚$2$次体で確かめよう。$\mathbb{Q}(\sqrt{-3})$（$D = -3 \equiv 5 \pmod 8,\ \Delta = -3$）では$\chi_{-3}(2) = -1$ゆえ$2$は不活性、$\chi_{-3}(3) = 0$ゆえ$3$は分岐（$3\mathcal{O}_K = (\sqrt{-3})^2$）、奇素数$p \ge 5$では$\left(\frac{-3}{p}\right) = \left(\frac{p}{3}\right)$（<!--ref:gauss-sums-functional-eq#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->）より$p \equiv 1 \pmod 3$で分解、$p \equiv 2 \pmod 3$で不活性になる。

また前章<!--ex:number-fields#exr-42-3|第{n}章 問題 {n}.3-->[第42章 問題 42.3](../exercises/ex42.md#exr-42-3)<!--/ex-->の舞台となった$\mathbb{Q}(\sqrt{-5})$（$D = -5 \equiv 3 \pmod 4,\ \Delta = -20$）では、$2 \mid \Delta$かつ$5 \mid \Delta$ゆえ$p = 2, 5$が分岐する。さらに$p = 3$では$\chi_{-20}(3) = \left(\frac{-5}{3}\right) = \left(\frac{1}{3}\right) = +1$ゆえ$3\mathcal{O}_K = \mathfrak{p}_3 \mathfrak{p}_3'$と分解し、定理 43.1 (2)から$\mathfrak{p}_3 = (3, \sqrt{-5} - 1),\ \mathfrak{p}_3' = (3, \sqrt{-5} + 1)$、よって$6\mathcal{O}_K = \mathfrak{p}_2^2 \mathfrak{p}_3 \mathfrak{p}_3'$（$\mathfrak{p}_2 = (2, 1 + \sqrt{-5})$）という分解法則が直ちに再現される（<!--ex:cm-fields-inert-primes#exr-43-1|問題 {n}.1-->[問題 43.1](../exercises/ex43.md#exr-43-1)<!--/ex--> (2)）。

---

<a id="sec-43-3"></a>
## §43.3 円分体とCM体——総実体上の総虚$2$次拡大

::: prereq
### 複素指数関数と $1$ の冪根 | <!--ref:complex-powers#prop-5-2|第{n}章 §{n}.3 命題 {n}.2-->[第5章 §5.3 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->
標準指数記号$e(x) = e^{2\pi i x}$、および$1$の$m$乗根全体のなす巡回群$\boldsymbol{\mu}_m = \{e(k/m) : 0 \le k \le m - 1\}$の性質。

### 形式微分と有限体上の乗法位数 | <!--ref:finite-fields#lem-27-1|第{n}章 §{n}.1 補題 {n}.1-->[第27章 §27.1 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref-->・<!--ref:finite-fields#lem-27-2|§{n}.2 補題 {n}.2-->[§27.2 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref-->
形式微分による単純根の判定法、および有限体乗法群における元の位数と巡回構造。

### フロベニウス軌道と最小多項式 | <!--ref:frobenius-orbits#thm-28-1|第{n}章 §{n}.2 定理 {n}.1-->[第28章 §28.2 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref-->
$\mathbb{F}_q$の拡大体$E = \mathbb{F}_{q^n}$において、$\mathrm{Frob}_q$-軌道長$d(\alpha)$が最小多項式の次数に等しいこと。

### 代数体の整数環と単生成分解定理 | <!--ref:number-fields#def-42-1|第{n}章 定義 {n}.1-->[第42章 定義 42.1](./ch42-number-fields-and-inert-primes.md#def-42-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-1|§{n}.1 定理 {n}.1-->[§43.1 定理 43.1](#thm-43-1)<!--/ref-->
代数体の定義・最小多項式と整数環$\mathcal{O}_K$、および単生成整数環における法$p$分解定理。
:::

### 複素埋め込み・総実体・CM体と内在的複素共役

$2$次体$\mathbb{Q}(\sqrt{D})$では、符号$D > 0$の**実$2$次体**（$\mathbb{Q}(\sqrt{D}) \subseteq \mathbb{R}$）と符号$D < 0$の**虚$2$次体**（$\mathbb{Q}(\sqrt{D}) \not\subseteq \mathbb{R}$）が明瞭に分かれた。虚$2$次体には実数全体に留まらない複素共役$a + b\sqrt{D} \mapsto a - b\sqrt{D}$が備わっていたが、次数が$3$以上になると「複素数体$\mathbb{C}$への埋め込み方」が複数通り現れるため、まず一般の代数体における埋め込みの言葉を整理する。

有限次拡大$E/F$（$\mathbb{Q} \subseteq F \subseteq E$）において、$F$の複素埋め込み（すなわち単射な環準同型）$\iota_0\colon F \hookrightarrow \mathbb{C}$が与えられたとする。$E$は$\mathbb{Q}$上の有限次元ベクトル空間ゆえ、$F = K_0 \subset K_1 \subset \cdots \subset K_s = E$（各$K_j = K_{j-1}(\alpha_j)$）という単拡大の鎖で結べ、各段で$\alpha_j$の$K_{j-1}$上最小多項式$g_j(T) \in K_{j-1}[T]$（$\deg g_j = [K_j : K_{j-1}]$）は標数$0$で既約なため$g_j$と$g_j'$は互いに素であり、$\iota_{j-1}(g_j)(T) \in \mathbb{C}[T]$は$\mathbb{C}$内に相異なる$\deg g_j$個の根を持つ。各根に$\alpha_j$を送ることで$\iota_{j-1}$はちょうど$[K_j : K_{j-1}]$通りに延長され、全体として$F$の各埋め込み$\iota_0$は$E$の$[E : F]$個の相異なる複素埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$へ延長される（とくに$F = \mathbb{Q}$なら$K$の複素埋め込みはちょうど$[K : \mathbb{Q}]$個存在する）。

<a id="def-43-3"></a>
> **定義 43.3（複素埋め込み・総実体・総虚体・CM体）**
> 代数体$K$（$n := [K : \mathbb{Q}]$）とその複素埋め込み（環準同型）$\iota\colon K \hookrightarrow \mathbb{C}$を考える。
>
> 1. **実埋め込みと虚埋め込み**
>    像$\iota(K)$が実数体$\mathbb{R}$に含まれる（すなわちすべての$x \in K$で$\overline{\iota(x)} = \iota(x)$）とき、$\iota$を**実埋め込み**（real embedding）といい、そうでないとき**虚埋め込み**（complex / imaginary embedding）という。
> 2. **総実体と総虚体**
>    $K$のすべての複素埋め込みが実埋め込みであるとき、$K$を**総実体**（totally real number field）という。逆に、$K$が実埋め込みを$1$つも持たないとき（すべての複素埋め込みが虚埋め込みであるとき）、$K$を**総虚体**（totally imaginary number field）という。
> 3. **CM体（虚数乗法体）**
>    総実体$F$上の$2$次拡大体$E$（$[E : F] = 2$）であって、$E$自身が総虚体であるとき、$E$（または拡大の組$E/F$）を**CM体**（CM field、**虚数乗法体**）という。

たとえば有理数体$\mathbb{Q}$や無平方$D > 1$の実$2$次体$\mathbb{Q}(\sqrt{D})$（$2$個の埋め込み$\sqrt{D} \mapsto \pm\sqrt{D}$がともに実数値）は総実体であり、無平方$D < 0$の虚$2$次体$\mathbb{Q}(\sqrt{D})$は$\mathbb{Q}$上のCM体である。一方$\mathbb{Q}(\sqrt[3]{2})$は$\sqrt[3]{2} \mapsto \sqrt[3]{2} \in \mathbb{R}$という$1$個の実埋め込みと$\sqrt[3]{2} \mapsto \sqrt[3]{2}\,e(\pm 1/3) \notin \mathbb{R}$という$2$個の虚埋め込みを併せ持つため、総実体でも総虚体でもない。

では「総虚体」であれば必ずCM体になるのだろうか。そうではない。CM体とは単に総虚なだけでなく、**「どの複素埋め込みを選んでも複素共役が同じ体自己同型として働く」**という強い対称性を持つ特別な体なのである。混同を避けるため、本書では上半平面の変数$\tau \in \mathbb{H}$と区別してCM体上の複素共役自己同型を**$\tau_E$**と表記し、次の命題でその構造を確立する。

<a id="prop-43-1"></a>
> **命題 43.1（無条件：CM体の内在的複素共役 $\tau_E$ と最大総実部分体の一意性）**
>
> 1. **CM拡大が導く内在的複素共役**
>    $E/F$をCM体（$F$は総実体、$E$は総虚体、$[E : F] = 2$）とする。このときある$\beta \in E \setminus F$が存在して$E = F(\beta)$かつ$\delta := \beta^2 \in F^\times$は$F$のすべての実埋め込み$\iota_0\colon F \hookrightarrow \mathbb{R}$に対して$\iota_0(\delta) < 0$（総負）を満たす。さらに$F$-自己同型$\tau_E\colon E \to E$を$\tau_E(x + y\beta) := x - y\beta$（$x, y \in F$）で定めると、$\tau_E^2 = \operatorname{id}_E$、固定体は$\operatorname{Fix}_E(\tau_E) = F$、$\tau_E(\mathcal{O}_E) = \mathcal{O}_E$、$\mathcal{O}_F = \mathcal{O}_E \cap F$であり、**$E$のすべての複素埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$に対して**
>
>    $$
>    \iota\bigl(\tau_E(z)\bigr) = \overline{\iota(z)} \qquad (\forall z \in E)
>    $$
>
>    が成り立つ（$\tau_E$を**内在的複素共役** intrinsic complex conjugation という）。
> 2. **特徴づけと総実部分体 $E^+$ の一意性**
>    逆に、代数体$E$上に恒等写像でない自己同型$\tau_E \in \operatorname{Aut}(E) \setminus \{\operatorname{id}_E\}$が存在して、$E$のすべての複素埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$で$\iota \circ \tau_E = \overline{\iota}$を満たすならば、そのような$\tau_E$はただ$1$つに定まり（$\tau_E^2 = \operatorname{id}_E$）、固定体$E^+ := \operatorname{Fix}_E(\tau_E) := \{z \in E : \tau_E(z) = z\}$は総実体であって、$E$は$E^+$上のCM体（$[E : E^+] = 2$）となる。とくにCM体$E$に対してCM拡大の基礎体となる総実部分体は$F = E^+$に一意に定まる。

**証明.** **(1)** $[E : F] = 2$ゆえ$\alpha \in E \setminus F$を$1$つとると、$\alpha$の$F$上の最小多項式は$T^2 + bT + c \in F[T]$と書ける。$\operatorname{char}(F) = 0$なので平方完成して$\beta := \alpha + \frac{b}{2} \in E \setminus F$とおけば、$\beta^2 = \frac{b^2}{4} - c =: \delta \in F^\times$となり、$E = F(\beta)$（$F$-基底は$\{1, \beta\}$）を得る。

もしある実埋め込み$\iota_0\colon F \hookrightarrow \mathbb{R}$で$\iota_0(\delta) > 0$だったとすると、$\beta \mapsto \sqrt{\iota_0(\delta)} \in \mathbb{R}$と定めることで$\iota_0$が$E$の実埋め込み$E \hookrightarrow \mathbb{R}$へ延長され、$E$が総虚体であることに矛盾する。よってすべての$\iota_0\colon F \hookrightarrow \mathbb{R}$で$\iota_0(\delta) < 0$である。

そこで$\tau_E(x + y\beta) := x - y\beta$（$x, y \in F$）を定めると、$\beta^2 = \delta \in F$から$\tau_E$は$F$を固定する$E$の環自己同型であり、$\tau_E^2 = \operatorname{id}_E$かつ$\operatorname{Fix}_E(\tau_E) = F$を満たす。また自己同型$\tau_E$はモニック整数係数多項式の根を根へ写すため$\tau_E(\mathcal{O}_E) = \mathcal{O}_E$であり、$\mathcal{O}_E \cap F$の元は$\mathbb{Z}$上整で$F$に属するため$\mathcal{O}_E \cap F = \mathcal{O}_F$である。さらに$E$の任意の複素埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$をとると、制限$\iota|_F$は総実体$F$の埋め込みゆえ$\iota(F) \subseteq \mathbb{R}$であり、$\iota(\beta)^2 = \iota(\delta) < 0$より$\iota(\beta) \in i\mathbb{R} \setminus \{0\}$、すなわち$\overline{\iota(\beta)} = -\iota(\beta)$となる。よって任意の$z = x + y\beta \in E$（$x, y \in F$）に対し

$$
\begin{aligned}
\overline{\iota(x + y\beta)}
&= \overline{\iota(x)} + \overline{\iota(y)}\,\overline{\iota(\beta)} \\
&= \iota(x) - \iota(y)\iota(\beta) \\
&= \iota\bigl(\tau_E(x + y\beta)\bigr)
\end{aligned}
$$

が成り立つ。

**(2)** 一意性のため$\tau, \tau' \in \operatorname{Aut}(E)$がともにすべての$\iota$で$\iota \circ \tau = \overline{\iota} = \iota \circ \tau'$を満たすとすると、任意の埋め込み$\iota$の単射性から$\tau(z) = \tau'(z)$（$\forall z \in E$）が従う。また$\iota(\tau_E^2(z)) = \overline{\overline{\iota(z)}} = \iota(z)$ゆえ$\tau_E^2 = \operatorname{id}_E$である。

次に$E^+ := \operatorname{Fix}_E(\tau_E)$とおく。任意の$x \in E^+$と$E^+$の任意の複素埋め込み$\iota_0\colon E^+ \hookrightarrow \mathbb{C}$をとると、$\iota_0$は$E$の複素埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$へ延長でき、$\overline{\iota_0(x)} = \overline{\iota(x)} = \iota(\tau_E(x)) = \iota(x) = \iota_0(x)$となるため$\iota_0(x) \in \mathbb{R}$、すなわち$E^+$は総実体である。

一方$\tau_E \ne \operatorname{id}_E$より$\tau_E(w_0) \ne w_0$となる$w_0 \in E$が存在し、$\beta := w_0 - \tau_E(w_0) \ne 0$は$\tau_E(\beta) = -\beta$を満たす。したがって$E$の任意の埋め込み$\iota$で$\overline{\iota(\beta)} = \iota(-\beta) = -\iota(\beta) \ne 0$となり、$\iota(\beta) \notin \mathbb{R}$ゆえ$E$は実埋め込みを持たない総虚体である。さらに任意の$z \in E$は

$$
z_+ := \frac{z + \tau_E(z)}{2} \in E^+, \qquad z_- := \frac{z - \tau_E(z)}{2\beta} \in E^+
$$

を用いて$z = z_+ + z_- \beta$と表せる（$\tau_E(z_-) = \frac{\tau_E(z) - z}{2(-\beta)} = z_-$）。$\beta \notin E^+$ゆえ$\{1, \beta\}$は$E$の$E^+$-基底をなし、$[E : E^+] = 2$である。最後に(1)の一意性から、任意のCM拡大$E/F$の基礎体$F$は$\operatorname{Fix}_E(\tau_E) = E^+$に等しい。$\blacksquare$

ここで総虚体でありながら内在的複素共役を欠く具体例を確認しておこう<!--mn:mn-43-7-->。$L := \mathbb{Q}(\sqrt[3]{2}, e(1/3))$（次数$6$）は$e(1/3)^2 + e(1/3) + 1 = 0$を含み、この式が$\mathbb{R}$に解を持たないため総虚体である。いま標準埋め込み$\iota_1\colon L \hookrightarrow \mathbb{C}$（$\sqrt[3]{2} \mapsto \sqrt[3]{2} \in \mathbb{R}$）と別の埋め込み$\iota_2\colon L \hookrightarrow \mathbb{C}$（$\sqrt[3]{2} \mapsto \sqrt[3]{2}\,e(1/3),\ e(1/3) \mapsto e(1/3)$）を比べると、内在的複素共役$\tau_L$があるなら$\iota_1(\tau_L(\sqrt[3]{2})) = \overline{\sqrt[3]{2}} = \sqrt[3]{2}$より$\tau_L(\sqrt[3]{2}) = \sqrt[3]{2}$のはずだが、$\iota_2$では$\overline{\iota_2(\sqrt[3]{2})} = \sqrt[3]{2}\,e(-1/3) \ne \iota_2(\sqrt[3]{2})$となって矛盾する。よって$L$は総虚体でもCM体ではない。

::: margin mn-43-7 | 総虚体とCM体の違い | 内在的複素共役を欠く具体例
複素数としての共役は「$\mathbb{C}$への埋め込み」を固定した外側の操作です。CM体ではそれが体の内部の自己同型$\tau_E$と完全に両立して埋め込みの選び方に依存しませんが、一般の総虚体では埋め込みごとに共役の相手が変わってしまいます。
:::

---

### 円分体 $\mathbb{Q}(e(1/m))$ のCM構造と素数分解法則

CM体の最も重要な無限族が**円分体**（cyclotomic field）である。本書ではゼータ関数との記号衝突を避けるため、$1$の原始$m$乗根を**$e(1/m) := e^{2\pi i/m}$**（<!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->）、$1$の$m$乗根全体の巡回群を**$\boldsymbol{\mu}_m$**と記す（[記号表](../NOTATION.md)）。各正整数$m \in \mathbb{N}$に対して第$m$**円分多項式**（cyclotomic polynomial）を

$$
\Phi_m(T) := \prod_{\substack{1 \le k \le m \\ \gcd(k, m) = 1}} \bigl(T - e(k/m)\bigr)
$$

と定めると、$\deg \Phi_m = \varphi(m)$かつ$1$の$m$乗根を位数$d \mid m$ごとにまとめることで

$$
T^m - 1 = \prod_{d \mid m} \Phi_d(T)
$$

が成り立つ。$m$に関する強い帰納法とモニック多項式による$\mathbb{Z}[T]$での除算から、すべての$m \in \mathbb{N}$で$\Phi_m(T)$はモニック整数係数多項式$\Phi_m(T) \in \mathbb{Z}[T]$である（例：$\Phi_1(T) = T - 1$、$\Phi_2(T) = T + 1$、$\Phi_4(T) = T^2 + 1$、$\Phi_6(T) = T^2 - T + 1$）。

円分体$K_m := \mathbb{Q}(e(1/m))$については、**$\Phi_m(T)$が$\mathbb{Q}$上既約であること（よって$[K_m : \mathbb{Q}] = \varphi(m)$）**および**整数環が単生成$\mathcal{O}_{K_m} = \mathbb{Z}[e(1/m)]$であること**を、[`[Milne20]`](../references/bibliography.md#bib-milne20) Theorem 6.4 として条件付きで引用する（この引用のもとで$K_m$の構造と全素数$p$の分解法則が完全に初等証明できる）。

<a id="thm-43-3"></a>
> **定理 43.3（[`[Milne20]`](../references/bibliography.md#bib-milne20) Theorem 6.4 の条件付き引用のもとで：円分体のCM構造と素数分解法則）**
> 整数$m \in \mathbb{N}$に対して円分体$K_m := \mathbb{Q}(e(1/m))$を考え、[`[Milne20]`](../references/bibliography.md#bib-milne20) Theorem 6.4 に従い$\Phi_m(T)$の$\mathbb{Q}$上既約性（$[K_m : \mathbb{Q}] = \varphi(m)$）および$\mathcal{O}_{K_m} = \mathbb{Z}[e(1/m)]$を用いる。
>
> 1. **CM体としての構造（$m \ge 3$）**
>    $m \ge 3$のとき、$K_m$はCM体である。その内在的複素共役は$\tau_{K_m}\bigl(e(1/m)\bigr) = e(-1/m) = e(1/m)^{-1}$で与えられ、最大総実部分体は
>
>    $$
>    K_m^+ = \mathbb{Q}\bigl(e(1/m) + e(-1/m)\bigr) = \mathbb{Q}\!\left(\cos\frac{2\pi}{m}\right)
>    $$
>
>    （次数$[K_m^+ : \mathbb{Q}] = \frac{\varphi(m)}{2}$）である。
> 2. **円分体における素数 $p$ の分解法則**
>    任意の素数$p \in \mathcal{P}$と$m \in \mathbb{N}$に対し、$m = p^a h$（$a := \nu_p(m) \in \mathbb{Z}_{\ge 0},\ h \in \mathbb{N},\ \gcd(p, h) = 1$）と書く。このとき$p\mathcal{O}_{K_m}$は相異なる$g$個の素イデアルへすべて同じ分岐指数$e$と剰余次数$f$をもって分解する：
>
>    $$
>    p\mathcal{O}_{K_m} = (\mathfrak{p}_1 \mathfrak{p}_2 \cdots \mathfrak{p}_g)^e, \qquad \mathrm{N}(\mathfrak{p}_i) = p^f.
>    $$
>
>    ここで$(e, f, g)$は次で与えられる（$h = 1$のときは$f = 1$と定める）：
>
>    $$
>    e = \varphi(p^a), \qquad
>    f = \begin{cases} 1 & (h = 1), \\ \operatorname{ord}_{(\mathbb{Z}/h\mathbb{Z})^\times}(p) & (h \ge 2), \end{cases} \qquad
>    g = \frac{\varphi(h)}{f}.
>    $$

**証明.** **(1)** $K_m$の任意の複素埋め込み$\iota\colon K_m \hookrightarrow \mathbb{C}$に対して$\iota(e(1/m))^m = 1$であり、$\Phi_m(e(1/m)) = 0$から$\iota(e(1/m))$も原始$m$乗根、すなわち$\iota(e(1/m)) = e(k/m)$（$\gcd(k, m) = 1$）である。$m \ge 3$では原始$m$乗根は共役な対$\{e(k/m), e(-k/m)\}$（$e(k/m) \ne e(-k/m)$）に分かれるため$\prod_{\gcd(k,m)=1}\bigl(-e(k/m)\bigr) = +1$であり、$T^{\varphi(m)}\Phi_m(T^{-1}) = \Phi_m(T)$が成り立つ。したがって$e(1/m)^{-1} = e(1/m)^{m - 1} \in K_m$も$\Phi_m(T)$の根であり、$\Phi_m(T)$の既約性から$K_m \cong \mathbb{Q}[T]/(\Phi_m(T))$上で代入写像$e(1/m) \mapsto e(1/m)^{-1}$は位数$2$の自己同型$\tau_{K_m} \in \operatorname{Aut}(K_m)$を定める。

任意の埋め込み$\iota$で$\overline{\iota(e(1/m))} = \overline{e(k/m)} = e(-k/m) = e(k/m)^{-1} = \iota\bigl(\tau_{K_m}(e(1/m))\bigr)$が成り立つため、$\mathbb{Q}$-線形性と乗法性からすべての$z \in K_m$で$\iota(\tau_{K_m}(z)) = \overline{\iota(z)}$が成立する。$m \ge 3$より$e(1/m) \ne e(-1/m)$なので$\tau_{K_m} \ne \operatorname{id}_{K_m}$であり、命題 43.1 (2)から$K_m$はCM体である。

また$M := \mathbb{Q}(e(1/m) + e(-1/m))$とおくと、$e(1/m) + e(-1/m) = 2\cos(2\pi/m)$は$\tau_{K_m}$で不変ゆえ$M \subseteq K_m^+$である。一方$e(1/m)$は$M$係数の$2$次方程式$T^2 - \bigl(e(1/m) + e(-1/m)\bigr)T + 1 = 0$を満たすため$[K_m : M] \le 2$となる。総実体$K_m^+ \subseteq \mathbb{R}$は$e(1/m) \notin \mathbb{R}$を含めないため$[K_m : K_m^+] = 2$であり、$M \subseteq K_m^+ \subsetneq K_m$より$M = K_m^+$および$[K_m^+ : \mathbb{Q}] = \frac{\varphi(m)}{2}$を得る。

**(2)** 仮定より$\mathcal{O}_{K_m} = \mathbb{Z}[e(1/m)]$であり、最小多項式は$\Phi_m(T) \in \mathbb{Z}[T]$であるから定理 43.1 (2)がそのまま使える。まず$a \ge 1$のとき$\mathbb{F}_p[T]$において

$$
\overline{\Phi}_{p^a h}(T) = \overline{\Phi}_h(T)^{\varphi(p^a)}
$$

が成り立つことを、$h$の正の約数に関する強い帰納法で示そう（$a = 0$では$\varphi(1) = 1$ゆえ自明）。多項式恒等式$T^{p^a h} - 1 = \prod_{d \mid h}\prod_{j=0}^a \Phi_{p^j d}(T) = (T^{p^{a-1} h} - 1)\prod_{d \mid h}\Phi_{p^a d}(T)$を法$p$へ写すと、<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (3)より$T^{p^a h} - 1 \equiv (T^h - 1)^{p^a}$かつ$T^{p^{a-1} h} - 1 \equiv (T^h - 1)^{p^{a-1}}$（$\mathbb{F}_p[T]$内）となるため、整域$\mathbb{F}_p[T]$の簡約律で$(T^h - 1)^{p^{a-1}}$を約して

$$
\begin{aligned}
\prod_{d \mid h} \overline{\Phi}_{p^a d}(T)
&= (T^h - 1)^{p^a - p^{a-1}} \\
&= (T^h - 1)^{\varphi(p^a)} \\
&= \prod_{d \mid h} \overline{\Phi}_d(T)^{\varphi(p^a)}
\end{aligned}
$$

を得る。$h = 1$なら直ちに$\overline{\Phi}_{p^a}(T) = \overline{\Phi}_1(T)^{\varphi(p^a)} = (T - 1)^{\varphi(p^a)}$である。$h \ge 2$で$h$のすべての真の約数$d < h$に対し$\overline{\Phi}_{p^a d} = \overline{\Phi}_d^{\varphi(p^a)}$が成り立つと仮定すれば、$\mathbb{F}_p[T]$の簡約律により$\overline{\Phi}_{p^a h}(T) = \overline{\Phi}_h(T)^{\varphi(p^a)}$が導かれる。

次に$\gcd(p, h) = 1$のもとで$\overline{\Phi}_h(T) \in \mathbb{F}_p[T]$の既約分解を求める。$h = 1$なら$\overline{\Phi}_1(T) = T - 1$は次数$1$の既約多項式ゆえ$f = 1,\ g = 1$で成立する。

$h \ge 2$とし、$G(T) := T^h - 1 \in \mathbb{F}_p[T]$の分解体$L \supseteq \mathbb{F}_p$をとる（<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (1)）。$L$は有限次元$\mathbb{F}_p$-空間ゆえ有限体である。形式微分は$G'(T) = h T^{h-1}$であり、$p \nmid h$かつ$G(0) = -1 \ne 0$より$G$と$G'$は共通根を持たず、<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (2)から$T^h - 1$は$L$内に$h$個の相異なる単純根を持つ。

$T^h - 1 = \prod_{d \mid h} \overline{\Phi}_d(T)$の根に重複がないため、$L$内の$1$の$h$乗根$\zeta$が$\overline{\Phi}_h(\zeta) = 0$を満たすことは、任意の真の約数$d \mid h$（$d < h$）で$\zeta^d \ne 1$（すなわち$\overline{\Phi}_d(\zeta) \ne 0$）であること、つまり$\operatorname{ord}_{L^\times}(\zeta) = h$と同値である。さらに<!--ref:frobenius-orbits#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref--> (3)を素体$\mathbb{F}_p$と$p$乗フロベニウス写像$\varphi_p(x) = x^p$へ適用すると、$\overline{\Phi}_h$の任意の根$\zeta \in L$に対する$\varphi_p$-軌道長$d(\zeta)$（最小多項式の次数）は

$$
\begin{aligned}
\varphi_p^k(\zeta) = \zeta
&\iff \zeta^{p^k - 1} = 1 \\
&\iff h \mid (p^k - 1) \\
&\iff p^k \equiv 1 \pmod h
\end{aligned}
$$

の最小正整数$k \in \mathbb{N}$、すなわち$f := \operatorname{ord}_{(\mathbb{Z}/h\mathbb{Z})^\times}(p)$に等しい。よって$\overline{\Phi}_h(T)$の相異なる$\varphi(h)$個の根はすべて長さ$f$の軌道に分かれ、$\overline{\Phi}_h(T) = \overline{P}_1(T) \cdots \overline{P}_g(T)$（相異なる$g = \frac{\varphi(h)}{f}$個の$f$次モニック既約多項式）と分解する。したがって$\overline{\Phi}_m(T) = \prod_{i=1}^g \overline{P}_i(T)^{\varphi(p^a)}$が得られ、定理 43.1 (2)より主張の$(e, f, g)$が確定する。$\blacksquare$

定理 43.3 (2)において初学者が陥りやすい代表的な誤解が、**「$p \mid m$ならば必ず$p$は分岐する」という思い込み**である<!--mn:mn-43-8-->。実際に$m = 6$の円分体$K_6 = \mathbb{Q}(e(1/6)) = \mathbb{Q}(\sqrt{-3})$で$p = 2$を計算しよう。$6 = 2^1 \cdot 3$（$a = 1,\ h = 3$）と分解すると、$e = \varphi(2^1) = 1$、$2^1 \equiv 2 \not\equiv 1,\ 2^2 \equiv 1 \pmod 3$より$f = \operatorname{ord}_{(\mathbb{Z}/3\mathbb{Z})^\times}(2) = 2$、そして$g = \frac{\varphi(3)}{2} = 1$となり、$(e, f, g) = (1, 2, 1)$すなわち**$2 \mid 6$であっても$p = 2$は非分岐かつ不活性**である（<!--ref:cm-fields-inert-primes#sec-43-2|§{n}.2-->[§43.2](#sec-43-2)<!--/ref-->で求めた$\mathbb{Q}(\sqrt{-3})$での$p = 2$不活性と完全に一致する）。分岐が起きるのは$\varphi(p^a) \ge 2$、つまり$p \ge 3$で$p \mid m$のとき、または$p = 2$で$4 \mid m$のときに限られる。

::: margin mn-43-8 | 典型的な落とし穴 | 初学者が陥りやすい代表的な誤解
円分体$\mathbb{Q}(e(1/m))$で素数$p$が分岐する条件は$p \mid m$ではなく$\varphi(p^{\nu_p(m)}) \ge 2$です。$\varphi(2) = 1$であるため、$m = 2h$（$h$は奇数）では$\mathbb{Q}(e(1/2h)) = \mathbb{Q}(e(1/h))$（$e(1/2h) = -e((h+1)/2h)$）となり$p = 2$は分岐しません。
:::

もう$1$つ、次節の練習も兼ねて$m = 5$の円分体$K_5 = \mathbb{Q}(e(1/5))$（$[K_5 : \mathbb{Q}] = 4$）を見よう。$K_5^+ = \mathbb{Q}(\cos(2\pi/5)) = \mathbb{Q}(\frac{-1 + \sqrt{5}}{4}) = \mathbb{Q}(\sqrt{5})$（$D = 5 \equiv 5 \pmod 8,\ \Delta = 5$）である。$p = 2$に対し$5 = 2^0 \cdot 5$ゆえ$e = 1$、$2^1 = 2, 2^2 = 4, 2^4 \equiv 1 \pmod 5$より$f = 4,\ g = 1$、つまり$2$は$K_5/\mathbb{Q}$で不活性（$2\mathcal{O}_{K_5}$が素イデアル、$\mathrm{N}(2\mathcal{O}_{K_5}) = 16$）である。一方$p = 5$では$e = \varphi(5) = 4, f = 1, g = 1$と完全分岐し、$p = 11$では$11 \equiv 1 \pmod 5$ゆえ$(e, f, g) = (1, 1, 4)$と完全分解する。

---

<a id="sec-43-4"></a>
## §43.4 CM拡大の相対不活性素イデアルと局所フロベニウス

::: prereq
### 標数 $p$ のフロベニウス自己同型と固定体 | <!--ref:frobenius-orbits#prop-28-1|第{n}章 §{n}.1 命題 {n}.1-->[第28章 §28.1 命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref-->・<!--ref:frobenius-orbits#thm-28-1|§{n}.2 定理 {n}.1-->[§28.2 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref-->
有限体上の$q$乗写像$\mathrm{Frob}_q(x) = x^q$（$p$乗写像を含む）の全単射性、および拡大体$\mathbb{F}_{q^2}/\mathbb{F}_q$における固定体$\operatorname{Fix}_{\mathbb{F}_{q^2}}(\mathrm{Frob}_q) = \mathbb{F}_q$。

### 平方剰余の相互法則と素数 $d \equiv 7 \pmod 8$ の実指標 $\chi_{-d}$ | <!--ref:gauss-sums-functional-eq#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#cor-40-1|系 {n}.1-->[系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->
奇素数の平方剰余の相互法則・第2補充法則、および素数$d \equiv 7 \pmod 8$に対する$\chi_{-d}(n) = \left(\frac{n}{d}\right)$と奇素数$p$での$\left(\frac{-d}{p}\right) = \left(\frac{p}{d}\right)$。

### 素イデアル一意分解と $2$ 次体の分解法則 | <!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-2|§{n}.2 定理 {n}.2-->[§43.2 定理 43.2](#thm-43-2)<!--/ref-->
デデキント環の素イデアル分解の一意性と乗法性、および$\chi_\Delta(p)$による$2$次体の分解・不活性・分岐判定。

### CM体と内在的複素共役 | <!--ref:cm-fields-inert-primes#def-43-3|§{n}.3 定義 {n}.3-->[§43.3 定義 43.3](#def-43-3)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](#prop-43-1)<!--/ref-->
総実体$F$上の総虚$2$次拡大$E/F$の定義と、すべての複素埋め込みと可換な内在的複素共役$\tau_E$の性質。
:::

### CM拡大における相対不活性と基礎剰余体 $\kappa(\mathfrak{p})$

<!--ref:cm-fields-inert-primes#sec-43-1|§{n}.1-->[§43.1](#sec-43-1)<!--/ref-->〜<!--ref:cm-fields-inert-primes#sec-43-2|§{n}.2-->[§43.2](#sec-43-2)<!--/ref-->では有理整数環$\mathbb{Z}$の素数$p$が$K$でどう分かれるかを調べた。今度はCM拡大$E/F$（$F$は総実体、$E$は総虚$2$次拡大、内在的複素共役$\tau_E$）をとり、基礎体$F$の整数環$\mathcal{O}_F$の非零素イデアル$\mathfrak{p}$が拡大体$E$の整数環$\mathcal{O}_E$に入ったときの振る舞いを調べる。

$\mathfrak{p}$は$\mathcal{O}_F$の非零素イデアルゆえ、その剰余体$\kappa(\mathfrak{p}) := \mathcal{O}_F/\mathfrak{p}$は有限体であり、その要素数は絶対ノルム$q := \mathrm{N}(\mathfrak{p}) = \#\kappa(\mathfrak{p}) = p^{f(\mathfrak{p}/p)}$（ここで$\mathfrak{p} \cap \mathbb{Z} = p\mathbb{Z}$）である。また$z \in \mathcal{O}_E$に対して相対トレースと相対ノルムを

$$
\operatorname{Tr}_{E/F}(z) := z + \tau_E(z), \qquad \mathrm{N}_{E/F}(z) := z\,\tau_E(z)
$$

と定めると、<!--ref:cm-fields-inert-primes#prop-43-1|§{n}.3 命題 {n}.1-->[§43.3 命題 43.1](#prop-43-1)<!--/ref--> (1)より$\tau_E(\mathcal{O}_E) = \mathcal{O}_E$、$\operatorname{Fix}_E(\tau_E) = F$、かつ$\mathcal{O}_E \cap F = \mathcal{O}_F$であるから、常に$\operatorname{Tr}_{E/F}(z) \in \mathcal{O}_F$および$\mathrm{N}_{E/F}(z) \in \mathcal{O}_F$が成り立つ。

まず$\mathfrak{p}\mathcal{O}_E$が真イデアル$\mathfrak{p}\mathcal{O}_E \subsetneq \mathcal{O}_E$であることを確かめよう。もし$1 \in \mathfrak{p}\mathcal{O}_E$なら$1 = \sum_{j=1}^k a_j z_j$（$a_j \in \mathfrak{p},\ z_j \in \mathcal{O}_E$）と書ける。$\tau_E(a_j) = a_j$を用いて$\mathrm{N}_{E/F}(1) = 1$を展開すると、

$$
\begin{aligned}
1 &= \left(\sum_{j=1}^k a_j z_j\right)\left(\sum_{l=1}^k a_l \tau_E(z_l)\right) \\
&= \sum_{j=1}^k a_j^2 \mathrm{N}_{E/F}(z_j) + \sum_{1 \le j < l \le k} a_j a_l \operatorname{Tr}_{E/F}\bigl(z_j \tau_E(z_l)\bigr)
\end{aligned}
$$

となり、右辺はすべて$\mathfrak{p}^2 \subseteq \mathfrak{p}$に属するため$1 \in \mathfrak{p}$という矛盾が生じる。同じ展開を任意の$x \in \mathfrak{p}\mathcal{O}_E \cap \mathcal{O}_F$に適用すれば$x^2 = \mathrm{N}_{E/F}(x) \in \mathfrak{p}$が得られ、$\mathfrak{p}$の素イデアル性から$\mathfrak{p}\mathcal{O}_E \cap \mathcal{O}_F = \mathfrak{p}$が（標数$2$の場合も含め）無条件で成立する。さらに$\mathfrak{p}\mathcal{O}_E$の任意の素因子$\mathfrak{P}$については、$\mathfrak{p} \subseteq \mathfrak{P} \cap \mathcal{O}_F \subsetneq \mathcal{O}_F$と$\mathfrak{p}$の極大性から$\mathfrak{P} \cap \mathcal{O}_F = \mathfrak{p}$が従い、自然な埋め込み$\kappa(\mathfrak{p}) \hookrightarrow \kappa(\mathfrak{P}) := \mathcal{O}_E/\mathfrak{P}$が得られる。

<a id="def-43-4"></a>
> **定義 43.4（CM拡大 $E/F$ における相対分解・相対不活性・相対分岐）**
> $E/F$をCM体（$[E : F] = 2$）、$\mathfrak{p} \subset \mathcal{O}_F$を非零素イデアル、$\kappa(\mathfrak{p}) := \mathcal{O}_F/\mathfrak{p}$を位数$q := \mathrm{N}(\mathfrak{p})$の剰余体とする。非零真イデアル$\mathfrak{p}\mathcal{O}_E$の素イデアル分解を$\mathfrak{p}\mathcal{O}_E = \mathfrak{P}_1^{e_1} \cdots \mathfrak{P}_g^{e_g}$（$e_i = e(\mathfrak{P}_i/\mathfrak{p}) \in \mathbb{N}$、各$\kappa(\mathfrak{P}_i) := \mathcal{O}_E/\mathfrak{P}_i$の相対剰余次数を$f_i := f(\mathfrak{P}_i/\mathfrak{p}) := [\kappa(\mathfrak{P}_i) : \kappa(\mathfrak{p})]$とおく）と書く。
>
> [`[Milne20]`](../references/bibliography.md#bib-milne20) Theorem 3.34 の相対基本等式$\sum_{i=1}^g e(\mathfrak{P}_i/\mathfrak{p})f(\mathfrak{P}_i/\mathfrak{p}) = [E : F] = 2$（$F = \mathbb{Q}$のときは定理 43.1 (1)で証明済み）により、次の$3$通りのみが起こり得る。
>
> 1. **相対分解**（split in $E/F$）：$g = 2,\ e_1 = e_2 = 1,\ f_1 = f_2 = 1$、すなわち$\mathfrak{p}\mathcal{O}_E = \mathfrak{P}_1 \mathfrak{P}_2$（$\mathfrak{P}_1 \ne \mathfrak{P}_2$、$\kappa(\mathfrak{P}_i) \cong \kappa(\mathfrak{p}) \cong \mathbb{F}_q$）。
> 2. **相対不活性**（inert in $E/F$）：$g = 1,\ e_1 = 1,\ f_1 = 2$、すなわち$\mathfrak{P} := \mathfrak{p}\mathcal{O}_E$が素イデアルのまま残り、$\kappa(\mathfrak{P})$は$\kappa(\mathfrak{p})$上の$2$次拡大体（$\#\kappa(\mathfrak{P}) = q^2$）となる。
> 3. **相対分岐**（ramified in $E/F$）：$g = 1,\ e_1 = 2,\ f_1 = 1$、すなわち$\mathfrak{p}\mathcal{O}_E = \mathfrak{P}^2$（$\kappa(\mathfrak{P}) \cong \kappa(\mathfrak{p}) \cong \mathbb{F}_q$）。

### 相対不活性素イデアル上の $\mathrm{N}\mathfrak{p}$ 乗フロベニウス作用

ここで相対剰余体と素体の違いを混同しないよう注意しよう<!--mn:mn-43-9-->。次の定理が示す通り、相対不活性素イデアル$\mathfrak{P} = \mathfrak{p}\mathcal{O}_E$上の剰余体拡大$\kappa(\mathfrak{P})/\kappa(\mathfrak{p})$において、内在的複素共役$\tau_E$は素数$p$乗ではなく**$q = \mathrm{N}\mathfrak{p}$乗フロベニウス写像**$\mathrm{Frob}_q(\overline{z}) = \overline{z}^{\mathrm{N}\mathfrak{p}}$として作用する。しかもこの事実は奇素数だけでなく、$q = 2$や$q = 4$を含む**標数$2$でも無条件に成り立つ**。

::: margin mn-43-9 | 素体 $\mathbb{F}_p$ との混同を避ける | 相対剰余体と素体の違いを混同しないよう
基礎体$F \ne \mathbb{Q}$において$\mathfrak{p}$の剰余体$\kappa(\mathfrak{p}) = \mathcal{O}_F/\mathfrak{p}$は一般に$\mathbb{F}_p$の真の拡大体$\mathbb{F}_{p^r}$（$q = \mathrm{N}\mathfrak{p} = p^r$）です。$\tau_E$は$\mathcal{O}_F$を固定するため誘導写像$\overline{\tau}_E$も$\kappa(\mathfrak{p})$を固定せねばならず、固定体が$\kappa(\mathfrak{p})$となるフロベニウスは$p$乗ではなく$q = \mathrm{N}\mathfrak{p}$乗です。
:::

<a id="thm-43-4"></a>
> **定理 43.4（無条件：相対不活性素イデアル上の剰余体における複素共役と $\mathrm{N}\mathfrak{p}$ 乗フロベニウス）**
> $E/F$をCM体、$\tau_E \in \operatorname{Aut}(E)$を内在的複素共役とし、$\mathfrak{p} \subset \mathcal{O}_F$を非零素イデアル、$q := \mathrm{N}(\mathfrak{p}) = \#\kappa(\mathfrak{p})$とする。
>
> 1. **$\tau_E$ による素イデアルの保ちと置換**
>    $\tau_E$は$\mathfrak{p}\mathcal{O}_E$を保つため、$\mathfrak{p}$の上にある$\mathcal{O}_E$の素イデアル集合を置換する。とくに$\mathfrak{p}$が相対不活性（または相対分岐）で$\mathfrak{p}$上の素イデアルが$\mathfrak{P}$ただ$1$つのとき、一意性により$\tau_E(\mathfrak{P}) = \mathfrak{P}$が成り立ち、$\tau_E$は剰余体拡大$\kappa(\mathfrak{P})/\kappa(\mathfrak{p})$の$\kappa(\mathfrak{p})$-体自己同型
>
>    $$
>    \overline{\tau}_E\colon \kappa(\mathfrak{P}) \to \kappa(\mathfrak{P}), \qquad \overline{\tau}_E(z + \mathfrak{P}) := \tau_E(z) + \mathfrak{P}
>    $$
>
>    を良定義に誘導する（一方、相対分解$\mathfrak{p}\mathcal{O}_E = \mathfrak{P}_1 \mathfrak{P}_2$では$\tau_E(\mathfrak{P}_1) = \mathfrak{P}_2$と入れ替わる）。
> 2. **相対不活性での $\mathrm{N}\mathfrak{p}$ 乗フロベニウス恒等式（標数 $2$ を含む）**
>    $\mathfrak{p}$が$E/F$で相対不活性（すなわち$\mathfrak{P} = \mathfrak{p}\mathcal{O}_E$が素イデアル、$[\kappa(\mathfrak{P}) : \kappa(\mathfrak{p})] = 2$、$\#\kappa(\mathfrak{P}) = q^2$）であるとき、$\operatorname{char}(\kappa(\mathfrak{p})) = 2$（とくに$q = 2$や$q = 4$）の場合を含め、すべての$\overline{z} \in \kappa(\mathfrak{P})$に対して
>
>    $$
>    \overline{\tau}_E(\overline{z}) = \overline{z}^q = \overline{z}^{\mathrm{N}\mathfrak{p}} = \mathrm{Frob}_{\mathrm{N}\mathfrak{p}}(\overline{z})
>    $$
>
>    が成り立つ。

**証明.** **(1)** $\tau_E(\mathcal{O}_E) = \mathcal{O}_E$かつ$\tau_E|_{\mathcal{O}_F} = \operatorname{id}_{\mathcal{O}_F}$ゆえ$\tau_E(\mathfrak{p}\mathcal{O}_E) = \mathfrak{p}\mathcal{O}_E$である。$\mathfrak{p}\mathcal{O}_E = \prod_{i=1}^g \mathfrak{P}_i^{e_i}$へ環自己同型$\tau_E$を施すと$\mathfrak{p}\mathcal{O}_E = \prod_{i=1}^g \tau_E(\mathfrak{P}_i)^{e_i}$となるが、各$\tau_E(\mathfrak{P}_i)$も$\mathcal{O}_E$の素イデアルであるため、素イデアル分解の一意性（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (1)）から$\tau_E$は集合$\{\mathfrak{P}_1, \dots, \mathfrak{P}_g\}$を置換する。

とくに$g = 1$（相対不活性または相対分岐）では素イデアルが$\mathfrak{P}$の$1$個しかないため$\tau_E(\mathfrak{P}) = \mathfrak{P}$が強制される。すると$z_1 - z_2 \in \mathfrak{P} \implies \tau_E(z_1) - \tau_E(z_2) = \tau_E(z_1 - z_2) \in \tau_E(\mathfrak{P}) = \mathfrak{P}$となり、$\overline{\tau}_E$は良定義な環自己同型であって$\kappa(\mathfrak{p})$（$\tau_E|_{\mathcal{O}_F} = \operatorname{id}$の像）を各点固定する。

一方、相対分解$\mathfrak{p}\mathcal{O}_E = \mathfrak{P}_1 \mathfrak{P}_2$（$\mathfrak{P}_1 \ne \mathfrak{P}_2$）で仮に$\tau_E(\mathfrak{P}_1) = \mathfrak{P}_1$なら$\tau_E(\mathfrak{P}_2) = \mathfrak{P}_2$となるが、中国剰余定理（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (2)）から$z \equiv 0 \pmod{\mathfrak{P}_1}$かつ$z \equiv 1 \pmod{\mathfrak{P}_2}$なる$z \in \mathcal{O}_E$を選ぶと、$\tau_E(z) \in \mathfrak{P}_1$より$\mathrm{N}_{E/F}(z) = z\,\tau_E(z) \in \mathfrak{P}_1 \cap \mathcal{O}_F = \mathfrak{p}$となる一方、$z \equiv 1 \pmod{\mathfrak{P}_2}$かつ$\tau_E(z) \equiv 1 \pmod{\mathfrak{P}_2}$より$\mathrm{N}_{E/F}(z) \equiv 1 \pmod{\mathfrak{P}_2}$となって$\mathfrak{p} \subseteq \mathfrak{P}_2$に矛盾する。ゆえに相対分解では$\tau_E(\mathfrak{P}_1) = \mathfrak{P}_2$となる。

**(2)** $\mathfrak{p}$が相対不活性で$\mathfrak{P} = \mathfrak{p}\mathcal{O}_E$が素イデアル、$\#\kappa(\mathfrak{p}) = q = \mathrm{N}\mathfrak{p}$、$\#\kappa(\mathfrak{P}) = q^2$とする。$\overline{z} \in \kappa(\mathfrak{p})$に対しては<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref--> (3)と(1)より$\overline{\tau}_E(\overline{z}) = \overline{z} = \overline{z}^q$が成り立つ。

次に$\overline{z} \in \kappa(\mathfrak{P}) \setminus \kappa(\mathfrak{p})$を任意にとり、代表元$z \in \mathcal{O}_E$（$\overline{z} = z + \mathfrak{P}$）へ持ち上げる。$t := \operatorname{Tr}_{E/F}(z) = z + \tau_E(z) \in \mathcal{O}_F$および$n_0 := \mathrm{N}_{E/F}(z) = z\,\tau_E(z) \in \mathcal{O}_F$とおくと、$z$は$\mathcal{O}_F$係数の$2$次多項式

$$
P(T) := (T - z)\bigl(T - \tau_E(z)\bigr) = T^2 - t T + n_0 \in \mathcal{O}_F[T]
$$

の根である。係数を$\mathcal{O}_F \twoheadrightarrow \kappa(\mathfrak{p})$で還元した多項式を$\overline{P}(T) := T^2 - \overline{t} T + \overline{n}_0 \in \kappa(\mathfrak{p})[T]$とおくと、$\kappa(\mathfrak{P})[T]$において

$$
\overline{P}(T) = (T - \overline{z})\bigl(T - \overline{\tau}_E(\overline{z})\bigr)
$$

が成り立つ。ここで基礎体の性質から$\overline{z}$と$\overline{\tau}_E(\overline{z})$が$\kappa(\mathfrak{P})$内で相異なることを標数二の場合も含めて確かめよう<!--mn:mn-43-10-->。もし$\overline{\tau}_E(\overline{z}) = \overline{z}$であったと仮定すると、$\overline{t} = \overline{z} + \overline{\tau}_E(\overline{z}) = 2\overline{z}$および$\overline{n}_0 = \overline{z}\,\overline{\tau}_E(\overline{z}) = \overline{z}^2$が成り立つ。

- $\operatorname{char}(\kappa(\mathfrak{p})) = p \ge 3$のとき：$2 \ne 0$が$\kappa(\mathfrak{p})$で可逆ゆえ、$\overline{z} = 2^{-1}\overline{t} \in \kappa(\mathfrak{p})$となり$\overline{z} \notin \kappa(\mathfrak{p})$に矛盾する。
- $\operatorname{char}(\kappa(\mathfrak{p})) = 2$のとき：基礎体$\kappa(\mathfrak{p})$は有限体であるため、<!--ref:frobenius-orbits#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref--> (2)より$2$乗写像$x \mapsto x^2$は$\kappa(\mathfrak{p})$上の**全単射**である。したがって$\overline{n}_0 \in \kappa(\mathfrak{p})$に対して$c^2 = \overline{n}_0$を満たす元$c \in \kappa(\mathfrak{p})$が存在する。標数$2$の二項展開（$-1 = 1$）より$(\overline{z} - c)^2 = \overline{z}^2 - c^2 = \overline{n}_0 - \overline{n}_0 = 0$となるから、体$\kappa(\mathfrak{P})$には零因子がなく$\overline{z} = c \in \kappa(\mathfrak{p})$が導かれ、やはり$\overline{z} \notin \kappa(\mathfrak{p})$に矛盾する。

よってすべての標数において$\overline{\tau}_E(\overline{z}) \ne \overline{z}$である。

一方、$\overline{t}, \overline{n}_0 \in \kappa(\mathfrak{p})$は$\overline{t}^q = \overline{t},\ \overline{n}_0^q = \overline{n}_0$を満たし、有限体$\kappa(\mathfrak{P})$は素数標数$p$ゆえ$q = p^{f(\mathfrak{p}/p)}$乗写像$\mathrm{Frob}_q$は体準同型であるから、

$$
\begin{aligned}
\overline{P}(\overline{z}^q)
&= (\overline{z}^q)^2 - \overline{t}(\overline{z}^q) + \overline{n}_0 \\
&= \bigl(\overline{z}^2 - \overline{t}\overline{z} + \overline{n}_0\bigr)^q \\
&= \bigl(\overline{P}(\overline{z})\bigr)^q = 0
\end{aligned}
$$

となる。すなわち$\overline{z}^q$も$\overline{P}(T)$の根である。ところが<!--ref:frobenius-orbits#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref--> (1)より$\kappa(\mathfrak{P})$における$\mathrm{Frob}_q$の固定体は$\operatorname{Fix}_{\kappa(\mathfrak{P})}(\mathrm{Frob}_q) = \kappa(\mathfrak{p})$であり、いま$\overline{z} \notin \kappa(\mathfrak{p})$ゆえ$\overline{z}^q \ne \overline{z}$でなければならない。体$\kappa(\mathfrak{P})$上の$2$次多項式$\overline{P}(T)$は高々$2$個の根しか持たないため（<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)）、$\overline{P}(T)$の根の集合はちょうど$\{\overline{z},\, \overline{\tau}_E(\overline{z})\}$の$2$元であり、$\overline{z}^q \ne \overline{z}$から$\overline{\tau}_E(\overline{z}) = \overline{z}^q = \overline{z}^{\mathrm{N}\mathfrak{p}}$が確定する。$\blacksquare$

::: margin mn-43-10 | 標数 $2$ の分離性 | 標数二の場合も含めて確かめよう
標数$2$の無限体（たとえば$\mathbb{F}_2(T)$）上では、既約$2$次式$X^2 - T$が分解体で重根$(\sqrt{T})^2$を持ち分離的でないことが起こります。これに対し基礎体$\kappa(\mathfrak{p})$は有限体なので必ず完全体（$x \mapsto x^2$が全単射）となり、$X^2 - \overline{n}_0$は必ず$\kappa(\mathfrak{p})$内に根を持ってしまうため、非自明拡大の元$\overline{z}$の最小多項式は重根になり得ません。
:::

標数$2$での$q = 2$と$q = 4$の違いを、$2$つの具体例で目の当たりにしておこう。
- **$q = 2$ の例（$E/F = \mathbb{Q}(\sqrt{-3})/\mathbb{Q},\ \mathfrak{p} = 2\mathbb{Z}$）**：$\mathcal{O}_E = \mathbb{Z}[\omega]$（$\omega = \frac{1 + \sqrt{-3}}{2},\ \omega^2 - \omega + 1 = 0$）において$2\mathcal{O}_E$は素イデアル（$q = \mathrm{N}(2\mathbb{Z}) = 2$）であり、$\kappa(2\mathcal{O}_E) = \mathbb{F}_4$である。$\tau_E(\omega) = 1 - \omega$を法$2$で還元すると$\overline{\tau}_E(\overline{\omega}) = 1 + \overline{\omega} = \overline{\omega}^2$（$\overline{\omega}^2 + \overline{\omega} + 1 = 0$より）となり、確かに$q = 2$乗写像になる。
- **$q = 4$ の例（$E/F = \mathbb{Q}(e(1/5))/\mathbb{Q}(\sqrt{5}),\ \mathfrak{p} = 2\mathcal{O}_F$）**：$\mathcal{O}_F = \mathbb{Z}\bigl[\frac{1 + \sqrt{5}}{2}\bigr]$（$D = 5 \equiv 5 \pmod 8$）では定理 43.2 より$2\mathcal{O}_F$が素イデアルで不活性ゆえ、$q = \mathrm{N}(2\mathcal{O}_F) = 4$である。さらに<!--ref:cm-fields-inert-primes#sec-43-3|§{n}.3-->[§43.3](#sec-43-3)<!--/ref-->で見た通り$2\mathcal{O}_E$も素イデアル（$\mathrm{N}(2\mathcal{O}_E) = 16$）ゆえ、$\mathfrak{p} = 2\mathcal{O}_F$は$E/F$で相対不活性である。剰余体$\kappa(2\mathcal{O}_E) \cong \mathbb{F}_{16}$上で$u := \overline{e(1/5)}$に$\overline{\tau}_E$を施すと$\overline{\tau}_E(u) = u^{-1} = u^4$（$u^5 = 1$より）となり、素体の$p = 2$乗（$u^2 \ne u^4$）ではなくまさに**$q = \mathrm{N}\mathfrak{p} = 4$乗フロベニウス**として作用する。

---

### 素数 $d \equiv 7 \pmod 8$ の虚$2$次体、補助法 $18480 \mid q_0$ と具体例 $d = 9239$

ここで<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->と本節の主題を結びつけよう。次の命題は、後の第VII部で使う虚$2$次体$\mathbb{Q}(\sqrt{-d})$において「補助法$q_0$を割る素数はすべて分解させつつ、残りの素数の中から無数の不活性素数を供給する」ための算術的仕掛けである。

<a id="prop-43-2"></a>
> **命題 43.2（無条件：素数 $d \equiv 7 \pmod 8$ の虚$2$次体と補助法 $18480 \mid q_0$ の分解条件）**
>
> 1. **素数 $d \equiv 7 \pmod 8$ の虚$2$次体における全素数の分解法則**
>    $d \equiv 7 \pmod 8$を満たす素数$d$に対し、$K = \mathbb{Q}(\sqrt{-d})$は基本判別式$\Delta = -d \equiv 1 \pmod 8$を持つ虚$2$次体（$\mathbb{Q}$上のCM体）であり、定義 43.2 の$\chi_{-d}$は<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->の原始実奇ディリクレ指標$\chi_{-d}(n) = \left(\frac{n}{d}\right)$と一致する。とくに素数$p$の分解は次の法則に従う。
>    - $p = 2$：$\chi_{-d}(2) = \left(\frac{2}{d}\right) = +1$ゆえ、$2$は$K$で分解する。
>    - $p = d$：$\chi_{-d}(d) = 0$ゆえ、$d$は$K$で分岐する唯一の素数である。
>    - 奇素数$p \notin \{2, d\}$：$\chi_{-d}(p) = \left(\frac{-d}{p}\right) = \left(\frac{p}{d}\right)$であり、$\left(\frac{p}{d}\right) = +1$のとき分解、$\left(\frac{p}{d}\right) = -1$のとき不活性である。
> 2. **補助法 $18480 \mid q_0$ と合同条件 $d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$**
>    $18480 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$の任意の正の倍数$q_0 \in \mathbb{N}$（$18480 \mid q_0$）に対して、合同条件
>
>    $$
>    d \equiv \frac{q_0}{2} - 1 \pmod{q_0}
>    $$
>
>    を満たす素数$d$をとる。このとき自動的に$d \equiv 7 \pmod 8$が成り立ち、さらに**$q_0$を割り切るすべての素数$p \mid q_0$（とくに$2, 3, 5, 7, 11$）は$K = \mathbb{Q}(\sqrt{-d})$において分解する**。

**証明.** **(1)** $-d \equiv -7 \equiv 1 \pmod 8$（とくに$\equiv 1 \pmod 4$）かつ$d$は素数ゆえ無平方であるから、基本判別式は$\Delta = -d$である。よって定理 43.2 と定義 43.2 を適用すれば、$\chi_{-d}(2) = +1$、$\chi_{-d}(d) = 0$、および奇素数$p \ne d$で$\chi_{-d}(p) = \left(\frac{-d}{p}\right)$が得られる。これは<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->（平方剰余の相互法則から$\chi_{-d}(2) = 1$および$\left(\frac{-d}{p}\right) = \left(\frac{p}{d}\right)$）の指標と全素数（したがって全自然数）で一致する。

**(2)** $18480 = 16 \cdot 1155$が$q_0$を割るため$16 \mid q_0$であり、$\frac{q_0}{2}$は$8$の倍数である。よって$d \equiv \frac{q_0}{2} - 1 \equiv -1 \equiv 7 \pmod 8$が従い、(1)より$p = 2$は分解する。さらに$q_0$を割る任意の奇素数$p \mid q_0$をとると、$p$は奇数ゆえ$p \mid \frac{q_0}{2}$である。したがって$d \equiv -1 \pmod p$、すなわち

$$
-d \equiv 1 \pmod p
$$

が成り立つ。$p \nmid d$ゆえ$p \ne d$であり、$\chi_{-d}(p) = \left(\frac{-d}{p}\right) = \left(\frac{1}{p}\right) = +1$となるため、定理 43.2 (1)より$p$は$\mathbb{Q}(\sqrt{-d})$で分解する。$\blacksquare$

実際の数で手計算を確かめておこう。最小の補助法$q_0 = 18480$に対して、合同類$\frac{q_0}{2} - 1 \pmod{q_0}$における最小の正整数は

$$
d = \frac{18480}{2} - 1 = 9239
$$

である。この$9239$が素数であることを、$\lfloor\sqrt{9239}\rfloor = 96$以下のすべての素数（$24$個）による試し割りで検証しよう。
- $9240 = 2^3 \cdot 3 \cdot 5 \cdot 7 \cdot 11$ゆえ、$p \in \{2, 3, 5, 7, 11\}$に対して$9239 \equiv -1 \not\equiv 0 \pmod p$。
- 続く$13$から$89$までの$19$素数では次の通りすべて非零余りが出る：$9239 = 13 \cdot 710 + 9 = 17 \cdot 543 + 8 = 19 \cdot 486 + 5 = 23 \cdot 401 + 16 = 29 \cdot 318 + 17 = 31 \cdot 298 + 1 = 37 \cdot 249 + 26 = 41 \cdot 225 + 14 = 43 \cdot 214 + 37 = 47 \cdot 196 + 27 = 53 \cdot 174 + 17 = 59 \cdot 156 + 35 = 61 \cdot 151 + 28 = 67 \cdot 137 + 60 = 71 \cdot 130 + 9 = 73 \cdot 126 + 41 = 79 \cdot 116 + 75 = 83 \cdot 111 + 26 = 89 \cdot 103 + 72$。

よって$d = 9239$は確かに素数であり、$9239 \equiv 7 \pmod 8$を満たす。$K = \mathbb{Q}(\sqrt{-9239})$において小さい素数たちの分解・不活性を命題 43.2 (1)と<!--ref:gauss-sums-functional-eq#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->（相互法則）で検算すると：
- **$p = 2, 3, 5, 7, 11$**：命題 43.2 (2)よりすべて分解（$\chi_{-9239}(p) = +1$）。
- **$p = 13, 17$**：$-9239 \equiv -9 \equiv 4 = 2^2 \pmod{13}$および$-9239 \equiv -8 \equiv 9 = 3^2 \pmod{17}$より、$\chi_{-9239}(13) = \chi_{-9239}(17) = +1$（分解）。
- **$p = 19$**：$-9239 \equiv -5 \pmod{19}$ゆえ$\left(\frac{-5}{19}\right) = (-1)\left(\frac{19}{5}\right) = -\left(\frac{4}{5}\right) = -1$（**不活性**）。
- **$p = 23$**：$-9239 \equiv -16 \equiv 7 \pmod{23}$ゆえ$\left(\frac{7}{23}\right) = -\left(\frac{23}{7}\right) = -\left(\frac{2}{7}\right) = -1$（**不活性**）。
- **$p = 29$**：$-9239 \equiv -17 \equiv 12 \pmod{29}$ゆえ$\left(\frac{12}{29}\right) = \left(\frac{3}{29}\right) = \left(\frac{29}{3}\right) = \left(\frac{2}{3}\right) = -1$（**不活性**）。
- **$p = 31$**：$-9239 \equiv -1 \pmod{31}$かつ$31 \equiv 3 \pmod 4$ゆえ$\left(\frac{-1}{31}\right) = -1$（**不活性**）。

このように$2, 3, 5, 7, 11$は分解し、$19, 23, 29, 31$はすべて不活性になる。

ただしここで、固定の具体例$d = 9239$と一般の証明におけるパラメータ依存を混同しないよう切り分ける必要がある<!--mn:mn-43-11-->。<!--ref:dirichlet-grh#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->・<!--ref:dirichlet-grh#cor-41-1|系 {n}.1-->[系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->および第VII部の[`[Ser26]`](../references/bibliography.md#bib-ser26)経路（<!--ch:main-inequality-->[第56章](../outline.md#ch-main-inequality)<!--/ch-->）では、与えられた法$q'$と$\beta \in (\frac{1}{2}, 1)$等に応じて補助法$q_0 = 18480 q'$を選び、零点密度評価から合同類$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$の中から条件を満たす大きな素数$d$を取り出す（つまり$d$は目標パラメータに依存して選ばれる変数であり、$d = 9239$という固定の$1$例だけで証明が閉じるわけではない）。

::: margin mn-43-11 | 具体例と証明構造の区別 | パラメータ依存を混同しないよう切り分ける必要がある
$d = 9239$は、命題 43.2 (2)の合同条件を満たす最小の素数を手で確かめるための固定例です。一般証明で使う素数$d$は、目標とする$\beta$や$L$関数の法$q'$に応じて零点密度評価から選ばれるため、$x$やパラメータから独立した定数とは性質が異なります。
:::

::: tip ここを覚えておこう（後の章への伏線）：大域の舞台と局所の役割分担
本章で整えた「不活性素数・分解素数・CM体」は、続く第VI部・第VII部で大域と局所の$2$つの層に分かれて働きます（以下は後続章の見取り図であり、具体的な証明は各章で行います）。

1. **大域（ゼータ関数とエルミート格子）**
   次章（<!--ch:dedekind-hecke-->[第44章](../outline.md#ch-dedekind-hecke)<!--/ch-->）では、定理 43.2 の$3$形態を局所オイラー因子として掛け合わせることで、$2$次体のデデキントゼータ関数が$\zeta_{\mathbb{Q}(\sqrt{D})}(s) = \zeta(s)L(s, \chi_\Delta)$と分解することを証明します。また虚$2$次体（とくに$d \equiv 7 \pmod 8$の$\mathbb{Q}(\sqrt{-d})$）やCM体は、<!--ch:hermitian-lattices-->[第47章](../outline.md#ch-hermitian-lattices)<!--/ch-->でエルミート格子と総定値ユニタリ群を定義する大域的な基礎体・拡大体となります。
2. **局所（分解素数によるレベル整合と不活性素数による高い可除性）**
   <!--ch:behrend-iwasawa-tower-->[第50章](../outline.md#ch-behrend-iwasawa-tower)<!--/ch-->・<!--ch:main-inequality-->[第56章](../outline.md#ch-main-inequality)<!--/ch-->で補助法$18480 \mid q_0$の条件を使う際、$q_0$を割る素数（$2, 3, 5, 7, 11$等）が$\mathbb{Q}(\sqrt{-d})$で分解することはレベル条件との非干渉に効きます。一方、$\chi_{-d}(p) = -1$となる**不活性素数**（そこでは定数係数やテータ核のノルムが偶数冪や$\mathrm{N}\mathfrak{p} = p^2$を運び、定理 43.4 の$\mathrm{N}\mathfrak{p}$乗フロベニウス対合が働く）は、<!--ch:cm-theta-behrend-->[第49章](../outline.md#ch-cm-theta-behrend)<!--/ch-->で適切な正規化と条件のもとでCMテータ関数の原点高階微分に高い素数べき可除性（有限体上のステパノフ法におけるハッセ微分の重複度に相当する役割）をもたらす鍵になります。
:::

---

<a id="sec-43-5"></a>
## §43.5 演習問題

---

<a id="col-43-01"></a>
::: info 章末余白コラム：虚数乗法の格子とCM体への広がり
- **虚$2$次体の格子が持つ「余分な掛け算」**
  複素平面$\mathbb{C}$の中に正方形の格子$\Lambda = \mathbb{Z}[i] = \mathbb{Z} \cdot 1 \oplus \mathbb{Z} \cdot i$を思い浮かべよう。任意の格子に対して整数$n \in \mathbb{Z}$を掛ければ$n\Lambda \subseteq \Lambda$となるのは当たり前だが、$\mathbb{Z}[i]$では虚数単位$i$を掛けて$90^\circ$回転させても$i\Lambda = \Lambda$、さらには$(2 + i)\Lambda \subseteq \Lambda$のように、**実数ではない複素数による掛け算でも格子が自分自身の中に写る**。同様に$\mathbb{Z}\bigl[\frac{1 + \sqrt{-3}}{2}\bigr]$は正三角形の格子であり、$60^\circ$回転の掛け算で自分自身を保つ。

  楕円関数や楕円曲線の周期格子としてこのような対称性を持つ現象は古くから**虚数乗法**（complex multiplication, 略して CM）と呼ばれ、$\mathbb{Z}[i]$の$i$倍のような特別な自己準同型環を持つ対象が数論の深い不変量を担うことが知られていた。

- **1955年頃の志村五郎・谷山豊による高次元化と今後の展望**
  $1$次元の楕円曲線に対応する虚$2$次体を超え、高次元のアーベル多様体における虚数乗法を体系的に切り開いたのが、1955年頃における**志村五郎**（Goro Shimura）と**谷山豊**（Yutaka Taniyama）の研究である（[`[CMHist]`](../references/bibliography.md#bib-cmhist), p. 1）。そこでは、総実体$F$上の総虚$2$次拡大体$E$（本編で定義したCM体）とその内在的複素共役が、高次元格子の「余分な掛け算」と複素構造を統べる基礎舞台として現れる。

  本編<!--ref:cm-fields-inert-primes#prop-43-1|§{n}.3 命題 {n}.1-->[§43.3 命題 43.1](#prop-43-1)<!--/ref-->で見た通り、CM体$E$ではすべての複素埋め込みに対して内在的複素共役$\tau_E$が同じ意味で複素共役として働き、固定体$E^+ = F$はすべての埋め込み先で実数体$\mathbb{R}$に入る。この大域的な剛性のおかげで、$E$上のエルミート形式がすべての実素点で同時に正定値となる「総定値エルミート格子」や有限次元の保型形式空間を曖昧さなく組み立てることができ、続く章で格子テータ関数と不活性素数が結びつく舞台が整うことになる。
:::
