# 第<!--chnum:fourier-->20<!--/chnum-->章 近似単位元とフーリエ反転公式——畳み込みと$L^2$内積の保存

<!--ch:improper-schwartz-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)<!--/ch-->で私たちは、シュワルツ空間$\mathcal{S}(\mathbb{R})$の上でフーリエ変換$\mathcal{F}$が$\mathcal{S}(\mathbb{R})$自身の中へ写ること（<!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref-->）と、ガウス関数の自己双対性およびスケール変換$\widehat{e^{-\pi a x^2}}(y) = a^{-1/2}e^{-\pi y^2/a}$（<!--ref:improper-schwartz#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref-->）を証明した。

では、関数$f(x)$を周波数成分$\widehat{f}(y) = \int_{-\infty}^\infty f(t)e^{-2\pi i t y}\,dt$へ分解したあと、波の積分$\int_{-\infty}^\infty \widehat{f}(y)e^{2\pi i x y}\,dy$から元の$f(x)$をそのまま復元できるだろうか。無限に長い棒の熱伝導を調べたフーリエの1822年著書（[`[Fou1822]`](../references/bibliography.md#bib-fou1822)）以来の基本問題だが、右辺へ$\widehat{f}(y)$の定義式を直接代入した$2$重積分

$$
\int_{-\infty}^{\infty} \left(\int_{-\infty}^{\infty} f(t) e^{2\pi i (x - t) y}\,dt\right)dy
$$

は、被積分関数の絶対値が$\lvert f(t)\rvert$となって$y$に依らないため、$f(t) \ne 0$なる点があれば$\int_{-\infty}^\infty \lvert f(t)\rvert\,dy = +\infty$と発散する。したがってそのままでは<!--ref:improper-integrals-fubini#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->（フビニ型順序交換）を使えない。

この壁を越えるのが、前章の末尾で取り出したガウスの重みによる「ぼかし（正則化）」である。周波数側にガウス減衰因子$e^{-\pi \varepsilon^2 y^2}$（$\varepsilon > 0$）を掛けて絶対収束させた積分

$$
I_\varepsilon(x) := \int_{-\infty}^{\infty} \widehat{f}(y) e^{-\pi \varepsilon^2 y^2} e^{2\pi i x y}\,dy
$$

を仲立ちにすれば、固定した$\varepsilon > 0$のもとで順序交換が安全に許され、空間側では幅$\varepsilon$の狭幅ガウス核$K_\varepsilon(x) = \varepsilon^{-1}e^{-\pi x^2/\varepsilon^2}$による移動平均$(f \star K_\varepsilon)(x)$に変わる。まず<!--ref:fourier#sec-20-1|§{n}.1-->[§20.1](#sec-20-1)<!--/ref-->で畳み込みと$K_\varepsilon$の極限を確かめたうえで、<!--ref:fourier#sec-20-2|§{n}.2-->[§20.2](#sec-20-2)<!--/ref-->で$\varepsilon \to 0+$から**フーリエ反転公式**を証明して$\mathcal{F}\colon \mathcal{S}(\mathbb{R}) \to \mathcal{S}(\mathbb{R})$の全単射性を確立し、<!--ref:fourier#sec-20-3|§{n}.3-->[§20.3](#sec-20-3)<!--/ref-->で内積と$L^2$エネルギーを保つ**パーセバルの等式**と**プランシュレル等式**を証明する。

---

<a id="sec-20-1"></a>
## §20.1 畳み込みとガウス近似単位元$K_\varepsilon$

::: prereq
### 広義リーマン積分の極限交換とフビニ型順序交換 | <!--ref:improper-integrals-fubini#thm-18-2|第{n}章 §{n}.3 定理 {n}.2-->[第18章 §18.3 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->
優収束型極限交換（<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->）および絶対収束下の2重積分交換。

### シュワルツ空間の性質とフーリエ基本則 | <!--ref:improper-schwartz#thm-19-1|第{n}章 §{n}.1 定理 {n}.1-->[第19章 §19.1 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref-->
$f \in \mathcal{S}(\mathbb{R})$に対する$\widehat{f} \in \mathcal{S}(\mathbb{R})$と変調・平行移動の公式。

### ガウス関数の自己双対性とスケール変換 | <!--ref:improper-schwartz#thm-19-2|第{n}章 §{n}.2 定理 {n}.2-->[第19章 §19.2 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref-->
$\widehat{e^{-\pi a x^2}}(y) = a^{-1/2}e^{-\pi y^2/a}$。
:::

正則化積分$I_\varepsilon(x) = \int_{-\infty}^\infty \widehat{f}(y)e^{-\pi\varepsilon^2 y^2}e^{2\pi i x y}\,dy$の両辺で$\varepsilon \to 0+$の極限をとる見通しを確認しよう。任意の$f \in \mathcal{S}(\mathbb{R})$（より広く、有界連続で$f, \widehat{f}$がともに絶対可積分な関数）に対し、周波数側では$\lvert\widehat{f}(y)e^{-\pi\varepsilon^2 y^2}e^{2\pi i x y}\rvert \le \lvert\widehat{f}(y)\rvert$ゆえ<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (1) で$\lim_{\varepsilon\to 0+} I_\varepsilon(x) = \int_{-\infty}^\infty \widehat{f}(y)e^{2\pi i x y}\,dy$となる。一方、固定した$\varepsilon > 0$では$h(y) := e^{-\pi\varepsilon^2 y^2}e^{2\pi i x y}$が急減少して$2$重積分が絶対収束するため、<!--ref:improper-schwartz#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref-->より$\widehat{h}(t) = K_\varepsilon(x - t)$（$K_\varepsilon(u) := \varepsilon^{-1}e^{-\pi u^2/\varepsilon^2}$）が現れ、$I_\varepsilon(x)$は空間側の移動平均$\int_{-\infty}^\infty f(t)K_\varepsilon(x - t)\,dt$へ移る。

この空間側の移動平均$\int_{-\infty}^\infty f(t)K_\varepsilon(x - t)\,dt$自体が$\varepsilon \to 0+$で何を返すか、不連続点を含む簡単な有界関数の例で試してみよう（単位階段$f(t) = \mathbf{1}_{[0, \infty)}(t)$は$\mathbb{R}$上で絶対可積分でないため$\widehat{f}$や$I_\varepsilon$は定義されないが、空間側の畳み込み積分だけはそのまま計算できる）。原点$x = 0$で計算すると、$K_\varepsilon$は偶関数かつ全面積$1$なので$\int_{-\infty}^\infty \mathbf{1}_{[0, \infty)}(t)K_\varepsilon(-t)\,dt = \int_{-\infty}^0 K_\varepsilon(u)\,du = \frac{1}{2}$となり、跳びの両側の平均$\frac{1}{2}(1 + 0)$をそのまま返す。一方、$f$が連続な点$x$では$K_\varepsilon(x - t)$の重みが$t = x$の近くへ集中するため、移動平均の値は$f(x)$へ収束する。この操作を**連続畳み込み**（convolution）と**ガウス近似単位元**（Gaussian approximate identity）として正確に定式化しよう（ディリクレ畳み込み$*$と区別し、連続畳み込みには$\star$を用いる）。

<a id="def-20-1"></a>
> **定義 20.1（連続畳み込みとガウス近似単位元）**
> 1. **実数直線上の連続畳み込み**
>    局所区分的連続関数$f, g \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$のうち、一方が$\mathbb{R}$上で有界であり他方が$\mathbb{R}$上で絶対可積分であるとする（とくに両者が$\mathcal{S}(\mathbb{R})$に属するときや、定数関数のような有界関数と絶対可積分な核の組を含む）。このとき各$x \in \mathbb{R}$に対して$t \mapsto f(t)g(x - t)$は$\mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$に属し、有界側の上界と可積分側の積分で抑えられるため広義積分が絶対収束する。そこで**連続畳み込み**（convolution）$f \star g$を
>
>    $$
>    (f \star g)(x) := \int_{-\infty}^{\infty} f(t) g(x - t)\,dt
>    $$
>
>    と定める（たとえば$\sup\lvert f\rvert \le M$かつ$\int_{\mathbb{R}}\lvert g\rvert < \infty$なら$\int_{\mathbb{R}}\lvert f(t)g(x - t)\rvert\,dt \le M\int_{\mathbb{R}}\lvert g(u)\rvert\,du < \infty$であり、役割を入れ替えても同様である）。
> 2. **ガウス近似単位元（ガウス核）**
>    各$\varepsilon > 0$に対して、すべての$x \in \mathbb{R}$上で定義される**ガウス近似単位元**（Gaussian approximate identity）$K_\varepsilon \in \mathcal{S}(\mathbb{R})$を
>
>    $$
>    K_\varepsilon(x) := \frac{1}{\varepsilon} e^{-\pi x^2 / \varepsilon^2}
>    $$
>
>    と定める。

<a id="lem-20-1"></a>
> **補題 20.1（畳み込みの基本性質とガウス近似単位元の収束）**
> 1. **畳み込みとフーリエ変換・$\mathcal{S}(\mathbb{R})$の閉包性**
>    任意の$f, g \in \mathcal{S}(\mathbb{R})$に対し、$f \star g$も$\mathcal{S}(\mathbb{R})$に属し（とくに$f \star g = g \star f$かつ$(f \star g)' = f' \star g = f \star g'$）、さらにすべての$y \in \mathbb{R}$で
>
>    $$
>    \widehat{f \star g}(y) = \widehat{f}(y)\widehat{g}(y).
>    $$
>
> 2. **ガウス近似単位元の3性質**
>    $K_\varepsilon$は任意の$\varepsilon > 0$で次を満たす：
>    - $K_\varepsilon(x) > 0$（$\forall x \in \mathbb{R}$）かつ$\int_{-\infty}^\infty K_\varepsilon(x)\,dx = 1$、
>    - 任意の$\delta > 0$に対して$\lim_{\varepsilon \to 0+}\int_{\lvert x\rvert \ge \delta} K_\varepsilon(x)\,dx = 0$。
> 3. **ガウス核による近似（点ごと収束と一様収束）**
>    $f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$が$\mathbb{R}$上で有界（$\sup_{t\in\mathbb{R}}\lvert f(t)\rvert \le M < \infty$）かつある点$x \in \mathbb{R}$で左右極限$f(x+), f(x-)$を持つならば、
>
>    $$
>    \lim_{\varepsilon \to 0+} (f \star K_\varepsilon)(x) = \frac{f(x+) + f(x-)}{2}
>    $$
>
>    が成り立つ。とくに$f$が点$x$で連続なら$\lim_{\varepsilon\to 0+}(f\star K_\varepsilon)(x) = f(x)$であり、さらに$f$が$\mathbb{R}$上一様連続かつ有界（たとえば$f \in \mathcal{S}(\mathbb{R})$）ならば$\mathbb{R}$全体で一様に$\lim_{\varepsilon\to 0+}\sup_{x\in\mathbb{R}}\lvert (f\star K_\varepsilon)(x) - f(x)\rvert = 0$が成り立つ。

**証明.** **(1)** 変数変換$u = x - t$により$\int f(t)g(x-t)\,dt = \int f(x-u)g(u)\,du$ゆえ$f \star g = g \star f$である。また$f, g \in \mathcal{S}(\mathbb{R})$より任意の$k \in \mathbb{Z}_{\ge 0}$と固定した$t$に対し$x \mapsto f(t)g^{(k)}(x - t)$の絶対値は$\lvert f(t)\rvert \lVert g\rVert_{0, k}$という$x$に依らない可積分優関数で抑えられるから、<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (2) を繰り返し適用して$f \star g \in C^\infty(\mathbb{R})$かつ$(f \star g)^{(k)} = f \star g^{(k)}$（$g \star f$から$= f^{(k)} \star g$）が成り立つ。

さらに$f \star g \in \mathcal{S}(\mathbb{R})$を確かめるため、任意の$m, k \in \mathbb{Z}_{\ge 0}$をとる。ここでは三角不等式に基づく評価$\lvert x\rvert^m = \lvert t + (x - t)\rvert^m \le 2^m(\lvert t\rvert^m + \lvert x - t\rvert^m)$を用いる<!--mn:mn-20-1-->。

::: margin mn-20-1 | 三角不等式と$m$乗の分離 | $\lvert x\rvert^m = \lvert t + (x - t)\rvert^m \le 2^m(\lvert t\rvert^m + \lvert x - t\rvert^m)$
$a, b \ge 0$に対して$\max(a, b) \le a + b$かつ$a + b \le 2\max(a, b)$ゆえ、$(a + b)^m \le 2^m \max(a, b)^m \le 2^m(a^m + b^m)$がすべての$m \in \mathbb{Z}_{\ge 0}$で成り立ちます。これにより畳み込みの重み$x^m$を$f$側の変数$t$と$g$側の変数$x - t$へきれいに分離できます。
:::

これより次を得る。

$$
\begin{aligned}
\bigl\lvert x^m (f \star g)^{(k)}(x)\bigr\rvert
&\le 2^m \int_{-\infty}^{\infty} \lvert t\rvert^m \lvert f(t)\rvert \cdot \lvert g^{(k)}(x - t)\rvert\,dt \\
&\quad + 2^m \int_{-\infty}^{\infty} \lvert f(t)\rvert \cdot \lvert x - t\rvert^m \lvert g^{(k)}(x - t)\rvert\,dt \\
&\le 2^m \lVert g\rVert_{0, k} \int_{-\infty}^{\infty} \lvert t\rvert^m \lvert f(t)\rvert\,dt \\
&\quad + 2^m \lVert g\rVert_{m, k} \int_{-\infty}^{\infty} \lvert f(t)\rvert\,dt < \infty.
\end{aligned}
$$

よって$\lVert f \star g\rVert_{m, k} < \infty$、すなわち$f \star g \in \mathcal{S}(\mathbb{R})$である。

次にフーリエ変換$\widehat{f \star g}(y)$を計算しよう。2変数関数$\Phi(x, t) := f(t)g(x - t)e^{-2\pi i x y}$は$\mathbb{R} \times \mathbb{R}$上連続であり、任意の有界閉区間$K_1 = [-R, R]$上の$x$に対し$\lvert \Phi(x, t)\rvert \le \lVert g\rVert_{0,0}\lvert f(t)\rvert$（$\int \lvert f\rvert < \infty$）を満たす。また$g \in \mathcal{S}(\mathbb{R})$ゆえある定数$C > 0$で$\lVert f\rVert_{0,0}\lvert g(u)\rvert \le \frac{C}{1 + u^2}$が成り立つから、任意の$K_2 = [-R, R]$上の$t$（$\lvert t\rvert \le R$）に対し$\lvert x - t\rvert \ge \max(0, \lvert x\rvert - R)$を用いて$\lvert \Phi(x, t)\rvert \le \frac{C}{1 + \max(0, \lvert x\rvert - R)^2}$と$t$に依らない可積分優関数で抑えられ、かつ反復絶対積分も

$$
\begin{aligned}
\int_{-\infty}^{\infty}\left(\int_{-\infty}^{\infty} \lvert \Phi(x, t)\rvert\,dx\right)dt
&= \left(\int_{-\infty}^{\infty} \lvert f(t)\rvert\,dt\right)\left(\int_{-\infty}^{\infty} \lvert g(u)\rvert\,du\right) \\
&< \infty
\end{aligned}
$$

を満たす。ゆえに<!--ref:improper-integrals-fubini#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->を適用でき、内側で$u = x - t$と置換すれば

$$
\begin{aligned}
\widehat{f \star g}(y)
&= \int_{-\infty}^{\infty} f(t) \left(\int_{-\infty}^{\infty} g(x - t) e^{-2\pi i x y}\,dx\right)dt \\
&= \int_{-\infty}^{\infty} f(t) e^{-2\pi i t y} \left(\int_{-\infty}^{\infty} g(u) e^{-2\pi i u y}\,du\right)dt \\
&= \widehat{f}(y)\widehat{g}(y).
\end{aligned}
$$

**(2)** $K_\varepsilon(x) > 0$は明らかである。$u = x/\varepsilon$と変数変換すると$du = dx/\varepsilon$ゆえ

$$
\int_{-\infty}^{\infty} K_\varepsilon(x)\,dx
= \int_{-\infty}^{\infty} e^{-\pi u^2}\,du = 1
$$

（<!--ref:improper-schwartz#lem-19-1|第{n}章 補題 {n}.1-->[第19章 補題 19.1](./ch19-improper-integrals-and-schwartz-space.md#lem-19-1)<!--/ref-->）。さらに$\delta > 0$に対して同様に$u = x/\varepsilon$と置換すると、

$$
\int_{\lvert x\rvert \ge \delta} K_\varepsilon(x)\,dx
= 2\int_{\delta/\varepsilon}^{\infty} e^{-\pi u^2}\,du \xrightarrow{\varepsilon \to 0+} 0
$$

が$\int_0^\infty e^{-\pi u^2}\,du = \frac{1}{2} < \infty$の尾部収束から従う。

**(3)** ガウス核$K_\varepsilon(u)$は偶関数かつ$\int_{-\infty}^\infty K_\varepsilon(u)\,du = 1$であるから、$\int_0^\infty K_\varepsilon(u)\,du = \int_{-\infty}^0 K_\varepsilon(u)\,du = \frac{1}{2}$である。そこで変数変換$t = x - u$を用いれば、

$$
\begin{aligned}
&(f \star K_\varepsilon)(x) - \frac{f(x+) + f(x-)}{2} \\
&\quad = \int_0^\infty \bigl(f(x - u) - f(x-)\bigr)K_\varepsilon(u)\,du \\
&\quad\quad + \int_{-\infty}^0 \bigl(f(x - u) - f(x+)\bigr)K_\varepsilon(u)\,du.
\end{aligned}
$$

任意の$\eta > 0$を固定する。$f$は$x$で左右極限を持つから、ある$\delta > 0$が存在して、$0 < u < \delta$のとき$\lvert f(x - u) - f(x-)\rvert < \frac{\eta}{2}$、$-\delta < u < 0$のとき$\lvert f(x - u) - f(x+)\rvert < \frac{\eta}{2}$が成り立つ。この$\delta$に対し、積分範囲を$\lvert u\rvert < \delta$と$\lvert u\rvert \ge \delta$に分割すると、

$$
\begin{aligned}
&\left\lvert (f \star K_\varepsilon)(x) - \frac{f(x+) + f(x-)}{2}\right\rvert \\
&\quad \le \frac{\eta}{2}\int_{-\delta}^{\delta} K_\varepsilon(u)\,du + 2M \int_{\lvert u\rvert \ge \delta} K_\varepsilon(u)\,du \\
&\quad \le \frac{\eta}{2} + 2M \int_{\lvert u\rvert \ge \delta} K_\varepsilon(u)\,du.
\end{aligned}
$$

(2) より十分小さい$\varepsilon > 0$をとれば第2項は$\frac{\eta}{2}$未満になり、全体が$\eta$未満に抑えられるため、$\lim_{\varepsilon\to 0+}(f \star K_\varepsilon)(x) = \frac{f(x+) + f(x-)}{2}$が成り立つ。さらに$f$が$\mathbb{R}$上一様連続かつ有界（$\sup\lvert f\rvert \le M$）のときは、$f(x+) = f(x-) = f(x)$であり、かつ上の$\delta > 0$が$x \in \mathbb{R}$に依存せずに選べるため、$x$について上限をとった$\sup_{x\in\mathbb{R}}\lvert (f\star K_\varepsilon)(x) - f(x)\rvert \to 0$（一様収束）も同時に成り立つ（とくに$f \in \mathcal{S}(\mathbb{R})$は$\lim_{\lvert x\rvert\to\infty}f(x) = 0$かつ連続ゆえ一様連続かつ有界である）。$\blacksquare$

なお、<!--ref:fourier#lem-20-1|補題 {n}.1-->[補題 20.1](#lem-20-1)<!--/ref--> (3) の中で「有界な区分的連続関数をガウス核で畳み込むと、跳びの点で中点$\frac{1}{2}(f(x+)+f(x-))$に収束する」ことを同時に証明しておいた点は、<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->や<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->で階段関数を滑らかにする際にも直結する見事な仕組みである。

---

<a id="sec-20-2"></a>
## §20.2 積の積分交換と$\mathcal{S}(\mathbb{R})$上のフーリエ反転公式

::: prereq
### 広義リーマン積分の極限交換とフビニ型順序交換 | <!--ref:improper-integrals-fubini#thm-18-2|第{n}章 §{n}.3 定理 {n}.2-->[第18章 §18.3 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->
優収束型極限交換（<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->）、および局所有限格子の区分的連続性・両方向の局所一様尾部支配・反復絶対積分の有限性のもとでの無限領域上の$2$重積分交換（<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->）。

### フーリエ変換の基本対称性とガウス関数のスケール変換 | <!--ref:improper-schwartz#thm-19-2|第{n}章 §{n}.2 定理 {n}.2-->[第19章 §19.2 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref-->
$\mathcal{S}(\mathbb{R})$の不変性と変調・スケーリング・共役反転公式（<!--ref:improper-schwartz#thm-19-1|定理 {n}.1-->[定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref-->）、および$\widehat{e^{-\pi a x^2}}(y) = a^{-1/2}e^{-\pi y^2/a}$。

### ガウス近似単位元による連続関数への収束 | <!--ref:fourier#lem-20-1|§{n}.1 補題 {n}.1-->[§20.1 補題 20.1](#lem-20-1)<!--/ref-->
ガウス核$K_\varepsilon$の面積$1$性・尾部集中と、有界な区分的連続関数に対する$\lim_{\varepsilon\to 0+}(f \star K_\varepsilon)(x)$。
:::

これでいよいよ、フーリエ反転公式を証明できる。ただし<!--ref:fourier#thm-20-1|定理 {n}.1-->[定理 20.1](#thm-20-1)<!--/ref--> (2) が課す「$f$の有界連続性」と「$f, \widehat{f}$双方の絶対可積分性」を外すとどうなるかを確認しておこう。たとえば閉区間$\bigl[-\frac{1}{2}, \frac{1}{2}\bigr]$の指示関数である不連続な矩形窓$r(x) = \mathbf{1}_{[-1/2, 1/2]}(x)$を直接積分すると$\widehat{r}(y) = \frac{\sin(\pi y)}{\pi y}$（$y = 0$で$1$）となるが、互いに重ならない各区間$\bigl[k + \frac{1}{6}, k + \frac{5}{6}\bigr]$（$k = 0, 1, \dots, N - 1$、長さ$\frac{2}{3}$）上で$\lvert\sin(\pi y)\rvert \ge \frac{1}{2}$かつ$0 < y < k + 1$であることから、任意の$N \in \mathbb{N}$に対し$\int_0^N \lvert\widehat{r}(y)\rvert\,dy \ge \sum_{k=0}^{N-1}\frac{2}{3}\cdot\frac{1/2}{\pi(k+1)} = \frac{1}{3\pi}\sum_{m=1}^N \frac{1}{m}$となり、調和級数の発散により$\widehat{r}$は絶対可積分でなくこの定理の仮定から外れる。また両端$x = \pm\frac{1}{2}$における$r$の定義上の値はともに$1$であるが、左端$x = -\frac{1}{2}$の左極限は$0$・右極限は$1$であるのに対し、右端$x = \frac{1}{2}$の左極限は$1$・右極限は$0$である。この両端に対し、偶なガウス核の対称性$K_\varepsilon(-u) = K_\varepsilon(u)$と変数変換（左端は$v = \bigl(t + \frac{1}{2}\bigr)/\varepsilon$、右端は$v = \bigl(\frac{1}{2} - t\bigr)/\varepsilon$）および半直線積分$\int_0^\infty e^{-\pi v^2}\,dv = \frac{1}{2}$を用いれば、

$$
\begin{aligned}
(r \star K_\varepsilon)\Bigl(-\frac{1}{2}\Bigr) &= \int_{-1/2}^{1/2} K_\varepsilon\Bigl(-\frac{1}{2} - t\Bigr)\,dt = \int_0^{1/\varepsilon} e^{-\pi v^2}\,dv \xrightarrow{\varepsilon \to 0+} \int_0^{\infty} e^{-\pi v^2}\,dv = \frac{1}{2}, \\
(r \star K_\varepsilon)\Bigl(\frac{1}{2}\Bigr) &= \int_{-1/2}^{1/2} K_\varepsilon\Bigl(\frac{1}{2} - t\Bigr)\,dt = \int_0^{1/\varepsilon} e^{-\pi v^2}\,dv \xrightarrow{\varepsilon \to 0+} \int_0^{\infty} e^{-\pi v^2}\,dv = \frac{1}{2}
\end{aligned}
$$

となり、いずれも定義上の値$1$ではなく左右の平均$\frac{1}{2}$が近似単位元の極限として現れる。この区別を押さえたうえで、反転公式と$\mathcal{S}(\mathbb{R})$上の全単射性を一挙に証明しよう。

<a id="thm-20-1"></a>
> **定理 20.1（フーリエ乗算公式・反転公式・$\mathcal{S}(\mathbb{R})$上の全単射性）**
> 1. **乗算公式**
>    $\mathbb{R}$上で絶対可積分な2つの関数$f, h \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$がともに有界（あるいは$f, h \in \mathcal{S}(\mathbb{R})$）であるとき、
>
>    $$
>    \int_{-\infty}^{\infty} \widehat{f}(y) h(y)\,dy
>    = \int_{-\infty}^{\infty} f(t) \widehat{h}(t)\,dt.
>    $$
>
> 2. **フーリエ反転公式（$\mathcal{S}(\mathbb{R})$および一般の可積分連続関数）**
>    $f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$が$\mathbb{R}$上で有界かつ連続であり、$\int_{-\infty}^\infty \lvert f(x)\rvert\,dx < \infty$と$\int_{-\infty}^\infty \lvert \widehat{f}(y)\rvert\,dy < \infty$の両方を満たすとする（とくに任意の$f \in \mathcal{S}(\mathbb{R})$はこの仮定をすべて満たす）。このとき、すべての$x \in \mathbb{R}$に対して**フーリエ反転公式**
>
>    $$
>    f(x) = \int_{-\infty}^{\infty} \widehat{f}(y) e^{2\pi i x y}\,dy
>    $$
>
>    が成り立つ。
> 3. **$\mathcal{S}(\mathbb{R})$上の全単射性と$\mathcal{F}^4 = \mathrm{id}$**
>    逆フーリエ変換$\mathcal{F}^{-1}g(x) := \int_{-\infty}^\infty g(y)e^{2\pi i x y}\,dy = \widehat{g}(-x)$を定めると、フーリエ変換$\mathcal{F}\colon \mathcal{S}(\mathbb{R}) \to \mathcal{S}(\mathbb{R})$は全単射な線型同型であり、$\mathcal{F}^{-1}\mathcal{F} = \mathcal{F}\mathcal{F}^{-1} = \mathrm{id}_{\mathcal{S}(\mathbb{R})}$、およびすべての$f \in \mathcal{S}(\mathbb{R})$で次を満たす：
>
>    $$
>    \begin{aligned}
>    (\mathcal{F}^2 f)(x) &= f(-x), \\
>    (\mathcal{F}^4 f)(x) &= f(x).
>    \end{aligned}
>    $$

**証明.** **(1)** 2変数関数$\Psi(t, y) := f(t) h(y) e^{-2\pi i t y}$は$\mathbb{R} \times \mathbb{R}$上で局所格子区分的連続（<!--ref:improper-integrals-fubini#lem-18-1|第{n}章 補題 {n}.1-->[第18章 補題 18.1](./ch18-improper-integrals-and-fubini.md#lem-18-1)<!--/ref-->の仮定を満たす。実際、$f$と$h$はそれぞれ1変数として局所区分的連続ゆえ任意の有界閉長方形の各小長方形上で連続延長可能であり、さらに格子線上でも一方の変数を固定した関数は他方の変数について区分的連続である）であり、$\sup\lvert f\rvert = M_1 < \infty,\ \sup\lvert h\rvert = M_2 < \infty$ゆえ、すべての$(t, y) \in \mathbb{R} \times \mathbb{R}$で

$$
\begin{aligned}
\lvert \Psi(t, y)\rvert &\le M_1 \lvert h(y)\rvert, \\
\lvert \Psi(t, y)\rvert &\le M_2 \lvert f(t)\rvert
\end{aligned}
$$

が成り立ち、さらに反復絶対積分も$\bigl(\int\lvert f\rvert\bigr)\bigl(\int\lvert h\rvert\bigr) < \infty$である。ゆえに<!--ref:improper-integrals-fubini#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->から

$$
\begin{aligned}
\int_{-\infty}^{\infty} \widehat{f}(y) h(y)\,dy
&= \int_{-\infty}^{\infty} \left(\int_{-\infty}^{\infty} f(t) e^{-2\pi i t y}\,dt\right) h(y)\,dy \\
&= \int_{-\infty}^{\infty} f(t) \left(\int_{-\infty}^{\infty} h(y) e^{-2\pi i t y}\,dy\right) dt \\
&= \int_{-\infty}^{\infty} f(t) \widehat{h}(t)\,dt.
\end{aligned}
$$

**(2)** 証明は$2$段階に分かれる。まず$\varepsilon > 0$を固定したまま積の順序交換で両辺を結び、次に$\varepsilon_n \to 0+$の極限を周波数側・空間側それぞれの独立した根拠でとる。

第$1$段階として、点$x \in \mathbb{R}$と$\varepsilon > 0$を固定し、補助関数$h(y) := e^{-\pi\varepsilon^2 y^2} e^{2\pi i x y} \in \mathcal{S}(\mathbb{R})$をとる。変調則（<!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref--> (4)）と<!--ref:improper-schwartz#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref--> (2)（$a = \varepsilon^2$）より、$h$のフーリエ変換は

$$
\begin{aligned}
\widehat{h}(t)
&= \widehat{g_{\varepsilon^2}}(t - x) \\
&= \frac{1}{\varepsilon} e^{-\pi (t - x)^2 / \varepsilon^2} \\
&= K_\varepsilon(x - t)
\end{aligned}
$$

となる。さらに$\widehat{f}$は$f$の絶対可積分性と<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (2) より連続かつ$\lvert\widehat{f}(y)\rvert \le \int\lvert f\rvert < \infty$と有界であるから、(1)を$f$と$h$に適用できて、

$$
\begin{aligned}
\int_{-\infty}^{\infty} \widehat{f}(y) e^{-\pi\varepsilon^2 y^2} e^{2\pi i x y}\,dy
&= \int_{-\infty}^{\infty} f(t) K_\varepsilon(x - t)\,dt \\
&= (f \star K_\varepsilon)(x)
\end{aligned}
$$

がすべての$\varepsilon > 0$で成り立つ<!--mn:mn-20-2-->。

::: margin mn-20-2 | 乗算公式が2つの積分を橋渡しする | すべての$\varepsilon > 0$で成り立つ
左辺は「周波数側に幅$1/\varepsilon$のガウス減衰窓$e^{-\pi\varepsilon^2 y^2}$を乗せた積分」、右辺は「空間側を幅$\varepsilon$のガウス近似単位元で撫でた畳み込み平均」です。乗算公式によってこの2つが常にぴったり等しくなり、あとは$\varepsilon \to 0+$の極限を左右別々にとるだけで反転公式が生まれます。
:::

第$2$段階として、任意の零列$\varepsilon_n \to 0+$に対し両辺の極限を別々にとる。左辺（周波数側）の被積分関数は$\bigl\lvert\widehat{f}(y)e^{-\pi\varepsilon_n^2 y^2}e^{2\pi i x y}\bigr\rvert \le \lvert\widehat{f}(y)\rvert$で上から抑えられ、仮定より$\int_{-\infty}^\infty \lvert\widehat{f}(y)\rvert\,dy < \infty$、かつ各有界閉区間$[-R, R]$上で$e^{-\pi\varepsilon_n^2 y^2} \to 1$が一様収束するから、<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (1) により左辺は$\int_{-\infty}^\infty \widehat{f}(y)e^{2\pi i x y}\,dy$へ収束する。一方右辺（空間側）は、$f$が有界かつ連続であることから<!--ref:fourier#lem-20-1|補題 {n}.1-->[補題 20.1](#lem-20-1)<!--/ref--> (3) により$f(x)$へ収束する。ゆえに両辺が一致し、反転公式を得る。

**(3)** 任意の$f \in \mathcal{S}(\mathbb{R})$に対し、<!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref--> (3) より$\mathcal{F}f = \widehat{f} \in \mathcal{S}(\mathbb{R})$、および反転$(D_{-1}\mathcal{F})f(x) = \widehat{f}(-x) = \mathcal{F}^{-1}f(x)$も$\mathcal{S}(\mathbb{R})$に属する。(2) を書き換えれば

$$
\begin{aligned}
(\mathcal{F}^2 f)(-x)
&= \int_{-\infty}^{\infty} \widehat{f}(y) e^{-2\pi i (-x) y}\,dy \\
&= f(x),
\end{aligned}
$$

すなわち$(\mathcal{F}^2 f)(x) = f(-x)$および$(\mathcal{F}^{-1}\mathcal{F}f)(x) = f(x)$が成り立つ。さらに$g \in \mathcal{S}(\mathbb{R})$に対し$h(x) := (\mathcal{F}^{-1}g)(x) = (\mathcal{F}g)(-x)$とおけば、$h \in \mathcal{S}(\mathbb{R})$でありスケーリング則（$a = -1$）と上の恒等式より

$$
\begin{aligned}
(\mathcal{F}\mathcal{F}^{-1}g)(y)
&= \widehat{D_{-1}(\mathcal{F}g)}(y) \\
&= (\mathcal{F}^2 g)(-y) \\
&= g(y)
\end{aligned}
$$

を得る。よって$\mathcal{F}$は$\mathcal{S}(\mathbb{R})$上の全単射であり、また$(\mathcal{F}^4 f)(x) = (\mathcal{F}^2(\mathcal{F}^2 f))(x) = (\mathcal{F}^2 f)(-x) = f(x)$となる。$\blacksquare$

フーリエ反転公式の威力は、ただの復元に留まらない。$\mathcal{F}^2 f(x) = f(-x)$（偶関数なら$\mathcal{F}^2 f = f$）という性質から、たとえば**双対性のペアを1つ計算するだけで、逆向きのペアがただちに無料でもう1つ手に入る**！ 具体的には、<!--ex:fourier#exr-20-1|問題 {n}.1-->[問題 20.1](../exercises/ex20.md#exr-20-1)<!--/ex-->で見るように、両側指数減衰関数$e^{-2\pi a\lvert x\rvert}$のフーリエ変換を直接積分してコーシー＝ローレンツ型関数$\frac{a/\pi}{a^2 + y^2}$を得れば、反転公式(2)によって今度は$\int_{-\infty}^\infty \frac{a/\pi}{a^2 + y^2}e^{2\pi i x y}\,dy = e^{-2\pi a\lvert x\rvert}$という留数計算なしでは大変な積分が一撃で求まってしまう。

<a id="fig-20-01"></a>
::: figure fig-20-01 対話型図解 20.1：ガウス窓幅と周波数広がりの不確定性および反転復元
1. パラメータ$a$を動かし、空間幅が狭くなるほど周波数像が広がる不確定性関係（正規化した$\lvert f\rvert^2$と$\lvert\widehat{f}\rvert^2$の平均を引いた標準偏差の積はガウス関数・変調ガウス波で最小値$\frac{1}{4\pi}$を保ち、矩形窓では周波数二次モーメントが発散する）と、各$a$ごとにフーリエ変換の前後で$L^2$エネルギーが一致すること（エネルギー自体は$a$に依存して変化する）を比べよう。
2. 正則化反転積分$I_\varepsilon(x) = \int_{-\infty}^\infty \widehat{f}(y)e^{-\pi\varepsilon^2 y^2}e^{2\pi i x y}\,dy = (f \star K_\varepsilon)(x)$の$\varepsilon$を$0+$へ近づけ、連続関数では元の関数$f(x)$へ復元され、不連続な矩形窓の跳びの点では連続関数の反転定理の直接の適用ではなくガウス畳み込みの極限として中点$\frac{1}{2}$へ収束する過程を確かめよう。なお、図の数値計算（誤差関数近似や数値積分を含む）は直感的確認であり、厳密な証明に代わるものではない。
:::

---

<a id="sec-20-3"></a>
## §20.3 プランシュレル等式とパーセバルの等式

::: prereq
### 乗算公式・反転公式・基本対称性 | <!--ref:fourier#thm-20-1|§{n}.2 定理 {n}.1-->[§20.2 定理 20.1](#thm-20-1)<!--/ref-->
$\widehat{\overline{g}}(y) = \overline{\widehat{g}(-y)}$（<!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref--> (4)）、乗算公式、および反転公式。
:::

空間側$f(x)$と周波数側$\widehat{f}(y)$が1対1に結びついた今、もう1つ自然な問いが浮かぶ。関数を波に分解したとき、**元の信号の「全エネルギー」$\int_{-\infty}^\infty \lvert f(x)\rvert^2\,dx$と、周波数スペクトルの「全エネルギー」$\int_{-\infty}^\infty \lvert\widehat{f}(y)\rvert^2\,dy$は等しいのだろうか**。また、2つの関数$f, g$の内積（直交性や重なり具合）はフーリエ変換前後で保存されるのだろうか。

私たちの正規化$\widehat{f}(y) = \int_{-\infty}^\infty f(x)e^{-2\pi i x y}\,dx$のもとでは、余分な定数倍すら一切現れず、これらが完璧に等号で結ばれる。たとえば<!--ch:improper-schwartz-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)<!--/ch-->のガウス関数$g_a(x) = e^{-\pi a x^2}$（$a > 0$）と$\widehat{g_a}(y) = a^{-1/2}e^{-\pi y^2/a}$で試してみよう。<!--ref:improper-schwartz#lem-19-1|第{n}章 補題 {n}.1-->[第19章 補題 19.1](./ch19-improper-integrals-and-schwartz-space.md#lem-19-1)<!--/ref-->と変数変換から、空間側と周波数側の$2$乗積分は

$$
\begin{aligned}
\int_{-\infty}^{\infty} \lvert g_a(x)\rvert^2\,dx
&= \int_{-\infty}^{\infty} e^{-2\pi a x^2}\,dx = \frac{1}{\sqrt{2a}}, \\
\int_{-\infty}^{\infty} \lvert\widehat{g_a}(y)\rvert^2\,dy
&= \frac{1}{a}\int_{-\infty}^{\infty} e^{-2\pi y^2/a}\,dy = \frac{1}{a}\sqrt{\frac{a}{2}} = \frac{1}{\sqrt{2a}}
\end{aligned}
$$

となり、ぴったり同じ値に一致する。この一般的な保存則が**パーセバルの等式**（Parseval's identity）と**プランシュレル等式**（Plancherel's identity）である（<!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->のメリン＝パーセバル等式では$\mathcal{S}(\mathbb{R})$上の<!--ref:fourier#thm-20-2|定理 {n}.2-->[定理 20.2](#thm-20-2)<!--/ref-->を直接代入せず、共役なしの積に対して反転公式と積分順序交換を組み合わせる同じ考え方を引き継ぐ）。

<a id="thm-20-2"></a>
> **定理 20.2（パーセバルの等式とプランシュレル等式）**
> 任意の$f, g \in \mathcal{S}(\mathbb{R})$に対して次が成り立つ：
>
> 1. **パーセバルの等式（内積の保存）**
>
>    $$
>    \int_{-\infty}^{\infty} f(x)\overline{g(x)}\,dx
>    = \int_{-\infty}^{\infty} \widehat{f}(y)\overline{\widehat{g}(y)}\,dy.
>    $$
>
> 2. **プランシュレル等式（$L^2$ノルムの保存）**
>    とくに$g = f$とおくと、
>
>    $$
>    \int_{-\infty}^{\infty} \lvert f(x)\rvert^2\,dx
>    = \int_{-\infty}^{\infty} \lvert\widehat{f}(y)\rvert^2\,dy.
>    $$

**証明.** **(1)** $g \in \mathcal{S}(\mathbb{R})$ゆえ$\widehat{g} \in \mathcal{S}(\mathbb{R})$であり、その複素共役$h(y) := \overline{\widehat{g}(y)}$もまた$\mathcal{S}(\mathbb{R})$に属する。この$h$のフーリエ変換$\widehat{h}(x)$を、<!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref--> (4)（共役反転公式）と反転公式（<!--ref:fourier#thm-20-1|定理 {n}.1-->[定理 20.1](#thm-20-1)<!--/ref--> (2)）を用いて計算すると、

$$
\begin{aligned}
\widehat{h}(x)
&= \int_{-\infty}^{\infty} \overline{\widehat{g}(y)}\,e^{-2\pi i x y}\,dy \\
&= \overline{\int_{-\infty}^{\infty} \widehat{g}(y)\,e^{2\pi i x y}\,dy} \\
&= \overline{g(x)}
\end{aligned}
$$

がすべての$x \in \mathbb{R}$で成り立つ<!--mn:mn-20-3-->。

::: margin mn-20-3 | 共役が反転と整合する仕組み | すべての$x \in \mathbb{R}$で成り立つ
フーリエ変換の核は$e^{-2\pi i x y}$ですが、内積では第2引数に複素共役を取るため、逆フーリエ変換の核$e^{+2\pi i x y}$とちょうど共役で入れ替わります。このおかげで$\mathcal{F}$は$\mathcal{S}(\mathbb{R})$上の$L^2$内積を厳密に保つユニタリ作用素として振る舞います。
:::

よって$f, h \in \mathcal{S}(\mathbb{R})$に対して乗算公式（<!--ref:fourier#thm-20-1|定理 {n}.1-->[定理 20.1](#thm-20-1)<!--/ref--> (1)）を適用すれば、

$$
\begin{aligned}
\int_{-\infty}^{\infty} f(x)\overline{g(x)}\,dx
&= \int_{-\infty}^{\infty} f(x)\widehat{h}(x)\,dx \\
&= \int_{-\infty}^{\infty} \widehat{f}(y) h(y)\,dy \\
&= \int_{-\infty}^{\infty} \widehat{f}(y)\overline{\widehat{g}(y)}\,dy
\end{aligned}
$$

が得られる。

**(2)** (1) において$g = f$とおけば、$f(x)\overline{f(x)} = \lvert f(x)\rvert^2$および$\widehat{f}(y)\overline{\widehat{f}(y)} = \lvert\widehat{f}(y)\rvert^2$より主張を得る。$\blacksquare$

さらに<!--ref:fourier#thm-20-2|定理 {n}.2-->[定理 20.2](#thm-20-2)<!--/ref-->（プランシュレル等式）を<!--ch:improper-schwartz-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)<!--/ch-->の微分則$\widehat{f'}(y) = 2\pi i y\,\widehat{f}(y)$（<!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](./ch19-improper-integrals-and-schwartz-space.md#thm-19-1)<!--/ref--> (1)）と結びつけると、量子力学や信号解析で名高い**ハイゼンベルクの不確定性原理**（Heisenberg uncertainty principle）、すなわち$0$でない任意の$f \in \mathcal{S}(\mathbb{R})$に対して

$$
\begin{aligned}
&\left(\int_{-\infty}^{\infty} x^2 \lvert f(x)\rvert^2\,dx\right)
\left(\int_{-\infty}^{\infty} y^2 \lvert\widehat{f}(y)\rvert^2\,dy\right) \\
&\quad \ge \frac{1}{16\pi^2} \left(\int_{-\infty}^{\infty} \lvert f(x)\rvert^2\,dx\right)^2
\end{aligned}
$$

が成り立ち、等号はまさにガウス関数$c e^{-\pi a x^2}$（$c \in \mathbb{C}\setminus\{0\},\ a > 0$）のときに限ることさえ、コーシー＝シュワルツの不等式と部分積分からわずか数行で証明できてしまう（<!--ex:fourier#exr-20-4|問題 {n}.4-->[問題 20.4](../exercises/ex20.md#exr-20-4)<!--/ex-->；同問で証明する上式は原点から測った二次モーメントであり、<!--ref:fourier#fig-20-01|図 {n}.1-->[図 20.1](#fig-20-01)<!--/ref-->の標準偏差は平均を引いたものであるため、変調ガウス波$c e^{2\pi i y_0 x}e^{-\pi a x^2}$では周波数の中心を$y_0$に移して比べると同じ最小積になる）。空間の広がりと周波数の広がりを同時にゼロに潰すことは原理的に不可能であり、その究極の均衡点に立っているのがガウス関数$e^{-\pi a x^2}$なのである。

::: tip ここを覚えておこう（後の章への伏線）：連続の反転・内積保存と後続章との依存関係
本章の2つの定理と、続く章で証明する公式との実際のつながりを区別しておきましょう。
1. **周期化とポアソン和公式（<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->）**
   <!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->のポアソン和公式は本章の反転公式を代入して導くのではなく、周期化$F(x) = \sum_{m\in\mathbb{Z}} f(x+m)$と滑らかな周期関数のフーリエ級数展開によって証明します。そのフーリエ係数が$c_n(F) = \widehat{f}(n)$となることから整数点の和が結ばれ、ガウス関数の自己双対性（<!--ref:improper-schwartz#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-improper-integrals-and-schwartz-space.md#thm-19-2)<!--/ref-->）と合わせて**ヤコビのテータ反転公式**$\theta(1/t) = \sqrt{t}\,\theta(t)$が得られます。
2. **メリン反転と平滑化（<!--ch:mellin..mollifiers-smoothed-primes-->[第22章](./ch22-mellin-transform-and-smoothing.md)〜[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->）**
   <!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->の**メリン反転公式**（<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (2)）には対数座標$x = e^u$のもとで実際に本章の<!--ref:fourier#thm-20-1|定理 {n}.1-->[定理 20.1](#thm-20-1)<!--/ref--> (2) を使い、この反転公式と<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->の和と積分の交換を組み合わせて<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->の素数冪和の平滑化表示を導きます。一方、**メリン＝パーセバル等式**（<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (3)）は$\mathcal{S}(\mathbb{R})$上の<!--ref:fourier#thm-20-2|定理 {n}.2-->[定理 20.2](#thm-20-2)<!--/ref-->を直接代入するのではなく、メリン反転公式と<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->の積分順序交換を用いた共役なしの双線形版として内積保存の考え方を引き継ぎます。
3. **2次モーメント評価との概念的類似（第XIV部・<!--ch:second-moment-preimage-->[第72章](./ch72-second-moment-and-preimage-dimension.md)<!--/ch-->）**
   実直線上のプランシュレル等式をそのまま適用するわけではありませんが、空間側の2乗平均と双対側の2乗平均を結びつける発想は、有限次元空間上の二本のテータリフト鎖における2次モーメント評価とも概念的に響き合います。
:::

これで実数直線$\mathbb{R}$上の連続な周波数$y \in \mathbb{R}$を通じた分解・反転・内積保存は完結した（対数座標$x = e^u$へ移せば、<!--ch:mellin..weil-explicit-formula-->[第22章](./ch22-mellin-transform-and-smoothing.md)〜[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->で$-\zeta'(s)/\zeta(s)$から滑らかな素数冪和を取り戻す道具になる）。しかし整数論で現れる和$\sum_{n=1}^\infty n^{-s}$やテータ級数$\sum_{n\in\mathbb{Z}} e^{-\pi n^2 t}$は、連続な直線全体ではなく**離散的な整数点$n \in \mathbb{Z}$の上の和**である。連続のフーリエ変換をどうやって整数点の和同士の交換法則へ結びつければよいだろうか。この問いに答えるのが次章（<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->）の周期化とポアソン和公式である。

---

<a id="sec-20-4"></a>
## §20.4 演習問題

---

<a id="col-20-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――フーリエの1807年熱伝導論文と反転公式の誕生
#### 1. 金属棒の温度分布から生まれた「波の積分分解」

今日あらゆる科学技術と数論に不可欠なフーリエ変換とフーリエ反転公式は、フランスの数学者・物理学者**ジョゼフ・フーリエ**（Jean-Baptiste Joseph Fourier）が1807年のフランス学士院への報告と1811年の懸賞論文を経て、1822年に大著『熱の解析的理論』（*Théorie analytique de la chaleur*）[`[Fou1822]`](../references/bibliography.md#bib-fou1822) として刊行した熱伝導の研究から生まれた。

有限の長さの棒の熱伝導では離散的な周波数$n$の足し算（フーリエ級数）が現れるが、棒の長さを無限に伸ばした無限直線$(-\infty, \infty)$上の熱の拡散を解こうとしたとき、離散和が連続的な周波数$y$にわたる積分へと極限移行した。フーリエは1822年の著書[`[Fou1822]`](../references/bibliography.md#bib-fou1822) の中で、適切な収束の仮定のもとで現代の記法によって趣旨を表せば

$$
f(x) = \int_{-\infty}^{\infty} \left(\int_{-\infty}^{\infty} f(t) e^{-2\pi i t y}\,dt\right) e^{2\pi i x y}\,dy
$$

にあたる**フーリエ積分定理**（Fourier integral theorem）を書き下し、さらに同じ熱方程式の解として現代の記法でガウス核（熱核）$K_\varepsilon(x)$による畳み込み積分にあたる表示も見出していた。もっとも、上の等式は無前提に成り立つわけではなく、本章のフーリエ反転公式(2)のように、$f$が$\mathbb{R}$上で有界かつ連続であり、$f$とそのフーリエ変換$\widehat{f}$がともに絶対可積分であるといった正確な条件のもとで成立する。たとえば不連続な矩形窓ではこの条件を満たさず、本章で見たように、跳びの点で周波数側をガウス正則化してから$\varepsilon \to 0+$の極限をとれば左右極限の平均$\frac{1}{2}(f(x+) + f(x-))$に収束するなど、一般の不連続関数については収束の方法と条件を明確に区別して扱う必要がある。

#### 2. 19世紀〜20世紀の厳密化と「ガウス因子のぼかし」

しかしフーリエ自身の時代には、この反復積分がいつ・どの意味で収束するかという厳密な証明はまだ整っていなかった。しかも$\int_{\mathbb{R}}\lvert f(t)\rvert\,dt > 0$なら、元の2重積分は絶対収束しないため、$\int dy$と$\int dt$の単純な順序交換はできない。**オーギュスタン＝ルイ・コーシー**（Augustin-Louis Cauchy）や**ペーター・グスタフ・ディリクレ**（Peter Gustav Lejeune Dirichlet）ら19世紀の解析学者は、この収束問題に対し積分を有限区間$[-R, R]$で打ち切ってディリクレ核の極限として扱う路線を進めた。これと区別される現代の調和解析の手法（たとえば Stein–Shakarchi [`[SS03-FA]`](../references/bibliography.md#bib-ss03-fa) 等）では、**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）の名を冠した減衰因子$e^{-\pi\varepsilon^2 y^2}$を周波数側に掛けて正則化することで順序交換を可能にし、この周波数側の因子の逆変換が空間側の近似単位元$K_\varepsilon$になることを用いて$\varepsilon \to 0+$の極限をとる本章の方法が、計算の見通しの良さと極限交換の透明性から標準的な証明として定着した。

また、$2$乗可積分関数全体$L^2(\mathbb{R})$の上でフーリエ変換が（すべての$L^2$関数に対する絶対収束積分での表示ではなく、$\mathcal{S}(\mathbb{R})$などのよい関数族からの延長として）エネルギーを保存するユニタリ変換になることを1910年に確立したのがスイスの数学者**ミシェル・プランシュレル**（Michel Plancherel）[`[Pla1910]`](../references/bibliography.md#bib-pla1910) であり、級数版（無限和の積の公式）を1799年に報告し1806年に刊行した**マルク＝アントワーヌ・パーセバル**（Marc-Antoine Parseval）[`[Par1799]`](../references/bibliography.md#bib-par1799) の名と並んで今日まで語り継がれている。
:::
