const a=`# 第<!--chnum:distributions-weil-->24<!--/chnum-->章 階段の超関数微分とディラックの櫛——緩増加超関数$\\mathcal{S}'(\\mathbb{R})$の自己双対性

<!--ch:mellin..mollifiers-smoothed-primes-->[第22章](./ch22-mellin-transform-and-smoothing.md)〜[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->では、対数変数$x = e^u$上のメリン変換と軟化子によって、ギザギザした素数の階段$\\psi(x)$を無限回微分可能な坂道へと滑らかに撫で、平滑化素数冪和の絶対収束ペロン表示を得た。

ここで<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->（アーベルの部分和分）に立ち返り、$x > 0$を固定して滑らかな窓$w \\in C_c^\\infty((0, \\infty))$から$t > 0$で$\\varphi(t) := w(t/x)$、$t \\le 0$で$\\varphi(t) := 0$とゼロ延長した$\\varphi \\in C_c^\\infty(\\mathbb{R})$をとり、チェビシェフ関数$\\psi$も$t \\le 0$で$\\psi(t) := 0$とゼロ延長して素数冪和$\\sum_{n=2}^\\infty \\Lambda(n)\\varphi(n)$を空間側で眺め直してみよう。部分和分では$\\varphi$が$(0, \\infty)$内の有界閉区間の外で$0$ゆえ境界項が消えて

$$
\\sum_{n = 2}^{\\infty} \\Lambda(n)\\varphi(n) = -\\int_{-\\infty}^{\\infty} \\psi(t)\\varphi'(t)\\,dt
$$

が成り立つ。もし$\\psi$が通常の$C^1$級関数なら右辺は部分積分で$\\int_{-\\infty}^\\infty \\psi'(t)\\varphi(t)\\,dt$となるはずだが、通常の微積分では$\\psi(t)$は素数冪以外の各開区間で定数（$\\psi'(t) = 0$）、素数冪$t = p^k$では不連続で微分不可能であるため、肝心の跳び$\\Lambda(n)$がすべてこぼれ落ちてしまう。

これに対し、フランスの数学者**ローラン・シュワルツ**（Laurent Schwartz）が著作『超関数論』（[\`[Sch50]\`](../references/bibliography.md#bib-sch50)）で体系化した**超関数**（distribution）の理論では、局所的に積分できる関数$f$を点ごとの値ではなく、滑らかで台がコンパクトな試験関数$\\varphi \\in C_c^\\infty(\\mathbb{R})$に対する積分$\\int_{-\\infty}^{\\infty} f(x)\\varphi(x)\\,dx$による作用（連続線形汎関数）として捉え直す。$C^1$級関数での部分積分にならい導関数の$\\varphi$への作用を$-\\int_{-\\infty}^{\\infty} f(x)\\varphi'(x)\\,dx$で定めると、微分は滑らかな$\\varphi$へ移り、台のコンパクト性から遠方の境界項が消えるうえ、$\\psi$のような階段関数では台を含む有界区間上の定数区間ごとに$\\varphi'$を積分することで各不連続点の跳びが$\\varphi$の点値の係数として拾い出される。したがって、$x \\le 0$で$0$と延長したチェビシェフ関数$\\psi$が定める超関数$T_\\psi$の超関数微分は、点$n$での値を返すディラックのデルタ$\\delta_n$の重み付き和

$$
T_\\psi' = \\sum_{n = 2}^{\\infty} \\Lambda(n)\\,\\delta_n
$$

として厳密な意味を持つ。

では、階段の微分をこの枠組みで定式化したうえで、フーリエ変換（たとえば<!--ref:poisson-theta#thm-21-2|第{n}章 定理 {n}.2-->[第21章 定理 21.2](./ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref-->のポアソン和公式の超関数版）を載せられる**緩増加超関数$\\mathcal{S}'(\\mathbb{R})$**の境界はどこにあるのか。特に、加法座標$x$では多項式増大に収まる$T_\\psi$が、対数座標$u = \\log x$へ移すと指数増大$\\psi(e^u) \\asymp e^u$によってなぜ$\\mathcal{S}'(\\mathbb{R})$から外れてしまうのか。本章でこの枠組みを確立することが、次章（<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->）で試験関数$h \\in \\mathcal{D}(\\mathbb{R})$のもとでヴェイユ型平滑化明示公式を導く舞台設定となる。

---

<a id="sec-24-1"></a>
## §24.1 シュワルツ超関数$\\mathcal{D}'(\\mathbb{R})$とディラックのデルタ

::: prereq
### アーベルの部分和分とチェビシェフ関数$\\psi(x)$ | <!--ref:arithmetic-abel#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->・<!--ref:prime-map#def-3-1|第{n}章 §{n}.1 定義 {n}.1-->[第3章 §3.1 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->
階段関数に対する部分和分公式と、右連続な素数冪階段$\\psi(x) = \\sum_{n \\le x}\\Lambda(n)$。
### 区分的連続関数と広義リーマン積分 | <!--ref:improper-integrals-fubini#def-18-1|第{n}章 §{n}.1 定義 {n}.1-->[第18章 §18.1 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref-->
有界閉区間上の区分的連続関数族$\\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$とその積分（有限個の点での値の変更が積分値を変えないこと）。
### 対称バンプ関数と軟化子 | <!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 §{n}.1 補題 {n}.1-->[第23章 §23.1 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->
コンパクト台$C^\\infty$級関数$\\rho_\\varepsilon$の存在と正規化性質。
:::

超関数を定義する前に、具体例で「なぜ試験関数$\\varphi$による観測が跳びをそのまま拾い出し、なぜ台の一様な有界性が必要になるか」を確かめておこう。

1. **階段の跳びを取り出す小さな計算**：<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->でも追った$x = 8 = 2^3$を跨ぎ、台が区間$[7.5, 8.5]$に収まる$C^\\infty$級関数$\\varphi$をとる（端点では$\\varphi(7.5) = \\varphi(8.5) = 0$）。この区間で$\\psi(x)$は$[7.5, 8)$上で定数$\\log 420$、$(8, 8.5]$上で定数$\\log 840$だから、$-\\int_{7.5}^{8.5} \\psi(x)\\varphi'(x)\\,dx$は

   $$
   \\begin{aligned}
   -\\int_{7.5}^{8.5} \\psi(x)\\varphi'(x)\\,dx
   &= -(\\log 420)\\bigl(\\varphi(8) - \\varphi(7.5)\\bigr) - (\\log 840)\\bigl(\\varphi(8.5) - \\varphi(8)\\bigr) \\\\
   &= (\\log 840 - \\log 420)\\varphi(8)
   = (\\log 2)\\,\\varphi(8)
   \\end{aligned}
   $$

   となる。たとえ$x = 8$一点だけの値を<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->の中点正規化$\\psi_0(8)$へ変えてもリーマン積分の値は一切変わらず、常に跳びの総量$\\Delta\\psi(8) = \\log 2$が$\\varphi(8)$の係数として現れる。
2. **台の共通上界がなぜ必要か**：もし試験関数列の収束で「すべての$\\varphi_j$の台が一つの有界閉区間$[-R, R]$に収まる」という条件を外し、各$\\varphi_j(x) := \\frac{1}{j}\\rho(x - j)$（全導関数が$\\mathbb{R}$上一様に$0$へ収束する列）まで収束列に数えてしまうと、速く増大する関数$f(x) = e^{x^2}$に対して$\\int_{-\\infty}^\\infty f(x)\\varphi_j(x)\\,dx \\ge \\frac{1}{j}e^{(j-1)^2} \\to \\infty$となり連続性が壊れる。共通の有界閉区間$[-R, R]$で台を縛ることで初めて、増大度に制限のないすべての$\\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$関数に連続線形汎関数を対応させられるのである（上の$\\psi$と$\\psi_0$のように孤立点での値の違いは区別しないため単射ではない）。

本書では学部の前提知識のみで完走できるよう、正則超関数に対応させる通常の関数を局所区分的連続関数$f \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$に限って定義する<!--mn:mn-24-1-->。

::: margin mn-24-1 | 標準的定義との対応 | 局所区分的連続関数$f \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$に限って定義する
大学院・専門書ではより一般に局所ルベーグ可積分関数$L^1_{\\mathrm{loc}}(\\mathbb{R})$の元が正則超関数として$\\mathcal{D}'(\\mathbb{R})$へ埋め込まれます。本書の扱いとの完全な橋渡しは<!--ch:appendix-->[巻末補遺](./appendix.md)<!--/ch-->（§A.2）にまとめています。
:::

<a id="def-24-1"></a>
> **定義 24.1（試験関数空間$\\mathcal{D}(\\mathbb{R})$、シュワルツ超関数$\\mathcal{D}'(\\mathbb{R})$、正則超関数と微分）**
> 1. **試験関数空間$\\mathcal{D}(\\mathbb{R})$**
>    $\\mathcal{D}(\\mathbb{R}) := C_c^\\infty(\\mathbb{R})$（台$\\operatorname{supp}(\\varphi) = \\overline{\\{x \\in \\mathbb{R} : \\varphi(x) \\ne 0\\}}$が有界閉集合である$C^\\infty$級関数全体の複素ベクトル空間）とおく。$\\mathcal{D}(\\mathbb{R})$内の関数列$(\\varphi_j)_{j \\ge 1}$が$\\varphi \\in \\mathcal{D}(\\mathbb{R})$に**$\\mathcal{D}(\\mathbb{R})$で収束する**（$\\varphi_j \\xrightarrow{\\mathcal{D}} \\varphi$）とは、次の2条件が同時に成り立つことをいう：
>    - ある有界閉区間$[-R, R]$が存在して、すべての$j \\ge 1$に対し$\\operatorname{supp}(\\varphi_j) \\subset [-R, R]$。
>    - すべての階数$k \\in \\mathbb{Z}_{\\ge 0}$に対して$\\lim_{j \\to \\infty} \\sup_{x \\in \\mathbb{R}} \\lvert \\varphi_j^{(k)}(x) - \\varphi^{(k)}(x)\\rvert = 0$。
> 2. **シュワルツ超関数空間$\\mathcal{D}'(\\mathbb{R})$**
>    線形汎関数$T \\colon \\mathcal{D}(\\mathbb{R}) \\to \\mathbb{C}$（$\\varphi \\mapsto \\langle T, \\varphi\\rangle$と記す）が連続である、すなわち$\\varphi_j \\xrightarrow{\\mathcal{D}} \\varphi$ならば必ず$\\lim_{j \\to \\infty}\\langle T, \\varphi_j\\rangle = \\langle T, \\varphi\\rangle$が成り立つとき、$T$を$\\mathbb{R}$上の**シュワルツ超関数**（Schwartz distribution）と呼び、その全体からなる複素ベクトル空間を$\\mathcal{D}'(\\mathbb{R})$と記す。また列$(T_n)_{n \\ge 1} \\subset \\mathcal{D}'(\\mathbb{R})$がすべての$\\varphi \\in \\mathcal{D}(\\mathbb{R})$に対し$\\lim_{n \\to \\infty}\\langle T_n, \\varphi\\rangle = \\langle T, \\varphi\\rangle$を満たすとき、$T_n \\to T$（$\\mathcal{D}'(\\mathbb{R})$における弱収束）という。
> 3. **正則超関数・ディラックのデルタ・ヘビサイド関数**
>    - 各$f \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$に対し$\\langle T_f, \\varphi\\rangle := \\int_{-\\infty}^\\infty f(x)\\varphi(x)\\,dx$で定まる$T_f \\in \\mathcal{D}'(\\mathbb{R})$を**正則超関数**と呼ぶ（$\\operatorname{supp}(\\varphi) \\subset [-R, R]$ゆえ積分は有限区間$[-R, R]$上のリーマン積分である。<!--ref:improper-integrals-fubini#def-18-1|第{n}章 定義 {n}.1-->[第18章 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref--> (1)の通り有界閉区間内の有限個の点での値の変更はリーマン積分を変えないため、任意の有界区間と有限個しか交わらない孤立点の集合上で$f \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$の値を変更しても同じ正則超関数$T_f$を与える）。
>    - 点$a \\in \\mathbb{R}$における**ディラックのデルタ**（Dirac delta）$\\delta_a \\in \\mathcal{D}'(\\mathbb{R})$を$\\langle \\delta_a, \\varphi\\rangle := \\varphi(a)$で定める。
>    - **ヘビサイド階段関数**（Heaviside step function）を$H(x) := 1\\ (x \\ge 0)$、$0\\ (x < 0)$で定める（$T_H \\in \\mathcal{D}'(\\mathbb{R})$）。
> 4. **超関数微分**
>    任意の$T \\in \\mathcal{D}'(\\mathbb{R})$と試験関数$\\varphi \\in \\mathcal{D}(\\mathbb{R})$に対し、その**超関数微分**$T'$（および$k$階導関数$T^{(k)}$）を
>
>    $$
>    \\begin{aligned}
>    \\langle T', \\varphi\\rangle &:= -\\langle T, \\varphi'\\rangle, \\\\
>    \\langle T^{(k)}, \\varphi\\rangle &:= (-1)^k \\langle T, \\varphi^{(k)}\\rangle
>    \\end{aligned}
>    $$
>
>    で定義する。

$T_f$や$\\delta_a$が本当に$\\mathcal{D}'(\\mathbb{R})$の連続条件を満たすか、そしてジャンプを持つ関数を超関数微分するとどうなるかを順に証明しよう。

<a id="thm-24-1"></a>
> **定理 24.1（超関数微分の基本性質・ジャンプ公式・素数階段の導関数）**
> 1. **基本超関数の連続性と微分の閉性**
>    任意の$f \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$と$a \\in \\mathbb{R}$に対し$T_f, \\delta_a \\in \\mathcal{D}'(\\mathbb{R})$である。また$T \\in \\mathcal{D}'(\\mathbb{R})$ならば$T' \\in \\mathcal{D}'(\\mathbb{R})$であり、$T_n \\to T$（$\\mathcal{D}'(\\mathbb{R})$）ならばすべての$k \\ge 1$で$T_n^{(k)} \\to T^{(k)}$（$\\mathcal{D}'(\\mathbb{R})$）が成り立つ。
> 2. **$H' = \\delta_0$と区分的$C^1$関数のジャンプ公式**
>    ヘビサイド関数に対して$T_H' = \\delta_0$が成り立つ。より一般に、$\\mathbb{R}$上の離散点集合（任意の有界区間と有限個しか交わらない点集合）$A = \\{a_j\\}_{j \\in J}$を除いて$C^1$級であり、各例外点$a_j \\in A$（跳び点だけでなく微分不可能な折れ目も含む）で有限な左右極限$f(a_j\\pm)$と導関数の左右極限$f'(a_j\\pm)$が存在する関数$f$を考える。通常の導関数$f'$を各$a_j \\in A$で任意の有限値（たとえば$0$）で補完して$f' \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$と定めると（補完値の選び方は$T_{f'}$に影響しない）、跳び量$\\Delta f(a_j) := f(a_j+) - f(a_j-)$を用いて
>
>    $$
>    T_f' = T_{f'} + \\sum_{j \\in J} \\Delta f(a_j)\\,\\delta_{a_j}
>    $$
>
>    が$\\mathcal{D}'(\\mathbb{R})$において成り立つ（任意の$\\varphi \\in \\mathcal{D}(\\mathbb{R})$に当てると$\\operatorname{supp}(\\varphi)$内の有限和のみが残る）。
> 3. **チェビシェフ階段の微分公式**
>    $x \\le 0$で$\\psi(x) := 0$と延長したチェビシェフ関数$T_\\psi \\in \\mathcal{D}'(\\mathbb{R})$に対し、$\\mathcal{D}'(\\mathbb{R})$において
>
>    $$
>    T_\\psi' = \\sum_{n = 2}^{\\infty} \\Lambda(n)\\,\\delta_n
>    $$
>
>    が成り立つ（すなわちすべての$\\varphi \\in \\mathcal{D}(\\mathbb{R})$について$\\langle T_\\psi', \\varphi\\rangle = \\sum_{n=2}^\\infty \\Lambda(n)\\varphi(n)$）。
> 4. **軟化子によるデルタ関数の近似**
>    <!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref--> (2)の対称軟化子$\\rho_\\varepsilon \\in \\mathcal{D}(\\mathbb{R})$に対し、$\\varepsilon \\to 0+$のとき$T_{\\rho_\\varepsilon} \\to \\delta_0$（$\\mathcal{D}'(\\mathbb{R})$）が成り立つ。

**証明.** **(1)** $\\varphi_m \\xrightarrow{\\mathcal{D}} \\varphi$ならば共通の$[-R, R]$内に台が収まり$\\sup\\lvert\\varphi_m - \\varphi\\rvert \\to 0$ゆえ、$\\lvert\\langle T_f, \\varphi_m\\rangle - \\langle T_f, \\varphi\\rangle\\rvert \\le \\sup\\lvert\\varphi_m - \\varphi\\rvert \\int_{-R}^R \\lvert f(x)\\rvert\\,dx \\to 0$（$f \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$より有限値）かつ$\\lvert\\langle \\delta_a, \\varphi_m\\rangle - \\langle \\delta_a, \\varphi\\rangle\\rvert = \\lvert\\varphi_m(a) - \\varphi(a)\\rvert \\to 0$。また$\\varphi_m \\xrightarrow{\\mathcal{D}} \\varphi$ならば定義より$\\varphi_m' \\xrightarrow{\\mathcal{D}} \\varphi'$であるから、$\\langle T', \\varphi_m\\rangle = -\\langle T, \\varphi_m'\\rangle \\to -\\langle T, \\varphi'\\rangle = \\langle T', \\varphi\\rangle$より$T' \\in \\mathcal{D}'(\\mathbb{R})$。極限交換も$\\langle T_n^{(k)}, \\varphi\\rangle = (-1)^k\\langle T_n, \\varphi^{(k)}\\rangle \\to (-1)^k\\langle T, \\varphi^{(k)}\\rangle = \\langle T^{(k)}, \\varphi\\rangle$で直ちに従う。

**(2)** まず任意の$\\varphi \\in \\mathcal{D}(\\mathbb{R})$は台が$[-R, R]$に含まれるため$\\varphi(\\pm R) = 0$である。微分積分学の基本定理より

$$
\\begin{aligned}
\\langle T_H', \\varphi\\rangle
&= -\\int_{-\\infty}^{\\infty} H(x)\\varphi'(x)\\,dx \\\\
&= -\\int_0^R \\varphi'(x)\\,dx \\\\
&= -\\bigl(\\varphi(R) - \\varphi(0)\\bigr) \\\\
&= \\varphi(0) \\\\
&= \\langle \\delta_0, \\varphi\\rangle
\\end{aligned}
$$

ゆえ$T_H' = \\delta_0$。一般の区分的$C^1$関数$f$に対しては、$[-R, R]$に含まれるすべての例外点$A \\cap [-R, R]$（跳び点だけでなく折れ目も含む）に端点$-R, R$を付け加えた点集合を小さい順に$b_0 = -R < b_1 < \\cdots < b_M = R$と並べる。各開区間$(b_{r-1}, b_r)$上で$f$は$C^1$級であり、$f$と$f'$はともに両端点まで連続延長可能ゆえ、各小区間で部分積分を行って足し上げると、$\\varphi(\\pm R) = 0$より境界端が消え、

$$
\\begin{aligned}
\\langle T_f', \\varphi\\rangle
&= -\\sum_{r = 1}^{M} \\int_{b_{r - 1}}^{b_r} f(x)\\varphi'(x)\\,dx \\\\
&= \\sum_{r = 1}^{M} \\bigl(f(b_{r-1}+)\\varphi(b_{r-1}) - f(b_r-)\\varphi(b_r)\\bigr) \\\\
&\\quad + \\sum_{r = 1}^{M} \\int_{b_{r - 1}}^{b_r} f'(x)\\varphi(x)\\,dx \\\\
&= \\int_{-R}^{R} f'(x)\\varphi(x)\\,dx \\\\
&\\quad + \\sum_{r = 1}^{M - 1} \\bigl(f(b_r+) - f(b_r-)\\bigr)\\varphi(b_r) \\\\
&= \\langle T_{f'}, \\varphi\\rangle + \\sum_{j \\in J} \\Delta f(a_j)\\,\\langle \\delta_{a_j}, \\varphi\\rangle
\\end{aligned}
$$

を得る（ここで$f'$は各$a_j \\in A$で有限値に補完して$f' \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$としており、連続な折れ目$b_r$では$f(b_r+) - f(b_r-) = 0$、また$a_j \\notin (-R, R)$では$\\varphi(a_j) = 0$となる。和が$\\varphi$の台上で有限和となるため$\\sum_{j \\in J}\\Delta f(a_j)\\delta_{a_j}$は$\\mathcal{D}'(\\mathbb{R})$の元を定め、$T_f' - T_{f'}$に一致する）。

**(3)** $\\psi(x) = \\sum_{n \\le x}\\Lambda(n)$は例外点$A = \\{n \\in \\mathbb{Z} : n \\ge 2\\}$を除いた各開区間で定数（ゆえに通常の導関数は各$n \\ge 2$で$0$と補完すれば$\\psi' \\equiv 0$、$T_{\\psi'} = 0$）であり、$a_n = n\\ (n \\ge 2)$における跳び量は$\\Delta\\psi(n) = \\psi(n+) - \\psi(n-) = \\Lambda(n)$である。よって(2)を適用すれば$T_\\psi' = \\sum_{n = 2}^\\infty \\Lambda(n)\\delta_n$が$\\mathcal{D}'(\\mathbb{R})$で従う。

**(4)** $\\varphi \\in \\mathcal{D}(\\mathbb{R})$と$\\eta > 0$をとる。$\\varphi$の原点での連続性よりある$\\delta > 0$で$\\lvert x\\rvert \\le \\delta \\implies \\lvert\\varphi(x) - \\varphi(0)\\rvert < \\eta$。$\\rho_\\varepsilon \\ge 0$かつ$\\operatorname{supp}(\\rho_\\varepsilon) \\subset [-\\varepsilon, \\varepsilon],\\ \\int_{-\\varepsilon}^\\varepsilon \\rho_\\varepsilon(x)\\,dx = 1$より、$0 < \\varepsilon \\le \\delta$で

$$
\\begin{aligned}
\\bigl\\lvert \\langle T_{\\rho_\\varepsilon}, \\varphi\\rangle - \\langle \\delta_0, \\varphi\\rangle\\bigr\\rvert
&= \\left\\lvert \\int_{-\\varepsilon}^{\\varepsilon} \\bigl(\\varphi(x) - \\varphi(0)\\bigr)\\rho_\\varepsilon(x)\\,dx\\right\\rvert \\\\
&\\le \\eta \\int_{-\\varepsilon}^{\\varepsilon} \\rho_\\varepsilon(x)\\,dx \\\\
&= \\eta
\\end{aligned}
$$

となるため$T_{\\rho_\\varepsilon} \\to \\delta_0$（$\\mathcal{D}'(\\mathbb{R})$）が成り立つ。$\\blacksquare$

---

<a id="sec-24-2"></a>
## §24.2 緩増加超関数$\\mathcal{S}'(\\mathbb{R})$と超関数フーリエ変換

::: prereq
### シュワルツ空間$\\mathcal{S}(\\mathbb{R})$と半ノルム | <!--ref:improper-schwartz#def-19-1|第{n}章 §{n}.1 定義 {n}.1-->[第19章 §19.1 定義 19.1](./ch19-improper-integrals-and-schwartz-space.md#def-19-1)<!--/ref-->・<!--ref:improper-schwartz#thm-19-1|定理 {n}.1-->[定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref-->
半ノルム$\\|\\varphi\\|_{m, k} = \\sup_{x \\in \\mathbb{R}}\\lvert x^m\\varphi^{(k)}(x)\\rvert$と微分・多項式乗算・フーリエ変換の不変性。
### フーリエ変換と反転公式 | <!--ref:fourier#thm-20-1|第{n}章 §{n}.2 定理 {n}.1-->[第20章 §20.2 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->
$\\mathcal{S}(\\mathbb{R})$上のフーリエ同型・乗算公式・反転公式$\\mathcal{F}^2\\varphi(x) = \\varphi(-x)$。
### 滑らかな階段関数 | <!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 §{n}.1 補題 {n}.1-->[第23章 §23.1 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->
滑らかな階段関数$S \\in C^\\infty(\\mathbb{R})$の構成。
### シュワルツ超関数$\\mathcal{D}'(\\mathbb{R})$ | <!--ref:distributions-weil#def-24-1|§{n}.1 定義 {n}.1-->[§24.1 定義 24.1](#def-24-1)<!--/ref-->
試験関数空間$\\mathcal{D}(\\mathbb{R})$と超関数空間$\\mathcal{D}'(\\mathbb{R})$の定義。
:::

$\\mathcal{D}'(\\mathbb{R})$はあらゆる局所区分的連続関数を収容できるほど広い空間だが、フーリエ変換は非零の試験関数$\\varphi \\in \\mathcal{D}(\\mathbb{R})$をコンパクト台に閉じ込められない——$\\operatorname{supp}(\\varphi) \\subset [-R, R]$がコンパクトであるため$z \\mapsto \\int_{-R}^R \\varphi(x)e^{-2\\pi i x z}\\,dx$は<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->により$\\mathbb{C}$全体へ正則延長される整関数であり、もし$\\widehat{\\varphi}$もコンパクト台を持てば台の外部の実区間からその零点集合が実軸上に集積点を持ち、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）で$\\widehat{\\varphi} \\equiv 0$、さらにフーリエ反転公式（<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->）から元の$\\varphi$自身も恒等的に$0$と分かるからである。したがって$\\mathcal{D}'(\\mathbb{R})$の上では直接フーリエ変換を定義できず、フーリエ変換で完全に閉じているシュワルツ空間$\\mathcal{S}(\\mathbb{R})$を試験関数に採用する必要がある。

試験関数を$\\mathcal{D}(\\mathbb{R})$から$\\mathcal{S}(\\mathbb{R})$へ広げると何が得られ、代わりに何が失われるかを、2つの例で見比べておこう。たとえばガウス関数$\\varphi(x) = e^{-\\pi x^2} \\in \\mathcal{S}(\\mathbb{R})$にはすべての整数点にわたる和$\\sum_{n\\in\\mathbb{Z}}\\varphi(n)$を当てることができ、$\\lvert\\varphi(n)\\rvert \\le \\bigl(\\sup_{x\\in\\mathbb{R}}(1 + \\lvert x\\rvert)^2\\lvert\\varphi(x)\\rvert\\bigr)(1 + \\lvert n\\rvert)^{-2}$より絶対収束する。一方、$f(u) = e^u$や$e^{u^2}$のように指数関数以上に速く増大する関数に$\\mathcal{S}(\\mathbb{R})$の関数を掛けても積分は必ずしも収束しない。そこで半ノルム$\\|\\varphi\\|_{m, k} = \\sup_{x \\in \\mathbb{R}}\\lvert x^m\\varphi^{(k)}(x)\\rvert$において、**$m$で無限遠での多項式減衰の次数を、$k$で導関数の階数を**同時に測ることで、多項式増大以下の超関数（緩増加超関数）と微分・フーリエ変換の連続性を精密に統制する。

<a id="def-24-2"></a>
> **定義 24.2（緩増加超関数$\\mathcal{S}'(\\mathbb{R})$と超関数フーリエ変換）**
> 1. **$\\mathcal{S}(\\mathbb{R})$の収束・重み付き半ノルム$p_{m, k}$・緩増加超関数空間$\\mathcal{S}'(\\mathbb{R})$**
>    シュワルツ空間$\\mathcal{S}(\\mathbb{R})$（<!--ref:improper-schwartz#def-19-1|第{n}章 定義 {n}.1-->[第19章 定義 19.1](./ch19-improper-integrals-and-schwartz-space.md#def-19-1)<!--/ref-->）の半ノルム$\\|\\varphi\\|_{m, k} = \\sup_{x \\in \\mathbb{R}}\\lvert x^m\\varphi^{(k)}(x)\\rvert$に加え、各$m, k \\in \\mathbb{Z}_{\\ge 0}$に対して重み付き半ノルム
>
>    $$
>    p_{m, k}(\\varphi) := \\sup_{x \\in \\mathbb{R}} (1 + \\lvert x\\rvert)^m \\bigl\\lvert\\varphi^{(k)}(x)\\bigr\\rvert
>    $$
>
>    を定める。$\\mathcal{S}(\\mathbb{R})$の列$(\\varphi_j)_{j \\ge 1}$が$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に**$\\mathcal{S}(\\mathbb{R})$で収束する**（$\\varphi_j \\xrightarrow{\\mathcal{S}} \\varphi$）とは、すべての$m, k \\in \\mathbb{Z}_{\\ge 0}$に対して$\\|\\varphi_j - \\varphi\\|_{m, k} \\to 0$（$j \\to \\infty$）が成り立つことをいう（直後に示す通り、これはすべての$m, k \\in \\mathbb{Z}_{\\ge 0}$で$p_{m, k}(\\varphi_j - \\varphi) \\to 0$と同値である）。
>    線形汎関数$T \\colon \\mathcal{S}(\\mathbb{R}) \\to \\mathbb{C}$が$\\varphi_j \\xrightarrow{\\mathcal{S}} \\varphi \\implies \\langle T, \\varphi_j\\rangle \\to \\langle T, \\varphi\\rangle$を満たすとき、$T$を**緩増加超関数**（tempered distribution）と呼び、その全体を$\\mathcal{S}'(\\mathbb{R})$と記す。
> 2. **$\\mathcal{D}'(\\mathbb{R})$への埋め込み**
>    任意の$\\varphi_j \\xrightarrow{\\mathcal{D}} \\varphi$は$\\varphi_j \\xrightarrow{\\mathcal{S}} \\varphi$を導くため、$T \\in \\mathcal{S}'(\\mathbb{R})$の$\\mathcal{D}(\\mathbb{R})$への制限は$\\mathcal{D}'(\\mathbb{R})$に属し、この制限写像$\\mathcal{S}'(\\mathbb{R}) \\hookrightarrow \\mathcal{D}'(\\mathbb{R})$は単射である。
> 3. **多項式乗算・超関数フーリエ変換・ディラックの櫛**
>    $T \\in \\mathcal{S}'(\\mathbb{R})$に対し、多項式乗算$yT \\in \\mathcal{S}'(\\mathbb{R})$を$\\langle yT, \\varphi\\rangle := \\langle T, y\\varphi(y)\\rangle$で定める。また$T$の**フーリエ変換**$\\widehat{T} = \\mathcal{F}T \\in \\mathcal{S}'(\\mathbb{R})$（および逆変換$\\mathcal{F}^{-1}T$）を、<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref--> (1)の乗算公式と整合するよう任意の$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に対し
>
>    $$
>    \\begin{aligned}
>    \\langle \\widehat{T}, \\varphi\\rangle &:= \\langle T, \\widehat{\\varphi}\\rangle, \\\\
>    \\langle \\mathcal{F}^{-1}T, \\varphi\\rangle &:= \\langle T, \\mathcal{F}^{-1}\\varphi\\rangle
>    \\end{aligned}
>    $$
>
>    と定める。さらにすべての整数点に重み$1$のデルタ関数を並べた**ディラックの櫛**（Dirac comb）を$\\Delta_{\\mathbb{Z}} := \\sum_{n \\in \\mathbb{Z}} \\delta_n$（すなわち$\\langle \\Delta_{\\mathbb{Z}}, \\varphi\\rangle := \\sum_{n \\in \\mathbb{Z}} \\varphi(n)$）で定義する。

<!--ref:distributions-weil#def-24-2|定義 {n}.2-->[定義 24.2](#def-24-2)<!--/ref-->で述べた2つの基礎事実（重み付き半ノルム$p_{m, k}$の同値性と制限写像$\\mathcal{S}'(\\mathbb{R}) \\hookrightarrow \\mathcal{D}'(\\mathbb{R})$の単射性）をここで確かめておこう。

まず任意の$m, k \\in \\mathbb{Z}_{\\ge 0}$と$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に対して、$\\lvert x\\rvert^m \\le (1 + \\lvert x\\rvert)^m$より$\\|\\varphi\\|_{m, k} \\le p_{m, k}(\\varphi)$である。逆に二項定理$(1 + \\lvert x\\rvert)^m = \\sum_{r = 0}^{m}\\binom{m}{r}\\lvert x\\rvert^r$を適用すれば

$$
\\begin{aligned}
p_{m, k}(\\varphi)
&= \\sup_{x \\in \\mathbb{R}}\\sum_{r = 0}^{m}\\binom{m}{r}\\bigl\\lvert x^r\\varphi^{(k)}(x)\\bigr\\rvert \\\\
&\\le \\sum_{r = 0}^{m}\\binom{m}{r}\\|\\varphi\\|_{r, k}
\\end{aligned}
$$

が成り立つ。ゆえに「すべての$m, k \\in \\mathbb{Z}_{\\ge 0}$で$\\|\\varphi_j - \\varphi\\|_{m, k} \\to 0$」と「すべての$m, k \\in \\mathbb{Z}_{\\ge 0}$で$p_{m, k}(\\varphi_j - \\varphi) \\to 0$」は完全に同値であり、以後の評価では扱いやすい$p_{m, k}$を自由に使える。

次に制限写像$\\mathcal{S}'(\\mathbb{R}) \\hookrightarrow \\mathcal{D}'(\\mathbb{R})$の定義可能性と単射性を示す。$\\varphi_j \\xrightarrow{\\mathcal{D}} \\varphi$ならば共通の台$[-R, R]$上で$\\|\\varphi_j - \\varphi\\|_{m, k} \\le R^m \\sup_{x \\in \\mathbb{R}}\\lvert\\varphi_j^{(k)}(x) - \\varphi^{(k)}(x)\\rvert \\to 0$ゆえ$\\varphi_j \\xrightarrow{\\mathcal{S}} \\varphi$であり、$T \\in \\mathcal{S}'(\\mathbb{R})$の制限は$\\mathcal{D}'(\\mathbb{R})$に属する。単射性を示すため、<!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref--> (3)の滑らかな階段関数$S \\in C^\\infty(\\mathbb{R})$（$t \\le 0$で$0$、$t \\ge 1$で$1$、$0 \\le S \\le 1$）から切断関数

$$
\\begin{aligned}
\\chi(x) &:= S(x + 2)S(2 - x), \\\\
\\chi_R(x) &:= \\chi\\!\\left(\\frac{x}{R}\\right) \\qquad (R \\ge 1)
\\end{aligned}
$$

を構成する。$\\chi \\in \\mathcal{D}(\\mathbb{R})$は$0 \\le \\chi \\le 1$、$\\operatorname{supp}(\\chi) \\subset [-2, 2]$、$[-1, 1]$上で$\\chi \\equiv 1$を満たすため、$\\chi_R \\in \\mathcal{D}(\\mathbb{R})$は$[-R, R]$上で$1$、$\\lvert x\\rvert \\ge 2R$で$0$であり、各$j \\in \\mathbb{Z}_{\\ge 0}$に対し定数$M_j := \\sup_{y \\in \\mathbb{R}}\\lvert\\chi^{(j)}(y)\\rvert < \\infty$を用いて$\\lvert\\chi_R^{(j)}(x)\\rvert = R^{-j}\\lvert\\chi^{(j)}(x/R)\\rvert \\le M_j R^{-j}$が成り立つ。いま任意の$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に対して$\\varphi_R := \\chi_R\\varphi \\in \\mathcal{D}(\\mathbb{R})$および$\\psi_R := \\varphi - \\varphi_R = (1 - \\chi_R)\\varphi$とおく。$\\lvert x\\rvert \\le R$上では$\\psi_R$が恒等的に$0$ゆえ$\\psi_R^{(k)}(x) = 0$であり、$\\lvert x\\rvert \\ge R$上ではライプニッツ則より

$$
\\begin{aligned}
\\psi_R^{(k)}(x)
&= \\bigl(1 - \\chi_R(x)\\bigr)\\varphi^{(k)}(x) \\\\
&\\quad - \\sum_{j = 1}^{k}\\binom{k}{j}\\chi_R^{(j)}(x)\\,\\varphi^{(k - j)}(x)
\\end{aligned}
$$

となる。$\\lvert x\\rvert \\ge R \\ge 1$では$\\lvert 1 - \\chi_R(x)\\rvert \\le 1 \\le \\frac{\\lvert x\\rvert}{R}$かつ$R^{-j} \\le R^{-1}$（$j \\ge 1$）が成り立つため、次数が$1$高い半ノルム$\\|\\varphi\\|_{m + 1, k}$を用いて

$$
\\begin{aligned}
\\bigl\\lvert x^m\\psi_R^{(k)}(x)\\bigr\\rvert
&\\le \\frac{1}{R}\\bigl\\lvert x^{m + 1}\\varphi^{(k)}(x)\\bigr\\rvert \\\\
&\\quad + \\sum_{j = 1}^{k}\\binom{k}{j}\\frac{M_j}{R^j}\\bigl\\lvert x^m\\varphi^{(k - j)}(x)\\bigr\\rvert \\\\
&\\le \\frac{1}{R}\\left(\\|\\varphi\\|_{m + 1, k} + \\sum_{j = 1}^{k}\\binom{k}{j}M_j\\|\\varphi\\|_{m, k - j}\\right)
\\end{aligned}
$$

を得る。よってすべての$m, k \\in \\mathbb{Z}_{\\ge 0}$で$\\|\\varphi_R - \\varphi\\|_{m, k} = O_{m, k, \\varphi}(1/R) \\xrightarrow{R \\to \\infty} 0$、すなわち列$\\varphi_n = \\chi_n\\varphi \\in \\mathcal{D}(\\mathbb{R})$（$n \\in \\mathbb{N}$）は$\\mathcal{S}(\\mathbb{R})$において$\\varphi$に収束する。したがって$T_1, T_2 \\in \\mathcal{S}'(\\mathbb{R})$が$\\mathcal{D}(\\mathbb{R})$上で一致すれば、任意の$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に対し$\\langle T_1, \\varphi\\rangle = \\lim_{n \\to \\infty}\\langle T_1, \\chi_n\\varphi\\rangle = \\lim_{n \\to \\infty}\\langle T_2, \\chi_n\\varphi\\rangle = \\langle T_2, \\varphi\\rangle$ゆえ$T_1 = T_2$となり、制限写像$\\mathcal{S}'(\\mathbb{R}) \\hookrightarrow \\mathcal{D}'(\\mathbb{R})$は単射である<!--mn:mn-24-2-->。

::: margin mn-24-2 | 制限は一意に決まる | 制限写像$\\mathcal{S}'(\\mathbb{R}) \\hookrightarrow \\mathcal{D}'(\\mathbb{R})$は単射である
切断関数を$\\chi_R(x) = \\chi(x/R)$と幅$R$に比例して引き伸ばすことで、導関数が$R^{-j}$の速さで小さくなります。このおかげでライプニッツ展開の交差項もすべて$O(1/R)$で消え、任意の$T \\in \\mathcal{S}'(\\mathbb{R})$が$\\mathcal{D}(\\mathbb{R})$上の値だけで一意に決まることが直ちに従います。
:::

---

<a id="sec-24-3"></a>
## §24.3 素数階段の緩増加性とディラックの櫛の自己双対性

::: prereq
### チェビシェフの不等式 | <!--ref:prime-map#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->
$x \\ge 2$における上下界$\\frac{\\log 2}{4}x \\le \\psi(x) \\le (4\\log 2 + 2)x$。
### シュワルツ空間の半ノルム評価とフーリエ反転 | <!--ref:improper-schwartz#thm-19-1|第{n}章 §{n}.1 定理 {n}.1-->[第19章 §19.1 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref-->・<!--ref:fourier#thm-20-1|第{n}章 §{n}.2 定理 {n}.1-->[第20章 §20.2 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->
フーリエ像の半ノルム評価、微分・多項式乗算公式、および反転関係$\\mathcal{F}^{-1}\\varphi(x) = \\widehat{\\varphi}(-x)$。
### ポアソン和公式 | <!--ref:poisson-theta#thm-21-2|第{n}章 §{n}.2 定理 {n}.2-->[第21章 §21.2 定理 21.2](./ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref-->
$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に対する$\\sum_{n\\in\\mathbb{Z}}\\varphi(n) = \\sum_{n\\in\\mathbb{Z}}\\widehat{\\varphi}(n)$。
### 対称バンプ関数と単位元軟化子 | <!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 §{n}.1 補題 {n}.1-->[第23章 §23.1 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->
対称バンプ関数$\\rho \\in \\mathcal{D}(\\mathbb{R})$の存在と台$[-1, 1]$。
### 超関数微分と緩増加超関数 | <!--ref:distributions-weil#thm-24-1|§{n}.1 定理 {n}.1-->[§24.1 定理 24.1](#thm-24-1)<!--/ref-->・<!--ref:distributions-weil#def-24-2|§{n}.2 定義 {n}.2-->[§24.2 定義 24.2](#def-24-2)<!--/ref-->
素数階段の微分$T_\\psi'$、多項式乗算$yT$、$\\widehat{T}$、およびディラックの櫛$\\Delta_{\\mathbb{Z}}$。
:::

<a id="thm-24-2"></a>
> **定理 24.2（$\\mathcal{S}'(\\mathbb{R})$の基本演算・素数階段の緩増加性・ディラックの櫛の自己双対性）**
> 1. **多項式増大関数の埋め込みと$\\mathcal{S}'(\\mathbb{R})$の閉性**
>    $f \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$がある非負整数$M \\in \\mathbb{Z}_{\\ge 0}$と定数$C > 0$に対して多項式増大条件$\\lvert f(x)\\rvert \\le C(1 + \\lvert x\\rvert)^M$（$\\forall x \\in \\mathbb{R}$）を満たすならば、$T_f \\in \\mathcal{S}'(\\mathbb{R})$であり、$\\lvert\\langle T_f, \\varphi\\rangle\\rvert \\le C'\\,p_{M + 2, 0}(\\varphi)$が成り立つ。また任意の$T \\in \\mathcal{S}'(\\mathbb{R})$に対して$T' \\in \\mathcal{S}'(\\mathbb{R})$、$yT \\in \\mathcal{S}'(\\mathbb{R})$、$\\widehat{T} \\in \\mathcal{S}'(\\mathbb{R})$、$\\mathcal{F}^{-1}T \\in \\mathcal{S}'(\\mathbb{R})$が成り立ち、反転等式$\\mathcal{F}^{-1}\\widehat{T} = \\widehat{\\mathcal{F}^{-1}T} = T$および微分公式$\\widehat{T'} = 2\\pi i y\\,\\widehat{T}$、$\\widehat{\\delta_a} = T_{e^{-2\\pi i a y}}$（特に$\\widehat{\\delta_0} = T_1,\\ \\widehat{T_1} = \\delta_0$）が成り立つ。
> 2. **素数階段$T_\\psi$と$T_\\psi'$の緩増加性（加法座標と対数座標の違い）**
>    通常の座標$x \\in \\mathbb{R}$において、チェビシェフ関数$\\psi$の正則超関数$T_\\psi$およびその超関数微分$T_\\psi' = \\sum_{n = 2}^\\infty \\Lambda(n)\\delta_n$はともに$\\mathcal{S}'(\\mathbb{R})$に属する。一方、対数座標$u = \\log x$における生の階段$\\psi(e^u)$は$u \\to +\\infty$で$\\psi(e^u) \\asymp e^u$と指数増大するため、正則超関数$T_{\\psi(e^u)} \\in \\mathcal{D}'(\\mathbb{R})$は$\\mathcal{S}'(\\mathbb{R})$に属さない。
> 3. **ディラックの櫛と超関数ポアソン和公式**
>    $\\Delta_{\\mathbb{Z}} = \\sum_{n \\in \\mathbb{Z}} \\delta_n \\in \\mathcal{S}'(\\mathbb{R})$であり、ディラックの櫛は超関数フーリエ変換のもとで自己双対
>
>    $$
>    \\widehat{\\Delta_{\\mathbb{Z}}} = \\Delta_{\\mathbb{Z}}
>    $$
>
>    を満たす。

**証明.** **(1)** 非負整数$M \\in \\mathbb{Z}_{\\ge 0}$に対し$\\lvert f(x)\\rvert \\le C(1 + \\lvert x\\rvert)^M$とすると、任意の$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に対して$(1 + \\lvert x\\rvert)^2 \\ge 1 + x^2$より$\\lvert f(x)\\varphi(x)\\rvert \\le C\\,p_{M + 2, 0}(\\varphi)(1 + \\lvert x\\rvert)^{-2} \\le C\\,p_{M + 2, 0}(\\varphi)(1 + x^2)^{-1}$となる。よって積分$\\langle T_f, \\varphi\\rangle = \\int_{-\\infty}^\\infty f(x)\\varphi(x)\\,dx$は絶対収束し、$\\lvert\\langle T_f, \\varphi\\rangle\\rvert \\le C\\pi\\,p_{M + 2, 0}(\\varphi)$。$\\varphi_j \\xrightarrow{\\mathcal{S}} \\varphi$ならば$p_{M + 2, 0}(\\varphi_j - \\varphi) \\to 0$ゆえ$\\langle T_f, \\varphi_j\\rangle \\to \\langle T_f, \\varphi\\rangle$となり、$T_f \\in \\mathcal{S}'(\\mathbb{R})$である。

次に$\\mathcal{S}(\\mathbb{R})$上の各作用素の連続性を確認する。微分$\\varphi \\mapsto \\varphi'$は$\\|\\varphi'\\|_{m, k} = \\|\\varphi\\|_{m, k + 1}$より連続であり、乗算$\\varphi \\mapsto y\\varphi(y)$も$(y\\varphi)^{(k)}(y) = y\\varphi^{(k)}(y) + k\\varphi^{(k - 1)}(y)$（$k \\ge 1$）より$\\|y\\varphi\\|_{m, 0} = \\|\\varphi\\|_{m + 1, 0}$、$\\|y\\varphi\\|_{m, k} \\le \\|\\varphi\\|_{m + 1, k} + k\\|\\varphi\\|_{m, k - 1}$（$k \\ge 1$）ゆえ$\\mathcal{S}(\\mathbb{R})$上連続である。同様に<!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref--> (3)の半ノルム評価（$\\|\\widehat{\\varphi}\\|_{k, m} \\le (2\\pi)^{m - k}\\pi(\\|x^m\\varphi\\|_{0, k} + \\|x^m\\varphi\\|_{2, k})$をライプニッツ則で有限個の$\\|\\varphi\\|_{p, q}$で抑えたもの）と<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref--> (3)の反転関係$\\mathcal{F}^{-1}\\varphi(x) = \\widehat{\\varphi}(-x)$により、$\\varphi \\mapsto \\widehat{\\varphi}$と$\\varphi \\mapsto \\mathcal{F}^{-1}\\varphi$も$\\mathcal{S}(\\mathbb{R})$の連続線形写像である。よって$T', yT, \\widehat{T}, \\mathcal{F}^{-1}T \\in \\mathcal{S}'(\\mathbb{R})$が成り立つ。

反転等式は任意の$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に対して

$$
\\begin{aligned}
\\langle \\mathcal{F}^{-1}\\widehat{T}, \\varphi\\rangle
&= \\langle \\widehat{T}, \\mathcal{F}^{-1}\\varphi\\rangle \\\\
&= \\langle T, \\mathcal{F}\\mathcal{F}^{-1}\\varphi\\rangle \\\\
&= \\langle T, \\varphi\\rangle
\\end{aligned}
$$

より$\\mathcal{F}^{-1}\\widehat{T} = T$、同様に$\\langle \\widehat{\\mathcal{F}^{-1}T}, \\varphi\\rangle = \\langle T, \\mathcal{F}^{-1}\\widehat{\\varphi}\\rangle = \\langle T, \\varphi\\rangle$より$\\widehat{\\mathcal{F}^{-1}T} = T$である。微分公式は、$yT$の定義と<!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref--> (2)（$m = 1$：$(\\widehat{\\varphi})' = \\mathcal{F}(-2\\pi i y\\,\\varphi)$、すなわち$-(\\widehat{\\varphi})' = \\mathcal{F}(2\\pi i y\\,\\varphi)$）より

$$
\\begin{aligned}
\\langle \\widehat{T'}, \\varphi\\rangle
&= \\langle T', \\widehat{\\varphi}\\rangle \\\\
&= -\\langle T, (\\widehat{\\varphi})'\\rangle \\\\
&= \\langle T, \\mathcal{F}(2\\pi i y\\,\\varphi)\\rangle \\\\
&= \\langle \\widehat{T}, 2\\pi i y\\,\\varphi\\rangle \\\\
&= \\langle 2\\pi i y\\,\\widehat{T}, \\varphi\\rangle
\\end{aligned}
$$

となるため$\\widehat{T'} = 2\\pi i y\\,\\widehat{T}$が従う。また$\\langle \\widehat{\\delta_a}, \\varphi\\rangle = \\langle \\delta_a, \\widehat{\\varphi}\\rangle = \\widehat{\\varphi}(a) = \\int_{-\\infty}^\\infty e^{-2\\pi i a y}\\varphi(y)\\,dy = \\langle T_{e^{-2\\pi i a y}}, \\varphi\\rangle$より$\\widehat{\\delta_a} = T_{e^{-2\\pi i a y}}$であり、$a = 0$で$\\widehat{\\delta_0} = T_1$、反転して$\\widehat{T_1} = \\widehat{\\widehat{\\delta_0}} = \\delta_0$（$\\mathcal{F}^2\\varphi(0) = \\varphi(0)$による）を得る。

**(2)** <!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->（チェビシェフの不等式）により、すべての$x \\in \\mathbb{R}$で$0 \\le \\psi(x) \\le (4\\log 2 + 2)(1 + \\lvert x\\rvert)$（$M = 1$の多項式増大）が成り立つため、(1)から$T_\\psi \\in \\mathcal{S}'(\\mathbb{R})$、したがってその超関数微分$T_\\psi' \\in \\mathcal{S}'(\\mathbb{R})$が従う（実際$\\lvert\\sum_{n=2}^\\infty \\Lambda(n)\\varphi(n)\\rvert \\le p_{3, 0}(\\varphi)\\sum_{n=2}^\\infty \\frac{\\log n}{(1 + n)^3} < \\infty$からも直接確かめられる）。

一方、対数座標における$T_{\\psi(e^u)} \\in \\mathcal{D}'(\\mathbb{R})$は$\\mathcal{S}'(\\mathbb{R})$の元へ延長できないことを証明しよう。<!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref--> (2)の対称バンプ関数$\\rho \\in \\mathcal{D}(\\mathbb{R})$（$\\rho \\ge 0$、$\\operatorname{supp}(\\rho) = [-1, 1]$、$\\int_{-1}^1 \\rho(v)\\,dv = 1$）を用いて、各整数$j \\ge 2$に対し

$$
\\varphi_j(u) := e^{-j}\\rho(u - j) \\in \\mathcal{D}(\\mathbb{R}) \\subset \\mathcal{S}(\\mathbb{R})
$$

とおく。$\\operatorname{supp}(\\varphi_j) = [j - 1, j + 1]$上では$\\lvert u\\rvert \\le j + 1$ゆえ、任意の$m, k \\in \\mathbb{Z}_{\\ge 0}$に対し

$$
\\begin{aligned}
\\|\\varphi_j\\|_{m, k}
&\\le (j + 1)^m e^{-j}\\sup_{v \\in [-1, 1]}\\bigl\\lvert\\rho^{(k)}(v)\\bigr\\rvert \\\\
&\\xrightarrow{j \\to \\infty} 0
\\end{aligned}
$$

となり、列$(\\varphi_j)_{j \\ge 2}$は$\\mathcal{S}(\\mathbb{R})$において$0$に収束する。他方、$u \\in [j - 1, j + 1]$（$j \\ge 2$）では$e^u \\ge e^{j - 1} \\ge e > 2$ゆえ、<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->の下界$\\psi(x) \\ge \\frac{\\log 2}{4}x$により$\\psi(e^u) \\ge \\frac{\\log 2}{4}e^u \\ge \\frac{\\log 2}{4}e^{j - 1}$が成り立つ。したがってすべての$j \\ge 2$に対し

$$
\\begin{aligned}
\\langle T_{\\psi(e^u)}, \\varphi_j\\rangle
&= \\int_{j - 1}^{j + 1} \\psi(e^u)\\,e^{-j}\\rho(u - j)\\,du \\\\
&\\ge \\frac{\\log 2}{4e}\\int_{-1}^{1}\\rho(v)\\,dv \\\\
&= \\frac{\\log 2}{4e} > 0
\\end{aligned}
$$

となる。もし$T_{\\psi(e^u)}$が$\\mathcal{S}'(\\mathbb{R})$に属するならば$\\varphi_j \\xrightarrow{\\mathcal{S}} 0$より$\\langle T_{\\psi(e^u)}, \\varphi_j\\rangle \\to 0$でなければならず矛盾である。ゆえに対数座標では$T_{\\psi(e^u)} \\notin \\mathcal{S}'(\\mathbb{R})$である。

**(3)** 任意の$\\varphi \\in \\mathcal{S}(\\mathbb{R})$とすべての$n \\in \\mathbb{Z}$に対し$\\lvert\\varphi(n)\\rvert \\le p_{2, 0}(\\varphi)(1 + \\lvert n\\rvert)^{-2} \\le p_{2, 0}(\\varphi)(1 + n^2)^{-1}$ゆえ$\\lvert\\langle \\Delta_{\\mathbb{Z}}, \\varphi\\rangle\\rvert \\le p_{2, 0}(\\varphi)\\sum_{n\\in\\mathbb{Z}}(1+n^2)^{-1} < \\infty$であり、$\\Delta_{\\mathbb{Z}} \\in \\mathcal{S}'(\\mathbb{R})$が成り立つ。ここで<!--ref:poisson-theta#thm-21-2|第{n}章 定理 {n}.2-->[第21章 定理 21.2](./ch21-fourier-series-poisson-and-theta.md#thm-21-2)<!--/ref--> (3)（$\\mathcal{S}(\\mathbb{R})$のポアソン和公式）をそのまま適用すれば、すべての$\\varphi \\in \\mathcal{S}(\\mathbb{R})$で

$$
\\begin{aligned}
\\langle \\widehat{\\Delta_{\\mathbb{Z}}}, \\varphi\\rangle
&= \\langle \\Delta_{\\mathbb{Z}}, \\widehat{\\varphi}\\rangle \\\\
&= \\sum_{n \\in \\mathbb{Z}} \\widehat{\\varphi}(n) \\\\
&= \\sum_{n \\in \\mathbb{Z}} \\varphi(n) \\\\
&= \\langle \\Delta_{\\mathbb{Z}}, \\varphi\\rangle
\\end{aligned}
$$

となり、ポアソン和公式が超関数の一言$\\widehat{\\Delta_{\\mathbb{Z}}} = \\Delta_{\\mathbb{Z}}$に凝縮される。$\\blacksquare$

ここで再び<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->の平滑化素数冪和$\\sum_{n=2}^\\infty \\Lambda(n)w(n/x)$に戻り、本章の結実を確かめよう。任意の$w \\in C_c^\\infty((0, \\infty))$と$x > 0$に対し、$t \\le 0$では$0$と補って$\\varphi_x(t) := w(t/x)$とおけば$\\varphi_x \\in \\mathcal{D}(\\mathbb{R})$であり、<!--ref:distributions-weil#thm-24-1|定理 {n}.1-->[定理 24.1](#thm-24-1)<!--/ref--> (3) より

$$
\\langle T_\\psi', \\varphi_x\\rangle
= -\\int_0^\\infty \\psi(t)\\,\\frac{1}{x}w'\\!\\left(\\frac{t}{x}\\right)dt
= \\sum_{n = 2}^{\\infty} \\Lambda(n)\\,w\\!\\left(\\frac{n}{x}\\right)
$$

を得る。すなわち平滑化素数冪和とは、超関数導関数$T_\\psi'$にスケール付き試験関数$w(\\cdot/x)$を当てた観測値そのものである。なお対数座標$u = \\log x$側で絶対収束を保証する十分な減衰条件を比べると、<!--ref:distributions-weil#thm-24-2|定理 {n}.2-->[定理 24.2](#thm-24-2)<!--/ref--> (2) で扱った生の階段$T_{\\psi(e^u)}$（$u \\to +\\infty$で$\\psi(e^u) \\asymp e^u$、$u < \\log 2$で$0$）に対する積分$\\int_{-\\infty}^\\infty \\psi(e^u)h(u)\\,du$と、次章（<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->）で新たに対称化して導く素数冪の対称和$\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{\\sqrt{n}}\\bigl(h(\\log n) + h(-\\log n)\\bigr)$とでは目安となる指数が異なる。前者の積分（$h \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$）では$u \\to +\\infty$で$h(u) = O(e^{-(1+\\delta)u})$（$\\delta > 0$）が一つの十分条件となるのに対し、後者の対称和では因子$1/\\sqrt{n} = e^{-(\\log n)/2}$が掛かっている分、両側の減衰$h(u) = O(e^{-(1/2+\\delta)\\lvert u\\rvert})$（$\\delta > 0$）という十分条件で$\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{n^{1+\\delta}} < \\infty$により絶対収束する。コンパクト台試験関数$h \\in \\mathcal{D}(\\mathbb{R})$や<!--ex:weil-explicit-formula#exr-25-1|第{n}章 問題 {n}.1-->[第25章 問題 25.1](../exercises/ex25.md#exr-25-1)<!--/ex-->のガウス型試験関数は、この両方の十分条件を満たす。

では、ディラックの櫛$\\Delta_{\\mathbb{Z}}$ではポアソン和公式$\\widehat{\\Delta_{\\mathbb{Z}}} = \\Delta_{\\mathbb{Z}}$が整数格子の自己双対を与えたのに対し、素数冪の和とゼータ零点のスペクトルはどのような双対等式で結ばれるのか。ただし次章で導く対称和の明示公式は、$T_\\psi' \\in \\mathcal{S}'(\\mathbb{R})$そのものの加法フーリエ変換$\\widehat{T_\\psi'}$ではなく、対数座標$u = \\log n$上で$1/\\sqrt{n}$の重みと反射対称化を施したメリン＝フーリエ双対である。その等式を複素積分路の移動によって証明するのが、次章（<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->）のヴェイユ型平滑化明示公式である。

---

<a id="sec-24-4"></a>
## §24.4 演習問題

---

<a id="col-24-01"></a>
::: info 章末余白コラム：のこぎり波を微分すると櫛が現れる――オイラー＝マクローリン和公式との再会
<!--ref:stirling-jensen#lem-15-1|第{n}章 補題 {n}.1-->[第15章 補題 15.1](./ch15-stirling-formula-and-jensen.md#lem-15-1)<!--/ref-->（スターリングの公式の導出）や<!--ref:poisson-theta#fig-21-01|第{n}章 対話型図解 {n}.1-->[第21章 対話型図解 21.1](./ch21-fourier-series-poisson-and-theta.md#fig-21-01)<!--/ref-->で登場した周期$1$ののこぎり波$\\widetilde{B}_1(x) := \\{x\\} - \\frac{1}{2}$を超関数微分してみよう。

まず$\\lvert\\widetilde{B}_1(x)\\rvert \\le \\frac{1}{2}$より、<!--ref:distributions-weil#thm-24-2|定理 {n}.2-->[定理 24.2](#thm-24-2)<!--/ref--> (1)（$M = 0$）から$T_{\\widetilde{B}_1} \\in \\mathcal{S}'(\\mathbb{R})$である。各開区間$(n, n + 1)$（$n \\in \\mathbb{Z}$）上では$\\widetilde{B}_1(x) = x - n - \\frac{1}{2}$より通常の導関数は定数$1$であり、整数点$n \\in \\mathbb{Z}$における跳びは$\\widetilde{B}_1(n+) - \\widetilde{B}_1(n-) = -\\frac{1}{2} - \\frac{1}{2} = -1$である。したがって<!--ref:distributions-weil#thm-24-1|定理 {n}.1-->[定理 24.1](#thm-24-1)<!--/ref--> (2) と制限写像$\\mathcal{S}'(\\mathbb{R}) \\hookrightarrow \\mathcal{D}'(\\mathbb{R})$の単射性により、$\\mathcal{S}'(\\mathbb{R})$において

$$
T_{\\widetilde{B}_1}' = T_1 - \\Delta_{\\mathbb{Z}}
$$

が成り立つ。任意の試験関数$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に当てて整理すれば

$$
\\sum_{n \\in \\mathbb{Z}} \\varphi(n)
= \\int_{-\\infty}^{\\infty} \\varphi(x)\\,dx + \\int_{-\\infty}^{\\infty} \\widetilde{B}_1(x)\\varphi'(x)\\,dx
$$

となり、$1$次のオイラー＝マクローリン和公式（<!--ref:stirling-jensen#lem-15-1|第{n}章 補題 {n}.1-->[第15章 補題 15.1](./ch15-stirling-formula-and-jensen.md#lem-15-1)<!--/ref--> (1)）の実軸全域版が一目で再現される。

さらに両辺を超関数フーリエ変換してみよう。<!--ref:distributions-weil#thm-24-2|定理 {n}.2-->[定理 24.2](#thm-24-2)<!--/ref--> (1) と(3)（$\\widehat{T'} = 2\\pi i y\\,\\widehat{T},\\ \\widehat{T_1} = \\delta_0,\\ \\widehat{\\Delta_{\\mathbb{Z}}} = \\Delta_{\\mathbb{Z}}$）を当てると、

$$
2\\pi i y\\,\\widehat{T_{\\widetilde{B}_1}}
= \\delta_0 - \\Delta_{\\mathbb{Z}}
= -\\sum_{n \\in \\mathbb{Z} \\setminus \\{0\\}} \\delta_n
$$

が得られる。<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->の方法で周期関数$\\widetilde{B}_1$のフーリエ係数を計算すると$c_0 = 0$および$n \\ne 0$で$c_n = \\int_0^1 (t - \\frac{1}{2})e^{-2\\pi i n t}\\,dt = -\\frac{1}{2\\pi i n}$となるから、各項に$2\\pi i n$を掛けた係数が$-1$になることとも完全に一致している。
:::
`,n=`# 第<!--chnum:distributions-weil-->24<!--/chnum-->章 演習問題

<a id="exr-24-1"></a>
### 問題 24.1（計算・証明｜★★☆）
指数型減衰関数$E(x) := \\frac{1}{2}e^{-\\lvert x\\rvert}$（$x \\in \\mathbb{R}$）を考える。

1. $E$が$x = 0$を除いて$C^\\infty$級であり、$x = 0$で連続だが左右の微分係数$E'(0\\pm)$が食い違うことを確かめ、<!--ref:distributions-weil#thm-24-1|第{n}章 定理 {n}.1-->[第24章 定理 24.1](../chapters/ch24-distributions-and-weil-explicit-formula.md#thm-24-1)<!--/ref--> (2)を用いて1階超関数微分$T_E'$を求めよ。
2. さらに$T_E'$に同じ定義・定理を適用して2階超関数微分$T_E''$を計算し、$\\mathcal{D}'(\\mathbb{R})$における微分方程式（すなわち$\\bigl(1 - \\frac{d^2}{dx^2}\\bigr)T_E = \\delta_0$、1次元修正ヘルムホルツ作用素$1 - \\frac{d^2}{dx^2}$の基本解）

   $$
   T_E'' - T_E = -\\delta_0
   $$

   を証明せよ。
3. この符号関係$\\bigl(1 - \\frac{d^2}{dx^2}\\bigr)T_E = \\delta_0$（すなわち$T_E'' - T_E = -\\delta_0$）に注意し、任意の試験関数$g \\in \\mathcal{D}(\\mathbb{R})$に対して畳み込み$u(x) := -\\int_{-\\infty}^\\infty E(x - y)g(y)\\,dy$を定義すると、$u \\in C^\\infty(\\mathbb{R})$かつ通常の意味で$u''(x) - u(x) = g(x)$（言い換えると$\\bigl(1 - \\frac{d^2}{dx^2}\\bigr)(-u) = g$）が成り立つことを確かめよ。

::: details ヒント
1. $x < 0$で$E(x) = \\frac{1}{2}e^{x}$ゆえ$E'(x) = \\frac{1}{2}e^{x}$、$x > 0$で$E(x) = \\frac{1}{2}e^{-x}$ゆえ$E'(x) = -\\frac{1}{2}e^{-x}$。$E(0+) = E(0-) = \\frac{1}{2}$なので$T_E'$にはまだ$\\delta_0$が現れない！
2. ところが導関数$E'(x) = -\\frac{1}{2}\\operatorname{sgn}(x)e^{-\\lvert x\\rvert}$は$x = 0$で$E'(0-) = +\\frac{1}{2}$から$E'(0+) = -\\frac{1}{2}$へと幅$\\Delta E'(0) = -1$だけ跳ぶ。ここに<!--ref:distributions-weil#thm-24-1|定理 {n}.1-->[定理 24.1](../chapters/ch24-distributions-and-weil-explicit-formula.md#thm-24-1)<!--/ref--> (2)をもう一度当てると$T_E'' = T_{E''} - \\delta_0 = T_E - \\delta_0$になる！
3. $E \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$（かつ有界可積分）と$g \\in C_c^\\infty(\\mathbb{R})$の畳み込みでは$u(x) = -\\int_{-\\infty}^\\infty E(z)g(x - z)\\,dz$と書けるため、可積分優関数$E(z)\\sup_{t \\in \\mathbb{R}}\\lvert g^{(k)}(t)\\rvert$による積分記号下の微分（<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (2)）および$T_u'' - T_u = T_g$の検証で示せる。
:::

::: details 解答
1. $E(x) = \\frac{1}{2}e^{-\\lvert x\\rvert}$は$\\mathbb{R}$上で連続であり（$E(0+) = E(0-) = \\frac{1}{2}$）、$x \\ne 0$上で$C^\\infty$級である。各側での通常の導関数$f_1(x) := E'(x)$（$x \\ne 0$、$x = 0$ではたとえば$0$とおく）を計算すると、

   $$
   f_1(x) = \\begin{cases} -\\frac{1}{2}e^{-x} & (x > 0), \\\\ \\frac{1}{2}e^{x} & (x < 0) \\end{cases}
   $$

   となり、$f_1 \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$である。ジャンプ量$\\Delta E(0) = E(0+) - E(0-) = 0$ゆえ、<!--ref:distributions-weil#thm-24-1|第{n}章 定理 {n}.1-->[第24章 定理 24.1](../chapters/ch24-distributions-and-weil-explicit-formula.md#thm-24-1)<!--/ref--> (2)より$T_E' = T_{f_1}$である。

2. 次に$f_1$に再び<!--ref:distributions-weil#thm-24-1|第{n}章 定理 {n}.1-->[第24章 定理 24.1](../chapters/ch24-distributions-and-weil-explicit-formula.md#thm-24-1)<!--/ref--> (2)を適用する。$f_1$は$x \\ne 0$上で$C^1$級であり、各点$x \\ne 0$での通常の導関数は$f_1'(x) = \\frac{1}{2}e^{-\\lvert x\\rvert} = E(x)$である（$x = 0$では有限値$\\frac{1}{2}$で補完すれば$f_1' = E$）。一方$x = 0$における片側極限は$f_1(0+) = -\\frac{1}{2},\\ f_1(0-) = +\\frac{1}{2}$であるから、跳び量は$\\Delta f_1(0) = f_1(0+) - f_1(0-) = -1$となる。よって

   $$
   \\begin{aligned}
   T_E''
   &= (T_E')' \\\\
   &= T_{f_1}' \\\\
   &= T_{f_1'} + \\Delta f_1(0)\\,\\delta_0 \\\\
   &= T_E - \\delta_0
   \\end{aligned}
   $$

   となり、$T_E'' - T_E = -\\delta_0$（すなわち$\\bigl(1 - \\frac{d^2}{dx^2}\\bigr)T_E = \\delta_0$）が$\\mathcal{D}'(\\mathbb{R})$で成り立つ。

3. $g \\in \\mathcal{D}(\\mathbb{R})$に対し、変数変換$z = x - y$をすると$u(x) = -\\int_{-\\infty}^\\infty E(z) g(x - z)\\,dz$と書ける。任意の$k \\in \\mathbb{Z}_{\\ge 0}$に対して$(x, z) \\mapsto E(z)g^{(k)}(x - z)$は$\\mathbb{R} \\times \\mathbb{R}$上連続であり、すべての$(x, z) \\in \\mathbb{R} \\times \\mathbb{R}$で

   $$
   \\bigl\\lvert E(z)\\,g^{(k)}(x - z)\\bigr\\rvert
   \\le E(z)\\sup_{t \\in \\mathbb{R}}\\bigl\\lvert g^{(k)}(t)\\bigr\\rvert
   $$

   を満たす（右辺は$x$に依らない優関数であり、$\\int_{-\\infty}^\\infty E(z)\\,dz = 1 < \\infty$より$\\mathbb{R}$上で可積分である）。ゆえに<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (2)を帰納的に適用すれば$u \\in C^\\infty(\\mathbb{R})$かつ$u^{(k)}(x) = -\\int_{-\\infty}^\\infty E(z)g^{(k)}(x - z)\\,dz$が得られる。さらに任意の$\\varphi \\in \\mathcal{D}(\\mathbb{R})$との双対の組をとり、$u \\in C^\\infty(\\mathbb{R})$より$T_{u'' - u} = T_u'' - T_u$であること、および<!--ref:improper-integrals-fubini#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->（被積分関数$E(x - y)g(y)(\\varphi''(x) - \\varphi(x))$は$\\mathbb{R}^2$上連続かつコンパクト台ゆえ絶対可積分）と変数変換$z = x - y$を用いて順序交換すると、

   $$
   \\begin{aligned}
   \\langle T_{u'' - u}, \\varphi\\rangle
   &= \\langle T_u, \\varphi'' - \\varphi\\rangle \\\\
   &= -\\int_{-\\infty}^{\\infty} \\left(\\int_{-\\infty}^{\\infty} E(x - y)g(y)\\,dy\\right) \\\\
   &\\qquad \\times \\bigl(\\varphi''(x) - \\varphi(x)\\bigr)\\,dx \\\\
   &= -\\int_{-\\infty}^{\\infty} g(y) \\\\
   &\\qquad \\times \\left(\\int_{-\\infty}^{\\infty} E(z)\\bigl(\\varphi''(y + z) - \\varphi(y + z)\\bigr)\\,dz\\right)dy \\\\
   &= -\\int_{-\\infty}^{\\infty} g(y)\\,\\langle T_E'' - T_E,\\, \\varphi(y + \\cdot)\\rangle\\,dy \\\\
   &= \\int_{-\\infty}^{\\infty} g(y)\\,\\varphi(y)\\,dy \\\\
   &= \\langle T_g, \\varphi\\rangle
   \\end{aligned}
   $$

   が得られる。$u'' - u - g$は連続関数ゆえ、すべての$\\varphi \\in \\mathcal{D}(\\mathbb{R})$との積分が$0$なら$u''(x) - u(x) = g(x)$がすべての$x \\in \\mathbb{R}$で成立する（もしある点$x_0$での値が非零な複素数なら、位相を回せば実部が正のまま保たれる近傍をとれるため、その中に台をもつ非負でゼロでない試験関数$\\varphi$に対して位相回転後の積分の実部が正となり矛盾する）。$\\blacksquare$
:::

---

<a id="exr-24-2"></a>
### 問題 24.2（計算・証明｜★★☆）
<!--ref:distributions-weil#def-24-2|第{n}章 定義 {n}.2-->[第24章 定義 24.2](../chapters/ch24-distributions-and-weil-explicit-formula.md#def-24-2)<!--/ref-->の緩増加超関数空間$\\mathcal{S}'(\\mathbb{R})$上のフーリエ変換を用いて、次の超関数恒等式をすべて厳密に証明せよ。

1. 非負整数$k \\in \\mathbb{Z}_{\\ge 0}$と単項式$p_k(x) := x^k$に対し、正則超関数$T_{p_k} \\in \\mathcal{S}'(\\mathbb{R})$のフーリエ変換は$\\mathcal{S}'(\\mathbb{R})$において

   $$
   \\widehat{T_{x^k}} = \\frac{1}{(-2\\pi i)^k}\\delta_0^{(k)}
   $$

   （すなわち任意の$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に対し$\\langle \\widehat{T_{x^k}}, \\varphi\\rangle = \\frac{1}{(2\\pi i)^k}\\varphi^{(k)}(0)$）である。
2. ヘビサイド関数$H(x) = \\mathbf{1}_{[0, \\infty)}(x)$の正則超関数$T_H \\in \\mathcal{S}'(\\mathbb{R})$に対して、乗法作用素（試験関数に多項式$y$を掛ける演算）とフーリエ変換の双対関係が$\\mathcal{S}'(\\mathbb{R})$において

   $$
   2\\pi i y\\,\\widehat{T_H} = T_1
   $$

   （すなわち任意の$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に対し$\\langle \\widehat{T_H}, 2\\pi i y\\varphi(y)\\rangle = \\int_{-\\infty}^\\infty \\varphi(y)\\,dy$）を確かめよ。
3. 同様に、線形関数$\\psi_{\\mathrm{main}}(x) := x\\mathbf{1}_{[0, \\infty)}(x)$（チェビシェフ関数$\\psi(x)$の主項）の正則超関数$T_{\\psi_{\\mathrm{main}}} \\in \\mathcal{S}'(\\mathbb{R})$に対して、2階超関数微分$T_{\\psi_{\\mathrm{main}}}'' = \\delta_0$を示せ。

::: details ヒント
1. <!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](../chapters/ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref--> (1)の微分とフーリエ変換の交換公式$\\widehat{\\varphi^{(k)}}(x) = (2\\pi i x)^k\\,\\widehat{\\varphi}(x)$（あるいは同定理 (2)の$(\\widehat{\\varphi})^{(k)}(x) = \\int_{-\\infty}^\\infty (-2\\pi i y)^k \\varphi(y) e^{-2\\pi i x y}\\,dy$）を試験関数$\\varphi$側へ適用しよう！
2. <!--ref:distributions-weil#thm-24-2|第{n}章 定理 {n}.2-->[第24章 定理 24.2](../chapters/ch24-distributions-and-weil-explicit-formula.md#thm-24-2)<!--/ref--> (1)より$\\widehat{T_H'} = 2\\pi i y\\,\\widehat{T_H}$である一方、$T_H' = \\delta_0$かつ$\\widehat{\\delta_0} = T_1$！
3. $x = 0$で$\\psi_{\\mathrm{main}}(0+) = \\psi_{\\mathrm{main}}(0-) = 0$、1階微分が$H(x)$になることを使えば、<!--ex:distributions-weil#exr-24-1|問題 {n}.1-->[問題 24.1](#exr-24-1)<!--/ex-->と同様に2行で終わる！
:::

::: details 解答
1. $p_k(x) = x^k$は高々$k$次の多項式増大ゆえ<!--ref:distributions-weil#thm-24-2|第{n}章 定理 {n}.2-->[第24章 定理 24.2](../chapters/ch24-distributions-and-weil-explicit-formula.md#thm-24-2)<!--/ref--> (1)より$T_{x^k} \\in \\mathcal{S}'(\\mathbb{R})$である。任意の$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に対し$\\widehat{\\varphi} \\in \\mathcal{S}(\\mathbb{R})$であり、<!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](../chapters/ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref--> (1)より

   $$
   \\begin{aligned}
   \\widehat{\\varphi^{(k)}}(x) &= (2\\pi i x)^k \\widehat{\\varphi}(x) \\\\
   \\implies x^k \\widehat{\\varphi}(x) &= \\frac{1}{(2\\pi i)^k}\\widehat{\\varphi^{(k)}}(x)
   \\end{aligned}
   $$

   となる。そこで<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](../chapters/ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref--> (3)のフーリエ反転公式$\\int_{-\\infty}^\\infty \\widehat{\\psi}(x)\\,dx = (\\mathcal{F}\\widehat{\\psi})(0) = \\psi(-0) = \\psi(0)$を$\\psi = \\varphi^{(k)} \\in \\mathcal{S}(\\mathbb{R})$に適用すれば

   $$
   \\begin{aligned}
   \\langle \\widehat{T_{x^k}}, \\varphi\\rangle
   &= \\langle T_{x^k}, \\widehat{\\varphi}\\rangle \\\\
   &= \\int_{-\\infty}^{\\infty} x^k \\widehat{\\varphi}(x)\\,dx \\\\
   &= \\frac{1}{(2\\pi i)^k}\\int_{-\\infty}^{\\infty} \\widehat{\\varphi^{(k)}}(x)\\,dx \\\\
   &= \\frac{1}{(2\\pi i)^k}\\varphi^{(k)}(0) \\\\
   &= \\frac{1}{(-2\\pi i)^k} (-1)^k \\langle \\delta_0, \\varphi^{(k)}\\rangle \\\\
   &= \\left\\langle \\frac{1}{(-2\\pi i)^k}\\delta_0^{(k)}, \\varphi\\right\\rangle
   \\end{aligned}
   $$

   が証明された。

2. $H(x) = \\mathbf{1}_{[0, \\infty)}(x)$は有界（$M = 0$）ゆえ$T_H \\in \\mathcal{S}'(\\mathbb{R})$である。任意の$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に対し$(2\\pi i y)\\varphi(y) \\in \\mathcal{S}(\\mathbb{R})$が成り立つため、<!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](../chapters/ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref--> (2)（$m = 1$：$\\widehat{2\\pi i y\\,\\varphi} = -(\\widehat{\\varphi})'$）と<!--ref:distributions-weil#thm-24-2|第{n}章 定理 {n}.2-->[第24章 定理 24.2](../chapters/ch24-distributions-and-weil-explicit-formula.md#thm-24-2)<!--/ref--> (1)より

   $$
   \\begin{aligned}
   \\langle 2\\pi i y\\,\\widehat{T_H}, \\varphi\\rangle
   &:= \\langle \\widehat{T_H}, 2\\pi i y\\,\\varphi(y)\\rangle \\\\
   &= \\langle T_H, \\widehat{2\\pi i y\\,\\varphi}\\rangle \\\\
   &= -\\langle T_H, (\\widehat{\\varphi})'\\rangle \\\\
   &= \\langle T_H', \\widehat{\\varphi}\\rangle \\\\
   &= \\langle \\delta_0, \\widehat{\\varphi}\\rangle \\\\
   &= \\langle \\widehat{\\delta_0}, \\varphi\\rangle \\\\
   &= \\langle T_1, \\varphi\\rangle
   \\end{aligned}
   $$

   が得られる。

3. $\\psi_{\\mathrm{main}}(x) = x\\mathbf{1}_{[0, \\infty)}(x)$は$\\mathbb{R}$上連続（$\\psi_{\\mathrm{main}}(0\\pm) = 0$）かつ$x \\ne 0$で$C^1$級であり、導関数は$x > 0$で$1$、$x < 0$で$0$（$x = 0$で$1$と補完すれば$H(x)$）である。また線形増大ゆえ$T_{\\psi_{\\mathrm{main}}} \\in \\mathcal{S}'(\\mathbb{R})$。跳び量$\\Delta\\psi_{\\mathrm{main}}(0) = 0$より<!--ref:distributions-weil#thm-24-1|第{n}章 定理 {n}.1-->[第24章 定理 24.1](../chapters/ch24-distributions-and-weil-explicit-formula.md#thm-24-1)<!--/ref--> (2)から$T_{\\psi_{\\mathrm{main}}}' = T_H$、再び微分すれば$T_{\\psi_{\\mathrm{main}}}'' = T_H' = \\delta_0$が得られる。$\\blacksquare$
:::
`,i={};export{i as figures,n as rawExerciseMarkdown,a as rawMarkdown};
