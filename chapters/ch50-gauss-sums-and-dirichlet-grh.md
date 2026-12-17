# 第<!--chnum:dirichlet-grh-->50<!--/chnum-->章 ディリクレ$L$関数の零点配置と一般化リーマン予想（GRH）の同値条件

**第V部「片側帰着とディリクレ$L$関数」**（<!--ch:landau-positivity..quadratic-twist-reduction-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）の最終章として、ここまで独立に育ててきた$2$つの流れを合流させる。前半の<!--ch:landau-positivity..smoothed-reduction-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->では、$\zeta(s)$に対しランダウの正値性定理を軸に素数冪和の片側上界から無零点性を引き出した。

後半の<!--ch:dirichlet-characters..twisted-theta-functional-eq-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)〜[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->では、ディリクレ$L$関数$L(s, \chi)$の解析接続、直線$\operatorname{Re}(s) = 1$上の無零点性、そして原始指標の関数等式を築いた。これらを結び、すべてのディリクレ$L$関数に対する一般化リーマン予想（GRH）を片側評価へ帰着させるのが本章の目標である。

本書の主軸である**ルーク・サーナウ**（Luke Sernau）の短縮・再構成版[`[Ser26]`](../references/bibliography.md#bib-ser26)（および**マイケル・ルビンスタイン**による短縮版解説v1.5.15[`[Rub26]`](../references/bibliography.md#bib-rub26)）は、すべてのディリクレ$L$関数に対する**一般化リーマン予想**（GRH）を素数冪和の片側評価へ帰着させる。そのためには、<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->で扱った$\zeta(s)$単体の長い窓$[Y, Y^{3/2}]$とは別の仕掛けが必要になる。合同条件$n \equiv 1 \pmod q$による絞り込みと、素数$d \equiv 7 \pmod 8$の原始実奇指標$\chi_{-d}$による重み$(1 - \chi_{-d}(n))$を組み合わせた**二重フィルタ付き残差$R_q(x)$**がそれである。

本章は$4$つの節で帰着定理を組み立てる。<!--ref:dirichlet-grh#sec-50-1|§{n}.1-->[§50.1](#sec-50-1)<!--/ref-->で一般の法$q'$の零点配置を整理してディリクレGRHを定式化し、<!--ref:quadratic-twist-reduction#sec-51-1|第{n}章 §{n}.1-->[第51章 §51.1](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-1)<!--/ref-->で素数冪重み$\lambda(n)$・整関数$L^*_\chi(s)$・残差$R_q(x)$を導入する。続く<!--ref:quadratic-twist-reduction#sec-51-2|第{n}章 §{n}.2-->[第51章 §51.2](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-2)<!--/ref-->でメリン型積分表示と留数公式を導いて留数の符号を調べ、<!--ref:quadratic-twist-reduction#sec-51-3|第{n}章 §{n}.3-->[第51章 §51.3](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-3)<!--/ref-->で二次ひねり族の同時非消滅定理を用いて十分大きなすべての実数$x$における片側帰着を証明する。実際に$R_{q_0}(x)$の上界を示す過程は<!--ch:number-fields..grh-rh-completion-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で担うが、本章では素数和の片側評価から零点の位置を導く論理を整える。

---

<a id="sec-50-1"></a>
## §50.1 一般のディリクレ$L$関数の全域接続と零点の分類・対称性

::: prereq
### 一致の定理と有理型関数の位数 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
正則関数の一致の定理と、有理型関数の零点・極の局所因数分解および位数$\operatorname{ord}_a(f)$。

### $\Gamma(s)$の極と無零点性 | <!--ref:gamma-function#thm-12-1|第{n}章 §{n}.1 定理 {n}.1-->[第12章 §12.1 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|§{n}.2 定理 {n}.2-->[§12.2 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->
$\Gamma(s)$が$\mathbb{C} \setminus \mathbb{Z}_{\le 0}$上で正則かつ非零であり、各非正整数$s = -n$（$n \in \mathbb{Z}_{\ge 0}$）に単純極をもつこと。

### $\zeta(s)$の有理型接続と自明な零点 | <!--ref:continuation#thm-13-1|第{n}章 §{n}.2 定理 {n}.1-->[第13章 §13.2 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->・<!--ref:functional-equation#thm-14-1|第{n}章 §{n}.1 定理 {n}.1-->[第14章 §14.1 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->
$\zeta(s)$の$\mathbb{C} \setminus \{1\}$への有理型接続（$s = 1$は留数$1$の単純極）と、$\operatorname{Re}(s) < 0$の零点が負の偶数$-2m$に限られること。

### 導手・原始指標と有限オイラー因子 | <!--ref:dirichlet-characters#thm-44-2|第{n}章 §{n}.3 定理 {n}.2-->[第44章 §44.3 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->
$\chi(n) = \chi_{0, q}(n)\chi^*(n)$なる導手$f \mid q$と原始指標$\chi^*$の一意性、$\operatorname{Re}(s) > 1$の無零点性、および有限因子関係式。

### 直線$\operatorname{Re}(s) = 1$上の無零点性 | <!--ref:l1-nonvanishing#prop-46-1|第{n}章 §{n}.3 命題 {n}.1-->[第46章 §46.3 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->・<!--ex:l1-nonvanishing#exr-46-2|第{n}章 問題 {n}.2-->[第46章 問題 46.2](../exercises/ex46.md#exr-46-2)<!--/ex-->
すべての非主指標$\chi \ne \chi_0$に対する$L(1, \chi) \ne 0$、およびすべての指標$\chi$と$t \in \mathbb{R} \setminus \{0\}$に対する$L(1 + it, \chi) \ne 0$。

### パリティと完備化ディリクレ$L$関数 | <!--ref:twisted-theta-functional-eq#def-49-1|第{n}章 §{n}.1 定義 {n}.1-->[第49章 §49.1 定義 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-1)<!--/ref-->・<!--ref:twisted-theta-functional-eq#def-49-2|§{n}.3 定義 {n}.2-->[§49.3 定義 49.2](./ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-2)<!--/ref-->
パリティ$\mathfrak{a} \in \{0, 1\}$と根数$\varepsilon(\chi)$、および原始指標$\chi \bmod f$の完備化$\xi(s, \chi) = (f/\pi)^{(s + \mathfrak{a})/2}\Gamma((s + \mathfrak{a})/2)L(s, \chi)$。

### 原始指標の関数等式と自明な零点 | <!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 §{n}.3 定理 {n}.1-->[第49章 §49.3 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->・<!--ex:twisted-theta-functional-eq#exr-49-2|第{n}章 問題 {n}.2-->[第49章 問題 49.2](../exercises/ex49.md#exr-49-2)<!--/ex-->
$\xi(s, \chi) = \varepsilon(\chi)\xi(1 - s, \overline{\chi})$、共役対称性、$q = 1$の$\xi(s, \chi_{0, 1})$、および$f > 1$における$\operatorname{Re}(s) \le 0$の単純零点$-2m - \mathfrak{a}$。
:::

まず記号の衝突を避けるため、本節と<!--ref:quadratic-twist-reduction#sec-51-3|第{n}章 §{n}.3-->[第51章 §51.3](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-3)<!--/ref-->でGRHの対象とするディリクレ指標の法を$q' \in \mathbb{N}$と記す<!--mn:mn-50-1-->。次節以降で使う帰着の補助法$q$や$q_0 = 18480 q'$は、$q'$の倍数として後から構成する別の法であり、最初から両者を区別して扱う。

::: margin mn-50-1 | 二種類の法$q'$と$q$の区別 | 対象とするディリクレ指標の法を
本節で零点を論じる任意の指標の法$q'$は、次節の二重フィルタや$q_0 = 18480 q'$の補助法$q$と別の役割をもちます。$q'$は調べたい指標本来の法であり、$q$は帰着の道具として導入する法です。
:::

具体的な法$q'$で、ディリクレ$L$関数の零点と極が複素平面上のどこに現れるかを確かめよう。第$1$に$q' = 1$の自明指標は$L(s, \chi_{0, 1}) = \zeta(s)$であり、$s = 1$に$1$位の極をもち、$\operatorname{Re}(s) \le 0$の零点は負の偶数$-2, -4, \dots$のみである（$\zeta(0) = -\frac{1}{2} \ne 0$）。第$2$に法$q' = 3$の原始奇指標$\chi_3 \bmod 3$（$\chi_3(1) = 1,\ \chi_3(2) = -1$）は導手$f = 3,\ \mathfrak{a} = 1$であり、$L(s, \chi_3)$は整関数で$\operatorname{Re}(s) \le 0$の零点は負の奇数$-1, -3, \dots$に限られる（<!--ex:twisted-theta-functional-eq#exr-49-2|第{n}章 問題 {n}.2-->[第49章 問題 49.2](../exercises/ex49.md#exr-49-2)<!--/ex-->）。

第$3$の例が非原始指標である。$\chi_3$を法$q' = 12$へ誘導した指標$\chi(n) := \chi_{0, 12}(n)\chi_3(n)$では、$p \mid 12$かつ$p \nmid 3$なる素数は$p = 2$のみゆえ、<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->より

$$
L(s, \chi) = L(s, \chi_3)(1 + 2^{-s})
$$

となる。因子$1 + 2^{-s}$は虚軸$\operatorname{Re}(s) = 0$上の点$s = -\frac{i\pi(2k + 1)}{\log 2}$（$k \in \mathbb{Z}$）で零になる。

誘導によって追加零点が現れるか否かや、その位置は素因数の関係に左右される。たとえば法$4$の原始指標$\chi_4$を法$8$へ誘導する場合のように$q'$と$f$の素因数が一致するときは、$p \mid q'$かつ$p \nmid f$なる素数がなく有限積が空積$1$となるため追加零点は生じない（<!--ref:twisted-theta-functional-eq#sec-49-3|第{n}章 §{n}.3-->[第49章 §49.3](./ch49-twisted-theta-and-dirichlet-functional-equation.md#sec-49-3)<!--/ref-->）。他方、法$6$の主指標$\chi_{0, 6}$では$s = 0$が零点に加わり、また$f > 1$の偶指標$\chi^* \bmod f$（$\mathfrak{a} = 0$、たとえば法$5$の二次指標$\chi_5$）を$\chi^*(p) = 1$なる素数$p$を含む法$q'$（$q' = 55$の$p = 11$など）へ誘導すると、$1 - p^{-s}$の零点$s = 0$が$L(s, \chi^*)$の自明な零点$s = 0$に重なって重複度が上がる。

しかしどの場合でも、有限オイラー因子が生む追加零点はすべて**虚軸$\operatorname{Re}(s) = 0$上**にあり、開半平面$\operatorname{Re}(s) > 0$の零点には影響しない。また法$5$の非実原始指標$\eta \bmod 5$（$\eta(2) = i,\ \eta(-1) = \eta(4) = -1$）のように$\overline{\eta} \ne \eta$となる指標では、複素共役対称性が共役指標$\overline{\eta}$へ移る点に注意が要る。これらを次の命題にまとめよう。

<a id="prop-50-1"></a>
> **命題 50.1（一般のディリクレ$L$関数の全域接続と零点配置）**
> 任意の正整数$q' \in \mathbb{N}$と法$q'$のディリクレ指標$\chi \bmod q'$をとり、<!--ref:dirichlet-characters#thm-44-2|第{n}章 §{n}.3 定理 {n}.2-->[第44章 §44.3 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->による導手を$f \mid q'$、誘導元の原始指標を$\chi^* \bmod f$、パリティ$\mathfrak{a} \in \{0, 1\}$を$\chi^*(-1) = (-1)^{\mathfrak{a}}$（<!--ref:twisted-theta-functional-eq#def-49-1|第{n}章 定義 {n}.1-->[第49章 定義 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-1)<!--/ref-->）とする。
>
> 1. **全域への一意的接続・有限因子関係と共役対称性**
>    $\chi \ne \chi_{0, q'}$（すなわち$f > 1$）ならば$L(s, \chi)$は$\mathbb{C}$上の整関数へ、$\chi = \chi_{0, q'}$（すなわち$f = 1$）ならば$\mathbb{C} \setminus \{1\}$上正則で$s = 1$に留数$\frac{\varphi(q')}{q'}$の単純極をもつ有理型関数へ一意的に解析接続される。さらに$\mathbb{C} \setminus \{1\}$上（$f > 1$では$\mathbb{C}$全域）で
>
>    $$
>    \begin{aligned}
>    L(s, \chi) &= L(s, \chi^*)\prod_{\substack{p \in \mathcal{P} \\ p \mid q',\ p \nmid f}} \bigl(1 - \chi^*(p)p^{-s}\bigr), \\
>    \overline{L(s, \chi)} &= L(\overline{s}, \overline{\chi})
>    \end{aligned}
>    $$
>
>    が成り立つ。
> 2. **半平面$\operatorname{Re}(s) \ge 1$および$\operatorname{Re}(s) \le 0$の零点分類**
>    - 閉半平面$\operatorname{Re}(s) \ge 1$（ただし$\chi = \chi_{0, q'}$では$s \ne 1$）に$L(s, \chi)$の零点は存在しない。
>    - 原始指標$\chi^* \bmod f$の$\operatorname{Re}(s) \le 0$における$L(s, \chi^*)$の零点は、$f = 1$では$s = -2m$（$m \in \mathbb{N}$）、$f > 1$では$s = -2m - \mathfrak{a}$（$m \in \mathbb{Z}_{\ge 0}$；とくに$\mathfrak{a} = 0$のとき$s = 0$を含む）という単純零点のみであり、これらを**自明な零点**（trivial zeros）と呼ぶ。とくに$\operatorname{Re}(s) = 0$かつ$s \ne 0$には$L(s, \chi^*)$の零点は存在しない。
>    - 一般の$\chi \bmod q'$の$\operatorname{Re}(s) \le 0$における零点は、上記$L(s, \chi^*)$の自明な零点と、有限因子$1 - \chi^*(p)p^{-s}$（$p \mid q',\ p \nmid f$）が虚軸$\operatorname{Re}(s) = 0$上にもつ零点のみからなる。
> 3. **臨界帯への閉じ込めと非自明零点の対称性**
>    $\operatorname{Re}(\rho) > 0$を満たす$L(s, \chi)$の零点$\rho$はすべて**臨界帯**（critical strip）$0 < \operatorname{Re}(\rho) < 1$に属し、$\operatorname{Re}(s) > 0\ (s \ne 1)$上で$\operatorname{ord}_s\bigl(L(\cdot, \chi)\bigr) = \operatorname{ord}_s\bigl(L(\cdot, \chi^*)\bigr)$が成り立つ。さらに$0 < \operatorname{Re}(\rho) < 1$なる任意の$\rho$に対し、重複度の等式
>
>    $$
>    \begin{aligned}
>    \operatorname{ord}_\rho\bigl(L(\cdot, \chi^*)\bigr)
>    &= \operatorname{ord}_{1 - \rho}\bigl(L(\cdot, \overline{\chi^*})\bigr) \\
>    &= \operatorname{ord}_{\overline{\rho}}\bigl(L(\cdot, \overline{\chi^*})\bigr) \\
>    &= \operatorname{ord}_{1 - \overline{\rho}}\bigl(L(\cdot, \chi^*)\bigr)
>    \end{aligned}
>    $$
>
>    が成り立つ（$\rho$が$L(s, \chi^*)$の零点なら、$1 - \overline{\rho}$も同じ位数の$L(s, \chi^*)$の零点として臨界線$\operatorname{Re}(s) = \frac{1}{2}$に関して対称になる）。

**証明.**

**(1)**
$f = 1$（$\chi = \chi_{0, q'}$）のとき$L(s, \chi^*) = \zeta(s)$である。<!--ref:continuation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->より$\zeta(s)$は$\mathbb{C} \setminus \{1\}$上正則・$s = 1$に留数$1$の単純極をもつため、積$\zeta(s)\prod_{p \mid q'}(1 - p^{-s})$は$\mathbb{C} \setminus \{1\}$上正則かつ$s = 1$に留数$\prod_{p \mid q'}(1 - p^{-1}) = \varphi(q')/q'$（<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->）の単純極をもつ。<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->と有理型一致の定理（<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->）より、これが$L(s, \chi_{0, q'})$の一意的な解析接続を与える。

$f > 1$（$\chi \ne \chi_{0, q'}$）のときは、<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref--> (1)で原始指標の$L(s, \chi^*)$が$\mathbb{C}$上の整関数へ接続済みである。整関数である有限積$\prod_{p \mid q',\, p \nmid f}(1 - \chi^*(p)p^{-s})$との積は整関数となり、<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (2)と一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）から全域整関数接続と有限因子関係式を得る。

共役対称性は、領域$\Omega := \mathbb{C} \setminus \{1\}$（$f > 1$なら$\mathbb{C}$）上の正則関数$g(s) := L(s, \overline{\chi})$に対して$g^\#(s) := \overline{g(\overline{s})}$を定めると従う。<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->の証明と同様に$g^\#$も$\Omega$上正則であり、$\operatorname{Re}(s) > 1$で$g^\#(s) = \sum_{n=1}^\infty \chi(n)n^{-s} = L(s, \chi)$に一致するため、一致の定理により$\Omega$全域で$\overline{L(\overline{s}, \overline{\chi})} = L(s, \chi)$、すなわち$\overline{L(s, \chi)} = L(\overline{s}, \overline{\chi})$となる。

**(2)**
$\operatorname{Re}(s) > 1$での無零点性は<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->による。境界$\operatorname{Re}(s) = 1$では、任意の$t \in \mathbb{R} \setminus \{0\}$とすべての$\chi \bmod q'$に対し<!--ex:l1-nonvanishing#exr-46-2|第{n}章 問題 {n}.2-->[第46章 問題 46.2](../exercises/ex46.md#exr-46-2)<!--/ex-->で$L(1 + it, \chi) \ne 0$が、また非主指標では<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->より$L(1, \chi) \ne 0$が成立する。よって閉半平面$\operatorname{Re}(s) \ge 1$（極$s = 1$を除く）に零点はない。

次に原始指標$\chi^* \bmod f$の$\operatorname{Re}(s) \le 0$を調べる。$f = 1$（$L(s, \chi^*) = \zeta(s)$）では$\operatorname{Re}(s) < 0$の零点は<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->より$-2m$（$m \in \mathbb{N}$）の単純零点のみであり、$s = 0$では$\zeta(0) = -\frac{1}{2} \ne 0$（<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->）。また$s = it$（$t \in \mathbb{R} \setminus \{0\}$）では<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref--> (2)の$\xi(it, \chi_{0, 1}) = \xi(1 - it, \chi_{0, 1})$と$\zeta(1 - it) \ne 0$、$\Gamma$の無零点性（<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）から$\zeta(it) \ne 0$が従う。

$f > 1$の原始指標$\chi^* \bmod f$では、<!--ex:twisted-theta-functional-eq#exr-49-2|第{n}章 問題 {n}.2-->[第49章 問題 49.2](../exercises/ex49.md#exr-49-2)<!--/ex--> (2)で示した通り、$\operatorname{Re}(1 - s) \ge 1$での$\xi(1 - s, \overline{\chi^*}) \ne 0$と関数等式から$\operatorname{Re}(s) \le 0$全体で$\xi(s, \chi^*) \ne 0$となる。したがって定義式から$\operatorname{Re}(s) \le 0$の零点は$1/\Gamma\bigl(\frac{s + \mathfrak{a}}{2}\bigr)$の単純零点$-2m - \mathfrak{a}$（$m \in \mathbb{Z}_{\ge 0}$；$\mathfrak{a} = 0$の$s = 0$を含む）のみであり、とくに$\operatorname{Re}(s) = 0,\ s \ne 0$に零点はない。

一般の$\chi \bmod q'$では、有限積$\prod_{p \mid q',\, p \nmid f}(1 - \chi^*(p)p^{-s})$の各因子について$\lvert\chi^*(p)p^{-s}\rvert = p^{-\operatorname{Re}(s)}$となる。これが$1$に等しいのは$\operatorname{Re}(s) = 0$に限るため、有限因子は$\operatorname{Re}(s) < 0$に零点をもたず、$\operatorname{Re}(s) = 0$上にのみ追加零点を生む。

**(3)**
(2)より$\operatorname{Re}(\rho) > 0$なる$L(s, \chi)$の零点$\rho$はすべて$0 < \operatorname{Re}(\rho) < 1$に属する。この帯域では各有限因子$1 - \chi^*(p)p^{-s}$が正則かつ非零ゆえ$\operatorname{ord}_s\bigl(L(\cdot, \chi)\bigr) = \operatorname{ord}_s\bigl(L(\cdot, \chi^*)\bigr)$である。

また$0 < \operatorname{Re}(s) < 1$では$\operatorname{Re}\bigl(\frac{s + \mathfrak{a}}{2}\bigr) > 0$かつ$s \notin \{0, 1\}$であるため、<!--ref:twisted-theta-functional-eq#def-49-2|第{n}章 定義 {n}.2-->[第49章 定義 49.2](./ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-2)<!--/ref-->の因子$(f/\pi)^{(s + \mathfrak{a})/2}$と$\Gamma\bigl(\frac{s + \mathfrak{a}}{2}\bigr)$（<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|定理 {n}.2-->[定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）が$s$の近傍で正則かつ非零となる。よって局所因数分解（<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）により、$f = 1$でも$f > 1$でも$\operatorname{ord}_s\bigl(L(\cdot, \chi^*)\bigr) = \operatorname{ord}_s\bigl(\xi(\cdot, \chi^*)\bigr)$が成り立つ（$\overline{\chi^*}$も同様）。

$0 < \operatorname{Re}(\rho) < 1$を固定する。関数等式$\xi(s, \chi^*) = \varepsilon(\chi^*)\xi(1 - s, \overline{\chi^*})$（$\lvert\varepsilon(\chi^*)\rvert = 1$）において、$1 - s - (1 - \rho) = -(s - \rho)$ゆえ局所因数分解の位数を保つから、$\operatorname{ord}_\rho(\xi(\cdot, \chi^*)) = \operatorname{ord}_{1 - \rho}(\xi(\cdot, \overline{\chi^*}))$を得る。次に$\Omega := \{0 < \operatorname{Re}(s) < 1\}$上で正則関数$g(s) := \xi(s, \chi^*)$と$g^\#(s) := \overline{g(\overline{s})}$をとると、<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->より$\xi(s, \overline{\chi^*}) = g^\#(s)$が$\Omega$上で成り立つ。$\rho$の近傍で$g(s) = (s - \rho)^m h(s)$（$m = \operatorname{ord}_\rho(g),\ h(\rho) \ne 0$）と因数分解すれば、$\overline{\rho}$の十分小さい近傍で

$$
g^\#(s) = \overline{g(\overline{s})} = (s - \overline{\rho})^m h^\#(s)
$$

（$h^\#(s) := \overline{h(\overline{s})}$はその近傍で正則かつ$h^\#(\overline{\rho}) = \overline{h(\rho)} \ne 0$）となるから、$\operatorname{ord}_{\overline{\rho}}(\xi(\cdot, \overline{\chi^*})) = m = \operatorname{ord}_\rho(\xi(\cdot, \chi^*))$を得る。この$2$つの対称性を合成すれば$1 - \overline{\rho}$の等式も従う。$\blacksquare$

ここで非実指標に対する零点対称性の落とし穴を確かめておこう<!--mn:mn-50-2-->。$\zeta(s)$では指標が実（常に$1$）なので、$\rho$が零点なら$\overline{\rho}$も$1 - \rho$も同じ$\zeta(s)$の零点であった。しかし$\overline{\chi^*} \ne \chi^*$である非実指標（たとえば法$5$の$\eta \bmod 5,\ \eta(2) = i$）では、$s \mapsto \overline{s}$も$s \mapsto 1 - s$も単独では共役指標$L(s, \overline{\chi^*})$の零点へ移ってしまう。

::: margin mn-50-2 | 非実指標の零点配置の落とし穴 | 非実指標に対する零点対称性の落とし穴
非実指標$\chi^*$では$L(s, \chi^*)$の零点集合が実軸に関して対称になるとは限らず、$\rho$の複素共役$\overline{\rho}$は一般には別の関数$L(s, \overline{\chi^*})$の零点です。そのため臨界線$\operatorname{Re}(s) = \frac{1}{2}$の対称性は、$1 - \overline{\rho}$を同じ$L(s, \chi^*)$の中で対応づける形で現れます。
:::

これら$2$つの反転を合成した鏡像写像

$$
\rho = \beta + i\gamma \longmapsto 1 - \overline{\rho} = (1 - \beta) + i\gamma
$$

だけが、虚部$\gamma$を保ったまま実部を$\beta$から$1 - \beta$へ折り返し、**同じ関数$L(s, \chi^*)$自身の中**に臨界線$\operatorname{Re}(s) = \frac{1}{2}$対称の相棒を作る。なお実軸の開区間$(0, 1)$上に実零点が存在しないことを、この段階では仮定しない。

---

<a id="sec-50-2"></a>
## §50.2 ディリクレGRHの定式化と右半平面無零点条件の同値性

これでディリクレ$L$関数に対する一般化リーマン予想を定式化できる。

<a id="def-50-1"></a>
> **定義 50.1（ディリクレ$L$関数の非自明零点と一般化リーマン予想）**
> 1. 任意の正整数$q' \in \mathbb{N}$とディリクレ指標$\chi \bmod q'$に対し、$\operatorname{Re}(\rho) > 0$（<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](#prop-50-1)<!--/ref-->より$0 < \operatorname{Re}(\rho) < 1$と同値）を満たす$L(s, \chi)$の零点$\rho$を$L(s, \chi)$の**非自明零点**（nontrivial zero）という。
> 2. すべての正整数$q' \in \mathbb{N}$、すべてのディリクレ指標$\chi \bmod q'$、および$L(s, \chi)$のすべての非自明零点$\rho$に対して
>
>    $$
>    \operatorname{Re}(\rho) = \frac{1}{2}
>    $$
>
>    が成り立つという命題を、**ディリクレ$L$関数に対する一般化リーマン予想**（Generalized Riemann Hypothesis, 略称 GRH）という。とくに$q' = 1$（$L(s, \chi_{0, 1}) = \zeta(s)$）の場合が、<!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->のリーマン予想（RH）に一致する。

現代数学ではデデキントゼータ関数や保型$L$関数を含むさらに広い族に対してGRHを語ることもあるが、本書（および[`[Alp26]`](../references/bibliography.md#bib-alp26)・[`[Ser26]`](../references/bibliography.md#bib-ser26)）が対象とするのは<!--ref:dirichlet-grh#def-50-1|定義 {n}.1-->[定義 50.1](#def-50-1)<!--/ref-->のディリクレ$L$関数全体に対するGRH（その特別場合としてRHを含む）である。

帰着の証明では、$\operatorname{Re}(\rho) = \frac{1}{2}$を直接示す代わりに、任意のしきい値$\beta \in (\frac{1}{2}, 1)$ごとに「$\operatorname{Re}(s) > \beta$（$s \ne 1$）に零点がない」という形へ言い換えておく。

<a id="thm-50-1"></a>
> **定理 50.1（ディリクレGRHの同値条件と原始指標・無零点半平面への帰着）**
> 次の$4$つの命題は互いに同値である。
>
> 1. ディリクレ$L$関数に対する一般化リーマン予想（<!--ref:dirichlet-grh#def-50-1|定義 {n}.1-->[定義 50.1](#def-50-1)<!--/ref-->）が成り立つ。
> 2. すべての正整数$f \in \mathbb{N}$とすべての**原始**ディリクレ指標$\chi^* \bmod f$に対し、$L(s, \chi^*)$のすべての非自明零点$\rho$は$\operatorname{Re}(\rho) = \frac{1}{2}$を満たす。
> 3. すべての$q' \in \mathbb{N}$、すべての$\chi \bmod q'$、および$\operatorname{Re}(s) > \frac{1}{2}$かつ$s \ne 1$を満たすすべての$s \in \mathbb{C}$に対し、$L(s, \chi) \ne 0$が成り立つ。
> 4. すべての実数$\beta \in (\frac{1}{2}, 1)$ごとに、すべての$q' \in \mathbb{N}$、すべての$\chi \bmod q'$、および$\operatorname{Re}(s) > \beta$かつ$s \ne 1$を満たすすべての$s \in \mathbb{C}$に対し、$L(s, \chi) \ne 0$が成り立つ。

**証明.**

**(1) $\implies$ (2)**
原始指標は一般のディリクレ指標の一部であるから直ちに従う。

**(2) $\implies$ (3)**
任意の$q' \in \mathbb{N}$、$\chi \bmod q'$、および$\operatorname{Re}(s) > \frac{1}{2}$（$s \ne 1$）をとる。$L(s, \chi) = 0$と仮定し、$\chi$を誘導する導手$f \mid q'$の原始指標$\chi^* \bmod f$へ移すと、<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](#prop-50-1)<!--/ref--> (3)より$L(s, \chi^*) = 0$となって$s$は$L(s, \chi^*)$の非自明零点になる。仮定(2)から$\operatorname{Re}(s) = \frac{1}{2}$となり、$\operatorname{Re}(s) > \frac{1}{2}$に矛盾する。

**(3) $\implies$ (4)**
任意の$\beta \in (\frac{1}{2}, 1)$をとる。$\operatorname{Re}(s) > \beta$かつ$s \ne 1$ならば$\operatorname{Re}(s) > \frac{1}{2}$かつ$s \ne 1$であるから、(3)より$L(s, \chi) \ne 0$が成り立つ。

**(4) $\implies$ (1)**
任意の$q' \in \mathbb{N}$、$\chi \bmod q'$、および$L(s, \chi)$の非自明零点$\rho$をとる。<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](#prop-50-1)<!--/ref--> (3)より$0 < \operatorname{Re}(\rho) < 1$、かつ誘導元の原始指標$\chi^* \bmod f$でも$L(\rho, \chi^*) = 0$である。

もし$\operatorname{Re}(\rho) > \frac{1}{2}$ならば$\beta := \frac{1}{2}\bigl(\frac{1}{2} + \operatorname{Re}(\rho)\bigr) \in (\frac{1}{2}, 1)$が(4)に反する。他方$\operatorname{Re}(\rho) < \frac{1}{2}$ならば、同命題(3)より$1 - \overline{\rho}$も$L(s, \chi^*)$の零点かつ$\operatorname{Re}(1 - \overline{\rho}) = 1 - \operatorname{Re}(\rho) > \frac{1}{2}$となるため、再び$\beta := \frac{1}{2}\bigl(\frac{1}{2} + 1 - \operatorname{Re}(\rho)\bigr) \in (\frac{1}{2}, 1)$が(4)に反する。よって$\operatorname{Re}(\rho) = \frac{1}{2}$である。$\blacksquare$

---

<a id="sec-50-3"></a>
## §50.3 演習問題

---

<a id="col-50-01"></a>
