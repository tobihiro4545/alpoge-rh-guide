const $=`# 第<!--chnum:unconditional-consequences-->87<!--/chnum-->章 算術級数の素数分布と平方根誤差——局所零点評価からペロン積分・直交分解へ

$20$以下の奇素数を$4$で割った余りで分けると、$4k + 1$型は$3$個、$4k + 3$型は$4$個である一方、素数冪に重み$\\Lambda(n)$を付けたチェビシェフ和では、$4k + 1$型に平方数$9 = 3^2 \\equiv 1 \\pmod 4$の寄与$\\log 3$が加わる。集計の上限を$x = 100000$まで広げると、素数の個数は$4k + 1$型が$4783$個、$4k + 3$型が$4808$個と後者が多い一方、$\\Lambda(n)$による重み付き和は約$50071.5130$と約$49968.9607$になり、大小が入れ替わる。

<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->では、**ルーク・サーナウ**（Luke Sernau）[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の$4$種の外部入力を受け入れた本書での帰結として、リーマンゼータ関数$\\zeta(s)$のRHとディリクレ$L$関数$L(s, \\chi)$のGRHを導いた。また直前の<!--ref:verification-stages#sec-86-4|第{n}章 §{n}.4-->[第86章 §86.4](./ch86-verification-stages.md#sec-86-4)<!--/ref-->では、公式カーネルと独立検査器による形式検証を、人間による数学的検証、学術誌の査読、CMIの正式認定と区別して整理した。同節では**ローウェル・シェーンフェルト**（Lowell Schoenfeld）の条件付き評価（式(86.3)）も確認し、<!--ex:verification-stages#exr-86-3|問題 {n}.3-->[問題 86.3](../exercises/ex86.md#exr-86-3)<!--/ex-->でも$x = 100$を<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->の枠組みと照らし合わせたが、RHから得られるその量的な評価の対象は素数冪の寄与を含む法$1$の$\\psi(x)$、すなわち余りで分ける前の全体の和にとどまる。全体の和に対する評価だけでは、余りの組ごとの主項からのずれが互いに打ち消し合う可能性を排除できないため、各組の個別の精度までは分からない。

これに対し、$\\gcd(a, q) = 1$を満たす**固定した法$q$の算術級数**$p \\equiv a \\pmod q$については、<!--ref:primes-in-progressions#thm-47-1|第{n}章 §{n}.1 定理 {n}.1-->[第47章 §47.1 定理 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref-->において実数極限$s \\to 1+$から素数が無限に存在すること、ならびに素数逆数和の発散とディリクレ密度$\\frac{1}{\\varphi(q)}$という定性的な結論を無条件で得ている。

ここからの第XVII部では、このRHとGRHをもとに量的な問いへ踏み込む。冒頭で見た$9 = 3^2$のような高次素数冪も含めて数える$\\psi(x; q, a)$と、素数だけを追う$\\vartheta(x; q, a), \\pi(x; q, a)$は、上限$x$に対して主項$\\frac{x}{\\varphi(q)}$や$\\frac{\\operatorname{Li}(x)}{\\varphi(q)}$からどれだけずれるのだろうか。本章では、これらの計数関数が主項の周りで**平方根規模の誤差**にまで定量的に縛られることを自分の手で導出する。

既存の直交関係（<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->）だけでは$\\psi(x; q, a)$を指標ごとの和$\\psi(x, \\chi)$へ分解するところで止まるため、各非主指標$\\chi \\ne \\chi_0 \\bmod q$に対して$L(s, \\chi)$の$\\operatorname{Re}(s) > 0$における零点位置（<!--ref:unconditional-consequences#sec-87-1|§{n}.1-->[§87.1](#sec-87-1)<!--/ref-->）、法$q$に一様な局所零点密度と対数微分の部分分数表示（<!--ref:unconditional-consequences#sec-87-2|§{n}.2-->[§87.2](#sec-87-2)<!--/ref-->）、および打ち切りペロン積分による平方根誤差（<!--ref:unconditional-consequences#sec-87-3|§{n}.3-->[§87.3](#sec-87-3)<!--/ref-->）を順に積み上げる。最後に固定法での平方根誤差定理を$\\psi, \\vartheta, \\pi$の$3$つすべてで閉じ、誤差の評価が法$q$に対してどの程度の大きさまで実用になるのかを見定める（<!--ref:unconditional-consequences#sec-87-4|§{n}.4-->[§87.4](#sec-87-4)<!--/ref-->）。

---

<a id="sec-87-1"></a>
## §87.1 算術級数の計数関数とディリクレ$L$関数の零点位置

::: prereq
### リーマン予想と素数誤差の同値性 | <!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->
$\\zeta(s)$に対するRHと$\\psi(x) = x + O\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$の同値性。

### ディリクレ指標と$\\operatorname{Re}(s) > 1$の無零点性・$\\operatorname{Re}(s) > 0$への接続 | <!--ref:dirichlet-characters#def-44-2|第{n}章 §{n}.2 定義 {n}.2-->[第44章 §44.2 定義 44.2](./ch44-dirichlet-characters-and-l-functions.md#def-44-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-45-1|§{n}.2 定理 {n}.1-->[§45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->
法$q$のディリクレ指標の定義、$\\operatorname{Re}(s) > 1$上の$L(s, \\chi) \\ne 0$、および非主指標$L(s, \\chi)$の$\\operatorname{Re}(s) > 0$への正則接続と主指標$L(s, \\chi_0)$の$s = 1$における単純極。

### 閉半平面$\\operatorname{Re}(s) \\ge 1$の無零点性と零点分類・ディリクレGRH | <!--ref:l1-nonvanishing#prop-46-1|第{n}章 §{n}.3 命題 {n}.1-->[第46章 §46.3 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->・<!--ref:l1-nonvanishing#thm-46-2|§{n}.4 定理 {n}.2-->[§46.4 定理 46.2](./ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-2)<!--/ref-->・<!--ref:dirichlet-grh#prop-50-1|第{n}章 §{n}.1 命題 {n}.1-->[第50章 §50.1 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->・<!--ref:dirichlet-grh#def-50-1|§{n}.2 定義 {n}.1-->[§50.2 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-2|第{n}章 §{n}.3 定理 {n}.2-->[第81章 §81.3 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->
非主指標の$L(1, \\chi) \\ne 0$と$t \\ne 0$での$L(1 + it, \\chi) \\ne 0$による$\\operatorname{Re}(s) \\ge 1$の無零点性、一般の$L(s, \\chi)$の零点分類、およびすべての法に対するディリクレGRHと$\\zeta(s)$のRH。
:::

### 算術級数の計数関数と$x = 20$の手計算

まず、法$q$のディリクレ指標や算術級数に沿って素数と素数冪を数える関数を揃えておく。<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->の$\\operatorname{Li}(x) := \\int_2^x \\frac{dt}{\\log t}$（$x \\ge 2$）と表記を統一する。

<a id="def-87-1"></a>
> **定義 87.1（指標付きチェビシェフ関数と算術級数の素数計数関数）**
> 法$1$を含む正整数$q \\in \\mathbb{N}$、法$q$のディリクレ指標$\\chi \\bmod q$、整数$a \\in \\mathbb{Z}$、および実数$x \\ge 0$に対して、
>
> $$
> \\begin{aligned}
> \\psi(x, \\chi) &:= \\sum_{1 \\le n \\le x} \\chi(n)\\Lambda(n), \\\\
> \\psi(x; q, a) &:= \\sum_{\\substack{1 \\le n \\le x \\\\ n \\equiv a \\pmod q}} \\Lambda(n), \\\\
> \\vartheta(x; q, a) &:= \\sum_{\\substack{p \\le x \\\\ p \\equiv a \\pmod q}} \\log p, \\\\
> \\pi(x; q, a) &:= \\sum_{\\substack{p \\le x \\\\ p \\equiv a \\pmod q}} 1
> \\end{aligned}
> $$
>
> と定める（$x < 2$ではすべて$0$とする）。また$x \\ge 2$に対し$\\operatorname{Li}(x) := \\int_2^x \\frac{dt}{\\log t}$とおく。

$q = 4$と$x = 20$で値を手で確かめよう。$20$以下の奇素数で$4k + 1$型は$5, 13, 17$、$4k + 3$型は$3, 7, 11, 19$であるから、$\\pi(20; 4, 1) = 3$、$\\pi(20; 4, 3) = 4$、そして

$$
\\begin{aligned}
\\vartheta(20; 4, 1) &= \\log(5 \\cdot 13 \\cdot 17) = \\log 1105, \\\\
\\vartheta(20; 4, 3) &= \\log(3 \\cdot 7 \\cdot 11 \\cdot 19) = \\log 4389
\\end{aligned}
$$

となる。

一方、$20$以下の高次素数冪（$p^k,\\ k \\ge 2$）は$4, 8, 9, 16$であり、そのうち$2$の冪（$4, 8, 16$）は$4$と互いに素でないため既約剰余類から除かれる。残る高次素数冪は$9 = 3^2 \\equiv 1 \\pmod 4$だけであるため、

$$
\\begin{aligned}
\\psi(20; 4, 1) &= \\vartheta(20; 4, 1) + \\log 3 = \\log 3315, \\\\
\\psi(20; 4, 3) &= \\vartheta(20; 4, 3) = \\log 4389
\\end{aligned}
$$

と差がつく。$3 \\equiv 3 \\pmod 4$から$3^2 \\equiv 1 \\pmod 4$が生じるように、素数の平方が別の剰余類へ入り込む<!--mn:mn-87-1-->ことで$4k + 1$型の$\\psi$だけに$\\log 3$が加わる。このように$9 \\equiv 1 \\pmod 4$は生の重み$\\Lambda(n)$では$\\psi(20; 4, 1)$に$\\log 3$を加える一方、同じ$9$に<!--ref:quadratic-twist-reduction#sec-51-1|第{n}章 §{n}.1-->[第51章 §51.1](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-1)<!--/ref-->の小例$(d, q) = (7, 4)$のひねりを掛ければ$\\chi_{-7}(9) = 1$ゆえ$\\lambda(9) = 0$となる。同じ剰余類$n \\equiv 1 \\pmod 4$を扱っていても、どの重みを使うかが違うのである。

::: margin mn-87-1 | 高次素数冪と合同類の行き来 | 素数の平方が別の剰余類へ入り込む
$p \\equiv 3 \\pmod 4$であっても平方すると$p^2 \\equiv 1 \\pmod 4$へ移ります。そのため$\\psi(x; 4, 1)$には奇素数の平方$p^2 \\le x$の寄与が積み上がり、有限の$x$では$\\pi(x; 4, a)$と$\\psi(x; 4, a)$の大小が食い違う一因になります。
:::

法$4$の指標は主指標$\\chi_0$と実指標$\\chi_{-4}$（$\\chi_{-4}(1) = 1,\\ \\chi_{-4}(3) = -1$、偶数で$0$）のみであり、次のように分解される。

$$
\\begin{aligned}
\\psi(20, \\chi_0) &= \\psi(20; 4, 1) + \\psi(20; 4, 3) = \\psi(20) - 4\\log 2, \\\\
\\psi(20, \\chi_{-4}) &= \\psi(20; 4, 1) - \\psi(20; 4, 3) = \\log\\frac{3315}{4389}
\\end{aligned}
$$

この和に差を足し引きして半分にすれば、

$$
\\begin{aligned}
\\psi(20; 4, 1) &= \\frac{\\psi(20, \\chi_0) + \\psi(20, \\chi_{-4})}{2} = \\log 3315, \\\\
\\psi(20; 4, 3) &= \\frac{\\psi(20, \\chi_0) - \\psi(20, \\chi_{-4})}{2} = \\log 4389
\\end{aligned}
$$

と元の剰余類ごとの和へ戻る。一般の$x \\ge 2$でも$\\psi(x; 4, 1)$と$\\psi(x; 4, 3)$は$\\frac{1}{2}\\bigl(\\psi(x, \\chi_0) \\pm \\psi(x, \\chi_{-4})\\bigr)$と復元される。ここで$\\psi(x, \\chi_0) = \\psi(x) - \\lfloor\\log x/\\log 2\\rfloor\\log 2$であり、除かれる$2$の冪の寄与は高々$\\log x$すなわち$O(\\log x)$にすぎないため、主項$\\frac{x}{2}$はこの$\\psi(x, \\chi_0)$から出る。したがって焦点は、残る差$\\psi(x, \\chi_{-4})$（一般の法$q$では非主指標$\\chi \\ne \\chi_0$に対する$\\psi(x, \\chi)$）に、$L(s, \\chi)$の零点からどの大きさまで上界を出せるかという問いへ絞られる。

### 歴史的系譜と$\\operatorname{Re}(s) > 0$の零点位置

歴史を振り返ると、**ペーター・グスタフ・ディリクレ**（Peter Gustav Lejeune Dirichlet）は1837年の論文[\`[Dir1837]\`](../references/bibliography.md#bib-dir1837)で、現代の書き方でいう非主指標の$L(1, \\chi) \\ne 0$にあたる非消滅を用いて算術級数の素数の無限性を確立した。続く1896年に**ジャック・アダマール**（Jacques Hadamard）[\`[Had1896]\`](../references/bibliography.md#bib-had1896)と**シャルル＝ジャン・ド・ラ・ヴァレ・プーサン**（Charles-Jean de la Vallée Poussin）[\`[dlVP1896]\`](../references/bibliography.md#bib-dlvp1896)がすべての実数$t \\ne 0$に対する$\\zeta(1 + it) \\ne 0$から素数定理を証明し、さらにド・ラ・ヴァレ・プーサンは1899年の論文[\`[dlVP1899]\`](../references/bibliography.md#bib-dlvp1899)で無零点領域と誤差評価を定量的に精密化した。1901年には**ヘルゲ・フォン・コッホ**（Helge von Koch）[\`[Koc1901]\`](../references/bibliography.md#bib-koc1901)がRHのもとでの平方根誤差を導いた。

ここからは、どこまでが無条件の議論でどこから<!--ref:grh-rh-completion#thm-81-2|第{n}章 §{n}.3 定理 {n}.2-->[第81章 §81.3 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->（RHとディリクレGRH）を使うかを明示しながら、主指標$\\chi_0$の素数和の評価と非主指標の$\\operatorname{Re}(s) > 0$における零点位置を確認しよう。<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->で示した通り、主指標$L(s, \\chi_0)$が$s = 1$に単純極を持つのに対し、非主指標$L(s, \\chi)$（$\\chi \\ne \\chi_0$）は$s = 1$を含めて$\\operatorname{Re}(s) > 0$で正則である。さらに閉半平面$\\operatorname{Re}(s) \\ge 1$における非主指標$L(s, \\chi)$の無零点性（主指標では極$s = 1$を除いた$\\{\\operatorname{Re}(s) \\ge 1\\} \\setminus \\{1\\}$上の無零点性）は、関数等式を経由せず<!--ref:l1-nonvanishing#prop-46-1|第{n}章 §{n}.3 命題 {n}.1-->[第46章 §46.3 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref--> (2)と<!--ref:l1-nonvanishing#thm-46-2|§{n}.4 定理 {n}.2-->[§46.4 定理 46.2](./ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-2)<!--/ref--> (2)(3)ですでに非原始指標も含めて無条件に確立されている（全域接続後の零点分類は<!--ref:dirichlet-grh#prop-50-1|第{n}章 §{n}.1 命題 {n}.1-->[第50章 §50.1 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (2)にまとめられている）。

<a id="prop-87-1"></a>
> **命題 87.1（主指標の$\\psi(x, \\chi_0)$評価と非主指標の$\\operatorname{Re}(s) > 0$の零点位置）**
> 正整数$q \\in \\mathbb{N}$と法$q$のディリクレ指標$\\chi \\bmod q$に対し、<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとで次が成り立つ。
>
> 1. **主指標の誤差評価**
>    $\\omega(q)$を$q$の相異なる素因数の個数（とくに$\\omega(1) = 0$）とするとき、すべての実数$x \\ge 2$に対して$0 \\le \\psi(x) - \\psi(x, \\chi_0) \\le \\omega(q)\\log x$が成り立ち、絶対定数を暗黙定数として
>
>    $$
>    \\psi(x, \\chi_0) = x + O\\bigl(\\sqrt{x}(\\log x)^2\\bigr) + O\\bigl(\\omega(q)\\log x\\bigr)
>    $$
>
>    を得る。
> 2. **非主指標の無零点領域と$\\operatorname{Re}(s) > 0$の零点**
>    $\\chi \\ne \\chi_0$（非原始指標でもよい）とする。$L(s, \\chi)$は$\\operatorname{Re}(s) > 0$で正則であり、$\\operatorname{Re}(s) \\ge 1$上で零点を持たない。したがって$\\operatorname{Re}(s) > 0$における$L(s, \\chi)$の零点はすべて$\\rho = \\frac{1}{2} + i\\gamma$（$\\gamma \\in \\mathbb{R}$、$\\gamma = 0$を除外せず重複度込み）に限られる。

**証明.** **(1)** $\\chi_0(n)$は$\\gcd(n, q) = 1$で$1$、$\\gcd(n, q) > 1$で$0$であるから、$n = p^k \\le x$で$\\chi_0(n) = 0$となるのは$p \\mid q$かつ$1 \\le k \\le \\lfloor\\frac{\\log x}{\\log p}\\rfloor$のときに限られる（$q = 1$では空和$0 = \\omega(1)\\log x$）。したがって

$$
0 \\le \\psi(x) - \\psi(x, \\chi_0)
= \\sum_{\\substack{p \\mid q \\\\ p \\le x}} \\left\\lfloor\\frac{\\log x}{\\log p}\\right\\rfloor \\log p
\\le \\omega(q)\\log x
$$

が成り立つ。ここまでは無条件の等式である。最後に**ここで初めて**<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->（$\\zeta(s)$のRH）と<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->を用いると$\\psi(x) = x + O\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$であるから、差を引けば主張の式を得る。

**(2)** $\\chi \\ne \\chi_0 \\bmod q$（非原始指標でもよい）のとき、<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 §{n}.2 定理 {n}.1-->[第45章 §45.2 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)より$L(s, \\chi)$は$s = 1$を含めて$\\operatorname{Re}(s) > 0$で正則であり（$s = 1$に単純極を持つ主指標$L(s, \\chi_0)$とはここが異なる）、<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 §{n}.1 命題 {n}.1-->[第45章 §45.1 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (1)より$\\operatorname{Re}(s) > 1$では零点を持たない。境界$\\operatorname{Re}(s) = 1$上では、$t = 0$の実点$s = 1$の場合は<!--ref:l1-nonvanishing#prop-46-1|第{n}章 §{n}.3 命題 {n}.1-->[第46章 §46.3 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref--> (2)より$L(1, \\chi) \\ne 0$である。

また任意の$t \\in \\mathbb{R} \\setminus \\{0\\}$に対しては、$q \\in \\mathbb{N}$と法$q$の一般のディリクレ指標$\\chi \\bmod q$（原始・非原始を問わず、主指標も含む）を対象とする<!--ref:l1-nonvanishing#thm-46-2|第{n}章 §{n}.4 定理 {n}.2-->[第46章 §46.4 定理 46.2](./ch46-nonvanishing-of-dirichlet-l-at-one.md#thm-46-2)<!--/ref-->の仮定がそのまま満たされるため、同定理(2)より$L(1 + it, \\chi) \\ne 0$が成り立ち、上の$t = 0$の場合と合わせた同定理(3)の通り$L(s, \\chi)$は閉半平面$\\operatorname{Re}(s) \\ge 1$上で零点を持たない。<!--ch:l1-nonvanishing-->[第46章](./ch46-nonvanishing-of-dirichlet-l-at-one.md)<!--/ch-->での矛盾の要点だけを思い出しておくと、$t \\ne 0$では$\\chi^2 = \\chi_0$となる実指標であっても第$3$因子$L(s, \\chi^2)$の評価点$1 + 2it \\ne 1$が主指標の単純極$s = 1$から外れて$\\sigma \\to 1+$で有限値に収束する。そのため、もし$L(1 + it, \\chi) = 0$であったなら、$3$-$4$-$1$積不等式（同定理(1)）において$s = 1$の極の$3$乗の発散$O_q\\bigl((\\sigma - 1)^{-3}\\bigr)$を零点の$4$乗の減衰$O_{q, \\chi, t}\\bigl((\\sigma - 1)^4\\bigr)$が上回り、左辺の積が$\\sigma \\to 1+$で$0$へ収束して$1$以上であることに反するのであった。

以上により、**無条件に**$L(s, \\chi)$の$\\operatorname{Re}(s) > 0$の零点はすべて臨界帯$0 < \\operatorname{Re}(\\rho) < 1$に属する。**この最後の段階でのみ**<!--ref:grh-rh-completion#thm-81-2|第{n}章 §{n}.3 定理 {n}.2-->[第81章 §81.3 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->（<!--ref:dirichlet-grh#def-50-1|第{n}章 §{n}.2 定義 {n}.1-->[第50章 §50.2 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->の意味でのディリクレGRH）を用いることで、$\\rho = \\frac{1}{2} + i\\gamma$（$\\gamma \\in \\mathbb{R}$）に限られることが確定する。$\\blacksquare$

注意として、複素数値をとる非実指標$\\chi$では零点集合が実軸に関して上下対称（$\\gamma \\leftrightarrow -\\gamma$）であるとは限らない。以降の節では上下対称性を一切仮定せずに議論を進める。

---

<a id="sec-87-2"></a>
## §87.2 法$q$に一様な局所零点個数と対数微分の部分分数表示

::: prereq
### 星形領域の線積分・最大値の原理・除去可能特異点 | <!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->・<!--ref:identity-continuation#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-identity-theorem-and-zeta-extension.md#thm-8-2)<!--/ref-->・<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
星形領域上での正則関数の原始関数構成、最大値の原理、および穿孔近傍で有界な孤立特異点の正則補完。

### イェンセンの公式とボレル＝カラテオドリの補題 | <!--ref:stirling-jensen#thm-15-2|第{n}章 定理 {n}.2-->[第15章 定理 15.2](./ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref-->・<!--ref:hadamard-product#prop-16-1|第{n}章 命題 {n}.1-->[第16章 命題 16.1](./ch16-borel-caratheodory-and-hadamard-product.md#prop-16-1)<!--/ref-->
円板内の零点個数上界$n_f(r)\\log(R/r) \\le \\log\\bigl(M_f(R)/\\lvert f(0)\\rvert\\bigr)$と、実部の上界からの導関数評価。

### 非主指標の累積和評価と$\\operatorname{Re}(s) > 0$の積分表示 | <!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#lem-45-1|補題 {n}.1-->[補題 45.1](./ch45-dirichlet-l-and-prime-sums.md#lem-45-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-45-1|定理 {n}.1-->[定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->
$\\operatorname{Re}(s) > 1$上の逆数級数、$\\lvert A_\\chi(x)\\rvert \\le \\frac{\\varphi(q)}{2}$、および$\\operatorname{Re}(s) > 0$における$L(s, \\chi)$の積分表示と正則性。

### 非主指標の$\\operatorname{Re}(s) > 0$における零点位置 | <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->・<!--ref:unconditional-consequences#prop-87-1|§{n}.1 命題 {n}.1-->[§87.1 命題 87.1](#prop-87-1)<!--/ref-->
ディリクレGRHによる$\\operatorname{Re}(s) > 0$内の零点$\\rho = \\frac{1}{2} + i\\gamma$の特定。
:::

<!--ref:unconditional-consequences#prop-87-1|前節の命題 {n}.1-->[前節の命題 87.1](#prop-87-1)<!--/ref--> (2)で、非主指標$L(s, \\chi)$の$\\operatorname{Re}(s) > 0$における零点がすべて$\\rho = \\frac{1}{2} + i\\gamma$に並ぶことが分かった。<!--ref:unconditional-consequences#sec-87-3|次節 §{n}.3-->[次節 §87.3](#sec-87-3)<!--/ref-->の見通しを先に予告しておくと、半整数$X = \\lfloor x\\rfloor + \\frac{1}{2}$に対する打ち切りペロン積分で$\\bigl(-\\frac{L'}{L}(s, \\chi)\\bigr)\\frac{X^s}{s}$の積分路を左へ移すとき、重複度込みで数えた零点$\\rho = \\frac{1}{2} + i\\gamma$の$1$個当たり留数項$-\\frac{X^\\rho}{\\rho}$が現れ、実部$\\operatorname{Re}(\\rho) = \\frac{1}{2}$によって分子の大きさが$\\lvert X^\\rho\\rvert = X^{1/2} = \\sqrt{X}$になる。

しかし、零点$1$個の寄与に$\\sqrt{X}$が見えただけでは$\\psi(x, \\chi)$全体の上界はまだ出せない。積分路を実際に移して評価を閉じるには、高さ$u$の近くに零点が何個集まり得るかを抑えて零点から離れた打ち切り高さ$T$を選び、さらに水平辺や左端$\\operatorname{Re}(s) = \\frac{1}{4}$の上で$\\frac{L'}{L}(s, \\chi)$を抑える準備が要る。<!--ch:least-nonresidue-primality-->[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->の導手一様評価でも同じ局所評価を使うため、ここでは法$q$と虚部$u$に一様な**絶対定数**でこれらを用意したい。

<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->ではアダマール積と$\\Gamma'/\\Gamma$から局所部分分数展開を導いたが、非原始指標も含めて法$q$への依存を絶対定数で揃えるには、関数等式を経由せずに$\\operatorname{Re}(s) > 0$内の積分表示だけで処理する方が見通しがよい。以下では中心$s_0 = 2 + iu$の周りで外側から順に半径を少しずつ縮める<!--mn:mn-87-2-->五段階の同心円$1.95 \\to 1.90 \\to 1.85 \\to 1.80 \\to 1.75$をとり、イェンセンの公式・最大値の原理・ボレル＝カラテオドリの補題を順につなぐ（零点個数上界と部分分数表示そのものは無条件に進み、<!--ref:unconditional-consequences#prop-87-1|命題 {n}.1-->[命題 87.1](#prop-87-1)<!--/ref--> (2)のGRHは$\\lvert\\gamma - u\\rvert \\le 1$の零点を円板へ収める箇所と左端$\\sigma = \\frac{1}{4}$での距離評価にのみ使うことを証明の中で確かめる）。

::: margin mn-87-2 | 五段階の同心円半径の役割 | 外側から順に半径を少しずつ縮める
半径$1.95$は$\\operatorname{Re}(s_0 + z) \\ge 0.05 > 0$を保つ外枠、$1.90$は零点因子を割っても分母が$0.05$以上離れる安全円、$1.85$は$\\lvert\\gamma - u\\rvert \\le 1$の零点をすべて囲う円、$1.80$と$1.75$は正則対数へボレル＝カラテオドリの補題を当てて$\\sigma = \\frac{1}{4}$（$z = -1.75$）へ届く半径です。
:::

<a id="lem-87-1"></a>
> **補題 87.1（法$q$に一様な局所零点個数と対数微分の部分分数表示）**
> <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとで、$q \\in \\mathbb{N}$、$\\chi \\ne \\chi_0 \\bmod q$（よって$q \\ge 3$）、任意の実数$u \\in \\mathbb{R}$をとり、$s_0 := 2 + iu$、$F(z) := L(s_0 + z, \\chi)$、および$D := \\log\\bigl(q(\\lvert u\\rvert + 3)\\bigr)$とおく。このとき、すべて絶対定数を暗黙定数として次が成り立つ。
>
> 1. **局所零点個数と$\\lvert\\gamma - u\\rvert \\le 1$の包含**
>    閉円板$\\overline{D(0, 1.85)}$内の$F(z)$の重複度込み零点個数$n_F(1.85)$（すなわち閉円板$\\overline{D(s_0, 1.85)}$内の$L(s, \\chi)$の重複度込み零点個数）は$n_F(1.85) \\ll D$を満たす。また、$\\lvert\\gamma - u\\rvert \\le 1$を満たす$L(s, \\chi)$の零点$\\rho = \\frac{1}{2} + i\\gamma$はすべて$s$平面の閉円板$\\overline{D(s_0, 1.85)}$に属し、対応する$z = \\rho - s_0$は$z$平面の閉円板$\\overline{D(0, 1.85)}$に属する。
> 2. **局所部分分数表示**
>    $\\lvert z\\rvert \\le 1.75$かつ$L(s_0 + z, \\chi) \\ne 0$を満たすすべての$z \\in \\mathbb{C}$に対して、和を重複度込みとして
>
>    $$
>    \\frac{L'}{L}(s_0 + z, \\chi)
>    = \\sum_{\\lvert\\rho - s_0\\rvert \\le 1.85} \\frac{1}{s_0 + z - \\rho} + O(D) \\tag{87.1}
>    $$
>
>    が成り立つ。
> 3. **垂直線$\\operatorname{Re}(s) = \\frac{1}{4}$上の対数微分評価**
>    すべての実数$u \\in \\mathbb{R}$に対して$\\frac{L'}{L}\\bigl(\\frac{1}{4} + iu, \\chi\\bigr) = O(D)$が成り立つ。

**証明.** **(1)** $\\chi \\ne \\chi_0 \\bmod q$より$\\varphi(q) \\ge 2$ゆえ$q \\ge 3$であり、$D \\ge \\log 9 > 2$である。<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 定理 {n}.1-->[第45章 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)より$F(z)$は半平面$\\operatorname{Re}(s_0 + z) > 0$、とくに開円板$D(0, 2)$上で正則であり、$\\lvert z\\rvert \\le 1.95$では$\\sigma := \\operatorname{Re}(s_0 + z) \\ge 2 - 1.95 = 0.05 = \\frac{1}{20}$および$\\lvert s_0 + z\\rvert \\le \\lvert u\\rvert + 3.95 \\le \\frac{4}{3}(\\lvert u\\rvert + 3)$が成り立つ。

同定理の積分表示$L(s, \\chi) = s\\int_1^\\infty A_\\chi(x)x^{-s-1}\\,dx$と<!--ref:dirichlet-l-continuation#lem-45-1|第{n}章 補題 {n}.1-->[第45章 補題 45.1](./ch45-dirichlet-l-and-prime-sums.md#lem-45-1)<!--/ref-->の評価$\\lvert A_\\chi(x)\\rvert \\le \\frac{\\varphi(q)}{2} \\le q$を用いると、$\\lvert z\\rvert \\le 1.95$上で

$$
\\begin{aligned}
\\lvert F(z)\\rvert
&\\le \\lvert s_0 + z\\rvert \\int_1^\\infty \\frac{q}{x^{\\sigma + 1}}\\,dx \\\\
&= \\frac{q\\lvert s_0 + z\\rvert}{\\sigma} \\\\
&\\le \\frac{80}{3}\\,q(\\lvert u\\rvert + 3)
\\end{aligned}
$$

が得られる。一方、中心$z = 0$（$s_0 = 2 + iu$）では<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (1)の逆数級数より

$$
\\frac{1}{\\lvert F(0)\\rvert}
= \\left\\lvert \\sum_{n=1}^\\infty \\frac{\\mu(n)\\chi(n)}{n^{2 + iu}}\\right\\rvert
\\le \\sum_{n=1}^\\infty \\frac{1}{n^2}
= \\zeta(2)
$$

となるため、$\\lvert F(0)\\rvert \\ge \\zeta(2)^{-1} > 0$が成り立つ。

$R := 1.95$、$r := 1.85$としてイェンセンの公式の上界（<!--ref:stirling-jensen#thm-15-2|第{n}章 定理 {n}.2-->[第15章 定理 15.2](./ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref--> (3)）を$F$へ適用すると、

$$
\\begin{aligned}
n_F(1.85)\\log\\frac{1.95}{1.85}
&\\le \\log\\frac{M_F(1.95)}{\\lvert F(0)\\rvert} \\\\
&\\le \\log\\frac{80\\zeta(2)}{3} + D
\\end{aligned}
$$

となり、$D > 2$から$m := n_F(1.85) \\ll D$を得る。また<!--ref:unconditional-consequences#prop-87-1|§{n}.1 命題 {n}.1-->[§87.1 命題 87.1](#prop-87-1)<!--/ref--> (2)により$\\operatorname{Re}(s) > 0$の零点はすべて$\\rho = \\frac{1}{2} + i\\gamma$の形であるため、$\\lvert\\gamma - u\\rvert \\le 1$ならば

$$
\\begin{aligned}
\\lvert\\rho - s_0\\rvert^2
&= \\left(\\frac{1}{2} - 2\\right)^2 + (\\gamma - u)^2 \\\\
&\\le 2.25 + 1 = 3.25 \\\\
&< 3.4225 = 1.85^2
\\end{aligned}
$$

となり、$\\rho \\in \\overline{D(s_0, 1.85)}$（すなわち$z = \\rho - s_0 \\in \\overline{D(0, 1.85)}$）がすべて成り立つ。

**(2)** 閉円板$\\overline{D(0, 1.85)}$内の$F(z)$の零点を重複度込みで$a_1, \\dots, a_m$（$a_j = \\rho_j - s_0$、$F(0) \\ne 0$より$a_j \\ne 0$）と並べ、

$$
G(z) := \\frac{F(z)}{F(0)}\\prod_{j=1}^m \\frac{-a_j}{z - a_j}
$$

を定める（$m = 0$のときは空積$1$とする）。各零点の重複度が分母の因子と相殺するため、除去可能特異点定理（<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (1)）により$G(z)$は$D(0, 2)$上正則に補完され、$G(0) = 1$かつ$\\overline{D(0, 1.85)}$上で零点を持たない。

円周$\\lvert z\\rvert = 1.90$上では、すべての$j$で$\\lvert z - a_j\\rvert \\ge 1.90 - \\lvert a_j\\rvert \\ge 1.90 - 1.85 = 0.05$および$\\lvert a_j\\rvert \\le 1.85$が成り立つから、$\\bigl\\lvert\\frac{-a_j}{z - a_j}\\bigr\\rvert \\le \\frac{1.85}{0.05} = 37$である。したがって$\\lvert z\\rvert = 1.90$上で

$$
\\lvert G(z)\\rvert
\\le \\frac{80\\zeta(2)}{3}\\,q(\\lvert u\\rvert + 3)\\cdot 37^m
$$

が成り立つ。最大値の原理（<!--ref:identity-continuation#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-identity-theorem-and-zeta-extension.md#thm-8-2)<!--/ref-->）によりこの上界は$\\overline{D(0, 1.90)}$全体、とくに$\\overline{D(0, 1.80)}$上で保たれる。

開円板$D(0, 1.85)$は星形領域であり$G$はそこで零点を持たないため、線積分で

$$
h(z) := \\int_{[0, z]} \\frac{G'(w)}{G(w)}\\,dw \\qquad \\bigl(z \\in D(0, 1.85)\\bigr)
$$

と定めると（<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->）、$h(0) = 0$かつ$\\bigl(G e^{-h}\\bigr)' = 0$より$e^{h(z)} = G(z)$、すなわち$D(0, 1.85)$上で

$$
\\begin{aligned}
\\operatorname{Re} h(z)
&= \\log\\lvert G(z)\\rvert \\\\
&\\le \\log\\frac{80\\zeta(2)}{3} + D + m\\log 37 \\\\
&\\ll D
\\end{aligned}
$$

が成り立つ（(1)の$m \\ll D$と$D > 2$を用いた）。ここで$h(0) = 0$より$\\operatorname{Re} h(0) = 0$であり、正則関数$e^{h(z)}$（$\\lvert e^{h(z)}\\rvert = e^{\\operatorname{Re} h(z)}$）への最大値の原理（<!--ref:identity-continuation#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-identity-theorem-and-zeta-extension.md#thm-8-2)<!--/ref-->）、および次で用いるボレル＝カラテオドリの補題（<!--ref:hadamard-product#prop-16-1|第{n}章 命題 {n}.1-->[第16章 命題 16.1](./ch16-borel-caratheodory-and-hadamard-product.md#prop-16-1)<!--/ref-->）の前段から$A_h(1.80) := \\max_{\\lvert z\\rvert = 1.80}\\operatorname{Re} h(z) \\ge \\operatorname{Re} h(0) = 0$が成り立つ。そこで$h$に同命題(2)（$k = 1,\\ R = 1.80,\\ r = 1.75$）を適用すると、$A_h(1.80) - \\operatorname{Re} h(0) = A_h(1.80)$であるから、$\\lvert z\\rvert \\le 1.75$のすべての$z$に対して

$$
\\left\\lvert\\frac{G'(z)}{G(z)}\\right\\rvert
= \\lvert h'(z)\\rvert
\\le \\frac{8 \\cdot 1.80}{(1.80 - 1.75)^2}\\,A_h(1.80)
\\ll D
$$

を得る（ここまでの(1)前半と(2)の定数評価は無条件であり、$q$・$u$に一様な絶対定数が保たれる）。$L(s_0 + z, \\chi) \\ne 0$なる$\\lvert z\\rvert \\le 1.75$で$G(z) = \\frac{F(z)}{F(0)}\\prod_{j=1}^m\\frac{-a_j}{z - a_j}$の対数微分をとれば

$$
\\begin{aligned}
\\frac{F'(z)}{F(z)}
&= \\frac{G'(z)}{G(z)} + \\sum_{j=1}^m \\frac{1}{z - a_j} \\\\
&= \\sum_{\\lvert\\rho - s_0\\rvert \\le 1.85} \\frac{1}{s_0 + z - \\rho} + O(D)
\\end{aligned}
$$

となり、(87.1)が証明される。

**(3)** (2)に$z = -1.75$（よって$s_0 + z = \\frac{1}{4} + iu$）を代入する。<!--ref:unconditional-consequences#prop-87-1|§{n}.1 命題 {n}.1-->[§87.1 命題 87.1](#prop-87-1)<!--/ref--> (2)より$L(s, \\chi)$は$\\operatorname{Re}(s) = \\frac{1}{4}$上に零点を持たず、さらに閉円板$\\overline{D(s_0, 1.85)}$内の各零点$\\rho = \\frac{1}{2} + i\\gamma$に対して$\\bigl\\lvert\\frac{1}{4} + iu - \\rho\\bigr\\rvert \\ge \\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$が成り立つ。項数も(1)より$m \\ll D$個であるから、

$$
\\left\\lvert\\frac{L'}{L}\\left(\\frac{1}{4} + iu, \\chi\\right)\\right\\rvert
\\le 4m + O(D)
\\ll D
$$

がすべての$u \\in \\mathbb{R}$で成り立つ。$\\blacksquare$

---

<a id="sec-87-3"></a>
## §87.3 ペロン積分と非主指標の素数冪和評価

::: prereq
### 留数定理と対数微分の留数 | <!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
長方形周回路上の留数定理と、重複度$m$の零点における$f'/f$の留数$+m$。

### 打ち切りペロン公式と$L'/L$のディリクレ級数 | <!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->
一般ディリクレ級数の打ち切りペロン積分表示と、$\\operatorname{Re}(s) > 1$における$-\\frac{L'(s, \\chi)}{L(s, \\chi)}$の級数表示。

### 誘導指標の虚軸上の零点と局所対数微分評価 | <!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->・<!--ref:unconditional-consequences#prop-87-1|§{n}.1 命題 {n}.1-->[§87.1 命題 87.1](#prop-87-1)<!--/ref-->・<!--ref:unconditional-consequences#lem-87-1|§{n}.2 補題 {n}.1-->[§87.2 補題 87.1](#lem-87-1)<!--/ref-->
$p \\mid q,\\ p \\nmid f$なる素因数がある場合に有限因子が虚軸上にもつ零点、非主指標の$\\operatorname{Re}(s) > 0$の零点位置、および$\\overline{D(s_0, 1.85)}$内の零点個数と$\\operatorname{Re}(s) = \\frac{1}{4}$上の対数微分評価。
:::

<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->では$\\zeta(s)$の明示公式を導くために積分路を左半平面$\\operatorname{Re}(s) < 0$の奥まで押し出したが、平方根誤差$O_q\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$を得るだけならそこまで進む必要はない。左端を$\\sigma = \\frac{1}{4}$で止めても左垂直辺の因子$X^{1/4}$は$\\sqrt{x}$より真に小さく、誤差へ吸収されるからである。

さらに左端を$\\sigma = \\frac{1}{4} > 0$にとどめることには、原点と虚軸を同時に避ける<!--mn:mn-87-3-->という大きな利点がある。長方形が$s = 0$を囲わなければ、被積分関数$\\bigl(-\\frac{L'}{L}(s, \\chi)\\bigr)\\frac{X^s}{s}$について原点$s = 0$における$\\frac{1}{s}$の極と$\\frac{L'}{L}$由来の極の有無・次数を調べずに済む。加えて、法$q$が導手$f$にない素因数$p$（$p \\mid q,\\ p \\nmid f$）をもつ非原始指標では、有限因子$1 - \\chi^*(p)p^{-s}$が虚軸$\\operatorname{Re}(s) = 0$上にもつ無限個の零点（<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (2)）が$\\frac{L'}{L}(s, \\chi)$の極になるが、これらにも一切触れずに済むため、非原始指標に対しても関数等式なしで証明が閉じる。

::: margin mn-87-3 | 虚軸の手前で積分路を止める利点 | 原点と虚軸を同時に避ける
原点$s = 0$では$\\frac{1}{s}$単独には$1$位の極があるものの、$L(0, \\chi) = 0$なら$\\frac{L'}{L}$の極と重なり、逆に$L(0, \\chi) \\ne 0$かつ$L'(0, \\chi) = 0$なら相殺し得ます。また非原始指標でも、導手$4$の$\\chi^* = \\chi_{-4}$を法$8$へ誘導した場合は$2 \\mid 4$ゆえ追加因子が空積で$L(s, \\chi) = L(s, \\chi_{-4})$のままですが、$p \\mid q,\\ p \\nmid f$なる素数$p$がある場合には虚軸上で零点の重複度が増えます（新たな零点が無限個現れ、$s = 0$では既存の零点と重なる場合もあります）。$\\operatorname{Re}(s) = \\frac{1}{4}$で止めれば、そのどちらの留数解析も不要になります。
:::

前節の<!--ref:unconditional-consequences#lem-87-1|§{n}.2 補題 {n}.1-->[§87.2 補題 87.1](#lem-87-1)<!--/ref-->を打ち切りペロン公式と結び、法$q$への依存を絶対定数のまま保って非主指標の$\\psi(x, \\chi)$を評価しよう。ここでもステップ3の打ち切り誤差までは無条件であり、ステップ1・2・4で零点の位置$\\operatorname{Re}(\\rho) = \\frac{1}{2}$を使う場面にのみGRHが入る。

<a id="thm-87-1"></a>
> **定理 87.1（非主指標に対する$\\psi(x, \\chi)$の平方根評価）**
> <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとで、任意の$q \\in \\mathbb{N}$、任意の非主指標$\\chi \\ne \\chi_0 \\bmod q$（非原始指標でもよい）、およびすべての実数$x \\ge 2$に対して、絶対定数を暗黙定数として
>
> $$
> \\begin{aligned}
> \\psi(x, \\chi)
> &\\ll \\sqrt{x}\\,\\log x\\,\\log\\bigl(q(x + 3)\\bigr) \\\\
> &\\quad + \\bigl(\\log\\bigl(q(x + 3)\\bigr)\\bigr)^2
> \\end{aligned} \\tag{87.2}
> $$
>
> が成り立つ。とくに法$q$を固定するとき、すべての$x \\ge 2$で$\\psi(x, \\chi) = O_q\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$が成り立つ。

**証明.** まず$x \\ge 4$の場合を示し、$2 \\le x < 4$は最後に吸収する。$x \\ge 4$に対し、半整数$X := \\lfloor x\\rfloor + \\frac{1}{2} \\ge \\frac{9}{2}$と$c := 1 + \\frac{1}{\\log X}$をおく。$\\log X > \\log 4 > 1$より$1 < c < 2$かつ$X^c = e X$である。また$X \\notin \\mathbb{N}$より$\\sum_{n \\le X}' \\chi(n)\\Lambda(n) = \\psi(x, \\chi)$となる。

**ステップ1（零点を避ける高さ$T \\in [X, X + 1]$の選択）.** 複素指標では零点の上下対称性を仮定しないため、両方の符号$\\pm T$を同時に零点から離す必要がある。<!--ref:unconditional-consequences#prop-87-1|§{n}.1 命題 {n}.1-->[§87.1 命題 87.1](#prop-87-1)<!--/ref--> (2)より$\\operatorname{Re}(s) > 0$の零点はすべて$\\rho = \\frac{1}{2} + i\\gamma$の形をとる。$t \\in [X, X + 1]$に対して$\\lvert\\gamma - t\\rvert \\le 1$または$\\lvert\\gamma + t\\rvert \\le 1$を満たし得る零点は、$\\gamma \\in [X - 1, X + 2]$または$\\gamma \\in [-X - 2, -X + 1]$に属するものに限られる。

これら$2$つの長さ$3$の閉区間は、$u = \\pm(X - \\frac{1}{2}),\\ \\pm(X + \\frac{1}{2}),\\ \\pm(X + \\frac{3}{2})$を中心とする$6$個の長さ$2$の閉区間$[u - 1, u + 1]$で覆われ、いずれでも$\\lvert u\\rvert + 3 \\le X + \\frac{9}{2} \\le 2(X + 3)$が成り立つ。したがって<!--ref:unconditional-consequences#lem-87-1|§{n}.2 補題 {n}.1-->[§87.2 補題 87.1](#lem-87-1)<!--/ref--> (1)より、これら$2$区間に属する零点の重複度込み総数$N_0$は、ある絶対定数$A \\ge 1$に対し$N_0 \\le A\\log\\bigl(q(X + 3)\\bigr)$を満たす。

そこで絶対定数$c_0 := \\frac{1}{4(A + 1)}$および$\\delta := \\frac{c_0}{\\log(q(X + 3))}$とおき、対象となる$N_0$個の各零点ごとに$2$つの開区間$(\\gamma - \\delta, \\gamma + \\delta)$と$(-\\gamma - \\delta, -\\gamma + \\delta)$を$[X, X + 1]$から除く。除かれる長さの合計は高々

$$
4\\delta N_0 \\le \\frac{A}{A + 1} < 1
$$

であるから、区間$[X, X + 1]$には$\\lvert\\gamma \\pm T\\rvert \\ge \\delta$をこれら$N_0$個の零点に対して満たす実数$T \\in [X, X + 1]$が少なくとも$1$つ存在する。他方、対象外の零点では$q \\ge 3,\\ X > 4$より$\\delta < 1 < \\lvert\\gamma \\pm T\\rvert$が成り立つ。よってこの$T \\in [X, X + 1]$は、**すべての**零点$\\rho = \\frac{1}{2} + i\\gamma$について両符号とも

$$
\\lvert\\gamma \\pm T\\rvert \\ge \\frac{c_0}{\\log\\bigl(q(X + 3)\\bigr)}
$$

を満たす。

**ステップ2（水平辺上の$L'/L$評価）.** $s = \\sigma \\pm iT$（$\\frac{1}{4} \\le \\sigma \\le c$）に対し、$s_0^\\pm := 2 \\pm iT$と$z := \\sigma - 2 \\in [-1.75, 0]$（$\\lvert z\\rvert \\le 1.75$）をとって<!--ref:unconditional-consequences#lem-87-1|§{n}.2 補題 {n}.1-->[§87.2 補題 87.1](#lem-87-1)<!--/ref--> (2)の式(87.1)を適用する。円板$\\overline{D(s_0^\\pm, 1.85)}$内の各零点$\\rho = \\frac{1}{2} + i\\gamma$について、$\\lvert\\gamma \\mp T\\rvert \\le 1$ならステップ1より$\\lvert s - \\rho\\rvert \\ge \\lvert T \\mp \\gamma\\rvert \\ge \\delta$であり、$\\lvert\\gamma \\mp T\\rvert > 1$でも$\\delta < 1 < \\lvert s - \\rho\\rvert$が成り立つ。同補題(1)より和の項数は$\\ll \\log\\bigl(q(X + 3)\\bigr)$個（$T \\le X + 1$ゆえ$T + 3 \\le 2(X + 3)$）であるから、水平辺$\\frac{1}{4} \\le \\sigma \\le c$上で一様に

$$
\\left\\lvert\\frac{L'}{L}(\\sigma \\pm iT, \\chi)\\right\\rvert
\\ll \\bigl(\\log\\bigl(q(X + 3)\\bigr)\\bigr)^2
$$

を得る。

**ステップ3（打ち切りペロン公式の誤差評価）.** <!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)の$-\\frac{L'(s, \\chi)}{L(s, \\chi)} = \\sum_{n=1}^\\infty \\chi(n)\\Lambda(n)n^{-s}$に<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (1)を適用すると（$X \\notin \\mathbb{N}$より端点の項はなく、$\\lvert\\chi(n)\\Lambda(n)\\rvert \\le \\Lambda(n)$）、

$$
\\psi(x, \\chi)
= \\frac{1}{2\\pi i}\\int_{c - iT}^{c + iT} \\left(-\\frac{L'}{L}(s, \\chi)\\right)\\frac{X^s}{s}\\,ds + E_\\chi(X, T)
$$

となり、誤差は

$$
\\lvert E_\\chi(X, T)\\rvert
\\le \\sum_{n \\ge 2}\\Lambda(n)\\left(\\frac{X}{n}\\right)^c \\min\\!\\left(1,\\ \\frac{1}{\\pi T\\lvert\\log(X/n)\\rvert}\\right)
$$

で抑えられる。この和を$n$の範囲で近傍と遠方の$2$つに分けてそれぞれ評価する。

- **近傍の項（$\\frac{X}{2} \\le n \\le 2X$）**
  この範囲では$\\Lambda(n)(X/n)^c \\le 4\\log(2X) \\ll \\log X$である。さらに$n < X$では$-\\log(n/X) \\ge 1 - \\frac{n}{X} = \\frac{X - n}{X}$、$n > X$では$\\log(n/X) = \\int_1^{n/X}\\frac{dt}{t} \\ge \\frac{n - X}{2X}$が成り立つため、常に$\\lvert\\log(X/n)\\rvert \\ge \\frac{\\lvert X - n\\rvert}{2X}$を得る。$X = \\lfloor x\\rfloor + \\frac{1}{2}$より整数$n$との距離$\\lvert X - n\\rvert$は$X$の両側へ$\\frac{1}{2}, \\frac{3}{2}, \\dots$と並ぶから、

  $$
  \\sum_{X/2 \\le n \\le 2X}\\frac{1}{\\lvert X - n\\rvert}
  \\le 2\\sum_{0 \\le k \\le 2X}\\frac{1}{k + 1/2}
  \\ll \\log X
  $$

  となり、$T \\ge X$と合わせてこの範囲の寄与は$O\\bigl((\\log X)^2\\bigr)$である。

- **遠方の項（$n < \\frac{X}{2}$または$n > 2X$）**
  この範囲では$\\lvert\\log(X/n)\\rvert > \\log 2$ゆえ、寄与は$\\ll \\frac{X^c}{T}\\sum_{n=2}^\\infty \\frac{\\log n}{n^c}$で抑えられる。$t \\mapsto t^{-c}\\log t$は$t \\ge e^{1/c}$（とくに$t \\ge 3$）で単調減少であるから、部分積分$\\int_1^\\infty t^{-c}\\log t\\,dt = \\frac{1}{(c - 1)^2} = (\\log X)^2$より

  $$
  \\begin{aligned}
  \\sum_{n=2}^\\infty \\frac{\\log n}{n^c}
  &\\le \\frac{\\log 2}{2} + \\frac{\\log 3}{3} + \\int_2^\\infty \\frac{\\log t}{t^c}\\,dt \\\\
  &\\le 1 + (\\log X)^2
  \\ll (\\log X)^2
  \\end{aligned}
  $$

  となり、$\\frac{X^c}{T} = \\frac{e X}{T} \\le e$からこの範囲も$O\\bigl((\\log X)^2\\bigr)$に収まる。

**ステップ4（長方形での留数定理と各辺の評価）.** 長方形$[\\frac{1}{4}, c] \\times [-T, T]$の正の向き（反時計回り）の境界に留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）を適用する。左端$\\sigma = \\frac{1}{4} > 0$のため$s = 0$は長方形の外にあり、境界上に零点はなく、内部の極は$\\lvert\\gamma\\rvert < T$を満たす零点$\\rho = \\frac{1}{2} + i\\gamma$のみである。

<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (2)より重複度$m_\\rho$の零点における$\\frac{L'}{L}$の留数は$+m_\\rho$であるから、**負号付きの**$-\\frac{L'(s, \\chi)}{L(s, \\chi)}\\frac{X^s}{s}$の留数は重複度$m_\\rho$を含めて$-m_\\rho\\frac{X^\\rho}{\\rho}$となる。また、正の向きの長方形境界の残り$3$辺（上辺$c + iT \\to \\frac{1}{4} + iT$、下辺$\\frac{1}{4} - iT \\to c - iT$、左辺$\\frac{1}{4} + iT \\to \\frac{1}{4} - iT$）上の被積分関数$-\\frac{L'(s, \\chi)}{L(s, \\chi)}\\frac{X^s}{s}$の線積分に**それぞれ$-\\frac{1}{2\\pi i}$を掛けたもの**を$I_{\\mathrm{top}}, I_{\\mathrm{bot}}, I_{\\mathrm{left}}$と定義すると、右垂直辺の積分と合わせて重複度込みの和で

$$
\\psi(x, \\chi)
= -\\sum_{\\lvert\\gamma\\rvert < T} \\frac{X^\\rho}{\\rho} + I_{\\mathrm{top}} + I_{\\mathrm{bot}} + I_{\\mathrm{left}} + O\\bigl((\\log X)^2\\bigr)
$$

を得る。上下水平辺では$c - \\frac{1}{4} < 2$、$\\lvert s\\rvert \\ge T \\ge X$、$\\lvert X^s\\rvert \\le X^c = e X$ゆえステップ2から$\\lvert I_{\\mathrm{top}}\\rvert + \\lvert I_{\\mathrm{bot}}\\rvert \\ll \\bigl(\\log(q(X + 3))\\bigr)^2$となる。左垂直辺$I_{\\mathrm{left}}$は<!--ref:unconditional-consequences#lem-87-1|§{n}.2 補題 {n}.1-->[§87.2 補題 87.1](#lem-87-1)<!--/ref--> (3)と$\\int_{-T}^T \\frac{du}{\\sqrt{1/16 + u^2}} \\le 8 + 2\\log T \\ll \\log X$より

$$
\\lvert I_{\\mathrm{left}}\\rvert
\\ll X^{1/4}\\log\\bigl(q(X + 3)\\bigr)\\log X
$$

で抑えられる。

残る零点和では各零点で$\\lvert X^\\rho\\rvert = X^{1/2}$である。範囲$\\{\\gamma \\in \\mathbb{R} : \\lvert\\gamma\\rvert < T\\}$を、$\\{\\lvert\\gamma\\rvert \\le 1\\}$（$\\gamma = 0$の零点があっても$\\lvert\\rho\\rvert \\ge \\frac{1}{2}$であり、同補題(1)の$u = 0$から個数$\\ll \\log q$）と、各$1 \\le k \\le \\lfloor T\\rfloor$に対する$\\{k < \\lvert\\gamma\\rvert \\le k + 1\\} \\cap \\{\\lvert\\gamma\\rvert < T\\}$（各区間で$\\lvert\\rho\\rvert > k$、同補題(1)の$u = \\pm(k + \\frac{1}{2})$から個数$\\ll \\log(q(X + 3))$）に分割すると、

$$
\\begin{aligned}
\\sum_{\\lvert\\gamma\\rvert < T} \\frac{1}{\\lvert\\rho\\rvert}
&\\ll \\log q + \\sum_{1 \\le k \\le \\lfloor T\\rfloor} \\frac{\\log\\bigl(q(X + 3)\\bigr)}{k} \\\\
&\\ll \\log\\bigl(q(X + 3)\\bigr)\\log X
\\end{aligned}
$$

となる。$X \\asymp x$、$X^{1/4} \\le X^{1/2}$、および$\\log X \\asymp \\log x$より$x \\ge 4$に対して(87.2)が成り立つ。最後に$2 \\le x < 4$では$\\lvert\\psi(x, \\chi)\\rvert \\le \\psi(4) = \\log 12$が定数で抑えられ、右辺の第$2$項$\\bigl(\\log(q(x + 3))\\bigr)^2 \\ge (\\log 15)^2 > 1$に絶対定数倍で吸収されるため、すべての$x \\ge 2$で(87.2)が成立する。$\\blacksquare$

---

<a id="sec-87-4"></a>
## §87.4 直交分解と算術級数の平方根誤差

::: prereq
### アーベルの部分和分と高次素数冪の評価 | <!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->・<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->
部分和分による階段関数の積分変換、および高次素数冪$p^k$（$k \\ge 2$）の総和上界。

### 指標の第2直交関係 | <!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->
$\\gcd(a, q) = 1$における合同類の直交分解公式。

### 主指標と非主指標の$\\psi(x, \\chi)$評価 | <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->・<!--ref:unconditional-consequences#def-87-1|§{n}.1 定義 {n}.1-->[§87.1 定義 87.1](#def-87-1)<!--/ref-->・<!--ref:unconditional-consequences#prop-87-1|命題 {n}.1-->[命題 87.1](#prop-87-1)<!--/ref-->・<!--ref:unconditional-consequences#thm-87-1|§{n}.3 定理 {n}.1-->[§87.3 定理 87.1](#thm-87-1)<!--/ref-->
計数関数の定義、主指標の評価、および非主指標に対する法$q$依存を含めた$\\psi(x, \\chi)$の平方根評価。
:::

<!--ref:unconditional-consequences#prop-87-1|§{n}.1 命題 {n}.1-->[§87.1 命題 87.1](#prop-87-1)<!--/ref-->と<!--ref:unconditional-consequences#thm-87-1|§{n}.3 定理 {n}.1-->[§87.3 定理 87.1](#thm-87-1)<!--/ref-->を指標の第$2$直交関係で合わせれば、固定した法$q$における算術級数の素数分布が平方根誤差で確定する。ここではまず法$q$を固定した主張を示し、証明のあとにどこで法$q$への一様性を落としたか、そしてなぜ部分和分で対数因子が$1$つ減るのかを確かめる。

<a id="thm-87-2"></a>
> **定理 87.2（固定法における算術級数の平方根誤差）**
> <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとで、正整数$q \\in \\mathbb{N}$と$\\gcd(a, q) = 1$を満たす整数$a \\in \\mathbb{Z}$を固定するとき、すべての実数$x \\ge 2$に対して
>
> $$
> \\begin{aligned}
> \\psi(x; q, a) &= \\frac{x}{\\varphi(q)} + O_q\\bigl(\\sqrt{x}(\\log x)^2\\bigr), \\\\
> \\vartheta(x; q, a) &= \\frac{x}{\\varphi(q)} + O_q\\bigl(\\sqrt{x}(\\log x)^2\\bigr), \\\\
> \\pi(x; q, a) &= \\frac{\\operatorname{Li}(x)}{\\varphi(q)} + O_q\\bigl(\\sqrt{x}\\log x\\bigr)
> \\end{aligned} \\tag{87.3}
> $$
>
> が成り立つ。

**証明.** **(1) $\\psi(x; q, a)$の評価.** $\\gcd(a, q) = 1$のもとで<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref--> (2)（第$2$直交関係）を$1 \\le n \\le x$へ適用して和の順序を入れ替えると、

$$
\\begin{aligned}
\\psi(x; q, a)
&= \\frac{1}{\\varphi(q)}\\sum_{\\chi \\bmod q} \\overline{\\chi(a)}\\,\\psi(x, \\chi) \\\\
&= \\frac{\\psi(x, \\chi_0)}{\\varphi(q)} + \\frac{1}{\\varphi(q)}\\sum_{\\substack{\\chi \\bmod q \\\\ \\chi \\ne \\chi_0}} \\overline{\\chi(a)}\\,\\psi(x, \\chi)
\\end{aligned}
$$

となる（$\\overline{\\chi_0(a)} = 1$）。第$1$項へ<!--ref:unconditional-consequences#prop-87-1|§{n}.1 命題 {n}.1-->[§87.1 命題 87.1](#prop-87-1)<!--/ref--> (1)を、残る$\\varphi(q) - 1$個の非主指標へ<!--ref:unconditional-consequences#thm-87-1|§{n}.3 定理 {n}.1-->[§87.3 定理 87.1](#thm-87-1)<!--/ref-->を適用し、$\\omega(q)\\log x$を$O_q\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$に含めれば第$1$式が得られる（$q = 1$でも$\\varphi(1) = 1$として成り立つ）。

**(2) $\\vartheta(x; q, a)$への移行.** <!--ref:unconditional-consequences#def-87-1|定義 {n}.1-->[定義 87.1](#def-87-1)<!--/ref-->より差$0 \\le \\psi(x; q, a) - \\vartheta(x; q, a)$は$p^k \\le x$（$k \\ge 2$）かつ$p^k \\equiv a \\pmod q$を満たす素数冪の寄与$\\log p$の和である。$k \\ge 2$かつ$p^k \\le x$となる素数は$p \\le \\sqrt{x}$に限られ、各素数$p \\le \\sqrt{x}$に対して現れる指数$k$は$2 \\le k \\le \\lfloor\\frac{\\log x}{\\log p}\\rfloor$を満たす高々$\\lfloor\\frac{\\log x}{\\log p}\\rfloor$個であるため、

$$
\\begin{aligned}
0 \\le \\psi(x; q, a) - \\vartheta(x; q, a)
&\\le \\sum_{p \\le \\sqrt{x}} \\left\\lfloor\\frac{\\log x}{\\log p}\\right\\rfloor \\log p \\\\
&\\le \\pi(\\sqrt{x})\\log x \\\\
&\\le \\sqrt{x}\\log x
\\end{aligned}
$$

が成り立つ。この差は$O_q\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$に吸収されるため第$2$式が得られる。

**(3) $\\pi(x; q, a)$への部分和分変換.** $n \\in \\mathcal{P}$かつ$n \\equiv a \\pmod q$のとき$b_n := \\log n$、それ以外の$n \\in \\mathbb{N}$で$b_n := 0$とおくと、すべての$t \\ge 2$で$\\sum_{2 \\le n \\le t} b_n = \\vartheta(t; q, a)$である（$b_1 = 0$）。関数$g(t) := \\frac{1}{\\log t}$は$[2, x]$上$C^1$級であり$g'(t) = -\\frac{1}{t(\\log t)^2}$であるから、アーベルの部分和分（<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->）を$m_0 = 2$で適用すると

$$
\\pi(x; q, a)
= \\frac{\\vartheta(x; q, a)}{\\log x} + \\int_2^x \\frac{\\vartheta(t; q, a)}{t(\\log t)^2}\\,dt
$$

を得る。一方、部分積分により

$$
\\operatorname{Li}(x)
= \\int_2^x \\frac{dt}{\\log t}
= \\frac{x}{\\log x} - \\frac{2}{\\log 2} + \\int_2^x \\frac{dt}{(\\log t)^2}
$$

が成り立つ。そこで誤差関数$\\Delta_{q, a}(t) := \\vartheta(t; q, a) - \\frac{t}{\\varphi(q)}$をおき、$\\frac{\\operatorname{Li}(x)}{\\varphi(q)}$との差をとると、下端$t = 2$の境界定数項を含めて

$$
\\pi(x; q, a) - \\frac{\\operatorname{Li}(x)}{\\varphi(q)}
= \\frac{\\Delta_{q, a}(x)}{\\log x} + \\frac{2}{\\varphi(q)\\log 2} + \\int_2^x \\frac{\\Delta_{q, a}(t)}{t(\\log t)^2}\\,dt
$$

と表される。第$2$式から定数$C_q > 0$が存在して全$t \\ge 2$で$\\lvert\\Delta_{q, a}(t)\\rvert \\le C_q\\sqrt{t}(\\log t)^2$となるため、右辺第$1$項の絶対値は$\\frac{\\lvert\\Delta_{q, a}(x)\\rvert}{\\log x} \\le C_q\\sqrt{x}\\log x$で抑えられ、第$2$項は定数$\\frac{2}{\\varphi(q)\\log 2} \\ll_q \\sqrt{x}\\log x$、第$3$項の積分の絶対値は

$$
\\begin{aligned}
\\left\\lvert\\int_2^x \\frac{\\Delta_{q, a}(t)}{t(\\log t)^2}\\,dt\\right\\rvert
&\\le C_q \\int_2^x \\frac{dt}{\\sqrt{t}} \\\\
&= 2C_q\\bigl(\\sqrt{x} - \\sqrt{2}\\bigr)
\\ll_q \\sqrt{x}
\\end{aligned}
$$

で抑えられる。これらを合算すれば第$3$式(87.3)が証明される。$\\blacksquare$

なぜ$\\psi, \\vartheta$の誤差$O_q\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$から$\\pi$へ移ると対数因子が$1$つ減って$O_q\\bigl(\\sqrt{x}\\log x\\bigr)$になるのだろうか。上の部分和分では重み$g(t) = \\frac{1}{\\log t}$と導関数$g'(t) = -\\frac{1}{t(\\log t)^2}$が現れる。そのため境界項$\\frac{\\Delta_{q, a}(x)}{\\log x}$では分母の$\\log x$が誤差の$(\\log x)^2$を$1$つ打ち消し、積分項$\\int_2^x \\frac{\\Delta_{q, a}(t)}{t(\\log t)^2}\\,dt$では被積分関数の$(\\log t)^2$どうしが完全に相殺して$O_q(\\sqrt{x})$にまで下がるからである。また<!--ref:unconditional-consequences#thm-87-2|定理 {n}.2-->[定理 87.2](#thm-87-2)<!--/ref-->の結論(87.3)で暗黙定数に添字$q$が付くのは、主指標の$\\omega(q)\\log x$と式(87.2)の$\\log\\bigl(q(x + 3)\\bigr)$をいずれも法$q$固定の$O_q\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$へまとめたからであり、非主指標$1$本ごとの式(87.2)自体は前節まで**法$q$に一様な絶対定数**のまま保たれている。

冒頭の数値例（$x = 100000,\\ q = 4,\\ \\varphi(4) = 2$）へ戻ろう。共通主項は、$\\pi(100000; 4, a)$側が$\\operatorname{Li}(100000) = \\int_{\\log 2}^{\\log 100000}\\frac{e^u}{u}\\,du$（$t = e^u$と置換し有界閉区間上で$\\frac{e^u}{u} = \\frac{1}{u} + \\sum_{k=1}^\\infty \\frac{u^{k-1}}{k!}$を項別積分すれば値を追える）の半分$\\frac{\\operatorname{Li}(100000)}{2} = 4814.38191863534\\dots$（約$4814.38$）、$\\psi(100000; 4, a)$側が$\\frac{100000}{2} = 50000$である（なお$q = 1$の具体的な数値定数としては、<!--ref:verification-stages#sec-86-4|第{n}章 §{n}.4-->[第86章 §86.4](./ch86-verification-stages.md#sec-86-4)<!--/ref-->で紹介したシェーンフェルトの条件付き評価$\\lvert\\psi(x) - x\\rvert < \\frac{\\sqrt{x}(\\log x)^2}{8\\pi}$、$x \\ge 73.2$がこの位置にある）。観測値がそれぞれの共通主項の近くにあること自体は<!--ref:unconditional-consequences#thm-87-2|定理 {n}.2-->[定理 87.2](#thm-87-2)<!--/ref-->と整合するが、それだけでは冒頭で見た大小の逆転（$\\pi$では$4783 < 4808$なのに$\\psi$では約$50071.5130 > 49968.9607$）の理由は見えない。

そこで$a = 1$側から$a = 3$側を引いた差$\\psi(100000; 4, 1) - \\psi(100000; 4, 3) = \\psi(100000, \\chi_{-4})$を、指数$k$ごとに素数（$k = 1$）、奇素数の平方（$k = 2$）、奇素数の$3$乗以上（$k \\ge 3$）の$3$つに分けて再計算してみよう。列挙にはエラトステネスの篩で$100000$以下の奇素数表を一度作れば十分であり、$k = 1$は全奇素数を$p \\bmod 4$で振り分け、$k = 2$は$p \\le \\lfloor\\sqrt{100000}\\rfloor = 316$（$3 \\le p \\le 313$の$64$個）、$k \\ge 3$は$p \\le \\lfloor 100000^{1/3}\\rfloor = 46$（$3 \\le p \\le 43$の$13$個）について$p^k \\le 100000$を拾えばよい。

- **素数（$k = 1$、$\\vartheta$の差）**
  $\\vartheta(100000; 4, 1) - \\vartheta(100000; 4, 3) \\approx -205.30662454$であり、素数だけでは個数$\\pi$と同じく$4k + 3$側が上回っている。
- **奇素数の平方（$k = 2$）**
  すべての奇素数で$p^2 \\equiv 1 \\pmod 4$となるため、$3 \\le p \\le 313$の寄与$\\sum_{3 \\le p \\le 313}\\log p \\approx +293.54470875$はすべて$a = 1$側だけに加わる。
- **奇素数の$3$乗以上（$k \\ge 3$、符号付き）**
  $3 \\le p \\le 43$に対する$p^k \\le 100000$（$k \\ge 3$）を符号$\\chi_{-4}(p^k) = \\chi_{-4}(p)^k$付きで足し合わせると（たとえば$p = 3$の$k = 3, \\dots, 10$や$p = 11$の$k = 3, 4$は奇偶で打ち消し合う）、約$+14.31427011$となる。

これら$3$つを丸める前に合算すると、

$$
\\psi(100000; 4, 1) - \\psi(100000; 4, 3) \\approx +102.55235431
$$

となり、素数単独の負の差（約$-205.31$）を奇素数の平方の一方的な押し上げ（約$+293.54$）と$3$乗以上の寄与（約$+14.31$）が上回ることで$\\psi$の大小が逆転していたことが分かる（小数第$8$位に丸めた$3$数をそのまま足すと丸め誤差で末位が$2$の$+102.55235432$になり、また冒頭の小数第$4$位表示どうしの差は$102.5523$となる点に注意されたい。一般の$x \\ge 4$でこの高次素数冪の差が$\\sqrt{x} + O(x^{1/3}\\log x)$となる証明は<!--ex:unconditional-consequences#exr-87-1|問題 {n}.1-->[問題 87.1](../exercises/ex87.md#exr-87-1)<!--/ex-->で扱う）。

以上の計算とあわせて、次の$2$点を見落とさないようにしたい。第$1$に、<!--ref:unconditional-consequences#thm-87-2|定理 {n}.2-->[定理 87.2](#thm-87-2)<!--/ref-->の漸近式が与えるのは誤差の大きさの上界であり、それ自体は有限の$x$における$a = 1$と$a = 3$の優劣や差の符号を決めるものではない。

第$2$に、法$q$を動かしたときの誤差の依存性を整理しておこう。直交分解

$$
\\psi(x; q, a)
= \\frac{\\psi(x, \\chi_0)}{\\varphi(q)} + \\frac{1}{\\varphi(q)}\\sum_{\\substack{\\chi \\bmod q \\\\ \\chi \\ne \\chi_0}} \\overline{\\chi(a)}\\,\\psi(x, \\chi)
$$

へ<!--ref:unconditional-consequences#prop-87-1|§{n}.1 命題 {n}.1-->[§87.1 命題 87.1](#prop-87-1)<!--/ref--> (1)と<!--ref:unconditional-consequences#thm-87-1|§{n}.3 定理 {n}.1-->[§87.3 定理 87.1](#thm-87-1)<!--/ref-->の式(87.2)を項別絶対値のまま代入した段階では、次の$2$種類の誤差が現れる（暗黙定数は絶対定数）。まず主指標$\\chi_0$からの誤差は

$$
O\\!\\left(\\frac{\\sqrt{x}(\\log x)^2 + \\omega(q)\\log x}{\\varphi(q)}\\right)
$$

である。次に非主指標$\\varphi(q) - 1$個からの誤差上界は、式(87.2)の$2$項全体に$\\frac{\\varphi(q) - 1}{\\varphi(q)}$を掛けた

$$
O\\!\\left(\\frac{\\varphi(q) - 1}{\\varphi(q)}\\Bigl(\\sqrt{x}\\,\\log x\\,\\log\\bigl(q(x + 3)\\bigr) + \\bigl(\\log\\bigl(q(x + 3)\\bigr)\\bigr)^2\\Bigr)\\right)
$$

となる。

ここで非主指標$\\chi \\ne \\chi_0 \\bmod q$に対し$L := \\log\\bigl(q(x + 3)\\bigr)$とおくと、自明評価を併用すれば式(87.2)の第$2$項$L^2$は$1$項にまとめられる。実際、$x \\ge 2$で$L \\le \\sqrt{x}\\log x$ならば$L^2 \\le \\sqrt{x}(\\log x)L$ゆえ式(87.2)から$\\psi(x, \\chi) \\ll \\sqrt{x}(\\log x)L$が従い、逆に$L > \\sqrt{x}\\log x$ならば自明評価$\\lvert\\psi(x, \\chi)\\rvert \\le \\psi(x) \\le x\\log x$と$\\sqrt{x} < \\frac{L}{\\log x} \\le \\frac{L}{\\log 2}$から

$$
\\lvert\\psi(x, \\chi)\\rvert \\le x\\log x \\le \\frac{1}{\\log 2}\\sqrt{x}(\\log x)L
$$

が成り立つため、すべての非主指標$\\chi \\ne \\chi_0 \\bmod q$と$x \\ge 2$に対して一様に$\\psi(x, \\chi) \\ll \\sqrt{x}(\\log x)L$となり、非主指標全体の上界も$O\\bigl(\\frac{\\varphi(q) - 1}{\\varphi(q)}\\sqrt{x}\\log x\\log(q(x + 3))\\bigr)$と$1$項で表せる。

それでもなお、たとえば大きな素数$q$に対して$x = A(\\log q)^2$（$A > 0$は固定）をとると、主項$\\frac{x}{q - 1} = \\frac{A(\\log q)^2}{q - 1}$は$q \\to \\infty$で$0$へ縮む一方、上の誤差の上界は$\\asymp_A (\\log q)^2\\log\\log q$となって主項を上回るため、この評価だけでは$\\psi(x; q, a) > 0$を保証できない。その際、三角不等式から得た**誤差の上界**と**実際の誤差**を混同しないこと、また**$1$個の指標に対する和$\\psi(x, \\chi)$の評価**と**指標級数の平均**の評価を区別することが大切である。後の<!--ch:least-nonresidue-primality-->[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->の最小平方非剰余では単一の原始指標和を扱い、鋭い階段のペロン積分ではなく導手に一様な平滑化明示公式へ切り替えることで$x = O\\bigl((\\log q)^2\\bigr)$の領域へ踏み込む。

他方、$q = 4$の差$\\psi(x, \\chi_{-4})$に$9 = 3^2$をはじめとする奇素数の平方$p^2 \\equiv 1 \\pmod 4$が繰り返し現れたのは、有理整数環$\\mathbb{Z}$の中で素数冪を法$4$の剰余類ごとに切り分けていたからであった。では、基本判別式$\\Delta = -4$をもち、素数の分解・不活性・分岐がこの実指標$\\chi_{-4}$で定まるガウス数体$K = \\mathbb{Q}(i)$（整数環$\\mathbb{Z}[i]$）へ視野を広げ、有理数の算術級数ではなく$2$次体の素イデアル冪和を数えると、「$9$の重み」はどう変わるだろうか。<!--ch:abelian-dedekind-short-intervals-->[第88章](./ch88-abelian-fields-and-short-interval-primes.md)<!--/ch-->ではまさにこの$9$の振る舞いを出発点として、$2$次体や一般の有限アーベル拡大におけるデデキントゼータ関数のRH、および短い区間に素数を捕まえる問題へ進む。

---

<a id="sec-87-5"></a>
## §87.5 演習問題

---

<a id="col-87-01"></a>
::: info 章末余白コラム：法8の剰余類と平方数の「行き先」
奇素数$p$を$8$で割った余りは$1, 3, 5, 7 \\pmod 8$の$4$通りに分かれるが、奇数の平方$(2m + 1)^2 = 4m(m + 1) + 1$は$m(m + 1)$が必ず偶数であるため常に$1 \\pmod 8$へ落ちる。実際に$x = 30$までを手で数えると、この偏りは$q = 4$よりずっとくっきり見える。

$30$以下の奇素数$9$個を法$8$で分けると、$1 \\pmod 8$は$17$の$1$個、$7 \\pmod 8$は$7, 23$の$2$個、$3 \\pmod 8$は$3, 11, 19$の$3$個、$5 \\pmod 8$は$5, 13, 29$の$3$個となる。ところが$k \\ge 2$の奇素数冪は$3^2 = 9 \\equiv 1$、$3^3 = 27 \\equiv 3$、$5^2 = 25 \\equiv 1 \\pmod 8$の$3$つであり、平方$9$と$25$がそろって$1 \\pmod 8$に集まる。そのため素数だけの和では$\\vartheta(30; 8, 1) = \\log 17 < \\vartheta(30; 8, 7) = \\log 161$と$7 \\pmod 8$に大きく負けているのに、$\\Lambda(n)$を含めた瞬間、$\\psi(30; 8, 1) = \\log(17 \\cdot 3 \\cdot 5) = \\log 255 > \\log 161 = \\psi(30; 8, 7)$へと逆転が起きる。

漸近主項$\\frac{x}{4}$や$\\frac{\\operatorname{Li}(x)}{4}$は$4$つの剰余類すべてで同じだが、有限の$x$で$\\psi(x; 8, 1)$を押し上げる平方数たちは、そのまま実$2$次体$\\mathbb{Q}(\\sqrt{2})$や虚$2$次体$\\mathbb{Q}(i), \\mathbb{Q}(\\sqrt{-2})$の分岐や分解を映す法$8$の指標と結び付いている。
:::
`,n=`# 第<!--chnum:unconditional-consequences-->87<!--/chnum-->章 演習問題

<a id="exr-87-1"></a>
### 問題 87.1（計算・証明｜★★☆）
<!--ref:unconditional-consequences#def-87-1|第{n}章 §{n}.1 定義 {n}.1-->[第87章 §87.1 定義 87.1](../chapters/ch87-consequences-for-primes.md#def-87-1)<!--/ref-->および<!--ref:unconditional-consequences#thm-87-2|§{n}.4 定理 {n}.2-->[§87.4 定理 87.2](../chapters/ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->に関連して、偶数の剰余類と既約剰余類における素数冪の寄与について次の各問に答えよ。

1. 法$q = 4$の非既約剰余類$a = 2$および$a = 0$に対し、すべての実数$x \\ge 2$における$\\pi(x; 4, a)$、$\\vartheta(x; 4, a)$、$\\psi(x; 4, a)$の厳密な値を求めよ。さらに、各$a \\in \\{2, 0\\}$について$\\psi(x, \\chi)$の指標平均$\\frac{1}{\\varphi(4)}\\sum_{\\chi \\bmod 4}\\overline{\\chi(a)}\\,\\psi(x, \\chi)$を求め、$\\psi(x; 4, a)$と比較して<!--ref:unconditional-consequences#thm-87-2|定理 {n}.2-->[定理 87.2](../chapters/ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->の直交分解式が成り立たない範囲とその理由を説明せよ。加えて、一般の$q \\in \\mathbb{N}$と$d := \\gcd(a, q) > 1$なる$a \\in \\mathbb{Z}$について、$x \\ge 2$で$\\pi(x; q, a) \\in \\{0, 1\\}$かつ$\\psi(x; q, a) \\le \\log x$が成り立つことを証明せよ。
2. 法$q = 4$の既約剰余類$a = 1, 3$について、$x = 30$における$\\pi(30; 4, a)$、$\\vartheta(30; 4, a)$、$\\psi(30; 4, a)$、および$\\psi(30, \\chi_0)$、$\\psi(30, \\chi_{-4})$を手計算し、直交分解を検算せよ。さらに<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](../chapters/ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとで<!--ref:unconditional-consequences#thm-87-2|第{n}章 定理 {n}.2-->[第87章 定理 87.2](../chapters/ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->（$q = 1$）を用いて、すべての実数$x \\ge 4$に対し

   $$
   \\begin{aligned}
   &\\bigl(\\psi(x; 4, 1) - \\psi(x; 4, 3)\\bigr) - \\bigl(\\vartheta(x; 4, 1) - \\vartheta(x; 4, 3)\\bigr) \\\\
   &\\quad = \\sqrt{x} + O(x^{1/3}\\log x)
   \\end{aligned}
   $$

   が成り立つことを証明し、$a = 1$側にのみ$\\sqrt{x}$規模の正の偏りが加わる理由を述べよ。

::: details ヒント
1. $\\gcd(a, q) = d > 1$のとき、$n \\equiv a \\pmod q$を満たす正整数$n$はすべて$d$の倍数になることから、あり得る素数冪の形を絞り込みます。指標平均の側は偶数に対する指標の値$\\chi(0) = \\chi(2) = 0$を見ます。
2. $x = 30$では$30$以下の素数$10$個と$2^2, 2^3, 2^4, 3^2, 3^3, 5^2$を剰余類ごとに仕分けます。後半では高次素数冪$p^k$（$k \\ge 2$）を$k = 2$と$k \\ge 3$に分けます。
:::

::: details 解答
1. **$q = 4,\\ a = 2$の厳密な値**：$n \\equiv 2 \\pmod 4$を満たす整数$n$は$2$の倍数かつ$4$で割り切れない。素数冪$p^k$（$p \\in \\mathcal{P},\\ k \\ge 1$）が$n \\equiv 2 \\pmod 4$となるのは$p = 2,\\ k = 1$の$n = 2$のみであるから、すべての$x \\ge 2$に対して

   $$
   \\begin{aligned}
   \\pi(x; 4, 2) &= 1, \\\\
   \\vartheta(x; 4, 2) &= \\log 2, \\\\
   \\psi(x; 4, 2) &= \\log 2
   \\end{aligned}
   $$

   となる。

   **$q = 4,\\ a = 0$の厳密な値**：$n \\equiv 0 \\pmod 4$を満たす素数冪$p^k \\le x$は$2^k$（$2 \\le k \\le \\lfloor\\log_2 x\\rfloor$）のみであり、素数は$1$つも含まれない。よってすべての$x \\ge 2$に対して

   $$
   \\begin{aligned}
   \\pi(x; 4, 0) &= 0, \\\\
   \\vartheta(x; 4, 0) &= 0, \\\\
   \\psi(x; 4, 0) &= \\left(\\left\\lfloor \\frac{\\log x}{\\log 2}\\right\\rfloor - 1\\right)\\log 2
   \\end{aligned}
   $$

   となる。すなわち$2 \\le x < 4$では$\\psi(x; 4, 0) = 0$であり、その先は$x = 2^k$（$k = 2, 3, \\dots$）ごとに$\\log 2$ずつ跳ぶ階段関数（$2^k \\le x < 2^{k+1}$で$(k - 1)\\log 2$）となる。

   **$\\psi(x, \\chi)$の指標平均との比較**：法$4$のすべての指標$\\chi \\in \\{\\chi_0, \\chi_{-4}\\}$は偶数上で$\\chi(0) = \\chi(2) = 0$をとるため（$\\gcd(a, 4) > 1$は<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](../chapters/ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref--> (2)の仮定$\\gcd(a, q) = 1$を満たさない）、指標平均$\\frac{1}{2}\\sum_{\\chi \\bmod 4}\\overline{\\chi(a)}\\,\\psi(x, \\chi)$は$a = 2, 0$の双方で全$x \\ge 2$にわたり恒等的に$0$となる。したがって、$a = 2$ではすべての$x \\ge 2$で$\\psi(x; 4, 2) = \\log 2 \\ne 0$と一致しない。また$a = 0$では$2 \\le x < 4$に限り両者とも$0$になるが、$x \\ge 4$のすべてで$\\psi(x; 4, 0) \\ge \\log 2 > 0$となり一致しない。

   **一般の$d = \\gcd(a, q) > 1$**：$n \\equiv a \\pmod q$ならば$d \\mid a$かつ$d \\mid q$より$d \\mid n$である。もし$n = p^k$（$p \\in \\mathcal{P},\\ k \\ge 1$）が素数冪であれば、$d > 1$の素因子は$p$だけに限られ、すなわち$d = p^r$（$r \\ge 1$）の形でなければならない。

   このとき、まず素数（$k = 1$）が存在し得るのは$d = p \\in \\mathcal{P}$かつ$p \\equiv a \\pmod q$のときの$n = p$のみであるから、すべての$x \\ge 2$で$\\pi(x; q, a) \\in \\{0, 1\\}$が成り立つ。さらに$n = p^k \\equiv a \\pmod q$なる$k \\ge 1$が存在しても、そのような素数$p$は$d$の唯一の素因子ただ$1$つしかあり得ず、$p^k \\le x$となる指数は高々$k \\le \\lfloor\\frac{\\log x}{\\log p}\\rfloor$個であるため、

   $$
   \\psi(x; q, a)
   \\le \\left\\lfloor\\frac{\\log x}{\\log p}\\right\\rfloor \\log p
   \\le \\log x
   $$

   （$d$が素数冪でなければ$\\psi(x; q, a) = 0 \\le \\log x$）がすべての$x \\ge 2$で成立する。

2. **$x = 30$における手計算と直交分解**：$30$以下の素数で$4$と互いに素なものは、$1 \\pmod 4$が$5, 13, 17, 29$の$4$個、$3 \\pmod 4$が$3, 7, 11, 19, 23$の$5$個である。よって

   $$
   \\begin{aligned}
   \\pi(30; 4, 1) &= 4, \\\\
   \\vartheta(30; 4, 1) &= \\log(5 \\cdot 13 \\cdot 17 \\cdot 29) = \\log 32045, \\\\
   \\pi(30; 4, 3) &= 5, \\\\
   \\vartheta(30; 4, 3) &= \\log(3 \\cdot 7 \\cdot 11 \\cdot 19 \\cdot 23) = \\log 100947
   \\end{aligned}
   $$

   となる。

   $30$以下の奇数である高次素数冪は$9 = 3^2 \\equiv 1 \\pmod 4$、$25 = 5^2 \\equiv 1 \\pmod 4$、および$27 = 3^3 \\equiv 3 \\pmod 4$の$3$個であり、$2$の冪$2, 4, 8, 16$は$a = 1, 3$のどちらにも入らない。したがって

   $$
   \\begin{aligned}
   \\psi(30; 4, 1) &= \\log(32045 \\cdot 3 \\cdot 5) = \\log 480675, \\\\
   \\psi(30; 4, 3) &= \\log(100947 \\cdot 3) = \\log 302841
   \\end{aligned}
   $$

   を得る。指標側では

   $$
   \\begin{aligned}
   \\psi(30, \\chi_0) &= \\psi(30; 4, 1) + \\psi(30; 4, 3) \\\\
   &= \\log(3^3 \\cdot 5^2 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 17 \\cdot 19 \\cdot 23 \\cdot 29), \\\\
   \\psi(30, \\chi_{-4}) &= \\psi(30; 4, 1) - \\psi(30; 4, 3) \\\\
   &= \\log\\frac{480675}{302841} = \\log\\frac{160225}{100947}
   \\end{aligned}
   $$

   となり（$\\frac{160225}{100947} = \\frac{5^2 \\cdot 13 \\cdot 17 \\cdot 29}{3 \\cdot 7 \\cdot 11 \\cdot 19 \\cdot 23}$）、確かに$\\frac{1}{2}\\bigl(\\psi(30, \\chi_0) \\pm \\psi(30, \\chi_{-4})\\bigr) = \\psi(30; 4, 2 \\mp 1)$が成り立つ。

   **高次素数冪の漸近式**：各$a \\in \\{1, 3\\}$で$\\psi(x; 4, a) - \\vartheta(x; 4, a)$は$p^k \\le x$（$k \\ge 2$）かつ$p^k \\equiv a \\pmod 4$を満たす$\\log p$の和である。$k = 2$の項では、任意の奇素数$p$が$p^2 \\equiv 1 \\pmod 4$を満たすため、すべての奇素数$3 \\le p \\le \\sqrt{x}$が$a = 1$側にだけ現れ、その総和は$\\vartheta(\\sqrt{x}) - \\log 2$、$a = 3$側では$0$である。

   $k \\ge 3$の項では$3 \\le p \\le x^{1/3}$であり、各素数$p$につき許される指数$k$の個数は$\\frac{\\log x}{\\log p}$以下であるから、$a = 1, 3$の双方で寄与は高々$\\pi(x^{1/3})\\log x \\le x^{1/3}\\log x$に収まる。よって

   $$
   \\begin{aligned}
   &\\bigl(\\psi(x; 4, 1) - \\psi(x; 4, 3)\\bigr) - \\bigl(\\vartheta(x; 4, 1) - \\vartheta(x; 4, 3)\\bigr) \\\\
   &\\quad = \\vartheta(\\sqrt{x}) - \\log 2 + O(x^{1/3}\\log x)
   \\end{aligned}
   $$

   となる。ここで$x \\ge 4$より$\\sqrt{x} \\ge 2$であり、<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](../chapters/ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとで<!--ref:unconditional-consequences#thm-87-2|第{n}章 定理 {n}.2-->[第87章 定理 87.2](../chapters/ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->（$q = 1$）より$\\vartheta(\\sqrt{x}) = \\sqrt{x} + O\\bigl(x^{1/4}(\\log x)^2\\bigr)$が従う。また$u := x^{1/12} > 1$に$\\log u < u$を当てはめれば$\\frac{\\log x}{x^{1/12}} = \\frac{12\\log u}{u} < 12$（有界）が成り立つため、$x^{1/4}(\\log x)^2 \\ll x^{1/3}\\log x$となって主張の$\\sqrt{x} + O(x^{1/3}\\log x)$が得られる。このように$p \\equiv 1 \\pmod 4$と$p \\equiv 3 \\pmod 4$のすべての奇素数の平方が$1 \\pmod 4$に入るため、$\\psi(x; 4, 1)$側にのみ$\\sqrt{x}$規模の正の偏りが積み上がる。$\\blacksquare$
:::

---

<a id="exr-87-2"></a>
### 問題 87.2（計算・証明｜★★☆）
<!--ref:unconditional-consequences#thm-87-1|第{n}章 §{n}.3 定理 {n}.1-->[第87章 §87.3 定理 87.1](../chapters/ch87-consequences-for-primes.md#thm-87-1)<!--/ref-->および<!--ref:unconditional-consequences#thm-87-2|§{n}.4 定理 {n}.2-->[§87.4 定理 87.2](../chapters/ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->で扱った非実ディリクレ指標と共役$\\overline{\\chi(a)}$の役割について、次の各問に答えよ。

1. 法$q = 5$で$\\chi_1(2) := i$（したがって$\\chi_1(1) = 1,\\ \\chi_1(3) = -i,\\ \\chi_1(4) = -1,\\ \\chi_1(0) = 0$）により定まる$4$指標$\\chi_0, \\chi_1, \\chi_2 := \\chi_1^2, \\chi_3 := \\overline{\\chi_1}$をとる。$x = 15$に対する$\\psi(15, \\chi_j)$（$j = 0, 1, 2, 3$）をすべて計算して$\\psi(15, \\chi_1) \\notin \\mathbb{R}$を確かめ、$a = 2$において正しい指標平均$\\frac{1}{4}\\sum_{j=0}^3 \\overline{\\chi_j(2)}\\,\\psi(15, \\chi_j)$と共役を忘れた和$\\frac{1}{4}\\sum_{j=0}^3 \\chi_j(2)\\,\\psi(15, \\chi_j)$の値をそれぞれ求めて比較せよ。
2. 一般の$q \\in \\mathbb{N}$と$\\gcd(a, q) = 1$なる$a \\in \\mathbb{Z}$に対し、$a a^* \\equiv 1 \\pmod q$を満たす逆元代表$a^* \\in \\mathbb{Z}$をとるとき、すべての$x \\ge 0$で

   $$
   \\frac{1}{\\varphi(q)}\\sum_{\\chi \\bmod q} \\chi(a)\\,\\psi(x, \\chi) = \\psi(x; q, a^*)
   $$

   が成り立つことを証明し、さらに「すべての$x \\ge 2$で共役なしの和が$\\psi(x; q, a)$に一致する」ための必要十分条件が$a^2 \\equiv 1 \\pmod q$であることを示せ（算術級数の素数の無限性には<!--ref:primes-in-progressions#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](../chapters/ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref--> (3)を用いてよい）。また<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](../chapters/ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (1)の$\\overline{L(s, \\chi_1)} = L(\\overline{s}, \\chi_3)$を用いて、任意の実数$X > 0$に対し、非実指標$\\chi_1 \\bmod 5$の零点$\\rho = \\frac{1}{2} + i\\gamma$と共役指標$\\chi_3$の零点$\\overline{\\rho}$の組の寄与$-\\bigl(\\overline{\\chi_1(a)}\\frac{X^\\rho}{\\rho} + \\overline{\\chi_3(a)}\\frac{X^{\\overline{\\rho}}}{\\overline{\\rho}}\\bigr)$が常に実数になることを確かめよ。

::: details ヒント
1. $15$以下の素数冪は$2, 3, 4, 5, 7, 8, 9, 11, 13$であり、$5$は指標の値が$0$になります。$\\overline{\\chi_1(2)} = -i$と$\\chi_1(2) = i$の符号差に注意します。
2. $\\chi(a) = \\overline{\\overline{\\chi(a)}} = \\overline{\\chi(a^*)}$より直交関係から逆元剰余類$a^*$が出ます。後半は$a \\not\\equiv a^* \\pmod q$のとき$p \\equiv a^* \\pmod q$となる素数$p \\ge 3$を選んで$x = p - \\frac{1}{2}$と$x = p$を比べます。
:::

::: details 解答
1. **$x = 15$での各$\\psi(15, \\chi_j)$の計算**：$15$以下の素数冪は$2, 3, 4 = 2^2, 5, 7, 8 = 2^3, 9 = 3^2, 11, 13$である。$\\chi_j(5) = 0$であり、残る$8$個を$n \\bmod 5$ごとに分類すると次のようになる：
   - $n \\equiv 1 \\pmod 5$：$11$（$\\Lambda = \\log 11$）
   - $n \\equiv 2 \\pmod 5$：$2, 7$（$\\Lambda = \\log 2, \\log 7$）
   - $n \\equiv 3 \\pmod 5$：$3, 8, 13$（$\\Lambda = \\log 3, \\log 2, \\log 13$）
   - $n \\equiv 4 \\pmod 5$：$4, 9$（$\\Lambda = \\log 2, \\log 3$）

   したがって各指標の値は

   $$
   \\begin{aligned}
   \\psi(15, \\chi_0) &= 3\\log 2 + 2\\log 3 + \\log 7 + \\log 11 + \\log 13, \\\\
   \\psi(15, \\chi_1) &= \\log\\frac{11}{6} + i\\log\\frac{7}{39}, \\\\
   \\psi(15, \\chi_2) &= \\log\\frac{66}{1092} = \\log\\frac{11}{182}, \\\\
   \\psi(15, \\chi_3) &= \\overline{\\psi(15, \\chi_1)} = \\log\\frac{11}{6} - i\\log\\frac{7}{39}
   \\end{aligned}
   $$

   となる（$182 = 2 \\cdot 7 \\cdot 13$）。とくに$\\operatorname{Im}\\psi(15, \\chi_1) = \\log\\frac{7}{39} \\ne 0$ゆえ$\\psi(15, \\chi_1) \\notin \\mathbb{R}$である。

   **$a = 2$での比較**：$\\overline{\\chi_0(2)} = 1,\\ \\overline{\\chi_1(2)} = -i,\\ \\overline{\\chi_2(2)} = -1,\\ \\overline{\\chi_3(2)} = i$より、$-i\\,\\psi(15, \\chi_1) + i\\,\\psi(15, \\chi_3) = 2\\log\\frac{7}{39}$となるから、正しい指標平均は

   $$
   \\begin{aligned}
   \\frac{1}{4}\\sum_{j=0}^3 \\overline{\\chi_j(2)}\\,\\psi(15, \\chi_j)
   &= \\frac{1}{4}\\Bigl(\\psi(15, \\chi_0) - \\psi(15, \\chi_2) + 2\\log\\frac{7}{39}\\Bigr) \\\\
   &= \\frac{1}{4}(4\\log 2 + 4\\log 7) \\\\
   &= \\log 2 + \\log 7 = \\psi(15; 5, 2)
   \\end{aligned}
   $$

   となる。これに対し共役を忘れた和では$i\\,\\psi(15, \\chi_1) - i\\,\\psi(15, \\chi_3) = -2\\log\\frac{7}{39}$と符号が反転するため、

   $$
   \\begin{aligned}
   \\frac{1}{4}\\sum_{j=0}^3 \\chi_j(2)\\,\\psi(15, \\chi_j)
   &= \\frac{1}{4}\\Bigl(\\psi(15, \\chi_0) - \\psi(15, \\chi_2) - 2\\log\\frac{7}{39}\\Bigr) \\\\
   &= \\frac{1}{4}(4\\log 2 + 4\\log 3 + 4\\log 13) \\\\
   &= \\log 2 + \\log 3 + \\log 13 = \\psi(15; 5, 3)
   \\end{aligned}
   $$

   となり、$a = 2$ではなく逆元類$3 \\equiv 2^{-1} \\pmod 5$を拾ってしまう。

2. **逆元剰余類への一致と同値条件**：$\\gcd(a, q) = 1$より$a a^* \\equiv 1 \\pmod q$なる$a^*$が存在し、すべての$\\chi \\bmod q$で$\\chi(a)\\chi(a^*) = \\chi(1) = 1$および$\\lvert\\chi(a^*)\\rvert = 1$ゆえ$\\chi(a) = \\chi(a^*)^{-1} = \\overline{\\chi(a^*)}$が成り立つ。<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](../chapters/ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref--> (2)より

   $$
   \\begin{aligned}
   \\frac{1}{\\varphi(q)}\\sum_{\\chi \\bmod q} \\chi(a)\\,\\psi(x, \\chi)
   &= \\frac{1}{\\varphi(q)}\\sum_{\\chi \\bmod q} \\overline{\\chi(a^*)}\\,\\psi(x, \\chi) \\\\
   &= \\psi(x; q, a^*)
   \\end{aligned}
   $$

   を得る。したがってすべての$x \\ge 2$で$\\psi(x; q, a^*) = \\psi(x; q, a)$となることが共役なしの和が一致する条件である。

   もし$a^2 \\equiv 1 \\pmod q$なら$a^* \\equiv a \\pmod q$ゆえすべての$x \\ge 2$で$\\psi(x; q, a^*) = \\psi(x; q, a)$が成り立つ。逆に$a^2 \\not\\equiv 1 \\pmod q$のときは$a^* \\not\\equiv a \\pmod q$かつ$\\gcd(a^*, q) = 1$である。<!--ref:primes-in-progressions#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](../chapters/ch47-nonvanishing-l1-and-dirichlet-theorem.md#thm-47-1)<!--/ref--> (3)より$p \\equiv a^* \\pmod q$を満たす素数$p$は無数に存在するから、そのうち$p \\ge 3$なる素数$p$を$1$つ選ぶと$p - \\frac{1}{2} \\ge \\frac{5}{2} \\ge 2$および$p \\ge 3 \\ge 2$はいずれも定義域$[2, \\infty)$に属する。区間$(p - \\frac{1}{2}, p]$に含まれる整数は$p$のみであるため、$\\psi(p; q, a^*) - \\psi(p - \\frac{1}{2}; q, a^*) = \\log p > 0$である一方、$p \\not\\equiv a \\pmod q$より$\\psi(p; q, a) - \\psi(p - \\frac{1}{2}; q, a) = 0$となる。よって$x = p - \\frac{1}{2}$と$x = p$の少なくとも一方で等号が破れ、必要十分条件は$a^2 \\equiv 1 \\pmod q$である。

   **零点対の和の実数性**：$\\overline{L(s, \\chi_1)} = L(\\overline{s}, \\chi_3)$より、$\\rho = \\frac{1}{2} + i\\gamma$が$L(s, \\chi_1)$の零点であることと$\\overline{\\rho}$が$L(s, \\chi_3)$の零点であることは同値である。実数$X > 0$に対して$\\overline{X^\\rho/\\rho} = X^{\\overline{\\rho}}/\\overline{\\rho}$であり、また$\\overline{\\chi_1(a)} = \\chi_3(a) = \\overline{\\overline{\\chi_3(a)}}$が成り立つから、

   $$
   \\overline{\\left(\\overline{\\chi_1(a)}\\frac{X^\\rho}{\\rho}\\right)}
   = \\overline{\\chi_3(a)}\\frac{X^{\\overline{\\rho}}}{\\overline{\\rho}}
   $$

   となり、$z + \\overline{z} = 2\\operatorname{Re}(z) \\in \\mathbb{R}$より組の和$-\\bigl(\\overline{\\chi_1(a)}\\frac{X^\\rho}{\\rho} + \\overline{\\chi_3(a)}\\frac{X^{\\overline{\\rho}}}{\\overline{\\rho}}\\bigr)$は常に実数である。$\\blacksquare$
:::
`,e={};export{e as figures,n as rawExerciseMarkdown,$ as rawMarkdown};
