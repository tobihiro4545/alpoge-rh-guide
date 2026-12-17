# 第<!--chnum:riemann-prime-formula-->29<!--/chnum-->章 リーマンの素数計数公式と$R(x)$——8ページの設計図と167年の課題

<a id="sec-29-1"></a>
## §29.1 対数積分$\operatorname{Li}(x^\rho)$と$\Pi_0(x)$のリーマン明示公式・グラム級数$R(x)$

いま、前章で確立した$\psi_0(x)$の明示公式の手法を実パラメータ$v \ge 0$付きの重み和$A_v(x) := \sum'_{n \le x} \Lambda(n)n^{-v}$へ一般化し、$v \in [0, \infty)$にわたって積分することで、1859年のリーマン原論文が提示した$\Pi_0(x)$の明示公式を現代的に再構成し、原文とは異なる定数項$-\log 2$も含めて全$x > 1$で厳密に決める。ただし複素数べきの対数積分$\operatorname{Li}(x^\rho)$を厳密に定義するには、被積分関数$\frac{e^w}{w}$が持つ$w = 0$の極を避ける水平積分路を曖昧さなく指定しておく必要がある<!--mn:mn-29-1-->。

::: margin mn-29-1 | 複素対数積分$\operatorname{Li}(x^\rho)$の厳密定義 | $w = 0$の極を避ける水平積分路
$\rho = \beta + i\gamma$（$\gamma \ne 0$）に対して$\operatorname{Li}(x^\rho)$は多価関数のように書かれることがありますが、被積分関数$\frac{e^w}{w}$は$\mathbb{C} \setminus \{0\}$上で一価正則であり、虚部$\gamma\log x \ne 0$を固定して負の無限遠$-\infty + i\gamma\log x$から$w = 0$の極を避けつつ水平に$\rho\log x$へ至る複素指数積分$E_{\operatorname{sgn}(\gamma)}(\rho\log x)$として一意に定義されます。この水平積分の部分積分から、$\lvert E_\pm(\rho\log x) - \frac{x^\rho}{\rho\log x}\rvert \le \frac{x^\beta}{\gamma^2(\log x)^2}$という明快な誤差評価が即座に得られます。
:::

<a id="thm-29-1"></a>
> **定理 29.1（複素指数積分による$\Pi_0(x)$の明示公式とリーマンの近似関数$R(x)$）**
>
> 1. **複素指数積分$\operatorname{Li}(x^\rho)$の厳密定義と部分積分評価**
>    実軸外の複素数$z = u + iv$（$v \ne 0$）に対して、$w = 0$の極を避ける水平路に沿う複素指数積分を
>
>    $$
>    \begin{aligned}
>    E_{\operatorname{sgn}(v)}(z)
>    &:= \int_{-\infty + iv}^{u + iv} \frac{e^w}{w}\,dw \\
>    &= \int_{-\infty}^{u} \frac{e^{\tau + iv}}{\tau + iv}\,d\tau
>    \end{aligned}
>    $$
>
>    と定め、$x > 1$と非自明零点$\rho = \beta + i\gamma$（$\gamma \ne 0$）に対し$\operatorname{Li}(x^\rho) := E_{\operatorname{sgn}(\gamma)}(\rho\log x)$と定義する。このとき$t > 1$について$\frac{d}{dt}\operatorname{Li}(t^\rho) = \frac{t^{\rho - 1}}{\log t}$が成り立ち、さらに部分積分により
>
>    $$
>    \begin{aligned}
>    \operatorname{Li}(x^\rho) &= \frac{x^\rho}{\rho\log x} + R_\rho(x), \\
>    \bigl\lvert R_\rho(x)\bigr\rvert &\le \frac{x^\beta}{\gamma^2(\log x)^2}
>    \end{aligned}
>    $$
>
>    が成立する。
> 2. **リーマンの$\Pi_0(x)$明示公式（全$x > 1$、定数項$-\log 2$の厳密確定）**
>    すべての実数$x > 1$に対して対称和の極限$\lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \operatorname{Li}(x^\rho)$が存在し、次の等式が成り立つ：
>
>    $$
>    \begin{aligned}
>    \Pi_0(x)
>    &= \operatorname{li}(x) - \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \operatorname{Li}(x^\rho) \\
>    &\quad - \log 2 + \int_x^\infty \frac{dt}{t(t^2 - 1)\log t}.
>    \end{aligned}
>    $$
>
>    注：リーマン原論文[`[Rie1859]`](../references/bibliography.md#bib-rie1859)・英訳[`[Wilk]`](../references/bibliography.md#bib-wilk) p. 8が最終式に記した定数項は原論文の記号で$+\log\xi(0)$、すなわち現代記号の$\log\Xi(0) = \log\xi(\frac{1}{2})$にあたり、本書の定数項$-\log 2$（$= \log\lvert\zeta(0)\rvert$、現代の完備化関数では$\log\xi(0) = \log\frac{1}{2}$）とは異なるため混同してはならない。後世の厳密化としては、フォン・マンゴルトが1895年に$\psi_0(x)$の明示公式を証明し、1905年に零点個数公式$N(T)$の誤差評価を確立した（それぞれ[`[Man1895]`](../references/bibliography.md#bib-man1895), [`[Man1905]`](../references/bibliography.md#bib-man1905)；解説は[`[Edw74]`](../references/bibliography.md#bib-edw74)）。
> 3. **リーマンのグラム級数$R(x)$の収束と滑らかさ**
>    **グラム級数**（Gram series）と呼ばれるべき級数
>
>    $$
>    R(x)
>    := 1 + \sum_{k = 1}^{\infty} \frac{(\log x)^k}{k \cdot k!\,\zeta(k + 1)}
>    $$
>
>    はすべての$x > 0$に対して絶対収束し（任意のコンパクト区間$[a, b] \subset (0, \infty)$上で絶対かつ一様収束し）、$(0, \infty)$上の$C^\infty$級関数を定める。
>
>    注：有限和のメビウス反転（<!--ref:riemann-1859#lem-28-1|第{n}章 補題 {n}.1-->[第28章 補題 28.1](./ch28-reading-riemann-1859.md#lem-28-1)<!--/ref--> (1)）において$\Pi_0(t)$を主要項$\operatorname{li}(t)$に置き換え、$x > 1$に対して上限$m = \lfloor\log_2 x\rfloor$まで足した**有限和近似**
>
>    $$
>    \sum_{m = 1}^{\lfloor\log_2 x\rfloor} \frac{\mu(m)}{m}\,\operatorname{li}(x^{1/m})
>    $$
>
>    （$1 < x < 2$では空和$= 0$であり、$x \ge 2$で第1項$\operatorname{li}(x)$、$x \ge 4$で第2項$-\frac{1}{2}\operatorname{li}(x^{1/2})$、$x \ge 8$で第3項$-\frac{1}{3}\operatorname{li}(x^{1/3})$が現れる）は$R(x)$とは別の関数である。無限和$\lim_{M \to \infty}\sum_{m=1}^M \frac{\mu(m)}{m}\operatorname{li}(x^{1/m})$が2つの条件収束級数恒等式のもとで$R(x)$と結びつく仕組みは<!--ex:riemann-prime-formula#exr-29-1|問題 {n}.1-->[問題 29.1](../exercises/ex29.md#exr-29-1)<!--/ex-->で調べる。

**証明.** **(1)** $\tau \le u$上で$\lvert\frac{e^{\tau + iv}}{\tau + iv}\rvert \le \frac{e^\tau}{\lvert v\rvert}$ゆえ広義積分は絶対収束する。部分積分を$[A, u]$（$A < u$）上で実行し$A \to -\infty$とすると、

$$
\begin{aligned}
\int_{-\infty}^{u} \frac{e^{\tau + iv}}{\tau + iv}\,d\tau
&= \left[\frac{e^{\tau + iv}}{\tau + iv}\right]_{-\infty}^{u} + \int_{-\infty}^{u} \frac{e^{\tau + iv}}{(\tau + iv)^2}\,d\tau \\
&= \frac{e^{u + iv}}{u + iv} + \int_{-\infty}^{u} \frac{e^{\tau + iv}}{(\tau + iv)^2}\,d\tau
\end{aligned}
$$

が得られる。$z = \rho\log x$（$u = \beta\log x,\ v = \gamma\log x$）とおくと主項は$\frac{x^\rho}{\rho\log x}$、残余項は

$$
\begin{aligned}
\lvert R_\rho(x)\rvert
&\le \int_{-\infty}^{\beta\log x} \frac{e^\tau}{\gamma^2(\log x)^2}\,d\tau \\
&= \frac{x^\beta}{\gamma^2(\log x)^2}
\end{aligned}
$$

で抑えられる。

次に$E_\pm(z)$が開半平面$H_\pm := \{z \in \mathbb{C} : \pm\operatorname{Im}(z) > 0\}$上で正則かつ$E_\pm'(z) = \frac{e^z}{z}$を満たすことを確認する。任意の2点$z_0 = u_0 + iv_0,\ z = u + iv \in H_\pm$に対し、$\delta := \min(\lvert v_0\rvert, \lvert v\rvert) > 0$とおく。十分大きい$R > \max(\lvert u_0\rvert, \lvert u\rvert)$をとると、水平線分$[-R + iv_0, z_0]$、線分$[z_0, z]$、水平線分$[z, -R + iv]$、および**左端を結ぶ垂直線分$[-R + iv, -R + iv_0]$**から成る閉折れ線は全体が$\{\pm\operatorname{Im}(w) \ge \delta\}$に収まって極$w = 0$を含まないため、コーシーの積分定理（<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->）よりその周回積分は$0$である。左端の垂直線分$w = -R + iy$（$y$は$v$と$v_0$の間）上では$\lvert\frac{e^w}{w}\rvert \le \frac{e^{-R}}{\delta}$ゆえ、その積分の絶対値は

$$
\begin{aligned}
\left\lvert\int_{-R + iv}^{-R + iv_0} \frac{e^w}{w}\,dw\right\rvert
&\le \frac{\lvert v - v_0\rvert}{\delta}\,e^{-R} \\
&\xrightarrow{R \to \infty} 0
\end{aligned}
$$

と消滅する。したがって$R \to \infty$とすれば$E_\pm(z) - E_\pm(z_0) = \int_{z_0}^z \frac{e^w}{w}\,dw$が得られ、$E_\pm$は$H_\pm$上で正則かつ$E_\pm'(z) = \frac{e^z}{z}$である。よって連鎖律から、すべての$t > 1$に対し$\frac{d}{dt}\operatorname{Li}(t^\rho) = \frac{d}{dt}E_{\operatorname{sgn}(\gamma)}(\rho\log t) = \frac{e^{\rho\log t}}{\rho\log t}\cdot\frac{\rho}{t} = \frac{t^{\rho - 1}}{\log t}$を得る。

**(2)** 任意の実数$x > 1$を固定する。まず実パラメータ$v \ge 0,\ v \ne 1$を固定して重み付き階段和

$$
A_v(x) := \sum_{n \le x}{}' \Lambda(n)\,n^{-v}
$$

の明示公式を導き、続いて両辺を$v \in [0, \infty)$で積分することで、$1 < x < 2$を含めすべての$x > 1$に対して定数項$-\log 2$まで一挙に確定させよう。

**ステップ1（$A_v(x)$の打ち切りペロン公式と変数置換）.**
実数$v \ge 0,\ v \ne 1$を固定する。係数$a_n := \Lambda(n)n^{-v}$のディリクレ級数は$\operatorname{Re}(w) > 1 - v$（とくに$c := 2$）で絶対収束して$F_v(w) = \sum_{n=1}^\infty \Lambda(n)n^{-(w + v)} = -\frac{\zeta'(w + v)}{\zeta(w + v)}$に一致する。<!--ref:perron-distributions#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref--> (1)を$c = 2$および係数$a_n = \Lambda(n)n^{-v}$に適用すると、任意の$T \ge 2$に対して

$$
\begin{aligned}
A_v(x)
&= \frac{1}{2\pi i}\int_{2 - iT}^{2 + iT} \left(-\frac{\zeta'(w + v)}{\zeta(w + v)}\right)\frac{x^w}{w}\,dw \\
&\quad + E_v(x, T)
\end{aligned}
$$

が成り立つ。固定した$x > 1$に対して$\delta_x := \min\{\lvert\log(x/n)\rvert : n \ge 2,\ n \ne x\} > 0$（$1 < x < 2$では$\delta_x = \log(2/x) > 0$）ゆえ、誤差項は

$$
\begin{aligned}
\bigl\lvert E_v(x, T)\bigr\rvert
&\le \frac{x^2}{\pi T\delta_x}\sum_{n = 2}^{\infty} \frac{\Lambda(n)}{n^{2 + v}} \\
&\quad + \frac{2\Lambda(x)x^{-v}}{\pi T} \\
&= O_{x, v}\!\left(\frac{1}{T}\right)
\end{aligned}
$$

（$x \notin \mathbb{N}$のとき$\Lambda(x) := 0$）と抑えられる。ここで積分の変数を$s = w + v$（すなわち$w = s - v$）と置換すれば、積分路は直線$\operatorname{Re}(s) = v + 2$に移って

$$
\begin{aligned}
A_v(x)
&= \frac{1}{2\pi i}\int_{v + 2 - iT}^{v + 2 + iT} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^{s - v}}{s - v}\,ds \\
&\quad + O_{x, v}\!\left(\frac{1}{T}\right)
\end{aligned}
$$

を得る。

**ステップ2（長方形移動による$A_v(x)$の明示公式）.**
任意の$T \ge 2$に対し<!--ref:perron-distributions#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](./ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref--> (2)の良い高さ$T_* \in (T, T + 1)$をとり、ステップ1を高さ$T_*$で適用する（$T_* \asymp T$ゆえ誤差は依然$O_{x, v}(1/T)$）。任意の自然数$K \in \mathbb{N}$に対して、右辺$\operatorname{Re}(s) = v + 2$、左辺$\operatorname{Re}(s) = -(2K + 1)$、上下の水平辺$\operatorname{Im}(s) = \pm T_*$で囲まれた正の向きの長方形$\Gamma_{K, T_*}^v$を考え、被積分関数$g_v(s) := \bigl(-\frac{\zeta'(s)}{\zeta(s)}\bigr)\frac{x^{s - v}}{s - v}$に留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）を適用する。

$v \ge 0,\ v \ne 1$であり、さらに<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)より実軸$[0, \infty)$上に$\zeta(s)$の零点はないため、$\Gamma_{K, T_*}^v$の境界上に極はなく、内部の特異点はすべて1位の極（または$s = v$での可除特異点）に限られる（$v = 1$のときだけ$s = 1$と$s = v$の2つの極が合流して2位の極になる）。各特異点の留数は次の通りである：

- $s = 1$：$-\frac{\zeta'(s)}{\zeta(s)} = \frac{1}{s - 1} + O(1)$より留数$\dfrac{x^{1 - v}}{1 - v}$。
- $s = v$：$-\frac{\zeta'(s)}{\zeta(s)}$は$s = v$で正則ゆえ$s = v$は単純極の候補である（仮に対数微分$-\frac{\zeta'(v)}{\zeta(v)}$が$0$なら可除特異点となって留数$0$となるが、いずれの場合も以下の留数式は同じ$-\dfrac{\zeta'(v)}{\zeta(v)}$で与えられる）。
- 非自明零点$\rho = \beta + i\gamma$（$\lvert\gamma\rvert < T_*$）：$\gamma \ne 0$ゆえ$\rho \ne v$であり、$\rho$の重複度を$m_\rho$とすれば留数は$-\dfrac{m_\rho x^{\rho - v}}{\rho - v}$となる（以下の零点和では重複度込みで数えることにより$-\dfrac{x^{\rho - v}}{\rho - v}$の和として表す）。
- 自明零点$s = -2k$（$1 \le k \le K$）：<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->より単純零点ゆえ、留数$-\dfrac{x^{-2k - v}}{-2k - v} = +\dfrac{x^{-2k - v}}{2k + v}$。

残りの3辺の積分を<!--ref:perron-distributions#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-perron-formula-and-horizontal-contours.md#lem-26-2)<!--/ref-->の証明と同様に評価しよう：

- **左垂直辺**
  $s = -(2K + 1) + it$（$-T_* \le t \le T_*$）では$v \ge 0$より$\lvert s - v\rvert \ge 2K + 1 + v \ge 2K + 1$。同補題の証明で得た$\lvert\zeta'(s)/\zeta(s)\rvert \le C_2\log(\lvert s\rvert + 2)$（ここで$\lvert s\rvert \le 2K + 1 + T_*$）より、左垂直辺の積分の絶対値は高々$\frac{C_2 T_*}{\pi(2K + 1)}\log(2K + 3 + T_*)x^{-(2K + 1) - v}$となり、固定した$x > 1$に対し$K \to \infty$で$0$に収束する。
- **上下の水平辺**
  $[-(2K + 1), v + 2] \pm i T_*$では全区間で分母は$\lvert s - v\rvert \ge T_* > T$を満たす。
  - $\sigma \in [-(2K + 1), -1]$では同補題の証明と同じく$\lvert\zeta'(s)/\zeta(s)\rvert \le C_2(\log(3T) + \lvert\sigma\rvert)$より、$u = -\sigma \ge 1$として$\frac{C_2 x^{-v}}{2\pi T}\int_1^\infty (\log(3T) + u)x^{-u}\,du = O_{x, v}\!\left(\frac{\log T}{T}\right)$（$K$に依らず一様）。
  - $\sigma \in [-1, 2]$では<!--ref:perron-distributions#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](./ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref--> (2)より$\lvert\zeta'(s)/\zeta(s)\rvert \le C_1(\log T)^2$ゆえ、$\frac{C_1(\log T)^2 x^{-v}}{2\pi T}\int_{-1}^2 x^\sigma\,d\sigma = O_{x, v}\!\left(\frac{(\log T)^2}{T}\right)$。
  - $\sigma \in [2, v + 2]$（$v > 0$のとき）では$\lvert\zeta'(s)/\zeta(s)\rvert \le \sum_{n=2}^\infty \Lambda(n)n^{-2} = -\frac{\zeta'(2)}{\zeta(2)}$と有界であるから、$\frac{1}{2\pi T}\bigl(-\frac{\zeta'(2)}{\zeta(2)}\bigr)\int_2^{v + 2} x^{\sigma - v}\,d\sigma \le \frac{1}{2\pi T}\bigl(-\frac{\zeta'(2)}{\zeta(2)}\bigr)\frac{x^2}{\log x} = O_x\!\left(\frac{1}{T}\right)$。

したがってまず$K \to \infty$をとると左垂直辺は消え、自明零点和は$\sum_{k=1}^\infty \frac{x^{-2k - v}}{2k + v}$に絶対収束する。さらに$T < \lvert\gamma\rvert < T_* < T + 1$の端の零点は<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)より$O(\log T)$個以下であり、各項は$0 \le \beta \le 1$および$\lvert\rho - v\rvert \ge \lvert\gamma\rvert > T$ゆえ$\lvert x^{\rho - v}/(\rho - v)\rvert \le x^{1 - v}/T$で抑えられるため、和の範囲を$\lvert\gamma\rvert \le T$に戻す誤差は$O_{x, v}\!\left(\frac{\log T}{T}\right)$に収まる。最後に$T \to \infty$の極限をとれば、すべての$v \ge 0,\ v \ne 1$に対して

$$
\begin{aligned}
A_v(x)
&= \frac{x^{1 - v}}{1 - v} - \frac{\zeta'(v)}{\zeta(v)} \\
&\quad - \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \frac{x^{\rho - v}}{\rho - v}
+ \sum_{k = 1}^{\infty} \frac{x^{-2k - v}}{2k + v}
\end{aligned}
$$

が成立する（とくに$v = 0$のとき<!--ref:explicit-formula#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref-->に一致する）。

**ステップ3（$v \in [0, \infty)$での積分と各項の厳密評価）.**
任意の$\varepsilon \in (0, \frac{1}{2})$と$V > 2$をとり、ステップ2の等式の両辺を$v = 1$の前後を対称に抜いた区間$I_{\varepsilon, V} := [0, 1 - \varepsilon] \cup [1 + \varepsilon, V]$上で積分し、まず$\varepsilon \to 0+$、次に$V \to \infty$の極限をとる。各項を順に調べよう：

1. **左辺$A_v(x)$の積分**
   固定した$x > 1$に対して$A_v(x) = \sum'_{2 \le n \le x}\Lambda(n)n^{-v}$は有限和（$1 < x < 2$では恒等的に$0$）かつ各$n \ge 2$で$\int_0^\infty n^{-v}\,dv = \frac{1}{\log n}$であるから、

   $$
   \begin{aligned}
   \lim_{V \to \infty}\lim_{\varepsilon \to 0+} \int_{I_{\varepsilon, V}} A_v(x)\,dv
   &= \int_0^\infty A_v(x)\,dv \\
   &= \sum_{2 \le n \le x}{}' \frac{\Lambda(n)}{\log n} \\
   &= \Pi_0(x).
   \end{aligned}
   $$

2. **第1項$\frac{x^{1 - v}}{1 - v}$の積分（主値$\operatorname{li}(x)$の出現）**
   置換$t = x^{1 - v}$（$\log t = (1 - v)\log x,\ \frac{x^{1 - v}}{1 - v}\,dv = -\frac{dt}{\log t}$）を行うと、

   $$
   \int_{I_{\varepsilon, V}} \frac{x^{1 - v}}{1 - v}\,dv
   = \int_{x^{1 - V}}^{x^{-\varepsilon}} \frac{dt}{\log t}
   + \int_{x^{\varepsilon}}^{x} \frac{dt}{\log t}
   $$

   となる。ここで穴$(x^{-\varepsilon}, x^\varepsilon)$の両幅$\delta_-(\varepsilon) := 1 - x^{-\varepsilon}$と$\delta_+(\varepsilon) := x^\varepsilon - 1$は$\delta_-(\varepsilon) < \delta_+(\varepsilon)$かつ比$\frac{\delta_+(\varepsilon)}{\delta_-(\varepsilon)} = x^\varepsilon \xrightarrow{\varepsilon \to 0+} 1$を満たす。実際、$\eta := \delta_-(\varepsilon) = 1 - x^{-\varepsilon}$とおき、すべての$t > 1$で成り立つ初等不等式$\log t = -\log\!\bigl(1 - \frac{t - 1}{t}\bigr) \ge \frac{t - 1}{t}$（すなわち$\frac{1}{\log t} \le \frac{t}{t - 1}$）を用いると、

   $$
   \begin{aligned}
   0
   < \int_{1 + \eta}^{x^\varepsilon} \frac{dt}{\log t}
   &\le x^\varepsilon \int_{1 + \eta}^{x^\varepsilon} \frac{dt}{t - 1} \\
   &= x^\varepsilon \log\!\left(\frac{x^\varepsilon - 1}{1 - x^{-\varepsilon}}\right) \\
   &= \varepsilon x^\varepsilon \log x
   \xrightarrow{\varepsilon \to 0+} 0
   \end{aligned}
   $$

   である。したがって$\varepsilon \to 0+$の極限は標準の対称主値と完全に一致し、続けて$V \to \infty$（$x^{1 - V} \to 0+$）をとれば、

   $$
   \begin{aligned}
   \lim_{V \to \infty}\lim_{\varepsilon \to 0+} \int_{I_{\varepsilon, V}} \frac{x^{1 - v}}{1 - v}\,dv
   &= \mathrm{p.v.}\int_0^x \frac{dt}{\log t} \\
   &= \operatorname{li}(x).
   \end{aligned}
   $$

3. **第2項$-\frac{\zeta'(v)}{\zeta(v)}$の積分（定数項$-\log 2$の確定）**
   <!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)および<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->より$[0, 1)$上で$\zeta(v) < 0$、また$(1, \infty)$上で$\zeta(v) = \sum_{n=1}^\infty n^{-v} > 1 > 0$であって$[0, 1) \cup (1, \infty)$上に零点はない。よって各区間で$-\frac{\zeta'(v)}{\zeta(v)} = \frac{d}{dv}\bigl(-\log\lvert\zeta(v)\rvert\bigr)$を積分すると、

   $$
   \begin{aligned}
   \int_{I_{\varepsilon, V}} \left(-\frac{\zeta'(v)}{\zeta(v)}\right)dv
   &= \Bigl[-\log\lvert\zeta(v)\rvert\Bigr]_0^{1 - \varepsilon}
   + \Bigl[-\log\lvert\zeta(v)\rvert\Bigr]_{1 + \varepsilon}^{V} \\
   &= \log\lvert\zeta(0)\rvert - \log\zeta(V) \\
   &\quad + \log\left\lvert\frac{\zeta(1 + \varepsilon)}{\zeta(1 - \varepsilon)}\right\rvert.
   \end{aligned}
   $$

   <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)の単純極$\lim_{s \to 1}(s - 1)\zeta(s) = 1$より、$v = 1$の両側で

   $$
   \begin{aligned}
   \left\lvert\frac{\zeta(1 + \varepsilon)}{\zeta(1 - \varepsilon)}\right\rvert
   &= \left\lvert\frac{\varepsilon\,\zeta(1 + \varepsilon)}{(-\varepsilon)\,\zeta(1 - \varepsilon)}\right\rvert \\
   &\xrightarrow{\varepsilon \to 0+} 1
   \end{aligned}
   $$

   となって極の対数発散が相殺する。さらに<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->より$\zeta(0) = -\frac{1}{2}$ゆえ$\log\lvert\zeta(0)\rvert = -\log 2$であり、<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1)より$\lim_{V \to \infty}\zeta(V) = 1$ゆえ$\lim_{V \to \infty}\log\zeta(V) = 0$となる。以上より

   $$
   \lim_{V \to \infty}\lim_{\varepsilon \to 0+} \int_{I_{\varepsilon, V}} \left(-\frac{\zeta'(v)}{\zeta(v)}\right)dv
   = -\log 2.
   $$

4. **第3項（非自明零点の和）の積分**
   すべての非自明零点$\rho = \beta + i\gamma$とすべての$v \ge 0$に対して$\frac{1}{\rho - v} = \frac{1}{\rho} + \frac{v}{\rho(\rho - v)}$と分解する。まず<!--ref:explicit-formula#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref--> (1)より、$v$に依らない対称和の極限$S_0(x) := \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T}\frac{x^\rho}{\rho}$は有限値として存在する。一方、第2の部分の一般項$u_\rho(v) := \frac{v x^{\rho - v}}{\rho(\rho - v)}$を評価しよう。<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)よりすべての非自明零点は$0 \le \beta \le 1$かつ$\gamma \ne 0$を満たす。また<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1)より非自明零点は少なくとも1つ存在するので、1つ選んで$\rho_* = \beta_* + i\gamma_*$とおき$H := \lvert\gamma_*\rvert > 0$とする。有界閉領域$[0, 1] \times [-H, H]$内の零点は零点の孤立性（<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）より有限個かつ$\rho_*$を含むため非空であり、その高さ以下の有限個の中で最小をとることで正の最小値$\gamma_0 := \min_{\lvert\gamma\rvert \le H}\lvert\gamma\rvert = \min_\rho \lvert\gamma\rvert > 0$が存在する。ゆえに$c_* := \min\!\bigl(\frac{1}{\sqrt{2}}, \frac{\gamma_0}{\sqrt{2}}\bigr) > 0$とおくと、すべての$\rho$とすべての$v \ge 0$に対して$\lvert\rho - v\rvert \ge \lvert\gamma\rvert \ge c_*\lvert\rho\rvert$が成り立つ。これと$\lvert x^\rho\rvert = x^\beta \le x$より、すべての$v \ge 0$で

   $$
   \bigl\lvert u_\rho(v)\bigr\rvert
   \le \frac{x}{c_*}\,\frac{v x^{-v}}{\lvert\rho\rvert^2}.
   $$

   ここで<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (1)より$\sum_\rho \lvert\rho\rvert^{-2} < \infty$、また$\int_0^\infty v x^{-v}\,dv = \frac{1}{(\log x)^2}$かつ$[0, \infty)$上で$v x^{-v} \le \frac{1}{e\log x}$であるから、

   $$
   \begin{aligned}
   \sum_{\rho} \int_0^\infty \bigl\lvert u_\rho(v)\bigr\rvert\,dv
   &\le \frac{x}{c_*(\log x)^2}\sum_{\rho} \frac{1}{\lvert\rho\rvert^2} \\
   &< \infty
   \end{aligned}
   $$

   であり、同時に級数$\sum_\rho u_\rho(v)$は$[0, \infty)$全体（とくに任意の有界閉区間上）で絶対かつ一様収束して連続関数を定める。よってすべての$v \ge 0$で

   $$
   \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \frac{x^{\rho - v}}{\rho - v}
   = x^{-v}S_0(x) + \sum_{\rho} u_\rho(v)
   $$

   は$[0, \infty)$上の連続かつ絶対可積分な関数となり（$v = 1$に特異点はない）、$I_{\varepsilon, V}$上の積分の2段階極限$\lim_{V\to\infty}\lim_{\varepsilon\to 0+}$は通常の広義積分$\int_0^\infty$に一致する。第2項に<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->を適用して無限和と積分を交換すると、

   $$
   \begin{aligned}
   \int_0^\infty \left(\lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T}\frac{x^{\rho - v}}{\rho - v}\right)dv
   &= \frac{S_0(x)}{\log x} + \sum_{\rho} \int_0^\infty \frac{v x^{\rho - v}}{\rho(\rho - v)}\,dv \\
   &= \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \biggl(\int_0^\infty \frac{x^{\rho - v}}{\rho}\,dv \\
   &\qquad + \int_0^\infty \frac{v x^{\rho - v}}{\rho(\rho - v)}\,dv\biggr) \\
   &= \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \int_0^\infty \frac{x^{\rho - v}}{\rho - v}\,dv.
   \end{aligned}
   $$

   各零点$\rho = \beta + i\gamma$の積分において$w = (\rho - v)\log x$（$\tau = (\beta - v)\log x$は$\beta\log x$から$-\infty$へ動き、$\frac{dv}{\rho - v} = -\frac{dw}{w}$）と変数変換すれば、

   $$
   \begin{aligned}
   \int_0^\infty \frac{x^{\rho - v}}{\rho - v}\,dv
   &= \int_{-\infty + i\gamma\log x}^{\rho\log x} \frac{e^w}{w}\,dw \\
   &= E_{\operatorname{sgn}(\gamma)}(\rho\log x) \\
   &= \operatorname{Li}(x^\rho)
   \end{aligned}
   $$

   となる。したがって元の式のマイナス符号と合わせて$-\lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T}\operatorname{Li}(x^\rho)$を得る（極限の存在も同時に従う）。

5. **第4項（自明零点項）の積分**
   各$k \ge 1$と$v \ge 0$に対して正の連続関数$w_k(v) := \frac{x^{-2k - v}}{2k + v}$を考える。$[0, \infty)$上で$0 < w_k(v) \le \frac{x^{-2k}}{2k}x^{-v} \le x^{-2k}$かつ$\sum_{k=1}^\infty x^{-2k} = \frac{1}{x^2 - 1} < \infty$ゆえ、級数$\sum_{k=1}^\infty w_k(v)$は$[0, \infty)$上で一様収束して連続であり、さらに$\sum_{k=1}^\infty \int_0^\infty w_k(v)\,dv \le \sum_{k=1}^\infty \frac{x^{-2k}}{2k\log x} = -\frac{\log(1 - x^{-2})}{2\log x} < \infty$である。また各項の積分で変数変換$t = x^{1 + v/(2k)}$（$v = 0 \implies t = x,\ v \to \infty \implies t \to \infty,\ \log t = \frac{2k + v}{2k}\log x,\ \frac{dt}{t} = \frac{\log x}{2k}\,dv,\ t^{-2k} = x^{-2k - v}$）を行えば、

   $$
   \int_0^\infty \frac{x^{-2k - v}}{2k + v}\,dv
   = \int_x^\infty \frac{t^{-2k - 1}}{\log t}\,dt.
   $$

   $t \in [x, \infty)$上でも$0 < \frac{t^{-2k - 1}}{\log t} \le \frac{x^{-2k - 1}}{\log x}$ゆえ一様収束し、かつ絶対積分の総和は上と同じ有限値である。したがって<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->を2度適用し、幾何級数の和$\sum_{k=1}^\infty t^{-2k - 1} = \frac{t^{-3}}{1 - t^{-2}} = \frac{1}{t(t^2 - 1)}$を代入すれば、

   $$
   \begin{aligned}
   \int_0^\infty \left(\sum_{k = 1}^{\infty} \frac{x^{-2k - v}}{2k + v}\right)dv
   &= \sum_{k = 1}^{\infty} \int_x^\infty \frac{t^{-2k - 1}}{\log t}\,dt \\
   &= \int_x^\infty \left(\sum_{k = 1}^{\infty} t^{-2k - 1}\right)\frac{dt}{\log t} \\
   &= \int_x^\infty \frac{dt}{t(t^2 - 1)\log t} > 0
   \end{aligned}
   $$

   を得る（正の積分として符号も確定する）。

以上1〜5を合算することで、すべての$x > 1$に対して(2)の明示公式と定数項$-\log 2$が完全に証明された。

**(3)** すべての整数$k \ge 1$に対して$\zeta(k + 1) = \sum_{n=1}^\infty n^{-k - 1} > 1$であるから、各$x > 0$に対して

$$
\left\lvert \frac{(\log x)^k}{k \cdot k!\,\zeta(k + 1)}\right\rvert
\le \frac{\lvert\log x\rvert^k}{k!}
$$

が成り立つ。任意の有界閉区間$[a, b] \subset (0, \infty)$上で$L := \max(\lvert\log a\rvert, \lvert\log b\rvert) < \infty$とおくと$\sum_{k=1}^\infty \frac{L^k}{k!} = e^L - 1 < \infty$であるから、ワイエルシュトラスのM判定法（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (1)）により、$u = \log x$に関するべき級数$1 + \sum_{k=1}^\infty \frac{u^k}{k\cdot k!\,\zeta(k+1)}$は$\mathbb{R}$の任意の有界閉区間上で絶対かつ一様収束し、収束半径$\infty$のべき級数として$u \in \mathbb{R}$の$C^\infty$級関数を定める。合成$u = \log x \in C^\infty((0, \infty))$より、グラム級数$R(x)$は$(0, \infty)$上で絶対収束し、$C^\infty((0, \infty))$級である。

なお有限和近似$\sum_{m=1}^{\lfloor\log_2 x\rfloor} \frac{\mu(m)}{m}\operatorname{li}(x^{1/m})$は$R(x)$とは異なる関数であるが、その第2項$-\frac{1}{2}\operatorname{li}(x^{1/2})$はたとえば$x = 10^6$で$-\frac{1}{2}\operatorname{li}(10^3) \approx -88.8$のように負の大きな補正項として働く（こうした補正項の存在が、小さい$x$の範囲で$\pi(x) < \operatorname{li}(x)$が観察されやすい一つの発見的な目安になる。ただし非自明零点の和が振動するため、どの$x$でも常に近似が改善されることや$\pi(x) - \operatorname{li}(x)$の符号の偏りが常に消えることは保証されない）。$\blacksquare$

<a id="fig-29-01"></a>
::: figure fig-29-01 対話型図解 29.1：$\pi(x)$、$\operatorname{li}(x)$（主値）、およびリーマンの近似関数$R(x)$の比較
1. 比較区間を小規模$[10, 1000]$（$\pi(x)$は篩による右連続の厳密階段、誤差は素数位置で跳ぶ折れ線近似）、中規模$[10^2, 10^5]$（等間隔201標本）、対数スケール$[10^2, 10^6]$（既定・対数等間隔201標本）で切り替え、実際の素数個数$\pi(x)$に対して、実主値$\operatorname{li}(x)$、2項近似$\operatorname{li}_2(x) = \operatorname{li}(x) - \frac{1}{2}\operatorname{li}(\sqrt{x})$、およびリーマンのグラム級数$R(x)$（いずれも45項打切り近似）がこの有限範囲でどのように追尾するかを比較しよう。
2. 座標軸モードを「絶対値グラフ（左：個数 / 右：誤差）」と「誤差プロット（左：全体 / 右：ゼロ近傍拡大、または2項近似と$R(x)$非表示時は$\operatorname{li}(x)$の相対誤差を百分率で表示）」で切り替え、すべて$\text{近似}(x) - \pi(x)$の符号で統一した差と$\pi(x)$で割った相対誤差を調査点$x_0$で読み取ろう。観察範囲での$-\frac{1}{2}\operatorname{li}(\sqrt{x})$水準の偏りと$R(x) - \pi(x)$のゼロ軸近傍の振動を確認できるが、有限範囲と45項近似による数値実験であり、すべての$x$での改善や偏りの継続を保証するものではない（厳密な証明の代わりにはならない）。
:::

---

<a id="sec-29-2"></a>
## §29.2 原論文の総括と167年残されたミッシングリンク

1859年の原論文（全集第2版で約8ページ分、[`[Rie1859]`](../references/bibliography.md#bib-rie1859), [`[Wilk]`](../references/bibliography.md#bib-wilk)）の中で、**原論文が与えた導出**と、**将来の解析学へ託した宿題**、そして**今日への到達点**を誤解なく区別して整理しておこう：

1. **1859年の原論文が与えた導出**
   ハンケル路による$\zeta(s)$の全平面有理型接続、テータ変換による$\xi(s) = \xi(1 - s)$および整関数対称表示の導出（現代の証明の収束・積分交換の補足を踏まえた定式化が<!--ref:riemann-1859#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-reading-riemann-1859.md#thm-28-1)<!--/ref-->）、および$\frac{\log\zeta(s)}{s}$と$\Pi_0(x)$の接続式。
2. **リーマンが洞察・宣言し、後世の数学者が厳密に埋めたこと（1893–1932年）**
   - $\xi(s)$のアダマール因数分解（<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->）：1893年、**ジャック・アダマール**（[`[Had1893]`](../references/bibliography.md#bib-had1893)）が整関数の位数理論で完全証明。
   - 零点個数公式$N(T)$（<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）と明示公式（<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->・本章<!--ref:riemann-prime-formula#thm-29-1|定理 {n}.1-->[定理 29.1](#thm-29-1)<!--/ref-->）：**ハンス・フォン・マンゴルト**（1895年[`[Man1895]`](../references/bibliography.md#bib-man1895), 1905年[`[Man1905]`](../references/bibliography.md#bib-man1905)；解説[`[Edw74]`](../references/bibliography.md#bib-edw74)）が1895年に$\psi_0(x)$の明示公式を証明し、1905年に$N(T)$の誤差評価を確立した（なお本章の$\Pi_0(x)$明示公式の定数項$-\log 2$は原論文の$+\log\xi(0) = \log\Xi(0)$とは異なるため混同しないよう注意を要する）。
   - 数値計算の舞台裏（リーマン＝ジーゲル公式）：1932年、**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）がゲッティンゲン大学のリーマン遺稿（*Nachlass*）から鞍点法に基づく漸近計算公式を復元・証明（[`[Sie1932]`](../references/bibliography.md#bib-sie1932)）。
3. **167年間残されたただ一つの核心：リーマン予想（1859年〜2026年）**
   「$\xi(\frac{1}{2} + it)$の零点がすべて実数である（$\operatorname{Re}(\rho) = \frac{1}{2}$）」というリーマンの予想（*sehr wahrscheinlich*）は、1896年の素数定理の証明（次章<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->）をもってしても未解決のまま167年間残り続けた。そして**2026年11月20日**に**レヴェント・アルポゲ**（Levent Alpöge）らがリーマン予想およびディリクレ$L$関数の一般化リーマン予想に対するLean 4形式証明と概説ノートを公表し（[`[Alp26]`](../references/bibliography.md#bib-alp26)）、コミュニティの整理リポジトリ（[`[LeanComm26]`](../references/bibliography.md#bib-leancomm26)）やLean FRO & Mathlib Initiativeの共同声明（[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26)）、さらには独立した証明チェッカーによる機械検証（[`[Sut26]`](../references/bibliography.md#bib-sut26)）が報告された。一方で、クレイ数学研究所（CMI）の2026年12月4日の公式声明およびミレニアム懸賞問題の公式規定（[`[CMI26]`](../references/bibliography.md#bib-cmi26)）が明示する通り、形式証明の公開とLean 4カーネル・独立チェッカーによる機械検証の報告は、人間の数学者による深い数学的理解・書き直し、査読付き学術誌での出版と査読、ならびにCMIによるミレニアム懸賞問題の正式認定とは厳密に区別される段階にある。

---

<a id="sec-29-3"></a>
## §29.3 演習問題

---

<a id="col-29-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――1859年・ベルリン学士院での「未完の設計図」とリーマン遺稿の発掘
#### 1. 通信会員選出を記念した短い論文（1859年）

1859年、恩師ディリクレの後任としてゲッティンゲン大学正教授に就任し、ベルリン科学アカデミーの通信会員に選出されたリーマンは、同年11月公刊のアカデミー月報（pp. 671–680；全集第2版pp. 145–153で約8ページ分、CMI公開の自筆稿6頁）に『与えられた数より小さい素数の個数について』（[`[Rie1859]`](../references/bibliography.md#bib-rie1859), [`[Wilk]`](../references/bibliography.md#bib-wilk)）を発表した。

複素関数論・リーマン幾何学・微分方程式論の広範な研究で知られるリーマンが公刊した整数論の論文はこの1編に限られるが、その短い紙幅の中に複素解析と素数分布を結び合わせる解析的整数論の主要課題（解析接続・関数等式・零点分布・明示公式・リーマン予想）が凝縮されている（[`[Edw74]`](../references/bibliography.md#bib-edw74)）。

#### 2. ゲッティンゲンの遺稿から復元された計算手法（1932年）

1866年に39歳でリーマンが没した後、ゲッティンゲン大学図書館所蔵の計算草稿（*Nachlass*）を1932年に精査した**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）は、リーマンが複素積分の鞍点法に通じる漸近展開、すなわち今日**リーマン＝ジーゲル公式**（Riemann–Siegel formula）と呼ばれる計算手法をすでに導出し、最初のいくつかの非自明零点の高さを数値的に手計算していたことを報告・証明した（[`[Sie1932]`](../references/bibliography.md#bib-sie1932), [`[Edw74]`](../references/bibliography.md#bib-edw74)）。リーマンが原論文に記した「*sehr wahrscheinlich*（非常に確からしい）」という言葉と並んで、遺稿には具体的な数値計算の痕跡が残されていたのである。
:::
