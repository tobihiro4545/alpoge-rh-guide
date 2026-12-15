# 第<!--chnum:fourier-->18<!--/chnum-->章 波を分解するレンズ——ガウスの自己双対性とフーリエ反転公式

<!--ch:improper-schwartz-->[第17章](./ch17-improper-integrals-and-schwartz-space.md)<!--/ch-->で私たちは、ルベーグ積分を仮定せず大学初年次の微積分学だけで無限積分の極限交換と順序交換を保証する2本の定理（<!--ref:improper-schwartz#thm-17-1|定理 {n}.1-->[定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref-->・<!--ref:improper-schwartz#thm-17-2|定理 {n}.2-->[定理 17.2](./ch17-improper-integrals-and-schwartz-space.md#thm-17-2)<!--/ref-->）を確立し、フーリエ変換$\widehat{f}(y)$が自分自身をぴったり保つ理想の舞台**シュワルツ空間$\mathcal{S}(\mathbb{R})$**を手に入れた。

では次に何をすべきだろうか。関数$f(x)$を周波数スペクトル$\widehat{f}(y) = \int_{-\infty}^\infty f(x)e^{-2\pi i x y}\,dx$へ分解しただけで満足するなら、それは光をプリズムに通して虹色の成分を眺めるだけの片道切符にすぎない。私たちが本当に欲しいのは、そのスペクトルの側から逆に足し上げて**元の関数$f(x)$を間違いなく復元できる往復切符**、すなわち

$$
f(x) = \int_{-\infty}^{\infty} \widehat{f}(y) e^{2\pi i x y}\,dy
$$

という**フーリエ反転公式**（Fourier inversion formula）である。もしこれが証明できれば、フーリエ変換$\mathcal{F}\colon \mathcal{S}(\mathbb{R}) \to \mathcal{S}(\mathbb{R})$は単なる線型写像ではなく、構造を丸ごと保存する**全単射**であり、空間側と周波数側が完全に1対1で対応する「双対の鏡」になる。さらにこの反転公式こそが、<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->のポアソン和公式やテータ変換、<!--ch:mellin-->[第20章](./ch20-mellin-transform-and-smoothing.md)<!--/ch-->のメリン反転公式を通じて、最終的に素数の階段とゼータ零点を結びつける核心である。

ところが、反転公式を正面から計算しようとすると、いきなり壁にぶつかる。右辺の$\int_{-\infty}^\infty \widehat{f}(y)e^{2\pi i x y}\,dy$に$\widehat{f}(y) = \int_{-\infty}^\infty f(t)e^{-2\pi i t y}\,dt$をそのまま代入すると、

$$
\int_{-\infty}^{\infty} \left(\int_{-\infty}^{\infty} f(t) e^{2\pi i (x - t) y}\,dt\right)dy
$$

という2重積分になるが、被積分関数の絶対値は$\lvert f(t)\rvert$であり、$f(t) \ne 0$なる点では$y$について積分すると$\int_{-\infty}^\infty \lvert f(t)\rvert\,dy = +\infty$と発散してしまう（したがって$f \not\equiv 0$である限り絶対積分が収束しない）！ そのためそのままではフビニの定理（<!--ref:improper-schwartz#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-improper-integrals-and-schwartz-space.md#thm-17-2)<!--/ref-->）が使えない。

この壁を突破する鮮やかなアイデアが、**ガウス関数による「ぼかし（正則化）」**である。まず<!--ref:fourier#sec-18-1|§{n}.1-->[§18.1](#sec-18-1)<!--/ref-->で、複素線積分の長方形周回路（<!--ref:cauchy-integral#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-cauchy-integral-and-analyticity.md#thm-6-2)<!--/ref-->）を用いて、ガウス関数$g(x) = e^{-\pi x^2}$がフーリエ変換しても完全に同じ形に戻る**自己双対性**$\widehat{e^{-\pi x^2}}(y) = e^{-\pi y^2}$を完全証明する。続いて<!--ref:fourier#sec-18-2|§{n}.2-->[§18.2](#sec-18-2)<!--/ref-->で、周波数側に減衰因子$e^{-\pi \varepsilon^2 y^2}$を掛けてフビニの定理を安全に発動し、空間側に現れる幅$\varepsilon$の鋭い釣鐘**ガウス近似単位元**（Gaussian approximate identity）の極限$\varepsilon \to 0+$をとることで、**フーリエ反転公式**を1行の濁りもなく証明する。最後に<!--ref:fourier#sec-18-3|§{n}.3-->[§18.3](#sec-18-3)<!--/ref-->で、空間と周波数の間で内積と$L^2$エネルギーが完全に保存される**パーセバルの等式**と**プランシュレル等式**を証明しよう。

---

<a id="sec-18-1"></a>
## §18.1 長方形周回路によるガウス関数$e^{-\pi x^2}$の自己双対性

::: prereq
### 星形領域におけるコーシーの積分定理 | <!--ref:cauchy-integral#thm-6-2|第{n}章 §{n}.2 定理 {n}.2-->[第6章 §6.2 定理 6.2](./ch06-cauchy-integral-and-analyticity.md#thm-6-2)<!--/ref-->
整関数$e^{-\pi z^2}$の長方形周回路に沿う複素線積分が$0$になること。

### 広義リーマン積分の積分記号下微分 | <!--ref:improper-schwartz#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref-->
優関数のもとでの広義積分の連続性とパラメータ微分（ガウス積分の初等証明で使用）。

### シュワルツ空間とフーリエ変換の対称性 | <!--ref:improper-schwartz#thm-17-3|第{n}章 §{n}.3 定理 {n}.3-->[第17章 §17.3 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref-->
フーリエ変換の定義（<!--ref:improper-schwartz#def-17-2|定義 {n}.2-->[定義 17.2](./ch17-improper-integrals-and-schwartz-space.md#def-17-2)<!--/ref-->）とスケーリング則・平行移動則。
:::

フーリエ変換の計算において、ガウス関数$e^{-\pi x^2}$ほど特別な存在はない。なぜなら、まず$x = 0$でのフーリエ変換の値$\widehat{g}(0) = \int_{-\infty}^\infty e^{-\pi x^2}\,dx$がぴったり$1$になるだけでなく、任意の周波数$y \in \mathbb{R}$に対しても

$$
\begin{aligned}
\widehat{g}(y)
&= \int_{-\infty}^{\infty} e^{-\pi x^2} e^{-2\pi i x y}\,dx \\
&= e^{-\pi y^2} \int_{-\infty}^{\infty} e^{-\pi (x + i y)^2}\,dx
\end{aligned}
$$

と**平方完成**（completing the square）ができるからだ！

もし積分変数$x$の右に付いた複素数のズレ$+iy$を、平行移動の変数変換$z = x + iy$で吸収してよいのなら、積分の値は$\int_{-\infty}^\infty e^{-\pi z^2}\,dz = 1$に戻り、$\widehat{g}(y) = e^{-\pi y^2}$となるはずである。しかし$x \in \mathbb{R}$を動かすとき、$z = x + iy$は実軸ではなく高さ$y$の**水平直線**$\operatorname{Im}(z) = y$を走っている。この水平直線上の積分が実軸上の積分と等しいことを保証してくれるのが、まさに<!--ch:cauchy-integral-->[第6章](./ch06-cauchy-integral-and-analyticity.md)<!--/ch-->で証明した**コーシーの積分定理**（長方形周回路の縦辺が$R \to \infty$で消滅する議論）である<!--mn:mn-18-1-->！

::: margin mn-18-1 | 実数変数変換では不可能な移動 | 長方形周回路
実数の範囲で変数変換$u = x + c$（$c \in \mathbb{R}$）を行うのは実軸上の平行移動ですが、$c = iy$という純虚数方向のシフトは複素平面内の積分路移動にほかなりません。被積分関数$e^{-\pi z^2}$が複素平面$\mathbb{C}$全体で極を1つも持たない整関数であり、かつ横へ行くほど$e^{-\pi R^2}$の速さで暴落してくれるからこそ、長方形の左右の縦辺が完全に消えてくれます。
:::

その前にまず、ガウス積分の基本値$\int_{-\infty}^\infty e^{-\pi x^2}\,dx = 1$（すなわち$\int_0^\infty e^{-u^2}\,du = \frac{\sqrt{\pi}}{2}$）を確かめておこう。<!--ch:gamma-function-->[第11章](./ch11-gamma-function-and-reflection.md)<!--/ch-->の$\Gamma(1/2) = \sqrt{\pi}$で$t = u^2$と置換すればすぐ得られるが、実は<!--ref:improper-schwartz#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref-->（積分記号下の微分）だけを使えば、2変数重積分の極座標変換（ヤコビアン）すら使わずにわずか数行で直接証明することもできる。検算も兼ねて両面を押さえておこう。

<a id="lem-18-1"></a>
> **補題 18.1（ガウス積分の厳密値）**
> 広義リーマン積分として次が成り立つ：
>
> $$
> \int_{-\infty}^{\infty} e^{-\pi x^2}\,dx = 1.
> $$

**証明.** ガウス関数$x \mapsto e^{-\pi x^2}$は$\mathbb{R}$上連続かつ偶関数であり、$\lvert x\rvert \ge 1$で$e^{-\pi x^2} \le e^{-\pi \lvert x\rvert}$ゆえ$\mathbb{R}$上で絶対収束する。変数変換$u = \sqrt{\pi}\,x$（$du = \sqrt{\pi}\,dx$）により、示すべき等式は$\int_0^\infty e^{-u^2}\,du = \frac{\sqrt{\pi}}{2}$と同値である。

方法1として<!--ref:gamma-function#thm-11-3|第{n}章 定理 {n}.3-->[第11章 定理 11.3](./ch11-gamma-function-and-reflection.md#thm-11-3)<!--/ref-->の$\Gamma(1/2) = \sqrt{\pi}$を用いれば、$t = u^2$（$dt = 2u\,du$）の置換で

$$
\begin{aligned}
\sqrt{\pi}
&= \Gamma\!\left(\frac{1}{2}\right) \\
&= \int_0^\infty e^{-t} t^{-1/2}\,dt \\
&= 2\int_0^\infty e^{-u^2}\,du
\end{aligned}
$$

となり直ちに従う。

方法2として1変数微積分のみで自己完結に示すには、$t \ge 0$に対して関数

$$
\begin{aligned}
G(t) &:= \left(\int_0^t e^{-u^2}\,du\right)^2 \\
&\quad + \int_0^1 \frac{e^{-t^2(1 + v^2)}}{1 + v^2}\,dv
\end{aligned}
$$

を考える（各$t \ge 0$に対して第2項の被積分関数は有界閉区間$[0, 1]$上で連続である）。$f(t, v) := \frac{e^{-t^2(1 + v^2)}}{1 + v^2}$と$\partial_t f(t, v) = -2t e^{-t^2(1 + v^2)}$は$[0, \infty) \times [0, 1]$上で連続であり、任意の$T > 0$に対し$[0, T] \times [0, 1]$上で有界ゆえ、各$[0, T]$に<!--ref:improper-schwartz#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref--> (2) を適用することで$G$は$[0, \infty)$上$C^1$級となる。第1項では微積分学の基本定理と連鎖律を用いて、

$$
\begin{aligned}
G'(t)
&= 2 e^{-t^2}\int_0^t e^{-u^2}\,du \\
&\quad - 2t e^{-t^2}\int_0^1 e^{-t^2 v^2}\,dv
\end{aligned}
$$

を得る。$t = 0$では両項とも直接$0$ゆえ$G'(0) = 0$であり、$t > 0$では第2項で$w = t v$（$dw = t\,dv$）と置換することで

$$
\begin{aligned}
G'(t)
&= 2 e^{-t^2}\int_0^t e^{-u^2}\,du \\
&\quad - 2 e^{-t^2}\int_0^t e^{-w^2}\,dw \\
&= 0
\end{aligned}
$$

となる。よって$G(t)$は$[0, \infty)$上で定数であり、$G(0) = \int_0^1 \frac{dv}{1 + v^2} = \frac{\pi}{4}$に等しい。一方、$t \ge 1$では第2項について

$$
\begin{aligned}
0
&\le \int_0^1 \frac{e^{-t^2(1 + v^2)}}{1 + v^2}\,dv \\
&\le e^{-t^2}\int_0^1 dv \\
&= e^{-t^2} \xrightarrow{t \to \infty} 0
\end{aligned}
$$

であるから、$t \to \infty$の極限をとれば$\bigl(\int_0^\infty e^{-u^2}\,du\bigr)^2 = \frac{\pi}{4}$を得る。被積分関数は正ゆえ$\int_0^\infty e^{-u^2}\,du = \frac{\sqrt{\pi}}{2}$、すなわち$\int_{-\infty}^\infty e^{-\pi x^2}\,dx = 1$である。$\blacksquare$

なお、<!--ref:fourier#lem-18-1|補題 {n}.1-->[補題 18.1](#lem-18-1)<!--/ref-->を複素平面の水平直線へ広げ、複素定数$w$についての「シフト不変性」を組み込んだものが、次の**ガウス関数の自己双対性定理**である。

<a id="thm-18-1"></a>
> **定理 18.1（ガウス関数$e^{-\pi x^2}$のフーリエ自己双対性とスケール変換）**
> 1. **複素平行移動不変性**
>    すべての複素数$w \in \mathbb{C}$に対して広義リーマン積分$\int_{-\infty}^\infty e^{-\pi(x + w)^2}\,dx$は絶対収束し、その値は$w$に依らず一定である：
>
>    $$
>    \int_{-\infty}^{\infty} e^{-\pi (x + w)^2}\,dx = 1.
>    $$
>
> 2. **フーリエ自己双対性とスケール変換**
>    $g(x) := e^{-\pi x^2} \in \mathcal{S}(\mathbb{R})$とおくと、すべての$y \in \mathbb{R}$に対して
>
>    $$
>    \widehat{g}(y) = e^{-\pi y^2} = g(y)
>    $$
>
>    が成り立つ。さらに任意の正の実数$a > 0$と$g_a(x) := e^{-\pi a x^2}$に対して、すべての$y \in \mathbb{R}$で
>
>    $$
>    \widehat{g_a}(y) = \frac{1}{\sqrt{a}}e^{-\pi y^2 / a}.
>    $$

**証明.** **(1)** $w = u + i v$（$u, v \in \mathbb{R}$）とおく。実数の平行移動$x' = x + u$により

$$
\int_{-\infty}^{\infty} e^{-\pi(x + u + iv)^2}\,dx
= \int_{-\infty}^{\infty} e^{-\pi(x' + iv)^2}\,dx'
$$

と帰着でき、また$\lvert e^{-\pi(x' + iv)^2}\rvert = e^{\pi v^2} e^{-\pi (x')^2}$ゆえ任意の$w \in \mathbb{C}$に対して積分は絶対収束する。よって最初から$w = iv$（$v \in \mathbb{R}$）の場合を示せばよい。$v = 0$なら<!--ref:fourier#lem-18-1|補題 {n}.1-->[補題 18.1](#lem-18-1)<!--/ref-->そのものゆえ、以下$v \ne 0$とする（対称性または同じ手順で$v > 0,\ v < 0$の両方を一括で扱えるが、向きを明瞭にするためまず$v > 0$を扱い、$v < 0$は$\overline{e^{-\pi(x - i\lvert v\rvert)^2}} = e^{-\pi(x + i\lvert v\rvert)^2}$と複素共役から即座に出ることに注意しよう<!--mn:mn-18-2-->）。

::: margin mn-18-2 | 下半平面の場合を共役1行で片付ける理由 | $\overline{e^{-\pi(x - i\lvert v\rvert)^2}} = e^{-\pi(x + i\lvert v\rvert)^2}$と複素共役から即座に出る
$v < 0$では$v = -\lvert v\rvert$とおくと、被積分関数$e^{-\pi(x - i\lvert v\rvert)^2}$は$e^{-\pi(x + i\lvert v\rvert)^2}$の複素共役そのものです。したがって$v > 0$のケースで積分値が実数$1$であると証明できさえすれば、共役をとることで$v < 0$の積分値も$\overline{1} = 1$と自動的に確定します。
:::

いま$v > 0$を固定し、各$R > 0$に対して4頂点$-R, R, R + iv, -R + iv$を反時計回りに結ぶ長方形閉曲線$\Gamma_R := \gamma_1 + \gamma_2 + \gamma_3 + \gamma_4$を考える：
- 下辺$\gamma_1$：$z = t$（$t \colon -R \to R$）
- 右辺$\gamma_2$：$z = R + i s$（$s \colon 0 \to v$）
- 上辺$\gamma_3$：$z = t + i v$（$t \colon R \to -R$、左向き）
- 左辺$\gamma_4$：$z = -R + i s$（$s \colon v \to 0$）

被積分関数$h(z) := e^{-\pi z^2}$は$\mathbb{C}$全体で正則（整関数）であるから、星形領域$\mathbb{C}$におけるコーシーの積分定理（<!--ref:cauchy-integral#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-cauchy-integral-and-analyticity.md#thm-6-2)<!--/ref-->）より

$$
\int_{\Gamma_R} e^{-\pi z^2}\,dz = 0.
$$

各辺の積分を書き下すと、

$$
\begin{aligned}
\int_{-R}^{R} e^{-\pi t^2}\,dt &- \int_{-R}^{R} e^{-\pi (t + i v)^2}\,dt \\
&= -\int_{\gamma_2} e^{-\pi z^2}\,dz - \int_{\gamma_4} e^{-\pi z^2}\,dz.
\end{aligned}
$$

右辺の縦2辺$\gamma_2, \gamma_4$上の絶対値をML評価（<!--ref:cauchy-integral#lem-6-1|第{n}章 補題 {n}.1-->[第6章 補題 6.1](./ch06-cauchy-integral-and-analyticity.md#lem-6-1)<!--/ref-->）で抑えよう。$z = \pm R + i s$（$0 \le s \le v$）上では$\operatorname{Re}(z^2) = R^2 - s^2 \ge R^2 - v^2$ゆえ、

$$
\bigl\lvert e^{-\pi z^2}\bigr\rvert
= e^{-\pi (R^2 - s^2)}
\le e^{\pi v^2} e^{-\pi R^2}
$$

が成り立つ。両辺とも弧長$L(\gamma_2) = L(\gamma_4) = v$であるから、

$$
\begin{aligned}
\left\lvert \int_{\gamma_2} e^{-\pi z^2}\,dz + \int_{\gamma_4} e^{-\pi z^2}\,dz\right\rvert
&\le 2 v e^{\pi v^2} e^{-\pi R^2} \\
&\xrightarrow{R \to \infty} 0.
\end{aligned}
$$

また左辺の第1項は$R \to \infty$で<!--ref:fourier#lem-18-1|補題 {n}.1-->[補題 18.1](#lem-18-1)<!--/ref-->より$1$へ、第2項は$\int_{-\infty}^\infty e^{-\pi(t + iv)^2}\,dt$へ収束する（絶対収束ゆえ対称極限$\lim_{R\to\infty}\int_{-R}^R$は両側極限に一致する）。したがって

$$
\int_{-\infty}^{\infty} e^{-\pi(t + iv)^2}\,dt = 1.
$$

$v < 0$の場合は$v = -\lvert v\rvert$として両辺の複素共役をとれば$\overline{1} = 1$となり、すべての$w \in \mathbb{C}$で(1)が証明された。

**(2)** 任意の$y \in \mathbb{R}$に対し、指数部分を平方完成すると

$$
-\pi x^2 - 2\pi i x y
= -\pi(x + iy)^2 - \pi y^2
$$

であるから、(1)で$w = iy$とおいて

$$
\begin{aligned}
\widehat{g}(y)
&= \int_{-\infty}^{\infty} e^{-\pi x^2 - 2\pi i x y}\,dx \\
&= e^{-\pi y^2} \int_{-\infty}^{\infty} e^{-\pi(x + iy)^2}\,dx \\
&= e^{-\pi y^2}.
\end{aligned}
$$

さらに$a > 0$に対し$g_a(x) = g(\sqrt{a}\,x)$であるから、スケーリング則（<!--ref:improper-schwartz#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref--> (4)）を適用すれば、

$$
\widehat{g_a}(y)
= \frac{1}{\sqrt{a}}\,\widehat{g}\!\left(\frac{y}{\sqrt{a}}\right)
= \frac{1}{\sqrt{a}} e^{-\pi y^2 / a}
$$

を得る。$\blacksquare$

<!--ref:fourier#thm-18-1|定理 {n}.1-->[定理 18.1](#thm-18-1)<!--/ref-->のスケール変換の式$\widehat{g_a}(y) = a^{-1/2}e^{-\pi y^2/a}$をじっくり眺めてみよう。もし$a$を大きくして$g_a(x)$を原点付近の狭い幅に**ぎゅっと押し縮める**と、$\widehat{g_a}(y)$の指数は$-\pi y^2/a$と緩やかになって周波数側では**横に大きく広がる**。逆に$a = \varepsilon^2$（$\varepsilon \to 0+$）を周波数側に置いた関数$h_\varepsilon(y) = e^{-\pi\varepsilon^2 y^2}$のフーリエ変換をとると、空間側では面積$1$を保ったまま幅$\varepsilon$に急峻に尖る関数

$$
K_\varepsilon(x) := \frac{1}{\varepsilon}e^{-\pi x^2 / \varepsilon^2}
$$

へと変身する！ この「幅$\varepsilon$で鋭く尖り、面積は常に$1$の釣鐘」こそが、次節でフーリエ反転公式を1発で引き出す秘密兵器である。

---

<a id="sec-18-2"></a>
## §18.2 ガウス近似単位元とフーリエ反転公式

::: prereq
### 広義リーマン積分の極限交換とフビニ型順序交換 | <!--ref:improper-schwartz#thm-17-2|第{n}章 §{n}.2 定理 {n}.2-->[第17章 §17.2 定理 17.2](./ch17-improper-integrals-and-schwartz-space.md#thm-17-2)<!--/ref-->
優収束型極限交換（<!--ref:improper-schwartz#thm-17-1|定理 {n}.1-->[定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref-->）および絶対収束下の2重積分交換。

### シュワルツ空間の性質とフーリエ基本則 | <!--ref:improper-schwartz#thm-17-3|第{n}章 §{n}.3 定理 {n}.3-->[第17章 §17.3 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref-->
$f \in \mathcal{S}(\mathbb{R})$に対する$\widehat{f} \in \mathcal{S}(\mathbb{R})$と変調・平行移動の公式。

### ガウス関数の自己双対性とスケール変換 | <!--ref:fourier#thm-18-1|§{n}.1 定理 {n}.1-->[§18.1 定理 18.1](#thm-18-1)<!--/ref-->
$\widehat{e^{-\pi a x^2}}(y) = a^{-1/2}e^{-\pi y^2/a}$。
:::

なぜフーリエ反転公式の直接証明でフビニの定理が使えなかったのかを思い出そう。問題は「周波数$y$の積分$\int_{-\infty}^\infty \widehat{f}(y)e^{2\pi i x y}\,dy$の中に$\widehat{f}(y) = \int f(t)e^{-2\pi i t y}\,dt$を代入したとき、$y$方向の絶対積分が発散する」ことにあった。

では、周波数側に**ガウスの減衰因子$e^{-\pi \varepsilon^2 y^2}$**（$\varepsilon > 0$）をそっと掛けて、

$$
I_\varepsilon(x) := \int_{-\infty}^{\infty} \widehat{f}(y) e^{-\pi \varepsilon^2 y^2} e^{2\pi i x y}\,dy
$$

を計算したらどうなるだろうか。任意の$f \in \mathcal{S}(\mathbb{R})$（あるいはもっと広く、$\mathbb{R}$上で有界かつ連続で$\int\lvert f\rvert < \infty$かつ$\int\lvert\widehat{f}\rvert < \infty$を満たす関数）に対して、
1. まず$\varepsilon \to 0+$の極限では、$\bigl\lvert \widehat{f}(y) e^{-\pi\varepsilon^2 y^2} e^{2\pi i x y}\bigr\rvert \le \lvert \widehat{f}(y)\rvert$であり$\int_{-\infty}^\infty \lvert \widehat{f}(y)\rvert\,dy < \infty$ゆえ、<!--ref:improper-schwartz#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref--> (1) によって直ちに

   $$
   \lim_{\varepsilon \to 0+} I_\varepsilon(x)
   = \int_{-\infty}^{\infty} \widehat{f}(y) e^{2\pi i x y}\,dy
   $$

   が成り立つ！
2. 一方、固定した$\varepsilon > 0$のもとでは、$h(y) := e^{-\pi\varepsilon^2 y^2} e^{2\pi i x y}$自身が$y$に関して急減少するため、2重積分は**完全に絶対収束**する。しかも**乗算公式**$\int \widehat{f}(y)h(y)\,dy = \int f(t)\widehat{h}(t)\,dt$で$h$のフーリエ変換をとると、<!--ref:fourier#thm-18-1|定理 {n}.1-->[定理 18.1](#thm-18-1)<!--/ref-->から$\widehat{h}(t) = K_\varepsilon(x - t)$（$K_\varepsilon(u) := \varepsilon^{-1}e^{-\pi u^2/\varepsilon^2}$）が現れて

   $$
   \begin{aligned}
   I_\varepsilon(x)
   &= \int_{-\infty}^{\infty} f(t) K_\varepsilon(x - t)\,dt \\
   &= (f \star K_\varepsilon)(x)
   \end{aligned}
   $$

   となる！ そして$\varepsilon \to 0+$で幅$\varepsilon$のガウス核$K_\varepsilon$は点$x$の重みだけを切り出す**近似単位元**（approximate identity）として振る舞い、$f$の有界性と連続性から$I_\varepsilon(x) \to f(x)$に収束する。

すなわち、$\lim_{\varepsilon\to 0+} I_\varepsilon(x)$を2通りの道から計算するだけで、

$$
f(x) = \lim_{\varepsilon \to 0+} I_\varepsilon(x) = \int_{-\infty}^{\infty} \widehat{f}(y) e^{2\pi i x y}\,dy
$$

と反転公式が鮮やかに落ちるのである！

この筋道を1行の飛躍もなく仕上げるため、まず**連続畳み込み**と**ガウス近似単位元**の性質を定式化・証明しよう。記号については本書の規約に従い、ディリクレ畳み込み$*$と明確に区別して連続畳み込みには$\star$を用いる。

<a id="def-18-1"></a>
> **定義 18.1（連続畳み込みとガウス近似単位元）**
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

<a id="lem-18-2"></a>
> **補題 18.2（畳み込みの基本性質とガウス近似単位元の収束）**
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

**証明.** **(1)** 変数変換$u = x - t$により$\int f(t)g(x-t)\,dt = \int f(x-u)g(u)\,du$ゆえ$f \star g = g \star f$である。また$f, g \in \mathcal{S}(\mathbb{R})$より任意の$k \in \mathbb{Z}_{\ge 0}$と固定した$t$に対し$x \mapsto f(t)g^{(k)}(x - t)$の絶対値は$\lvert f(t)\rvert \lVert g\rVert_{0, k}$という$x$に依らない可積分優関数で抑えられるから、<!--ref:improper-schwartz#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref--> (2) を繰り返し適用して$f \star g \in C^\infty(\mathbb{R})$かつ$(f \star g)^{(k)} = f \star g^{(k)}$（$g \star f$から$= f^{(k)} \star g$）が成り立つ。

さらに$f \star g \in \mathcal{S}(\mathbb{R})$を確かめるため、任意の$m, k \in \mathbb{Z}_{\ge 0}$をとる。ここでは三角不等式に基づく評価$\lvert x\rvert^m = \lvert t + (x - t)\rvert^m \le 2^m(\lvert t\rvert^m + \lvert x - t\rvert^m)$を用いる<!--mn:mn-18-3-->。

::: margin mn-18-3 | 三角不等式と$m$乗の分離 | $\lvert x\rvert^m = \lvert t + (x - t)\rvert^m \le 2^m(\lvert t\rvert^m + \lvert x - t\rvert^m)$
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

を満たす。ゆえに<!--ref:improper-schwartz#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-improper-integrals-and-schwartz-space.md#thm-17-2)<!--/ref-->を適用でき、内側で$u = x - t$と置換すれば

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

（<!--ref:fourier#lem-18-1|補題 {n}.1-->[補題 18.1](#lem-18-1)<!--/ref-->）。さらに$\delta > 0$に対して同様に$u = x/\varepsilon$と置換すると、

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

なお、<!--ref:fourier#lem-18-2|補題 {n}.2-->[補題 18.2](#lem-18-2)<!--/ref--> (3) の中で「有界な区分的連続関数をガウス核で畳み込むと、跳びの点で中点$\frac{1}{2}(f(x+)+f(x-))$に収束する」ことを同時に証明しておいた点は、<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->や<!--ch:mellin-->[第20章](./ch20-mellin-transform-and-smoothing.md)<!--/ch-->で階段関数を滑らかにする際にも直結する見事な仕組みである。

これでいよいよ、フーリエ解析の最高峰の1つ**フーリエ反転公式**を証明できる。

<a id="thm-18-2"></a>
> **定理 18.2（フーリエ乗算公式・反転公式・$\mathcal{S}(\mathbb{R})$上の全単射性）**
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

**証明.** **(1)** 2変数関数$\Psi(t, y) := f(t) h(y) e^{-2\pi i t y}$は$\mathbb{R} \times \mathbb{R}$上で局所格子区分的連続（<!--ref:improper-schwartz#lem-17-1|第{n}章 補題 {n}.1-->[第17章 補題 17.1](./ch17-improper-integrals-and-schwartz-space.md#lem-17-1)<!--/ref-->の仮定を満たす。実際、$f$と$h$はそれぞれ1変数として局所区分的連続ゆえ任意の有界閉長方形の各小長方形上で連続延長可能であり、さらに格子線上でも一方の変数を固定した関数は他方の変数について区分的連続である）であり、$\sup\lvert f\rvert = M_1 < \infty,\ \sup\lvert h\rvert = M_2 < \infty$ゆえ、すべての$(t, y) \in \mathbb{R} \times \mathbb{R}$で

$$
\begin{aligned}
\lvert \Psi(t, y)\rvert &\le M_1 \lvert h(y)\rvert, \\
\lvert \Psi(t, y)\rvert &\le M_2 \lvert f(t)\rvert
\end{aligned}
$$

が成り立ち、さらに反復絶対積分も$\bigl(\int\lvert f\rvert\bigr)\bigl(\int\lvert h\rvert\bigr) < \infty$である。ゆえに<!--ref:improper-schwartz#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-improper-integrals-and-schwartz-space.md#thm-17-2)<!--/ref-->から

$$
\begin{aligned}
\int_{-\infty}^{\infty} \widehat{f}(y) h(y)\,dy
&= \int_{-\infty}^{\infty} \left(\int_{-\infty}^{\infty} f(t) e^{-2\pi i t y}\,dt\right) h(y)\,dy \\
&= \int_{-\infty}^{\infty} f(t) \left(\int_{-\infty}^{\infty} h(y) e^{-2\pi i t y}\,dy\right) dt \\
&= \int_{-\infty}^{\infty} f(t) \widehat{h}(t)\,dt.
\end{aligned}
$$

**(2)** 点$x \in \mathbb{R}$と$\varepsilon > 0$を固定し、補助関数$h(y) := e^{-\pi\varepsilon^2 y^2} e^{2\pi i x y} \in \mathcal{S}(\mathbb{R})$をとる。変調則（<!--ref:improper-schwartz#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref--> (4)）と<!--ref:fourier#thm-18-1|定理 {n}.1-->[定理 18.1](#thm-18-1)<!--/ref--> (2)（$a = \varepsilon^2$）より、$h$のフーリエ変換は

$$
\begin{aligned}
\widehat{h}(t)
&= \widehat{g_{\varepsilon^2}}(t - x) \\
&= \frac{1}{\varepsilon} e^{-\pi (t - x)^2 / \varepsilon^2} \\
&= K_\varepsilon(x - t)
\end{aligned}
$$

となる。さらに$\widehat{f}$は$f$の絶対可積分性と<!--ref:improper-schwartz#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref--> (2) より連続かつ$\lvert\widehat{f}(y)\rvert \le \int\lvert f\rvert < \infty$と有界であるから、(1)を$f$と$h$に適用できて、

$$
\begin{aligned}
\int_{-\infty}^{\infty} \widehat{f}(y) e^{-\pi\varepsilon^2 y^2} e^{2\pi i x y}\,dy
&= \int_{-\infty}^{\infty} f(t) K_\varepsilon(x - t)\,dt \\
&= (f \star K_\varepsilon)(x)
\end{aligned}
$$

がすべての$\varepsilon > 0$で成り立つ<!--mn:mn-18-4-->。

::: margin mn-18-4 | 乗算公式が2つの積分を橋渡しする | すべての$\varepsilon > 0$で成り立つ
左辺は「周波数側に幅$1/\varepsilon$のガウス減衰窓$e^{-\pi\varepsilon^2 y^2}$を乗せた積分」、右辺は「空間側を幅$\varepsilon$のガウス近似単位元で撫でた畳み込み平均」です。乗算公式によってこの2つが常にぴったり等しくなり、あとは$\varepsilon \to 0+$の極限を左右別々にとるだけで反転公式が生まれます。
:::

ここで任意の零列$\varepsilon_n \to 0+$に対して両辺の極限をとる。左辺の被積分関数は$\bigl\lvert\widehat{f}(y)e^{-\pi\varepsilon_n^2 y^2}e^{2\pi i x y}\bigr\rvert \le \lvert\widehat{f}(y)\rvert$で上から抑えられ、仮定より$\int_{-\infty}^\infty \lvert\widehat{f}(y)\rvert\,dy < \infty$、かつ各有界閉区間$[-R, R]$上で$e^{-\pi\varepsilon_n^2 y^2} \to 1$が一様収束するから、<!--ref:improper-schwartz#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-improper-integrals-and-schwartz-space.md#thm-17-1)<!--/ref--> (1) により左辺は$\int_{-\infty}^\infty \widehat{f}(y)e^{2\pi i x y}\,dy$へ収束する。一方右辺は、$f$が有界かつ連続であることから<!--ref:fourier#lem-18-2|補題 {n}.2-->[補題 18.2](#lem-18-2)<!--/ref--> (3) により$f(x)$へ収束する。ゆえに両辺が一致し、反転公式を得る。

**(3)** 任意の$f \in \mathcal{S}(\mathbb{R})$に対し、<!--ref:improper-schwartz#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref--> (3) より$\mathcal{F}f = \widehat{f} \in \mathcal{S}(\mathbb{R})$、および反転$(D_{-1}\mathcal{F})f(x) = \widehat{f}(-x) = \mathcal{F}^{-1}f(x)$も$\mathcal{S}(\mathbb{R})$に属する。(2) を書き換えれば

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

フーリエ反転公式の威力は、ただの復元に留まらない。$\mathcal{F}^2 f(x) = f(-x)$（偶関数なら$\mathcal{F}^2 f = f$）という性質から、たとえば**双対性のペアを1つ計算するだけで、逆向きのペアがただちに無料でもう1つ手に入る**！ 具体的には、<!--ex:fourier#exr-18-1|問題 {n}.1-->[問題 18.1](../exercises/ex18.md#exr-18-1)<!--/ex-->で見るように、両側指数減衰関数$e^{-2\pi a\lvert x\rvert}$のフーリエ変換を直接積分してコーシー＝ローレンツ型関数$\frac{a/\pi}{a^2 + y^2}$を得れば、反転公式(2)によって今度は$\int_{-\infty}^\infty \frac{a/\pi}{a^2 + y^2}e^{2\pi i x y}\,dy = e^{-2\pi a\lvert x\rvert}$という留数計算なしでは大変な積分が一撃で求まってしまう。

<a id="fig-18-01"></a>
::: figure fig-18-01 対話型図解 18.1：ガウス窓幅と周波数広がりの不確定性および反転復元
1. パラメータ$a$を動かし、空間幅が狭くなるほど周波数像が広がる不確定性関係（正規化した$\lvert f\rvert^2$と$\lvert\widehat{f}\rvert^2$による標準偏差積はガウス関数・変調ガウス波で最小値$\frac{1}{4\pi}$を保ち、矩形窓では周波数二次モーメントが発散する）と、各$a$ごとにフーリエ変換の前後で$L^2$エネルギーが一致すること（エネルギー自体は$a$に依存して変化する）を比べよう。
2. 正則化反転積分$I_\varepsilon(x) = \int_{-\infty}^\infty \widehat{f}(y)e^{-\pi\varepsilon^2 y^2}e^{2\pi i x y}\,dy = (f \star K_\varepsilon)(x)$の$\varepsilon$を$0+$へ近づけ、連続関数では元の関数$f(x)$へ復元され、不連続な矩形窓の跳びの点では連続関数の反転定理の直接の適用ではなくガウス畳み込みの極限として中点$\frac{1}{2}$へ収束する過程を確かめよう。なお、図の数値計算（誤差関数近似や数値積分を含む）は直感的確認であり、厳密な証明に代わるものではない。
:::

---

<a id="sec-18-3"></a>
## §18.3 プランシュレル等式とパーセバルの等式

::: prereq
### 乗算公式・反転公式・基本対称性 | <!--ref:fourier#thm-18-2|§{n}.2 定理 {n}.2-->[§18.2 定理 18.2](#thm-18-2)<!--/ref-->
$\widehat{\overline{g}}(y) = \overline{\widehat{g}(-y)}$（<!--ref:improper-schwartz#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref--> (4)）、乗算公式、および反転公式。
:::

空間側$f(x)$と周波数側$\widehat{f}(y)$が1対1に結びついた今、もう1つ自然な問いが浮かぶ。関数を波に分解したとき、**元の信号の「全エネルギー」$\int_{-\infty}^\infty \lvert f(x)\rvert^2\,dx$と、周波数スペクトルの「全エネルギー」$\int_{-\infty}^\infty \lvert\widehat{f}(y)\rvert^2\,dy$は等しいのだろうか**。また、2つの関数$f, g$の内積（直交性や重なり具合）はフーリエ変換前後で保存されるのだろうか。

私たちの正規化$\widehat{f}(y) = \int_{-\infty}^\infty f(x)e^{-2\pi i x y}\,dx$のもとでは、余分な定数倍すら一切現れず、これらが完璧に等号で結ばれる！ これが**パーセバルの等式**（Parseval's identity）と**プランシュレル等式**（Plancherel's identity）であり、後のメリン＝パーセバル公式（<!--ch:mellin-->[第20章](./ch20-mellin-transform-and-smoothing.md)<!--/ch-->）の直接の土台となるとともに、内積や2乗平均を双対側と結びつける見方として、第VII部（<!--ch:theta-lifts-->[第49章](../outline.md#ch-theta-lifts)<!--/ch-->）の2次モーメント評価とも概念的に通じている。

<a id="thm-18-3"></a>
> **定理 18.3（パーセバルの等式とプランシュレル等式）**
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

**証明.** **(1)** $g \in \mathcal{S}(\mathbb{R})$ゆえ$\widehat{g} \in \mathcal{S}(\mathbb{R})$であり、その複素共役$h(y) := \overline{\widehat{g}(y)}$もまた$\mathcal{S}(\mathbb{R})$に属する。この$h$のフーリエ変換$\widehat{h}(x)$を、<!--ref:improper-schwartz#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref--> (4)（共役反転公式）と反転公式（<!--ref:fourier#thm-18-2|定理 {n}.2-->[定理 18.2](#thm-18-2)<!--/ref--> (2)）を用いて計算すると、

$$
\begin{aligned}
\widehat{h}(x)
&= \int_{-\infty}^{\infty} \overline{\widehat{g}(y)}\,e^{-2\pi i x y}\,dy \\
&= \overline{\int_{-\infty}^{\infty} \widehat{g}(y)\,e^{2\pi i x y}\,dy} \\
&= \overline{g(x)}
\end{aligned}
$$

がすべての$x \in \mathbb{R}$で成り立つ<!--mn:mn-18-5-->。

::: margin mn-18-5 | 共役が反転と整合する仕組み | すべての$x \in \mathbb{R}$で成り立つ
フーリエ変換の核は$e^{-2\pi i x y}$ですが、内積では第2引数に複素共役を取るため、逆フーリエ変換の核$e^{+2\pi i x y}$とちょうど共役で入れ替わります。このおかげで$\mathcal{F}$は$\mathcal{S}(\mathbb{R})$上の$L^2$内積を厳密に保つユニタリ作用素として振る舞います。
:::

よって$f, h \in \mathcal{S}(\mathbb{R})$に対して乗算公式（<!--ref:fourier#thm-18-2|定理 {n}.2-->[定理 18.2](#thm-18-2)<!--/ref--> (1)）を適用すれば、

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

さらに<!--ref:fourier#thm-18-3|定理 {n}.3-->[定理 18.3](#thm-18-3)<!--/ref-->（プランシュレル等式）を<!--ch:improper-schwartz-->[第17章](./ch17-improper-integrals-and-schwartz-space.md)<!--/ch-->の微分則$\widehat{f'}(y) = 2\pi i y\,\widehat{f}(y)$（<!--ref:improper-schwartz#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref--> (1)）と結びつけると、量子力学や信号解析で名高い**ハイゼンベルクの不確定性原理**（Heisenberg uncertainty principle）、すなわち$0$でない任意の$f \in \mathcal{S}(\mathbb{R})$に対して

$$
\begin{aligned}
&\left(\int_{-\infty}^{\infty} x^2 \lvert f(x)\rvert^2\,dx\right)
\left(\int_{-\infty}^{\infty} y^2 \lvert\widehat{f}(y)\rvert^2\,dy\right) \\
&\quad \ge \frac{1}{16\pi^2} \left(\int_{-\infty}^{\infty} \lvert f(x)\rvert^2\,dx\right)^2
\end{aligned}
$$

が成り立ち、等号はまさにガウス関数$c e^{-\pi a x^2}$のときに限ることさえ、コーシー＝シュワルツの不等式と部分積分からわずか数行で証明できてしまう（<!--ex:fourier#exr-18-4|問題 {n}.4-->[問題 18.4](../exercises/ex18.md#exr-18-4)<!--/ex-->）。空間の広がりと周波数の広がりを同時にゼロに潰すことは原理的に不可能であり、その究極の均衡点に立っているのがガウス関数$e^{-\pi a x^2}$なのである。

::: tip ここを覚えておこう（後の章への伏線）：フーリエ反転とプランシュレルが次の3つの扉を開く
本章の3大定理は、すぐ次の3つの章で決定的な働きをします。
1. **周期化とポアソン和公式（<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->）**
   $\mathcal{S}(\mathbb{R})$関数の周期和$\sum_{m\in\mathbb{Z}} f(x+m)$のフーリエ係数が$\widehat{f}(n)$であることからポアソン和公式が成り立ち、とくにガウス関数の自己双対性（<!--ref:fourier#thm-18-1|定理 {n}.1-->[定理 18.1](#thm-18-1)<!--/ref-->）を放り込むことで**ヤコビのテータ反転公式**$\theta(1/t) = \sqrt{t}\,\theta(t)$が誕生します。
2. **メリン反転と平滑化（<!--ch:mellin-->[第20章](./ch20-mellin-transform-and-smoothing.md)<!--/ch-->）**
   対数座標$x = e^u$で変数変換するだけで、フーリエ反転公式（<!--ref:fourier#thm-18-2|定理 {n}.2-->[定理 18.2](#thm-18-2)<!--/ref-->）とパーセバル等式（<!--ref:fourier#thm-18-3|定理 {n}.3-->[定理 18.3](#thm-18-3)<!--/ref-->）がそのまま**メリン反転公式**と**メリン＝パーセバル公式**へ変身し、素数和の平滑化表示を駆動します。
3. **2次モーメント評価との概念的類似（第VII部・<!--ch:theta-lifts-->[第49章](../outline.md#ch-theta-lifts)<!--/ch-->）**
   実直線上のプランシュレル等式をそのまま適用するわけではありませんが、空間側の2乗平均と双対側の2乗平均を結びつける発想は、有限次元空間上の二本のテータリフト鎖における2次モーメント評価とも概念的に響き合います。
:::

---

<a id="sec-18-4"></a>
## §18.4 演習問題

ガウスの自己双対性・フーリエ反転公式・プランシュレル等式を手を動かして使いこなすため4問を用意した。<!--ex:fourier#exr-18-1|問題 {n}.1-->[問題 18.1](../exercises/ex18.md#exr-18-1)<!--/ex-->は両側指数減衰関数$e^{-2\pi a\lvert x\rvert}$とコーシー＝ローレンツ核の双対計算、<!--ex:fourier#exr-18-2|問題 {n}.2-->[問題 18.2](../exercises/ex18.md#exr-18-2)<!--/ex-->は畳み込みの結合法則・自己畳み込みによる三角窓と矩形窓の解析、<!--ex:fourier#exr-18-3|問題 {n}.3-->[問題 18.3](../exercises/ex18.md#exr-18-3)<!--/ex-->はプランシュレル等式を用いた定積分$\int_{-\infty}^\infty \bigl(\frac{\sin\pi x}{\pi x}\bigr)^2\,dx = 1$や$\int_{-\infty}^\infty \frac{dx}{(a^2 + x^2)^2}$の計算と有界連続可積分関数への拡張確認、<!--ex:fourier#exr-18-4|問題 {n}.4-->[問題 18.4](../exercises/ex18.md#exr-18-4)<!--/ex-->はハイゼンベルクの不確定性不等式とガウス関数による等号達成条件の完全証明を扱う。

---

<a id="col-18-01"></a>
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
