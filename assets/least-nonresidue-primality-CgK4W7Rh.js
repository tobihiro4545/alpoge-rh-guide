const $=`# 第<!--chnum:least-nonresidue-primality-->89<!--/chnum-->章 導手に一様な指標和——最小平方非剰余と素数判定の小さな証人

奇合成数$2047 = 23 \\cdot 89$は$2047 - 1 = 2 \\cdot 1023$と分解され、$2^{11} = 2048 \\equiv 1 \\pmod{2047}$より

$$
2^{1023} = (2^{11})^{93} \\equiv 1 \\pmod{2047}
$$

となるため、底$2$の素数判定を通過する。ところが底$3$に移ると$3^{1023} \\equiv 1565 \\pmod{2047}$、さらに$2$乗しても$3^{2046} \\equiv 1013 \\not\\equiv 1 \\pmod{2047}$となり、底$3$だけで合成数であることが露見する。また奇素数$p = 7$では$1^2 \\equiv 1,\\ 3^2 \\equiv 2,\\ 2^2 \\equiv 4 \\pmod 7$と$2$が平方剰余であるのに対し、次の素数$3$が最初の平方非剰余になる。

上の$p = 7$と$n = 2047$には共通の仕組みがある。$p = 7$では最初の素数$2$が平方剰余であるため法$7$の二次指標$\\chi_7$で$\\chi_7(2) = 1$となり、$2$の冪だけを足しているうちは指標なしの和と$\\chi_7$付きの和が一致したままで、$\\chi_7(3) = -1$となる$3$の項が正の重みで和に加わって初めて両者を区別できる。$2047$でも、判定を通過する底で値が$1$になる非主ディリクレ指標$\\chi$を用意できれば、ある上限$x$以下の小さな素数で$\\chi$の値がすべて$1$である限り、完全乗法性により$x$以下の素数冪にわたる$2$つの和は一致したまま区別できない。

したがって、定数$A > 0$を十分大きく固定し、前半では十分大きな奇素数の法$p$（二次指標の導手も$p$）に対して$x = A(\\log p)^2$を、後半では十分大きな奇合成数$n$に対して$x = A(\\log n)^2$を選ぶ。後半で法$n$の非主指標$\\chi$からその原始代表に移っても、$\\chi$が$1$をとる素数では原始代表も$1$をとり、かつ導手$q$は$3 \\le q \\le n$ゆえ$\\log q \\le \\log n$が使えるため、どちらでもこの$x$で指標なしの和の下界と原始非主指標付きの和の上界を衝突させれば、$x$以下に平方非剰余や証人が必ず見つかる。

ところが<!--ch:unconditional-consequences-->[第87章](./ch87-consequences-for-primes.md)<!--/ch-->の固定法評価（<!--ref:unconditional-consequences#thm-87-2|定理 {n}.2-->[定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->）は暗黙定数が法に依存するため、法が動くと定数の増大を排除できない。また<!--ch:abelian-dedekind-short-intervals-->[第88章](./ch88-abelian-fields-and-short-interval-primes.md)<!--/ch-->の<!--ref:abelian-dedekind-short-intervals#thm-88-1|定理 {n}.1-->[定理 88.1](./ch88-abelian-fields-and-short-interval-primes.md#thm-88-1)<!--/ref-->は体を固定した評価であり、<!--ref:abelian-dedekind-short-intervals#thm-88-2|定理 {n}.2-->[定理 88.2](./ch88-abelian-fields-and-short-interval-primes.md#thm-88-2)<!--/ref-->は短区間の素数の存在を与える結果であって、法や導手が異なる指標をそろえて評価するものではない。では、法への依存を明示した<!--ref:unconditional-consequences#thm-87-1|第{n}章 定理 {n}.1-->[第87章 定理 87.1](./ch87-consequences-for-primes.md#thm-87-1)<!--/ref-->の式(87.2)を、法を$Q$と書いて試そう。定数$A > 0$を固定し$x = A(\\log Q)^2$を代入すると、$Q \\to \\infty$で誤差上界の主要項$\\sqrt{x}\\log x\\log\\bigl(Q(x + 3)\\bigr) \\asymp \\sqrt{A}(\\log Q)^2\\log\\log Q$に余分な$\\log\\log Q$因子が残り、主項$x = A(\\log Q)^2$を追い越してしまう。

この不足を補うため、右端$n = x$で連続的に$0$へ落ちる対数重み$\\log(x/n)$を掛けた素数冪和$S(x)$と$S(x, \\chi)$を導入して余分な$\\log x$因子を消す。上の$p = 7$では$x = 3$ちょうどだと$\\log(3/3) = 0$でまだ$S(3) = S(3, \\chi_7)$のままだが、$x > 3$へ広げれば$3$の項が正の重み$\\log(x/3)$をもって両者が分かれる。

まず<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のRHから十分大きい$x$に対する下界$S(x) \\ge x/2$を示す（<!--ref:least-nonresidue-primality#sec-89-1|§{n}.1-->[§89.1](#sec-89-1)<!--/ref-->）。続いて同定理のディリクレGRHと<!--ref:unconditional-consequences#lem-87-1|第{n}章 補題 {n}.1-->[第87章 補題 87.1](./ch87-consequences-for-primes.md#lem-87-1)<!--/ref-->の局所零点個数上界へ外部の対数平滑化明示公式を組み合わせ、導手$q \\ge 3$の**すべての**原始非主指標$\\chi$と**すべての**実数$x \\ge 2$にわたって共通の絶対定数$C_1$で成り立つ**導手に一様な実部上界**$\\lvert\\operatorname{Re} S(x, \\chi)\\rvert \\le C_1\\sqrt{x}\\log q$を導く（<!--ref:least-nonresidue-primality#sec-89-2|§{n}.2-->[§89.2](#sec-89-2)<!--/ref-->）。ここで抑えられるのは$S(x, \\chi)$の絶対値ではなく**実部**に限られるが、$x$以下の素数で$\\chi$の値がすべて$1$なら$S(x, \\chi) = S(x)$は実数になるため、実部の上界だけで下界$S(x) \\ge x/2$と突き合わせて矛盾を導ける。

本章では、こうして用意した$2$つの和の比較を前半と後半で二度使う。前半（<!--ref:least-nonresidue-primality#sec-89-1|§{n}.1-->[§89.1](#sec-89-1)<!--/ref-->〜<!--ref:least-nonresidue-primality#sec-89-3|§{n}.3-->[§89.3](#sec-89-3)<!--/ref-->）では法$p$が奇素数として与えられた最小平方非剰余を扱い、$p = 7$の手計算から始めてルジャンドル記号$\\chi_p$へ上の比較を適用し、$n_p \\le C_2(\\log p)^2$を示したところで一度区切る。

後半（<!--ref:least-nonresidue-primality#sec-89-4|§{n}.4-->[§89.4](#sec-89-4)<!--/ref-->〜<!--ref:least-nonresidue-primality#sec-89-5|§{n}.5-->[§89.5](#sec-89-5)<!--/ref-->）では、判定時には$2047$の素因数を知らないものとして底$2, 3$のべき乗だけを調べたのと同様に、素因数が事前に分からない奇合成数$n$の素数判定へ移り、通過する底の集合を単元群の真部分群で包んでその上で$1$をとる非主指標と原始代表を引き出し、同じ下界と実部上界をもう一度使って小さな素数の証人$\\ell \\le C_3(\\log n)^2$を導く。

---

<a id="sec-89-1"></a>
## §89.1 対数平滑化素数冪和と主項の下界

::: prereq
### 漸近記号とアーベルの部分和分公式 | <!--ref:arithmetic-abel#def-2-4|第{n}章 定義 {n}.4-->[第2章 定義 2.4](./ch02-arithmetic-and-abel-summation.md#def-2-4)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-3|定理 {n}.3-->[定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->
絶対定数と添字付き$O$記法の区別、および$f \\in C^1([m_0, x])$に対する部分和分公式。

### 打ち切りペロン公式と非主指標の素数冪和評価 | <!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref-->・<!--ref:unconditional-consequences#thm-87-1|第{n}章 定理 {n}.1-->[第87章 定理 87.1](./ch87-consequences-for-primes.md#thm-87-1)<!--/ref-->
鋭い切断核$\\frac{y^s}{s}$による高さ$T$での打ち切り誤差と、非主指標に対する法一様・対数因子込みの式(87.2)および固定法の$\\psi(x, \\chi)$評価。

### 条件付き素数誤差とリーマン予想の帰着 | <!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->
リーマン予想のもとでのチェビシェフ関数評価$\\psi(x) = x + O\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$、および[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の諸定理に基づく$\\zeta(s)$のリーマン予想。
:::

### 平滑化によって$1/\\rho$の壁を越える

<!--ref:unconditional-consequences#thm-87-1|第{n}章 定理 {n}.1-->[第87章 定理 87.1](./ch87-consequences-for-primes.md#thm-87-1)<!--/ref-->で用いた階段関数$\\psi(x, \\chi) = \\sum_{n \\le x}\\Lambda(n)\\chi(n)$では、なぜ$x = A(\\log q)^2$の領域に届かないのだろうか。この困難は、<!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->・<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->・<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->で学んだ次の$2$つの両極端の重みを比べるとはっきり見える。

1. **鋭い階段重み$\\mathbf{1}_{(0, 1]}(n/x)$**（<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref-->）：$n > x$の項を完全に遮断できる利点がある一方、$n = x$で不連続に跳ぶため逆メリン核$\\frac{y^s}{s}$（$c > 0$；対称極限では端点$y = 1$すなわち$n = x$を重み$\\frac{1}{2}$で復元する）の分母が$s$の$1$乗にとどまり、縦方向に絶対可積分でない。また無限零点和$-\\sum_\\rho \\frac{x^\\rho}{\\rho}$も絶対収束しないためそのまま項別の絶対値では評価できず、有限の高さ$T$で打ち切る方法で逆$1$次の和$\\sum_{\\lvert\\gamma\\rvert < T}\\frac{1}{\\lvert\\rho\\rvert}$により抑えると余分な対数因子$\\log T$が出る。実際、<!--ref:unconditional-consequences#thm-87-1|第{n}章 定理 {n}.1-->[第87章 定理 87.1](./ch87-consequences-for-primes.md#thm-87-1)<!--/ref-->では打ち切り高さ$T$を$x$と同程度（この選択自体は必須ではない）にとったことで誤差の上界に$\\sqrt{x}(\\log x)\\log\\bigl(q(x + 3)\\bigr)$が残り、$A > 0$を固定して$q \\to \\infty$のもとで$x = A(\\log q)^2$を入れると$\\sqrt{x}\\log q \\asymp \\sqrt{A}(\\log q)^2$に余分な$\\log x \\asymp \\log\\log q$が掛かってこの上界が主項を上回り、矛盾を作れない。
2. **無限区間へ裾を引く滑らかな指数重み$e^{-n/x}$**（<!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->末尾）：こちらはメリン変換$\\Gamma(s)$が縦方向に急減衰するため高さの打ち切りは不要になるが、$n > x$の素数冪にも正の重みが残ってしまう。すると「$x$以下の素数$\\ell \\le x$ですべて$\\chi(\\ell) = 1$」という背理法の仮定を置いても、$n > x$に現れる$\\chi(n) \\ne 1$の項が混ざるため、指標付きの和を無指標の和と一致させることができない。

そこで、**$n \\ge x$では恒等的に$0$でありながら、右端$n = x$で$0$へ連続的につながる対数重み**$\\max\\bigl(0, \\log(x/n)\\bigr)$を採用する（この重みが素数冪の位置で積分の$1$段階の連続化を与えることは<!--ex:least-nonresidue-primality#exr-89-1|問題 {n}.1-->[問題 89.1](../exercises/ex89.md#exr-89-1)<!--/ex-->で確かめる）。対応する逆メリン積分は$c > 0$と正数$y > 0$に対して

$$
\\frac{1}{2\\pi i}\\int_{(c)} \\frac{y^s}{s^2}\\,ds
= \\begin{cases}
\\log y & (y > 1), \\\\
0 & (0 < y \\le 1)
\\end{cases}
$$

となり（線分$[c - iR, c + iR]$を中心$c$・半径$R > c$の大きな半円で閉じ、$y > 1$なら左半平面$\\operatorname{Re}(s) \\le c$側、$0 < y \\le 1$なら$y = 1$も含めて右半平面$\\operatorname{Re}(s) \\ge c$側にとると、円弧上で$\\lvert y^s\\rvert \\le y^c$かつ$\\lvert s\\rvert \\ge R - c$、弧長は$\\pi R$で被積分関数が$O(y^c / R^2)$となるため弧の寄与は$R \\to \\infty$で$0$に収束し、$y > 1$では$s = 0$の$2$位の極の留数$\\log y$を拾い、$0 < y \\le 1$では極を含まず$0$となる）、分母が$s^2$へ上がる。垂直線$\\operatorname{Re}(s) = c > 0$上で$\\int_{-\\infty}^\\infty \\frac{dt}{c^2 + t^2} = \\frac{\\pi}{c} < \\infty$と絶対可積分になり、明示公式の零点和も$-\\sum_\\rho \\frac{x^\\rho}{\\rho^2}$の形をとって打ち切りなしで絶対収束するため、余分な$\\log x$因子を落として誤差の規模を$\\sqrt{x}\\log q$の定数倍に抑える道が開ける。

<a id="def-89-1"></a>
> **定義 89.1（対数平滑化素数冪和$S(x, \\chi)$と$S(x)$）**
> 実数$x \\ge 1$、正整数$q \\in \\mathbb{N}$、および法$q$のディリクレ指標$\\chi \\bmod q$に対して、対数重み付きの素数冪和を
>
> $$
> \\begin{aligned}
> S(x, \\chi) &:= \\sum_{n \\le x} \\Lambda(n)\\chi(n)\\log\\!\\left(\\frac{x}{n}\\right), \\\\
> S(x) &:= \\sum_{n \\le x} \\Lambda(n)\\log\\!\\left(\\frac{x}{n}\\right)
> \\end{aligned}
> $$
>
> と定める（端点$n = x$では$\\log(x/x) = 0$ゆえ寄与しない）。$S(x)$は法$1$の自明指標$\\chi_{0, 1} \\equiv 1$に対する$S(x, \\chi_{0, 1})$に等しい。

なお$S(x)$は<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->〜<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->の偏角の変動項$S(T)$と同じく正の実数$1$変数の関数であるため、本章では記号を再定義して<!--ref:least-nonresidue-primality#def-89-1|定義 {n}.1-->[定義 89.1](#def-89-1)<!--/ref-->の対数平滑化和を表す（部分和$S_N$とも文脈で区別する）。まず$S(x)$が$\\psi(t)/t$の積分に等しいこと、および<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->が供給するリーマン予想のもとで十分大きい$x$に対する下界$S(x) \\ge x/2$を証明しよう。

<a id="prop-89-1"></a>
> **命題 89.1（$S(x)$の積分表示とRH下の主項下界）**
> 1. すべての実数$x \\ge 1$に対して、
>
>    $$
>    S(x) = \\int_1^x \\frac{\\psi(t)}{t}\\,dt
>    $$
>
>    が成り立つ。
> 2. <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->（文献[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の諸定理に基づく$\\zeta(s)$のリーマン予想）のもとで、すべての実数$x \\ge 1$に対して
>
>    $$
>    S(x) = x + O\\Bigl(\\sqrt{x}\\bigl(\\log(2x)\\bigr)^2\\Bigr) \\tag{89.1}
>    $$
>
>    が成り立つ（暗黙定数は絶対定数）。とくに、ある絶対定数$x_0 \\ge 2$が存在して、すべての$x \\ge x_0$に対し$S(x) \\ge \\frac{x}{2}$が成り立つ。

**証明.** **(1)** $x = 1$では両辺とも$0$である。$x > 1$とし、$m_0 = 1$、$a_n = \\Lambda(n)$（部分和関数は$A(t) = \\psi(t)$）、$f(t) := \\log(x/t) \\in C^1([1, x])$にアーベルの部分和分公式（<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (2)）を適用する。$f(x) = \\log 1 = 0$かつ$f'(t) = -1/t$ゆえ、

$$
S(x)
= \\psi(x)f(x) - \\int_1^x \\psi(t)\\left(-\\frac{1}{t}\\right)dt
= \\int_1^x \\frac{\\psi(t)}{t}\\,dt
$$

を得る。

**(2)** <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->よりリーマン予想が成り立つから、<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->（$\\Theta_0 = 1/2$）によって絶対定数$K_0 > 0$が存在し、すべての$t \\ge 2$で$\\lvert\\psi(t) - t\\rvert \\le K_0\\sqrt{t}(\\log t)^2 \\le K_0\\sqrt{t}(\\log(2t))^2$が成り立つ。また$1 \\le t < 2$では$\\psi(t) = 0$であり、$\\log(2t) \\ge \\log 2 > 0$かつ$t \\ge 1$ゆえ$\\lvert\\psi(t) - t\\rvert = t < 2 \\le \\frac{2}{(\\log 2)^2}\\sqrt{t}\\bigl(\\log(2t)\\bigr)^2$である。したがって$K_1 := \\max\\bigl(K_0, \\frac{2}{(\\log 2)^2}\\bigr)$とおけば、すべての$t \\ge 1$で$\\lvert\\psi(t) - t\\rvert \\le K_1\\sqrt{t}\\bigl(\\log(2t)\\bigr)^2$となる。

これを(1)に代入し、$x = \\int_1^x 1\\,dt + 1$と分けると、すべての$x \\ge 1$で

$$
\\begin{aligned}
\\lvert S(x) - x\\rvert
&= \\left\\lvert \\int_1^x \\frac{\\psi(t) - t}{t}\\,dt - 1\\right\\rvert \\\\
&\\le 1 + K_1 \\int_1^x t^{-1/2}\\bigl(\\log(2t)\\bigr)^2\\,dt \\\\
&\\le 1 + K_1\\bigl(\\log(2x)\\bigr)^2 \\int_1^x t^{-1/2}\\,dt.
\\end{aligned}
$$

ここで$\\int_1^x t^{-1/2}\\,dt = 2(\\sqrt{x} - 1) \\le 2\\sqrt{x}$かつ$1 \\le \\frac{1}{(\\log 2)^2}\\sqrt{x}\\bigl(\\log(2x)\\bigr)^2$（$x \\ge 1$）を用いると、絶対定数$K_2 := 2K_1 + \\frac{1}{(\\log 2)^2}$に対して

$$
\\lvert S(x) - x\\rvert \\le K_2 \\sqrt{x}\\bigl(\\log(2x)\\bigr)^2 \\tag{89.1'}
$$

が得られ、(89.1)が証明される。

さらに実数$u > 0$に対するマクローリン展開の下界$e^u > \\frac{u^3}{6}$へ$u = \\frac{1}{4}\\log(2x)$を代入すると、$(2x)^{1/4} > \\frac{1}{6\\cdot 4^3}(\\log(2x))^3$より

$$
\\begin{aligned}
\\frac{\\bigl(\\log(2x)\\bigr)^2}{\\sqrt{x}}
&= \\frac{\\sqrt{2}\\bigl(\\log(2x)\\bigr)^2}{(2x)^{1/4}(2x)^{1/4}} \\\\
&< \\frac{384\\sqrt{2}}{(2x)^{1/4}\\log(2x)} \\\\
&\\xrightarrow{x \\to \\infty} 0
\\end{aligned}
$$

となる。ゆえにある絶対定数$x_0 \\ge 2$が存在して、すべての$x \\ge x_0$で$K_2\\sqrt{x}(\\log(2x))^2 \\le \\frac{x}{2}$、したがって$S(x) \\ge x - \\frac{x}{2} = \\frac{x}{2}$が成り立つ。$\\blacksquare$

---

<a id="sec-89-2"></a>
## §89.2 平滑化明示公式と導手に一様な実部上界

::: prereq
### $1/\\Gamma(s)$の無限積と対数微分$\\Gamma'(s)/\\Gamma(s)$の部分分数展開 | <!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->
非正整数$\\mathbb{Z}_{\\le 0}$における$\\Gamma(s)$の単純極、およびオイラー・マスケローニ定数$\\gamma_{\\mathrm{E}}$を含む$\\Gamma'(s)/\\Gamma(s)$の部分分数展開。

### 位数1以下のアダマール分解定理 | <!--ref:hadamard-product#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-borel-caratheodory-and-hadamard-product.md#thm-16-1)<!--/ref-->
恒等的に零でない位数$1$以下の整関数に対する指数一次係数$B$と対数微分の部分分数展開。

### 原始指標のパリティと完備化ディリクレ$L$関数の関数等式 | <!--ref:twisted-theta-functional-eq#def-49-2|第{n}章 定義 {n}.2-->[第49章 定義 49.2](./ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-2)<!--/ref-->・<!--ref:twisted-theta-functional-eq#thm-49-1|定理 {n}.1-->[定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->
導手$q > 1$の原始指標$\\chi \\bmod q$のパリティ$\\mathfrak{a} \\in \\{0, 1\\}$、完備化$L$関数$\\xi(s, \\chi)$の整関数接続、対称形関数等式$\\xi(s, \\chi) = \\varepsilon(\\chi)\\xi(1 - s, \\overline{\\chi})$および共役対称性$\\overline{\\xi(\\overline{s}, \\chi)} = \\xi(s, \\overline{\\chi})$。

### ディリクレGRHと導手に一様な局所零点個数上界 | <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->・<!--ref:unconditional-consequences#prop-87-1|第{n}章 命題 {n}.1-->[第87章 命題 87.1](./ch87-consequences-for-primes.md#prop-87-1)<!--/ref-->・<!--ref:unconditional-consequences#lem-87-1|補題 {n}.1-->[補題 87.1](./ch87-consequences-for-primes.md#lem-87-1)<!--/ref-->
非主指標に対する$L(1, \\chi) \\ne 0$とディリクレGRHのもとでの零点位置$\\rho = \\frac{1}{2} + i\\gamma$、ならびに任意の実数$u$で$\\lvert\\gamma - u\\rvert \\le 1$を満たす重複度込み零点個数の上界$O\\bigl(\\log(q(\\lvert u\\rvert + 3))\\bigr)$。

### 対数平滑化素数冪和$S(x, \\chi)$ | <!--ref:least-nonresidue-primality#def-89-1|§{n}.1 定義 {n}.1-->[§89.1 定義 89.1](#def-89-1)<!--/ref-->
対数重み付きの素数冪和$S(x, \\chi) = \\sum_{n \\le x}\\Lambda(n)\\chi(n)\\log(x/n)$の定義。
:::

次に、導手$q \\ge 3$の原始非主指標$\\chi \\bmod q$に対する$S(x, \\chi)$を零点で表す必要がある。<!--ref:twisted-theta-functional-eq#def-49-2|第{n}章 定義 {n}.2-->[第49章 定義 49.2](./ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-2)<!--/ref-->・<!--ref:twisted-theta-functional-eq#thm-49-1|定理 {n}.1-->[定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->では完備化$L$関数$\\xi(s, \\chi)$が整関数になることを証明したが、<!--ref:hadamard-product#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-borel-caratheodory-and-hadamard-product.md#thm-16-1)<!--/ref-->を直接適用するにはさらに$\\xi(s, \\chi)$が位数$1$以下であることの評価が必要になる。そこで本章では、**ユーネス・ラムズーリ**（Youness Lamzouri）、Xiannan Li、**カンナン・サウンダララジャン**（Kannan Soundararajan）による論文 *Conditional bounds for the least quadratic non-residue and related problems*（[\`[LLS16]\`](../references/bibliography.md#bib-lls16), §2 式(2.3)–(2.5)および Lemma 2.2, pp. 5–6）における完備化$L$関数のアダマール積表示（式(2.3)）と対数平滑化明示公式（式(2.4), 式(2.5), Lemma 2.2）を証明せずに既知として用いる（本節の定理の適用範囲は導手$q \\ge 3$の原始非主ディリクレ指標と実数$x > 1$に限られる）。そのあとで零点和$B_\\chi$の導手依存性と誤差項の$\\sqrt{x}\\log q$への集約を本書で証明し、両者を明確に区別する。

導手$q \\ge 3$の原始非主指標$\\chi \\bmod q$のパリティを$\\mathfrak{a} \\in \\{0, 1\\}$（$\\chi(-1) = (-1)^{\\mathfrak{a}}$）とする。本書の完備化$L$関数$\\xi(s, \\chi) = \\bigl(\\frac{q}{\\pi}\\bigr)^{(s + \\mathfrak{a})/2}\\Gamma\\bigl(\\frac{s + \\mathfrak{a}}{2}\\bigr)L(s, \\chi)$は、[\`[LLS16]\`](../references/bibliography.md#bib-lls16) §2 式(2.3)（p. 5）で用いられる完備化$L$関数とは$s$に依らない非零定数倍$(q/\\pi)^{\\mathfrak{a}/2}$のみ異なり、定数倍の違いは対数微分で消える<!--mn:mn-89-1-->。さらに$L(1, \\overline{\\chi}) \\ne 0$（<!--ref:unconditional-consequences#prop-87-1|第{n}章 命題 {n}.1-->[第87章 命題 87.1](./ch87-consequences-for-primes.md#prop-87-1)<!--/ref--> (2)）と$\\Gamma\\bigl(\\frac{1 + \\mathfrak{a}}{2}\\bigr) \\ne 0$および関数等式$\\xi(0, \\chi) = \\varepsilon(\\chi)\\xi(1, \\overline{\\chi})$により、偶奇$\\mathfrak{a} \\in \\{0, 1\\}$にかかわらず$\\xi(0, \\chi) \\ne 0$である。

::: margin mn-89-1 | 完備化$L$関数の正規化と一次係数 | 定数倍の違いは対数微分で消える
<!--ref:twisted-theta-functional-eq#def-49-2|第{n}章 定義 {n}.2-->[第49章 定義 49.2](./ch49-twisted-theta-and-dirichlet-functional-equation.md#def-49-2)<!--/ref-->の$\\xi(s, \\chi)$に$s$に依らない定数$c \\ne 0$を掛けても、$\\xi'(s, \\chi)/\\xi(s, \\chi)$の対数微分では$c$の寄与が$0$になるため、アダマール分解の一次係数$B(\\chi)$と非自明零点の集合は一切変わりません。
:::

したがって[\`[LLS16]\`](../references/bibliography.md#bib-lls16) §2 式(2.3)のアダマール積表示（あるいは位数$1$以下の整関数に対する<!--ref:hadamard-product#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-borel-caratheodory-and-hadamard-product.md#thm-16-1)<!--/ref-->の対数微分）と一致して、完備化$L$関数の対数微分は

$$
F(s) := \\frac{\\xi'(s, \\chi)}{\\xi(s, \\chi)}
= B(\\chi) + \\sum_\\rho \\left(\\frac{1}{s - \\rho} + \\frac{1}{\\rho}\\right)
$$

と表される。$\\xi(0, \\chi) \\ne 0$ゆえ$F(s)$は$s = 0$で正則であり、原点での値と広義一様収束級数の項別微分で得る導関数は

$$
\\begin{aligned}
F(0) &= B(\\chi), \\\\
F'(0) &= -\\sum_\\rho \\frac{1}{\\rho^2}
\\end{aligned}
$$

となる。また関数等式と共役対称性（<!--ref:twisted-theta-functional-eq#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref--> (1)）から$\\xi(s, \\chi) = \\varepsilon(\\chi)\\overline{\\xi(1 - \\overline{s}, \\chi)}$、対数微分をとって$F(s) = -\\overline{F(1 - \\overline{s})}$（とくに$F(0) = -\\overline{F(1)}$）が従う。<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->（GRH）のもとではすべての非自明零点$\\rho = \\frac{1}{2} + i\\gamma$が$1 - \\rho = \\overline{\\rho}$および$\\operatorname{Re}(1/\\rho) = \\frac{1/2}{\\lvert\\rho\\rvert^2} > 0$を満たすから、$s = 1$での展開$-\\operatorname{Re} B(\\chi) = \\operatorname{Re} F(1) = \\operatorname{Re} B(\\chi) + 2\\sum_\\rho \\operatorname{Re}(1/\\rho)$を解いて、

$$
\\begin{aligned}
B_\\chi
&:= -\\operatorname{Re} F(0) = -\\operatorname{Re} B(\\chi) = \\bigl\\lvert\\operatorname{Re} B(\\chi)\\bigr\\rvert \\\\
&= \\sum_\\rho \\operatorname{Re}\\!\\left(\\frac{1}{\\rho}\\right)
= \\frac{1}{2}\\sum_\\rho \\frac{1}{\\lvert\\rho\\rvert^2}
\\end{aligned}
$$

を得る（とくに$\\sum_\\rho \\frac{1}{\\lvert\\rho\\rvert^2} = 2B_\\chi$）。

[\`[LLS16]\`](../references/bibliography.md#bib-lls16) §2 式(2.4)、Lemma 2.2 および式(2.5)（pp. 5–6）では、完備化$L$関数の定義の対数微分から得られる分解

$$
-\\frac{L'(s, \\chi)}{L(s, \\chi)}
= -F(s) + \\frac{1}{2}\\log\\!\\left(\\frac{q}{\\pi}\\right) + \\frac{1}{2}\\frac{\\Gamma'}{\\Gamma}\\!\\left(\\frac{s + \\mathfrak{a}}{2}\\right)
$$

に$\\frac{x^s}{s^2}$（$x > 1$）を掛けて左半平面へ積分路を移す。ここで**完備化$L$関数の積分側**と**分解後のガンマ項の積分側**で原点$s = 0$の振る舞いを混同しないように区別しておこう。

1. **完備化$L$関数側の積分と原点での導関数$-F'(0)$**：被積分関数$-F(s)\\frac{x^s}{s^2}$では、$F(s)$が偶奇$\\mathfrak{a}$によらず$s = 0$で正則であるため、**原点$s = 0$は$\\frac{1}{s^2}$に由来する高々$2$位の極**であり、その留数は$-F(0)\\log x - F'(0) = -B(\\chi)\\log x + \\sum_\\rho \\frac{1}{\\rho^2}$となる。これに非自明零点$s = \\rho$の留数和$-\\sum_\\rho \\frac{x^\\rho}{\\rho^2}$が加わる。GRHのもとでは$x > 1$で$\\lvert x^\\rho\\rvert = \\sqrt{x}$かつ$\\sum_\\rho \\frac{1}{\\lvert\\rho\\rvert^2} = 2B_\\chi$であるから、実部をとると$\\operatorname{Re}\\bigl(-F(0)\\log x\\bigr) = B_\\chi\\log x$に加え、

   $$
   \\begin{aligned}
   \\left\\lvert\\operatorname{Re}\\!\\left(-\\sum_\\rho \\frac{x^\\rho}{\\rho^2}\\right)\\right\\rvert
   &\\le \\sqrt{x}\\sum_\\rho \\frac{1}{\\lvert\\rho\\rvert^2} = 2\\sqrt{x}\\,B_\\chi, \\\\
   \\bigl\\lvert\\operatorname{Re}\\bigl(-F'(0)\\bigr)\\bigr\\rvert
   &= \\left\\lvert\\operatorname{Re}\\!\\left(\\sum_\\rho \\frac{1}{\\rho^2}\\right)\\right\\rvert
   \\le \\sum_\\rho \\frac{1}{\\lvert\\rho\\rvert^2} = 2B_\\chi
   \\end{aligned}
   $$

   が成り立つ。したがって$2$つの実数$\\theta_1 = \\theta_1(x, \\chi) \\in [-1, 1]$と$\\theta_2 = \\theta_2(\\chi) \\in [-1, 1]$（それぞれ零点和$-\\sum_\\rho \\frac{x^\\rho}{\\rho^2}$の実部と原点導関数項$-F'(0)$の実部に対応する）が存在して、完備化$L$関数側からの実部寄与は$B_\\chi\\bigl(2\\theta_1\\sqrt{x} + 2\\theta_2 + \\log x\\bigr)$と表せる（[\`[LLS16]\`](../references/bibliography.md#bib-lls16) 式(2.5)）。そこで$\\theta = \\theta(x, \\chi) := \\frac{\\sqrt{x}\\,\\theta_1 + \\theta_2}{\\sqrt{x} + 1}$とおけば、$x > 1$より$\\lvert\\theta\\rvert \\le \\frac{\\sqrt{x}\\lvert\\theta_1\\rvert + \\lvert\\theta_2\\rvert}{\\sqrt{x} + 1} \\le 1$かつ$2\\theta_1\\sqrt{x} + 2\\theta_2 = 2\\theta(\\sqrt{x} + 1)$となる。
2. **分解後のガンマ項と導手対数項の積分**：$\\frac{1}{2}\\log(q/\\pi)\\frac{x^s}{s^2}$は$s = 0$の留数$\\frac{1}{2}\\log(q/\\pi)\\log x$を与える。他方、ガンマ項$\\frac{1}{2}\\frac{\\Gamma'}{\\Gamma}\\bigl(\\frac{s + \\mathfrak{a}}{2}\\bigr)\\frac{x^s}{s^2}$の原点での極の位数はパリティ$\\mathfrak{a} \\in \\{0, 1\\}$によって分かれる。偶指標（$\\mathfrak{a} = 0$）では、<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (3)により$\\frac{1}{2}\\frac{\\Gamma'}{\\Gamma}(s/2)$自身が$s = 0$に単純極$-\\frac{1}{s}$をもつため、$\\frac{x^s}{s^2}$と重なって**分解後のガンマ項の被積分関数が$s = 0$に$3$位の極**を作り、留数に$-\\frac{1}{2}(\\log x)^2$が現れる。これに対し奇指標（$\\mathfrak{a} = 1$）では$\\frac{1}{2}\\frac{\\Gamma'}{\\Gamma}\\bigl(\\frac{s + 1}{2}\\bigr)$が$s = 0$で正則であるため、**ガンマ項の被積分関数も$s = 0$で$2$位の極**にとどまり$\\log x$の$1$次までしか現れない。これらと負の偶数（$\\mathfrak{a} = 0$）または負の奇数（$\\mathfrak{a} = 1$）の単純極の留数をまとめたものが補正項$\\widehat{E}_{\\mathfrak{a}}(x)$である。

以上を合わせると、[\`[LLS16]\`](../references/bibliography.md#bib-lls16) §2 式(2.3)–(2.5)および Lemma 2.2（pp. 5–6）より、導手$q \\ge 3$の原始非主指標$\\chi \\bmod q$と任意の実数$x > 1$に対して、GRHのもとで$\\lvert\\theta\\rvert \\le 1$を満たす実数$\\theta = \\theta(x, \\chi)$が存在し、次の明示等式が成り立つ：

$$
\\operatorname{Re} S(x, \\chi)
= B_\\chi\\bigl(2\\theta(\\sqrt{x} + 1) + \\log x\\bigr)
+ \\frac{1}{2}\\log\\!\\left(\\frac{q}{\\pi}\\right)\\log x
+ \\widehat{E}_{\\mathfrak{a}}(x). \\tag{89.2}
$$

ここで偶奇の補正項$\\widehat{E}_0(x), \\widehat{E}_1(x)$（$x > 1$）は

$$
\\begin{aligned}
\\widehat{E}_0(x)
&:= \\frac{\\pi^2}{24} - \\frac{\\gamma_{\\mathrm{E}}}{2}\\log x - \\frac{1}{2}(\\log x)^2 - \\sum_{r=1}^\\infty \\frac{x^{-2r}}{(2r)^2}, \\\\
\\widehat{E}_1(x)
&:= \\frac{\\pi^2}{8} - \\left(\\log 2 + \\frac{\\gamma_{\\mathrm{E}}}{2}\\right)\\log x - \\sum_{r=0}^\\infty \\frac{x^{-2r-1}}{(2r+1)^2}
\\end{aligned}
$$

で与えられる。

外部文献から証明なしに受け取るのは、GRHのもとで導手$q \\ge 3$の原始非主指標$\\chi$と$x > 1$に対して成り立つ上の等式(89.2)（$\\lvert\\theta\\rvert \\le 1$および$B_\\chi = \\frac{1}{2}\\sum_\\rho \\frac{1}{\\lvert\\rho\\rvert^2}$の表示を含む）までである。ここから先は本書の計算だけで議論を閉じる。残る仕事は、第$1$に$B_\\chi$を導手$q$の対数で上から抑えること、第$2$に$x \\ge 2$と$q \\ge 3$のもとで式(89.2)の右辺のすべての項を絶対定数付きの$\\sqrt{x}\\log q$へまとめることの$2$つである。まず$B_\\chi$の上界を、<!--ref:unconditional-consequences#lem-87-1|第{n}章 補題 {n}.1-->[第87章 補題 87.1](./ch87-consequences-for-primes.md#lem-87-1)<!--/ref-->の一様な局所零点個数上界から直接証明しよう。

<a id="lem-89-1"></a>
> **補題 89.1（零点逆二乗和$B_\\chi$の導手上界）**
> <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->（ディリクレGRH）のもとで、ある絶対定数$C_0 > 0$が存在し、導手$q \\ge 3$の任意の原始非主ディリクレ指標$\\chi \\bmod q$に対して
>
> $$
> B_\\chi = \\frac{1}{2}\\sum_\\rho \\frac{1}{\\lvert\\rho\\rvert^2} \\le C_0 \\log q
> $$
>
> が成り立つ。

**証明.** <!--ref:unconditional-consequences#lem-87-1|第{n}章 補題 {n}.1-->[第87章 補題 87.1](./ch87-consequences-for-primes.md#lem-87-1)<!--/ref-->により、ある絶対定数$M_0 > 0$が存在して、法$q \\ge 3$の任意の非主ディリクレ指標$\\chi \\bmod q$と任意の実数$u \\in \\mathbb{R}$に対し、$\\lvert\\gamma - u\\rvert \\le 1$を満たす非自明零点$\\rho = \\frac{1}{2} + i\\gamma$の重複度込み個数$N_\\chi(u)$は

$$
N_\\chi(u) \\le M_0 \\log\\bigl(q(\\lvert u\\rvert + 3)\\bigr)
$$

を満たす。

すべての非自明零点$\\rho = \\frac{1}{2} + i\\gamma$を、各非負整数$k \\in \\mathbb{Z}_{\\ge 0}$に対して区間$I_k := \\{\\rho : k \\le \\lvert\\gamma\\rvert < k + 1\\}$に分割する。$k \\le \\gamma < k + 1$は$\\lvert\\gamma - k\\rvert \\le 1$に、$-k - 1 < \\gamma \\le -k$は$\\lvert\\gamma - (-k)\\rvert \\le 1$に含まれるため、$I_k$に属する零点の重複度込み個数$\\#I_k$は高々$N_\\chi(k) + N_\\chi(-k) \\le 2M_0\\log\\bigl(q(k + 3)\\bigr)$である。

また$\\operatorname{Re}(\\rho) = \\frac{1}{2}$より、$k = 0$の帯$I_0$では$\\lvert\\rho\\rvert^2 = \\frac{1}{4} + \\gamma^2 \\ge \\frac{1}{4}$すなわち$\\frac{1}{\\lvert\\rho\\rvert^2} \\le 4$であり、各$k \\ge 1$の帯$I_k$では$\\lvert\\rho\\rvert^2 > k^2$すなわち$\\frac{1}{\\lvert\\rho\\rvert^2} < \\frac{1}{k^2}$が成り立つ。さらに$q \\ge 3$のとき$e < 3 \\le q$より$\\log q > 1$であるから、すべての$k \\ge 0$に対して

$$
\\log\\bigl(q(k + 3)\\bigr)
= \\log q + \\log(k + 3)
\\le \\bigl(1 + \\log(k + 3)\\bigr)\\log q
$$

となる。以上を足し合わせると、

$$
\\begin{aligned}
B_\\chi
&= \\frac{1}{2}\\sum_{k=0}^\\infty \\sum_{\\rho \\in I_k} \\frac{1}{\\lvert\\rho\\rvert^2} \\\\
&\\le M_0\\Bigl(4(1 + \\log 3) + \\sum_{k=1}^\\infty \\frac{1 + \\log(k + 3)}{k^2}\\Bigr)\\log q
\\end{aligned}
$$

を得る。ここで$k \\ge 1$に対し$k + 3 \\le 4k$および実数$t > 0$に対する$\\log t < 2\\sqrt{t}$（$e^{\\sqrt{t}} > 1 + \\sqrt{t} + \\frac{t}{2} > \\sqrt{t}$、すなわち$\\frac{1}{2}\\log t < \\sqrt{t}$）を用いると$\\log(k + 3) < 4\\sqrt{k}$となるから、無限級数は

$$
\\sum_{k=1}^\\infty \\frac{1 + \\log(k + 3)}{k^2}
\\le \\sum_{k=1}^\\infty \\frac{1}{k^2} + 4\\sum_{k=1}^\\infty \\frac{1}{k^{3/2}} < \\infty
$$

と絶対定数で収束する。したがって$M_0$を含む係数全体を$C_0 := M_0\\Bigl(4(1 + \\log 3) + \\sum_{k=1}^\\infty \\frac{1 + \\log(k + 3)}{k^2}\\Bigr)$とおけば、$B_\\chi \\le C_0 \\log q$が従う。$\\blacksquare$

<a id="thm-89-1"></a>
> **定理 89.1（原始非主指標の対数平滑化和に対する導手一様実部評価）**
> <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->（文献[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の諸定理に基づくディリクレGRH）および[\`[LLS16]\`](../references/bibliography.md#bib-lls16) Lemma 2.2（式(89.2)）のもとで、ある絶対定数$C_1 > 0$が存在し、導手$q \\ge 3$の**すべての**原始非主ディリクレ指標$\\chi \\bmod q$と**すべての**実数$x \\ge 2$に対して
>
> $$
> \\bigl\\lvert\\operatorname{Re} S(x, \\chi)\\bigr\\rvert \\le C_1 \\sqrt{x}\\log q \\tag{89.3}
> $$
>
> が成り立つ。

**証明.** 式(89.2)の右辺の各項を$x \\ge 2$と$q \\ge 3$について絶対定数で評価しよう。まず$x \\ge 2$で$x^{-2r} \\le 2^{-2r}$かつ$x^{-2r-1} \\le 2^{-2r-1}$であるから、無限級数部分はそれぞれ$\\sum_{r=1}^\\infty \\frac{2^{-2r}}{(2r)^2} < \\sum_{r=1}^\\infty \\frac{1}{4r^2} = \\frac{\\pi^2}{24}$および$\\sum_{r=0}^\\infty 2^{-2r-1} = \\frac{2}{3}$で抑えられる。よって$\\mathfrak{a} \\in \\{0, 1\\}$の両場合を通じてある絶対定数$K_{\\mathrm{E}} > 0$が存在し、すべての$x \\ge 2$で

$$
\\bigl\\lvert\\widehat{E}_{\\mathfrak{a}}(x)\\bigr\\rvert \\le K_{\\mathrm{E}}\\bigl(1 + (\\log x)^2\\bigr)
$$

が成り立つ（$\\log x \\le 1 + (\\log x)^2$を用いた）。

次に$[2, \\infty)$上で正関数$f_1(x) := \\frac{\\log x}{\\sqrt{x}}$と$f_2(x) := \\frac{(\\log x)^2}{\\sqrt{x}}$を最大化する。導関数は

$$
\\begin{aligned}
f_1'(x) &= \\frac{2 - \\log x}{2 x^{3/2}}, \\\\
f_2'(x) &= \\frac{\\log x\\,(4 - \\log x)}{2 x^{3/2}}
\\end{aligned}
$$

であるため、$f_1$は$x = e^2$で最大値$f_1(e^2) = \\frac{2}{e} < 1$、$f_2$は$x = e^4$で最大値$f_2(e^4) = \\frac{16}{e^2} < 3$をとる。また$x \\ge 2$で$1 \\le \\frac{1}{\\sqrt{2}}\\sqrt{x}$および$\\sqrt{x} + 1 \\le \\bigl(1 + \\frac{1}{\\sqrt{2}}\\bigr)\\sqrt{x}$が成り立つ。

さらに$q \\ge 3$について、$q = 3 < \\pi$の場合も含めて$\\log q \\ge \\log 3 > 1$に注意すると、$\\bigl\\lvert\\log(q/\\pi)\\bigr\\rvert \\le \\log q + \\log\\pi \\le \\bigl(1 + \\frac{\\log\\pi}{\\log 3}\\bigr)\\log q$および$1 \\le \\frac{1}{\\log 3}\\log q$が成り立つ。これらと<!--ref:least-nonresidue-primality#lem-89-1|補題 {n}.1-->[補題 89.1](#lem-89-1)<!--/ref-->の$B_\\chi \\le C_0 \\log q$、および$\\lvert\\theta\\rvert \\le 1$を(89.2)へ代入すれば、

$$
\\begin{aligned}
\\bigl\\lvert\\operatorname{Re} S(x, \\chi)\\bigr\\rvert
&\\le C_0(\\log q)\\Bigl(2(\\sqrt{x} + 1) + \\log x\\Bigr)
+ \\frac{1}{2}\\left(1 + \\frac{\\log\\pi}{\\log 3}\\right)(\\log q)\\log x
+ K_{\\mathrm{E}}\\bigl(1 + (\\log x)^2\\bigr) \\\\
&\\le \\Biggl[C_0\\Bigl(2 + \\sqrt{2} + \\frac{2}{e}\\Bigr)
+ \\frac{1}{e}\\left(1 + \\frac{\\log\\pi}{\\log 3}\\right)
+ \\frac{K_{\\mathrm{E}}}{\\log 3}\\left(\\frac{1}{\\sqrt{2}} + \\frac{16}{e^2}\\right)\\Biggr]\\sqrt{x}\\log q
\\end{aligned}
$$

となる。この大括弧内の絶対定数を$C_1$とおけば(89.3)が得られる。$\\blacksquare$

<!--ref:least-nonresidue-primality#thm-89-1|定理 {n}.1-->[定理 89.1](#thm-89-1)<!--/ref-->について、以降の議論で踏み外してはならない$2$つの注意点がある。第$1$に、(89.2)と(89.3)は複素数値和$S(x, \\chi)$の**実部**$\\operatorname{Re} S(x, \\chi)$に対する評価であり、実部記号を勝手に外して$\\lvert S(x, \\chi)\\rvert \\le C_1\\sqrt{x}\\log q$と読み替えてはならない。それでも次節以降で「ある範囲のすべての素数$\\ell \\le x$で$\\chi(\\ell) = 1$」という背理法の仮定を置くときには、その仮定のもとで$S(x, \\chi) = S(x)$が実数となるため、実部の評価だけで論理が完結する。

第$2$に、もし和の各項の絶対値$\\lvert\\Lambda(n)\\chi(n)\\log(x/n)\\rvert \\le \\Lambda(n)\\log(x/n)$をとるだけの素朴な三角不等式で抑えようとすれば、$\\lvert\\operatorname{Re} S(x, \\chi)\\rvert \\le S(x) \\sim x$という自明な上界しか得られず、<!--ref:least-nonresidue-primality#prop-89-1|命題 {n}.1-->[命題 89.1](#prop-89-1)<!--/ref-->の$S(x) \\ge x/2$とは決して矛盾しない。零点のスペクトルを通じて$\\chi(n)$の振動の打ち消しを捉えたからこそ、上界のオーダーが$x$から$\\sqrt{x}\\log q$へ下がっている。

---

<a id="sec-89-3"></a>
## §89.3 最小平方非剰余とアンケニーの評価

::: prereq
### 算術の基本定理とディリクレ指標の完全乗法性 | <!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->・<!--ref:dirichlet-characters#def-44-2|第{n}章 定義 {n}.2-->[第44章 定義 44.2](./ch44-dirichlet-characters-and-l-functions.md#def-44-2)<!--/ref-->
素因数分解の一意性と、すべての整数$m, n$に対する完全乗法性$\\chi(mn) = \\chi(m)\\chi(n)$。

### ルジャンドル記号と奇素数法の二次ディリクレ指標 | <!--ref:gauss-sums-functional-eq#def-48-2|第{n}章 定義 {n}.2-->[第48章 定義 48.2](./ch48-gauss-sums-and-functional-equation.md#def-48-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#thm-48-2|定理 {n}.2-->[定理 48.2](./ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->
奇素数$p \\ge 3$に対するルジャンドル記号$\\chi_p(a) = \\left(\\frac{a}{p}\\right)$が導手$p$の実原始指標を定めること、および平方剰余の相互法則。

### 対数平滑化和の下界と導手一様上界 | <!--ref:least-nonresidue-primality#prop-89-1|§{n}.1 命題 {n}.1-->[§89.1 命題 89.1](#prop-89-1)<!--/ref-->・<!--ref:least-nonresidue-primality#thm-89-1|§{n}.2 定理 {n}.1-->[§89.2 定理 89.1](#thm-89-1)<!--/ref-->
RH下の主項下界$S(x) \\ge x/2$（$x \\ge x_0$）と、すべての$x \\ge 2$および導手$q \\ge 3$に対する導手一様実部評価$\\lvert\\operatorname{Re} S(x, \\chi)\\rvert \\le C_1\\sqrt{x}\\log q$。
:::

### 最小平方非剰余と手計算の例

冒頭で触れた$p = 7$の例を、<!--ref:least-nonresidue-primality#def-89-1|定義 {n}.1-->[定義 89.1](#def-89-1)<!--/ref-->の平滑化和$S(x)$と$S(x, \\chi_7)$に当てはめてみよう。$\\bmod\\,7$の非零平方元は$1^2 \\equiv 1,\\ 3^2 \\equiv 2,\\ 2^2 \\equiv 4 \\pmod 7$であり、$2$は平方剰余、$3$が最初の平方非剰余である。$x = 3$で切ると$n = 3$では$\\log(3/3) = 0$となるため、まだ$S(3) = (\\log 2)\\log(3/2) = S(3, \\chi_7)$と差が出ない。ところが$x = 4$まで広げると、$n \\le 4$のうち$\\Lambda(n) \\ne 0$となるのは$n = 2, 3, 4 = 2^2$に限られ（$n = 4$は$\\log(4/4) = 0$で消え、また$x > 4$でも$\\chi_7(4) = \\chi_7(2)^2 = +1$ゆえ差には効かない）、$n = 3$の項が正の重み$(\\log 3)\\log(4/3)$をもつ。よって

$$
\\begin{aligned}
S(4) &= (\\log 2)\\log 2 + (\\log 3)\\log\\!\\left(\\frac{4}{3}\\right), \\\\
S(4, \\chi_7) &= (\\log 2)\\log 2 - (\\log 3)\\log\\!\\left(\\frac{4}{3}\\right)
\\end{aligned}
$$

となり、両者の差はちょうど

$$
S(4) - \\operatorname{Re} S(4, \\chi_7) = 2(\\log 3)\\log\\!\\left(\\frac{4}{3}\\right) > 0
$$

になる。逆にいえば、$1 \\le x < p$のとき、もし$x$以下の自然数に法$p$の平方非剰余が$1$つも現れなければ、$S(x)$と$S(x, \\chi_p)$のあいだに差が一切生じない。

<a id="def-89-2"></a>
> **定義 89.2（最小平方非剰余$n_p$）**
> 奇素数$p \\ge 3$に対し、法$p$で平方非剰余となる最小の自然数
>
> $$
> n_p := \\min\\left\\{a \\in \\mathbb{N} : \\left(\\frac{a}{p}\\right) = -1\\right\\}
> $$
>
> を法$p$の**最小平方非剰余**（least quadratic non-residue）と呼ぶ。

<a id="lem-89-2"></a>
> **補題 89.2（$n_p$の存在と素数性）**
> すべての奇素数$p \\ge 3$に対して$n_p$は有限値として定まり、$2 \\le n_p \\le p - 1$を満たす。さらに$n_p$は必ず**素数**である。

**証明.** <!--ref:gauss-sums-functional-eq#def-48-2|第{n}章 定義 {n}.2-->[第48章 定義 48.2](./ch48-gauss-sums-and-functional-equation.md#def-48-2)<!--/ref-->直後の$\\sum_{a=1}^{p-1}\\left(\\frac{a}{p}\\right) = 0$より$\\{1, \\dots, p - 1\\}$の中に$\\left(\\frac{a}{p}\\right) = -1$となる元が$\\frac{p - 1}{2} \\ge 1$個存在し、また$\\left(\\frac{1}{p}\\right) = +1$ゆえ$2 \\le n_p \\le p - 1$である。

もし$n_p$が合成数であったとすると、$1 < a \\le b < n_p$を満たす整数$a, b$で$n_p = ab$と書ける。$n_p < p$より$p \\nmid a$かつ$p \\nmid b$であり、$n_p$の最小性から$\\left(\\frac{a}{p}\\right) = \\left(\\frac{b}{p}\\right) = +1$となる。

完全乗法性より$\\left(\\frac{n_p}{p}\\right) = \\left(\\frac{a}{p}\\right)\\left(\\frac{b}{p}\\right) = +1$となり矛盾する。よって$n_p$は素数である。$\\blacksquare$

### アンケニーの評価の現代的導出

これで、$x$を$(\\log p)^2$の適当な定数倍にとって$S(x) \\ge x/2$と$\\lvert\\operatorname{Re} S(x, \\chi_p)\\rvert \\le C_1\\sqrt{x}\\log p$を突き合わせる準備が整った。ここで定数を選ぶ順序が重要である。先に絶対定数$C_1$を見てから$p$に依存しない定数$A$を固定し、そのあとで十分大きな$p$を考えれば、循環なしに矛盾を導ける。

<a id="thm-89-2"></a>
> **定理 89.2（最小平方非剰余の対数二乗上界）**
> <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->（文献[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の諸定理に基づくディリクレGRH）および[\`[LLS16]\`](../references/bibliography.md#bib-lls16) Lemma 2.2（式(89.2)）のもとで、ある絶対定数$C_2 > 0$が存在し、すべての奇素数$p \\ge 3$に対して
>
> $$
> n_p \\le C_2 (\\log p)^2 \\tag{89.4}
> $$
>
> が成り立つ。

**証明.** <!--ref:least-nonresidue-primality#prop-89-1|命題 {n}.1-->[命題 89.1](#prop-89-1)<!--/ref-->の絶対定数$x_0 \\ge 2$と<!--ref:least-nonresidue-primality#thm-89-1|定理 {n}.1-->[定理 89.1](#thm-89-1)<!--/ref-->の絶対定数$C_1 > 0$を固定し、

$$
A := 4C_1^2 + 1 > 4C_1^2
$$

とおく。$\\lim_{p \\to \\infty} A(\\log p)^2 = \\infty$かつ$\\lim_{p \\to \\infty}\\frac{A(\\log p)^2}{p} = 0$であるから、ある絶対定数$p_0 \\ge 3$が存在して、$p \\ge p_0$を満たすすべての奇素数$p$に対し、実数$x := A(\\log p)^2$は$x \\ge x_0 \\ge 2$と$x < p$をともに満たす。

まず$p \\ge p_0$なる奇素数$p$について$n_p \\le x$を示そう。背理法により$n_p > x$と仮定する。任意の素数冪$m = \\ell^k \\le x$（$\\ell \\in \\mathcal{P},\\ k \\in \\mathbb{N}$）をとると、$\\ell \\le m \\le x < \\min(n_p, p)$であるから$p \\nmid \\ell$であり、$n_p$の最小性により$\\chi_p(\\ell) = \\left(\\frac{\\ell}{p}\\right) = +1$が成り立つ。

完全乗法性より$\\chi_p(m) = \\chi_p(\\ell)^k = 1$となるから、<!--ref:least-nonresidue-primality#def-89-1|定義 {n}.1-->[定義 89.1](#def-89-1)<!--/ref-->の和ではすべての非零項で$\\chi_p(n) = 1$となり、

$$
S(x, \\chi_p) = S(x) \\in \\mathbb{R}
$$

が成立する。ここで$\\chi_p$は導手$q = p \\ge 3$の原始非主ディリクレ指標（<!--ref:gauss-sums-functional-eq#def-48-2|第{n}章 定義 {n}.2-->[第48章 定義 48.2](./ch48-gauss-sums-and-functional-equation.md#def-48-2)<!--/ref-->）であるから、<!--ref:least-nonresidue-primality#prop-89-1|命題 {n}.1-->[命題 89.1](#prop-89-1)<!--/ref--> (2)（$x \\ge x_0$）および<!--ref:least-nonresidue-primality#thm-89-1|定理 {n}.1-->[定理 89.1](#thm-89-1)<!--/ref-->（$x \\ge 2$）を同時に適用でき、

$$
\\frac{x}{2} \\le S(x) = \\operatorname{Re} S(x, \\chi_p) \\le C_1\\sqrt{x}\\log p
$$

を得る。両辺は正であり、$\\sqrt{x}/2 > 0$で割って$2$乗すると$x \\le 4C_1^2(\\log p)^2$、すなわち$A(\\log p)^2 \\le 4C_1^2(\\log p)^2$となるが、$\\log p > 0$および$A > 4C_1^2$に矛盾する。したがって$p \\ge p_0$を満たすすべての奇素数$p$に対して$n_p \\le A(\\log p)^2$が成り立つ。

最後に、残る有限個の奇素数$3 \\le p < p_0$については$\\log p \\ge \\log 3 > 1$より$\\frac{n_p}{(\\log p)^2} < p$であるから、

$$
C_2 := \\max\\left(\\{A\\} \\cup \\left\\{\\frac{n_p}{(\\log p)^2} : 3 \\le p < p_0,\\ p \\in \\mathcal{P}\\right\\}\\right)
$$

とおけば、これは$p$に依らない絶対定数であり、すべての奇素数$p \\ge 3$に対して(89.4)が成立する。$\\blacksquare$

<!--ref:least-nonresidue-primality#thm-89-2|定理 {n}.2-->[定理 89.2](#thm-89-2)<!--/ref-->の証明を振り返ると、奇素数$p$が動くたびに異なる指標$\\chi_p \\bmod p$に対して同じ定数$C_1$で<!--ref:least-nonresidue-primality#thm-89-1|定理 {n}.1-->[定理 89.1](#thm-89-1)<!--/ref-->を適用しており、素数ごとに異なる指標を同時に扱う<!--mn:mn-89-2-->点が決定的に効いている。<!--ch:unconditional-consequences-->[第87章](./ch87-consequences-for-primes.md)<!--/ch-->でいえば、法$q$への依存を明示した<!--ref:unconditional-consequences#thm-87-1|第{n}章 定理 {n}.1-->[第87章 定理 87.1](./ch87-consequences-for-primes.md#thm-87-1)<!--/ref-->の式(87.2)自体は法に一様であるものの余分な$\\log x$が残り、他方その簡略形や<!--ref:unconditional-consequences#thm-87-2|定理 {n}.2-->[定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->の固定法評価$O_q\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$は法が動くときに定数の一様性を保証しないため、いずれも$n_p = O\\bigl((\\log p)^2\\bigr)$の導出にはそのまま使えない。

::: margin mn-89-2 | 導手一様性が必要な理由 | 素数ごとに異なる指標を同時に扱う
<!--ref:unconditional-consequences#thm-87-1|第{n}章 定理 {n}.1-->[第87章 定理 87.1](./ch87-consequences-for-primes.md#thm-87-1)<!--/ref-->の式(87.2)自体は法一様な定数を保ちますが、余分な$\\log x$が付くため$x = A(\\log p)^2$の領域では上界が大きすぎて矛盾まで導けません。逆に固定法$q$の簡略形$O_q$では定数$C(q)$が法$q = p$とともに増大しない保証がありません。<!--ref:least-nonresidue-primality#thm-89-1|定理 {n}.1-->[定理 89.1](#thm-89-1)<!--/ref-->は余分な$\\log x$を落としつつ全原始非主指標で共通の絶対定数$C_1$を与えるため、$x = A(\\log p)^2$で矛盾を導けます。
:::

歴史的には、1952年に**アンケニー**（N. C. Ankeny [\`[Ank52]\`](../references/bibliography.md#bib-ank52)）がディリクレGRHのもとで初めて$n_p = O\\bigl((\\log p)^2\\bigr)$を証明した（ただし[\`[Ank52]\`](../references/bibliography.md#bib-ank52)では重み関数を固定した導出が用いられており、上の導出は[\`[LLS16]\`](../references/bibliography.md#bib-lls16)の明示公式に沿う現代的な再構成である）。また<!--ref:least-nonresidue-primality#thm-89-2|定理 {n}.2-->[定理 89.2](#thm-89-2)<!--/ref-->の$O$-評価の証明は$(\\log x)^2 \\ll \\sqrt{x}$の粗い最大値評価と有限個の素数$p < p_0$の定数吸収を含んでいるため、この論法単独から小さな具体的数値定数$C_2$は得られない。

これに対し[\`[LLS16]\`](../references/bibliography.md#bib-lls16) Corollary 1.1 は、最適化された平滑化重みと小素数の直接処理により、GRHのもとで**すべての素数$p \\ge 5$に対して明示的な定数$1$の上界**$n_p < (\\log p)^2$を与えている（例外となる$p = 3$では$n_3 = 2$であるのに対し、$e > 2.7$と$e^{1/5} > 1 + \\frac{1}{5}$より$e^{6/5} = e\\cdot e^{1/5} > 2.7\\cdot\\frac{6}{5} = 3.24 > 3$、すなわち$\\log 3 < \\frac{6}{5}$ゆえ$(\\log 3)^2 < \\frac{36}{25} < 2$となり不成立である）。

冒頭の$p = 7$（$n_7 = 3$）の例から追ってきた最小平方非剰余という前半の問いはここまでで完結するため、本章はここで一度区切って読み止めることができる。ここまでは法$p$自身が奇素数として最初から分かっていたため、ルジャンドル記号$\\chi_p$をその場で作って$S(x)$と$S(x, \\chi_p)$を比べられた。

---

<a id="sec-89-4"></a>
## §89.4 強い素数判定と単元群の真部分群

::: prereq
### ユークリッドの補題と体上の多項式の根 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->
素数と互いに素の性質、および体上の$2$次多項式$X^2 - 1$が持つ根が高々$2$個であること。

### 有限体の乗法群の巡回性とべき乗の位数 | <!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->・<!--ref:finite-fields#thm-33-1|定理 {n}.1-->[定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->
奇素数$p$に対する$U_p = \\mathbb{F}_p^\\times$の巡回性と、べき乗の位数公式$\\operatorname{ord}_p(g^k) = (p - 1)/\\gcd(k, p - 1)$。

### 中国剰余定理と約数法への単元群射影の全射性 | <!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->
互いに素な法に対する$U_{q_1 q_2} \\cong U_{q_1} \\times U_{q_2}$と、任意の約数$d \\mid n$への還元$\\pi_{n, d}\\colon U_n \\to U_d$の全射性。

### ルジャンドル記号と補充法則・相互法則 | <!--ref:gauss-sums-functional-eq#def-48-2|第{n}章 定義 {n}.2-->[第48章 定義 48.2](./ch48-gauss-sums-and-functional-equation.md#def-48-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#thm-48-2|定理 {n}.2-->[定理 48.2](./ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->
法$p$の二次指標$\\left(\\frac{a}{p}\\right)$の性質と、具体的な数値での計算手段。
:::

### 強い素数判定と通過集合が群にならない落とし穴

ここから後半を再開しよう。最後に矛盾を導く段（<!--ref:least-nonresidue-primality#sec-89-5|§{n}.5-->[§89.5](#sec-89-5)<!--/ref-->）では、前半と同じく<!--ref:least-nonresidue-primality#prop-89-1|§{n}.1 命題 {n}.1-->[§89.1 命題 89.1](#prop-89-1)<!--/ref-->の下界$S(x) \\ge x/2$と<!--ref:least-nonresidue-primality#thm-89-1|§{n}.2 定理 {n}.1-->[§89.2 定理 89.1](#thm-89-1)<!--/ref-->の導手に一様な実部上界$\\lvert\\operatorname{Re} S(x, \\chi^*)\\rvert \\le C_1\\sqrt{x}\\log q$をもう一度使う。ただし冒頭の$n = 2047$のように、これから素数か合成数かを判定したい奇数$n \\ge 3$では素因数$p$が事前には分からない。判定アルゴリズム自身は素因数分解を行わずに走るのに、$p$が分からなくてもどうすれば通過する底の上で$1$をとる非主ディリクレ指標を用意できるのだろうか。鍵は判定の実行と証人の存在証明を分けることにあり、存在証明の側では仮に$n$を奇合成数としてその素因数で論じてよい。本節ではまず通過集合を包む単元群$U_n := (\\mathbb{Z}/n\\mathbb{Z})^\\times$の真部分群$H \\subsetneq U_n$を作り、次節の<!--ref:least-nonresidue-primality#sec-89-5|§{n}.5-->[§89.5](#sec-89-5)<!--/ref-->で商群$U_n / H$上の非自明指標を引き戻して$H$上で$1$をとる非主ディリクレ指標と原始代表を構成し、$n$の小さい証人を取り出す。

奇数$n \\ge 3$に対して$n - 1$は正の偶数であるから、一意な整数$s \\in \\mathbb{N}$と奇数$d \\in \\mathbb{N}$を用いて

$$
n - 1 = 2^s d
$$

と分解できる。この分解に沿って、底$a$のべき乗の$2$乗列を調べる判定条件を定式化しよう。

<a id="def-89-3"></a>
> **定義 89.3（強い素数判定の通過集合$P_n$とミラー型の証人）**
> 奇数$n \\ge 3$をとり、$n - 1 = 2^s d$（$s \\in \\mathbb{N}$、$d \\in \\mathbb{N}$は奇数）と記す。剰余類$a + n\\mathbb{Z}$を$\\overline{a}$とも書く。
>
> 1. 整数$a \\in \\mathbb{Z}$が$\\gcd(a, n) = 1$を満たし、かつ次のいずれかが成り立つとき、$n$は**底$a$の強いテストを通過する**という：
>
>    $$
>    \\begin{aligned}
>    a^d &\\equiv 1 \\pmod n \\qquad \\text{または} \\\\
>    \\exists j \\in \\{0, 1, \\dots, s - 1\\},\\quad a^{2^j d} &\\equiv -1 \\pmod n.
>    \\end{aligned}
>    $$
>
>    この条件は剰余類$\\overline{a} = a + n\\mathbb{Z} \\in U_n$にのみ依存するため、通過する単元類全体の部分集合を$P_n \\subseteq U_n$と記す。
> 2. 整数$a \\in \\{2, \\dots, n - 1\\}$について、$\\gcd(a, n) > 1$（このとき$\\gcd(a, n)$は$n$の自明でない約数を与える）、または$\\gcd(a, n) = 1$かつ$a + n\\mathbb{Z} \\notin P_n$（すなわち$a^d \\not\\equiv 1 \\pmod n$かつすべての$0 \\le j < s$で$a^{2^j d} \\not\\equiv -1 \\pmod n$）のとき、$a$を$n$が合成数であることの**ミラー型の証人**（または単に**証人**）という。

注意すべきは、$P_n$の定義が単なるフェルマーの合同式$a^{n - 1} \\equiv 1 \\pmod n$よりも厳しいことである。実際、カーマイケル数$n = 561 = 3 \\cdot 11 \\cdot 17$（$561 - 1 = 560 = 2^4 \\cdot 35$、$s = 4,\\ d = 35$）で底$a = 2$を計算すると、$2^{35} \\equiv 263,\\ 2^{70} \\equiv 166,\\ 2^{140} \\equiv 67,\\ 2^{280} \\equiv 1,\\ 2^{560} \\equiv 1 \\pmod{561}$となり、最終項$2^{560}$は$1$になってフェルマーの合同式を満たす一方、$1$の手前に$-1 \\equiv 560$が現れず$67$からいきなり$1$に跳ぶため、$a = 2$は強いテストで証人になる（計算詳細は<!--ex:least-nonresidue-primality#exr-89-3|問題 {n}.3-->[問題 89.3](../exercises/ex89.md#exr-89-3)<!--/ex-->）。

ここで$P_n$をそのまま$U_n$の「部分群」だと思い込んではならない。通過する底の集合自体は積で閉じない<!--mn:mn-89-3-->例がすぐに見つかる。

::: margin mn-89-3 | 通過集合と真部分群の違い | 通過する底の集合自体は積で閉じない
相異なる素因数が$2$つ以上ある奇合成数$n$では、中国剰余定理により$X^2 \\equiv 1 \\pmod n$が$\\pm 1$以外の解（ある素因数冪で$-1$、別の素因数冪で$+1$となる剰余類）をもちます（これに対し、たとえば$n = 9$では解は$\\pm 1$のみです）。法$65$の$8$と$18$のように同じ段階$j = 1$で$-1$に達する元同士を掛けても、段階$j = 1$では$(-1)(-1) = +1$になる一方、その手前の$j = 0$では積$14$が$\\pm 1$以外の$1$の平方根になって$-1$を通らずに$1$へ落ちてしまいます。このように$P_{65}$が積で閉じない例があるため、一般の奇合成数では$P_n$を部分群と仮定できず、$P_n$を外側から包む真部分群$H \\subsetneq U_n$を別に作る必要があります。
:::

たとえば$n = 65 = 5 \\cdot 13$（$n - 1 = 64 = 2^6 \\cdot 1,\\ s = 6,\\ d = 1$）では、$8^1 \\not\\equiv \\pm 1,\\ 18^1 \\not\\equiv \\pm 1 \\pmod{65}$である一方、**同じ$j = 1$で**$8^2 = 64 \\equiv -1 \\pmod{65}$かつ$18^2 = 324 = 5 \\cdot 65 - 1 \\equiv -1 \\pmod{65}$となるため$\\overline{8}, \\overline{18} \\in P_{65}$である。しかし積$8 \\cdot 18 = 144 \\equiv 14 \\pmod{65}$をとると、法$5$で$14 \\equiv -1$、法$13$で$14 \\equiv 1$ゆえ$j = 0$の$14^1 = 14$は$\\pm 1 \\pmod{65}$のどちらでもなく、次の$j = 1$で二乗$14^2 = 196 = 3 \\cdot 65 + 1 \\equiv 1 \\pmod{65}$となって以後の$2$乗列もすべて$1$のままになるため、$\\overline{14} \\notin P_{65}$である。

### 巡回群における平方性と奇合成数の真部分群

$P_n$を内部に含む真部分群$H \\subsetneq U_n$を無平方な奇合成数に対して構成するため、正整数$m$を割り切る$2$の最大指数を$\\nu_2(m)$と書き（$2$進付値）、巡回群$U_p = \\mathbb{F}_p^\\times$の元が平方剰余かどうかと乗法位数の$2$進付値$\\nu_2$との対応を押さえよう。

<a id="lem-89-3"></a>
> **補題 89.3（乗法位数の$2$進付値と通過底の統一性）**
> 1. 奇素数$p \\ge 3$に対し、$e := \\nu_2(p - 1) \\ge 1$とおく。$p \\nmid a$を満たす任意の整数$a$について、$U_p = \\mathbb{F}_p^\\times$における$a + p\\mathbb{Z}$の乗法位数$\\operatorname{ord}_p(a) := \\operatorname{ord}_{U_p}(a + p\\mathbb{Z})$は、
>
>    $$
>    \\begin{aligned}
>    \\left(\\frac{a}{p}\\right) = +1 &\\iff \\nu_2\\bigl(\\operatorname{ord}_p(a)\\bigr) < e, \\\\
>    \\left(\\frac{a}{p}\\right) = -1 &\\iff \\nu_2\\bigl(\\operatorname{ord}_p(a)\\bigr) = e
>    \\end{aligned}
>    $$
>
>    を満たす。
> 2. 奇数$n \\ge 3$（$n - 1 = 2^s d,\\ d$奇数）に対して$a + n\\mathbb{Z} \\in P_n$とする。もし$a^d \\equiv 1 \\pmod n$ならば、$n$のすべての素因数$p \\mid n$で$\\nu_2\\bigl(\\operatorname{ord}_p(a)\\bigr) = 0$である。もしある$j \\in \\{0, \\dots, s - 1\\}$で$a^{2^j d} \\equiv -1 \\pmod n$ならば、$n$のすべての素因数$p \\mid n$で一斉に$\\nu_2\\bigl(\\operatorname{ord}_p(a)\\bigr) = j + 1$が成り立つ。

**証明.** **(1)** <!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (2)より$U_p$は巡回群であるから原始根$g \\in U_p$がとれ、ある$k \\in \\mathbb{Z}_{\\ge 0}$で$a + p\\mathbb{Z} = g^k$と書ける。$g^{(p - 1)/2} \\equiv -1 \\pmod p$ゆえ、$a^{(p - 1)/2} \\equiv (-1)^k \\pmod p$であり、オイラーの規準より$\\left(\\frac{a}{p}\\right) = (-1)^k$である。

一方、<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (1)より$\\operatorname{ord}_p(a) = \\frac{p - 1}{\\gcd(k, p - 1)}$であり、$k = 0$なら$\\operatorname{ord}_p(a) = 1$で$\\nu_2(1) = 0 < e$、$k \\ge 1$なら

$$
\\nu_2\\bigl(\\operatorname{ord}_p(a)\\bigr)
= \\nu_2(p - 1) - \\min\\bigl(\\nu_2(k), \\nu_2(p - 1)\\bigr)
= e - \\min\\bigl(\\nu_2(k), e\\bigr)
$$

となる。$k$が正の偶数ならば$\\nu_2(k) \\ge 1$ゆえ$\\nu_2(\\operatorname{ord}_p(a)) \\le e - 1 < e$（既に分けた$k = 0$でも$\\nu_2(1) = 0 < e$）であり、$k$が奇数ならば$\\nu_2(k) = 0$ゆえ$\\nu_2(\\operatorname{ord}_p(a)) = e$である。

**(2)** $n$は奇数ゆえすべての素因数$p \\mid n$は奇素数である。$a^d \\equiv 1 \\pmod n$のときは各$p \\mid n$で$a^d \\equiv 1 \\pmod p$ゆえ$\\operatorname{ord}_p(a) \\mid d$（<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (1)）となり、$d$は奇数なので$\\nu_2(\\operatorname{ord}_p(a)) = 0$である。

次に$a^{2^j d} \\equiv -1 \\pmod n$のとき、各$p \\mid n$について$p \\ge 3$より$-1 \\not\\equiv 1 \\pmod p$であるから$a^{2^j d} \\equiv -1 \\not\\equiv 1 \\pmod p$かつ$a^{2^{j+1} d} \\equiv (-1)^2 = 1 \\pmod p$が成り立つ。よって$\\operatorname{ord}_p(a) \\mid 2^{j+1}d$かつ$\\operatorname{ord}_p(a) \\nmid 2^j d$である。$d$が奇数ゆえ、もし$\\nu_2(\\operatorname{ord}_p(a)) \\le j$であれば$\\operatorname{ord}_p(a)$は$2^j d$を割り切るはずであるから矛盾であり、$\\nu_2(\\operatorname{ord}_p(a)) = j + 1$がすべての$p \\mid n$で同時に確定する。$\\blacksquare$

<a id="thm-89-3"></a>
> **定理 89.3（素数の全通過性と奇合成数における真部分群の存在）**
> 1. $n = p \\ge 3$が奇素数ならば、すべての$a \\in \\{2, \\dots, p - 1\\}$は強いテストを通過する（すなわち$P_p = U_p$であり、証人は存在しない）。
> 2. $n \\ge 9$が奇合成数ならば、$P_n \\subseteq H$を満たす$U_n$の**真部分群**$H \\subsetneq U_n$が存在する。

**証明.** **(1)** $p \\ge 3$を奇素数、$p - 1 = 2^s d$（$d$奇数）、$a \\in \\{2, \\dots, p - 1\\}$とする。$\\gcd(a, p) = 1$かつフェルマーの小定理より$a^{2^s d} = a^{p - 1} \\equiv 1 \\pmod p$である。

もし$a^d \\equiv 1 \\pmod p$なら通過する。もし$a^d \\not\\equiv 1 \\pmod p$ならば、$a^{2^k d} \\equiv 1 \\pmod p$となる最小の$k \\in \\{1, \\dots, s\\}$が存在し、$j := k - 1 \\in \\{0, \\dots, s - 1\\}$とおくと$x := a^{2^j d} \\bmod p$は$x^2 \\equiv 1 \\pmod p$かつ$x \\not\\equiv 1 \\pmod p$を満たす。$\\mathbb{F}_p$は体ゆえ<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$X^2 - 1$の根は$\\pm 1$のみであり、$x \\equiv -1 \\pmod p$となって通過する。

**(2)** 奇合成数$n \\ge 9$（$n - 1 = 2^s d$）に対して$H \\subsetneq U_n$を構成するにあたり、平方因子をもつかどうかで道具を切り替える。平方因子$p^2 \\mid n$があるときはフェルマーの合同式$u^{n - 1} = \\overline{1}$の核自体が$\\overline{1 + n/p}$を弾く真部分群を与えるが、カーマイケル数$561$のような無平方合成数では$u^{n - 1} = \\overline{1}$が$U_n$全体に広がり得るため、<!--ref:least-nonresidue-primality#lem-89-3|補題 {n}.3-->[補題 89.3](#lem-89-3)<!--/ref-->が保証する$2$進付値の同期を使って単一または$2$個のルジャンドル記号の核へ$P_n$を閉じ込める。

**場合①：$p^2 \\mid n$を満たす奇素数$p$が存在するとき**
部分集合$H := \\{u \\in U_n : u^{n - 1} = \\overline{1}\\}$は写像$u \\mapsto u^{n - 1}$の核であるから$U_n$の部分群である。$a + n\\mathbb{Z} \\in P_n$なら定義より$a^d \\equiv 1 \\pmod n$またはある$0 \\le j < s$で$a^{2^j d} \\equiv -1 \\pmod n$ゆえ、いずれにせよ$a^{n - 1} = a^{2^s d} \\equiv 1 \\pmod n$となり、$P_n \\subseteq H$である。

ここで$n = p^2 m$（$m \\in \\mathbb{N}$）と書き、$b := 1 + \\frac{n}{p} = 1 + pm$とおく。$b \\equiv 1 \\pmod p$より$p \\nmid b$であり、また$p$以外の任意の素因数$r \\mid n$に対しては$r \\mid m$ゆえ$b \\equiv 1 \\pmod r$となるから$\\gcd(b, n) = 1$、すなわち$\\overline{b} := b + n\\mathbb{Z} \\in U_n$である。二項定理で$b^{n - 1} = (1 + n/p)^{n - 1}$を展開すると、$k \\ge 2$の項には$(n/p)^2 = p^2 m^2 = nm \\equiv 0 \\pmod n$が掛かるため$2$次以上がすべて$0 \\pmod n$となり、

$$
b^{n - 1} \\equiv 1 + (n - 1)\\frac{n}{p} \\equiv 1 - \\frac{n}{p} \\not\\equiv 1 \\pmod n
$$

を得る（$0 < \\frac{n}{p} < n$ゆえ$n \\nmid \\frac{n}{p}$）。よって$\\overline{b} \\in U_n \\setminus H$であり、$H \\subsetneq U_n$が示された。

**場合②：$n$が無平方な奇合成数$n = p_1 \\cdots p_k$（$k \\ge 2$、相異なる奇素数）のとき**
各$i$について$e_i := \\nu_2(p_i - 1) \\ge 1$とおき、$e_1, \\dots, e_k$がすべて等しいか否かで$2$通りに分ける（すべては等しくない場合、最大値が同率で複数あってもよい）。

**（②-a）$e_1, \\dots, e_k$がすべては等しくないとき**：
最大値$e := \\max_{1 \\le i \\le k} e_i$を達成する素因数$p \\mid n$（$\\nu_2(p - 1) = e$）と、それより小さい$\\nu_2(r - 1) < e$をもつ素因数$r \\mid n$を$1$つずつ選ぶ。写像$\\psi_p\\colon U_n \\to \\{\\pm 1\\}$を$\\psi_p(a + n\\mathbb{Z}) := \\left(\\frac{a}{p}\\right)$で定めると、$p \\mid n$ゆえ良定義な群準同型であり、その核$H := \\ker(\\psi_p)$は$U_n$の部分群である。

任意の$a + n\\mathbb{Z} \\in P_n$に対して<!--ref:least-nonresidue-primality#lem-89-3|補題 {n}.3-->[補題 89.3](#lem-89-3)<!--/ref--> (2)より$\\nu_2(\\operatorname{ord}_p(a)) = \\nu_2(\\operatorname{ord}_r(a))$である一方、<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (1)より$\\operatorname{ord}_r(a) \\mid (r - 1)$ゆえ

$$
\\nu_2\\bigl(\\operatorname{ord}_p(a)\\bigr) = \\nu_2\\bigl(\\operatorname{ord}_r(a)\\bigr) \\le \\nu_2(r - 1) < e
$$

となる。したがって<!--ref:least-nonresidue-primality#lem-89-3|補題 {n}.3-->[補題 89.3](#lem-89-3)<!--/ref--> (1)から$\\left(\\frac{a}{p}\\right) = +1$、すなわち$P_n \\subseteq H$である。一方、法$p$の平方非剰余$c$（$1 \\le c \\le p - 1$）をとると、還元写像$\\pi_{n, p}\\colon U_n \\to U_p$は全射（<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (2)）であるから$u \\equiv c \\pmod p$なる$u + n\\mathbb{Z} \\in U_n$が存在し、$\\psi_p(u + n\\mathbb{Z}) = \\left(\\frac{c}{p}\\right) = -1$ゆえ$H \\subsetneq U_n$である。

**（②-b）$e_1 = \\cdots = e_k =: e$がすべて等しいとき**：
相異なる$2$つの素因数$p, r \\mid n$を選び、準同型$\\psi_{p, r}\\colon U_n \\to \\{\\pm 1\\}$を$\\psi_{p, r}(a + n\\mathbb{Z}) := \\left(\\frac{a}{p}\\right)\\left(\\frac{a}{r}\\right)$で定めて核$H := \\ker(\\psi_{p, r})$とおく。任意の$a + n\\mathbb{Z} \\in P_n$に対して<!--ref:least-nonresidue-primality#lem-89-3|補題 {n}.3-->[補題 89.3](#lem-89-3)<!--/ref--> (2)から$v := \\nu_2(\\operatorname{ord}_p(a)) = \\nu_2(\\operatorname{ord}_r(a)) \\le e$が成り立つ。$v < e$ならば<!--ref:least-nonresidue-primality#lem-89-3|補題 {n}.3-->[補題 89.3](#lem-89-3)<!--/ref--> (1)より$\\left(\\frac{a}{p}\\right) = \\left(\\frac{a}{r}\\right) = +1$、$v = e$ならば同様に$\\left(\\frac{a}{p}\\right) = \\left(\\frac{a}{r}\\right) = -1$となるため、いずれの場合も積は$\\left(\\frac{a}{p}\\right)\\left(\\frac{a}{r}\\right) = +1$であり、$P_n \\subseteq H$が従う。

一方、法$p$の平方非剰余$c$をとれば、<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (1), (2)（$U_{pr} \\cong U_p \\times U_r$と$\\pi_{n, pr}\\colon U_n \\to U_{pr}$の全射性）により$u \\equiv c \\pmod p$かつ$u \\equiv 1 \\pmod r$を満たす$u + n\\mathbb{Z} \\in U_n$が存在し、$\\psi_{p, r}(u + n\\mathbb{Z}) = (-1)(+1) = -1$ゆえ$H \\subsetneq U_n$である。$\\blacksquare$

冒頭の例$n = 2047 = 23 \\cdot 89$と落とし穴の例$n = 65 = 5 \\cdot 13$に<!--ref:least-nonresidue-primality#thm-89-3|定理 {n}.3-->[定理 89.3](#thm-89-3)<!--/ref-->の構造を当てはめてみよう。$2047$では$\\nu_2(23 - 1) = \\nu_2(22) = 1 < 3 = \\nu_2(88) = \\nu_2(89 - 1)$であるから場合②-a（$p = 89$）に該当し、通過底はすべて$H = \\{a + 2047\\mathbb{Z} \\in U_{2047} : \\left(\\frac{a}{89}\\right) = +1\\}$に収まる。$89 \\equiv 1 \\pmod 8$ゆえ第$2$補充法則から$\\left(\\frac{2}{89}\\right) = +1$で$2$は$H$に入る一方、$3$は相互法則より$\\left(\\frac{3}{89}\\right) = \\left(\\frac{89}{3}\\right) = \\left(\\frac{2}{3}\\right) = -1$で$H$から弾かれるため、$3^{1023} \\bmod 2047$を計算する前から$3$が必ず証人になることが見えてくる。

また$n = 65$では$\\nu_2(4) = \\nu_2(12) = 2$と揃って場合②-bになり、$H = \\{a + 65\\mathbb{Z} \\in U_{65} : \\left(\\frac{a}{5}\\right)\\left(\\frac{a}{13}\\right) = +1\\}$が$\\overline{8}, \\overline{18}$と積$\\overline{14} \\in H \\setminus P_{65}$を包み込みつつ、$\\left(\\frac{3}{5}\\right)\\left(\\frac{3}{13}\\right) = (-1)(+1) = -1$を満たす底$3$を外へ閉め出している。

---

<a id="sec-89-5"></a>
## §89.5 導手に一様な小さい証人と計算量

::: prereq
### 有限アーベル群の非自明元の指標分離 | <!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref-->・<!--ref:dirichlet-characters#prop-44-1|命題 {n}.1-->[命題 44.1](./ch44-dirichlet-characters-and-l-functions.md#prop-44-1)<!--/ref-->
ラグランジュの定理と、有限アーベル群の非自明元$g \\ne 1$に対する分離指標の存在。

### 導手と誘導元の原始指標の一意存在 | <!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->
任意の非主指標$\\chi \\bmod n$を誘導する導手$q \\mid n$の原始指標$\\chi^* \\bmod q$の存在と$\\chi(a) = \\chi_{0, n}(a)\\chi^*(a)$。

### 対数平滑化和の下界と導手一様上界 | <!--ref:least-nonresidue-primality#prop-89-1|§{n}.1 命題 {n}.1-->[§89.1 命題 89.1](#prop-89-1)<!--/ref-->・<!--ref:least-nonresidue-primality#thm-89-1|§{n}.2 定理 {n}.1-->[§89.2 定理 89.1](#thm-89-1)<!--/ref-->
RH下の十分大きい$x$（$x \\ge x_0$）に対する主項下界$S(x) \\ge x/2$と、導手$q \\ge 3$の原始非主指標および$x \\ge 2$に対する一様評価$\\lvert\\operatorname{Re} S(x, \\chi^*)\\rvert \\le C_1\\sqrt{x}\\log q$。

### 強いテストの通過集合を包む真部分群 | <!--ref:least-nonresidue-primality#def-89-3|§{n}.4 定義 {n}.3-->[§89.4 定義 89.3](#def-89-3)<!--/ref-->・<!--ref:least-nonresidue-primality#thm-89-3|定理 {n}.3-->[定理 89.3](#thm-89-3)<!--/ref-->
奇合成数$n \\ge 9$におけるミラー型の証人の定義と、$P_n \\subseteq H \\subsetneq U_n$の存在。
:::

### 真部分群を消す非主指標と小さい証人の存在

前節で得た真部分群$H \\subsetneq U_n$から<!--ref:least-nonresidue-primality#thm-89-1|定理 {n}.1-->[定理 89.1](#thm-89-1)<!--/ref-->へ橋を架けるため、$H$上で恒等的に$1$をとる非主ディリクレ指標$\\chi \\bmod n$と、その原始代表$\\chi^* \\bmod q$を構成する。

<a id="lem-89-4"></a>
> **補題 89.4（商群からの指標引き戻しと原始代表の導手）**
> 整数$n \\ge 3$と真部分群$H \\subsetneq U_n$が与えられたとする。このとき法$n$の非主ディリクレ指標$\\chi \\bmod n$が存在して、すべての$a + n\\mathbb{Z} \\in H$に対して$\\chi(a) = 1$を満たす。さらに$\\chi$を誘導する原始指標を$\\chi^* \\bmod q$（<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)）とおくと、その導手$q$は$q \\mid n$かつ$3 \\le q \\le n$を満たす。

**証明.** 剰余類の集合$U_n / H := \\{uH : u \\in U_n\\}$（<!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref--> (1)）に積$(u_1 H)(u_2 H) := (u_1 u_2)H$を入れる。もし$u_1 H = u_1' H$かつ$u_2 H = u_2' H$なら$u_1^{-1}u_1', u_2^{-1}u_2' \\in H$より$(u_1 u_2)^{-1}(u_1' u_2') = (u_1^{-1}u_1')(u_2^{-1}u_2') \\in H$となり、演算は代表元の選び方に依らない。単位元は$1_{U_n} H = H$、逆元は$(uH)^{-1} = u^{-1}H$であり、$U_n / H$は位数$[U_n : H] \\ge 2$（$H \\subsetneq U_n$ゆえ）の有限アーベル群をなす。

$u_0 \\in U_n \\setminus H$をとれば$u_0 H \\ne H$であるから、<!--ref:dirichlet-characters#prop-44-1|第{n}章 命題 {n}.1-->[第44章 命題 44.1](./ch44-dirichlet-characters-and-l-functions.md#prop-44-1)<!--/ref--> (3)により$\\overline{\\psi}(u_0 H) \\ne 1$を満たす群指標$\\overline{\\psi} \\in \\widehat{U_n / H}$が存在する。自然射影$\\pi\\colon U_n \\to U_n / H$（$\\pi(u) := uH$）と合成して$\\widetilde{\\chi}(u) := \\overline{\\psi}(uH)$と定めれば、$\\widetilde{\\chi} \\in \\widehat{U_n}$であり、これを単元外で$0$拡張して得られる法$n$のディリクレ指標$\\chi \\bmod n$は、$\\chi(a) = \\overline{\\psi}(H) = 1$（$\\forall a + n\\mathbb{Z} \\in H$）および$u_0 = a_0 + n\\mathbb{Z}$に対する$\\chi(a_0) = \\overline{\\psi}(u_0 H) \\ne 1$を満たす非主指標である。

<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)により$\\chi$を誘導する一意の原始指標$\\chi^* \\bmod q$をとると、$q \\mid n$（とくに$q \\le n$）かつ$\\chi \\ne \\chi_{0, n}$より導手は$q \\ne 1$である。さらに法$2$の単元群$U_2 = \\{\\overline{1}\\}$には自明指標$\\chi_{0, 2}$（導手$1$）しか存在しないため法$2$の原始指標は存在せず、$q \\ne 2$ゆえ$3 \\le q \\le n$が成り立つ。$\\blacksquare$

なお<!--ref:least-nonresidue-primality#lem-89-4|補題 {n}.4-->[補題 89.4](#lem-89-4)<!--/ref-->で得る$\\chi \\bmod n$は非原始であり得るため、<!--ref:least-nonresidue-primality#thm-89-1|定理 {n}.1-->[定理 89.1](#thm-89-1)<!--/ref-->へ渡すには原始代表$\\chi^* \\bmod q$（$3 \\le q \\le n$）に移る必要がある。その際、もし「$x$（$< n$）以下のどの素数$\\ell$も証人でない」と背理法で仮定すると、<!--ref:least-nonresidue-primality#def-89-3|定義 {n}.3-->[定義 89.3](#def-89-3)<!--/ref--> (2)によりすべての素数$\\ell \\le x$で$\\gcd(\\ell, n) = 1$かつ強いテストを通過して$\\ell + n\\mathbb{Z} \\in P_n \\subseteq H$に入ること（よって$\\chi^*(\\ell) = \\chi(\\ell) = 1$）が強制されるため、ここでも<!--ref:least-nonresidue-primality#sec-89-3|§{n}.3-->[§89.3](#sec-89-3)<!--/ref-->と同じく$S(x, \\chi^*) = S(x)$の一致が誤差なく成り立ち、$\\log q \\le \\log n$から直ちに矛盾が出る。

<a id="thm-89-4"></a>
> **定理 89.4（奇合成数におけるミラー型の小さな素数証人の存在）**
> <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->（文献[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の諸定理に基づくディリクレGRH）および[\`[LLS16]\`](../references/bibliography.md#bib-lls16) Lemma 2.2（式(89.2)）のもとで、ある絶対定数$C_3 > 0$が存在し、すべての奇合成数$n \\ge 9$に対して
>
> $$
> 2 \\le \\ell \\le C_3 (\\log n)^2 \\qquad \\text{かつ} \\qquad \\ell < n
> $$
>
> を満たす**素数**$\\ell \\in \\mathcal{P}$であって、$n$が合成数であることのミラー型の証人となるものが存在する。

**証明.** <!--ref:least-nonresidue-primality#prop-89-1|命題 {n}.1-->[命題 89.1](#prop-89-1)<!--/ref-->の絶対定数$x_0 \\ge 2$と<!--ref:least-nonresidue-primality#thm-89-1|定理 {n}.1-->[定理 89.1](#thm-89-1)<!--/ref-->の絶対定数$C_1 > 0$に対して、再び$A := 4C_1^2 + 1 > 4C_1^2$と固定する。$\\lim_{n \\to \\infty} A(\\log n)^2 = \\infty$かつ$\\lim_{n \\to \\infty}\\frac{A(\\log n)^2}{n} = 0$であるから、ある絶対閾値$n_0 \\ge 9$が存在して、$n \\ge n_0$を満たすすべての整数$n$で$x := A(\\log n)^2$が$x \\ge x_0 \\ge 2$かつ$x < n$を同時に満たす。

まず$n \\ge n_0$なる奇合成数$n$をとる。<!--ref:least-nonresidue-primality#thm-89-3|定理 {n}.3-->[定理 89.3](#thm-89-3)<!--/ref--> (2)より$P_n \\subseteq H \\subsetneq U_n$なる真部分群$H$が存在し、<!--ref:least-nonresidue-primality#lem-89-4|補題 {n}.4-->[補題 89.4](#lem-89-4)<!--/ref-->より$H$上で$1$をとる非主指標$\\chi \\bmod n$とその原始代表$\\chi^* \\bmod q$（$3 \\le q \\le n$）が得られる。ここで背理法により、$2 \\le \\ell \\le x$を満たすどの素数$\\ell$も$n$の証人ではないと仮定する。

この仮定のもとでは、まずすべての素数$\\ell \\le x$について$\\gcd(\\ell, n) = 1$である（なぜなら$\\ell \\le x < n$で$\\gcd(\\ell, n) > 1$となれば$\\ell$自身が直ちに証人となるため）。さらに同じ仮定から$\\ell + n\\mathbb{Z} \\in P_n \\subseteq H$ゆえ$\\chi(\\ell) = 1$、かつ<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)の$\\chi(\\ell) = \\chi_{0, n}(\\ell)\\chi^*(\\ell)$より$\\chi^*(\\ell) = 1$が従う。したがって完全乗法性からすべての素数冪$m = \\ell^k \\le x$で$\\chi^*(m) = 1$となり、$S(x, \\chi^*) = S(x) \\in \\mathbb{R}$が成立する（$n$の素因数が$x$以下に一切現れないため、非原始指標$\\chi$と原始代表$\\chi^*$の局所因子の違いによる誤差項は一切生じない）。

$\\chi^*$は導手$q \\ge 3$の原始非主指標であり$q \\le n$ゆえ$\\log q \\le \\log n$であるから、<!--ref:least-nonresidue-primality#prop-89-1|命題 {n}.1-->[命題 89.1](#prop-89-1)<!--/ref--> (2)（$x \\ge x_0$）と<!--ref:least-nonresidue-primality#thm-89-1|定理 {n}.1-->[定理 89.1](#thm-89-1)<!--/ref-->（$x \\ge 2$）より

$$
\\frac{x}{2} \\le S(x) = \\operatorname{Re} S(x, \\chi^*) \\le C_1\\sqrt{x}\\log q \\le C_1\\sqrt{x}\\log n
$$

を得る。$\\sqrt{x}/2 > 0$で割って$2$乗すれば$A(\\log n)^2 = x \\le 4C_1^2(\\log n)^2$となり、$\\log n > 0$と$A > 4C_1^2$に矛盾する。よって$n \\ge n_0$のとき、$2 \\le \\ell \\le A(\\log n)^2 < n$を満たす素数の証人$\\ell$が存在する。

残る有限範囲$9 \\le n < n_0$の各奇合成数$n$については、$n$の最小素因数$p_{\\min}(n)$が$3 \\le p_{\\min}(n) \\le \\sqrt{n} < n$かつ$\\gcd(p_{\\min}(n), n) = p_{\\min}(n) > 1$を満たす素数証人を与える。ゆえに

$$
C_3 := \\max\\left(\\{A\\} \\cup \\left\\{\\frac{p_{\\min}(n)}{(\\log n)^2} : 9 \\le n < n_0,\\ n\\text{ は奇合成数}\\right\\}\\right)
$$

とおけば、すべての奇合成数$n \\ge 9$に対して$2 \\le \\ell \\le C_3(\\log n)^2$かつ$\\ell < n$を満たす素数証人$\\ell$が存在する。$\\blacksquare$

### 具体定数・有限範囲の検算と多項式時間判定

<!--ref:least-nonresidue-primality#thm-89-4|定理 {n}.4-->[定理 89.4](#thm-89-4)<!--/ref-->が本書内で確立したのは、未定の絶対定数$C_3$による上界$\\ell \\le C_3(\\log n)^2$までである。この定数$C_3$をさらに明示的な係数$1$（すべての奇合成数$n \\ge 9$に対する素数証人$\\ell \\le (\\log n)^2$）へ引き下げるには、本書内の上界だけでなく**別の外部入力・小素因数の扱い・有限範囲の網羅検算**という$3$段階の条件を区別して合わせる必要がある。

1. **バックの明示上界と[\`[LLS16]\`](../references/bibliography.md#bib-lls16) Theorem 1.1 (2) の条件**：
   まず**エリック・バック**（Eric Bach）は1990年の論文 *Explicit bounds for primality testing and related problems*（[\`[Bac90]\`](../references/bibliography.md#bib-bac90)；以下の定数は[\`[LLS16]\`](../references/bibliography.md#bib-lls16) §1.1 冒頭の定式化に従う）において、ディリクレGRHのもとで、奇合成数$n$の単元群$U_n$の任意の真部分群$H \\subsetneq U_n$の外にある最小の素数$\\ell$を次のように評価した：$n$を割り切る非単元の素数も許すならば$\\ell < 2(\\log n)^2$、さらに$\\gcd(\\ell, n) = 1$を満たす単元の中の最小素数に限っても$\\ell < 3(\\log n)^2$が成り立つ。
   続いてラムズーリ・Li・サウンダララジャン（[\`[LLS16]\`](../references/bibliography.md#bib-lls16) Theorem 1.1 (2), p. 2）は最適化された平滑化重みを用いてこれを精密化し、ディリクレGRHのもとで、**$q \\ge 3000$を満たし、かつ$(\\log q)^2$未満の素因数を$1$つももたない整数$q$**に対しては、任意の真部分群$H \\subsetneq U_q$の外に素数$\\ell \\le (\\log q)^2$が存在することを証明した。
2. **$n \\ge 3000$で$(\\log n)^2$未満に小素因数がある場合**：
   奇合成数$n \\ge 3000$について、仮に$(\\log n)^2$未満の素因数$p \\mid n$が存在するならば、<!--ref:least-nonresidue-primality#sec-89-2|§{n}.2-->[§89.2](#sec-89-2)<!--/ref-->で確認した$(\\log x)^2 < 3\\sqrt{x}$と$n \\ge 3000$（$3\\sqrt{n} < n$）より$(\\log n)^2 < n$であるから、**最小素因数$p$自身が$2 < p < (\\log n)^2 < n$かつ$\\gcd(p, n) = p > 1$を満たすミラー型の素数証人**になる。逆に$(\\log n)^2$未満の素因数が$1$つもなければ$q = n \\ge 3000$が上記[\`[LLS16]\`](../references/bibliography.md#bib-lls16) Theorem 1.1 (2)の仮定をそのまま満たすため、奇合成数$n$に対して<!--ref:least-nonresidue-primality#thm-89-3|定理 {n}.3-->[定理 89.3](#thm-89-3)<!--/ref--> (2)が与える真部分群$H \\supseteq P_n$に同定理を適用して$H$の外にある素数$\\ell \\le (\\log n)^2$を得る（$2 \\le \\ell < n$であり、$\\gcd(\\ell, n) > 1$なら直接証人、$\\gcd(\\ell, n) = 1$なら通過集合$P_n$を含む$H$の外にあるため証人となる）。したがって**$n \\ge 3000$なるすべての奇合成数に対して、係数$1$の証人存在$\\ell \\le (\\log n)^2$が従う**。
3. **有限範囲$9 \\le n < 3000$の篩と強いテストによる検算**：
   では[\`[LLS16]\`](../references/bibliography.md#bib-lls16) Theorem 1.1 (2)の仮定$q \\ge 3000$から外れる有限範囲$9 \\le n < 3000$はどう処理するだろうか。手順は次の通り本文上でも明快に追える。
   - まず$9 \\le n \\le 2999$の奇数$1496$個のうち、$\\lfloor\\sqrt{2999}\\rfloor = 54$（$54^2 = 2916 < 3000 < 3025 = 55^2$）以下の$15$個の各奇素数$p \\in \\{3, 5, \\dots, 53\\}$に対し、この範囲にある$p^2$以上の奇倍数に印を付ける（同じ数には何度印を付けても$1$個と数える）。任意の奇合成数$n \\le 2999$は$\\sqrt{n}$以下の奇素因数$p$をもち$p \\le 54$かつ$n \\ge p^2$を満たすから全奇合成数にもれなく印が付く一方、印が付く数は$p^2$以上の$p$の倍数ゆえすべて合成数である。したがって**印の付いた奇合成数$1070$個**が次の検算対象となり、印のない奇素数が$426$個となる。
   - 次にこの$1070$個の奇合成数それぞれに対して、<!--ref:least-nonresidue-primality#def-89-3|定義 {n}.3-->[定義 89.3](#def-89-3)<!--/ref-->の通り$n - 1 = 2^s d$（$d$奇数）と分解し、繰り返し二乗法で$2^d \\bmod n$と最大$s - 1$回の$2$乗列を計算して底$a = 2$の強いテストを実行すると、通過するのは冒頭の$2047 = 23 \\cdot 89$（$2^{1023} \\equiv 1 \\pmod{2047}$）**ただ$1$個だけ**である。
   - 残った唯一の例外$n = 2047$に対して底$a = 3$の強いテストを実行すると、$s = 1,\\ d = 1023$のもとで$3^{1023} \\equiv 1565 \\not\\equiv \\pm 1 \\pmod{2047}$となって落ち、$a = 3$が証人となる（外部依存なしでそのまま実行できるPythonコードは<!--ex:least-nonresidue-primality#exr-89-4|問題 {n}.4-->[問題 89.4](../exercises/ex89.md#exr-89-4)<!--/ex-->）。
   - さらに$e < \\frac{11}{4}$より$e^2 < \\frac{121}{16} < 8 < 9$すなわち$(\\log n)^2 \\ge (\\log 9)^2 > 4 > 3$がすべての$n \\ge 9$で成り立つため、$9 \\le n < 3000$の全奇合成数$1070$個でも素数証人$2$または$3$は$(\\log n)^2$未満に収まる。

このように、**<!--ref:least-nonresidue-primality#thm-89-4|定理 {n}.4-->[定理 89.4](#thm-89-4)<!--/ref-->が本書で与える$C_3(\\log n)^2$**と、**[\`[LLS16]\`](../references/bibliography.md#bib-lls16) Theorem 1.1 (2)（$q \\ge 3000$かつ小素因数なし）・小素因数の直接判定・$9 \\le n < 3000$の有限検算の$3$つを合わせて得られる係数$1$の上界$\\ell \\le (\\log n)^2$**とは、依存関係のうえではっきり区別しておく必要がある。

ここで上界が平方根$\\sqrt{n}$ではなく**対数の$2$乗$(\\log n)^2$**である点に注意したい。対数の二乗はべき乗よりはるかに遅く増える<!--mn:mn-89-4-->ため、たとえば$n \\approx 10^{300}$という巨大な数に対して$\\sqrt{n} \\approx 10^{150}$が天文学的であるのに対し、$(\\log n)^2 \\approx (300\\log 10)^2 \\approx 4.77 \\times 10^5$は現実的に全探索できる大きさにとどまる。

::: margin mn-89-4 | 平方根と対数の二乗の尺度差 | 対数の二乗はべき乗よりはるかに遅く増える
試し割り法が要する範囲$\\sqrt{n}$は$n$の$2$進桁数$L$に対して$2^{L/2}$の規模の指数関数であるのに対し、$(\\log n)^2 \\asymp L^2$は桁数の$2$次関数にすぎません。桁数$L$が$2$倍になると$\\sqrt{n}$の規模が$2$乗に跳ね上がる一方、$(\\log n)^2$の規模は概算で$4$倍程度にしかなりません。
:::

最後に、得られた上界を計算機上の**決定的多項式時間アルゴリズム**へ落とし込む手順とコストを確かめよう。アルゴリズムの中で$(\\log n)^2$の整数部分$\\lfloor(\\log n)^2\\rfloor$を数値誤差なしで計算する代わりに、奇数$n \\ge 3$の$2$進ビット長$L := \\lfloor\\log_2 n\\rfloor + 1 \\in \\mathbb{N}$（すなわち$2^{L - 1} \\le n < 2^L$）を直接の尺度に採る。$e^{7/10} > 2$から$\\log 2 < 0.7$、したがって$2(\\log 2)^2 < 0.98 < 1$が成り立つため、すべての$n \\ge 3$で

$$
(\\log n)^2 < 2(\\log n)^2 < 2(L\\log 2)^2 < L^2
$$

が従う（手計算による検証は<!--ex:least-nonresidue-primality#exr-89-4|問題 {n}.4-->[問題 89.4](../exercises/ex89.md#exr-89-4)<!--/ex-->）。よって$B(n) := \\min(n - 1, L^2)$とおき（本書の<!--ref:least-nonresidue-primality#thm-89-4|定理 {n}.4-->[定理 89.4](#thm-89-4)<!--/ref-->だけを根拠にする場合でも、定数$C_3$に対する具体的な上界$C \\ge C_3$を別に知っていれば$\\min\\bigl(n - 1, \\lceil C \\rceil L^2\\bigr)$をとればよい）、$a = 2, 3, \\dots, B(n)$を順に調べて$\\gcd(a, n) > 1$または$a + n\\mathbb{Z} \\notin P_n$となる$a$が$1$つでも見つかれば「合成数」、すべて通過すれば「素数」と出力する。

入力長$L$に対するビット演算回数は次のように抑えられる。

1. $n - 1 = 2^s d$の分解は下位ビットの連続する$0$の個数$s < L$を数えてまとめて右へずらすだけであり、$O(L)$ビット演算で終わる。
2. ユークリッドの互除法による$\\gcd(a, n)$は、除算を$2$回行うごとに大きい方の数が半分未満に減るため高々$2L$回の除算で終わり、各$L$ビット整数の除算は筆算で$O(L^2)$ビット演算ゆえ、$1$底あたり$O(L^3)$ビット演算である。
3. $a^d \\bmod n$は$d < 2^L$の$2$進展開に沿った**繰り返し二乗法**（高々$2L$ビットの中間積を作り$n$で割って剰余を$L$ビットに保つ乗算と剰余計算を$1$組とする）により高々$2L$組の乗算・剰余計算で求まり、続く$s - 1 < L$回の$2$乗列の生成も高々$L$組の乗算・剰余計算（各組$O(L^2)$ビット演算）であるため、やはり$1$底あたり$O(L^3)$ビット演算で完了する。
4. 試す底は$B(n) - 1 < L^2$個（または高々$\\lceil C\\rceil L^2$個）であるから、アルゴリズム全体の時間計算量は合計$O(L^5)$ビット演算となり、乱択を使わずに決定的な多項式時間で素数判定が完結する。

ここで再び冒頭の$n = 2047 = 23 \\cdot 89$（$2$進$L = 11$ビット、探索上限$L^2 = 121$）へ戻って全体の流れを確かめておこう。<!--ref:least-nonresidue-primality#thm-89-3|定理 {n}.3-->[定理 89.3](#thm-89-3)<!--/ref--> (2)の場合②-aで得た真部分群$H = \\{a + 2047\\mathbb{Z} \\in U_{2047} : \\left(\\frac{a}{89}\\right) = +1\\}$に対し、<!--ref:least-nonresidue-primality#lem-89-4|補題 {n}.4-->[補題 89.4](#lem-89-4)<!--/ref-->が取り出す原始指標$\\chi^* \\bmod q$はまさに導手$q = 89$のルジャンドル記号$\\chi_{89}(a) = \\left(\\frac{a}{89}\\right)$である。$a = 2$は$2^{1023} \\equiv 1 \\pmod{2047}$ゆえテストを通過し、したがって$P_{2047} \\subseteq H$から$H$に入る（逆は成り立たず、たとえば$a = 5$は$\\left(\\frac{5}{89}\\right) = +1$で$H$に入るが$5^{1023} \\equiv 1034 \\not\\equiv \\pm 1 \\pmod{2047}$となってテストを通らない）。一方、$a = 3$は$\\chi_{89}(3) = -1$で$H$の外にあるため、冒頭の通り証人になる。なお$2047$は小さい具体例であり、一般の背理法（<!--ref:least-nonresidue-primality#thm-89-4|定理 {n}.4-->[定理 89.4](#thm-89-4)<!--/ref-->）は十分大きい$n$で$x = A(\\log n)^2 \\ge x_0$として「$x$以下の全素数が$H$に入れば$S(x, \\chi^*) = S(x)$となって<!--ref:least-nonresidue-primality#thm-89-1|定理 {n}.1-->[定理 89.1](#thm-89-1)<!--/ref-->と衝突する」と矛盾を導くものであり、$L^2 = 121$はその手前で見つかった証人$3$の上限の目安になっている。

こうして<!--ch:unconditional-consequences..least-nonresidue-primality-->[第87章](./ch87-consequences-for-primes.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->では、<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の諸定理に基づくRHとディリクレGRH）を出発点に、固定法の算術級数、固定$2$次体・有限アーベル拡大（[\`[Sut17]\`](../references/bibliography.md#bib-sut17)併用）、短区間の素数存在（[\`[DGM15]\`](../references/bibliography.md#bib-dgm15)併用）、そして導手一様評価（[\`[LLS16]\`](../references/bibliography.md#bib-lls16)併用）による最小平方非剰余と素数判定の証人上界までを導いた。一方で、非ガロア拡大である$\\mathbb{Q}(\\sqrt[3]{2})$や、その分解体$\\mathbb{Q}(\\sqrt[3]{2}, e(1/3))$のような非アーベルなガロア拡大のデデキントゼータ関数は、円分体を経由してディリクレ$L$関数の積へ分解する<!--ch:abelian-dedekind-short-intervals-->[第88章](./ch88-abelian-fields-and-short-interval-primes.md)<!--/ch-->の方法の対象外にある。また同章の短区間評価では保証半径と半幅の比に対数因子$\\log n$が残ったルジャンドル予想の区間$\\bigl(n^2, (n + 1)^2\\bigr)$や、$2$つの数が同時に素数になる回数を問う双子素数の問題も、<!--ch:unconditional-consequences..least-nonresidue-primality-->[第87章](./ch87-consequences-for-primes.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->で導いた単一の素数冪和・指標和の評価からは結論できない。<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->では、一般の数体に関する公開記録の検討を含め、ここまでの評価が届く境界とその先に残る問いを確かめよう。

---

<a id="sec-89-6"></a>
## §89.6 演習問題

---

<a id="col-89-01"></a>
::: info 章末余白コラム：小さな証人と素数判定の三つの道——ミラー、ラビン、AKS法
1952年にアンケニー（[\`[Ank52]\`](../references/bibliography.md#bib-ank52)）がGRHのもとで最小平方非剰余の上界$n_p = O\\bigl((\\log p)^2\\bigr)$を得た流れを受け、1976年に**ゲイリー・ミラー**（Gary L. Miller [\`[Mil76]\`](../references/bibliography.md#bib-mil76), *"Riemann's Hypothesis and Tests for Primality"*）は、同論文で Extended Riemann Hypothesis（ERH）と呼んだディリクレ$L$関数に対するGRHを仮定して、決定的多項式時間で動作する素数判定アルゴリズムを構成した。

ミラーが仮定したERHは一般の保型$L$関数ではなくディリクレ$L$関数のGRHにあたり、<!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->（および[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の諸定理から<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->で帰着した命題）の守備範囲に収まる。ただし[\`[Mil76]\`](../references/bibliography.md#bib-mil76)の原論文の判定法はフェルマー合同式・指数列での最大公約数計算・素数冪判定を組み合わせた形であり、本書の<!--ref:least-nonresidue-primality#sec-89-4|§{n}.4-->[§89.4](#sec-89-4)<!--/ref-->〜<!--ref:least-nonresidue-primality#sec-89-5|§{n}.5-->[§89.5](#sec-89-5)<!--/ref-->で採用した単一の$2$乗列による強いテストおよび[\`[LLS16]\`](../references/bibliography.md#bib-lls16)の明示公式による導出は、後の研究で整理・洗練された現代的再構成である。

続いて1980年、**マイケル・ラビン**（Michael O. Rabin [\`[Rab80]\`](../references/bibliography.md#bib-rab80), *"Probabilistic algorithm for testing primality"*）は、GRHを仮定せずに、奇合成数$n$に対して強いテストを通過してしまう底$a \\in \\{1, \\dots, n - 1\\}$の割合が全体の高々$1/4$であることを無条件に証明した。素数はどの底でも必ず通過するため、一様ランダムに独立な底を$k$個選ぶことで、合成数を誤って素数と答える片側誤りの確率を$4^{-k}$以下に抑える確率的素数判定法（ミラー＝ラビン法）が確立されたが、そこには常に確率的な誤差と「どの$k$個なら確実か」という問いが残る。

さらに「素数判定が決定性多項式時間クラス$\\mathrm{P}$に属するか」という計算量理論上の存在問題そのものは、2026年の証明より前に、$L$関数の零点を一切経由しない代数的手法によって**マニンドラ・アグラワル**（Manindra Agrawal）・**ニーラジ・カヤル**（Neeraj Kayal）・**ニティン・サクセナ**（Nitin Saxena）の論文 *"PRIMES is in P"*（[\`[AKS04]\`](../references/bibliography.md#bib-aks04)；2002年公表・2004年刊行、2019年に著者らにより補題4.3の証明が訂正されている）で無条件に解決されている。それでも、無条件のAKS法が補助剰余環$(\\mathbb{Z}/n\\mathbb{Z})[X]/(X^r - 1)$上の多項式合同式という重い代数計算を課すのに対し、ディリクレGRHと[\`[Bac90]\`](../references/bibliography.md#bib-bac90)・[\`[LLS16]\`](../references/bibliography.md#bib-lls16)の上界は、通常の整数演算だけでわずか$(\\log n)^2$以下の底を調べるだけで決定的判定が終わるという計算範囲の小ささを保証している。
:::
`,n=`# 第<!--chnum:least-nonresidue-primality-->89<!--/chnum-->章 演習問題

<a id="exr-89-1"></a>
### 問題 89.1（計算・証明｜★★☆）
<!--ref:least-nonresidue-primality#def-89-1|第{n}章 §{n}.1 定義 {n}.1-->[第89章 §89.1 定義 89.1](../chapters/ch89-conductor-uniformity-and-primality-witnesses.md#def-89-1)<!--/ref-->および<!--ref:least-nonresidue-primality#prop-89-1|命題 {n}.1-->[命題 89.1](../chapters/ch89-conductor-uniformity-and-primality-witnesses.md#prop-89-1)<!--/ref-->で導入した対数平滑化素数冪和$S(x, \\chi)$と$S(x)$について、次の各問に答えよ。

1. 法$q = 5$の二次指標$\\chi_5(n) := \\left(\\frac{n}{5}\\right)$に対し、$x = 6$における$S(6)$と$S(6, \\chi_5)$をそれぞれ定義に従って具体的に書き下し、差$S(6) - S(6, \\chi_5)$を計算せよ。また$n = 4$と$n = 5$の項が差にどう寄与するかも確認せよ。
2. 任意の法$q \\in \\mathbb{N}$のディリクレ指標$\\chi \\bmod q$と任意の実数$x \\ge 1$に対し、$\\psi(t, \\chi) := \\sum_{n \\le t}\\Lambda(n)\\chi(n)$とおくとき、等式

   $$
   S(x, \\chi) = \\int_1^x \\frac{\\psi(t, \\chi)}{t}\\,dt
   $$

   を証明せよ。さらに階段関数$\\psi(x, \\chi)$が素数冪の点で不連続になり得るのに対し、関数$x \\mapsto S(x, \\chi)$は$[1, \\infty)$全体で連続かつ素数冪でないすべての$x > 1$で微分可能であることを示し、各素数冪$x_0 = p^k$（$p \\in \\mathcal{P},\\ k \\in \\mathbb{N}$）における右側微分係数と左側微分係数の差を求めて、$p \\nmid q$と$p \\mid q$で$x_0$における微分可能性がどう分かれるかを確かめよ。

::: details ヒント
1. $n \\le 6$で$\\Lambda(n) \\ne 0$となる$n = 2, 3, 4, 5$に対する$\\chi_5(n)$の値（$1^2 \\equiv 1,\\ 2^2 \\equiv 4 \\pmod 5$）を代入して差をとります。
2. <!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (2)を$a_n = \\Lambda(n)\\chi(n)$に適用して積分表示を導くと連続性が従います。素数冪でない$x > 1$では近傍で$\\psi(t, \\chi)$が定数となることを使い、素数冪$x_0 = p^k$では$\\frac{S(x_0 + h, \\chi) - S(x_0, \\chi)}{h}$の右側極限（$h \\to 0+$）と左側極限（$h \\to 0-$）の差$\\frac{\\Lambda(x_0)\\chi(x_0)}{x_0}$を計算して、$p \\nmid q$（$\\chi(x_0) \\ne 0$）と$p \\mid q$（$\\chi(x_0) = 0$）に分けます。
:::

::: details 解答
1. $\\bmod\\,5$の非零平方は$1^2 \\equiv 1,\\ 2^2 \\equiv 4 \\pmod 5$のみであるから、$\\chi_5(2) = \\chi_5(3) = -1,\\ \\chi_5(4) = \\chi_5(2)^2 = +1,\\ \\chi_5(5) = 0$である。$n \\le 6$で$\\Lambda(n) \\ne 0$となる整数は$n = 2, 3, 4 = 2^2, 5$であり、それぞれ$\\Lambda(2) = \\log 2,\\ \\Lambda(3) = \\log 3,\\ \\Lambda(4) = \\log 2,\\ \\Lambda(5) = \\log 5$をとる。よって<!--ref:least-nonresidue-primality#def-89-1|第{n}章 定義 {n}.1-->[第89章 定義 89.1](../chapters/ch89-conductor-uniformity-and-primality-witnesses.md#def-89-1)<!--/ref-->より

   $$
   \\begin{aligned}
   S(6) &= (\\log 2)\\log\\!\\left(\\frac{6}{2}\\right) + (\\log 3)\\log\\!\\left(\\frac{6}{3}\\right) + (\\log 2)\\log\\!\\left(\\frac{6}{4}\\right) + (\\log 5)\\log\\!\\left(\\frac{6}{5}\\right) \\\\
   &= (\\log 2)(\\log 3) + (\\log 3)(\\log 2) + (\\log 2)\\log\\!\\left(\\frac{3}{2}\\right) + (\\log 5)\\log\\!\\left(\\frac{6}{5}\\right), \\\\
   S(6, \\chi_5) &= -(\\log 2)(\\log 3) - (\\log 3)(\\log 2) + (\\log 2)\\log\\!\\left(\\frac{3}{2}\\right) + 0
   \\end{aligned}
   $$

   となる。両辺の差をとると$n = 4$の項は$\\chi_5(4) = +1$ゆえ完全に打ち消し合い、一方$n = 5$の項は$\\chi_5(5) = 0$ゆえ$S(6)$側の値そのまま残り、

   $$
   \\begin{aligned}
   S(6) - S(6, \\chi_5)
   &= 2(\\log 2)(\\log 3) + 2(\\log 3)(\\log 2) + (\\log 5)\\log\\!\\left(\\frac{6}{5}\\right) \\\\
   &= 4(\\log 2)(\\log 3) + (\\log 5)\\log\\!\\left(\\frac{6}{5}\\right)
   \\end{aligned}
   $$

   を得る。

2. $x = 1$では両辺が$0$である。$x > 1$に対し、<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (2)を$m_0 = 1$、$a_n = \\Lambda(n)\\chi(n)$（部分和$A(t) = \\psi(t, \\chi)$）、および$f(t) := \\log(x/t) \\in C^1([1, x])$へ適用する。$f(x) = \\log 1 = 0$と$f'(t) = -1/t$より、

   $$
   S(x, \\chi) = \\psi(x, \\chi)\\log 1 - \\int_1^x \\psi(t, \\chi)\\left(-\\frac{1}{t}\\right)dt = \\int_1^x \\frac{\\psi(t, \\chi)}{t}\\,dt
   $$

   が成り立つ。

   任意の$X > 1$に対し、閉区間$[1, X]$上で$\\lvert\\psi(t, \\chi)/t\\rvert \\le \\psi(X) =: M_X < \\infty$と有界であるから、任意の$1 \\le x_1 \\le x_2 \\le X$に対して$\\lvert S(x_2, \\chi) - S(x_1, \\chi)\\rvert = \\bigl\\lvert\\int_{x_1}^{x_2}\\frac{\\psi(t, \\chi)}{t}\\,dt\\bigr\\rvert \\le M_X(x_2 - x_1)$が成り立つ。ゆえに関数$x \\mapsto S(x, \\chi)$は$[1, \\infty)$全体で連続である。また素数冪でない点$x > 1$では、近傍$(x - \\delta, x + \\delta) \\subset (1, \\infty)$に素数冪が含まれないように$\\delta > 0$をとるとその近傍上で$\\psi(t, \\chi) = \\psi(x, \\chi)$が定数となるから、$S(x, \\chi)$は$x$で微分可能で$S'(x, \\chi) = \\frac{\\psi(x, \\chi)}{x}$となる。

   次に素数冪の点$x_0 = p^k$（$p \\in \\mathcal{P},\\ k \\in \\mathbb{N}$）を考える。十分小さい$\\delta > 0$（たとえば$(x_0 - \\delta, x_0 + \\delta) \\subset (1, \\infty)$に$x_0$以外の素数冪が入らない範囲）をとると、$t \\in (x_0 - \\delta, x_0)$では$\\psi(t, \\chi) = \\psi(x_0-, \\chi)$が一定、$t \\in [x_0, x_0 + \\delta)$では$\\psi(t, \\chi) = \\psi(x_0, \\chi) = \\psi(x_0-, \\chi) + \\Lambda(x_0)\\chi(x_0)$が一定である。したがって$0 < h < \\delta$に対して

   $$
   \\begin{aligned}
   \\frac{S(x_0 + h, \\chi) - S(x_0, \\chi)}{h}
   &= \\frac{1}{h}\\int_{x_0}^{x_0 + h}\\frac{\\psi(x_0, \\chi)}{t}\\,dt \\\\
   &= \\psi(x_0, \\chi)\\,\\frac{\\log(1 + h/x_0)}{h}
   \\xrightarrow{h \\to +0} \\frac{\\psi(x_0, \\chi)}{x_0}, \\\\
   \\frac{S(x_0, \\chi) - S(x_0 - h, \\chi)}{h}
   &= \\frac{1}{h}\\int_{x_0 - h}^{x_0}\\frac{\\psi(x_0-, \\chi)}{t}\\,dt \\\\
   &= \\psi(x_0-, \\chi)\\,\\frac{-\\log(1 - h/x_0)}{h}
   \\xrightarrow{h \\to +0} \\frac{\\psi(x_0-, \\chi)}{x_0}
   \\end{aligned}
   $$

   となる。よって$x_0 = p^k$における右側微分係数と左側微分係数の差は

   $$
   S'_+(x_0, \\chi) - S'_-(x_0, \\chi)
   = \\frac{\\Lambda(x_0)\\chi(x_0)}{x_0}
   = \\frac{(\\log p)\\chi(p^k)}{p^k}
   $$

   である。したがって次のように分かれる：
   - **$p \\nmid q$のとき**：$\\lvert\\chi(x_0)\\rvert = 1 \\ne 0$ゆえ左右の微分係数は$\\frac{(\\log p)\\chi(p^k)}{p^k} \\ne 0$だけ食い違い、$S(x, \\chi)$は$x_0$で微分可能ではなく折れ目をもつ（積分で階段を連続関数へ平滑化しても、素数冪の位置に角が残る）。
   - **$p \\mid q$のとき**：$\\chi(x_0) = \\chi(p^k) = 0$ゆえ$\\psi(x, \\chi)$自身に$x_0$での跳びがなく、左右の微分係数は$\\frac{\\psi(x_0, \\chi)}{x_0}$で一致して$S(x, \\chi)$は$x_0$でも微分可能である。

   なお、この積分で跳びを連続関数へ平滑化したことが、逆メリン積分の$\\frac{1}{s}$から$\\frac{1}{s^2}$への改善に対応している。$\\blacksquare$
:::

---

<a id="exr-89-2"></a>
### 問題 89.2（計算・証明｜★★☆）
<!--ref:least-nonresidue-primality#def-89-2|第{n}章 §{n}.3 定義 {n}.2-->[第89章 §89.3 定義 89.2](../chapters/ch89-conductor-uniformity-and-primality-witnesses.md#def-89-2)<!--/ref-->および<!--ref:least-nonresidue-primality#lem-89-2|補題 {n}.2-->[補題 89.2](../chapters/ch89-conductor-uniformity-and-primality-witnesses.md#lem-89-2)<!--/ref-->の最小平方非剰余$n_p$について、次の各問に答えよ。

1. 奇素数$p = 23$および$p = 41$に対して、<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->（第$2$補充法則と平方剰余の相互法則）を用いて最小平方非剰余がそれぞれ$n_{23} = 5$および$n_{41} = 3$であることを決定せよ（参考として$23$と$41$を法とする平方もそれぞれ挙げて照合せよ）。さらに手計算の不等式$e < \\frac{11}{4}$を用いて$n_{23} < (\\log 23)^2$および$n_{41} < (\\log 41)^2$が成り立つことを確かめよ。
2. 奇素数$p \\ge 5$を法$24$の既約剰余類$p \\bmod 24 \\in \\{1, 5, 7, 11, 13, 17, 19, 23\\}$によって分類し、次を証明せよ：
   - $p \\equiv 5, 11, 13, 19 \\pmod{24}$のとき$n_p = 2$、
   - $p \\equiv 7, 17 \\pmod{24}$のとき$n_p = 3$、
   - $p \\equiv 1, 23 \\pmod{24}$のとき$n_p \\ge 5$。
   この分類から、$n_p \\ge 5$となる最小の奇素数が$p = 23$であることも示せ。

::: details ヒント
1. 最小平方非剰余は必ず素数であるため$2, 3, 5$の順にルジャンドル記号を調べ、$\\log p > 3$を示すには$(11/4)^3$と$23$を比べます。
2. <!--ref:least-nonresidue-primality#lem-89-2|第{n}章 補題 {n}.2-->[第89章 補題 89.2](../chapters/ch89-conductor-uniformity-and-primality-witnesses.md#lem-89-2)<!--/ref-->より$n_p = 2$は$\\left(\\frac{2}{p}\\right) = -1$、$n_p = 3$は$\\left(\\frac{2}{p}\\right) = +1$かつ$\\left(\\frac{3}{p}\\right) = -1$に対応するため、第$2$補充法則（法$8$）と相互法則（法$3$と法$4$、すなわち法$12$）を中国剰余で法$24$へまとめます。
:::

::: details 解答
1. **$\\boldsymbol{p = 23}$の最小平方非剰余**：$n_{23}$は<!--ref:least-nonresidue-primality#lem-89-2|第{n}章 補題 {n}.2-->[第89章 補題 89.2](../chapters/ch89-conductor-uniformity-and-primality-witnesses.md#lem-89-2)<!--/ref-->より素数なので、素数$2, 3, 5$を順に調べる。$23 \\equiv 7 \\pmod 8$より<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref--> (2)から$\\left(\\frac{2}{23}\\right) = +1$である（実際$5^2 = 25 \\equiv 2 \\pmod{23}$）。$23 \\equiv 3 \\pmod 4$ゆえ同定理(3)より

   $$
   \\left(\\frac{3}{23}\\right) = -\\left(\\frac{23}{3}\\right) = -\\left(\\frac{2}{3}\\right) = -(-1) = +1
   $$

   である（実際$7^2 = 49 \\equiv 3 \\pmod{23}$；合成数$4 = 2^2$も当然$\\left(\\frac{4}{23}\\right) = +1$）。一方$5 \\equiv 1 \\pmod 4$ゆえ

   $$
   \\left(\\frac{5}{23}\\right) = \\left(\\frac{23}{5}\\right) = \\left(\\frac{3}{5}\\right) = -1
   $$

   （$\\bmod\\,5$の平方剰余は$1, 4$のみ）となり、$n_{23} = 5$が確定する。

   **$\\boldsymbol{p = 41}$の最小平方非剰余**：$41 \\equiv 1 \\pmod 8$より$\\left(\\frac{2}{41}\\right) = +1$（実際$17^2 = 289 = 7 \\cdot 41 + 2 \\equiv 2 \\pmod{41}$）であり、$41 \\equiv 1 \\pmod 4$より

   $$
   \\left(\\frac{3}{41}\\right) = \\left(\\frac{41}{3}\\right) = \\left(\\frac{2}{3}\\right) = -1
   $$

   となるため、$n_{41} = 3$である。

   **$(\\log p)^2$との比較**：ネイピア数$e = \\sum_{k=0}^\\infty \\frac{1}{k!}$の級数を$k \\ge 4$で等比級数により抑えると

   $$
   \\begin{aligned}
   e
   &< 1 + 1 + \\frac{1}{2} + \\frac{1}{6} + \\frac{1}{24}\\sum_{m=0}^\\infty \\frac{1}{5^m} \\\\
   &= \\frac{8}{3} + \\frac{1}{24}\\cdot\\frac{5}{4}
   = \\frac{8}{3} + \\frac{5}{96}
   < \\frac{8}{3} + \\frac{1}{12} = \\frac{11}{4}
   \\end{aligned}
   $$

   となる。よって

   $$
   e^3 < \\left(\\frac{11}{4}\\right)^3 = \\frac{1331}{64} < \\frac{1344}{64} = 21 < 23 < 41
   $$

   であるから$\\log 41 > \\log 23 > 3$、すなわち$(\\log 41)^2 > (\\log 23)^2 > 9$が従う。したがって$n_{23} = 5 < 9 < (\\log 23)^2$および$n_{41} = 3 < 9 < (\\log 41)^2$が確かめられた。

2. $p \\ge 5$の奇素数は$2, 3$と互いに素ゆえ、$p \\bmod 24$は$\\{1, 5, 7, 11, 13, 17, 19, 23\\}$の$8$通りのいずれかに属する。<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref--> (2)より

   $$
   \\begin{aligned}
   \\left(\\frac{2}{p}\\right) = +1 &\\iff p \\equiv 1, 7 \\pmod 8, \\\\
   \\left(\\frac{2}{p}\\right) = -1 &\\iff p \\equiv 3, 5 \\pmod 8
   \\end{aligned}
   $$

   である。法$24$の$8$類を法$8$へ落とすと、$p \\equiv 5, 11, 13, 19 \\pmod{24}$はそれぞれ$p \\equiv 5, 3, 5, 3 \\pmod 8$となるため$\\left(\\frac{2}{p}\\right) = -1$、すなわち$n_p = 2$となる。

   残る$p \\equiv 1, 7, 17, 23 \\pmod{24}$は$p \\equiv 1, 7 \\pmod 8$ゆえすべて$\\left(\\frac{2}{p}\\right) = +1$（$n_p \\ge 3$）である。そこで$\\left(\\frac{3}{p}\\right)$を相互法則で計算すると、$\\left(\\frac{3}{p}\\right) = (-1)^{(p - 1)/2}\\left(\\frac{p}{3}\\right)$である。$p \\equiv 1 \\pmod 3$と$p \\equiv 2 \\pmod 3$、および$p \\equiv 1 \\pmod 4$と$p \\equiv 3 \\pmod 4$を組み合わせると、$\\left(\\frac{3}{p}\\right) = +1 \\iff p \\equiv 1, 11 \\pmod{12}$、$\\left(\\frac{3}{p}\\right) = -1 \\iff p \\equiv 5, 7 \\pmod{12}$となる。

   これを上の$4$類$p \\equiv 1, 7, 17, 23 \\pmod{24}$と突き合わせると：
   - $p \\equiv 7, 17 \\pmod{24}$は法$12$で$7, 5 \\pmod{12}$ゆえ$\\left(\\frac{3}{p}\\right) = -1$となり、$n_p = 3$である。
   - $p \\equiv 1, 23 \\pmod{24}$は法$12$で$1, 11 \\pmod{12}$ゆえ$\\left(\\frac{3}{p}\\right) = +1$、さらに$\\left(\\frac{4}{p}\\right) = \\left(\\frac{2}{p}\\right)^2 = +1$となるため$n_p \\ge 5$である。

   最後に、分類から除いた$p = 3$では$\\left(\\frac{2}{3}\\right) = -1$ゆえ$n_3 = 2 < 5$であり、$p \\ge 5$で$p \\equiv 1, 23 \\pmod{24}$の条件を満たす自然数を小さい順に挙げると、$1$は素数でなく、最小の奇素数は$p = 23$である。小問(1)より$n_{23} = 5$であるため、すべての奇素数の中で$n_p \\ge 5$となる最小のものは$p = 23$である。$\\blacksquare$
:::

---

<a id="exr-89-3"></a>
### 問題 89.3（計算・反例｜★★★）
<!--ref:least-nonresidue-primality#def-89-3|第{n}章 §{n}.4 定義 {n}.3-->[第89章 §89.4 定義 89.3](../chapters/ch89-conductor-uniformity-and-primality-witnesses.md#def-89-3)<!--/ref-->の強い素数判定および<!--ref:least-nonresidue-primality#thm-89-3|定理 {n}.3-->[定理 89.3](../chapters/ch89-conductor-uniformity-and-primality-witnesses.md#thm-89-3)<!--/ref-->について、次の各問に答えよ。

1. $n = 2047 = 23 \\cdot 89$（$s = 1,\\ d = 1023$）に対し、法$23$と法$89$の合同計算と中国剰余定理を用いて$2^{1023} \\equiv 1 \\pmod{2047}$、$3^{1023} \\equiv 1565 \\pmod{2047}$、および$3^{2046} \\equiv 1013 \\pmod{2047}$を手計算で導け。またカーマイケル数$n = 561 = 3 \\cdot 11 \\cdot 17$（$s = 4,\\ d = 35$）において底$a = 2$の$2$乗列$\\bigl(2^{35}, 2^{70}, 2^{140}, 2^{280}, 2^{560}\\bigr) \\bmod 561$が$(263, 166, 67, 1, 1)$となることを確かめ、なぜフェルマーの合同式$2^{560} \\equiv 1 \\pmod{561}$が成り立ちながら強いテストでは$a = 2$が証人となるかを説明せよ。
2. 平方因子をもつ奇合成数$n = 121 = 11^2$（$121 - 1 = 2^3 \\cdot 15$）に対し、底$a = 3$および$a = 118 \\equiv -3 \\pmod{121}$が$n = 121$の強いテストを通過することを示し、合成数であっても少数の選んだ底（たとえば$3$や$-3$）で強いテストを通過するだけでは素数と判定できないことを確認せよ。次に底$a = 2$が$121$の証人となることを示し、さらに<!--ref:least-nonresidue-primality#thm-89-3|第{n}章 定理 {n}.3-->[第89章 定理 89.3](../chapters/ch89-conductor-uniformity-and-primality-witnesses.md#thm-89-3)<!--/ref--> (2)の場合①で構成した元$b := 1 + \\frac{121}{11} = 12$が実際に$12^{120} \\not\\equiv 1 \\pmod{121}$を満たすことを二項展開で検算せよ。

::: details ヒント
1. $2047$では底$a = 2$も法$23$・法$89$で$2^{11} \\equiv 1$を確かめてからCRTでまとめ、底$a = 3$では$1023 = 22 \\cdot 46 + 11 = 88 \\cdot 11 + 55$を用います。$561$では$2^{35}$を法$3, 11, 17$ごとに計算して$263$と照合し、順次$2$乗します。
2. $3^5 = 243 \\equiv 1 \\pmod{121}$と$118 \\equiv -3 \\pmod{121}$（$15$は奇数）を使います。底$a = 2$では$2^5 = 32$の$3$乗を法$121$で計算して$15, 30, 60, 120$乗の列を追い、$b = 1 + 11$では$11^2 = 121 \\equiv 0 \\pmod{121}$に注意します。
:::

::: details 解答
1. **$n = 2047 = 23 \\cdot 89$の計算**：底$a = 2$では法$23$で$2^5 = 32 \\equiv 9,\\ 2^{10} \\equiv 81 \\equiv 12,\\ 2^{11} \\equiv 24 \\equiv 1 \\pmod{23}$、法$89$で$2^6 = 64 \\equiv -25,\\ 2^5 = 32$より$2^{11} \\equiv -800 = -9 \\cdot 89 + 1 \\equiv 1 \\pmod{89}$が成り立つ。中国剰余定理により$x \\equiv 1 \\pmod{23}$かつ$x \\equiv 1 \\pmod{89}$の解は一意で$2^{11} \\equiv 1 \\pmod{2047}$となるから、$1023 = 11 \\cdot 93$ゆえ$2^{1023} = (2^{11})^{93} \\equiv 1 \\pmod{2047}$となって通過する。

   底$a = 3$では法$23$と法$89$に分ける。法$23$ではフェルマーの小定理$3^{22} \\equiv 1 \\pmod{23}$と$1023 = 22 \\cdot 46 + 11$より$3^{1023} \\equiv 3^{11} \\pmod{23}$である。$3^3 = 27 \\equiv 4,\\ 3^6 \\equiv 16 \\equiv -7,\\ 3^9 \\equiv -28 \\equiv -5$より$3^{11} \\equiv (-5)\\cdot 9 = -45 \\equiv 1 \\pmod{23}$を得る。

   法$89$では$3^{88} \\equiv 1 \\pmod{89}$と$1023 = 88 \\cdot 11 + 55$より$3^{1023} \\equiv 3^{55} \\pmod{89}$である。第$1$に<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref--> (3)から$3^{44} \\equiv \\left(\\frac{3}{89}\\right) = \\left(\\frac{89}{3}\\right) = \\left(\\frac{2}{3}\\right) = -1 \\pmod{89}$である。第$2$に$3^4 = 81 \\equiv -8,\\ 3^5 \\equiv -24,\\ 3^6 \\equiv -72 \\equiv 17 \\pmod{89}$より$3^{11} \\equiv (-24)\\cdot 17 = -408 = -5 \\cdot 89 + 37 \\equiv 37 \\pmod{89}$となるから、$3^{55} = 3^{44}\\cdot 3^{11} \\equiv -37 \\equiv 52 \\pmod{89}$を得る。

   連立合同式$x \\equiv 1 \\pmod{23},\\ x \\equiv 52 \\pmod{89}$を解く。$x = 1 + 23k$と置いて$23k \\equiv 51 \\pmod{89}$を解くと、$23 \\cdot 31 = 713 = 8 \\cdot 89 + 1 \\equiv 1 \\pmod{89}$より$k \\equiv 51 \\cdot 31 = 1581 = 17 \\cdot 89 + 68 \\equiv 68 \\pmod{89}$、よって$x = 1 + 23 \\cdot 68 = 1565 \\pmod{2047}$となる。次に$3^{2046} = (3^{1023})^2 \\equiv 1565^2 \\pmod{2047}$は、法$23$で$1^2 \\equiv 1 \\pmod{23}$、法$89$で$52^2 = 2704 = 30 \\cdot 89 + 34 \\equiv 34 \\pmod{89}$を満たす。$y = 1 + 23m \\equiv 34 \\pmod{89}$より$m \\equiv 33 \\cdot 31 = 1023 = 11 \\cdot 89 + 44 \\equiv 44 \\pmod{89}$となり、$y = 1 + 23 \\cdot 44 = 1013 \\pmod{2047}$を得る。$1565 \\not\\equiv \\pm 1 \\pmod{2047}$（$s = 1$ゆえ$j = 0$の項のみ）により、$a = 3$は証人である。

   **$n = 561 = 3 \\cdot 11 \\cdot 17$の計算**：$2^{35}$を法$3, 11, 17$ごとに求める。法$3$では$2^{35} \\equiv (-1)^{35} = -1 \\equiv 2 \\pmod 3$、法$11$では$2^{10} \\equiv 1$より$2^{35} \\equiv 2^5 = 32 \\equiv 10 \\equiv -1 \\pmod{11}$、法$17$では$2^4 = 16 \\equiv -1,\\ 2^8 \\equiv 1$より$2^{35} \\equiv 2^3 = 8 \\pmod{17}$である。$263 = 87 \\cdot 3 + 2 = 23 \\cdot 11 + 10 = 15 \\cdot 17 + 8$ゆえ中国剰余定理から$2^{35} \\equiv 263 \\pmod{561}$が確定する。

   続けて各成分を$2$乗すると、法$3$と法$11$では$2^{70} \\equiv (-1)^2 = 1$となって以降ずっと$1$が続き、法$17$では$8^2 = 64 \\equiv 13 \\pmod{17}$（$166 \\equiv 1 \\pmod 3,\\ 166 \\equiv 1 \\pmod{11},\\ 166 \\equiv 13 \\pmod{17}$より$2^{70} \\equiv 166$）、次に$13^2 \\equiv (-4)^2 = 16 \\equiv -1 \\pmod{17}$（$67 \\equiv 1 \\pmod 3,\\ 67 \\equiv 1 \\pmod{11},\\ 67 \\equiv -1 \\pmod{17}$より$2^{140} \\equiv 67$）、さらに$(-1)^2 = 1 \\pmod{17}$から$2^{280} \\equiv 1 \\pmod{561}$（$67^2 = 4489 = 8 \\cdot 561 + 1$）、最後に$2^{560} \\equiv 1 \\pmod{561}$となる。こうして二乗列$(263, 166, 67, 1, 1)$が得られ、$2^{35} \\not\\equiv 1 \\pmod{561}$かつ$2^{35}, 2^{70}, 2^{140}, 2^{280}$のいずれにも$-1 \\equiv 560 \\pmod{561}$が現れないため、$a = 2$は強いテストにおける$561$の証人となる（法$3, 11$の成分が先に$1$へ落ち、法$17$の成分だけが$-1$になった瞬間に、$67 \\not\\equiv -1 \\pmod{561}$という非自明な$1$の平方根が生まれている）。

2. **$n = 121 = 11^2$の検算**：$121 - 1 = 120 = 2^3 \\cdot 15$（$s = 3,\\ d = 15$）である。底$a = 3$については$\\gcd(3, 121) = 1$であり、$3^5 = 243 = 2 \\cdot 121 + 1 \\equiv 1 \\pmod{121}$より$3^{15} = (3^5)^3 \\equiv 1 \\pmod{121}$となるため、底$a = 3$の強いテストを通過する。さらに$a = 118 \\equiv -3 \\pmod{121}$についても$\\gcd(118, 121) = 1$かつ$d = 15$は奇数ゆえ$118^{15} \\equiv (-3)^{15} = -(3^{15}) \\equiv -1 \\pmod{121}$（$j = 0$）となり、やはり強いテストを通過する。この例は、奇合成数$121$でさえ底$3$や$-3$の強いテストを通過してしまうこと、すなわち固定した少数の底を通過しただけでは素数と結論できないことを示している（一方で底$2$を調べればすぐ次で見る通り合成数と判別される）。

   一方底$a = 2$では$2^5 = 32$、$32^2 = 1024 = 8 \\cdot 121 + 56 \\equiv 56 \\pmod{121}$より$2^{15} \\equiv 56 \\cdot 32 = 1792 = 14 \\cdot 121 + 98 \\equiv 98 \\equiv -23 \\pmod{121}$となる。続けて$2$乗すると、

   $$
   \\begin{aligned}
   2^{30} &\\equiv (-23)^2 = 529 = 4 \\cdot 121 + 45 \\equiv 45 \\pmod{121}, \\\\
   2^{60} &\\equiv 45^2 = 2025 = 16 \\cdot 121 + 89 \\equiv 89 \\equiv -32 \\pmod{121}
   \\end{aligned}
   $$

   となり、$2^{15} \\equiv 98 \\not\\equiv 1$かつ$\\{2^{15}, 2^{30}, 2^{60}\\} \\bmod 121 = \\{98, 45, 89\\}$に$-1 \\equiv 120$が含まれない（さらに$2^{120} \\equiv (-32)^2 = 1024 \\equiv 56 \\not\\equiv 1 \\pmod{121}$）ため、$a = 2$は証人である。

   最後に<!--ref:least-nonresidue-primality#thm-89-3|第{n}章 定理 {n}.3-->[第89章 定理 89.3](../chapters/ch89-conductor-uniformity-and-primality-witnesses.md#thm-89-3)<!--/ref--> (2)の場合①の元$b = 1 + 11 = 12$については、$11^2 = 121 \\equiv 0 \\pmod{121}$ゆえ二項展開の$k \\ge 2$の項がすべて消えて

   $$
   12^{120} = (1 + 11)^{120} \\equiv 1 + 120 \\cdot 11 \\equiv 1 - 11 = -10 \\equiv 111 \\not\\equiv 1 \\pmod{121}
   $$

   となり、実際に$H = \\{u \\in U_{121} : u^{120} = \\overline{1}\\}$の外に出ることが確かめられる。$\\blacksquare$
:::

---

<a id="exr-89-4"></a>
### 問題 89.4（証明・計算｜★★★）
<!--ref:least-nonresidue-primality#sec-89-5|第{n}章 §{n}.5-->[第89章 §89.5](../chapters/ch89-conductor-uniformity-and-primality-witnesses.md#sec-89-5)<!--/ref-->の有限範囲の検算とビット計算量について、次の各問に答えよ。

1. $e < \\frac{11}{4}$と級数$e^{7/10} = \\sum_{k=0}^\\infty \\frac{(7/10)^k}{k!}$の部分和を用いて、$(\\log 9)^2 > 4$および$2(\\log 2)^2 < 1$を手計算で証明せよ。さらに奇数$n \\ge 9$の$2$進ビット長を$L := \\lfloor\\log_2 n\\rfloor + 1$とするとき、$(\\log n)^2 < L^2$が成り立つこと、および底$2 \\le a \\le B(n) := \\min(n - 1, L^2)$までの強い素数判定が合計$O(L^5)$ビット演算で実行できる根拠を示せ。
2. 有限区間$9 \\le n < 3000$の奇合成数に対して底$a = 2$および$a = 3$の強いテストを実行し、奇合成数の総数・底$2$を通過する奇合成数・底$2, 3$をともに通過する奇合成数を確かめる、外部依存なしの短いPythonコードを書け（奇数走査・試し割り・互除法・繰り返し二乗法\`mod_pow\`・二乗列判定をすべて自前で実装すること）。またその出力結果と[\`[LLS16]\`](../references/bibliography.md#bib-lls16) Theorem 1.1 (2)を組み合わせたとき、理論と有限計算の役割がどのように分かれるかを説明せよ。

::: details ヒント
1. $e < 11/4 < 3$を$2$乗して$9$と比べ、また$e^{7/10}$の最初の$4$項和が$\\frac{12013}{6000} > 2$であることを使います。ビット長では$n < 2^L$の対数から$\\log n < L\\log 2$を導きます。
2. 繰り返し二乗法では指数$d$の最下位ビット\`d & 1\`を見て掛け合わせ、\`base = (base * base) % n\`と\`d >>= 1\`を繰り返します。得られた\`mod_pow(a, d, n)\`から$2$乗を最大$s - 1$回繰り返して$1$と$n - 1$の出現を調べ、区間$[9, 2999]$の奇数を順に走査します。
:::

::: details 解答
1. **$(\\log 9)^2 > 4$と$2(\\log 2)^2 < 1$の証明**：<!--ex:least-nonresidue-primality#exr-89-2|問題 {n}.2-->[問題 89.2](#exr-89-2)<!--/ex--> (1)で示した$e < \\frac{11}{4}$より、$e^2 < \\left(\\frac{11}{4}\\right)^2 = \\frac{121}{16} < \\frac{128}{16} = 8 < 9$となるから、両辺の自然対数をとって$\\log 9 > 2$、よって$(\\log 9)^2 > 4$である。

   次に指数関数の級数から$k \\ge 4$の正項を落とすと、

   $$
   \\begin{aligned}
   e^{7/10}
   &> 1 + \\frac{7}{10} + \\frac{1}{2}\\left(\\frac{7}{10}\\right)^2 + \\frac{1}{6}\\left(\\frac{7}{10}\\right)^3 \\\\
   &= 1 + \\frac{7}{10} + \\frac{49}{200} + \\frac{343}{6000} \\\\
   &= \\frac{6000 + 4200 + 1470 + 343}{6000}
   = \\frac{12013}{6000} > 2
   \\end{aligned}
   $$

   となるため$\\log 2 < \\frac{7}{10}$であり、$2(\\log 2)^2 < 2\\cdot\\frac{49}{100} = \\frac{98}{100} < 1$が従う。

   **$(\\log n)^2 < L^2$とビット計算量**：ビット長$L = \\lfloor\\log_2 n\\rfloor + 1$の定義から$\\log_2 n < L$すなわち$\\log n < L\\log 2$が成り立つ。したがって

   $$
   (\\log n)^2 < 2(\\log n)^2 < 2(\\log 2)^2 L^2 < L^2
   $$

   となる。奇数$n \\ge 9$では$n - 1 = 2^s d$の分解が下位の連続する$0$の個数$s < L$を数えてまとめてずらすことで$O(L)$ビット演算、各底$a \\in \\{2, \\dots, B(n)\\}$に対する$\\gcd(a, n)$が除算$2$回ごとに大きい方の数が半分未満に減る高々$2L$回の除算（各除算$O(L^2)$ビット演算）で$O(L^3)$ビット演算、繰り返し二乗による$a^d \\bmod n$（中間積は$2L$ビット以内に収まり、乗算と剰余計算を$1$組として高々$2L$組、各組$O(L^2)$ビット演算）と続く$s - 1 < L$回の$2$乗列（各回も乗算と剰余計算の$1$組で$O(L^2)$ビット演算）が合わせて$O(L^3)$ビット演算である。底の個数$B(n) - 1 < L^2$を掛けて全体の時間計算量は$O(L^5)$ビット演算になる。

2. **再現可能なPythonコード**：外部ライブラリを用いず、奇数走査・試し割り・互除法・繰り返し二乗・強いテストの$2$乗列を直接実装したコードは次の通りである。

   \`\`\`python
   def is_prime_trial(n: int) -> bool:
       if n < 2:
           return False
       if n == 2:
           return True
       if n % 2 == 0:
           return False
       d = 3
       while d * d <= n:
           if n % d == 0:
               return False
           d += 2
       return True

   def gcd(a: int, b: int) -> int:
       while b != 0:
           a, b = b, a % b
       return a

   def mod_pow(base: int, exp: int, mod: int) -> int:
       res = 1
       b = base % mod
       e = exp
       while e > 0:
           if e & 1:
               res = (res * b) % mod
           b = (b * b) % mod
           e >>= 1
       return res

   def passes_strong_test(n: int, a: int) -> bool:
       if gcd(a, n) > 1:
           return False
       d = n - 1
       s = 0
       while d % 2 == 0:
           d //= 2
           s += 1
       x = mod_pow(a, d, n)
       if x == 1:
           return True
       for j in range(s):
           if x == n - 1:
               return True
           if j + 1 < s:
               x = (x * x) % n
       return False

   odd_composites = [n for n in range(9, 3000, 2) if not is_prime_trial(n)]
   pass_2 = [n for n in odd_composites if passes_strong_test(n, 2)]
   pass_2_3 = [n for n in pass_2 if passes_strong_test(n, 3)]

   print("count:", len(odd_composites))
   print("pass base 2:", pass_2)
   print("pass base 2 and 3:", pass_2_3)
   \`\`\`

   **出力結果と理論・有限計算の役割分担**：このコードを実行すると、\`count: 1070\`、\`pass base 2: [2047]\`、\`pass base 2 and 3: []\`が出力される。すなわち$9 \\le n < 3000$の$1070$個の奇合成数のうち、底$2$の強いテストを通過するのは$2047 = 23 \\cdot 89$のみであり、それも含めてすべて底$2$または底$3$がミラー型の証人となる（小問(1)より$(\\log n)^2 \\ge (\\log 9)^2 > 4 > 3$ゆえ証人は$(\\log n)^2$以下にある）。

   一方で[\`[LLS16]\`](../references/bibliography.md#bib-lls16) Theorem 1.1 (2)は、ディリクレGRHのもとで$(\\log n)^2$未満の素因数をもたない整数$n \\ge 3000$に対し、単元群$U_n$の任意の真部分群$H \\subsetneq U_n$の外に素数$\\ell \\le (\\log n)^2$が存在することを保証する解析的定理である（奇合成数$n \\ge 3000$に対して<!--ref:least-nonresidue-primality#thm-89-3|第{n}章 定理 {n}.3-->[第89章 定理 89.3](../chapters/ch89-conductor-uniformity-and-primality-witnesses.md#thm-89-3)<!--/ref--> (2)が与える通過集合$P_n$を含む真部分群$H \\subsetneq U_n$にとれば、$\\gcd(\\ell, n) > 1$なら直接証人、$\\gcd(\\ell, n) = 1$なら$H$の外にあるため証人となり、また$(\\log n)^2$未満に素因数$p \\mid n$がある場合は$\\gcd(p, n) = p > 1$より$p$自身が証人となる）。したがって両者の役割は明確に分かれており、奇合成数$n \\ge 3000$の無限領域を[\`[LLS16]\`](../references/bibliography.md#bib-lls16) Theorem 1.1 (2)と小素因数判定が担い、仮定$n \\ge 3000$から外れる有限領域$9 \\le n < 3000$をこの網羅計算が補うことで、両者を合わせて初めてすべての奇合成数$n \\ge 9$に対する係数$1$の上界$\\ell \\le (\\log n)^2$が完結する。$\\blacksquare$
:::
`,e={};export{e as figures,n as rawExerciseMarkdown,$ as rawMarkdown};
