import{L as e}from"./LandauFigures-CLr8aJsO.js";import"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";import"./PartThreePlot-DpGwYOsV.js";const i=`# 第<!--chnum:landau-positivity-->42<!--/chnum-->章 ランダウの正値性定理と素数誤差の両方向振動——片側評価が零点を縛る理由

<!--ch:polynomial-rings..stepanov-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->では、有限体上の二重被覆曲線に対する平方根誤差を証明した。<!--ref:stepanov#sec-41-1|第{n}章 §{n}.1-->[第41章 §41.1](./ch41-stepanov-method-proof.md#sec-41-1)<!--/ref-->〜<!--ref:stepanov#sec-41-2|§{n}.2-->[§41.2](./ch41-stepanov-method-proof.md#sec-41-2)<!--/ref-->では符号ごとのアフィン点集合に対する**片側の上界**から初等的な平方根評価を導き、<!--ref:stepanov#sec-41-3|§{n}.3-->[§41.3](./ch41-stepanov-method-proof.md#sec-41-3)<!--/ref-->では合同ゼータ関数の有理性と関数等式を用いて拡大体上の評価を増幅し、分子多項式の対数微分の極が打ち消し合わないことから逆根の大きさを決めた。そして<!--ref:stepanov#sec-41-4|§{n}.4-->[§41.4](./ch41-stepanov-method-proof.md#sec-41-4)<!--/ref-->で整数へ話を戻した通り、無限個の非自明零点をもつ整数上の$\\zeta(s)$では多項式次数による上界は使えない。

そこで本章からは**第VIII部「正値性と素数の分布」**（<!--ch:landau-positivity..primes-in-progressions-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）へ入り、有限体や抽象代数の前提をいったん離れて<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->の整数の素数誤差へ戻る。ここからは<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->までに築いた複素解析と広義リーマン積分のみを出発点とする。

<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->では、無零点条件$\\Theta \\le \\Theta_0$が**両側評価**$\\lvert\\psi(x) - x\\rvert = O_{\\Theta_0}\\bigl(x^{\\Theta_0}(\\log x)^2\\bigr)$（$x \\ge 2$）と同値であることを示した。それだけでは零点の位置を決めるのに上界と下界の双方を評価しなければならず、一方の不等式（たとえば任意の$\\varepsilon > 0$に対し十分大きなすべての$x \\ge X_\\varepsilon$で成り立つ上からの評価$\\psi(x) - x \\le C_\\varepsilon x^{\\Theta_0 + \\varepsilon}$）しか得られない場合には届かない。誤差自体は後に<!--ref:landau-positivity#sec-42-3|§{n}.3-->[§42.3](#sec-42-3)<!--/ref-->で無条件の$\\Omega_\\pm$振動を示す通り正負の両側へ無限回振れ続けるが、なぜ**片側評価**だけで反対側への過大な振れや、目標線$\\operatorname{Re}(s) = \\Theta_0$より右側にある上半平面・下半平面の共役な零点の双方をまとめて排除できるのだろうか。

もし関数が$-x^{3/4}$（$x \\ge 1$）のように負の側へ一方的に逃げ続けられるなら、$\\sqrt{x}$で上から抑えても指数$\\frac{3}{4}$は排除できないが、そのメリン積分$-\\int_1^\\infty x^{3/4 - s - 1}\\,dx = -\\frac{1}{s - 3/4}$（$\\operatorname{Re}(s) > \\frac{3}{4}$）には**実軸上の点$s = \\frac{3}{4}$**に極が現れる。これに対し、$\\zeta(s)$は実区間$(0, 1)$上で負の値をとって零点をもたず、$s = 1$の極も主項$x$で取り除かれるため、素数誤差$\\psi(x) - x$のメリン積分に正の実軸$(0, \\infty)$上の極はない。そこで固定した指数$\\theta \\in (0, 1)$に対し、十分大きなすべての$x$での上界$\\psi(x) - x \\le C x^\\theta$から定数$C_1 > 0$を取り直して全$x \\ge 1$で非負の差$C_1 x^\\theta - (\\psi(x) - x) \\ge 0$を作ると、非負関数の積分が収束域の実境界点で受ける制約によって、実区間$(\\theta, \\infty)$に極がないという実軸の情報を開半平面$\\{\\operatorname{Re}(s) > \\theta\\}$全体（上半平面と下半平面の双方）の無零点性$\\Theta \\le \\theta$へ広げられる（収束域の境界を定式化して押し戻す証明は<!--ref:landau-positivity#sec-42-1|§{n}.1-->[§42.1](#sec-42-1)<!--/ref-->〜<!--ref:landau-positivity#sec-42-2|§{n}.2-->[§42.2](#sec-42-2)<!--/ref-->で行う）。

ここで論理の向きと指数の量化を明確にしておく。本章副題の「片側評価が零点を縛る理由」とは、零点の存在範囲を制限する目標を素数和の片側誤差評価という目標へ置き換える方針を指し、証明で確立する主結論の向きは一貫して**片側上界の仮定から無零点性へ**<!--mn:mn-42-1-->向かう。1つの固定した$\\theta \\in (0, 1)$での上界$\\psi(x) - x \\le C x^\\theta$（$x \\ge X_0$）からは$\\Theta \\le \\theta$が従い、さらに$\\Theta_0 \\in [\\frac{1}{2}, 1)$を固定したとき、任意の$\\varepsilon \\in (0, 1 - \\Theta_0)$ごとに$\\theta = \\Theta_0 + \\varepsilon$での片側上界が成り立てば$\\Theta \\le \\Theta_0$が確定する。逆に$\\Theta \\le \\Theta_0$からは対数因子のため$\\theta = \\Theta_0$そのものでの定数倍上界ではなく、任意の$\\varepsilon > 0$に対する$\\psi(x) - x \\le C_\\varepsilon x^{\\Theta_0 + \\varepsilon}$（$x \\ge X_\\varepsilon$）が戻る。こうして$\\Theta_0 = \\frac{1}{2}$まで押し戻せば、関数等式の対称性$\\rho \\leftrightarrow 1 - \\rho$によって左側の$\\operatorname{Re}(s) < \\frac{1}{2}$における**非自明零点**も同時に排除され（負の偶数にある自明零点は残る）、<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->を通じて逆向きの下界も自動的に回復する。

::: margin mn-42-1 | 論理の向き | 片側上界の仮定から無零点性へ
帰着という言葉は目標の置き換えを指します。定理の結論としては「素数和の残差が上から抑えられれば、その指数より右側にゼータ関数の零点は存在しない」という向きが成り立ちます。対偶で述べれば、右側に零点がある限り片側上界が破綻します。
:::

本章ではまず<!--ref:landau-positivity#sec-42-1|§{n}.1-->[§42.1](#sec-42-1)<!--/ref-->で非負係数のディリクレ級数と非負関数のメリン積分に対するランダウの正値性定理を証明し、<!--ref:landau-positivity#sec-42-2|§{n}.2-->[§42.2](#sec-42-2)<!--/ref-->で十分大きなすべての$x$における片側上界から有理型メリン積分の無極性を導く共通判定法（<!--ref:landau-positivity#cor-42-1|系 {n}.1-->[系 42.1](#cor-42-1)<!--/ref-->）を確立したうえで、<!--ref:landau-positivity#sec-42-3|§{n}.3-->[§42.3](#sec-42-3)<!--/ref-->で$\\psi(x) - x$の無条件の両方向振動$\\Omega_\\pm$と片側同値命題を示す。本章の正値性定理からは、次章<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の長い窓区間帰着（<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->で用いる比較経路）と、それを通らず<!--ch:dirichlet-characters-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)<!--/ch-->のディリクレ指標へ直接進む本書の主経路の2つが分岐する。

---

<a id="sec-42-1"></a>
## §42.1 非負係数の級数と収束軸

::: prereq
### アーベルの部分和分と対数べきの評価 | <!--ref:arithmetic-abel#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->・<!--ref:zeta-euler#lem-4-1|第{n}章 §{n}.1 補題 {n}.1-->[第4章 §4.1 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->・<!--ref:zeta-euler#thm-4-1|定理 {n}.1-->[定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->
アーベルの部分和分、任意の$\\delta > 0$・$k \\in \\mathbb{Z}_{\\ge 0}$・$n \\in \\mathbb{N}$に対する$(\\log n)^k \\le (k/\\delta)^k n^\\delta$（規約$0^0 := 1$）、および一様収束のM判定法。

### 正則関数のテイラー展開・一致の定理と除去可能特異点 | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->・<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
開円板$D(z_0, R)$上のテイラー級数展開、一致の定理、および有界な孤立特異点の正則補完。

### 広義積分の正則性とディリクレ級数の微分 | <!--ref:identity-continuation#thm-8-4|第{n}章 §{n}.3 定理 {n}.4-->[第8章 §8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|§{n}.4 定理 {n}.5-->[§8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
可積分優関数をもつ広義積分の正則性と項別高階微分、およびディリクレ級数の項別微分。

### $\\zeta(s)$の全域接続と$\\zeta(0)$ | <!--ref:continuation#thm-13-1|第{n}章 §{n}.2 定理 {n}.1-->[第13章 §13.2 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->・<!--ref:continuation#thm-13-2|§{n}.3 定理 {n}.2-->[§13.3 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->
$\\zeta(s)$の$\\mathbb{C} \\setminus \\{1\\}$への一意的有理型接続、および$\\zeta(0) = -\\frac{1}{2}$。

### 区分的連続関数と広義リーマン積分 | <!--ref:improper-integrals-fubini#def-18-1|第{n}章 §{n}.1 定義 {n}.1-->[第18章 §18.1 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref-->・<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->
$\\mathrm{PC}_{\\mathrm{loc}}(I)$の定義、非負関数の単調有界収束、および有界閉区間上の一様収束における極限と積分の交換。
:::

具体的なディリクレ級数で、係数の符号が収束境界の振る舞いをどう分けるかを観察しよう。交代ゼータ関数$\\eta(s) = \\sum_{n=1}^\\infty (-1)^{n-1}n^{-s}$は実軸$s > 0$で収束し$s \\le 0$で発散する。しかし$\\operatorname{Re}(s) > 1$では絶対収束により全項から偶数項の$2$倍を引いて

$$
\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n^s}
= \\sum_{n=1}^{\\infty} \\frac{1}{n^s} - 2\\sum_{m=1}^{\\infty} \\frac{1}{(2m)^s}
= \\bigl(1 - 2^{1 - s}\\bigr)\\zeta(s)
$$

と変形できる。他方で係数$(-1)^{n-1}$の累積和$A_\\eta(x) := \\sum_{1 \\le n \\le x}(-1)^{n-1}$は常に$0$または$1$にとどまるため、アーベルの部分和分（<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->）により$\\eta(s) = s\\int_1^\\infty A_\\eta(x)x^{-s-1}\\,dx$と表され、<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->から開半平面$\\{\\operatorname{Re}(s) > 0\\}$上で正則となる。よって一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）から$\\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$全体で$\\eta(s) = (1 - 2^{1 - s})\\zeta(s)$が成り立つ。さらに<!--ref:continuation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->により$\\zeta(s)$は$\\mathbb{C} \\setminus \\{1\\}$上正則で$s = 1$に単純極をもつが、その極も因子$1 - 2^{1 - s}$の零点で相殺されるため（<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (1)）、$\\eta(s)$は全平面へ正則延長され、境界上の実点$s = 0$でも<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref--> (1)の$\\zeta(0) = -\\frac{1}{2}$により$\\eta(0) = (1 - 2)\\zeta(0) = \\frac{1}{2}$をとる（詳しい検証と$s = 0$の近傍における非負尾部級数との対比は<!--ex:identity-continuation#exr-8-2|第{n}章 問題 {n}.2-->[第8章 問題 8.2](../exercises/ex08.md#exr-8-2)<!--/ex-->および<!--ex:landau-positivity#exr-42-3|問題 {n}.3-->[問題 42.3](../exercises/ex42.md#exr-42-3)<!--/ex-->で確かめる）。

ここで$\\eta(s)$が収束境界の実点$s = 0$を越えて正則延長できる直接の根拠は表示$(1 - 2^{1 - s})\\zeta(s)$の正則性であり、係数が交代することだけから一般に延長可能性が従うわけではないが、少なくとも符号の打ち消しがあるために境界の実点が特異点にならずに済んでいる。これに対し、係数がすべて非負（$a_n \\ge 0$）の級数では、実軸上で各項$a_n n^{-\\sigma}$がすべて非負となるためこうした符号の打ち消し自体が起こり得ない。例えば$a_{2^k} = 2^k$（$k \\in \\mathbb{Z}_{\\ge 0}$）、その他は$a_n = 0$とした級数

$$
F_0(s) := \\sum_{k = 0}^{\\infty} 2^{k(1 - s)} = \\frac{1}{1 - 2^{1 - s}}
$$

では、$\\operatorname{Re}(s) > 1$の境界$\\operatorname{Re}(s) = 1$上に無数の単純極$s = 1 + \\frac{2\\pi i m}{\\log 2}$（$m \\in \\mathbb{Z}$）が並び、とりわけ**実軸との交点$s = 1$そのもの**が極になる。

もっとも、実境界点で値自体が発散するとは限らない。すべての$n \\ge 2$で$a_n := (\\log n)^{-2} > 0$とおいた級数

$$
F_2(s) := \\sum_{n = 2}^{\\infty} \\frac{1}{n^s (\\log n)^2}
$$

は、$\\int_2^\\infty \\frac{dx}{x(\\log x)^2} = \\frac{1}{\\log 2} < \\infty$との比較により$\\operatorname{Re}(s) = 1$上で絶対収束し、$s = 1$でも$F_2(1) < \\infty$と**有限値をとる**<!--mn:mn-42-2-->。

::: margin mn-42-2 | 境界点での収束例 | 有限値をとる
正項級数が収束境界上の実点で有限値に収束することは珍しくありません。$(\\log n)^{-2}$のような対数因子が入ると$s = 1$の値は有限ですが、境界点の近傍への正則延長は存在しません。境界で無限大に発散するから特異点になる、という理解は不正確です。
:::

一方、任意の実数$s < 1$では$\\delta := 1 - s > 0$に対し<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (2)から$(\\log n)^2 \\le \\frac{4}{\\delta^2}n^\\delta$となるため$\\frac{1}{n^s(\\log n)^2} \\ge \\frac{\\delta^2}{4n}$となって発散し、収束境界は確かに$\\sigma_c = 1$である。$s > 1$の導関数$-F_2'(s) = \\sum_{n=2}^\\infty \\frac{1}{n^s\\log n}$は、任意の固定した$N \\ge 2$で有限部分和を下界にとって$s \\to 1+$の右極限をとれば$\\liminf_{s \\to 1+}(-F_2'(s)) \\ge \\sum_{n=2}^N \\frac{1}{n\\log n}$となり、$\\sum_{n=2}^\\infty \\frac{1}{n\\log n} = +\\infty$ゆえ$s \\to 1+$で$+\\infty$へ発散する。

さらに$a_n = (\\log n)^{-3}$（$n \\ge 2$）に変えれば$1$階導関数の境界での右極限$s \\to 1+$も有限になり、$2$階導関数の右極限で初めて発散が現れる。こうした例から分かる通り、実点$s = \\sigma_c$での正則延長の不可能性を一般的に示す今回の方法では、テイラー展開を通じて**すべての階数の導関数を同時に扱う**<!--mn:mn-42-3-->必要がある。

::: margin mn-42-3 | 高階微分を使う理由 | すべての階数の導関数を同時に扱う
正則関数であれば境界点の近傍内でテイラー展開が全階数にわたって収束します。各階の微分係数に$(-1)^j$を掛けた量が非負項の和になるとき、左向きシフト$-h$（$h > 0$）のテイラー級数で足し上げると$(-h)^j$の符号と合わさって全項が非負になり、境界の向こう側でも各有限部分和が延長値で上から抑えられて元の級数まで収束してしまいます。
:::

また級数$\\sum_{n=1}^\\infty n^{-n - s}$は$\\mathbb{C}$全体で収束して特異点をもたず、$\\sum_{n=1}^\\infty n^{n - s}$は至る所発散する。したがって収束境界が有限の実数であることも要る。これらを定式化するため収束軸を定義する。

<a id="def-42-1"></a>
> **定義 42.1（非負係数ディリクレ級数と非負関数メリン積分の収束軸）**
> 1. すべての$n \\in \\mathbb{N}$で$a_n \\ge 0$を満たす数列$\\{a_n\\}_{n=1}^\\infty$に対し、任意の$s \\in \\mathbb{C}$で$\\lvert a_n n^{-s}\\rvert = a_n n^{-\\operatorname{Re}(s)}$ゆえ級数が絶対収束するかどうかは$\\sigma := \\operatorname{Re}(s)$のみによる（境界上の条件収束は扱わない）。そこで**収束軸**（abscissa of convergence）を
>
>    $$
>    \\sigma_c := \\inf\\left\\{\\sigma \\in \\mathbb{R} : \\sum_{n = 1}^{\\infty} \\frac{a_n}{n^\\sigma} < \\infty\\right\\} \\in [-\\infty, +\\infty]
>    $$
>
>    と定める（空集合の下限は$+\\infty$、$\\mathbb{R}$全体の下限は$-\\infty$と規約する）。
> 2. 実数$x_0 \\ge 1$と、すべての$x \\ge x_0$で$A(x) \\ge 0$を満たす$A \\in \\mathrm{PC}_{\\mathrm{loc}}([x_0, \\infty))$に対し、広義リーマン積分
>
>    $$
>    M_A(s) := \\int_{x_0}^{\\infty} A(x)\\,x^{-s - 1}\\,dx
>    $$
>
>    の収束軸も同様に
>
>    $$
>    \\sigma_c := \\inf\\left\\{\\sigma \\in \\mathbb{R} : \\int_{x_0}^{\\infty} A(x)\\,x^{-\\sigma - 1}\\,dx < \\infty\\right\\} \\in [-\\infty, +\\infty]
>    $$
>
>    と定める。

収束軸$\\sigma_c \\in \\mathbb{R}$が有限のとき、半平面$\\{\\operatorname{Re}(s) > \\sigma_c\\}$の正則関数が実軸上の境界点$s = \\sigma_c$を越えて正則延長できないという定理が、**エドムント・ランダウ**（Edmund Landau）の正値性定理である。以下、測度論を使わずに離散版と連続積分版を証明する。

<a id="thm-42-1"></a>
> **定理 42.1（ランダウの正値性定理）**
> 1. **非負ディリクレ級数版**
>    すべての$n \\in \\mathbb{N}$で$a_n \\ge 0$とし、$F(s) := \\sum_{n=1}^\\infty a_n n^{-s}$の収束軸$\\sigma_c \\in \\mathbb{R}$が有限であるとする。このとき$F(s)$は$\\{\\operatorname{Re}(s) > \\sigma_c\\}$上で正則であり、実点$s = \\sigma_c$のいかなる開近傍$D(\\sigma_c, r)$（$r > 0$）へも正則に解析接続できない（$\\{\\operatorname{Re}(s) > \\sigma_c\\} \\cup D(\\sigma_c, r)$上正則で$\\{\\operatorname{Re}(s) > \\sigma_c\\}$上$F$に一致する関数$\\widetilde{F}$は存在しない）。
> 2. **非負関数のメリン積分版**
>    $x_0 \\ge 1$とし、すべての$x \\ge x_0$で$A(x) \\ge 0$を満たす$A \\in \\mathrm{PC}_{\\mathrm{loc}}([x_0, \\infty))$に対し、$M_A(s) := \\int_{x_0}^\\infty A(x)x^{-s - 1}\\,dx$の収束軸が$\\sigma_c < +\\infty$であるとする。このとき$M_A(s)$は$\\{\\operatorname{Re}(s) > \\sigma_c\\}$上で正則であり、$\\operatorname{Re}(s) > \\sigma_c$および任意の$j \\in \\mathbb{N}$に対して項別微分
>
>    $$
>    M_A^{(j)}(s) = (-1)^j \\int_{x_0}^{\\infty} A(x)\\,(\\log x)^j\\,x^{-s - 1}\\,dx
>    $$
>
>    が成り立つ（$j = 0$のときは$M_A^{(0)}(s) = M_A(s)$とする）。さらに$\\sigma_c \\in \\mathbb{R}$が有限ならば、$M_A(s)$は実点$s = \\sigma_c$のいかなる開近傍$D(\\sigma_c, r)$（$r > 0$）へも正則に解析接続できない。

**証明.** **(1)** 収束軸の定義より$F(s)$は任意の$\\sigma_1 > \\sigma_c$で絶対収束するため、<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (1)より$\\{\\operatorname{Re}(s) > \\sigma_c\\}$上で正則である。背理法により、ある$r > 0$に対して$\\Omega := \\{\\operatorname{Re}(s) > \\sigma_c\\} \\cup D(\\sigma_c, r)$上の正則延長$\\widetilde{F}$が存在すると仮定する。

中心と半径を$\\sigma := \\sigma_c + \\frac{r}{4}$、$R := \\frac{r}{2}$と定める。任意の$s \\in D(\\sigma, R)$は$\\lvert s - \\sigma_c\\rvert \\le \\lvert s - \\sigma\\rvert + \\frac{r}{4} < \\frac{3}{4}r < r$を満たすため、$D(\\sigma, R) \\subset D(\\sigma_c, r) \\subset \\Omega$である。また$\\frac{r}{4} < h < \\frac{r}{2}$を選べば、$\\sigma - h \\in D(\\sigma, R)$かつ$\\sigma - h < \\sigma_c$となる。

$\\widetilde{F}$は$D(\\sigma, R)$上正則ゆえ、<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)による$\\sigma$を中心とするテイラー級数展開を$\\sigma - h \\in D(\\sigma, R)$で評価できる。$j = 0$の項は$\\widetilde{F}(\\sigma) = F(\\sigma) = \\sum_{n=1}^\\infty a_n n^{-\\sigma} \\ge 0$であり（規約$0^0 := 1$のもとで$n = 1$を含め各$n \\in \\mathbb{N}$につき$\\frac{(h\\log n)^0}{0!} = 1$）、$j \\ge 1$には<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (1)を適用すると、

$$
\\begin{aligned}
\\widetilde{F}(\\sigma - h)
&= \\sum_{j = 0}^{\\infty} \\frac{(-1)^j \\widetilde{F}^{(j)}(\\sigma)}{j!}\\,h^j, \\\\
(-1)^j \\widetilde{F}^{(j)}(\\sigma)
&= \\sum_{n = 1}^{\\infty} \\frac{a_n (\\log n)^j}{n^\\sigma} \\ge 0 \\qquad (j \\ge 0)
\\end{aligned}
$$

となる。すべての項が非負であるため、任意の$N \\in \\mathbb{N}$と打ち切り次数$J \\in \\mathbb{N}$に対して非負の尾部を落とすと、

$$
\\begin{aligned}
\\sum_{n = 1}^{N} \\frac{a_n}{n^\\sigma} \\sum_{j = 0}^{J} \\frac{(h\\log n)^j}{j!}
&\\le \\sum_{j = 0}^{J} \\frac{(-1)^j \\widetilde{F}^{(j)}(\\sigma)}{j!}\\,h^j \\\\
&\\le \\widetilde{F}(\\sigma - h)
\\end{aligned}
$$

が成り立つ（$\\widetilde{F}(\\sigma - h)$は非負実数項級数の和ゆえ実数である）。$N$を固定して$J \\to \\infty$とすれば$\\sum_{j=0}^J \\frac{(h\\log n)^j}{j!} \\to e^{h\\log n} = n^h$（$n = 1$でも両辺$1$）ゆえ、すべての$N \\in \\mathbb{N}$で$\\sum_{n=1}^N \\frac{a_n}{n^{\\sigma - h}} \\le \\widetilde{F}(\\sigma - h)$を得る。部分和が単調非減少かつ上に有界なので$\\sum_{n=1}^\\infty a_n n^{-(\\sigma - h)} < \\infty$となり、$\\sigma - h < \\sigma_c$に矛盾する。

**(2)** まず$\\sigma_c = -\\infty$の場合も含め、$\\{\\operatorname{Re}(s) > \\sigma_c\\}$上での正則性と項別微分を<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->で示す。任意の非空コンパクト集合$K \\subset \\{\\operatorname{Re}(s) > \\sigma_c\\}$に対し$\\sigma_K := \\min_{s \\in K}\\operatorname{Re}(s) > \\sigma_c$とおけば、$\\sigma_c = -\\infty$のときも有限のときも実数$\\sigma_0 \\in (\\sigma_c, \\sigma_K)$を任意に1つ選べる。

$\\delta := \\sigma_K - \\sigma_0 > 0$と実数$x \\ge x_0 \\ge 1$に対し$\\lvert A(x)x^{-s - 1}\\rvert \\le A(x)x^{-\\sigma_K - 1} \\le A(x)x^{-\\sigma_0 - 1}$であり、$\\sigma_0 > \\sigma_c$より右辺は$[x_0, \\infty)$で広義可積分となる。また$A$の不連続点は$s$に依存しないため、<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->より$M_A(s)$は$\\{\\operatorname{Re}(s) > \\sigma_c\\}$上正則かつ$j \\ge 1$で積分記号下微分ができる。なお<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (2)は整数に対する評価であるが、実数$x \\ge 1$でも同補題の証明と同じく$u := \\log x \\ge 0$とおいて$u^j e^{-\\delta u}$の$[0, \\infty)$上の最大（$u = j/\\delta$で達成）を求めれば$u^j e^{-\\delta u} \\le (j/(e\\delta))^j < (j/\\delta)^j$、すなわち$(\\log x)^j \\le (j/\\delta)^j x^\\delta$が得られ、各導関数積分の絶対収束も直接確かめられる。

次に$\\sigma_c \\in \\mathbb{R}$とし、ある$r > 0$で$\\Omega := \\{\\operatorname{Re}(s) > \\sigma_c\\} \\cup D(\\sigma_c, r)$上の正則延長$\\widetilde{M}$が存在すると仮定し、(1)と同じ$\\sigma, R, h$をとる。任意の$X > x_0$と$J \\in \\mathbb{N}$に対し、$j = 0$の項$\\widetilde{M}(\\sigma) = M_A(\\sigma)$（各$x \\ge x_0$で$\\frac{(h\\log x)^0}{0!} = 1$）を含めて非負の尾部$\\int_X^\\infty$を落とすと、

$$
\\begin{aligned}
\\int_{x_0}^{X} A(x)\\,x^{-\\sigma - 1}\\sum_{j = 0}^{J} \\frac{(h\\log x)^j}{j!}\\,dx
&\\le \\sum_{j = 0}^{J} \\frac{(-1)^j \\widetilde{M}^{(j)}(\\sigma)}{j!}\\,h^j \\\\
&\\le \\widetilde{M}(\\sigma - h)
\\end{aligned}
$$

を得る。有界閉区間$[x_0, X]$上で$0 \\le A(x) \\le M_X$、$x^{-\\sigma - 1} \\le K_X$、$0 \\le h\\log x \\le h\\log X$ゆえ、ワイエルシュトラスのM判定法（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (1)）により$J \\to \\infty$で被積分関数は$[x_0, X]$上一様に$A(x)x^{-(\\sigma - h) - 1}$へ収束する。<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (1)からすべての$X > x_0$で$\\int_{x_0}^X A(x)x^{-(\\sigma - h) - 1}\\,dx \\le \\widetilde{M}(\\sigma - h)$が従い、単調有界性から$X \\to \\infty$で収束して$\\sigma - h < \\sigma_c$に矛盾する。$\\blacksquare$

<a id="fig-42-01"></a>
::: figure fig-42-01 対話型図解 42.1：ランダウの定理のテイラー円板と実特異点
左図では背理法の仮定円板$D(1, r)$（具体級数$F_0(s) = \\sum_{k=0}^\\infty 2^{k(1 - s)}$の実際の正則域ではない）と内側テイラー円板$D(\\sigma, R)$の配置を見比べ、評価点$\\sigma - h$が境界$h = r/4$（$\\sigma - h = 1$）の右にあるか左にあるかを確かめよう。右図では発散側$h > r/4$において打ち切り次数$J$を増やすと、非負項からなる打ち切り展開和が発散する直接部分和を下から追い上げる様子を観察できる（有限範囲の数値観察であり、<!--ref:landau-positivity#thm-42-1|定理 {n}.1-->[定理 42.1](#thm-42-1)<!--/ref-->の証明の代替ではない）。
:::

専門書では離散和と連続積分をラドン測度やスティルチェス積分で一括して扱うことも多い（局所可積分関数・離散測度と超関数との対応は<!--ref:appendix#sec-A-2|{label} §{n}.2-->[巻末補遺 §A.2](./appendix.md#sec-A-2)<!--/ref-->で解説する）。しかし<!--ref:landau-positivity#thm-42-1|定理 {n}.1-->[定理 42.1](#thm-42-1)<!--/ref-->を分けて証明したことで、測度論を使わずに本章の応用を完結できる。次節では、この積分版を用いて片側上界を無極性へ変換する共通判定法を整える。

---

<a id="sec-42-2"></a>
## §42.2 メリン積分と片側評価

::: prereq
### パラメータ付き広義積分の正則性 | <!--ref:identity-continuation#thm-8-4|第{n}章 §{n}.3 定理 {n}.4-->[第8章 §8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->
可積分優関数をもつ広義積分の正則性（とくに各$x \\in [1, X_0]$で$s$の整関数である核$x^{-s - 1}$に対する有界閉区間$[1, X_0]$上の区分的連続関数の積分が整関数となること）。

### 有理型関数の一致の定理 | <!--ref:argument-products#prop-10-1|第{n}章 §{n}.1 命題 {n}.1-->[第10章 §10.1 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->
有理型関数の四則と、共通領域内の集積点をもつ集合上で一致する有理型関数の一致の定理。

### 局所区分的連続関数と広義リーマン積分 | <!--ref:improper-integrals-fubini#def-18-1|第{n}章 §{n}.1 定義 {n}.1-->[第18章 §18.1 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref-->
$\\mathrm{PC}_{\\mathrm{loc}}([1, \\infty))$の定義と、有界閉区間$[1, X_0]$上での区分的連続関数の有界性。

### 収束軸とランダウの正値性定理 | <!--ref:landau-positivity#def-42-1|§{n}.1 定義 {n}.1-->[§42.1 定義 42.1](#def-42-1)<!--/ref-->・<!--ref:landau-positivity#thm-42-1|定理 {n}.1-->[定理 42.1](#thm-42-1)<!--/ref-->
非負係数級数・非負関数メリン積分の収束軸$\\sigma_c$と、有限な$\\sigma_c \\in \\mathbb{R}$における実点$s = \\sigma_c$の開近傍への正則延長不可能性。
:::

<!--ref:landau-positivity#thm-42-1|定理 {n}.1-->[定理 42.1](#thm-42-1)<!--/ref--> (2)は「すべての$x \\ge x_0$で非負」な関数$A(x)$を扱うが、実際の素数誤差$B(x)$（次節の$\\pm(\\psi(x) - x)$や<!--ex:landau-positivity#exr-42-1|問題 {n}.1-->[問題 42.1](../exercises/ex42.md#exr-42-1)<!--/ex-->のメルテンス関数$M(x)$など）は正負に符号を変える。そこで十分大きな$x \\ge X_0$での片側上界$B(x) \\le C x^\\theta$を非負条件へ直すには、比較べきとの差$A(x) := C_1 x^\\theta - B(x)$を作るのが鍵になる。定数$C_1 \\ge C$を大きく取り直せば有限区間$[1, X_0]$で$B(x)$が$C x^\\theta$を上回る分も吸収でき、あるいは$[1, X_0]$の積分が整関数になることを用いて切り分けてもよい。

また、次の<!--ref:landau-positivity#cor-42-1|系 {n}.1-->[系 42.1](#cor-42-1)<!--/ref--> (3)で「$M_B(s)$が実軸$(\\theta, \\infty)$上に極をもたない」と仮定する理由を、$\\theta = \\frac{1}{2}$の具体例で確かめよう。第1に$B_1(x) := -x^{3/4}$はすべての$x \\ge 1$で$B_1(x) \\le 0 < x^{1/2}$を満たすが、$\\operatorname{Re}(s) > 1$で$M_{B_1}(s) = -\\int_1^\\infty x^{3/4 - s - 1}\\,dx = -\\frac{1}{s - 3/4}$は実点$s = \\frac{3}{4} \\in (\\frac{1}{2}, \\infty)$に極をもつ。このときは$A(x) = x^{1/2} - B_1(x)$のメリン積分$\\frac{1}{s - 1/2} + \\frac{1}{s - 3/4}$が収束軸$\\sigma_c = \\frac{3}{4}$に実極をもつため、正則延長の矛盾は生じず$\\{\\operatorname{Re}(s) > \\frac{1}{2}\\}$の無極性も導けない。第2に、$\\gamma > 0$に対し$B_2(x) := x^{3/4}\\cos(\\gamma\\log x) = \\frac{1}{2}(x^{3/4 + i\\gamma} + x^{3/4 - i\\gamma})$では置換$x = e^u$より$\\operatorname{Re}(s) > 1$で

$$
\\begin{aligned}
M_{B_2}(s)
&= \\frac{1}{2}\\left(\\frac{1}{s - \\frac{3}{4} - i\\gamma} + \\frac{1}{s - \\frac{3}{4} + i\\gamma}\\right) \\\\
&= \\frac{s - \\frac{3}{4}}{\\left(s - \\frac{3}{4}\\right)^2 + \\gamma^2}
\\end{aligned}
$$

となり、実軸$(\\frac{1}{2}, \\infty)$上に極がなく虚部非零の極$s = \\frac{3}{4} \\pm i\\gamma$が現れる。実際、点列$x_k = e^{2\\pi k/\\gamma}$上で$B_2(x_k) = x_k^{3/4}$となるため、片側上界$B_2(x) \\le C x^{1/2}$（$x \\ge X_0$）は成り立ち得ない。しかも、$B_1$では実軸上の極$s = \\frac{3}{4}$があるため負の側へ逃げ切れて上界$B_1(x) \\le x^{1/2}$が許されたのに対し、$B_2$のように実軸$(\\theta, \\infty)$上に極がない限り、上からの片側評価$B(x) \\le C x^\\theta$を課すだけで開半平面$\\{\\operatorname{Re}(s) > \\theta\\}$内にある上半平面・下半平面双方の非実極を一括して排除できる。

実数直線上の応用では、こうして「十分大きな$x \\ge X_0$での片側上界」と「実軸$(\\theta, \\infty)$上の無極性」から「半平面$\\{\\operatorname{Re}(s) > \\theta\\}$全体の無極性」を何度も引き出す。次の系にその共通原理を1つにまとめよう。

<a id="cor-42-1"></a>
> **系 42.1（片側上界の切り分けと有理型積分の無極性判定）**
> 1. 実数値関数$A \\in \\mathrm{PC}_{\\mathrm{loc}}([1, \\infty))$に対し、ある$X_0 \\ge 1$が存在してすべての$x \\ge X_0$で$A(x) \\ge 0$が成り立つとする。このとき$I_1(s) := \\int_1^{X_0} A(x)x^{-s - 1}\\,dx$は整関数であり、$\\int_1^\\infty A(x)x^{-s - 1}\\,dx$の収束軸$\\sigma_c$は$\\int_{X_0}^\\infty A(x)x^{-s - 1}\\,dx$のそれに一致する。さらに$\\sigma_c \\in \\mathbb{R}$が有限のとき、実境界点$s = \\sigma_c$のいかなる開近傍へも正則延長できない。実数列$\\{a_n\\}_{n=1}^\\infty$（$n \\ge N_0$で$a_n \\ge 0$）でも同様である。
> 2. 実数値関数$B \\in \\mathrm{PC}_{\\mathrm{loc}}([1, \\infty))$が定数$\\theta \\in \\mathbb{R},\\ C > 0,\\ X_0 \\ge 1$に対しすべての$x \\ge X_0$で$B(x) \\le C x^\\theta$を満たすならば、定数$C_1 \\ge C$を大きくとることで$[1, \\infty)$全域で$C_1 x^\\theta - B(x) \\ge 0$とできる。
> 3. 定数$\\theta \\in (0, 1)$と実数値関数$B \\in \\mathrm{PC}_{\\mathrm{loc}}([1, \\infty))$に対し、積分$M_B(s) := \\int_1^\\infty B(x)x^{-s - 1}\\,dx$が$\\{\\operatorname{Re}(s) > 1\\}$で絶対収束し、$\\{\\operatorname{Re}(s) > \\theta\\}$上の有理型関数へ解析接続され、かつ実軸上の区間$(\\theta, \\infty)$に極をもたないとする。このとき、ある定数$C > 0$と$X_0 \\ge 1$が存在してすべての$x \\ge X_0$で$B(x) \\le C x^\\theta$が成り立つならば、$M_B(s)$は開半平面$\\{\\operatorname{Re}(s) > \\theta\\}$に極をもたない。

**証明.** **(1)** 有界閉区間$[1, X_0]$上で$A$は区分的連続ゆえ有界（$\\lvert A(x)\\rvert \\le M$）である。任意の非空コンパクト集合$K \\subset \\mathbb{C}$に対し$\\sigma_{\\min} := \\min_{s \\in K}\\operatorname{Re}(s)$とおけば、$[1, X_0]$上で$\\lvert A(x)x^{-s - 1}\\rvert \\le M\\max(1, X_0^{-\\sigma_{\\min} - 1})$となり、<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->より$I_1(s)$は整関数となる<!--mn:mn-42-4-->。よって$\\int_1^\\infty = I_1(s) + \\int_{X_0}^\\infty$に<!--ref:landau-positivity#thm-42-1|定理 {n}.1-->[定理 42.1](#thm-42-1)<!--/ref--> (2)を適用できる。有限和$\\sum_{n=1}^{N_0 - 1} a_n n^{-s}$も整関数ゆえ数列版も同様である。

::: margin mn-42-4 | 有限区間の正則性 | 整関数となる
有限閉区間$[1, X_0]$での積分には無限遠の収束条件がなく、積分の核$x^{-s - 1} = e^{-(s + 1)\\log x}$は各$x \\in [1, X_0]$で$s$の整関数です。したがって$A$が区分的連続である限り$I_1(s)$は複素平面全域で正則な整関数となり、境界の特異点には一切影響を与えません。
:::

**(2)** $[1, X_0]$上の$B$の上限$M_0 := \\sup_{x \\in [1, X_0]} B(x) < \\infty$に対し、$C_1 := \\max\\bigl(C,\\, M_0 X_0^{\\max(0, -\\theta)}\\bigr)$とおけば、$x \\in [1, X_0]$で$C_1 x^\\theta \\ge M_0 \\ge B(x)$、$x \\ge X_0$で$C_1 x^\\theta \\ge C x^\\theta \\ge B(x)$となる。

**(3)** (2)より$C_1 \\ge C > 0$を選んで、すべての$x \\ge 1$で$A(x) := C_1 x^\\theta - B(x) \\ge 0$とおく。$A \\in \\mathrm{PC}_{\\mathrm{loc}}([1, \\infty))$であり、$\\operatorname{Re}(s) > 1$（$> \\theta$）では

$$
M_A(s) := \\int_1^{\\infty} A(x)\\,x^{-s - 1}\\,dx = \\frac{C_1}{s - \\theta} - M_B(s)
$$

が絶対収束する。よって$M_A$の収束軸は$\\sigma_c \\le 1$を満たす。

<!--ref:landau-positivity#thm-42-1|定理 {n}.1-->[定理 42.1](#thm-42-1)<!--/ref--> (2)の前半（$\\sigma_c = -\\infty$の場合を含む）より、$M_A(s)$は$\\Omega_1 := \\{\\operatorname{Re}(s) > \\max(\\theta, \\sigma_c)\\}$上で正則である。右辺の$\\frac{C_1}{s - \\theta} - M_B(s)$は$\\{\\operatorname{Re}(s) > \\theta\\}$上の有理型関数であり、$\\{\\operatorname{Re}(s) > 1\\}$上で左辺と一致するため、有理型関数の一致の定理（<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref--> (2)）により$\\Omega_1$全域で両者は有理型関数として一致する。

もし$\\sigma_c > \\theta$ならば$\\theta < \\sigma_c \\le 1$ゆえ$\\sigma_c \\in \\mathbb{R}$は有限である。ところが仮定より$M_B(s)$は実軸$(\\theta, \\infty)$上に極をもたず$\\frac{C_1}{s - \\theta}$も$s = \\sigma_c > \\theta$で正則であるから、右辺は$s = \\sigma_c$を中心とする小円板$D(\\sigma_c, r) \\subset \\{\\operatorname{Re}(s) > \\theta\\}$上で正則となり、$M_A(s)$を$\\{\\operatorname{Re}(s) > \\sigma_c\\} \\cup D(\\sigma_c, r)$へ正則延長して<!--ref:landau-positivity#thm-42-1|定理 {n}.1-->[定理 42.1](#thm-42-1)<!--/ref--> (2)に矛盾する。したがって$\\sigma_c \\le \\theta$（$\\sigma_c = -\\infty$を含む）となり、$M_A(s)$は$\\Omega_1 = \\{\\operatorname{Re}(s) > \\theta\\}$全体で正則であるため、$M_B(s) = \\frac{C_1}{s - \\theta} - M_A(s)$は$\\{\\operatorname{Re}(s) > \\theta\\}$に極をもたない。$\\blacksquare$

<!--ref:landau-positivity#cor-42-1|系 {n}.1-->[系 42.1](#cor-42-1)<!--/ref--> (3)は、順向きに読めば「片側上界から開半平面$\\{\\operatorname{Re}(s) > \\theta\\}$の無極性を導く判定法」であり、対偶で読めば「実軸$(\\theta, \\infty)$上に極がなく$\\{\\operatorname{Re}(s) > \\theta\\}$に実軸外の極が存在すれば、片側上界が破綻して$x^\\theta$を超える振れが無限回生じる」という振動定理になる。次節ではこの両面を$\\psi(x) - x$へ適用する。

---

<a id="sec-42-3"></a>
## §42.3 素数誤差の両方向振動と片側評価

::: prereq
### 漸近記号$\\Omega_\\pm$と誤差のメリン表示 | <!--ref:arithmetic-abel#def-2-4|第{n}章 §{n}.3 定義 {n}.4-->[第2章 §2.3 定義 2.4](./ch02-arithmetic-and-abel-summation.md#def-2-4)<!--/ref-->・<!--ref:zeta-wall#thm-5-2|第{n}章 §{n}.2 定理 {n}.2-->[第5章 §5.2 定理 5.2](./ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref-->
$f(x) = \\Omega_\\pm(g(x))$の定義、および実数$s > 1$における$-\\frac{\\zeta'(s)}{s\\zeta(s)} - \\frac{1}{s - 1} = \\int_1^\\infty (\\psi(x) - x)x^{-s - 1}\\,dx$の積分表示。

### チェビシェフ評価・複素微分と$(s - 1)\\zeta(s)$の正則延長 | <!--ref:prime-map#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->・<!--ref:prime-map#thm-3-2|§{n}.2 定理 {n}.2-->[§3.2 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->・<!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->・<!--ref:complex-powers#def-6-2|第{n}章 §{n}.1 定義 {n}.2-->[第6章 §6.1 定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
$\\psi - \\vartheta$の分解と$\\vartheta(x) = O(x),\\ \\psi(x) = O(x)$、実数$s \\to 1+$での$\\zeta(s) - \\frac{1}{s - 1} = \\gamma_{\\mathrm{E}} + O(s - 1)$、正則関数の実方向微分と複素微分の一致、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）、広義積分の正則性（<!--ref:identity-continuation#thm-8-4|定理 {n}.4-->[定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->）、および$(s - 1)\\zeta(s)$の$\\operatorname{Re}(s) > 0$での正則性。

### 除去可能特異点と対数微分の留数 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
除去可能特異点の判定、および有理型関数の対数微分が零点$\\rho$にもつ単純極の留数$\\operatorname{ord}_\\rho(\\zeta)$。

### 非自明零点の性質と上限$\\Theta$ | <!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#thm-17-2|§{n}.2 定理 {n}.2-->[§17.2 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->・<!--ref:zeros#def-17-3|§{n}.5 定義 {n}.3-->[§17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->
実軸$(0, 1)$での$\\zeta(\\sigma) < 0$、閉帯$0 \\le \\operatorname{Re}(\\rho) \\le 1,\\ \\operatorname{Im}(\\rho) \\ne 0$と対称性$\\rho \\mapsto 1 - \\rho$、非自明零点の無限性（$Z_\\xi \\ne \\emptyset$）、および上限$\\Theta := \\sup_{\\rho \\in Z_\\xi}\\operatorname{Re}(\\rho) \\in [\\frac{1}{2}, 1]$。

### 古典的無零点領域・素数定理と同値命題 | <!--ref:pnt#thm-30-1|第{n}章 §{n}.2 定理 {n}.1-->[第30章 §30.2 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->・<!--ref:pnt#thm-30-2|§{n}.3 定理 {n}.2-->[§30.3 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->・<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->
非自明零点の臨界帯$0 < \\operatorname{Re}(\\rho) < 1$への所属、素数定理、および$\\Theta \\le \\Theta_0 \\iff \\psi(x) - x = O_{\\Theta_0}(x^{\\Theta_0}(\\log x)^2)$。

### ランダウの正値性定理と有理型積分の無極性 | <!--ref:landau-positivity#thm-42-1|§{n}.1 定理 {n}.1-->[§42.1 定理 42.1](#thm-42-1)<!--/ref-->・<!--ref:landau-positivity#cor-42-1|§{n}.2 系 {n}.1-->[§42.2 系 42.1](#cor-42-1)<!--/ref-->
非負関数のメリン積分に対する実特異点定理と、片側上界から無極性を導く共通判定法。
:::

<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の明示公式（<!--ref:explicit-formula#prop-27-1|命題 {n}.1-->[命題 27.1](./ch27-explicit-formula-and-spectrum.md#prop-27-1)<!--/ref-->）では、共役な非自明零点対$\\rho = \\beta + i\\gamma,\\ \\overline{\\rho} = \\beta - i\\gamma$（$\\gamma > 0$）について、重複度を数えた1組ごとの寄与として$\\psi_0(x) - x$に振動波

$$
W_\\rho(x) = -\\frac{2 x^\\beta}{\\sqrt{\\beta^2 + \\gamma^2}}\\sin\\!\\left(\\gamma\\log x + \\arctan\\!\\left(\\frac{\\beta}{\\gamma}\\right)\\right)
$$

をもたらすことを見た。しかし無限個の波の干渉により上側だけに偏ることが起きないか、また$\\Theta$が単一の零点で達成されない場合や$\\Theta = \\frac{1}{2}$の場合も同様に扱えるかは、波を個別に眺めただけでは決まらない。

<!--ref:landau-positivity#cor-42-1|系 {n}.1-->[系 42.1](#cor-42-1)<!--/ref--> (3)を誤差$\\psi(x) - x$のメリン表示へ適用すると、無限個の波の干渉を解かずに極の配置だけから正負両方向への振動が一挙に導かれる。ここで鍵になるのは、<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)で示した通り、$\\zeta(s)$が**実軸の開区間$(0, 1)$上に零点をもたない事実**<!--mn:mn-42-5-->である。

::: margin mn-42-5 | 実軸上の無零点性の役割 | 実軸の開区間$(0, 1)$上に零点をもたない事実
もし$(0, 1)$上の実点$\\sigma_0 > \\theta$で$\\zeta(\\sigma_0) = 0$となったとすると、後の<!--ref:landau-positivity#thm-42-2|定理 {n}.2-->[定理 42.2](#thm-42-2)<!--/ref-->の証明で定義する関数$H(s) = -\\frac{\\zeta'(s)}{s\\zeta(s)} - \\frac{1}{s - 1}$が実区間$(\\theta, \\infty)$内の$\\sigma_0$に極をもち、収束軸での正則延長不可能性と両立してしまうため背理法が破綻します。実際は$(0, 1)$上で$\\zeta(\\sigma) < 0$ゆえ、$\\operatorname{Re}(s) > 0$の極はすべて虚部$\\gamma \\ne 0$をもち実軸から離れています。
:::

<a id="thm-42-2"></a>
> **定理 42.2（無条件：誤差$\\psi(x) - x$の$\\Omega_\\pm$振動と片側評価による無零点帰着）**
> 1. **無条件の両方向振動$\\Omega_\\pm$**
>    非自明零点の実部の上限$\\Theta := \\sup\\{\\operatorname{Re}(\\rho) : \\rho \\in Z_\\xi\\} \\in [\\frac{1}{2}, 1]$に対して（$\\Theta$が達成されるか否か、および$\\Theta = \\frac{1}{2}$か否かを問わず）、すべての実数$\\varepsilon > 0$で
>
>    $$
>    \\psi(x) - x = \\Omega_\\pm\\bigl(x^{\\Theta - \\varepsilon}\\bigr) \\qquad (x \\to \\infty)
>    $$
>
>    が成り立つ。とくに$\\Theta \\ge \\frac{1}{2}$より、無条件で任意の$\\varepsilon > 0$に対し$\\psi(x) - x = \\Omega_\\pm(x^{1/2 - \\varepsilon})$が成立し、$\\psi(x) - x$は$x \\to \\infty$で無限回符号を変える。
> 2. **片側評価から無零点性への同値性**
>    任意の定数$\\Theta_0 \\in [\\frac{1}{2}, 1)$を固定するとき、以下の4条件は互いに同値である：
>    - **(Z)** $\\Theta \\le \\Theta_0$（開半平面$\\{\\operatorname{Re}(s) > \\Theta_0\\}$に$\\zeta(s)$の零点がない；$\\Theta_0 = \\frac{1}{2}$のときリーマン予想）。
>    - **($\\mathrm{E}_\\psi$)** すべての$x \\ge 2$に対して$\\psi(x) - x = O_{\\Theta_0}\\bigl(x^{\\Theta_0}(\\log x)^2\\bigr)$。
>    - **($\\mathrm{U}_+$)** 任意の$\\varepsilon > 0$に対し定数$C_\\varepsilon > 0$と$X_\\varepsilon \\ge 1$が存在して、すべての$x \\ge X_\\varepsilon$で$\\psi(x) - x \\le C_\\varepsilon x^{\\Theta_0 + \\varepsilon}$。
>    - **($\\mathrm{U}_-$)** 任意の$\\varepsilon > 0$に対し定数$C_\\varepsilon > 0$と$X_\\varepsilon \\ge 1$が存在して、すべての$x \\ge X_\\varepsilon$で$\\psi(x) - x \\ge -C_\\varepsilon x^{\\Theta_0 + \\varepsilon}$。

**証明.** **準備（$H(s)$のメリン表示と実軸上の無極性）.** まず開半平面$\\Omega_0 := \\{\\operatorname{Re}(s) > 0\\}$上の有理型関数

$$
H(s) := -\\frac{\\zeta'(s)}{s\\zeta(s)} - \\frac{1}{s - 1}
$$

の性質を調べる。実数$s > 1$では<!--ref:zeta-wall#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref--> (2)より$\\int_1^\\infty (\\psi(x) - x)x^{-s - 1}\\,dx = H(s)$が成り立つ。チェビシェフ評価$\\psi(x) = O(x)$（<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->）と<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->より左辺は$\\{\\operatorname{Re}(s) > 1\\}$上で絶対収束かつ正則であり、右辺も<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)により正則である。ゆえに一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）から$\\{\\operatorname{Re}(s) > 1\\}$全域で

$$
\\int_1^{\\infty} \\bigl(\\psi(x) - x\\bigr)x^{-s - 1}\\,dx = H(s)
$$

が成立する。

次に$H(s)$の極を確定する。<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)より$h(s) := (s - 1)\\zeta(s)$は$\\Omega_0$上で正則かつ$h(1) = 1$である。実軸右側から<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)で$\\frac{h(s) - 1}{s - 1} = \\zeta(s) - \\frac{1}{s - 1} = \\gamma_{\\mathrm{E}} + O(s - 1)$（$s \\to 1+$）を計算し、$h$の正則性（<!--ref:complex-powers#def-6-2|第{n}章 定義 {n}.2-->[第6章 定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->）により複素微分へ一致させると$h'(1) = \\gamma_{\\mathrm{E}}$を得る。よって$s \\to 1$で$-\\frac{\\zeta'(s)}{\\zeta(s)} = \\frac{1}{s - 1} - \\frac{h'(s)}{h(s)} = \\frac{1}{s - 1} - \\gamma_{\\mathrm{E}} + O(s - 1)$となり、$\\frac{1}{s} = 1 - (s - 1) + O((s - 1)^2)$を掛けて

$$
\\begin{aligned}
-\\frac{\\zeta'(s)}{s\\zeta(s)}
&= \\left(\\frac{1}{s - 1} - \\gamma_{\\mathrm{E}} + O(s - 1)\\right) \\\\
&\\quad \\times \\bigl(1 - (s - 1) + O((s - 1)^2)\\bigr) \\\\
&= \\frac{1}{s - 1} - (1 + \\gamma_{\\mathrm{E}}) + O(s - 1)
\\end{aligned}
$$

を得る。これより$H(s) = -(1 + \\gamma_{\\mathrm{E}}) + O(s - 1)$（$s \\to 1$）となるから、<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (1)より$s = 1$は$H(s)$の除去可能特異点である。

また$\\sigma > 1$では$\\zeta(\\sigma) > 1 > 0$、$\\sigma \\in (0, 1)$では<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)より$\\zeta(\\sigma) < 0$であるため、**$H(s)$は正の実軸$(0, \\infty)$上に極をもたない**。他方、任意の非自明零点$\\rho \\in Z_\\xi$は<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2), (3)（閉帯への閉じ込め・$\\operatorname{Im}(\\rho) \\ne 0$と対称性$\\rho \\mapsto 1 - \\rho$）および<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (1)より$0 < \\operatorname{Re}(\\rho) < 1$かつ$\\operatorname{Im}(\\rho) \\ne 0$を満たし、<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (2)より$H(s)$は$s = \\rho$に留数$-\\frac{\\operatorname{ord}_\\rho(\\zeta)}{\\rho} \\ne 0$の単純極をもつ。

**(1) 両方向振動$\\Omega_\\pm$の導出.** 任意の$\\varepsilon > 0$を固定し、中点$\\theta := \\frac{\\max(0, \\Theta - \\varepsilon) + \\Theta}{2}$をとる。$\\Theta \\ge \\frac{1}{2} > 0$ゆえ$0 < \\theta < \\Theta \\le 1$（とくに$\\theta \\in (0, 1)$）かつ$\\theta > \\Theta - \\varepsilon$が成り立つ。上限$\\Theta$の定義と$Z_\\xi \\ne \\emptyset$（<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1)）より、$\\operatorname{Re}(\\rho_0) > \\theta$を満たす零点$\\rho_0 \\in Z_\\xi$が存在する。

2つの実数値関数$B_\\pm(x) := \\pm\\bigl(\\psi(x) - x\\bigr) \\in \\mathrm{PC}_{\\mathrm{loc}}([1, \\infty))$に対し、そのメリン型積分は$\\operatorname{Re}(s) > 1$で絶対収束し$\\pm H(s)$に一致する。$\\pm H(s)$は$\\{\\operatorname{Re}(s) > \\theta\\}$上で有理型であり$(\\theta, \\infty)$上に極をもたないが、$s = \\rho_0$に極をもつ。よって<!--ref:landau-positivity#cor-42-1|系 {n}.1-->[系 42.1](#cor-42-1)<!--/ref--> (3)の対偶により、どのような$C > 0$と$X_0 \\ge 1$に対しても$B_+(x) > C x^\\theta$となる$x = x_+ \\ge X_0$と$B_-(x) > C x^\\theta$となる$x = x_- \\ge X_0$がともに存在する。

$x \\ge 1$では$\\theta > \\Theta - \\varepsilon$より$x^\\theta \\ge x^{\\Theta - \\varepsilon}$であるから、$\\psi(x_+) - x_+ > C x_+^{\\Theta - \\varepsilon}$および$\\psi(x_-) - x_- < -C x_-^{\\Theta - \\varepsilon}$が成り立ち、

$$
\\begin{aligned}
\\limsup_{x \\to \\infty}\\frac{\\psi(x) - x}{x^{\\Theta - \\varepsilon}} &= +\\infty > 0, \\\\
\\liminf_{x \\to \\infty}\\frac{\\psi(x) - x}{x^{\\Theta - \\varepsilon}} &= -\\infty < 0
\\end{aligned}
$$

を得る。

**(2) 片側評価と無零点条件の同値性.** **(Z) $\\iff$ ($\\mathrm{E}_\\psi$)**は<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->であり、**($\\mathrm{E}_\\psi$) $\\implies$ ($\\mathrm{U}_\\pm$)**は$(\\log x)^2 = O_\\varepsilon(x^\\varepsilon)$から従う。逆向きに、もし$\\Theta > \\Theta_0$なら$\\varepsilon := \\frac{\\Theta - \\Theta_0}{3} > 0$とおくと$\\Theta_0 + \\varepsilon = \\Theta - 2\\varepsilon$となるため、($\\mathrm{U}_+$)では$\\limsup_{x \\to \\infty}\\frac{\\psi(x) - x}{x^{\\Theta - \\varepsilon}} \\le 0$、($\\mathrm{U}_-$)では$\\liminf_{x \\to \\infty}\\frac{\\psi(x) - x}{x^{\\Theta - \\varepsilon}} \\ge 0$となっていずれも(1)に反する。したがって上界($\\mathrm{U}_+$)のみ、または下界($\\mathrm{U}_-$)のみから$\\Theta \\le \\Theta_0$が導かれ、とくに$\\Theta_0 = \\frac{1}{2}$のときは対称性$\\rho \\leftrightarrow 1 - \\rho$（<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)）から臨界線の左右両側の非自明零点が同時に排除される。$\\blacksquare$

なお、($\\mathrm{U}_-$)から直接に非負関数$C_1 x^\\theta + (\\psi(x) - x)$を構成し、$s = 1$の極相殺と各零点における留数の符号を追って無零点性を確かめる検算は<!--ex:landau-positivity#exr-42-4|問題 {n}.4-->[問題 42.4](../exercises/ex42.md#exr-42-4)<!--/ex-->で行う。

ここで歴史的な定理との関係を正確に切り分ける。<!--ref:landau-positivity#thm-42-2|定理 {n}.2-->[定理 42.2](#thm-42-2)<!--/ref--> (1)は$\\psi(x) - x$の符号逆転を無条件に示すが、ここから$\\pi(x) - \\operatorname{li}(x)$の符号逆転が直ちに従うわけではない。

その理由は$\\psi(x)$と$\\vartheta(x) = \\sum_{p \\le x}\\log p$の差にある。<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (1)より$x \\ge 4$で$\\psi(x) - \\vartheta(x) = \\vartheta(\\sqrt{x}) + \\sum_{3 \\le k \\le \\log_2 x}\\vartheta(x^{1/k})$と分解され、素数定理（<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->）より第1項は$\\vartheta(\\sqrt{x}) \\sim \\sqrt{x}$、3乗以上の和はチェビシェフ評価$\\vartheta(y) = O(y)$と項数$O(\\log x)$から$O(x^{1/3}\\log x) = o(\\sqrt{x})$となる。ゆえに**素数2乗項から平方根規模の正の偏りが生じ**<!--mn:mn-42-6-->、$\\psi(x) - \\vartheta(x) \\sim \\sqrt{x}$が成り立つ。

::: margin mn-42-6 | 素数2乗項の正バイアス | 素数2乗項から平方根規模の正の偏りが生じ
素数冪を数える$\\psi(x)$は、素数だけを数える$\\vartheta(x)$より素数の2乗の分だけ約$\\sqrt{x}$大きくなります。したがって$\\vartheta(x) - x$は$\\psi(x) - x$より約$\\sqrt{x}$だけ下にずれており、これが$\\pi(x) < \\operatorname{li}(x)$が非常に大きな$x$まで続く背景です。
:::

もし$\\Theta = \\frac{1}{2}$であれば、<!--ref:landau-positivity#thm-42-2|定理 {n}.2-->[定理 42.2](#thm-42-2)<!--/ref--> (1)の$\\psi(x) - x = \\Omega_\\pm(x^{1/2 - \\varepsilon})$で保証された下界の尺度$x^{1/2 - \\varepsilon}$が$\\psi(x) - \\vartheta(x) \\sim \\sqrt{x}$の規模を下回るため、この評価だけからは$\\vartheta(x) - x$が正になることを保証できない。実際、**ヤン・ビュテ**（Jan Büthe）[\`[But18]\`](../references/bibliography.md#bib-but18)はオフセット付き$\\operatorname{Li}(x)$ではなく標準の主値対数積分$\\operatorname{li}(x)$に対し、$2 \\le x \\le 10^{19}$のすべてで$\\pi(x) < \\operatorname{li}(x)$を検証している。

$\\pi(x) - \\operatorname{li}(x)$の符号の無限回の逆転について、1914年に**ジョン・エデンサー・リトルウッド**（John Edensor Littlewood）が[\`[Lit1914]\`](../references/bibliography.md#bib-lit1914)において証明の概略とともに

$$
\\pi(x) - \\operatorname{li}(x) = \\Omega_\\pm\\!\\left(\\frac{\\sqrt{x}}{\\log x}\\log\\log\\log x\\right) \\qquad (x \\to \\infty)
$$

を発表した。詳しい証明はハーディとの共著論文（*Acta Mathematica* **41**, pp. 119–196, §5；書誌は[\`[Lit1914]\`](../references/bibliography.md#bib-lit1914)参照）で与えられた。本書ではこの振動評価の証明には立ち入らない（なおこの振動スケール$\\frac{\\sqrt{x}}{\\log x}\\log\\log\\log x$は$\\pi(x)$側の基準$\\frac{\\sqrt{x}}{\\log x}$に$\\log\\log\\log x$を掛けたものであり、$\\psi - \\vartheta$で比較した$\\sqrt{x}$そのものと混同しないこと；<!--ex:landau-positivity#exr-42-2|問題 {n}.2-->[問題 42.2](../exercises/ex42.md#exr-42-2)<!--/ex-->参照）。

<!--ref:landau-positivity#thm-42-2|定理 {n}.2-->[定理 42.2](#thm-42-2)<!--/ref--> (2)により、固定した$\\Theta_0 \\in [\\frac{1}{2}, 1)$に対し、階段関数$\\psi(x)$から一次関数$x$を引いた不連続な誤差関数$\\psi(x) - x$について任意の$\\varepsilon > 0$ごとに十分大きなすべての$x \\ge X_\\varepsilon$で片側上界$\\psi(x) - x \\le C_\\varepsilon x^{\\Theta_0 + \\varepsilon}$（$C_\\varepsilon > 0$）が得られれば、開半平面$\\{\\operatorname{Re}(s) > \\Theta_0\\}$での$\\zeta(s)$の無零点性（$\\Theta \\le \\Theta_0$）が従うことは証明された。ここで注意しておきたいのは、<!--ref:landau-positivity#cor-42-1|系 {n}.1-->[系 42.1](#cor-42-1)<!--/ref--> (3)をそのまま使えた背景には、$\\zeta(s)$については実軸$(0, 1)$上で$\\zeta(\\sigma) < 0$（無零点）があらかじめ分かっていた事情があるという点である（実軸上の極があれば具体例$B_1(x) = -x^{3/4}$のように片側上界から無極性を引き出せない）。後に**第IX部**の<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->で一般のディリクレ$L$関数を扱う際には実軸$(0, 1)$上の無零点性を前提にできないため、本章の<!--ref:landau-positivity#thm-42-1|定理 {n}.1-->[定理 42.1](#thm-42-1)<!--/ref--> (2)と<!--ref:landau-positivity#cor-42-1|系 {n}.1-->[系 42.1](#cor-42-1)<!--/ref--> (1)に立ち返り、万一実軸上に極があると仮定したときの留数の符号を調べて矛盾を導くことになる。

ここから先は、目的に応じて進む道を選べる。本書の**主経路**を先に追うなら、次章<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の長い窓定理を通らず、そのまま<!--ch:dirichlet-characters-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)<!--/ch-->へ進んでよい。主経路では本章の正値性定理と<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->のオイラー積から<!--ch:dirichlet-characters-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)<!--/ch-->のディリクレ指標へ入り、まず<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->で<!--ref:landau-positivity#thm-42-1|定理 {n}.1-->[定理 42.1](#thm-42-1)<!--/ref--> (1)を用いて実非主ディリクレ指標に対する$L(1, \\chi) \\ne 0$を証明したうえで、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->で、選ぶ素数$d$ごとの閾値$X_d$に対する**十分大きなすべての実数$x \\ge X_d$**での片側帰着（<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->）を確立する。なお、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->での比較や<!--ex:quadratic-twist-reduction#exr-51-1|問題 {n}.1-->[問題 51.1](../exercises/ex51.md#exr-51-1)<!--/ex-->では<!--ref:smoothed-reduction#sec-43-1|第{n}章 §{n}.1-->[第43章 §43.1](./ch43-landau-theorem-and-smoothed-reduction.md#sec-43-1)<!--/ref-->の<!--ref:smoothed-reduction#def-43-1|定義 {n}.1-->[定義 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#def-43-1)<!--/ref-->と<!--ref:smoothed-reduction#lem-43-1|補題 {n}.1-->[補題 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#lem-43-1)<!--/ref-->を使うため、必要になったときにそこへ戻ればよい。

一方、**長い窓区間による比較経路**を追うなら、次章<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->へ進む。指示関数のメリン核$\\frac{1}{s}$は垂直線上の減衰が遅いため、<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->では連続重みによる平滑化残差$G(x)$へ移したうえで、固定した$0 < \\theta < 1$に対し、半直線全体ではなく、任意に大きい実数$Y$がとれて各長い窓区間$[Y, Y^{3/2}]$の**すべての実数$x \\in [Y, Y^{3/2}]$**で$Y$に依存しない定数$C > 0$により$G(x) \\le C x^\\theta$が成り立つという上界だけで$\\operatorname{Re}(s) > \\theta$での$\\zeta(s)$の無零点性を導けることを証明し、**第XVI部**前半（<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->）で用いる比較経路に備える。

---

<a id="sec-42-4"></a>
## §42.4 演習問題

---

<a id="col-42-01"></a>
::: info 章末余白コラム：ランダウとリトルウッド
#### 1. ランダウの1905年定理と測度論を使わない再構成

非負係数のディリクレ級数が収束軸の実点に特異点をもつという原理は、ランダウの1905年の論文[\`[Lan1905]\`](../references/bibliography.md#bib-lan1905) p. 536（級数の実特異点に関する該当箇所；後年の著者本人の引用により確認）に遡り、体系書[\`[Lan1909]\`](../references/bibliography.md#bib-lan1909)やハーディ＝リースの共著[\`[HR1915]\`](../references/bibliography.md#bib-hr1915)で基本道具となった。

本章の区分的連続関数に対するメリン積分版（<!--ref:landau-positivity#thm-42-1|定理 {n}.1-->[定理 42.1](#thm-42-1)<!--/ref--> (2)）と<!--ref:landau-positivity#cor-42-1|系 {n}.1-->[系 42.1](#cor-42-1)<!--/ref-->による整理は、標準教科書（[\`[Dav00]\`](../references/bibliography.md#bib-dav00), [\`[IK04]\`](../references/bibliography.md#bib-ik04), [\`[MV06]\`](../references/bibliography.md#bib-mv06)）の論旨を測度論なしで組んだ本書の再構成である。

#### 2. リトルウッドの符号逆転（1914年）と数値限界

ガウス書簡[\`[Gau1849]\`](../references/bibliography.md#bib-gauss1849)以来、観測範囲では$\\pi(x) < \\operatorname{li}(x)$が続き、ビュテ[\`[But18]\`](../references/bibliography.md#bib-but18)は$2 \\le x \\le 10^{19}$でオフセット付き$\\operatorname{Li}(x)$ではなく標準の$\\operatorname{li}(x)$について$\\pi(x) < \\operatorname{li}(x)$を検証した。

これに対しリトルウッドは1914年の[\`[Lit1914]\`](../references/bibliography.md#bib-lit1914)で$\\pi(x) - \\operatorname{li}(x) = \\Omega_\\pm\\bigl(\\frac{\\sqrt{x}}{\\log x}\\log\\log\\log x\\bigr)$を証明の概略とともに発表し（詳しい証明はハーディとの共著 *Acta Mathematica* **41**, §5）、符号の無限回逆転を示した。この結果は<!--ref:landau-positivity#sec-42-3|§{n}.3-->[§42.3](#sec-42-3)<!--/ref-->の$\\psi(x) - x$の振動から直ちに導かれるものではない。また後年の研究[\`[STD15]\`](../references/bibliography.md#bib-std15)は$e^{727.9513\\dots}$付近に$\\pi(x) > \\operatorname{li}(x)$となる点が存在することを示して最初の逆転位置の上界を与えたものであり、最初の逆転位置そのものは確定していない。
:::
`,r=`# 第<!--chnum:landau-positivity-->42<!--/chnum-->章 演習問題

<a id="exr-42-1"></a>
### 問題 42.1（計算・証明｜★★☆）

非負関数のメリン積分においても、収束軸上で関数値が有限のまま正則延長不能になる具体例と、メルテンス関数$M(x) := \\sum_{n \\le x}\\mu(n)$に対する片側帰着を確かめよう。

1. 実数$x \\ge e$上の関数$A_0(x) := (\\log x)^{-2} > 0$を用いて、メリン型積分$I_2(s) := \\int_e^\\infty \\frac{x^{-s - 1}}{(\\log x)^2}\\,dx$を考える。置換$u = \\log x$により$I_2(s)$の収束軸が$\\sigma_c = 0$かつ$I_2(0) = 1 < \\infty$となることを示せ。さらに$\\{\\operatorname{Re}(s) > 0\\}$上で$I_2(s)$が正則かつ$I_2'(s) = -\\int_1^\\infty u^{-1} e^{-su}\\,du$となることを示したうえで、実数$\\sigma > 0$に対し$-I_2'(\\sigma)$を$[1, \\sigma^{-1}]$上で下から評価し、$\\lim_{\\sigma \\to 0+} I_2'(\\sigma) = -\\infty$から$s = 0$の近傍へ正則延長できないことを直接示せ（<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (2)の具体例）。
2. メルテンス関数$M(x) := \\sum_{n \\le x}\\mu(n)$に対し、アーベルの部分和分と<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)を用いて$\\operatorname{Re}(s) > 1$で$\\int_1^\\infty M(x) x^{-s - 1}\\,dx = \\frac{1}{s\\zeta(s)}$が成り立つことを示し、さらに<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)から$\\frac{1}{s\\zeta(s)}$が正の実軸$(0, \\infty)$上で正則であることを確認せよ。これと<!--ref:landau-positivity#cor-42-1|第{n}章 系 {n}.1-->[第42章 系 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref--> (3)を用いて、任意の固定した$\\Theta_0 \\in [\\frac{1}{2}, 1)$に対し「すべての$\\varepsilon > 0$で十分大きな全$x$につき片側上界$M(x) \\le C_\\varepsilon x^{\\Theta_0 + \\varepsilon}$が成り立つならば$\\Theta \\le \\Theta_0$である」ことを証明せよ。

::: details ヒント
前半は$x = e^u$と置換し、正則性は$\\{\\operatorname{Re}(s) > 0\\}$内の任意の非空コンパクト集合$K$上の優関数で示し、導関数の発散は$0 < \\sigma < \\frac{1}{2}$の区間$[1, \\sigma^{-1}]$上の評価を用いる。後半は$\\lvert M(x)\\rvert \\le x$から$\\frac{1}{s\\zeta(s)}$のメリン表示と$(0, \\infty)$上の正則性を確かめ、<!--ref:landau-positivity#cor-42-1|第{n}章 系 {n}.1-->[第42章 系 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref--> (3)を適用する。
:::

::: details 解答
1. $x \\ge e$で$x = e^u$（$u \\in [1, \\infty),\\ dx/x = du$）と置換すると、任意の実数$\\sigma \\in \\mathbb{R}$に対し

   $$
   I_2(\\sigma) = \\int_1^{\\infty} u^{-2} e^{-\\sigma u}\\,du
   $$

   となる。$\\sigma = 0$では$\\int_1^\\infty u^{-2}\\,du = 1 < \\infty$ゆえ$I_2(0) = 1$であり、単調性よりすべての$\\sigma \\ge 0$で収束する。一方$\\sigma < 0$では$u \\to \\infty$で$u^{-2} e^{-\\sigma u} \\to +\\infty$となるため発散し、収束軸は$\\sigma_c = 0$である。

   次に開半平面$\\{\\operatorname{Re}(s) > 0\\}$内の任意の非空コンパクト集合$K$をとると、$\\sigma_1 := \\min_{s \\in K}\\operatorname{Re}(s) > 0$が存在する。すべての$s \\in K$と$u \\ge 1$で$\\lvert u^{-2} e^{-su}\\rvert \\le e^{-\\sigma_1 u}$が$[1, \\infty)$上可積分であるため、<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->より$I_2(s)$は$\\{\\operatorname{Re}(s) > 0\\}$全体で正則であり、$I_2'(s) = -\\int_1^\\infty u^{-1} e^{-su}\\,du$が成り立つ。

   そこで$0 < \\sigma < \\frac{1}{2}$をとると、区間$[1, \\sigma^{-1}]$上では$0 < \\sigma u \\le 1$ゆえ$e^{-\\sigma u} \\ge e^{-1}$が成立し、

   $$
   \\begin{aligned}
   -I_2'(\\sigma)
   &= \\int_1^{\\infty} \\frac{e^{-\\sigma u}}{u}\\,du \\\\
   &\\ge \\int_1^{\\sigma^{-1}} \\frac{e^{-1}}{u}\\,du \\\\
   &= \\frac{1}{e}\\log\\left(\\frac{1}{\\sigma}\\right)
   \\xrightarrow{\\sigma \\to 0+} +\\infty
   \\end{aligned}
   $$

   を得る。仮に$s = 0$の開近傍へ正則延長できたなら$\\lim_{\\sigma \\to 0+} I_2'(\\sigma)$は有限値に収束するはずなので、正則延長は不可能である。

2. すべての$n \\in \\mathbb{N}$で$\\lvert\\mu(n)\\rvert \\le 1$ゆえ$\\lvert M(x)\\rvert \\le x$（$x \\ge 1$）である。実数$s = \\sigma > 1$では<!--ref:zeta-wall#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref--> (1)と<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)より$\\int_1^\\infty M(x) x^{-s - 1}\\,dx = \\frac{1}{s}\\sum_{n=1}^\\infty \\mu(n)n^{-s} = \\frac{1}{s\\zeta(s)}$が成り立つ。両辺は$\\{\\operatorname{Re}(s) > 1\\}$で絶対収束かつ正則ゆえ、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）により$\\{\\operatorname{Re}(s) > 1\\}$全域で

   $$
   \\int_1^{\\infty} M(x)\\,x^{-s - 1}\\,dx = \\frac{1}{s\\zeta(s)}
   $$

   が成り立つ。

   右辺の$R(s) := \\frac{1}{s\\zeta(s)}$は$\\{\\operatorname{Re}(s) > 0\\}$上の有理型関数であり、$s = 1$では$(s - 1)\\zeta(s) \\to 1$より$\\lim_{s \\to 1} R(s) = 0$と正則に補完される。さらに$\\sigma > 1$で$\\zeta(\\sigma) > 1$、$\\sigma \\in (0, 1)$で$\\zeta(\\sigma) < 0$（<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)）ゆえ、$R(s)$は正の実軸$(0, \\infty)$上に極をもたない。一方、任意の非自明零点$\\rho \\in Z_\\xi$は$R(s)$の極である。

   いま仮定の片側上界のもとで背理法により$\\Theta > \\Theta_0$と仮定する。$\\varepsilon := \\frac{\\Theta - \\Theta_0}{3} > 0$とおき、$\\theta := \\Theta_0 + \\varepsilon = \\Theta - 2\\varepsilon \\in (0, 1)$をとれば、上限$\\Theta$の定義より$\\operatorname{Re}(\\rho_0) > \\theta$を満たす零点$\\rho_0 \\in Z_\\xi$が存在する。仮定からある$C > 0,\\ X_0 \\ge 1$で全$x \\ge X_0$につき$M(x) \\le C x^\\theta$が成り立ち、実数値関数$M \\in \\mathrm{PC}_{\\mathrm{loc}}([1, \\infty))$とそのメリン積分$R(s)$は<!--ref:landau-positivity#cor-42-1|第{n}章 系 {n}.1-->[第42章 系 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref--> (3)の仮定をすべて満たす。よって$R(s)$は$\\{\\operatorname{Re}(s) > \\theta\\}$に極をもたないことになり、$s = \\rho_0$での極に矛盾する。したがって$\\Theta \\le \\Theta_0$である。$\\blacksquare$
:::

---

<a id="exr-42-2"></a>
### 問題 42.2（証明・対比｜★★☆）

第1チェビシェフ関数$\\vartheta(x) = \\sum_{p \\le x}\\log p$の誤差$\\vartheta(x) - x$に、<!--ref:landau-positivity#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref--> (1)を適用したときに何が言え、どこでリトルウッドの1914年論文（[\`[Lit1914]\`](../references/bibliography.md#bib-lit1914)）と分かれるのかを確かめよう。

1. <!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](../chapters/ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)の不等式$0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x$と<!--ref:landau-positivity#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref--> (1)を用いて、$\\Theta \\in [\\frac{1}{2}, 1]$の値によらず無条件に任意の$\\varepsilon > 0$に対し$\\vartheta(x) - x = \\Omega_-(x^{\\Theta - \\varepsilon})$が成り立つこと、さらに仮に$\\Theta > \\frac{1}{2}$であれば任意の$\\varepsilon > 0$に対し$\\vartheta(x) - x = \\Omega_+(x^{\\Theta - \\varepsilon})$も成り立つことを証明せよ。
2. 素数定理（<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](../chapters/ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->）を<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](../chapters/ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (1)に適用して$\\lim_{x \\to \\infty} \\frac{\\psi(x) - \\vartheta(x)}{\\sqrt{x}} = 1$を示せ。さらにモデル関数$E(x) := \\frac{\\sqrt{x}}{\\log x}\\cos(\\log x)$（$x \\ge e^2$）が任意の$\\varepsilon > 0$で$E(x) = \\Omega_\\pm(x^{1/2 - \\varepsilon})$を満たす一方、すべての十分大きな$x$で$E(x) - (\\psi(x) - \\vartheta(x)) < 0$となることを確かめ、$\\Theta = \\frac{1}{2}$の場合に$\\psi(x) - x = \\Omega_\\pm(x^{1/2 - \\varepsilon})$のみから$\\vartheta(x) - x$の符号逆転が導けない理由と、リトルウッドの$\\pi(x) - \\operatorname{li}(x)$に関する結果とのスケールの違いを説明せよ。

::: details ヒント
$\\vartheta(x) - x = (\\psi(x) - x) - (\\psi(x) - \\vartheta(x))$において、負側は$\\psi(x) - \\vartheta(x) \\ge 0$が下向きに働き、正側では$\\Theta > \\frac{1}{2}$のもとで$\\varepsilon > 0$を必要なら小さく取り直して$\\Theta - \\varepsilon_1 > \\frac{1}{2}$とすることが鍵になる。後半は$\\vartheta(\\sqrt{x}) \\sim \\sqrt{x}$と$k \\ge 3$のチェビシェフ評価から$\\psi(x) - \\vartheta(x) \\sim \\sqrt{x}$を出し、$E(x)$では正・負双方の点列$x_k^+,\\ x_k^-$を確認する。
:::

::: details 解答
1. 恒等式$\\vartheta(x) - x = (\\psi(x) - x) - (\\psi(x) - \\vartheta(x))$と$0 \\le \\psi(x) - \\vartheta(x) \\le \\sqrt{x}\\log x$を用いる。

   まず負の側$\\Omega_-$については、全$x \\ge 1$で$\\psi(x) - \\vartheta(x) \\ge 0$ゆえ$\\vartheta(x) - x \\le \\psi(x) - x$である。<!--ref:landau-positivity#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref--> (1)より任意の$\\varepsilon > 0$で$\\liminf_{x \\to \\infty}\\frac{\\psi(x) - x}{x^{\\Theta - \\varepsilon}} < 0$となるから、

   $$
   \\liminf_{x \\to \\infty}\\frac{\\vartheta(x) - x}{x^{\\Theta - \\varepsilon}}
   \\le \\liminf_{x \\to \\infty}\\frac{\\psi(x) - x}{x^{\\Theta - \\varepsilon}}
   < 0
   $$

   となり、無条件に$\\vartheta(x) - x = \\Omega_-(x^{\\Theta - \\varepsilon})$が成立する。

   次に$\\Theta > \\frac{1}{2}$とし、任意の$\\varepsilon > 0$をとる。$\\varepsilon_1 := \\min\\!\\bigl(\\varepsilon,\\, \\frac{1}{2}(\\Theta - \\frac{1}{2})\\bigr) > 0$とおくと、$\\Theta - \\varepsilon_1 > \\frac{1}{2}$かつ$x^{\\Theta - \\varepsilon_1} \\ge x^{\\Theta - \\varepsilon}$（$x \\ge 1$）が成り立ち、$x \\to \\infty$で$\\frac{\\sqrt{x}\\log x}{x^{\\Theta - \\varepsilon_1}} \\to 0$である。<!--ref:landau-positivity#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref--> (1)より定数$c > 0$と発散列$x_k \\to \\infty$で$\\psi(x_k) - x_k \\ge c\\,x_k^{\\Theta - \\varepsilon_1}$となるから、十分大きな$k$で$\\sqrt{x_k}\\log x_k \\le \\frac{c}{2} x_k^{\\Theta - \\varepsilon_1}$となり、

   $$
   \\begin{aligned}
   \\vartheta(x_k) - x_k
   &\\ge \\bigl(\\psi(x_k) - x_k\\bigr) - \\sqrt{x_k}\\log x_k \\\\
   &\\ge \\frac{c}{2} x_k^{\\Theta - \\varepsilon_1}
   \\ge \\frac{c}{2} x_k^{\\Theta - \\varepsilon}
   \\end{aligned}
   $$

   を得る。よって$\\vartheta(x) - x = \\Omega_+(x^{\\Theta - \\varepsilon})$である。

2. <!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](../chapters/ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (1)より$x \\ge 4$で

   $$
   \\psi(x) - \\vartheta(x)
   = \\vartheta(\\sqrt{x}) + \\sum_{3 \\le k \\le \\frac{\\log x}{\\log 2}} \\vartheta(x^{1/k})
   $$

   となる。素数定理（<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](../chapters/ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->と<!--ref:prime-map#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref--> (2)）より$\\lim_{x \\to \\infty}\\frac{\\vartheta(\\sqrt{x})}{\\sqrt{x}} = 1$である。残りの和は<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](../chapters/ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->の定数$C := 4\\log 2$より$0 \\le \\sum_{3 \\le k \\le \\log_2 x}\\vartheta(x^{1/k}) \\le \\frac{C}{\\log 2} x^{1/3}\\log x = o(\\sqrt{x})$と抑えられるため、$\\lim_{x \\to \\infty}\\frac{\\psi(x) - \\vartheta(x)}{\\sqrt{x}} = 1$が成り立つ。

   モデル関数$E(x) = \\frac{\\sqrt{x}}{\\log x}\\cos(\\log x)$については、正側点列$x_k^+ := e^{2\\pi k}$で$\\cos(\\log x_k^+) = +1$、負側点列$x_k^- := e^{(2k + 1)\\pi}$で$\\cos(\\log x_k^-) = -1$となる。任意の$\\varepsilon > 0$で

   $$
   \\begin{aligned}
   \\frac{E(x_k^+)}{(x_k^+)^{1/2 - \\varepsilon}} &= +\\frac{(x_k^+)^\\varepsilon}{2\\pi k} \\xrightarrow{k \\to \\infty} +\\infty, \\\\
   \\frac{E(x_k^-)}{(x_k^-)^{1/2 - \\varepsilon}} &= -\\frac{(x_k^-)^\\varepsilon}{(2k + 1)\\pi} \\xrightarrow{k \\to \\infty} -\\infty
   \\end{aligned}
   $$

   であるから、$E(x) = \\Omega_\\pm(x^{1/2 - \\varepsilon})$を満たす。一方、$x \\ge e^5$では$\\frac{1}{\\log x} \\le \\frac{1}{5} < \\frac{1}{4}$より$\\frac{\\sqrt{x}}{\\log x} < \\frac{1}{4}\\sqrt{x}$であり、また上の極限から十分大きなすべての$x$で$\\psi(x) - \\vartheta(x) \\ge \\frac{1}{2}\\sqrt{x}$が成り立つため、十分大きなすべての$x$で

   $$
   \\begin{aligned}
   E(x) - \\bigl(\\psi(x) - \\vartheta(x)\\bigr)
   &\\le \\frac{\\sqrt{x}}{\\log x} - \\frac{1}{2}\\sqrt{x} \\\\
   &< -\\frac{1}{4}\\sqrt{x} < 0
   \\end{aligned}
   $$

   と負のままである。

   このモデルが示す通り、$\\Theta = \\frac{1}{2}$のとき$\\psi(x) - x = \\Omega_\\pm(x^{1/2 - \\varepsilon})$という指数$1/2 - \\varepsilon$の情報だけでは、$\\psi(x) - x$の正の振れが素数2乗の正バイアス$\\psi(x) - \\vartheta(x) \\sim \\sqrt{x}$を上回るとは結論づけられない。他方、リトルウッドの1914年論文（[\`[Lit1914]\`](../references/bibliography.md#bib-lit1914)）が確立した$\\pi(x) - \\operatorname{li}(x) = \\Omega_\\pm\\bigl(\\frac{\\sqrt{x}}{\\log x}\\log\\log\\log x\\bigr)$は、$\\pi(x) - \\operatorname{li}(x)$側の基準スケール$\\frac{\\sqrt{x}}{\\log x}$を対数因子$\\log\\log\\log x$だけ上回る振動下界であり、この下界の比較尺度$\\frac{\\sqrt{x}}{\\log x}\\log\\log\\log x$自体は$o(\\sqrt{x})$であって、$\\pi(x) - \\operatorname{li}(x)$そのものが$\\sqrt{x}$を上回ると主張するものではない。両者のスケールの違いに注意する必要がある。$\\blacksquare$
:::

---

<a id="exr-42-3"></a>
### 問題 42.3（計算・対比｜★★☆）

交代ゼータ関数$\\eta(s) = \\sum_{n=1}^\\infty (-1)^{n-1} n^{-s}$と、有限個の負項の後に非負尾部が続くディリクレ級数を$s = 0$の近傍で比べ、正則延長の根拠と非負尾部の役割を確かめよう。

1. 実数$s \\le 0$では級数$\\sum_{n=1}^\\infty (-1)^{n-1} n^{-s}$の一般項が$0$に収束せず発散することを確かめよ。そのうえで、係数が交代することだけからではなく、<!--ref:landau-positivity#sec-42-1|第{n}章 §{n}.1-->[第42章 §42.1](../chapters/ch42-landau-positivity-and-oscillation.md#sec-42-1)<!--/ref-->（および<!--ex:identity-continuation#exr-8-2|第{n}章 問題 {n}.2-->[第8章 問題 8.2](./ex08.md#exr-8-2)<!--/ex--> (1)）で確認した恒等式$\\eta(s) = (1 - 2^{1 - s})\\zeta(s)$（$\\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上）と<!--ref:continuation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref--> (3)・<!--ref:continuation#thm-13-2|定理 {n}.2-->[定理 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref--> (1)を用いて、$\\eta(s)$が$s = 0$の開近傍（さらには$\\mathbb{C}$全体）へ正則延長され$\\eta(0) = \\frac{1}{2}$をとることを示し、これが<!--ref:landau-positivity#cor-42-1|第{n}章 系 {n}.1-->[第42章 系 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref--> (1)の数列版の仮定をどう外れているかを説明せよ。
2. 整数$N_0 \\ge 2$と任意の実数$b_1, \\dots, b_{N_0 - 1} \\in \\mathbb{R}$（負の値を含んでよい）を固定し、$n \\ge N_0$で非負の尾部$b_n := \\frac{1}{n} > 0$をもつディリクレ級数

   $$
   B(s) := \\sum_{n = 1}^{N_0 - 1} \\frac{b_n}{n^s} + \\sum_{n = N_0}^{\\infty} \\frac{1}{n^{s + 1}}
   $$

   を考える。尾部級数の収束軸が$\\sigma_c = 0$であることを示したうえで、$\\operatorname{Re}(s) > 0$において$B(s)$を$\\zeta(s + 1)$と有限和で表し、初めの有限個の係数$b_1, \\dots, b_{N_0 - 1}$をどれほど負に選んでも$s = 0$の開近傍へ正則延長できないことを、$s = 0$の極の主要部と<!--ref:landau-positivity#cor-42-1|第{n}章 系 {n}.1-->[第42章 系 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref--> (1)の双方から確かめよ。

::: details ヒント
1. $s \\le 0$では$\\lvert (-1)^{n-1}n^{-s}\\rvert \\ge 1$を見ます。正則延長は$(1 - 2^{1-s})\\zeta(s)$の$s = 1$における極の相殺と$\\zeta(0) = -\\frac{1}{2}$を用い、仮定との比較では偶数番目の符号を確認します。
2. 尾部級数は$\\sigma + 1 > 1$で収束し$\\sigma + 1 \\le 1$で発散します。$\\operatorname{Re}(s) > 0$で$\\zeta(s + 1)$との差を有限和として抜き出すと整関数しか現れません。
:::

::: details 解答
1. 実数$s \\le 0$に対しては、すべての$n \\in \\mathbb{N}$で$-s \\ge 0$ゆえ$n^{-s} \\ge 1$であり、一般項の絶対値が$\\lvert (-1)^{n-1} n^{-s}\\rvert = n^{-s} \\ge 1$となって$n \\to \\infty$で$0$に収束しない。したがって$\\sum_{n=1}^\\infty (-1)^{n-1} n^{-s}$はすべての$s \\le 0$で発散する。

   係数が交代するという理由だけからは正則延長できるとは推論できないため、<!--ref:landau-positivity#sec-42-1|第{n}章 §{n}.1-->[第42章 §42.1](../chapters/ch42-landau-positivity-and-oscillation.md#sec-42-1)<!--/ref-->（および<!--ex:identity-continuation#exr-8-2|第{n}章 問題 {n}.2-->[第8章 問題 8.2](./ex08.md#exr-8-2)<!--/ex--> (1)）の等式$\\eta(s) = (1 - 2^{1 - s})\\zeta(s)$（$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$上）を出発点にする。<!--ref:continuation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref--> (3)より$\\zeta(s)$は$\\mathbb{C} \\setminus \\{1\\}$上正則な有理型関数で、$s = 1$に$\\operatorname{Res}_{s=1}\\zeta(s) = 1$の単純極をもつ。一方$h(s) := 1 - 2^{1 - s} = 1 - e^{-(s - 1)\\log 2}$は整関数で$h(1) = 0$を満たすから、$\\widetilde{\\eta}(s) := (1 - 2^{1 - s})\\zeta(s)$（$s \\in \\mathbb{C} \\setminus \\{1\\}$）は$\\lim_{s \\to 1}(s - 1)\\widetilde{\\eta}(s) = 0$により$s = 1$に除去可能特異点をもつ（<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](../chapters/ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (1)）。実際、$h'(1) = \\log 2$と$\\lim_{s \\to 1}(s - 1)\\zeta(s) = 1$より$\\lim_{s \\to 1}\\widetilde{\\eta}(s) = \\log 2$と正則に補完され、$\\widetilde{\\eta}$は$\\mathbb{C}$全体（とくに$s = 0$の開近傍）で正則かつ$\\operatorname{Re}(s) > 0$上で$\\eta(s)$に一致する。ここで$s = 0$を代入し<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref--> (1)の$\\zeta(0) = -\\frac{1}{2}$を用いると、

   $$
   \\widetilde{\\eta}(0) = (1 - 2^1)\\zeta(0) = (-1)\\left(-\\frac{1}{2}\\right) = \\frac{1}{2}
   $$

   を得る。この現象が<!--ref:landau-positivity#cor-42-1|第{n}章 系 {n}.1-->[第42章 系 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref--> (1)と矛盾しない理由は、$\\eta(s)$の係数$a_n = (-1)^{n-1}$に対し、どれほど大きい$N_0 \\in \\mathbb{N}$をとっても$2m \\ge N_0$なる偶数で$a_{2m} = -1 < 0$となるため、「$n \\ge N_0$で$a_n \\ge 0$」という非負尾部の仮定をまったく満たさないことにある。

2. 尾部級数$\\sum_{n = N_0}^{\\infty} \\frac{1}{n^{s + 1}}$を実数$s = \\sigma \\in \\mathbb{R}$で調べると、有限和$\\sum_{n=1}^{N_0 - 1} n^{-(\\sigma + 1)}$の差を除いて$\\sum_{n=1}^\\infty n^{-(\\sigma + 1)}$と同じ収束・発散を示す。<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](../chapters/ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1)により$\\sigma + 1 > 1$（すなわち$\\sigma > 0$）で収束し、$\\sigma + 1 \\le 1$（すなわち$\\sigma \\le 0$）で発散するから、尾部級数の収束軸は$\\sigma_c = 0$である。また$\\operatorname{Re}(s) > 0$上で

   $$
   \\begin{aligned}
   B(s)
   &= \\sum_{n = 1}^{N_0 - 1} \\frac{b_n}{n^s} + \\left(\\zeta(s + 1) - \\sum_{n = 1}^{N_0 - 1} \\frac{1}{n^{s + 1}}\\right) \\\\
   &= \\zeta(s + 1) + \\sum_{n = 1}^{N_0 - 1} \\left(b_n - \\frac{1}{n}\\right)n^{-s}
   \\end{aligned}
   $$

   が成り立つ。右辺の有限和は整関数（とくに$s = 0$で正則）であり、<!--ref:continuation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref--> (3)より$\\zeta(s + 1)$は$s = 0$に留数$1$の単純極をもつ。したがって$B(s)$の複素平面全体への有理型延長の$s = 0$における主要部は、係数$b_1, \\dots, b_{N_0 - 1}$の選び方に一切依らず$\\frac{1}{s}$となり、$s = 0$のいかなる開近傍へも正則延長できない。同じ結論は、$B(s)$の係数が$n \\ge N_0$で$b_n = n^{-1} > 0$と非負尾部をもち収束軸が$\\sigma_c = 0$であることから<!--ref:landau-positivity#cor-42-1|第{n}章 系 {n}.1-->[第42章 系 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref--> (1)の数列版を直接適用しても直ちに得られる。$\\blacksquare$
:::

---

<a id="exr-42-4"></a>
### 問題 42.4（計算・証明｜★★☆）

<!--ref:landau-positivity#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref--> (2)では振動定理(1)を経由して下からの片側評価($\\mathrm{U}_-$)から無零点性(Z)を導いたが、ここでは非負関数のメリン積分と極の符号を直接追って同じ含意を検算しよう。

1. 定数$\\theta \\in [\\frac{1}{2}, 1)$、$C > 0$、$X_0 \\ge 1$を固定し、すべての実数$x \\ge X_0$で下からの片側評価$\\psi(x) - x \\ge -C x^\\theta$が成り立つと仮定する。$C_1 := \\max(C, X_0^{1 - \\theta}) > 0$とおくとき、$\\psi(x) \\ge 0$を用いてすべての$x \\ge 1$で$A_-(x) := C_1 x^\\theta + (\\psi(x) - x) \\ge 0$が成り立つことを示せ。さらに$\\operatorname{Re}(s) > 1$において

   $$
   M_{A_-}(s) := \\int_1^{\\infty} A_-(x)\\,x^{-s - 1}\\,dx = \\frac{C_1}{s - \\theta} - \\frac{\\zeta'(s)}{s\\zeta(s)} - \\frac{1}{s - 1}
   $$

   を導き、右辺の有理型関数が$s = 1$で主要部を相殺して正則に補完されること、および各非自明零点$\\rho \\in Z_\\xi$で留数$-\\frac{\\operatorname{ord}_\\rho(\\zeta)}{\\rho} \\ne 0$の単純極をもつこと（上からの評価で現れる$\\frac{C_1}{s - \\theta} + \\frac{\\zeta'(s)}{s\\zeta(s)} + \\frac{1}{s - 1}$とは零点留数の符号が反転すること）を確かめよ。
2. (1)の右辺が実軸の開区間$(\\theta, \\infty)$上に極をもたないことを確かめ、<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (2)と有理型関数の一致の定理（<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](../chapters/ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref--> (2)）を用いて$M_{A_-}(s)$の収束軸が$\\sigma_c \\le \\theta$となり、開半平面$\\{\\operatorname{Re}(s) > \\theta\\}$に$\\zeta(s)$の零点が存在しない（$\\Theta \\le \\theta$）ことを証明せよ。さらにこれを用いて、<!--ref:landau-positivity#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref--> (2)の「($\\mathrm{U}_-$) $\\implies$ (Z)」を同定理(1)を使わずに導け。

::: details ヒント
1. 区間$[1, X_0]$では$\\psi(x) \\ge 0$と$x^{1 - \\theta} \\le X_0^{1 - \\theta} \\le C_1$から$A_-(x) \\ge C_1 x^\\theta - x \\ge 0$を確かめ、$s = 1$まわりの展開は$-\\frac{\\zeta'(s)}{s\\zeta(s)} = \\frac{1}{s - 1} - (1 + \\gamma_{\\mathrm{E}}) + O(s - 1)$を使います。
2. 実軸$(\\theta, \\infty)$では$\\sigma = 1$の除去可能性と$(\\theta, 1) \\subset (0, 1)$上の$\\zeta(\\sigma) < 0$を確かめたうえで、$\\sigma_c > \\theta$と仮定して$s = \\sigma_c$の近傍への延長矛盾を導きます。
:::

::: details 解答
1. まず$A_-(x) \\ge 0$を$x \\in [1, X_0]$と$x \\ge X_0$に分けて確かめる。$x \\in [1, X_0]$では$1 - \\theta > 0$と$x \\le X_0$より$x^{1 - \\theta} \\le X_0^{1 - \\theta} \\le C_1$すなわち$C_1 x^\\theta \\ge x$であり、$\\psi(x) \\ge 0$と合わせて

   $$
   A_-(x) = C_1 x^\\theta - x + \\psi(x) \\ge \\psi(x) \\ge 0
   $$

   となる。一方$x \\ge X_0$では$C_1 \\ge C$と仮定$\\psi(x) - x \\ge -C x^\\theta$より$A_-(x) \\ge C x^\\theta - C x^\\theta = 0$である。また$\\psi \\in \\mathrm{PC}_{\\mathrm{loc}}([1, \\infty))$ゆえ$A_- \\in \\mathrm{PC}_{\\mathrm{loc}}([1, \\infty))$である。

   $\\operatorname{Re}(s) > 1$（よって$\\operatorname{Re}(s) > \\theta$）では、$\\int_1^\\infty C_1 x^{\\theta - s - 1}\\,dx = \\frac{C_1}{s - \\theta}$と<!--ref:landau-positivity#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref-->の証明で確立した絶対収束積分$\\int_1^\\infty (\\psi(x) - x)x^{-s - 1}\\,dx = -\\frac{\\zeta'(s)}{s\\zeta(s)} - \\frac{1}{s - 1}$を足し合わせて、

   $$
   \\begin{aligned}
   M_{A_-}(s)
   &= \\int_1^{\\infty} A_-(x)\\,x^{-s - 1}\\,dx \\\\
   &= \\frac{C_1}{s - \\theta} - \\frac{\\zeta'(s)}{s\\zeta(s)} - \\frac{1}{s - 1}
   \\end{aligned}
   $$

   を得る。

   右辺の$\\{\\operatorname{Re}(s) > 0\\}$上の有理型関数を$R_-(s) := \\frac{C_1}{s - \\theta} + H(s)$（$H(s) := -\\frac{\\zeta'(s)}{s\\zeta(s)} - \\frac{1}{s - 1}$）とおく。$s = 1$の近傍では$\\theta < 1$より$\\frac{C_1}{s - \\theta}$は正則であり、<!--ref:landau-positivity#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref-->の証明と同じく$-\\frac{\\zeta'(s)}{s\\zeta(s)} = \\frac{1}{s - 1} - (1 + \\gamma_{\\mathrm{E}}) + O(s - 1)$となるため、$+\\frac{1}{s - 1}$と$-\\frac{1}{s - 1}$の主要部が相殺して$R_-(s) = \\frac{C_1}{1 - \\theta} - (1 + \\gamma_{\\mathrm{E}}) + O(s - 1)$と$s = 1$で正則に補完される（<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](../chapters/ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (1)）。

   他方、任意の非自明零点$\\rho \\in Z_\\xi$は<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)より$\\operatorname{Im}(\\rho) \\ne 0$ゆえ$\\rho \\notin \\{\\theta, 0, 1\\}$である。よって$\\frac{C_1}{s - \\theta} - \\frac{1}{s - 1}$は$s = \\rho$で正則であり、<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](../chapters/ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (2)より$\\frac{\\zeta'(s)}{\\zeta(s)}$が$s = \\rho$に留数$\\operatorname{ord}_\\rho(\\zeta) \\ge 1$の単純極をもつから、$-\\frac{\\zeta'(s)}{s\\zeta(s)}$したがって$R_-(s)$は$s = \\rho$に留数

   $$
   \\operatorname{Res}_{s = \\rho} R_-(s) = -\\frac{\\operatorname{ord}_\\rho(\\zeta)}{\\rho} \\ne 0
   $$

   の単純極をもつ。上からの評価$C_1 x^\\theta - (\\psi(x) - x) \\ge 0$に対応する関数$\\frac{C_1}{s - \\theta} - H(s) = \\frac{C_1}{s - \\theta} + \\frac{\\zeta'(s)}{s\\zeta(s)} + \\frac{1}{s - 1}$では零点留数が$+\\frac{\\operatorname{ord}_\\rho(\\zeta)}{\\rho}$となるため、符号が反転している。

2. 正の実軸$\\sigma \\in (\\theta, \\infty)$上で$R_-(s)$を点検する。$\\sigma > \\theta$より$\\frac{C_1}{\\sigma - \\theta}$は正則であり、$\\sigma = 1$は(1)より除去可能特異点である。$\\sigma > 1$では<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)より$\\zeta(\\sigma) \\ne 0$、また$\\sigma \\in (\\theta, 1) \\subset (0, 1)$では<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)より$\\zeta(\\sigma) < 0$であるから、$R_-(s)$は$(\\theta, \\infty)$上に極をもたない。

   $M_{A_-}(s)$は$[1, \\infty)$上非負な$A_-(x)$のメリン積分であり、$\\operatorname{Re}(s) > 1$で絶対収束するため収束軸は$\\sigma_c \\le 1$を満たす。<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (2)より$M_{A_-}(s)$は$\\Omega_1 := \\{\\operatorname{Re}(s) > \\max(\\theta, \\sigma_c)\\}$上正則であり、$\\{\\operatorname{Re}(s) > 1\\} \\subset \\Omega_1$上で有理型関数$R_-(s)$と一致するため、<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](../chapters/ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref--> (2)により$\\Omega_1$全域で$M_{A_-}(s) = R_-(s)$が成り立つ。

   もし$\\sigma_c > \\theta$と仮定すると、$\\theta < \\sigma_c \\le 1$より$\\sigma_c \\in \\mathbb{R}$は有限である。ところが$R_-(s)$は$(\\theta, \\infty)$上に極をもたないため、$s = \\sigma_c$を中心とする小円板$D(\\sigma_c, r) \\subset \\{\\operatorname{Re}(s) > \\theta\\}$上で正則であり、$M_{A_-}(s)$を$\\{\\operatorname{Re}(s) > \\sigma_c\\} \\cup D(\\sigma_c, r)$へ正則延長して<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (2)に反する。したがって$\\sigma_c \\le \\theta$であり、$\\Omega_1 = \\{\\operatorname{Re}(s) > \\theta\\}$上で$R_-(s) = M_{A_-}(s)$は正則（無極）となる。(1)より各非自明零点$\\rho \\in Z_\\xi$は$R_-(s)$の極であるから、$\\{\\operatorname{Re}(s) > \\theta\\}$に非自明零点は存在せず$\\Theta \\le \\theta$を得る。

   最後に($\\mathrm{U}_-$)を仮定して任意の$\\varepsilon \\in (0, 1 - \\Theta_0)$をとると、$\\theta := \\Theta_0 + \\varepsilon \\in (\\frac{1}{2}, 1)$に対してある$C_\\varepsilon > 0,\\ X_\\varepsilon \\ge 1$が存在し、すべての$x \\ge X_\\varepsilon$で$\\psi(x) - x \\ge -C_\\varepsilon x^\\theta$が成り立つ。したがって上の結果より$\\Theta \\le \\Theta_0 + \\varepsilon$が従い、$\\varepsilon > 0$を任意に小さくできることから$\\Theta \\le \\Theta_0$（条件(Z)）が証明される。$\\blacksquare$
:::
`,s={"fig-42-01":e};export{s as figures,r as rawExerciseMarkdown,i as rawMarkdown};
