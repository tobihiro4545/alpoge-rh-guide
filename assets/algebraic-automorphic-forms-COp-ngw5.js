const $=`# 第<!--chnum:algebraic-automorphic-forms-->64<!--/chnum-->章 総定値ユニタリ群と二重剰余類——局所格子の貼り合わせと代数的保型形式の空間

<!--ch:hermitian-lattices..hermitian-class-finiteness-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第63章](./ch63-hermitian-reduction-and-class-finiteness.md)<!--/ch-->ではCM体上の総正定値エルミート格子とその属を定め、固定した属の類数および自己同型群の有限性を証明した（<!--ref:hermitian-class-finiteness#sec-63-3|第{n}章 §{n}.3-->[第63章 §63.3](./ch63-hermitian-reduction-and-class-finiteness.md#sec-63-3)<!--/ref-->）。とくに<!--ref:hermitian-class-finiteness#sec-63-4|第{n}章 §{n}.4-->[第63章 §63.4](./ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->の<!--ref:hermitian-class-finiteness#prop-63-2|命題 {n}.2-->[命題 63.2](./ch63-hermitian-reduction-and-class-finiteness.md#prop-63-2)<!--/ref-->では、ガウス整数環$\\mathbb{Z}[i]$上のグラム行列$H_1 = \\operatorname{diag}(1, 5)$が定める属$\\operatorname{Gen}(L_1)$が大域非同型なちょうど$2$類$L_1, L_2$からなり、それぞれの自己同型群の位数が$\\#\\operatorname{Aut}(L_1) = 16$と$\\#\\operatorname{Aut}(L_2) = 8$の有限群になることを確かめた。

では、この有限個の格子類の上で保型形式を組み立てようとするとき、第XI部の<!--ch:modular-forms-theta..lattice-theta-poincare-->[第59章](./ch59-lattice-theta-and-modular-forms.md)〜[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->の古典的モジュラー形式と何が決定的に変わるのだろうか。$\\mathrm{SL}_2(\\mathbb{R})$では（<!--ch:lattice-theta-poincare-->[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->では$\\mathbb{H}$への作用のみを導入したが、すぐ後の<!--ref:algebraic-automorphic-forms#sec-64-1|§{n}.1-->[§64.1](#sec-64-1)<!--/ref-->で対応$g\\mathrm{SO}(2) \\mapsto g \\cdot i$により確かめる通り）基点$i \\in \\mathbb{H}$を固定する部分群$\\mathrm{SO}(2)$による商が連続的な上半平面$\\mathbb{H}$を与えるのに対し、総正定値ユニタリ群ではすべての実埋め込みで群自体がコンパクトになり、連続的な対称領域が$1$点に潰れてしまう。しかも<!--ref:hermitian-lattices#def-62-4|第{n}章 §{n}.2 定義 {n}.4-->[第62章 §62.2 定義 62.4](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref-->で定義した法$N$の合同レベル構造（<!--ref:hermitian-class-finiteness#thm-63-1|第{n}章 定理 {n}.1-->[第63章 定理 63.1](./ch63-hermitian-reduction-and-class-finiteness.md#thm-63-1)<!--/ref-->で有限性を証明）には、法$4$で等長に見えても法$8$や$2$進整数環へ持ち上がらない「見かけの印」が混ざり得る。

そこで本章では、すべての素数$p$の局所ユニタリ群を束ねた**有限アデール群**$G_f$を舞台に据え、局所格子の貼り合わせとその逆操作によって基準レベル$K_0$の二重剰余類集合$X_{K_0}$を属の類集合と、主合同レベル$K_0(N)$の$X_{K_0(N)}$を持ち上げ可能な印付きの類集合と（<!--ref:algebraic-automorphic-forms#sec-64-3|§{n}.3-->[§64.3](#sec-64-3)<!--/ref-->）それぞれ$1$対$1$に結ぶ。その上で、一般のコンパクト開部分群$K \\subset G_f$に対して$X_K = G(F)\\backslash G_f / K$と安定化群$\\Gamma_i$が有限になること、ならびに**代数的保型形式**の空間$M(K, W)$が安定化群の固定空間の有限直和$\\bigoplus_{i=1}^t W^{\\Gamma_i}$へ分解することを証明し、次章<!--ch:mass-inner-product-theta-->[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->の質量重み付き内積へ引き渡す。

---

<a id="sec-64-1"></a>
## §64.1 総定値ユニタリ群

::: prereq
### CM体と内在的複素共役 | <!--ref:cm-fields-inert-primes#def-55-1|第{n}章 §{n}.1 定義 {n}.1-->[第55章 §55.1 定義 55.1](./ch55-cm-fields-and-inert-primes.md#def-55-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-55-1|命題 {n}.1-->[命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref-->
総実体$F = E^+$上の総虚$2$次拡大としてのCM体$E$、すべての複素埋め込みで複素共役に一致する内在的複素共役$\\tau_E$、および$\\sigma(\\beta^2) < 0$なる生成元$\\beta$。

### 総正定値エルミート空間・$\\mathcal{O}_E$-格子と有理トレース形式 | <!--ref:hermitian-lattices#def-62-1|第{n}章 定義 {n}.1-->[第62章 定義 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-1)<!--/ref-->・<!--ref:hermitian-lattices#def-62-2|定義 {n}.2-->[定義 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-2)<!--/ref-->・<!--ref:hermitian-lattices#thm-62-1|定理 {n}.1-->[定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref-->
第$1$変数$\\tau_E$-反線形・第$2$変数$E$-線形の総正定値エルミート形式$h$、ユニタリ群$\\mathrm{U}(V, h)$、$\\mathcal{O}_E$-格子の$\\mathbb{Z}$-自由性、および有理トレース形式$B$。

### $p$進整数環・属と合同レベル構造 | <!--ref:hermitian-lattices#def-62-3|第{n}章 定義 {n}.3-->[第62章 定義 62.3](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-3)<!--/ref-->・<!--ref:hermitian-lattices#lem-62-1|補題 {n}.1-->[補題 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#lem-62-1)<!--/ref-->・<!--ref:hermitian-lattices#def-62-4|定義 {n}.4-->[定義 62.4](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref-->・<!--ref:hermitian-lattices#thm-62-2|定理 {n}.2-->[定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref-->
$\\mathbb{Z}_p$と有限分岐逆極限、属$\\operatorname{Gen}(L_0)$と表現行列、法$N$の合同レベル構造、および$p$進同型からの$h$座標の自動一致。
:::

### 実素点のコンパクト性と対称領域の退化

<!--ref:cm-fields-inert-primes#def-55-1|第{n}章 定義 {n}.1-->[第55章 定義 55.1](./ch55-cm-fields-and-inert-primes.md#def-55-1)<!--/ref-->および<!--ref:cm-fields-inert-primes#prop-55-1|命題 {n}.1-->[命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref-->のCM体$E$とその最大総実部分体$F := E^+$（$[F : \\mathbb{Q}] = d \\ge 1,\\ [E : F] = 2$）、内在的複素共役$\\tau_E$を固定する。この上で、<!--ref:hermitian-lattices#def-62-1|第{n}章 定義 {n}.1-->[第62章 定義 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-1)<!--/ref-->の有限次元$E$-ベクトル空間$V$（$\\dim_E V = r \\ge 1$）と総正定値エルミート形式$h\\colon V \\times V \\to E$を$1$つ固定しよう。以下、大域ユニタリ群$\\mathrm{U}(V, h)$を$F$-有理点の群として$G(F) := \\mathrm{U}(V, h)$と記す。<!--ref:hermitian-lattices#def-62-2|第{n}章 定義 {n}.2-->[第62章 定義 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-2)<!--/ref--> (3)のとおり属の格子はいずれもこの$V$内で考えるため、各格子$L$の自己同型群$\\operatorname{Aut}(L)$はすべて$G(F)$の部分群になる。

まず、群$G$の**実素点**における局所群を定めよう。総実体$F$は$[F : \\mathbb{Q}] = d$個の相異なる実埋め込み$\\sigma\\colon F \\hookrightarrow \\mathbb{R}$をもち、各$\\sigma$（またはそれによる完備化$F_\\sigma \\cong \\mathbb{R}$）を$F$の**実素点**（real place）とよぶ。<!--ref:cm-fields-inert-primes#prop-55-1|第{n}章 命題 {n}.1-->[第55章 命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref--> (1)により$E = F(\\beta)$かつ$\\delta := \\beta^2 \\in F^\\times$は全$\\sigma$で$\\sigma(\\delta) < 0$を満たすから、各$\\sigma$に対し

$$
\\iota_\\sigma(x + y\\beta) := \\sigma(x) + i\\sqrt{-\\sigma(\\delta)}\\,\\sigma(y) \\qquad (x, y \\in F)
$$

とおけば$E$の複素埋め込み$\\iota_\\sigma\\colon E \\hookrightarrow \\mathbb{C}$が定まり、$\\iota_\\sigma \\circ \\tau_E = \\overline{\\iota_\\sigma}$を満たす。そこで$V$の$E$-基底$(e_1, \\dots, e_r)$を$1$つ選び、$h$のグラム行列$H := (h(e_j, e_k)) \\in M_r(E)$の像$H_\\sigma := \\iota_\\sigma(H) \\in M_r(\\mathbb{C})$を用いて、実素点$\\sigma$におけるユニタリ群を

$$
G(F_\\sigma) := \\bigl\\{A \\in \\mathrm{GL}_r(\\mathbb{C}) : A^* H_\\sigma A = H_\\sigma\\bigr\\}
$$

と定義する。基底や複素埋め込みを取り替えても同型な位相群が定まる<!--mn:mn-64-1-->。

::: margin mn-64-1 | 基底と埋め込みの取り替え | 基底や複素埋め込みを取り替えても同型な位相群が定まる
基底を$(e_1, \\dots, e_r)C$（$C \\in \\mathrm{GL}_r(E)$）へ変えると$A \\mapsto \\iota_\\sigma(C)^{-1} A \\iota_\\sigma(C)$が同型を与え、共役な埋め込み$\\overline{\\iota_\\sigma}$を選んだ場合も$\\overline{H_\\sigma} = {}^t H_\\sigma$より$A \\mapsto \\overline{A}$が位相群の同型を与えます。
:::

ここで、<!--ref:lattice-theta-poincare#sec-61-1|第{n}章 §{n}.1-->[第61章 §61.1](./ch61-lattice-theta-and-poincare-series.md#sec-61-1)<!--/ref-->で$\\mathbb{H}$への作用を導入した$\\mathrm{SL}_2(\\mathbb{R})$と何が違うのかを直接の計算で比べよう。たとえば不定値対称行列$\\operatorname{diag}(1, -1)$を保つ双曲回転行列$\\begin{pmatrix} \\cosh u & \\sinh u \\\\ \\sinh u & \\cosh u \\end{pmatrix}$（$u \\in \\mathbb{R}$）では成分が$u \\to \\infty$で発散し、$\\mathrm{SL}_2(\\mathbb{R})$も非有界（非コンパクト）な群である。$\\mathrm{SL}_2(\\mathbb{R})$が上半平面$\\mathbb{H}$に一次分数変換$g \\cdot \\tau = \\frac{a\\tau + b}{c\\tau + d}$で作用するとき、任意の$x + iy \\in \\mathbb{H}$（$y > 0$）に対して

$$
g_{x, y} := \\begin{pmatrix} \\sqrt{y} & x/\\sqrt{y} \\\\ 0 & 1/\\sqrt{y} \\end{pmatrix} \\in \\mathrm{SL}_2(\\mathbb{R})
$$

が$g_{x, y} \\cdot i = x + iy$を与えるため基点$i$の軌道は$\\mathbb{H}$全体に広がる。さらに$i$の固定部分群は

$$
\\begin{aligned}
\\frac{ai + b}{ci + d} = i
&\\iff ai + b = -c + di \\\\
&\\iff a = d,\\ b = -c
\\end{aligned}
$$

および$ad - bc = 1$より$a^2 + c^2 = 1$、すなわちコンパクト部分群$\\mathrm{SO}(2)$に一致し、対応$g\\mathrm{SO}(2) \\mapsto g \\cdot i$によって商空間$\\mathrm{SL}_2(\\mathbb{R})/\\mathrm{SO}(2)$が$2$次元の連続的な対称領域$\\mathbb{H}$と全単射に対応する。

これに対し、総正定値エルミート空間$(V, h)$ではすべての実素点$\\sigma$で形式$H_\\sigma$が正定値となる。次節の<!--ref:algebraic-automorphic-forms#thm-64-1|§{n}.2 定理 {n}.1-->[§64.2 定理 64.1](#thm-64-1)<!--/ref--> (1)で証明する通り、各実素点のユニタリ群$G(F_\\sigma)$自体がコンパクト群になる。したがって極大コンパクト部分群として$G(F_\\sigma)$自身をとることになり、商空間$G(F_\\sigma)/G(F_\\sigma)$は$1$点に退化する。実素点に連続的な自由度が残らない代わりに、有限素点側の離散的な二重剰余類集合が算術の舞台になる。

### 合同レベル模型との差異と持ち上げの反例

有限素点側の舞台となる原型は<!--ref:hermitian-lattices#def-62-4|第{n}章 定義 {n}.4-->[第62章 定義 62.4](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref-->と<!--ref:hermitian-class-finiteness#thm-63-1|第{n}章 定理 {n}.1-->[第63章 定理 63.1](./ch63-hermitian-reduction-and-class-finiteness.md#thm-63-1)<!--/ref-->に現れていた。基準格子$L_0 \\subset V$の属$\\operatorname{Gen}(L_0)$に属する格子$L \\subset V$と、法$N \\in \\mathbb{N}$の合同レベル構造$\\eta\\colon L/NL \\xrightarrow{\\sim} L_0/NL_0$の組$(L, \\eta)$に対し、$\\gamma \\in G(F)$は誘導同型$\\overline{\\gamma}\\colon L/NL \\xrightarrow{\\sim} \\gamma(L)/N\\gamma(L)$を介して左から

$$
\\gamma \\cdot (L, \\eta) := \\bigl(\\gamma(L),\\ \\eta \\circ \\overline{\\gamma}^{-1}\\bigr)
$$

と作用する。安定化群$\\operatorname{Aut}(L, \\eta)$も同型類集合$X(L_0; N)$も有限であった。

ただし格子$L$上の法$N$の合同レベル構造（<!--ref:hermitian-lattices#def-62-4|第{n}章 定義 {n}.4-->[第62章 定義 62.4](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref--> (3)）全体の集合$\\Sigma_N(L)$と、有限アデール群の主合同レベルには決定的な違いがある。$E = \\mathbb{Q}(i),\\ V = E,\\ h(x, y) = \\overline{x}y,\\ L = L_0 = \\mathbb{Z}[i],\\ c_0 = 1,\\ N = 4$の具体例を確かめよう。法$4$で$1 + 2i$を掛ける写像$\\eta\\colon \\mathbb{Z}[i]/4\\mathbb{Z}[i] \\to \\mathbb{Z}[i]/4\\mathbb{Z}[i]$をとると、

$$
\\begin{aligned}
\\overline{(1 + 2i)}(1 + 2i)
&= (1 - 2i)(1 + 2i) \\\\
&= 5 \\equiv 1 \\pmod 4
\\end{aligned}
$$

が成り立つため、$\\eta$は$\\mathbb{Z}[i]$-作用と$h$およびトレース形式を法$4$で保つ可逆写像であり、$\\Sigma_4(L_0)$に属する。ところが、$\\eta(1) \\equiv 1 + 2i \\pmod 4$を法$8$へ持ち上げようとすると、$1$の像の候補はすべて$z = (1 + 4a) + (2 + 4b)i$（$a, b \\in \\mathbb{Z}$）の形をとり、そのノルムは

$$
\\begin{aligned}
\\overline{z}z
&= (1 + 4a)^2 + (2 + 4b)^2 \\\\
&= 5 + 8a + 16a^2 + 16b + 16b^2 \\\\
&\\equiv 5 \\not\\equiv 1 \\pmod 8
\\end{aligned}
$$

となるため、法$8$の等長写像にすら（したがって$2$進等長写像には決して）持ち上がらない。

<!--ref:hermitian-lattices#lem-62-1|第{n}章 補題 {n}.1-->[第62章 補題 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#lem-62-1)<!--/ref--> (2)と<!--ref:hermitian-lattices#thm-62-2|定理 {n}.2-->[定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (1)で示したのは「すべての素数冪$p^m$に各々少なくとも$1$つ解があるときに整合的な列を$1$本選べる」ことであり、「法$N$で先に固定した$1$つの解$\\eta$をより高い素数冪へ続けられる」こととは別である。そのため、法$N$の主合同部分群$K_0(N)$を調べるアデール側の二重剰余類では、各素数の局所等長変換から来る<!--mn:mn-64-2-->持ち上げ可能な印$\\eta\\colon L/NL \\xrightarrow{\\sim} L_0/NL_0$だけに対象を限定している（<!--ref:algebraic-automorphic-forms#sec-64-3|§{n}.3-->[§64.3](#sec-64-3)<!--/ref-->で証明する）。異なる素数やレベルを一体に扱うため、全素数の局所群を束ねた**有限アデール群**$G_f$を導入しよう。

::: margin mn-64-2 | 合同レベル構造と主合同レベルの差異 | 各素数の局所等長変換から来る
<!--ch:hermitian-class-finiteness-->[第63章](./ch63-hermitian-reduction-and-class-finiteness.md)<!--/ch-->では類数有限性を初等的に示すため、法$N$の座標条件を満たす同型$\\eta$をすべて$\\Sigma_N(L)$に含めました。一方、アデール群の主合同レベル$K_0(N)$による二重剰余類は各素数$p$の$p$進局所等長写像から来るレベル構造だけを追跡します。
:::

### 有限アデール群の構成と基準レベル

ここでは一般の環のテンソル積を既知とせず、<!--ch:hermitian-lattices-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)<!--/ch-->の行列表示をそのまま用いて有理素数ごとに局所群を並べる（専門書のテンソル積表示との対応は<!--ref:appendix#sec-A-5|{label} §{n}.5-->[巻末補遺 §A.5](./appendix.md#sec-A-5)<!--/ref-->参照）。

$R := \\dim_{\\mathbb{Q}} V = 2dr$とおき、$\\mathcal{O}_E$の整基底$(\\omega_1, \\dots, \\omega_{2d})$、基準格子$L_0 \\subset V$の$\\mathbb{Z}$-基底$\\mathcal{U} = (u_1, \\dots, u_R)$、および$c_0 h(L_0, L_0) \\subseteq \\mathcal{O}_E$なる正整数$c_0 \\in \\mathbb{N}$を固定する。基底$\\mathcal{U}$によって$V = \\mathbb{Q}^R,\\ L_0 = \\mathbb{Z}^R$と同一視し、<!--ref:hermitian-lattices#def-62-4|第{n}章 定義 {n}.4-->[第62章 定義 62.4](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref-->の表現行列$G_0, M_{0, s}, H_{0, l} \\in M_R(\\mathbb{Z})$（$1 \\le s, l \\le 2d$）をとる。

各素数$p \\in \\mathcal{P}$に対して$V_p := \\mathbb{Q}_p^R$、$L_{0, p} := \\mathbb{Z}_p^R$と定める。整基底$(\\omega_1, \\dots, \\omega_{2d})$の乗法表をそのまま$\\mathbb{Q}_p$へ延長した可換$\\mathbb{Q}_p$-代数を$E_p := \\bigoplus_{s=1}^{2d}\\mathbb{Q}_p\\omega_s$と書く（<!--ref:algebraic-automorphic-forms#sec-64-3|§{n}.3-->[§64.3](#sec-64-3)<!--/ref-->の$p = 5$の例で見るように、$E_p$は体になるとは限らない）。また任意の$\\mathcal{O}_E$-格子$L \\subset V$に対し、$L$の$\\mathbb{Z}$-基底が$V_p$内で張る$\\mathbb{Z}_p$-部分加群を$L_p \\subset V_p$と表す。

各素数$p$における**局所ユニタリ群**$G_p$を、$V_p$上で$\\mathcal{O}_E$の各乗法と可換かつトレース形式を保つ自己同型全体

$$
G_p := \\left\\{g_p \\in \\mathrm{GL}_R(\\mathbb{Q}_p) :
\\begin{aligned}
{}^t g_p\\,G_0\\,g_p &= G_0, \\\\
M_{0, s}\\,g_p &= g_p\\,M_{0, s}\\ (1 \\le s \\le 2d)
\\end{aligned}
\\right\\}
$$

として定める。<!--ref:hermitian-lattices#thm-62-2|第{n}章 定理 {n}.2-->[第62章 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (1)のトレース行列の可逆性による復元から、$g_p \\in G_p$はエルミート形式$h$の全係数行列$H_{0, l}$も自動的に保つ。また$L_{0, p}$を保つ局所部分群を

$$
K_{0, p} := \\bigl\\{k_p \\in G_p : k_p L_{0, p} = L_{0, p}\\bigr\\} = G_p \\cap \\mathrm{GL}_R(\\mathbb{Z}_p)
$$

とおく。

$\\mathbb{Z}_p$上の位相を確認しよう。各有限剰余環$\\mathbb{Z}/p^m\\mathbb{Z}$に離散位相を入れると、可算直積$\\prod_{m=1}^\\infty (\\mathbb{Z}/p^m\\mathbb{Z})$は直積位相のもとでコンパクトなハウスドルフ空間になる（チコノフの定理；可算個の有限集合の積ゆえ対角線論法による点列コンパクト性からも従う）。各射影が連続であるため、整合条件$\\pi_{m+1, m}(x_{m+1}) = x_m$の共通部分は閉集合をなし、$\\mathbb{Z}_p$はコンパクトなハウスドルフ位相環である。さらに$M_R(\\mathbb{Z}_p)$の中で$\\mathrm{GL}_R(\\mathbb{Z}_p)$は$\\pi_1(\\det P) \\ne 0 \\in \\mathbb{Z}/p\\mathbb{Z}$という法$p$の条件で決まる開かつ閉な部分集合であり、$G_p$の等式条件も閉集合を定めるから、$K_{0, p}$はコンパクトなハウスドルフ位相群をなす。

そこで**有限アデール群**$G_f$（$G(\\mathbb{A}_{F, f})$とも記す）と**基準開コンパクト部分群**$K_0$を

$$
\\begin{aligned}
G_f &:= \\left\\{(g_p)_{p \\in \\mathcal{P}} \\in \\prod_{p \\in \\mathcal{P}} G_p : \\text{有限個を除く全 } p \\text{ で } g_p \\in K_{0, p}\\right\\}, \\\\
K_0 &:= \\prod_{p \\in \\mathcal{P}} K_{0, p} \\subset G_f
\\end{aligned}
$$

で定める。各$M \\in \\mathbb{N}$に対して主合同部分群を

$$
K_0(M) := \\bigl\\{(k_p)_p \\in K_0 : p \\mid M \\text{ なる各 } p \\text{ で } k_p \\equiv I_R \\pmod{p^{\\nu_p(M)}}\\bigr\\}
$$

とおく。$K_0$には直積位相（チコノフの定理よりコンパクト・ハウスドルフ）を入れ、単位元$1 \\in K_0$の開近傍の基本系として$\\{K_0(M)\\}_{M \\in \\mathbb{N}}$をとる。さらに$G_f$の位相は、各元$g \\in G_f$の開近傍基を平行移動$\\{g K_0(M)\\}_{M \\in \\mathbb{N}}$として定める（各$K_0(M)$は部分群ゆえ$h \\in g K_0(M)$なら$h K_0(M) = g K_0(M)$となり、整合的な開集合系を定める）。

この位相で$G_f$がハウスドルフな局所コンパクト位相群になることを確かめよう。開近傍基を平行移動$g K_0(M)$で定めた非可換群では、積と逆元の連続性を保証するため、任意の$x \\in G_f$による共役で十分細かい主合同部分群$K_0(M D^2)$が$K_0(M)$に収まることを先に押さえる。任意の$x = (x_p)_p \\in G_f$と$M \\in \\mathbb{N}$に対し、有限個を除くすべての素数$p$で$x_p, x_p^{-1} \\in M_R(\\mathbb{Z}_p)$ゆえ、すべての$p \\in \\mathcal{P}$で$D x_p, D x_p^{-1} \\in M_R(\\mathbb{Z}_p)$となる共通の正整数$D \\in \\mathbb{N}$を選べる。任意の$k = (k_p)_p \\in K_0(M D^2)$をとると、全$p \\in \\mathcal{P}$で$k_p - I_R \\in M D^2 M_R(\\mathbb{Z}_p)$であり

$$
\\begin{aligned}
x_p(k_p - I_R)x_p^{-1}
&= \\frac{1}{D^2}(D x_p)(k_p - I_R)(D x_p^{-1}) \\\\
&\\in M \\cdot M_R(\\mathbb{Z}_p)
\\end{aligned}
$$

となる。ゆえに$x_p k_p x_p^{-1} \\in M_R(\\mathbb{Z}_p)$かつ$p \\mid M$なる各$p$で$x_p k_p x_p^{-1} \\equiv I_R \\pmod{p^{\\nu_p(M)}}$を満たす。しかも$k^{-1} \\in K_0(M D^2)$に対しても同様に$(x_p k_p x_p^{-1})^{-1} = x_p k_p^{-1} x_p^{-1} \\in M_R(\\mathbb{Z}_p)$が得られるため、$x_p k_p x_p^{-1} \\in K_{0, p}$となる。これより共役包含関係

$$
x K_0(M D^2) x^{-1} \\subseteq K_0(M)
$$

（対称に$x^{-1}$の役割を入れ替えて$x^{-1} K_0(M D^2) x \\subseteq K_0(M)$）が成り立つ。

各$K_0(M)$が部分群であることから、$x, y \\in G_f$に対してそれぞれ分母を払う$D_x, D_y \\in \\mathbb{N}$をとれば

$$
\\begin{aligned}
\\bigl(x K_0(M D_y^2)\\bigr)\\bigl(y K_0(M)\\bigr)
&= x y \\bigl(y^{-1} K_0(M D_y^2) y\\bigr) K_0(M) \\\\
&\\subseteq x y K_0(M), \\\\
\\bigl(x K_0(M D_x^2)\\bigr)^{-1}
&= x^{-1}\\bigl(x K_0(M D_x^2) x^{-1}\\bigr) \\\\
&\\subseteq x^{-1} K_0(M)
\\end{aligned}
$$

となり、積と逆元の連続性が従う。

また$\\bigcap_{M \\in \\mathbb{N}} K_0(M) = \\{1\\}$より、異なる$2$元$g \\ne h \\in G_f$には$g^{-1} h \\notin K_0(M)$なる$M$が存在し、開近傍$g K_0(M)$と$h K_0(M)$が交わらないからハウスドルフである。各$g \\in G_f$は$K_0$と同相なコンパクト開近傍$g K_0$をもつため、$G_f$は局所コンパクト位相群をなす。

また大域群$G(F)$の元$\\gamma$の表現行列$A_\\gamma \\in \\mathrm{GL}_R(\\mathbb{Q})$と$A_\\gamma^{-1}$も分母をもつ素数が有限個に限られるため、対角埋め込み$G(F) \\hookrightarrow G_f$が得られる。本章を通じて**$G(F)$は$G_f$に左から、レベルを表すコンパクト開部分群$K \\subset G_f$は右から作用する**規約をとる。

<a id="def-64-1"></a>
> **定義 64.1（総定値ユニタリ群の二重剰余類と安定化群）**
> CM体$E/F$（$F = E^+$）上の総正定値エルミート空間$(V, h)$（$\\dim_E V = r \\ge 1$）のユニタリ群を$G := \\mathrm{U}(V, h)$とする。
>
> 1. 有限アデール群$G_f$のコンパクト開部分群$K \\subset G_f$を**レベル**（level）といい、$G(F)$の左乗算と$K$の右乗算による両側軌道集合
>
>    $$
>    X_K := G(F) \\backslash G_f / K
>    $$
>
>    をレベル$K$の**二重剰余類集合**（または類集合）という。
> 2. 各元$g \\in G_f$に対し、左$G(F)$-集合$G_f/K$の点$gK$を固定する元全体の群
>
>    $$
>    \\Gamma_{g, K} := \\operatorname{Stab}_{G(F)}(gK) = \\bigl\\{\\gamma \\in G(F) : \\gamma g K = g K\\bigr\\}
>    $$
>
>    を$gK$の**安定化群**（stabilizer）という。$X_K$の代表元$g_1, \\dots, g_t$を固定したときは$\\Gamma_i := \\Gamma_{g_i, K}$と略記する。

ここで左右の商が何を表すかを言葉で補っておく。とくに$K \\subseteq K_0$のとき、$X_K = G(F) \\backslash G_f / K$において**右から$K$で割る操作**は、各素数$p$で基準局所格子$L_{0, p}$（さらに$K = K_0(N)$では持ち上げ可能な法$N$の印；<!--ref:algebraic-automorphic-forms#sec-64-3|§{n}.3-->[§64.3](#sec-64-3)<!--/ref-->）を保つ局所基底の取り替えをひとまとめにする操作にあたり、**左から$G(F)$で割る操作**は、基礎体$F$上の大域等長変換によって互いに移り合う格子（$K = K_0$のとき属の類）や印付きの格子を同じ類とみなす同一視にあたる。なお一般のコンパクト開部分群$K \\subset G_f$は必ずしも局所格子$L_{0, p}$を保つとは限らないが、次節では$K \\cap K_0$を介して任意の$K$に対する$X_K$と安定化群の有限性を示す。

---

<a id="sec-64-2"></a>
## §64.2 局所格子の貼り合わせ——属との全単射と二重剰余類の有限性

::: prereq
### 中国剰余定理 | <!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->
互いに素な法に対する環同型$\\mathbb{Z}/N\\mathbb{Z} \\cong \\prod_{p \\mid N} \\mathbb{Z}/p^{\\nu_p(N)}\\mathbb{Z}$。

### エルミート格子の$\\mathbb{Z}$-基底と$p$進共通部分 | <!--ref:hermitian-lattices#def-62-1|第{n}章 定義 {n}.1-->[第62章 定義 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-1)<!--/ref-->・<!--ref:hermitian-lattices#thm-62-1|定理 {n}.1-->[定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref-->・<!--ref:hermitian-lattices#lem-62-1|補題 {n}.1-->[補題 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#lem-62-1)<!--/ref-->
総正定値性、$\\mathcal{O}_E$-格子の自由$\\mathbb{Z}$-基底、および$\\mathbb{Q} \\cap \\mathbb{Z}_p = \\mathbb{Z}_{(p)}$と$\\bigcap_p \\mathbb{Z}_{(p)} = \\mathbb{Z}$。

### 属・合同レベル構造と類数有限性 | <!--ref:hermitian-lattices#def-62-4|第{n}章 定義 {n}.4-->[第62章 定義 62.4](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-4)<!--/ref-->・<!--ref:hermitian-lattices#thm-62-2|定理 {n}.2-->[定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref-->・<!--ref:hermitian-class-finiteness#thm-63-1|第{n}章 §{n}.3 定理 {n}.1-->[第63章 §63.3 定理 63.1](./ch63-hermitian-reduction-and-class-finiteness.md#thm-63-1)<!--/ref-->
属$\\operatorname{Gen}(L_0)$と法$N$の合同レベル構造の存在、および自己同型群・類数の有限性。

### ガウス整数上の2類と有限アデール群 | <!--ref:hermitian-lattices#sec-62-3|第{n}章 §{n}.3-->[第62章 §62.3](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-3)<!--/ref-->・<!--ref:hermitian-class-finiteness#sec-63-4|第{n}章 §{n}.4-->[第63章 §63.4](./ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->・<!--ref:hermitian-class-finiteness#prop-63-2|命題 {n}.2-->[命題 63.2](./ch63-hermitian-reduction-and-class-finiteness.md#prop-63-2)<!--/ref-->・<!--ref:algebraic-automorphic-forms#sec-64-1|§{n}.1-->[§64.1](#sec-64-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#def-64-1|定義 {n}.1-->[定義 64.1](#def-64-1)<!--/ref-->
$H_1 = \\operatorname{diag}(1, 5)$と$H_2$で代表される$2$類$L_1, L_2$の決定と自己同型群位数$16, 8$、および$G_f, K_0, K_0(M), X_K$の定義。
:::

### 属との対応と二重剰余類の有限性

総定値群上の代数的保型形式を体系化した**ベネディクト・グロス**（Benedict H. Gross）の論文[\`[Gro99]\`](../references/bibliography.md#bib-gro99)に続き、**マシュー・グリーンバーグ**（Matthew Greenberg）と**ジョン・ヴォイト**（John Voight）の論文[\`[GV]\`](../references/bibliography.md#bib-gv)は古典群上の格子法を整備した。[\`[GV]\`](../references/bibliography.md#bib-gv) Definition 3.4 とその直後（pp. 10–11）は剰余類と属の対応を、Proposition 2.3 と Lemma 2.4 直前の記述（p. 5）はそれぞれ類集合と安定化群の有限性を述べる。Lemma 2.4 の直和分解は<!--ref:algebraic-automorphic-forms#sec-64-4|§{n}.4-->[§64.4](#sec-64-4)<!--/ref-->で導く。

局所格子の貼り合わせとその逆操作を、まず等長条件を課さない貼り合わせの仕組みだけの模型として、最小の$1$次元有理空間$V = \\mathbb{Q}$、基準格子$L_0 = \\mathbb{Z}$で見ておこう。素数$p = 3$だけで$\\frac{1}{3}\\mathbb{Z}_3$に広げ、他のすべての素数$p \\ne 3$では$\\mathbb{Z}_p$のままにして大域空間$\\mathbb{Q}$との共通部分をとると、$\\mathbb{Q} \\cap \\frac{1}{3}\\mathbb{Z}_3 \\cap \\bigcap_{p \\ne 3}\\mathbb{Z}_p = \\frac{1}{3}\\mathbb{Z}$という大域格子がただ$1$つ貼り上がる（分母が$3$の冪しか許されない有理数は$\\frac{1}{3}\\mathbb{Z}$に限られないが、$\\frac{1}{3}\\mathbb{Z}_3$が分母の$3$の冪を$1$次までに抑える）。逆にこの大域格子$\\frac{1}{3}\\mathbb{Z}$から出発して各素数$p$で$\\mathbb{Z}_p$倍に張らせると、$p = 3$では$\\frac{1}{3}\\mathbb{Z}_3$、$p \\ne 3$では$\\mathbb{Z}_p$と元の局所成分がそのまま戻る。次の定理 64.1 は、等長条件を備えた総正定値エルミート空間において基準レベル$K_0$と属$\\operatorname{Gen}(L_0)$の貼り合わせ全単射を確立し、そこから任意のコンパクト開部分群$K \\subset G_f$に対する$X_K$と安定化群の有限性を導くものであり（主合同レベル$K_0(N)$と持ち上げ可能な印の対応は<!--ref:algebraic-automorphic-forms#sec-64-3|§{n}.3-->[§64.3](#sec-64-3)<!--/ref-->で扱う）、(1)〜(4)をすべて<!--ch:hermitian-class-finiteness-->[第63章](./ch63-hermitian-reduction-and-class-finiteness.md)<!--/ch-->から直接証明できる。

<a id="thm-64-1"></a>
> **定理 64.1（実素点のコンパクト性・属との対応および二重剰余類の有限性）**
> CM体$E/F$（$[F : \\mathbb{Q}] = d,\\ [E : F] = 2$）上の総正定値エルミート空間$(V, h)$（$\\dim_E V = r \\ge 1$）、基準$\\mathcal{O}_E$-格子$L_0 \\subset V$、および基準レベル$K_0 \\subset G_f$について次が成り立つ。
>
> 1. **すべての実素点におけるコンパクト性**：任意の実素点$\\sigma\\colon F \\hookrightarrow \\mathbb{R}$に対し、$G(F_\\sigma)$は$r$次ユニタリ群$\\mathrm{U}(r) := \\{A \\in M_r(\\mathbb{C}) : A^* A = I_r\\}$と位相群として同型であり、とくにコンパクトである。有限積$\\prod_{\\sigma\\colon F \\hookrightarrow \\mathbb{R}} G(F_\\sigma) \\cong \\mathrm{U}(r)^d$もコンパクトである。
> 2. **安定化群の表示と代表変更の共役性**：任意のレベル$K \\subset G_f$と$g \\in G_f$に対し$\\Gamma_{g, K} = G(F) \\cap g K g^{-1}$が成り立つ。同じ二重剰余類$x = G(F)gK \\in X_K$の別の代表元$g' = \\gamma_0 g k_0$（$\\gamma_0 \\in G(F),\\ k_0 \\in K$）に対して$\\Gamma_{g', K} = \\gamma_0 \\Gamma_{g, K} \\gamma_0^{-1}$が成り立ち、安定化群の位数は$x \\in X_K$のみに依存する。
> 3. **基準レベル$K_0$と属$\\operatorname{Gen}(L_0)$の等変全単射**：各元$g = (g_p)_p \\in G_f$に対し
>
>    $$
>    L_g := V \\cap \\prod_{p \\in \\mathcal{P}} g_p L_{0, p} = \\bigl\\{v \\in V : \\text{全 } p \\in \\mathcal{P} \\text{ で } v \\in g_p L_{0, p}\\bigr\\}
>    $$
>
>    とおくと、$L_g \\in \\operatorname{Gen}(L_0)$かつ全$p \\in \\mathcal{P}$で$(L_g)_p = g_p L_{0, p}$が成り立つ。写像$g K_0 \\mapsto L_g$は左$G(F)$-等変な全単射$G_f / K_0 \\xrightarrow{\\sim} \\operatorname{Gen}(L_0)$を与え、軌道商の全単射$X_{K_0} \\xrightarrow{\\sim} \\operatorname{Gen}(L_0)/{\\cong}$および各$g \\in G_f$での等式$\\Gamma_{g, K_0} = \\operatorname{Aut}(L_g)$が成り立つ。
> 4. **任意のレベル$K$における二重剰余類と安定化群の有限性**：任意のコンパクト開部分群$K \\subset G_f$に対し、$X_K = \\{x_1, \\dots, x_t\\}$（$t \\in \\mathbb{N}$）は非空の有限集合であり、各代表元$g_i$の安定化群$\\Gamma_i = \\Gamma_{g_i, K}$は$G(F)$の有限部分群である。

**証明.** **(1)** <!--ref:hermitian-lattices#def-62-1|第{n}章 定義 {n}.1-->[第62章 定義 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-1)<!--/ref-->の総正定値性より、$V$の任意の$E$-基底に$h$に関するグラム＝シュミット直交化を$E$上で実行できる（各段階の残差$w \\ne 0$は全$\\sigma$で$\\sigma(h(w, w)) > 0$ゆえ$h(w, w) \\in F^\\times$で割れる）。得られる直交基底$(e_1, \\dots, e_r)$では$h(e_j, e_k) = \\delta_{jk} c_j$（$c_j \\in F^\\times$、全$\\sigma$で$\\sigma(c_j) > 0$）となり、$H_\\sigma = \\operatorname{diag}(\\sigma(c_1), \\dots, \\sigma(c_r))$となる。対角行列$D_\\sigma := \\operatorname{diag}\\bigl(\\sigma(c_1)^{-1/2}, \\dots, \\sigma(c_r)^{-1/2}\\bigr)$による共役$A \\mapsto D_\\sigma^{-1} A D_\\sigma$が位相群の同型$G(F_\\sigma) \\xrightarrow{\\sim} \\mathrm{U}(r)$を与える。

写像$\\Phi\\colon M_r(\\mathbb{C}) \\to M_r(\\mathbb{C})$を$\\Phi(A) := A^* A$と定めると、$\\Phi$は成分の実部・虚部の多項式ゆえ連続であり、$\\mathrm{U}(r) = \\Phi^{-1}(\\{I_r\\})$は$M_r(\\mathbb{C}) \\cong \\mathbb{R}^{2r^2}$の閉集合である。さらに$A \\in \\mathrm{U}(r)$では対角成分$(A^* A)_{kk} = \\sum_{j=1}^r \\lvert A_{jk}\\rvert^2 = 1$（$1 \\le k \\le r$）より$\\sum_{j, k=1}^r \\lvert A_{jk}\\rvert^2 = r$となり$\\mathrm{U}(r)$は有界である。ハイネ＝ボレルの定理により$\\mathrm{U}(r)$と$G(F_\\sigma)$はコンパクトであり、有限積$\\prod_\\sigma G(F_\\sigma) \\cong \\mathrm{U}(r)^d$もコンパクトである。

**(2)** $\\gamma \\in G(F)$と$g \\in G_f$に対して、$\\gamma g K = g K$は$g^{-1}\\gamma g K = K$すなわち$\\gamma \\in g K g^{-1}$と同値ゆえ$\\Gamma_{g, K} = G(F) \\cap g K g^{-1}$を得る。また$g' = \\gamma_0 g k_0$（$\\gamma_0 \\in G(F),\\ k_0 \\in K$）では$k_0 K k_0^{-1} = K$および$\\gamma_0 G(F)\\gamma_0^{-1} = G(F)$より

$$
\\begin{aligned}
\\Gamma_{g', K}
&= G(F) \\cap \\bigl(\\gamma_0 g k_0 K k_0^{-1} g^{-1} \\gamma_0^{-1}\\bigr) \\\\
&= \\gamma_0 \\bigl(G(F) \\cap g K g^{-1}\\bigr) \\gamma_0^{-1} \\\\
&= \\gamma_0 \\Gamma_{g, K} \\gamma_0^{-1}
\\end{aligned}
$$

が成り立つ。内部自己同型$\\gamma \\mapsto \\gamma_0 \\gamma \\gamma_0^{-1}$は群同型$\\Gamma_{g, K} \\xrightarrow{\\sim} \\Gamma_{g', K}$を与えるため、位数は$x \\in X_K$のみに依存する。

**(3)** $g = (g_p)_p \\in G_f$をとる。有限個を除く全$p$で$g_p \\in K_{0, p}$（$g_p L_{0, p} = L_{0, p}$）であり、残る有限個の$p$でも$g_p, g_p^{-1} \\in M_R(\\mathbb{Q}_p)$の分母を払えるから、ある正整数$M \\in \\mathbb{N}$が存在して全$p \\in \\mathcal{P}$で

$$
M L_{0, p} \\subseteq g_p L_{0, p} \\subseteq M^{-1} L_{0, p}
$$

が成り立つ。各$g_p$は乗法行列$M_{0, s}$と可換ゆえ$g_p L_{0, p}$は$\\mathcal{O}_E$-安定であり、共通部分$L_g$も$V$の$\\mathcal{O}_E$-部分加群である。さらに$v \\in V = \\mathbb{Q}^R$が全$p$で$M^{-1}L_{0, p} = M^{-1}\\mathbb{Z}_p^R$に入ることと$Mv \\in \\bigcap_p (\\mathbb{Q}^R \\cap \\mathbb{Z}_p^R) = \\mathbb{Z}^R = L_0$（<!--ref:hermitian-lattices#lem-62-1|第{n}章 補題 {n}.1-->[第62章 補題 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#lem-62-1)<!--/ref--> (1)）は同値ゆえ$M L_0 \\subseteq L_g \\subseteq M^{-1} L_0$を得る。商$M^{-1}L_0 / M L_0 \\cong (\\mathbb{Z}/M^2\\mathbb{Z})^R$は有限であるため$L_g / M L_0$も有限であり、$L_g$は$\\mathbb{Z}$上（したがって$\\mathcal{O}_E$上）有限生成で$V$を張り、$V$内の$\\mathcal{O}_E$-格子をなす。

次に$(L_g)_p = g_p L_{0, p}$を示すため$M L_0 \\subseteq L_g \\subseteq M^{-1}L_0$の商を調べる。$p \\nmid M$では$M \\in \\mathbb{Z}_p^\\times$より$M L_{0, p} = g_p L_{0, p} = M^{-1}L_{0, p}$となり$(L_g)_p = g_p L_{0, p}$が従う。$p \\mid M$では同補題(1)と中国剰余定理（<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (1)を法$M^2$へ適用）から同型

$$
M^{-1}L_0 / M L_0 \\xrightarrow{\\;\\sim\\;} \\prod_{p \\mid M} \\bigl(M^{-1}L_{0, p} / M L_{0, p}\\bigr)
$$

が得られる。部分群$\\prod_{p \\mid M} (g_p L_{0, p} / M L_{0, p})$の逆像が$L_g / M L_0$に一致するため、各$p \\mid M$への射影は$g_p L_{0, p} / M L_{0, p}$への全射となり$g_p L_{0, p} = L_g + M L_{0, p}$を得る。$(L_g)_p \\subseteq g_p L_{0, p}$と$M L_{0, p} \\subseteq (L_g)_p$を合わせて全$p \\in \\mathcal{P}$で$(L_g)_p = g_p L_{0, p}$が成り立つ。

<!--ref:hermitian-lattices#thm-62-1|第{n}章 定理 {n}.1-->[第62章 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref--> (2)より$L_g$の$\\mathbb{Z}$-基底$\\mathcal{W} = \\mathcal{U}Q$（$Q \\in \\mathrm{GL}_R(\\mathbb{Q})$）をとると、各$p$で$Q \\mathbb{Z}_p^R = (L_g)_p = g_p \\mathbb{Z}_p^R$ゆえ$P_p := g_p^{-1}Q \\in \\mathrm{GL}_R(\\mathbb{Z}_p)$である。$g_p \\in G_p$より\${}^t P_p G_0 P_p = {}^t Q G_0 Q = G$と$M_{0, s}P_p = P_p M_s$（$1 \\le s \\le 2d$）を満たし、$L_g \\in \\operatorname{Gen}(L_0)$となる。

$k \\in K_0$なら全$p$で$k_p L_{0, p} = L_{0, p}$ゆえ$L_{gk} = L_g$となり写像$g K_0 \\mapsto L_g$は良定義である。逆に$L_g = L_{g'}$なら全$p$で$g_p L_{0, p} = (L_g)_p = (L_{g'})_p = g'_p L_{0, p}$ゆえ$g^{-1}g' \\in K_0$（$g K_0 = g' K_0$）となり単射である。

全射性を示すため任意の$L \\in \\operatorname{Gen}(L_0)$（$\\mathbb{Z}$-基底$\\mathcal{W} = \\mathcal{U}Q$、$Q \\in \\mathrm{GL}_R(\\mathbb{Q})$、$L = Q\\mathbb{Z}^R$）をとる。$Q, Q^{-1}$の分母に現れない素数$p$では$L_p = Q\\mathbb{Z}_p^R = L_{0, p}$ゆえ$g_p := I_R \\in K_{0, p}$とおく。残る有限個の素数$p$では$L \\cong_p L_0$を与える$P_p \\in \\mathrm{GL}_R(\\mathbb{Z}_p)$により$g_p := Q P_p^{-1}$とおくと、$g_p L_{0, p} = Q\\mathbb{Z}_p^R = L_p$であり、$G = {}^t Q G_0 Q = {}^t P_p G_0 P_p$から\${}^t g_p G_0 g_p = G_0$、また$\\mathbb{Z}$-基底を変えた乗法行列の関係$M_{0, s}Q = Q M_s$と$M_{0, s}P_p = P_p M_s$から$M_{0, s} g_p = g_p M_{0, s}$が従い$g_p \\in G_p$となる。

こうして定まる$g = (g_p)_p \\in G_f$は全$p \\in \\mathcal{P}$で$(L_g)_p = g_p L_{0, p} = L_p = Q\\mathbb{Z}_p^R$を満たす。各$p$の共通部分$V \\cap L_p$に$Q^{-1}$を作用させると、<!--ref:hermitian-lattices#lem-62-1|第{n}章 補題 {n}.1-->[第62章 補題 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#lem-62-1)<!--/ref--> (1)より$Q^{-1}(V \\cap L_p) = \\mathbb{Q}^R \\cap \\mathbb{Z}_p^R = \\mathbb{Z}_{(p)}^R$となる。全$p \\in \\mathcal{P}$にわたり共通部分をとると$\\bigcap_{p \\in \\mathcal{P}} \\mathbb{Z}_{(p)}^R = \\mathbb{Z}^R$が得られるから、$L_g = \\bigcap_{p \\in \\mathcal{P}}(V \\cap L_p) = Q\\mathbb{Z}^R = L$が従う。

最後に$\\gamma \\in G(F)$では全$p$で$\\gamma g_p L_{0, p} = (\\gamma(L_g))_p$ゆえ$L_{\\gamma g} = \\gamma(L_g)$（左$G(F)$-等変性）が成り立つ。これより軌道商の全単射$X_{K_0} \\xrightarrow{\\sim} \\operatorname{Gen}(L_0)/{\\cong}$と安定化群の一致$\\Gamma_{g, K_0} = \\operatorname{Aut}(L_g)$を得る。

**(4)** $K' := K \\cap K_0$は$K, K_0$双方の開部分群である。$K_0$の左剰余類$k K'$は互いに素な開被覆をなすため$K_0$のコンパクト性から$[K_0 : K'] < \\infty$、同様に$[K : K'] < \\infty$が従う。

$K_0 = \\bigsqcup_{a=1}^n u_a K'$（$n = [K_0 : K']$）と分解すると、自然な全射$X_{K'} \\twoheadrightarrow X_{K_0}$で各点$G(F)gK_0$の繊維は$\\{G(F)g u_a K' : 1 \\le a \\le n\\}$に含まれ高々$n$点である。(3)と<!--ref:hermitian-class-finiteness#thm-63-1|第{n}章 定理 {n}.1-->[第63章 定理 63.1](./ch63-hermitian-reduction-and-class-finiteness.md#thm-63-1)<!--/ref--> (2)より$1 \\le \\#X_{K_0} < \\infty$ゆえ$1 \\le \\#X_{K'} \\le n\\,\\#X_{K_0} < \\infty$、さらに全射$X_{K'} \\twoheadrightarrow X_K$から$1 \\le \\#X_K \\le \\#X_{K'} < \\infty$が従う。

各$g \\in G_f$でも$\\Gamma_{g, K'} \\subseteq \\Gamma_{g, K_0} = \\operatorname{Aut}(L_g)$は同定理(1)より有限群である。また$\\gamma \\in \\Gamma_{g, K}$に対し$g^{-1}\\gamma g \\in K$であり、写像$\\gamma\\Gamma_{g, K'} \\mapsto (g^{-1}\\gamma g)K'$は$\\Gamma_{g, K}/\\Gamma_{g, K'}$から$K/K'$への単射を定める（$g^{-1}\\gamma_1 g K' = g^{-1}\\gamma_2 g K'$は$\\gamma_2^{-1}\\gamma_1 \\in G(F) \\cap g K' g^{-1} = \\Gamma_{g, K'}$と同値）。よって$\\#\\Gamma_{g, K} \\le [K : K']\\,\\#\\Gamma_{g, K'} < \\infty$が示された。$\\blacksquare$

---

<a id="sec-64-3"></a>
## §64.3 主合同部分群$K_0(N)$と持ち上げ可能なレベル構造

::: prereq
### 中国剰余定理 | <!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->
互いに素な法に対する剰余環の直積同型$\\mathbb{Z}/N\\mathbb{Z} \\cong \\prod_{p \\mid N} \\mathbb{Z}/p^{\\nu_p(N)}\\mathbb{Z}$。

### ガウス格子の2類分類と自己同型群 | <!--ref:hermitian-lattices#sec-62-3|第{n}章 §{n}.3-->[第62章 §62.3](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-3)<!--/ref-->・<!--ref:hermitian-class-finiteness#sec-63-4|第{n}章 §{n}.4-->[第63章 §63.4](./ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->・<!--ref:hermitian-class-finiteness#prop-63-2|命題 {n}.2-->[命題 63.2](./ch63-hermitian-reduction-and-class-finiteness.md#prop-63-2)<!--/ref-->
$H_1 = \\operatorname{diag}(1, 5)$と$H_2$で代表される$2$類$L_1, L_2$の完全分類、および$\\#\\operatorname{Aut}(L_1) = 16,\\ \\#\\operatorname{Aut}(L_2) = 8$の証明。

### 有限アデール群・主合同部分群と属への貼り合わせ全単射 | <!--ref:algebraic-automorphic-forms#sec-64-1|§{n}.1-->[§64.1](#sec-64-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#def-64-1|定義 {n}.1-->[定義 64.1](#def-64-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-64-1|§{n}.2 定理 {n}.1-->[§64.2 定理 64.1](#thm-64-1)<!--/ref-->
局所ユニタリ群$G_p$、主合同部分群$K_0(N)$、二重剰余類集合$X_K$、および$G_f/K_0 \\xrightarrow{\\sim} \\operatorname{Gen}(L_0)$の貼り合わせ全単射。
:::

ここで<!--ref:algebraic-automorphic-forms#sec-64-1|§{n}.1-->[§64.1](#sec-64-1)<!--/ref-->で触れた主合同部分群$K_0(N)$（$N \\in \\mathbb{N}$）と持ち上げ可能な合同レベル構造の全単射を確かめよう。$N = 1$では$K_0(1) = K_0$であり定理 64.1 (3)そのものゆえ、以下$N \\ge 2$とする。

$g = (g_p)_p \\in G_f$をとると、$L_g \\in \\operatorname{Gen}(L_0)$の$\\mathbb{Z}$-基底$\\mathcal{W} = \\mathcal{U}Q$（$Q \\in \\mathrm{GL}_R(\\mathbb{Q})$）について全$p$で$(L_g)_p = g_p L_{0, p}$が成り立つ。素数$p \\mid N$の冪$p^v \\parallel N$（$v := \\nu_p(N) \\ge 1$）ごとに、包含$L_g \\hookrightarrow (L_g)_p$と$L_0 \\hookrightarrow L_{0, p}$は基底の剰余類を通じて同型

$$
\\begin{aligned}
L_g / p^v L_g &\\xrightarrow{\\;\\sim\\;} (L_g)_p / p^v (L_g)_p, \\\\
L_0 / p^v L_0 &\\xrightarrow{\\;\\sim\\;} L_{0, p} / p^v L_{0, p}
\\end{aligned}
$$

を誘導する。局所等長同型$g_p^{-1}\\colon (L_g)_p \\xrightarrow{\\sim} L_{0, p}$（表現行列$P_p = g_p^{-1}Q \\in \\mathrm{GL}_R(\\mathbb{Z}_p)$）を法$p^v$へ落とし、中国剰余定理で$p \\mid N$にわたり貼り合わせれば、<!--ref:hermitian-lattices#thm-62-2|第{n}章 定理 {n}.2-->[第62章 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (2)と同様に法$N$の合同レベル構造$\\eta_g\\colon L_g / N L_g \\xrightarrow{\\sim} L_0 / N L_0$が得られる。

まず組$(L_g, \\eta_g)$が剰余類$g K_0(N)$のみに依存すること（良定義性）を確認する。$k \\in K_0(N)$なら$L_{gk} = L_g$であり、各$p^v \\parallel N$で$k_p^{-1} \\equiv I_R \\pmod{p^v}$ゆえ$(g_p k_p)^{-1} = k_p^{-1}g_p^{-1}$は法$p^v$で$g_p^{-1}$と同じ写像を誘導し、$\\eta_{gk} = \\eta_g$となる。

次に$g K_0(N) \\mapsto (L_g, \\eta_g)$の単射性を確かめる。$(L_g, \\eta_g) = (L_{g'}, \\eta_{g'})$ならば$L_g = L_{g'}$より$k := g^{-1}g' \\in K_0$であり、各$p^v \\parallel N$で$(g'_p)^{-1} = k_p^{-1} g_p^{-1}$が$g_p^{-1}$と法$p^v$で一致するため$k_p^{-1}$が$L_{0, p}/p^v L_{0, p}$上の恒等写像、すなわち$k_p \\equiv I_R \\pmod{p^v}$が従う。よって$g^{-1}g' \\in K_0(N)$となる。

逆に全射性として、$L \\in \\operatorname{Gen}(L_0)$（基底$\\mathcal{W} = \\mathcal{U}Q$）上の印$\\eta\\colon L/NL \\xrightarrow{\\sim} L_0/NL_0$が各$p^v \\parallel N$で局所等長同型$\\varphi_p\\colon L_p \\xrightarrow{\\sim} L_{0, p}$（表現行列$P_p \\in \\mathrm{GL}_R(\\mathbb{Z}_p)$が$L \\cong_p L_0$を満たし法$p^v$への還元が$\\eta \\bmod p^v$に一致）へ持ち上がるとする。$p \\mid N$では$g_p := Q P_p^{-1} \\in G_p$をとり、$p \\nmid N$では定理 64.1 (3)の証明と同様に選べば（$Q, Q^{-1}$の分母に現れない素数かつ$p \\nmid N$では$g_p = I_R \\in K_{0, p}$）、$g = (g_p)_p \\in G_f$は$(L_g, \\eta_g) = (L, \\eta)$を実現する。

さらに$\\gamma \\in G(F)$に対して$(\\gamma g_p)^{-1} = g_p^{-1}\\gamma^{-1}$ゆえ$(L_{\\gamma g}, \\eta_{\\gamma g}) = \\bigl(\\gamma(L_g),\\ \\eta_g \\circ \\overline{\\gamma}^{-1}\\bigr)$と左$G(F)$-作用も整合する。よって$X_{K_0(N)}$は「各$p^v \\parallel N$で$p$進局所等長同型へ持ち上がる法$N$の印をもつ組$(L, \\eta)$」の$G(F)$-同型類全体の集合と全単射に対応し、安定化群は$\\Gamma_{g, K_0(N)} = \\operatorname{Aut}(L_g, \\eta_g)$に一致する。

### ガウス整数上の二つの類とアデール代表元

定理 64.1 の働きを、<!--ref:hermitian-lattices#sec-62-3|第{n}章 §{n}.3-->[第62章 §62.3](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-3)<!--/ref-->の$2$つの類で組み立てよう。$E = \\mathbb{Q}(i)$（$F = \\mathbb{Q},\\ \\mathcal{O}_E = \\mathbb{Z}[i]$）、$V = E^2$とおき、標準基底$(e_1, e_2)$に対して$H_1 := \\operatorname{diag}(1, 5)$、$h(x, y) := x^* H_1 y = \\overline{x}_1 y_1 + 5\\overline{x}_2 y_2$、基準格子を$L_1 := \\mathbb{Z}[i]^2$（$c_0 = 1$）とする。同節の行列

$$
\\begin{aligned}
C &:= \\frac{1}{3}\\begin{pmatrix} 3 + 2i & -1 + i \\\\ 1 & 2 - i \\end{pmatrix}, \\\\
C' &:= \\frac{1}{7}\\begin{pmatrix} 7 + 2i & -4 + i \\\\ 3 & 5 - i \\end{pmatrix}, \\\\
H_2 &:= \\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix}
\\end{aligned}
$$

によって格子$L_2 := C L_1 \\subset V$を定める（$\\det C = \\det C' = 1$、$C^* H_1 C = (C')^* H_1 C' = H_2$、$L_1 \\not\\cong L_2$）。

この座標変換行列$C, C'$から$G_f$の代表元を構成しよう。各素数$p$で商環$\\mathbb{Q}_p[i] := \\mathbb{Q}_p[T]/(T^2 + 1)$および$\\mathbb{Z}_p[i] := \\mathbb{Z}_p[T]/(T^2 + 1)$をとる（$T$の剰余類を$i$と書き、<!--ref:algebraic-automorphic-forms#sec-64-1|§{n}.1-->[§64.1](#sec-64-1)<!--/ref-->の$E_p$とその整部分環にあたる）。置換$T \\mapsto -T$は$(-T)^2 + 1 = T^2 + 1$を保つから、商環上の共役$\\overline{a + bi} := a - bi$（$a, b \\in \\mathbb{Q}_p$）と随伴行列$A^* := {}^t\\overline{A}$が定まる。

なお$\\mathbb{Q}_p[i]$は体になるとは限らない。実際$p = 5$では$a_1 := 2$（$2^2 + 1 = 5$）から始め、$a_m^2 + 1 = 5^m q_m$のとき$2a_m \\equiv 4 \\in (\\mathbb{Z}/5\\mathbb{Z})^\\times$ゆえ$2a_m t \\equiv -q_m \\pmod 5$なる$t$で$a_{m+1} := a_m + 5^m t$とおけば$a_{m+1}^2 + 1 \\equiv 0 \\pmod{5^{m+1}}$となり、整合列$\\alpha \\in \\mathbb{Z}_5$が$\\alpha^2 = -1$を満たす。基底$1, i$における$i$の係数が$1 \\ne 0$ゆえ$i \\pm \\alpha \\ne 0$であり、$(i - \\alpha)(i + \\alpha) = 0$から零因子が生じる。

それでも、同節の実ブロック対応$X \\mapsto P_X$を$\\mathbb{Q}_p$係数へ適用すると、$G_p$は$g_p \\in \\mathrm{GL}_2(\\mathbb{Q}_p[i])$であって$g_p^* H_1 g_p = H_1$を満たす群に一致し、$K_{0, p}$はそのうち$\\mathrm{GL}_2(\\mathbb{Z}_p[i])$に入る元全体になる。

格子$L_2$の$\\mathbb{Z}[i]$-基底は$(f_1, f_2) := (Ce_1, Ce_2)$（グラム行列$H_2$）である。$p = 3$では$7 \\in \\mathbb{Z}_3^\\times$かつ$\\det C' = 1$ゆえ$C' \\in \\mathrm{GL}_2(\\mathbb{Z}_3[i])$であり、局所元を

$$
g_p := \\begin{cases}
I_2 & (p \\ne 3), \\\\
C(C')^{-1} & (p = 3)
\\end{cases}
$$

とおけば、$p = 3$では

$$
\\begin{aligned}
g_3^* H_1 g_3
&= \\bigl((C')^{-1}\\bigr)^* (C^* H_1 C) (C')^{-1} \\\\
&= \\bigl((C')^{-1}\\bigr)^* H_2 (C')^{-1} \\\\
&= H_1
\\end{aligned}
$$

より$g_3 \\in G_3$である。さらに$p \\ne 3$では$3 \\in \\mathbb{Z}_p^\\times$と$\\det C = 1$から$C \\in \\mathrm{GL}_2(\\mathbb{Z}_p[i])$ゆえ$(L_2)_p = C L_{1, p} = L_{1, p} = g_p L_{1, p}$、$p = 3$では$C' L_{1, 3} = L_{1, 3}$から$g_3 L_{1, 3} = C L_{1, 3} = (L_2)_3$となる。このように大域格子から各素数の局所成分を読み出す逆向きの操作によって右$K_0$-作用による軌道（左剰余類）$g K_0 \\in G_f / K_0$が一意に定まり、ここでは$L_1, L_2$に対応する軌道の代表元としてそれぞれ$g^{(1)} := (I_2)_p$および$g^{(2)} := (g_p)_p \\in G_f$を$1$つ選んだ。

逆にこの$g^{(2)}$へ定理 64.1 (3)の貼り合わせを直接適用して大域格子$L_2$が戻ることも、手で追い直しておこう。共通部分$v \\in E^2 \\cap \\prod_{p \\in \\mathcal{P}} g_p L_{1, p}$を$v = C w$（$w \\in E^2$）とおくと、$p \\ne 3$では$C \\in \\mathrm{GL}_2(\\mathbb{Z}_p[i])$ゆえ$C w \\in L_{1, p} \\iff w \\in L_{1, p}$であり、$p = 3$では$g_3 L_{1, 3} = C L_{1, 3}$ゆえ$C w \\in g_3 L_{1, 3} \\iff w \\in L_{1, 3}$である。したがって$w \\in E^2 \\cap \\prod_{p \\in \\mathcal{P}} L_{1, p} = \\bigcap_{p \\in \\mathcal{P}} \\mathbb{Z}_{(p)}[i]^2 = \\mathbb{Z}[i]^2$となり、確かに

$$
\\begin{aligned}
L_{g^{(1)}} &= L_1, \\\\
L_{g^{(2)}} &= C\\mathbb{Z}[i]^2 = L_2
\\end{aligned}
$$

が復元される。またたとえば法$N = 2$（$K_0(2)$）において$g^{(2)}$の$p = 2$成分は$g_2 = I_2$ゆえ局所変換行列は$P_2 = g_2^{-1}C = C \\in \\mathrm{GL}_2(\\mathbb{Z}_2[i])$であり、$3 \\equiv 1 \\pmod 2$より$L_2 / 2L_2 \\xrightarrow{\\sim} L_1 / 2L_1$上には基底$(f_1, f_2), (e_1, e_2)$に関して$\\overline{P} \\equiv 3C \\equiv \\begin{pmatrix} 1 & 1 + i \\\\ 1 & i \\end{pmatrix} \\pmod{2\\mathbb{Z}[i]}$という持ち上げ可能な印$\\eta_{g^{(2)}}$が誘導される。

続いて$g^{(2)}$の上で**右作用・左作用・二重剰余類**の動きを$1$回ずつ確かめよう。
- **右からの$K_0$の作用（局所基底の取り替え）**：$p = 3$成分だけ$k_3 := \\operatorname{diag}(i, 1) \\in K_{0, 3}$、他の素数では$I_2$とした元$k \\in K_0$を右から掛けると、$g_3 k_3 L_{1, 3} = g_3 L_{1, 3} = (L_2)_3$となるため、貼り合わせで得られる格子は$L_{g^{(2)} k} = L_2$のまま変わらない。
- **左からの$G(\\mathbb{Q})$の作用（大域等長変換）**：対角成分がノルム$1$の対角行列$\\gamma_0 := \\operatorname{diag}\\bigl(\\frac{3 + 4i}{5}, 1\\bigr) \\in G(\\mathbb{Q})$（$\\bigl\\lvert\\frac{3 + 4i}{5}\\bigr\\rvert^2 = 1$であるが$\\frac{3 + 4i}{5}$は$\\mathbb{Z}[i]$の単元ではない）を左から掛けると、たとえば$L_2 \\subseteq \\frac{1}{3}\\mathbb{Z}[i]^2$の基底第$1$列$f_1 = C e_1$の像$\\gamma_0 f_1$は第$1$成分が$\\frac{3 + 4i}{5}\\cdot\\frac{3 + 2i}{3} = \\frac{1 + 18i}{15} \\notin \\frac{1}{3}\\mathbb{Z}[i]$となって$L_{\\gamma_0 g^{(2)}} = \\gamma_0(L_2) \\ne L_2$へ移るが、大域等長同型類$[\\gamma_0(L_2)] = [L_2]$は同じ類に留まる。

<!--ref:hermitian-class-finiteness#sec-63-4|第{n}章 §{n}.4-->[第63章 §63.4](./ch63-hermitian-reduction-and-class-finiteness.md#sec-63-4)<!--/ref-->の<!--ref:hermitian-class-finiteness#prop-63-2|命題 {n}.2-->[命題 63.2](./ch63-hermitian-reduction-and-class-finiteness.md#prop-63-2)<!--/ref-->で証明した通り、属$\\operatorname{Gen}(L_1)$は$L_1, L_2$のちょうど$2$類からなり、$\\#\\operatorname{Aut}(L_1) = 16,\\ \\#\\operatorname{Aut}(L_2) = 8$であった。よって定理 64.1 (3)より二重剰余類集合は$X_{K_0} = \\{x_1, x_2\\}$（代表元$g^{(1)}, g^{(2)}$）のちょうど$2$点からなり、$\\#\\Gamma_1 = 16,\\ \\#\\Gamma_2 = 8$で全類の質量は$\\frac{1}{16} + \\frac{1}{8} = \\frac{3}{16}$となる。

---

<a id="sec-64-4"></a>
## §64.4 代表元と固定ベクトル

::: prereq
### 総定値ユニタリ群の二重剰余類と安定化群 | <!--ref:algebraic-automorphic-forms#def-64-1|§{n}.1 定義 {n}.1-->[§64.1 定義 64.1](#def-64-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-64-1|§{n}.2 定理 {n}.1-->[§64.2 定理 64.1](#thm-64-1)<!--/ref-->
有限アデール群$G_f$、コンパクト開部分群$K \\subset G_f$に対する有限二重剰余類集合$X_K$、代表元$g_i$の安定化群$\\Gamma_i = G(F) \\cap g_i K g_i^{-1}$の有限性と代表変更に伴う共役変換。
:::

### 重み表現と代数的保型形式の定義

<!--ch:modular-forms-theta-->[第59章](./ch59-lattice-theta-and-modular-forms.md)<!--/ch-->の古典的モジュラー形式は、上半平面$\\mathbb{H}$上の正則関数であって、$\\gamma = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\mathrm{SL}_2(\\mathbb{Z})$に対して変換因子$(c\\tau + d)^k$を伴って変換し、無限遠点でも正則となる対象であった。実素点の対称領域が$1$点に退化した総定値ユニタリ群$G = \\mathrm{U}(V, h)$では、この変換因子にあたる役割を、大域群$G(F)$の有限次元複素線形表現$(\\rho, W)$（$\\dim_{\\mathbb{C}} W < \\infty$、群準同型$\\rho\\colon G(F) \\to \\mathrm{GL}_{\\mathbb{C}}(W)$）が担う。

ここで文献の定式化と本書の範囲を区別しておこう。グロス[\`[Gro99]\`](../references/bibliography.md#bib-gro99)では代数群の代数的表現を、グリーンバーグとヴォイト[\`[GV]\`](../references/bibliography.md#bib-gv) Definition 2.2 およびその直後の式(1)では数体上の既約表現を重みに選ぶが、本章以降の有限直和分解と有限和の計算は、一般の有限次元複素線形表現$(\\rho, W)$までそのまま成り立つ。たとえば$W = \\mathbb{C}$（すべての$\\gamma \\in G(F)$で$\\rho(\\gamma) = \\operatorname{id}_{\\mathbb{C}}$）という**自明表現**や、定理 64.1 (1)の実素点群$\\prod_{\\sigma\\colon F \\hookrightarrow \\mathbb{R}} G(F_\\sigma) \\cong \\mathrm{U}(r)^d$の連続有限次元複素表現を対角埋め込み$G(F) \\hookrightarrow \\prod_\\sigma G(F_\\sigma)$で制限した表現も、この枠組みに収まる。

<a id="def-64-2"></a>
> **定義 64.2（総定値ユニタリ群上の代数的保型形式と滑らかな形式）**
> <!--ref:algebraic-automorphic-forms#def-64-1|§{n}.1 定義 {n}.1-->[§64.1 定義 64.1](#def-64-1)<!--/ref-->の$G = \\mathrm{U}(V, h)$および$G(F)$の有限次元複素線形表現$(\\rho, W)$をとる。
>
> 1. **レベル$K$・重み$W$の代数的保型形式**：コンパクト開部分群$K \\subset G_f$を固定するとき、写像$f\\colon G_f \\to W$がすべての$g \\in G_f,\\ k \\in K,\\ \\gamma \\in G(F)$について
>
>    $$
>    \\begin{aligned}
>    f(gk) &= f(g), \\\\
>    f(\\gamma g) &= \\rho(\\gamma)f(g)
>    \\end{aligned}
>    $$
>
>    を満たすならば、$f$をレベル$K$・重み$(\\rho, W)$の**代数的保型形式**（algebraic automorphic form、または**代数的モジュラー形式** algebraic modular form）という。その全体がなす$\\mathbb{C}$-ベクトル空間を$M(K, W)$（または表現を明示して$M(K, \\rho)$）と記す。
> 2. **滑らかな代数的保型形式**：写像$f\\colon G_f \\to W$がすべての$g \\in G_f,\\ \\gamma \\in G(F)$に対して左等変性$f(\\gamma g) = \\rho(\\gamma)f(g)$を満たし、かつ**ある**コンパクト開部分群$K \\subset G_f$（$f$に依存してよい）に対して右$K$-不変となるとき、$f$を**滑らかな代数的保型形式**（smooth algebraic automorphic form）といい、その全体$M^\\infty(W) := \\bigcup_{K} M(K, W)$を滑らかな形式の空間とよぶ。

和集合$M^\\infty(W)$が$\\mathbb{C}$-ベクトル空間をなす理由は、$f_1 \\in M(K_1, W)$と$f_2 \\in M(K_2, W)$に対して共通部分$K_1 \\cap K_2$も$G_f$のコンパクト開部分群であり、$f_1, f_2$がともに$M(K_1 \\cap K_2, W)$に属するからである。一般には$K$を小さくすると$X_K$の点数が増え得るため、和集合$M^\\infty(W)$全体は有限次元とは限らない。これに対し、レベル$K$を$1$つ固定した部分空間$M(K, W)$は常に次の有限次元直和へ分解する。

### 安定化群の固定空間への有限直和分解

代表元$g_i$と安定化群$\\Gamma_i$を固定すると、左$G(F)$-等変性と右$K$-不変性の両方により、値$f(g_i)$は$\\Gamma_i$で固定されるベクトルに限られる。たとえば<!--ref:algebraic-automorphic-forms#sec-64-3|§{n}.3-->[§64.3](#sec-64-3)<!--/ref-->の$G(\\mathbb{Q}) \\subset \\mathrm{GL}_2(\\mathbb{Q}(i))$上で行列式表現$\\rho(g)w := (\\det g)w$（$W = \\mathbb{C}$）をとると、$L_1 = \\mathbb{Z}[i]^2$の自己同型$\\gamma = \\operatorname{diag}(-1, 1) \\in \\Gamma_1$は$\\det\\gamma = -1$より$\\rho(\\gamma)w = -w$と作用するため、$f(\\gamma g^{(1)}) = -f(g^{(1)})$と$f(g^{(1)} k) = f(g^{(1)})$（$k := (g^{(1)})^{-1}\\gamma g^{(1)} \\in K_0$）から$f(g^{(1)}) = 0$が強制される。このように重み表現と安定化群の組が各類の自由度を決める。

<a id="thm-64-2"></a>
> **定理 64.2（安定化群の固定空間への有限直和分解）**
> レベル$K \\subset G_f$と有限次元複素線形表現$(\\rho, W)$をとり、<!--ref:algebraic-automorphic-forms#thm-64-1|§{n}.2 定理 {n}.1-->[§64.2 定理 64.1](#thm-64-1)<!--/ref--> (4)の二重剰余類集合$X_K = \\{x_1, \\dots, x_t\\}$に対し代表元$g_1, \\dots, g_t \\in G_f$および安定化群$\\Gamma_i = G(F) \\cap g_i K g_i^{-1}$を選ぶ。各$\\Gamma_i$の固定部分空間を$W^{\\Gamma_i} := \\{w \\in W : \\rho(\\gamma)w = w\\ (\\forall \\gamma \\in \\Gamma_i)\\}$とおくと次が成り立つ。
>
> 1. **有限直和への線形同型**：評価写像
>
>    $$
>    \\begin{aligned}
>    \\operatorname{ev}_{g_1, \\dots, g_t}\\colon M(K, W) &\\longrightarrow \\bigoplus_{i=1}^t W^{\\Gamma_i}, \\\\
>    f &\\longmapsto \\bigl(f(g_1), \\dots, f(g_t)\\bigr)
>    \\end{aligned}
>    $$
>
>    は$\\mathbb{C}$-線形同型である。とくに$\\dim_{\\mathbb{C}} M(K, W) = \\sum_{i=1}^t \\dim_{\\mathbb{C}} W^{\\Gamma_i} \\le t \\dim_{\\mathbb{C}} W < \\infty$である。
> 2. **代表元の取り替えによる変換則**：別の代表元$g_i' = \\gamma_i g_i k_i$（$\\gamma_i \\in G(F),\\ k_i \\in K$）をとると、$\\rho(\\gamma_i)$は$W^{\\Gamma_i}$から$W^{\\Gamma_i'}$（$\\Gamma_i' = \\gamma_i \\Gamma_i \\gamma_i^{-1}$）への$\\mathbb{C}$-線形同型を与え、任意の$f \\in M(K, W)$について$f(g_i') = \\rho(\\gamma_i)f(g_i)$が成り立つ。
> 3. **自明な$1$次元表現の特別場合**：$(\\rho, W)$が自明な$1$次元表現$W = \\mathbb{C}$（すべての$\\gamma \\in G(F)$で$\\rho(\\gamma) = \\operatorname{id}_{\\mathbb{C}}$）であるとき、任意の$f \\in M(K, \\mathbb{C})$の値は二重剰余類$x = G(F)gK$のみに依存して定まり、$M(K, \\mathbb{C})$は有限集合$X_K$上の複素数値関数空間$\\mathbb{C}^{X_K}$（次元$t = \\#X_K$）と自然に同一視される。

**証明.** **(1)** まず$f \\in M(K, W)$と$\\gamma \\in \\Gamma_i = G(F) \\cap g_i K g_i^{-1}$に対して$k := g_i^{-1}\\gamma g_i \\in K$ゆえ、定義 64.2 (1)より

$$
\\rho(\\gamma)f(g_i) = f(\\gamma g_i) = f(g_i k) = f(g_i)
$$

となり、$f(g_i) \\in W^{\\Gamma_i}$である。評価写像$\\operatorname{ev}_{g_1, \\dots, g_t}$の$\\mathbb{C}$-線形性は点ごとの和とスカラー倍から従う。

単射性を示すため、$\\operatorname{ev}_{g_1, \\dots, g_t}(f) = 0$（すべての$1 \\le i \\le t$で$f(g_i) = 0$）とする。任意の$g \\in G_f$は$X_K$の分割からある$i$と$\\gamma \\in G(F),\\ k \\in K$によって$g = \\gamma g_i k$と書けるため、$f(g) = \\rho(\\gamma)f(g_i) = 0$となり$f = 0$を得る。

全射性を示すため、任意の組$(w_1, \\dots, w_t) \\in \\bigoplus_{i=1}^t W^{\\Gamma_i}$をとる。$g = \\gamma g_i k \\in G_f$に対し$f(g) := \\rho(\\gamma)w_i$と定めたい。同じ元$g$が$g = \\gamma g_i k = \\gamma' g_j k'$と$2$通りに表されたとすると、二重剰余類の非交和分解より$i = j$であり、さらに$g_i^{-1}\\gamma^{-1}\\gamma' g_i = k(k')^{-1} \\in K$が成り立つ。したがって$\\delta := \\gamma^{-1}\\gamma' \\in G(F) \\cap g_i K g_i^{-1} = \\Gamma_i$となり、$w_i \\in W^{\\Gamma_i}$ゆえ$\\rho(\\delta)w_i = w_i$、よって

$$
\\rho(\\gamma')w_i = \\rho(\\gamma\\delta)w_i = \\rho(\\gamma)\\rho(\\delta)w_i = \\rho(\\gamma)w_i
$$

が成立するため$f$は代表表示に依らず良定義である。任意の$k_0 \\in K$と$\\gamma_0 \\in G(F)$に対し、$g = \\gamma g_i k$について$g k_0 = \\gamma g_i (k k_0)$から$f(g k_0) = \\rho(\\gamma)w_i = f(g)$、また$\\gamma_0 g = (\\gamma_0 \\gamma) g_i k$から$f(\\gamma_0 g) = \\rho(\\gamma_0 \\gamma)w_i = \\rho(\\gamma_0)f(g)$が従い、$f \\in M(K, W)$かつ$f(g_i) = \\rho(1)w_i = w_i$となる。

**(2)** $g_i' = \\gamma_i g_i k_i$では定理 64.1 (2)より$\\Gamma_i' = \\gamma_i \\Gamma_i \\gamma_i^{-1}$である。$w \\in W^{\\Gamma_i}$と任意の$\\gamma' = \\gamma_i \\gamma \\gamma_i^{-1} \\in \\Gamma_i'$（$\\gamma \\in \\Gamma_i$）に対し、$\\rho(\\gamma')\\rho(\\gamma_i)w = \\rho(\\gamma_i)\\rho(\\gamma)w = \\rho(\\gamma_i)w$より$\\rho(\\gamma_i)W^{\\Gamma_i} \\subseteq W^{\\Gamma_i'}$、同様に$\\rho(\\gamma_i)^{-1}W^{\\Gamma_i'} \\subseteq W^{\\Gamma_i}$が従う。また$f(g_i') = f(\\gamma_i g_i k_i) = \\rho(\\gamma_i)f(g_i)$である。

**(3)** $\\rho(\\gamma) = \\operatorname{id}_{\\mathbb{C}}$ならばすべての$\\gamma \\in \\Gamma_i$で$W^{\\Gamma_i} = \\mathbb{C}$、かつすべての$\\gamma \\in G(F),\\ k \\in K$で$f(\\gamma g k) = f(g)$となる。よって写像$x = G(F)gK \\mapsto f(g)$が$X_K \\to \\mathbb{C}$の関数として代表元に依らずに定まり、$M(K, \\mathbb{C})$と$\\mathbb{C}^{X_K}$の自然な同一視を得る。$\\blacksquare$

なお定理 64.2 (3)が保証するのは「自明な$1$次元表現ならば$\\mathbb{C}^{X_K}$と自然に同一視できる」ことであり、逆に「この場合に限って空間の次元が$t$になる」わけではない。たとえば$1$次元の非自明な指標$\\rho$であっても、すべての$\\Gamma_i$が$\\ker(\\rho)$に含まれれば代表元を固定した評価写像は$\\mathbb{C}^t$と同型になる。しかし代表元を$g_i$から$\\gamma_i g_i$へ変えると値が$\\rho(\\gamma_i)$倍されてしまうため、次元が一致することと、値が商集合上の関数として代表元に依らず定まることとは別である<!--mn:mn-64-3-->。

::: margin mn-64-3 | 自明表現と非自明な一次元表現の違い | 値が商集合上の関数として代表元に依らず定まることとは別である
たとえば位数$2$の群$\\{\\pm 1\\}$が$2$点集合$\\{+1, -1\\}$へ自由かつ推移的に作用し、非自明な符号表現$\\rho(\\varepsilon) = \\varepsilon$をとると、等変写像$f(\\varepsilon x) = \\varepsilon f(x)$の空間は代表元$+1$での値$f(+1) \\in \\mathbb{C}$で決まり$1$次元ですが、$f(-1) = -f(+1)$となるため代表元を変えると符号が反転します。
:::

### 有限集合モデル：$S_3$による$3$桁の$0, 1$の列の並べ替え

定理 64.2 の仕組みを小さな有限集合で直接確かめておこう。有限群$\\Gamma$が有限集合$\\Omega$に左から作用するとき、有限次元$\\Gamma$-表現$(\\rho, W)$に対する$\\Gamma$-等変写像空間

$$
\\operatorname{Hom}_\\Gamma(\\Omega, W) := \\bigl\\{f\\colon \\Omega \\to W : f(\\sigma \\cdot b) = \\rho(\\sigma)f(b)\\ (\\forall \\sigma \\in \\Gamma,\\ \\forall b \\in \\Omega)\\bigr\\}
$$

は、$\\Omega$を$\\Gamma$-軌道$\\bigsqcup_{m=1}^s \\Gamma \\cdot \\tilde{x}_m$に分ければ定理 64.2 (1)と同じ論理で$\\bigoplus_{m=1}^s W^{\\Gamma_m}$（$\\Gamma_m := \\operatorname{Stab}_\\Gamma(\\tilde{x}_m)$）と同型になる。

具体例として$\\Gamma := S_3$（位数$6$）が$3$桁の$0, 1$の列全体の集合$\\Omega := \\{0, 1\\}^3$（全$8$点）の添字を並べ替える作用

$$
\\sigma \\cdot (b_1, b_2, b_3) := (b_{\\sigma^{-1}(1)}, b_{\\sigma^{-1}(2)}, b_{\\sigma^{-1}(3)})
$$

を考える。第$j$座標が$\\sigma$で移った先の座標に元の$b_j$を置く操作ゆえ、添字に$\\sigma^{-1}$をとることで

$$
\\begin{aligned}
\\bigl(\\tau \\cdot (\\sigma \\cdot b)\\bigr)_k
&= (\\sigma \\cdot b)_{\\tau^{-1}(k)} \\\\
&= b_{\\sigma^{-1}(\\tau^{-1}(k))} \\\\
&= b_{(\\tau\\sigma)^{-1}(k)}
= \\bigl((\\tau\\sigma) \\cdot b\\bigr)_k
\\end{aligned}
$$

と正しい左作用になる。$1$の個数$m \\in \\{0, 1, 2, 3\\}$によって$\\Omega$はちょうど$4$個の軌道に分かれ、代表元を$\\tilde{x}_0 = (0, 0, 0)$、$\\tilde{x}_1 = (1, 0, 0)$、$\\tilde{x}_2 = (1, 1, 0)$、$\\tilde{x}_3 = (1, 1, 1)$にとると、各安定化群と位数は次の表の通りである。

| 軌道代表$\\tilde{x}_m$ | 軌道サイズ | 安定化群$\\Gamma_m$ | 位数$\\#\\Gamma_m$ | $\\dim_{\\mathbb{C}} W_{\\mathrm{std}}^{\\Gamma_m}$ |
| :--- | :--- | :--- | :--- | :--- |
| $\\tilde{x}_0 = (0, 0, 0)$ | $1$ | $S_3$ | $6$ | $0$ |
| $\\tilde{x}_1 = (1, 0, 0)$ | $3$ | $\\{\\operatorname{id}, (2\\;3)\\}$ | $2$ | $1$ |
| $\\tilde{x}_2 = (1, 1, 0)$ | $3$ | $\\{\\operatorname{id}, (1\\;2)\\}$ | $2$ | $1$ |
| $\\tilde{x}_3 = (1, 1, 1)$ | $1$ | $S_3$ | $6$ | $0$ |

表の最後の列にある重み表現として、$S_3$の標準$2$次元表現

$$
\\begin{aligned}
W_{\\mathrm{std}} &:= \\bigl\\{(u, v, w) \\in \\mathbb{C}^3 : u + v + w = 0\\bigr\\}, \\\\
\\rho(\\sigma)(u_1, u_2, u_3) &:= (u_{\\sigma^{-1}(1)}, u_{\\sigma^{-1}(2)}, u_{\\sigma^{-1}(3)})
\\end{aligned}
$$

をとろう。$\\tilde{x}_0$と$\\tilde{x}_3$では$\\Gamma_0 = \\Gamma_3 = S_3$ゆえ固定ベクトルは$u = v = w$を満たし、$u + v + w = 0$と合わせて$W_{\\mathrm{std}}^{\\Gamma_0} = W_{\\mathrm{std}}^{\\Gamma_3} = \\{0\\}$（次元$0$）になる。他方、$\\tilde{x}_1$では$(2\\;3)$が$v$と$w$を入れ替えるため$v = w$かつ$u = -2v$となり、$W_{\\mathrm{std}}^{\\Gamma_1} = \\mathbb{C}(-2, 1, 1)$（次元$1$）が残る。同様に$\\tilde{x}_2$では$(1\\;2)$が$u = v$を課して$W_{\\mathrm{std}}^{\\Gamma_2} = \\mathbb{C}(1, 1, -2)$（次元$1$）が残る。自明表現$W = \\mathbb{C}$では$4$次元であった空間が、重みを$W_{\\mathrm{std}}$に替えると各軌道の対称性により$0 + 1 + 1 + 0 = 2$次元へと縮む。

各軌道が$\\Omega$内で代表する点数が$1, 3, 3, 1$と不均一なこの模型でも、ガウス格子の$2$類（$M(K_0, \\mathbb{C}) \\cong \\mathbb{C}^2$、安定化群位数$16, 8$；<!--ref:hermitian-class-finiteness#prop-63-2|第{n}章 命題 {n}.2-->[第63章 命題 63.2](./ch63-hermitian-reduction-and-class-finiteness.md#prop-63-2)<!--/ref-->・<!--ref:algebraic-automorphic-forms#sec-64-3|§{n}.3-->[§64.3](#sec-64-3)<!--/ref-->）でも、有限集合$X_K$上の各点の「対称性の重さ」は均等ではない。この有限次元の代数的保型形式空間$M(K, W)$が、後に第XIV部と第XV部のうち<!--ch:theta-kernels-seesaw..arithmetic-lower-bound-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->でテータリフトの鎖を走らせる舞台になる。ではレベル$K$を細かくして$1$つの類が複数の類に分裂しても値を変えず、上階の単純和とも整合する内積を$M(K, W)$上にどう定めればよいだろうか。その質量重み付き内積の構成と古典的モジュラー形式との連絡を次章<!--ch:mass-inner-product-theta-->[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->で確立する。

---

<a id="sec-64-5"></a>
## §64.5 演習問題

---

<a id="col-64-01"></a>
::: info 章末余白コラム：法4で半分が消える印と奇素数での滑らかな持ち上げ
<!--ref:algebraic-automorphic-forms#sec-64-1|§{n}.1-->[§64.1](#sec-64-1)<!--/ref-->では$E = \\mathbb{Q}(i),\\ V = E,\\ h(x, y) = \\overline{x}y,\\ L_0 = \\mathbb{Z}[i]$の法$4$で、$1 + 2i \\bmod 4$という合同レベル構造が法$8$へ持ち上がらないことを見た。実はこの模型で法$4$と奇素数冪$p^v$を並べると、$p = 2$だけで構造の半分が脱落する理由がはっきり見える。

まず$N = 4$について、$\\Sigma_4(L_0)$の元をすべて数えよう。$\\mathbb{Z}[i]$-作用を保つ準同型$\\eta\\colon \\mathbb{Z}[i]/4\\mathbb{Z}[i] \\to \\mathbb{Z}[i]/4\\mathbb{Z}[i]$は$z := \\eta(1) = a + bi \\pmod 4$の乗法で決まり、$\\overline{z}z = a^2 + b^2 \\equiv 1 \\pmod 4$ならば共役$\\overline{z} = a - bi \\bmod 4$がそのまま$z$の逆元を与えるから、可逆かつ$h(z, z) \\equiv 1 \\pmod 4$（トレース形式も自動的に保存）という条件は$a^2 + b^2 \\equiv 1 \\pmod 4$に帰着する。法$4$の平方剰余は$0^2 \\equiv 2^2 \\equiv 0$と$1^2 \\equiv 3^2 \\equiv 1$のみゆえ、$a^2 + b^2 \\equiv 1 \\pmod 4$を満たす$z \\bmod 4$は

$$
\\begin{aligned}
&\\text{単元由来（持ち上がる）} &&:\\quad \\{\\pm 1,\\ \\pm i\\} \\pmod 4, \\\\
&\\text{持ち上がらない見かけの印} &&:\\quad \\{\\pm 1 + 2i,\\ 2 \\pm i\\} \\pmod 4
\\end{aligned}
$$

のちょうど$8$個になる。第$1$群の$4$個は大域単元$\\boldsymbol{\\mu}_4 = \\operatorname{Aut}(L_0)$の像ゆえ$2$進等長$K_{0, 2}$へ持ち上がる一方、第$2$群の$4$個はいずれも法$8$へ持ち上げるとノルムが$(\\pm 1 + 4s)^2 + (2 + 4t)^2 \\equiv 5 \\not\\equiv 1 \\pmod 8$（または実部・虚部を入れ替えた形）になって全滅する。ここで<!--ex:algebraic-automorphic-forms#exr-64-1|問題 {n}.1-->[問題 64.1](../exercises/ex64.md#exr-64-1)<!--/ex--> (1)で示す通り、任意の$L \\in \\operatorname{Gen}(L_0)$は$\\mathbb{Z}[i]$の単項イデアル性から$L = \\gamma\\mathbb{Z}[i]$（$\\gamma \\in \\mathbb{Q}(i)^\\times$）と書け、属の行列式一致（<!--ref:hermitian-lattices#thm-62-2|第{n}章 定理 {n}.2-->[第62章 定理 62.2](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (2)）から$\\lvert\\gamma\\rvert^2 = 1$すなわち$L \\cong L_0$となるため、$\\operatorname{Gen}(L_0)$の類数は$1$である。したがって類の個数は$L_0$上の印を$\\operatorname{Aut}(L_0) = \\boldsymbol{\\mu}_4$（左作用で各軌道$4$点）で割るだけで求まり、素朴な法$4$の合同レベル構造の集合では$\\#X(L_0; 4) = \\frac{8}{4} = 2$となるのに対し、主合同レベル$K_0(4)$の二重剰余類では$\\#X_{K_0(4)} = \\frac{4}{4} = 1$へと半分に減る。

ところが任意の**奇素数**$p \\ge 3$の冪$N = p^v$（$v \\ge 1$）では、このような脱落は一度も起こらない。ある段$m \\ge v$で$a_m^2 + b_m^2 - 1 = p^m q_m$（$q_m \\in \\mathbb{Z}$）が成り立つとき、$a_{m+1} := a_m + p^m s,\\ b_{m+1} := b_m + p^m t$（$s, t \\in \\mathbb{Z}$）とおいて法$p^{m+1}$へ持ち上げる条件を書くと

$$
a_{m+1}^2 + b_{m+1}^2 - 1
\\equiv p^m(q_m + 2a_m s + 2b_m t) \\equiv 0 \\pmod{p^{m+1}}
$$

すなわち$2a_m s + 2b_m t \\equiv -q_m \\pmod p$となる。$a_m^2 + b_m^2 \\equiv 1 \\pmod p$から$a_m, b_m$の少なくとも一方は法$p$で$0$でなく、しかも$p \\ne 2$ゆえ係数$2$も法$p$で可逆である。たとえば$p \\nmid a_m$なら$t := 0$と置いて$s \\equiv -(2a_m)^{-1} q_m \\pmod p$とただちに解けるため、任意の解がすべての法$p^m$を通って$\\mathbb{Z}_p[i]$まで滑らかに持ち上がる。$p = 2$で法$4$から法$8$へ持ち上げるときに半数の印が消えた理由は、$1$次展開に現れる微分係数の因子$2$が法$2$で非単元（$0$）となり、通常の単根の持ち上げが保証されないことにある。
:::
`,a=`# 第<!--chnum:algebraic-automorphic-forms-->64<!--/chnum-->章 演習問題

<a id="exr-64-1"></a>
### 問題 64.1（計算・証明｜★★☆）
CM体$E = \\mathbb{Q}(i)$（$F = \\mathbb{Q},\\ \\mathcal{O}_E = \\mathbb{Z}[i]$）、$1$次元エルミート空間$V = E$、エルミート形式$h(x, y) := \\overline{x}y$に対してユニタリ群$G = \\mathrm{U}(V, h)$を考え、$G(\\mathbb{Q}) = \\{z \\in \\mathbb{Q}(i)^\\times : \\overline{z}z = 1\\}$とする。

1. $\\gamma_0 := \\frac{3 + 4i}{5}$が$G(\\mathbb{Q})$に属することを確かめ、<!--ref:dedekind-hecke#lem-56-1|第{n}章 §{n}.1 補題 {n}.1-->[第56章 §56.1 補題 56.1](../chapters/ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-1)<!--/ref-->および<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-2|定理 {n}.2-->[定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref-->を用いて、すべての$m \\in \\mathbb{N}$に対し$\\gamma_0^m \\ne 1$（とくに$G(\\mathbb{Q})$は無限群）であることを証明せよ。また基準格子$L_0 := \\mathbb{Z}[i]$に対応する基準レベル$K_0 \\subset G_f$に対して、二重剰余類集合$X_{K_0} = G(\\mathbb{Q})\\backslash G_f / K_0$はただ$1$つの類からなり$g_1 = 1$を代表元に選べること、およびこの代表に対して安定化群$\\Gamma_1 = G(\\mathbb{Q}) \\cap K_0$が$\\boldsymbol{\\mu}_4 = \\{\\pm 1, \\pm i\\}$となることを示せ。
2. (1)の$G(\\mathbb{Q})$上の$1$次元表現$\\rho_m(\\gamma)w := \\gamma^m w$（$m \\in \\mathbb{Z},\\ W = \\mathbb{C}$）について、代数的保型形式の空間$M(K_0, \\rho_m)$の次元をすべての$m \\in \\mathbb{Z}$に対して決定せよ。とくに非自明な表現$\\rho_4$（$m = 4$）では$\\dim_{\\mathbb{C}} M(K_0, \\rho_4) = 1 = \\#X_{K_0}$となるにもかかわらず、同じ唯一の類の別の代表元$g_1' := \\gamma_0 = \\frac{3 + 4i}{5}$をとると任意の非零形式$f \\in M(K_0, \\rho_4) \\setminus \\{0\\}$で$f(g_1') \\ne f(1)$となることを示し、$f$が商集合$X_{K_0}$上の関数として代表元に依らず値を定められない理由を説明せよ。

::: details ヒント
1. $\\gamma_0^m = 1$と仮定して$\\mathbb{Z}[i]$の単項イデアルの素イデアル分解を比較し、後半は<!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 §{n}.2 定理 {n}.1-->[第64章 §64.2 定理 64.1](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref--> (3)の格子対応と<!--ref:hermitian-lattices#thm-62-2|第{n}章 定理 {n}.2-->[第62章 定理 62.2](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (2)の行列式不変性を組み合わせます。
2. <!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 §{n}.4 定理 {n}.2-->[第64章 §64.4 定理 64.2](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref--> (1), (2)により、$\\Gamma_1$による固定空間の条件と代表元の取り替え公式を適用します。
:::

::: details 解答
1. **$\\gamma_0 \\in G(\\mathbb{Q})$の無限位数**：$\\overline{\\gamma_0}\\gamma_0 = \\frac{3 - 4i}{5}\\cdot\\frac{3 + 4i}{5} = \\frac{9 + 16}{25} = 1$より$\\gamma_0 \\in G(\\mathbb{Q})$である。もしある$m \\in \\mathbb{N}$で$\\gamma_0^m = 1$と仮定すると$(3 + 4i)^m = 5^m$が成り立つから、単項イデアルとして$(3 + 4i)^m\\mathbb{Z}[i] = 5^m\\mathbb{Z}[i]$を得る。ここで$5 = (2 + i)(2 - i)$および$3 + 4i = (2 + i)^2$であり、$\\mathfrak{p}_1 := (2 + i)\\mathbb{Z}[i],\\ \\mathfrak{p}_2 := (2 - i)\\mathbb{Z}[i]$とおくと、<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 定理 {n}.2-->[第53章 定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (2)より$\\#(\\mathbb{Z}[i]/\\mathfrak{p}_j) = \\mathrm{N}(\\mathfrak{p}_j) = 5$（$j = 1, 2$）である。

   $5 \\in \\mathfrak{p}_j$および$i \\equiv \\mp 2 \\pmod{\\mathfrak{p}_j}$が成り立つため、自然な環準同型$\\mathbb{Z} \\to \\mathbb{Z}[i]/\\mathfrak{p}_j$は核$5\\mathbb{Z}$をもつ全射となる。したがって<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)と<!--ref:polynomial-rings#lem-32-1|補題 {n}.1-->[補題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref--> (3)より剰余環$\\mathbb{Z}[i]/\\mathfrak{p}_j \\cong \\mathbb{Z}/5\\mathbb{Z} = \\mathbb{F}_5$は素数位数$5$の体となり、同補題(2)から$\\mathfrak{p}_1, \\mathfrak{p}_2$は極大イデアル、とくに素イデアルである。

   仮に$\\mathfrak{p}_1 = \\mathfrak{p}_2$なら$4 = (2 + i) + (2 - i) \\in \\mathfrak{p}_1$すなわち$4\\mathbb{Z}[i] \\subseteq \\mathfrak{p}_1$となり、<!--ref:prime-ideal-factorization#thm-53-1|定理 {n}.1-->[定理 53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (2)と<!--ref:prime-ideal-factorization#thm-53-2|定理 {n}.2-->[定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1), (2)から$\\mathrm{N}(\\mathfrak{p}_1) = 5$が$\\mathrm{N}(4\\mathbb{Z}[i]) = 16$を割り切ることになって矛盾するから、$\\mathfrak{p}_1 \\ne \\mathfrak{p}_2$である。ところが$(3 + 4i)^m\\mathbb{Z}[i] = \\mathfrak{p}_1^{2m}$と$5^m\\mathbb{Z}[i] = \\mathfrak{p}_1^m \\mathfrak{p}_2^m$では、$m \\ge 1$から右辺にのみ$\\mathfrak{p}_2$が現れて<!--ref:prime-ideal-factorization#thm-53-1|定理 {n}.1-->[定理 53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)の素イデアル一意分解に反する。したがってすべての$m \\in \\mathbb{N}$で$\\gamma_0^m \\ne 1$であり、$G(\\mathbb{Q})$は無限群である。

   **$\\#X_{K_0} = 1$と安定化群$\\Gamma_1 = \\boldsymbol{\\mu}_4$**：<!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 §{n}.2 定理 {n}.1-->[第64章 §64.2 定理 64.1](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref--> (3)により$X_{K_0}$は属$\\operatorname{Gen}(L_0)$の大域等長同型類の集合$\\operatorname{Gen}(L_0)/{\\cong}$と全単射に対応し、$g_1 = 1$に対する格子は$L_1 = L_0 = \\mathbb{Z}[i]$で安定化群は$\\Gamma_1 = \\operatorname{Aut}(L_0)$に一致する。任意の$L \\in \\operatorname{Gen}(L_0)$は$V = \\mathbb{Q}(i)$内の有限生成$\\mathbb{Z}[i]$-部分加群（$L \\ne \\{0\\}$）であるため、生成元の分母の公倍数$N \\in \\mathbb{N}$を掛けると$N L$は$\\mathbb{Z}[i]$の非零イデアルとなる。<!--ref:dedekind-hecke#lem-56-1|第{n}章 §{n}.1 補題 {n}.1-->[第56章 §56.1 補題 56.1](../chapters/ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-1)<!--/ref--> (1)より$N L = \\alpha\\mathbb{Z}[i]$（$\\alpha \\in \\mathbb{Z}[i] \\setminus \\{0\\}$）、すなわち$\\gamma := \\frac{\\alpha}{N} \\in \\mathbb{Q}(i)^\\times$を用いて$L = \\gamma\\mathbb{Z}[i]$と書ける。

   $L_0 = \\mathbb{Z}[i]$の$\\mathbb{Z}$-基底$(1, i)$および$L = \\gamma\\mathbb{Z}[i]$の$\\mathbb{Z}$-基底$(\\gamma, i\\gamma)$に対して有理トレース形式$B(x, y) = 2\\operatorname{Re}(\\overline{x}y)$（$c_0 = 1$）のグラム行列を計算すると、$\\operatorname{Re}(-i\\overline{\\gamma}\\gamma) = 0$ゆえ

   $$
   \\begin{aligned}
   G_0 &= \\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}, \\\\
   G &= \\begin{pmatrix} 2\\overline{\\gamma}\\gamma & 0 \\\\ 0 & 2\\overline{\\gamma}\\gamma \\end{pmatrix}
   \\end{aligned}
   $$

   となり、行列式は$\\det G_0 = 4$および$\\det G = 4\\,\\mathrm{N}_{\\mathbb{Q}(i)/\\mathbb{Q}}(\\gamma)^2$である。<!--ref:hermitian-lattices#thm-62-2|第{n}章 定理 {n}.2-->[第62章 定理 62.2](../chapters/ch62-hermitian-lattices-and-definite-unitary.md#thm-62-2)<!--/ref--> (2)より$\\det G = \\det G_0$であるから$\\mathrm{N}_{\\mathbb{Q}(i)/\\mathbb{Q}}(\\gamma)^2 = 1$、さらに$\\mathrm{N}_{\\mathbb{Q}(i)/\\mathbb{Q}}(\\gamma) = \\overline{\\gamma}\\gamma > 0$ゆえ$\\overline{\\gamma}\\gamma = 1$すなわち$\\gamma \\in G(\\mathbb{Q})$を得る。よって$L = \\gamma(L_0) \\cong L_0$となり、$\\operatorname{Gen}(L_0)/{\\cong}$したがって$X_{K_0}$はただ$1$つの類からなり、$g_1 = 1$を代表元に選ぶことができる。このとき$\\Gamma_1 = \\operatorname{Aut}(L_0) = \\{\\gamma \\in G(\\mathbb{Q}) : \\gamma\\mathbb{Z}[i] = \\mathbb{Z}[i]\\} = G(\\mathbb{Q}) \\cap \\mathbb{Z}[i]^\\times$であり、<!--ref:dedekind-hecke#lem-56-1|補題 {n}.1-->[補題 56.1](../chapters/ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-1)<!--/ref--> (2)より$\\mathbb{Z}[i]^\\times = \\boldsymbol{\\mu}_4 = \\{\\pm 1, \\pm i\\}$に一致する。

2. **次元の決定**：(1)より$X_{K_0}$の唯一の類の代表元を$g_1 = 1$にとると$\\Gamma_1 = \\boldsymbol{\\mu}_4$ゆえ、<!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 §{n}.4 定理 {n}.2-->[第64章 §64.4 定理 64.2](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref--> (1)から

   $$
   M(K_0, \\rho_m) \\cong \\mathbb{C}^{\\Gamma_1} = \\bigl\\{w \\in \\mathbb{C} : \\zeta^m w = w\\ (\\forall \\zeta \\in \\boldsymbol{\\mu}_4)\\bigr\\}
   $$

   となる。$\\boldsymbol{\\mu}_4$は$i$で生成されるため、すべての$\\zeta \\in \\boldsymbol{\\mu}_4$で$\\zeta^m = 1$となるのは$i^m = 1$すなわち$4 \\mid m$のときかつそのときに限る。よって

   $$
   \\dim_{\\mathbb{C}} M(K_0, \\rho_m) =
   \\begin{cases}
   1 & (4 \\mid m), \\\\
   0 & (4 \\nmid m)
   \\end{cases}
   $$

   である。

   **$\\rho_4$の代表元依存性**：$m = 4$では$\\dim_{\\mathbb{C}} M(K_0, \\rho_4) = 1 = \\#X_{K_0}$である。いま$\\gamma_0 \\in G(\\mathbb{Q})$ゆえ$g_1' := \\gamma_0 = \\gamma_0 \\cdot 1 \\cdot 1$は$g_1 = 1$と同じ唯一の二重剰余類$G(\\mathbb{Q})K_0 \\in X_{K_0}$に属する別の代表元を与える。非零形式$f \\in M(K_0, \\rho_4) \\setminus \\{0\\}$は同定理(1)より$f(1) \\ne 0$を満たし、同定理(2)の変換則から

   $$
   f(g_1') = \\rho_4(\\gamma_0)f(1) = \\gamma_0^4\\,f(1)
   $$

   となる。(1)で示した通り$\\gamma_0^4 \\ne 1$であるから、$f(g_1') = \\gamma_0^4 f(1) \\ne f(1)$を得る。したがって空間の次元が$\\#X_{K_0} = 1$に一致していても、$f$の値は代表元$g_1$と$g_1'$で異なるため、商集合$X_{K_0}$の元に代表元から独立な値を割り当てる複素数値関数にはならない。$\\blacksquare$
:::

---

<a id="exr-64-2"></a>
### 問題 64.2（計算・証明｜★★☆）
本編<!--ref:algebraic-automorphic-forms#sec-64-4|第{n}章 §{n}.4-->[第64章 §64.4](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-4)<!--/ref-->で扱った有限左$\\Gamma$-集合上の等変写像空間$\\operatorname{Hom}_\\Gamma(\\Omega, W)$について、次の各問に答えよ。

1. $\\Gamma = S_3$が$\\Omega = \\{0, 1\\}^3$の添字に左から$\\sigma\\cdot (b_1, b_2, b_3) = (b_{\\sigma^{-1}(1)}, b_{\\sigma^{-1}(2)}, b_{\\sigma^{-1}(3)})$と作用するとき、符号表現$(\\rho_{\\mathrm{sgn}}, \\mathbb{C})$（互換$\\tau$に$\\rho_{\\mathrm{sgn}}(\\tau) = -1$）に対する$\\operatorname{Hom}_{S_3}(\\Omega, \\mathbb{C}_{\\mathrm{sgn}})$の次元を求めよ。また$\\mathbb{C}^3$の座標置換表現$\\rho(\\sigma)(u_1, u_2, u_3) = (u_{\\sigma^{-1}(1)}, u_{\\sigma^{-1}(2)}, u_{\\sigma^{-1}(3)})$が$\\mathbb{C}(1, 1, 1) \\oplus W_{\\mathrm{std}}$（$W_{\\mathrm{std}} = \\{(u, v, w) \\in \\mathbb{C}^3 : u + v + w = 0\\}$）へ直和分解することを用い、各軌道の固定空間次元を直接数える方法と直和分解を用いる方法の$2$通りで$\\dim_{\\mathbb{C}}\\operatorname{Hom}_{S_3}(\\Omega, \\mathbb{C}^3)$を求めよ。
2. 任意の有限群$\\Gamma$、有限左$\\Gamma$-集合$\\Omega$（軌道分解$\\Omega = \\bigsqcup_{m=1}^s \\Gamma \\cdot \\tilde{x}_m$、安定化群$\\Gamma_m := \\operatorname{Stab}_\\Gamma(\\tilde{x}_m)$）、および$\\Gamma$-不変な正定値エルミート内積$\\langle \\cdot, \\cdot \\rangle_W$をもつ有限次元表現$(\\rho, W)$に対し、任意の$f_1, f_2 \\in \\operatorname{Hom}_\\Gamma(\\Omega, W)$について

   $$
   \\sum_{m=1}^s \\frac{1}{\\#\\Gamma_m}\\,\\bigl\\langle f_1(\\tilde{x}_m), f_2(\\tilde{x}_m) \\bigr\\rangle_W
   = \\frac{1}{\\#\\Gamma} \\sum_{b \\in \\Omega} \\bigl\\langle f_1(b), f_2(b) \\bigr\\rangle_W
   $$

   が成り立つことを証明せよ。さらに$\\Gamma = S_3,\\ \\Omega = \\{0, 1\\}^3$および$\\mathbb{C}^3$の標準内積を制限した$W_{\\mathrm{std}}$に対し、上の内積に関する$\\operatorname{Hom}_{S_3}(\\Omega, W_{\\mathrm{std}})$の正規直交基底を$1$組具体的に求め、すべての$b \\in \\Omega$での値まで書き下せ。

::: details ヒント
1. 本編<!--ref:algebraic-automorphic-forms#sec-64-4|§{n}.4-->[§64.4](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-4)<!--/ref-->の表にある$4$つの安定化群の構造と、$\\mathbb{C}^3$の元の平均成分と差への分解を用います。
2. 各軌道$\\Gamma \\cdot \\tilde{x}_m$上での内積の不変性と軌道・安定化群の公式を使い、正規直交基底は$\\tilde{x}_1, \\tilde{x}_2$それぞれの軌道上にのみ台をもつ写像を正規化して作ります。
:::

::: details 解答
1. **符号表現での次元**：本編<!--ref:algebraic-automorphic-forms#sec-64-4|第{n}章 §{n}.4-->[第64章 §64.4](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-4)<!--/ref-->で求めた$4$つの軌道代表$\\tilde{x}_0, \\tilde{x}_1, \\tilde{x}_2, \\tilde{x}_3$の安定化群は$\\Gamma_0 = \\Gamma_3 = S_3$、$\\Gamma_1 = \\{\\operatorname{id}, (2\\;3)\\}$、$\\Gamma_2 = \\{\\operatorname{id}, (1\\;2)\\}$である。どの$\\Gamma_m$も少なくとも$1$つの互換$\\tau$を含み、$\\rho_{\\mathrm{sgn}}(\\tau)w = -w = w$より$w = 0$が強制されるため、すべての$m \\in \\{0, 1, 2, 3\\}$で$\\mathbb{C}_{\\mathrm{sgn}}^{\\Gamma_m} = \\{0\\}$となる。よって$\\dim_{\\mathbb{C}} \\operatorname{Hom}_{S_3}(\\Omega, \\mathbb{C}_{\\mathrm{sgn}}) = 0$である。

   **$\\mathbb{C}^3$の次元を$2$通りで計算**：任意の$(u, v, w) \\in \\mathbb{C}^3$に対し$s := \\frac{u + v + w}{3}$とおけば、$(u, v, w) = s(1, 1, 1) + (u - s, v - s, w - s)$かつ$(u - s) + (v - s) + (w - s) = 0$と一意に分解でき、両成分とも$\\rho(\\sigma)$（$\\sigma \\in S_3$）で保たれるため$\\mathbb{C}^3 = \\mathbb{C}(1, 1, 1) \\oplus W_{\\mathrm{std}}$は$S_3$-表現の直和分解である。この分解の$\\Gamma_m$-固定空間をとれば

   $$
   \\operatorname{Hom}_{S_3}(\\Omega, \\mathbb{C}^3)
   \\cong \\operatorname{Hom}_{S_3}(\\Omega, \\mathbb{C}) \\oplus \\operatorname{Hom}_{S_3}(\\Omega, W_{\\mathrm{std}})
   $$

   となり、本編の結果から右辺の次元は$4 + (0 + 1 + 1 + 0) = 6$である。一方、直接$(\\mathbb{C}^3)^{\\Gamma_m}$を求めると、$\\Gamma_0 = \\Gamma_3 = S_3$の固定空間は$u = v = w$より$1$次元、$\\Gamma_1 = \\{\\operatorname{id}, (2\\;3)\\}$では$v = w$より$2$次元、$\\Gamma_2 = \\{\\operatorname{id}, (1\\;2)\\}$では$u = v$より$2$次元となり、和は$1 + 2 + 2 + 1 = 6$で一致する。

2. **質量重み和と上階和の恒等式**：$\\Omega = \\bigsqcup_{m=1}^s \\Gamma \\cdot \\tilde{x}_m$より右辺の和を軌道ごとに分けられる。軌道$\\Gamma \\cdot \\tilde{x}_m$上の任意の点$b = \\sigma \\cdot \\tilde{x}_m$（$\\sigma \\in \\Gamma$）に対し、$f_1, f_2$の$\\Gamma$-等変性と内積の$\\Gamma$-不変性より

   $$
   \\begin{aligned}
   \\bigl\\langle f_1(b), f_2(b) \\bigr\\rangle_W
   &= \\bigl\\langle \\rho(\\sigma)f_1(\\tilde{x}_m),\\ \\rho(\\sigma)f_2(\\tilde{x}_m) \\bigr\\rangle_W \\\\
   &= \\bigl\\langle f_1(\\tilde{x}_m), f_2(\\tilde{x}_m) \\bigr\\rangle_W
   \\end{aligned}
   $$

   となって軌道上で一定になる。軌道・安定化群の定理から$\\#(\\Gamma \\cdot \\tilde{x}_m) = \\frac{\\#\\Gamma}{\\#\\Gamma_m}$であるから、

   $$
   \\begin{aligned}
   \\frac{1}{\\#\\Gamma} \\sum_{b \\in \\Omega} \\bigl\\langle f_1(b), f_2(b) \\bigr\\rangle_W
   &= \\frac{1}{\\#\\Gamma} \\sum_{m=1}^s \\sum_{b \\in \\Gamma \\cdot \\tilde{x}_m} \\bigl\\langle f_1(\\tilde{x}_m), f_2(\\tilde{x}_m) \\bigr\\rangle_W \\\\
   &= \\frac{1}{\\#\\Gamma} \\sum_{m=1}^s \\frac{\\#\\Gamma}{\\#\\Gamma_m}\\,\\bigl\\langle f_1(\\tilde{x}_m), f_2(\\tilde{x}_m) \\bigr\\rangle_W \\\\
   &= \\sum_{m=1}^s \\frac{1}{\\#\\Gamma_m}\\,\\bigl\\langle f_1(\\tilde{x}_m), f_2(\\tilde{x}_m) \\bigr\\rangle_W
   \\end{aligned}
   $$

   が成り立つ。

   **正規直交基底の構成**：本編<!--ref:algebraic-automorphic-forms#sec-64-4|第{n}章 §{n}.4-->[第64章 §64.4](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-4)<!--/ref-->より$W_{\\mathrm{std}}^{\\Gamma_0} = W_{\\mathrm{std}}^{\\Gamma_3} = \\{0\\}$、$W_{\\mathrm{std}}^{\\Gamma_1} = \\mathbb{C}(-2, 1, 1)$（$\\#\\Gamma_1 = 2$）、$W_{\\mathrm{std}}^{\\Gamma_2} = \\mathbb{C}(1, 1, -2)$（$\\#\\Gamma_2 = 2$）である。$(-2, 1, 1)$と$(1, 1, -2)$の標準ノルムの$2$乗はともに$4 + 1 + 1 = 6$であり、$\\frac{1}{\\#\\Gamma_j} \\cdot \\frac{6}{c^2} = 1$（$\\#\\Gamma_j = 2$）より正規化定数は$c = \\sqrt{3}$となる。そこで任意の$b = (b_1, b_2, b_3) \\in \\Omega$に対し、次の$2$つの写像$\\varphi_1, \\varphi_2$を定める：
   - $\\varphi_1(b)$は、$b$に含まれる$1$の個数が$1$個ならただ一つの$1$の位置が$-2$で他の$2$位置が$1$であるベクトルを$\\sqrt{3}$で割り、それ以外の軌道（$1$の個数が$0, 2, 3$個）では$(0, 0, 0)$とする。
   - $\\varphi_2(b)$は、$b$に含まれる$1$の個数が$2$個ならただ一つの$0$の位置が$-2$で他の$2$位置が$1$であるベクトルを$\\sqrt{3}$で割り、それ以外の軌道（$1$の個数が$0, 1, 3$個）では$(0, 0, 0)$とする。

   $\\sigma \\in S_3$で$b$の添字を並べ替えると唯一の$1$（または唯一の$0$）の位置も$\\sigma$で移るため$\\varphi_1, \\varphi_2 \\in \\operatorname{Hom}_{S_3}(\\Omega, W_{\\mathrm{std}})$であり、台となる軌道が互いに素ゆえ$\\langle \\varphi_1, \\varphi_2 \\rangle = 0$、また代表元$\\tilde{x}_1 = (1, 0, 0),\\ \\tilde{x}_2 = (1, 1, 0)$での標準ノルム$2$乗が$\\frac{6}{3} = 2$ゆえ$\\langle \\varphi_j, \\varphi_j \\rangle = \\frac{1}{2} \\cdot 2 = 1$（$j = 1, 2$）となる。よって$\\{\\varphi_1, \\varphi_2\\}$は求める正規直交基底である。$\\blacksquare$
:::
`,m={};export{m as figures,a as rawExerciseMarkdown,$ as rawMarkdown};
