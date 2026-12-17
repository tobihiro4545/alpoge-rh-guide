# 第<!--chnum:unconditional-consequences-->62<!--/chnum-->章 素数分布の平方根誤差——算術級数と2次体、ルジャンドル予想の壁

$20$以下の奇素数を$4$で割った余りで分けると、$4k + 1$型は$3$個、$4k + 3$型は$4$個である一方、素数冪に重み$\Lambda(n)$を付けたチェビシェフ和では、$4k + 1$型に平方数$9 = 3^2 \equiv 1 \pmod 4$の寄与$\log 3$が加わる。集計の上限を$x = 100000$まで広げると、素数の個数は$4k + 1$型が$4783$個、$4k + 3$型が$4808$個と後者が多い一方、$\Lambda(n)$による重み付き和は約$50071.5130$と約$49968.9607$になり、大小が入れ替わる。

**ルーク・サーナウ**（Luke Sernau）[`[Ser26]`](../references/bibliography.md#bib-ser26)の諸定理を土台とする帰着である<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->からリーマンゼータ関数$\zeta(s)$のリーマン予想（RH）とディリクレ$L$関数$L(s, \chi)$の一般化リーマン予想（GRH）が導かれたとき、素数の問いへ何が返ってくるだろうか。なお、形式証明の公開から学術誌の査読やミレニアム懸賞規定までの$6$段階の区別は<!--ref:verification-stages#sec-61-5|第{n}章 §{n}.5-->[第61章 §61.5](./ch61-verification-stages.md#sec-61-5)<!--/ref-->で整理した通りであり、本章ではその数学的帰結を自分の手で導出する。

本章では<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->から直接、固定法における算術級数の平方根誤差（<!--ref:unconditional-consequences#sec-62-1|§{n}.1-->[§62.1](#sec-62-1)<!--/ref-->〜<!--ref:unconditional-consequences#sec-62-4|§{n}.4-->[§62.4](#sec-62-4)<!--/ref-->）と$2$次体のデデキントゼータ関数のRH（<!--ref:unconditional-consequences#sec-62-5|§{n}.5-->[§62.5](#sec-62-5)<!--/ref-->）を証明する。さらに後述する[`[Sut17]`](../references/bibliography.md#bib-sut17)や[`[DGM15]`](../references/bibliography.md#bib-dgm15)の定理も併せて用いることで、$\mathbb{Q}$上の有限アーベル拡大におけるデデキントゼータ関数のRH、および固定した定数$C > 1$と十分大きなすべての実数$x$に対する短区間$(x, x + C\sqrt{x}\log x)$内の素数の存在（<!--ref:unconditional-consequences#sec-62-6|§{n}.6-->[§62.6](#sec-62-6)<!--/ref-->）を導く。あわせて、漸近誤差の上界がなぜ有限点の順位や連続平方数間の素数（ルジャンドル予想）を直ちには決めないのかを確かめる。

---

<a id="sec-62-1"></a>
## §62.1 算術級数の計数関数とディリクレ$L$関数の零点位置

::: prereq
### 非負三角多項式と$\zeta(s)$の平方根誤差同値 | <!--ref:pnt#lem-26-1|第{n}章 補題 {n}.1-->[第26章 補題 26.1](./ch26-pnt-and-classical-wall.md#lem-26-1)<!--/ref-->・<!--ref:pnt#thm-26-3|定理 {n}.3-->[定理 26.3](./ch26-pnt-and-classical-wall.md#thm-26-3)<!--/ref-->
$3 + 4\cos\theta + \cos 2\theta \ge 0$、およびRHと$\psi(x) = x + O\bigl(\sqrt{x}(\log x)^2\bigr)$の同値性。

### ディリクレ指標とオイラー積・$\operatorname{Re}(s) > 0$への接続 | <!--ref:dirichlet-characters#def-38-2|第{n}章 定義 {n}.2-->[第38章 定義 38.2](./ch38-dirichlet-characters-and-l-functions.md#def-38-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-39-1|定理 {n}.1-->[定理 39.1](./ch39-dirichlet-l-and-prime-sums.md#thm-39-1)<!--/ref-->
法$q$のディリクレ指標の定義、$\operatorname{Re}(s) > 1$上の正則対数の級数表示、および非主指標$L(s, \chi)$の$\operatorname{Re}(s) > 0$への正則接続。

### 非主指標の$L(1, \chi) \ne 0$と零点分類・ディリクレGRH | <!--ref:primes-in-progressions#prop-40-1|第{n}章 命題 {n}.1-->[第40章 命題 40.1](./ch40-nonvanishing-l1-and-dirichlet-theorem.md#prop-40-1)<!--/ref-->・<!--ref:dirichlet-grh#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-gauss-sums-and-dirichlet-grh.md#prop-42-1)<!--/ref-->・<!--ref:dirichlet-grh#def-42-1|定義 {n}.1-->[定義 42.1](./ch42-gauss-sums-and-dirichlet-grh.md#def-42-1)<!--/ref-->・<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->
すべての非主指標に対する$L(1, \chi) \ne 0$、一般の$L(s, \chi)$の零点分類、およびすべての法に対するディリクレGRHと$\zeta(s)$のRH。
:::

### 算術級数の計数関数と$x = 20$の手計算

まず、法$q$のディリクレ指標や算術級数に沿って素数と素数冪を数える関数を揃えておく。<!--ch:pnt-->[第26章](./ch26-pnt-and-classical-wall.md)<!--/ch-->の$\operatorname{Li}(x) := \int_2^x \frac{dt}{\log t}$（$x \ge 2$）と表記を統一する。

<a id="def-62-1"></a>
> **定義 62.1（指標付きチェビシェフ関数と算術級数の素数計数関数）**
> 法$1$を含む正整数$q \in \mathbb{N}$、法$q$のディリクレ指標$\chi \bmod q$、整数$a \in \mathbb{Z}$、および実数$x \ge 0$に対して、
>
> $$
> \begin{aligned}
> \psi(x, \chi) &:= \sum_{1 \le n \le x} \chi(n)\Lambda(n), \\
> \psi(x; q, a) &:= \sum_{\substack{1 \le n \le x \\ n \equiv a \pmod q}} \Lambda(n), \\
> \vartheta(x; q, a) &:= \sum_{\substack{p \le x \\ p \equiv a \pmod q}} \log p, \\
> \pi(x; q, a) &:= \sum_{\substack{p \le x \\ p \equiv a \pmod q}} 1
> \end{aligned}
> $$
>
> と定める（$x < 2$ではすべて$0$とする）。また$x \ge 2$に対し$\operatorname{Li}(x) := \int_2^x \frac{dt}{\log t}$とおく。

$q = 4$と$x = 20$で値を手で確かめよう。$20$以下の奇素数で$4k + 1$型は$5, 13, 17$、$4k + 3$型は$3, 7, 11, 19$であるから、$\pi(20; 4, 1) = 3$、$\pi(20; 4, 3) = 4$、そして

$$
\begin{aligned}
\vartheta(20; 4, 1) &= \log(5 \cdot 13 \cdot 17) = \log 1105, \\
\vartheta(20; 4, 3) &= \log(3 \cdot 7 \cdot 11 \cdot 19) = \log 4389
\end{aligned}
$$

となる。

一方、$20$以下の高次素数冪（$p^k,\ k \ge 2$）は$4, 8, 9, 16$であり、そのうち$2$の冪（$4, 8, 16$）は$4$と互いに素でないため既約剰余類から除かれる。残る高次素数冪は$9 = 3^2 \equiv 1 \pmod 4$だけであるため、

$$
\begin{aligned}
\psi(20; 4, 1) &= \vartheta(20; 4, 1) + \log 3 = \log 3315, \\
\psi(20; 4, 3) &= \vartheta(20; 4, 3) = \log 4389
\end{aligned}
$$

と差がつく。$3 \equiv 3 \pmod 4$から$3^2 \equiv 1 \pmod 4$が生じるように、素数の平方が別の剰余類へ入り込む<!--mn:mn-62-1-->ことで$4k + 1$型の$\psi$だけに$\log 3$が加わる。

::: margin mn-62-1 | 高次素数冪と合同類の行き来 | 素数の平方が別の剰余類へ入り込む
$p \equiv 3 \pmod 4$であっても平方すると$p^2 \equiv 1 \pmod 4$へ移ります。そのため$\psi(x; 4, 1)$には奇素数の平方$p^2 \le x$の寄与が積み上がり、有限の$x$では$\pi(x; 4, a)$と$\psi(x; 4, a)$の大小が食い違う一因になります。
:::

法$4$の指標は主指標$\chi_0$と実指標$\chi_{-4}$（$\chi_{-4}(1) = 1,\ \chi_{-4}(3) = -1$、偶数で$0$）のみであり、次のように分解される。

$$
\begin{aligned}
\psi(20, \chi_0) &= \psi(20; 4, 1) + \psi(20; 4, 3) = \psi(20) - 4\log 2, \\
\psi(20, \chi_{-4}) &= \psi(20; 4, 1) - \psi(20; 4, 3) = \log\frac{3315}{4389}
\end{aligned}
$$

### 歴史的系譜と$\operatorname{Re}(s) > 0$の零点位置

歴史を振り返ると、**ペーター・グスタフ・ディリクレ**（Peter Gustav Lejeune Dirichlet）は1837年の論文[`[Dir1837]`](../references/bibliography.md#bib-dir1837)で、現代の書き方でいう非主指標の$L(1, \chi) \ne 0$にあたる非消滅を用いて算術級数の素数の無限性を確立した。続く1896年に**ジャック・アダマール**（Jacques Hadamard）[`[Had1896]`](../references/bibliography.md#bib-had1896)と**シャルル＝ジャン・ド・ラ・ヴァレ・プーサン**（Charles-Jean de la Vallée Poussin）[`[dlVP1896]`](../references/bibliography.md#bib-dlvp1896)がすべての実数$t \ne 0$に対する$\zeta(1 + it) \ne 0$から素数定理を証明し、さらにド・ラ・ヴァレ・プーサンは1899年の論文[`[dlVP1899]`](../references/bibliography.md#bib-dlvp1899)で無零点領域と誤差評価を定量的に精密化した。1901年には**ヘルゲ・フォン・コッホ**（Helge von Koch）[`[Koc1901]`](../references/bibliography.md#bib-koc1901)がRHのもとでの平方根誤差を導いた。

ここからは<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->で得られたRHとディリクレGRHを起点に、まず主指標$\chi_0$の素数和の評価と非主指標の$\operatorname{Re}(s) > 0$における零点位置を確認しよう。閉半平面$\operatorname{Re}(s) \ge 1$における非主指標$L(s, \chi)$の無零点性はすでに<!--ref:dirichlet-grh#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-gauss-sums-and-dirichlet-grh.md#prop-42-1)<!--/ref--> (2)に含まれている（そこでは$\operatorname{Re}(s) = 1,\ t \ne 0$に<!--ex:primes-in-progressions#exr-40-2|第{n}章 問題 {n}.2-->[第40章 問題 40.2](../exercises/ex40.md#exr-40-2)<!--/ex-->を用いた）が、ここでも関数等式を経由せず$\operatorname{Re}(s) > 0$への解析接続と同じ非負三角多項式によるその証明を本文中で直接たどっておく。

<a id="prop-62-1"></a>
> **命題 62.1（主指標の$\psi(x, \chi_0)$評価と非主指標の$\operatorname{Re}(s) > 0$の零点位置）**
> 正整数$q \in \mathbb{N}$と法$q$のディリクレ指標$\chi \bmod q$に対し、<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->のもとで次が成り立つ。
>
> 1. **主指標の誤差評価**
>    $\omega(q)$を$q$の相異なる素因数の個数（とくに$\omega(1) = 0$）とするとき、すべての実数$x \ge 2$に対して$0 \le \psi(x) - \psi(x, \chi_0) \le \omega(q)\log x$が成り立ち、絶対定数を暗黙定数として
>
>    $$
>    \psi(x, \chi_0) = x + O\bigl(\sqrt{x}(\log x)^2\bigr) + O\bigl(\omega(q)\log x\bigr)
>    $$
>
>    を得る。
> 2. **非主指標の無零点領域と$\operatorname{Re}(s) > 0$の零点**
>    $\chi \ne \chi_0$（非原始指標でもよい）とする。$L(s, \chi)$は$\operatorname{Re}(s) > 0$で正則であり、$\operatorname{Re}(s) \ge 1$上で零点を持たない。したがって$\operatorname{Re}(s) > 0$における$L(s, \chi)$の零点はすべて$\rho = \frac{1}{2} + i\gamma$（$\gamma \in \mathbb{R}$、$\gamma = 0$を除外せず重複度込み）に限られる。

**証明.** **(1)** $\chi_0(n)$は$\gcd(n, q) = 1$で$1$、$\gcd(n, q) > 1$で$0$であるから、$n = p^k \le x$で$\chi_0(n) = 0$となるのは$p \mid q$かつ$1 \le k \le \lfloor\frac{\log x}{\log p}\rfloor$のときに限られる（$q = 1$では空和$0 = \omega(1)\log x$）。したがって

$$
0 \le \psi(x) - \psi(x, \chi_0)
= \sum_{\substack{p \mid q \\ p \le x}} \left\lfloor\frac{\log x}{\log p}\right\rfloor \log p
\le \omega(q)\log x
$$

が成り立つ。<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->（$\zeta(s)$のRH）と<!--ref:pnt#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-pnt-and-classical-wall.md#thm-26-3)<!--/ref-->により$\psi(x) = x + O\bigl(\sqrt{x}(\log x)^2\bigr)$であるから、差を引けば主張の式を得る。

**(2)** $\chi \ne \chi_0$のとき、<!--ref:dirichlet-l-continuation#thm-39-1|第{n}章 定理 {n}.1-->[第39章 定理 39.1](./ch39-dirichlet-l-and-prime-sums.md#thm-39-1)<!--/ref--> (1)より$L(s, \chi)$は$\operatorname{Re}(s) > 0$で正則であり、<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref--> (1)より$\operatorname{Re}(s) > 1$では零点を持たない。境界$\operatorname{Re}(s) = 1$上では、$t = 0$の場合は<!--ref:primes-in-progressions#prop-40-1|第{n}章 命題 {n}.1-->[第40章 命題 40.1](./ch40-nonvanishing-l1-and-dirichlet-theorem.md#prop-40-1)<!--/ref--> (2)より$L(1, \chi) \ne 0$である。

次に実数$t \in \mathbb{R} \setminus \{0\}$に対して$L(1 + it, \chi) \ne 0$を直接確かめる。実数$\sigma > 1$に対し、<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref--> (3)の正則対数の級数表示から実部の線形結合

$$
\begin{aligned}
&3\log\zeta(\sigma) + 4\operatorname{Re}\log L(\sigma + it, \chi) \\
&\qquad + \operatorname{Re}\log L(\sigma + 2it, \chi^2) \\
&\quad = \sum_{p \in \mathcal{P}} \sum_{k=1}^\infty \frac{3 + 4\operatorname{Re}\bigl(\chi(p)^k p^{-ikt}\bigr) + \operatorname{Re}\bigl(\chi^2(p)^k p^{-2ikt}\bigr)}{k\,p^{k\sigma}}
\end{aligned}
$$

を組む。$p \mid q$の素数では$\chi(p) = \chi^2(p) = 0$ゆえ分子に$3 > 0$だけが残る。$p \nmid q$の素数では$\lvert\chi(p)\rvert = 1$ゆえ$\chi(p) = e^{i\alpha_p}$（$\alpha_p \in \mathbb{R}$）と書け、$\theta_{p, k} := k(\alpha_p - t\log p)$とおくと分子は$3 + 4\cos\theta_{p, k} + \cos(2\theta_{p, k})$に等しく、<!--ref:pnt#lem-26-1|第{n}章 補題 {n}.1-->[第26章 補題 26.1](./ch26-pnt-and-classical-wall.md#lem-26-1)<!--/ref--> (1)より$0$以上である。よって両辺の指数をとれば

$$
\bigl\lvert\zeta(\sigma)\bigr\rvert^3\, \bigl\lvert L(\sigma + it, \chi)\bigr\rvert^4\, \bigl\lvert L(\sigma + 2it, \chi^2)\bigr\rvert \ge 1 \qquad (\sigma > 1)
$$

が成り立つ。

もし$L(1 + it, \chi) = 0$であったなら、$\sigma \to 1+$で$L(\sigma + it, \chi) = O_{\chi, t}(\sigma - 1)$および$\zeta(\sigma) = O\bigl((\sigma - 1)^{-1}\bigr)$である。また$\chi^2$がたとえ主指標$\chi_0$であっても、$t \ne 0$のため$1 + 2it \ne 1$であり極と重ならないから、<!--ref:dirichlet-l-continuation#thm-39-1|第{n}章 定理 {n}.1-->[第39章 定理 39.1](./ch39-dirichlet-l-and-prime-sums.md#thm-39-1)<!--/ref-->より$L(\sigma + 2it, \chi^2) = O_{q, t}(1)$となる。よって積の左辺は$O_{q, \chi, t}(\sigma - 1) \xrightarrow{\sigma \to 1+} 0$となり、$1$以上であることに反する。

以上により$L(s, \chi)$の$\operatorname{Re}(s) > 0$の零点はすべて$0 < \operatorname{Re}(\rho) < 1$にあり、<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->（<!--ref:dirichlet-grh#def-42-1|第{n}章 定義 {n}.1-->[第42章 定義 42.1](./ch42-gauss-sums-and-dirichlet-grh.md#def-42-1)<!--/ref-->の意味でのディリクレGRH）から$\rho = \frac{1}{2} + i\gamma$（$\gamma \in \mathbb{R}$）に限られる。$\blacksquare$

注意として、複素数値をとる非実指標$\chi$では零点集合が実軸に関して上下対称（$\gamma \leftrightarrow -\gamma$）であるとは限らない。以降の節では上下対称性を一切仮定せずに議論を進める。

---

<a id="sec-62-2"></a>
## §62.2 法$q$に一様な局所零点個数と対数微分の部分分数表示

::: prereq
### 星形領域の線積分・最大値の原理・除去可能特異点 | <!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->・<!--ref:identity-continuation#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-identity-theorem-and-zeta-extension.md#thm-8-2)<!--/ref-->・<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
星形領域上での正則関数の原始関数構成、最大値の原理、および穿孔近傍で有界な孤立特異点の正則補完。

### イェンセンの公式とボレル＝カラテオドリの補題 | <!--ref:stirling-jensen#thm-15-2|第{n}章 定理 {n}.2-->[第15章 定理 15.2](./ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref-->・<!--ref:hadamard-product#prop-16-1|第{n}章 命題 {n}.1-->[第16章 命題 16.1](./ch16-borel-caratheodory-and-hadamard-product.md#prop-16-1)<!--/ref-->
円板内の零点個数上界$n_f(r)\log(R/r) \le \log\bigl(M_f(R)/\lvert f(0)\rvert\bigr)$と、実部の上界からの導関数評価。

### 非主指標の累積和評価と$\operatorname{Re}(s) > 0$の積分表示 | <!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#lem-39-1|補題 {n}.1-->[補題 39.1](./ch39-dirichlet-l-and-prime-sums.md#lem-39-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-39-1|定理 {n}.1-->[定理 39.1](./ch39-dirichlet-l-and-prime-sums.md#thm-39-1)<!--/ref-->
$\operatorname{Re}(s) > 1$上の逆数級数、$\lvert A_\chi(x)\rvert \le \frac{\varphi(q)}{2}$、および$\operatorname{Re}(s) > 0$における$L(s, \chi)$の積分表示と正則性。

### 非主指標の$\operatorname{Re}(s) > 0$における零点位置 | <!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->・<!--ref:unconditional-consequences#prop-62-1|§{n}.1 命題 {n}.1-->[§62.1 命題 62.1](#prop-62-1)<!--/ref-->
ディリクレGRHによる$\operatorname{Re}(s) > 0$内の零点$\rho = \frac{1}{2} + i\gamma$の特定。
:::

次節のペロン積分と<!--ch:least-nonresidue-primality-->[第63章](../outline.md#ch-least-nonresidue-primality)<!--/ch-->の導手一様評価の双方で使うため、法$q$と虚部$u$に一様な**絶対定数**による局所評価を確立する。ここで何に困っているかを確認しておこう。

<!--ch:perron-distributions-->[第23章](./ch23-perron-formula-and-horizontal-contours.md)<!--/ch-->ではアダマール積と$\Gamma'/\Gamma$から局所部分分数展開を導いたが、非原始指標も含めて法$q$への依存を絶対定数で揃えたい場合、関数等式を経由せずに$\operatorname{Re}(s) > 0$内の積分表示だけで処理する方が見通しがよい。そこで中心$s_0 = 2 + iu$の周りで外側から順に半径を少しずつ縮める<!--mn:mn-62-2-->五段階の同心円$1.95 \to 1.90 \to 1.85 \to 1.80 \to 1.75$をとり、イェンセンの公式・最大値の原理・ボレル＝カラテオドリの補題を順につなぐ。

::: margin mn-62-2 | 五段階の同心円半径の役割 | 外側から順に半径を少しずつ縮める
半径$1.95$は$\operatorname{Re}(s_0 + z) \ge 0.05 > 0$を保つ外枠、$1.90$は零点因子を割っても分母が$0.05$以上離れる安全円、$1.85$は$\lvert\gamma - u\rvert \le 1$の零点をすべて囲う円、$1.80$と$1.75$は正則対数へボレル＝カラテオドリの補題を当てて$\sigma = \frac{1}{4}$（$z = -1.75$）へ届く半径です。
:::

<a id="lem-62-1"></a>
> **補題 62.1（法$q$に一様な局所零点個数と対数微分の部分分数表示）**
> <!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->のもとで、$q \in \mathbb{N}$、$\chi \ne \chi_0 \bmod q$（よって$q \ge 3$）、任意の実数$u \in \mathbb{R}$をとり、$s_0 := 2 + iu$、$F(z) := L(s_0 + z, \chi)$、および$D := \log\bigl(q(\lvert u\rvert + 3)\bigr)$とおく。このとき、すべて絶対定数を暗黙定数として次が成り立つ。
>
> 1. **局所零点個数と$\lvert\gamma - u\rvert \le 1$の包含**
>    閉円板$\overline{D(0, 1.85)}$内の$F(z)$の重複度込み零点個数$n_F(1.85)$（すなわち閉円板$\overline{D(s_0, 1.85)}$内の$L(s, \chi)$の重複度込み零点個数）は$n_F(1.85) \ll D$を満たす。また、$\lvert\gamma - u\rvert \le 1$を満たす$L(s, \chi)$の零点$\rho = \frac{1}{2} + i\gamma$はすべて$s$平面の閉円板$\overline{D(s_0, 1.85)}$に属し、対応する$z = \rho - s_0$は$z$平面の閉円板$\overline{D(0, 1.85)}$に属する。
> 2. **局所部分分数表示**
>    $\lvert z\rvert \le 1.75$かつ$L(s_0 + z, \chi) \ne 0$を満たすすべての$z \in \mathbb{C}$に対して、和を重複度込みとして
>
>    $$
>    \frac{L'}{L}(s_0 + z, \chi)
>    = \sum_{\lvert\rho - s_0\rvert \le 1.85} \frac{1}{s_0 + z - \rho} + O(D) \tag{62.1}
>    $$
>
>    が成り立つ。
> 3. **垂直線$\operatorname{Re}(s) = \frac{1}{4}$上の対数微分評価**
>    すべての実数$u \in \mathbb{R}$に対して$\frac{L'}{L}\bigl(\frac{1}{4} + iu, \chi\bigr) = O(D)$が成り立つ。

**証明.** **(1)** $\chi \ne \chi_0 \bmod q$より$\varphi(q) \ge 2$ゆえ$q \ge 3$であり、$D \ge \log 9 > 2$である。<!--ref:dirichlet-l-continuation#thm-39-1|第{n}章 定理 {n}.1-->[第39章 定理 39.1](./ch39-dirichlet-l-and-prime-sums.md#thm-39-1)<!--/ref--> (1)より$F(z)$は半平面$\operatorname{Re}(s_0 + z) > 0$、とくに開円板$D(0, 2)$上で正則であり、$\lvert z\rvert \le 1.95$では$\sigma := \operatorname{Re}(s_0 + z) \ge 2 - 1.95 = 0.05 = \frac{1}{20}$および$\lvert s_0 + z\rvert \le \lvert u\rvert + 3.95 \le \frac{4}{3}(\lvert u\rvert + 3)$が成り立つ。

同定理の積分表示$L(s, \chi) = s\int_1^\infty A_\chi(x)x^{-s-1}\,dx$と<!--ref:dirichlet-l-continuation#lem-39-1|第{n}章 補題 {n}.1-->[第39章 補題 39.1](./ch39-dirichlet-l-and-prime-sums.md#lem-39-1)<!--/ref-->の評価$\lvert A_\chi(x)\rvert \le \frac{\varphi(q)}{2} \le q$を用いると、$\lvert z\rvert \le 1.95$上で

$$
\begin{aligned}
\lvert F(z)\rvert
&\le \lvert s_0 + z\rvert \int_1^\infty \frac{q}{x^{\sigma + 1}}\,dx \\
&= \frac{q\lvert s_0 + z\rvert}{\sigma} \\
&\le \frac{80}{3}\,q(\lvert u\rvert + 3)
\end{aligned}
$$

が得られる。一方、中心$z = 0$（$s_0 = 2 + iu$）では<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref--> (1)の逆数級数より

$$
\frac{1}{\lvert F(0)\rvert}
= \left\lvert \sum_{n=1}^\infty \frac{\mu(n)\chi(n)}{n^{2 + iu}}\right\rvert
\le \sum_{n=1}^\infty \frac{1}{n^2}
= \zeta(2)
$$

となるため、$\lvert F(0)\rvert \ge \zeta(2)^{-1} > 0$が成り立つ。

$R := 1.95$、$r := 1.85$としてイェンセンの公式の上界（<!--ref:stirling-jensen#thm-15-2|第{n}章 定理 {n}.2-->[第15章 定理 15.2](./ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref--> (3)）を$F$へ適用すると、

$$
\begin{aligned}
n_F(1.85)\log\frac{1.95}{1.85}
&\le \log\frac{M_F(1.95)}{\lvert F(0)\rvert} \\
&\le \log\frac{80\zeta(2)}{3} + D
\end{aligned}
$$

となり、$D > 2$から$m := n_F(1.85) \ll D$を得る。また<!--ref:unconditional-consequences#prop-62-1|§{n}.1 命題 {n}.1-->[§62.1 命題 62.1](#prop-62-1)<!--/ref--> (2)により$\operatorname{Re}(s) > 0$の零点はすべて$\rho = \frac{1}{2} + i\gamma$の形であるため、$\lvert\gamma - u\rvert \le 1$ならば

$$
\begin{aligned}
\lvert\rho - s_0\rvert^2
&= \left(\frac{1}{2} - 2\right)^2 + (\gamma - u)^2 \\
&\le 2.25 + 1 = 3.25 \\
&< 3.4225 = 1.85^2
\end{aligned}
$$

となり、$\rho \in \overline{D(s_0, 1.85)}$（すなわち$z = \rho - s_0 \in \overline{D(0, 1.85)}$）がすべて成り立つ。

**(2)** 閉円板$\overline{D(0, 1.85)}$内の$F(z)$の零点を重複度込みで$a_1, \dots, a_m$（$a_j = \rho_j - s_0$、$F(0) \ne 0$より$a_j \ne 0$）と並べ、

$$
G(z) := \frac{F(z)}{F(0)}\prod_{j=1}^m \frac{-a_j}{z - a_j}
$$

を定める（$m = 0$のときは空積$1$とする）。各零点の重複度が分母の因子と相殺するため、除去可能特異点定理（<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (1)）により$G(z)$は$D(0, 2)$上正則に補完され、$G(0) = 1$かつ$\overline{D(0, 1.85)}$上で零点を持たない。

円周$\lvert z\rvert = 1.90$上では、すべての$j$で$\lvert z - a_j\rvert \ge 1.90 - \lvert a_j\rvert \ge 1.90 - 1.85 = 0.05$および$\lvert a_j\rvert \le 1.85$が成り立つから、$\bigl\lvert\frac{-a_j}{z - a_j}\bigr\rvert \le \frac{1.85}{0.05} = 37$である。したがって$\lvert z\rvert = 1.90$上で

$$
\lvert G(z)\rvert
\le \frac{80\zeta(2)}{3}\,q(\lvert u\rvert + 3)\cdot 37^m
$$

が成り立つ。最大値の原理（<!--ref:identity-continuation#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-identity-theorem-and-zeta-extension.md#thm-8-2)<!--/ref-->）によりこの上界は$\overline{D(0, 1.90)}$全体、とくに$\overline{D(0, 1.80)}$上で保たれる。

開円板$D(0, 1.85)$は星形領域であり$G$はそこで零点を持たないため、線積分で

$$
h(z) := \int_{[0, z]} \frac{G'(w)}{G(w)}\,dw \qquad \bigl(z \in D(0, 1.85)\bigr)
$$

と定めると（<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->）、$h(0) = 0$かつ$\bigl(G e^{-h}\bigr)' = 0$より$e^{h(z)} = G(z)$、すなわち$D(0, 1.85)$上で

$$
\begin{aligned}
\operatorname{Re} h(z)
&= \log\lvert G(z)\rvert \\
&\le \log\frac{80\zeta(2)}{3} + D + m\log 37 \\
&\ll D
\end{aligned}
$$

が成り立つ（(1)の$m \ll D$と$D > 2$を用いた）。そこで$h$にボレル＝カラテオドリの補題（<!--ref:hadamard-product#prop-16-1|第{n}章 命題 {n}.1-->[第16章 命題 16.1](./ch16-borel-caratheodory-and-hadamard-product.md#prop-16-1)<!--/ref--> (2)、$k = 1,\ R = 1.80,\ r = 1.75$）を適用すると、$\lvert z\rvert \le 1.75$のすべての$z$に対して

$$
\left\lvert\frac{G'(z)}{G(z)}\right\rvert
= \lvert h'(z)\rvert
\le \frac{8 \cdot 1.80}{(1.80 - 1.75)^2}\,A_h(1.80)
\ll D
$$

を得る。$L(s_0 + z, \chi) \ne 0$なる$\lvert z\rvert \le 1.75$で$G(z) = \frac{F(z)}{F(0)}\prod_{j=1}^m\frac{-a_j}{z - a_j}$の対数微分をとれば

$$
\begin{aligned}
\frac{F'(z)}{F(z)}
&= \frac{G'(z)}{G(z)} + \sum_{j=1}^m \frac{1}{z - a_j} \\
&= \sum_{\lvert\rho - s_0\rvert \le 1.85} \frac{1}{s_0 + z - \rho} + O(D)
\end{aligned}
$$

となり、(62.1)が証明される。

**(3)** (2)に$z = -1.75$（よって$s_0 + z = \frac{1}{4} + iu$）を代入する。<!--ref:unconditional-consequences#prop-62-1|§{n}.1 命題 {n}.1-->[§62.1 命題 62.1](#prop-62-1)<!--/ref--> (2)より$L(s, \chi)$は$\operatorname{Re}(s) = \frac{1}{4}$上に零点を持たず、さらに閉円板$\overline{D(s_0, 1.85)}$内の各零点$\rho = \frac{1}{2} + i\gamma$に対して$\bigl\lvert\frac{1}{4} + iu - \rho\bigr\rvert \ge \frac{1}{2} - \frac{1}{4} = \frac{1}{4}$が成り立つ。項数も(1)より$m \ll D$個であるから、

$$
\left\lvert\frac{L'}{L}\left(\frac{1}{4} + iu, \chi\right)\right\rvert
\le 4m + O(D)
\ll D
$$

がすべての$u \in \mathbb{R}$で成り立つ。$\blacksquare$

---

<a id="sec-62-3"></a>
## §62.3 ペロン積分と非主指標の素数冪和評価

::: prereq
### 留数定理と対数微分の留数 | <!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
長方形周回路上の留数定理と、重複度$m$の零点における$f'/f$の留数$+m$。

### 打ち切りペロン公式と$L'/L$のディリクレ級数 | <!--ref:perron-distributions#thm-23-1|第{n}章 定理 {n}.1-->[第23章 定理 23.1](./ch23-perron-formula-and-horizontal-contours.md#thm-23-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref-->
一般ディリクレ級数の打ち切りペロン積分表示と、$\operatorname{Re}(s) > 1$における$-\frac{L'(s, \chi)}{L(s, \chi)}$の級数表示。

### 誘導指標の虚軸上の零点と局所対数微分評価 | <!--ref:dirichlet-grh#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-gauss-sums-and-dirichlet-grh.md#prop-42-1)<!--/ref-->・<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->・<!--ref:unconditional-consequences#prop-62-1|§{n}.1 命題 {n}.1-->[§62.1 命題 62.1](#prop-62-1)<!--/ref-->・<!--ref:unconditional-consequences#lem-62-1|§{n}.2 補題 {n}.1-->[§62.2 補題 62.1](#lem-62-1)<!--/ref-->
$p \mid q,\ p \nmid f$なる素因数がある場合に有限因子が虚軸上にもつ零点、非主指標の$\operatorname{Re}(s) > 0$の零点位置、および$\overline{D(s_0, 1.85)}$内の零点個数と$\operatorname{Re}(s) = \frac{1}{4}$上の対数微分評価。
:::

<!--ch:perron-distributions-->[第23章](./ch23-perron-formula-and-horizontal-contours.md)<!--/ch-->では$\zeta(s)$の明示公式を導くために積分路を左半平面$\operatorname{Re}(s) < 0$の奥まで押し出したが、平方根誤差$O_q\bigl(\sqrt{x}(\log x)^2\bigr)$を得るだけならそこまで進む必要はない。左端を$\sigma = \frac{1}{4}$で止めても左垂直辺の因子$X^{1/4}$は$\sqrt{x}$より真に小さく、誤差へ吸収されるからである。

さらに左端を$\sigma = \frac{1}{4} > 0$にとどめることには、原点と虚軸を同時に避ける<!--mn:mn-62-3-->という大きな利点がある。長方形が$s = 0$を囲わなければ、被積分関数$\bigl(-\frac{L'}{L}(s, \chi)\bigr)\frac{X^s}{s}$について原点$s = 0$における$\frac{1}{s}$の極と$\frac{L'}{L}$由来の極の有無・次数を調べずに済む。加えて、法$q$が導手$f$にない素因数$p$（$p \mid q,\ p \nmid f$）をもつ非原始指標では、有限因子$1 - \chi^*(p)p^{-s}$が虚軸$\operatorname{Re}(s) = 0$上にもつ無限個の零点（<!--ref:dirichlet-grh#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-gauss-sums-and-dirichlet-grh.md#prop-42-1)<!--/ref--> (2)）が$\frac{L'}{L}(s, \chi)$の極になるが、これらにも一切触れずに済むため、非原始指標に対しても関数等式なしで証明が閉じる。

::: margin mn-62-3 | 虚軸の手前で積分路を止める利点 | 原点と虚軸を同時に避ける
原点$s = 0$では$\frac{1}{s}$単独には$1$位の極があるものの、$L(0, \chi) = 0$なら$\frac{L'}{L}$の極と重なり、逆に$L(0, \chi) \ne 0$かつ$L'(0, \chi) = 0$なら相殺し得ます。また非原始指標でも、導手$4$の$\chi^* = \chi_{-4}$を法$8$へ誘導した場合は$2 \mid 4$ゆえ追加因子が空積で$L(s, \chi) = L(s, \chi_{-4})$のままですが、$p \mid q,\ p \nmid f$なる素数$p$がある場合には虚軸上で零点の重複度が増えます（新たな零点が無限個現れ、$s = 0$では既存の零点と重なる場合もあります）。$\operatorname{Re}(s) = \frac{1}{4}$で止めれば、そのどちらの留数解析も不要になります。
:::

前節の<!--ref:unconditional-consequences#lem-62-1|§{n}.2 補題 {n}.1-->[§62.2 補題 62.1](#lem-62-1)<!--/ref-->を打ち切りペロン公式と結び、法$q$の依存まで見通せる形で非主指標の$\psi(x, \chi)$を評価しよう。

<a id="thm-62-1"></a>
> **定理 62.1（非主指標に対する$\psi(x, \chi)$の平方根評価）**
> <!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->のもとで、任意の$q \in \mathbb{N}$、任意の非主指標$\chi \ne \chi_0 \bmod q$（非原始指標でもよい）、およびすべての実数$x \ge 2$に対して、絶対定数を暗黙定数として
>
> $$
> \begin{aligned}
> \psi(x, \chi)
> &\ll \sqrt{x}\,\log x\,\log\bigl(q(x + 3)\bigr) \\
> &\quad + \bigl(\log\bigl(q(x + 3)\bigr)\bigr)^2
> \end{aligned} \tag{62.2}
> $$
>
> が成り立つ。とくに法$q$を固定するとき、すべての$x \ge 2$で$\psi(x, \chi) = O_q\bigl(\sqrt{x}(\log x)^2\bigr)$が成り立つ。

**証明.** まず$x \ge 4$の場合を示し、$2 \le x < 4$は最後に吸収する。$x \ge 4$に対し、半整数$X := \lfloor x\rfloor + \frac{1}{2} \ge \frac{9}{2}$と$c := 1 + \frac{1}{\log X}$をおく。$\log X > \log 4 > 1$より$1 < c < 2$かつ$X^c = e X$である。また$X \notin \mathbb{N}$より$\sum_{n \le X}' \chi(n)\Lambda(n) = \psi(x, \chi)$となる。

**ステップ1（零点を避ける高さ$T \in [X, X + 1]$の選択）.** 複素指標では零点の上下対称性を仮定しないため、両方の符号$\pm T$を同時に零点から離す必要がある。<!--ref:unconditional-consequences#prop-62-1|§{n}.1 命題 {n}.1-->[§62.1 命題 62.1](#prop-62-1)<!--/ref--> (2)より$\operatorname{Re}(s) > 0$の零点はすべて$\rho = \frac{1}{2} + i\gamma$の形をとる。$t \in [X, X + 1]$に対して$\lvert\gamma - t\rvert \le 1$または$\lvert\gamma + t\rvert \le 1$を満たし得る零点は、$\gamma \in [X - 1, X + 2]$または$\gamma \in [-X - 2, -X + 1]$に属するものに限られる。

これら$2$つの長さ$3$の閉区間は、$u = \pm(X - \frac{1}{2}),\ \pm(X + \frac{1}{2}),\ \pm(X + \frac{3}{2})$を中心とする$6$個の長さ$2$の閉区間$[u - 1, u + 1]$で覆われ、いずれでも$\lvert u\rvert + 3 \le X + \frac{9}{2} \le 2(X + 3)$が成り立つ。したがって<!--ref:unconditional-consequences#lem-62-1|§{n}.2 補題 {n}.1-->[§62.2 補題 62.1](#lem-62-1)<!--/ref--> (1)より、これら$2$区間に属する零点の重複度込み総数$N_0$は、ある絶対定数$A \ge 1$に対し$N_0 \le A\log\bigl(q(X + 3)\bigr)$を満たす。

そこで絶対定数$c_0 := \frac{1}{4(A + 1)}$および$\delta := \frac{c_0}{\log(q(X + 3))}$とおき、対象となる$N_0$個の各零点ごとに$2$つの開区間$(\gamma - \delta, \gamma + \delta)$と$(-\gamma - \delta, -\gamma + \delta)$を$[X, X + 1]$から除く。除かれる長さの合計は高々

$$
4\delta N_0 \le \frac{A}{A + 1} < 1
$$

であるから、区間$[X, X + 1]$には$\lvert\gamma \pm T\rvert \ge \delta$をこれら$N_0$個の零点に対して満たす実数$T \in [X, X + 1]$が少なくとも$1$つ存在する。他方、対象外の零点では$q \ge 3,\ X > 4$より$\delta < 1 < \lvert\gamma \pm T\rvert$が成り立つ。よってこの$T \in [X, X + 1]$は、**すべての**零点$\rho = \frac{1}{2} + i\gamma$について両符号とも

$$
\lvert\gamma \pm T\rvert \ge \frac{c_0}{\log\bigl(q(X + 3)\bigr)}
$$

を満たす。

**ステップ2（水平辺上の$L'/L$評価）.** $s = \sigma \pm iT$（$\frac{1}{4} \le \sigma \le c$）に対し、$s_0^\pm := 2 \pm iT$と$z := \sigma - 2 \in [-1.75, 0]$（$\lvert z\rvert \le 1.75$）をとって<!--ref:unconditional-consequences#lem-62-1|§{n}.2 補題 {n}.1-->[§62.2 補題 62.1](#lem-62-1)<!--/ref--> (2)の式(62.1)を適用する。円板$\overline{D(s_0^\pm, 1.85)}$内の各零点$\rho = \frac{1}{2} + i\gamma$について、$\lvert\gamma \mp T\rvert \le 1$ならステップ1より$\lvert s - \rho\rvert \ge \lvert T \mp \gamma\rvert \ge \delta$であり、$\lvert\gamma \mp T\rvert > 1$でも$\delta < 1 < \lvert s - \rho\rvert$が成り立つ。同補題(1)より和の項数は$\ll \log\bigl(q(X + 3)\bigr)$個（$T \le X + 1$ゆえ$T + 3 \le 2(X + 3)$）であるから、水平辺$\frac{1}{4} \le \sigma \le c$上で一様に

$$
\left\lvert\frac{L'}{L}(\sigma \pm iT, \chi)\right\rvert
\ll \bigl(\log\bigl(q(X + 3)\bigr)\bigr)^2
$$

を得る。

**ステップ3（打ち切りペロン公式の誤差評価）.** <!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref--> (3)の$-\frac{L'(s, \chi)}{L(s, \chi)} = \sum_{n=1}^\infty \chi(n)\Lambda(n)n^{-s}$に<!--ref:perron-distributions#thm-23-1|第{n}章 定理 {n}.1-->[第23章 定理 23.1](./ch23-perron-formula-and-horizontal-contours.md#thm-23-1)<!--/ref--> (1)を適用すると（$X \notin \mathbb{N}$より端点の項はなく、$\lvert\chi(n)\Lambda(n)\rvert \le \Lambda(n)$）、

$$
\psi(x, \chi)
= \frac{1}{2\pi i}\int_{c - iT}^{c + iT} \left(-\frac{L'}{L}(s, \chi)\right)\frac{X^s}{s}\,ds + E_\chi(X, T)
$$

となり、誤差は

$$
\lvert E_\chi(X, T)\rvert
\le \sum_{n \ge 2}\Lambda(n)\left(\frac{X}{n}\right)^c \min\!\left(1,\ \frac{1}{\pi T\lvert\log(X/n)\rvert}\right)
$$

で抑えられる。この和を$n$の範囲で近傍と遠方の$2$つに分けてそれぞれ評価する。

- **近傍の項（$\frac{X}{2} \le n \le 2X$）**
  この範囲では$\Lambda(n)(X/n)^c \le 4\log(2X) \ll \log X$である。さらに$n < X$では$-\log(n/X) \ge 1 - \frac{n}{X} = \frac{X - n}{X}$、$n > X$では$\log(n/X) = \int_1^{n/X}\frac{dt}{t} \ge \frac{n - X}{2X}$が成り立つため、常に$\lvert\log(X/n)\rvert \ge \frac{\lvert X - n\rvert}{2X}$を得る。$X = \lfloor x\rfloor + \frac{1}{2}$より整数$n$との距離$\lvert X - n\rvert$は$X$の両側へ$\frac{1}{2}, \frac{3}{2}, \dots$と並ぶから、

  $$
  \sum_{X/2 \le n \le 2X}\frac{1}{\lvert X - n\rvert}
  \le 2\sum_{0 \le k \le 2X}\frac{1}{k + 1/2}
  \ll \log X
  $$

  となり、$T \ge X$と合わせてこの範囲の寄与は$O\bigl((\log X)^2\bigr)$である。

- **遠方の項（$n < \frac{X}{2}$または$n > 2X$）**
  この範囲では$\lvert\log(X/n)\rvert > \log 2$ゆえ、寄与は$\ll \frac{X^c}{T}\sum_{n=2}^\infty \frac{\log n}{n^c}$で抑えられる。$t \mapsto t^{-c}\log t$は$t \ge e^{1/c}$（とくに$t \ge 3$）で単調減少であるから、部分積分$\int_1^\infty t^{-c}\log t\,dt = \frac{1}{(c - 1)^2} = (\log X)^2$より

  $$
  \begin{aligned}
  \sum_{n=2}^\infty \frac{\log n}{n^c}
  &\le \frac{\log 2}{2} + \frac{\log 3}{3} + \int_2^\infty \frac{\log t}{t^c}\,dt \\
  &\le 1 + (\log X)^2
  \ll (\log X)^2
  \end{aligned}
  $$

  となり、$\frac{X^c}{T} = \frac{e X}{T} \le e$からこの範囲も$O\bigl((\log X)^2\bigr)$に収まる。

**ステップ4（長方形での留数定理と各辺の評価）.** 長方形$[\frac{1}{4}, c] \times [-T, T]$の正の向き（反時計回り）の境界に留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）を適用する。左端$\sigma = \frac{1}{4} > 0$のため$s = 0$は長方形の外にあり、境界上に零点はなく、内部の極は$\lvert\gamma\rvert < T$を満たす零点$\rho = \frac{1}{2} + i\gamma$のみである。

<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (2)より重複度$m_\rho$の零点における$\frac{L'}{L}$の留数は$+m_\rho$であるから、**負号付きの**$-\frac{L'(s, \chi)}{L(s, \chi)}\frac{X^s}{s}$の留数は重複度$m_\rho$を含めて$-m_\rho\frac{X^\rho}{\rho}$となる。また、正の向きの長方形境界の残り$3$辺（上辺$c + iT \to \frac{1}{4} + iT$、下辺$\frac{1}{4} - iT \to c - iT$、左辺$\frac{1}{4} + iT \to \frac{1}{4} - iT$）上の被積分関数$-\frac{L'(s, \chi)}{L(s, \chi)}\frac{X^s}{s}$の線積分に**それぞれ$-\frac{1}{2\pi i}$を掛けたもの**を$I_{\mathrm{top}}, I_{\mathrm{bot}}, I_{\mathrm{left}}$と定義すると、右垂直辺の積分と合わせて重複度込みの和で

$$
\psi(x, \chi)
= -\sum_{\lvert\gamma\rvert < T} \frac{X^\rho}{\rho} + I_{\mathrm{top}} + I_{\mathrm{bot}} + I_{\mathrm{left}} + O\bigl((\log X)^2\bigr)
$$

を得る。上下水平辺では$c - \frac{1}{4} < 2$、$\lvert s\rvert \ge T \ge X$、$\lvert X^s\rvert \le X^c = e X$ゆえステップ2から$\lvert I_{\mathrm{top}}\rvert + \lvert I_{\mathrm{bot}}\rvert \ll \bigl(\log(q(X + 3))\bigr)^2$となる。左垂直辺$I_{\mathrm{left}}$は<!--ref:unconditional-consequences#lem-62-1|§{n}.2 補題 {n}.1-->[§62.2 補題 62.1](#lem-62-1)<!--/ref--> (3)と$\int_{-T}^T \frac{du}{\sqrt{1/16 + u^2}} \le 8 + 2\log T \ll \log X$より

$$
\lvert I_{\mathrm{left}}\rvert
\ll X^{1/4}\log\bigl(q(X + 3)\bigr)\log X
$$

で抑えられる。

残る零点和では各零点で$\lvert X^\rho\rvert = X^{1/2}$である。範囲$\{\gamma \in \mathbb{R} : \lvert\gamma\rvert < T\}$を、$\{\lvert\gamma\rvert \le 1\}$（$\gamma = 0$の零点があっても$\lvert\rho\rvert \ge \frac{1}{2}$であり、同補題(1)の$u = 0$から個数$\ll \log q$）と、各$1 \le k \le \lfloor T\rfloor$に対する$\{k < \lvert\gamma\rvert \le k + 1\} \cap \{\lvert\gamma\rvert < T\}$（各区間で$\lvert\rho\rvert > k$、同補題(1)の$u = \pm(k + \frac{1}{2})$から個数$\ll \log(q(X + 3))$）に分割すると、

$$
\begin{aligned}
\sum_{\lvert\gamma\rvert < T} \frac{1}{\lvert\rho\rvert}
&\ll \log q + \sum_{1 \le k \le \lfloor T\rfloor} \frac{\log\bigl(q(X + 3)\bigr)}{k} \\
&\ll \log\bigl(q(X + 3)\bigr)\log X
\end{aligned}
$$

となる。$X \asymp x$、$X^{1/4} \le X^{1/2}$、および$\log X \asymp \log x$より$x \ge 4$に対して(62.2)が成り立つ。最後に$2 \le x < 4$では$\lvert\psi(x, \chi)\rvert \le \psi(4) = \log 12$が定数で抑えられ、右辺の第$2$項$\bigl(\log(q(x + 3))\bigr)^2 \ge (\log 15)^2 > 1$に絶対定数倍で吸収されるため、すべての$x \ge 2$で(62.2)が成立する。$\blacksquare$

---

<a id="sec-62-4"></a>
## §62.4 直交分解と算術級数の平方根誤差

::: prereq
### アーベルの部分和分と高次素数冪の評価 | <!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->・<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->
部分和分による階段関数の積分変換、および高次素数冪$p^k$（$k \ge 2$）の総和上界。

### 指標の第2直交関係 | <!--ref:dirichlet-characters#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-characters-and-l-functions.md#thm-38-1)<!--/ref-->
$\gcd(a, q) = 1$における合同類の直交分解公式。

### 主指標と非主指標の$\psi(x, \chi)$評価 | <!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->・<!--ref:unconditional-consequences#def-62-1|§{n}.1 定義 {n}.1-->[§62.1 定義 62.1](#def-62-1)<!--/ref-->・<!--ref:unconditional-consequences#prop-62-1|命題 {n}.1-->[命題 62.1](#prop-62-1)<!--/ref-->・<!--ref:unconditional-consequences#thm-62-1|§{n}.3 定理 {n}.1-->[§62.3 定理 62.1](#thm-62-1)<!--/ref-->
計数関数の定義、主指標の評価、および非主指標に対する法$q$依存を含めた$\psi(x, \chi)$の平方根評価。
:::

<!--ref:unconditional-consequences#prop-62-1|§{n}.1 命題 {n}.1-->[§62.1 命題 62.1](#prop-62-1)<!--/ref-->と<!--ref:unconditional-consequences#thm-62-1|§{n}.3 定理 {n}.1-->[§62.3 定理 62.1](#thm-62-1)<!--/ref-->を指標の第$2$直交関係で合わせれば、固定した法$q$における算術級数の素数分布が平方根誤差で確定する。

<a id="thm-62-2"></a>
> **定理 62.2（固定法における算術級数の平方根誤差）**
> <!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->のもとで、正整数$q \in \mathbb{N}$と$\gcd(a, q) = 1$を満たす整数$a \in \mathbb{Z}$を固定するとき、すべての実数$x \ge 2$に対して
>
> $$
> \begin{aligned}
> \psi(x; q, a) &= \frac{x}{\varphi(q)} + O_q\bigl(\sqrt{x}(\log x)^2\bigr), \\
> \vartheta(x; q, a) &= \frac{x}{\varphi(q)} + O_q\bigl(\sqrt{x}(\log x)^2\bigr), \\
> \pi(x; q, a) &= \frac{\operatorname{Li}(x)}{\varphi(q)} + O_q\bigl(\sqrt{x}\log x\bigr)
> \end{aligned} \tag{62.3}
> $$
>
> が成り立つ。

**証明.** **(1) $\psi(x; q, a)$の評価.** $\gcd(a, q) = 1$のもとで<!--ref:dirichlet-characters#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-characters-and-l-functions.md#thm-38-1)<!--/ref--> (2)（第$2$直交関係）を$1 \le n \le x$へ適用して和の順序を入れ替えると、

$$
\begin{aligned}
\psi(x; q, a)
&= \frac{1}{\varphi(q)}\sum_{\chi \bmod q} \overline{\chi(a)}\,\psi(x, \chi) \\
&= \frac{\psi(x, \chi_0)}{\varphi(q)} + \frac{1}{\varphi(q)}\sum_{\substack{\chi \bmod q \\ \chi \ne \chi_0}} \overline{\chi(a)}\,\psi(x, \chi)
\end{aligned}
$$

となる（$\overline{\chi_0(a)} = 1$）。第$1$項へ<!--ref:unconditional-consequences#prop-62-1|§{n}.1 命題 {n}.1-->[§62.1 命題 62.1](#prop-62-1)<!--/ref--> (1)を、残る$\varphi(q) - 1$個の非主指標へ<!--ref:unconditional-consequences#thm-62-1|§{n}.3 定理 {n}.1-->[§62.3 定理 62.1](#thm-62-1)<!--/ref-->を適用し、$\omega(q)\log x$を$O_q\bigl(\sqrt{x}(\log x)^2\bigr)$に含めれば第$1$式が得られる（$q = 1$でも$\varphi(1) = 1$として成り立つ）。

**(2) $\vartheta(x; q, a)$への移行.** <!--ref:unconditional-consequences#def-62-1|定義 {n}.1-->[定義 62.1](#def-62-1)<!--/ref-->より差$0 \le \psi(x; q, a) - \vartheta(x; q, a)$は$p^k \le x$（$k \ge 2$）かつ$p^k \equiv a \pmod q$を満たす素数冪の寄与$\log p$の和である。$k \ge 2$かつ$p^k \le x$となる素数は$p \le \sqrt{x}$に限られ、各素数$p \le \sqrt{x}$に対して現れる指数$k$は$2 \le k \le \lfloor\frac{\log x}{\log p}\rfloor$を満たす高々$\lfloor\frac{\log x}{\log p}\rfloor$個であるため、

$$
\begin{aligned}
0 \le \psi(x; q, a) - \vartheta(x; q, a)
&\le \sum_{p \le \sqrt{x}} \left\lfloor\frac{\log x}{\log p}\right\rfloor \log p \\
&\le \pi(\sqrt{x})\log x \\
&\le \sqrt{x}\log x
\end{aligned}
$$

が成り立つ。この差は$O_q\bigl(\sqrt{x}(\log x)^2\bigr)$に吸収されるため第$2$式が得られる。

**(3) $\pi(x; q, a)$への部分和分変換.** $n \in \mathcal{P}$かつ$n \equiv a \pmod q$のとき$b_n := \log n$、それ以外の$n \in \mathbb{N}$で$b_n := 0$とおくと、すべての$t \ge 2$で$\sum_{2 \le n \le t} b_n = \vartheta(t; q, a)$である（$b_1 = 0$）。関数$g(t) := \frac{1}{\log t}$は$[2, x]$上$C^1$級であり$g'(t) = -\frac{1}{t(\log t)^2}$であるから、アーベルの部分和分（<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->）を$m_0 = 2$で適用すると

$$
\pi(x; q, a)
= \frac{\vartheta(x; q, a)}{\log x} + \int_2^x \frac{\vartheta(t; q, a)}{t(\log t)^2}\,dt
$$

を得る。一方、部分積分により

$$
\operatorname{Li}(x)
= \int_2^x \frac{dt}{\log t}
= \frac{x}{\log x} - \frac{2}{\log 2} + \int_2^x \frac{dt}{(\log t)^2}
$$

が成り立つ。そこで誤差関数$\Delta_{q, a}(t) := \vartheta(t; q, a) - \frac{t}{\varphi(q)}$をおき、$\frac{\operatorname{Li}(x)}{\varphi(q)}$との差をとると、下端$t = 2$の境界定数項を含めて

$$
\pi(x; q, a) - \frac{\operatorname{Li}(x)}{\varphi(q)}
= \frac{\Delta_{q, a}(x)}{\log x} + \frac{2}{\varphi(q)\log 2} + \int_2^x \frac{\Delta_{q, a}(t)}{t(\log t)^2}\,dt
$$

と表される。第$2$式から定数$C_q > 0$が存在して全$t \ge 2$で$\lvert\Delta_{q, a}(t)\rvert \le C_q\sqrt{t}(\log t)^2$となるため、右辺第$1$項の絶対値は$\frac{\lvert\Delta_{q, a}(x)\rvert}{\log x} \le C_q\sqrt{x}\log x$で抑えられ、第$2$項は定数$\frac{2}{\varphi(q)\log 2} \ll_q \sqrt{x}\log x$、第$3$項の積分の絶対値は

$$
\begin{aligned}
\left\lvert\int_2^x \frac{\Delta_{q, a}(t)}{t(\log t)^2}\,dt\right\rvert
&\le C_q \int_2^x \frac{dt}{\sqrt{t}} \\
&= 2C_q\bigl(\sqrt{x} - \sqrt{2}\bigr)
\ll_q \sqrt{x}
\end{aligned}
$$

で抑えられる。これらを合算すれば第$3$式(62.3)が証明される。$\blacksquare$

冒頭の数値例（$x = 100000,\ q = 4,\ \varphi(4) = 2$）へ戻ろう。素数の個数$\pi(100000; 4, a)$の共通主項$\frac{\operatorname{Li}(100000)}{\varphi(4)}$について、$\operatorname{Li}(100000) = \int_2^{100000}\frac{dt}{\log t}$は変数変換$t = e^u$により$\int_{\log 2}^{\log 100000}\frac{e^u}{u}\,du$となり、有界閉区間上で$\frac{e^u}{u} = \frac{1}{u} + \sum_{k=1}^\infty \frac{u^{k-1}}{k!}$を項別積分すれば値を追える。この半分は$\frac{\operatorname{Li}(100000)}{2} = 4814.38191863534\dots$、すなわち約$4814.38$であり、観測値$\pi(100000; 4, 1) = 4783$と$\pi(100000; 4, 3) = 4808$はこの共通主項約$4814.38$の周りに収まっている。

対して、重み$\Lambda(n)$を付けたチェビシェフ和$\psi(100000; 4, a)$の共通主項は$\frac{100000}{\varphi(4)} = 50000$であり、観測値$\psi(100000; 4, 1) \approx 50071.5130$と$\psi(100000; 4, 3) \approx 49968.9607$はこちらの共通主項$50000$の周りに収まっている。なお$q = 1$の具体的な数値定数としては、<!--ref:verification-stages#sec-61-5|第{n}章 §{n}.5-->[第61章 §61.5](./ch61-verification-stages.md#sec-61-5)<!--/ref-->で紹介した**ローウェル・シェーンフェルト**（Lowell Schoenfeld）の条件付き評価$\lvert\psi(x) - x\rvert < \frac{\sqrt{x}(\log x)^2}{8\pi}$（$x \ge 73.2$）がこの位置にある。

ここで$2$つの点を見落とさないようにしたい。第$1$に、<!--ref:unconditional-consequences#thm-62-2|定理 {n}.2-->[定理 62.2](#thm-62-2)<!--/ref-->が与えるのは漸近的な上界であり、有限の$x$における$a = 1$と$a = 3$の優劣や誤差の符号を決めるものではない（また$\psi(x; 4, 1)$には奇素数の平方$p^2 \equiv 1 \pmod 4$による$\approx \sqrt{x}$の偏りが乗る。詳細は<!--ex:unconditional-consequences#exr-62-1|問題 {n}.1-->[問題 62.1](../exercises/ex62.md#exr-62-1)<!--/ex-->で扱う）。

第$2$に、法$q$を動かしたときの誤差の依存性を整理しておこう。直交分解

$$
\psi(x; q, a)
= \frac{\psi(x, \chi_0)}{\varphi(q)} + \frac{1}{\varphi(q)}\sum_{\substack{\chi \bmod q \\ \chi \ne \chi_0}} \overline{\chi(a)}\,\psi(x, \chi)
$$

へ<!--ref:unconditional-consequences#prop-62-1|§{n}.1 命題 {n}.1-->[§62.1 命題 62.1](#prop-62-1)<!--/ref--> (1)と<!--ref:unconditional-consequences#thm-62-1|§{n}.3 定理 {n}.1-->[§62.3 定理 62.1](#thm-62-1)<!--/ref-->の式(62.2)を項別絶対値のまま代入した段階では、次の$2$種類の誤差が現れる（暗黙定数は絶対定数）。まず主指標$\chi_0$からの誤差は

$$
O\!\left(\frac{\sqrt{x}(\log x)^2 + \omega(q)\log x}{\varphi(q)}\right)
$$

である。次に非主指標$\varphi(q) - 1$個からの誤差上界は、式(62.2)の$2$項全体に$\frac{\varphi(q) - 1}{\varphi(q)}$を掛けた

$$
O\!\left(\frac{\varphi(q) - 1}{\varphi(q)}\Bigl(\sqrt{x}\,\log x\,\log\bigl(q(x + 3)\bigr) + \bigl(\log\bigl(q(x + 3)\bigr)\bigr)^2\Bigr)\right)
$$

となる。

ここで非主指標$\chi \ne \chi_0 \bmod q$に対し$L := \log\bigl(q(x + 3)\bigr)$とおくと、自明評価を併用すれば式(62.2)の第$2$項$L^2$は$1$項にまとめられる。実際、$x \ge 2$で$L \le \sqrt{x}\log x$ならば$L^2 \le \sqrt{x}(\log x)L$ゆえ式(62.2)から$\psi(x, \chi) \ll \sqrt{x}(\log x)L$が従い、逆に$L > \sqrt{x}\log x$ならば自明評価$\lvert\psi(x, \chi)\rvert \le \psi(x) \le x\log x$と$\sqrt{x} < \frac{L}{\log x} \le \frac{L}{\log 2}$から

$$
\lvert\psi(x, \chi)\rvert \le x\log x \le \frac{1}{\log 2}\sqrt{x}(\log x)L
$$

が成り立つため、すべての非主指標$\chi \ne \chi_0 \bmod q$と$x \ge 2$に対して一様に$\psi(x, \chi) \ll \sqrt{x}(\log x)L$となり、非主指標全体の上界も$O\bigl(\frac{\varphi(q) - 1}{\varphi(q)}\sqrt{x}\log x\log(q(x + 3))\bigr)$と$1$項で表せる。

それでもなお、たとえば大きな素数$q$に対して$x = A(\log q)^2$（$A > 0$は固定）をとると、主項$\frac{x}{q - 1} = \frac{A(\log q)^2}{q - 1}$は$q \to \infty$で$0$へ縮む一方、上の誤差の上界は$\asymp_A (\log q)^2\log\log q$となって主項を上回るため、この評価だけでは$\psi(x; q, a) > 0$を保証できない。その際、三角不等式から得た**誤差の上界**と**実際の誤差**を混同しないこと、また**$1$個の指標に対する和$\psi(x, \chi)$の評価**と**指標級数の平均**の評価を区別することが大切である。次章（<!--ch:least-nonresidue-primality-->[第63章](../outline.md#ch-least-nonresidue-primality)<!--/ch-->）の最小平方非剰余では単一の原始指標和を扱い、鋭い階段のペロン積分ではなく導手に一様な平滑化明示公式へ切り替えることで$x = O\bigl((\log q)^2\bigr)$の領域へ踏み込む。

---

<a id="sec-62-5"></a>
## §62.5 2次体から有限アーベル拡大のデデキントゼータ関数へ

::: prereq
### 一致の定理・$\zeta(s)$のオイラー積と有理型関数の位数 | <!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|定理 {n}.5-->[定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->・<!--ref:argument-products#prop-10-1|命題 {n}.1-->[命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->
一致の定理、$\operatorname{Re}(s) > 1$における$\zeta(s)$のオイラー積・非零性・対数微分、および有理型関数の位数$\operatorname{ord}_s$の性質。

### $\zeta(1 + it) \ne 0$（$t \ne 0$）と原始指標・誘導因子・整関数性 | <!--ref:pnt#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-pnt-and-classical-wall.md#thm-26-1)<!--/ref-->・<!--ref:dirichlet-characters#thm-38-2|第{n}章 定理 {n}.2-->[第38章 定理 38.2](./ch38-dirichlet-characters-and-l-functions.md#thm-38-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref-->・<!--ref:dirichlet-grh#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-gauss-sums-and-dirichlet-grh.md#prop-42-1)<!--/ref-->
直線$\operatorname{Re}(s) = 1$（$s = 1 + it,\ t \ne 0$）での$\zeta(s)$の非零性、導手$f \mid q$・原始指標$\chi^*$の一意性、有限因子関係と$L'/L$の級数表示、および非主原始$L(s, \chi^*)$の整関数性。

### $2$次体と円分体の素数分解およびデデキントゼータ関数 | <!--ref:cm-fields-inert-primes#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-cm-fields-and-inert-primes.md#thm-44-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-44-3|定理 {n}.3-->[定理 44.3](./ch44-cm-fields-and-inert-primes.md#thm-44-3)<!--/ref-->・<!--ref:dedekind-hecke#lem-45-2|第{n}章 補題 {n}.2-->[第45章 補題 45.2](./ch45-dedekind-zeta-and-hecke-l-functions.md#lem-45-2)<!--/ref-->・<!--ref:dedekind-hecke#thm-45-2|定理 {n}.2-->[定理 45.2](./ch45-dedekind-zeta-and-hecke-l-functions.md#thm-45-2)<!--/ref-->
$2$次体と円分体の素数分解法則、$\chi_\Delta$の原始性、および$\zeta_{\mathbb{Q}(\sqrt{D})}(s) = \zeta(s)L(s, \chi_\Delta)$。

### 非主指標の無零点領域とディリクレGRH・RH | <!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->・<!--ref:unconditional-consequences#prop-62-1|§{n}.1 命題 {n}.1-->[§62.1 命題 62.1](#prop-62-1)<!--/ref-->
ディリクレGRH・RH、および非主指標の$\operatorname{Re}(s) \ge 1$での非零性と臨界線への零点閉じ込め。
:::

### ガウス数体$\mathbb{Q}(i)$と冒頭の$2$剰余類の再会

冒頭で数えた法$4$の$2$つの剰余類$4k + 1$と$4k + 3$は、ガウス数体$K = \mathbb{Q}(i)$（基本判別式$\Delta = -4$）の素イデアル分解とそのまま対応している。<!--ref:cm-fields-inert-primes#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-cm-fields-and-inert-primes.md#thm-44-2)<!--/ref-->により、$p \equiv 1 \pmod 4$は$\mathbb{Z}[i]$で絶対ノルム$p$の$2$個の素イデアルに分解し、$p \equiv 3 \pmod 4$は不活性で絶対ノルム$p^2$の単一素イデアル$p\mathbb{Z}[i]$のまま残る（$p = 2$は分岐して$2\mathbb{Z}[i] = (1 + i)^2,\ \mathrm{N}((1 + i)) = 2$）。

この分解を素イデアル冪和の言葉で数え直してみよう。実数$x \ge 1$に対し、$\mathbb{Z}[i]$の非零素イデアル$\mathfrak{p}$と$k \ge 1$にわたる和

$$
\Psi_{\mathbb{Q}(i)}(x)
:= \sum_{\substack{\mathfrak{p},\, k \ge 1 \\ (\mathrm{N}\mathfrak{p})^k \le x}} \log \mathrm{N}\mathfrak{p}
$$

を考えると、有理素数$p$ごとに次のように寄与が集計される。

1. **分解素数$p \equiv 1 \pmod 4$**
   ノルム$p$の素イデアルが$2$本あるため、各$p^k \le x$（$k \ge 1$；すべて$p^k \equiv 1 \pmod 4$）ごとに重み$\log p$が$2$本分、計$2\log p$だけ加わる。
2. **不活性素数$p \equiv 3 \pmod 4$**
   単一素イデアル$\mathfrak{p} = p\mathbb{Z}[i]$は$\mathrm{N}\mathfrak{p} = p^2$をもつため、$(\mathrm{N}\mathfrak{p})^m = p^{2m} \le x$（$m \ge 1$）として$p$の偶数冪（すなわち$p^k \equiv 1 \pmod 4$となる冪）だけが現れ、$1$回あたりの重みは$\log \mathrm{N}\mathfrak{p} = \log(p^2) = 2\log p$である。たとえば$p = 3,\ m = 1$では$\mathrm{N}(3\mathbb{Z}[i]) = 9 \le 20$の重みは$\log 9 = 2\log 3$になる。
3. **分岐素数$p = 2$**
   単一素イデアル$(1 + i)$のノルムは$2$であるから、$2^k \le x$（$1 \le k \le \lfloor\frac{\log x}{\log 2}\rfloor$）から$\lfloor\frac{\log x}{\log 2}\rfloor\log 2$が加わる。

以上を合算すると、すべての$x \ge 1$に対して等式

$$
\begin{aligned}
\Psi_{\mathbb{Q}(i)}(x)
&= 2\psi(x; 4, 1) + \left\lfloor\frac{\log x}{\log 2}\right\rfloor\log 2 \\
&= \psi(x) + \psi(x, \chi_{-4})
\end{aligned}
$$

が成り立つ（第$2$等号は$2\psi(x; 4, 1) = \psi(x, \chi_0) + \psi(x, \chi_{-4})$と$\psi(x) - \psi(x, \chi_0) = \lfloor\frac{\log x}{\log 2}\rfloor\log 2$による）。各整数$n \ge 2$で$x = n$と$x = n - 1$の差をとれば（$n = 1$でも$\mathrm{N}\mathfrak{p} \ge 2,\ \Lambda(1) = 0$より両辺$0$）、$(\mathrm{N}\mathfrak{p})^k = n$を満たす非零素イデアル$\mathfrak{p}$と$k \ge 1$にわたる$\log\mathrm{N}\mathfrak{p}$の有限和は$\bigl(1 + \chi_{-4}(n)\bigr)\Lambda(n)$に一致する。$\sigma := \operatorname{Re}(s) > 1$では非負項の級数$\sum_{n=1}^\infty \frac{(1 + \chi_{-4}(n))\Lambda(n)}{n^\sigma} \le 2\sum_{n=1}^\infty \frac{\Lambda(n)}{n^\sigma} < \infty$が収束するため、$\mathfrak{p}$と$k \ge 1$にわたる二重級数は絶対収束し、$n = (\mathrm{N}\mathfrak{p})^k$ごとに束ねて<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)・<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref--> (3)および<!--ref:dedekind-hecke#thm-45-2|第{n}章 定理 {n}.2-->[第45章 定理 45.2](./ch45-dedekind-zeta-and-hecke-l-functions.md#thm-45-2)<!--/ref--> (1)の積分解$\zeta_{\mathbb{Q}(i)}(s) = \zeta(s)L(s, \chi_{-4})$（$\operatorname{Re}(s) > 1$で両因子とも非零）の対数微分と合わせることで、$\operatorname{Re}(s) > 1$において

$$
\begin{aligned}
\sum_{\mathfrak{p}}\sum_{k=1}^\infty \frac{\log\mathrm{N}\mathfrak{p}}{(\mathrm{N}\mathfrak{p})^{ks}}
&= \sum_{n=1}^\infty \frac{\bigl(1 + \chi_{-4}(n)\bigr)\Lambda(n)}{n^s} \\
&= -\frac{\zeta'(s)}{\zeta(s)} - \frac{L'(s, \chi_{-4})}{L(s, \chi_{-4})} \\
&= -\frac{\zeta'_{\mathbb{Q}(i)}(s)}{\zeta_{\mathbb{Q}(i)}(s)}
\end{aligned}
$$

が得られる。一般の$2$次体$K = \mathbb{Q}(\sqrt{D})$（$D \in \mathbb{Z} \setminus \{0, 1\}$は無平方、基本判別式$\Delta$）でも同じ分解$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$が成り立つため、<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->から$2$次体のデデキントゼータ関数のRHが従う。

### 有限アーベル拡大とサザーランド講義録の二定理

では、この$2$次体の結果をどこまで高次の代数体へ広げられるだろうか。次数$n = [K : \mathbb{Q}]$の代数体$K$に対し、体自己同型群$\operatorname{Aut}(K)$の元（$1$を保つ環自己同型）はすべて$\mathbb{Q}$を各点固定する。<!--ref:cm-fields-inert-primes#sec-44-3|第{n}章 §{n}.3-->[第44章 §44.3](./ch44-cm-fields-and-inert-primes.md#sec-44-3)<!--/ref-->で構成した$n$個の複素埋め込み$K \hookrightarrow \mathbb{C}$のうち$1$つの埋め込み$\iota_0\colon K \hookrightarrow \mathbb{C}$を固定し、各$\tau \in \operatorname{Aut}(K)$へ合成$\iota_0 \circ \tau$を対応させると、$\iota_0$の単射性から$n$個の埋め込みの集合への単射が得られるため$\#\operatorname{Aut}(K) \le n$が成り立つ。

等号$\#\operatorname{Aut}(K) = [K : \mathbb{Q}]$が成り立つとき、$K/\mathbb{Q}$を**有限ガロア拡大**（Galois extension）といい、$\operatorname{Gal}(K/\mathbb{Q}) := \operatorname{Aut}(K)$をガロア群と呼ぶ。さらに$\operatorname{Gal}(K/\mathbb{Q})$が可換群（アーベル群）であるとき、$K/\mathbb{Q}$を**有限アーベル拡大**（abelian extension）という。

たとえば<!--ref:cm-fields-inert-primes#sec-44-4|第{n}章 §{n}.4-->[第44章 §44.4](./ch44-cm-fields-and-inert-primes.md#sec-44-4)<!--/ref-->で扱った円分体$K_m := \mathbb{Q}(e(1/m))$では、各$a \in U_m = (\mathbb{Z}/m\mathbb{Z})^\times$に対して$e(1/m) \mapsto e(a/m)$が$[K_m : \mathbb{Q}] = \varphi(m)$個の相異なる自己同型を与え、$\operatorname{Gal}(K_m/\mathbb{Q}) \cong U_m$が可換群となるため有限アーベル拡大の代表例である。

一般の有限アーベル拡大$K/\mathbb{Q}$をディリクレ$L$関数の積へ結びつけるため、本書では証明せずに**アンドリュー・V・サザーランド**（Andrew V. Sutherland）の2017年MIT講義録[`[Sut17]`](../references/bibliography.md#bib-sut17)から次の$2$つの標準定理を適用する。第$1$はクロネッカー＝ウェーバーの定理（[`[Sut17]`](../references/bibliography.md#bib-sut17) Lecture 20, Theorem 20.1）であり、$\mathbb{Q}$上の任意の有限アーベル拡大$K/\mathbb{Q}$は、ある正整数$m \in \mathbb{N}$に対する円分体$K_m = \mathbb{Q}(e(1/m))$の部分体$K \subseteq K_m$として実現される。

第$2$は円分体の部分体のデデキントゼータ分解定理（[`[Sut17]`](../references/bibliography.md#bib-sut17) Lecture 19, Theorem 19.15）である。部分体$K \subseteq K_m$に対し、$\operatorname{Gal}(K_m/K) := \{\sigma \in \operatorname{Aut}(K_m) : \sigma|_K = \operatorname{id}_K\}$は$K$を各点固定する自己同型からなる部分群であり、同型$\operatorname{Gal}(K_m/\mathbb{Q}) \cong U_m$のもとで$\operatorname{Gal}(K_m/K)$上で自明となる法$m$のディリクレ指標の部分群を$X_K \le \widehat{U_m}$とおくと$\#X_K = [K : \mathbb{Q}]$となる。

[`[Sut17]`](../references/bibliography.md#bib-sut17)はディリクレ指標を導手となる最小の法で代表する規約を採っており、各$\chi \in X_K$（$\bmod\,m$）を<!--ref:dirichlet-characters#thm-38-2|第{n}章 定理 {n}.2-->[第38章 定理 38.2](./ch38-dirichlet-characters-and-l-functions.md#thm-38-2)<!--/ref--> (1)による導手$f_\chi \mid m$の原始代表$\chi^* \bmod f_\chi$へ対応させれば、$\operatorname{Re}(s) > 1$上で次の積表示が成り立つ。

$$
\zeta_K(s) = \prod_{\chi \in X_K} L(s, \chi^*)
$$

法$m$の群$\widehat{U_m}$で積を取り、最小の法をもつ原始代表へ戻す<!--mn:mn-62-4-->点と、$\operatorname{Re}(s) > 0$上で極による零点の相殺が起きない点を確かめた上で、$2$次体（[`[Sut17]`](../references/bibliography.md#bib-sut17)の上記$2$定理を使わず<!--ref:dedekind-hecke#thm-45-2|第{n}章 定理 {n}.2-->[第45章 定理 45.2](./ch45-dedekind-zeta-and-hecke-l-functions.md#thm-45-2)<!--/ref-->から従う）と有限アーベル拡大のデデキントゼータRHを定理として証明しよう。

::: margin mn-62-4 | 原始代表へ戻す操作と誘導因子 | 最小の法をもつ原始代表へ戻す
$X_K$の元の積は法$m$の群$\widehat{U_m}$の中で行われます。導手$f_{\chi_1}, f_{\chi_2} \mid m$の原始代表$\chi_1^*, \chi_2^*$の単なる各点積自体は再び原始指標になるとは限らず、法$m$での積$\chi_1\chi_2$の導手を求めて原始代表$(\chi_1\chi_2)^*$を取り直す操作に対応します。主指標$\chi_{0, m}$の原始代表は常に法$1$の自明指標$\chi_{0, 1} \equiv 1$（$L(s, \chi_{0, 1}) = \zeta(s)$）$1$個だけです。
:::

<a id="thm-62-3"></a>
> **定理 62.3（$2$次体および有限アーベル拡大のデデキントゼータRH）**
> <!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->のもとで次が成り立つ。
>
> 1. **$2$次体のデデキントゼータRH**
>    無平方整数$D \in \mathbb{Z} \setminus \{0, 1\}$に対する$2$次体$K = \mathbb{Q}(\sqrt{D})$（基本判別式$\Delta$）のデデキントゼータ関数$\zeta_K(s)$は、$\mathbb{C} \setminus \{1\}$上正則・$s = 1$に単純極を持つ有理型関数であり、$\operatorname{Re}(s) > 0$における$\zeta_K(s)$の零点はすべて臨界線$\operatorname{Re}(s) = \frac{1}{2}$上に位置する。さらに$0 < \operatorname{Re}(s) < 1$の各点$s$で重複度等式
>
>    $$
>    \operatorname{ord}_s(\zeta_K)
>    = \operatorname{ord}_s(\zeta) + \operatorname{ord}_s\bigl(L(\cdot, \chi_\Delta)\bigr)
>    $$
>
>    が成り立つ。
> 2. **有限アーベル拡大への拡張**
>    [`[Sut17]`](../references/bibliography.md#bib-sut17) Lecture 20, Theorem 20.1 および Lecture 19, Theorem 19.15 のもとで、$\mathbb{Q}$上の任意の有限アーベル拡大$K/\mathbb{Q}$（$K \subseteq K_m$、対応部分群$X_K \le \widehat{U_m}$）のデデキントゼータ関数$\zeta_K(s)$は、$\mathbb{C} \setminus \{1\}$上正則・$s = 1$に単純極を持つ関数へ一意的に解析接続され、$\operatorname{Re}(s) > 0$における$\zeta_K(s)$の零点はすべて$\operatorname{Re}(s) = \frac{1}{2}$上に位置する。さらに$0 < \operatorname{Re}(s) < 1$の各点$s$で$\operatorname{ord}_s(\zeta_K) = \sum_{\chi \in X_K}\operatorname{ord}_s\bigl(L(\cdot, \chi^*)\bigr)$が成り立つ。

**証明.** **(1)** <!--ref:dedekind-hecke#thm-45-2|第{n}章 定理 {n}.2-->[第45章 定理 45.2](./ch45-dedekind-zeta-and-hecke-l-functions.md#thm-45-2)<!--/ref--> (2)より、$\mathbb{C} \setminus \{1\}$上で$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$が成り立ち、$s = 1$は留数$L(1, \chi_\Delta) > 0$の単純極である。ここで$L(s, \chi_\Delta)$は$\mathbb{C}$上の整関数であり、$\zeta(s)$も$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$上で正則であるから、$\Omega_+$のどの点にも極が存在しない。

したがって<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (1)の局所因数分解により、すべての$s \in \Omega_+$で$\operatorname{ord}_s(\zeta_K) = \operatorname{ord}_s(\zeta) + \operatorname{ord}_s\bigl(L(\cdot, \chi_\Delta)\bigr)$が**非負整数同士の和として（極との相殺なしに）**成り立つ。よって$s \in \Omega_+$で$\zeta_K(s) = 0$となるのは$\zeta(s) = 0$または$L(s, \chi_\Delta) = 0$のときに限られる。$\zeta(s)$はオイラー積（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)）と<!--ref:pnt#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-pnt-and-classical-wall.md#thm-26-1)<!--/ref--> (1)より$\operatorname{Re}(s) \ge 1\ (s \ne 1)$に零点を持たず、$L(s, \chi_\Delta)$も<!--ref:unconditional-consequences#prop-62-1|§{n}.1 命題 {n}.1-->[§62.1 命題 62.1](#prop-62-1)<!--/ref--> (2)より$\operatorname{Re}(s) \ge 1$に零点を持たない。そして$0 < \operatorname{Re}(s) < 1$の零点は<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->よりすべて$\operatorname{Re}(s) = \frac{1}{2}$上にある。

**(2)** [`[Sut17]`](../references/bibliography.md#bib-sut17)の$2$定理を適用し、$K \subseteq K_m$に対応する$X_K \le \widehat{U_m}$をとる。$X_K$の単位元$\chi_{0, m}$の原始代表は法$1$の$\chi_{0, 1}$（$L(s, \chi_{0, 1}) = \zeta(s)$）ただ$1$個であり、残るすべての$\chi \in X_K \setminus \{\chi_{0, m}\}$の原始代表$\chi^* \bmod f_\chi$は導手$f_\chi > 1$の非主指標である。<!--ref:dirichlet-grh#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-gauss-sums-and-dirichlet-grh.md#prop-42-1)<!--/ref--> (1)により各$L(s, \chi^*)$（$\chi \in X_K \setminus \{\chi_{0, m}\}$）は$\mathbb{C}$上の整関数であるから、積

$$
P_K(s) := \zeta(s)\prod_{\substack{\chi \in X_K \\ \chi \ne \chi_{0, m}}} L(s, \chi^*)
$$

は$\mathbb{C} \setminus \{1\}$上で正則であり、$\operatorname{Re}(s) > 1$で$\zeta_K(s)$に一致する。したがって右辺$P_K(s)$によって$\zeta_K(s)$の$\mathbb{C} \setminus \{1\}$全体への正則な解析接続が定義され、その一意性が一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref--> (2)）から従う。

$s = 1$では<!--ref:unconditional-consequences#prop-62-1|§{n}.1 命題 {n}.1-->[§62.1 命題 62.1](#prop-62-1)<!--/ref--> (2)よりすべての$\chi \in X_K \setminus \{\chi_{0, m}\}$で$L(1, \chi^*) \ne 0$であるため、$\operatorname{Res}_{s=1}\zeta_K(s) = \prod_{\chi \in X_K \setminus \{\chi_{0, m}\}} L(1, \chi^*) \ne 0$となり$s = 1$は単純極である。

また$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$上ではすべての因子が極を持たず正則であるため、局所因数分解の位数加法性から$\operatorname{ord}_s(\zeta_K) = \sum_{\chi \in X_K}\operatorname{ord}_s\bigl(L(\cdot, \chi^*)\bigr)$（各項$\ge 0$）が成り立つ。$\chi = \chi_{0, m}$の因子$\zeta(s)$はオイラー積（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)）と<!--ref:pnt#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-pnt-and-classical-wall.md#thm-26-1)<!--/ref--> (1)より、各$\chi \in X_K \setminus \{\chi_{0, m}\}$の因子$L(s, \chi^*)$は<!--ref:unconditional-consequences#prop-62-1|§{n}.1 命題 {n}.1-->[§62.1 命題 62.1](#prop-62-1)<!--/ref--> (2)より$\operatorname{Re}(s) \ge 1\ (s \ne 1)$に零点を持たず、<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->により$\operatorname{Re}(s) > 0$の零点はすべて$\operatorname{Re}(s) = \frac{1}{2}$上にある。$\blacksquare$

### 円分体$K_8$の具体例と射程の正確な境界

$m = 8$の円分体$K_8 = \mathbb{Q}(e(1/8))$（拡大次数$\varphi(8) = 4$）でこの分解を確かめよう。$\widehat{U_8}$の$4$個の指標を導手と原始代表へ戻すと（<!--ref:dedekind-hecke#lem-45-2|第{n}章 補題 {n}.2-->[第45章 補題 45.2](./ch45-dedekind-zeta-and-hecke-l-functions.md#lem-45-2)<!--/ref-->）、導手$1$の$\chi_{0, 1}$、導手$4$の$\chi_{-4}$、および導手$8$の$\chi_8, \chi_{-8}$となり、

$$
\zeta_{K_8}(s) = \zeta(s)L(s, \chi_{-4})L(s, \chi_8)L(s, \chi_{-8})
$$

が得られる。ここで原始代表へ戻さずに法$8$の指標のまま$\prod_{\chi \bmod 8} L(s, \chi)$を作るとどうなるだろうか。<!--ref:dirichlet-l-continuation#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-dirichlet-l-and-prime-sums.md#prop-39-1)<!--/ref--> (2)より主指標$\chi_{0, 8}$に因子$(1 - 2^{-s})$が掛かるため（$\chi_{-4}$は$2 \mid 4$ゆえ差が出ない）、法$8$へ統一した積は$(1 - 2^{-s})\zeta_{K_8}(s)$となり、<!--ref:cm-fields-inert-primes#thm-44-3|第{n}章 定理 {n}.3-->[第44章 定理 44.3](./ch44-cm-fields-and-inert-primes.md#thm-44-3)<!--/ref--> (2)の$2\mathcal{O}_{K_8} = \mathfrak{p}_2^4$（$\mathrm{N}(\mathfrak{p}_2) = 2$）から生じる素イデアル因子$(1 - 2^{-s})^{-1}$を消して虚軸上で零点の重複度を増やしてしまう（新たな零点も含む。直接の検算は<!--ex:unconditional-consequences#exr-62-3|問題 {n}.3-->[問題 62.3](../exercises/ex62.md#exr-62-3)<!--/ex-->）。

最後に<!--ref:unconditional-consequences#thm-62-3|定理 {n}.3-->[定理 62.3](#thm-62-3)<!--/ref-->の射程を正確に区切っておこう。$K_8$（$4$次）や一般の円分体$K_m$（$\varphi(m)$次）がいずれも有限アーベル拡大であるように、「高次拡大$=$非アーベル拡大」とするのは誤りである。

一方で、<!--ref:cm-fields-inert-primes#sec-44-3|第{n}章 §{n}.3-->[第44章 §44.3](./ch44-cm-fields-and-inert-primes.md#sec-44-3)<!--/ref-->で例に挙げた$3$次体$\mathbb{Q}(\sqrt[3]{2})$は非ガロア拡大であり、その分解体$\mathbb{Q}(\sqrt[3]{2}, e(1/3))$（ガロア群が$3$次対称群$S_3$に同型となる$6$次非アーベル拡大）とアルティン$L$関数については<!--ch:epilogue-->[終章](../outline.md#ch-epilogue)<!--/ch-->で扱う。<!--ref:unconditional-consequences#thm-62-3|定理 {n}.3-->[定理 62.3](#thm-62-3)<!--/ref-->の射程は$\mathbb{Q}$上の有限アーベル拡大に限られるため、一般の非ガロア拡大や非アーベル拡大のデデキントゼータ関数、あるいは高次の保型$L$関数に対するGRHまでは、<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->と同定理の分解だけからは証明されない。また、2026年12月12日に公表された別系統の全数体への拡張[`[OAI26]`](../references/bibliography.md#bib-oai26)（`openai/math` family 384）については、一律に未解決と括らずに<!--ch:epilogue-->[終章](../outline.md#ch-epilogue)<!--/ch-->でその対象範囲と検証段階を検討する。

---

<a id="sec-62-6"></a>
## §62.6 短区間の素数とルジャンドル予想の壁

::: prereq
### チェビシェフ関数と$\psi(x) - \vartheta(x)$および零点個数公式 | <!--ref:prime-map#def-3-1|第{n}章 定義 {n}.1-->[第3章 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->・<!--ref:prime-map#lem-3-1|補題 {n}.1-->[補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->・<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#def-17-1|定義 {n}.1-->[定義 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-1)<!--/ref-->・<!--ref:zeros#thm-17-3|定理 {n}.3-->[定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->
素数計数関数$\vartheta(x), \psi(x)$の定義、$0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x$、非自明零点の共役対称性と中点規約の零点計数関数$N(T)$、および$N(T) = \frac{T}{2\pi}\log\frac{T}{2\pi e} + O(\log T)$。

### リーマン予想と平方根誤差の同値性・帰着定理 | <!--ref:pnt#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-pnt-and-classical-wall.md#thm-26-3)<!--/ref-->・<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->
RHと$\psi(x) = x + O\bigl(\sqrt{x}(\log x)^2\bigr)$の同値性、および$\zeta(s)$のRH。

### 固定法における素数階段の平方根誤差評価 | <!--ref:unconditional-consequences#thm-62-2|§{n}.4 定理 {n}.2-->[§62.4 定理 62.2](#thm-62-2)<!--/ref-->
$q = 1$を含む固定法での$\psi(x), \vartheta(x)$の平方根誤差評価。
:::

### 大域評価の差から従う短区間

大域的な誤差評価$\psi(x) = x + O\bigl(\sqrt{x}(\log x)^2\bigr)$が全$x \ge 2$で成り立つなら、少し離れた$2$点$x$と$x + h$の差をとるだけで、区間$(x, x + h]$に必ず素数や素数冪が現れるはずである。ただし$\psi(x + h) - \psi(x) > 0$だけでは高次素数冪$p^k$（$k \ge 2$）の跳びである可能性が残るため、<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)を用いて高次素数冪を除いた$\vartheta$へ移す必要がある。

<a id="prop-62-2"></a>
> **命題 62.2（大域平方根誤差の差による短区間の素数存在）**
> <!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->のもとで、ある絶対定数$C_0 > 0$が存在して、すべての実数$x \ge 4$および$C_0\sqrt{x}(\log x)^2 \le h \le x$に対して
>
> $$
> \vartheta(x + h) - \vartheta(x) > 0
> $$
>
> が成り立ち、とくに開区間$(x, x + h)$に少なくとも$1$個の素数$p$が存在する。

**証明.** <!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->と<!--ref:pnt#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-pnt-and-classical-wall.md#thm-26-3)<!--/ref-->（または<!--ref:unconditional-consequences#thm-62-2|§{n}.4 定理 {n}.2-->[§62.4 定理 62.2](#thm-62-2)<!--/ref-->の$q = 1$）および<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)より、絶対定数$B \ge 1$が存在してすべての実数$y \ge 2$で$\lvert\vartheta(y) - y\rvert \le B\sqrt{y}(\log y)^2$が成り立つ。

$x \ge 4$かつ$0 < h \le x$のとき、$x + h \le 2x$より$\sqrt{x + h} \le \sqrt{2}\sqrt{x}$かつ$\log(x + h) \le \log(2x) \le 2\log x$（$\log x \ge \log 4 > \log 2$より）である。したがって

$$
\begin{aligned}
\vartheta(x + h) - \vartheta(x)
&\ge h - B\sqrt{x + h}\bigl(\log(x + h)\bigr)^2 - B\sqrt{x}(\log x)^2 \\
&\ge h - B(4\sqrt{2} + 1)\sqrt{x}(\log x)^2
\end{aligned}
$$

が成り立つ。さらに右端の点$x + h$自身が素数であったとしてもその寄与は高々$\log(x + h) \le 2\log x$である。$x \ge 4$では$\sqrt{x}\log x \ge 2\log 4 = \log 16 > 1$の両辺に$\log x > 0$を掛けて$\sqrt{x}(\log x)^2 > \log x$となるから、$C_0 := B(4\sqrt{2} + 1) + 2$と選べば$h \ge C_0\sqrt{x}(\log x)^2$のもとで

$$
\begin{aligned}
\sum_{x < p < x + h} \log p
&\ge \vartheta(x + h) - \vartheta(x) - \log(x + h) \\
&\ge 2\sqrt{x}(\log x)^2 - 2\log x > 0
\end{aligned}
$$

が従い、開区間$(x, x + h)$に少なくとも$1$つの素数$p$が存在する。$\blacksquare$

### ドゥデク・グレニエ・モルテニの定理と片側区間への移行

<!--ref:unconditional-consequences#prop-62-2|命題 {n}.2-->[命題 62.2](#prop-62-2)<!--/ref-->では$2$点$x + h$と$x$の大域誤差評価をそのまま差し引いたため、区間外からの寄与の相殺が使えず幅$h$に$(\log x)^2$が残った。これに対し、短区間に局在させた滑らかな重みを明示公式へ入れる手法では、高い零点の寄与を速く減衰させて対数因子を$1$つ節約することができる。

**エイドリアン・W・ドゥデク**（Adrian W. Dudek）、**ロイック・グレニエ**（Loïc Grenié）、**ジュゼッペ・モルテニ**（Giuseppe Molteni）の2015年の論文[`[DGM15]`](../references/bibliography.md#bib-dgm15)（arXiv:1503.05403v2）Theorem 1.1 は、RHの仮定のもとですべての実数$u \ge 2$に対し、開区間$\lvert p - u\rvert < \bigl(\frac{1}{2} + \frac{2}{\log u}\bigr)\sqrt{u}\log u$に素数$p$が存在することを明示定数付きで与えている。本書では[`[DGM15]`](../references/bibliography.md#bib-dgm15) Theorem 1.1 の証明は行わず、<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->で得られた$\zeta(s)$のRHと組み合わせて同定理の結論を適用する。

一方、中心付きの開区間$\lvert p - u\rvert < R(u)$から片側開区間$(x, x + h)$へ移す段階は、中心$u$を区間の中点$u = x + \frac{h}{2}$へ置き換えることで本書内で直接証明する。その際、区間の中点からの距離である半幅<!--mn:mn-62-5-->が全幅$h$の半分$\frac{h}{2}$になる点に注意すれば、任意の固定した定数$C > 1$と十分大きいすべての実数$x$に対する開区間$(x, x + C\sqrt{x}\log x)$内の素数存在が従う。

::: margin mn-62-5 | 開区間の半幅と全幅の対応 | 区間の中点からの距離である半幅
不等式$\lvert p - u\rvert < R(u)$は中心$u$・半幅$R(u)$（全幅$2R(u)$）の開区間を表します。片側区間$(x, x + h)$（$h = C\sqrt{x}\log x$）の中点$u = x + \frac{h}{2} > x \ge 2$からの半幅は$\frac{h}{2} = \frac{C}{2}\sqrt{x}\log x$です。一方、$R(u) \sim \frac{1}{2}\sqrt{x}\log x$であるうえ、$u > x \ge 2$では常に$R(u) > \frac{1}{2}\sqrt{u}\log u > \frac{1}{2}\sqrt{x}\log x$となるため$C = 1$でも$R(u) \le \frac{h}{2}$は成り立たず、中点からの保証区間を$(x, x + h)$に含めるには$\frac{C}{2} > \frac{1}{2}$すなわち$C > 1$をとる必要があります。
:::

<a id="thm-62-4"></a>
> **定理 62.4（全点での短区間素数評価と片側区間への移行）**
> <!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->のもとで次が成り立つ。
>
> 1. **全実数$u \ge 2$における中心付き短区間評価**
>    [`[DGM15]`](../references/bibliography.md#bib-dgm15) Theorem 1.1 により、すべての実数$u \ge 2$に対して
>
>    $$
>    \lvert p - u\rvert
>    < R(u)
>    := \left(\frac{1}{2} + \frac{2}{\log u}\right)\sqrt{u}\log u \tag{62.4}
>    $$
>
>    を満たす素数$p \in \mathcal{P}$が存在する。
> 2. **片側短区間$(x, x + C\sqrt{x}\log x)$への適用**
>    任意の固定した定数$C > 1$に対して閾値$x_0(C) \ge 2$が存在し、すべての実数$x \ge x_0(C)$に対して開区間$\bigl(x,\, x + C\sqrt{x}\log x\bigr)$は少なくとも$1$個の素数$p$を含む。

**証明.** **(1)** <!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->が確立した$\zeta(s)$のRHのもとで、[`[DGM15]`](../references/bibliography.md#bib-dgm15) Theorem 1.1 をそのまま適用して得られる。

**(2)** $C > 1$を固定し、$x \ge 2$に対して$h := C\sqrt{x}\log x$および中点$u := x + \frac{h}{2} > x \ge 2$とおく。開区間$(x, x + h)$は中心$u$・半幅$\frac{h}{2} = \frac{C}{2}\sqrt{x}\log x$の開区間$\bigl(u - \frac{h}{2},\, u + \frac{h}{2}\bigr)$である。

$x \to \infty$のとき$\frac{h}{2x} = \frac{C\log x}{2\sqrt{x}} \to 0$であるから、

$$
\begin{aligned}
\frac{\sqrt{u}}{\sqrt{x}}
&= \sqrt{1 + \frac{h}{2x}} \xrightarrow{x \to \infty} 1, \\
\frac{\log u}{\log x}
&= 1 + \frac{\log\bigl(1 + \frac{h}{2x}\bigr)}{\log x} \xrightarrow{x \to \infty} 1, \\
\frac{1}{2} + \frac{2}{\log u}
&\xrightarrow{x \to \infty} \frac{1}{2}
\end{aligned}
$$

が成り立つ。したがって比を調べると

$$
\lim_{x \to \infty} \frac{R(u)}{\sqrt{x}\log x}
= \lim_{x \to \infty}\left(\frac{1}{2} + \frac{2}{\log u}\right)\frac{\sqrt{u}}{\sqrt{x}}\cdot\frac{\log u}{\log x}
= \frac{1}{2}
$$

となる。仮定$C > 1$より$\frac{1}{2} < \frac{C}{2}$であるから、ある閾値$x_0(C) \ge 2$が存在して、すべての$x \ge x_0(C)$で$R(u) \le \frac{C}{2}\sqrt{x}\log x = \frac{h}{2}$が成り立つ。よって(1)で保証される素数$p$は$\lvert p - u\rvert < R(u) \le \frac{h}{2}$、すなわち$x < p < x + h$を満たす。$\blacksquare$

ここで係数$C > 1$の条件を取り違えて$0 < C \le 1$とすると、$u = x + \frac{h}{2} > x \ge 2$で常に$R(u) > \frac{1}{2}\sqrt{x}\log x \ge \frac{C}{2}\sqrt{x}\log x = \frac{h}{2}$となるため、<!--ref:unconditional-consequences#thm-62-4|定理 {n}.4-->[定理 62.4](#thm-62-4)<!--/ref--> (1)の中点区間だけでは$(x, x + h)$への包含が成り立たなくなる（明示的な$x_0(2)$の計算とともに<!--ex:unconditional-consequences#exr-62-4|問題 {n}.4-->[問題 62.4](../exercises/ex62.md#exr-62-4)<!--/ex-->で確かめる）。

### ルジャンドル予想の壁と本章の到達範囲

任意の正整数$n \in \mathbb{N}$に対して連続平方数の間の開区間$\bigl(n^2,\, (n + 1)^2\bigr)$に必ず素数$p$が存在するかという問いが、**ルジャンドル予想**（Legendre's conjecture）である。この区間に<!--ref:unconditional-consequences#thm-62-4|定理 {n}.4-->[定理 62.4](#thm-62-4)<!--/ref--> (1)の式(62.4)を当てはめてみよう。

区間$(n^2, n^2 + 2n + 1)$の中点は$u_n := n^2 + n + \frac{1}{2}$、半幅は$w_n := n + \frac{1}{2}$（全幅$2n + 1$）である。たとえば$n = 10$（区間$(100, 121)$には実際に$101, 103, 107, 109, 113$の$5$個の素数がある）では半幅$w_{10} = 10.5$に対して$R(110.5) > 40$と区間の外にはみ出す。一般の$n \to \infty$でも$\sqrt{u_n} = w_n\sqrt{1 + \frac{1}{4w_n^2}} = w_n\bigl(1 + O(n^{-2})\bigr)$および$\log u_n = 2\log n + O(n^{-1})$であるから、保証半径$R(u_n)$と半幅$w_n$の比は

$$
\frac{R(u_n)}{w_n}
= \left(\frac{1}{2} + \frac{2}{\log u_n}\right)\frac{\sqrt{u_n}}{w_n}\log u_n
= \log n + 2 + O(n^{-1})
$$

となり、ちょうど$\log n$倍の隙間が残る（係数$\frac{1}{2}$と$\log(n^2) = 2\log n$の$2$が打ち消し合って$1 \cdot \log n$になる）。

この対数因子$\log n$が項別評価のどの箇所で生じるのかを、明示公式の低い零点の寄与から確認しておこう。$x = n^2$（よって$\sqrt{x} = n$）、幅$h \asymp n$とおき、各非自明零点$\rho = \frac{1}{2} + i\gamma$に対応する差分項$-\frac{(x + h)^\rho - x^\rho}{\rho}$を考える。高さ$0 < \lvert\gamma\rvert \le n$の低い零点に限ってみても、区間$[x, x + h]$上で$\lvert t^{\rho - 1}\rvert = t^{-1/2} \le \frac{1}{\sqrt{x}}$が成り立つから、

$$
\begin{aligned}
\left\lvert\frac{(x + h)^\rho - x^\rho}{\rho}\right\rvert
&= \left\lvert\int_x^{x + h} t^{\rho - 1}\,dt\right\rvert \\
&\le \frac{h}{\sqrt{x}}
\end{aligned}
$$

という上界が得られる（$x = n^2,\ h \asymp n$では$\frac{h}{\sqrt{x}} = \frac{h}{n} \asymp 1$）。一方、$0 < \lvert\gamma\rvert \le n$を満たす$\zeta(s)$の非自明零点の重複度込み総数を$M(n)$とおく。<!--ref:zeros#def-17-1|第{n}章 定義 {n}.1-->[第17章 定義 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-1)<!--/ref--> (2)の$N(T)$は境界高さ$\gamma = T$上の零点を重み$\frac{1}{2}$で数える中点規約を採るため$M(n) = 2N(n)$とは等置できないが、<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (1)・(3)の共役対称性と中点規約からすべての整数$n \ge 1$で$2N(n) \le M(n) \le 2N(n + 1)$が成り立ち、<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (2)により$n \to \infty$で

$$
M(n) \sim \frac{n}{\pi}\log n
$$

が従う。

したがって、$\operatorname{Re}(\rho) = \frac{1}{2}$のもとで個々の項の上界$\frac{h}{\sqrt{x}}$を$0 < \lvert\gamma\rvert \le n$の零点にわたって単純に足し合わせるだけでも、得られる上界$M(n)\frac{h}{\sqrt{x}} = \frac{M(n)}{n}h$は$n \to \infty$で$\sim \frac{\log n}{\pi}h$となり、区間幅$h$（ルジャンドル区間では$h = 2n + 1 \asymp n$）に比べて約$\frac{\log n}{\pi}$倍になってしまう。なお、これは項別絶対値を用いる方法の上界が$\asymp h\log n$（$h \asymp n$では$\asymp n\log n$）へ膨らむ仕組みの例示であり、全零点の和や実際の誤差の下界を証明するものではない。

こうして本章では、<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->を出発点として、固定法における算術級数の平方根誤差（<!--ref:unconditional-consequences#thm-62-2|§{n}.4 定理 {n}.2-->[§62.4 定理 62.2](#thm-62-2)<!--/ref-->）、$2$次体と[`[Sut17]`](../references/bibliography.md#bib-sut17)を併用した有限アーベル拡大のデデキントゼータ関数のRH（<!--ref:unconditional-consequences#thm-62-3|§{n}.5 定理 {n}.3-->[§62.5 定理 62.3](#thm-62-3)<!--/ref-->）、および[`[DGM15]`](../references/bibliography.md#bib-dgm15)を併用した固定$C > 1$・十分大きい$x$の短区間$(x, x + C\sqrt{x}\log x)$における素数存在（<!--ref:unconditional-consequences#thm-62-4|定理 {n}.4-->[定理 62.4](#thm-62-4)<!--/ref-->）を確立した。一方で、有限点における剰余類間の順位や符号、法$q$に対して小さい$x = O\bigl((\log q)^2\bigr)$の領域（<!--ch:least-nonresidue-primality-->[第63章](../outline.md#ch-least-nonresidue-primality)<!--/ch-->）、および幅$2n + 1$のルジャンドル区間は、これらの漸近評価の範囲には収まらない問いとして残る。

---

<a id="sec-62-7"></a>
## §62.7 演習問題

---

<a id="col-62-01"></a>
::: info 章末余白コラム：クラメールの確率模型と短区間素数の壁
スウェーデンの数学者**ハラルド・クラメール**（Harald Cramér）は1936年の論文[`[Cra36]`](../references/bibliography.md#bib-cra36)において、素数分布の揺らぎと連続素数の間隔を考察するための発見的な確率模型を用いた。この模型では、各整数$n \ge 3$に対して「$n$が選ばれる」か否かを、互いに独立で確率$\frac{1}{\log n}$のベルヌーイ試行として扱う。

定数$A > 0$を固定し、十分大きい実数$x$に対して幅$h = A(\log x)^2$をとるとき、この独立試行のもとで区間$(x, x + h]$から$1$つも数が選ばれない確率$P_0(x, h) := \prod_{x < n \le x + h}\bigl(1 - \frac{1}{\log n}\bigr)$の対数を見積もってみよう。各$x < n \le x + h$では$\log n = \log x + O\bigl(\frac{h}{x}\bigr)$ゆえ$\frac{1}{\log n} = \frac{1}{\log x} + O\bigl(\frac{h}{x(\log x)^2}\bigr)$であり、$\log\bigl(1 - \frac{1}{\log n}\bigr) = -\frac{1}{\log n} + O\bigl(\frac{1}{(\log n)^2}\bigr)$と展開できる。区間$(x, x + h]$に含まれる整数の個数が$h + O(1)$個であることから、和をとれば

$$
\begin{aligned}
\log P_0(x, h)
&= -\frac{h}{\log x} + O\!\left(\frac{h}{(\log x)^2} + \frac{1}{\log x}\right) \\
&= -A\log x + O_A(1)
\end{aligned}
$$

が得られる。指数部に$O_A(1)$が残るため$P_0(x, h)$と$x^{-A}$の漸近同値（$\sim$）が従うわけではないものの、$P_0(x, h) \asymp_A x^{-A}$と同程度の冪で減衰する。そこで大きな実数$X$に対し、区間$[X, 2X]$内の整数の始点$x$が$1$個でも空区間$\bigl(x,\, x + A(\log x)^2\bigr]$をもつ確率を模型上で見積もると、始点ごとの確率の和で抑えても$O_A(X \cdot X^{-A}) = O_A(X^{1 - A})$となり、$A > 1$ならば$X \to \infty$で$0$に近づく。もちろんこの計算から実際の素数について何かを結論することはできないが、最大素数間隔が$O\bigl((\log p_n)^2\bigr)$程度に収まるのではないかという直観（およびルジャンドル予想の区間幅$2n + 1$が$(\log(n^2))^2$よりはるかに広いという見立て）の背景になっている。

しかし独立試行による確率模型は、決定論的な素数の振る舞いとは大きく異なる。たとえば独立試行では隣り合う整数$n$と$n + 1$が同時に選ばれる事象や、偶数・$3$の倍数など小さな素数の倍数が選ばれる事象にも正の確率が割り当てられるが、実際の素数は小さな素数による整除制約を厳格に受ける。

さらに数学の証明という観点からは、確率模型が示唆する見通しと、定理として証明された保証を厳密に区別しなければならない。<!--ref:verification-stages#sec-61-5|第{n}章 §{n}.5-->[第61章 §61.5](./ch61-verification-stages.md#sec-61-5)<!--/ref-->で整理した検証段階のもとでのRH（<!--ref:main-inequality#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-main-inequality-and-completion.md#thm-58-4)<!--/ref-->）と[`[DGM15]`](../references/bibliography.md#bib-dgm15)から証明される<!--ref:unconditional-consequences#thm-62-4|定理 {n}.4-->[定理 62.4](#thm-62-4)<!--/ref-->の短区間幅$\asymp \sqrt{x}\log x$と比べると、幅の比はルジャンドル予想の区間幅$2n + 1$（$x = n^2$）に対して$\log n$倍程度、クラメール模型の尺度$(\log x)^2$に対して$\frac{\sqrt{x}}{\log x}$倍程度である。このように、本章で確立した定理からはルジャンドル予想や$O\bigl((\log p_n)^2\bigr)$の素数間隔評価は従わない。対照的に、次章（<!--ch:least-nonresidue-primality-->[第63章](../outline.md#ch-least-nonresidue-primality)<!--/ch-->）で扱う最小平方非剰余や素数判定の小さな証人の問題では、動く導手に一様な平滑化明示公式へ切り替えることで、ディリクレGRHから実際に対数の$2$乗尺度の上界を定理として導くことができる。
:::
