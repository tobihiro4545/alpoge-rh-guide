const n=`# 第<!--chnum:dirichlet-l-continuation-->45<!--/chnum-->章 ディリクレ$L$関数の解析接続と素数和の指標分解

直前の<!--ch:dirichlet-characters-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)<!--/ch-->では、完全乗法性を保つディリクレ指標$\\chi \\bmod q$を導入し、$\\gcd(a, q) = 1$のとき合同類$n \\equiv a \\pmod q$の指示関数が指標の一次結合$\\frac{1}{\\varphi(q)}\\sum_{\\chi \\bmod q}\\overline{\\chi(a)}\\chi(n)$で表せること（<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref--> (2)）、および導手$f$と原始指標$\\chi^*$への縮約（<!--ref:dirichlet-characters#thm-44-2|定理 {n}.2-->[定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->）を確立した。

ここで$\\operatorname{Re}(s) > 1$において各指標の**ディリクレ$L$関数**$L(s, \\chi) := \\sum_{n=1}^\\infty \\chi(n)n^{-s}$を組むと、絶対収束と完全乗法性によりそれぞれがオイラー積$\\prod_p (1 - \\chi(p)p^{-s})^{-1}$をもつ。ただし$\\gcd(a, q) = 1$に対し$L(s, \\chi)$のまま指標平均をとると素朴な和$\\sum_{n \\equiv a \\pmod q} n^{-s}$に戻るだけであり、<!--ch:dirichlet-characters-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)<!--/ch-->冒頭で示した通り$q \\ge 3$では合同類の指示関数$\\mathbf{1}_{n \\equiv a \\pmod q}$が乗法的でないため、平均後の級数はその係数の素数ごとのオイラー積には分けられない。**オイラー積と直交分解が両立するのは、$\\operatorname{Re}(s) > 1$で先に対数$\\log L(s, \\chi)$や対数微分$-L'(s, \\chi)/L(s, \\chi)$をとって絶対収束する「素数冪の和」へ変え、そのあとで指標平均をとるときである**。

もっとも、前章の法$4$の例で$3^2 = 9 \\equiv 1 \\pmod 4$が混ざったように、この平均には素数$p$だけでなく$2$乗以上の素数冪も入る。もし特定の余り$p \\equiv a \\pmod q$の素数が有限個しかなければ、有限和$\\sum_{p \\equiv a \\pmod q} p^{-s}$は実数$s > 1$を$1$へ近づけても有限値に収束し発散しようがない。逆に$9 = 3^2$のような高次の素数冪の寄与が一様に有界にとどまり、かつ主指標$\\chi_0$が$s \\to 1+$で生む発散が非主指標の項に打ち消されなければ、素数の和そのものが発散してその余りの素数が無限個あるとわかる。だからこそ実数$s > 1$を右から境界$s = 1$へ近づける必要があり、絶対収束の保証が切れる$\\operatorname{Re}(s) \\le 1$側へ$L(s, \\chi)$自身を解析接続したうえで、非主指標の項を有界に保つ条件$L(1, \\chi) \\ne 0$を見極めることが本章の狙いとなる。

<!--ref:dirichlet-l-continuation#sec-45-1|§{n}.1-->[§45.1](#sec-45-1)<!--/ref-->で$\\operatorname{Re}(s) > 1$上のオイラー積と正則対数・対数微分を整え、<!--ref:dirichlet-l-continuation#sec-45-2|§{n}.2-->[§45.2](#sec-45-2)<!--/ref-->で非主指標の部分和の有界性から$\\operatorname{Re}(s) > 0$への接続（主指標は$s = 1$に単純極）を証明する。続く<!--ref:dirichlet-l-continuation#sec-45-3|§{n}.3-->[§45.3](#sec-45-3)<!--/ref-->で素数和から切り分けた高次素数冪の寄与が$\\operatorname{Re}(s) > 1$で一様に有界であることを示し、<!--ref:dirichlet-l-continuation#sec-45-4|§{n}.4-->[§45.4](#sec-45-4)<!--/ref-->で$s = 1$近傍の対数の枝と、一般の非主指標での$L(1, \\chi) \\ne 0$を<!--ch:l1-nonvanishing..primes-in-progressions-->[第46章](./ch46-nonvanishing-of-dirichlet-l-at-one.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->へ渡す課題として切り分ける。

---

<a id="sec-45-1"></a>
## §45.1 オイラー積と対数微分

::: prereq
### 算術の基本定理・メビウス関数・$\\log = \\mathbf{1} * \\Lambda$ | <!--ref:arithmetic-abel#thm-2-1|第{n}章 §{n}.1 定理 {n}.1-->[第2章 §2.1 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->・<!--ref:arithmetic-abel#prop-2-1|§{n}.2 命題 {n}.1-->[§2.2 命題 2.1](./ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-2|定理 {n}.2-->[定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref-->
素因数分解の一意性、$\\mu * \\mathbf{1} = \\delta_1$、および$\\log = \\mathbf{1} * \\Lambda$。

### ディリクレ級数の項別微分と畳み込み積 | <!--ref:zeta-euler#thm-4-2|第{n}章 §{n}.2 定理 {n}.2-->[第4章 §4.2 定理 4.2](./ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref-->
実数$s > 1$での$\\zeta'(s) = -\\sum_{n=1}^\\infty (\\log n)n^{-s}$の絶対収束と、絶対収束ディリクレ級数の畳み込み積公式。

### 複素対数の主値・一致の定理・$\\operatorname{Re}(s) > 1$のディリクレ級数 | <!--ref:complex-powers#thm-6-4|第{n}章 §{n}.4 定理 {n}.4-->[第6章 §6.4 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->・<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|§{n}.4 定理 {n}.5-->[§8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:infinite-products#thm-11-1|第{n}章 §{n}.1 定理 {n}.1-->[第11章 §11.1 定理 11.1](./ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref-->
$\\operatorname{Log}(1 + w)$のべき級数展開、一致の定理、$\\operatorname{Re}(s) > 1$でのディリクレ級数の正則性・項別微分・オイラー積、および正則関数の無限積の収束。

### ディリクレ指標の乗法性・直交関係と導手・原始指標 | <!--ref:dirichlet-characters#def-44-2|第{n}章 §{n}.2 定義 {n}.2-->[第44章 §44.2 定義 44.2](./ch44-dirichlet-characters-and-l-functions.md#def-44-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-1|定理 {n}.1-->[定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-2|§{n}.3 定理 {n}.2-->[§44.3 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->
法$q$のディリクレ指標の完全乗法性、合同類検出公式、および$\\chi(n) = \\chi_{0, q}(n)\\chi^*(n)$なる導手$f \\mid q$の原始指標$\\chi^*$の一意存在。
:::

法$4$の非主実指標$\\chi_4$（$n \\equiv 1, 3 \\pmod 4$でそれぞれ$1, -1$、偶数で$0$）を係数とするディリクレ級数を$\\operatorname{Re}(s) > 1$で書き並べると

$$
\\sum_{n=1}^\\infty \\frac{\\chi_4(n)}{n^s} = 1 - \\frac{1}{3^s} + \\frac{1}{5^s} - \\frac{1}{7^s} + \\frac{1}{9^s} - \\cdots
$$

となる。素数ごとの因子$(1 - \\chi_4(p)p^{-s})^{-1}$を$p = 2, 3, 5$だけ掛けると、$\\chi_4(2) = 0$で$p = 2$の因子が$1$、$(1 + 3^{-s})^{-1}(1 - 5^{-s})^{-1}$の展開には$\\chi_4(3^a 5^b) = (-1)^a$を伴う$3^a 5^b$（$a, b \\in \\mathbb{Z}_{\\ge 0}$）が$1$回ずつ現れ、$7$など全素数まで積を伸ばせば算術の基本定理と$\\chi_4$の完全乗法性によりすべての奇数が正しい符号を伴って$1$回ずつ現れる。

<a id="def-45-1"></a>
> **定義 45.1（ディリクレ$L$関数）**
> 正整数$q \\in \\mathbb{N}$と法$q$のディリクレ指標$\\chi \\bmod q$に対し、$\\operatorname{Re}(s) > 1$において絶対収束するディリクレ級数
>
> $$
> L(s, \\chi) := \\sum_{n=1}^\\infty \\frac{\\chi(n)}{n^s} \\qquad (\\operatorname{Re}(s) > 1)
> $$
>
> が定める関数を、$\\chi$に付随する**ディリクレ$L$関数**（Dirichlet $L$-function）という（$q = 1$では$L(s, \\chi) = \\zeta(s)$）。

<a id="prop-45-1"></a>
> **命題 45.1（$\\operatorname{Re}(s) > 1$における$L(s, \\chi)$の正則性・オイラー積・有限因子と対数微分）**
> 正整数$q \\in \\mathbb{N}$と$\\chi \\bmod q$に対し、$\\operatorname{Re}(s) > 1$上で次が成り立つ。
>
> 1. **正則性・オイラー積・逆数級数と無零点性**
>    $\\sum_{n=1}^\\infty \\chi(n)n^{-s}$は$\\operatorname{Re}(s) > 1$上で絶対かつ広義一様収束して正則関数$L(s, \\chi)$を定め、項別微分$L^{(k)}(s, \\chi) = (-1)^k \\sum_{n=1}^\\infty \\chi(n)(\\log n)^k n^{-s}$（$k \\in \\mathbb{N}$）が成り立つ。さらに絶対収束するオイラー積と逆数級数
>
>    $$
>    \\begin{aligned}
>    L(s, \\chi) &= \\prod_{p \\in \\mathcal{P}} \\frac{1}{1 - \\chi(p)p^{-s}} = \\prod_{\\substack{p \\in \\mathcal{P} \\\\ p \\nmid q}} \\frac{1}{1 - \\chi(p)p^{-s}}, \\\\
>    \\frac{1}{L(s, \\chi)} &= \\sum_{n=1}^\\infty \\frac{\\mu(n)\\chi(n)}{n^s}
>    \\end{aligned}
>    $$
>
>    が成り立ち、$\\operatorname{Re}(s) > 1$上で$L(s, \\chi) \\ne 0$である。
> 2. **誘導指標と原始指標の有限因子関係**
>    <!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)の導手$f \\mid q$と原始指標$\\chi^* \\bmod f$に対し、
>
>    $$
>    L(s, \\chi) = L(s, \\chi^*) \\prod_{\\substack{p \\in \\mathcal{P} \\\\ p \\mid q,\\ p \\nmid f}} \\bigl(1 - \\chi^*(p)p^{-s}\\bigr)
>    $$
>
>    が成り立つ。とくに主指標$\\chi_0$（$f = 1$）では$L(s, \\chi_0) = \\zeta(s) \\prod_{p \\mid q}(1 - p^{-s})$である。
> 3. **対数微分・正則対数の級数定義と合同類への分解**
>    $\\operatorname{Re}(s) > 1$において次の$2$つの級数
>
>    $$
>    \\begin{aligned}
>    -\\frac{L'(s, \\chi)}{L(s, \\chi)} &= \\sum_{n=1}^\\infty \\frac{\\chi(n)\\Lambda(n)}{n^s}, \\\\
>    \\log L(s, \\chi) &:= \\sum_{p \\in \\mathcal{P}} \\sum_{k=1}^\\infty \\frac{\\chi(p)^k}{k\\,p^{ks}} = \\sum_{n=2}^\\infty \\frac{\\chi(n)\\Lambda(n)}{(\\log n)\\,n^s}
>    \\end{aligned}
>    $$
>
>    はいずれも絶対かつ広義一様収束し、級数で直接定義される正則関数$\\log L(s, \\chi)$は$\\exp\\bigl(\\log L(s, \\chi)\\bigr) = L(s, \\chi)$および$\\frac{d}{ds}\\log L(s, \\chi) = \\frac{L'(s, \\chi)}{L(s, \\chi)}$を満たす（値$L(s, \\chi)$に主値対数$\\operatorname{Log}$を直接合成したものではない）。さらに$\\gcd(a, q) = 1$なる任意の$a \\in \\mathbb{Z}$に対し
>
>    $$
>    \\sum_{\\substack{n=1 \\\\ n \\equiv a \\pmod q}}^\\infty \\frac{\\Lambda(n)}{n^s}
>    = -\\frac{1}{\\varphi(q)}\\sum_{\\chi \\bmod q} \\overline{\\chi(a)}\\,\\frac{L'(s, \\chi)}{L(s, \\chi)}
>    $$
>
>    が成り立つ。

**証明.** **(1) 正則性とオイラー積の収束.** すべての$n \\in \\mathbb{N}$で$\\lvert\\chi(n)\\rvert \\le 1$ゆえ、任意の$\\sigma_1 > 1$で$\\sum_{n=1}^\\infty \\lvert\\chi(n)\\rvert n^{-\\sigma_1} \\le \\zeta(\\sigma_1) < \\infty$である。よって<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (1)から$L(s, \\chi)$は$\\operatorname{Re}(s) > 1$で正則であり、項別微分公式が従う。

続いてオイラー積を示す。$\\sigma := \\operatorname{Re}(s) > 1$を固定して$P \\ge 2$と$K \\in \\mathbb{N}$をとり、$P$以下の素因数のみをもつ自然数集合$\\mathcal{N}_P$（$1 \\in \\mathcal{N}_P$）と、そのうち各素因数の指数が$K$以下である部分集合$\\mathcal{N}_{P, K}$をとる。$P$以下の素数を$p_1 < \\dots < p_m$と並べると、$p_j \\mid q$（$\\chi(p_j) = 0$）の場合も含め$k = 0$の項を$\\chi(p_j)^0 := 1 = \\chi(1)$と規約すれば、完全乗法性と算術の基本定理（<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->）より

$$
\\prod_{j=1}^m \\left(\\sum_{k=0}^K \\frac{\\chi(p_j)^k}{p_j^{ks}}\\right) = \\sum_{n \\in \\mathcal{N}_{P, K}} \\frac{\\chi(n)}{n^s}
$$

となる。$\\lvert\\chi(p_j)p_j^{-s}\\rvert \\le 2^{-\\sigma} < 1$より$K \\to \\infty$で左辺は$\\prod_{p \\le P}(1 - \\chi(p)p^{-s})^{-1}$へ、右辺は残差$\\sum_{n \\ge 2^{K+1}} n^{-\\sigma} \\to 0$から$\\sum_{n \\in \\mathcal{N}_P} \\chi(n)n^{-s}$へ収束する。さらに$\\{1, \\dots, \\lfloor P\\rfloor\\} \\subseteq \\mathcal{N}_P$ゆえ

$$
\\left\\lvert L(s, \\chi) - \\prod_{p \\le P}\\frac{1}{1 - \\chi(p)p^{-s}}\\right\\rvert \\le \\sum_{n > P}\\frac{1}{n^\\sigma} \\xrightarrow{P \\to \\infty} 0
$$

となってオイラー積を得る（$p \\mid q$では因子が$1$）。また$f_p(s) := (1 - \\chi(p)p^{-s})^{-1} - 1$は$\\operatorname{Re}(s) \\ge \\sigma_1 > 1$で$\\lvert f_p(s)\\rvert \\le \\frac{p^{-\\sigma_1}}{1 - 2^{-\\sigma_1}}$かつ$\\sum_p p^{-\\sigma_1} < \\infty$ゆえ、<!--ref:infinite-products#thm-11-1|第{n}章 定理 {n}.1-->[第11章 定理 11.1](./ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref--> (1)の意味でも無限積は絶対・広義一様収束する。

**メビウス逆数級数と$\\operatorname{Re}(s) > 1$での無零点性.** $\\lvert\\mu(n)\\chi(n)\\rvert \\le 1$ゆえ$M_\\chi(s) := \\sum_{n=1}^\\infty \\mu(n)\\chi(n)n^{-s}$はまず複素半平面$\\operatorname{Re}(s) > 1$上で<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (1)により絶対・広義一様収束し正則である。次に実数$s \\in (1, \\infty)$上でディリクレ畳み込み積公式（<!--ref:zeta-euler#thm-4-2|第{n}章 定理 {n}.2-->[第4章 定理 4.2](./ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref--> (2)）を適用すると、完全乗法性と$\\mu * \\mathbf{1} = \\delta_1$（<!--ref:arithmetic-abel#prop-2-1|第{n}章 命題 {n}.1-->[第2章 命題 2.1](./ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref--> (2)）から

$$
\\bigl(\\chi * (\\mu\\chi)\\bigr)(n) = \\chi(n)\\sum_{d \\mid n}\\mu(d) = \\delta_1(n)
$$

となり、$(1, \\infty)$上で$L(s, \\chi)M_\\chi(s) = 1$が成り立つ。両辺は連結開領域$\\{\\operatorname{Re}(s) > 1\\}$上正則ゆえ、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）により$\\operatorname{Re}(s) > 1$全域で$L(s, \\chi)M_\\chi(s) = 1$、とくに$L(s, \\chi) \\ne 0$を得る。

**(2) 有限因子関係.** <!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)より、素数$p$に対し$p \\nmid q$で$\\chi(p) = \\chi^*(p)$、$p \\mid f$で$\\chi(p) = \\chi^*(p) = 0$、そして$p \\mid q$かつ$p \\nmid f$で$\\chi(p) = 0$である。(1)の$\\chi^*$のオイラー積から有限個の$p \\mid q,\\ p \\nmid f$の因子$(1 - \\chi^*(p)p^{-s})^{-1}$だけを分離して移項すれば有限因子関係式を得る（$\\chi_0$では$f = 1,\\ L(s, \\chi^*) = \\zeta(s)$）。

**(3) 対数微分のディリクレ級数表示.** 任意の$\\sigma_1 > 1$に対し$\\lvert\\chi(n)\\Lambda(n)\\rvert \\le \\log n$であり、<!--ref:zeta-euler#thm-4-2|第{n}章 定理 {n}.2-->[第4章 定理 4.2](./ch04-zeta-and-euler-product.md#thm-4-2)<!--/ref--> (1)より$\\sum_{n=1}^\\infty (\\log n)n^{-\\sigma_1} = -\\zeta'(\\sigma_1) < \\infty$である。よって<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (1)により$\\sum_{n=1}^\\infty \\chi(n)\\Lambda(n)n^{-s}$は$\\operatorname{Re}(s) > 1$で絶対・広義一様収束し正則である。

完全乗法性と$\\log = \\mathbf{1} * \\Lambda$（<!--ref:arithmetic-abel#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref--> (2)）より$\\bigl(\\chi * (\\chi\\Lambda)\\bigr)(n) = \\chi(n)\\log n$となる。そこで(1)と同様に実数$s > 1$で畳み込み積公式を適用すると

$$
L(s, \\chi)\\sum_{n=1}^\\infty \\frac{\\chi(n)\\Lambda(n)}{n^s} = -L'(s, \\chi)
$$

が得られ、一致の定理と$L(s, \\chi) \\ne 0$から対数微分の式を得る。

**正則対数級数$\\log L(s, \\chi)$と$\\exp(\\log L) = L$の確認.** $\\log L(s, \\chi)$の級数については、$\\operatorname{Re}(s) \\ge \\sigma_1 > 1$において絶対値の二重和が

$$
\\begin{aligned}
\\sum_{p \\in \\mathcal{P}} \\sum_{k=1}^\\infty \\left\\lvert\\frac{\\chi(p)^k}{k\\,p^{ks}}\\right\\rvert
&\\le \\sum_{p \\in \\mathcal{P}} \\sum_{k=1}^\\infty \\frac{p^{-k\\sigma_1}}{k} \\\\
&\\le \\frac{1}{1 - 2^{-\\sigma_1}}\\sum_{p \\in \\mathcal{P}} \\frac{1}{p^{\\sigma_1}} < \\infty
\\end{aligned}
$$

で上から抑えられる。したがって和は$\\operatorname{Re}(s) > 1$で絶対・広義一様収束して正則関数を定め、$n = p^k$を束ね直す順序交換も無条件に正当化されて$\\sum_{n=2}^\\infty \\frac{\\chi(n)\\Lambda(n)}{(\\log n)\\,n^s}$に一致する。一方、各素数$p$では$\\lvert\\chi(p)p^{-s}\\rvert \\le \\frac{1}{2} < 1$ゆえ<!--ref:complex-powers#thm-6-4|第{n}章 定理 {n}.4-->[第6章 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref--> (3)より$\\sum_{k=1}^\\infty \\frac{\\chi(p)^k}{k p^{ks}} = -\\operatorname{Log}(1 - \\chi(p)p^{-s})$が成り立つ。指数の連続性から有限積の極限として

$$
\\begin{aligned}
\\exp\\bigl(\\log L(s, \\chi)\\bigr)
&= \\lim_{P \\to \\infty} \\prod_{p \\le P} \\exp\\bigl(-\\operatorname{Log}(1 - \\chi(p)p^{-s})\\bigr) \\\\
&= \\prod_{p \\in \\mathcal{P}} \\frac{1}{1 - \\chi(p)p^{-s}} = L(s, \\chi)
\\end{aligned}
$$

となり、両辺を$s$で微分して$\\frac{d}{ds}\\log L(s, \\chi) = \\frac{L'(s, \\chi)}{L(s, \\chi)}$を得る。

**指標平均による合同類への分解.** 最後に$\\gcd(a, q) = 1$のとき、第1式に$\\frac{1}{\\varphi(q)}\\overline{\\chi(a)}$を掛けて有限和$\\sum_{\\chi \\bmod q}$と絶対収束和$\\sum_{n=1}^\\infty$を交換すれば、<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref--> (2)の合同類検出公式より最後の等式が従う。$\\blacksquare$

ここで<!--ref:dirichlet-l-continuation#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref--> (2)の有限因子$1 - p^{-s}$および$1 - \\chi^*(p)p^{-s}$（$\\lvert\\chi^*(p)\\rvert = 1$）の零点を点検しておこう。これらが$0$になるのは$\\lvert p^{-s}\\rvert = p^{-\\operatorname{Re}(s)} = 1$、すなわち**虚軸$\\operatorname{Re}(s) = 0$上の点**に限られ、$\\operatorname{Re}(s) > 0$（とくに$s = 1$）では零にならない<!--mn:mn-45-1-->。

::: margin mn-45-1 | 零点と極の混同防止 | $\\operatorname{Re}(s) > 0$（とくに$s = 1$）では零にならない
$1 - p^{-s}$や$1 - \\chi^*(p)p^{-s}$の零点はすべて虚軸$\\operatorname{Re}(s) = 0$の上に並びます。交代ゼータ関数$\\eta(s) = (1 - 2^{1-s})\\zeta(s)$（<!--ex:identity-continuation#exr-8-2|第{n}章 問題 {n}.2-->[第8章 問題 8.2](../exercises/ex08.md#exr-8-2)<!--/ex-->）と異なり、$1 - p^{-1} > 0$ゆえ主指標$L(s, \\chi_0)$では$\\zeta(s)$の単純極$s = 1$が打ち消されません。
:::

なお、この関係式から「$\\operatorname{Re}(s) > 0$における$L(s, \\chi)$と$L(s, \\chi^*)$の零点集合が重複度も含めて一致する」ことを結論するには、両者の$\\operatorname{Re}(s) > 0$への解析接続がまず必要である。これは次節で接続を確立した直後に回収する。

---

<a id="sec-45-2"></a>
## §45.2 部分和から正則接続へ

::: prereq
### アーベルの部分和分 | <!--ref:arithmetic-abel#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->
離散和と階段関数の積分の関係。

### 複素べき・解析接続・留数・有理型関数の局所構造 | <!--ref:complex-powers#prop-6-3|第{n}章 §{n}.4 命題 {n}.3-->[第6章 §6.4 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref-->・<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-3|§{n}.2 定理 {n}.3-->[§8.2 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|§{n}.4 定理 {n}.5-->[§8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:residues#prop-9-1|第{n}章 §{n}.2 命題 {n}.1-->[第9章 §9.2 命題 9.1](./ch09-laurent-series-and-residues.md#prop-9-1)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->・<!--ref:continuation#thm-13-1|第{n}章 §{n}.2 定理 {n}.1-->[第13章 §13.2 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->
一致の定理、ワイエルシュトラスの収束定理、単純極の留数、穿孔領域の連結性と対数微分の留数、および$\\zeta(s)$の$\\Omega_+$と$\\mathbb{C} \\setminus \\{1\\}$への解析接続。

### ランダウの定理（背景比較） | <!--ref:landau-positivity#thm-42-1|第{n}章 §{n}.1 定理 {n}.1-->[第42章 §42.1 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->
収束軸が有限の実数である非負係数ディリクレ級数の実特異点。

### 直交関係・全射性・有限因子関係 | <!--ref:dirichlet-characters#thm-44-1|第{n}章 §{n}.2 定理 {n}.1-->[第44章 §44.2 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-44-2|§{n}.3 補題 {n}.2-->[§44.3 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-2|定理 {n}.2-->[定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-45-1|§{n}.1 命題 {n}.1-->[§45.1 命題 45.1](#prop-45-1)<!--/ref-->
第1直交関係$\\sum_{n=1}^q \\chi(n) = 0$（$\\chi \\ne \\chi_0$）、$\\pi_{q, f}$の全射性、$\\varphi(q)/q = \\prod_{p \\mid q}(1 - 1/p)$、および有限因子関係。
:::

前節のオイラー積と素数冪展開は絶対収束域$\\operatorname{Re}(s) > 1$に限られていた。素数分布の問いに向けて$s \\to 1+$の挙動（さらには後の臨界帯$0 < \\operatorname{Re}(s) < 1$）を調べるには、右辺に現れる$L(s, \\chi)$自身を境界$\\operatorname{Re}(s) = 1$の左へ解析接続しておかなければならない。

主指標$L(s, \\chi_0)$の係数は非負（$0$または$1$）である。実点$s = 1$では長さ$q$の各周期ごとに和が$\\sum_{n=(k-1)q+1}^{kq} \\chi_0(n)n^{-1} \\ge \\frac{\\varphi(q)}{kq}$（$k = 1, 2, \\dots$）となるため級数は発散し、一方で$\\sigma > 1$では絶対収束するから、収束軸は$\\sigma_c = 1$に確定する。

<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->（ランダウの定理）は非負係数ディリクレ級数の収束軸$\\sigma_c$が有限のとき実点$s = \\sigma_c$が特異点となることを述べる定理であり、上の主指標では$\\sigma_c = 1$と確定したため、その実点$s = 1$が特異点であることが従う（極であることや境界の全点での発散までは同定理からは出ない）。一方、$s = 1$が単純極である直接の根拠は$\\zeta(s)$の単純極と有限因子表示$L(s, \\chi_0) = \\zeta(s)\\prod_{p \\mid q}(1 - p^{-s})$にある。

ところが**非主指標$\\chi \\ne \\chi_0$**では部分和$A_\\chi(N) := \\sum_{n=1}^N \\chi(n)$に打ち消しが起こる。たとえば$\\chi_4$では$1$周期分$n = 1, 2, 3, 4$の値が$(+1, 0, -1, 0)$ゆえ$1 + 0 + (-1) + 0 = 0$となり、部分和が$1, 1, 0, 0, 1, 1, 0, 0, \\dots$と周期ごとに$0$へ戻る。一般の非主指標でも第1直交関係によって部分和が一様に有界にとどまるため、アーベルの部分和分により$\\operatorname{Re}(s) > 0$全域への正則接続が成り立つ。

<a id="lem-45-1"></a>
> **補題 45.1（非主指標の累積和の一様有界性）**
> 正整数$q \\in \\mathbb{N}$と法$q$の非主指標$\\chi \\ne \\chi_0 \\bmod q$（したがって$\\varphi(q) \\ge 2$ゆえ$q \\ge 3$）および任意の実数$x \\ge 0$に対し、累積和$A_\\chi(x) := \\sum_{1 \\le n \\le x} \\chi(n)$（$0 \\le x < 1$では$0$）は
>
> $$
> \\lvert A_\\chi(x)\\rvert \\le \\frac{\\varphi(q)}{2}
> $$
>
> を満たす。

**証明.** $N := \\lfloor x\\rfloor$を$N = mq + r\\ (m \\in \\mathbb{Z}_{\\ge 0},\\ 0 \\le r \\le q - 1)$と割る。周期性と<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref--> (2)の第1直交関係$\\sum_{j=1}^q \\chi(j) = 0$より$m$周期分が消え、

$$
A_\\chi(x) = \\sum_{j=1}^r \\chi(j) = -\\sum_{j=r+1}^q \\chi(j)
$$

（$r = 0$は空和$0$）と$2$通りに表される。$\\{1, \\dots, r\\}$と$\\{r + 1, \\dots, q\\}$に含まれる$q$と互いに素な整数の個数をそれぞれ$c_1, c_2$とおくと、$c_1 + c_2 = \\varphi(q)$ゆえ$\\min(c_1, c_2) \\le \\frac{1}{2}\\varphi(q)$である。三角不等式から$\\lvert A_\\chi(x)\\rvert \\le \\min(c_1, c_2) \\le \\frac{1}{2}\\varphi(q)$を得る。$\\blacksquare$

<a id="thm-45-1"></a>
> **定理 45.1（ディリクレ$L$関数の$\\operatorname{Re}(s) > 0$への解析接続と$s = 1$の挙動）**
> 正整数$q \\in \\mathbb{N}$と法$q$のディリクレ指標$\\chi \\bmod q$に対して次が成り立つ。
>
> 1. **非主指標$\\chi \\ne \\chi_0$のコンパクト一様収束と正則接続**
>    $\\chi \\ne \\chi_0$のとき、部分和$S_N(s, \\chi) := \\sum_{n=1}^N \\chi(n)n^{-s}$は$\\Omega := \\{s \\in \\mathbb{C} : \\operatorname{Re}(s) > 0\\}$内の任意のコンパクト集合$K \\subset \\Omega$上で一様に収束する。したがって
>
>    $$
>    L(s, \\chi) = \\sum_{n=1}^\\infty \\frac{\\chi(n)}{n^s} \\qquad (\\operatorname{Re}(s) > 0)
>    $$
>
>    は$\\Omega$全体（とくに$s = 1$）で正則であり、すべての$s \\in \\Omega$と$k \\in \\mathbb{N}$に対し項別微分$L^{(k)}(s, \\chi) = (-1)^k \\sum_{n=1}^\\infty \\chi(n)(\\log n)^k n^{-s}$（$\\Omega$上広義一様収束）および絶対収束積分表示
>
>    $$
>    L(s, \\chi) = s \\int_1^\\infty \\frac{A_\\chi(x)}{x^{s + 1}}\\,dx \\qquad (\\operatorname{Re}(s) > 0)
>    $$
>
>    が成り立つ。
> 2. **主指標$\\chi = \\chi_0$の接続と$s = 1$における留数**
>    主指標$\\chi_0 \\bmod q$の$L(s, \\chi_0)$は、穿孔領域$\\Omega_+ := \\{s \\in \\mathbb{C} : \\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上の正則関数として
>
>    $$
>    L(s, \\chi_0) := \\zeta(s) \\prod_{p \\mid q}\\bigl(1 - p^{-s}\\bigr) \\qquad (s \\in \\Omega_+)
>    $$
>
>    によりただ$1$通りに解析接続される（<!--ref:continuation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->により$\\mathbb{C} \\setminus \\{1\\}$上で正則、$\\mathbb{C}$全体で有理型に接続される）。さらに$L(s, \\chi_0)$は$s = 1$に$1$位の極を持ち、その留数は
>
>    $$
>    \\operatorname{Res}_{s=1} L(s, \\chi_0) = \\lim_{s \\to 1}(s - 1)L(s, \\chi_0) = \\prod_{p \\mid q}\\left(1 - \\frac{1}{p}\\right) = \\frac{\\varphi(q)}{q} > 0
>    $$
>
>    である。

**証明.** **(1) 部分和の差の積分への書き換え.** <!--ref:complex-powers#prop-6-3|第{n}章 命題 {n}.3-->[第6章 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (1)より各部分和$S_N(s, \\chi)$は$\\Omega$上正則である。$\\chi(n) = A_\\chi(n) - A_\\chi(n - 1)$と$s\\int_n^{n+1} x^{-s-1}\\,dx = n^{-s} - (n + 1)^{-s}$を用いて、$1 \\le M \\le N$に対する部分和の差を整理すると（$S_0(s, \\chi) := 0,\\ A_\\chi(0) := 0$とし、$M = N$のときは左辺は単項$\\chi(M)M^{-s}$であり、空和$0$および零区間積分$0$となるのは右辺の$\\sum_{n=M}^{N-1}$と$\\int_M^N$のみである）、

$$
\\begin{aligned}
S_N(s, \\chi) - S_{M-1}(s, \\chi)
&= \\frac{A_\\chi(N)}{N^s} - \\frac{A_\\chi(M - 1)}{M^s} \\\\
&\\quad + \\sum_{n=M}^{N-1} A_\\chi(n)\\bigl(n^{-s} - (n + 1)^{-s}\\bigr) \\\\
&= \\frac{A_\\chi(N)}{N^s} - \\frac{A_\\chi(M - 1)}{M^s} \\\\
&\\quad + s\\int_M^N \\frac{A_\\chi(x)}{x^{s + 1}}\\,dx
\\end{aligned}
$$

が成り立つ。

**コンパクト集合上の一様コーシー評価と正則接続.** 非空コンパクト集合$K \\subset \\Omega$上で$\\sigma_0 := \\min_{s \\in K}\\operatorname{Re}(s) > 0$および$R_0 := \\max_{s \\in K}\\lvert s\\rvert < \\infty$をとる。<!--ref:dirichlet-l-continuation#lem-45-1|補題 {n}.1-->[補題 45.1](#lem-45-1)<!--/ref-->より$\\lvert A_\\chi(x)\\rvert \\le B_q := \\frac{1}{2}\\varphi(q)$であり、$s \\in K,\\ x \\ge 1$で$\\lvert x^{-s}\\rvert \\le x^{-\\sigma_0}$ゆえ、

$$
\\begin{aligned}
\\bigl\\lvert S_N(s, \\chi) - S_{M-1}(s, \\chi)\\bigr\\rvert
&\\le \\frac{B_q}{N^{\\sigma_0}} + \\frac{B_q}{M^{\\sigma_0}} + R_0 B_q \\int_M^N \\frac{dx}{x^{\\sigma_0 + 1}} \\\\
&\\le B_q\\left(2 + \\frac{R_0}{\\sigma_0}\\right)\\frac{1}{M^{\\sigma_0}} \\xrightarrow{M \\to \\infty} 0
\\end{aligned}
$$

となる。右辺は$s \\in K,\\ N \\ge M$に依らないため、$S_N(s, \\chi)$は$K$上で一様収束する。ワイエルシュトラスの収束定理（<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref--> (2)）により$L(s, \\chi)$は$\\Omega$上正則かつ項別微分可能である。上式で$M = 1$として$N \\to \\infty$をとれば、絶対収束積分表示$L(s, \\chi) = s\\int_1^\\infty A_\\chi(x)x^{-s-1}\\,dx$を得る<!--mn:mn-45-2-->。

::: margin mn-45-2 | 絶対収束の境界 | 絶対収束積分表示$L(s, \\chi) = s\\int_1^\\infty A_\\chi(x)x^{-s-1}\\,dx$
元の級数$\\sum \\chi(n)n^{-s}$は$0 < \\operatorname{Re}(s) \\le 1$では絶対収束しませんが、部分和分で有界な$A_\\chi(x)$にまとめた積分表示の方は$\\operatorname{Re}(s) > 0$全域で絶対収束します。
:::

**(2)** <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)より$\\zeta(s)$は$\\Omega_+$上正則であり、<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (1)より穿孔領域$\\Omega_+$は連結である。$F_0(s) := \\zeta(s)\\prod_{p \\mid q}(1 - p^{-s})$は$\\Omega_+$上正則で$\\operatorname{Re}(s) > 1$では<!--ref:dirichlet-l-continuation#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref--> (2)より$L(s, \\chi_0)$に一致するため、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）から$\\Omega_+$への正則接続は$F_0$に限られる。

さらに$\\lim_{s \\to 1}(s - 1)\\zeta(s) = 1$と<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (1)より$\\lim_{s \\to 1}(s - 1)L(s, \\chi_0) = \\varphi(q)/q > 0$となり、<!--ref:residues#prop-9-1|第{n}章 命題 {n}.1-->[第9章 命題 9.1](./ch09-laurent-series-and-residues.md#prop-9-1)<!--/ref--> (2)から$s = 1$は留数$\\varphi(q)/q$の$1$位の極である。$\\blacksquare$

ここで前節で予告した「$\\operatorname{Re}(s) > 0$における誘導指標と原始指標の零点集合の一致」を回収しよう。<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (2)による還元写像$\\pi_{q, f}\\colon U_q \\to U_f$の全射性より、$\\widetilde{\\chi} = \\widetilde{\\chi^*} \\circ \\pi_{q, f}$が自明指標であることと$\\widetilde{\\chi^*}$が自明指標であることは同値である。したがって**$\\chi$と$\\chi^*$は同時に主指標であるか、同時に非主指標である**。

よって<!--ref:dirichlet-l-continuation#thm-45-1|定理 {n}.1-->[定理 45.1](#thm-45-1)<!--/ref-->により、<!--ref:dirichlet-l-continuation#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref--> (2)の有限因子関係式

$$
L(s, \\chi) = L(s, \\chi^*) \\prod_{\\substack{p \\in \\mathcal{P} \\\\ p \\mid q,\\ p \\nmid f}} \\bigl(1 - \\chi^*(p)p^{-s}\\bigr)
$$

の両辺は連結領域$\\Omega_+$上で正則であるから、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）により$\\Omega_+$全域へ延長される。さらに非主指標であれば両辺とも$s = 1$を含む$\\operatorname{Re}(s) > 0$全体で正則であるため、$s = 1$へもそのまま伸びる。各因子$1 - \\chi^*(p)p^{-s}$（$\\lvert\\chi^*(p)\\rvert = 1$）は$\\operatorname{Re}(s) > 0$上で非零であるから、$\\operatorname{Re}(s) > 0$における$L(s, \\chi)$と$L(s, \\chi^*)$の零点集合は重複度も含めて完全に一致する。法$3, 4$での$L(1, \\chi)$の具体値は<!--ex:dirichlet-l-continuation#exr-45-1|問題 {n}.1-->[問題 45.1](../exercises/ex45.md#exr-45-1)<!--/ex-->で、法$3$から誘導される法$12$の非原始指標における有限因子とその虚軸上の零点は<!--ex:dirichlet-l-continuation#exr-45-2|問題 {n}.2-->[問題 45.2](../exercises/ex45.md#exr-45-2)<!--/ex-->で、主指標の有限オイラー因子と留数は<!--ex:dirichlet-l-continuation#exr-45-3|問題 {n}.3-->[問題 45.3](../exercises/ex45.md#exr-45-3)<!--/ex-->でそれぞれ検算する。

ここで<!--ref:dirichlet-l-continuation#thm-45-1|定理 {n}.1-->[定理 45.1](#thm-45-1)<!--/ref--> (1)で確立した正則接続の**射程と限界**を確認しておく。非主指標$\\chi \\ne \\chi_0$の級数$\\sum_{n=1}^\\infty \\chi(n)n^{-s}$は$\\operatorname{Re}(s) > 0$全体で収束し$s = 1$で有限値を持つものの、$0 < \\sigma := \\operatorname{Re}(s) \\le 1$では各項で$n^{-\\sigma} \\ge n^{-1}$となるため、

$$
\\sum_{n=1}^\\infty \\left\\lvert\\frac{\\chi(n)}{n^s}\\right\\rvert
= \\sum_{\\substack{n=1 \\\\ \\gcd(n, q) = 1}}^\\infty \\frac{1}{n^\\sigma}
\\ge \\sum_{k=1}^\\infty \\frac{\\varphi(q)}{kq} = +\\infty
$$

となって**絶対収束しない**（条件収束の帯にとどまる）。したがって、<!--ref:dirichlet-l-continuation#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref-->のような絶対収束とオイラー積の論法だけからは、$s = 1$での無零点性$L(1, \\chi) \\ne 0$や素数冪和表示$\\log L(s, \\chi)$の$s = 1$での成立は導けない。それでも$\\operatorname{Re}(s) > 1$の範囲でオイラー積と指標平均を結び、$L(s, \\chi)$自身の接続を用いて右極限$s \\to 1+$をとる準備が、次節以降の主題となる。

---

<a id="sec-45-3"></a>
## §45.3 素数和と指標平均

::: prereq
### ゼータ級数の収束判定と対数重み評価 | <!--ref:zeta-euler#lem-4-1|第{n}章 §{n}.1 補題 {n}.1-->[第4章 §4.1 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->
$s > 1$におけるゼータ級数の積分比較評価、および任意の$\\delta > 0$と$n \\in \\mathbb{N}$に対する$\\log n \\le \\delta^{-1} n^\\delta$（指数$k = 1$の場合）。

### 法$q$の指標直交性とディリクレ$L$関数の正則対数・対数微分 | <!--ref:dirichlet-characters#def-44-2|第{n}章 §{n}.2 定義 {n}.2-->[第44章 §44.2 定義 44.2](./ch44-dirichlet-characters-and-l-functions.md#def-44-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-1|定理 {n}.1-->[定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-45-1|§{n}.1 命題 {n}.1-->[§45.1 命題 45.1](#prop-45-1)<!--/ref-->
法$q$の指標$\\chi$（総数$\\varphi(q)$個）の完全乗法性、$\\gcd(a, q) = 1$のときの直交関係$\\mathbf{1}_{n \\equiv a \\pmod q} = \\frac{1}{\\varphi(q)}\\sum_{\\chi \\bmod q}\\overline{\\chi(a)}\\chi(n)$、および$\\operatorname{Re}(s) > 1$上の絶対収束級数$\\log L(s, \\chi)$と$-L'(s, \\chi)/L(s, \\chi)$。
:::

まず具体的な小さな法$q = 4$で、指標の平均がどのように合同類ごとの素数和を取り出すかを手で確かめよう。法$4$の既約剰余類群$(\\mathbb{Z}/4\\mathbb{Z})^\\times = \\{1 \\bmod 4,\\, 3 \\bmod 4\\}$は位数$\\varphi(4) = 2$であり、指標は主指標$\\chi_0$と実非主指標$\\chi_4$（$\\chi_4(1) = 1,\\ \\chi_4(3) = -1$、偶数で$0$）の$2$個だけである。

<!--ref:dirichlet-l-continuation#prop-45-1|§{n}.1 命題 {n}.1-->[§45.1 命題 45.1](#prop-45-1)<!--/ref--> (3)によると、実数$s > 1$（さらには$\\operatorname{Re}(s) > 1$）に対して正則対数級数$\\log L(s, \\chi)$が素数冪の和で表される。法$4$で$\\chi_0$と$\\chi_4$の級数を$k = 1$（素数そのもの）と$k \\ge 2$（平方以上の素数冪）に分け、最初の数項を書き並べると次のようになる。

$$
\\begin{aligned}
\\log L(s, \\chi_0)
&= \\left(\\frac{1}{3^s} + \\frac{1}{5^s} + \\frac{1}{7^s} + \\frac{1}{11^s} + \\cdots\\right) \\\\
&\\quad + \\sum_{p \\ge 3}\\sum_{k=2}^\\infty \\frac{1}{k\\,p^{ks}}, \\\\
\\log L(s, \\chi_4)
&= \\left(-\\frac{1}{3^s} + \\frac{1}{5^s} - \\frac{1}{7^s} - \\frac{1}{11^s} + \\cdots\\right) \\\\
&\\quad + \\sum_{p \\ge 3}\\sum_{k=2}^\\infty \\frac{\\chi_4(p)^k}{k\\,p^{ks}}.
\\end{aligned}
$$

両式の和と差をそれぞれ$2 = \\varphi(4)$で割ってみよう。素数$p$そのもの（$k = 1$）の項では、$p \\equiv 1 \\pmod 4$のとき$\\frac{1 + 1}{2} = 1$かつ$\\frac{1 - 1}{2} = 0$、$p \\equiv 3 \\pmod 4$のとき$\\frac{1 + (-1)}{2} = 0$かつ$\\frac{1 - (-1)}{2} = 1$となり、$p \\equiv 1 \\pmod 4$と$p \\equiv 3 \\pmod 4$の素数和がきれいに分離される。

一方、$k = 2$の項を見ると、$p = 3 \\equiv 3 \\pmod 4$であっても平方した$3^2 = 9$は$9 \\equiv 1 \\pmod 4$となるため、$\\chi_4(3)^2 = (-1)^2 = +1$となって$\\frac{1}{2\\cdot 3^{2s}}$は$1 \\pmod 4$側の和に加わり、高次冪が合同類の間を行き来する<!--mn:mn-45-3-->。同じように$k = 2$ではすべての奇素数$p \\ge 3$の平方が$1 \\pmod 4$側へ混入し、$k = 3$では$p \\equiv 3 \\pmod 4$の$3$乗が再び$3 \\pmod 4$側へ戻ってくる。

::: margin mn-45-3 | 高次素数冪の役割 | 高次冪が合同類の間を行き来する
指標の直交性は$n = p^k$が$a \\pmod q$に属するかどうかを識別するため、$k = 1$だけでなく$p^2, p^3, \\dots$という素数の高次冪も拾い上げます。しかし$k \\ge 2$の総和は$\\operatorname{Re}(s) > 1$で一様に有界ゆえ、$s \\to 1+$で発散があるとすれば一次項（$k = 1$）からしか現れません。
:::

同じ分離は対数微分$-L'(s, \\chi)/L(s, \\chi) = \\sum_{n=1}^\\infty \\chi(n)\\Lambda(n)n^{-s}$でも起きる。本節で**対数形式（$p^{-s}$の和）**と**対数微分形式（$(\\log p)p^{-s}$の和）**の$2$種類を並べて示すのは、後の用途が異なるからである。前者は$\\log p$の重みを含まないため<!--ch:primes-in-progressions-->[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->で素数逆数和$\\sum_{p \\equiv a \\pmod q} p^{-1}$の発散とディリクレ密度を直接読むのに用い、後者は複素対数の枝の選択が不要な有理型関数であるため**第IX部**（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）で二次ひねり残差のメリン解析へ乗せる出発点となる。以下、一般の法$q \\in \\mathbb{N}$と$\\gcd(a, q) = 1$に対し、$\\operatorname{Re}(s) > 1$上で素数の$1$次寄与と高次素数冪の寄与を切り分け、後者が$q, a, s$によらず一様に有界であることを両形式について証明しよう。

<a id="prop-45-2"></a>
> **命題 45.2（素数和の指標平均表示と高次素数冪の一様有界性）**
> $q \\in \\mathbb{N}$とし、$a \\in \\mathbb{Z}$は$\\gcd(a, q) = 1$を満たすとする。任意の複素数$s \\in \\mathbb{C}$（$\\sigma := \\operatorname{Re}(s) > 1$とおく）に対して、以下のすべての無限級数は絶対収束し、次の等式および一様評価が成り立つ。
>
> 1. **対数による$p^{-s}$和の分解**
>
>    $$
>    \\sum_{\\substack{p \\in \\mathcal{P} \\\\ p \\equiv a \\pmod q}} \\frac{1}{p^s}
>    = \\frac{1}{\\varphi(q)}\\sum_{\\chi \\bmod q} \\overline{\\chi(a)}\\log L(s, \\chi) - R_{\\log}(s; q, a)
>    $$
>
>    が成り立つ。ただし$\\log L(s, \\chi)$は<!--ref:dirichlet-l-continuation#prop-45-1|§{n}.1 命題 {n}.1-->[§45.1 命題 45.1](#prop-45-1)<!--/ref--> (3)で定められた級数による正則対数であり、高次素数冪の誤差項
>
>    $$
>    R_{\\log}(s; q, a) := \\sum_{\\substack{p \\in \\mathcal{P},\\, k \\ge 2 \\\\ p^k \\equiv a \\pmod q}} \\frac{1}{k\\,p^{ks}}
>    $$
>
>    は$q, a$および$\\operatorname{Re}(s) > 1$なる$s$について一様に
>
>    $$
>    \\lvert R_{\\log}(s; q, a)\\rvert \\le \\sum_{p \\in \\mathcal{P}}\\sum_{k=2}^\\infty \\frac{1}{k\\,p^{k\\sigma}} \\le 1
>    $$
>
>    を満たす。また各指標$\\chi \\bmod q$についても、一様に$\\bigl\\lvert \\log L(s, \\chi) - \\sum_{p \\in \\mathcal{P}}\\frac{\\chi(p)}{p^s}\\bigr\\rvert \\le 1$が成り立つ。
> 2. **対数微分による$(\\log p)p^{-s}$和の分解**
>
>    $$
>    \\sum_{\\substack{p \\in \\mathcal{P} \\\\ p \\equiv a \\pmod q}} \\frac{\\log p}{p^s}
>    = -\\frac{1}{\\varphi(q)}\\sum_{\\chi \\bmod q} \\overline{\\chi(a)}\\frac{L'(s, \\chi)}{L(s, \\chi)} - R_{\\mathrm{dlog}}(s; q, a)
>    $$
>
>    が成り立つ。高次素数冪の誤差項
>
>    $$
>    R_{\\mathrm{dlog}}(s; q, a) := \\sum_{\\substack{p \\in \\mathcal{P},\\, k \\ge 2 \\\\ p^k \\equiv a \\pmod q}} \\frac{\\log p}{p^{ks}}
>    $$
>
>    は$q, a$および$\\operatorname{Re}(s) > 1$なる$s$について一様に
>
>    $$
>    \\lvert R_{\\mathrm{dlog}}(s; q, a)\\rvert \\le \\sum_{p \\in \\mathcal{P}}\\sum_{k=2}^\\infty \\frac{\\log p}{p^{k\\sigma}} \\le 8
>    $$
>
>    を満たす。また各指標$\\chi \\bmod q$についても、一様に$\\bigl\\lvert -\\frac{L'(s, \\chi)}{L(s, \\chi)} - \\sum_{p \\in \\mathcal{P}}\\frac{\\chi(p)\\log p}{p^s}\\bigr\\rvert \\le 8$が成り立つ。

**証明.** 複素数$s$（$\\sigma = \\operatorname{Re}(s) > 1$）を固定する。

**(1) $1$次の素数和と高次素数冪への分離・直交分解.** <!--ref:dirichlet-l-continuation#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref--> (3)の正則対数の級数は、任意の$p \\in \\mathcal{P},\\ k \\in \\mathbb{N}$に対して$\\bigl\\lvert \\frac{\\chi(p)^k}{k p^{ks}}\\bigr\\rvert \\le \\frac{1}{p^{k\\sigma}}$を満たす。<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1)より$\\sum_{n=2}^\\infty n^{-\\sigma} < \\infty$であるため、同じ素数冪の二重和を$n = p^k$と並べ替えても絶対収束する。

したがって級数を$k = 1$と$k \\ge 2$の$2$つの絶対収束級数に分けることができ、

$$
\\log L(s, \\chi) = \\sum_{p \\in \\mathcal{P}} \\frac{\\chi(p)}{p^s} + \\sum_{p \\in \\mathcal{P}}\\sum_{k=2}^\\infty \\frac{\\chi(p)^k}{k\\,p^{ks}}
$$

が成り立つ。これに$\\frac{1}{\\varphi(q)}\\overline{\\chi(a)}$を掛けて法$q$のすべての指標$\\chi$（正確に$\\varphi(q)$個の**有限和**）にわたって足し合わせる。有限和と収束無限級数の和は部分和の極限の線形性により自由に交換できるため、$\\chi(p)^k = \\chi(p^k)$（<!--ref:dirichlet-characters#def-44-2|第{n}章 §{n}.2 定義 {n}.2-->[第44章 §44.2 定義 44.2](./ch44-dirichlet-characters-and-l-functions.md#def-44-2)<!--/ref-->）を用いて

$$
\\begin{aligned}
&\\frac{1}{\\varphi(q)}\\sum_{\\chi \\bmod q}\\overline{\\chi(a)}\\log L(s, \\chi) \\\\
&\\quad = \\sum_{p \\in \\mathcal{P}} \\left(\\frac{1}{\\varphi(q)}\\sum_{\\chi \\bmod q}\\overline{\\chi(a)}\\chi(p)\\right)\\frac{1}{p^s} \\\\
&\\qquad + \\sum_{p \\in \\mathcal{P}}\\sum_{k=2}^\\infty \\left(\\frac{1}{\\varphi(q)}\\sum_{\\chi \\bmod q}\\overline{\\chi(a)}\\chi(p^k)\\right)\\frac{1}{k\\,p^{ks}}
\\end{aligned}
$$

を得る。

ここで仮定$\\gcd(a, q) = 1$のもとで<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref--> (2)（法$q$の直交関係）を適用する。$n \\in \\mathbb{N}$が$\\gcd(n, q) = 1$ならば$\\frac{1}{\\varphi(q)}\\sum_{\\chi \\bmod q}\\overline{\\chi(a)}\\chi(n)$は$n \\equiv a \\pmod q$のとき$1$、そうでなければ$0$に等しい。一方、$\\gcd(n, q) > 1$のときはすべての$\\chi$で$\\chi(n) = 0$であり、かつ$\\gcd(a, q) = 1$より$n \\equiv a \\pmod q$は起こり得ないため、やはり両辺とも$0$で一致する（$q = 1$でも$\\varphi(1) = 1$、$\\chi_0(n) = 1$として全自然数で一致する）。よって$n = p$および$n = p^k$に適用すれば主張の等式が得られる。

**高次素数冪$R_{\\log}$の一様上界$1$.** 一様評価を示すため、$\\sigma > 1$より$p \\ge 2$で$p^{-\\sigma} < \\frac{1}{2}$、したがって$1 - p^{-\\sigma} > \\frac{1}{2}$であることに注意する。よってすべての素数$p$で

$$
\\begin{aligned}
\\sum_{k=2}^\\infty \\frac{1}{k\\,p^{k\\sigma}}
&\\le \\frac{1}{2}\\sum_{k=2}^\\infty p^{-k\\sigma} = \\frac{1}{2}\\cdot\\frac{p^{-2\\sigma}}{1 - p^{-\\sigma}} \\\\
&< \\frac{1}{p^{2\\sigma}} < \\frac{1}{p^2}
\\end{aligned}
$$

が成り立つ。素数全体は$2$以上の整数の一部であるから、望遠鏡和を用いて

$$
\\begin{aligned}
\\lvert R_{\\log}(s; q, a)\\rvert
&\\le \\sum_{p \\in \\mathcal{P}}\\sum_{k=2}^\\infty \\frac{1}{k\\,p^{k\\sigma}} \\\\
&< \\sum_{n=2}^\\infty \\frac{1}{n^2} < \\sum_{n=2}^\\infty \\frac{1}{n(n - 1)} \\\\
&= \\sum_{n=2}^\\infty \\left(\\frac{1}{n - 1} - \\frac{1}{n}\\right) = 1
\\end{aligned}
$$

を得る。各指標についても$\\lvert\\chi(p)^k\\rvert \\le 1$ゆえ同じ上界$1$が従う。

**(2) 対数微分側の直交分解と$R_{\\mathrm{dlog}}$の一様上界$8$.** <!--ref:dirichlet-l-continuation#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref--> (3)の対数微分の級数は、<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (2)により$\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^\\sigma} \\le \\sum_{n=2}^\\infty \\frac{\\log n}{n^\\sigma} < \\infty$と絶対収束する。したがって同様に$k = 1$と$k \\ge 2$に分けて$\\frac{1}{\\varphi(q)}\\overline{\\chi(a)}$を掛けて有限和$\\sum_{\\chi \\bmod q}$と交換し、直交関係を適用すると主張の等式が得られる。

一様評価は、$\\sigma > 1$と$1 - p^{-\\sigma} > \\frac{1}{2}$より

$$
\\sum_{k=2}^\\infty \\frac{\\log p}{p^{k\\sigma}}
= \\frac{\\log p}{p^{2\\sigma}(1 - p^{-\\sigma})}
< \\frac{2\\log p}{p^2}
$$

となり、<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (2)で$k = 1,\\ \\delta = \\frac{1}{2}$とおいた不等式$\\log p \\le 2 p^{1/2}$を代入すれば、単調減少関数$t^{-3/2}$の積分比較から

$$
\\begin{aligned}
\\lvert R_{\\mathrm{dlog}}(s; q, a)\\rvert
&\\le \\sum_{p \\in \\mathcal{P}}\\sum_{k=2}^\\infty \\frac{\\log p}{p^{k\\sigma}}
< 4\\sum_{n=2}^\\infty \\frac{1}{n^{3/2}} \\\\
&\\le 4\\int_1^\\infty t^{-3/2}\\,dt = 4\\bigl[-2t^{-1/2}\\bigr]_1^\\infty = 8
\\end{aligned}
$$

が成り立つ。各指標についても$\\lvert\\chi(p)^k\\rvert \\le 1$ゆえ同じ上界$8$で抑えられる。$\\blacksquare$

法$4$の各剰余類において$2$乗以上の素数冪がどの合同類へ振り分けられ、実際の寄与がどれだけ小さく抑えられるかは<!--ex:dirichlet-l-continuation#exr-45-4|問題 {n}.4-->[問題 45.4](../exercises/ex45.md#exr-45-4)<!--/ex-->で具体的に確かめる。では実数$s > 1$を右から$1$へ近づけるとき、<!--ref:dirichlet-l-continuation#prop-45-2|命題 {n}.2-->[命題 45.2](#prop-45-2)<!--/ref-->の右辺に並ぶ$\\log L(s, \\chi)$と$-L'(s, \\chi)/L(s, \\chi)$はどう振る舞うだろうか——次節では複素対数の枝の扱いに注意しながら、主指標の極と非主指標の条件を切り分けよう。

---

<a id="sec-45-4"></a>
## §45.4 $s = 1$の近くで対数を選ぶ

::: prereq
### 漸近記号$O(\\cdot)$の規約 | <!--ref:arithmetic-abel#def-2-4|第{n}章 §{n}.3 定義 {n}.4-->[第2章 §2.3 定義 2.4](./ch02-arithmetic-and-abel-summation.md#def-2-4)<!--/ref-->
パラメータ依存を添字で表す有界評価$O_q(1), O_{q, \\chi}(1)$の規約。

### 導関数零の定数判定・指数周期性・単連結領域の複素対数枝 | <!--ref:complex-powers#prop-6-1|第{n}章 §{n}.2 命題 {n}.1-->[第6章 §6.2 命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref-->・<!--ref:complex-powers#prop-6-2|§{n}.3 命題 {n}.2-->[§6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->・<!--ref:complex-powers#def-6-4|§{n}.4 定義 {n}.4-->[§6.4 定義 6.4](./ch06-holomorphic-and-complex-powers.md#def-6-4)<!--/ref-->・<!--ref:cauchy-integral#cor-7-1|第{n}章 §{n}.2 系 {n}.1-->[第7章 §7.2 系 7.1](./ch07-cauchy-integral-and-analyticity.md#cor-7-1)<!--/ref-->
領域上で導関数が恒等零となる正則関数の定数性、$\\exp(z) = \\exp(w) \\iff z - w \\in 2\\pi i\\mathbb{Z}$、スリット平面の主値$\\operatorname{Log} z$、および原点を含まない単連結領域上の正則対数枝の存在。

### $\\zeta(s)$の$\\Omega_+$接続と対数微分の留数 | <!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
$(s - 1)\\zeta(s)$の$\\operatorname{Re}(s) > 0$への正則延長と$s = 1$での値$1$、および恒等零でない有理型関数の対数微分$f'/f$が$m$位零点・極に留数$\\pm m$を持つこと。

### ディリクレ$L$関数の正則対数・解析接続と素数和分解 | <!--ref:dirichlet-l-continuation#prop-45-1|§{n}.1 命題 {n}.1-->[§45.1 命題 45.1](#prop-45-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-45-1|§{n}.2 定理 {n}.1-->[§45.2 定理 45.1](#thm-45-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-45-2|§{n}.3 命題 {n}.2-->[§45.3 命題 45.2](#prop-45-2)<!--/ref-->
$\\operatorname{Re}(s) > 1$上の正則対数$\\log L(s, \\chi)$（$\\exp(\\log L(s, \\chi)) = L(s, \\chi)$）、$\\operatorname{Re}(s) > 0$への接続と$\\lim_{s \\to 1}(s - 1)L(s, \\chi_0) = \\frac{\\varphi(q)}{q}$、および素数和の指標平均表示。
:::

<!--ref:dirichlet-l-continuation#prop-45-2|§{n}.3 命題 {n}.2-->[§45.3 命題 45.2](#prop-45-2)<!--/ref-->により、$\\operatorname{Re}(s) > 1$では合同類$p \\equiv a \\pmod q$の素数和が$\\log L(s, \\chi)$や$-L'(s, \\chi)/L(s, \\chi)$の指標平均で書けた。では実数$s \\in (1, 2]$を右から$1$へ近づけるとき、非主指標$\\chi \\ne \\chi_0$の項は自動的に有界に留まるだろうか。

答えは否であり、**$L(1, \\chi) = 0$が否定されない限り有界とは言えない**。<!--ref:dirichlet-l-continuation#thm-45-1|§{n}.2 定理 {n}.1-->[§45.2 定理 45.1](#thm-45-1)<!--/ref--> (1)により$L(s, \\chi)$は$s = 1$で正則（有限値）であるが、もし$L(1, \\chi) = 0$（重複度$m_\\chi \\ge 1$の零点）であれば、<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (2)により実数$s \\in (1, 2]$で複素数値の$-\\frac{L'(s, \\chi)}{L(s, \\chi)} = -\\frac{m_\\chi}{s - 1} + O_{q, \\chi}(1)$はその実部が$s \\to 1+$で$-\\infty$へ発散し、対数形式でも$\\operatorname{Re}\\log L(s, \\chi) = -m_\\chi\\log\\frac{1}{s - 1} + O_{q, \\chi}(1) \\to -\\infty$となって、主指標$\\chi_0$の正の発散を打ち消し得る。

そのうえで**$L(1, \\chi) \\ne 0$を仮定したとき**にも、複素解析の議論で陥りやすい**対数の枝（branch）の落とし穴**を丁寧に取り除いておく必要がある。<!--ref:dirichlet-l-continuation#prop-45-2|命題 {n}.2-->[命題 45.2](#prop-45-2)<!--/ref-->に現れた$\\log L(s, \\chi)$は、$\\operatorname{Re}(s) > 1$上で級数$\\sum_{p}\\sum_{k=1}^\\infty \\frac{\\chi(p)^k}{k p^{ks}}$によって定義された正則関数であり、$\\operatorname{Re}(s) \\to +\\infty$で$0$に近づく特定の対数枝である。

これを、<!--ref:complex-powers#def-6-4|第{n}章 §{n}.4 定義 {n}.4-->[第6章 §6.4 定義 6.4](./ch06-holomorphic-and-complex-powers.md#def-6-4)<!--/ref--> (2)で定めたスリット平面$\\mathbb{C} \\setminus (-\\infty, 0]$上の主値対数を値に合成した$\\operatorname{Log}\\bigl(L(s, \\chi)\\bigr)$と無条件に同一視してはならない。$\\operatorname{Re}(s) > 1$の途中で$L(s, \\chi)$の軌跡が負の実軸$(-\\infty, 0]$を横切る点では主値対数が使えず枝のずれが生じ得ること、さらに仮に非実指標で$L(1, \\chi)$が負の実数であったとすると（実在は主張しないが、$L(1, \\chi) \\ne 0$の仮定だけでは排除していない）、その点で主値は定義されない<!--mn:mn-45-4-->からである。

::: margin mn-45-4 | 対数の枝の選択 | その点で主値は定義されない
途中の負の実軸の横断自体は$s = 1$近傍での不連続を意味しませんが、横断点では主値$\\operatorname{Log} w$が使えず枝の差が生じ得ます。また仮に$L(1, \\chi)$が負の実数であったとしても（実在を主張するものではありません）、その点では主値が定義されません。

$L(1, \\chi) \\ne 0$さえ分かれば、点$w_1 = L(1, \\chi)$を中心とする小さな円板上では原点$0$を避ける局所対数枝$\\ell_1$が必ずとれ、連結な領域上の定数差$2\\pi i k_\\chi$を調整するだけで$\\log L(s, \\chi)$と安全に結びつけられます。
:::

そこで次の補題では、$L(1, \\chi) \\ne 0$の仮定のもとで点$s = 1$の周りの小円板上に正則対数$G_\\chi(s)$を構成し、連結な共通領域$D(1, r) \\cap \\{\\operatorname{Re}(s) > 1\\}$上で$\\log L(s, \\chi)$との差が$2\\pi i$の整数倍に固定されることを確かめる。あわせて実数$s \\in (1, 2]$上で主指標$\\chi_0$の項が発散する速さも確定しておこう。

<a id="lem-45-2"></a>
> **補題 45.2（$s = 1$近傍の局所正則対数と実数$s \\to 1+$での評価）**
> 1. **非主指標$\\chi \\ne \\chi_0$に対する有界性（$L(1, \\chi) \\ne 0$のもとで）**
>    法$q \\in \\mathbb{N}$の非主ディリクレ指標$\\chi \\bmod q$が$L(1, \\chi) \\ne 0$を満たすと仮定する。このとき、ある半径$r \\in (0, 1)$と、開円板$D(1, r)$上の正則関数$G_\\chi\\colon D(1, r) \\to \\mathbb{C}$、および整数$k_\\chi \\in \\mathbb{Z}$が存在して、$\\exp\\bigl(G_\\chi(s)\\bigr) = L(s, \\chi)$が$D(1, r)$上で成り立ち、かつ共通の連結開集合$D(1, r) \\cap \\{\\operatorname{Re}(s) > 1\\}$（とくに実開区間$(1, 1 + r)$）上で
>
>    $$
>    \\log L(s, \\chi) = G_\\chi(s) + 2\\pi i k_\\chi
>    $$
>
>    が成り立つ。したがって**実数$s \\in (1, 2]$**上を動くとき、$s \\to 1+$で$\\log L(s, \\chi)$と$-\\frac{L'(s, \\chi)}{L(s, \\chi)}$はともに有限極限（それぞれ$G_\\chi(1) + 2\\pi i k_\\chi$と$-\\frac{L'(1, \\chi)}{L(1, \\chi)}$）を持ち、区間$(1, 2]$上で
>
>    $$
>    \\begin{aligned}
>    \\log L(s, \\chi) &= O_{q, \\chi}(1), \\\\
>    -\\frac{L'(s, \\chi)}{L(s, \\chi)} &= O_{q, \\chi}(1)
>    \\end{aligned}
>    $$
>
>    が成り立つ。
> 2. **主指標$\\chi_0$（法$q \\in \\mathbb{N}$）の実数$s \\in (1, 2]$における発散**
>    主指標$\\chi_0 \\bmod q$に対し、すべての**実数$s \\in (1, 2]$**において$L(s, \\chi_0) > 0$であり、正則対数$\\log L(s, \\chi_0)$は通常の実自然対数$\\log\\bigl(L(s, \\chi_0)\\bigr) \\in \\mathbb{R}$に一致して、
>
>    $$
>    \\begin{aligned}
>    \\log L(s, \\chi_0) &= \\log\\frac{1}{s - 1} + O_q(1), \\\\
>    -\\frac{L'(s, \\chi_0)}{L(s, \\chi_0)} &= \\frac{1}{s - 1} + O_q(1)
>    \\end{aligned}
>    $$
>
>    が成り立つ（より詳しく$\\lim_{s \\to 1+}\\bigl(\\log L(s, \\chi_0) - \\log\\frac{1}{s - 1}\\bigr) = \\log\\frac{\\varphi(q)}{q}$）。

**証明.** **(1) $w_1 = L(1, \\chi) \\ne 0$まわりの局所正則対数$G_\\chi$の構成.** <!--ref:dirichlet-l-continuation#thm-45-1|§{n}.2 定理 {n}.1-->[§45.2 定理 45.1](#thm-45-1)<!--/ref--> (1)より、$\\chi \\ne \\chi_0$に対し$L(s, \\chi)$は開半平面$\\operatorname{Re}(s) > 0$上で正則（とくに連続）である。$w_1 := L(1, \\chi) \\ne 0$とし、$\\rho_1 := \\lvert w_1\\rvert > 0$とおく。連続性によりある$r \\in (0, 1)$を選べば、すべての$s \\in D(1, r)$に対して$\\lvert L(s, \\chi) - w_1\\rvert < \\frac{\\rho_1}{2}$、すなわち$L(s, \\chi) \\in D(w_1, \\rho_1/2)$が成り立つ。

開円板$D(w_1, \\rho_1/2)$は凸ゆえ単連結であり、かつ$\\lvert w - w_1\\rvert < \\frac{\\rho_1}{2} \\implies \\lvert w\\rvert > \\frac{\\rho_1}{2} > 0$より原点$0$を含まない。したがって<!--ref:cauchy-integral#cor-7-1|第{n}章 §{n}.2 系 {n}.1-->[第7章 §7.2 系 7.1](./ch07-cauchy-integral-and-analyticity.md#cor-7-1)<!--/ref-->によって、$D(w_1, \\rho_1/2)$上に正則な複素対数の枝$\\ell_1$（$\\exp(\\ell_1(w)) = w$、$\\ell_1'(w) = \\frac{1}{w}$）がとれる。合成関数$G_\\chi(s) := \\ell_1\\bigl(L(s, \\chi)\\bigr)$は$D(1, r)$上で正則であり、$\\exp\\bigl(G_\\chi(s)\\bigr) = L(s, \\chi)$かつ$G_\\chi'(s) = \\frac{L'(s, \\chi)}{L(s, \\chi)}$を満たす。

**連結共通領域での定数差$2\\pi i k_\\chi$の確定と$s \\to 1+$の有界性.** ここで共通部分$V_r := D(1, r) \\cap \\{\\operatorname{Re}(s) > 1\\}$を考える。$V_r$は実開区間$(1, 1 + r)$を含むので空でなく、また$2$つの開凸集合（開円板と開右半平面）の交わりとして開凸集合ゆえ連結な領域である。$V_r$上で<!--ref:dirichlet-l-continuation#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref--> (3)の級数$\\log L(s, \\chi)$も$G_\\chi(s)$も正則であり、その導関数はともに$\\frac{L'(s, \\chi)}{L(s, \\chi)}$に等しい。よって$\\bigl(\\log L(s, \\chi) - G_\\chi(s)\\bigr)' = 0$が$V_r$上で成り立つ。

<!--ref:complex-powers#prop-6-1|第{n}章 命題 {n}.1-->[第6章 命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref--> (1)より$\\log L(s, \\chi) - G_\\chi(s)$は領域$V_r$全体で定数であり、しかも$\\exp(\\log L(s, \\chi)) = L(s, \\chi) = \\exp(G_\\chi(s))$（<!--ref:dirichlet-l-continuation#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref--> (3)）であるから、<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (3)によってその定数はある単一の整数$k_\\chi \\in \\mathbb{Z}$に対する$2\\pi i k_\\chi$に固定される。

よって$s \\in (1, 1 + r)$で$s \\to 1+$とすれば、$\\log L(s, \\chi) = G_\\chi(s) + 2\\pi i k_\\chi \\to G_\\chi(1) + 2\\pi i k_\\chi$（有限値）となる。一方、閉区間$[1 + \\frac{r}{2}, 2]$上では級数$\\log L(s, \\chi)$は連続で有限値しかとらないため有界である。ゆえに$(1, 2]$全体で$\\log L(s, \\chi) = O_{q, \\chi}(1)$である。対数微分$-\\frac{L'(s, \\chi)}{L(s, \\chi)}$も、$s \\in D(1, r)$で正則な$-G_\\chi'(s)$として$s \\to 1+$で$-\\frac{L'(1, \\chi)}{L(1, \\chi)}$へ収束し、$[1 + \\frac{r}{2}, 2]$上でも連続で有界（<!--ref:dirichlet-l-continuation#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref--> (1)により$L(s, \\chi) \\ne 0$）ゆえ、$(1, 2]$上で$O_{q, \\chi}(1)$となる。

**(2)** 実数$s > 1$において、<!--ref:dirichlet-l-continuation#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref--> (2)より

$$
L(s, \\chi_0) = \\zeta(s)\\prod_{p \\mid q}\\left(1 - \\frac{1}{p^s}\\right)
$$

が成り立つ（$q = 1$のときは空積$1$として$L(s, \\chi_0) = \\zeta(s)$）。各$p \\mid q$で$0 < 1 - p^{-s} < 1$、かつ$\\zeta(s) > 1$ゆえ$L(s, \\chi_0) > 0$である。また$\\log L(s, \\chi_0) = \\sum_{p \\nmid q}\\sum_{k=1}^\\infty \\frac{1}{k p^{ks}}$はすべての項が正の実数であり、$\\exp(\\log L(s, \\chi_0)) = L(s, \\chi_0)$を満たすため、正の実数の実自然対数$\\log(L(s, \\chi_0))$に一致する。

<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)より$g_0(s) := (s - 1)\\zeta(s)$は$\\operatorname{Re}(s) > 0$上で正則で$g_0(1) = 1$を満たす。したがって$g_1(s) := g_0(s)\\prod_{p \\mid q}(1 - p^{-s}) = (s - 1)L(s, \\chi_0)$は$\\operatorname{Re}(s) > 0$上で正則であり、$[1, 2]$上で正の値をとり（とくに<!--ref:dirichlet-l-continuation#thm-45-1|定理 {n}.1-->[定理 45.1](#thm-45-1)<!--/ref--> (2)により$\\lim_{s \\to 1+} g_1(s) = \\prod_{p \\mid q}(1 - p^{-1}) = \\frac{\\varphi(q)}{q} > 0$）、連続性から$[1, 2]$上で$\\log g_1(s)$は有界である。よって実数$s \\in (1, 2]$で

$$
\\log L(s, \\chi_0)
= \\log\\frac{1}{s - 1} + \\log g_1(s)
= \\log\\frac{1}{s - 1} + O_q(1)
$$

および$\\lim_{s \\to 1+}\\bigl(\\log L(s, \\chi_0) - \\log\\frac{1}{s - 1}\\bigr) = \\log\\frac{\\varphi(q)}{q}$が成り立つ。

対数微分については、<!--ref:dirichlet-l-continuation#thm-45-1|定理 {n}.1-->[定理 45.1](#thm-45-1)<!--/ref--> (2)と<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (2)より$s = 1$は$L(s, \\chi_0)$の$1$位の極であるから、$g_1(s) = (s - 1)L(s, \\chi_0)$を用いて$\\operatorname{Re}(s) > 1$で

$$
-\\frac{L'(s, \\chi_0)}{L(s, \\chi_0)}
= \\frac{1}{s - 1} - \\frac{g_1'(s)}{g_1(s)}
$$

と表される。$g_1'/g_1$は$[1, 2]$上で連続で有界であるため、$s \\in (1, 2]$上で$-\\frac{L'(s, \\chi_0)}{L(s, \\chi_0)} = \\frac{1}{s - 1} + O_q(1)$が従う。$\\blacksquare$

具体例$q = 4$に立ち返り、本章の手法が届く範囲と**非消滅前の限界**を確かめよう。実軸区間$s \\in (1, 2]$で<!--ref:dirichlet-l-continuation#prop-45-2|命題 {n}.2-->[命題 45.2](#prop-45-2)<!--/ref-->を保ったまま$s \\to 1+$へ近づけるとき、主指標$\\chi_0$の寄与が$\\log\\frac{1}{s - 1} \\to +\\infty$へ発散することは<!--ref:dirichlet-l-continuation#lem-45-2|補題 {n}.2-->[補題 45.2](#lem-45-2)<!--/ref--> (2)で無条件に確定した。また法$4$の非主指標$\\chi_4$では、<!--ref:dirichlet-l-continuation#thm-45-1|定理 {n}.1-->[定理 45.1](#thm-45-1)<!--/ref--> (1)で収束を保証した級数$L(1, \\chi_4) = 1 - \\frac{1}{3} + \\frac{1}{5} - \\frac{1}{7} + \\cdots$を隣り合う$2$項ずつ組にすると$L(1, \\chi_4) \\ge (1 - \\frac{1}{3}) = \\frac{2}{3} > 0$（より詳しくは$\\frac{\\pi}{4}$、<!--ex:dirichlet-l-continuation#exr-45-1|問題 {n}.1-->[問題 45.1](../exercises/ex45.md#exr-45-1)<!--/ex-->）が即座に分かる。したがって$q = 4$では<!--ref:dirichlet-l-continuation#lem-45-2|補題 {n}.2-->[補題 45.2](#lem-45-2)<!--/ref--> (1)から$\\log L(s, \\chi_4) = O(1)$となり、$4k + 1$型と$4k + 3$型の双方で$\\sum_{p \\equiv a \\pmod 4} p^{-s} \\to +\\infty$（$s \\to 1+$）が導かれる。

これに対し、仮に$L(1, \\chi_4) = 0$（$1$位の零点）であったならどうなるか。素数和$\\sum_{p \\equiv a \\pmod 4} p^{-s}$に直結する対数形式の指標平均（重み$\\frac{1}{\\varphi(4)} = \\frac{1}{2}$）において、$\\chi_4(a) = 1$の類（$a \\equiv 1 \\pmod 4$）では主指標からの$+\\frac{1}{2}\\log\\frac{1}{s - 1}$と$\\chi_4$からの$-\\frac{1}{2}\\log\\frac{1}{s - 1}$が相殺して発散が導けなくなる（他方、$\\chi_4(a) = -1$の$a \\equiv 3 \\pmod 4$類では符号が逆になって$+\\log\\frac{1}{s - 1}$と発散が強まる）。

法$3$や法$12$の誘導指標でも個別の計算で$L(1, \\chi) \\ne 0$を確認できる（<!--ex:dirichlet-l-continuation#exr-45-2|問題 {n}.2-->[問題 45.2](../exercises/ex45.md#exr-45-2)<!--/ex-->）。しかし一般の法$q \\ge 5$では指標の非零値の並びが単純な交代級数になるとは限らず、級数$\\sum_{n=1}^\\infty \\frac{\\chi(n)}{n}$の収束を示しただけでは総和が$0$でないとは言えない。この相殺を一般の法で防ぐには、**「すべての非主指標$\\chi \\ne \\chi_0$に対して$L(1, \\chi) \\ne 0$」というただ$1$つの未証明命題**を閉じる必要がある。ディリクレの1837年の論文（[\`[Dir1837]\`](../references/bibliography.md#bib-dir1837) §11）でも、この非消滅が算術級数定理の要として扱われ、一般の実非主指標については二次形式の類数との関係を述べて詳しい証明を別論文へ委ねる構成がとられている。次章（<!--ch:l1-nonvanishing-->[第46章](./ch46-nonvanishing-of-dirichlet-l-at-one.md)<!--/ch-->）では、非実指標に対する非負三角多項式の積不等式と実非主指標に対する<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->のランダウの正値性定理を組み合わせ、すべての非主指標について無条件に$L(1, \\chi) \\ne 0$を証明する。

---

<a id="sec-45-5"></a>
## §45.5 演習問題

---

<a id="col-45-01"></a>
::: info 章末余白コラム：条件収束の帯とアーベル部分和分の威力
#### 1. 絶対収束の境界$\\operatorname{Re}(s) = 1$と幅$1$の条件収束帯

べき級数$\\sum_{n=0}^\\infty c_n z^n$では収束円板$D(0, R)$の内部全体で自動的に絶対収束し、条件収束が起こり得るのは境界円周$\\lvert z\\rvert = R$の上に限られる（<!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->）。これに対して一般のディリクレ級数$\\sum_{n=1}^\\infty a_n n^{-s}$（体系的理論は[\`[HR1915]\`](../references/bibliography.md#bib-hr1915)・[\`[MV06]\`](../references/bibliography.md#bib-mv06)参照）では、級数が収束する領域と絶対収束する領域の間に幅$1$までの垂直な帯が開き得る。

本章で扱った非主指標$\\chi \\ne \\chi_0 \\bmod q$の$L(s, \\chi) = \\sum_{n=1}^\\infty \\chi(n)n^{-s}$はその典型例である。各項の絶対値をとった級数$\\sum_{n=1}^\\infty \\lvert\\chi(n)n^{-s}\\rvert = \\sum_{\\gcd(n, q) = 1} n^{-\\sigma}$（$\\sigma = \\operatorname{Re}(s)$）は主指標の級数に一致するため$\\operatorname{Re}(s) > 1$でしか絶対収束しない一方、符号付き級数は<!--ref:dirichlet-l-continuation#thm-45-1|§{n}.2 定理 {n}.1-->[§45.2 定理 45.1](#thm-45-1)<!--/ref--> (1)で示した通り$\\operatorname{Re}(s) > 0$の全域で収束する（$\\sigma \\le 0$では$\\gcd(n, q) = 1$なる無数の$n$で$\\lvert\\chi(n)n^{-s}\\rvert = n^{-\\sigma} \\ge 1$ゆえ発散する）。こうして垂直帯$0 < \\operatorname{Re}(s) \\le 1$は**条件収束の帯**となり、絶対収束を前提とするオイラー積$\\prod_p (1 - \\chi(p)p^{-s})^{-1}$の直接展開だけでは$s = 1$での非消滅$L(1, \\chi) \\ne 0$を結論できない。

#### 2. 有界な累積和を絶対収束積分へ変えるアーベル部分和分

本章の非主指標について、絶対収束境界$\\operatorname{Re}(s) = 1$を越え、条件収束の帯$0 < \\operatorname{Re}(s) \\le 1$を含む開半平面$\\operatorname{Re}(s) > 0$で正則性を保証した仕掛けが、1826年に**ニールス・ヘンリック・アーベル**（Niels Henrik Abel）が二項級数の収束解析で用いた部分和の組み替え（[\`[Abe1826]\`](../references/bibliography.md#bib-abel1826)）と、非主指標の第1直交関係$\\sum_{n=1}^q \\chi(n) = 0$（1837年のディリクレ論文[\`[Dir1837]\`](../references/bibliography.md#bib-dir1837) §10における$1$の冪根和の消滅に対応する周期ごとの相殺）の組み合わせである。

個々の項$\\chi(n)n^{-s}$の減衰は$n^{-\\sigma}$にとどまるが、部分和分で$\\chi(n) = A_\\chi(n) - A_\\chi(n - 1)$とまとめ直すと、重み側の階差$n^{-s} - (n + 1)^{-s} = s\\int_n^{n+1} x^{-s-1}\\,dx$からもう$1$乗分の減衰$x^{-\\sigma - 1}$が引き出される。主指標$\\chi_0$では累積和$A_{\\chi_0}(x)$自体が$x$に比例して増大するため$x \\cdot x^{-\\sigma - 1} = x^{-\\sigma}$に戻って$s = 1$の極が残るのに対し、非主指標$\\chi \\ne \\chi_0$では<!--ref:dirichlet-l-continuation#lem-45-1|§{n}.2 補題 {n}.1-->[§45.2 補題 45.1](#lem-45-1)<!--/ref-->の通り$\\lvert A_\\chi(x)\\rvert \\le \\frac{1}{2}\\varphi(q)$と一様に有界に抑えられるため、積分表示

$$
L(s, \\chi) = s \\int_1^\\infty \\frac{A_\\chi(x)}{x^{s + 1}}\\,dx
$$

の被積分関数は$\\frac{1}{2}\\varphi(q)\\lvert s\\rvert x^{-\\sigma - 1}$で上から抑えられ、$\\operatorname{Re}(s) > 0$の全域で**絶対収束する積分**へと生まれ変わる。級数のままでは条件収束にとどまる$0 < \\operatorname{Re}(s) \\le 1$の振る舞いを、階段関数の有界性によって絶対収束積分とコンパクト一様収束へ変換するところに、アーベルの部分和分の威力がある。
:::
`,$=`# 第<!--chnum:dirichlet-l-continuation-->45<!--/chnum-->章 演習問題

<a id="exr-45-1"></a>
### 問題 45.1（計算・証明｜★★★）
$s = 1$における非主指標$L$関数の具体的値と、対数微分$-L'(s, \\chi)/L(s, \\chi)$の積分表示を導出せよ。

1. <!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)により収束が保証された法$4$の非主実指標$\\chi_4$（$n \\equiv 1, 3 \\pmod 4$で$1, -1$、偶数で$0$）および法$3$の非主実指標$\\chi_3$（$n \\equiv 1, 2, 0 \\pmod 3$で$1, -1, 0$）に対する実数値$L(1, \\chi_4) = \\sum_{n=1}^\\infty \\frac{\\chi_4(n)}{n}$および$L(1, \\chi_3) = \\sum_{n=1}^\\infty \\frac{\\chi_3(n)}{n}$について、$[0, 1]$上の有限等比級数と積分の誤差評価を用いて、
   $$
   \\begin{aligned}
   L(1, \\chi_4) &= \\int_0^1 \\frac{dt}{1 + t^2} = \\frac{\\pi}{4}, \\\\
   L(1, \\chi_3) &= \\int_0^1 \\frac{1 - t}{1 - t^3}\\,dt = \\frac{\\pi}{3\\sqrt{3}}
   \\end{aligned}
   $$
   を厳密に証明せよ（被積分関数$\\frac{1 - t}{1 - t^3}$は$t = 1$で$\\frac{1}{3}$と補完するものとし、$t \\in [0, 1)$での$\\frac{1 - t}{1 - t^3} = \\frac{1}{1 + t + t^2}$による$t \\in [0, 1]$における連続性と平方完成による積分計算も確認せよ）。
2. 法$q \\in \\mathbb{N}$の任意のディリクレ指標$\\chi \\bmod q$に対して、指標付きチェビシェフ関数を$\\psi(x, \\chi) := \\sum_{1 \\le n \\le x} \\chi(n)\\Lambda(n)$（$x < 1$では$0$）と定める。<!--ref:prime-map#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->（$\\psi(x) \\ll x$）およびアーベルの部分和分（<!--ref:arithmetic-abel#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->）を用いて、すべての$\\operatorname{Re}(s) > 1$に対して積分$\\int_1^\\infty \\frac{\\psi(x, \\chi)}{x^{s + 1}}\\,dx$が絶対収束し、
   $$
   -\\frac{L'(s, \\chi)}{L(s, \\chi)} = s \\int_1^\\infty \\frac{\\psi(x, \\chi)}{x^{s + 1}}\\,dx \\qquad (\\operatorname{Re}(s) > 1)
   $$
   が成り立つことを証明せよ。

::: details ヒント
1. 部分和$S_{2K-1}$や$T_{3K}$を$[0, 1]$上の有限等比級数の積分として表します。等比級数公式は$r \\ne 1$で成り立つことに注意し、$r = t^3$では$t \\in [0, 1)$で$\\frac{1 - t}{1 - t^3} = \\frac{1}{1 + t + t^2}$と整理して$t = 1$の値を連続補完したうえで誤差積分を評価します。
2. $\\lvert\\psi(x, \\chi)\\rvert \\le \\psi(x) \\ll x$から$\\operatorname{Re}(s) > 1$での絶対収束と境界項の消滅を確かめ、<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)にアーベルの部分和分を適用します。
:::

::: details 解答
1. <!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)より級数$\\sum_{n=1}^\\infty \\frac{\\chi_4(n)}{n}$は収束するので、部分和$S_N := \\sum_{n=1}^N \\frac{\\chi_4(n)}{n}$に対し$L(1, \\chi_4) = \\lim_{K \\to \\infty} S_{2K - 1}$となる。$\\chi_4(2k) = 0,\\ \\chi_4(2k + 1) = (-1)^k$より、$K \\in \\mathbb{N}$に対して

   $$
   \\begin{aligned}
   S_{2K - 1}
   &= \\sum_{k=0}^{K - 1} (-1)^k \\int_0^1 t^{2k}\\,dt \\\\
   &= \\int_0^1 \\frac{1 - (-t^2)^K}{1 + t^2}\\,dt \\\\
   &= \\int_0^1 \\frac{dt}{1 + t^2} - (-1)^K \\int_0^1 \\frac{t^{2K}}{1 + t^2}\\,dt
   \\end{aligned}
   $$

   を得る（$t \\in [0, 1]$で$-t^2 \\ne 1$ゆえ$1 + t^2 \\ge 1$）。誤差項は

   $$
   0 \\le \\int_0^1 \\frac{t^{2K}}{1 + t^2}\\,dt \\le \\int_0^1 t^{2K}\\,dt = \\frac{1}{2K + 1} \\xrightarrow{K \\to \\infty} 0
   $$

   を満たすため、極限をとって

   $$
   L(1, \\chi_4) = \\int_0^1 \\frac{dt}{1 + t^2} = \\Bigl[\\arctan t\\Bigr]_0^1 = \\frac{\\pi}{4}
   $$

   を得る。

   次に$L(1, \\chi_3)$を求める。$t \\in [0, 1)$では$t^3 \\ne 1$かつ$\\frac{1 - t}{1 - t^3} = \\frac{1}{1 + t + t^2}$であり、$t = 1$での値を$\\frac{1}{3}$と補完すれば$[0, 1]$全体で連続かつ正値である。同様に$T_N := \\sum_{n=1}^N \\frac{\\chi_3(n)}{n}$の部分列$T_{3K}$を考えると、$\\chi_3(3k + 1) = 1,\\ \\chi_3(3k + 2) = -1,\\ \\chi_3(3k + 3) = 0$ゆえ

   $$
   \\begin{aligned}
   T_{3K}
   &= \\sum_{k=0}^{K - 1} \\int_0^1 (t^{3k} - t^{3k + 1})\\,dt \\\\
   &= \\int_0^1 \\frac{1 - t^{3K}}{1 + t + t^2}\\,dt \\\\
   &= \\int_0^1 \\frac{dt}{1 + t + t^2} - \\int_0^1 \\frac{t^{3K}}{1 + t + t^2}\\,dt
   \\end{aligned}
   $$

   が成り立つ（$[0, 1)$上の恒等式は端点$t = 1$での値を変えても積分値に影響しない）。誤差項は$0 \\le \\int_0^1 \\frac{t^{3K}}{1 + t + t^2}\\,dt \\le \\frac{1}{3K + 1} \\to 0$であり、さらに$1 + t + t^2 = (t + \\frac{1}{2})^2 + \\frac{3}{4}$と平方完成して$t + \\frac{1}{2} = \\frac{\\sqrt{3}}{2}u$と置換すると、

   $$
   \\begin{aligned}
   \\int_0^1 \\frac{dt}{1 + t + t^2}
   &= \\int_{1/\\sqrt{3}}^{\\sqrt{3}} \\frac{\\frac{\\sqrt{3}}{2}\\,du}{\\frac{3}{4}(u^2 + 1)} \\\\
   &= \\frac{2}{\\sqrt{3}}\\Bigl[\\arctan u\\Bigr]_{1/\\sqrt{3}}^{\\sqrt{3}} \\\\
   &= \\frac{2}{\\sqrt{3}}\\left(\\frac{\\pi}{3} - \\frac{\\pi}{6}\\right) = \\frac{\\pi}{3\\sqrt{3}}
   \\end{aligned}
   $$

   となる。よって$L(1, \\chi_3) = \\frac{\\pi}{3\\sqrt{3}}$が得られる。

2. $s = \\sigma + it$（$\\sigma > 1$）を固定する。$\\lvert\\chi(n)\\rvert \\le 1$と$\\Lambda(n) \\ge 0$、および<!--ref:prime-map#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->（$\\psi(x) \\le C x$）から、すべての$x \\ge 1$で

   $$
   \\left\\lvert \\frac{\\psi(x, \\chi)}{x^{s + 1}}\\right\\rvert \\le \\frac{\\psi(x)}{x^{\\sigma + 1}} \\le C x^{-\\sigma}
   $$

   が成り立つ。$\\sigma > 1$ゆえ$\\int_1^\\infty C x^{-\\sigma}\\,dx = \\frac{C}{\\sigma - 1} < \\infty$であり、$\\psi(x, \\chi)$は区分的連続なので積分$\\int_1^\\infty \\frac{\\psi(x, \\chi)}{x^{s + 1}}\\,dx$は絶対収束する。

   <!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)の級数にアーベルの部分和分（<!--ref:arithmetic-abel#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (2)、$m_0 = 1$）を適用すると、任意の$N \\in \\mathbb{N}$に対して

   $$
   \\sum_{n=1}^N \\frac{\\chi(n)\\Lambda(n)}{n^s}
   = \\frac{\\psi(N, \\chi)}{N^s} + s\\int_1^N \\frac{\\psi(x, \\chi)}{x^{s + 1}}\\,dx
   $$

   となる。$\\left\\lvert\\frac{\\psi(N, \\chi)}{N^s}\\right\\rvert \\le C N^{1 - \\sigma} \\xrightarrow{N \\to \\infty} 0$ゆえ、$N \\to \\infty$の極限をとって所望の積分表示を得る。$\\blacksquare$
:::

---

<a id="exr-45-2"></a>
### 問題 45.2（計算・証明｜★★☆）
法$3$の非主実指標$\\chi_3 \\bmod 3$（$n \\equiv 1, 2, 0 \\pmod 3$で$1, -1, 0$）から誘導される法$12$のディリクレ指標を$\\chi^{(3)}(n) := \\chi_{0, 12}(n)\\chi_3(n)$とおく。

1. $\\chi^{(3)}$の導手と誘導元の原始指標を確認し、<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (2)を用いて$\\operatorname{Re}(s) > 1$において
   $$
   L\\bigl(s, \\chi^{(3)}\\bigr) = \\left(1 + \\frac{1}{2^s}\\right)L(s, \\chi_3)
   $$
   が成り立つことを示せ。さらにこの等式が$\\operatorname{Re}(s) > 0$全域で成り立つことを<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)と一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）から証明せよ。
2. 因子$1 + 2^{-s}$の$\\mathbb{C}$におけるすべての零点を求め、それらがすべて虚軸$\\operatorname{Re}(s) = 0$上に並ぶことを示せ。さらに$s = 1$において$L\\bigl(1, \\chi^{(3)}\\bigr) = \\frac{3}{2}L(1, \\chi_3)$が成り立つことを示し、<!--ex:dirichlet-l-continuation#exr-45-1|問題 {n}.1-->[問題 45.1](#exr-45-1)<!--/ex--> (1)と合わせて$L\\bigl(1, \\chi^{(3)}\\bigr)$の値を求めよ。

::: details ヒント
1. $\\chi_3 \\bmod 3$が素数法$3$の非主指標であることから導手$f = 3$と$p \\mid 12,\\ p \\nmid 3$なる素数を特定して<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (2)を適用し、両辺の$\\operatorname{Re}(s) > 0$における正則性と一致の定理で等式を延長します。
2. $1 + 2^{-s} = 0$を$e^{-s\\log 2} = e^{\\pi i}$と書き換えて指数関数の周期性を適用し、延長された等式に$s = 1$を代入します。
:::

::: details 解答
1. $\\chi_3 \\bmod 3$は$\\chi_3(2) = -1 \\ne 1$より非主指標であり、素数$3$の正の約数は$1$と$3$のみで<!--ref:dirichlet-characters#thm-44-2|第{n}章 §{n}.3 定理 {n}.2-->[第44章 §44.3 定理 44.2](../chapters/ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)から導手$1$の指標は主指標に限られるため、$\\chi_3$は導手$3$の原始指標である。よって$\\chi^{(3)} = \\chi_{0, 12}\\chi_3$の導手は$f = 3$、誘導元の原始指標は$\\chi^* = \\chi_3 \\bmod 3$であり、$\\chi^{(3)}(5) = \\chi_3(5) = -1 \\ne 1 = \\chi_{0, 12}(5)$より$\\chi^{(3)}$も法$12$の非主指標である。

   $p \\mid 12$かつ$p \\nmid 3$を満たす素数は$p = 2$のみで$\\chi_3(2) = -1$である。<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (2)より$\\operatorname{Re}(s) > 1$で

   $$
   \\begin{aligned}
   L\\bigl(s, \\chi^{(3)}\\bigr)
   &= L(s, \\chi_3)\\bigl(1 - \\chi_3(2)2^{-s}\\bigr) \\\\
   &= \\left(1 + \\frac{1}{2^s}\\right)L(s, \\chi_3)
   \\end{aligned}
   $$

   を得る（$\\chi^{(3)}(n)$が奇数で$\\chi_3(n)$、偶数で$0$ゆえ、$\\chi_3$の級数から奇数項だけを残して$\\sum_{n=1}^\\infty \\chi_3(n)n^{-s} - \\sum_{m=1}^\\infty \\chi_3(2m)(2m)^{-s}$としても同じ結果になる）。

   <!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)より、非主指標$\\chi^{(3)}$と$\\chi_3$の$L$関数は連結開領域$\\Omega = \\{\\operatorname{Re}(s) > 0\\}$上で正則であり、$1 + 2^{-s} = 1 + e^{-s\\log 2}$は整関数ゆえ、差$L\\bigl(s, \\chi^{(3)}\\bigr) - (1 + 2^{-s})L(s, \\chi_3)$は$\\Omega$上で正則かつ空でない開部分集合$\\{\\operatorname{Re}(s) > 1\\}$で$0$となる。一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）によりこの等式は$\\operatorname{Re}(s) > 0$全域で成立する。

2. $1 + 2^{-s} = 0$すなわち$e^{-s\\log 2} = -1 = e^{\\pi i}$より、<!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (3)から$-s\\log 2 = (2k + 1)\\pi i\\ (k \\in \\mathbb{Z})$、すなわち$s = -\\frac{(2k + 1)\\pi i}{\\log 2}$を得る。整数添字$k \\in \\mathbb{Z}$を$-k - 1 \\in \\mathbb{Z}$に振り替えると、零点は

   $$
   s = \\frac{(2k + 1)\\pi i}{\\log 2} \\qquad (k \\in \\mathbb{Z})
   $$

   とすべて虚軸$\\operatorname{Re}(s) = 0$上に並ぶ。最後に(1)で延長された等式に$s = 1 \\in \\Omega$を代入し、<!--ex:dirichlet-l-continuation#exr-45-1|問題 {n}.1-->[問題 45.1](#exr-45-1)<!--/ex--> (1)の結果$L(1, \\chi_3) = \\frac{\\pi}{3\\sqrt{3}}$を用いると、

   $$
   \\begin{aligned}
   L\\bigl(1, \\chi^{(3)}\\bigr)
   &= \\left(1 + \\frac{1}{2}\\right)L(1, \\chi_3) \\\\
   &= \\frac{3}{2}L(1, \\chi_3) \\\\
   &= \\frac{3}{2}\\cdot\\frac{\\pi}{3\\sqrt{3}} = \\frac{\\pi}{2\\sqrt{3}}
   \\end{aligned}
   $$

   を得る。$\\blacksquare$
:::

---

<a id="exr-45-3"></a>
### 問題 45.3（計算・証明｜★★☆）
法$q \\in \\mathbb{N}$の主指標$\\chi_{0, q} \\bmod q$に対し、$E_q(s) := \\prod_{p \\mid q}(1 - p^{-s})$（$q = 1$では空積$1$）とおくと、<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (2)により$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上で$L(s, \\chi_{0, q}) = \\zeta(s)E_q(s)$が成り立つ。

1. $q = 1$および$q = 12$について、有限オイラー因子$E_q(s)$を書き下し、$s = 1$における留数$\\operatorname{Res}_{s=1} L(s, \\chi_{0, q}) = E_q(1)$と$\\frac{\\varphi(q)}{q}$が一致することをそれぞれ検算せよ。
2. <!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)により、オイラー・マスケローニ定数$\\gamma_{\\mathrm{E}}$に対して実数$s \\to 1+$のとき$\\zeta(s) = \\frac{1}{s - 1} + \\gamma_{\\mathrm{E}} + O(s - 1)$が成り立つ。整関数$E_q(s)$の$s = 1$の周りでのテイラー展開を用いて、実数$s \\to 1+$における極を除いた正則部の定数項
   $$
   c_0(q) := \\lim_{s \\to 1+}\\left(L(s, \\chi_{0, q}) - \\frac{\\varphi(q)/q}{s - 1}\\right)
   $$
   を一般の$q \\in \\mathbb{N}$に対して求め、とくに$q = 1$と$q = 12$における$c_0(q)$を$\\gamma_{\\mathrm{E}}, \\log 2, \\log 3$を用いて具体的に表せ。

::: details ヒント
1. $12 = 2^2 \\cdot 3$を割り切る素数を列挙して$E_{12}(s)$と$E_{12}(1)$を計算し、$1 \\le n \\le 12$のうち$12$と互いに素な整数の個数$\\varphi(12)$と照合します。
2. $E_q(s) = E_q(1) + E_q'(1)(s - 1) + O_q\\bigl((s - 1)^2\\bigr)$と$\\zeta(s) = \\frac{1}{s - 1} + \\gamma_{\\mathrm{E}} + O(s - 1)$を掛け合わせて$(s - 1)^0$の項を取り出し、積の微分から$E_q'(1)$を計算します。
:::

::: details 解答
1. $q = 1$では$1$を割り切る素数が存在しないため空積により$E_1(s) = 1$、$L(s, \\chi_{0, 1}) = \\zeta(s)$であり、$E_1(1) = 1 = \\frac{\\varphi(1)}{1}$と一致する。

   $q = 12 = 2^2 \\cdot 3$では相異なる素因数が$p = 2, 3$であるから

   $$
   \\begin{aligned}
   E_{12}(s)
   &= \\bigl(1 - 2^{-s}\\bigr)\\bigl(1 - 3^{-s}\\bigr) \\\\
   &= 1 - 2^{-s} - 3^{-s} + 6^{-s}
   \\end{aligned}
   $$

   となり、$E_{12}(1) = \\bigl(1 - \\frac{1}{2}\\bigr)\\bigl(1 - \\frac{1}{3}\\bigr) = \\frac{1}{2}\\cdot\\frac{2}{3} = \\frac{1}{3}$である。一方、$1 \\le n \\le 12$で$\\gcd(n, 12) = 1$を満たす整数は$1, 5, 7, 11$の$\\varphi(12) = 4$個であるから$\\frac{\\varphi(12)}{12} = \\frac{4}{12} = \\frac{1}{3}$となり、<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (2)の留数と一致する。

2. 各$p \\mid q$に対し$1 - p^{-s} = 1 - e^{-s\\log p}$は整関数で$\\frac{d}{ds}(1 - p^{-s}) = (\\log p)p^{-s}$を満たすから、有限積$E_q(s)$も整関数である。$E_q(1) = \\prod_{p \\mid q}(1 - p^{-1}) = \\frac{\\varphi(q)}{q} > 0$であり、積の微分法則より$s = 1$における微分係数は

   $$
   \\begin{aligned}
   E_q'(1)
   &= \\sum_{p \\mid q} \\frac{\\log p}{p} \\prod_{\\substack{\\ell \\in \\mathcal{P},\\, \\ell \\mid q \\\\ \\ell \\ne p}}\\left(1 - \\frac{1}{\\ell}\\right) \\\\
   &= E_q(1)\\sum_{p \\mid q}\\frac{p^{-1}\\log p}{1 - p^{-1}} \\\\
   &= \\frac{\\varphi(q)}{q}\\sum_{p \\mid q}\\frac{\\log p}{p - 1}
   \\end{aligned}
   $$

   となる（積の$\\ell$は$p$以外の$q$を割る素数を走り、$q = 1$では空和$0$）。<!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)により$s = 1$の周りの閉区間$[1, \\frac{3}{2}]$上で$E_q(s) = E_q(1) + E_q'(1)(s - 1) + O_q\\bigl((s - 1)^2\\bigr)$が成り立つ。これと<!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)の$\\zeta(s) = \\frac{1}{s - 1} + \\gamma_{\\mathrm{E}} + O(s - 1)$を実数$s \\in (1, \\frac{3}{2}]$で掛け合わせると、

   $$
   \\begin{aligned}
   L(s, \\chi_{0, q})
   &= \\left(\\frac{1}{s - 1} + \\gamma_{\\mathrm{E}} + O(s - 1)\\right) \\\\
   &\\quad \\times \\Bigl(E_q(1) + E_q'(1)(s - 1) + O_q\\bigl((s - 1)^2\\bigr)\\Bigr) \\\\
   &= \\frac{\\varphi(q)/q}{s - 1} + \\gamma_{\\mathrm{E}} E_q(1) + E_q'(1) + O_q(s - 1)
   \\end{aligned}
   $$

   を得る。よって$s \\to 1+$の極限をとれば

   $$
   \\begin{aligned}
   c_0(q)
   &= \\gamma_{\\mathrm{E}} E_q(1) + E_q'(1) \\\\
   &= \\frac{\\varphi(q)}{q}\\left(\\gamma_{\\mathrm{E}} + \\sum_{p \\mid q}\\frac{\\log p}{p - 1}\\right)
   \\end{aligned}
   $$

   が成り立つ。とくに$q = 1$では空和により$c_0(1) = \\gamma_{\\mathrm{E}}$、$q = 12$では$\\frac{\\varphi(12)}{12} = \\frac{1}{3}$と素因数$p = 2, 3$を代入して

   $$
   \\begin{aligned}
   c_0(12)
   &= \\frac{1}{3}\\left(\\gamma_{\\mathrm{E}} + \\frac{\\log 2}{2 - 1} + \\frac{\\log 3}{3 - 1}\\right) \\\\
   &= \\frac{1}{3}\\gamma_{\\mathrm{E}} + \\frac{1}{3}\\log 2 + \\frac{1}{6}\\log 3
   \\end{aligned}
   $$

   となる。実際、(1)の展開式$E_{12}(s) = 1 - 2^{-s} - 3^{-s} + 6^{-s}$を直接微分しても$E_{12}'(1) = \\frac{\\log 2}{2} + \\frac{\\log 3}{3} - \\frac{\\log 2 + \\log 3}{6} = \\frac{1}{3}\\log 2 + \\frac{1}{6}\\log 3$となって一致する。$\\blacksquare$
:::

---

<a id="exr-45-4"></a>
### 問題 45.4（計算・証明｜★★☆）
法$q = 4$と既約剰余類$a \\in \\{1, 3\\}$および実数$s > 1$に対し、<!--ref:dirichlet-l-continuation#prop-45-2|第{n}章 §{n}.3 命題 {n}.2-->[第45章 §45.3 命題 45.2](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-2)<!--/ref-->で定めた$2$乗以上の高次素数冪の寄与$R_{\\log}(s; 4, a)$と$R_{\\mathrm{dlog}}(s; 4, a)$を具体的に評価し、$1$次の素数和との違いを確かめよ。

1. すべての素数$p \\in \\mathcal{P}$と整数$k \\ge 2$について$p^k \\bmod 4$を分類することで、任意の実数$s > 1$において
   $$
   \\begin{aligned}
   R_{\\log}(s; 4, 1)
   &= \\sum_{p \\equiv 1 \\pmod 4}\\sum_{k=2}^\\infty \\frac{1}{k\\,p^{ks}} \\\\
   &\\quad + \\sum_{p \\equiv 3 \\pmod 4}\\sum_{m=1}^\\infty \\frac{1}{2m\\,p^{2ms}}, \\\\
   R_{\\log}(s; 4, 3)
   &= \\sum_{p \\equiv 3 \\pmod 4}\\sum_{m=1}^\\infty \\frac{1}{(2m + 1)\\,p^{(2m + 1)s}}
   \\end{aligned}
   $$
   が成り立ち、とくに常に$0 < R_{\\log}(s; 4, 3) < R_{\\log}(s; 4, 1)$となることを示せ。
2. 任意の実数$s > 1$に対して
   $$
   \\begin{aligned}
   R_{\\log}(s; 4, 1) + R_{\\log}(s; 4, 3) &< \\frac{1}{4}, \\\\
   R_{\\mathrm{dlog}}(s; 4, 1) + R_{\\mathrm{dlog}}(s; 4, 3) &\\le \\frac{3(\\log 2 + 1)}{4} < \\frac{3}{2}
   \\end{aligned}
   $$
   が成り立つことを示し、一方で奇素数全体の$1$次和$\\sum_{p \\ge 3} p^{-s}$および$\\sum_{p \\ge 3}(\\log p)p^{-s}$は<!--ref:dirichlet-l-continuation#lem-45-2|第{n}章 §{n}.4 補題 {n}.2-->[第45章 §45.4 補題 45.2](../chapters/ch45-dirichlet-l-and-prime-sums.md#lem-45-2)<!--/ref--> (2)から$s \\to 1+$でともに$+\\infty$へ発散することを確かめよ。

::: details ヒント
1. $p = 2$では$k \\ge 2$で$2^k \\equiv 0 \\pmod 4$となることと、$p \\equiv 3 \\equiv -1 \\pmod 4$のべき乗が$k$の偶奇に応じて$1$と$3 \\bmod 4$を往復することを使います。
2. 奇素数$p \\ge 3$にわたる等比級数$\\sum_{k=2}^\\infty p^{-k} = \\frac{1}{p(p - 1)}$へ帰着し、前半は$n \\ge 3$の望遠鏡和$\\frac{1}{n - 1} - \\frac{1}{n}$、後半は$\\frac{1}{n(n - 1)} \\le \\frac{3}{2n^2}$と区間$[2, \\infty)$上で単調減少する$\\frac{\\log t}{t^2}$の積分で上から抑えます。
:::

::: details 解答
1. $p = 2$かつ$k \\ge 2$のときは$4 \\mid 2^k$より$2^k \\equiv 0 \\pmod 4$となり、$a = 1, 3$のいずれの和にも現れない。奇素数$p \\ge 3$では、$p \\equiv 1 \\pmod 4$ならばすべての$k \\ge 2$で$p^k \\equiv 1 \\pmod 4$となり、$p \\equiv 3 \\equiv -1 \\pmod 4$ならば$p^k \\equiv (-1)^k \\pmod 4$より偶数乗$k = 2m\\ (m \\ge 1)$で$p^{2m} \\equiv 1 \\pmod 4$、奇数乗$k = 2m + 1\\ (m \\ge 1)$で$p^{2m+1} \\equiv 3 \\pmod 4$となる。実数$s > 1$では<!--ref:dirichlet-l-continuation#prop-45-2|第{n}章 §{n}.3 命題 {n}.2-->[第45章 §45.3 命題 45.2](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-2)<!--/ref--> (1)における$R_{\\log}(s; 4, a)$の級数は正項級数として収束するため項の並べ替え・分割が正当化され、所望の$2$式を得る。

   さらに$s > 1$のとき、各素数$p \\equiv 3 \\pmod 4$（たとえば$p = 3$）と各$m \\in \\mathbb{N}$に対して$0 < \\frac{1}{(2m + 1)p^{(2m + 1)s}} < \\frac{1}{2m\\,p^{2ms}}$が項別に成り立ち、$R_{\\log}(s; 4, 1)$にはさらに$p = 5,\\ k = 2$などの正の和$\\sum_{p \\equiv 1 \\pmod 4}\\sum_{k=2}^\\infty \\frac{1}{k p^{ks}} > 0$も加わるため、$0 < R_{\\log}(s; 4, 3) < R_{\\log}(s; 4, 1)$が成り立つ。

2. 任意の奇素数$p \\ge 3$と$k \\ge 2$に対し$p^k$は奇数ゆえ$1 \\bmod 4$または$3 \\bmod 4$のちょうど一方に属する。よって$s > 1$のとき$p^{-ks} < p^{-k}$と$\\frac{1}{k} \\le \\frac{1}{2}$および等比級数$\\sum_{k=2}^\\infty p^{-k} = \\frac{p^{-2}}{1 - p^{-1}} = \\frac{1}{p(p - 1)}$を用いて、また奇素数全体の集合が$\\{n \\in \\mathbb{N} : n \\ge 3\\}$の真部分集合（たとえば$n = 4$を含まない）であることから

   $$
   \\begin{aligned}
   R_{\\log}(s; 4, 1) + R_{\\log}(s; 4, 3)
   &= \\sum_{p \\ge 3}\\sum_{k=2}^\\infty \\frac{1}{k\\,p^{ks}} \\\\
   &< \\frac{1}{2}\\sum_{p \\ge 3}\\frac{1}{p(p - 1)} \\\\
   &< \\frac{1}{2}\\sum_{n=3}^\\infty \\left(\\frac{1}{n - 1} - \\frac{1}{n}\\right) \\\\
   &= \\frac{1}{2}\\cdot\\frac{1}{2} = \\frac{1}{4}
   \\end{aligned}
   $$

   を得る。対数微分側も同様に$s > 1$で

   $$
   \\begin{aligned}
   R_{\\mathrm{dlog}}(s; 4, 1) + R_{\\mathrm{dlog}}(s; 4, 3)
   &= \\sum_{p \\ge 3}\\sum_{k=2}^\\infty \\frac{\\log p}{p^{ks}} \\\\
   &< \\sum_{p \\ge 3}\\frac{\\log p}{p(p - 1)}
   \\end{aligned}
   $$

   と抑えられる。$n \\ge 3$では$3(n - 1) - 2n = n - 3 \\ge 0$より$\\frac{1}{n(n - 1)} \\le \\frac{3}{2n^2}$が成り立つ。また$t \\ge 2$では$e = \\sum_{j=0}^\\infty \\frac{1}{j!} < 3 < 4$より$2\\log t \\ge \\log 4 > 1$となるため、$\\frac{d}{dt}\\bigl(\\frac{\\log t}{t^2}\\bigr) = \\frac{1 - 2\\log t}{t^3} < 0$となって$t \\mapsto \\frac{\\log t}{t^2}$は$[2, \\infty)$上で狭義単調減少である。したがって各$n \\ge 3$で$\\frac{\\log n}{n^2} \\le \\int_{n-1}^n \\frac{\\log t}{t^2}\\,dt$が成り立ち、

   $$
   \\begin{aligned}
   R_{\\mathrm{dlog}}(s; 4, 1) + R_{\\mathrm{dlog}}(s; 4, 3)
   &< \\frac{3}{2}\\sum_{n=3}^\\infty \\frac{\\log n}{n^2} \\\\
   &\\le \\frac{3}{2}\\int_2^\\infty \\frac{\\log t}{t^2}\\,dt \\\\
   &= \\frac{3}{2}\\left[-\\frac{\\log t + 1}{t}\\right]_2^\\infty \\\\
   &= \\frac{3(\\log 2 + 1)}{4} < \\frac{3}{2}
   \\end{aligned}
   $$

   を得る（最後に$2 < e$より$\\log 2 < 1$を用いた）。

   一方、法$4$の主指標$\\chi_{0, 4}$に対して$\\chi_{0, 4}(2) = 0$、奇素数$p \\ge 3$で$\\chi_{0, 4}(p) = 1$であるから、<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)と上の分解より$s \\in (1, 2]$で

   $$
   \\begin{aligned}
   \\sum_{p \\ge 3} \\frac{1}{p^s}
   &= \\log L(s, \\chi_{0, 4}) - \\bigl(R_{\\log}(s; 4, 1) + R_{\\log}(s; 4, 3)\\bigr), \\\\
   \\sum_{p \\ge 3} \\frac{\\log p}{p^s}
   &= -\\frac{L'(s, \\chi_{0, 4})}{L(s, \\chi_{0, 4})} - \\bigl(R_{\\mathrm{dlog}}(s; 4, 1) + R_{\\mathrm{dlog}}(s; 4, 3)\\bigr)
   \\end{aligned}
   $$

   が成り立つ。<!--ref:dirichlet-l-continuation#lem-45-2|第{n}章 §{n}.4 補題 {n}.2-->[第45章 §45.4 補題 45.2](../chapters/ch45-dirichlet-l-and-prime-sums.md#lem-45-2)<!--/ref--> (2)より$\\log L(s, \\chi_{0, 4}) = \\log\\frac{1}{s - 1} + O(1) \\to +\\infty$および$-\\frac{L'(s, \\chi_{0, 4})}{L(s, \\chi_{0, 4})} = \\frac{1}{s - 1} + O(1) \\to +\\infty$（$s \\to 1+$）である一方、引かれる高次素数冪の和は常に$\\frac{1}{4}$未満および$\\frac{3}{2}$未満にとどまるため、両$1$次素数和はいずれも$s \\to 1+$で$+\\infty$へ発散する。$\\blacksquare$
:::
`,i={};export{i as figures,$ as rawExerciseMarkdown,n as rawMarkdown};
