const $=`# 第<!--chnum:inert-prime-divisibility-->67<!--/chnum-->章 非分解素数のCM正規形と不活性可除性——付値下界と座標衝突の損失

<!--ref:cm-theta-behrend#prop-66-2|第{n}章 命題 {n}.2-->[第66章 命題 66.2](./ch66-cm-theta-and-inert-divisibility.md#prop-66-2)<!--/ref-->は、各素数$p$の標準データと基準尺度$c_0$のもとですべての素数$p$に対して原点微分の$p$進付値が$v_p \\ge 0$（$p$整）になることまで保証した。しかし、局所評価を一般化して<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の定理Aへ渡し、分母を制御しながら素数冪和を短い独立列$y$の上界側へ引き出す（その同じ列$y$の下界側に<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->の積公式を当てる）には、$v_p \\ge 0$だけでは足りず、微分の階数に比例して伸びる**正の$p$進付値下界**が必要になる。

そこで本章では、虚$2$次体$K = \\mathbb{Q}(\\sqrt{-d})$で分解しない素数$p$に的を絞り、正規化CMテータ級数$F(z)$の**CM正規形**（<!--ref:inert-prime-divisibility#sec-67-1|§{n}.1-->[§67.1](#sec-67-1)<!--/ref-->）から不活性素数で正の付値下界が得られる条件を調べる（<!--ref:inert-prime-divisibility#sec-67-2|§{n}.2-->[§67.2](#sec-67-2)<!--/ref-->）。

たとえば$K = \\mathbb{Q}(\\sqrt{-9239})$の不活性素数$p = 19$では、干渉を避けた$1$座標の$19$回偏微分に対し$v_{19} \\ge 1 - \\frac{19}{19^2 - 1} = \\frac{341}{360} > 0$という下界が得られる。ただし$\\mathbb{C}_{19}$では付値の値群が離散的でないため、$v_{19} \\ge \\frac{341}{360}$だけでは$v_{19} \\ge 1$は保証されない（もし値が有理整数であれば付値は整数か$+\\infty$に限られるため$19$で割り切れるが、一般の$\\mathbb{C}_{19}$の元は分数付値をとり得る）。

さらに複数座標で微分すると「相手方向$-p^e\\tau$」との交差項から下界が削られ、同じ重み配置を各不活性素数$p$（それぞれの標準データ）に当てたとき、法$3$での$19 \\equiv 1 \\pmod 3$と$23 \\equiv -1 \\pmod 3$の差から後述の式\`(67.4)\`の**主和**が$p = 19$では正に残り（損失項込みでも固定した$N$に対し$g$を十分大きくとれば主和は線形、損失は対数ゆえ正の下界になる）、$p = 23$では$0$へ潰れる現象が起きる（<!--ref:inert-prime-divisibility#sec-67-3|§{n}.3-->[§67.3](#sec-67-3)<!--/ref-->）。この交差項の損失をどう避けるかが<!--ch:behrend-iwasawa-tower-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->の課題となる。

<a id="sec-67-1"></a>
## §67.1 非分解素数におけるCMテータ級数の正規形

::: prereq
### オイラーの規準と補助法 $18480 \\mid q_0$ の分解条件 | <!--ref:quadratic-twists-auxiliary#lem-40-1|第{n}章 補題 {n}.1-->[第40章 補題 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref-->・<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->
奇素数法における$a^{(p-1)/2}$の剰余判定と、$18480 \\mid q_0$に対する虚$2$次体での分解・不活性条件。

### 円分CM体 $E$・CM型 $\\Phi$ と整テータ関数 $\\Theta_f$ | <!--ref:cm-theta-behrend#def-66-1|第{n}章 §{n}.1 定義 {n}.1-->[第66章 §66.1 定義 66.1](./ch66-cm-theta-and-inert-divisibility.md#def-66-1)<!--/ref-->
$q_1$の定義、非分解素数に対する$p \\nmid q_1$、および$\\Phi$の複素共役対代表。

### 原点微分のスケーリング則と正規化CMテータ級数の整性 | <!--ref:cm-theta-behrend#thm-66-1|第{n}章 §{n}.3 定理 {n}.1-->[第66章 §66.3 定理 66.1](./ch66-cm-theta-and-inert-divisibility.md#thm-66-1)<!--/ref-->・<!--ref:cm-theta-behrend#prop-66-2|§{n}.4 命題 {n}.2-->[§66.4 命題 66.2](./ch66-cm-theta-and-inert-divisibility.md#prop-66-2)<!--/ref-->
$\\mathbb{C}_p$上の原点微分公式\`(66.1)\`とスケーリング則、および\`standardData\`に対する原点微分の$p$進評価。
:::

### 非分解素数におけるCM正規形

前章の<!--ref:cm-theta-behrend#prop-66-2|第{n}章 命題 {n}.2-->[第66章 命題 66.2](./ch66-cm-theta-and-inert-divisibility.md#prop-66-2)<!--/ref--> (2)の上界は、$\\delta = 1,\\ p \\ne d,\\ \\lvert\\iota_p(c)\\rvert_p = 1$のとき値が$1$となり、この式だけでは付値$v_p \\ge 0$しか保証されない（微分の階数$l$を大きくしても付値が$0$にとどまる余地が残る）。一般化した局所利得を<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の定理Aへ渡して分母と素数冪和を扱い、短い独立列$y$を作って<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->の積公式による同じ列$y$の下界と突き合わせるには、微分の階数に比例して伸びる**正の$p$進付値下界**が必要になる。

その構造を与えるのが、$K = \\mathbb{Q}(\\sqrt{-d})$で分解しない素数$p$（$\\chi_{-d}(p) \\ne +1$）における形式べき級数$F(z) = F_{f, cJ}(z)$の**CM正規形**（normal form）である。**ルーク・サーナウ**（Luke Sernau）らによる形式証明[\`[Ser26]\`](../references/bibliography.md#bib-ser26)は正規形条件\`HasNormalForm\`を定式化し、定理\`exists_hasNormalForm_jetSeries\`によって次の存在を証明している（これを受けて以下の補題 67.1 と定理 67.1 は本書で証明する）。

<a id="prop-67-1"></a>
> **命題 67.1（非分解素数におけるCM正規形）**
> <!--ref:cm-theta-behrend#def-66-1|第{n}章 定義 {n}.1-->[第66章 定義 66.1](./ch66-cm-theta-and-inert-divisibility.md#def-66-1)<!--/ref--> の補助組$P = (q_0, d)$、$s \\in \\mathbb{N}$、$q_1 = 3\\ell_0 2^s q_0$、$\\Phi = (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$、標準エルミート空間$V$をとる。素数$p \\in \\mathcal{P}$は$K = \\mathbb{Q}(\\sqrt{-d})$で**分解しない**（すなわち$\\chi_{-d}(p) \\ne +1$；よって<!--ref:cm-theta-behrend#sec-66-1|第{n}章 §{n}.1-->[第66章 §66.1](./ch66-cm-theta-and-inert-divisibility.md#sec-66-1)<!--/ref-->より$p \\nmid q_1$）とし、$\\delta = 1$、$f \\in \\mathrm{standardData}(V, 1)$、$c \\in \\mathbb{C}$は$\\iota_p(c) \\in \\mathcal{O}_{\\mathbb{C}_p}$を満たすとする。
>
> 各$e \\in \\mathbb{Z}_{\\ge 0}$に対し、$\\Phi \\times \\{1, \\dots, n\\}$上の座標組を相手$-p^e \\tau \\in \\Phi$と結ぶ$p^e + 1$次同次多項式を
>
> $$
> \\Gamma_e(z) := \\sum_{\\tau \\in \\Phi}\\sum_{i=1}^n z_{\\tau, i}^{p^e}\\, z_{-p^e \\tau, i}
> $$
>
> と定める。このとき、形式べき級数$F(z) := F_{f, cJ}(z) \\in \\mathbb{C}_p[[z]]$に対し、$p$整係数べき級数$W \\in \\mathcal{O}_{\\mathbb{C}_p}[[z]]$、$p$整定数族$\\lambda_{e, j} \\in \\mathcal{O}_{\\mathbb{C}_p}$、および$\\varpi \\in \\mathbb{C}_p^\\times$が存在して、$\\mathbb{C}_p[[z]]$内の形式べき級数等式
>
> $$
> F(\\varpi z) = W(z)\\,\\exp\\!\\left(\\frac{\\varpi^{p + 1}}{p}\\sum_{e \\in \\mathcal{E}_p}\\sum_{j = 0}^{\\infty} \\lambda_{e, j}\\,\\Gamma_e(z)^{p^j}\\right)
> $$
>
> が成り立つ。ただし指数集合$\\mathcal{E}_p$と$\\varpi$の$p$進付値は次で与えられる：
>
> 1. **$p$が不活性（$\\chi_{-d}(p) = -1$、素元$p$は$v_p(p) = 1$）のとき**：$\\mathcal{E}_p = 2\\mathbb{Z}_{\\ge 0} + 1$（正の奇数全体）であり、$v_p(\\varpi) = \\frac{1}{p^2 - 1}$。
> 2. **$p = d$（分岐、素元$\\sqrt{-d}$は$v_d(\\sqrt{-d}) = \\frac{1}{2}$）のとき**：$\\mathcal{E}_d = \\mathbb{Z}_{\\ge 0}$（$e = 0$を含む非負整数全体）であり、$v_d(\\varpi) = \\frac{1}{2(d - 1)}$。

右辺の指数内の和は形式べき級数として完全に厳密である。実際、$\\Gamma_e(z)^{p^j}$は次数$(p^e + 1)p^j \\ge 2$の同次多項式ゆえ、任意の固定次数の成分には有限個の$(e, j)$しか寄与せず、$\\exp(X) = \\sum_{k=0}^\\infty \\frac{X^k}{k!}$も定数項を持たない級数$X$に対しては各次数ごとに有限和に切れる。

また、なぜ不活性素数$p$と正の奇数$e$で$\\Gamma_e(z)$に相手$-p^e \\tau \\in \\Phi$が現れるのかを、<!--ref:cm-theta-behrend#sec-66-1|第{n}章 §{n}.1-->[第66章 §66.1](./ch66-cm-theta-and-inert-divisibility.md#sec-66-1)<!--/ref-->の$E = K_{q_1} \\oplus K_{q_1}\\sqrt{-d}$の基底表示で確認しよう。$\\sigma_\\tau \\in \\Phi$に単純に複素共役をとっただけでは$\\overline{\\sigma_\\tau} = \\widetilde{\\sigma}_{-\\tau}$となり、$\\sqrt{-d} \\mapsto -i\\sqrt{d}$と$K$上の埋め込み$\\iota_K$を逆転させるため$\\Phi$の外に出てしまう。

一方、不活性素数$p$は奇素数（$2 \\mid q_0$は$K$で分解）かつ$\\left(\\frac{-d}{p}\\right) = -1$であるから、オイラーの規準（<!--ref:quadratic-twists-auxiliary#lem-40-1|第{n}章 補題 {n}.1-->[第40章 補題 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref--> (1)）により$p$上の剰余体で$(\\sqrt{-d})^p = (-d)^{(p - 1)/2}\\sqrt{-d} \\equiv -\\sqrt{-d}$となり、正の奇数$e$回繰り返した$p^e$乗でも同様に$\\sqrt{-d}$の像は$-\\sqrt{-d}$へ移る一方、円分根の像は$p^e$乗される。この作用に対応する$E$の体自己同型を代数的に書くと、$p \\nmid q_1$より円分体$K_{q_1}$上には$e(1/q_1) \\mapsto e(p^e/q_1)$で定まる$\\mathrm{Fr}_{p^e}^0 \\in \\operatorname{Aut}(K_{q_1})$が存在するため（円分多項式$\\Phi_{q_1}$の根を根へ移す）、$E = K_{q_1} \\oplus K_{q_1}\\sqrt{-d}$（$X^2 + d$は$K_{q_1}$上既約）上で

$$
\\psi_{p, e}\\bigl(x + y\\sqrt{-d}\\bigr) := \\mathrm{Fr}_{p^e}^0(x) - \\mathrm{Fr}_{p^e}^0(y)\\,\\sqrt{-d}
$$

と定められる。

これに複素共役を合成すると、$\\overline{\\sigma_\\tau \\circ \\psi_{p, e}}$は$K$上で再び$\\iota_K$に一致し、$e(1/q_1)$を$e(-p^e\\tau / q_1)$へ写すため$\\Phi$内の元$\\sigma_{-p^e \\tau}$が得られる（なお<!--ref:cm-fields-inert-primes#thm-55-2|第{n}章 定理 {n}.2-->[第55章 定理 55.2](./ch55-cm-fields-and-inert-primes.md#thm-55-2)<!--/ref-->は相対剰余体ノルム$\\mathrm{N}\\mathfrak{p}$乗の場合の定理なので直接の根拠にはしない）。また一般の\`HasNormalForm\`自体は抽象的な相手写像に対して定義されており、分岐素数$p = d$での$\\mathcal{E}_d = \\mathbb{Z}_{\\ge 0}$における$-d^e\\tau$は[\`[Ser26]\`](../references/bibliography.md#bib-ser26)が正規形の存在定理で具体化した相手写像（\`partner\`）であって、上の不活性素数・奇数$e$の説明を流用しない。

さらに、各$e$で写像$\\tau \\mapsto -p^e \\tau \\pmod{q_1}$は$\\gcd(p, q_1) = 1$より$\\Phi$上の全単射だが、$2$回施すと$\\tau \\mapsto p^{2e}\\tau \\pmod{q_1}$となるため**対合とは限らない**（たとえば$q_0 = 18480,\\ p = 19,\\ e = 1$では$19^2 = 361 \\not\\equiv 1 \\pmod{q_1}$である）。

また<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (2)より$18480 \\mid q_0$の素因数$2, 3, 5, 7, 11$はすべて$K$で分解するため、$p = 2$は決して不活性でなく、非分解素数はすべて$p \\ge 13$である。したがって不活性素数の指数前置因子$\\frac{\\varpi^{p+1}}{p}$の付値は

$$
\\begin{aligned}
\\frac{p + 1}{p^2 - 1} - 1
&= \\frac{1}{p - 1} - 1 \\\\
&= -\\frac{p - 2}{p - 1} \\le -\\frac{11}{12} < 0
\\end{aligned}
$$

と必ず負になり、$\\Gamma_e$が残る方向ではこの$p^{-1}$因子が付値下界を削る要因になる。

---

<a id="sec-67-2"></a>
## §67.2 ルジャンドル階乗付値公式と不活性素数での付値下界

::: prereq
### 算術の基本定理と $p$ 進付値 | <!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->
素因数分解の一意性と$p$進付値$\\nu_p$の加法性。

### 形式べき級数のスケーリングと整性 | <!--ref:cm-theta-behrend#thm-66-1|第{n}章 定理 {n}.1-->[第66章 定理 66.1](./ch66-cm-theta-and-inert-divisibility.md#thm-66-1)<!--/ref-->
係数$p$整なべき級数$W(z) \\in \\mathcal{O}_{\\mathbb{C}_p}[[z]]$の原点微分における$\\nu!$倍と定数倍スケーリング則。

### 非分解素数でのCM正規形 | <!--ref:inert-prime-divisibility#prop-67-1|命題 {n}.1-->[命題 67.1](#prop-67-1)<!--/ref-->
命題 67.1 の正規形$F(\\varpi z) = W(z)\\exp\\bigl(\\frac{\\varpi^{p+1}}{p}\\sum_{e \\in \\mathcal{E}_p}\\sum_{j=0}^\\infty \\lambda_{e, j}\\Gamma_e(z)^{p^j}\\bigr)$（不活性素数では$\\mathcal{E}_p = 2\\mathbb{Z}_{\\ge 0} + 1$、$v_p(\\varpi) = \\frac{1}{p^2 - 1}$）と、$\\Gamma_e(z) = \\sum_{\\tau \\in \\Phi}\\sum_{i=1}^n z_{\\tau, i}^{p^e} z_{-p^e\\tau, i}$による座標$(\\tau, i)$と相手方向$(-p^e\\tau, i)$の結合。
:::

命題 67.1 で変数を制限してすべての$\\Gamma_e$を零にできれば、$F(\\varpi z)$は$W(z) \\in \\mathcal{O}_{\\mathbb{C}_p}[[z]]$へ帰着し、<!--ref:cm-theta-behrend#thm-66-1|第{n}章 定理 {n}.1-->[第66章 定理 66.1](./ch66-cm-theta-and-inert-divisibility.md#thm-66-1)<!--/ref--> から高い付値下界が得られる。実際、不活性素数$p = 19$では、$\\frac{g}{19^2 - 1} = \\frac{g}{360}$を差し引く競合のもとで、$\\nu_{19}(g!) - \\frac{g}{360}$は$g = 18$で$0 - \\frac{18}{360} = -\\frac{1}{20} < 0$にとどまるが、最初の$19$の倍数$g = 19$に達した瞬間に$1 - \\frac{19}{360} = \\frac{341}{360} > 0$と正へ跳ね、$g = 19^2 = 361$では$20 - \\frac{361}{360} = \\frac{6839}{360}$まで伸びる。

このような階乗と線形損失のせめぎ合いを一般の$g$で扱うため、**アドリアン＝マリ・ルジャンドル**（Adrien-Marie Legendre）[\`[Leg1798]\`](../references/bibliography.md#bib-legendre)の階乗付値公式をまず証明しよう。非負整数$g \\in \\mathbb{Z}_{\\ge 0}$の$p$進展開を$g = \\sum_{r=0}^M a_r p^r$（$a_r \\in \\{0, 1, \\dots, p - 1\\}$、さらに$r > M$では$a_r := 0$と定める）とおき、$g$の**$p$進各桁の和**を$s_p(g) := \\sum_{r=0}^M a_r \\in \\mathbb{Z}_{\\ge 0}$と定める（$s_p(0) := 0$）。

<a id="lem-67-1"></a>
> **補題 67.1（ルジャンドルの階乗付値公式と対数的桁和評価）**
> 素数$p \\in \\mathcal{P}$と整数$g \\in \\mathbb{Z}_{\\ge 0}$に対し、次が成り立つ。
>
> 1. **ルジャンドルの公式と$p$進桁和表示**
>
>    $$
>    \\nu_p(g!) = \\sum_{k=1}^{\\infty} \\left\\lfloor\\frac{g}{p^k}\\right\\rfloor = \\frac{g - s_p(g)}{p - 1}.
>    $$
>
> 2. **桁和の上界と奇数べき和の分解（$g \\ge 1$）**
>    $g \\ge 1$のとき$\\frac{s_p(g)}{p - 1} \\le 1 + \\lfloor\\log_p g\\rfloor \\le 1 + \\log_p g$であり、
>
>    $$
>    \\begin{aligned}
>    \\nu_p(g!) - \\frac{g}{p^2 - 1}
>    &= \\frac{p\\,g}{p^2 - 1} - \\frac{s_p(g)}{p - 1} \\\\
>    &= \\sum_{\\substack{e \\ge 1 \\\\ e\\text{ 奇数}}} \\frac{g}{p^e} - \\frac{s_p(g)}{p - 1} \\\\
>    &\\ge \\frac{p\\,g}{p^2 - 1} - (1 + \\log_p g)
>    \\end{aligned}
>    $$
>
>    が成り立つ。

**証明.** **(1)** $g = 0, 1$では両辺ともに$0$である。$g \\ge 2$のとき、$1 \\le m \\le g$で$p^k \\mid m$となる個数は$\\lfloor g/p^k\\rfloor$個であり、$k > \\log_p g$では$0$となるから、

$$
\\begin{aligned}
\\nu_p(g!)
&= \\sum_{m=1}^g \\nu_p(m) \\\\
&= \\sum_{m=1}^g \\sum_{\\substack{k \\ge 1 \\\\ p^k \\mid m}} 1 \\\\
&= \\sum_{k=1}^{\\infty} \\left\\lfloor\\frac{g}{p^k}\\right\\rfloor
\\end{aligned}
$$

を得る。$g = \\sum_{r=0}^M a_r p^r$（$0 \\le a_r \\le p - 1$、$r > M$で$a_r := 0$）を用いれば、任意の$k \\ge 1$で$0 \\le \\sum_{r=0}^{k-1} a_r p^r \\le \\sum_{r=0}^{k-1}(p - 1)p^r = p^k - 1 < p^k$ゆえ$\\lfloor g/p^k\\rfloor = \\sum_{r=k}^M a_r p^{r - k}$（$k > M$では空和$0$）である。和の順序を入れ替え$\\sum_{k=1}^r p^{r - k} = \\frac{p^r - 1}{p - 1}$を用いれば、

$$
\\begin{aligned}
\\nu_p(g!)
&= \\sum_{r=1}^M a_r \\sum_{k=1}^r p^{r - k} \\\\
&= \\sum_{r=0}^M a_r \\frac{p^r - 1}{p - 1} = \\frac{g - s_p(g)}{p - 1}
\\end{aligned}
$$

が従う。

**(2)** $g \\ge 1$のとき最上位桁$M \\ge 0$について$p^M \\le g < p^{M+1}$ゆえ$M = \\lfloor\\log_p g\\rfloor \\le \\log_p g$である。$0 \\le a_r \\le p - 1$より桁数は$M + 1$個だから$s_p(g) \\le (M + 1)(p - 1)$となり、$\\frac{s_p(g)}{p - 1} \\le 1 + M = 1 + \\lfloor\\log_p g\\rfloor \\le 1 + \\log_p g$を得る。さらに$\\frac{1}{p - 1} - \\frac{1}{p^2 - 1} = \\frac{p}{p^2 - 1}$と等比級数

$$
\\begin{aligned}
\\sum_{\\substack{e \\ge 1 \\\\ e\\text{ 奇数}}} \\frac{1}{p^e}
&= \\sum_{m=0}^{\\infty} \\frac{1}{p^{2m + 1}} \\\\
&= \\frac{1/p}{1 - 1/p^2} = \\frac{p}{p^2 - 1}
\\end{aligned}
$$

から、両辺に$g$を掛けて$\\frac{s_p(g)}{p - 1}$を引けば主張の等式と不等式が従う。$\\blacksquare$

いま補題 67.1 と命題 67.1 を結びつけ、**相手座標を含まない非干渉座標集合**へ制限したときの付値下界を証明しよう。

<a id="thm-67-1"></a>
> **定理 67.1（不活性素数・非干渉座標集合における原点微分の付値下界）**
> 素数$p \\in \\mathcal{P}$が$K = \\mathbb{Q}(\\sqrt{-d})$で不活性（$\\chi_{-d}(p) = -1$、$v_p(p) = 1$）であるとし、命題 67.1 の仮定を満たす正規形べき級数$F(z) = F_{f, cJ}(z) \\in \\mathbb{C}_p[[z]]$と$W \\in \\mathcal{O}_{\\mathbb{C}_p}[[z]]$を考える。座標の部分集合$S \\subseteq \\Phi \\times \\{1, \\dots, n\\}$が次の非干渉条件を満たすと仮定する：
>
> $$
> \\forall (\\tau, i) \\in S,\\ \\forall e \\in 2\\mathbb{Z}_{\\ge 0} + 1,\\qquad (-p^e \\tau, i) \\notin S.
> $$
>
> ここで$z_S$を$S$外の変数$z_{\\tau, i}$（$(\\tau, i) \\notin S$）に$0$を代入した制限変数とする。このとき次が成り立つ。
>
> 1. **指数$0$による$\\exp(0) = 1$への帰着**：すべての正の奇数$e \\in 2\\mathbb{Z}_{\\ge 0} + 1$で$\\Gamma_e(z_S) = 0$であり、$F(\\varpi z_S) = W(z_S) \\in \\mathcal{O}_{\\mathbb{C}_p}[[z_S]]$が成り立つ。
> 2. **一般多重添字に対する付値下界**：台が$S$に含まれる任意の多重添字$\\nu \\in \\mathbb{Z}_{\\ge 0}^S$（$(\\tau, i) \\notin S$で$\\nu_{\\tau, i} = 0$とみなす）に対し、
>
>    $$
>    \\begin{aligned}
>    v_p\\bigl((\\partial^\\nu F)(0)\\bigr)
>    &\\ge \\sum_{(\\tau, i) \\in S} \\nu_p(\\nu_{\\tau, i}!) - \\frac{\\lvert\\nu\\rvert}{p^2 - 1} \\\\
>    &= \\frac{p\\,\\lvert\\nu\\rvert}{p^2 - 1} - \\sum_{(\\tau, i) \\in S} \\frac{s_p(\\nu_{\\tau, i})}{p - 1}
>    \\end{aligned} \\tag{67.1}
>    $$
>
>    が成り立つ。
> 3. **$1$座標に沿う高階微分と正の主項・桁和損失**：とくに座標$(\\tau_0, i_0)$がすべての正の奇数$e \\in 2\\mathbb{Z}_{\\ge 0} + 1$に対して$-p^e \\tau_0 \\not\\equiv \\tau_0 \\pmod{q_1}$を満たすとき、$S = \\{(\\tau_0, i_0)\\}$をとれば任意の階数$g \\in \\mathbb{N}$に対して
>
>    $$
>    \\begin{aligned}
>    v_p\\bigl((\\partial_{z_{\\tau_0, i_0}}^g F)(0)\\bigr)
>    &\\ge \\nu_p(g!) - \\frac{g}{p^2 - 1} \\\\
>    &= \\frac{p\\,g}{p^2 - 1} - \\frac{s_p(g)}{p - 1} \\\\
>    &= \\sum_{\\substack{e \\ge 1 \\\\ e\\text{ 奇数}}} \\frac{g}{p^e} - \\frac{s_p(g)}{p - 1} \\\\
>    &\\ge \\frac{p\\,g}{p^2 - 1} - (1 + \\log_p g)
>    \\end{aligned} \\tag{67.2}
>    $$
>
>    が成り立つ。

**証明.** **(1)** 任意の正の奇数$e$に対し、$\\Gamma_e(z_S)$の各項$z_{\\tau, i}^{p^e} z_{-p^e \\tau, i}$は$(\\tau, i) \\notin S$なら$z_{\\tau, i} = 0$、$(\\tau, i) \\in S$なら非干渉条件より$(-p^e \\tau, i) \\notin S$ゆえ$z_{-p^e \\tau, i} = 0$となって消える。よって$\\Gamma_e(z_S) = 0$となり、$\\mathcal{E}_p = 2\\mathbb{Z}_{\\ge 0} + 1$より命題 67.1 の$\\exp$の引数は$0$、すなわち$F(\\varpi z_S) = W(z_S) \\in \\mathcal{O}_{\\mathbb{C}_p}[[z_S]]$を得る。

**(2)** (1)より$F_S(z_S) := F(z_S)$と$W_S(z_S) := W(z_S) = \\sum_{\\mu} w_\\mu z_S^\\mu \\in \\mathcal{O}_{\\mathbb{C}_p}[[z_S]]$は$F_S(z_S) = W_S(\\varpi^{-1} z_S)$を満たす。単項式$Q(z_S) = z_S^\\nu$に<!--ref:cm-theta-behrend#thm-66-1|第{n}章 定理 {n}.1-->[第66章 定理 66.1](./ch66-cm-theta-and-inert-divisibility.md#thm-66-1)<!--/ref--> (1)の式\`(66.1)\`とスケーリング則を適用すると、

$$
(\\partial^\\nu F)(0) = \\bigl(\\partial^\\nu F_S\\bigr)(0) = \\varpi^{-\\lvert\\nu\\rvert}\\,\\nu!\\,w_\\nu
$$

となる。命題 67.1 (1)の$v_p(\\varpi) = \\frac{1}{p^2 - 1}$と$v_p(w_\\nu) \\ge 0$、$v_p(\\nu!) = \\sum_{(\\tau, i) \\in S} \\nu_p(\\nu_{\\tau, i}!)$を合わせれば、

$$
\\begin{aligned}
v_p\\bigl((\\partial^\\nu F)(0)\\bigr)
&= v_p(\\varpi^{-\\lvert\\nu\\rvert}) + v_p(\\nu!) + v_p(w_\\nu) \\\\
&\\ge \\sum_{(\\tau, i) \\in S} \\nu_p(\\nu_{\\tau, i}!) - \\frac{\\lvert\\nu\\rvert}{p^2 - 1}
\\end{aligned}
$$

を得る。各$\\nu_{\\tau, i}$に補題 67.1 (1)を代入すれば式\`(67.1)\`が従う。

**(3)** $S = \\{(\\tau_0, i_0)\\}$が非干渉条件を満たすため、(2)と補題 67.1 (2)から式\`(67.2)\`が従う。$\\blacksquare$

式\`(67.2)\`において、$g = p$のときは$s_p(p) = 1$ゆえ、桁和を保った正確な式からは$\\frac{p^2}{p^2 - 1} - \\frac{1}{p - 1} = 1 - \\frac{p}{p^2 - 1} > 0$とただちに正の下界が得られる。一方、桁和を最大値で粗く抑えた最後の対数型下界$\\frac{pg}{p^2 - 1} - (1 + \\log_p g)$は、$g = p$では$\\frac{p^2}{p^2 - 1} - 2 = -\\frac{p^2 - 2}{p^2 - 1} < 0$と負の値になり、正の下界に転じるのは$g$をさらに大きくとって線形主項$\\frac{p}{p^2 - 1}g$が対数損失$1 + \\log_p g$を上回ってからである。

---

<a id="sec-67-3"></a>
## §67.3 相手のある微分と損失

::: prereq
### ハッセ微分とステパノフ法の補助多項式 | <!--ref:hasse-derivatives#def-39-1|第{n}章 定義 {n}.1-->[第39章 定義 39.1](./ch39-character-sums-and-hasse-derivatives.md#def-39-1)<!--/ref-->・<!--ref:stepanov#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](./ch41-stepanov-method-proof.md#thm-41-1)<!--/ref-->
標数$p$で階乗を回避するハッセ微分作用素$D^{(k)}$と、高い重複度をもつ補助多項式による評価の枠組み。

### 平方剰余の相互法則と最小補助組 $q_0 = 18480$ の分解条件 | <!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](./ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->・<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->
ルジャンドル記号の相互法則と、$q_0 = 18480,\\ d = 9239$の分解条件。

### 円分CM体 $E$ と多変数原点微分公式 | <!--ref:cm-theta-behrend#def-66-1|第{n}章 §{n}.1 定義 {n}.1-->[第66章 §66.1 定義 66.1](./ch66-cm-theta-and-inert-divisibility.md#def-66-1)<!--/ref-->・<!--ref:cm-theta-behrend#thm-66-1|§{n}.3 定理 {n}.1-->[§66.3 定理 66.1](./ch66-cm-theta-and-inert-divisibility.md#thm-66-1)<!--/ref-->
標準エルミート空間とCM型$\\Phi = (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$、および形式べき級数の原点微分公式\`(66.1)\`。

### CM正規形と非干渉座標集合での付値下界 | <!--ref:inert-prime-divisibility#prop-67-1|§{n}.1 命題 {n}.1-->[§67.1 命題 67.1](#prop-67-1)<!--/ref-->・<!--ref:inert-prime-divisibility#thm-67-1|§{n}.2 定理 {n}.1-->[§67.2 定理 67.1](#thm-67-1)<!--/ref-->
非分解素数における正規形$W\\exp(\\cdots)$と、ルジャンドル公式から導かれる非干渉集合上の付値下界。
:::

### 具体例の手計算：$d = 9239,\\ p = 19$ と $2$ 変数形式模型

まず<!--ref:inert-prime-divisibility#thm-67-1|§{n}.2 定理 {n}.1-->[§67.2 定理 67.1](#thm-67-1)<!--/ref-->を具体例で確かめよう。$q_0 = 18480,\\ d = 9239$では$-9239 \\equiv 14 \\pmod{19}$であり、<!--ref:prime-splitting-quadratic#sec-54-4|第{n}章 §{n}.4-->[第54章 §54.4](./ch54-prime-splitting-and-quadratic-laws.md#sec-54-4)<!--/ref-->の通り$\\left(\\frac{-5}{19}\\right) = -1$、すなわち$p = 19$は$K = \\mathbb{Q}(\\sqrt{-9239})$で不活性である。最小例$s = 1,\\ \\ell_0 = 81,\\ q_1 = 8{,}981{,}280$では$3 \\mid q_1$かつ$19 \\equiv 1 \\pmod 3$であるため、$\\tau \\in \\Phi = (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$が$\\tau \\equiv 1 \\pmod 3$を満たせば、任意の正の奇数$e$について

$$
-19^e \\tau \\equiv -1^e \\cdot 1 \\equiv 2 \\not\\equiv 1 \\pmod 3
$$

となる。よって$S := \\{(\\tau, i) \\in \\Phi \\times \\{1, \\dots, n\\} : \\tau \\equiv 1 \\pmod 3\\}$は定理 67.1 の非干渉条件を満たし、$1$座標$(\\tau_0, 1) \\in S$の$g = 19$階偏微分では$s_{19}(19) = 1$から

$$
v_{19}\\bigl((\\partial_{z_{\\tau_0, 1}}^{19} F)(0)\\bigr)
\\ge 1 - \\frac{19}{19^2 - 1} = \\frac{341}{360} > 0
$$

という正の下界が得られる。ここで対象は$\\mathbb{C}_{19}$の元であり、$\\mathbb{C}_{19}$上では付値の値群が離散的でないため、$v_{19} \\ge \\frac{341}{360}$だけでは$v_{19} \\ge 1$は保証されない（もし値が有理整数であれば付値は整数か$+\\infty$に限られるため$19$で割り切れることになるが、一般の$\\mathbb{C}_{19}$の元では$\\frac{341}{360}$と$1$の間の有理数付値もとり得る）。また個々の微分値に積公式を直に適用するのではなく、この局所利得を複数素数・高階微分およびリフト鎖へ一般化したうえで<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の定理Aへ渡し、分母と素数冪和を扱って短い独立列$y$を作る側で効かせる（<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->の積公式はその同じ列$y$の下界側に用いる）。

では、相手座標も同時に微分すると何が起こるのだろうか。実際のCMテータ級数から得られる式ではないが、正規形の結合構造$z^p w$を片方向だけ抜き出した**純粋な$2$変数形式べき級数の例**で仕組みを手計算しよう。$p$を奇素数、$v_p(\\varpi) = \\frac{1}{p^2 - 1}$、$a \\in \\mathbb{N}$とし、$F(z, w) \\in \\mathbb{C}_p[[z, w]]$を

$$
F(\\varpi z, \\varpi w) := (1 + z^a)\\exp\\!\\left(\\frac{\\varpi^{p+1}}{p}\\,z^p w\\right)
$$

で定める。右辺を展開すると、

$$
\\begin{aligned}
F(\\varpi z, \\varpi w)
&= \\sum_{m=0}^{\\infty} \\frac{\\varpi^{(p+1)m}}{p^m\\, m!}\\,z^{pm} w^m \\\\
&\\quad + \\sum_{m=0}^{\\infty} \\frac{\\varpi^{(p+1)m}}{p^m\\, m!}\\,z^{a + pm} w^m
\\end{aligned}
$$

となる。$\\varpi z \\mapsto z,\\ \\varpi w \\mapsto w$と戻せば$z^b w^m$の係数に$\\varpi^{-(b + m)}$が掛かるから、固定した$k \\in \\mathbb{Z}_{\\ge 0}$に対し$w^k$を含む項は$z^{pk} w^k$と$z^{a + pk} w^k$の$2$個だけである（$a \\ge 1$より$a + pk \\ne pk$）。式\`(66.1)\`を$b = a + pk$に適用すると、

$$
\\begin{aligned}
(\\partial_z^{a + pk}\\partial_w^k F)(0, 0)
&= (a + pk)!\\,k!\\cdot \\frac{\\varpi^{(p+1)k}}{p^k\\,k!}\\,\\varpi^{-(a + pk + k)} \\\\
&= \\frac{(a + pk)!\\,\\varpi^{-a}}{p^k}
\\end{aligned}
$$

を得る。ここで**指数展開の階乗がちょうど約分されて消える**一方、前置因子に由来する$p^{-k}$が残り、実際に$\\nu_p\\bigl((a + pk)!\\bigr) \\ge \\bigl\\lfloor\\frac{a + pk}{p}\\bigr\\rfloor \\ge k$ゆえ$\\frac{(a + pk)!}{p^k}$自体は整数となるものの、$k!$との約分後に$(a + pk)!$の付値から$k$を引く損失が生じる<!--mn:mn-67-1-->。

::: margin mn-67-1 | 付値から引かれる損失の由来 | 指数展開の階乗がちょうど約分されて消える
$\\exp(X) = \\sum X^k/k!$の分母$k!$は$w$方向の微分で出る$k!$と約分されます。分子の$(a + pk)!$は$\\nu_p\\bigl((a + pk)!\\bigr) \\ge k$を満たすため$p^k$で割り切れますが、前置因子$\\varpi^{p+1}/p$の$k$乗から来た$p^{-k}$によって付値が$\\nu_p\\bigl((a + pk)!\\bigr)$から$k$だけ削られます。
:::

具体的に$p = 19,\\ a = 20$で$k = 17$と$k = 18$を比べよう。$k = 17$では$g = 20 + 19 \\cdot 17 = 343 < 19^2 = 361$より$\\nu_{19}(343!) = \\lfloor 343/19\\rfloor = 18$であり、

$$
v_{19}\\bigl((\\partial_z^{343}\\partial_w^{17} F)(0, 0)\\bigr) = 18 - \\frac{20}{360} - 17 = \\frac{17}{18}
$$

となる。$k = 18$では$g = 20 + 19 \\cdot 18 = 362 > 361$と$19^2$をまたぐため$\\nu_{19}(362!) = 19 + 1 = 20$と$2$増え、差し引く$k$は$1$しか増えないので

$$
v_{19}\\bigl((\\partial_z^{362}\\partial_w^{18} F)(0, 0)\\bigr) = 20 - \\frac{20}{360} - 18 = \\frac{35}{18}
$$

へ跳ねる。$g := a + pk$とおけばこの付値は$\\frac{p(g + k)}{p^2 - 1} - k - \\frac{s_p(g)}{p - 1}$と書け（<!--ex:inert-prime-divisibility#exr-67-1|問題 {n}.1-->[問題 67.1](../exercises/ex67.md#exr-67-1)<!--/ex-->で導出と$g = pk$系列を確かめる）、$z$側と$w$側の主項の和から結合による損失$k$を引く構造が現れる。

---

### 標準空間の準同型空間と高さ 1 小行列式積への具体化

一般には非干渉座標だけを使うわけにはいかず、全$\\tau \\in \\Phi$にまたがる微分を組み合わせる必要がある。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)では、階数$n \\ge 1$の標準エルミート空間$\\mathrm{stdSpace}(E, n)$から**標的階数$N > 1$**（整数$N \\ge 2$；ここでの$N$は空間の標的階数であり、他章のレベル整数や素数と区別する）の標準エルミート空間$\\mathrm{stdSpace}(E, N)$への$E$-線形写像の空間

$$
V_{n, N} := \\operatorname{Hom}_E\\bigl(\\mathrm{stdSpace}(E, n),\\ \\mathrm{stdSpace}(E, N)\\bigr)
$$

を考える。$V_{n, N}$は階数$nN$の$E$上の標準エルミート空間であり、その無限素点座標は各$\\tau \\in \\Phi$につき行$b \\in \\{0, 1, \\dots, N - 1\\}$・列$a \\in \\{1, \\dots, n\\}$を持つ行列変数$z_\\tau = (z_{\\tau, b, a})$で与えられる。テストベクトルはこの階数$nN$の空間の$\\delta = 1$における標準データ$f \\in \\mathrm{standardData}(V_{n, N}, 1)$からとる。

後の<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->へつながる一般の枠組みでは、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)は箱を縦に積んだ列の並び（ヤング図形）に行番号を割り当て、複数の行と$\\mathcal{O}_{\\mathbb{C}_p}$係数の方向行列から切り出した正方部分行列の行列式（小行列式）の積\`minorProd\`と主和\`predictedDivisibility\`を定めて付値下界\`norm_jet_minorProd_jetSeries_le\`を証明している。ただし複数の行を束ねる一般の列の意味は後に送り、本章では**$1$列につき高さ$1$（$1 < N$）の箱を$1$つだけ置く場合**に絞る。各$\\tau \\in \\Phi$でこの高さ$1$の箱を$g_\\tau \\in \\mathbb{Z}_{\\ge 0}$列並べ（$h = 0$を含め$h \\ne 1$の高さはすべて$0$個、総次数$B := \\sum_{\\tau \\in \\Phi} g_\\tau \\in \\mathbb{Z}_{\\ge 0}$は$B = 0$も許す）、すべての箱を第$1$行（行番号$b = 0$）に置けば、$1 \\times 1$の行列式はその成分自身にほかならない。したがって方向行列の第$1$列成分$y_{\\tau, a} := y_{\\tau, a, 0} \\in \\mathcal{O}_{\\mathbb{C}_p}$だけを使った<!--ex:cm-theta-behrend#exr-66-2|第{n}章 問題 {n}.2-->[第66章 問題 66.2](../exercises/ex66.md#exr-66-2)<!--/ex--> (1)の一次形式のべきで足り、微分多項式は総次数$B$の同次多項式

$$
Q_{\\mathrm{h1}}(z) := \\prod_{\\tau \\in \\Phi} \\left(\\sum_{a=1}^n y_{\\tau, a}\\, z_{\\tau, 0, a}\\right)^{\\!g_\\tau} \\tag{67.3}
$$

（$g_\\tau = 0$の因子は$1$）となる。

小さい数で式\`(67.3)\`を確かめておこう。$n = 2,\\ N = 2$とし、ある$1$つの$\\tau \\in \\Phi$で$g_\\tau = 2$、他の$\\sigma \\ne \\tau$ではすべて$g_\\sigma = 0$（$B = 2$）とする。$2 \\times 2$行列変数$z_\\tau = (z_{\\tau, b, a})_{b \\in \\{0, 1\\},\\, a \\in \\{1, 2\\}}$に対し、$1$列につき高さ$1$の箱を$1$つずつ計$2$列並べてどちらも第$1$行（$b = 0$）に置き、方向係数を$(y_{\\tau, 1}, y_{\\tau, 2}) = (1, 1)$にとると、第$2$行（$b = 1$）の変数は現れず、

$$
\\begin{aligned}
Q_{\\mathrm{h1}}(z)
&= (z_{\\tau, 0, 1} + z_{\\tau, 0, 2})^2 \\\\
&= z_{\\tau, 0, 1}^2 + 2 z_{\\tau, 0, 1} z_{\\tau, 0, 2} + z_{\\tau, 0, 2}^2
\\end{aligned}
$$

となる。対応する微分作用素$Q_{\\mathrm{h1}}(\\partial) = \\partial_{z_{\\tau, 0, 1}}^2 + 2\\,\\partial_{z_{\\tau, 0, 1}}\\partial_{z_{\\tau, 0, 2}} + \\partial_{z_{\\tau, 0, 2}}^2$では交差項に係数$2$が現れ、原点評価の式\`(66.1)\`（<!--ref:cm-theta-behrend#thm-66-1|第{n}章 定理 {n}.1-->[第66章 定理 66.1](./ch66-cm-theta-and-inert-divisibility.md#thm-66-1)<!--/ref--> (1)）を施すと両端の$2!$と交差項の$2 \\cdot 1!\\,1!$から共通因子$2! = 2$が括り出される。もちろんこの$2$次の展開例は作用素$Q_{\\mathrm{h1}}(\\partial)$の形を確かめただけであり、指数部の分母$p^{-1}$や相手座標との結合を含む$F(z) = F_{f, cJ}(z)$に対する次の命題 67.2 をここから証明したわけではない。式\`(67.3)\`の特殊化に対する[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の評価は次の通りである。

<a id="prop-67-2"></a>
> **命題 67.2（不活性素数・高さ $1$ 列のみにおける損失付き付値下界）**
> <!--ref:cm-theta-behrend#def-66-1|第{n}章 定義 {n}.1-->[第66章 定義 66.1](./ch66-cm-theta-and-inert-divisibility.md#def-66-1)<!--/ref--> の設定において、標準空間$V_{n, N} := \\operatorname{Hom}_E\\bigl(\\mathrm{stdSpace}(E, n), \\mathrm{stdSpace}(E, N)\\bigr)$（階数$nN$、$n \\ge 1,\\ N > 1$）をとり、素数$p \\in \\mathcal{P}$は$K = \\mathbb{Q}(\\sqrt{-d})$で**不活性**（$\\chi_{-d}(p) = -1$、$v_p(p) = 1$）とする。また$\\delta = 1$、$f \\in \\mathrm{standardData}(V_{n, N}, 1)$、$\\iota_p(c) \\in \\mathcal{O}_{\\mathbb{C}_p}$とする。
>
> 各$\\tau \\in \\Phi$に対し整数$g_\\tau \\in \\mathbb{Z}_{\\ge 0}$と方向係数$y_{\\tau, 1}, \\dots, y_{\\tau, n} \\in \\mathcal{O}_{\\mathbb{C}_p}$を固定し、式\`(67.3)\`の同次多項式$Q_{\\mathrm{h1}}$（総次数$B := \\sum_{\\tau \\in \\Phi} g_\\tau \\in \\mathbb{Z}_{\\ge 0}$）を定める。このとき$F(z) := F_{f, cJ}(z) \\in \\mathbb{C}_p[[z]]$に対し、$(u)_+ := \\max(u, 0)$として
>
> $$
> \\begin{aligned}
> v_p\\bigl((Q_{\\mathrm{h1}}(\\partial)F)(0)\\bigr)
> &\\ge \\sum_{\\substack{e \\ge 1 \\\\ e\\text{ 奇数}}} \\sum_{\\tau \\in \\Phi} \\left(\\frac{g_\\tau}{p^e} - g_{-p^e \\tau}\\right)_+ \\\\
> &\\quad - (\\#\\Phi)\\,N^3\\,\\bigl(1 + \\log_p \\max(B, 1)\\bigr)
> \\end{aligned} \\tag{67.4}
> $$
>
> が成り立つ。

式\`(67.4)\`の二重和は各項で$0 \\le \\bigl(\\frac{g_\\tau}{p^e} - g_{-p^e \\tau}\\bigr)_+ \\le \\frac{g_\\tau}{p^e}$を満たすから、$\\tau$についての和は$\\frac{B}{p^e}$以下となり、$\\sum_{e \\ge 1\\text{ 奇}} B/p^e = \\frac{p B}{p^2 - 1} < \\infty$より必ず**絶対収束**する（$B = 0$のときは主和が$0$となる）。

もし台$\\{\\tau \\in \\Phi : g_\\tau > 0\\}$が定理 67.1 の非干渉条件を満たせば、$g_\\tau > 0$なる各$\\tau$に対して$g_{-p^e \\tau} = 0$となり、台外の$g_\\tau = 0$では$g_{-p^e \\tau} \\ge 0$より正部分が$\\bigl(-g_{-p^e \\tau}\\bigr)_+ = 0$となるため、主和は$\\frac{pB}{p^2 - 1}$に一致する。これに対し、台の重みが相手$-p^e\\tau$と重なるときは正部分の内部で$g_{-p^e\\tau}$が引かれる。なお式\`(67.4)\`の主和は常に$e \\ge 1$のみを走り、主項に$e = 0$を混ぜない（命題 67.1 で$e = 0$を含み素元付値が$\\frac{1}{2}$となる分岐素数$p = d$には別の分岐補正が加わる）。

また、命題 67.2 が与えているのは単一座標ごとではなく、各$\\tau \\in \\Phi$につき第$1$行（$b = 0$）内の固定した方向$\\sum_{a=1}^n y_{\\tau, a} z_{\\tau, 0, a}$に沿って次数$g_\\tau$をとる高さ$1$の特殊化である。本書のこの模型を複数の行にまたがる一般の列やリフト鎖へ広げる議論は原典[\`[Ser26]\`](../references/bibliography.md#bib-ser26)にあり、本書ではその結果を分母と素数冪和を制御する<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の定理Aとして受け取る。そして独立列の確保には<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->の定理Bも使い、<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->で定理Aと定理Bを合わせて短い独立列$y$を構成したうえで、<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->の積公式による同じ列$y$の下界と突き合わせる（個々の微分値に直に積公式を当てるのではない）。まずここでは、この高さ$1$の段階で何が起きているかを具体例で突き止めよう。

---

### ハッセ微分との対比と次章の疎配置条件への橋渡し

有限体上のハッセ微分と本章のCMテータ原点微分の対応をまとめよう。

| 比較項目 | ハッセ微分（<!--ch:hasse-derivatives..stepanov-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->） | 原点微分・階乗と損失（本章） |
| :--- | :--- | :--- |
| 基礎体と対象 | 標数$p$の有限体上の$1$変数多項式・有理関数 | 標数$0$の数体・$\\mathbb{C}_p$上の正規化CMテータ$\\Theta_f(cJz)$ |
| 階乗の扱い | $D^{(k)}F = [T^k]F(X + T)$により$k!$を回避 | $(Q(\\partial)F)(0)$に$\\nu!$が残り$v_p(\\nu!)$を生む |
| 高可除性の機構 | フロベニウス$q$乗因子の外出し（$k < q$） | 不活性素数の$\\Gamma_e$構造による$\\sum (g_\\tau/p^e - g_{-p^e \\tau})_+$ |
| 損失・障害 | 補助多項式の非零性、$U > E$（未知数が方程式数を上回る条件）と次数上界$D$ | $p$進桁和、$(\\#\\Phi)N^3(1 + \\log_p \\max(B, 1))$、および相手方向の衝突 |

最後に式\`(67.4)\`が次章を生む必然性を確認しよう（命題 67.2 の$f$は素数$p$ごとの標準データからとるため全$p$共通の$f$を仮定するわけではなく、同じ重み配置$(g_\\tau)_{\\tau \\in \\Phi}$に対する各素数$p$での式\`(67.4)\`を比べる）。

$q_0 = 18480,\\ d = 9239,\\ s = 1$では$q_1 = 8{,}981{,}280 = 2^5 \\cdot 3^6 \\cdot 5 \\cdot 7 \\cdot 11$であるから$\\#\\Phi = \\varphi(q_1) = 1{,}866{,}240$であり、$3 \\mid q_1$より全単射$\\tau \\leftrightarrow -\\tau$が$\\tau \\equiv 1 \\pmod 3$と$\\tau \\equiv 2 \\pmod 3$を入れ替えるため、部分集合$\\Phi_0 := \\{\\tau \\in \\Phi : \\tau \\equiv 1 \\pmod 3\\}$の大きさはその半分の$\\#\\Phi_0 = 933{,}120$である。

$\\Phi_0$に一様重み$g_\\tau = g \\ge 1$、$\\Phi \\setminus \\Phi_0$に$g_\\tau = 0$（総次数$B = 933{,}120\\,g$）を置くと、不活性素数$p = 19$では$19 \\equiv 1 \\pmod 3$ゆえ相手$-19^e \\tau \\equiv 2 \\pmod 3$（$\\notin \\Phi_0$）が常に台の外へ逃げ、式\`(67.4)\`の主和は$\\frac{19B}{360} > 0$と満額で残る（損失項まで差し引いた式\`(67.4)\`の右辺全体は小さな$g$で正とは限らないが、$N$を固定して$g$を十分大きくとれば、$g$に線形な主和が$g$に対数的な損失項を上回って正の付値下界を与える）。

ところが同じ$K$の不活性素数$p = 23$（$-9239 \\equiv 7 \\pmod{23},\\ \\left(\\frac{7}{23}\\right) = -1$）では、法$3$の剰余が$23 \\equiv -1 \\pmod 3$と符号反転するため、任意の正の奇数$e$で$-23^e \\tau \\equiv +1 \\pmod 3$となり、同一座標ではないものの同じ$\\Phi_0$内に戻って$g_{-23^e \\tau} = g$と正面衝突し、$g$をどれだけ大きくしても**式\`(67.4)\`の主和が$0$へ潰れる**（<!--ex:inert-prime-divisibility#exr-67-2|問題 {n}.2-->[問題 67.2](../exercises/ex67.md#exr-67-2)<!--/ex-->）。法$3$で$19 \\equiv +1$と$23 \\equiv -1$に分かれるだけで、ある不活性素数に都合のよい台配置$\\Phi_0$が別の不活性素数では無力化されるのである。

この難点を解く次章（<!--ch:behrend-iwasawa-tower-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->）は、すべての素数と冪で全対の衝突をゼロに禁ずるような無理はしない。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の疎配置条件\`IsSparse\`は、指定した上限以下の同じ素数$p$に対して時刻$0, i, j$（$0 < i < j < \\ell_0$）をとり、法$q_1$から$p$べき部分を取り去った剰余類群上で符号独立に**三つの時刻が揃うことを禁ずる**（二つの時刻だけなら許す）条件であり、その構成にベーレントの球面トリックが用いられる<!--mn:mn-67-2-->。これによって法$q_0$で$-1$に合同な類の部分集合として、各不活性素数$p \\le L$かつ$2e < \\ell_0$の各正奇数$e$について衝突を半数以下に抑えた疎集合$T \\subseteq \\Phi$を作り、さらに続く<!--ch:admissible-data-scales-->[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->で必要な尺度パラメータと分解素数を選ぶことで、第XIII部の準備が完成する。

::: margin mn-67-2 | 疎な配置の狙い | 三つの時刻が揃うことを禁ずる
$p = 19$では有効だった$\\tau \\equiv 1 \\pmod 3$も、$p = 23$では同じ集合$\\Phi_0$へ戻って式\`(67.4)\`の主和が$0$になります。次章では球面の狭義凸性を用い、法$q_1$から$p$べき部分を除いた剰余類群上で時刻$0, i, j$（$0 < i < j < \\ell_0$）の$3$つが揃うのを避け、各不活性素数$p \\le L$かつ$2e < \\ell_0$の各正奇数$e$で衝突を半数以下に抑える配置を選びます。
:::

---

<a id="sec-67-4"></a>
## §67.4 演習問題

---

<a id="col-67-01"></a>
::: info 章末余白コラム：二項係数を割り切る素数冪と $p$ 進法の繰り上がり回数
<!--ref:inert-prime-divisibility#lem-67-1|補題 {n}.1-->[補題 67.1](#lem-67-1)<!--/ref--> (1)で導いたルジャンドルの公式$\\nu_p(g!) = \\frac{g - s_p(g)}{p - 1}$を二項係数$\\binom{a+b}{a} = \\frac{(a+b)!}{a!\\,b!}$へ適用すると、

$$
\\nu_p\\binom{a+b}{a} = \\frac{s_p(a) + s_p(b) - s_p(a+b)}{p - 1}
$$

という美しい等式が得られる。$p$進法で筆算$a + b$を行うとき、ある桁で繰り上がりが$1$回起きるごとにその桁の和から$p$が引かれて次の桁に$1$が足されるため、各桁の和$s_p$はちょうど$p - 1$だけ減少する。したがって右辺は**$p$進法で$a + b$を計算するときの繰り上がり回数**にぴったり一致する。

手元の小さな数で確かめてみよう。$p = 2$で$\\binom{6}{3} = 20$を考えると、$a = 3 = 011_2$と$b = 3 = 011_2$の$2$進加算$011_2 + 011_2 = 110_2$では$1$の位と$2$の位で計$2$回繰り上がりが起き、公式も$\\frac{s_2(3) + s_2(3) - s_2(6)}{2 - 1} = 2 + 2 - 2 = 2 = \\nu_2(20)$を与える。一方、$\\binom{7}{5} = 21$では$5 = 101_2$と$2 = 010_2$に繰り上がりが一度も起きず、$\\nu_2(21) = 0$が筆算だけで見える。同じ見方で$p = 19$と<!--ref:inert-prime-divisibility#sec-67-3|§{n}.3-->[§67.3](#sec-67-3)<!--/ref-->の$19^2 = 361$を覗くと、$a = 343 = 18 \\cdot 19^1 + 1$と$b = 19 = 1 \\cdot 19^1$を足して$362 = 1 \\cdot 19^2 + 1$を作るときは$19$の位で$18 + 1 = 19$と$1$回だけ繰り上がり（$s_{19}(343) = 19,\\ s_{19}(19) = 1,\\ s_{19}(362) = 2$）、公式は$\\nu_{19}\\binom{362}{19} = \\frac{19 + 1 - 2}{18} = 1$を即座に返す。階乗の素因数指数を「各桁の和の欠損」として捉え直すこの表示こそ、正規形の尺度損失$\\frac{g}{p^2 - 1}$を差し引いた後に次数$g$に比例する主項$\\frac{p\\,g}{p^2 - 1}$を残し、そこから桁和損失$\\frac{s_p(g)}{p - 1}$を引く式\`(67.2)\`の評価を支えている。
:::
`,n=`# 第<!--chnum:inert-prime-divisibility-->67<!--/chnum-->章 演習問題

<a id="exr-67-1"></a>
### 問題 67.1（計算・証明｜★★★）
<!--ref:inert-prime-divisibility#sec-67-3|第{n}章 §{n}.3-->[第67章 §67.3](../chapters/ch67-cm-normal-form-and-inert-divisibility.md#sec-67-3)<!--/ref-->で導入した$2$変数形式べき級数の例
$$
F(\\varpi z, \\varpi w) := (1 + z^a)\\exp\\!\\left(\\frac{\\varpi^{p+1}}{p}\\,z^p w\\right)
$$
（奇素数$p$、$v_p(\\varpi) = \\frac{1}{p^2 - 1}$、$a \\in \\mathbb{N}$）について、次の各問に答えよ（片方向だけの結合項$z^p w$による損失構造を調べるための形式的な例である）。

1. $k \\in \\mathbb{Z}_{\\ge 0}$に対し$g := a + pk$とおく。<!--ref:inert-prime-divisibility#sec-67-3|§{n}.3-->[§67.3](../chapters/ch67-cm-normal-form-and-inert-divisibility.md#sec-67-3)<!--/ref-->の公式$(\\partial_z^{a+pk}\\partial_w^k F)(0, 0) = \\frac{(a+pk)!\\,\\varpi^{-a}}{p^k}$と<!--ref:inert-prime-divisibility#lem-67-1|第{n}章 補題 {n}.1-->[第67章 補題 67.1](../chapters/ch67-cm-normal-form-and-inert-divisibility.md#lem-67-1)<!--/ref-->を用いて、
   $$
   v_p\\bigl((\\partial_z^{a+pk}\\partial_w^k F)(0, 0)\\bigr)
   = \\frac{p(g + k)}{p^2 - 1} - k - \\frac{s_p(g)}{p - 1}
   $$
   を導き、さらに前の$2$項の差が次の和に一致することを証明せよ：
   $$
   \\frac{p(g + k)}{p^2 - 1} - k
   = \\left(\\frac{g}{p} - k\\right)_+ + \\sum_{\\substack{e \\ge 3 \\\\ e\\text{ 奇数}}} \\frac{g}{p^e} + \\sum_{\\substack{e \\ge 1 \\\\ e\\text{ 奇数}}} \\frac{k}{p^e}.
   $$
   また$p = 19,\\ a = 20$で$k = 17$（付値$\\frac{17}{18}$）から$k = 18$（付値$\\frac{35}{18}$）へ$+1$だけ跳ぶ理由を、主項の増分と桁和$s_{19}(g)$の変化の和として説明せよ。
2. 任意の$k \\in \\mathbb{Z}_{\\ge 0}$と$b \\in \\mathbb{Z}_{\\ge 0} \\setminus \\{a + pk\\}$に対する原点微分値$(\\partial_z^b \\partial_w^k F)(0, 0)$をすべて求めよ。とくに非零値を与える唯一の$b = pk$について、その付値$v_p\\bigl((\\partial_z^{pk}\\partial_w^k F)(0, 0)\\bigr)$が$\\nu_p(k!) = \\frac{k - s_p(k)}{p - 1}$に等しく、しかも$g = pk$とおいた上記の分解では$\\bigl(\\frac{g}{p} - k\\bigr)_+ = 0$が消えて残りの奇数べき和$\\sum_{e \\ge 3\\text{ 奇}}\\frac{pk}{p^e} + \\sum_{e \\ge 1\\text{ 奇}}\\frac{k}{p^e}$が$\\frac{k}{p - 1}$に一致することを確かめよ。

::: details ヒント
1. $a = g - pk$を$v_p(\\varpi^{-a}) = -\\frac{a}{p^2 - 1}$に代入し、補題 67.1 (1)の$\\nu_p(g!) = \\frac{g - s_p(g)}{p - 1}$と合わせて$\\frac{1}{p - 1} - \\frac{1}{p^2 - 1} = \\frac{p}{p^2 - 1}$を整理します。後半は$g = a + pk > pk$より$\\frac{g}{p} - k = \\frac{a}{p} > 0$と補題 67.1 (2)の奇数べき和を使います。
2. <!--ref:inert-prime-divisibility#sec-67-3|§{n}.3-->[§67.3](../chapters/ch67-cm-normal-form-and-inert-divisibility.md#sec-67-3)<!--/ref-->で求めた$F(\\varpi z, \\varpi w)$の二つの和において$w^k$の項は$z^{pk} w^k$と$z^{a + pk} w^k$の$2$つしかありません。$b = pk$のときは$s_p(pk) = s_p(k)$と補題 67.1 (1)を用いて$\\nu_p\\bigl((pk)!\\bigr) = k + \\nu_p(k!)$を示します。
:::

::: details 解答
1. $(\\partial_z^{a+pk}\\partial_w^k F)(0, 0) = \\frac{(a + pk)!\\,\\varpi^{-a}}{p^k}$の両辺の$p$進付値をとると、$g = a + pk$（よって$a = g - pk$）と$v_p(\\varpi) = \\frac{1}{p^2 - 1}$および<!--ref:inert-prime-divisibility#lem-67-1|第{n}章 補題 {n}.1-->[第67章 補題 67.1](../chapters/ch67-cm-normal-form-and-inert-divisibility.md#lem-67-1)<!--/ref--> (1)より

   $$
   \\begin{aligned}
   v_p\\bigl((\\partial_z^{a+pk}\\partial_w^k F)(0, 0)\\bigr)
   &= \\nu_p(g!) - \\frac{g - pk}{p^2 - 1} - k \\\\
   &= \\frac{g - s_p(g)}{p - 1} - \\frac{g}{p^2 - 1} + \\frac{pk}{p^2 - 1} - k \\\\
   &= \\left(\\frac{1}{p - 1} - \\frac{1}{p^2 - 1}\\right)g + \\frac{pk}{p^2 - 1} - k - \\frac{s_p(g)}{p - 1} \\\\
   &= \\frac{p(g + k)}{p^2 - 1} - k - \\frac{s_p(g)}{p - 1}
   \\end{aligned}
   $$

   を得る。また補題 67.1 (2)で示した奇数べき等比級数$\\sum_{e \\ge 1\\text{ 奇}} p^{-e} = \\frac{p}{p^2 - 1}$を$g$側と$k$側の双方に適用し、$g = a + pk > pk$より$\\frac{g}{p} - k = \\frac{a}{p} > 0$すなわち$\\bigl(\\frac{g}{p} - k\\bigr)_+ = \\frac{g}{p} - k$であることに注意すると、

   $$
   \\begin{aligned}
   \\frac{p(g + k)}{p^2 - 1} - k
   &= \\left(\\sum_{\\substack{e \\ge 1 \\\\ e\\text{ 奇数}}} \\frac{g}{p^e} - k\\right) + \\sum_{\\substack{e \\ge 1 \\\\ e\\text{ 奇数}}} \\frac{k}{p^e} \\\\
   &= \\left(\\frac{g}{p} - k\\right)_+ + \\sum_{\\substack{e \\ge 3 \\\\ e\\text{ 奇数}}} \\frac{g}{p^e} + \\sum_{\\substack{e \\ge 1 \\\\ e\\text{ 奇数}}} \\frac{k}{p^e}
   \\end{aligned}
   $$

   と一致する。

   $p = 19,\\ a = 20$のとき、$k = 17$では$g = 343 = 18 \\cdot 19 + 1$より$s_{19}(343) = 18 + 1 = 19$、$k = 18$では$g = 362 = 1 \\cdot 19^2 + 0 \\cdot 19 + 1$より$s_{19}(362) = 1 + 0 + 1 = 2$となる。$k$が$17$から$18$へ$1$増えると$g$は$19$増えるため、主項の増分は

   $$
   \\frac{19(19 + 1)}{360} - 1 = \\frac{380}{360} - 1 = \\frac{1}{18}
   $$

   にすぎない一方、$343 < 19^2 < 362$で$19^2$の位へ繰り上がった結果、桁和の項$-\\frac{s_{19}(g)}{18}$が$-\\frac{19}{18}$から$-\\frac{2}{18}$へ$\\frac{17}{18}$だけ跳ね上がる。両者の和$\\frac{1}{18} + \\frac{17}{18} = 1$が$\\frac{17}{18}$から$\\frac{35}{18}$への跳びの正体である。$\\blacksquare$

2. <!--ref:inert-prime-divisibility#sec-67-3|§{n}.3-->[§67.3](../chapters/ch67-cm-normal-form-and-inert-divisibility.md#sec-67-3)<!--/ref-->の展開式より、固定した$k \\in \\mathbb{Z}_{\\ge 0}$に対して$F(z, w)$に現れる$w^k$を含む単項式は、定数項$1$由来の$z^{pk} w^k$（係数$\\frac{\\varpi^{(p+1)k}}{p^k\\,k!}\\varpi^{-(pk + k)} = \\frac{1}{p^k\\,k!}$）と、$z^a$由来の$z^{a+pk} w^k$のみである。$a \\ge 1$より$pk \\ne a + pk$であるから、$b \\in \\mathbb{Z}_{\\ge 0} \\setminus \\{a + pk\\}$のとき式\`(66.1)\`より：
   - **$b \\notin \\{pk, a + pk\\}$のとき**：対応する単項式が$F(z, w)$に存在しないため$(\\partial_z^b \\partial_w^k F)(0, 0) = 0$。
   - **$b = pk$のとき**：$z^{pk} w^k$の係数に$(pk)!\\,k!$が掛かり$k!$が約分されるため、
     $$
     (\\partial_z^{pk}\\partial_w^k F)(0, 0) = \\frac{(pk)!}{p^k}.
     $$

   $pk$を$p$進展開すると最下位桁$0$が付くだけで非零桁の集合は$k$と同一ゆえ$s_p(pk) = s_p(k)$である。したがって補題 67.1 (1)から

   $$
   \\begin{aligned}
   \\nu_p\\bigl((pk)!\\bigr)
   &= \\frac{pk - s_p(k)}{p - 1} \\\\
   &= k + \\frac{k - s_p(k)}{p - 1} = k + \\nu_p(k!)
   \\end{aligned}
   $$

   となり、$v_p\\bigl(\\frac{(pk)!}{p^k}\\bigr) = \\nu_p(k!) = \\frac{k - s_p(k)}{p - 1}$を得る。

   さらに$g = pk$とおくと$\\frac{g}{p} - k = 0$ゆえ$e = 1$の正部分$\\bigl(\\frac{g}{p} - k\\bigr)_+ = 0$が消える。残る$g = pk$側の$e \\ge 3$奇数和と$k$側の$e \\ge 1$奇数和を足し合わせると（$e = 2m + 1$のとき$pk/p^{2m+1} = k/p^{2m}$となるため奇数べきと偶数べきが補い合い）、

   $$
   \\begin{aligned}
   \\sum_{\\substack{e \\ge 3 \\\\ e\\text{ 奇数}}} \\frac{pk}{p^e} + \\sum_{\\substack{e \\ge 1 \\\\ e\\text{ 奇数}}} \\frac{k}{p^e}
   &= \\sum_{m=1}^{\\infty} \\frac{k}{p^{2m}} + \\sum_{m=0}^{\\infty} \\frac{k}{p^{2m + 1}} \\\\
   &= \\sum_{r=1}^{\\infty} \\frac{k}{p^r} = \\frac{k}{p - 1}
   \\end{aligned}
   $$

   となる。ここから$p$進各桁の和$s_p(k)$（$k = 0$では$0$）に由来する非負の量$\\frac{s_p(k)}{p - 1}$を引いたものが、ちょうど$\\frac{k - s_p(k)}{p - 1} = \\nu_p(k!)$に一致する。$\\blacksquare$
:::

---

<a id="exr-67-2"></a>
### 問題 67.2（計算・証明｜★★★）
<!--ref:inert-prime-divisibility#prop-67-2|第{n}章 §{n}.3 命題 {n}.2-->[第67章 §67.3 命題 67.2](../chapters/ch67-cm-normal-form-and-inert-divisibility.md#prop-67-2)<!--/ref-->の高さ$1$列のみの損失付き評価に現れる主和
$$
M_p(\\mathbf{g}) := \\sum_{\\substack{e \\ge 1 \\\\ e\\text{ 奇数}}} \\sum_{\\tau \\in \\Phi} \\left(\\frac{g_\\tau}{p^e} - g_{-p^e \\tau}\\right)_+
$$
について、複数の不活性素数を同時に扱うときに相手方向がどう衝突するかを調べよう（記号は<!--ref:cm-theta-behrend#def-66-1|第{n}章 §{n}.1 定義 {n}.1-->[第66章 §66.1 定義 66.1](../chapters/ch66-cm-theta-and-inert-divisibility.md#def-66-1)<!--/ref-->に従う）。

1. $q_0 = 18480,\\ d = 9239,\\ s = 1,\\ q_1 = 8{,}981{,}280$とし、$\\Phi = (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$の部分集合$\\Phi_0 := \\{\\tau \\in \\Phi : \\tau \\equiv 1 \\pmod 3\\}$をとる。整数$g \\ge 1$を固定し、$\\tau \\in \\Phi_0$で$g_\\tau := g$、$\\tau \\in \\Phi \\setminus \\Phi_0$で$g_\\tau := 0$と定める（総次数$B := \\sum_{\\tau \\in \\Phi} g_\\tau = (\\#\\Phi_0)g$）。$K = \\mathbb{Q}(\\sqrt{-9239})$の$2$つの不活性素数$p = 19$と$p = 23$について、それぞれ主和$M_{19}(\\mathbf{g})$と$M_{23}(\\mathbf{g})$を計算し、$p = 23$では相手$-23^e \\tau$が元の同一座標$\\tau$へ戻らないにもかかわらず同じ集合$\\Phi_0$に戻るため主和が$0$になることを確かめよ。
2. 一般の$\\Phi = (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$と任意の部分集合$\\Phi_0 \\subseteq \\Phi$に対し、再び$\\tau \\in \\Phi_0$で$g_\\tau := g \\ge 1$、$\\tau \\notin \\Phi_0$で$g_\\tau := 0$と一様重みを置く。
   - (a) 任意の非分解素数$p$（よって$p \\nmid q_1$）と任意の正の奇数$e$に対し、写像$\\tau \\mapsto -p^e \\tau$が$\\Phi$上の全単射であることを用いて、衝突集合$\\{\\tau \\in \\Phi_0 : -p^e \\tau \\in \\Phi_0\\}$の要素数が少なくとも$2\\,\\#\\Phi_0 - \\#\\Phi$以上であることを示し、とくに$\\Phi_0 = \\Phi$のときはすべての不活性素数$p$で$M_p(\\mathbf{g}) = 0$となることを証明せよ。
   - (b) $\\psi(-1) = -1$を満たす任意の群準同型$\\psi\\colon \\Phi \\to \\{\\pm 1\\}$をとり、その核$\\Phi_0 := \\ker\\psi = \\{\\tau \\in \\Phi : \\psi(\\tau) = +1\\}$（$\\#\\Phi_0 = \\frac{1}{2}\\#\\Phi$）に一様重みを置くとき、$\\psi(p \\bmod q_1) = -1$を満たすすべての不活性素数$p$に対して$M_p(\\mathbf{g}) = 0$となることを証明せよ（(1)の$\\Phi_0$は$\\psi(\\tau) = \\left(\\frac{\\tau}{3}\\right)$の場合に当たる）。

::: details ヒント
1. $3 \\mid q_1$より写像$\\tau \\mapsto (\\tau \\bmod 3)$は$\\Phi \\to (\\mathbb{Z}/3\\mathbb{Z})^\\times = \\{\\pm 1\\}$上の準同型です。$\\tau \\in \\Phi_0$と正の奇数$e$に対して$-p^e \\tau \\bmod 3$を調べ、相手$-p^e \\tau$が$\\Phi_0$に入るかどうかで$g_{-p^e \\tau}$の値を比べます。また$-23^e \\tau \\ne \\tau$の判定には$7 \\mid q_1$を法として調べます。
2. (a) $A := \\Phi_0$と$B_e := \\{\\tau \\in \\Phi : -p^e\\tau \\in \\Phi_0\\}$は$\\#B_e = \\#\\Phi_0$なる$\\Phi$の部分集合なので、包除公式$\\#(A \\cap B_e) = \\#A + \\#B_e - \\#(A \\cup B_e)$を用います。(b) $\\psi(-p^e \\tau) = \\psi(-1)\\psi(p)^e \\psi(\\tau)$を計算します。
:::

::: details 解答
1. $3 \\mid q_1$より自然な射影$\\tau \\mapsto (\\tau \\bmod 3)$は$\\Phi = (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$から$(\\mathbb{Z}/3\\mathbb{Z})^\\times$への群準同型である。$\\tau \\notin \\Phi_0$では$g_\\tau = 0$かつ$g_{-p^e\\tau} \\ge 0$ゆえ$\\bigl(\\frac{0}{p^e} - g_{-p^e\\tau}\\bigr)_+ = 0$となるため、各$e$ごとに内側の和は$\\tau \\in \\Phi_0$のみを走る。

   - **$p = 19$のとき**：$19 \\equiv 1 \\pmod 3$ゆえ、任意の$\\tau \\in \\Phi_0$（$\\tau \\equiv 1 \\pmod 3$）と任意の正の奇数$e$に対して$-19^e \\tau \\equiv -1 \\equiv 2 \\not\\equiv 1 \\pmod 3$、すなわち$-19^e \\tau \\notin \\Phi_0$となり$g_{-19^e \\tau} = 0$である。したがって<!--ref:inert-prime-divisibility#lem-67-1|第{n}章 補題 {n}.1-->[第67章 補題 67.1](../chapters/ch67-cm-normal-form-and-inert-divisibility.md#lem-67-1)<!--/ref--> (2)の奇数べき和を用いて

     $$
     \\begin{aligned}
     M_{19}(\\mathbf{g})
     &= \\sum_{\\substack{e \\ge 1 \\\\ e\\text{ 奇数}}} \\sum_{\\tau \\in \\Phi_0} \\frac{g}{19^e} \\\\
     &= (\\#\\Phi_0)g \\sum_{\\substack{e \\ge 1 \\\\ e\\text{ 奇数}}} \\frac{1}{19^e}
     = B \\cdot \\frac{19}{19^2 - 1} = \\frac{19B}{360} > 0
     \\end{aligned}
     $$

     を得る。
   - **$p = 23$のとき**：$23 = 3 \\cdot 7 + 2$より$23 \\equiv -1 \\pmod 3$かつ$23 \\equiv 2 \\pmod 7$である（なお<!--ref:prime-splitting-quadratic#sec-54-4|第{n}章 §{n}.4-->[第54章 §54.4](../chapters/ch54-prime-splitting-and-quadratic-laws.md#sec-54-4)<!--/ref-->より$9239 \\equiv 16 \\pmod{23}$、$-9239 \\equiv 7 \\pmod{23}$で$\\left(\\frac{7}{23}\\right) = -1$ゆえ$23$も不活性である）。

     まず法$7$（$7 \\mid q_1$）で見ると$23 \\equiv 2 \\pmod 7$であり、$2$のべき剰余は$2^1 \\equiv 2,\\ 2^2 \\equiv 4,\\ 2^3 \\equiv 1 \\pmod 7$を繰り返すから、任意の整数$e \\ge 1$に対し$-23^e \\equiv -2^e \\pmod 7$の法$7$での剰余は$5, 3, 6$のいずれかであり$1$にはならない。したがって$-23^e \\not\\equiv 1 \\pmod{q_1}$であり、どの$\\tau \\in \\Phi$に対しても$-23^e \\tau \\ne \\tau$（元の同一座標には戻らない）。

     それにもかかわらず法$3$では、任意の$\\tau \\in \\Phi_0$と任意の正の奇数$e$に対して

     $$
     -23^e \\tau \\equiv -(-1)^e \\cdot 1 = +1 \\pmod 3
     $$

     となり、つねに同じ部分集合$\\Phi_0$内の別座標$-23^e \\tau \\in \\Phi_0$へ戻る。よって$\\tau \\in \\Phi_0$では$g_{-23^e \\tau} = g$から$\\frac{g}{23^e} - g = g\\bigl(\\frac{1}{23^e} - 1\\bigr) < 0$となって正部分が$0$になり、$\\tau \\notin \\Phi_0$でも$g_\\tau = 0$より正部分が$0$になるため、

     $$
     M_{23}(\\mathbf{g}) = 0
     $$

     となる。

2. **(a)** 非分解素数$p$は<!--ref:cm-theta-behrend#sec-66-1|第{n}章 §{n}.1-->[第66章 §66.1](../chapters/ch66-cm-theta-and-inert-divisibility.md#sec-66-1)<!--/ref-->より$p \\nmid q_1$を満たすから、$(p \\bmod q_1) \\in \\Phi = (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$であり、さらに$-1 \\in \\Phi$である。したがって各$e \\in 2\\mathbb{Z}_{\\ge 0} + 1$に対して写像$T_e\\colon \\Phi \\to \\Phi,\\ \\tau \\mapsto -p^e \\tau$は群$\\Phi$上の可逆な左乗法であり、$\\Phi$上の全単射である。

   $B_e := T_e^{-1}(\\Phi_0) = \\{\\tau \\in \\Phi : -p^e \\tau \\in \\Phi_0\\}$とおくと、$T_e$が全単射ゆえ$\\#B_e = \\#\\Phi_0$である。包除公式より$\\#(\\Phi_0 \\cup B_e) = \\#\\Phi_0 + \\#B_e - \\#(\\Phi_0 \\cap B_e) \\le \\#\\Phi$であるから、衝突集合の要素数は

   $$
   \\begin{aligned}
   \\#\\{\\tau \\in \\Phi_0 : -p^e \\tau \\in \\Phi_0\\}
   &= \\#(\\Phi_0 \\cap B_e) \\\\
   &= 2\\,\\#\\Phi_0 - \\#(\\Phi_0 \\cup B_e) \\ge 2\\,\\#\\Phi_0 - \\#\\Phi
   \\end{aligned}
   $$

   で下から抑えられる。とくに$\\Phi_0 = \\Phi$（全域に一様重み）のときは衝突集合の要素数が$\\#\\Phi$に等しく（すべての$\\tau \\in \\Phi$で$g_\\tau = g_{-p^e\\tau} = g$）、すべての不活性素数$p$と奇数$e$で$\\bigl(\\frac{g}{p^e} - g\\bigr)_+ = 0$となるため$M_p(\\mathbf{g}) = 0$である。

   **(b)** 群準同型$\\psi\\colon \\Phi \\to \\{\\pm 1\\}$が$\\psi(-1) = -1$を満たすとする（全射ゆえ準同型定理から$\\#\\ker\\psi = \\frac{1}{2}\\#\\Phi$）。不活性素数$p$が$\\psi(p \\bmod q_1) = -1$を満たすならば、任意の$\\tau \\in \\Phi_0 = \\ker\\psi$（$\\psi(\\tau) = +1$）と任意の正の奇数$e$に対して、$\\psi$の乗法性から

   $$
   \\begin{aligned}
   \\psi(-p^e \\tau)
   &= \\psi(-1)\\,\\psi(p \\bmod q_1)^e\\,\\psi(\\tau) \\\\
   &= (-1)\\cdot(-1)^e\\cdot(+1) = +1
   \\end{aligned}
   $$

   が成り立つ（$e$が奇数ゆえ$(-1)^e = -1$）。すなわち$-p^e \\tau \\in \\ker\\psi = \\Phi_0$となるため、すべての$\\tau \\in \\Phi_0$とすべての正の奇数$e$で$g_{-p^e\\tau} = g$から$\\bigl(\\frac{g}{p^e} - g\\bigr)_+ = 0$となり、$\\tau \\notin \\Phi_0$でも$g_\\tau = 0$より正部分が$0$となるから$M_p(\\mathbf{g}) = 0$が従う。$\\blacksquare$
:::
`,a={};export{a as figures,n as rawExerciseMarkdown,$ as rawMarkdown};
