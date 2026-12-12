# 第<!--chnum:zeta-euler-->2<!--/chnum-->章 ゼータ関数の誕生とオイラー積——なぜこの関数が数学の「ロゼッタ・ストーン」なのか

<!--ch:prime-map-->[第1章](./ch01-prime-map-and-error.md)<!--/ch-->では、算術の基本定理を$\log = \mathbf{1} * \Lambda$という約数和の等式へ翻訳し、アーベルの部分和分と中心二項係数によってチェビシェフの不等式$\frac{\log 2}{4}x \le \psi(x) \le (4\log 2 + 2)x$およびメルテンスの素数逆数和の発散を初等的に証明した。しかし同時に、素数$1$個ずつの出現や$n!$の約数だけを実軸上で扱う初等手法には、越えがたい限界があることも見えてきた。$\psi(x)/x$の係数を$1$に確定すること（素数定理）はおろか、その平均からの誤差$\psi(x) - x$がどの程度の大きさで振動するのかという真の問いには、まだ一歩も踏み込めていない。

なぜ素数の問題はこのように手強いのだろうか。<!--ch:preface-->[序文](./ch00-preface.md)<!--/ch-->のユークリッドの証明を振り返ると、その根源は**「足し算（自然数の並び）」と「掛け算（素因数分解）」の断絶**にあった。自然数は$+1$を足すことで順番に作られるが、$p_1\cdots p_k$という掛け算の塊にたった$+1$しただけで、素因数の構造は根こそぎリセットされてしまう。

この断絶に初めて橋を架けたのが、18世紀の数学者レオンハルト・オイラーである。通常の解析学でおなじみのべき級数$\sum_{n=1}^\infty a_n x^n$は、$x^m \cdot x^n = x^{m+n}$と「指数の足し算」を作るため、整数の掛け算とは噛み合わない。ところがオイラーは、$x^n$の代わりに**$n^{-s} = \frac{1}{n^s}$**という重みを並べる発想に辿り着いた。すると

$$
\frac{1}{m^s}\cdot\frac{1}{n^s} = \frac{1}{(mn)^s}
$$

となり、**「関数どうしの掛け算」がそのまま「自然数の掛け算」へと翻訳される**。この仕掛けのもとでは、整数論の根幹である算術の基本定理が、すべての自然数の和とすべての素数の積を結ぶ1本の等号——**オイラー積**

$$
\sum_{n=1}^\infty \frac{1}{n^s} = \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}}
$$

へと化ける。左辺は「連続的な実変数$s$を持つ解析学の無限和」、右辺は「離散的な素数だけからなる無限積」である。さらに$s = 2$を代入すると、**素数だけの無限積から円周率$\frac{\pi^2}{6}$という幾何学の定数が湧き出してくる**。ゼータ関数は単なる素数数え上げの道具ではなく、異なる言葉で書かれた離散と連続の2つの世界を解読する数学の**ロゼッタ・ストーン**なのである。

本章ではまず実変数$s$の範囲にとどまり、複素解析やルベーグ積分を一切仮定せず、大学初年次の微分積分学だけで以下の4つのステップを厳密に踏破する。第1にディリクレ級数の収束と項別微分・積の法則を整え（§2.1）、第2にオイラー積と乗法的関数の理論を確立し（§2.2）、第3にバーゼル問題$\zeta(2) = \frac{\pi^2}{6}$を初等的に完全証明して離散と連続の奇跡を味わい（§2.3）、第4に$\zeta(s)$の対数微分から素数階段$\psi(x)$および誤差$\psi(x) - x$を直結したうえで、実数$s = 1$の壁がなぜ私たちを**複素平面**へ押し出すのか（§2.4〜§2.5）を見極める。

---

<a id="sec-2-1"></a>
## §2.1 ディリクレ級数と一様収束——無限和を微分し掛け合わせるために

::: prereq
### 定義 1.2（数論的関数） | <!--ref:prime-map#def-1-2|第{n}章 §{n}.1 定義 {n}.2-->[第1章 §1.1 定義 1.2](./ch01-prime-map-and-error.md#def-1-2)<!--/ref-->
自然数全体$\mathbb{N}$から$\mathbb{C}$への写像$f\colon \mathbb{N} \to \mathbb{C}$、および単位関数$\delta_1$、定数関数$\mathbf{1}$、メビウス関数$\mu$、フォン・マンゴルト関数$\Lambda$の定義。

### 定義 1.3（ディリクレ畳み込み） | <!--ref:prime-map#def-1-3|第{n}章 §{n}.1 定義 {n}.3-->[第1章 §1.1 定義 1.3](./ch01-prime-map-and-error.md#def-1-3)<!--/ref-->
2つの数論的関数$f, g$のディリクレ畳み込み$(f * g)(n) := \sum_{d \mid n} f(d)g(n/d)$。

### 定義 1.4（漸近記号） | <!--ref:prime-map#def-1-4|第{n}章 §{n}.2 定義 {n}.4-->[第1章 §1.2 定義 1.4](./ch01-prime-map-and-error.md#def-1-4)<!--/ref-->
$O(\cdot)$、$\ll$、および添字なしの暗黙定数が絶対定数である規約。
:::

数論的関数$f\colon \mathbb{N} \to \mathbb{C}$の情報を解析学の舞台へ載せるための標準的な「生成関数」が、ディリクレに名を因む次の無限級数である。

<a id="def-2-1"></a>
> **定義 2.1（ディリクレ級数と実変数のゼータ関数）**
> 数論的関数$f\colon \mathbb{N} \to \mathbb{C}$と実変数$s \in \mathbb{R}$に対して、無限級数
>
> $$
> F(s) := \sum_{n=1}^\infty \frac{f(n)}{n^s} = \lim_{N \to \infty} \sum_{n=1}^N \frac{f(n)}{n^s}
> $$
>
> を$f$に付随する**ディリクレ級数**（Dirichlet series）という。右辺の極限が有限値に収束するとき級数は点$s$で**収束**（converge）するといい、特に$\sum_{n=1}^\infty \frac{\lvert f(n)\rvert}{n^s} < \infty$が成り立つとき、点$s$で**絶対収束**（absolutely converge）するという。
>
> 特に定数関数$f = \mathbf{1}$に対応するディリクレ級数を考え、実数$s > 1$に対して
>
> $$
> \zeta(s) := \sum_{n=1}^\infty \frac{1}{n^s} = 1 + \frac{1}{2^s} + \frac{1}{3^s} + \frac{1}{4^s} + \cdots
> $$
>
> と定め、これを（実変数上の）**リーマンゼータ関数**<!--mn:mn-2-1-->（Riemann zeta function）という。
>
> ::: margin mn-2-1 | 名称と範囲の補足 | リーマンゼータ関数
> この級数自体は18世紀のオイラーによって深く研究されましたが、変数$s$を複素数へ拡張して零点と素数の関係を確立した1859年のリーマン論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）に敬意を表し、記号$\zeta(s)$とともにリーマンゼータ関数と呼ばれます。
>
> まずは本章で実変数$s > 1$上の性質を完全に固め、<!--ch:continuation-->[第5章](../outline.md#ch-continuation)<!--/ch-->で複素平面全域$\mathbb{C} \setminus \{1\}$へ延長します。
> :::

定義に「実数$s > 1$に対して」と断った根拠を、まず微積分の面積比較だけで厳密に確かめておこう。あわせて、後に$\zeta(s)$を何度も微分するときに必要になる$(\log n)^k n^{-s}$の収束も同時に証明する。

<a id="lem-2-1"></a>
> **補題 2.1（積分比較によるゼータ級数の収束判定と尾部評価）**
> 1. 任意の実数$s > 1$と自然数$N \in \mathbb{N}$に対して、$\zeta(s)$は収束し、次の評価が成り立つ：
>
>    $$
>    \frac{1}{(s - 1)N^{s-1}} = \int_N^\infty \frac{dt}{t^s} \le \sum_{n=N}^\infty \frac{1}{n^s} \le \frac{1}{N^s} + \frac{1}{(s - 1)N^{s-1}}.
>    $$
>
>    とくに$N = 1$とおくと、すべての$s > 1$で
>
>    $$
>    \frac{1}{s - 1} \le \zeta(s) \le \frac{s}{s - 1}
>    $$
>
>    が成り立つ。一方、$s \le 1$のとき級数$\sum_{n=1}^\infty \frac{1}{n^s}$は正の無限大に発散する。
> 2. 任意の非負整数$k \in \mathbb{Z}_{\ge 0}$と実数$\delta > 0$に対して、すべての$n \in \mathbb{N}$で
>
>    $$
>    (\log n)^k \le \left(\frac{k}{\delta}\right)^k n^\delta
>    $$
>
>    が成り立つ（ただし$k = 0$のときは$0^0 := 1$として左辺・右辺ともに$1$と解釈する）。したがって任意の$\sigma_0 > 1$と$k \in \mathbb{Z}_{\ge 0}$に対して、無限級数$\sum_{n=1}^\infty \frac{(\log n)^k}{n^{\sigma_0}}$は収束する。

**証明.** **(1)** まず$s > 1$とする。関数$t \mapsto t^{-s}$は$(0, \infty)$上で狭義単調減少であるから、任意の整数$n \ge 1$と区間$[n, n+1]$上の$t$に対して$(n+1)^{-s} \le t^{-s} \le n^{-s}$が成り立つ。これを$[n, n+1]$上で積分すると

$$
\frac{1}{(n + 1)^s} \le \int_n^{n+1} \frac{dt}{t^s} \le \frac{1}{n^s}
$$

を得る。任意の整数$M > N$に対し$n = N, N+1, \dots, M-1$について右側の不等式を足し合わせると、

$$
\int_N^M \frac{dt}{t^s} = \sum_{n=N}^{M-1} \int_n^{n+1} \frac{dt}{t^s} \le \sum_{n=N}^{M-1} \frac{1}{n^s} \le \sum_{n=N}^M \frac{1}{n^s}
$$

となる。一方、左側の不等式を$n = N, N+1, \dots, M-1$（すなわち$n+1 = N+1, \dots, M$）について足し合わせると、

$$
\sum_{n=N+1}^M \frac{1}{n^s} \le \int_N^M \frac{dt}{t^s} = \left[\frac{t^{1-s}}{1-s}\right]_N^M = \frac{1}{s-1}\left(\frac{1}{N^{s-1}} - \frac{1}{M^{s-1}}\right) < \frac{1}{(s-1)N^{s-1}}
$$

を得る。これに初項$N^{-s}$を加えた部分和$\sum_{n=N}^M n^{-s}$は$M$に関して単調非減少かつ上に有界であるため、$M \to \infty$で有限値へ収束する。さらに$M \to \infty$では$M^{1-s} \to 0$（$s > 1$）であるから、上の2つの不等式の極限をとることで

$$
\frac{1}{(s - 1)N^{s-1}} = \int_N^\infty \frac{dt}{t^s} \le \sum_{n=N}^\infty \frac{1}{n^s} \le \frac{1}{N^s} + \frac{1}{(s - 1)N^{s-1}}
$$

が証明された。$N = 1$とおけば$\frac{1}{s-1} \le \zeta(s) \le 1 + \frac{1}{s-1} = \frac{s}{s-1}$を得る。

一方$s \le 1$のときは、すべての$n \in \mathbb{N}$に対して$n^{-s} \ge n^{-1}$であり、各$[n, n+1]$上で$t^{-1} \le n^{-1}$が成り立つから、任意の$M \in \mathbb{N}$について

$$
\sum_{n=1}^M \frac{1}{n^s} \ge \sum_{n=1}^M \frac{1}{n} \ge \sum_{n=1}^M \int_n^{n+1} \frac{dt}{t} = \int_1^{M+1} \frac{dt}{t} = \log(M + 1) \xrightarrow{M \to \infty} +\infty
$$

となり、級数は発散する。

**(2)** $k = 0$のときは両辺が$1$で自明である。$k \ge 1$とする。<!--ref:prime-map#thm-1-4|第{n}章 §{n}.3 定理 {n}.4-->[第1章 §1.3 定理 1.4](./ch01-prime-map-and-error.md#thm-1-4)<!--/ref-->の証明でも確かめた通り、$h(u) := u - \log u$は$h(1) = 1 > 0$かつ$h'(u) = 1 - \frac{1}{u} \ge 0\ (u \ge 1)$を満たすため、すべての$u \ge 1$で$\log u < u$が成り立つ。$n \in \mathbb{N}$と$\delta > 0$に対し$u = n^{\delta / k} \ge 1$を代入すると、

$$
\frac{\delta}{k}\log n = \log\bigl(n^{\delta/k}\bigr) < n^{\delta/k} \implies \log n < \frac{k}{\delta} n^{\delta/k}
$$

を得る。両辺とも非負なので$k$乗すれば$(\log n)^k \le \left(\frac{k}{\delta}\right)^k n^\delta$となる。ここで$\sigma_0 > 1$に対し$\delta := \frac{\sigma_0 - 1}{2} > 0$とおくと$\sigma_0 - \delta = \frac{\sigma_0 + 1}{2} > 1$であるから、(1)より

$$
\sum_{n=1}^\infty \frac{(\log n)^k}{n^{\sigma_0}} \le \left(\frac{k}{\delta}\right)^k \sum_{n=1}^\infty \frac{1}{n^{\sigma_0 - \delta}} = \left(\frac{k}{\delta}\right)^k \zeta\left(\frac{\sigma_0 + 1}{2}\right) < \infty
$$

となり、級数は収束する。$\blacksquare$

次に、ディリクレ級数を微分したり積分したりする操作を「形式的計算」に留めず厳密に正当化するため、関数項級数の**一様収束**と**ワイエルシュトラスのM判定法**を補完しておこう。有限個の和の極限（微分や積分）と無限個の和（$\sum_{n=1}^\infty$）は勝手には交換できないが、「一様収束」という少し強い収束条件を満たせば安全に交換できる<!--mn:mn-2-2-->。

::: margin mn-2-2 | 論理の要点 | 「一様収束」という少し強い収束条件を満たせば安全に交換できる
各点収束だけでは、連続関数の和が不連続になったり、$\lim_{N\to\infty} \int_0^1 f_N(x)\,dx \ne \int_0^1 \lim_{N\to\infty} f_N(x)\,dx$となったりする反例が存在します。

一様収束は「すべての点$s \in I$で誤差が同時に縮んでいく」ことを保証するため、連続性・積分・微分という極限操作の順序交換を一挙に許してくれます。
:::

<a id="lem-2-2"></a>
> **補題 2.2（一様収束・ワイエルシュトラスのM判定法・項別微積分）**
> 区間$I \subset \mathbb{R}$上で定義された複素数値関数の列$\{u_n\}_{n=1}^\infty\ (u_n\colon I \to \mathbb{C})$と、その部分和$S_N(s) := \sum_{n=1}^N u_n(s)$を考える。級数$\sum_{n=1}^\infty u_n(s)$が$I$上で関数$S\colon I \to \mathbb{C}$に**一様収束**（uniformly converge）するとは、
>
> $$
> \lim_{N \to \infty} \sup_{s \in I} \lvert S_N(s) - S(s)\rvert = 0
> $$
>
> が成り立つことをいう。このとき以下が成り立つ。
>
> 1. **ワイエルシュトラスのM判定法**（Weierstrass M-test）：各$n \in \mathbb{N}$に対して$\sup_{s \in I} \lvert u_n(s)\rvert \le M_n$を満たす非負数列$\{M_n\}_{n=1}^\infty$が存在し、$\sum_{n=1}^\infty M_n < \infty$であるならば、級数$\sum_{n=1}^\infty u_n(s)$は$I$上で絶対収束し、かつ一様収束する。
> 2. **連続性の保存と項別積分**：各$u_n$が$I$上で連続であり、$\sum_{n=1}^\infty u_n(s)$が$I$上で$S(s)$に一様収束するならば、極限関数$S$も$I$上で連続である。さらに任意の有界閉区間$[a, b] \subset I$に対して、
>
>    $$
>    \int_a^b \left(\sum_{n=1}^\infty u_n(s)\right)ds = \sum_{n=1}^\infty \int_a^b u_n(s)\,ds
>    $$
>
>    が成り立つ。
> 3. **項別微分**：有界閉区間$[a, b]$上で各$u_n$が連続微分可能（$u_n \in C^1([a, b])$）であるとする。もし$\sum_{n=1}^\infty u_n(s)$が$[a, b]$上の各点$s$で関数$S(s)$に収束し、かつ導関数の級数$\sum_{n=1}^\infty u_n'(s)$が$[a, b]$上で関数$T(s)$に一様収束するならば、$S \in C^1([a, b])$であり、すべての$s \in [a, b]$で
>
>    $$
>    \frac{d}{ds}\left(\sum_{n=1}^\infty u_n(s)\right) = \sum_{n=1}^\infty u_n'(s)
>    $$
>
>    が成り立つ（しかも$\sum_{n=1}^\infty u_n(s)$自身も$[a, b]$上で一様収束する）。

**証明.** **(1)** 各$s \in I$について$\sum_{n=1}^\infty \lvert u_n(s)\rvert \le \sum_{n=1}^\infty M_n < \infty$であるから、級数は各点で絶対収束する（よって和$S(s) = \sum_{n=1}^\infty u_n(s)$が各点で存在する<!--mn:mn-2-3-->）。さらに任意の$N \in \mathbb{N}$と$s \in I$について

$$
\lvert S(s) - S_N(s)\rvert = \left\lvert \sum_{n=N+1}^\infty u_n(s)\right\rvert \le \sum_{n=N+1}^\infty \lvert u_n(s)\rvert \le \sum_{n=N+1}^\infty M_n
$$

が成り立つ。右辺は$s \in I$に依存せず、$\sum_{n=1}^\infty M_n$が収束することから$N \to \infty$で$0$へ収束する。よって$\sup_{s \in I}\lvert S(s) - S_N(s)\rvert \le \sum_{n=N+1}^\infty M_n \to 0$となり、一様収束が示された。

::: margin mn-2-3 | 論理の補足 | 和$S(s) = \sum_{n=1}^\infty u_n(s)$が各点で存在する
複素数列が絶対収束すると収束する理由は、実部と虚部をそれぞれ非負部分と非正部分に分解できるためです。

具体的には、$\lvert u_n\rvert$の和が収束すれば$\operatorname{Re}(u_n) = \max(\operatorname{Re}(u_n), 0) - \max(-\operatorname{Re}(u_n), 0)$の各非負級数がともに収束し、虚部も同様に収束するため、元の複素級数も収束します。
:::

**(2)** まず連続性を示す。$s_0 \in I$と$\varepsilon > 0$を任意にとる。一様収束性より、ある$N \in \mathbb{N}$が存在して、すべての$s \in I$で$\lvert S(s) - S_N(s)\rvert < \frac{\varepsilon}{3}$となる。有限和$S_N = \sum_{n=1}^N u_n$は$I$上で連続であるから、ある$\delta > 0$が存在して、$s \in I$かつ$\lvert s - s_0\rvert < \delta$ならば$\lvert S_N(s) - S_N(s_0)\rvert < \frac{\varepsilon}{3}$となる。このとき三角不等式から

$$
\lvert S(s) - S(s_0)\rvert \le \lvert S(s) - S_N(s)\rvert + \lvert S_N(s) - S_N(s_0)\rvert + \lvert S_N(s_0) - S(s_0)\rvert < \frac{\varepsilon}{3} + \frac{\varepsilon}{3} + \frac{\varepsilon}{3} = \varepsilon
$$

となり、$S$は$s_0$で連続である。

次に$[a, b] \subset I$上の積分を考える。$S$も$S_N$も連続ゆえリーマン積分可能であり、積分の線形性より$\int_a^b S_N(s)\,ds = \sum_{n=1}^N \int_a^b u_n(s)\,ds$が成り立つ。したがって

$$
\left\lvert \int_a^b S(s)\,ds - \sum_{n=1}^N \int_a^b u_n(s)\,ds\right\rvert = \left\lvert \int_a^b \bigl(S(s) - S_N(s)\bigr)\,ds\right\rvert \le (b - a)\sup_{s \in [a, b]}\lvert S(s) - S_N(s)\rvert \xrightarrow{N \to \infty} 0
$$

となるため、項別積分が成り立つ。

**(3)** 導関数の部分和を$T_N(s) := \sum_{n=1}^N u_n'(s)$とおく。仮定より$T_N$は$[a, b]$上で$T$に一様収束し、各$u_n'$は連続であるから、(2)によって$T$も$[a, b]$上で連続である。さらに任意の$s \in [a, b]$に対して微積分学の基本定理と(2)の項別積分（複素数値関数には実部・虚部ごとに適用する）を適用すると、

$$
\int_a^s T(u)\,du = \sum_{n=1}^\infty \int_a^s u_n'(u)\,du = \lim_{N \to \infty} \sum_{n=1}^N \bigl(u_n(s) - u_n(a)\bigr) = \lim_{N \to \infty} \bigl(S_N(s) - S_N(a)\bigr) = S(s) - S(a)
$$

が得られる。すなわち$S(s) = S(a) + \int_a^s T(u)\,du$である。$T$は$[a, b]$上で連続であるから、再び微積分学の基本定理より右辺は$[a, b]$上で微分可能でその導関数は$T(s)$に等しく、しかも$T$が連続ゆえ$S \in C^1([a, b])$かつ$S'(s) = T(s)$が成り立つ。さらに$S(s) - S_N(s) = S(a) - S_N(a) + \int_a^s (T(u) - T_N(u))\,du$より$\sup_{s\in [a,b]}\lvert S(s) - S_N(s)\rvert \le \lvert S(a) - S_N(a)\rvert + (b-a)\sup_{u\in [a,b]}\lvert T(u) - T_N(u)\rvert \to 0$となるので、$\sum u_n$の一様収束も従う。$\blacksquare$

ここで**カール・ワイエルシュトラス**（Karl Weierstrass）のM判定法と項別微積分を武器に、ディリクレ級数の2つの基本法則——「滑らかさ（無限回微分可能性）」と「掛け算がディリクレ畳み込みになること」——を確立しよう。

<a id="thm-2-1"></a>
> **定理 2.1（ディリクレ級数の滑らかさ・項別微分と畳み込み積公式）**
> 1. ディリクレ級数$F(s) = \sum_{n=1}^\infty \frac{f(n)}{n^s}$がある実数$\sigma_1 \in \mathbb{R}$で絶対収束すると仮定する。このとき級数は半直線$[\sigma_1, \infty)$上で絶対かつ一様に収束し、$F$は$[\sigma_1, \infty)$上で連続である。さらに$F$は開区間$(\sigma_1, \infty)$上で無限回微分可能（$C^\infty$級）であり、任意の$k \in \mathbb{N}$と$s > \sigma_1$に対して項別微分
>
>    $$
>    F^{(k)}(s) = (-1)^k \sum_{n=1}^\infty \frac{f(n)(\log n)^k}{n^s}
>    $$
>
>    が成り立ち、右辺の級数も$s > \sigma_1$で絶対収束する。とくに$\zeta(s)$は$(1, \infty)$上で$C^\infty$級であり、$\zeta'(s) = -\sum_{n=1}^\infty \frac{\log n}{n^s}$を満たす。
> 2. 2つのディリクレ級数$F(s) = \sum_{a=1}^\infty \frac{f(a)}{a^s}$と$G(s) = \sum_{b=1}^\infty \frac{g(b)}{b^s}$が、ある実数$s \in \mathbb{R}$においてともに絶対収束すると仮定する。このときディリクレ畳み込み$f * g$に付随するディリクレ級数$\sum_{n=1}^\infty \frac{(f * g)(n)}{n^s}$もその点$s$で絶対収束し、積の公式
>
>    $$
>    F(s) G(s) = \left(\sum_{a=1}^\infty \frac{f(a)}{a^s}\right)\left(\sum_{b=1}^\infty \frac{g(b)}{b^s}\right) = \sum_{n=1}^\infty \frac{(f * g)(n)}{n^s}
>    $$
>
>    が成り立つ。

**証明.** **(1)** すべての$s \ge \sigma_1$と$n \in \mathbb{N}$に対して$n^{-s} \le n^{-\sigma_1}$が成り立つため、

$$
\sup_{s \ge \sigma_1}\left\lvert \frac{f(n)}{n^s}\right\rvert = \frac{\lvert f(n)\rvert}{n^{\sigma_1}} =: M_n
$$

とおけば仮定より$\sum_{n=1}^\infty M_n < \infty$である。したがって<!--ref:zeta-euler#lem-2-2|補題 {n}.2-->[補題 2.2](#lem-2-2)<!--/ref--> (1), (2)により級数は$[\sigma_1, \infty)$上で絶対かつ一様に収束し、$F$は$[\sigma_1, \infty)$上で連続である。

次に任意の有界閉区間$[a, b] \subset (\sigma_1, \infty)$を固定する。$a > \sigma_1$なので$\delta := a - \sigma_1 > 0$とおける。任意の$k \in \mathbb{Z}_{\ge 0}$と$s \in [a, b]$に対して$s \ge a = \sigma_1 + \delta$であり、<!--ref:zeta-euler#lem-2-1|補題 {n}.1-->[補題 2.1](#lem-2-1)<!--/ref--> (2)より$(\log n)^k \le (k/\delta)^k n^\delta$が成り立つから、

$$
\left\lvert (-1)^k \frac{f(n)(\log n)^k}{n^s}\right\rvert \le \frac{\lvert f(n)\rvert (\log n)^k}{n^{\sigma_1 + \delta}} \le \left(\frac{k}{\delta}\right)^k \frac{\lvert f(n)\rvert}{n^{\sigma_1}} =: M_n^{(k)}
$$

となる。$\sum_{n=1}^\infty M_n^{(k)} = (k/\delta)^k \sum_{n=1}^\infty \lvert f(n)\rvert n^{-\sigma_1} < \infty$ゆえ、<!--ref:zeta-euler#lem-2-2|補題 {n}.2-->[補題 2.2](#lem-2-2)<!--/ref--> (1)により級数$(-1)^k \sum_{n=1}^\infty \frac{f(n)(\log n)^k}{n^s}$はすべての$k \in \mathbb{Z}_{\ge 0}$に対して$[a, b]$上で絶対かつ一様に収束する。ここで各項$u_n(s) = f(n)n^{-s} = f(n)e^{-s\log n}$の$s$に関する$k$次導関数は$(-1)^k f(n)(\log n)^k n^{-s}$であり$[a, b]$上で連続であるから、<!--ref:zeta-euler#lem-2-2|補題 {n}.2-->[補題 2.2](#lem-2-2)<!--/ref--> (3)を$k = 1, 2, \dots$へと帰納的に適用すれば、$F$は$[a, b]$上で任意の回数微分可能であり$F^{(k)}(s) = (-1)^k \sum_{n=1}^\infty \frac{f(n)(\log n)^k}{n^s}$が成り立つ。$[a, b] \subset (\sigma_1, \infty)$は任意なので、これはすべての$s > \sigma_1$で成立する。$\zeta(s)$については<!--ref:zeta-euler#lem-2-1|補題 {n}.1-->[補題 2.1](#lem-2-1)<!--/ref--> (1)により任意の$\sigma_1 > 1$で絶対収束するから、任意の$s > 1$について$\sigma_1 = \frac{1+s}{2} \in (1, s)$を選べば結論を得る。

**(2)** $A := \sum_{a=1}^\infty \frac{\lvert f(a)\rvert}{a^s} < \infty$、$B := \sum_{b=1}^\infty \frac{\lvert g(b)\rvert}{b^s} < \infty$とおく。まず$\sum_{n=1}^\infty \frac{\lvert (f * g)(n)\rvert}{n^s}$が収束することを示そう。任意の$N \in \mathbb{N}$に対して三角不等式を適用すると、

$$
\sum_{n=1}^N \frac{\lvert (f * g)(n)\rvert}{n^s}
\le \sum_{n=1}^N \sum_{ab = n} \frac{\lvert f(a)\rvert}{a^s} \frac{\lvert g(b)\rvert}{b^s}
= \sum_{\substack{a, b \in \mathbb{N} \\ ab \le N}} \frac{\lvert f(a)\rvert}{a^s} \frac{\lvert g(b)\rvert}{b^s}
\le \left(\sum_{a=1}^N \frac{\lvert f(a)\rvert}{a^s}\right)\left(\sum_{b=1}^N \frac{\lvert g(b)\rvert}{b^s}\right) \le AB
$$

となる（$ab \le N$を満たす自然数対はすべて$1 \le a \le N$かつ$1 \le b \le N$に含まれる）。正項級数の部分和が$AB$で上から抑えられるため、$\sum_{n=1}^\infty \frac{\lvert (f * g)(n)\rvert}{n^s} < \infty$、すなわち絶対収束する。

次に和の極限が$F(s)G(s)$に一致することを示す。$F_N(s) := \sum_{a=1}^N \frac{f(a)}{a^s}$、$G_N(s) := \sum_{b=1}^N \frac{g(b)}{b^s}$、および$H_N(s) := \sum_{n=1}^N \frac{(f * g)(n)}{n^s}$とおく。定義より

$$
F_N(s) G_N(s) - H_N(s) = \sum_{1 \le a, b \le N} \frac{f(a)g(b)}{(ab)^s} - \sum_{\substack{a, b \in \mathbb{N} \\ ab \le N}} \frac{f(a)g(b)}{(ab)^s} = \sum_{\substack{1 \le a, b \le N \\ ab > N}} \frac{f(a)g(b)}{(ab)^s}
$$

である。ここで$M := \lfloor \sqrt{N}\rfloor$とおくと、もし$1 \le a \le M$かつ$1 \le b \le M$ならば$ab \le M^2 \le N$となる。対偶をとれば、条件「$1 \le a, b \le N$かつ$ab > N$」を満たす組$(a, b)$は、必ず「$M < a \le N$」または「$M < b \le N$」の少なくとも一方を満たす<!--mn:mn-2-4-->。したがって

$$
\begin{aligned}
\lvert F_N(s) G_N(s) - H_N(s)\rvert
&\le \sum_{\substack{1 \le a, b \le N \\ ab > N}} \frac{\lvert f(a)\rvert}{a^s} \frac{\lvert g(b)\rvert}{b^s} \\
&\le \left(\sum_{a = M+1}^N \frac{\lvert f(a)\rvert}{a^s}\right)\left(\sum_{b=1}^N \frac{\lvert g(b)\rvert}{b^s}\right) + \left(\sum_{a=1}^N \frac{\lvert f(a)\rvert}{a^s}\right)\left(\sum_{b = M+1}^N \frac{\lvert g(b)\rvert}{b^s}\right) \\
&\le B \sum_{a = M+1}^\infty \frac{\lvert f(a)\rvert}{a^s} + A \sum_{b = M+1}^\infty \frac{\lvert g(b)\rvert}{b^s}
\end{aligned}
$$

が得られる。$N \to \infty$のとき$M = \lfloor \sqrt{N}\rfloor \to \infty$であり、$F(s)$と$G(s)$の絶対収束から右辺の2つの尾部和はともに$0$へ収束する。よって$\lim_{N\to\infty}\bigl(F_N(s)G_N(s) - H_N(s)\bigr) = 0$であり、$\lim_{N\to\infty} F_N(s)G_N(s) = F(s)G(s)$ゆえ、$\lim_{N\to\infty} H_N(s) = F(s)G(s)$が証明された。$\blacksquare$

::: margin mn-2-4 | 幾何学的イメージ | 必ず「$M < a \le N$」または「$M < b \le N$」の少なくとも一方を満たす
$(a, b)$平面上で、$F_N G_N$は正方形$[1, N] \times [1, N]$の上の和、$H_N$は双曲線$ab = N$の下側の和を表します。

正方形のうち小さな正方形$[1, M] \times [1, M]$（$M = \lfloor\sqrt{N}\rfloor$）は完全に双曲線の下側に収まるため、2つの和の差が残るのは$a > M$の縦長領域と$b > M$の横長領域だけです。級数が絶対収束すれば、これらの細い尾部の和は$M \to \infty$で消滅します。
:::

---

<a id="sec-2-2"></a>
## §2.2 オイラー積——素因数分解の一意性を解析の言葉に翻訳する

::: prereq
### 定理 0.1（ユークリッドの定理） | <!--ref:preface#thm-0-1|{label} §{n}.1 定理 {n}.1-->[序文 §0.1 定理 0.1](./ch00-preface.md#thm-0-1)<!--/ref-->
素数は無数に存在する。

### 定理 1.1（算術の基本定理） | <!--ref:prime-map#thm-1-1|第{n}章 §{n}.1 定理 {n}.1-->[第1章 §1.1 定理 1.1](./ch01-prime-map-and-error.md#thm-1-1)<!--/ref-->
任意の自然数$n \in \mathbb{N}$は素数の冪の積$n = \prod_p p^{\nu_p(n)}$として順序を除き一意的に表される。

### 定理 1.5（メルテンスの初等評価と素数逆数和の発散） | <!--ref:prime-map#thm-1-5|第{n}章 §{n}.3 定理 {n}.5-->[第1章 §1.3 定理 1.5](./ch01-prime-map-and-error.md#thm-1-5)<!--/ref-->
すべての$x \ge 2$に対し$\sum_{p\le x}\frac{1}{p} = \log\log x + B_{\mathrm{M}} + O(\frac{1}{\log x})$が成り立ち、とくに$\sum_{p\in\mathcal{P}}\frac{1}{p} = \infty$である。

### 補題 2.1（ゼータ級数の収束判定と上下界） | <!--ref:zeta-euler#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](#lem-2-1)<!--/ref-->
$s > 1$のとき$\frac{1}{s-1} \le \zeta(s) \le \frac{s}{s-1}$であり、$s \le 1$では発散する。
:::

前節で、ディリクレ級数の世界では掛け算が自然数の積を反映することを見た。では、$n \in \mathbb{N}$を「素数の冪の積」に分解する算術の基本定理（<!--ref:prime-map#thm-1-1|定理 1.1-->[定理 1.1](./ch01-prime-map-and-error.md#thm-1-1)<!--/ref-->）は、$\zeta(s) = \sum_{n=1}^\infty \frac{1}{n^s}$の上にどのような姿で現れるだろうか。

アイデアを先取りするため、各素数$p$に対して公比$p^{-s} \in (0, 1)$の等比級数

$$
\frac{1}{1 - p^{-s}} = 1 + \frac{1}{p^s} + \frac{1}{p^{2s}} + \frac{1}{p^{3s}} + \cdots = \sum_{k=0}^\infty \frac{1}{p^{ks}}
$$

を用意し、最初の2つの素数$p = 2, 3$の分だけ形式的に掛け合わせてみよう：

$$
\left(1 + \frac{1}{2^s} + \frac{1}{2^{2s}} + \cdots\right)\left(1 + \frac{1}{3^s} + \frac{1}{3^{2s}} + \cdots\right) = \sum_{k_1 = 0}^\infty \sum_{k_2 = 0}^\infty \frac{1}{(2^{k_1} 3^{k_2})^s}.
$$

右辺には、$1, 2, 3, 4, 6, 8, 9, 12, \dots$という「$2$と$3$の素因数だけからなる自然数」が**1つも漏れなく、しかも重複なくちょうど1回ずつ**登場する。なぜなら「すべての自然数が素数の冪の積で書けること（分解の存在）」が「漏れがないこと」を、「その表示がただ1通りであること（分解の一意性）」が「重複がないこと」を保証するからである。

この直感を、無限個の積に対する極限の取り方まで一切ごまかさず定理として証明しよう。

<a id="thm-2-2"></a>
> **定理 2.2（ゼータ関数のオイラー積表示）**
> すべての実数$s > 1$に対して、**オイラー積**（Euler product）と呼ばれる次の等式が成り立つ（[`[Eul1737]`](../references/bibliography.md#bib-eul1737)）：
>
> $$
> \zeta(s) = \sum_{n=1}^\infty \frac{1}{n^s} = \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}} := \lim_{P \to \infty} \prod_{\substack{p \in \mathcal{P} \\ p \le P}} \frac{1}{1 - p^{-s}}.
> $$

**証明.** 実数$s > 1$を固定する。まず任意の実数$P \ge 2$を固定し、$P$以下の素数を小さい順に$p_1 < p_2 < \dots < p_r$と並べる。$P$以下の素因数しか持たない自然数全体の集合を

$$
\mathcal{N}_P := \{n \in \mathbb{N} : \text{任意の素数 } p \mid n \text{ について } p \le P\}
$$

とおき（$1$は空積として$\mathcal{N}_P$に含まれる）、さらに任意の整数$K \in \mathbb{N}$に対して各素因数の指数を$K$以下に制限した有限部分集合を

$$
\mathcal{N}_{P, K} := \{n \in \mathcal{N}_P : \nu_p(n) \le K\ (\forall p \le P)\}
$$

と定める。

**ステップ1：有限積の展開（算術の基本定理の適用）.**
各$j \in \{1, \dots, r\}$についての有限和$\sum_{k=0}^K p_j^{-ks}$を掛け合わせて分配法則で展開すると、

$$
\prod_{j=1}^r \left(\sum_{k=0}^K \frac{1}{p_j^{ks}}\right) = \sum_{k_1 = 0}^K \sum_{k_2 = 0}^K \cdots \sum_{k_r = 0}^K \frac{1}{\bigl(p_1^{k_1} p_2^{k_2} \cdots p_r^{k_r}\bigr)^s}
$$

となる。ここで<!--ref:prime-map#thm-1-1|定理 1.1-->[定理 1.1](./ch01-prime-map-and-error.md#thm-1-1)<!--/ref-->（算術の基本定理）により、指数の組$(k_1, \dots, k_r) \in \{0, 1, \dots, K\}^r$を自然数$n = p_1^{k_1} p_2^{k_2} \cdots p_r^{k_r}$へ送る写像は、$\{0, 1, \dots, K\}^r$から$\mathcal{N}_{P, K}$への**全単射**（1対1対応）である。したがって

$$
\prod_{j=1}^r \left(\sum_{k=0}^K \frac{1}{p_j^{ks}}\right) = \sum_{n \in \mathcal{N}_{P, K}} \frac{1}{n^s}
$$

が成り立つ。

**ステップ2：$P$を固定して$K \to \infty$の極限をとる.**
各$p_j \ge 2$に対して$0 < p_j^{-s} < 1$であるから、等比級数の和より$\lim_{K \to \infty} \sum_{k=0}^K p_j^{-ks} = (1 - p_j^{-s})^{-1}$である。素数$p_1, \dots, p_r$の個数$r$は有限であるから、極限の積の法則によって左辺は

$$
\lim_{K \to \infty} \prod_{j=1}^r \left(\sum_{k=0}^K \frac{1}{p_j^{ks}}\right) = \prod_{p \le P} \frac{1}{1 - p^{-s}}
$$

に収束する。一方、$\mathcal{N}_P$上の和$\sum_{n \in \mathcal{N}_P} n^{-s} := \lim_{M \to \infty} \sum_{\substack{n \in \mathcal{N}_P \\ n \le M}} n^{-s}$は、すべての部分和が収束級数$\zeta(s) = \sum_{n=1}^\infty n^{-s}$で上から抑えられる単調非減少列ゆえ収束し、その値は$\sum_{n \in \mathcal{N}_{P, K}} n^{-s}$以上である。しかも$n \in \mathcal{N}_P \setminus \mathcal{N}_{P, K}$を満たす自然数$n$は少なくとも$1$つの素数$p_j \ge 2$に対して$\nu_{p_j}(n) \ge K + 1$を満たすため、必ず$n \ge p_j^{K+1} \ge 2^{K+1}$である。よって

$$
0 \le \sum_{n \in \mathcal{N}_P} \frac{1}{n^s} - \sum_{n \in \mathcal{N}_{P, K}} \frac{1}{n^s} = \sum_{n \in \mathcal{N}_P \setminus \mathcal{N}_{P, K}} \frac{1}{n^s} \le \sum_{n = 2^{K+1}}^\infty \frac{1}{n^s} \xrightarrow{K \to \infty} 0
$$

となる（最後の極限は$\sum_{n=1}^\infty n^{-s}$の収束による）。したがって$K \to \infty$の極限を比較すれば、任意の$P \ge 2$に対して

$$
\prod_{p \le P} \frac{1}{1 - p^{-s}} = \sum_{n \in \mathcal{N}_P} \frac{1}{n^s}
$$

が成り立つ。

**ステップ3：$P \to \infty$の極限をとる.**
$1 \le n \le P$を満たす任意の自然数$n$について、$n$のどの素因数も$n \le P$以下であるから$n \in \mathcal{N}_P$である。すなわち$\{1, 2, \dots, \lfloor P\rfloor\} \subseteq \mathcal{N}_P \subseteq \mathbb{N}$が成り立つ。すべての項$n^{-s}$は正であるから、

$$
\sum_{n=1}^{\lfloor P\rfloor} \frac{1}{n^s} \le \sum_{n \in \mathcal{N}_P} \frac{1}{n^s} = \prod_{p \le P} \frac{1}{1 - p^{-s}} \le \sum_{n=1}^\infty \frac{1}{n^s} = \zeta(s)
$$

が成立する。$P \to \infty$とすると左辺は$\zeta(s)$に収束するため、はさみうちの原理より

$$
\lim_{P \to \infty} \prod_{p \le P} \frac{1}{1 - p^{-s}} = \zeta(s)
$$

が証明された。$\blacksquare$

このオイラー積は$\zeta(s)$だけの専売特許ではない。数論に現れる多くの関数は「互いに素な数の積に対して値が分解する」という美しい性質を持っており、その性質さえあれば同じように素数ごとの局所因子の積へと分解する。一般の形もここで定式化しておこう。

<a id="def-2-2"></a>
> **定義 2.2（乗法的関数と完全乗法的関数）**
> 数論的関数$f\colon \mathbb{N} \to \mathbb{C}$が$f \not\equiv 0$（ある$n$で$f(n) \ne 0$）であり、互いに素な任意の2つの自然数$m, n \in \mathbb{N}$（すなわち$\gcd(m, n) = 1$）に対して
>
> $$
> f(mn) = f(m)f(n)
> $$
>
> を満たすとき、$f$を**乗法的関数**（multiplicative function）という<!--mn:mn-2-5-->。さらに、$\gcd(m, n) = 1$という条件を外し、**すべての**$m, n \in \mathbb{N}$に対して$f(mn) = f(m)f(n)$が成り立つとき、$f$を**完全乗法的関数**（completely multiplicative function）という。
>
> ::: margin mn-2-5 | 定義の補足 | 乗法的関数
> 乗法的関数では$f(n_0) \ne 0$なる$n_0$と$\gcd(n_0, 1) = 1$から$f(n_0) = f(n_0 \cdot 1) = f(n_0)f(1)$となるため、自動的に**$f(1) = 1$**が従います。
>
> また、$n = p_1^{e_1}\cdots p_r^{e_r}$のとき各素数冪$p_i^{e_i}$どうしは互いに素なので、乗法的関数は素数冪での値$f(p^k)$だけで完全に決まり、$f(n) = \prod_{i=1}^r f(p_i^{e_i})$と分解されます。
> :::

たとえば<!--ch:prime-map-->[第1章](./ch01-prime-map-and-error.md)<!--/ch-->で導入した関数を点検すると、$\mathbf{1}(n) = 1$や$\operatorname{id}(n) = n$、あるいは$\delta_1(n)$は完全乗法的関数である。一方、メビウス関数$\mu(n)$は、互いに素な$m, n$に対して素因数集合が重ならないことから$\mu(mn) = \mu(m)\mu(n)$を満たす**乗法的関数**だが、$\mu(2 \cdot 2) = \mu(4) = 0 \ne (-1)(-1) = \mu(2)\mu(2)$であるため完全乗法的関数ではない。これに対しフォン・マンゴルト関数$\Lambda(n)$は$\Lambda(1) = 0 \ne 1$ゆえ乗法的関数ではない。

乗法的関数に対しても、絶対収束域では<!--ref:zeta-euler#thm-2-2|定理 2.2-->[定理 2.2](#thm-2-2)<!--/ref-->と全く同じ仕組みでオイラー積が成り立つ。

<a id="prop-2-1"></a>
> **命題 2.1（乗法的関数のオイラー積）**
> 数論的関数$f\colon \mathbb{N} \to \mathbb{C}$と実数$s \in \mathbb{R}$に対して、ディリクレ級数$\sum_{n=1}^\infty \frac{f(n)}{n^s}$が絶対収束すると仮定する。
>
> 1. もし$f$が乗法的関数であるならば、
>
>    $$
>    \sum_{n=1}^\infty \frac{f(n)}{n^s} = \prod_{p \in \mathcal{P}} \left(1 + \frac{f(p)}{p^s} + \frac{f(p^2)}{p^{2s}} + \cdots\right) = \prod_{p \in \mathcal{P}} \left(\sum_{k=0}^\infty \frac{f(p^k)}{p^{ks}}\right)
>    $$
>
>    が成り立つ（右辺の無限積は$P \to \infty$における$\prod_{p \le P}$の極限を意味する）。
> 2. さらに$f$が完全乗法的関数であるならば、すべての素数$p \in \mathcal{P}$に対して$\left\lvert \frac{f(p)}{p^s}\right\rvert < 1$であり、
>
>    $$
>    \sum_{n=1}^\infty \frac{f(n)}{n^s} = \prod_{p \in \mathcal{P}} \frac{1}{1 - f(p)p^{-s}}
>    $$
>
>    が成り立つ。

**証明.** **(1)** 定理 2.2 の証明と同じ集合$\mathcal{N}_P, \mathcal{N}_{P, K}$を用いる。乗法的性により、任意の素因数分解$n = p_1^{k_1}\cdots p_r^{k_r} \in \mathcal{N}_{P, K}$に対して$f(n) = \prod_{j=1}^r f(p_j^{k_j})$（かつ$f(1) = 1$）が成り立つため、有限和の積を展開すると

$$
\prod_{j=1}^r \left(\sum_{k=0}^K \frac{f(p_j^k)}{p_j^{ks}}\right) = \sum_{n \in \mathcal{N}_{P, K}} \frac{f(n)}{n^s}
$$

となる。また$\sum_{k=0}^\infty \lvert f(p_j^k)\rvert p_j^{-ks} \le \sum_{n=1}^\infty \lvert f(n)\rvert n^{-s} < \infty$より各素数$p_j$の級数は絶対収束（よって収束）し、さらに

$$
\left\lvert \sum_{n \in \mathcal{N}_P} \frac{f(n)}{n^s} - \sum_{n \in \mathcal{N}_{P, K}} \frac{f(n)}{n^s}\right\rvert \le \sum_{n = 2^{K+1}}^\infty \frac{\lvert f(n)\rvert}{n^s} \xrightarrow{K \to \infty} 0
$$

が成り立つため、$P$を固定して$K \to \infty$とすれば$\prod_{p \le P}\left(\sum_{k=0}^\infty \frac{f(p^k)}{p^{ks}}\right) = \sum_{n \in \mathcal{N}_P} \frac{f(n)}{n^s}$を得る。次に$\{1, \dots, \lfloor P\rfloor\} \subseteq \mathcal{N}_P$より、全体の和との差は

$$
\left\lvert \sum_{n=1}^\infty \frac{f(n)}{n^s} - \prod_{p \le P}\left(\sum_{k=0}^\infty \frac{f(p^k)}{p^{ks}}\right)\right\rvert = \left\lvert \sum_{n \in \mathbb{N} \setminus \mathcal{N}_P} \frac{f(n)}{n^s}\right\rvert \le \sum_{n > P} \frac{\lvert f(n)\rvert}{n^s} \xrightarrow{P \to \infty} 0
$$

と抑えられるため、$P \to \infty$で(1)の等式が従う。

**(2)** $f$が完全乗法的ならば$f(p^k) = f(p)^k$である。級数の絶対収束により部分級数$\sum_{k=0}^\infty \lvert f(p)p^{-s}\rvert^k = \sum_{k=0}^\infty \lvert f(p^k)\rvert p^{-ks}$が収束するため、一般項は$k \to \infty$で$0$に収束し、$\lvert f(p)p^{-s}\rvert < 1$でなければならない。したがって各素数$p$の等比級数は$\sum_{k=0}^\infty (f(p)p^{-s})^k = \frac{1}{1 - f(p)p^{-s}}$に一致し、(1)より結論を得る。$\blacksquare$

さて、<!--ref:zeta-euler#thm-2-2|定理 2.2-->[定理 2.2](#thm-2-2)<!--/ref-->で確立したゼータのオイラー積$\zeta(s) = \prod_{p \in \mathcal{P}}(1 - p^{-s})^{-1}$を少し眺めるだけで、素数に関する3つの基本的で極めて重要な事実が一挙に滑り出してくる。

<a id="cor-2-1"></a>
> **系 2.1（オイラー積から直ちに見える3つの帰結）**
> 1. **$s > 1$における正値性**：すべての実数$s > 1$に対して$\zeta(s) > 1 > 0$が成り立つ。とくに実数$s > 1$の範囲に$\zeta(s) = 0$となる点は1つも存在しない。
> 2. **ユークリッドの定理（素数の無限性）の解析的別証**：素数の集合$\mathcal{P}$は無限集合である。
> 3. **素数の逆数和の発散（オイラーによる別証）**：$\sum_{p \in \mathcal{P}} \frac{1}{p} = \infty$が成り立つ。

**証明.** **(1)** $\zeta(s) = 1 + \sum_{n=2}^\infty n^{-s} > 1$は級数の定義からも直ちに分かるが、実は後に複素数$s = \sigma + it$へ進んだとき、**各項の絶対値比較だけでは$\zeta(s) \ne 0$と言えなくなる一方で、オイラー積（と絶対収束積の非零性）は複素半平面$\operatorname{Re}(s) > 1$全体で$\zeta(s) \ne 0$を保証する最強の武器になる**（<!--ch:zeros-->[第6章](../outline.md#ch-zeros)<!--/ch-->の伏線）。

**(2)** 仮に素数全体の集合$\mathcal{P}$が有限集合であったとする。このとき<!--ref:zeta-euler#thm-2-2|定理 2.2-->[定理 2.2](#thm-2-2)<!--/ref-->の右辺は有限個の因子の積であるから、$s \to 1+$の極限をとると

$$
\lim_{s \to 1+} \zeta(s) = \lim_{s \to 1+} \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}} = \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-1}} < \infty
$$

と有限値に収束する。ところが<!--ref:zeta-euler#lem-2-1|補題 2.1-->[補題 2.1](#lem-2-1)<!--/ref-->（メルテンスの定理）とは全く別の、オイラー積だけを使う短い証明を与えよう。まず$0 < u \le \frac{1}{2}$のとき、積分表示によって

$$
\log\frac{1}{1 - u} = \int_0^u \frac{dt}{1 - t} = \int_0^u \left(1 + \frac{t}{1 - t}\right)dt = u + \int_0^u \frac{t}{1 - t}\,dt \le u + \int_0^u 2t\,dt = u + u^2
$$

が成り立つ（$0 \le t \le \frac{1}{2}$で$\frac{1}{1-t} \le 2$）。$s > 1$かつ任意の素数$p \ge 2$に対して$u = p^{-s} \le \frac{1}{2}$であるから、任意の実数$P \ge 2$について

$$
\log \left(\prod_{p \le P} \frac{1}{1 - p^{-s}}\right) = \sum_{p \le P} \log\frac{1}{1 - p^{-s}} \le \sum_{p \le P} \frac{1}{p^s} + \sum_{p \le P} \frac{1}{p^{2s}} \le \sum_{p \in \mathcal{P}} \frac{1}{p^s} + \sum_{n=2}^\infty \frac{1}{n^2}
$$

が成り立つ。ここで$\sum_{n=2}^\infty n^{-2} = \zeta(2) - 1 \le \frac{2}{2-1} - 1 = 1$（<!--ref:zeta-euler#lem-2-1|補題 2.1-->[補題 2.1](#lem-2-1)<!--/ref-->と$\zeta(s) \ge \frac{1}{s-1}$を用いれば、

$$
\log\frac{1}{s - 1} \le \log\zeta(s) \le \sum_{p \in \mathcal{P}} \frac{1}{p^s} + 1 \le \sum_{p \in \mathcal{P}} \frac{1}{p} + 1 \qquad (\forall s > 1)
$$

を得る（もし$\sum_{p \in \mathcal{P}} \frac{1}{p}$が収束したと仮定したとき$p^{-s} \le p^{-1}$より成り立つ）。$s \to 1+$とすれば左辺は$+\infty$へ発散するため、$\sum_{p \in \mathcal{P}} \frac{1}{p}$が有限値に収束することは不可能である。よって$\sum_{p \in \mathcal{P}} \frac{1}{p} = \infty$が成り立つ。$\blacksquare$

<a id="fig-02-01"></a>
::: figure fig-02-01 対話型図解 2.1：オイラー積の部分積と$\zeta(s)$の収束・$s=1$での破綻（未実装）
素数の上限$P$のスライダーを動かしながら、オイラー積の部分積$\prod_{p \le P}(1 - p^{-s})^{-1}$とディリクレ級数の部分和$\sum_{n \le N} n^{-s}$がどのように近づくか（および$s = 1$に近づくにつれて両者が$\frac{1}{s-1}$の勢いで爆発する様子）を観察する図解（未実装）。
:::

---

<a id="sec-2-3"></a>
## §2.3 $\zeta(2) = \frac{\pi^2}{6}$——素数だけの積から円周率が湧き出す瞬間

::: prereq
### 定理 2.2（ゼータ関数のオイラー積表示） | <!--ref:zeta-euler#thm-2-2|第{n}章 §{n}.2 定理 {n}.2-->[第2章 §2.2 定理 2.2](#thm-2-2)<!--/ref-->
すべての$s > 1$に対して$\zeta(s) = \sum_{n=1}^\infty \frac{1}{n^s} = \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}}$が成り立つ。
:::

ここまでに私たちは「素数全体の積」と「すべての自然数の和」を1本の等号で結んだ。では、この等号に具体的な値$s = 2$を代入したら何が起きるだろうか。左辺は平方数の逆数和

$$
\zeta(2) = 1 + \frac{1}{2^2} + \frac{1}{3^2} + \frac{1}{4^2} + \frac{1}{5^2} + \cdots
$$

であり、右辺は素数だけが登場する無限積

$$
\prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-2}} = \frac{1}{1 - 2^{-2}}\cdot\frac{1}{1 - 3^{-2}}\cdot\frac{1}{1 - 5^{-2}}\cdot\frac{1}{1 - 7^{-2}}\cdots = \frac{4}{3}\cdot\frac{9}{8}\cdot\frac{25}{24}\cdot\frac{49}{48}\cdots
$$

である。

17世紀から18世紀前半にかけて、級数$\sum_{n=1}^\infty \frac{1}{n^2}$の正確な値を求める問題は、スイスのバーゼルに集ったベルヌーイ一族が長年挑み続けて解けなかったことから**バーゼル問題**（Basel problem）と呼ばれた。1735年、28歳のオイラーがこの難問を鮮やかに解き切り（[`[Eul1735]`](../references/bibliography.md#bib-eul1735)）、現代の私たちが見ても息を呑む等式$\zeta(2) = \frac{\pi^2}{6}$を導いたのである。ここでは後の複素解析を先取りせず、大学初年次の三角関数と多項式・微積分だけを使う完全に厳密な初等証明で、この歴史的定理を自分の手で導き出そう。

<a id="thm-2-3"></a>
> **定理 2.3（バーゼル問題の解：$\zeta(2) = \frac{\pi^2}{6}$）**
>
> $$
> \zeta(2) = \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}.
> $$

**証明.** 証明は2つのステップからなる。まず三角関数の倍角の恒等式から$\cot^2\theta$を根に持つ$m$次多項式を構成し、根と係数の関係によって有限和を厳密に計算する。続いて初等的な大小比較とはさみうちの原理で極限をとる。

**ステップ1：$\cot^2\theta$に関する多項式と有限和の計算.**
任意の正の整数$m \in \mathbb{N}$と実数$\theta \in \left(0, \frac{\pi}{2}\right)$をとる。**アブラーム・ド・モアブル**（Abraham de Moivre）の公式と二項定理より、

$$
\cos\bigl((2m + 1)\theta\bigr) + i\sin\bigl((2m + 1)\theta\bigr) = (\cos\theta + i\sin\theta)^{2m+1} = \sum_{r=0}^{2m+1} \binom{2m + 1}{r} (\cos\theta)^{2m+1-r} (i\sin\theta)^r
$$

が成り立つ。ここで$r$が偶数の項は実数、$r = 2j + 1\ (0 \le j \le m)$の項は$i^{2j+1} = (-1)^j i$となって純虚数になるから、両辺の虚部を比較すると

$$
\sin\bigl((2m + 1)\theta\bigr) = \sum_{j=0}^m (-1)^j \binom{2m + 1}{2j + 1} (\cos\theta)^{2(m-j)} (\sin\theta)^{2j+1}
$$

が得られる。$\theta \in (0, \frac{\pi}{2})$では$\sin\theta > 0$であるため、右辺から$(\sin\theta)^{2m+1}$を括り出すことができ、$\cot\theta = \frac{\cos\theta}{\sin\theta}$を用いれば

$$
\frac{\sin\bigl((2m + 1)\theta\bigr)}{(\sin\theta)^{2m+1}} = \sum_{j=0}^m (-1)^j \binom{2m + 1}{2j + 1} (\cot^2\theta)^{m-j}
$$

となる。そこで$m$次多項式$P_m(X)$を

$$
P_m(X) := \sum_{j=0}^m (-1)^j \binom{2m + 1}{2j + 1} X^{m-j}
$$

と定義しよう。$j = 0$の最高次の係数は$\binom{2m+1}{1} = 2m + 1$、$j = 1$の$X^{m-1}$の係数は$-\binom{2m+1}{3} = -\frac{(2m+1)(2m)(2m-1)}{6}$である（$m = 1$のときも$-\binom{3}{3} = -1 = -\frac{3\cdot 2\cdot 1}{6}$で一致する）。

いま$k = 1, 2, \dots, m$に対して$\theta_k := \frac{k\pi}{2m+1}$とおくと、$0 < \theta_1 < \theta_2 < \dots < \theta_m < \frac{m\pi}{2m} = \frac{\pi}{2}$である。関数$\theta \mapsto \cot^2\theta$は$(0, \frac{\pi}{2})$上で狭義単調減少<!--mn:mn-2-6-->であるから、$m$個の実数

$$
x_k := \cot^2\left(\frac{k\pi}{2m + 1}\right) \qquad (k = 1, 2, \dots, m)
$$

は互いに相異なる。しかも$\sin\bigl((2m+1)\theta_k\bigr) = \sin(k\pi) = 0$および$\sin\theta_k > 0$より、すべての$k \in \{1, \dots, m\}$で$P_m(x_k) = 0$が成り立つ。最高次係数が$2m + 1 \ne 0$の$m$次多項式$P_m(X)$が相異なる$m$個の根$x_1, \dots, x_m$を持つため、因数定理を繰り返し適用すれば

$$
P_m(X) = (2m + 1)\prod_{k=1}^m (X - x_k)
$$

と完全に因数分解される。右辺を展開した$X^{m-1}$の係数$-(2m + 1)\sum_{k=1}^m x_k$と元の定義における係数$-\binom{2m+1}{3}$を比較（根と係数の関係）すると、

$$
\sum_{k=1}^m \cot^2\left(\frac{k\pi}{2m + 1}\right) = \frac{1}{2m + 1}\binom{2m + 1}{3} = \frac{2m(2m - 1)}{6}
$$

が得られる。さらに恒等式$\frac{1}{\sin^2\theta} = 1 + \cot^2\theta$を各$k = 1, \dots, m$について足し合わせれば、

$$
\sum_{k=1}^m \frac{1}{\sin^2\left(\frac{k\pi}{2m + 1}\right)} = m + \frac{2m(2m - 1)}{6} = \frac{2m(2m + 2)}{6}
$$

も直ちに得られる。

::: margin mn-2-6 | 微分の確認 | 関数$\theta \mapsto \cot^2\theta$は$(0, \frac{\pi}{2})$上で狭義単調減少
$(0, \frac{\pi}{2})$上で$\cot\theta = \frac{\cos\theta}{\sin\theta} > 0$であり、$(\cot\theta)' = -\frac{1}{\sin^2\theta} < 0$より$\cot\theta$が狭義単調減少、したがってその2乗$\cot^2\theta$も狭義単調減少です。

よって$\theta_1 < \dots < \theta_m$ならば$x_1 > x_2 > \dots > x_m > 0$となり、$m$個の値はすべて異なります。
:::

**ステップ2：不等式評価とはさみうちの原理.**
区間$[0, \frac{\pi}{2})$上で$g_1(\theta) := \theta - \sin\theta$および$g_2(\theta) := \tan\theta - \theta$を考える。$g_1(0) = g_2(0) = 0$であり、$\theta \in (0, \frac{\pi}{2})$で$g_1'(\theta) = 1 - \cos\theta > 0$かつ$g_2'(\theta) = \frac{1}{\cos^2\theta} - 1 = \tan^2\theta > 0$であるから、すべての$\theta \in (0, \frac{\pi}{2})$に対して

$$
0 < \sin\theta < \theta < \tan\theta
$$

が成り立つ。逆数をとって2乗すると$\cot^2\theta < \frac{1}{\theta^2} < \frac{1}{\sin^2\theta}$が得られる。これを$\theta = \theta_k = \frac{k\pi}{2m + 1}\ (k = 1, \dots, m)$に適用して和をとれば、

$$
\sum_{k=1}^m \cot^2\left(\frac{k\pi}{2m + 1}\right) < \frac{(2m + 1)^2}{\pi^2} \sum_{k=1}^m \frac{1}{k^2} < \sum_{k=1}^m \frac{1}{\sin^2\left(\frac{k\pi}{2m + 1}\right)}
$$

となる。ステップ1で求めた2つの厳密値を代入し、両辺に$\frac{\pi^2}{(2m+1)^2}$を掛けると、すべての$m \in \mathbb{N}$に対して

$$
\frac{\pi^2}{6}\cdot\frac{2m(2m - 1)}{(2m + 1)^2} < \sum_{k=1}^m \frac{1}{k^2} < \frac{\pi^2}{6}\cdot\frac{2m(2m + 2)}{(2m + 1)^2}
$$

が成り立つ。$m \to \infty$のとき$\frac{2m(2m-1)}{(2m+1)^2} \to 1$かつ$\frac{2m(2m+2)}{(2m+1)^2} \to 1$であるから、はさみうちの原理によって

$$
\zeta(2) = \sum_{k=1}^\infty \frac{1}{k^2} = \frac{\pi^2}{6}
$$

が証明された。$\blacksquare$

<!--ref:zeta-euler#thm-2-2|定理 2.2-->[定理 2.2](#thm-2-2)<!--/ref-->（$s = 2$）と<!--ref:zeta-euler#thm-2-3|定理 2.3-->[定理 2.3](#thm-2-3)<!--/ref-->を1本の式に並べた瞬間に、本書で最初に目撃する数学の奇跡が現れる。

<a id="cor-2-2"></a>
> **系 2.2（素数だけの無限積と円周率の等式）**
>
> $$
> \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-2}} = \frac{4}{3}\cdot\frac{9}{8}\cdot\frac{25}{24}\cdot\frac{49}{48}\cdot\frac{121}{120}\cdots = \frac{\pi^2}{6}.
> $$

左辺の因子を$1$つずつ見てほしい。そこにあるのは素数$2, 3, 5, 7, 11, \dots$だけであり、円も、角度も、三角関数も、幾何学の記号はかけらも姿を見せない。それにもかかわらず、素数全体の逆数平方から作られる無限積の行き先は、円の周長と直径の比の2乗$\pi^2$を$6$で割った数にピタリと一致する。そしてこの等式は、ランダムに選んだ2つの自然数が互いに素である確率が$\frac{6}{\pi^2} \approx 60.8\%$であること（<!--ex:zeta-euler#exr-2-3|問題 {n}.3-->[問題 2.3](../exercises/ex02.md#exr-2-3)<!--/ex-->）や、無平方な数の自然密度も同じく$\frac{6}{\pi^2}$であること（<!--ex:zeta-euler#exr-2-5|問題 {n}.5-->[問題 2.5](../exercises/ex02.md#exr-2-5)<!--/ex-->）を直ちに予言する。

さらに同じ$\cot^2$多項式の方法を進めれば$\zeta(4) = \frac{\pi^4}{90}$（<!--ex:zeta-euler#exr-2-2|問題 {n}.2-->[問題 2.2](../exercises/ex02.md#exr-2-2)<!--/ex-->）や一般の正の偶数での特殊値$\zeta(2k)$もすべて$\pi^{2k}$の有理数倍として閉じた形に書けるが、驚くべきことに奇数での値$\zeta(3), \zeta(5), \dots$については同じ仕組みが働かず、現在もなお多くの謎が残されている<!--mn:mn-2-7-->。

::: margin mn-2-7 | 数の世界への広がり | 現在もなお多くの謎が残されている
$\zeta(3) = \sum_{n=1}^\infty \frac{1}{n^3} \approx 1.2020569$が無理数であることは1978年に**ロジェ・アペリー**（Roger Apéry）が証明しました（アペリーの定数）が、$\pi^3$の有理数倍であるかどうかどころか超越数かどうかも未解決であり、$\zeta(5)$に至っては無理数性すら未証明です。

なぜ偶数と奇数でこれほど景色が一変するのかは、<!--ch:continuation-->[第5章](../outline.md#ch-continuation)<!--/ch-->の関数等式で$\sin(\pi s / 2)$の因子を見ると鮮やかに腑に落ちます。
:::

::: tip ここを覚えておこう（後の章への伏線）：有限多項式からの「無限積」と「特殊値」の2本の伏線
本節の<!--ref:zeta-euler#thm-2-3|定理 2.3-->[定理 2.3](#thm-2-3)<!--/ref-->と<!--ref:zeta-euler#cor-2-2|系 2.2-->[系 2.2](#cor-2-2)<!--/ref-->には、本書の後半を貫く**2本の巨大な伏線**が仕込まれています。

1. **多項式の極限としての無限積$\to$複素解析の「アダマール積」（<!--ch:residues,zeros-->[第4章](../outline.md#ch-residues)・[第6章](../outline.md#ch-zeros)<!--/ch-->）**

   定理 2.3 の証明では、$\sin\bigl((2m+1)\theta\bigr)$の零点を捉える有限多項式$P_m(X)$を根で因数分解しました。章末余白コラムで触れる通り、実はオイラーはもともと$\frac{\sin x}{x} = \prod_{n=1}^\infty\bigl(1 - \frac{x^2}{n^2\pi^2}\bigr)$という「零点だけの無限積」の展開から$\zeta(2)=\frac{\pi^2}{6}$を発見したのです。<!--ch:residues-->[第4章](../outline.md#ch-residues)<!--/ch-->で複素解析の無限積を確立したあと、<!--ch:zeros-->[第6章](../outline.md#ch-zeros)<!--/ch-->ではまさにこの同じ思想をゼータ関数自身（完備化$\xi(s)$）へ適用し、**非自明零点$\rho$の全体からゼータを再構成する「アダマール積」**を導きます。
2. **「ゼータの特殊値」が格子の大きさを決める$\to$アルポゲの証明（<!--ch:theta-lifts..main-inequality-->[第18章](../outline.md#ch-theta-lifts)〜[第19章](../outline.md#ch-main-inequality)<!--/ch-->）**

   $\zeta(2) = \frac{\pi^2}{6}$のようなゼータや$L$関数の特殊値は、単なる観賞用の美しい数値ではありません。本書のクライマックスである<!--ch:theta-lifts..main-inequality-->[第18章](../outline.md#ch-theta-lifts)〜[第19章](../outline.md#ch-main-inequality)<!--/ch-->でレヴェント・アルポゲらの証明を読み解くとき、総定値ユニタリ群上のテータリフトのグラム行列式を下から抑える「算術的下界」の計算において、**ゼータの仲間であるヘッケ$L$関数の特殊値がラリス内積公式を通じて決定的な主役を演じ、本家$\zeta(s)$のリーマン予想を仕留めます**。
:::

---

<a id="sec-2-4"></a>
## §2.4 $\zeta(s)$と素数階段$\psi(x)$の直結——対数微分とメリン積分表示

::: prereq
### 定理 1.2（メビウスの反転公式と対数の分解恒等式） | <!--ref:prime-map#thm-1-2|第{n}章 §{n}.1 定理 {n}.2-->[第1章 §1.1 定理 1.2](./ch01-prime-map-and-error.md#thm-1-2)<!--/ref-->
$\mu * \mathbf{1} = \delta_1$（<!--ref:prime-map#prop-1-1|命題 {n}.1-->[命題 1.1](./ch01-prime-map-and-error.md#prop-1-1)<!--/ref-->）および$\log = \mathbf{1} * \Lambda$。

### 定理 1.3・定義 1.5（アーベルの部分和分とスティルチェス積分） | <!--ref:prime-map#thm-1-3|第{n}章 §{n}.2 定理 {n}.3-->[第1章 §1.2 定理 1.3](./ch01-prime-map-and-error.md#thm-1-3)<!--/ref-->
部分和関数$A(x) = \sum_{1 \le n \le x} a_n$と$f \in C^1([1, x])$に対する部分和分公式$\sum_{1 \le n \le x} a_n f(n) = A(x)f(x) - \int_1^x A(t)f'(t)\,dt$。

### 定理 1.4（チェビシェフの不等式） | <!--ref:prime-map#thm-1-4|第{n}章 §{n}.3 定理 {n}.4-->[第1章 §1.3 定理 1.4](./ch01-prime-map-and-error.md#thm-1-4)<!--/ref-->
すべての$x \ge 2$に対して$\psi(x) \asymp x$（とくに$\psi(x) = O(x)$）が成り立つ。

### 定理 2.1・命題 2.1（ディリクレ級数の微分と畳み込み積・オイラー積） | <!--ref:zeta-euler#thm-2-1|第{n}章 §{n}.1 定理 {n}.1-->[第2章 §2.1 定理 2.1](#thm-2-1)<!--/ref-->
絶対収束域における項別微分、ディリクレ畳み込みの積公式、および乗法的オイラー積。
:::

<!--ch:prime-map-->[第1章](./ch01-prime-map-and-error.md)<!--/ch-->の冒頭で導いた2つの美しい数論的恒等式$\mu * \mathbf{1} = \delta_1$と$\log = \mathbf{1} * \Lambda$の出番が、ついにやってきた。<!--ref:zeta-euler#thm-2-1|定理 2.1-->[定理 2.1](#thm-2-1)<!--/ref-->によってディリクレ畳み込みはディリクレ級数の積そのものに翻訳されるから、これら2本の恒等式をゼータ関数に適用すると、素数冪の階段$\psi(x)$を刻むフォン・マンゴルト関数$\Lambda(n)$が$\zeta(s)$の**対数微分**として姿を現す。

<a id="thm-2-4"></a>
> **定理 2.4（$\zeta(s)$の逆数・対数微分・対数展開）**
> すべての実数$s > 1$に対して、以下に現れる無限級数はいずれも絶対収束し、次の3つの等式が成り立つ：
>
> 1. $\displaystyle \frac{1}{\zeta(s)} = \sum_{n=1}^\infty \frac{\mu(n)}{n^s} = \prod_{p \in \mathcal{P}} \left(1 - \frac{1}{p^s}\right)$。
> 2. **対数微分**（logarithmic derivative）：
>
>    $$
>    -\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}.
>    $$
>
> 3. $\displaystyle \log\zeta(s) = \sum_{n=2}^\infty \frac{\Lambda(n)}{\log n}\cdot\frac{1}{n^s} = \sum_{p \in \mathcal{P}} \sum_{k=1}^\infty \frac{1}{k\,p^{ks}}$。

**証明.** 実数$s > 1$を固定する。

**(1)** すべての$n \in \mathbb{N}$に対して$\lvert \mu(n)\rvert \le 1$であるから、$\sum_{n=1}^\infty \frac{\lvert \mu(n)\rvert}{n^s} \le \sum_{n=1}^\infty \frac{1}{n^s} = \zeta(s) < \infty$となり絶対収束する。<!--ref:zeta-euler#thm-2-1|定理 2.1-->[定理 2.1](#thm-2-1)<!--/ref--> (2)と<!--ref:prime-map#prop-1-1|第1章 命題 1.1-->[第1章 命題 1.1](./ch01-prime-map-and-error.md#prop-1-1)<!--/ref--> (2)（$\mu * \mathbf{1} = \delta_1$）を適用すると、

$$
\left(\sum_{n=1}^\infty \frac{\mu(n)}{n^s}\right)\zeta(s) = \left(\sum_{n=1}^\infty \frac{\mu(n)}{n^s}\right)\left(\sum_{n=1}^\infty \frac{\mathbf{1}(n)}{n^s}\right) = \sum_{n=1}^\infty \frac{(\mu * \mathbf{1})(n)}{n^s} = \sum_{n=1}^\infty \frac{\delta_1(n)}{n^s} = 1
$$

となる。$\zeta(s) > 0$（<!--ref:zeta-euler#cor-2-1|系 2.1-->[系 2.1](#cor-2-1)<!--/ref--> (1)）で割れば第1の等号を得る。また$\mu$は乗法的関数であり、$\mu(p) = -1$、$k \ge 2$で$\mu(p^k) = 0$であるから、<!--ref:zeta-euler#prop-2-1|命題 2.1-->[命題 2.1](#prop-2-1)<!--/ref--> (1)により$\sum_{n=1}^\infty \mu(n)n^{-s} = \prod_{p \in \mathcal{P}} (1 - p^{-s})$が直ちに従う（<!--ref:zeta-euler#thm-2-2|定理 2.2-->[定理 2.2](#thm-2-2)<!--/ref-->の有限積の逆数とも一致する）。

**(2)** フォン・マンゴルト関数は常に$0 \le \Lambda(n) \le \log n$を満たすため、<!--ref:zeta-euler#lem-2-1|補題 {n}.1-->[補題 2.1](#lem-2-1)<!--/ref--> (2)より$\sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}$は絶対収束する。再び<!--ref:zeta-euler#thm-2-1|定理 {n}.1-->[定理 2.1](#thm-2-1)<!--/ref--> (1), (2)と<!--ref:prime-map#thm-1-2|第{n}章 定理 {n}.2-->[第1章 定理 1.2](./ch01-prime-map-and-error.md#thm-1-2)<!--/ref--> (2)（$\mathbf{1} * \Lambda = \log$）を用いれば、

$$
\zeta(s)\sum_{n=1}^\infty \frac{\Lambda(n)}{n^s} = \sum_{n=1}^\infty \frac{(\mathbf{1} * \Lambda)(n)}{n^s} = \sum_{n=1}^\infty \frac{\log n}{n^s} = -\zeta'(s)
$$

となる。両辺を$\zeta(s) > 0$で割ることで$-\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}$が証明された<!--mn:mn-2-8-->。

::: margin mn-2-8 | 別視点 | $-\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}$
(3)の級数$\log\zeta(s) = \sum_{p \in \mathcal{P}}\sum_{k=1}^\infty \frac{1}{k\,p^{ks}}$を素数ごとに項別微分する操作からも、同じ式

$$
\sum_{p\in\mathcal{P}}\sum_{k=1}^\infty \frac{\log p}{p^{ks}} = \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}
$$

が直感的に見えます。

本証明では(2)を畳み込み積公式から、さらに(3)を次の項別微分と$s \to +\infty$の極限比較から厳密に導きました。
:::

**(3)** 関数$L(s) := \sum_{n=2}^\infty \frac{\Lambda(n)}{\log n}\cdot\frac{1}{n^s}\ (s > 1)$を考える。$n \ge 2$で$0 \le \frac{\Lambda(n)}{\log n} \le 1$であるから、級数$L(s)$は$s > 1$で絶対収束し、<!--ref:zeta-euler#thm-2-1|定理 2.1-->[定理 2.1](#thm-2-1)<!--/ref--> (1)によって$(1, \infty)$上で微分可能かつ項別微分できて、

$$
L'(s) = -\sum_{n=2}^\infty \Lambda(n)\frac{\log n}{\log n}\cdot\frac{1}{n^s} = -\sum_{n=1}^\infty \frac{\Lambda(n)}{n^s} = \frac{\zeta'(s)}{\zeta(s)} = \bigl(\log\zeta(s)\bigr)' \qquad (\forall s > 1)
$$

が成り立つ（$\Lambda(1) = 0$であり、$\zeta(s) > 1$より$\log\zeta(s)$は微分可能）。したがって関数$\log\zeta(s) - L(s)$は区間$(1, \infty)$上で導関数が恒等的に$0$であるため、ある定数$C \in \mathbb{R}$に等しい。

この定数$C$を決めるために$s \to +\infty$の極限をとろう。<!--ref:zeta-euler#lem-2-1|補題 {n}.1-->[補題 2.1](#lem-2-1)<!--/ref--> (1)で$N = 2$とおくと、任意の$s \ge 2$に対して

$$
0 \le \zeta(s) - 1 = \sum_{n=2}^\infty \frac{1}{n^s} \le \frac{1}{2^s} + \frac{1}{(s - 1)2^{s-1}} \le \frac{3}{2^s} \xrightarrow{s \to +\infty} 0
$$

が成り立つ。よって$\lim_{s \to +\infty}\log\zeta(s) = \log 1 = 0$である。同様に$0 \le L(s) \le \sum_{n=2}^\infty n^{-s} = \zeta(s) - 1 \xrightarrow{s \to +\infty} 0$であるから、$C = \lim_{s \to +\infty}(\log\zeta(s) - L(s)) = 0$となる。すなわちすべての$s > 1$で$\log\zeta(s) = L(s)$が成り立つ。最後に$L(s)$の非零項は$n = p^k\ (p \in \mathcal{P},\ k \in \mathbb{N})$のみであり、そのときの係数は$\frac{\Lambda(p^k)}{\log(p^k)} = \frac{\log p}{k\log p} = \frac{1}{k}$である。級数が絶対収束するため、素数$p$と指数$k$の順序に組み替えても和の値は変わらず、$\log\zeta(s) = \sum_{p \in \mathcal{P}}\sum_{k=1}^\infty \frac{1}{k\,p^{ks}}$を得る。$\blacksquare$

ここで立ち止まり、なぜ$\zeta(s)$そのもの以上に**対数微分**$-\frac{\zeta'(s)}{\zeta(s)}$が素数論の主役になるのかを2つの側面から見極めておこう。

第1に、数論側では$-\frac{\zeta'(s)}{\zeta(s)}$の係数がそのまま$\Lambda(n)$であり、その部分和こそがチェビシェフの階段関数$\psi(x) = \sum_{n \le x} \Lambda(n)$である。

第2に、解析側では対数微分が**「零点と極の探知機」**として働く。例として$m$次多項式$P(s) = c\prod_{j=1}^m (s - \rho_j)$の対数微分を計算してみよう。積の微分法則より

$$
\frac{P'(s)}{P(s)} = \sum_{j=1}^m \frac{1}{s - \rho_j}
$$

となり、元の関数$P(s)$が$0$になる点（零点）$\rho_j$が、対数微分をとった瞬間に**$\frac{1}{s - \rho_j}$という単純な爆発点（極）**へと姿を変えるのである。<!--ch:residues,explicit-formula-->[第4章](../outline.md#ch-residues)・[第9章](../outline.md#ch-explicit-formula)<!--/ch-->で複素積分を手にすると、この「数論側の素数和$-\frac{\zeta'(s)}{\zeta(s)} = \sum \Lambda(n)n^{-s}$」と「解析側の零点の和$\sum \frac{1}{s - \rho}$」が留数定理を通じて正面衝突し、素数の階段$\psi(x)$を零点たちの波へ分解する**明示公式**が誕生する。

その第1歩として、まずは実変数$s > 1$の舞台で、アーベルの部分和分（<!--ref:prime-map#thm-1-3|第{n}章 定理 {n}.3-->[第1章 定理 1.3](./ch01-prime-map-and-error.md#thm-1-3)<!--/ref-->）を使ってディリクレ級数$\sum a_n n^{-s}$を階段関数$A(x) = \sum_{n \le x} a_n$の積分に直結させよう。

<a id="thm-2-5"></a>
> **定理 2.5（ディリクレ級数の積分表示と$-\zeta'(s)/\zeta(s)$・誤差項の直結）**
> 1. 複素数列$\{a_n\}_{n=1}^\infty$の部分和関数$A(x) := \sum_{1 \le n \le x} a_n$が、ある実数$\sigma \ge 0$に対して
>
>    $$
>    A(x) = O(x^\sigma) \qquad (x \ge 1)
>    $$
>
>    を満たすと仮定する。このとき、**すべての実数$s > \sigma$に対して**ディリクレ級数$\sum_{n=1}^\infty \frac{a_n}{n^s}$と広義積分$\int_1^\infty \frac{A(x)}{x^{s+1}}\,dx$はともに収束し（後者は絶対収束する）、次の積分表示が成り立つ：
>
>    $$
>    \sum_{n=1}^\infty \frac{a_n}{n^s} = \lim_{X \to \infty} \int_{0+}^X x^{-s}\,dA(x) = s \int_1^\infty \frac{A(x)}{x^{s+1}}\,dx \qquad (s > \sigma).
>    $$
>
> 2. とくに$a_n = \Lambda(n)$とおけば$A(x) = \psi(x) = O(x)$であるから、すべての実数$s > 1$に対して
>
>    $$
>    -\frac{\zeta'(s)}{\zeta(s)} = s \int_1^\infty \frac{\psi(x)}{x^{s+1}}\,dx
>    $$
>
>    が成り立つ。さらに主項$x$を引くことで、誤差項$E_\psi(x) = \psi(x) - x$とゼータ関数を直接結ぶ恒等式
>
>    $$
>    -\frac{\zeta'(s)}{\zeta(s)} - \frac{s}{s - 1} = s \int_1^\infty \frac{\psi(x) - x}{x^{s+1}}\,dx \qquad (s > 1)
>    $$
>
>    が得られる。

**証明.** **(1)** 仮定より定数$C > 0$が存在して、すべての$x \ge 1$で$\lvert A(x)\rvert \le C x^\sigma$が成り立つ。$s > \sigma \ge 0$（よって$s > 0$）を固定する。任意の実数$X \ge 1$に対し、$f(x) := x^{-s} \in C^1([1, X])$（$f'(x) = -s x^{-s-1}$）として<!--ref:prime-map#thm-1-3|第1章 定理 1.3-->[第1章 定理 1.3](./ch01-prime-map-and-error.md#thm-1-3)<!--/ref--> (2)（$m_0 = 1$）を適用すると（<!--ref:prime-map#def-1-5|定義 1.5-->[定義 1.5](./ch01-prime-map-and-error.md#def-1-5)<!--/ref-->のスティルチェス積分記法では$A(t)=0\ (t < 1)$より$\sum_{1 \le n \le X} a_n n^{-s} = \int_{0+}^X x^{-s}\,dA(x)$）、

$$
\sum_{1 \le n \le X} \frac{a_n}{n^s} = \frac{A(X)}{X^s} + s \int_1^X \frac{A(x)}{x^{s+1}}\,dx
$$

が得られる。ここで$X \to \infty$のとき、第1項は$s - \sigma > 0$より

$$
\left\lvert \frac{A(X)}{X^s}\right\rvert \le \frac{C}{X^{s - \sigma}} \xrightarrow{X \to \infty} 0
$$

となる。一方、第2項の被積分関数は区分的連続であり、すべての$x \ge 1$で$\left\lvert \frac{A(x)}{x^{s+1}}\right\rvert \le \frac{C}{x^{s - \sigma + 1}}$と抑えられる。任意の$X \ge 1$に対して

$$
\int_1^X \frac{C}{x^{s - \sigma + 1}}\,dx = \frac{C}{s - \sigma}\left(1 - \frac{1}{X^{s - \sigma}}\right) \le \frac{C}{s - \sigma} < \infty
$$

であるから、広義積分$\int_1^\infty \frac{A(x)}{x^{s+1}}\,dx$は絶対収束する<!--mn:mn-2-9-->。したがって右辺全体が$X \to \infty$で$s \int_1^\infty \frac{A(x)}{x^{s+1}}\,dx$に収束するため、とくに$X = N \in \mathbb{N}$ととればディリクレ級数$\sum_{n=1}^\infty \frac{a_n}{n^s}$も同じ値に収束する。

::: margin mn-2-9 | 広義積分の補足 | 広義積分$\int_1^\infty \frac{A(x)}{x^{s+1}}\,dx$は絶対収束する
区分的連続な関数$h(x)$について$\int_1^\infty \lvert h(x)\rvert\,dx < \infty$のとき、$h_\pm(x) = \frac{1}{2}(\lvert h(x)\rvert \pm h(x)) \ge 0$は$0 \le h_\pm(x) \le \lvert h(x)\rvert$を満たすため、$\int_1^X h_\pm(x)\,dx$はともに単調非減少かつ上に有界で収束し、$\int_1^\infty h(x)\,dx$も収束します（複素数値なら実部・虚部ごとに適用します）。

また注意したいのは、定理 2.5 (1)は「$A(x) = O(x^\sigma)$」という**部分和の打ち消し**しか仮定していない点です。そのため$a_n$の絶対収束域よりも左側の領域まで、条件収束するディリクレ級数を延長できる強力な道具になります（後の定理 2.6 や<!--ex:zeta-euler#exr-2-4|問題 {n}.4-->[問題 2.4](../exercises/ex02.md#exr-2-4)<!--/ex-->）。
:::

**(2)** $a_n = \Lambda(n)$とおくと$A(x) = \psi(x)$である。<!--ref:prime-map#thm-1-4|第1章 定理 1.4-->[第1章 定理 1.4](./ch01-prime-map-and-error.md#thm-1-4)<!--/ref-->により$\psi(x) = O(x)$（$\sigma = 1$）が成り立つため、(1)と<!--ref:zeta-euler#thm-2-4|定理 2.4-->[定理 2.4](#thm-2-4)<!--/ref--> (2)から、すべての$s > 1$に対して

$$
-\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s} = s \int_1^\infty \frac{\psi(x)}{x^{s+1}}\,dx
$$

が成り立つ。さらに$s > 1$に対して

$$
s \int_1^\infty \frac{x}{x^{s+1}}\,dx = s \int_1^\infty x^{-s}\,dx = s\left[\frac{x^{1-s}}{1-s}\right]_1^\infty = \frac{s}{s - 1}
$$

を計算し、上の式から辺々を引けば、

$$
-\frac{\zeta'(s)}{\zeta(s)} - \frac{s}{s - 1} = s \int_1^\infty \frac{\psi(x) - x}{x^{s+1}}\,dx \qquad (s > 1)
$$

を得る。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）：メリン変換と「誤差の大きさ＝解析接続できる限界線」
<!--ref:zeta-euler#thm-2-5|定理 2.5-->[定理 2.5](#thm-2-5)<!--/ref-->に現れた積分$\int_0^\infty f(x) x^{s-1}\,dx$（ここでは$x \ge 1$上で$f(x) = \psi(x)$、指数を$-s-1$とした形）は、フィンランドの数学者**ヤルマール・メリン**（Hjalmar Mellin）に因む**メリン変換**（Mellin transform）の基本形であり、<!--ch:mellin-->[第8章](../outline.md#ch-mellin)<!--/ch-->で本格的に導入します。

いま得られた等式

$$
-\frac{\zeta'(s)}{\zeta(s)} - \frac{s}{s - 1} = s \int_1^\infty \frac{\psi(x) - x}{x^{s+1}}\,dx
$$

が物語っている驚くべき事実を味わっておいてください。もしリーマン予想が予測するように誤差が$\psi(x) - x = O_\varepsilon(x^{1/2 + \varepsilon})$に収まっているならば、<!--ref:zeta-euler#thm-2-5|定理 2.5-->[定理 2.5](#thm-2-5)<!--/ref--> (1)により右辺の積分は$s > \frac{1}{2}$の領域までずっと壊れずに収束し続けるはずです。もし仮に$s = \beta_0 > \frac{1}{2}$に$\zeta(s)$の零点があったとしたら、左辺の$-\frac{\zeta'(s)}{\zeta(s)}$はそこで無限大に爆発し、右辺の積分はそれより左側へ伸びることができません。

つまり**「素数の誤差$\psi(x) - x$の成長指数（$\Theta$）」と「ゼータの対数微分が爆発せずにいられる限界（零点の最大実部）」は表裏一体**なのです。この対応を実軸から複素平面の帯へ広げたものが<!--ch:explicit-formula-->[第9章](../outline.md#ch-explicit-formula)<!--/ch-->の明示公式であり、非負の重みづけを使って逆向きに「右辺の片側評価が破れるなら左辺に零点がある」ことを示すのが<!--ch:smoothed-reduction-->[第14章](../outline.md#ch-smoothed-reduction)<!--/ch-->の帰着定理です。
:::

---

<a id="sec-2-5"></a>
## §2.5 実数$s = 1$の壁と複素平面への船出——なぜ虚数が必要なのか

::: prereq
### 命題 1.2（階乗の対数の漸近評価） | <!--ref:prime-map#prop-1-2|第{n}章 §{n}.2 命題 {n}.2-->[第1章 §1.2 命題 1.2](./ch01-prime-map-and-error.md#prop-1-2)<!--/ref-->
すべての$x \ge 2$に対して$\sum_{1 \le n \le x} \log n = x\log x - x + O(\log x)$が成り立つ。

### 命題 1.3・定理 1.4（チェビシェフ関数の相互変換と上下界） | <!--ref:prime-map#prop-1-3|第{n}章 §{n}.3 命題 {n}.3-->[第1章 §1.3 命題 1.3](./ch01-prime-map-and-error.md#prop-1-3)<!--/ref-->
$\pi(x) = \frac{\vartheta(x)}{\log x} + \int_2^x \frac{\vartheta(t)}{t(\log t)^2}\,dt$、$0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x$（<!--ref:prime-map#lem-1-2|補題 {n}.2-->[補題 1.2](./ch01-prime-map-and-error.md#lem-1-2)<!--/ref-->）、および$\psi(x) \asymp x, \pi(x) \asymp \frac{x}{\log x}$。

### 定理 2.4・定理 2.5（$-\zeta'(s)/\zeta(s)$とディリクレ級数の積分表示） | <!--ref:zeta-euler#thm-2-5|第{n}章 §{n}.4 定理 {n}.5-->[第2章 §2.4 定理 2.5](#thm-2-5)<!--/ref-->
$A(x) = O(x^\sigma)$に対する積分表示、および$-\frac{\zeta'(s)}{\zeta(s)} = s\int_1^\infty \frac{\psi(x)}{x^{s+1}}\,dx\ (s > 1)$。
:::

<!--ref:zeta-euler#thm-2-5|定理 2.5-->[定理 2.5](#thm-2-5)<!--/ref-->の最後で、$\psi(x)$から主項$x$を引いたところ左辺から$\frac{s}{s-1}$が現れた。同じ発想を今度は$\zeta(s)$そのもの（$a_n = 1,\ A(x) = \lfloor x\rfloor$）に試してみよう。すると、元の級数$\sum_{n=1}^\infty n^{-s}$が発散してしまう$s = 1$の壁の向こう側（$0 < s < 1$）が、実数だけの計算でもちらりと姿を覗かせる。

<a id="thm-2-6"></a>
> **定理 2.6（$s > 0$への実数延長・$s = 1$の特異点とオイラー・マスケローニ定数$\gamma_{\mathrm{E}}$）**
> 1. すべての実数$s > 1$に対して、
>
>    $$
>    \zeta(s) = \frac{s}{s - 1} - s \int_1^\infty \frac{\{x\}}{x^{s+1}}\,dx
>    $$
>
>    が成り立つ（ただし$\{x\} = x - \lfloor x\rfloor \in [0, 1)$は$x$の小数部分）。さらに右辺の広義積分$I(s) := \int_1^\infty \frac{\{x\}}{x^{s+1}}\,dx$は$s > 1$に限らず**すべての実数$s > 0$**において絶対収束する。そこで、この右辺を用いて$\zeta(s)$を$s \in (0, 1)$へも定義する。
> 2. **オイラー・マスケローニ定数**（Euler–Mascheroni constant）と呼ばれる極限
>
>    $$
>    \gamma_{\mathrm{E}} := \lim_{N \to \infty}\left(\sum_{n=1}^N \frac{1}{n} - \log N\right) = 1 - \int_1^\infty \frac{\{x\}}{x^2}\,dx \in (0, 1)
>    $$
>
>    はオイラーと**ロレンツォ・マスケローニ**（Lorenzo Mascheroni）に因んで名づけられており（数値は約$0.57721\dots$）、$s \to 1$（$s \in (0, \infty) \setminus \{1\}$）のとき
>
>    $$
>    \zeta(s) = \frac{1}{s - 1} + \gamma_{\mathrm{E}} + O\bigl(\lvert s - 1\rvert\bigr)
>    $$
>
>    が成り立つ。
> 3. 開区間$(0, 1)$上のすべての実数$s$に対して$\zeta(s) < 0$が成り立つ。とくに実軸上の区間$(0, 1)$には$\zeta(s)$の零点は1つも存在しない。

**証明.** **(1)** $a_n = 1\ (n \in \mathbb{N})$とおくと$A(x) = \lfloor x\rfloor = O(x)$であるから、<!--ref:zeta-euler#thm-2-5|定理 2.5-->[定理 2.5](#thm-2-5)<!--/ref--> (1)（$\sigma = 1$）より、すべての$s > 1$に対して

$$
\zeta(s) = s \int_1^\infty \frac{\lfloor x\rfloor}{x^{s+1}}\,dx = s \int_1^\infty \frac{x - \{x\}}{x^{s+1}}\,dx = \frac{s}{s - 1} - s \int_1^\infty \frac{\{x\}}{x^{s+1}}\,dx
$$

が成り立つ。ここで任意の$s > 0$に対して、$0 \le \{x\} < 1$より$0 \le \frac{\{x\}}{x^{s+1}} < \frac{1}{x^{s+1}}$であり、

$$
\int_1^X \frac{dx}{x^{s+1}} = \frac{1}{s}\left(1 - \frac{1}{X^s}\right) \le \frac{1}{s} < \infty \qquad (\forall X \ge 1)
$$

となるため、広義積分$I(s) = \int_1^\infty \frac{\{x\}}{x^{s+1}}\,dx$はすべての$s > 0$で（絶対）収束し、$0 \le I(s) \le \frac{1}{s}$を満たす。

**(2)** まず$\gamma_{\mathrm{E}}$の存在を確かめる（<!--ex:prime-map#exr-1-3|第1章 問題 1.3-->[第1章 問題 1.3](../exercises/ex01.md#exr-1-3)<!--/ex-->と同じ計算である）。$N \in \mathbb{N}$に対して$a_n = 1,\ f(x) = \frac{1}{x} \in C^1([1, N])$として<!--ref:prime-map#thm-1-3|第1章 定理 1.3-->[第1章 定理 1.3](./ch01-prime-map-and-error.md#thm-1-3)<!--/ref--> (2)を適用すると、

$$
\sum_{n=1}^N \frac{1}{n} = \frac{\lfloor N\rfloor}{N} + \int_1^N \frac{\lfloor x\rfloor}{x^2}\,dx = 1 + \int_1^N \frac{x - \{x\}}{x^2}\,dx = 1 + \log N - \int_1^N \frac{\{x\}}{x^2}\,dx
$$

となる。$N \to \infty$とすれば右辺は$1 - I(1)$に収束するから、極限$\gamma_{\mathrm{E}} := \lim_{N \to \infty}\left(\sum_{n=1}^N \frac{1}{n} - \log N\right) = 1 - I(1)$が存在する。さらに(1)で$s = 1$とおくと$I(1) \le 1$であり、区間$(1, 2)$上では$\{x\} = x - 1$ゆえ

$$
I(1) > \int_1^2 \frac{x - 1}{x^2}\,dx = \log 2 - \frac{1}{2} > 0, \qquad \int_2^\infty \frac{\{x\}}{x^2}\,dx < \int_2^\infty \frac{dx}{x^2} = \frac{1}{2}, \qquad \int_1^2 \frac{\{x\}}{x^2}\,dx < \frac{1}{2}
$$

が成り立つため、$0 < I(1) < 1$、すなわち$\gamma_{\mathrm{E}} = 1 - I(1) \in (0, 1)$である。

次に$s \in \left[\frac{1}{2}, \frac{3}{2}\right] \setminus \{1\}$をとり、$I(s) - I(1)$の大きさを評価しよう。各固定した$x \ge 1$に対し、関数$u \mapsto x^{-u-1} = e^{-(u+1)\log x}$を$u$に関して$1$と$s$の間で平均値の定理に掛けると、$1$と$s$の間のある$\xi \ge \frac{1}{2}$が存在して

$$
\left\lvert \frac{1}{x^{s+1}} - \frac{1}{x^2}\right\rvert = \lvert s - 1\rvert \frac{\log x}{x^{\xi + 1}} \le \lvert s - 1\rvert \frac{\log x}{x^{3/2}}
$$

が成り立つ。したがって$0 \le \{x\} < 1$と部分積分による評価

$$
\int_1^\infty \frac{\log x}{x^{3/2}}\,dx = \lim_{X \to \infty} \left[-\frac{2\log x + 4}{x^{1/2}}\right]_1^X = 4
$$

を用いれば、$\lvert I(s) - I(1)\rvert \le \lvert s - 1\rvert \int_1^\infty \frac{\log x}{x^{3/2}}\,dx = 4\lvert s - 1\rvert$が得られる。

ここで$\frac{s}{s - 1} = \frac{1}{s - 1} + 1$と書き直して(1)の定義式に代入し、$\gamma_{\mathrm{E}} = 1 - I(1)$を引くと、

$$
\begin{aligned}
\zeta(s) - \frac{1}{s - 1} - \gamma_{\mathrm{E}}
&= \bigl(1 - s I(s)\bigr) - \bigl(1 - I(1)\bigr) \\
&= (1 - s)I(1) - s\bigl(I(s) - I(1)\bigr)
\end{aligned}
$$

となる。$s \in \left[\frac{1}{2}, \frac{3}{2}\right] \setminus \{1\}$に対して$0 < I(1) < 1$かつ$s \le \frac{3}{2}$ゆえ、

$$
\left\lvert \zeta(s) - \frac{1}{s - 1} - \gamma_{\mathrm{E}}\right\rvert \le \lvert s - 1\rvert + \frac{3}{2}\cdot 4\lvert s - 1\rvert = 7\lvert s - 1\rvert = O\bigl(\lvert s - 1\rvert\bigr)
$$

が証明された。

**(3)** $0 < s < 1$とする。このとき$s - 1 < 0$かつ$s > 0$であるから第1項$\frac{s}{s-1}$は厳密に負である。一方、区間$(1, 2)$上で$\{x\} = x - 1 > 0$であるため$I(s) \ge \int_1^2 \frac{x-1}{x^{s+1}}\,dx > 0$であり、したがって$s I(s) > 0$である。ゆえに$\zeta(s) = \frac{s}{s-1} - s I(s) < 0$となる。$\blacksquare$

<a id="fig-02-02"></a>
::: figure fig-02-02 対話型図解 2.2：$\zeta(s) - \frac{1}{s-1}$の滑らかな接続と区間$(0, 1)$での負値（未実装）
実軸$s \in (0, 3)$上で$\zeta(s)$、$\frac{1}{s-1}$、および差$\zeta(s) - \frac{1}{s-1}$のグラフを並べて表示し、$s = 1$での発散を差し引くと$(0, \infty)$全体で滑らかに繋がり高さが$\gamma_{\mathrm{E}} \approx 0.5772$になること、また$(0, 1)$上で$\zeta(s) < 0$が保たれることを観察する図解（未実装）。
:::

実数$s \to 1+$での挙動がこれほど精密に分かった今、<!--ref:prime-map#col-01-01|第1章の章末余白コラム-->[第1章の章末余白コラム](./ch01-prime-map-and-error.md#col-01-01)<!--/ref-->で予告したチェビシェフの1848年の第1論文（[`[Che1850]`](../references/bibliography.md#bib-che1850)）の美しい定理を、手持ちの道具だけで完璧に証明することができる。

<a id="prop-2-2"></a>
> **命題 2.2（チェビシェフの1848年アーベル型定理——極限が存在するなら$1$以外にない）**
> 1. $s \to 1+$のとき、
>
>    $$
>    -\zeta'(s) = \frac{1}{(s - 1)^2} + O(1), \qquad \lim_{s \to 1+}(s - 1)\left(-\frac{\zeta'(s)}{\zeta(s)}\right) = 1
>    $$
>
>    が成り立つ。
> 2. 無条件に次の不等式が成り立つ（[`[Che1850]`](../references/bibliography.md#bib-che1850)）：
>
>    $$
>    \liminf_{x \to \infty} \frac{\psi(x)}{x} \le 1 \le \limsup_{x \to \infty} \frac{\psi(x)}{x}, \qquad \liminf_{x \to \infty} \frac{\pi(x)}{x / \log x} \le 1 \le \limsup_{x \to \infty} \frac{\pi(x)}{x / \log x}.
>    $$
>
>    とくに、もし比$\frac{\pi(x)}{x / \log x}$（または$\frac{\psi(x)}{x}$）が$x \to \infty$で極限を持つならば、その極限値は必ず$1$である。

**証明.** **(1)** <!--ref:zeta-euler#thm-2-1|定理 2.1-->[定理 2.1](#thm-2-1)<!--/ref--> (1)より、すべての$s > 1$に対して$-\zeta'(s) = \sum_{n=1}^\infty \frac{\log n}{n^s}$である。係数$a_n = \log n$の部分和を$L_1(x) := \sum_{1 \le n \le x} \log n$とおくと、<!--ref:prime-map#prop-1-2|第1章 命題 1.2-->[第1章 命題 1.2](./ch01-prime-map-and-error.md#prop-1-2)<!--/ref-->によりすべての$x \ge 1$で

$$
L_1(x) = x\log x - x + R(x), \qquad \lvert R(x)\rvert \le C_0 \log(x + 1)
$$

を満たす定数$C_0 > 0$が存在する（$1 \le x < 2$では$L_1(x) = 0$なので有限区間上で抑えられる）。とくに$L_1(x) = O(x^{3/2})$（任意の$\sigma > 1$で$O(x^\sigma)$）ゆえ、$s > 1$に<!--ref:zeta-euler#thm-2-5|定理 2.5-->[定理 2.5](#thm-2-5)<!--/ref--> (1)を適用して

$$
-\zeta'(s) = s \int_1^\infty \frac{x\log x - x + R(x)}{x^{s+1}}\,dx = s\int_1^\infty \frac{\log x}{x^s}\,dx - s\int_1^\infty \frac{dx}{x^s} + s\int_1^\infty \frac{R(x)}{x^{s+1}}\,dx
$$

を得る。ここで部分積分（$\bigl(\frac{x^{1-s}}{1-s}\bigr)' = x^{-s}$）により

$$
\int_1^\infty \frac{\log x}{x^s}\,dx = \lim_{X \to \infty}\left[\frac{\log x}{(1 - s)x^{s-1}}\right]_1^X - \frac{1}{1 - s}\int_1^\infty \frac{dx}{x^s} = \frac{1}{(s - 1)^2}
$$

が成り立つから、最初の2項の和は

$$
\frac{s}{(s - 1)^2} - \frac{s}{s - 1} = \frac{s - s(s - 1)}{(s - 1)^2} = \frac{2s - s^2}{(s - 1)^2} = \frac{1 - (s - 1)^2}{(s - 1)^2} = \frac{1}{(s - 1)^2} - 1
$$

となる。また$1 < s \le 2$では、第3項は$\left\lvert s\int_1^\infty \frac{R(x)}{x^{s+1}}\,dx\right\rvert \le 2 C_0 \int_1^\infty \frac{\log(x+1)}{x^2}\,dx < \infty$と$s$に依らない定数で抑えられるため、$s \to 1+$で$-\zeta'(s) = \frac{1}{(s-1)^2} + O(1)$が示された。これと<!--ref:zeta-euler#thm-2-6|定理 2.6-->[定理 2.6](#thm-2-6)<!--/ref--> (2)の$(s - 1)\zeta(s) = 1 + \gamma_{\mathrm{E}}(s - 1) + O\bigl((s - 1)^2\bigr) \xrightarrow{s \to 1+} 1$を合わせれば、

$$
\lim_{s \to 1+}(s - 1)\left(-\frac{\zeta'(s)}{\zeta(s)}\right) = \lim_{s \to 1+} \frac{(s - 1)^2\bigl(-\zeta'(s)\bigr)}{(s - 1)\zeta(s)} = \frac{1}{1} = 1
$$

を得る。

**(2)** 上極限と下極限の記号は<!--ref:prime-map#def-1-4|第{n}章 §{n}.2 定義 {n}.4-->[第1章 §1.2 定義 1.4](./ch01-prime-map-and-error.md#def-1-4)<!--/ref-->の規約に従う。まず$\alpha := \limsup_{x \to \infty} \frac{\psi(x)}{x}$とおき（<!--ref:prime-map#thm-1-4|第1章 定理 1.4-->[第1章 定理 1.4](./ch01-prime-map-and-error.md#thm-1-4)<!--/ref-->より$\alpha$は有限の正数である）、任意の$M > \alpha$をとる。するとある$X_0 \ge 1$が存在して、すべての$x \ge X_0$に対して$\psi(x) \le Mx$が成り立つ。<!--ref:zeta-euler#thm-2-5|定理 2.5-->[定理 2.5](#thm-2-5)<!--/ref--> (2)の積分を$[1, X_0]$と$[X_0, \infty)$に分割し、両辺に$s - 1 > 0$を掛けると、

$$
\begin{aligned}
(s - 1)\left(-\frac{\zeta'(s)}{\zeta(s)}\right)
&= s(s - 1)\int_1^{X_0} \frac{\psi(x)}{x^{s+1}}\,dx + s(s - 1)\int_{X_0}^\infty \frac{\psi(x)}{x^{s+1}}\,dx \\
&\le s(s - 1)\int_1^{X_0} \psi(x)\,dx + M s(s - 1)\int_{X_0}^\infty \frac{dx}{x^s} \\
&= s(s - 1)\int_1^{X_0} \psi(x)\,dx + M s X_0^{1-s}
\end{aligned}
$$

となる。ここで$s \to 1+$の極限をとると、左辺は(1)より$1$に収束し、右辺第1項は$0$、第2項は$M$に収束するから$1 \le M$を得る。$M > \alpha$は任意であるため$1 \le \alpha = \limsup_{x \to \infty}\frac{\psi(x)}{x}$である。全く同様に、$\beta := \liminf_{x \to \infty}\frac{\psi(x)}{x}$に対して任意の$m < \beta$（$m > 0$）をとれば、ある$X_1 \ge 1$以上で$\psi(x) \ge mx$となるから

$$
(s - 1)\left(-\frac{\zeta'(s)}{\zeta(s)}\right) \ge m s(s - 1)\int_{X_1}^\infty \frac{dx}{x^s} = m s X_1^{1-s} \xrightarrow{s \to 1+} m
$$

となり、$1 \ge m$、ゆえに$\liminf_{x \to \infty}\frac{\psi(x)}{x} \le 1$を得る。

最後に$\frac{\pi(x)}{x / \log x}$への翻訳を確かめよう。<!--ref:prime-map#prop-1-3|第1章 命題 1.3-->[第1章 命題 1.3](./ch01-prime-map-and-error.md#prop-1-3)<!--/ref--> (1)の第1式より、$x \ge 2$で

$$
\frac{\pi(x)}{x / \log x} - \frac{\vartheta(x)}{x} = \frac{1}{x}\int_2^x \frac{\pi(t)}{t}\,dt
$$

である。<!--ref:prime-map#thm-1-4|第{n}章 定理 {n}.4-->[第1章 定理 1.4](./ch01-prime-map-and-error.md#thm-1-4)<!--/ref-->よりすべての$t \ge 2$で$\pi(t) \ll \frac{t}{\log t}$であるから、<!--ref:prime-map#prop-1-3|第{n}章 命題 {n}.3-->[第1章 命題 1.3](./ch01-prime-map-and-error.md#prop-1-3)<!--/ref--> (2)の証明と全く同じく積分を$[2, \sqrt{x}]$と$[\sqrt{x}, x]$に分けることで$\frac{1}{x}\int_2^x \frac{\pi(t)}{t}\,dt = O\left(\frac{1}{\log x}\right)$を得る。また<!--ref:prime-map#lem-1-2|第{n}章 補題 {n}.2-->[第1章 補題 1.2](./ch01-prime-map-and-error.md#lem-1-2)<!--/ref--> (2)より$\frac{\psi(x) - \vartheta(x)}{x} \le \frac{\log x}{\sqrt{x}} = O\left(\frac{1}{\log x}\right)$である。よって$\lim_{x\to\infty}\left(\frac{\psi(x)}{x} - \frac{\pi(x)}{x/\log x}\right) = 0$が成り立ち、$\frac{\pi(x)}{x/\log x}$の上極限と下極限は$\frac{\psi(x)}{x}$のそれらに一致する。$\blacksquare$

ここまで来て、私たちはついに**実数の世界だけで登れる頂の縁**に立った。これ以上先へ進むには、なぜ実軸$s \in \mathbb{R}$だけでは壁を越えられないのかをはっきりと理解する必要がある。実軸上の解析には、次の**2つの決定的な限界**がある。

1. **「揺らぎ（波）」を聴き取れない壁**

   <!--ref:zeta-euler#prop-2-2|命題 2.2-->[命題 2.2](#prop-2-2)<!--/ref-->が示したのは「$\psi(x)/x$が極限を持つならば$1$に限る」という片道（アーベル型）の制約にすぎず、$\psi(x)/x$がいつまでも上下に振動し続けて収束しない可能性を排除できない。その理由は、実数$s$に対する重み$n^{-s}$や積分核$x^{-s-1}$がすべて正の単調減少関数だからである。正の単調な重みで平均をとってしまうと、素数の階段が持つ細かい増減の「周波数」はすべて塗り潰され、逆変換によって$\psi(x)$の揺らぎを取り出す手がかりが失われてしまう。
2. **通行止めの壁$s = 1$と「延長の一意性」の欠如**

   <!--ref:zeta-euler#thm-2-6|定理 2.6-->[定理 2.6](#thm-2-6)<!--/ref-->では巧みな引き算によって$s \in (0, 1)$へ式を伸ばすことができたが、1次元の実数直線の上では、点$s = 1$の無限大の壁が道を左右に完全に分断している。さらに重大なことに、実関数の世界には「$s \ge 1$では恒等的に$0$でありながら、$s < 1$の側では滑らかに$0$以外の値をとる$C^\infty$級関数」<!--mn:mn-2-10-->がいくらでも存在する。したがって実軸上の関数としては、「$s > 1$の$\zeta(s)$を滑らかに延長した別の関数」を無数に作れてしまい、延長先の形に必然性がない。

::: margin mn-2-10 | 実解析との対比 | $s < 1$の側では滑らかに$0$以外の値をとる$C^\infty$級関数
たとえば$s < 1$で$e^{-1/(1-s)^2}$、$s \ge 1$で$0$と定義した実関数は、実数全体で何度でも微分可能（$C^\infty$級）でありながら、$s \ge 1$側を少しも変えずに$s < 1$側だけを好きなだけ書き換えてしまいます。

ところが複素解析（<!--ch:holomorphic-->[第3章](../outline.md#ch-holomorphic)<!--/ch-->）に進むと、たった1回複素微分可能（正則）であることを課すだけで、このような勝手な貼り合わせは一切不可能になります。
:::

しかし、変数$s$を実軸から**複素数$s = \sigma + it\ (\sigma, t \in \mathbb{R})$の2次元平面**へ解き放った瞬間、これら2つの壁は同時に崩れ去る。

- **壁を迂回し、延長先をただ1通りに縛る（<!--ch:holomorphic..continuation-->[第3章](../outline.md#ch-holomorphic)〜[第5章](../outline.md#ch-continuation)<!--/ch-->）**

  2次元の複素平面では、$s = 1$は道を塞ぐ壁ではなく「ぐるりと回り込んで反対側へ渡れるたった1つの点」に変わる。しかも複素微分可能な関数（正則関数）には、少しの領域で値が決まれば延長先の形がただ1通りにしか決まらないという驚異の剛性（**一致の定理**）が備わっている。この力によって、$\zeta(s)$は$s = 1$以外の全複素平面へ一意的に伸びていき、その先に隠れていた**完璧な鏡像対称性（関数等式）**が姿を現す。
- **波を取り出し、零点の正体を暴く（<!--ch:zeros..riemann-1859-->[第6章](../outline.md#ch-zeros)〜[第10章](../outline.md#ch-riemann-1859)<!--/ch-->）**

  $s = \sigma + it$に対して$n^{-s}$を計算すると、

  $$
  n^{-s} = n^{-\sigma - it} = n^{-\sigma} e^{-it\log n} = n^{-\sigma}\bigl(\cos(t\log n) - i\sin(t\log n)\bigr)
  $$

  のように虚部$t$が**対数軸上の回転（波）**を生み出す。この波の重みがついたことで、初めて$\psi(x)$の階段から固有振動のスペクトルを切り出せるようになるのである。そして<!--ref:zeta-euler#thm-2-6|定理 2.6-->[定理 2.6](#thm-2-6)<!--/ref--> (3)で確かめた「実軸の$(0, 1)$には$\zeta(s)$の零点が1つもない」という事実は、素数の秘密を握る非自明零点たちがすべて**実軸から離れた虚数の海**に浮かんでいることを、すでに静かに予告している。

さあ、第I部の準備は整った。<!--ch:holomorphic-->[第3章](../outline.md#ch-holomorphic)<!--/ch-->から始まる第II部では、この旅に欠かせない複素解析という船を自分たちの手で一から組み上げ、虚数の次元へと漕ぎ出していこう。

---

<a id="sec-2-6"></a>
## §2.6 演習問題

本章で確立したディリクレ級数の積と微分、オイラー積、バーゼル問題$\zeta(2) = \frac{\pi^2}{6}$、および積分表示による実数延長を自分の手で確かめ定着させるため、5つの演習問題（<!--ex:zeta-euler#exr-2-1|問題 {n}.1-->[問題 2.1](../exercises/ex02.md#exr-2-1)<!--/ex-->〜<!--ex:zeta-euler#exr-2-5|問題 {n}.5-->[問題 2.5](../exercises/ex02.md#exr-2-5)<!--/ex-->）を用意した。

<!--ex:zeta-euler#exr-2-1|問題 {n}.1-->[問題 2.1](../exercises/ex02.md#exr-2-1)<!--/ex-->では約数個数関数・約数和関数・トーシェント関数など基本的な数論的関数のディリクレ級数を$\zeta(s)$で表し、<!--ex:zeta-euler#exr-2-2|問題 {n}.2-->[問題 2.2](../exercises/ex02.md#exr-2-2)<!--/ex-->では<!--ref:zeta-euler#thm-2-3|定理 2.3-->[定理 2.3](#thm-2-3)<!--/ref-->の手法をもう一段進めて$\zeta(4) = \frac{\pi^4}{90}$を初等証明する。<!--ex:zeta-euler#exr-2-3|問題 {n}.3-->[問題 2.3](../exercises/ex02.md#exr-2-3)<!--/ex-->と<!--ex:zeta-euler#exr-2-5|問題 {n}.5-->[問題 2.5](../exercises/ex02.md#exr-2-5)<!--/ex-->は$\zeta(2) = \frac{\pi^2}{6}$が「2数が互いに素である確率」や「無平方数の割合」という整数の風景を支配する様子を体験する問題であり、<!--ex:zeta-euler#exr-2-4|問題 {n}.4-->[問題 2.4](../exercises/ex02.md#exr-2-4)<!--/ex-->では交代級数を用いて$(0, 1)$への延長を別の角度から検証する。

---

<a id="col-02-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――オイラーがバーゼル問題と「篩」の計算からオイラー積を掴んだ1730年代の発見劇
#### 1. メンゴリの挑戦状とベルヌーイ一族を悩ませた「バーゼル問題」（1650–1735年）

平方数の逆数の和$1 + \frac{1}{4} + \frac{1}{9} + \frac{1}{16} + \cdots$の正確な値を求めよ、という問題は、1650年にイタリアの数学者**ピエトロ・メンゴリ**（Pietro Mengoli）によって初めて提起された。17世紀後半になると、スイスのバーゼルにいた**ヤコブ・ベルヌーイ**（Jakob Bernoulli）が「この和が$2$未満で収束すること」を不等式で厳密に示したものの、正確な値には届かず、1689年の論文に「もし誰かがこの問題に解答を見出して教えてくれたなら、深く感謝するだろう」と書き残した。

この計算が難しかった最大の理由は、収束の極端な遅さにある。<!--ref:zeta-euler#lem-2-1|補題 2.1-->[補題 2.1](#lem-2-1)<!--/ref--> (1)で確かめた通り、第$N$項までの誤差はおおよそ$\frac{1}{N}$である。したがって小数点以下6桁の精度を得るだけでも$100$万項以上を足し合わせなければならず、手計算で真の値を覗き見ること自体が至難の業だったのである。

#### 2. 1735年、$\frac{\sin x}{x}$を「無限次の多項式」とみなしたオイラーの飛躍

この壁を打ち破ったのは、スイスのバーゼルで生まれヤコブの弟の指導を受けた若きオイラーだった。サンクトペテルブルク帝国科学アカデミーに赴任していた28歳のオイラーは、まず級数変換の工夫によって$\sum_{n=1}^\infty n^{-2} \approx 1.644934\dots$という高精度の近似値を算出し、続いて1735年12月5日のアカデミー発表論文（[`[Eul1735]`](../references/bibliography.md#bib-eul1735)）において、まったく異次元の飛躍を見せる。

オイラーが注目したのは、$n$次多項式$P(x) = 1 + a_1 x + a_2 x^2 + \cdots + a_n x^n$が根$r_1, \dots, r_n \ne 0$を持つときの因数分解

$$
P(x) = \left(1 - \frac{x}{r_1}\right)\left(1 - \frac{x}{r_2}\right)\cdots\left(1 - \frac{x}{r_n}\right)
$$

における1次の係数関係$-a_1 = \sum_{k=1}^n \frac{1}{r_k}$である。ここでオイラーは、べき級数

$$
\frac{\sin x}{x} = 1 - \frac{x^2}{3!} + \frac{x^4}{5!} - \cdots
$$

を「無限次の多項式」とみなした。$\frac{\sin x}{x} = 0$の根は$x = \pm \pi, \pm 2\pi, \pm 3\pi, \dots$のすべてであるから、有限次多項式の類推をそのまま適用すると

$$
\frac{\sin x}{x} = \prod_{n=1}^\infty \left(1 - \frac{x}{n\pi}\right)\left(1 + \frac{x}{n\pi}\right) = \prod_{n=1}^\infty \left(1 - \frac{x^2}{n^2\pi^2}\right)
$$

と書けるはずだと考えたのである。この右辺を形式的に展開して$x^2$の係数を左辺の$-\frac{1}{6}$と比べると、

$$
-\frac{1}{6} = -\sum_{n=1}^\infty \frac{1}{n^2\pi^2} \implies \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}
$$

が一瞬で現れる。当時、**ダニエル・ベルヌーイ**（Daniel Bernoulli）や**ニコラウス1世・ベルヌーイ**（Nikolaus I Bernoulli）らは「$\sin x$には$e^x$のような零点を持たない因子が掛かっている可能性や、複素数の根がないことをどう保証するのか」と鋭く疑問を呈した。実際、1735年の段階の論法にはまだ論理の飛躍が残っており、オイラー自身ものちに別証明によってその穴を完全に埋めている。本書の§2.3では、この歴史的ギャップを踏まえたうえで有限次多項式$P_m(X)$だけを用いる完全な初等証明を与え、オイラーの無限積$\frac{\sin\pi z}{\pi z} = \prod_{n=1}^\infty (1 - z^2/n^2)$そのものは<!--ch:residues-->[第4章](../outline.md#ch-residues)<!--/ch-->で複素解析の主役として厳密に証明する。

#### 3. 1737年、級数に「エラトステネスの篩」を掛ける——オイラー積の誕生

バーゼル問題を解決してからわずか1年半後の1737年4月25日、オイラーはアカデミーでの発表論文（[`[Eul1737]`](../references/bibliography.md#bib-eul1737)）において、さらに数論の歴史を変える発見を報告した。現代の教科書では「右辺の$\prod_p (1 - p^{-s})^{-1}$を展開して左辺の$\sum n^{-s}$を導く」と説明されることが多いが、オイラー自身の思考はその逆向きであり、**左辺の和からスタートして無限級数に篩を掛ける計算**——すなわち古代ギリシアの**エラトステネス**（Eratosthenes）の篩の解析版——だった。

すなわち、まず$S = 1 + \frac{1}{2^s} + \frac{1}{3^s} + \frac{1}{4^s} + \frac{1}{5^s} + \frac{1}{6^s} + \cdots$とおき、両辺に$\frac{1}{2^s}$を掛けて元の式から引く：

$$
\left(1 - \frac{1}{2^s}\right)S = 1 + \frac{1}{3^s} + \frac{1}{5^s} + \frac{1}{7^s} + \frac{1}{9^s} + \frac{1}{11^s} + \cdots.
$$

すると、すべての偶数（$2$の倍数）が一掃される。次にこの新しい級数に$\frac{1}{3^s}$を掛けて引くことで$3$の倍数をすべて消し去り、

$$
\left(1 - \frac{1}{3^s}\right)\left(1 - \frac{1}{2^s}\right)S = 1 + \frac{1}{5^s} + \frac{1}{7^s} + \frac{1}{11^s} + \frac{1}{13^s} + \cdots
$$

を得る。さらに$5$の倍数、$7$の倍数、……とすべての素数について次々と篩い落としていくと、右辺にはただ$1$だけが残る。したがって

$$
\left(\prod_{p \in \mathcal{P}} \left(1 - \frac{1}{p^s}\right)\right) S = 1 \implies S = \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}}
$$

というオイラー積に到達したのである。オイラーは同じ論文の中でこの積を$s = 1$（あるいは$s \to 1+$）へ近づけ、調和級数$\sum \frac{1}{n}$の発散から素数逆数和$\sum_p \frac{1}{p}$の発散（しかも$\log\log\infty$のように極めてゆっくり発散すること）をも見抜いた。離散的な整数論が連続的な解析学と結ばれた、解析的整数論のまさに誕生の瞬間であった。
:::
