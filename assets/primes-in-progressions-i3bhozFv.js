const $=`# 第<!--chnum:primes-in-progressions-->47<!--/chnum-->章 ディリクレの算術級数定理と素数密度——有限打切りと二つの極限

前章（<!--ref:l1-nonvanishing#prop-46-1|第{n}章 §{n}.3 命題 {n}.1-->[第46章 §46.3 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref--> (2)）ですべての非主ディリクレ指標$\\chi \\ne \\chi_0 \\bmod q$に対して$L(1, \\chi) \\ne 0$が証明された。これにより、<!--ref:dirichlet-l-continuation#lem-45-2|第{n}章 §{n}.4 補題 {n}.2-->[第45章 §45.4 補題 45.2](./ch45-dirichlet-l-and-prime-sums.md#lem-45-2)<!--/ref--> (1)に残されていた唯一の仮定が外れ、実数$s \\in (1, 2]$の指標平均において非主指標の寄与はすべて$O_q(1)$に収まることが確定した。

では、この結果から**ディリクレの算術級数定理**をどう導き出せるだろうか。正の整数$q \\in \\mathbb{N}$と整数$a \\in \\mathbb{Z}$に対し、初項$a$・公差$q$の算術級数$a, a + q, a + 2q, \\dots$（より広く合同類$p \\equiv a \\pmod q$）に素数が無数に含まれるかを問う前に、まず公約数$\\gcd(a, q)$の条件を確かめておこう。たとえば$q = 4,\\ a = 2$では数列$2, 6, 10, 14, \\dots$の項がすべて$2$の倍数になり、素数は$2$の$1$個だけに限られる。また$q = 6,\\ a = 4$では$4, 10, 16, 22, \\dots$がすべて$2$より大きい偶数となるため、素数は$1$個も含まれない。

したがって素数が無数に存在するためには**$\\gcd(a, q) = 1$**が不可欠である（$q = 1$では任意の$a$で$\\gcd(a, 1) = 1$となり素数全体の無限性に帰着する）。$\\gcd(a, q) = 1$のとき、実数$s \\to 1+$の解析から素数の無限性だけでなく**素数逆数和の発散**やどのような「割合」までが確定するのだろうか。素数が無数と分かってもなお逆数和の発散まで証明しておくのは、後の<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の章末余白コラムのように、避けたい「悪い素数$d$」の逆数和が有限ならそれらを除いても無数に残る、という議論でその強さが活きるからである。また重み$p^{-s}$を付けた素数和の比率（個数比をとる素数全体に対する相対自然密度とは区別する）では、素数を有限の上限$N$で打ち切った実測値に依然として偏りが残るのに、なぜ$s \\to 1+$と$N \\to \\infty$の極限を入れ替えても同じ割合$\\frac{1}{\\varphi(q)}$に一致するのか——これらを<!--ref:primes-in-progressions#sec-47-1|§{n}.1-->[§47.1](#sec-47-1)<!--/ref-->と<!--ref:primes-in-progressions#sec-47-2|§{n}.2-->[§47.2](#sec-47-2)<!--/ref-->で解き明かす。

---

<a id="sec-47-1"></a>
## §47.1 算術級数定理とディリクレ密度

::: prereq
### 素数の定義と素数定理 | <!--ref:preface#def-1-1|{label} §{n}.1 定義 {n}.1-->[第1章 §1.1 定義 1.1](./ch01-preface.md#def-1-1)<!--/ref-->・<!--ref:pnt#thm-30-2|第{n}章 §{n}.3 定理 {n}.2-->[第30章 §30.3 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->
素数の集合$\\mathcal{P}$、計数関数$\\pi(x)$、および素数定理$\\pi(x) \\sim \\frac{x}{\\log x}$。

### ディリクレ$L$関数の収束と主指標の留数 | <!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->
非主指標に対する$L(1, \\chi) = \\sum_{n=1}^\\infty \\frac{\\chi(n)}{n}$の収束、および主指標の$\\lim_{s \\to 1}(s - 1)L(s, \\chi_0) = \\frac{\\varphi(q)}{q}$。

### 素数和の指標平均・局所対数・非消滅 | <!--ref:dirichlet-l-continuation#prop-45-2|第{n}章 §{n}.3 命題 {n}.2-->[第45章 §45.3 命題 45.2](./ch45-dirichlet-l-and-prime-sums.md#prop-45-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#lem-45-2|§{n}.4 補題 {n}.2-->[§45.4 補題 45.2](./ch45-dirichlet-l-and-prime-sums.md#lem-45-2)<!--/ref-->・<!--ref:l1-nonvanishing#prop-46-1|第{n}章 §{n}.3 命題 {n}.1-->[第46章 §46.3 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->
$\\operatorname{Re}(s) > 1$上の素数和指標分解、$L(1, \\chi) \\ne 0$（すべての$\\chi \\ne \\chi_0$）のもとでの$s \\in (1, 2]$有界性、および主指標$\\chi_0$の$\\log\\frac{1}{s - 1} + O_q(1)$挙動。
:::

これでディリクレの算術級数定理を完結させる道具がすべて揃った。あわせて本節では、素数部分集合の「割合」を測る$2$つの尺度——**ディリクレ密度**と**自然密度**——の違いを厳密に定式化する。

素数の集合$\\mathcal{P}$の部分集合$\\mathcal{A} \\subset \\mathcal{P}$について、「素数全体の中で$\\mathcal{A}$がどの程度の割合を占めるか」を測る素朴な方法は、$x$以下の個数比$\\frac{\\#\\{p \\in \\mathcal{A} : p \\le x\\}}{\\pi(x)}$の極限をとることである。一方、実数$s \\to 1+$の解析的極限で得られるのは素数に重み$p^{-s}$を付けた比率である。この$2$つは名称が似ていても論理的に同値ではないため、最初から明確に区別して定義しよう。

<a id="def-47-1"></a>
> **定義 47.1（ディリクレ密度と素数全体に対する相対自然密度）**
> 素数全体の集合$\\mathcal{P}$の部分集合$\\mathcal{A} \\subset \\mathcal{P}$に対して、計数関数を$\\pi_{\\mathcal{A}}(x) := \\#\\{p \\in \\mathcal{A} : p \\le x\\}$と書く。とくに$q \\in \\mathbb{N}$と$a \\in \\mathbb{Z}$に対して
>
> $$
> \\begin{aligned}
> \\mathcal{P}(q, a) &:= \\{p \\in \\mathcal{P} : p \\equiv a \\pmod q\\}, \\\\
> \\pi(x; q, a) &:= \\pi_{\\mathcal{P}(q, a)}(x)
> \\end{aligned}
> $$
>
> と定める。
>
> 1. **ディリクレ密度**（Dirichlet density）：極限
>
>    $$
>    \\delta_{\\mathrm{D}}(\\mathcal{A}) := \\lim_{s \\to 1+} \\frac{\\displaystyle\\sum_{p \\in \\mathcal{A}} \\frac{1}{p^s}}{\\displaystyle\\sum_{p \\in \\mathcal{P}} \\frac{1}{p^s}}
>    $$
>
>    が実数$s \\to 1+$のもとで存在するとき、その値を$\\mathcal{A}$の**ディリクレ密度**（または解析密度）という。
> 2. **素数全体に対する相対自然密度**（natural density in the primes）：極限
>
>    $$
>    \\delta_{\\mathrm{nat}}(\\mathcal{A}) := \\lim_{x \\to \\infty} \\frac{\\pi_{\\mathcal{A}}(x)}{\\pi(x)}
>    $$
>
>    が存在するとき、その値を$\\mathcal{A}$の**相対自然密度**（または素数全体に対する自然密度）という（自然数全体$\\mathbb{N}$に対する自然密度$\\lim_{x\\to\\infty} \\frac{\\pi_{\\mathcal{A}}(x)}{x}$は素数定理$\\pi(x) \\sim \\frac{x}{\\log x}$より常に$0$になるため、素数の部分集合の比率比較には$\\pi(x)$を分母にとる）。

ここで注意すべき点が$2$つある。第$1$に、分母の$\\sum_{p \\in \\mathcal{P}} p^{-s}$は<!--ref:dirichlet-l-continuation#prop-45-2|第{n}章 命題 {n}.2-->[第45章 命題 45.2](./ch45-dirichlet-l-and-prime-sums.md#prop-45-2)<!--/ref--> (1)と<!--ref:dirichlet-l-continuation#lem-45-2|第{n}章 補題 {n}.2-->[第45章 補題 45.2](./ch45-dirichlet-l-and-prime-sums.md#lem-45-2)<!--/ref--> (2)を$q = 1$に適用することで実数$s \\in (1, 2]$上で$\\sum_{p \\in \\mathcal{P}} p^{-s} = \\log\\frac{1}{s - 1} + O(1)$を満たすため、ディリクレ密度の定義式は極限$\\lim_{s \\to 1+}\\frac{\\sum_{p \\in \\mathcal{A}} p^{-s}}{\\log\\frac{1}{s - 1}}$に等しい。

第$2$に、相対自然密度$\\delta_{\\mathrm{nat}}(\\mathcal{A})$が存在すればアーベルの部分和分によってディリクレ密度$\\delta_{\\mathrm{D}}(\\mathcal{A})$も存在して同じ値に一致するが、逆の主張は一般には成り立たない<!--mn:mn-47-1-->（具体的な反例構成と片側含意の証明は<!--ex:primes-in-progressions#exr-47-2|問題 {n}.2-->[問題 47.2](../exercises/ex47.md#exr-47-2)<!--/ex-->で扱う）。さらに、本章の実数$s \\to 1+$の解析だけから従うのは**ディリクレ密度**$\\delta_{\\mathrm{D}}(\\mathcal{P}(q, a)) = \\frac{1}{\\varphi(q)}$までであり、相対自然密度$\\lim_{x\\to\\infty}\\frac{\\pi(x; q, a)}{\\pi(x)} = \\frac{1}{\\varphi(q)}$（算術級数の素数定理）を証明するには、たとえば直線$\\operatorname{Re}(s) = 1$全体で主指標の極を除く無零点性$L(1 + it, \\chi) \\ne 0$（<!--ref:l1-nonvanishing#thm-46-2|第{n}章 §{n}.4 定理 {n}.2-->[第46章 §46.4 定理 46.2](./ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-2)<!--/ref--> (2)）とさらなる複素積分解析が別途必要になる。

::: margin mn-47-1 | 密度概念の包含関係 | 逆の主張は一般には成り立たない
ディリクレ密度は$s \\to 1+$における重み$p^{-s}$の平均をとるため、素数計数比$\\pi_{\\mathcal{A}}(x)/\\pi(x)$が対数スケール$\\log x$に沿ってゆっくり振動して極限を持たない集合に対しても収束して値を返すことがあります。したがってディリクレ密度の存在は相対自然密度の存在より真に弱い条件です。
:::

それでは、**ペーター・グスタフ・ディリクレ**（Peter Gustav Lejeune Dirichlet）の算術級数定理を次の定理として定式化し、証明しよう。

<a id="thm-47-1"></a>
> **定理 47.1（ディリクレの算術級数定理とディリクレ密度）**
> $q \\in \\mathbb{N}$、$a \\in \\mathbb{Z}$とする。
>
> 1. **互いに素の必要性（$\\gcd(a, q) > 1$の場合）**
>    $d := \\gcd(a, q) > 1$のとき、$\\mathcal{P}(q, a)$は高々$1$個の素数しか含まない（$d$が素数かつ$d \\equiv a \\pmod q$のとき$\\mathcal{P}(q, a) = \\{d\\}$、それ以外のときは$\\mathcal{P}(q, a) = \\emptyset$である）。とくに算術級数$p \\equiv a \\pmod q$に素数が無数に存在するためには$\\gcd(a, q) = 1$が必要である。
> 2. **実数$s \\in (1, 2]$における素数和の漸近展開（$\\gcd(a, q) = 1$の場合）**
>    $\\gcd(a, q) = 1$のとき、すべての実数$s \\in (1, 2]$に対して
>
>    $$
>    \\begin{aligned}
>    \\sum_{\\substack{p \\in \\mathcal{P} \\\\ p \\equiv a \\pmod q}} \\frac{1}{p^s}
>    &= \\frac{1}{\\varphi(q)}\\log\\frac{1}{s - 1} + O_q(1), \\\\
>    \\sum_{\\substack{p \\in \\mathcal{P} \\\\ p \\equiv a \\pmod q}} \\frac{\\log p}{p^s}
>    &= \\frac{1}{\\varphi(q)(s - 1)} + O_q(1)
>    \\end{aligned}
>    $$
>
>    が成り立つ。
> 3. **素数逆数和の発散・素数の無限性・ディリクレ密度**
>    $\\gcd(a, q) = 1$のとき、
>
>    $$
>    \\sum_{\\substack{p \\in \\mathcal{P} \\\\ p \\equiv a \\pmod q}} \\frac{1}{p} = +\\infty
>    $$
>
>    が成り立ち、とくに$p \\equiv a \\pmod q$を満たす素数$p$は無数に存在する。さらに$\\mathcal{P}(q, a)$のディリクレ密度が存在し、
>
>    $$
>    \\begin{aligned}
>    \\delta_{\\mathrm{D}}\\bigl(\\mathcal{P}(q, a)\\bigr)
>    &= \\lim_{s \\to 1+} \\frac{\\displaystyle\\sum_{\\substack{p \\in \\mathcal{P} \\\\ p \\equiv a \\pmod q}} \\frac{1}{p^s}}{\\displaystyle\\sum_{p \\in \\mathcal{P}} \\frac{1}{p^s}} \\\\
>    &= \\lim_{s \\to 1+} \\frac{\\displaystyle\\sum_{\\substack{p \\in \\mathcal{P} \\\\ p \\equiv a \\pmod q}} \\frac{1}{p^s}}{\\displaystyle\\sum_{\\substack{p \\in \\mathcal{P} \\\\ p \\nmid q}} \\frac{1}{p^s}}
>    = \\frac{1}{\\varphi(q)}
>    \\end{aligned}
>    $$
>
>    が成り立つ。すなわち、法$q$と互いに素な$\\varphi(q)$個の既約剰余類はすべて等しいディリクレ密度$\\frac{1}{\\varphi(q)}$を持つ。

**証明.** **(1)** $d := \\gcd(a, q) > 1$とし、$p \\in \\mathcal{P}(q, a)$とする。ある整数$k \\in \\mathbb{Z}$が存在して$p = a + kq$と書けるが、$d \\mid a$かつ$d \\mid q$であるから$d \\mid p$となる。$p$は素数で$d > 1$であるから$p = d$に限られる。このとき$d$が素数であっても、たとえば$q = 6,\\ a = 4$では$d = 2$は素数であるのに$2 \\not\\equiv 4 \\pmod 6$ゆえ$\\mathcal{P}(6, 4) = \\emptyset$となる。したがって$d$が素数かつ$d \\equiv a \\pmod q$を満たす場合に限って$\\mathcal{P}(q, a) = \\{d\\}$、それ以外のときは$\\mathcal{P}(q, a) = \\emptyset$となり、いずれの場合も$\\#\\mathcal{P}(q, a) \\le 1$である。

**(2)** $\\gcd(a, q) = 1$とし、実数$s \\in (1, 2]$を任意にとる。まず<!--ref:dirichlet-l-continuation#prop-45-2|第{n}章 命題 {n}.2-->[第45章 命題 45.2](./ch45-dirichlet-l-and-prime-sums.md#prop-45-2)<!--/ref--> (1)の右辺を主指標$\\chi_0$と非主指標$\\chi \\ne \\chi_0$に分離する（$q = 1$のときは非主指標の和は空和$0$と解釈する）。$\\overline{\\chi_0(a)} = 1$であるから、

$$
\\begin{aligned}
&\\sum_{\\substack{p \\in \\mathcal{P} \\\\ p \\equiv a \\pmod q}} \\frac{1}{p^s} \\\\
&\\quad = \\frac{1}{\\varphi(q)}\\log L(s, \\chi_0) \\\\
&\\qquad + \\frac{1}{\\varphi(q)}\\sum_{\\substack{\\chi \\bmod q \\\\ \\chi \\ne \\chi_0}} \\overline{\\chi(a)}\\log L(s, \\chi) \\\\
&\\qquad - R_{\\log}(s; q, a)
\\end{aligned}
$$

となる。主指標項は<!--ref:dirichlet-l-continuation#lem-45-2|第{n}章 補題 {n}.2-->[第45章 補題 45.2](./ch45-dirichlet-l-and-prime-sums.md#lem-45-2)<!--/ref--> (2)より$\\frac{1}{\\varphi(q)}\\log\\frac{1}{s - 1} + O_q(1)$である。各非主指標$\\chi \\ne \\chi_0$については、<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref--> (2)により$L(1, \\chi) \\ne 0$が成り立つため、<!--ref:dirichlet-l-continuation#lem-45-2|第{n}章 補題 {n}.2-->[第45章 補題 45.2](./ch45-dirichlet-l-and-prime-sums.md#lem-45-2)<!--/ref--> (1)が適用でき、$s \\in (1, 2]$上で$\\log L(s, \\chi) = O_{q, \\chi}(1)$となる。さらに$\\chi$の個数$\\varphi(q) - 1$は$q$のみに依存する有限個であり、また<!--ref:dirichlet-l-continuation#prop-45-2|第{n}章 命題 {n}.2-->[第45章 命題 45.2](./ch45-dirichlet-l-and-prime-sums.md#prop-45-2)<!--/ref--> (1)より$\\lvert R_{\\log}(s; q, a)\\rvert \\le 1$であるため、これら非主指標と誤差の総和は$O_q(1)$に収まる。よって第$1$式が成り立つ。

第$2$式も全く同様に、<!--ref:dirichlet-l-continuation#prop-45-2|第{n}章 命題 {n}.2-->[第45章 命題 45.2](./ch45-dirichlet-l-and-prime-sums.md#prop-45-2)<!--/ref--> (2)で主指標と非主指標を分け、<!--ref:dirichlet-l-continuation#lem-45-2|第{n}章 補題 {n}.2-->[第45章 補題 45.2](./ch45-dirichlet-l-and-prime-sums.md#lem-45-2)<!--/ref--> (2)の$-\\frac{L'(s, \\chi_0)}{L(s, \\chi_0)} = \\frac{1}{s - 1} + O_q(1)$、<!--ref:dirichlet-l-continuation#lem-45-2|第{n}章 補題 {n}.2-->[第45章 補題 45.2](./ch45-dirichlet-l-and-prime-sums.md#lem-45-2)<!--/ref--> (1)の$-\\frac{L'(s, \\chi)}{L(s, \\chi)} = O_{q, \\chi}(1)$（$L(1, \\chi) \\ne 0$による）、および$\\lvert R_{\\mathrm{dlog}}(s; q, a)\\rvert \\le 8$を組み合わせれば、$s \\in (1, 2]$上で$\\frac{1}{\\varphi(q)(s - 1)} + O_q(1)$が得られる。

**(3)** ここでは**(2)の第$1$式（対数形式）**を用いる。もし仮に$\\sum_{p \\in \\mathcal{P}(q, a)} \\frac{1}{p} < \\infty$であったと仮定しよう。すると任意の実数$s \\in (1, 2]$に対して$p^{-s} \\le p^{-1}$が成り立つため、

$$
\\sum_{\\substack{p \\in \\mathcal{P} \\\\ p \\equiv a \\pmod q}} \\frac{1}{p^s}
\\le \\sum_{\\substack{p \\in \\mathcal{P} \\\\ p \\equiv a \\pmod q}} \\frac{1}{p} < \\infty
$$

となり、左辺は$s \\in (1, 2]$全体で上に有界になる。ところが(2)の第$1$式より、$s \\to 1+$で$\\frac{1}{\\varphi(q)}\\log\\frac{1}{s - 1} + O_q(1) \\to +\\infty$となるため矛盾する。したがって$\\sum_{p \\in \\mathcal{P}(q, a)} \\frac{1}{p} = +\\infty$であり、とくに和の項数が有限であることはできないから、$\\mathcal{P}(q, a)$は無限集合である。

次にディリクレ密度を求める。(2)の第$1$式を$q = 1,\\ a = 1$に適用すると、実数$s \\in (1, 2]$上で

$$
\\sum_{p \\in \\mathcal{P}} \\frac{1}{p^s} = \\log\\frac{1}{s - 1} + O(1)
$$

が成り立つ。これと(2)の第$1$式から、$1 < s < 2$のとき$\\log\\frac{1}{s - 1} > 0$で分子・分母を割ることができ、$s \\to 1+$で

$$
\\begin{aligned}
\\frac{\\displaystyle\\sum_{p \\equiv a \\pmod q} \\frac{1}{p^s}}{\\displaystyle\\sum_{p \\in \\mathcal{P}} \\frac{1}{p^s}}
&= \\frac{\\frac{1}{\\varphi(q)}\\log\\frac{1}{s - 1} + O_q(1)}{\\log\\frac{1}{s - 1} + O(1)} \\\\
&= \\frac{\\frac{1}{\\varphi(q)} + \\frac{O_q(1)}{\\log\\frac{1}{s - 1}}}{1 + \\frac{O(1)}{\\log\\frac{1}{s - 1}}}
\\xrightarrow{s \\to 1+} \\frac{1}{\\varphi(q)}
\\end{aligned}
$$

を得る。また$q$を割り切る素数$p \\mid q$の個数は有限であるため、$0 \\le \\sum_{p \\mid q} p^{-s} \\le \\sum_{p \\mid q} 1 = O_q(1)$であり、$\\sum_{p \\nmid q} p^{-s} = \\log\\frac{1}{s - 1} + O_q(1)$が成り立つ。よって分母を$p \\nmid q$に限った比も同じく$\\frac{1}{\\varphi(q)}$へ収束する。$\\blacksquare$

なお$\\gcd(a, q) > 1$の非互いに素な合同類では、<!--ref:primes-in-progressions#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref--> (1)より$\\#\\mathcal{P}(q, a) \\le 1$であるため、相対自然密度もディリクレ密度もともに$0$である。一方、$\\gcd(a, q) = 1$の既約剰余類では単に素数が無限個存在するだけでなく、**素数逆数和が発散する**（$\\sum_{p \\in \\mathcal{P}(q, a)} \\frac{1}{p} = +\\infty$）というはるかに強い性質が得られた（平方数全体のように無限個あっても逆数和$\\sum_{m=1}^\\infty m^{-2} = \\frac{\\pi^2}{6} < \\infty$が収束する集合とは決定的に異なる）。この発散は後に<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->で、例外的な「悪い素数」を除いても指定剰余類に良い素数が残ることを示す土台として再び効いてくる。

他方、既約剰余類でディリクレ密度$\\frac{1}{\\varphi(q)}$が無限級数の極限$s \\to 1+$として確定したのに対し、素数を有限の上限$N$で打ち切ったときの重み付き比率や、$s \\to 1+$と$N \\to \\infty$の順序を入れ替えた極限がどう振る舞うかは自明ではない。次節で具体例と漸近評価によってこれを確かめよう。

---

<a id="sec-47-2"></a>
## §47.2 有限の打切りと二つの極限

::: prereq
### アーベルの部分和分 | <!--ref:arithmetic-abel#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->
部分和関数$A(x) = \\sum_{1 \\le n \\le x} a_n$と$f \\in C^1([y, x])$（$0 \\le y < x$）に対する部分和分公式$\\sum_{y < n \\le x} a_n f(n) = A(x)f(x) - A(y)f(y) - \\int_y^x A(t)f'(t)\\,dt$。

### チェビシェフの上界とメルテンスの初等評価 | <!--ref:prime-map#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->・<!--ref:prime-map#thm-3-3|§{n}.3 定理 {n}.3-->[§3.3 定理 3.3](./ch03-chebyshev-and-prime-error.md#thm-3-3)<!--/ref-->
すべての$x \\ge 2$に対する$\\pi(x) \\ll \\frac{x}{\\log x}$、$\\sum_{p \\le x}\\frac{\\log p}{p} = \\log x + O(1)$、および$\\sum_{p \\le x}\\frac{1}{p} = \\log\\log x + B_{\\mathrm{M}} + O(1/\\log x)$。

### 法$4$・法$3$の素数レースと非主指標の級数収束 | <!--ref:dirichlet-characters#sec-44-2|第{n}章 §{n}.2-->[第44章 §44.2](./ch44-dirichlet-characters-and-l-functions.md#sec-44-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->
法$q \\in \\{4, 3\\}$における$p \\equiv \\pm 1 \\pmod q$の素数計数比較、および非主指標$\\chi \\ne \\chi_0$に対する級数$L(1, \\chi) = \\sum_{n=1}^\\infty \\frac{\\chi(n)}{n}$の収束。

### 実非主指標の正値性と算術級数定理 | <!--ref:l1-nonvanishing#prop-46-1|第{n}章 §{n}.3 命題 {n}.1-->[第46章 §46.3 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->・<!--ref:primes-in-progressions#thm-47-1|§{n}.1 定理 {n}.1-->[§47.1 定理 47.1](#thm-47-1)<!--/ref-->
実非主指標に対する$L(1, \\chi) > 0$、および$\\gcd(a, q) = 1$・実数$s \\in (1, 2]$に対する$\\sum_{p \\equiv a \\pmod q} p^{-s} = \\frac{1}{\\varphi(q)}\\log\\frac{1}{s - 1} + O_q(1)$とディリクレ密度$\\frac{1}{\\varphi(q)}$。
:::

ここで<!--ref:dirichlet-characters#sec-44-2|第{n}章 §{n}.2-->[第44章 §44.2](./ch44-dirichlet-characters-and-l-functions.md#sec-44-2)<!--/ref-->の素数レースとも直結する法$q = 4$および$q = 3$の場合を手がかりに、素数の切断上限$N$と実変数$s \\to 1+$の$2$つの極限がどう関わるかを調べよう。

法$q = 4$の実非主指標$\\chi_4$（$\\chi_4(1) = 1,\\ \\chi_4(3) = -1$、偶数で$0$）と法$q = 3$の実非主指標$\\chi_3$（$\\chi_3(1) = 1,\\ \\chi_3(2) = -1$、$3$の倍数で$0$）の$s = 1$における値は、<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 定理 {n}.1-->[第45章 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)で収束が保証された級数の周期部分和を$\\frac{1}{n} = \\int_0^1 x^{n-1}\\,dx$で積分表示するだけで厳密に求まる。各$K \\in \\mathbb{N}$に対して有限等比級数の和公式を用いると、

$$
\\begin{aligned}
\\sum_{n=1}^{4K}\\frac{\\chi_4(n)}{n}
&= \\int_0^1 \\sum_{j=0}^{2K-1}(-x^2)^j\\,dx \\\\
&= \\int_0^1 \\frac{dx}{1 + x^2} - \\int_0^1 \\frac{x^{4K}}{1 + x^2}\\,dx, \\\\
\\sum_{n=1}^{3K}\\frac{\\chi_3(n)}{n}
&= \\int_0^1 \\sum_{j=0}^{K-1}(1 - x)x^{3j}\\,dx \\\\
&= \\int_0^1 \\frac{dx}{1 + x + x^2} - \\int_0^1 \\frac{x^{3K}}{1 + x + x^2}\\,dx
\\end{aligned}
$$

となる（$x \\in [0, 1)$で$\\frac{1 - x}{1 - x^3} = \\frac{1}{1 + x + x^2}$であり、端点$x = 1$の値を変えても積分値は変わらない）。2つの非負な残余積分は（$x \\in [0, 1]$で分母が$1$以上ゆえ）それぞれ$\\frac{1}{4K + 1}$以下、$\\frac{1}{3K + 1}$以下となって$K \\to \\infty$で$0$に消え、平方完成$1 + x + x^2 = (x + \\frac{1}{2})^2 + \\frac{3}{4}$と$\\arctan$の積分公式から

$$
\\begin{aligned}
L(1, \\chi_4)
&= \\int_0^1 \\frac{dx}{1 + x^2} = \\frac{\\pi}{4} \\approx 0.785398, \\\\
L(1, \\chi_3)
&= \\int_0^1 \\frac{dx}{1 + x + x^2} = \\frac{\\pi}{3\\sqrt{3}} \\approx 0.604600
\\end{aligned}
$$

が得られる（いずれも正値であり、<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref--> (1)の実例になっている；対数微分の積分表示は<!--ex:dirichlet-l-continuation#exr-45-1|第{n}章 問題 {n}.1-->[第45章 問題 45.1](../exercises/ex45.md#exr-45-1)<!--/ex-->で扱う）。またこの$2$つの指標$(q, \\chi) \\in \\{(4, \\chi_4), (3, \\chi_3)\\}$については、実数$s \\ge 1$に対し無限級数$\\sum_{n=1}^\\infty \\chi(n)n^{-s}$の非零項を順に並べたものが絶対値単調減少の交代級数となり、$K$周期部分和$S_{qK}(s, \\chi) := \\sum_{n=1}^{qK}\\chi(n)n^{-s}$の直後の非零項が$+(qK + 1)^{-s}$であるから、打切り誤差は$0 < L(s, \\chi) - S_{qK}(s, \\chi) \\le (qK + 1)^{-s}$で抑えられる。

次に、素数の**切断上限**（cutoff）を表す自然数$N \\in \\mathbb{N}$と**実変数**$s \\ge 1$を導入する。一般の法$q \\in \\mathbb{N}$と$\\gcd(a, q) = 1$を満たす合同類$a \\in \\mathbb{Z}$に対し、$N$以下の合同類$a \\pmod q$の素数に重み$p^{-s}$を付けた有限和を

$$
W_a(s; q, N) := \\sum_{\\substack{p \\le N \\\\ p \\equiv a \\pmod q}} \\frac{1}{p^s}
$$

と定め、分母$\\sum_{p \\le N,\\, p \\nmid q} p^{-s} > 0$となる$N$に対して既約剰余類全体の素数重み和に占める比率を

$$
R_a(s; q, N) := \\frac{W_a(s; q, N)}{\\displaystyle\\sum_{\\substack{p \\le N \\\\ p \\nmid q}} \\frac{1}{p^s}}
$$

と定義する。

とくに$q \\in \\{4, 3\\}$のとき、$\\varphi(q) = 2$であり$p \\nmid q$の素数は$p \\equiv q - 1 \\equiv -1 \\pmod q$と$p \\equiv 1 \\pmod q$の$2$類に分かれる。ここで$q = 4$では$p = 2 \\mid 4$が除外されるため$N = 2$では分母が$0$になるが、**切断上限を整数$N \\ge 3$**にとれば、$q = 4$では最小の奇素数$p = 3$、$q = 3$では最小の素数$p = 2$が和に含まれるため、任意の実数$s \\ge 1$で分母は厳密に正となる。そこで法$q \\in \\{4, 3\\}$を固定したときの略記として、**$N \\ge 3$と実数$s \\ge 1$**に対して各類の重み和と比率を

$$
\\begin{aligned}
W_-(s; N) &:= \\sum_{\\substack{p \\le N \\\\ p \\equiv -1 \\pmod q}} \\frac{1}{p^s}, \\\\
W_+(s; N) &:= \\sum_{\\substack{p \\le N \\\\ p \\equiv 1 \\pmod q}} \\frac{1}{p^s}, \\\\
R_-(s; N) &:= \\frac{W_-(s; N)}{W_-(s; N) + W_+(s; N)}, \\\\
R_+(s; N) &:= \\frac{W_+(s; N)}{W_-(s; N) + W_+(s; N)}
\\end{aligned}
$$

と定める（分母$W_-(s; N) + W_+(s; N) = \\sum_{p \\le N,\\, p \\nmid q} p^{-s} > 0$は$q = 4$なら$3$以上の奇素数のみの和である）。

$q = 4,\\ N = 100000$の実例を見ると、$3 \\le p \\le 100000$の奇素数は$p \\equiv 1 \\pmod 4$が$4783$個、$p \\equiv 3 \\pmod 4$が$4808$個あり、単純な個数比では$-1$類は約$50.13\\%$である。ところが重み$p^{-s}$を付けて$s = 1.0001$で計算すると、$R_-(1.0001; N)$は$N = 100, 1000, 10000, 100000$の順に約$0.62225,\\ 0.59812,\\ 0.58415,\\ 0.57590$となり、$N = 100000$でも$\\frac{1}{2}$との差が約$+0.0759$残る。有限の$N = 100000$を固定して先に$s \\downarrow 1$とした値$R_-(1; 100000)$も丸め近似値$0.57587354$（約$57.59\\%$）に留まって、この$N$では$\\frac{1}{2}$にならない<!--mn:mn-47-2-->。

::: margin mn-47-2 | 有限打切りで偏りが残る理由 | この$N$では$\\frac{1}{2}$にならない
同じ$q = 4,\\ N = 100000,\\ s = 1$の計算では、全奇素数の逆数和$W_-(1; 100000) + W_+(1; 100000) \\approx 2.20527218$、$-1$類の逆数和$W_-(1; 100000) \\approx 1.26995790$であり、最小の奇素数$p = 3 \\equiv -1 \\pmod 4$の項$\\frac{1}{3}$だけで全奇素数の逆数和の約$15.12\\%$を占めています。この有限例で試しに$p = 3$の寄与$\\frac{1}{3}$を分子と分母から除いてみると、比率は約$0.57587354$から約$0.50034998$へ変わります。なお、これは$q = 4,\\ N = 100000,\\ s = 1$における先頭項の影響を見る有限例の比較であり、一般の法や上限で先頭項を除けば常に極限値に近づくとは限りません。
:::

なぜこうなるのか。<!--ref:primes-in-progressions#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref--> (3)のディリクレ密度$\\frac{1}{\\varphi(q)}$（$q \\in \\{3, 4\\}$では$\\frac{1}{2}$）は、各類$a$に対して**先に$N \\to \\infty$**をとって無限級数を作ったあとで**$s \\to 1+$**をとる反復極限

$$
\\lim_{s \\to 1+}\\left(\\lim_{N \\to \\infty} R_a(s; q, N)\\right) = \\frac{1}{\\varphi(q)}
$$

によって定まる。では順序を逆にして、有限の$N$を固定したまま先に$s \\to 1+$をとって$R_a(1; q, N)$を作り、後から$N \\to \\infty$をとる逆順の反復極限はどうなるだろうか。実は相対自然密度の存在をまったく使わずに、<!--ref:primes-in-progressions#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref--> (2)とチェビシェフ・メルテンス評価だけから各合同類の逆数部分和の評価と逆順極限の一致を証明できる。

<a id="prop-47-1"></a>
> **命題 47.1（算術級数の素数逆数部分和と逆順の反復極限）**
> $q \\in \\mathbb{N}$とし、$a \\in \\mathbb{Z}$は$\\gcd(a, q) = 1$を満たすとする。
>
> 1. **算術級数の素数逆数部分和の漸近評価**
>    すべての実数$N \\ge 3$に対して、
>
>    $$
>    \\sum_{\\substack{p \\le N \\\\ p \\equiv a \\pmod q}} \\frac{1}{p}
>    = \\frac{1}{\\varphi(q)}\\log\\log N + O_q(1)
>    $$
>
>    が成り立つ。
> 2. **逆順の反復極限の一致**
>    $s \\to 1+$を先にとり後から$N \\to \\infty$をとる反復極限も存在し、ディリクレ密度に一致する：
>
>    $$
>    \\begin{aligned}
>    \\lim_{N \\to \\infty}\\left(\\lim_{s \\to 1+} R_a(s; q, N)\\right)
>    &= \\lim_{N \\to \\infty} \\frac{\\displaystyle\\sum_{\\substack{p \\le N \\\\ p \\equiv a \\pmod q}} \\frac{1}{p}}{\\displaystyle\\sum_{\\substack{p \\le N \\\\ p \\nmid q}} \\frac{1}{p}} \\\\
>    &= \\frac{1}{\\varphi(q)}.
>    \\end{aligned}
>    $$
>
>    とくに$q \\in \\{4, 3\\}$（$\\varphi(q) = 2$）では$\\lim_{N \\to \\infty}\\lim_{s \\to 1+} R_\\pm(s; N) = \\lim_{s \\to 1+}\\lim_{N \\to \\infty} R_\\pm(s; N) = \\frac{1}{2}$が成り立つ。

**証明.** **(1)** 実数$N \\ge 3$を任意にとり、$\\delta := \\frac{1}{\\log N}$および$s := 1 + \\delta$とおく。$N \\ge 3 > e$より$\\log N > 1$であるから$0 < \\delta < 1$、したがって$s = 1 + \\delta \\in (1, 2)$となり<!--ref:primes-in-progressions#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref--> (2)を適用できる。

和の差を$p \\le N$の項と$p > N$の尾部に分けると、

$$
\\begin{aligned}
&\\sum_{\\substack{p \\le N \\\\ p \\equiv a \\pmod q}} \\frac{1}{p}
- \\sum_{\\substack{p \\in \\mathcal{P} \\\\ p \\equiv a \\pmod q}} \\frac{1}{p^{1 + \\delta}} \\\\
&\\quad = \\sum_{\\substack{p \\le N \\\\ p \\equiv a \\pmod q}} \\frac{1 - p^{-\\delta}}{p}
- \\sum_{\\substack{p > N \\\\ p \\equiv a \\pmod q}} \\frac{1}{p^{1 + \\delta}}
\\end{aligned}
$$

が成り立つ。

まず$p \\le N$の重み差を評価する。任意の実数$y \\ge 0$に対して$1 - e^{-y} \\le y$が成り立つため（$g(y) := y - 1 + e^{-y}$は$g(0) = 0$かつ$g'(y) = 1 - e^{-y} \\ge 0$）、$y = \\delta\\log p > 0$へ適用すれば$0 < 1 - p^{-\\delta} = 1 - e^{-\\delta\\log p} \\le \\delta\\log p$を得る。和の範囲を全素数$p \\le N$へ広げ、メルテンスの評価（<!--ref:prime-map#thm-3-3|第{n}章 §{n}.3 定理 {n}.3-->[第3章 §3.3 定理 3.3](./ch03-chebyshev-and-prime-error.md#thm-3-3)<!--/ref--> (1)）を適用すると、

$$
\\begin{aligned}
0 \\le \\sum_{\\substack{p \\le N \\\\ p \\equiv a \\pmod q}} \\frac{1 - p^{-\\delta}}{p}
&\\le \\delta\\sum_{p \\le N} \\frac{\\log p}{p} \\\\
&= \\frac{1}{\\log N}\\bigl(\\log N + O(1)\\bigr) \\\\
&= O(1)
\\end{aligned}
$$

となる。

次に$p > N$の尾部を評価する。非負項より和の範囲を全素数$p > N$へ広げ、$0 \\le \\sum_{p > N,\\, p \\equiv a \\pmod q} p^{-1 - \\delta} \\le \\sum_{p > N} p^{-1 - \\delta}$とする。任意の実数$M > N$に対し、素数の指示数列$a_n = \\mathbf{1}_{\\mathcal{P}}(n)$（部分和関数は$\\pi(t)$）と$f(t) = t^{-1 - \\delta} \\in C^1([N, M])$にアーベルの部分和分公式（<!--ref:arithmetic-abel#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (1)）を適用すると、

$$
\\begin{aligned}
\\sum_{N < p \\le M} \\frac{1}{p^{1 + \\delta}}
&= \\frac{\\pi(M)}{M^{1 + \\delta}} - \\frac{\\pi(N)}{N^{1 + \\delta}} \\\\
&\\qquad + (1 + \\delta)\\int_N^M \\frac{\\pi(t)}{t^{2 + \\delta}}\\,dt
\\end{aligned}
$$

が得られる。ここでチェビシェフの不等式（<!--ref:prime-map#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->）より絶対定数$C_2 > 0$が存在してすべての$t \\ge 2$で$\\pi(t) \\le C_2\\frac{t}{\\log t}$が成り立つ。$\\delta > 0$より$M \\to \\infty$のとき$0 \\le \\frac{\\pi(M)}{M^{1 + \\delta}} \\le \\frac{C_2}{M^\\delta \\log M} \\to 0$であり、また$-\\frac{\\pi(N)}{N^{1 + \\delta}} \\le 0$および$1 + \\delta < 2$（有界）である。よって$M \\to \\infty$の極限をとり、積分変数$u := \\delta\\log t = \\frac{\\log t}{\\log N}$（$t = N$で$u = 1$、$\\frac{dt}{t\\log t} = \\frac{du}{u}$、$t^{-\\delta} = e^{-u}$）へ置換すると、

$$
\\begin{aligned}
0 \\le \\sum_{p > N} \\frac{1}{p^{1 + \\delta}}
&\\le 2C_2 \\int_N^\\infty \\frac{dt}{t^{1 + \\delta}\\log t} \\\\
&= 2C_2 \\int_1^\\infty \\frac{e^{-u}}{u}\\,du \\\\
&\\le 2C_2 \\int_1^\\infty e^{-u}\\,du \\\\
&= \\frac{2C_2}{e} = O(1)
\\end{aligned}
$$

と抑えられる（$u \\ge 1$より$\\frac{e^{-u}}{u} \\le e^{-u}$）。

一方、<!--ref:primes-in-progressions#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref--> (2)の第$1$式に$s = 1 + \\delta \\in (1, 2)$を代入すると、$\\log\\frac{1}{s - 1} = \\log\\frac{1}{\\delta} = \\log\\log N$であるから

$$
\\sum_{\\substack{p \\in \\mathcal{P} \\\\ p \\equiv a \\pmod q}} \\frac{1}{p^{1 + \\delta}}
= \\frac{1}{\\varphi(q)}\\log\\log N + O_q(1)
$$

を得る。以上の$3$つの評価を元の差の等式にまとめれば、すべての$N \\ge 3$に対して

$$
\\sum_{\\substack{p \\le N \\\\ p \\equiv a \\pmod q}} \\frac{1}{p}
= \\frac{1}{\\varphi(q)}\\log\\log N + O_q(1)
$$

が証明される。

**(2)** 固定した$N \\ge 3$に対して（分母$\\sum_{p \\le N,\\, p \\nmid q} p^{-s} > 0$となる$N$では）、$R_a(s; q, N)$は有限個の連続関数$p^{-s}$の商であるから$s = 1$で連続であり、$\\lim_{s \\to 1+} R_a(s; q, N) = R_a(1; q, N)$が成り立つ。

分母については<!--ref:prime-map#thm-3-3|第{n}章 §{n}.3 定理 {n}.3-->[第3章 §3.3 定理 3.3](./ch03-chebyshev-and-prime-error.md#thm-3-3)<!--/ref--> (2)と$0 \\le \\sum_{p \\mid q,\\ p \\le N}\\frac{1}{p} = O_q(1)$より$\\sum_{p \\le N,\\, p \\nmid q} \\frac{1}{p} = \\log\\log N + O_q(1)$（とくに十分大きな$N$で正、$q \\in \\{4, 3\\}$ではすべての$N \\ge 3$で正）となる。これと(1)の分子をともに$\\log\\log N > 0$で割って$N \\to \\infty$をとれば、

$$
\\begin{aligned}
\\lim_{N \\to \\infty}\\left(\\lim_{s \\to 1+} R_a(s; q, N)\\right)
&= \\lim_{N \\to \\infty} \\frac{\\frac{1}{\\varphi(q)}\\log\\log N + O_q(1)}{\\log\\log N + O_q(1)} \\\\
&= \\frac{1}{\\varphi(q)}
\\end{aligned}
$$

が従う。$\\blacksquare$

ここで注意したいのは、<!--ref:primes-in-progressions#prop-47-1|命題 {n}.1-->[命題 47.1](#prop-47-1)<!--/ref-->の証明は相対自然密度$\\lim_{x \\to \\infty}\\frac{\\pi(x; q, a)}{\\pi(x)} = \\frac{1}{\\varphi(q)}$を前提とせず、<!--ref:primes-in-progressions#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref--> (2)（$s = 1 + \\frac{1}{\\log N}$）にチェビシェフ・メルテンス評価とアーベルの部分和分を組み合わせて成り立っている点である。また、(1)と分母の評価から十分大きな$N$に対して従う$\\bigl\\lvert R_a(1; q, N) - \\frac{1}{\\varphi(q)}\\bigr\\rvert = O_q\\bigl(\\frac{1}{\\log\\log N}\\bigr)$は、誤差の絶対値が$q$に依存する定数倍の$\\frac{1}{\\log\\log N}$以下で上から抑えられて$0$へ収束することを示す**上界**であり、減衰の下界や符号、特定の有限の$N$での具体的な差の大きさまで導くものではない。

先ほどの$q = 4,\\ N = 100000$の実例へ戻ると、素数の個数比では$-1$類が$4808 / (4783 + 4808) \\approx 50.13\\%$とすでに$\\frac{1}{2}$に近いのに対し、逆数重み比では$\\log\\log 100000 \\approx 2.44$と非常に緩やかにしか増えないために$R_-(1; 100000) \\approx 0.5759$と約$+0.076$の差が残った。本章の実軸$s \\to 1+$の解析はディリクレ密度$\\frac{1}{\\varphi(q)}$と逆数和の極限順序一致を無条件で確定させたが、証明前の見通しとして先を眺めると、固定した法$q$のもとで一般化リーマン予想（GRH）から重み付き素数冪和$\\psi(x; q, a) := \\sum_{n \\le x,\\, n \\equiv a \\pmod q}\\Lambda(n)$を主項$\\frac{x}{\\varphi(q)}$の周り$O_q(\\sqrt{x}\\log^2 x)$へ、また素数計数関数$\\pi(x; q, a)$を主項$\\frac{\\operatorname{Li}(x)}{\\varphi(q)}$の周り$O_q(\\sqrt{x}\\log x)$という平方根誤差まで絞るには（この$x = 100000$の素数レースには<!--ch:unconditional-consequences-->[第87章](./ch87-consequences-for-primes.md)<!--/ch-->で再び立ち返る）、複素平面の臨界帯$0 < \\operatorname{Re}(s) < 1$にある零点配置へ踏み込む必要がある。こうして第VIII部の正値性と算術級数の段階を閉じ、次部（第IX部、次章<!--ch:gauss-sums-functional-eq-->[第48章](./ch48-gauss-sums-and-functional-equation.md)<!--/ch-->以降）ではディリクレ$L$関数の対称性とGRHの帰着へと進む。

::: tip ここを覚えておこう（後の章への伏線）：$L(s, \\chi)$の関数等式と数体のゼータ分解
本章では実数軸上の極限$s \\to 1+$に絞って算術級数定理と素数逆数和の漸近評価を証明しました。さらに素数計数関数$\\pi(x; q, a)$の誤差項へ迫るには、複素平面全域における$L(s, \\chi)$の対称性や臨界帯の零点分布へ踏み込む必要があります。以降の章の予告として、次章（<!--ch:gauss-sums-functional-eq-->[第48章](./ch48-gauss-sums-and-functional-equation.md)<!--/ch-->）ではガウス和$G(\\chi)$を導入し、続く<!--ch:twisted-theta-functional-eq-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->で原始指標に対する$L(s, \\chi)$の関数等式を確立したうえで、<!--ch:dirichlet-grh..quadratic-twist-reduction-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->でディリクレ$L$関数の一般化リーマン予想（GRH）と二次ひねり素数和の片側帰着へ進みます。

さらに第X部（<!--ch:number-fields..hecke-l-functions-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->）では、<!--ref:l1-nonvanishing#sec-46-2|第{n}章 §{n}.2-->[第46章 §46.2](./ch46-nonvanishing-of-dirichlet-l-at-one.md#sec-46-2)<!--/ref-->で出会った畳み込み$\\mathbf{1} * \\chi$の和$\\zeta(s)L(s, \\chi)$が、$2$次体$K$の基本判別式$\\Delta$（符号と素数$2$での値に注意を要する）に付随する原始二次指標$\\chi_\\Delta$を用いることで、$K$の整数環におけるイデアルを数えるデデキントゼータ関数$\\zeta_K(s) = \\zeta(s)L(s, \\chi_\\Delta)$として再登場します。とくに$\\chi_\\Delta(p) = -1$となる不活性素数$p$がデデキントゼータ関数の係数$f(n)$に寄与するのは$p$の指数$k$が偶数のときに限られ（$f(p^k)$が$k$の偶奇で$1, 0$を繰り返す）、この偶奇構造は後の章でも現れますが、第XV部の<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->の算術的下界にはこの分解だけでは足りず、別の仕掛けを要します。
:::

---

<a id="sec-47-3"></a>
## §47.3 演習問題

---

<a id="col-47-01"></a>
::: info 章末余白コラム：$L(1, \\chi_4) = \\frac{\\pi}{4}$と高次素数冪$9 = 3^2$から読む逆数差と$s \\to 1+$の極限
<!--ref:primes-in-progressions#sec-47-2|§{n}.2-->[§47.2](#sec-47-2)<!--/ref-->の法$q = 4$の実験では、任意の$N \\ge 3$と実数$s \\ge 1$に対して比率が$R_-(s; N) = \\frac{1}{2} + \\frac{W_-(s; N) - W_+(s; N)}{2(W_-(s; N) + W_+(s; N))}$と書ける。まず有限の$N = 100000,\\ s = 1$で$3 \\le p \\le 100000$の奇素数を直接数えると、分母は$W_-(1; 100000) + W_+(1; 100000) \\approx 2.2052721790$（$W_-(1; 100000) \\approx 1.26995790$）、差は$W_-(1; 100000) - W_+(1; 100000) \\approx 0.3346436198$であり、比率$R_-(1; 100000) \\approx 0.57587354$が得られる。一方、実数$s > 1$を固定して全奇素数にわたる和（$N \\to \\infty$）を先にとると、各類の級数$\\sum_{p \\equiv \\pm 1 \\pmod 4} p^{-s}$はいったん有限値に収束し、その後に$s \\to 1+$をとると実数$s \\in (1, 2]$で$\\frac{1}{2}\\log\\frac{1}{s - 1} + O(1)$（<!--ref:primes-in-progressions#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref--> (2)）と発散するのに対し、その差は$s \\to 1+$でどのような値へ近づくだろうか。

この$s \\to 1+$の極限値は、<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)の正則対数展開から厳密に求まる。実数$s > 1$（このとき$\\log L(s, \\chi_4)$は実数値で$L(s, \\chi_4) > 1 - 3^{-s} > 0$の自然対数に一致する）において$\\log L(s, \\chi_4) = \\sum_{p \\ge 3}\\frac{\\chi_4(p)}{p^s} + R_2(s)$と一次項および高次素数冪$R_2(s) := \\sum_{p \\ge 3}\\sum_{k=2}^\\infty \\frac{\\chi_4(p)^k}{k p^{ks}}$に分けると、<!--ref:dirichlet-l-continuation#prop-45-2|第{n}章 命題 {n}.2-->[第45章 命題 45.2](./ch45-dirichlet-l-and-prime-sums.md#prop-45-2)<!--/ref--> (1)の優級数$\\sum_{p \\ge 3}\\sum_{k=2}^\\infty \\frac{1}{k p^k} < 1$によって$R_2(s)$は$s \\in [1, \\infty)$全体で一様収束し、$s \\to 1+$で$R_2(s) \\to R_2(1)$となる。また<!--ref:primes-in-progressions#sec-47-2|§{n}.2-->[§47.2](#sec-47-2)<!--/ref-->の周期部分和の一様評価$0 < L(s, \\chi_4) - S_{4K}(s, \\chi_4) \\le (4K + 1)^{-1}$（$s \\ge 1$）から$L(s, \\chi_4)$は$s \\in [1, \\infty)$上で連続であり、<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref--> (1)および<!--ref:primes-in-progressions#sec-47-2|§{n}.2-->[§47.2](#sec-47-2)<!--/ref-->の$L(1, \\chi_4) = \\frac{\\pi}{4} \\in (0, 1)$と合わせれば、符号を反転して移項することで

$$
\\begin{aligned}
&\\lim_{s \\to 1+}\\left(\\sum_{p \\equiv 3 \\pmod 4}\\frac{1}{p^s} - \\sum_{p \\equiv 1 \\pmod 4}\\frac{1}{p^s}\\right) \\\\
&\\quad = \\log\\frac{4}{\\pi} + R_2(1)
\\end{aligned}
$$

を得る。

ここで$R_2(1)$の中身を覗くと、$p \\equiv 1 \\pmod 4$の項はすべて正であり、$p \\equiv 3 \\pmod 4$でも隣り合う偶数冪$2m$と奇数冪$2m + 1$の対は$\\frac{1}{2m\\,p^{2m}} - \\frac{1}{(2m + 1)p^{2m + 1}} > 0$とすべて正に残る。とくに最小の奇素数の平方$9 = 3^2 \\equiv 1 \\pmod 4$と$27 = 3^3 \\equiv 3 \\pmod 4$の対だけで$\\frac{1}{2 \\cdot 3^2} - \\frac{1}{3 \\cdot 3^3} = \\frac{1}{18} - \\frac{1}{81} = \\frac{7}{162} \\approx 0.0432$を寄与するため、$R_2(1) > \\frac{7}{162} > 0$が成り立つ。実際、$3 \\le p \\le 100000$で打ち切った$R_2(1)$の部分和は約$0.0934164489$であり、上の正値性から各素数$p > 100000$の寄与も正であるうえ、各整数$n > 100000$の高次項を$\\sum_{k=2}^\\infty \\frac{1}{k n^k} \\le \\sum_{k=2}^\\infty \\frac{1}{2n^k} = \\frac{1}{2n(n - 1)}$で抑えた和により、残り$p > 100000$の和は$0$より大きく$\\sum_{n > 100000}\\frac{1}{2n(n - 1)} = \\frac{1}{2 \\times 100000} = 5 \\times 10^{-6}$未満に収まる。したがって$\\log\\frac{4}{\\pi} \\approx 0.24156448$と合わせると$0.3349809 < \\log\\frac{4}{\\pi} + R_2(1) < 0.334986$となり、極限値$\\log\\frac{4}{\\pi} + R_2(1)$は約$0.3350$（$0.33498\\dots$）であって、$9 = 3^2$をはじめとする奇素数の平方が$1 \\pmod 4$側の$R_2(1)$に正符号で加わって差し引かれる効果まで含めた値となっている。

このように同じ比率$R_-(s; N)$を両側から見比べると、$s > 1$で全素数の和を先にとる実験では、差が$s \\to 1+$で約$0.3350$へ収束する一方、分母$\\sum_{p \\ge 3} p^{-s} = \\log\\frac{1}{s - 1} + O(1)$（実数$s \\in (1, 2]$、<!--ref:primes-in-progressions#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref--> (2)・(3)）が発散して比率を$\\frac{1}{2}$へ導く。他方、項の符号が正負に変わるため、この$s \\to 1+$の極限が出たという計算だけから$s = 1$での通常の打ち切り差$W_-(1; N) - W_+(1; N)$が$N \\to \\infty$で収束することまでは従わない（直接数えた$N = 100000,\\ s = 1$の値$0.3346436198\\dots$とも別の量である）。それでも$s = 1$の有限打切り側では、すべての実数$N \\ge 3$に対して$W_\\pm(1; N) = \\frac{1}{2}\\log\\log N + O(1)$（<!--ref:primes-in-progressions#prop-47-1|命題 {n}.1-->[命題 47.1](#prop-47-1)<!--/ref--> (1)）から差$W_-(1; N) - W_+(1; N) = O(1)$が有界に抑えられ、分母$W_-(1; N) + W_+(1; N) = \\log\\log N + O(1)$（<!--ref:prime-map#thm-3-3|第{n}章 §{n}.3 定理 {n}.3-->[第3章 §3.3 定理 3.3](./ch03-chebyshev-and-prime-error.md#thm-3-3)<!--/ref--> (2)・<!--ref:primes-in-progressions#prop-47-1|命題 {n}.1-->[命題 47.1](#prop-47-1)<!--/ref--> (2)）が$N \\to \\infty$で緩やかに発散するため、$N = 100000$で$R_-(1; 100000) \\approx 0.57587354$と残っていた偏りも$N \\to \\infty$ではやはり$\\frac{1}{2}$へ押し戻される。
:::
`,n=`# 第<!--chnum:primes-in-progressions-->47<!--/chnum-->章 演習問題

<a id="exr-47-1"></a>
### 問題 47.1（計算・証明｜★★☆）
原始指標への帰着と具体的な実非主指標における$L(1, \\chi)$の計算について、次の各問に答えよ。

1. $q \\in \\mathbb{N}$とし、$\\chi \\bmod q$を導手$f > 1$の非主ディリクレ指標、$\\chi^* \\bmod f$を$\\chi$を誘導する原始指標とする（<!--ref:dirichlet-characters#thm-44-2|第{n}章 §{n}.3 定理 {n}.2-->[第44章 §44.3 定理 44.2](../chapters/ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)）。<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (2)の有限因子式を$s = 1$へ延長して

   $$
   L(1, \\chi) = L(1, \\chi^*)\\prod_{\\substack{p \\mid q \\\\ p \\nmid f}}\\left(1 - \\frac{\\chi^*(p)}{p}\\right)
   $$

   を示し、$L(1, \\chi) \\ne 0 \\iff L(1, \\chi^*) \\ne 0$であることを導け。これを用いて、法$4$の原始指標$\\chi_4$が誘導する法$12$の非原始実指標$\\chi^{(4)} := \\chi_{0, 12}\\chi_4$（$\\gcd(n, 12) = 1$で$\\chi^{(4)}(n) = \\chi_4(n)$、$\\gcd(n, 12) > 1$で$0$；<!--ex:dirichlet-characters#exr-44-2|第{n}章 問題 {n}.2-->[第44章 問題 44.2](./ex44.md#exr-44-2)<!--/ex-->参照）の値$L\\bigl(1, \\chi^{(4)}\\bigr)$を求めよ。
2. 法$q = 8$の原始実指標$\\chi_8$（$\\chi_8(1) = \\chi_8(7) = 1,\\ \\chi_8(3) = \\chi_8(5) = -1$、偶数で$0$）に対し、$K$周期部分和の積分表示と部分分数分解を用いて

   $$
   L(1, \\chi_8) = \\sum_{n=1}^\\infty \\frac{\\chi_8(n)}{n} = \\frac{\\log(1 + \\sqrt{2})}{\\sqrt{2}} > 0
   $$

   を証明せよ。

::: details ヒント
1. 有限因子式を一致の定理で$\\operatorname{Re}(s) > 0$へ延長し、$s = 1$で有限因子が$0$にならないことを確かめます。$\\chi^{(4)}$の導手は$f = 4$です。
2. $\\frac{1 - x^2 - x^4 + x^6}{1 - x^8} = \\frac{1 - x^2}{1 + x^4}$と約分でき、さらに$1 + x^4 = (x^2 + \\sqrt{2}x + 1)(x^2 - \\sqrt{2}x + 1)$と因数分解されます。
:::

::: details 解答
1. $f > 1$ゆえ$\\chi \\ne \\chi_{0, q}$かつ$\\chi^* \\ne \\chi_{0, f}$であり、<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)より$L(s, \\chi)$と$L(s, \\chi^*)$はともに開半平面$\\operatorname{Re}(s) > 0$上で正則である。また有限積$E(s) := \\prod_{p \\mid q,\\, p \\nmid f}(1 - \\chi^*(p)p^{-s})$は整関数（とくに$\\operatorname{Re}(s) > 0$で正則）である。

   <!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (2)により$\\operatorname{Re}(s) > 1$上で$L(s, \\chi) = L(s, \\chi^*)E(s)$が成り立つから、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）によってこの等式は$\\operatorname{Re}(s) > 0$全体で成立する。$s = 1$を代入すると、

   $$
   L(1, \\chi) = L(1, \\chi^*)\\prod_{\\substack{p \\mid q \\\\ p \\nmid f}}\\left(1 - \\frac{\\chi^*(p)}{p}\\right)
   $$

   を得る。ここで$p \\mid q,\\ p \\nmid f$なる各素数$p$に対し$\\lvert\\chi^*(p)\\rvert = 1$かつ$p \\ge 2$であるから、三角不等式より

   $$
   \\left\\lvert 1 - \\frac{\\chi^*(p)}{p}\\right\\rvert \\ge 1 - \\frac{1}{p} \\ge \\frac{1}{2} > 0
   $$

   となり、どの有限因子も$0$にはならない。したがって$L(1, \\chi) \\ne 0 \\iff L(1, \\chi^*) \\ne 0$が成り立つ。

   これを$\\chi = \\chi^{(4)}$に適用する。$\\chi^{(4)}$は$\\chi_4 \\bmod 4$から誘導されており（$\\chi_4$は$\\chi_4(3) = -1 \\ne 1$より法$4$で原始的）、導手は$f = 4$、原始指標は$\\chi^* = \\chi_4$である。$p \\mid 12$かつ$p \\nmid 4$を満たす素数は$p = 3$のみであり、$\\chi_4(3) = -1$、さらに<!--ref:primes-in-progressions#sec-47-2|第{n}章 §{n}.2-->[第47章 §47.2](../chapters/ch47-nonvanishing-l1-and-dirichlet-theorem.md#sec-47-2)<!--/ref-->（および<!--ex:dirichlet-l-continuation#exr-45-1|第{n}章 問題 {n}.1-->[第45章 問題 45.1](./ex45.md#exr-45-1)<!--/ex--> (1)）で述べた$L(1, \\chi_4) = \\frac{\\pi}{4}$を用いると、

   $$
   \\begin{aligned}
   L\\bigl(1, \\chi^{(4)}\\bigr)
   &= \\frac{\\pi}{4}\\left(1 - \\frac{\\chi_4(3)}{3}\\right) \\\\
   &= \\frac{\\pi}{4}\\left(1 + \\frac{1}{3}\\right) = \\frac{\\pi}{3}
   \\end{aligned}
   $$

   が得られる。

2. まず$\\chi_8$の原始性と級数の収束を確かめる。$1 \\equiv 5 \\pmod 4$に対して$\\chi_8(1) = 1 \\ne -1 = \\chi_8(5)$であるため$\\chi_8$は法$4$（したがって法$1, 2$）からは誘導されず、導手$8$の原始指標である。また法$8$の$1$周期分の和は$\\chi_8(1) + \\chi_8(3) + \\chi_8(5) + \\chi_8(7) = 1 - 1 - 1 + 1 = 0$であるため、部分和$\\lvert\\sum_{n=1}^N \\chi_8(n)\\rvert \\le 2$（<!--ref:dirichlet-l-continuation#lem-45-1|第{n}章 §{n}.2 補題 {n}.1-->[第45章 §45.2 補題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#lem-45-1)<!--/ref-->）が成り立ち、<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)より$\\sum_{n=1}^\\infty \\frac{\\chi_8(n)}{n}$は$L(1, \\chi_8)$に収束する。

   任意の$K \\in \\mathbb{N}$に対して、第$8K$部分和を$\\int_0^1 x^{n-1}\\,dx = \\frac{1}{n}$を用いて積分で書き直すと、

   $$
   \\begin{aligned}
   \\sum_{n=1}^{8K} \\frac{\\chi_8(n)}{n}
   &= \\sum_{j=0}^{K-1}\\left(\\frac{1}{8j + 1} - \\frac{1}{8j + 3} - \\frac{1}{8j + 5} + \\frac{1}{8j + 7}\\right) \\\\
   &= \\int_0^1 \\sum_{j=0}^{K-1}(1 - x^2 - x^4 + x^6)x^{8j}\\,dx \\\\
   &= \\int_0^1 \\frac{(1 - x^2)(1 - x^4)}{1 - x^8}(1 - x^{8K})\\,dx \\\\
   &= \\int_0^1 \\frac{1 - x^2}{1 + x^4}(1 - x^{8K})\\,dx
   \\end{aligned}
   $$

   となる（端点$x = 1$の可除特異点は連続延長している）。ここで$0 \\le x \\le 1$のとき$\\left\\lvert\\frac{1 - x^2}{1 + x^4}\\right\\rvert \\le 1$ゆえ、残余積分は

   $$
   \\begin{aligned}
   \\left\\lvert\\int_0^1 \\frac{1 - x^2}{1 + x^4}x^{8K}\\,dx\\right\\rvert
   &\\le \\int_0^1 x^{8K}\\,dx \\\\
   &= \\frac{1}{8K + 1} \\xrightarrow{K \\to \\infty} 0
   \\end{aligned}
   $$

   となるため、

   $$
   \\begin{aligned}
   L(1, \\chi_8)
   &= \\lim_{K \\to \\infty}\\sum_{n=1}^{8K}\\frac{\\chi_8(n)}{n} \\\\
   &= \\int_0^1 \\frac{1 - x^2}{1 + x^4}\\,dx
   \\end{aligned}
   $$

   が確定する。

   次に被積分関数を部分分数分解する。恒等式$1 + x^4 = (x^2 + 1)^2 - 2x^2 = (x^2 + \\sqrt{2}x + 1)(x^2 - \\sqrt{2}x + 1)$を用い、分子を通分して比較する：

   $$
   \\begin{aligned}
   &\\frac{2x + \\sqrt{2}}{x^2 + \\sqrt{2}x + 1} - \\frac{2x - \\sqrt{2}}{x^2 - \\sqrt{2}x + 1} \\\\
   &\\quad = \\frac{(2x + \\sqrt{2})(x^2 - \\sqrt{2}x + 1)}{1 + x^4} \\\\
   &\\qquad - \\frac{(2x - \\sqrt{2})(x^2 + \\sqrt{2}x + 1)}{1 + x^4} \\\\
   &\\quad = \\frac{2\\sqrt{2}(1 - x^2)}{1 + x^4}.
   \\end{aligned}
   $$

   両辺を$2\\sqrt{2}$で割れば、

   $$
   \\begin{aligned}
   \\frac{1 - x^2}{1 + x^4}
   = \\frac{1}{2\\sqrt{2}}\\Biggl(
   &\\frac{2x + \\sqrt{2}}{x^2 + \\sqrt{2}x + 1} \\\\
   &- \\frac{2x - \\sqrt{2}}{x^2 - \\sqrt{2}x + 1}
   \\Biggr)
   \\end{aligned}
   $$

   を得る。右辺の括弧内の各項は分子が分母の導関数に一致しており（$(x^2 \\pm \\sqrt{2}x + 1)' = 2x \\pm \\sqrt{2}$）、かつ$[0, 1]$上で分母がともに正（$x^2 - \\sqrt{2}x + 1 = (x - \\frac{1}{\\sqrt{2}})^2 + \\frac{1}{2} > 0$）であるため、原始関数は次のように求まる：

   $$
   \\begin{aligned}
   L(1, \\chi_8)
   &= \\frac{1}{2\\sqrt{2}}\\left[\\log\\!\\left(\\frac{x^2 + \\sqrt{2}x + 1}{x^2 - \\sqrt{2}x + 1}\\right)\\right]_0^1 \\\\
   &= \\frac{1}{2\\sqrt{2}}\\log\\!\\left(\\frac{2 + \\sqrt{2}}{2 - \\sqrt{2}}\\right) \\\\
   &= \\frac{1}{2\\sqrt{2}}\\log\\!\\left(\\frac{(2 + \\sqrt{2})^2}{4 - 2}\\right) \\\\
   &= \\frac{1}{2\\sqrt{2}}\\log\\bigl((1 + \\sqrt{2})^2\\bigr)
   = \\frac{\\log(1 + \\sqrt{2})}{\\sqrt{2}} > 0.
   \\end{aligned}
   $$

   よって証明された。$\\blacksquare$
:::

---

<a id="exr-47-2"></a>
### 問題 47.2（証明｜★★★）
素数の部分集合における**相対自然密度**$\\delta_{\\mathrm{nat}}(\\mathcal{A})$と**ディリクレ密度**$\\delta_{\\mathrm{D}}(\\mathcal{A})$（<!--ref:primes-in-progressions#def-47-1|第{n}章 §{n}.1 定義 {n}.1-->[第47章 §47.1 定義 47.1](../chapters/ch47-nonvanishing-l1-and-dirichlet-theorem.md#def-47-1)<!--/ref-->）の関係について、次の各問に答えよ。

1. $\\mathcal{A} \\subset \\mathcal{P}$が素数全体に対する相対自然密度$\\delta_{\\mathrm{nat}}(\\mathcal{A}) := \\lim_{x \\to \\infty} \\frac{\\pi_{\\mathcal{A}}(x)}{\\pi(x)} = \\delta$（$\\delta \\in [0, 1]$）を持つと仮定する。<!--ref:zeta-wall#thm-5-2|第{n}章 §{n}.2 定理 {n}.2-->[第5章 §5.2 定理 5.2](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref--> (1)を用いて、任意の$s > 1$に対して$\\sum_{p \\in \\mathcal{A}} p^{-s} = s\\int_2^\\infty \\pi_{\\mathcal{A}}(x)x^{-s-1}\\,dx$を示し、これによって$\\mathcal{A}$のディリクレ密度$\\delta_{\\mathrm{D}}(\\mathcal{A})$も存在して$\\delta_{\\mathrm{D}}(\\mathcal{A}) = \\delta$となることを証明せよ。
2. 逆に、相対自然密度を持たないにもかかわらずディリクレ密度を持つ素数部分集合の例として、

   $$
   \\mathcal{B} := \\bigcup_{k=1}^\\infty \\left\\{p \\in \\mathcal{P} : \\exp(e^k) < p \\le \\exp(e^{k + 1/2})\\right\\}
   $$

   を考える。素数定理（<!--ref:pnt#thm-30-2|第{n}章 §{n}.3 定理 {n}.2-->[第30章 §30.3 定理 30.2](../chapters/ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->）から$\\liminf_{x\\to\\infty}\\frac{\\pi_{\\mathcal{B}}(x)}{\\pi(x)} = 0$および$\\limsup_{x\\to\\infty}\\frac{\\pi_{\\mathcal{B}}(x)}{\\pi(x)} = 1$（よって$\\delta_{\\mathrm{nat}}(\\mathcal{B})$は存在しない）を示せ。さらにメルテンスの評価（<!--ref:prime-map#thm-3-3|第{n}章 §{n}.3 定理 {n}.3-->[第3章 §3.3 定理 3.3](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-3)<!--/ref-->）を用いてすべての$x \\ge 2$で$\\sum_{p \\in \\mathcal{B},\\, p \\le x} \\frac{1}{p} = \\frac{1}{2}\\log\\log x + O(1)$を示し、部分和分から$\\delta_{\\mathrm{D}}(\\mathcal{B}) = \\frac{1}{2}$が成り立つことを証明せよ。

::: details ヒント
1. $X_\\varepsilon \\ge 2$以降で$\\lvert\\pi_{\\mathcal{A}}(x) - \\delta\\,\\pi(x)\\rvert \\le \\varepsilon\\,\\pi(x)$と抑え、$[2, X_\\varepsilon]$上の積分は$s \\in (1, 2]$で一様に有界なことを使います。
2. $x_k := \\exp(e^k),\\ y_k := \\exp(e^{k + 1/2})$に対して、$\\pi(x_k)/\\pi(y_k) \\to 0$と$\\log\\log y_k - \\log\\log x_k = \\frac{1}{2}$を比較します。
:::

::: details 解答
1. $\\mathcal{A}$の指示関数を$a_n := 1$（$n \\in \\mathcal{A}$）、$a_n := 0$（$n \\notin \\mathcal{A}$）とおくと、部分和関数は$A(x) = \\pi_{\\mathcal{A}}(x)$（$1 \\le x < 2$では$0$）であり、$0 \\le \\pi_{\\mathcal{A}}(x) \\le \\pi(x) \\le x$より$\\sigma = 1$で$A(x) = O(x)$を満たす。したがって<!--ref:zeta-wall#thm-5-2|第{n}章 §{n}.2 定理 {n}.2-->[第5章 §5.2 定理 5.2](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref--> (1)により、すべての実数$s > 1$に対して

   $$
   \\sum_{p \\in \\mathcal{A}} \\frac{1}{p^s} = s\\int_2^\\infty \\frac{\\pi_{\\mathcal{A}}(x)}{x^{s+1}}\\,dx
   $$

   が成り立つ（$\\mathcal{A} = \\mathcal{P}$でも同様に$\\sum_{p \\in \\mathcal{P}} p^{-s} = s\\int_2^\\infty \\pi(x)x^{-s-1}\\,dx$）。

   任意の$\\varepsilon > 0$を固定する。仮定$\\lim_{x\\to\\infty}\\frac{\\pi_{\\mathcal{A}}(x)}{\\pi(x)} = \\delta$より、ある$X_\\varepsilon \\ge 2$が存在して、すべての$x \\ge X_\\varepsilon$で

   $$
   \\bigl\\lvert \\pi_{\\mathcal{A}}(x) - \\delta\\,\\pi(x)\\bigr\\rvert \\le \\varepsilon\\,\\pi(x)
   $$

   が成り立つ。すると任意の実数$s \\in (1, 2]$に対して、積分を$[2, X_\\varepsilon]$と$[X_\\varepsilon, \\infty)$に分けることで

   $$
   \\begin{aligned}
   &\\left\\lvert\\sum_{p \\in \\mathcal{A}} \\frac{1}{p^s} - \\delta\\sum_{p \\in \\mathcal{P}} \\frac{1}{p^s}\\right\\rvert \\\\
   &\\quad \\le s\\int_2^{X_\\varepsilon} \\frac{\\lvert\\pi_{\\mathcal{A}}(x) - \\delta\\,\\pi(x)\\rvert}{x^{s+1}}\\,dx \\\\
   &\\qquad + s\\int_{X_\\varepsilon}^\\infty \\frac{\\varepsilon\\,\\pi(x)}{x^{s+1}}\\,dx \\\\
   &\\quad \\le 2\\int_2^{X_\\varepsilon} \\frac{2x}{x^2}\\,dx + \\varepsilon\\left(\\sum_{p \\in \\mathcal{P}}\\frac{1}{p^s}\\right) \\\\
   &\\quad = 4\\log\\frac{X_\\varepsilon}{2} + \\varepsilon\\sum_{p \\in \\mathcal{P}}\\frac{1}{p^s}
   \\end{aligned}
   $$

   が得られる（$1 < s \\le 2$より$s \\le 2$、$\\lvert\\pi_{\\mathcal{A}}(x) - \\delta\\pi(x)\\rvert \\le 2x$、$x^{s+1} \\ge x^2$）。

   両辺を$S(s) := \\sum_{p \\in \\mathcal{P}} \\frac{1}{p^s}$で割ると、

   $$
   \\left\\lvert \\frac{\\sum_{p \\in \\mathcal{A}} p^{-s}}{S(s)} - \\delta\\right\\rvert
   \\le \\frac{4\\log(X_\\varepsilon/2)}{S(s)} + \\varepsilon
   $$

   となる。<!--ref:primes-in-progressions#thm-47-1|第{n}章 §{n}.1 定理 {n}.1-->[第47章 §47.1 定理 47.1](../chapters/ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref--> (2)（$q = 1$）より$s \\to 1+$で$S(s) = \\log\\frac{1}{s - 1} + O(1) \\to +\\infty$であるため、上極限をとれば

   $$
   \\limsup_{s \\to 1+} \\left\\lvert \\frac{\\sum_{p \\in \\mathcal{A}} p^{-s}}{S(s)} - \\delta\\right\\rvert \\le \\varepsilon
   $$

   となる。$\\varepsilon > 0$は任意ゆえ、$\\delta_{\\mathrm{D}}(\\mathcal{A}) = \\lim_{s \\to 1+} \\frac{\\sum_{p \\in \\mathcal{A}} p^{-s}}{S(s)} = \\delta$が証明された。

2. $k \\in \\mathbb{N}$に対し$x_k := \\exp(e^k),\\ y_k := \\exp(e^{k + 1/2})$とおく。各区間$(x_k, y_k]$は互いに交わらず、$x_k < y_k < x_{k+1} < y_{k+1}$と単調に増大する。

   まず$k \\ge 2$に対して$x = x_k$で比を評価する。$x_k$以下の$\\mathcal{B}$の元はすべて$y_{k-1} = \\exp(e^{k - 1/2})$以下にあるから、$\\pi_{\\mathcal{B}}(x_k) \\le \\pi(y_{k-1}) \\le y_{k-1}$である。一方、素数定理（<!--ref:pnt#thm-30-2|第{n}章 §{n}.3 定理 {n}.2-->[第30章 §30.3 定理 30.2](../chapters/ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->）より十分大きい$k$で$\\pi(x_k) \\ge \\frac{x_k}{2\\log x_k} = \\frac{\\exp(e^k)}{2e^k}$であるため、

   $$
   \\begin{aligned}
   0 \\le \\frac{\\pi_{\\mathcal{B}}(x_k)}{\\pi(x_k)}
   &\\le \\frac{2e^k \\exp(e^{k - 1/2})}{\\exp(e^k)} \\\\
   &= 2e^k \\exp\\!\\bigl(-e^k(1 - e^{-1/2})\\bigr) \\xrightarrow{k \\to \\infty} 0
   \\end{aligned}
   $$

   となり、$\\liminf_{x\\to\\infty}\\frac{\\pi_{\\mathcal{B}}(x)}{\\pi(x)} = 0$が従う。

   次に$x = y_k$で評価する。$(x_k, y_k]$内の素数はすべて$\\mathcal{B}$に属するため、$\\pi_{\\mathcal{B}}(y_k) \\ge \\pi(y_k) - \\pi(x_k)$であり、素数定理より$\\frac{\\pi(x_k)}{\\pi(y_k)} \\sim \\frac{x_k/\\log x_k}{y_k/\\log y_k} = e^{1/2}\\exp(-e^k(e^{1/2} - 1)) \\xrightarrow{k \\to \\infty} 0$であるから、

   $$
   1 \\ge \\frac{\\pi_{\\mathcal{B}}(y_k)}{\\pi(y_k)} \\ge 1 - \\frac{\\pi(x_k)}{\\pi(y_k)} \\xrightarrow{k \\to \\infty} 1
   $$

   となり、$\\limsup_{x\\to\\infty}\\frac{\\pi_{\\mathcal{B}}(x)}{\\pi(x)} = 1$を得る。下極限と上極限が異なるため、相対自然密度$\\delta_{\\mathrm{nat}}(\\mathcal{B})$は存在しない。

   続いてディリクレ密度を求める。$S_{\\mathcal{B}}(x) := \\sum_{p \\in \\mathcal{B},\\, p \\le x}\\frac{1}{p}$とおく。任意の$j \\in \\mathbb{N}$に対して、<!--ref:prime-map#thm-3-3|第{n}章 §{n}.3 定理 {n}.3-->[第3章 §3.3 定理 3.3](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-3)<!--/ref--> (2)（メルテンスの評価$\\sum_{p \\le t}\\frac{1}{p} = \\log\\log t + B_{\\mathrm{M}} + R_0(t),\\ R_0(t) = O\\bigl(\\frac{1}{\\log t}\\bigr)$）を適用すると、$\\log\\log y_j - \\log\\log x_j = (j + \\frac{1}{2}) - j = \\frac{1}{2}$および$\\lvert R_0(t)\\rvert \\le C_0 e^{-j}$（$t \\ge x_j$、$C_0 > 0$は絶対定数）より、区間$(x_j, y_j]$の寄与は

   $$
   \\sum_{x_j < p \\le y_j} \\frac{1}{p}
   = \\frac{1}{2} + R_0(y_j) - R_0(x_j)
   = \\frac{1}{2} + O(e^{-j})
   $$

   となる。ここで$x \\ge x_1 = \\exp(e)$をとると、ある整数$K \\ge 1$が存在して$x_K \\le x < x_{K+1}$を満たす。このとき$\\log\\log x = K + O(1)$であり、また$K$番目の区間からの寄与$\\sum_{p \\in \\mathcal{B},\\, x_K < p \\le x} \\frac{1}{p}$は各項が正ゆえ非負であり、かつ区間全体の寄与$\\sum_{x_K < p \\le y_K} \\frac{1}{p} \\le \\frac{1}{2} + 2C_0 e^{-K} = O(1)$以下である。よって$\\sum_{j=1}^\\infty e^{-j} < \\infty$と合わせて

   $$
   \\begin{aligned}
   S_{\\mathcal{B}}(x)
   &= \\sum_{j=1}^{K-1}\\left(\\frac{1}{2} + O(e^{-j})\\right) + O(1) \\\\
   &= \\frac{K}{2} + O(1) \\\\
   &= \\frac{1}{2}\\log\\log x + O(1) \\qquad (x \\ge 2)
   \\end{aligned}
   $$

   が成り立つ（$2 \\le x < x_1$では両辺有界）。

   最後にこれを$s > 1$のディリクレ級数へ移す。<!--ref:prime-map#thm-3-3|第{n}章 §{n}.3 定理 {n}.3-->[第3章 §3.3 定理 3.3](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-3)<!--/ref--> (2)より$S_{\\mathcal{P}}(x) := \\sum_{p \\le x}\\frac{1}{p} = \\log\\log x + O(1)$（$x \\ge 2$）であるから、上の評価と合わせると、ある絶対定数$C > 0$が存在してすべての$x \\ge 1$で

   $$
   \\left\\lvert S_{\\mathcal{B}}(x) - \\frac{1}{2}S_{\\mathcal{P}}(x)\\right\\rvert \\le C
   $$

   が成り立つ（$1 \\le x < 2$では両項とも$0$）。そこで差の係数列$a_n := \\frac{\\mathbf{1}_{\\mathcal{B}}(n) - \\frac{1}{2}\\mathbf{1}_{\\mathcal{P}}(n)}{n}$（$n \\in \\mathbb{N}$）をとると、その部分和関数は$A(x) = S_{\\mathcal{B}}(x) - \\frac{1}{2}S_{\\mathcal{P}}(x)$であり、$\\sigma = 0$としてすべての$x \\ge 1$で$\\lvert A(x)\\rvert \\le C x^0$を満たす。

   よって<!--ref:zeta-wall#thm-5-2|第{n}章 §{n}.2 定理 {n}.2-->[第5章 §5.2 定理 5.2](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref--> (1)を$\\sigma = 0$・指数$s - 1 > 0$に一度適用すると、すべての実数$s > 1$に対して

   $$
   \\begin{aligned}
   \\sum_{p \\in \\mathcal{B}} \\frac{1}{p^s} - \\frac{1}{2}\\sum_{p \\in \\mathcal{P}} \\frac{1}{p^s}
   &= \\sum_{n=1}^\\infty \\frac{a_n}{n^{s - 1}} \\\\
   &= (s - 1)\\int_2^\\infty \\frac{S_{\\mathcal{B}}(x) - \\frac{1}{2}S_{\\mathcal{P}}(x)}{x^s}\\,dx
   \\end{aligned}
   $$

   が成り立つ（$[1, 2)$では$A(x) = 0$）。絶対値をとれば、すべての$s > 1$に対して

   $$
   \\begin{aligned}
   \\left\\lvert\\sum_{p \\in \\mathcal{B}} \\frac{1}{p^s} - \\frac{1}{2}\\sum_{p \\in \\mathcal{P}} \\frac{1}{p^s}\\right\\rvert
   &\\le (s - 1)\\int_2^\\infty \\frac{C}{x^s}\\,dx \\\\
   &= C\\,2^{1 - s} \\le C
   \\end{aligned}
   $$

   となる。両辺を$\\sum_{p \\in \\mathcal{P}} p^{-s} = \\log\\frac{1}{s - 1} + O(1) \\xrightarrow{s \\to 1+} +\\infty$で割れば、

   $$
   \\delta_{\\mathrm{D}}(\\mathcal{B}) = \\lim_{s \\to 1+}\\frac{\\sum_{p \\in \\mathcal{B}} p^{-s}}{\\sum_{p \\in \\mathcal{P}} p^{-s}} = \\frac{1}{2}
   $$

   が証明された。$\\blacksquare$
:::
`,a={};export{a as figures,n as rawExerciseMarkdown,$ as rawMarkdown};
