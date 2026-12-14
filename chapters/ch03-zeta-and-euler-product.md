# 第<!--chnum:zeta-euler-->3<!--/chnum-->章 ゼータ関数の誕生とオイラー積——なぜこの関数が数学の「ロゼッタ・ストーン」なのか

<!--ch:arithmetic-abel..prime-map-->[第1章](./ch01-arithmetic-and-abel-summation.md)〜[第2章](./ch02-chebyshev-and-prime-error.md)<!--/ch-->では、算術の基本定理を$\log = \mathbf{1} * \Lambda$という約数和の等式へ翻訳し、アーベルの部分和分と中心二項係数によってチェビシェフの不等式$\frac{\log 2}{4}x \le \psi(x) \le (4\log 2 + 2)x$およびメルテンスの素数逆数和の発散を初等的に証明した。しかし同時に、ここまでに用いた$n!$の素因数分解や素数個別の初等評価だけでは、越えがたい限界があることも見えてきた。$\psi(x)/x$の係数を$1$に確定すること（素数定理）はおろか、その平均からの誤差$\psi(x) - x$がどの程度の大きさで振動するのかという真の問いには、まだ一歩も踏み込めていない。

なぜ素数の問題はこのように手強いのだろうか。<!--ch:preface-->[序文](./ch00-preface.md)<!--/ch-->のユークリッドの証明を振り返ると、その根源は**「足し算（自然数の並び）」と「掛け算（素因数分解）」の断絶**にあった。自然数は$+1$を足すことで順番に作られるが、$p_1\cdots p_k$という掛け算の塊にたった$+1$しただけで、素因数の構造は根こそぎリセットされてしまう。

この断絶に初めて橋を架けたのが、18世紀の数学者レオンハルト・オイラーである。通常の解析学でおなじみのべき級数$\sum_{n=1}^\infty a_n x^n$は、$x^m \cdot x^n = x^{m+n}$と「指数の足し算」を作るため、整数の掛け算とは噛み合わない。ところがオイラーは、$x^n$の代わりに**$n^{-s} = \frac{1}{n^s}$**という重みを並べる発想に辿り着いた。すると

$$
\frac{1}{m^s}\cdot\frac{1}{n^s} = \frac{1}{(mn)^s}
$$

となり、**「関数どうしの掛け算」がそのまま「自然数の掛け算」へと翻訳される**。この仕掛けのもとでは、整数論の根幹である算術の基本定理が、実数$s > 1$に対してすべての自然数の和とすべての素数の積を結ぶ1本の等号——**オイラー積**

$$
\sum_{n=1}^\infty \frac{1}{n^s} = \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}} \qquad (s > 1)
$$

へと化ける。左辺は「連続的な実変数$s > 1$を持つ解析学の無限和」、右辺は「離散的な素数だけからなる無限積」である。さらに$s = 2$を代入すると、**素数だけの無限積から円周率$\pi$を含む定数$\frac{\pi^2}{6}$が湧き出してくる**。ゼータ関数は単なる素数数え上げの道具ではなく、異なる言葉で書かれた離散と連続の2つの世界を解読する数学の**ロゼッタ・ストーン**なのである。

本章ではまず実変数$s > 1$の範囲にとどまり、複素解析やルベーグ積分を一切仮定せず、大学初年次の微分積分学だけで以下の4つのステップを厳密に踏破する。第1にゼータ級数の収束と一様収束・項別微積分を整え（§3.1）、第2にディリクレ級数の$C^\infty$性と畳み込み積公式を確立し（§3.2）、第3にオイラー積と乗法的関数の理論を証明し（§3.3）、第4にバーゼル問題$\zeta(2) = \frac{\pi^2}{6}$を初等的に完全証明して離散と連続の奇跡を味わう（§3.4）。続く<!--ch:zeta-wall-->[第4章](./ch04-log-derivative-and-real-wall.md)<!--/ch-->で、いよいよこの$\zeta(s)$と素数階段$\psi(x)$を対数微分によって直結しよう。

---

<a id="sec-3-1"></a>
## §3.1 ゼータ級数の収束と一様収束——無限和の極限と微積分を交換するために

::: prereq
### 定義 1.2（数論的関数） | <!--ref:arithmetic-abel#def-1-2|第{n}章 §{n}.2 定義 {n}.2-->[第1章 §1.2 定義 1.2](./ch01-arithmetic-and-abel-summation.md#def-1-2)<!--/ref-->
自然数全体$\mathbb{N}$から$\mathbb{C}$への写像$f\colon \mathbb{N} \to \mathbb{C}$、および単位関数$\delta_1$、定数関数$\mathbf{1}$、メビウス関数$\mu$、フォン・マンゴルト関数$\Lambda$の定義。

### 定義 1.3（ディリクレ畳み込み） | <!--ref:arithmetic-abel#def-1-3|第{n}章 §{n}.2 定義 {n}.3-->[第1章 §1.2 定義 1.3](./ch01-arithmetic-and-abel-summation.md#def-1-3)<!--/ref-->
2つの数論的関数$f, g$のディリクレ畳み込み$(f * g)(n) := \sum_{d \mid n} f(d)g(n/d)$。

### 定義 1.4（漸近記号） | <!--ref:arithmetic-abel#def-1-4|第{n}章 §{n}.3 定義 {n}.4-->[第1章 §1.3 定義 1.4](./ch01-arithmetic-and-abel-summation.md#def-1-4)<!--/ref-->
$O(\cdot)$、$\ll$、および添字なしの暗黙定数が絶対定数である規約。
:::

数論的関数$f\colon \mathbb{N} \to \mathbb{C}$の情報を解析学の舞台へ載せるための標準的な「生成関数」が、ディリクレに名を因む次の無限級数である。

<a id="def-3-1"></a>
> **定義 3.1（ディリクレ級数と実変数のゼータ関数）**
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
> と定め、これを（実変数上の）**リーマンゼータ関数**<!--mn:mn-3-1-->（Riemann zeta function）という。
>
> ::: margin mn-3-1 | 名称と範囲の補足 | リーマンゼータ関数
> この級数自体は18世紀のオイラーによって深く研究されましたが、変数$s$を複素数へ拡張して零点と素数の関係を確立した1859年のリーマン論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）に敬意を表し、記号$\zeta(s)$とともにリーマンゼータ関数と呼ばれます。
>
> まずは本章で実変数$s > 1$上の性質を完全に固め、<!--ch:continuation-->[第11章](../outline.md#ch-continuation)<!--/ch-->で複素平面全域$\mathbb{C} \setminus \{1\}$へ延長します。
> :::

定義に「実数$s > 1$に対して」と断った根拠を、まず微積分の面積比較だけで厳密に確かめておこう。あわせて、後に$\zeta(s)$を何度も微分するときに必要になる$(\log n)^k n^{-s}$の収束も同時に証明する。

<a id="lem-3-1"></a>
> **補題 3.1（積分比較によるゼータ級数の収束判定と尾部評価）**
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
>    が成り立つ（ただし$k = 0$のときは$0^0 := 1$と規約し、左辺は$1$、右辺は$n^\delta$と解釈する）。したがって任意の$\sigma_0 > 1$と$k \in \mathbb{Z}_{\ge 0}$に対して、無限級数$\sum_{n=1}^\infty \frac{(\log n)^k}{n^{\sigma_0}}$は収束する。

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
\begin{aligned}
\sum_{n=N+1}^M \frac{1}{n^s}
&\le \int_N^M \frac{dt}{t^s} = \left[\frac{t^{1-s}}{1-s}\right]_N^M \\
&= \frac{1}{s-1}\left(\frac{1}{N^{s-1}} - \frac{1}{M^{s-1}}\right) < \frac{1}{(s-1)N^{s-1}}
\end{aligned}
$$

を得る。これに初項$N^{-s}$を加えた部分和$\sum_{n=N}^M n^{-s}$は$M$に関して単調非減少かつ上に有界であるため、$M \to \infty$で有限値へ収束する。さらに$M \to \infty$では$M^{1-s} \to 0$（$s > 1$）であるから、上の2つの不等式の極限をとることで

$$
\frac{1}{(s - 1)N^{s-1}} = \int_N^\infty \frac{dt}{t^s} \le \sum_{n=N}^\infty \frac{1}{n^s} \le \frac{1}{N^s} + \frac{1}{(s - 1)N^{s-1}}
$$

が証明された。$N = 1$とおけば$\frac{1}{s-1} \le \zeta(s) \le 1 + \frac{1}{s-1} = \frac{s}{s-1}$を得る。

一方$s \le 1$のときは、すべての$n \in \mathbb{N}$に対して$n^{-s} \ge n^{-1}$であり、各$[n, n+1]$上で$t^{-1} \le n^{-1}$が成り立つから、任意の$M \in \mathbb{N}$について

$$
\begin{aligned}
\sum_{n=1}^M \frac{1}{n^s}
&\ge \sum_{n=1}^M \frac{1}{n} \ge \sum_{n=1}^M \int_n^{n+1} \frac{dt}{t} \\
&= \int_1^{M+1} \frac{dt}{t} = \log(M + 1) \xrightarrow{M \to \infty} +\infty
\end{aligned}
$$

となり、級数は発散する。

**(2)** $k = 0$のときは規約$0^0 := 1$のもとで左辺は$1$、右辺は$n^\delta$となり、$n \ge 1$かつ$\delta > 0$より$1 \le n^\delta$が成り立つ。また$k = 0$での級数は$\sum_{n=1}^\infty \frac{1}{n^{\sigma_0}} = \zeta(\sigma_0)$であり、(1)より$\sigma_0 > 1$で収束する。次に$k \ge 1$とする。<!--ref:prime-map#thm-2-2|第{n}章 §{n}.2 定理 {n}.2-->[第2章 §2.2 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->の証明でも確かめた通り、$h(u) := u - \log u$は$h(1) = 1 > 0$かつ$h'(u) = 1 - \frac{1}{u} \ge 0\ (u \ge 1)$を満たすため、すべての$u \ge 1$で$\log u < u$が成り立つ。$n \in \mathbb{N}$と$\delta > 0$に対し$u = n^{\delta / k} \ge 1$を代入すると、

$$
\frac{\delta}{k}\log n = \log\bigl(n^{\delta/k}\bigr) < n^{\delta/k} \implies \log n < \frac{k}{\delta} n^{\delta/k}
$$

を得る。両辺とも非負なので$k$乗すれば$(\log n)^k \le \left(\frac{k}{\delta}\right)^k n^\delta$となる。ここで$\sigma_0 > 1$に対し$\delta := \frac{\sigma_0 - 1}{2} > 0$とおくと$\sigma_0 - \delta = \frac{\sigma_0 + 1}{2} > 1$であるから、(1)より

$$
\begin{aligned}
\sum_{n=1}^\infty \frac{(\log n)^k}{n^{\sigma_0}}
&\le \left(\frac{k}{\delta}\right)^k \sum_{n=1}^\infty \frac{1}{n^{\sigma_0 - \delta}} \\
&= \left(\frac{k}{\delta}\right)^k \zeta\left(\frac{\sigma_0 + 1}{2}\right) < \infty
\end{aligned}
$$

となり、級数は収束する。$\blacksquare$

次に、ディリクレ級数を微分したり積分したりする操作を「形式的計算」に留めず厳密に正当化するため、関数項級数の**一様収束**と**ワイエルシュトラスのM判定法**を補完しておこう。微分や積分と無限和（$\sum_{n=1}^\infty$）は勝手には交換できないが、連続関数項級数の一様収束からは連続性の保存と有界閉区間上の項別積分が従う。一方、元の級数の一様収束だけでは項別微分は保証できない<!--mn:mn-3-2-->ため、次の定理の(3)では各項が$C^1$級であること、元の級数の各点収束、および導関数級数の一様収束という十分条件を用いる。

::: margin mn-3-2 | 論理の要点 | 元の級数の一様収束だけでは項別微分は保証できない
各点収束だけでは、連続関数の和が不連続になったり、有界閉区間上で$\lim_{N\to\infty} \int_a^b f_N(x)\,dx \ne \int_a^b \lim_{N\to\infty} f_N(x)\,dx$となったりする反例が存在します。

連続関数の級数が一様収束すれば、極限の連続性と有界閉区間上の項別積分が保証されます（<!--ref:zeta-euler#thm-3-1|定理 {n}.1-->[定理 3.1](#thm-3-1)<!--/ref--> (2)）。一方、元の級数の一様収束だけでは項別微分は保証できないため、<!--ref:zeta-euler#thm-3-1|定理 {n}.1-->[定理 3.1](#thm-3-1)<!--/ref--> (3)では各項が$C^1$級であること、元の級数の各点収束、および導関数級数の一様収束という十分条件を用います。
:::

<a id="thm-3-1"></a>
> **定理 3.1（一様収束・ワイエルシュトラスのM判定法・項別微積分）**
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

**証明.** **(1)** 各$s \in I$について$\sum_{n=1}^\infty \lvert u_n(s)\rvert \le \sum_{n=1}^\infty M_n < \infty$であるから、級数は各点で絶対収束する（よって和$S(s) = \sum_{n=1}^\infty u_n(s)$が各点で存在する<!--mn:mn-3-3-->）。さらに任意の$N \in \mathbb{N}$と$s \in I$について

$$
\begin{aligned}
\lvert S(s) - S_N(s)\rvert
&= \left\lvert \sum_{n=N+1}^\infty u_n(s)\right\rvert \\
&\le \sum_{n=N+1}^\infty \lvert u_n(s)\rvert \le \sum_{n=N+1}^\infty M_n
\end{aligned}
$$

が成り立つ。右辺は$s \in I$に依存せず、$\sum_{n=1}^\infty M_n$が収束することから$N \to \infty$で$0$へ収束する。よって$\sup_{s \in I}\lvert S(s) - S_N(s)\rvert \le \sum_{n=N+1}^\infty M_n \to 0$となり、一様収束が示された。

::: margin mn-3-3 | 論理の補足 | 和$S(s) = \sum_{n=1}^\infty u_n(s)$が各点で存在する
複素数列が絶対収束すると収束する理由は、実部と虚部をそれぞれ非負部分と非正部分に分解できるためです。

具体的には、$\lvert u_n\rvert$の和が収束すれば$\operatorname{Re}(u_n) = \max(\operatorname{Re}(u_n), 0) - \max(-\operatorname{Re}(u_n), 0)$の各非負級数がともに収束し、虚部も同様に収束するため、元の複素級数も収束します。
:::

**(2)** まず連続性を示す。$s_0 \in I$と$\varepsilon > 0$を任意にとる。一様収束性より、ある$N \in \mathbb{N}$が存在して、すべての$s \in I$で$\lvert S(s) - S_N(s)\rvert < \frac{\varepsilon}{3}$となる。有限和$S_N = \sum_{n=1}^N u_n$は$I$上で連続であるから、ある$\delta > 0$が存在して、$s \in I$かつ$\lvert s - s_0\rvert < \delta$ならば$\lvert S_N(s) - S_N(s_0)\rvert < \frac{\varepsilon}{3}$となる。このとき三角不等式から

$$
\begin{aligned}
\lvert S(s) - S(s_0)\rvert
&\le \lvert S(s) - S_N(s)\rvert + \lvert S_N(s) - S_N(s_0)\rvert + \lvert S_N(s_0) - S(s_0)\rvert \\
&< \frac{\varepsilon}{3} + \frac{\varepsilon}{3} + \frac{\varepsilon}{3} = \varepsilon
\end{aligned}
$$

となり、$S$は$s_0$で連続である。

次に$[a, b] \subset I$上の積分を考える。$S$も$S_N$も連続ゆえリーマン積分可能であり、積分の線形性より$\int_a^b S_N(s)\,ds = \sum_{n=1}^N \int_a^b u_n(s)\,ds$が成り立つ。したがって

$$
\begin{aligned}
\left\lvert \int_a^b S(s)\,ds - \sum_{n=1}^N \int_a^b u_n(s)\,ds\right\rvert
&= \left\lvert \int_a^b \bigl(S(s) - S_N(s)\bigr)\,ds\right\rvert \\
&\le (b - a)\sup_{s \in [a, b]}\lvert S(s) - S_N(s)\rvert \xrightarrow{N \to \infty} 0
\end{aligned}
$$

となるため、項別積分が成り立つ。

**(3)** 導関数の部分和を$T_N(s) := \sum_{n=1}^N u_n'(s)$とおく。仮定より$T_N$は$[a, b]$上で$T$に一様収束し、各$u_n'$は連続であるから、(2)によって$T$も$[a, b]$上で連続である。さらに任意の$s \in [a, b]$に対して微積分学の基本定理と(2)の項別積分（複素数値関数には実部・虚部ごとに適用する）を適用すると、

$$
\begin{aligned}
\int_a^s T(u)\,du
&= \sum_{n=1}^\infty \int_a^s u_n'(u)\,du = \lim_{N \to \infty} \sum_{n=1}^N \bigl(u_n(s) - u_n(a)\bigr) \\
&= \lim_{N \to \infty} \bigl(S_N(s) - S_N(a)\bigr) = S(s) - S(a)
\end{aligned}
$$

が得られる。すなわち$S(s) = S(a) + \int_a^s T(u)\,du$である。$T$は$[a, b]$上で連続であるから、再び微積分学の基本定理より右辺は$[a, b]$上で微分可能でその導関数は$T(s)$に等しく、しかも$T$が連続ゆえ$S \in C^1([a, b])$かつ$S'(s) = T(s)$が成り立つ。さらに$S(s) - S_N(s) = S(a) - S_N(a) + \int_a^s \bigl(T(u) - T_N(u)\bigr)\,du$より

$$
\begin{aligned}
\sup_{s \in [a, b]}\lvert S(s) - S_N(s)\rvert
&\le \lvert S(a) - S_N(a)\rvert \\
&\qquad + (b - a)\sup_{u \in [a, b]}\lvert T(u) - T_N(u)\rvert \xrightarrow{N \to \infty} 0
\end{aligned}
$$

となるので、$\sum u_n$の一様収束も従う。$\blacksquare$


---

<a id="sec-3-2"></a>
## §3.2 ディリクレ級数の項別微分と畳み込み積——数論的演算を関数の積へ移す

::: prereq
### 定義 3.1・補題 3.1（ゼータ級数の収束判定と尾部評価） | <!--ref:zeta-euler#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](#lem-3-1)<!--/ref-->
$s > 1$における$\zeta(s)$の収束および任意の$k \in \mathbb{Z}_{\ge 0}, \delta > 0$に対する$(\log n)^k \le (k/\delta)^k n^\delta$。

### 定理 3.1（一様収束・ワイエルシュトラスのM判定法・項別微積分） | <!--ref:zeta-euler#thm-3-1|第{n}章 §{n}.1 定理 {n}.1-->[第3章 §3.1 定理 3.1](#thm-3-1)<!--/ref-->
M判定法による絶対・一様収束の判定、極限関数の連続性、および導関数級数の一様収束を仮定した項別微分定理。
:::

ここで**カール・ワイエルシュトラス**（Karl Weierstrass）のM判定法と項別微積分を武器に、ディリクレ級数の2つの基本法則——「滑らかさ（無限回微分可能性）」と「掛け算がディリクレ畳み込みになること」——を確立しよう。

<a id="thm-3-2"></a>
> **定理 3.2（ディリクレ級数の滑らかさ・項別微分と畳み込み積公式）**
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
>    \begin{aligned}
>    F(s) G(s)
>    &= \left(\sum_{a=1}^\infty \frac{f(a)}{a^s}\right)\left(\sum_{b=1}^\infty \frac{g(b)}{b^s}\right) \\
>    &= \sum_{n=1}^\infty \frac{(f * g)(n)}{n^s}
>    \end{aligned}
>    $$
>
>    が成り立つ。

**証明.** **(1)** すべての$s \ge \sigma_1$と$n \in \mathbb{N}$に対して$n^{-s} \le n^{-\sigma_1}$が成り立つため、

$$
\sup_{s \ge \sigma_1}\left\lvert \frac{f(n)}{n^s}\right\rvert = \frac{\lvert f(n)\rvert}{n^{\sigma_1}} =: M_n
$$

とおけば仮定より$\sum_{n=1}^\infty M_n < \infty$である。したがって<!--ref:zeta-euler#thm-3-1|定理 {n}.1-->[定理 3.1](#thm-3-1)<!--/ref--> (1), (2)により級数は$[\sigma_1, \infty)$上で絶対かつ一様に収束し、$F$は$[\sigma_1, \infty)$上で連続である。

次に任意の有界閉区間$[a, b] \subset (\sigma_1, \infty)$を固定する。$a > \sigma_1$なので$\delta := a - \sigma_1 > 0$とおける。任意の$k \in \mathbb{Z}_{\ge 0}$と$s \in [a, b]$に対して$s \ge a = \sigma_1 + \delta$であり、<!--ref:zeta-euler#lem-3-1|補題 {n}.1-->[補題 3.1](#lem-3-1)<!--/ref--> (2)より$(\log n)^k \le (k/\delta)^k n^\delta$が成り立つから、

$$
\begin{aligned}
\left\lvert (-1)^k \frac{f(n)(\log n)^k}{n^s}\right\rvert
&\le \frac{\lvert f(n)\rvert (\log n)^k}{n^{\sigma_1 + \delta}} \\
&\le \left(\frac{k}{\delta}\right)^k \frac{\lvert f(n)\rvert}{n^{\sigma_1}} =: M_n^{(k)}
\end{aligned}
$$

となる。$\sum_{n=1}^\infty M_n^{(k)} = (k/\delta)^k \sum_{n=1}^\infty \lvert f(n)\rvert n^{-\sigma_1} < \infty$ゆえ、<!--ref:zeta-euler#thm-3-1|定理 {n}.1-->[定理 3.1](#thm-3-1)<!--/ref--> (1)により級数$(-1)^k \sum_{n=1}^\infty \frac{f(n)(\log n)^k}{n^s}$はすべての$k \in \mathbb{Z}_{\ge 0}$に対して$[a, b]$上で絶対かつ一様に収束する。ここで各項$u_n(s) = f(n)n^{-s} = f(n)e^{-s\log n}$の$s$に関する$k$次導関数は$(-1)^k f(n)(\log n)^k n^{-s}$であり$[a, b]$上で連続であるから、<!--ref:zeta-euler#thm-3-1|定理 {n}.1-->[定理 3.1](#thm-3-1)<!--/ref--> (3)を$k = 1, 2, \dots$へと帰納的に適用すれば、$F$は$[a, b]$上で任意の回数微分可能であり$F^{(k)}(s) = (-1)^k \sum_{n=1}^\infty \frac{f(n)(\log n)^k}{n^s}$が成り立つ。$[a, b] \subset (\sigma_1, \infty)$は任意なので、これはすべての$s > \sigma_1$で成立する。$\zeta(s)$については<!--ref:zeta-euler#lem-3-1|補題 {n}.1-->[補題 3.1](#lem-3-1)<!--/ref--> (1)により任意の$\sigma_1 > 1$で絶対収束するから、任意の$s > 1$について$\sigma_1 = \frac{1+s}{2} \in (1, s)$を選べば結論を得る。

**(2)** $A := \sum_{a=1}^\infty \frac{\lvert f(a)\rvert}{a^s} < \infty$、$B := \sum_{b=1}^\infty \frac{\lvert g(b)\rvert}{b^s} < \infty$とおく。まず$\sum_{n=1}^\infty \frac{\lvert (f * g)(n)\rvert}{n^s}$が収束することを示そう。任意の$N \in \mathbb{N}$に対して三角不等式を適用すると、

$$
\begin{aligned}
\sum_{n=1}^N \frac{\lvert (f * g)(n)\rvert}{n^s}
&\le \sum_{n=1}^N \sum_{ab = n} \frac{\lvert f(a)\rvert}{a^s} \frac{\lvert g(b)\rvert}{b^s} = \sum_{\substack{a, b \in \mathbb{N} \\ ab \le N}} \frac{\lvert f(a)\rvert}{a^s} \frac{\lvert g(b)\rvert}{b^s} \\
&\le \left(\sum_{a=1}^N \frac{\lvert f(a)\rvert}{a^s}\right)\left(\sum_{b=1}^N \frac{\lvert g(b)\rvert}{b^s}\right) \le AB
\end{aligned}
$$

となる（$ab \le N$を満たす自然数対はすべて$1 \le a \le N$かつ$1 \le b \le N$に含まれる）。正項級数の部分和が$AB$で上から抑えられるため、$\sum_{n=1}^\infty \frac{\lvert (f * g)(n)\rvert}{n^s} < \infty$、すなわち絶対収束する。

次に和の極限が$F(s)G(s)$に一致することを示す。$F_N(s) := \sum_{a=1}^N \frac{f(a)}{a^s}$、$G_N(s) := \sum_{b=1}^N \frac{g(b)}{b^s}$、および$H_N(s) := \sum_{n=1}^N \frac{(f * g)(n)}{n^s}$とおく。定義より

$$
\begin{aligned}
F_N(s) G_N(s) - H_N(s)
&= \sum_{1 \le a, b \le N} \frac{f(a)g(b)}{(ab)^s} - \sum_{\substack{a, b \in \mathbb{N} \\ ab \le N}} \frac{f(a)g(b)}{(ab)^s} \\
&= \sum_{\substack{1 \le a, b \le N \\ ab > N}} \frac{f(a)g(b)}{(ab)^s}
\end{aligned}
$$

である。ここで$M := \lfloor \sqrt{N}\rfloor$とおくと、もし$1 \le a \le M$かつ$1 \le b \le M$ならば$ab \le M^2 \le N$となる。対偶をとれば、条件「$1 \le a, b \le N$かつ$ab > N$」を満たす組$(a, b)$は、必ず「$M < a \le N$」または「$M < b \le N$」の少なくとも一方を満たす<!--mn:mn-3-4-->。したがって

$$
\begin{aligned}
\lvert F_N(s) G_N(s) - H_N(s)\rvert
&\le \sum_{\substack{1 \le a, b \le N \\ ab > N}} \frac{\lvert f(a)\rvert}{a^s} \frac{\lvert g(b)\rvert}{b^s} \\
&\le \left(\sum_{a = M+1}^N \frac{\lvert f(a)\rvert}{a^s}\right)\left(\sum_{b=1}^N \frac{\lvert g(b)\rvert}{b^s}\right) \\
&\qquad + \left(\sum_{a=1}^N \frac{\lvert f(a)\rvert}{a^s}\right)\left(\sum_{b = M+1}^N \frac{\lvert g(b)\rvert}{b^s}\right) \\
&\le B \sum_{a = M+1}^\infty \frac{\lvert f(a)\rvert}{a^s} + A \sum_{b = M+1}^\infty \frac{\lvert g(b)\rvert}{b^s}
\end{aligned}
$$

が得られる。$N \to \infty$のとき$M = \lfloor \sqrt{N}\rfloor \to \infty$であり、$F(s)$と$G(s)$の絶対収束から右辺の2つの尾部和はともに$0$へ収束する。よって$\lim_{N\to\infty}\bigl(F_N(s)G_N(s) - H_N(s)\bigr) = 0$であり、$\lim_{N\to\infty} F_N(s)G_N(s) = F(s)G(s)$ゆえ、$\lim_{N\to\infty} H_N(s) = F(s)G(s)$が証明された。$\blacksquare$

::: margin mn-3-4 | 幾何学的イメージ | 必ず「$M < a \le N$」または「$M < b \le N$」の少なくとも一方を満たす
$(a, b)$平面上で、$F_N G_N$は正方形$[1, N] \times [1, N]$の上の和、$H_N$は双曲線$ab = N$の下側の和を表します。

正方形のうち小さな正方形$[1, M] \times [1, M]$（$M = \lfloor\sqrt{N}\rfloor$）は完全に双曲線の下側に収まるため、2つの和の差が残るのは$M < a \le N$の領域と$M < b \le N$の領域だけです。面積としては大きいものの、級数が絶対収束すればこれらの尾部領域上の和は$M \to \infty$で消滅します。
:::


---

<a id="sec-3-3"></a>
## §3.3 オイラー積——素因数分解の一意性を解析の言葉に翻訳する

::: prereq
### 定理 0.1（ユークリッドの定理） | <!--ref:preface#thm-0-1|{label} §{n}.1 定理 {n}.1-->[序文 §0.1 定理 0.1](./ch00-preface.md#thm-0-1)<!--/ref-->
素数は無数に存在する。

### 定理 1.1（算術の基本定理） | <!--ref:arithmetic-abel#thm-1-1|第{n}章 §{n}.1 定理 {n}.1-->[第1章 §1.1 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
任意の自然数$n \in \mathbb{N}$は素数の冪の積$n = \prod_p p^{\nu_p(n)}$として順序を除き一意的に表される。

### 定理 1.5（メルテンスの初等評価と素数逆数和の発散） | <!--ref:prime-map#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-chebyshev-and-prime-error.md#thm-2-3)<!--/ref-->
すべての$x \ge 2$に対し$\sum_{p\le x}\frac{1}{p} = \log\log x + B_{\mathrm{M}} + O(\frac{1}{\log x})$が成り立ち、とくに$\sum_{p\in\mathcal{P}}\frac{1}{p} = \infty$である。

### 補題 2.1（ゼータ級数の収束判定と上下界） | <!--ref:zeta-euler#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](#lem-3-1)<!--/ref-->
$s > 1$のとき$\frac{1}{s-1} \le \zeta(s) \le \frac{s}{s-1}$であり、$s \le 1$では発散する。
:::

前節で、ディリクレ級数の世界では掛け算が自然数の積を反映することを見た。では、$n \in \mathbb{N}$を「素数の冪の積」に分解する算術の基本定理（<!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->）は、$\zeta(s) = \sum_{n=1}^\infty \frac{1}{n^s}$の上にどのような姿で現れるだろうか。

アイデアを先取りするため、まず実数$s > 1$を固定しよう。このとき各素数$p$に対して公比$p^{-s} \in (0, 1)$の等比級数

$$
\frac{1}{1 - p^{-s}} = 1 + \frac{1}{p^s} + \frac{1}{p^{2s}} + \frac{1}{p^{3s}} + \cdots = \sum_{k=0}^\infty \frac{1}{p^{ks}}
$$

を用意し、最初の2つの素数$p = 2, 3$の分だけ形式的に掛け合わせてみよう：

$$
\begin{aligned}
&\left(1 + \frac{1}{2^s} + \frac{1}{2^{2s}} + \cdots\right)\left(1 + \frac{1}{3^s} + \frac{1}{3^{2s}} + \cdots\right) \\
&\qquad = \sum_{k_1 = 0}^\infty \sum_{k_2 = 0}^\infty \frac{1}{(2^{k_1} 3^{k_2})^s}.
\end{aligned}
$$

右辺には、$1, 2, 3, 4, 6, 8, 9, 12, \dots$という「$2$と$3$の素因数だけからなる自然数」が**1つも漏れなく、しかも重複なくちょうど1回ずつ**登場する。なぜなら「すべての自然数が素数の冪の積で書けること（分解の存在）」が「漏れがないこと」を、「その表示がただ1通りであること（分解の一意性）」が「重複がないこと」を保証するからである。

この直感を、無限個の積に対する極限の取り方まで一切ごまかさず定理として証明しよう。

<a id="thm-3-3"></a>
> **定理 3.3（ゼータ関数のオイラー積表示）**
> すべての実数$s > 1$に対して、**オイラー積**（Euler product）と呼ばれる次の等式が成り立つ（[`[Eul1737]`](../references/bibliography.md#bib-eul1737)）：
>
> $$
> \begin{aligned}
> \zeta(s)
> &= \sum_{n=1}^\infty \frac{1}{n^s} = \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}} \\
> &:= \lim_{P \to \infty} \prod_{\substack{p \in \mathcal{P} \\ p \le P}} \frac{1}{1 - p^{-s}}.
> \end{aligned}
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
\begin{aligned}
\prod_{j=1}^r \left(\sum_{k=0}^K \frac{1}{p_j^{ks}}\right)
&= \sum_{k_1 = 0}^K \sum_{k_2 = 0}^K \cdots \sum_{k_r = 0}^K \frac{1}{\bigl(p_1^{k_1} p_2^{k_2} \cdots p_r^{k_r}\bigr)^s}
\end{aligned}
$$

となる。ここで<!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->（算術の基本定理）により、指数の組$(k_1, \dots, k_r) \in \{0, 1, \dots, K\}^r$を自然数$n = p_1^{k_1} p_2^{k_2} \cdots p_r^{k_r}$へ送る写像は、$\{0, 1, \dots, K\}^r$から$\mathcal{N}_{P, K}$への**全単射**（1対1対応）である。したがって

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
\begin{aligned}
0 \le \sum_{n \in \mathcal{N}_P} \frac{1}{n^s} - \sum_{n \in \mathcal{N}_{P, K}} \frac{1}{n^s}
&= \sum_{n \in \mathcal{N}_P \setminus \mathcal{N}_{P, K}} \frac{1}{n^s} \\
&\le \sum_{n = 2^{K+1}}^\infty \frac{1}{n^s} \xrightarrow{K \to \infty} 0
\end{aligned}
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

<a id="def-3-2"></a>
> **定義 3.2（乗法的関数と完全乗法的関数）**
> 数論的関数$f\colon \mathbb{N} \to \mathbb{C}$が$f \not\equiv 0$（ある$n$で$f(n) \ne 0$）であり、互いに素な任意の2つの自然数$m, n \in \mathbb{N}$（すなわち$\gcd(m, n) = 1$）に対して
>
> $$
> f(mn) = f(m)f(n)
> $$
>
> を満たすとき、$f$を**乗法的関数**（multiplicative function）という<!--mn:mn-3-5-->。さらに、$\gcd(m, n) = 1$という条件を外し、**すべての**$m, n \in \mathbb{N}$に対して$f(mn) = f(m)f(n)$が成り立つとき、$f$を**完全乗法的関数**（completely multiplicative function）という。
>
> ::: margin mn-3-5 | 定義の補足 | 乗法的関数
> 乗法的関数では$f(n_0) \ne 0$なる$n_0$と$\gcd(n_0, 1) = 1$から$f(n_0) = f(n_0 \cdot 1) = f(n_0)f(1)$となるため、自動的に**$f(1) = 1$**が従います。
>
> また、$n = p_1^{e_1}\cdots p_r^{e_r}$のとき各素数冪$p_i^{e_i}$どうしは互いに素なので、乗法的関数は素数冪での値$f(p^k)$だけで完全に決まり、$f(n) = \prod_{i=1}^r f(p_i^{e_i})$と分解されます。
> :::

たとえば<!--ch:arithmetic-abel-->[第1章](./ch01-arithmetic-and-abel-summation.md)<!--/ch-->で導入した関数を点検すると、$\mathbf{1}(n) = 1$や$\operatorname{id}(n) = n$、あるいは$\delta_1(n)$は完全乗法的関数である。一方、メビウス関数$\mu(n)$は、互いに素な$m, n$に対して素因数集合が重ならないことから$\mu(mn) = \mu(m)\mu(n)$を満たす**乗法的関数**だが、$\mu(2 \cdot 2) = \mu(4) = 0 \ne (-1)(-1) = \mu(2)\mu(2)$であるため完全乗法的関数ではない。これに対しフォン・マンゴルト関数$\Lambda(n)$は$\Lambda(1) = 0 \ne 1$ゆえ乗法的関数ではない。

乗法的関数に対しても、絶対収束域では<!--ref:zeta-euler#thm-3-3|定理 {n}.3-->[定理 3.3](#thm-3-3)<!--/ref-->と全く同じ仕組みでオイラー積が成り立つ。

<a id="prop-3-1"></a>
> **命題 3.1（乗法的関数のオイラー積）**
> 数論的関数$f\colon \mathbb{N} \to \mathbb{C}$と実数$s \in \mathbb{R}$に対して、ディリクレ級数$\sum_{n=1}^\infty \frac{f(n)}{n^s}$が絶対収束すると仮定する。
>
> 1. もし$f$が乗法的関数であるならば、
>
>    $$
>    \begin{aligned}
>    \sum_{n=1}^\infty \frac{f(n)}{n^s}
>    &= \prod_{p \in \mathcal{P}} \left(1 + \frac{f(p)}{p^s} + \frac{f(p^2)}{p^{2s}} + \cdots\right) \\
>    &= \prod_{p \in \mathcal{P}} \left(\sum_{k=0}^\infty \frac{f(p^k)}{p^{ks}}\right)
>    \end{aligned}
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

**証明.** **(1)** <!--ref:zeta-euler#thm-3-3|定理 {n}.3-->[定理 3.3](#thm-3-3)<!--/ref-->の証明と同じ集合$\mathcal{N}_P, \mathcal{N}_{P, K}$を用いる。乗法的性により、任意の素因数分解$n = p_1^{k_1}\cdots p_r^{k_r} \in \mathcal{N}_{P, K}$に対して$f(n) = \prod_{j=1}^r f(p_j^{k_j})$（かつ$f(1) = 1$）が成り立つため、有限和の積を展開すると

$$
\prod_{j=1}^r \left(\sum_{k=0}^K \frac{f(p_j^k)}{p_j^{ks}}\right) = \sum_{n \in \mathcal{N}_{P, K}} \frac{f(n)}{n^s}
$$

となる。また$\sum_{k=0}^\infty \lvert f(p_j^k)\rvert p_j^{-ks} \le \sum_{n=1}^\infty \lvert f(n)\rvert n^{-s} < \infty$より各素数$p_j$の級数は絶対収束（よって収束）し、さらに

$$
\begin{aligned}
\left\lvert \sum_{n \in \mathcal{N}_P} \frac{f(n)}{n^s} - \sum_{n \in \mathcal{N}_{P, K}} \frac{f(n)}{n^s}\right\rvert
&\le \sum_{n = 2^{K+1}}^\infty \frac{\lvert f(n)\rvert}{n^s} \xrightarrow{K \to \infty} 0
\end{aligned}
$$

が成り立つため、$P$を固定して$K \to \infty$とすれば$\prod_{p \le P}\left(\sum_{k=0}^\infty \frac{f(p^k)}{p^{ks}}\right) = \sum_{n \in \mathcal{N}_P} \frac{f(n)}{n^s}$を得る。次に$\{1, \dots, \lfloor P\rfloor\} \subseteq \mathcal{N}_P$より、全体の和との差は

$$
\begin{aligned}
\left\lvert \sum_{n=1}^\infty \frac{f(n)}{n^s} - \prod_{p \le P}\left(\sum_{k=0}^\infty \frac{f(p^k)}{p^{ks}}\right)\right\rvert
&= \left\lvert \sum_{n \in \mathbb{N} \setminus \mathcal{N}_P} \frac{f(n)}{n^s}\right\rvert \\
&\le \sum_{n > P} \frac{\lvert f(n)\rvert}{n^s} \xrightarrow{P \to \infty} 0
\end{aligned}
$$

と抑えられるため、$P \to \infty$で(1)の等式が従う。

**(2)** $f$が完全乗法的ならば$f(p^k) = f(p)^k$である。級数の絶対収束により部分級数$\sum_{k=0}^\infty \lvert f(p)p^{-s}\rvert^k = \sum_{k=0}^\infty \lvert f(p^k)\rvert p^{-ks}$が収束するため、一般項は$k \to \infty$で$0$に収束し、$\lvert f(p)p^{-s}\rvert < 1$でなければならない。したがって各素数$p$の等比級数は$\sum_{k=0}^\infty (f(p)p^{-s})^k = \frac{1}{1 - f(p)p^{-s}}$に一致し、(1)より結論を得る。$\blacksquare$

さて、<!--ref:zeta-euler#thm-3-3|定理 {n}.3-->[定理 3.3](#thm-3-3)<!--/ref-->で確立したゼータのオイラー積$\zeta(s) = \prod_{p \in \mathcal{P}}(1 - p^{-s})^{-1}$を少し眺めるだけで、素数に関する3つの基本的で極めて重要な事実が一挙に滑り出してくる。

<a id="cor-3-1"></a>
> **系 3.1（オイラー積から直ちに見える3つの帰結）**
> 1. **$s > 1$における正値性**：すべての実数$s > 1$に対して$\zeta(s) > 1 > 0$が成り立つ。とくに実数$s > 1$の範囲に$\zeta(s) = 0$となる点は1つも存在しない。
> 2. **ユークリッドの定理（素数の無限性）の解析的別証**：素数の集合$\mathcal{P}$は無限集合である。
> 3. **素数の逆数和の発散（オイラーによる別証）**：$\sum_{p \in \mathcal{P}} \frac{1}{p} = \infty$が成り立つ。

**証明.** **(1)** $\zeta(s) = 1 + \sum_{n=2}^\infty n^{-s} > 1$は級数の定義からも直ちに分かるが、実は後に複素数$s = \sigma + it$へ進んだとき、**各項の絶対値比較だけでは$\zeta(s) \ne 0$と言えなくなる一方で、オイラー積（と絶対収束積の非零性）は複素半平面$\operatorname{Re}(s) > 1$全体で$\zeta(s) \ne 0$を保証する最強の武器になる**（<!--ch:identity-continuation-->[第7章](./ch07-identity-theorem-and-zeta-extension.md)<!--/ch-->・<!--ch:zeros-->[第13章](../outline.md#ch-zeros)<!--/ch-->の伏線）。

**(2)** 仮に素数全体の集合$\mathcal{P}$が有限集合であったとする。このとき<!--ref:zeta-euler#thm-3-3|定理 {n}.3-->[定理 3.3](#thm-3-3)<!--/ref-->の右辺は有限個の因子の積であるから、$s \to 1+$の極限をとると

$$
\lim_{s \to 1+} \zeta(s) = \lim_{s \to 1+} \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}} = \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-1}} < \infty
$$

と有限値に収束する。ところが<!--ref:zeta-euler#lem-3-1|補題 {n}.1-->[補題 3.1](#lem-3-1)<!--/ref--> (1)よりすべての$s > 1$に対して$\zeta(s) \ge \frac{1}{s - 1}$が成り立つため、$\lim_{s \to 1+} \zeta(s) = +\infty$となり矛盾する。よって素数の集合$\mathcal{P}$は無限集合である。

**(3)** <!--ref:prime-map#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-chebyshev-and-prime-error.md#thm-2-3)<!--/ref-->（メルテンスの定理）とは全く別の、オイラー積だけを使う短い証明を与えよう。背理法により$\sum_{p \in \mathcal{P}} \frac{1}{p} < \infty$と仮定する。まず$0 < u \le \frac{1}{2}$のとき、積分表示によって

$$
\begin{aligned}
\log\frac{1}{1 - u}
&= \int_0^u \frac{dt}{1 - t} = \int_0^u \left(1 + \frac{t}{1 - t}\right)dt \\
&= u + \int_0^u \frac{t}{1 - t}\,dt \le u + \int_0^u 2t\,dt = u + u^2
\end{aligned}
$$

が成り立つ（$0 \le t \le \frac{1}{2}$で$\frac{1}{1-t} \le 2$）。$s > 1$かつ任意の素数$p \ge 2$に対して$u = p^{-s} < \frac{1}{2}$であり、さらに仮定より$\sum_{p \in \mathcal{P}} \frac{1}{p^s} \le \sum_{p \in \mathcal{P}} \frac{1}{p} < \infty$である。したがって任意の実数$P \ge 2$について

$$
\begin{aligned}
\log \left(\prod_{p \le P} \frac{1}{1 - p^{-s}}\right)
&= \sum_{p \le P} \log\frac{1}{1 - p^{-s}} \\
&\le \sum_{p \le P} \frac{1}{p^s} + \sum_{p \le P} \frac{1}{p^{2s}} \le \sum_{p \in \mathcal{P}} \frac{1}{p^s} + \sum_{n=2}^\infty \frac{1}{n^2}
\end{aligned}
$$

が成り立つ。ここで<!--ref:zeta-euler#lem-3-1|補題 {n}.1-->[補題 3.1](#lem-3-1)<!--/ref--> (1)より$\zeta(2) \le \frac{2}{2 - 1} = 2$なので$\sum_{n=2}^\infty \frac{1}{n^2} = \zeta(2) - 1 \le 1$である。よってすべての$P \ge 2$に対して

$$
\log \left(\prod_{p \le P} \frac{1}{1 - p^{-s}}\right) \le \sum_{p \in \mathcal{P}} \frac{1}{p^s} + 1 \le \sum_{p \in \mathcal{P}} \frac{1}{p} + 1
$$

となる。ここで$P \to \infty$の極限をとると、<!--ref:zeta-euler#thm-3-3|定理 {n}.3-->[定理 3.3](#thm-3-3)<!--/ref-->により$\prod_{p \le P}(1 - p^{-s})^{-1} \to \zeta(s) > 1$であり、対数関数$\log$は$(0, \infty)$上で連続であるから左辺は$\log\zeta(s)$に収束する。これと<!--ref:zeta-euler#lem-3-1|補題 {n}.1-->[補題 3.1](#lem-3-1)<!--/ref--> (1)の$\zeta(s) \ge \frac{1}{s - 1}$および$\log$の単調増加性を合わせれば、すべての$s > 1$に対して

$$
\log\frac{1}{s - 1} \le \log\zeta(s) \le \sum_{p \in \mathcal{P}} \frac{1}{p^s} + 1 \le \sum_{p \in \mathcal{P}} \frac{1}{p} + 1
$$

を得る。$s \to 1+$とすれば左辺は$+\infty$へ発散し、右辺が有限であることに矛盾する。よって$\sum_{p \in \mathcal{P}} \frac{1}{p} = \infty$が成り立つ。$\blacksquare$

<a id="fig-03-01"></a>
::: figure fig-03-01 対話型図解 3.1：有限オイラー積と有限和の収束・$s = 1$での発散
$s > 1$では有限オイラー積$\prod_{p \le P}(1 - p^{-s})^{-1}$と有限和$\sum_{1 \le n \le N} n^{-s}$が上限を増やすとともに$\zeta(s)$へ近づく一方、$s = 1$でも固定した上限のもとでは両者とも有限値を保ち、上限を増やすにつれて発散していく様子を観察する。
:::


---

<a id="sec-3-4"></a>
## §3.4 $\zeta(2) = \frac{\pi^2}{6}$——素数だけの積から円周率が湧き出す瞬間

::: prereq
### 定理 2.2（ゼータ関数のオイラー積表示） | <!--ref:zeta-euler#thm-3-3|第{n}章 §{n}.3 定理 {n}.3-->[第3章 §3.3 定理 3.3](#thm-3-3)<!--/ref-->
すべての$s > 1$に対して$\zeta(s) = \sum_{n=1}^\infty \frac{1}{n^s} = \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}}$が成り立つ。
:::

ここまでに私たちは「素数全体の積」と「すべての自然数の和」を1本の等号で結んだ。では、この等号に具体的な値$s = 2$を代入したら何が起きるだろうか。左辺は平方数の逆数和

$$
\zeta(2) = 1 + \frac{1}{2^2} + \frac{1}{3^2} + \frac{1}{4^2} + \frac{1}{5^2} + \cdots
$$

であり、右辺は素数だけが登場する無限積

$$
\begin{aligned}
\prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-2}}
&= \frac{1}{1 - 2^{-2}}\cdot\frac{1}{1 - 3^{-2}}\cdot\frac{1}{1 - 5^{-2}}\cdot\frac{1}{1 - 7^{-2}}\cdots \\
&= \frac{4}{3}\cdot\frac{9}{8}\cdot\frac{25}{24}\cdot\frac{49}{48}\cdots
\end{aligned}
$$

である。

17世紀から18世紀前半にかけて、級数$\sum_{n=1}^\infty \frac{1}{n^2}$の正確な値を求める問題は、スイスのバーゼルに集ったベルヌーイ一族が長年挑み続けて解けなかったことから**バーゼル問題**（Basel problem）と呼ばれた。1735年、28歳のオイラーがこの難問を鮮やかに解き切り（[`[Eul1735]`](../references/bibliography.md#bib-eul1735)）、現代の私たちが見ても息を呑む等式$\zeta(2) = \frac{\pi^2}{6}$を導いたのである。ここでは後の複素解析を先取りせず、大学初年次の三角関数と多項式・微積分だけを使う完全に厳密な初等証明で、この歴史的定理を自分の手で導き出そう。

<a id="thm-3-4"></a>
> **定理 3.4（バーゼル問題の解：$\zeta(2) = \frac{\pi^2}{6}$）**
>
> $$
> \zeta(2) = \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}.
> $$

**証明.** 証明は2つのステップからなる。まず三角関数の倍角の恒等式から$\cot^2\theta$を根に持つ$m$次多項式を構成し、根と係数の関係によって有限和を厳密に計算する。続いて初等的な大小比較とはさみうちの原理で極限をとる。

**ステップ1：$\cot^2\theta$に関する多項式と有限和の計算.**
任意の正の整数$m \in \mathbb{N}$と実数$\theta \in \left(0, \frac{\pi}{2}\right)$をとる。**アブラーム・ド・モアブル**（Abraham de Moivre）の公式と二項定理より、

$$
\begin{aligned}
\cos\bigl((2m + 1)\theta\bigr) + i\sin\bigl((2m + 1)\theta\bigr)
&= (\cos\theta + i\sin\theta)^{2m+1} \\
&= \sum_{r=0}^{2m+1} \binom{2m + 1}{r} (\cos\theta)^{2m+1-r} (i\sin\theta)^r
\end{aligned}
$$

が成り立つ。ここで$r$が偶数の項は実数、$r = 2j + 1\ (0 \le j \le m)$の項は$i^{2j+1} = (-1)^j i$となって純虚数になるから、両辺の虚部を比較すると

$$
\begin{aligned}
\sin\bigl((2m + 1)\theta\bigr)
&= \sum_{j=0}^m (-1)^j \binom{2m + 1}{2j + 1} (\cos\theta)^{2(m-j)} (\sin\theta)^{2j+1}
\end{aligned}
$$

が得られる。$\theta \in (0, \frac{\pi}{2})$では$\sin\theta > 0$であるため、右辺から$(\sin\theta)^{2m+1}$を括り出すことができ、$\cot\theta = \frac{\cos\theta}{\sin\theta}$を用いれば

$$
\begin{aligned}
\frac{\sin\bigl((2m + 1)\theta\bigr)}{(\sin\theta)^{2m+1}}
&= \sum_{j=0}^m (-1)^j \binom{2m + 1}{2j + 1} (\cot^2\theta)^{m-j}
\end{aligned}
$$

となる。そこで$m$次多項式$P_m(X)$を

$$
P_m(X) := \sum_{j=0}^m (-1)^j \binom{2m + 1}{2j + 1} X^{m-j}
$$

と定義しよう。$j = 0$の最高次の係数は$\binom{2m+1}{1} = 2m + 1$、$j = 1$の$X^{m-1}$の係数は$-\binom{2m+1}{3} = -\frac{(2m+1)(2m)(2m-1)}{6}$である（$m = 1$のときも$-\binom{3}{3} = -1 = -\frac{3\cdot 2\cdot 1}{6}$で一致する）。

いま$k = 1, 2, \dots, m$に対して$\theta_k := \frac{k\pi}{2m+1}$とおくと、$0 < \theta_1 < \theta_2 < \dots < \theta_m < \frac{m\pi}{2m} = \frac{\pi}{2}$である。関数$\theta \mapsto \cot^2\theta$は$(0, \frac{\pi}{2})$上で狭義単調減少<!--mn:mn-3-6-->であるから、$m$個の実数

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

::: margin mn-3-6 | 微分の確認 | 関数$\theta \mapsto \cot^2\theta$は$(0, \frac{\pi}{2})$上で狭義単調減少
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
\begin{aligned}
\sum_{k=1}^m \cot^2\left(\frac{k\pi}{2m + 1}\right)
&< \frac{(2m + 1)^2}{\pi^2} \sum_{k=1}^m \frac{1}{k^2} \\
&< \sum_{k=1}^m \frac{1}{\sin^2\left(\frac{k\pi}{2m + 1}\right)}
\end{aligned}
$$

となる。ステップ1で求めた2つの厳密値を代入し、両辺に$\frac{\pi^2}{(2m+1)^2}$を掛けると、すべての$m \in \mathbb{N}$に対して

$$
\begin{aligned}
\frac{\pi^2}{6}\cdot\frac{2m(2m - 1)}{(2m + 1)^2}
&< \sum_{k=1}^m \frac{1}{k^2} < \frac{\pi^2}{6}\cdot\frac{2m(2m + 2)}{(2m + 1)^2}
\end{aligned}
$$

が成り立つ。$m \to \infty$のとき$\frac{2m(2m-1)}{(2m+1)^2} \to 1$かつ$\frac{2m(2m+2)}{(2m+1)^2} \to 1$であるから、はさみうちの原理によって

$$
\zeta(2) = \sum_{k=1}^\infty \frac{1}{k^2} = \frac{\pi^2}{6}
$$

が証明された。$\blacksquare$

<!--ref:zeta-euler#thm-3-3|定理 {n}.3-->[定理 3.3](#thm-3-3)<!--/ref-->（$s = 2$）と<!--ref:zeta-euler#thm-3-4|定理 {n}.4-->[定理 3.4](#thm-3-4)<!--/ref-->を1本の式に並べた瞬間に、本書で最初に目撃する数学の奇跡が現れる。

<a id="cor-3-2"></a>
> **系 3.2（素数だけの無限積と円周率の等式）**
>
> $$
> \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-2}} = \frac{4}{3}\cdot\frac{9}{8}\cdot\frac{25}{24}\cdot\frac{49}{48}\cdot\frac{121}{120}\cdots = \frac{\pi^2}{6}.
> $$

左辺の因子を$1$つずつ見てほしい。そこにあるのは素数$2, 3, 5, 7, 11, \dots$だけであり、円も、角度も、三角関数も、幾何学の記号はかけらも姿を見せない。それにもかかわらず、素数全体の逆数平方から作られる無限積の行き先は、円の周長と直径の比の2乗$\pi^2$を$6$で割った数にピタリと一致する。そしてこの等式は、$1$から$N$までの自然数から独立かつ一様に2つを選んだとき互いに素である確率の$N \to \infty$における極限が$\frac{6}{\pi^2} \approx 60.8\%$であること（<!--ex:zeta-euler#exr-3-3|問題 {n}.3-->[問題 3.3](../exercises/ex03.md#exr-3-3)<!--/ex-->）や、無平方な数の自然密度も同じく$\frac{6}{\pi^2}$であること（<!--ex:zeta-wall#exr-4-2|第{n}章 問題 {n}.2-->[第4章 問題 4.2](../exercises/ex04.md#exr-4-2)<!--/ex-->）を直ちに予言する。

さらに同じ$\cot^2$多項式の方法を進めれば$\zeta(4) = \frac{\pi^4}{90}$（<!--ex:zeta-euler#exr-3-2|問題 {n}.2-->[問題 3.2](../exercises/ex03.md#exr-3-2)<!--/ex-->）や一般の正の偶数での特殊値$\zeta(2k)$もすべて$\pi^{2k}$の有理数倍として閉じた形に書けるが、奇数での値$\zeta(3), \zeta(5), \dots$については同じ仕組みが働かず、偶数とはまったく異なる姿を見せる<!--mn:mn-3-7-->。

::: margin mn-3-7 | 数の世界への広がり | 奇数での値$\zeta(3), \zeta(5), \dots$については同じ仕組みが働かず、偶数とはまったく異なる姿を見せる
本章で用いた$\cot^2$多項式の方法（および$\sin x$の無限積による展開）は正の偶数$2k$での値$\zeta(2k)$を$\pi^{2k}$の有理数倍として決定できますが、正の奇数$2k + 1$での値$\zeta(2k + 1)$にはそのまま適用できません。

奇数値の性質の研究はまったく別の解析的・数論的技法を要し、たとえば$\zeta(3) = \sum_{n=1}^\infty \frac{1}{n^3} \approx 1.2020569$が無理数であることは1978年に**ロジェ・アペリー**（Roger Apéry）によって証明されました（アペリーの定数）。偶数と奇数で関数等式の構造がどう異なるかは、<!--ch:continuation-->[第11章](../outline.md#ch-continuation)<!--/ch-->で$\sin(\pi s / 2)$の因子を見ると鮮やかに見えてきます。
:::

::: tip ここを覚えておこう（後の章への伏線）：有限多項式からの「無限積」と「特殊値」の2本の伏線
本節の<!--ref:zeta-euler#thm-3-4|定理 {n}.4-->[定理 3.4](#thm-3-4)<!--/ref-->と<!--ref:zeta-euler#cor-3-2|系 {n}.2-->[系 3.2](#cor-3-2)<!--/ref-->には、本書の後半を貫く**2本の巨大な伏線**が仕込まれています。

1. **多項式の極限としての無限積$\to$複素解析の「アダマール積」（<!--ch:argument-products,hadamard-product,zeros-->[第9章](../outline.md#ch-argument-products)・[第12章](../outline.md#ch-hadamard-product)・[第13章](../outline.md#ch-zeros)<!--/ch-->）**

   <!--ref:zeta-euler#thm-3-4|定理 {n}.4-->[定理 3.4](#thm-3-4)<!--/ref-->の証明では、$\sin\bigl((2m+1)\theta\bigr)$の零点を捉える有限多項式$P_m(X)$を根で因数分解しました。章末余白コラムで触れる通り、実はオイラーはもともと$\frac{\sin x}{x} = \prod_{n=1}^\infty\bigl(1 - \frac{x^2}{n^2\pi^2}\bigr)$という「零点だけの無限積」の展開から$\zeta(2)=\frac{\pi^2}{6}$を発見したのです。<!--ch:argument-products-->[第9章](../outline.md#ch-argument-products)<!--/ch-->で複素解析の無限積を確立したあと、<!--ch:hadamard-product..zeros-->[第12章](../outline.md#ch-hadamard-product)〜[第13章](../outline.md#ch-zeros)<!--/ch-->ではまさにこの同じ思想をゼータ関数自身（完備化$\xi(s)$）へ適用し、**非自明零点$\rho$の全体からゼータを再構成する「アダマール積」**を導きます。
2. **「ゼータや$L$関数の特殊値」とテータリフトの内積のつながり（<!--ch:arithmetic-lower-bound..main-inequality-->[第33章](../outline.md#ch-arithmetic-lower-bound)〜[第34章](../outline.md#ch-main-inequality)<!--/ch-->）**

   $\zeta(2) = \frac{\pi^2}{6}$のようなゼータや$L$関数の特殊値は、単なる観賞用の美しい数値にとどまりません。後の<!--ch:arithmetic-lower-bound..main-inequality-->[第33章](../outline.md#ch-arithmetic-lower-bound)〜[第34章](../outline.md#ch-main-inequality)<!--/ch-->でレヴェント・アルポゲらの証明の枠組み（解説草稿[`[Rub26]`](../references/bibliography.md#bib-rub26)等）を扱う際には、総定値ユニタリ群上のテータリフトの内積が、ラリス内積公式を通じて$L$関数の特殊値と結びつく構造が重要な役割を果たします。
:::


こうして実数$s > 1$上でゼータ関数の解析的性質とオイラー積、そして$\zeta(2) = \frac{\pi^2}{6}$という離散と連続の架け橋が確立された。続く<!--ch:zeta-wall-->[第4章](./ch04-log-derivative-and-real-wall.md)<!--/ch-->では、いよいよ$\zeta(s)$の対数微分$-\frac{\zeta'(s)}{\zeta(s)}$によって素数階段$\psi(x)$を関数と直結させ、実数$s = 1$の壁の向こう側と「なぜ虚数が必要になるのか」という決定的な動機を見極める。

---

<a id="sec-3-5"></a>
## §3.5 演習問題

本章で確立したディリクレ級数の積と微分、オイラー積、およびバーゼル問題$\zeta(2) = \frac{\pi^2}{6}$を自分の手で確かめ定着させるため、4つの演習問題（<!--ex:zeta-euler#exr-3-1|問題 {n}.1-->[問題 3.1](../exercises/ex03.md#exr-3-1)<!--/ex-->〜<!--ex:zeta-euler#exr-3-4|問題 {n}.4-->[問題 3.4](../exercises/ex03.md#exr-3-4)<!--/ex-->）を用意した。<!--ex:zeta-euler#exr-3-1|問題 {n}.1-->[問題 3.1](../exercises/ex03.md#exr-3-1)<!--/ex-->と<!--ex:zeta-euler#exr-3-4|問題 {n}.4-->[問題 3.4](../exercises/ex03.md#exr-3-4)<!--/ex-->では基本的な数論的関数とリウヴィル関数のディリクレ級数を$\zeta(s)$で表し、<!--ex:zeta-euler#exr-3-2|問題 {n}.2-->[問題 3.2](../exercises/ex03.md#exr-3-2)<!--/ex-->では$\zeta(4) = \frac{\pi^4}{90}$を初等証明し、<!--ex:zeta-euler#exr-3-3|問題 {n}.3-->[問題 3.3](../exercises/ex03.md#exr-3-3)<!--/ex-->では$\zeta(2) = \frac{\pi^2}{6}$が「2つの自然数が互いに素である確率」を支配する様子を体験する。

---

<a id="col-03-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――オイラーがバーゼル問題と「篩」の計算からオイラー積を掴んだ1730年代の発見劇
#### 1. メンゴリの挑戦状とベルヌーイ一族を悩ませた「バーゼル問題」（1650–1735年）

平方数の逆数の和$1 + \frac{1}{4} + \frac{1}{9} + \frac{1}{16} + \cdots$の正確な値を求めよ、という問題は、1650年にイタリアの数学者**ピエトロ・メンゴリ**（Pietro Mengoli）によって初めて提起された。17世紀後半には、スイスのバーゼルにいた**ヤコブ・ベルヌーイ**（Jakob Bernoulli）もこの級数が$2$未満に収束することを不等式で示したものの、厳密な値には到達できず、1689年の著作の中でこの問題を未解決の難問として数学界へ広く投げかけたことが知られている。

この計算が難しかった最大の理由は、収束の極端な遅さにある。<!--ref:zeta-euler#lem-3-1|補題 {n}.1-->[補題 3.1](#lem-3-1)<!--/ref--> (1)で確かめた通り、第$N$項までの誤差はおおよそ$\frac{1}{N}$である。したがって小数点以下6桁の精度を得るだけでも$100$万項以上を足し合わせなければならず、手計算で真の値を覗き見ること自体が至難の業だったのである。

#### 2. 1735年、$\frac{\sin x}{x}$を「無限次の多項式」とみなしたオイラーの飛躍

この壁を打ち破ったのは、スイスのバーゼルで生まれヤコブの弟の指導を受けた若きオイラーだった。サンクトペテルブルク帝国科学アカデミーに赴任していた28歳のオイラーは、まず級数変換の工夫によって$\sum_{n=1}^\infty n^{-2} \approx 1.644934\dots$という高精度の近似値を算出し、続いて1735年12月5日のアカデミー発表論文（[`[Eul1735]`](../references/bibliography.md#bib-eul1735)）において、まったく異次元の飛躍を見せる。

その1735年論文の着想を現代の記法で再構成すると、次のようになる。オイラーが注目したのは、$n$次多項式$P(x) = 1 + a_1 x + a_2 x^2 + \cdots + a_n x^n$が根$r_1, \dots, r_n \ne 0$を持つときの因数分解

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

が一瞬で現れる。もっとも、現代の解析学の視点から見れば、有限次多項式の因数分解をそのまま無限次のべき級数へ適用する段階には大きな論理的ギャップがある。たとえば関数$e^x\frac{\sin x}{x}$は$\frac{\sin x}{x}$とまったく同じ実零点を持つように、零点を持たない因子が掛かっている可能性を排除しなければならず、さらに複素数の範囲に他の零点が存在しないことや、無限積の収束と展開の正当化も別途証明する必要がある。実際、オイラー自身ものちに別の厳密な証明を与えている。本書の§3.4では、こうした無限積のギャップを回避して有限次多項式$P_m(X)$だけを用いる初等証明を与え、無限積$\frac{\sin\pi z}{\pi z} = \prod_{n=1}^\infty (1 - z^2/n^2)$そのものは<!--ch:argument-products-->[第9章](../outline.md#ch-argument-products)<!--/ch-->で複素解析の主役として厳密に証明する。

#### 3. 1737年、級数に「エラトステネスの篩」を掛ける——オイラー積の誕生

バーゼル問題を解決してからわずか1年半後の1737年4月25日、オイラーはアカデミーでの発表論文（[`[Eul1737]`](../references/bibliography.md#bib-eul1737)）において、さらに数論の歴史を変える発見を報告した。現代の教科書では「右辺の$\prod_p (1 - p^{-s})^{-1}$を展開して左辺の$\sum n^{-s}$を導く」と説明されることが多いが、オイラー自身の思考はその逆向きであり、**左辺の和からスタートして無限級数に篩を掛ける計算**——すなわち古代ギリシアの**エラトステネス**（Eratosthenes）の篩の解析版——だった。

その篩の計算を実数$s > 1$に対する現代的な再構成として辿ってみよう。まず$S = 1 + \frac{1}{2^s} + \frac{1}{3^s} + \frac{1}{4^s} + \frac{1}{5^s} + \frac{1}{6^s} + \cdots$とおき、両辺に$\frac{1}{2^s}$を掛けて元の式から引く：

$$
\left(1 - \frac{1}{2^s}\right)S = 1 + \frac{1}{3^s} + \frac{1}{5^s} + \frac{1}{7^s} + \frac{1}{9^s} + \frac{1}{11^s} + \cdots.
$$

すると、すべての偶数（$2$の倍数）が一掃される。次にこの新しい級数に$\frac{1}{3^s}$を掛けて引くことで$3$の倍数をすべて消し去り、

$$
\left(1 - \frac{1}{3^s}\right)\left(1 - \frac{1}{2^s}\right)S = 1 + \frac{1}{5^s} + \frac{1}{7^s} + \frac{1}{11^s} + \frac{1}{13^s} + \cdots
$$

を得る。同様にして$P$以下のすべての素数の倍数を篩い落とすと、右辺で$1$のあとに残る項は$P$以下の素因数を持たない自然数$n > P$だけに限られるため、$s > 1$では残りの和が尾部和$\sum_{n > P} n^{-s}$で上から抑えられ、$P \to \infty$で$0$へ収束して右辺には$1$だけが残る。したがって

$$
\left(\prod_{p \in \mathcal{P}} \left(1 - \frac{1}{p^s}\right)\right) S = 1 \implies S = \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}}
$$

というオイラー積に到達する。オイラーは同じ論文の中で、18世紀当時の無限級数や無限大を扱う計算を通じて、この積と調和級数の発散から素数逆数和$\sum_p \frac{1}{p}$の発散（しかも極めてゆっくり発散すること）を見抜いた。その論法を$s \to 1+$の極限として現代的に厳密化したものが<!--ref:zeta-euler#cor-3-1|系 {n}.1-->[系 3.1](#cor-3-1)<!--/ref--> (3)である。離散的な整数論が連続的な解析学と結ばれた、解析的整数論のまさに誕生の瞬間であった。
:::
