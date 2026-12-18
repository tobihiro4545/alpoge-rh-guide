# 第<!--chnum:weil-explicit-formula-->25<!--/chnum-->章 零点回避路とヴェイユ型平滑化明示公式——素数と零点を結ぶ双対等式

<!--ch:mollifiers-smoothed-primes..distributions-weil-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)〜[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->で私たちは、コンパクト台窓関数$w \in C_c^\infty((0, \infty))$に対して素数階段の超関数導関数$T_\psi'$を当てた量$\langle T_\psi', w(\cdot/x)\rangle$が、直線$\operatorname{Re}(s) = c > 1$上の絶対収束ペロン積分で書けることまで突き止めた：

$$
\langle T_\psi', w(\cdot / x)\rangle
= \sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
= \frac{1}{2\pi i}\int_{(c)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)\,x^s\,ds.
$$

しかし、超関数の言葉でこの表示の意味を定式化しただけでは、右辺の直線の左側にある$s = 1$の極や非自明零点$\rho$の留数をまだ取り出せない。ここで<!--ch:infinite-products-->[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->で$\pi\cot(\pi z)$を積分したときとの違いに目を向けよう。$\pi\cot(\pi z)$では極が整数点$z = n$とあらかじめ分かっていたため、半整数を通る正方形路を迷わず取ることができた。ところが$-\frac{\zeta'(s)}{\zeta(s)}$の臨界帯$0 \le \operatorname{Re}(s) \le 1$には**位置が未知である非自明零点$\rho = \beta + i\gamma$が無限に並び、高さが上がるにつれて広い区間での平均間隔は詰まっていく**（一方、各単位区間$[T, T + 1]$内の重複度込み個数について定理が与える$O(\log T)$は上限であり、各区間ごとに単調に密になることまでは含意しない；<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->）。

したがって本章の問いはこう定まる。未知の非自明零点の隙間を縫って水平辺上で$-\frac{\zeta'(s)}{\zeta(s)}$を定量的に抑える高さ列$T_m$をどう構成し、積分路を左へ移動して折り返すことで、素数冪の和とゼータ零点のスペクトル和を結ぶ**ヴェイユ型平滑化明示公式**を絶対収束のままどう証明するか。

---

<a id="sec-25-1"></a>
## §25.1 零点を避ける高さ列$T_m$と水平線上の$\zeta'/\zeta$評価

::: prereq
### $\operatorname{Re}(s) > 1$における$\zeta'/\zeta$のディリクレ級数 | <!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
基準点$s_0 = 2 + iT_m$での$-\zeta'(s_0)/\zeta(s_0)$と、$\operatorname{Re}(s) \le -1$に対する右側$\operatorname{Re}(1 - s) \ge 2$での$-\zeta'(1 - s)/\zeta(1 - s)$を一様有界に抑える絶対収束表示。
### 非対称形関数等式と$\Gamma'/\Gamma$の評価 | <!--ref:functional-equation#thm-14-1|第{n}章 §{n}.1 定理 {n}.1-->[第14章 §14.1 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->・<!--ref:stirling-jensen#thm-15-1|第{n}章 §{n}.2 定理 {n}.1-->[第15章 §15.2 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->
$\zeta(s)$の関数等式と角領域における$\Gamma'(s)/\Gamma(s) = \operatorname{Log}s + O_\delta(\lvert s\rvert^{-1})$。
### 非自明零点の配置・部分分数展開・局所密度 | <!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#thm-17-2|§{n}.2 定理 {n}.2-->[§17.2 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->・<!--ref:zeros#thm-17-3|§{n}.4 定理 {n}.3-->[§17.4 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->
閉帯$0 \le \beta \le 1$と共役対称性、$\sum_\rho\lvert\rho\rvert^{-2} < \infty$と$\zeta'/\zeta$の部分分数展開、および単位高さ区間の零点個数上界$O(\log T)$。
:::

まず具体的な数字で鳩の巣原理の働き方を確かめよう。長さ$1$の区間$[m, m + 1]$の中に非自明零点の虚部$\gamma$が仮に高々$9$個しか入らなければ、両端点$m, m + 1$を加えて区間は高々$10$個の小区間に分かれるため、少なくとも$1$つは長さ$\frac{1}{10}$以上の無零点区間が残る。その中点を$T_m$に選べば、どの零点の虚部からも距離$\frac{1}{20}$以上離すことができる。一般の高さ$m$でも単位区間内の零点個数が$O(\log m)$個で抑えられるため、$\gamma$との距離が$\gg \frac{1}{\log m}$になる高さ$T_m$を必ず見つけられる。

一方、積分路を左半平面の奥へ移す場面では、関数等式に由来する因子$\cot\!\left(\frac{\pi s}{2}\right)$が自明零点$s = -2k$（$k \in \mathbb{N}$）に極を持つため、垂直境界を偶負整数ではなく**奇負整数$\operatorname{Re}(s) = -(2K + 1)$**にとることで極を正確に跨ぎ、辺上の一様評価を確保する。これを以下の補題にまとめよう。

<a id="lem-25-1"></a>
> **補題 25.1（零点を避ける水平高さ$T_m$の構成と矩形境界上の$\zeta'/\zeta$評価）**
> 1. **零点から離れた水平高さと臨界帯周辺の評価**
>    絶対定数$C_1, c_0 > 0$が存在し、すべての整数$m \ge 3$に対して区間$[m, m + 1]$の内部に高さ$T_m \in (m, m + 1)$が存在して次を満たす：
>    - すべての非自明零点$\rho = \beta + i\gamma$に対して$\lvert T_m - \gamma\rvert \ge \frac{c_0}{\log m}$。
>    - 水平線分$-1 \le \sigma \le 2$上のすべての点$s = \sigma \pm i T_m$で
>
>      $$
>      \left\lvert \frac{\zeta'(\sigma \pm i T_m)}{\zeta(\sigma \pm i T_m)}\right\rvert
>      \le C_1 (\log T_m)^2.
>      $$
>
> 2. **左半平面の安全な境界上の対数評価**
>    絶対定数$C_2 > 0$が存在し、任意の整数$K \in \mathbb{N}$に対する奇負整数直線$\operatorname{Re}(s) = -(2K + 1)$上全域、および任意の$m \ge 3$の水平線分$-(2K + 1) \le \sigma \le -1,\ t = \pm T_m$上で一様に
>
>    $$
>    \left\lvert \frac{\zeta'(s)}{\zeta(s)}\right\rvert
>    \le C_2 \log(\lvert s\rvert + 2)
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)より、任意の$t \ge 2$に対して区間$[t, t + 1]$内の重複度込みの非自明零点個数は高々$A \log(t + 2)$個（$A > 0$は絶対定数）である。$\zeta(\bar{s}) = \overline{\zeta(s)}$より零点は実軸対称であるため、$t = \pm T_m$の両方を同時に避けるには$T_m \in (m, m + 1)$で$\gamma \in [m, m + 1]$を避ければ十分である（$\gamma < 0$の零点とは距離$\ge m$だけ離れている）。区間$[m, m + 1]$にある異なる零点虚部（高々$\lfloor A\log(m + 2)\rfloor$個）に両端点を加えると、$[m, m + 1]$は高々$M_m := \lfloor A\log(m + 2)\rfloor + 1$個の小区間に分割される。よって鳩の巣原理により少なくとも1つは長さ$\frac{1}{M_m}$以上の無零点区間が存在し、その中点を$T_m$とおけば、すべての非自明零点$\rho = \beta + i\gamma$に対して$\lvert T_m - \gamma\rvert \ge \frac{1}{2M_m} \ge \frac{c_0}{\log m}$（$m \ge 3$）となる。

次に$-1 \le \sigma \le 2$と$s = \sigma + iT_m$（共役対称性より$t = -T_m$も同値）に対して、基準点$s_0 := 2 + iT_m$をとり<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3)第1式を$s$と$s_0$で引き算すると、定数$B$と$\frac{1}{\rho}$の項が打ち消し合い、

$$
\begin{aligned}
\frac{\zeta'(s)}{\zeta(s)} - \frac{\zeta'(s_0)}{\zeta(s_0)}
&= \left(\frac{1}{s_0 - 1} - \frac{1}{s - 1}\right) \\
&\quad + \frac{1}{2}\left(\frac{\Gamma'(\frac{s_0}{2} + 1)}{\Gamma(\frac{s_0}{2} + 1)} - \frac{\Gamma'(\frac{s}{2} + 1)}{\Gamma(\frac{s}{2} + 1)}\right) \\
&\quad + \sum_{\rho} \left(\frac{1}{s - \rho} - \frac{1}{s_0 - \rho}\right)
\end{aligned}
$$

を得る（和は絶対収束列を項別に引き算しているため無条件収束する）。各項を順に評価しよう：
- 基準点の値は<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->より$\lvert\zeta'(2 + iT_m)/\zeta(2 + iT_m)\rvert \le \sum_{n=2}^\infty \Lambda(n)n^{-2} = O(1)$。また$\lvert s - 1\rvert \ge T_m \ge 3$ゆえ極項も$O(1)$。
- ガンマ対数微分項は$\operatorname{Re}(\frac{s}{2} + 1) \ge \frac{1}{2} > 0$ゆえ右半平面（$\lvert\arg z\rvert < \frac{\pi}{2}$）に収まり、<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3)より$O(\log T_m)$。
- 零点和を$\lvert T_m - \gamma\rvert \le 1$と$\lvert T_m - \gamma\rvert > 1$に分ける。<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)よりすべての非自明零点は$0 \le \beta \le 1$を満たすから、$\lvert s_0 - \rho\rvert \ge 2 - \beta \ge 1$である。近傍$\lvert T_m - \gamma\rvert \le 1$（すなわち$[T_m - 1, T_m] \cup [T_m, T_m + 1]$、ただし$T_m - 1 > 2$）内の零点は多くとも$2A\log(T_m + 2)$個しかなく、各々で$\lvert s - \rho\rvert \ge \lvert T_m - \gamma\rvert \ge \frac{c_0}{\log m} \gg (\log T_m)^{-1}$かつ$\lvert s_0 - \rho\rvert \ge 1$ゆえ、その寄与の和は$O\bigl((\log T_m)^2\bigr)$である。一方、遠方$\lvert T_m - \gamma\rvert > 1$では$\lvert s - s_0\rvert = 2 - \sigma \le 3$より

$$
\begin{aligned}
\left\lvert\frac{1}{s - \rho} - \frac{1}{s_0 - \rho}\right\rvert
&= \frac{\lvert s - s_0\rvert}{\lvert s - \rho\rvert\,\lvert s_0 - \rho\rvert} \\
&\le \frac{3}{(T_m - \gamma)^2}.
\end{aligned}
$$

ここで任意の実数$u \in \mathbb{R}$に対する単位区間$[u, u + 1]$内の重複度込み零点個数を一括で抑えておこう：$u \ge 2$では<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)より高々$A\log(\lvert u\rvert + 2)$個、$u \le -3$では$-(u + 1) \ge 2$ゆえ共役対称性$\rho \leftrightarrow \bar{\rho}$（<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)）により$[-(u + 1), -u]$へ折り返して高々$A\log(\lvert u\rvert + 2)$個、また低い範囲$-3 < u < 2$では$[u, u + 1] \subset [-3, 3]$であり、有界閉領域$[0, 1] \times [-3, 3]$内の$\xi$の零点総数は有限個（$N_0 < \infty$）ゆえ高々$\frac{N_0}{\log 2}\log(\lvert u\rvert + 2)$個である。よって絶対定数$A' := \max\bigl(A, \frac{N_0}{\log 2}\bigr)$をとれば、すべての$u \in \mathbb{R}$に対して$[u, u + 1]$内の零点個数は高々$A'\log(\lvert u\rvert + 2)$個である。各$k \in \mathbb{N}$に対し$k \le \lvert T_m - \gamma\rvert < k + 1$は2つの単位区間$[T_m + k, T_m + k + 1]$と$[T_m - k - 1, T_m - k]$に覆われるから、その中の零点個数は高々$2A'\log(T_m + k + 3) \ll \log T_m + \log(k + 1)$であり、

$$
\begin{aligned}
\sum_{\lvert T_m - \gamma\rvert > 1} \frac{3}{(T_m - \gamma)^2}
&\ll \sum_{k = 1}^{\infty} \frac{\log T_m + \log(k + 1)}{k^2} \\
&\ll \log T_m.
\end{aligned}
$$

すべて合算すれば$\lvert\zeta'(s)/\zeta(s)\rvert \le C_1(\log T_m)^2$が得られる。

**(2)** <!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->の関数等式$\zeta(s) = 2^s \pi^{s - 1}\sin(\frac{\pi s}{2})\Gamma(1 - s)\zeta(1 - s)$を正則・非零な共通領域上で対数微分（<!--ref:complex-powers#sec-6-1|第{n}章 §{n}.1-->[第6章 §6.1](./ch06-holomorphic-and-complex-powers.md#sec-6-1)<!--/ref-->の<!--ref:complex-powers#def-6-2|定義 {n}.2-->[定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->直後の積の微分法則と連鎖律により、両辺を微分して元の式で割る操作なので大域の対数を選ばない）すると、

$$
\begin{aligned}
\frac{\zeta'(s)}{\zeta(s)}
&= \log(2\pi) + \frac{\pi}{2}\cot\!\left(\frac{\pi s}{2}\right) \\
&\quad - \frac{\Gamma'(1 - s)}{\Gamma(1 - s)} - \frac{\zeta'(1 - s)}{\zeta(1 - s)}
\end{aligned}
$$

が成り立つ。$\operatorname{Re}(s) \le -1$では$\operatorname{Re}(1 - s) \ge 2$であるから、第4項は$\lvert\zeta'(1 - s)/\zeta(1 - s)\rvert \le -\frac{\zeta'(2)}{\zeta(2)} = O(1)$、第3項も$\lvert\arg(1 - s)\rvert < \frac{\pi}{2}$ゆえ<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3)より$O(\log(\lvert s\rvert + 2))$となる。

残る$\cot(\frac{\pi s}{2}) = i\frac{e^{i\pi s} + 1}{e^{i\pi s} - 1}$について：まず垂直線$s = -(2K + 1) + it$では$e^{i\pi s} = -e^{-\pi t}$ゆえ$\lvert\cot(\frac{\pi s}{2})\rvert = \lvert\tanh(\frac{\pi t}{2})\rvert \le 1$となる。また水平線$\operatorname{Im}(s) = \pm T_m$（$T_m \ge 3$）では$\lvert e^{i\pi s}\rvert = e^{\mp \pi T_m}$に対し$e^{\pi T_m} \ge e^{3\pi} > 10^4$ゆえ$\lvert\cot(\frac{\pi s}{2})\rvert \le \frac{e^{\pi T_m} + 1}{e^{\pi T_m} - 1} < 2$と一様に抑えられる。よって指定された両境界上で$\lvert\zeta'(s)/\zeta(s)\rvert \le C_2\log(\lvert s\rvert + 2)$が成立する。$\blacksquare$

---

<a id="sec-25-2"></a>
## §25.2 乗法窓の平滑化明示公式と台の下端条件

::: prereq
### 留数定理 | <!--ref:residues#thm-9-3|第{n}章 §{n}.3 定理 {n}.3-->[第9章 §9.3 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->
長方形周回路の内部に含まれる孤立特異点（極）の留数和公式。
### $\zeta(0)$と自明な零点・非対称形関数等式・$\Gamma'/\Gamma$の評価 | <!--ref:continuation#thm-13-2|第{n}章 §{n}.3 定理 {n}.2-->[第13章 §13.3 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->・<!--ref:functional-equation#thm-14-1|第{n}章 §{n}.1 定理 {n}.1-->[第14章 §14.1 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->・<!--ref:stirling-jensen#thm-15-1|第{n}章 §{n}.2 定理 {n}.1-->[第15章 §15.2 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->
$\zeta(0) = -\frac{1}{2}$と自明な零点$s = -2k$の単純性、非対称形関数等式の対数微分と$\Gamma'(s)/\Gamma(s)$の対数評価。
### 非自明零点の閉じ込めと$\sum\lvert\rho\rvert^{-2} < \infty$ | <!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#thm-17-2|§{n}.2 定理 {n}.2-->[§17.2 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->
閉帯$0 \le \beta \le 1$と重複度込みの非自明零点和$\sum_\rho\lvert\rho\rvert^{-2} < \infty$の収束性。
### 平滑化素数冪和とメリン急減衰 | <!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 §{n}.3 定理 {n}.2-->[第23章 §23.3 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref-->
コンパクト台滑らか窓$w \in C_c^\infty((0, \infty))$の$\widetilde{w}(\sigma + it) \ll (1 + \lvert t\rvert)^{-N}$急減衰と平滑化ペロン表示。
### 零点回避高さと矩形境界評価 | <!--ref:weil-explicit-formula#lem-25-1|§{n}.1 補題 {n}.1-->[§25.1 補題 25.1](#lem-25-1)<!--/ref-->
水平辺$t = \pm T_m$および奇負整数直線$\operatorname{Re}(s) = -(2K + 1)$上の$-\zeta'(s)/\zeta(s)$の上界。
:::

<!--ref:weil-explicit-formula#lem-25-1|§{n}.1 補題 {n}.1-->[§25.1 補題 25.1](#lem-25-1)<!--/ref-->によって、非自明零点を避ける水平高さ$T_m$と左半平面の奇負整数直線$\operatorname{Re}(s) = -(2K + 1)$上の$-\zeta'(s)/\zeta(s)$の上界が手に入った。これで、$\operatorname{Re}(s) = \frac{3}{2}$上の平滑化ペロン積分を左へ動かし、$s = 1$の極と非自明零点$\rho$の留数を一挙に拾い出す準備が整った。ここで問うべきは次の点である。左へ移した積分路はどこで止めるべきか、そしていつ左半平面の無限遠まで押し切って自明零点$s = -2k$の無限和へ展開しきれるのか。

小さな例で確かめてみよう。台が$[0.9, 1.1]$に含まれ$w \ge 0,\ w(1) = 1$を満たすバンプ窓$w \in C_c^\infty((0, \infty))$を選ぶ。もし$x = 8$なら$n/8 \in [0.9, 1.1]$に入る素数冪は$n = 8 = 2^3$だけゆえ左辺の素数冪和は$\log 2$となり、台を含む区間$[a, b] = [0.9, 1.1]$の下端も$ax = 0.9 \times 8 = 7.2 > 1$である。このため自明零点$s = -2k$における因子$(ax)^{-2k} = 7.2^{-2k}$は$k \to \infty$で急速に$0$へ潰れ、積分路を$\operatorname{Re}(s) = -(2K + 1)$（$K \to \infty$）に沿って左半平面の無限遠へ押し出して自明零点の和$-\sum_{k=1}^\infty \widetilde{w}(-2k)x^{-2k}$に展開しきることができる。ところが同じ窓のまま$x = 1$とすると、左辺は$0$になり、$ax = 0.9 < 1$となる結果$\widetilde{w}(-2k) = \int_{0.9}^{1.1} w(v)v^{-2k - 1}\,dv$の積分範囲に$v < 1$（$v^{-2k}$が$k \to \infty$で増大する領域）が入り込む。したがって一般の$x > 0$に対して台の下端条件を置かず無条件に簡明な等式を得るには、まず直線$\operatorname{Re}(s) = -\frac{1}{2}$で積分路を止めるのが自然である。

**アンドレ・ヴェイユ**（André Weil）は有限体上の曲線のリーマン予想を証明したほか（[`[Poo17]`](../references/bibliography.md#bib-poo17) §7.5.1）、1952年には[`[Wei1952]`](../references/bibliography.md#bib-wei1952)で超関数と試験関数による明示公式の統一的枠組みを論じた。以下ではまず乗法窓$w \in C_c^\infty((0, \infty))$に対するヴェイユ型平滑化明示公式を証明し（明示公式を確立しただけで$\zeta(s)$のリーマン予想が直ちに従うわけではない点は引き続き留意しておこう）、続く<!--ref:weil-explicit-formula#sec-25-3|§{n}.3-->[§25.3](#sec-25-3)<!--/ref-->で反射窓を組み合わせて対称フーリエ形を導く。

<a id="thm-25-1"></a>
> **定理 25.1（乗法窓関数によるヴェイユ型平滑化明示公式）**
> 任意の滑らかな窓関数$w \in C_c^\infty((0, \infty))$（台$\operatorname{supp}(w) \subset [a, b] \subset (0, \infty)$）と任意の実数$x > 0$に対して、非自明零点の和$\sum_\rho \widetilde{w}(\rho) x^\rho$は絶対収束し、まず無条件に
>
> $$
> \begin{aligned}
> \sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
> &= \widetilde{w}(1)\,x - \sum_{\rho} \widetilde{w}(\rho)\,x^\rho \\
> &\quad + \frac{1}{2\pi i}\int_{(-1/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)\,x^s\,ds
> \end{aligned}
> $$
>
> が成り立つ。さらに十分条件$ax > 1$（すなわち台を含む区間$[a, b] \subset (0, \infty)$の下端$a$が$x^{-1}$を超えるスケール）のもとでは、自明零点の和$\sum_{k=1}^\infty \widetilde{w}(-2k) x^{-2k}$も絶対収束して完全な展開式
>
> $$
> \begin{aligned}
> \sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
> &= \widetilde{w}(1)\,x - \sum_{\rho} \widetilde{w}(\rho)\,x^\rho \\
> &\quad - \sum_{k = 1}^{\infty} \widetilde{w}(-2k)\,x^{-2k}
> \end{aligned}
> $$
>
> が得られる（$\zeta(0) = -\frac{1}{2} \ne 0$かつ$\widetilde{w}(s)$は整関数であるため被積分関数は$s = 0$で正則であり、$s = 0$の留数は現れない。これは積分核に$\frac{1}{s}$の極を持つ<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->の打ち切り明示公式やその極限である<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の明示公式などで$-\frac{\zeta'(0)}{\zeta(0)} = -\log(2\pi)$が現れる場合と明確に区別される）。

**証明.** $c := \frac{3}{2}$と固定し、<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 定理 {n}.2-->[第23章 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref--> (3)より出発する：

$$
\sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
= \frac{1}{2\pi i}\int_{(3/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)\,x^s\,ds.
$$

$\operatorname{supp}(w) \subset [a, b] \subset (0, \infty)$とおき、まず非自明零点和の収束性を確かめる。<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 定理 {n}.2-->[第23章 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref--> (1)（$N = 3$）より閉帯領域$-\frac{1}{2} \le \operatorname{Re}(s) \le \frac{3}{2}$内で$\lvert\widetilde{w}(\sigma + it)\rvert \le C_{w, 3}(1 + \lvert t\rvert)^{-3}$であり、<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)よりすべての非自明零点$\rho = \beta + i\gamma$は$0 \le \beta \le 1$を満たすため、$\sum_\rho \lvert\widetilde{w}(\rho)x^\rho\rvert \le \max(1, x) \sum_\rho \lvert\widetilde{w}(\rho)\rvert \ll_w \max(1, x) \sum_\rho (1 + \lvert\gamma\rvert)^{-3} < \infty$（<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1)による）。

他方、$s = -2k$での値には変数変換$v = xu$（$u = v/x,\ du = dv/x$）を施した表示$\widetilde{w}(s)x^s = \int_{ax}^{bx} w(v/x) v^{s-1}\,dv$が有効となる<!--mn:mn-25-1-->。もし$ax > 1$ならば、区間$[ax, bx]$上で$v \ge ax > 1$ゆえ$\lvert\widetilde{w}(-2k) x^{-2k}\rvert \le (ax)^{-2k}\int_a^b \frac{\lvert w(u)\rvert}{u}\,du$と幾何級数的に減衰し、$\sum_{k=1}^\infty \lvert\widetilde{w}(-2k) x^{-2k}\rvert < \infty$が保証される（なお$ax > 1$はあくまで十分条件である。実際、後述の2回の部分積分の評価は$ax = 1$でもそのまま成り立ち、$\lvert\widetilde{w}(-2k) x^{-2k}\rvert \ll_w k^{-2}$となって自明零点級数は絶対収束する。また$ax < 1$でも$w$の実際の台次第では収束し得るため、$ax \le 1$だからといって発散するとは限らない。ただし一般の$x > 0$に対して簡明かつ無条件に成立させるには、左端を$\operatorname{Re}(s) = -\frac{1}{2}$に留めるのが自然である）。

::: margin mn-25-1 | 台の下端と自明零点和の収束域 | 変数変換$v = xu$（$u = v/x,\ du = dv/x$）を施した表示
$\widetilde{w}(-2k)x^{-2k} = \int_{ax}^{bx} w(v/x)v^{-2k - 1}\,dv$であるため、台を含む区間$[ax, bx]$が$1$より真に右（$ax > 1$）にあれば$v^{-2k}$は$(ax)^{-2k}$として幾何級数的に$0$へ潰れます。なお$ax = 1$でも部分積分2回で$O(k^{-2})$となり自明零点級数は収束し、$ax < 1$でも$w$の実際の台の取り方に依存するため一概に発散とは言えません。一方、積分路を直線$\operatorname{Re}(s) = -\frac{1}{2}$で止める第1式は、台の下端条件を一切置かず任意の$w \in C_c^\infty((0, \infty))$とすべての$x > 0$に対して無条件に成り立ちます。
:::

まず固定した$m \ge 3$に対して、右辺$\frac{3}{2}$と左辺$-\frac{1}{2}$、上下$\pm iT_m$（<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (1)の高さ$T_m$）からなる長方形の正の向きの境界$\Gamma_m$を考える。被積分関数$F(s) := \bigl(-\frac{\zeta'(s)}{\zeta(s)}\bigr)\widetilde{w}(s)x^s$は$\Gamma_m$上に特異点を持たず、内部の孤立特異点（極の候補）は次の点に限られる（$\widetilde{w}(s)$がそこで$0$となる場合は単純極が相殺されて除去可能特異点となるが、以下の留数表示もそのまま$0$を与える）：
- $s = 1$：$\zeta'(s)/\zeta(s)$の主要部が$-\frac{1}{s - 1}$ゆえ$-\frac{\zeta'(s)}{\zeta(s)} = \frac{1}{s - 1} + O(1)$、よって留数は$+\widetilde{w}(1)x$。
- 非自明零点$\rho = \beta + i\gamma$（$\lvert\gamma\rvert < T_m$）：重複度$m_\rho$に対し$-\frac{\zeta'(s)}{\zeta(s)} = -\frac{m_\rho}{s - \rho} + O(1)$ゆえ、重複度込みで書いた留数和は$-\sum_{\lvert\gamma\rvert < T_m} \widetilde{w}(\rho) x^\rho$。

よって留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）より

$$
\frac{1}{2\pi i}\int_{\Gamma_m} F(s)\,ds
= \widetilde{w}(1)x - \sum_{\lvert\gamma\rvert < T_m} \widetilde{w}(\rho) x^\rho.
$$

両垂直辺を下から上（$\int_{(c)}$と同じ上向き）、水平辺を左から右の$I_m^\pm := \frac{1}{2\pi i}\int_{-1/2 \pm iT_m}^{3/2 \pm iT_m} F(s)\,ds$にそろえると、正向き境界$\Gamma_m$では左垂直辺が下向き、上水平辺が右から左向きゆえ、$\frac{1}{2\pi i}\int_{\Gamma_m} F(s)\,ds$は上向き垂直積分の差（右$-$左）に$-I_m^+ + I_m^-$を加えたものになる。まず$I_m^\pm$を評価する。<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (1)と<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 定理 {n}.2-->[第23章 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref--> (1)（$N = 2$）より、水平辺長$2$上で$\lvert F(\sigma \pm iT_m)\rvert \ll_w \max(x^{-1/2}, x^{3/2}) (\log T_m)^2 (1 + T_m)^{-2} \xrightarrow{m \to \infty} 0$。また右垂直辺$\sigma = \frac{3}{2}$上では$\lvert\zeta'(\frac{3}{2}+it)/\zeta(\frac{3}{2}+it)\rvert = O(1)$、左垂直辺$s = -\frac{1}{2} + it$（$t \in \mathbb{R}$）上でも<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (2)の証明で導いた<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->の関数等式の対数微分を用いると、$\operatorname{Re}(1 - s) = \frac{3}{2}$より$\lvert\zeta'(1 - s)/\zeta(1 - s)\rvert \le -\frac{\zeta'(3/2)}{\zeta(3/2)} = O(1)$、<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3)より$\lvert\Gamma'(1 - s)/\Gamma(1 - s)\rvert \ll \log(\lvert t\rvert + 2)$、さらに$e^{i\pi s} = e^{-i\pi/2}e^{-\pi t} = -i e^{-\pi t}$より$\bigl\lvert\cot\bigl(\frac{\pi s}{2}\bigr)\bigr\rvert = \bigl\lvert\frac{1 - ie^{-\pi t}}{-1 - ie^{-\pi t}}\bigr\rvert = 1$と一様有界であるため、すべての$t \in \mathbb{R}$で$\bigl\lvert\zeta'(-\frac{1}{2} + it)/\zeta(-\frac{1}{2} + it)\bigr\rvert \ll \log(\lvert t\rvert + 2)$が成り立つ。これと$\lvert\widetilde{w}(\sigma + it)\rvert \ll_w (1 + \lvert t\rvert)^{-3}$により両垂直辺上の$F$は絶対可積分であり、$m \to \infty$で$\frac{1}{2\pi i}\int_{\Gamma_m} F(s)\,ds$は右$-$左の差$\frac{1}{2\pi i}\int_{(3/2)} F(s)\,ds - \frac{1}{2\pi i}\int_{(-1/2)} F(s)\,ds$へ収束する。左垂直辺の項を移項すれば、すべての$x > 0$で

$$
\begin{aligned}
\sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
&= \widetilde{w}(1)x - \sum_{\rho} \widetilde{w}(\rho)x^\rho \\
&\quad + \frac{1}{2\pi i}\int_{(-1/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)x^s\,ds
\end{aligned}
$$

が成立する。

さらに$ax > 1$のときは、左辺を$\sigma = -(2K + 1)$（$K \in \mathbb{N}$）まで押し出すことができる：帯領域$-(2K + 1) \le \operatorname{Re}(s) \le -\frac{1}{2}$では、任意の$v \in [ax, bx]$で$v \ge ax > 1$かつ$\lvert s\rvert^2 = \sigma^2 + t^2 \ge \frac{1}{4}(1 + t^2)$であるから、<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 定理 {n}.2-->[第23章 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref--> (1)の2回の部分積分と$v = xu$の置換により

$$
\begin{aligned}
\bigl\lvert \widetilde{w}(\sigma + it) x^{\sigma + it}\bigr\rvert
&= \left\lvert \frac{1}{s^2}\int_{ax}^{bx} (\theta_u^2 w)\!\left(\frac{v}{x}\right) v^{\sigma + it - 1}\,dv \right\rvert \\
&\le \frac{C_w\,(ax)^{\sigma}}{1 + t^2}
\end{aligned}
$$

が得られる（ただし$C_w := 4\int_a^b \lvert(\theta_u^2 w)(u)\rvert u^{-1}\,du$）。いま$K \in \mathbb{N}$を固定し、右辺$-\frac{1}{2}$、左辺$-(2K + 1)$、上下$\pm iT_m$からなる長方形の正向き境界（上と同じく両垂直辺を下から上にそろえれば右$-$左に、上辺は右から左・下辺は左から右の水平2辺を加えた形）に留数定理を適用する。上下の水平線分$[-(2K + 1), -\frac{1}{2}] \pm iT_m$は$[-(2K + 1), -1] \pm iT_m$と$[-1, -\frac{1}{2}] \pm iT_m$に分けて絶対値を評価する：前者では<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (2)より$\lvert\zeta'(s)/\zeta(s)\rvert \le C_2\log(2K + T_m + 3)$、後者では<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (1)より$\lvert\zeta'(s)/\zeta(s)\rvert \le C_1(\log T_m)^2$が成り立ち、さらに$(ax)^\sigma \le (ax)^{-1/2}$と$(1 + T_m^2)^{-1}$ゆえ、固定した$K$に対し水平辺積分はいずれも$m \to \infty$で$0$に消える。一方、<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->より$\zeta(0) = -\frac{1}{2} \ne 0$かつ$\widetilde{w}(s)$は整関数ゆえ$F(s)$は$s = 0$で正則であり、<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref--> (2)より長方形内部$-(2K + 1) < \operatorname{Re}(s) < -\frac{1}{2}$に新たに拾われる極の候補は自明零点$s = -2k$（$1 \le k \le K$、留数$-\widetilde{w}(-2k)x^{-2k}$、ただし$\widetilde{w}(-2k) = 0$なら相殺されて$0$）のみである。したがってまず$K$を固定して$m \to \infty$をとり、上向き垂直積分の差$\frac{1}{2\pi i}\int_{(-1/2)} F(s)\,ds - \frac{1}{2\pi i}\int_{(-(2K + 1))} F(s)\,ds$から左垂直辺の項を移項すると、

$$
\begin{aligned}
\frac{1}{2\pi i}\int_{(-1/2)} F(s)\,ds
&= -\sum_{k = 1}^{K} \widetilde{w}(-2k)\,x^{-2k} \\
&\quad + \frac{1}{2\pi i}\int_{(-(2K + 1))} F(s)\,ds
\end{aligned}
$$

を得る。最後に$K \to \infty$をとる。垂直線$s = -(2K + 1) + it$上では$\lvert s\rvert + 2 \le (2K + 3)(1 + \lvert t\rvert)$より$\log(\lvert s\rvert + 2) \le \log(2K + 3) + \log(1 + \lvert t\rvert)$ゆえ、<!--ref:weil-explicit-formula#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (2)より左垂直辺の積分は

$$
\begin{aligned}
\left\lvert\frac{1}{2\pi i}\int_{(-(2K + 1))} F(s)\,ds\right\rvert
&\le \frac{C_2 C_w}{2\pi}(ax)^{-(2K + 1)} \int_{-\infty}^{\infty} \frac{\log(2K + 3) + \log(1 + \lvert t\rvert)}{1 + t^2}\,dt \\
&\ll_w (ax)^{-(2K + 1)} \log(2K + 3) \xrightarrow{K \to \infty} 0
\end{aligned}
$$

となるため、$ax > 1$のもとで完全な展開式が証明される。$\blacksquare$

証明を終えたところで、節頭のバンプ窓$w \in C_c^\infty((0, \infty))$（$w \ge 0,\ \operatorname{supp}(w) \subset [0.9, 1.1],\ w(1) = 1$）へ戻って2つの場合を検算しよう。$x = 8$では$[a, b] = [0.9, 1.1]$の下端について$ax = 7.2 > 1$ゆえ<!--ref:weil-explicit-formula#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->の第2式がそのまま使え、

$$
\log 2
= 8\widetilde{w}(1) - \sum_{\rho} \widetilde{w}(\rho)\,8^\rho - \sum_{k = 1}^{\infty} \widetilde{w}(-2k)\,8^{-2k}
$$

となる（自明零点項の係数には$(ax)^{-2k} = 7.2^{-2k}$の減衰が効き、$k = 1$の時点で既に$7.2^{-2} = \frac{1}{51.84} < 0.02$である）。これに対して$x = 1$では、連続性と$w(1) = 1,\ w \ge 0$よりある$\delta \in (0, 0.1)$が存在して区間$[1 - \delta, 1]$上で$w(v) \ge \frac{1}{2}$となるため、

$$
\begin{aligned}
\widetilde{w}(-2k)
&\ge \int_{1 - \delta}^{1 - \delta/2} \frac{1}{2}v^{-2k - 1}\,dv \\
&\ge \frac{\delta}{4}\left(1 - \frac{\delta}{2}\right)^{-2k - 1}
\xrightarrow{k \to \infty} +\infty
\end{aligned}
$$

と実際に発散し、第2式は使えない（単に$ax < 1$というだけでは実際の台が$(1, \infty)$内に偏っていれば収束する余地もあるが、この例のように$w \ge 0$かつある$v < 1$で$w(v) > 0$となる設定では発散が生じる）。それでも第1式は無条件に

$$
0
= \widetilde{w}(1) - \sum_{\rho} \widetilde{w}(\rho) + \frac{1}{2\pi i}\int_{(-1/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)\,ds
$$

として厳密に成り立つ。ただし右辺の残余積分にはまだ$-\zeta'(s)/\zeta(s)$が残っているため、次節<!--ref:weil-explicit-formula#sec-25-3|§{n}.3-->[§25.3](#sec-25-3)<!--/ref-->では反射窓を組み合わせて台の下端条件なしにゼータ因子を消し去ろう。

---

<a id="sec-25-3"></a>
## §25.3 反射窓の結合と対称フーリエ形（ヴェイユの明示公式）

::: prereq
### 留数定理とガンマ関数の極・共役対称性 | <!--ref:residues#thm-9-3|第{n}章 §{n}.3 定理 {n}.3-->[第9章 §9.3 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->・<!--ref:gamma-function#thm-12-1|第{n}章 §{n}.1 定理 {n}.1-->[第12章 §12.1 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|§{n}.2 定理 {n}.2-->[§12.2 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->
長方形周回路の留数定理、ならびに$\Gamma(z)$の非正整数における単純極（$z = 0$での留数$1$）、無零点性、および$\Gamma(\bar{z}) = \overline{\Gamma(z)}$。
### 完備化ゼータの対称形関数等式と$\Gamma'/\Gamma$の評価 | <!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->・<!--ref:stirling-jensen#thm-15-1|第{n}章 §{n}.2 定理 {n}.1-->[第15章 §15.2 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->
対称形関数等式$\xi(w) = \xi(1 - w)$および垂直線・水平線上の$\Gamma'(z)/\Gamma(z)$の対数評価。
### 広義積分の項別交換・メリン反転と平滑化素数冪和 | <!--ref:improper-integrals-fubini#cor-18-1|第{n}章 §{n}.3 系 {n}.1-->[第18章 §18.3 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->・<!--ref:mellin#thm-22-1|第{n}章 §{n}.2 定理 {n}.1-->[第22章 §22.2 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref-->・<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 §{n}.3 定理 {n}.2-->[第23章 §23.3 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref-->
級数と広義積分の交換、メリン反転公式、および$C_c^\infty((0, \infty))$窓の急減衰と平滑化ペロン表示。
### 試験関数空間$\mathcal{D}(\mathbb{R})$ | <!--ref:distributions-weil#def-24-1|第{n}章 §{n}.1 定義 {n}.1-->[第24章 §24.1 定義 24.1](./ch24-distributions-and-weil-explicit-formula.md#def-24-1)<!--/ref-->
コンパクト台$C^\infty$級試験関数空間$\mathcal{D}(\mathbb{R}) = C_c^\infty(\mathbb{R})$。
### 乗法窓関数による平滑化明示公式 | <!--ref:weil-explicit-formula#thm-25-1|§{n}.2 定理 {n}.1-->[§25.2 定理 25.1](#thm-25-1)<!--/ref-->
$x = 1$における無条件形（$\operatorname{Re}(s) = -\frac{1}{2}$上の残余積分表示）および$ax > 1$での自明零点展開。
:::

前節の<!--ref:weil-explicit-formula#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->により、任意の$w \in C_c^\infty((0, \infty))$に対して$x = 1$における無条件等式——主項$\widetilde{w}(1)$、非自明零点和$-\sum_\rho \widetilde{w}(\rho)$、および直線$\operatorname{Re}(s) = -\frac{1}{2}$上の残余積分——が手に入った。しかし対数座標$u = \log y \in \mathbb{R}$上で一般の試験関数$h \in \mathcal{D}(\mathbb{R})$をとると、$h$の台が原点$u = 0$（すなわち$y = 1$）の左側$u < 0$に掛かれば十分条件$ax > 1$に頼れず、一般には自明零点級数へ展開できない（前節の$x = 1$の例のように$h \ge 0$がある$u < 0$で正となれば発散する）ため、残余積分に$-\zeta'(s)/\zeta(s)$が残ってしまう。

この壁を越える一手は、対数軸の順方向の窓$w_+(y) := y^{-1/2}h(\log y)$を$x = 1$で<!--ref:weil-explicit-formula#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->の無条件形へ入れて残る$\frac{1}{2\pi i}\int_{(-1/2)}(-\zeta'(s)/\zeta(s))\Phi(s)\,ds$を、変数変換$s = 1 - w$で右側の直線$\operatorname{Re}(w) = \frac{3}{2}$上の$-\frac{\zeta'(1 - w)}{\zeta(1 - w)}\Phi(1 - w)$へ移し、そこへ対数軸を反転した反射窓$w_-(y) := y^{-1/2}h(-\log y)$（メリン像$\Phi(1 - w)$）の$\operatorname{Re}(w) = \frac{3}{2}$上のペロン積分を重ね合わせることである。すると対称形関数等式$\xi(w) = \xi(1 - w)$によってゼータ対数微分の和がそっくり消え去り、$\Gamma$因子だけが残るため、<!--ref:weil-explicit-formula#lem-25-1|§{n}.1 補題 {n}.1-->[§25.1 補題 25.1](#lem-25-1)<!--/ref-->の零点回避列$T_m$を再び用いることなく、$\Gamma(\frac{1 - w}{2})$の$w = 1$の極だけを拾って$\operatorname{Re}(w) = \frac{3}{2}$から臨界線$\operatorname{Re}(w) = \frac{1}{2}$へ積分路を移すことができる！ あとはこの設計通りに**ヴェイユの明示公式**の対称フーリエ形を確立しよう。

<a id="thm-25-2"></a>
> **定理 25.2（対称フーリエ形：ヴェイユの明示公式）**
> 任意の試験関数$h \in \mathcal{D}(\mathbb{R}) = C_c^\infty(\mathbb{R})$に対し、すべての$s \in \mathbb{C}$でその双対変換（対数メリン変換）を
>
> $$
> \Phi(s) := \int_{-\infty}^{\infty} h(u)\,e^{(s - 1/2)u}\,du
> $$
>
> と定める（すなわち$s = \frac{1}{2} + it$上では$\Phi(\frac{1}{2} + it) = \widehat{h}(-\frac{t}{2\pi})$となる）。このとき非自明零点の和$\sum_\rho \Phi(\rho)$は絶対収束し、右辺の積分も絶対収束して、
>
> $$
> \begin{aligned}
> \sum_{n = 2}^{\infty} \frac{\Lambda(n)}{\sqrt{n}}\Bigl(h(\log n) + h(-\log n)\Bigr)
> &= \Phi(1) + \Phi(0) - \sum_{\rho} \Phi(\rho) \\
> &\quad + \frac{1}{2\pi}\int_{-\infty}^{\infty} \Phi\!\left(\frac{1}{2} - it\right)\left(\operatorname{Re}\frac{\Gamma'}{\Gamma}\!\left(\frac{1}{4} + \frac{it}{2}\right) - \log\pi\right)dt
> \end{aligned}
> $$
>
> が成り立つ。

**証明.** 試験関数$h \in \mathcal{D}(\mathbb{R})$に対し$w_+(y) := y^{-1/2}h(\log y)$および$w_-(y) := y^{-1/2}h(-\log y)$（$y > 0$）とおくと、$w_\pm \in C_c^\infty((0, \infty))$であり、変数変換$y = e^u$（または$y = e^{-u}$）より

$$
\begin{aligned}
\widetilde{w_+}(s) &= \int_{-\infty}^{\infty} h(u)\,e^{(s - 1/2)u}\,du = \Phi(s), \\
\widetilde{w_-}(s) &= \int_{-\infty}^{\infty} h(u)\,e^{(1/2 - s)u}\,du = \Phi(1 - s)
\end{aligned}
$$

となる。$x = 1$で<!--ref:weil-explicit-formula#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->の無条件形（第1式）を$w_+$へ適用すると、$\sum_\rho \Phi(\rho) = \sum_\rho \widetilde{w_+}(\rho)$の絶対収束とともに

$$
\begin{aligned}
\sum_{n = 2}^{\infty} \frac{\Lambda(n)}{\sqrt{n}}\,h(\log n)
&= \Phi(1) - \sum_{\rho} \Phi(\rho) \\
&\quad + \frac{1}{2\pi i}\int_{(-1/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\Phi(s)\,ds
\end{aligned}
$$

が得られる。また$w_-$には出発点（<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 定理 {n}.2-->[第23章 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref--> (3)）そのものを$c = \frac{3}{2},\ x = 1$で適用すると、

$$
\sum_{n = 2}^{\infty} \frac{\Lambda(n)}{\sqrt{n}}\,h(-\log n)
= \frac{1}{2\pi i}\int_{(3/2)} \left(-\frac{\zeta'(w)}{\zeta(w)}\right)\Phi(1 - w)\,dw.
$$

ここで第1式の$\int_{(-1/2)}$において$s = 1 - w$（すなわち$w = 1 - s$）と変数変換する。$s = -\frac{1}{2} + it$のとき$w = \frac{3}{2} - it$であり、虚部$u = -t$で下から上（$u \colon -\infty \to +\infty$）へ積分し直すと向きが反転して元の向きと一致し、

$$
\begin{aligned}
&\frac{1}{2\pi i}\int_{(-1/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\Phi(s)\,ds \\
&\quad = \frac{1}{2\pi i}\int_{(3/2)} \left(-\frac{\zeta'(1 - w)}{\zeta(1 - w)}\right)\Phi(1 - w)\,dw
\end{aligned}
$$

となる！ すると2つの$\int_{(3/2)}$の被積分関数はどちらも$\Phi(1 - w)$を共通因子に持つため、素直に足し合わせることができる：

$$
\left(-\frac{\zeta'(1 - w)}{\zeta(1 - w)}\right) + \left(-\frac{\zeta'(w)}{\zeta(w)}\right).
$$

**関数等式によるゼータ因子の消去**

ここまでで補助窓$w_\pm$の役割は終わり、左辺の対称素数冪和は、確定済みの$\Phi(1) - \sum_\rho \Phi(\rho)$と、直線$\operatorname{Re}(w) = \frac{3}{2}$上で上式の和に$\Phi(1 - w)$を掛けて積分する1本の項とに集約された。残る課題はこの結合積分から$\Phi(0)$と臨界線上のガンマ積分項を取り出すことである。そのためにまず<!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->の対称形関数等式$\xi(w) = \xi(1 - w)$（ただし$\xi(w) = \frac{1}{2}w(w - 1)\pi^{-w/2}\Gamma(\frac{w}{2})\zeta(w)$）を対数微分して上式の和を書き換えよう。$\xi'(w)/\xi(w) + \xi'(1 - w)/\xi(1 - w) = 0$であり、かつ$\frac{1}{w} + \frac{1}{w - 1} + \frac{1}{1 - w} + \frac{1}{-w} = 0$とちょうど打ち消し合うため、各対数微分が定義されるすべての点$w$（$w$および$1 - w$が$0, 1$でも$\Gamma(\frac{\cdot}{2})$の極でも$\zeta$の零点でもない点、とくに直線$\operatorname{Re}(w) = \frac{3}{2}$上の全点）で

$$
\begin{aligned}
-\frac{\zeta'(1 - w)}{\zeta(1 - w)} - \frac{\zeta'(w)}{\zeta(w)}
&= \frac{1}{2}\frac{\Gamma'\!\left(\frac{w}{2}\right)}{\Gamma\!\left(\frac{w}{2}\right)} \\
&\quad + \frac{1}{2}\frac{\Gamma'\!\left(\frac{1 - w}{2}\right)}{\Gamma\!\left(\frac{1 - w}{2}\right)} - \log\pi
\end{aligned}
$$

という驚くほど簡潔な恒等式が成り立つ（$\operatorname{Re}(w) = \frac{3}{2}$上で被積分関数をこの右辺へ置き換えれば、以後は非自明零点でも正則な右辺の有理型延長で議論できる）！

**臨界線への経路移動と$\Phi(0)$・ガンマ積分項の抽出**

これで被積分関数から$\zeta$が消え、残余項はガンマ対数微分の和に$\Phi(1 - w)$を掛けた$\operatorname{Re}(w) = \frac{3}{2}$上の線積分に帰着された。あとはこの積分路を臨界線$\operatorname{Re}(w) = \frac{1}{2}$へ左へ移し、未回収であった主項$\Phi(0)$と臨界線上の実部積分およびその絶対収束を取り出せば証明が完結する。<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref--> (1)および<!--ref:gamma-function#thm-12-2|定理 {n}.2-->[定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->より$\Gamma(z)$は非零かつ極が$\mathbb{Z}_{\le 0}$の単純極に限られるため、帯領域$\frac{1}{2} \le \operatorname{Re}(w) \le \frac{3}{2}$内にある被積分関数の極の候補は$\Gamma(\frac{1 - w}{2})$の$\frac{1 - w}{2} = 0 \iff w = 1$のみである！ $w \to 1$で$\frac{1}{2}\frac{\Gamma'(\frac{1 - w}{2})}{\Gamma(\frac{1 - w}{2})} = \frac{1}{w - 1} + O(1)$ゆえ、この点における留数は$+\Phi(1 - 1) = +\Phi(0)$である（$\Phi(0) = 0$なら相殺されて$0$）。さらに上下の水平辺$[\frac{1}{2}, \frac{3}{2}] \pm iT$上では<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3)より$\frac{\Gamma'}{\Gamma} \ll \log T$かつ<!--ref:mollifiers-smoothed-primes#thm-23-2|第{n}章 定理 {n}.2-->[第23章 定理 23.2](./ch23-mollifiers-and-smoothed-prime-sums.md#thm-23-2)<!--/ref--> (1)より$\Phi(1 - w) = \widetilde{w_-}(w) \ll_h (1 + T)^{-2}$ゆえ$T \to \infty$で$0$に消えるため、長方形周回路の留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）によって$\operatorname{Re}(w) = \frac{1}{2}$へ移せる。

したがって$\operatorname{Re}(w) = \frac{1}{2}$上で$w = \frac{1}{2} + it$（$dw = i\,dt$）とおけば、$\Gamma(\bar{z}) = \overline{\Gamma(z)}$（<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref--> (3)）より$\frac{\Gamma'}{\Gamma}(\frac{1}{4} - \frac{it}{2}) = \overline{\frac{\Gamma'}{\Gamma}(\frac{1}{4} + \frac{it}{2})}$であるから、

$$
\begin{aligned}
&\frac{1}{2}\frac{\Gamma'\!\left(\frac{1}{4} + \frac{it}{2}\right)}{\Gamma\!\left(\frac{1}{4} + \frac{it}{2}\right)}
+ \frac{1}{2}\frac{\Gamma'\!\left(\frac{1}{4} - \frac{it}{2}\right)}{\Gamma\!\left(\frac{1}{4} - \frac{it}{2}\right)} - \log\pi \\
&\quad = \operatorname{Re}\frac{\Gamma'}{\Gamma}\!\left(\frac{1}{4} + \frac{it}{2}\right) - \log\pi
\end{aligned}
$$

となり、求めるヴェイユの明示公式（$\Phi(1)$、$\Phi(0)$、$-\sum_\rho \Phi(\rho)$、およびガンマ積分項）が一点の曇りもなく導かれた！ なお、このガンマ積分項の被積分関数は有界区間（頭部）では連続ゆえ有界であり、尾部（$\lvert t\rvert \to \infty$）でも$\Phi\!\left(\frac{1}{2} - it\right) \ll_h (1 + \lvert t\rvert)^{-2}$と$\frac{\Gamma'}{\Gamma}\!\left(\frac{1}{4} + \frac{it}{2}\right) \ll \log(\lvert t\rvert + 2)$（<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref--> (3)）により積分可能であるため、右辺の積分も絶対収束する。$\blacksquare$

いま証明した2つの公式の働きを、再び小さな具体例$h \in \mathcal{D}(\mathbb{R})$に当てはめて確かめよう。
1. **正の側に局在した小窓**
   $\operatorname{supp}(h) \subset [\log 8 - 0.1,\, \log 8 + 0.1] \subset (0, \infty)$かつ$h(\log 8) = 1$とする。すべての$n \ge 2$で$-\log n < 0$は台の外にあるため<!--ref:weil-explicit-formula#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref-->の左辺では$h(-\log n) = 0$が落ち、$n = 8 = 2^3$の単一項$\frac{\log 2}{2\sqrt{2}}$だけが残る。一方、$w_+(y) = y^{-1/2}h(\log y)$の台は区間$[a, b] = [8 e^{-0.1}, 8 e^{0.1}]$に含まれ、下端$a = e^{\log 8 - 0.1} = 8 e^{-0.1} > 1$は$x = 1$でも<!--ref:weil-explicit-formula#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->の十分条件$ax > 1$を満たしているため、<!--ref:weil-explicit-formula#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref-->の$\Phi(0)$とガンマ積分項の和がちょうど<!--ref:weil-explicit-formula#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->の自明零点和$-\sum_{k=1}^\infty \Phi(-2k)$と一致している。
2. **原点近傍だけの小窓**
   $\operatorname{supp}(h) \subset [-0.15, 0.15]$（ただし$h \ge 0,\ \int h = 1$）とすると、最小の素数対数$\log 2 \approx 0.693$より内側にあるためすべての$n \ge 2$で$h(\pm\log n) = 0$となり、<!--ref:weil-explicit-formula#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref-->の左辺は厳密に$0$になる。一方、右辺の主項は$e^{u/2} + e^{-u/2} \ge 2$より$\Phi(1) + \Phi(0) \ge 2$と確実に正であり（ガンマ項単独が常に非零とは断定しない）、主項とガンマ項の和に非自明零点の和$-\sum_\rho \Phi(\rho)$が加わって右辺全体が正確に打ち消し合い$0$を返す。このように素数冪の対数$\pm\log n$が台に入らない試験関数であっても零点和に制約が掛かる様子を、続く<!--ref:weil-explicit-formula#fig-25-01|対話型図解 {n}.1-->[対話型図解 25.1](#fig-25-01)<!--/ref-->（たとえば$u_0 = 0,\ w = 0.15$付近；なお図解のバンプ窓$\beta(u/0.15)$は単位積分に正規化していないが、窓の定数倍では両辺とも同じ倍率になる）で直接観察できる。

なお、<!--ref:weil-explicit-formula#fig-25-01|対話型図解 {n}.1-->[対話型図解 25.1](#fig-25-01)<!--/ref-->ではコンパクト台バンプ窓に加えてガウス窓$h(u) = e^{-(u - u_0)^2/w^2}$も比較できる。ガウス窓は台が有界でないため$h \notin \mathcal{D}(\mathbb{R})$であり<!--ref:weil-explicit-formula#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref-->をそのままの形では使えないが、平方完成によって任意の有界閉帯領域$c_1 \le \sigma \le c_2$上で$\Phi(\sigma + it) \ll_{w, u_0, c_1, c_2} e^{-w^2 t^2 / 4}$と急減衰し、空間側でも$u \to \pm\infty$の$e^{\pm u/2}$を抑え込むため、$\operatorname{Re}(s) = \frac{3}{2}$上のメリン反転（<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (2)）と項別交換（<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->）によって同一のヴェイユ明示公式が成立する（証明は<!--ex:weil-explicit-formula#exr-25-1|問題 {n}.1-->[問題 25.1](../exercises/ex25.md#exr-25-1)<!--/ex-->で行う）。

::: tip ここを覚えておこう（後の章への伏線：ヴェイユの正値性判定法）
<!--ref:weil-explicit-formula#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref-->はなぜ**一般化リーマン予想（GRH）と現代数論**で特別な地位を占めるのでしょうか？ 関数$g \in \mathcal{D}(\mathbb{R})$に対して畳み込み$h(u) := (g \star \widetilde{g})(u) = \int_{-\infty}^\infty g(v)\overline{g(v - u)}\,dv$を入れると（<!--ex:weil-explicit-formula#exr-25-2|問題 {n}.2-->[問題 25.2](../exercises/ex25.md#exr-25-2)<!--/ex-->）、臨界線$s = \frac{1}{2} + it$上では$\Phi(\frac{1}{2} + it) = \lvert\widehat{g}(-\frac{t}{2\pi})\rvert^2 \ge 0$と**非負**になります！ 本章では<!--ex:weil-explicit-formula#exr-25-2|問題 {n}.2-->[問題 25.2](../exercises/ex25.md#exr-25-2)<!--/ex-->で順方向（「リーマン予想$\implies$すべての$g \in \mathcal{D}(\mathbb{R})$から作る$h = g \star \widetilde{g}$に対して零点和$\sum_\rho \Phi(\rho)$が非負」）のみを証明し、逆向きはここでは証明しませんが、逆向きも含めた同値性（ヴェイユの正値性判定法）については、ヴェイユの1952年論文（[`[Wei1952]`](../references/bibliography.md#bib-wei1952)）の結果をこの節の正規化に翻訳した紹介にとどめます。後の第VIII部（<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->）や第IX部（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）では本章までの平滑化とメリン解析の視点を前提に別の実重みによる片側帰着を整え、さらに第X部〜第XV部（<!--ch:number-fields..grh-rh-completion-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）では数体と二つの保型形式を経由して連鎖テータリフトによるアプローチへと進んでいきます（原版経路との比較は第XVI部の<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->で扱います）。
:::

<a id="fig-25-01"></a>
::: figure fig-25-01 対話型図解 25.1：ヴェイユ型平滑化明示公式の両辺数値一致とスペクトル収束
1. ガウス窓$h(u) = e^{-a(u - u_0)^2}$（幅パラメータ$w$に統一して$a = 1/w^2$、左辺の無限素数冪和を$n \le \lfloor e^{\lvert u_0\rvert + 6w}\rfloor$で有限打切り）またはコンパクト台$C_c^\infty$バンプ窓$h(u) = \beta((u - u_0)/w)$（左辺が有限素数冪和）の中心位置$u_0 = \log x$と窓幅$w$を動かし、右辺で上半平面の最初の$K$個の非自明零点$\frac{1}{2} + i\gamma_k$と各々の共役$\frac{1}{2} - i\gamma_k$からなる$K$対（$0 \le K \le 100$、計$2K$個）の和をとったとき、両辺の値がどのように近づくかを確認しよう。
2. 零点対の個数$K$（プリセット$0, 5, 20, 50, 100$を含む）や窓幅$w$を変え、さらに各項の内訳棒グラフ比較や生の階段$\psi_0(x) - x$の打切り誤差との対比表示（$u_0 > 0$）を切り替えて観察しよう。有限個の零点対では打切り誤差と浮動小数点丸め誤差が残るため両辺が厳密に一致するわけではなく、誤差は個々の$K$で単調に減るとも限らない。また窓幅$w$を小さくすると周波数側の減衰が遅くなるため常に少ない$K$で高速に収束するとは言えないが、適切な幅の滑らかな窓では高周波成分が急減衰し、<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->の生の階段$\psi_0(x)$のギブズ振動と対照的な収束挙動を観察できる（数値計算は直感的確認であり、証明の代わりにはならない）。
:::

以上によって、第IV部（<!--ch:improper-integrals-fubini..weil-explicit-formula-->[第18章](./ch18-improper-integrals-and-fubini.md)〜[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->）の目標——滑らかな試験関数のもとで絶対収束を保ったまま素数冪の和とゼータ零点の和を等号で結ぶこと——が完結した（なお、コンパクト台ではないが$\Gamma(s)$の指数減衰を持つ指数窓$e^{-n/x}$に対する経路移動と無零点性$\beta < 1$の自己完結な証明は<!--ex:weil-explicit-formula#exr-25-3|問題 {n}.3-->[問題 25.3](../exercises/ex25.md#exr-25-3)<!--/ex-->で独立に確認する）。

しかし、いよいよ第V部（<!--ch:perron-distributions..zero-free-classical-wall-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->）で滑らかな窓を外し、生の素数階段$\psi_0(x)$や素数定理そのものを取り戻そうとすると、新たな難関が現れる。窓を指示関数$\mathbf{1}_{(0, 1]}$に戻すとメリン核が急減衰の$\widetilde{w}(s)$から$1/s$へ戻り、無限鉛直積分の絶対収束が失われるのである。有限高さ$T$で打ち切った長方形の上で、どうやって水平辺を定量的に抑えて$\psi_0(x)$の打ち切り明示公式（<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->）を導き、さらに$T \to \infty$の極限をとった明示公式（<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->）へ到達するか——それが次章からの主題となる。

---

<a id="sec-25-4"></a>
## §25.4 演習問題

---

<a id="col-25-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ローラン・シュワルツの超関数とアンドレ・ヴェイユの1952年論文
#### 1. 「ディラックのデルタ関数」に厳密な市民権を与えた超関数論

物理学者**ポール・ディラック**（Paul Dirac）は1920年代の量子力学の計算で「原点で無限大、それ以外で$0$、全積分で$1$」のように振る舞う$\delta(x)$を形式的に用いていたが、それは通常の点ごとの関数としては厳密に定義できない対象であった。階段関数の微分やデルタ分布を厳密に扱うための汎関数的な枠組みは、1930年代の**セルゲイ・ソボレフ**（Sergei Sobolev）らの先行研究によって切り拓かれ、フランスの数学者**ローラン・シュワルツ**（Laurent Schwartz）によって**試験関数との双対（連続線形汎関数）**を基礎とする体系的な超関数論へとまとめ上げられた。

シュワルツは1945年以降に超関数論に関する発表を重ね、1950年にはこの分野の業績によりフィールズ賞を受賞した。また1950–1951年には、その理論を集成した大著『超関数の理論』（*Théorie des distributions*、[`[Sch50]`](../references/bibliography.md#bib-sch50)）を刊行した。

#### 2. ヴェイユの1952年論文と数論の「統一場理論」

シュワルツの理論が数学界に広まった直後の1952年、**アンドレ・ヴェイユ**（André Weil）は論文 *Sur les « formules explicites » de la théorie des nombres premiers*（[`[Wei1952]`](../references/bibliography.md#bib-wei1952)）を発表した。原著は、個別のディリクレ指標やデデキント・ゼータ関数を超えてより一般の$L$関数を扱い、明示公式を超関数と試験関数の視点から統一的に捉え直したものである。本章で扱った形は、その枠組みを有理数体上のリーマン・ゼータ関数$\zeta(s)$に特殊化した現代的な定式化であり、具体的な変数設定や証明手順自体は本章の記述による整理である。

このような視点に立つと、素数冪の和（有限素点$p$）とガンマ因子$\Gamma'/\Gamma$の積分（無限素点$\infty$）が対等な足し算の相棒として並び、さらに本章の記号で畳み込み試験関数$h = g \star \widetilde{g}$に対する超関数汎関数の正値性がリーマン予想と同値になるという見通しが得られる（本章では<!--ex:weil-explicit-formula#exr-25-2|問題 {n}.2-->[問題 25.2](../exercises/ex25.md#exr-25-2)<!--/ex-->で順方向のみを示し、逆向きも含めた同値性はヴェイユの1952年論文[`[Wei1952]`](../references/bibliography.md#bib-wei1952)の結果を本章の正規化に翻訳した紹介にとどめる；現代的解説として[`[IK04]`](../references/bibliography.md#bib-ik04), [`[MV06]`](../references/bibliography.md#bib-mv06)も参照）。
:::
