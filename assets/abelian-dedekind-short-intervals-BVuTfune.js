const $=`# 第<!--chnum:abelian-dedekind-short-intervals-->88<!--/chnum-->章 有限アーベル拡大のデデキントゼータと短区間の素数——ルジャンドル予想の壁

前章の法$4$のチェビシェフ和$\\psi(20; 4, 1)$では、素数$3$自身は$4k + 3$型にある一方、平方$9 = 3^2 \\equiv 1 \\pmod 4$が重み$\\log 3$を運んできた。では有理整数環$\\mathbb{Z}$からガウス整数環$\\mathbb{Z}[i]$（法$4$の指標$\\chi_{-4}$で素数の分解が決まる$2$次体$K = \\mathbb{Q}(i)$の整数環）へ移り、素イデアル冪を絶対ノルムに沿って数えるとどうなるだろうか。$\\mathbb{Z}[i]$では素数$3$が不活性な素イデアル$3\\mathbb{Z}[i]$のまま残るため、ノルム$3$の素イデアルは存在せず、ノルム$9$の位置に初めて$3\\mathbb{Z}[i]$が現れて重み$\\log 9 = 2\\log 3$を与える。数える対象を素イデアルへ変えたとき、なぜ$3$の位置の寄与が消えて$9$の位置に$\\log 9$が現れるのだろうか。

前章では<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->（$\\zeta(s)$のRHとディリクレGRH）から固定法の区間$[1, x]$における平方根誤差を得た。本章ではこの平方根誤差の射程を、**何を数えるかを変える**方向と**数える区間を短くする**方向の二面から試す。前半では上の$3$と$9$の問いを手掛かりに、固定した$2$次体$K = \\mathbb{Q}(\\sqrt{D})$の素イデアル冪和$\\Psi_K(x)$について恒等式$\\Psi_K(x) = \\psi(x) + \\psi(x, \\chi_\\Delta)$と平方根誤差を導き（<!--ref:abelian-dedekind-short-intervals#sec-88-1|§{n}.1-->[§88.1](#sec-88-1)<!--/ref-->）、続いて<!--ref:abelian-dedekind-short-intervals#sec-88-2|§{n}.2-->[§88.2](#sec-88-2)<!--/ref-->では$2$次体のデデキントゼータ関数のRH（<!--ref:abelian-dedekind-short-intervals#thm-88-1|定理 {n}.1-->[定理 88.1](#thm-88-1)<!--/ref--> (1)）から円分体を経て一般の有限アーベル拡大$K/\\mathbb{Q}$のデデキントゼータRH（同定理(2)）へ広げ、その射程の境界を見極める。後半では素イデアルやアーベル拡大の結果を仮定せず有理素数へ戻り、区間を$(x, x + h)$へ短くしたときどの段階でRHからの誤差の上界が主項$h$より大きくなるのかを追跡して、ルジャンドル予想の手前に残る対数因子の壁を見定める（<!--ref:abelian-dedekind-short-intervals#sec-88-3|§{n}.3-->[§88.3](#sec-88-3)<!--/ref-->）。

---

<a id="sec-88-1"></a>
## §88.1 ガウス数体と2次体の素イデアル冪和とデデキントゼータ

::: prereq
### 素イデアル一意分解と$2$次体の分解法則・指標$\\chi_\\Delta$ | <!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-2|定理 {n}.2-->[定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref-->・<!--ref:prime-splitting-quadratic#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-prime-splitting-and-quadratic-laws.md#def-54-2)<!--/ref-->・<!--ref:prime-splitting-quadratic#thm-54-2|定理 {n}.2-->[定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->
整数環$\\mathcal{O}_K$での非零素イデアル一意分解と絶対ノルムの乗法性、完全乗法的な基本判別式指標$\\chi_\\Delta$の定義、および$2$次体での分解・不活性・分岐の法則。

### $\\zeta_K(s)$の積分解・$\\chi_\\Delta$の非主性と対数微分 | <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->・<!--ref:dedekind-hecke#lem-56-2|第{n}章 補題 {n}.2-->[第56章 補題 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-2)<!--/ref-->・<!--ref:dedekind-hecke#thm-56-2|定理 {n}.2-->[定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref-->
$\\operatorname{Re}(s) > 1$での$\\zeta(s)$と$L(s, \\chi)$の対数微分表示、$\\chi_\\Delta$が導手$\\lvert\\Delta\\rvert \\ge 3$の原始実非主指標であること、および$\\zeta_K(s) = \\zeta(s)L(s, \\chi_\\Delta)$。

### $\\psi(x)$および$\\psi(x, \\chi)$の平方根誤差評価 | <!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->・<!--ref:unconditional-consequences#thm-87-1|第{n}章 定理 {n}.1-->[第87章 定理 87.1](./ch87-consequences-for-primes.md#thm-87-1)<!--/ref-->
RHとディリクレGRHのもとでの$\\psi(x) = x + O\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$および非主指標に対する$\\psi(x, \\chi) = O_q\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$。
:::

### ガウス数体$\\mathbb{Q}(i)$の$x = 20$での計数

<!--ref:unconditional-consequences#sec-87-1|第{n}章 §{n}.1-->[第87章 §87.1](./ch87-consequences-for-primes.md#sec-87-1)<!--/ref-->で扱った$x = 20$・法$4$の例を、ガウス数体$K = \\mathbb{Q}(i)$（基本判別式$\\Delta = -4$、整数環$\\mathcal{O}_K = \\mathbb{Z}[i]$）の側から数え直そう。<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->により、$p \\equiv 1 \\pmod 4$は$\\mathbb{Z}[i]$で絶対ノルム$p$の$2$個の素イデアルに分解し、$p \\equiv 3 \\pmod 4$は不活性で絶対ノルム$p^2$の単一素イデアル$p\\mathbb{Z}[i]$のまま残る（$p = 2$は分岐して$2\\mathbb{Z}[i] = (1 + i)^2,\\ \\mathrm{N}((1 + i)) = 2$）。

実数$x \\ge 1$に対し、$\\mathbb{Z}[i]$の非零素イデアル$\\mathfrak{p}$と$k \\ge 1$にわたる素イデアル冪和

$$
\\Psi_{\\mathbb{Q}(i)}(x)
:= \\sum_{\\substack{\\mathfrak{p},\\, k \\ge 1 \\\\ (\\mathrm{N}\\mathfrak{p})^k \\le x}} \\log \\mathrm{N}\\mathfrak{p}
$$

を$x = 20$で実際に書き出すと、有理素数$p$ごとに寄与が次のように決まる。

1. **分岐素数$p = 2$**：単一素イデアル$(1 + i)$のノルムは$2$であるため、$2^k \\le 20$を満たす$k = 1, 2, 3, 4$がそれぞれ$\\log 2$を出し、計$4\\log 2$が加わる。
2. **分解素数$p \\equiv 1 \\pmod 4$**：$20$以下には$p = 5, 13, 17$があり、いずれもノルム$p$の素イデアルが$2$個ずつ存在する。$5^2 = 25 > 20$なので$k = 1$だけが残り、各素数が$2\\log p$を出して計$2(\\log 5 + \\log 13 + \\log 17)$となる。
3. **不活性素数$p \\equiv 3 \\pmod 4$**：単一素イデアル$p\\mathbb{Z}[i]$のノルムが$p^2$であるため、$p^{2k} \\le 20$を満たすのは$p = 3,\\ k = 1$（ノルム$9$）ただ$1$つだけである（次は$7^2 = 49 > 20$）。不活性な$3$はノルム$9$の位置で一度だけ現れ、$\\log\\mathrm{N}(3\\mathbb{Z}[i]) = \\log 9 = 2\\log 3$を与える。

以上をすべて足し合わせると、

$$
\\Psi_{\\mathbb{Q}(i)}(20)
= 4\\log 2 + 2(\\log 3 + \\log 5 + \\log 13 + \\log 17)
$$

となる。<!--ref:unconditional-consequences#sec-87-1|第{n}章 §{n}.1-->[第87章 §87.1](./ch87-consequences-for-primes.md#sec-87-1)<!--/ref-->の和$\\psi(20, \\chi_0) = \\psi(20; 4, 1) + \\psi(20; 4, 3) = \\psi(20) - 4\\log 2$と差$\\psi(20, \\chi_{-4}) = \\psi(20; 4, 1) - \\psi(20; 4, 3)$に戻って$\\psi(20) + \\psi(20, \\chi_{-4})$を作ると、$2\\psi(20; 4, 1) + 4\\log 2$となって上の$\\Psi_{\\mathbb{Q}(i)}(20)$とぴったり一致する。各項の係数$1 + \\chi_{-4}(n)$で見れば、$3$の位置では$1 + \\chi_{-4}(3) = 1 - 1 = 0$となって$\\Lambda(3) = \\log 3$が打ち消される一方、$9 = 3^2$の位置では$1 + \\chi_{-4}(9) = 1 + 1 = 2$となって$\\Lambda(9) = \\log 3$が$2\\log 3 = \\log 9$へ倍増しており、ノルム$3$の素イデアルがなくノルム$9$で初めて$\\log 9$が現れる仕組みがそのまま映し出されている。

### 一般の固定$2$次体での素イデアル冪和と$\\zeta_K(s)$

同じ計算が一般の固定した$2$次体$K = \\mathbb{Q}(\\sqrt{D})$（$D \\in \\mathbb{Z} \\setminus \\{0, 1\\}$は無平方、基本判別式$\\Delta$）でどう動くかを、偶奇も含めて余さず証明しよう。任意の非零素イデアル$\\mathfrak{p} \\subset \\mathcal{O}_K$と整数$k \\ge 1$に対し、すべての実数$x \\ge 1$について

$$
\\Psi_K(x)
:= \\sum_{\\substack{\\mathfrak{p},\\, k \\ge 1 \\\\ (\\mathrm{N}\\mathfrak{p})^k \\le x}} \\log \\mathrm{N}\\mathfrak{p}
$$

と定義する（$x < 2$では空和$0$である）。

まず、各非零素イデアル$\\mathfrak{p} \\subset \\mathcal{O}_K$の背後にただ$1$つの有理素数$p \\in \\mathcal{P}$があることを確かめる。有限商環$\\mathcal{O}_K/\\mathfrak{p}$の位数は$\\mathrm{N}\\mathfrak{p} > 1$（<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 定理 {n}.2-->[第53章 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1)）であるから、$\\mathrm{N}\\mathfrak{p}\\cdot 1 = 0$が$\\mathcal{O}_K/\\mathfrak{p}$で成り立ち、$\\mathrm{N}\\mathfrak{p} \\in \\mathfrak{p} \\cap \\mathbb{Z}$となる。正整数$\\mathrm{N}\\mathfrak{p} \\ge 2$の素因数分解を$\\mathcal{O}_K$の中で見ると$\\mathfrak{p}$の素イデアル性からある有理素数$p \\mid \\mathrm{N}\\mathfrak{p}$が$\\mathfrak{p}$に属する。すなわち$\\mathfrak{p} \\mid p\\mathcal{O}_K$である。もし相異なる$2$つの有理素数$p_1 \\ne p_2$がともに$\\mathfrak{p}$に属したなら、$\\gcd(p_1, p_2) = 1$より$u p_1 + v p_2 = 1 \\in \\mathfrak{p}$（$u, v \\in \\mathbb{Z}$）となって真イデアル$\\mathfrak{p} \\ne \\mathcal{O}_K$に反する。したがって、各$\\mathfrak{p}$は一意的な有理素数$p \\in \\mathcal{P}$に対して$p\\mathcal{O}_K$を割り切る。

さらに<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 定理 {n}.2-->[第53章 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1)（絶対ノルムの乗法性）と<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->により、$\\mathrm{N}\\mathfrak{p}$は$p$または$p^2$であるから、すべての$(\\mathrm{N}\\mathfrak{p})^k$は有理素数冪$p^j$（$p \\in \\mathcal{P},\\ j \\ge 1$）の形をとる。各$p \\in \\mathcal{P}$と整数$j \\ge 1$について、$(\\mathrm{N}\\mathfrak{p})^k = p^j$を満たす組$(\\mathfrak{p}, k)$からの総寄与を、<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->の$3$通りに分けて調べる。

1. **分解（$\\chi_\\Delta(p) = 1$）**：$p\\mathcal{O}_K = \\mathfrak{p}_1\\mathfrak{p}_2$（$\\mathfrak{p}_1 \\ne \\mathfrak{p}_2$）かつ$\\mathrm{N}\\mathfrak{p}_1 = \\mathrm{N}\\mathfrak{p}_2 = p$である。各$j \\ge 1$で$(\\mathfrak{p}_1, j)$と$(\\mathfrak{p}_2, j)$の$2$組が$(\\mathrm{N}\\mathfrak{p})^k = p^j$を満たし、それぞれの重みは$\\log\\mathrm{N}\\mathfrak{p}_i = \\log p$であるため、総寄与は
   $$2\\log p = \\bigl(1 + 1^j\\bigr)\\log p = \\bigl(1 + \\chi_\\Delta(p)^j\\bigr)\\log p$$
   である。
2. **不活性（$\\chi_\\Delta(p) = -1$）**：$p\\mathcal{O}_K = \\mathfrak{p}$が単一の素イデアルであり$\\mathrm{N}\\mathfrak{p} = p^2$である。ゆえに$(\\mathrm{N}\\mathfrak{p})^k = p^{2k}$（$k \\ge 1$）は**$j$が偶数のときだけ**現れる。
   - **$j$が奇数のとき**：$(\\mathrm{N}\\mathfrak{p})^k = p^j$を満たす$k \\ge 1$は存在しないため総寄与は$0$であり、$(-1)^j = -1$ゆえ$0 = \\bigl(1 + \\chi_\\Delta(p)^j\\bigr)\\log p$と一致する。
   - **$j = 2k$が偶数のとき**：ただ$1$つの組$(\\mathfrak{p}, k)$だけが$p^j$を与え、重みは$\\log\\mathrm{N}\\mathfrak{p} = \\log(p^2) = 2\\log p$である。$(-1)^j = 1$ゆえこれも$2\\log p = \\bigl(1 + \\chi_\\Delta(p)^j\\bigr)\\log p$に一致する。
3. **分岐（$\\chi_\\Delta(p) = 0$）**：$p\\mathcal{O}_K = \\mathfrak{p}^2$（単一の素イデアル$\\mathfrak{p}$）かつ$\\mathrm{N}\\mathfrak{p} = p$である。各$j \\ge 1$で$(\\mathfrak{p}, j)$ただ$1$組だけが$p^j$を与え、総寄与は$\\log p = \\bigl(1 + 0^j\\bigr)\\log p = \\bigl(1 + \\chi_\\Delta(p)^j\\bigr)\\log p$である。

<!--ref:prime-splitting-quadratic#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-prime-splitting-and-quadratic-laws.md#def-54-2)<!--/ref-->により$\\chi_\\Delta$は完全乗法的であるため$\\chi_\\Delta(p)^j = \\chi_\\Delta(p^j)$が成り立つ。よって任意の自然数$n \\in \\mathbb{N}$に対して（$n$が素数冪でないときは両辺$0$、$n = p^j$のとき上より一致するため）

$$
\\sum_{\\substack{\\mathfrak{p},\\, k \\ge 1 \\\\ (\\mathrm{N}\\mathfrak{p})^k = n}} \\log\\mathrm{N}\\mathfrak{p}
= \\bigl(1 + \\chi_\\Delta(n)\\bigr)\\Lambda(n)
$$

が成り立つ。

これを$1 \\le n \\le x$にわたって加えれば、**すべての実数$x \\ge 1$に対して無条件に**

$$
\\Psi_K(x)
= \\sum_{1 \\le n \\le x} \\bigl(1 + \\chi_\\Delta(n)\\bigr)\\Lambda(n)
= \\psi(x) + \\psi(x, \\chi_\\Delta)
$$

が従う。また$\\sigma = \\operatorname{Re}(s) > 1$では$\\sum_{n=1}^\\infty \\frac{(1 + \\chi_\\Delta(n))\\Lambda(n)}{n^\\sigma} \\le 2\\sum_{n=1}^\\infty \\frac{\\Lambda(n)}{n^\\sigma} < \\infty$と絶対収束するため、$(\\mathfrak{p}, k)$にわたる二重級数を$n = (\\mathrm{N}\\mathfrak{p})^k$ごとに束ねて<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)・<!--ref:dedekind-hecke#thm-56-2|第{n}章 定理 {n}.2-->[第56章 定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref--> (1)の積分解$\\zeta_K(s) = \\zeta(s)L(s, \\chi_\\Delta)$と照合すれば、$\\operatorname{Re}(s) > 1$において

$$
\\begin{aligned}
\\sum_{\\mathfrak{p}}\\sum_{k=1}^\\infty \\frac{\\log\\mathrm{N}\\mathfrak{p}}{(\\mathrm{N}\\mathfrak{p})^{ks}}
&= \\sum_{n=1}^\\infty \\frac{\\bigl(1 + \\chi_\\Delta(n)\\bigr)\\Lambda(n)}{n^s} \\\\
&= -\\frac{\\zeta'(s)}{\\zeta(s)} - \\frac{L'(s, \\chi_\\Delta)}{L(s, \\chi_\\Delta)} \\\\
&= -\\frac{\\zeta'_K(s)}{\\zeta_K(s)}
\\end{aligned}
$$

が得られる。

最後に上の恒等式へRHとディリクレGRHを適用しよう。<!--ref:dedekind-hecke#lem-56-2|第{n}章 補題 {n}.2-->[第56章 補題 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-2)<!--/ref--> (2)により、$\\chi_\\Delta$は法$q = \\lvert\\Delta\\rvert \\ge 3$の原始実**非主**ディリクレ指標である。したがって<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとで、$\\psi(x)$には<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->が$\\psi(x) = x + O\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$を、非主指標の和$\\psi(x, \\chi_\\Delta)$には<!--ref:unconditional-consequences#thm-87-1|第{n}章 定理 {n}.1-->[第87章 定理 87.1](./ch87-consequences-for-primes.md#thm-87-1)<!--/ref-->（法$q = \\lvert\\Delta\\rvert$を固定した評価）が$\\psi(x, \\chi_\\Delta) = O_{\\lvert\\Delta\\rvert}\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$を与える。ゆえに固定した$2$次体$K = \\mathbb{Q}(\\sqrt{D})$に対し、**すべての実数$x \\ge 2$について**

$$
\\Psi_K(x) = x + O_K\\bigl(\\sqrt{x}(\\log x)^2\\bigr)
$$

が成り立つ。ここで恒等式$\\Psi_K(x) = \\psi(x) + \\psi(x, \\chi_\\Delta)$は$x \\ge 1$で無条件に成立する一方、この誤差評価は$x \\ge 2$に対して与えられ、暗黙定数は体$K$（すなわち判別式$\\Delta$）に依存し、**$\\Delta$について一様ではない**点に注意しよう（$\\Delta$への依存を陽に追いたい場合は<!--ref:unconditional-consequences#thm-87-1|第{n}章 定理 {n}.1-->[第87章 定理 87.1](./ch87-consequences-for-primes.md#thm-87-1)<!--/ref-->の式(87.2)に戻る）。

---

<a id="sec-88-2"></a>
## §88.2 有限アーベル拡大のデデキントゼータRHと射程の境界

::: prereq
### 一致の定理・$s = 1$の極・位数と準同型定理 | <!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|定理 {n}.5-->[定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->・<!--ref:argument-products#prop-10-1|命題 {n}.1-->[命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->・<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->
一致の定理、$\\zeta(s)$のオイラー積・$\\Omega_+$への解析接続・$s = 1$の単純極、有理型関数の局所位数$\\operatorname{ord}_s$、および環の準同型定理。

### $\\zeta(1 + it) \\ne 0$（$t \\ne 0$）と原始指標・$L(s, \\chi^*)$の整関数性 | <!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->・<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->
直線$\\operatorname{Re}(s) = 1$（$s = 1 + it,\\ t \\ne 0$）での$\\zeta(s)$の非零性、導手$f \\mid q$・原始指標$\\chi^*$の一意性、有限因子関係、および非主原始$L(s, \\chi^*)$の整関数性。

### 円分体・$2$次体の構造と臨界線への零点閉じ込め | <!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#sec-55-2|§{n}.2-->[§55.2](./ch55-cm-fields-and-inert-primes.md#sec-55-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-55-1|定理 {n}.1-->[定理 55.1](./ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref-->・<!--ref:dedekind-hecke#lem-56-2|第{n}章 補題 {n}.2-->[第56章 補題 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-2)<!--/ref-->・<!--ref:dedekind-hecke#thm-56-2|定理 {n}.2-->[定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->・<!--ref:unconditional-consequences#prop-87-1|第{n}章 命題 {n}.1-->[第87章 命題 87.1](./ch87-consequences-for-primes.md#prop-87-1)<!--/ref-->・<!--ref:abelian-dedekind-short-intervals#sec-88-1|§{n}.1-->[§88.1](#sec-88-1)<!--/ref-->
埋め込み延長による$\\#\\operatorname{Aut}(K) \\le n$、円分多項式$\\Phi_m(T)$の既約性、円分体での素数分解、$2$次体の$\\Psi_K(x)$と$\\zeta_K(s) = \\zeta(s)L(s, \\chi_\\Delta)$、およびディリクレGRHと非主指標の$\\operatorname{Re}(s) \\ge 1$無零点性。
:::

では、この$2$次体の結果をどこまで高次の代数体へ広げられるだろうか。次数$n = [K : \\mathbb{Q}]$の代数体$K$に対し、体自己同型群$\\operatorname{Aut}(K)$の元（$1$を保つ環自己同型）はすべて$\\mathbb{Q}$を各点固定する。<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->で構成した$n$個の複素埋め込み$K \\hookrightarrow \\mathbb{C}$のうち$1$つの埋め込み$\\iota_0\\colon K \\hookrightarrow \\mathbb{C}$を固定し、各$\\tau \\in \\operatorname{Aut}(K)$へ合成$\\iota_0 \\circ \\tau$を対応させると、$\\iota_0$の単射性から$n$個の埋め込みの集合への単射が得られるため$\\#\\operatorname{Aut}(K) \\le n$が成り立つ。

等号$\\#\\operatorname{Aut}(K) = [K : \\mathbb{Q}]$が成り立つとき、$K/\\mathbb{Q}$を**有限ガロア拡大**（Galois extension）といい、$\\operatorname{Gal}(K/\\mathbb{Q}) := \\operatorname{Aut}(K)$をガロア群と呼ぶ。さらに$\\operatorname{Gal}(K/\\mathbb{Q})$が可換群（アーベル群）であるとき、$K/\\mathbb{Q}$を**有限アーベル拡大**（abelian extension）という。

たとえば<!--ref:cm-fields-inert-primes#sec-55-2|第{n}章 §{n}.2-->[第55章 §55.2](./ch55-cm-fields-and-inert-primes.md#sec-55-2)<!--/ref-->で扱った円分体$K_m := \\mathbb{Q}(e(1/m))$が有限アーベル拡大であることを、円分多項式$\\Phi_m(T)$から直接確かめておこう。同節で確認した通り、$\\Phi_m(T) \\in \\mathbb{Z}[T]$は$\\zeta_m := e(1/m)$の$\\mathbb{Q}$上最小多項式（次数$\\varphi(m) = [K_m : \\mathbb{Q}]$の既約多項式）であるため、評価準同型$\\mathrm{ev}_{\\zeta_m}\\colon \\mathbb{Q}[T] \\to K_m$（$f(T) \\mapsto f(\\zeta_m)$）は核$(\\Phi_m(T))$をもつ全射であり、環の準同型定理（<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)）から$\\mathbb{Q}[T]/(\\Phi_m(T)) \\cong K_m$が成り立つ。各$a \\in \\mathbb{Z}$で$\\gcd(a, m) = 1$のとき、$\\zeta_m^a = e(a/m)$も原始$m$乗根ゆえ$\\Phi_m\\bigl(e(a/m)\\bigr) = 0$を満たす。したがって評価準同型$\\mathrm{ev}_{e(a/m)}\\colon \\mathbb{Q}[T] \\to K_m$の核は$(\\Phi_m(T))$を含み、同準同型定理により$K_m$上の$\\mathbb{Q}$-線形な環準同型（$1$を保つ）$\\sigma_a\\colon K_m \\to K_m$（$\\sigma_a(e(1/m)) = e(a/m)$）が良定義に定まる。$K_m$は体であるため$\\sigma_a$は必ず単射であり、さらに有限次元$\\mathbb{Q}$-ベクトル空間（$\\dim_{\\mathbb{Q}} K_m = \\varphi(m)$）上の$\\mathbb{Q}$-線形単射として自動的に全射、すなわち$\\sigma_a \\in \\operatorname{Aut}(K_m)$となる。ここで$e(a/m)$は$a \\bmod m$のみで決まり、$\\gcd(a, m) = \\gcd(b, m) = 1$のとき生成元$\\zeta_m$上で$(\\sigma_a\\sigma_b)(\\zeta_m) = \\sigma_a(\\zeta_m^b) = \\bigl(\\sigma_a(\\zeta_m)\\bigr)^b = \\zeta_m^{ab} = \\sigma_{ab}(\\zeta_m)$が成り立つから、$\\mathbb{Q}$上の環準同型として$K_m = \\mathbb{Q}(\\zeta_m)$全体で$\\sigma_a\\sigma_b = \\sigma_{ab}$となる。さらに$a \\bmod m \\in U_m := (\\mathbb{Z}/m\\mathbb{Z})^\\times$に応じて$\\sigma_a(\\zeta_m) = e(a/m)$が相異なる$\\varphi(m)$個を尽くし、かつ$\\#\\operatorname{Aut}(K_m) \\le [K_m : \\mathbb{Q}] = \\varphi(m)$であるから、$a \\bmod m \\mapsto \\sigma_a$は群同型$U_m \\xrightarrow{\\sim} \\operatorname{Gal}(K_m/\\mathbb{Q})$を与え、$K_m/\\mathbb{Q}$は可換なガロア群をもつ有限アーベル拡大となる。

一般の有限アーベル拡大$K/\\mathbb{Q}$をディリクレ$L$関数の積へ結びつけるため、本書では証明せずに**アンドリュー・V・サザーランド**（Andrew V. Sutherland）の2017年MIT講義録[\`[Sut17]\`](../references/bibliography.md#bib-sut17)から次の$2$つの標準定理を**一般の有限アーベル拡大（定理 88.1 (2)）に限り**適用する。第$1$はクロネッカー＝ウェーバーの定理（[\`[Sut17]\`](../references/bibliography.md#bib-sut17) Lecture 20, Theorem 20.1）であり、$\\mathbb{Q}$上の任意の有限アーベル拡大$K/\\mathbb{Q}$は、ある正整数$m \\in \\mathbb{N}$に対する円分体$K_m = \\mathbb{Q}(e(1/m))$の部分体$K \\subseteq K_m$として実現される。

第$2$は円分体の部分体のデデキントゼータ分解定理（[\`[Sut17]\`](../references/bibliography.md#bib-sut17) Lecture 19, Theorem 19.15）であり、円分体$K_m$の部分体$K \\subseteq K_m$に対してのみ適用する。部分体$K \\subseteq K_m$に対し、$\\operatorname{Gal}(K_m/K) := \\{\\sigma \\in \\operatorname{Aut}(K_m) : \\sigma|_K = \\operatorname{id}_K\\}$は$K$を各点固定する自己同型からなる部分群であり、同型$\\operatorname{Gal}(K_m/\\mathbb{Q}) \\cong U_m$のもとで$\\operatorname{Gal}(K_m/K)$上で自明となる法$m$のディリクレ指標の部分群を$X_K \\le \\widehat{U_m}$とおくと$\\#X_K = [K : \\mathbb{Q}]$となる。

[\`[Sut17]\`](../references/bibliography.md#bib-sut17)はディリクレ指標を導手となる最小の法で代表する規約を採っており、各$\\chi \\in X_K$（$\\bmod\\,m$）を<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)による導手$f_\\chi \\mid m$の原始代表$\\chi^* \\bmod f_\\chi$へ対応させれば、$\\operatorname{Re}(s) > 1$上で次の積表示が成り立つ。

$$
\\zeta_K(s) = \\prod_{\\chi \\in X_K} L(s, \\chi^*)
$$

法$m$の群$\\widehat{U_m}$で積を取り、最小の法をもつ原始代表へ戻す<!--mn:mn-88-1-->点と、$\\operatorname{Re}(s) > 0$上で極による零点の相殺が起きない点を確かめた上で、$2$次体（[\`[Sut17]\`](../references/bibliography.md#bib-sut17)の上記$2$定理を使わず<!--ref:dedekind-hecke#thm-56-2|第{n}章 定理 {n}.2-->[第56章 定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref-->および<!--ref:abelian-dedekind-short-intervals#sec-88-1|§{n}.1-->[§88.1](#sec-88-1)<!--/ref-->から直接従う）と有限アーベル拡大のデデキントゼータRHを定理としてまとめよう。

::: margin mn-88-1 | 原始代表へ戻す操作と誘導因子 | 最小の法をもつ原始代表へ戻す
$X_K$の元の積は法$m$の群$\\widehat{U_m}$の中で行われます。導手$f_{\\chi_1}, f_{\\chi_2} \\mid m$の原始代表$\\chi_1^*, \\chi_2^*$の単なる各点積自体は再び原始指標になるとは限らず、法$m$での積$\\chi_1\\chi_2$の導手を求めて原始代表$(\\chi_1\\chi_2)^*$を取り直す操作に対応します。主指標$\\chi_{0, m}$の原始代表は常に法$1$の自明指標$\\chi_{0, 1} \\equiv 1$（$L(s, \\chi_{0, 1}) = \\zeta(s)$）$1$個だけです。
:::

<a id="thm-88-1"></a>
> **定理 88.1（$2$次体および有限アーベル拡大のデデキントゼータRH）**
> <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとで次が成り立つ。
>
> 1. **$2$次体の素イデアル冪和とデデキントゼータRH**
>    無平方整数$D \\in \\mathbb{Z} \\setminus \\{0, 1\\}$に対する固定した$2$次体$K = \\mathbb{Q}(\\sqrt{D})$（基本判別式$\\Delta$）の素イデアル冪和$\\Psi_K(x) := \\sum_{\\mathfrak{p},\\, k \\ge 1,\\, (\\mathrm{N}\\mathfrak{p})^k \\le x}\\log\\mathrm{N}\\mathfrak{p}$は、すべての実数$x \\ge 1$で無条件に
>
>    $$
>    \\Psi_K(x) = \\psi(x) + \\psi(x, \\chi_\\Delta)
>    $$
>
>    を満たし、<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとですべての実数$x \\ge 2$に対して
>
>    $$
>    \\Psi_K(x) = x + O_K\\bigl(\\sqrt{x}(\\log x)^2\\bigr)
>    $$
>
>    が成り立つ（暗黙定数は$K$すなわち$\\Delta$に依存し、$\\Delta$一様ではない）。さらに$K$のデデキントゼータ関数$\\zeta_K(s)$は$\\mathbb{C} \\setminus \\{1\\}$上正則・$s = 1$に単純極を持つ有理型関数であり、$\\operatorname{Re}(s) > 0$における$\\zeta_K(s)$の零点はすべて臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$上に位置して、$0 < \\operatorname{Re}(s) < 1$の各点$s$で重複度等式
>
>    $$
>    \\operatorname{ord}_s(\\zeta_K)
>    = \\operatorname{ord}_s(\\zeta) + \\operatorname{ord}_s\\bigl(L(\\cdot, \\chi_\\Delta)\\bigr)
>    $$
>
>    が成り立つ。
> 2. **有限アーベル拡大への拡張**
>    [\`[Sut17]\`](../references/bibliography.md#bib-sut17) Lecture 20, Theorem 20.1 および Lecture 19, Theorem 19.15 のもとで、$\\mathbb{Q}$上の任意の有限アーベル拡大$K/\\mathbb{Q}$（$K \\subseteq K_m$、対応部分群$X_K \\le \\widehat{U_m}$）のデデキントゼータ関数$\\zeta_K(s)$は、$\\mathbb{C} \\setminus \\{1\\}$上正則・$s = 1$に単純極を持つ関数へ一意的に解析接続され、$\\operatorname{Re}(s) > 0$における$\\zeta_K(s)$の零点はすべて$\\operatorname{Re}(s) = \\frac{1}{2}$上に位置する。さらに$0 < \\operatorname{Re}(s) < 1$の各点$s$で$\\operatorname{ord}_s(\\zeta_K) = \\sum_{\\chi \\in X_K}\\operatorname{ord}_s\\bigl(L(\\cdot, \\chi^*)\\bigr)$が成り立つ。

**証明.** **(1)** $\\Psi_K(x)$に関する等式（$x \\ge 1$）および固定$K$の平方根誤差評価（$x \\ge 2$）は、<!--ref:abelian-dedekind-short-intervals#sec-88-1|§{n}.1-->[§88.1](#sec-88-1)<!--/ref-->の証明によってすでに示されている。次に$\\zeta_K(s)$の零点について、<!--ref:dedekind-hecke#thm-56-2|第{n}章 定理 {n}.2-->[第56章 定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref--> (2)より、$\\mathbb{C} \\setminus \\{1\\}$上で$\\zeta_K(s) = \\zeta(s)L(s, \\chi_\\Delta)$が成り立ち、$s = 1$は留数$L(1, \\chi_\\Delta) > 0$の単純極である。ここで$L(s, \\chi_\\Delta)$は$\\mathbb{C}$上の整関数であり、$\\zeta(s)$も$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上で正則であるから、$\\Omega_+$のどの点にも極が存在しない。

したがって<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (1)の局所因数分解により、すべての$s \\in \\Omega_+$で$\\operatorname{ord}_s(\\zeta_K) = \\operatorname{ord}_s(\\zeta) + \\operatorname{ord}_s\\bigl(L(\\cdot, \\chi_\\Delta)\\bigr)$が**非負整数同士の和として（極との相殺なしに）**成り立つ。よって$s \\in \\Omega_+$で$\\zeta_K(s) = 0$となるのは$\\zeta(s) = 0$または$L(s, \\chi_\\Delta) = 0$のときに限られる。$\\zeta(s)$はオイラー積（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)）と<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (1)より$\\operatorname{Re}(s) \\ge 1\\ (s \\ne 1)$に零点を持たず、$L(s, \\chi_\\Delta)$も<!--ref:unconditional-consequences#prop-87-1|第{n}章 命題 {n}.1-->[第87章 命題 87.1](./ch87-consequences-for-primes.md#prop-87-1)<!--/ref--> (2)より$\\operatorname{Re}(s) \\ge 1$に零点を持たない。そして$0 < \\operatorname{Re}(s) < 1$の零点は<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->よりすべて$\\operatorname{Re}(s) = \\frac{1}{2}$上にある。

**(2)** [\`[Sut17]\`](../references/bibliography.md#bib-sut17)の$2$定理を適用し、$K \\subseteq K_m$に対応する$X_K \\le \\widehat{U_m}$をとる。$X_K$の単位元$\\chi_{0, m}$の原始代表は法$1$の$\\chi_{0, 1}$（$L(s, \\chi_{0, 1}) = \\zeta(s)$）ただ$1$個であり、残るすべての$\\chi \\in X_K \\setminus \\{\\chi_{0, m}\\}$の原始代表$\\chi^* \\bmod f_\\chi$は導手$f_\\chi > 1$の非主指標である。<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (1)により各$L(s, \\chi^*)$（$\\chi \\in X_K \\setminus \\{\\chi_{0, m}\\}$）は$\\mathbb{C}$上の整関数であるから、積

$$
P_K(s) := \\zeta(s)\\prod_{\\substack{\\chi \\in X_K \\\\ \\chi \\ne \\chi_{0, m}}} L(s, \\chi^*)
$$

は$\\mathbb{C} \\setminus \\{1\\}$上で正則であり、$\\operatorname{Re}(s) > 1$で$\\zeta_K(s)$に一致する。したがって右辺$P_K(s)$によって$\\zeta_K(s)$の$\\mathbb{C} \\setminus \\{1\\}$全体への正則な解析接続が定義され、その一意性が一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref--> (2)）から従う。

$s = 1$では<!--ref:unconditional-consequences#prop-87-1|第{n}章 §{n}.1 命題 {n}.1-->[第87章 §87.1 命題 87.1](./ch87-consequences-for-primes.md#prop-87-1)<!--/ref--> (2)よりすべての$\\chi \\in X_K \\setminus \\{\\chi_{0, m}\\}$で$L(1, \\chi^*) \\ne 0$であるため、$\\operatorname{Res}_{s=1}\\zeta_K(s) = \\prod_{\\chi \\in X_K \\setminus \\{\\chi_{0, m}\\}} L(1, \\chi^*) \\ne 0$となり$s = 1$は単純極である。

また$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上ではすべての因子が極を持たず正則であるため、局所因数分解の位数加法性から$\\operatorname{ord}_s(\\zeta_K) = \\sum_{\\chi \\in X_K}\\operatorname{ord}_s\\bigl(L(\\cdot, \\chi^*)\\bigr)$（各項$\\ge 0$）が成り立つ。$\\chi = \\chi_{0, m}$の因子$\\zeta(s)$はオイラー積（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)）と<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (1)より、各$\\chi \\in X_K \\setminus \\{\\chi_{0, m}\\}$の因子$L(s, \\chi^*)$は<!--ref:unconditional-consequences#prop-87-1|第{n}章 §{n}.1 命題 {n}.1-->[第87章 §87.1 命題 87.1](./ch87-consequences-for-primes.md#prop-87-1)<!--/ref--> (2)より$\\operatorname{Re}(s) \\ge 1\\ (s \\ne 1)$に零点を持たず、<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->により$\\operatorname{Re}(s) > 0$の零点はすべて$\\operatorname{Re}(s) = \\frac{1}{2}$上にある。$\\blacksquare$

### 円分体$K_8$の具体例と射程の正確な境界

$m = 8$の円分体$K_8 = \\mathbb{Q}(e(1/8))$（拡大次数$\\varphi(8) = 4$）でこの分解を確かめよう。$\\widehat{U_8}$の$4$個の指標を導手と原始代表へ戻すと（<!--ref:dedekind-hecke#lem-56-2|第{n}章 補題 {n}.2-->[第56章 補題 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-2)<!--/ref-->）、導手$1$の$\\chi_{0, 1}$、導手$4$の$\\chi_{-4}$、および導手$8$の$\\chi_8, \\chi_{-8}$となり、

$$
\\zeta_{K_8}(s) = \\zeta(s)L(s, \\chi_{-4})L(s, \\chi_8)L(s, \\chi_{-8})
$$

が得られる。ここで原始代表へ戻さずに法$8$の指標のまま$\\prod_{\\chi \\bmod 8} L(s, \\chi)$を作るとどうなるだろうか。<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (2)より主指標$\\chi_{0, 8}$に因子$(1 - 2^{-s})$が掛かるため（$\\chi_{-4}$は$2 \\mid 4$ゆえ差が出ない）、法$8$へ統一した積は$(1 - 2^{-s})\\zeta_{K_8}(s)$となり、<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](./ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref--> (2)の$2\\mathcal{O}_{K_8} = \\mathfrak{p}_2^4$（$\\mathrm{N}(\\mathfrak{p}_2) = 2$）から生じる素イデアル因子$(1 - 2^{-s})^{-1}$を消して虚軸上で零点の重複度を増やしてしまう（新たな零点も含む。直接の検算は<!--ex:abelian-dedekind-short-intervals#exr-88-1|問題 {n}.1-->[問題 88.1](../exercises/ex88.md#exr-88-1)<!--/ex-->）。

最後に<!--ref:abelian-dedekind-short-intervals#thm-88-1|定理 {n}.1-->[定理 88.1](#thm-88-1)<!--/ref-->の射程を正確に区切っておこう。$K_8$（$4$次）や一般の円分体$K_m$（$\\varphi(m)$次）がいずれも有限アーベル拡大であるように、「高次拡大$=$非アーベル拡大」とするのは誤りである。

一方で、<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->で例に挙げた$3$次体$\\mathbb{Q}(\\sqrt[3]{2})$は非ガロア拡大であり、その分解体$\\mathbb{Q}(\\sqrt[3]{2}, e(1/3))$（ガロア群が$3$次対称群$S_3$に同型となる$6$次非アーベル拡大）とアルティン$L$関数については<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->で扱う。<!--ref:abelian-dedekind-short-intervals#thm-88-1|定理 {n}.1-->[定理 88.1](#thm-88-1)<!--/ref-->の射程は$\\mathbb{Q}$上の有限アーベル拡大に限られるため、一般の非ガロア拡大や非アーベル拡大のデデキントゼータ関数、あるいは高次の保型$L$関数に対するGRHまでは、<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->と同定理の分解だけからは証明されない。また、2026年12月12日に公表された別系統の全数体への拡張[\`[OAI26]\`](../references/bibliography.md#bib-oai26)（\`openai/math\` family 384）については、一律に未解決と括らずに<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->でその対象範囲と検証段階を検討する。

---

<a id="sec-88-3"></a>
## §88.3 短区間の素数とルジャンドル予想の壁

::: prereq
### チェビシェフ関数と$\\psi(x) - \\vartheta(x)$および零点個数公式 | <!--ref:prime-map#def-3-1|第{n}章 定義 {n}.1-->[第3章 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->・<!--ref:prime-map#lem-3-1|補題 {n}.1-->[補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->・<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#def-17-1|定義 {n}.1-->[定義 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-1)<!--/ref-->・<!--ref:zeros#thm-17-3|定理 {n}.3-->[定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->
素数計数関数$\\vartheta(x), \\psi(x)$の定義、$0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x$、非自明零点の共役対称性と中点規約の零点計数関数$N(T)$、および$N(T) = \\frac{T}{2\\pi}\\log\\frac{T}{2\\pi e} + O(\\log T)$。

### リーマン予想と平方根誤差の同値性・帰着定理 | <!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->
RHと$\\psi(x) = x + O\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$の同値性、および$\\zeta(s)$のRH。

### 固定法における素数階段の平方根誤差評価 | <!--ref:unconditional-consequences#thm-87-2|第{n}章 §{n}.4 定理 {n}.2-->[第87章 §87.4 定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->
$q = 1$を含む固定法での$\\psi(x), \\vartheta(x)$の平方根誤差評価。
:::

前節までは区間$[1, x]$を固定したまま**何を数えるかを変え**、算術級数から$2$次体の素イデアル冪和、さらに有限アーベル拡大のデデキントゼータ関数へと平方根誤差と零点評価を広げてきた。ここからはもう一方の方向へ転じ、素イデアルや有限アーベル拡大に関する前節までの結果（および[\`[Sut17]\`](../references/bibliography.md#bib-sut17)）を一切仮定せず、有理素数$p \\in \\mathcal{P}$と$\\zeta(s)$のRH（<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->）だけに戻る。そして**数える区間を短くする**とき、すなわち$[1, x]$を幅$h$の短区間へ縮めて主項が$x$から$h$へ小さくなるとき、どの段階でRHからの誤差の上界が主項$h$より大きくなって素数存在を保証できなくなるのかを見定めよう。

### 大域評価の差から従う短区間

大域的な誤差評価$\\psi(x) = x + O\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$が全$x \\ge 2$で成り立つなら、少し離れた$2$点$x$と$x + h$の差$\\psi(x + h) - \\psi(x) = \\sum_{x < n \\le x + h}\\Lambda(n)$をとるだけで、十分に広い半開区間$(x, x + h]$には素数冪が現れる。しかし短区間では$\\psi$の跳び$\\psi(x + h) - \\psi(x) > 0$だけでは素数の存在を結論できない。実際、半開区間$(8, 9]$では$9 = 3^2$によって$\\psi(9) - \\psi(8) = \\Lambda(9) = \\log 3 > 0$となるにもかかわらず、$(8, 9]$内に素数は$1$つも存在しない（$\\vartheta(9) - \\vartheta(8) = 0$）。そこで<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)を用いて高次素数冪$p^k$（$k \\ge 2$）を除いた$\\vartheta$へ移す。また、差$\\vartheta(x + h) - \\vartheta(x) = \\sum_{x < p \\le x + h}\\log p$が数えるのは右端を含む半開区間$(x, x + h]$であるから、後続の定理やルジャンドル予想に合わせて右端を含まない**開区間**$(x, x + h)$内の素数を保証するには、この端点の違いを混同せず、右端$x + h$自身が素数である場合の寄与（高々$\\log(x + h)$）も差し引いておく必要がある。

<a id="prop-88-1"></a>
> **命題 88.1（大域平方根誤差の差による短区間の素数存在）**
> <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとで、ある絶対定数$C_0 > 0$が存在して、すべての実数$x \\ge 4$および$C_0\\sqrt{x}(\\log x)^2 \\le h \\le x$に対して
>
> $$
> \\vartheta(x + h) - \\vartheta(x) > 0
> $$
>
> が成り立ち、とくに開区間$(x, x + h)$に少なくとも$1$個の素数$p$が存在する。

**証明.** <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->と<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->（または<!--ref:unconditional-consequences#thm-87-2|第{n}章 §{n}.4 定理 {n}.2-->[第87章 §87.4 定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->の$q = 1$）および<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)より、絶対定数$B \\ge 1$が存在してすべての実数$y \\ge 2$で$\\lvert\\vartheta(y) - y\\rvert \\le B\\sqrt{y}(\\log y)^2$が成り立つ。

$x \\ge 4$かつ$0 < h \\le x$のとき、$x + h \\le 2x$より$\\sqrt{x + h} \\le \\sqrt{2}\\sqrt{x}$かつ$\\log(x + h) \\le \\log(2x) \\le 2\\log x$（$\\log x \\ge \\log 4 > \\log 2$より）である。したがって

$$
\\begin{aligned}
\\vartheta(x + h) - \\vartheta(x)
&\\ge h - B\\sqrt{x + h}\\bigl(\\log(x + h)\\bigr)^2 - B\\sqrt{x}(\\log x)^2 \\\\
&\\ge h - B(4\\sqrt{2} + 1)\\sqrt{x}(\\log x)^2
\\end{aligned}
$$

が成り立つ。さらに右端の点$x + h$自身が素数であったとしてもその寄与は高々$\\log(x + h) \\le 2\\log x$である。$x \\ge 4$では$\\sqrt{x}\\log x \\ge 2\\log 4 = \\log 16 > 1$の両辺に$\\log x > 0$を掛けて$\\sqrt{x}(\\log x)^2 > \\log x$となるから、$C_0 := B(4\\sqrt{2} + 1) + 2$と選べば$h \\ge C_0\\sqrt{x}(\\log x)^2$のもとで

$$
\\begin{aligned}
\\sum_{x < p < x + h} \\log p
&\\ge \\vartheta(x + h) - \\vartheta(x) - \\log(x + h) \\\\
&\\ge 2\\sqrt{x}(\\log x)^2 - 2\\log x > 0
\\end{aligned}
$$

が従い、開区間$(x, x + h)$に少なくとも$1$つの素数$p$が存在する。$\\blacksquare$

### ドゥデク・グレニエ・モルテニの定理と片側区間への移行

<!--ref:abelian-dedekind-short-intervals#prop-88-1|命題 {n}.1-->[命題 88.1](#prop-88-1)<!--/ref-->では階段関数$\\vartheta$の$2$点$x + h$と$x$における大域誤差評価をそのまま差し引いたため、不連続な打ち切りに伴う高い零点の寄与を抑え込めず、保証できる全幅$h$に$(\\log x)^2$が残った。これに対し、中心$u$からのずれ$v = m - u$に対し、半幅$H > 0$の**区分的に線形な三角の重み**$K(v; H) = \\max\\{H - \\lvert v\\rvert, 0\\}$（$v = 0$で最大値$H$をとり、$\\lvert v\\rvert \\ge H$で$0$）を付けた和$\\sum_{m \\ge 1}\\Lambda(m)K(m - u; H)$を考える。区間端で重みを急に打ち切ると端の段差に大きな高さ$\\lvert\\gamma\\rvert$をもつ非自明零点$\\rho = \\frac{1}{2} + i\\gamma$の寄与が残るが、両端$\\lvert v\\rvert = H$に近づくほど連続的に$0$へ下がる重みに沿って足し合わせれば、各零点$1$個ずつで見ても速く振動する波の山と谷の寄与が打ち消し合って急な端点のある場合より抑えられ、大域誤差の差からでは消えない対数因子を$1$つ節約できる。もっとも、この和には$\\Lambda(m)$を通じて高次の素数冪$m = p^k$（$k \\ge 2$）も入るため、和が正になっても直ちに区間$\\lvert p - u\\rvert < H$内の素数の存在は従わず、高次素数冪の差し引きや零点和の定量評価まで含めて素数の存在を導くにはさらなる精密な評価を要する。

**エイドリアン・W・ドゥデク**（Adrian W. Dudek）、**ロイック・グレニエ**（Loïc Grenié）、**ジュゼッペ・モルテニ**（Giuseppe Molteni）の2015年の論文[\`[DGM15]\`](../references/bibliography.md#bib-dgm15)（arXiv:1503.05403v2）Theorem 1.1 は、この区分的に線形な三角の重みを用いて、RHの仮定のもとですべての実数$u \\ge 2$に対し、中心付き開区間$\\lvert p - u\\rvert < \\bigl(\\frac{1}{2} + \\frac{2}{\\log u}\\bigr)\\sqrt{u}\\log u$に素数$p$が存在することを明示定数付きで与えている。本書では[\`[DGM15]\`](../references/bibliography.md#bib-dgm15) Theorem 1.1 の証明は行わず、<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->で得られた$\\zeta(s)$のRHと組み合わせて同定理の結論を適用する。

一方、すべての$u \\ge 2$で成り立つ中心付き開区間$\\lvert p - u\\rvert < R(u)$から片側開区間$(x, x + h)$へ移す段階は、任意の固定した定数$C > 1$と十分大きい実数$x$に対して中心$u$を区間の中点$u = x + \\frac{h}{2}$へ置き換えることで本書内で直接証明する。その際、区間の中点からの距離である半幅<!--mn:mn-88-2-->が全幅$h$の半分$\\frac{h}{2}$になる点に注意すれば、固定した定数$C > 1$と十分大きいすべての実数$x \\ge x_0(C)$に対する開区間$(x, x + C\\sqrt{x}\\log x)$内の素数存在が従う。

::: margin mn-88-2 | 開区間の半幅と全幅の対応 | 区間の中点からの距離である半幅
不等式$\\lvert p - u\\rvert < R(u)$は中心$u$・半幅$R(u)$（全幅$2R(u)$）の開区間を表します。片側区間$(x, x + h)$（$h = C\\sqrt{x}\\log x$）の中点$u = x + \\frac{h}{2} > x \\ge 2$からの半幅は$\\frac{h}{2} = \\frac{C}{2}\\sqrt{x}\\log x$です。一方、$R(u) \\sim \\frac{1}{2}\\sqrt{x}\\log x$であるうえ、$u > x \\ge 2$では常に$R(u) > \\frac{1}{2}\\sqrt{u}\\log u > \\frac{1}{2}\\sqrt{x}\\log x$となるため$C = 1$でも$R(u) \\le \\frac{h}{2}$は成り立たず、中点からの保証区間を$(x, x + h)$に含めるには$\\frac{C}{2} > \\frac{1}{2}$すなわち$C > 1$をとる必要があります。
:::

<a id="thm-88-2"></a>
> **定理 88.2（全点での短区間素数評価と片側区間への移行）**
> <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとで次が成り立つ。
>
> 1. **全実数$u \\ge 2$における中心付き短区間評価**
>    [\`[DGM15]\`](../references/bibliography.md#bib-dgm15) Theorem 1.1 により、すべての実数$u \\ge 2$に対して
>
>    $$
>    \\lvert p - u\\rvert
>    < R(u)
>    := \\left(\\frac{1}{2} + \\frac{2}{\\log u}\\right)\\sqrt{u}\\log u \\tag{88.1}
>    $$
>
>    を満たす素数$p \\in \\mathcal{P}$が存在する。
> 2. **片側短区間$(x, x + C\\sqrt{x}\\log x)$への適用**
>    任意の固定した定数$C > 1$に対して閾値$x_0(C) \\ge 2$が存在し、すべての実数$x \\ge x_0(C)$に対して開区間$\\bigl(x,\\, x + C\\sqrt{x}\\log x\\bigr)$は少なくとも$1$個の素数$p$を含む。

**証明.** **(1)** <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->が確立した$\\zeta(s)$のRHのもとで、[\`[DGM15]\`](../references/bibliography.md#bib-dgm15) Theorem 1.1 をそのまま適用して得られる。

**(2)** $C > 1$を固定し、$x \\ge 2$に対して$h := C\\sqrt{x}\\log x$および中点$u := x + \\frac{h}{2} > x \\ge 2$とおく。開区間$(x, x + h)$は中心$u$・半幅$\\frac{h}{2} = \\frac{C}{2}\\sqrt{x}\\log x$の開区間$\\bigl(u - \\frac{h}{2},\\, u + \\frac{h}{2}\\bigr)$である。

$x \\to \\infty$のとき$\\frac{h}{2x} = \\frac{C\\log x}{2\\sqrt{x}} \\to 0$であるから、

$$
\\begin{aligned}
\\frac{\\sqrt{u}}{\\sqrt{x}}
&= \\sqrt{1 + \\frac{h}{2x}} \\xrightarrow{x \\to \\infty} 1, \\\\
\\frac{\\log u}{\\log x}
&= 1 + \\frac{\\log\\bigl(1 + \\frac{h}{2x}\\bigr)}{\\log x} \\xrightarrow{x \\to \\infty} 1, \\\\
\\frac{1}{2} + \\frac{2}{\\log u}
&\\xrightarrow{x \\to \\infty} \\frac{1}{2}
\\end{aligned}
$$

が成り立つ。したがって比を調べると

$$
\\lim_{x \\to \\infty} \\frac{R(u)}{\\sqrt{x}\\log x}
= \\lim_{x \\to \\infty}\\left(\\frac{1}{2} + \\frac{2}{\\log u}\\right)\\frac{\\sqrt{u}}{\\sqrt{x}}\\cdot\\frac{\\log u}{\\log x}
= \\frac{1}{2}
$$

となる。仮定$C > 1$より$\\frac{1}{2} < \\frac{C}{2}$であるから、ある閾値$x_0(C) \\ge 2$が存在して、すべての$x \\ge x_0(C)$で$R(u) \\le \\frac{C}{2}\\sqrt{x}\\log x = \\frac{h}{2}$が成り立つ。よって(1)で保証される素数$p$は$\\lvert p - u\\rvert < R(u) \\le \\frac{h}{2}$、すなわち$x < p < x + h$を満たす。$\\blacksquare$

ここで係数$C > 1$の条件を取り違えて$0 < C \\le 1$とすると、$u = x + \\frac{h}{2} > x \\ge 2$で常に$R(u) > \\frac{1}{2}\\sqrt{x}\\log x \\ge \\frac{C}{2}\\sqrt{x}\\log x = \\frac{h}{2}$となるため、<!--ref:abelian-dedekind-short-intervals#thm-88-2|定理 {n}.2-->[定理 88.2](#thm-88-2)<!--/ref--> (1)の中点区間だけでは$(x, x + h)$への包含が成り立たなくなる（明示的な$x_0(2)$の計算とともに<!--ex:abelian-dedekind-short-intervals#exr-88-2|問題 {n}.2-->[問題 88.2](../exercises/ex88.md#exr-88-2)<!--/ex-->で確かめる）。

### ルジャンドル予想の壁と本章の到達範囲

任意の正整数$n \\in \\mathbb{N}$に対して連続平方数の間の開区間$\\bigl(n^2,\\, (n + 1)^2\\bigr)$に必ず素数$p$が存在するかという問いが、**ルジャンドル予想**（Legendre's conjecture）である。この区間に<!--ref:abelian-dedekind-short-intervals#thm-88-2|定理 {n}.2-->[定理 88.2](#thm-88-2)<!--/ref--> (1)の式(88.1)を当てはめてみよう。

区間$(n^2, n^2 + 2n + 1)$の中点は$u_n := n^2 + n + \\frac{1}{2}$、半幅は$w_n := n + \\frac{1}{2}$（全幅$2n + 1$）である。たとえば$n = 10$（区間$(100, 121)$には実際に$101, 103, 107, 109, 113$の$5$個の素数がある）では半幅$w_{10} = 10.5$に対して$R(110.5) > 40$と区間の外にはみ出す。一般の$n \\to \\infty$でも$\\sqrt{u_n} = w_n\\sqrt{1 + \\frac{1}{4w_n^2}} = w_n\\bigl(1 + O(n^{-2})\\bigr)$および$\\log u_n = 2\\log n + O(n^{-1})$であるから、保証半径$R(u_n)$と半幅$w_n$の比は

$$
\\frac{R(u_n)}{w_n}
= \\left(\\frac{1}{2} + \\frac{2}{\\log u_n}\\right)\\frac{\\sqrt{u_n}}{w_n}\\log u_n
= \\log n + 2 + O(n^{-1})
$$

となり、<!--ref:abelian-dedekind-short-intervals#thm-88-2|定理 {n}.2-->[定理 88.2](#thm-88-2)<!--/ref--> (1)による素数の保証半径$R(u_n)$と半幅$w_n$の比は$R(u_n)/w_n \\sim \\log n$となって、両者の間に$\\log n$倍の隙間が残る（係数$\\frac{1}{2}$と$\\log(n^2) = 2\\log n$の$2$が打ち消し合って主項が$1 \\cdot \\log n$になる）。

この対数因子$\\log n$が項別評価のどの箇所で生じるのかを、明示公式の低い零点の寄与から確認しておこう。$x = n^2$（よって$\\sqrt{x} = n$）、幅$h \\asymp n$とおき、各非自明零点$\\rho = \\frac{1}{2} + i\\gamma$に対応する差分項$-\\frac{(x + h)^\\rho - x^\\rho}{\\rho}$を考える。高さ$0 < \\lvert\\gamma\\rvert \\le n$の低い零点に限ってみても、区間$[x, x + h]$上で$\\lvert t^{\\rho - 1}\\rvert = t^{-1/2} \\le \\frac{1}{\\sqrt{x}}$が成り立つから、

$$
\\begin{aligned}
\\left\\lvert\\frac{(x + h)^\\rho - x^\\rho}{\\rho}\\right\\rvert
&= \\left\\lvert\\int_x^{x + h} t^{\\rho - 1}\\,dt\\right\\rvert \\\\
&\\le \\frac{h}{\\sqrt{x}}
\\end{aligned}
$$

という上界が得られる（$x = n^2,\\ h \\asymp n$では$\\frac{h}{\\sqrt{x}} = \\frac{h}{n} \\asymp 1$）。一方、$0 < \\lvert\\gamma\\rvert \\le n$を満たす$\\zeta(s)$の非自明零点の重複度込み総数を$M(n)$とおく。<!--ref:zeros#def-17-1|第{n}章 定義 {n}.1-->[第17章 定義 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-1)<!--/ref--> (2)の$N(T)$は境界高さ$\\gamma = T$上の零点を重み$\\frac{1}{2}$で数える中点規約を採るため$M(n) = 2N(n)$とは等置できないが、<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (1)・(3)の共役対称性と中点規約からすべての整数$n \\ge 1$で$2N(n) \\le M(n) \\le 2N(n + 1)$が成り立ち、<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (2)により$n \\to \\infty$で

$$
M(n) \\sim \\frac{n}{\\pi}\\log n
$$

が従う。

したがって、$\\operatorname{Re}(\\rho) = \\frac{1}{2}$のもとで高さ$0 < \\lvert\\gamma\\rvert \\le n$の零点から来る部分を$1$項ずつ同じ上界$\\frac{h}{\\sqrt{x}}$で見積もった値$M(n)\\frac{h}{\\sqrt{x}} = \\frac{M(n)}{n}h$だけでも、$n \\to \\infty$で$\\sim \\frac{\\log n}{\\pi}h$となり、区間幅$h$（ルジャンドル区間では$h = 2n + 1 \\asymp n$）の約$\\frac{\\log n}{\\pi}$倍に達する。なお、この$M(n)\\frac{h}{\\sqrt{x}}$は高さ$0 < \\lvert\\gamma\\rvert \\le n$の部分に対する項別見積もりの和に限られ、全誤差の上界や下界を与えるものでも、真の誤差の下界を主張するものでもない。実際の零点和では異なる高さ$\\gamma$の振動項$t^{i\\gamma}$が位相を変えながら足し合わされるため、上の計算は零点間の相殺に踏み込まず項別の上界だけを足す見積もりでは$\\log n$因子が残る仕組みを説明するにとどまる。

こうして本章では、前章の平方根誤差を二つの方向から試した。何を数えるかを変える方向では、固定$2$次体の素イデアル冪和$\\Psi_K(x) = \\psi(x) + \\psi(x, \\chi_\\Delta) = x + O_K\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$とデデキントゼータ関数のRH（<!--ref:abelian-dedekind-short-intervals#thm-88-1|§{n}.2 定理 {n}.1-->[§88.2 定理 88.1](#thm-88-1)<!--/ref--> (1)）、および[\`[Sut17]\`](../references/bibliography.md#bib-sut17)を併用した有限アーベル拡大のデデキントゼータRH（同定理(2)）を確立した。数える区間を短くする方向では、有理素数へ戻って[\`[DGM15]\`](../references/bibliography.md#bib-dgm15)を併用し、全$u \\ge 2$の中心付き区間評価と固定$C > 1$・十分大きい$x \\ge x_0(C)$の片側短区間$(x, x + C\\sqrt{x}\\log x)$における素数存在（<!--ref:abelian-dedekind-short-intervals#thm-88-2|定理 {n}.2-->[定理 88.2](#thm-88-2)<!--/ref-->）を導くとともに、幅$2n + 1$（半幅$w_n = n + \\frac{1}{2}$）のルジャンドル区間$\\bigl(n^2, (n + 1)^2\\bigr)$では素数の保証半径$R(u_n)$と半幅$w_n$の比が$R(u_n)/w_n \\sim \\log n$となる壁を確認した。

一方で、動く法や導手$q$に対して$x = O\\bigl((\\log q)^2\\bigr)$という極めて小さい領域で最小平方非剰余や素数判定の証人を探す問いは、固定体・固定法や$x \\to \\infty$の短区間とは別系統の課題として残る。<!--ch:least-nonresidue-primality-->[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->では再び単一の指標和に立ち返り、導手に一様な平滑化明示公式へ切り替えることで、ディリクレGRHから実際に対数の$2$乗尺度の上界を定理として導く。また、ルジャンドル区間で素数の保証半径と半幅の比に残る対数因子$\\log n$の壁と、<!--ref:abelian-dedekind-short-intervals#sec-88-2|§{n}.2-->[§88.2](#sec-88-2)<!--/ref-->で区切った非アーベル拡大や高次保型$L$関数への射程の境界は、RHの先にある未開拓領域（<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）へとつながっている。

---

<a id="sec-88-4"></a>
## §88.4 演習問題

---

<a id="col-88-01"></a>
::: info 章末余白コラム：クラメールの確率模型と短区間素数の壁
スウェーデンの数学者**ハラルド・クラメール**（Harald Cramér）は1936年の論文[\`[Cra36]\`](../references/bibliography.md#bib-cra36)において、素数分布の揺らぎと連続素数の間隔を考察するための発見的な確率模型を用いた。この模型では、各整数$n \\ge 3$に対して「$n$が選ばれる」か否かを、互いに独立で確率$\\frac{1}{\\log n}$のベルヌーイ試行として扱う。

定数$A > 0$を固定し、十分大きい実数$x$に対して幅$h = A(\\log x)^2$をとるとき、この独立試行のもとで区間$(x, x + h]$から$1$つも数が選ばれない確率$P_0(x, h) := \\prod_{x < n \\le x + h}\\bigl(1 - \\frac{1}{\\log n}\\bigr)$の対数を見積もってみよう。各$x < n \\le x + h$では$\\log n = \\log x + O\\bigl(\\frac{h}{x}\\bigr)$ゆえ$\\frac{1}{\\log n} = \\frac{1}{\\log x} + O\\bigl(\\frac{h}{x(\\log x)^2}\\bigr)$であり、$\\log\\bigl(1 - \\frac{1}{\\log n}\\bigr) = -\\frac{1}{\\log n} + O\\bigl(\\frac{1}{(\\log n)^2}\\bigr)$と展開できる。区間$(x, x + h]$に含まれる整数の個数が$h + O(1)$個であることから、和をとれば

$$
\\begin{aligned}
\\log P_0(x, h)
&= -\\frac{h}{\\log x} + O\\!\\left(\\frac{h}{(\\log x)^2} + \\frac{1}{\\log x}\\right) \\\\
&= -A\\log x + O_A(1)
\\end{aligned}
$$

が得られる。指数部に$O_A(1)$が残るため$P_0(x, h)$と$x^{-A}$の漸近同値（$\\sim$）が従うわけではないものの、$P_0(x, h) \\asymp_A x^{-A}$と同程度の冪で減衰する。そこで大きな実数$X$に対し、区間$[X, 2X]$内の整数の始点$x$が$1$個でも空区間$\\bigl(x,\\, x + A(\\log x)^2\\bigr]$をもつ確率を模型上で見積もると、始点ごとの確率の和で抑えても$O_A(X \\cdot X^{-A}) = O_A(X^{1 - A})$となり、$A > 1$ならば$X \\to \\infty$で$0$に近づく。もちろんこの計算から実際の素数について何かを結論することはできないが、最大素数間隔が$O\\bigl((\\log p_n)^2\\bigr)$程度に収まるのではないかという直観（およびルジャンドル予想の区間幅$2n + 1$が$(\\log(n^2))^2$よりはるかに広いという見立て）の背景になっている。

しかし独立試行による確率模型は、決定論的な素数の振る舞いとは大きく異なる。たとえば独立試行では隣り合う整数$n$と$n + 1$が同時に選ばれる事象や、偶数・$3$の倍数など小さな素数の倍数が選ばれる事象にも正の確率が割り当てられるが、実際の素数は小さな素数による整除制約を厳格に受ける。

さらに数学の証明という観点からは、確率模型が示唆する見通しと、定理として証明された保証を厳密に区別しなければならない。<!--ref:verification-stages#sec-86-4|第{n}章 §{n}.4-->[第86章 §86.4](./ch86-verification-stages.md#sec-86-4)<!--/ref-->で整理した検証段階のもとでのRH（<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->）と[\`[DGM15]\`](../references/bibliography.md#bib-dgm15)から証明される<!--ref:abelian-dedekind-short-intervals#thm-88-2|定理 {n}.2-->[定理 88.2](#thm-88-2)<!--/ref-->の短区間幅$\\asymp \\sqrt{x}\\log x$と比べると、幅の比はルジャンドル予想の区間幅$2n + 1$（$x = n^2$）に対して$\\log n$倍程度、クラメール模型の尺度$(\\log x)^2$に対して$\\frac{\\sqrt{x}}{\\log x}$倍程度である。このように、本章で確立した定理からはルジャンドル予想や$O\\bigl((\\log p_n)^2\\bigr)$の素数間隔評価は従わない。
:::
`,e=`# 第<!--chnum:abelian-dedekind-short-intervals-->88<!--/chnum-->章 演習問題

<a id="exr-88-1"></a>
### 問題 88.1（計算・証明｜★★☆）
<!--ref:abelian-dedekind-short-intervals#thm-88-1|第{n}章 §{n}.2 定理 {n}.1-->[第88章 §88.2 定理 88.1](../chapters/ch88-abelian-fields-and-short-interval-primes.md#thm-88-1)<!--/ref-->および円分体$K_8 := \\mathbb{Q}(e(1/8))$について、次の各問に答えよ。

1. $K_8$が$3$つの$2$次体$\\mathbb{Q}(i),\\ \\mathbb{Q}(\\sqrt{2}),\\ \\mathbb{Q}(\\sqrt{-2})$を含むことを確かめ、<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](../chapters/ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref--> (2)による全素数$p \\in \\mathcal{P}$での$\\zeta_{K_8}(s)$の局所オイラー因子を計算して、[\`[Sut17]\`](../references/bibliography.md#bib-sut17)の一般分解定理を用いずに$\\operatorname{Re}(s) > 1$で第$1$式が成り立つことを示せ。さらに右辺の各因子の正則性から$\\zeta_{K_8}(s)$が$\\mathbb{C} \\setminus \\{1\\}$へ一意的に正則接続されることを示し、$\\mathbb{C} \\setminus \\{1\\}$全体で

   $$
   \\begin{aligned}
   \\zeta_{K_8}(s) &= \\zeta(s)L(s, \\chi_{-4})L(s, \\chi_8)L(s, \\chi_{-8}), \\\\
   \\zeta_{K_8}(s)\\,\\zeta(s)^2 &= \\zeta_{\\mathbb{Q}(i)}(s)\\,\\zeta_{\\mathbb{Q}(\\sqrt{2})}(s)\\,\\zeta_{\\mathbb{Q}(\\sqrt{-2})}(s)
   \\end{aligned}
   $$

   が成り立つことを証明せよ。
2. 法$8$の$4$個のディリクレ指標を原始代表へ戻さずにそのまま掛け合わせた積$P_8(s) := \\prod_{\\chi \\bmod 8} L(s, \\chi)$について、まず$\\mathbb{C} \\setminus \\{1\\}$全体での積の等式$P_8(s) = (1 - 2^{-s})\\zeta_{K_8}(s)$を導き、$\\zeta_{K_8}(s) \\ne 0$なる点での比$P_8(s)/\\zeta_{K_8}(s)$と除去可能特異点への正則延長を求めたうえで、$P_8(s)$が虚軸$\\operatorname{Re}(s) = 0$上で$\\zeta_{K_8}(s)$より余分に持つ零点（$s = 0$での重複度の変化を含む）をすべて決定せよ。さらに非主指標でも誘導によって因子が変わる例として、$\\chi_{-4}$から誘導される法$12$の指標$\\chi := \\chi_{0, 12}\\chi_{-4}$について$\\mathbb{C}$全体での積の等式、$L(s, \\chi_{-4}) \\ne 0$なる点での比$L(s, \\chi)/L(s, \\chi_{-4})$と除去可能特異点への正則延長、および虚軸上の追加零点を求めよ。

::: details ヒント
1. $\\omega_8 := e(1/8) = \\frac{1 + i}{\\sqrt{2}}$とおき、$\\omega_8^2$と$\\omega_8 \\pm \\omega_8^{-1}$を計算します。オイラー因子は$p = 2$、$p \\equiv 1 \\pmod 8$、$p \\equiv 3, 5, 7 \\pmod 8$の別に比較して$\\operatorname{Re}(s) > 1$の第$1$式を得ます。$\\mathbb{C} \\setminus \\{1\\}$への一意正則接続には一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](../chapters/ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref--> (2)）、第$2$式には<!--ref:dedekind-hecke#lem-56-2|第{n}章 補題 {n}.2-->[第56章 補題 56.2](../chapters/ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-2)<!--/ref-->・<!--ref:dedekind-hecke#thm-56-2|定理 {n}.2-->[定理 56.2](../chapters/ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref-->を使います。
2. <!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (2)と<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](../chapters/ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (1)から全域の積の等式を導き、比は分母非零点で定義して<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](../chapters/ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (1)で延長します。追加零点の単純性は導関数$(1 - 2^{-s})'$と$(1 + 3^{-s})'$、$s = 0$の位数は<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](../chapters/ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (2)のパリティ$\\mathfrak{a}$で判定します。
:::

::: details 解答
1. **$3$つの$2$次体の包含**：$\\omega_8 := e(1/8) = \\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4} = \\frac{1 + i}{\\sqrt{2}} \\in K_8$とおく。$\\omega_8^2 = e(1/4) = i \\in K_8$ゆえ$\\mathbb{Q}(i) \\subseteq K_8$である。また$\\omega_8^{-1} = \\frac{1 - i}{\\sqrt{2}} \\in K_8$であるから、

   $$
   \\begin{aligned}
   \\omega_8 + \\omega_8^{-1} &= \\sqrt{2} \\in K_8, \\\\
   \\omega_8 - \\omega_8^{-1} &= i\\sqrt{2} = \\sqrt{-2} \\in K_8
   \\end{aligned}
   $$

   となり、$\\mathbb{Q}(\\sqrt{2}),\\ \\mathbb{Q}(\\sqrt{-2}) \\subseteq K_8$も成り立つ。

   **$\\zeta_{K_8}(s)$のオイラー因子と積公式**：<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](../chapters/ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref--> (2)（$m = 8 = 2^3$）より、各素数$p$の上にある素イデアルの個数$g$と剰余次数$f$は次のように決まる：
   - $p = 2$：$a = 3,\\ h = 1$より$e = \\varphi(8) = 4,\\ f = 1,\\ g = 1$。よって$\\mathrm{N}(\\mathfrak{p}) = 2$の素イデアル$1$個があり、局所因子は$(1 - 2^{-s})^{-1}$。
   - $p \\equiv 1 \\pmod 8$：$a = 0,\\ h = 8$より$f = \\operatorname{ord}_{U_8}(p) = 1,\\ g = 4$。よって$\\mathrm{N}(\\mathfrak{p}_i) = p$の$4$個があり、局所因子は$(1 - p^{-s})^{-4}$。
   - $p \\equiv 3, 5, 7 \\pmod 8$：$p \\not\\equiv 1 \\pmod 8$かつ$p^2 \\equiv 1 \\pmod 8$より$f = 2,\\ g = 2$。よって$\\mathrm{N}(\\mathfrak{p}_i) = p^2$の$2$個があり、局所因子は$(1 - p^{-2s})^{-2}$。

   一方、$\\operatorname{Re}(s) > 1$における積$\\zeta(s)L(s, \\chi_{-4})L(s, \\chi_8)L(s, \\chi_{-8})$の素数$p$での局所因子を<!--ref:dedekind-hecke#lem-56-2|第{n}章 補題 {n}.2-->[第56章 補題 56.2](../chapters/ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-2)<!--/ref-->の指標値を用いて計算する（表内では記号を見やすく表す）：

   | $p$の条件 | $\\chi_{-4}(p)$ | $\\chi_8(p)$ | $\\chi_{-8}(p)$ | 積の局所因子 |
   | :--- | :--- | :--- | :--- | :--- |
   | $p = 2$ | $0$ | $0$ | $0$ | $(1 - 2^{-s})^{-1}$ |
   | $p \\equiv 1 \\pmod 8$ | $+1$ | $+1$ | $+1$ | $(1 - p^{-s})^{-4}$ |
   | $p \\equiv 3 \\pmod 8$ | $-1$ | $-1$ | $+1$ | $(1 - p^{-s})^{-2}(1 + p^{-s})^{-2} = (1 - p^{-2s})^{-2}$ |
   | $p \\equiv 5 \\pmod 8$ | $+1$ | $-1$ | $-1$ | $(1 - p^{-s})^{-2}(1 + p^{-s})^{-2} = (1 - p^{-2s})^{-2}$ |
   | $p \\equiv 7 \\pmod 8$ | $-1$ | $+1$ | $-1$ | $(1 - p^{-s})^{-2}(1 + p^{-s})^{-2} = (1 - p^{-2s})^{-2}$ |

   どの素数$p$でも$\\zeta_{K_8}(s)$の局所因子と完全に一致し、<!--ref:dedekind-hecke#thm-56-1|第{n}章 定理 {n}.1-->[第56章 定理 56.1](../chapters/ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-1)<!--/ref--> (2)と<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](../chapters/ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (1)の絶対収束オイラー積より$\\operatorname{Re}(s) > 1$で第$1$式が成り立つ。

   右辺の$\\zeta(s)$は$\\mathbb{C} \\setminus \\{1\\}$上正則、$L(s, \\chi_{-4}), L(s, \\chi_8), L(s, \\chi_{-8})$は整関数ゆえ、右辺の積によって$\\zeta_{K_8}(s)$の$\\mathbb{C} \\setminus \\{1\\}$への正則な解析接続が定義され、その一意性が一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](../chapters/ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref--> (2)）から従う。さらに<!--ref:dedekind-hecke#lem-56-2|第{n}章 補題 {n}.2-->[第56章 補題 56.2](../chapters/ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-2)<!--/ref-->より$\\mathbb{Q}(i),\\ \\mathbb{Q}(\\sqrt{2}),\\ \\mathbb{Q}(\\sqrt{-2})$の基本判別式はそれぞれ$-4, 8, -8$であり、<!--ref:dedekind-hecke#thm-56-2|同章 定理 {n}.2-->[同章 定理 56.2](../chapters/ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref-->より$\\mathbb{C} \\setminus \\{1\\}$上で

   $$
   \\begin{aligned}
   \\zeta_{\\mathbb{Q}(i)}(s) &= \\zeta(s)L(s, \\chi_{-4}), \\\\
   \\zeta_{\\mathbb{Q}(\\sqrt{2})}(s) &= \\zeta(s)L(s, \\chi_8), \\\\
   \\zeta_{\\mathbb{Q}(\\sqrt{-2})}(s) &= \\zeta(s)L(s, \\chi_{-8})
   \\end{aligned}
   $$

   となるから、$3$式を掛けて$\\zeta_{K_8}(s)\\,\\zeta(s)^2$に等しい第$2$式を得る。

2. **法$8$の積の等式と比・虚軸上の零点**：法$8$の$4$個の指標は、$\\chi_{0, 8}$（導手$1$）、$\\chi_{0, 8}\\chi_{-4}$（導手$4$）、および原始指標$\\chi_8, \\chi_{-8}$（導手$8$）である。<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](../chapters/ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (1)の有限因子関係式を$\\mathbb{C} \\setminus \\{1\\}$上で各指標に適用すると、$p \\mid 8$なる素数は$p = 2$のみであり、$\\chi_{0, 8}$では$2 \\nmid 1$より$L(s, \\chi_{0, 8}) = (1 - 2^{-s})\\zeta(s)$となる一方、$\\chi_{0, 8}\\chi_{-4}$では$2 \\mid 4$ゆえ余分な因子はなく$L(s, \\chi_{0, 8}\\chi_{-4}) = L(s, \\chi_{-4})$に一致する。したがって$\\mathbb{C} \\setminus \\{1\\}$全体で積の等式

   $$
   P_8(s) = (1 - 2^{-s})\\,\\zeta_{K_8}(s)
   $$

   が成り立つ。

   これにより、分母が非零となる集合$\\{s \\in \\mathbb{C} \\setminus \\{1\\} : \\zeta_{K_8}(s) \\ne 0\\}$上で商$\\frac{P_8(s)}{\\zeta_{K_8}(s)} = 1 - 2^{-s}$が定まる。右辺の$f_2(s) := 1 - 2^{-s} = 1 - e^{-s\\log 2}$は$\\mathbb{C}$全体で正則であるため、$\\zeta_{K_8}(s)$の孤立零点および$s = 1$（両辺の単純極が打ち消し合う）の穿孔近傍で比は有界であり、除去可能特異点定理（<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](../chapters/ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (1)）により$\\mathbb{C}$上の整関数$1 - 2^{-s}$へ一意的に正則延長される。

   虚軸$\\operatorname{Re}(s) = 0$上では、$f_2(s) = 1 - 2^{-s} = 0 \\iff 2^{-s} = 1 \\iff s = \\frac{2\\pi i k}{\\log 2}$（$k \\in \\mathbb{Z}$）である。導関数は$f_2'(s) = (\\log 2)\\,2^{-s}$であり、各零点$s_k = \\frac{2\\pi i k}{\\log 2}$で$2^{-s_k} = 1$ゆえ$f_2'(s_k) = \\log 2 \\ne 0$となるため、すべての$s_k$は$1 - 2^{-s}$の単純零点である。

   <!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](../chapters/ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (2)より、$\\zeta(s)$および$L(s, \\chi_{-4}), L(s, \\chi_8), L(s, \\chi_{-8})$はいずれも$\\operatorname{Re}(s) = 0,\\ s \\ne 0$に零点を持たないため、$s = \\frac{2\\pi i k}{\\log 2}$（$k \\in \\mathbb{Z} \\setminus \\{0\\}$）はすべて$P_8(s)$が新たに獲得した単純零点である。また$s = 0$では$\\zeta(0) = -\\frac{1}{2} \\ne 0$であり、パリティ（$\\chi_{-4}, \\chi_{-8}$は$\\mathfrak{a} = 1$ゆえ$s = 0$で非零、$\\chi_8$は偶指標$\\mathfrak{a} = 0$ゆえ$s = 0$で単純零点）から$\\operatorname{ord}_0(\\zeta_{K_8}) = 1$、$\\operatorname{ord}_0(P_8) = 2$と重複度が$1$から$2$へ増える。

   **法$12$への誘導指標の例**：$\\chi = \\chi_{0, 12}\\chi_{-4}$の法$12$と導手$4$を比べると、$p \\mid 12$かつ$p \\nmid 4$を満たす素数は$p = 3$のみであり、$\\chi_{-4}(3) = -1$である。<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](../chapters/ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (1)より$\\mathbb{C}$全体で積の等式$L(s, \\chi) = (1 + 3^{-s})L(s, \\chi_{-4})$が成り立つ。したがって$\\{s \\in \\mathbb{C} : L(s, \\chi_{-4}) \\ne 0\\}$上で定義される比$\\frac{L(s, \\chi)}{L(s, \\chi_{-4})} = 1 + 3^{-s}$は、$L(s, \\chi_{-4})$の零点を除去可能特異点として$\\mathbb{C}$上の整関数$f_3(s) := 1 + 3^{-s}$へ正則に延長される。

   $f_3(s) = 0$の解はすべて虚軸上の$t_k := \\frac{(2k + 1)\\pi i}{\\log 3}$（$k \\in \\mathbb{Z}$）であり、導関数$f_3'(s) = -(\\log 3)\\,3^{-s}$は各零点$t_k$（$3^{-t_k} = -1$）で$f_3'(t_k) = \\log 3 \\ne 0$となるためいずれも単純零点である。<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](../chapters/ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (2)より奇原始指標$\\chi_{-4}$（$\\mathfrak{a} = 1$）の$L(s, \\chi_{-4})$は虚軸$\\operatorname{Re}(s) = 0$全体で零点を持たないため、$s = \\frac{(2k + 1)\\pi i}{\\log 3}$（$k \\in \\mathbb{Z}$）がすべて新たに加わる単純零点である。$\\blacksquare$
:::

---

<a id="exr-88-2"></a>
### 問題 88.2（計算・証明｜★★☆）
<!--ref:abelian-dedekind-short-intervals#thm-88-2|第{n}章 §{n}.3 定理 {n}.2-->[第88章 §88.3 定理 88.2](../chapters/ch88-abelian-fields-and-short-interval-primes.md#thm-88-2)<!--/ref-->の半径$R(u) := \\bigl(\\frac{1}{2} + \\frac{2}{\\log u}\\bigr)\\sqrt{u}\\log u$とルジャンドル予想の区間について、次の各問に答えよ（<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](../chapters/ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとで進める）。

1. $C = 2$（したがって$h = 2\\sqrt{x}\\log x,\\ u = x + \\sqrt{x}\\log x$）のとき、不等式$e^5 > \\sum_{k=0}^4 \\frac{5^k}{k!} = \\frac{1569}{24} > 50$を用いて、初等不等式のみによってすべての実数$x \\ge e^{10}$で$\\frac{\\log x}{\\sqrt{x}} < \\frac{1}{5}$および$R(u) < \\sqrt{x}\\log x = \\frac{h}{2}$が成り立つことを示し、<!--ref:abelian-dedekind-short-intervals#thm-88-2|定理 {n}.2-->[定理 88.2](../chapters/ch88-abelian-fields-and-short-interval-primes.md#thm-88-2)<!--/ref--> (1)を用いて開区間$(x, x + 2\\sqrt{x}\\log x)$に必ず素数$p$が存在することを証明せよ。逆に$0 < c \\le 1$のときは、すべての実数$x \\ge 2$で$h = c\\sqrt{x}\\log x,\\ u = x + \\frac{h}{2}$に対して常に$R(u) > \\frac{h}{2}$となることを示せ。
2. ルジャンドル予想の開区間$\\bigl(n^2,\\, (n + 1)^2\\bigr)$（中点$u_n := n^2 + n + \\frac{1}{2}$、半幅$w_n := n + \\frac{1}{2}$）について、$n = 5$および$n = 10$のときに区間内の実際の素数をすべて列挙し、同時に$R(u_5) > w_5$と$R(u_{10}) > w_{10}$を初等不等式（$e < 3$を用いてよい）で確かめよ。さらにすべての整数$n \\ge 2$に対して$R(u_n) > (\\log n + 2)w_n > w_n$が成り立つこと、および$\\lim_{n \\to \\infty}\\frac{R(u_n)}{w_n\\log n} = 1$を証明せよ。

::: details ヒント
1. $t = \\sqrt{x} \\ge e^5 > 50$に対して$t \\mapsto \\frac{\\log t}{t}$が$t \\ge e$で単調減少であることを使います。その後$u < \\frac{6}{5}x$と$\\log u < \\frac{6}{5}\\log x$から$R(u)$を上から抑えます。
2. $u_n = n^2 + n + \\frac{1}{2}$と$w_n^2 = n^2 + n + \\frac{1}{4}$の大小を比較すると$\\sqrt{u_n} > w_n$が得られます。$n = 5, 10$では$e^3 < 27 < 30.5$や$e^4 < 81 < 110.5$を使えます。
:::

::: details 解答
1. **$C = 2,\\ x \\ge e^{10}$での明示評価**：$t := \\sqrt{x} \\ge e^5 > 50$とおく。関数$f(t) := \\frac{\\log t}{t}$は$f'(t) = \\frac{1 - \\log t}{t^2} < 0$（$t > e$）より$[e, \\infty)$上で単調減少であるから、

   $$
   \\begin{aligned}
   \\frac{\\log x}{\\sqrt{x}}
   &= \\frac{2\\log t}{t}
   \\le \\frac{2\\log(e^5)}{e^5} \\\\
   &= \\frac{10}{e^5}
   < \\frac{10}{50}
   = \\frac{1}{5}
   \\end{aligned}
   $$

   が成り立つ。したがって$u = x\\bigl(1 + \\frac{\\log x}{\\sqrt{x}}\\bigr) < \\frac{6}{5}x$となり、さらに$s > 0$で$\\log(1 + s) < s$ゆえ

   $$
   \\begin{aligned}
   \\log u
   &= \\log x + \\log\\!\\left(1 + \\frac{\\log x}{\\sqrt{x}}\\right) \\\\
   &< \\log x + \\frac{1}{5}
   < \\frac{6}{5}\\log x
   \\end{aligned}
   $$

   を得る（$\\log x \\ge 10$より）。また$\\log u > \\log x \\ge 10$から$\\frac{1}{2} + \\frac{2}{\\log u} < \\frac{1}{2} + \\frac{2}{10} = \\frac{7}{10}$となるため、

   $$
   \\begin{aligned}
   R(u)
   &< \\frac{7}{10}\\sqrt{\\frac{6}{5}}\\cdot\\frac{6}{5}\\sqrt{x}\\log x \\\\
   &= \\frac{7}{10}\\left(\\frac{6}{5}\\right)^{3/2}\\sqrt{x}\\log x
   \\end{aligned}
   $$

   が成り立つ。ここで$(7/10)^2(6/5)^3 = \\frac{49 \\cdot 216}{100 \\cdot 125} = \\frac{10584}{12500} < 1$であるから$\\frac{7}{10}\\bigl(\\frac{6}{5}\\bigr)^{3/2} < 1$、すなわち$R(u) < \\sqrt{x}\\log x = \\frac{h}{2}$である。<!--ref:abelian-dedekind-short-intervals#thm-88-2|第{n}章 定理 {n}.2-->[第88章 定理 88.2](../chapters/ch88-abelian-fields-and-short-interval-primes.md#thm-88-2)<!--/ref--> (1)により$\\lvert p - u\\rvert < R(u) < \\frac{h}{2}$を満たす素数$p$が存在し、$x < p < x + 2\\sqrt{x}\\log x$が証明される。

   **$0 < c \\le 1$での破綻**：$x \\ge 2,\\ 0 < c \\le 1$に対し$u = x + \\frac{c}{2}\\sqrt{x}\\log x > x \\ge 2$であるから、$\\sqrt{u}\\log u > \\sqrt{x}\\log x$かつ$\\frac{2}{\\log u} > 0$となる。よって

   $$
   \\begin{aligned}
   R(u)
   &= \\left(\\frac{1}{2} + \\frac{2}{\\log u}\\right)\\sqrt{u}\\log u \\\\
   &> \\frac{1}{2}\\sqrt{x}\\log x
   \\ge \\frac{c}{2}\\sqrt{x}\\log x
   = \\frac{h}{2}
   \\end{aligned}
   $$

   がすべての$x \\ge 2$で成り立ち、半径$R(u)$は常に半幅$\\frac{h}{2}$より真に大きい。

2. **$n = 5,\\ 10$での列挙と不等式確認**：
   - $n = 5$：開区間$(25, 36)$内の素数は$29, 31$の$2$個である。$u_5 = 30.5,\\ w_5 = 5.5$に対し、$\\sqrt{30.5} > 5$および$e^3 < 3^3 = 27 < 30.5$より$\\log u_5 > 3$となるから、

     $$
     \\begin{aligned}
     R(u_5)
     &= \\left(\\frac{1}{2}\\log u_5 + 2\\right)\\sqrt{u_5} \\\\
     &> \\left(\\frac{3}{2} + 2\\right)\\cdot 5
     = 17.5 > 5.5 = w_5
     \\end{aligned}
     $$

     である。
   - $n = 10$：開区間$(100, 121)$内の素数は$101, 103, 107, 109, 113$の$5$個である。$u_{10} = 110.5,\\ w_{10} = 10.5$に対し、$\\sqrt{110.5} > 10$および$e^4 < 3^4 = 81 < 110.5$より$\\log u_{10} > 4$となるから、

     $$
     \\begin{aligned}
     R(u_{10})
     &= \\left(\\frac{1}{2}\\log u_{10} + 2\\right)\\sqrt{u_{10}} \\\\
     &> (2 + 2)\\cdot 10
     = 40 > 10.5 = w_{10}
     \\end{aligned}
     $$

     である。

   **一般の$n \\ge 2$での下界と極限**：任意の$n \\ge 2$に対して

   $$
   \\begin{aligned}
   u_n &= n^2 + n + \\frac{1}{2} \\\\
   &> n^2 + n + \\frac{1}{4} = \\left(n + \\frac{1}{2}\\right)^2 = w_n^2
   \\end{aligned}
   $$

   ゆえ$\\sqrt{u_n} > w_n$であり、また$u_n > n^2$ゆえ$\\log u_n > 2\\log n$である。したがって

   $$
   \\begin{aligned}
   R(u_n)
   &= \\left(\\frac{1}{2}\\log u_n + 2\\right)\\sqrt{u_n} \\\\
   &> (\\log n + 2)w_n > w_n
   \\end{aligned}
   $$

   がすべての$n \\ge 2$で成り立つ。さらに$n \\to \\infty$のとき$\\frac{\\sqrt{u_n}}{w_n} = \\sqrt{1 + \\frac{1}{4w_n^2}} \\to 1$かつ$\\frac{\\log u_n}{\\log n} = 2 + \\frac{\\log(1 + n^{-1} + (2n^2)^{-1})}{\\log n} \\to 2$であるため、

   $$
   \\begin{aligned}
   \\lim_{n \\to \\infty} \\frac{R(u_n)}{w_n\\log n}
   &= \\lim_{n \\to \\infty} \\left(\\frac{1}{2}\\frac{\\log u_n}{\\log n} + \\frac{2}{\\log n}\\right)\\frac{\\sqrt{u_n}}{w_n} \\\\
   &= \\frac{1}{2} \\cdot 2 \\cdot 1
   = 1
   \\end{aligned}
   $$

   が証明される。$\\blacksquare$
:::
`,n={};export{n as figures,e as rawExerciseMarkdown,$ as rawMarkdown};
