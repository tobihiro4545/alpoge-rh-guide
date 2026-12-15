# 第<!--chnum:dirichlet-grh-->41<!--/chnum-->章 一般化リーマン予想（GRH）と二次ひねり素数和の片側帰着

**第V部「片側帰着とディリクレ$L$関数」**（<!--ch:landau-positivity..dirichlet-grh-->[第35章](./ch35-landau-positivity-and-oscillation.md)〜[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）の旅も、いよいよ最終章に到達した。ここまでの道のりを振り返ると、前半の<!--ch:landau-positivity..smoothed-reduction-->[第35章](./ch35-landau-positivity-and-oscillation.md)〜[第36章](./ch36-landau-theorem-and-smoothed-reduction.md)<!--/ch-->ではリーマンゼータ関数$\zeta(s)$に対し、ランダウの正値性定理を軸として素数冪和の片側上界から無零点性を引き出す仕組みを確立した。続く後半の<!--ch:dirichlet-characters..primes-in-progressions-->[第37章](./ch37-dirichlet-characters-and-l-functions.md)〜[第39章](./ch39-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->ではディリクレ指標$\chi$とディリクレ$L$関数$L(s, \chi)$の解析接続、および直線$\operatorname{Re}(s) = 1$上の無零点性を築き、前章（<!--ch:gauss-sums-functional-eq-->[第40章](./ch40-gauss-sums-and-functional-equation.md)<!--/ch-->）ではガウス和と原始指標に対する完備化関数$\xi(s, \chi)$の関数等式を完成させた。

では、これら$2$つの流れをどのように合流させれば、$\zeta(s)$のリーマン予想だけでなく、すべてのディリクレ$L$関数に対する**一般化リーマン予想**（Generalized Riemann Hypothesis, GRH）をも同時に「素数冪和の片側評価」へ帰着できるだろうか。

本書の主軸である**ルーク・サーナウ**（Luke Sernau）による短縮・再構成版[`[Ser26]`](../references/bibliography.md#bib-ser26)（および**マイケル・ルビンスタイン**による短縮版解説v1.5.15[`[Rub26]`](../references/bibliography.md#bib-rub26)）がとる戦略は、<!--ch:smoothed-reduction-->[第36章](./ch36-landau-theorem-and-smoothed-reduction.md)<!--/ch-->で扱った$\zeta(s)$単体の長い窓区間$[Y, Y^{3/2}]$における帰着とは異なる構造をもつ。そこでは、合同類$n \equiv 1 \pmod q$による絞り込みと、素数$d \equiv 7 \pmod 8$に付随する原始実奇指標$\chi_{-d}$による重み$(1 - \chi_{-d}(n))$を組み合わせた**二重フィルタ付き残差$R_q(x)$**を導入し、十分大きなすべての実数$x$における片側上界$R_q(x) \le x^{\beta - 1}$から、半平面$\operatorname{Re}(s) > \beta$での無零点性を導き出す。

本章の目的は$3$つの段階に分かれる。まず<!--ref:dirichlet-grh#sec-41-1|§{n}.1-->[§41.1](#sec-41-1)<!--/ref-->では、任意の法$q' \in \mathbb{N}$のディリクレ$L$関数について全域接続と零点配置を整理し、非原始指標に現れる虚軸上の追加零点と原始指標の零点対称性を確認したうえで、ディリクレ$L$関数に対する一般化リーマン予想を厳密に定式化する。次に<!--ref:dirichlet-grh#sec-41-2|§{n}.2-->[§41.2](#sec-41-2)<!--/ref-->では、二重フィルタ付き残差$R_q(x)$と対数微分結合$H(s)$を定義し、小さな素数冪での手計算を経てメリン型積分の表示式と留数公式を導く。

最後に<!--ref:dirichlet-grh#sec-41-3|§{n}.3-->[§41.3](#sec-41-3)<!--/ref-->では、二次ひねり族の同時非消滅定理を【引用】したうえで、実軸上の極における留数の符号判定と<!--ch:landau-positivity-->[第35章](./ch35-landau-positivity-and-oscillation.md)<!--/ch-->のメリン版ランダウ定理を組み合わせ、十分大きなすべての実数$x$における$R_{q_0}(x)$の片側上界からGRHとリーマン予想が従う帰着定理を証明する。実際に$R_{q_0}(x)$の上界を示す作業は<!--ch:number-fields..main-inequality-->[第42章](../outline.md#ch-number-fields)〜[第52章](../outline.md#ch-main-inequality)<!--/ch-->（とくに<!--ch:main-inequality-->[第52章](../outline.md#ch-main-inequality)<!--/ch-->）で担うが、本章で第V部の目標である「零点から素数和の片側評価への橋渡し」を閉じよう。

---

<a id="sec-41-1"></a>
## §41.1 ディリクレ$L$関数の臨界帯と一般化リーマン予想

::: prereq
### 一致の定理と有理型関数の零点・極の位数 | <!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->・<!--ref:argument-products#prop-9-1|命題 {n}.1-->[命題 9.1](./ch09-argument-principle-and-rouche.md#prop-9-1)<!--/ref-->
領域上で集積点をもつ集合上一致する正則・有理型関数の一致、および有理型関数の零点・極の局所因数分解と位数$\operatorname{ord}_a(f)$。

### $\Gamma(s)$の極と無零点性 | <!--ref:gamma-function#thm-11-1|第{n}章 §{n}.1 定理 {n}.1-->[第11章 §11.1 定理 11.1](./ch11-gamma-function-and-reflection.md#thm-11-1)<!--/ref-->・<!--ref:gamma-function#thm-11-2|§{n}.2 定理 {n}.2-->[§11.2 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref-->
$\Gamma(s)$が$\mathbb{C} \setminus \mathbb{Z}_{\le 0}$上で正則・無零点であり、各非正整数$s = -n$（$n \in \mathbb{Z}_{\ge 0}$）に単純極をもつこと。

### $\zeta(s)$の全域接続・自明零点・関数等式とリーマン予想 | <!--ref:continuation#thm-12-1|第{n}章 §{n}.2 定理 {n}.1-->[第12章 §12.2 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->・<!--ref:continuation#thm-12-2|§{n}.3 定理 {n}.2-->[§12.3 定理 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-2)<!--/ref-->・<!--ref:functional-equation#thm-13-1|第{n}章 §{n}.1 定理 {n}.1-->[第13章 §13.1 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref-->・<!--ref:functional-equation#thm-13-2|§{n}.2 定理 {n}.2-->[§13.2 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->・<!--ref:zeros#thm-16-1|第{n}章 §{n}.1 定理 {n}.1-->[第16章 §16.1 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->・<!--ref:zeros#def-16-3|§{n}.4 定義 {n}.3-->[§16.4 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->
$\zeta(s)$の$\mathbb{C} \setminus \{1\}$への接続、$\zeta(0) = -\frac{1}{2}$、自明零点$-2k$、$\xi(s) = \xi(1 - s)$と共役対称性、およびリーマン予想の定式化。

### 導手・原始指標と$L(s, \chi)$のオイラー積・解析接続 | <!--ref:dirichlet-characters#thm-37-2|第{n}章 §{n}.3 定理 {n}.2-->[第37章 §37.3 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 §{n}.1 命題 {n}.1-->[第38章 §38.1 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-38-1|§{n}.2 定理 {n}.1-->[§38.2 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->
$\chi(n) = \chi_{0, q}(n)\chi^*(n)$なる導手$f \mid q$と原始指標$\chi^*$の一意性、$\operatorname{Re}(s) > 1$の無零点性、有限因子関係式、および$\operatorname{Re}(s) > 0$への解析接続。

### 直線$\operatorname{Re}(s) = 1$上の無零点性 | <!--ref:primes-in-progressions#prop-39-1|第{n}章 §{n}.2 命題 {n}.1-->[第39章 §39.2 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->・<!--ex:primes-in-progressions#exr-39-2|第{n}章 問題 {n}.2-->[第39章 問題 39.2](../exercises/ex39.md#exr-39-2)<!--/ex-->
すべての非主指標$\chi \ne \chi_0$に対する$L(1, \chi) \ne 0$、およびすべての指標$\chi$と$t \in \mathbb{R} \setminus \{0\}$に対する$L(1 + it, \chi) \ne 0$。

### 原始指標の完備化$L$関数と関数等式・自明零点 | <!--ref:gauss-sums-functional-eq#def-40-3|第{n}章 定義 {n}.3-->[第40章 定義 40.3](./ch40-gauss-sums-and-functional-equation.md#def-40-3)<!--/ref-->・<!--ref:gauss-sums-functional-eq#thm-40-3|定理 {n}.3-->[定理 40.3](./ch40-gauss-sums-and-functional-equation.md#thm-40-3)<!--/ref-->・<!--ex:gauss-sums-functional-eq#exr-40-4|問題 {n}.4-->[問題 40.4](../exercises/ex40.md#exr-40-4)<!--/ex-->
パリティ$\mathfrak{a} \in \{0, 1\}$に対する完備化$\xi(s, \chi) = (q/\pi)^{(s + \mathfrak{a})/2}\Gamma((s + \mathfrak{a})/2)L(s, \chi)$、関数等式$\xi(s, \chi) = \varepsilon(\chi)\xi(1 - s, \overline{\chi})$、共役対称性、および$q > 1$の自明な単純零点$-2m - \mathfrak{a}$。
:::

まず記号の衝突を避けるため、本節と<!--ref:dirichlet-grh#sec-41-3|§{n}.3-->[§41.3](#sec-41-3)<!--/ref-->でGRHの対象とするディリクレ指標の法を$q' \in \mathbb{N}$と記す<!--mn:mn-41-1-->。次節以降で使う帰着の補助法$q$や$q_0 = 18480 q'$は、$q'$の倍数として後から構成する別の法であり、最初から両者を区別して扱う。

::: margin mn-41-1 | 二種類の法$q'$と$q$の区別 | 対象とするディリクレ指標の法を
本節で零点を論じる任意の指標の法$q'$は、次節の二重フィルタや$q_0 = 18480 q'$の補助法$q$と別の役割をもちます。$q'$は調べたい指標本来の法であり、$q$は帰着の道具として導入する法です。
:::

具体的な法$q'$で、ディリクレ$L$関数の零点と極が複素平面上のどこに現れるかを並べてみよう。第1の例は$q' = 1$の自明指標であり、その$L$関数はリーマンゼータ関数$\zeta(s)$そのものである。$\zeta(s)$は$s = 1$に$1$位の極をもち、$\operatorname{Re}(s) \le 0$にある零点は負の偶数$s = -2, -4, -6, \dots$のみである（$s = 0$では$\zeta(0) = -\frac{1}{2} \ne 0$）。

第2の例として法$q' = 3$の原始奇指標$\chi_3 \bmod 3$（$\chi_3(1) = 1,\ \chi_3(2) = -1,\ \chi_3(3) = 0$）をとる。導手$f = 3 > 1$、パリティ$\mathfrak{a} = 1$であり、<!--ref:gauss-sums-functional-eq#thm-40-3|第{n}章 定理 {n}.3-->[第40章 定理 40.3](./ch40-gauss-sums-and-functional-equation.md#thm-40-3)<!--/ref-->より$L(s, \chi_3)$は全平面で正則な整関数である。また<!--ex:gauss-sums-functional-eq#exr-40-4|第{n}章 問題 {n}.4-->[第40章 問題 40.4](../exercises/ex40.md#exr-40-4)<!--/ex-->から、$\operatorname{Re}(s) < 0$の零点は負の奇数$s = -1, -3, -5, \dots$のみに現れる（$s = 0$では$\Gamma(1/2) = \sqrt{\pi} \ne 0$かつ$\xi(0, \chi_3) = \varepsilon(\chi_3)\xi(1, \chi_3) \ne 0$ゆえ$L(0, \chi_3) \ne 0$）。

第3の例が非原始指標である。$\chi_3$を法$q' = 12$へ誘導した指標$\chi(n) := \chi_{0, 12}(n)\chi_3(n)$を考えると、$p \mid 12$かつ$p \nmid 3$なる素数は$p = 2$のみであるから、<!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 命題 {n}.1-->[第38章 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref-->より

$$
L(s, \chi) = L(s, \chi_3)\bigl(1 - \chi_3(2)2^{-s}\bigr) = L(s, \chi_3)(1 + 2^{-s})
$$

となる。因子$1 + 2^{-s}$は$2^{-s} = -1 = e^{i\pi(2k + 1)}$（$k \in \mathbb{Z}$）すなわち虚軸$\operatorname{Re}(s) = 0$上の無限個の点$s = -\frac{i\pi(2k + 1)}{\log 2}$で零になる。さらに法$q' = 6$の主指標$\chi_{0, 6}$では$L(s, \chi_{0, 6}) = \zeta(s)(1 - 2^{-s})(1 - 3^{-s})$となり、$s = 0$を含む虚軸上の点$s = \frac{2\pi i k}{\log 2}, \frac{2\pi i k}{\log 3}$が零点に加わる。

このように、非原始指標の有限オイラー因子が生む追加零点はすべて**虚軸$\operatorname{Re}(s) = 0$上**に並び、開半平面$\operatorname{Re}(s) > 0$の零点には一切影響しない。もう1つ、非実指標（たとえば法$5$の$\chi_5(2) = i$）では$\overline{L(s, \chi)} = L(\overline{s}, \overline{\chi})$が共役指標$\overline{\chi}$へ移るため、非自明零点の対称性が$\zeta(s)$と少し異なる形をとる。一般の法$q' \in \mathbb{N}$について、これらの事実を次の命題にまとめよう。

<a id="prop-41-1"></a>
> **命題 41.1（一般のディリクレ$L$関数の全域接続と零点配置）**
> 任意の正整数$q' \in \mathbb{N}$と法$q'$のディリクレ指標$\chi \bmod q'$をとり、<!--ref:dirichlet-characters#thm-37-2|第{n}章 §{n}.3 定理 {n}.2-->[第37章 §37.3 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->による導手を$f \mid q'$、誘導元の原始指標を$\chi^* \bmod f$、パリティ$\mathfrak{a} \in \{0, 1\}$を$\chi^*(-1) = (-1)^{\mathfrak{a}}$（<!--ref:gauss-sums-functional-eq#def-40-3|第{n}章 定義 {n}.3-->[第40章 定義 40.3](./ch40-gauss-sums-and-functional-equation.md#def-40-3)<!--/ref-->）とする。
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
>    &= \operatorname{ord}_{\overline{\rho}}\bigl(L(\cdot, \overline{\chi^*})\bigr)
>    = \operatorname{ord}_{1 - \overline{\rho}}\bigl(L(\cdot, \chi^*)\bigr)
>    \end{aligned}
>    $$
>
>    が成り立つ（$\rho$と$1 - \overline{\rho}$が同じ$L(s, \chi^*)$の零点として臨界線$\operatorname{Re}(s) = \frac{1}{2}$に関して対称になる）。

**証明.** **(1)** $f = 1$（$\chi = \chi_{0, q'}$）のとき$L(s, \chi^*) = \zeta(s)$である。<!--ref:continuation#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->より$\zeta(s)$は$\mathbb{C} \setminus \{1\}$上正則・$s = 1$に留数$1$の単純極をもつため、積$\zeta(s)\prod_{p \mid q'}(1 - p^{-s})$は$\mathbb{C} \setminus \{1\}$上正則かつ$s = 1$に留数$\prod_{p \mid q'}(1 - p^{-1}) = \varphi(q')/q'$（<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->）の単純極をもつ。<!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 命題 {n}.1-->[第38章 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref-->と有理型一致の定理（<!--ref:argument-products#prop-9-1|第{n}章 命題 {n}.1-->[第9章 命題 9.1](./ch09-argument-principle-and-rouche.md#prop-9-1)<!--/ref-->）より、これが$L(s, \chi_{0, q'})$の唯一の一意接続を与える。

$f > 1$（$\chi \ne \chi_{0, q'}$）のときは、<!--ref:gauss-sums-functional-eq#thm-40-3|第{n}章 定理 {n}.3-->[第40章 定理 40.3](./ch40-gauss-sums-and-functional-equation.md#thm-40-3)<!--/ref-->より原始指標$\chi^* \bmod f$の完備化関数$\xi(s, \chi^*) = (f/\pi)^{(s + \mathfrak{a})/2}\Gamma\bigl(\frac{s + \mathfrak{a}}{2}\bigr)L(s, \chi^*)$は$\mathbb{C}$全体で正則な整関数である。指数因子$(f/\pi)^{(s + \mathfrak{a})/2}$は$\mathbb{C}$上で正則かつ非零であり、また<!--ref:gamma-function#thm-11-2|第{n}章 定理 {n}.2-->[第11章 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref-->より$1/\Gamma\bigl(\frac{s + \mathfrak{a}}{2}\bigr)$も$\mathbb{C}$上の整関数（$\Gamma$に零点がない）であるから、商$L(s, \chi^*) = \xi(s, \chi^*)(f/\pi)^{-(s + \mathfrak{a})/2}/\Gamma\bigl(\frac{s + \mathfrak{a}}{2}\bigr)$も$\mathbb{C}$上の整関数である。整関数である有限積$\prod_{p \mid q',\, p \nmid f}(1 - \chi^*(p)p^{-s})$を掛ければ、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）により$L(s, \chi)$の全域整関数接続と有限因子関係式を得る。

共役対称性については、$\operatorname{Re}(s) > 1$で級数$\overline{L(\overline{s}, \overline{\chi})} = \sum_{n=1}^\infty \overline{\overline{\chi(n)}n^{-\overline{s}}} = \sum_{n=1}^\infty \chi(n)n^{-s} = L(s, \chi)$が成り立つ。$s \mapsto \overline{L(\overline{s}, \overline{\chi})}$は$\mathbb{C} \setminus \{1\}$（$f > 1$では$\mathbb{C}$）上の正則関数であるため、一致の定理により全域で$\overline{L(s, \chi)} = L(\overline{s}, \overline{\chi})$が従う。

**(2)** $\operatorname{Re}(s) > 1$での無零点性は<!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 命題 {n}.1-->[第38章 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref-->による。境界$\operatorname{Re}(s) = 1$では、任意の$t \in \mathbb{R} \setminus \{0\}$とすべての指標$\chi \bmod q'$に対し<!--ex:primes-in-progressions#exr-39-2|第{n}章 問題 {n}.2-->[第39章 問題 39.2](../exercises/ex39.md#exr-39-2)<!--/ex-->で$L(1 + it, \chi) \ne 0$が証明されており、さらに非主指標では<!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->より$L(1, \chi) \ne 0$である（主指標の$s = 1$は極）。したがって閉半平面$\operatorname{Re}(s) \ge 1$（極$s = 1$を除く）に零点はない。

次に原始指標$\chi^* \bmod f$の$\operatorname{Re}(s) \le 0$を調べる。$f = 1$では$\zeta(s)$の$\operatorname{Re}(s) < 0$の零点は<!--ref:functional-equation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref-->により$-2m$（$m \in \mathbb{N}$）の単純零点のみであり、$s = 0$では$\zeta(0) = -\frac{1}{2} \ne 0$（<!--ref:continuation#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-2)<!--/ref-->）。また$s = it$（$t \in \mathbb{R} \setminus \{0\}$）では<!--ref:functional-equation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->より$\xi(it) = \xi(1 - it)$であり、$\zeta(1 - it) \ne 0$と$\Gamma\bigl(\frac{1 - it}{2}\bigr) \ne 0$と$(it)(it - 1) \ne 0$から$\xi(it) \ne 0$、よって$\zeta(it) \ne 0$を得る。

$f > 1$のときは、$\operatorname{Re}(s) < 0$における$L(s, \chi^*)$の零点は<!--ex:gauss-sums-functional-eq#exr-40-4|第{n}章 問題 {n}.4-->[第40章 問題 40.4](../exercises/ex40.md#exr-40-4)<!--/ex-->により$-2m - \mathfrak{a}$（$m \in \mathbb{Z}_{\ge 0}$かつ$-2m - \mathfrak{a} < 0$）の単純零点に限られる。残る虚軸$s = it$（$t \in \mathbb{R}$）上では、<!--ref:gauss-sums-functional-eq#thm-40-3|第{n}章 定理 {n}.3-->[第40章 定理 40.3](./ch40-gauss-sums-and-functional-equation.md#thm-40-3)<!--/ref-->の関数等式$\xi(it, \chi^*) = \varepsilon(\chi^*)\xi(1 - it, \overline{\chi^*})$を見る。右辺は$\operatorname{Re}(1 - it) = 1$上であり、$\overline{\chi^*} \ne \chi_{0, f}$ゆえ$t = 0$を含め$L(1 - it, \overline{\chi^*}) \ne 0$、$\Gamma\bigl(\frac{1 - it + \mathfrak{a}}{2}\bigr) \ne 0$、および$\lvert\varepsilon(\chi^*)\rvert = 1$であるから、すべての$t \in \mathbb{R}$で$\xi(it, \chi^*) \ne 0$となる。左辺の$\Gamma\bigl(\frac{it + \mathfrak{a}}{2}\bigr)$は<!--ref:gamma-function#thm-11-1|第{n}章 定理 {n}.1-->[第11章 定理 11.1](./ch11-gamma-function-and-reflection.md#thm-11-1)<!--/ref-->と<!--ref:gamma-function#thm-11-2|定理 {n}.2-->[定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref-->より、$\mathfrak{a} = 1$のときすべての$t \in \mathbb{R}$で正則かつ非零、$\mathfrak{a} = 0$のとき$t \ne 0$で正則かつ非零、$t = 0$（$s = 0$）に$1$位の極をもつ。したがって$t \ne 0$（および$\mathfrak{a} = 1$の$t = 0$）では$L(it, \chi^*) \ne 0$であり、$f > 1$かつ$\mathfrak{a} = 0$の$s = 0$に限り$\Gamma(s/2)$の$1$位の極と$\xi(0, \chi^*) \ne 0$から$L(0, \chi^*) = 0$（単純零点、$m = 0$の場合）が定まる。

一般の$\chi \bmod q'$では、有限積$\prod_{p \mid q',\, p \nmid f}(1 - \chi^*(p)p^{-s})$の各因子について$\lvert\chi^*(p)\rvert = 1$より$\lvert\chi^*(p)p^{-s}\rvert = p^{-\operatorname{Re}(s)}$となる。これが$1$に等しくなるのは$\operatorname{Re}(s) = 0$の場合のみゆえ、有限因子は$\operatorname{Re}(s) < 0$に零点をもたず、$\operatorname{Re}(s) = 0$上にのみ追加零点を生む。

**(3)** (2)の前半より$\operatorname{Re}(\rho) > 0$なる$L(s, \chi)$の零点$\rho$はすべて$0 < \operatorname{Re}(\rho) < 1$にある。この帯域では各因子$1 - \chi^*(p)p^{-s}$が非零かつ正則であるから$\operatorname{ord}_s\bigl(L(\cdot, \chi)\bigr) = \operatorname{ord}_s\bigl(L(\cdot, \chi^*)\bigr)$である。また$0 < \operatorname{Re}(\rho) < 1$では$\frac{\rho + \mathfrak{a}}{2} \notin \mathbb{Z}_{\le 0}$かつ$\rho \notin \{0, 1\}$であるため、$f = 1$でも$f > 1$でも$\operatorname{ord}_\rho\bigl(L(\cdot, \chi^*)\bigr) = \operatorname{ord}_\rho\bigl(\xi(\cdot, \chi^*)\bigr)$が成り立つ（<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->）。関数等式$\xi(s, \chi^*) = \varepsilon(\chi^*)\xi(1 - s, \overline{\chi^*})$から$\operatorname{ord}_\rho\bigl(\xi(\cdot, \chi^*)\bigr) = \operatorname{ord}_{1 - \rho}\bigl(\xi(\cdot, \overline{\chi^*})\bigr)$が得られ、共役対称性$\xi(\overline{s}, \overline{\chi^*}) = \overline{\xi(s, \chi^*)}$の微分から$\operatorname{ord}_{\overline{s}}\bigl(\xi(\cdot, \overline{\chi^*})\bigr) = \operatorname{ord}_s\bigl(\xi(\cdot, \chi^*)\bigr)$が従うため、この$2$つの反転を合成すれば主張の$4$重の等式がすべて導かれる。$\blacksquare$

ここで非実指標に対する零点対称性の落とし穴を確かめておこう<!--mn:mn-41-2-->。リーマンゼータ関数$\zeta(s)$では指標が実（常に$1$）なので$\rho$が零点なら$\overline{\rho}$も$1 - \rho$も同じ$\zeta(s)$の零点であった。

::: margin mn-41-2 | 非実指標の零点配置の落とし穴 | 非実指標に対する零点対称性の落とし穴
非実指標$\chi^*$では$L(s, \chi^*)$の零点集合が実軸に関して対称になるとは限らず、$\rho$の複素共役$\overline{\rho}$は一般には別の関数$L(s, \overline{\chi^*})$の零点です。そのため臨界線$\operatorname{Re}(s) = \frac{1}{2}$の対称性は、$1 - \overline{\rho}$を同じ$L(s, \chi^*)$の中で対応づける形で現れます。
:::

となる。しかし$\overline{\chi^*} \ne \chi^*$である非実指標では、$s \mapsto \overline{s}$（実軸対称）も$s \mapsto 1 - s$（点$s = \frac{1}{2}$対称）も単独では共役指標$L(s, \overline{\chi^*})$の零点へ移ってしまう。これら$2$つの反転を合成した鏡像写像

$$
\rho = \beta + i\gamma \longmapsto 1 - \overline{\rho} = (1 - \beta) + i\gamma
$$

だけが、虚部$\gamma$を保ったまま実部を$\beta$から$1 - \beta$へ折り返して、**同じ関数$L(s, \chi^*)$自身の中**に臨界線$\operatorname{Re}(s) = \frac{1}{2}$対称の相棒を作る。なお実軸の区間$(0, 1)$上に実零点が存在し得るか（いわゆるジーゲル零点の有無）は現段階では未排除であり、たとえば実指標では$\gamma = 0$の零点対称性も$\beta \leftrightarrow 1 - \beta$で同じ関数の中に現れる。

これでディリクレ$L$関数に対する一般化リーマン予想を定式化できる。

<a id="def-41-1"></a>
> **定義 41.1（ディリクレ$L$関数の非自明零点と一般化リーマン予想）**
> 1. 任意の正整数$q' \in \mathbb{N}$とディリクレ指標$\chi \bmod q'$に対し、$\operatorname{Re}(\rho) > 0$（<!--ref:dirichlet-grh#prop-41-1|命題 {n}.1-->[命題 41.1](#prop-41-1)<!--/ref-->より$0 < \operatorname{Re}(\rho) < 1$と同値）を満たす$L(s, \chi)$の零点$\rho$を$L(s, \chi)$の**非自明零点**（nontrivial zero）という。
> 2. すべての正整数$q' \in \mathbb{N}$、すべてのディリクレ指標$\chi \bmod q'$、および$L(s, \chi)$のすべての非自明零点$\rho$に対して
>
>    $$
>    \operatorname{Re}(\rho) = \frac{1}{2}
>    $$
>
>    が成り立つという命題を、**ディリクレ$L$関数に対する一般化リーマン予想**（Generalized Riemann Hypothesis, 略称 GRH）という。とくに$q' = 1$（唯一の指標は自明指標で$L(s, \chi) = \zeta(s)$）の場合が、<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->のリーマン予想（RH）に一致する。

なお、現代数学では代数体上のデデキントゼータ関数や保型$L$関数を含めたさらに広い族に対しても一般化リーマン予想を語ることがある。これに対し本書（および[`[Alp26]`](../references/bibliography.md#bib-alp26)・[`[Ser26]`](../references/bibliography.md#bib-ser26)）が証明の対象とするのは、定義 41.1で定めた**ディリクレ$L$関数全体に対するGRH**（その特別場合としてリーマン予想を含む）である。

帰着の証明では、$\operatorname{Re}(\rho) = \frac{1}{2}$をいきなり示す代わりに、任意のしきい値$\beta \in (\frac{1}{2}, 1)$ごとに「右半平面$\operatorname{Re}(s) > \beta$（極$s = 1$を除く）に零点がない」という形へ言い換えると扱いやすい。この同値性を次の定理で押さえておこう。

<a id="thm-41-1"></a>
> **定理 41.1（ディリクレGRHの同値条件と原始指標・無零点半平面への帰着）**
> 次の$4$つの命題は互いに同値である。
>
> 1. ディリクレ$L$関数に対する一般化リーマン予想（<!--ref:dirichlet-grh#def-41-1|定義 {n}.1-->[定義 41.1](#def-41-1)<!--/ref-->）が成り立つ。
> 2. すべての正整数$f \in \mathbb{N}$とすべての**原始**ディリクレ指標$\chi^* \bmod f$に対し、$L(s, \chi^*)$のすべての非自明零点$\rho$は$\operatorname{Re}(\rho) = \frac{1}{2}$を満たす。
> 3. すべての$q' \in \mathbb{N}$、すべての$\chi \bmod q'$、および$\operatorname{Re}(s) > \frac{1}{2}$かつ$s \ne 1$を満たすすべての$s \in \mathbb{C}$に対し、$L(s, \chi) \ne 0$が成り立つ。
> 4. すべての実数$\beta \in (\frac{1}{2}, 1)$ごとに、すべての$q' \in \mathbb{N}$、すべての$\chi \bmod q'$、および$\operatorname{Re}(s) > \beta$かつ$s \ne 1$を満たすすべての$s \in \mathbb{C}$に対し、$L(s, \chi) \ne 0$が成り立つ。

**証明.** **(1) $\implies$ (2)** は原始指標が一般のディリクレ指標の一部であることから直ちに従う。

**(2) $\implies$ (3)** 任意の$q' \in \mathbb{N}$、$\chi \bmod q'$、および$\operatorname{Re}(s) > \frac{1}{2}$（$s \ne 1$）をとる。導手$f \mid q'$の原始指標$\chi^* \bmod f$に対してもし$L(s, \chi) = 0$ならば、<!--ref:dirichlet-grh#prop-41-1|命題 {n}.1-->[命題 41.1](#prop-41-1)<!--/ref--> (3)より$s$は臨界帯$0 < \operatorname{Re}(s) < 1$に属する$L(s, \chi^*)$の非自明零点でもある。しかし仮定(2)よりすべての非自明零点は実部$\frac{1}{2}$をもつため、$\operatorname{Re}(s) > \frac{1}{2}$と矛盾する。ゆえに$L(s, \chi) \ne 0$である。

**(3) $\implies$ (4)** 任意の$\beta \in (\frac{1}{2}, 1)$に対し、$\operatorname{Re}(s) > \beta$ならば$\operatorname{Re}(s) > \frac{1}{2}$であるから、(3)より$L(s, \chi) \ne 0$が成り立つ。

**(4) $\implies$ (1)** 任意の$q' \in \mathbb{N}$、$\chi \bmod q'$、および$L(s, \chi)$の非自明零点$\rho$をとる。<!--ref:dirichlet-grh#prop-41-1|命題 {n}.1-->[命題 41.1](#prop-41-1)<!--/ref--> (3)より$0 < \operatorname{Re}(\rho) < 1$、かつ誘導元の原始指標$\chi^* \bmod f$についても$L(\rho, \chi^*) = 0$である。もし$\operatorname{Re}(\rho) > \frac{1}{2}$ならば$\beta := \frac{1}{2}\bigl(\frac{1}{2} + \operatorname{Re}(\rho)\bigr)$は$\frac{1}{2} < \beta < \operatorname{Re}(\rho) < 1$を満たし、(4)に反する。よって$\operatorname{Re}(\rho) \le \frac{1}{2}$である。他方、もし$\operatorname{Re}(\rho) < \frac{1}{2}$ならば、<!--ref:dirichlet-grh#prop-41-1|命題 {n}.1-->[命題 41.1](#prop-41-1)<!--/ref--> (3)の対称性より$1 - \overline{\rho}$も$L(s, \chi^*)$の非自明零点であり$\operatorname{Re}(1 - \overline{\rho}) = 1 - \operatorname{Re}(\rho) > \frac{1}{2}$となるため、再び$\beta := \frac{1}{2}\bigl(\frac{1}{2} + 1 - \operatorname{Re}(\rho)\bigr) \in (\frac{1}{2}, 1)$をとれば(4)に反する。したがって$\operatorname{Re}(\rho) = \frac{1}{2}$が確定し、GRHが成り立つ。$\blacksquare$

---

<a id="sec-41-2"></a>
## §41.2 合同類と二次指標の二重フィルタと残差$R_q(x)$

::: prereq
### アーベルの部分和分とチェビシェフの上界 | <!--ref:arithmetic-abel#thm-1-3|第{n}章 §{n}.3 定理 {n}.3-->[第1章 §1.3 定理 1.3](./ch01-arithmetic-and-abel-summation.md#thm-1-3)<!--/ref-->・<!--ref:prime-map#thm-2-2|第{n}章 §{n}.2 定理 {n}.2-->[第2章 §2.2 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->
部分和関数$\psi(t)$を用いた和と積分の変換、およびすべての$t \ge 1$に対するチェビシェフ評価$\psi(t) = O(t)$。

### 対数べき評価・広義積分の正則性と項別交換 | <!--ref:zeta-euler#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->・<!--ref:improper-schwartz#cor-17-1|第{n}章 §{n}.2 系 {n}.1-->[第17章 §17.2 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->
$\log x \ll_\delta x^\delta$、可積分優関数をもつ広義積分の正則性、および絶対収束級数と広義リーマン積分の項別交換。

### 除去可能特異点・留数計算と対数微分の留数 | <!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->・<!--ref:residues#prop-8-1|命題 {n}.1-->[命題 8.1](./ch08-laurent-series-and-residues.md#prop-8-1)<!--/ref-->・<!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->
有界な孤立特異点の正則補完、単純極の留数公式、および対数微分$f'/f$の単純極と留数$\operatorname{ord}_{s_0}(f)$。

### 指標の直交関係・中国剰余定理・対数微分と非消滅 | <!--ref:dirichlet-characters#thm-37-1|第{n}章 §{n}.2 定理 {n}.1-->[第37章 §37.2 定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-37-2|§{n}.3 補題 {n}.2-->[§37.3 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 §{n}.1 命題 {n}.1-->[第38章 §38.1 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-38-1|§{n}.2 定理 {n}.1-->[§38.2 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->・<!--ref:primes-in-progressions#prop-39-1|第{n}章 §{n}.2 命題 {n}.1-->[第39章 §39.2 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->
合同類検出公式$\frac{1}{\varphi(q)}\sum_{\psi \bmod q}\psi(n) = \mathbf{1}_{n \equiv 1 \pmod q}$、中国剰余定理、$-L'(s, \chi)/L(s, \chi) = \sum \chi(n)\Lambda(n)n^{-s}$、主指標の$s = 1$単純極、および非主指標の$L(1, \chi) \ne 0$。

### 素数$d \equiv 7 \pmod 8$の原始実奇指標$\chi_{-d}$ | <!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->
$d \equiv 7 \pmod 8$なる素数$d$に対し、$\chi_{-d}(n) = \left(\frac{n}{d}\right)$が法$d$の原始実奇指標であり、$\chi_{-d}(2) = 1$、かつ奇素数$p$に対し$(-d/p) = (p/d)$となること。

### ディリクレ$L$関数の全域接続と零点配置 | <!--ref:dirichlet-grh#prop-41-1|§{n}.1 命題 {n}.1-->[§41.1 命題 41.1](#prop-41-1)<!--/ref-->
任意のディリクレ指標の$L$関数の$\mathbb{C} \setminus \{1\}$への有理型接続と共役対称性。
:::

前節では、GRHを示す対象を「法$q'$の任意のディリクレ$L$関数」に定めた。しかし<!--ch:smoothed-reduction-->[第36章](./ch36-landau-theorem-and-smoothed-reduction.md)<!--/ch-->のように単一の$\zeta(s)$だけを相手にするのではなく、法$q \in \mathbb{N}$に属するすべての指標$\psi \bmod q$の零点を同時に捉え、さらに後続の<!--ch:number-fields..main-inequality-->[第42章](../outline.md#ch-number-fields)〜[第52章](../outline.md#ch-main-inequality)<!--/ch-->で用いる虚$2$次体$\mathbb{Q}(\sqrt{-d})$の不活性素数と結びつけるため、[`[Ser26]`](../references/bibliography.md#bib-ser26)では次の二重のフィルタをフォン・マンゴルト関数$\Lambda(n)$に掛ける。

素数$d \equiv 7 \pmod 8$を$1$つ固定する。<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->により、ルジャンドル記号$\chi_{-d}(n) := \left(\frac{n}{d}\right)$は法$d$の**原始実奇指標**である（基本判別式$\Delta = -d$に対応する）。さらに$\gcd(q, d) = 1$を満たす正整数$q \in \mathbb{N}$をとり、各$n \in \mathbb{N}$に対して実重み

$$
\lambda(n) := \Lambda(n)\bigl(1 - \chi_{-d}(n)\bigr)\mathbf{1}_{n \equiv 1 \pmod q}
$$

を定めよう（以下、$\lambda(n)$と後に定義する$H(s),\ c_q,\ R_q(x)$はいずれも法$q$だけでなく固定した素数$d$にも依存する）。

まず、この$\lambda(n)$が素数冪$n = p^k$（$p \in \mathcal{P},\ k \in \mathbb{N}$）に対してどのように振る舞うかを手計算で分類してみよう。$\Lambda(n)$は素数冪以外では$0$である。素数冪$n = p^k$では、合同条件$p^k \equiv 1 \pmod q$を満たさないもの（とくに$p \mid q$のもの）は$\mathbf{1}_{p^k \equiv 1 \pmod q} = 0$で直ちに落ちる。残る$p^k \equiv 1 \pmod q$の項では、$p$と$d$の関係によって次の$3$通りに分かれる。

1. **$\chi_{-d}(p) = +1$のとき（後の第VI部で分解素数と呼ぶ）**
   完全乗法性からすべての$k \ge 1$で$\chi_{-d}(p^k) = (+1)^k = 1$となるため、$1 - \chi_{-d}(p^k) = 0$となり、**すべての冪で$\lambda(p^k) = 0$**となる。
2. **$\chi_{-d}(p) = -1$のとき（後の第VI部で不活性素数と呼ぶ）**
   $\chi_{-d}(p^k) = (-1)^k$であるから、**奇数冪**$k = 2m + 1$では$1 - (-1) = 2$となって$\lambda(p^k) = 2\log p$が残る一方、**偶数冪**$k = 2m$では$1 - (+1) = 0$となって**$\lambda(p^{2m}) = 0$**へ消える。
3. **例外素数$p = d$のとき（$d$を割る唯一の場合）**
   $\chi_{-d}(d^k) = 0$（$k \ge 1$）であるから、重み係数は$1 - \chi_{-d}(d^k) = 1 - 0 = 1$となり消えない。したがって$d^k \equiv 1 \pmod q$を満たす限り、奇数冪でも偶数冪でも区別なく**$\lambda(d^k) = \log d$**が残る<!--mn:mn-41-3-->。

::: margin mn-41-3 | 例外素数$p = d$の重み$1$ | 奇数冪でも偶数冪でも区別なく
一般の素数では$\chi_{-d}(p) = \pm 1$なので偶数冪$p^{2m}$で必ず$1 - \chi_{-d}(p^{2m}) = 0$となって消えます。ところが$p = d$に限っては$\chi_{-d}(d^k) = 0$のため、$1 - 0 = 1$という重み係数が落ちず、$d^2 \equiv 1 \pmod q$のような偶数冪でも$\log d$の項が生き残ります。
:::

具体的に$(d, q) = (7, 4)$を選び、$1 \le n \le 50$の範囲で$\lambda(n)$の値をすべて書き出してみよう。$d = 7 \equiv 7 \pmod 8$かつ$\gcd(4, 7) = 1$である。$7$を法とする平方剰余は$1^2 \equiv 1,\ 2^2 \equiv 4,\ 3^2 \equiv 2 \pmod 7$であるから、$\chi_{-7}(p) = (p/7)$の値は$p \equiv 1, 2, 4 \pmod 7$で$+1$、$p \equiv 3, 5, 6 \pmod 7$で$-1$、$p = 7$で$0$である（<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->により$\chi_{-7}(2) = +1$も確かめられる）。

一方、$n \equiv 1 \pmod 4$を満たす$50$以下の素数冪を拾うと、$1$乗の素数としては$5, 13, 17, 29, 37, 41$の$6$個があり、$2$乗以上の素数冪としては$3^2 = 9,\ 5^2 = 25,\ 7^2 = 49$の$3$個がある（$2^k$は$4$の倍数、$3^3 = 27 \equiv 3 \pmod 4$）。それぞれの$\chi_{-7}(n)$と$\lambda(n)$を並べると次の表になる。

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

$9 = 3^2$や$25 = 5^2$では偶数冪のため$0$へ消えているのに、$49 = 7^2$では$p = d = 7$の$2$乗であるにもかかわらず$\lambda(49) = \log 7$として残っている様子がはっきりと見える。

では、この$\lambda(n)$のディリクレ級数$\sum_{n=1}^\infty \lambda(n)n^{-s}$を$L$関数の対数微分で表そう。指標の直交関係により$\mathbf{1}_{n \equiv 1 \pmod q} = \frac{1}{\varphi(q)}\sum_{\psi \bmod q} \psi(n)$と分解すると、$\lambda(n)$の$1 - \chi_{-d}(n)$の部分から各$\psi \bmod q$に対して**非ひねり指標$\psi \bmod q$**と**二次ひねり指標$\psi\chi_{-d} \bmod qd$**の組が現れる。このとき$s = 1$での極の扱いを統一するため、次の補題を用意する。

<a id="lem-41-1"></a>
> **補題 41.1（二次ひねり$\psi\chi_{-d}$の非主指標性と整関数$L^*(s, \chi)$）**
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
>    と定める（非原始指標の誘導元である原始指標$\chi^*$とは別の記号である）。このとき$L^*_\chi(s)$はすべての$\chi \bmod M$について$\mathbb{C}$上の整関数であり、$L^*_\chi(1) \ne 0$を満たす。さらに任意の$s \in \mathbb{C} \setminus \{1\}$で$\operatorname{ord}_s(L^*_\chi) = \operatorname{ord}_s\bigl(L(\cdot, \chi)\bigr)$であり、主指標では対数微分が
>
>    $$
>    \frac{L'(s, \chi_{0, M})}{L(s, \chi_{0, M})} = \frac{(L^*_{\chi_{0, M}})'(s)}{L^*_{\chi_{0, M}}(s)} - \frac{1}{s - 1}
>    $$
>
>    を満たす。

**証明.** **(1)** $\psi$は周期$q$、$\chi_{-d}$は周期$d$でともに完全乗法的（値$1$を$1$に写す）であるから、積$\psi\chi_{-d}$は周期$qd$をもち完全乗法的である。また$\gcd(q, d) = 1$より$\gcd(n, qd) = 1 \iff \gcd(n, q) = \gcd(n, d) = 1$であるため、$\gcd(n, qd) > 1$のとき$(\psi\chi_{-d})(n) = 0$、$\gcd(n, qd) = 1$のとき$\lvert(\psi\chi_{-d})(n)\rvert = 1 \ne 0$となる。よって$\psi\chi_{-d}$は法$qd$のディリクレ指標である。

次に$\gcd(q, d) = 1$と<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (1)（中国剰余定理）により、$n_0 \equiv 1 \pmod q$かつ$n_0 \equiv -1 \pmod d$を満たす整数$n_0 \in \mathbb{Z}$が存在する。この$n_0$は$\gcd(n_0, q) = \gcd(1, q) = 1$かつ$\gcd(n_0, d) = \gcd(-1, d) = 1$ゆえ$\gcd(n_0, qd) = 1$である。一方、<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->より$\chi_{-d}$は奇指標であるから、

$$
(\psi\chi_{-d})(n_0) = \psi(1)\chi_{-d}(-1) = 1 \cdot (-1) = -1 \ne 1 = \chi_{0, qd}(n_0)
$$

となり、$\psi\chi_{-d}$は主指標$\chi_{0, qd}$ではない。

**(2)** $\chi \ne \chi_{0, M}$の場合は<!--ref:dirichlet-grh#prop-41-1|命題 {n}.1-->[命題 41.1](#prop-41-1)<!--/ref--> (1), (2)より$L^*_\chi(s) = L(s, \chi)$は整関数かつ$L^*_\chi(1) = L(1, \chi) \ne 0$である。$\chi = \chi_{0, M}$の場合は、<!--ref:dirichlet-grh#prop-41-1|命題 {n}.1-->[命題 41.1](#prop-41-1)<!--/ref--> (1)より$L(s, \chi_{0, M})$が$\mathbb{C} \setminus \{1\}$上正則・$s = 1$に留数$\frac{\varphi(M)}{M} > 0$の単純極をもつため、$(s - 1)L(s, \chi_{0, M})$は$s = 1$で除去可能特異点（<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->）をもち、補完値$L^*_{\chi_{0, M}}(1) = \frac{\varphi(M)}{M} \ne 0$で$\mathbb{C}$上の整関数になる。

すべての$s \in \mathbb{C} \setminus \{1\}$において$s - 1 \ne 0$ゆえ、両ケースとも$L^*_\chi(s)$と$L(s, \chi)$の零点および極の位数は一致する（<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->）。また$\chi = \chi_{0, M}$のとき積の微分法則から$\frac{L'(s, \chi_{0, M})}{L(s, \chi_{0, M})} = \frac{(L^*_{\chi_{0, M}})'(s)}{L^*_{\chi_{0, M}}(s)} - \frac{1}{s - 1}$を得る。$\blacksquare$

なお、指標の規約として$q = 1$では主指標$\chi_{0, 1}$が$\mathbb{Z}$全体で$1$をとるため、補題 41.1 (1)を$q = 1$に適用すると$\psi\chi_{-d} = \chi_{-d}$自身であり、法$d$の非主指標になることも含まれている。

この整関数$L^*_\chi$を用いて、サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の対数微分結合$H(s)$と二次ひねり残差$R_q(x)$を定義しよう。

<a id="def-41-2"></a>
> **定義 41.2（対数微分結合$H(s)$・定数$c_q$および二次ひねり残差$R_q(x)$）**
> 素数$d \equiv 7 \pmod 8$と$\gcd(q, d) = 1$を満たす正整数$q \in \mathbb{N}$を固定する。
>
> 1. $\mathbb{C}$上の有理型関数$H(s)$を
>
>    $$
>    H(s) := \frac{1}{\varphi(q)}\left(\sum_{\psi \bmod q}\left(\frac{(L^*_{\psi\chi_{-d}})'(s)}{L^*_{\psi\chi_{-d}}(s)} - \frac{(L^*_\psi)'(s)}{L^*_\psi(s)}\right) - 1\right)
>    $$
>
>    と定める（<!--ref:dirichlet-grh#lem-41-1|補題 {n}.1-->[補題 41.1](#lem-41-1)<!--/ref--> (2)により$s = 1$で全項の分母が非零ゆえ$H(s)$は$s = 1$の近傍で正則である）。そこで定数$c_q$を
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

なぜ$H(s)$の括弧内に「$- 1$」を引いているのか。それは、次の命題 41.2 (1)で示すように$\sum \lambda(n)n^{-s}$の主指標$\psi = \chi_{0, q}$の極$\frac{1}{\varphi(q)(s - 1)}$へ$\frac{1}{\varphi(q)}$を足し合わせて、主極の項をきれいな形に揃えるためである<!--mn:mn-41-4-->。これによって$\frac{1}{s(s - 1)}$を掛けたときに$\frac{1}{\varphi(q)(s - 1)^2}$が現れ、$R_q(x)$の主項$-\frac{\log x}{\varphi(q)}$の積分とぴたりと打ち消し合う。

::: margin mn-41-4 | $H(s)$の中の「$-1$」の正体 | 主極の項をきれいな形に揃える
$1$つの主指標$\psi = \chi_{0, q}$から出る$\frac{1}{\varphi(q)(s - 1)}$に定数$\frac{1}{\varphi(q)}$を足すと、分子が$1 + (s - 1) = s$となって$\frac{s}{\varphi(q)(s - 1)}$にまとまります。後で重みのメリン因子$\frac{1}{s(s - 1)}$を掛けると$s$が約分されて$\frac{1}{\varphi(q)(s - 1)^2}$となり、対数項$\frac{\log x}{\varphi(q)}$と正確に相殺します。
:::

<a id="prop-41-2"></a>
> **命題 41.2（$\lambda(n)$の母関数・$c_q$の実数性および$R_q(x)$のメリン型積分と留数公式）**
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
>    右辺の有理型関数を$I_q(s) := \frac{H(s) - s c_q}{s(s - 1)}$（$s \in \mathbb{C}$）とおく。このとき$s = 1$は$I_q(s)$の除去可能特異点であり、正則補完値$I_q(1) = H'(1) - c_q$をとる。また任意の$s_0 \in \mathbb{C} \setminus \{0, 1\}$に対し、非ひねり族と二次ひねり族の零点総位数をそれぞれ
>
>    $$
>    \begin{aligned}
>    N_{\mathrm{un}}(s_0) &:= \sum_{\psi \bmod q} \operatorname{ord}_{s_0}\bigl(L(\cdot, \psi)\bigr), \\
>    N_{\mathrm{tw}}(s_0) &:= \sum_{\psi \bmod q} \operatorname{ord}_{s_0}\bigl(L(\cdot, \psi\chi_{-d})\bigr)
>    \end{aligned}
>    $$
>
>    とおくと、$I_q(s)$は$s = s_0$に高々単純極をもち、その留数は
>
>    $$
>    \operatorname{Res}_{s = s_0} I_q(s) = \frac{N_{\mathrm{un}}(s_0) - N_{\mathrm{tw}}(s_0)}{\varphi(q)\,s_0(1 - s_0)}
>    $$
>
>    で与えられる。とくに$N_{\mathrm{un}}(s_0) - N_{\mathrm{tw}}(s_0) = 0$ならば$I_q(s)$は$s = s_0$で正則である。

**証明.** **(1)** すべての$n \in \mathbb{N}$で$0 \le \lambda(n) \le 2\Lambda(n) \le 2\log n$であり、<!--ref:zeta-euler#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref-->より任意の$\sigma > 1$で$\sum_{n=1}^\infty (\log n)n^{-\sigma} < \infty$ゆえ、$\sum_{n=1}^\infty \lambda(n)n^{-s}$は$\operatorname{Re}(s) > 1$上で絶対かつ広義一様収束する。

<!--ref:dirichlet-characters#thm-37-1|第{n}章 定理 {n}.1-->[第37章 定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref-->（$a = 1$の合同類検出公式、$\overline{\psi(1)} = 1$）を適用して和を指標ごとに分解し、<!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 命題 {n}.1-->[第38章 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref-->の対数微分表示を代入すると、$\operatorname{Re}(s) > 1$で

$$
\begin{aligned}
\sum_{n=1}^\infty \frac{\lambda(n)}{n^s}
&= \frac{1}{\varphi(q)}\sum_{\psi \bmod q}\sum_{n=1}^\infty \frac{\psi(n)\bigl(1 - \chi_{-d}(n)\bigr)\Lambda(n)}{n^s} \\
&= \frac{1}{\varphi(q)}\sum_{\psi \bmod q}\left(-\frac{L'(s, \psi)}{L(s, \psi)} + \frac{L'(s, \psi\chi_{-d})}{L(s, \psi\chi_{-d})}\right)
\end{aligned}
$$

を得る。<!--ref:dirichlet-grh#lem-41-1|補題 {n}.1-->[補題 41.1](#lem-41-1)<!--/ref--> (1), (2)より、すべての$\psi \bmod q$で$\psi\chi_{-d}$は非主指標（よって$L(s, \psi\chi_{-d}) = L^*_{\psi\chi_{-d}}(s)$）であり、非ひねり側では$\psi \ne \chi_{0, q}$のとき$L(s, \psi) = L^*_\psi(s)$、$\psi = \chi_{0, q}$のときに限り$-\frac{L'(s, \chi_{0, q})}{L(s, \chi_{0, q})} = -\frac{(L^*_{\chi_{0, q}})'(s)}{L^*_{\chi_{0, q}}(s)} + \frac{1}{s - 1}$となる。したがって

$$
\begin{aligned}
\sum_{n=1}^\infty \frac{\lambda(n)}{n^s}
&= \frac{1}{\varphi(q)}\left(\sum_{\psi \bmod q}\left(\frac{(L^*_{\psi\chi_{-d}})'(s)}{L^*_{\psi\chi_{-d}}(s)} - \frac{(L^*_\psi)'(s)}{L^*_\psi(s)}\right) + \frac{1}{s - 1}\right) \\
&= H(s) + \frac{1}{\varphi(q)}\left(1 + \frac{1}{s - 1}\right) \\
&= H(s) + \frac{s}{\varphi(q)(s - 1)}
\end{aligned}
$$

が成り立つ。

実数$\sigma \in (1, \infty)$では$\lambda(n) \in \mathbb{R}$ゆえ左辺と$\frac{\sigma}{\varphi(q)(\sigma - 1)}$はともに実数であり、したがって$H(\sigma) \in \mathbb{R}$となる。$H(s)$は$s = 1$で正則（とくに連続）であるから、$\sigma \to 1+$の極限をとれば$c_q = H(1) = \lim_{\sigma \to 1+} H(\sigma) \in \mathbb{R}$を得る。

各有限区間$[1, X]$上で和$\sum_{1 \le n \le x}\lambda(n)\bigl(\frac{1}{n} - \frac{1}{x}\bigr)$は有限個の連続関数（$n = x$での値も$0$で連続に繋がる）の和なので、$R_q(x)$は$[1, \infty)$上の実数値連続関数である。

またすべての$n \ge 1$で$0 \le \lambda(n) \le 2\Lambda(n)$であり、部分和関数$\psi(t) = \sum_{1 \le n \le t}\Lambda(n)$と$f(t) = \frac{1}{t} - \frac{1}{x} \in C^1([1, x])$にアーベルの部分和分公式（<!--ref:arithmetic-abel#thm-1-3|第{n}章 定理 {n}.3-->[第1章 定理 1.3](./ch01-arithmetic-and-abel-summation.md#thm-1-3)<!--/ref-->）を適用し、<!--ref:prime-map#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->（$\psi(t) \le C_2 t$）を用いると、

$$
\begin{aligned}
0 \le \sum_{1 \le n \le x}\lambda(n)\left(\frac{1}{n} - \frac{1}{x}\right)
&\le 2\sum_{1 \le n \le x}\Lambda(n)\left(\frac{1}{n} - \frac{1}{x}\right) \\
&= 2\int_1^x \frac{\psi(t)}{t^2}\,dt \\
&\le 2C_2 \log x
\end{aligned}
$$

がすべての$x \ge 1$で成り立つ。よって$R_q(x) = O_{q, d}(1 + \log x)$が従う。

**(2)** $\sigma := \operatorname{Re}(s) > 1$とする。まず(1)の評価$R_q(x) = O_{q, d}(1 + \log x)$と$\log x \ll_\sigma x^{(\sigma - 1)/2}$（<!--ref:zeta-euler#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref-->）より$\lvert R_q(x)x^{-s}\rvert \ll_{q, d, \sigma} x^{-(1 + \sigma)/2}$となり、$\int_1^\infty R_q(x)x^{-s}\,dx$は$\operatorname{Re}(s) > 1$全体で絶対収束する。

次に重みの積分を計算する。$\Lambda(1) = 0$ゆえ$n = 1$の項は$0$であり、各$n \ge 2$と$\operatorname{Re}(s) > 1$に対して

$$
\begin{aligned}
\int_1^\infty \mathbf{1}_{n \le x}\left(\frac{1}{n} - \frac{1}{x}\right)x^{-s}\,dx
&= \int_n^\infty \left(\frac{1}{n} x^{-s} - x^{-s - 1}\right)dx \\
&= \left[\frac{x^{1 - s}}{n(1 - s)} - \frac{x^{-s}}{-s}\right]_n^\infty \\
&= \frac{n^{-s}}{s - 1} - \frac{n^{-s}}{s} \\
&= \frac{n^{-s}}{s(s - 1)}
\end{aligned}
$$

が成り立つ。さらに$\sum_{n=2}^\infty \lambda(n)\int_n^\infty (\frac{1}{n} - \frac{1}{x})x^{-\sigma}\,dx = \frac{1}{\sigma(\sigma - 1)}\sum_{n=2}^\infty \lambda(n)n^{-\sigma} < \infty$であるため、<!--ref:improper-schwartz#cor-17-1|第{n}章 系 {n}.1-->[第17章 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->により無限和と広義積分を項別交換でき、(1)より

$$
\int_1^\infty \left(\sum_{1 \le n \le x}\lambda(n)\left(\frac{1}{n} - \frac{1}{x}\right)\right)x^{-s}\,dx
= \frac{H(s)}{s(s - 1)} + \frac{1}{\varphi(q)(s - 1)^2}
$$

を得る。一方、主項と定数項の積分は部分積分および直接積分から

$$
\begin{aligned}
\int_1^\infty \frac{\log x}{\varphi(q)}x^{-s}\,dx
&= \frac{1}{\varphi(q)(s - 1)^2}, \\
\int_1^\infty c_q\,x^{-s}\,dx
&= \frac{c_q}{s - 1} = \frac{s c_q}{s(s - 1)}
\end{aligned}
$$

と計算される。辺々差し引けば$\frac{1}{\varphi(q)(s - 1)^2}$が打ち消し合い、所望の積分表示$\int_1^\infty R_q(x)x^{-s}\,dx = \frac{H(s) - s c_q}{s(s - 1)}$が成り立つ。

**(3)** $H(s)$は$s = 1$の近傍で正則であり、$H(1) = c_q$であるから、$s \to 1$のとき

$$
\begin{aligned}
H(s) - s c_q
&= \bigl(H(s) - H(1)\bigr) - c_q(s - 1) \\
&= \bigl(H'(1) - c_q\bigr)(s - 1) + O\bigl((s - 1)^2\bigr)
\end{aligned}
$$

と展開される。よって$I_q(s) = \frac{H(s) - s c_q}{s(s - 1)}$は$s \to 1$で有限値$H'(1) - c_q$へ収束し、<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->より$s = 1$は除去可能特異点である。

最後に$s_0 \in \mathbb{C} \setminus \{0, 1\}$を固定する。<!--ref:dirichlet-grh#lem-41-1|補題 {n}.1-->[補題 41.1](#lem-41-1)<!--/ref--> (2)より各$L^*_\chi(s)$は恒等的に零でない整関数（$s_0 \ne 1$で$\operatorname{ord}_{s_0}(L^*_\chi) = \operatorname{ord}_{s_0}(L(\cdot, \chi))$）である。したがって<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->により、対数微分$\frac{(L^*_\chi)'(s)}{L^*_\chi(s)}$は$s = s_0$に高々$1$位の極をもち、その留数は$\operatorname{ord}_{s_0}\bigl(L(\cdot, \chi)\bigr)$に等しい（零点でなければ正則で留数$0$）。

よって定義 41.2 (1)から$H(s)$も$s = s_0$に高々$1$位の極をもち、

$$
\operatorname{Res}_{s = s_0} H(s) = \frac{N_{\mathrm{tw}}(s_0) - N_{\mathrm{un}}(s_0)}{\varphi(q)}
$$

となる。さらに$I_q(s) = \frac{H(s)}{s(s - 1)} - \frac{c_q}{s - 1}$において$s_0 \notin \{0, 1\}$ゆえ$\frac{c_q}{s - 1}$は$s_0$で正則であり、$\frac{1}{s(s - 1)}$も$s_0$で正則かつ非零であるから、<!--ref:residues#prop-8-1|第{n}章 命題 {n}.1-->[第8章 命題 8.1](./ch08-laurent-series-and-residues.md#prop-8-1)<!--/ref-->より$I_q(s)$の$s = s_0$での留数は

$$
\begin{aligned}
\operatorname{Res}_{s = s_0} I_q(s)
&= \frac{\operatorname{Res}_{s = s_0} H(s)}{s_0(s_0 - 1)} \\
&= \frac{N_{\mathrm{tw}}(s_0) - N_{\mathrm{un}}(s_0)}{\varphi(q)\,s_0(s_0 - 1)} \\
&= \frac{N_{\mathrm{un}}(s_0) - N_{\mathrm{tw}}(s_0)}{\varphi(q)\,s_0(1 - s_0)}
\end{aligned}
$$

と確定する。とくに$N_{\mathrm{un}}(s_0) - N_{\mathrm{tw}}(s_0) = 0$のときは$\operatorname{Res}_{s = s_0} H(s) = 0$かつ高々$1$位の極であるから$H(s)$が$s_0$の穿孔近傍で有界となり、<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->により$H(s)$および$I_q(s)$は$s = s_0$で正則である。$\blacksquare$

ここで[`[Ser26]`](../references/bibliography.md#bib-ser26)の形式化との違いを$1$点だけ確認しておこう。短縮版Leanコード[`[Ser26]`](../references/bibliography.md#bib-ser26)の補題 `` `integral_primeRemainder` `` では、チェビシェフ評価$\psi(x) = O(x)$を経由せずに$\Lambda(n) \le \log n$から直接得られる粗い上界$R_q(x) = O_{q, d}(x)$に合わせて、メリン型積分表示を$\operatorname{Re}(s) > 2$の主張として証明している。

これに対し命題 41.2 (2)では、<!--ch:prime-map-->[第2章](./ch02-chebyshev-and-prime-error.md)<!--/ch-->で確立済みの$\psi(t) = O(t)$を用いることで、より広い半平面$\operatorname{Re}(s) > 1$全体における絶対収束積分の等式として示した。$\operatorname{Re}(s) > 2$上の一致から有理型一致の定理（<!--ref:argument-products#prop-9-1|第{n}章 命題 {n}.1-->[第9章 命題 9.1](./ch09-argument-principle-and-rouche.md#prop-9-1)<!--/ref-->）で$I_q(s)$へ延ばす後の議論では、どちらを出発点にとっても同じ結論が得られる。

また、<!--ch:smoothed-reduction-->[第36章](./ch36-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の$G(x)$と本節の$R_q(x)$は重みの構造が近く、実際$q = 1$では$R_1(x)$が$G(x)/x$と二次ひねり側の和の差として直接結びつく（この関係と$d = 7$での具体手計算は<!--ex:dirichlet-grh#exr-41-2|問題 {n}.2-->[問題 41.2](../exercises/ex41.md#exr-41-2)<!--/ex-->・<!--ex:dirichlet-grh#exr-41-3|問題 {n}.3-->[問題 41.3](../exercises/ex41.md#exr-41-3)<!--/ex-->で確かめる）。

---

<a id="sec-41-3"></a>
## §41.3 二次ひねり族の非消滅とGRHへの片側帰着

::: prereq
### 除去可能特異点と有理型一致の定理 | <!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->・<!--ref:argument-products#prop-9-1|第{n}章 §{n}.1 命題 {n}.1-->[第9章 §9.1 命題 9.1](./ch09-argument-principle-and-rouche.md#prop-9-1)<!--/ref-->
単純極の主要部分離と、開領域で一致する有理型関数の大域的一致。

### メリン版ランダウ正値性定理と有限区間の切り分け | <!--ref:landau-positivity#def-35-1|第{n}章 §{n}.1 定義 {n}.1-->[第35章 §35.1 定義 35.1](./ch35-landau-positivity-and-oscillation.md#def-35-1)<!--/ref-->・<!--ref:landau-positivity#thm-35-1|定理 {n}.1-->[定理 35.1](./ch35-landau-positivity-and-oscillation.md#thm-35-1)<!--/ref-->・<!--ref:landau-positivity#cor-35-1|§{n}.2 系 {n}.1-->[§35.2 系 35.1](./ch35-landau-positivity-and-oscillation.md#cor-35-1)<!--/ref-->
非負関数のメリン積分の収束軸$\sigma_c$、有限な$\sigma_c \in \mathbb{R}$での実点正則延長不可能性、および有限区間$[1, X_0]$の積分が整関数となること。

### 誘導指標の零点一致と$R_q(x)$の留数公式 | <!--ref:dirichlet-characters#thm-37-2|第{n}章 §{n}.3 定理 {n}.2-->[第37章 §37.3 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->・<!--ref:dirichlet-grh#prop-41-1|§{n}.1 命題 {n}.1-->[§41.1 命題 41.1](#prop-41-1)<!--/ref-->・<!--ref:dirichlet-grh#thm-41-1|定理 {n}.1-->[定理 41.1](#thm-41-1)<!--/ref-->・<!--ref:dirichlet-grh#prop-41-2|§{n}.2 命題 {n}.2-->[§41.2 命題 41.2](#prop-41-2)<!--/ref-->
誘導指標と元の指標の$\operatorname{Re}(s) > 0$（$s \ne 1$）における零点一致、ディリクレGRHの$\beta \in (\frac{1}{2}, 1)$同値条件、および$I_q(s)$のメリン表示と留数公式。
:::

前節の命題 41.2 (3)で得た留数公式

$$
\operatorname{Res}_{s = s_0} I_q(s) = \frac{N_{\mathrm{un}}(s_0) - N_{\mathrm{tw}}(s_0)}{\varphi(q)\,s_0(1 - s_0)}
$$

をじっくり眺めよう。この式を使って$N_{\mathrm{un}}(\rho) = 0$、すなわち「非ひねり側のどの$L(s, \psi)$も点$\rho$で零にならない」ことを結論するには、どんな障害を乗り越える必要があるだろうか。

第$1$の障害は**留数の相殺**である。もし固定した素数$d$に対して非ひねり側と二次ひねり側がたまたま同じ点$\rho$で同じ位数の零点をもってしまい、$N_{\mathrm{un}}(\rho) = N_{\mathrm{tw}}(\rho) > 0$が起きたとすると、分子が$0$になって$I_q(s)$は$s = \rho$で正則になってしまう。すると$R_q(x)$の上界から$I_q(s)$の正則性を導けても、$\rho$の零点を見逃してしまう。

第$2$の障害は**開区間$(0, 1)$上の実零点の可能性**である。<!--ch:landau-positivity..smoothed-reduction-->[第35章](./ch35-landau-positivity-and-oscillation.md)〜[第36章](./ch36-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の$\zeta(s)$では$(0, 1)$上で$\zeta(\sigma) < 0$が既知だったため、実軸$(\beta, \infty)$上に極がないと最初から分かっていた。しかし一般のディリクレ$L$関数$L(s, \psi)$では、実軸区間$(0, 1)$上に実零点が存在しないことは無条件には分かっておらず、仮定として先取りすることもできない。

ところが、次の定理 41.2のように「注目したい領域$\{\operatorname{Re}(s) \ge \beta,\ \lvert\operatorname{Im}(s)\rvert \le H_0\}$の上ですべての$\psi$に対し二次ひねり$L^*(s, \psi\chi_{-d})$が**同時に非消滅**（すなわち$N_{\mathrm{tw}}(s) = 0$）となる素数$d$」を$1$つ選べるならば、これら$2$つの障害が同時に解決する。

小さな模型数値で仕組みを確かめておこう。たとえば$\beta = \frac{3}{5} = 0.6$、$q = 8$（$\varphi(8) = 4$）とし、$\operatorname{Re}(s) \ge \frac{3}{5},\ \lvert\operatorname{Im}(s)\rvert \le H_0$上で$N_{\mathrm{tw}}(s) = 0$が保たれているとする。もし仮に実点$\sigma_c = \frac{3}{4} \in (\frac{3}{5}, 1)$でどれかの$L(s, \psi)$が零点をもって$N_{\mathrm{un}}(\frac{3}{4}) \ge 1$となったとすると、$\sigma_c(1 - \sigma_c) = \frac{3}{4}\cdot\frac{1}{4} = \frac{3}{16} > 0$と$N_{\mathrm{tw}}(\frac{3}{4}) = 0$により、$I_8(s)$の$s = \frac{3}{4}$における留数は

$$
\operatorname{Res}_{s = 3/4} I_8(s) = \frac{N_{\mathrm{un}}(3/4) - 0}{4 \cdot (3/16)} \ge \frac{4}{3} > 0
$$

と**必ず正**になる。すると片側差$A(x) = x(x^{\beta - 1} - R_8(x))$のメリン変換$M_A(s) = \frac{1}{s - 3/5} - I_8(s)$は$s = \frac{3}{4}$に**負の留数**をもつため、実軸右側$\sigma \to \frac{3}{4}+$から近づくと$-\infty$へ発散する。これは十分大きな$x$での非負性$A(x) \ge 0$と真っ向から矛盾し<!--mn:mn-41-5-->、結果として実軸$(0, 1)$に零点がないことを一切仮定せずに実極の存在が排除されるのである。

::: margin mn-41-5 | 二次ひねり非消滅の二重の働き | 実極の存在が排除されるのである
実極$s = \sigma_c \in (\beta, 1)$で$N_{\mathrm{tw}}(\sigma_c) = 0$なら$I_q(s)$の留数が正となり、$-I_q(s)$の符号反転によって$M_A(\sigma) \to -\infty$（$\sigma \to \sigma_c+$）が強制されて非負尾部と矛盾します。さらに目的の点$\rho$でも$N_{\mathrm{tw}}(\rho) = 0$ゆえ留数の相殺が起きず、$I_q$の正則性から$N_{\mathrm{un}}(\rho) = 0$が直ちに結論できます。
:::

この決定的な素数$d$の存在保証は、二次ひねり族に対する零点密度評価という深い解析的定理から得られる（<!--ref:dirichlet-grh#col-41-01|章末余白コラム-->[章末余白コラム](#col-41-01)<!--/ref-->で概略を補足する）。本節では証明の根拠を曖昧にしないため、[`[Ser26]`](../references/bibliography.md#bib-ser26)および[`[Rub26]`](../references/bibliography.md#bib-rub26)短縮版解説v1.5.15から正確な仮定と結論を明示して次の定理を**【引用】**する。

<a id="thm-41-2"></a>
> **定理 41.2（二次ひねり族の同時非消滅【引用】）**
> 正整数$N \in \mathbb{N}$と、$\gcd(a, N) = 1$を満たす剰余類$a \in \mathbb{Z}$であって「$d \equiv a \pmod N$を満たすすべての素数$d \in \mathcal{P}$が$d \equiv 7 \pmod 8$かつ$\gcd(N, d) = 1$を満たす」ものをとる。さらに実数$\beta > \frac{1}{2}$および$H_0 \ge 0$を任意に与える。
>
> このとき、$d \equiv a \pmod N$を満たす素数$d \in \mathcal{P}$が存在して、法$N$のすべてのディリクレ指標$\psi \bmod N$と、$\operatorname{Re}(s) \ge \beta$かつ$\lvert\operatorname{Im}(s)\rvert \le H_0$を満たすすべての複素数$s \in \mathbb{C}$に対して
>
> $$
> L^*(s, \psi\chi_{-d}) \ne 0
> $$
>
> が成り立つ（<!--ref:dirichlet-grh#lem-41-1|補題 {n}.1-->[補題 41.1](#lem-41-1)<!--/ref-->より各$\psi\chi_{-d}$は法$Nd$の非主指標なので、これは$L(s, \psi\chi_{-d}) \ne 0$と同値である）。
>
> **出典（【引用】）**：[`[Ser26]`](../references/bibliography.md#bib-ser26) の定理 `` `exists_entireL_quadTwist_ne_zero` ``、および [`[Rub26]`](../references/bibliography.md#bib-rub26) 短縮版解説 v1.5.15。

これで準備はすべて整った。いよいよ[`[Ser26]`](../references/bibliography.md#bib-ser26)の帰着の核心である次の定理（宣言 `` `New.LFunction_ne_zero_of_primeRemainder_le` `` の内容）を、細かい極限と実数の符号も含めて細部まで導き出そう。

<a id="thm-41-3"></a>
> **定理 41.3（二次ひねり残差$R_{q_0}(x)$の片側上界による無零点帰着）**
> 補助法$q_0 \in \mathbb{N}$は$8$の倍数（$8 \mid q_0$）とし、整数$d_0 \in \mathbb{Z}$は$d_0 \equiv 7 \pmod 8$かつ$\gcd(d_0, q_0) = 1$を満たすとする。さらに実数$\beta > \frac{1}{2}$を固定する。
>
> いま、$d \equiv d_0 \pmod{q_0}$を満たす**すべての素数$d \in \mathcal{P}$それぞれに対し**、ある実数閾値$X_d \ge 1$（$X_d$は素数$d$ごとに異なってよい）が存在して、
>
> $$
> \forall x \ge X_d, \qquad R_{q_0}(x) \le x^{\beta - 1}
> $$
>
> が成り立つと仮定する。このとき、法$q_0$のすべてのディリクレ指標$\psi \bmod q_0$と、$\operatorname{Re}(\rho) > \beta$かつ$\rho \ne 1$を満たすすべての複素数$\rho \in \mathbb{C}$に対して
>
> $$
> L(\rho, \psi) \ne 0
> $$
>
> が成り立つ（定理 41.2【引用】の下での帰着定理）。

**証明.** $\operatorname{Re}(\rho) > \beta$かつ$\rho \ne 1$を満たす複素数$\rho \in \mathbb{C}$を$1$つ固定する。もし$\operatorname{Re}(\rho) \ge 1$であれば、<!--ref:dirichlet-grh#prop-41-1|命題 {n}.1-->[命題 41.1](#prop-41-1)<!--/ref--> (2)によりすべての$\psi \bmod q_0$で$L(\rho, \psi) \ne 0$がすでに成り立つ（とくに$\beta \ge 1$の場合はこれだけで完結する）。よって以下では$\frac{1}{2} < \beta < \operatorname{Re}(\rho) < 1$（したがって$\rho \notin \{0, 1\}$）の場合を考える。

**ステップ1（良い素数$d$の選択）.** $8 \mid q_0$であるため、$d \equiv d_0 \pmod{q_0}$を満たす任意の素数$d$は$d \equiv d_0 \equiv 7 \pmod 8$かつ$\gcd(q_0, d) = \gcd(q_0, d_0) = 1$を満たす。そこで$N := q_0,\ a := d_0,\ \beta > \frac{1}{2}$、および$H_0 := \lvert\operatorname{Im}(\rho)\rvert \ge 0$に対して<!--ref:dirichlet-grh#thm-41-2|定理 {n}.2-->[定理 41.2](#thm-41-2)<!--/ref-->【引用】を適用する。するとある素数$d \in \mathcal{P}$（$d \equiv d_0 \pmod{q_0}$）が存在して、$\operatorname{Re}(s) \ge \beta$かつ$\lvert\operatorname{Im}(s)\rvert \le H_0$を満たすすべての$s \in \mathbb{C}$で全$\psi \bmod q_0$に対し$L(s, \psi\chi_{-d}) \ne 0$が成り立つ。すなわちこの範囲の$s$では常に

$$
N_{\mathrm{tw}}(s) = \sum_{\psi \bmod q_0} \operatorname{ord}_s\bigl(L(\cdot, \psi\chi_{-d})\bigr) = 0
$$

である。以下、この素数$d$を固定して$R_{q_0}(x)$と$I_{q_0}(s)$を考える。

**ステップ2（非負尾部関数$A(x)$のメリン変換）.** この素数$d$に対する仮定の閾値$X_d \ge 1$をとり、すべての実数$x \ge 1$に対して

$$
A(x) := x\bigl(x^{\beta - 1} - R_{q_0}(x)\bigr) = x^\beta - x R_{q_0}(x)
$$

と定める。<!--ref:dirichlet-grh#prop-41-2|命題 {n}.2-->[命題 41.2](#prop-41-2)<!--/ref--> (1)より$R_{q_0}$は$[1, \infty)$上の実数値連続関数ゆえ$A$も連続であり、仮定からすべての$x \ge X_d$に対して$A(x) \ge 0$が成り立つ。また$\operatorname{Re}(s) > 1$（$> \beta$）においては<!--ref:dirichlet-grh#prop-41-2|命題 {n}.2-->[命題 41.2](#prop-41-2)<!--/ref--> (2)より

$$
\begin{aligned}
M_A(s)
&:= \int_1^\infty A(x)\,x^{-s - 1}\,dx \\
&= \int_1^\infty x^{\beta - s - 1}\,dx - \int_1^\infty R_{q_0}(x)\,x^{-s}\,dx \\
&= \frac{1}{s - \beta} - I_{q_0}(s)
\end{aligned}
$$

が絶対収束積分として成り立つ。

**ステップ3（ランダウの定理と実極の留数符号による$\sigma_c \le \beta$の証明）.** <!--ref:landau-positivity#cor-35-1|第{n}章 系 {n}.1-->[第35章 系 35.1](./ch35-landau-positivity-and-oscillation.md#cor-35-1)<!--/ref--> (1)を$A(x)$と$X_0 = X_d$へ適用すると、有限区間の積分$I_1(s) := \int_1^{X_d} A(x)x^{-s - 1}\,dx$は整関数であり、$M_A(s)$の収束軸$\sigma_c$（<!--ref:landau-positivity#def-35-1|第{n}章 定義 {n}.1-->[第35章 定義 35.1](./ch35-landau-positivity-and-oscillation.md#def-35-1)<!--/ref-->）は$\sigma_c \le 1$を満たす（$\operatorname{Re}(s) > 1$で絶対収束するため）。

さらに<!--ref:landau-positivity#thm-35-1|第{n}章 定理 {n}.1-->[第35章 定理 35.1](./ch35-landau-positivity-and-oscillation.md#thm-35-1)<!--/ref--> (2)より$M_A(s)$は開半平面$\{\operatorname{Re}(s) > \sigma_c\}$上で正則であり、右辺の有理型関数$\frac{1}{s - \beta} - I_{q_0}(s)$と$\{\operatorname{Re}(s) > 1\}$上で一致するため、有理型一致の定理（<!--ref:argument-products#prop-9-1|第{n}章 命題 {n}.1-->[第9章 命題 9.1](./ch09-argument-principle-and-rouche.md#prop-9-1)<!--/ref-->）によって$\{\operatorname{Re}(s) > \max(\beta, \sigma_c)\}$全域で$M_A(s) = \frac{1}{s - \beta} - I_{q_0}(s)$が成り立つ。

ここで**$\sigma_c \le \beta$**であることを示そう（開区間$(0, 1)$上に$L(s, \psi)$の実零点がないことは一切仮定しない）。背理法により$\sigma_c > \beta$と仮定する。すると$\beta < \sigma_c \le 1$ゆえ$\sigma_c \in \mathbb{R}$は有限である。

もし$\frac{1}{s - \beta} - I_{q_0}(s)$が実点$s = \sigma_c$で正則であれば、ある小円板$D(\sigma_c, r) \subset \{\operatorname{Re}(s) > \beta\}$上でも正則となり、$M_A(s)$が$s = \sigma_c$の開近傍へ正則延長されて<!--ref:landau-positivity#cor-35-1|第{n}章 系 {n}.1-->[第35章 系 35.1](./ch35-landau-positivity-and-oscillation.md#cor-35-1)<!--/ref--> (1)および<!--ref:landau-positivity#thm-35-1|定理 {n}.1-->[定理 35.1](./ch35-landau-positivity-and-oscillation.md#thm-35-1)<!--/ref--> (2)に反する。

$\frac{1}{s - \beta}$は$s = \sigma_c > \beta$で正則ゆえ、有理型関数$I_{q_0}(s)$が$s = \sigma_c$に極をもたなければならない。ところが<!--ref:dirichlet-grh#prop-41-2|命題 {n}.2-->[命題 41.2](#prop-41-2)<!--/ref--> (3)により$s = 1$は$I_{q_0}(s)$の除去可能特異点（正則点）であるから、$\sigma_c \ne 1$、すなわち

$$
\frac{1}{2} < \beta < \sigma_c < 1
$$

が確定する。実点$\sigma_c$は$\operatorname{Re}(\sigma_c) > \beta$かつ$\lvert\operatorname{Im}(\sigma_c)\rvert = 0 \le H_0$を満たすから、ステップ1の素数$d$の選び方より$N_{\mathrm{tw}}(\sigma_c) = 0$である。さらに<!--ref:dirichlet-grh#prop-41-2|命題 {n}.2-->[命題 41.2](#prop-41-2)<!--/ref--> (3)より$I_{q_0}(s)$は$s = \sigma_c \notin \{0, 1\}$に極をもつため留数が非零、すなわち$N_{\mathrm{un}}(\sigma_c) \ge 1$であり、$\sigma_c(1 - \sigma_c) > 0$と合わせて

$$
\kappa := \operatorname{Res}_{s = \sigma_c} I_{q_0}(s) = \frac{N_{\mathrm{un}}(\sigma_c)}{\varphi(q_0)\,\sigma_c(1 - \sigma_c)} > 0
$$

が成り立つ。すると$M_A(s) = \frac{1}{s - \beta} - I_{q_0}(s)$は$s = \sigma_c$に単純極をもち、$s = \sigma_c$の穿孔近傍で正則な関数$h(s)$を用いて

$$
M_A(s) = \frac{-\kappa}{s - \sigma_c} + h(s)
$$

と書ける。実数$\sigma \to \sigma_c+$のとき$-\frac{\kappa}{\sigma - \sigma_c} \to -\infty$であり$h(\sigma) \to h(\sigma_c)$（有限）であるから、$\lim_{\sigma \to \sigma_c+} M_A(\sigma) = -\infty$となる。

他方、任意の実数$\sigma > \sigma_c$では$x \ge X_d$で$A(x) \ge 0$ゆえ、

$$
M_A(\sigma) = I_1(\sigma) + \int_{X_d}^\infty A(x)\,x^{-\sigma - 1}\,dx \ge I_1(\sigma)
$$

が成り立つ。$I_1$は整関数（とくに$\sigma_c$で連続）ゆえ$\lim_{\sigma \to \sigma_c+} I_1(\sigma) = I_1(\sigma_c) \in \mathbb{R}$であり、$\sigma \to \sigma_c+$で$M_A(\sigma)$が$-\infty$へ発散することと矛盾する。したがって$\sigma_c \le \beta$でなければならない。

**ステップ4（$\{\operatorname{Re}(s) > \beta\}$での正則性と$L(\rho, \psi) \ne 0$の結論）.** $\sigma_c \le \beta$が示されたので、$M_A(s)$は開半平面$\{\operatorname{Re}(s) > \beta\}$全体で正則であり、$I_{q_0}(s) = \frac{1}{s - \beta} - M_A(s)$も$\{\operatorname{Re}(s) > \beta\}$全体で正則となる。

固定した点$\rho$は$\operatorname{Re}(\rho) > \beta > \frac{1}{2}$かつ$\rho \ne 1$（よって$\rho \notin \{0, 1\}$）を満たすため、$I_{q_0}(s)$は$s = \rho$で正則であり、$\operatorname{Res}_{s = \rho} I_{q_0}(s) = 0$である。さらに$\operatorname{Re}(\rho) > \beta$かつ$\lvert\operatorname{Im}(\rho)\rvert = H_0$よりステップ1から$N_{\mathrm{tw}}(\rho) = 0$が成り立つ。したがって<!--ref:dirichlet-grh#prop-41-2|命題 {n}.2-->[命題 41.2](#prop-41-2)<!--/ref--> (3)の留数公式より

$$
0 = N_{\mathrm{un}}(\rho) - N_{\mathrm{tw}}(\rho) = \sum_{\psi \bmod q_0} \operatorname{ord}_\rho\bigl(L(\cdot, \psi)\bigr)
$$

が得られる。各項$\operatorname{ord}_\rho\bigl(L(\cdot, \psi)\bigr)$は$L(s, \psi)$の正則点$\rho \ne 1$における零点の位数（非負整数）であるから、和が$0$であることはすべての$\psi \bmod q_0$に対して$\operatorname{ord}_\rho\bigl(L(\cdot, \psi)\bigr) = 0$、すなわち$L(\rho, \psi) \ne 0$を意味する。$\blacksquare$

定理 41.3を具体的な補助法$q_0 = 18480 q'$と基準類$d_0 = q_0/2 - 1$に適用すれば、任意の対象法$q' \in \mathbb{N}$の指標に対する$\operatorname{Re}(s) > \beta$無零点性が引き出され、ディリクレGRHとリーマン予想の証明が$R_{q_0}(x) \le x^{\beta - 1}$の評価へ帰着される。次の系でその条件を正確に確かめよう。

<a id="cor-41-1"></a>
> **系 41.1（補助法$q_0 = 18480 q'$への適用とディリクレGRH・リーマン予想の帰着）**
> 任意の対象法$q' \in \mathbb{N}$（$q' = 1$も含む）に対し、
>
> $$
> q_0 := 18480 q', \qquad d_0 := \frac{q_0}{2} - 1 = 9240 q' - 1
> $$
>
> とおくと、$8 \mid q_0$、$d_0 \equiv 7 \pmod 8$、$\gcd(d_0, q_0) = 1$、および$q' \mid q_0$が成り立つ。
>
> したがって、すべての$q' \in \mathbb{N}$とすべての$\beta \in (\frac{1}{2}, 1)$について、$d \equiv d_0 \pmod{q_0}$を満たすすべての素数$d \in \mathcal{P}$ごとに十分大きなすべての実数$x \ge X_d$で片側上界$R_{q_0}(x) \le x^{\beta - 1}$が成り立つならば、<!--ref:dirichlet-grh#thm-41-2|定理 {n}.2-->[定理 41.2](#thm-41-2)<!--/ref-->【引用】の下でディリクレ$L$関数の一般化リーマン予想（<!--ref:dirichlet-grh#def-41-1|定義 {n}.1-->[定義 41.1](#def-41-1)<!--/ref-->、とくに$q' = 1,\ q_0 = 18480,\ d_0 = 9239$としてリーマンゼータ関数$\zeta(s)$のリーマン予想）が従う。

**証明.** まず$18480 = 16 \times 1155 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$であるから、$8 \mid q_0$であり、また$9240 = 8 \times 1155$より$d_0 = 8(1155 q') - 1 \equiv 7 \pmod 8$となる。さらに$q_0 - 2d_0 = 2$かつ$d_0$は奇数であるから、$\gcd(d_0, q_0)$は$2$の約数かつ奇数ゆえ$\gcd(d_0, q_0) = 1$である。明らかに$q' \mid q_0$が成り立つ。

いま仮定より、各$q' \in \mathbb{N}$と各$\beta \in (\frac{1}{2}, 1)$に対して$(q_0, d_0, \beta)$は<!--ref:dirichlet-grh#thm-41-3|定理 {n}.3-->[定理 41.3](#thm-41-3)<!--/ref-->の条件をすべて満たす。よって同定理から、すべての$\psi \bmod q_0$と$\operatorname{Re}(s) > \beta\ (s \ne 1)$に対して$L(s, \psi) \ne 0$が従う。

ここで法$q'$の任意のディリクレ指標$\chi \bmod q'$をとる。$q' \mid q_0$より$\psi(n) := \chi_{0, q_0}(n)\chi(n)$は$\chi$から誘導された法$q_0$のディリクレ指標であり（<!--ref:dirichlet-characters#thm-37-2|第{n}章 定理 {n}.2-->[第37章 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->）、$\chi$と$\psi$は同じ導手$f$と原始指標$\chi^*$を共有する。

したがって<!--ref:dirichlet-grh#prop-41-1|命題 {n}.1-->[命題 41.1](#prop-41-1)<!--/ref--> (3)より、$\operatorname{Re}(s) > 0\ (s \ne 1)$において$L(s, \chi)$の零点集合と$L(s, \psi)$の零点集合は一致し、よって$\operatorname{Re}(s) > \beta\ (s \ne 1)$上で$L(s, \chi) \ne 0$が成り立つ。すべての$q' \in \mathbb{N}$と$\beta \in (\frac{1}{2}, 1)$でこれが成立するため、<!--ref:dirichlet-grh#thm-41-1|定理 {n}.1-->[定理 41.1](#thm-41-1)<!--/ref-->の(4) $\implies$ (1)によりディリクレGRH（および$q' = 1$としてリーマン予想）が導かれる。$\blacksquare$

ここで、<!--ch:smoothed-reduction-->[第36章](./ch36-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の帰着と本章の帰着の違いを簡潔に対比しておこう。<!--ch:smoothed-reduction-->[第36章](./ch36-landau-theorem-and-smoothed-reduction.md)<!--/ch-->で証明した<!--ref:smoothed-reduction#thm-36-1|第{n}章 定理 {n}.1-->[第36章 定理 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#thm-36-1)<!--/ref-->は、$\zeta(s)$単体の残差$G(x)$（<!--ref:smoothed-reduction#def-36-1|定義 {n}.1-->[定義 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#def-36-1)<!--/ref-->）に対して、任意に大きい$Y$の**長い窓区間$[Y, Y^{3/2}]$の内部だけ**で片側上界を得る原版解説[`[Rub26]`](../references/bibliography.md#bib-rub26)ゼータ版（v2）の枠組みに対応する。

他方、本章の定理 41.3と系 41.1が扱うのは、各素数$d \equiv d_0 \pmod{q_0}$ごとに**十分大きなすべての実数$x \ge X_d$**における二重フィルタ残差$R_{q_0}(x)$の片側上界であり、実軸$(0, 1)$の無零点性を仮定せずに二次ひねりの同時非消滅で実極符号と留数相殺を同時に捌く短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の枠組みである（両経路の正確な比較は<!--ch:long-window-comparison-->[第53章](../outline.md#ch-long-window-comparison)<!--/ch-->で行う）。

::: tip ここを覚えておこう（後の章への伏線）：なぜ$q_0 = 18480 q'$と$d \equiv 7 \pmod 8$を選ぶのか
第V部で組み上げた二重フィルタ$\lambda(n) = \Lambda(n)(1 - \chi_{-d}(n))\mathbf{1}_{n \equiv 1 \pmod{q_0}}$と$q_0 = 18480 q'$の選択は、続く第VI部・第VII部でそのまま算術的・保型的な舞台に接続します。
1. **虚$2$次体$\mathbb{Q}(\sqrt{-d})$と不活性素数（<!--ch:number-fields..dedekind-hecke-->[第42章](../outline.md#ch-number-fields)〜[第44章](../outline.md#ch-dedekind-hecke)<!--/ch-->）**
   $d \equiv 7 \pmod 8$の素数は虚$2$次体$K = \mathbb{Q}(\sqrt{-d})$の基本判別式$\Delta = -d$を与え、$\chi_{-d}(p) = -1$を満たす素数$p$がちょうど$K$で分解しない**不活性素数**に対応します。重み$1 - \chi_{-d}(p)$が$+2$となる素数$p$こそ、不活性素数として<!--ch:cm-theta-behrend-->[第47章](../outline.md#ch-cm-theta-behrend)<!--/ch-->以降で高い可除性を生み出す主役です。
2. **補助法$18480 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$と主要不等式$(\star)$の完結（<!--ch:behrend-iwasawa-tower..main-inequality-->[第48章](../outline.md#ch-behrend-iwasawa-tower)〜[第52章](../outline.md#ch-main-inequality)<!--/ch-->）**
   合同条件$n \equiv 1 \pmod{q_0}$と$18480 \mid q_0$および$d_0 = q_0/2 - 1 \equiv 7 \pmod 8$は、後続の連鎖テータリフトにおいて符号条件や局所レベル条件が互いに干渉しないよう整える働きを担います。そして<!--ch:main-inequality-->[第52章](../outline.md#ch-main-inequality)<!--/ch-->で定理A・B・Cを結合した主要不等式$(\star)$から実際に十分大きなすべての実数$x \ge X_d$で$R_{q_0}(x) \le x^{\beta - 1}$が導かれ、本章の系 41.1を通じてディリクレGRHとリーマン予想の証明が完結します。
:::

---

<a id="sec-41-4"></a>
## §41.4 演習問題

---

<a id="col-41-01"></a>
::: info 章末余白コラム：二次ひねり族の零点密度評価と算術級数の級数比較
#### 1. 悪い素数$d$を数える零点密度評価（【引用】）

<!--ref:dirichlet-grh#sec-41-3|§{n}.3-->[§41.3](#sec-41-3)<!--/ref-->の<!--ref:dirichlet-grh#thm-41-2|定理 {n}.2-->[定理 41.2](#thm-41-2)<!--/ref-->（[`[Ser26]`](../references/bibliography.md#bib-ser26) の `` `exists_entireL_quadTwist_ne_zero` `` および [`[Rub26]`](../references/bibliography.md#bib-rub26) 短縮版解説 v1.5.15）では、固定した$N \in \mathbb{N}$、単元剰余類$a \pmod N$（$d \equiv a \pmod N$なる素数$d$はすべて$d \equiv 7 \pmod 8$かつ$\gcd(N, d) = 1$）、$\beta > \frac{1}{2}$、$H_0 \ge 0$に対し、箱領域

$$
\mathcal{B}(\beta, H_0) := \bigl\{s \in \mathbb{C} : \operatorname{Re}(s) \ge \beta,\ \lvert\operatorname{Im}(s)\rvert \le H_0\bigr\}
$$

の内部で「すべての$\psi \bmod N$の二次ひねり$L^*(s, \psi\chi_{-d})$が同時に零点をもたない」ような素数$d \equiv a \pmod N$の存在を用いた。$\beta \ge 1$では<!--ref:dirichlet-grh#prop-41-1|命題 {n}.1-->[命題 41.1](#prop-41-1)<!--/ref--> (2)より全素数$d$で無零点ゆえ、本質的なのは$\frac{1}{2} < \beta < 1$の場合である。

ここで$\beta = \frac{1}{2} + 9\delta$（$0 < \delta < \frac{1}{18}$）とおき、$\mathcal{P}(N, a) := \{d \in \mathcal{P} : d \equiv a \pmod N\}$の中で「少なくとも$1$つの$\psi \bmod N$に対し$L^*(s, \psi\chi_{-d})$が$\mathcal{B}(\beta, H_0)$内に零点をもつ」ような**悪い素数**全体の集合を$\mathcal{E} \subseteq \mathcal{P}(N, a)$とする。

[`[Ser26]`](../references/bibliography.md#bib-ser26)および[`[Rub26]`](../references/bibliography.md#bib-rub26) v1.5.15が外部の解析的入力として用いている零点密度評価（大篩法と平均値評価の系譜に属する二次指標族の零点密度定理、本書では証明せず**【引用】**とする）によれば、任意の$X \ge 2$に対して悪い素数の個数は

$$
\#\{d \in \mathcal{E} : d \le X\} = O_{N, H_0, \delta}\!\left(X^{1 - \delta/2}\right)
$$

で上から抑えられる。つまり$X$以下の自然数に比べても、悪い素数の個数は冪指数$\delta/2 > 0$の分だけ疎にしか現れない。

#### 2. 算術級数の逆素数和発散との比較原理

では、この冪の節約$X^{1 - \delta/2}$から、なぜ「良い素数$d \in \mathcal{P}(N, a) \setminus \mathcal{E}$が存在する」ことが初等的に導かれるのだろうか。ここで重要になるのは、算術級数の素数定理（$\pi(X; N, a) \sim \frac{X}{\varphi(N)\log X}$）を**使わなくてよい**という点である。なぜなら算術級数の素数定理を精密に証明するには$L(s, \chi)$の無零点領域や明示公式の知識が重くなる一方、私たちはすでに<!--ch:primes-in-progressions-->[第39章](./ch39-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->（<!--ref:primes-in-progressions#thm-39-2|定理 {n}.2-->[定理 39.2](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#thm-39-2)<!--/ref-->）で、任意の$\gcd(a, N) = 1$に対し**無条件に**

$$
\sum_{d \in \mathcal{P}(N, a)} \frac{1}{d} = +\infty
$$

を証明しているからである。

仮定より$\mathcal{P}(N, a)$の素数$d$はすべて$d \equiv 7 \pmod 8$を満たすので$d \ge 7 > e$、したがって$\log d > 1$である。よって各項ごとに$\frac{\log d}{d} > \frac{1}{d}$が成り立ち、比較判定法から合同類$\mathcal{P}(N, a)$全体にわたる重み付き逆数和も発散する：

$$
\sum_{d \in \mathcal{P}(N, a)} \frac{\log d}{d} = +\infty.
$$

一方、悪い素数の集合$\mathcal{E}$にわたる和を二進区間$2^k \le d < 2^{k + 1}$（$k \in \mathbb{N}$）ごとに切り分けて上界評価【引用】を代入すると、定数$C = C(N, H_0, \delta) > 0$を用いて

$$
\begin{aligned}
\sum_{d \in \mathcal{E}} \frac{\log d}{d}
&\le \sum_{k=1}^\infty \sum_{\substack{d \in \mathcal{E} \\ 2^k \le d < 2^{k+1}}} \frac{\log d}{d} \\
&\le \sum_{k=1}^\infty \frac{(k + 1)\log 2}{2^k}\,\#\bigl\{d \in \mathcal{E} : d < 2^{k+1}\bigr\} \\
&\le C\,(2^{1 - \delta/2}\log 2)\sum_{k=1}^\infty (k + 1)\,2^{-k\delta/2} < \infty
\end{aligned}
$$

となり、$\delta > 0$（よって公比$2^{-\delta/2} < 1$）のおかげで**悪い素数全体の重み和は有限値に収束する**。

発散する正項級数から収束する部分級数を差し引いても発散は変わらないため、

$$
\sum_{d \in \mathcal{P}(N, a) \setminus \mathcal{E}} \frac{\log d}{d} = +\infty
$$

が従い、とくに良い素数からなる集合$\mathcal{P}(N, a) \setminus \mathcal{E}$は空ではあり得ず、無数の良い素数$d$を含むことが結論される。<!--ref:primes-in-progressions#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#thm-39-2)<!--/ref-->（あるいは同値な算術級数のチェビシェフ型素数逆数和評価）がここで直接活躍し、循環論法のない帰着が成立しているのである。
:::
