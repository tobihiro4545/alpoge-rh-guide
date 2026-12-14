# 第<!--chnum:explicit-formula-->23<!--/chnum-->章 素数が奏でるスペクトル——フォン・マンゴルトの明示公式と零点波形の重ね合わせ

<!--ch:perron-distributions-->[第22章](./ch22-perron-formula-and-horizontal-contours.md)<!--/ch-->の最後で、私たちは任意の打ち切り高さ $T \ge 2$ に対してチェビシェフ階段 $\psi_0(x)$ を非自明零点の有限和と誤差項 $O_x\!\left(\frac{(\log T)^2}{T}\right)$ で表す**打ち切り明示公式**（<!--ref:perron-distributions#thm-22-3|第{n}章 定理 {n}.3-->[第22章 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref-->）を完成させた。

いま残された手続きはただ2つ——未確定のまま残っていた原点留数定数 $-\frac{\zeta'(0)}{\zeta(0)}$ を厳密に決定し、極限 $T \to \infty$ をとることである。すると誤差項 $O_x\!\left(\frac{(\log T)^2}{T}\right)$ が完全に消滅し、ついに解析的整数論の記念碑的等式——**フォン・マンゴルトの明示公式**（von Mangoldt's explicit formula）——が姿を現す：

$$
\psi_0(x)
= x - \sum_{\rho} \frac{x^\rho}{\rho} - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2})
$$
（$x > 1$）が姿を現す。この級数は項の絶対値の和をとると**発散**し（条件収束！）、しかも非自明零点を低い方から対称な窓 $\lvert\gamma\rvert \le T$ で足し上げて極限をとったときだけ、すべての素数冪 $x = p^k$ で見事な垂直の跳びを再現するのである。

さらに、共役対 $\rho = \beta + i\gamma$ と $\bar{\rho} = \beta - i\gamma$ を組み合わせて実関数に直すと、1対の零点は対数座標 $\log x$ に沿って振動する純粋な減衰・増大波

$$
-\frac{2 x^\beta}{\sqrt{\beta^2 + \gamma^2}} \sin\!\left(\gamma\log x + \arctan\!\left(\frac{\beta}{\gamma}\right)\right)
$$

になる。つまり**「素数分布の誤差は、非自明零点たちが奏でる無数の波の重ね合わせ（スペクトル）そのものである」**！ このとき零点の実部 $\beta$ が波の振幅 $x^\beta$ を、虚部 $\gamma$ が振動の周波数を支配しているという事実から、リーマン予想 $\beta = \frac{1}{2}$ の音響学的・スペクトル的本質を立体的に解き明かそう。

---

<a id="sec-23-1"></a>
## §23.1 自明零点の留数和と定数項 $-\log(2\pi)$ の確定

::: prereq
### オイラー定数・$\Gamma$の無限積と $\zeta(0)$ | <!--ref:zeta-wall#thm-4-3|第{n}章 §{n}.2 定理 {n}.3-->[第4章 §4.2 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref-->・<!--ref:gamma-function#thm-11-2|第{n}章 §{n}.2 定理 {n}.2-->[第11章 §11.2 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref-->・<!--ref:continuation#thm-12-2|第{n}章 §{n}.3 定理 {n}.2-->[第12章 §12.3 定理 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-2)<!--/ref-->
$\zeta(s) = \frac{1}{s-1} + \gamma_{\mathrm{E}} + O(\lvert s-1\rvert)$、$\Gamma'(1)/\Gamma(1) = -\gamma_{\mathrm{E}}$、および $\zeta(0) = -\frac{1}{2}$。
### 関数等式と $\zeta'/\zeta$ の部分分数展開 | <!--ref:functional-equation#thm-13-1|第{n}章 §{n}.1 定理 {n}.1-->[第13章 §13.1 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref-->・<!--ref:zeros#thm-16-2|第{n}章 §{n}.2 定理 {n}.2-->[第16章 §16.2 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref-->
非対称形関数等式と $\zeta'(s)/\zeta(s)$ の大域部分分数展開。
:::

明示公式の右辺に現れる2つの低次項——原点 $s = 0$ での留数 $-\frac{\zeta'(0)}{\zeta(0)}$ と自明零点の寄与 $\sum_{k=1}^\infty \frac{x^{-2k}}{2k}$——をまず完全に確定しよう。<!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> の部分分数展開からも、また関数等式の直接微分からも、まったく同じ値が2通りの美しい計算で確認できる<!--mn:mn-23-1-->。

::: margin mn-23-1 | 原点の値 $\zeta'(0)$ の厳密値 | 2通りの美しい計算で確認
$\zeta(0) = -\frac{1}{2}$ かつ $\frac{\zeta'(0)}{\zeta(0)} = \log(2\pi)$ ですから、ただちに $\zeta'(0) = -\frac{1}{2}\log(2\pi)$ も得られます。これは「すべての正の整数の対数の和 $\sum_{n=1}^\infty \log n$ のゼータ正規化値」として数理物理学（カシミール効果や弦理論の行列式正規化）にも登場する有名な定数です。
:::

<a id="lem-23-1"></a>
> **補題 23.1（原点定数 $-\frac{\zeta'(0)}{\zeta(0)} = -\log(2\pi)$ と自明零点の留数和）**
> 1. **原点の対数微分と導関数値**
>    $$
>    \begin{aligned}
>    \frac{\zeta'(0)}{\zeta(0)} &= \log(2\pi), \\
>    \zeta'(0) &= -\frac{1}{2}\log(2\pi).
>    \end{aligned}
>    $$
> 2. **自明零点の無限和の閉形式**
>    すべての $x > 1$ に対して、級数 $\sum_{k = 1}^\infty \frac{x^{-2k}}{2k}$ は絶対収束し（任意の $a > 1$ に対し $[a, \infty)$ 上で一様収束）、厳密に
>    $$
>    \sum_{k = 1}^{\infty} \frac{x^{-2k}}{2k}
>    = -\frac{1}{2}\log(1 - x^{-2})
>    > 0
>    $$
>    に等しい。

**証明.** **(1) 証明1（部分分数展開からの直接代入）.** <!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (3) の第2式によれば、領域 $\Omega_\zeta = \mathbb{C} \setminus (\{1\} \cup \{-2n : n \in \mathbb{N}\} \cup Z_\xi)$ 上のすべての点 $s$ において

$$
\begin{aligned}
\frac{\zeta'(s)}{\zeta(s)}
&= \log(2\pi) - 1 - \frac{1}{s - 1} \\
&\quad + \sum_{n = 1}^{\infty} \left(\frac{1}{s + 2n} - \frac{1}{2n}\right)
+ \sum_{\rho} \left(\frac{1}{s - \rho} + \frac{1}{\rho}\right)
\end{aligned}
$$

が成り立つ。$s = 0$ は極でも零点でもない（$\zeta(0) = -\frac{1}{2} \ne 0$ ゆえ $0 \in \Omega_\zeta$）から、直接 $s = 0$ を代入することができる！ すると $-1 - \frac{1}{0 - 1} = 0$、およびすべての項で $\frac{1}{0 + 2n} - \frac{1}{2n} = 0$、$\frac{1}{0 - \rho} + \frac{1}{\rho} = 0$ が消え去り、ただ一行で

$$
\frac{\zeta'(0)}{\zeta(0)} = \log(2\pi)
$$

を得る。さらに <!--ref:continuation#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-2)<!--/ref--> より $\zeta(0) = -\frac{1}{2}$ ゆえ、$\zeta'(0) = -\frac{1}{2}\log(2\pi)$ である。

**証明2（関数等式による独立確認）.** <!--ref:functional-equation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref--> の関数等式において $s = 1 - w$ とおくと、$\sin\!\left(\frac{\pi(1 - w)}{2}\right) = \cos\!\left(\frac{\pi w}{2}\right)$ より $w \in \mathbb{C} \setminus \{1\}$ の近傍で

$$
\zeta(1 - w)
= 2^{1 - w}\pi^{-w}\,\Gamma(w)\,\cos\!\left(\frac{\pi w}{2}\right)\zeta(w)
$$

が成り立つ。$w \to 1$ のとき $\cos(\frac{\pi w}{2}) = \sin(\frac{\pi(1 - w)}{2}) = \frac{\pi}{2}(1 - w) + O\bigl((w - 1)^3\bigr)$ かつ <!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref--> (2) より $\zeta(w) = \frac{1}{w - 1} + \gamma_{\mathrm{E}} + O(w - 1)$ であるから、積 $P(w) := \cos(\frac{\pi w}{2})\zeta(w)$ は $w = 1$ で正則かつ

$$
P(w)
= -\frac{\pi}{2}\bigl(1 + \gamma_{\mathrm{E}}(w - 1) + O((w - 1)^2)\bigr)
$$

となり、$P'(1)/P(1) = +\gamma_{\mathrm{E}}$ を得る。一方、残りの因子 $Q(w) := 2^{1 - w}\pi^{-w}\Gamma(w)$ の $w = 1$ における対数微分は、<!--ref:gamma-function#thm-11-2|第{n}章 定理 {n}.2-->[第11章 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref--> のワイエルシュトラス無限積 $1/\Gamma(w) = w e^{\gamma_{\mathrm{E}}w}\prod_{n=1}^\infty (1 + w/n)e^{-w/n}$ を $w = 1$ で対数微分して得られる $-\frac{\Gamma'(1)}{\Gamma(1)} = 1 + \gamma_{\mathrm{E}} + \sum_{n=1}^\infty(\frac{1}{n+1} - \frac{1}{n}) = \gamma_{\mathrm{E}}$（すなわち $\frac{\Gamma'(1)}{\Gamma(1)} = -\gamma_{\mathrm{E}}$）を用いると、

$$
\frac{Q'(1)}{Q(1)}
= -\log 2 - \log\pi + \frac{\Gamma'(1)}{\Gamma(1)}
= -\log(2\pi) - \gamma_{\mathrm{E}}
$$

となる。$\zeta(1 - w) = Q(w)P(w)$ を $w = 1$ で対数微分すると $-\frac{\zeta'(0)}{\zeta(0)} = \frac{Q'(1)}{Q(1)} + \frac{P'(1)}{P(1)} = -\log(2\pi)$、すなわち $\frac{\zeta'(0)}{\zeta(0)} = \log(2\pi)$ が再び確認される。

**(2)** 任意の $x > 1$ に対して $u := x^{-2} \in (0, 1)$ である。対数級数 $-\log(1 - u) = \sum_{k=1}^\infty \frac{u^k}{k}$（$\lvert u\rvert < 1$ で絶対収束、$\lvert u\rvert \le a^{-2} < 1$ で一様収束）の両辺を $2$ で割れば、

$$
\sum_{k = 1}^{\infty} \frac{x^{-2k}}{2k}
= \frac{1}{2}\sum_{k = 1}^{\infty} \frac{(x^{-2})^k}{k}
= -\frac{1}{2}\log(1 - x^{-2})
$$

となる。$0 < 1 - x^{-2} < 1$ ゆえ $-\frac{1}{2}\log(1 - x^{-2}) > 0$ である。$\blacksquare$

ここで各項の大きさと役割を整理しておこう。$x \ge 2$ の範囲では自明零点の寄与 $-\frac{1}{2}\log(1 - x^{-2})$ は $0$ と $\frac{1}{2}\log(4/3) \approx 0.144$ の間に収まり、$x$ が大きくなると $\frac{1}{2x^2} + O(x^{-4})$ として急速に消え去る（いわば $x$ の大きい領域では完全に無視できる微小な補正である）。同様に $-\log(2\pi) \approx -1.837877$ も不変の小さな定数オフセットにすぎない。ところが $x \to 1+$ に近づくにつれて自明零点項 $-\frac{1}{2}\log(1 - x^{-2})$ は対数的に $+\infty$ へ駆け上がる——この特異性が明示公式の中でどのように相殺されているのかという面白い現象は <!--ex:explicit-formula#exr-23-1|問題 23.1-->[問題 23.1](../exercises/ex23.md#exr-23-1)<!--/ex--> で詳しく確かめることになる。

また、上の補題によって <!--ref:perron-distributions#thm-22-3|第{n}章 定理 {n}.3-->[第22章 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref--> で仮置きしていた定数 $-\frac{\zeta'(0)}{\zeta(0)}$ が厳密に $-\log(2\pi)$ へと確定し、しかも <!--ref:distributions-weil#thm-21-3|第{n}章 定理 {n}.3-->[第21章 定理 21.3](./ch21-distributions-and-weil-explicit-formula.md#thm-21-3)<!--/ref--> (1) の乗法窓明示公式に現れていた $-\frac{\zeta'(0)}{\zeta(0)}\widetilde{w}(0)$ も同時に $-\log(2\pi)\widetilde{w}(0)$ として完全に決定されたのである。

---

<a id="sec-23-2"></a>
## §23.2 フォン・マンゴルトの明示公式と条件収束の本質

::: prereq
### 打ち切り明示公式（局所一様形） | <!--ref:perron-distributions#thm-22-3|第{n}章 §{n}.3 定理 {n}.3-->[第22章 §22.3 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref-->
固定 $x > 1$ および素数冪不含 $[a, b] \subset (1, \infty)$ 上の打ち切り誤差 $O((\log T)^2 / T)$。
### リーマン＝フォン・マンゴルトの公式と無零点帯 | <!--ref:zeros#thm-16-2|第{n}章 §{n}.2 定理 {n}.2-->[第16章 §16.2 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref-->・<!--ref:zeros#thm-16-3|定理 {n}.3-->[定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref-->
$0 < \beta < 1$ と $N(T) = \frac{T}{2\pi}\log\frac{T}{2\pi e} + O(\log T)$。
:::

ついに、1895年に**ハンス・フォン・マンゴルト**（Hans von Mangoldt）が歴史上初めて完全に証明した明示公式を確立する瞬間がやってきた。この定理において特に注意してほしいのは、非自明零点にわたる無限和が**対称な極限 $\lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \frac{x^\rho}{\rho}$** としてのみ収束し、項の並べ替えを許す絶対収束では**決してない**ことである。その「絶対収束しないこと」自体も、零点個数公式から厳密に証明しよう！

<a id="thm-23-1"></a>
> **定理 23.1（フォン・マンゴルトの明示公式と条件収束性）**
> 1. **すべての $x > 1$ に対する明示公式**
>    任意の実数 $x > 1$ に対して、対称和の極限 $\lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T}\frac{x^\rho}{\rho}$ が存在し、次の**フォン・マンゴルトの明示公式**が成立する（和は非自明零点 $\rho = \beta + i\gamma$ を重複度込みでわたる）：
>    $$
>    \psi_0(x)
>    = x - \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \frac{x^\rho}{\rho} - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2}).
>    $$
>    なお $\rho$ と $\bar{\rho}$ は常に組で $\lvert\gamma\rvert \le T$ に含まれるため、各部分和 $\sum_{\lvert\gamma\rvert \le T} \frac{x^\rho}{\rho}$ は実数値をとる。
> 2. **素数冪を含まないコンパクト区間上の一様収束**
>    素数冪を1つも含まない任意の有界閉区間 $[a, b] \subset (1, \infty)$ 上では、$T \to \infty$ のとき
>    $$
>    \sup_{x \in [a, b]} \left\lvert \psi(x) - \left(x - \sum_{\lvert\gamma\rvert \le T} \frac{x^\rho}{\rho} - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2})\right)\right\rvert
>    = O_{a, b}\!\left(\frac{(\log T)^2}{T}\right)
>    \xrightarrow{T \to \infty} 0
>    $$
>    と一様に収束する（一方、素数冪の跳び点を含む区間では一様収束しない）。
> 3. **非絶対収束（条件収束）**
>    任意の $x > 1$ に対して、絶対値の級数は発散する：
>    $$
>    \sum_{\rho} \left\lvert \frac{x^\rho}{\rho}\right\rvert = +\infty.
>    $$
>    したがって (1) の零点和 $\sum_\rho \frac{x^\rho}{\rho}$ は条件収束級数であり、共役対かつ $\lvert\gamma\rvert$ の増加順（あるいは対称な打ち切り $\lvert\gamma\rvert \le T$）での足し上げ順序が本質的である。

**証明.** **(1) および (2)** <!--ref:perron-distributions#thm-22-3|第{n}章 定理 {n}.3-->[第22章 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref--> (2) と <!--ref:explicit-formula#lem-23-1|補題 {n}.1-->[補題 23.1](#lem-23-1)<!--/ref--> (1) をそのまま組み合わせよう。任意の固定 $x > 1$ に対して、すべての $T \ge 2$ で

$$
\left\lvert \psi_0(x) - \left(x - \sum_{\lvert\gamma\rvert \le T} \frac{x^\rho}{\rho} - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2})\right)\right\rvert
\le C_x\,\frac{(\log T)^2}{T}
$$

が成り立つ。$T \to \infty$ で $\frac{(\log T)^2}{T} \to 0$ ゆえ、(1) の対称極限の存在と等式がすべての $x > 1$ について直ちに従う（共役対性 $\zeta(\bar{s}) = \overline{\zeta(s)}$ より $\rho$ が重複度 $m_\rho$ の零点なら $\bar{\rho}$ も同じ条件 $\lvert\gamma\rvert \le T$ に同じ重複度で入り、$\frac{x^\rho}{\rho} + \frac{x^{\bar{\rho}}}{\bar{\rho}} = 2\operatorname{Re}\bigl(\frac{x^\rho}{\rho}\bigr) \in \mathbb{R}$ となる）。

同様に、素数冪を1つも含まない任意のコンパクト区間 $[a, b] \subset (1, \infty)$ 上ではすべての $x \in [a, b]$ で $\psi_0(x) = \psi(x)$ かつ <!--ref:perron-distributions#thm-22-3|第{n}章 定理 {n}.3-->[第22章 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref--> (2) の定数 $C_{a, b}$ を $x \in [a, b]$ に依らず一様にとれるため、(2) の一様収束が直ちに従う。

**(3)** 任意の $x > 1$ を固定する。非自明零点 $\rho = \beta + i\gamma$ はすべて臨界帯 $0 < \beta < 1$ にあるため（<!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref-->）、$x^\beta > 1$ が成り立つ。また <!--ref:zeros#thm-16-3|第{n}章 定理 {n}.3-->[第16章 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref--> (2)（リーマン＝フォン・マンゴルトの公式）よりすべての $T \ge 2$ で

$$
N(T) = \frac{T}{2\pi}\log\frac{T}{2\pi e} + O(\log T)
$$

であるから、十分大きい整数 $k \ge k_0$ をとると、2倍区間 $(2^{k - 1}, 2^k]$ に含まれる非自明零点の個数は

$$
\begin{aligned}
N(2^k) - N(2^{k - 1})
&= \frac{2^k}{2\pi}\log\frac{2^k}{2\pi e} - \frac{2^{k - 1}}{2\pi}\log\frac{2^{k - 1}}{2\pi e} + O(k) \\
&= \frac{2^{k - 1}}{2\pi}\log\frac{2^k}{2\pi e} + \frac{2^{k - 1}\log 2}{2\pi} + O(k) \\
&\ge c_1\,k\,2^{k - 1}
\end{aligned}
$$

（ある正定数 $c_1 > 0$ と十分大きいすべての $k \ge k_0$ について）と下から抑えられる！ さらにこの区間内のすべての零点 $\rho = \beta + i\gamma$（$2^{k - 1} < \gamma \le 2^k$）に対して $\lvert\rho\rvert = \sqrt{\beta^2 + \gamma^2} \le \sqrt{1 + 2^{2k}} \le 2^{k + 1}$ であるから、

$$
\sum_{2^{k - 1} < \gamma \le 2^k} \left\lvert\frac{x^\rho}{\rho}\right\rvert
\ge \sum_{2^{k - 1} < \gamma \le 2^k} \frac{1}{2^{k + 1}}
\ge \frac{c_1\,k\,2^{k - 1}}{2^{k + 1}}
= \frac{c_1}{4}\,k
$$

となる<!--mn:mn-23-2-->。ゆえに $k \ge k_0$ について足し上げれば部分和は限りなく増大し、$\sum_\rho \left\lvert\frac{x^\rho}{\rho}\right\rvert = +\infty$ が完全に証明された。$\blacksquare$

::: margin mn-23-2 | なぜ絶対収束できないのか | 条件収束級数であり
物理的・解析的に見ても、零点の和 $\sum_\rho \frac{x^\rho}{\rho}$ が絶対収束することは**絶対にあり得ません**。もし $\sum_\rho \lvert x^\rho/\rho\rvert$ が一様収束してしまったら、各連続関数 $x^\rho/\rho$ の一様極限として $\sum_\rho \frac{x^\rho}{\rho}$ は $x > 1$ 上の**連続関数**になり、したがって右辺全体が連続関数になってしまいます。ところが左辺の $\psi_0(x)$ はすべての素数冪 $x = 2, 3, 4, 5, 7, \dots$ で不連続に跳んでいるのです！ 条件収束とギブズ的な位相の干渉こそが、滑らかな波だけから不連続な素数の階段を彫り出す原動力なのです。
:::

ここで <!--ref:explicit-formula#thm-23-1|定理 {n}.1-->[定理 23.1](#thm-23-1)<!--/ref--> の(1)と(2)が教えてくれる2つの「奇跡」を噛み締めておこう。

第1の奇跡は、**不連続点におけるピンポイントの再現力**である。整数 $n \ge 2$ に対して左辺の $\psi_0(n)$ は、$n = p^k$ のときに限って高さ $\Lambda(p^k) = \log p$ だけ跳び、合成数（2個以上の異なる素因数を持つ $n = 6, 10, 12, 14, 15, \dots$）では微動だにせず平らである。それにもかかわらず、右辺には $\Lambda(n)$ や素数判定の情報が1文字も書かれておらず、ただゼータ関数の零点 $\rho$ だけが並んでいる。つまり、**ゼータ関数のすべての非自明零点 $\rho$ の位相と位置の総体が共鳴・相殺し合った結果、$x = p^k$ の座標上でのみ特異な跳びを生じ、合成数では完璧に平らを保つ**という驚異の暗号解読が成立しているのである！

第2の奇跡は、**滑らかな区間における一様性と誤差の定量評価**である。(2) が示すように、素数冪の点さえ外した閉区間 $[a, b]$ 上では部分和 $\sum_{\lvert\gamma\rvert \le T} \frac{x^\rho}{\rho}$ が $O_{a, b}((\log T)^2 / T)$ の速度で一様に真の値へ収束する。逆に $x$ を大きく動かして素数分布の漸近公式（<!--ch:pnt-->[第25章](../outline.md#ch-pnt)<!--/ch-->）を導く場面では、無限極限 $T \to \infty$ を急いで取るのではなく、前章 <!--ref:perron-distributions#thm-22-3|第{n}章 定理 {n}.3-->[第22章 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref--> (1) の有限打ち切り $T = T(x)$ へ立ち戻り、零点の個数・実部の上界と打ち切り誤差を釣り合わせることが決定的に重要になる。

---

<a id="sec-23-3"></a>
## §23.3 零点のスペクトル解剖——実部 $\beta$ は振幅、虚部 $\gamma$ は周波数

::: prereq
### 実軸 $(0, 1)$ の無零点性 | <!--ref:zeta-wall#thm-4-3|第{n}章 §{n}.2 定理 {n}.3-->[第4章 §4.2 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref-->
$(0, 1)$ 上で $\zeta(s) < 0$ ゆえ非自明零点に実零点は存在しない（$\gamma \ne 0$）。
### 共役対称性と臨界線の零点 | <!--ref:functional-equation#thm-13-2|第{n}章 §{n}.2 定理 {n}.2-->[第13章 §13.2 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->・<!--ref:zeros#thm-16-2|第{n}章 §{n}.2 定理 {n}.2-->[第16章 §16.2 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref-->
非自明零点集合 $Z_\xi$ の $s \mapsto 1 - s$ および $s \mapsto \bar{s}$ に関する対称性。
### フォン・マンゴルトの明示公式 | <!--ref:explicit-formula#thm-23-1|§{n}.2 定理 {n}.1-->[§23.2 定理 23.1](#thm-23-1)<!--/ref-->
素数の階段 $\psi_0(x) - x$ を支配する零点級数 $-\sum_\rho \frac{x^\rho}{\rho}$。
:::

<!--ref:explicit-formula#thm-23-1|定理 {n}.1-->[定理 23.1](#thm-23-1)<!--/ref--> の公式には複素数 $\rho$ のべき $x^\rho$ が並んでいるが、実際には $\psi_0(x)$ も $x$ も実数である。共役対 $\rho = \beta + i\gamma$ と $\bar{\rho} = \beta - i\gamma$ をペアにして実数関数へ書き下すと、素数分布を「楽器の倍音列（スペクトル）」として聴く驚くべき風景が開ける。

<a id="prop-23-1"></a>
> **命題 23.1（共役零点ペアの実振動波形とスペクトル分解）**
> 1. **実零点の不在と上半平面ペアの分解**
>    <!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref--> (3) より $(0, 1)$ 上のすべての実数で $\zeta(\sigma) < 0$ であるから、すべての非自明零点 $\rho = \beta + i\gamma$ は $\gamma \ne 0$ かつ $0 < \beta < 1$ を満たす。したがって非自明零点の和は上半平面 $\gamma > 0$ の零点ペア $\{\rho, \bar{\rho}\}$ ごとにまとめられ、1つのペアが素数の階段 $\psi_0(x) - x$ へ寄与する実数値波形は
>    $$
>    \begin{aligned}
>    W_\rho(x)
>    &:= -\left(\frac{x^\rho}{\rho} + \frac{x^{\bar{\rho}}}{\bar{\rho}}\right) \\
>    &= -\frac{2 x^\beta}{\sqrt{\beta^2 + \gamma^2}} \sin\!\left(\gamma\log x + \arctan\!\left(\frac{\beta}{\gamma}\right)\right)
>    \end{aligned}
>    $$
>    （対数変数 $u = \log x$ に関する振幅 $2 e^{\beta u}/\lvert\rho\rvert$、角周波数 $\gamma$ の純粋な正弦波）と表される。
> 2. **対数スケールにおける「音（スペクトル）」の役割とリーマン予想の意味**
>    したがってすべての $x > 1$ に対して
>    $$
>    \psi_0(x) - x
>    = \lim_{T \to \infty} \sum_{0 < \gamma \le T} W_\rho(x) - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2})
>    $$
>    が成り立ち、さらにすべての $x \ge 2$ で（非自明零点の重複度込み和 $\sum_{\gamma > 0}$ について）次の意味が確定する：
>    - 虚部 $\gamma > 0$ は対数軸 $u = \log x$ 上の**周波数**（周期 $2\pi/\gamma$）を決め、
>    - 実部 $\beta \in (0, 1)$ は $x$ の増加に対する**振幅の増大率（包絡線 $x^\beta$）**を決める。
>    とくに**リーマン予想（すべての $\rho$ で $\beta = \frac{1}{2}$）は、「すべての素数波が対数座標上で同一の減衰＝成長スケール $x^{1/2}$ に乗って完璧に調律されており、他の周波数より飛び抜けて暴れる不協和音（$\beta > \frac{1}{2}$ の巨大波）が1つも存在しない」という主張にほかならない**。

**証明.** **(1)** 非自明零点 $\rho = \beta + i\gamma$ は <!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> より $0 < \beta < 1$ に属し、さらに <!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref--> (3) より開区間 $(0, 1)$ 上で $\zeta(s) < 0$ ゆえ実零点は存在しない（$\gamma \ne 0$）。共役対称性 $\zeta(\bar{s}) = \overline{\zeta(s)}$ より $\rho$（$\gamma > 0$）が重複度 $m_\rho$ の零点であれば $\bar{\rho} = \beta - i\gamma$ も同じ重複度 $m_\rho$ の零点となる。

そこで $\rho = \beta + i\gamma$（$\beta > 0,\ \gamma > 0$）に対して $\frac{x^\rho}{\rho} + \frac{x^{\bar{\rho}}}{\bar{\rho}} = 2\operatorname{Re}\!\left(\frac{x^{\beta + i\gamma}}{\beta + i\gamma}\right)$ を計算する。$x^{\beta + i\gamma} = x^\beta\bigl(\cos(\gamma\log x) + i\sin(\gamma\log x)\bigr)$ および $\frac{1}{\beta + i\gamma} = \frac{\beta - i\gamma}{\beta^2 + \gamma^2}$ を掛けて実部を取り出すと、

$$
\begin{aligned}
W_\rho(x)
&= -2\operatorname{Re}\!\left(\frac{x^\beta(\beta - i\gamma)\bigl(\cos(\gamma\log x) + i\sin(\gamma\log x)\bigr)}{\beta^2 + \gamma^2}\right) \\
&= -\frac{2 x^\beta}{\beta^2 + \gamma^2}\Bigl(\beta\cos(\gamma\log x) + \gamma\sin(\gamma\log x)\Bigr).
\end{aligned}
$$

ここで $\alpha := \arctan\!\left(\frac{\beta}{\gamma}\right) \in (0, \frac{\pi}{2})$ とおくと、$\sin\alpha = \frac{\beta}{\sqrt{\beta^2 + \gamma^2}}$ かつ $\cos\alpha = \frac{\gamma}{\sqrt{\beta^2 + \gamma^2}}$（$\beta, \gamma > 0$ のため正）ゆえ、三角関数の合成公式から

$$
W_\rho(x)
= -\frac{2 x^\beta}{\sqrt{\beta^2 + \gamma^2}} \sin\!\left(\gamma\log x + \arctan\!\left(\frac{\beta}{\gamma}\right)\right)
$$

が得られる。

**(2)** <!--ref:explicit-formula#thm-23-1|定理 {n}.1-->[定理 23.1](#thm-23-1)<!--/ref--> (1) の対称和 $\sum_{\lvert\gamma\rvert \le T} \frac{x^\rho}{\rho}$ において $\gamma > 0$ と $\gamma < 0$ の項を共役対 $\{\rho, \bar{\rho}\}$ ごとにまとめれば $-\sum_{\lvert\gamma\rvert \le T} \frac{x^\rho}{\rho} = \sum_{0 < \gamma \le T} W_\rho(x)$ となるため、表示が直ちに従う。対数座標 $u = \log x$ で見れば $x^\beta = e^{\beta u}$、また正規化された相対誤差 $\frac{\psi_0(x) - x}{\sqrt{x}}$ で見れば各ペアの寄与は

$$
\frac{W_\rho(e^u)}{e^{u / 2}}
= -\frac{2 e^{(\beta - 1/2)u}}{\sqrt{\beta^2 + \gamma^2}} \sin\!\left(\gamma u + \arctan\!\left(\frac{\beta}{\gamma}\right)\right)
$$

となるため、すべての零点で $\beta = \frac{1}{2}$ ならすべての単振動波の振幅が定数 $\frac{2}{\lvert\rho\rvert}$ のまま一定となり、逆にただ1組でも $\beta > \frac{1}{2}$ の零点があればその波の振幅が $e^{(\beta - 1/2)u}$ と指数的に膨張して素数分布の平衡を破ることが読み取れる（後述の <!--ch:pnt-->[第25章](../outline.md#ch-pnt)<!--/ch--> および <!--ex:explicit-formula#exr-23-4|問題 23.4-->[問題 23.4](../exercises/ex23.md#exr-23-4)<!--/ex--> でこの事実が誤差限界と正確に同値になることを確かめる）。$\blacksquare$

ここで素数の不連続な階段 $\psi_0(x) - x$ を「音（音響信号）」に喩えてみよう。私たちが普段見ている素数階段は、対数 $u = \log x$ の目盛りで聴いたとき、無数の固有周波数 $\gamma_1 \approx 14.1347,\ \gamma_2 \approx 21.0220,\ \gamma_3 \approx 25.0108, \dots$ を持つ純音（正弦波）の和として鳴り響いている<!--mn:mn-23-3-->！ フーリエ変換で波形から周波数のピークを取り出すように、$\psi_0(e^u) - e^u$ を $e^{-u/2}$ で割った信号の「スペクトル」を解析すると、まさに $\zeta(s)$ の非自明零点の虚部 $\gamma_1, \gamma_2, \gamma_3, \dots$ の位置に鋭い輝線が立ち上がるのである。

::: margin mn-23-3 | 素数の音楽と零点スペクトル | 固有周波数 $\gamma_1 \approx 14.1347,\ \gamma_2 \approx 21.0220,\ \gamma_3 \approx 25.0108, \dots$
「素数の音楽（Music of the Primes）」という比喩は単なる文学的表現ではありません。実数 $\beta = \frac{1}{2}$ を基準とした $\frac{\psi_0(e^u) - e^u}{e^{u/2}}$ に窓付きフーリエ変換を施すと、実際に素数の分布データだけからゼータの最初の何十個もの零点 $\gamma_k$ を高い精度で逆算・復元することができます。
:::

<a id="fig-23-01"></a>
::: figure fig-23-01 対話型図解 23.1：非自明零点の波形重ね合わせと $(\beta, \gamma)$ のスペクトル解剖（未実装）
1. ゼータの非自明零点 $\gamma_1, \dots, \gamma_K$（最大 $K = 50$ 対）を1組ずつ重ね合わせてゆき、正弦波 $W_{\rho_k}(x)$ の和が $x - \log(2\pi) - \frac{1}{2}\log(1-x^{-2}) + \sum_{k=1}^K W_{\rho_k}(x)$ として次第に本物のチェビシェフ階段 $\psi_0(x)$ の垂直な跳びを刻み出す様子を観察しよう。
2. さらに「仮想零点 $\rho_* = \beta_* + i\gamma_*$ の追加（あるいは第1零点の実部 $\beta_1$ を $0.5$ から $0.75$ へずらす）」スライダーを操作し、$\beta > 1/2$ が生む巨大な対数うねり $x^\beta$ によって $\psi_0(x) - x$ の振幅が劇的に膨張する機構を体験しよう。
:::

---

<a id="sec-23-4"></a>
## §23.4 演習問題

明示公式の美しい対称形・条件収束から絶対収束への転換・零点逆数和の閉形式・そして $\beta > \frac{1}{2}$ が生む波を自分の手で計算してみよう。解答は各問下の折りたたみ欄を参照せよ（[`ex23.md`](../exercises/ex23.md)）。

1. **問題 23.1（計算・証明｜★★☆）**
   $0 < x < 1$（あるいは $x = 1$）に対して同じ積分路を右半平面 $+\infty$ へ移すことで、<!--ref:explicit-formula#thm-23-1|定理 {n}.1-->[定理 23.1](#thm-23-1)<!--/ref--> の対称和 $\sum_\rho \frac{x^\rho}{\rho}$ が $0 < x < 1$ でも収束し、$x$ と $1/x$ の間に潜む美しい双対公式を与えることを示せ（<!--ex:explicit-formula#exr-23-1|問題 23.1-->[問題 23.1](../exercises/ex23.md#exr-23-1)<!--/ex-->）。
2. **問題 23.2（証明｜★★☆）**
   階段 $\psi(x)$ を1回積分した関数 $\psi_1(x) := \int_0^x \psi(t)\,dt$ に対して、<!--ex:perron-distributions#exr-22-1|第{n}章 問題 {n}.1-->[第22章 問題 22.1](../exercises/ex22.md#exr-22-1)<!--/ex--> の結果から絶対収束明示公式 $\psi_1(x) = \frac{x^2}{2} - \sum_\rho \frac{x^{\rho + 1}}{\rho(\rho + 1)} - x\log(2\pi) + \frac{\zeta'(-1)}{\zeta(-1)} - \sum_{k=1}^\infty \frac{x^{1 - 2k}}{2k(2k - 1)}$ を導き、零点和が $\lvert\rho\rvert^{-2}$ により絶対収束する仕組みを確かめよ（<!--ex:explicit-formula#exr-23-2|問題 23.2-->[問題 23.2](../exercises/ex23.md#exr-23-2)<!--/ex-->）。
3. **問題 23.3（計算｜★★☆）**
   <!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (3) の部分分数展開を $s = 1$ のまわりで展開する（または明示公式と $x \to 1+$ の振る舞いを調べる）ことにより、すべての非自明零点にわたる和 $\sum_\rho \frac{1}{\rho(1 - \rho)} = 2 + \gamma_{\mathrm{E}} - \log(4\pi)$ を厳密に計算せよ（<!--ex:explicit-formula#exr-23-3|問題 23.3-->[問題 23.3](../exercises/ex23.md#exr-23-3)<!--/ex-->）。
4. **問題 23.4（評価・応用｜★★★）**
   もし仮に $\zeta(s)$ が $\operatorname{Re}(\rho_0) = \beta_0 > \frac{1}{2}$ となる零点を1対だけ持ち、他のすべての零点は $\operatorname{Re}(\rho) = \frac{1}{2}$ 上にあると仮定したとき、十分大きい $x$ 上で $\psi_0(x) - x$ が周期的に $\pm c\,x^{\beta_0}$ 程度の巨大なうねり（$\Omega_\pm(x^{\beta_0})$）を示すことを明示公式と位相の調整から説明せよ（<!--ex:explicit-formula#exr-23-4|問題 23.4-->[問題 23.4](../exercises/ex23.md#exr-23-4)<!--/ex-->）。

---

<a id="col-23-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ハンス・フォン・マンゴルトの1895年の突破口
#### 1. リーマンの原論文から36年後の完全証明

1859年のリーマンの記念碑的論文（次章 <!--ch:riemann-1859-->[第24章](../outline.md#ch-riemann-1859)<!--/ch-->で全文を解剖する）の末尾には、素数計数関数 $\Pi_0(x)$ を零点の対数積分 $\operatorname{Li}(x^\rho)$ で表す驚くべき明示公式が書き記されていた。しかしリーマン自身はその収束や正当化の詳細を一切書かずに先を急ぎ、しかも $\Pi_0(x)$ に現れる $\operatorname{Li}(x^\rho) = \int \frac{x^\rho}{\log x}\dots$ の分岐の扱いと無限積の収束根拠が当時の解析学の手に余ったため、30年以上もの間、この公式は「リーマンが直感で予言した幻の公式」とみなされていた。

この壁を初めて完全に突破したのが、ドイツの数学者**ハンス・フォン・マンゴルト**（Hans von Mangoldt）の**1895年の大論文** *Zu Riemanns Abhandlung "Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse"*（Crelle 誌第114巻）である。

#### 2. 主役を $\Pi_0(x)$ から $\psi_0(x)$ へ移した天才的着眼

フォン・マンゴルトが成し遂げた最大の転回は、リーマンの $\Pi_0(x)$（分母に $\log x$ を持つ重み付き素数和）と $\log\zeta(s)$ をいったん脇に置き、チェビシェフの階段関数 $\psi_0(x)$ とそのメリン対数微分 $-\frac{\zeta'(s)}{\zeta(s)}$ を**主役**に据えたことにあった。対数 $\log\zeta(s)$ は無限個の零点で分岐点を持つ多価関数になってしまうのに対し、対数微分 $-\frac{\zeta'(s)}{\zeta(s)}$ は一価有理型関数であり、しかも零点がすべて単純極（留数 $-1$）になる！

そして1893年に**ジャック・アダマール**（Jacques Hadamard）が確立した整関数の因数分解（<!--ch:hadamard-product-->[第15章](./ch15-borel-caratheodory-and-hadamard-product.md)<!--/ch-->）と組み合わせて $-\frac{\zeta'(s)}{\zeta(s)}$ の部分分数展開と零点密度を精密に制御したことで、フォン・マンゴルトは1895年に $\psi_0(x)$ の明示公式を完全証明し、さらに同論文（および1905年の補遺）で部分積分によってリーマン自身の $\Pi_0(x)$ 公式までも厳密に救い出したのである（[`[Man1905]`](../references/bibliography.md#bib-man1905), [`[Edw74]`](../references/bibliography.md#bib-edw74)）。その翌年1896年には、まさにこの土台の上で素数定理が証明されることになる。
:::
