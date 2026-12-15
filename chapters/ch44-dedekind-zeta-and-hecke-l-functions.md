# 第<!--chnum:dedekind-hecke-->44<!--/chnum-->章 数体が奏でるゼータの仲間たち——デデキントゼータ関数とヘッケ$L$関数

<!--ch:number-fields-->[第42章](./ch42-number-fields-and-inert-primes.md)<!--/ch-->では任意の代数体$K$の整数環$\mathcal{O}_K$で素イデアル一意分解（<!--ref:number-fields#thm-42-2|定理 {n}.2-->[定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (1)）を証明し、<!--ch:cm-fields-inert-primes-->[第43章](./ch43-cm-fields-and-inert-primes.md)<!--/ch-->では基本等式$\sum e_i f_i = [K : \mathbb{Q}]$のもとで$2$次体の素数$p$が分解・不活性・分岐の$3$通りに分類されることと、CM体の内在的複素共役および相対不活性素数を確かめた。

この素イデアルの算術から、$2$つの具体的な問いが立ち上がる。第$1$に、整数$n$を二平方和$n = x^2 + y^2$で表す個数$r_2(n)$を数えていたはずが、なぜ$\zeta(s)$とディリクレ$L$関数$L(s, \chi_{-4})$の積に出会うのか。第$2$に、ガウス整数環$\mathbb{Z}[i]$で同じノルム$5$をもつ共役素イデアル$(2 + i)$と$(2 - i)$は$\zeta_{\mathbb{Q}(i)}(s)$の係数$2$の中では区別できないが、生成元の偏角を測る**ヘッケ量指標**を重みに載せると係数が$2$から$-\frac{14}{25}$へ変わり、両者を区別できるようになるのはなぜか。

本章は<!--ref:dedekind-hecke#sec-44-1|§{n}.1-->[§44.1](#sec-44-1)<!--/ref-->で**デデキントゼータ関数**$\zeta_K(s)$の絶対収束とオイラー積を示し、<!--ref:dedekind-hecke#sec-44-2|§{n}.2-->[§44.2](#sec-44-2)<!--/ref-->で$2$次体の二次指標$\chi_\Delta$の原始性と分解公式$\zeta_{\mathbb{Q}(\sqrt{D})}(s) = \zeta(s)L(s, \chi_\Delta)$を証明する。後半は<!--ref:dedekind-hecke#sec-44-3|§{n}.3-->[§44.3](#sec-44-3)<!--/ref-->で無限型を持つヘッケ量指標と$\mathbb{Q}(i)$の無限位数例を構成し、<!--ref:dedekind-hecke#sec-44-4|§{n}.4-->[§44.4](#sec-44-4)<!--/ref-->でヘッケ$L$関数のオイラー積・完備化・関数等式を扱う。CM体上のヘッケ$L$値の比は第VIII部（<!--ch:doubling-rallis-->[第55章](./ch55-doubling-method-and-rallis-formula.md)<!--/ch-->・<!--ch:arithmetic-lower-bound-->[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->）でグラム行列式の算術的下界を支える。

---

<a id="sec-44-1"></a>
## §44.1 デデキントゼータ関数と素イデアル・オイラー積

::: prereq
### ディリクレ級数の正則性と無限積 | <!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->・<!--ref:infinite-products#thm-10-1|第{n}章 §{n}.1 定理 {n}.1-->[第10章 §10.1 定理 10.1](./ch10-infinite-products-and-sine.md#thm-10-1)<!--/ref-->
絶対収束半平面の正則性・$\zeta(s)$のオイラー積、および無限積の絶対・広義一様収束判定。

### 代数的整数とノルム・単元判定 | <!--ref:number-fields#def-42-1|第{n}章 §{n}.1 定義 {n}.1-->[第42章 §42.1 定義 42.1](./ch42-number-fields-and-inert-primes.md#def-42-1)<!--/ref-->・<!--ref:number-fields#prop-42-1|§{n}.2 命題 {n}.1-->[§42.2 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->
代数的整数の定義、ノルム$\mathrm{N}_{K/\mathbb{Q}}(\alpha)$、および$\alpha \in \mathcal{O}_K$に対する$\alpha \in \mathcal{O}_K^\times \iff \mathrm{N}_{K/\mathbb{Q}}(\alpha) = \pm 1$。

### $2$次体の整数環と素イデアル一意分解 | <!--ref:number-fields#thm-42-1|第{n}章 §{n}.3 定理 {n}.1-->[第42章 §42.3 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->・<!--ref:number-fields#thm-42-2|§{n}.5 定理 {n}.2-->[§42.5 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->
$\mathcal{O}_{\mathbb{Q}(\sqrt{D})}$、素イデアル一意分解、絶対ノルムの乗法性、$\mathrm{N}(\alpha\mathcal{O}_K) = \lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert$。

### 素数上の素イデアルと基本等式 | <!--ref:cm-fields-inert-primes#def-43-1|第{n}章 §{n}.1 定義 {n}.1-->[第43章 §43.1 定義 43.1](./ch43-cm-fields-and-inert-primes.md#def-43-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-1|定理 {n}.1-->[定理 43.1](./ch43-cm-fields-and-inert-primes.md#thm-43-1)<!--/ref-->
$p\mathcal{O}_K = \prod_{i=1}^g \mathfrak{p}_i^{e_i}$における$e_i, f_i, g$および$\sum_{i=1}^g e_i f_i = [K : \mathbb{Q}]$。
:::

リーマンゼータ関数$\zeta(s) = \sum_{n=1}^\infty n^{-s}$を一般の代数体$K$の整数環$\mathcal{O}_K$へ移すとき、整数の代わりに非零元$\alpha \in \mathcal{O}_K \setminus \{0\}$を数えると$2$つの障害が起きる。第$1$に、単元倍$\alpha \mapsto u\alpha$（$u \in \mathcal{O}_K^\times$）で体ノルムの絶対値$\lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert$が不変なため、$\mathbb{Q}(\sqrt{2})$のように単元が無限個ある体ではノルムの絶対値が等しい元が無限個現れて級数が発散する。実際、$1 + \sqrt{2}$はノルム$-1$の単元で、$1$より大きいから正の整数乗はすべて異なる。

第$2$に、$\mathbb{Q}(\sqrt{-5})$の整数環$\mathbb{Z}[\sqrt{-5}]$には非単項の素イデアルがある。生成元を単元倍まで数えても単項イデアルしか拾えず、係数の乗法性が崩れる（具体例は<!--ex:dedekind-hecke#exr-44-1|問題 {n}.1-->[問題 44.1](../exercises/ex44.md#exr-44-1)<!--/ex--> (2)）。

そこで元の代わりに**非零整イデアル**$\mathfrak{a} \subseteq \mathcal{O}_K$全体を絶対ノルム$\mathrm{N}(\mathfrak{a}) := \#(\mathcal{O}_K/\mathfrak{a})$で数える。まずガウス数体$K = \mathbb{Q}(i)$（$D = -1,\ \Delta = -4,\ \mathcal{O}_K = \mathbb{Z}[i]$）で、$\mathrm{N}_{K/\mathbb{Q}}(x + iy) = x^2 + y^2$と二平方和個数$r_2(n)$の対応を見よう。$\mathbb{Z}[i]$では単元倍の違いを除いた生成元の個数<!--mn:mn-44-1-->が単項イデアルの個数に一致し、$\frac{1}{4}r_2(n)$を与える。

::: margin mn-44-1 | 生成元と単項イデアルの対応 | 単元倍の違いを除いた生成元の個数
$\mathbb{Z}$では$\mathbb{Z}^\times = \{\pm 1\}$の位数$2$で割って正整数$n \ge 1$を取り出します。$\mathbb{Z}[i]$では単元が$\{\pm 1, \pm i\}$の$4$個あるため、$x^2 + y^2 = n$の整数解の個数$r_2(n)$を$4$で割った値がノルム$n$のイデアル個数になります。
:::

<a id="lem-44-1"></a>
> **補題 44.1（ガウス整数環$\mathbb{Z}[i]$のユークリッド除法・単項イデアル性と二平方和計数）**
> ガウス数体$K = \mathbb{Q}(i)$とその整数環$\mathcal{O}_K = \mathbb{Z}[i]$について次が成り立つ。
>
> 1. **ユークリッド除法と全イデアルの単項性**
>    任意の$\alpha, \beta \in \mathbb{Z}[i]$（$\beta \ne 0$）に対し、$\alpha = \beta\gamma + \rho$かつ$\mathrm{N}_{K/\mathbb{Q}}(\rho) \le \frac{1}{2}\mathrm{N}_{K/\mathbb{Q}}(\beta) < \mathrm{N}_{K/\mathbb{Q}}(\beta)$を満たす$\gamma, \rho \in \mathbb{Z}[i]$が存在する。とくに$\mathbb{Z}[i]$のすべての非零イデアルは単項イデアルである。
> 2. **単元群・$1$の冪根と二平方和によるイデアル計数**
>    $\mathbb{Z}[i]^\times = \{1, -1, i, -i\}$であり、$\mathbb{Q}(i)$に属する$1$の冪根も$\{1, -1, i, -i\}$に限られる。$r_2(n) := \#\{(x, y) \in \mathbb{Z}^2 : x^2 + y^2 = n\}$とおくと、絶対ノルム$n$の$\mathbb{Z}[i]$の非零イデアルの個数$a_{\mathbb{Q}(i)}(n)$は
>
>    $$
>    a_{\mathbb{Q}(i)}(n) = \frac{r_2(n)}{4} \qquad (n \in \mathbb{N})
>    $$
>
>    に等しい。

**証明.** **(1)** $\frac{\alpha}{\beta} = u + iv$（$u, v \in \mathbb{Q}$）に対し、$u, v$にそれぞれ最も近い整数$x, y \in \mathbb{Z}$（$\lvert u - x\rvert, \lvert v - y\rvert \le \frac{1}{2}$）をとって$\gamma := x + iy,\ \rho := \alpha - \beta\gamma \in \mathbb{Z}[i]$とおくと、

$$
\begin{aligned}
\mathrm{N}_{K/\mathbb{Q}}(\rho)
&= \mathrm{N}_{K/\mathbb{Q}}(\beta)\bigl((u - x)^2 + (v - y)^2\bigr) \\
&\le \frac{1}{2}\mathrm{N}_{K/\mathbb{Q}}(\beta) < \mathrm{N}_{K/\mathbb{Q}}(\beta)
\end{aligned}
$$

となる（$\mathrm{N}_{K/\mathbb{Q}}(\beta) \ge 1$）。非零イデアル$\mathfrak{a} \subseteq \mathbb{Z}[i]$からノルム最小の非零元$\beta_0$をとれば、任意の$\alpha \in \mathfrak{a}$を$\alpha = \beta_0\gamma + \rho$と割った余り$\rho \in \mathfrak{a}$は最小性より$0$となり、$\mathfrak{a} = \beta_0\mathbb{Z}[i]$を得る。

**(2)** <!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (1)より$x + iy \in \mathbb{Z}[i]^\times \iff x^2 + y^2 = 1$ゆえ$\mathbb{Z}[i]^\times = \{\pm 1, \pm i\}$。また$\zeta \in \mathbb{Q}(i)$が$\zeta^m = 1$（$m \in \mathbb{N}$）を満たせばモニック整数係数多項式$X^m - 1$の根なので<!--ref:number-fields#def-42-1|第{n}章 定義 {n}.1-->[第42章 定義 42.1](./ch42-number-fields-and-inert-primes.md#def-42-1)<!--/ref-->より$\zeta \in \mathbb{Z}[i]$、$\zeta \cdot \zeta^{m-1} = 1$より$\zeta \in \{\pm 1, \pm i\}$である。(1)から絶対ノルム$n$の非零イデアルはすべて$(x + iy)$（$x^2 + y^2 = n$）の形をとり、各イデアルの生成元は単元倍$u(x + iy)$のちょうど$4$通りゆえ$a_{\mathbb{Q}(i)}(n) = \frac{1}{4}r_2(n)$である。$\blacksquare$

補題 44.1 (2)で$n = 1, \dots, 5$のイデアルを見ると、$n = 1$は$\mathbb{Z}[i]$（$1$個）、$n = 2$は$(1 + i) = (1 - i)$（$1$個）、$n = 3$は$0$個、$n = 4$は$(2) = (1 + i)^2$（$1$個）、$n = 5$は$x^2 + y^2 = 5$の$8$解が相異なる共役素イデアル$(2 + i)$と$(2 - i)$に分かれて$a_{\mathbb{Q}(i)}(5) = 2$となる。

一般の代数体$K$（次数$m := [K : \mathbb{Q}]$）でも、絶対ノルム$n$の非零整イデアル$\mathfrak{a} \subseteq \mathcal{O}_K$の個数を$a_K(n)$とおくと、$n = 1$では<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (2)より$\mathrm{N}(\mathfrak{a}) = 1 \iff \mathfrak{a} = \mathcal{O}_K$ゆえ$a_K(1) = 1$である。

また非零素イデアル$\mathfrak{p}$は剰余環$\mathcal{O}_K/\mathfrak{p}$が有限体ゆえ一意な素数標数$p \in \mathcal{P}$をもち、<!--ref:cm-fields-inert-primes#def-43-1|第{n}章 定義 {n}.1-->[第43章 定義 43.1](./ch43-cm-fields-and-inert-primes.md#def-43-1)<!--/ref--> (1)より$\mathfrak{p} \cap \mathbb{Z} = p\mathbb{Z}$（$\mathfrak{p} \mid p\mathcal{O}_K,\ \mathrm{N}(\mathfrak{p}) = p^{f_{\mathfrak{p}}}$）となる。したがって$n \ge 2$で$\mathrm{N}(\mathfrak{a}) = n$なる$\mathfrak{a} = \prod_i \mathfrak{p}_i^{k_i}$では各素数$p \mid n$の上にある高々$m$個の素イデアル（<!--ref:cm-fields-inert-primes#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-cm-fields-and-inert-primes.md#thm-43-1)<!--/ref--> (1)）と$1 \le k_i \le \nu_p(n)$しか現れないため、すべての$n \in \mathbb{N}$で$a_K(n) < \infty$である。

<a id="def-44-1"></a>
> **定義 44.1（デデキントゼータ関数$\zeta_K(s)$）**
> 代数体$K$とその整数環$\mathcal{O}_K$に対し、少なくとも$\operatorname{Re}(s) > 1$において（絶対収束することは<!--ref:dedekind-hecke#thm-44-1|定理 {n}.1-->[定理 44.1](#thm-44-1)<!--/ref-->で示す）、すべての非零整イデアルを走る級数
>
> $$
> \zeta_K(s) := \sum_{\substack{\mathfrak{a} \subseteq \mathcal{O}_K \\ \mathfrak{a} \ne (0)}} \frac{1}{\mathrm{N}(\mathfrak{a})^s}
> = \sum_{n=1}^\infty \frac{a_K(n)}{n^s}
> $$
>
> を$K$の**デデキントゼータ関数**（Dedekind zeta function）という。ここで$a_K(n) := \#\{\mathfrak{a} \subseteq \mathcal{O}_K : \mathfrak{a} \ne (0),\ \mathrm{N}(\mathfrak{a}) = n\}$である（$\zeta_{\mathbb{Q}}(s) = \zeta(s)$）。

<a id="thm-44-1"></a>
> **定理 44.1（デデキントゼータ関数の絶対収束・正則性と素イデアル・オイラー積）**
> 拡大次数$m := [K : \mathbb{Q}]$の代数体$K$に対して次が成り立つ。
>
> 1. **局所因子の上界と$\operatorname{Re}(s) > 1$での絶対・広義一様収束**
>    任意の有理素数$p \in \mathcal{P}$と実数$\sigma > 1$に対し、
>
>    $$
>    \prod_{\mathfrak{p} \mid p\mathcal{O}_K} \left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^\sigma}\right)^{-1}
>    \le \left(1 - \frac{1}{p^\sigma}\right)^{-m}
>    $$
>
>    が成り立ち、全$N \in \mathbb{N}$で$\sum_{n=1}^N a_K(n)n^{-\sigma} \le \zeta(\sigma)^m < \infty$となる。よって$\zeta_K(s) = \sum_{n=1}^\infty a_K(n)n^{-s}$は$\operatorname{Re}(s) > 1$上で絶対かつ広義一様収束し正則である。
> 2. **素イデアル・オイラー積と無零点性**
>    $\operatorname{Re}(s) > 1$上で次のオイラー積
>
>    $$
>    \zeta_K(s)
>    = \prod_{\mathfrak{p}} \left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1}
>    = \prod_{p \in \mathcal{P}} \prod_{\mathfrak{p} \mid p\mathcal{O}_K} \left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1}
>    $$
>
>    が絶対かつ広義一様収束し、$\operatorname{Re}(s) > 1$で$\zeta_K(s) \ne 0$が成り立つ。

**証明.** **(1)** $p\mathcal{O}_K = \prod_{i=1}^{g_p} \mathfrak{p}_i^{e_i}$（$\mathrm{N}(\mathfrak{p}_i) = p^{f_i}$）では<!--ref:cm-fields-inert-primes#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-cm-fields-and-inert-primes.md#thm-43-1)<!--/ref--> (1)より$\sum_{i=1}^{g_p} e_i f_i = m$かつ$g_p \le m$である。$\sigma > 1$では$(1 - p^{-f_i\sigma})^{-1} \le (1 - p^{-\sigma})^{-1}$ゆえ、

$$
\prod_{\mathfrak{p} \mid p\mathcal{O}_K} \left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^\sigma}\right)^{-1}
\le \left(1 - \frac{1}{p^\sigma}\right)^{-g_p}
\le \left(1 - \frac{1}{p^\sigma}\right)^{-m}
$$

を得る。$\mathrm{N}(\mathfrak{a}) \le N$の非零整イデアルの素因子は$p \le N$なる素数の上にあるため、一意分解とノルム乗法性（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->）および$\zeta(\sigma)$のオイラー積（<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (2)）から

$$
\begin{aligned}
\sum_{n=1}^N \frac{a_K(n)}{n^\sigma}
&\le \prod_{p \le N} \prod_{\mathfrak{p} \mid p\mathcal{O}_K} \left(\sum_{k=0}^\infty \frac{1}{\mathrm{N}(\mathfrak{p})^{k\sigma}}\right) \\
&\le \prod_{p \le N} \left(1 - \frac{1}{p^\sigma}\right)^{-m}
\le \zeta(\sigma)^m < \infty
\end{aligned}
$$

となり、同定理(1)より$\operatorname{Re}(s) > 1$での絶対・広義一様収束と正則性が従う。

**(2)** $\sigma := \operatorname{Re}(s) > 1$で$\sum_{\mathfrak{p}}\mathrm{N}(\mathfrak{p})^{-\sigma} \le \sum_{n=1}^\infty a_K(n)n^{-\sigma} < \infty$かつ$\lvert 1 - \mathrm{N}(\mathfrak{p})^{-s}\rvert \ge 1 - 2^{-\sigma} > 0$より

$$
\left\lvert\left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1} - 1\right\rvert
\le \frac{1}{1 - 2^{-\sigma}}\cdot \frac{1}{\mathrm{N}(\mathfrak{p})^\sigma}
$$

が成り立つ。よって<!--ref:infinite-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-infinite-products-and-sine.md#thm-10-1)<!--/ref-->から無限積は$\operatorname{Re}(s) > 1$で絶対・広義一様収束して非零であり、素数$p$ごとの括り直しも値を変えない。さらに実数$P \ge 2$と$M \in \mathbb{N}$に対し、素因子がすべて$p \le P$の上にある（$\mathfrak{p} \mid p\mathcal{O}_K,\ p \le P$）非零整イデアルの集合を$\mathcal{I}_P$、指数$M$以下の部分集合を$\mathcal{I}_{P, M}$とすると、

$$
\prod_{p \le P}\prod_{\mathfrak{p} \mid p\mathcal{O}_K}\left(\sum_{k=0}^M \frac{1}{\mathrm{N}(\mathfrak{p})^{ks}}\right)
= \sum_{\mathfrak{a} \in \mathcal{I}_{P, M}} \frac{1}{\mathrm{N}(\mathfrak{a})^s}
$$

であり、$\mathcal{I}_P \setminus \mathcal{I}_{P, M}$では$\mathrm{N}(\mathfrak{a}) \ge 2^{M+1}$、また$\mathrm{N}(\mathfrak{a}) \le P$はすべて$\mathcal{I}_P$に属するため、誤差の絶対値は尾和以下となる：

$$
\begin{aligned}
\left\lvert\sum_{\mathfrak{a} \in \mathcal{I}_P}\frac{1}{\mathrm{N}(\mathfrak{a})^s} - \sum_{\mathfrak{a} \in \mathcal{I}_{P, M}}\frac{1}{\mathrm{N}(\mathfrak{a})^s}\right\rvert
&\le \sum_{n \ge 2^{M+1}}\frac{a_K(n)}{n^\sigma} \xrightarrow{M \to \infty} 0, \\
\left\lvert\zeta_K(s) - \prod_{p \le P}\prod_{\mathfrak{p} \mid p\mathcal{O}_K}\left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1}\right\rvert
&\le \sum_{n > P}\frac{a_K(n)}{n^\sigma} \xrightarrow{P \to \infty} 0.
\end{aligned}
$$

以上よりオイラー積と無零点性が示された。$\blacksquare$

---

<a id="sec-44-2"></a>
## §44.2 $2$次体の二次指標$\chi_\Delta$の原始性と分解公式

::: prereq
### 中国剰余定理とディリクレ指標の導手 | <!--ref:dirichlet-characters#lem-37-2|第{n}章 §{n}.3 補題 {n}.2-->[第37章 §37.3 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-37-2|定理 {n}.2-->[定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->
単元群の直積分解、およびディリクレ指標の導手$f$と原始指標の一意性。

### $\zeta(s)$の接続と実非主指標の正値性 | <!--ref:continuation#thm-12-1|第{n}章 §{n}.2 定理 {n}.1-->[第12章 §12.2 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->・<!--ref:primes-in-progressions#prop-39-1|第{n}章 §{n}.2 命題 {n}.1-->[第39章 §39.2 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->
$\zeta(s)$の$\mathbb{C} \setminus \{1\}$への接続（$s = 1$の留数$1$）、および実非主指標での$L(1, \chi) > 0$。

### 平方剰余の相互法則と$L(s, \chi)$の整関数性 | <!--ref:gauss-sums-functional-eq#thm-40-2|第{n}章 §{n}.2 定理 {n}.2-->[第40章 §40.2 定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#thm-40-3|§{n}.4 定理 {n}.3-->[§40.4 定理 40.3](./ch40-gauss-sums-and-functional-equation.md#thm-40-3)<!--/ref-->
ルジャンドル記号$\bigl(\frac{a}{p}\bigr)$、補充法則・相互法則、および$q > 1$の原始$L(s, \chi)$の整関数性。

### $2$次体の基本判別式$\Delta$と素数分解法則 | <!--ref:cm-fields-inert-primes#def-43-2|第{n}章 §{n}.2 定義 {n}.2-->[第43章 §43.2 定義 43.2](./ch43-cm-fields-and-inert-primes.md#def-43-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-2|定理 {n}.2-->[定理 43.2](./ch43-cm-fields-and-inert-primes.md#thm-43-2)<!--/ref-->
$\chi_\Delta(p)$（$\mathbb{N}$への完全乗法的拡張）と$\mathbb{Q}(\sqrt{D})$の素数分解法則。

### ガウス整数環の計数とデデキントゼータ | <!--ref:dedekind-hecke#lem-44-1|§{n}.1 補題 {n}.1-->[§44.1 補題 44.1](#lem-44-1)<!--/ref-->・<!--ref:dedekind-hecke#thm-44-1|定理 {n}.1-->[定理 44.1](#thm-44-1)<!--/ref-->
$a_{\mathbb{Q}(i)}(n) = r_2(n)/4$、および$\zeta_K(s)$のオイラー積。
:::

なぜ二平方和の個数$r_2(n)$を求めていたのに、$\zeta(s)$と$L(s, \chi_{-4})$の積に出会うのか。補題 44.1 より$r_2(n) = 4a_{\mathbb{Q}(i)}(n)$であり、さらに任意の$2$次体$K = \mathbb{Q}(\sqrt{D})$（基本判別式$\Delta$）で素数の分解を記録する関数$\chi_\Delta$が**法$\lvert\Delta\rvert$の原始ディリクレ指標**になり、$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$へと分解するからである。

<!--ref:cm-fields-inert-primes#def-43-2|第{n}章 定義 {n}.2-->[第43章 定義 43.2](./ch43-cm-fields-and-inert-primes.md#def-43-2)<!--/ref-->では、動く素数$p$を法としたルジャンドル記号$\bigl(\frac{\Delta}{p}\bigr)$（$p = 2$は$\Delta \bmod 8$の規則）で$\chi_\Delta(p)$を定めただけであった。これを固定した法$\lvert\Delta\rvert$に関する**$p$の剰余**で読み替えるのが**平方剰余の相互法則**である。

たとえば$D = -6$では$\Delta = 4D = -24 = 8\cdot(-3)$と分解され、法$8$の実指標$\psi_8(n) = (-1)^{(n^2 - 1)/8}$（奇数$n$）と$\bigl(\frac{n}{3}\bigr)$を掛けると、$p = 5$で$\psi_8(5) = -1,\ \bigl(\frac{5}{3}\bigr) = -1$より積は$\chi_{-24}(5) = +1 = \bigl(\frac{-24}{5}\bigr)$となる。奇素数$p \ge 5$全体でも第2補充法則と相互法則より$\psi_8(p)\bigl(\frac{p}{3}\bigr) = \bigl(\frac{2}{p}\bigr)\bigl(\frac{-3}{p}\bigr) = \bigl(\frac{-24}{p}\bigr)$となる。次の補題で、導手が基本判別式の絶対値に一致する<!--mn:mn-44-2-->ことを確かめよう。

::: margin mn-44-2 | $2$-成分と符号付き奇素因子の分離 | 導手が基本判別式の絶対値に一致する
基本判別式$\Delta$は、符号を$1 \pmod 4$へ揃えた奇素数$\ell^* = (-1)^{(\ell-1)/2}\ell$と、$2$冪と符号を担う$\Delta_2 \in \{1, -4, 8, -8\}$の積に一意に分解します。中国剰余定理で法$\lvert\Delta_2\rvert$と奇素数法$\ell$の指標を掛け合わせるだけで、原始性と$\chi_\Delta(p)$が同時に示せます。
:::

<a id="lem-44-2"></a>
> **補題 44.2（基本判別式$\Delta$の二次ディリクレ指標$\chi_\Delta$の構成と原始性）**
> $D \in \mathbb{Z} \setminus \{0, 1\}$を無平方整数とし、$K = \mathbb{Q}(\sqrt{D})$の基本判別式を$\Delta$とする。
>
> 1. **符号付き奇素因子と$2$-成分への分解**
>    $D$の相異なる奇素因子$\ell_1 < \dots < \ell_r$（$r \ge 0$）に対し$\ell_j^* := (-1)^{(\ell_j - 1)/2}\ell_j \equiv 1 \pmod 4$とおくと、
>
>    $$
>    \Delta = \Delta_2 \prod_{j=1}^r \ell_j^*
>    $$
>
>    が成り立つ。ただし$\Delta_2 \in \{1, -4, 8, -8\}$は$D \equiv 1 \pmod 4$で$1$、$D \equiv 3 \pmod 4$で$-4$、$D = 2D_0$（$D_0$は奇数）のときは$D_0 \equiv 1 \pmod 4$で$8$、$D_0 \equiv 3 \pmod 4$で$-8$である。
> 2. **導手$\lvert\Delta\rvert$の原始実ディリクレ指標との一致**
>    $\psi_1(n) := 1$、$\Delta_2 \in \{-4, 8, -8\}$に対し偶数で$0$・奇数$n$で
>
>    $$
>    \begin{aligned}
>    \psi_{-4}(n) &:= (-1)^{\frac{n - 1}{2}}, \\
>    \psi_8(n) &:= (-1)^{\frac{n^2 - 1}{8}}, \\
>    \psi_{-8}(n) &:= \psi_{-4}(n)\psi_8(n)
>    \end{aligned}
>    $$
>
>    と定め、$\psi_\Delta(n) := \psi_{\Delta_2}(n)\prod_{j=1}^r \bigl(\frac{n}{\ell_j}\bigr)$とおく。このとき$\psi_\Delta$は**導手$\lvert\Delta\rvert \ge 3$の原始実非主ディリクレ指標**（$\psi_\Delta(-1) = \operatorname{sgn}(\Delta)$）であり、すべての素数$p \in \mathcal{P}$（したがって全$n \in \mathbb{N}$）で$\psi_\Delta(p) = \chi_\Delta(p)$に一致する。

**証明.** **(1)** $P^* := \prod_{j=1}^r \ell_j^*$（空積$1$）とおくと$P^* \equiv 1 \pmod 4$であり、$\lvert P^*\rvert$は$D$の最大奇約数ゆえ$D = 2^\delta D_{\mathrm{odd}}$（$\delta \in \{0, 1\},\ D_{\mathrm{odd}}$は奇数）に対して$D_{\mathrm{odd}}/P^* = \pm 1$である。$D \equiv 1 \pmod 4$なら$\delta = 0$かつ$D_{\mathrm{odd}}/P^* \equiv 1 \pmod 4$ゆえ$\Delta/P^* = 1$、$D \equiv 3 \pmod 4$なら$D_{\mathrm{odd}}/P^* = -1$ゆえ$\Delta/P^* = 4(-1) = -4$、$D = 2D_0$なら$D_0/P^* \equiv D_0 \pmod 4$ゆえ$\Delta/P^* = \pm 8$（$D_0 \equiv 1, 3 \pmod 4$）を得る。$D \ne 0, 1$より$(\Delta_2, r) \ne (1, 0)$、すなわち$\lvert\Delta\rvert \ge 3$である。

**(2)** $\psi_1$は法$1$の自明指標。$\psi_{-4}$は法$4$の非主指標（$\psi_{-4}(3) = -1$）であり、法$2$の単元群$(\mathbb{Z}/2\mathbb{Z})^\times$は位数$1$で自明なため導手$4$の原始指標である。$\psi_8$では奇数$n$に対し$\frac{(n + 8)^2 - n^2}{8} = 2n + 8$が偶数ゆえ周期$8$をもち、さらに奇数$n, m$に対し$n^2 - 1,\ m^2 - 1$がともに$8$の倍数ゆえ積$(n^2 - 1)(m^2 - 1)$が$64$の倍数となり、

$$
\begin{aligned}
\frac{(nm)^2 - 1}{8}
&= \frac{(n^2 - 1)(m^2 - 1)}{8} + \frac{n^2 - 1}{8} + \frac{m^2 - 1}{8} \\
&\equiv \frac{n^2 - 1}{8} + \frac{m^2 - 1}{8} \pmod 2
\end{aligned}
$$

から法$8$の指標をなし、$\psi_8(5) = \psi_{-8}(5) = -1$（$5 \equiv 1 \pmod 4$）より$\psi_8, \psi_{-8}$は導手$8$の原始指標である。各$\bigl(\frac{\cdot}{\ell_j}\bigr)$も導手$\ell_j$の原始指標なので、<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (1)と<!--ref:dirichlet-characters#thm-37-2|定理 {n}.2-->[定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref--> (1)より$\psi_\Delta$は導手$\lvert\Delta\rvert \ge 3$の原始実非主指標となる。また第1補充法則（<!--ref:gauss-sums-functional-eq#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->）の$\bigl(\frac{-1}{\ell_j}\bigr) = \operatorname{sgn}(\ell_j^*)$と$\psi_{\Delta_2}(-1) = \operatorname{sgn}(\Delta_2)$より$\psi_\Delta(-1) = \operatorname{sgn}(\Delta)$を得る。

全素数$p \in \mathcal{P}$での$\psi_\Delta(p) = \chi_\Delta(p)$（<!--ref:cm-fields-inert-primes#def-43-2|第{n}章 定義 {n}.2-->[第43章 定義 43.2](./ch43-cm-fields-and-inert-primes.md#def-43-2)<!--/ref-->）を確認する。$p \mid \Delta$では双方$0$。$p \ge 3,\ p \nmid \Delta$では相互法則と補充法則から$\bigl(\frac{p}{\ell_j}\bigr) = \bigl(\frac{\ell_j^*}{p}\bigr)$および$\psi_{\Delta_2}(p) = \bigl(\frac{\Delta_2}{p}\bigr)$が成り立ち、積が$\bigl(\frac{\Delta}{p}\bigr)$になる。

$p = 2,\ 2 \nmid \Delta$（$\Delta_2 = 1$）では$\ell_j \equiv 1, 7 \pmod 8$で$\ell_j^* \equiv 1 \pmod 8,\ \bigl(\frac{2}{\ell_j}\bigr) = 1$、$\ell_j \equiv 3, 5 \pmod 8$で$\ell_j^* \equiv 5 \pmod 8,\ \bigl(\frac{2}{\ell_j}\bigr) = -1$、すなわち$\bigl(\frac{2}{\ell_j}\bigr) = (-1)^{(\ell_j^* - 1)/4}$となる。積則$(1 + 4a)(1 + 4b) \equiv 1 + 4(a + b) \pmod 8$より積$\Delta = \prod_{j=1}^r \ell_j^*$で$\psi_\Delta(2) = (-1)^{(\Delta - 1)/4} = \chi_\Delta(2)$を得る。完全乗法性より$\mathbb{N}$全体で一致する。$\blacksquare$

<a id="thm-44-2"></a>
> **定理 44.2（$2$次体のデデキントゼータ分解公式・有理型接続と二平方和公式）**
> $D \in \mathbb{Z} \setminus \{0, 1\}$を無平方整数とし、$K = \mathbb{Q}(\sqrt{D})$の基本判別式を$\Delta$とする。
>
> 1. **積分解公式とイデアル計数係数**
>    $\operatorname{Re}(s) > 1$において$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$が成り立ち、全$n \in \mathbb{N}$に対して$a_K(n) = (\mathbf{1} * \chi_\Delta)(n) = \sum_{a \mid n}\chi_\Delta(a) \ge 0$である。
> 2. **有理型解析接続と$s = 1$における単純極の留数**
>    $\zeta_K(s)$は$\mathbb{C} \setminus \{1\}$上の正則関数（$\mathbb{C}$上の有理型関数）へ一意に接続され、$s = 1$に留数$\operatorname{Res}_{s = 1} \zeta_K(s) = L(1, \chi_\Delta) > 0$の単純極を持つ。
> 3. **ガウス数体$\mathbb{Q}(i)$の二平方和公式と留数**
>    とくに$K = \mathbb{Q}(i)$（$\Delta = -4$）では、すべての$n \in \mathbb{N}$に対してヤコビの二平方和公式$r_2(n) = 4\sum_{a \mid n} \chi_{-4}(a)$が成り立ち、$\operatorname{Res}_{s = 1} \zeta_{\mathbb{Q}(i)}(s) = L(1, \chi_{-4}) = \frac{\pi}{4}$である。

**証明.** **(1)** <!--ref:cm-fields-inert-primes#thm-43-2|第{n}章 定理 {n}.2-->[第43章 定理 43.2](./ch43-cm-fields-and-inert-primes.md#thm-43-2)<!--/ref-->より各素数$p$での$\zeta_K(s)$の局所因子は、分解（$\chi_\Delta(p) = 1$）で$(1 - p^{-s})^{-2}$、不活性（$\chi_\Delta(p) = -1$）で$(1 - p^{-2s})^{-1}$、分岐（$\chi_\Delta(p) = 0$）では素イデアル自体はただ一つである<!--mn:mn-44-3-->ため$(1 - p^{-s})^{-1}$となる。どの場合も$(1 - p^{-s})^{-1}(1 - \chi_\Delta(p)p^{-s})^{-1}$に一致するため、<!--ref:dedekind-hecke#thm-44-1|定理 {n}.1-->[定理 44.1](#thm-44-1)<!--/ref--> (2)とオイラー積の絶対収束性（$\operatorname{Re}(s) > 1$）から$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$を得る。

::: margin mn-44-3 | 分岐素数のオイラー因子 | 素イデアル自体はただ一つである
$p\mathcal{O}_K = \mathfrak{p}^2$のとき指数$2$につられて$(1 - \mathrm{N}(\mathfrak{p})^{-s})^{-2}$とするのは誤りです。オイラー積は相異なる素イデアルを$1$回ずつ走るため因子は$(1 - p^{-s})^{-1}$だけであり、$\chi_\Delta(p) = 0$で第$2$因子が$1$になることと対応します。
:::

また$n = \prod_{l=1}^t p_l^{k_l}$を素因数分解すると、相異なる素数$p$の上の素イデアルは互いに異なりそのノルムは$p$の冪であるため、素イデアル一意分解とノルムの乗法性（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->）により$\mathrm{N}(\mathfrak{a}) = n$は各$p_l$上の素イデアル冪積のノルムが$p_l^{k_l}$となることと同値であり、各素数$p_l$上の素イデアルの指数を独立に選べるから$a_K(n) = \prod_{l=1}^t a_K(p_l^{k_l})$となる。

素数冪$p^k$では、分解のとき$\mathfrak{p}_1^j \mathfrak{p}_2^{k - j}$（$0 \le j \le k$）の$k + 1$個、不活性のとき素イデアルの剰余次数が$2$（$\mathrm{N}(\mathfrak{p}) = p^2$）ゆえ偶数$k$に$1$個・奇数$k$に$0$個、分岐のとき$\mathfrak{p}^k$だけの$1$個であるから常に$a_K(p^k) = \sum_{j=0}^k \chi_\Delta(p)^j$に等しく、$\chi_\Delta$の完全乗法性から積を展開して$a_K(n) = \sum_{a \mid n}\chi_\Delta(a)$を得る。

**(2)** <!--ref:dedekind-hecke#lem-44-2|補題 {n}.2-->[補題 44.2](#lem-44-2)<!--/ref-->より$\chi_\Delta$は導手$\lvert\Delta\rvert \ge 3$の原始実非主指標ゆえ、<!--ref:gauss-sums-functional-eq#thm-40-3|第{n}章 定理 {n}.3-->[第40章 定理 40.3](./ch40-gauss-sums-and-functional-equation.md#thm-40-3)<!--/ref--> (1)より$L(s, \chi_\Delta)$は整関数へ接続される。<!--ref:continuation#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->の$\zeta(s)$の単純極と<!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref--> (1)の$L(1, \chi_\Delta) > 0$から結論が従う。

**(3)** $K = \mathbb{Q}(i)$では<!--ref:dedekind-hecke#lem-44-1|補題 {n}.1-->[補題 44.1](#lem-44-1)<!--/ref--> (2)の$a_{\mathbb{Q}(i)}(n) = \frac{1}{4}r_2(n)$と(1)から$r_2(n) = 4\sum_{a \mid n}\chi_{-4}(a)$が従い、<!--ref:primes-in-progressions#sec-39-4|第{n}章 §{n}.4-->[第39章 §39.4](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#sec-39-4)<!--/ref-->の奇指標$\chi_4 = \chi_{-4}$に対する$L(1, \chi_{-4}) = \frac{\pi}{4}$と(2)から留数も得る。$\blacksquare$

歴史上、**カール・グスタフ・ヤコブ・ヤコビ**（Carl Gustav Jacob Jacobi）が1829年の著書[`[Jac1829]`](../references/bibliography.md#bib-jac1829)で$r_2(n)$の公式を得た原証明は楕円関数とテータ級数によるものであった（テータ級数の視点は次章<!--ch:lattice-poisson-theta-->[第45章](./ch45-lattice-poisson-and-theta-series.md)<!--/ch-->で再会する）。上の導出はデデキントのイデアル論（[`[IdealHist]`](../references/bibliography.md#bib-idealhist)）を経た現代的な再構成である。なお$n = 5$の$a_{\mathbb{Q}(i)}(5) = 2$は$(2 + i)$と$(2 - i)$を区別せず合算した値であり、次節で両者を区別する指標へ進む。

---

<a id="sec-44-3"></a>
## §44.3 ヘッケ量指標と類数$1$の無限位数例

::: prereq
### 剰余環の演算と有限群の群指標 | <!--ref:polynomial-rings#def-26-2|第{n}章 §{n}.1 定義 {n}.2-->[第26章 §26.1 定義 26.2](./ch26-ideals-and-polynomial-rings.md#def-26-2)<!--/ref-->・<!--ref:dirichlet-characters#def-37-1|第{n}章 §{n}.1 定義 {n}.1-->[第37章 §37.1 定義 37.1](./ch37-dirichlet-characters-and-l-functions.md#def-37-1)<!--/ref-->
イデアル・剰余環の演算、および有限アーベル群$G$の群指標$G \to \mathbb{C}^\times$。

### イデアルの互いに素と素イデアル一意分解 | <!--ref:number-fields#def-42-5|第{n}章 §{n}.4 定義 {n}.5-->[第42章 §42.4 定義 42.5](./ch42-number-fields-and-inert-primes.md#def-42-5)<!--/ref-->・<!--ref:number-fields#thm-42-2|§{n}.5 定理 {n}.2-->[§42.5 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->
イデアルの積・互いに素、素イデアル一意分解、および単項イデアルの絶対ノルム。

### 複素埋め込みの延長とCM体 | <!--ref:cm-fields-inert-primes#sec-43-3|第{n}章 §{n}.3-->[第43章 §43.3](./ch43-cm-fields-and-inert-primes.md#sec-43-3)<!--/ref-->・<!--ref:cm-fields-inert-primes#def-43-3|定義 {n}.3-->[定義 43.3](./ch43-cm-fields-and-inert-primes.md#def-43-3)<!--/ref-->
$[K : \mathbb{Q}]$個の複素埋め込み$K \hookrightarrow \mathbb{C}$の存在、実・虚埋め込みの分類、およびCM体。

### ガウス整数環の単項性と$1$の冪根 | <!--ref:dedekind-hecke#lem-44-1|§{n}.1 補題 {n}.1-->[§44.1 補題 44.1](#lem-44-1)<!--/ref-->
$\mathbb{Z}[i]$の全イデアルの単項性、および$\mathbb{Q}(i)$の$1$の冪根が$\{\pm 1, \pm i\}$に限られること。
:::

ディリクレ$L$関数を一般の代数体$K$へ広げるにあたり、まず$K = \mathbb{Q}$を見直そう。法$q$のディリクレ指標$\chi$について、<!--ref:gauss-sums-functional-eq#def-40-3|第{n}章 定義 {n}.3-->[第40章 定義 40.3](./ch40-gauss-sums-and-functional-equation.md#def-40-3)<!--/ref-->のパリティを本章ではイデアル$\mathfrak{a}$と区別して$\varepsilon_1 \in \{0, 1\}$（$\chi(-1) = (-1)^{\varepsilon_1}$）と書く。任意の$a \in \mathbb{Z} \setminus \{0\}$（$\gcd(a, q) = 1$）でイデアル$a\mathbb{Z}$の値を生成元の符号によらず定めるには、

$$
\psi_{\mathrm{H}}(a\mathbb{Z}) = \chi(\lvert a\rvert) = \chi(a)\operatorname{sgn}(a)^{\varepsilon_1}
$$

と実無限素点の符号因子を添える必要がある。たとえば法$4$の**奇指標$\chi_4$**（主指標とは異なり$\chi_4(3) = -1,\ \varepsilon_1 = 1$）で$a = -3 \equiv 1 \pmod 4$をとると、$\chi_4(-3) = 1$なのに対し$\psi_{\mathrm{H}}((-3)\mathbb{Z}) = \chi_4(3) = -1 = \chi_4(-3)\operatorname{sgn}(-3)^1$となる。

一般の代数体$K$（$m = [K : \mathbb{Q}]$）では、<!--ref:cm-fields-inert-primes#sec-43-3|第{n}章 §{n}.3-->[第43章 §43.3](./ch43-cm-fields-and-inert-primes.md#sec-43-3)<!--/ref-->冒頭（<!--ref:cm-fields-inert-primes#def-43-3|定義 {n}.3-->[定義 43.3](./ch43-cm-fields-and-inert-primes.md#def-43-3)<!--/ref-->の直前）の埋め込み延長により、標数$0$では各単拡大の最小多項式が分離的であるため各段の根の数を掛けてちょうど$m$個の埋め込み$K \hookrightarrow \mathbb{C}$が存在する。実埋め込み$\sigma_1, \dots, \sigma_{r_1}\colon K \hookrightarrow \mathbb{R}$と、非実埋め込みの共役対$(\tau_1, \overline{\tau}_1), \dots, (\tau_{r_2}, \overline{\tau}_{r_2})$の代表$\tau_1, \dots, \tau_{r_2}$をとれば$r_1 + 2r_2 = m$である（虚$2$次体で$r_1 = 0, r_2 = 1$、CM体で$r_1 = 0, r_2 = m/2$）。

非零整イデアル$\mathfrak{m} \subseteq \mathcal{O}_K$に対し$\mathcal{I}_K(\mathfrak{m}) := \{\mathfrak{a} \subseteq \mathcal{O}_K : \mathfrak{a} \ne (0),\ \mathfrak{a} + \mathfrak{m} = \mathcal{O}_K\}$とおく。$\mathfrak{a}, \mathfrak{b} \in \mathcal{I}_K(\mathfrak{m})$ならば$\mathcal{O}_K = (\mathfrak{a} + \mathfrak{m})(\mathfrak{b} + \mathfrak{m}) \subseteq \mathfrak{a}\mathfrak{b} + \mathfrak{m}$かつ$\mathfrak{a}\mathfrak{b} \ne (0)$ゆえ、$\mathcal{I}_K(\mathfrak{m})$はイデアルの積で閉じている。

<a id="def-44-2"></a>
> **定義 44.2（ユニタリ無限型とヘッケ量指標・導手）**
> 代数体$K$の実埋め込みを$\sigma_1, \dots, \sigma_{r_1}$、代表複素埋め込みを$\tau_1, \dots, \tau_{r_2}$とし、$S^1 := \{z \in \mathbb{C} : \lvert z\rvert = 1\}$とおく。
>
> 1. **ユニタリ無限型**
>    $\varepsilon_v \in \{0, 1\}$、$k_w \in \mathbb{Z}$、$t_v, s_w \in \mathbb{R}$が定める準同型$\psi_\infty\colon K^\times \to S^1$、
>
>    $$
>    \begin{aligned}
>    \psi_\infty(\alpha)
>    &:= \prod_{v=1}^{r_1} \operatorname{sgn}\bigl(\sigma_v(\alpha)\bigr)^{\varepsilon_v} \lvert\sigma_v(\alpha)\rvert^{i t_v} \\
>    &\quad \times \prod_{w=1}^{r_2} \left(\frac{\tau_w(\alpha)}{\lvert\tau_w(\alpha)\rvert}\right)^{k_w} \lvert\tau_w(\alpha)\rvert^{2 i s_w}
>    \end{aligned}
>    $$
>
>    を**ユニタリ無限型**（unitary infinity type）という。
> 2. **法$\mathfrak{m}$のヘッケ量指標**
>    非零整イデアル$\mathfrak{m} \subseteq \mathcal{O}_K$とユニタリ無限型$\psi_\infty$に対し、写像$\psi_{\mathrm{H}}\colon \mathcal{I}_K(\mathfrak{m}) \to S^1$が次を満たすとき、法$\mathfrak{m}$・無限型$\psi_\infty$の**ヘッケ量指標**（Hecke character / Größencharakter）という：
>    - **乗法性**：$\psi_{\mathrm{H}}(\mathcal{O}_K) = 1$かつ任意の$\mathfrak{a}, \mathfrak{b} \in \mathcal{I}_K(\mathfrak{m})$で$\psi_{\mathrm{H}}(\mathfrak{a}\mathfrak{b}) = \psi_{\mathrm{H}}(\mathfrak{a})\psi_{\mathrm{H}}(\mathfrak{b})$。
>    - **剰余一致条件**：$\alpha - 1 \in \mathfrak{m}$を満たすすべての$\alpha \in \mathcal{O}_K \setminus \{0\}$で$\psi_{\mathrm{H}}(\alpha\mathcal{O}_K) = \psi_\infty(\alpha)$。
>
>    また$\mathfrak{a} \notin \mathcal{I}_K(\mathfrak{m})$に対しては$\psi_{\mathrm{H}}(\mathfrak{a}) := 0$と拡張する。
> 3. **誘導指標・導手・原始量指標**
>    $\mathfrak{m}' \mid \mathfrak{m}$なるイデアル$\mathfrak{m}'$の量指標$\psi_{\mathrm{H}}'$（同じ無限型）を$\mathcal{I}_K(\mathfrak{m})$へ制限したものを$\psi_{\mathrm{H}}'$から**誘導された**指標という。$\psi_{\mathrm{H}}$を誘導する最大のイデアル（最小の法）$\mathfrak{f}_{\psi_{\mathrm{H}}} \mid \mathfrak{m}$を**導手**（conductor）、対応する法$\mathfrak{f}_{\psi_{\mathrm{H}}}$の量指標$\psi_{\mathrm{H}}^*$を**原始量指標**（primitive Hecke character）という。

定義 44.2 (2)より、単元$u \in \mathcal{O}_K^\times$が$u \equiv 1 \pmod{\mathfrak{m}}$を満たせば$u\mathcal{O}_K = \mathcal{O}_K$から$\psi_\infty(u) = 1$が必要になる。また単項イデアル上で、法$\mathfrak{m} = \mathcal{O}_K$のときはすべての非零元$\alpha \in \mathcal{O}_K \setminus \{0\}$で$\psi_{\mathrm{H}}(\alpha\mathcal{O}_K) = \psi_\infty(\alpha)$となり剰余類因子は自明である。

真イデアル$\mathfrak{m} \subsetneq \mathcal{O}_K$のときは、$\alpha\mathcal{O}_K \in \mathcal{I}_K(\mathfrak{m})$なる非零元$\alpha$に$\alpha\gamma - 1 \in \mathfrak{m}$なる$\gamma \in \mathcal{O}_K$（$1 \notin \mathfrak{m}$ゆえ$\gamma \ne 0$、$\gamma\mathcal{O}_K \in \mathcal{I}_K(\mathfrak{m})$）がとれる。$\beta \equiv \alpha \pmod{\mathfrak{m}}$なる非零元$\beta$（$\alpha\gamma, \beta\gamma \ne 0$）をとると$\beta\gamma \equiv \alpha\gamma \equiv 1 \pmod{\mathfrak{m}}$だから剰余一致条件より比の式

$$
\begin{aligned}
\frac{\psi_{\mathrm{H}}(\beta\mathcal{O}_K)}{\psi_\infty(\beta)}
&= \frac{\psi_{\mathrm{H}}(\beta\gamma\mathcal{O}_K)}{\psi_\infty(\beta\gamma)}\cdot\frac{\psi_\infty(\gamma)}{\psi_{\mathrm{H}}(\gamma\mathcal{O}_K)} \\
&= \frac{\psi_\infty(\gamma)}{\psi_{\mathrm{H}}(\gamma\mathcal{O}_K)}
= \frac{\psi_{\mathrm{H}}(\alpha\mathcal{O}_K)}{\psi_\infty(\alpha)}
\end{aligned}
$$

が成り立つため、$\chi_{\mathfrak{m}}(\alpha + \mathfrak{m}) := \psi_{\mathrm{H}}(\alpha\mathcal{O}_K)\psi_\infty(\alpha)^{-1}$は$(\mathcal{O}_K/\mathfrak{m})^\times$の群指標を定め、$\psi_{\mathrm{H}}(\alpha\mathcal{O}_K) = \chi_{\mathfrak{m}}(\alpha + \mathfrak{m})\psi_\infty(\alpha)$と分解される。

任意の法$\mathfrak{m}$のヘッケ量指標$\psi_{\mathrm{H}}$に対する導手$\mathfrak{f}_{\psi_{\mathrm{H}}} \mid \mathfrak{m}$と原始量指標$\psi_{\mathrm{H}}^*$の一意存在については、本書では証明せず**デイヴィッド・ローリック**（David E. Rohrlich）の講義録 *Root numbers*（[`[Rohr]`](../references/bibliography.md#bib-rohr) Lecture 1 §2, p. 8）に記された結果を用いる。同書は$\mathfrak{m}$と互いに素な分数イデアルを用いるが、素イデアル一意分解により定義 44.2 の$\psi_{\mathrm{H}}$は$\widetilde{\psi}_{\mathrm{H}}(\mathfrak{a}\mathfrak{b}^{-1}) := \psi_{\mathrm{H}}(\mathfrak{a})\psi_{\mathrm{H}}(\mathfrak{b})^{-1}$（$\mathfrak{a}, \mathfrak{b} \in \mathcal{I}_K(\mathfrak{m})$）として乗法的に一意に延長される。

実際、$\alpha = a/b \in K^\times$（$a, b \in \mathcal{O}_K \setminus \{0\}$が$\mathfrak{m}$と互いに素で$a \equiv b \pmod{\mathfrak{m}}$）に対しても、$\chi_{\mathfrak{m}}(a + \mathfrak{m}) = \chi_{\mathfrak{m}}(b + \mathfrak{m})$（$\mathfrak{m} = \mathcal{O}_K$なら自明）から$\widetilde{\psi}_{\mathrm{H}}(\alpha\mathcal{O}_K) = \psi_\infty(\alpha)$となる。逆に最小法$\mathfrak{f}_{\psi_{\mathrm{H}}}$上の原始指標を$\mathcal{I}_K(\mathfrak{f}_{\psi_{\mathrm{H}}})$へ制限すれば定義 44.2 (3)に戻る。

無限型$\psi_\infty \equiv 1$に限れば類数$1$・法$\mathcal{O}_K$では自明指標しか生まれないが、無限型を許すと類数$1$・導手$\mathcal{O}_K$でも無限位数の量指標が存在する。ここでいう類数$1$とは、すべての非零整イデアルが単項であることだ。ガウス数体$K = \mathbb{Q}(i)$でその具体例を見よう。

<a id="prop-44-1"></a>
> **命題 44.1（$\mathbb{Q}(i)$上の無限位数ヘッケ量指標）**
> ガウス数体$K = \mathbb{Q}(i)$（$\tau_1$は恒等埋め込み）で$\psi_\infty(\alpha) := (\alpha/\lvert\alpha\rvert)^4$（$k_1 = 4,\ s_1 = 0$）と定める。
>
> 1. **良定義性と原始性**：任意の非零イデアル$\mathfrak{a} = \alpha\mathbb{Z}[i]$に対し$\psi_{\mathrm{H}}(\mathfrak{a}) := (\alpha/\lvert\alpha\rvert)^4$は良定義であり、法$\mathbb{Z}[i]$（導手$\mathbb{Z}[i]$）の原始ヘッケ量指標を定める。
> 2. **具体値と無限位数**：$\mathfrak{p}_2 := (1 + i)$、$(p)$（$p \equiv 3 \pmod 4$）、および$\mathfrak{p}_5 := (2 + i),\ \overline{\mathfrak{p}}_5 := (2 - i)$での値は
>
>    $$
>    \begin{aligned}
>    \psi_{\mathrm{H}}(\mathfrak{p}_2) &= -1, &
>    \psi_{\mathrm{H}}((p)) &= 1 \quad (p \equiv 3 \pmod 4), \\
>    \psi_{\mathrm{H}}(\mathfrak{p}_5) &= \frac{-7 + 24i}{25}, &
>    \psi_{\mathrm{H}}(\overline{\mathfrak{p}}_5) &= \frac{-7 - 24i}{25}
>    \end{aligned}
>    $$
>
>    であり、全$m \in \mathbb{N}$で$\psi_{\mathrm{H}}(\mathfrak{p}_5^m) \ne 1$（無限位数）である。

**証明.** **(1)** <!--ref:dedekind-hecke#lem-44-1|補題 {n}.1-->[補題 44.1](#lem-44-1)<!--/ref--> (1), (2)より全イデアルは単項で$\mathbb{Z}[i]^\times = \{\pm 1, \pm i\}$の元$u$は$u^4 = 1$を満たすため、$(u\alpha/\lvert u\alpha\rvert)^4 = (\alpha/\lvert\alpha\rvert)^4$と良定義になる。乗法性と法$\mathbb{Z}[i]$での剰余一致条件は定義から直ちに従い、単位イデアル$\mathbb{Z}[i]$の約数イデアル$\mathfrak{m}' \mid \mathbb{Z}[i]$は$\mathbb{Z}[i] \subseteq \mathfrak{m}' \subseteq \mathbb{Z}[i]$より$\mathbb{Z}[i]$自身に限られるため導手も$\mathbb{Z}[i]$（原始的）である。

**(2)** $(1 + i)^2 = 2i,\ \lvert 1 + i\rvert^2 = 2$より$\psi_{\mathrm{H}}(\mathfrak{p}_2) = -1$、$p > 0$の実数ゆえ$\psi_{\mathrm{H}}((p)) = 1$、$(2 + i)^2 = 3 + 4i$より$\psi_{\mathrm{H}}(\mathfrak{p}_5) = \frac{(3 + 4i)^2}{25} = \frac{-7 + 24i}{25}$と共役$\frac{-7 - 24i}{25}$を得る。もし$\zeta_0 := \psi_{\mathrm{H}}(\mathfrak{p}_5)$が$\zeta_0^m = 1$なら補題 44.1 (2)より$\zeta_0 \in \{\pm 1, \pm i\}$となるが、$-\frac{7}{25} \notin \mathbb{Z}$で矛盾する。$\blacksquare$

なお$k_1 = 1$へ下げても、法を$\mathfrak{m} = (1 + i)^3$に強めて$u \equiv 1 \pmod{\mathfrak{m}}$を満たす単元を$u = 1$だけに絞れば原始量指標を作れる（<!--ex:dedekind-hecke#exr-44-3|問題 {n}.3-->[問題 44.3](../exercises/ex44.md#exr-44-3)<!--/ex-->）。

次に、原始量指標$\psi_{\mathrm{H}}^*$をイデール類指標として読む手順を述べる（アデール・イデールや完備化の一般定義は<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.4 へ譲る）。イデール群$\mathbb{A}_K^\times$からの連続準同型$\chi = \prod_v \chi_v\colon \mathbb{A}_K^\times \to S^1$が主イデール部分群$K^\times$上で自明（恒等的に$1$）であるとき、商群上の連続準同型$\mathbb{A}_K^\times / K^\times \to S^1$が誘導される。このように主イデール上自明な$\chi$（および対応する商群上の準同型）を**イデール類指標**（idele class character）という。

各非零素イデアル$\mathfrak{p}$に関する$K$の完備化を$K_{\mathfrak{p}}$、その整数環を$\mathcal{O}_{\mathfrak{p}}$と書くと、局所成分$\chi_{\mathfrak{p}}$は$K_{\mathfrak{p}}^\times$上の連続指標$\chi_{\mathfrak{p}}\colon K_{\mathfrak{p}}^\times \to S^1$である。ここで局所単元群は$\mathcal{O}_{\mathfrak{p}}^\times$、一様化元$\varpi_{\mathfrak{p}}$は$\mathcal{O}_{\mathfrak{p}}$の極大イデアルを生成する元であり、$\chi_{\mathfrak{p}}$が未分岐（$\mathcal{O}_{\mathfrak{p}}^\times$上で自明）ならば$\chi_{\mathfrak{p}}$は一様化元での値$\chi_{\mathfrak{p}}(\varpi_{\mathfrak{p}})$だけで決まる。分岐する素イデアルたちの冪積として$\chi$の導手$\mathfrak{f}_\chi$が定まり、$\mathfrak{p} \nmid \mathfrak{f}_\chi$は$\chi_{\mathfrak{p}}$が未分岐であることに対応する。

[`[Rohr]`](../references/bibliography.md#bib-rohr)では、導手$\mathfrak{f}_{\psi_{\mathrm{H}}}$の原始ヘッケ量指標$\psi_{\mathrm{H}}^*$と導手$\mathfrak{f}_\chi = \mathfrak{f}_{\psi_{\mathrm{H}}}$のイデール類指標$\chi$の$1$対$1$対応が与えられている。すなわち[`[Rohr]`](../references/bibliography.md#bib-rohr) Lecture 2 の式 (2.14) が量指標から$\chi$を作り、同 Proposition 2.1 (a) により未分岐な$\mathfrak{p} \nmid \mathfrak{f}_\chi$での値は$\chi_{\mathfrak{p}}(\varpi_{\mathfrak{p}}) = \psi_{\mathrm{H}}^*(\mathfrak{p})$となる。

一方、分母を払って法$\mathfrak{f}_\chi$で$1$に合同な主元$\alpha \in K^\times$に対する剰余一致条件は[`[Rohr]`](../references/bibliography.md#bib-rohr) Lecture 1 の式 (1.10) で$\widetilde{\psi}_{\mathrm{H}}^*(\alpha\mathcal{O}_K) = \chi_\infty(\alpha)^{-1}$と定められている。同じ Lecture 1 §2, p. 8 の式 (1.12) 直後に記されたとおり、この合同条件を満たす主元の埋め込み像は$(\mathbb{R}^\times)^{r_1} \times (\mathbb{C}^\times)^{r_2}$で稠密である。無限成分の積$\chi_\infty$と定義 44.2 (1)の$\psi_\infty$はいずれもこの直積上の連続準同型から定まるので、そこでの一致は直積全体の一致を導く。したがって本書の定義 44.2 (2)の延長$\widetilde{\psi}_{\mathrm{H}}^*(\alpha\mathcal{O}_K) = \psi_\infty(\alpha)$とこの合同条件のもとで比べれば、$\chi_\infty$と$\psi_\infty$は$K^\times$全体でも

$$
\chi_\infty(\alpha) = \psi_\infty(\alpha)^{-1} \qquad (\alpha \in K^\times)
$$

という逆符号で結ばれる<!--mn:mn-44-4-->（実素点で$\mu_v = -t_v$、複素素点で$m_w = -k_w,\ \nu_w = -s_w$）。

::: margin mn-44-4 | イデール無限成分との逆符号規約 | という逆符号で結ばれる
たとえば$\chi = \lvert\cdot\rvert_{\mathbb{A}_K}^{-i\tau}$（$\tau \in \mathbb{R}$、導手$\mathcal{O}_K$）では、$\varpi_{\mathfrak{p}}$の局所絶対値が$\mathrm{N}(\mathfrak{p})^{-1}$ゆえ$\chi_{\mathfrak{p}}(\varpi_{\mathfrak{p}}) = \mathrm{N}(\mathfrak{p})^{i\tau}$（イデアル側$\psi_{\mathrm{H}}^*(\mathfrak{a}) = \mathrm{N}(\mathfrak{a})^{i\tau}$）となる一方、イデール無限成分は$\chi_\infty(\alpha) = \lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert^{-i\tau}$と指数が逆符号になります。
:::

---

<a id="sec-44-4"></a>
## §44.4 ヘッケ$L$関数と完備化・関数等式

::: prereq
### $\Gamma(s)$の無零点性と倍数公式 | <!--ref:gamma-function#thm-11-2|第{n}章 §{n}.2 定理 {n}.2-->[第11章 §11.2 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref-->・<!--ref:gamma-function#thm-11-3|§{n}.3 定理 {n}.3-->[§11.3 定理 11.3](./ch11-gamma-function-and-reflection.md#thm-11-3)<!--/ref-->
$1/\Gamma(s)$の整関数性（零点は$\mathbb{Z}_{\le 0}$）およびルジャンドルの倍数公式。

### $\xi(s)$の関数等式とディリクレ級数の正則性 | <!--ref:functional-equation#thm-13-2|第{n}章 §{n}.2 定理 {n}.2-->[第13章 §13.2 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->
$\Gamma_{\mathbb{R}}(s)\zeta(s) = \Gamma_{\mathbb{R}}(1 - s)\zeta(1 - s)$、および絶対収束半平面の正則性。

### ディリクレ$L$関数の関数等式とGRH | <!--ref:gauss-sums-functional-eq#thm-40-3|第{n}章 §{n}.4 定理 {n}.3-->[第40章 §40.4 定理 40.3](./ch40-gauss-sums-and-functional-equation.md#thm-40-3)<!--/ref-->・<!--ref:dirichlet-grh#def-41-1|第{n}章 §{n}.1 定義 {n}.1-->[第41章 §41.1 定義 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-1)<!--/ref-->
原始ディリクレ$L$関数の関数等式と根数$\varepsilon(\chi)$、およびディリクレGRHの定式化。

### デデキントゼータと$2$次体の分解公式 | <!--ref:dedekind-hecke#thm-44-1|§{n}.1 定理 {n}.1-->[§44.1 定理 44.1](#thm-44-1)<!--/ref-->・<!--ref:dedekind-hecke#thm-44-2|§{n}.2 定理 {n}.2-->[§44.2 定理 44.2](#thm-44-2)<!--/ref-->
$\zeta_K(s)$の絶対収束・オイラー積、および$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$。

### ヘッケ量指標と$\mathbb{Q}(i)$の無限位数例 | <!--ref:dedekind-hecke#def-44-2|§{n}.3 定義 {n}.2-->[§44.3 定義 44.2](#def-44-2)<!--/ref-->・<!--ref:dedekind-hecke#prop-44-1|命題 {n}.1-->[命題 44.1](#prop-44-1)<!--/ref-->
ユニタリ無限型・導手の定義、および$\mathbb{Q}(i)$上の$\psi_{\mathrm{H}}((\alpha)) = (\alpha/\lvert\alpha\rvert)^4$。
:::

ヘッケ量指標$\psi_{\mathrm{H}}$を重みに載せてヘッケ$L$関数を定義しよう。

<a id="def-44-3"></a>
> **定義 44.3（ヘッケ$L$関数$L(s, \psi_{\mathrm{H}})$）**
> 法$\mathfrak{m}$のヘッケ量指標$\psi_{\mathrm{H}}$に対し、少なくとも$\operatorname{Re}(s) > 1$において
>
> $$
> L(s, \psi_{\mathrm{H}})
> := \sum_{\substack{\mathfrak{a} \subseteq \mathcal{O}_K \\ \mathfrak{a} \ne (0)}} \frac{\psi_{\mathrm{H}}(\mathfrak{a})}{\mathrm{N}(\mathfrak{a})^s}
> = \sum_{n=1}^\infty \frac{c_{\psi_{\mathrm{H}}}(n)}{n^s}
> $$
>
> （$c_{\psi_{\mathrm{H}}}(n) := \sum_{\mathrm{N}(\mathfrak{a}) = n} \psi_{\mathrm{H}}(\mathfrak{a})$）を$\psi_{\mathrm{H}}$の**ヘッケ$L$関数**（Hecke $L$-function）という。

<!--ref:dedekind-hecke#prop-44-1|命題 {n}.1-->[命題 44.1](#prop-44-1)<!--/ref-->の$\psi_{\mathrm{H}}((\alpha)) = (\alpha/\lvert\alpha\rvert)^4$では、$n = 1, 2, 3, 4$で$c_{\psi_{\mathrm{H}}}(n) = 1, -1, 0, 1$となり、ノルム$5$では共役素イデアル対$\mathfrak{p}_5, \overline{\mathfrak{p}}_5$の和として

$$
c_{\psi_{\mathrm{H}}}(5)
= \frac{-7 + 24i}{25} + \frac{-7 - 24i}{25}
= -\frac{14}{25}
$$

が現れる。$\zeta_{\mathbb{Q}(i)}(s)$の係数$a_{\mathbb{Q}(i)}(5) = 2$が$-\frac{14}{25}$へ変わり、同じノルムでも偏角を区別している。

<a id="prop-44-2"></a>
> **命題 44.2（ヘッケ$L$関数のオイラー積と原始・誘導の有限因子差）**
> 法$\mathfrak{m}$のヘッケ量指標$\psi_{\mathrm{H}}$について次が成り立つ。
>
> 1. **絶対収束とオイラー積**：$L(s, \psi_{\mathrm{H}})$は$\operatorname{Re}(s) > 1$で絶対かつ広義一様収束して正則・非零であり、
>
>    $$
>    L(s, \psi_{\mathrm{H}})
>    = \prod_{\mathfrak{p}} \left(1 - \frac{\psi_{\mathrm{H}}(\mathfrak{p})}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1}
>    = \prod_{\mathfrak{p} \nmid \mathfrak{m}} \left(1 - \frac{\psi_{\mathrm{H}}(\mathfrak{p})}{\mathrm{N}(\mathfrak{p})^s}\right)^{-1}
>    $$
>
>    が絶対かつ広義一様収束する。
> 2. **原始と誘導の有限因子関係**：$\psi_{\mathrm{H}}$の導手を$\mathfrak{f}_{\psi_{\mathrm{H}}} \mid \mathfrak{m}$、原始量指標を$\psi_{\mathrm{H}}^*$とすると、$\operatorname{Re}(s) > 1$（解析接続後の正則域全体）で
>
>    $$
>    L(s, \psi_{\mathrm{H}})
>    = L(s, \psi_{\mathrm{H}}^*) \prod_{\substack{\mathfrak{p} \mid \mathfrak{m} \\ \mathfrak{p} \nmid \mathfrak{f}_{\psi_{\mathrm{H}}}}} \left(1 - \frac{\psi_{\mathrm{H}}^*(\mathfrak{p})}{\mathrm{N}(\mathfrak{p})^s}\right)
>    $$
>
>    が成り立つ。

**証明.** **(1)** $\sigma := \operatorname{Re}(s) > 1$とおく。$\lvert c_{\psi_{\mathrm{H}}}(n)\rvert \le a_K(n)$と<!--ref:dedekind-hecke#thm-44-1|定理 {n}.1-->[定理 44.1](#thm-44-1)<!--/ref--> (1)、<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (1)から絶対・広義一様収束と正則性が従い、$\lvert\psi_{\mathrm{H}}(\mathfrak{p})\mathrm{N}(\mathfrak{p})^{-s}\rvert \le \mathrm{N}(\mathfrak{p})^{-\sigma}$から定理 44.1 (2)と同様にオイラー積と無零点性を得る。

**(2)** $\mathfrak{p} \nmid \mathfrak{m}$では$\psi_{\mathrm{H}}(\mathfrak{p}) = \psi_{\mathrm{H}}^*(\mathfrak{p})$、$\mathfrak{p} \mid \mathfrak{f}_{\psi_{\mathrm{H}}}$（このとき$\mathfrak{p} \mid \mathfrak{m}$）では$\psi_{\mathrm{H}}(\mathfrak{p}) = \psi_{\mathrm{H}}^*(\mathfrak{p}) = 0$と双方$0$であり、$\mathfrak{p} \mid \mathfrak{m}$かつ$\mathfrak{p} \nmid \mathfrak{f}_{\psi_{\mathrm{H}}}$では$\psi_{\mathrm{H}}(\mathfrak{p}) = 0$となる。よって$\operatorname{Re}(s) > 1$で(1)のオイラー積を$L(s, \psi_{\mathrm{H}}^*)$の積から分離して等式を得て、一致の定理で正則域全体へ延ばす。$\blacksquare$

非原始指標に掛かる追加因子$1 - \psi_{\mathrm{H}}^*(\mathfrak{p})\mathrm{N}(\mathfrak{p})^{-s}$（$\mathfrak{p} \mid \mathfrak{m},\ \mathfrak{p} \nmid \mathfrak{f}_{\psi_{\mathrm{H}}}$）の零点では、$\psi_{\mathrm{H}}^*(\mathfrak{p}) = e^{i\theta_{\mathfrak{p}}}$（$\theta_{\mathfrak{p}} \in \mathbb{R}$）とおくと$e^{s\log\mathrm{N}(\mathfrak{p})} = e^{i\theta_{\mathfrak{p}}}$の両辺の絶対値$\mathrm{N}(\mathfrak{p})^{\operatorname{Re}(s)} = 1$（$\mathrm{N}(\mathfrak{p}) \ge 2$）から実部$\operatorname{Re}(s) = 0$が従い、偏角の比較から**虚軸**上の点列$s = \frac{i(\theta_{\mathfrak{p}} + 2\pi k)}{\log\mathrm{N}(\mathfrak{p})}$（$k \in \mathbb{Z}$）を得る。よって$\operatorname{Re}(s) > 0$内の零点は変わらないが、余分な有限因子があれば原始指標と同じ形の$s \leftrightarrow 1 - s$の対称性は保たれない。したがって関数等式は**原始量指標**に対して定める。

<a id="thm-44-3"></a>
> **定理 44.3（完備ヘッケ$L$関数の解析接続と関数等式）**
> 代数体$K$（体判別式$d_K$、実埋め込み$r_1$個、代表複素埋め込み$r_2$個）上のユニタリなイデール類指標$\chi = \prod_v \chi_v$（導手$\mathfrak{f}_\chi$の原始量指標$\psi_{\mathrm{H}}^*$に対応）をとる。実・複素ガンマ因子$\Gamma_{\mathbb{R}}(s) := \pi^{-s/2}\Gamma\bigl(\frac{s}{2}\bigr),\ \Gamma_{\mathbb{C}}(s) := 2(2\pi)^{-s}\Gamma(s)$と無限成分（実素点で$\chi_v(x) = \operatorname{sgn}(x)^{\varepsilon_v}\lvert x\rvert^{i\mu_v}$、複素素点で$\chi_w(z) = (z/\lvert z\rvert)^{m_w}\lvert z\rvert^{2i\nu_w}$；$\varepsilon_v \in \{0, 1\},\ m_w \in \mathbb{Z},\ \mu_v = -t_v,\ m_w = -k_w,\ \nu_w = -s_w$）を用いて
>
> $$
> L_\infty(s, \chi)
> := \prod_{v\text{ 実}} \Gamma_{\mathbb{R}}(s + i\mu_v + \varepsilon_v)
> \prod_{w\text{ 複素}} \Gamma_{\mathbb{C}}\!\left(s + i\nu_w + \frac{\lvert m_w\rvert}{2}\right)
> $$
>
> と定め、判別式・導手の冪を含めない完備$L$関数を$\widehat{L}(s, \chi) := L_\infty(s, \chi)\,L(s, \chi)$（$\operatorname{Re}(s) > 1$、$L(s, \chi) = L(s, \psi_{\mathrm{H}}^*)$）とおく。このとき次が成り立つ。
>
> 1. **有理型解析接続と極の位置**
>    $\widehat{L}(s, \chi)$は$\mathbb{C}$上の有理型関数へ接続される。ある$\tau \in \mathbb{R}$で$\chi = \lvert\cdot\rvert_{\mathbb{A}_K}^{-i\tau}$（すなわち$\psi_{\mathrm{H}}^*(\mathfrak{a}) = \mathrm{N}(\mathfrak{a})^{i\tau},\ \mathfrak{f}_\chi = \mathcal{O}_K,\ L(s, \chi) = \zeta_K(s - i\tau)$）となるときに限り、$\widehat{L}(s, \chi)$は**$s = i\tau$と$s = 1 + i\tau$に単純極**を持ち$\mathbb{C} \setminus \{i\tau, 1 + i\tau\}$で正則であり、すべての$\tau \in \mathbb{R}$で$\chi \ne \lvert\cdot\rvert_{\mathbb{A}_K}^{-i\tau}$なら$\widehat{L}(s, \chi)$は**$\mathbb{C}$上の整関数**である。
> 2. **関数等式**
>    $\lvert W(\chi)\rvert = 1$なる定数$W(\chi) \in \mathbb{C}$が存在し、$\mathbb{C}$上有理型関数として
>
>    $$
>    \widehat{L}(s, \chi)
>    = W(\chi)\,\bigl(\lvert d_K\rvert\,\mathrm{N}(\mathfrak{f}_\chi)\bigr)^{1/2 - s}\,\widehat{L}(1 - s, \chi^{-1})
>    $$
>
>    が成り立つ。

定理 44.3 の一般の場合はポーリンの講義録[`[Paulin]`](../references/bibliography.md#bib-paulin) §10.7, Definition 10.7.1, Theorem 10.7.2, p. 95 による。判別式と導手の冪を外に出す<!--mn:mn-44-5-->この規約では、同書の$\Lambda(\chi, s)$が本書の$\widehat{L}(s, \chi)$に当たる。証明はラマクリシュナンとヴァレンザの[`[RV99]`](../references/bibliography.md#bib-rv99) §7.4, Theorem 7-19 を参照されたい。

::: margin mn-44-5 | 完備化の規約と参考文献の向き | 判別式と導手の冪を外に出す
[`[RV99]`](../references/bibliography.md#bib-rv99) §7.4 Theorem 7-19 では$1 - s$側を左辺に、$s$側と$\varepsilon$因子を右辺に置くので、因子をそのまま本書の右辺へ写せません。なお本書の式で$A = \lvert d_K\rvert\mathrm{N}(\mathfrak{f}_\chi)$とし$\Lambda(s, \chi) = A^{s/2}\widehat{L}(s, \chi)$と置くなら$\Lambda(s, \chi) = W(\chi)\Lambda(1 - s, \chi^{-1})$となります（<!--ch:gauss-sums-functional-eq-->[第40章](./ch40-gauss-sums-and-functional-equation.md)<!--/ch-->の$\xi(s, \chi)$はパリティ$\varepsilon_1 \in \{0, 1\}$を含む$q^{(s + \varepsilon_1)/2}$を用いています）。
:::

なお定理 44.3 の無限素点成分と$\Gamma$因子$L_\infty(s, \chi)$は[`[Rohr]`](../references/bibliography.md#bib-rohr) Lecture 2 の式 (2.24)–(2.26) に一致している。以下ではこの定理 44.3 と本書の既習事項から、有限部分$L(s, \chi)$の極・零点位数と虚$2$次体の関数等式を手計算で導く。

<!--ref:gamma-function#thm-11-2|第{n}章 定理 {n}.2-->[第11章 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref--> (2)より$1/L_\infty(s, \chi)$は整関数である。よってすべての$\tau \in \mathbb{R}$で$\chi \ne \lvert\cdot\rvert_{\mathbb{A}_K}^{-i\tau}$ならば有限部分$L(s, \chi) = \widehat{L}(s, \chi)/L_\infty(s, \chi)$も整関数である。

一方、ある$\tau \in \mathbb{R}$で$\chi = \lvert\cdot\rvert_{\mathbb{A}_K}^{-i\tau}$のときは、逆符号規約より$\mu_v = \nu_w = -\tau$（$\varepsilon_v = m_w = 0$）ゆえ$L_\infty(s, \chi) = \Gamma_{\mathbb{R}}(s - i\tau)^{r_1}\Gamma_{\mathbb{C}}(s - i\tau)^{r_2} = L_\infty(s - i\tau, \mathbf{1})$、すなわち$\widehat{L}(s, \chi) = \widehat{L}(s - i\tau, \mathbf{1})$とシフトで表される。

ここで自明指標$\mathbf{1}$の関数等式において$s$を$s - i\tau$に置き換えると、$\widehat{L}(1 - (s - i\tau), \mathbf{1}) = \widehat{L}(1 - s, \chi^{-1})$かつ$\lvert d_K\rvert^{1/2 - (s - i\tau)} = \lvert d_K\rvert^{i\tau}\lvert d_K\rvert^{1/2 - s}$となるため、絶対値$1$の位相因子$\lvert d_K\rvert^{i\tau}$が定数に入り

$$
W\bigl(\lvert\cdot\rvert_{\mathbb{A}_K}^{-i\tau}\bigr) = \lvert d_K\rvert^{i\tau} W(\mathbf{1})
$$

を満たす。

$2$つの極のうち$s = 1 + i\tau$では、$L_\infty(1 + i\tau, \chi) = \Gamma_{\mathbb{R}}(1)^{r_1}\Gamma_{\mathbb{C}}(1)^{r_2} = \pi^{-r_2} \ne 0$（正則非零）ゆえ、割り算$\zeta_K(s - i\tau) = \widehat{L}(s, \chi)/L_\infty(s, \chi)$により有限部分$\zeta_K(s - i\tau)$も$s = 1 + i\tau$に単純極を持つ。

もう一つの$s = i\tau$では、分子$\widehat{L}(s, \chi)$が$1$位の極を持つのに対し、分母$L_\infty(s, \chi)$は$\Gamma_{\mathbb{R}}(s - i\tau),\ \Gamma_{\mathbb{C}}(s - i\tau)$が各々$1$位の極を持つため$r_1 + r_2$位の極を持つ。よって割り算$\widehat{L}(s, \chi)/L_\infty(s, \chi)$における極の位数の差から、有限部分$\zeta_K(s - i\tau)$は$s = i\tau$で正則かつ零点位数$r_1 + r_2 - 1$（$r_1 + r_2 = 1$なら有限非零、実$2$次体は<!--ex:dedekind-hecke#exr-44-4|問題 {n}.4-->[問題 44.4](../exercises/ex44.md#exr-44-4)<!--/ex-->）となり、完備化すると極の振る舞いが変わる<!--mn:mn-44-6-->。

::: margin mn-44-6 | 完備$L$関数と有限$L$関数の極の差 | 完備化すると極の振る舞いが変わる
$K = \mathbb{Q},\ \tau = 0$のとき$\widehat{L}(s, \mathbf{1}) = \pi^{-s/2}\Gamma(s/2)\zeta(s)$は$s = 0, 1$に単純極を持ちますが、有限部分$\zeta(s)$は$s = 1$のみに極を持ち$\zeta(0) = -\frac{1}{2} \ne 0$（$r_1 + r_2 - 1 = 0$）です。$s = i\tau$の極は完備化のみに現れます。
:::

次に虚$2$次体$K = \mathbb{Q}(\sqrt{D})$（$D < 0,\ d_K = \Delta < 0,\ r_1 = 0,\ r_2 = 1$）の**自明指標$\chi = \mathbf{1}$（$\tau = 0$）**を検算する。$L(s, \mathbf{1}) = \zeta(s)L(s, \chi_\Delta)$（定理 44.2 (1)）かつ$L_\infty(s, \mathbf{1}) = \Gamma_{\mathbb{C}}(s)$であり、<!--ref:gamma-function#thm-11-3|第{n}章 定理 {n}.3-->[第11章 定理 11.3](./ch11-gamma-function-and-reflection.md#thm-11-3)<!--/ref--> (3)（倍数公式）を$\frac{s}{2}$に適用すると

$$
\Gamma_{\mathbb{R}}(s)\Gamma_{\mathbb{R}}(s + 1)
= \pi^{-s - 1/2}\cdot 2^{1 - s}\sqrt{\pi}\,\Gamma(s)
= \Gamma_{\mathbb{C}}(s)
$$

を得る。<!--ref:dedekind-hecke#lem-44-2|補題 {n}.2-->[補題 44.2](#lem-44-2)<!--/ref-->より$\chi_\Delta$は法$q := \lvert\Delta\rvert = \lvert d_K\rvert$の原始奇実指標（$\chi_\Delta(-1) = -1$）ゆえ、<!--ref:functional-equation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref--> (1)と<!--ref:gauss-sums-functional-eq#thm-40-3|第{n}章 定理 {n}.3-->[第40章 定理 40.3](./ch40-gauss-sums-and-functional-equation.md#thm-40-3)<!--/ref--> (1)（$\xi(s, \chi_\Delta) = q^{(s + 1)/2}\Gamma_{\mathbb{R}}(s + 1)L(s, \chi_\Delta)$）を掛けて

$$
\begin{aligned}
q^{(s + 1)/2}\widehat{L}(s, \mathbf{1})
&= \bigl(\Gamma_{\mathbb{R}}(s)\zeta(s)\bigr)\bigl(q^{(s + 1)/2}\Gamma_{\mathbb{R}}(s + 1)L(s, \chi_\Delta)\bigr) \\
&= \varepsilon(\chi_\Delta)\,q^{(2 - s)/2}\widehat{L}(1 - s, \mathbf{1})
\end{aligned}
$$

を得る。$q^{(s + 1)/2}$で割れば指数差が$\frac{1}{2} - s$となり、$\widehat{L}(s, \mathbf{1}) = \varepsilon(\chi_\Delta)\,\lvert d_K\rvert^{1/2 - s}\,\widehat{L}(1 - s, \mathbf{1})$が導かれ、定理 44.3 (2)との一致から$W(\mathbf{1}) = \varepsilon(\chi_\Delta)$と読める。とくに$K = \mathbb{Q}(i)$（$q = 4$）では$G(\chi_{-4}) = e(1/4) - e(3/4) = 2i$より$\tau = 0$で$\varepsilon(\chi_{-4}) = i^{-1}\frac{2i}{2} = 1$すなわち$W(\mathbf{1}) = 1$である（$\tau \ne 0$では$W(\lvert\cdot\rvert_{\mathbb{A}_{\mathbb{Q}(i)}}^{-i\tau}) = 4^{i\tau}$）。

なお本書が<!--ref:dirichlet-grh#def-41-1|第{n}章 定義 {n}.1-->[第41章 定義 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-1)<!--/ref-->で定式化し<!--ch:main-inequality-->[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->で主要な定理を用いて導くのは$\zeta(s)$のリーマン予想とディリクレ$L$関数のGRHであり、$2$次体のゼータへの帰結は<!--ch:unconditional-consequences-->[第61章](../outline.md#ch-unconditional-consequences)<!--/ch-->で、本書と別に公表された一般の数体の結果は<!--ch:epilogue-->[終章](../outline.md#ch-epilogue)<!--/ch-->で扱う。

::: tip ここを覚えておこう（後の章への伏線）：虚2次体からCM体へ、そしてヘッケ$L$値の比へ
次章<!--ch:lattice-poisson-theta-->[第45章](./ch45-lattice-poisson-and-theta-series.md)<!--/ch-->はガウス整数の二平方和から多変数ポアソン和と$E_8$格子の$240$本へ進み、<!--ch:modular-forms-theta-->[第46章](./ch46-lattice-theta-and-modular-forms.md)<!--/ch-->で基本領域と零点数から次元を絞り、<!--ch:lattice-theta-poincare-->[第47章](./ch47-lattice-theta-and-poincare-series.md)<!--/ch-->で全点数を決めます。続く<!--ch:hermitian-lattices-->[第48章](./ch48-hermitian-lattices-and-definite-unitary.md)<!--/ch-->〜<!--ch:algebraic-automorphic-forms-->[第49章](./ch49-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->でCM体上のエルミート格子と代数的保型形式を構築し、第VIII部では同じ正規化で二つのリフトを比較するために<!--ch:doubling-rallis-->[第55章](./ch55-doubling-method-and-rallis-formula.md)<!--/ch-->のラリス内積公式でひねりの比をとって**ヘッケ$L$値の比**を取り出し、<!--ch:arithmetic-lower-bound-->[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->（[`[Ser26]`](../references/bibliography.md#bib-ser26) 定理C）の算術的下界と<!--ch:main-inequality-->[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->の主要不等式へ結びます。
:::

---

<a id="sec-44-5"></a>
## §44.5 演習問題

---

<a id="col-44-01"></a>
::: info 章末余白コラム：エーリッヒ・ヘッケ——1917年のデデキントゼータ関数から量指標へ
1870年代にデデキントはイデアル論とともに$\zeta_K(s)$を導入した（[`[IdealHist]`](../references/bibliography.md#bib-idealhist)）。本編<!--ref:dedekind-hecke#sec-44-2|§{n}.2-->[§44.2](#sec-44-2)<!--/ref-->で扱った$2$次体では、$\zeta(s)L(s, \chi_\Delta)$という因数分解が関数等式への近道だった。では、この近道に頼らず、どんな数体にも通用する証明を与えられるだろうか。

伝記資料[`[HeckeHist]`](../references/bibliography.md#bib-heckehist)およびカルティエのゼータ関数史論考[`[Cart93]`](../references/bibliography.md#bib-cart93)（文献表 `[H1917]` と `[H1918-1920]`）が区別する通り、**エーリッヒ・ヘッケ**（Erich Hecke）はこれを$2$段階で解決した。まず**1917年**の論文（`[H1917]`）では$K$の実・複素埋め込み空間上の多変数テータ関数とポアソン和公式により、一般の代数体$K$の$\zeta_K(s)$の解析接続と関数等式を確立した。

続いて**1918年と1920年の2論文**（`[H1918-1920]`）でヘッケは、生成元の無限埋め込みにおける偏角・大きさの連続因子（本編<!--ref:dedekind-hecke#def-44-2|§{n}.3 定義 {n}.2-->[§44.3 定義 44.2](#def-44-2)<!--/ref-->の無限型）を取り込んだ**量指標**（Größencharaktere）とその$L$関数を導入し、関数等式を証明した。本編で見た$\mathbb{Z}[i]$の$p = 5$の例では、$\zeta_{\mathbb{Q}(i)}(s)$が$(2 + i)$と$(2 - i)$を$1 + 1 = 2$と合算して区別できなかったのに対し、量指標は両者を$\frac{-7 \pm 24i}{25}$として分離し和を$-\frac{14}{25}$へ変えることで、角度方向の素イデアル分布まで解析可能にしたのである。

この枠組みは**1950年**の**ジョン・テイト**（John Tate）の博士論文（[`[Tat1950]`](../references/bibliography.md#bib-tat1950)）でアデール・イデール上の調和解析へ統合され、定理 44.3 の現代的定式化へ受け継がれている。
:::
