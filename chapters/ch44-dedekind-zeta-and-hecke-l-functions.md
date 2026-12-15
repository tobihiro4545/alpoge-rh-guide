# 第<!--chnum:dedekind-hecke-->44<!--/chnum-->章 数体が奏でるゼータの仲間たち——デデキントゼータ関数とヘッケ$L$関数

<!--ch:number-fields-->[第42章](./ch42-number-fields-and-inert-primes.md)<!--/ch-->と<!--ch:cm-fields-inert-primes-->[第43章](./ch43-cm-fields-and-inert-primes.md)<!--/ch-->では、代数体$K$の整数環$\mathcal{O}_K$において元の素因数分解が破綻しても素イデアル分解の一意性が保たれること、さらに有理素数$p$が$\mathcal{O}_K$内で「分解・不活性・分岐」のいずれかの運命を辿ることを確かめた。

この素イデアルの算術が整った今、有理数体$\mathbb{Q}$のゼータ関数$\zeta(s)$とディリクレ$L$関数$L(s, \chi)$を、一般の代数体$K$へ拡張する舞台が揃った。本章の主題は、$\mathcal{O}_K$の非零整イデアルを数え上げる**デデキントゼータ関数**$\zeta_K(s)$と、イデアル上の一般化指標である**ヘッケ量指標**および**ヘッケ$L$関数**$L(s, \psi_{\mathrm{H}})$を確立することにある。

本章では<!--ref:dedekind-hecke#sec-44-1|§{n}.1-->[§44.1](#sec-44-1)<!--/ref-->で$\zeta_K(s)$の絶対収束と素イデアル・オイラー積を証明し、続く<!--ref:dedekind-hecke#sec-44-2|§{n}.2-->[§44.2](#sec-44-2)<!--/ref-->で$2$次体の二次指標$\chi_\Delta$の原始性を素因数$2$も含めて構成したうえで、分解公式$\zeta_{\mathbb{Q}(\sqrt{D})}(s) = \zeta(s)L(s, \chi_\Delta)$を証明する。

後半の<!--ref:dedekind-hecke#sec-44-3|§{n}.3-->[§44.3](#sec-44-3)<!--/ref-->で無限型を持つヘッケ量指標を導入してガウス数体$\mathbb{Q}(i)$の無限位数例を計算し、<!--ref:dedekind-hecke#sec-44-4|§{n}.4-->[§44.4](#sec-44-4)<!--/ref-->でヘッケ$L$関数のオイラー積と完備化・関数等式（引用）および虚$2$次体での定数検算を扱う。第VII部の<!--ch:arithmetic-lower-bound-->[第55章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->では、このヘッケ$L$関数の特殊値がグラム行列式の算術的下界を支える役割を担うことになる。

---

<a id="sec-44-1"></a>
## §44.1 デデキントゼータ関数と素イデアル・オイラー積

::: prereq
### ディリクレ級数の正則性・オイラー積と無限積の絶対収束 | <!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->・<!--ref:infinite-products#thm-10-1|第{n}章 §{n}.1 定理 {n}.1-->[第10章 §10.1 定理 10.1](./ch10-infinite-products-and-sine.md#thm-10-1)<!--/ref-->
ディリクレ級数の絶対収束半平面における正則性・オイラー積表示、および正則関数の無限積の絶対・広義一様収束判定法。

### 代数体のノルム・単元と$2$次体の整数環 | <!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->・<!--ref:number-fields#thm-42-1|定理 {n}.1-->[定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->
乗法行列の行列式による代数体ノルム$\mathrm{N}_{K/\mathbb{Q}}(\alpha)$、単元のノルム$\pm 1$条件、および$2$次体$\mathbb{Q}(\sqrt{D})$の整数環$\mathcal{O}_K$。

### 素イデアル一意分解と絶対ノルムの乗法性 | <!--ref:number-fields#def-42-5|第{n}章 定義 {n}.5-->[第42章 定義 42.5](./ch42-number-fields-and-inert-primes.md#def-42-5)<!--/ref-->・<!--ref:number-fields#thm-42-2|定理 {n}.2-->[定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->
デデキント環における非零整イデアルの素イデアル一意分解、絶対ノルム$\mathrm{N}(\mathfrak{a}) = \#(\mathcal{O}_K/\mathfrak{a})$の乗法性、および単項イデアルのノルム公式$\mathrm{N}(\alpha\mathcal{O}_K) = \lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert$。

### 有理素数の素イデアル分解と拡大次数の基本等式 | <!--ref:cm-fields-inert-primes#def-43-1|第{n}章 定義 {n}.1-->[第43章 定義 43.1](./ch43-cm-fields-and-inert-primes.md#def-43-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-1|定理 {n}.1-->[定理 43.1](./ch43-cm-fields-and-inert-primes.md#thm-43-1)<!--/ref-->
有理素数$p$が生成するイデアルの分解$p\mathcal{O}_K = \prod_{i=1}^g \mathfrak{p}_i^{e_i}$における分岐指数$e_i$・剰余次数$f_i$・分解数$g$、および基本等式$\sum_{i=1}^g e_i f_i = [K : \mathbb{Q}]$。
:::

リーマンゼータ関数$\zeta(s) = \sum_{n=1}^\infty n^{-s}$は、正の整数$n \in \mathbb{N}$をその大きさ$n$で重みづけて足し合わせた級数である。これを代数体$K$の整数環$\mathcal{O}_K$へ移すとき、整数の代わりに何を数え上げ、大きさとして何をとればよいだろうか。

素朴には整数環の元$\alpha \in \mathcal{O}_K \setminus \{0\}$を絶対ノルム$\lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert$で数えたくなるが、そこには$2$つの障害がある。第$1$に、元$\alpha$に単元$u \in \mathcal{O}_K^\times$を掛けても同じ生成関係になり、特に実$2$次体$\mathbb{Q}(\sqrt{2})$のように単元が無限個ある体では同じノルムの元が無限に現れて級数が発散する。第$2$に、<!--ch:number-fields-->[第42章](./ch42-number-fields-and-inert-primes.md)<!--/ch-->で見た$\mathbb{Z}[\sqrt{-5}]$のように、素イデアルが単項イデアルにならない体では元だけを数えるとオイラー積が失われる。

これらを同時に解消するのが、元の集合ではなく**非零整イデアル**$\mathfrak{a} \subseteq \mathcal{O}_K$全体（単項イデアルも非単項イデアルも含む）を絶対ノルム$\mathrm{N}(\mathfrak{a}) := \#(\mathcal{O}_K/\mathfrak{a})$で数える考え方である。まず章全体を通じて道案内となるガウス数体$K = \mathbb{Q}(i)$（$D = -1,\ \Delta = -4$、整数環$\mathcal{O}_K = \mathbb{Z}[i]$）で、単項イデアルの個数と$2$平方和の個数$r_2(n)$の対応を手計算で確かめよう。

ガウス整数$\alpha = x + iy \in \mathbb{Z}[i]$（$x, y \in \mathbb{Z}$）に対し、基底$\{1, i\}$に関する乗法写像$\beta \mapsto \alpha\beta$の表現行列と行列式は

$$
\begin{aligned}
M_\alpha &= \begin{pmatrix} x & -y \\ y & x \end{pmatrix}, \\
\mathrm{N}_{K/\mathbb{Q}}(\alpha) &= \det M_\alpha = x^2 + y^2
\end{aligned}
$$

となる。したがって<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (3)の公式$\mathrm{N}(\alpha\mathcal{O}_K) = \lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert$より、単項イデアル$(x + iy) := (x + iy)\mathbb{Z}[i]$の絶対ノルムは$x^2 + y^2$に等しい。

他方、$\mathbb{Z}[i]$はすべてのイデアルが単項になるユークリッド整域であり、単元倍の違いを除いた単項イデアルの個数<!--mn:mn-44-1-->は単元群の大きさ$4$で割った$\frac{1}{4}r_2(n)$に一致する。

::: margin mn-44-1 | 元とイデアルの対比 | 単元倍の違いを除いた単項イデアルの個数
整数環$\mathbb{Z}$でも$\pm n$は同じ単項イデアル$n\mathbb{Z}$を生成し、単元群$\mathbb{Z}^\times = \{\pm 1\}$の位数$2$で割って正整数$n \ge 1$だけを取り出したものがリーマンゼータ関数$\zeta(s)$です。$\mathbb{Z}[i]$では単元が$\{\pm 1, \pm i\}$の$4$個あるため、$x^2 + y^2 = n$の整数解の個数$r_2(n)$を$4$で割ったものが絶対ノルム$n$のイデアル個数になります。
:::

<a id="lem-44-1"></a>
> **補題 44.1（ガウス整数環$\mathbb{Z}[i]$のユークリッド除法・単項イデアル性と二平方和計数）**
> ガウス数体$K = \mathbb{Q}(i)$とその整数環$\mathcal{O}_K = \mathbb{Z}[i]$について、次が成り立つ。
>
> 1. **ユークリッド除法と全イデアルの単項性**
>    任意の$\alpha, \beta \in \mathbb{Z}[i]$（$\beta \ne 0$）に対して、$\alpha = \beta\gamma + \rho$かつ$\mathrm{N}_{K/\mathbb{Q}}(\rho) \le \frac{1}{2}\mathrm{N}_{K/\mathbb{Q}}(\beta) < \mathrm{N}_{K/\mathbb{Q}}(\beta)$を満たす$\gamma, \rho \in \mathbb{Z}[i]$が存在する。とくに$\mathbb{Z}[i]$のすべての非零イデアル$\mathfrak{a} \subseteq \mathbb{Z}[i]$は単項イデアル$\mathfrak{a} = \alpha\mathbb{Z}[i]$である。
> 2. **単元群・$1$の冪根と二平方和によるイデアル計数**
>    $\mathbb{Z}[i]$の単元群は$\mathbb{Z}[i]^\times = \{1, -1, i, -i\}$であり、さらに$\mathbb{Q}(i)$に属する$1$の冪根（ある$m \in \mathbb{N}$で$\zeta^m = 1$となる$\zeta \in \mathbb{Q}(i)$）も$\{1, -1, i, -i\}$に限られる。各$n \in \mathbb{N}$に対し$r_2(n) := \#\{(x, y) \in \mathbb{Z}^2 : x^2 + y^2 = n\}$とおくと、絶対ノルム$n$の$\mathbb{Z}[i]$の非零イデアルの個数$a_{\mathbb{Q}(i)}(n)$は
>
>    $$
>    a_{\mathbb{Q}(i)}(n) = \frac{r_2(n)}{4}
>    $$
>
>    に等しい。

**証明.** **(1)** $\mathbb{Q}(i)$において商$\frac{\alpha}{\beta} = u + iv$（$u, v \in \mathbb{Q}$）をとる。実数軸上で$u, v$それぞれに最も近い整数$x, y \in \mathbb{Z}$を選べば$\lvert u - x\rvert \le \frac{1}{2}$かつ$\lvert v - y\rvert \le \frac{1}{2}$となる。そこで$\gamma := x + iy \in \mathbb{Z}[i]$および$\rho := \alpha - \beta\gamma \in \mathbb{Z}[i]$とおくと、$\mathrm{N}_{K/\mathbb{Q}}$の乗法性から

$$
\begin{aligned}
\mathrm{N}_{K/\mathbb{Q}}(\rho)
&= \mathrm{N}_{K/\mathbb{Q}}\!\left(\beta\left(\frac{\alpha}{\beta} - \gamma\right)\right) \\
&= \mathrm{N}_{K/\mathbb{Q}}(\beta)\bigl((u - x)^2 + (v - y)^2\bigr) \\
&\le \left(\frac{1}{4} + \frac{1}{4}\right)\mathrm{N}_{K/\mathbb{Q}}(\beta)
= \frac{1}{2}\mathrm{N}_{K/\mathbb{Q}}(\beta)
\end{aligned}
$$

が得られる（$\beta \ne 0$より$\mathrm{N}_{K/\mathbb{Q}}(\beta) \ge 1$ゆえ真に小さい）。

次に$\mathfrak{a} \subseteq \mathbb{Z}[i]$を非零イデアルとする。非空集合$\{\mathrm{N}_{K/\mathbb{Q}}(\beta) : \beta \in \mathfrak{a} \setminus \{0\}\} \subseteq \mathbb{N}$の最小値を与える元$\beta_0 \in \mathfrak{a} \setminus \{0\}$をとる。任意の$\alpha \in \mathfrak{a}$を$\alpha = \beta_0\gamma + \rho$（$\mathrm{N}_{K/\mathbb{Q}}(\rho) < \mathrm{N}_{K/\mathbb{Q}}(\beta_0)$）と割ると、$\rho = \alpha - \beta_0\gamma \in \mathfrak{a}$となるため最小性より$\rho = 0$、すなわち$\alpha = \beta_0\gamma \in \beta_0\mathbb{Z}[i]$である。よって$\mathfrak{a} = \beta_0\mathbb{Z}[i]$となる。

**(2)** <!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->より$x + iy \in \mathbb{Z}[i]^\times \iff x^2 + y^2 = \pm 1$であり、$x^2 + y^2 \ge 0$ゆえ$(x, y) \in \{(\pm 1, 0), (0, \pm 1)\}$すなわち$\mathbb{Z}[i]^\times = \{1, -1, i, -i\}$に限られる。また$\zeta \in \mathbb{Q}(i)$が$\zeta^m = 1$（$m \in \mathbb{N}$）を満たすならば、モニック整数係数多項式$X^m - 1$の根であるから<!--ref:number-fields#def-42-1|第{n}章 定義 {n}.1-->[第42章 定義 42.1](./ch42-number-fields-and-inert-primes.md#def-42-1)<!--/ref-->により代数的整数$\zeta \in \mathcal{O}_{\mathbb{Q}(i)} = \mathbb{Z}[i]$であり、$\zeta \cdot \zeta^{m-1} = 1$より単元$\zeta \in \mathbb{Z}[i]^\times = \{1, -1, i, -i\}$である。

(1)より絶対ノルム$n$の非零イデアル$\mathfrak{a}$は必ず単項イデアル$(x + iy)$（$x^2 + y^2 = n$）の形に書ける。$\alpha\mathbb{Z}[i] = \alpha'\mathbb{Z}[i]$（$\alpha, \alpha' \ne 0$）となるのは$\alpha' = u\alpha$なる$u \in \mathbb{Z}[i]^\times$が存在するときに限られ、単元群の位数は$4$かつ$\alpha \ne 0$に対して$u \mapsto u\alpha$は単射であるから、各イデアル$\mathfrak{a}$はちょうど$4$個の解$(x, y) \in \mathbb{Z}^2$（$x^2 + y^2 = n$）に対応する。よって$a_{\mathbb{Q}(i)}(n) = \frac{1}{4}r_2(n)$である。$\blacksquare$

補題 44.1 (2)を用いて、小さな整数$n = 1, 2, 3, 4, 5$の$a_{\mathbb{Q}(i)}(n)$とイデアルを直接書き出してみよう。

- **$n = 1$**：$(x, y) = (\pm 1, 0), (0, \pm 1)$の$4$組ゆえ$a_{\mathbb{Q}(i)}(1) = 1$（単位イデアル$\mathbb{Z}[i]$）。
- **$n = 2$**：$(x, y) = (\pm 1, \pm 1)$の$4$組ゆえ$a_{\mathbb{Q}(i)}(2) = 1$。実際$1 - i = -i(1 + i)$より$(1 + i) = (1 - i)$と一致し、$2\mathbb{Z}[i] = (1 + i)^2$と分岐する。
- **$n = 3$**：$x^2 + y^2 = 3$に整数解がないため$a_{\mathbb{Q}(i)}(3) = 0$（$p = 3$は不活性で素イデアル$(3)$のノルムは$9$）。
- **$n = 4$**：$(x, y) = (\pm 2, 0), (0, \pm 2)$の$4$組ゆえ$a_{\mathbb{Q}(i)}(4) = 1$（イデアルは$(2) = (1 + i)^2$のみ）。
- **$n = 5$**：$(x, y) = (\pm 2, \pm 1), (\pm 1, \pm 2)$の$8$組ゆえ$a_{\mathbb{Q}(i)}(5) = 2$。実際$(2 + i)/(2 - i) = (3 + 4i)/5 \notin \mathbb{Z}[i]$ゆえ$(2 + i)$と$(2 - i)$は相異なる$2$つの共役素イデアルであり、$5\mathbb{Z}[i] = (2 + i)(2 - i)$と分解する。

では一般の代数体$K$（拡大次数$m := [K : \mathbb{Q}] \in \mathbb{N}$）ではどうだろうか。各$n \in \mathbb{N}$に対し絶対ノルム$n$の非零整イデアルの個数$a_K(n)$が本当に有限になるかを確認しよう。

まず$\mathcal{O}_K$の任意の非零素イデアル$\mathfrak{p}$をとると、剰余環$\mathcal{O}_K/\mathfrak{p}$は有限体であり位数$N_0 := \mathrm{N}(\mathfrak{p}) = \#(\mathcal{O}_K/\mathfrak{p}) \ge 2$を持つから、$N_0 \cdot 1_{\mathcal{O}_K} \in \mathfrak{p}$すなわち$\mathfrak{p} \cap \mathbb{Z} \ne \{0\}$である。$\mathfrak{p}$が素イデアルなので$\mathfrak{p} \cap \mathbb{Z}$は$\mathbb{Z}$の非零素イデアルとなり、一意な有理素数$p \in \mathcal{P}$が存在して$\mathfrak{p} \cap \mathbb{Z} = p\mathbb{Z}$、したがって$\mathfrak{p} \mid p\mathcal{O}_K$（かつ$\mathrm{N}(\mathfrak{p}) = p^{f_{\mathfrak{p}}}$、$1 \le f_{\mathfrak{p}} \le m$）が成り立つ。

すると各$n \in \mathbb{N}$について、$\mathrm{N}(\mathfrak{a}) = n$を満たす非零整イデアル$\mathfrak{a}$を$\mathfrak{a} = \prod_i \mathfrak{p}_i^{k_i}$と素イデアル分解すると、絶対ノルムの乗法性（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (2)）から各$\mathfrak{p}_i$のノルム$p_i^{f_i}$は$n$を割り切る。よって$\mathfrak{p}_i$は$n$の素因子$p \mid n$の上に載る高々$g_p \le m$個の素イデアルに限られ、指数$k_i$も$\nu_p(n)$以下であるから、$a_K(n) < \infty$が直ちに従う（とくに$a_K(1) = 1$）。

<a id="def-44-1"></a>
> **定義 44.1（デデキントゼータ関数$\zeta_K(s)$）**
> 代数体$K$とその整数環$\mathcal{O}_K$に対し、絶対収束する領域（直後の<!--ref:dedekind-hecke#thm-44-1|定理 {n}.1-->[定理 44.1](#thm-44-1)<!--/ref-->で$\operatorname{Re}(s) > 1$であることを示す）において、すべての非零整イデアル$\mathfrak{a} \subseteq \mathcal{O}_K$を走る級数
>
> $$
> \zeta_K(s) := \sum_{\substack{\mathfrak{a} \subseteq \mathcal{O}_K \\ \mathfrak{a} \ne (0)}} \frac{1}{\mathrm{N}(\mathfrak{a})^s}
> = \sum_{n=1}^\infty \frac{a_K(n)}{n^s}
> $$
>
> を$K$の**デデキントゼータ関数**（Dedekind zeta function）という。ここで$a_K(n) := \#\{\mathfrak{a} \subseteq \mathcal{O}_K : \mathfrak{a} \ne (0),\ \mathrm{N}(\mathfrak{a}) = n\}$である（$K = \mathbb{Q}$のとき$a_{\mathbb{Q}}(n) = 1$であり$\zeta_{\mathbb{Q}}(s) = \zeta(s)$となる）。

<a id="thm-44-1"></a>
> **定理 44.1（デデキントゼータ関数の絶対収束・正則性と素イデアル・オイラー積）**
> 拡大次数$m := [K : \mathbb{Q}]$の代数体$K$に対して次が成り立つ。
>
> 1. **局所因子の上界と$\operatorname{Re}(s) > 1$での絶対・広義一様収束**
>    任意の有理素数$p \in \mathcal{P}$と実数$\sigma > 1$に対して、$p\mathcal{O}_K$を割り切る素イデアル$\mathfrak{p}$にわたる有限積は
>
>    $$
>    \prod_{\mathfrak{p} \mid p\mathcal{O}_K} \left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^\sigma}\right)^{-1}
>    \le \left(1 - \frac{1}{p^\sigma}\right)^{-m}
>    $$
>
>    を満たし、すべての$N \in \mathbb{N}$に対して$\sum_{n=1}^N a_K(n)n^{-\sigma} \le \zeta(\sigma)^m < \infty$が成り立つ。したがって級数$\sum_{n=1}^\infty a_K(n)n^{-s}$は$\operatorname{Re}(s) > 1$上で絶対かつ広義一様収束し、正則関数$\zeta_K(s)$を定める。
> 2. **素イデアル・オイラー積と無零点性**
>    $\operatorname{Re}(s) > 1$上で次の素イデアルにわたるオイラー積
>
>    $$
>    \zeta_K(s)
>    = \prod_{\mathfrak{p}} \left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1}
>    = \prod_{p \in \mathcal{P}} \prod_{\mathfrak{p} \mid p\mathcal{O}_K} \left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1}
>    $$
>
>    が絶対かつ広義一様収束し、すべての$\operatorname{Re}(s) > 1$で$\zeta_K(s) \ne 0$が成り立つ。

**証明.** **(1)** 有理素数$p \in \mathcal{P}$に対して$p\mathcal{O}_K = \prod_{i=1}^{g_p} \mathfrak{p}_i^{e_i}$（各剰余次数$f_i \ge 1$、$\mathrm{N}(\mathfrak{p}_i) = p^{f_i}$）と分解すると、<!--ref:cm-fields-inert-primes#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-cm-fields-and-inert-primes.md#thm-43-1)<!--/ref--> (1)より$\sum_{i=1}^{g_p} e_i f_i = m$、とくに$e_i \ge 1$かつ$f_i \ge 1$より分解数も$g_p \le m$である。実数$\sigma > 1$では$0 < p^{-f_i\sigma} \le p^{-\sigma} < 1$であるから、各$i$について$(1 - p^{-f_i\sigma})^{-1} \le (1 - p^{-\sigma})^{-1}$が成り立ち、したがって

$$
\begin{aligned}
\prod_{\mathfrak{p} \mid p\mathcal{O}_K} \left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^\sigma}\right)^{-1}
&= \prod_{i=1}^{g_p} \left(1 - \frac{1}{p^{f_i\sigma}}\right)^{-1} \\
&\le \left(1 - \frac{1}{p^\sigma}\right)^{-g_p}
\le \left(1 - \frac{1}{p^\sigma}\right)^{-m}
\end{aligned}
$$

を得る。

ここで任意の$N \in \mathbb{N}$を固定し、$\mathrm{N}(\mathfrak{a}) \le N$を満たす非零整イデアル$\mathfrak{a}$を考える。その素イデアル分解に現れる素イデアル$\mathfrak{p}$はすべて$\mathrm{N}(\mathfrak{p}) \le N$（とくに載っている有理素数$p \le N$）を満たすため、絶対ノルムの乗法性と素イデアル分解の一意性（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->）および等比級数$\sum_{k=0}^\infty \mathrm{N}(\mathfrak{p})^{-k\sigma} = (1 - \mathrm{N}(\mathfrak{p})^{-\sigma})^{-1}$の有限積展開から、

$$
\begin{aligned}
\sum_{n=1}^N \frac{a_K(n)}{n^\sigma}
&\le \prod_{p \le N} \prod_{\mathfrak{p} \mid p\mathcal{O}_K} \left(\sum_{k=0}^\infty \frac{1}{\mathrm{N}(\mathfrak{p})^{k\sigma}}\right) \\
&\le \prod_{p \le N} \left(1 - \frac{1}{p^\sigma}\right)^{-m}
\le \zeta(\sigma)^m < \infty
\end{aligned}
$$

が得られる（最後の不等式は$\zeta(\sigma)$のオイラー積、<!--ref:zeta-euler#thm-3-3|第{n}章 定理 {n}.3-->[第3章 定理 3.3](./ch03-zeta-and-euler-product.md#thm-3-3)<!--/ref-->による）。すべての項$a_K(n)n^{-\sigma} \ge 0$について部分和が$\zeta(\sigma)^m$で一様に抑えられるから、$\sum_{n=1}^\infty a_K(n)n^{-\sigma} \le \zeta(\sigma)^m < \infty$である。よって<!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (1)により$\sum_{n=1}^\infty a_K(n)n^{-s}$は$\operatorname{Re}(s) > 1$上で絶対かつ広義一様収束して正則関数$\zeta_K(s)$を定める。

**(2)** $s \in \mathbb{C}$を$\sigma := \operatorname{Re}(s) > 1$となる点とする。(1)より$\sum_{\mathfrak{p}}\mathrm{N}(\mathfrak{p})^{-\sigma} \le \sum_{n=1}^\infty a_K(n)n^{-\sigma} < \infty$であり、各素イデアル$\mathfrak{p}$で$\mathrm{N}(\mathfrak{p}) \ge 2$より$\lvert 1 - \mathrm{N}(\mathfrak{p})^{-s}\rvert \ge 1 - 2^{-\sigma} > 0$となる。したがって局所因子から$1$を引いた差は

$$
\left\lvert\left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1} - 1\right\rvert
\le \frac{1}{1 - 2^{-\sigma}}\cdot \frac{1}{\mathrm{N}(\mathfrak{p})^\sigma}
$$

と抑えられ、任意の半平面$\operatorname{Re}(s) \ge \sigma_0 > 1$でM判定法が働くため、<!--ref:infinite-products#thm-10-1|第{n}章 §{n}.1 定理 {n}.1-->[第10章 §10.1 定理 10.1](./ch10-infinite-products-and-sine.md#thm-10-1)<!--/ref-->により無限積$\prod_{\mathfrak{p}}(1 - \mathrm{N}(\mathfrak{p})^{-s})^{-1}$は$\operatorname{Re}(s) > 1$上で絶対かつ広義一様収束し、どの因子も$0$でないから極限値も$0$にならない。また有理素数$p$ごとに高々$m$個ずつの有限積$\prod_{\mathfrak{p} \mid p\mathcal{O}_K}(1 - \mathrm{N}(\mathfrak{p})^{-s})^{-1}$へ括り直した積も、絶対収束性から同じ値に収束する。

最後にこの無限積が$\zeta_K(s)$に一致することを確かめる。実数$P \ge 2$に対し、$P$以下の有理素数のみを因子にもつ非零整イデアルの集合を$\mathcal{I}_P := \{\mathfrak{a} \ne (0) : \mathfrak{p} \mid \mathfrak{a} \implies \mathfrak{p} \cap \mathbb{Z} = p\mathbb{Z},\ p \le P\}$とおき、さらに各素イデアルの指数が$M \in \mathbb{N}$以下の部分集合を$\mathcal{I}_{P, M}$とする。素イデアル一意分解と絶対ノルムの乗法性により

$$
\prod_{p \le P}\prod_{\mathfrak{p} \mid p\mathcal{O}_K}\left(\sum_{k=0}^M \frac{1}{\mathrm{N}(\mathfrak{p})^{ks}}\right)
= \sum_{\mathfrak{a} \in \mathcal{I}_{P, M}} \frac{1}{\mathrm{N}(\mathfrak{a})^s}
$$

が成り立つ。$M \to \infty$とすれば絶対収束級数$\sum_{\mathfrak{a} \in \mathcal{I}_P} \mathrm{N}(\mathfrak{a})^{-s}$との差は$\sum_{\mathrm{N}(\mathfrak{a}) \ge 2^{M+1}} \mathrm{N}(\mathfrak{a})^{-\sigma} \to 0$で消え、さらに$\mathrm{N}(\mathfrak{a}) \le P$なるすべての非零整イデアルは$\mathcal{I}_P$に属するため

$$
\left\lvert\zeta_K(s) - \prod_{p \le P}\prod_{\mathfrak{p} \mid p\mathcal{O}_K}\left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1}\right\rvert
\le \sum_{n > P}\frac{a_K(n)}{n^\sigma} \xrightarrow{P \to \infty} 0
$$

となる。以上より素イデアル・オイラー積と$\zeta_K(s) \ne 0$（$\operatorname{Re}(s) > 1$）が証明された。$\blacksquare$

---

<a id="sec-44-2"></a>
## §44.2 $2$次体の二次指標$\chi_\Delta$の原始性と分解公式

::: prereq
### 中国剰余定理とディリクレ指標の導手・原始指標 | <!--ref:dirichlet-characters#lem-37-2|第{n}章 §{n}.3 補題 {n}.2-->[第37章 §37.3 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-37-2|定理 {n}.2-->[定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->
互いに素な法に関する単元群の直積分解、およびディリクレ指標の導手$f$と原始指標の一意性。

### ディリクレ$L$関数の正則接続と実非主指標の正値性 | <!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 §{n}.2 定理 {n}.1-->[第38章 §38.2 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->・<!--ref:primes-in-progressions#prop-39-1|第{n}章 §{n}.2 命題 {n}.1-->[第39章 §39.2 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->
非主指標$\chi \ne \chi_0$に対する$L(s, \chi)$の$\operatorname{Re}(s) > 0$への正則解析接続、および実非主指標に対する$L(1, \chi) > 0$。

### ルジャンドル記号と平方剰余の相互法則・補充法則 | <!--ref:gauss-sums-functional-eq#def-40-2|第{n}章 定義 {n}.2-->[第40章 定義 40.2](./ch40-gauss-sums-and-functional-equation.md#def-40-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#thm-40-2|定理 {n}.2-->[定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->
奇素数$p$に対するルジャンドル記号$\chi_p(a) = \bigl(\frac{a}{p}\bigr)$、第1・第2補充法則、および奇素数の平方剰余の相互法則。

### $2$次体の基本判別式$\Delta$と素数の分解・不活性・分岐法則 | <!--ref:cm-fields-inert-primes#def-43-2|第{n}章 定義 {n}.2-->[第43章 定義 43.2](./ch43-cm-fields-and-inert-primes.md#def-43-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-2|定理 {n}.2-->[定理 43.2](./ch43-cm-fields-and-inert-primes.md#thm-43-2)<!--/ref-->
基本判別式$\Delta$に対する素数上の値$\chi_\Delta(p)$（$\mathbb{N}$への完全乗法的拡張）と、$2$次体$\mathbb{Q}(\sqrt{D})$における素数の分解・不活性・分岐法則。

### ガウス整数環の単項イデアル性とデデキントゼータ関数 | <!--ref:dedekind-hecke#lem-44-1|§{n}.1 補題 {n}.1-->[§44.1 補題 44.1](#lem-44-1)<!--/ref-->・<!--ref:dedekind-hecke#thm-44-1|定理 {n}.1-->[定理 44.1](#thm-44-1)<!--/ref-->
$\mathbb{Z}[i]$のイデアル計数$a_{\mathbb{Q}(i)}(n) = r_2(n)/4$、および一般の数体の$\zeta_K(s)$の絶対収束・素イデアル・オイラー積。
:::

<!--ref:cm-fields-inert-primes#def-43-2|第{n}章 定義 {n}.2-->[第43章 定義 43.2](./ch43-cm-fields-and-inert-primes.md#def-43-2)<!--/ref-->では、$0, 1$を除く無平方整数$D$の$2$次体$K = \mathbb{Q}(\sqrt{D})$（基本判別式$\Delta$）に対して、各素数$p \in \mathcal{P}$における値$\chi_\Delta(p)$（$p \ge 3$では$\bigl(\frac{\Delta}{p}\bigr)$、$p = 2$では$2 \mid \Delta$で$0$、$\Delta \equiv 1 \pmod 8$で$1$、$\Delta \equiv 5 \pmod 8$で$-1$）を定め、正整数$n \in \mathbb{N}$へ完全乗法的に拡張しただけであった。

この段階で$\chi_\Delta$が**法$\lvert\Delta\rvert$の原始ディリクレ指標**になることは決して自明ではない。なぜなら$\chi_\Delta(p)$は奇素数$p$を法にして$\Delta$を調べたルジャンドル記号$\bigl(\frac{\Delta}{p}\bigr)$（および$p = 2$での$\Delta \bmod 8$の規則）を出発点として定義されており、逆に$\chi_\Delta(n)$が$n$に関して法$\lvert\Delta\rvert$の周期を持つこと（しかも最小の法が$\lvert\Delta\rvert$であること）を示すには、平方剰余の相互法則と補充法則を用いて法$\lvert\Delta\rvert$に関する$n$の合同条件へ反転させる必要があるからである。

この反転を直観するため、まず$D = -6$（$D \equiv 2 \pmod 4$ゆえ$\Delta = 4D = -24$）の場合を見てみよう。奇素因子は$\ell = 3$のみであり、$\ell^* := (-1)^{(\ell - 1)/2}\ell = -3 \equiv 1 \pmod 4$とおくと、$\Delta = -24 = 8\cdot(-3)$と分解される。そこで法$8$の実指標$\psi_8(n)$（偶数$n$で$0$、奇数$n$で$(-1)^{(n^2 - 1)/8}$、すなわち$n \equiv 1, 7 \pmod 8$で$+1$、$n \equiv 3, 5 \pmod 8$で$-1$）と法$3$のルジャンドル記号$\chi_3(n) = \bigl(\frac{n}{3}\bigr)$を掛けると、奇素数$p \ge 5$に対して第2補充法則$\psi_8(p) = \bigl(\frac{2}{p}\bigr)$および相互法則・第1補充法則$\bigl(\frac{p}{3}\bigr) = (-1)^{(p-1)/2}\bigl(\frac{3}{p}\bigr) = \bigl(\frac{-3}{p}\bigr)$より

$$
\begin{aligned}
\psi_8(p)\left(\frac{p}{3}\right)
&= \left(\frac{2}{p}\right)\left(\frac{-3}{p}\right) \\
&= \left(\frac{-24}{p}\right)
\end{aligned}
$$

が得られる（最後の等号は$-24 = 4\cdot(-6)$において$4 = 2^2$が平方数であることによる）。このように因子を分ければ、偶奇の補充法則を含む導手が基本判別式と一致する<!--mn:mn-44-2-->。

::: margin mn-44-2 | $2$-成分と符号付き奇素因子の分離 | 偶奇の補充法則を含む導手が基本判別式と一致する
基本判別式$\Delta$は、符号を$1 \pmod 4$へ揃えた奇素数$\ell^* = (-1)^{(\ell-1)/2}\ell$たちと、$2$の冪および符号を担う$\Delta_2 \in \{1, -4, 8, -8\}$との積に一意に分解します。これにより中国剰余定理で法$4$または$8$と奇素数法$\ell$の指標を独立に掛け合わせるだけで、原始性と$\chi_\Delta(p)$の値が同時に証明できます。
:::

<a id="lem-44-2"></a>
> **補題 44.2（基本判別式$\Delta$の二次ディリクレ指標$\chi_\Delta$の構成と原始性）**
> $D \in \mathbb{Z} \setminus \{0, 1\}$を無平方整数とし、$K = \mathbb{Q}(\sqrt{D})$の基本判別式を$\Delta$（<!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->より$D \equiv 1 \pmod 4$なら$\Delta = D$、$D \equiv 2, 3 \pmod 4$なら$\Delta = 4D$）とする。
>
> 1. **符号付き奇素因子と$2$-成分への分解**
>    $D$の相異なる奇素因子を$\ell_1 < \dots < \ell_r$（$r \ge 0$）とし、それぞれ$\ell_j^* := (-1)^{(\ell_j - 1)/2}\ell_j \equiv 1 \pmod 4$と定める。このとき
>
>    $$
>    \Delta = \Delta_2 \prod_{j=1}^r \ell_j^*
>    $$
>
>    ただし$\Delta_2 \in \{1, -4, 8, -8\}$は$D \bmod 8$に応じて次で決まる。$D \equiv 1 \pmod 4$で$\Delta_2 = 1$、$D \equiv 3 \pmod 4$で$\Delta_2 = -4$であり、$D = 2D_1$（$D_1$は奇数）のときは$D_1 \equiv 1 \pmod 4$で$\Delta_2 = 8$、$D_1 \equiv 3 \pmod 4$で$\Delta_2 = -8$である。
> 2. **導手$\lvert\Delta\rvert$の原始実ディリクレ指標との一致**
>    各$\Delta_2 \in \{1, -4, 8, -8\}$に対し法$\lvert\Delta_2\rvert$の実指標$\psi_{\Delta_2}$を、$\psi_1(n) := 1$（全整数で$1$）、また$\Delta_2 \ne 1$では偶数$n$で$0$・奇数$n$で
>
>    $$
>    \begin{aligned}
>    \psi_{-4}(n) &:= (-1)^{\frac{n - 1}{2}}, \\
>    \psi_8(n) &:= (-1)^{\frac{n^2 - 1}{8}}, \\
>    \psi_{-8}(n) &:= \psi_{-4}(n)\psi_8(n)
>    \end{aligned}
>    $$
>
>    と定め、法$\lvert\Delta\rvert$の指標を$\psi_\Delta(n) := \psi_{\Delta_2}(n)\prod_{j=1}^r \bigl(\frac{n}{\ell_j}\bigr)$（$n \in \mathbb{Z}$）とおく。このとき$\psi_\Delta$は**導手$\lvert\Delta\rvert \ge 3$の原始実非主ディリクレ指標**（とくに$\psi_\Delta(-1) = \operatorname{sgn}(\Delta)$）であり、すべての素数$p \in \mathcal{P}$（したがってすべての$n \in \mathbb{N}$）で$\psi_\Delta(p) = \chi_\Delta(p)$（<!--ref:cm-fields-inert-primes#def-43-2|第{n}章 定義 {n}.2-->[第43章 定義 43.2](./ch43-cm-fields-and-inert-primes.md#def-43-2)<!--/ref-->）に一致する。

**証明.** **(1)** $D$は$0, 1$以外の無平方整数であるから、奇素因子のみから符号を込めて$M := \prod_{j=1}^r \ell_j^*$（空積は$1$）とおくと、各$\ell_j^* \equiv 1 \pmod 4$より$M \equiv 1 \pmod 4$かつ$\lvert M\rvert$は$D$の最大奇約数に等しい。よって$D = \varepsilon \cdot 2^\delta \prod_{j=1}^r \ell_j$（$\varepsilon \in \{\pm 1\},\ \delta \in \{0, 1\}$）と書けば、$\frac{D}{M} = \varepsilon 2^\delta \prod_{j=1}^r (-1)^{(\ell_j - 1)/2} = \pm 2^\delta$となる。

ここで$\Delta = D$（$D \equiv 1 \pmod 4$）のときは$\delta = 0$かつ$\frac{D}{M} \equiv \frac{1}{1} \equiv 1 \pmod 4$ゆえ$\frac{\Delta}{M} = 1 = \Delta_2$。$D \equiv 3 \pmod 4$のときは$\delta = 0$かつ$\frac{D}{M} \equiv 3 \equiv -1 \pmod 4$ゆえ$\frac{D}{M} = -1$、したがって$\Delta = 4D$では$\Delta_2 = -4$である。$D = 2D_1$（$D_1$は奇数）のときは$\delta = 1$で$\frac{D_1}{M} \equiv D_1 \pmod 4$より$D_1 \equiv 1 \pmod 4$なら$\frac{D_1}{M} = 1,\ \Delta_2 = 8$、$D_1 \equiv 3 \pmod 4$なら$\frac{D_1}{M} = -1,\ \Delta_2 = -8$を得る。$D \ne 0, 1$ゆえ$(\Delta_2, r) \ne (1, 0)$であり、よって$\lvert\Delta\rvert \ge 3$である。

**(2)** まず$\psi_{\Delta_2}$が法$\lvert\Delta_2\rvert$の原始実指標であることを確かめる。$\psi_1$は法$1$の自明指標である。$\psi_{-4}$は法$4$の非主指標（$\psi_{-4}(3) = -1$）ゆえ導手$4$の原始指標である。$\psi_8$は奇数$n, m$に対し$\frac{(nm)^2 - 1}{8} \equiv \frac{n^2 - 1}{8} + \frac{m^2 - 1}{8} \pmod 2$（$n^2 - 1$と$m^2 - 1$の各因子が$8$の倍数ゆえ積$(n^2 - 1)(m^2 - 1)$は$64$の倍数となることによる）から法$8$の指標であり、$\psi_8(1) = 1,\ \psi_8(5) = -1$より法$4$からは誘導されず導手$8$である。同様に$\psi_{-8}(1) = 1,\ \psi_{-8}(5) = -1$より$\psi_{-8}$も導手$8$の原始指標である。また各$\bigl(\frac{\cdot}{\ell_j}\bigr)$は$\ell_j$と互いに素な平方非剰余で$-1$をとるため導手$\ell_j$の原始実指標である。

$\lvert\Delta_2\rvert$と各$\ell_j$は互いに素ゆえ、<!--ref:dirichlet-characters#lem-37-2|第{n}章 §{n}.3 補題 {n}.2-->[第37章 §37.3 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (1)の直積分解$U_{\lvert\Delta\rvert} \cong U_{\lvert\Delta_2\rvert} \times \prod_{j=1}^r U_{\ell_j}$および<!--ref:dirichlet-characters#thm-37-2|定理 {n}.2-->[定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref--> (1)の素数冪ごとの導手決定より、各素数冪成分が原始的であることから積$\psi_\Delta$も導手$\lvert\Delta\rvert \ge 3$の原始実非主指標となる。さらに$\psi_{\Delta_2}(-1) = \operatorname{sgn}(\Delta_2)$（$1, -1, 1, -1$）および$\bigl(\frac{-1}{\ell_j}\bigr) = (-1)^{(\ell_j - 1)/2} = \operatorname{sgn}(\ell_j^*)$（<!--ref:gauss-sums-functional-eq#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->第1補充法則）を掛けると$\psi_\Delta(-1) = \operatorname{sgn}(\Delta)$を得る。

最後に任意の素数$p \in \mathcal{P}$について$\psi_\Delta(p) = \chi_\Delta(p)$を示す。

- **$p \mid \Delta$（分岐素数）のとき**：$p \mid \Delta_2$なら$\psi_{\Delta_2}(p) = 0$、$p = \ell_j$なら$\bigl(\frac{p}{\ell_j}\bigr) = 0$となるため$\psi_\Delta(p) = 0$であり、<!--ref:cm-fields-inert-primes#def-43-2|第{n}章 定義 {n}.2-->[第43章 定義 43.2](./ch43-cm-fields-and-inert-primes.md#def-43-2)<!--/ref-->の$\chi_\Delta(p) = 0$と一致する。
- **$p \ge 3,\ p \nmid \Delta$のとき**：各$\ell_j$について<!--ref:gauss-sums-functional-eq#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->の平方剰余の相互法則より$\bigl(\frac{p}{\ell_j}\bigr) = (-1)^{\frac{p-1}{2}\cdot\frac{\ell_j-1}{2}}\bigl(\frac{\ell_j}{p}\bigr)$、また第1補充法則より$\bigl(\frac{\ell_j^*}{p}\bigr) = (-1)^{\frac{p-1}{2}\cdot\frac{\ell_j-1}{2}}\bigl(\frac{\ell_j}{p}\bigr)$ゆえ、常に$\bigl(\frac{p}{\ell_j}\bigr) = \bigl(\frac{\ell_j^*}{p}\bigr)$が成り立つ。一方$2$-成分については第1・第2補充法則より$\psi_1(p) = 1 = \bigl(\frac{1}{p}\bigr)$、$\psi_{-4}(p) = \bigl(\frac{-1}{p}\bigr) = \bigl(\frac{-4}{p}\bigr)$、$\psi_8(p) = \bigl(\frac{2}{p}\bigr) = \bigl(\frac{8}{p}\bigr)$、$\psi_{-8}(p) = \bigl(\frac{-2}{p}\bigr) = \bigl(\frac{-8}{p}\bigr)$である。これらを掛けると$\psi_\Delta(p) = \bigl(\frac{\Delta_2}{p}\bigr)\prod_{j=1}^r\bigl(\frac{\ell_j^*}{p}\bigr) = \bigl(\frac{\Delta}{p}\bigr) = \chi_\Delta(p)$を得る。
- **$p = 2,\ 2 \nmid \Delta$のとき**：$\Delta_2 = 1$かつ$\Delta = \prod_{j=1}^r \ell_j^*$（$r \ge 1$）である。各奇素数$\ell_j$に対し、$\ell_j \equiv 1, 7 \pmod 8$では$\ell_j^* \equiv 1 \pmod 8$かつ$\bigl(\frac{2}{\ell_j}\bigr) = 1$、また$\ell_j \equiv 3, 5 \pmod 8$では$\ell_j^* \equiv 5 \pmod 8$かつ$\bigl(\frac{2}{\ell_j}\bigr) = -1$である。よって第2補充法則から$\bigl(\frac{2}{\ell_j}\bigr) = (-1)^{(\ell_j^* - 1)/4}$となる。積$\Delta = \prod_{j=1}^r \ell_j^* \pmod 8$においては$\frac{\ell_j^* - 1}{4} \pmod 2$が加法的になるため（$(1 + 4a)(1 + 4b) \equiv 1 + 4(a + b) \pmod 8$）、$\psi_\Delta(2) = \prod_{j=1}^r\bigl(\frac{2}{\ell_j}\bigr) = (-1)^{(\Delta - 1)/4}$、すなわち$\Delta \equiv 1 \pmod 8$で$1$、$\Delta \equiv 5 \pmod 8$で$-1$となり、$\chi_\Delta(2)$と完全に一致する。

以上より$\psi_\Delta$と$\chi_\Delta$は全素数で一致し、完全乗法性より$\mathbb{N}$全体で一致する。$\blacksquare$

補題 44.2 により、$\chi_\Delta$は$\mathbb{Z}$全体へ延長された導手$\lvert\Delta\rvert$の原始実非主ディリクレ指標として扱えるようになった。これを用いると、$2$次体$K = \mathbb{Q}(\sqrt{D})$のデデキントゼータ関数$\zeta_K(s)$の各有理素数$p$における局所オイラー因子が、<!--ref:cm-fields-inert-primes#thm-43-2|第{n}章 定理 {n}.2-->[第43章 定理 43.2](./ch43-cm-fields-and-inert-primes.md#thm-43-2)<!--/ref-->（分解・不活性・分岐法則）から次のように仕分けられる（$\operatorname{Re}(s) > 1$）：

- **分解**（$\chi_\Delta(p) = 1$）：$p\mathcal{O}_K = \mathfrak{p}_1\mathfrak{p}_2$（$\mathfrak{p}_1 \ne \mathfrak{p}_2,\ \mathrm{N}(\mathfrak{p}_1) = \mathrm{N}(\mathfrak{p}_2) = p$）ゆえ、
  $$
  \prod_{\mathfrak{p} \mid p\mathcal{O}_K}\left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1}
  = \frac{1}{(1 - p^{-s})^2}
  = \frac{1}{1 - p^{-s}}\cdot\frac{1}{1 - \chi_\Delta(p)p^{-s}}.
  $$
- **不活性**（$\chi_\Delta(p) = -1$）：$p\mathcal{O}_K = \mathfrak{p}$（$\mathrm{N}(\mathfrak{p}) = p^2$）ゆえ、
  $$
  \prod_{\mathfrak{p} \mid p\mathcal{O}_K}\left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1}
  = \frac{1}{1 - p^{-2s}}
  = \frac{1}{1 - p^{-s}}\cdot\frac{1}{1 - \chi_\Delta(p)p^{-s}}.
  $$
- **分岐**（$\chi_\Delta(p) = 0$）：$p\mathcal{O}_K = \mathfrak{p}^2$（$\mathrm{N}(\mathfrak{p}) = p$）であり、重複度$e = 2$で二重に掛ける誤りに注意すれば
  $$
  \prod_{\mathfrak{p} \mid p\mathcal{O}_K}\left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1}
  = \frac{1}{1 - p^{-s}}
  = \frac{1}{1 - p^{-s}}\cdot\frac{1}{1 - \chi_\Delta(p)p^{-s}}
  $$
  となる。

とくに第$3$の場合では、分岐素数でも素イデアル自体はただ一つである<!--mn:mn-44-3-->ため局所因子は$(1 - p^{-s})^{-1}$の$1$個にとどまる。

::: margin mn-44-3 | 分岐素数のオイラー因子 | 分岐素数でも素イデアル自体はただ一つである
$p\mathcal{O}_K = \mathfrak{p}^2$のとき指数$2$につられて$(1 - \mathrm{N}(\mathfrak{p})^{-s})^{-2}$とするのはよくある誤りです。オイラー積は素イデアルの相異なる集合を$1$回ずつ走るため、因子は$(1 - p^{-s})^{-1}$の$1$個だけであり、これは$p \mid \Delta$で$\chi_\Delta(p) = 0$となって第$2$因子が$1$に消えることとぴったり対応します。
:::

どの$p$でも$\zeta(s)$の局所因子と$L(s, \chi_\Delta)$の局所因子の積に一致した。これを大域の定理にまとめよう。

<a id="thm-44-2"></a>
> **定理 44.2（$2$次体のデデキントゼータ分解公式・有理型接続と二平方和公式）**
> $D \in \mathbb{Z} \setminus \{0, 1\}$を無平方整数とし、$K = \mathbb{Q}(\sqrt{D})$の基本判別式を$\Delta$とする。
>
> 1. **積分解公式とイデアル計数係数**
>    半平面$\operatorname{Re}(s) > 1$において
>
>    $$
>    \zeta_K(s) = \zeta(s)L(s, \chi_\Delta)
>    $$
>
>    が成り立つ。さらにすべての$n \in \mathbb{N}$に対して、絶対ノルム$n$の非零整イデアルの個数は畳み込み$a_K(n) = (\mathbf{1} * \chi_\Delta)(n) = \sum_{a \mid n}\chi_\Delta(a) \ge 0$に一致する。
> 2. **有理型解析接続と$s = 1$における単純極の留数**
>    $\zeta_K(s)$は$\mathbb{C} \setminus \{1\}$上の正則関数（全平面$\mathbb{C}$上の有理型関数）へ一意に解析接続され、$s = 1$に$1$位の極を持ち、その留数は
>
>    $$
>    \operatorname{Res}_{s = 1} \zeta_K(s) = L(1, \chi_\Delta) > 0
>    $$
>
>    である。
> 3. **ガウス数体$\mathbb{Q}(i)$の二平方和公式と留数**
>    とくに$K = \mathbb{Q}(i)$（$D = -1,\ \Delta = -4$）では、すべての$n \in \mathbb{N}$に対してヤコビの二平方和公式
>
>    $$
>    r_2(n) = 4\sum_{a \mid n} \chi_{-4}(a)
>    $$
>
>    が成り立ち、$\operatorname{Res}_{s = 1} \zeta_{\mathbb{Q}(i)}(s) = L(1, \chi_{-4}) = \frac{\pi}{4}$である。

**証明.** **(1)** $\operatorname{Re}(s) > 1$を固定すると、<!--ref:dedekind-hecke#thm-44-1|定理 {n}.1-->[定理 44.1](#thm-44-1)<!--/ref--> (2)と上で確かめた$3$通りの素数ごとの局所因子の一致より、

$$
\begin{aligned}
\zeta_K(s)
&= \prod_{p \in \mathcal{P}} \left(\frac{1}{1 - p^{-s}}\cdot \frac{1}{1 - \chi_\Delta(p)p^{-s}}\right) \\
&= \left(\prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}}\right)
\left(\prod_{p \in \mathcal{P}} \frac{1}{1 - \chi_\Delta(p)p^{-s}}\right)
= \zeta(s)L(s, \chi_\Delta)
\end{aligned}
$$

が成り立つ（$\zeta(s)$と$L(s, \chi_\Delta)$のオイラー積はともに$\operatorname{Re}(s) > 1$で絶対収束するから積の分離は正当化される）。

次に$\operatorname{Re}(s) > 1$（とくに実数$s > 1$）において、ディリクレ級数の畳み込み積公式（<!--ref:zeta-euler#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](./ch03-zeta-and-euler-product.md#thm-3-2)<!--/ref--> (2)）および<!--ref:dedekind-hecke#lem-44-2|補題 {n}.2-->[補題 44.2](#lem-44-2)<!--/ref-->より、$\zeta(s)L(s, \chi_\Delta) = \sum_{n=1}^\infty (\mathbf{1} * \chi_\Delta)(n)n^{-s}$となる。あるいは素数冪$p^k$ごとに直接数えても、$\chi_\Delta(p) = 1$なら$\mathfrak{p}_1^j \mathfrak{p}_2^{k-j}$（$0 \le j \le k$）の$k + 1$個、$\chi_\Delta(p) = -1$なら偶数$k$でのみ$\mathfrak{p}^{k/2}$の$1$個（奇数で$0$個）、$\chi_\Delta(p) = 0$なら$\mathfrak{p}^k$の$1$個となり、いずれの場合も$\sum_{j=0}^k \chi_\Delta(p)^j$に一致するから乗法性より$a_K(n) = (\mathbf{1} * \chi_\Delta)(n)$である（非負性は<!--ref:primes-in-progressions#lem-39-1|第{n}章 §{n}.2 補題 {n}.1-->[第39章 §39.2 補題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#lem-39-1)<!--/ref-->による）。

**(2)** <!--ref:dedekind-hecke#lem-44-2|補題 {n}.2-->[補題 44.2](#lem-44-2)<!--/ref-->より$\chi_\Delta$は非主実原始ディリクレ指標である。<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 §{n}.2 定理 {n}.1-->[第38章 §38.2 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref--> (1)および<!--ch:gauss-sums-functional-eq-->[第40章](./ch40-gauss-sums-and-functional-equation.md)<!--/ch-->の関数等式により$L(s, \chi_\Delta)$は整関数へ解析接続され（$\Omega_+$上の正則性だけでも<!--ref:dirichlet-l-continuation#thm-38-1|定理 {n}.1-->[定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->で示されている）、また$\zeta(s)$は<!--ref:continuation#thm-12-1|第{n}章 §{n}.2 定理 {n}.1-->[第12章 §12.2 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->により$\mathbb{C} \setminus \{1\}$で正則・$s = 1$に留数$1$の単純極を持つ。さらに<!--ref:primes-in-progressions#prop-39-1|第{n}章 §{n}.2 命題 {n}.1-->[第39章 §39.2 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref--> (1)より$L(1, \chi_\Delta) > 0$（とくに非零）であるから、積$\zeta(s)L(s, \chi_\Delta)$は$s = 1$に留数$1 \cdot L(1, \chi_\Delta) = L(1, \chi_\Delta) > 0$の$1$位の極を持ち、$\mathbb{C} \setminus \{1\}$全体で正則である。

**(3)** $K = \mathbb{Q}(i)$では<!--ref:dedekind-hecke#lem-44-1|補題 {n}.1-->[補題 44.1](#lem-44-1)<!--/ref--> (2)より$a_{\mathbb{Q}(i)}(n) = \frac{1}{4}r_2(n)$であるから、(1)より$r_2(n) = 4a_{\mathbb{Q}(i)}(n) = 4\sum_{a \mid n}\chi_{-4}(a)$が得られる。また<!--ref:primes-in-progressions#sec-39-4|第{n}章 §{n}.4-->[第39章 §39.4](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#sec-39-4)<!--/ref-->より$L(1, \chi_{-4}) = L(1, \chi_4) = \frac{\pi}{4}$であるから、(2)より$\operatorname{Res}_{s = 1}\zeta_{\mathbb{Q}(i)}(s) = \frac{\pi}{4}$を得る。$\blacksquare$

たとえば$n = 5$では$4\bigl(\chi_{-4}(1) + \chi_{-4}(5)\bigr) = 4(1 + 1) = 8$通り（$(\pm 2, \pm 1), (\pm 1, \pm 2)$）、$n = 6$では約数$1, 2, 3, 6$で$4(1 + 0 - 1 + 0) = 0$通り、$n = 10$では約数$1, 2, 5, 10$で$4(1 + 0 + 1 + 0) = 8$通り（$(\pm 3, \pm 1), (\pm 1, \pm 3)$）となり、定理 44.2 (3)が具体的に機能していることが確かめられる。

---

<a id="sec-44-3"></a>
## §44.3 ヘッケ量指標と類数$1$の無限位数例

::: prereq
### 可換環のイデアル・剰余環と単元群の群指標 | <!--ref:polynomial-rings#def-26-2|第{n}章 §{n}.1 定義 {n}.2-->[第26章 §26.1 定義 26.2](./ch26-ideals-and-polynomial-rings.md#def-26-2)<!--/ref-->・<!--ref:dirichlet-characters#def-37-1|第{n}章 §{n}.1 定義 {n}.1-->[第37章 §37.1 定義 37.1](./ch37-dirichlet-characters-and-l-functions.md#def-37-1)<!--/ref-->
イデアル・剰余環$R/I$の演算、および有限アーベル群$G$上の群指標（準同型$G \to \mathbb{C}^\times$）。

### 代数的整数の判定と素イデアル一意分解 | <!--ref:number-fields#lem-42-1|第{n}章 補題 {n}.1-->[第42章 補題 42.1](./ch42-number-fields-and-inert-primes.md#lem-42-1)<!--/ref-->・<!--ref:number-fields#thm-42-2|定理 {n}.2-->[定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->
代数的整数の判定、イデアルの素イデアル一意分解、およびイデアルの乗法・互いに素な分解。

### CM体と内在的複素共役 | <!--ref:cm-fields-inert-primes#def-43-3|第{n}章 定義 {n}.3-->[第43章 定義 43.3](./ch43-cm-fields-and-inert-primes.md#def-43-3)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->
総実体上の総虚$2$次拡大としてのCM体、実埋め込み・複素埋め込みの分類、および内在的複素共役。

### ガウス整数環$\mathbb{Z}[i]$の単元と素イデアル分解 | <!--ref:dedekind-hecke#lem-44-1|§{n}.1 補題 {n}.1-->[§44.1 補題 44.1](#lem-44-1)<!--/ref-->・<!--ref:dedekind-hecke#thm-44-2|§{n}.2 定理 {n}.2-->[§44.2 定理 44.2](#thm-44-2)<!--/ref-->
$\mathbb{Z}[i]$の単元群・$1$の冪根が$\{\pm 1, \pm i\}$に限られること、および$2$次体のデデキントゼータ分解。
:::

デデキントゼータ関数$\zeta_K(s)$は、$\mathbb{Q}$の$\zeta(s)$を一般の代数体へ広げたものであった。では$\mathbb{Q}$上のディリクレ$L$関数$L(s, \chi)$を一般の代数体$K$へ広げるには、イデアル上のどのような「乗法的指標」を考えればよいだろうか。

まず$K = \mathbb{Q}$（$\mathcal{O}_{\mathbb{Q}} = \mathbb{Z}$）の場合を見直してみよう。法$q \in \mathbb{N}$のディリクレ指標$\chi \bmod q$（パリティ$\chi(-1) = (-1)^{\mathfrak{a}},\ \mathfrak{a} \in \{0, 1\}$）は、本来$q$と互いに素な正の整数$a > 0$に対応するイデアル$a\mathbb{Z}$上の関数$\psi_{\mathrm{H}}(a\mathbb{Z}) := \chi(a)$を定める。ところが同じイデアルを負の生成元$-a$で表したときにも値が一致するよう、任意の$a \in \mathbb{Z} \setminus \{0\}$（$\gcd(a, q) = 1$）に対して書くと、

$$
\psi_{\mathrm{H}}(a\mathbb{Z})
= \chi(\lvert a\rvert)
= \chi(a)\operatorname{sgn}(a)^{\mathfrak{a}}
$$

となる。とくに$a \equiv 1 \pmod q$を満たす元でも$a < 0$（たとえば$q = 4,\ a = -3 \equiv 1 \pmod 4$）では$\chi(-3) = \chi(1) = 1$なのに対し$\psi_{\mathrm{H}}((-3)\mathbb{Z}) = \chi(3) = -1 = \operatorname{sgn}(-3)^1$となり、**実無限素点の符号因子$\operatorname{sgn}(a)^{\mathfrak{a}}$**を添えて初めてイデアル上の値が決まる。

一般の代数体$K$（拡大次数$m = [K : \mathbb{Q}]$）では、$\mathbb{Q}$への標準的な埋め込みの代わりに$m$個の体埋め込み$K \hookrightarrow \mathbb{C}$が現れる。

   そのうち像が実数体$\mathbb{R}$に収まる**実埋め込み**（real embeddings）を$\sigma_1, \dots, \sigma_{r_1}\colon K \hookrightarrow \mathbb{R}$とし、虚数を含む**複素埋め込み**（complex embeddings）は複素共役な対$(\tau_1, \overline{\tau}_1), \dots, (\tau_{r_2}, \overline{\tau}_{r_2})$から片方ずつ代表を選んで$\tau_1, \dots, \tau_{r_2}$で表す（$r_1 + 2r_2 = m$）。とくに虚$2$次体では$r_1 = 0,\ r_2 = 1$であり、CM体では<!--ref:cm-fields-inert-primes#def-43-3|第{n}章 定義 {n}.3-->[第43章 定義 43.3](./ch43-cm-fields-and-inert-primes.md#def-43-3)<!--/ref-->より$r_1 = 0,\ r_2 = m/2$となる。

実体$\mathbb{R}$での符号$\pm 1$と大きさ$\lvert x\rvert^{it}$を複素埋め込み$\mathbb{C}$へ広げると、非零複素数$z \in \mathbb{C}^\times$は偏角方向の回転$z/\lvert z\rvert \in S^1$と動径方向の$\lvert z\rvert \in (0, \infty)$を持つ。これらをすべて取り込んだのが、**エーリッヒ・ヘッケ**（Erich Hecke）の量指標である。

ここで準備として、$\mathcal{O}_K$の非零整イデアル$\mathfrak{m} \subseteq \mathcal{O}_K$を固定し、$\mathfrak{m}$と互いに素な非零整イデアル全体の集合を

$$
\mathcal{I}_K(\mathfrak{m}) := \{\mathfrak{a} \subseteq \mathcal{O}_K : \mathfrak{a} \ne (0),\ \mathfrak{a} + \mathfrak{m} = \mathcal{O}_K\}
$$

とおく。$\mathfrak{a}, \mathfrak{b} \in \mathcal{I}_K(\mathfrak{m})$ならば素イデアル分解においてどちらも$\mathfrak{m}$の素因子を含まないため、積$\mathfrak{a}\mathfrak{b}$も$\mathcal{I}_K(\mathfrak{m})$に属する。また$\alpha \in \mathcal{O}_K \setminus \{0\}$が$\alpha - 1 \in \mathfrak{m}$（すなわち$\alpha \equiv 1 \pmod{\mathfrak{m}}$）を満たせば、$1 = \alpha - (\alpha - 1) \in \alpha\mathcal{O}_K + \mathfrak{m}$ゆえ$\alpha\mathcal{O}_K \in \mathcal{I}_K(\mathfrak{m})$である。

<a id="def-44-2"></a>
> **定義 44.2（ユニタリ無限型とヘッケ量指標・導手）**
> 代数体$K$の実埋め込みを$\sigma_1, \dots, \sigma_{r_1}$、共役対の代表複素埋め込みを$\tau_1, \dots, \tau_{r_2}$とし、$S^1 := \{z \in \mathbb{C} : \lvert z\rvert = 1\}$とおく。
>
> 1. **ユニタリ無限型**
>    離散指数$\mathfrak{a}_v \in \{0, 1\}$（$1 \le v \le r_1$）、$k_w \in \mathbb{Z}$（$1 \le w \le r_2$）、および連続実パラメータ$t_v, s_w \in \mathbb{R}$の組が定める群準同型$\psi_\infty\colon K^\times \to S^1$、すなわち
>
>    $$
>    \psi_\infty(\alpha) := \prod_{v=1}^{r_1} \operatorname{sgn}\bigl(\sigma_v(\alpha)\bigr)^{\mathfrak{a}_v} \lvert\sigma_v(\alpha)\rvert^{i t_v} \prod_{w=1}^{r_2} \left(\frac{\tau_w(\alpha)}{\lvert\tau_w(\alpha)\rvert}\right)^{k_w} \lvert\tau_w(\alpha)\rvert^{2 i s_w}
>    $$
>
>    を**ユニタリ無限型**（unitary infinity type）という。
> 2. **法$\mathfrak{m}$のヘッケ量指標**
>    非零整イデアル$\mathfrak{m} \subseteq \mathcal{O}_K$とユニタリ無限型$\psi_\infty$に対し、写像$\psi_{\mathrm{H}}\colon \mathcal{I}_K(\mathfrak{m}) \to S^1$が次の$2$条件を満たすとき、$\psi_{\mathrm{H}}$を法$\mathfrak{m}$・無限型$\psi_\infty$の（ユニタリな）**ヘッケ量指標**（Hecke character / Größencharakter）という：
>    - **乗法性**：$\psi_{\mathrm{H}}(\mathcal{O}_K) = 1$であり、任意の$\mathfrak{a}, \mathfrak{b} \in \mathcal{I}_K(\mathfrak{m})$に対して$\psi_{\mathrm{H}}(\mathfrak{a}\mathfrak{b}) = \psi_{\mathrm{H}}(\mathfrak{a})\psi_{\mathrm{H}}(\mathfrak{b})$。
>    - **剰余一致条件**：$\alpha - 1 \in \mathfrak{m}$を満たすすべての$\alpha \in \mathcal{O}_K \setminus \{0\}$に対して$\psi_{\mathrm{H}}(\alpha\mathcal{O}_K) = \psi_\infty(\alpha)$。
>
>    さらに$\mathfrak{a} \notin \mathcal{I}_K(\mathfrak{m})$となる非零整イデアルに対しては$\psi_{\mathrm{H}}(\mathfrak{a}) := 0$と拡張する。
> 3. **誘導指標・導手・原始量指標**
>    $\mathfrak{m} \subseteq \mathfrak{m}'$（$\mathfrak{m}' \mid \mathfrak{m}$）を満たす非零整イデアル$\mathfrak{m}'$のヘッケ量指標$\psi_{\mathrm{H}}'$（同じ無限型$\psi_\infty$）を$\mathcal{I}_K(\mathfrak{m})$へ制限したものを$\psi_{\mathrm{H}}'$から**誘導された**法$\mathfrak{m}$の量指標という。$\psi_{\mathrm{H}}$を誘導する最大のイデアル（割り切る最小の法）$\mathfrak{f}_{\psi_{\mathrm{H}}} \mid \mathfrak{m}$を$\psi_{\mathrm{H}}$の**導手**（conductor）といい、対応する法$\mathfrak{f}_{\psi_{\mathrm{H}}}$の量指標$\psi_{\mathrm{H}}^*$を**原始量指標**（primitive Hecke character）という（存在と一意性は一般の数体でも成り立つ、[`[Milne20]`](../references/bibliography.md#bib-milne20)・[`[RV99]`](../references/bibliography.md#bib-rv99) §7.3 参照）。

定義 44.2 (2)から直ちに読み取れる$2$つの構造を確認しよう。第$1$に、任意の単元$u \in \mathcal{O}_K^\times$は単項イデアル$u\mathcal{O}_K = \mathcal{O}_K$を生成するため、もし$u - 1 \in \mathfrak{m}$ならば$\psi_\infty(u) = \psi_{\mathrm{H}}(\mathcal{O}_K) = 1$が不可欠な整合条件になる。第$2$に、$\alpha\mathcal{O}_K \in \mathcal{I}_K(\mathfrak{m})$を満たす任意の$\alpha \in \mathcal{O}_K$（剰余類$\alpha + \mathfrak{m} \in (\mathcal{O}_K/\mathfrak{m})^\times$）に対しては、$\alpha\gamma - 1 \in \mathfrak{m}$なる$\gamma \in \mathcal{O}_K$がとれ、別の代表$\beta \equiv \alpha \pmod{\mathfrak{m}}$でも$\beta\gamma - 1 \in \mathfrak{m}$ゆえ

$$
\frac{\psi_{\mathrm{H}}(\beta\mathcal{O}_K)}{\psi_\infty(\beta)}
= \frac{\psi_{\mathrm{H}}(\beta\gamma\mathcal{O}_K)}{\psi_\infty(\beta\gamma)}\cdot\frac{\psi_\infty(\gamma)}{\psi_{\mathrm{H}}(\gamma\mathcal{O}_K)}
= 1\cdot\frac{\psi_\infty(\gamma)}{\psi_{\mathrm{H}}(\gamma\mathcal{O}_K)}
= \frac{\psi_{\mathrm{H}}(\alpha\mathcal{O}_K)}{\psi_\infty(\alpha)}
$$

となる。したがって$\chi_{\mathfrak{m}}(\alpha + \mathfrak{m}) := \psi_{\mathrm{H}}(\alpha\mathcal{O}_K)\psi_\infty(\alpha)^{-1}$は有限単元群$(\mathcal{O}_K/\mathfrak{m})^\times$の群指標を定め、単項イデアル上で$\psi_{\mathrm{H}}(\alpha\mathcal{O}_K) = \chi_{\mathfrak{m}}(\alpha + \mathfrak{m})\psi_\infty(\alpha)$と剰余類因子・無限型の積に分解される。

ここで重要な質問が浮かぶ。もし$\psi_\infty \equiv 1$（無限型が自明）である有限位数の指標に限ると、類数$1$の体（すべてのイデアルが単項イデアルとなる体）で法を$\mathfrak{m} = \mathcal{O}_K$（つまり$\chi_{\mathfrak{m}} \equiv 1$）にとれば、すべての非零イデアル$\mathfrak{a} = \alpha\mathcal{O}_K$で$\psi_{\mathrm{H}}(\mathfrak{a}) = 1$となり自明指標しか生まれない。ところが**無限型$\psi_\infty$を許すと、類数$1$かつ導手$(1) = \mathcal{O}_K$のままでも非自明で無限位数のヘッケ量指標が存在する**。それを$\mathbb{Q}(i)$で確かめよう。

<a id="prop-44-1"></a>
> **命題 44.1（$\mathbb{Q}(i)$上の無限位数ヘッケ量指標）**
> ガウス数体$K = \mathbb{Q}(i)$（埋め込み$\tau_1\colon \mathbb{Q}(i) \hookrightarrow \mathbb{C}$を恒等埋め込みとする）と整数環$\mathbb{Z}[i]$に対し、無限型を$\psi_\infty(\alpha) := (\alpha/\lvert\alpha\rvert)^4$（$k_1 = 4,\ s_1 = 0$）と定める。
>
> 1. **良定義性と原始性**
>    $\mathbb{Z}[i]$の任意の非零イデアル$\mathfrak{a} = \alpha\mathbb{Z}[i]$（$\alpha \in \mathbb{Z}[i] \setminus \{0\}$）に対して
>
>    $$
>    \psi_{\mathrm{H}}(\mathfrak{a}) := \left(\frac{\alpha}{\lvert\alpha\rvert}\right)^4
>    $$
>
>    は生成元$\alpha$の取り方によらず良定義であり、法$\mathfrak{m} = \mathbb{Z}[i]$（導手$\mathfrak{f}_{\psi_{\mathrm{H}}} = \mathbb{Z}[i]$）の原始ヘッケ量指標を定める。
> 2. **具体値と無限位数**
>    分岐素イデアル$\mathfrak{p}_2 := (1 + i)$、不活性素イデアル$(p)$（$p \equiv 3 \pmod 4$）、および$5\mathbb{Z}[i]$を割る共役素イデアル$\mathfrak{p}_5 := (2 + i),\ \overline{\mathfrak{p}}_5 := (2 - i)$における値は
>
>    $$
>    \begin{aligned}
>    \psi_{\mathrm{H}}(\mathfrak{p}_2) &= -1, \\
>    \psi_{\mathrm{H}}((p)) &= 1 \qquad (p \equiv 3 \pmod 4), \\
>    \psi_{\mathrm{H}}(\mathfrak{p}_5) &= \frac{-7 + 24i}{25}, \\
>    \psi_{\mathrm{H}}(\overline{\mathfrak{p}}_5) &= \frac{-7 - 24i}{25}
>    \end{aligned}
>    $$
>
>    である。とくに任意の$m \in \mathbb{N}$に対して$\psi_{\mathrm{H}}(\mathfrak{p}_5^m) \ne 1$であり、$\psi_{\mathrm{H}}$は**無限位数**のヘッケ量指標である。

**証明.** **(1)** <!--ref:dedekind-hecke#lem-44-1|補題 {n}.1-->[補題 44.1](#lem-44-1)<!--/ref--> (1)よりすべての非零イデアル$\mathfrak{a} \subseteq \mathbb{Z}[i]$は単項イデアル$\alpha\mathbb{Z}[i]$である。同じイデアルを生成する別の元は$\alpha' = u\alpha$（$u \in \mathbb{Z}[i]^\times$）に限られ、<!--ref:dedekind-hecke#lem-44-1|補題 {n}.1-->[補題 44.1](#lem-44-1)<!--/ref--> (2)より$\mathbb{Z}[i]^\times = \{1, -1, i, -i\}$ゆえ常に$u^4 = 1$（かつ$\lvert u\rvert = 1$）が成り立つ。よって

$$
\left(\frac{u\alpha}{\lvert u\alpha\rvert}\right)^4
= u^4 \left(\frac{\alpha}{\lvert\alpha\rvert}\right)^4
= \left(\frac{\alpha}{\lvert\alpha\rvert}\right)^4
$$

となり、$\psi_{\mathrm{H}}(\mathfrak{a})$は生成元によらず確定する。また$\psi_{\mathrm{H}}(\mathbb{Z}[i]) = 1$、$\mathfrak{a}\mathfrak{b} = (\alpha\beta)\mathbb{Z}[i]$より乗法性$\psi_{\mathrm{H}}(\mathfrak{a}\mathfrak{b}) = \psi_{\mathrm{H}}(\mathfrak{a})\psi_{\mathrm{H}}(\mathfrak{b})$を満たし、$\mathfrak{m} = \mathbb{Z}[i]$に対してはすべての非零元$\alpha \in \mathbb{Z}[i]$で$\psi_{\mathrm{H}}(\alpha\mathbb{Z}[i]) = \psi_\infty(\alpha)$が成り立つ。法$\mathbb{Z}[i]$には真の約数イデアルがないため導手は$\mathfrak{f}_{\psi_{\mathrm{H}}} = \mathbb{Z}[i]$であり、原始的である。

**(2)** 各生成元を代入して計算する。$\alpha = 1 + i$では$\lvert 1 + i\rvert^2 = 2$かつ$(1 + i)^2 = 2i$ゆえ$\psi_{\mathrm{H}}(\mathfrak{p}_2) = \frac{(2i)^2}{2^2} = -1$である。有理素数$p \equiv 3 \pmod 4$では$p > 0$の実数ゆえ$(p/\lvert p\rvert)^4 = 1^4 = 1$。$\alpha = 2 + i$では$\lvert 2 + i\rvert^2 = 5$かつ$(2 + i)^2 = 3 + 4i$であるから、

$$
\psi_{\mathrm{H}}(\mathfrak{p}_5)
= \frac{(3 + 4i)^2}{5^2}
= \frac{9 - 16 + 24i}{25}
= \frac{-7 + 24i}{25}
$$

となり、複素共役をとって$\psi_{\mathrm{H}}(\overline{\mathfrak{p}}_5) = \frac{-7 - 24i}{25}$を得る。

最後に$\zeta_0 := \psi_{\mathrm{H}}(\mathfrak{p}_5) = \frac{-7 + 24i}{25} \in \mathbb{Q}(i)$が有限位数、すなわちある$m \in \mathbb{N}$に対して$\zeta_0^m = 1$になると仮定しよう。すると$\zeta_0$は$\mathbb{Q}(i)$に属する$1$の冪根であるから、<!--ref:dedekind-hecke#lem-44-1|補題 {n}.1-->[補題 44.1](#lem-44-1)<!--/ref--> (2)より$\zeta_0 \in \{1, -1, i, -i\}$でなければならない。しかし$\zeta_0$の実部$-\frac{7}{25}$も虚部$\frac{24}{25}$も整数ではないため矛盾する。したがってすべての$m \in \mathbb{N}$に対して$\psi_{\mathrm{H}}(\mathfrak{p}_5^m) = \zeta_0^m \ne 1$であり、$\psi_{\mathrm{H}}$は無限位数である。$\blacksquare$

ここで$\psi_\infty(\alpha) = (\alpha/\lvert\alpha\rvert)^k$の指数$k$を$4$から$1$へ下げたらどうなるだろうか。法$\mathfrak{m} = \mathbb{Z}[i]$のままでは$i^1 = i \ne 1$となって単元倍に依存するため良定義にならないが、法を$\mathfrak{m} = (1 + i)^3$に強めて単元を$1 \bmod \mathfrak{m}$へ抑え込めば、$k = 1$の原始ヘッケ量指標も作れる（<!--ex:dedekind-hecke#exr-44-3|問題 {n}.3-->[問題 44.3](../exercises/ex44.md#exr-44-3)<!--/ex-->）。

なお現代の専門書（[`[RV99]`](../references/bibliography.md#bib-rv99) §7.3–§7.4、詳細は<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.4）では、原始的なユニタリヘッケ量指標$\psi_{\mathrm{H}}^*$をイデール類群$\mathbb{A}_K^\times / K^\times$上の連続準同型（**イデール類指標** idéle class character）$\chi = \prod_v \chi_v$として統一的に扱う。

その翻訳において、不分岐な有限素点$\mathfrak{p} \nmid \mathfrak{f}_{\psi_{\mathrm{H}}}$の一様化元$\varpi_{\mathfrak{p}}$での値を$\chi_{\mathfrak{p}}(\varpi_{\mathfrak{p}}) := \psi_{\mathrm{H}}^*(\mathfrak{p})$とおく規約をとると、大域の積公式$\chi(x) = \chi_\infty(x)\prod_{\mathfrak{p}}\chi_{\mathfrak{p}}(x) = 1$（$x \in K^\times$）が成り立つため、無限成分は次式で定まる。

$$
\chi_\infty(\alpha) = \psi_\infty(\alpha)^{-1} \qquad (\alpha \in K^\times).
$$

このように一様化元での値と無限成分の冪は逆符号で対応する<!--mn:mn-44-4-->。命題 44.1 の例では無限成分の冪が$(z/\lvert z\rvert)^{-4}$となり、実素点では$\operatorname{sgn}(x)^{\mathfrak{a}_v}\lvert x\rvert^{-i t_v}$となる。

::: margin mn-44-4 | イデール類指標への符号規約 | 一様化元での値と無限成分の冪は逆符号で対応する
正整数$n$の一様化元としての素数$p$に対し、主イデール$(p, p, \dots)$（有限成分と無限成分がすべて$p$）上でイデール指標は$1$をとります。このため有限素点の積$\prod_p \chi_p(p) = \chi(p)$と無限成分$\chi_\infty(p)$が互いに逆数になり、たとえば$\mathrm{N}(\mathfrak{a})^{i\tau}$に対応するイデール指標は$\lvert\cdot\rvert_{\mathbb{A}_K}^{-i\tau}$と指数が逆符号になります。
:::

次節ではこの対応と規約に注意しながら、ヘッケ$L$関数とその関数等式を定式化する。

---

<a id="sec-44-4"></a>
## §44.4 ヘッケ$L$関数と完備化・関数等式

::: prereq
### $\Gamma(s)$の無零点性・倍数公式と$\xi(s)$の関数等式 | <!--ref:gamma-function#thm-11-2|第{n}章 §{n}.2 定理 {n}.2-->[第11章 §11.2 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref-->・<!--ref:functional-equation#thm-13-2|第{n}章 §{n}.2 定理 {n}.2-->[第13章 §13.2 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->
$1/\Gamma(s)$の整関数性と$\mathbb{Z}_{\le 0}$の単純零点、ルジャンドルの倍数公式（<!--ref:gamma-function#thm-11-3|第{n}章 定理 {n}.3-->[第11章 定理 11.3](./ch11-gamma-function-and-reflection.md#thm-11-3)<!--/ref-->）、および$\xi(s) = \xi(1 - s)$。

### 誘導ディリクレ指標の有限因子関係 | <!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 §{n}.1 命題 {n}.1-->[第38章 §38.1 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref-->
非原始ディリクレ指標の$L$関数が原始指標の$L$関数と有限個のオイラー因子の積で表されること。

### ガウス和・ディリクレ$L$関数の関数等式とGRH | <!--ref:gauss-sums-functional-eq#thm-40-1|第{n}章 定理 {n}.1-->[第40章 定理 40.1](./ch40-gauss-sums-and-functional-equation.md#thm-40-1)<!--/ref-->・<!--ref:dirichlet-grh#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->
原始指標のガウス和$\lvert G(\chi)\rvert = \sqrt{q}$とディリクレ$L$関数の関数等式（<!--ch:gauss-sums-functional-eq-->[第40章](./ch40-gauss-sums-and-functional-equation.md)<!--/ch-->）、および有理数体上のGRHの定式化。

### デデキントゼータの絶対収束と$2$次体の分解公式 | <!--ref:dedekind-hecke#thm-44-1|§{n}.1 定理 {n}.1-->[§44.1 定理 44.1](#thm-44-1)<!--/ref-->・<!--ref:dedekind-hecke#thm-44-2|§{n}.2 定理 {n}.2-->[§44.2 定理 44.2](#thm-44-2)<!--/ref-->
$\operatorname{Re}(s) > 1$における$\zeta_K(s)$の絶対収束・素イデアル・オイラー積、および$2$次体の分解公式$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$。

### ヘッケ量指標と$\mathbb{Q}(i)$の無限位数例 | <!--ref:dedekind-hecke#def-44-2|§{n}.3 定義 {n}.2-->[§44.3 定義 44.2](#def-44-2)<!--/ref-->・<!--ref:dedekind-hecke#prop-44-1|命題 {n}.1-->[命題 44.1](#prop-44-1)<!--/ref-->
ユニタリ無限型・ヘッケ量指標・導手の定義、および$\mathbb{Q}(i)$上の$\psi_{\mathrm{H}}((\alpha)) = (\alpha/\lvert\alpha\rvert)^4$の具体値。
:::

ヘッケ量指標$\psi_{\mathrm{H}}$の値がすべての非零整イデアル$\mathfrak{a} \subseteq \mathcal{O}_K$上に定まったので（$\mathfrak{a} + \mathfrak{m} \ne \mathcal{O}_K$では$0$）、デデキントゼータ関数の各項に$\psi_{\mathrm{H}}(\mathfrak{a})$を掛けてヘッケ$L$関数を定義しよう。

<a id="def-44-3"></a>
> **定義 44.3（ヘッケ$L$関数$L(s, \psi_{\mathrm{H}})$）**
> 代数体$K$上の法$\mathfrak{m}$のヘッケ量指標$\psi_{\mathrm{H}}$に対し、$\operatorname{Re}(s) > 1$において
>
> $$
> L(s, \psi_{\mathrm{H}})
> := \sum_{\substack{\mathfrak{a} \subseteq \mathcal{O}_K \\ \mathfrak{a} \ne (0)}} \frac{\psi_{\mathrm{H}}(\mathfrak{a})}{\mathrm{N}(\mathfrak{a})^s}
> = \sum_{n=1}^\infty \frac{c_{\psi_{\mathrm{H}}}(n)}{n^s}
> $$
>
> （ただし$c_{\psi_{\mathrm{H}}}(n) := \sum_{\mathrm{N}(\mathfrak{a}) = n} \psi_{\mathrm{H}}(\mathfrak{a})$）を$\psi_{\mathrm{H}}$に付随する**ヘッケ$L$関数**（Hecke $L$-function）という。

<!--ref:dedekind-hecke#prop-44-1|命題 {n}.1-->[命題 44.1](#prop-44-1)<!--/ref-->で定めた$K = \mathbb{Q}(i)$の無限位数指標$\psi_{\mathrm{H}}((\alpha)) = (\alpha/\lvert\alpha\rvert)^4$（導手$\mathbb{Z}[i]$）について、最初の$5$項の係数$c_{\psi_{\mathrm{H}}}(n)$を$\zeta_{\mathbb{Q}(i)}(s)$の係数$a_{\mathbb{Q}(i)}(n)$と見比べてみよう。

- **$n = 1$**：$c_{\psi_{\mathrm{H}}}(1) = \psi_{\mathrm{H}}(\mathbb{Z}[i]) = 1$（$\zeta_K$でも$1$）。
- **$n = 2$**：ノルム$2$のイデアルは分岐素イデアル$\mathfrak{p}_2 = (1 + i)$のみゆえ$c_{\psi_{\mathrm{H}}}(2) = -1$（$\zeta_K$では$+1$）。
- **$n = 3$**：ノルム$3$のイデアルがないため$c_{\psi_{\mathrm{H}}}(3) = 0$（$\zeta_K$でも$0$）。
- **$n = 4$**：ノルム$4$のイデアルは$\mathfrak{p}_2^2 = (2)$のみゆえ$c_{\psi_{\mathrm{H}}}(4) = (-1)^2 = 1$（$\zeta_K$でも$1$）。
- **$n = 5$**：ノルム$5$のイデアルは**共役な$2$つの素イデアル**$\mathfrak{p}_5 = (2 + i)$と$\overline{\mathfrak{p}}_5 = (2 - i)$の両方を数え上げるため、

  $$
  \begin{aligned}
  c_{\psi_{\mathrm{H}}}(5)
  &= \psi_{\mathrm{H}}(\mathfrak{p}_5) + \psi_{\mathrm{H}}(\overline{\mathfrak{p}}_5) \\
  &= \frac{-7 + 24i}{25} + \frac{-7 - 24i}{25}
  = -\frac{14}{25}
  \end{aligned}
  $$

  となる（$\zeta_K$では$1 + 1 = 2$）。もし片方$\mathfrak{p}_5$だけを数えると虚部が消えず誤った係数になる点に注意したい。

<a id="prop-44-2"></a>
> **命題 44.2（ヘッケ$L$関数のオイラー積と原始・誘導の有限因子差）**
> 代数体$K$上の法$\mathfrak{m}$のヘッケ量指標$\psi_{\mathrm{H}}$について次が成り立つ。
>
> 1. **絶対収束と素イデアル・オイラー積**
>    級数$L(s, \psi_{\mathrm{H}}) = \sum_{n=1}^\infty c_{\psi_{\mathrm{H}}}(n)n^{-s}$は$\operatorname{Re}(s) > 1$上で絶対かつ広義一様収束し正則である。さらに$\operatorname{Re}(s) > 1$において絶対かつ広義一様収束する素イデアル・オイラー積
>
>    $$
>    L(s, \psi_{\mathrm{H}})
>    = \prod_{\mathfrak{p}} \left(1 - \frac{\psi_{\mathrm{H}}(\mathfrak{p})}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1}
>    = \prod_{\mathfrak{p} \nmid \mathfrak{m}} \left(1 - \frac{\psi_{\mathrm{H}}(\mathfrak{p})}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1}
>    $$
>
>    が成り立ち、$\operatorname{Re}(s) > 1$上で$L(s, \psi_{\mathrm{H}}) \ne 0$である。
> 2. **原始量指標と誘導量指標の有限因子関係**
>    $\psi_{\mathrm{H}}$の導手を$\mathfrak{f}_{\psi_{\mathrm{H}}} \mid \mathfrak{m}$、誘導元の原始量指標を$\psi_{\mathrm{H}}^*$とするとき、$\operatorname{Re}(s) > 1$（さらに解析接続後の$\mathbb{C}$全体）で
>
>    $$
>    L(s, \psi_{\mathrm{H}})
>    = L(s, \psi_{\mathrm{H}}^*) \prod_{\substack{\mathfrak{p} \mid \mathfrak{m} \\ \mathfrak{p} \nmid \mathfrak{f}_{\psi_{\mathrm{H}}}}} \left(1 - \frac{\psi_{\mathrm{H}}^*(\mathfrak{p})}{\mathrm{N}(\mathfrak{p})^s}\right)
>    $$
>
>    が成り立つ。

**証明.** **(1)** 各$n \in \mathbb{N}$で$\lvert\psi_{\mathrm{H}}(\mathfrak{a})\rvert \le 1$ゆえ$\lvert c_{\psi_{\mathrm{H}}}(n)\rvert \le a_K(n)$である。<!--ref:dedekind-hecke#thm-44-1|定理 {n}.1-->[定理 44.1](#thm-44-1)<!--/ref--> (1)により$\sum_{n=1}^\infty a_K(n)n^{-\sigma} < \infty$（$\sigma > 1$）が成り立つため、<!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (1)から$\operatorname{Re}(s) > 1$上での絶対・広義一様収束と正則性が従う。

$\operatorname{Re}(s) > 1$におけるオイラー積の収束・一致および無零点性も、各項の絶対値が$\lvert\psi_{\mathrm{H}}(\mathfrak{p})\mathrm{N}(\mathfrak{p})^{-s}\rvert \le \mathrm{N}(\mathfrak{p})^{-\sigma}$以下で$\psi_{\mathrm{H}}$が完全乗法的であることから、<!--ref:dedekind-hecke#thm-44-1|定理 {n}.1-->[定理 44.1](#thm-44-1)<!--/ref--> (2)とまったく同じ手順で証明される（$\mathfrak{p} \mid \mathfrak{m}$では$\psi_{\mathrm{H}}(\mathfrak{p}) = 0$ゆえ因子が$1$になる）。

**(2)** 誘導の定義より、$\mathfrak{p} \nmid \mathfrak{m}$で$\psi_{\mathrm{H}}(\mathfrak{p}) = \psi_{\mathrm{H}}^*(\mathfrak{p})$、$\mathfrak{p} \mid \mathfrak{f}_{\psi_{\mathrm{H}}}$で$\psi_{\mathrm{H}}(\mathfrak{p}) = \psi_{\mathrm{H}}^*(\mathfrak{p}) = 0$、そして$\mathfrak{p} \mid \mathfrak{m}$かつ$\mathfrak{p} \nmid \mathfrak{f}_{\psi_{\mathrm{H}}}$で$\psi_{\mathrm{H}}(\mathfrak{p}) = 0$である。(1)の$\psi_{\mathrm{H}}^*$のオイラー積から有限個の素イデアル$\mathfrak{p} \mid \mathfrak{m},\ \mathfrak{p} \nmid \mathfrak{f}_{\psi_{\mathrm{H}}}$の因子を切り離して左辺に移せば、$\operatorname{Re}(s) > 1$上の等式が得られ、解析接続後は一致の定理により全平面へ延びる。$\blacksquare$

<!--ref:dedekind-hecke#prop-44-1|命題 {n}.1-->[命題 44.1](#prop-44-1)<!--/ref-->で見た$K = \mathbb{Q}(i)$の$\psi_{\mathrm{H}}$は、導手が$\mathfrak{f}_{\psi_{\mathrm{H}}} = \mathbb{Z}[i]$の原始量指標であった。一方、もし法を強めて$\mathfrak{m} = (2)$とし、同じ式$(\alpha/\lvert\alpha\rvert)^4$を$\mathcal{I}_{\mathbb{Q}(i)}(\mathfrak{m})$上へ制限すると、$\mathfrak{p}_2 = (1 + i)$の寄与が$0$に落ちた非原始量指標になる。

次に、導手に入らない余計な素因子$\mathfrak{p} \mid \mathfrak{m},\ \mathfrak{p} \nmid \mathfrak{f}_{\psi_{\mathrm{H}}}$を法に含めたとき、次の$3$つの要素がどう振る舞うかを明確に区別しよう。

1. **落とす有限オイラー因子**
   $L(s, \psi_{\mathrm{H}})$は$L(s, \psi_{\mathrm{H}}^*)$に有限個の因子$\prod_{\mathfrak{p} \mid \mathfrak{m},\,\mathfrak{p} \nmid \mathfrak{f}_{\psi_{\mathrm{H}}}}(1 - \psi_{\mathrm{H}}^*(\mathfrak{p})\mathrm{N}(\mathfrak{p})^{-s})$を掛けたものに等しい。
2. **絶対収束域**
   原始・非原始ともに$\operatorname{Re}(s) > 1$上での絶対収束を得るのは、<!--ref:dedekind-hecke#prop-44-2|命題 {n}.2-->[命題 44.2](#prop-44-2)<!--/ref--> (1)の係数評価による。
3. **零点の位置**
   追加因子$\bigl\lvert 1 - \psi_{\mathrm{H}}^*(\mathfrak{p})\mathrm{N}(\mathfrak{p})^{-s}\bigr\rvert$が$0$になり得るのは$\mathrm{N}(\mathfrak{p})^{\operatorname{Re}(s)} = 1$、すなわち**虚軸$\operatorname{Re}(s) = 0$上の等間隔の点列**$s = \frac{i(\theta_{\mathfrak{p}} + 2\pi k)}{\log\mathrm{N}(\mathfrak{p})}$（$k \in \mathbb{Z},\ \psi_{\mathrm{H}}^*(\mathfrak{p}) = e^{i\theta_{\mathfrak{p}}}$）に限られる。したがって開半平面$\operatorname{Re}(s) > 0$内の零点は重複度込みで一切変わらない一方、虚軸上の余計な零点が$s \leftrightarrow 1 - s$の対称性を壊すため、関数等式は**原始指標（導手$\mathfrak{f}_\chi$）**に対して定式化する。

一般の代数体$K$上の原始ヘッケ量指標（ユニタリなイデール類指標）に対する$L$関数の解析接続と関数等式は、多変数テータ級数やイデール上のフーリエ解析を要する大定理であるため、本書では正確な条件・規約・出典を明示して外部定理として引用する。

<a id="thm-44-3"></a>
> **定理 44.3（完備ヘッケ$L$関数の解析接続と関数等式【引用】）**
> 出典：[`[Paulin]`](../references/bibliography.md#bib-paulin)（§10.7, Theorem 10.7.2, p. 95）、詳説として[`[RV99]`](../references/bibliography.md#bib-rv99)（§7.4, Theorem 7-19）。
>
> 代数体$K$（体判別式$d_K$、実埋め込み$r_1$個、共役対の複素埋め込み$r_2$組）上のユニタリなイデール類指標$\chi = \prod_v \chi_v$（導手$\mathfrak{f}_\chi$の原始ユニタリヘッケ量指標$\psi_{\mathrm{H}}^*$に対応し、不分岐有限素点$\mathfrak{p} \nmid \mathfrak{f}_\chi$の一様化元$\varpi_{\mathfrak{p}}$で$\chi_{\mathfrak{p}}(\varpi_{\mathfrak{p}}) = \psi_{\mathrm{H}}^*(\mathfrak{p})$を満たす）を考える。
>
> **無限素点因子と完備$L$関数の規約**：
> 実ガンマ因子$\Gamma_{\mathbb{R}}(s) := \pi^{-s/2}\Gamma\bigl(\frac{s}{2}\bigr)$および複素ガンマ因子$\Gamma_{\mathbb{C}}(s) := 2(2\pi)^{-s}\Gamma(s)$を用い、各無限素点$v \mid \infty$の局所成分（実素点で$\chi_v(x) = \operatorname{sgn}(x)^{\mathfrak{a}_v}\lvert x\rvert^{i\mu_v}$、複素素点で$\chi_w(z) = (z/\lvert z\rvert)^{m_w}\lvert z\rvert^{2i\nu_w}$；ただし$\mathfrak{a}_v \in \{0, 1\},\ m_w \in \mathbb{Z},\ \mu_v, \nu_w \in \mathbb{R}$）に対して
>
> $$
> L_\infty(s, \chi)
> := \prod_{v\text{ 実}} \Gamma_{\mathbb{R}}(s + i\mu_v + \mathfrak{a}_v)
> \prod_{w\text{ 複素}} \Gamma_{\mathbb{C}}\!\left(s + i\nu_w + \frac{\lvert m_w\rvert}{2}\right)
> $$
>
> と定める。有限部分の積$L(s, \chi) := \prod_{\mathfrak{p} \nmid \mathfrak{f}_\chi}\bigl(1 - \chi_{\mathfrak{p}}(\varpi_{\mathfrak{p}})\mathrm{N}(\mathfrak{p})^{-s}\bigr)^{-1} = L(s, \psi_{\mathrm{H}}^*)$（$\operatorname{Re}(s) > 1$）に$L_\infty(s, \chi)$のみを掛け、**判別式・導手の冪を含めない完備$L$関数**を
>
> $$
> \widehat{L}(s, \chi) := L_\infty(s, \chi)\,L(s, \chi) \qquad (\operatorname{Re}(s) > 1)
> $$
>
> とおく。このとき次が成り立つ。
>
> 1. **有理型解析接続と極の位置**
>    $\widehat{L}(s, \chi)$は複素平面$\mathbb{C}$全体へ有理型関数として解析接続される。ある実数$\tau \in \mathbb{R}$が存在して$\chi = \lvert\cdot\rvert_{\mathbb{A}_K}^{-i\tau}$（イデアル上では$\psi_{\mathrm{H}}^*(\mathfrak{a}) = \mathrm{N}(\mathfrak{a})^{i\tau},\ \mathfrak{f}_\chi = \mathcal{O}_K$ゆえ$L(s, \chi) = \zeta_K(s - i\tau)$）となるときに限り、$\widehat{L}(s, \chi)$は**$s = i\tau$および$s = 1 + i\tau$にいずれも単純極**を持ち、$\mathbb{C} \setminus \{i\tau, 1 + i\tau\}$で正則である。それ以外のすべてのユニタリなイデール類指標$\chi$に対しては、$\widehat{L}(s, \chi)$は**$\mathbb{C}$上の整関数**である。
> 2. **関数等式**
>    $\lvert W(\chi)\rvert = 1$を満たす複素定数$W(\chi) \in \mathbb{C}$が存在し、$\mathbb{C}$上の有理型関数として
>
>    $$
>    \widehat{L}(s, \chi)
>    = W(\chi)\,\bigl(\lvert d_K\rvert\,\mathrm{N}(\mathfrak{f}_\chi)\bigr)^{1/2 - s}\,\widehat{L}(1 - s, \chi^{-1})
>    $$
>
>    が成り立つ。

定理 44.3 では関数等式の右辺に$\bigl(\lvert d_K\rvert\,\mathrm{N}(\mathfrak{f}_\chi)\bigr)^{1/2 - s}$を置く形で、判別式と導手の冪を完備化に含めない規約を採る<!--mn:mn-44-5-->。

::: margin mn-44-5 | 完備化の規約と参考文献の向き | 判別式と導手の冪を完備化に含めない規約を採る
<!--ch:gauss-sums-functional-eq-->[第40章](./ch40-gauss-sums-and-functional-equation.md)<!--/ch-->のディリクレ$L$関数では$(q/\pi)^{(s+\mathfrak{a})/2}$を掛けて$\xi(s, \chi) = \varepsilon(\chi)\xi(1 - s, \overline{\chi})$としましたが、[`[Paulin]`](../references/bibliography.md#bib-paulin) §10.7 の$\widehat{L}(s, \chi)$では$(\lvert d_K\rvert\,\mathrm{N}(\mathfrak{f}_\chi))^{s/2}$を含めずに関数等式の外へ出しています。また[`[RV99]`](../references/bibliography.md#bib-rv99) §7.4 Theorem 7-19 では左辺・右辺の対応や$\varepsilon$因子の符号・定義向きが異なるため、参照時は指数$(1/2 - s)$の符号と並べて照合してください。
:::

ここで完備化した関数$\widehat{L}(s, \chi)$の極と、有限部分$L(s, \chi)$の極を明確に区別しよう。<!--ref:gamma-function#thm-11-2|第{n}章 §{n}.2 定理 {n}.2-->[第11章 §11.2 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref--> (2)より$\frac{1}{\Gamma(w)}$は整関数（$\mathbb{Z}_{\le 0}$に単純零点を持つ）であるから、無限因子$L_\infty(s, \chi)$の逆数$\frac{1}{L_\infty(s, \chi)}$も$\mathbb{C}$上の整関数である。

したがって定理 44.3 (1)より、有限部分$L(s, \chi) = \frac{\widehat{L}(s, \chi)}{L_\infty(s, \chi)}$について次が直ちに導かれる。

- **$\chi \ne \lvert\cdot\rvert_{\mathbb{A}_K}^{-i\tau}$のとき**：$\widehat{L}(s, \chi)$が整関数ゆえ、有限部分$L(s, \chi)$も**$\mathbb{C}$上の整関数**である。
- **$\chi = \lvert\cdot\rvert_{\mathbb{A}_K}^{-i\tau}$のとき**：$s = 1 + i\tau$では$L_\infty(1 + i\tau, \chi) = \Gamma_{\mathbb{R}}(1)^{r_1}\Gamma_{\mathbb{C}}(1)^{r_2} = \pi^{-r_1/2}\Gamma\bigl(\frac{1}{2}\bigr)^{r_1}(2\pi)^{-r_2}\cdot 2^{r_2}\Gamma(1)^{r_2} = \pi^{-r_2} \ne 0$であるため、有限部分$L(s, \chi) = \zeta_K(s - i\tau)$も**$s = 1 + i\tau$に単純極**を持つ。一方、**$s = i\tau$では$\Gamma(0)$や$\Gamma_{\mathbb{R}}(0)$が単純極を持つため$L_\infty(s, \chi)$自身が$r_1 + r_2 \ge 1$位の極を持ち**、$\frac{1}{L_\infty(s, \chi)}$の零点が$\widehat{L}(s, \chi)$の単純極を打ち消す結果、有限部分$L(s, \chi) = \zeta_K(s - i\tau)$は**$s = i\tau$で正則**である（とくに$r_1 + r_2 \ge 2$の体では$\zeta_K(0) = 0$となる。実$2$次体の例は<!--ex:dedekind-hecke#exr-44-4|問題 {n}.4-->[問題 44.4](../exercises/ex44.md#exr-44-4)<!--/ex-->で確かめる）。

このように$s = i\tau$では挙動が分かれるため、完備化した関数の極と有限部分の極を混同しない<!--mn:mn-44-6-->よう注意したい。

::: margin mn-44-6 | 完備$L$関数と有限$L$関数の極の差 | 完備化した関数の極と有限部分の極を混同しない
$K = \mathbb{Q}$、$\tau = 0$のとき、完備関数$\widehat{L}(s, \mathbf{1}) = \pi^{-s/2}\Gamma(s/2)\zeta(s)$は$s = 0$と$s = 1$の双方に単純極を持ちますが（<!--ref:functional-equation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->で$\frac{1}{2}s(s - 1)$を掛けた理由）、有限部分$\zeta(s)$は$s = 1$のみに極を持ち$s = 0$では正則値$\zeta(0) = -\frac{1}{2}$をとります。一般の$K$でも$s = i\tau$の極は完備化のみに現れる極です。
:::

定理 44.3 の定数因子$\bigl(\lvert d_K\rvert\mathrm{N}(\mathfrak{f}_\chi)\bigr)^{1/2 - s}$と$W(\chi)$に誤りがないことを、虚$2$次体$K = \mathbb{Q}(\sqrt{D})$（$D < 0$、よって$d_K = \Delta < 0,\ r_1 = 0,\ r_2 = 1$）の自明指標$\chi = \mathbf{1}$（$\mathfrak{f}_{\mathbf{1}} = \mathcal{O}_K,\ \mathrm{N}(\mathfrak{f}_{\mathbf{1}}) = 1$）について、既に証明済みの事実だけで手計算検算してみよう。

このとき$L(s, \mathbf{1}) = \zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$（定理 44.2 (1)）であり、$L_\infty(s, \mathbf{1}) = \Gamma_{\mathbb{C}}(s) = 2(2\pi)^{-s}\Gamma(s)$である。<!--ref:gamma-function#thm-11-3|第{n}章 定理 {n}.3-->[第11章 定理 11.3](./ch11-gamma-function-and-reflection.md#thm-11-3)<!--/ref--> (3)（ルジャンドルの倍数公式）へ$\frac{s}{2}$を代入すると$\Gamma\bigl(\frac{s}{2}\bigr)\Gamma\bigl(\frac{s + 1}{2}\bigr) = 2^{1 - s}\sqrt{\pi}\Gamma(s)$となるから、

$$
\Gamma_{\mathbb{R}}(s)\Gamma_{\mathbb{R}}(s + 1)
= \pi^{-s - 1/2}\cdot 2^{1 - s}\sqrt{\pi}\,\Gamma(s)
= 2(2\pi)^{-s}\Gamma(s)
= \Gamma_{\mathbb{C}}(s)
$$

が成り立つ。また<!--ref:dedekind-hecke#lem-44-2|補題 {n}.2-->[補題 44.2](#lem-44-2)<!--/ref-->より$\chi_\Delta$は法$q := \lvert\Delta\rvert = \lvert d_K\rvert$の原始奇指標（$\chi_\Delta(-1) = -1,\ \mathfrak{a} = 1$）かつ実指標（$\overline{\chi_\Delta} = \chi_\Delta$）である。

そこで<!--ref:functional-equation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref--> (1)の$\Gamma_{\mathbb{R}}(s)\zeta(s) = \Gamma_{\mathbb{R}}(1 - s)\zeta(1 - s)$と、<!--ch:gauss-sums-functional-eq-->[第40章](./ch40-gauss-sums-and-functional-equation.md)<!--/ch-->の完備化関数等式$\xi(s, \chi_\Delta) = \varepsilon(\chi_\Delta)\xi(1 - s, \chi_\Delta)$（ただし$\xi(s, \chi_\Delta) = q^{(s + 1)/2}\Gamma_{\mathbb{R}}(s + 1)L(s, \chi_\Delta)$）を掛け合わせると、

$$
\begin{aligned}
q^{(s + 1)/2}\widehat{L}(s, \mathbf{1})
&= \bigl(\Gamma_{\mathbb{R}}(s)\zeta(s)\bigr)\bigl(q^{(s + 1)/2}\Gamma_{\mathbb{R}}(s + 1)L(s, \chi_\Delta)\bigr) \\
&= \varepsilon(\chi_\Delta)\bigl(\Gamma_{\mathbb{R}}(1 - s)\zeta(1 - s)\bigr)\bigl(q^{(2 - s)/2}\Gamma_{\mathbb{R}}(2 - s)L(1 - s, \chi_\Delta)\bigr) \\
&= \varepsilon(\chi_\Delta)\,q^{(2 - s)/2}\widehat{L}(1 - s, \mathbf{1})
\end{aligned}
$$

が得られる。両辺を$q^{(s + 1)/2}$で割れば、べき指数は$\frac{2 - s}{2} - \frac{s + 1}{2} = \frac{1}{2} - s$となって

$$
\widehat{L}(s, \mathbf{1})
= \varepsilon(\chi_\Delta)\,\lvert d_K\rvert^{1/2 - s}\,\widehat{L}(1 - s, \mathbf{1})
$$

が導かれ、定理 44.3 (2)と符号・指数ともに寸分違わず一致する。とくに$K = \mathbb{Q}(i)$（$q = 4,\ \mathfrak{a} = 1$）ではガウス和（<!--ref:gauss-sums-functional-eq#def-40-1|第{n}章 定義 {n}.1-->[第40章 定義 40.1](./ch40-gauss-sums-and-functional-equation.md#def-40-1)<!--/ref-->）が$G(\chi_{-4}) = e(1/4) - e(3/4) = i - (-i) = 2i$ゆえ$\varepsilon(\chi_{-4}) = i^{-1}\cdot \frac{2i}{2} = 1$となり、$W(\mathbf{1}) = 1$が得られる。

なお、本章ではデデキントゼータ関数とヘッケ$L$関数の定義・分解・解析的枠組みを確立したが、条件のない一般の数体のデデキントゼータ関数や一般のヘッケ$L$関数に対するGRHの成立や未解決性についてはここで主張しない（本書が<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->で定式化し<!--ch:main-inequality-->[第56章](../outline.md#ch-main-inequality)<!--/ch-->で証明する主対象は$\zeta(s)$のリーマン予想と有理数体上のディリクレ$L$関数のGRHであり、$2$次体への帰結やその先の未解決範囲の仕分けは<!--ch:unconditional-consequences-->[第60章](../outline.md#ch-unconditional-consequences)<!--/ch-->・<!--ch:epilogue-->[終章](../outline.md#ch-epilogue)<!--/ch-->で扱う）。

::: tip ここを覚えておこう（後の章への伏線）：ヘッケ$L$関数の臨界値と算術的下界
次章（<!--ch:hermitian-lattices-->[第47章](../outline.md#ch-hermitian-lattices)<!--/ch-->）からは、CM体上の正定値エルミート格子と有限集合$X_k$上の有限次元保型形式という幾何的・線形代数的舞台へ移ります。そして第VII部の<!--ch:arithmetic-lower-bound-->[第55章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->（[`[Ser26]`](../references/bibliography.md#bib-ser26) 定理C）では、二本のテータリフト鎖に沿う行列式比や指標の比をとって共通の超越因子や正規化定数を相殺した先に、本章で定義したヘッケ$L$関数の臨界値（特殊値）が現れ、高さ評価と積公式を通じてグラム行列式の算術的下界を支える役割を果たします。
:::

---

<a id="sec-44-5"></a>
## §44.5 演習問題

---

<a id="col-44-01"></a>
::: info 章末余白コラム：エーリッヒ・ヘッケ——1917年のデデキントゼータ関数から量指標へ
- **1917年：一般の代数体のデデキントゼータ関数**
  1870年代にリヒャルト・デデキントがイデアル論とともに導入した$\zeta_K(s)$（[`[IdealHist]`](../references/bibliography.md#bib-idealhist)）は、$2$次体や円分体など有理数体上のアーベル拡大ではディリクレ$L$関数の積へ分解できるため関数等式が得られたものの、一般の代数体$K$に対しては$\operatorname{Re}(s) > 1$の壁を越える解析接続と関数等式が長らく未解決であった。
  これを**1917年**の論文で初めて完全に解決したのが、ドイツの数学者**エーリッヒ・ヘッケ**（Erich Hecke）である（[`[HeckeHist]`](../references/bibliography.md#bib-heckehist)）。
  ヘッケは代数体$K$のすべての実・複素埋め込みを束ねた空間上で多変数テータ関数を構成し、多次元ポアソン和公式と単元群による軌道整理を組み合わせて、任意の代数体$K$の$\zeta_K(s)$が$\mathbb{C} \setminus \{1\}$へ解析接続され対称な関数等式を満たすことを証明した。
- **1918–1920年：量指標（Größencharaktere）とテイトの1950年論文**
  1917年のデデキントゼータ関数に対する仕事に続いて、ヘッケは**1918年と1920年**の論文でさらに一歩踏み込み、イデアルの合同類だけでなく生成元の無限埋め込みにおける位相・大きさの連続因子（本編<!--ref:dedekind-hecke#def-44-2|§{n}.3 定義 {n}.2-->[§44.3 定義 44.2](#def-44-2)<!--/ref-->のユニタリ無限型）を取り込んだ**量指標**（Größencharaktere）とその$L$関数を新たに導入し、それらについても解析接続と関数等式を確立した（[`[HeckeHist]`](../references/bibliography.md#bib-heckehist)）。
  この1917年の$\zeta_K(s)$と1918〜1920年の量指標$L$関数という2段階の枠組みは、のちに**1950年**の**ジョン・テイト**（John Tate）の博士論文（[`[Tat1950]`](../references/bibliography.md#bib-tat1950)）において、アデール環とイデール群上の調和解析により有限素点と無限素点の局所積分が同列に統合された。
  さらに現代の教科書（[`[RV99]`](../references/bibliography.md#bib-rv99), [`[Paulin]`](../references/bibliography.md#bib-paulin)）におけるイデール類指標の完備$L$関数（<!--ref:dedekind-hecke#thm-44-3|§{n}.4 定理 {n}.3-->[§44.4 定理 44.3](#thm-44-3)<!--/ref-->）へと受け継がれている。
:::
