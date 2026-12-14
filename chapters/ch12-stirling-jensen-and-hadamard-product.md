# 第<!--chnum:hadamard-product-->12<!--/chnum-->章 整関数を零点から組み立てる——スターリング公式・イェンセンの公式とアダマール積

<!--ch:continuation-->[第11章](./ch11-analytic-continuation-and-functional-equation.md)<!--/ch-->で、リーマンゼータ関数$\zeta(s)$は$\mathbb{C}$全体に有理型接続され$s = 1$を除いて正則となり、完備化関数
$$
\xi(s) = \frac{1}{2}s(s - 1)\pi^{-s/2}\Gamma\left(\frac{s}{2}\right)\zeta(s)
$$
が整関数かつ$\xi(s) = \xi(1 - s)$を満たすことが確定した。次の目標は$\xi(s)$を非自明零点$\rho$の無限積へ分解し、零点配置を制御することである。

零でない多項式は重複度込みの根から定数倍を除いて復元できるが、整関数には同じ零点を保ったまま$e^z$や$e^{z^2}$のような無零点の指数因子を掛ける自由度がある。実際、<!--ch:argument-products-->[第9章](./ch09-argument-principle-and-infinite-products.md)<!--/ch-->の$\sin(\pi z)$と<!--ch:gamma-function-->[第10章](./ch10-gamma-function-and-reflection.md)<!--/ch-->の$1/\Gamma(z)$は無限積に分解できたが、後者には$e^{\gamma_{\mathrm{E}} z}$と収束因子$e^{-z/n}$が現れた。増大度を制限したとき、零点密度と余分な指数因子$e^{g(z)}$の指数$g(z)$の次数はどこまで縛られるのか。

本章では<!--ref:hadamard-product#sec-12-1|§{n}.1-->[§12.1](#sec-12-1)<!--/ref-->で複素角領域の**スターリング公式**（Stirling’s formula）と$\Gamma'/\Gamma$の漸近評価を、<!--ref:hadamard-product#sec-12-2|§{n}.2-->[§12.2](#sec-12-2)<!--/ref-->で**イェンセンの公式**（Jensen’s formula）と**ボレル＝カラテオドリの補題**（Borel–Carathéodory lemma）を、<!--ref:hadamard-product#sec-12-3|§{n}.3-->[§12.3](#sec-12-3)<!--/ref-->で恒等的に零でない位数$1$以下の整関数に対する**アダマール分解定理**（Hadamard factorization theorem）を完全証明する。

---

<a id="sec-12-1"></a>
## §12.1 複素スターリング公式と$\Gamma'/\Gamma$の評価

::: prereq
### 調和数と$\gamma_{\mathrm{E}}$ | <!--ref:zeta-wall#thm-4-3|第{n}章 §{n}.3 定理 {n}.3-->[第4章 §4.3 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref-->
$\lim_{N \to \infty}(H_N - \log N) = \gamma_{\mathrm{E}}$。

### 定数判定・指数関数・主値対数 | <!--ref:complex-powers#thm-5-4|第{n}章 §{n}.4 定理 {n}.4-->[第5章 §5.4 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref-->
定数判定（<!--ref:complex-powers#prop-5-1|命題 {n}.1-->[命題 5.1](./ch05-holomorphic-and-complex-powers.md#prop-5-1)<!--/ref-->）、指数関数（<!--ref:complex-powers#prop-5-2|命題 {n}.2-->[命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->）、$U_0 := \mathbb{C} \setminus (-\infty, 0]$上の$\operatorname{Log} z$。

### 項別積分と星形領域の原始関数 | <!--ref:cauchy-integral#thm-6-2|第{n}章 §{n}.2 定理 {n}.2-->[第6章 §6.2 定理 6.2](./ch06-cauchy-integral-and-analyticity.md#thm-6-2)<!--/ref-->
線積分の項別積分（<!--ref:cauchy-integral#lem-6-1|補題 {n}.1-->[補題 6.1](./ch06-cauchy-integral-and-analyticity.md#lem-6-1)<!--/ref--> (4)）と星形領域の原始関数。

### 一致の定理とパラメータ付き広義積分 | <!--ref:identity-continuation#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->
一致の定理（<!--ref:identity-continuation#thm-7-1|定理 {n}.1-->[定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）と、優関数による広義積分の正則性・微分。

### 主値対数の線形近似評価 | <!--ref:argument-products#lem-9-2|第{n}章 §{n}.3 補題 {n}.2-->[第9章 §9.3 補題 9.2](./ch09-argument-principle-and-infinite-products.md#lem-9-2)<!--/ref-->
$|w| \le \frac{1}{2}$で$|\operatorname{Log}(1 + w) - w| \le |w|^2$。

### ガンマ関数の基本性質・対数微分・倍数公式 | <!--ref:gamma-function#thm-10-3|第{n}章 §{n}.3 定理 {n}.3-->[第10章 §10.3 定理 10.3](./ch10-gamma-function-and-reflection.md#thm-10-3)<!--/ref-->
正則性・漸化式（<!--ref:gamma-function#thm-10-1|定理 {n}.1-->[定理 10.1](./ch10-gamma-function-and-reflection.md#thm-10-1)<!--/ref-->）、無零点性・対数微分（<!--ref:gamma-function#thm-10-2|定理 {n}.2-->[定理 10.2](./ch10-gamma-function-and-reflection.md#thm-10-2)<!--/ref-->）、ルジャンドルの倍数公式。
:::

階乗の対数$\log(n!) = \sum_{k=1}^n \log k$（<!--ch:arithmetic-abel-->[第1章](./ch01-arithmetic-and-abel-summation.md)<!--/ch-->では$n\log n - n + O(\log n)$を得た）を台形近似で積分と比べると、
$$
\begin{aligned}
\sum_{k=1}^n \log k
&\approx \int_1^n \log t\,dt + \frac{\log n}{2} \\
&= \left(n + \frac{1}{2}\right)\log n - n + 1
\end{aligned}
$$
となり$n! \approx C\sqrt{n}\,(n/e)^n$が見える（$n = 10$で$10! = 3628800$に対し$\sqrt{20\pi}(10/e)^{10} \approx 3598696$）。これを負の実軸を避ける複素平面の扇形上の$\Gamma(s)$へ広げ、定数$\sqrt{2\pi}$と誤差$O_\delta(|s|^{-1})$まで確定させるのが**ジェームズ・スターリング**（James Stirling）の複素スターリング公式である。

値$\Gamma(s)$が負の実軸を横切るたび、主値対数$\operatorname{Log}$はその軸上で定義されず、両側で虚部が$2\pi$跳ぶ。そこで$\operatorname{Log}$を直接合成せず、$U_0 := \mathbb{C} \setminus (-\infty, 0]$上で正則な$\Gamma'(s)/\Gamma(s)$を積分し、一価正則な$\Gamma(s)$の対数の枝を構成する<!--mn:mn-12-1-->。

::: margin mn-12-1 | $\operatorname{Log}(\Gamma(s))$との区別 | 一価正則な$\Gamma(s)$の対数の枝
この節では$L(s) := \operatorname{Log}\Gamma(s)$と略します。これは$U_0$上で$e^{L(s)} = \Gamma(s)$かつ正の実軸で実である唯一の正則な枝です。$\Gamma(s)$が負の実軸を横切るとき虚部が跳ぶのは、値に主値対数を合成した$\operatorname{Log}(\Gamma(s))$の方です。
:::

<a id="def-12-1"></a>
> **定義 12.1（対数ガンマ$\operatorname{Log}\Gamma(s)$）**
> 星形領域$U_0 := \mathbb{C} \setminus (-\infty, 0]$（中心$1$）上で、各$s \in U_0$に対し線分$[1, s]$に沿い
>
> $$
> L(s) := \operatorname{Log}\Gamma(s)
> := \int_{[1, s]} \frac{\Gamma'(w)}{\Gamma(w)}\,dw
> $$
>
> を定める（本節では$L$と略す）。$L$は$U_0$上正則で次を満たす：
>
> 1. すべての$s \in U_0$で$L'(s) = \frac{\Gamma'(s)}{\Gamma(s)}$と$e^{L(s)} = \Gamma(s)$が成り立ち、$x > 0$で$\log\Gamma(x)$に一致する（この条件を満たす$U_0$上の正則な枝は一意）。
> 2. すべての$s \in U_0$で$L(s + 1) = L(s) + \operatorname{Log} s$、および
>
>    $$
>    \begin{aligned}
>    L(s)
>    &= \lim_{N \to \infty}\Biggl((H_N - \gamma_{\mathrm{E}})s \\
>    &\quad + \sum_{n=1}^N \log n - \sum_{n=0}^N \operatorname{Log}(s + n)\Biggr).
>    \end{aligned}
>    $$

**証明.** **(1)** $\Gamma'/\Gamma$は星形領域$U_0$上正則ゆえ$L$は$U_0$上正則で$L' = \Gamma'/\Gamma$、$L(1) = 0$。$h(s) := \Gamma(s)e^{-L(s)}$は$h'(s) = (\Gamma'(s) - \Gamma(s)\frac{\Gamma'(s)}{\Gamma(s)})e^{-L(s)} = 0$より$U_0$上で定数$h(1) = 1$、よって$e^{L(s)} = \Gamma(s)$。$x > 0$では$[1, x] \subset (0, \infty)$上で$\Gamma > 0$ゆえ$L(x) = \log\Gamma(x)$であり、$(0, \infty)$は$U_0$内に集積点を持つため一致の定理より枝は一意である。

**(2)** $s \in U_0$で$s + 1 \in U_0$、$\Gamma(s + 1) = s\Gamma(s)$の対数微分から$(L(s + 1) - L(s) - \operatorname{Log} s)' = 0$。$s = 1$で$0$ゆえ漸化式を得る。

$s \in U_0$を固定し星形領域$U_1 := \mathbb{C} \setminus (-\infty, -1]$内の$[0, s]$をとる。$w \in U_1 \setminus \{0\}$では漸化式より$\frac{\Gamma'(w + 1)}{\Gamma(w + 1)} = \frac{\Gamma'(w)}{\Gamma(w)} + \frac{1}{w}$が成り立つので、$\Gamma$の対数微分展開から
$$
\frac{\Gamma'(w + 1)}{\Gamma(w + 1)}
= -\gamma_{\mathrm{E}} - \sum_{n=1}^\infty \left(\frac{1}{w + n} - \frac{1}{n}\right).
$$
$M := |s|$に対し$w \in [0, s]$で$w + n \ne 0$、$n > 2M$で$|w + n| > n/2$ゆえ$\left|\frac{-w}{n(w + n)}\right| \le \frac{2M}{n^2}$。ゆえに$[0, s]$上一様収束し両辺の連続性から上の級数表示は$w = 0$にも延びる。さらに$1 + w/n \in U_0$で$\operatorname{Log}(1 + w/n)$の導関数は$\frac{1}{n + w}$ゆえ、$[0, s]$上で項別積分して
$$
L(s + 1)
= -\gamma_{\mathrm{E}} s - \sum_{n=1}^\infty \left(\operatorname{Log}\left(1 + \frac{s}{n}\right) - \frac{s}{n}\right).
$$
各$n \in \mathbb{N}$で$\operatorname{Arg}\bigl(\frac{s + n}{n}\bigr) = \operatorname{Arg}(s + n) \in (-\pi, \pi)$ゆえ$\operatorname{Log}\bigl(1 + \frac{s}{n}\bigr) = \operatorname{Log}(s + n) - \log n$。これを第$N$部分和へ代入し、漸化式で$\operatorname{Log} s$を引けば主張を得る。$\blacksquare$

和を積分へ移すためオイラーと**コリン・マクローリン**（Colin Maclaurin）の和公式を用意する。周期$1$ののこぎり波関数$\widetilde{B}_1(t) := \{t\} - \frac{1}{2}$と連続な周期$1$関数$\widetilde{B}_2(t) := \frac{1}{2}\{t\}(\{t\} - 1)$を定める。$\widetilde{B}_2$はすべての$k \in \mathbb{Z}$で$\widetilde{B}_2(k) = 0$をとる連続関数で$-\frac{1}{8} \le \widetilde{B}_2(t) \le 0$を満たし、各開区間$(k, k + 1)$では$\widetilde{B}_2'(t) = \widetilde{B}_1(t)$なる原始関数である。ただし整数点では左微分が$\frac{1}{2}$、右微分が$-\frac{1}{2}$と異なるため大域の原始関数ではない（標準の第$2$ベルヌーイ多項式$u^2 - u + \frac{1}{6}$の周期化とは係数$\frac{1}{2}$と定数項調整が異なり、$\widetilde{B}_2(k) = 0$となるよう定めた）。

<a id="lem-12-1"></a>
> **補題 12.1（オイラー＝マクローリン和公式と$L(s)$の積分表示）**
> 1. 整数$a < b$と$[a, b]$上の$C^1$級複素数値関数$f$に対し、次の**1次のオイラー＝マクローリン和公式**（Euler–Maclaurin summation formula）が成り立つ：
>
>    $$
>    \begin{aligned}
>    \sum_{n=a}^b f(n)
>    &= \int_a^b f(t)\,dt + \frac{f(a) + f(b)}{2} \\
>    &\quad + \int_a^b \widetilde{B}_1(t) f'(t)\,dt.
>    \end{aligned}
>    $$
>
> 2. ある実定数$C \in \mathbb{R}$が存在し、すべての$s \in U_0$で広義リーマン積分$R(s) := -\int_0^\infty \frac{\widetilde{B}_2(t)}{(s + t)^2}\,dt$が絶対収束して
>
>    $$
>    L(s)
>    = \left(s - \frac{1}{2}\right)\operatorname{Log} s - s + C + R(s).
>    $$

**証明.** **(1)** 各$k \in \{a, \dots, b - 1\}$で、$(k, k + 1)$上の$\widetilde{B}_1(t) = t - k - \frac{1}{2}$の導関数は$1$ゆえ、$[k, k + 1]$上の部分積分（端点は片側極限）より
$$
\begin{aligned}
\int_k^{k + 1} \widetilde{B}_1(t) f'(t)\,dt
&= \left[\left(t - k - \frac{1}{2}\right)f(t)\right]_{k+}^{k+1-} \\
&\quad - \int_k^{k + 1} f(t)\,dt \\
&= \frac{f(k) + f(k + 1)}{2} - \int_k^{k + 1} f(t)\,dt.
\end{aligned}
$$
$k = a, \dots, b - 1$で総和をとり$\sum_{k=a}^{b-1}\frac{f(k) + f(k + 1)}{2} = \sum_{n=a}^b f(n) - \frac{f(a) + f(b)}{2}$を移項する。

**(2)** $s \in U_0$と整数$N > \max(1, 2|s|)$を固定する。$f(t) := \operatorname{Log}(s + t)$は$[0, N]$上$C^1$級で$f'(t) = \frac{1}{s + t}$、$\int_0^N f(t)\,dt = (s + N)\operatorname{Log}(s + N) - s\operatorname{Log} s - N$である。(1)を$[0, N]$上の$f$と$[1, N]$上の$\log t$へ適用すると、
$$
\begin{aligned}
\sum_{n=0}^N \operatorname{Log}(s + n)
&= \left(s + N + \frac{1}{2}\right)\operatorname{Log}(s + N) \\
&\quad - \left(s - \frac{1}{2}\right)\operatorname{Log} s - N \\
&\quad + \int_0^N \frac{\widetilde{B}_1(t)}{s + t}\,dt, \\
\sum_{n=1}^N \log n
&= \left(N + \frac{1}{2}\right)\log N - N + 1 \\
&\quad + \int_1^N \frac{\widetilde{B}_1(t)}{t}\,dt.
\end{aligned}
$$
各$[k, k + 1]$上で$\widetilde{B}_2(t) = \frac{1}{2}(t - k)(t - k - 1)$は$C^1$級で開区間$(k, k + 1)$の導関数が$\widetilde{B}_1(t)$に一致し、端点$k+,\ (k + 1)-$での片側の値がともに$\widetilde{B}_2(k) = \widetilde{B}_2(k + 1) = 0$ゆえ、区間ごとに部分積分して足し合わせると境界項が消え、
$$
\begin{aligned}
\int_0^N \frac{\widetilde{B}_1(t)}{s + t}\,dt
&= \int_0^N \frac{\widetilde{B}_2(t)}{(s + t)^2}\,dt, \\
\int_1^N \frac{\widetilde{B}_1(t)}{t}\,dt
&= \int_1^N \frac{\widetilde{B}_2(t)}{t^2}\,dt.
\end{aligned}
$$
$t \ge 0$で$s + t \ne 0$、$t \ge 2|s|$で$|s + t| \ge t/2$、かつ$|\widetilde{B}_2(t)| \le \frac{1}{8}$ゆえ両広義積分は絶対収束する。そこで$C := 1 + \int_1^\infty \frac{\widetilde{B}_2(t)}{t^2}\,dt \in \mathbb{R}$とおく。

さらに$N > 2|s|$より$\left|\frac{s}{N}\right| < \frac{1}{2}$ゆえ、主値対数の線形近似評価から$\operatorname{Log}(s + N) - \log N = \operatorname{Log}\bigl(1 + \frac{s}{N}\bigr) = \frac{s}{N} + O_s(N^{-2})$となり、
$$
\begin{aligned}
&\left(s + N + \frac{1}{2}\right)\operatorname{Log}(s + N) \\
&\quad - \left(N + \frac{1}{2}\right)\log N \\
&\quad = s\log N + \left(s + N + \frac{1}{2}\right)\operatorname{Log}\left(1 + \frac{s}{N}\right) \\
&\quad = s\log N + s + O_s(N^{-1}).
\end{aligned}
$$
これを<!--ref:hadamard-product#def-12-1|定義 {n}.1-->[定義 12.1](#def-12-1)<!--/ref--> (2)へ代入すると$-N$と$+N$が相殺し、
$$
\begin{aligned}
&(H_N - \gamma_{\mathrm{E}})s + \sum_{n=1}^N \log n \\
&\quad - \sum_{n=0}^N \operatorname{Log}(s + n) \\
&\quad = (H_N - \log N - \gamma_{\mathrm{E}})s \\
&\quad\quad + \left(s - \frac{1}{2}\right)\operatorname{Log} s - s + 1 \\
&\quad\quad + \int_1^N \frac{\widetilde{B}_2(t)}{t^2}\,dt \\
&\quad\quad - \int_0^N \frac{\widetilde{B}_2(t)}{(s + t)^2}\,dt + O_s(N^{-1}).
\end{aligned}
$$
$N \to \infty$で$H_N - \log N - \gamma_{\mathrm{E}} \to 0$より主張を得る。$\blacksquare$

<a id="thm-12-1"></a>
> **定理 12.1（複素スターリング公式と$\Gamma'/\Gamma$の評価）**
> 任意の$\delta \in (0, \pi)$に対し、角領域$S_\delta := \{s \in U_0 : |\operatorname{Arg} s| \le \pi - \delta\}$を定める。このとき：
>
> 1. すべての$s \in U_0$で
>
>    $$
>    \begin{aligned}
>    \operatorname{Log}\Gamma(s)
>    &= \left(s - \frac{1}{2}\right)\operatorname{Log} s - s \\
>    &\quad + \frac{1}{2}\log(2\pi) + R(s)
>    \end{aligned}
>    $$
>
>    が成り立ち、$s \in S_\delta$で$|R(s)| \le \frac{1}{8\sin^2(\delta/2)\,|s|}$。
> 2. $s^{s - 1/2} := \exp\bigl((s - \frac{1}{2})\operatorname{Log} s\bigr)$とおくと、$s \in S_\delta,\ |s| \ge 1$で一様に
>
>    $$
>    \Gamma(s)
>    = \sqrt{2\pi}\,s^{s - 1/2} e^{-s}\left(1 + O_\delta\left(\frac{1}{|s|}\right)\right).
>    $$
>
> 3. $R$は$U_0$上正則で、すべての$s \in U_0$で
>
>    $$
>    \frac{\Gamma'(s)}{\Gamma(s)}
>    = \operatorname{Log} s - \frac{1}{2s} + R'(s)
>    $$
>
>    が成り立ち、$s \in S_\delta$で$|R'(s)| \le \frac{1}{8\sin^3(\delta/2)\,|s|^2}$。

**証明.** **ステップ1（$R(s)$の評価）.** $s = r e^{i\theta} \in S_\delta$（$r = |s| > 0,\ |\theta| \le \pi - \delta$）と$t \ge 0$をとる。$\cos\theta \ge -\cos\delta = \sin^2\frac{\delta}{2} - \cos^2\frac{\delta}{2}$より
$$
\begin{aligned}
|s + t|^2
&= r^2 + 2rt\cos\theta + t^2 \\
&\ge (r - t)^2\cos^2\frac{\delta}{2} \\
&\quad + (r + t)^2\sin^2\frac{\delta}{2} \\
&\ge (r + t)^2\sin^2\frac{\delta}{2}.
\end{aligned}
$$
$\sin\frac{\delta}{2} > 0$ゆえ平方根をとれば、$s \in S_\delta,\ t \ge 0$に対し角領域$S_\delta$上で分母の一様下界$|s + t| \ge (|s| + t)\sin\frac{\delta}{2}$を得る<!--mn:mn-12-2-->。

::: margin mn-12-2 | 負の実軸を避ける理由 | 角領域$S_\delta$上で分母の一様下界
$s$が負の実数$-r$（$r > 0$）へ近づくと$t = r$で分母$s + t$が$0$に近づき、この一様評価が壊れます（負の実数のすべてが$\Gamma$の極ではありませんが、積分表示の分母自体は負の実軸全体で消えます）。角$\delta > 0$だけ離すことで$\sin(\delta/2) > 0$が分母を支えます。
:::

よって$|\widetilde{B}_2(t)| \le \frac{1}{8}$から
$$
|R(s)|
\le \int_0^\infty \frac{1/8}{(|s| + t)^2 \sin^2(\delta/2)}\,dt
= \frac{1}{8\sin^2(\delta/2)\,|s|}.
$$

**ステップ2（定数$C$の決定）.** 実数$x \ge 1$（$x \in S_{\pi/2}$ゆえ$|R(x)| \le \frac{1}{4x}$）に対し、ルジャンドルの倍数公式$\Gamma(x)\Gamma\bigl(x + \frac{1}{2}\bigr) = 2^{1 - 2x}\sqrt{\pi}\,\Gamma(2x)$の対数
$$
\begin{aligned}
&\log\Gamma(x) + \log\Gamma\left(x + \frac{1}{2}\right) \\
&\quad - \log\Gamma(2x) \\
&\quad = (1 - 2x)\log 2 + \frac{1}{2}\log\pi
\end{aligned}
$$
の左辺へ<!--ref:hadamard-product#lem-12-1|補題 {n}.1-->[補題 12.1](#lem-12-1)<!--/ref--> (2)と、主値対数の線形近似評価（$\frac{1}{2x} \le \frac{1}{2}$）による$x\log\bigl(x + \frac{1}{2}\bigr) = x\log x + \frac{1}{2} + O(x^{-1})$を代入すると、
$$
\begin{aligned}
\text{左辺}
&= \left(x - \frac{1}{2}\right)\log x - x + C \\
&\quad + x\log x + \frac{1}{2} - \left(x + \frac{1}{2}\right) + C \\
&\quad - \left(2x - \frac{1}{2}\right)(\log 2 + \log x) + 2x - C \\
&\quad + O(x^{-1}) \\
&= C + \left(\frac{1}{2} - 2x\right)\log 2 + O(x^{-1}).
\end{aligned}
$$
右辺と比べ$x \to +\infty$とすれば$C = \frac{1}{2}\log(2\pi)$を得、(1)が従う。

**ステップ3（(2)(3)の証明）.** **(2)** $\Gamma(s) = \sqrt{2\pi}\,s^{s - 1/2} e^{-s} e^{R(s)}$。$s \in S_\delta,\ |s| \ge 1$で$|R(s)| \le c_\delta := \frac{1}{8\sin^2(\delta/2)}$、また$|e^w - 1| = \left|\sum_{m=1}^\infty \frac{w^m}{m!}\right| \le |w|e^{|w|}$ゆえ
$$
|e^{R(s)} - 1|
\le e^{c_\delta}|R(s)|
\le \frac{c_\delta e^{c_\delta}}{|s|}.
$$

**(3)** 固定$t > 0$に対し$s \mapsto \frac{\widetilde{B}_2(t)}{(s + t)^2}$は$U_0$上正則で、$\widetilde{B}_2$の連続性より被積分関数は$U_0 \times (0, \infty)$上連続である。任意の非空コンパクト集合$K \subset U_0$はある$\delta_K \in (0, \pi),\ r_K > 0$で$K \subset S_{\delta_K} \cap \{|s| \ge r_K\}$に収まり、$K \times (0, \infty)$上で広義可積分な優関数$\frac{1}{8\sin^2(\delta_K/2)\,(r_K + t)^2}$を持つ。パラメータ付き広義積分の正則性と微分より$R$は$U_0$上正則で$R'(s) = 2\int_0^\infty \frac{\widetilde{B}_2(t)}{(s + t)^3}\,dt$。(1)を微分すれば$\frac{\Gamma'(s)}{\Gamma(s)} = \operatorname{Log} s - \frac{1}{2s} + R'(s)$を得、$s \in S_\delta$でステップ1の下界から
$$
|R'(s)|
\le 2\int_0^\infty \frac{1/8}{(|s| + t)^3 \sin^3(\delta/2)}\,dt
= \frac{1}{8\sin^3(\delta/2)\,|s|^2}.
$$
以上で証明が終わる。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）：スターリング公式が$\xi(s)$の位数と$N(T)$の主項を決める
<!--ref:hadamard-product#thm-12-1|定理 {n}.1-->[定理 12.1](#thm-12-1)<!--/ref-->は<!--ch:zeros-->[第13章](./ch13-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->で2度使います。第1に$\operatorname{Re}(s) \ge \frac{1}{2}$かつ$|s| \ge 2$で$|\Gamma(s/2)| \le \exp(C|s|\log|s|)$を抑え、$\xi(s)$の位数が$1$以下であることを示します。第2に垂直線上の$\operatorname{Im}\bigl(\operatorname{Log}\Gamma(\frac{1}{4} + \frac{iT}{2})\bigr)$から零点個数公式$N(T)$の主要項$\frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi}$と偏角の主要挙動が導かれます（階乗と垂直帯評価は<!--ex:hadamard-product#exr-12-1|問題 {n}.1-->[問題 12.1](../exercises/ex12.md#exr-12-1)<!--/ex-->）。
:::

---

<a id="sec-12-2"></a>
## §12.2 イェンセンの公式とボレル＝カラテオドリの補題

::: prereq
### 定数判定と指数関数 | <!--ref:complex-powers#prop-5-2|第{n}章 §{n}.3 命題 {n}.2-->[第5章 §5.3 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->
導関数が零の正則関数の定数性（<!--ref:complex-powers#prop-5-1|命題 {n}.1-->[命題 5.1](./ch05-holomorphic-and-complex-powers.md#prop-5-1)<!--/ref-->）と$|e^w| = e^{\operatorname{Re} w}$。

### 原始関数・平均値の性質・コーシーの評価式 | <!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref-->
星形領域の原始関数（<!--ref:cauchy-integral#thm-6-2|定理 {n}.2-->[定理 6.2](./ch06-cauchy-integral-and-analyticity.md#thm-6-2)<!--/ref-->）、円周平均公式（<!--ref:cauchy-integral#thm-6-4|定理 {n}.4-->[定理 6.4](./ch06-cauchy-integral-and-analyticity.md#thm-6-4)<!--/ref-->）、べき級数展開とコーシーの評価式。

### 零点の孤立性と最大値の原理 | <!--ref:identity-continuation#thm-7-2|第{n}章 §{n}.1 定理 {n}.2-->[第7章 §7.1 定理 7.2](./ch07-identity-theorem-and-zeta-extension.md#thm-7-2)<!--/ref-->
零点の孤立性（<!--ref:identity-continuation#thm-7-1|定理 {n}.1-->[定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）と最大値の原理。

### 除去可能特異点定理 | <!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->
有界または有限極限を持つ孤立特異点の正則な補完。

### 局所因数分解と零点の有限性 | <!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-infinite-products.md#lem-9-1)<!--/ref-->
局所因数分解$f(z) = (z - a)^m h(z)$とコンパクト集合内の零点の有限性。
:::

$f(0) \ne 0$とし、円周上で$|f(z)|/|f(0)|$が抑えられるとき、少し内側の閉円板にはいくつ零点が入るだろうか。たとえば$f(z) = z - a$（$0 < |a| < R$）を$R = 2,\ a = 1$で考えると、$|z - 1|$は円周$|z| = 2$上で$1$から$3$まで動く。これをそのまま$z - a$で割ると円周上の絶対値が変わるが、$|z| = R$上で絶対値が恒等的に$1$になる**ブラシュケ因子**（Blaschke factor）
$$
B_{a, R}(z) := \frac{R(z - a)}{R^2 - \overline{a}z}
$$
で割れば、円周上の絶対値は不変のまま零点$a$だけを消し、原点の絶対値を$|f(0)| = 1$から$2$（一般には$\frac{R}{|a|}$倍）へ引き上げる。この仕組みを一般化したのが**ヨハン・イェンセン**（Johan Jensen）の公式である。

<a id="lem-12-2"></a>
> **補題 12.2（ブラシュケ因子と境界特異積分）**
> 1. 開円板$D(0, \rho)$（$\rho > 0$）上で正則で零点を持たない$g$に対し、$D(0, \rho)$上正則で$e^{L(z)} = g(z)$を満たす$L$が存在する。とくに任意の$0 < R < \rho$で
>
>    $$
>    \log|g(0)| = \frac{1}{2\pi}\int_0^{2\pi} \log|g(R e^{i\theta})|\,d\theta.
>    $$
>
> 2. $R > 0$と$a \in D(0, R)$に対し、$B_{a, R}(z)$は$a = 0$なら全平面$\mathbb{C}$、$a \ne 0$なら$D(0, R_a)$（$R_a := R^2/|a| > R$）上で正則であり、唯一の単純零点$a$を持ち、$|z| = R$で$|B_{a, R}(z)| = 1$、$|B_{a, R}(0)| = \frac{|a|}{R}$。
> 3. 任意の$\phi \in \mathbb{R}$に対し、広義リーマン積分$\int_0^{2\pi} \log|1 - e^{i(\theta - \phi)}|\,d\theta$は絶対収束して$0$に等しい。

**証明.** **(1)** 星形領域$D(0, \rho)$上で$g'/g$は正則ゆえ、$e^{w_0} = g(0)$なる$w_0$を選び$L(z) := w_0 + \int_{[0, z]}\frac{g'(w)}{g(w)}\,dw$とすれば$(g e^{-L})' = 0$かつ$g(0)e^{-L(0)} = 1$より$e^{L} = g$。$\operatorname{Re} L = \log|g|$ゆえ、$L$の円周平均公式の実部をとればよい。

**(2)** $a = 0$なら$B_{0, R}(z) = z/R$で自明。$0 < |a| < R$では$|z| < R^2/|a|$で分母非零ゆえ正則、零点は$a$（1位）のみ、$|B_{a, R}(0)| = |a|/R$。$|z| = R$では$R^2 = z\overline{z}$より
$$
|R^2 - \overline{a}z|
= |z\overline{z} - \overline{a}z|
= R\,|z - a|,
$$
よって$|B_{a, R}(z)| = 1$である。

**(3)** 周期$2\pi$より$\phi = 0$で示せばよい。$\theta \in (0, 2\pi)$で$|1 - e^{i\theta}| = |e^{-i\theta/2} - e^{i\theta/2}| = 2\sin\frac{\theta}{2} > 0$。$[0, \frac{\pi}{2}]$上で$\sin u$は凹関数ゆえ弦と$u = 0$の接線から$\frac{2}{\pi}u \le \sin u \le u$、よって$u \in (0, \frac{\pi}{2}]$で$\frac{4}{\pi}u \le 2\sin u \le 2u \le \pi$より$|\log(2\sin u)| \le |\log u| + \log\pi$。$|\log u|$を$u = 1$で分けると原始関数$u\log u - u$（$\lim_{u \to 0+} u\log u = 0$）より
$$
\int_0^{\pi/2} |\log u|\,du
= \int_0^1 (-\log u)\,du + \int_1^{\pi/2} \log u\,du
< \infty.
$$
対称性$\sin(\pi - u) = \sin u$と合わせて両端で広義可積分ゆえ$I := \int_0^{2\pi} \log\bigl(2\sin\frac{\theta}{2}\bigr)\,d\theta$は絶対収束する。置換$u = \theta/2$と対称性$\sin(\pi - u) = \sin u,\ \sin(\frac{\pi}{2} - u) = \cos u$により、
$$
\begin{aligned}
I
&= 2\int_0^\pi \log(2\sin u)\,du \\
&= 4\int_0^{\pi/2} \log(2\sin u)\,du \\
&= 2\int_0^{\pi/2} \bigl(\log(2\sin u) + \log(2\cos u)\bigr)\,du \\
&= 2\int_0^{\pi/2} \log\bigl(2\sin(2u)\bigr)\,du.
\end{aligned}
$$
$v = 2u$と置換すると$\int_0^\pi \log(2\sin v)\,dv = \frac{1}{2}I$ゆえ$I = \frac{1}{2}I$、したがって$I = 0$。$\blacksquare$

<a id="thm-12-2"></a>
> **定理 12.2（イェンセンの公式と零点個数の上界）**
> $R > 0$とし、$f$は$D(0, R')$（$R' > R$）上正則かつ恒等的に零でないとする。
>
> 1. **基本形**（$f(0) \ne 0$、境界$|z| = R$上に零点なし）
>    $D(0, R)$内の零点を重複度だけ並べて$a_1, \dots, a_m$とおくと（空なら和は$0$）、
>
>    $$
>    \log|f(0)| + \sum_{k=1}^m \log\frac{R}{|a_k|}
>    = \frac{1}{2\pi}\int_0^{2\pi} \log|f(R e^{i\theta})|\,d\theta.
>    $$
>
> 2. **一般形**
>    $p := \operatorname{ord}_0(f) \in \mathbb{Z}_{\ge 0}$とおき、$D(0, R) \setminus \{0\}$内の零点を重複度だけ並べて$a_1, \dots, a_m$とする。境界零点の有無にかかわらず右辺の広義リーマン積分は絶対収束して
>
>    $$
>    \begin{aligned}
>    &\log\left|\frac{f^{(p)}(0)}{p!}\right| + p\log R \\
>    &\quad + \sum_{k=1}^m \log\frac{R}{|a_k|} \\
>    &\quad = \frac{1}{2\pi}\int_0^{2\pi} \log|f(R e^{i\theta})|\,d\theta.
>    \end{aligned}
>    $$
>
> 3. **零点計数と上界**
>    $f(0) \ne 0$のとき、各$t \in (0, R]$に対し$\overline{D(0, t)}$内の零点個数（重複度込み）を$n_f(t)$とおけば、
>
>    $$
>    \begin{aligned}
>    \int_0^R \frac{n_f(t)}{t}\,dt
>    &= \frac{1}{2\pi}\int_0^{2\pi} \log|f(R e^{i\theta})|\,d\theta \\
>    &\quad - \log|f(0)|.
>    \end{aligned}
>    $$
>
>    とくに任意の$r \in (0, R)$と$M_f(R) := \max_{|z| = R}|f(z)|$に対し、$n_f(r)\log\frac{R}{r} \le \log\frac{M_f(R)}{|f(0)|}$。

**証明.** **(1)** $\overline{D(0, (R + R')/2)}$内の零点は有限個で$|z| = R$上に零点はないから、$R < R_1 < \frac{R + R'}{2}$を十分$R$に近く選べば、$D(0, R_1)$内の零点は$a_1, \dots, a_m$のみで、すべての$k$で$R_1 < R^2/|a_k|$となる。$D(0, R_1) \setminus \{a_1, \dots, a_m\}$上で
$$
g(z)
:= f(z)\prod_{k=1}^m \frac{1}{B_{a_k, R}(z)}
= f(z)\prod_{k=1}^m \frac{R^2 - \overline{a_k}z}{R(z - a_k)}
$$
とおく（$m = 0$なら$g := f$）。局所因数分解と除去可能特異点定理より$g$は$D(0, R_1)$上正則かつ非零に補完される。<!--ref:hadamard-product#lem-12-2|補題 {n}.2-->[補題 12.2](#lem-12-2)<!--/ref--> (1), (2)より
$$
\begin{aligned}
\log|g(0)|
&= \frac{1}{2\pi}\int_0^{2\pi} \log|g(R e^{i\theta})|\,d\theta \\
&= \frac{1}{2\pi}\int_0^{2\pi} \log|f(R e^{i\theta})|\,d\theta.
\end{aligned}
$$
$|g(0)| = |f(0)|\prod_{k=1}^m \frac{R}{|a_k|}$の対数をとれば(1)を得る。

**(2)** 境界$|z| = R$上の零点（重複度込み）を$b_1, \dots, b_\ell$（$b_j = R e^{i\phi_j}$、空なら空積$1$）とおくと、商
$$
\widetilde{f}(z) := \frac{f(z)}{z^p \prod_{j=1}^\ell (1 - z/b_j)}
$$
は$D(0, R')$上正則に補完され、$\widetilde{f}(0) = \frac{f^{(p)}(0)}{p!} \ne 0$、境界零点なし、$D(0, R)$内の零点は$a_1, \dots, a_m$となる。(1)を$\widetilde{f}$へ適用する。境界零点の偏角$\theta \equiv \phi_j \pmod{2\pi}$を除いたすべての$\theta \in [0, 2\pi]$で
$$
\begin{aligned}
\log|f(R e^{i\theta})|
&= \log|\widetilde{f}(R e^{i\theta})| + p\log R \\
&\quad + \sum_{j=1}^\ell \log|1 - e^{i(\theta - \phi_j)}|
\end{aligned}
$$
が成り立つ。これらの偏角を除いた広義リーマン積分として両辺を積分すれば、境界零点の対数積分は絶対収束して$0$となり、(2)を得る。

**(3)** $f(0) \ne 0$ゆえ$p = 0$であり、連続性から$0$の十分近くで$n_f(t) = 0$。$t \in (0, R)$で$n_f(t) = \sum_{k=1}^m \mathbf{1}_{[|a_k|, R]}(t)$（$m = 0$なら空和$0$、境界零点は端点$t = R$のみで積分に寄与しない）。ゆえに$m = 0$で両辺$0$、$m \ge 1$で
$$
\int_0^R \frac{n_f(t)}{t}\,dt
= \sum_{k=1}^m \int_{|a_k|}^R \frac{dt}{t}
= \sum_{k=1}^m \log\frac{R}{|a_k|}
$$
となり(2)から等式を得る。$n_f$は非負非減少で$|f(R e^{i\theta})| \le M_f(R)$ゆえ、
$$
\begin{aligned}
n_f(r)\log\frac{R}{r}
&= \int_r^R \frac{n_f(r)}{t}\,dt \\
&\le \int_0^R \frac{n_f(t)}{t}\,dt \\
&\le \log\frac{M_f(R)}{|f(0)|}.
\end{aligned}
$$
これで証明が終わる。$\blacksquare$

次節のアダマール分解では、$e^{g(z)} = \frac{f(z)}{z^p P(z)}$の評価から**$|g(z)|$ではなく実部$\operatorname{Re} g(z)$の上界だけ**が手に入る。実部の上界だけから絶対値と高階導関数を縛るのが**エミール・ボレル**（Émile Borel）と**コンスタンティン・カラテオドリ**（Constantin Carathéodory）の補題であり、その土台が**ヘルマン・アマンデュス・シュワルツ**（Hermann Amandus Schwarz）の補題である。

<a id="lem-12-3"></a>
> **補題 12.3（シュワルツの補題）**
> $f$が$D(0, 1)$上正則、$f(0) = 0$かつすべての$z \in D(0, 1)$で$|f(z)| \le 1$とする。このとき：
>
> 1. すべての$z \in D(0, 1)$で$|f(z)| \le |z|$、かつ$|f'(0)| \le 1$。
> 2. ある$z_0 \in D(0, 1) \setminus \{0\}$で$|f(z_0)| = |z_0|$、または$|f'(0)| = 1$ならば、ある定数$c$（$|c| = 1$）で$f(z) = cz$（$\forall z \in D(0, 1)$）。

**証明.** **(1)** べき級数展開$f(z) = \sum_{n=1}^\infty c_n z^n$（$c_1 = f'(0)$）より、$g(z) := f(z)/z$（$z \ne 0$）、$g(0) := f'(0)$は$D(0, 1)$上正則である。任意の$z \in D(0, 1)$と$|z| < r < 1$に対し、最大値の原理より
$$
|g(z)| \le \max_{|w| = r}|g(w)|
= \max_{|w| = r}\frac{|f(w)|}{r}
\le \frac{1}{r}.
$$
$r \to 1-$として$|g(z)| \le 1$、すなわち(1)を得る。

**(2)** 仮定はある内点$z_0 \in D(0, 1)$で$|g(z_0)| = 1$と同値であり、(1)と最大値の原理より$g(z) \equiv c$（$|c| = 1$）、よって$f(z) = cz$。$\blacksquare$

<a id="prop-12-1"></a>
> **命題 12.1（ボレル＝カラテオドリの補題）**
> $R > 0$とし、$f$は閉円板$\overline{D(0, R)}$を含む開集合上で正則とする。$A_f(R) := \max_{|z| = R}\operatorname{Re} f(z)$とおけば$A_f(R) \ge \operatorname{Re} f(0)$であり、任意の$r \in [0, R)$に対し次が成り立つ：
>
> 1. $\max_{|z| = r}|f(z)| \le \frac{2r}{R - r}A_f(R) + \frac{R + r}{R - r}|f(0)|$。
> 2. すべての$k \in \mathbb{N}$と$|z| \le r$に対して
>
>    $$
>    \begin{aligned}
>    |f^{(k)}(0)|
>    &\le \frac{2^{k + 1} k!}{R^k}\bigl(A_f(R) - \operatorname{Re} f(0)\bigr), \\
>    |f^{(k)}(z)|
>    &\le \frac{2^{k + 2} k!\, R}{(R - r)^{k + 1}}\bigl(A_f(R) - \operatorname{Re} f(0)\bigr).
>    \end{aligned}
>    $$

**証明.** 円周平均公式の実部から$\operatorname{Re} f(0) \le A_f(R)$ゆえ$K := A_f(R) - \operatorname{Re} f(0) \ge 0$。また$|e^{f(z)}| = e^{\operatorname{Re} f(z)}$への最大値の原理より$\overline{D(0, R)}$上で$\operatorname{Re} f(z) \le A_f(R)$である。

**臨界ケース（$K = 0$）.** 連結領域$D(0, R)$上で正則な$e^{f(z)}$は$|e^{f(z)}| \le e^{A_f(R)} = |e^{f(0)}|$を満たし内点$0$で最大値をとる。最大値の原理より$e^{f(z)}$は$D(0, R)$上定数、微分して$f'(z)e^{f(z)} = 0$ゆえ$f$は$D(0, R)$（連続性により$\overline{D(0, R)}$）上で定数$f(0)$に等しい。$A_f(R) = \operatorname{Re} f(0) \ge -|f(0)|$より$\frac{2r}{R - r}A_f(R) + \frac{R + r}{R - r}|f(0)| \ge |f(0)|$、かつ$D(0, R)$上で$f^{(k)} \equiv 0$（$k \in \mathbb{N}$）ゆえ(1), (2)は成り立つ。

**一般ケース（$K > 0$）.** $g(z) := f(z) - f(0)$とおくと$g(0) = 0$かつ$\overline{D(0, R)}$上で$\operatorname{Re} g(z) \le K$ゆえ$\operatorname{Re}(2K - g(z)) \ge K > 0$（$2K - g(z) \ne 0$）である。単位開円板$D(0, 1)$上の補助写像$\varphi(w) := \frac{g(Rw)}{2K - g(Rw)}$は正則で$\varphi(0) = 0$を満たす<!--mn:mn-12-3-->。

::: margin mn-12-3 | 補助写像の幾何学的意味 | 単位開円板$D(0, 1)$上の補助写像
メビウス変換$\zeta \mapsto \frac{\zeta}{2K - \zeta}$は半平面$\{\operatorname{Re}\zeta \le K\}$を単位閉円板$\{|\xi| \le 1\}$へ移し原点$0$を保ちます。実部の片側上界を単位円板への有界条件へ変換することで、シュワルツの補題がそのまま使えます。
:::

$u + iv := g(Rw)$とおくと$u \le K$より
$$
\begin{aligned}
|2K - g(Rw)|^2 - |g(Rw)|^2
&= (2K - u)^2 + v^2 - (u^2 + v^2) \\
&= 4K(K - u) \ge 0
\end{aligned}
$$
ゆえ$D(0, 1)$上で$|\varphi(w)| \le 1$。<!--ref:hadamard-product#lem-12-3|補題 {n}.3-->[補題 12.3](#lem-12-3)<!--/ref-->（シュワルツの補題）より$|\varphi(w)| \le |w|$。定義を解いた$g(Rw) = \frac{2K\varphi(w)}{1 + \varphi(w)}$（$1 + \varphi(w) = \frac{2K}{2K - g(Rw)} \ne 0$）に$w := z/R$（$|z| \le r < R$）を代入すれば$|1 + \varphi(w)| \ge 1 - r/R > 0$ゆえ
$$
|g(z)|
\le \frac{2K(r/R)}{1 - r/R}
= \frac{2r}{R - r}K.
$$

**(1)** 三角不等式と$-\operatorname{Re} f(0) \le |f(0)|$より$|z| = r$上で
$$
\begin{aligned}
|f(z)|
&\le |g(z)| + |f(0)| \\
&\le \frac{2r}{R - r}\bigl(A_f(R) + |f(0)|\bigr) + |f(0)| \\
&= \frac{2r}{R - r}A_f(R) + \frac{R + r}{R - r}|f(0)|.
\end{aligned}
$$

**(2)** 上の$|g|$評価で$r = R/2$とすれば$|w| = R/2$上で$|g(w)| \le 2K$ゆえ、半径$R/2$のコーシーの評価式より
$$
|f^{(k)}(0)|
= |g^{(k)}(0)|
\le \frac{k!\cdot 2K}{(R/2)^k}
= \frac{2^{k + 1} k!}{R^k}K.
$$
また$|z| \le r < R$に対し、$z$中心・半径$\rho := \frac{R - r}{2}$の閉円板は$|w| \le \frac{R + r}{2} < R$に収まり$|g(w)| \le \frac{2(R + r)}{R - r}K \le \frac{4R}{R - r}K$ゆえ、半径$\rho$のコーシーの評価式から
$$
|f^{(k)}(z)|
\le \frac{k!}{\rho^k}\cdot \frac{4R}{R - r}K
= \frac{2^{k + 2} k!\, R}{(R - r)^{k + 1}}K
$$
を得る。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）：2つの道具が次節と次章を支える
<!--ref:hadamard-product#thm-12-2|定理 {n}.2-->[定理 12.2](#thm-12-2)<!--/ref-->（イェンセンの公式）は増大度から零点個数を縛り、<!--ref:hadamard-product#prop-12-1|命題 {n}.1-->[命題 12.1](#prop-12-1)<!--/ref-->（ボレル＝カラテオドリの補題）は実部の上界だけから高階導関数を縛ります。両者は次節のアダマール分解に加え、<!--ch:zeros-->[第13章](./ch13-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の零点個数評価や<!--ch:pnt-->[第20章](../outline.md#ch-pnt)<!--/ch-->の無零点領域でも再び活躍します。
:::

---

<a id="sec-12-3"></a>
## §12.3 位数1以下の整関数のアダマール分解定理

::: prereq
### 星形領域の原始関数と全平面テイラー展開 | <!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref-->
$\mathbb{C}$上の原始関数（<!--ref:cauchy-integral#thm-6-2|定理 {n}.2-->[定理 6.2](./ch06-cauchy-integral-and-analyticity.md#thm-6-2)<!--/ref-->）と整関数の全平面テイラー展開。

### 除去可能特異点定理 | <!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->
零点が相殺した商の正則な補完。

### 局所因数分解・主値対数・正則関数の無限積 | <!--ref:argument-products#thm-9-3|第{n}章 §{n}.3 定理 {n}.3-->[第9章 §9.3 定理 9.3](./ch09-argument-principle-and-infinite-products.md#thm-9-3)<!--/ref-->
局所因数分解（<!--ref:argument-products#lem-9-1|補題 {n}.1-->[補題 9.1](./ch09-argument-principle-and-infinite-products.md#lem-9-1)<!--/ref-->）、$|w| \le \frac{1}{2}$で$|\operatorname{Log}(1 + w) - w| \le |w|^2$（<!--ref:argument-products#lem-9-2|補題 {n}.2-->[補題 9.2](./ch09-argument-principle-and-infinite-products.md#lem-9-2)<!--/ref-->）、無限積の収束・重複度・項別対数微分。

### イェンセンの公式とボレル＝カラテオドリの補題 | <!--ref:hadamard-product#prop-12-1|第{n}章 §{n}.2 命題 {n}.1-->[第12章 §12.2 命題 12.1](#prop-12-1)<!--/ref-->
零点個数上界（<!--ref:hadamard-product#thm-12-2|定理 {n}.2-->[定理 12.2](#thm-12-2)<!--/ref-->）と実部上界からの原点高階導関数評価。
:::

アダマールによる整関数の無限積分解定理を証明する。$\xi(s)$は次章で確かめる通り位数$1$の整関数であるため、本節では**恒等的に零でない位数$1$以下の整関数**に的を絞って完全証明する。

<a id="def-12-2"></a>
> **定義 12.2（整関数の位数）**
> 整関数$f$に対し$M_f(r) := \max_{|z| = r}|f(z)|$（$r \ge 0$）とおく。ある$\alpha \ge 0$と$C > 0$が存在してすべての$r \ge 1$で$M_f(r) \le C\exp(r^\alpha)$を満たすとき、$f$は**有限位数**（finite order）を持つといい、
>
> $$
> \begin{aligned}
> \kappa(f) := \inf\bigl\{\alpha \ge 0 :\;
> &\exists C > 0,\ \forall r \ge 1, \\
> &M_f(r) \le C\exp(r^\alpha)\bigr\}
> \end{aligned}
> $$
>
> を$f$の**位数**（order）という（該当する$\alpha$がなければ$+\infty$）。
>
> $r \ge 1$では$\alpha < \beta$なら$r^\alpha \le r^\beta$ゆえ、許される$\alpha$があれば、それより大きいすべての値も許される。下限の定義から、$f$が**位数$1$以下**（$\kappa(f) \le 1$）であるとは、任意の$\varepsilon > 0$に対し定数$C_\varepsilon > 0$が存在してすべての$r \ge 1$で$M_f(r) \le C_\varepsilon \exp(r^{1 + \varepsilon})$が成り立つことと同値である。

この定義は$r \ge 1$に限ることで$r = 0$での$0^0$の曖昧さを避けており、定数関数や多項式も有限位数を持つ<!--mn:mn-12-4-->。

::: margin mn-12-4 | 定数関数と具体例の位数 | 定数関数や多項式も有限位数を持つ
定数関数$f \equiv c$（$c = 0$を含む）は$\alpha = 0,\ C = |c| + 1$で成り立つため位数$0$、多項式も位数$0$です。$e^{az}$（$a \ne 0$）や$\sin(\pi z)$は位数$1$、$e^{z^2}$は位数$2$、$e^{e^z}$は位数$+\infty$です。なお$f \equiv 0$は零点が孤立しないため、以下では恒等的に零でないと仮定します。
:::

<a id="fig-12-01"></a>
::: figure fig-12-01 対話型図解 12.1：イェンセンの公式と零点密度・増大度の釣り合い
1. 半径$R$を広げるとき、内部零点の寄与$\sum \log(R/|a_k|)$と、円周上の対数平均から$\log|f(0)|$を引いた差$\frac{1}{2\pi}\int_0^{2\pi}\log|f(Re^{i\theta})|\,d\theta - \log|f(0)|$が一致する様子を確かめよう。
2. $R = 1.50$のように境界$|z| = R$上に零点が乗る半径では、<!--ref:hadamard-product#thm-12-2|定理 {n}.2-->[定理 12.2](#thm-12-2)<!--/ref--> (1)の基本形の前提から外れるため数値積分表示が休止する一方、(2)の広義積分としては絶対収束して値が連続に保たれることを区別して確認しよう。
:::

次に**一次標準因子**（Weierstrass primary factor of genus $1$）$E_1(w) := (1 - w)e^w$で**標準積**（canonical product）を構成する。

<a id="lem-12-4"></a>
> **補題 12.4（零点計数・収束指数と標準積）**
> $f$を恒等的に零でない位数$1$以下の整関数とする。$p := \operatorname{ord}_0(f) \in \mathbb{Z}_{\ge 0}$とおき、原点以外の零点を重複度だけ並べて絶対値の非減少順に$a_1, a_2, \dots$と書く（空または有限個でもよい）。重複度込みの零点個数を$n_f(r) := p + \#\{k : |a_k| \le r\}$とする。このとき：
>
> 1. 任意の$\varepsilon > 0$に対し定数$K_\varepsilon > 0$（$f, \varepsilon$のみに依存）が存在し、すべての$r \ge 1$で$n_f(r) \le K_\varepsilon r^{1 + \varepsilon}$。
> 2. すべての$\tau > 1$（とくに$\tau = 2$）に対して$\sum_k |a_k|^{-\tau} < \infty$。
> 3. $E_1(w) := (1 - w)e^w$は$|w| \le 1$で$|E_1(w) - 1| \le |w|^2$、$|w| \le \frac{1}{2}$で$\log|E_1(w)| \ge -|w|^2$を満たす。したがって標準積
>
>    $$
>    P(z) := \prod_k E_1\left(\frac{z}{a_k}\right)
>    = \prod_k \left(1 - \frac{z}{a_k}\right)e^{z/a_k}
>    $$
>
>    （空なら$P \equiv 1$）は$\mathbb{C}$上で広義一様収束する整関数で、零点と重複度は$a_1, a_2, \dots$に一致する（とくに$P(0) = 1,\ P'(0) = 0$）。

**証明.** **(1)** $h(z) := z^{-p} f(z)$（$h(0) = \frac{f^{(p)}(0)}{p!} \ne 0$）は整関数で$n_f(r) = p + n_h(r)$。任意の$\varepsilon > 0$と$r \ge 1$で$M_h(r) = r^{-p} M_f(r) \le C_\varepsilon \exp(r^{1 + \varepsilon})$ゆえ、イェンセンの公式の個数上界を$h$と半径$r,\ 2r$へ適用すると
$$
\begin{aligned}
n_h(r)
&\le \frac{1}{\log 2}\log\frac{M_h(2r)}{|h(0)|} \\
&\le \frac{1}{\log 2}\left(\log\frac{C_\varepsilon}{|h(0)|} + (2r)^{1 + \varepsilon}\right).
\end{aligned}
$$
$K_\varepsilon := p + \frac{1}{\log 2}\max\bigl(0, \log\frac{C_\varepsilon}{|h(0)|}\bigr) + \frac{2^{1 + \varepsilon}}{\log 2}$とおけば$n_f(r) \le K_\varepsilon r^{1 + \varepsilon}$。

**(2)** 無限個の場合に$|a_k| \ge 1$の和の収束を示せばよい。$\tau > 1$に$\varepsilon := \frac{\tau - 1}{2} > 0$をとり、二進分割$2^j \le |a_k| < 2^{j + 1}$（$j \in \mathbb{Z}_{\ge 0}$）と(1)から
$$
\begin{aligned}
\sum_{|a_k| \ge 1} \frac{1}{|a_k|^\tau}
&\le \sum_{j=0}^\infty \frac{n_f(2^{j + 1})}{2^{j\tau}} \\
&\le K_\varepsilon 2^{1 + \varepsilon}\sum_{j=0}^\infty 2^{-j(\tau - 1 - \varepsilon)}
< \infty
\end{aligned}
$$
（$\tau - 1 - \varepsilon = \frac{\tau - 1}{2} > 0$）。

**(3)** $|w| \le 1$で
$$
\begin{aligned}
E_1(w) - 1
&= (1 - w)\sum_{m=0}^\infty \frac{w^m}{m!} - 1 \\
&= -\sum_{m=2}^\infty \frac{m - 1}{m!}w^m
\end{aligned}
$$
と望遠鏡和$\sum_{m=2}^\infty \frac{m - 1}{m!} = 1$より$|E_1(w) - 1| \le |w|^2$。また$|w| \le \frac{1}{2}$で$1 - w \in U_0$ゆえ$E_1(w) = \exp(\operatorname{Log}(1 - w) + w)$であり、主値対数の線形近似評価（$w \mapsto -w$）から
$$
\begin{aligned}
\log|E_1(w)|
&= \operatorname{Re}\bigl(\operatorname{Log}(1 - w) + w\bigr) \\
&\ge -|\operatorname{Log}(1 - w) + w| \\
&\ge -|w|^2.
\end{aligned}
$$
零点が空または有限個なら主張は自明である（$E_1(0) = 1,\ E_1'(0) = 0$ゆえ$P(0) = 1,\ P'(0) = 0$）。無限個なら零点の孤立性より$|a_k| \to \infty$。任意の非空コンパクト集合$K \subset \mathbb{C}$で$M := \max_{z \in K}|z|$とおくと、十分大きい$k$で$|a_k| \ge M$かつ$|E_1(z/a_k) - 1| \le \frac{M^2}{|a_k|^2}$が$K$上一様に成り立つ。(2)の$\tau = 2$より$\sum_k \sup_{z \in K}|E_1(z/a_k) - 1| < \infty$ゆえ、正則関数の無限積の定理から$P$は$\mathbb{C}$上で広義一様収束する整関数で零点と重複度は$a_1, a_2, \dots$に一致し、項別対数微分により$\frac{P'(0)}{P(0)} = \sum_k \bigl(\frac{1}{-a_k} + \frac{1}{a_k}\bigr) = 0$ゆえ$P'(0) = 0$。$\blacksquare$

いま商$Q(z) := \frac{f(z)}{z^p P(z)}$は無零点の整関数となり$Q(z) = e^{g(z)}$と書ける。零点を避ける円周$|z| = r$上で$\log|P(z)|$を下から評価して$\operatorname{Re} g(z)$を抑え、ボレル＝カラテオドリの補題で$g(z) = A + Bz$を確定させる。

<a id="thm-12-3"></a>
> **定理 12.3（アダマール分解定理）**
> $f$を恒等的に零でない位数$1$以下の整関数とする。$p := \operatorname{ord}_0(f) \in \mathbb{Z}_{\ge 0}$とおき、原点以外の零点を重複度だけ並べて絶対値の非減少順に$a_1, a_2, \dots$とする（空または有限個でもよい）。このとき定数$A, B \in \mathbb{C}$が存在してすべての$z \in \mathbb{C}$で
>
> $$
> f(z) = z^p e^{A + Bz}
> \prod_k \left(1 - \frac{z}{a_k}\right)e^{z/a_k}
> $$
>
> が成り立つ（積は$\mathbb{C}$上で広義一様収束し、空積は$1$）。
>
> さらに$h(z) := z^{-p} f(z)$（$h(0) = \frac{f^{(p)}(0)}{p!} \ne 0$）とおけば、$e^A = h(0)$と$B = \frac{h'(0)}{h(0)}$が一意に定まる（$A$自体は$2\pi i\mathbb{Z}$の差を除き一意）。また零点集合$Z_f$を除く$\mathbb{C} \setminus Z_f$上で、括弧ごとの級数として対数微分
>
> $$
> \frac{f'(z)}{f(z)}
> = \frac{p}{z} + B + \sum_k \left(\frac{1}{z - a_k} + \frac{1}{a_k}\right)
> $$
>
> が広義一様かつ各コンパクト集合上で絶対収束する（$p = 0$のとき$\frac{p}{z}$は$z = 0$を含め恒等的に$0$とみなし、$z = 0 \notin Z_f$でも成立する）。

**証明.** **ステップ1（$f(z) = z^p e^{g(z)} P(z)$の表示）.** <!--ref:hadamard-product#lem-12-4|補題 {n}.4-->[補題 12.4](#lem-12-4)<!--/ref--> (3)の標準積$P$をとるとすべての$a \in \mathbb{C}$で$\operatorname{ord}_a(f) = \operatorname{ord}_a(z^p P)$ゆえ、局所因数分解と除去可能特異点定理より商$Q(z) := \frac{f(z)}{z^p P(z)}$は$\mathbb{C}$上正則かつ非零に補完される。$e^{w_0} = Q(0)$なる$w_0$を選び星形領域$\mathbb{C}$上の原始関数$g(z) := w_0 + \int_{[0, z]}\frac{Q'(w)}{Q(w)}\,dw$を定めれば、$(Q e^{-g})' = 0$と$Q(0)e^{-g(0)} = 1$より$f(z) = z^p e^{g(z)} P(z)$。

**ステップ2（良い半径$r \in [R, 2R]$の選択）.** $\varepsilon := \frac{1}{4}$を固定すると、位数$1$以下の条件と零点個数の評価より定数$C_0, K > 0$が存在し、すべての$r \ge 1$で
$$
\begin{aligned}
M_f(r) &\le C_0 \exp\bigl(r^{5/4}\bigr), \\
n_f(r) &\le K r^{5/4}.
\end{aligned}
$$
$R \ge 2$を$2(4^{5/4} K R^{5/4} + 1) \le R^3$を満たすほど大きくとる（例：$R \ge \max\{2,\ (2 \cdot 4^{5/4} K + 2)^{4/7}\}$）。$[R, 2R]$の端点と$[R, 2R]$内のすべての$|a_k|$を昇順に$R = x_0 \le x_1 \le \cdots \le x_M = 2R$と並べると、$M \le n_f(2R) + 1 \le n_f(4R) + 1$かつ$\sum_{j=1}^M (x_j - x_{j - 1}) = R$である。鳩の巣原理よりある$j$で
$$
x_j - x_{j - 1}
\ge \frac{R}{n_f(4R) + 1}
\ge \frac{R}{4^{5/4} K R^{5/4} + 1}.
$$
その中点$r := \frac{x_{j - 1} + x_j}{2} \in [R, 2R]$をとれば、すべての零点$a_k$（$|a_k| < R$や$|a_k| > 2R$も含む）に対し
$$
\begin{aligned}
\bigl|r - |a_k|\bigr|
&\ge \frac{x_j - x_{j - 1}}{2} \\
&\ge \frac{R}{2(4^{5/4} K R^{5/4} + 1)} \\
&\ge \frac{1}{R^2}.
\end{aligned}
$$

こうしてすべての零点$a_k$から円周$|z| = r$が$R^{-2}$以上離れる半径$r \in [R, 2R]$を得た<!--mn:mn-12-5-->。

::: margin mn-12-5 | 鳩の巣原理による零点回避 | 円周$|z| = r$が$R^{-2}$以上離れる
$[R, 2R]$に落ちる$|a_k|$は高々$O(R^{5/4})$個ゆえ最大区間幅は少なくとも$\gg R^{-1/4}$です。$R^{-2}$以上離れる中点$r$を選べば、$|z| = r$上で$|z - a_k| \ge |r - |a_k|| \ge R^{-2}$が保証されます。
:::

**ステップ3（$\log|P(z)|$の下界）.** $|z| = r \in [R, 2R]$を固定し、$P(z) = P_1(z)P_2(z)$を近い零点（$0 < |a_k| \le 4R$）の有限積$P_1$と遠い零点（$|a_k| > 4R$）の積$P_2$に分ける（空積は$1$）。

まず**遠い因子$P_2$**について、任意の有限部分積$P_{2, N}(z) := \prod_{k \le N,\, |a_k| > 4R} E_1(z/a_k)$では$|z/a_k| < \frac{1}{2}$ゆえ一次標準因子の下界より
$$
\begin{aligned}
\log|P_{2, N}(z)|
&= \sum_{\substack{k \le N \\ |a_k| > 4R}} \log\left|E_1\left(\frac{z}{a_k}\right)\right| \\
&\ge -\sum_{|a_k| > 4R} \frac{|z|^2}{|a_k|^2}.
\end{aligned}
$$
$P_{2, N}(z) \to P_2(z) \ne 0$と対数の連続性より極限へ移行し、二進分割$2^{j + 2} R < |a_k| \le 2^{j + 3} R$（$j \in \mathbb{Z}_{\ge 0}$）で束ねると、
$$
\begin{aligned}
\log|P_2(z)|
&\ge -4R^2 \sum_{j=0}^\infty \frac{n_f(2^{j + 3} R)}{(2^{j + 2} R)^2} \\
&\ge -2^{7/4} K R^{5/4}\sum_{j=0}^\infty 2^{-3j/4} \\
&= -C_2 R^{5/4}
\end{aligned}
$$
（$C_2 := \frac{2^{7/4} K}{1 - 2^{-3/4}}$）。

次に**近い因子$P_1$**について、ステップ2より$|z - a_k| \ge R^{-2}$かつ$|a_k| \le 4R$ゆえ
$$
\begin{aligned}
\log\left|E_1\left(\frac{z}{a_k}\right)\right|
&= \log\frac{|z - a_k|}{|a_k|} + \operatorname{Re}\left(\frac{z}{a_k}\right) \\
&\ge -\log(4R^3) - \frac{2R}{|a_k|}.
\end{aligned}
$$
総和をとれば
$$
\begin{aligned}
\log|P_1(z)|
&\ge -n_f(4R)\log(4R^3) \\
&\quad - 2R\sum_{0 < |a_k| \le 4R} \frac{1}{|a_k|}.
\end{aligned}
$$
第1項は$R \ge 2$で$4R^3 \le R^5$かつ$\log R = 4\log(R^{1/4}) \le 4 R^{1/4}$より$\log(4R^3) \le 20 R^{1/4}$ゆえ$n_f(4R)\log(4R^3) \le 20 \cdot 4^{5/4} K R^{3/2}$。第2項は有限和$S_0 := \sum_{0 < |a_k| < 1} |a_k|^{-1}$と$1 \le |a_k| \le 4R$に分ける。$2^{J - 1} \le 4R < 2^J$なる$J \in \mathbb{N}$（よって$2^J \le 8R$）をとり二進分割$2^j \le |a_k| < 2^{j + 1}$（$0 \le j \le J - 1$）を用いると、
$$
\begin{aligned}
\sum_{1 \le |a_k| \le 4R} \frac{1}{|a_k|}
&\le \sum_{j=0}^{J - 1} \frac{n_f(2^{j + 1})}{2^j} \\
&\le 2^{5/4} K \sum_{j=0}^{J - 1} 2^{j/4} \\
&\le \frac{2^{5/4} K}{2^{1/4} - 1}(8R)^{1/4}
=: C_1 R^{1/4}.
\end{aligned}
$$
ゆえに$2R\sum_{0 < |a_k| \le 4R}|a_k|^{-1} \le 2S_0 R + 2C_1 R^{5/4}$。$R \ge 2$で$R \le R^{5/4} \le R^{3/2}$ゆえ、$P_1, P_2$を合わせて$f$のみに依存する定数$C_3 > 0$に対し$|z| = r$上で$\log|P(z)| \ge -C_3 R^{3/2}$を得る。

**ステップ4（$g(z) = A + Bz$の確定）.** 円周$|z| = r$上で$|f(z)| > 0,\ |P(z)| > 0$かつ$r \ge 2$より$p\log r \ge 0$ゆえ、$C_4 := \max(0, \log C_0) + 2^{5/4} + C_3$とおけば
$$
\begin{aligned}
\operatorname{Re} g(z)
&= \log|f(z)| - p\log r - \log|P(z)| \\
&\le \log C_0 + (2R)^{5/4} + C_3 R^{3/2} \\
&\le C_4 R^{3/2}
\le C_4 r^{3/2}.
\end{aligned}
$$
すなわち$A_g(r) \le C_4 r^{3/2}$。ボレル＝カラテオドリの補題の原点高階導関数評価を$g$と半径$r$へ適用すると、任意の整数$k \ge 2$で
$$
|g^{(k)}(0)|
\le \frac{2^{k + 1} k!}{r^k}\bigl(C_4 r^{3/2} - \operatorname{Re} g(0)\bigr).
$$
$R \to \infty$（$r \ge R \to \infty$）で右辺は$0$へ収束するため$g^{(k)}(0) = 0$（$k \ge 2$）。整関数の全平面テイラー展開から$A := g(0),\ B := g'(0)$として$g(z) = A + Bz$が確定する。

**ステップ5（一意性と対数微分）.** $h(z) = e^{A + Bz} P(z)$で$P(0) = 1,\ P'(0) = 0$ゆえ、$z = 0$での値と対数微分から$e^A = h(0)$と$B = \frac{h'(0)}{h(0)}$が一意に定まる（$A$自体は$2\pi i$の整数倍だけ任意）。$\mathbb{C} \setminus Z_f$上で$f(z) = z^p e^{A + Bz} P(z)$を対数微分し、正則関数の無限積の定理による項別対数微分を$P$へ適用すれば、$\frac{E_1'(z/a_k)}{a_k E_1(z/a_k)} = \frac{1}{z - a_k} + \frac{1}{a_k}$より括弧ごとの級数として主張の展開を得る（$p = 0$では$f = h$ゆえ$\frac{p}{z}$は$z = 0$を含め恒等的に$0$とみなし$z = 0$でも成り立つ）。$\blacksquare$

既知の2つの無限積を<!--ref:hadamard-product#thm-12-3|定理 {n}.3-->[定理 12.3](#thm-12-3)<!--/ref-->で照合しよう。
- **$f(z) = \sin(\pi z)$**
  指数表示$\sin(\pi z) = \frac{e^{i\pi z} - e^{-i\pi z}}{2i}$より$|z| = r$で$|\sin(\pi z)| \le e^{\pi r}$、一方$z = ir$（$r \ge 1$）で$|\sin(i\pi r)| = \frac{e^{\pi r} - e^{-\pi r}}{2} \ge \frac{1}{4}e^{\pi r}$。$\alpha > 1$なら十分大きい$r$で$\pi r \le r^\alpha$（残る有界区間は定数に吸収）、$\alpha < 1$なら$\pi r - r^\alpha \to +\infty$ゆえ$\kappa(\sin(\pi z)) = 1$。$p = 1$、$h(z) = \frac{\sin(\pi z)}{z}$は偶関数ゆえ$e^A = \pi,\ B = 0$。零点$\pm n$を組にすると$e^{z/n}e^{-z/n} = 1$が消え、<!--ref:argument-products#thm-9-4|第{n}章 定理 {n}.4-->[第9章 定理 9.4](./ch09-argument-principle-and-infinite-products.md#thm-9-4)<!--/ref-->の積表示が再現される。
- **$f(z) = 1/\Gamma(z)$**
  まず位数$\le 1$を確かめる。$W(z) := 1/\Gamma(z)$のワイエルシュトラス無限積（<!--ref:gamma-function#thm-10-2|第{n}章 定理 {n}.2-->[第10章 定理 10.2](./ch10-gamma-function-and-reflection.md#thm-10-2)<!--/ref--> (1)(2)）を$|z| = r \ge 2$で分割する。$n \le 2r$では$\bigl|(1 + \frac{z}{n})e^{-z/n}\bigr| \le (1 + \frac{r}{n})e^{r/n} \le e^{2r/n}$ゆえ積は$\exp\bigl(2r(1 + \log(2r))\bigr)$以下、$n > 2r$では$|z/n| < \frac{1}{2}$ゆえ主値対数の線形近似評価より$\log\bigl|(1 + \frac{z}{n})e^{-z/n}\bigr| \le \frac{r^2}{n^2}$であり、総和は

  $$
  \begin{aligned}
  r^2\sum_{n > 2r}\frac{1}{n^2}
  &\le r^2\sum_{n = \lfloor 2r\rfloor + 1}^\infty\left(\frac{1}{n - 1} - \frac{1}{n}\right) \\
  &= \frac{r^2}{\lfloor 2r\rfloor}
  \le r
  \end{aligned}
  $$

  に収まる（$r \ge 2$で$\lfloor 2r\rfloor \ge 2r - 1 \ge r$）。$|z e^{\gamma_{\mathrm{E}} z}| \le r e^{\gamma_{\mathrm{E}} r}$と合わせて$M_W(r) \le \exp(C r\log r)$（$r \ge 2$）を得る。任意の$\varepsilon > 0$に対し$\log r \le \frac{2}{\varepsilon}r^{\varepsilon/2}$なので、十分大きい$r$で$C r\log r \le r^{1 + \varepsilon}$。残る有界区間は連続性により定数に吸収でき、$\kappa(W) \le 1$。ここで$p = 1$、$a_n = -n$、$h(z) = \frac{1}{\Gamma(z + 1)}$は$h(0) = 1,\ h'(0) = -\Gamma'(1) = \gamma_{\mathrm{E}}$（同定理(3)）ゆえ$e^A = 1,\ B = \gamma_{\mathrm{E}}$となり、同定理(1)(2)の積表示と一致する。

なお**位数$1$以下の仮定を外すと定理の結論は保てない**。位数$2$の$e^{z^2}$は零点を持たないのに$e^{A + Bz}$の形に書けない。また位数$2$の$\sin(\pi z^2)$は非零零点が$\pm\sqrt{n}, \pm i\sqrt{n}$（$n \in \mathbb{N}$）で$\sum |a_k|^{-2} = 4\sum_{n=1}^\infty \frac{1}{n}$が発散する。このとき$w \to 0$で$E_1(w) - 1 = -\frac{w^2}{2} + O(|w|^3)$なので、固定した$z \ne 0$に対し$w = z/a_k$で$\sum_k |E_1(z/a_k) - 1| = \infty$となり、$1$次標準積は**絶対収束しない**（一方、各$n$の$4$個の$E_1$を組にすると$\prod_{\varepsilon \in \{\pm 1, \pm i\}} E_1\bigl(\frac{z}{\varepsilon\sqrt{n}}\bigr) = 1 - \frac{z^4}{n^2}$となり、この順に群にすれば収束する）。すなわち位数$2$では逆数$2$乗和の収束（標準積の絶対収束）や指数多項式が$1$次以下となる保証が失われる（<!--ex:hadamard-product#exr-12-4|問題 {n}.4-->[問題 12.4](../exercises/ex12.md#exr-12-4)<!--/ex-->）。

::: tip ここを覚えておこう（後の章への伏線）：$\xi(s)$のアダマール積と明示公式への橋渡し
<!--ref:hadamard-product#thm-12-3|定理 {n}.3-->[定理 12.3](#thm-12-3)<!--/ref-->は、1859年のリーマン原論文で対称な零点を組にした積表示が詳しい証明なしに用いられた箇所へ現代的な裏付けを与えます。次章（<!--ch:zeros-->[第13章](./ch13-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）では<!--ref:hadamard-product#thm-12-1|定理 {n}.1-->[定理 12.1](#thm-12-1)<!--/ref-->から$\xi(s)$の位数が$1$であることを示し、$\xi(s) = e^{A + Bs}\prod_\rho\bigl(1 - \frac{s}{\rho}\bigr)e^{s/\rho}$と$-\frac{\zeta'(s)}{\zeta(s)}$の零点展開を導きます。この展開が<!--ch:explicit-formula-->[第18章](../outline.md#ch-explicit-formula)<!--/ch-->の明示公式と<!--ch:pnt-->[第20章](../outline.md#ch-pnt)<!--/ch-->の素数定理の出発点になります。
:::

---

<a id="sec-12-4"></a>
## §12.4 演習問題

本章の3つの柱を定着させるため4問を用意した。<!--ex:hadamard-product#exr-12-1|問題 {n}.1-->[問題 12.1](../exercises/ex12.md#exr-12-1)<!--/ex-->は階乗のスターリング公式と垂直帯上の$|\Gamma(\sigma + it)|$の指数減衰評価、<!--ex:hadamard-product#exr-12-2|問題 {n}.2-->[問題 12.2](../exercises/ex12.md#exr-12-2)<!--/ex-->はイェンセンの公式の多項式検算（境界零点を含む）と半径連続性、<!--ex:hadamard-product#exr-12-3|問題 {n}.3-->[問題 12.3](../exercises/ex12.md#exr-12-3)<!--/ex-->はボレル＝カラテオドリの補題によるリウヴィルの定理の精密化、<!--ex:hadamard-product#exr-12-4|問題 {n}.4-->[問題 12.4](../exercises/ex12.md#exr-12-4)<!--/ex-->は$\cos(\pi z)$と$\frac{e^z - 1}{z}$のアダマール分解および位数$2$の反例を扱う。

---

<a id="col-12-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――1893年アダマールの整関数論文と「多項式の因数分解」の無限化
#### 1. 1859年リーマン論文と、アダマールの1892年・1893年の仕事

1859年のリーマン原論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）には、完備化関数$\xi$について対称な零点を組にした無限積表示が詳しい証明を省いて書かれていた（本章の一般定理や個別の一次標準因子$E_1$による表示そのものではなく、$\xi$の対称性を活かした形である）。整関数には零点だけでなく$e^{g(s)}$という指数因子が潜むため、リーマンの主張へ厳密な基礎が与えられるまで34年を要した。

これを解決したアダマールの論文は、混同されやすい2編を区別しておくべきである。博士学位を取得した**1892年の学位論文**『テイラー展開によって与えられる関数の研究試論』（[`[Had1892]`](../references/bibliography.md#bib-had1892)）はべき級数の係数と特異点・収束性の研究であり、有限位数の整関数の積分解を確立してリーマンの$\xi(s)$へ厳密な基礎を与えたのは翌年の**1893年の論文**『整関数の性質、とくにリーマンが考察したある関数についての研究』（[`[Had1893]`](../references/bibliography.md#bib-had1893)）である。

#### 2. 1893年原論文と現代的再構成

1893年論文でアダマールはテイラー係数の減衰度と整関数の増大度・種数を直接結ぶ解析を展開した。一方、本章で辿った道筋（イェンセンの公式で$n_f(r)$を抑え、標準積を下から評価し、ボレル＝カラテオドリの補題で指数多項式の次数を確定させる証明）は後に整えられた**現代的な再構成**である（[`[Tit86]`](../references/bibliography.md#bib-tit86)、[`[SS03-CA]`](../references/bibliography.md#bib-ss03-ca)、[`[Dav00]`](../references/bibliography.md#bib-dav00)等）。

1893年の厳密化は、3年後の1896年にアダマール自身とド・ラ・ヴァレ・プーサンが独立に**素数定理**を証明する際の土台となった（[`[Had1896]`](../references/bibliography.md#bib-had1896)、[`[dlVP1896]`](../references/bibliography.md#bib-dlvp1896)）。
:::
