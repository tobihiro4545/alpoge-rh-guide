const $=`# 第<!--chnum:dirichlet-grh-->50<!--/chnum-->章 ディリクレ$L$関数の零点配置と一般化リーマン予想（GRH）の同値条件

直前の<!--ch:twisted-theta-functional-eq-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->では、法$f$の**原始**ディリクレ指標$\\chi \\bmod f$（たとえば$\\chi_3 \\bmod 3$や$\\chi_4 \\bmod 4$、および$f = 1$の$\\zeta(s)$）について指標付きテータ級数の反転公式を導き、完備化関数$\\xi(s, \\chi)$の全平面接続と関数等式$\\xi(s, \\chi) = \\varepsilon(\\chi)\\xi(1 - s, \\overline{\\chi})$（<!--ref:twisted-theta-functional-eq#thm-49-1|定理 {n}.1-->[定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->）を確立した。これで第VIII部（<!--ch:landau-positivity..primes-in-progressions-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）の正値性と算術級数定理を受け継いだ**第IX部「ひねった和に目標を移す」**（<!--ch:gauss-sums-functional-eq..quadratic-twist-reduction-->[第48章](./ch48-gauss-sums-and-functional-equation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）の前半で、原始指標の対称性という土台は揃った。

ここから原始指標に限らない一般の法$q'$へ進み、すべてのディリクレ$L$関数に対する一般化リーマン予想（GRH）を定式化しようとすると、次の$2$つの疑問が生じる。第$1$に、指標をより大きな法$q'$へ誘導して法を広げたとき、新しく加わる零点までGRHの調査対象にしなければならないのだろうか。第$2$に、値が虚数を含む非実指標では複素共役$s \\mapsto \\overline{s}$も関数等式の反転$s \\mapsto 1 - s$も共役指標$L(s, \\overline{\\chi})$へ移ってしまうが、**同じ関数$L(s, \\chi)$自身**について臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$の左右の対称性は保たれるのだろうか。

本章は$2$つの節でこの$2$問に答える。<!--ref:dirichlet-grh#sec-50-1|§{n}.1-->[§50.1](#sec-50-1)<!--/ref-->で一般の法$q'$の全域接続と零点配置・鏡像対称性を確定し、<!--ref:dirichlet-grh#sec-50-2|§{n}.2-->[§50.2](#sec-50-2)<!--/ref-->で$q' = 1$のリーマン予想を特別な場合に含むディリクレGRHを定式化して、すべての$\\beta \\in (\\frac{1}{2}, 1)$について全指標の$L(s, \\chi)$が右半平面$\\operatorname{Re}(s) > \\beta$（$s \\ne 1$）で零点をもたないという無零点条件との同値性を証明し、次章<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の片側帰着へ渡す。

---

<a id="sec-50-1"></a>
## §50.1 一般のディリクレ$L$関数の全域接続と零点の分類・対称性

::: prereq
### 複素指数関数と正底の複素べき | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->・<!--ref:complex-powers#prop-6-3|§{n}.4 命題 {n}.3-->[§6.4 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref-->
$e^{z} = 1 \\iff z \\in 2\\pi i\\mathbb{Z}$、$\\lvert e^z\\rvert = e^{\\operatorname{Re} z}$、および正底の複素べき$a^s$の整関数性と無零点性。

### 一致の定理と有理型関数の位数 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->・<!--ref:argument-products#prop-10-1|命題 {n}.1-->[命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->
正則・有理型関数の一致の定理、零点・極の局所因数分解、および位数$\\operatorname{ord}_a(f)$。

### $\\Gamma(s)$の極・無零点性と$1/\\Gamma(s)$の単純零点 | <!--ref:gamma-function#thm-12-1|第{n}章 §{n}.1 定理 {n}.1-->[第12章 §12.1 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|§{n}.2 定理 {n}.2-->[§12.2 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->
$\\Gamma(s)$が$\\mathbb{C} \\setminus \\mathbb{Z}_{\\le 0}$上で正則かつ非零であること、および$1/\\Gamma(s)$の整関数性と非正整数$-m$における単純零点・微分値$(-1)^m m!$。

### $\\zeta(s)$の全域接続・自明な零点と直線$\\operatorname{Re}(s) = 1$上の非零性 | <!--ref:continuation#thm-13-1|第{n}章 §{n}.2 定理 {n}.1-->[第13章 §13.2 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->・<!--ref:continuation#thm-13-2|§{n}.3 定理 {n}.2-->[§13.3 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->・<!--ref:functional-equation#thm-14-1|第{n}章 §{n}.1 定理 {n}.1-->[第14章 §14.1 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->・<!--ref:pnt#thm-30-1|第{n}章 §{n}.2 定理 {n}.1-->[第30章 §30.2 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->
$\\zeta(s)$の全域接続と$\\zeta(0) = -\\frac{1}{2}$、負の偶数$-2m$の単純零点性、および$\\zeta(1 + it) \\ne 0$（$t \\ne 0$）。

### 導手・原始指標とディリクレ$L$関数の有限因子・解析接続 | <!--ref:dirichlet-characters#lem-44-2|第{n}章 §{n}.3 補題 {n}.2-->[第44章 §44.3 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-2|定理 {n}.2-->[定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-45-1|§{n}.2 定理 {n}.1-->[§45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->
$\\chi(n) = \\chi_{0, q}(n)\\chi^*(n)$なる導手$f \\mid q$と原始指標$\\chi^*$の一意性、$\\operatorname{Re}(s) > 1$の無零点性と正則対数、有限因子関係式、および$\\operatorname{Re}(s) > 0$（主指標は$s \\ne 1$）への解析接続。

### 閉半平面$\\operatorname{Re}(s) \\ge 1$におけるディリクレ$L$関数の無零点性 | <!--ref:l1-nonvanishing#prop-46-1|第{n}章 §{n}.3 命題 {n}.1-->[第46章 §46.3 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->・<!--ref:l1-nonvanishing#thm-46-2|§{n}.4 定理 {n}.2-->[§46.4 定理 46.2](./ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-2)<!--/ref-->
非主指標に対する$L(1, \\chi) \\ne 0$、一般の指標（主指標・非原始指標を含む）に対する$3$-$4$-$1$積不等式と$L(1 + it, \\chi) \\ne 0$（$t \\ne 0$）、および閉半平面$\\operatorname{Re}(s) \\ge 1$（主指標は$s \\ne 1$）での無零点性。

### パリティ・根数と原始指標の完備化関数等式 | <!--ref:gauss-sums-functional-eq#thm-48-1|第{n}章 §{n}.1 定理 {n}.1-->[第48章 §48.1 定理 48.1](./ch48-gauss-sums-and-functional-equation.md#thm-48-1)<!--/ref-->・<!--ref:twisted-theta-functional-eq#def-49-1|第{n}章 §{n}.1 定義 {n}.1-->[第49章 §49.1 定義 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-1)<!--/ref-->・<!--ref:twisted-theta-functional-eq#prop-49-1|§{n}.2 命題 {n}.1-->[§49.2 命題 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#prop-49-1)<!--/ref-->・<!--ref:twisted-theta-functional-eq#def-49-2|§{n}.3 定義 {n}.2-->[§49.3 定義 49.2](./ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-2)<!--/ref-->・<!--ref:twisted-theta-functional-eq#thm-49-1|定理 {n}.1-->[定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->
共役原始指標$\\overline{\\chi}$の原始性、パリティ$\\mathfrak{a} \\in \\{0, 1\\}$、絶対値$1$の根数$\\varepsilon(\\chi)$、完備化$\\xi(s, \\chi) = (f/\\pi)^{(s + \\mathfrak{a})/2}\\Gamma((s + \\mathfrak{a})/2)L(s, \\chi)$、および$\\xi(s, \\chi) = \\varepsilon(\\chi)\\xi(1 - s, \\overline{\\chi})$と共役対称性。
:::

### 誘導で増える有限因子——法$3 \\to 12$と法$4 \\to 8$の比較

まず記号の衝突を避けるため、本節と<!--ref:quadratic-twist-reduction#sec-51-4|第{n}章 §{n}.4-->[第51章 §51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->でGRHの対象とするディリクレ指標の法を$q' \\in \\mathbb{N}$と記す<!--mn:mn-50-1-->。次節以降や次章で使う帰着の補助法$q$や$q_0 = 18480 q'$は、$q'$の倍数として後から構成する別の法であり、最初から両者を区別して扱う。

::: margin mn-50-1 | 二種類の法$q'$と$q$の区別 | 対象とするディリクレ指標の法を
本節で零点を論じる任意の指標の法$q'$は、次章の二重フィルタや$q_0 = 18480 q'$の補助法$q$と別の役割をもちます。$q'$は調べたい指標本来の法であり、$q$は帰着の道具として導入する法です。
:::

原始指標の零点と非原始指標の零点がどこで違ってくるのかを、具体的な法$q'$で確かめよう。第$1$に$q' = 1$の自明指標は$L(s, \\chi_{0, 1}) = \\zeta(s)$であり、$s = 1$に$1$位の極をもち、$\\operatorname{Re}(s) \\le 0$の零点は負の偶数$-2, -4, \\dots$のみである（$\\zeta(0) = -\\frac{1}{2} \\ne 0$）。第$2$に法$q' = 3$の原始奇指標$\\chi_3 \\bmod 3$（$\\chi_3(1) = 1,\\ \\chi_3(2) = -1$、導手$f = 3,\\ \\mathfrak{a} = 1$）では$L(s, \\chi_3)$が整関数であり、すぐ後の<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](#prop-50-1)<!--/ref--> (2)で導く通り$\\operatorname{Re}(s) \\le 0$の零点は負の奇数$-1, -3, \\dots$の単純零点に限られ、$s = 0$は零点にならない。一方、法$q' = 5$の原始偶指標$\\chi_5(n) := \\left(\\frac{n}{5}\\right)$（$\\chi_5(-1) = \\chi_5(4) = +1$、導手$f = 5,\\ \\mathfrak{a} = 0$）では、$\\operatorname{Re}(s) \\le 0$の零点が$s = 0, -2, -4, \\dots$となり原点$s = 0$を含む。

第$3$に、同じ指標をより大きな法へ**誘導**するとどうなるだろうか。対照的な$2$つの例を並べてみる。

- **法$3 \\to 12$の誘導（素因数$p = 2$が加わる例）**
  $\\chi_3$を法$q' = 12 = 2^2 \\cdot 3$へ誘導した$\\chi(n) := \\chi_{0, 12}(n)\\chi_3(n)$では、$p \\mid 12$かつ$p \\nmid 3$を満たす素数が$p = 2$だけ現れ、新たに$3$の倍数ではない偶数$n$の項が落ちる（$3$の倍数は最初から$\\chi_3(n) = 0$である）。<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (2)より
  $$
  L(s, \\chi) = L(s, \\chi_3)\\bigl(1 - \\chi_3(2)2^{-s}\\bigr) = L(s, \\chi_3)(1 + 2^{-s})
  $$
  となる。追加された有限オイラー因子$1 + 2^{-s}$は$2^{-s} = -1 = e^{i\\pi(2k + 1)}$すなわち$s = -\\frac{i\\pi(2k + 1)}{\\log 2}$（$k \\in \\mathbb{Z}$）で零になるため、元の$L(s, \\chi_3)$にはなかった無数の零点が**虚軸$\\operatorname{Re}(s) = 0$上**に並ぶ。なお$s = 0$では$1 + 2^0 = 2 \\ne 0$ゆえ原点は零点にならない。
- **法$4 \\to 8$の誘導（素因数の集合が変わらない例）**
  これに対し、法$4 = 2^2$の原始奇指標$\\chi_4$を法$8 = 2^3$へ誘導した$\\widetilde{\\chi}(n) := \\chi_{0, 8}(n)\\chi_4(n)$では、$\\gcd(n, 8) = 1 \\iff n \\text{ は奇数} \\iff \\gcd(n, 4) = 1$であるから、すべての整数$n$で$\\widetilde{\\chi}(n) = \\chi_4(n)$そのものに一致する。$p \\mid 8$かつ$p \\nmid 4$を満たす素数は存在せず有限積は空積$1$となるため、<!--ref:twisted-theta-functional-eq#sec-49-3|第{n}章 §{n}.3-->[第49章 §49.3](./ch49-twisted-theta-and-dirichlet-functional-equation.md#sec-49-3)<!--/ref-->で確認した通り$L(s, \\widetilde{\\chi}) = L(s, \\chi_4)$であり、**追加零点は$1$個も生じない**。

さらに原点$s = 0$での挙動も誘導元のパリティと$\\chi^*(p)$の値に左右される。法$6 = 2 \\cdot 3$の主指標$\\chi_{0, 6}$では$L(s, \\chi_{0, 6}) = \\zeta(s)(1 - 2^{-s})(1 - 3^{-s})$となるため、$\\zeta(0) = -\\frac{1}{2} \\ne 0$であったのに$s = 0$が重複度$2$の零点として新たに加わる。また$f = 5$の偶原始指標$\\chi_5$（$\\mathfrak{a} = 0$）を$\\chi_5(11) = 1$なる法$q' = 55$へ誘導すると、$1 - 11^{-s}$の零点$s = 0$が元の自明な零点$L(0, \\chi_5) = 0$に重なって$s = 0$の重複度が$1$から$2$へ上がる。

しかしこれらすべての例（法$3 \\to 12$、法$4 \\to 8$、法$6$や法$55$）に共通して、有限オイラー因子$1 - \\chi^*(p)p^{-s}$（$p \\mid q',\\ p \\nmid f$）が零になるには必要条件$\\lvert\\chi^*(p)p^{-s}\\rvert = p^{-\\operatorname{Re}(s)} = 1$を満たさねばならず、追加の零点はすべて**虚軸$\\operatorname{Re}(s) = 0$上**に閉じ込められる。つまり法を広げたとき、**実部$\\operatorname{Re}(s) = 0$の上では零点が増えたり原点$s = 0$で重なったりし得るが、私たちが調べたい臨界帯$0 < \\operatorname{Re}(s) < 1$（さらには開右半平面$\\operatorname{Re}(s) > 0$）の内部では零点の位置も重複度も変わらない**。ここまでの具体例で第$1$の問いの見通しがついたので、一度手を止めて確かめてから次の対称性へ進もう。

### 一般のディリクレ$L$関数の零点配置と鏡像対称性

次に第$2$の問いである共役指標への移動を見よう。法$5$の非実原始指標$\\eta \\bmod 5$（$\\eta(2) = i,\\ \\eta(-1) = \\eta(4) = -1$）では$\\overline{\\eta} \\ne \\eta$となるため、級数の複素共役をとると$\\overline{\\eta(n)}$が現れて共役指標の$L$関数へ移り、関数等式の反転$s \\mapsto 1 - s$も同様であるから、それぞれの単独の変換だけでは$\\zeta(s)$のように同じ$L$関数の零点対称性が従わない。

非原始性と非実性の双方を織り込んだ一般の零点配置を、次の<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](#prop-50-1)<!--/ref-->にまとめる。主張と証明は長いが、**(1)〜(2)で有限オイラー因子による全域接続と帯外（$\\operatorname{Re}(s) \\ge 1$および$\\operatorname{Re}(s) \\le 0$）の零点分類**を先に片づけ、**(3)で調べたい臨界帯$0 < \\operatorname{Re}(s) < 1$の内部における原始指標との位数一致と鏡像対称性**を取り出す、と二段に分けて追うことができる。

<a id="prop-50-1"></a>
> **命題 50.1（一般のディリクレ$L$関数の全域接続と零点配置）**
> 任意の正整数$q' \\in \\mathbb{N}$と法$q'$のディリクレ指標$\\chi \\bmod q'$をとり、<!--ref:dirichlet-characters#thm-44-2|第{n}章 §{n}.3 定理 {n}.2-->[第44章 §44.3 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->による導手を$f \\mid q'$、誘導元の原始指標を$\\chi^* \\bmod f$、パリティ$\\mathfrak{a} \\in \\{0, 1\\}$を$\\chi^*(-1) = (-1)^{\\mathfrak{a}}$（<!--ref:twisted-theta-functional-eq#def-49-1|第{n}章 定義 {n}.1-->[第49章 定義 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-1)<!--/ref-->）とする。
>
> 1. **全域への一意的接続・有限因子関係と共役対称性**
>    $\\chi \\ne \\chi_{0, q'}$（すなわち$f > 1$）ならば$L(s, \\chi)$は$\\mathbb{C}$上の整関数へ、$\\chi = \\chi_{0, q'}$（すなわち$f = 1$）ならば$\\mathbb{C} \\setminus \\{1\\}$上正則で$s = 1$に留数$\\frac{\\varphi(q')}{q'}$の単純極をもつ有理型関数へ一意的に解析接続される。さらに$\\mathbb{C} \\setminus \\{1\\}$上（$f > 1$では$\\mathbb{C}$全域）で
>
>    $$
>    \\begin{aligned}
>    L(s, \\chi) &= L(s, \\chi^*)\\prod_{\\substack{p \\in \\mathcal{P} \\\\ p \\mid q',\\ p \\nmid f}} \\bigl(1 - \\chi^*(p)p^{-s}\\bigr), \\\\
>    \\overline{L(s, \\chi)} &= L(\\overline{s}, \\overline{\\chi})
>    \\end{aligned}
>    $$
>
>    が成り立つ。
> 2. **半平面$\\operatorname{Re}(s) \\ge 1$および$\\operatorname{Re}(s) \\le 0$の零点分類**
>    - 閉半平面$\\operatorname{Re}(s) \\ge 1$（ただし$\\chi = \\chi_{0, q'}$では$s \\ne 1$）に$L(s, \\chi)$の零点は存在しない。
>    - 原始指標$\\chi^* \\bmod f$の$\\operatorname{Re}(s) \\le 0$における$L(s, \\chi^*)$の零点は、$f = 1$では$s = -2m$（$m \\in \\mathbb{N}$）、$f > 1$では$s = -2m - \\mathfrak{a}$（$m \\in \\mathbb{Z}_{\\ge 0}$；とくに$\\mathfrak{a} = 0$のとき$s = 0$を含む）という単純零点のみであり、これらを**自明な零点**（trivial zeros）と呼ぶ。とくに$\\operatorname{Re}(s) = 0$かつ$s \\ne 0$には$L(s, \\chi^*)$の零点は存在しない。
>    - 一般の$\\chi \\bmod q'$の$\\operatorname{Re}(s) \\le 0$における零点は、上記$L(s, \\chi^*)$の自明な零点と、有限因子$1 - \\chi^*(p)p^{-s}$（$p \\mid q',\\ p \\nmid f$）が虚軸$\\operatorname{Re}(s) = 0$上にもつ零点のみからなる。
> 3. **臨界帯への閉じ込めと非自明零点の対称性**
>    $\\operatorname{Re}(\\rho) > 0$を満たす$L(s, \\chi)$の零点$\\rho$はすべて**臨界帯**（critical strip）$0 < \\operatorname{Re}(\\rho) < 1$に属し、$\\operatorname{Re}(s) > 0\\ (s \\ne 1)$上で$\\operatorname{ord}_s\\bigl(L(\\cdot, \\chi)\\bigr) = \\operatorname{ord}_s\\bigl(L(\\cdot, \\chi^*)\\bigr)$が成り立つ。さらに$0 < \\operatorname{Re}(\\rho) < 1$なる任意の$\\rho$に対し、重複度の等式
>
>    $$
>    \\begin{aligned}
>    \\operatorname{ord}_\\rho\\bigl(L(\\cdot, \\chi^*)\\bigr)
>    &= \\operatorname{ord}_{1 - \\rho}\\bigl(L(\\cdot, \\overline{\\chi^*})\\bigr) \\\\
>    &= \\operatorname{ord}_{\\overline{\\rho}}\\bigl(L(\\cdot, \\overline{\\chi^*})\\bigr) \\\\
>    &= \\operatorname{ord}_{1 - \\overline{\\rho}}\\bigl(L(\\cdot, \\chi^*)\\bigr)
>    \\end{aligned}
>    $$
>
>    が成り立つ（$\\rho$が$L(s, \\chi^*)$の零点なら、$1 - \\overline{\\rho}$も同じ位数の$L(s, \\chi^*)$の零点として臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$に関して対称になる）。

**証明.** **(1) 全域への解析接続・有限因子関係と共役対称性.** $f = 1$（$\\chi = \\chi_{0, q'}$）のとき$L(s, \\chi^*) = \\zeta(s)$である。<!--ref:continuation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->より$\\zeta(s)$は$\\mathbb{C} \\setminus \\{1\\}$上正則・$s = 1$に留数$1$の単純極をもつため、積$\\zeta(s)\\prod_{p \\mid q'}(1 - p^{-s})$は$\\mathbb{C} \\setminus \\{1\\}$上正則かつ$s = 1$に留数$\\prod_{p \\mid q'}(1 - p^{-1}) = \\varphi(q')/q'$（<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->）の単純極をもつ。<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->と有理型一致の定理（<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->）より、これが$L(s, \\chi_{0, q'})$の一意的な解析接続を与える。

$f > 1$（$\\chi \\ne \\chi_{0, q'}$）のときは、<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref--> (1)で原始指標の$L(s, \\chi^*)$が$\\mathbb{C}$上の整関数へ接続済みである。整関数である有限積$\\prod_{p \\mid q',\\, p \\nmid f}(1 - \\chi^*(p)p^{-s})$との積は整関数となり、<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (2)と一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）から全域整関数接続と有限因子関係式を得る。

共役対称性は、領域$\\Omega := \\mathbb{C} \\setminus \\{1\\}$（$f > 1$なら$\\mathbb{C}$）上の正則関数$g(s) := L(s, \\overline{\\chi})$に対して$g^\\#(s) := \\overline{g(\\overline{s})}$を定めると従う。<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->の証明と同様に$g^\\#$も$\\Omega$上正則であり、$\\operatorname{Re}(s) > 1$で$g^\\#(s) = \\sum_{n=1}^\\infty \\chi(n)n^{-s} = L(s, \\chi)$に一致するため、一致の定理により$\\Omega$全域で$\\overline{L(\\overline{s}, \\overline{\\chi})} = L(s, \\chi)$、すなわち$\\overline{L(s, \\chi)} = L(\\overline{s}, \\overline{\\chi})$となる。ここまでで全域接続と有限因子分解・共役対称性が揃ったので、次は左右の閉半平面$\\operatorname{Re}(s) \\ge 1$と$\\operatorname{Re}(s) \\le 0$の零点を順に決定する。

**(2) 境界$\\operatorname{Re}(s) \\ge 1$・逆ガンマ因子・虚軸の有限因子による零点分類.** **ステップ2-1（閉半平面$\\operatorname{Re}(s) \\ge 1$と境界直線$\\operatorname{Re}(s) = 1$の無零点性）.** 開半平面$\\operatorname{Re}(s) > 1$での無零点性（<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (1)）と境界直線$\\operatorname{Re}(s) = 1$上の非消滅を合わせた閉半平面$\\operatorname{Re}(s) \\ge 1$の無零点性は、原始指標・非原始指標を問わず任意の法$q' \\in \\mathbb{N}$のディリクレ指標$\\chi \\bmod q'$に対して<!--ref:l1-nonvanishing#thm-46-2|第{n}章 §{n}.4 定理 {n}.2-->[第46章 §46.4 定理 46.2](./ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-2)<!--/ref--> (3)で証明済みである。

要点を振り返ると、高さ$t \\ne 0$では同定理(1)の$3$-$4$-$1$積不等式$L(\\sigma, \\chi_{0, q'})^3\\lvert L(\\sigma + it, \\chi)\\rvert^4\\lvert L(\\sigma + 2it, \\chi^2)\\rvert \\ge 1$（$\\sigma > 1$）において、主指標$\\chi_{0, q'}$や非原始指標を含む一般の$\\chi \\bmod q'$で評価点$1 + it$も第$3$因子の$1 + 2it$も極$s = 1$から外れて正則となるため、仮に$1 + it$が位数$m \\ge 1$の零点であれば$\\sigma \\to 1+$で第$1$因子の極の位数$3$より第$2$因子の零点の位数$4m \\ge 4$が勝って左辺が$0$へ収束し矛盾する（同定理(2)の$L(1 + it, \\chi) \\ne 0$）。他方、高さ$t = 0$（実点$s = 1$）では主指標$\\chi = \\chi_{0, q'}$の$L$関数$L(s, \\chi_{0, q'})$自身が<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](#prop-50-1)<!--/ref--> (1)の通り$1$位の極をもつ。非主指標$\\chi \\ne \\chi_{0, q'}$の$L(s, \\chi)$は$s = 1$で正則であり、非実指標（$\\chi^2 \\ne \\chi_{0, q'}$）なら同じ$3$対$4m$の位数比較から、また第$3$因子$L(\\sigma, \\chi^2) = L(\\sigma, \\chi_{0, q'})$にも$1$位の極が加わって単純零点$m = 1$と極の合計位数が$4$対$4$で相殺する実非主指標なら$\\zeta(s)L(s, \\chi)$へのランダウの正値性定理から、非原始指標を含めて$L(1, \\chi) \\ne 0$が成り立つ（<!--ref:l1-nonvanishing#prop-46-1|第{n}章 §{n}.3 命題 {n}.1-->[第46章 §46.3 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref--> (2)）。

これで右側の閉半平面$\\operatorname{Re}(s) \\ge 1$（ただし$\\chi = \\chi_{0, q'}$では$s \\ne 1$）に$L(s, \\chi)$の零点が存在しないことが確定した。この無零点性は$\\operatorname{Re}(s) > 0$の零点を$\\operatorname{Re}(s) < 1$側へ押し込むと同時に、すぐ次で共役原始指標$\\overline{\\chi^*}$の$\\operatorname{Re}(1 - s) \\ge 1$における非零性を関数等式で$\\operatorname{Re}(s) \\le 0$側の$\\xi(s, \\chi^*) \\ne 0$へ折り返す入力となる。

**ステップ2-2（完備化関数の非零性と逆ガンマ因子による原始指標の自明な零点）.** 次に原始指標$\\chi^* \\bmod f$の$\\operatorname{Re}(s) \\le 0$を調べる。まず$f = 1$（$L(s, \\chi^*) = \\zeta(s)$）では$\\operatorname{Re}(s) < 0$の零点は<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->より$-2m$（$m \\in \\mathbb{N}$）の単純零点のみであり、$s = 0$では$\\zeta(0) = -\\frac{1}{2} \\ne 0$（<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->）である。また虚軸上の$s = it$（$t \\in \\mathbb{R} \\setminus \\{0\\}$）でも、<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref--> (2)の$\\xi(it, \\chi_{0, 1}) = \\xi(1 - it, \\chi_{0, 1})$と$\\zeta(1 - it) \\ne 0$（<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (1)）、$\\Gamma$の無零点性（<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）から$\\zeta(it) \\ne 0$が従う。

$f > 1$の原始指標$\\chi^* \\bmod f$では、まず完備化関数$\\xi(s, \\chi^*)$が$\\operatorname{Re}(s) \\le 0$上で消えないことを確かめる。<!--ref:gauss-sums-functional-eq#thm-48-1|第{n}章 定理 {n}.1-->[第48章 定理 48.1](./ch48-gauss-sums-and-functional-equation.md#thm-48-1)<!--/ref--> (3)より共役$\\overline{\\chi^*} \\bmod f$も導手$f > 1$の原始指標であり非主指標である。任意に$\\operatorname{Re}(w) \\ge 1$をとると、ステップ2-1の無零点性から$L(w, \\overline{\\chi^*}) \\ne 0$であり、さらに$\\operatorname{Re}\\bigl(\\frac{w + \\mathfrak{a}}{2}\\bigr) \\ge \\frac{1}{2} > 0$ゆえ<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|定理 {n}.2-->[定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (2)と<!--ref:complex-powers#prop-6-3|第{n}章 命題 {n}.3-->[第6章 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref-->より$\\Gamma\\bigl(\\frac{w + \\mathfrak{a}}{2}\\bigr)$と$(f/\\pi)^{(w + \\mathfrak{a})/2}$も正則かつ非零である。

よって<!--ref:twisted-theta-functional-eq#def-49-2|第{n}章 定義 {n}.2-->[第49章 定義 49.2](./ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-2)<!--/ref-->（および<!--ref:twisted-theta-functional-eq#thm-49-1|定理 {n}.1-->[定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref--> (1)と一致の定理）から$\\operatorname{Re}(w) \\ge 1$上で$\\xi(w, \\overline{\\chi^*}) \\ne 0$が成り立つ。したがって$\\operatorname{Re}(s) \\le 0$を任意にとると$\\operatorname{Re}(1 - s) \\ge 1$となり、関数等式$\\xi(s, \\chi^*) = \\varepsilon(\\chi^*)\\xi(1 - s, \\overline{\\chi^*})$と$\\lvert\\varepsilon(\\chi^*)\\rvert = 1 \\ne 0$（<!--ref:twisted-theta-functional-eq#prop-49-1|第{n}章 命題 {n}.1-->[第49章 命題 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#prop-49-1)<!--/ref--> (1)）によって、**閉半平面$\\operatorname{Re}(s) \\le 0$全体で$\\xi(s, \\chi^*) \\ne 0$**が得られる。

これで$\\operatorname{Re}(s) \\le 0$上の$L(s, \\chi^*)$の零点を逆ガンマ因子だけから読み取れる。<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref--> (1)と<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (2)による$\\mathbb{C}$全域の整関数等式

$$
L(s, \\chi^*) = \\left(\\frac{f}{\\pi}\\right)^{-(s + \\mathfrak{a})/2} \\frac{1}{\\Gamma\\bigl((s + \\mathfrak{a})/2\\bigr)}\\,\\xi(s, \\chi^*)
$$

を$\\operatorname{Re}(s) \\le 0$で見よう。$(f/\\pi)^{-(s + \\mathfrak{a})/2}$は$\\mathbb{C}$上で決して$0$にならず、$\\xi(s, \\chi^*)$も$\\operatorname{Re}(s) \\le 0$上で$0$にならないから、$\\operatorname{Re}(s) \\le 0$における$L(s, \\chi^*)$の零点は整関数$\\frac{1}{\\Gamma((s + \\mathfrak{a})/2)}$の零点とちょうど一致する。<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (1), (2)により$\\frac{1}{\\Gamma(z)}$の零点は非正整数$z = -m$（$m \\in \\mathbb{Z}_{\\ge 0}$）に限られ、その点での導関数は$(-1)^m m! \\ne 0$である。ゆえに$\\operatorname{Re}(s) \\le 0$での$L(s, \\chi^*)$の零点は$\\frac{s + \\mathfrak{a}}{2} = -m$すなわち

$$
s_m := -2m - \\mathfrak{a} \\qquad (m \\in \\mathbb{Z}_{\\ge 0})
$$

のみとなる（すべて$-2m - \\mathfrak{a} \\le 0$であり、$\\operatorname{Re}(s) = 0,\\ s \\ne 0$には現れない）。さらに積の微分法則を適用すると、$s = s_m$で$\\frac{1}{\\Gamma(-m)} = 0$の項が消え、連鎖律の係数$\\frac{1}{2}$が掛かるため

$$
L'(s_m, \\chi^*) = \\left(\\frac{f}{\\pi}\\right)^m \\cdot \\frac{(-1)^m m!}{2}\\,\\xi(s_m, \\chi^*) \\ne 0
$$

となる。したがって各$s_m = -2m - \\mathfrak{a}$（$m \\in \\mathbb{Z}_{\\ge 0}$）は重複度$1$の**単純零点**である（偶指標$\\mathfrak{a} = 0$では$m = 0$の$s_0 = 0$が単純零点、奇指標$\\mathfrak{a} = 1$では$\\frac{0 + 1}{2} = \\frac{1}{2} \\notin \\mathbb{Z}_{\\le 0}$ゆえ$L(0, \\chi^*) \\ne 0$となる）。

**ステップ2-3（非原始指標で加わる虚軸$\\operatorname{Re}(s) = 0$上の有限個の因子）.** 最後に一般の$\\chi \\bmod q'$では、(1)の有限積$\\prod_{p \\mid q',\\, p \\nmid f}(1 - \\chi^*(p)p^{-s})$の各因子について$\\lvert\\chi^*(p)p^{-s}\\rvert = p^{-\\operatorname{Re}(s)}$となる。これが$1$に等しいのは$\\operatorname{Re}(s) = 0$に限るため、有限個のオイラー因子は$\\operatorname{Re}(s) < 0$に零点をもたず、虚軸$\\operatorname{Re}(s) = 0$上にのみ追加零点を生む。以上で左右の閉半平面$\\operatorname{Re}(s) \\ge 1$と$\\operatorname{Re}(s) \\le 0$の零点分類がすべて完了した。

**(3) 開臨界帯への閉じ込めと非自明零点の対称性.** **ステップ3-1（開臨界帯への閉じ込めと完備化関数$\\xi$への位数の還元）.** ステップ2-1より$\\operatorname{Re}(s) \\ge 1$（主指標では$s \\ne 1$）に零点はないから、$\\operatorname{Re}(\\rho) > 0$なる$L(s, \\chi)$の零点$\\rho$はすべて開臨界帯$0 < \\operatorname{Re}(\\rho) < 1$に属する。また$\\operatorname{Re}(s) > 0$（$s \\ne 1$）では(1)の各有限因子$1 - \\chi^*(p)p^{-s}$が正則かつ非零ゆえ、$\\operatorname{ord}_s\\bigl(L(\\cdot, \\chi)\\bigr) = \\operatorname{ord}_s\\bigl(L(\\cdot, \\chi^*)\\bigr)$が成り立つ。

さらに$0 < \\operatorname{Re}(s) < 1$では$\\operatorname{Re}\\bigl(\\frac{s + \\mathfrak{a}}{2}\\bigr) > 0$かつ$s \\notin \\{0, 1\\}$であるため、<!--ref:twisted-theta-functional-eq#def-49-2|第{n}章 定義 {n}.2-->[第49章 定義 49.2](./ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-2)<!--/ref-->の因子$(f/\\pi)^{(s + \\mathfrak{a})/2}$と$\\Gamma\\bigl(\\frac{s + \\mathfrak{a}}{2}\\bigr)$（<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|定理 {n}.2-->[定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）が$s$の近傍で正則かつ非零となる。よって局所因数分解（<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）により、$f = 1$でも$f > 1$でも$\\operatorname{ord}_s\\bigl(L(\\cdot, \\chi^*)\\bigr) = \\operatorname{ord}_s\\bigl(\\xi(\\cdot, \\chi^*)\\bigr)$が成り立つ（$\\overline{\\chi^*}$も同様）。これで臨界帯内の零点位数の比較は完備化関数$\\xi$どうしの比較へ帰着された。

**ステップ3-2（関数等式と共役反射の合成による鏡像対称性）.** $0 < \\operatorname{Re}(\\rho) < 1$を固定する。まず関数等式$\\xi(s, \\chi^*) = \\varepsilon(\\chi^*)\\xi(1 - s, \\overline{\\chi^*})$（$\\lvert\\varepsilon(\\chi^*)\\rvert = 1$）において、$1 - s - (1 - \\rho) = -(s - \\rho)$ゆえ局所因数分解の位数を保つから、第$1$の等式$\\operatorname{ord}_\\rho(\\xi(\\cdot, \\chi^*)) = \\operatorname{ord}_{1 - \\rho}(\\xi(\\cdot, \\overline{\\chi^*}))$を得る。

次に$\\Omega := \\{0 < \\operatorname{Re}(s) < 1\\}$上で正則関数$g(s) := \\xi(s, \\chi^*)$と$g^\\#(s) := \\overline{g(\\overline{s})}$をとると、<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->より$\\xi(s, \\overline{\\chi^*}) = g^\\#(s)$が$\\Omega$上で成り立つ。$\\rho$の近傍で$g(s) = (s - \\rho)^m h(s)$（$m = \\operatorname{ord}_\\rho(g),\\ h(\\rho) \\ne 0$）と因数分解すれば、$\\overline{\\rho}$の十分小さい近傍で

$$
g^\\#(s) = \\overline{g(\\overline{s})} = (s - \\overline{\\rho})^m h^\\#(s)
$$

（$h^\\#(s) := \\overline{h(\\overline{s})}$はその近傍で正則かつ$h^\\#(\\overline{\\rho}) = \\overline{h(\\rho)} \\ne 0$）となるから、第$2$の等式$\\operatorname{ord}_{\\overline{\\rho}}(\\xi(\\cdot, \\overline{\\chi^*})) = m = \\operatorname{ord}_\\rho(\\xi(\\cdot, \\chi^*))$を得る。

ここまでで$s \\mapsto 1 - s$と$s \\mapsto \\overline{s}$がともに共役指標$\\overline{\\chi^*}$側の位数を保つことが示された。最後にこの第$2$の等式を共役指標$\\overline{\\chi^*}$と点$1 - \\rho \\in \\Omega$に適用すれば、$\\overline{\\overline{\\chi^*}} = \\chi^*$かつ$\\overline{1 - \\rho} = 1 - \\overline{\\rho}$より$\\operatorname{ord}_{1 - \\rho}(\\xi(\\cdot, \\overline{\\chi^*})) = \\operatorname{ord}_{1 - \\overline{\\rho}}(\\xi(\\cdot, \\chi^*))$も従い、ステップ3-1の位数一致と合わせて主張の等式がすべて完結する。$\\blacksquare$

ここで非実指標に対する零点対称性の落とし穴を確かめておこう<!--mn:mn-50-2-->。$\\zeta(s)$では指標が実（常に$1$）なので、$\\rho$が零点なら$\\overline{\\rho}$も$1 - \\rho$も同じ$\\zeta(s)$の零点であった。しかし$\\overline{\\chi^*} \\ne \\chi^*$である非実指標（たとえば法$5$の$\\eta \\bmod 5,\\ \\eta(2) = i$）では、$s \\mapsto \\overline{s}$も$s \\mapsto 1 - s$も単独では共役指標$L(s, \\overline{\\chi^*})$の零点へ移ってしまう。

::: margin mn-50-2 | 非実指標の零点配置の落とし穴 | 非実指標に対する零点対称性の落とし穴
非実指標$\\chi^*$では、複素共役の関係$\\overline{L(s, \\chi^*)} = L(\\overline{s}, \\overline{\\chi^*})$が$\\rho$の複素共役$\\overline{\\rho}$を別の関数$L(s, \\overline{\\chi^*})$の零点へ移すため、この変換だけでは同じ$L(s, \\chi^*)$内の実軸に関する零点対称性を結論できません（関数等式による$s \\mapsto 1 - s$の単独適用も同様です）。両者を合成することで、$1 - \\overline{\\rho}$を同じ$L(s, \\chi^*)$の中で対応づける臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$の対称性が得られます。
:::

これら$2$つの反転を合成した鏡像写像

$$
\\rho = \\beta + i\\gamma \\longmapsto 1 - \\overline{\\rho} = (1 - \\beta) + i\\gamma
$$

だけが、虚部$\\gamma$を保ったまま実部を$\\beta$から$1 - \\beta$へ折り返し、**同じ関数$L(s, \\chi^*)$自身の中**に臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$対称の相棒を作る。なお実軸の開区間$(0, 1)$上に実零点が存在しないことを、この段階では仮定しない。

---

<a id="sec-50-2"></a>
## §50.2 ディリクレGRHの定式化と右半平面無零点条件の同値性

::: prereq
### リーマンゼータ関数の非自明零点とリーマン予想 | <!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->
$\\zeta(s)$の非自明零点がすべて$\\operatorname{Re}(\\rho) = \\frac{1}{2}$を満たすというリーマン予想の定式化。

### 一般のディリクレ$L$関数の全域接続と零点配置 | <!--ref:dirichlet-grh#prop-50-1|§{n}.1 命題 {n}.1-->[§50.1 命題 50.1](#prop-50-1)<!--/ref-->
有限オイラー因子による虚軸上の追加零点、原始指標における自明な零点の単純性、および臨界帯$0 < \\operatorname{Re}(\\rho) < 1$における鏡像対称性$\\rho \\leftrightarrow 1 - \\overline{\\rho}$。
:::

<!--ref:dirichlet-grh#prop-50-1|§{n}.1 命題 {n}.1-->[§50.1 命題 50.1](#prop-50-1)<!--/ref-->を手にすれば、一般のディリクレ$L$関数に対する**非自明零点**を迷いなく切り分けられる。先ほどの例で見えた通り、法$q' = 12$の誘導指標では虚軸$\\operatorname{Re}(s) = 0$上に$s = -\\frac{i\\pi(2k + 1)}{\\log 2}$が並び、法$q' = 6$の主指標では原点$s = 0$が零点になる。もし「負の整数でない零点」といった雑な切り方をすると、これらの誘導因子から来る虚軸上の零点まで混ざってしまう。これに対し条件**$\\operatorname{Re}(\\rho) > 0$**を課せば、原始指標の自明な零点も有限オイラー因子の追加零点もすべて$\\operatorname{Re}(s) \\le 0$に属するため一括で除外され、<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](#prop-50-1)<!--/ref--> (2), (3)によって$0 < \\operatorname{Re}(\\rho) < 1$の零点だけがちょうど抜き出される。

<a id="def-50-1"></a>
> **定義 50.1（ディリクレ$L$関数の非自明零点と一般化リーマン予想）**
> 1. 任意の正整数$q' \\in \\mathbb{N}$とディリクレ指標$\\chi \\bmod q'$に対し、$\\operatorname{Re}(\\rho) > 0$（<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](#prop-50-1)<!--/ref-->より$0 < \\operatorname{Re}(\\rho) < 1$と同値）を満たす$L(s, \\chi)$の零点$\\rho$を$L(s, \\chi)$の**非自明零点**（nontrivial zero）という。
> 2. すべての正整数$q' \\in \\mathbb{N}$、すべてのディリクレ指標$\\chi \\bmod q'$、および$L(s, \\chi)$のすべての非自明零点$\\rho$に対して
>
>    $$
>    \\operatorname{Re}(\\rho) = \\frac{1}{2}
>    $$
>
>    が成り立つという命題を、**ディリクレ$L$関数に対する一般化リーマン予想**（Generalized Riemann Hypothesis, 略称 GRH）という。とくに$q' = 1$（$L(s, \\chi_{0, 1}) = \\zeta(s)$）の場合が、<!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->のリーマン予想（RH）に一致する。

現代数学ではデデキントゼータ関数や保型$L$関数を含むさらに広い族に対してGRHを語ることもあるが、本書（および[\`[Alp26]\`](../references/bibliography.md#bib-alp26)・[\`[Ser26]\`](../references/bibliography.md#bib-ser26)）が対象とするのは<!--ref:dirichlet-grh#def-50-1|定義 {n}.1-->[定義 50.1](#def-50-1)<!--/ref-->のディリクレ$L$関数全体に対するGRH（その特別な場合としてRHを含む）である。

続いて、等式$\\operatorname{Re}(\\rho) = \\frac{1}{2}$を片側からの無零点性へ言い換えよう。なぜ$s = \\frac{1}{2} + it$の左側の零点（たとえば仮の零点$\\rho = \\frac{1}{4} + i\\gamma$）を別個に排除しなくてよいのだろうか。それは<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](#prop-50-1)<!--/ref--> (3)で得た鏡像対称性$1 - \\overline{\\rho} = \\frac{3}{4} + i\\gamma$が、非実指標でも**同じ原始指標の$L$関数$L(s, \\chi^*)$の中**で臨界線の右側へ折り返してくれるからである。さらに、もし臨界線より右側に非自明零点の候補$\\rho_0$（$\\frac{1}{2} < \\operatorname{Re}(\\rho_0) < 1$、たとえば上の$\\frac{3}{4} + i\\gamma$）が$1$つでもあれば、$\\frac{1}{2}$と$\\operatorname{Re}(\\rho_0)$の中点$\\beta := \\frac{1}{2}\\bigl(\\frac{1}{2} + \\operatorname{Re}(\\rho_0)\\bigr)$（上の例なら$\\beta = \\frac{5}{8}$）をとることで、必ず$\\frac{1}{2} < \\beta < \\operatorname{Re}(\\rho_0) < 1$を満たす閾値$\\beta \\in (\\frac{1}{2}, 1)$を間に挟める。したがって、各$\\beta \\in (\\frac{1}{2}, 1)$ごとに開半平面$\\operatorname{Re}(s) > \\beta$の零点を排除できれば、臨界線から外れた候補零点は$1$つも残らない。主指標の極$s = 1$だけは零点ではなく除外する必要があるため、次の$4$条件の同値性を確立しておく。

<a id="thm-50-1"></a>
> **定理 50.1（ディリクレGRHの同値条件と原始指標・無零点半平面への帰着）**
> 次の$4$つの命題は互いに同値である。
>
> 1. ディリクレ$L$関数に対する一般化リーマン予想（<!--ref:dirichlet-grh#def-50-1|定義 {n}.1-->[定義 50.1](#def-50-1)<!--/ref-->）が成り立つ。
> 2. すべての正整数$f \\in \\mathbb{N}$とすべての**原始**ディリクレ指標$\\chi^* \\bmod f$に対し、$L(s, \\chi^*)$のすべての非自明零点$\\rho$は$\\operatorname{Re}(\\rho) = \\frac{1}{2}$を満たす。
> 3. すべての$q' \\in \\mathbb{N}$、すべての$\\chi \\bmod q'$、および$\\operatorname{Re}(s) > \\frac{1}{2}$かつ$s \\ne 1$を満たすすべての$s \\in \\mathbb{C}$に対し、$L(s, \\chi) \\ne 0$が成り立つ。
> 4. すべての実数$\\beta \\in (\\frac{1}{2}, 1)$ごとに、すべての$q' \\in \\mathbb{N}$、すべての$\\chi \\bmod q'$、および$\\operatorname{Re}(s) > \\beta$かつ$s \\ne 1$を満たすすべての$s \\in \\mathbb{C}$に対し、$L(s, \\chi) \\ne 0$が成り立つ。

**証明.**

**(1) $\\implies$ (2)**
原始指標は一般のディリクレ指標の一部であるから直ちに従う。

**(2) $\\implies$ (3)**
任意の$q' \\in \\mathbb{N}$、$\\chi \\bmod q'$、および$\\operatorname{Re}(s) > \\frac{1}{2}$（$s \\ne 1$）をとる。$L(s, \\chi) = 0$と仮定し、$\\chi$を誘導する導手$f \\mid q'$の原始指標$\\chi^* \\bmod f$へ移すと、<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](#prop-50-1)<!--/ref--> (3)より$L(s, \\chi^*) = 0$となって$s$は$L(s, \\chi^*)$の非自明零点になる。仮定(2)から$\\operatorname{Re}(s) = \\frac{1}{2}$となり、$\\operatorname{Re}(s) > \\frac{1}{2}$に矛盾する。

**(3) $\\implies$ (4)**
任意の$\\beta \\in (\\frac{1}{2}, 1)$をとる。$\\operatorname{Re}(s) > \\beta$かつ$s \\ne 1$ならば$\\operatorname{Re}(s) > \\frac{1}{2}$かつ$s \\ne 1$であるから、(3)より$L(s, \\chi) \\ne 0$が成り立つ。

**(4) $\\implies$ (1)**
任意の$q' \\in \\mathbb{N}$、$\\chi \\bmod q'$、および$L(s, \\chi)$の非自明零点$\\rho$をとる。<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](#prop-50-1)<!--/ref--> (3)より$0 < \\operatorname{Re}(\\rho) < 1$、かつ誘導元の原始指標$\\chi^* \\bmod f$でも$L(\\rho, \\chi^*) = 0$である。

もし$\\operatorname{Re}(\\rho) > \\frac{1}{2}$ならば$\\beta := \\frac{1}{2}\\bigl(\\frac{1}{2} + \\operatorname{Re}(\\rho)\\bigr) \\in (\\frac{1}{2}, 1)$が(4)に反する。他方$\\operatorname{Re}(\\rho) < \\frac{1}{2}$ならば、同命題(3)より$1 - \\overline{\\rho}$も$L(s, \\chi^*)$の零点かつ$\\operatorname{Re}(1 - \\overline{\\rho}) = 1 - \\operatorname{Re}(\\rho) > \\frac{1}{2}$となるため、再び$\\beta := \\frac{1}{2}\\bigl(\\frac{1}{2} + 1 - \\operatorname{Re}(\\rho)\\bigr) \\in (\\frac{1}{2}, 1)$が(4)に反する。よって$\\operatorname{Re}(\\rho) = \\frac{1}{2}$である。$\\blacksquare$

冒頭の例に戻って、いま確立した帰着の意味を確かめよう。法$q' = 12$の誘導指標$L(s, \\chi_{0, 12}\\chi_3) = L(s, \\chi_3)(1 + 2^{-s})$で虚軸上に無数の零点が加わっても、法$q' = 5$の非実指標$\\eta$で複素共役をとると$\\overline{\\eta}$へ移ってしまっても、<!--ref:dirichlet-grh#thm-50-1|定理 {n}.1-->[定理 50.1](#thm-50-1)<!--/ref-->により、調べるべき条件は各$\\beta \\in (\\frac{1}{2}, 1)$に対する右半平面$\\operatorname{Re}(s) > \\beta$（$s \\ne 1$）の無零点性へ絞られた。さらに調べたい対象法$q'$に対し、$q' \\mid q_0$を満たすより大きな補助法$q_0$をとって「法$q_0$のすべての指標$\\psi \\bmod q_0$が$\\operatorname{Re}(s) > \\beta$（$s \\ne 1$）で零点をもたない」と示せれば、各$\\chi \\bmod q'$を誘導した$\\psi := \\chi_{0, q_0}\\chi$は$\\chi$と同じ原始指標$\\chi^*$を共有するため、<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](#prop-50-1)<!--/ref--> (3)から元の法$q'$での$L(s, \\chi) \\ne 0$（$\\operatorname{Re}(s) > \\beta,\\ s \\ne 1$）へ直ちに引き戻せる。

ただし、**本章で証明したのはあくまでこの同値性と補助法$q_0$への帰着であり、半平面$\\operatorname{Re}(s) > \\beta$（$s \\ne 1$）に零点がないこと自体は次章以降で証明すべき課題として残っている**。もし対象法$q'$の倍数$q_0$についてすべての$\\beta \\in (\\frac{1}{2}, 1)$でこの無零点性を実際に示せれば、<!--ref:dirichlet-grh#thm-50-1|定理 {n}.1-->[定理 50.1](#thm-50-1)<!--/ref-->の$(4) \\implies (1)$と同じ鏡像対称性の議論によって法$q'$の全指標の非自明零点が$\\operatorname{Re}(\\rho) = \\frac{1}{2}$に定まる（とくに$q' = 1$で$\\zeta(s)$のリーマン予想が、すべての$q' \\in \\mathbb{N}$で<!--ref:dirichlet-grh#def-50-1|定義 {n}.1-->[定義 50.1](#def-50-1)<!--/ref-->のディリクレGRHが従う）。その帰結が得られたときには、<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->・<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->以来の素数の誤差や算術級数の分布に現れる個々の非自明零点について、べき$x^\\rho$の大きさがすべて$\\lvert x^\\rho\\rvert = \\sqrt{x}$に揃う。もっとも、個々の零点の波の大きさが$\\lvert x^\\rho\\rvert = \\sqrt{x}$に揃うことと、係数$1/\\rho$を伴う無限個の零点にわたる総和の収束や相殺まで制御して素数計数の誤差を確定することは別の段階であり、両者は明確に区別しておかなければならない。

では、残された無零点性$L(s, \\psi) \\ne 0$（$\\operatorname{Re}(s) > \\beta,\\ s \\ne 1$）を素数冪和の評価から導くには、次に何を乗り越える必要があるだろうか。<!--ch:landau-positivity..smoothed-reduction-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の$\\zeta(s)$の片側帰着では、実軸上の区間$(0, 1)$に$\\zeta(\\sigma) < 0$という無零点の知識がすでにあった。これに対し、一般のディリクレ指標$\\psi \\bmod q_0$では実区間$(\\beta, 1)$上に$L(s, \\psi)$の実零点がないこと（とくに実指標で$s = 1$の近くに実零点が潜む可能性を含め）を最初から仮定できない。もし$L(s, \\psi)$が$(\\beta, 1)$上に実零点をもてば対数微分を通じた残差のメリン変換に実軸上の極（実極）が現れうるが、それでも素数冪和の片側上界だけからその実極と臨界帯の複素零点の双方を同時に排除するには、どんなひねった和と残差を組めばよいのだろうか。この問いに答えるのが次章（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）の課題である。

---

<a id="sec-50-3"></a>
## §50.3 演習問題

---

<a id="col-50-01"></a>
::: info 章末余白コラム：非実オイラー因子の上下非対称性と法$5$の$4$指標積
<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](#prop-50-1)<!--/ref--> (1), (3)で見た「複素共役$s \\mapsto \\overline{s}$だけでは共役指標へ移ってしまい、同じ$L$関数内の実軸対称性が従わない」という仕組みは、虚軸上に零点をもつ$1$つの素数$p$の有限オイラー因子を見ると手で確かめられる（以下は虚軸$\\operatorname{Re}(s) = 0$上の有限因子の例であり、これだけで臨界帯$0 < \\operatorname{Re}(s) < 1$の非自明零点の非対称性を立証するものではない）。法$5$の非実原始指標$\\eta \\bmod 5$（$\\eta(2) = i$）に対し、誘導時に現れる素数$p = 2$のオイラー因子（の逆数）$f_2(s) := 1 - i\\,2^{-s}$へ虚軸上の共役$2$点$s_\\pm := \\pm\\frac{i\\pi}{2\\log 2}$を代入してみよう。

上側の点$s_+ = \\frac{i\\pi}{2\\log 2}$では$2^{-s_+} = e^{-i\\pi/2} = -i$となるため$f_2(s_+) = 1 - i(-i) = 0$と零になる一方、下側の点$s_- = -\\frac{i\\pi}{2\\log 2}$では$2^{-s_-} = e^{i\\pi/2} = +i$となるため$f_2(s_-) = 1 - i(i) = 2 \\ne 0$となる。つまり$\\eta$の係数が虚数$i$を含むせいで、$1$つの素数因子だけを見ても上半分と下半分の零点配置がずれる。ここで共役指標$\\overline{\\eta}$の因子$\\overline{f_2}(s) = 1 + i\\,2^{-s}$を掛けると

$$
(1 - i\\,2^{-s})(1 + i\\,2^{-s}) = 1 + 4^{-s}
$$

と実係数の式に戻り、$s_+$と$s_-$が揃って零点になる対称性が回復する。

さらに$\\operatorname{Re}(s) > 1$で法$5$の全$4$指標（主指標$\\chi_{0,5}$、実二次指標$\\chi_5$、非実指標$\\eta$と$\\overline{\\eta}$）の$L$関数をすべて掛け合わせ、素数$p \\ne 5$ごとの局所積を計算してみると面白い模様が現れる。$5$を法とする剰余$p \\bmod 5$によって、$4$つの指標の値は$p \\equiv 1$で$(1, 1, 1, 1)$、$p \\equiv 4$で$(1, 1, -1, -1)$、$p \\equiv 2, 3$で$(1, -1, \\pm i, \\mp i)$と巡回するため、多項式$(1 - X)(1 + X)(1 - iX)(1 + iX) = 1 - X^4$および$(1 - X)^2(1 + X)^2 = (1 - X^2)^2$から、$p \\ne 5$のオイラー因子は次のように$3$通りへ束ねられる：

$$
\\prod_{\\psi \\bmod 5} \\frac{1}{1 - \\psi(p)p^{-s}} =
\\begin{cases}
(1 - p^{-s})^{-4} & (p \\equiv 1 \\pmod 5), \\\\
(1 - p^{-2s})^{-2} & (p \\equiv 4 \\pmod 5), \\\\
(1 - p^{-4s})^{-1} & (p \\equiv 2, 3 \\pmod 5).
\\end{cases}
$$

たとえば$p = 2, 3$の局所因子は$(1 - 2^{-4s})^{-1}(1 - 3^{-4s})^{-1}$となるため、積$\\prod_{\\psi \\bmod 5} L(s, \\psi)$をディリクレ級数$\\sum_{n=1}^\\infty a_n n^{-s}$へ展開すると、$a_n \\ne 0$となる$n$に素数$2, 3$が現れる指数はいずれも$4$の倍数に限られる（$2, 3$単独の冪なら$2^4 = 16$や$3^4 = 81$などだが、$11 \\cdot 2^4$のような項も現れるため$n$全体が$4$乗数に限るわけではない）。この$p \\ne 5$における局所因子の比較は、後の<!--ch:cm-fields-inert-primes..dedekind-hecke-->[第55章](./ch55-cm-fields-and-inert-primes.md)〜[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->で出会う円分体$\\mathbb{Q}(e(1/5))$における$p \\ne 5$の素数分解法則（完全分解・$2$個への分解・不活性）の解析的な顔である。
:::
`,e=`# 第<!--chnum:dirichlet-grh-->50<!--/chnum-->章 演習問題

<a id="exr-50-1"></a>
### 問題 50.1（計算・証明｜★★☆）
ディリクレ$L$関数の非原始指標による追加零点と非実原始指標の零点対称性について、次の各問に答えよ。

1. 法$5$の非実原始指標$\\eta \\bmod 5$（$\\eta(2) = i,\\ \\eta(-1) = \\eta(4) = -1$）から誘導される法$30$の非原始ディリクレ指標$\\chi(n) := \\chi_{0, 30}(n)\\eta(n)$を考える。閉半平面$\\operatorname{Re}(s) \\le 0$における$L(s, \\chi)$のすべての零点の位置を求めよ。さらに、算術の基本定理（<!--ref:arithmetic-abel#thm-2-1|第{n}章 §{n}.1 定理 {n}.1-->[第2章 §2.1 定理 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->）を用いて、有限オイラー因子から生じる虚軸上の零点が互いに重ならずすべて単純零点であることを証明せよ。続けて、誘導先の法を変えたときの零点と原点$s = 0$での位数の違いを比較するため、同じ$\\eta$を法$25$へ誘導した$\\chi^{(25)} := \\chi_{0, 25}\\eta$、ならびに実偶原始指標$\\chi_5 := \\eta^2 \\bmod 5$（パリティ$\\mathfrak{a} = 0$）を法$15$および法$55$へ誘導した$\\psi^{(15)} := \\chi_{0, 15}\\chi_5$・$\\psi^{(55)} := \\chi_{0, 55}\\chi_5$について、$\\operatorname{Re}(s) \\le 0$上の零点と原点における位数$\\operatorname{ord}_0$をそれぞれ決定せよ。
2. 導手$f > 1$の非実原始指標$\\chi^* \\bmod f$に対し、$\\rho = \\beta + i\\gamma$（$0 < \\beta < 1$）が$L(s, \\chi^*)$の重複度$m \\in \\mathbb{N}$の零点であるとする。<!--ref:twisted-theta-functional-eq#def-49-2|第{n}章 §{n}.3 定義 {n}.2-->[第49章 §49.3 定義 49.2](../chapters/ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-2)<!--/ref-->の完備化関数$\\xi(s, \\chi^*)$の定義、$\\Gamma$関数の正則性・無零点性（<!--ref:gamma-function#thm-12-1|第{n}章 §{n}.1 定理 {n}.1-->[第12章 §12.1 定理 12.1](../chapters/ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|§{n}.2 定理 {n}.2-->[§12.2 定理 12.2](../chapters/ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）と局所位数の一致（<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](../chapters/ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）、および<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 §{n}.3 定理 {n}.1-->[第49章 §49.3 定理 49.1](../chapters/ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->の関数等式と複素共役対称性を用いて、$1 - \\overline{\\rho} = (1 - \\beta) + i\\gamma$も同じ$L(s, \\chi^*)$の重複度$m$の零点となることを証明せよ。さらに、積$L(s, \\chi^*)L(s, \\overline{\\chi^*})$の臨界帯における$4$点集合$\\{\\rho, 1 - \\overline{\\rho}, \\overline{\\rho}, 1 - \\rho\\}$の相異なる点の個数を、$\\beta = \\frac{1}{2}$か否かおよび$\\gamma = 0$か否かで場合分けして決定せよ。

::: details ヒント
1. $30 = 2 \\cdot 3 \\cdot 5$より$\\eta(2)$と$\\eta(3)$の値を求め、<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](../chapters/ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->の有限因子関係式とパリティ$\\mathfrak{a} = 1$を適用します。$p = 2$と$p = 3$の零点の一致は$2^b = 3^a$の形に帰着します。法$25, 15, 55$の比較では、法を割り切る素因数の集合が増えたか否かと$\\chi_5(3), \\chi_5(11)$の符号、さらに偶指標での$L(0, \\chi_5) = 0$（単純零点）を確かめます。
2. $\\Gamma$因子と指数因子の正則性・無零点性から$\\xi(s, \\chi^*)$と$L(s, \\chi^*)$の零点位数が一致することを確かめます。複素共役対称性の微分では整関数$f^\\#(s) := \\overline{\\xi(\\overline{s}, \\chi^*)}$を用いると扱いやすくなります。
:::

::: details 解答
1. 定義$\\eta(2) = i$と周期性・完全乗法性および$-1 \\equiv 4 \\equiv 2^2 \\pmod 5$より$\\eta(-1) = \\eta(4) = \\eta(2)^2 = i^2 = -1 = (-1)^1$であるから、導手$f = 5 > 1$の原始指標$\\eta$のパリティ（<!--ref:twisted-theta-functional-eq#def-49-1|第{n}章 §{n}.1 定義 {n}.1-->[第49章 §49.1 定義 49.1](../chapters/ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-1)<!--/ref-->）は$\\mathfrak{a} = 1$である。$2 \\cdot 3 = 6 \\equiv 1 \\pmod 5$より$\\eta(2)\\eta(3) = \\eta(1) = 1$ゆえ、$\\eta(3) = i^{-1} = -i$である。

   法$q' = 30 = 2 \\cdot 3 \\cdot 5$を割り切り$f = 5$を割らない素数は$p = 2, 3$の$2$つである。<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](../chapters/ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (1)の有限因子関係式は$\\mathbb{C}$全域で

   $$
   L(s, \\chi) = L(s, \\eta)\\bigl(1 - i\\,2^{-s}\\bigr)\\bigl(1 + i\\,3^{-s}\\bigr)
   $$

   となる。$3$つの因子はいずれも整関数ゆえ、$\\operatorname{Re}(s) \\le 0$における$L(s, \\chi)$の零点は各因子の零点の和集合である。

   まず$L(s, \\eta)$について、<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](../chapters/ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (2)（$f = 5 > 1,\\ \\mathfrak{a} = 1$）より、$\\operatorname{Re}(s) \\le 0$の零点は負の奇整数

   $$
   s = -2m - 1 \\qquad (m \\in \\mathbb{Z}_{\\ge 0})
   $$

   （$-1, -3, -5, \\dots$）という単純零点のみであり、$L(0, \\eta) \\ne 0$を含め虚軸$\\operatorname{Re}(s) = 0$上に零点をもたない。

   次に有限因子$f_2(s) := 1 - i\\,2^{-s}$および$f_3(s) := 1 + i\\,3^{-s}$の零点を求める。複素指数関数$e^z = 1 \\iff z \\in 2\\pi i\\mathbb{Z}$（<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->）より、整数$k, \\ell \\in \\mathbb{Z}$を用いて

   $$
   \\begin{aligned}
   1 - i\\,2^{-s} = 0
   &\\iff 2^{-s} = -i = e^{-i\\pi/2} \\\\
   &\\iff -s\\log 2 = -\\frac{i\\pi}{2} + 2\\pi i k \\\\
   &\\iff s = \\frac{i\\pi(1 - 4k)}{2\\log 2}, \\\\
   1 + i\\,3^{-s} = 0
   &\\iff 3^{-s} = i = e^{i\\pi/2} \\\\
   &\\iff -s\\log 3 = \\frac{i\\pi}{2} + 2\\pi i \\ell \\\\
   &\\iff s = -\\frac{i\\pi(4\\ell + 1)}{2\\log 3}
   \\end{aligned}
   $$

   となる。添字を$m = -k \\in \\mathbb{Z}$、$n = -\\ell \\in \\mathbb{Z}$と置き直せば、それぞれ

   $$
   \\begin{aligned}
   s &= \\frac{i\\pi(4m + 1)}{2\\log 2} \\qquad (m \\in \\mathbb{Z}), \\\\
   s &= \\frac{i\\pi(4n - 1)}{2\\log 3} \\qquad (n \\in \\mathbb{Z})
   \\end{aligned}
   $$

   と表され、いずれも虚軸$\\operatorname{Re}(s) = 0$上にあって$L(s, \\eta)$の零点$-2m - 1$と交わらない。

   もしある$m, n \\in \\mathbb{Z}$で$\\frac{i\\pi(4m + 1)}{2\\log 2} = \\frac{i\\pi(4n - 1)}{2\\log 3}$となれば、$(4m + 1)\\log 3 = (4n - 1)\\log 2$が成り立つ。$4m + 1 \\ne 0$かつ$4n - 1 \\ne 0$で$\\log 2, \\log 3 > 0$ゆえ両因数は同符号であり、正なら$a := 4m + 1,\\ b := 4n - 1$、負なら$a := -(4m + 1),\\ b := -(4n - 1)$とおくと$a, b \\in \\mathbb{N}$に対して$3^a = 2^b$となる。これは算術の基本定理（<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->）に反するから、$f_2$と$f_3$の零点集合は交わらない。

   さらに$f_2(s_0) = 0$の点で$f_2'(s_0) = i(\\log 2)2^{-s_0} = \\log 2 \\ne 0$、$f_3(s_1) = 0$の点で$f_3'(s_1) = -i(\\log 3)3^{-s_1} = \\log 3 \\ne 0$であり、他方の因子と$L(s, \\eta)$はその点で正則かつ非零である。また$s = 0$では$f_2(0)f_3(0) = (1 - i)(1 + i) = 2 \\ne 0$かつ$L(0, \\eta) \\ne 0$ゆえ$\\operatorname{ord}_0\\bigl(L(\\cdot, \\chi)\\bigr) = 0$である。よって$\\operatorname{Re}(s) \\le 0$上の$L(s, \\chi)$の零点はすべて互いに異なる単純零点である。

   続いて誘導先の法を変えた$3$つの指標を調べる。

   - **$\\chi^{(25)} = \\chi_{0, 25}\\eta$（法$25 = 5^2$）**：$p \\mid 25$かつ$p \\nmid 5$となる素数は存在しないため有限積は空積$1$であり、$\\mathbb{C}$全域で$L(s, \\chi^{(25)}) = L(s, \\eta)$が成り立つ。よって$\\operatorname{Re}(s) \\le 0$の零点は$-2m - 1$（$m \\in \\mathbb{Z}_{\\ge 0}$、すべて単純零点）のみで虚軸上に零点はなく、$\\operatorname{ord}_0\\bigl(L(\\cdot, \\chi^{(25)})\\bigr) = 0$である。
   - **$\\psi^{(15)} = \\chi_{0, 15}\\chi_5$（法$15 = 3 \\cdot 5$）**：$\\chi_5 = \\eta^2 \\bmod 5$は$\\chi_5(1) = \\chi_5(4) = +1,\\ \\chi_5(2) = \\chi_5(3) = -1$となる導手$f = 5$の原始偶指標（パリティ$\\mathfrak{a} = 0$）である。$p \\mid 15$かつ$p \\nmid 5$なる素数は$p = 3$のみゆえ
     $$
     L(s, \\psi^{(15)}) = L(s, \\chi_5)(1 + 3^{-s})
     $$
     となる。<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](../chapters/ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (2)より$L(s, \\chi_5)$の$\\operatorname{Re}(s) \\le 0$の零点は$s = -2m$（$m \\in \\mathbb{Z}_{\\ge 0}$、とくに$s = 0$を含む）という単純零点であり、有限因子$1 + 3^{-s}$の零点は$s = \\frac{i\\pi(2k + 1)}{\\log 3}$（$k \\in \\mathbb{Z}$）である。$s = 0$では$1 + 3^0 = 2 \\ne 0$のため重なりは起きず、$\\operatorname{ord}_0\\bigl(L(\\cdot, \\psi^{(15)})\\bigr) = 1$（すべて単純零点）となる。
   - **$\\psi^{(55)} = \\chi_{0, 55}\\chi_5$（法$55 = 5 \\cdot 11$）**：$p \\mid 55$かつ$p \\nmid 5$なる素数は$p = 11$のみであり、$11 \\equiv 1 \\pmod 5$ゆえ$\\chi_5(11) = +1$である。したがって
     $$
     L(s, \\psi^{(55)}) = L(s, \\chi_5)(1 - 11^{-s})
     $$
     となり、有限因子$1 - 11^{-s}$の零点$s = \\frac{2\\pi i k}{\\log 11}$（$k \\in \\mathbb{Z}$）のうち$k = 0$の$s = 0$が$L(s, \\chi_5)$の単純零点$s = 0$と一致する。ゆえに$\\operatorname{Re}(s) \\le 0$の零点集合は$\\{-2m : m \\in \\mathbb{Z}_{\\ge 0}\\} \\cup \\{\\frac{2\\pi i k}{\\log 11} : k \\in \\mathbb{Z}\\}$であり、$s = 0$だけは重複度$\\operatorname{ord}_0\\bigl(L(\\cdot, \\psi^{(55)})\\bigr) = 1 + 1 = 2$（$2$位零点）、他の零点はすべて単純零点となる。

2. $0 < \\operatorname{Re}(\\rho) < 1$より$\\frac{\\rho + \\mathfrak{a}}{2}$と$\\frac{1 - \\rho + \\mathfrak{a}}{2}$はともに実部が正であるため、<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](../chapters/ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|定理 {n}.2-->[定理 12.2](../chapters/ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->により$\\Gamma\\bigl(\\frac{s + \\mathfrak{a}}{2}\\bigr)$は$\\rho, 1 - \\rho, \\overline{\\rho}, 1 - \\overline{\\rho}$の近傍で正則かつ非零である。指数因子$(f/\\pi)^{(s + \\mathfrak{a})/2}$も至る所正則かつ非零ゆえ、<!--ref:twisted-theta-functional-eq#def-49-2|第{n}章 定義 {n}.2-->[第49章 定義 49.2](../chapters/ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-2)<!--/ref-->および<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](../chapters/ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->から、これら$4$点における$\\xi(s, \\chi^*)$・$\\xi(s, \\overline{\\chi^*})$の零点位数はそれぞれ$L(s, \\chi^*)$・$L(s, \\overline{\\chi^*})$の零点位数と一致する。

   仮定より$\\operatorname{ord}_\\rho\\bigl(\\xi(\\cdot, \\chi^*)\\bigr) = m$であり、$0 \\le k < m$で$\\xi^{(k)}(\\rho, \\chi^*) = 0$、かつ$\\xi^{(m)}(\\rho, \\chi^*) \\ne 0$である（<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](../chapters/ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）。そこで整関数$f(s) := \\xi(s, \\chi^*)$に対し$f^\\#(s) := \\overline{f(\\overline{s})}$を定めると、<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](../chapters/ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->の共役対称性より$\\xi(s, \\overline{\\chi^*}) = f^\\#(s)$が$\\mathbb{C}$全域で成り立つ。複素微分の定義から帰納的に$(f^\\#)^{(k)}(s) = \\overline{f^{(k)}(\\overline{s})}$となるため、$s = \\overline{\\rho}$を代入すれば$\\operatorname{ord}_{\\overline{\\rho}}\\bigl(\\xi(\\cdot, \\overline{\\chi^*})\\bigr) = m$を得る。

   次に同定理の関数等式$\\xi(s, \\overline{\\chi^*}) = \\varepsilon(\\overline{\\chi^*})\\xi(1 - s, \\chi^*)$（$\\lvert\\varepsilon(\\overline{\\chi^*})\\rvert = 1 \\ne 0$）を$k$回微分すると、

   $$
   \\xi^{(k)}(s, \\overline{\\chi^*}) = (-1)^k \\varepsilon(\\overline{\\chi^*})\\,\\xi^{(k)}(1 - s, \\chi^*)
   $$

   となる。これに$s = \\overline{\\rho}$を代入すれば$0 \\le k < m$で$\\xi^{(k)}(1 - \\overline{\\rho}, \\chi^*) = 0$かつ$\\xi^{(m)}(1 - \\overline{\\rho}, \\chi^*) \\ne 0$となり、$1 - \\overline{\\rho}$は同じ$L(s, \\chi^*)$の重複度$m$の零点である（同様に$\\xi(s, \\chi^*) = \\varepsilon(\\chi^*)\\xi(1 - s, \\overline{\\chi^*})$から$1 - \\rho$も$L(s, \\overline{\\chi^*})$の重複度$m$の零点になる）。

   最後に$\\rho = \\beta + i\\gamma$（$0 < \\beta < 1$）に対し、$S := \\{\\rho, 1 - \\overline{\\rho}, \\overline{\\rho}, 1 - \\rho\\}$は

   $$
   S = \\bigl\\{x + iy : x \\in \\{\\beta, 1 - \\beta\\},\\ y \\in \\{\\gamma, -\\gamma\\}\\bigr\\}
   $$

   と直積の形で書けるため、相異なる点の個数は$\\#S = \\#\\{\\beta, 1 - \\beta\\}\\cdot\\#\\{\\gamma, -\\gamma\\}$となる。$\\beta = \\frac{1}{2} \\iff \\beta = 1 - \\beta$および$\\gamma = 0 \\iff \\gamma = -\\gamma$より、個数は次の表の通り分類される。

   | $\\beta$の条件 | $\\gamma$の条件 | $\\#\\{\\beta, 1 - \\beta\\}$ | $\\#\\{\\gamma, -\\gamma\\}$ | $\\#S$ | 備考 |
   | :--- | :--- | :--- | :--- | :--- | :--- |
   | $\\beta \\ne \\frac{1}{2}$ | $\\gamma \\ne 0$ | $2$ | $2$ | $4$ | $4$点すべて異なる |
   | $\\beta = \\frac{1}{2}$ | $\\gamma \\ne 0$ | $1$ | $2$ | $2$ | $1 - \\overline{\\rho} = \\rho,\\ 1 - \\rho = \\overline{\\rho}$ |
   | $\\beta \\ne \\frac{1}{2}$ | $\\gamma = 0$ | $2$ | $1$ | $2$ | $\\overline{\\rho} = \\rho,\\ 1 - \\overline{\\rho} = 1 - \\rho$ |
   | $\\beta = \\frac{1}{2}$ | $\\gamma = 0$ | $1$ | $1$ | $1$ | $4$点とも$\\frac{1}{2}$に一致 |

   （なお現時点では非実指標においても実零点$\\gamma = 0$の存在を理論上まだ除外していない）。$\\blacksquare$
:::
`,n={};export{n as figures,e as rawExerciseMarkdown,$ as rawMarkdown};
