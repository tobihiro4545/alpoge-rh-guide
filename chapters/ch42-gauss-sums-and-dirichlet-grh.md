# 第<!--chnum:dirichlet-grh-->42<!--/chnum-->章 一般化リーマン予想（GRH）と二次ひねり素数和の片側帰着

**第V部「片側帰着とディリクレ$L$関数」**（<!--ch:landau-positivity..dirichlet-grh-->[第36章](./ch36-landau-positivity-and-oscillation.md)〜[第42章](./ch42-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）の最終章として、ここまで独立に育ててきた$2$つの流れを合流させる。前半の<!--ch:landau-positivity..smoothed-reduction-->[第36章](./ch36-landau-positivity-and-oscillation.md)〜[第37章](./ch37-landau-theorem-and-smoothed-reduction.md)<!--/ch-->では、$\zeta(s)$に対しランダウの正値性定理を軸に素数冪和の片側上界から無零点性を引き出した。

後半の<!--ch:dirichlet-characters..gauss-sums-functional-eq-->[第38章](./ch38-dirichlet-characters-and-l-functions.md)〜[第41章](./ch41-gauss-sums-and-functional-equation.md)<!--/ch-->では、ディリクレ$L$関数$L(s, \chi)$の解析接続、直線$\operatorname{Re}(s) = 1$上の無零点性、そして原始指標の関数等式を築いた。これらを結び、すべてのディリクレ$L$関数に対する一般化リーマン予想（GRH）を片側評価へ帰着させるのが本章の目標である。

本書の主軸である**ルーク・サーナウ**（Luke Sernau）の短縮・再構成版[`[Ser26]`](../references/bibliography.md#bib-ser26)（および**マイケル・ルビンスタイン**による短縮版解説v1.5.15[`[Rub26]`](../references/bibliography.md#bib-rub26)）は、すべてのディリクレ$L$関数に対する**一般化リーマン予想**（GRH）を素数冪和の片側評価へ帰着させる。そのためには、<!--ch:smoothed-reduction-->[第37章](./ch37-landau-theorem-and-smoothed-reduction.md)<!--/ch-->で扱った$\zeta(s)$単体の長い窓$[Y, Y^{3/2}]$とは別の仕掛けが必要になる。合同条件$n \equiv 1 \pmod q$による絞り込みと、素数$d \equiv 7 \pmod 8$の原始実奇指標$\chi_{-d}$による重み$(1 - \chi_{-d}(n))$を組み合わせた**二重フィルタ付き残差$R_q(x)$**がそれである。

本章は$4$つの節で帰着定理を組み立てる。<!--ref:dirichlet-grh#sec-42-1|§{n}.1-->[§42.1](#sec-42-1)<!--/ref-->で一般の法$q'$の零点配置を整理してディリクレGRHを定式化し、<!--ref:dirichlet-grh#sec-42-2|§{n}.2-->[§42.2](#sec-42-2)<!--/ref-->で素数冪重み$\lambda(n)$・整関数$L^*_\chi(s)$・残差$R_q(x)$を導入する。続く<!--ref:dirichlet-grh#sec-42-3|§{n}.3-->[§42.3](#sec-42-3)<!--/ref-->でメリン型積分表示と留数公式を導いて留数の符号を調べ、<!--ref:dirichlet-grh#sec-42-4|§{n}.4-->[§42.4](#sec-42-4)<!--/ref-->で二次ひねり族の同時非消滅定理を用いて十分大きなすべての実数$x$における片側帰着を証明する。実際に$R_{q_0}(x)$の上界を示す過程は<!--ch:number-fields..main-inequality-->[第43章](./ch43-number-fields-and-inert-primes.md)〜[第58章](./ch58-main-inequality-and-completion.md)<!--/ch-->で担うが、本章では素数和の片側評価から零点の位置を導く論理を整える。

---

<a id="sec-42-1"></a>
## §42.1 臨界帯の零点とGRH

::: prereq
### 一致の定理と有理型関数の位数 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
正則関数の一致の定理と、有理型関数の零点・極の局所因数分解および位数$\operatorname{ord}_a(f)$。

### $\Gamma(s)$の極と無零点性 | <!--ref:gamma-function#thm-12-1|第{n}章 §{n}.1 定理 {n}.1-->[第12章 §12.1 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|§{n}.2 定理 {n}.2-->[§12.2 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->
$\Gamma(s)$が$\mathbb{C} \setminus \mathbb{Z}_{\le 0}$上で正則かつ非零であり、各非正整数$s = -n$（$n \in \mathbb{Z}_{\ge 0}$）に単純極をもつこと。

### $\zeta(s)$の有理型接続と自明な零点 | <!--ref:continuation#thm-13-1|第{n}章 §{n}.2 定理 {n}.1-->[第13章 §13.2 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->・<!--ref:functional-equation#thm-14-1|第{n}章 §{n}.1 定理 {n}.1-->[第14章 §14.1 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->
$\zeta(s)$の$\mathbb{C} \setminus \{1\}$への有理型接続（$s = 1$は留数$1$の単純極）と、$\operatorname{Re}(s) < 0$の零点が負の偶数$-2m$に限られること。

### 導手・原始指標と有限オイラー因子 | <!--ref:dirichlet-characters#thm-38-2|第{n}章 §{n}.3 定理 {n}.2-->[第38章 §38.3 定理 38.2](./ch38-dirichlet-characters-and-l-functions.md#thm-38-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 §{n}.1 命題 {n}.1-->[第39章 §39.1 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref-->
$\chi(n) = \chi_{0, q}(n)\chi^*(n)$なる導手$f \mid q$と原始指標$\chi^*$の一意性、$\operatorname{Re}(s) > 1$の無零点性、および有限因子関係式。

### 直線$\operatorname{Re}(s) = 1$上の無零点性 | <!--ref:primes-in-progressions#prop-40-1|第{n}章 §{n}.2 命題 {n}.1-->[第40章 §40.2 命題 40.1](./ch40-nonvanishing-l1-and-dirichlet-theorem.md#prop-40-1)<!--/ref-->・<!--ex:primes-in-progressions#exr-40-2|第{n}章 問題 {n}.2-->[第40章 問題 40.2](../exercises/ex40.md#exr-40-2)<!--/ex-->
すべての非主指標$\chi \ne \chi_0$に対する$L(1, \chi) \ne 0$、およびすべての指標$\chi$と$t \in \mathbb{R} \setminus \{0\}$に対する$L(1 + it, \chi) \ne 0$。

### パリティと完備化ディリクレ$L$関数 | <!--ref:gauss-sums-functional-eq#def-41-3|第{n}章 §{n}.3 定義 {n}.3-->[第41章 §41.3 定義 41.3](./ch41-gauss-sums-and-functional-equation.md#def-41-3)<!--/ref-->・<!--ref:gauss-sums-functional-eq#def-41-4|§{n}.4 定義 {n}.4-->[§41.4 定義 41.4](./ch41-gauss-sums-and-functional-equation.md#def-41-4)<!--/ref-->
パリティ$\mathfrak{a} \in \{0, 1\}$と根数$\varepsilon(\chi)$、および原始指標$\chi \bmod f$の完備化$\xi(s, \chi) = (f/\pi)^{(s + \mathfrak{a})/2}\Gamma((s + \mathfrak{a})/2)L(s, \chi)$。

### 原始指標の関数等式と自明な零点 | <!--ref:gauss-sums-functional-eq#thm-41-3|第{n}章 §{n}.4 定理 {n}.3-->[第41章 §41.4 定理 41.3](./ch41-gauss-sums-and-functional-equation.md#thm-41-3)<!--/ref-->・<!--ex:gauss-sums-functional-eq#exr-41-4|第{n}章 問題 {n}.4-->[第41章 問題 41.4](../exercises/ex41.md#exr-41-4)<!--/ex-->
$\xi(s, \chi) = \varepsilon(\chi)\xi(1 - s, \overline{\chi})$、共役対称性、$q = 1$の$\xi(s, \chi_{0, 1})$、および$f > 1$における$\operatorname{Re}(s) \le 0$の単純零点$-2m - \mathfrak{a}$。
:::

まず記号の衝突を避けるため、本節と<!--ref:dirichlet-grh#sec-42-4|§{n}.4-->[§42.4](#sec-42-4)<!--/ref-->でGRHの対象とするディリクレ指標の法を$q' \in \mathbb{N}$と記す<!--mn:mn-42-1-->。次節以降で使う帰着の補助法$q$や$q_0 = 18480 q'$は、$q'$の倍数として後から構成する別の法であり、最初から両者を区別して扱う。

::: margin mn-42-1 | 二種類の法$q'$と$q$の区別 | 対象とするディリクレ指標の法を
本節で零点を論じる任意の指標の法$q'$は、次節の二重フィルタや$q_0 = 18480 q'$の補助法$q$と別の役割をもちます。$q'$は調べたい指標本来の法であり、$q$は帰着の道具として導入する法です。
:::

具体的な法$q'$で、ディリクレ$L$関数の零点と極が複素平面上のどこに現れるかを確かめよう。第$1$に$q' = 1$の自明指標は$L(s, \chi_{0, 1}) = \zeta(s)$であり、$s = 1$に$1$位の極をもち、$\operatorname{Re}(s) \le 0$の零点は負の偶数$-2, -4, \dots$のみである（$\zeta(0) = -\frac{1}{2} \ne 0$）。第$2$に法$q' = 3$の原始奇指標$\chi_3 \bmod 3$（$\chi_3(1) = 1,\ \chi_3(2) = -1$）は導手$f = 3,\ \mathfrak{a} = 1$であり、$L(s, \chi_3)$は整関数で$\operatorname{Re}(s) \le 0$の零点は負の奇数$-1, -3, \dots$に限られる（<!--ex:gauss-sums-functional-eq#exr-41-4|第{n}章 問題 {n}.4-->[第41章 問題 41.4](../exercises/ex41.md#exr-41-4)<!--/ex-->）。

第$3$の例が非原始指標である。$\chi_3$を法$q' = 12$へ誘導した指標$\chi(n) := \chi_{0, 12}(n)\chi_3(n)$では、$p \mid 12$かつ$p \nmid 3$なる素数は$p = 2$のみゆえ、<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref-->より

$$
L(s, \chi) = L(s, \chi_3)(1 + 2^{-s})
$$

となる。因子$1 + 2^{-s}$は虚軸$\operatorname{Re}(s) = 0$上の点$s = -\frac{i\pi(2k + 1)}{\log 2}$（$k \in \mathbb{Z}$）で零になる。

誘導によって追加零点が現れるか否かや、その位置は素因数の関係に左右される。たとえば法$4$の原始指標$\chi_4$を法$8$へ誘導する場合のように$q'$と$f$の素因数が一致するときは、$p \mid q'$かつ$p \nmid f$なる素数がなく有限積が空積$1$となるため追加零点は生じない（<!--ref:gauss-sums-functional-eq#sec-41-4|第{n}章 §{n}.4-->[第41章 §41.4](./ch41-gauss-sums-and-functional-equation.md#sec-41-4)<!--/ref-->）。他方、法$6$の主指標$\chi_{0, 6}$では$s = 0$が零点に加わり、また$f > 1$の偶指標$\chi^* \bmod f$（$\mathfrak{a} = 0$、たとえば法$5$の二次指標$\chi_5$）を$\chi^*(p) = 1$なる素数$p$を含む法$q'$（$q' = 55$の$p = 11$など）へ誘導すると、$1 - p^{-s}$の零点$s = 0$が$L(s, \chi^*)$の自明な零点$s = 0$に重なって重複度が上がる。

しかしどの場合でも、有限オイラー因子が生む追加零点はすべて**虚軸$\operatorname{Re}(s) = 0$上**にあり、開半平面$\operatorname{Re}(s) > 0$の零点には影響しない。また法$5$の非実原始指標$\eta \bmod 5$（$\eta(2) = i,\ \eta(-1) = \eta(4) = -1$）のように$\overline{\eta} \ne \eta$となる指標では、複素共役対称性が共役指標$\overline{\eta}$へ移る点に注意が要る。これらを次の命題にまとめよう。

<a id="prop-42-1"></a>
> **命題 42.1（一般のディリクレ$L$関数の全域接続と零点配置）**
> 任意の正整数$q' \in \mathbb{N}$と法$q'$のディリクレ指標$\chi \bmod q'$をとり、<!--ref:dirichlet-characters#thm-38-2|第{n}章 §{n}.3 定理 {n}.2-->[第38章 §38.3 定理 38.2](./ch38-dirichlet-characters-and-l-functions.md#thm-38-2)<!--/ref-->による導手を$f \mid q'$、誘導元の原始指標を$\chi^* \bmod f$、パリティ$\mathfrak{a} \in \{0, 1\}$を$\chi^*(-1) = (-1)^{\mathfrak{a}}$（<!--ref:gauss-sums-functional-eq#def-41-3|第{n}章 定義 {n}.3-->[第41章 定義 41.3](./ch41-gauss-sums-and-functional-equation.md#def-41-3)<!--/ref-->）とする。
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
$f = 1$（$\chi = \chi_{0, q'}$）のとき$L(s, \chi^*) = \zeta(s)$である。<!--ref:continuation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->より$\zeta(s)$は$\mathbb{C} \setminus \{1\}$上正則・$s = 1$に留数$1$の単純極をもつため、積$\zeta(s)\prod_{p \mid q'}(1 - p^{-s})$は$\mathbb{C} \setminus \{1\}$上正則かつ$s = 1$に留数$\prod_{p \mid q'}(1 - p^{-1}) = \varphi(q')/q'$（<!--ref:dirichlet-characters#lem-38-2|第{n}章 補題 {n}.2-->[第38章 補題 38.2](./ch38-dirichlet-characters-and-l-functions.md#lem-38-2)<!--/ref-->）の単純極をもつ。<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref-->と有理型一致の定理（<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->）より、これが$L(s, \chi_{0, q'})$の一意的な解析接続を与える。

$f > 1$（$\chi \ne \chi_{0, q'}$）のときは、<!--ref:gauss-sums-functional-eq#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-functional-equation.md#thm-41-3)<!--/ref--> (1)で原始指標の$L(s, \chi^*)$が$\mathbb{C}$上の整関数へ接続済みである。整関数である有限積$\prod_{p \mid q',\, p \nmid f}(1 - \chi^*(p)p^{-s})$との積は整関数となり、<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref--> (2)と一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）から全域整関数接続と有限因子関係式を得る。

共役対称性は、領域$\Omega := \mathbb{C} \setminus \{1\}$（$f > 1$なら$\mathbb{C}$）上の正則関数$g(s) := L(s, \overline{\chi})$に対して$g^\#(s) := \overline{g(\overline{s})}$を定めると従う。<!--ref:gauss-sums-functional-eq#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-functional-equation.md#thm-41-3)<!--/ref-->の証明と同様に$g^\#$も$\Omega$上正則であり、$\operatorname{Re}(s) > 1$で$g^\#(s) = \sum_{n=1}^\infty \chi(n)n^{-s} = L(s, \chi)$に一致するため、一致の定理により$\Omega$全域で$\overline{L(\overline{s}, \overline{\chi})} = L(s, \chi)$、すなわち$\overline{L(s, \chi)} = L(\overline{s}, \overline{\chi})$となる。

**(2)**
$\operatorname{Re}(s) > 1$での無零点性は<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref-->による。境界$\operatorname{Re}(s) = 1$では、任意の$t \in \mathbb{R} \setminus \{0\}$とすべての$\chi \bmod q'$に対し<!--ex:primes-in-progressions#exr-40-2|第{n}章 問題 {n}.2-->[第40章 問題 40.2](../exercises/ex40.md#exr-40-2)<!--/ex-->で$L(1 + it, \chi) \ne 0$が、また非主指標では<!--ref:primes-in-progressions#prop-40-1|第{n}章 命題 {n}.1-->[第40章 命題 40.1](./ch40-nonvanishing-l1-and-dirichlet-theorem.md#prop-40-1)<!--/ref-->より$L(1, \chi) \ne 0$が成立する。よって閉半平面$\operatorname{Re}(s) \ge 1$（極$s = 1$を除く）に零点はない。

次に原始指標$\chi^* \bmod f$の$\operatorname{Re}(s) \le 0$を調べる。$f = 1$（$L(s, \chi^*) = \zeta(s)$）では$\operatorname{Re}(s) < 0$の零点は<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->より$-2m$（$m \in \mathbb{N}$）の単純零点のみであり、$s = 0$では$\zeta(0) = -\frac{1}{2} \ne 0$（<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->）。また$s = it$（$t \in \mathbb{R} \setminus \{0\}$）では<!--ref:gauss-sums-functional-eq#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-functional-equation.md#thm-41-3)<!--/ref--> (2)の$\xi(it, \chi_{0, 1}) = \xi(1 - it, \chi_{0, 1})$と$\zeta(1 - it) \ne 0$、$\Gamma$の無零点性（<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）から$\zeta(it) \ne 0$が従う。

$f > 1$の原始指標$\chi^* \bmod f$では、<!--ex:gauss-sums-functional-eq#exr-41-4|第{n}章 問題 {n}.4-->[第41章 問題 41.4](../exercises/ex41.md#exr-41-4)<!--/ex--> (2)で示した通り、$\operatorname{Re}(1 - s) \ge 1$での$\xi(1 - s, \overline{\chi^*}) \ne 0$と関数等式から$\operatorname{Re}(s) \le 0$全体で$\xi(s, \chi^*) \ne 0$となる。したがって定義式から$\operatorname{Re}(s) \le 0$の零点は$1/\Gamma\bigl(\frac{s + \mathfrak{a}}{2}\bigr)$の単純零点$-2m - \mathfrak{a}$（$m \in \mathbb{Z}_{\ge 0}$；$\mathfrak{a} = 0$の$s = 0$を含む）のみであり、とくに$\operatorname{Re}(s) = 0,\ s \ne 0$に零点はない。

一般の$\chi \bmod q'$では、有限積$\prod_{p \mid q',\, p \nmid f}(1 - \chi^*(p)p^{-s})$の各因子について$\lvert\chi^*(p)p^{-s}\rvert = p^{-\operatorname{Re}(s)}$となる。これが$1$に等しいのは$\operatorname{Re}(s) = 0$に限るため、有限因子は$\operatorname{Re}(s) < 0$に零点をもたず、$\operatorname{Re}(s) = 0$上にのみ追加零点を生む。

**(3)**
(2)より$\operatorname{Re}(\rho) > 0$なる$L(s, \chi)$の零点$\rho$はすべて$0 < \operatorname{Re}(\rho) < 1$に属する。この帯域では各有限因子$1 - \chi^*(p)p^{-s}$が正則かつ非零ゆえ$\operatorname{ord}_s\bigl(L(\cdot, \chi)\bigr) = \operatorname{ord}_s\bigl(L(\cdot, \chi^*)\bigr)$である。

また$0 < \operatorname{Re}(s) < 1$では$\operatorname{Re}\bigl(\frac{s + \mathfrak{a}}{2}\bigr) > 0$かつ$s \notin \{0, 1\}$であるため、<!--ref:gauss-sums-functional-eq#def-41-4|第{n}章 定義 {n}.4-->[第41章 定義 41.4](./ch41-gauss-sums-and-functional-equation.md#def-41-4)<!--/ref-->の因子$(f/\pi)^{(s + \mathfrak{a})/2}$と$\Gamma\bigl(\frac{s + \mathfrak{a}}{2}\bigr)$（<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|定理 {n}.2-->[定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）が$s$の近傍で正則かつ非零となる。よって局所因数分解（<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）により、$f = 1$でも$f > 1$でも$\operatorname{ord}_s\bigl(L(\cdot, \chi^*)\bigr) = \operatorname{ord}_s\bigl(\xi(\cdot, \chi^*)\bigr)$が成り立つ（$\overline{\chi^*}$も同様）。

$0 < \operatorname{Re}(\rho) < 1$を固定する。関数等式$\xi(s, \chi^*) = \varepsilon(\chi^*)\xi(1 - s, \overline{\chi^*})$（$\lvert\varepsilon(\chi^*)\rvert = 1$）において、$1 - s - (1 - \rho) = -(s - \rho)$ゆえ局所因数分解の位数を保つから、$\operatorname{ord}_\rho(\xi(\cdot, \chi^*)) = \operatorname{ord}_{1 - \rho}(\xi(\cdot, \overline{\chi^*}))$を得る。次に$\Omega := \{0 < \operatorname{Re}(s) < 1\}$上で正則関数$g(s) := \xi(s, \chi^*)$と$g^\#(s) := \overline{g(\overline{s})}$をとると、<!--ref:gauss-sums-functional-eq#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-functional-equation.md#thm-41-3)<!--/ref-->より$\xi(s, \overline{\chi^*}) = g^\#(s)$が$\Omega$上で成り立つ。$\rho$の近傍で$g(s) = (s - \rho)^m h(s)$（$m = \operatorname{ord}_\rho(g),\ h(\rho) \ne 0$）と因数分解すれば、$\overline{\rho}$の十分小さい近傍で

$$
g^\#(s) = \overline{g(\overline{s})} = (s - \overline{\rho})^m h^\#(s)
$$

（$h^\#(s) := \overline{h(\overline{s})}$はその近傍で正則かつ$h^\#(\overline{\rho}) = \overline{h(\rho)} \ne 0$）となるから、$\operatorname{ord}_{\overline{\rho}}(\xi(\cdot, \overline{\chi^*})) = m = \operatorname{ord}_\rho(\xi(\cdot, \chi^*))$を得る。この$2$つの対称性を合成すれば$1 - \overline{\rho}$の等式も従う。$\blacksquare$

ここで非実指標に対する零点対称性の落とし穴を確かめておこう<!--mn:mn-42-2-->。$\zeta(s)$では指標が実（常に$1$）なので、$\rho$が零点なら$\overline{\rho}$も$1 - \rho$も同じ$\zeta(s)$の零点であった。しかし$\overline{\chi^*} \ne \chi^*$である非実指標（たとえば法$5$の$\eta \bmod 5,\ \eta(2) = i$）では、$s \mapsto \overline{s}$も$s \mapsto 1 - s$も単独では共役指標$L(s, \overline{\chi^*})$の零点へ移ってしまう。

::: margin mn-42-2 | 非実指標の零点配置の落とし穴 | 非実指標に対する零点対称性の落とし穴
非実指標$\chi^*$では$L(s, \chi^*)$の零点集合が実軸に関して対称になるとは限らず、$\rho$の複素共役$\overline{\rho}$は一般には別の関数$L(s, \overline{\chi^*})$の零点です。そのため臨界線$\operatorname{Re}(s) = \frac{1}{2}$の対称性は、$1 - \overline{\rho}$を同じ$L(s, \chi^*)$の中で対応づける形で現れます。
:::

これら$2$つの反転を合成した鏡像写像

$$
\rho = \beta + i\gamma \longmapsto 1 - \overline{\rho} = (1 - \beta) + i\gamma
$$

だけが、虚部$\gamma$を保ったまま実部を$\beta$から$1 - \beta$へ折り返し、**同じ関数$L(s, \chi^*)$自身の中**に臨界線$\operatorname{Re}(s) = \frac{1}{2}$対称の相棒を作る。なお実軸の開区間$(0, 1)$上に実零点が存在しないことを、この段階では仮定しない。

これでディリクレ$L$関数に対する一般化リーマン予想を定式化できる。

<a id="def-42-1"></a>
> **定義 42.1（ディリクレ$L$関数の非自明零点と一般化リーマン予想）**
> 1. 任意の正整数$q' \in \mathbb{N}$とディリクレ指標$\chi \bmod q'$に対し、$\operatorname{Re}(\rho) > 0$（<!--ref:dirichlet-grh#prop-42-1|命題 {n}.1-->[命題 42.1](#prop-42-1)<!--/ref-->より$0 < \operatorname{Re}(\rho) < 1$と同値）を満たす$L(s, \chi)$の零点$\rho$を$L(s, \chi)$の**非自明零点**（nontrivial zero）という。
> 2. すべての正整数$q' \in \mathbb{N}$、すべてのディリクレ指標$\chi \bmod q'$、および$L(s, \chi)$のすべての非自明零点$\rho$に対して
>
>    $$
>    \operatorname{Re}(\rho) = \frac{1}{2}
>    $$
>
>    が成り立つという命題を、**ディリクレ$L$関数に対する一般化リーマン予想**（Generalized Riemann Hypothesis, 略称 GRH）という。とくに$q' = 1$（$L(s, \chi_{0, 1}) = \zeta(s)$）の場合が、<!--ref:zeros#def-17-3|第{n}章 §{n}.4 定義 {n}.3-->[第17章 §17.4 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->のリーマン予想（RH）に一致する。

現代数学ではデデキントゼータ関数や保型$L$関数を含むさらに広い族に対してGRHを語ることもあるが、本書（および[`[Alp26]`](../references/bibliography.md#bib-alp26)・[`[Ser26]`](../references/bibliography.md#bib-ser26)）が対象とするのは<!--ref:dirichlet-grh#def-42-1|定義 {n}.1-->[定義 42.1](#def-42-1)<!--/ref-->のディリクレ$L$関数全体に対するGRH（その特別場合としてRHを含む）である。

帰着の証明では、$\operatorname{Re}(\rho) = \frac{1}{2}$を直接示す代わりに、任意のしきい値$\beta \in (\frac{1}{2}, 1)$ごとに「$\operatorname{Re}(s) > \beta$（$s \ne 1$）に零点がない」という形へ言い換えておく。

<a id="thm-42-1"></a>
> **定理 42.1（ディリクレGRHの同値条件と原始指標・無零点半平面への帰着）**
> 次の$4$つの命題は互いに同値である。
>
> 1. ディリクレ$L$関数に対する一般化リーマン予想（<!--ref:dirichlet-grh#def-42-1|定義 {n}.1-->[定義 42.1](#def-42-1)<!--/ref-->）が成り立つ。
> 2. すべての正整数$f \in \mathbb{N}$とすべての**原始**ディリクレ指標$\chi^* \bmod f$に対し、$L(s, \chi^*)$のすべての非自明零点$\rho$は$\operatorname{Re}(\rho) = \frac{1}{2}$を満たす。
> 3. すべての$q' \in \mathbb{N}$、すべての$\chi \bmod q'$、および$\operatorname{Re}(s) > \frac{1}{2}$かつ$s \ne 1$を満たすすべての$s \in \mathbb{C}$に対し、$L(s, \chi) \ne 0$が成り立つ。
> 4. すべての実数$\beta \in (\frac{1}{2}, 1)$ごとに、すべての$q' \in \mathbb{N}$、すべての$\chi \bmod q'$、および$\operatorname{Re}(s) > \beta$かつ$s \ne 1$を満たすすべての$s \in \mathbb{C}$に対し、$L(s, \chi) \ne 0$が成り立つ。

**証明.**

**(1) $\implies$ (2)**
原始指標は一般のディリクレ指標の一部であるから直ちに従う。

**(2) $\implies$ (3)**
任意の$q' \in \mathbb{N}$、$\chi \bmod q'$、および$\operatorname{Re}(s) > \frac{1}{2}$（$s \ne 1$）をとる。$L(s, \chi) = 0$と仮定し、$\chi$を誘導する導手$f \mid q'$の原始指標$\chi^* \bmod f$へ移すと、<!--ref:dirichlet-grh#prop-42-1|命題 {n}.1-->[命題 42.1](#prop-42-1)<!--/ref--> (3)より$L(s, \chi^*) = 0$となって$s$は$L(s, \chi^*)$の非自明零点になる。仮定(2)から$\operatorname{Re}(s) = \frac{1}{2}$となり、$\operatorname{Re}(s) > \frac{1}{2}$に矛盾する。

**(3) $\implies$ (4)**
任意の$\beta \in (\frac{1}{2}, 1)$をとる。$\operatorname{Re}(s) > \beta$かつ$s \ne 1$ならば$\operatorname{Re}(s) > \frac{1}{2}$かつ$s \ne 1$であるから、(3)より$L(s, \chi) \ne 0$が成り立つ。

**(4) $\implies$ (1)**
任意の$q' \in \mathbb{N}$、$\chi \bmod q'$、および$L(s, \chi)$の非自明零点$\rho$をとる。<!--ref:dirichlet-grh#prop-42-1|命題 {n}.1-->[命題 42.1](#prop-42-1)<!--/ref--> (3)より$0 < \operatorname{Re}(\rho) < 1$、かつ誘導元の原始指標$\chi^* \bmod f$でも$L(\rho, \chi^*) = 0$である。

もし$\operatorname{Re}(\rho) > \frac{1}{2}$ならば$\beta := \frac{1}{2}\bigl(\frac{1}{2} + \operatorname{Re}(\rho)\bigr) \in (\frac{1}{2}, 1)$が(4)に反する。他方$\operatorname{Re}(\rho) < \frac{1}{2}$ならば、同命題(3)より$1 - \overline{\rho}$も$L(s, \chi^*)$の零点かつ$\operatorname{Re}(1 - \overline{\rho}) = 1 - \operatorname{Re}(\rho) > \frac{1}{2}$となるため、再び$\beta := \frac{1}{2}\bigl(\frac{1}{2} + 1 - \operatorname{Re}(\rho)\bigr) \in (\frac{1}{2}, 1)$が(4)に反する。よって$\operatorname{Re}(\rho) = \frac{1}{2}$である。$\blacksquare$

---

<a id="sec-42-2"></a>
## §42.2 素数冪の重みと残差

::: prereq
### 除去可能特異点と有理型関数の位数 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
有界な孤立特異点の正則補完と、対数微分$f'/f$が零点・極でもつ単純極の留数$\operatorname{ord}_a(f)$。

### 指標の直交関係と中国剰余定理 | <!--ref:dirichlet-characters#thm-38-1|第{n}章 §{n}.2 定理 {n}.1-->[第38章 §38.2 定理 38.1](./ch38-dirichlet-characters-and-l-functions.md#thm-38-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-38-2|§{n}.3 補題 {n}.2-->[§38.3 補題 38.2](./ch38-dirichlet-characters-and-l-functions.md#lem-38-2)<!--/ref-->
合同類検出公式$\frac{1}{\varphi(q)}\sum_{\psi \bmod q}\psi(n) = \mathbf{1}_{n \equiv 1 \pmod q}$と、互いに素な法に対する中国剰余定理。

### 素数$d \equiv 7 \pmod 8$の原始実奇指標$\chi_{-d}$ | <!--ref:gauss-sums-functional-eq#cor-41-1|第{n}章 §{n}.2 系 {n}.1-->[第41章 §41.2 系 41.1](./ch41-gauss-sums-and-functional-equation.md#cor-41-1)<!--/ref-->
$d \equiv 7 \pmod 8$なる素数$d$に対し、$\chi_{-d}(n) = \left(\frac{n}{d}\right)$が法$d$の原始実奇指標であり、$\chi_{-d}(2) = 1$、奇素数$p$に対し$(-d/p) = (p/d)$となること。

### ディリクレ$L$関数の全域接続と非消滅 | <!--ref:dirichlet-grh#prop-42-1|§{n}.1 命題 {n}.1-->[§42.1 命題 42.1](#prop-42-1)<!--/ref-->
任意のディリクレ指標の$L$関数の$\mathbb{C} \setminus \{1\}$への有理型接続、単純極の留数$\frac{\varphi(q)}{q}$、および$L(1, \chi) \ne 0$（非主指標）。
:::

<!--ch:smoothed-reduction-->[第37章](./ch37-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の$\zeta(s)$単独の帰着と異なり、法$q \in \mathbb{N}$の全指標$\psi \bmod q$を同時に捉え、さらに後続章で虚$2$次体$\mathbb{Q}(\sqrt{-d})$の素数分解と結びつけるため、[`[Ser26]`](../references/bibliography.md#bib-ser26)では次の二重フィルタをフォン・マンゴルト関数$\Lambda(n)$に掛ける。

素数$d \equiv 7 \pmod 8$を$1$つ固定する。<!--ref:gauss-sums-functional-eq#cor-41-1|第{n}章 系 {n}.1-->[第41章 系 41.1](./ch41-gauss-sums-and-functional-equation.md#cor-41-1)<!--/ref-->より、ルジャンドル記号$\chi_{-d}(n) := \left(\frac{n}{d}\right)$は法$d$の**原始実奇指標**である。さらに$\gcd(q, d) = 1$を満たす正整数$q \in \mathbb{N}$をとり、各$n \in \mathbb{N}$に対して実重み

$$
\lambda(n) := \Lambda(n)\bigl(1 - \chi_{-d}(n)\bigr)\mathbf{1}_{n \equiv 1 \pmod q}
$$

を定める（$\lambda(n)$および後で定める$H(s),\ c_q,\ R_q(x)$はいずれも$q$だけでなく固定した素数$d$にも依存する）。

素数冪$n = p^k$（$p \in \mathcal{P},\ k \in \mathbb{N}$）に対する$\lambda(n)$の値を分類しよう。$\Lambda(n)$は素数冪以外で$0$であり、$p^k \not\equiv 1 \pmod q$の項（とくに$p \mid q$）も$\mathbf{1}_{p^k \equiv 1 \pmod q} = 0$で落ちる。残る$p^k \equiv 1 \pmod q$の項は、$p$と$d$の関係により次の$3$通りに分かれる。

1. **$\chi_{-d}(p) = +1$のとき**
   完全乗法性からすべての$k \ge 1$で$\chi_{-d}(p^k) = 1$となり、すべての冪で$\lambda(p^k) = 0$となる。
2. **$\chi_{-d}(p) = -1$のとき**
   $\chi_{-d}(p^k) = (-1)^k$ゆえ、奇数冪$k = 2m + 1$では$\lambda(p^k) = 2\log p$が残り、偶数冪$k = 2m$では$\lambda(p^{2m}) = 0$へ消える。
3. **例外素数$p = d$のとき**
   $\chi_{-d}(d^k) = 0$（$k \ge 1$）より$1 - \chi_{-d}(d^k) = 1$となり、$d^k \equiv 1 \pmod q$を満たす限り奇数冪でも偶数冪でも$\lambda(d^k) = \log d$が残る<!--mn:mn-42-3-->。

   ::: margin mn-42-3 | 例外素数$p = d$の重み$1$ | 奇数冪でも偶数冪でも$\lambda(d^k) = \log d$が残る
   一般の素数では$\chi_{-d}(p) = \pm 1$なので偶数冪$p^{2m}$で必ず$1 - \chi_{-d}(p^{2m}) = 0$となって消えます。ところが$p = d$に限っては$\chi_{-d}(d^k) = 0$のため、$1 - 0 = 1$という重み係数が落ちず、$d^2 \equiv 1 \pmod q$のような偶数冪でも$\log d$の項が生き残ります。
   :::

具体例$(d, q) = (7, 4)$（$\gcd(4, 7) = 1$）で$1 \le n \le 50$の範囲を確かめよう。$\bmod\,7$の非零平方剰余は$1, 2, 4$であるから、$\chi_{-7}(n)$は$n \equiv 1, 2, 4 \pmod 7$で$+1$、$n \equiv 3, 5, 6 \pmod 7$で$-1$、$7 \mid n$で$0$となる。$n \equiv 1 \pmod 4$を満たす$50$以下の素数冪は、$1$乗の素数$5, 13, 17, 29, 37, 41$と$2$乗以上の$3^2 = 9,\ 5^2 = 25,\ 7^2 = 49$の計$9$個のみである（$k \ge 2$のとき$2^k$は$4$の倍数、$3^3 = 27 \equiv 3 \pmod 4$）。

| $n$ | 素数冪の形 | $n \bmod 7$ | $\chi_{-7}(n)$ | $1 - \chi_{-7}(n)$ | $\lambda(n)$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $5$ | $5^1$ | $5$ | $-1$ | $2$ | $2\log 5$ |
| $9$ | $3^2$ | $2$ | $+1$ | $0$ | $0$ |
| $13$ | $13^1$ | $6$ | $-1$ | $2$ | $2\log 13$ |
| $17$ | $17^1$ | $3$ | $-1$ | $2$ | $2\log 17$ |
| $25$ | $5^2$ | $4$ | $+1$ | $0$ | $0$ |
| $29$ | $29^1$ | $1$ | $+1$ | $0$ | $0$ |
| $37$ | $37^1$ | $2$ | $+1$ | $0$ | $0$ |
| $41$ | $41^1$ | $6$ | $-1$ | $2$ | $2\log 41$ |
| $49$ | $7^2$ | $0$ | $0$ | $1$ | $\log 7$ |

$9 = 3^2$や$25 = 5^2$が偶数冪で$0$になるのに対し、$49 = 7^2$は$p = d = 7$ゆえ$\lambda(49) = \log 7$として残る様子が表から読み取れる。

次に$\lambda(n)$のディリクレ級数を$L$関数の対数微分へ移す際、各$\psi \bmod q$の二次ひねり$\psi\chi_{-d}$と、主指標の$s = 1$での極の扱いを次の補題で整えておく。

<a id="lem-42-1"></a>
> **補題 42.1（二次ひねり$\psi\chi_{-d}$の非主指標性と整関数$L^*(s, \chi)$）**
> 1. **二次ひねりの非主指標性**
>    素数$d \equiv 7 \pmod 8$と$\gcd(q, d) = 1$を満たす正整数$q \in \mathbb{N}$をとる。法$q$の任意のディリクレ指標$\psi \bmod q$に対し、各点積$(\psi\chi_{-d})(n) := \psi(n)\chi_{-d}(n)$は法$qd$の**非主**ディリクレ指標である（$\psi\chi_{-d} \ne \chi_{0, qd}$）。
> 2. **$s = 1$の極を補完した整関数$L^*(s, \chi)$**
>    任意の法$M \in \mathbb{N}$とディリクレ指標$\chi \bmod M$に対し、関数$L^*(s, \chi)$（略記$L^*_\chi(s)$）を
>
>    $$
>    L^*(s, \chi) := \begin{cases}
>    (s - 1)L(s, \chi_{0, M}) & (\chi = \chi_{0, M},\ s \ne 1), \\
>    \dfrac{\varphi(M)}{M} & (\chi = \chi_{0, M},\ s = 1), \\
>    L(s, \chi) & (\chi \ne \chi_{0, M},\ s \in \mathbb{C})
>    \end{cases}
>    $$
>
>    と定める（誘導元の原始指標$\chi^*$とは別の記号である）。このとき$L^*_\chi(s)$はすべての$\chi \bmod M$について$\mathbb{C}$上の整関数であり、$L^*_\chi(1) \ne 0$を満たす。さらに任意の$s \in \mathbb{C} \setminus \{1\}$で$\operatorname{ord}_s(L^*_\chi) = \operatorname{ord}_s\bigl(L(\cdot, \chi)\bigr)$であり、主指標では$\mathbb{C}$上の有理型関数の等式として（通常の数値等式としては$s \ne 1$かつ$L(s, \chi_{0, M}) \ne 0$なる$s \in \mathbb{C}$で）
>
>    $$
>    \frac{L'(s, \chi_{0, M})}{L(s, \chi_{0, M})} = \frac{(L^*_{\chi_{0, M}})'(s)}{L^*_{\chi_{0, M}}(s)} - \frac{1}{s - 1}
>    $$
>
>    が成り立つ。

**証明.**

**(1)**
$\psi$は周期$q$、$\chi_{-d}$は周期$d$でともに完全乗法的であるから、積$\psi\chi_{-d}$は周期$qd$をもち完全乗法的である。$\gcd(q, d) = 1$より$\gcd(n, qd) = 1 \iff \gcd(n, q) = \gcd(n, d) = 1$ゆえ、$\gcd(n, qd) > 1$で$(\psi\chi_{-d})(n) = 0$、$\gcd(n, qd) = 1$で$\lvert(\psi\chi_{-d})(n)\rvert = 1$となるため、$\psi\chi_{-d}$は法$qd$のディリクレ指標である。

また$\gcd(q, d) = 1$と中国剰余定理（<!--ref:dirichlet-characters#lem-38-2|第{n}章 補題 {n}.2-->[第38章 補題 38.2](./ch38-dirichlet-characters-and-l-functions.md#lem-38-2)<!--/ref--> (1)）より、$n_0 \equiv 1 \pmod q$かつ$n_0 \equiv -1 \pmod d$なる整数$n_0$がとれる。$\gcd(n_0, qd) = 1$であり、<!--ref:gauss-sums-functional-eq#cor-41-1|第{n}章 系 {n}.1-->[第41章 系 41.1](./ch41-gauss-sums-and-functional-equation.md#cor-41-1)<!--/ref-->より$\chi_{-d}(-1) = -1$ゆえ、

$$
(\psi\chi_{-d})(n_0) = \psi(1)\chi_{-d}(-1) = -1 \ne 1 = \chi_{0, qd}(n_0)
$$

となり、$\psi\chi_{-d} \ne \chi_{0, qd}$が従う。

**(2)**
$\chi \ne \chi_{0, M}$では<!--ref:dirichlet-grh#prop-42-1|命題 {n}.1-->[命題 42.1](#prop-42-1)<!--/ref--> (1), (2)より$L^*_\chi(s) = L(s, \chi)$は整関数かつ$L^*_\chi(1) \ne 0$である。$\chi = \chi_{0, M}$では同命題(1)より$L(s, \chi_{0, M})$が$\mathbb{C} \setminus \{1\}$上正則・$s = 1$に留数$\frac{\varphi(M)}{M} > 0$の単純極をもつため、$(s - 1)L(s, \chi_{0, M})$は$s = 1$で除去可能特異点（<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->）をもち、補完値$\frac{\varphi(M)}{M} \ne 0$で$\mathbb{C}$上の整関数になる。

$s \in \mathbb{C} \setminus \{1\}$では$s - 1 \ne 0$ゆえ、$L^*_\chi$と$L(\cdot, \chi)$の位数は一致する（<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）。さらに$\chi = \chi_{0, M}$のとき、$s \ne 1$かつ$L(s, \chi_{0, M}) \ne 0$（すなわち$L^*_{\chi_{0, M}}(s) \ne 0$）の上で積の微分法則より対数微分の等式が成り立ち、$\mathbb{C}$上の有理型関数として等しい。$\blacksquare$

なお$q = 1$では$\chi_{0, 1} \equiv 1$ゆえ、<!--ref:dirichlet-grh#lem-42-1|補題 {n}.1-->[補題 42.1](#lem-42-1)<!--/ref--> (1)を$q = 1$に適用すると$\psi\chi_{-d} = \chi_{-d}$自身（法$d$の非主指標）になる。この整関数$L^*_\chi$を用いて、サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の対数微分結合$H(s)$と二次ひねり残差$R_q(x)$を定義しよう。

<a id="def-42-2"></a>
> **定義 42.2（対数微分結合$H(s)$・定数$c_q$および二次ひねり残差$R_q(x)$）**
> 素数$d \equiv 7 \pmod 8$と$\gcd(q, d) = 1$を満たす正整数$q \in \mathbb{N}$を固定する。
>
> 1. $\mathbb{C}$上の有理型関数$H(s)$を
>
>    $$
>    H(s) := \frac{1}{\varphi(q)}\left(\sum_{\psi \bmod q}\left(\frac{(L^*_{\psi\chi_{-d}})'(s)}{L^*_{\psi\chi_{-d}}(s)} - \frac{(L^*_\psi)'(s)}{L^*_\psi(s)}\right) - 1\right)
>    $$
>
>    と定める（<!--ref:dirichlet-grh#lem-42-1|補題 {n}.1-->[補題 42.1](#lem-42-1)<!--/ref--> (2)により$s = 1$で全項の分母が非零ゆえ$H(s)$は$s = 1$の近傍で正則である）。そこで定数$c_q$を
>
>    $$
>    c_q := H(1)
>    $$
>
>    とおく。
> 2. すべての実数$x \ge 1$に対し、重み$\lambda(n) = \Lambda(n)\bigl(1 - \chi_{-d}(n)\bigr)\mathbf{1}_{n \equiv 1 \pmod q}$を用いて、**二次ひねり残差**$R_q(x)$を
>
>    $$
>    R_q(x) := \sum_{1 \le n \le x} \lambda(n)\left(\frac{1}{n} - \frac{1}{x}\right) - \frac{\log x}{\varphi(q)} - c_q
>    $$
>
>    と定める（$c_q$および$R_q(x)$は$q$だけでなく固定した素数$d$にも依存する）。

---

<a id="sec-42-3"></a>
## §42.3 メリン変換と留数の符号

::: prereq
### アーベルの部分和分とチェビシェフの上界 | <!--ref:arithmetic-abel#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->・<!--ref:prime-map#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->
部分和分公式と、すべての実数$t \ge 2$に対するチェビシェフ評価$\psi(t) = O(t)$。

### ゼータ級数の対数重み評価と広義積分の項別交換 | <!--ref:zeta-euler#lem-4-1|第{n}章 §{n}.1 補題 {n}.1-->[第4章 §4.1 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->・<!--ref:improper-schwartz#cor-18-1|第{n}章 §{n}.2 系 {n}.1-->[第18章 §18.2 系 18.1](./ch18-improper-integrals-and-schwartz-space.md#cor-18-1)<!--/ref-->
$\sum_{n=1}^\infty (\log n)n^{-\sigma} < \infty$（$\sigma > 1$）、および絶対積分総和有限と局所一様収束のもとでの級数と広義積分の項別交換。

### 除去可能特異点と対数微分の留数 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
有界な孤立特異点の正則補完、および対数微分$f'/f$の単純極と留数$\operatorname{ord}_{s_0}(f)$。

### 合同類の指標検出と$L(s, \chi)$の対数微分 | <!--ref:dirichlet-characters#thm-38-1|第{n}章 §{n}.2 定理 {n}.1-->[第38章 §38.2 定理 38.1](./ch38-dirichlet-characters-and-l-functions.md#thm-38-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 §{n}.1 命題 {n}.1-->[第39章 §39.1 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref-->
$\frac{1}{\varphi(q)}\sum_{\psi \bmod q}\psi(n) = \mathbf{1}_{n \equiv 1 \pmod q}$と、$\operatorname{Re}(s) > 1$上の$-L'(s, \chi)/L(s, \chi) = \sum_{n=1}^\infty \chi(n)\Lambda(n)n^{-s}$。

### 整関数$L^*_\chi(s)$と二次ひねり残差$R_q(x)$ | <!--ref:dirichlet-grh#lem-42-1|§{n}.2 補題 {n}.1-->[§42.2 補題 42.1](#lem-42-1)<!--/ref-->・<!--ref:dirichlet-grh#def-42-2|定義 {n}.2-->[定義 42.2](#def-42-2)<!--/ref-->
$\psi\chi_{-d}$の非主指標性、主指標の対数微分分離、および$H(s), c_q, R_q(x)$の定義。
:::

<!--ref:dirichlet-grh#def-42-2|定義 {n}.2-->[定義 42.2](#def-42-2)<!--/ref-->の$H(s)$において、正則側から定数を差し引く理由を確かめておこう<!--mn:mn-42-4-->。主指標$\psi = \chi_{0, q}$の対数微分$L'/L$自体の$s = 1$における主要部は$-\frac{1}{s - 1}$であり、$\varphi(q)$個で平均した負の対数微分では$+\frac{1}{\varphi(q)(s - 1)}$となる。これに$+\frac{1}{\varphi(q)}$を合わせて$\frac{s}{\varphi(q)(s - 1)}$へまとめる代わりに、正則側の$H(s)$から$\frac{1}{\varphi(q)}$（括弧内では$1$）を引いている。この関係と$I_q(s)$の留数公式を次の命題で証明しよう。

::: margin mn-42-4 | 定数の振り分けと対数主項の相殺 | 正則側から定数を差し引く理由
極の側を$\frac{s}{\varphi(q)(s - 1)}$にまとめておくと、メリン核の因子$\frac{1}{s(s - 1)}$を掛けたとき分子・分母の$s$が約分されて$\frac{1}{\varphi(q)(s - 1)^2}$が生じます。一方、$\operatorname{Re}(s)>1$で残差の対数項を積分すると$-\int_1^\infty \frac{\log x}{\varphi(q)}x^{-s}\,dx=-\frac{1}{\varphi(q)(s-1)^2}$です。二つはちょうど打ち消し合います。
:::

<a id="prop-42-2"></a>
> **命題 42.2（$\lambda(n)$の母関数・$c_q$の実数性および$R_q(x)$のメリン型積分と留数公式）**
> 素数$d \equiv 7 \pmod 8$と$\gcd(q, d) = 1$なる$q \in \mathbb{N}$を固定する。
>
> 1. **ディリクレ級数表示と$c_q$の実数性**
>    $\operatorname{Re}(s) > 1$において$\sum_{n=1}^\infty \lambda(n)n^{-s}$は絶対かつ広義一様収束し、
>
>    $$
>    \sum_{n=1}^\infty \frac{\lambda(n)}{n^s} = H(s) + \frac{s}{\varphi(q)(s - 1)} \qquad (\operatorname{Re}(s) > 1)
>    $$
>
>    が成り立つ。さらに$c_q = H(1) \in \mathbb{R}$は実数であり、$R_q(x)$は$[1, \infty)$上の実数値連続関数であって、すべての$x \ge 1$に対し$R_q(x) = O_{q, d}(1 + \log x)$を満たす。
> 2. **$\operatorname{Re}(s) > 1$におけるメリン型積分表示**
>    開半平面$\operatorname{Re}(s) > 1$上の任意の複素数$s$に対して広義積分$\int_1^\infty R_q(x)x^{-s}\,dx$は絶対収束し、
>
>    $$
>    \int_1^\infty R_q(x)\,x^{-s}\,dx = \frac{H(s) - s c_q}{s(s - 1)} \qquad (\operatorname{Re}(s) > 1)
>    $$
>
>    が成り立つ。
> 3. **$s = 1$の除去可能性と一般の点$s_0 \in \mathbb{C} \setminus \{0, 1\}$における留数**
>    右辺の有理型関数を$I_q(s) := \frac{H(s) - s c_q}{s(s - 1)}$（$s \in \mathbb{C}$）とおく。このとき$s = 1$は$I_q(s)$の除去可能特異点（極ではない）であり、正則補完値$I_q(1) := H'(1) - c_q$をとる。また任意の$s_0 \in \mathbb{C} \setminus \{0, 1\}$に対し、非ひねり族と二次ひねり族の零点総位数をそれぞれ
>
>    $$
>    \begin{aligned}
>    N_{\mathrm{un}}(s_0) &:= \sum_{\psi \bmod q} \operatorname{ord}_{s_0}\bigl(L(\cdot, \psi)\bigr), \\
>    N_{\mathrm{tw}}(s_0) &:= \sum_{\psi \bmod q} \operatorname{ord}_{s_0}\bigl(L(\cdot, \psi\chi_{-d})\bigr)
>    \end{aligned}
>    $$
>
>    とおくと、$I_q(s)$は$s = s_0$に高々$1$位の極をもち、$N_{\mathrm{un}}(s_0) = N_{\mathrm{tw}}(s_0)$ならば$s = s_0$で正則（除去可能特異点、留数$0$）、$N_{\mathrm{un}}(s_0) \ne N_{\mathrm{tw}}(s_0)$ならば単純極をもち、その留数は
>
>    $$
>    \operatorname{Res}_{s = s_0} I_q(s) = \frac{N_{\mathrm{un}}(s_0) - N_{\mathrm{tw}}(s_0)}{\varphi(q)\,s_0(1 - s_0)}
>    $$
>
>    で与えられる。

**証明.**

**(1)**
すべての$n \in \mathbb{N}$で$0 \le \lambda(n) \le 2\Lambda(n) \le 2\log n$であり、<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (2)より$\sigma > 1$で$\sum_{n=1}^\infty (\log n)n^{-\sigma} < \infty$ゆえ、級数$\sum_{n=1}^\infty \lambda(n)n^{-s}$は$\operatorname{Re}(s) > 1$で絶対かつ広義一様収束する。<!--ref:dirichlet-characters#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-characters-and-l-functions.md#thm-38-1)<!--/ref-->（$a = 1$）と<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref--> (3)を用いると、$\operatorname{Re}(s) > 1$で

$$
\begin{aligned}
\sum_{n=1}^\infty \frac{\lambda(n)}{n^s}
&= \frac{1}{\varphi(q)}\sum_{\psi \bmod q}\sum_{n=1}^\infty \frac{\psi(n)\bigl(1 - \chi_{-d}(n)\bigr)\Lambda(n)}{n^s} \\
&= \frac{1}{\varphi(q)}\sum_{\psi \bmod q}\left(-\frac{L'(s, \psi)}{L(s, \psi)} + \frac{L'(s, \psi\chi_{-d})}{L(s, \psi\chi_{-d})}\right)
\end{aligned}
$$

を得る。<!--ref:dirichlet-grh#lem-42-1|補題 {n}.1-->[補題 42.1](#lem-42-1)<!--/ref--> (1), (2)により各$\psi\chi_{-d}$は非主指標、また非ひねり側では$\psi = \chi_{0, q}$のみ$\frac{1}{s - 1}$が現れる（$\operatorname{Re}(s) > 1$で各$L$関数は非零）から、

$$
\begin{aligned}
\sum_{n=1}^\infty \frac{\lambda(n)}{n^s}
&= \frac{1}{\varphi(q)}\left(\sum_{\psi \bmod q}\left(\frac{(L^*_{\psi\chi_{-d}})'(s)}{L^*_{\psi\chi_{-d}}(s)} - \frac{(L^*_\psi)'(s)}{L^*_\psi(s)}\right) + \frac{1}{s - 1}\right) \\
&= H(s) + \frac{1}{\varphi(q)}\left(1 + \frac{1}{s - 1}\right) \\
&= H(s) + \frac{s}{\varphi(q)(s - 1)}
\end{aligned}
$$

が成り立つ。実数$\sigma > 1$では$\lambda(n) \in \mathbb{R}$ゆえ$H(\sigma) \in \mathbb{R}$であり、$H(s)$の$s = 1$での連続性から$c_q = H(1) = \lim_{\sigma \to 1+} H(\sigma) \in \mathbb{R}$である。

各有限区間$[1, X]$上で$\sum_{1 \le n \le x}\lambda(n)\bigl(\frac{1}{n} - \frac{1}{x}\bigr)$は有限個の連続関数（$x = n$での値は$0$で連続）の和ゆえ、$R_q(x)$は$[1, \infty)$上の実数値連続関数である。また<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->よりすべての$t \ge 2$で$\psi(t) \le C_2 t$が成り立ち、$1 \le t < 2$では素数冪がなく$\psi(t) = 0$であるから、すべての実数$t \ge 1$で$0 \le \psi(t) \le C_2 t$となる。部分和分公式（<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->）を$f(t) = \frac{1}{t} - \frac{1}{x} \in C^1([1, x])$に適用すると、全$x \ge 1$で

$$
\begin{aligned}
0 \le \sum_{1 \le n \le x}\lambda(n)\left(\frac{1}{n} - \frac{1}{x}\right)
&\le 2\sum_{1 \le n \le x}\Lambda(n)\left(\frac{1}{n} - \frac{1}{x}\right) \\
&= 2\int_1^x \frac{\psi(t)}{t^2}\,dt \\
&\le 2C_2 \log x
\end{aligned}
$$

となり、$R_q(x) = O_{q, d}(1 + \log x)$が従う。

**(2)**
$\sigma := \operatorname{Re}(s) > 1$を固定し、$\delta := \frac{\sigma - 1}{2} > 0$とおく。<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->の証明と同様に、任意の実数$x \ge 1$に対し$u = x^\delta \ge 1$で$\log u \le u$より$\log x = \delta^{-1}\log(x^\delta) \le \delta^{-1} x^\delta$が成り立つ。よって(1)の上界から$\lvert R_q(x)x^{-s}\rvert \ll_{q, d, \sigma} x^{-(1 + \sigma)/2}$となり、$\int_1^\infty R_q(x)x^{-s}\,dx$は$\operatorname{Re}(s) > 1$全体で絶対収束する。

次に重み付き和の積分を計算する。$\Lambda(1) = 0$ゆえ$n = 1$の項は$0$であり、各$n \ge 2$と$\operatorname{Re}(s) > 1$に対して

$$
\begin{aligned}
\int_1^\infty \mathbf{1}_{n \le x}\left(\frac{1}{n} - \frac{1}{x}\right)x^{-s}\,dx
&= \int_n^\infty \left(\frac{1}{n} x^{-s} - x^{-s - 1}\right)dx \\
&= \left[\frac{x^{1 - s}}{n(1 - s)} - \frac{x^{-s}}{-s}\right]_n^\infty \\
&= \frac{n^{-s}}{s(s - 1)}
\end{aligned}
$$

となる。各項$u_n(x) := \lambda(n)\mathbf{1}_{n \le x}\bigl(\frac{1}{n} - \frac{1}{x}\bigr)x^{-s}$（$n \ge 2$）は$x = n$での値が$0$で$[1, \infty)$上連続であり、任意の有界閉区間$[1, X]$上では$n \le X$の有限和しか現れない（したがって有限和として一様収束し、和関数も連続ゆえ<!--ref:improper-schwartz#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-schwartz-space.md#cor-18-1)<!--/ref-->の第$2$条件を満たす）。さらに第$1$条件も$\sum_{n=2}^\infty \int_1^\infty \lvert u_n(x)\rvert\,dx = \frac{1}{\sigma(\sigma - 1)}\sum_{n=2}^\infty \lambda(n)n^{-\sigma} < \infty$から満たされるため、同系により無限和と広義積分を項別交換でき、(1)より

$$
\int_1^\infty \left(\sum_{1 \le n \le x}\lambda(n)\left(\frac{1}{n} - \frac{1}{x}\right)\right)x^{-s}\,dx
= \frac{H(s)}{s(s - 1)} + \frac{1}{\varphi(q)(s - 1)^2}
$$

を得る。他方、部分積分と直接計算から

$$
\begin{aligned}
\int_1^\infty \frac{\log x}{\varphi(q)}x^{-s}\,dx &= \frac{1}{\varphi(q)(s - 1)^2}, \\
\int_1^\infty c_q\,x^{-s}\,dx &= \frac{c_q}{s - 1} = \frac{s c_q}{s(s - 1)}
\end{aligned}
$$

であるから、両者を引けば$\frac{1}{\varphi(q)(s - 1)^2}$が相殺して$\int_1^\infty R_q(x)x^{-s}\,dx = \frac{H(s) - s c_q}{s(s - 1)}$が得られる。

**(3)**
$H(s)$は$s = 1$の近傍で正則かつ$H(1) = c_q$ゆえ、$s \to 1$のとき

$$
\begin{aligned}
H(s) - s c_q
&= \bigl(H(s) - H(1)\bigr) - c_q(s - 1) \\
&= \bigl(H'(1) - c_q\bigr)(s - 1) + O\bigl((s - 1)^2\bigr)
\end{aligned}
$$

となる。したがって$I_q(s) = \frac{H(s) - s c_q}{s(s - 1)}$は$s \to 1$で有限値$H'(1) - c_q$に収束し、<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->より$s = 1$は除去可能特異点である（正則補完して極ではない）。

最後に$s_0 \in \mathbb{C} \setminus \{0, 1\}$を固定する。<!--ref:dirichlet-grh#lem-42-1|補題 {n}.1-->[補題 42.1](#lem-42-1)<!--/ref--> (2)より各$L^*_\chi$は恒等的に零でない整関数で、$s_0 \ne 1$ゆえ$\operatorname{ord}_{s_0}(L^*_\chi) = \operatorname{ord}_{s_0}(L(\cdot, \chi))$である。<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->により$(L^*_\chi)'/L^*_\chi$は$s = s_0$に高々$1$位の極と留数$\operatorname{ord}_{s_0}(L(\cdot, \chi))$をもつため、$H(s)$も$s = s_0$に高々$1$位の極と留数$\frac{N_{\mathrm{tw}}(s_0) - N_{\mathrm{un}}(s_0)}{\varphi(q)}$をもつ。

$I_q(s) = \frac{H(s)}{s(s - 1)} - \frac{c_q}{s - 1}$では$s_0 \notin \{0, 1\}$ゆえ$\frac{c_q}{s - 1}$が$s_0$で正則、$\frac{1}{s(s - 1)}$が$s_0$で正則かつ非零であるから、<!--ref:residues#prop-9-1|第{n}章 命題 {n}.1-->[第9章 命題 9.1](./ch09-laurent-series-and-residues.md#prop-9-1)<!--/ref-->より$I_q(s)$は$s_0$に高々$1$位の極をもち、

$$
\begin{aligned}
\operatorname{Res}_{s = s_0} I_q(s)
&= \frac{\operatorname{Res}_{s = s_0} H(s)}{s_0(s_0 - 1)} \\
&= \frac{N_{\mathrm{tw}}(s_0) - N_{\mathrm{un}}(s_0)}{\varphi(q)\,s_0(s_0 - 1)} \\
&= \frac{N_{\mathrm{un}}(s_0) - N_{\mathrm{tw}}(s_0)}{\varphi(q)\,s_0(1 - s_0)}
\end{aligned}
$$

となる。とくに$N_{\mathrm{un}}(s_0) = N_{\mathrm{tw}}(s_0)$ならば高々$1$位の極の留数が$0$、すなわち$I_q(s)$は$s_0$の穿孔近傍で有界となり、<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->により除去可能特異点（正則）である。$\blacksquare$

ここで次節の帰着を支える留数公式の働きを整理しておこう。式$\operatorname{Res}_{s = s_0} I_q(s) = \frac{N_{\mathrm{un}}(s_0) - N_{\mathrm{tw}}(s_0)}{\varphi(q)\,s_0(1 - s_0)}$が機能するには、二次ひねり側の非消滅$N_{\mathrm{tw}}(s) = 0$が**二重の意味**で鍵となる。

1. **区間$(\beta, 1)$内の収束軸$\sigma_c$における実極の排除**
   次節で問題にする$\beta < \sigma_c < 1$では、$\varphi(q)\sigma_c(1 - \sigma_c) > 0$かつ$\frac{1}{s - \beta}$が$s = \sigma_c$で正則である。もし$N_{\mathrm{tw}}(\sigma_c) = 0$の下で$N_{\mathrm{un}}(\sigma_c) \ge 1$が起きれば、$I_q(s)$は$s = \sigma_c$に**正の留数**をもち、差$\frac{1}{s - \beta} - I_q(s)$の留数は負になる。すると$\sigma \to \sigma_c+$で$-\infty$へ発散し、$\sigma > \sigma_c$における実際の積分の尾部非負性に反する。
2. **複素零点$\rho$における相殺の防止**
   $N_{\mathrm{un}}(\rho) = N_{\mathrm{tw}}(\rho) > 0$が起きると分子が$0$になって$I_q(s)$が$s = \rho$で正則になり、零点を見逃してしまう。$N_{\mathrm{tw}}(\rho) = 0$であれば相殺が起きず、$I_q$が$\rho$で正則であることから直ちに$N_{\mathrm{un}}(\rho) = 0$が導かれる。

また[`[Ser26]`](../references/bibliography.md#bib-ser26)のLean補題`integral_primeRemainder`との違いにも触れておこう。Lean版ではチェビシェフ評価$\psi(t) = O(t)$を経由せず$\Lambda(n) \le \log n$から直接得られる粗い評価$R_q(x) = O_{q, d}(x)$に合わせて$\operatorname{Re}(s) > 2$で積分表示を証明しているのに対し、本書の<!--ref:dirichlet-grh#prop-42-2|命題 {n}.2-->[命題 42.2](#prop-42-2)<!--/ref--> (2)は<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->の評価を用いてより広い$\operatorname{Re}(s) > 1$全体で絶対収束積分として示した。後の議論では有理型一致の定理で延ばすため、どちらから出発しても同じ結論になる。

なお$q = 1$での$R_1(x)$と<!--ch:smoothed-reduction-->[第37章](./ch37-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の$G(x)/x$の直接関係は<!--ex:dirichlet-grh#exr-42-2|問題 {n}.2-->[問題 42.2](../exercises/ex42.md#exr-42-2)<!--/ex-->で、$d = 7$での具体計算は<!--ex:dirichlet-grh#exr-42-3|問題 {n}.3-->[問題 42.3](../exercises/ex42.md#exr-42-3)<!--/ex-->で確かめる。

---

<a id="sec-42-4"></a>
## §42.4 二次ひねりと片側帰着

::: prereq
### 除去可能特異点と有理型一致の定理 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->・<!--ref:argument-products#prop-10-1|第{n}章 §{n}.1 命題 {n}.1-->[第10章 §10.1 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->
単純極の主要部分離と、開領域で一致する有理型関数の大域的一致。

### メリン版ランダウ正値性定理と有限区間の切り分け | <!--ref:landau-positivity#thm-36-1|第{n}章 §{n}.1 定理 {n}.1-->[第36章 §36.1 定理 36.1](./ch36-landau-positivity-and-oscillation.md#thm-36-1)<!--/ref-->・<!--ref:landau-positivity#cor-36-1|§{n}.2 系 {n}.1-->[§36.2 系 36.1](./ch36-landau-positivity-and-oscillation.md#cor-36-1)<!--/ref-->
有限な収束軸$\sigma_c \in \mathbb{R}$での実点正則延長不可能性と、有限区間$[1, X_0]$の積分が整関数となること。

### 誘導指標とディリクレGRHの半平面帰着 | <!--ref:dirichlet-characters#thm-38-2|第{n}章 §{n}.3 定理 {n}.2-->[第38章 §38.3 定理 38.2](./ch38-dirichlet-characters-and-l-functions.md#thm-38-2)<!--/ref-->・<!--ref:dirichlet-grh#thm-42-1|§{n}.1 定理 {n}.1-->[§42.1 定理 42.1](#thm-42-1)<!--/ref-->
誘導指標と元の指標の$\operatorname{Re}(s) > 0\ (s \ne 1)$での零点一致、および$\beta \in (\frac{1}{2}, 1)$ごとの無零点条件とGRHの同値性。

### 二次ひねりの非主指標性と$R_q(x)$のメリン表示・留数 | <!--ref:dirichlet-grh#lem-42-1|§{n}.2 補題 {n}.1-->[§42.2 補題 42.1](#lem-42-1)<!--/ref-->・<!--ref:dirichlet-grh#prop-42-2|§{n}.3 命題 {n}.2-->[§42.3 命題 42.2](#prop-42-2)<!--/ref-->
$\psi\chi_{-d}$の非主指標性、$I_q(s)$のメリン表示、$s = 1$の除去可能性、および$s_0 \notin \{0, 1\}$での留数公式。
:::

実軸上の零点の有無を仮定せずに実極を排除できる仕組みを、$d \equiv 7 \pmod 8$なる素数$d$、$\beta = \frac{3}{5}$、$q = 8$（$\varphi(8) = 4,\ \gcd(8, d) = 1$）とし、収束軸が仮に$\sigma_c = \frac{3}{4}$である場合に限った具体例で確かめておこう。ある閾値$X_d \ge 1$以降の$x \ge X_d$で$R_8(x) \le x^{\beta - 1}$とすれば、$A(x) := x\bigl(x^{\beta - 1} - R_8(x)\bigr)$は$x \ge X_d$で非負である。そのメリン変換を$M_A(s) := \int_1^\infty A(x)x^{-s - 1}\,dx$とおく。

いま$M_A(s)$の収束軸が仮に$\sigma_c = \frac{3}{4}$であり、実数$\sigma > \frac{3}{4}$で収束積分$M_A(\sigma)$が$\frac{1}{\sigma - 3/5} - I_8(\sigma)$に一致するとしよう。ここで$s = \frac{3}{4}$において$N_{\mathrm{tw}}(\frac{3}{4}) = 0$かつ$N_{\mathrm{un}}(\frac{3}{4}) \ge 1$を仮定すると、$\frac{3}{4}\bigl(1 - \frac{3}{4}\bigr) = \frac{3}{16} > 0$と<!--ref:dirichlet-grh#prop-42-2|命題 {n}.2-->[命題 42.2](#prop-42-2)<!--/ref--> (3)より

$$
\operatorname{Res}_{s = 3/4} I_8(s) = \frac{N_{\mathrm{un}}(3/4) - 0}{4 \cdot (3/16)} \ge \frac{4}{3} > 0
$$

となる。

このとき$\frac{1}{s - 3/5}$は$s = \frac{3}{4}$で正則ゆえ、差$\frac{1}{s - 3/5} - I_8(s)$は$s = \frac{3}{4}$に**負の留数**をもち、右からの極限$\sigma \to \frac{3}{4}+$で$M_A(\sigma) \to -\infty$へ発散する<!--mn:mn-42-5-->。他方、$\sigma > \frac{3}{4}$の積分を区間$[1, X_d]$と$[X_d, \infty)$に分ければ、$\sigma \to \frac{3}{4}+$で有限区間からの積分は有限値に収束し、尾部は$A(x) \ge 0$より非負である。これは$M_A(\sigma) \to -\infty$と矛盾するため、この仮定の場合は排除される（逆符号の模型との比較は<!--ex:dirichlet-grh#exr-42-4|問題 {n}.4-->[問題 42.4](../exercises/ex42.md#exr-42-4)<!--/ex-->で扱う）。

::: margin mn-42-5 | 負の留数が引き起こす矛盾 | 右からの極限
非負の尾部をもつ広義積分は、収束軸へ右から近づくとき$+\infty$へ発散することはあっても、有限区間の有限な寄与を合わせた値が$-\infty$へ発散することは起こり得ません。この発散方向の非対称性が実極を退ける決め手になります。
:::

ディリクレの算術級数定理の証明で私たち自身が得たより強い素数逆数和の発散は、こんどは同じ剰余類の中から悪い素数を除いても同時非消滅$N_{\mathrm{tw}}(s) = 0$を満たす良い素数$d$を選べる理由になる。もっとも今回の帰着やその鍵となる二次ひねり族の零点密度評価はディリクレの原論文ではなく現代の解析的手法に属し、零点密度評価から悪い素数側の逆数和の収束を導く議論が別に必要となる（<!--ref:dirichlet-grh#col-42-01|章末余白コラム-->[章末余白コラム](#col-42-01)<!--/ref-->参照）。そこで同時非消滅定理そのものの証明はここで行わず、まずその主張を述べよう。

<a id="thm-42-2"></a>
> **定理 42.2（二次ひねり族の同時非消滅）**
> 正整数$N \in \mathbb{N}$と、$\gcd(a, N) = 1$を満たす剰余類の代表元$a \in \mathbb{Z}$であって「$d \equiv a \pmod N$を満たすすべての素数$d \in \mathcal{P}$が$d \equiv 7 \pmod 8$かつ$\gcd(N, d) = 1$を満たす」ものをとる。さらに実数$\beta > \frac{1}{2}$および$H_0 \ge 0$を任意に与える。
>
> このとき、$d \equiv a \pmod N$を満たす素数$d \in \mathcal{P}$が存在して、法$N$のすべてのディリクレ指標$\psi \bmod N$と、$\operatorname{Re}(s) \ge \beta$かつ$\lvert\operatorname{Im}(s)\rvert \le H_0$を満たすすべての複素数$s \in \mathbb{C}$に対して
>
> $$
> L^*(s, \psi\chi_{-d}) \ne 0
> $$
>
> が成り立つ（<!--ref:dirichlet-grh#lem-42-1|補題 {n}.1-->[補題 42.1](#lem-42-1)<!--/ref-->より各$\psi\chi_{-d}$は法$Nd$の非主指標なので、これは$L(s, \psi\chi_{-d}) \ne 0$と同値である）。

ここではサーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の定理`exists_entireL_quadTwist_ne_zero`を$H_0 \ge 0$の場合に限って用いる（ルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26)の短縮版解説v1.5.15も参照）。本書で証明するのは、ここから従う次の<!--ref:dirichlet-grh#thm-42-3|定理 {n}.3-->[定理 42.3](#thm-42-3)<!--/ref-->の帰着（[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.LFunction_ne_zero_of_primeRemainder_le`の内容）である。適用条件の順序、とくに固定した$(q_0, d_0, \beta)$のもとで**素数$d$ごとに閾値$X_d$が定まる**点に注意したい。

<a id="thm-42-3"></a>
> **定理 42.3（二次ひねり残差$R_{q_0}(x)$の片側上界による無零点帰着）**
> 補助法$q_0 \in \mathbb{N}$は$8 \mid q_0$を満たすとし、整数$d_0 \in \mathbb{Z}$は$d_0 \equiv 7 \pmod 8$かつ$\gcd(d_0, q_0) = 1$を満たすとする。さらに実数$\beta > \frac{1}{2}$を固定する。
>
> この固定した$(q_0, d_0, \beta)$のもとで、$d \equiv d_0 \pmod{q_0}$を満たす各素数$d \in \mathcal{P}$ごとに、ある実数閾値$X_d \ge 1$が存在して、
>
> $$
> \forall x \ge X_d, \qquad R_{q_0}(x) \le x^{\beta - 1}
> $$
>
> が成り立つと仮定する（$R_{q_0}(x)$と$X_d$はともに素数$d$に依存する）。このとき<!--ref:dirichlet-grh#thm-42-2|定理 {n}.2-->[定理 42.2](#thm-42-2)<!--/ref-->を用いると、法$q_0$のすべてのディリクレ指標$\psi \bmod q_0$と、$\operatorname{Re}(\rho) > \beta$かつ$\rho \ne 1$を満たすすべての複素数$\rho \in \mathbb{C}$に対して
>
> $$
> L(\rho, \psi) \ne 0
> $$
>
> が成り立つ。

**証明.**

$\operatorname{Re}(\rho) > \beta$かつ$\rho \ne 1$を満たす複素数$\rho \in \mathbb{C}$を$1$つ固定する。もし$\operatorname{Re}(\rho) \ge 1$ならば、<!--ref:dirichlet-grh#prop-42-1|命題 {n}.1-->[命題 42.1](#prop-42-1)<!--/ref--> (2)によりすべての$\psi \bmod q_0$で$L(\rho, \psi) \ne 0$がすでに成り立つ（$\beta \ge 1$の場合も含まれる）。以下では$\frac{1}{2} < \beta < \operatorname{Re}(\rho) < 1$（よって$\rho \notin \{0, 1\}$）の場合を扱う。

**ステップ1（良い素数$d$の選択）**

$8 \mid q_0$ゆえ、$d \equiv d_0 \pmod{q_0}$を満たす任意の素数$d$は$d \equiv d_0 \equiv 7 \pmod 8$かつ$\gcd(q_0, d) = \gcd(q_0, d_0) = 1$を満たす。そこで$N := q_0,\ a := d_0,\ \beta > \frac{1}{2},\ H_0 := \lvert\operatorname{Im}(\rho)\rvert \ge 0$に対して<!--ref:dirichlet-grh#thm-42-2|定理 {n}.2-->[定理 42.2](#thm-42-2)<!--/ref-->を適用する。すると$d \equiv d_0 \pmod{q_0}$なる素数$d \in \mathcal{P}$が存在して、$\operatorname{Re}(s) \ge \beta$かつ$\lvert\operatorname{Im}(s)\rvert \le H_0$を満たすすべての$s \in \mathbb{C}$および全$\psi \bmod q_0$に対し$L(s, \psi\chi_{-d}) \ne 0$、すなわち

$$
N_{\mathrm{tw}}(s) = \sum_{\psi \bmod q_0} \operatorname{ord}_s\bigl(L(\cdot, \psi\chi_{-d})\bigr) = 0
$$

が成り立つ。以下、この素数$d$を固定する。

**ステップ2（非負尾部関数$A(x)$のメリン変換）**

この素数$d$に対する仮定の閾値$X_d \ge 1$をとり、すべての実数$x \ge 1$に対し

$$
A(x) := x\bigl(x^{\beta - 1} - R_{q_0}(x)\bigr) = x^\beta - x R_{q_0}(x)
$$

とおく。<!--ref:dirichlet-grh#prop-42-2|命題 {n}.2-->[命題 42.2](#prop-42-2)<!--/ref--> (1)より$A$は$[1, \infty)$上の実数値連続関数であり、仮定からすべての$x \ge X_d$で$A(x) \ge 0$である。また$\operatorname{Re}(s) > 1$（$> \beta$）においては<!--ref:dirichlet-grh#prop-42-2|命題 {n}.2-->[命題 42.2](#prop-42-2)<!--/ref--> (2)より

$$
\begin{aligned}
M_A(s)
&:= \int_1^\infty A(x)\,x^{-s - 1}\,dx \\
&= \int_1^\infty x^{\beta - s - 1}\,dx - \int_1^\infty R_{q_0}(x)\,x^{-s}\,dx \\
&= \frac{1}{s - \beta} - I_{q_0}(s)
\end{aligned}
$$

が絶対収束積分として成り立つ。

**ステップ3（ランダウの定理と実極の留数符号による$\sigma_c \le \beta$の証明）**

積分を$J_0(s) := \int_1^{X_d} A(x)x^{-s - 1}\,dx$と非負尾部積分$J_\infty(s) := \int_{X_d}^\infty A(x)x^{-s - 1}\,dx$に分ける。<!--ref:landau-positivity#cor-36-1|第{n}章 系 {n}.1-->[第36章 系 36.1](./ch36-landau-positivity-and-oscillation.md#cor-36-1)<!--/ref--> (1)より$J_0(s)$は整関数であり、$J_\infty(s)$の収束軸$\sigma_c \in [-\infty, +\infty]$（<!--ref:landau-positivity#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](./ch36-landau-positivity-and-oscillation.md#def-36-1)<!--/ref--> (2)）は$\operatorname{Re}(s) > 1$での絶対収束から$\sigma_c \le 1$（$\sigma_c = -\infty$の場合も含む）を満たす。

さらに<!--ref:landau-positivity#thm-36-1|第{n}章 定理 {n}.1-->[第36章 定理 36.1](./ch36-landau-positivity-and-oscillation.md#thm-36-1)<!--/ref--> (2)により$J_\infty(s)$、したがって$M_A(s) = J_0(s) + J_\infty(s)$は$\{\operatorname{Re}(s) > \sigma_c\}$（$\sigma_c = -\infty$なら$\mathbb{C}$全体）上で正則かつ実際の収束積分に一致する。有理型一致の定理（<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->）から、$\{\operatorname{Re}(s) > \max(\beta, \sigma_c)\}$全域で$M_A(s) = \frac{1}{s - \beta} - I_{q_0}(s)$が成り立つ。

ここで$\sigma_c \le \beta$を示す（$\sigma_c = -\infty$なら直ちに成り立つ）。背理法により$\sigma_c > \beta$と仮定すると、$\beta < \sigma_c \le 1$ゆえ$\sigma_c \in \mathbb{R}$は有限である。もし$\frac{1}{s - \beta} - I_{q_0}(s)$が実点$s = \sigma_c$で正則であれば、ある小円板$D(\sigma_c, r) \subset \{\operatorname{Re}(s) > \beta\}$上でも正則となり、$J_\infty(s) = \frac{1}{s - \beta} - I_{q_0}(s) - J_0(s)$が$s = \sigma_c$の開近傍へ正則延長されて<!--ref:landau-positivity#thm-36-1|第{n}章 定理 {n}.1-->[第36章 定理 36.1](./ch36-landau-positivity-and-oscillation.md#thm-36-1)<!--/ref--> (2)（および<!--ref:landau-positivity#cor-36-1|系 {n}.1-->[系 36.1](./ch36-landau-positivity-and-oscillation.md#cor-36-1)<!--/ref--> (1)）に矛盾する。

$\frac{1}{s - \beta}$は$s = \sigma_c > \beta$で正則ゆえ、$I_{q_0}(s)$が$s = \sigma_c$に極をもたなければならない。ところが<!--ref:dirichlet-grh#prop-42-2|命題 {n}.2-->[命題 42.2](#prop-42-2)<!--/ref--> (3)により$s = 1$は$I_{q_0}(s)$の正則点（除去可能特異点）であるから$\sigma_c \ne 1$、すなわち

$$
\frac{1}{2} < \beta < \sigma_c < 1
$$

となる。実点$\sigma_c$は$\operatorname{Re}(\sigma_c) > \beta$かつ$\lvert\operatorname{Im}(\sigma_c)\rvert = 0 \le H_0$を満たすからステップ1より$N_{\mathrm{tw}}(\sigma_c) = 0$であり、さらに$s = \sigma_c$が$I_{q_0}(s)$の極であることから$N_{\mathrm{un}}(\sigma_c) \ge 1$、よって<!--ref:dirichlet-grh#prop-42-2|命題 {n}.2-->[命題 42.2](#prop-42-2)<!--/ref--> (3)より

$$
\kappa := \operatorname{Res}_{s = \sigma_c} I_{q_0}(s) = \frac{N_{\mathrm{un}}(\sigma_c)}{\varphi(q_0)\,\sigma_c(1 - \sigma_c)} > 0
$$

を得る。$I_{q_0}(s)$は$s = \sigma_c$に単純極をもち$\frac{1}{s - \beta}$は$s = \sigma_c$で正則であるから、$M_A(s) = \frac{1}{s - \beta} - I_{q_0}(s)$から単純極の主要部$-\frac{\kappa}{s - \sigma_c}$を引いた差$M_A(s) + \frac{\kappa}{s - \sigma_c}$は$s = \sigma_c$で除去可能特異点をもつ（<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->）。これを$s = \sigma_c$で正則に補完し、中心$\sigma_c$を含む十分小さい開円板$D(\sigma_c, r)$上で正則な関数$h(s)$を用いて表せば、穿孔円板$D^*(\sigma_c, r)$上で

$$
M_A(s) = -\frac{\kappa}{s - \sigma_c} + h(s)
$$

と書ける。$h(s)$は中心$\sigma_c$で連続ゆえ$\lim_{\sigma \to \sigma_c+} h(\sigma) = h(\sigma_c) \in \mathbb{C}$（実際は実数値）であり、$\kappa > 0$と合わせて$\lim_{\sigma \to \sigma_c+} M_A(\sigma) = -\infty$となる。

他方、任意の実数$\sigma > \sigma_c$では$x \ge X_d$で$A(x) \ge 0$ゆえ$J_\infty(\sigma) = \int_{X_d}^\infty A(x)x^{-\sigma - 1}\,dx \ge 0$であり、

$$
M_A(\sigma) = J_0(\sigma) + J_\infty(\sigma) \ge J_0(\sigma)
$$

が成り立つ。$J_0$は整関数（$\sigma_c$で連続）ゆえ$\lim_{\sigma \to \sigma_c+} J_0(\sigma) = J_0(\sigma_c) \in \mathbb{R}$であり、$\lim_{\sigma \to \sigma_c+} M_A(\sigma) = -\infty$と矛盾する。したがって$\sigma_c \le \beta$である。

**ステップ4（$\{\operatorname{Re}(s) > \beta\}$での正則性と$L(\rho, \psi) \ne 0$の結論）**

$\sigma_c \le \beta$より$M_A(s)$と$I_{q_0}(s) = \frac{1}{s - \beta} - M_A(s)$は開半平面$\{\operatorname{Re}(s) > \beta\}$全体で正則になる。固定した点$\rho$は$\operatorname{Re}(\rho) > \beta$かつ$\rho \notin \{0, 1\}$を満たすため$\operatorname{Res}_{s = \rho} I_{q_0}(s) = 0$であり、ステップ1より$N_{\mathrm{tw}}(\rho) = 0$が成り立つ。よって<!--ref:dirichlet-grh#prop-42-2|命題 {n}.2-->[命題 42.2](#prop-42-2)<!--/ref--> (3)から

$$
0 = N_{\mathrm{un}}(\rho) - N_{\mathrm{tw}}(\rho) = \sum_{\psi \bmod q_0} \operatorname{ord}_\rho\bigl(L(\cdot, \psi)\bigr)
$$

を得る。各項は正則点$\rho \ne 1$における零点の位数（非負整数）ゆえ、すべての$\psi \bmod q_0$で$\operatorname{ord}_\rho(L(\cdot, \psi)) = 0$、すなわち$L(\rho, \psi) \ne 0$となる。$\blacksquare$

<!--ref:dirichlet-grh#thm-42-3|定理 {n}.3-->[定理 42.3](#thm-42-3)<!--/ref-->を補助法$q_0 = 18480 q'$と基準類$d_0 = q_0/2 - 1$に適用すれば、任意の対象法$q'$の指標に対する無零点性が従い、ディリクレGRHとリーマン予想が片側評価へ帰着される。

<a id="cor-42-1"></a>
> **系 42.1（補助法$q_0 = 18480 q'$への適用とディリクレGRH・リーマン予想の帰着）**
> 任意の対象法$q' \in \mathbb{N}$（$q' = 1$も含む）に対し、
>
> $$
> q_0 := 18480 q', \qquad d_0 := \frac{q_0}{2} - 1 = 9240 q' - 1
> $$
>
> とおくと、$8 \mid q_0$、$d_0 \equiv 7 \pmod 8$、$\gcd(d_0, q_0) = 1$、および$q' \mid q_0$が成り立つ。
>
> すべての対象法$q' \in \mathbb{N}$とすべての$\beta \in (\frac{1}{2}, 1)$に対し、上記$(q_0, d_0)$の下で$d \equiv d_0 \pmod{q_0}$を満たす各素数$d \in \mathcal{P}$ごとに、ある閾値$X_d \ge 1$（$q', \beta, d$に依存してよい）が存在して、すべての$x \ge X_d$で片側上界$R_{q_0}(x) \le x^{\beta - 1}$が成り立つと仮定する。そのとき<!--ref:dirichlet-grh#thm-42-2|定理 {n}.2-->[定理 42.2](#thm-42-2)<!--/ref-->を用いると、ディリクレ$L$関数の一般化リーマン予想（<!--ref:dirichlet-grh#def-42-1|定義 {n}.1-->[定義 42.1](#def-42-1)<!--/ref-->、とくに$q' = 1,\ q_0 = 18480,\ d_0 = 9239$としてリーマンゼータ関数$\zeta(s)$のリーマン予想）が従う。

**証明.**

$18480 = 16 \times 1155 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$ゆえ$8 \mid q_0$であり、$d_0 = 8(1155 q') - 1 \equiv 7 \pmod 8$となる。さらに$q_0 - 2d_0 = 2$かつ$d_0$は奇数ゆえ$\gcd(d_0, q_0) = 1$であり、明らかに$q' \mid q_0$が成り立つ。

各$q' \in \mathbb{N}$と$\beta \in (\frac{1}{2}, 1)$に対し$(q_0, d_0, \beta)$は<!--ref:dirichlet-grh#thm-42-3|定理 {n}.3-->[定理 42.3](#thm-42-3)<!--/ref-->の仮定を満たすから、すべての$\psi \bmod q_0$と$\operatorname{Re}(s) > \beta\ (s \ne 1)$に対して$L(s, \psi) \ne 0$を得る。法$q'$の任意の指標$\chi \bmod q'$に対し、$\psi(n) := \chi_{0, q_0}(n)\chi(n)$は$q' \mid q_0$より$\chi$から誘導された法$q_0$の指標であり（<!--ref:dirichlet-characters#thm-38-2|第{n}章 定理 {n}.2-->[第38章 定理 38.2](./ch38-dirichlet-characters-and-l-functions.md#thm-38-2)<!--/ref-->）、同じ導手$f$と原始指標$\chi^*$を共有する。したがって<!--ref:dirichlet-grh#prop-42-1|命題 {n}.1-->[命題 42.1](#prop-42-1)<!--/ref--> (3)から$\operatorname{Re}(s) > \beta\ (s \ne 1)$上で$L(s, \chi) \ne 0$が従い、<!--ref:dirichlet-grh#thm-42-1|定理 {n}.1-->[定理 42.1](#thm-42-1)<!--/ref-->の(4) $\implies$ (1)によりディリクレGRH（$q' = 1$としてリーマン予想）が導かれる。$\blacksquare$

ここで<!--ch:smoothed-reduction-->[第37章](./ch37-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の帰着との構造差を対比しておこう。<!--ref:smoothed-reduction#thm-37-1|第{n}章 定理 {n}.1-->[第37章 定理 37.1](./ch37-landau-theorem-and-smoothed-reduction.md#thm-37-1)<!--/ref-->は$\zeta(s)$単体の残差$G(x)$に対し、長い窓区間$[Y, Y^{3/2}]$の内部だけで片側上界を得る[`[Rub26]`](../references/bibliography.md#bib-rub26)ゼータ版（v2）の枠組みに対応する。これに対し本章の<!--ref:dirichlet-grh#thm-42-3|定理 {n}.3-->[定理 42.3](#thm-42-3)<!--/ref-->と<!--ref:dirichlet-grh#cor-42-1|系 {n}.1-->[系 42.1](#cor-42-1)<!--/ref-->が扱うのは、各素数$d \equiv d_0 \pmod{q_0}$ごとに十分大きなすべての実数$x \ge X_d$で評価する[`[Ser26]`](../references/bibliography.md#bib-ser26)の枠組みであり、両経路の正確な比較は<!--ch:long-window-comparison-->[第59章](./ch59-long-window-comparison.md)<!--/ch-->で行う。

::: tip ここを覚えておこう（後の章への伏線）：なぜ$q_0 = 18480 q'$と$d \equiv 7 \pmod 8$を選ぶのか
第V部で整えた二重フィルタ$\lambda(n) = \Lambda(n)(1 - \chi_{-d}(n))\mathbf{1}_{n \equiv 1 \pmod{q_0}}$と$q_0 = 18480 q'$の選択は、続く第VI部〜第VIII部の算術的・保型的な舞台に直結します。

1. **虚$2$次体$\mathbb{Q}(\sqrt{-d})$の分解法則と不活性素数（<!--ch:number-fields..dedekind-hecke-->[第43章](./ch43-number-fields-and-inert-primes.md)〜[第45章](./ch45-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->）**
   $d \equiv 7 \pmod 8$の素数は虚$2$次体$K = \mathbb{Q}(\sqrt{-d})$の基本判別式$\Delta = -d$を定め、因子$1 - \chi_{-d}(p)$の値は$\chi_{-d}(p) = +1$の分解素数で$0$、$\chi_{-d}(p) = -1$の**不活性素数**で$2$、例外素数$p = d$（$\chi_{-d}(d) = 0$）の**分岐素数**で$1$となります（$\lambda(p)$ではさらに$(\log p)\mathbf{1}_{p \equiv 1 \pmod{q_0}}$を掛けます）。なお<!--ref:dirichlet-grh#cor-42-1|系 {n}.1-->[系 42.1](#cor-42-1)<!--/ref-->の$q_0 = 18480 q'$と$d \equiv d_0 = \frac{q_0}{2} - 1 \pmod{q_0}$では、$q_0 > 4$より$d \not\equiv 1 \pmod{q_0}$です。一方、$4 \mid q_0$なので$d^2 \equiv \bigl(\frac{q_0}{2} - 1\bigr)^2 \equiv 1 \pmod{q_0}$となります。したがって$\lambda(d) = 0$である一方、$\lambda(d^2) = \log d$となります。$1 - \chi_{-d}(p) = 2$となる不活性素数（$p \equiv 1 \pmod{q_0}$で$\lambda(p) = 2\log p$）が<!--ch:cm-theta-behrend-->[第51章](./ch51-cm-theta-and-inert-divisibility.md)<!--/ch-->以降で高い可除性を生み出す主役です。
2. **補助法$18480 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$と主要不等式$(\star)$（<!--ch:behrend-iwasawa-tower..main-inequality-->[第52章](./ch52-behrend-sphere-and-iwasawa-tower.md)〜[第58章](./ch58-main-inequality-and-completion.md)<!--/ch-->）**
   $18480 \mid q_0$と$d_0 = q_0/2 - 1 \equiv 7 \pmod 8$は、連鎖テータリフトにおいて符号条件や局所レベル条件が干渉しないよう整えます。まず<!--ch:main-inequality-->[第58章](./ch58-main-inequality-and-completion.md)<!--/ch-->の主要不等式$(\star)$から、$d \equiv d_0 \pmod{q_0}$を満たす各素数$d$ごとに片側上界$R_{q_0}(x) \le x^{\beta - 1}$（$x \ge X_d$）が得られます。その上界が得られれば、良い素数$d$を選ぶ<!--ref:dirichlet-grh#thm-42-2|定理 {n}.2-->[定理 42.2](#thm-42-2)<!--/ref-->を用いる本章の<!--ref:dirichlet-grh#cor-42-1|系 {n}.1-->[系 42.1](#cor-42-1)<!--/ref-->から、ディリクレGRHとリーマン予想が結論されます。
:::

---

<a id="sec-42-5"></a>
## §42.5 演習問題

---

<a id="col-42-01"></a>
::: info 章末余白コラム：二次ひねり族の零点密度評価と算術級数の級数比較
#### 1. 悪い素数$d$を数える零点密度評価

<!--ref:dirichlet-grh#sec-42-4|§{n}.4-->[§42.4](#sec-42-4)<!--/ref-->の<!--ref:dirichlet-grh#thm-42-2|定理 {n}.2-->[定理 42.2](#thm-42-2)<!--/ref-->は、固定した$N \in \mathbb{N}$、$\gcd(a, N) = 1$なる剰余類の代表元$a \in \mathbb{Z}$（$d \equiv a \pmod N$の素数はすべて$d \equiv 7 \pmod 8$かつ$\gcd(N, d) = 1$）、$\beta > \frac{1}{2}$、$H_0 \ge 0$に対し、集合

$$
\mathcal{B}(\beta, H_0) := \bigl\{s \in \mathbb{C} : \operatorname{Re}(s) \ge \beta,\ \lvert\operatorname{Im}(s)\rvert \le H_0\bigr\}
$$

のすべての点ですべての$\psi \bmod N$の二次ひねり$L^*(s, \psi\chi_{-d})$が同時に零点をもたない素数$d \equiv a \pmod N$の存在を用いた。$\beta \ge 1$では<!--ref:dirichlet-grh#lem-42-1|補題 {n}.1-->[補題 42.1](#lem-42-1)<!--/ref-->と<!--ref:dirichlet-grh#prop-42-1|命題 {n}.1-->[命題 42.1](#prop-42-1)<!--/ref--> (2)より対象剰余類$d \equiv a \pmod N$内のすべての素数$d$で成立し、$H_0 = 0$は$\mathcal{B}(\beta, 0) \subset \mathcal{B}(\beta, 1)$より$H_0 = 1$へ帰着できるため、本質的なのは$\beta = \frac{1}{2} + 9\delta$（$0 < \delta < \frac{1}{18}$）かつ$H_0 > 0$の場合である。

$\mathcal{P}(N, a) := \{d \in \mathcal{P} : d \equiv a \pmod N\}$の中で、少なくとも$1$つの$\psi \bmod N$に対し$L^*(s, \psi\chi_{-d})$が$\mathcal{B}(\beta, H_0)$上に零点をもつような**悪い素数**の集合を$\mathcal{E} \subseteq \mathcal{P}(N, a)$とおく。悪い素数の個数を抑える零点密度評価はサーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の短縮版Leanコード内に定理`zero_density_quadTwist`として形式証明されており、本書ではその評価を証明せずに用いる。同定理によれば、$\beta = \frac{1}{2} + 9\delta$（$0 < \delta < \frac{1}{18}$）と$H_0 > 0$のもとで、整数$M \in \mathbb{N}$（$M \to \infty$）に対し悪い素数の個数は

$$
\#\{d \in \mathcal{E} : d \le M\} = O_{N, a, H_0, \delta}\!\left(M^{1 - \delta/2}\right)
$$

という漸近上界で抑えられる。

この整数$M \ge M_0$での漸近評価から、有限範囲$1 \le M < M_0$を吸収するよう定数$C = C(N, a, H_0, \delta) > 0$を拡大すれば全整数$M \ge 1$で$\#\{d \in \mathcal{E} : d \le M\} \le C M^{1 - \delta/2}$が成り立つ。さらに素数$d$は整数であり$1 - \delta/2 > 0$ゆえ、任意の実数$X \ge 1$（二進区間の端点$X = 2^{k+1}$を含む）に対しても床関数$\lfloor X\rfloor \le X$を用いて

$$
\#\{d \in \mathcal{E} : d \le X\} = \#\{d \in \mathcal{E} : d \le \lfloor X\rfloor\} \le C\lfloor X\rfloor^{1 - \delta/2} \le C X^{1 - \delta/2}
$$

が従う。

#### 2. 算術級数の逆素数和発散との比較原理

この冪の節約$X^{1 - \delta/2}$から良い素数$d \in \mathcal{P}(N, a) \setminus \mathcal{E}$の存在を導くには、算術級数の素数定理を使わずに<!--ref:primes-in-progressions#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-nonvanishing-l1-and-dirichlet-theorem.md#thm-40-2)<!--/ref--> (3)と直接比較する。$\gcd(a, N) = 1$より、対象剰余類全体の逆数和は

$$
\sum_{d \in \mathcal{P}(N, a)} \frac{1}{d} = +\infty
$$

と無条件に発散する。

一方、素数は$d \ge 2$ゆえ、悪い素数の逆数和を二進区間$2^k \le d < 2^{k + 1}$（$k \in \mathbb{N}$）に分割し、上界$\#\{d \in \mathcal{E} : d \le 2^{k+1}\} \le C(2^{k+1})^{1 - \delta/2}$を代入すれば、各区間の和は

$$
\begin{aligned}
\sum_{\substack{d \in \mathcal{E} \\ 2^k \le d < 2^{k+1}}} \frac{1}{d}
&\le \frac{1}{2^k}\,\#\bigl\{d \in \mathcal{E} : d \le 2^{k+1}\bigr\} \\
&\le C \cdot 2^{1 - \delta/2} \cdot 2^{-k\delta/2}
\end{aligned}
$$

で抑えられる。$\delta > 0$より公比$2^{-\delta/2} < 1$の等比級数が収束するため、

$$
\sum_{d \in \mathcal{E}} \frac{1}{d}
\le C \cdot 2^{1 - \delta/2}\sum_{k=1}^\infty 2^{-k\delta/2}
< \infty
$$

となる。全体の逆数和$\sum_{d \in \mathcal{P}(N, a)} \frac{1}{d}$から収束する悪い集合の逆数和$\sum_{d \in \mathcal{E}} \frac{1}{d}$を除けば

$$
\sum_{d \in \mathcal{P}(N, a) \setminus \mathcal{E}} \frac{1}{d} = +\infty
$$

と発散が保たれ、無数の良い素数$d \in \mathcal{P}(N, a) \setminus \mathcal{E}$の存在が従う。このように、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`zero_density_quadTwist`が与える冪節約$X^{1 - \delta/2}$と<!--ref:primes-in-progressions#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-nonvanishing-l1-and-dirichlet-theorem.md#thm-40-2)<!--/ref--> (3)の無条件な発散評価の対比によって、循環論法のない選択が成立している。
:::
