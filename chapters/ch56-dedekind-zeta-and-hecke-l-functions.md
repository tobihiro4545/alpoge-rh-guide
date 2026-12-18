# 第<!--chnum:dedekind-hecke-->56<!--/chnum-->章 デデキントゼータ関数と素イデアルのオイラー積——2次体の分解と二平方和公式

<!--ch:prime-ideal-factorization-->[第53章](./ch53-ideals-and-prime-ideal-factorization.md)<!--/ch-->では任意の代数体$K$の整数環$\mathcal{O}_K$で素イデアル一意分解（<!--ref:prime-ideal-factorization#thm-53-1|§{n}.2 定理 {n}.1-->[§53.2 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)）を証明し、<!--ch:prime-splitting-quadratic..cm-fields-inert-primes-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)〜[第55章](./ch55-cm-fields-and-inert-primes.md)<!--/ch-->では基本等式$\sum e_i f_i = [K : \mathbb{Q}]$のもとで$2$次体の素数$p$が分解・不活性・分岐の$3$通りに分類されることと、CM体の内在的複素共役および相対不活性素数を確かめた。

この素イデアルの算術から、次の中心的な問いが立ち上がる。有理素数$p$の代わりに代数体$K$の非零素イデアル$\mathfrak{p}$全体を走るオイラー積——**デデキントゼータ関数**$\zeta_K(s)$——を組み立てたとき、$2$次体$\mathbb{Q}(\sqrt{D})$における分解・不活性・分岐の違いはオイラー因子をどう変え、なぜ整数$n$を二平方和$n = x^2 + y^2$で表す個数$r_2(n)$の数え上げが$\zeta(s)$とディリクレ$L$関数$L(s, \chi_{-4})$の積に出会うのか。

本章ではまず<!--ref:dedekind-hecke#sec-56-1|§{n}.1-->[§56.1](#sec-56-1)<!--/ref-->で非零元ではなくイデアルを数える理由を$\mathbb{Q}(\sqrt{2})$・$\mathbb{Q}(\sqrt{-5})$の障害で確認し、ガウス整数環$\mathbb{Z}[i]$のユークリッド除法から二平方和とイデアル個数の対応$a_{\mathbb{Q}(i)}(n) = \frac{1}{4}r_2(n)$を示す。続いて<!--ref:dedekind-hecke#sec-56-2|§{n}.2-->[§56.2](#sec-56-2)<!--/ref-->で一般の代数体$K$における**デデキントゼータ関数**$\zeta_K(s)$の絶対収束と素イデアル・オイラー積を証明し、<!--ref:dedekind-hecke#sec-56-3|§{n}.3-->[§56.3](#sec-56-3)<!--/ref-->で同じ素数$p = 5$を異なる$2$次体で比べたうえで、基本判別式指標$\chi_\Delta$の原始性（<!--ref:dedekind-hecke#lem-56-2|補題 {n}.2-->[補題 56.2](#lem-56-2)<!--/ref-->）と分解公式$\zeta_{\mathbb{Q}(\sqrt{D})}(s) = \zeta(s)L(s, \chi_\Delta)$およびヤコビの二平方和公式（<!--ref:dedekind-hecke#thm-56-2|定理 {n}.2-->[定理 56.2](#thm-56-2)<!--/ref-->）を証明する。さらに、同じノルム$5$をもつ共役素イデアル$(2 + i)$と$(2 - i)$を区別する重み（**ヘッケ量指標**）は次章<!--ch:hecke-l-functions-->[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->で導入し、ここで確立した$\chi_\Delta$の原始性と$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$は、後の第XVII部<!--ch:abelian-dedekind-short-intervals-->[第88章](./ch88-abelian-fields-and-short-interval-primes.md)<!--/ch-->で$2$次体の素イデアル冪和とデデキントゼータのリーマン予想を導く土台になる。

---

<a id="sec-56-1"></a>
## §56.1 ガウス整数環のユークリッド除算と二平方和・イデアル個数

::: prereq
### 代数的整数とノルム・単元判定 | <!--ref:number-fields#def-52-1|第{n}章 §{n}.1 定義 {n}.1-->[第52章 §52.1 定義 52.1](./ch52-number-fields-and-inert-primes.md#def-52-1)<!--/ref-->・<!--ref:number-fields#prop-52-1|§{n}.2 命題 {n}.1-->[§52.2 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->
代数的整数の定義、ノルム$\mathrm{N}_{K/\mathbb{Q}}(\alpha)$、および$\alpha \in \mathcal{O}_K$に対する$\alpha \in \mathcal{O}_K^\times \iff \mathrm{N}_{K/\mathbb{Q}}(\alpha) = \pm 1$。

### $2$次体の整数環と単項イデアルの絶対ノルム | <!--ref:number-fields#thm-52-1|第{n}章 §{n}.3 定理 {n}.1-->[第52章 §52.3 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 §{n}.3 定理 {n}.2-->[第53章 §53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref-->
$\mathcal{O}_{\mathbb{Q}(\sqrt{D})}$、イデアルの絶対ノルム、および$\mathrm{N}(\alpha\mathcal{O}_K) = \lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert$。
:::

リーマンゼータ関数$\zeta(s) = \sum_{n=1}^\infty n^{-s}$を一般の代数体$K$の整数環$\mathcal{O}_K$へ移すとき、整数の代わりに非零元$\alpha \in \mathcal{O}_K \setminus \{0\}$を数えると$2$つの障害が起きる。第$1$に、単元倍$\alpha \mapsto u\alpha$（$u \in \mathcal{O}_K^\times$）で体ノルムの絶対値$\lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert$が不変なため、$\mathbb{Q}(\sqrt{2})$のように単元が無限個ある体ではノルムの絶対値が等しい元が無限個現れて級数が発散する。実際、$1 + \sqrt{2}$はノルム$-1$の単元で、$1$より大きいから正の整数乗はすべて異なる。

第$2$に、$\mathbb{Q}(\sqrt{-5})$の整数環$\mathbb{Z}[\sqrt{-5}]$には非単項の素イデアルがある。生成元を単元倍まで数えても単項イデアルしか拾えず、係数の乗法性が崩れる（具体例は<!--ex:dedekind-hecke#exr-56-1|問題 {n}.1-->[問題 56.1](../exercises/ex56.md#exr-56-1)<!--/ex--> (2)）。

そこで元の代わりに**非零整イデアル**$\mathfrak{a} \subseteq \mathcal{O}_K$全体を絶対ノルム$\mathrm{N}(\mathfrak{a}) := \#(\mathcal{O}_K/\mathfrak{a})$で数える。まずガウス数体$K = \mathbb{Q}(i)$（$D = -1,\ \Delta = -4,\ \mathcal{O}_K = \mathbb{Z}[i]$）で、$\mathrm{N}_{K/\mathbb{Q}}(x + iy) = x^2 + y^2$と二平方和個数$r_2(n)$の対応を見よう。$\mathbb{Z}[i]$では単元倍の違いを除いた生成元の個数<!--mn:mn-56-1-->が単項イデアルの個数に一致し、$\frac{1}{4}r_2(n)$を与える。

::: margin mn-56-1 | 生成元と単項イデアルの対応 | 単元倍の違いを除いた生成元の個数
$\mathbb{Z}$では$\mathbb{Z}^\times = \{\pm 1\}$の位数$2$で割って正整数$n \ge 1$を取り出します。$\mathbb{Z}[i]$では単元が$\{\pm 1, \pm i\}$の$4$個あるため、$x^2 + y^2 = n$の整数解の個数$r_2(n)$を$4$で割った値がノルム$n$のイデアル個数になります。
:::

<a id="lem-56-1"></a>
> **補題 56.1（ガウス整数環$\mathbb{Z}[i]$のユークリッド除法・単項イデアル性と二平方和計数）**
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

**(2)** <!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (1)より$x + iy \in \mathbb{Z}[i]^\times \iff x^2 + y^2 = 1$ゆえ$\mathbb{Z}[i]^\times = \{\pm 1, \pm i\}$。また$\zeta \in \mathbb{Q}(i)$が$\zeta^m = 1$（$m \in \mathbb{N}$）を満たせばモニック整数係数多項式$X^m - 1$の根なので<!--ref:number-fields#def-52-1|第{n}章 定義 {n}.1-->[第52章 定義 52.1](./ch52-number-fields-and-inert-primes.md#def-52-1)<!--/ref-->より$\zeta \in \mathbb{Z}[i]$、$\zeta \cdot \zeta^{m-1} = 1$より$\zeta \in \{\pm 1, \pm i\}$である。(1)から絶対ノルム$n$の非零イデアルはすべて$(x + iy)$（$x^2 + y^2 = n$）の形をとり、各イデアルの生成元は単元倍$u(x + iy)$のちょうど$4$通りゆえ$a_{\mathbb{Q}(i)}(n) = \frac{1}{4}r_2(n)$である。$\blacksquare$

---

<a id="sec-56-2"></a>
## §56.2 デデキントゼータ関数$\zeta_K(s)$の収束と素イデアルのオイラー積

::: prereq
### ディリクレ級数の正則性と無限積 | <!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:infinite-products#thm-11-1|第{n}章 §{n}.1 定理 {n}.1-->[第11章 §11.1 定理 11.1](./ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref-->
絶対収束半平面の正則性・$\zeta(s)$のオイラー積、および無限積の絶対・広義一様収束判定。

### 素イデアル一意分解と絶対ノルムの乗法性 | <!--ref:prime-ideal-factorization#thm-53-1|第{n}章 §{n}.2 定理 {n}.1-->[第53章 §53.2 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-2|§{n}.3 定理 {n}.2-->[§53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref-->
$\mathcal{O}_K$における非零真イデアルの素イデアル一意分解、および$\mathrm{N}(\mathfrak{a}\mathfrak{b}) = \mathrm{N}(\mathfrak{a})\mathrm{N}(\mathfrak{b})$。

### 素数上の素イデアルと基本等式 | <!--ref:prime-splitting-quadratic#def-54-1|第{n}章 §{n}.2 定義 {n}.1-->[第54章 §54.2 定義 54.1](./ch54-prime-splitting-and-quadratic-laws.md#def-54-1)<!--/ref-->・<!--ref:prime-splitting-quadratic#thm-54-1|定理 {n}.1-->[定理 54.1](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-1)<!--/ref-->
$\mathfrak{p} \cap \mathbb{Z} = p\mathbb{Z}$、$p\mathcal{O}_K = \prod_{i=1}^g \mathfrak{p}_i^{e_i}$における$e_i, f_i, g$、および$\sum_{i=1}^g e_i f_i = [K : \mathbb{Q}]$。

### ガウス整数環の単項性と二平方和計数 | <!--ref:dedekind-hecke#lem-56-1|§{n}.1 補題 {n}.1-->[§56.1 補題 56.1](#lem-56-1)<!--/ref-->
$\mathbb{Z}[i]$のすべての非零イデアルの単項性、$\mathbb{Z}[i]^\times = \{\pm 1, \pm i\}$、および$a_{\mathbb{Q}(i)}(n) = r_2(n)/4$。
:::

補題 56.1 (2)で$n = 1, \dots, 5$のイデアルを見ると、$n = 1$は$\mathbb{Z}[i]$（$1$個）、$n = 2$は$(1 + i) = (1 - i)$（$1$個）、$n = 3$は$0$個、$n = 4$は$(2) = (1 + i)^2$（$1$個）、$n = 5$は$x^2 + y^2 = 5$の$8$解が相異なる共役素イデアル$(2 + i)$と$(2 - i)$に分かれて$a_{\mathbb{Q}(i)}(5) = 2$となる。

一般の代数体$K$（次数$m := [K : \mathbb{Q}]$）でも、絶対ノルム$n$の非零整イデアル$\mathfrak{a} \subseteq \mathcal{O}_K$の個数を$a_K(n)$とおくと、$n = 1$では<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 §{n}.3 定理 {n}.2-->[第53章 §53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1)より$\mathrm{N}(\mathfrak{a}) = 1 \iff \mathfrak{a} = \mathcal{O}_K$ゆえ$a_K(1) = 1$である。

また非零素イデアル$\mathfrak{p}$は剰余環$\mathcal{O}_K/\mathfrak{p}$が有限体ゆえ一意な素数標数$p \in \mathcal{P}$をもち、<!--ref:prime-splitting-quadratic#def-54-1|第{n}章 定義 {n}.1-->[第54章 定義 54.1](./ch54-prime-splitting-and-quadratic-laws.md#def-54-1)<!--/ref--> (1)より$\mathfrak{p} \cap \mathbb{Z} = p\mathbb{Z}$（$\mathfrak{p} \mid p\mathcal{O}_K,\ \mathrm{N}(\mathfrak{p}) = p^{f_{\mathfrak{p}}}$）となる。したがって$n \ge 2$で$\mathrm{N}(\mathfrak{a}) = n$なる$\mathfrak{a} = \prod_i \mathfrak{p}_i^{k_i}$では各素数$p \mid n$の上にある高々$m$個の素イデアル（<!--ref:prime-splitting-quadratic#thm-54-1|第{n}章 定理 {n}.1-->[第54章 定理 54.1](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-1)<!--/ref--> (1)）と$1 \le k_i \le \nu_p(n)$しか現れないため、すべての$n \in \mathbb{N}$で$a_K(n) < \infty$である。

<a id="def-56-1"></a>
> **定義 56.1（デデキントゼータ関数$\zeta_K(s)$）**
> 代数体$K$とその整数環$\mathcal{O}_K$に対し、少なくとも$\operatorname{Re}(s) > 1$において（絶対収束することは<!--ref:dedekind-hecke#thm-56-1|定理 {n}.1-->[定理 56.1](#thm-56-1)<!--/ref-->で示す）、すべての非零整イデアルを走る級数
>
> $$
> \zeta_K(s) := \sum_{\substack{\mathfrak{a} \subseteq \mathcal{O}_K \\ \mathfrak{a} \ne (0)}} \frac{1}{\mathrm{N}(\mathfrak{a})^s}
> = \sum_{n=1}^\infty \frac{a_K(n)}{n^s}
> $$
>
> を$K$の**デデキントゼータ関数**（Dedekind zeta function）という。ここで$a_K(n) := \#\{\mathfrak{a} \subseteq \mathcal{O}_K : \mathfrak{a} \ne (0),\ \mathrm{N}(\mathfrak{a}) = n\}$である（$\zeta_{\mathbb{Q}}(s) = \zeta(s)$）。

<a id="thm-56-1"></a>
> **定理 56.1（デデキントゼータ関数の絶対収束・正則性と素イデアル・オイラー積）**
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

**証明.** **(1)** $p\mathcal{O}_K = \prod_{i=1}^{g_p} \mathfrak{p}_i^{e_i}$（$\mathrm{N}(\mathfrak{p}_i) = p^{f_i}$）では<!--ref:prime-splitting-quadratic#thm-54-1|第{n}章 定理 {n}.1-->[第54章 定理 54.1](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-1)<!--/ref--> (1)より$\sum_{i=1}^{g_p} e_i f_i = m$かつ$g_p \le m$である。$\sigma > 1$では$(1 - p^{-f_i\sigma})^{-1} \le (1 - p^{-\sigma})^{-1}$ゆえ、

$$
\prod_{\mathfrak{p} \mid p\mathcal{O}_K} \left(1 - \frac{1}{\mathrm{N}(\mathfrak{p})^\sigma}\right)^{-1}
\le \left(1 - \frac{1}{p^\sigma}\right)^{-g_p}
\le \left(1 - \frac{1}{p^\sigma}\right)^{-m}
$$

を得る。$\mathrm{N}(\mathfrak{a}) \le N$の非零整イデアルの素因子は$p \le N$なる素数の上にあるため、一意分解とノルム乗法性（<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 §{n}.2 定理 {n}.1-->[第53章 §53.2 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)・<!--ref:prime-ideal-factorization#thm-53-2|§{n}.3 定理 {n}.2-->[§53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1)）および$\zeta(\sigma)$のオイラー積（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)）から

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

が成り立つ。よって<!--ref:infinite-products#thm-11-1|第{n}章 定理 {n}.1-->[第11章 定理 11.1](./ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref-->から無限積は$\operatorname{Re}(s) > 1$で絶対・広義一様収束して非零であり、素数$p$ごとの括り直しも値を変えない。さらに実数$P \ge 2$と$M \in \mathbb{N}$に対し、素因子がすべて$p \le P$の上にある（$\mathfrak{p} \mid p\mathcal{O}_K,\ p \le P$）非零整イデアルの集合を$\mathcal{I}_P$、そのうち素イデアル分解における各素イデアルの指数がすべて$M$以下のものからなる部分集合を$\mathcal{I}_{P, M}$とすると、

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

<a id="sec-56-3"></a>
## §56.3 $2$次体の二次指標$\chi_\Delta$の原始性と分解公式

::: prereq
### 中国剰余定理とディリクレ指標の導手 | <!--ref:dirichlet-characters#lem-44-2|第{n}章 §{n}.3 補題 {n}.2-->[第44章 §44.3 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-2|定理 {n}.2-->[定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->
単元群の直積分解、およびディリクレ指標の導手$f$と原始指標の一意性。

### $\zeta(s)$の接続と実非主指標の正値性 | <!--ref:continuation#thm-13-1|第{n}章 §{n}.2 定理 {n}.1-->[第13章 §13.2 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->・<!--ref:l1-nonvanishing#prop-46-1|第{n}章 §{n}.3 命題 {n}.1-->[第46章 §46.3 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->
$\zeta(s)$の$\mathbb{C} \setminus \{1\}$への接続（$s = 1$の留数$1$）、および実非主指標での$L(1, \chi) > 0$。

### 平方剰余の相互法則と$L(s, \chi)$の整関数性 | <!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 §{n}.2 定理 {n}.2-->[第48章 §48.2 定理 48.2](./ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->・<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 §{n}.3 定理 {n}.1-->[第49章 §49.3 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->
ルジャンドル記号$\bigl(\frac{a}{p}\bigr)$、補充法則・相互法則、および$q > 1$の原始$L(s, \chi)$の整関数性。

### $2$次体の基本判別式$\Delta$と素数分解法則 | <!--ref:prime-splitting-quadratic#def-54-2|第{n}章 §{n}.3 定義 {n}.2-->[第54章 §54.3 定義 54.2](./ch54-prime-splitting-and-quadratic-laws.md#def-54-2)<!--/ref-->・<!--ref:prime-splitting-quadratic#thm-54-2|定理 {n}.2-->[定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->
$\chi_\Delta(p)$（$\mathbb{N}$への完全乗法的拡張）と$\mathbb{Q}(\sqrt{D})$の素数分解法則。

### ガウス整数環の計数とデデキントゼータ | <!--ref:dedekind-hecke#lem-56-1|§{n}.1 補題 {n}.1-->[§56.1 補題 56.1](#lem-56-1)<!--/ref-->・<!--ref:dedekind-hecke#thm-56-1|§{n}.2 定理 {n}.1-->[§56.2 定理 56.1](#thm-56-1)<!--/ref-->
$a_{\mathbb{Q}(i)}(n) = r_2(n)/4$、および$\zeta_K(s)$のオイラー積。
:::

なぜ二平方和の個数$r_2(n)$を求めていたのに、$\zeta(s)$と$L(s, \chi_{-4})$の積に出会うのか。まず同じ素数$p = 5$を異なる$3$つの$2$次体において比べ、<!--ref:dedekind-hecke#thm-56-1|定理 {n}.1-->[定理 56.1](#thm-56-1)<!--/ref--> (2)の局所オイラー因子$\prod_{\mathfrak{p} \mid 5\mathcal{O}_K}(1 - \mathrm{N}(\mathfrak{p})^{-s})^{-1}$の積を実際に計算してみよう。

- **$K_1 = \mathbb{Q}(i)$（$\Delta = -4$、$p = 5$は分解）**：$5\mathbb{Z}[i] = (2 + i)\mathbb{Z}[i]\cdot(2 - i)\mathbb{Z}[i]$とノルム$5$の$2$つの素イデアルに割れるため、局所オイラー因子は
  $$\bigl(1 - 5^{-s}\bigr)^{-1}\bigl(1 - 5^{-s}\bigr)^{-1} = \bigl(1 - 5^{-s}\bigr)^{-1}\bigl(1 - \chi_{-4}(5)\,5^{-s}\bigr)^{-1}$$
  （$\chi_{-4}(5) = +1$）となり、展開すると$1 + 2\cdot 5^{-s} + 3\cdot 5^{-2s} + \cdots$を得る。
- **$K_2 = \mathbb{Q}(\sqrt{-3})$（$\Delta = -3$、$p = 5$は不活性）**：$\chi_{-3}(5) = \bigl(\frac{-3}{5}\bigr) = -1$ゆえ$5\mathcal{O}_{K_2}$はノルム$5^2 = 25$の単一素イデアルであり、局所因子は$(1 - 25^{-s})^{-1} = (1 - 5^{-2s})^{-1}$となる。これを$1 - 5^{-2s} = (1 - 5^{-s})(1 + 5^{-s})$で分けると
  $$\bigl(1 - 5^{-2s}\bigr)^{-1} = \bigl(1 - 5^{-s}\bigr)^{-1}\bigl(1 + 5^{-s}\bigr)^{-1} = \bigl(1 - 5^{-s}\bigr)^{-1}\bigl(1 - \chi_{-3}(5)\,5^{-s}\bigr)^{-1}$$
  となり、展開は$1 + 5^{-2s} + 5^{-4s} + \cdots$と**奇数冪$5^{-s}$が消えて初出が$5^2 = 25$になる**。
- **$K_3 = \mathbb{Q}(\sqrt{5})$（$\Delta = 5$、$p = 5$は分岐）**：$5\mathcal{O}_{K_3} = (\sqrt{5}\mathcal{O}_{K_3})^2$で素イデアルはノルム$5$の$1$個だけゆえ、$\bigl(1 - 5^{-s}\bigr)^{-1} = \bigl(1 - 5^{-s}\bigr)^{-1}\bigl(1 - \chi_5(5)\,5^{-s}\bigr)^{-1}$（$\chi_5(5) = 0$）となる。

$3$つの体のどれをとっても、局所因子は$(1 - p^{-s})^{-1}(1 - \chi_\Delta(p)p^{-s})^{-1}$の積に書けている。あとは、<!--ref:prime-splitting-quadratic#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-prime-splitting-and-quadratic-laws.md#def-54-2)<!--/ref-->で動く素数$p$を法とするルジャンドル記号$\bigl(\frac{\Delta}{p}\bigr)$（$p = 2$は$\Delta \bmod 8$の規則）として定めただけの$\chi_\Delta(p)$が、固定した法$\lvert\Delta\rvert$に関する**原始ディリクレ指標**に本当に一致するかを確かめればよい。それをつなぐのが**平方剰余の相互法則**である。

たとえば$D = -6$では$\Delta = 4D = -24 = 8\cdot(-3)$と分解され、法$8$の実指標$\psi_8(n) = (-1)^{(n^2 - 1)/8}$（奇数$n$）と$\bigl(\frac{n}{3}\bigr)$を掛けると、$p = 5$で$\psi_8(5) = -1,\ \bigl(\frac{5}{3}\bigr) = -1$より積は$\chi_{-24}(5) = +1 = \bigl(\frac{-24}{5}\bigr)$となる。奇素数$p \ge 5$全体でも第2補充法則と相互法則より$\psi_8(p)\bigl(\frac{p}{3}\bigr) = \bigl(\frac{2}{p}\bigr)\bigl(\frac{-3}{p}\bigr) = \bigl(\frac{-24}{p}\bigr)$となる。次の補題で、導手が基本判別式の絶対値に一致する<!--mn:mn-56-2-->ことを確かめよう。

::: margin mn-56-2 | $2$-成分と符号付き奇素因子の分離 | 導手が基本判別式の絶対値に一致する
基本判別式$\Delta$は、符号を$1 \pmod 4$へ揃えた奇素数$\ell^* = (-1)^{(\ell-1)/2}\ell$と、$2$冪と符号を担う$\Delta_2 \in \{1, -4, 8, -8\}$の積に一意に分解します。中国剰余定理で法$\lvert\Delta_2\rvert$と奇素数法$\ell$の指標を掛け合わせるだけで、原始性と$\chi_\Delta(p)$が同時に示せます。
:::

<a id="lem-56-2"></a>
> **補題 56.2（基本判別式$\Delta$の二次ディリクレ指標$\chi_\Delta$の構成と原始性）**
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

**証明.** **(1)** $P^* := \prod_{j=1}^r \ell_j^*$（空積$1$）とおくと$P^* \equiv 1 \pmod 4$であり、$\lvert P^*\rvert$は$\lvert D\rvert$の最大奇約数ゆえ$D = 2^\delta D_{\mathrm{odd}}$（$\delta \in \{0, 1\},\ D_{\mathrm{odd}}$は奇数で$\lvert D_{\mathrm{odd}}\rvert = \lvert P^*\rvert$）に対して$D_{\mathrm{odd}}/P^* = \pm 1$である。$D \equiv 1 \pmod 4$なら$\delta = 0$かつ$D_{\mathrm{odd}}/P^* \equiv 1 \pmod 4$ゆえ$\Delta/P^* = 1$、$D \equiv 3 \pmod 4$なら$D_{\mathrm{odd}}/P^* = -1$ゆえ$\Delta/P^* = 4(-1) = -4$、$D = 2D_0$なら$D_0/P^* \equiv D_0 \pmod 4$ゆえ$\Delta/P^* = \pm 8$（$D_0 \equiv 1, 3 \pmod 4$）を得る。$D \ne 0, 1$より$(\Delta_2, r) \ne (1, 0)$、すなわち$\lvert\Delta\rvert \ge 3$である。

**(2)** $\psi_1$は法$1$の自明指標。$\psi_{-4}$は法$4$の非主指標（$\psi_{-4}(3) = -1$）であり、法$2$の単元群$(\mathbb{Z}/2\mathbb{Z})^\times$は位数$1$で自明なため導手$4$の原始指標である。$\psi_8$では奇数$n$に対し$\frac{(n + 8)^2 - n^2}{8} = 2n + 8$が偶数ゆえ周期$8$をもち、さらに奇数$n, m$に対し$n^2 - 1,\ m^2 - 1$がともに$8$の倍数ゆえ積$(n^2 - 1)(m^2 - 1)$が$64$の倍数となり、

$$
\begin{aligned}
\frac{(nm)^2 - 1}{8}
&= \frac{(n^2 - 1)(m^2 - 1)}{8} + \frac{n^2 - 1}{8} + \frac{m^2 - 1}{8} \\
&\equiv \frac{n^2 - 1}{8} + \frac{m^2 - 1}{8} \pmod 2
\end{aligned}
$$

から法$8$の指標をなし、$\psi_8(5) = \psi_{-8}(5) = -1$（$5 \equiv 1 \pmod 4$）より$\psi_8, \psi_{-8}$は導手$8$の原始指標である。各$\bigl(\frac{\cdot}{\ell_j}\bigr)$も導手$\ell_j$の原始指標なので、<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (1)と<!--ref:dirichlet-characters#thm-44-2|定理 {n}.2-->[定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)より$\psi_\Delta$は導手$\lvert\Delta\rvert \ge 3$の原始実非主指標となる。また第1補充法則（<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](./ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->）の$\bigl(\frac{-1}{\ell_j}\bigr) = \operatorname{sgn}(\ell_j^*)$と$\psi_{\Delta_2}(-1) = \operatorname{sgn}(\Delta_2)$より$\psi_\Delta(-1) = \operatorname{sgn}(\Delta)$を得る。

全素数$p \in \mathcal{P}$での$\psi_\Delta(p) = \chi_\Delta(p)$（<!--ref:prime-splitting-quadratic#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-prime-splitting-and-quadratic-laws.md#def-54-2)<!--/ref-->）を確認する。$p \mid \Delta$では双方$0$。$p \ge 3,\ p \nmid \Delta$では相互法則と補充法則から$\bigl(\frac{p}{\ell_j}\bigr) = \bigl(\frac{\ell_j^*}{p}\bigr)$および$\psi_{\Delta_2}(p) = \bigl(\frac{\Delta_2}{p}\bigr)$が成り立ち、積が$\bigl(\frac{\Delta}{p}\bigr)$になる。

$p = 2,\ 2 \nmid \Delta$（$\Delta_2 = 1$）では$\ell_j \equiv 1, 7 \pmod 8$で$\ell_j^* \equiv 1 \pmod 8,\ \bigl(\frac{2}{\ell_j}\bigr) = 1$、$\ell_j \equiv 3, 5 \pmod 8$で$\ell_j^* \equiv 5 \pmod 8,\ \bigl(\frac{2}{\ell_j}\bigr) = -1$、すなわち$\bigl(\frac{2}{\ell_j}\bigr) = (-1)^{(\ell_j^* - 1)/4}$となる。積則$(1 + 4a)(1 + 4b) \equiv 1 + 4(a + b) \pmod 8$より積$\Delta = \prod_{j=1}^r \ell_j^*$で$\psi_\Delta(2) = (-1)^{(\Delta - 1)/4} = \chi_\Delta(2)$を得る。完全乗法性より$\mathbb{N}$全体で一致する。$\blacksquare$

以下ではこの原始ディリクレ指標$\psi_\Delta$によって$\chi_\Delta$を$\mathbb{Z}$全体へ$\chi_\Delta(n) := \psi_\Delta(n)$（$n \in \mathbb{Z}$；とくに$\chi_\Delta(0) = 0$、$\chi_\Delta(-1) = \operatorname{sgn}(\Delta)$）と拡張し、法$\lvert\Delta\rvert$のディリクレ指標$\chi_\Delta$として扱う。

<a id="thm-56-2"></a>
> **定理 56.2（$2$次体のデデキントゼータ分解公式・有理型接続と二平方和公式）**
> $D \in \mathbb{Z} \setminus \{0, 1\}$を無平方整数とし、$K = \mathbb{Q}(\sqrt{D})$の基本判別式を$\Delta$とする。
>
> 1. **積分解公式とイデアル計数係数**
>    $\operatorname{Re}(s) > 1$において$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$が成り立ち、全$n \in \mathbb{N}$に対して$a_K(n) = (\mathbf{1} * \chi_\Delta)(n) = \sum_{a \mid n}\chi_\Delta(a) \ge 0$である。
> 2. **有理型解析接続と$s = 1$における単純極の留数**
>    $\zeta_K(s)$は$\mathbb{C} \setminus \{1\}$上の正則関数（$\mathbb{C}$上の有理型関数）へ一意に接続され、$s = 1$に留数$\operatorname{Res}_{s = 1} \zeta_K(s) = L(1, \chi_\Delta) > 0$の単純極を持つ。
> 3. **ガウス数体$\mathbb{Q}(i)$の二平方和公式と留数**
>    とくに$K = \mathbb{Q}(i)$（$\Delta = -4$）では、すべての$n \in \mathbb{N}$に対してヤコビの二平方和公式$r_2(n) = 4\sum_{a \mid n} \chi_{-4}(a)$が成り立ち、$\operatorname{Res}_{s = 1} \zeta_{\mathbb{Q}(i)}(s) = L(1, \chi_{-4}) = \frac{\pi}{4}$である。

**証明.** **(1)** <!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->より各素数$p$での$\zeta_K(s)$の局所因子は、分解（$\chi_\Delta(p) = 1$）で$(1 - p^{-s})^{-2}$、不活性（$\chi_\Delta(p) = -1$）で$(1 - p^{-2s})^{-1}$、分岐（$\chi_\Delta(p) = 0$）では素イデアル自体はただ一つである<!--mn:mn-56-3-->ため$(1 - p^{-s})^{-1}$となる。どの場合も$(1 - p^{-s})^{-1}(1 - \chi_\Delta(p)p^{-s})^{-1}$に一致するため、<!--ref:dedekind-hecke#thm-56-1|定理 {n}.1-->[定理 56.1](#thm-56-1)<!--/ref--> (2)とオイラー積の絶対収束性（$\operatorname{Re}(s) > 1$）から$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$を得る。

::: margin mn-56-3 | 分岐素数のオイラー因子 | 素イデアル自体はただ一つである
$p\mathcal{O}_K = \mathfrak{p}^2$のとき指数$2$につられて$(1 - \mathrm{N}(\mathfrak{p})^{-s})^{-2}$とするのは誤りです。オイラー積は相異なる素イデアルを$1$回ずつ走るため因子は$(1 - p^{-s})^{-1}$だけであり、$\chi_\Delta(p) = 0$で第$2$因子が$1$になることと対応します。
:::

また$n = \prod_{l=1}^t p_l^{k_l}$（$n = 1$は$t = 0$の空積）を素因数分解すると、各非零素イデアルのノルムはただ$1$つの有理素数$p$の正冪（$\ge p$）であり相異なる素数の上の素イデアルは互いに異なるため、素イデアル一意分解とノルムの乗法性（<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 §{n}.2 定理 {n}.1-->[第53章 §53.2 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)・<!--ref:prime-ideal-factorization#thm-53-2|§{n}.3 定理 {n}.2-->[§53.3 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1)）により、$\mathrm{N}(\mathfrak{a}) = n$は「$\mathfrak{a}$が$p_1, \dots, p_t$以外の素数の上の素イデアル因子をもたず（$n = 1$では素因子をもたず$\mathfrak{a} = \mathcal{O}_K$）、かつ各$p_l$上の素イデアル冪積のノルムが$p_l^{k_l}$となること」と同値である。よって各素数$p_l$上の素イデアルの指数を独立に選べて$a_K(n) = \prod_{l=1}^t a_K(p_l^{k_l})$（$n = 1$では空積$1 = a_K(1)$）となる。

素数冪$p^k$（$k \ge 1$）では、分解のとき$\mathfrak{p}_1^j \mathfrak{p}_2^{k - j}$（$0 \le j \le k$）の$k + 1$個、不活性のとき素イデアルの剰余次数が$2$（$\mathrm{N}(\mathfrak{p}) = p^2$）ゆえ偶数$k$に$1$個・奇数$k$に$0$個、分岐のとき$\mathfrak{p}^k$だけの$1$個である。分岐（$\chi_\Delta(p) = 0$）のときも$j = 0$の項は$\chi_\Delta(1) = 1$（規約$0^0 := 1$、$j \ge 1$は$0$）であるから、いずれの場合も$a_K(p^k) = \sum_{j=0}^k \chi_\Delta(p)^j = \sum_{j=0}^k \chi_\Delta(p^j)$に等しく、$\chi_\Delta$の完全乗法性から積を展開して$a_K(n) = \sum_{a \mid n}\chi_\Delta(a)$を得る。

**(2)** <!--ref:dedekind-hecke#lem-56-2|補題 {n}.2-->[補題 56.2](#lem-56-2)<!--/ref-->より$\chi_\Delta$は導手$\lvert\Delta\rvert \ge 3$の原始実非主指標ゆえ、<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref--> (1)より$L(s, \chi_\Delta)$は整関数へ接続される。<!--ref:continuation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->の$\zeta(s)$の単純極と<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref--> (1)の$L(1, \chi_\Delta) > 0$から結論が従う。

**(3)** $K = \mathbb{Q}(i)$では<!--ref:dedekind-hecke#lem-56-1|補題 {n}.1-->[補題 56.1](#lem-56-1)<!--/ref--> (2)の$a_{\mathbb{Q}(i)}(n) = \frac{1}{4}r_2(n)$と(1)から$r_2(n) = 4\sum_{a \mid n}\chi_{-4}(a)$が従い、<!--ref:primes-in-progressions#sec-47-2|第{n}章 §{n}.2-->[第47章 §47.2](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#sec-47-2)<!--/ref-->の奇指標$\chi_4 = \chi_{-4}$に対する$L(1, \chi_{-4}) = \frac{\pi}{4}$と(2)から留数も得る。$\blacksquare$

歴史上、ヤコビが1829年の著書[`[Jac1829]`](../references/bibliography.md#bib-jac1829)で$r_2(n)$の公式を得た原証明は楕円関数とテータ級数によるものであった（テータ級数と格子の視点には、第XI部冒頭の<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->で再会する）。上の導出はデデキントのイデアル論（[`[IdealHist]`](../references/bibliography.md#bib-idealhist)）を経た現代的な再構成である。

ここで定理 56.2 の意味を2つの向きから押さえておこう。第$1$に、定理 56.2 (1)の積$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$の負の対数微分をとると（計算は<!--ex:dedekind-hecke#exr-56-2|問題 {n}.2-->[問題 56.2](../exercises/ex56.md#exr-56-2)<!--/ex--> (2)）、素数冪$p^k$の係数は$2$つの対数微分を**足した**$(1 + \chi_\Delta(p)^k)\log p$となり、$K$の素イデアル冪を数える重みを与える（不活性素数では初出が$p^2$の重み$2\log p$になる）。これは<!--ref:quadratic-twist-reduction#sec-51-1|第{n}章 §{n}.1-->[第51章 §51.1](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-1)<!--/ref-->で無捻り側とひねり側を差し引き合同条件も掛けた重み$\bigl(1 - \chi_{-d}(p^k)\bigr)\mathbf{1}_{p^k \equiv 1 \pmod q}\log p$とは符号も役割も異なる。

第$2$に、後の第XVII部<!--ch:abelian-dedekind-short-intervals-->[第88章](./ch88-abelian-fields-and-short-interval-primes.md)<!--/ch-->で$2$次体の素イデアル冪和と$\zeta_K(s)$のリーマン予想を導く際には、本章の**定理 56.2 と補題 56.2 の両方**を使う。すなわち定理 56.2 (1), (2)が与える$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$と複素平面$\mathbb{C}$全域への有理型接続（$s = 1$のみ単純極）をもとに、分解の対数微分から素イデアル冪の重みと和を導き（<!--ex:dedekind-hecke#exr-56-2|問題 {n}.2-->[問題 56.2](../exercises/ex56.md#exr-56-2)<!--/ex--> (2)、<!--ch:abelian-dedekind-short-intervals-->[第88章](./ch88-abelian-fields-and-short-interval-primes.md)<!--/ch-->）、そこへディリクレGRHによる非主指標の上界と零点閉じ込めを適用するために、「$\chi_\Delta$が法$\lvert\Delta\rvert \ge 3$の**原始実非主ディリクレ指標**である」という補題 56.2 (2)の事実が不可欠になる。

その一方で、$n = 5$の係数$a_{\mathbb{Q}(i)}(5) = 2$は同じノルム$5$をもつ共役素イデアル$(2 + i)$と$(2 - i)$を$1 + 1 = 2$と合算しており、デデキントゼータ関数$\zeta_{\mathbb{Q}(i)}(s)$のままでは両者を見分けることができない。それでは、同じノルムをもつ共役素イデアルを複素平面上の向き（偏角）によって区別しつつ、なおオイラー積と関数等式を保つ重みはどのように定義できるのか——これが次章<!--ch:hecke-l-functions-->[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->の問いである。

---

<a id="sec-56-4"></a>
## §56.4 演習問題

---

<a id="col-56-01"></a>
::: info 章末余白コラム：$65 = 8^2 + 1^2 = 7^2 + 4^2$を生む素イデアルの組替えとピタゴラス数の生成元
<!--ref:dedekind-hecke#thm-56-2|定理 {n}.2-->[定理 56.2](#thm-56-2)<!--/ref--> (3)のヤコビの二平方和公式$r_2(n) = 4\sum_{a \mid n}\chi_{-4}(a)$を、$n = 65, 45, 25$の$3$つで試してみよう。解の個数だけでなく、「なぜその個数になるのか」が$\mathbb{Z}[i]$の素イデアル分解からそのまま見えてくる。

1. **$n = 65 = 5 \cdot 13$（$2$組の分解が混ざる例）**
   $65$の約数$1, 5, 13, 65$はいずれも$1 \pmod 4$ゆえ$a_{\mathbb{Q}(i)}(65) = 4$、$r_2(65) = 16$である。$\mathbb{Z}[i]$では$5 = (2 + i)(2 - i)$および$13 = (3 + 2i)(3 - 2i)$と分解するため、ノルム$5$の因子とノルム$13$の因子から$1$個ずつ取って掛け合わせると、
   $$
   \begin{aligned}
   (2 + i)(3 + 2i) &= 4 + 7i \quad (\text{共役 } 4 - 7i), \\
   (2 + i)(3 - 2i) &= 8 - i \quad (\text{共役 } 8 + i)
   \end{aligned}
   $$
   という互いに非同伴な$4$個のガウス整数（$2$組の共役対）が得られ、それぞれが異なる$4$個のイデアル（素イデアルの積）を生成する。これが本質的に異なる$2$通りの二平方和$65 = 4^2 + 7^2 = 8^2 + 1^2$を生み、符号と$x, y$の入替え（$8$通りずつ）を合わせてちょうど$16$個を尽くす。
2. **$n = 45 = 3^2 \cdot 5$（不活性素数が作る非原始解）**
   $9$の約数では$\sum_{a \mid 9}\chi_{-4}(a) = 1 - 1 + 1 = 1$ゆえ$a_{\mathbb{Q}(i)}(45) = 2$、$r_2(45) = 8$となる。$3$は$\mathbb{Z}[i]$で不活性（素イデアル$(3)$のノルムが$9$）であるため、ノルム$45$のイデアルはすべて$(3)$を因子に含む$(3)(2 \pm i) = (6 \pm 3i)$に限られ、$\gcd(x, y) = 3$を持つ解$45 = 6^2 + 3^2$（$8$通り）しか生まない。
3. **$n = 25 = 5^2$（ピタゴラス数の生成元）**
   $a_{\mathbb{Q}(i)}(25) = 1 + 1 + 1 = 3$、$r_2(25) = 12$である。ノルム$25$の$3$個のイデアル$5\mathbb{Z}[i],\ (2 + i)^2\mathbb{Z}[i],\ (2 - i)^2\mathbb{Z}[i]$を生成元で見ると、ガウス整数の積$(2 + i)(2 - i) = 5$は自明な解$5^2 + 0^2 = 25$（単元倍$4$個）を与える一方、生成元の$2$乗$(2 + i)^2 = 3 + 4i$と$(2 - i)^2 = 3 - 4i$が互いに素なピタゴラス数$3^2 + 4^2 = 5^2$（$8$個）を与える。さらにガウス整数$2 + i$を$4$乗した$(2 + i)^4 = (3 + 4i)^2 = -7 + 24i$の方向比$\frac{-7 + 24i}{25}$こそ、次章<!--ch:hecke-l-functions-->[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->で同じノルム$5$の素イデアル$(2 + i)\mathbb{Z}[i]$と$(2 - i)\mathbb{Z}[i]$を見分ける最初のヘッケ量指標の値になる。
:::
