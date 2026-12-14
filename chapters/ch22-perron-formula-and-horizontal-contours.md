# 第<!--chnum:perron-distributions-->22<!--/chnum-->章 鋭い階段を切り出す複素積分——打ち切りペロン公式と零点を避ける水平路評価

<!--ch:mellin..distributions-weil-->[第20章](./ch20-mellin-transform-and-smoothing.md)〜[第21章](./ch21-distributions-and-weil-explicit-formula.md)<!--/ch-->では、滑らかな試験関数 $w \in C_c^\infty((0, \infty))$ や $h \in \mathcal{D}(\mathbb{R})$ で素数和を「撫でる」ことにより、絶対収束のまま明示公式を証明した。

しかしいよいよ、私たちの本来の目標である**生の素数階段** $\psi_0(x) = \sum_{n \le x}' \Lambda(n)$（素数冪の位置で垂直に跳び、跳びの点では左右極限の平均をとる関数）そのものの明示公式と、<!--ch:pnt-->[第25章](../outline.md#ch-pnt)<!--/ch-->の**素数定理の証明**へ踏み込む時が来た。

この「鋭い階段」を切り出すために、積分核を滑らかな $\widetilde{w}(s)$ から生の $\frac{1}{s}$ へ取り替えると、何が難しくなるのだろうか。

$$
\frac{1}{2\pi i}\int_{(c)} \frac{y^s}{s}\,ds = \begin{cases} 1 & (y > 1), \\ \frac{1}{2} & (y = 1), \\ 0 & (0 < y < 1) \end{cases}
$$

は美しい不連続階段を切り出すが、$\lvert s\rvert^{-1} = (c^2 + t^2)^{-1/2}$ は縦方向に**絶対可積分ではない**（$\int_{-\infty}^\infty \frac{dt}{\sqrt{c^2 + t^2}} = \infty$）。そのため無限積分 $\int_{c - i\infty}^{c + i\infty}$ のままディリクレ級数と項別積分を交換することはできず、必ず高さ $T$ で有限に打ち切った積分 $\int_{c - iT}^{c + iT}$ に対する定量的誤差評価——**打ち切りペロン公式**（truncated Perron formula）——から出発しなければならない。

さらに打ち切った長方形の積分路を左へ動かすとき、上下の水平辺 $\operatorname{Im}(s) = \pm T_*$ は非自明零点の近くを横切るため、$\widetilde{w}$ の急減衰に頼った<!--ch:distributions-weil-->[第21章](./ch21-distributions-and-weil-explicit-formula.md)<!--/ch-->とは桁違いに鋭い局所評価が必要になる。本章では、**打ち切りペロン公式**・**ランダウの局所部分分数表示による水平路評価**・**左半平面評価**を一歩も飛ばさずに組み上げ、次章のフォン・マンゴルトの明示公式と素数定理へ直結する**打ち切り明示公式**を完成させる。

---

<a id="sec-22-1"></a>
## §22.1 不連続積分と打ち切りペロン公式の完全証明

::: prereq
### 一様収束と項別積分 | <!--ref:zeta-euler#thm-3-1|第{n}章 §{n}.1 定理 {n}.1-->[第3章 §3.1 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref-->
有限閉区間上の広義ではない一様収束級数の項別積分可能性（ワイエルシュトラスのM判定法）。
### 留数定理とコーシーの積分定理 | <!--ref:cauchy-integral#thm-6-2|第{n}章 §{n}.2 定理 {n}.2-->[第6章 §6.2 定理 6.2](./ch06-cauchy-integral-and-analyticity.md#thm-6-2)<!--/ref-->・<!--ref:residues#thm-8-3|第{n}章 §{n}.3 定理 {n}.3-->[第8章 §8.3 定理 8.3](./ch08-laurent-series-and-residues.md#thm-8-3)<!--/ref-->
単一閉曲線・区分的滑らか路上の積分路変形と $s = 0$ の留数計算。
### チェビシェフの不等式と $\zeta'/\zeta$ の級数 | <!--ref:prime-map#thm-2-2|第{n}章 §{n}.2 定理 {n}.2-->[第2章 §2.2 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.3 定理 {n}.5-->[第7章 §7.3 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->
$\psi(x) \asymp x$ と $\operatorname{Re}(s) > 1$ 上の $-\zeta'(s)/\zeta(s) = \sum_{n=1}^\infty \Lambda(n)n^{-s}$。
:::

まず核となる単一の項 $\frac{1}{2\pi i}\int_{c - iT}^{c + iT} \frac{y^s}{s}\,ds$ が、$y > 1,\ y = 1,\ 0 < y < 1$ のそれぞれで真の値 $1,\ \frac{1}{2},\ 0$ にどれだけの誤差で近づくかを完全に押さえよう。なぜ誤差項に $\min\!\left(1,\, \frac{1}{T\lvert\log y\rvert}\right)$ という「$y$ が $1$ に近いときは $1$、遠いときは $\frac{1}{T\lvert\log y\rvert}$」という2段構えの切り替えが現れるのかに注目してほしい<!--mn:mn-22-1-->。

::: margin mn-22-1 | 円弧と長方形の使い分け | $\min\!\left(1,\, \frac{1}{T\lvert\log y\rvert}\right)$
直線分 $[c - iT, c + iT]$ を「長方形」で閉じると水平辺の長さは無限ですが分母 $\lvert\sigma \pm iT\rvert \ge T$ を得て $1/(T\lvert\log y\rvert)$ の評価が出ます。一方「半径 $R = \sqrt{c^2 + T^2}$ の円弧」で閉じると $y$ が $1$ にどれほど近くても被積分関数が $R^{-1}$ に保たれ、定数 $1$ で抑えられるのです。
:::

<a id="lem-22-1"></a>
> **補題 22.1（打ち切り不連続積分の厳密誤差評価）**
> 実数 $c > 0,\ T > 0$ および $y > 0$ に対し、
>
> $$
> \begin{aligned}
> I(y; c, T) &:= \frac{1}{2\pi i}\int_{c - iT}^{c + iT} \frac{y^s}{s}\,ds, \\
> \delta(y) &:= \begin{cases} 1 & (y > 1), \\ \frac{1}{2} & (y = 1), \\ 0 & (0 < y < 1) \end{cases}
> \end{aligned}
> $$
>
> とおく。このとき次が成り立つ：
>
> 1. $y > 1$ のとき
>    $$
>    \bigl\lvert I(y; c, T) - 1\bigr\rvert \le y^c \min\!\left(1,\, \frac{1}{\pi T\log y}\right).
>    $$
> 2. $0 < y < 1$ のとき
>    $$
>    \bigl\lvert I(y; c, T)\bigr\rvert \le y^c \min\!\left(1,\, \frac{1}{\pi T\lvert\log y\rvert}\right).
>    $$
> 3. $y = 1$ のとき $I(1; c, T) = \frac{1}{\pi}\arctan\!\left(\frac{T}{c}\right)$ であり、
>    $$
>    \left\lvert I(1; c, T) - \frac{1}{2}\right\rvert
>    = \frac{1}{\pi}\arctan\!\left(\frac{c}{T}\right)
>    \le \min\!\left(\frac{1}{2},\, \frac{c}{\pi T}\right).
>    $$

**証明.** **(1) $y > 1$ の場合.** まず $\frac{1}{\pi T\log y}$ の上界を示す。任意の $\sigma_0 > 0$ をとり、右辺 $c$、左辺 $-\sigma_0$、上下 $\pm iT$ の長方形の正の向きの境界を $\Gamma_{\sigma_0}$ とすると、内部には $s = 0$ の1位の極（$\frac{y^s}{s}$ の留数は $y^0 = 1$）のみが含まれるため、留数定理（<!--ref:residues#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-laurent-series-and-residues.md#thm-8-3)<!--/ref-->）より

$$
I(y; c, T) - 1
= -\frac{1}{2\pi i}\int_{c + iT}^{-\sigma_0 + iT} \frac{y^s}{s}\,ds
- \frac{1}{2\pi i}\int_{-\sigma_0 + iT}^{-\sigma_0 - iT} \frac{y^s}{s}\,ds
- \frac{1}{2\pi i}\int_{-\sigma_0 - iT}^{c - iT} \frac{y^s}{s}\,ds.
$$

上下2つの水平辺上では $\lvert\sigma \pm iT\rvert \ge T$ かつ $\lvert y^{\sigma \pm iT}\rvert = y^\sigma$ であるから、各水平辺積分の絶対値は

$$
\frac{1}{2\pi T}\int_{-\sigma_0}^{c} y^\sigma\,d\sigma
= \frac{y^c - y^{-\sigma_0}}{2\pi T\log y}
\le \frac{y^c}{2\pi T\log y}
$$

で抑えられる。一方、左辺の垂直積分は区間長 $2T$ 上で $\lvert s\rvert \ge \sigma_0$ より絶対値高々 $\frac{2T}{2\pi\sigma_0} y^{-\sigma_0}$ となり、$y > 1$ ゆえ $\sigma_0 \to +\infty$ で $0$ に収束する。2つの水平辺を合わせれば $\lvert I(y; c, T) - 1\rvert \le \frac{y^c}{\pi T\log y}$ を得る。

次に $y^c$ の上界を示す。原点中心で両端点 $c \pm iT$ を通る円（半径 $R := \sqrt{c^2 + T^2}$）の左側の円弧 $\mathcal{C}_L := \{R e^{i\theta} : \theta_0 \le \theta \le 2\pi - \theta_0\}$（ただし $c + iT = R e^{i\theta_0},\ \theta_0 \in (0, \frac{\pi}{2})$）を考え、線分 $[c - iT, c + iT]$ と $\mathcal{C}_L$ で囲まれた正の向きの閉曲線に留数定理を適用する。円弧の左内部に $s = 0$ が入るので、

$$
I(y; c, T) - 1
= -\frac{1}{2\pi i}\int_{\mathcal{C}_L} \frac{y^s}{s}\,ds.
$$

$\mathcal{C}_L$ 上で $s = R e^{i\theta}$ の実部は $R\cos\theta \le R\cos\theta_0 = c$（$\theta \in [\theta_0, 2\pi - \theta_0]$ より）、$y > 1$ ゆえ $\lvert y^s\rvert = y^{R\cos\theta} \le y^c$ であり、弧長要素と $ds = i R e^{i\theta}\,d\theta$ より

$$
\bigl\lvert I(y; c, T) - 1\bigr\rvert
\le \frac{1}{2\pi}\int_{\theta_0}^{2\pi - \theta_0} y^c\,d\theta
= \frac{2\pi - 2\theta_0}{2\pi}\,y^c
\le y^c.
$$

両者を合わせれば (1) が成立する。

**(2) $0 < y < 1$ の場合.** まったく同様に右半平面側へ変形する（極 $s = 0$ は外部にあるため留数項は $0$）。右辺 $\sigma_0 > c$ の長方形では上下水平辺の絶対値がそれぞれ $\frac{1}{2\pi T}\int_c^{\sigma_0} y^\sigma\,d\sigma \le \frac{y^c}{2\pi T\lvert\log y\rvert}$（$\log y < 0$ より）、右垂直辺は $\frac{T}{\pi\sigma_0} y^{\sigma_0} \xrightarrow{\sigma_0 \to \infty} 0$ となるため $\lvert I(y; c, T)\rvert \le \frac{y^c}{\pi T\lvert\log y\rvert}$。また右側円弧 $\mathcal{C}_R := \{R e^{i\theta} : -\theta_0 \le \theta \le \theta_0\}$（$\operatorname{Re}(s) = R\cos\theta \ge c$ ゆえ $0 < y < 1$ で $\lvert y^s\rvert \le y^c$）上へコーシーの積分定理（<!--ref:cauchy-integral#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-cauchy-integral-and-analyticity.md#thm-6-2)<!--/ref-->）で移せば $\lvert I(y; c, T)\rvert \le \frac{2\theta_0}{2\pi}y^c \le \frac{1}{2}y^c \le y^c$ となる。よって (2) が成り立つ。

**(3) $y = 1$ の場合.** $s = c + it$（$-T \le t \le T,\ ds = i\,dt$）を直接代入すると、奇関数 $t/(c^2 + t^2)$ の積分が消えて

$$
\begin{aligned}
I(1; c, T)
&= \frac{1}{2\pi}\int_{-T}^{T} \frac{1}{c + it}\,dt \\
&= \frac{1}{2\pi}\int_{-T}^{T} \frac{c - it}{c^2 + t^2}\,dt \\
&= \frac{1}{\pi}\int_{0}^{T} \frac{c}{c^2 + t^2}\,dt
= \frac{1}{\pi}\arctan\!\left(\frac{T}{c}\right).
\end{aligned}
$$

$u := \frac{T}{c} > 0$ に対し $\frac{\pi}{2} - \arctan u = \arctan\!\left(\frac{1}{u}\right) = \arctan\!\left(\frac{c}{T}\right) \le \min\!\left(\frac{\pi}{2}, \frac{c}{T}\right)$（$x \ge 0$ で $\arctan x \le x$）ゆえ、$\lvert I(1; c, T) - \frac{1}{2}\rvert = \frac{1}{\pi}\arctan\!\left(\frac{c}{T}\right) \le \min\!\left(\frac{1}{2}, \frac{c}{\pi T}\right)$ となる。$\blacksquare$

いま証明した <!--ref:perron-distributions#lem-22-1|補題 {n}.1-->[補題 22.1](#lem-22-1)<!--/ref--> を一般の絶対収束ディリクレ級数と $-\frac{\zeta'(s)}{\zeta(s)}$ へ流し込めば、**打ち切りペロン公式**が「任意の範囲で一様な定量評価」と「固定点・素数冪不含コンパクト区間上の精密評価」の両面で直ちに得られる！

<a id="thm-22-1"></a>
> **定理 22.1（打ち切りペロン公式）**
> 1. **一般ディリクレ級数版**
>    複素数列 $(a_n)_{n \ge 1}$ のディリクレ級数 $F(s) := \sum_{n=1}^\infty a_n n^{-s}$ が実数 $c > 0$ において絶対収束する（$\sum_{n=1}^\infty \lvert a_n\rvert n^{-c} < \infty$）とする。このとき任意の $x > 0,\ T > 0$ に対して
>    $$
>    \sum_{n \le x}' a_n
>    = \frac{1}{2\pi i}\int_{c - iT}^{c + iT} F(s)\,\frac{x^s}{s}\,ds + E_F(x, T)
>    $$
>    が成り立ち、誤差 $E_F(x, T)$ は次のように上から抑えられる（ただし $x \in \mathbb{N}$ で $a_x$、$x \notin \mathbb{N}$ で $a_x := 0$ とする）：
>    $$
>    \bigl\lvert E_F(x, T)\bigr\rvert
>    \le \sum_{\substack{n \ge 1 \\ n \ne x}} \lvert a_n\rvert \left(\frac{x}{n}\right)^c \min\!\left(1,\, \frac{1}{\pi T\lvert\log(x/n)\rvert}\right)
>    + \lvert a_x\rvert\min\!\left(\frac{1}{2},\, \frac{c}{\pi T}\right).
>    $$
> 2. **チェビシェフ関数 $\psi_0(x)$ の打ち切りペロン表示（一様形および局所形）**
>    - **(A) 全領域 $(x \ge 2,\ T \ge 2)$ における一様評価**
>      $c := 1 + \frac{1}{\log x}$ とおくと、すべての $x \ge 2$ と $T \ge 2$ に対して一様に
>      $$
>      \psi_0(x)
>      = \frac{1}{2\pi i}\int_{c - iT}^{c + iT} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^s}{s}\,ds
>      + O\!\left(\frac{x(\log x)^2}{T} + (\log x)\min\!\left(1,\, \frac{x}{T\langle x\rangle}\right)\right)
>      $$
>      が成り立つ（ただし $\langle x\rangle := \min\{\lvert x - n\rvert : n \in \mathbb{N}_{\ge 2},\ n \ne x\}$ とし、特に半整数 $x = N + \frac{1}{2}$ では $\langle x\rangle = \frac{1}{2}$ ゆえ誤差は $O\!\left(\frac{x(\log x)^2}{T}\right)$ となる）。
>    - **(B) 固定 $x > 1$ および素数冪を含まないコンパクト区間上の評価**
>      任意の固定された $c > 1$ に対して、まず個別の $x > 1$ を固定すると $T \ge 2$ で $E(x, T) = O_{x, c}(1/T)$ となる。さらに素数冪を1つも含まない任意の有界閉区間 $[a, b] \subset (1, \infty)$ 上では、$x \in [a, b]$ に関して一様に
>      $$
>      \psi_0(x)
>      = \frac{1}{2\pi i}\int_{c - iT}^{c + iT} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^s}{s}\,ds
>      + O_{a, b, c}\!\left(\frac{1}{T}\right)
>      $$
>      が成り立つ。

**証明.** **(1)** 線分 $s = c + it$（$t \in [-T, T]$）上で各 $n \ge 1$ に対して $\lvert a_n n^{-s} \frac{x^s}{s}\rvert \le \frac{x^c}{c} \frac{\lvert a_n\rvert}{n^c}$ であり、$\sum_{n=1}^\infty \frac{\lvert a_n\rvert}{n^c} < \infty$ ゆえ、級数 $\sum_{n=1}^\infty a_n \frac{(x/n)^s}{s}$ は有界閉区間 $t \in [-T, T]$ 上で絶対かつ一様収束する。よってワイエルシュトラスの項別積分定理（<!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref--> (2)）により積分と無限和を交換でき、

$$
\frac{1}{2\pi i}\int_{c - iT}^{c + iT} F(s)\,\frac{x^s}{s}\,ds
= \sum_{n = 1}^{\infty} a_n\,I\!\left(\frac{x}{n}; c, T\right).
$$

ここで中点規約 $\sum_{n \le x}' a_n = \sum_{n = 1}^\infty a_n \delta(x/n)$ との差をとって <!--ref:perron-distributions#lem-22-1|補題 {n}.1-->[補題 22.1](#lem-22-1)<!--/ref--> を各項 $y = x/n$ に適用すれば、求める上界が直ちに従う。

**(2)** <!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> より $a_n = \Lambda(n)$ のディリクレ級数は $F(s) = -\frac{\zeta'(s)}{\zeta(s)}$（$\operatorname{Re}(s) > 1$ で絶対収束）である。

まず **(A)** を証明するため $x \ge 2,\ T \ge 2$ と $c = 1 + \frac{1}{\log x}$ をとる。このとき $x^c = e \cdot x$、かつすべての $u > 0$ で $\sum_{n=2}^\infty \frac{\Lambda(n)}{n^c} = -\frac{\zeta'(c)}{\zeta(c)}$ は定数で抑えられる（実際 $c - 1 = \frac{1}{\log x}$ で極 $1/(c - 1)$ の挙動から $-\frac{\zeta'(c)}{\zeta(c)} \le \frac{1}{c - 1} + O(1) \ll \log x$ であり、$\zeta'(c)/\zeta(c) = -\sum_{n=2}^\infty \Lambda(n)n^{-c}$ に積分比較か部分和分を適用すれば $\sum_{n=2}^\infty \frac{\Lambda(n)}{n^c} \ll \frac{1}{c - 1} = \log x$ となる<!--mn:mn-22-2-->）。

::: margin mn-22-2 | $-\zeta'(c)/\zeta(c) \ll \log x$ の初等的導出 | $\sum_{n=2}^\infty \frac{\Lambda(n)}{n^c} \ll \frac{1}{c - 1} = \log x$
<!--ref:prime-map#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref--> の $\psi(t) \le C t$ を用いて部分和分を行うと、$\sum_{n=2}^\infty \frac{\Lambda(n)}{n^c} = c\int_2^\infty \frac{\psi(t)}{t^{c+1}}\,dt \le C c\int_1^\infty t^{-c}\,dt = \frac{Cc}{c - 1}$ となり、$c = 1 + 1/\log x \le 1 + 1/\log 2$ から即座に $O(\log x)$ が得られます。
:::

そこで (1) の和を $n$ の範囲で次の3つに分解する：
1. **$n \le \frac{x}{2}$ または $n \ge 2x$ の範囲**
   このとき $\lvert\log(x/n)\rvert \ge \log 2$ ゆえ、寄与の和は
   $$
   \sum_{\substack{n \le x/2 \\ \text{or } n \ge 2x}} \frac{\Lambda(n)}{\pi T\log 2} \left(\frac{x}{n}\right)^c
   \le \frac{e\,x}{\pi T\log 2}\sum_{n = 2}^{\infty} \frac{\Lambda(n)}{n^c}
   \ll \frac{x\log x}{T}.
   $$
2. **$\frac{x}{2} < n < 2x$（ただし $n \ne x$）の範囲**
   この範囲でまず $x$ に最も近い整数 $n_0$（$n_0 \ne x,\ \lvert x - n_0\rvert = \langle x\rangle$）1個だけを取り出す。もし $\frac{x}{2} < n_0 < 2x$ なら $\frac{x}{n_0} \in (\frac{1}{2}, 2)$ であり、また初等不等式 $\lvert\log(1 + u)\rvert \ge \frac{\lvert u\rvert}{2}$（$u \in [-\frac{1}{2}, 1]$）を $u = \frac{n_0 - x}{x}$ へ適用すると $\lvert\log(x/n_0)\rvert = \lvert\log(n_0/x)\rvert \ge \frac{\lvert x - n_0\rvert}{2x} = \frac{\langle x\rangle}{2x}$ となる（実際 $\frac{x}{n_0} > 1$ では $\log(x/n_0) = -\log(1 - \frac{x-n_0}{x}) \ge \frac{x-n_0}{x}$、$\frac{x}{n_0} < 1$ では $\log(n_0/x) = \log(1 + \frac{n_0-x}{x}) \ge \frac{n_0-x}{2x}$ ゆえ常に $\lvert\log(x/n_0)\rvert \ge \frac{\langle x\rangle}{2x}$ が成り立つ）。また $n_0 < 2x$ より $\Lambda(n_0)(x/n_0)^c \le 2^c \log(2x) \ll \log x$ であるから、$n_0$ の寄与は
   $$
   \ll (\log x)\min\!\left(1,\, \frac{x}{T\langle x\rangle}\right)
   $$
   で抑えられる（また $x = n_0'$ が整数の場合、$x$ 自身の項 $\Lambda(x)\min(\frac{1}{2}, \frac{c}{\pi T}) \le (\log x)\min(\frac{1}{2}, \frac{c}{\pi T})$ も $\frac{x}{T\langle x\rangle} \ge \frac{x}{T} \ge \frac{2}{T}$ ゆえ上項と $\frac{x(\log x)^2}{T}$ の和へ吸収される）。

   残りの $\frac{x}{2} < n < 2x$（$n \ne x,\ n \ne n_0$）の整数は、$r := \lfloor\lvert x - n\rvert\rfloor$ と番号づけると各 $r \ge 1$ に対して高々2個（$x$ の左と右に1個ずつ）しか存在せず、$\lvert x - n\rvert \ge \max(1, \frac{r}{2})$、したがって $\lvert\log(x/n)\rvert \ge \frac{\lvert x - n\rvert}{2x} \ge \frac{r}{4x}$ となる！ さらにこの範囲のすべての $n$ で $\Lambda(n)(x/n)^c \le 2^c\log(2x) \ll \log x$ であり、整数の個数が高々 $2x$ ゆえ $1 \le r \le 2x$ の調和和から
   $$
   \sum_{\substack{x/2 < n < 2x \\ n \ne x, n_0}} \Lambda(n)\left(\frac{x}{n}\right)^c \frac{1}{\pi T\lvert\log(x/n)\rvert}
   \ll \frac{x\log x}{T} \sum_{1 \le r \le 2x} \frac{1}{r}
   \ll \frac{x(\log x)^2}{T}
   $$
   を得る。

以上1, 2を合算すれば (A) が完全に証明された！

最後に **(B)** を確かめる。任意の $c > 1$ を固定する。まず $x > 1$ を1つ固定すると、集合 $\{\lvert\log(x/n)\rvert : n \ge 2,\ n \ne x\}$ には正の最小値 $\delta_x > 0$（$\min_{n \ne x}\lvert\log(x/n)\rvert > 0$）が存在するから、(1) の右辺は $x = p^k$ のときの項 $\Lambda(x)\frac{c}{\pi T}$ も含めて $\le \frac{x^c}{\pi T\delta_x}\sum_{n=2}^\infty \frac{\Lambda(n)}{n^c} + \frac{c\log x}{\pi T} = O_{x, c}(1/T)$ となる。さらに $[a, b] \subset (1, \infty)$ が素数冪を1つも含まないとき、各素数冪 $n = p^k \ge 2$ と任意の $x \in [a, b]$ について $\lvert x - n\rvert \ge \min(\mathrm{dist}(a, \mathcal{P}_{\mathrm{pow}}),\, \mathrm{dist}(b, \mathcal{P}_{\mathrm{pow}}))$（あるいは離散閉集合 $\mathcal{P}_{\mathrm{pow}} = \{p^k : p\text{素数}, k \ge 1\}$ とコンパクト集合 $[a, b]$ との距離）は正の定数 $d_{a,b} > 0$ 以上であり、$a \le x \le b$ より $\lvert\log(x/n)\rvert$ も $[a, b]$ 上一様に正定数 $\eta_{a, b} > 0$ 以上となる。しかも $\Lambda(x) = 0$（$x \in [a, b]$ 上）であるから、すべての $x \in [a, b]$ で一様に

$$
\bigl\lvert E_\Lambda(x, T)\bigr\rvert
\le \frac{b^c}{\pi T\eta_{a, b}} \sum_{n = 2}^{\infty} \frac{\Lambda(n)}{n^c}
= O_{a, b, c}\!\left(\frac{1}{T}\right)
$$

が成り立つ。$\blacksquare$

<a id="fig-22-01"></a>
::: figure fig-22-01 対話型図解 22.1：打ち切りペロン積分の高さ $T$ による振動とギブズ現象（未実装）
1. テスト値 $x$（例：$x = 12.5$ の連続点と $x = 13.0$ の素数ジャンプ点）と打ち切り高さ $T \in [5, 200]$ を変化させ、複素線積分 $\frac{1}{2\pi i}\int_{c - iT}^{c + iT}(-\frac{\zeta'}{\zeta}(s))\frac{x^s}{s}\,ds$ の値が $T \to \infty$ で $\psi_0(x)$ へ近づく様子を確認しよう。
2. 特に $x = 13$ のすぐ前後で曲線がオーバーシュート（ギブズ現象）を起こしながら、跳びの点 $x = 13$ ではちょうど中点 $\psi_0(13) = \psi(13-) + \frac{1}{2}\log 13$ へ収束していく姿を比較しよう。
:::

---

<a id="sec-22-2"></a>
## §22.2 零点の隙間を通る「良い高さ $T_*$」と水平路上の $-\zeta'/\zeta$ 評価

::: prereq
### $\zeta'/\zeta$ の部分分数展開と局所密度 | <!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref-->・<!--ref:zeros#thm-16-3|定理 {n}.3-->[定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref-->
$-\frac{\zeta'(s)}{\zeta(s)}$ の部分分数展開と、単位高さ $[T, T + 1]$ 内の非自明零点個数上界 $N(T + 1) - N(T) = O(\log T)$。
### 複素スターリング公式と $\Gamma'/\Gamma$ | <!--ref:stirling-jensen#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref-->
角領域 $\lvert\arg s\rvert \le \pi - \delta$ 上での $\Gamma'(s)/\Gamma(s) = \operatorname{Log}s + O_\delta(\lvert s\rvert^{-1})$。
:::

打ち切りペロン公式で切り出した線積分 $\frac{1}{2\pi i}\int_{c - iT}^{c + iT} \bigl(-\frac{\zeta'(s)}{\zeta(s)}\bigr)\frac{x^s}{s}\,ds$ の積分路を左半平面へ押し出し、$s = 1$ や非自明零点 $\rho$ の留数を拾い上げるには、上下の水平辺 $[-1, c] \pm iT_*$ 上での積分が $T \to \infty$ で十分小さく抑えられることを示さねばならない。

任意の高さ $T$ で水平線を引くと、ちょうど非自明零点の真横（極のすぐ近く）をかすめてしまい $-\frac{\zeta'}{\zeta}$ が巨大化する危険がある。そこで<!--ref:distributions-weil#lem-21-1|第{n}章 補題 {n}.1-->[第21章 補題 21.1](./ch21-distributions-and-weil-explicit-formula.md#lem-21-1)<!--/ref-->の考え方を任意の実数 $T \ge 2$ に精密化し、**ランダウの局所部分分数展開**を経て水平積分評価を一気に完成させよう。

<a id="thm-22-2"></a>
> **定理 22.2（ランダウの局所部分分数表示と水平積分路の評価）**
> 1. **ランダウの局所部分分数展開**
>    $-1 \le \sigma \le 2$ かつ $\lvert t\rvert \ge 2$ を満たす点 $s = \sigma + it$ がゼータの零点でないとき、一様に
>    $$
>    \frac{\zeta'(\sigma + it)}{\zeta(\sigma + it)}
>    = \sum_{\lvert t - \gamma\rvert \le 1} \frac{1}{s - \rho} + O\bigl(\log\lvert t\rvert\bigr)
>    $$
>    が成り立つ（和は $\lvert t - \gamma\rvert \le 1$ を満たす非自明零点 $\rho = \beta + i\gamma$ を重複度込みでわたり、暗黙定数は絶対定数である）。
> 2. **「良い高さ $T_*$」の存在と臨界帯横断評価**
>    絶対定数 $C_1, c_0 > 0$ が存在し、任意の実数 $T \ge 2$ に対して区間 $(T, T + 1)$ の中に高さ $T_*$ が存在して次を満たす：
>    - すべての非自明零点 $\rho = \beta + i\gamma$ に対して $\lvert T_* - \gamma\rvert \ge \frac{c_0}{\log T}$。
>    - 水平線分 $-1 \le \sigma \le 2$ 上のすべての点 $s = \sigma \pm i T_*$ で
>      $$
>      \left\lvert \frac{\zeta'(\sigma \pm i T_*)}{\zeta(\sigma \pm i T_*)}\right\rvert
>      \le C_1 (\log T)^2.
>      $$
> 3. **水平線分 $[-1, c] \pm i T_*$ 上の積分評価**
>    - $x \ge 2,\ T \ge 2$ で $c = 1 + \frac{1}{\log x}$ ととるとき（$c \le 2$ となる範囲、すなわち $x \ge e$ の範囲では常に $-1 \le \sigma \le c \le 2$ であり、$2 \le x < e$ でも $-\frac{\zeta'}{\zeta}$ は $\sigma \in [2, c]$ 上有界ゆえ同様に成立）、
>      $$
>      \left\lvert \frac{1}{2\pi i}\int_{-1 \pm i T_*}^{c \pm i T_*} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^s}{s}\,ds \right\rvert
>      \ll \frac{x(\log T)^2}{T\log x}.
>      $$
>    - 任意の固定された $c \in (1, 2]$ とコンパクト区間 $[a, b] \subset (1, \infty)$ に対しては、すべての $x \in [a, b]$ と $T \ge 2$ で一様に
>      $$
>      \left\lvert \frac{1}{2\pi i}\int_{-1 \pm i T_*}^{c \pm i T_*} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^s}{s}\,ds \right\rvert
>      \ll_{a, b, c} \frac{(\log T)^2}{T}
>      $$
>      が成り立つ。

**証明.** **(1)** $\zeta(\bar{s}) = \overline{\zeta(s)}$ より $t \ge 2$ について示せば十分である。$s = \sigma + it$（$-1 \le \sigma \le 2,\ t \ge 2$）に対し基準点 $s_0 := 2 + it$ をとる。<!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (3) 第1式を $s$ と $s_0$ で差し引くと、

$$
\begin{aligned}
\frac{\zeta'(s)}{\zeta(s)}
&= \frac{\zeta'(s_0)}{\zeta(s_0)} + \left(\frac{1}{s_0 - 1} - \frac{1}{s - 1}\right) \\
&\quad + \frac{1}{2}\left(\frac{\Gamma'(\frac{s_0}{2} + 1)}{\Gamma(\frac{s_0}{2} + 1)} - \frac{\Gamma'(\frac{s}{2} + 1)}{\Gamma(\frac{s}{2} + 1)}\right) \\
&\quad + \sum_{\rho} \left(\frac{1}{s - \rho} - \frac{1}{s_0 - \rho}\right).
\end{aligned}
$$

右辺第1項から第3項までは <!--ref:distributions-weil#lem-21-1|第{n}章 補題 {n}.1-->[第21章 補題 21.1](./ch21-distributions-and-weil-explicit-formula.md#lem-21-1)<!--/ref--> (1) とまったく同じく $O(\log t)$ で抑えられる（$\lvert\zeta'(2+it)/\zeta(2+it)\rvert = O(1),\ \lvert s-1\rvert \ge t \ge 2,\ \operatorname{Re}(\frac{s}{2}+1) \ge \frac{1}{2}$ より <!--ref:stirling-jensen#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref--> (3) で $O(\log t)$）。

第4項の零点和を $\lvert t - \gamma\rvert \le 1$ と $\lvert t - \gamma\rvert > 1$ に分ける。まず $\lvert t - \gamma\rvert > 1$ の部分では $\lvert s - s_0\rvert = 2 - \sigma \le 3$、$\lvert s - \rho\rvert \ge \lvert t - \gamma\rvert$、$\lvert s_0 - \rho\rvert \ge \max(2 - \beta, \lvert t - \gamma\rvert) \ge \lvert t - \gamma\rvert$ ゆえ $\lvert \frac{1}{s-\rho} - \frac{1}{s_0-\rho}\rvert \le \frac{3}{(t - \gamma)^2}$ となり、<!--ref:zeros#thm-16-3|第{n}章 定理 {n}.3-->[第16章 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref--> (3) の単位区間零点個数上界 $O(\log(\lvert\gamma\rvert + 2))$ と $\sum_{k=1}^\infty \frac{\log(t + k + 2)}{k^2} \ll \log t$ により $O(\log t)$ で抑えられる。一方 $\lvert t - \gamma\rvert \le 1$ の部分では $\lvert s_0 - \rho\rvert \ge 2 - \beta > 1$ であり、零点個数が高々 $O(\log t)$ 個ゆえ $\sum_{\lvert t - \gamma\rvert \le 1} \frac{1}{\lvert s_0 - \rho\rvert} \ll \log t$ となる。したがって $\sum_{\lvert t - \gamma\rvert \le 1} \frac{1}{s - \rho}$ だけを残して他はすべて $O(\log t)$ に吸収される！

**(2)** 任意の実数 $T \ge 2$ に対し、区間 $[T, T + 1]$ 内の非自明零点の虚部の個数は <!--ref:zeros#thm-16-3|第{n}章 定理 {n}.3-->[第16章 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref--> (3) より高々 $A \log(T + 2)$ 個（$A > 0$ は絶対定数）である。$[T, T + 1]$ をそれら異なる虚部と両端点 $T, T + 1$ で細分して最大の無零点区間の中点を $T_* \in (T, T + 1)$ ととれば、鳩の巣原理によりすべての $\gamma$ に対し $\lvert T_* - \gamma\rvert \ge \frac{1}{2(\lfloor A\log(T+2)\rfloor + 1)} \ge \frac{c_0}{\log T}$ が成り立つ。

この $T_*$ に対して (1) を適用すると、$-1 \le \sigma \le 2$ で和 $\sum_{\lvert T_* - \gamma\rvert \le 1}$ の項数は高々 $O(\log T)$ 個、各項は $\lvert \sigma \pm i T_* - \rho\rvert^{-1} \le \lvert T_* - \gamma\rvert^{-1} \le \frac{\log T}{c_0}$ で抑えられるため、

$$
\left\lvert \frac{\zeta'(\sigma \pm i T_*)}{\zeta(\sigma \pm i T_*)}\right\rvert
\ll (\log T) \cdot \frac{\log T}{c_0} + \log T
\ll (\log T)^2
$$

が $-1 \le \sigma \le 2$ 上一様に成立する。

**(3)** $x \ge 2,\ T \ge 2,\ c = 1 + \frac{1}{\log x}$ の場合を示す。もし $2 \le x < e$ なら $2 < c \le 1 + \frac{1}{\log 2}$ となるが、$\sigma \in [2, c]$ の区間では $\lvert\zeta'(\sigma \pm iT_*)/\zeta(\sigma \pm iT_*)\rvert \le -\frac{\zeta'(2)}{\zeta(2)} = O(1)$ ゆえ、結局 $-1 \le \sigma \le c$ 全体で $\lvert\zeta'(s)/\zeta(s)\rvert \ll (\log T)^2$、さらに $\lvert s\rvert \ge T_* > T$ であるから

$$
\left\lvert \frac{1}{2\pi i}\int_{-1 \pm i T_*}^{c \pm i T_*} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^s}{s}\,ds \right\rvert
\ll \frac{(\log T)^2}{T}\int_{-1}^{c} x^\sigma\,d\sigma
= \frac{(\log T)^2}{T}\frac{x^c - x^{-1}}{\log x}
\ll \frac{x(\log T)^2}{T\log x}
$$

が得られる（$x^c = e\,x$ を用いた）。まったく同様に、固定 $c \in (1, 2]$ と $[a, b] \subset (1, \infty)$ では $\int_{-1}^c x^\sigma\,d\sigma \le \frac{b^c}{\log a} = O_{a, b, c}(1)$ より $O_{a, b, c}\!\left(\frac{(\log T)^2}{T}\right)$ を得る。$\blacksquare$

---

<a id="sec-22-3"></a>
## §22.3 左垂直線上の積分評価と打ち切り明示公式

::: prereq
### 安全な境界上の対数評価 | <!--ref:distributions-weil#lem-21-1|第{n}章 §{n}.3 補題 {n}.1-->[第21章 §21.3 補題 21.1](./ch21-distributions-and-weil-explicit-formula.md#lem-21-1)<!--/ref-->
$\operatorname{Re}(s) = -(2K + 1)$ および左半平面の水平線上での $\zeta'/\zeta$ の対数評価。
### 打ち切りペロン公式と水平評価 | <!--ref:perron-distributions#thm-22-1|§{n}.1 定理 {n}.1-->[§22.1 定理 22.1](#thm-22-1)<!--/ref-->・<!--ref:perron-distributions#thm-22-2|§{n}.2 定理 {n}.2-->[§22.2 定理 22.2](#thm-22-2)<!--/ref-->
$\psi_0(x)$ の打ち切りペロン積分表示と良い高さ $T_* \in (T, T+1)$ での水平積分評価。
:::

長方形の残る辺、すなわち左半平面 $\operatorname{Re}(s) \le -1$ に張り出した部分（奇負整数垂線 $\sigma = -(2K + 1)$ と左水平区間 $[-(2K + 1), -1] \pm i T_*$）の寄与を評価し、$K \to \infty$ で極限をとれば、いよいよ任意の高さ $T \ge 2$ に対する**打ち切り明示公式**が完成する！

<a id="lem-22-2"></a>
> **補題 22.2（左半平面の水平辺・垂直辺積分の評価と $K \to \infty$ 極限）**
> 任意の $x > 1$、任意の実数 $T \ge 2$ に対して <!--ref:perron-distributions#thm-22-2|定理 {n}.2-->[定理 22.2](#thm-22-2)<!--/ref--> (2) で選んだ高さ $T_* \in (T, T + 1)$、および任意の自然数 $K \in \mathbb{N}$ をとる。このとき：
>
> 1. **左垂直辺の消滅**
>    $$
>    \lim_{K \to \infty} \frac{1}{2\pi i}\int_{-(2K + 1) - i T_*}^{-(2K + 1) + i T_*} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^s}{s}\,ds = 0.
>    $$
> 2. **左水平区間の定量的上界**
>    $x \ge 2$ のとき $K$ に依らず一様に
>    $$
>    \left\lvert \frac{1}{2\pi i}\int_{-(2K + 1) \pm i T_*}^{-1 \pm i T_*} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^s}{s}\,ds \right\rvert
>    \ll \frac{\log T}{x\,T\log x} + \frac{1}{x\,T(\log x)^2}
>    \ll \frac{\log T}{x\,T},
>    $$
>    また任意の有界閉区間 $[a, b] \subset (1, \infty)$ 上では $x \in [a, b]$ と $K$ に関して一様に $O_a\!\left(\frac{\log T}{T}\right)$ が成り立つ。

**証明.** <!--ref:distributions-weil#lem-21-1|第{n}章 補題 {n}.1-->[第21章 補題 21.1](./ch21-distributions-and-weil-explicit-formula.md#lem-21-1)<!--/ref--> (2) と同じ計算（<!--ref:functional-equation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref--> の対数微分と $T_* \ge 2$ での $\lvert\cot(\frac{\pi s}{2})\rvert \le \coth\pi < 2$、$\sigma = -(2K + 1)$ での $\lvert\cot(\frac{\pi s}{2})\rvert \le 1$）により、左垂直辺 $\sigma = -(2K + 1)$ 上および左水平辺 $[-(2K + 1), -1] \pm i T_*$ 上で一様に

$$
\left\lvert \frac{\zeta'(s)}{\zeta(s)}\right\rvert
\le C_2 \log(\lvert s\rvert + 2)
$$

が成り立つ。

**(1)** 左垂直辺 $s = -(2K + 1) + it$（$-T_* \le t \le T_*$）上では $\lvert s\rvert \ge 2K + 1$ かつ $\lvert s\rvert \le 2K + 1 + T_*$ であるから、区間の長さ $2T_*$ 上で被積分関数の絶対値は $\le C_2 \frac{\log(2K + 3 + T_*)}{2K + 1} x^{-(2K + 1)}$ である。$x > 1$ より $\lim_{K \to \infty} x^{-(2K + 1)} \log(2K + 3 + T_*) = 0$ ゆえ、積分は $0$ に収束する。

**(2)** 水平線分 $s = \sigma \pm i T_*$（$-(2K + 1) \le \sigma \le -1$）上では $\lvert s\rvert \ge T_* > T$ かつ $\lvert s\rvert + 2 \le T + 3 + \lvert\sigma\rvert$ ゆえ、置換 $u = -\sigma \ge 1$ を行えば

$$
\left\lvert \frac{1}{2\pi i}\int_{-(2K + 1) \pm i T_*}^{-1 \pm i T_*} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^s}{s}\,ds \right\rvert
\le \frac{C_2}{2\pi T} \int_{1}^{\infty} \log(T + 3 + u)\,x^{-u}\,du.
$$

ここで $u \ge 1,\ T \ge 2$ に対して $T + 3 + u \le 3T(u + 1)$ より $\log(T + 3 + u) \le \log(3T) + u$ を用いると、部分積分 $\int_1^\infty x^{-u}\,du = \frac{1}{x\log x}$ および $\int_1^\infty u x^{-u}\,du = \frac{1}{x\log x} + \frac{1}{x(\log x)^2}$ より、$x \ge 2$ では $\log x \ge \log 2$ ゆえ $\ll \frac{\log T}{x T\log x} + \frac{1}{x T(\log x)^2} \ll \frac{\log T}{x T}$、また $x \in [a, b] \subset (1, \infty)$ では $x^{-u} \le a^{-u}$ と $\log a > 0$ より $O_a\!\left(\frac{\log T}{T}\right)$ を得る。$\blacksquare$

いま、打ち切りペロン公式（<!--ref:perron-distributions#thm-22-1|定理 {n}.1-->[定理 22.1](#thm-22-1)<!--/ref-->）、水平路評価（<!--ref:perron-distributions#thm-22-2|定理 {n}.2-->[定理 22.2](#thm-22-2)<!--/ref-->）、左半平面評価（<!--ref:perron-distributions#lem-22-2|補題 {n}.2-->[補題 22.2](#lem-22-2)<!--/ref-->）のすべてが一つの大定理へ合流する。特に注目すべきは、**「良い高さ $T_*$」から元の任意の実数 $T \ge 2$ へ戻すときの誤差も $O\!\left(\frac{x\log T}{T}\right)$ に過ぎず、全領域の主誤差 $O\!\left(\frac{x(\log(xT))^2}{T}\right)$ の中に跡形もなく吸収される**という美しい事実である！

<a id="thm-22-3"></a>
> **定理 22.3（打ち切り明示公式）**
> 1. **全領域 $(x \ge 2,\ T \ge 2)$ における一様形**
>    すべての $x \ge 2$ と任意の実数 $T \ge 2$ に対して、次の**打ち切り明示公式**が一様に成り立つ（ただし $\langle x\rangle := \min\{\lvert x - n\rvert : n \in \mathbb{N}_{\ge 2},\ n \ne x\}$）：
>    $$
>    \begin{aligned}
>    \psi_0(x)
>    &= x - \sum_{\lvert\gamma\rvert \le T} \frac{x^\rho}{\rho} - \frac{\zeta'(0)}{\zeta(0)} - \frac{1}{2}\log(1 - x^{-2}) \\
>    &\quad + O\!\left(\frac{x(\log(xT))^2}{T} + (\log x)\min\!\left(1,\, \frac{x}{T\langle x\rangle}\right)\right).
>    \end{aligned}
>    $$
>    とくに半整数 $x = N + \frac{1}{2}$ では $\langle x\rangle = \frac{1}{2}$ ゆえ、誤差項は単に $O\!\left(\frac{x(\log(xT))^2}{T}\right)$ となる（なお $-\frac{\zeta'(0)}{\zeta(0)} - \frac{1}{2}\log(1 - x^{-2}) = O(1)$ であり、定数 $-\frac{\zeta'(0)}{\zeta(0)} = -\log(2\pi)$ は <!--ch:explicit-formula-->[第23章](../outline.md#ch-explicit-formula)<!--/ch--> で確定する）。
> 2. **固定 $x > 1$ および素数冪を含まないコンパクト区間上の局所一様形**
>    任意の $x > 1$ を1つ固定するとき（$x$ が素数冪であっても構わない）、すべての $T \ge 2$ に対して
>    $$
>    \psi_0(x)
>    = x - \sum_{\lvert\gamma\rvert \le T} \frac{x^\rho}{\rho} - \frac{\zeta'(0)}{\zeta(0)} - \frac{1}{2}\log(1 - x^{-2})
>    + O_x\!\left(\frac{(\log T)^2}{T}\right)
>    $$
>    が成り立つ。さらに素数冪を1つも含まない任意の有界閉区間 $[a, b] \subset (1, \infty)$ 上では、誤差項 $O_{a, b}\!\left(\frac{(\log T)^2}{T}\right)$ が $x \in [a, b]$ に関して一様に成り立つ。

**証明.** まず与えられた $T \ge 2$ に対して <!--ref:perron-distributions#thm-22-2|定理 {n}.2-->[定理 22.2](#thm-22-2)<!--/ref--> (2) の良い高さ $T_* \in (T, T + 1)$ をとる。

**(1)** $x \ge 2$ と $c := 1 + \frac{1}{\log x}$ をとる。<!--ref:perron-distributions#thm-22-1|定理 {n}.1-->[定理 22.1](#thm-22-1)<!--/ref--> (2)(A) を高さ $T_*$ に対して適用すると（$T_* \asymp T$ ゆえ誤差項の $T_*$ は $T$ と同値である）、

$$
\psi_0(x)
= \frac{1}{2\pi i}\int_{c - i T_*}^{c + i T_*} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^s}{s}\,ds
+ O\!\left(\frac{x(\log x)^2}{T} + (\log x)\min\!\left(1,\, \frac{x}{T\langle x\rangle}\right)\right).
$$

ここで任意の自然数 $K \in \mathbb{N}$ をとり、右辺 $c$、左辺 $-(2K + 1)$、上下 $\pm i T_*$ で囲まれた長方形 $\Gamma_{K, T_*}$ を考える。境界上には極が存在せず、内部の1位の極とその留数はそれぞれ次の通りである<!--mn:mn-22-3-->：
- $s = 1$：$\zeta'/\zeta$ の主要部 $-\frac{1}{s - 1}$ より留数 $+\frac{x^1}{1} = x$。
- 非自明零点 $\rho = \beta + i\gamma$（$\lvert\gamma\rvert < T_*$）：重複度込みで留数 $-\frac{x^\rho}{\rho}$。
- $s = 0$：$\frac{x^s}{s}$ の極と正則値 $-\frac{\zeta'(0)}{\zeta(0)}$（<!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref--> (3) より $\zeta(0) \ne 0$、実際 <!--ref:continuation#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-2)<!--/ref--> で $\zeta(0) = -\frac{1}{2}$）より留数 $-\frac{\zeta'(0)}{\zeta(0)}$。
- 自明零点 $s = -2k$（$1 \le k \le K$）：<!--ref:functional-equation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref--> より単純零点ゆえ $-\frac{\zeta'(s)}{\zeta(s)} = -\frac{1}{s + 2k} + O(1)$ であり、留数は $-\frac{x^{-2k}}{-2k} = +\frac{x^{-2k}}{2k}$。

::: margin mn-22-3 | 自明零点留数和の符号と対数公式 | 留数は $-\frac{x^{-2k}}{-2k} = +\frac{x^{-2k}}{2k}$
マイナス符号が2つ打ち消し合うため、各 $s = -2k$ の留数は正の項 $+\frac{x^{-2k}}{2k}$ になります。したがって $K \to \infty$ の極限は $+\frac{1}{2}\sum_{k=1}^\infty \frac{(x^{-2})^k}{k} = -\frac{1}{2}\log(1 - x^{-2}) > 0$（正の値）に収束します。
:::

留数定理（<!--ref:residues#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-laurent-series-and-residues.md#thm-8-3)<!--/ref-->）より $\frac{1}{2\pi i}\int_{\Gamma_{K, T_*}} \bigl(-\frac{\zeta'(s)}{\zeta(s)}\bigr)\frac{x^s}{s}\,ds$ は上の留数の総和に等しい。<!--ref:perron-distributions#thm-22-2|定理 {n}.2-->[定理 22.2](#thm-22-2)<!--/ref--> (3) と <!--ref:perron-distributions#lem-22-2|補題 {n}.2-->[補題 22.2](#lem-22-2)<!--/ref--> (1), (2) により、$K \to \infty$ をとると左垂直辺が $0$ に消え、上下の水平辺はともに

$$
\ll \frac{x(\log T)^2}{T\log x} + \frac{\log T}{x T}
\ll \frac{x(\log(xT))^2}{T}
$$

で抑えられる。自明零点の和も $x > 1$ で $\sum_{k=1}^\infty \frac{x^{-2k}}{2k} = -\frac{1}{2}\log(1 - x^{-2})$ へ収束するため、高さ $T_*$ に関する表現

$$
\psi_0(x)
= x - \sum_{\lvert\gamma\rvert < T_*} \frac{x^\rho}{\rho} - \frac{\zeta'(0)}{\zeta(0)} - \frac{1}{2}\log(1 - x^{-2})
+ O\!\left(\frac{x(\log(xT))^2}{T} + (\log x)\min\!\left(1,\, \frac{x}{T\langle x\rangle}\right)\right)
$$

を得る（ここで $(\log x)^2 \le (\log(xT))^2$ および $\frac{(\log T)^2}{\log x} \ll (\log(xT))^2$ ゆえ、ペロン誤差の $\frac{x(\log x)^2}{T}$ と水平積分誤差を1つの項 $O\!\left(\frac{x(\log(xT))^2}{T}\right)$ にまとめた）。

最後に、和の範囲を $\lvert\gamma\rvert < T_*$ から任意の $\lvert\gamma\rvert \le T$ へ戻すための差を見積もろう。$T < \lvert\gamma\rvert < T_* < T + 1$ に入る非自明零点の個数は <!--ref:zeros#thm-16-3|第{n}章 定理 {n}.3-->[第16章 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref--> (3) より $O(\log T)$ 個以下であり、各零点 $\rho = \beta + i\gamma$ について $0 < \beta < 1$ かつ $\lvert\rho\rvert \ge \lvert\gamma\rvert > T$ ゆえ、

$$
\left\lvert \sum_{T < \lvert\gamma\rvert < T_*} \frac{x^\rho}{\rho} \right\rvert
\le \sum_{T < \lvert\gamma\rvert < T + 1} \frac{x}{T}
\ll \frac{x\log T}{T}
$$

となり、これも $O\!\left(\frac{x(\log(xT))^2}{T}\right)$ に完全に吸収される。

**(2)** $c = 2$ と固定する。固定 $x > 1$、あるいは素数冪を含まないコンパクト区間 $[a, b] \subset (1, \infty)$ 上では、<!--ref:perron-distributions#thm-22-1|定理 {n}.1-->[定理 22.1](#thm-22-1)<!--/ref--> (2)(B) よりペロン誤差が $O_x(1/T)$（または $[a, b]$ 上一様に $O_{a, b}(1/T)$）、<!--ref:perron-distributions#thm-22-2|定理 {n}.2-->[定理 22.2](#thm-22-2)<!--/ref--> (3) と <!--ref:perron-distributions#lem-22-2|補題 {n}.2-->[補題 22.2](#lem-22-2)<!--/ref--> (2) より水平路誤差が $O_x((\log T)^2 / T)$（または $[a, b]$ 上一様に $O_{a, b}((\log T)^2 / T)$）、さらに $T < \lvert\gamma\rvert < T_*$ の寄与も $O_{b}(\frac{\log T}{T})$ となるため、まったく同じ長方形計算から (2) の両主張が直ちに証明される。$\blacksquare$

見事である！ <!--ref:perron-distributions#thm-22-3|定理 {n}.3-->[定理 22.3](#thm-22-3)<!--/ref--> は2つの歴史的大定理への直接の滑走路になっている：
- (2) において $T \to \infty$ の極限をとれば、誤差項 $\frac{(\log T)^2}{T} \to 0$ により、ただちに**フォン・マンゴルトの明示公式**（<!--ch:explicit-formula-->[第23章](../outline.md#ch-explicit-formula)<!--/ch-->）が全 $x > 1$（しかも素数冪を含まない閉区間上では一様収束！）で誕生する。
- 一方 (1) で $x$ に応じて最適な打ち切り高さ $T = T(x)$ を選べば、<!--ch:pnt-->[第25章](../outline.md#ch-pnt)<!--/ch-->で無零点領域と結合して**素数定理の誤差項付き完全証明**が一気に完成する。

---

<a id="sec-22-4"></a>
## §22.4 演習問題

打ち切りペロン積分の精密計算と水平路評価の技術を手計算で確認しよう。解答は各問下の折りたたみ欄を参照せよ（[`ex22.md`](../exercises/ex22.md)）。

1. **問題 22.1（計算・証明｜★★☆）**
   滑らかなチェザロ積分核 $\frac{1}{2\pi i}\int_{(c)} \frac{y^s}{s(s + 1)}\,ds$（$c > 0,\ y > 0$）は絶対収束することを確かめ、その値が厳密に $(1 - 1/y)_+$ に等しいことを留数移動または打ち切り極限で証明せよ（<!--ex:perron-distributions#exr-22-1|問題 22.1-->[問題 22.1](../exercises/ex22.md#exr-22-1)<!--/ex-->）。
2. **問題 22.2（計算・評価｜★★☆）**
   半整数点 $x = N + \frac{1}{2}$（$N \ge 2$）および $x$ が素数冪 $p^k$ にきわめて近い点 $x = p^k + \delta$（$0 < \delta < \frac{1}{2}$）において、<!--ref:perron-distributions#thm-22-1|定理 {n}.1-->[定理 22.1](#thm-22-1)<!--/ref--> (2)(A) の誤差項 $(\log x)\min(1, \frac{x}{T\langle x\rangle})$ がどのように振る舞うかを具体的に比較せよ（<!--ex:perron-distributions#exr-22-2|問題 22.2-->[問題 22.2](../exercises/ex22.md#exr-22-2)<!--/ex-->）。
3. **問題 22.3（証明・応用｜★★☆）**
   メビウス関数の和 $M(x) := \sum_{n \le x}' \mu(n)$ に対して、$1/\zeta(s) = \sum_{n=1}^\infty \mu(n)n^{-s}$（$\operatorname{Re}(s) > 1$）から半整数点 $x \ge 2$ に対する打ち切りペロン公式（誤差 $O\!\left(\frac{x\log x}{T} + 1\right)$ または $O\!\left(\frac{x\log x}{T}\right)$）を証明せよ（<!--ex:perron-distributions#exr-22-3|問題 22.3-->[問題 22.3](../exercises/ex22.md#exr-22-3)<!--/ex-->）。
4. **問題 22.4（証明｜★★★）**
   <!--ref:perron-distributions#thm-22-2|定理 {n}.2-->[定理 22.2](#thm-22-2)<!--/ref--> のランダウの局所部分分数展開を使って、水平高さ $T \ge 2$ がすべての零点の虚部 $\gamma$ から距離 $\lvert T - \gamma\rvert \ge d$（$0 < d \le 1$）だけ離れているとき、$-1 \le \sigma \le 2$ 上で一様に $\lvert\zeta'(\sigma + i T)/\zeta(\sigma + i T)\rvert \ll \frac{\log T}{d}$ となること、またより精密な積和の対称性による平均（区間 $[T, T + 1]$ のランダムな高さでの平均値）が $O(\log T)$ に収まる理由を確かめよ（<!--ex:perron-distributions#exr-22-4|問題 22.4-->[問題 22.4](../exercises/ex22.md#exr-22-4)<!--/ex-->）。

---

<a id="col-22-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――オスカー・ペロン（1908年）の積分公式とエドムント・ランダウの技法
#### 1. オスカー・ペロンと一般ディリクレ級数の逆変換（1908年）

「ディリクレ級数 $\sum a_n n^{-s}$ の係数和 $\sum_{n \le x} a_n$ を複素線積分で取り出す」という発想自体は、1859年のリーマンや1894年のカーエン・1895年のフォン・マンゴルトの論文にすでに現れていたが、それを一般のディリクレ級数・一般の横座標 $c$ と誤差評価を伴う汎用定理として定式化したのが、ドイツの数学者**オスカー・ペロン**（Oskar Perron）の1908年論文 *Zur Theorie der Dirichletschen Reihen* である。

連分数理論や常微分方程式の理論（ペロン＝フロベニウスの定理のペロン）でも知られる彼は、まさに本書 <!--ref:perron-distributions#lem-22-1|補題 {n}.1-->[補題 22.1](#lem-22-1)<!--/ref--> のような円弧と長方形の使い分けによって、絶対収束しない $\frac{1}{s}$ 核を有限高さ $T$ で安全に切り取る手法を確立した。

#### 2. エドムント・ランダウの局所零点分離技法

一方、打ち切りペロン積分を臨界帯の向こうへ移す際、無数の非自明零点 $\rho = \beta + i\gamma$ の近傍を水平線 $\operatorname{Im}(s) = T_*$ で通り抜けるための現代的な標準評価——単位高さ区間の零点個数 $O(\log T)$ と鳩の巣原理で隙間 $T_*$ を選び、$\sum_{\lvert T_* - \gamma\rvert \le 1} \frac{1}{s - \rho}$ だけを取り出して残りを $O(\log T)$ に押し込める技法——を洗練させたのは、20世紀初頭の解析的整数論の教科書（1909年 *Handbuch der Lehre von der Verteilung der Primzahlen*、[`[Dav00]`](../references/bibliography.md#bib-dav00), [`[Tit86]`](../references/bibliography.md#bib-tit86) に受け継がれた標準証明）を著した**エドムント・ランダウ**（Edmund Landau）である。

素朴な「一様収束しない無限積分」を、$T_*$ の有限矩形と定量誤差 $O(\frac{x(\log(xT))^2}{T})$ へと落とし込んだこの技術によって、次の<!--ch:explicit-formula-->[第23章](../outline.md#ch-explicit-formula)<!--/ch-->の明示公式も、<!--ch:pnt-->[第25章](../outline.md#ch-pnt)<!--/ch-->の素数定理も、同じただ1本の定理（<!--ref:perron-distributions#thm-22-3|定理 {n}.3-->[定理 22.3](#thm-22-3)<!--/ref-->）から鮮やかに導き出されるのである。
:::
