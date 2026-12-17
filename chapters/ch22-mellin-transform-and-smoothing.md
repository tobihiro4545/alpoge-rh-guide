# 第<!--chnum:mellin-->22<!--/chnum-->章 対数スケールのメリン変換——基本帯領域の正則性とメリン反転公式

<!--ch:improper-schwartz..poisson-theta-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)〜[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->を通じて、私たちは加法群$(\mathbb{R}, +)$上の関数を「純粋な波$e^{2\pi i x y}$」へと分解し、また復元する**フーリエ変換**・**フーリエ反転公式**・**ポアソン和公式**を完成させた。

ところが、素数分布の主役であるディリクレ級数やオイラー積が住んでいるのは、足し算ではなく**掛け算の世界**（乗法群$(\mathbb{R}_{>0}, \times)$）である。素数冪$n = p^k$の寄与が複素変数$s$のもとで$n^{-s}$というべき乗を伴って現れ、積分核にも$x^{s-1}\,dx = x^s\,\frac{dx}{x}$が現れるのは、すべて掛け算に対して不変な測度$\frac{dx}{x}$が背後で働いているからにほかならない<!--mn:mn-22-1-->。

::: margin mn-22-1 | 掛け算を足し算に翻訳する | 掛け算に対して不変な測度$\frac{dx}{x}$
微分積分学において$\frac{d}{du} = x\frac{d}{dx}$であり、$dx/x = du$です。したがって正の実軸$(0, \infty)$上でスケール変換$x \mapsto ax$（$a > 0$）を行うことは、対数座標$u = \log x$の上で平行移動$u \mapsto u + \log a$を行うことと完全に等価です。
:::

では、足し算のレンズであるフーリエ変換に、対数による座標変換$x = e^u$（$u = \log x$）を施して「掛け算の世界」へ持ち込むと何が起きるだろうか。それこそが、正の実軸$(0, \infty)$上の関数を複素右半平面・帯領域の正則関数へ翻訳する**メリン変換**（Mellin transform）

$$
\widetilde{f}(s) := \int_0^\infty f(x) x^{s-1}\,dx
$$

である。実に<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->で出会ったガンマ関数$\Gamma(s) = \int_0^\infty e^{-x} x^{s-1}\,dx$（$\operatorname{Re}(s) > 0$）は、指数関数$f(x) = e^{-x}$のメリン変換そのものであり、<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->の$\Gamma(s)\zeta(s) = \int_0^\infty \frac{x^{s-1}}{e^x - 1}\,dx$（$\operatorname{Re}(s) > 1$）も、後章（<!--ch:riemann-prime-formula-->[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->）でリーマンが$\operatorname{Re}(s) > 1$においてテータ関数$\frac{1}{2}(\theta(x) - 1)$のメリン変換$\int_0^\infty \frac{1}{2}(\theta(x) - 1)x^{s/2 - 1}\,dx = \pi^{-s/2}\Gamma(s/2)\zeta(s)$から$\xi(s)$を生み出す積分も、すべてメリン変換の言葉で統一される。

しかし本章が目指すもう一つの、そして次章（<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->）をはじめ現代解析的整数論と本書後半（<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->、<!--ch:theta-kernels-seesaw..long-window-comparison-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->）の議論を支える決定的な狙いは、「**階段を滑らかに撫でる**」ことにある。

チェビシェフ関数$\psi(x) = \sum_{n \le x} \Lambda(n)$は、素数冪$n = p^k$を跨ぐたびに垂直にジャンプする鋭い階段関数である。この「鋭い切れ端」（指示関数$\mathbf{1}_{(0, 1]}(n/x)$）を直接複素積分で切り出そうとすると、境界の収束が$1/s$のゆっくりした減衰にしかならず、絶対収束が壊れてしまう（その厳しい精密評価には<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->の打ち切りペロン公式と零点回避技法が必要となる）。

これに対して、$0$側も切り落としたコンパクト台の$C^\infty$級窓関数$w \in C_c^\infty((0, \infty))$を重みに選んだり、あるいは$0$の近傍では$1$に留めたまま指示関数$\mathbf{1}_{(0, 1]}(y)$の角（$y = 1$）だけを対称な軟化子で「撫でて」丸めた滑らかな切断重み$w_\varepsilon$を用いたりすると、事態は劇的に一変する。部分積分を何回でも繰り返せるため、メリン変換$\widetilde{w}(\sigma + it)$（および$\operatorname{Re}(s) > 0$上の$\widetilde{w_\varepsilon}(\sigma + it)$）は縦方向$t \to \pm\infty$に任意の多項式より速く急減衰し、任意の$c > 1$と$x > 0$に対して平滑化された素数和

$$
\begin{aligned}
&\sum_{n=1}^\infty \Lambda(n)\,w\!\left(\frac{n}{x}\right) \\
&\quad = \frac{1}{2\pi i}\int_{(c)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)\,x^s\,ds
\end{aligned}
$$

（および$w_\varepsilon$に対する同型の公式）が**一点の留保もなく絶対収束**として成立するのである！ なぜ対称な軟化子で階段を撫でると跳びの点では自然に中点$\frac{1}{2}(\psi(x+) + \psi(x-))$に収束するのか、そしてなぜ「重みを付けて素数和を平滑化しメリン変換で解析する」という発想がリーマン予想への現代的アプローチ（第V部・第VIII部）の基礎となるのか。本章でその解析的基礎を一歩ずつ完全に証明しよう。

---

<a id="sec-22-1"></a>
## §22.1 対数座標変換$x = e^u$とメリン変換の基本帯領域

::: prereq
### 広義二重積分の順序交換定理（絶対可積分型） | <!--ref:improper-integrals-fubini#thm-18-2|第{n}章 §{n}.3 定理 {n}.2-->[第18章 §18.3 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->
固定した局所有限格子に基づく区分的連続性（格子条件）・両方向の局所一様尾部優支配・絶対値の反復可積分性のもとでのフビニ型反復積分順序交換。
### パラメータ付き広義積分の正則性定理 | <!--ref:identity-continuation#thm-8-4|第{n}章 §{n}.3 定理 {n}.4-->[第8章 §8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->
開領域上でパラメータ正則・広義一様支配される広義積分の正則性と積分記号下の微分。
### フーリエ反転公式 | <!--ref:fourier#thm-20-1|第{n}章 §{n}.2 定理 {n}.1-->[第20章 §20.2 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->
有界・連続かつ可積分でフーリエ像も可積分な関数の反転公式$f(u) = \int_{-\infty}^\infty \widehat{f}(y)e^{2\pi i u y}\,dy$。
### 複素スターリングの公式 | <!--ref:stirling-jensen#thm-15-1|第{n}章 §{n}.2 定理 {n}.1-->[第15章 §15.2 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->
角領域$\lvert\arg s\rvert \le \pi - \delta$における$\operatorname{Log}\Gamma(s)$の漸近展開と鉛直方向指数減衰。
:::

まず、メリン変換と複素平面上の鉛直積分路を正確に定義する。本書の記号規約に従い、メリン変換を$\widetilde{f}(s)$、垂線$\operatorname{Re}(s) = c$上の線積分を$\frac{1}{2\pi i}\int_{(c)}$と表記する。

<a id="def-22-1"></a>
> **定義 22.1（メリン変換・収束帯と鉛直積分記号）**
> 関数$f \colon (0, \infty) \to \mathbb{C}$が任意の有界閉区間$[a, b] \subset (0, \infty)$上で区分的連続であるとき（このとき$f \in \mathrm{PC}_{\mathrm{loc}}((0, \infty))$と書く）、次のように定める。
>
> 1. **メリン変換（Mellin transform）**
>    複素数$s \in \mathbb{C}$に対して広義リーマン積分
>
>    $$
>    \begin{aligned}
>    \widetilde{f}(s)
>    &:= \int_0^\infty f(x) x^{s - 1}\,dx \\
>    &= \lim_{\substack{a \to 0+ \\ b \to +\infty}} \int_a^b f(x) x^{s - 1}\,dx
>    \end{aligned}
>    $$
>
>    が収束するとき、これを$f$の**メリン変換**と呼ぶ。拡張実数$-\infty \le \sigma_1 < \sigma_2 \le +\infty$（すなわち$\sigma_1 = -\infty$や$\sigma_2 = +\infty$も許す）が存在して、すべての$c \in (\sigma_1, \sigma_2)$に対し$\int_0^\infty \lvert f(x)\rvert x^{c - 1}\,dx < \infty$となるとき、開帯領域$S(\sigma_1, \sigma_2) := \{s \in \mathbb{C} : \sigma_1 < \operatorname{Re}(s) < \sigma_2\}$を$f$の（絶対収束）**基本帯領域**と呼ぶ。
> 2. **対数座標とフーリエ変換との対応**
>    変数変換$x = e^u$（$u = \log x \in \mathbb{R},\ \frac{dx}{x} = du$）のもとで、各$c \in (\sigma_1, \sigma_2)$に対して関数$G_c \colon \mathbb{R} \to \mathbb{C}$を
>
>    $$
>    G_c(u) := f(e^u) e^{cu}
>    $$
>
>    とおく。このとき$s = c + 2\pi i y$（$y \in \mathbb{R}$）とおけば、
>
>    $$
>    \begin{aligned}
>    \widetilde{f}(c + 2\pi i y)
>    &= \int_{-\infty}^{\infty} f(e^u) e^{cu} e^{2\pi i u y}\,du \\
>    &= \widehat{G_c}(-y)
>    \end{aligned}
>    $$
>
>    が成り立つ（<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->で定義した逆フーリエ核$e^{2\pi i u y}$がそのまま現れる）。
> 3. **鉛直積分記号**
>    実数$c \in \mathbb{R}$と関数$F \colon \{c + it : t \in \mathbb{R}\} \to \mathbb{C}$（$t \mapsto F(c + it) \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$）に対し、広義リーマン積分$\int_{-\infty}^{\infty} F(c + it)\,dt$が収束するとき、直線$\operatorname{Re}(s) = c$を下から上へ辿る広義線積分を
>
>    $$
>    \begin{aligned}
>    \frac{1}{2\pi i}\int_{(c)} F(s)\,ds
>    &:= \frac{1}{2\pi}\int_{-\infty}^{\infty} F(c + it)\,dt \\
>    &= \lim_{\substack{T_1 \to +\infty \\ T_2 \to +\infty}} \frac{1}{2\pi}\int_{-T_1}^{T_2} F(c + it)\,dt
>    \end{aligned}
>    $$
>
>    と定める（$s = c + it$と変数変換すれば$ds = i\,dt$ゆえ$\frac{ds}{2\pi i} = \frac{dt}{2\pi}$である）。

メリン変換は「加法群のフーリエ変換を$x = e^u$で指数的に押し広げたもの」にすぎないから、よく見ると基本性質がことごとくフーリエ解析と複素解析から流れ出てくる。ここで一つだけ注意しておこう。フーリエ変換$\widehat{g}(y)$は実軸$y \in \mathbb{R}$上で定義されるのに対し、メリン変換$\widetilde{f}(s)$は**実部$c = \operatorname{Re}(s)$を動かせる帯領域$S(\sigma_1, \sigma_2) \subset \mathbb{C}$上の正則関数**になる！ なぜ実軸の1次元変換から2次元の正則関数が生まれるのかといえば、重み因子$x^c = e^{cu}$が$c$を変えるたびに異なる指数的重みを掛け直した関数$G_c$のフーリエ像$\widehat{G_c}(-y)$を同時に束ねているからである。この「縦軸$t$でフーリエ変換を行い、横軸$\sigma$でコーシーの定理によって積分路を平行移動する」二刀流こそが、リーマン・ゼータ関数の明示公式を動かす心臓部にほかならない。

以下の定理で、帯領域上の正則性、フーリエ反転公式からただちに導かれるメリン反転公式、2つの関数の積をスペクトル積へ移すメリン＝パーセバル等式、そしてガンマ関数を反転する**カーエン＝メリン積分**（Cahen–Mellin integral）を一挙に証明しよう。

---

<a id="sec-22-2"></a>
## §22.2 メリン反転公式・パーセバル等式とカエン＝メリン積分

<a id="thm-22-1"></a>
> **定理 22.1（メリン変換の正則性・反転公式・パーセバル等式・カーエン＝メリン積分）**
> 関数$f \in \mathrm{PC}_{\mathrm{loc}}((0, \infty))$が基本帯領域$S(\sigma_1, \sigma_2)$（$\sigma_1 < \sigma_2$、ただし$\sigma_1 = -\infty$や$\sigma_2 = +\infty$も許す）を持つとする。すなわちすべての$c \in (\sigma_1, \sigma_2)$に対して$\int_0^\infty \lvert f(x)\rvert x^{c - 1}\,dx < \infty$が成り立つとする。このとき以下が成立する：
>
> 1. **帯領域での正則性と項別微分**
>    $\widetilde{f}(s)$は開帯領域$S(\sigma_1, \sigma_2)$上で正則であり、任意の階数$k \in \mathbb{Z}_{\ge 0}$の導関数は
>
>    $$
>    \widetilde{f}^{(k)}(s)
>    = \int_0^\infty f(x)(\log x)^k x^{s - 1}\,dx
>    $$
>
>    がすべての$s \in S(\sigma_1, \sigma_2)$に対して広義積分の記号下で微分して与えられる。
> 2. **メリン反転公式（Mellin inversion formula）**
>    ある$c \in (\sigma_1, \sigma_2)$に対して、関数$G_c(u) := f(e^u)e^{cu}$が$\mathbb{R}$上で連続かつ有界であり（すなわち$f$も$(0, \infty)$上連続）、さらに
>
>    $$
>    \int_{(c)} \lvert \widetilde{f}(s)\rvert\,\lvert ds\rvert
>    := \int_{-\infty}^{\infty} \lvert \widetilde{f}(c + it)\rvert\,dt
>    < \infty
>    $$
>
>    を満たすとする。このときすべての$x > 0$に対して**メリン反転公式**
>
>    $$
>    f(x) = \frac{1}{2\pi i}\int_{(c)} \widetilde{f}(s)\,x^{-s}\,ds
>    $$
>
>    が絶対収束積分として成り立つ。
> 3. **メリン＝パーセバル等式（Mellin–Parseval identity）**
>    ある$c \in (\sigma_1, \sigma_2)$に対して$f$が(2)の仮定（連続性・$G_c$の有界性および$\int_{-\infty}^\infty \lvert\widetilde{f}(c + it)\rvert\,dt < \infty$）を満たし、さらに別の関数$g \in \mathrm{PC}_{\mathrm{loc}}((0, \infty))$が$u \mapsto g(e^u)e^{(1-c)u}$の有界性と$\int_0^\infty \lvert g(x)\rvert x^{-c}\,dx < \infty$を満たすとする。このとき$\widetilde{g}(1 - s)$は$\operatorname{Re}(s) = c$上で存在して有界であり、
>
>    $$
>    \int_0^\infty f(x)g(x)\,dx
>    = \frac{1}{2\pi i}\int_{(c)} \widetilde{f}(s)\,\widetilde{g}(1 - s)\,ds
>    $$
>
>    が成り立つ（両辺とも絶対収束する）。
> 4. **カーエン＝メリン積分（Cahen–Mellin integral）**
>    任意の$c > 0$と$x > 0$に対して、絶対収束積分
>
>    $$
>    e^{-x} = \frac{1}{2\pi i}\int_{(c)} \Gamma(s)\,x^{-s}\,ds
>    $$
>
>    が成り立つ（右辺の積分値は$c > 0$に依らない）。

**証明.** **(1)** 任意の閉帯領域$S[c_1, c_2] := \{s \in \mathbb{C} : c_1 \le \operatorname{Re}(s) \le c_2\}$（ただし$\sigma_1 < c_1 < c_2 < \sigma_2$）を考える。$s = \sigma + it \in S[c_1, c_2]$とすべての$x > 0$に対して$\lvert x^{s-1}\rvert = x^{\sigma - 1} \le x^{c_1 - 1} + x^{c_2 - 1}$が成り立つ（$0 < x \le 1$では$x^{\sigma - 1} \le x^{c_1 - 1}$、$x \ge 1$では$x^{\sigma - 1} \le x^{c_2 - 1}$である）ため、すべての$s \in S[c_1, c_2]$で

$$
\lvert f(x) x^{s - 1}\rvert
\le \lvert f(x)\rvert \bigl(x^{c_1 - 1} + x^{c_2 - 1}\bigr)
=: M(x)
$$

となる。$c_1, c_2 \in (\sigma_1, \sigma_2)$より$\int_0^\infty M(x)\,dx = \int_0^\infty \lvert f(x)\rvert x^{c_1 - 1}\,dx + \int_0^\infty \lvert f(x)\rvert x^{c_2 - 1}\,dx < \infty$である。さらに$(0, \infty)$の任意のコンパクト部分区間$[a, b]$上で$f(x)$は区分的連続であり、各連続小区間上で$(s, x) \mapsto f(x)x^{s - 1}$は$s$について正則かつ同時連続（端点の片側極限を含めて連続延長可能）ゆえ、パラメータ付き広義積分の正則性定理（<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->）が内点領域$S(c_1, c_2)$上で適用でき、$\widetilde{f}(s)$は$S(c_1, c_2)$上で正則かつ$\widetilde{f}'(s) = \int_0^\infty f(x)(\log x) x^{s - 1}\,dx$が従う。$c_1, c_2$は任意ゆえ$S(\sigma_1, \sigma_2)$全体で正則となり、項別微分の高階式は同定理から$k$に関する帰納法で直ちに従う（<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->の結論により、$\widetilde{f}^{(k)}(s)$の右辺に$\partial_s^k (x^{s - 1}) = (\log x)^k x^{s - 1}$がそのまま現れ、さらに$\int_0^\infty \lvert f(x)(\log x)^k x^{s-1}\rvert\,dx < \infty$も$\lvert\log x\rvert^k \le C_{k,\delta}(x^\delta + x^{-\delta})$を$(c_1-\delta, c_2+\delta) \subset (\sigma_1,\sigma_2)$で使うことで同時に保証される）。

**(2)** 仮定の$c \in (\sigma_1, \sigma_2)$に対し$G_c(u) := f(e^u)e^{cu}$とおくと、$G_c \in C(\mathbb{R})$かつ$\mathbb{R}$上有界であり、

$$
\int_{-\infty}^{\infty} \lvert G_c(u)\rvert\,du
= \int_0^\infty \lvert f(x)\rvert x^{c - 1}\,dx < \infty
$$

が成り立つ。また<!--ref:mellin#def-22-1|定義 {n}.1-->[定義 22.1](#def-22-1)<!--/ref--> (2) より$\widehat{G_c}(y) = \widetilde{f}(c - 2\pi i y)$であるから、$t = -2\pi y$の置換によって

$$
\int_{-\infty}^{\infty} \lvert \widehat{G_c}(y)\rvert\,dy
= \frac{1}{2\pi}\int_{-\infty}^{\infty} \lvert \widetilde{f}(c + it)\rvert\,dt < \infty
$$

となる。ゆえに<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref--> (2)（フーリエ反転公式）の仮定がすべて満たされ、任意の$x > 0$に対して$u = \log x$とおけば

$$
\begin{aligned}
f(x) x^c
&= G_c(\log x) \\
&= \int_{-\infty}^{\infty} \widehat{G_c}(y) e^{2\pi i y \log x}\,dy \\
&= \frac{1}{2\pi}\int_{-\infty}^{\infty} \widetilde{f}(c + it) x^{-it}\,dt.
\end{aligned}
$$

両辺に$x^{-c}$を掛けて$s = c + it$（$dt = \frac{ds}{i}$）に戻せば、

$$
\begin{aligned}
f(x)
&= \frac{1}{2\pi}\int_{-\infty}^{\infty} \widetilde{f}(c + it) x^{-(c + it)}\,dt \\
&= \frac{1}{2\pi i}\int_{(c)} \widetilde{f}(s)\,x^{-s}\,ds
\end{aligned}
$$

を得る（被積分関数の絶対値積分は$\frac{x^{-c}}{2\pi}\int_{-\infty}^\infty \lvert\widetilde{f}(c + it)\rvert\,dt < \infty$ゆえ絶対収束である）。

**(3)** まず$G_c(u) = f(e^u)e^{cu}$と$H_{1-c}(u) := g(e^u)e^{(1-c)u}$とおくと、仮定より$H_{1-c} \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$は有界かつ$\int_{-\infty}^\infty \lvert H_{1-c}(u)\rvert\,du = \int_0^\infty \lvert g(x)\rvert x^{-c}\,dx < \infty$であり、任意の$s = c + it$に対して$\widetilde{g}(1 - s) = \int_0^\infty g(x)x^{-c - it}\,dx = \int_{-\infty}^\infty H_{1-c}(u)e^{-itu}\,du$が存在し、$\lvert\widetilde{g}(1 - s)\rvert \le \int_0^\infty \lvert g(x)\rvert x^{-c}\,dx < \infty$と一様有界である。したがって右辺も$\int_{-\infty}^\infty \lvert\widetilde{f}(c+it)\widetilde{g}(1-c-it)\rvert\,dt < \infty$として絶対収束する。

次に2変数関数$\Psi(t, u) := \frac{1}{2\pi}\widetilde{f}(c + it)H_{1-c}(u)e^{-itu}$を$(t, u) \in \mathbb{R} \times \mathbb{R}$上で考える。$t \mapsto \widetilde{f}(c + it)$は連続有界かつ可積分（さらに$\sup_{t\in\mathbb{R}}\lvert\widetilde{f}(c+it)\rvert \le \int_0^\infty \lvert f(x)\rvert x^{c-1}\,dx < \infty$）であり、$H_{1-c}$も$\mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$に属し有界かつ可積分であるため、$\Psi$は<!--ref:improper-integrals-fubini#lem-18-1|第{n}章 補題 {n}.1-->[第18章 補題 18.1](./ch18-improper-integrals-and-fubini.md#lem-18-1)<!--/ref-->の格子区分的連続性および<!--ref:improper-integrals-fubini#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->の優支配条件・反復絶対可積分条件をすべて満たす。よって(2)の反転公式$f(e^u)e^{cu} = \frac{1}{2\pi}\int_{-\infty}^\infty \widetilde{f}(c + it)e^{-itu}\,dt$と順序交換定理を順に適用すると、

$$
\begin{aligned}
\int_0^\infty f(x) g(x)\,dx
&= \int_{-\infty}^{\infty} \bigl(f(e^u)e^{cu}\bigr) H_{1-c}(u)\,du \\
&= \int_{-\infty}^{\infty} \left(\frac{1}{2\pi}\int_{-\infty}^{\infty} \widetilde{f}(c + it)e^{-itu}\,dt\right) H_{1-c}(u)\,du \\
&= \frac{1}{2\pi}\int_{-\infty}^{\infty} \widetilde{f}(c + it) \left(\int_{-\infty}^{\infty} H_{1-c}(u)e^{-itu}\,du\right)dt \\
&= \frac{1}{2\pi i}\int_{(c)} \widetilde{f}(s)\,\widetilde{g}(1 - s)\,ds
\end{aligned}
$$

が得られる。

**(4)** $f(x) := e^{-x}$（$x > 0$）を考える。任意の$c > 0$に対して$\int_0^\infty e^{-x} x^{c - 1}\,dx = \Gamma(c) < \infty$（<!--ref:gamma-function#lem-12-1|第{n}章 補題 {n}.1-->[第12章 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->）ゆえ基本帯領域は$(0, +\infty)$であり、そこで$\widetilde{f}(s) = \Gamma(s)$が成り立つ。

$G_c(u) = e^{-e^u}e^{cu}$は$\mathbb{R}$上連続であり、$y := e^u > 0$に対し$y^c e^{-y}$は$y = c$で最大値$(c/e)^c$をとるから$\mathbb{R}$上有界である。残る仮定$\int_{-\infty}^\infty \lvert\Gamma(c + it)\rvert\,dt < \infty$を<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->（複素スターリングの公式）から確かめよう。以下$\operatorname{Log}\Gamma(s)$は<!--ref:stirling-jensen#def-15-1|第{n}章 定義 {n}.1-->[第15章 定義 15.1](./ch15-stirling-formula-and-jensen.md#def-15-1)<!--/ref-->で定めた$U_0 := \mathbb{C} \setminus (-\infty, 0]$上の一価正則な枝（$e^{\operatorname{Log}\Gamma(s)} = \Gamma(s)$ゆえ$\operatorname{Re}(\operatorname{Log}\Gamma(s)) = \log\lvert\Gamma(s)\rvert$）とする。$c > 0$よりすべての$t \in \mathbb{R}$で$s = c + it$は右開半平面$\{\operatorname{Re}(s) > 0\}$に含まれるため主値偏角は$\lvert\operatorname{Arg} s\rvert < \frac{\pi}{2} \le \pi - \frac{\pi}{4}$であり、同定理（$\delta = \frac{\pi}{4}$）より$\lvert t\rvert \ge \max(1, c)$に対して

$$
\begin{aligned}
\operatorname{Log}\Gamma(s)
&= \left(s - \frac{1}{2}\right)\operatorname{Log}s - s \\
&\quad + \frac{1}{2}\log(2\pi) + O_c\!\left(\frac{1}{\lvert t\rvert}\right)
\end{aligned}
$$

が成り立つ。$s = c + it$（$\lvert t\rvert \ge \max(1, c)$）に対し、$\log\lvert c + it\rvert = \log\lvert t\rvert + O_c(t^{-2})$、かつ$t < 0$も含めて主値偏角は

$$
\begin{aligned}
\operatorname{Arg}(c + it)
&= \operatorname{sgn}(t)\left(\frac{\pi}{2} - \arctan\!\left(\frac{c}{\lvert t\rvert}\right)\right) \\
&= \operatorname{sgn}(t)\frac{\pi}{2} - \frac{c}{t} + O_c(\lvert t\rvert^{-3})
\end{aligned}
$$

（$-\operatorname{sgn}(t)\frac{c}{\lvert t\rvert} = -\frac{c}{t}$および$0 < u \le 1$での$\arctan u = u + O(u^3)$による）であるから、実部をとれば

$$
\begin{aligned}
\log\lvert\Gamma(c + it)\rvert
&= \operatorname{Re}\bigl(\operatorname{Log}\Gamma(c + it)\bigr) \\
&= \left(c - \frac{1}{2}\right)\log\lvert c + it\rvert - t\operatorname{Arg}(c + it) - c \\
&\quad + \frac{1}{2}\log(2\pi) + O_c\!\left(\frac{1}{\lvert t\rvert}\right) \\
&= \left(c - \frac{1}{2}\right)\log\lvert t\rvert - \frac{\pi}{2}\lvert t\rvert \\
&\quad + \frac{1}{2}\log(2\pi) + O_c\!\left(\frac{1}{\lvert t\rvert}\right)
\end{aligned}
$$

となる（$-t \cdot \left(-\frac{c}{t}\right) = +c$と$-c$が$t > 0,\ t < 0$の両方で相殺する<!--mn:mn-22-2-->！）。したがって$\lvert t\rvert \ge \max(1, c)$で$\lvert\Gamma(c + it)\rvert \ll_c \lvert t\rvert^{c - 1/2} e^{-\frac{\pi}{2}\lvert t\rvert}$であり、有界区間$[-\max(1, c), \max(1, c)]$上で連続有界ゆえ$\int_{-\infty}^\infty \lvert\Gamma(c + it)\rvert\,dt < \infty$が確定する。よって(2)を適用すれば$e^{-x} = \frac{1}{2\pi i}\int_{(c)}\Gamma(s)x^{-s}\,ds$がすべての$c > 0,\ x > 0$で成立する。$\blacksquare$

::: margin mn-22-2 | 相殺して純粋な指数減衰が残る | $-t \cdot \left(-\frac{c}{t}\right) = +c$と$-c$が$t > 0,\ t < 0$の両方で相殺する
スターリング展開の実部において、$\operatorname{Re}(-s) = -c$と虚軸方向偏角の線形補正$-t \cdot (-c/t) = +c$がちょうど打ち消し合うため、$\lvert \Gamma(c + it)\rvert$の漸近形$\sqrt{2\pi}\lvert t\rvert^{c-1/2}e^{-\frac{\pi}{2}\lvert t\rvert}$には$\exp(\pm c)$の因子が現れません。この指数減衰$e^{-\frac{\pi}{2}\lvert t\rvert}$こそが、リーマン原論文の第2証明でガンマ因子とテータ積分を結び合わせる駆動力になります。
:::

カーエン＝メリン積分（<!--ref:mellin#thm-22-1|定理 {n}.1-->[定理 22.1](#thm-22-1)<!--/ref--> (4)）はすでに即戦力として輝く。実際、$x$を$n/X$へ置き換えて$\Lambda(n)$を掛けて足し上げると（指数重み$e^{-y}$はコンパクト台ではないため後の<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 定理 {n}.2-->[第23章 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref-->の直接の適用対象ではないが、<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->を用いて<!--ex:mellin#exr-22-1|問題 {n}.1-->[問題 22.1](../exercises/ex22.md#exr-22-1)<!--/ex-->で同様に正当化する）、$\operatorname{Re}(s) = c > 1$上の線積分だけで

$$
\sum_{n = 1}^{\infty} \Lambda(n) e^{-n / X}
= \frac{1}{2\pi i}\int_{(c)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right) \Gamma(s)\,X^s\,ds
$$

が得られ、積分路を左へ移動するだけで$\psi(X)$の指数重み版$\sum_{n=1}^\infty \Lambda(n)e^{-n/X}$の漸近展開が即座に読める（<!--ex:mellin#exr-22-1|問題 {n}.1-->[問題 22.1](../exercises/ex22.md#exr-22-1)<!--/ex-->）。しかし、$e^{-y}$のような指数減衰重みは$0 < y < \infty$全体へ無限に裾を引いてしまうため、「ちょうど区間$[0, x]$の近傍だけを切り取りたい」ときには、有限区間外で完全にゼロになる**コンパクト台の滑らかな関数**が欲しくなる。それが次節の主役である。

---

<a id="sec-22-3"></a>
## §22.3 演習問題

---

<a id="col-22-01"></a>
