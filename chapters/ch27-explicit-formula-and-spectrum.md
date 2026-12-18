# 第<!--chnum:explicit-formula-->27<!--/chnum-->章 素数が奏でるスペクトル——フォン・マンゴルトの明示公式と零点波形の重ね合わせ

<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->の最後で、私たちは任意の打ち切り高さ$T \ge 2$に対してチェビシェフ階段$\psi_0(x)$を非自明零点の有限和と誤差項$O_x\!\left(\frac{(\log T)^2}{T}\right)$で表す**打ち切り明示公式**（<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->）を完成させた。

この打ち切り公式の(2)において固定した$x > 1$のもとで極限$T \to \infty$をとれば、誤差項$O_x\!\left(\frac{(\log T)^2}{T}\right)$は消えて**フォン・マンゴルトの明示公式**（von Mangoldt's explicit formula）

$$
\psi_0(x)
= x - \sum_{\rho} \frac{x^\rho}{\rho} - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2})
$$

（$x > 1$）が得られる。もっとも、<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->の段階でも打ち切り余りや自明零点項$-\frac{1}{2}\log(1 - x^{-2})$、高さ対称な打ち切り、および$\frac{\zeta'(0)}{\zeta(0)} = \log(2\pi)$への言及はすでに現れているが、この公式の成り立ちと意味を読み解くには次の$3$点を掘り下げる必要がある。第$1$に、原点留数$-\frac{\zeta'(0)}{\zeta(0)}$が$-\log(2\pi)$になる値の由来を部分分数展開と関数等式の両面から導き、自明零点の留数和$\sum_{k=1}^\infty \frac{x^{-2k}}{2k} = -\frac{1}{2}\log(1 - x^{-2})$の収束と$x \to 1+$での振る舞いを確かめることである。第$2$に、対称極限$\lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T}\frac{x^\rho}{\rho}$は項の絶対値和をとると**発散**するため項を自由には並べ替えられず、なぜ対称打ち切りの極限で素数冪$x = p^k$の跳びの中点値が再現され、素数冪を外した閉区間と跳びを含む区間とで収束の性質がどう変わるのか、その理由を解明することである。第$3$に、共役対$\rho = \beta + i\gamma$と$\overline{\rho} = \beta - i\gamma$を実関数にまとめると、$1$対の零点は対数座標$u = \log x$に沿って振動する包絡線付きの正弦波

$$
-\frac{2 x^\beta}{\sqrt{\beta^2 + \gamma^2}} \sin\!\left(\gamma\log x + \arctan\!\left(\frac{\beta}{\gamma}\right)\right)
$$

になるが、単一波の包絡線$x^\beta$の見かけの大きさと無限和全体の誤差評価とをどこまで区別できるかを整理する必要がある。本章ではこれら$3$点を順に解き明かし、素数分布の揺らぎと零点スペクトルの関係を定量的に捉えよう。

---

<a id="sec-27-1"></a>
## §27.1 自明零点の留数和と定数項$-\log(2\pi)$の確認

::: prereq
### オイラー定数・$\zeta(s)$の複素延長・$\Gamma$の無限積と$\zeta(0)$ | <!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:gamma-function#thm-12-2|第{n}章 §{n}.2 定理 {n}.2-->[第12章 §12.2 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->・<!--ref:continuation#thm-13-2|第{n}章 §{n}.3 定理 {n}.2-->[第13章 §13.3 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->
実軸上の$\gamma_{\mathrm{E}} = 1 - I(1)$、$\operatorname{Re}(s) > 0$へ正則に延びる$(s - 1)\zeta(s) = s - s(s - 1)I(s)$、$\Gamma'(1)/\Gamma(1) = -\gamma_{\mathrm{E}}$、および$\zeta(0) = -\frac{1}{2}$。
### 関数等式と$\zeta'/\zeta$の部分分数展開 | <!--ref:functional-equation#thm-14-1|第{n}章 §{n}.1 定理 {n}.1-->[第14章 §14.1 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->・<!--ref:zeros#thm-17-2|第{n}章 §{n}.2 定理 {n}.2-->[第17章 §17.2 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->
非対称形関数等式と$\zeta'(s)/\zeta(s)$の大域部分分数展開。
:::

明示公式の右辺に現れる2つの低次項（原点$s = 0$での留数$-\frac{\zeta'(0)}{\zeta(0)}$と自明零点の寄与$\sum_{k=1}^\infty \frac{x^{-2k}}{2k}$）をまず整理しよう。<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->の部分分数展開からも、また関数等式の直接微分からも、まったく同じ値が2通りの美しい計算で確認できる<!--mn:mn-27-1-->。

::: margin mn-27-1 | 原点の値$\zeta'(0)$とゼータ正規化 | 2通りの美しい計算で確認
$\zeta(0) = -\frac{1}{2}$かつ$\frac{\zeta'(0)}{\zeta(0)} = \log(2\pi)$ですから、ただちに$\zeta'(0) = -\frac{1}{2}\log(2\pi)$も得られます。$\operatorname{Re}(s) > 1$における$\zeta'(s) = -\sum_{n=1}^\infty (\log n)n^{-s}$との形式的な対応から、符号を反転した$-\zeta'(0) = \frac{1}{2}\log(2\pi)$は「すべての正の整数の対数の和$\sum_{n=1}^\infty \log n$のゼータ正規化値」として数理物理学（カシミール効果や行列式正規化）にも登場する有名な定数です。
:::

<a id="lem-27-1"></a>
> **補題 27.1（原点定数$-\frac{\zeta'(0)}{\zeta(0)} = -\log(2\pi)$と自明零点の留数和）**
> 1. **原点の対数微分と導関数値**
>
>    $$
>    \begin{aligned}
>    \frac{\zeta'(0)}{\zeta(0)} &= \log(2\pi), \\
>    \zeta'(0) &= -\frac{1}{2}\log(2\pi).
>    \end{aligned}
>    $$
>
> 2. **自明零点の無限和の閉形式**
>    すべての$x > 1$に対して、級数$\sum_{k = 1}^\infty \frac{x^{-2k}}{2k}$は絶対収束し（任意の$a > 1$に対し$[a, \infty)$上で一様収束）、厳密に
>
>    $$
>    \sum_{k = 1}^{\infty} \frac{x^{-2k}}{2k}
>    = -\frac{1}{2}\log(1 - x^{-2})
>    > 0
>    $$
>
>    に等しい。

**証明.** **(1) 証明1（部分分数展開からの直接代入）.** <!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref--> (3)の第2式によれば、領域$\Omega_\zeta = \mathbb{C} \setminus (\{1\} \cup \{-2n : n \in \mathbb{N}\} \cup Z_\xi)$上のすべての点$s$において

$$
\begin{aligned}
\frac{\zeta'(s)}{\zeta(s)}
&= \log(2\pi) - 1 - \frac{1}{s - 1} \\
&\quad + \sum_{n = 1}^{\infty} \left(\frac{1}{s + 2n} - \frac{1}{2n}\right) \\
&\quad + \sum_{\rho} \left(\frac{1}{s - \rho} + \frac{1}{\rho}\right)
\end{aligned}
$$

が成り立つ。$s = 0$は極でも零点でもない（$\zeta(0) = -\frac{1}{2} \ne 0$ゆえ$0 \in \Omega_\zeta$）から、直接$s = 0$を代入することができる。すると$-1 - \frac{1}{0 - 1} = 0$、およびすべての項で$\frac{1}{0 + 2n} - \frac{1}{2n} = 0$、$\frac{1}{0 - \rho} + \frac{1}{\rho} = 0$が消え去り、ただ一行で

$$
\frac{\zeta'(0)}{\zeta(0)} = \log(2\pi)
$$

を得る。さらに<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->より$\zeta(0) = -\frac{1}{2}$ゆえ、$\zeta'(0) = -\frac{1}{2}\log(2\pi)$である。

**証明2（関数等式による独立確認）.** <!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref--> (1)の非対称形関数等式において$s = 1 - w$とおくと、$\sin\!\left(\frac{\pi(1 - w)}{2}\right) = \cos\!\left(\frac{\pi w}{2}\right)$より$w = 1$の穿孔近傍$0 < \lvert w - 1\rvert < 1$で

$$
\zeta(1 - w)
= 2^{1 - w}\pi^{-w}\,\Gamma(w)\,\cos\!\left(\frac{\pi w}{2}\right)\zeta(w)
$$

が成り立つ。ここで<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)より、$g(w) := (w - 1)\zeta(w) = w - w(w - 1)I(w)$は開半平面$\operatorname{Re}(w) > 0$全体で正則であり、$g(1) = 1$かつ$g'(1) = 1 - I(1)$を満たす。さらに実軸上の値$I(1) = 1 - \gamma_{\mathrm{E}}$を与える<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)（同定理自体は実数$s > 0$の主張であり、複素近傍での正則延長は直前の<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)による）を合わせれば$g'(1) = \gamma_{\mathrm{E}}$であるから、正則関数$g(w)$の$w = 1$まわりのテイラー展開は

$$
\begin{aligned}
g(w)
&= (w - 1)\zeta(w) \\
&= 1 + \gamma_{\mathrm{E}}(w - 1) + O\bigl((w - 1)^2\bigr)
\end{aligned}
$$

となる。一方、$\cos\!\left(\frac{\pi w}{2}\right) = \sin\!\left(\frac{\pi(1 - w)}{2}\right) = -\frac{\pi}{2}(w - 1) + O\bigl((w - 1)^3\bigr)$ゆえ、積$P(w) := \cos\!\left(\frac{\pi w}{2}\right)\zeta(w) = \frac{\sin(\frac{\pi(1 - w)}{2})}{w - 1}\,g(w)$は$w = 1$で正則に補完できて

$$
P(w)
= -\frac{\pi}{2}\Bigl(1 + \gamma_{\mathrm{E}}(w - 1) + O\bigl((w - 1)^2\bigr)\Bigr)
$$

となり、$P'(1)/P(1) = +\gamma_{\mathrm{E}}$を得る。残りの因子$Q(w) := 2^{1 - w}\pi^{-w}\Gamma(w)$の$w = 1$における対数微分は、<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (3)の$\frac{\Gamma'(1)}{\Gamma(1)} = -\gamma_{\mathrm{E}}$を用いると

$$
\begin{aligned}
\frac{Q'(1)}{Q(1)}
&= -\log 2 - \log\pi + \frac{\Gamma'(1)}{\Gamma(1)} \\
&= -\log(2\pi) - \gamma_{\mathrm{E}}
\end{aligned}
$$

となる。$\zeta(1 - w) = Q(w)P(w)$を$w = 1$で対数微分すると$-\frac{\zeta'(0)}{\zeta(0)} = \frac{Q'(1)}{Q(1)} + \frac{P'(1)}{P(1)} = -\log(2\pi)$、すなわち$\frac{\zeta'(0)}{\zeta(0)} = \log(2\pi)$が再び確認される。

**(2)** 任意の$x > 1$に対して$u := x^{-2} \in (0, 1)$である。対数級数$-\log(1 - u) = \sum_{k=1}^\infty \frac{u^k}{k}$（$\lvert u\rvert < 1$で絶対収束、$\lvert u\rvert \le a^{-2} < 1$で一様収束）の両辺を$2$で割れば、

$$
\begin{aligned}
\sum_{k = 1}^{\infty} \frac{x^{-2k}}{2k}
&= \frac{1}{2}\sum_{k = 1}^{\infty} \frac{(x^{-2})^k}{k} \\
&= -\frac{1}{2}\log(1 - x^{-2})
\end{aligned}
$$

となる。$0 < 1 - x^{-2} < 1$ゆえ$-\frac{1}{2}\log(1 - x^{-2}) > 0$である。$\blacksquare$

ここで各項の大きさと役割を整理しておこう。$x \ge 2$の範囲では自明零点の寄与$-\frac{1}{2}\log(1 - x^{-2})$は$0$と$\frac{1}{2}\log(4/3) \approx 0.144$の間に収まり、$x$が大きくなると$\frac{1}{2x^2} + O(x^{-4})$として急速に小さくなる（$x$の大きい領域では有界かつ微小な補正である）。同様に$-\log(2\pi) \approx -1.837877$も不変の小さな定数オフセットにすぎない。ところが$x \to 1+$に近づくにつれて自明零点項$-\frac{1}{2}\log(1 - x^{-2})$は対数的に$+\infty$へ駆け上がる。この特異性が明示公式の中でどのように相殺されているのかは<!--ex:explicit-formula#exr-27-1|問題 {n}.1-->[問題 27.1](../exercises/ex27.md#exr-27-1)<!--/ex--> (1)で詳しく確かめることになる。

また、上の補題によって<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->で$-\frac{\zeta'(0)}{\zeta(0)}$のまま置いていた原点留数が厳密に$-\log(2\pi)$として整理された。なお、台が$(0, \infty)$内のコンパクト集合に収まる滑らかな窓関数$w \in C_c^\infty((0, \infty))$を用いる平滑化明示公式（<!--ref:weil-explicit-formula#thm-25-1|第{n}章 定理 {n}.1-->[第25章 定理 25.1](./ch25-weil-smoothed-explicit-formula.md#thm-25-1)<!--/ref-->）では、メリン変換$\widetilde{w}(s)$が整関数であり$-\frac{\zeta'(s)}{\zeta(s)}$も$s = 0$で正則（$\zeta(0) = -\frac{1}{2} \ne 0$）であるため、被積分関数に原点$s = 0$の極は生じない。これに対して本章では、不連続な階段を切り出すために核$\frac{1}{s}$を乗じているため、$s = 0$に1位の極が現れて原点留数$-\frac{\zeta'(0)}{\zeta(0)} = -\log(2\pi)$が寄与するという違いがある。

---

<a id="sec-27-2"></a>
## §27.2 フォン・マンゴルトの明示公式と条件収束の本質

::: prereq
### 打ち切り明示公式（局所一様形） | <!--ref:perron-distributions#thm-26-3|第{n}章 §{n}.3 定理 {n}.3-->[第26章 §26.3 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->
固定$x > 1$および素数冪不含$[a, b] \subset (1, \infty)$上の打ち切り誤差$O((\log T)^2 / T)$。
### 非自明零点の閉帯閉じ込めと零点個数公式 | <!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#thm-17-3|§{n}.4 定理 {n}.3-->[§17.4 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->
閉帯$0 \le \beta \le 1$、$\gamma \ne 0$、共役対称性、$N(T) = \frac{T}{2\pi}\log\frac{T}{2\pi e} + O(\log T)$、および単位閉区間内の零点総数$O(\log T)$。
:::

たとえば素数冪$8 = 2^3$に重み$\frac{1}{3}$を付け、そこに$\log 8$を掛けると$\frac{1}{3}\log(2^3) = \log 2$となる。一般に素数冪$p^k$でも$\frac{\log(p^k)}{k} = \log p$が成り立つ。リーマンは1859年の[`[Rie1859]`](../references/bibliography.md#bib-rie1859)で素数冪$p^k$に重み$\frac{1}{k}$を付けた公式を提示し、**ハンス・フォン・マンゴルト**（Hans von Mangoldt）は1895年に[`[Man1895]`](../references/bibliography.md#bib-man1895)で対数微分の重み$\log p$による$\psi$の明示公式を厳密に証明した。本書ではこの$\psi$に対する明示公式を先に証明する。

ただし非自明零点にわたる級数は**高さについて対称な極限$\lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T}\frac{x^\rho}{\rho}$**として定義する必要があり、絶対収束しないため**項を無条件に並べ替えることはできない**。

実際の跳びの姿を小さな数値で確かめておこう。$x = 8 = 2^3$では、$7$までの素数冪の和が$\psi(8-) = 2\log 2 + \log 3 + \log 5 + \log 7 = \log 420$、$x = 8$で$\Lambda(8) = \log 2$だけ跳んで$\psi(8) = \log 840$となるため、中点値は$\psi_0(8) = \log 420 + \frac{1}{2}\log 2$である——これに対し素数冪でない合成数$x = 6$の前後では平らな定数$\log 60$のまま動かない——。ところが右辺に並ぶ$x$、$-\frac{x^\rho}{\rho}$、$-\frac{1}{2}\log(1 - x^{-2})$はすべて$x > 1$上で無限回微分可能な滑らかな関数である。滑らかな関数の重ね合わせが不連続な跳びとその中点値を正確に作り出す一方で、一様収束する閉区間と非一様な区間がどう分かれ、なぜ絶対収束が破綻するのかを次の定理でまとめて証明しよう。

<a id="thm-27-1"></a>
> **定理 27.1（フォン・マンゴルトの明示公式と条件収束性）**
> 1. **すべての$x > 1$に対する明示公式**
>    任意の実数$x > 1$に対して、対称和の極限$\lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T}\frac{x^\rho}{\rho}$が存在し、次の**フォン・マンゴルトの明示公式**が成立する（和は非自明零点$\rho = \beta + i\gamma$を重複度込みでわたる）：
>
>    $$
>    \begin{aligned}
>    \psi_0(x)
>    &= x - \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \frac{x^\rho}{\rho} \\
>    &\quad - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2}).
>    \end{aligned}
>    $$
>
>    なお$\rho$と$\overline{\rho}$は常に組で$\lvert\gamma\rvert \le T$に含まれるため、各部分和$\sum_{\lvert\gamma\rvert \le T}\frac{x^\rho}{\rho}$は実数値をとる。
> 2. **素数冪を含まないコンパクト区間上の一様収束と跳び点での非一様性**
>    素数冪を1つも含まない任意の有界閉区間$[a, b] \subset (1, \infty)$上では、$T \to \infty$のとき
>
>    $$
>    \begin{aligned}
>    &\sup_{x \in [a, b]} \biggl\lvert \psi(x) - \biggl(x - \sum_{\lvert\gamma\rvert \le T} \frac{x^\rho}{\rho} \\
>    &\qquad\qquad - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2})\biggr)\biggr\rvert \\
>    &\quad = O_{a, b}\!\left(\frac{(\log T)^2}{T}\right) \xrightarrow{T \to \infty} 0
>    \end{aligned}
>    $$
>
>    と一様に収束する。一方、素数冪を含む任意の非退化区間$I \subset (1, \infty)$上では、部分和は$\psi_0$に一様収束しない。
> 3. **非絶対収束（条件収束）**
>    任意の$x > 1$に対して、絶対値の級数は発散する：
>
>    $$
>    \sum_{\rho} \left\lvert \frac{x^\rho}{\rho}\right\rvert = +\infty.
>    $$
>
>    したがって(1)の零点和$\sum_\rho \frac{x^\rho}{\rho}$は絶対収束しない条件収束級数であり、項を無条件に並べ替えることはできない（本書では高さについて対称な打ち切り$\lvert\gamma\rvert \le T$の極限を採用する）。

**証明.** **(1) および (2)** <!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (2)と<!--ref:explicit-formula#lem-27-1|補題 {n}.1-->[補題 27.1](#lem-27-1)<!--/ref--> (1)を組み合わせよう。任意の固定$x > 1$に対して、すべての$T \ge 2$で

$$
\begin{aligned}
&\biggl\lvert \psi_0(x) - \biggl(x - \sum_{\lvert\gamma\rvert \le T} \frac{x^\rho}{\rho} \\
&\qquad - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2})\biggr)\biggr\rvert \\
&\quad \le C_x\,\frac{(\log T)^2}{T}
\end{aligned}
$$

が成り立つ。$T \to \infty$で$\frac{(\log T)^2}{T} \to 0$ゆえ、(1)の対称極限の存在と等式がすべての$x > 1$について直ちに従う（<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)の共役対称性より$\rho$が重複度$m_\rho$の零点なら$\overline{\rho}$も同じ条件$\lvert\gamma\rvert \le T$に同じ重複度で入り、$\frac{x^\rho}{\rho} + \frac{x^{\overline{\rho}}}{\overline{\rho}} = 2\operatorname{Re}\bigl(\frac{x^\rho}{\rho}\bigr) \in \mathbb{R}$となる）。

同様に、素数冪を1つも含まない任意の有界閉区間$[a, b] \subset (1, \infty)$上ではすべての$x \in [a, b]$で$\psi_0(x) = \psi(x)$かつ<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (2)の定数$C_{a, b}$を$x \in [a, b]$に依らず一様にとれるため、(2)前半の一様収束が直ちに従う。

逆に、素数冪$q = p^k$を含む任意の非退化区間$I \subset (1, \infty)$（開・半開・閉のいずれでもよく、$q$が端点であってもよい）を考える。各$T \ge 2$に対し部分和

$$
\begin{aligned}
F_T(x)
&:= x - \sum_{\lvert\gamma\rvert \le T} \frac{x^\rho}{\rho} \\
&\quad - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2})
\end{aligned}
$$

は$(1, \infty)$上で連続である。もし$F_T$が$I$上で$\psi_0$に一様収束するならば、一様収束する連続関数列の極限は連続であるから（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->）、制限$\psi_0|_I$は$I$上で連続でなければならない。ところが$I$は非退化区間ゆえ、$q$が$I$の左端でなければ$q$の左側が$I$に含まれて$\lim_{x \to q-,\, x \in I}\psi_0(x) = \psi(q-) = \psi_0(q) - \frac{1}{2}\log p \ne \psi_0(q)$となり、$q$が$I$の左端であれば右端ではないため$q$の右側が$I$に含まれて$\lim_{x \to q+,\, x \in I}\psi_0(x) = \psi(q+) = \psi_0(q) + \frac{1}{2}\log p \ne \psi_0(q)$となる。いずれの場合も$\psi_0|_I$は$x = q$で不連続となり矛盾する。よって$I$上では一様収束しない。

**(3)** 任意の$x > 1$を固定する。非自明零点$\rho = \beta + i\gamma$はすべて閉帯$0 \le \beta \le 1$に属するため（<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2)；境界$\beta = 0, 1$上の無零点性は<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->で示す）、$x^\beta \ge 1$が成り立つ。

任意の整数$k \ge 2$に対し、半開区間$(2^{k - 1}, 2^k]$に含まれる非自明零点の重複度込み実個数を（相異なる零点の集合$Z_\xi$にわたって位数を加え、重複度を二重計数しないように）

$$
M_k := \sum_{\substack{\rho \in Z_\xi \\ 2^{k - 1} < \gamma \le 2^k}} \operatorname{ord}_\rho(\xi)
$$

とおく。<!--ref:zeros#def-17-1|第{n}章 定義 {n}.1-->[第17章 定義 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-1)<!--/ref--> (2)の中点規約では、高さ$t$上にある相異なる零点の重複度和を$m(t) := \sum_{\rho \in Z_\xi,\ \gamma = t}\operatorname{ord}_\rho(\xi)$とおくと$N(t+) - N(t) = \frac{1}{2}m(t)$であるから、

$$
\begin{aligned}
M_k
&= N(2^k+) - N(2^{k - 1}+) \\
&= \bigl(N(2^k) - N(2^{k - 1})\bigr) \\
&\quad + \frac{1}{2}m(2^k) - \frac{1}{2}m(2^{k - 1})
\end{aligned}
$$

が成り立つ。ここで<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (3)（両端を含む単位閉区間内の零点個数上界）より$0 \le m(2^k) \le \sum_{\rho \in Z_\xi,\ 2^k \le \gamma \le 2^k + 1}\operatorname{ord}_\rho(\xi) = O(\log 2^k) = O(k)$、同様に$m(2^{k - 1}) = O(k)$であるから、両端の補正は$O(k)$に収まる。さらに同定理(2)（リーマン＝フォン・マンゴルトの公式）の$N(T) = \frac{T}{2\pi}\log\frac{T}{2\pi e} + O(\log T)$を合わせると、十分大きいすべての整数$k \ge k_0$に対して

$$
\begin{aligned}
M_k
&= N(2^k) - N(2^{k - 1}) + O(k) \\
&= \frac{2^k}{2\pi}\log\frac{2^k}{2\pi e} \\
&\quad - \frac{2^{k - 1}}{2\pi}\log\frac{2^{k - 1}}{2\pi e} + O(k) \\
&= \frac{2^{k - 1}}{2\pi}\log\frac{2^k}{2\pi e} \\
&\quad + \frac{2^{k - 1}\log 2}{2\pi} + O(k) \\
&\ge c_1\,k\,2^{k - 1}
\end{aligned}
$$

（ある正定数$c_1 > 0$について）と下から抑えられる。この区間内のすべての零点$\rho = \beta + i\gamma$（$2^{k - 1} < \gamma \le 2^k$）に対して$\lvert\rho\rvert = \sqrt{\beta^2 + \gamma^2} \le \sqrt{1 + 2^{2k}} \le 2^{k + 1}$であるから、

$$
\begin{aligned}
\sum_{2^{k - 1} < \gamma \le 2^k} \left\lvert\frac{x^\rho}{\rho}\right\rvert
&\ge \sum_{2^{k - 1} < \gamma \le 2^k} \frac{1}{2^{k + 1}} \\
&= \frac{M_k}{2^{k + 1}} \\
&\ge \frac{c_1\,k\,2^{k - 1}}{2^{k + 1}} \\
&= \frac{c_1}{4}\,k
\end{aligned}
$$

となる。ゆえに$k \ge k_0$について足し上げれば部分和は限りなく増大し、$\sum_\rho \left\lvert\frac{x^\rho}{\rho}\right\rvert = +\infty$が完全に証明された<!--mn:mn-27-2-->。$\blacksquare$

::: margin mn-27-2 | 1点での絶対収束すら不可能な理由 | $\sum_\rho \left\lvert\frac{x^\rho}{\rho}\right\rvert = +\infty$が完全に証明された
明示公式そのものからも、零点和$\sum_\rho \frac{x^\rho}{\rho}$が**ただ1点$x_0 > 1$で絶対収束することすら不可能**だと分かります。もしある$x_0 > 1$で$\sum_\rho \lvert x_0^\rho/\rho\rvert < \infty$なら、$0 \le \beta \le 1$より$x_0^\beta \ge 1$ゆえ$\sum_\rho \frac{1}{\lvert\rho\rvert} < \infty$が従います。すると任意の有界閉区間$[a, b] \subset (1, \infty)$上で$\lvert x^\rho/\rho\rvert \le b/\lvert\rho\rvert$となるため、ワイエルシュトラスのM判定法から級数$\sum_\rho \frac{x^\rho}{\rho}$は$(1, \infty)$内のすべてのコンパクト区間上で一様収束し、連続関数の和として$(1, \infty)$上連続になってしまいます。これはすべての素数冪$x = 2, 3, 4, 5, 7, \dots$で不連続に跳ぶ左辺$\psi_0(x)$と矛盾します。
:::

ここで、上の証明で置いた高さ$T$までの右辺全体$F_T(x) = x - \sum_{\lvert\gamma\rvert \le T}\frac{x^\rho}{\rho} - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2})$（主項$x$・定数項$-\log(2\pi)$・自明零点項をすべて含む連続関数）を使って、<!--ref:explicit-formula#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref-->の動きを$x = 8$と$x = 12$で検算しておこう。$x = 8 = 2^3$では、まず$T$を固定して$x \to 8+$を先に取ると$F_T$の連続性から$F_T(8)$となり、続いて$T \to \infty$を取れば(1)より中点値$\psi_0(8) = \log 420 + \frac{1}{2}\log 2$が得られる。

ところが順序を逆にし、素数冪のない$8 < x < 9$の各点で先に$T \to \infty$を取ると(1)より$F_T(x) \to \psi(8) = \log 840$となり、その後$x \to 8+$を取れば$\log 840$となって、先ほどの値とちょうど$\frac{1}{2}\log 2$だけ食い違う（左からの$x \to 8-$でも同様に$\log 420$となり、左右の極限差$\log 2$が現れる）。各有限和$F_T$は連続であるから、もし$[8, 8.5]$上で一様収束すれば極限も$x = 8$で右連続となり、$T \to \infty$と$x \to 8+$の順序を交換できるはずである。<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->で極限操作の順序交換により値が変わる実例を見た通り、$x = 8$で交換できないことは、(2)の通り跳びを含む区間で一様収束しないことを示している（なお零点和は(3)の通り絶対収束もしないため、(1)では高さ対称の打ち切り$\lvert\gamma\rvert \le T$の順序を固定している）。

これに対し、異なる素因数を$2$つ持つ$x = 12 = 2^2 \cdot 3$では跳びが起きない。前後の素数冪$11$と$13$を避けた閉区間$[11.5, 12.5]$をとれば、(2)により$F_T(x)$は平らな定数$\psi(12) = \log 27720$へ$O((\log T)^2 / T)$の速さで一様に収束し、$x \to 12+$と$T \to \infty$のどちらを先に取っても同じ$\log 27720$に一致する。一般に素数冪を外した閉区間$[a, b]$上では$F_T(x)$が$\psi(x)$へ$O_{a, b}((\log T)^2 / T)$で一様収束する一方、$x$自体を大きく動かして素数分布の漸近評価（<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->）を導く場面では、先に$T \to \infty$を取るのではなく前章<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref--> (1)の有限打ち切りへ戻り、$x$に合わせて選んだ高さ$T = T(x)$で零点の個数・実部の上界と打ち切り誤差を釣り合わせることになる。

---

<a id="sec-27-3"></a>
## §27.3 零点のスペクトル解剖——実部$\beta$は包絡線、虚部$\gamma$は角周波数

::: prereq
### 実軸$(0, 1)$の無零点性 | <!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->
$(0, 1)$上で$\zeta(s) < 0$。
### 閉帯への閉じ込めと共役・4つ組対称性 | <!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->・<!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->
すべての非自明零点が$0 \le \beta \le 1$かつ$\gamma \ne 0$を満たすこと、および$s \mapsto 1 - s$と$s \mapsto \overline{s}$に関する対称性。
### フォン・マンゴルトの明示公式 | <!--ref:explicit-formula#thm-27-1|§{n}.2 定理 {n}.1-->[§27.2 定理 27.1](#thm-27-1)<!--/ref-->
素数の階段$\psi_0(x) - x$を支配する零点級数$-\sum_\rho \frac{x^\rho}{\rho}$。
:::

<!--ref:explicit-formula#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref-->の公式には複素数$\rho$のべき$x^\rho$が並んでいるが、実際には$\psi_0(x)$も$x$も実数である。<!--ref:complex-powers#sec-6-4|第{n}章 §{n}.4-->[第6章 §6.4](./ch06-holomorphic-and-complex-powers.md#sec-6-4)<!--/ref-->で見たように、複素べき$x^{\beta + i\gamma} = x^\beta e^{i\gamma\log x}$は実部$\beta$が「大きさ」を、虚部$\gamma$が「回転」を担っている。そこで共役対$\rho = \beta + i\gamma$と$\overline{\rho} = \beta - i\gamma$をペアにして実数関数へ書き下すと、素数分布を「波のスペクトル分解」として眺める驚くべき風景が開ける。

<a id="prop-27-1"></a>
> **命題 27.1（共役零点ペアの実振動波形とスペクトル分解）**
> 1. **実零点の不在と上半平面ペアの分解**
>    <!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2), (3)（および$(0, 1)$上で$\zeta(\sigma) < 0$を与える<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (3)）より、すべての非自明零点$\rho = \beta + i\gamma$は$0 \le \beta \le 1$かつ$\gamma \ne 0$を満たし、共役対$\{\rho, \overline{\rho}\}$は同じ重複度で現れる。したがって非自明零点の和は上半平面$\gamma > 0$の零点ペア$\{\rho, \overline{\rho}\}$ごとにまとめられ、1つのペアが素数の階段$\psi_0(x) - x$へ寄与する実数値波形は
>
>    $$
>    \begin{aligned}
>    W_\rho(x)
>    &:= -\left(\frac{x^\rho}{\rho} + \frac{x^{\overline{\rho}}}{\overline{\rho}}\right) \\
>    &= -\frac{2 x^\beta}{\sqrt{\beta^2 + \gamma^2}} \sin\!\left(\gamma\log x + \arctan\!\left(\frac{\beta}{\gamma}\right)\right)
>    \end{aligned}
>    $$
>
>    と表される。対数変数$u = \log x$で見ると、これは包絡線$\frac{2 e^{\beta u}}{\lvert\rho\rvert}$と角周波数$\gamma$を持つ振動波である。
> 2. **対数スケールにおける各波の役割とリーマン予想の見通し**
>    すべての$x > 1$に対して、定数項$-\log(2\pi)$および自明零点項$-\frac{1}{2}\log(1 - x^{-2})$（$x \ge 2$で有界な低次項）と零点波の和を分けた表示
>
>    $$
>    \begin{aligned}
>    \psi_0(x) - x
>    &= \lim_{T \to \infty} \sum_{0 < \gamma \le T} W_\rho(x) \\
>    &\quad - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2})
>    \end{aligned}
>    $$
>
>    が成り立つ（和は$\gamma > 0$の非自明零点を重複度込みでわたる）。各波形$W_\rho(e^u)$において、
>    - 虚部$\gamma > 0$は対数軸$u = \log x$上の**角周波数**（周期$2\pi/\gamma$）を決め、
>    - 実部$\beta \in [0, 1]$は$x$の増加に対する**包絡線（振幅の増大率）$x^\beta = e^{\beta u}$**を決める。
>
>    とくに$\sqrt{x} = e^{u/2}$で割って正規化した各ペアの波形
>
>    $$
>    \frac{W_\rho(e^u)}{e^{u/2}}
>    = -\frac{2 e^{(\beta - 1/2)u}}{\sqrt{\beta^2 + \gamma^2}} \sin\!\left(\gamma u + \arctan\!\left(\frac{\beta}{\gamma}\right)\right)
>    $$
>
>    において、リーマン予想（すべての$\rho$で$\beta = \frac{1}{2}$）は、すべての単一波の振幅がそれぞれ$u$に依存しない定数$\frac{2}{\lvert\rho\rvert}$（各対ごとに異なる一定値）に保たれ、$\beta > \frac{1}{2}$によって指数増大する単一波が1つも現れないことに対応する。

**証明.** **(1)** 非自明零点$\rho = \beta + i\gamma$は<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (2), (3)より$0 \le \beta \le 1$かつ$\gamma \ne 0$を満たし、共役対称性$\zeta(\overline{s}) = \overline{\zeta(s)}$より$\rho$（$\gamma > 0$）が重複度$m_\rho$の零点であれば$\overline{\rho} = \beta - i\gamma$も同じ重複度$m_\rho$の零点となる。

そこで$\rho = \beta + i\gamma$（$\beta \ge 0,\ \gamma > 0$）に対して$\frac{x^\rho}{\rho} + \frac{x^{\overline{\rho}}}{\overline{\rho}} = 2\operatorname{Re}\!\left(\frac{x^{\beta + i\gamma}}{\beta + i\gamma}\right)$を計算する。$x^{\beta + i\gamma} = x^\beta\bigl(\cos(\gamma\log x) + i\sin(\gamma\log x)\bigr)$および$\frac{1}{\beta + i\gamma} = \frac{\beta - i\gamma}{\beta^2 + \gamma^2}$を掛けて実部を取り出すと、

$$
\begin{aligned}
W_\rho(x)
&= -\frac{2 x^\beta}{\beta^2 + \gamma^2}\operatorname{Re}\Bigl((\beta - i\gamma) \\
&\qquad \times \bigl(\cos(\gamma\log x) + i\sin(\gamma\log x)\bigr)\Bigr) \\
&= -\frac{2 x^\beta}{\beta^2 + \gamma^2}\Bigl(\beta\cos(\gamma\log x) + \gamma\sin(\gamma\log x)\Bigr).
\end{aligned}
$$

ここで$\alpha := \arctan\!\left(\frac{\beta}{\gamma}\right) \in \bigl[0, \frac{\pi}{2}\bigr)$とおくと、$\beta \ge 0,\ \gamma > 0$ゆえ$\sin\alpha = \frac{\beta}{\sqrt{\beta^2 + \gamma^2}} \ge 0$かつ$\cos\alpha = \frac{\gamma}{\sqrt{\beta^2 + \gamma^2}} > 0$である。よって三角関数の合成公式から

$$
W_\rho(x)
= -\frac{2 x^\beta}{\sqrt{\beta^2 + \gamma^2}} \sin\!\left(\gamma\log x + \arctan\!\left(\frac{\beta}{\gamma}\right)\right)
$$

が得られる。

**(2)** <!--ref:explicit-formula#thm-27-1|定理 {n}.1-->[定理 27.1](#thm-27-1)<!--/ref--> (1)の対称和$\sum_{\lvert\gamma\rvert \le T}\frac{x^\rho}{\rho}$において$\gamma > 0$と$\gamma < 0$の項を共役対$\{\rho, \overline{\rho}\}$ごとにまとめれば$-\sum_{\lvert\gamma\rvert \le T}\frac{x^\rho}{\rho} = \sum_{0 < \gamma \le T} W_\rho(x)$となるため、最初の表示が直ちに従う。対数座標$u = \log x$（$x = e^u$）で両辺を$e^{u/2} = \sqrt{x}$で割ると、定数項$-\log(2\pi)$および自明零点項$-\frac{1}{2}\log(1 - e^{-2u})$は$x \ge 2$で有界ゆえ$O(e^{-u/2}) \to 0$となる一方、各零点ペアの寄与は

$$
\frac{W_\rho(e^u)}{e^{u/2}}
= -\frac{2 e^{(\beta - 1/2)u}}{\sqrt{\beta^2 + \gamma^2}} \sin\!\left(\gamma u + \arctan\!\left(\frac{\beta}{\gamma}\right)\right)
$$

となる。すべての零点で$\beta = \frac{1}{2}$なら各単一波の振幅は定数$\frac{2}{\lvert\rho\rvert}$に保たれ、逆に$\beta > \frac{1}{2}$の零点があればその単一波の包絡線は$e^{(\beta - 1/2)u}$と指数的に増大する。もっとも、実際の誤差$\psi_0(x) - x$は無数の波の無限和であり、他の波との打ち消し合いを排除して単一波の増大から誤差全体の大きさを直ちに断定することはできない（特殊な仮定のもとで例外4つ組1組の寄与が他の零点和を上回る機構は<!--ex:explicit-formula#exr-27-4|問題 {n}.4-->[問題 27.4](../exercises/ex27.md#exr-27-4)<!--/ex-->で、より一般的な零点配置と誤差評価の関係は<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->以降で扱う）。$\blacksquare$

ここで不連続な階段関数$\psi_0(x)$と直線$x$との差である誤差$\psi_0(x) - x$を「波の重ね合わせ」として眺めてみよう。各$u = \log x > 0$（$x = e^u > 1$）において$e^{u/2}$で割って正規化した誤差$\frac{\psi_0(e^u) - e^u}{e^{u/2}}$は、まず高さについて対称な極限$\lim_{T \to \infty}\sum_{0 < \gamma \le T}\frac{W_\rho(e^u)}{e^{u/2}}$をとった非自明零点の項と、定数項および自明零点項$-\bigl(\log(2\pi) + \frac{1}{2}\log(1 - e^{-2u})\bigr)e^{-u/2}$とに分かれる。そのうえで$x \ge 2$（$u \ge \log 2$）の範囲で$u \to \infty$と大きくすると、定数項と自明零点項の寄与は$O(e^{-u/2})$で減衰する一方、非自明零点の対称極限は実部$\beta$で増減が決まる正規化包絡線$\frac{2 e^{(\beta - 1/2)u}}{\sqrt{\beta^2 + \gamma^2}}$を持ち、虚部$\gamma > 0$（[`[LMFDB]`](../references/bibliography.md#bib-lmfdb-zeta)の数値では$\gamma_1 \approx 14.1347,\ \gamma_2 \approx 21.0220,\ \gamma_3 \approx 25.0109, \dots$）を角周波数とする振動波の重ね合わせとなる<!--mn:mn-27-3-->。たとえば<!--ref:zeros#sec-17-4|第{n}章 §{n}.4-->[第17章 §17.4](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#sec-17-4)<!--/ref-->で同じ高さ$\gamma > 0$に置いた仮想の鏡映対$\beta + i\gamma,\ 1 - \beta + i\gamma$（$\frac{1}{2} < \beta < 1$）を振り返ると、各々と複素共役の対が生む$2$つの波は同じ正の角周波数$\gamma$を持つため周波数だけでは区別できないが、正規化後の包絡線に現れる指数は$+\bigl(\beta - \frac{1}{2}\bigr)u$と$-\bigl(\beta - \frac{1}{2}\bigr)u$のように反対の符号となって増大と減衰に分かれる。虚部$\gamma$と実部$\beta$がこの$2$つの役割を分担する構造こそが、素数分布の揺らぎとゼータ零点の配置を結びつけるスペクトル的な見取り図である。

::: margin mn-27-3 | 素数の音楽と零点スペクトル | 角周波数とする振動波の重ね合わせ
素数分布の誤差を零点由来の振動波の和として捉える視点は、しばしば「素数の音楽（Music of the Primes）」と呼ばれます。実際に有限区間の素数データに滑らかな窓関数を掛けてフーリエ解析を行うと、<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->のヴェイユ型明示公式の双対構造を反映して、低位の零点高さ$\gamma_k$の付近にスペクトルの山が現れる様子を数値実験で観察できます（ただし山の鋭さや分解能はデータの範囲と窓関数の選び方に依存します）。
:::

ただし図を動かす前に、$1$点だけ重要な注意を置いておきたい。単一の共役零点対を動かして包絡線$\pm\frac{2 x^{\beta_*}}{\lvert\rho_*\rvert}$が大きく見えたとしても、実際の明示公式では無限個の零点波のあいだの相殺がまだ評価されていないため、視覚的な波形観察だけでリーマン予想の真偽や誤差の上下界を判定することはできない。既存の部分和に仮想零点対を$1$対だけ足す下の図解による直観的観察と、例外的な$4$つ組$1$組を仮定して孤立周波数を抜き出す<!--ex:explicit-formula#exr-27-4|問題 {n}.4-->[問題 27.4](../exercises/ex27.md#exr-27-4)<!--/ex-->（発展演習であり本論の進級条件ではない）、および任意の零点配置に対して無零点半平面とべき乗誤差の厳密な同値性を証明する<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->は、それぞれ役割が異なる。

直後の<!--ref:explicit-formula#fig-27-01|対話型図解 {n}.1-->[対話型図解 27.1](#fig-27-01)<!--/ref-->では、[`[LMFDB]`](../references/bibliography.md#bib-lmfdb-zeta)のリーマンゼータ零点表から虚部正の小さい順に最初の$K$対の非自明零点$\rho_k = \frac{1}{2} + i\gamma_k,\ \overline{\rho_k} = \frac{1}{2} - i\gamma_k$（$0 \le K \le 50$）のデータを用いて有限和$S_K(x)$を描いている。スライダー$K$を$0$から$50$へ増やしながら、$x = 2, 3, 4, 5, 7, 8, 9$などの素数冪——とりわけ$x = 8$の跳びの中点付近——で急峻な段差が立ち上がる一方、$x = 6, 10, 12$など素数冪でない合成数の周りでは波が打ち消し合って平坦に近づく様子を試してみよう。また仮想零点対$\beta_* \pm i\gamma_*$のトグルを入れて$\beta_*$や$\gamma_*$を動かせば、実部$\beta_*$が包絡線の増大率を、虚部$\gamma_*$が対数軸上の角周波数を決める働きを直接見比べられる。

<a id="fig-27-01"></a>
::: figure fig-27-01 対話型図解 27.1：非自明零点の波形重ね合わせと$(\beta, \gamma)$のスペクトル解剖
1. 上半平面で虚部の小さい順に最初の$K$個の非自明零点$\rho_k = \frac{1}{2} + i\gamma_k$と各々の共役$\overline{\rho_k}$からなる$K$対（$0 \le K \le 50$）を重ね合わせ、有限近似$S_K(x) = x - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2}) + \sum_{k=1}^K W_{\rho_k}(x)$（$K = 0$でも主項・定数項・自明零点項を含む$S_0(x) = x - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2})$）を、短区間$x \in [2, 35]$（線形軸）および長区間$x \in [2, 1000]$（対数軸）で真のチェビシェフ階段$\psi_0(x)$と比較しよう（正規化時は$(S_K(x) - x)/\sqrt{x}$と$(\psi_0(x) - x)/\sqrt{x}$を比較する）。$K$を増やすにつれて素数冪の位置に急峻な立ち上がりと段差の輪郭が浮かび上がる様子、および対数等間隔標本（1001点／1801点）上の離散RMS・最大誤差の推移を観察できる（ただし有限個の連続波の和は常に連続関数であり、正確な中点値や垂直の跳びを再現するわけではない）。
2. さらに仮想零点対$\rho_* = \beta_* + i\gamma_*,\ \overline{\rho_*}$を1対だけ追加するトグルとスライダー（$\beta_* \in [0.50, 0.90],\ \gamma_* \in [5, 50]$）を操作し、$\beta_* > \frac{1}{2}$の単一波形$W_{\rho_*}(x)$が生む包絡線$\pm\frac{2 x^{\beta_*}}{\lvert\rho_*\rvert}$（正規化時は$\pm\frac{2 x^{\beta_* - 1/2}}{\lvert\rho_*\rvert}$）の増大と、$\gamma_*$による角周波数の変化を観察しよう（既存の$K$対に単一対を追加する教育用の簡易模型であり、実際の$\zeta(s)$の臨界線外零点が従う4つ組対称性$\{\rho_*, 1 - \rho_*, \overline{\rho_*}, 1 - \overline{\rho_*}\}$とは異なる点、また数値実験は厳密な証明に代わらない点に注意）。
:::

こうして$\psi_0(x)$に関する明示公式と零点スペクトルの構造が揃った。しかしここから本来の素数計数関数$\pi_0(x)$へ戻るには、まず素数冪$n = p^k$での跳びの重み$\log p$を$\log n = k\log p$で割って重み$\frac{1}{k}$の素数冪計数関数$\Pi_0(x)$（1859年の原論文でリーマン自身が主役に据えた関数）を取り出し、さらに$k \ge 2$の高い素数冪の寄与を取り除く翻訳が必要になる。次章<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->からその翻訳と原論文の読解へ進もう。

---

<a id="sec-27-4"></a>
## §27.4 演習問題

---

<a id="col-27-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ハンス・フォン・マンゴルトの1895年の突破口
#### 1. リーマンの1859年論文から36年後の証明

1859年のリーマンの原論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）には、素数冪$p^k$に重み$\frac{1}{k}$を付けた計数関数$\Pi_0(x) = \sum'_{p^k \le x}\frac{1}{k}$を非自明零点に由来する項で表す明示公式が提示されていた。この原論文の通読は<!--ch:riemann-1859..riemann-prime-formula-->[第28章](./ch28-reading-riemann-1859.md)〜[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->で行い、とくに素数冪計数関数の明示公式そのものは<!--ref:riemann-prime-formula#sec-29-2|第{n}章 §{n}.2-->[第29章 §29.2](./ch29-riemann-explicit-formula-and-gram-series.md#sec-29-2)<!--/ref-->で現代的な手順により厳密に証明する。しかし原論文の記述はきわめて簡潔であり、$\xi(s)$の無限積表示や零点にわたる無限和の収束、対数積分項の扱いなど、完全な正当化は後の世代の課題として残された（[`[Edw74]`](../references/bibliography.md#bib-edw74)）。

このうち明示公式の厳密化に決定的な突破口を開き、1895年に$\psi$の明示公式を証明したのが、ドイツの数学者ハンス・フォン・マンゴルトの論文 *Zu Riemanns Abhandlung "Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse"*（*Journal für die reine und angewandte Mathematik* 第114巻、[`[Man1895]`](../references/bibliography.md#bib-man1895)；解説は[`[Edw74]`](../references/bibliography.md#bib-edw74)参照）である。

#### 2. 主役を$\Pi_0(x)$から$\psi_0(x)$へ移した着眼

フォン・マンゴルトの重要な転回は、素数冪$p^k$に重み$\frac{1}{k}$を付けた$\Pi_0(x)$と多価になり得る$\log\zeta(s)$を直接扱う代わりに、チェビシェフの階段関数$\psi_0(x)$と対数微分$-\frac{\zeta'(s)}{\zeta(s)}$を**主役**に据えたことにあった。対数$\log\zeta(s)$が零点で分岐点を持つのに対し、対数微分$-\frac{\zeta'(s)}{\zeta(s)}$は$\mathbb{C}$上の一価有理型関数であり、$\zeta(s)$の重複度$m$の零点はすべて1位の極（留数$-m$）として現れる。

1893年に**ジャック・アダマール**（Jacques Hadamard）が整関数の因数分解理論を確立した（[`[Had1893]`](../references/bibliography.md#bib-had1893)、<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->）ことを受け、フォン・マンゴルトは1895年論文（[`[Man1895]`](../references/bibliography.md#bib-man1895)）で$-\frac{\zeta'(s)}{\zeta(s)}$の部分分数展開を用いて$\psi_0(x)$の明示公式を証明し、そこからリーマンの$\Pi_0(x)$に対する公式へも厳密な基礎を与えた（[`[Edw74]`](../references/bibliography.md#bib-edw74)）。なお、非自明零点の個数公式$N(T)$に対する誤差評価$O(\log T)$の厳密証明は、その10年後の1905年論文（[`[Man1905]`](../references/bibliography.md#bib-man1905)）で与えられている。また1896年には、アダマール（[`[Had1896]`](../references/bibliography.md#bib-had1896)）とド・ラ・ヴァレ・プーサン（[`[dlVP1896]`](../references/bibliography.md#bib-dlvp1896)）がそれぞれ独立に直線$\operatorname{Re}(s) = 1$上の無零点性を示して素数定理を証明した。
:::
