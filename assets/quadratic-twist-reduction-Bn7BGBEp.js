const $=`# 第<!--chnum:quadratic-twist-reduction-->51<!--/chnum-->章 二次ひねり素数冪残差$R_{q_0}(x)$とディリクレGRHへの片側帰着

前章<!--ch:dirichlet-grh-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の<!--ref:dirichlet-grh#thm-50-1|定理 {n}.1-->[定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->（および<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->）によって、すべてのディリクレ$L$関数に対する一般化リーマン予想（GRH）は「任意の法$q' \\in \\mathbb{N}$と$\\beta \\in (\\frac{1}{2}, 1)$ごとに、$\\operatorname{Re}(s) > \\beta$かつ$s \\ne 1$で全指標$\\chi \\bmod q'$の$L(s, \\chi)$が消えないこと」へ帰着され、さらに$q' \\mid q_0$なる倍数$q_0$の指標$L(s, \\psi)$の非消滅から元の法$q'$の非消滅も従うことが分かった。では、この無零点半平面$\\operatorname{Re}(s) > \\beta$を素数冪和の片側評価だけから導くには何が足りないのだろうか。

<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->では階段状の素数冪誤差$\\psi(x) - x$、比較経路の<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->では連続重みの平滑化残差$G(x)$を上から抑えれば$\\zeta(s)$の無零点半平面が従うと示した。これを一般の法$q$の全指標$\\psi \\bmod q$へ移すとき、そもそも**上から抑えたいのはどんな和であり、そこから零点を縛るには何を確かめなければならないのか**。複素数値の$\\psi(n)$を個別に追う代わりに、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)にならって合同条件$n \\equiv 1 \\pmod q$で全指標の平均をとり、素数$d \\equiv 7 \\pmod 8$（$\\gcd(q, d) = 1$）の実奇指標$\\chi_{-d}$による非負因子$1 - \\chi_{-d}(n)$と連続重み$\\bigl(\\frac{1}{n} - \\frac{1}{x}\\bigr)$を掛けた$1 \\le n \\le x$にわたる素数冪和から、対数主項と定数を引いた残差$R_q(x)$を考える（<!--ref:quadratic-twist-reduction#sec-51-1|§{n}.1-->[§51.1](#sec-51-1)<!--/ref-->）。

この残差の上界から無零点性を引き出すには$2$つの問いに答える必要がある。第$1$に、$\\zeta(s)$では実区間$(0, 1)$上で$\\zeta(\\sigma) < 0$と実零点の不在が既知だったのに対し、一般の$L(s, \\psi)$では$(\\beta, 1)$上に実零点がないことを事前に仮定できない。比較項$x^{\\beta - 1}$との差の積分が非負の尾部をもつことと矛盾させるには、仮に実点$\\sigma_c \\in (\\beta, 1)$で$L(\\sigma_c, \\psi) = 0$が起きたとき、差の積分が$+\\infty$ではなく$-\\infty$へ発散するよう**実極の留数の符号**を確定しなければならない（<!--ref:quadratic-twist-reduction#sec-51-2|§{n}.2-->[§51.2](#sec-51-2)<!--/ref-->）。

第$2$に、**ひねり側$L(s, \\psi\\chi_{-d})$に零点があると何が支障になるのか**。因子$1 - \\chi_{-d}(n)$は対数微分の側で元の族$L(s, \\psi)$とひねり族$L(s, \\psi\\chi_{-d})$の差を作るため、留数の分子に現れるのは両族それぞれで全指標にわたり合計した零点位数の差である。同じ点にひねり側の零点が重なっても常に極が消えるわけではないが、両族の合計位数が等しい場合には極が消えて零点を見逃し、合計が等しくなくても$(\\beta, 1)$上では実極の留数の符号を損なうおそれがある。そこで既約剰余類$d \\equiv a \\pmod N$に属する素数がすべて$d \\equiv 7 \\pmod 8$かつ$\\gcd(N, d) = 1$を満たす法$N$（後の補助法$q_0$）と剰余類に限ったうえで、先に$\\beta > \\frac{1}{2}$と候補零点の高さ$H_0 = \\lvert\\operatorname{Im}(\\rho)\\rvert \\ge 0$を定め、範囲$\\operatorname{Re}(s) \\ge \\beta$かつ$\\lvert\\operatorname{Im}(s)\\rvert \\le H_0$（実軸上の高さ$0$を含む）でひねり族が$1$つも消えない素数$d \\equiv a \\pmod N$の存在を外部の**同時非消滅定理**から借りて排除を完結させる（<!--ref:quadratic-twist-reduction#sec-51-3|§{n}.3-->[§51.3](#sec-51-3)<!--/ref-->）。

ここで**本章が達成すること**と、後の<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->までの目標を区別しておこう。**第IX部「ひねった和に目標を移す」**を締めくくる本章（<!--ref:quadratic-twist-reduction#sec-51-4|§{n}.4-->[§51.4](#sec-51-4)<!--/ref-->まで）が証明するのは条件付きの帰着である。補助法$q_0 = 18480 q'$（$d_0 = q_0/2 - 1$）のもとで、単一の$\\beta \\in (\\frac{1}{2}, 1)$では、指定剰余類の各素数$d \\equiv d_0 \\pmod{q_0}$ごとに十分大きな全実数$x \\ge X_d$で$R_{q_0}(x) \\le x^{\\beta - 1}$が成り立っても法$q'$の全指標の非消滅は$\\operatorname{Re}(s) > \\beta$（$s \\ne 1$）に限られる。<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](#cor-51-1)<!--/ref-->の通り、**各法$q' \\in \\mathbb{N}$につきすべての$\\beta \\in (\\frac{1}{2}, 1)$で、指定剰余類の各素数$d \\equiv d_0 \\pmod{q_0}$ごとに十分大きな全実数$x \\ge X_d$で**この上界が成り立てばディリクレGRH（$q' = 1$ですべての$\\beta \\in (\\frac{1}{2}, 1)$なら$\\zeta(s)$のリーマン予想）が従う。

これに対し、その片側上界$R_{q_0}(u) \\le u^{\\beta - 1}$（$u \\ge X_d$）**そのものを実際に証明し**、本章の帰着に代入してGRHとRHを完結させることが、次章から<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->までの目標になる。

<a id="sec-51-1"></a>
## §51.1 素数冪の重みと残差

::: prereq
### 除去可能特異点と有理型関数の位数 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
有界な孤立特異点の正則補完と、対数微分$f'/f$が零点・極でもつ単純極の留数$\\operatorname{ord}_a(f)$。

### 指標の直交関係と中国剰余定理 | <!--ref:dirichlet-characters#thm-44-1|第{n}章 §{n}.2 定理 {n}.1-->[第44章 §44.2 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-44-2|§{n}.3 補題 {n}.2-->[§44.3 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->
合同類検出公式$\\frac{1}{\\varphi(q)}\\sum_{\\psi \\bmod q}\\psi(n) = \\mathbf{1}_{n \\equiv 1 \\pmod q}$と、互いに素な法に対する中国剰余定理。

### 素数$d \\equiv 7 \\pmod 8$の原始実奇指標$\\chi_{-d}$ | <!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 §{n}.3 系 {n}.1-->[第48章 §48.3 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->
$d \\equiv 7 \\pmod 8$なる素数$d$に対し、$\\chi_{-d}(n) = \\left(\\frac{n}{d}\\right)$が法$d$の原始実奇指標であり、$\\chi_{-d}(2) = 1$、奇素数$p$に対し$(-d/p) = (p/d)$となること。

### ディリクレ$L$関数の全域接続と非消滅 | <!--ref:dirichlet-grh#prop-50-1|第{n}章 §{n}.1 命題 {n}.1-->[第50章 §50.1 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->
任意のディリクレ指標の$L$関数の全平面$\\mathbb{C}$への有理型接続（非主指標では整関数）、主指標での$s = 1$の単純極と留数$\\frac{\\varphi(q)}{q}$、および$L(1, \\chi) \\ne 0$（非主指標）。
:::

法$q \\in \\mathbb{N}$の全指標$\\psi \\bmod q$を実数の非負重みで同時に捉え、さらに後の第X部で$\\sqrt{-d}$を付け加えた数の分解と結びつけるため、サーナウ[\`[Ser26]\`](../references/bibliography.md#bib-ser26)では次の二重フィルタをフォン・マンゴルト関数$\\Lambda(n)$に掛ける。

素数$d \\equiv 7 \\pmod 8$を$1$つ固定する。<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->より、ルジャンドル記号$\\chi_{-d}(n) := \\left(\\frac{n}{d}\\right)$は法$d$の**原始実奇指標**である。さらに$\\gcd(q, d) = 1$を満たす正整数$q \\in \\mathbb{N}$をとり、各$n \\in \\mathbb{N}$に対して実重み

$$
\\lambda(n) := \\Lambda(n)\\bigl(1 - \\chi_{-d}(n)\\bigr)\\mathbf{1}_{n \\equiv 1 \\pmod q}
$$

を定める（$\\lambda(n)$および後で定める$H(s),\\ c_q,\\ R_q(x)$はいずれも$q$だけでなく固定した素数$d$にも依存する）。

素数冪$n = p^k$（$p \\in \\mathcal{P},\\ k \\in \\mathbb{N}$）に対する$\\lambda(n)$の値を分類しよう。$\\Lambda(n)$は素数冪以外で$0$であり、$p^k \\not\\equiv 1 \\pmod q$の項（とくに$p \\mid q$）も$\\mathbf{1}_{p^k \\equiv 1 \\pmod q} = 0$で落ちる。残る$p^k \\equiv 1 \\pmod q$の項は、$p$と$d$の関係により次の$3$通りに分かれる。

1. **$\\chi_{-d}(p) = +1$のとき**
   完全乗法性からすべての$k \\ge 1$で$\\chi_{-d}(p^k) = 1$となり、すべての冪で$\\lambda(p^k) = 0$となる。
2. **$\\chi_{-d}(p) = -1$のとき**
   $\\chi_{-d}(p^k) = (-1)^k$ゆえ、奇数冪$k = 2m + 1$では$\\lambda(p^k) = 2\\log p$が残り、偶数冪$k = 2m$では$\\lambda(p^{2m}) = 0$へ消える。
3. **例外素数$p = d$のとき**
   $\\chi_{-d}(d^k) = 0$（$k \\ge 1$）より$1 - \\chi_{-d}(d^k) = 1$となり、$d^k \\equiv 1 \\pmod q$を満たす限り奇数冪でも偶数冪でも$\\lambda(d^k) = \\log d$が残る<!--mn:mn-51-1-->。

   ::: margin mn-51-1 | 例外素数$p = d$の重み$1$ | 奇数冪でも偶数冪でも$\\lambda(d^k) = \\log d$が残る
   一般の素数では$\\chi_{-d}(p) = \\pm 1$なので偶数冪$p^{2m}$で必ず$1 - \\chi_{-d}(p^{2m}) = 0$となって消えます。ところが$p = d$に限っては$\\chi_{-d}(d^k) = 0$のため、$1 - 0 = 1$という重み係数が落ちず、$d^2 \\equiv 1 \\pmod q$のような偶数冪でも$\\log d$の項が生き残ります。
   :::

具体例$(d, q) = (7, 4)$（$\\gcd(4, 7) = 1$）で$1 \\le n \\le 50$の範囲を確かめよう。$\\bmod\\,7$の非零平方剰余は$1, 2, 4$であるから、$\\chi_{-7}(n)$は$n \\equiv 1, 2, 4 \\pmod 7$で$+1$、$n \\equiv 3, 5, 6 \\pmod 7$で$-1$、$7 \\mid n$で$0$となる。$n \\equiv 1 \\pmod 4$を満たす$50$以下の素数冪は、$1$乗の素数$5, 13, 17, 29, 37, 41$と$2$乗以上の$3^2 = 9,\\ 5^2 = 25,\\ 7^2 = 49$の計$9$個のみである（$k \\ge 2$のとき$2^k$は$4$の倍数、$3^3 = 27 \\equiv 3 \\pmod 4$）。

| $n$ | 素数冪の形 | $n \\bmod 7$ | $\\chi_{-7}(n)$ | $1 - \\chi_{-7}(n)$ | $\\lambda(n)$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $5$ | $5^1$ | $5$ | $-1$ | $2$ | $2\\log 5$ |
| $9$ | $3^2$ | $2$ | $+1$ | $0$ | $0$ |
| $13$ | $13^1$ | $6$ | $-1$ | $2$ | $2\\log 13$ |
| $17$ | $17^1$ | $3$ | $-1$ | $2$ | $2\\log 17$ |
| $25$ | $5^2$ | $4$ | $+1$ | $0$ | $0$ |
| $29$ | $29^1$ | $1$ | $+1$ | $0$ | $0$ |
| $37$ | $37^1$ | $2$ | $+1$ | $0$ | $0$ |
| $41$ | $41^1$ | $6$ | $-1$ | $2$ | $2\\log 41$ |
| $49$ | $7^2$ | $0$ | $0$ | $1$ | $\\log 7$ |

$9 = 3^2$や$25 = 5^2$が偶数冪で$0$になるのに対し、$49 = 7^2$は$p = d = 7$ゆえ$\\lambda(49) = \\log 7$として残る様子が表から読み取れる。また$8 = 2^3$は$8 \\equiv 0 \\pmod 4$なので合同条件$n \\equiv 1 \\pmod 4$の段階で落とされている。なおこの$(d, q) = (7, 4)$は重み$\\lambda(n)$の性質を確かめるための小例であり、本番の帰着（<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](#cor-51-1)<!--/ref-->）で用いる補助法$q_0 = 18480 q'$とは区別する。後の補助法$q_0$ではそもそも$9 \\not\\equiv 1 \\pmod{18480}$であるため、$9$は合同条件の時点で現れない。

次に$\\lambda(n)$のディリクレ級数を$L$関数の対数微分へ移す際、各$\\psi \\bmod q$の二次ひねり$\\psi\\chi_{-d}$と、主指標の$s = 1$での極の扱いを次の補題で整えておく。

<a id="lem-51-1"></a>
> **補題 51.1（二次ひねり$\\psi\\chi_{-d}$の非主指標性と整関数$L^*(s, \\chi)$）**
> 1. **二次ひねりの非主指標性**
>    素数$d \\equiv 7 \\pmod 8$と$\\gcd(q, d) = 1$を満たす正整数$q \\in \\mathbb{N}$をとる。法$q$の任意のディリクレ指標$\\psi \\bmod q$に対し、各点積$(\\psi\\chi_{-d})(n) := \\psi(n)\\chi_{-d}(n)$は法$qd$の**非主**ディリクレ指標である（$\\psi\\chi_{-d} \\ne \\chi_{0, qd}$）。
> 2. **$s = 1$の極を補完した整関数$L^*(s, \\chi)$**
>    任意の法$M \\in \\mathbb{N}$とディリクレ指標$\\chi \\bmod M$に対し、関数$L^*(s, \\chi)$（略記$L^*_\\chi(s)$）を
>
>    $$
>    L^*(s, \\chi) := \\begin{cases}
>    (s - 1)L(s, \\chi_{0, M}) & (\\chi = \\chi_{0, M},\\ s \\ne 1), \\\\
>    \\dfrac{\\varphi(M)}{M} & (\\chi = \\chi_{0, M},\\ s = 1), \\\\
>    L(s, \\chi) & (\\chi \\ne \\chi_{0, M},\\ s \\in \\mathbb{C})
>    \\end{cases}
>    $$
>
>    と定める（誘導元の原始指標$\\chi^*$とは別の記号である）。このとき$L^*_\\chi(s)$はすべての$\\chi \\bmod M$について$\\mathbb{C}$上の整関数であり、$L^*_\\chi(1) \\ne 0$を満たす。さらに任意の$s \\in \\mathbb{C} \\setminus \\{1\\}$で$\\operatorname{ord}_s(L^*_\\chi) = \\operatorname{ord}_s\\bigl(L(\\cdot, \\chi)\\bigr)$であり、主指標では$\\mathbb{C}$上の有理型関数の等式として（通常の数値等式としては$s \\ne 1$かつ$L(s, \\chi_{0, M}) \\ne 0$なる$s \\in \\mathbb{C}$で）
>
>    $$
>    \\frac{L'(s, \\chi_{0, M})}{L(s, \\chi_{0, M})} = \\frac{(L^*_{\\chi_{0, M}})'(s)}{L^*_{\\chi_{0, M}}(s)} - \\frac{1}{s - 1}
>    $$
>
>    が成り立つ。

**証明.**

**(1)**
$\\psi$は周期$q$、$\\chi_{-d}$は周期$d$でともに完全乗法的であるから、積$\\psi\\chi_{-d}$は周期$qd$をもち完全乗法的である。$\\gcd(q, d) = 1$より$\\gcd(n, qd) = 1 \\iff \\gcd(n, q) = \\gcd(n, d) = 1$ゆえ、$\\gcd(n, qd) > 1$で$(\\psi\\chi_{-d})(n) = 0$、$\\gcd(n, qd) = 1$で$\\lvert(\\psi\\chi_{-d})(n)\\rvert = 1$となるため、$\\psi\\chi_{-d}$は法$qd$のディリクレ指標である。

また$\\gcd(q, d) = 1$と中国剰余定理（<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (1)）より、$n_0 \\equiv 1 \\pmod q$かつ$n_0 \\equiv -1 \\pmod d$なる整数$n_0$がとれる。$\\gcd(n_0, qd) = 1$であり、<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->より$\\chi_{-d}(-1) = -1$ゆえ、

$$
(\\psi\\chi_{-d})(n_0) = \\psi(1)\\chi_{-d}(-1) = -1 \\ne 1 = \\chi_{0, qd}(n_0)
$$

となり、$\\psi\\chi_{-d} \\ne \\chi_{0, qd}$が従う。

**(2)**
$\\chi \\ne \\chi_{0, M}$では<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (1), (2)より$L^*_\\chi(s) = L(s, \\chi)$は整関数かつ$L^*_\\chi(1) \\ne 0$である。$\\chi = \\chi_{0, M}$では同命題(1)より$L(s, \\chi_{0, M})$が$\\mathbb{C} \\setminus \\{1\\}$上正則・$s = 1$に留数$\\frac{\\varphi(M)}{M} > 0$の単純極をもつため、$(s - 1)L(s, \\chi_{0, M})$は$s = 1$で除去可能特異点（<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->）をもち、補完値$\\frac{\\varphi(M)}{M} \\ne 0$で$\\mathbb{C}$上の整関数になる。

$s \\in \\mathbb{C} \\setminus \\{1\\}$では$s - 1 \\ne 0$ゆえ、$L^*_\\chi$と$L(\\cdot, \\chi)$の位数は一致する（<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）。さらに$\\chi = \\chi_{0, M}$のとき、$s \\ne 1$かつ$L(s, \\chi_{0, M}) \\ne 0$（すなわち$L^*_{\\chi_{0, M}}(s) \\ne 0$）の上で積の微分法則より対数微分の等式が成り立ち、$\\mathbb{C}$上の有理型関数として等しい。$\\blacksquare$

なお$q = 1$では$\\chi_{0, 1} \\equiv 1$ゆえ、<!--ref:quadratic-twist-reduction#lem-51-1|補題 {n}.1-->[補題 51.1](#lem-51-1)<!--/ref--> (1)を$q = 1$に適用すると$\\psi\\chi_{-d} = \\chi_{-d}$自身（法$d$の非主指標）になる。

ここでサーナウ[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の対数微分結合$H(s)$と二次ひねり残差$R_q(x)$を定義する前に、式の中に現れる定数「$-1$」と「$c_q = H(1)$」の動機を$\\operatorname{Re}(s) > 1$の計算から見ておこう<!--mn:mn-51-2-->。和の重み$\\bigl(\\frac{1}{n} - \\frac{1}{x}\\bigr)$（$1 \\le n \\le x$）を積分$\\int_1^\\infty (\\cdots)x^{-s}\\,dx$に通すと、<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->と同じく複素平面上で分子に零点のない有理型関数で$s = 0, 1$を極とする核$\\frac{n^{-s}}{s(s - 1)}$が現れる。一方、直交関係から$\\sum_{n=1}^\\infty \\lambda(n)n^{-s} = \\frac{1}{\\varphi(q)}\\sum_{\\psi \\bmod q}\\bigl(-\\frac{L'(s, \\psi)}{L(s, \\psi)} + \\frac{L'(s, \\psi\\chi_{-d})}{L(s, \\psi\\chi_{-d})}\\bigr)$となり、<!--ref:quadratic-twist-reduction#lem-51-1|補題 {n}.1-->[補題 51.1](#lem-51-1)<!--/ref-->によりひねり側$\\psi\\chi_{-d}$はすべて非主指標で$s = 1$に極をもたず、非ひねり側の主指標$\\psi = \\chi_{0, q}$だけが$s = 1$に主要部$+\\frac{1}{\\varphi(q)(s - 1)}$を生む。この極項に$+\\frac{1}{\\varphi(q)}$を添えて

$$
\\frac{1}{\\varphi(q)}\\left(1 + \\frac{1}{s - 1}\\right) = \\frac{s}{\\varphi(q)(s - 1)}
$$

へまとめておくと、核$\\frac{1}{s(s - 1)}$を掛けたとき分子・分母の$s$が約分されて$\\frac{1}{\\varphi(q)(s - 1)^2} = \\int_1^\\infty \\frac{\\log x}{\\varphi(q)}x^{-s}\\,dx$となり、残差から引く対数主項$-\\frac{\\log x}{\\varphi(q)}$とちょうど打ち消し合う。その見返りとして正則側の$H(s)$から$\\frac{1}{\\varphi(q)}$、すなわち括弧内で$1$を差し引いておくのである。さらに残差から定数$c_q$を引くと、$\\int_1^\\infty c_q x^{-s}\\,dx = \\frac{c_q}{s - 1} = \\frac{s c_q}{s(s - 1)}$が引かれて積分の分子が$H(s) - s c_q$となるため、$s = 1$で分子を$0$にして分母の$s - 1$を打ち消せる唯一の選択が$c_q := H(1)$になる。

::: margin mn-51-2 | 定数の振り分けと対数主項の相殺 | 式の中に現れる定数「$-1$」と「$c_q = H(1)$」の動機を$\\operatorname{Re}(s) > 1$の計算から見ておこう
極の側を$\\frac{s}{\\varphi(q)(s - 1)}$にまとめておくと、メリン核の因子$\\frac{1}{s(s - 1)}$を掛けたとき分子・分母の$s$が約分されて$\\frac{1}{\\varphi(q)(s - 1)^2}$が生じます。一方、$\\operatorname{Re}(s) > 1$で残差の対数項を積分すると$-\\int_1^\\infty \\frac{\\log x}{\\varphi(q)}x^{-s}\\,dx = -\\frac{1}{\\varphi(q)(s - 1)^2}$です。二つはちょうど打ち消し合います。
:::

<a id="def-51-1"></a>
> **定義 51.1（対数微分結合$H(s)$・定数$c_q$および二次ひねり残差$R_q(x)$）**
> 素数$d \\equiv 7 \\pmod 8$と$\\gcd(q, d) = 1$を満たす正整数$q \\in \\mathbb{N}$を固定する。
>
> 1. $\\mathbb{C}$上の有理型関数$H(s)$を
>
>    $$
>    H(s) := \\frac{1}{\\varphi(q)}\\left(\\sum_{\\psi \\bmod q}\\left(\\frac{(L^*_{\\psi\\chi_{-d}})'(s)}{L^*_{\\psi\\chi_{-d}}(s)} - \\frac{(L^*_\\psi)'(s)}{L^*_\\psi(s)}\\right) - 1\\right)
>    $$
>
>    と定める（<!--ref:quadratic-twist-reduction#lem-51-1|補題 {n}.1-->[補題 51.1](#lem-51-1)<!--/ref--> (2)により$s = 1$で全項の分母が非零ゆえ$H(s)$は$s = 1$の近傍で正則である）。そこで定数$c_q$を
>
>    $$
>    c_q := H(1)
>    $$
>
>    とおく。
> 2. すべての実数$x \\ge 1$に対し、重み$\\lambda(n) = \\Lambda(n)\\bigl(1 - \\chi_{-d}(n)\\bigr)\\mathbf{1}_{n \\equiv 1 \\pmod q}$（法$q$を明示するときは$\\lambda_q(n)$とも記す）を用いて、**二次ひねり残差**$R_q(x)$を
>
>    $$
>    R_q(x) := \\sum_{1 \\le n \\le x} \\lambda(n)\\left(\\frac{1}{n} - \\frac{1}{x}\\right) - \\frac{\\log x}{\\varphi(q)} - c_q
>    $$
>
>    と定める（$\\lambda(n) = \\lambda_q(n)$、$c_q$および$R_q(x)$は法$q$だけでなく固定した素数$d$にも依存する）。

後の<!--ref:quadratic-twist-reduction#sec-51-3|§{n}.3-->[§51.3](#sec-51-3)<!--/ref-->以降で目標とする片側不等式がなぜ$x^\\beta$ではなく$R_q(x) \\le x^{\\beta - 1}$（$\\frac{1}{2} < \\beta < 1$）の形をしているのか、ここで一度式を動かして確かめておこう。$x \\ge 1$は正であるから、$R_q(x) \\le x^{\\beta - 1}$の両辺に$x$を掛ければ$x R_q(x) \\le x^\\beta$と同値になる。実際、$R_q(x)$の各項に$x$を掛けると重みは$x\\bigl(\\frac{1}{n} - \\frac{1}{x}\\bigr) = \\frac{x}{n} - 1$（$1 \\le n \\le x$）となって

$$
x R_q(x) = \\sum_{1 \\le n \\le x} \\lambda(n)\\left(\\frac{x}{n} - 1\\right) - \\frac{x\\log x}{\\varphi(q)} - c_q x
$$

となり、各$n$を過ぎる瞬間の重み$\\frac{x}{n} - 1$が段差ではなく$0$から連続に立ち上がる。引く主項自体は$\\frac{x\\log x}{\\varphi(q)} + c_q x$であって<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->の$\\psi(x) - x$とは異なるが、$x$を掛けたことで、<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->の評価$\\psi(x) - x \\le C x^\\theta$と今回の評価$x R_q(x) \\le x^\\beta$では**比較対象がどちらも$x$のべきに揃う**。したがって$x \\ge X_d$で$R_q(x) \\le x^{\\beta - 1}$が成り立つとき、差

$$
x^\\beta - x R_q(x) = x\\bigl(x^{\\beta - 1} - R_q(x)\\bigr)
$$

は尾部$x \\ge X_d$で非負になる。まず$\\operatorname{Re}(s) > 1$（$> \\beta$）において、これに$x^{-s - 1}$を掛けた絶対収束積分の等式

$$
\\int_1^\\infty \\bigl(x^\\beta - x R_q(x)\\bigr)x^{-s - 1}\\,dx = \\frac{1}{s - \\beta} - \\int_1^\\infty R_q(x)x^{-s}\\,dx
$$

を確かめ、<!--ref:landau-positivity#cor-42-1|第{n}章 §{n}.2 系 {n}.1-->[第42章 §42.2 系 42.1](./ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref--> (1)の通り有限区間$[1, X_d]$からの整関数部分を分けてから非負の尾部$\\int_{X_d}^\\infty$へ移せば、<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->のランダウ正値性定理と次節の留数符号を組み合わせて収束軸を抑えられる（<!--ref:quadratic-twist-reduction#sec-51-3|§{n}.3-->[§51.3](#sec-51-3)<!--/ref-->。なお次節では$\\operatorname{Re}(s) > 1$での項別積分$\\int_n^\\infty \\bigl(\\frac{1}{n} - \\frac{1}{x}\\bigr)x^{-s}\\,dx = \\frac{n^{-s}}{s(s - 1)}$も直接計算するため、比較経路の<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->を読んでいなくてもこのまま読み進められる）。

変数と記号の役割も明確に区別しておこう。<!--ref:quadratic-twist-reduction#def-51-1|定義 {n}.1-->[定義 51.1](#def-51-1)<!--/ref-->で固定するパラメータは法$q \\in \\mathbb{N}$と素数$d \\equiv 7 \\pmod 8$（$\\gcd(q, d) = 1$）であり、動かす変数は自然数$n \\in \\mathbb{N}$、複素数$s \\in \\mathbb{C}$、および実数$x \\ge 1$である（後の<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で離散尺度$x \\in \\mathbb{N}$と区別するときは連続実変数を$u \\ge 1$と書く）。単独の法$q$を固定している間は重みを$\\lambda(n)$と略記するが、後の<!--ref:quadratic-twist-reduction#sec-51-4|§{n}.4-->[§51.4](#sec-51-4)<!--/ref-->や<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->のように複数の法を区別するときなど、法$q$を明示する際には$\\lambda_q(n)$とも記す。添字に$d$を省いて書いていても、$\\lambda(n)$および$\\lambda_q(n)$、ならびに$H(s),\\ c_q,\\ R_q(x)$はいずれも法$q$だけでなく固定した素数$d$にも依存する。また本書に現れる似た名前の記号とは役割が異なる：

- **$G(x)$**（<!--ref:smoothed-reduction#def-43-1|第{n}章 定義 {n}.1-->[第43章 定義 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#def-43-1)<!--/ref-->）は指標ひねりも合同条件も入れない$\\zeta(s)$単独の平滑化残差であり、重みが$(x/n - 1)_+$（尺度$x$倍）の関数である（ガウス和$G(\\chi)$とも異なる）。
- **$R_q(x)$**（<!--ref:quadratic-twist-reduction#def-51-1|定義 {n}.1-->[定義 51.1](#def-51-1)<!--/ref-->）は固定した$(q, d)$に対する単一尺度の二重フィルタ付き残差であり、重み$(1/n - 1/x)$をとって$O_{q, d}(1 + \\log x)$の尺度に抑えた関数である（<!--ch:riemann-prime-formula-->[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->のリーマン近似関数$R(x)$とは別物である）。
- **$R$**（後の<!--ch:gram-upper-bound,main-inequality-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)・[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->で導入する合計残差）は、各許容データに対して小尺度$x$と大尺度$x_1$の残差$R_{q_0}(x),\\ R_{q_0}(x_1),\\ R_1(x_1)$を束ねて得られる$1$つの実数であり、単一尺度の関数$R_q(x)$とは異なる対象である。

---

<a id="sec-51-2"></a>
## §51.2 メリン変換と留数の符号

::: prereq
### アーベルの部分和分とチェビシェフの上界 | <!--ref:arithmetic-abel#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->・<!--ref:prime-map#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->
部分和分公式と、すべての実数$t \\ge 2$に対するチェビシェフ評価$\\psi(t) = O(t)$。

### ゼータ級数の対数重み評価と広義積分の項別交換 | <!--ref:zeta-euler#lem-4-1|第{n}章 §{n}.1 補題 {n}.1-->[第4章 §4.1 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->・<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 §{n}.3 系 {n}.1-->[第18章 §18.3 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->
$\\sum_{n=1}^\\infty (\\log n)n^{-\\sigma} < \\infty$（$\\sigma > 1$）、および絶対積分総和有限と局所一様収束のもとでの級数と広義積分の項別交換。

### 除去可能特異点と対数微分の留数 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
有界な孤立特異点の正則補完、および対数微分$f'/f$の単純極と留数$\\operatorname{ord}_{s_0}(f)$。

### 合同類の指標検出と$L(s, \\chi)$の対数微分 | <!--ref:dirichlet-characters#thm-44-1|第{n}章 §{n}.2 定理 {n}.1-->[第44章 §44.2 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->
$\\frac{1}{\\varphi(q)}\\sum_{\\psi \\bmod q}\\psi(n) = \\mathbf{1}_{n \\equiv 1 \\pmod q}$と、$\\operatorname{Re}(s) > 1$上の$-L'(s, \\chi)/L(s, \\chi) = \\sum_{n=1}^\\infty \\chi(n)\\Lambda(n)n^{-s}$。

### 整関数$L^*_\\chi(s)$と二次ひねり残差$R_q(x)$ | <!--ref:quadratic-twist-reduction#lem-51-1|§{n}.1 補題 {n}.1-->[§51.1 補題 51.1](#lem-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#def-51-1|定義 {n}.1-->[定義 51.1](#def-51-1)<!--/ref-->
$\\psi\\chi_{-d}$の非主指標性、主指標の対数微分分離、および$H(s), c_q, R_q(x)$の定義。
:::

<!--ref:quadratic-twist-reduction#sec-51-1|§{n}.1-->[§51.1](#sec-51-1)<!--/ref-->で設計した定数の振り分け$H(s)$と$c_q = H(1)$が、実際に$\\operatorname{Re}(s) > 1$上の広義積分$\\int_1^\\infty R_q(x)x^{-s}\\,dx$を$s = 1$で正則な有理型関数$I_q(s)$へ移し、一般の点$s_0 \\notin \\{0, 1\\}$にどのような留数を生むかを次の命題で証明しよう。

<a id="prop-51-1"></a>
> **命題 51.1（$\\lambda(n)$の母関数・$c_q$の実数性および$R_q(x)$のメリン型積分と留数公式）**
> 素数$d \\equiv 7 \\pmod 8$と$\\gcd(q, d) = 1$なる$q \\in \\mathbb{N}$を固定する。
>
> 1. **ディリクレ級数表示と$c_q$の実数性**
>    $\\operatorname{Re}(s) > 1$において$\\sum_{n=1}^\\infty \\lambda(n)n^{-s}$は絶対かつ広義一様収束し、
>
>    $$
>    \\sum_{n=1}^\\infty \\frac{\\lambda(n)}{n^s} = H(s) + \\frac{s}{\\varphi(q)(s - 1)} \\qquad (\\operatorname{Re}(s) > 1)
>    $$
>
>    が成り立つ。さらに$c_q = H(1) \\in \\mathbb{R}$は実数であり、$R_q(x)$は$[1, \\infty)$上の実数値連続関数であって、すべての$x \\ge 1$に対し$R_q(x) = O_{q, d}(1 + \\log x)$を満たす。
> 2. **$\\operatorname{Re}(s) > 1$におけるメリン型積分表示**
>    開半平面$\\operatorname{Re}(s) > 1$上の任意の複素数$s$に対して広義積分$\\int_1^\\infty R_q(x)x^{-s}\\,dx$は絶対収束し、
>
>    $$
>    \\int_1^\\infty R_q(x)\\,x^{-s}\\,dx = \\frac{H(s) - s c_q}{s(s - 1)} \\qquad (\\operatorname{Re}(s) > 1)
>    $$
>
>    が成り立つ。
> 3. **$s = 1$の除去可能性と一般の点$s_0 \\in \\mathbb{C} \\setminus \\{0, 1\\}$における留数**
>    右辺の有理型関数を$I_q(s) := \\frac{H(s) - s c_q}{s(s - 1)}$（$s \\in \\mathbb{C}$）とおく。このとき$s = 1$は$I_q(s)$の除去可能特異点（極ではない）であり、正則補完値$I_q(1) := H'(1) - c_q$をとる。また任意の$s_0 \\in \\mathbb{C} \\setminus \\{0, 1\\}$に対し、非ひねり族と二次ひねり族の零点総位数をそれぞれ
>
>    $$
>    \\begin{aligned}
>    N_{\\mathrm{un}}(s_0) &:= \\sum_{\\psi \\bmod q} \\operatorname{ord}_{s_0}\\bigl(L(\\cdot, \\psi)\\bigr), \\\\
>    N_{\\mathrm{tw}}(s_0) &:= \\sum_{\\psi \\bmod q} \\operatorname{ord}_{s_0}\\bigl(L(\\cdot, \\psi\\chi_{-d})\\bigr)
>    \\end{aligned}
>    $$
>
>    とおくと、$I_q(s)$は$s = s_0$に高々$1$位の極をもち、$N_{\\mathrm{un}}(s_0) = N_{\\mathrm{tw}}(s_0)$ならば$s = s_0$で正則（除去可能特異点、留数$0$）、$N_{\\mathrm{un}}(s_0) \\ne N_{\\mathrm{tw}}(s_0)$ならば単純極をもち、その留数は
>
>    $$
>    \\operatorname{Res}_{s = s_0} I_q(s) = \\frac{N_{\\mathrm{un}}(s_0) - N_{\\mathrm{tw}}(s_0)}{\\varphi(q)\\,s_0(1 - s_0)}
>    $$
>
>    で与えられる。

**証明.**

**(1)**
すべての$n \\in \\mathbb{N}$で$0 \\le \\lambda(n) \\le 2\\Lambda(n) \\le 2\\log n$であり、<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (2)より$\\sigma > 1$で$\\sum_{n=1}^\\infty (\\log n)n^{-\\sigma} < \\infty$ゆえ、級数$\\sum_{n=1}^\\infty \\lambda(n)n^{-s}$は$\\operatorname{Re}(s) > 1$で絶対かつ広義一様収束する。<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->（$a = 1$）と<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)を用いると、$\\operatorname{Re}(s) > 1$で

$$
\\begin{aligned}
\\sum_{n=1}^\\infty \\frac{\\lambda(n)}{n^s}
&= \\frac{1}{\\varphi(q)}\\sum_{\\psi \\bmod q}\\sum_{n=1}^\\infty \\frac{\\psi(n)\\bigl(1 - \\chi_{-d}(n)\\bigr)\\Lambda(n)}{n^s} \\\\
&= \\frac{1}{\\varphi(q)}\\sum_{\\psi \\bmod q}\\left(-\\frac{L'(s, \\psi)}{L(s, \\psi)} + \\frac{L'(s, \\psi\\chi_{-d})}{L(s, \\psi\\chi_{-d})}\\right)
\\end{aligned}
$$

を得る。<!--ref:quadratic-twist-reduction#lem-51-1|補題 {n}.1-->[補題 51.1](#lem-51-1)<!--/ref--> (1), (2)により各$\\psi\\chi_{-d}$は非主指標、また非ひねり側では$\\psi = \\chi_{0, q}$のみ$\\frac{1}{s - 1}$が現れる（$\\operatorname{Re}(s) > 1$で各$L$関数は非零）から、

$$
\\begin{aligned}
\\sum_{n=1}^\\infty \\frac{\\lambda(n)}{n^s}
&= \\frac{1}{\\varphi(q)}\\left(\\sum_{\\psi \\bmod q}\\left(\\frac{(L^*_{\\psi\\chi_{-d}})'(s)}{L^*_{\\psi\\chi_{-d}}(s)} - \\frac{(L^*_\\psi)'(s)}{L^*_\\psi(s)}\\right) + \\frac{1}{s - 1}\\right) \\\\
&= H(s) + \\frac{1}{\\varphi(q)}\\left(1 + \\frac{1}{s - 1}\\right) \\\\
&= H(s) + \\frac{s}{\\varphi(q)(s - 1)}
\\end{aligned}
$$

が成り立つ。実数$\\sigma > 1$では$\\lambda(n) \\in \\mathbb{R}$ゆえ$H(\\sigma) \\in \\mathbb{R}$であり、$H(s)$の$s = 1$での連続性から$c_q = H(1) = \\lim_{\\sigma \\to 1+} H(\\sigma) \\in \\mathbb{R}$である。

各有限区間$[1, X]$上で$\\sum_{1 \\le n \\le x}\\lambda(n)\\bigl(\\frac{1}{n} - \\frac{1}{x}\\bigr)$は有限個の連続関数（$x = n$での値は$0$で連続）の和ゆえ、$R_q(x)$は$[1, \\infty)$上の実数値連続関数である。また<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->よりすべての$t \\ge 2$で$\\psi(t) \\le C_2 t$が成り立ち、$1 \\le t < 2$では素数冪がなく$\\psi(t) = 0$であるから、すべての実数$t \\ge 1$で$0 \\le \\psi(t) \\le C_2 t$となる。部分和分公式（<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->）を$f(t) = \\frac{1}{t} - \\frac{1}{x} \\in C^1([1, x])$に適用すると、全$x \\ge 1$で

$$
\\begin{aligned}
0 \\le \\sum_{1 \\le n \\le x}\\lambda(n)\\left(\\frac{1}{n} - \\frac{1}{x}\\right)
&\\le 2\\sum_{1 \\le n \\le x}\\Lambda(n)\\left(\\frac{1}{n} - \\frac{1}{x}\\right) \\\\
&= 2\\int_1^x \\frac{\\psi(t)}{t^2}\\,dt \\\\
&\\le 2C_2 \\log x
\\end{aligned}
$$

となり、$R_q(x) = O_{q, d}(1 + \\log x)$が従う。

**(2)**
$\\sigma := \\operatorname{Re}(s) > 1$を固定し、$\\delta := \\frac{\\sigma - 1}{2} > 0$とおく。<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->の証明と同様に、任意の実数$x \\ge 1$に対し$u = x^\\delta \\ge 1$で$\\log u \\le u$より$\\log x = \\delta^{-1}\\log(x^\\delta) \\le \\delta^{-1} x^\\delta$が成り立つ。よって(1)の上界から$\\lvert R_q(x)x^{-s}\\rvert \\ll_{q, d, \\sigma} x^{-(1 + \\sigma)/2}$となり、$\\int_1^\\infty R_q(x)x^{-s}\\,dx$は$\\operatorname{Re}(s) > 1$全体で絶対収束する。

次に重み付き和の積分を計算する。$\\Lambda(1) = 0$ゆえ$n = 1$の項は$0$であり、各$n \\ge 2$と$\\operatorname{Re}(s) > 1$に対して

$$
\\begin{aligned}
\\int_1^\\infty \\mathbf{1}_{n \\le x}\\left(\\frac{1}{n} - \\frac{1}{x}\\right)x^{-s}\\,dx
&= \\int_n^\\infty \\left(\\frac{1}{n} x^{-s} - x^{-s - 1}\\right)dx \\\\
&= \\left[\\frac{x^{1 - s}}{n(1 - s)} - \\frac{x^{-s}}{-s}\\right]_n^\\infty \\\\
&= \\frac{n^{-s}}{s(s - 1)}
\\end{aligned}
$$

となる。各項$u_n(x) := \\lambda(n)\\mathbf{1}_{n \\le x}\\bigl(\\frac{1}{n} - \\frac{1}{x}\\bigr)x^{-s}$（$n \\ge 2$）は$x = n$での値が$0$で$[1, \\infty)$上連続であり、任意の有界閉区間$[1, X]$上では$n \\le X$の有限和しか現れない（したがって有限和として一様収束し、和関数も連続ゆえ<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->の第$2$条件を満たす）。さらに第$1$条件も$\\sum_{n=2}^\\infty \\int_1^\\infty \\lvert u_n(x)\\rvert\\,dx = \\frac{1}{\\sigma(\\sigma - 1)}\\sum_{n=2}^\\infty \\lambda(n)n^{-\\sigma} < \\infty$から満たされるため、同系により無限和と広義積分を項別交換でき、(1)より

$$
\\int_1^\\infty \\left(\\sum_{1 \\le n \\le x}\\lambda(n)\\left(\\frac{1}{n} - \\frac{1}{x}\\right)\\right)x^{-s}\\,dx
= \\frac{H(s)}{s(s - 1)} + \\frac{1}{\\varphi(q)(s - 1)^2}
$$

を得る。他方、部分積分と直接計算から

$$
\\begin{aligned}
\\int_1^\\infty \\frac{\\log x}{\\varphi(q)}x^{-s}\\,dx &= \\frac{1}{\\varphi(q)(s - 1)^2}, \\\\
\\int_1^\\infty c_q\\,x^{-s}\\,dx &= \\frac{c_q}{s - 1} = \\frac{s c_q}{s(s - 1)}
\\end{aligned}
$$

であるから、両者を引けば$\\frac{1}{\\varphi(q)(s - 1)^2}$が相殺して$\\int_1^\\infty R_q(x)x^{-s}\\,dx = \\frac{H(s) - s c_q}{s(s - 1)}$が得られる。

**(3)**
$H(s)$は$s = 1$の近傍で正則かつ$H(1) = c_q$ゆえ、$s \\to 1$のとき

$$
\\begin{aligned}
H(s) - s c_q
&= \\bigl(H(s) - H(1)\\bigr) - c_q(s - 1) \\\\
&= \\bigl(H'(1) - c_q\\bigr)(s - 1) + O\\bigl((s - 1)^2\\bigr)
\\end{aligned}
$$

となる。したがって$I_q(s) = \\frac{H(s) - s c_q}{s(s - 1)}$は$s \\to 1$で有限値$H'(1) - c_q$に収束し、<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->より$s = 1$は除去可能特異点である（正則補完して極ではない）。

最後に$s_0 \\in \\mathbb{C} \\setminus \\{0, 1\\}$を固定する。<!--ref:quadratic-twist-reduction#lem-51-1|補題 {n}.1-->[補題 51.1](#lem-51-1)<!--/ref--> (2)より各$L^*_\\chi$は恒等的に零でない整関数で、$s_0 \\ne 1$ゆえ$\\operatorname{ord}_{s_0}(L^*_\\chi) = \\operatorname{ord}_{s_0}(L(\\cdot, \\chi))$である。<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->により$(L^*_\\chi)'/L^*_\\chi$は$s = s_0$に高々$1$位の極と留数$\\operatorname{ord}_{s_0}(L(\\cdot, \\chi))$をもつため、$H(s)$も$s = s_0$に高々$1$位の極と留数$\\frac{N_{\\mathrm{tw}}(s_0) - N_{\\mathrm{un}}(s_0)}{\\varphi(q)}$をもつ。

$I_q(s) = \\frac{H(s)}{s(s - 1)} - \\frac{c_q}{s - 1}$では$s_0 \\notin \\{0, 1\\}$ゆえ$\\frac{c_q}{s - 1}$が$s_0$で正則、$\\frac{1}{s(s - 1)}$が$s_0$で正則かつ非零であるから、<!--ref:residues#prop-9-1|第{n}章 命題 {n}.1-->[第9章 命題 9.1](./ch09-laurent-series-and-residues.md#prop-9-1)<!--/ref-->より$I_q(s)$は$s_0$に高々$1$位の極をもち、

$$
\\begin{aligned}
\\operatorname{Res}_{s = s_0} I_q(s)
&= \\frac{\\operatorname{Res}_{s = s_0} H(s)}{s_0(s_0 - 1)} \\\\
&= \\frac{N_{\\mathrm{tw}}(s_0) - N_{\\mathrm{un}}(s_0)}{\\varphi(q)\\,s_0(s_0 - 1)} \\\\
&= \\frac{N_{\\mathrm{un}}(s_0) - N_{\\mathrm{tw}}(s_0)}{\\varphi(q)\\,s_0(1 - s_0)}
\\end{aligned}
$$

となる。とくに$N_{\\mathrm{un}}(s_0) = N_{\\mathrm{tw}}(s_0)$ならば高々$1$位の極の留数が$0$、すなわち$I_q(s)$は$s_0$の穿孔近傍で有界となり、<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->により除去可能特異点（正則）である。$\\blacksquare$

ここで次節の帰着を支える留数公式の働きを整理しておこう。式$\\operatorname{Res}_{s = s_0} I_q(s) = \\frac{N_{\\mathrm{un}}(s_0) - N_{\\mathrm{tw}}(s_0)}{\\varphi(q)\\,s_0(1 - s_0)}$が機能するには、二次ひねり側の非消滅$N_{\\mathrm{tw}}(s) = 0$が**二重の意味**で鍵となる。

1. **収束軸上の実点$s = \\sigma_c \\in (\\beta, 1)$における極の排除**
   次節で問題にする$\\beta < \\sigma_c < 1$では、$\\varphi(q)\\sigma_c(1 - \\sigma_c) > 0$かつ$\\frac{1}{s - \\beta}$が$s = \\sigma_c$で正則である。もし$N_{\\mathrm{tw}}(\\sigma_c) = 0$の下で$N_{\\mathrm{un}}(\\sigma_c) \\ge 1$が起きれば、$I_q(s)$は$s = \\sigma_c$に**正の留数**をもち、差$\\frac{1}{s - \\beta} - I_q(s)$の留数は負になる。すると$\\sigma \\to \\sigma_c+$で$-\\infty$へ発散し、$\\sigma > \\sigma_c$における実際の積分の尾部非負性に反する。
2. **複素零点$\\rho$における相殺の防止**
   $N_{\\mathrm{un}}(\\rho) = N_{\\mathrm{tw}}(\\rho) > 0$が起きると分子が$0$になって$I_q(s)$が$s = \\rho$で正則になり、零点を見逃してしまう。$N_{\\mathrm{tw}}(\\rho) = 0$であれば相殺が起きず、$I_q$が$\\rho$で正則であることから直ちに$N_{\\mathrm{un}}(\\rho) = 0$が導かれる。

また[\`[Ser26]\`](../references/bibliography.md#bib-ser26)のLean補題\`integral_primeRemainder\`との違いにも触れておこう。Lean版ではチェビシェフ評価$\\psi(t) = O(t)$を経由せず$\\Lambda(n) \\le \\log n$から直接得られる粗い評価$R_q(x) = O_{q, d}(x)$に合わせて$\\operatorname{Re}(s) > 2$で積分表示を証明しているのに対し、本書の<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](#prop-51-1)<!--/ref--> (2)は<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->の評価を用いてより広い$\\operatorname{Re}(s) > 1$全体で絶対収束積分として示した。後の議論では有理型一致の定理で延ばすため、どちらから出発しても同じ結論になる。

なお$q = 1$での$R_1(x)$と<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の$G(x)/x$の直接関係は<!--ex:quadratic-twist-reduction#exr-51-1|問題 {n}.1-->[問題 51.1](../exercises/ex51.md#exr-51-1)<!--/ex-->で、$d = 7$での具体計算は<!--ex:quadratic-twist-reduction#exr-51-2|問題 {n}.2-->[問題 51.2](../exercises/ex51.md#exr-51-2)<!--/ex-->で確かめる。

---

<a id="sec-51-3"></a>
## §51.3 二次ひねりと片側帰着

::: prereq
### 除去可能特異点と有理型一致の定理 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->・<!--ref:argument-products#prop-10-1|第{n}章 §{n}.1 命題 {n}.1-->[第10章 §10.1 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->
単純極の主要部分離と、開領域で一致する有理型関数の大域的一致。

### メリン版ランダウ正値性定理と有限区間の切り分け | <!--ref:landau-positivity#def-42-1|第{n}章 §{n}.1 定義 {n}.1-->[第42章 §42.1 定義 42.1](./ch42-landau-positivity-and-oscillation.md#def-42-1)<!--/ref-->・<!--ref:landau-positivity#thm-42-1|定理 {n}.1-->[定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->・<!--ref:landau-positivity#cor-42-1|§{n}.2 系 {n}.1-->[§42.2 系 42.1](./ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref-->
収束軸$\\sigma_c$の定義、有限な収束軸$\\sigma_c \\in \\mathbb{R}$での実点正則延長不可能性、および有限区間$[1, X_0]$の積分が整関数となること。

### 閉半平面$\\operatorname{Re}(s) \\ge 1$におけるディリクレ$L$関数の無零点性 | <!--ref:dirichlet-grh#prop-50-1|第{n}章 §{n}.1 命題 {n}.1-->[第50章 §50.1 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->
任意の法$q_0$のディリクレ指標$\\psi \\bmod q_0$に対し、閉半平面$\\operatorname{Re}(s) \\ge 1$（主指標では$s \\ne 1$）に$L(s, \\psi)$の零点が存在しないこと。

### 二次ひねりの非主指標性と$R_q(x)$のメリン表示・留数 | <!--ref:quadratic-twist-reduction#lem-51-1|§{n}.1 補題 {n}.1-->[§51.1 補題 51.1](#lem-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#prop-51-1|§{n}.2 命題 {n}.1-->[§51.2 命題 51.1](#prop-51-1)<!--/ref-->
$\\psi\\chi_{-d}$の非主指標性、$I_q(s)$のメリン表示、$s = 1$の除去可能性、および$s_0 \\notin \\{0, 1\\}$での留数公式。
:::

実軸上の零点の有無を仮定せずに実極を排除できる仕組みを、$d \\equiv 7 \\pmod 8$なる素数$d$、$\\beta = \\frac{3}{5}$、$q = 8$（$\\varphi(8) = 4,\\ \\gcd(8, d) = 1$）とし、収束軸が仮に$\\sigma_c = \\frac{3}{4}$である場合に限った具体例で確かめておこう。ある閾値$X_d \\ge 1$以降の$x \\ge X_d$で$R_8(x) \\le x^{\\beta - 1}$とすれば、$A(x) := x\\bigl(x^{\\beta - 1} - R_8(x)\\bigr)$は$x \\ge X_d$で非負である。そのメリン変換を$M_A(s) := \\int_1^\\infty A(x)x^{-s - 1}\\,dx$とおく。

いま$M_A(s)$の収束軸が仮に$\\sigma_c = \\frac{3}{4}$であり、実数$\\sigma > \\frac{3}{4}$で収束積分$M_A(\\sigma)$が$\\frac{1}{\\sigma - 3/5} - I_8(\\sigma)$に一致するとしよう。ここで$s = \\frac{3}{4}$において$N_{\\mathrm{tw}}(\\frac{3}{4}) = 0$かつ$N_{\\mathrm{un}}(\\frac{3}{4}) \\ge 1$を仮定すると、$\\frac{3}{4}\\bigl(1 - \\frac{3}{4}\\bigr) = \\frac{3}{16} > 0$と<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](#prop-51-1)<!--/ref--> (3)より

$$
\\operatorname{Res}_{s = 3/4} I_8(s) = \\frac{N_{\\mathrm{un}}(3/4) - 0}{4 \\cdot (3/16)} \\ge \\frac{4}{3} > 0
$$

となる。

このとき$\\frac{1}{s - 3/5}$は$s = \\frac{3}{4}$で正則ゆえ、差$\\frac{1}{s - 3/5} - I_8(s)$は$s = \\frac{3}{4}$に**負の留数**をもち、右からの極限$\\sigma \\to \\frac{3}{4}+$で$M_A(\\sigma) \\to -\\infty$へ発散する<!--mn:mn-51-3-->。他方、$\\sigma > \\frac{3}{4}$の積分を区間$[1, X_d]$と$[X_d, \\infty)$に分ければ、$\\sigma \\to \\frac{3}{4}+$で有限区間からの積分は有限値に収束し、尾部は$A(x) \\ge 0$より非負である。これは$M_A(\\sigma) \\to -\\infty$と矛盾するため、この仮定の場合は排除される（逆符号の模型との比較は<!--ex:quadratic-twist-reduction#exr-51-3|問題 {n}.3-->[問題 51.3](../exercises/ex51.md#exr-51-3)<!--/ex-->で扱う）。

::: margin mn-51-3 | 負の留数が引き起こす矛盾 | 右からの極限
非負の尾部をもつ広義積分は、収束軸へ右から近づくとき$+\\infty$へ発散することはあっても、有限区間の有限な寄与を合わせた値が$-\\infty$へ発散することは起こり得ません。この発散方向の非対称性が実極を退ける決め手になります。
:::

では、選んだ素数$d \\equiv a \\pmod N$のもとで同時非消滅$N_{\\mathrm{tw}}(s) = 0$が成り立つことは、どのような解析的根拠から保証されるのだろうか。<!--ref:primes-in-progressions#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref--> (3)が与える既約剰余類内の素数逆数和の発散は、「良い素数」の供給源を測る比較の土台にはなるが、**逆数和の発散だけから同時非消滅は従わない**。$\\operatorname{Re}(s) \\ge \\beta$かつ$\\lvert\\operatorname{Im}(s)\\rvert \\le H_0$（実軸上の高さ$0$を含む）に零点をもつ「悪い素数$d$」がごく少数に抑えられることを示すには、二次ひねり族に対する現代の零点密度評価が別に必要となる（概略は<!--ref:quadratic-twist-reduction#col-51-01|章末余白コラム-->[章末余白コラム](#col-51-01)<!--/ref-->を参照）。また、この過程で引用する同時非消滅定理（次の<!--ref:quadratic-twist-reduction#thm-51-1|定理 {n}.1-->[定理 51.1](#thm-51-1)<!--/ref-->）が主張するのは「各高さ上限$H_0 \\ge 0$に対して$\\lvert\\operatorname{Im}(s)\\rvert \\le H_0$で同時非消滅となる素数$d$が存在する」という形であり、そこから全高さに共通の$d$を保証することはできず、各候補点$\\rho$の非消滅を示すうえでその必要もないため、先に$\\beta > \\frac{1}{2}$と候補高さ$H_0 \\ge 0$を固定してから素数$d$を選ぶ順序をとる。本書ではこの同時非消滅定理の証明を内部では行わず、外部文献の仮定として正確な形を述べる。

<a id="thm-51-1"></a>
> **定理 51.1（二次ひねり族の同時非消滅）**
> 正整数$N \\in \\mathbb{N}$と、$\\gcd(a, N) = 1$を満たす剰余類の代表元$a \\in \\mathbb{Z}$であって「$d \\equiv a \\pmod N$を満たすすべての素数$d \\in \\mathcal{P}$が$d \\equiv 7 \\pmod 8$かつ$\\gcd(N, d) = 1$を満たす」ものをとる。さらに実数$\\beta > \\frac{1}{2}$および$H_0 \\ge 0$を任意に与える。
>
> このとき、$d \\equiv a \\pmod N$を満たす素数$d \\in \\mathcal{P}$が存在して、法$N$のすべてのディリクレ指標$\\psi \\bmod N$と、$\\operatorname{Re}(s) \\ge \\beta$かつ$\\lvert\\operatorname{Im}(s)\\rvert \\le H_0$を満たすすべての複素数$s \\in \\mathbb{C}$に対して
>
> $$
> L^*(s, \\psi\\chi_{-d}) \\ne 0
> $$
>
> が成り立つ（<!--ref:quadratic-twist-reduction#lem-51-1|補題 {n}.1-->[補題 51.1](#lem-51-1)<!--/ref-->より各$\\psi\\chi_{-d}$は法$Nd$の非主指標なので、これは$L(s, \\psi\\chi_{-d}) \\ne 0$と同値である）。

本書ではサーナウ[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（\`Lib/Analytic/QuadraticTwist.lean\`）の外部定理\`exists_entireL_quadTwist_ne_zero\`を出典とし、上の$H_0 \\ge 0$の形に限って用いる（ルビンスタイン[\`[Rub26]\`](../references/bibliography.md#bib-rub26)の短縮版解説v1.5.15も参照）。なお本書で実際に証明するのは、この外部定理を仮定したうえで従う次の<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](#thm-51-2)<!--/ref-->の帰着（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の宣言\`New.LFunction_ne_zero_of_primeRemainder_le\`の内容）である。適用条件の順序、とくに固定した$(q_0, d_0, \\beta)$のもとで**素数$d$ごとに閾値$X_d$が定まる**点に注意したい。

<a id="thm-51-2"></a>
> **定理 51.2（二次ひねり残差$R_{q_0}(x)$の片側上界による無零点帰着）**
> 補助法$q_0 \\in \\mathbb{N}$は$8 \\mid q_0$を満たすとし、整数$d_0 \\in \\mathbb{Z}$は$d_0 \\equiv 7 \\pmod 8$かつ$\\gcd(d_0, q_0) = 1$を満たすとする。さらに実数$\\beta > \\frac{1}{2}$を固定する。
>
> この固定した$(q_0, d_0, \\beta)$のもとで、$d \\equiv d_0 \\pmod{q_0}$を満たす各素数$d \\in \\mathcal{P}$ごとに、ある実数閾値$X_d \\ge 1$が存在して、
>
> $$
> \\forall x \\ge X_d, \\qquad R_{q_0}(x) \\le x^{\\beta - 1}
> $$
>
> が成り立つと仮定する（$R_{q_0}(x)$と$X_d$はともに素数$d$に依存する）。このとき<!--ref:quadratic-twist-reduction#thm-51-1|定理 {n}.1-->[定理 51.1](#thm-51-1)<!--/ref-->を用いると、法$q_0$のすべてのディリクレ指標$\\psi \\bmod q_0$と、$\\operatorname{Re}(\\rho) > \\beta$かつ$\\rho \\ne 1$を満たすすべての複素数$\\rho \\in \\mathbb{C}$に対して
>
> $$
> L(\\rho, \\psi) \\ne 0
> $$
>
> が成り立つ。

**証明.**

$\\operatorname{Re}(\\rho) > \\beta$かつ$\\rho \\ne 1$を満たす複素数$\\rho \\in \\mathbb{C}$を$1$つ固定する。もし$\\operatorname{Re}(\\rho) \\ge 1$ならば、<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (2)によりすべての$\\psi \\bmod q_0$で$L(\\rho, \\psi) \\ne 0$がすでに成り立つ（$\\beta \\ge 1$の場合も含まれる）。以下では$\\frac{1}{2} < \\beta < \\operatorname{Re}(\\rho) < 1$（よって$\\rho \\notin \\{0, 1\\}$）の場合を扱う。

**ステップ1（良い素数$d$の選択）**

$8 \\mid q_0$ゆえ、$d \\equiv d_0 \\pmod{q_0}$を満たす任意の素数$d$は$d \\equiv d_0 \\equiv 7 \\pmod 8$かつ$\\gcd(q_0, d) = \\gcd(q_0, d_0) = 1$を満たす。そこで$N := q_0,\\ a := d_0,\\ \\beta > \\frac{1}{2},\\ H_0 := \\lvert\\operatorname{Im}(\\rho)\\rvert \\ge 0$に対して<!--ref:quadratic-twist-reduction#thm-51-1|定理 {n}.1-->[定理 51.1](#thm-51-1)<!--/ref-->を適用する。すると$d \\equiv d_0 \\pmod{q_0}$なる素数$d \\in \\mathcal{P}$が存在して、$\\operatorname{Re}(s) \\ge \\beta$かつ$\\lvert\\operatorname{Im}(s)\\rvert \\le H_0$を満たすすべての$s \\in \\mathbb{C}$および全$\\psi \\bmod q_0$に対し$L(s, \\psi\\chi_{-d}) \\ne 0$、すなわち

$$
N_{\\mathrm{tw}}(s) = \\sum_{\\psi \\bmod q_0} \\operatorname{ord}_s\\bigl(L(\\cdot, \\psi\\chi_{-d})\\bigr) = 0
$$

が成り立つ。以下、この素数$d$を固定する。

**ステップ2（非負尾部関数$A(x)$のメリン変換）**

この素数$d$に対する仮定の閾値$X_d \\ge 1$をとり、すべての実数$x \\ge 1$に対し

$$
A(x) := x\\bigl(x^{\\beta - 1} - R_{q_0}(x)\\bigr) = x^\\beta - x R_{q_0}(x)
$$

とおく。<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](#prop-51-1)<!--/ref--> (1)より$A$は$[1, \\infty)$上の実数値連続関数であり、仮定からすべての$x \\ge X_d$で$A(x) \\ge 0$である。また$\\operatorname{Re}(s) > 1$（$> \\beta$）においては<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](#prop-51-1)<!--/ref--> (2)より

$$
\\begin{aligned}
M_A(s)
&:= \\int_1^\\infty A(x)\\,x^{-s - 1}\\,dx \\\\
&= \\int_1^\\infty x^{\\beta - s - 1}\\,dx - \\int_1^\\infty R_{q_0}(x)\\,x^{-s}\\,dx \\\\
&= \\frac{1}{s - \\beta} - I_{q_0}(s)
\\end{aligned}
$$

が絶対収束積分として成り立つ。

**ステップ3（ランダウの定理と実極の留数符号による$\\sigma_c \\le \\beta$の証明）**

積分を$J_0(s) := \\int_1^{X_d} A(x)x^{-s - 1}\\,dx$と非負尾部積分$J_\\infty(s) := \\int_{X_d}^\\infty A(x)x^{-s - 1}\\,dx$に分ける。<!--ref:landau-positivity#cor-42-1|第{n}章 系 {n}.1-->[第42章 系 42.1](./ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref--> (1)より$J_0(s)$は整関数であり、$J_\\infty(s)$の収束軸$\\sigma_c \\in [-\\infty, +\\infty]$（<!--ref:landau-positivity#def-42-1|第{n}章 定義 {n}.1-->[第42章 定義 42.1](./ch42-landau-positivity-and-oscillation.md#def-42-1)<!--/ref--> (2)）は$\\operatorname{Re}(s) > 1$での絶対収束から$\\sigma_c \\le 1$（$\\sigma_c = -\\infty$の場合も含む）を満たす。

さらに<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (2)により$J_\\infty(s)$、したがって$M_A(s) = J_0(s) + J_\\infty(s)$は$\\{\\operatorname{Re}(s) > \\sigma_c\\}$（$\\sigma_c = -\\infty$なら$\\mathbb{C}$全体）上で正則かつ実際の収束積分に一致する。有理型一致の定理（<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->）から、$\\{\\operatorname{Re}(s) > \\max(\\beta, \\sigma_c)\\}$全域で$M_A(s) = \\frac{1}{s - \\beta} - I_{q_0}(s)$が成り立つ。

ここで$\\sigma_c \\le \\beta$を示す（$\\sigma_c = -\\infty$なら直ちに成り立つ）。背理法により$\\sigma_c > \\beta$と仮定すると、$\\beta < \\sigma_c \\le 1$ゆえ$\\sigma_c \\in \\mathbb{R}$は有限である。もし$\\frac{1}{s - \\beta} - I_{q_0}(s)$が実点$s = \\sigma_c$で正則であれば、ある小円板$D(\\sigma_c, r) \\subset \\{\\operatorname{Re}(s) > \\beta\\}$上でも正則となり、$J_\\infty(s) = \\frac{1}{s - \\beta} - I_{q_0}(s) - J_0(s)$が$s = \\sigma_c$の開近傍へ正則延長されて<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (2)（および<!--ref:landau-positivity#cor-42-1|系 {n}.1-->[系 42.1](./ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref--> (1)）に矛盾する。

$\\frac{1}{s - \\beta}$は$s = \\sigma_c > \\beta$で正則ゆえ、$I_{q_0}(s)$が$s = \\sigma_c$に極をもたなければならない。ところが<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](#prop-51-1)<!--/ref--> (3)により$s = 1$は$I_{q_0}(s)$の正則点（除去可能特異点）であるから$\\sigma_c \\ne 1$、すなわち

$$
\\frac{1}{2} < \\beta < \\sigma_c < 1
$$

となる。実点$\\sigma_c$は$\\operatorname{Re}(\\sigma_c) > \\beta$かつ$\\lvert\\operatorname{Im}(\\sigma_c)\\rvert = 0 \\le H_0$を満たすからステップ1より$N_{\\mathrm{tw}}(\\sigma_c) = 0$であり、さらに$s = \\sigma_c$が$I_{q_0}(s)$の極であることから$N_{\\mathrm{un}}(\\sigma_c) \\ge 1$、よって<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](#prop-51-1)<!--/ref--> (3)より

$$
\\kappa := \\operatorname{Res}_{s = \\sigma_c} I_{q_0}(s) = \\frac{N_{\\mathrm{un}}(\\sigma_c)}{\\varphi(q_0)\\,\\sigma_c(1 - \\sigma_c)} > 0
$$

を得る。$I_{q_0}(s)$は$s = \\sigma_c$に単純極をもち$\\frac{1}{s - \\beta}$は$s = \\sigma_c$で正則であるから、$M_A(s) = \\frac{1}{s - \\beta} - I_{q_0}(s)$から単純極の主要部$-\\frac{\\kappa}{s - \\sigma_c}$を引いた差$M_A(s) + \\frac{\\kappa}{s - \\sigma_c}$は$s = \\sigma_c$で除去可能特異点をもつ（<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->）。これを$s = \\sigma_c$で正則に補完し、中心$\\sigma_c$を含む十分小さい開円板$D(\\sigma_c, r)$上で正則な関数$h(s)$を用いて表せば、穿孔円板$D^*(\\sigma_c, r)$上で

$$
M_A(s) = -\\frac{\\kappa}{s - \\sigma_c} + h(s)
$$

と書ける。$h(s)$は中心$\\sigma_c$で連続ゆえ$\\lim_{\\sigma \\to \\sigma_c+} h(\\sigma) = h(\\sigma_c) \\in \\mathbb{C}$（実際は実数値）であり、$\\kappa > 0$と合わせて$\\lim_{\\sigma \\to \\sigma_c+} M_A(\\sigma) = -\\infty$となる。

他方、任意の実数$\\sigma > \\sigma_c$では$x \\ge X_d$で$A(x) \\ge 0$ゆえ$J_\\infty(\\sigma) = \\int_{X_d}^\\infty A(x)x^{-\\sigma - 1}\\,dx \\ge 0$であり、

$$
M_A(\\sigma) = J_0(\\sigma) + J_\\infty(\\sigma) \\ge J_0(\\sigma)
$$

が成り立つ。$J_0$は整関数（$\\sigma_c$で連続）ゆえ$\\lim_{\\sigma \\to \\sigma_c+} J_0(\\sigma) = J_0(\\sigma_c) \\in \\mathbb{R}$であり、$\\lim_{\\sigma \\to \\sigma_c+} M_A(\\sigma) = -\\infty$と矛盾する。したがって$\\sigma_c \\le \\beta$である。

**ステップ4（$\\{\\operatorname{Re}(s) > \\beta\\}$での正則性と$L(\\rho, \\psi) \\ne 0$の結論）**

$\\sigma_c \\le \\beta$より$M_A(s)$と$I_{q_0}(s) = \\frac{1}{s - \\beta} - M_A(s)$は開半平面$\\{\\operatorname{Re}(s) > \\beta\\}$全体で正則になる。固定した点$\\rho$は$\\operatorname{Re}(\\rho) > \\beta$かつ$\\rho \\notin \\{0, 1\\}$を満たすため$\\operatorname{Res}_{s = \\rho} I_{q_0}(s) = 0$であり、ステップ1より$N_{\\mathrm{tw}}(\\rho) = 0$が成り立つ。よって<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](#prop-51-1)<!--/ref--> (3)から

$$
0 = N_{\\mathrm{un}}(\\rho) - N_{\\mathrm{tw}}(\\rho) = \\sum_{\\psi \\bmod q_0} \\operatorname{ord}_\\rho\\bigl(L(\\cdot, \\psi)\\bigr)
$$

を得る。各項は正則点$\\rho \\ne 1$における零点の位数（非負整数）ゆえ、すべての$\\psi \\bmod q_0$で$\\operatorname{ord}_\\rho(L(\\cdot, \\psi)) = 0$、すなわち$L(\\rho, \\psi) \\ne 0$となる。$\\blacksquare$

---

<a id="sec-51-4"></a>
## §51.4 補助法$q_0 = 18480 q'$の選択と後続章が供給する片側上界

::: prereq
### 長い窓区間の片側上界による$\\zeta(s)$の無零点帰着 | <!--ref:smoothed-reduction#thm-43-1|第{n}章 §{n}.3 定理 {n}.1-->[第43章 §43.3 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->
$\\zeta(s)$単独の平滑化残差$G(x)$に対し、任意に大きい$Y$の長い窓区間$[Y, Y^{3/2}]$内での片側上界から無零点半平面を導く帰着。

### 誘導指標・算術級数定理と実奇指標$\\chi_{-d}$ | <!--ref:dirichlet-characters#thm-44-2|第{n}章 §{n}.3 定理 {n}.2-->[第44章 §44.3 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->・<!--ref:primes-in-progressions#thm-47-1|第{n}章 §{n}.1 定理 {n}.1-->[第47章 §47.1 定理 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref-->・<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 §{n}.3 系 {n}.1-->[第48章 §48.3 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->
誘導指標と導手の一意性、既約剰余類内の素数の無限性、および素数$d \\equiv 7 \\pmod 8$に対する$\\chi_{-d}(2) = 1$と奇素数$p$での$\\chi_{-d}(p) = \\left(\\frac{-d}{p}\\right)$。

### ディリクレ$L$関数の零点一致とGRHの右半平面帰着 | <!--ref:dirichlet-grh#prop-50-1|第{n}章 §{n}.1 命題 {n}.1-->[第50章 §50.1 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->・<!--ref:dirichlet-grh#def-50-1|§{n}.2 定義 {n}.1-->[§50.2 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->・<!--ref:dirichlet-grh#thm-50-1|定理 {n}.1-->[定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->
誘導指標と原始指標の$\\operatorname{Re}(s) > 0\\ (s \\ne 1)$における零点一致、ディリクレGRH（$q' = 1$でRHを含む）の定義、および$\\beta \\in (\\frac{1}{2}, 1)$ごとの右半平面無零点条件との同値性。

### 二次ひねり残差$R_q(x)$と一般の補助法$q_0$での片側帰着 | <!--ref:quadratic-twist-reduction#def-51-1|§{n}.1 定義 {n}.1-->[§51.1 定義 51.1](#def-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#prop-51-1|§{n}.2 命題 {n}.1-->[§51.2 命題 51.1](#prop-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#thm-51-1|§{n}.3 定理 {n}.1-->[§51.3 定理 51.1](#thm-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](#thm-51-2)<!--/ref-->
重み$\\lambda_q(n)$と残差$R_q(x)$、メリン変換$I_q(s)$と留数公式、二次ひねり族の同時非消滅、および$8 \\mid q_0$なる補助法$q_0$での片側上界による無零点帰着。
:::

前節の<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](#thm-51-2)<!--/ref-->によって、たとえば$q_0 = 8,\\ d_0 = 7$のように$8 \\mid q_0$かつ$d_0 \\equiv 7 \\pmod 8,\\ \\gcd(d_0, q_0) = 1$を満たす補助法$q_0$であれば、各素数$d \\equiv d_0 \\pmod{q_0}$ごとの片側上界$R_{q_0}(x) \\le x^{\\beta - 1}$（$x \\ge X_d$）から、法$q_0$の全指標$\\psi \\bmod q_0$について$\\operatorname{Re}(s) > \\beta$（$s \\ne 1$）での無零点性が導かれることが分かった。しかし、<!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->で定めたディリクレGRHの対象法$q' \\in \\mathbb{N}$は、$\\zeta(s)$に対応する$q' = 1$や奇素数法$q' = 3, 5$のように$8$の倍数とは限らない。さらに後の第X部〜第XV部の構成では、単に$8 \\mid q_0$であるだけでなく、$16 = 2^4$および小素数$3, 5, 7, 11$をすべて含み（すなわち$18480 = 2^4 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11$で割り切れ）、かつ$d \\equiv d_0 \\pmod{q_0}$なる素数$d$に対して$q_0$の全素因数$p$が$\\chi_{-d}(p) = +1$を満たすような$q'$の倍数$q_0$と基準類$d_0$を一律に選んでおく必要がある。また、これ以降$30$章にわたる構成の途中で目標を見失わないよう、「何を先に固定し、どの素数$d$ごとにどの連続変数$u$の範囲で何を示せば帰着が完結するのか」という設計図をここで確定しておきたい。

そこで補助法$q_0 = 18480 q'$と基準類$d_0 = q_0/2 - 1$に対して片側上界$R_{q_0}(x) \\le x^{\\beta - 1}$（$x \\ge X_d$）を仮定したうえで<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](#thm-51-2)<!--/ref-->を適用し、誘導指標の零点一致で元の法$q'$へ引き戻せば、その仮定のもとで任意の対象法$q'$の指標に対する無零点性が従い、ディリクレGRHとリーマン予想がこの片側上界の証明へと帰着される。

<a id="cor-51-1"></a>
> **系 51.1（補助法$q_0 = 18480 q'$への適用とディリクレGRH・リーマン予想の帰着）**
> 任意の対象法$q' \\in \\mathbb{N}$（$q' = 1$も含む）に対し、
>
> $$
> q_0 := 18480 q', \\qquad d_0 := \\frac{q_0}{2} - 1 = 9240 q' - 1
> $$
>
> とおくと、$8 \\mid q_0$、$d_0 \\equiv 7 \\pmod 8$、$\\gcd(d_0, q_0) = 1$、および$q' \\mid q_0$が成り立つ。
>
> すべての対象法$q' \\in \\mathbb{N}$とすべての$\\beta \\in (\\frac{1}{2}, 1)$に対し、上記$(q_0, d_0)$の下で$d \\equiv d_0 \\pmod{q_0}$を満たす各素数$d \\in \\mathcal{P}$ごとに、ある閾値$X_d \\ge 1$（$q', \\beta, d$に依存してよい）が存在して、すべての$x \\ge X_d$で片側上界$R_{q_0}(x) \\le x^{\\beta - 1}$が成り立つと仮定する。そのとき<!--ref:quadratic-twist-reduction#thm-51-1|定理 {n}.1-->[定理 51.1](#thm-51-1)<!--/ref-->を用いると、ディリクレ$L$関数の一般化リーマン予想（<!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->、とくに$q' = 1,\\ q_0 = 18480,\\ d_0 = 9239$としてリーマンゼータ関数$\\zeta(s)$のリーマン予想）が従う。

**証明.**

$18480 = 16 \\times 1155 = 2^4 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11$ゆえ$8 \\mid q_0$であり、$d_0 = 8(1155 q') - 1 \\equiv 7 \\pmod 8$となる。さらに$q_0 - 2d_0 = 2$かつ$d_0$は奇数ゆえ$\\gcd(d_0, q_0) = 1$であり、明らかに$q' \\mid q_0$が成り立つ。

各$q' \\in \\mathbb{N}$と$\\beta \\in (\\frac{1}{2}, 1)$に対し$(q_0, d_0, \\beta)$は<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](#thm-51-2)<!--/ref-->の仮定を満たすから、すべての$\\psi \\bmod q_0$と$\\operatorname{Re}(s) > \\beta\\ (s \\ne 1)$に対して$L(s, \\psi) \\ne 0$を得る。法$q'$の任意の指標$\\chi \\bmod q'$に対し、$\\psi(n) := \\chi_{0, q_0}(n)\\chi(n)$は$q' \\mid q_0$より$\\chi$から誘導された法$q_0$の指標であり（<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->）、同じ導手$f$と原始指標$\\chi^*$を共有する。したがって<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (3)から$\\operatorname{Re}(s) > \\beta\\ (s \\ne 1)$上で$L(s, \\chi) \\ne 0$が従い、<!--ref:dirichlet-grh#thm-50-1|第{n}章 定理 {n}.1-->[第50章 定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->の(4) $\\implies$ (1)によりディリクレGRH（$q' = 1$としてリーマン予想）が導かれる。$\\blacksquare$

ここで<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の帰着との構造差を対比しておこう。<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->は$\\zeta(s)$単体の残差$G(x)$に対し、長い窓区間$[Y, Y^{3/2}]$の内部だけで片側上界を得る[\`[Rub26]\`](../references/bibliography.md#bib-rub26)ゼータ版（v2）の枠組みに対応する。これに対し本章の<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](#thm-51-2)<!--/ref-->と<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](#cor-51-1)<!--/ref-->が扱うのは、各素数$d \\equiv d_0 \\pmod{q_0}$ごとに十分大きなすべての実数$x \\ge X_d$で評価する[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の枠組みであり、両経路の正確な比較は<!--ch:long-window-comparison-->[第83章](./ch83-long-window-comparison.md)<!--/ch-->で行う。

### 後続章が供給すべき片側不等式

<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](#cor-51-1)<!--/ref-->が要求する設定を小さな法で確認しよう。$q' = 1$（リーマンゼータ関数$\\zeta(s)$）なら$q_0 = 18480$、$d_0 = 9239$（最小の素数例そのもの）である。$q' = 2$では$q_0 = 36960$、$d_0 = 18479 = 17 \\times 1087$と$d_0$自身は合成数になるが、$\\gcd(d_0, q_0) = 1$と算術級数定理（<!--ref:primes-in-progressions#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref-->）により剰余類$d \\equiv d_0 \\pmod{q_0}$には無数の素数（たとえば$18479 + 36960 = 55439$）が含まれる。

<!--ch:number-fields..grh-rh-completion-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->が最終的に供給すべきただ$1$つの目標を、<!--ref:grh-rh-completion#thm-81-1|第{n}章 §{n}.1 定理 {n}.1-->[第81章 §81.1 定理 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-1)<!--/ref-->と同じ記号（後の離散尺度$x \\in \\mathbb{N}$と区別するため連続実変数を$u \\in \\mathbb{R}$と記す）で書き留めておく。目標の法$q' \\in \\mathbb{N}$ごとに$q_0 := 18480 q'$、$d_0 := q_0/2 - 1$と定め、任意に$\\beta \\in (\\frac{1}{2}, 1)$を固定する。$q$と素数$d \\equiv 7 \\pmod 8$（$\\gcd(q, d) = 1$）の双方に依存する重み$\\lambda_q(n) = \\Lambda(n)\\bigl(1 - \\chi_{-d}(n)\\bigr)\\mathbf{1}_{n \\equiv 1 \\pmod q}$（<!--ref:quadratic-twist-reduction#def-51-1|定義 {n}.1-->[定義 51.1](#def-51-1)<!--/ref-->で法$q$を明示した記法）と定数$c_q = H(1)$、および残差

$$
R_q(u) = \\sum_{1 \\le n \\le u} \\Lambda(n)\\bigl(1 - \\chi_{-d}(n)\\bigr)\\mathbf{1}_{n \\equiv 1 \\pmod q}\\left(\\frac{1}{n} - \\frac{1}{u}\\right) - \\frac{\\log u}{\\varphi(q)} - c_q
$$

に対して、後続章が証明すべき不等式は次の全称・存在の順序からなる：

$$
\\text{各素数 } d \\equiv d_0 \\pmod{q_0}\\ \\text{について}\\quad
\\exists X_d \\ge 1\\quad \\forall u \\in \\mathbb{R},\\ u \\ge X_d \\implies R_{q_0}(u) \\le u^{\\beta - 1}.
$$

この不等式$1$本だけで足りる理由と、そこから元の素数の問いへ戻る道順は、立場を分けると見通しやすい。

1. **各素数$d$ごとの上界を証明する側（<!--ch:number-fields..grh-rh-completion-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）**
   固定した$(q_0, \\beta)$と各素数$d \\equiv d_0 \\pmod{q_0}$ごとに、零点の高さ$H_0$を含まない閾値$X_d = X_d(q_0, \\beta, d) \\ge 1$を定め、すべての実数$u \\ge X_d$で$R_{q_0}(u) \\le u^{\\beta - 1}$を示す（<!--ref:grh-rh-completion#thm-81-1|第{n}章 §{n}.1 定理 {n}.1-->[第81章 §81.1 定理 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-1)<!--/ref-->；$X_d$を$d$に関して一様にする必要はない）。
2. **候補零点$\\rho$から$\\beta$と高さを決めて$d$を$1$つ選ぶ側（本章の帰着を使う側）**
   法$q'$の非自明零点の候補$\\rho$（$\\frac{1}{2} < \\operatorname{Re}(\\rho) < 1$）を退けるには、先に$\\beta \\in (\\frac{1}{2}, \\operatorname{Re}(\\rho))$と高さ$H_0 = \\lvert\\operatorname{Im}(\\rho)\\rvert \\ge 0$を定め、外部定理（<!--ref:quadratic-twist-reduction#thm-51-1|定理 {n}.1-->[定理 51.1](#thm-51-1)<!--/ref-->）で実軸（高さ$0$）を含む箱領域$\\{\\operatorname{Re}(s) \\ge \\beta,\\ \\lvert\\operatorname{Im}(s)\\rvert \\le H_0\\}$においてひねり側が同時に消えない素数$d \\equiv d_0 \\pmod{q_0}$を$1$つ選ぶ。<!--ref:quadratic-twist-reduction#thm-51-2|§{n}.3 定理 {n}.2-->[§51.3 定理 51.2](#thm-51-2)<!--/ref-->の仮定自体はどの高さ$H_0$にも対応できるよう全素数$d \\equiv d_0 \\pmod{q_0}$について置かれているが、<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](#thm-51-2)<!--/ref-->の証明の中で候補$\\rho$を$1$つ退けるのに実際に使うのは、このように選んだ$d$での$u \\ge X_d$における評価（$A(u) = u^\\beta - u R_{q_0}(u)$の尾部非負性と$(\\beta, 1)$上の実極排除）であり、そこからこの$d$に対する$I_{q_0}(s)$が$\\operatorname{Re}(s) > \\beta$で正則になって全$\\psi \\bmod q_0$で$L(\\rho, \\psi) \\ne 0$を得る。
3. **元の法$q'$と$q' = 1$（リーマン予想）の回収**
   <!--ref:grh-rh-completion#sec-81-2|第{n}章 §{n}.2-->[第81章 §81.2](./ch81-two-scale-interpolation-and-grh-completion.md#sec-81-2)<!--/ref-->の確認を経て<!--ref:grh-rh-completion#sec-81-3|§{n}.3-->[§81.3](./ch81-two-scale-interpolation-and-grh-completion.md#sec-81-3)<!--/ref-->（<!--ref:grh-rh-completion#thm-81-2|定理 {n}.2-->[定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->）で本節の<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](#cor-51-1)<!--/ref-->を適用すると、誘導元の指標との零点一致と鏡像対称性（<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->・<!--ref:dirichlet-grh#thm-50-1|定理 {n}.1-->[定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->）から法$q'$のディリクレGRHが従う。とくに$q' = 1$（$q_0 = 18480$）では$L(s, \\chi_{0, 18480}) = \\zeta(s)\\prod_{p \\in \\{2, 3, 5, 7, 11\\}}(1 - p^{-s})$の各因子$1 - p^{-s}$が$\\operatorname{Re}(s) > 0$で消えない（$\\lvert p^{-s}\\rvert = p^{-\\operatorname{Re}(s)} < 1$）ため、$\\operatorname{Re}(s) > 0\\ (s \\ne 1)$における零点が$\\zeta(s)$と一致してリーマン予想が回収され、<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->および第XVII部（<!--ch:unconditional-consequences-->[第87章](./ch87-consequences-for-primes.md)<!--/ch-->以降）を通じて<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->・<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->の素数の誤差へ帰る。

### この重みが選ぶ素数はどれか

では、その片側上界$R_{q_0}(u) \\le u^{\\beta - 1}$をどうやって作るのか。<!--ref:stepanov#sec-41-4|第{n}章 §{n}.4-->[第41章 §41.4](./ch41-stepanov-method-proof.md#sec-41-4)<!--/ref-->で見た通り有理整数$\\mathbb{Z}$のままでは有限体のフロベニウス法を移せないため、本番の補助法$q_0 = 18480 q'$における重み$\\lambda_{q_0}(n) = \\Lambda(n)\\bigl(1 - \\chi_{-d}(n)\\bigr)\\mathbf{1}_{n \\equiv 1 \\pmod{q_0}}$が素数冪$n = p^k$（$p \\in \\mathcal{P},\\ k \\in \\mathbb{N}$）をどう選別するかを$3$通りに分類しよう。

1. **$\\chi_{-d}(p) = -1$の奇素数$p$**
   $2 \\mid q_0$（かつ$\\chi_{-d}(2) = +1$）ゆえ偶素数$p = 2$は現れない。<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->より$\\chi_{-d}(p) = \\left(\\frac{-d}{p}\\right) = -1$を満たす奇素数$p$のうち、指数$k$が奇数かつ$p^k \\equiv 1 \\pmod{q_0}$を満たす奇素数冪$p^k$だけが重み$2\\log p$を担う（$k$が偶数なら$\\chi_{-d}(p^k) = +1$となって重みは$0$になる）。
2. **$\\chi_{-d}(p) = +1$の素数$p$**
   すべての冪で重みが$0$になる。<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->で確かめる通り$q_0$の素因数はすべてここに入り、$p \\mid q_0$ゆえ合同条件からも除外される。
3. **例外素数$p = d$（$\\chi_{-d}(d^k) = 0$）**
   $q_0 > 4$かつ$4 \\mid q_0$より$d \\equiv \\frac{q_0}{2} - 1 \\not\\equiv 1 \\pmod{q_0}$および$d^2 \\equiv \\bigl(\\frac{q_0}{2} - 1\\bigr)^2 = q_0\\bigl(\\frac{q_0}{4} - 1\\bigr) + 1 \\equiv 1 \\pmod{q_0}$が成り立つ。ゆえに$1$乗を含む奇数冪$d^{2m + 1} \\equiv d \\not\\equiv 1 \\pmod{q_0}$はすべて合同条件から除外されて$\\lambda_{q_0}(d^{2m + 1}) = 0$（とくに$\\lambda_{q_0}(d) = 0$）となり、偶数冪$d^{2m}$のみが$\\lambda_{q_0}(d^{2m}) = \\log d$（とくに$\\lambda_{q_0}(d^2) = \\log d$）として残る。

$q' = 1,\\ q_0 = 18480,\\ d = 9239$で検算しておこう。$q_0$を割る素数$p \\in \\{2, 3, 5, 7, 11\\}$では、$9239 \\equiv 7 \\pmod 8$より$\\chi_{-9239}(2) = +1$、奇素数$p \\in \\{3, 5, 7, 11\\}$でも$-9239 = 1 - 9240 \\equiv 1 \\pmod p$より$\\chi_{-9239}(p) = \\left(\\frac{1}{p}\\right) = +1$となって確かに消える。また例外素数$p = d = 9239$では$9239^2 = (9240 - 1)^2 = 18480 \\times 4619 + 1 \\equiv 1 \\pmod{18480}$から、$\\lambda_{18480}(9239) = 0$、$\\lambda_{18480}(9239^2) = \\log 9239$となる。

さらに<!--ref:quadratic-twist-reduction#sec-51-1|§{n}.1-->[§51.1](#sec-51-1)<!--/ref-->で試した小さな素数$d = 7$に戻ろう。$7 \\mid 18480$のため$\\gcd(q_0, 7) \\ne 1$となり、$d = 7$を本番の補助法$q_0 = 18480 q'$に使うことはできないが、符号$\\chi_{-7}(p) = +1, 0, -1$の違いを手計算で見る練習例になる。有理数$\\mathbb{Q}$に$\\sqrt{-7}$を付け加えた数の世界を覗くと、$\\chi_{-7}(2) = +1$であった素数$2$は方程式$X^2 - X + 2 = 0$の根$\\omega := \\frac{1 + \\sqrt{-7}}{2}$とその共役$\\overline{\\omega} = \\frac{1 - \\sqrt{-7}}{2}$によって$2 = \\frac{1 + \\sqrt{-7}}{2}\\cdot\\frac{1 - \\sqrt{-7}}{2}$と$2$つの因子に分解し、$\\chi_{-7}(7) = 0$の素数$7$は$7 = -(\\sqrt{-7})^2$と単元$-1$倍を除き平方の形になる。

これに対して$\\chi_{-7}(3) = -1$の素数$3$（ひねり因子では$1 - \\chi_{-7}(3) = 2$となるが、<!--ref:quadratic-twist-reduction#sec-51-1|§{n}.1-->[§51.1](#sec-51-1)<!--/ref-->の$(d, q) = (7, 4)$では$3 \\not\\equiv 1 \\pmod 4$により$\\lambda(3) = 0$で落ちた素数）はどう振る舞うだろうか。環$\\mathbb{Z}[\\omega] := \\{a + b\\omega : a, b \\in \\mathbb{Z}\\}$（$\\omega^2 = \\omega - 2$より積でも閉じる）の元$\\alpha = a + b\\omega = \\frac{2a + b + b\\sqrt{-7}}{2}$（$a, b \\in \\mathbb{Z}$）に対し、乗法的なノルム$N(\\alpha) := \\alpha\\overline{\\alpha} = \\frac{(2a + b)^2 + 7b^2}{4} \\in \\mathbb{Z}_{\\ge 0}$をとると、単元なら$N(\\alpha)N(\\alpha^{-1}) = 1$より$N(\\alpha) = 1$であり、逆に$N(\\alpha) = 1$なら共役$\\overline{\\alpha} = (a + b) - b\\omega \\in \\mathbb{Z}[\\omega]$が逆元になるため、単元は$N(\\alpha) = 1$のみである。もし$3$が非単元同士の積$3 = \\alpha\\beta$に分解すれば$N(3) = 9 = N(\\alpha)N(\\beta)$から両因子のノルムは$3$、すなわち$(2a + b)^2 + 7b^2 = 12$を満たすことになるが、$b = 0$で$(2a)^2 = 12$、$\\lvert b\\rvert = 1$で$(2a \\pm 1)^2 = 5$、$\\lvert b\\rvert \\ge 2$で$7b^2 \\ge 28 > 12$となって整数解$a, b \\in \\mathbb{Z}$が存在しない。

ここで既約と素は何が違うかに注意したい。いまのノルム計算で示せたのは、$3$が非単元同士の積に割れないこと（既約）だけである。一般の環では、既約であっても「積$\\alpha\\beta$を割れば$\\alpha$か$\\beta$の一方を割る」という素の性質（非自明な剰余環が零因子をもたないこと）は言えない（反例は<!--ref:prime-ideal-factorization#sec-53-1|第{n}章 §{n}.1-->[第53章 §53.1](./ch53-ideals-and-prime-ideal-factorization.md#sec-53-1)<!--/ref-->で見る）。一方、$0$以外の元が逆元をもつ体には零因子がないため、$\\mathbb{Z}[\\omega]$の中で$3$が実際に素のまま残ることを確かめるには、剰余環$\\mathbb{Z}[\\omega]/3\\mathbb{Z}[\\omega]$が体であると示せば十分である。実際、$\\omega$が満たす$X^2 - X + 2 = 0$による剰余環$\\mathbb{Z}[\\omega]/3\\mathbb{Z}[\\omega] \\cong \\mathbb{F}_3[X]/(X^2 - X + 2)$では、$X = 0, 1, 2$での値が$2, 2, 1 \\ne 0$となって$2$次式$X^2 - X + 2$が$\\mathbb{F}_3$に根をもたず既約となるため、この剰余環は体になる（<!--ref:prime-splitting-quadratic#sec-54-1|第{n}章 §{n}.1-->[第54章 §54.1](./ch54-prime-splitting-and-quadratic-laws.md#sec-54-1)<!--/ref-->・<!--ref:prime-splitting-quadratic#sec-54-2|§{n}.2-->[§54.2](./ch54-prime-splitting-and-quadratic-laws.md#sec-54-2)<!--/ref-->）。

この練習例では、素数$2$の分解に$1, \\sqrt{-7}$の半整数結合$\\omega = \\frac{1 + \\sqrt{-7}}{2}$が現れた。もし整数係数だけの$a + b\\sqrt{-7}$に限ればこの分解を見落とし、逆に$\\frac{1}{2}$のような一般の分数まで許せば$2 \\cdot \\frac{1}{2} = 1$から$2$が単元になってしまい、素因子として区別できなくなる。一般の素数$d \\equiv 7 \\pmod 8$に対して$\\mathbb{Q}$に$\\sqrt{-d}$を付け加えた世界で何を「整数」と定めればよいのか、そして符号$\\chi_{-d}(p) = +1, -1, 0$が素数の割れ方とどう対応し、割れないまま残る素数が後の<!--ch:cm-theta-behrend..inert-prime-divisibility-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->で高い割り切れやすさをどう生むのか――次章<!--ch:number-fields-->[第52章](./ch52-number-fields-and-inert-primes.md)<!--/ch-->から始まる**第X部「数体で素数を分ける」**（<!--ch:number-fields..hecke-l-functions-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->）では、まずこの「整数」の定義から出発する。

---

<a id="sec-51-5"></a>
## §51.5 演習問題

---

<a id="col-51-01"></a>
::: info 章末余白コラム：二次ひねり族の零点密度評価と算術級数の級数比較
#### 1. 悪い素数$d$を数える零点密度評価

<!--ref:quadratic-twist-reduction#sec-51-3|§{n}.3-->[§51.3](#sec-51-3)<!--/ref-->の<!--ref:quadratic-twist-reduction#thm-51-1|定理 {n}.1-->[定理 51.1](#thm-51-1)<!--/ref-->は、固定した$N \\in \\mathbb{N}$、$\\gcd(a, N) = 1$なる剰余類の代表元$a \\in \\mathbb{Z}$（$d \\equiv a \\pmod N$の素数はすべて$d \\equiv 7 \\pmod 8$かつ$\\gcd(N, d) = 1$）、$\\beta > \\frac{1}{2}$、$H_0 \\ge 0$に対し、集合

$$
\\mathcal{B}(\\beta, H_0) := \\bigl\\{s \\in \\mathbb{C} : \\operatorname{Re}(s) \\ge \\beta,\\ \\lvert\\operatorname{Im}(s)\\rvert \\le H_0\\bigr\\}
$$

のすべての点ですべての$\\psi \\bmod N$の二次ひねり$L^*(s, \\psi\\chi_{-d})$が同時に零点をもたない素数$d \\equiv a \\pmod N$の存在を用いた。$\\beta \\ge 1$では<!--ref:quadratic-twist-reduction#lem-51-1|補題 {n}.1-->[補題 51.1](#lem-51-1)<!--/ref-->と<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (2)より対象剰余類$d \\equiv a \\pmod N$内のすべての素数$d$で成立し、$H_0 = 0$は$\\mathcal{B}(\\beta, 0) \\subset \\mathcal{B}(\\beta, 1)$より$H_0 = 1$へ帰着できるため、本質的なのは$\\beta = \\frac{1}{2} + 9\\delta$（$0 < \\delta < \\frac{1}{18}$）かつ$H_0 > 0$の場合である。

$\\mathcal{P}(N, a) := \\{d \\in \\mathcal{P} : d \\equiv a \\pmod N\\}$の中で、少なくとも$1$つの$\\psi \\bmod N$に対し$L^*(s, \\psi\\chi_{-d})$が$\\mathcal{B}(\\beta, H_0)$上に零点をもつような**悪い素数**の集合を$\\mathcal{E} \\subseteq \\mathcal{P}(N, a)$とおく。悪い素数の個数を抑える零点密度評価はサーナウ[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の短縮版Leanコード内に定理\`zero_density_quadTwist\`として形式証明されており、本書ではその評価を証明せずに用いる。同定理によれば、$\\beta = \\frac{1}{2} + 9\\delta$（$0 < \\delta < \\frac{1}{18}$）と$H_0 > 0$のもとで、整数$M \\in \\mathbb{N}$（$M \\to \\infty$）に対し悪い素数の個数は

$$
\\#\\{d \\in \\mathcal{E} : d \\le M\\} = O_{N, a, H_0, \\delta}\\!\\left(M^{1 - \\delta/2}\\right)
$$

という漸近上界で抑えられる。

この整数$M \\ge M_0$での漸近評価から、有限範囲$1 \\le M < M_0$を吸収するよう定数$C = C(N, a, H_0, \\delta) > 0$を拡大すれば全整数$M \\ge 1$で$\\#\\{d \\in \\mathcal{E} : d \\le M\\} \\le C M^{1 - \\delta/2}$が成り立つ。さらに素数$d$は整数であり$1 - \\delta/2 > 0$ゆえ、任意の実数$X \\ge 1$（二進区間の端点$X = 2^{k+1}$を含む）に対しても床関数$\\lfloor X\\rfloor \\le X$を用いて

$$
\\#\\{d \\in \\mathcal{E} : d \\le X\\} = \\#\\{d \\in \\mathcal{E} : d \\le \\lfloor X\\rfloor\\} \\le C\\lfloor X\\rfloor^{1 - \\delta/2} \\le C X^{1 - \\delta/2}
$$

が従う。

#### 2. 算術級数の逆素数和発散との比較原理

この冪の節約$X^{1 - \\delta/2}$から良い素数$d \\in \\mathcal{P}(N, a) \\setminus \\mathcal{E}$の存在を導くには、算術級数の素数定理を使わずに<!--ref:primes-in-progressions#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref--> (3)と直接比較する。$\\gcd(a, N) = 1$より、対象剰余類全体の逆数和は

$$
\\sum_{d \\in \\mathcal{P}(N, a)} \\frac{1}{d} = +\\infty
$$

と無条件に発散する。

一方、素数は$d \\ge 2$ゆえ、悪い素数の逆数和を二進区間$2^k \\le d < 2^{k + 1}$（$k \\in \\mathbb{N}$）に分割し、上界$\\#\\{d \\in \\mathcal{E} : d \\le 2^{k+1}\\} \\le C(2^{k+1})^{1 - \\delta/2}$を代入すれば、各区間の和は

$$
\\begin{aligned}
\\sum_{\\substack{d \\in \\mathcal{E} \\\\ 2^k \\le d < 2^{k+1}}} \\frac{1}{d}
&\\le \\frac{1}{2^k}\\,\\#\\bigl\\{d \\in \\mathcal{E} : d \\le 2^{k+1}\\bigr\\} \\\\
&\\le C \\cdot 2^{1 - \\delta/2} \\cdot 2^{-k\\delta/2}
\\end{aligned}
$$

で抑えられる。$\\delta > 0$より公比$2^{-\\delta/2} < 1$の等比級数が収束するため、

$$
\\sum_{d \\in \\mathcal{E}} \\frac{1}{d}
\\le C \\cdot 2^{1 - \\delta/2}\\sum_{k=1}^\\infty 2^{-k\\delta/2}
< \\infty
$$

となる。全体の逆数和$\\sum_{d \\in \\mathcal{P}(N, a)} \\frac{1}{d}$から収束する悪い集合の逆数和$\\sum_{d \\in \\mathcal{E}} \\frac{1}{d}$を除けば

$$
\\sum_{d \\in \\mathcal{P}(N, a) \\setminus \\mathcal{E}} \\frac{1}{d} = +\\infty
$$

と発散が保たれ、無数の良い素数$d \\in \\mathcal{P}(N, a) \\setminus \\mathcal{E}$の存在が従う。このように、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`zero_density_quadTwist\`が与える冪節約$X^{1 - \\delta/2}$と<!--ref:primes-in-progressions#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref--> (3)の無条件な発散評価の対比によって、循環論法のない選択が成立している。
:::
`,n=`# 第<!--chnum:quadratic-twist-reduction-->51<!--/chnum-->章 演習問題

<a id="exr-51-1"></a>
### 問題 51.1（証明・比較｜★★☆）
法$q = 1$の場合における二次ひねり残差$R_1(x)$と<!--ref:smoothed-reduction#def-43-1|第{n}章 §{n}.1 定義 {n}.1-->[第43章 §43.1 定義 43.1](../chapters/ch43-landau-theorem-and-smoothed-reduction.md#def-43-1)<!--/ref-->の平滑化残差$G(x)$の関連を調べよう。素数$d \\equiv 7 \\pmod 8$を固定する。

1. $q = 1$に対して<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 §{n}.1 定義 {n}.1-->[第51章 §51.1 定義 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->の$H(s)$を$\\zeta(s)$と$L(s, \\chi_{-d})$を用いて書き下し、<!--ref:landau-positivity#thm-42-2|第{n}章 §{n}.3 定理 {n}.2-->[第42章 §42.3 定理 42.2](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref-->（または<!--ref:smoothed-reduction#lem-43-1|第{n}章 §{n}.1 補題 {n}.1-->[第43章 §43.1 補題 43.1](../chapters/ch43-landau-theorem-and-smoothed-reduction.md#lem-43-1)<!--/ref-->）で用いた$(s - 1)\\zeta(s)$の$s = 1$における展開から、定数$c_1 = H(1)$が

   $$
   c_1 = \\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})} - \\gamma_{\\mathrm{E}} - 1 \\in \\mathbb{R}
   $$

   となることを示せ。
2. すべての実数$x \\ge 1$に対し、$S_{\\chi_{-d}}(x) := \\sum_{1 \\le n \\le x}\\chi_{-d}(n)\\Lambda(n)\\bigl(\\frac{1}{n} - \\frac{1}{x}\\bigr)$とおくとき、等式

   $$
   R_1(x) = \\frac{G(x)}{x} - \\left(S_{\\chi_{-d}}(x) + \\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})}\\right)
   $$

   が成り立つことを証明せよ。さらに$\\operatorname{Re}(s) > 1$における右辺第$2$項のメリン型積分$\\int_1^\\infty \\bigl(S_{\\chi_{-d}}(x) + \\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})}\\bigr)x^{-s}\\,dx$を直接計算し、<!--ref:smoothed-reduction#lem-43-1|第{n}章 補題 {n}.1-->[第43章 補題 43.1](../chapters/ch43-landau-theorem-and-smoothed-reduction.md#lem-43-1)<!--/ref-->の$F(s)$と合わせて<!--ref:quadratic-twist-reduction#prop-51-1|第{n}章 §{n}.2 命題 {n}.1-->[第51章 §51.2 命題 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref-->の積分表示と一致することを確かめよ。

::: details ヒント
1. $q = 1$では$\\varphi(1) = 1$、指標は$\\chi_{0, 1} = \\mathbf{1}$のみであり、$L(s, \\mathbf{1}) = \\zeta(s)$、$L^*_{\\mathbf{1}}(s) = (s - 1)\\zeta(s)$（$s = 1$での値は$1$、微分係数は$\\gamma_{\\mathrm{E}}$）、かつ$\\mathbf{1}\\chi_{-d} = \\chi_{-d}$です。
2. $G(x)$を$x$で割り、定数$(1 + \\gamma_{\\mathrm{E}})$を$c_1$と$\\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})}$に振り分けます。積分では項別交換（<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](../chapters/ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->）の条件を確認したうえで$\\int_n^\\infty \\bigl(\\frac{1}{n} - \\frac{1}{x}\\bigr)x^{-s}\\,dx = \\frac{n^{-s}}{s(s - 1)}$を用います。
:::

::: details 解答
1. $q = 1$のとき$\\varphi(1) = 1$かつ法$1$の唯一の指標は$\\chi_{0, 1} = \\mathbf{1}$のみである。よって$L(s, \\mathbf{1}) = \\zeta(s)$であり、<!--ref:quadratic-twist-reduction#lem-51-1|第{n}章 補題 {n}.1-->[第51章 補題 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#lem-51-1)<!--/ref-->より$h(s) := L^*_{\\mathbf{1}}(s) = (s - 1)\\zeta(s)$（$s = 1$では$h(1) = 1$）、また$\\mathbf{1}\\chi_{-d} = \\chi_{-d}$（法$d$の非主指標）ゆえ$L^*_{\\chi_{-d}}(s) = L(s, \\chi_{-d})$となる。

   したがって<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->より

   $$
   H(s) = \\frac{L'(s, \\chi_{-d})}{L(s, \\chi_{-d})} - \\frac{h'(s)}{h(s)} - 1
   $$

   を得る。<!--ref:landau-positivity#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref-->の証明より$h(1) = 1$かつ$h'(1) = \\gamma_{\\mathrm{E}}$である。また<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](../chapters/ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref--> (1)より実非主指標$\\chi_{-d}$で$L(1, \\chi_{-d}) > 0$であり、実軸上で実数値正則ゆえ$L'(1, \\chi_{-d}) \\in \\mathbb{R}$となる。以上を$s = 1$に代入すると、

   $$
   \\begin{aligned}
   c_1 = H(1)
   &= \\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})} - \\frac{\\gamma_{\\mathrm{E}}}{1} - 1 \\\\
   &= \\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})} - \\gamma_{\\mathrm{E}} - 1 \\in \\mathbb{R}
   \\end{aligned}
   $$

   が得られる。

2. $q = 1$では$\\mathbf{1}_{n \\equiv 1 \\pmod 1} = 1$ゆえ$\\lambda(n) = \\Lambda(n)\\bigl(1 - \\chi_{-d}(n)\\bigr)$である。また<!--ref:smoothed-reduction#def-43-1|第{n}章 定義 {n}.1-->[第43章 定義 43.1](../chapters/ch43-landau-theorem-and-smoothed-reduction.md#def-43-1)<!--/ref-->の$G(x)$を$x \\ge 1$で割ると、$1 \\le n \\le x$で$\\bigl(\\frac{x}{n} - 1\\bigr)_+ = x\\bigl(\\frac{1}{n} - \\frac{1}{x}\\bigr)$ゆえ

   $$
   \\frac{G(x)}{x} = \\sum_{1 \\le n \\le x} \\Lambda(n)\\left(\\frac{1}{n} - \\frac{1}{x}\\right) - \\log x + 1 + \\gamma_{\\mathrm{E}}
   $$

   となる。(1)の$-c_1 = 1 + \\gamma_{\\mathrm{E}} - \\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})}$を<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref--> (2)へ代入すれば、

   $$
   \\begin{aligned}
   R_1(x)
   &= \\sum_{1 \\le n \\le x} \\Lambda(n)\\left(\\frac{1}{n} - \\frac{1}{x}\\right) - S_{\\chi_{-d}}(x) - \\log x - c_1 \\\\
   &= \\left(\\sum_{1 \\le n \\le x} \\Lambda(n)\\left(\\frac{1}{n} - \\frac{1}{x}\\right) - \\log x + 1 + \\gamma_{\\mathrm{E}}\\right) \\\\
   &\\quad - \\left(S_{\\chi_{-d}}(x) + \\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})}\\right) \\\\
   &= \\frac{G(x)}{x} - \\left(S_{\\chi_{-d}}(x) + \\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})}\\right)
   \\end{aligned}
   $$

   がすべての$x \\ge 1$で成り立つ。

   次に$\\sigma := \\operatorname{Re}(s) > 1$を固定する。まず<!--ref:smoothed-reduction#lem-43-1|第{n}章 補題 {n}.1-->[第43章 補題 43.1](../chapters/ch43-landau-theorem-and-smoothed-reduction.md#lem-43-1)<!--/ref--> (2), (3)と$\\zeta(s) = \\frac{h(s)}{s - 1}$より$-\\frac{\\zeta'(s)}{\\zeta(s)} = -\\frac{h'(s)}{h(s)} + \\frac{1}{s - 1}$を代入すると、

   $$
   \\begin{aligned}
   \\int_1^\\infty \\frac{G(x)}{x}\\,x^{-s}\\,dx
   &= \\int_1^\\infty G(x)\\,x^{-s - 1}\\,dx = F(s) \\\\
   &= -\\frac{\\zeta'(s)}{\\zeta(s)\\,s(s - 1)} - \\frac{1}{(s - 1)^2} + \\frac{1 + \\gamma_{\\mathrm{E}}}{s - 1} \\\\
   &= \\frac{1}{s(s - 1)}\\left(-\\frac{h'(s)}{h(s)} + \\frac{1}{s - 1} - \\frac{s}{s - 1} + (1 + \\gamma_{\\mathrm{E}})s\\right) \\\\
   &= \\frac{-\\frac{h'(s)}{h(s)} - 1 + (1 + \\gamma_{\\mathrm{E}})s}{s(s - 1)}
   \\end{aligned}
   $$

   を得る。

   一方、第$2$項では$\\lvert\\chi_{-d}(n)\\Lambda(n)\\rvert \\le \\Lambda(n)$とチェビシェフ評価（<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->）から$\\lvert S_{\\chi_{-d}}(x)\\rvert \\le C_2\\log x$となるため、$\\int_1^\\infty \\bigl(S_{\\chi_{-d}}(x) + \\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})}\\bigr)x^{-s}\\,dx$は$\\operatorname{Re}(s) > 1$で絶対収束する。また各項$v_n(x) := \\chi_{-d}(n)\\Lambda(n)\\mathbf{1}_{n \\le x}\\bigl(\\frac{1}{n} - \\frac{1}{x}\\bigr)x^{-s}$（$n \\ge 2$）は$x = n$で$0$となって$[1, \\infty)$上連続であり、任意の$[1, X]$上では$n \\le X$の有限和のみ現れるため局所一様収束と和の連続性が成り立ち、さらに

   $$
   \\sum_{n=2}^\\infty \\int_1^\\infty \\lvert v_n(x)\\rvert\\,dx \\le \\frac{1}{\\sigma(\\sigma - 1)}\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^\\sigma} < \\infty
   $$

   を満たす。よって<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](../chapters/ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->で積分と無限和を交換でき、$\\int_n^\\infty (\\frac{1}{n} - \\frac{1}{x})x^{-s}\\,dx = \\frac{n^{-s}}{s(s - 1)}$および<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)から

   $$
   \\begin{aligned}
   &\\int_1^\\infty \\left(S_{\\chi_{-d}}(x) + \\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})}\\right)x^{-s}\\,dx \\\\
   &\\quad = \\frac{1}{s(s - 1)}\\sum_{n=2}^\\infty \\frac{\\chi_{-d}(n)\\Lambda(n)}{n^s} + \\frac{1}{s - 1}\\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})} \\\\
   &\\quad = \\frac{-\\frac{L'(s, \\chi_{-d})}{L(s, \\chi_{-d})} + s\\,\\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})}}{s(s - 1)}
   \\end{aligned}
   $$

   を得る。両式を差し引けば分子が

   $$
   \\begin{aligned}
   &\\left(\\frac{L'(s, \\chi_{-d})}{L(s, \\chi_{-d})} - \\frac{h'(s)}{h(s)} - 1\\right) \\\\
   &\\quad - s\\left(\\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})} - \\gamma_{\\mathrm{E}} - 1\\right) \\\\
   &= H(s) - s c_1
   \\end{aligned}
   $$

   となり、<!--ref:quadratic-twist-reduction#prop-51-1|第{n}章 命題 {n}.1-->[第51章 命題 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref--> (2)の公式$\\frac{H(s) - s c_1}{s(s - 1)}$に一致する。$\\blacksquare$
:::

---

<a id="exr-51-2"></a>
### 問題 51.2（手計算｜★★☆）
素数$d = 7 \\equiv 7 \\pmod 8$のとき、法$q = 1$および法$q = 3$に対する二重フィルタ付き重み$\\lambda(n)$と残差$R_q(x)$を手計算で確認せよ。

1. $d = 7,\\ q = 1$のとき、$1 \\le n \\le 10$に対する$\\lambda(n)$の値をすべて求め、$R_1(10) + c_1$を$\\log 2, \\log 3, \\log 5, \\log 7$の有理数係数一次結合として表せ。
2. $d = 7,\\ q = 3$（$\\gcd(3, 7) = 1$）のとき、$1 \\le n \\le 50$の範囲で$\\lambda(n) > 0$となるすべての自然数$n$とその値$\\lambda(n)$を求めよ（とくに$p = d = 7$の冪と$p \\ne 7$の偶数冪との扱いの違いを明記すること）。また区間$1 \\le x \\le 10$における$R_3(x) + c_3$を$x$の関数として書き下せ。

::: details ヒント
1. $\\chi_{-7}(n) = (n/7)$は$n \\equiv 1, 2, 4 \\pmod 7$で$+1$、$n \\equiv 3, 5, 6 \\pmod 7$で$-1$、$7 \\mid n$で$0$です。$R_1(10) + c_1$では$\\log 10 = \\log 2 + \\log 5$をまとめます。
2. $n = p^k \\equiv 1 \\pmod 3$となる$n \\le 50$を素数と$2$乗以上に分けて列挙します。$5^2 = 25 \\equiv 1 \\pmod 3$と$7^2 = 49 \\equiv 1 \\pmod 3$では$1 - \\chi_{-7}(n)$の値が異なります。
:::

::: details 解答
1. $\\chi_{-7}(n) = \\left(\\frac{n}{7}\\right)$は$n \\equiv 1, 2, 4 \\pmod 7$で$+1$、$n \\equiv 3, 5, 6 \\pmod 7$で$-1$、$7 \\mid n$で$0$をとる。$q = 1$では$\\mathbf{1}_{n \\equiv 1 \\pmod 1} = 1$ゆえ$\\lambda(n) = \\Lambda(n)\\bigl(1 - \\chi_{-7}(n)\\bigr)$となる。

   $1 \\le n \\le 10$のうち素数冪でない$n = 1, 6, 10$では$\\Lambda(n) = 0$から$\\lambda(n) = 0$であり、残る素数冪$n = 2, 3, 4, 5, 7, 8, 9$の値は次の表のようになる。

   | $n$ | 素数冪の形 | $n \\bmod 7$ | $\\chi_{-7}(n)$ | $\\Lambda(n)$ | $\\lambda(n)$ |
   | :--- | :--- | :--- | :--- | :--- | :--- |
   | $2$ | $2^1$ | $2$ | $+1$ | $\\log 2$ | $0$ |
   | $3$ | $3^1$ | $3$ | $-1$ | $\\log 3$ | $2\\log 3$ |
   | $4$ | $2^2$ | $4$ | $+1$ | $\\log 2$ | $0$ |
   | $5$ | $5^1$ | $5$ | $-1$ | $\\log 5$ | $2\\log 5$ |
   | $7$ | $7^1$ | $0$ | $0$ | $\\log 7$ | $\\log 7$ |
   | $8$ | $2^3$ | $1$ | $+1$ | $\\log 2$ | $0$ |
   | $9$ | $3^2$ | $2$ | $+1$ | $\\log 3$ | $0$ |

   $\\varphi(1) = 1$および$\\log 10 = \\log 2 + \\log 5$を用いて<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref--> (2)へ代入すると、

   $$
   \\begin{aligned}
   R_1(10) + c_1
   &= 2\\log 3\\left(\\frac{1}{3} - \\frac{1}{10}\\right) + 2\\log 5\\left(\\frac{1}{5} - \\frac{1}{10}\\right) \\\\
   &\\quad + \\log 7\\left(\\frac{1}{7} - \\frac{1}{10}\\right) - \\log 10 \\\\
   &= \\frac{7}{15}\\log 3 + \\frac{1}{5}\\log 5 + \\frac{3}{70}\\log 7 - \\log 2 - \\log 5 \\\\
   &= -\\log 2 + \\frac{7}{15}\\log 3 - \\frac{4}{5}\\log 5 + \\frac{3}{70}\\log 7
   \\end{aligned}
   $$

   となる。

2. $d = 7,\\ q = 3$では$n = p^k \\equiv 1 \\pmod 3$（$n \\le 50$）の素数冪を拾う。$k = 1$は$p = 7, 13, 19, 31, 37, 43$の$6$個であり、$k \\ge 2$では$3^k \\equiv 0 \\pmod 3$と$11^2 = 121 > 50$ゆえ候補の素数は$p = 2, 5, 7$のみ（$2 \\equiv 5 \\equiv 2 \\pmod 3$から偶数乗のみ$1 \\pmod 3$）となり、$2^2 = 4,\\ 2^4 = 16,\\ 5^2 = 25,\\ 7^2 = 49$の$4$個がある。

   | $n$ | 素数冪の形 | $n \\bmod 7$ | $\\chi_{-7}(n)$ | $1 - \\chi_{-7}(n)$ | $\\lambda(n)$ |
   | :--- | :--- | :--- | :--- | :--- | :--- |
   | $4$ | $2^2$ | $4$ | $+1$ | $0$ | $0$ |
   | $7$ | $7^1$ | $0$ | $0$ | $1$ | $\\log 7$ |
   | $13$ | $13^1$ | $6$ | $-1$ | $2$ | $2\\log 13$ |
   | $16$ | $2^4$ | $2$ | $+1$ | $0$ | $0$ |
   | $19$ | $19^1$ | $5$ | $-1$ | $2$ | $2\\log 19$ |
   | $25$ | $5^2$ | $4$ | $+1$ | $0$ | $0$ |
   | $31$ | $31^1$ | $3$ | $-1$ | $2$ | $2\\log 31$ |
   | $37$ | $37^1$ | $2$ | $+1$ | $0$ | $0$ |
   | $43$ | $43^1$ | $1$ | $+1$ | $0$ | $0$ |
   | $49$ | $7^2$ | $0$ | $0$ | $1$ | $\\log 7$ |

   ここで$25 = 5^2$（$\\chi_{-7}(5) = -1$だが偶数冪ゆえ$\\chi_{-7}(25) = (-1)^2 = +1$となり$\\lambda(25) = 0$に消える）と、$49 = 7^2$（$p = d = 7$ゆえ$\\chi_{-7}(49) = 0$から係数$1 - 0 = 1$が残り$\\lambda(49) = \\log 7 > 0$となる）で扱いが異なる。表より$1 \\le n \\le 50$で$\\lambda(n) > 0$となるのは

   $$
   \\begin{aligned}
   \\lambda(7) &= \\log 7, \\\\
   \\lambda(13) &= 2\\log 13, \\\\
   \\lambda(19) &= 2\\log 19, \\\\
   \\lambda(31) &= 2\\log 31, \\\\
   \\lambda(49) &= \\log 7
   \\end{aligned}
   $$

   の$5$個に限られる。

   $\\varphi(3) = 2$であり$1 \\le n \\le 10$で$\\lambda(n) \\ne 0$なのは$n = 7$のみゆえ、区間$1 \\le x \\le 10$における$R_3(x) + c_3$は

   $$
   R_3(x) + c_3 = \\begin{cases}
   -\\dfrac{\\log x}{2} & (1 \\le x < 7), \\\\[1.4ex]
   (\\log 7)\\left(\\dfrac{1}{7} - \\dfrac{1}{x}\\right) - \\dfrac{\\log x}{2} & (7 \\le x \\le 10)
   \\end{cases}
   $$

   となる（$x = 7$で値が一致し連続に繋がる）。$\\blacksquare$
:::

---

<a id="exr-51-3"></a>
### 問題 51.3（証明・模型解析｜★★★）
<!--ref:quadratic-twist-reduction#thm-51-2|第{n}章 §{n}.3 定理 {n}.2-->[第51章 §51.3 定理 51.2](../chapters/ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->の証明において、二次ひねりの同時非消滅（$N_{\\mathrm{tw}}(s) = 0$）が実極の排除と複素零点の検出の双方でどのような役割を果たすかを、単純な解析的模型で確かめよう。$\\frac{1}{2} < \\beta < \\sigma_0 < 1$とする。

1. 実軸$(\\beta, 1)$上の点$\\sigma_0$が極になる模型として、すべての$x \\ge 1$に対し

   $$
   R_{\\mathrm{model}, 1}(x) := -x^{\\sigma_0 - 1}
   $$

   を考える。すべての$x \\ge 1$で片側上界$R_{\\mathrm{model}, 1}(x) \\le 0 < x^{\\beta - 1}$が成り立つにもかかわらず、変換$I_{\\mathrm{model}, 1}(s) := \\int_1^\\infty R_{\\mathrm{model}, 1}(x)x^{-s}\\,dx$が$s = \\sigma_0 \\in (\\beta, 1)$に極をもつ理由を、収束軸$s = \\sigma_0$における$M_{A_1}(s) = \\frac{1}{s - \\beta} - I_{\\mathrm{model}, 1}(s)$（ただし$A_1(x) := x(x^{\\beta - 1} - R_{\\mathrm{model}, 1}(x))$）の留数の符号および$\\sigma \\to \\sigma_0+$の挙動から説明し、これが<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](../chapters/ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->の$N_{\\mathrm{tw}}(\\sigma_c) = 0$とどのように対比されるか述べよ。
2. $\\gamma > 0$とし、複素点$\\rho := \\sigma_0 + i\\gamma$を考える。まず$2$つの多項式$F_{\\mathrm{un}}(s) = F_{\\mathrm{tw}}(s) = (s - \\rho)(s - \\overline{\\rho})$に対する対数微分の差$D(s) := \\frac{F_{\\mathrm{tw}}'(s)}{F_{\\mathrm{tw}}(s)} - \\frac{F_{\\mathrm{un}}'(s)}{F_{\\mathrm{un}}(s)}$では$\\rho$が検出されないことを確かめよ。次に、$F_{\\mathrm{tw}}(s) \\equiv 1$の場合（$N_{\\mathrm{tw}}(\\rho) = 0,\\ N_{\\mathrm{un}}(\\rho) = 1,\\ \\varphi(q) = 1$）における$s = \\rho, \\overline{\\rho}$の留数を再現する実数値模型関数

   $$
   R_{\\mathrm{model}, 2}(x) := \\frac{x^{\\rho - 1}}{\\rho(1 - \\rho)} + \\frac{x^{\\overline{\\rho} - 1}}{\\overline{\\rho}(1 - \\overline{\\rho})} \\qquad (x \\ge 1)
   $$

   に対し、$\\operatorname{Re}(s) > \\sigma_0$における積分$I_{\\mathrm{model}, 2}(s) := \\int_1^\\infty R_{\\mathrm{model}, 2}(x)x^{-s}\\,dx$を計算して$\\mathbb{C}$への有理型接続の$s = \\rho$における留数を求めたうえで、発散点列$x_k \\to \\infty$を構成して任意に大きい$x$で片側上界$R_{\\mathrm{model}, 2}(x) \\le x^{\\beta - 1}$が必ず破綻することを直接証明せよ。

::: details ヒント
1. $\\operatorname{Re}(s) > \\sigma_0$で$I_{\\mathrm{model}, 1}(s)$を計算して$M_{A_1}(s)$を書き下し、収束軸$s = \\sigma_0$における$M_{A_1}(s)$の留数の符号と実軸右側$\\sigma \\to \\sigma_0+$での挙動を<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](../chapters/ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->の証明ステップ3と比較します。
2. $R_{\\mathrm{model}, 2}(e^u) = 2 r_0 e^{(\\sigma_0 - 1)u}\\cos(\\gamma u + \\alpha_0)$と極表示で表し、$\\cos(\\gamma u_k + \\alpha_0) = 1$となる点列$x_k = e^{u_k}$を作ります。
:::

::: details 解答
1. すべての$x \\ge 1$で$R_{\\mathrm{model}, 1}(x) = -x^{\\sigma_0 - 1} < 0 < x^{\\beta - 1}$ゆえ片側上界は満たされており、$A_1(x) = x\\bigl(x^{\\beta - 1} - R_{\\mathrm{model}, 1}(x)\\bigr) = x^\\beta + x^{\\sigma_0} > 0$は$[1, \\infty)$全域で正である。$\\operatorname{Re}(s) > \\sigma_0$に対して積分を計算すると、

   $$
   I_{\\mathrm{model}, 1}(s) = -\\int_1^\\infty x^{\\sigma_0 - 1 - s}\\,dx = -\\frac{1}{s - \\sigma_0}
   $$

   となり、$I_{\\mathrm{model}, 1}(s)$の有理型接続は実点$s = \\sigma_0 \\in (\\beta, 1)$に**負の留数**$\\operatorname{Res}_{s = \\sigma_0} I_{\\mathrm{model}, 1}(s) = -1 < 0$の単純極をもつ。このとき$A_1(x)$のメリン変換$M_{A_1}(s) := \\int_1^\\infty A_1(x)x^{-s - 1}\\,dx$の収束軸は$\\sigma_c = \\sigma_0$であり、$\\operatorname{Re}(s) > \\sigma_0$上で実際の収束積分が有理型関数

   $$
   M_{A_1}(s) = \\frac{1}{s - \\beta} - I_{\\mathrm{model}, 1}(s) = \\frac{1}{s - \\beta} + \\frac{1}{s - \\sigma_0}
   $$

   に等しい。収束軸$s = \\sigma_0$において$M_{A_1}(s)$の留数は$+1 > 0$であるため、実数$\\sigma \\to \\sigma_0+$で$M_{A_1}(\\sigma) \\to +\\infty$へ発散する。これは$A_1(x) > 0$（正の積分が$\\sigma \\to \\sigma_0+$で単調増加して$+\\infty$へ発散し得ること）と両立し、何の矛盾も生じない。

   <!--ref:quadratic-twist-reduction#thm-51-2|第{n}章 定理 {n}.2-->[第51章 定理 51.2](../chapters/ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->の証明が実極$\\sigma_c \\in (\\beta, 1)$を排除できた理由は、<!--ref:quadratic-twist-reduction#thm-51-1|定理 {n}.1-->[定理 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->によって選んだ素数$d$の下で$N_{\\mathrm{tw}}(\\sigma_c) = 0$が保証され、その結果、$I_{q_0}(s)$が$s = \\sigma_c$に実際に極をもつ仮定下（よって$N_{\\mathrm{un}}(\\sigma_c) \\ge 1$）で留数$\\frac{N_{\\mathrm{un}}(\\sigma_c) - N_{\\mathrm{tw}}(\\sigma_c)}{\\varphi(q_0)\\sigma_c(1 - \\sigma_c)}$が必ず**正**になることにある。もし$N_{\\mathrm{tw}}(\\sigma_c) > N_{\\mathrm{un}}(\\sigma_c)$が許されれば本模型のように$I_{q_0}(s)$の留数が負となって$M_A(\\sigma) \\to +\\infty$が許容されてしまい、実極の排除が破綻する。

2. $F_{\\mathrm{un}}(s) = F_{\\mathrm{tw}}(s) = (s - \\rho)(s - \\overline{\\rho})$のとき、$s \\notin \\{\\rho, \\overline{\\rho}\\}$で対数微分はともに$\\frac{1}{s - \\rho} + \\frac{1}{s - \\overline{\\rho}}$に等しいため、差は恒等的に$D(s) \\equiv 0$となる。つまり非ひねり側とひねり側が同じ点$\\rho$に同じ位数の零点をもつと、対数微分の差で留数が相殺して零点の情報が失われる。

   次に模型関数$R_{\\mathrm{model}, 2}(x)$を調べる。第$2$項は第$1$項の複素共役ゆえ、すべての$x \\ge 1$で

   $$
   R_{\\mathrm{model}, 2}(x) = 2\\operatorname{Re}\\!\\left(\\frac{x^{\\rho - 1}}{\\rho(1 - \\rho)}\\right) \\in \\mathbb{R}
   $$

   は実数値連続関数であり、$\\lvert R_{\\mathrm{model}, 2}(x)\\rvert \\le \\frac{2}{\\lvert\\rho(1 - \\rho)\\rvert} x^{\\sigma_0 - 1}$を満たす。したがって$\\operatorname{Re}(s) > \\sigma_0$で広義積分$I_{\\mathrm{model}, 2}(s) = \\int_1^\\infty R_{\\mathrm{model}, 2}(x)x^{-s}\\,dx$は絶対収束し、$\\operatorname{Re}(\\rho - s) = \\sigma_0 - \\operatorname{Re}(s) < 0$より

   $$
   \\begin{aligned}
   I_{\\mathrm{model}, 2}(s)
   &= \\frac{1}{\\rho(1 - \\rho)}\\int_1^\\infty x^{\\rho - 1 - s}\\,dx + \\frac{1}{\\overline{\\rho}(1 - \\overline{\\rho})}\\int_1^\\infty x^{\\overline{\\rho} - 1 - s}\\,dx \\\\
   &= \\frac{1}{\\rho(1 - \\rho)(s - \\rho)} + \\frac{1}{\\overline{\\rho}(1 - \\overline{\\rho})(s - \\overline{\\rho})}
   \\end{aligned}
   $$

   が成り立つ。この右辺は$I_{\\mathrm{model}, 2}(s)$の$\\mathbb{C}$全体への有理型接続を与え、$\\gamma > 0$より$\\overline{\\rho} \\ne \\rho$であるから、有理型接続の$s = \\rho$における留数は

   $$
   \\operatorname{Res}_{s = \\rho} I_{\\mathrm{model}, 2}(s) = \\frac{1}{\\rho(1 - \\rho)} \\ne 0
   $$

   となる（これは<!--ref:quadratic-twist-reduction#prop-51-1|第{n}章 命題 {n}.1-->[第51章 命題 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref--> (3)で$N_{\\mathrm{un}}(\\rho) = 1,\\ N_{\\mathrm{tw}}(\\rho) = 0,\\ \\varphi(q) = 1$とおいた留数の形を再現している）。

   最後に片側上界$R_{\\mathrm{model}, 2}(x) \\le x^{\\beta - 1}$が任意に大きい$x$で破綻することを示す。$\\frac{1}{\\rho(1 - \\rho)} \\ne 0$を極形式で

   $$
   \\frac{1}{\\rho(1 - \\rho)} = r_0 e^{i\\alpha_0} \\qquad \\left(r_0 := \\frac{1}{\\lvert\\rho(1 - \\rho)\\rvert} > 0,\\ \\alpha_0 \\in \\mathbb{R}\\right)
   $$

   とおき、$x = e^u$（$u \\ge 0$）とおくと$x^{\\rho - 1} = e^{(\\sigma_0 - 1)u} e^{i\\gamma u}$より

   $$
   R_{\\mathrm{model}, 2}(e^u) = 2 r_0\\,e^{(\\sigma_0 - 1)u}\\cos(\\gamma u + \\alpha_0)
   $$

   となる。各$k \\in \\mathbb{N}$に対して$u_k := \\frac{2\\pi k - \\alpha_0}{\\gamma}$と定めると、$\\gamma > 0$ゆえ十分大きなすべての$k \\ge k_0$で$u_k > 0$かつ$x_k := e^{u_k} > 1$は$k \\to \\infty$で$+\\infty$へ発散する。この点列上では$\\cos(\\gamma u_k + \\alpha_0) = \\cos(2\\pi k) = 1$であるから、$\\sigma_0 > \\beta$より

   $$
   \\frac{R_{\\mathrm{model}, 2}(x_k)}{x_k^{\\beta - 1}}
   = 2 r_0\\,x_k^{\\sigma_0 - \\beta}
   \\xrightarrow{k \\to \\infty} +\\infty
   $$

   が成り立つ。よって任意の$X \\ge 1$に対し$x_k \\ge X$かつ$R_{\\mathrm{model}, 2}(x_k) > x_k^{\\beta - 1}$となる$x_k$が存在し、任意に大きい$x$で片側上界が破綻する。$\\blacksquare$
:::
`,e={};export{e as figures,n as rawExerciseMarkdown,$ as rawMarkdown};
