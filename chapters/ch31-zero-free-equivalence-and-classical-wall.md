# 第<!--chnum:zero-free-classical-wall-->31<!--/chnum-->章 無零点半平面と素数誤差の同値性——フォン・コッホの定理と「古典的手法の壁」

<a id="sec-31-1"></a>
## §31.1 無零点半平面$\Theta \le \Theta_0$と素数誤差の同値性（フォン・コッホの定理）

::: prereq
### 打ち切り明示公式と零点密度 | <!--ref:perron-distributions#thm-26-3|第{n}章 §{n}.3 定理 {n}.3-->[第26章 §26.3 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->・<!--ref:pnt#thm-30-2|第{n}章 §{n}.3 定理 {n}.2-->[第30章 §30.3 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->
半整数点での打ち切り明示公式と$\sum_{\lvert\gamma\rvert \le T}\frac{1}{\lvert\rho\rvert} \ll (\log T)^2$。
### 素数計数関数間の相互変換 | <!--ref:prime-map#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->・<!--ref:prime-map#thm-3-1|定理 {n}.1-->[定理 3.1](./ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref-->
$0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x$および$\vartheta(x) = \pi(x)\log x - \int_2^x \frac{\pi(t)}{t}\,dt$。
### パラメータ付き広義積分の正則性・一致の定理・$(s - 1)\zeta(s)$の正則延長 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-4|§{n}.3 定理 {n}.4-->[§8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|§{n}.4 定理 {n}.5-->[§8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->
誤差上界から積分表示を左半平面へ正則延長し、$g(s) = (s - 1)\zeta(s)$に対する正則版一致の定理から無零点性を導くための武器。
### リーマン予想と実部の上限$\Theta$ | <!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->
非自明零点の実部の上限$\Theta := \sup\{\operatorname{Re}(\rho) : \rho \in Z_\xi\} \in [\frac{1}{2}, 1]$の定義と、RHが$\Theta = \frac{1}{2}$と同値であること。
:::

<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->で私たちが無条件に手に入れた**誤差上界の規模**$x\exp(-c\sqrt{\log x})$は、誤差$\lvert\psi(x) - x\rvert$そのものの真の大きさではなく上からの評価に過ぎないものの、どんな$x^\alpha$（$\alpha < 1$）と比べても漸近的にはるかに大きい（実際、任意の固定した$\delta > 0$に対して比$x^\delta\exp(-c\sqrt{\log x}) = \exp(\delta\log x - c\sqrt{\log x}) \xrightarrow{x \to \infty} \infty$となるため、どんなべき減衰$x^{-\delta}$にも漸近的には及ばない）。では、もし**リーマン予想**（RH）が真であったならば、素数分布の誤差上界はどこまで劇的に縮むのだろうか。そして逆に、平方根型の誤差評価の成立はリーマン予想そのものと厳密に同値なのだろうか。

1901年にスウェーデンの数学者**ヘルゲ・フォン・コッホ**（Helge von Koch）がRHのもとでの誤差評価を示した結果（[`[Koc1901]`](../references/bibliography.md#bib-koc1901)）を、<!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->で定めた非自明零点の実部の上限$\Theta := \sup\{\operatorname{Re}(\rho) : \rho \in Z_\xi\} \in [\frac{1}{2}, 1]$に対する任意の仮定上界$\Theta_0 \in [\frac{1}{2}, 1)$の同値命題へと現代的に定式化したのが次の定理である。

<a id="thm-31-1"></a>
> **定理 31.1（条件付き誤差評価と無零点領域の厳密な同値性：フォン・コッホの定理の現代的定式化）**
> <!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->の$\Theta := \sup\{\operatorname{Re}(\rho) : \rho \in Z_\xi\}$に対し、任意の定数$\Theta_0 \in [\frac{1}{2}, 1)$を固定するとき、以下の3つの条件は**互いに厳密に同値**である：
>
> - **(Z) 無零点条件**
>   $\Theta \le \Theta_0$が成り立つ（すなわち$\zeta(s)$のすべての非自明零点$\rho$が$\operatorname{Re}(\rho) \le \Theta_0$を満たす。とくに$\Theta_0 = \frac{1}{2}$のとき、$\Theta \ge \frac{1}{2}$と関数等式$\xi(s) = \xi(1 - s)$よりこれが**リーマン予想**、すなわちRHそのものである）。
> - **($\mathrm{E}_\psi$) チェビシェフ関数$\psi$の誤差評価**
>   すべての$x \ge 2$に対して$\psi(x) = x + O_{\Theta_0}\!\left(x^{\Theta_0}(\log x)^2\right)$（したがって任意の$\varepsilon > 0$で$\psi(x) = x + O_{\Theta_0, \varepsilon}(x^{\Theta_0 + \varepsilon})$）が成り立つ。
> - **($\mathrm{E}_\pi$) 素数計数関数$\pi$の誤差評価**
>   すべての$x \ge 2$に対して$\pi(x) = \operatorname{li}(x) + O_{\Theta_0}\!\left(x^{\Theta_0}\log x\right)$（同値に$\pi(x) = \operatorname{Li}(x) + O_{\Theta_0}\!\left(x^{\Theta_0}\log x\right)$）が成り立つ。
>
> とくに**（RH仮定下）**、$\Theta_0 = \frac{1}{2}$として次の条件付き評価が成り立ち、逆にいずれの評価もRHと同値である：
>
> $$
> \begin{aligned}
> \psi(x) &= x + O\!\left(\sqrt{x}\,(\log x)^2\right), \\
> \pi(x) &= \operatorname{li}(x) + O\!\left(\sqrt{x}\,\log x\right).
> \end{aligned}
> $$

**証明.** **[(Z) $\implies$ ($\mathrm{E}_\psi$)]** $\Theta \le \Theta_0$（すべての非自明零点が$\beta = \operatorname{Re}(\rho) \le \Theta_0$を満たす）と仮定する。任意の$x \ge 2$に対して半整数$x_* := \lfloor x\rfloor + \frac{1}{2}$をとると$\psi(x) = \psi_0(x_*)$、$\lvert x_* - x\rvert \le \frac{1}{2}$、$x_* \asymp x$であり、打ち切り高さとして$T := x$を選んで<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (1)を適用すると、

$$
\begin{aligned}
\psi(x) - x
&= -\sum_{\lvert\gamma\rvert \le x} \frac{x_*^\rho}{\rho} \\
&\quad + O\!\left(\frac{x\bigl(\log(x^2)\bigr)^2}{x} + 1\right).
\end{aligned}
$$

仮定(Z)と$0 < \beta \le \Theta_0$、$x_* < x + 1$より各零点で$\lvert x_*^\rho\rvert = x_*^\beta \le (x + 1)^\beta \le (x + 1)^{\Theta_0} \ll x^{\Theta_0}$であり、<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->の証明で確認した$\sum_{\lvert\gamma\rvert \le x}\frac{1}{\lvert\rho\rvert} \ll (\log x)^2$を用いれば、

$$
\begin{aligned}
\bigl\lvert \psi(x) - x\bigr\rvert
&\ll x^{\Theta_0} (\log x)^2 + (\log x)^2 \\
&\ll x^{\Theta_0} (\log x)^2
\end{aligned}
$$

（$\Theta_0 \ge \frac{1}{2} > 0$より$(\log x)^2$は$x^{\Theta_0}(\log x)^2$に吸収される）が得られ、($\mathrm{E}_\psi$)が従う。

**[($\mathrm{E}_\psi$) $\implies$ ($\mathrm{E}_\pi$)]** ($\mathrm{E}_\psi$)を仮定する。<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)より$0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x \le x^{\Theta_0}(\log x)^2/\log 2$であるから、$\Delta(t) := \vartheta(t) - t = O_{\Theta_0}\!\left(t^{\Theta_0}(\log t)^2\right)$（$t \ge 2$）が成り立つ。<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref--> (3)の証明で用いた<!--ref:prime-map#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref--> (1)の差の表示へ差し込むと、

$$
\begin{aligned}
\bigl\lvert \pi(x) - \operatorname{Li}(x)\bigr\rvert
&\le \frac{\lvert\Delta(x)\rvert}{\log x} + \frac{2}{\log 2} + \int_2^x \frac{\lvert\Delta(t)\rvert}{t(\log t)^2}\,dt \\
&\ll_{\Theta_0} x^{\Theta_0}\log x + 1 + \int_2^x t^{\Theta_0 - 1}\,dt \\
&\ll_{\Theta_0} x^{\Theta_0}\log x
\end{aligned}
$$

となる（最後の積分は$\int_2^x t^{\Theta_0 - 1}\,dt \le \frac{x^{\Theta_0}}{\Theta_0} \le 2x^{\Theta_0}$による）。$\operatorname{li}(x) - \operatorname{Li}(x) = \operatorname{li}(2) = O(1)$ゆえ($\mathrm{E}_\pi$)が従う。

**[($\mathrm{E}_\pi$) $\implies$ ($\mathrm{E}_\psi$)]** ($\mathrm{E}_\pi$)を仮定すると、$\operatorname{li}(x) - \operatorname{Li}(x) = O(1)$より$E_\pi(t) := \pi(t) - \operatorname{Li}(t)$はすべての$t \ge 2$に対して$E_\pi(t) = O_{\Theta_0}(t^{\Theta_0}\log t)$を満たす。<!--ref:prime-map#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref--> (1)の第1式

$$
\vartheta(x)
= \pi(x)\log x - \int_2^x \frac{\pi(t)}{t}\,dt
$$

へ$\pi(t) = \operatorname{Li}(t) + E_\pi(t)$を代入する。主項$\operatorname{Li}(t) = \int_2^t \frac{du}{\log u}$については$\frac{d}{dt}\bigl(\operatorname{Li}(t)\log t\bigr) = 1 + \frac{\operatorname{Li}(t)}{t}$および$\operatorname{Li}(2) = 0$より、$[2, x]$上で積分すれば

$$
\operatorname{Li}(x)\log x - \int_2^x \frac{\operatorname{Li}(t)}{t}\,dt = x - 2
$$

が厳密に成り立つ。したがってすべての$x \ge 2$で

$$
\vartheta(x) - x
= -2 + E_\pi(x)\log x - \int_2^x \frac{E_\pi(t)}{t}\,dt
$$

である。右辺の誤差項は$\lvert E_\pi(x)\log x\rvert \ll_{\Theta_0} x^{\Theta_0}(\log x)^2$であり、また積分項も

$$
\begin{aligned}
\left\lvert \int_2^x \frac{E_\pi(t)}{t}\,dt \right\rvert
&\ll_{\Theta_0} \int_2^x t^{\Theta_0 - 1}\log t\,dt \\
&\le (\log x)\int_2^x t^{\Theta_0 - 1}\,dt \\
&\le \frac{x^{\Theta_0}\log x}{\Theta_0} \\
&\ll_{\Theta_0} x^{\Theta_0}(\log x)^2
\end{aligned}
$$

と抑えられるため、$\vartheta(x) = x + O_{\Theta_0}\!\left(x^{\Theta_0}(\log x)^2\right)$を得る。再び<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)より$0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x \ll x^{\Theta_0}(\log x)^2$であるから、$\psi(x) = x + O_{\Theta_0}\!\left(x^{\Theta_0}(\log x)^2\right)$、すなわち($\mathrm{E}_\psi$)が従う。

**[($\mathrm{E}_\psi$) $\implies$ (Z)]** ($\mathrm{E}_\psi$)よりすべての$t \ge 2$で$\lvert\psi(t) - t\rvert \ll_{\Theta_0} t^{\Theta_0}(\log t)^2$であり、任意の$\varepsilon > 0$に対して$(\log t)^2 \ll_\varepsilon t^\varepsilon$（$t \ge 2$）が成り立つため、定数$C_\varepsilon > 0$（$\Theta_0, \varepsilon$に依存）が存在してすべての$t \ge 1$で$\lvert\psi(t) - t\rvert \le C_\varepsilon t^{\Theta_0 + \varepsilon}$が従う（$1 \le t < 2$は$\psi(t) = 0$ゆえ自明に抑えられる）。まず$\operatorname{Re}(s) > 1$で$-\frac{\zeta'(s)}{\zeta(s)} - \frac{1}{s - 1}$の積分表示を作る。任意の整数$N \ge 2$と$\operatorname{Re}(s) > 1$に対して、恒等式$n^{-s} = N^{-s} + s\int_n^N t^{-s - 1}\,dt$に$\Lambda(n)$を掛けて$2 \le n \le N$で足し合わせると、

$$
\sum_{n = 2}^{N} \frac{\Lambda(n)}{n^s}
= \frac{\psi(N)}{N^s} + s\int_2^N \frac{\psi(t)}{t^{s + 1}}\,dt.
$$

<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->より$\psi(N) \ll N$ゆえ$\operatorname{Re}(s) > 1$で$\frac{\psi(N)}{N^s} \xrightarrow{N \to \infty} 0$となり、また$[1, 2)$上では$\psi(t) = 0$ゆえ$\operatorname{Re}(s) > 1$上で

$$
-\frac{\zeta'(s)}{\zeta(s)} = s\int_1^\infty \frac{\psi(t)}{t^{s + 1}}\,dt
$$

が成立する。一方、$s\int_1^\infty \frac{t}{t^{s + 1}}\,dt = s\int_1^\infty t^{-s}\,dt = \frac{s}{s - 1} = 1 + \frac{1}{s - 1}$を差し引けば、すべての$\operatorname{Re}(s) > 1$で

$$
-\frac{\zeta'(s)}{\zeta(s)} - \frac{1}{s - 1}
= 1 + s\int_1^\infty \frac{\psi(t) - t}{t^{s + 1}}\,dt
$$

を得る。ここで右辺を$G(s)$とおき、開半平面$\Omega_\varepsilon := \{s \in \mathbb{C} : \operatorname{Re}(s) > \Theta_0 + 2\varepsilon\}$と区間$I := (1, \infty)$に対して被積分関数$f(s, t) := \frac{\psi(t) - t}{t^{s + 1}}$が<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->の3条件を満たすことを確かめる：

1. 任意の固定した$t \in (1, \infty)$に対し、$s \mapsto f(s, t)$は整関数ゆえ$\Omega_\varepsilon$上で正則である。
2. 任意の有界閉区間$[c, d] \subset (1, \infty)$に対して、$\psi(t)$の不連続点は整数点（素数冪）に限られるため、$[c, d]$内の整数点と端点$c, d$を$s$に依らない固定分割点$c = t_0 < t_1 < \cdots < t_m = d$にとれば、各$(t_{j-1}, t_j)$上で$\psi(t)$は定数であり$f(s, t)$は$\Omega_\varepsilon \times [t_{j-1}, t_j]$へ連続延長できる。よって任意のコンパクト集合$K \subset \Omega_\varepsilon$上で$t \to t_{j-1}+$および$t \to t_j-$の片側極限が一様に存在する。
3. 任意のコンパクト集合$K \subset \Omega_\varepsilon$上の点$s$と$t \in (1, \infty)$に対し、

   $$
   \begin{aligned}
   \left\lvert \frac{\psi(t) - t}{t^{s + 1}}\right\rvert
   &\le C_\varepsilon\,t^{\Theta_0 + \varepsilon - (\Theta_0 + 2\varepsilon) - 1} \\
   &= C_\varepsilon\,t^{-1 - \varepsilon} =: M_K(t)
   \end{aligned}
   $$

   であり、$\int_1^\infty M_K(t)\,dt = \frac{C_\varepsilon}{\varepsilon} < \infty$となる。

よって<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->から$G(s)$は$\Omega_\varepsilon$上で正則であり、$\varepsilon > 0$の任意性により開半平面$\Omega_{\Theta_0} := \{s \in \mathbb{C} : \operatorname{Re}(s) > \Theta_0\}$全域で正則な関数となる。

ここから正則版の一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）で無零点性を厳密に導こう。<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)より$g(s) := (s - 1)\zeta(s)$は$\operatorname{Re}(s) > 0$（とくに$\Theta_0 \ge \frac{1}{2} > 0$ゆえ$\Omega_{\Theta_0}$全域）上の正則関数へ延長され、$g(1) = 1 \ne 0$を満たす。$\operatorname{Re}(s) > 1$では$\zeta(s) \ne 0$であり、$\frac{g'(s)}{g(s)} = \frac{1}{s - 1} + \frac{\zeta'(s)}{\zeta(s)} = -G(s)$、すなわち

$$
g'(s) + G(s)g(s) = 0
$$

が成り立つ。左辺は連結領域$\Omega_{\Theta_0}$上で**正則**であり、部分開集合$\{\operatorname{Re}(s) > 1\} \subset \Omega_{\Theta_0}$上で$0$に一致するため、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）によって$\Omega_{\Theta_0}$全域で$g'(s) + G(s)g(s) = 0$が成立する！

もし$\zeta(s)$が$\operatorname{Re}(\rho) > \Theta_0$なる非自明零点$\rho$を持っていたとすると、$\rho \ne 1$（$g(1) = 1 \ne 0$）ゆえ$\rho \in \Omega_{\Theta_0}$は恒等零でない正則関数$g$の有限位数$m \ge 1$の零点である。したがって$\rho$の開近傍上で正則かつ$h(\rho) \ne 0$な関数$h$を用いて$g(s) = (s - \rho)^m h(s)$と書け（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->の証明および<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）、微分して$g'(s) + G(s)g(s) = 0$へ代入すると、

$$
(s - \rho)^{m - 1}\Bigl(m h(s) + (s - \rho)\bigl(h'(s) + G(s)h(s)\bigr)\Bigr) = 0.
$$

$s \ne \rho$で$(s - \rho)^{m - 1}$を割り$s \to \rho$とすれば$m h(\rho) = 0$となり、$m \ge 1$と$h(\rho) \ne 0$に矛盾する（すなわち$g'$の零点位数$m - 1$と$Gg$の零点位数$\ge m$が食い違う）！ ゆえにすべての非自明零点で$\operatorname{Re}(\rho) \le \Theta_0$、すなわち$\Theta \le \Theta_0$が成り立つ（$\Theta_0 = \frac{1}{2}$では<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)の対称性$\rho \mapsto 1 - \rho$から対称に$\operatorname{Re}(\rho) < \frac{1}{2}$の零点も排除され、すべての非自明零点が$\operatorname{Re}(\rho) = \frac{1}{2}$に並び$\Theta = \frac{1}{2}$となる）。$\blacksquare$

---

<a id="sec-31-2"></a>
## §31.2 「古典的手法の壁」の構造解析と以降の部への見取り図

ここで第III部を締めくくるにあたり、**なぜ<!--ref:pnt#sec-30-1|第{n}章 §{n}.1-->[第30章 §30.1](./ch30-pnt-and-classical-wall.md#sec-30-1)<!--/ref-->で用いた「固定した非負三角多項式と$s = 1$近傍の局所不等式」という枠組みのままでは、$\operatorname{Re}(s) = 1 - \varepsilon_0$のような固定幅の帯領域や$\operatorname{Re}(s) = \frac{1}{2}$へ届かないのか**という構造的理由を、数式の形から直視しておこう（なお、古典解析的手法全般に対する絶対的な不可能性が証明されているわけではない点には注意したい）。

1. **固定した非負三角多項式と局所不等式の限界**
   <!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->で威力を発揮した不等式$3 + 4\cos\theta + \cos 2\theta \ge 0$は、$\sigma > 1$（ディリクレ級数の絶対収束領域）における非負係数$\Lambda(n) \ge 0$を前提としている。より一般の固定した非負三角多項式$P(\theta) = \sum_{k=0}^d c_k \cos(k\theta) \ge 0$（$d \ge 1$、$c_0 > 0$、$c_k \ge 0$）を使っても、$\int_0^{2\pi} P(\theta)(1 - \cos\theta)\,d\theta \ge 0$より必ず$c_0 > \frac{1}{2}c_1$が強制される（<!--ex:zero-free-classical-wall#exr-31-2|問題 {n}.2-->[問題 31.2](../exercises/ex31.md#exr-31-2)<!--/ex-->）。
   その結果、<!--ref:pnt#sec-30-1|第{n}章 §{n}.1-->[第30章 §30.1](./ch30-pnt-and-classical-wall.md#sec-30-1)<!--/ref-->のように極$s = 1$と対象零点$\rho = \beta + i\gamma$の1項だけを残した形の不等式$\frac{c_0}{\sigma - 1} - \frac{c_1}{\sigma - \beta} + C_P\log(\lvert\gamma\rvert + 2) \ge 0$（$1 < \sigma \le 2$、$C_P > 0$固定）から導けるのは、高々$1 - \beta \ge \frac{\text{定数}}{\log(\lvert\gamma\rvert + 2)}$型の幅に限られる。実際、任意の$0 < \varepsilon_0 < 1$に対して帯領域$\operatorname{Re}(s) > 1 - \varepsilon_0$の内側の仮想点$\beta := 1 - \frac{\varepsilon_0}{2}$をとると、すべての$1 < \sigma \le 2$で$\sigma - \beta > 1 - \beta = \frac{\varepsilon_0}{2}$ゆえ$\frac{c_1}{\sigma - \beta} \le \frac{2c_1}{\varepsilon_0}$となる。したがって十分大きい$\lvert\gamma\rvert$では背景項$C_P\log(\lvert\gamma\rvert + 2)$だけで$\frac{c_1}{\sigma - \beta}$を上回り、すべての$1 < \sigma \le 2$で元の不等式が成り立ってしまうため、**この不等式単独では帯の内側のこの仮想点さえ排除できず、固定幅$\operatorname{Re}(s) > 1 - \varepsilon_0$全体の無零点性を導けない**のである。
2. **ヴィノグラードフ＝コロボフ型評価（大きな$\lvert t\rvert$）と幅$o(1)$の壁**
   歴史的には、1958年の**イヴァン・ヴィノグラードフ**（Ivan Vinogradov）と**ニコライ・コロボフ**（Nikolai Korobov）による指数和評価を端緒とする改良系統から、現在では**ヴィノグラードフ＝コロボフ型**と呼ばれる評価として、十分に大きな$\lvert t\rvert$に対する無零点領域$\sigma \ge 1 - c(\log\lvert t\rvert)^{-2/3}(\log\log\lvert t\rvert)^{-1/3}$と、それに伴う素数定理の誤差上界$O\bigl(x\exp(-c'(\log x)^{3/5}(\log\log x)^{-1/5})\bigr)$が確立されている（標準解説として[`[Tit86]`](../references/bibliography.md#bib-tit86), [`[IK04]`](../references/bibliography.md#bib-ik04), [`[MV06]`](../references/bibliography.md#bib-mv06)を、またヴィノグラードフ＝コロボフ型無零点領域の現代的な定量化については[`[MTY24]`](../references/bibliography.md#bib-mty24)を参照）。しかしこの型の評価においても、$\lvert t\rvert \to \infty$とともに無零点領域の幅$(\log\lvert t\rvert)^{-2/3}(\log\log\lvert t\rvert)^{-1/3}$は$0$へ縮んでいくため、**この評価単独ではどの固定幅$\varepsilon_0 > 0$に対しても帯領域$\operatorname{Re}(s) > 1 - \varepsilon_0$全体の無零点性は導けない**という「幅$o(1)$の壁」が残る<!--mn:mn-31-1-->。

::: margin mn-31-1 | なぜ$s = 1$の極のそばから離れられないのか | 幅$o(1)$の壁
ディリクレ級数$-\zeta'(s)/\zeta(s) = \sum_{n=2}^\infty \Lambda(n)n^{-s}$の絶対収束と$\Lambda(n) \ge 0$の正値性が直接使えるのは開半平面$\operatorname{Re}(s) > 1$の内部に限られ、$\operatorname{Re}(s) \le 1$では級数は絶対収束しません。<!--ref:pnt#sec-30-1|第{n}章 §{n}.1-->[第30章 §30.1](./ch30-pnt-and-classical-wall.md#sec-30-1)<!--/ref-->の局所不等式法は$\sigma > 1$から$s = 1$の極の近傍に迫って対象零点の項$-\frac{c_1}{\sigma - \beta}$を押し返す仕組みであるため、この不等式単独では$\lvert\gamma\rvert \to \infty$で固定幅$\operatorname{Re}(s) > 1 - \varepsilon_0$全体の無零点性には届きません。
:::

<a id="fig-31-01"></a>
::: figure fig-31-01 対話型図解 31.1：無条件の誤差オーダーとリーマン予想（RH）誤差オーダーの比較
1. 比較上限$\log_{10} X \in [2, 18]$と表示対象（相対誤差$\lvert\psi(x) - x\rvert / x$と絶対誤差$\lvert\pi(x) - \operatorname{li}(x)\rvert$）を切り替え、無条件評価（古典・ヴィノグラードフ＝コロボフ型）とリーマン予想（RH）仮定下の漸近オーダーの乖離を比べよう（定数例$c = 0.30,\ c' = 0.30$および比例定数$1$を用いたオーダー比較であり、厳密に証明された実際の上界値ではない。また実測点の重ね描きは$x \le 10^6$に限られる）。
2. <!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->の$\Theta = \sup_\rho \operatorname{Re}(\rho)$に対する仮定上界$\Theta_0 \in [0.50, 0.95]$（条件$\Theta \le \Theta_0$）を動かし、右パネルの無零点帯$\sigma > \Theta_0$と左パネルの<!--ref:zero-free-classical-wall#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref-->の$x^{\Theta_0}$型誤差オーダーが連動する様子、および固定幅$\operatorname{Re}(s) > 1 - \varepsilon_0$の無零点領域なしには$x^{\Theta_0}$型評価へ降りられないことを視覚的に確かめよう。
:::

では、この壁を越えてリーマン予想へ挑むため、本書はこの先どのような展開を辿るのだろうか。続く第IV部〜第IX部の見取り図を予告しておこう：

- **第IV部（<!--ch:polynomial-rings..stepanov-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）：有限体と曲線上のリーマン予想**
  多項式環と有限体$\mathbb{F}_q$・フロベニウス写像を築き（<!--ch:polynomial-rings..frobenius-function-field-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->）、奇標数の$\mathbb{F}_q$上で任意次数$d \ge 1$の無平方多項式$f$が定める$y^2 = f(x)$の滑らかな射影モデル$C$を扱う。$C$の性質と種数$g$にはプーネン[`[Poo06]`](../references/bibliography.md#bib-poo06) §2.8.1（<!--ch:curve-models-zeta-->[第36章](./ch36-curves-and-closed-points.md)<!--/ch-->）、合同ゼータ関数の有理性・関数等式にはハンセン[`[Han96]`](../references/bibliography.md#bib-han96) 定理2.4（<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->）を証明せずに用いる。そこからハッセ微分と**ステパノフ法**に拡大体$\mathbb{F}_{q^n}$での増幅を組み合わせ、点個数評価$\lvert N_n - (q^n + 1)\rvert \le 2g q^{n/2}$を証明する（<!--ch:hasse-derivatives..stepanov-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）。
- **第V部（<!--ch:landau-positivity..quadratic-twist-reduction-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）：片側帰着とディリクレ$L$関数**
  ランダウの正値性定理と素数誤差の振動（<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->）、および$\zeta(s)$に対する重み$(x/n - 1)_+$の残差$G(x)$と任意に大きな$Y$の長い窓$[Y, Y^{3/2}]$での片側帰着（<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->、[`[Rub26]`](../references/bibliography.md#bib-rub26)）を整える。続いてディリクレ指標の導手と周期、$L(s, \chi)$の解析接続、算術級数定理、ガウス和と原始指標の関数等式を確立し（<!--ch:dirichlet-characters..twisted-theta-functional-eq-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)〜[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->）、短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)に沿って合同類$n \equiv 1 \pmod q$と因子$1 - \chi_{-d}(n)$でねじった実重み残差$R_q(x)$の十分大きな全実数$x$での片側上界へディリクレ$L$関数の一般化リーマン予想（GRH）とRHを帰着する（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）。
- **第VI部（<!--ch:number-fields..hecke-l-functions-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->）：数体・CM体とヘッケ$L$関数**
  代数体の素イデアル分解、CM体と不活性素数、デデキントゼータ関数とヘッケ$L$関数を導入し、後の格子や可除性・$L$値評価の基盤を整える。
- **第VII部（<!--ch:lattice-poisson-theta..mass-inner-product-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）：格子テータ級数と二つの保型形式**
  2平方和を出発点に<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->・<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->のポアソン和とテータ反転を多変数化して格子テータ級数の反転を導き、座標から$E_8$格子の最短ベクトル$240$本を数え（<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->）、モジュラー群の基本領域と零点を数える公式からモジュラー形式の有限次元性を証明して（<!--ch:valence-formula-eisenstein-->[第60章](./ch60-valence-formula-and-eisenstein-series.md)<!--/ch-->）、アイゼンシュタイン級数で$E_8$格子の点数を決定しポアンカレ級数との内積で尖点形式のフーリエ係数を取り出す（<!--ch:lattice-theta-poincare-->[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->）。続いてCM体上のエルミート格子（<!--ch:hermitian-lattices..hermitian-class-finiteness-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第63章](./ch63-hermitian-reduction-and-class-finiteness.md)<!--/ch-->）と総定値ユニタリ群上の有限次元代数的保型形式（<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）を組み立てる。
- **第VIII部（<!--ch:cm-theta-behrend..long-window-comparison-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->）：連鎖テータリフトと主要不等式**
  2026年11月公開の**レヴェント・アルポゲ**（Levent Alpöge）による原版（[`[Alp26]`](../references/bibliography.md#bib-alp26)）に対し、その構想を圧縮した短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)を主経路として辿る。CM正規形とテータ関数の原点微分・ベーレントの球面配置（<!--ch:cm-theta-behrend..admissible-data-scales-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）に続き、二本のテータリフト鎖とシーソー恒等式（<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->）、二次モーメントを用いて平行移動した像から多数の一次独立なベクトルを選び出す定理B（<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->）、グラム行列式の解析的上界である定理A（<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->）、エルミート空間の二重化・ラリス内積公式と算術的下界である定理C（<!--ch:doubling-rallis..arithmetic-lower-bound-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->）へ進む。補助データの存在や保型モーメント評価、ラリス内積公式、高さ評価には[`[Ser26]`](../references/bibliography.md#bib-ser26)などの結果を用い、定理B・定理A・定理Cから主要不等式$(\star)$と$R_q(x)$の評価を経てディリクレGRH・RHを導く部分を本書で証明したのち（<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）、原版ゼータ解説[`[Rub26]`](../references/bibliography.md#bib-rub26)の主要不等式$(M)$・長い窓の経路と比較する（<!--ch:long-window-comparison-->[第83章](./ch83-long-window-comparison.md)<!--/ch-->）。
- **第IX部（<!--ch:lean-verification..least-nonresidue-primality-->[第84章](./ch84-lean-formal-verification.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->と<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）：形式検証とリーマン予想のその先**
  原版に対する公式Lean 4カーネル検証や原版・短縮版それぞれの命題定義監査と独立チェッカー検証を、人間による数学的解読や学術誌の査読・ミレニアム懸賞の正式認定と混同せず段階ごとに整理する（<!--ch:lean-verification..verification-stages-->[第84章](./ch84-lean-formal-verification.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->、[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26), [`[Sut26]`](../references/bibliography.md#bib-sut26), [`[CMI26]`](../references/bibliography.md#bib-cmi26)）。そのうえで<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で到達したディリクレGRHとRHから、算術級数や2次体における素数分布の平方根誤差評価がどう従うかと、ルジャンドル予想など短区間問題になお残る壁を確かめる（<!--ch:unconditional-consequences..abelian-dedekind-short-intervals-->[第87章](./ch87-consequences-for-primes.md)〜[第88章](./ch88-abelian-fields-and-short-interval-primes.md)<!--/ch-->）。さらに導手に一様な指標和評価から最小平方非剰余や素数判定の小さな証人へと展開し（<!--ch:least-nonresidue-primality-->[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->）、<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->でその先の未解決の山脈を見渡す。

---

<a id="sec-31-3"></a>
## §31.3 演習問題

---

<a id="col-31-01"></a>
