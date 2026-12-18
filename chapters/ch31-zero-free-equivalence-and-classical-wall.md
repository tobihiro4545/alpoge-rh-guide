# 第<!--chnum:zero-free-classical-wall-->31<!--/chnum-->章 無零点半平面と素数誤差の同値性——フォン・コッホの定理と「古典的手法の壁」

前章<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->では、一切の未証明仮定を用いずに無条件の誤差項付き素数定理$\psi(x) = x + O\bigl(x\exp(-c_1\sqrt{\log x})\bigr)$（<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->）を確立し、<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->で立てた第$1$の問い「比$\pi(x)/\operatorname{Li}(x)$が$1$に近づくこと」に決着をつけた。しかし第$2$の問い「差$\pi(x) - \operatorname{Li}(x)$が平方根規模$O(\sqrt{x}\log x)$に収まるか」に対しては、どのべき乗減衰$x^{-\delta}$（$\delta > 0$）よりも遅い無条件評価から先へ進む道がまだ開けていない。

ここで、**無条件の結果**と**仮定のもとで成り立つ双方向の主張**を厳密に区別して整理する必要がある。本章§31.1で証明する「非自明零点の実部の上限$\Theta \le \Theta_0$とべき乗誤差$O(x^{\Theta_0}(\log x)^2)$の同値性そのもの」（<!--ref:zero-free-classical-wall#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref-->）は、前章の素数定理と同じく一切の仮定を置かない無条件の定理である。これに対し、その中身をなす**順方向**「もし$\Theta \le \Theta_0$（とくにリーマン予想$\Theta_0 = \frac{1}{2}$）が成り立つなら誤差評価が従う」と、**逆方向**「もし誤差評価が成り立つなら無零点半平面$\operatorname{Re}(s) > \Theta_0$が従う」はいずれも条件付きの含意であり、同値性を証明した時点ではまだどちらの仮定の成立も証明されていない。そこで続く§31.2では、前章の局所不等式法がなぜ幅$o(1)$の壁で止まるのかを見極め、本当に$\Theta = \frac{1}{2}$を示すために第VI部（有限体）以降でどんな新しい舞台へ踏み出すのかを見渡そう。

---

<a id="sec-31-1"></a>
## §31.1 無零点半平面$\Theta \le \Theta_0$と素数誤差の同値性（フォン・コッホの定理）

::: prereq
### 打ち切り明示公式と零点密度 | <!--ref:perron-distributions#thm-26-3|第{n}章 §{n}.3 定理 {n}.3-->[第26章 §26.3 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->・<!--ref:pnt#thm-30-2|第{n}章 §{n}.3 定理 {n}.2-->[第30章 §30.3 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->
半整数点での打ち切り明示公式と$\sum_{\lvert\gamma\rvert \le T}\frac{1}{\lvert\rho\rvert} \ll (\log T)^2$。
### 素数計数関数間の相互変換 | <!--ref:prime-map#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->・<!--ref:prime-map#thm-3-1|定理 {n}.1-->[定理 3.1](./ch03-chebyshev-and-prime-error.md#thm-3-1)<!--/ref-->
$0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x$および$\vartheta(x) = \pi(x)\log x - \int_2^x \frac{\pi(t)}{t}\,dt$。
### パラメータ付き広義積分の正則性・一致の定理・$(s - 1)\zeta(s)$の正則延長 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-4|§{n}.3 定理 {n}.4-->[§8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|§{n}.4 定理 {n}.5-->[§8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->
誤差上界を用いて、主項に由来する$s = 1$の極を除いた$-\frac{\zeta'(s)}{\zeta(s)} - \frac{1}{s - 1}$の積分表示を$\operatorname{Re}(s) > 1$から境界を左へ広げた半平面$\operatorname{Re}(s) > \Theta_0$へ正則延長し、$g(s) = (s - 1)\zeta(s)$に対する正則版一致の定理から無零点性を導くための武器。
### リーマン予想と実部の上限$\Theta$ | <!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->
非自明零点の実部の上限$\Theta := \sup\{\operatorname{Re}(\rho) : \rho \in Z_\xi\} \in [\frac{1}{2}, 1]$の定義と、RHが$\Theta = \frac{1}{2}$と同値であること。
:::

<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->で私たちが無条件に手に入れた**誤差上界の規模**$x\exp(-c\sqrt{\log x})$は、誤差$\lvert\psi(x) - x\rvert$そのものの真の大きさではなく上からの評価に過ぎないものの、どんな$x^\alpha$（$\alpha < 1$）と比べても漸近的にはるかに大きい（実際、任意の固定した$\delta > 0$に対して比$x^\delta\exp(-c\sqrt{\log x}) = \exp(\delta\log x - c\sqrt{\log x}) \xrightarrow{x \to \infty} \infty$となるため、どんなべき減衰$x^{-\delta}$にも漸近的には及ばない）。では、もし**リーマン予想**（RH）が真であったならば、素数分布の誤差上界はどこまで劇的に縮むのだろうか。そして逆に、平方根型の誤差評価の成立はリーマン予想そのものと厳密に同値なのだろうか。

1901年にスウェーデンの数学者**ヘルゲ・フォン・コッホ**（Helge von Koch）がRHのもとでの誤差評価を示した結果（[`[Koc1901]`](../references/bibliography.md#bib-koc1901)）を、<!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->で定めた非自明零点の実部の上限$\Theta := \sup\{\operatorname{Re}(\rho) : \rho \in Z_\xi\} \in [\frac{1}{2}, 1]$に対する任意の仮定上界$\Theta_0 \in [\frac{1}{2}, 1)$の同値命題へと現代的に定式化したのが次の定理である。順方向では<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (1)の打ち切り明示公式が、逆方向では<!--ref:zeta-wall#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref-->で求めた主項引き算済みの積分表示$-\frac{\zeta'(s)}{\zeta(s)} - \frac{s}{s - 1} = s\int_1^\infty \frac{\psi(t) - t}{t^{s + 1}}\,dt$の解析接続が主役となる。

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

以上で無零点条件(Z)から素数誤差評価($\mathrm{E}_\psi$)が従い、($\mathrm{E}_\psi$)と($\mathrm{E}_\pi$)が互いに移り合うことまで確定したので、残るは逆に実軸上の誤差評価($\mathrm{E}_\psi$)だけから複素半平面$\operatorname{Re}(s) > \Theta_0$内の零点をすべて排除できるかという問いである。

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

いま証明した逆向き（$(\mathrm{E}_\psi) \implies (\mathrm{Z})$）の仕組みを、具体的な数値$\Theta_0 = \frac{3}{4}$で、($\mathrm{E}_\psi$)の$(\log t)^2$付き評価よりあえて強い仮定$\lvert\psi(t) - t\rvert \le C t^{3/4}$（$t \ge 1$）を置いて短く手で確かめておこう。この仮定のもとでは$\varepsilon > 0$を介さず直接、$\operatorname{Re}(s) = \sigma > \frac{3}{4}$に対して被積分関数が$\bigl\lvert\frac{\psi(t) - t}{t^{s + 1}}\bigr\rvert \le C t^{-(\sigma - 3/4) - 1}$で抑えられ、$\int_1^\infty t^{-(\sigma - 3/4) - 1}\,dt = \frac{1}{\sigma - 3/4} < \infty$となるから、$G(s)$は右半平面$\operatorname{Re}(s) > \frac{3}{4}$全体へ正則に延びる（逆に$\frac{3}{4} \pm 2i$の零点対に相当する波を入れた模型関数では、積分の有理型延長に直線$\sigma = \frac{3}{4}$全体ではなく$2$点$s = \frac{3}{4} \pm 2i$で極が現れ、それより左への正則延長が破綻することを<!--ex:zero-free-classical-wall#exr-31-3|問題 {n}.3-->[問題 31.3](../exercises/ex31.md#exr-31-3)<!--/ex-->で直接検算できる）。さらに<!--ref:argument-products#sec-10-1|第{n}章 §{n}.1-->[第10章 §10.1](./ch10-argument-principle-and-rouche.md#sec-10-1)<!--/ref-->の局所分解の視点で見れば、$g(s) = (s - 1)\zeta(s)$が$\rho$に位数$m \ge 1$の零点を持つとき——たとえば$m = 2$で$(s - \rho)^2$の因子を持つとき——微分した$g'(s)$の$\rho$における零点位数は必ず$1$つ下がって$m - 1$（$1$位）になる一方、$\rho$で正則な$G(s)$を掛けた$G(s)g(s)$の零点位数は少なくとも$m$（$2$位以上）のままである。異なる位数の項を足した$g'(s) + G(s)g(s)$は決して恒等的に$0$になれないから、$G(s)$の正則性だけで$\operatorname{Re}(\rho) > \frac{3}{4}$の零点がすべて排除されるのである。

こうして$\Theta_0 = \frac{1}{2}$の場合をとれば、<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->冒頭の第$2$の問い「$\pi(x) - \operatorname{Li}(x) = O(\sqrt{x}\log x)$が成り立つか」は「すべての非自明零点が臨界線$\operatorname{Re}(s) = \frac{1}{2}$上に並ぶ」というリーマン予想と完全に同じ命題であることが無条件に確定した。もっとも、同値性が確立しただけではまだ$\Theta = \frac{1}{2}$も$\Theta < 1$も証明されていない。なぜ前章の道具では一歩も踏み込めないのかを次に解剖しよう。

---

<a id="sec-31-2"></a>
## §31.2 「古典的手法の壁」の構造解析と以降の部への見取り図

::: prereq
### 無零点半平面とべき乗誤差の両向き同値性 | <!--ref:zero-free-classical-wall#thm-31-1|§{n}.1 定理 {n}.1-->[§31.1 定理 31.1](#thm-31-1)<!--/ref-->
$0 < \varepsilon_0 \le \frac{1}{2}$（$\Theta_0 = 1 - \varepsilon_0$）に対し、無零点半平面$\operatorname{Re}(s) > 1 - \varepsilon_0$と同値なのは$\psi(x) = x + O_{\varepsilon_0}\!\left(x^{1 - \varepsilon_0}(\log x)^2\right)$および$\pi(x) = \operatorname{li}(x) + O_{\varepsilon_0}\!\left(x^{1 - \varepsilon_0}\log x\right)$であり、ある正の幅の無零点半平面の存在はあるべき乗改善$O(x^{1 - \delta})$（$\delta > 0$）の存在と同値であること。
### 非負三角多項式と対数微分不等式 | <!--ref:pnt#lem-30-1|第{n}章 §{n}.1 補題 {n}.1-->[第30章 §30.1 補題 30.1](./ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref-->
$3 + 4\cos\theta + \cos 2\theta \ge 0$と$\sigma > 1$における$\Lambda(n) \ge 0$から導かれる$-\frac{\zeta'}{\zeta}$の実部線形結合の非負性。
### 古典的無零点領域 | <!--ref:pnt#thm-30-1|第{n}章 §{n}.2 定理 {n}.1-->[第30章 §30.2 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->
非負三角多項式と部分分数展開の評価から得られる、高さとともに幅が縮む無零点領域$\beta < 1 - \frac{c_0}{\log(\lvert\gamma\rvert + 2)}$。
:::

<!--ref:zero-free-classical-wall#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref-->で$\Theta_0 = 1 - \varepsilon_0$（$0 < \varepsilon_0 \le \frac{1}{2}$）とおけば、固定幅の無零点半平面$\operatorname{Re}(s) > 1 - \varepsilon_0$（とくにRHでは$\varepsilon_0 = \frac{1}{2}$、$\Theta_0 = \frac{1}{2}$）と同値なのは$\psi(x)$で$O_{\varepsilon_0}\!\left(x^{1 - \varepsilon_0}(\log x)^2\right)$、$\pi(x)$で$O_{\varepsilon_0}\!\left(x^{1 - \varepsilon_0}\log x\right)$の誤差評価である。対数因子を除いた純べきの形では$0 < \delta < \varepsilon_0$へと少し幅を失えば$O_{\varepsilon_0, \delta}(x^{1 - \delta})$がいえるにとどまるが、「ある正の固定幅$\varepsilon_0 > 0$の無零点半平面が存在すること」と「ある$\delta > 0$のべき乗改善$O(x^{1 - \delta})$が成り立つこと」は完全に同値になる。ところが<!--ref:pnt#lem-30-1|第{n}章 補題 {n}.1-->[第30章 補題 30.1](./ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref-->と<!--ref:pnt#thm-30-1|定理 {n}.1-->[定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->で得た無零点領域の幅は$\frac{c_0}{\log(\lvert\gamma\rvert + 2)}$であり、$\lvert\gamma\rvert \to \infty$で$0$へ縮んでしまう。ここで第V部を締めくくるにあたり、**非負三角多項式を固定した<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->の見積りにおいてどの項が固定幅への前進を阻んだのか**を数式の形から直視しておこう（ここで確認するのは三角多項式を固定したこの評価式の限界であり、古典的方法全般の不可能性を主張するものではない）。

1. **固定した非負三角多項式と局所不等式の限界**
   <!--ref:pnt#lem-30-1|第{n}章 補題 {n}.1-->[第30章 補題 30.1](./ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref-->で用いた三角恒等式$3 + 4\cos\theta + \cos 2\theta = 2(1 + \cos\theta)^2 \ge 0$自体は任意の実数$\theta$で成り立つが、それを$-\frac{\zeta'}{\zeta}$のディリクレ級数へ適用して対数微分不等式を導く段階は、絶対収束域$\sigma > 1$と非負係数$\Lambda(n) \ge 0$を前提としている。より一般の固定した非負三角多項式$P(\theta) = \sum_{k=0}^d c_k \cos(k\theta) \ge 0$（$d \ge 1$、$c_0 > 0$、$c_k \ge 0$）を使っても、$\int_0^{2\pi} P(\theta)(1 - \cos\theta)\,d\theta \ge 0$より必ず$c_0 > \frac{1}{2}c_1$が強制される（<!--ex:zero-free-classical-wall#exr-31-2|問題 {n}.2-->[問題 31.2](../exercises/ex31.md#exr-31-2)<!--/ex--> (1)）。
   その結果、<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (2)のように極$s = 1$と対象零点$\rho = \beta + i\gamma$の1項だけを残しガンマ因子等の寄与をまとめた不等式$\frac{c_0}{\sigma - 1} - \frac{c_1}{\sigma - \beta} + C_P\log(\lvert\gamma\rvert + 2) \ge 0$（$1 < \sigma \le 2$、$C_P > 0$固定）では、高さとともに増大する背景項$C_P\log(\lvert\gamma\rvert + 2)$が支障となって、導ける幅は高々$1 - \beta \ge \frac{\text{定数}}{\log(\lvert\gamma\rvert + 2)}$型に限られる（$\sigma$に関する幅の最適化は<!--ex:zero-free-classical-wall#exr-31-2|問題 {n}.2-->[問題 31.2](../exercises/ex31.md#exr-31-2)<!--/ex--> (2)）。実際、任意の$0 < \varepsilon_0 < 1$に対して帯領域$\operatorname{Re}(s) > 1 - \varepsilon_0$の内側の仮想点$\beta := 1 - \frac{\varepsilon_0}{2}$をとると、すべての$1 < \sigma \le 2$で$\sigma - \beta > 1 - \beta = \frac{\varepsilon_0}{2}$ゆえ対象零点の項は$\frac{c_1}{\sigma - \beta} \le \frac{2c_1}{\varepsilon_0}$と有界にとどまる。したがって十分大きい$\lvert\gamma\rvert$では背景項$C_P\log(\lvert\gamma\rvert + 2)$だけで$\frac{c_1}{\sigma - \beta}$を上回り、すべての$1 < \sigma \le 2$で元の不等式が成り立ってしまうため、**この不等式単独では帯の内側のこの仮想点さえ排除できず、固定幅$\operatorname{Re}(s) > 1 - \varepsilon_0$全体の無零点性を導けない**のである。
2. **ヴィノグラードフ＝コロボフ型評価（大きな$\lvert t\rvert$）と幅$o(1)$の壁**
   歴史的には、1958年の**イヴァン・ヴィノグラードフ**（Ivan Vinogradov）と**ニコライ・コロボフ**（Nikolai Korobov）による指数和評価を端緒とする改良系統から、現在では**ヴィノグラードフ＝コロボフ型**と呼ばれる評価として、十分に大きな$\lvert t\rvert$に対する無零点領域$\sigma \ge 1 - c(\log\lvert t\rvert)^{-2/3}(\log\log\lvert t\rvert)^{-1/3}$と、それに伴う素数定理の誤差上界$O\bigl(x\exp(-c'(\log x)^{3/5}(\log\log x)^{-1/5})\bigr)$が確立されている（標準解説として[`[Tit86]`](../references/bibliography.md#bib-tit86), [`[IK04]`](../references/bibliography.md#bib-ik04), [`[MV06]`](../references/bibliography.md#bib-mv06)を、またヴィノグラードフ＝コロボフ型無零点領域の現代的な定量化については[`[MTY24]`](../references/bibliography.md#bib-mty24)を参照）。しかしこの型の評価においても、$\lvert t\rvert \to \infty$とともに無零点領域の幅$(\log\lvert t\rvert)^{-2/3}(\log\log\lvert t\rvert)^{-1/3}$は$0$へ縮んでいくため、**この評価単独ではどの固定幅$\varepsilon_0 > 0$に対しても帯領域$\operatorname{Re}(s) > 1 - \varepsilon_0$全体の無零点性は導けない**という「幅$o(1)$の壁」が残る<!--mn:mn-31-1-->。

::: margin mn-31-1 | なぜ$s = 1$の極のそばから離れられないのか | 幅$o(1)$の壁
ディリクレ級数$-\zeta'(s)/\zeta(s) = \sum_{n=2}^\infty \Lambda(n)n^{-s}$の絶対収束と$\Lambda(n) \ge 0$の正値性が直接使えるのは開半平面$\operatorname{Re}(s) > 1$の内部に限られ、$\operatorname{Re}(s) \le 1$では級数は絶対収束しません。<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->の局所不等式法は$\sigma > 1$から$s = 1$の極の近傍に迫って対象零点の項$-\frac{c_1}{\sigma - \beta}$を押し返す仕組みであるため、この不等式単独では$\lvert\gamma\rvert \to \infty$で固定幅$\operatorname{Re}(s) > 1 - \varepsilon_0$全体の無零点性には届きません。
:::

<a id="fig-31-01"></a>
::: figure fig-31-01 対話型図解 31.1：無条件の誤差オーダーとリーマン予想（RH）誤差オーダーの比較
1. 比較上限$\log_{10} X \in [2, 18]$と表示対象（相対誤差$\lvert\psi(x) - x\rvert / x$と絶対誤差$\lvert\pi(x) - \operatorname{li}(x)\rvert$）を切り替え、無条件評価（古典・ヴィノグラードフ＝コロボフ型）とリーマン予想（RH）仮定下の漸近オーダーの乖離を比べよう（定数例$c = 0.30,\ c' = 0.30$および比例定数$1$を用いたオーダー比較であり、厳密に証明された実際の上界値ではない。また実測点の重ね描きは$x \le 10^6$に限られる）。
2. <!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->の$\Theta = \sup_\rho \operatorname{Re}(\rho)$に対する仮定上界$\Theta_0 \in [0.50, 0.95]$（条件$\Theta \le \Theta_0$）を動かし、右パネルの無零点帯$\sigma > \Theta_0$と左パネルの<!--ref:zero-free-classical-wall#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref-->の誤差オーダー（相対誤差では$x^{\Theta_0 - 1}(\log x)^2$、絶対誤差では$x^{\Theta_0}\log x$）が連動する様子、およびある正の固定幅$\varepsilon_0 \in (0, \frac{1}{2}]$の無零点半平面$\operatorname{Re}(s) > 1 - \varepsilon_0$なしにはいかなるべき乗改善$O(x^{1 - \delta})$（$\delta > 0$）の水準へも降りられないことを視覚的に確かめよう。
:::

では、この壁を越えてリーマン予想へ挑むため、本書は続く第VI部〜第XVII部でどのような役割分担によって一つずつ障害を取り除いていくのか。これからの道筋を見渡しておこう：

- **第VI部（<!--ch:polynomial-rings..frobenius-function-field-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->）・第VII部（<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）：平行世界で平方根誤差を自分の手で証明し、整数環との違いを見抜く**
  いきなり整数上の深い道具へ飛び込む前に、まず一意分解が成り立つ多項式環$\mathbb{F}_q[T]$で既約多項式を数え直してゼータの辞書を築く（第VI部）。続いて奇標数の$\mathbb{F}_q$上で任意次数$d \ge 1$の無平方多項式$f$が定める二重被覆曲線$y^2 = f(x)$の滑らかな射影モデル$C$（性質と種数$g$はプーネン[`[Poo06]`](../references/bibliography.md#bib-poo06) §2.8.1を引用、<!--ch:curve-models-zeta-->[第36章](./ch36-curves-and-closed-points.md)<!--/ch-->）と合同ゼータ関数（有理性・関数等式はハンセン[`[Han96]`](../references/bibliography.md#bib-han96) 定理2.4を仮定と出所を明示して引用、<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->）を舞台に、標数$p$のハッセ微分と高い重複度を持つ補助多項式による**ステパノフ法**および拡大体$\mathbb{F}_{q^n}$での増幅から、曲線版リーマン予想と平方根誤差$\lvert N_n - (q^n + 1)\rvert \le 2g q^{n/2}$を完全に証明する（<!--ch:hasse-derivatives..stepanov-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）。その最終章で、この多項式補助法がなぜ整数環$\mathbb{Z}$ではそのまま動かないのかを見極める。
- **第VIII部（<!--ch:landau-positivity..primes-in-progressions-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）・第IX部（<!--ch:gauss-sums-functional-eq..quadratic-twist-reduction-->[第48章](./ch48-gauss-sums-and-functional-equation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）：局所正値性の壁を越えるために、目標を「二次ひねりの片側上界」へ移す**
  上で確かめた通り、非負三角多項式を固定して対象零点$1$項と背景項$C_P\log(\lvert\gamma\rvert + 2)$を比較する見積りでは固定幅$\operatorname{Re}(s) > 1 - \varepsilon_0$の無零点帯に届かない。そこでまずランダウの正値性定理により両側の誤差ではなく片側の上界だけで零点の実部を抑えられることを示し（<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->）、あわせて第XVI部の比較経路となる長い窓$[Y, Y^{3/2}]$上の平滑化残差による$\zeta(s)$単独の片側帰着（<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->、[`[Rub26]`](../references/bibliography.md#bib-rub26)；主経路とは区別される）を見たのち、主経路の土台としてディリクレ指標・$L$関数の基礎（<!--ch:dirichlet-characters..primes-in-progressions-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）を築く（第VIII部）。さらにガウス和と指標付きテータ反転（<!--ch:gauss-sums-functional-eq..dirichlet-grh-->[第48章](./ch48-gauss-sums-and-functional-equation.md)〜[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）を経て、主経路の短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)に沿い、補助法$q_0$の合同類$n \equiv 1 \pmod{q_0}$と因子$1 - \chi_{-d}(n)$でねじった実重み残差$R_{q_0}(x)$の片側上界へとディリクレGRHおよびRHを帰着する（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->、第IX部）。
- **第X部（<!--ch:number-fields..hecke-l-functions-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->）・第XI部（<!--ch:lattice-poisson-theta..lattice-theta-poincare-->[第58章](./ch58-lattice-poisson-and-theta-series.md)〜[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->）・第XII部（<!--ch:hermitian-lattices..mass-inner-product-theta-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）：補助多項式に代わる整数の「入れ物」として、CM体・格子テータ級数・代数的保型形式を作る**
  二次体やCM体のような相対二次拡大において、基礎体の素イデアルが分岐する場合を除き分解と不活性（CM拡大では相対分解と相対不活性）に分かれる法則を定め、デデキントゼータ関数とヘッケ$L$関数を準備する（第X部）。続いて第XI部では、<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->・<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->のポアソン和とテータ反転を多次元格子へ広げて$E_8$格子の最短ベクトル$240$本を数え（<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->）、モジュラー群の基本領域（<!--ref:modular-forms-theta#sec-59-1|第{n}章 §{n}.1-->[第59章 §59.1](./ch59-lattice-theta-and-modular-forms.md#sec-59-1)<!--/ref-->）と零点の位数公式に基づく有限次元性（<!--ref:valence-formula-eisenstein#sec-60-2|第{n}章 §{n}.2-->[第60章 §60.2](./ch60-valence-formula-and-eisenstein-series.md#sec-60-2)<!--/ref-->）からアイゼンシュタイン級数による$E_8$の点数公式（<!--ref:valence-formula-eisenstein#thm-60-3|定理 {n}.3-->[定理 60.3](./ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->）を確定し、ポアンカレ級数とのピーターソン内積によるフーリエ係数抽出（<!--ref:lattice-theta-poincare#sec-61-4|第{n}章 §{n}.4-->[第61章 §61.4](./ch61-lattice-theta-and-poincare-series.md#sec-61-4)<!--/ref-->）を確立する。これを第XII部でCM体上のエルミート格子と総定値ユニタリ群上の有限次元代数的保型形式へと拡張する。
- **第XIII部（<!--ch:cm-theta-behrend..admissible-data-scales-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）・第XIV部（<!--ch:theta-kernels-seesaw..gram-upper-bound-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->）・第XV部（<!--ch:doubling-rallis..grh-rh-completion-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）：不活性可除性と連鎖テータリフトの幾何体積からディリクレGRHとRHへ**
  2026年11月公開の**レヴェント・アルポゲ**（Levent Alpöge）による原版（[`[Alp26]`](../references/bibliography.md#bib-alp26)）を短縮・再構成した[`[Ser26]`](../references/bibliography.md#bib-ser26)を主経路とし、まずCMテータ級数の原点微分が持つ不活性素数可除性とベーレントの球面による衝突抑制・二尺度許容データを設計する（第XIII部）。次に二本のテータリフト鎖とシーソー恒等式、二次モーメント評価から、十分な本数の一次独立ベクトルを抽出する定理Bとグラム行列式の解析的上界である定理Aを導く（第XIV部）。さらにエルミート空間の二重化・ラリス内積公式と数体の積公式から算術的下界である定理Cを得て、補助データの存在や保型モーメント・ラリス内積・高さ評価には[`[Ser26]`](../references/bibliography.md#bib-ser26)等の結果を用いながら定理A・B・Cを結合し、主要不等式$(\star)$と二尺度補間によってディリクレGRHとRHを完結させる（第XV部）。
- **第XVI部（<!--ch:original-main-inequality-cells..verification-stages-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->）・第XVII部（<!--ch:unconditional-consequences..least-nonresidue-primality-->[第87章](./ch87-consequences-for-primes.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->と<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）：原版との比較、形式検証の監査、そして素数の問いへ帰る**
  原版解説[`[Rub26]`](../references/bibliography.md#bib-rub26)の主要不等式$(M)$や長い窓経路と短縮版を比較したうえで、Lean 4形式証明の定義監査と独立チェッカーによる機械検証の報告を、人間による数学的解読・学術誌査読・CMIの公式認定と厳密に区別して点検する（第XVI部、[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26), [`[Sut26]`](../references/bibliography.md#bib-sut26), [`[CMI26]`](../references/bibliography.md#bib-cmi26)）。最後に第XVII部で素数そのものの問いに立ち返り、確立した平方根誤差から算術級数や2次体の素数分布、なお残る短区間とルジャンドル予想の壁、最小平方非剰余と素数判定の証人、そしてその先の未解決の山脈までを見渡す。

いきなり整数の大掛かりな保型形式の装置へ踏み込む前に、まずは素因数分解とよく似た割り算の法則を持つ有限体上の多項式の世界で、実際に「すべての零点が一直線上に並び、平方根誤差が出る」瞬間を自分の手で証明してみたい。次の第VI部の入口となる<!--ch:polynomial-rings-->[第32章](./ch32-ideals-and-polynomial-rings.md)<!--/ch-->から、有限体と多項式環の旅を始めよう。

---

<a id="sec-31-3"></a>
## §31.3 演習問題

---

<a id="col-31-01"></a>
::: info 章末余白コラム：なぜ$x/\log x$やルジャンドルの式では平方根誤差が見えないのか――発散する漸近級数の手計算
<!--ref:zero-free-classical-wall#thm-31-1|定理 {n}.1-->[定理 31.1](#thm-31-1)<!--/ref-->では、主項を初等式$\frac{x}{\log x}$ではなく積分$\operatorname{Li}(x) = \int_2^x \frac{dt}{\log t}$（または$\operatorname{li}(x)$）に取ったとき、RH仮定下で初めて誤差が$O(\sqrt{x}\log x)$になった。もし主項に$\frac{x}{\log x}$やルジャンドルの経験式$\frac{x}{\log x - A}$（[`[Leg1798]`](../references/bibliography.md#bib-legendre)、ガウスの書簡[`[Gau1849]`](../references/bibliography.md#bib-gauss1849)）を使い続けたら何が起きるか、<!--ex:pnt#exr-30-1|第{n}章 問題 {n}.1-->[第30章 問題 30.1](../exercises/ex30.md#exr-30-1)<!--/ex-->の部分積分からあと$2$段だけ手で進めて見比べてみよう。

$\frac{d}{dt}\bigl((\log t)^{-k}\bigr) = -k\,t^{-1}(\log t)^{-k - 1}$ゆえ部分積分を$3$回繰り返すと、階乗が分子に現れて

$$
\operatorname{Li}(x)
= \frac{x}{\log x} + \frac{1!\,x}{(\log x)^2} + \frac{2!\,x}{(\log x)^3} + O\!\left(\frac{x}{(\log x)^4}\right)
$$

となる。一方、ルジャンドル型の分数を等比級数で展開すると

$$
\frac{x}{\log x - A}
= \frac{x}{\log x} + \frac{A\,x}{(\log x)^2} + \frac{A^2\,x}{(\log x)^3} + O\!\left(\frac{x}{(\log x)^4}\right)
$$

である。第$2$項を合わせるには$A = 1$を選ぶほかないが、$A = 1$と置いた瞬間に第$3$項の係数は$1^2 = 1$となって$\operatorname{Li}(x)$の$2! = 2$と食い違い、差$\operatorname{Li}(x) - \frac{x}{\log x - 1} \sim \frac{x}{(\log x)^3}$が残ってしまう。これは$\sqrt{x}\log x$より桁違いに大きく、零点の波を丸ごと覆い隠す。

では部分積分を無限回続けて級数$\sum_{k = 1}^\infty \frac{(k - 1)!\,x}{(\log x)^k}$を主項にすればよいかと言えば、任意の固定した$x > 1$で比は$\frac{k}{\log x} \xrightarrow{k \to \infty} \infty$と発散する。実際$\log x = 4$（$x = e^4 \approx 54.6$）で第$k$項の係数$a_k := \frac{(k - 1)!}{4^k}$を計算すると、$k = 1, 2, 3, 4$までは$\frac{1}{4},\ \frac{1}{16},\ \frac{1}{32},\ \frac{3}{128}$と縮むものの、$k = 5$で$\frac{24}{1024} = \frac{3}{128}$と底を打ち、$k = 6$では$\frac{15}{512}$へと跳ね上がって無限大へ発散してしまう。ここで例示した固定項数の打ち切りやその漸近展開をそのまま無限に足す方法では、初等分数式の有限和でも無限級数でも代用できず、積分$\operatorname{Li}(x)$そのものを据えて初めて、RH仮定下の平方根規模の零点スペクトルが姿を見せるのである。
:::
