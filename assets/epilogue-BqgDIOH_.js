const $=`# <!--chtext:epilogue-->終章<!--/chtext--> リーマン予想の先に残る問い——双子素数と読書案内

奇素数を小さい順に並べると、$3, 5, 7, 11, 13, 17, 19$と続く。$20$以下の素数は$2$を含めてちょうど$\\pi(20) = 8$個あり、その中に$(3, 5)$、$(5, 7)$、$(11, 13)$、$(17, 19)$のように差がちょうど$2$で隣り合う**双子素数**（twin primes）の始点$n$が$4$個（$n = 3, 5, 11, 17$）も顔を出す。

<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->の無条件の素数定理が与えた比$\\pi(x)/\\operatorname{Li}(x) \\to 1$にとどまらず、$\\zeta(s)$のリーマン予想と<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->によって近似式$\\pi(x) = \\operatorname{Li}(x) + O(\\sqrt{x}\\log x)$が得られ、主項$\\operatorname{Li}(x)$との差$\\pi(x) - \\operatorname{Li}(x)$を平方根程度の誤差$O(\\sqrt{x}\\log x)$で抑えられるようになったのなら、隣り合う奇数の組$(n, n + 2)$が同時に素数になる現象も無数に捉えられるのではないか。あるいは逆に、なぜ零点の実部$\\operatorname{Re}(\\rho) = \\frac{1}{2}$をすべて押さえるだけでは双子素数の無限性に届かないのか。

<!--ref:least-nonresidue-primality#thm-89-4|第{n}章 定理 {n}.4-->[第89章 定理 89.4](./ch89-conductor-uniformity-and-primality-witnesses.md#thm-89-4)<!--/ref-->までで辿り着いたのは、ディリクレGRHと$\\zeta(s)$のリーマン予想が、固定した法$q$の算術級数、$\\mathbb{Q}$上の有限アーベル拡大のデデキントゼータ関数、そして絶対定数$C_2, C_3$によるすべての奇素数$p \\ge 3$の最小平方非剰余$n_p \\le C_2(\\log p)^2$やすべての奇合成数$n \\ge 9$の判定証人$\\ell \\le C_3(\\log n)^2$までを射程へ収めるという到達点であった。

しかし、ある範囲に素数がいくつあるかという問いと、$n$と$n + 2$という二つの数が同時に素数になるかを問う二点相関の間には本質的な溝がある。実際に$20$以下の自然数で、素数とは異なる単なる「印の付いた集合」の試算をしてみよう。$20$以下の素数$8$個のうち$19$を仮に合成数$15$へ入れ替えた集合$A = \\{2, 3, 5, 7, 11, 13, 15, 17\\}$を作ると、$20$以下の総数は同じ$8$個（途中の各$x \\le 20$でも$\\pi(x)$との差は高々$1$）のままである。ところが$n, n + 2 \\in A$となる差$2$の組は$(17, 19)$が消える代わりに$(13, 15)$と$(15, 17)$が増え、$20$以下の始点を数え直すと$n = 3, 5, 11, 13, 15$の$5$個へ変わる。

もちろんすべての$x$で$\\pi(x)$の厳密値が分かれば跳び$\\pi(n) - \\pi(n - 1) = 1$から素数の配置は完全に復元できるし、この小例はリーマン予想から双子素数予想が導けないことの証明でもない。ただ、誤差幅を伴う$\\pi(x)$の近似式が直接伝えるのはあくまで$1$点の総数の情報であり、$2$点の並び方まではそれだけで決まらないのである。

さらに同じ「リーマン予想の一般化」と呼ばれていても、ディリクレ$L$関数を越えた有理数体上のアーベル拡大でない数体（正規閉包のガロア群が非可換な数体）のデデキントゼータ関数、楕円曲線の$L$関数、あるいは零点の重複度や局所間隔の統計では、本書から導かれる範囲と別の形式証明の公開命題として検証された範囲、そしてなお未解決の問いとして残るものを厳密に切り分けなければならない。

2026年12月15日時点の整理として、一変数の評価から双子素数の問いを追う人は<!--ref:epilogue#sec-90-4|§{n}.4-->[§90.4](#sec-90-4)<!--/ref-->、数体への範囲と公開記録は<!--ref:epilogue#sec-90-1|§{n}.1-->[§90.1](#sec-90-1)<!--/ref-->〜<!--ref:epilogue#sec-90-3|§{n}.3-->[§90.3](#sec-90-3)<!--/ref-->、全17部を読み直す道筋は<!--ref:epilogue#sec-90-5|§{n}.5-->[§90.5](#sec-90-5)<!--/ref-->へ進める。順に自分の手で確かめていこう。

---

<a id="sec-90-1"></a>
## §90.1 ディリクレGRHの射程と実3次体$\\mathbb{Q}(\\sqrt[3]{2})$の非可換障壁

::: prereq
### 最小多項式の整性・複素埋め込みの延長と総実体 | <!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#def-55-1|定義 {n}.1-->[定義 55.1](./ch55-cm-fields-and-inert-primes.md#def-55-1)<!--/ref-->
有理数のうちの代数的整数は$\\mathbb{Z}$に限られること、有限次拡大の複素埋め込みが拡大次数通りに延長されること、すべての複素埋め込みが実となる総実体の定義、および総実体でもCM体でもない例としての$\\mathbb{Q}(\\sqrt[3]{2})$。

### 主要不等式からの帰着とアーベル拡大の分解 | <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->・<!--ref:abelian-dedekind-short-intervals#sec-88-2|第{n}章 §{n}.2-->[第88章 §88.2](./ch88-abelian-fields-and-short-interval-primes.md#sec-88-2)<!--/ref-->・<!--ref:abelian-dedekind-short-intervals#thm-88-1|第{n}章 定理 {n}.1-->[第88章 定理 88.1](./ch88-abelian-fields-and-short-interval-primes.md#thm-88-1)<!--/ref-->
文献の諸定理と補助法$q_0 = 18480 q'$を経て得られるディリクレGRH・RH、ガロア拡大・アーベル拡大の定式化、および有限アーベル拡大への応用。

### 算術級数・最小平方非剰余・合成数判定への帰結 | <!--ref:unconditional-consequences#thm-87-2|第{n}章 定理 {n}.2-->[第87章 定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->・<!--ref:least-nonresidue-primality#thm-89-2|第{n}章 定理 {n}.2-->[第89章 定理 89.2](./ch89-conductor-uniformity-and-primality-witnesses.md#thm-89-2)<!--/ref-->・<!--ref:least-nonresidue-primality#thm-89-4|定理 {n}.4-->[定理 89.4](./ch89-conductor-uniformity-and-primality-witnesses.md#thm-89-4)<!--/ref-->
固定した法$q$の算術級数評価、奇素数$p \\ge 3$の最小平方非剰余$n_p \\le C_2(\\log p)^2$、および奇合成数$n \\ge 9$の判定証人$\\ell \\le C_3(\\log n)^2$。
:::

### ディリクレGRHが届く範囲と実3次体$\\mathbb{Q}(\\sqrt[3]{2})$の壁

まず、本書の推論が文献の諸定理と合わせて何を導いたかを正確に確認しよう。<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->は、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の片側帰着と、**レヴェント・アルポゲ**（Levent Alpöge）らの原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)を圧縮・再構成した**ルーク・サーナウ**（Luke Sernau）の短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（解説は**マイケル・ルビンスタイン** Michael Rubinstein[\`[Rub26]\`](../references/bibliography.md#bib-rub26) v1.5.15）の諸定理を土台とし、任意の法$q' \\in \\mathbb{N}$を$q_0 = 18480 q'$へ引き上げてすべてのディリクレ指標に対するディリクレGRHと$\\zeta(s)$のRHを導いた。

この結論から、<!--ref:unconditional-consequences#thm-87-2|第{n}章 定理 {n}.2-->[第87章 定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->では固定した法$q$における算術級数の平方根誤差評価が得られ、<!--ref:abelian-dedekind-short-intervals#thm-88-1|第{n}章 定理 {n}.1-->[第88章 定理 88.1](./ch88-abelian-fields-and-short-interval-primes.md#thm-88-1)<!--/ref-->ではクロネッカー＝ウェーバーの定理（[\`[CFT20]\`](../references/bibliography.md#bib-cft20) Chapter I, Theorem 4.16）を介して$\\mathbb{Q}$上の任意の有限アーベル拡大のデデキントゼータRHが導かれた。さらに絶対定数$C_2, C_3$について、<!--ref:least-nonresidue-primality#thm-89-2|第{n}章 定理 {n}.2-->[第89章 定理 89.2](./ch89-conductor-uniformity-and-primality-witnesses.md#thm-89-2)<!--/ref-->ではすべての奇素数$p \\ge 3$に対し最小平方非剰余が$n_p \\le C_2(\\log p)^2$で抑えられ、<!--ref:least-nonresidue-primality#thm-89-4|定理 {n}.4-->[定理 89.4](./ch89-conductor-uniformity-and-primality-witnesses.md#thm-89-4)<!--/ref-->ではすべての奇合成数$n \\ge 9$に判定の証人$\\ell \\le C_3(\\log n)^2$が存在することを示した。これとは別に[\`[LLS16]\`](../references/bibliography.md#bib-lls16)の係数$1$評価を合わせると、奇素数$p \\ge 5$では同Corollary 1.1より$n_p < (\\log p)^2$（例外は$p = 3$のみ）となり、奇合成数$n \\ge 9$でも、$n \\ge 3000$で$(\\log n)^2$未満の素因数がなければ同Theorem 1.1 (2)と<!--ch:least-nonresidue-primality-->[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->の真部分群による議論から$\\ell \\le (\\log n)^2$が得られ、あればその素因数自身が証人となり、残る$9 \\le n < 3000$は有限計算で確かめられる。これらはいずれもディリクレGRHの射程にある。

では、デデキントゼータ関数の積分解が止まる「アーベル拡大の境界」は、具体的にどの数体から先に現れるのだろうか。<!--ref:abelian-dedekind-short-intervals#sec-88-2|第{n}章 §{n}.2-->[第88章 §88.2](./ch88-abelian-fields-and-short-interval-primes.md#sec-88-2)<!--/ref-->ですでに定めた通り、$2$次体$\\mathbb{Q}(\\sqrt{d})$や円分体$\\mathbb{Q}(e(1/m))$は自身の共役をすべて含み、ガロア群が可換であるためアーベル拡大となった。たとえば$\\mathbb{Q}(\\sqrt{2})$は$X^2 - 2 = 0$の$2$根$\\pm\\sqrt{2}$をともに内に持つ。ところが$3$次体$K = \\mathbb{Q}(\\sqrt[3]{2}) \\subset \\mathbb{R}$に目を移すと、最小多項式$X^3 - 2$の$3$根のうち実根$\\sqrt[3]{2}$しか含まず、非実根$\\sqrt[3]{2}\\omega, \\sqrt[3]{2}\\omega^2$を欠いている。このとき$K$の対称性を測るには、すべての共役を含む最小の正規拡大すなわち**正規閉包**（normal closure）へ拡げてみる必要がある。複素数体$\\mathbb{C}$内の部分体としての正規性とアーベル性の定義を、以後の議論で使う埋め込みの言葉で再確認しておこう。

<a id="def-90-1"></a>
> **定義 90.1（$\\mathbb{C}$内の正規拡大・ガロア群・有限アーベル拡大）**
> $\\mathbb{Q} \\subseteq M \\subset \\mathbb{C}$を代数体とする（基礎事項は<!--ref:abelian-dedekind-short-intervals#sec-88-2|第{n}章 §{n}.2-->[第88章 §88.2](./ch88-abelian-fields-and-short-interval-primes.md#sec-88-2)<!--/ref-->も参照）。
>
> 1. **正規拡大とガロア拡大**
>    $M$のすべての複素埋め込み$\\iota\\colon M \\hookrightarrow \\mathbb{C}$に対して$\\iota(M) = M$が成り立つとき、$M/\\mathbb{Q}$を**正規拡大**（normal extension、標数$0$の有限次拡大では**ガロア拡大** Galois extensionともいう）と呼ぶ。また$K \\subseteq L \\subset \\mathbb{C}$が$K$のすべての複素埋め込みの像で生成される最小の正規拡大であるとき、$L$を$K$の**正規閉包**（normal closure）という。
> 2. **体自己同型群・ガロア群とアーベル拡大**
>    $M$上の$\\mathbb{Q}$を各点固定する体自己同型全体のなす群を$\\operatorname{Aut}(M/\\mathbb{Q})$と書く。$M/\\mathbb{Q}$が正規拡大であるとき、$\\operatorname{Gal}(M/\\mathbb{Q}) := \\operatorname{Aut}(M/\\mathbb{Q})$を$M/\\mathbb{Q}$の**ガロア群**（Galois group）という。$M/\\mathbb{Q}$が有限次正規拡大であって$\\operatorname{Gal}(M/\\mathbb{Q})$が可換群（アーベル群）になるとき、$M$およびその任意の部分体を$\\mathbb{Q}$上の有限**アーベル拡大**（abelian extension）と呼ぶ。

直ちに確かめられる通り、円分体$K_m = \\mathbb{Q}(e(1/m))$は拡大次数$\\varphi(m)$がどれほど大きくても、任意の埋め込みが$e(1/m)$を同じ$1$の原始$m$乗根$e(a/m) \\in K_m$へ送るため正規拡大であり、そのガロア群は可換群$(\\mathbb{Z}/m\\mathbb{Z})^\\times$に同型である。したがってたとえば$K_{18480}$は次数$\\varphi(18480) = 3840$でもアーベル拡大であり、そのデデキントゼータ関数はディリクレ$L$関数の積へ分解する。

これに対し、<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->で扱った実$3$次体$K := \\mathbb{Q}(\\sqrt[3]{2}) \\subset \\mathbb{R}$は、ここで「実」とは$\\mathbb{R}$内の部分体であることを指し、非実の複素埋め込みも$2$個もつため<!--ref:cm-fields-inert-primes#def-55-1|第{n}章 定義 {n}.1-->[第55章 定義 55.1](./ch55-cm-fields-and-inert-primes.md#def-55-1)<!--/ref-->の総実体（全実体）ではない。この$K$は拡大次数がわずか$3$であってもアーベル拡大の部分体にはならない。この事実を初等的に証明しよう。

<a id="prop-90-1"></a>
> **命題 90.1（$K = \\mathbb{Q}(\\sqrt[3]{2})$の非正規性と正規閉包$L$のガロア群$S_3$）**
> $\\alpha_1 := \\sqrt[3]{2} \\in \\mathbb{R}$、$\\omega := e(1/3) = \\frac{-1 + i\\sqrt{3}}{2}$とおき、実$3$次体$K := \\mathbb{Q}(\\alpha_1)$とその正規閉包（最小分解体）$L := \\mathbb{Q}(\\alpha_1, \\omega) \\subset \\mathbb{C}$を考える。
>
> 1. **既約性と非正規性**
>    $X^3 - 2$は$\\mathbb{Q}[X]$上既約であり、$[K : \\mathbb{Q}] = 3$かつ$[L : \\mathbb{Q}] = 6$である。また$K/\\mathbb{Q}$は正規拡大ではない。
> 2. **正規閉包のガロア群**
>    $L/\\mathbb{Q}$は正規拡大であり、$3$根の集合$\\{\\alpha_1, \\alpha_2, \\alpha_3\\}$（$\\alpha_2 := \\alpha_1\\omega,\\ \\alpha_3 := \\alpha_1\\omega^2$）への置換作用は群同型$\\operatorname{Gal}(L/\\mathbb{Q}) \\cong S_3$（$3$次対称群）を誘導する。とくに$\\operatorname{Gal}(L/\\mathbb{Q})$は非可換である。
> 3. **非アーベル性**
>    $K$は$\\mathbb{Q}$上のいかなる有限アーベル拡大の部分体でもない。

**証明.** **(1)** もし$X^3 - 2 \\in \\mathbb{Q}[X]$が有理根$r \\in \\mathbb{Q}$を持てば、$r$はモニック整数係数多項式$X^3 - 2$の根であるから代数的整数であり、<!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (2)の$\\mathcal{O}_K \\cap \\mathbb{Q} = \\mathbb{Z}$より$r \\in \\mathbb{Z}$となる。すると$r^3 = 2$より$r \\mid 2$すなわち$r \\in \\{\\pm 1, \\pm 2\\}$に限られるが、$r^3 \\in \\{\\pm 1, \\pm 8\\}$のいずれも$2$に等しくないため有理根を持たない。$3$次多項式が可約なら必ず$1$次因子すなわち根を持つため、$X^3 - 2$は$\\mathbb{Q}$上既約であり、$[K : \\mathbb{Q}] = 3$を得る。

$\\mathbb{C}$における$X^3 - 2$の相異なる$3$根は$\\alpha_1,\\ \\alpha_2 = \\alpha_1\\omega,\\ \\alpha_3 = \\alpha_1\\omega^2$である。ここで$\\operatorname{Im}(\\alpha_2) = \\frac{\\sqrt{3}}{2}\\sqrt[3]{2} \\ne 0$ゆえ$\\alpha_2 \\notin \\mathbb{R}$であり、$K \\subset \\mathbb{R}$に属さない。<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->の複素埋め込み延長により$K \\hookrightarrow \\mathbb{C}$には$\\alpha_1 \\mapsto \\alpha_2$なる埋め込み$\\iota$が存在し、$\\iota(K) \\not\\subseteq \\mathbb{R}$ゆえ$\\iota(K) \\ne K$となり、$K/\\mathbb{Q}$は正規拡大ではない。

さらに$\\omega$は$X^2 + X + 1 = 0$の根であり、すべての実数$x \\in \\mathbb{R}$で$x^2 + x + 1 = (x + \\frac{1}{2})^2 + \\frac{3}{4} > 0$となるため、$X^2 + X + 1$は実部分体$K \\subset \\mathbb{R}$に根を持たず$K[X]$で既約である。よって$[L : K] = 2$となり、基底の積から$[L : \\mathbb{Q}] = [L : K][K : \\mathbb{Q}] = 6$を得る。

**(2)** <!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->より$L$の複素埋め込み$\\iota\\colon L \\hookrightarrow \\mathbb{C}$はちょうど$[L : \\mathbb{Q}] = 6$個ある。任意の$\\iota$は$\\mathbb{Q}$を固定するため$\\iota(\\alpha_j)^3 = 2$かつ$\\iota(\\omega)^3 = 1$（しかも$\\iota(\\omega) \\ne 1$）を満たし、$\\iota(\\alpha_1), \\iota(\\alpha_2), \\iota(\\alpha_3) \\in \\{\\alpha_1, \\alpha_2, \\alpha_3\\} \\subset L$および$\\iota(\\omega) \\in \\{\\omega, \\omega^2\\} \\subset L$が従う。よって$\\iota(L) \\subseteq L$、次元比較から$\\iota(L) = L$となり$L/\\mathbb{Q}$は正規拡大で、$\\#\\operatorname{Gal}(L/\\mathbb{Q}) = 6$である。

各$\\sigma \\in \\operatorname{Gal}(L/\\mathbb{Q})$は集合$\\{\\alpha_1, \\alpha_2, \\alpha_3\\}$を単射ゆえ全単射として置換するため、群準同型$\\Phi\\colon \\operatorname{Gal}(L/\\mathbb{Q}) \\to S_3$が定まる。もし$\\Phi(\\sigma)$が恒等置換なら$\\sigma(\\alpha_1) = \\alpha_1$かつ$\\sigma(\\alpha_2) = \\alpha_2$であり、$\\omega = \\alpha_2/\\alpha_1$より$\\sigma(\\omega) = \\omega$となって$L = \\mathbb{Q}(\\alpha_1, \\omega)$全体を固定するため$\\sigma = \\operatorname{id}_L$となる。すなわち$\\Phi$は単射であり、位数比較$\\#\\operatorname{Gal}(L/\\mathbb{Q}) = 6 = \\#S_3$から同型$\\operatorname{Gal}(L/\\mathbb{Q}) \\cong S_3$が従う（具体的に$\\sigma_0(\\alpha_1) = \\alpha_2,\\ \\sigma_0(\\omega) = \\omega$と複素共役制限$\\tau_0(\\alpha_1) = \\alpha_1,\\ \\tau_0(\\omega) = \\omega^2$は$\\sigma_0(\\tau_0(\\alpha_1)) = \\alpha_2 \\ne \\alpha_3 = \\tau_0(\\sigma_0(\\alpha_1))$と非可換になる）。

**(3)** もし$K$が$\\mathbb{Q}$上のある有限正規拡大$M \\subseteq \\mathbb{C}$に含まれたと仮定しよう。$\\alpha_1 \\in K \\subseteq M$であり、$M$の正規性と<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->により$\\alpha_1 \\mapsto \\alpha_2$および$\\alpha_1 \\mapsto \\alpha_3$の埋め込みを$M \\hookrightarrow \\mathbb{C}$へ延ばせば像が$M$に一致するため$\\alpha_2, \\alpha_3 \\in M$、すなわち$L = \\mathbb{Q}(\\alpha_1, \\alpha_2, \\alpha_3) \\subseteq M$を得る。

$L \\subseteq M$のもとで$\\sigma_0, \\tau_0\\colon L \\hookrightarrow \\mathbb{C}$を改めて$M \\hookrightarrow \\mathbb{C}$へ延長した$\\widetilde{\\sigma}_0, \\widetilde{\\tau}_0$をとると、$M/\\mathbb{Q}$の正規性から両者は$\\operatorname{Gal}(M/\\mathbb{Q})$に属する。しかるに$\\alpha_1 \\in L \\subseteq M$上で

$$
\\widetilde{\\sigma}_0\\bigl(\\widetilde{\\tau}_0(\\alpha_1)\\bigr)
= \\sigma_0\\bigl(\\tau_0(\\alpha_1)\\bigr)
= \\alpha_2
\\ne \\alpha_3
= \\tau_0\\bigl(\\sigma_0(\\alpha_1)\\bigr)
= \\widetilde{\\tau}_0\\bigl(\\widetilde{\\sigma}_0(\\alpha_1)\\bigr)
$$

となるため、$\\operatorname{Gal}(M/\\mathbb{Q})$は可換になり得ない。よって$K$はいかなる有限アーベル拡大の部分体でもない。$\\blacksquare$

このように拡大次数が大きいこととガロア群の非可換性<!--mn:mn-90-1-->はまったく別の性質である。$K = \\mathbb{Q}(\\sqrt[3]{2}) \\subset \\mathbb{R}$自身は正規拡大ではなく、$X^3 - 2 = 0$の実根が$\\sqrt[3]{2}$の$1$個しかないため自己同型群$\\operatorname{Aut}(K/\\mathbb{Q}) = \\{\\operatorname{id}_K\\}$は自明であり、共役根全体の対称性は正規閉包$L = \\mathbb{Q}(\\sqrt[3]{2}, \\omega)$でガロア群$\\operatorname{Gal}(L/\\mathbb{Q}) \\cong S_3$となって現れる。命題 90.1 (3)で証明した通り$K$はいかなる有限アーベル拡大の部分体でもないため、円分体へ埋め込んでディリクレ$L$関数の積へ分解する<!--ref:abelian-dedekind-short-intervals#thm-88-1|第{n}章 定理 {n}.1-->[第88章 定理 88.1](./ch88-abelian-fields-and-short-interval-primes.md#thm-88-1)<!--/ref-->の道筋は$\\zeta_K(s)$に届かない。こうした非可換ガロア群（たとえば$S_3$の$2$次元既約表現）が関わる一般の数体を扱うには、<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->が覆う$1$次元のディリクレ指標の族を越えて、次節で見るアルティン$L$関数や一般数体のデデキントゼータ関数そのものへ踏み出す必要がある。

::: margin mn-90-1 | 次数と非可換性の違い | 拡大次数が大きいこととガロア群の非可換性
円分体$\\mathbb{Q}(e(1/18480))$は$\\mathbb{Q}$上$3840$次の巨大な体ですが、ガロア群$(\\mathbb{Z}/18480\\mathbb{Z})^\\times$が可換なため<!--ref:abelian-dedekind-short-intervals#thm-88-1|第{n}章 定理 {n}.1-->[第88章 定理 88.1](./ch88-abelian-fields-and-short-interval-primes.md#thm-88-1)<!--/ref-->で扱えます。逆に$\\mathbb{Q}(\\sqrt[3]{2})$はわずか$3$次でも正規拡大ではなく自己同型群は自明で、正規閉包$L = \\mathbb{Q}(\\sqrt[3]{2}, \\omega)$のガロア群が非可換群$S_3$になるため、同定理の道筋は届きません。
:::

---

<a id="sec-90-2"></a>
## §90.2 全数体デデキントゼータの二つの公開命題と同値性

::: prereq
### 一致の定理と逆ガンマ関数の整関数性 | <!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->
連結開領域上で一致する正則関数の一意性、および$1/\\Gamma(s)$が各非正整数に$1$位の零点を持つ整関数であること。

### 完備ヘッケ$L$関数と無限位数指標の区別 | <!--ref:dedekind-hecke#thm-56-1|第{n}章 定理 {n}.1-->[第56章 定理 56.1](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-1)<!--/ref-->・<!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref-->・<!--ref:hecke-l-functions#prop-57-1|命題 {n}.1-->[命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->
デデキントゼータ関数$\\zeta_K(s)$の絶対収束域とオイラー積、自明指標を含む完備ヘッケ$L$関数の有理型接続と極の位置、および無限位数ヘッケ量指標の扱い。

### 非アーベル体・全関数化監査・公開検証段階 | <!--ref:epilogue#prop-90-1|§{n}.1 命題 {n}.1-->[§90.1 命題 90.1](#prop-90-1)<!--/ref-->・<!--ref:lean-verification#sec-84-2|第{n}章 §{n}.2-->[第84章 §84.2](./ch84-lean-formal-verification.md#sec-84-2)<!--/ref-->・<!--ref:verification-stages#sec-86-4|第{n}章 §{n}.4-->[第86章 §86.4](./ch86-verification-stages.md#sec-86-4)<!--/ref-->
非可換な正規閉包を含む一般数体の例、Lean 4における全関数化の定義監査、および機械検証と査読・公式認定の段階区分。
:::

前節（<!--ref:epilogue#sec-90-1|§{n}.1-->[§90.1](#sec-90-1)<!--/ref-->）で確かめた通り、2026年11月に公開されたアルポゲらの原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)およびサーナウの短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)から、直ちに一般の数体すべてのデデキントゼータ関数に対するリーマン予想（以下、数体のERHとも呼ぶ）が導かれるわけではない。ところが2026年12月に入ると、11月の成果とは別の系統・別の日付で、全数体のデデキントゼータ関数やアルティン$L$関数（第一の記録では有限位数のヘッケ$L$関数を含む）を標的とする二つの形式証明記録が相次いで公表された。

機械的な検証報告を正しく読み解くには、二つの記録のファイル名、定式化の細部、対象、および主張が成り立つ領域を混ぜずに点検する必要がある。まず第一の記録は、[\`[OAI26]\`](../references/bibliography.md#bib-oai26)（\`openai/math\`、2026年12月12日公開・論文日付12月11日、コミット版\`0a7d702ba75d\`）のfamily 384「The extended Riemann hypothesis for Dedekind zeta functions」である。

この記録の解説文書\`lean/docs/384.md\`と比較用ファイル\`ComparatorChallenges/ExtendedRiemannHypothesis.lean\`（第98〜111行）は、述語\`IsDedekindZeta\`と命題\`ExtendedRiemannHypothesis\`を定式化している。そこでは「任意の数体$K$と、$\\mathbb{C} \\setminus \\{1\\}$上で複素微分可能かつ$\\operatorname{Re}(s) > 1$でデデキントゼータ関数$\\zeta_K(s)$に一致する任意の全関数$Z\\colon \\mathbb{C} \\to \\mathbb{C}$に対し、開臨界帯$0 < \\operatorname{Re}(s) < 1$内の$Z$の零点はすべて$\\operatorname{Re}(s) = \\frac{1}{2}$を満たす」という**全称命題**が採用されている（ここでいう「全関数」は$\\mathbb{C}$全域で正則な整関数ではなく、Leanの規約により$s = 1$での値を含めすべての複素数に値がある写像を指す）。

注意すべき点として、この比較用命題の文自体には「そのような解析接続$Z$が存在すること」の主張は含まれておらず、極$s = 1$における関数値$Z(1)$も制約されていない。また同じfamily 384の\`HeckeArtin.lean\`（第28〜29行、第66〜69行、第102〜108行）には、有限個のオイラー因子を除いた場合も含めて二つの命題が置かれている。一方は有限位数のヘッケ指標に対する有理型接続の存在・開臨界帯内の正則性・開臨界帯零点の$\\operatorname{Re}(s) = \\frac{1}{2}$上への配置であり、もう一方は有限ガロア群の有限次元複素表現に対するアルティン$L$関数の有理型接続が存在し、開臨界帯$0 < \\operatorname{Re}(s) < 1$のうち臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$の外で正則かつ非零であることを要求する主張であって、後者の文単独では直線$\\operatorname{Re}(s) = \\frac{1}{2}$上の極までは排除しない。

MITの**アンドリュー・サザーランド**（Andrew Sutherland）による検証記録[\`[SutERH26]\`](../references/bibliography.md#bib-suterh26)（2026年12月12日公開、12月14日01:05 UTC更新；本書の確認基準日は12月15日時点）は、これらfamily 384の5命題すべてが標準3公理（\`propext\`, \`Classical.choice\`, \`Quot.sound\`）のみに依存し、命題比較と独立証明チェッカーの再検査を通過したことを報告している。

これとは別に第二の記録として、アルポゲ、匿名共同研究者、およびClaudeによる2026年12月7日公開の問題群に対して12月12日に検査側が受領した解答群を検証した、サザーランド\`project-zeros\`の2026年12月13日付個別検査報告[\`[SutZeros26]\`](../references/bibliography.md#bib-sutzeros26)がある。こちらの\`ExtendedRiemannHypothesis.lean\`の\`Statement\`は「任意の数体$F$に対し、ある整関数$Z\\colon \\mathbb{C} \\to \\mathbb{C}$が存在して、$\\operatorname{Re}(s) > 1$ならば$Z(s) = (s - 1)\\zeta_F(s)$が成り立ち、$\\operatorname{Re}(s) > 0$における$Z$の零点はすべて$\\operatorname{Re}(s) = \\frac{1}{2}$を満たす」という、極を除去した**存在命題**として書かれている。さらに同じ解答群に含まれる\`ArtinHolomorphy.lean\`の\`ArtinLSeries.ArtinConjecture\`は、上の\`HeckeArtin.lean\`とは異なり、非自明な既約複素表現に対するアルティン$L$関数が$\\mathbb{C}$全域の整関数へ解析接続されること（臨界線上を含む極の不在そのもの）を求めており、これらも機械検査を通過したと報告されている。

ここで、二つの記録の定式化がどこまで同じでどこから違うのかを、小さな試算で先に確かめよう。第一の記録\`family 384\`の述語\`IsDedekindZeta\`では$s = 1$の値が不問であるため、仮に$s = 1$だけ特別に$Z_0(1) := 0$（残りの$s \\ne 1$では正規の解析接続$\\zeta_K(s)$）とおいても、全関数$Z_0$は$\\mathbb{C} \\setminus \\{1\\}$で複素微分可能という仮定をそのまま通過する。すると$Z_0$は開臨界帯$0 < \\operatorname{Re}(s) < 1$の仮定には影響しない一方、もし条件域を$\\operatorname{Re}(s) > 0$全体へ拡げると$Z_0(1) = 0$が反例になってしまう。逆に第二の記録\`project-zeros\`の$Z$は、$(s - 1)\\zeta_F(s)$の整関数延長として$s = 1$で留数$\\kappa_F \\ne 0$をとり、なおかつ$\\operatorname{Re}(s) > 0$で零点を$\\operatorname{Re}(s) = \\frac{1}{2}$に限るため、開臨界帯$0 < \\operatorname{Re}(s) < 1$の主張だけでなく古典的な$\\operatorname{Re}(s) \\ge 1$の無零点性までひとまとめに抱えている。この境界を切り分けた上で、第一の記録の仮定を満たす解析接続$Z$と第二の記録の整関数$Z^*$が実際に存在すること、および両者の真の同値範囲が開臨界帯$0 < \\operatorname{Re}(s) < 1$にあることを、<!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref-->を土台に自分の手で証明しよう。

<a id="thm-90-1"></a>
> **定理 90.1（デデキントゼータ関数の$\\mathbb{C}\\setminus\\{1\\}$接続の存在と二命題の開臨界帯同値性）**
> 任意の代数体$K$（実埋め込み$r_1$個、代表複素埋め込み$r_2$個、拡大次数$n = r_1 + 2r_2 \\ge 1$）に対して次が成り立つ。
>
> 1. **解析接続と$s = 0, 1$での振る舞い**
>    <!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref--> (1)を自明指標$\\chi = \\mathbf{1}$（$\\tau = 0$）に適用すると、$\\zeta_K(s)$は$\\mathbb{C} \\setminus \\{1\\}$上の正則関数へ一意的に接続され、$s = 1$に非零の留数$\\kappa_K \\ne 0$をもつ$1$位の極を持つ（$s = 0$の完備関数の単純極はガンマ因子により打ち消される）。したがって、任意の複素数$c \\in \\mathbb{C}$に対して$Z_c(s) := \\zeta_K(s)\\ (s \\ne 1),\\ Z_c(1) := c$とおいた全関数$Z_c\\colon \\mathbb{C} \\to \\mathbb{C}$は第一の記録の仮定を満たし、また$Z^*(s) := (s - 1)\\zeta_K(s)\\ (s \\ne 1),\\ Z^*(1) := \\kappa_K$は整関数となって$\\operatorname{Re}(s) > 1$で$(s - 1)\\zeta_K(s)$に一致する。
> 2. **開臨界帯における二命題の同値性**
>    全関数$Z_1\\colon \\mathbb{C} \\to \\mathbb{C}$が$\\mathbb{C} \\setminus \\{1\\}$上で正則かつ$\\operatorname{Re}(s) > 1$で$\\zeta_K(s)$に一致し、整関数$Z_2\\colon \\mathbb{C} \\to \\mathbb{C}$が$\\operatorname{Re}(s) > 1$で$(s - 1)\\zeta_K(s)$に一致するならば、任意の$s \\in \\mathbb{C} \\setminus \\{1\\}$で
>
>    $$
>    Z_2(s) = (s - 1)\\,Z_1(s)
>    $$
>
>    が成り立つ。とくに開臨界帯$0 < \\operatorname{Re}(s) < 1$では$Z_1(s) = 0 \\iff Z_2(s) = 0$が成立するため、第一の記録の命題（$Z_1$の開臨界帯零点が$\\operatorname{Re}(s) = \\frac{1}{2}$上に限ること）と、$Z_2$の開臨界帯零点が$\\operatorname{Re}(s) = \\frac{1}{2}$上に限ることとは同値である。

**証明.** **(1)** $[K : \\mathbb{Q}] = r_1 + 2r_2 \\ge 1$より$r_1 + r_2 \\ge 1$である。<!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref--> (1)を自明指標$\\chi = \\mathbf{1}$（$\\tau = 0$）に適用すると、完備関数$\\widehat{L}(s, \\mathbf{1}) = L_\\infty(s, \\mathbf{1})\\zeta_K(s)$は$\\mathbb{C} \\setminus \\{0, 1\\}$で正則かつ$s = 0$と$s = 1$に単純極を持つ有理型関数として全平面へ接続される。ここで無限素点因子は

$$
L_\\infty(s, \\mathbf{1}) = \\pi^{-r_1 s/2}\\Gamma\\!\\left(\\frac{s}{2}\\right)^{r_1} \\cdot 2^{r_2}(2\\pi)^{-r_2 s}\\Gamma(s)^{r_2}
$$

である。<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (2)より$1/\\Gamma(w)$は$w \\in \\mathbb{Z}_{\\le 0}$のみを単純零点とする整関数であるから、$L_\\infty(s, \\mathbf{1})^{-1}$も整関数である。

$s = 0$の近傍では$1/\\Gamma(s/2)$と$1/\\Gamma(s)$の各々が$s = 0$に$1$位の零点を持つため、積$L_\\infty(s, \\mathbf{1})^{-1}$は$s = 0$に$r_1 + r_2 \\ge 1$位の零点を持つ。したがって$\\zeta_K(s) = \\widehat{L}(s, \\mathbf{1})L_\\infty(s, \\mathbf{1})^{-1}$は$s = 0$で$1$位の極が少なくとも$1$個の零点で打ち消されて正則になる（零点位数は$r_1 + r_2 - 1 \\ge 0$、詳しくは<!--ref:hecke-l-functions#sec-57-3|第{n}章 §{n}.3-->[第57章 §57.3](./ch57-hecke-characters-and-l-functions.md#sec-57-3)<!--/ref-->）。

一方$s = 1$では$\\Gamma(\\frac{1}{2}) = \\sqrt{\\pi},\\ \\Gamma(1) = 1$より$L_\\infty(1, \\mathbf{1}) = \\pi^{-r_2} \\ne 0$と有限非零である。ゆえに$\\widehat{L}(s, \\mathbf{1})$の$s = 1$における単純極がそのまま残り、$\\zeta_K(s)$は$\\mathbb{C} \\setminus \\{1\\}$上正則で$s = 1$に留数$\\kappa_K \\ne 0$の単純極を持つ。$s = 1$での値$Z_c(1) = c$の選択は$\\mathbb{C} \\setminus \\{1\\}$上の正則性に影響せず、$(s - 1)\\zeta_K(s)$は$s = 1$で除去可能特異点を持つため$Z^*(1) = \\kappa_K$で整関数となる。

**(2)** 領域$\\Omega := \\mathbb{C} \\setminus \\{1\\}$は連結な開集合であり、$\\{\\operatorname{Re}(s) > 1\\} \\subset \\Omega$はその空でない開部分集合である。仮定より$(s - 1)Z_1(s)$と$Z_2(s)$はともに$\\Omega$上で正則であり、$\\operatorname{Re}(s) > 1$上では双方とも$(s - 1)\\zeta_K(s)$に一致する。

したがって一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）により、$\\Omega$全域で$Z_2(s) = (s - 1)Z_1(s)$が成り立つ。開臨界帯$0 < \\operatorname{Re}(s) < 1$に属する任意の点$s$は$s \\in \\Omega$かつ$s - 1 \\ne 0$を満たすため、$(s - 1)Z_1(s) = 0 \\iff Z_1(s) = 0$が成り立ち、$Z_1(s) = 0 \\iff Z_2(s) = 0$を得る。(1)より両方の仮定を満たす$Z_1, Z_2$が少なくとも$1$組ずつ存在するため、開臨界帯内の零点配置に関する両者の結論は同値である。$\\blacksquare$

なお、第二の記録の\`Statement\`が条件域を$\\operatorname{Re}(s) > 0$全体（$\\operatorname{Re}(s) \\ge 1$を含む）としている点には注意しよう。開臨界帯では$Z_1(s) = 0 \\iff Z_2(s) = 0$であるが、$Z_c(1) = 0$と選んでも$Z_1$側の仮定は満たされるのに対し、$Z^*$のほうは$Z^*(1) = \\kappa_K \\ne 0$かつ古典的な$\\operatorname{Re}(s) \\ge 1$無零点性も含んでいる（<!--ex:epilogue#exr-90-2|問題 {n}.2-->[問題 90.2](../exercises/ex90.md#exr-90-2)<!--/ex-->）。

さらに大切な射程の限定を確認しておこう。2026年12月の両記録が直接の対象としたのはデデキントゼータ関数と有限次元ガロア表現のアルティン$L$関数、ならびにfamily 384のヘッケ項における**有限位数**の指標までであり、<!--ref:hecke-l-functions#prop-57-1|第{n}章 命題 {n}.1-->[第57章 命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->で扱った無限位数のヘッケ量指標や、一般の保型形式・楕円曲線に付随する高次$L$関数のすべてまで広がったわけではない。

また、2026年12月15日時点のこれらの記録は、<!--ch:verification-stages-->[第86章](./ch86-verification-stages.md)<!--/ch-->で整理した公開検証の6段階に照らせば、形式証明の公開とカーネル・独立チェッカーによる機械検証の通過報告の段階にある。人間による数学的解読と精査、学術誌の査読付き出版、そしてクレイ数学研究所の公式認定（[\`[CMI26]\`](../references/bibliography.md#bib-cmi26)）とは別個の段階として区別して受け止めなければならない。

---

<a id="sec-90-3"></a>
## §90.3 もう一つのアルティン予想と零点位置の先

::: prereq
### 非自明零点の位数と零点個数公式$N(T)$ | <!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#thm-17-3|定理 {n}.3-->[定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->
非自明零点の重複度$\\operatorname{ord}_\\rho(\\xi)$、および高さ$T$までの計数公式$N(T) = \\frac{T}{2\\pi}\\log\\frac{T}{2\\pi} - \\frac{T}{2\\pi} + O(\\log T)$。

### 有限体の形式微分・巡回乗法群とラグランジュの定理 | <!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref-->・<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref-->・<!--ref:finite-fields#lem-33-2|補題 {n}.2-->[補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->・<!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref-->
フェルマーの小定理、導関数による単根判定、有限乗法群$\\mathbb{F}_p^\\times$の巡回性と原始根、および部分群に対するラグランジュの定理。

### 素数部分集合の相対自然密度 | <!--ref:primes-in-progressions#def-47-1|第{n}章 定義 {n}.1-->[第47章 定義 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#def-47-1)<!--/ref-->
素数部分集合$\\mathcal{A} \\subseteq \\mathcal{P}$に対する相対自然密度$\\delta_{\\mathrm{nat}}(\\mathcal{A}) = \\lim_{x \\to \\infty}\\frac{\\pi_{\\mathcal{A}}(x)}{\\pi(x)}$の定義。

### 無限位数ヘッケ量指標と楕円曲線の係数比較 | <!--ref:hecke-l-functions#prop-57-1|第{n}章 命題 {n}.1-->[第57章 命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->・<!--ref:mass-inner-product-theta#col-65-01|第{n}章 コラム-->[第65章 コラム](./ch65-mass-inner-product-and-genus-theta.md#col-65-01)<!--/ref-->
$\\mathbb{Q}(i)$上の無限位数ヘッケ量指標の例、および楕円曲線$y^2 = x^3 + x^2 - x$の有理点と保型形式係数の対応。
:::

### 素数法の原始根とホーリイの条件付き定理

前々節（<!--ref:epilogue#sec-90-1|§{n}.1-->[§90.1](#sec-90-1)<!--/ref-->）および前節（<!--ref:epilogue#sec-90-2|§{n}.2-->[§90.2](#sec-90-2)<!--/ref-->）で見たアルティン$L$関数とその正則性の問題とは別に、同じエミール・アルティンの名を冠した従来の著名な問いとして**アルティンの原始根予想**（Artin's primitive root conjecture）がある。名前が同じであっても、前者がガロア表現の$L$関数を扱う問題であるのに対し、こちらは整数$g$が素数$p$を法として乗法群$\\mathbb{F}_p^\\times$を単独で生成する（すなわち$g \\bmod p$が**原始根** primitive rootになる）素数が無限に存在するか、さらに素数全体の正の自然密度を占めるかという二つの段階をもつ整数論の問いである。

まず手計算で雰囲気を掴もう。平方数$g = m^2$や$g = -1$は除外する（$g = -1$は$p \\ge 5$で$(-1)^2 \\equiv 1 \\pmod p$となり位数$2 < p - 1$、平方数$g = m^2$は$p \\nmid m$の奇素数で$g^{(p-1)/2} \\equiv m^{p-1} \\equiv 1 \\pmod p$となり位数$\\le \\frac{p-1}{2}$）。そこで許される最小の正整数$g = 2$をとり、小さな奇素数$p$ごとに$\\mathbb{F}_p^\\times$での位数$\\operatorname{ord}_{\\mathbb{F}_p^\\times}(2)$を計算してみる。

- **$p = 7$（非原始根）**
  $p - 1 = 6$に対し、$2^1 \\equiv 2,\\ 2^2 \\equiv 4,\\ 2^3 \\equiv 1 \\pmod 7$となるため位数は$3 < 6$であり、素因数$q = 2 \\mid 6$について$2^{6/2} \\equiv 1 \\pmod 7$に引っかかる。
- **$p = 11$（原始根）**
  $p - 1 = 10$の素因数は$2, 5$であり、$2^{10/2} = 32 \\equiv 10 \\not\\equiv 1 \\pmod{11}$かつ$2^{10/5} = 4 \\not\\equiv 1 \\pmod{11}$の双方を通過するため、位数は$10 = 11 - 1$である。
- **$p = 43$（$q = 3$による脱落）**
  $p - 1 = 42 = 2 \\cdot 3 \\cdot 7$において、$2^7 = 128 \\equiv -1 \\pmod{43}$より$q = 2$では$2^{21} \\equiv (-1)^3 = -1 \\not\\equiv 1$、$q = 7$でも$2^6 = 64 \\equiv 21 \\not\\equiv 1$となる。ところが$q = 3$に対して$2^{14} = (2^7)^2 \\equiv (-1)^2 = 1 \\pmod{43}$となり、実際$20^3 = 8000 = 186 \\cdot 43 + 2 \\equiv 2 \\pmod{43}$と$2$が法$43$の$3$乗数になっているため、位数は$14$にとどまり原始根にならない。

この脱落の機構が、そのまま<!--ref:epilogue#sec-90-1|§{n}.1-->[§90.1](#sec-90-1)<!--/ref-->の数体$L_3 = \\mathbb{Q}(e(1/3), \\sqrt[3]{2})$へ直結する。任意の奇素数でこれを確かめる補題を証明しよう。

<a id="lem-90-1"></a>
> **補題 90.1（素数法における原始根判定と冪根分解条件）**
> 整数$g \\in \\mathbb{Z}$と奇素数$p \\nmid g$をとる。
>
> 1. **原始根の必要十分条件**
>    $\\operatorname{ord}_{\\mathbb{F}_p^\\times}(g \\bmod p) = p - 1$であることと、$p - 1$を割り切るすべての素数$q$に対して$g^{(p - 1)/q} \\not\\equiv 1 \\pmod p$であることは同値である。
> 2. **素数$q$による障害と多項式の完全分解**
>    素数$q$（$p \\nmid qg$）に対し、次の$2$条件は同値である。
>    - (a) $q \\mid (p - 1)$かつ$g^{(p - 1)/q} \\equiv 1 \\pmod p$。
>    - (b) $\\mathbb{F}_p[X]$において$X^q - 1$と$X^q - g$がともに相異なる$1$次因子の積へ分解する。

**証明.** **(1)** $d := \\operatorname{ord}_{\\mathbb{F}_p^\\times}(g \\bmod p)$とおく。<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (1)より$d \\mid (p - 1)$かつ$g^m \\equiv 1 \\pmod p \\iff d \\mid m$である。もし$d = p - 1$なら、$p - 1$の任意の素因数$q$に対し$\\frac{p - 1}{q} < p - 1 = d$ゆえ$d \\nmid \\frac{p - 1}{q}$、したがって$g^{(p - 1)/q} \\not\\equiv 1 \\pmod p$。逆に$d < p - 1$なら$\\frac{p - 1}{d} \\ge 2$の素因数$q$を選べば$q \\mid (p - 1)$かつ$d \\mid \\frac{p - 1}{q}$となるため、$g^{(p - 1)/q} \\equiv 1 \\pmod p$が成り立つ。

**(2)** <!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (2)より$\\mathbb{F}_p^\\times$は位数$p - 1$の巡回群ゆえ原始根$\\gamma \\in \\mathbb{F}_p^\\times$が存在し、$g \\bmod p = \\gamma^r$（$r \\in \\mathbb{Z}$）と書ける。また$X^q - 1$と$X^q - g$の導関数はともに$qX^{q-1}$であり、仮定$p \\nmid qg$から$q \\not\\equiv 0 \\pmod p$ゆえその根は$X = 0$に限られ、かつ$g \\not\\equiv 0 \\pmod p$ゆえ$X = 0$はどちらの多項式の根でもない。したがって各多項式は導関数$qX^{q-1}$と共通根を持たず、重複根を持たない（<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (2)）。

**(a) $\\implies$ (b)**
$q \\mid (p - 1)$ゆえ$e := \\frac{p - 1}{q} \\in \\mathbb{N}$とおくと、$\\zeta := \\gamma^e \\in \\mathbb{F}_p^\\times$は位数$q$を持つから$1, \\zeta, \\dots, \\zeta^{q - 1}$は$\\mathbb{F}_p$内の$X^q - 1$の相異なる$q$個の根であり、$X^q - 1$は$1$次式の積に分解する。さらに$\\gamma^{re} \\equiv g^{(p - 1)/q} \\equiv 1 \\pmod p$と$\\operatorname{ord}(\\gamma) = p - 1 = qe$から$q \\mid r$すなわち$r = q r_0$となるため、$x_j := \\gamma^{r_0}\\zeta^j$（$0 \\le j < q$）は$\\mathbb{F}_p$内の$X^q - g$の相異なる$q$個の根を与え、$X^q - g$も完全分解する。

**(b) $\\implies$ (a)**
$X^q - 1$が$\\mathbb{F}_p$に相異なる$q$個の根を持つため、根全体の集合$H := \\{y \\in \\mathbb{F}_p^\\times : y^q = 1\\}$は要素数$q$をもち、$1^q = 1$、$(y_1 y_2)^q = y_1^q y_2^q = 1$、$(y^{-1})^q = (y^q)^{-1} = 1$により単位元・積・逆元で閉じて位数$p - 1$の有限アーベル群$\\mathbb{F}_p^\\times$の部分群をなす。よってラグランジュの定理（<!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref--> (1)）より$q \\mid (p - 1)$となる。また$X^q - g$の$\\mathbb{F}_p$上の根$x_0 = \\gamma^{r_0}$が存在するため$g \\equiv x_0^q \\pmod p$となり、フェルマーの小定理（<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)）より$g^{(p - 1)/q} \\equiv x_0^{p - 1} \\equiv 1 \\pmod p$を得る。$\\blacksquare$

$p \\nmid qg$のもとで補題 90.1 (2)(b)の「$\\mathbb{F}_p[X]$内で$X^q - 1$と$X^q - g$がともに完全分解すること」をクンマー拡大体$L_q := \\mathbb{Q}(e(1/q), g^{1/q})$における素数$p$の完全分解へ言い換える段階では、本書で未証明の代数的整数論の標準的な分解法則を借りる。詳しくは**ピーター・モレー**（Pieter Moree）の概説[\`[Mor12]\`](../references/bibliography.md#bib-mor12) 式(7)直後の解説を参照されたい（$g = 2, q = 3$なら<!--ref:epilogue#sec-90-1|§{n}.1-->[§90.1](#sec-90-1)<!--/ref-->の$L = \\mathbb{Q}(e(1/3), \\sqrt[3]{2})$である）。各素数$q$ごとの除外割合を包除原理で足し上げる際、無平方正整数$k \\in \\mathbb{N}$にわたる体族$L_k := \\mathbb{Q}(e(1/k), g^{1/k})$は$k = 1, 2$のようなアーベル拡大だけでなく非可換な場合を無数に含むため、それらの素数計数の誤差をすべて制御するには各$L_k$のデデキントゼータ関数のリーマン予想が要請される。

この条件付き帰着を確立した外部定理が、**クリストファー・ホーリイ**（Christopher Hooley）の1967年の定理[\`[Hoo67]\`](../references/bibliography.md#bib-hoo67)である（展開式の整理は[\`[Mor12]\`](../references/bibliography.md#bib-mor12) 式(9)を参照；本書では証明せず引用する）。同定理の正確な条件と結論は次の通りである：整数$g \\ne -1$が平方数でなく、**すべての無平方正整数$k \\in \\mathbb{N}$に対する数体$L_k = \\mathbb{Q}(e(1/k), g^{1/k})$のデデキントゼータ関数$\\zeta_{L_k}(s)$がリーマン予想を満たすと仮定する**と、$g \\bmod p$が原始根になる素数集合$\\mathcal{P}_g := \\{p \\in \\mathcal{P} : p \\nmid g,\\ \\operatorname{ord}_{\\mathbb{F}_p^\\times}(g \\bmod p) = p - 1\\}$の素数全体に占める相対自然密度は

$$
\\delta_{\\mathrm{nat}}(\\mathcal{P}_g)
= \\lim_{x \\to \\infty} \\frac{\\#\\{p \\in \\mathcal{P}_g : p \\le x\\}}{\\pi(x)}
= \\sum_{k=1}^\\infty \\frac{\\mu(k)}{[L_k : \\mathbb{Q}]} > 0 \\tag{90.1}
$$

となる（一般には異なる素数$q$の条件が独立でないため単純な積$\\prod_q \\bigl(1 - \\frac{1}{q(q - 1)}\\bigr)$には一致しない場合があり、$g = 2$と$g = -3$の違いは<!--ex:epilogue#exr-90-3|問題 {n}.3-->[問題 90.3](../exercises/ex90.md#exr-90-3)<!--/ex-->で手計算する）。本書が<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->で導いたディリクレGRHがすべての許容底$g$に対して一様に保証できるのはアーベル拡大に限られるため一般には$k = 1, 2$の範囲までであり、たとえば$g = 8 = 2^3,\\ k = 3$のように$g^{1/3} = 2 \\in \\mathbb{Q}$となって$L_3 = \\mathbb{Q}(e(1/3))$がアーベル体へ縮退する例外的な組を除けば、非可換となる一般の$k \\ge 3$（$g = 2, k = 3$の$S_3$など）には届かない。これに対して前節で整理した公開検証段階のもとで2026年12月の全数体デデキントゼータERHの公開命題と組み合わせれば、外部定理であるホーリイの定理の仮定が満たされ、式(90.1)の正の自然密度（したがって無限性も含む結論）に届く。

ただしここでも、無限性と正密度の段階、および同じ[\`[OAI26]\`](../references/bibliography.md#bib-oai26)に収められた別の記録を混同してはならない。\`overview.tex\` 029（2026年10月日付の原稿、family 029）は、各許容整数$g$ごとに定数$c_g > 0$が存在して十分大きなすべての実数$x$で二倍区間$(x, 2x)$内に少なくとも$c_g x / (\\log x)^2$個の$\\mathcal{P}_g$の素数が存在するという無限性の主張を扱っている<!--mn:mn-90-2-->。素数定理によれば$\\pi(2x) - \\pi(x) \\sim \\frac{x}{\\log x}$であるから、$c_g x / (\\log x)^2$の下界は無限性の主張であっても正の自然密度(90.1)は保証せず、また前節で触れたfamily 384に対する12月の検査記録[\`[SutERH26]\`](../references/bibliography.md#bib-suterh26)をfamily 029へ流用することもできない。

::: margin mn-90-2 | 無限性と正密度・検査対象の区別 | 無限性の主張を扱っている
$\\pi(2x) - \\pi(x)$が$x/\\log x$の規模であるのに対し、$c_g x / (\\log x)^2$は比率が$\\frac{c_g}{\\log x} \\to 0$になる下界です。無限に多くの原始根素数があることと、素数全体の正の割合を占めることとは別の命題であり、family 384の機械検査をfamily 029に流用してはいけません。
:::

### 零点の実部の先に残る問い——単純零点・GUE・BSD予想

ここまで見てきた通り、$\\zeta(s)$やディリクレ$L$関数、さらには数体のデデキントゼータ関数で「非自明零点の実部がすべて$\\frac{1}{2}$である」と分かっても、零点について知りたいことがすべて尽くされたわけではない。零点の**重複度**、**局所的な間隔の統計**、そして**中心点での零点位数と算術的対象の一致**は、実部$\\operatorname{Re}(\\rho) = \\frac{1}{2}$とは独立に立ち上がる問いである。

1. **単純零点予想とGUE局所統計**
   <!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->では零点の重複度$\\operatorname{ord}_\\rho(\\xi)$を込みにして計数したが、すべての非自明零点$\\rho$に対して$\\operatorname{ord}_\\rho(\\xi) = 1$（すなわち重根が一切ない）が成り立つかという**単純零点予想**（simple zero conjecture）は、RHから自動的に従う命題ではない。

   さらに<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->のリーマン＝フォン・マンゴルトの公式$N(T) = \\frac{T}{2\\pi}\\log\\frac{T}{2\\pi} - \\frac{T}{2\\pi} + O(\\log T)$の滑らかな主項を微分すれば、高さ$T$付近の連続する正の零点虚部$0 < \\gamma_1 \\le \\gamma_2 \\le \\cdots$の巨視的な平均間隔の尺度はおよそ$\\frac{2\\pi}{\\log(T/(2\\pi))}$となる（たとえば$T = 100$付近では$\\log\\frac{100}{2\\pi} \\approx 2.77$ゆえ平均間隔が約$2.27$である）。これに対して個々の零点ごとの局所間隔$\\gamma_{k+1} - \\gamma_k$をこの平均尺度で割って正規化した分布や多点相関がランダム行列理論の**GUE**（ガウス・ユニタリ・アンサンブル、Gaussian Unitary Ensemble）の予測と一致するかという問いは、実部$\\operatorname{Re}(\\rho) = \\frac{1}{2}$とは別の問題として残る。

   **エマヌエル・カルネイロ**（Emanuel Carneiro）、**ヴォラパン・チャンディー**（Vorrapan Chandee）、**フリードリヒ・リットマン**（Friedrich Littmann）、**マイカ・ミリノヴィッチ**（Micah B. Milinovich）の論文[\`[CCLM14]\`](../references/bibliography.md#bib-cclm14)序論が整理している通り、二点相関の帯制限された情報だけでは単純零点性や局所統計の全体までは決定できない。最も単純な模型として、ある整関数$F(s)$に対して$F(s)^2$を作ってみると、零点の集合$\\{s \\in \\mathbb{C} : F(s) = 0\\}$は$1$点も動かない。いま$0 < \\gamma \\le T$の零点が重複度込みで$M$個、相異なる高さとして$D$個（$1 \\le D \\le M$）あるとすれば、$F(s)^2$では同じ区間内に重複度込みで$2M$個・相異なる高さ$D$個の零点が並び、$2M - 1$個ある隣接間隔のうち$2M - D$個が$0$になる（$F$のその範囲の零点がすべて単純かつ虚部が互いに相異なる$D = M$のときでも全体の$\\frac{M}{2M - 1} > \\frac{1}{2}$が$0$に潰れ、重根や同じ高さの零点対があって$D < M$なら潰れる割合$\\frac{2M - D}{2M - 1}$はさらに増える）。この一例だけでも、零点の位置をすべて押さえるだけでは局所間隔の統計が一意に決まらないことが分かる（<!--ex:epilogue#exr-90-2|問題 {n}.2-->[問題 90.2](../exercises/ex90.md#exr-90-2)<!--/ex-->）。
2. **BSD予想（バーチ＝スウィンナートン・ダイアー予想）**
   もう一つの大きな未解決問題が、**アンドリュー・ワイルズ**（Andrew Wiles）による公式問題解説[\`[WilesBSD]\`](../references/bibliography.md#bib-wilesbsd)に記された**バーチ＝スウィンナートン・ダイアー予想**（Birch and Swinnerton-Dyer conjecture、**BSD予想**）である。有理数体$\\mathbb{Q}$上の楕円曲線$E$（たとえば<!--ref:mass-inner-product-theta#col-65-01|第{n}章 コラム-->[第65章 コラム](./ch65-mass-inner-product-and-genus-theta.md#col-65-01)<!--/ref-->で見た$y^2 = x^3 + x^2 - x$）に対し、各素数$p$での$\\mathbb{F}_p$-有理点個数から組み立てるハッセ＝ヴェイユ$L$関数$L(E, s)$は、算術的な正規化では関数等式$s \\leftrightarrow 2 - s$の臨界線が直線$\\operatorname{Re}(s) = 1$、対称の中心が実点$s = 1$に置かれる（解析的正規化の$s \\mapsto s + \\frac{1}{2}$平行移動に相当する）。

   モーデル＝ヴェイユの定理（[\`[WilesBSD]\`](../references/bibliography.md#bib-wilesbsd) p. 1）により$E$の有理点群$E(\\mathbb{Q})$は有限生成アーベル群$\\mathbb{Z}^r \\oplus E(\\mathbb{Q})_{\\mathrm{tors}}$の形をとり、その自由階数$r = \\operatorname{rank} E(\\mathbb{Q}) \\in \\mathbb{Z}_{\\ge 0}$が有理点の独立な無限位数の生成元の個数を表す。BSD予想の第一部（階数部分）は、中心点$s = 1$における解析的な零点位数と代数的な階数という二つの非負整数が一致すること、すなわち

   $$
   \\operatorname{ord}_{s=1} L(E, s) = \\operatorname{rank} E(\\mathbb{Q})
   $$

   を主張する。たとえば[\`[LMFDB20]\`](../references/bibliography.md#bib-lmfdb20)に収録された楕円曲線\`20.a3\`（$y^2 = x^3 + x^2 - x$）では$E(\\mathbb{Q})$が有限群で階数$r = 0$であり、中心値も$L(E, 1) \\approx 0.470729 \\ne 0$となって零点位数$0$と一致する。

   ここで二つの混同を避けなければならない<!--mn:mn-90-3-->。第$1$に、$L(E, s)$は重さ$2$の尖点形式に対応する$\\mathrm{GL}_2$の保型$L$関数であり（虚数乗法を持つ特別な楕円曲線であっても<!--ref:hecke-l-functions#prop-57-1|第{n}章 命題 {n}.1-->[第57章 命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->と同様の無限位数のヘッケ量指標となる）、本書のディリクレGRHからも<!--ref:epilogue#sec-90-2|§{n}.2-->[§90.2](#sec-90-2)<!--/ref-->の有限位数記録からもそのGRHは従わない。第$2$に、仮に$L(E, s)$のGRH（臨界帯内の零点がすべて臨界線$\\operatorname{Re}(s) = 1$上にあること）が分かったとしても、中心点$s = 1$は最初から臨界線$\\operatorname{Re}(s) = 1$の上の点であるため、その点での零点位数$\\operatorname{ord}_{s=1} L(E, s)$が$0, 1, 2, \\dots$のどの非負整数になるか、まして階数$r$という数と一致するかは零点の実部だけでは一切決まらない。

   ::: margin mn-90-3 | 中心点での位数と臨界線 | ここで二つの混同を避けなければならない
   BSD予想で問われる中心点$s = 1$（解析的正規化なら$s = \\frac{1}{2}$）は、最初から臨界線$\\operatorname{Re}(s) = 1$の上にある$1$点です。「臨界線から外れた零点がない」という零点位置の主張と、「中心点$s = 1$での零点位数という数が有理点群の階数$r$に等しい」というBSD予想とは、対象が直線への配置か非負整数の一致かという点で異なります。
   :::

   また、既知の定理と未解決の予想も区別しておこう。有理数体$\\mathbb{Q}$上の楕円曲線については、コリヴァギンらの定理（[\`[WilesBSD]\`](../references/bibliography.md#bib-wilesbsd) pp. 3–4）により「$L(E, 1) \\ne 0$ならば$\\operatorname{rank} E(\\mathbb{Q}) = 0$」（および$\\operatorname{ord}_{s=1} L(E, s) = 1$ならば$\\operatorname{rank} E(\\mathbb{Q}) = 1$）がすでに証明されている。したがって前者の対偶である「有理点$E(\\mathbb{Q})$が無限個あれば中心点が零点$L(E, 1) = 0$になること」は$\\mathbb{Q}$上の既知結果である一方、一般の階数$r$（とくに$2$以上を含む一般形）で零点位数と階数が一致するかというBSD予想全体はなお未解決である。

---

<a id="sec-90-4"></a>
## §90.4 短区間の対数隙間と篩の偶奇障壁

::: prereq
### 素因数指数・ディリクレ畳み込み・部分和分 | <!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->・<!--ref:arithmetic-abel#prop-2-1|命題 {n}.1-->[命題 2.1](./ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-2|定理 {n}.2-->[定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-3|定理 {n}.3-->[定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->
素因数分解指数の加法性$\\nu_p(mn) = \\nu_p(m) + \\nu_p(n)$、メビウスの恒等式$\\mathbf{1} * \\mu = \\delta_1$、反転公式$g = f * \\mathbf{1} \\iff f = g * \\mu$と対数分解$\\Lambda = -(\\mu\\log) * \\mathbf{1}$、および小数部分$\\{t\\} = t - \\lfloor t\\rfloor$とアーベルの部分和分。

### チェビシェフ関数・完全乗法性・級数尾部・素数定理 | <!--ref:prime-map#def-3-1|第{n}章 定義 {n}.1-->[第3章 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->・<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->・<!--ref:zeta-euler#def-4-2|定義 {n}.2-->[定義 4.2](./ch04-zeta-and-euler-product.md#def-4-2)<!--/ref-->・<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->
第2チェビシェフ関数$\\psi(x) = \\sum_{n \\le x}\\Lambda(n)$（$0 \\le x < 2$で$\\psi(x) = 0$）、正整数$R \\in \\mathbb{N}$に対する尾部評価$\\sum_{r > R} r^{-2} \\le R^{-1}$、完全乗法的関数の定義、および$x \\ge 2$に対する無条件の素数定理$\\psi(x) = x + o(x)$。

### $\\zeta(s)$の零点個数と算術級数・短区間の平方根誤差 | <!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->・<!--ref:unconditional-consequences#thm-87-2|第{n}章 定理 {n}.2-->[第87章 定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->・<!--ref:unconditional-consequences#sec-87-4|§{n}.4-->[§87.4](./ch87-consequences-for-primes.md#sec-87-4)<!--/ref-->・<!--ref:abelian-dedekind-short-intervals#thm-88-2|第{n}章 定理 {n}.2-->[第88章 定理 88.2](./ch88-abelian-fields-and-short-interval-primes.md#thm-88-2)<!--/ref-->
単位高さ区間内の$\\zeta(s)$の零点個数上界$O(\\log T)$、RH・ディリクレGRHのもとでの固定法の算術級数評価と法を動かした際の誤差上界の依存性、および短区間素数存在評価とルジャンドル予想の区間幅との対比。
:::

### ルジャンドル予想に残る対数因子と二点同時の素数条件

素数分布そのものに視線を戻そう。冒頭で掲げた問いの一つは、素数の個数が平方根程度の精度で読めるのになぜ素数の並び方の予想がなお残るのか、であった。まず$1$点の存在を問う**ルジャンドル予想**（Legendre's conjecture：すべての自然数$n \\in \\mathbb{N}$に対して$n^2 < p < (n + 1)^2$を満たす素数$p$が存在するか）を振り返ると、<!--ref:abelian-dedekind-short-intervals#thm-88-2|第{n}章 定理 {n}.2-->[第88章 定理 88.2](./ch88-abelian-fields-and-short-interval-primes.md#thm-88-2)<!--/ref-->で何が足りなかったかは量化条件を含めてはっきりしていた。

<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)の通り$\\zeta(s)$の非自明零点は単位高さ区間に高々$O(\\log T)$個という上界で抑えられ、零点間の相殺に踏み込まずこの上界を用いる明示公式の評価では、<!--ref:abelian-dedekind-short-intervals#thm-88-2|第{n}章 定理 {n}.2-->[第88章 定理 88.2](./ch88-abelian-fields-and-short-interval-primes.md#thm-88-2)<!--/ref--> (1)で全実数$u \\ge 2$について中心付き開区間$\\lvert p - u\\rvert < R(u)$（ドゥデク・グレニエ・モルテニの手法）を押さえても、また(2)で任意の固定定数$C > 1$と十分大きな$x \\ge x_0(C)$に対して片側開区間$\\bigl(x,\\, x + C\\sqrt{x}\\log x\\bigr)$に素数を保証しても、保証幅に$\\log x$の対数因子が残る（これは素数間隔の真の下界や対数因子の必要性を証明したものではなく、この評価手法の保証幅の上界にとどまる）。実際、(1)の全点評価を$n = 10$の中点$u_{10} = 110.5$に当てはめると保証半径$R(110.5) > 40$が区間$(10^2, 11^2) = (100, 121)$の半幅$10.5$をはみ出し、十分大きな$n$に対して(2)を$x = n^2$へ適用した保証幅$C\\sqrt{x}\\log x = C n\\log(n^2)$とルジャンドル区間幅$(n + 1)^2 - n^2 = 2n + 1$の比をとると$\\frac{C n\\log(n^2)}{2n + 1} \\sim C\\log n$（$n \\to \\infty$）となって、対数因子ひとつぶんの隙間が残る。

これに対し、冒頭の双子素数予想や**強いゴールドバッハ予想**（strong Goldbach conjecture：$2$より大きいすべての偶数$2N \\ge 4$が$2$つの素数の和$p_1 + p_2 = 2N$として表せるか）は、短い区間に$1$個の素数を探すルジャンドル予想とも質を異にする。なぜなら、これらは**二つの整数が同時に素数である**という二点相関を問うているからである。

素数全体の指示関数$\\mathbf{1}_{\\mathcal{P}}(n)$（$n \\in \\mathcal{P}$で$1$、$n = 1$や合成数・$2$乗以上の素数冪では$0$）を用いれば、素数冪を無断で混ぜない正確な計数関数は

$$
\\begin{aligned}
T_2(x) &:= \\sum_{1 \\le n \\le x} \\mathbf{1}_{\\mathcal{P}}(n)\\,\\mathbf{1}_{\\mathcal{P}}(n + 2), \\\\
G(2N) &:= \\sum_{n = 1}^{2N - 1} \\mathbf{1}_{\\mathcal{P}}(n)\\,\\mathbf{1}_{\\mathcal{P}}(2N - n) \\qquad (N \\in \\mathbb{N},\\ N \\ge 2)
\\end{aligned}
$$

と表される（明示公式で扱いやすいフォン・マンゴルト積$\\Lambda(n)\\Lambda(n + 2)$へ移すときの$(7, 9)$や$(25, 27)$のような素数冪対の誤差は<!--ex:epilogue#exr-90-4|問題 {n}.4-->[問題 90.4](../exercises/ex90.md#exr-90-4)<!--/ex-->で評価する）。

冒頭の$x = 20$の素数列へ戻れば、$20$以下の素数自体は$2, 3, 5, 7, 11, 13, 17, 19$の$\\pi(20) = 8$個ある一方、双子素数の始点を数える$T_2(20)$は$n = 3, 5, 11, 17$の$4$個、ゴールドバッハ対を数える$G(20)$は$(3, 17), (7, 13), (13, 7), (17, 3)$の$4$通りである。双子素数予想は$\\lim_{x \\to \\infty} T_2(x) = \\infty$、強いゴールドバッハ予想はすべての$N \\ge 2$で$G(2N) \\ge 1$を主張する。

### 篩の偶奇障壁——$x = 20$の計算とリウヴィル模型

なぜディリクレGRHによって任意の固定法$q$の算術級数で誤差$O_q(\\sqrt{x}(\\log x)^2)$（<!--ref:unconditional-consequences#thm-87-2|第{n}章 定理 {n}.2-->[第87章 定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->）が従っても、$T_2(x) \\to \\infty$や$G(2N) \\ge 1$がすぐには導けないのだろうか。その構造的な壁が**篩の偶奇障壁**（parity barrier in sieve theory）である。

ここで用語の落とし穴に注意しよう。偶奇障壁でいう「偶奇」とは、重複度を込めた**素因数の個数**$\\Omega(n) := \\sum_{p \\in \\mathcal{P}} \\nu_p(n)$（<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->の$p$進指数$\\nu_p(n)$の総和、$\\Omega(1) := 0$）の偶奇を指し、**リウヴィル関数**（Liouville function）$\\lambda(n) := (-1)^{\\Omega(n)}$の符号が核心になる。この意味での偶奇は二で割った余りとは異なる<!--mn:mn-90-4-->。

::: margin mn-90-4 | 偶奇障壁における偶奇の意味 | この意味での偶奇は二で割った余りとは異なる
篩法で区別しにくい「偶奇」とは、整数$n$自身が偶数か奇数か（$n \\bmod 2$）ではなく、素因数の個数$\\Omega(n)$の偶奇です。素数は$\\Omega(p) = 1$で奇、$2$素数の積は$\\Omega(p_1 p_2) = 2$で偶となるため、素因数の個数の偶奇を検出できない情報だけで両者を見分ける難しさがここにあります。
:::

定理を証明する前に、$x = 20$までを手で並べて様子を確かめよう。$1 \\le n \\le 20$の各整数について$\\Omega(n)$と$\\lambda(n) = (-1)^{\\Omega(n)}$、および二つの非負重み$w_+(n) := 1 + \\lambda(n),\\ w_-(n) := 1 - \\lambda(n)$を計算すると次の表になる。

| $n$ | 素因数分解 | $\\Omega(n)$ | $\\lambda(n)$ | $w_+(n) = 1 + \\lambda(n)$ | $w_-(n) = 1 - \\lambda(n)$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $1$ | $1$ | $0$ | $+1$ | $2$ | $0$ |
| $2, 3, 5, 7, 11, 13, 17, 19$ | 素数（$8$個） | $1$ | $-1$ | $0$ | $2$ |
| $4, 6, 9, 10, 14, 15$ | $2$素数の積（$6$個） | $2$ | $+1$ | $2$ | $0$ |
| $8, 12, 18, 20$ | $3$素数の積（$4$個） | $3$ | $-1$ | $0$ | $2$ |
| $16$ | $2^4$（$1$個） | $4$ | $+1$ | $2$ | $0$ |

数え上げると、$1 \\le n \\le 20$のうち$\\lambda(n) = +1$（$\\Omega(n)$が偶数）の整数は$1 + 6 + 1 = 8$個、$\\lambda(n) = -1$（$\\Omega(n)$が奇数）の整数は$8 + 4 = 12$個である。よってリウヴィル関数の部分和$L(x) := \\sum_{1 \\le n \\le x} \\lambda(n)$は$L(20) = 8 - 12 = -4$となる。そして極端なことに、$w_+(n) = 1 + \\lambda(n)$は素数でことごとく$0$になって**素数を一つも残さない**のに対し、$w_-(n) = 1 - \\lambda(n)$はすべての素数に$2$倍の重みを与える。

それにもかかわらず、$w_+$と$w_-$は「固定した整数$d$の倍数がどれだけ含まれるか」という篩の入力データにおいて、漸近的な主項が完全に一致する。なぜそうなるのかを、既習の定理だけから自力で証明しよう。

<a id="thm-90-2"></a>
> **定理 90.2（リウヴィル部分和$L(x) = o(x)$と偶奇篩模型の主項一致）**
> リウヴィル関数$\\lambda(n) := (-1)^{\\Omega(n)}$（$n \\in \\mathbb{N}$）と部分和$L(x) := \\sum_{1 \\le n \\le x} \\lambda(n)$（$x \\ge 1$、$0 \\le x < 1$で$L(x) := 0$）に対して次が成り立つ。
>
> 1. **平方因子分解とメビウス和表示**
>    すべての$n \\in \\mathbb{N}$で$\\lambda(n) = \\sum_{r^2 \\mid n} \\mu(n/r^2)$が成り立つ。したがって任意の実数$x \\ge 1$に対して、メルテンス関数$M(u) := \\sum_{1 \\le m \\le u} \\mu(m)$を用いて
>
>    $$
>    L(x) = \\sum_{1 \\le r \\le \\sqrt{x}} M\\!\\left(\\frac{x}{r^2}\\right)
>    $$
>
>    と表せる。
> 2. **無条件の漸近消滅$L(x) = o(x)$**
>    $\\lim_{x \\to \\infty} \\frac{L(x)}{x} = 0$（すなわち$L(x) = o(x)$）が成り立つ。
> 3. **非負重み$1 \\pm \\lambda(n)$の倍数分布一致**
>    任意の固定した正整数$d \\in \\mathbb{N}$と任意の実数$x \\ge 1$に対して
>
>    $$
>    \\sum_{\\substack{1 \\le n \\le x \\\\ d \\mid n}} \\bigl(1 \\pm \\lambda(n)\\bigr)
>    = \\left\\lfloor \\frac{x}{d}\\right\\rfloor \\pm \\lambda(d)\\,L\\!\\left(\\frac{x}{d}\\right)
>    = \\frac{x}{d} + o_d(x) \\qquad (x \\to \\infty) \\tag{90.2}
>    $$
>
>    が成り立つ（ここで示しているのは固定した$d$に対する倍数$d \\mid n$の個数の主項一致であり、一般の剰余類や$d$について一様な評価ではない）。

**証明.** **(1)** まず$\\lambda$の完全乗法性を確かめる。任意の$m, n \\in \\mathbb{N}$と各素数$p \\in \\mathcal{P}$に対し、<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->の指数加法性$\\nu_p(mn) = \\nu_p(m) + \\nu_p(n)$が成り立ち（有限個の素数を除き値は$0$）、両辺を$p \\in \\mathcal{P}$にわたって和をとると$\\Omega(mn) = \\Omega(m) + \\Omega(n)$を得る。したがって

$$
\\lambda(mn) = (-1)^{\\Omega(mn)} = (-1)^{\\Omega(m)}(-1)^{\\Omega(n)} = \\lambda(m)\\lambda(n)
$$

がすべての$m, n \\in \\mathbb{N}$について成り立ち（$\\lambda(1) = (-1)^0 = 1$）、$\\lambda$は<!--ref:zeta-euler#def-4-2|第{n}章 定義 {n}.2-->[第4章 定義 4.2](./ch04-zeta-and-euler-product.md#def-4-2)<!--/ref-->の意味で**完全乗法的**である。

次に約数和$(\\lambda * \\mathbf{1})(n) = \\sum_{d \\mid n} \\lambda(d)$を計算する。$n = 1$では$\\lambda(1) = 1 = \\mathbf{1}_{\\square}(1)$である。$n > 1$の素因数分解を$n = \\prod_{j=1}^k p_j^{e_j}$（相異なる素数$p_j$、$e_j \\ge 1$）とおくと、$n$の正の約数$d$は$d = \\prod_{j=1}^k p_j^{a_j}$（$0 \\le a_j \\le e_j$）と一意に表され、$\\lambda$の完全乗法性から$\\lambda(d) = \\prod_{j=1}^k (-1)^{a_j}$となる。積の分配則により約数和を因数分解すれば

$$
(\\lambda * \\mathbf{1})(n)
= \\sum_{d \\mid n} \\lambda(d)
= \\prod_{j=1}^k \\left(\\sum_{a_j = 0}^{e_j} (-1)^{a_j}\\right)
$$

を得る。ここで各因子$\\sum_{a=0}^{e_j} (-1)^a$は$e_j$が偶数なら$1$、奇数なら$0$に等しいため、積が$1$になるのはすべての$e_j$が偶数のときすなわち$n$が平方数のときに限り、そうでなければ$0$になる。ゆえにすべての$n \\in \\mathbb{N}$で$(\\lambda * \\mathbf{1})(n) = \\mathbf{1}_{\\square}(n)$（平方数なら$1$、そうでなければ$0$）が成り立つ。両辺にメビウスの反転公式（<!--ref:arithmetic-abel#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref--> (1)）を適用すると

$$
\\lambda(n)
= (\\mathbf{1}_{\\square} * \\mu)(n)
= \\sum_{k \\mid n} \\mathbf{1}_{\\square}(k)\\,\\mu\\!\\left(\\frac{n}{k}\\right)
= \\sum_{r^2 \\mid n} \\mu\\!\\left(\\frac{n}{r^2}\\right)
$$

を得る（各平方約数$k \\mid n$に対し$k = r^2$を満たす$r \\in \\mathbb{N}$は一意に定まる）。実数$x \\ge 1$に対し、条件「$1 \\le n \\le x$かつ$r^2 \\mid n$」は$m := n/r^2 \\in \\mathbb{N}$を介して「$1 \\le r \\le \\sqrt{x}$かつ$1 \\le m \\le x/r^2$」と$1$対$1$に対応するため、和の順序を交換して

$$
L(x)
= \\sum_{1 \\le n \\le x} \\sum_{r^2 \\mid n} \\mu\\!\\left(\\frac{n}{r^2}\\right)
= \\sum_{1 \\le r \\le \\sqrt{x}} \\sum_{1 \\le m \\le x/r^2} \\mu(m)
= \\sum_{1 \\le r \\le \\sqrt{x}} M\\!\\left(\\frac{x}{r^2}\\right)
$$

が従う。

**(2)** 証明は、①$\\mu\\log$で重みを付けて$\\psi$へつなぐ段階、②部分和分で重みを外して$M(u) = o(u)$を得る段階、③(1)の和で$r$の尾部を落として$L(x) = o(x)$を導く段階、の三段に分けて進める。

まず第$1$段として、<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->の畳み込みと無条件の素数定理から$\\sum_{1 \\le n \\le u}\\mu(n)\\log n = o(u\\log u)$（$u \\to \\infty$）を示す。$(\\mu\\log)(n) := \\mu(n)\\log n$とおくと、<!--ref:arithmetic-abel#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref--> (2)の$\\Lambda(n) = -\\sum_{d \\mid n}\\mu(d)\\log d$は$\\Lambda = -(\\mu\\log) * \\mathbf{1}$と表せる。両辺に右から$\\mu$を畳み込めば、<!--ref:arithmetic-abel#prop-2-1|第{n}章 命題 {n}.1-->[第2章 命題 2.1](./ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref-->の結合律・交換律と$\\mathbf{1} * \\mu = \\delta_1$より$\\mu\\log = -\\mu * \\Lambda$、すなわち$\\mu(n)\\log n = -\\sum_{d \\mid n}\\mu(d)\\Lambda(n/d)$が成り立つ。実数$u \\ge 1$に対し$n = dm$の組で和の順序を交換し、<!--ref:prime-map#def-3-1|第{n}章 定義 {n}.1-->[第3章 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->の$\\psi(t) = \\sum_{1 \\le m \\le t}\\Lambda(m)$を用いれば、

$$
\\begin{aligned}
\\sum_{1 \\le n \\le u} \\mu(n)\\log n
&= -\\sum_{1 \\le d \\le u} \\mu(d) \\sum_{1 \\le m \\le u/d} \\Lambda(m) \\\\
&= -\\sum_{1 \\le d \\le u} \\mu(d)\\,\\psi\\!\\left(\\frac{u}{d}\\right)
\\end{aligned}
$$

を得る。また<!--ref:arithmetic-abel#prop-2-1|第{n}章 命題 {n}.1-->[第2章 命題 2.1](./ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref--> (2)より$1 = \\sum_{1 \\le n \\le u}\\delta_1(n) = \\sum_{1 \\le n \\le u}\\sum_{d \\mid n}\\mu(d) = \\sum_{1 \\le d \\le u}\\mu(d)\\lfloor u/d\\rfloor$であり、小数部分$0 \\le \\{u/d\\} = \\frac{u}{d} - \\lfloor u/d\\rfloor < 1$（<!--ref:arithmetic-abel#sec-2-3|第{n}章 §{n}.3-->[第2章 §2.3](./ch02-arithmetic-and-abel-summation.md#sec-2-3)<!--/ref-->）と$\\lvert\\mu(d)\\rvert \\le 1$から

$$
\\begin{aligned}
\\left\\lvert u\\sum_{1 \\le d \\le u} \\frac{\\mu(d)}{d}\\right\\rvert
&= \\left\\lvert 1 + \\sum_{1 \\le d \\le u} \\mu(d)\\!\\left\\{\\frac{u}{d}\\right\\}\\right\\rvert \\\\
&\\le 1 + \\lfloor u\\rfloor
\\end{aligned}
$$

が成り立つ。

ここで$E(t) := \\psi(t) - t$（$t \\ge 1$）とおくと、上の和は$-\\sum_{1 \\le d \\le u}\\mu(d)\\psi(u/d) = -u\\sum_{1 \\le d \\le u}\\frac{\\mu(d)}{d} - \\sum_{1 \\le d \\le u}\\mu(d)E(u/d)$と分解される。<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref--> (1)より$t \\ge 2$で$E(t) = o(t)$（$t \\to \\infty$）であるから、任意の$\\varepsilon > 0$を一つ固定すると、ある閾値$Y = Y(\\varepsilon) \\ge 2$が存在してすべての$t \\ge Y$で$\\lvert E(t)\\rvert \\le \\varepsilon t$が成り立つ。一方、<!--ref:prime-map#def-3-1|第{n}章 定義 {n}.1-->[第3章 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->より$0 \\le t < 2$では$\\psi(t) = 0$であり、任意の$t \\in [1, Y]$で$0 \\le \\psi(t) \\le \\psi(Y)$ゆえ$\\lvert E(t)\\rvert \\le \\psi(Y) + Y$と初等的に有界である。

そこで$u \\ge \\max(2, Y) = Y$をとり、$E(u/d)$の和を$1 \\le d \\le u/Y$と$u/Y < d \\le u$に分ける。$1 \\le d \\le u/Y$では$u/d \\ge Y$ゆえ$\\lvert E(u/d)\\rvert \\le \\varepsilon u/d$であり、$t \\mapsto 1/t$の単調減少性から$\\sum_{1 \\le d \\le u}\\frac{1}{d} \\le 1 + \\int_1^u \\frac{dt}{t} = 1 + \\log u$となるため、寄与の絶対値は$\\varepsilon u(1 + \\log u)$以下である。また$u/Y < d \\le u$では引数$u/d$が$[1, Y]$に入るため、寄与の絶対値は$\\bigl(\\psi(Y) + Y\\bigr)\\lfloor u\\rfloor \\le \\bigl(\\psi(Y) + Y\\bigr)u = O_Y(u)$で抑えられる。ゆえに

$$
\\left\\lvert \\sum_{1 \\le n \\le u} \\mu(n)\\log n \\right\\rvert
\\le 1 + \\lfloor u\\rfloor + \\varepsilon u(1 + \\log u) + \\bigl(\\psi(Y) + Y\\bigr)u
$$

となる。両辺を$u\\log u > 0$で割り、固定した$\\varepsilon > 0$のもとで$u \\to \\infty$の上極限をとれば

$$
0 \\le \\limsup_{u \\to \\infty} \\frac{1}{u\\log u}\\left\\lvert \\sum_{1 \\le n \\le u} \\mu(n)\\log n \\right\\rvert
\\le \\varepsilon
$$

を得る。$\\varepsilon > 0$は任意であるから$\\varepsilon \\to 0+$として$\\sum_{1 \\le n \\le u}\\mu(n)\\log n = o(u\\log u)$が従う。

次に第$2$段として重み$\\log n$を外す。$u \\ge 2$に対し、<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (2)を$m_0 = 1,\\ a_n = 1,\\ f(t) = \\log t$（$A(t) = \\lfloor t\\rfloor$）へ適用すると$\\sum_{1 \\le n \\le u}\\log(u/n) = \\lfloor u\\rfloor\\log u - \\sum_{1 \\le n \\le u}\\log n = \\int_1^u \\frac{\\lfloor t\\rfloor}{t}\\,dt$となるから、$0 \\le \\lfloor t\\rfloor \\le t$と合わせて

$$
\\begin{aligned}
\\left\\lvert M(u)\\log u - \\sum_{1 \\le n \\le u} \\mu(n)\\log n \\right\\rvert
&\\le \\sum_{1 \\le n \\le u} \\log\\!\\left(\\frac{u}{n}\\right) \\\\
&= \\int_1^u \\frac{\\lfloor t\\rfloor}{t}\\,dt \\\\
&\\le u
\\end{aligned}
$$

となる。よって$\\lvert M(u)\\rvert \\le \\frac{1}{\\log u}\\bigl\\lvert\\sum_{1 \\le n \\le u}\\mu(n)\\log n\\bigr\\rvert + \\frac{u}{\\log u} = o(u)$となり、$M(u) = o(u)$が無条件に示された。ペロン積分路の移動による$M(u)$の定量評価は<!--ex:zero-free-classical-wall#exr-31-1|第{n}章 問題 {n}.1-->[第31章 問題 31.1](../exercises/ex31.md#exr-31-1)<!--/ex-->で扱ったが、ここでは定性的な相殺$M(u) = o(u)$だけで足り、また三角不等式よりすべての$u \\ge 1$で$\\lvert M(u)\\rvert \\le u$である。

最後に第$3$段として$r$の尾部を落とし$L(x) = o(x)$を導く。改めて任意の$\\varepsilon > 0$をとり、$\\frac{1}{R} < \\frac{\\varepsilon}{2}$を満たす正整数$R \\in \\mathbb{N}$を一つ固定する。$u \\to \\infty$で$M(u)/u \\to 0$ゆえ、ある閾値$U_0 \\ge 1$が存在してすべての$u \\ge U_0$で$\\lvert M(u)\\rvert < \\frac{\\varepsilon}{4} u$が成り立つ。

ここで$x \\ge R^2 U_0$となる任意の実数$x$をとると、$\\sqrt{x} \\ge R$であり、さらに$1 \\le r \\le R$を満たす各$r$について$\\frac{x}{r^2} \\ge \\frac{x}{R^2} \\ge U_0$となる。(1)の和を有限頭部$1 \\le r \\le R$と尾部$R < r \\le \\sqrt{x}$に分けると

$$
\\begin{aligned}
\\lvert L(x)\\rvert
&\\le \\sum_{r = 1}^{R} \\left\\lvert M\\!\\left(\\frac{x}{r^2}\\right)\\right\\rvert
+ \\sum_{R < r \\le \\sqrt{x}} \\left\\lvert M\\!\\left(\\frac{x}{r^2}\\right)\\right\\rvert \\\\
&\\le \\frac{\\varepsilon}{4} \\sum_{r = 1}^{R} \\frac{x}{r^2}
+ \\sum_{r > R} \\frac{x}{r^2}
\\end{aligned}
$$

を得る。ここで<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1)（$\\sum_{r=1}^\\infty r^{-2} < 2$および尾部評価$\\sum_{r > R} r^{-2} \\le \\sum_{r=R+1}^\\infty \\frac{1}{r(r - 1)} = \\frac{1}{R}$）を用いれば、

$$
\\frac{\\lvert L(x)\\rvert}{x}
\\le \\frac{\\varepsilon}{4}\\cdot 2 + \\frac{1}{R}
< \\frac{\\varepsilon}{2} + \\frac{\\varepsilon}{2}
= \\varepsilon
$$

となる。任意の$\\varepsilon > 0$で十分大きなすべての$x$に対し$\\lvert L(x)\\rvert/x < \\varepsilon$となるため、$L(x) = o(x)$が証明された。

**(3)** 固定した$d \\in \\mathbb{N}$と$x \\ge 1$に対し、$d \\mid n$を満たす$1 \\le n \\le x$は$n = dm$（$1 \\le m \\le x/d$）と一意に表せる。(1)で示した完全乗法性より$\\lambda(dm) = \\lambda(d)\\lambda(m)$ゆえ、

$$
\\begin{aligned}
\\sum_{\\substack{1 \\le n \\le x \\\\ d \\mid n}} \\bigl(1 \\pm \\lambda(n)\\bigr)
&= \\sum_{1 \\le m \\le x/d} 1 \\pm \\lambda(d)\\sum_{1 \\le m \\le x/d} \\lambda(m) \\\\
&= \\left\\lfloor \\frac{x}{d}\\right\\rfloor \\pm \\lambda(d)\\,L\\!\\left(\\frac{x}{d}\\right)
\\end{aligned}
$$

が成り立つ。$0 \\le \\frac{x}{d} - \\lfloor\\frac{x}{d}\\rfloor < 1$および(2)の$L(x/d) = o(x/d) = o_d(x)$より、右辺は$x \\to \\infty$で$\\frac{x}{d} + o_d(x)$となる。$\\blacksquare$

なお、上の$x = 20$の例でも(1)を検算できる：$\\sqrt{20} \\approx 4.47$ゆえ$r = 1, 2, 3, 4$に対し$M(20) = -3,\\ M(5) = -2,\\ M(2) = 0,\\ M(1) = 1$となり、和は$-3 - 2 + 0 + 1 = -4 = L(20)$と厳密に一致する。

ここで、定理 90.2が何を意味し、何を意味しないのかを誤解なく切り分けておこう。この定理は「いかなる数学的手法を用いても双子素数予想が解けない」と証明するものではなく、また定理 90.2 (3)の式(90.2)自体が示したのは**固定した$d$ごとの倍数集合上の個数の主項$\\frac{x}{d}$が$1 + \\lambda$と$1 - \\lambda$で一致する**という主項模型である（動く$d$にわたる残差総和の評価まで定理 90.2単独で与えたわけではない）。そのうえでこの模型は、制限された範囲の$d$にわたる倍数の主項$\\frac{x}{d}$と残差総和の上界だけを入力として素数を拾い上げようとする標準的な線形篩・組み合わせ篩の枠組みでは、素数を$0$個にする重み$1 + \\lambda$と$2$倍にする重み$1 - \\lambda$の差を主項から区別できないという偶奇障壁の核心を映し出している（同じ限界の分析は、**Polymath8b**の論文[\`[Pol14]\`](../references/bibliography.md#bib-pol14) §8でも詳しく論じられている）。

また、本書がディリクレGRHから直接得たのは固定した法$q$ごとの算術級数の平方根誤差評価（<!--ref:unconditional-consequences#thm-87-2|第{n}章 定理 {n}.2-->[第87章 定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->）と、法への依存を残した<!--ref:unconditional-consequences#sec-87-4|第{n}章 §{n}.4-->[第87章 §87.4](./ch87-consequences-for-primes.md#sec-87-4)<!--/ref-->の法ごとの誤差上界である。たとえば各法$d$ごとに$\\gcd(a, d) = 1$を満たす剰余類をとり、$\\psi(x; d, a) - \\frac{x}{\\varphi(d)}$に対する上界$O\\bigl(\\sqrt{x}\\log x\\log(d(x + 3))\\bigr)$を三角不等式のまま動く法$d \\le D$にわたって足し上げると、$O\\bigl(D\\sqrt{x}\\log x\\log(D(x + 3))\\bigr)$（$\\pi(x; d, a)$側でも部分和分を経て対数因子付きの$D\\sqrt{x}$規模）の**上界**が積み上がる。これはあくまで上界の合算であって実際の誤差総和がそれほど大きいとは言えないが、本書の法ごとの評価を単純に足す使い方では残差総和を主項より小さく保証できる分布水準$D$が$\\sqrt{x}$の手前にとどまり、標準的な篩の入力に載せても素因数の個数の偶奇を分けて双子素数の正の下界を出すところまでは届かない。

近年[\`[Pol14]\`](../references/bibliography.md#bib-pol14)を含む一団の素数間隔研究が有界間隔（$\\liminf_{n \\to \\infty}(p_{n+1} - p_n) \\le 246$）に到達できたのは、「幅の決まった多数の候補$(n + h_1, \\dots, n + h_k)$の中に**少なくとも$2$個**の素数がある」という問いへずらすことで偶奇障壁を迂回したためであり、$k = 2$の双子素数$(n, n + 2)$にはなお別の突破口が要る。これが、冒頭の問い——「素数の個数を平方根程度の誤差幅で近似できても、なぜ双子素数をすぐには見つけられないのか」——への答えである。

---

<a id="sec-90-5"></a>
## §90.5 テータリフトの展望と未来への読書案内

::: prereq
### 素数定理と誤差の同値性・片側帰着と実数補間 | <!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->・<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->・<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-1|第{n}章 定理 {n}.1-->[第81章 定理 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-1)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-2|定理 {n}.2-->[定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->・<!--ref:grh-rh-completion#sec-81-3|§{n}.3-->[§81.3](./ch81-two-scale-interpolation-and-grh-completion.md#sec-81-3)<!--/ref-->
無条件の素数定理と、RHと平方根誤差の同値性、ランダウの正値性定理に基づく補助法$q_0 = 18480 q'$の二次ひねり残差$R_{q_0}(u)$の片側帰着、実数への補間、および外部入力定理との切り分け。

### CMテータ原点微分の付値下界とベーレント球面 | <!--ref:inert-prime-divisibility#thm-67-1|第{n}章 定理 {n}.1-->[第67章 定理 67.1](./ch67-cm-normal-form-and-inert-divisibility.md#thm-67-1)<!--/ref-->・<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->
周期尺度$J$正規化による$p$進整性・不活性素数付値下界と、球面疎集合を用いた許容データの存在。

### 保型シーソー恒等式・余体積上界と算術的下界・二尺度分解 | <!--ref:seesaw-theta-chains#thm-71-2|第{n}章 定理 {n}.2-->[第71章 定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->・<!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->・<!--ref:covolume-simultaneous-index#def-74-3|定義 {n}.3-->[定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->・<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->・<!--ref:chain-determinant-hecke-ratios#thm-77-2|第{n}章 定理 {n}.2-->[第77章 定理 77.2](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-2)<!--/ref-->・<!--ref:height-product-formula#sec-78-2|第{n}章 §{n}.2-->[第78章 §78.2](./ch78-basis-completion-and-product-formula.md#sec-78-2)<!--/ref-->・<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->・<!--ref:main-inequality#thm-80-2|第{n}章 定理 {n}.2-->[第80章 定理 80.2](./ch80-main-inequality-and-completion.md#thm-80-2)<!--/ref-->
定数吸収による一斉等式$\\iota_\\xi(z_\\varphi) = B_{\\xi, \\Psi_\\xi}\\varphi$、終点像$\\Theta_1 y$の全自己同型に共通のグラム行列式対数上界$c$と同時整化尺度$\\delta$（定理A＋B）、終点像の非退化性、同じ独立列の$c + 2\\delta$を下から抑える算術的下界（定理C）、および合計残差の二尺度分解。

### 全関数化のもとでのLean命題定義の監査 | <!--ref:lean-verification#sec-84-2|第{n}章 §{n}.2-->[第84章 §84.2](./ch84-lean-formal-verification.md#sec-84-2)<!--/ref-->
命題の型シグネチャ・量化範囲・境界定義と数式の意味を照合する監査の技法。
:::

### 連鎖テータリフトを別の保型形式へ運ぶための課題

では、<!--ch:theta-kernels-seesaw..grh-rh-completion-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で組み立てた連鎖テータリフトの機構を、前々節で残った楕円曲線$L(E, s)$や一般の保型$L$関数（$\\mathrm{GL}_r$上の保型形式）へそのまま拡張できるだろうか。この拡張が可能かどうかもまた推測・展望に属する未解決の領域であるが、すでに学んだ道具に照らして「どこに新しい構成が必要か」を少なくとも3箇所、具体的に特定できる。

1. **片側帰着における非負重みと局所パラメータの制御**
   <!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->の帰着でランダウの正値性定理に直接使ったのは、対数主項と定数を引いた残差$R_{q_0}(u)$そのものの符号ではなく、片側上界$R_{q_0}(u) \\le u^{\\beta - 1}$により差$u(u^{\\beta - 1} - R_{q_0}(u))$が十分大きな実数$u \\ge X_d$で非負になることであった。各項の重みが非負であるだけではこの差の非負性は出ず、その片側上界自体は別途示す必要があった。他方で、二次指標$\\chi_{-d}$が実数値かつ値域$\\{0, \\pm 1\\}$をとり、$1 - \\chi_{-d}(n) \\in \\{0, 1, 2\\}$となって各項の重み$\\Lambda(n)(1 - \\chi_{-d}(n))\\mathbf{1}_{n \\equiv 1 \\pmod{q_0}} \\ge 0$がすべての$n$で実数かつ非負になる事実は、残差$R_{q_0}(u)$を実数値に保ち非負重みの素数冪和として扱う前提になっていた。しかし一般の$\\mathrm{GL}_r$（$r \\ge 2$）の保型$L$関数では、ディリクレ係数や佐武パラメータが実数とは限らないうえ、大きさも最初から$1$以下に抑えられているとは限らない（一般のラマヌジャン予想自体が大問題である）。また、ランキン＝セルバーグ畳み込み$L(s, \\pi \\times \\widetilde{\\pi})$で非負係数を作ると$L$関数の次数が$r^2$に増えるため、極と零点密度の分離を組み立て直す必要がある。
2. **近似等長性・二次モーメントと二重化局所因子の延長**
   <!--ch:theta-kernels-seesaw..chain-determinant-hecke-ratios-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->では、ユニタリ双対対の上下の鎖が<!--ref:seesaw-theta-chains#thm-71-2|第{n}章 定理 {n}.2-->[第71章 定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->の一斉等式で結ばれ、下段の二次モーメントによる独立列抽出（定理B）と、ラリス二重化内積公式（[\`[Ral84]\`](../references/bibliography.md#bib-ral84)）によるグラム行列式比への目標ヘッケ$L$値比の出力が噛み合っていた。別の保型形式の族を標的にするには、鎖の長さ$m$と空間の階数が増大するもとでも近似等長性と二次モーメントが崩れず、かつ分岐素点を含む局所ゼータ積分・局所因子から目的の$L$値比を抽出できる新たな双対対または周期公式が必要になる。
3. **CM周期正規化・$p$進整性と積公式の舞台**
   <!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->の上界と<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->の算術的下界（定理C）の結合は、CM体上の標準テータ核（<!--ref:inert-prime-divisibility#thm-67-1|第{n}章 定理 {n}.1-->[第67章 定理 67.1](./ch67-cm-normal-form-and-inert-divisibility.md#thm-67-1)<!--/ref-->）が持つCM周期尺度$J$での$p$進整性・不活性素数付値下界と、総定値ユニタリ群上の代数的保型形式の整構造を<!--ref:height-product-formula#sec-78-2|第{n}章 §{n}.2-->[第78章 §78.2](./ch78-basis-completion-and-product-formula.md#sec-78-2)<!--/ref-->の数体の積公式に載せ、全自己同型に共通のグラム行列式対数上界$c$と同時整化尺度$\\delta$の$2$倍との和$c + 2\\delta$を下から縛ることで機能した。たとえば上半平面上のマース尖点形式にもCM点における関数値自体は存在するが、それを同じ周期正規化で$\\iota_p\\colon \\mathbb{C} \\to \\mathbb{C}_p$を通じた代数的整性と積公式の枠組みに載せられる保証はなく、何で代替するかが未開拓の課題になる。

一方で、**アンドレ・ヴェイユ**（André Weil）のメタプレクティック表現[\`[Weil1964]\`](../references/bibliography.md#bib-weil1964)、**ロジャー・ハウ**（Roger Howe）の双対対[\`[How79]\`](../references/bibliography.md#bib-how79)、**スティーヴン・クドラ**（Stephen S. Kudla）のシーソー原理[\`[Kud84]\`](../references/bibliography.md#bib-kud84)が育ててきたテータ対応は、まさに**ロバート・ラングランズ**（Robert Langlands）がヴェイユ宛の1967年の手紙[\`[Lang67]\`](../references/bibliography.md#bib-lang67)で描いた**関手性**（functoriality）——ある群の保型表現や$L$関数を別の群へ移し替える大域的対応——の最も具体的な実現例である。連鎖テータリフトの幾何・算術の橋が関手性の網と交差することで、さらなる高次の$L$関数へ道が開かれる可能性は、今後の数論における魅力的な展望として開かれている<!--mn:mn-90-5-->。

::: margin mn-90-5 | 証明済みの範囲と将来の展望 | 今後の数論における魅力的な展望
ここで挙げた一般の保型$L$関数への拡張は、まだ証明が存在しない研究上の見通しです。<!--ch:cm-theta-behrend..grh-rh-completion-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で具体的に使えた「CM正規形」「総定値ユニタリ群の有限類集合」「実二次ひねりの非負重み」のどれを保ち何を置き換えるかが、次の探求の焦点になります。
:::

### 人とAIによる検証の次の仕事

研究の道具としての**証明支援系**（proof assistant）やAIとの協働に目を向けると、2026年11月〜12月の出来事は「自動証明が一つ通れば研究が終わる」のではなく、人と計算機の新たな分業が始まったことを示している。<!--ch:lean-verification..verification-stages-->[第84章](./ch84-lean-formal-verification.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->の視点と<!--ref:epilogue#sec-90-2|§{n}.2-->[§90.2](#sec-90-2)<!--/ref-->の実践から、次の仕事として少なくとも三つの課題が浮かぶ。

- **背景入力定理の形式化**
  2026年11月〜12月の形式証明は標準3公理への依存を監査したものの、個々の命題を人間が読む際には既存の教科書定理との対応づけが欠かせない。たとえば本書第VII部（<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）で用いた射影モデル（[\`[Poo06]\`](../references/bibliography.md#bib-poo06)）や有理性・関数等式（[\`[Han96]\`](../references/bibliography.md#bib-han96)）、あるいは<!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref-->（[\`[Paulin]\`](../references/bibliography.md#bib-paulin), [\`[RV99]\`](../references/bibliography.md#bib-rv99)）のような標準定理の全体系を汎用ライブラリへ整備し続ける地道な形式化が必要である。
- **仮定・境界条件・原文比較の点検**
  <!--ref:epilogue#sec-90-2|§{n}.2-->[§90.2](#sec-90-2)<!--/ref-->で実際に読み比べた通り、同じ「デデキントゼータのERH」であっても、[\`[OAI26]\`](../references/bibliography.md#bib-oai26)の\`IsDedekindZeta\`は解析接続の存在を仮定側に置いて$s = 1$の値を不問にする一方、[\`[SutZeros26]\`](../references/bibliography.md#bib-sutzeros26)の\`Statement\`は極を除去した整関数$(s - 1)\\zeta_F(s)$の存在と$\\operatorname{Re}(s) > 0$の零点の実部がすべて$\\frac{1}{2}$であることを主張する。また\`HeckeArtin.lean\`が開臨界帯の臨界線外での正則性・非零性を要求して臨界線上の極を排除しないのに対し、\`ArtinHolomorphy.lean\`は非自明既約表現に対する整関数性を直接求める。このようにLeanの型シグネチャと古典文献の定式化を一行ずつ照合し、暗黙の仮定や全関数化の規約を見落とさない監査は、証明された命題の数学的意味を確定するうえで欠かせない（[\`[Sut26]\`](../references/bibliography.md#bib-sut26), [\`[SutERH26]\`](../references/bibliography.md#bib-suterh26)）。
- **巨大証明の圧縮と人間による査読・再構成**
  総行数約1,737万行の原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)は同じ基準で総行数約48万行（空白・コメントを除いた数は約30万行、[\`[Sut26]\`](../references/bibliography.md#bib-sut26)）の読みやすい短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)へ再構成され、原版・短縮版双方を追うルビンスタインの解説ノート[\`[Rub26]\`](../references/bibliography.md#bib-rub26)や、原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)を結論から58ステップ逆向きに遡る**レオニダス・アスキアナキス**（Leonidas Askianakis）の監査[\`[Ask26]\`](../references/bibliography.md#bib-ask26)も進められてきた。この過程は、クレイ数学研究所の2026年12月4日声明[\`[CMI26]\`](../references/bibliography.md#bib-cmi26)が強調した「計算機による検証」と「人間の数学者による深い理解と査読」の距離を埋める営みにほかならない。

### 全17部を貫く問い——素数から零点へ、そして素数へ戻る

ここで、<!--ch:prologue-->[序章](./ch00-prologue.md)<!--/ch-->と<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->から歩んできた全17部の道筋を、最初の疑問に戻って確かめ直そう。出発点にあったのは、なぜ素数を数える話がある関数の零点につながり、そこからどう素数の問いへ戻ってくるのかを「自分の頭で理解したい」という思いであった。<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->で見た素数の個数$\\pi(x)$と予測値$\\operatorname{Li}(x)$のずれは、部分和分を介して素数冪$p^k$ごとに重み$\\log p$を足す階段$\\psi(x)$と主項$x$のずれに言い換えられ、素因数分解の一意性によってオイラー積$\\zeta(s) = \\prod_p (1 - p^{-s})^{-1}$の対数微分$-\\frac{\\zeta'(s)}{\\zeta(s)} = \\sum_{n=2}^\\infty \\Lambda(n)n^{-s}$（$\\operatorname{Re}(s) > 1$）と直結した。

そして、$\\pi(x)$と$\\operatorname{Li}(x)$の**比**$\\pi(x)/\\operatorname{Li}(x)$が$1$に近づくことと、素数計数の誤差である両者の**差**$\\pi(x) - \\operatorname{Li}(x)$を$O(\\sqrt{x}\\log x)$に抑えることとでは必要な零点の情報が異なり、後者のためには$\\zeta(s)$の非自明零点の実部がすべて$\\frac{1}{2}$であることをどう示すかが核心の問いになった。

1. **素数の誤差から零点一つの波$-x^\\rho/\\rho$と無限和へ（<!--ch:arithmetic-abel..zero-free-classical-wall-->[第2章](./ch02-arithmetic-and-abel-summation.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->）**
   対数微分$-\\zeta'(s)/\\zeta(s)$を複素積分で反転し、積分路を左へ動かして留数を拾うと、極$s = 1$から主項$x$が、各非自明零点$\\rho = \\beta + i\\gamma$から波$-\\frac{x^\\rho}{\\rho}$が現れ、任意の実数$x > 1$に対する明示公式$\\psi_0(x) = x - \\lim_{T \\to \\infty}\\sum_{\\lvert\\gamma\\rvert \\le T}\\frac{x^\\rho}{\\rho} - \\log(2\\pi) - \\frac{1}{2}\\log(1 - x^{-2})$（零点和は高さ$\\lvert\\gamma\\rvert \\le T$の対称な極限）が得られた。波一つ$-\\frac{x^\\rho}{\\rho}$の大きさは振幅$\\lvert x^\\rho\\rvert = x^\\beta$と係数$\\frac{1}{\\lvert\\rho\\rvert}$で決まるが、波の係数の絶対値の和$\\sum_\\rho \\frac{1}{\\lvert\\rho\\rvert}$は発散するため、単一の波の包絡線だけでは誤差は決まらない。

   そこで打ち切り高さ$T = x$の明示公式を用い、全零点の$\\beta \\le \\Theta_0$と逆数和$\\sum_{\\lvert\\gamma\\rvert \\le x}\\frac{1}{\\lvert\\rho\\rvert} \\ll (\\log x)^2$を合わせると、波の総和が$O\\bigl(x^{\\Theta_0}(\\log x)^2\\bigr)$に抑えられる。逆にこの誤差評価があれば、$\\psi(t) - t$のメリン積分が$\\operatorname{Re}(s) > \\Theta_0$まで正則に延びて零点を排除するため、無零点半平面と誤差評価の同値性（<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->）が確立された。

   <!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->（<!--ref:pnt#thm-30-2|定理 {n}.2-->[定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->）では$3 + 4\\cos\\theta + \\cos 2\\theta \\ge 0$から無零点領域$\\beta < 1 - \\frac{c_0}{\\log(\\lvert\\gamma\\rvert + 2)}$を切り出し、無条件で比$\\pi(x)/\\operatorname{Li}(x) \\to 1$を示した。しかし実軸上の点$\\sigma > 1$での極$s = 1$の寄与と、点$\\sigma + i\\gamma$での零点$\\rho = \\beta + i\\gamma$の寄与および高さにつれて増える$O(\\log(\\lvert\\gamma\\rvert + 2))$の項を見比べるその評価では、$\\lvert\\gamma\\rvert$とともに無零点幅が$0$へ縮み、$\\operatorname{Re}(s) = \\frac{1}{2}$までは届かなかった（この種の手法一般の不可能性を断定するものではない）。
2. **なぜ両側ではなく「片側の上界」だけで零点を縛れるのか（<!--ch:polynomial-rings..quadratic-twist-reduction-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）**
   有限体上の二重被覆曲線$y^2 = f(x)$（奇標数、$f$は正次数の無平方多項式）を扱った<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->では、曲線上の点で高い重複度をもつ非零の補助多項式を線形代数とハッセ微分で構成し、多項式の次数で有理点個数を全拡大体上一様に抑えた。そこから滑らかな射影モデル（[\`[Poo06]\`](../references/bibliography.md#bib-poo06)）と合同ゼータの有理性・関数等式（[\`[Han96]\`](../references/bibliography.md#bib-han96)）を外部入力に用いて曲線版リーマン予想を確かめたが、無限個の零点をもつ整数上の$\\zeta(s)$では多項式の次数やフロベニウス写像による同じ議論は使えない。

   そこで<!--ch:landau-positivity..quadratic-twist-reduction-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->では、素数冪の非負因子$\\Lambda(n)(1 - \\chi_{-d}(n))\\mathbf{1}_{n \\equiv 1 \\pmod{q_0}} \\ge 0$に$1 \\le n \\le u$で重み$\\bigl(\\frac{1}{n} - \\frac{1}{u}\\bigr)$を掛けた和から、対数主項と定数を引いた二次ひねり残差$R_{q_0}(u)$へ目標を移した。残差$R_{q_0}(u)$（や後の合計残差$R$）自体の符号は前提にしないが、十分大きなすべての実数$u \\ge X_d$で**片側の上界**$R_{q_0}(u) \\le u^{\\beta - 1}$さえ示せば、差$u(u^{\\beta - 1} - R_{q_0}(u))$は尾部$u \\ge X_d$上で非負になる。そのメリン積分では初めの有限区間$[1, X_d]$が整関数を与えるため、もし非負の尾部積分の収束軸$\\sigma_c$が$\\sigma_c > \\beta$となれば$\\beta < \\sigma_c \\le 1$と有限になり、ランダウの正値性定理（<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->）によって実点$s = \\sigma_c$が解析接続を阻む特異点になる。そこで$\\operatorname{Re}(\\rho) > \\beta$（$\\rho \\ne 1$）なる零点$\\rho$を仮定したとき、その高さに応じて実軸も含めひねり側が同時非消滅となる素数$d$を選ぶ。すると$\\sigma_c \\in (\\beta, 1)$（$s = 1$は除去可能特異点）に実極があれば差の積分の留数が負になって$\\sigma \\to \\sigma_c+$で$-\\infty$へ発散し尾部の非負性と矛盾するため$\\sigma_c \\le \\beta$が従い、$\\operatorname{Re}(s) > \\beta$での正則性とひねり側の非消滅から仮定した零点$\\rho$も排除される。

   こうして<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->では、「**すべての法$q' \\in \\mathbb{N}$**（補助法$q_0 = 18480 q',\\ d_0 = q_0/2 - 1$）と**すべての$\\beta \\in (\\frac{1}{2}, 1)$**に対し、指定剰余類$d \\equiv d_0 \\pmod{q_0}$の各素数$d$ごとに、十分大きなすべての実数$u \\ge X_d$で片側上界$R_{q_0}(u) \\le u^{\\beta - 1}$を示す」ことが目標として定まった。これが示せれば、**すべての$\\beta \\in (\\frac{1}{2}, 1)$・すべての法$q' \\in \\mathbb{N}$・すべてのディリクレ指標$\\chi \\bmod q'$**に対して$\\operatorname{Re}(s) > \\beta$（$s \\ne 1$）の無零点性が揃い、関数等式の対称性と合わせてディリクレGRHと（$q' = 1$の）RHが従う。
3. **同じ独立列に対する全共役の上界と$c + 2\\delta$の下界から素数へ戻る（<!--ch:number-fields..least-nonresidue-primality-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->）**
   その片側上界の材料を作るため、CM体上のエルミート格子と総定値ユニタリ群上の空間へ移り、不活性素数における高階微分の可除性が像の大きさの上限に**負号付き**（$-mR$）で入るようにした。二次モーメントで本数$n \\ge (1 - 4/b^2)d_T$を確保し、短い整生成系から一次独立列$y = (y_1, \\dots, y_n)$を選び直した<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->は、二つの対数尺度を与える。一つは終点像$\\Theta_1 y$の座標を体自己同型$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$で移したグラム行列式（複素外積のノルムの二乗）**すべてに共通の上界**$\\det G_\\sigma(y) \\le \\exp(c)$を置く条件$\\operatorname{CovolumeLe}(y, c)$（<!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref--> (3)、$c = n(h_{\\mathrm{main}} - mR + \\mathcal{E})$）である。もう一つは各素数で許容捻りにわたり分母を一斉に払う同時整化の対数尺度$\\delta$、すなわち$\\operatorname{IndexLe}(y, \\delta)$（<!--ref:covolume-simultaneous-index#def-74-3|定義 {n}.3-->[定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->）である。

   もし合計残差$R$が大きすぎれば、共通の対数上界$c$は全$\\sigma$で一斉に押し下げられる。ここで二つの区別が要る。終点像のグラム行列式が$0$でないこと自体は<!--ref:chain-determinant-hecke-ratios#thm-77-2|第{n}章 定理 {n}.2-->[第77章 定理 77.2](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-2)<!--/ref-->が別に保証するが、$0$でないというだけでは体積が限りなく小さくなることを防げない。また<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->（定理C）は、恒等埋め込み一つだけの$\\det G_{\\mathrm{id}}(y)$や個々の体積に特定の下界をつける主張ではない。**同じ独立列$y$**に不足本数を補って捻りのグラム行列式比をヘッケ$L$値の比と結び、すべての埋め込みと有限素点にわたる数体の積公式（<!--ref:height-product-formula#sec-78-2|第{n}章 §{n}.2-->[第78章 §78.2](./ch78-basis-completion-and-product-formula.md#sec-78-2)<!--/ref-->）を適用することで、定理 79.3は**$c + 2\\delta$そのものを直接下から**$d_T(h_{\\mathrm{main}} - 3\\mathcal{E}) \\le c + 2\\delta$と抑える。これにより、整化費用$2\\delta$込みで上界$c$が全$\\sigma$で同時に小さくなりすぎることは許されない。

   同じ列$y$に対する$c$の表示と$c + 2\\delta$の下界を突き合わせ、$h_{\\mathrm{main}} \\ge 0$から余次元項$(n - d_T)(h_{\\mathrm{main}} + \\mathcal{E}) \\le 0$を落とせば主要不等式$(\\star)$が得られる。さらに<!--ref:main-inequality#thm-80-2|第{n}章 定理 {n}.2-->[第80章 定理 80.2](./ch80-main-inequality-and-completion.md#thm-80-2)<!--/ref-->で合計残差$R$の二尺度を分離し、<!--ref:grh-rh-completion#thm-81-1|第{n}章 定理 {n}.1-->[第81章 定理 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-1)<!--/ref-->で無条件の副尺度消去と離散点からの補間を行って十分大きな全実数$u \\ge X_d$上の$R_{q_0}(u) \\le u^{\\beta - 1}$に達した。これを<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->へ戻すことで、ディリクレGRHと$\\zeta(s)$のRH（<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->）が完結する。その結果、$q' = 1$では<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->により<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->の問いであった素数計数の差$\\pi(x) - \\operatorname{Li}(x) = O(\\sqrt{x}\\log x)$へ帰り着き、一般の$q' \\in \\mathbb{N}$では<!--ch:unconditional-consequences..least-nonresidue-primality-->[第87章](./ch87-consequences-for-primes.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->の固定法の算術級数、有限アーベル拡大のデデキントゼータRH、最小平方非剰余・判定証人の評価へと進んだ。

   なお、素数の問いへ戻るこの主経路と、外部入力・比較経路・形式検証の監査とは混ぜずに区別しておく。<!--ref:grh-rh-completion#sec-81-3|第{n}章 §{n}.3-->[第81章 §81.3](./ch81-two-scale-interpolation-and-grh-completion.md#sec-81-3)<!--/ref-->で切り分けた通り、上の帰着は同時非消滅や窓素数存在、保型シーソー・モーメント、二重化内積公式と捻り比の高さ評価、無条件の対数任意冪誤差評価など[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の外部定理を入力として受け取った上で成り立つ。これとは独立に、<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->はルビンスタインの原版ゼータ専用解説v2（[\`[Rub26]\`](../references/bibliography.md#bib-rub26)）における$\\zeta(s)$単体の長い窓経路を比較のために辿る章であり、<!--ch:lean-verification..verification-stages-->[第84章](./ch84-lean-formal-verification.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->はLean 4の定義・非循環性・公開検証段階を独立に点検する章であった。

この点検で確かめた通り、型検査器が行うのは**固定された定義と公理（標準3公理など）のもとで証明項が命題の型に合致するか**の検査であり、証明が意図した数学を表しているかまで自動的に保証するものではない。たとえば<!--ch:lean-verification-->[第84章](./ch84-lean-formal-verification.md)<!--/ch-->では、\`a / 0 = 0\`や総和可能でない場合に$0$を返す\`tsum\`は定義域外を既定値で埋める全関数規約にすぎないため、古典的な$\\zeta(s)$との$s \\ne 1$での一致は、\`riemannZeta\`の$\\mathbb{C} \\setminus \\{1\\}$上の正則性と$\\operatorname{Re}(s) > 1$での級数表示から一致の定理によって別に証明した。あわせて\`RiemannHypothesis\`の定義では、負の偶数の自明零点$s = -2(n + 1)$（$n \\in \\mathbb{Z}_{\\ge 0}$）を除く条件と、条件$s \\ne 1$によって極$s = 1$を除く条件とがそれぞれ課されているかを人が点検した（\`s ≠ 1\`を欠けば$s = 1$の規約値次第で別の命題になる）。

<!--ref:epilogue#sec-90-2|§{n}.2-->[§90.2](#sec-90-2)<!--/ref-->でも、$s = 1$の値を問わず開臨界帯$0 < \\operatorname{Re}(s) < 1$の零点だけを扱う\`IsDedekindZeta\`の命題と、極を除いた整関数$(s - 1)\\zeta_F(s)$の$\\operatorname{Re}(s) > 0$全域（$s = 1$の非零性や$\\operatorname{Re}(s) \\ge 1$の無零点性を含む）を扱う命題とでは範囲が異なっていた。

### 先へ進むための分野別読書案内

こうした定義と計算の確かめ方を先の専門書・原典へつなぐため、分野ごとの読書案内を記しておこう（書誌リンクは[参考文献一覧](../references/bibliography.md)に直結している）。

まず、<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->や<!--ch:explicit-formula..zero-free-classical-wall-->[第27章](./ch27-explicit-formula-and-spectrum.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->で扱った零点の位置と素数計数の誤差を深めるには、**ハロルド・エドワーズ**（Harold M. Edwards）[\`[Edw74]\`](../references/bibliography.md#bib-edw74)で1859年論文の数値計算とリーマン＝ジーゲル公式を追い、**エドワード・ティッチマーシュ**（E. C. Titchmarsh）[\`[Tit86]\`](../references/bibliography.md#bib-tit86)へ進むのがよい。

[\`[Tit86]\`](../references/bibliography.md#bib-tit86)では、臨界線上の$\\zeta(s)$自体の増大度を測る**リンデレーフ予想**（Lindelöf hypothesis：すべての$\\varepsilon > 0$に対し$\\zeta\\bigl(\\frac{1}{2} + it\\bigr) = O_\\varepsilon\\bigl((\\lvert t\\rvert + 2)^\\varepsilon\\bigr)$、[\`[Tit86]\`](../references/bibliography.md#bib-tit86) §13.2）と、逆数$1/\\zeta(s)$の係数和であるメビウス和評価「すべての$\\varepsilon > 0$に対し$M(x) = O_\\varepsilon(x^{1/2+\\varepsilon})$」がRHと同値になる**リトルウッド**（J. E. Littlewood）の同値定理（[\`[Tit86]\`](../references/bibliography.md#bib-tit86) §14.25）を区別して読もう。後者で$M(x) = O_\\varepsilon(x^{1/2+\\varepsilon})$からRHを出す逆向きは部分和分だけで$1/\\zeta(s)$の正則性が従う一方、RHから$M(x)$の評価を導く順向きは<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->の積分路移動だけでは済まず、$\\delta > 0$を固定してRHから$\\sigma \\ge \\frac{1}{2} + \\delta$における縦線評価$1/\\zeta(\\sigma + it) \\ll_{\\delta, \\varepsilon} (\\lvert t\\rvert + 2)^\\varepsilon$を引き出したうえでペロン積分を$\\operatorname{Re}(s) = \\frac{1}{2} + \\delta$へ移す手順を確かめよう。

ディリクレ指標や算術級数の素数を深めるには、**ハロルド・ダヴェンポート**（Harold Davenport）[\`[Dav00]\`](../references/bibliography.md#bib-dav00)が標準的な一冊となる。また<!--ref:epilogue#sec-90-4|§{n}.4-->[§90.4](#sec-90-4)<!--/ref-->で見た篩の偶奇障壁が実際の篩法でどう現れるかは、**ヘンリク・イワニエツ＝エマニュエル・コワルスキー**（Henryk Iwaniec and Emmanuel Kowalski）[\`[IK04]\`](../references/bibliography.md#bib-ik04) Ch. 6を開き、セルバーグの上界篩で双子素数の上界$O\\bigl(x/(\\log x)^2\\bigr)$を導く計算を追うと、なぜ同じ枠組みから下界が出ないのかが式で見えてくる。

次に、<!--ch:frobenius-function-field..stepanov-->[第35章](./ch35-frobenius-and-polynomial-zeta.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で曲線の点数を数えた経験を高次元多様体のヴェイユ予想へ広げるなら、**ペーター・ロケット**（Peter Roquette）[\`[Roq18]\`](../references/bibliography.md#bib-roq18) §3.1でアルティンが1921年の学位論文で行った$2$次関数体ゼータ零点の検算例を追い、**ビョルン・プーネン**（Bjorn Poonen）[\`[Poo17]\`](../references/bibliography.md#bib-poo17) §§7.4–7.5およびドリーニュ[\`[Del74]\`](../references/bibliography.md#bib-del74) 定理 (1.6)に進んでみよう。$\\mathbb{F}_p$上の$2$次曲面（たとえば$\\mathbb{P}^3$内の$x_0 x_3 - x_1 x_2 = 0$）の$\\mathbb{F}_{p^n}$-有理点個数を$(p^n + 1)^2$と数えて母関数$Z(X, u)$が有理式にまとまる様子を手計算すると、曲線から高次元への見通しが掴みやすい。

続いて代数的整数論・類体論と二つの保型形式については、<!--ch:number-fields..mass-inner-product-theta-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->と<!--ch:appendix-->[巻末補遺](./appendix.md)<!--/ch-->を出発点に、**ジェームズ・ミルン**（James S. Milne）[\`[Milne20]\`](../references/bibliography.md#bib-milne20)の整数環・単数群と類数公式、および類体論[\`[CFT20]\`](../references/bibliography.md#bib-cft20) Chapter I Theorem 4.16（クロネッカー＝ウェーバーの定理）を読み、本章の<!--ref:epilogue#prop-90-1|§{n}.1 命題 {n}.1-->[§90.1 命題 90.1](#prop-90-1)<!--/ref-->で扱った正規閉包$L = \\mathbb{Q}(\\sqrt[3]{2}, e(1/3))$で素数$p = 5, 7, 13, 31$がどう素イデアル分解するかを計算してみよう（$p = 31$では$4^3 = 64 \\equiv 2 \\pmod{31}$かつ$31 \\equiv 1 \\pmod 3$ゆえ完全分解し、オイラー因子は$(1 - 31^{-s})^{-6}$になる）。保型形式は、重さ$2k$の規約差に注意しながら[\`[MilneMF]\`](../references/bibliography.md#bib-milnemf) §§3–4で上半平面の理論を読み、総定値群上の代数的保型形式の標準定義を**マシュー・グリーンバーグ＝ジョン・ヴォイト**（Matthew Greenberg and John Voight）[\`[GV]\`](../references/bibliography.md#bib-gv) Definition 2.2・Proposition 2.3で照合すると<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->の議論が現代論文の定式化とつながる。

最後に、<!--ch:cm-theta-behrend..verification-stages-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->と<!--ref:epilogue#sec-90-2|§{n}.2-->[§90.2](#sec-90-2)<!--/ref-->で行った型シグネチャと境界条件の照合を引き継ぐなら、サーナウ短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（\`Statements.lean\`, \`Main.lean\`, \`MainInequality.lean\`）、ルビンスタインの短縮版解説v1.5.15と原版ゼータ解説v2[\`[Rub26]\`](../references/bibliography.md#bib-rub26)、およびアスキアナキス[\`[Ask26]\`](../references/bibliography.md#bib-ask26)の逆向き監査論文を並べて読もう。\`Statements.lean\`の型定義から\`Main.lean\`の結論、さらに\`OneSidedBound.lean\`へと逆向きに定義をたどり、仮定の量化順序が<!--ch:dirichlet-grh..quadratic-twist-reduction,main-inequality..grh-rh-completion-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)・[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->の式と一致するかを自分の手で確かめることが、計算機検証の時代に数学を自分のものとして読む確かな習慣になる。

### $20$以下の素数へ戻り、自分の言葉で確かめる

冒頭で数えた$20$以下の素数$\\pi(20) = 8$個と、その中の双子素数の始点$4$個（$n = 3, 5, 11, 17$）に戻ろう。素数がいくつあるかを数える$\\pi(x)$について、予測値との**比**$\\pi(x)/\\operatorname{Li}(x) \\to 1$は<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->の無条件の素数定理だけで分かる。これに対して両者の**差**である素数計数の誤差が$\\pi(x) - \\operatorname{Li}(x) = O(\\sqrt{x}\\log x)$に収まることは、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の外部入力定理に基づく$\\zeta(s)$のリーマン予想と<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->から導かれる。さらにディリクレGRHと合わせれば、固定法の算術級数の平方根誤差や、ディリクレ$L$関数の積への分解を介した$\\mathbb{Q}$上の有限アーベル拡大のデデキントゼータ関数に対するリーマン予想、奇素数の最小平方非剰余・奇合成数の小さな証人の評価も従う。

一方、双子素数の始点$T_2(x)$が無数に続くかどうかは二点同時の素数条件である。<!--ref:epilogue#sec-90-4|§{n}.4-->[§90.4](#sec-90-4)<!--/ref-->で証明したのは、固定した$d$の倍数の主項だけでは素数を消す重みと残す重みを区別できないことに限られ、本書で得た一変数の評価からは二点の同時性までは導けていない。

また、正規閉包のガロア群が非可換な数体（有理数体上のアーベル拡大でない数体）を含む全数体のデデキントゼータ関数については、本書から導かれる範囲とは別に<!--ref:epilogue#sec-90-2|§{n}.2-->[§90.2](#sec-90-2)<!--/ref-->で論じた二つの形式証明の公開命題があり、公開検証の段階を踏まえて本書の帰結とも未解決問題とも区別して位置づけられる。そのさらに先には、無限位数指標や高次保型$L$関数、零点の重複度と間隔統計、楕円曲線のBSD予想、短区間の対数因子ひとつぶんの隙間が未解決の問いとして残っている。

同じ$20$以下の$8$個、始点$4$個を前にして、なぜ素数を数える話が関数の零点につながり、どう素数の誤差評価へ戻り、どこから先が本書の評価だけでは届かないのかを、いま自分の言葉で説明できるだろうか。もし零点の波$-x^\\rho/\\rho$の重ね合わせと誤差評価の同値性で立ち止まったら<!--ch:explicit-formula,zero-free-classical-wall-->[第27章](./ch27-explicit-formula-and-spectrum.md)・[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->へ、なぜ片側の上界だけで零点を縛れるのかを確かめ直したくなったら<!--ch:landau-positivity,quadratic-twist-reduction-->[第42章](./ch42-landau-positivity-and-oscillation.md)・[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->へ、同じ独立列の上下界から残差の片側評価を取り出す計算を追うなら<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->へ戻り、いつでも式を一行ずつ追い直せばよい。<!--ch:prologue-->[序章](./ch00-prologue.md)<!--/ch-->に記した通り、目の前の式の変形から素数を数える最初の問いへ戻る道筋まで一つずつ納得し、リーマン予想を自分の頭で理解したいと思う人の手元で、この本がこれからも役に立つことを願っている。

---

<a id="sec-90-6"></a>
## §90.6 演習問題

---

<a id="col-90-01"></a>
::: info 章末余白コラム：ヒルベルト第8問題とラングランズの手紙——ヴェイユの曲線から未来の読者へ
1900年8月、パリの国際数学者会議で**ダフィット・ヒルベルト**（David Hilbert）が数学の将来に向けた問題群を提示した（当日の講演では時間の都合で一部のみが語られたが、のちに23の問題として公刊された[\`[Hil00]\`](../references/bibliography.md#bib-hil00)）。その公刊問題集の**第8問題（素数の問題）**を開くと、ヒルベルトはリーマンによる$\\zeta(s)$の零点分布と素数計数公式の精密化を挙げた直後に、ゴールドバッハの問題（当時は$1$を素数に含める表現で書かれることもあったが、現在の$1 \\notin \\mathcal{P}$の規約のもとでは$2$より大きいすべての偶数を$2$個の素数の和で表す問いにあたる）と、差が$2$の素数対が無数に存在するかという問いを同じ問題の中に並べている。

126年の時を経て、本編<!--ref:epilogue#sec-90-4|§{n}.4-->[§90.4](#sec-90-4)<!--/ref-->で確かめた通り、$\\zeta(s)$の零点の実部を抑えることと、偶奇障壁の向こうにある二点相関の問いとは異なる困難を伴っていた。それでもヒルベルトが「素数の分布」という一つの見出しの下に両者を置いた直観は、足し算と掛け算が交差する数論の核心をまっすぐに射抜いていたといえる。

もう一つの道標が、1967年1月にラングランズがヴェイユへ宛てて書いた手紙[\`[Lang67]\`](../references/bibliography.md#bib-lang67)である。手紙の冒頭でラングランズは、ヘッケの$L$級数やアルティンの$L$級数など数論に現れるさまざまなオイラー積を挙げながら、それらを含むより一般的な「保型形式に付随するオイラー積」の理論とその間の対応が存在するのではないか、とヴェイユに問いかけた。本編<!--ref:epilogue#sec-90-1|§{n}.1-->[§90.1](#sec-90-1)<!--/ref-->の実$3$次体$\\mathbb{Q}(\\sqrt[3]{2})$の正規閉包に現れた$S_3$の$2$次元表現のアルティン$L$関数と保型形式との結びつきは、まさにこの手紙が切り拓いたプログラムの最初の試金石の一つであった。

手紙の受け手であるヴェイユ自身は、1940年代に有限体上の任意の滑らかな射影曲線について合同ゼータ関数のリーマン予想を証明し、1949年の論文[\`[Weil1949]\`](../references/bibliography.md#bib-weil1949)でそれが高次元代数多様体へ一般化できること（ヴェイユ予想、のちにドリーニュ[\`[Del74]\`](../references/bibliography.md#bib-del74)が完成）を定式化した。本書第VII部（<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）では、文献[\`[Poo06]\`](../references/bibliography.md#bib-poo06)・[\`[Han96]\`](../references/bibliography.md#bib-han96)に基づく射影モデルと有理性・関数等式の土台の上で、奇標数上の超楕円曲線$y^2 = f(x)$という特別な場合にステパノフ法（[\`[Ste1969]\`](../references/bibliography.md#bib-ste1969)・[\`[Bom1973]\`](../references/bibliography.md#bib-bom1973)）を手計算から再現したにすぎない。

有限体上の曲線でヴェイユが開いた扉から、高次元多様体、ディリクレGRH、そして未だ全貌を現さない一般のラングランズ対応と素数対の謎まで——数と関数の間を行き来する冒険は、これから本書を閉じる読者自身の手へと引き継がれる。
:::
`,e=`# <!--chtext:epilogue-->終章<!--/chtext--> 演習問題

<a id="exr-90-1"></a>
### 問題 90.1（計算・証明｜★★☆）
同じ拡大次数$3$の代数体であっても、正規閉包のガロア群が可換になる体（自身が正規拡大となるアーベル体）と非可換になる体を実際に計算して対比しよう（<!--ref:epilogue#def-90-1|{label} 定義 {n}.1-->[終章 定義 90.1](../chapters/ch90-beyond-riemann-hypothesis.md#def-90-1)<!--/ref-->・<!--ref:epilogue#prop-90-1|命題 {n}.1-->[命題 90.1](../chapters/ch90-beyond-riemann-hypothesis.md#prop-90-1)<!--/ref-->）。

1. 多項式$f(X) := X^3 - 3X + 1 \\in \\mathbb{Q}[X]$が有理根を持たず$\\mathbb{Q}$上既約であることを示せ。さらに$\\mathbb{C}$内の根$\\alpha$（$\\alpha^3 = 3\\alpha - 1$）に対して$\\beta := \\alpha^2 - 2$と$\\gamma := 2 - \\alpha - \\alpha^2$も$f(X) = 0$の根であり$\\alpha, \\beta, \\gamma$がすべて相異なることを多項式計算で確かめ、$F := \\mathbb{Q}(\\alpha)$が次数$3$の有限正規拡大であって$\\operatorname{Gal}(F/\\mathbb{Q}) \\cong \\mathbb{Z}/3\\mathbb{Z}$（実際に$\\alpha = e(1/9) + e(-1/9) \\in K_9$で実現されることも確認せよ）となることを証明せよ。
2. <!--ref:epilogue#prop-90-1|命題 {n}.1-->[命題 90.1](../chapters/ch90-beyond-riemann-hypothesis.md#prop-90-1)<!--/ref-->の正規閉包（最小分解体）$L = \\mathbb{Q}(\\sqrt[3]{2}, \\omega)$（$\\omega = e(1/3)$）において、$\\sigma(\\sqrt[3]{2}) = \\sqrt[3]{2}\\omega,\\ \\sigma(\\omega) = \\omega$および$\\tau(\\sqrt[3]{2}) = \\sqrt[3]{2},\\ \\tau(\\omega) = \\omega^2$で定まる$\\sigma, \\tau \\in \\operatorname{Gal}(L/\\mathbb{Q})$をとる。$\\operatorname{Gal}(L/\\mathbb{Q})$の$6$個の元$\\operatorname{id}_L, \\sigma, \\sigma^2, \\tau, \\tau\\sigma, \\tau\\sigma^2$それぞれの群としての位数と関係式$\\tau\\sigma = \\sigma^2\\tau \\ne \\sigma\\tau$を書き下し、<!--ref:abelian-dedekind-short-intervals#thm-88-1|第{n}章 定理 {n}.1-->[第88章 定理 88.1](../chapters/ch88-abelian-fields-and-short-interval-primes.md#thm-88-1)<!--/ref-->が$\\zeta_F(s)$に適用でき$\\zeta_{\\mathbb{Q}(\\sqrt[3]{2})}(s)$に適用できない理由を述べよ。

::: details ヒント
1. もし$r \\in \\mathbb{Q}$が$f(r) = 0$を満たせば<!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (2)より$r \\in \\mathbb{Z}$かつ$r \\mid 1$であり、$\\beta, \\gamma$の根性と相異性は$\\alpha^3 = 3\\alpha - 1$による次数下げと$f'(X) = 3(X^2 - 1)$から確かめます。
2. $\\sigma$と$\\tau$を$\\sqrt[3]{2}$と$\\omega$の行き先で追跡すると、$\\sigma$は位数$3$、$\\tau, \\tau\\sigma, \\tau\\sigma^2$はすべて反射にあたる位数$2$の元になります。
:::

::: details 解答
1. **既約性**
   $f(X) = X^3 - 3X + 1$が有理根$r \\in \\mathbb{Q}$を持つと仮定すると、$f$はモニック整数係数多項式ゆえ$r$は代数的整数であり、<!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (2)の$\\mathcal{O}_{\\mathbb{Q}} = \\mathbb{Z}$より$r \\in \\mathbb{Z}$に限られる。$r(3 - r^2) = 1$より$r \\mid 1$、すなわち$r \\in \\{\\pm 1\\}$となるが、$f(1) = -1 \\ne 0$かつ$f(-1) = 3 \\ne 0$ゆえ有理根は存在しない。$3$次多項式が可約ならば$1$次因子を持つため、$f(X)$は$\\mathbb{Q}[X]$で既約であり$[F : \\mathbb{Q}] = 3$である。

   **$3$根の表示と相異性**
   $\\alpha^3 = 3\\alpha - 1$を繰り返し用いると、$\\alpha^4 = 3\\alpha^2 - \\alpha$、$\\alpha^5 = 3\\alpha^3 - \\alpha^2 = -\\alpha^2 + 9\\alpha - 3$、$\\alpha^6 = -\\alpha^3 + 9\\alpha^2 - 3\\alpha = 9\\alpha^2 - 6\\alpha + 1$となる。したがって$\\beta = \\alpha^2 - 2$に対して

   $$
   \\begin{aligned}
   f(\\beta)
   &= (\\alpha^2 - 2)^3 - 3(\\alpha^2 - 2) + 1 \\\\
   &= \\alpha^6 - 6\\alpha^4 + 12\\alpha^2 - 8 - 3\\alpha^2 + 6 + 1 \\\\
   &= (9\\alpha^2 - 6\\alpha + 1) - 6(3\\alpha^2 - \\alpha) + 9\\alpha^2 - 1 \\\\
   &= 0
   \\end{aligned}
   $$

   を得る。さらに$\\gamma = 2 - \\alpha - \\alpha^2 = -(\\alpha + \\beta)$に対して

   $$
   \\begin{aligned}
   \\alpha\\beta + \\beta\\gamma + \\gamma\\alpha
   &= \\alpha\\beta - (\\alpha + \\beta)^2 \\\\
   &= \\alpha(\\alpha^2 - 2) - (\\alpha^2 + \\alpha - 2)^2 \\\\
   &= (\\alpha - 1) - (\\alpha^4 + 2\\alpha^3 - 3\\alpha^2 - 4\\alpha + 4) \\\\
   &= \\alpha - 1 - \\bigl((3\\alpha^2 - \\alpha) + 2(3\\alpha - 1) - 3\\alpha^2 - 4\\alpha + 4\\bigr) \\\\
   &= -3, \\\\
   \\alpha\\beta\\gamma
   &= -\\alpha(\\alpha^2 - 2)(\\alpha^2 + \\alpha - 2) \\\\
   &= -(\\alpha - 1)(\\alpha^2 + \\alpha - 2) \\\\
   &= -(\\alpha^3 - 3\\alpha + 2) = -1
   \\end{aligned}
   $$

   が成り立つため、$f(X) = (X - \\alpha)(X - \\beta)(X - \\gamma)$となって$\\gamma$も$f(X) = 0$の根である。しかも形式微分$f'(X) = 3(X^2 - 1)$の根は$\\pm 1 \\in \\mathbb{Q}$であり、$f(\\pm 1) \\ne 0$より$\\gcd(f, f') = 1$だから<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (2)により$\\alpha, \\beta, \\gamma$は相異なる$3$根である。

   **正規性とガロア群・円分体への埋め込み**
   $F = \\mathbb{Q}(\\alpha)$の任意の複素埋め込み$\\iota\\colon F \\hookrightarrow \\mathbb{C}$について、$\\iota(\\alpha)$は$f(X) = 0$の根ゆえ$\\{\\alpha, \\beta, \\gamma\\} \\subset \\mathbb{Q}(\\alpha) = F$に属し、$\\iota(F) \\subseteq F$すなわち次元比較より$\\iota(F) = F$となる。よって$F/\\mathbb{Q}$は正規拡大であり、<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](../chapters/ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->より$\\#\\operatorname{Gal}(F/\\mathbb{Q}) = [F : \\mathbb{Q}] = 3$となる。位数$3$（素数位数）の有限群は巡回群$\\mathbb{Z}/3\\mathbb{Z}$に同型であるため、$F$は有限アーベル拡大である。また$u := e(1/9) \\in K_9$として$a := u + u^{-1} \\in K_9$をとると、$u^3 + u^{-3} = e(1/3) + e(-1/3) = -1$ゆえ

   $$
   a^3 - 3a + 1
   = (u^3 + 3u + 3u^{-1} + u^{-3}) - 3(u + u^{-1}) + 1
   = 0
   $$

   となり、$a \\in K_9$は$f(X)$の根を与えるため$F \\cong \\mathbb{Q}(a) \\subseteq K_9$と実際に円分体$K_9$の部分体として実現される。

2. **$\\operatorname{Gal}(L/\\mathbb{Q})$の構造と位数**
   $\\sigma(\\alpha_1) = \\alpha_1\\omega,\\ \\sigma(\\omega) = \\omega$より$\\sigma^2(\\alpha_1) = \\alpha_1\\omega^2,\\ \\sigma^3(\\alpha_1) = \\alpha_1\\omega^3 = \\alpha_1$かつ$\\sigma^3(\\omega) = \\omega$ゆえ$\\sigma^3 = \\operatorname{id}_L$であり、$\\sigma \\ne \\operatorname{id}_L$から$\\sigma$と$\\sigma^2$の位数はともに$3$である。また$\\tau(\\alpha_1) = \\alpha_1,\\ \\tau(\\omega) = \\omega^2$より$\\tau^2(\\alpha_1) = \\alpha_1,\\ \\tau^2(\\omega) = \\omega^4 = \\omega$ゆえ$\\tau$の位数は$2$である。

   さらに体$L = \\mathbb{Q}(\\alpha_1, \\omega)$の生成元$\\alpha_1, \\omega$の像を比べれば

   $$
   \\begin{aligned}
   (\\tau\\sigma)(\\alpha_1) &= \\tau(\\alpha_1\\omega) = \\alpha_1\\omega^2, \\\\
   (\\sigma^2\\tau)(\\alpha_1) &= \\sigma^2(\\alpha_1) = \\alpha_1\\omega^2, \\\\
   (\\tau\\sigma)(\\omega) &= \\tau(\\omega) = \\omega^2, \\\\
   (\\sigma^2\\tau)(\\omega) &= \\sigma^2(\\omega^2) = \\omega^2
   \\end{aligned}
   $$

   となるため$\\tau\\sigma = \\sigma^2\\tau$である。他方$(\\sigma\\tau)(\\alpha_1) = \\sigma(\\alpha_1) = \\alpha_1\\omega \\ne \\alpha_1\\omega^2 = (\\tau\\sigma)(\\alpha_1)$ゆえ$\\tau\\sigma \\ne \\sigma\\tau$である。

   この関係式$\\tau\\sigma = \\sigma^2\\tau$を用いれば$(\\tau\\sigma)^2 = \\tau(\\sigma\\tau\\sigma) = \\tau(\\tau\\sigma^2\\sigma) = \\tau^2\\sigma^3 = \\operatorname{id}_L$および$(\\tau\\sigma^2)^2 = \\tau\\sigma^2\\tau\\sigma^2 = \\tau(\\tau\\sigma)\\sigma^2 = \\operatorname{id}_L$が従うため、$\\tau, \\tau\\sigma, \\tau\\sigma^2$はいずれも位数$2$、$\\sigma, \\sigma^2$は位数$3$、$\\operatorname{id}_L$は位数$1$である。

   **定理 88.1との比較**
   <!--ref:abelian-dedekind-short-intervals#thm-88-1|第{n}章 定理 {n}.1-->[第88章 定理 88.1](../chapters/ch88-abelian-fields-and-short-interval-primes.md#thm-88-1)<!--/ref-->は$\\mathbb{Q}$上の有限アーベル拡大（クロネッカー＝ウェーバーの定理により円分体の部分体）に限り、デデキントゼータ関数をディリクレ$L$関数の積へ分解して<!--ch:grh-rh-completion-->[第81章](../chapters/ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->のディリクレGRHを適用する。$F = \\mathbb{Q}(\\alpha) \\subseteq K_9$はガロア群$\\mathbb{Z}/3\\mathbb{Z}$が可換ゆえ定理 88.1の適用範囲に入るのに対し、$K = \\mathbb{Q}(\\sqrt[3]{2})$は<!--ref:epilogue#prop-90-1|命題 {n}.1-->[命題 90.1](../chapters/ch90-beyond-riemann-hypothesis.md#prop-90-1)<!--/ref--> (3)の通り非可換群$S_3$に包まれていていかなる有限アーベル拡大の部分体でもないため、定理 88.1をそのまま適用できない。$\\blacksquare$
:::

---

<a id="exr-90-2"></a>
### 問題 90.2（計算・証明｜★★☆）
2026年12月の公開命題に現れるオイラー因子除去や極の扱いと、零点の重複度・統計との独立性を確かめよう（<!--ref:epilogue#thm-90-1|{label} 定理 {n}.1-->[終章 定理 90.1](../chapters/ch90-beyond-riemann-hypothesis.md#thm-90-1)<!--/ref-->・<!--ref:epilogue#sec-90-3|§{n}.3-->[§90.3](../chapters/ch90-beyond-riemann-hypothesis.md#sec-90-3)<!--/ref-->）。

1. 任意の代数体$K$と$\\mathcal{O}_K$の非零素イデアルの有限集合$S$に対し、$\\mathbb{C} \\setminus \\{1\\}$上で$\\zeta_{K, S}(s) := \\zeta_K(s)\\prod_{\\mathfrak{p} \\in S}\\bigl(1 - \\mathrm{N}(\\mathfrak{p})^{-s}\\bigr)$と定める（\`HeckeArtin.lean\`で扱われる有限個のオイラー因子除去に対応する）。各因子$1 - \\mathrm{N}(\\mathfrak{p})^{-s}$の零点が虚軸$\\operatorname{Re}(s) = 0$上の点列$s = \\frac{2\\pi i m}{\\log\\mathrm{N}(\\mathfrak{p})}$（$m \\in \\mathbb{Z}$）に限られること、$S \\ne \\varnothing$でも$s = 1$の単純極は打ち消されないこと、および$\\operatorname{Re}(s) > 0\\ (s \\ne 1)$の全点で$\\zeta_{K, S}(s) = 0 \\iff \\zeta_K(s) = 0$が成り立つことを証明せよ。さらに<!--ref:epilogue#thm-90-1|定理 {n}.1-->[定理 90.1](../chapters/ch90-beyond-riemann-hypothesis.md#thm-90-1)<!--/ref--> (1)の$Z_c\\colon \\mathbb{C} \\to \\mathbb{C}$（$Z_c(1) = c$）について、$c = 0$と定めても開臨界帯条件「$0 < \\operatorname{Re}(s) < 1$かつ$Z_0(s) = 0 \\implies \\operatorname{Re}(s) = \\frac{1}{2}$」は保たれる一方、条件域を極除去整関数$Z^*$と同じ「$\\operatorname{Re}(s) > 0$かつ$Z_0(s) = 0 \\implies \\operatorname{Re}(s) = \\frac{1}{2}$」へ書き換えると$s = 1$で破綻することを確かめよ。
2. リーマンのクシー関数$\\xi(s)$に対し、整関数$G(s) := \\xi(s)^2$を考える。$G(s) = 0 \\iff \\xi(s) = 0$となること、任意の零点$\\rho$で$\\operatorname{ord}_\\rho(G) = 2\\operatorname{ord}_\\rho(\\xi) \\ge 2$となること、高さ$T > 0$までの重複度込み零点個数関数が$N_G(T) = 2N(T)$となること、および$G$の正の零点虚部を重複度込みで$0 < \\gamma_1^{(G)} \\le \\gamma_2^{(G)} \\le \\cdots$と並べるとすべての奇数番目$2k - 1$（$k \\in \\mathbb{N}$）で隣接間隔$\\gamma_{2k}^{(G)} - \\gamma_{2k - 1}^{(G)} = 0$となることを示せ。さらに非零点高さ$T > 0$について、$0 < \\gamma \\le T$における$\\xi$の正の零点の重複度込み総数を$M := N(T) \\ge 1$、相異なる虚部の個数を$D$（$1 \\le D \\le M$）とおくとき、$G$の同じ範囲の零点$2M$個が作る$2M - 1$個の隣接間隔のうちちょうど$2M - D$個（割合$\\frac{2M - D}{2M - 1} \\ge \\frac{M}{2M - 1} > \\frac{1}{2}$）が$0$になることを証明せよ。

::: details ヒント
1. $\\mathfrak{p}$は非零素イデアルゆえ$\\mathrm{N}(\\mathfrak{p}) \\ge 2$であり、$s = 1$で各因子$1 - \\mathrm{N}(\\mathfrak{p})^{-1}$は$0$になりません。$Z_0(s)$では$s = 1$が含まれるかどうかが境界の分かれ目になります。
2. $\\xi(s)$が各零点$\\rho$の近傍で$(s - \\rho)^m h(s)$（$m = \\operatorname{ord}_\\rho(\\xi) \\ge 1,\\ h(\\rho) \\ne 0$）と局所因数分解されることから$G(s)$の位数を計算します。間隔の割合は、相異なる高さ$\\eta_1 < \\dots < \\eta_D$を跨ぐ$D - 1$箇所だけが真に正になり、残りの隣接間隔がすべて$0$になることから数えます。
:::

::: details 解答
1. **有限オイラー因子の零点と極の保存**
   任意の$\\mathfrak{p} \\in S$に対して剰余体$\\mathcal{O}_K/\\mathfrak{p}$は少なくとも$0$と$1$を含むため$\\mathrm{N}(\\mathfrak{p}) = \\#(\\mathcal{O}_K/\\mathfrak{p}) \\ge 2$、よって$\\log\\mathrm{N}(\\mathfrak{p}) > 0$である。複素数$s = \\sigma + it$について$1 - \\mathrm{N}(\\mathfrak{p})^{-s} = 0 \\iff e^{-s\\log\\mathrm{N}(\\mathfrak{p})} = 1 \\iff s\\log\\mathrm{N}(\\mathfrak{p}) \\in 2\\pi i\\mathbb{Z}$となるから（<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->）、各因子の零点は$s = \\frac{2\\pi i m}{\\log\\mathrm{N}(\\mathfrak{p})}$（$m \\in \\mathbb{Z}$）に一致し、すべて虚軸$\\operatorname{Re}(s) = 0$上に並ぶ。

   とくに$s = 1$と開半平面$\\operatorname{Re}(s) > 0$の全点において$\\prod_{\\mathfrak{p} \\in S}(1 - \\mathrm{N}(\\mathfrak{p})^{-s}) \\ne 0$である。<!--ref:epilogue#thm-90-1|定理 {n}.1-->[定理 90.1](../chapters/ch90-beyond-riemann-hypothesis.md#thm-90-1)<!--/ref--> (1)より$\\zeta_K(s)$は$\\mathbb{C} \\setminus \\{1\\}$上正則かつ$s = 1$に留数$\\kappa_K \\ne 0$の単純極を持つため、$\\zeta_{K, S}(s)$の$s = 1$における留数は

   $$
   \\operatorname{Res}_{s = 1} \\zeta_{K, S}(s)
   = \\kappa_K \\prod_{\\mathfrak{p} \\in S} \\left(1 - \\frac{1}{\\mathrm{N}(\\mathfrak{p})}\\right)
   \\ne 0
   $$

   となり、有限個の因子を除いても$s = 1$の単純極は決して消えない。また$\\operatorname{Re}(s) > 0\\ (s \\ne 1)$上では因子積が正則かつ非零であるから、$\\zeta_{K, S}(s) = 0 \\iff \\zeta_K(s) = 0$が成り立つ。

   **$Z_0(1) = 0$と定義域$\\operatorname{Re}(s) > 0$の破綻**
   <!--ref:epilogue#thm-90-1|定理 {n}.1-->[定理 90.1](../chapters/ch90-beyond-riemann-hypothesis.md#thm-90-1)<!--/ref--> (1)の全関数$Z_c$は$\\mathbb{C} \\setminus \\{1\\}$上で$\\zeta_K(s)$に一致し$Z_c(1) = c$と定めるため、$c = 0$と選んだ$Z_0$も$\\mathbb{C} \\setminus \\{1\\}$上正則・$\\operatorname{Re}(s) > 1$で$\\zeta_K(s)$に一致するという第一の記録の仮定を完全に満たす。開臨界帯$0 < \\operatorname{Re}(s) < 1$は点$s = 1$を含まないから、$Z_0$に対して「$0 < \\operatorname{Re}(s) < 1$かつ$Z_0(s) = 0 \\implies \\operatorname{Re}(s) = \\frac{1}{2}$」は$\\zeta_K$の開臨界帯零点とまったく同じ条件であり真偽が変わらない。しかしもし条件を第二の記録の極除去整関数$Z^*$と同じ「$\\operatorname{Re}(s) > 0$かつ$Z_0(s) = 0 \\implies \\operatorname{Re}(s) = \\frac{1}{2}$」へ書き換えると、$s = 1$は$\\operatorname{Re}(1) = 1 > 0$かつ$Z_0(1) = 0$を満たすにもかかわらず$\\operatorname{Re}(1) = 1 \\ne \\frac{1}{2}$となるため命題が偽になる（$Z^*(1) = \\kappa_K \\ne 0$とは決定的に異なる）。

2. **零点集合・重複度・隣接間隔の変化**
   $\\mathbb{C}$は整域ゆえ任意の$s \\in \\mathbb{C}$で$G(s) = \\xi(s)^2 = 0 \\iff \\xi(s) = 0$が成り立ち、零点の集合そのものは$\\xi$と$G$で完全に一致する。とくに$\\xi$のすべての非自明零点の実部が$\\frac{1}{2}$ならば、$G$のすべての零点の実部も$\\frac{1}{2}$である。

   任意の零点$\\rho$に対し$m := \\operatorname{ord}_\\rho(\\xi) \\ge 1$とおくと、局所因数分解（<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](../chapters/ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）により$\\rho$の開近傍で$\\xi(s) = (s - \\rho)^m h(s)$（$h$は正則で$h(\\rho) \\ne 0$）と書ける。よって$G(s) = (s - \\rho)^{2m} h(s)^2$（$h(\\rho)^2 \\ne 0$）となり、$\\operatorname{ord}_\\rho(G) = 2m = 2\\operatorname{ord}_\\rho(\\xi) \\ge 2$を得る。したがって$G$には単純零点が一つもない。

   任意の非零点高さ$T > 0$（中点規約では零点高さでも同様）に対し、重複度込みの零点個数関数$N_G(T)$は

   $$
   N_G(T)
   = \\sum_{\\substack{\\rho \\in Z_\\xi \\\\ 0 < \\gamma \\le T}} \\operatorname{ord}_\\rho(G)
   = 2 \\sum_{\\substack{\\rho \\in Z_\\xi \\\\ 0 < \\gamma \\le T}} \\operatorname{ord}_\\rho(\\xi)
   = 2 N(T)
   $$

   となる。また$\\xi$の正の零点虚部を重複度込みで$0 < \\gamma_1 \\le \\gamma_2 \\le \\cdots$と並べると、$G$では各$\\gamma_k$が$2$回ずつ繰り返されて$\\gamma_{2k - 1}^{(G)} = \\gamma_{2k}^{(G)} = \\gamma_k$となるため、すべての$k \\in \\mathbb{N}$で隣接間隔$\\gamma_{2k}^{(G)} - \\gamma_{2k - 1}^{(G)} = \\gamma_k - \\gamma_k = 0$が成り立つ。

   さらに非零点高さ$T > 0$（$M = N(T) \\ge 1$）に対して、$0 < \\gamma \\le T$にある$\\xi$の零点がとる相異なる虚部を昇順に$0 < \\eta_1 < \\eta_2 < \\cdots < \\eta_D \\le T$とし、各高さ$\\eta_j$での重複度の総和を$M_j := \\sum_{\\operatorname{Im}(\\rho) = \\eta_j} \\operatorname{ord}_\\rho(\\xi) \\ge 1$とおくと、$M = \\sum_{j=1}^D M_j \\ge D \\ge 1$である。$G = \\xi^2$では各零点の位数が$2$倍になるため、高さ$\\eta_j$の重複度総和は$2M_j$となり、$0 < \\gamma^{(G)} \\le T$の零点$2M$個は「$\\eta_1$が$2M_1$個、$\\eta_2$が$2M_2$個、$\\dots$、$\\eta_D$が$2M_D$個」の$D$個の塊に分かれて昇順に並ぶ。全$2M - 1$個の隣接間隔$\\gamma_{r+1}^{(G)} - \\gamma_r^{(G)}$（$1 \\le r \\le 2M - 1$）のうち値が真に正になるのは、異なる高さの塊を跨ぐ境界$r = \\sum_{i=1}^j 2M_i$（$1 \\le j \\le D - 1$）のちょうど$D - 1$個だけである。したがって$0$に潰れる隣接間隔の個数は$(2M - 1) - (D - 1) = 2M - D$であり、全体に占める割合は$D \\le M$より

   $$
   \\frac{2M - D}{2M - 1} \\ge \\frac{2M - M}{2M - 1} = \\frac{M}{2M - 1} > \\frac{1}{2}
   $$

   となる（$\\xi$がすべて単純零点かつ虚部がすべて異なる$D = M$の極端でも全体の割合$\\frac{M}{2M - 1}$が$0$に潰れ、すでに重根や同一虚部の対が存在して$D < M$なら潰れる割合$\\frac{2M - D}{2M - 1}$はさらに増える）。以上より、零点の実部だけからは重複度や局所間隔統計は決まらないことが分かる。$\\blacksquare$
:::

---

<a id="exr-90-3"></a>
### 問題 90.3（計算・証明｜★★★）
原始根の位数判定と、ホーリイの密度公式(90.1)におけるクンマー拡大次数の絡み合いを手計算で確かめよう（<!--ref:epilogue#lem-90-1|{label} 補題 {n}.1-->[終章 補題 90.1](../chapters/ch90-beyond-riemann-hypothesis.md#lem-90-1)<!--/ref-->・<!--ref:epilogue#sec-90-3|§{n}.3-->[§90.3](../chapters/ch90-beyond-riemann-hypothesis.md#sec-90-3)<!--/ref-->）。

1. 任意の奇素数$p \\ge 3$と$m \\in \\mathbb{Z}$に対し平方数$g = m^2$は法$p$の原始根にならないこと、および$p \\ge 5$で$g = -1$は法$p$の原始根にならないこと（$p = 3$の場合も調べよ）を示せ。続いて$g = 2$と各奇素数$p \\in \\{3, 5, 7, 11, 13, 17, 19, 23, 29, 31\\}$について、<!--ref:epilogue#lem-90-1|補題 {n}.1-->[補題 90.1](../chapters/ch90-beyond-riemann-hypothesis.md#lem-90-1)<!--/ref-->を用いて乗法位数$\\operatorname{ord}_{\\mathbb{F}_p^\\times}(2)$と、$2^{(p - 1)/q} \\equiv 1 \\pmod p$を満たす素因数$q \\mid (p - 1)$をすべて求めよ。
2. $k \\in \\{1, 2, 3, 6\\}$に対する体$L_k(g) := \\mathbb{Q}(e(1/k), g^{1/k})$の拡大次数を$g = 2$と$g = -3$で比較する。$g = 2$では$[L_1(2):\\mathbb{Q}] = 1,\\ [L_2(2):\\mathbb{Q}] = 2,\\ [L_3(2):\\mathbb{Q}] = 6,\\ [L_6(2):\\mathbb{Q}] = 12$となること（$k = 6$は$2^{1/6} \\in \\mathbb{R}$と$e(1/6) \\notin \\mathbb{R}$から示せ）を証明せよ。一方$g = -3$では$X^6 + 3 = 0$の任意の複素根$\\alpha$が$(\\alpha^2)^3 = -3$および$(\\alpha^3)^2 = -3$を満たすことから$L_6(-3) = L_3(-3)$かつ$[L_6(-3):\\mathbb{Q}] = 6$となることを証明し、両者で有限和$\\sum_{k \\mid 6} \\frac{\\mu(k)}{[L_k(g):\\mathbb{Q}]}$を比較するとともに、平方剰余の相互法則（<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->）を用いて$g = -3$で$k = 3$と$k = 6$の条件が重なる理由を説明せよ。

::: details ヒント
1. 奇素数$p$に対しフェルマーの小定理で$(p-1)/2$乗を調べたうえで、各$p$ごとに$p - 1$の素因数$q$について$2^{(p - 1)/q} \\bmod p$を順に計算します。
2. $g = 2$の$L_6(2)$は実部分体$\\mathbb{Q}(2^{1/6}) = \\mathbb{Q}(\\sqrt{2}, \\sqrt[3]{2})$（次数$2$と$3$の合成）と非実数$e(1/6)$で作れます。$g = -3$では$\\sqrt{-3} \\in \\mathbb{Q}(e(1/3))$ゆえ$\\alpha^3 \\in \\mathbb{Q}(e(1/3))$となることに着目し、$\\alpha$を$\\alpha^2$と$\\alpha^3$から表す方針を考えます。
:::

::: details 解答
1. **除外される$g$**
   $g = m^2$とする。$p \\mid m$なら$g \\equiv 0 \\pmod p$で$\\mathbb{F}_p^\\times$に属さず、$p \\nmid m$なら$p \\ge 3$ゆえ$\\frac{p - 1}{2} \\in \\mathbb{N}$であり、フェルマーの小定理から$g^{(p - 1)/2} \\equiv m^{p - 1} \\equiv 1 \\pmod p$となるため$\\operatorname{ord}_{\\mathbb{F}_p^\\times}(g) \\le \\frac{p - 1}{2} < p - 1$となり原始根にならない。また$g = -1$では$(-1)^2 \\equiv 1 \\pmod p$より$\\operatorname{ord}_{\\mathbb{F}_p^\\times}(-1) = 2$（奇素数では$-1 \\not\\equiv 1 \\pmod p$）であるから、$p = 3$では$p - 1 = 2$ゆえ原始根になるものの、すべての$p \\ge 5$では$2 < p - 1$となり原始根にならない。

   **$g = 2$の位数と脱落素因数**
   <!--ref:epilogue#lem-90-1|補題 {n}.1-->[補題 90.1](../chapters/ch90-beyond-riemann-hypothesis.md#lem-90-1)<!--/ref--> (1)により、$p - 1$の各素因数$q$で$2^{(p - 1)/q} \\bmod p$を計算すれば原始根か否かは直ちに決まる（原始根となるのは$p = 3, 5, 11, 13, 19, 29$の$6$個）。ただし素因数ごとの$2^{(p - 1)/q} \\bmod p$の判定だけでは、脱落した素数における正確な位数$d = \\operatorname{ord}_{\\mathbb{F}_p^\\times}(2)$まで常に決まるとは限らない。<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](../chapters/ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (1)より$2^m \\equiv 1 \\pmod p \\iff d \\mid m$であるため、たとえば$p = 17$（$p - 1 = 2^4$）では$q = 2$に対する$2^8 \\equiv 1 \\pmod{17}$から分かるのは$d \\mid 8$までであり、追加で$4$乗$2^4 = 16 \\not\\equiv 1 \\pmod{17}$を確かめて$d \\nmid 4$を示すことで$d = 8$と確定する（同様に$p = 7, 23$では$2^3 \\equiv 1,\\ 2^{11} \\equiv 1$かつ$2 \\not\\equiv 1$から素数位数$d = 3, 11$、$p = 31$では$2^{15} \\equiv 1$かつ$2^{10} \\equiv 1$から$d \\mid \\gcd(15, 10) = 5$、さらに$2 \\not\\equiv 1$より$d = 5$と決まる）。

   | $p$ | $p - 1$ | 通過しない素因数$q$（$2^{(p-1)/q} \\equiv 1 \\pmod p$） | $\\operatorname{ord}_{\\mathbb{F}_p^\\times}(2)$ | 原始根か |
   | :--- | :--- | :--- | :--- | :--- |
   | $3$ | $2$ | なし（$2^1 \\equiv 2$） | $2$ | 原始根 |
   | $5$ | $2^2$ | なし（$2^2 \\equiv 4$） | $4$ | 原始根 |
   | $7$ | $2 \\cdot 3$ | $q = 2$（$2^3 \\equiv 1,\\ 2^2 \\equiv 4$） | $3$ | 脱落 |
   | $11$ | $2 \\cdot 5$ | なし（$2^5 \\equiv 10,\\ 2^2 \\equiv 4$） | $10$ | 原始根 |
   | $13$ | $2^2 \\cdot 3$ | なし（$2^6 \\equiv 12,\\ 2^4 \\equiv 3$） | $12$ | 原始根 |
   | $17$ | $2^4$ | $q = 2$（$2^8 = 256 \\equiv 1$、$2^4 \\equiv 16$） | $8$ | 脱落 |
   | $19$ | $2 \\cdot 3^2$ | なし（$2^9 \\equiv 18,\\ 2^6 \\equiv 7$） | $18$ | 原始根 |
   | $23$ | $2 \\cdot 11$ | $q = 2$（$2^{11} \\equiv 1,\\ 2^2 \\equiv 4$） | $11$ | 脱落 |
   | $29$ | $2^2 \\cdot 7$ | なし（$2^{14} \\equiv 28,\\ 2^4 \\equiv 16$） | $28$ | 原始根 |
   | $31$ | $2 \\cdot 3 \\cdot 5$ | $q = 2, 3$（$2^{15} \\equiv 1,\\ 2^{10} \\equiv 1,\\ 2^6 \\equiv 2,\\ 2^5 \\equiv 1$） | $5$ | 脱落 |

2. **$g = 2$に対する拡大次数**
   $L_1(2) = \\mathbb{Q}$ゆえ$[L_1(2):\\mathbb{Q}] = 1$、$L_2(2) = \\mathbb{Q}(\\sqrt{2})$は$X^2 - 2$が有理根を持たず既約（<!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (2)）ゆえ$[L_2(2):\\mathbb{Q}] = 2$、また$L_3(2) = \\mathbb{Q}(e(1/3), \\sqrt[3]{2})$は<!--ref:epilogue#prop-90-1|命題 {n}.1-->[命題 90.1](../chapters/ch90-beyond-riemann-hypothesis.md#prop-90-1)<!--/ref--> (1)の通り$[L_3(2):\\mathbb{Q}] = 6$である。

   $k = 6$では$e(1/6) = \\frac{1 + i\\sqrt{3}}{2} = 1 + \\omega = -\\omega^2$かつ$\\omega = e(1/6)^2$より$\\mathbb{Q}(e(1/6)) = \\mathbb{Q}(\\omega)$であり、また正の実数$\\gamma := 2^{1/6} \\in \\mathbb{R}$に対して$\\gamma^3 = \\sqrt{2}$かつ$\\gamma^2 = \\sqrt[3]{2}$より$\\mathbb{Q}(\\sqrt{2}, \\sqrt[3]{2}) \\subseteq \\mathbb{Q}(\\gamma)$、逆に$\\gamma = \\frac{\\gamma^3}{\\gamma^2} = \\frac{\\sqrt{2}}{\\sqrt[3]{2}} \\in \\mathbb{Q}(\\sqrt{2}, \\sqrt[3]{2})$より$\\mathbb{Q}(\\gamma) \\subseteq \\mathbb{Q}(\\sqrt{2}, \\sqrt[3]{2})$となるから、$\\mathbb{Q}(\\gamma) = \\mathbb{Q}(\\sqrt{2}, \\sqrt[3]{2}) \\subset \\mathbb{R}$が成り立つ。$[\\mathbb{Q}(\\sqrt{2}):\\mathbb{Q}] = 2$と$[\\mathbb{Q}(\\sqrt[3]{2}):\\mathbb{Q}] = 3$は互いに素であり、どちらの次数も合成体$[\\mathbb{Q}(\\gamma):\\mathbb{Q}]$を割り切るため$6 \\mid [\\mathbb{Q}(\\gamma):\\mathbb{Q}]$である一方、$\\gamma$は$X^6 - 2 = 0$の根ゆえ$[\\mathbb{Q}(\\gamma):\\mathbb{Q}] \\le 6$、よって$[\\mathbb{Q}(\\gamma):\\mathbb{Q}] = 6$を得る（すなわち$L_6(2) = \\mathbb{Q}(\\gamma, \\omega)$）。さらに$X^2 + X + 1 = 0$は実体$\\mathbb{Q}(\\gamma) \\subset \\mathbb{R}$に根を持たず既約なため$[L_6(2):\\mathbb{Q}(\\gamma)] = 2$、従って$[L_6(2):\\mathbb{Q}] = 2 \\cdot 6 = 12$である。

   **$g = -3$に対する拡大次数と退化**
   $L_1(-3) = \\mathbb{Q}$より$[L_1(-3):\\mathbb{Q}] = 1$、$L_2(-3) = \\mathbb{Q}(\\sqrt{-3}) = \\mathbb{Q}(\\omega)$より$[L_2(-3):\\mathbb{Q}] = 2$である。次に$k = 3$では、$X^3 + 3$が有理整数根$\\pm 1, \\pm 3$を持たず（$(\\pm 1)^3 = \\pm 1 \\ne -3,\\ (\\pm 3)^3 = \\pm 27 \\ne -3$）$\\mathbb{Q}$上既約ゆえ実立方根$\\beta := -\\sqrt[3]{3} \\in \\mathbb{R}$に対して$[\\mathbb{Q}(\\beta):\\mathbb{Q}] = 3$であり、$X^2 + X + 1$が実体$\\mathbb{Q}(\\beta)$上既約となることから$[L_3(-3):\\mathbb{Q}] = 6$を得る。

   一方$k = 6$において、$X^6 + 3 = 0$の任意の複素根$\\alpha$をとると$(\\alpha^2)^3 = \\alpha^6 = -3$かつ$(\\alpha^3)^2 = \\alpha^6 = -3$が成り立つ。まず$\\alpha^2$は$X^3 + 3 = 0$の根ゆえ$\\{\\beta, \\beta\\omega, \\beta\\omega^2\\} \\subset L_3(-3)$に属し、$\\alpha^3 = \\pm\\sqrt{-3} \\in \\mathbb{Q}(\\omega) \\subseteq L_3(-3)$である（実際$\\sqrt{-3} = 2\\omega + 1$）。よって$\\alpha = \\frac{\\alpha^3}{\\alpha^2} \\in L_3(-3)$（$\\alpha^2 \\ne 0$）となり、$e(1/6) = -\\omega^2 \\in L_3(-3)$と合わせて$L_6(-3) = \\mathbb{Q}(e(1/6), \\alpha) \\subseteq L_3(-3)$を得る。逆に$\\omega = e(1/3) = e(1/6)^2 \\in L_6(-3)$であり、かつ$\\alpha^2 \\in L_6(-3)$が$X^3 + 3 = 0$の根であることから$X^3 + 3 = 0$の$3$根$\\alpha^2, \\omega\\alpha^2, \\omega^2\\alpha^2$（とくに実立方根$\\beta$や任意に選んだ$(-3)^{1/3}$）もすべて$L_6(-3)$に属するため、$L_3(-3) = \\mathbb{Q}(e(1/3), (-3)^{1/3}) \\subseteq L_6(-3)$も成り立つ。ゆえに$L_6(-3) = L_3(-3)$であり、$[L_6(-3):\\mathbb{Q}] = 6$が従う。

   **$k \\mid 6$までの有限和の比較と数論的理由**
   $\\mu(1) = 1,\\ \\mu(2) = -1,\\ \\mu(3) = -1,\\ \\mu(6) = 1$を用いて$k \\mid 6$の有限和を計算すると、

   $$
   \\begin{aligned}
   \\sum_{k \\mid 6} \\frac{\\mu(k)}{[L_k(2):\\mathbb{Q}]}
   &= 1 - \\frac{1}{2} - \\frac{1}{6} + \\frac{1}{12} = \\frac{5}{12}, \\\\
   \\sum_{k \\mid 6} \\frac{\\mu(k)}{[L_k(-3):\\mathbb{Q}]}
   &= 1 - \\frac{1}{2} - \\frac{1}{6} + \\frac{1}{6} = \\frac{1}{2}
   \\end{aligned}
   $$

   となる。$g = 2$では$[L_6(2):\\mathbb{Q}] = [L_2(2):\\mathbb{Q}]\\cdot[L_3(2):\\mathbb{Q}] = 2\\cdot 6 = 12$ゆえ$(1 - \\frac{1}{2})(1 - \\frac{1}{6}) = \\frac{5}{12}$と独立な積に一致するのに対し、$g = -3$では$k = 3$と$k = 6$の項$-\\frac{1}{6} + \\frac{1}{6} = 0$が完全に相殺する。

   その数論的理由は<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->（平方剰余の相互法則）にある。奇素数$p \\ne 3$に対して$\\left(\\frac{-3}{p}\\right) = \\left(\\frac{-1}{p}\\right)\\left(\\frac{3}{p}\\right) = (-1)^{\\frac{p-1}{2}}(-1)^{\\frac{p-1}{2}\\cdot\\frac{3-1}{2}}\\left(\\frac{p}{3}\\right) = \\left(\\frac{p}{3}\\right)$が成り立つため、$q = 3$の条件$3 \\mid (p - 1)$すなわち$p \\equiv 1 \\pmod 3$が成立した瞬間、自動的に$\\left(\\frac{-3}{p}\\right) = \\left(\\frac{1}{3}\\right) = +1$となって$q = 2$側の条件「$-3$が法$p$で平方剰余（$-3 \\equiv x^2 \\pmod p$）」も同時に成り立ってしまう。つまり$p \\equiv 1 \\pmod 3$の素数は$-3$が法$p$の$3$乗剰余かどうかにかかわりなく最初から$q = 2$の障害で脱落するため、$k = 3$（$3$の障害）と$k = 6$（$2$と$3$の両方の障害）の密度が一致して相殺するのである。$\\blacksquare$
:::

---

<a id="exr-90-4"></a>
### 問題 90.4（計算・証明｜★★☆）
二点相関における素数冪の誤差と、<!--ref:epilogue#thm-90-2|{label} 定理 {n}.2-->[終章 定理 90.2](../chapters/ch90-beyond-riemann-hypothesis.md#thm-90-2)<!--/ref-->のリウヴィル偶奇篩がなぜ見かけの主項から素数と合成数を分けられないかを検算しよう（<!--ref:epilogue#sec-90-4|§{n}.4-->[§90.4](../chapters/ch90-beyond-riemann-hypothesis.md#sec-90-4)<!--/ref-->）。

1. $\\Theta_2(x) := \\sum_{1 \\le n \\le x} \\mathbf{1}_{\\mathcal{P}}(n)\\mathbf{1}_{\\mathcal{P}}(n + 2)(\\log n)\\log(n + 2)$と$\\Psi_2(x) := \\sum_{1 \\le n \\le x} \\Lambda(n)\\Lambda(n + 2)$を比較する。$x = 30$において差$\\Psi_2(30) - \\Theta_2(30)$に寄与する正整数$n \\le 30$をすべて列挙して差の値を対数で表し、さらに任意の実数$x \\ge 2$に対して$0 \\le \\Psi_2(x) - \\Theta_2(x) \\ll \\sqrt{x}(\\log x)^2$が成り立つことを証明せよ。
2. $w_\\pm(n) := 1 \\pm \\lambda(n)$（$\\lambda(n) = (-1)^{\\Omega(n)}$）に対し、$30 = 2 \\cdot 3 \\cdot 5$と互いに素な$1 \\le n \\le 30$にわたる篩和$S_\\pm := \\sum_{\\substack{1 \\le n \\le 30 \\\\ \\gcd(n, 30) = 1}} w_\\pm(n)$を考える。まず$\\gcd(n, 30) = 1$を満たす$8$個の整数を列挙して$S_+ = 2,\\ S_- = 14$を直接計算せよ。次に<!--ref:arithmetic-abel#prop-2-1|第{n}章 命題 {n}.1-->[第2章 命題 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref--> (2)を用いて$S_\\pm = \\sum_{d \\mid 30} \\mu(d)\\sum_{\\substack{1 \\le n \\le 30 \\\\ d \\mid n}} w_\\pm(n)$と変形し、内側の和を式(90.2)の主項$\\frac{30}{d}$のみで置き換えると両重みとも同じ値$\\varphi(30) = 8$になること、および全正約数$d \\mid 30$に対する$L(30/d)$を計算して剰余項$\\sum_{d \\mid 30} \\mu(d)\\lambda(d)L(30/d) = -6$を求め、正確な$S_\\pm = 8 \\pm (-6)$が再現されることを確かめよ。

::: details ヒント
1. 差$\\Lambda(m) - \\mathbf{1}_{\\mathcal{P}}(m)\\log m$が非零になるのは$m = p^k$（$k \\ge 2$）のときだけであり、和では$p \\le \\sqrt{x + 2}$にわたって指数$k$をまとめることができます。
2. $1 \\le n \\le 30$で$\\gcd(n, 30) = 1$なのは$1$と$7$個の素数であり、包除和では$30$の$8$個の正約数$d \\in \\{1, 2, 3, 5, 6, 10, 15, 30\\}$ごとに$L(30/d)$を表にして計算します。
:::

::: details 解答
1. **$x = 30$における素数冪混入組と差の値**
   $\\mathbf{1}_{\\mathcal{P}}(n)(\\log n) \\le \\Lambda(n)$かつ差$\\Lambda(n) - \\mathbf{1}_{\\mathcal{P}}(n)\\log n$は$n = p^k$（$k \\ge 2$）でのみ$\\log p > 0$をとる。$n \\le 30$では、$n$または$n + 2$が指数$2$以上の素数冪（$32$以下で指数$2$以上の素数冪は$4, 8, 9, 16, 25, 27, 32$）であって他方も素数冪（$n = 1$では$\\Lambda(1) = 0$）となる組$(n, n + 2)$を探せばよい。
   - $n = 2$：$(2, 4 = 2^2)$より寄与$(\\log 2)^2$。
   - $n = 7$：$(7, 9 = 3^2)$より寄与$(\\log 7)\\log 3$。
   - $n = 9$：$(9 = 3^2, 11)$より寄与$(\\log 3)\\log 11$。
   - $n = 23$：$(23, 25 = 5^2)$より寄与$(\\log 23)\\log 5$。
   - $n = 25$：$(25 = 5^2, 27 = 3^3)$より寄与$(\\log 5)\\log 3$。
   - $n = 27$：$(27 = 3^3, 29)$より寄与$(\\log 3)\\log 29$。

   なお$(4, 6)$、$(6, 8)$、$(8, 10)$、$(14, 16)$、$(16, 18)$、$(30, 32)$はもう一方が合成数（非素数冪）であるため$\\Lambda$の積は$0$となる。よって

   $$
   \\begin{aligned}
   \\Psi_2(30) - \\Theta_2(30)
   &= (\\log 2)^2 + (\\log 7)(\\log 3) + (\\log 3)(\\log 11) \\\\
   &\\quad + (\\log 23)(\\log 5) + (\\log 5)(\\log 3) + (\\log 3)(\\log 29)
   \\end{aligned}
   $$

   となる。

   **一般の$x \\ge 2$での上界**
   $\\Lambda_{\\ge 2}(m) := \\Lambda(m) - \\mathbf{1}_{\\mathcal{P}}(m)\\log m \\ge 0$とおくと、$m = p^k$（$k \\ge 2$）のときのみ非零値$\\log p$をとり、それ以外では$0$である。任意の実数$x \\ge 2$と$1 \\le n \\le x$に対して$n + 2 \\le x + 2 \\le 2x$ゆえ$\\Lambda(n), \\Lambda(n+2) \\le \\log(2x) \\ll \\log x$であり、

   $$
   \\begin{aligned}
   0 \\le \\Psi_2(x) - \\Theta_2(x)
   &= \\sum_{1 \\le n \\le x} \\Bigl(\\Lambda_{\\ge 2}(n)\\Lambda(n + 2) + \\mathbf{1}_{\\mathcal{P}}(n)(\\log n)\\Lambda_{\\ge 2}(n + 2)\\Bigr) \\\\
   &\\le 2\\log(2x)\\sum_{m \\le x + 2} \\Lambda_{\\ge 2}(m)
   \\end{aligned}
   $$

   が成り立つ。各素数$p \\le \\sqrt{x + 2}$について$p^k \\le x + 2$（$k \\ge 2$）を満たす指数$k$の個数は高々$\\lfloor\\frac{\\log(x + 2)}{\\log p}\\rfloor - 1 \\le \\frac{\\log(x + 2)}{\\log p}$個ゆえ、その寄与の和は$\\sum_{2 \\le k \\le \\log(x+2)/\\log p} \\log p \\le \\log(x + 2)$で抑えられる。これを$p \\le \\sqrt{x + 2}$について足し上げれば$\\sum_{m \\le x + 2} \\Lambda_{\\ge 2}(m) \\le \\sqrt{x + 2}\\log(x + 2) \\ll \\sqrt{x}\\log x$となるため、

   $$
   0 \\le \\Psi_2(x) - \\Theta_2(x)
   \\ll (\\log x) \\cdot \\sqrt{x}\\log x
   = \\sqrt{x}(\\log x)^2
   $$

   が得られる。

2. **直接計算と包除主項の一致・剰余項の検算**
   $1 \\le n \\le 30$で$\\gcd(n, 30) = 1$を満たす元は$\\{1, 7, 11, 13, 17, 19, 23, 29\\}$の$8$個である。$n = 1$では$\\Omega(1) = 0,\\ \\lambda(1) = +1$より$w_+(1) = 2,\\ w_-(1) = 0$であり、残り$7$個はいずれも素数（$\\Omega(p) = 1,\\ \\lambda(p) = -1$）ゆえ$w_+(p) = 0,\\ w_-(p) = 2$である。したがって直接足せば$S_+ = 2 + 7\\cdot 0 = 2$、$S_- = 0 + 7\\cdot 2 = 14$となる。

   次に<!--ref:arithmetic-abel#prop-2-1|第{n}章 命題 {n}.1-->[第2章 命題 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref--> (2)より$\\delta_1(\\gcd(n, 30)) = \\sum_{d \\mid \\gcd(n, 30)} \\mu(d)$であり、$d \\mid \\gcd(n, 30) \\iff d \\mid 30$かつ$d \\mid n$ゆえ、和の順序を交換し<!--ref:epilogue#thm-90-2|定理 {n}.2-->[定理 90.2](../chapters/ch90-beyond-riemann-hypothesis.md#thm-90-2)<!--/ref--> (3)（$x = 30,\\ d \\mid 30$ゆえ$\\lfloor 30/d\\rfloor = 30/d$）を代入すると

   $$
   S_\\pm
   = \\sum_{d \\mid 30} \\mu(d)\\sum_{\\substack{1 \\le n \\le 30 \\\\ d \\mid n}} w_\\pm(n)
   = \\sum_{d \\mid 30} \\mu(d)\\left(\\frac{30}{d} \\pm \\lambda(d)\\,L\\!\\left(\\frac{30}{d}\\right)\\right)
   $$

   となる。内側の和を式(90.2)の主項$\\frac{30}{d}$だけで置き換えた量は、両重み$w_\\pm$に共通して

   $$
   \\sum_{d \\mid 30} \\mu(d)\\frac{30}{d}
   = 30\\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right)\\left(1 - \\frac{1}{5}\\right)
   = \\varphi(30) = 8
   $$

   に一致し、この主項だけでは$S_+$と$S_-$の違いがまったく現れない。

   続いて$1 \\le m \\le 30$における$L(m) = \\sum_{k=1}^m \\lambda(k)$を$d \\mid 30$の$8$個の約数ごとに計算する。$1 \\le n \\le 20$では本編<!--ref:epilogue#sec-90-4|§{n}.4-->[§90.4](../chapters/ch90-beyond-riemann-hypothesis.md#sec-90-4)<!--/ref-->の通り$L(1) = 1,\\ L(2) = 0,\\ L(3) = -1,\\ L(5) = -1,\\ L(6) = 0$であり、さらに$7 \\le n \\le 15$では$\\lambda(7) = -1,\\ \\lambda(8) = -1,\\ \\lambda(9) = +1,\\ \\lambda(10) = +1$から$L(10) = 0$、$\\lambda(11) = -1,\\ \\lambda(12) = -1,\\ \\lambda(13) = -1,\\ \\lambda(14) = +1,\\ \\lambda(15) = +1$から$L(15) = -1$を得る。そして$21 \\le n \\le 30$の値は順に$+1, +1, -1, +1, +1, +1, -1, -1, -1, -1$で総和が$0$となるため、$L(20) = -4$より$L(30) = -4$である（無平方な約数$d \\mid 30$では$\\mu(d) = (-1)^{\\omega(d)} = (-1)^{\\Omega(d)} = \\lambda(d)$ゆえ常に$\\mu(d)\\lambda(d) = +1$となる）。

   | $d$ | $30/d$ | $\\mu(d)$ | $\\lambda(d)$ | $L(30/d)$ | $\\mu(d)\\lambda(d)L(30/d)$ |
   | :--- | :--- | :--- | :--- | :--- | :--- |
   | $1$ | $30$ | $+1$ | $+1$ | $-4$ | $-4$ |
   | $2$ | $15$ | $-1$ | $-1$ | $-1$ | $-1$ |
   | $3$ | $10$ | $-1$ | $-1$ | $0$ | $0$ |
   | $5$ | $6$ | $-1$ | $-1$ | $0$ | $0$ |
   | $6$ | $5$ | $+1$ | $+1$ | $-1$ | $-1$ |
   | $10$ | $3$ | $+1$ | $+1$ | $-1$ | $-1$ |
   | $15$ | $2$ | $+1$ | $+1$ | $0$ | $0$ |
   | $30$ | $1$ | $-1$ | $-1$ | $+1$ | $+1$ |

   表の最右列を足し合わせると剰余和は

   $$
   \\sum_{d \\mid 30} \\mu(d)\\lambda(d)L\\!\\left(\\frac{30}{d}\\right)
   = -4 - 1 + 0 + 0 - 1 - 1 + 0 + 1
   = -6
   $$

   となり、$S_+ = 8 + (-6) = 2$、$S_- = 8 - (-6) = 14$と完全に一致する。主項だけを見た$\\varphi(30) = 8$の両側に、$L(30/d)$からなる剰余項$-6$が$S_+$と$S_-$の違いを生み出していることが確かめられた。$\\blacksquare$
:::
`,a={};export{a as figures,e as rawExerciseMarkdown,$ as rawMarkdown};
