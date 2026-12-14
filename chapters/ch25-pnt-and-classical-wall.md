# 第<!--chnum:pnt-->25<!--/chnum-->章 素数定理の証明と「古典的手法の壁」

<!--ch:prime-map-->[第2章](./ch02-chebyshev-and-prime-error.md)<!--/ch-->で私たちは、素数の階段 $\pi(x)$ のおおまかな大きさ（チェビシェフの不等式）を手に入れたあと、「$\pi(x) \sim \operatorname{li}(x)$（すなわち $\psi(x) \sim x$）という**素数定理**の証明は、リーマン・ゼータ関数の複素平面上の挙動が完全に明かされる第III部末尾まで預けよう」と約束した。いま、いよいよその長い旅の総決算を迎える。

<!--ch:prime-map-->[第2章](./ch02-chebyshev-and-prime-error.md)<!--/ch-->からの宿題を果たす鍵は、直線 $\operatorname{Re}(s) = 1$ の上にゼータ関数の零点がただの1つも存在しないこと（**$\zeta(1 + it) \ne 0$**）、さらには少しだけ臨界帯の内側へ食い込む**古典的無零点領域**（classical zero-free region）

$$
\operatorname{Re}(s) \ge 1 - \frac{c_0}{\log(\lvert t\rvert + 2)}
$$

を確立することにある。驚くべきことに、この命題はわずか3つの角度の釣り合い $3 + 4\cos\theta + \cos 2\theta = 2(1 + \cos\theta)^2 \ge 0$ という高校三角関数の恒等式から生まれる！ これを前章までの打ち切り明示公式（<!--ref:perron-distributions#thm-22-3|第{n}章 定理 {n}.3-->[第22章 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref-->）と結合すれば、誤差評価付きの**素数定理**が一切の未証明仮定なし、すなわち無条件で完結する。

しかし本章が真に問いたいのは、その**先**である。素数定理の達成によって $\operatorname{Re}(s) = 1$ の壁は突破できた。では、なぜ同じ19世紀末の古典的アプローチをどれほど磨き上げても、リーマン予想の舞台である $\operatorname{Re}(s) = \frac{1}{2}$ へは決して辿り着けないのか——。本章後半では、リーマン予想と平方根誤差 $O(\sqrt{x}\log x)$ の厳密な同値性を証明したうえで、**「古典的手法の壁」の構造的正体**を解剖し、なぜ次部以降で有限体の別世界（第IV部）やテータリフト（第V部）というまったく新しい武器が必要になるのかを見定める。

---

<a id="sec-25-1"></a>
## §25.1 $\zeta(1 + it) \ne 0$ と古典的無零点領域

::: prereq
### $\zeta(s)$ と $\zeta'/\zeta$ のオイラー積・級数表示 | <!--ref:zeta-wall#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-log-derivative-and-real-wall.md#thm-4-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.3 定理 {n}.5-->[第7章 §7.3 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->
$\operatorname{Re}(s) > 1$ 上での絶対収束表示 $-\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=2}^\infty \frac{\Lambda(n)}{n^s}$ と $\log\zeta(s) = \sum_{n=2}^\infty \frac{\Lambda(n)}{\log n} n^{-s}$。
### 複素スターリング評価と $\zeta'/\zeta$ の部分分数展開 | <!--ref:stirling-jensen#thm-14-1|第{n}章 §{n}.2 定理 {n}.1-->[第14章 §14.2 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref-->・<!--ref:zeros#thm-16-2|第{n}章 §{n}.2 定理 {n}.2-->[第16章 §16.2 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref-->
$\Gamma'/\Gamma(s) = \operatorname{Log}s + O_\delta(\lvert s\rvert^{-1})$、および $\zeta'(s)/\zeta(s)$ の非自明零点にわたる展開式。
### 非自明零点の局所密度 | <!--ref:zeros#thm-16-3|第{n}章 §{n}.3 定理 {n}.3-->[第16章 §16.3 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref-->
$N(T)$ の漸近挙動と単位高さ内の零点数の有界性。
:::

なぜ $\zeta(1 + it)$ はゼロにならないのだろうか。もしある $t \ne 0$ で $\zeta(1 + it) = 0$ が起きたとしたら、$n^{-(1 + it)} = n^{-1} e^{-it\log n}$ の位相がほとんどの素数 $p$ に対してちょうど $-1$（すなわち $\cos(t\log p) \approx -1$）に揃って、オイラー積が打ち消し合っているはずである。ところが、もし $p^{-it} \approx -1$ なら、その2乗である $p^{-2it} = (p^{-it})^2 \approx (-1)^2 = +1$ は**必然的に正の向きに揃ってしまう**！ この「倍角の位相を打ち消せない」という幾何学的制約を数式化したのが、次の**メルテンスの三角不等式**である<!--mn:mn-25-1-->。

::: margin mn-25-1 | 1と倍角の自動的釣り合い | 倍角の位相を打ち消せない
$\theta = t\log n$ が $\pi$ に近くて $\cos\theta = -1$ のとき、$4\cos\theta = -4$ が足を引っ張りますが、同時に $2\theta = 2\pi$ で $\cos 2\theta = +1$ となり、係数の和 $3 + 4(-1) + 1 = 0$ がぎりぎりで負になるのを防ぎます。この非負性こそが、$s = 1 + it$ に零点を作ろうとすると $s = 1$ の極と $s = 1 + 2it$ の正則性との間で矛盾を引き起こす仕掛けです。
:::

<a id="lem-25-1"></a>
> **補題 25.1（$3 + 4\cos\theta + \cos 2\theta \ge 0$ と $\operatorname{Re}(s) > 1$ の対数微分不等式）**
> 1. **非負三角多項式**
>    すべての実数 $\theta \in \mathbb{R}$ に対して
>    $$
>    3 + 4\cos\theta + \cos 2\theta = 2(1 + \cos\theta)^2 \ge 0.
>    $$
> 2. **対数微分および絶対値積の不等式**
>    任意の $\sigma > 1$ と $t \in \mathbb{R}$ に対して次の2つの不等式が成り立つ：
>    $$
>    -3\frac{\zeta'(\sigma)}{\zeta(\sigma)} - 4\operatorname{Re}\frac{\zeta'(\sigma + it)}{\zeta(\sigma + it)} - \operatorname{Re}\frac{\zeta'(\sigma + 2it)}{\zeta(\sigma + 2it)} \ge 0,
>    $$
>    $$
>    \bigl\lvert \zeta(\sigma)\bigr\rvert^3\,\bigl\lvert \zeta(\sigma + it)\bigr\rvert^4\,\bigl\lvert \zeta(\sigma + 2it)\bigr\rvert \ge 1.
>    $$

**証明.** **(1)** 倍角公式 $\cos 2\theta = 2\cos^2\theta - 1$ を代入すると、

$$
3 + 4\cos\theta + (2\cos^2\theta - 1)
= 2 + 4\cos\theta + 2\cos^2\theta
= 2(1 + \cos\theta)^2 \ge 0.
$$

**(2)** $\sigma > 1$ において <!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> より $-\frac{\zeta'(\sigma + i\tau)}{\zeta(\sigma + i\tau)} = \sum_{n=2}^\infty \frac{\Lambda(n)}{n^\sigma} e^{-i\tau\log n}$ が絶対収束するため、実部をとると $\operatorname{Re}\bigl(-\frac{\zeta'(\sigma+i\tau)}{\zeta(\sigma+i\tau)}\bigr) = \sum_{n=2}^\infty \frac{\Lambda(n)}{n^\sigma}\cos(\tau\log n)$ となる。係数 $3, 4, 1$ を掛けて $\tau = 0, t, 2t$ で足し合わせると、$\Lambda(n) \ge 0$ と (1)（$\theta = t\log n$）より

$$
-3\frac{\zeta'(\sigma)}{\zeta(\sigma)} - 4\operatorname{Re}\frac{\zeta'(\sigma + it)}{\zeta(\sigma + it)} - \operatorname{Re}\frac{\zeta'(\sigma + 2it)}{\zeta(\sigma + 2it)}
= \sum_{n = 2}^{\infty} \frac{\Lambda(n)}{n^\sigma}\Bigl(3 + 4\cos(t\log n) + \cos(2t\log n)\Bigr)
\ge 0
$$

が得られる。まったく同様に、<!--ref:zeta-wall#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-log-derivative-and-real-wall.md#thm-4-1)<!--/ref--> (3)（および一致の定理）の $\log\zeta(\sigma + i\tau) = \sum_{n=2}^\infty \frac{\Lambda(n)}{\log n} n^{-\sigma} e^{-i\tau\log n}$（$\sigma > 1$）に対して同じ重みで実部をとると、

$$
\log\Bigl(\bigl\lvert\zeta(\sigma)\bigr\rvert^3\,\bigl\lvert\zeta(\sigma + it)\bigr\rvert^4\,\bigl\lvert\zeta(\sigma + 2it)\bigr\rvert\Bigr)
= \sum_{n = 2}^{\infty} \frac{\Lambda(n)}{n^\sigma\log n}\Bigl(3 + 4\cos(t\log n) + \cos(2t\log n)\Bigr)
\ge 0
$$

となるため、指数をとって第2式を得る。$\blacksquare$

いま得た2つの不等式のうち、第2式を $\sigma \to 1+$ へ近づけるだけで $\zeta(1 + it) \ne 0$ が一瞬で証明され、さらに第1式へ <!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (3) の部分分数展開を組み合わせることで、**古典的無零点領域**までが定量的定数付きで直ちに確立される。

<a id="thm-25-1"></a>
> **定理 25.1（無条件：$\zeta(1 + it) \ne 0$ と古典的無零点領域）**
> 1. **直線 $\operatorname{Re}(s) = 1$ 上の無零点性**
>    すべての実数 $t \in \mathbb{R} \setminus \{0\}$ に対して $\zeta(1 + it) \ne 0$ が成り立つ（したがって $\zeta(s)$ は閉半平面 $\{\operatorname{Re}(s) \ge 1\} \setminus \{1\}$ 上で零点を持たない）。
> 2. **ド・ラ・ヴァレ・プサンの古典的無零点領域**
>    絶対定数 $c_0 > 0$ が存在し、$\zeta(s)$ のすべての非自明零点 $\rho = \beta + i\gamma$（したがって $0 < \beta < 1$）に対して
>    $$
>    \beta \le 1 - \frac{c_0}{\log(\lvert\gamma\rvert + 2)}
>    $$
>    が成り立つ。すなわち領域 $\bigl\{\sigma + it : \sigma \ge 1 - \frac{c_0}{\log(\lvert t\rvert + 2)},\ (\sigma, t) \ne (1, 0)\bigr\}$ の内部には $\zeta(s)$ の零点は1つも存在しない。

**証明.** **(1)** もしある $t_0 \in \mathbb{R} \setminus \{0\}$ で $\zeta(1 + it_0) = 0$ であったと仮定する。$\zeta(s)$ は $1 + it_0$ の近傍で正則ゆえ $\sigma \to 1+$ のとき $\zeta(\sigma + it_0) = O_{t_0}(\sigma - 1)$、また $1 + 2it_0 \ne 1$ でも正則ゆえ $\zeta(\sigma + 2it_0) = O_{t_0}(1)$ である。一方 $s = 1$ は1位の極（<!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref--> (2)）ゆえ $\sigma \to 1+$ で $\zeta(\sigma) = O((\sigma - 1)^{-1})$。したがって <!--ref:pnt#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (2) の積をとると、$\sigma \to 1+$ で

$$
1 \le \bigl\lvert\zeta(\sigma)\bigr\rvert^3\,\bigl\lvert\zeta(\sigma + it_0)\bigr\rvert^4\,\bigl\lvert\zeta(\sigma + 2it_0)\bigr\rvert
= O_{t_0}\!\left((\sigma - 1)^{-3} (\sigma - 1)^4 \cdot 1\right)
= O_{t_0}(\sigma - 1) \xrightarrow{\sigma \to 1+} 0
$$

となり矛盾が生じる！ よってすべての $t \ne 0$ で $\zeta(1 + it) \ne 0$ である。

**(2)** 共役対称性より $\gamma > 0$ の非自明零点 $\rho = \beta + i\gamma$ について示せば十分である。<!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (3) の第1式から符号を反転して実部をとると、$\sigma \in (1, 2]$ かつ $\tau \in \mathbb{R}$ に対して

$$
-\operatorname{Re}\frac{\zeta'(\sigma + i\tau)}{\zeta(\sigma + i\tau)}
= \operatorname{Re}\frac{1}{\sigma - 1 + i\tau}
+ \frac{1}{2}\operatorname{Re}\frac{\Gamma'\!\left(\frac{\sigma + i\tau}{2} + 1\right)}{\Gamma\!\left(\frac{\sigma + i\tau}{2} + 1\right)}
- \sum_{\rho'} \operatorname{Re}\left(\frac{1}{\sigma + i\tau - \rho'} + \frac{1}{\rho'}\right)
+ O(1)
$$

が成り立つ（定数 $B + \frac{1}{2}\log\pi$ を $O(1)$ に含めた）。ここで右辺のガンマ項は $\operatorname{Re}(\frac{\sigma+i\tau}{2} + 1) > \frac{3}{2}$ ゆえ <!--ref:stirling-jensen#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref--> (3) より $O(\log(\lvert\tau\rvert + 2))$ で抑えられる。

そして決定的なのが零点和の各項の**符号**である！ すべての非自明零点 $\rho' = \beta' + i\gamma'$ は $0 < \beta' < 1 < \sigma$ を満たすため、

$$
\begin{aligned}
\operatorname{Re}\frac{1}{\rho'} &= \frac{\beta'}{\lvert\rho'\rvert^2} > 0, \\
\operatorname{Re}\frac{1}{\sigma + i\tau - \rho'} &= \frac{\sigma - \beta'}{(\sigma - \beta')^2 + (\tau - \gamma')^2} > 0
\end{aligned}
$$

が**すべての $\rho'$ で厳密に正**になる<!--mn:mn-25-2-->。よって和の前のマイナス符号を考慮すれば、和からどんな非自明零点を残して残りをすべて捨てても上界が大きくなる一方である！

::: margin mn-25-2 | すべての項の符号が同じになる奇跡 | すべての $\rho'$ で厳密に正
部分分数展開の中で $-\operatorname{Re}\bigl(\frac{1}{s - \rho'} + \frac{1}{\rho'}\bigr) < 0$ がすべての零点 $\rho'$ について負であるため、評価したい対象の零点 $\rho$ 1個だけを取り出して、残り無数の未知の零点 $\rho' \ne \rho$ をすべて丸ごと捨て去ることができます。これが局所的な比較を可能にする核心です。
:::

いま与えられた零点 $\rho = \beta + i\gamma$（$\gamma \ge \gamma_0 := 2$ として考えよう；実は任意の $0 < \gamma \le 2$ には(1)と零点の孤立性から零点が有限個しかなく、しかも <!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> よりすべて $\beta' < 1$ ゆえ最後に最小の $c_0$ を調整すれば全領域に及ぶ）に対し、$\sigma \in (1, 2]$ として3点 $\tau = 0, \gamma, 2\gamma$ を評価しよう（$\gamma \ge 2$ で $\operatorname{Re}\frac{1}{\sigma - 1 + i\gamma} = \frac{\sigma - 1}{(\sigma - 1)^2 + \gamma^2} \le \frac{1}{4}$ かつ $\tau = 2\gamma$ も同様に $O(1)$）：
1. $\tau = 0$ のとき：極項は $\frac{1}{\sigma - 1}$ であり、零点項をすべて捨てて $-\frac{\zeta'(\sigma)}{\zeta(\sigma)} \le \frac{1}{\sigma - 1} + A_1$（あるいは $\le \frac{1}{\sigma - 1} + A\log(\gamma + 2)$）。
2. $\tau = \gamma$ のとき：極項は $O(1)$、零点項では $\rho' = \rho$ だけを残し（他の $\rho'$ は正実部ゆえすべて捨てる）、$-\operatorname{Re}\frac{\zeta'(\sigma + i\gamma)}{\zeta(\sigma + i\gamma)} \le -\frac{1}{\sigma - \beta} + A\log(\gamma + 2)$。
3. $\tau = 2\gamma$ のとき：極項は $O(1)$、零点項はすべて捨てて $-\operatorname{Re}\frac{\zeta'(\sigma + 2i\gamma)}{\zeta(\sigma + 2i\gamma)} \le A\log(\gamma + 2)$。

ここで $A \ge 1$ は上の絶対定数である。これらを <!--ref:pnt#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (2) 第1式へ代入すると、すべての $\sigma \in (1, 2]$ で

$$
0 \le \frac{3}{\sigma - 1} - \frac{4}{\sigma - \beta} + 8 A\log(\gamma + 2)
$$

が成り立つ！ ここで $\sigma := 1 + \frac{c}{\log(\gamma + 2)}$（ただし $c := \frac{1}{16 A} \le \frac{1}{16}$ ゆえ $\sigma \in (1, 2]$）と選ぶと、$8 A\log(\gamma + 2) = \frac{1}{2(\sigma - 1)}$ となるから、

$$
\frac{4}{\sigma - \beta} \le \frac{7}{2(\sigma - 1)}
\implies \sigma - \beta \ge \frac{8}{7}(\sigma - 1)
\implies 1 - \beta \ge \frac{1}{7}(\sigma - 1)
= \frac{c}{7\log(\gamma + 2)}
$$

を得る！ 最後に、$0 < \gamma < 2$ の範囲では閉矩形 $[0, 1] \times [-2, 2]$ 内には <!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (1) より零点が有限個しかなく、(1) および $0 < \beta' < 1$ よりそれら有限個の零点の最大実部 $\beta_{\mathrm{fin}} < 1$ であるから、$c_0 := \min\!\left(\frac{c}{7},\, (1 - \beta_{\mathrm{fin}})\log 4\right) > 0$ と定めれば、すべての非自明零点 $\rho = \beta + i\gamma$ に対して $\beta \le 1 - \frac{c_0}{\log(\lvert\gamma\rvert + 2)}$ が成立する。$\blacksquare$

<a id="fig-25-01"></a>
::: figure fig-25-01 対話型図解 25.1：3点釣り合い $3+4\cos\theta+\cos 2\theta \ge 0$ と $\sigma = 1$ の極押し出し（未実装）
1. 角度 $\theta$（または素数位相 $t\log p$）を動かし、関数 $f(\theta) = 3 + 4\cos\theta + \cos 2\theta = 2(1+\cos\theta)^2$ が $\theta = \pi$ でちょうど $0$ に接し決して負にならない様子を観察しよう。
2. 右側パネルで仮定の零点実部 $\beta$ と高さ $\gamma$ に応じて $\sigma = 1 + \frac{c}{\log\gamma}$ を動かしたとき、$\frac{3}{\sigma - 1}$ の押し上げ力が $\frac{4}{\sigma - \beta}$ の吸い込み力に勝つ限界線として無零点曲線 $\sigma = 1 - \frac{c_0}{\log(\lvert t\rvert + 2)}$ が浮かび上がる様子を体験しよう。
:::

---

<a id="sec-25-2"></a>
## §25.2 素数定理の完全証明（無条件・誤差項付き）

::: prereq
### 打ち切り明示公式（全領域一様形） | <!--ref:perron-distributions#thm-22-3|第{n}章 §{n}.3 定理 {n}.3-->[第22章 §22.3 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref-->
半整数点 $x_* = \lfloor x\rfloor + \frac{1}{2}$ における打ち切り明示公式（誤差 $O\!\left(\frac{x(\log(xT))^2}{T}\right)$）。
### 古典的無零点領域と零点局所密度 | <!--ref:pnt#thm-25-1|§{n}.1 定理 {n}.1-->[§25.1 定理 25.1](#thm-25-1)<!--/ref-->・<!--ref:zeros#thm-16-3|第{n}章 §{n}.3 定理 {n}.3-->[第16章 §16.3 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref-->
$\beta \le 1 - \frac{c_0}{\log(\lvert\gamma\rvert + 2)}$ と $\sum_{\lvert\gamma\rvert \le T} \frac{1}{\lvert\rho\rvert} \ll (\log T)^2$。
### 素数計数関数間の標準移行 | <!--ref:prime-map#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-chebyshev-and-prime-error.md#lem-2-1)<!--/ref-->・<!--ref:riemann-1859#lem-24-1|第{n}章 §{n}.3 補題 {n}.1-->[第24章 §24.3 補題 24.1](./ch24-reading-riemann-1859.md#lem-24-1)<!--/ref-->
$\psi(x)$ と $\vartheta(x)$、および部分積分による $\pi(x)$ への移行。
:::

無零点領域（<!--ref:pnt#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->）が手に入った今、<!--ch:perron-distributions-->[第22章](./ch22-perron-formula-and-horizontal-contours.md)<!--/ch-->の打ち切り明示公式で打ち切り高さ $T = T(x)$ を最適に選ぶだけで、<!--ch:prime-map-->[第2章](./ch02-chebyshev-and-prime-error.md)<!--/ch-->からの大目標であった**素数定理**が誤差項付きで無条件に完成する！

<a id="thm-25-2"></a>
> **定理 25.2（無条件・誤差項付き素数定理：アダマール＝ド・ラ・ヴァレ・プサンの定理）**
> 絶対定数 $c_1 > 0,\ c_2 > 0$ が存在し、すべての実数 $x \ge 2$ に対して次が成り立つ：
>
> 1. $\psi(x) = x + O\!\left(x\exp\bigl(-c_1\sqrt{\log x}\bigr)\right)$。
> 2. $\vartheta(x) = x + O\!\left(x\exp\bigl(-c_1\sqrt{\log x}\bigr)\right)$。
> 3. $\pi(x) = \operatorname{li}(x) + O\!\left(x\exp\bigl(-c_2\sqrt{\log x}\bigr)\right) = \operatorname{Li}(x) + O\!\left(x\exp\bigl(-c_2\sqrt{\log x}\bigr)\right)$。
>    とくに $\lim_{x \to \infty} \frac{\pi(x)}{x / \log x} = 1$（**素数定理**、Prime Number Theorem）が成り立つ。

**証明.** **(1)** 任意の実数 $x \ge 2$ に対して半整数 $x_* := \lfloor x\rfloor + \frac{1}{2}$ を選ぶ。$x$ と $x_*$ の間には整数がない（または $x = \lfloor x\rfloor$ が整数である）ため $\psi(x) = \psi_0(x_*)$ かつ $x \le x_* < x + 1,\ \langle x_*\rangle = \frac{1}{2}$ が成り立つ。任意の $T \ge 2$ に対して <!--ref:perron-distributions#thm-22-3|第{n}章 定理 {n}.3-->[第22章 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref--> (1) を $x_*$ に適用し、定数項と $-\frac{1}{2}\log(1 - x_*^{-2})$ を $O(1)$ にまとめると、

$$
\psi(x) - x
= (x_* - x) - \sum_{\lvert\gamma\rvert \le T} \frac{x_*^\rho}{\rho} + O\!\left(\frac{x(\log(xT))^2}{T} + 1\right).
$$

まず $\lvert\gamma\rvert \le T$ における逆数和を見積もる。<!--ref:zeros#thm-16-3|第{n}章 定理 {n}.3-->[第16章 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref--> (3) より区間 $[n, n + 1]$（$n \ge 1$）内の零点数が高々 $O(\log(n + 2))$ 個、各零点で $\lvert\rho\rvert \ge n$（$\lvert\gamma\rvert \le 1$ には零点がないか有限個）ゆえ、

$$
\sum_{\lvert\gamma\rvert \le T} \frac{1}{\lvert\rho\rvert}
\le 2\sum_{1 \le n \le T} \frac{N(n + 1) - N(n)}{n} + O(1)
\ll \sum_{1 \le n \le T} \frac{\log(n + 2)}{n}
\ll (\log T)^2.
$$

一方、<!--ref:pnt#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref--> (2) よりすべての $\lvert\gamma\rvert \le T$ について $\beta \le 1 - \frac{c_0}{\log(T + 2)}$ であるから、$x_*^\beta = x_* \cdot x_*^{\beta - 1} \le (x + 1)\exp\!\left(-\frac{c_0\log x}{\log(T + 2)}\right)$ が成り立つ。したがって

$$
\bigl\lvert \psi(x) - x\bigr\rvert
\ll x(\log T)^2 \exp\!\left(-\frac{c_0\log x}{\log(T + 2)}\right)
+ \frac{x\bigl(\log(xT)\bigr)^2}{T}
+ 1.
$$

ここで2つの指数減衰因子 $\exp(-\frac{c_0\log x}{\log(T+2)})$ と $T^{-1} = \exp(-\log T)$ がちょうど釣り合うように高さ $T$ を選ぼう！ 具体的には $x \ge e^{4 / c_0}$ に対し $\log T := \sqrt{\frac{c_0}{2}\log x}$（よって $T = \exp(\sqrt{\frac{c_0}{2}\log x}) \ge \sqrt{2} \to 2$ 以上となる $x \ge x_0$ をとる）とおくと、$T \ge 2$ で $\log(T + 2) \le 2\log T$ ゆえ

$$
\frac{c_0\log x}{\log(T + 2)}
\ge \frac{c_0\log x}{2\sqrt{\frac{c_0}{2}\log x}}
= \sqrt{\frac{c_0}{2}\log x}
= \log T
$$

が成り立ち、さらに $\log(xT) \ll \log x$ および $\log T \ll \sqrt{\log x}$ ゆえ、両項ともに

$$
\bigl\lvert \psi(x) - x\bigr\rvert
\ll x(\log x)^2 \exp\!\left(-\sqrt{\frac{c_0}{2}\log x}\right)
$$

で抑えられる。任意定数 $c_1 := \frac{1}{2}\sqrt{\frac{c_0}{2}} > 0$ をとれば $u^2 e^{-u} \ll 1$（$u = \sqrt{\frac{c_0}{2}\log x}$）により $(\log x)^2 \exp(-c_1\sqrt{\log x}) \ll 1$ であり、有限区間 $2 \le x \le x_0$ は $O$ の暗黙定数に吸収して (1) が証明される！

**(2)** 定義より $\psi(x) - \vartheta(x) = \sum_{k = 2}^{\lfloor\log_2 x\rfloor} \vartheta(x^{1/k})$ である。各 $k \ge 2$ で $x^{1/k} \le \sqrt{x}$ であり、<!--ref:prime-map#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref--> より $\vartheta(t) \le \psi(t) \le C t$ ゆえ、

$$
0 \le \psi(x) - \vartheta(x)
\le \sum_{k = 2}^{\lfloor\log_2 x\rfloor} C\,x^{1/k}
\le C\,\sqrt{x}\,\log_2 x
\ll \sqrt{x}\log x.
$$

$x^{1/2}\log x = x\cdot x^{-1/2}\log x \ll x\exp(-c_1\sqrt{\log x})$ ゆえ (1) から直ちに (2) を得る。

**(3)** <!--ref:riemann-1859#lem-24-1|第{n}章 補題 {n}.1-->[第24章 補題 24.1](./ch24-reading-riemann-1859.md#lem-24-1)<!--/ref--> (2) と同じアベル部分積分（重み $\Lambda(n)/\log n$ ではなく素数 $p \le x$ 上の $1 = \frac{\log p}{\log x} + \log p\int_p^x \frac{dt}{t(\log t)^2}$）を行うと、すべての $x \ge 2$ で

$$
\pi(x)
= \frac{\vartheta(x)}{\log x} + \int_2^x \frac{\vartheta(t)}{t(\log t)^2}\,dt
$$

が成り立つ。一方、$\operatorname{Li}(x) = \int_2^x \frac{dt}{\log t} = \frac{x}{\log x} - \frac{2}{\log 2} + \int_2^x \frac{dt}{(\log t)^2}$ であるから、両式の差をとり $\Delta(t) := \vartheta(t) - t$ とおくと、

$$
\pi(x) - \operatorname{Li}(x)
= \frac{\Delta(x)}{\log x} + \frac{2}{\log 2} + \int_2^x \frac{\Delta(t)}{t(\log t)^2}\,dt.
$$

(2) より $\lvert\Delta(t)\rvert \le A t\exp(-c_1\sqrt{\log t})$ であるから、第1項は $\le A x\exp(-c_1\sqrt{\log x})$ で抑えられ、第3項の積分も $[2, \sqrt{x}]$ と $[\sqrt{x}, x]$ に分割すれば（$\int_2^{\sqrt{x}} \ll \sqrt{x}$、また $t \in [\sqrt{x}, x]$ では $\exp(-c_1\sqrt{\log t}) \le \exp(-\frac{c_1}{\sqrt{2}}\sqrt{\log x})$ と $t^{-1}(\log t)^{-2} \le (\log 2)^{-2}$ あるいは積分 $\int_{\sqrt{x}}^x \frac{dt}{(\log t)^2} \ll \frac{x}{(\log x)^2}$ より）、

$$
\left\lvert \int_2^x \frac{\Delta(t)}{t(\log t)^2}\,dt \right\rvert
\ll \sqrt{x} + x\exp\!\left(-\frac{c_1}{\sqrt{2}}\sqrt{\log x}\right)
$$

となる。$c_2 := \frac{c_1}{2} \le \frac{c_1}{\sqrt{2}}$ とおけば $\pi(x) = \operatorname{Li}(x) + O(x\exp(-c_2\sqrt{\log x}))$ であり、$\operatorname{li}(x) - \operatorname{Li}(x) = \operatorname{li}(2) = O(1)$ より $\operatorname{li}(x)$ 版も同様、さらに部分積分 $\operatorname{Li}(x) = \frac{x}{\log x} + O\bigl(\frac{x}{(\log x)^2}\bigr)$ より $\lim_{x \to \infty}\frac{\pi(x)}{x/\log x} = 1$ が完全に証明された。$\blacksquare$

---

<a id="sec-25-3"></a>
## §25.3 条件付き評価と「古典的手法の壁」

::: prereq
### 打ち切り明示公式と零点密度 | <!--ref:perron-distributions#thm-22-3|第{n}章 §{n}.3 定理 {n}.3-->[第22章 §22.3 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref-->・<!--ref:pnt#thm-25-2|§{n}.2 定理 {n}.2-->[§25.2 定理 25.2](#thm-25-2)<!--/ref-->
半整数点での打ち切り明示公式と $\sum_{\lvert\gamma\rvert \le T}\frac{1}{\lvert\rho\rvert} \ll (\log T)^2$。
### パラメータ付き広義積分の正則性と一致の定理 | <!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-4|定理 {n}.4-->[定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->
誤差上界から積分表示を左半平面へ正則延長し、無零点性を導くための武器。
:::

<!--ref:pnt#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref--> で私たちが無条件に手に入れた誤差項 $O\bigl(x\exp(-c\sqrt{\log x})\bigr)$ は、どんな $x^\alpha$（$\alpha < 1$）と比べても圧倒的に大きい（例えば $x = 10^{100}$ でも $\exp(-\sqrt{\log x})$ は多項式的減衰に遠く及ばない）。では、もし**リーマン予想**（RH）が真であったならば、素数分布の誤差はどこまで劇的に縮むのだろうか。そして逆に、その平方根誤差の成立はリーマン予想そのものと厳密に同値なのだろうか。

1901年にスウェーデンの数学者**ヘルゲ・フォン・コッホ**（Helge von Koch）が証明した次の定理が、その完全な答えを与える。

<a id="thm-25-3"></a>
> **定理 25.3（条件付き誤差評価とリーマン予想の厳密な同値性：フォン・コッホの定理）**
> 定数 $\Theta \in [\frac{1}{2}, 1)$ を固定するとき、以下の2つの条件は**互いに厳密に同値**である：
>
> - **(Z) 無零点条件**
>   $\zeta(s)$ のすべての非自明零点 $\rho$ が $\operatorname{Re}(\rho) \le \Theta$ を満たす（とくに $\Theta = \frac{1}{2}$ のとき、関数等式 $\xi(s) = \xi(1 - s)$ よりこれが**リーマン予想**、すなわち RH そのものである）。
> - **(E) 誤差評価**
>   すべての $x \ge 2$ に対して $\psi(x) = x + O_\Theta\!\left(x^\Theta(\log x)^2\right)$（したがって任意の $\varepsilon > 0$ で $\psi(x) = x + O_{\Theta, \varepsilon}(x^{\Theta + \varepsilon})$）が成り立つ。
>
> とくに **（RH 仮定下）**、$\Theta = \frac{1}{2}$ として次の条件付き最良評価が成り立つ：
>
> $$
> \begin{aligned}
> \psi(x) &= x + O\!\left(\sqrt{x}\,(\log x)^2\right), \\
> \pi(x) &= \operatorname{li}(x) + O\!\left(\sqrt{x}\,\log x\right).
> \end{aligned}
> $$

**証明.** **[(Z) $\implies$ (E) および $\pi(x)$ 評価]** すべての非自明零点が $\beta = \operatorname{Re}(\rho) \le \Theta$ を満たすと仮定する。任意の $x \ge 2$ に対して半整数 $x_* := \lfloor x\rfloor + \frac{1}{2}$ をとり、打ち切り高さとして $T := x$ を選んで <!--ref:perron-distributions#thm-22-3|第{n}章 定理 {n}.3-->[第22章 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref--> (1) を適用すると、

$$
\psi(x) - x
= (x_* - x) - \sum_{\lvert\gamma\rvert \le x} \frac{x_*^\rho}{\rho}
+ O\!\left(\frac{x\bigl(\log(x^2)\bigr)^2}{x} + 1\right).
$$

仮定 (Z) より各零点で $\lvert x_*^\rho\rvert = x_*^\beta \le (x + 1)^\Theta \ll x^\Theta$ であり、<!--ref:pnt#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref--> の証明で確認した $\sum_{\lvert\gamma\rvert \le x}\frac{1}{\lvert\rho\rvert} \ll (\log x)^2$ を用いれば、

$$
\bigl\lvert \psi(x) - x\bigr\rvert
\ll x^\Theta (\log x)^2 + (\log x)^2
\ll x^\Theta (\log x)^2
$$

（$\Theta \ge \frac{1}{2} > 0$ より $(\log x)^2$ は $x^\Theta(\log x)^2$ に吸収される）が得られ、(E) が従う。

さらに $\Theta = \frac{1}{2}$（より一般に任意の $\Theta \in [\frac{1}{2}, 1)$）に対し $\vartheta(x) = \psi(x) + O(\sqrt{x}\log x) = x + O(x^\Theta(\log x)^2)$ であるから、<!--ref:pnt#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref--> (3) の部分積分表示へ $\Delta(t) = \vartheta(t) - t = O(t^\Theta(\log t)^2)$ を差し込むと、

$$
\begin{aligned}
\bigl\lvert \pi(x) - \operatorname{Li}(x)\bigr\rvert
&\le \frac{\lvert\Delta(x)\rvert}{\log x} + \frac{2}{\log 2} + \int_2^x \frac{\lvert\Delta(t)\rvert}{t(\log t)^2}\,dt \\
&\ll x^\Theta\log x + \int_2^x t^{\Theta - 1}\,dt
\ll x^\Theta\log x
\end{aligned}
$$

となる（最後の積分は $\int_2^x t^{\Theta - 1}\,dt \le \frac{x^\Theta}{\Theta} \ll x^\Theta$ による）。$\operatorname{li}(x) - \operatorname{Li}(x) = O(1)$ ゆえ、とくに RH 仮定下で $\pi(x) = \operatorname{li}(x) + O(\sqrt{x}\log x)$ が証明された。

**[(E) $\implies$ (Z)]** 任意の $\varepsilon > 0$ に対して $\lvert\psi(t) - t\rvert \le C_\varepsilon t^{\Theta + \varepsilon}$（$t \ge 1$）が成り立つと仮定する（$1 \le t < 2$ は $\psi(t) = 0$ ゆえ自明に抑えられる）。まず $\operatorname{Re}(s) > 1$ で $-\frac{\zeta'(s)}{\zeta(s)} - \frac{1}{s - 1}$ の積分表示を作る。任意の整数 $N \ge 2$ と $\operatorname{Re}(s) > 1$ に対して、恒等式 $n^{-s} = N^{-s} + s\int_n^N t^{-s - 1}\,dt$ に $\Lambda(n)$ を掛けて $2 \le n \le N$ で足し合わせると、

$$
\sum_{n = 2}^{N} \frac{\Lambda(n)}{n^s}
= \frac{\psi(N)}{N^s} + s\int_2^N \frac{\psi(t)}{t^{s + 1}}\,dt.
$$

<!--ref:prime-map#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref--> より $\psi(N) \ll N$ ゆえ $\operatorname{Re}(s) > 1$ で $\frac{\psi(N)}{N^s} \xrightarrow{N \to \infty} 0$ となり、また $[1, 2)$ 上では $\psi(t) = 0$ ゆえ $\operatorname{Re}(s) > 1$ 上で

$$
-\frac{\zeta'(s)}{\zeta(s)} = s\int_1^\infty \frac{\psi(t)}{t^{s + 1}}\,dt
$$

が成立する。一方、$s\int_1^\infty \frac{t}{t^{s + 1}}\,dt = s\int_1^\infty t^{-s}\,dt = \frac{s}{s - 1} = 1 + \frac{1}{s - 1}$ を差し引けば、すべての $\operatorname{Re}(s) > 1$ で

$$
-\frac{\zeta'(s)}{\zeta(s)} - \frac{1}{s - 1}
= 1 + s\int_1^\infty \frac{\psi(t) - t}{t^{s + 1}}\,dt
$$

を得る。ここで右辺を $G(s)$ とおこう。任意の $\varepsilon > 0$ に対し、開半平面 $\Omega_\varepsilon := \{s \in \mathbb{C} : \operatorname{Re}(s) > \Theta + 2\varepsilon\}$ 上の任意の点 $s$ と $t \ge 1$ について

$$
\left\lvert \frac{\psi(t) - t}{t^{s + 1}}\right\rvert
\le C_\varepsilon\,t^{\Theta + \varepsilon - (\Theta + 2\varepsilon) - 1}
= C_\varepsilon\,t^{-1 - \varepsilon}
$$

となり、$\int_1^\infty t^{-1 - \varepsilon}\,dt = \frac{1}{\varepsilon} < \infty$ ゆえ <!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref--> によって $G(s)$ は $\Omega_\varepsilon$ 全体で**正則な関数**となる。$\varepsilon > 0$ は任意であるから、$G(s)$ は開半平面 $\{\operatorname{Re}(s) > \Theta\}$ 全域で正則であり、$\operatorname{Re}(s) > 1$ で有理型関数 $-\frac{\zeta'(s)}{\zeta(s)} - \frac{1}{s - 1}$ と一致する！

もし $\zeta(s)$ が $\operatorname{Re}(\rho) > \Theta$ となる非自明零点 $\rho$ を持っていたと仮定すると、$\rho \ne 1$（$s = 1$ は極）ゆえ $-\frac{\zeta'(s)}{\zeta(s)} - \frac{1}{s - 1}$ は $s = \rho$ に留数 $-m_\rho \ne 0$ の1位の極を持つはずだが、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）よりこれは $\{\operatorname{Re}(s) > \Theta\}$ 上の正則関数 $G(s)$ に等しいため矛盾する！ ゆえにすべての非自明零点で $\operatorname{Re}(\rho) \le \Theta$ が成り立つ（$\Theta = \frac{1}{2}$ では <!--ref:functional-equation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref--> の $\xi(s) = \xi(1 - s)$ から対称に $\operatorname{Re}(\rho) < \frac{1}{2}$ の零点も排除され、すべての非自明零点が $\operatorname{Re}(\rho) = \frac{1}{2}$ に並ぶ）。$\blacksquare$

---

<a id="sec-25-3-wall"></a>
### なぜ古典的手法では $\operatorname{Re}(s) = \frac{1}{2}$ へ届かないのか——「古典的手法の壁」の構造解析

ここで第III部を締めくくるにあたり、**なぜアダマールやド・ラ・ヴァレ・プサンの美しい手法をどれほど工夫しても、$\operatorname{Re}(s) = 1$ の近くからほとんど動けず、ましてや $\operatorname{Re}(s) = \frac{1}{2}$ に決して到達できないのか**という本質的な理由を、数式の構造から直視しておこう。

1. **極 $s = 1$ の近傍局所性に縛られる構造**
   <!--ref:pnt#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref--> で威力を発揮した不等式 $3 + 4\cos\theta + \cos 2\theta \ge 0$ は、$\sigma > 1$（つまりディリクレ級数の絶対収束領域）における非負係数 $\Lambda(n) \ge 0$ を前提としている。より一般の非負三角多項式 $P(\theta) = \sum_{k=0}^d c_k \cos(k\theta) \ge 0$（$c_k \ge 0$）を使っても、$\int_0^{2\pi} P(\theta)(1 - \cos\theta)\,d\theta \ge 0$ より必ず $c_0 > \frac{1}{2}c_1$ が強制される（<!--ex:pnt#exr-25-4|問題 25.4-->[問題 25.4](../exercises/ex25.md#exr-25-4)<!--/ex-->）。
   その結果、$\frac{c_0}{\sigma - 1} - \frac{c_1}{\sigma - \beta} + O(\log\gamma) \ge 0$ という不等式で矛盾を起こせるのは、$\sigma$ を極 $1$ のすぐそば（$\sigma = 1 + \frac{c}{\log\gamma}$）へ近づけて $\frac{c_0}{\sigma - 1}$ と $\frac{c_1}{\sigma - \beta}$ を同程度の大きさ $\asymp \log\gamma$ にできるときだけ——言い換えれば**$\beta$ が $1 - O(1/\log\gamma)$ にいる場合だけ**である！ もしある零点が $\beta = 0.99$ にあったとしたら、$\sigma > 1$ に留まる限り $\frac{c_1}{\sigma - 0.99} \le 100 c_1 = O(1)$ であり、極側の $+\frac{c_0}{\sigma - 1}$ にも背景のガンマ項 $+O(\log\gamma)$ にもまったく太刀打ちできない。
2. **指数和・凸性法（ヴィノグラードフ＝コロボフ法）でも越えられない $\sigma = 1$ の重力圏**
   1958年に**イヴァン・ヴィノグラードフ**（Ivan Vinogradov）と**ニコライ・コロボフ**（Nikolai Korobov）が指数和評価を用いて無零点領域を $1 - c(\log\lvert t\rvert)^{-2/3}(\log\log\lvert t\rvert)^{-1/3}$ へと改良し（素数定理の誤差も $O(x\exp(-c(\log x)^{3/5}(\log\log x)^{-1/5}))$ へ前進した）、20世紀以降の古典解析的整数論は限界まで洗練された。しかしそれでもなお、**どの $\varepsilon_0 > 0$ をとっても帯領域 $\operatorname{Re}(s) > 1 - \varepsilon_0$ の零点を1つも排除できない**という「幅 $o(1)$ の壁」は一歩も破られていない<!--mn:mn-25-3-->！

::: margin mn-25-3 | なぜ $s = 1$ の極のそばから離れられないのか | 幅 $o(1)$ の壁
ディリクレ級数の絶対収束領域 $\{\operatorname{Re}(s) > 1\}$ の境界上ではオイラー積と $\Lambda(n) \ge 0$ の正値性がそのまま使えますが、$\operatorname{Re}(s) < 1$ へ踏み込んだ途端に級数は発散し、各素数 $p$ の波 $p^{-s} = p^{-\sigma}e^{-it\log p}$ が互いに干渉し始めます。古典的手法は $\operatorname{Re}(s) = 1$ の極の「強さ」に頼って零点を押し返しているため、極の影響が弱まる $\sigma \le 1 - \varepsilon_0$ の領域では原理的に無力なのです。
:::

<a id="fig-25-02"></a>
::: figure fig-25-02 対話型図解 25.2：無条件の誤差バンドとリーマン予想（RH）誤差バンドの比較（未実装）
1. $x$ を $10^2$ から $10^{12}$ まで対数軸で動かし、無条件の素数定理誤差曲線 $\exp(-c\sqrt{\log x})$ とリーマン予想（RH）の誤差曲線 $x^{-1/2}(\log x)^2$（および平方根誤差絶対値 $x^{1/2}\log x$）の乖離を比べよう。
2. 無条件誤差と $x$ の間にどれほど巨大な隔たりがあるか（しかし $\operatorname{Re}(s) = 1 - \varepsilon_0$ の無零点領域なしには決して $x^\Theta$ 型へ降りられないこと）を数値として実感しよう。
:::

では、この「古典的手法の壁」を突破するためには何が必要だったのだろうか——。答えは、本書第IV部および第V部で展開される**2つの革命的な視点の転換**にある：

- **第IV部（<!--ch:finite-fields..smoothed-reduction-->[第26章](../outline.md#ch-finite-fields)〜[第31章](../outline.md#ch-smoothed-reduction)<!--/ch-->）：別の宇宙での成功と帰着原理**
  有限体 $\mathbb{F}_q$ 上の代数曲線 $C$ には、$\mathbb{Z}$ 上には存在しない代数構造——**フロベニウス自己準同型**——が備わっている。この構造をハッセ微分と組み合わせて多項式の「高い重複度」を作る**ステパノフ法**によって、有限体上の曲線版リーマン予想 $\lvert N_n - (q^n + 1)\rvert \le 2g q^{n/2}$ は初等的に完全証明された。そして第III部で準備した平滑化素数和とランダウの片側帰着を使えば、整数上のリーマン予想もまた「平滑化素数和に対する $O(x^{1/2 + \varepsilon})$ 型の上界・片側評価」へと厳密に帰着される。
- **第V部（<!--ch:number-fields..main-inequality-->[第35章](../outline.md#ch-number-fields)〜[第44章](../outline.md#ch-main-inequality)<!--/ch-->）：整数の上に有限次元の正定値舞台を築く**
  有限体で「多項式の次数上界と高い重複度」が果たした役割を、ついに通常の整数 $\mathbb{Z}$ と CM 数体の上で実現したのが2026年11月の**レヴェント・アルポゲ**（Levent Alpöge）らの画期的証明（[`[Alp26]`](../references/bibliography.md#bib-alp26)）である。総定値ユニタリ群上の保型形式と、<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->・<!--ch:riemann-1859-->[第24章](./ch24-reading-riemann-1859.md)<!--/ch-->で見たテータ変換を極限まで進化させた**連鎖テータリフト**（<!--ch:theta-lifts-->[第41章](../outline.md#ch-theta-lifts)<!--/ch-->）によって、誤差の大きさからグラム行列式の「解析的上界」を搾り出し、算術的なラリス内積の「下界」と衝突させることで、ついに167年越しの壁を突き破ったのである。

---

<a id="sec-25-4"></a>
## §25.4 演習問題

素数定理の周辺帰結・$1/\zeta(1 + it)$ の定量評価・メビウス関数和の収束・そしてなぜ $c_0 > \frac{1}{2}c_1$ の壁を越えられないかを自分の手で確かめよう。解答は各問下の折りたたみ欄を参照せよ（[`ex25.md`](../exercises/ex25.md)）。

1. **問題 25.1（計算・応用｜★★☆）**
   誤差項付き素数定理（<!--ref:pnt#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref--> (3)）を用いて、$n$ 番目の素数 $p_n$ が漸近公式 $p_n = n\log n + n\log\log n + O(n)$（とくに $p_n \sim n\log n$）を満たすことを証明せよ（<!--ex:pnt#exr-25-1|問題 25.1-->[問題 25.1](../exercises/ex25.md#exr-25-1)<!--/ex-->）。
2. **問題 25.2（評価｜★★☆）**
   <!--ref:pnt#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (2) 第2式 $\lvert\zeta(\sigma)^3\zeta(\sigma + it)^4\zeta(\sigma + 2it)\rvert \ge 1$ と古典的評価 $\lvert\zeta(\sigma + i\tau)\rvert \ll \log(\lvert\tau\rvert + 2)$（$\sigma \ge 1,\ \lvert\tau\rvert \ge 2$）および $\lvert\zeta'(\sigma + i\tau)\rvert \ll (\log(\lvert\tau\rvert + 2))^2$ を組み合わせることにより、$1/\zeta(1 + it) = O\bigl((\log(\lvert t\rvert + 2))^7\bigr)$（より精密な対数微分経由の議論なら $O(\log(\lvert t\rvert + 2))$）が従う仕組みを確かめよ（<!--ex:pnt#exr-25-2|問題 25.2-->[問題 25.2](../exercises/ex25.md#exr-25-2)<!--/ex-->）。
3. **問題 25.3（証明・応用｜★★★）**
   <!--ref:pnt#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref--> と同様に、$1/\zeta(s)$ に対する打ち切りペロン公式（<!--ex:perron-distributions#exr-22-3|第{n}章 問題 {n}.3-->[第22章 問題 22.3](../exercises/ex22.md#exr-22-3)<!--/ex-->）と古典的無零点領域（<!--ref:pnt#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->）——および水平積分で使う $1/\zeta(s)$ 評価——を用いることで、メルテンス関数 $M(x) := \sum_{n \le x}\mu(n) = O(x\exp(-c'(\log x)^{1/10}))$、とくに $\sum_{n=1}^\infty \frac{\mu(n)}{n} = 0$ が成り立つことを証明せよ（<!--ex:pnt#exr-25-3|問題 25.3-->[問題 25.3](../exercises/ex25.md#exr-25-3)<!--/ex-->）。
4. **問題 25.4（証明｜★★★）**
   任意の非負実数係数を持つ三角多項式 $P(\theta) := \sum_{k=0}^d c_k \cos(k\theta)$（$c_k \ge 0,\ c_0 > 0$）がすべての $\theta \in \mathbb{R}$ で $P(\theta) \ge 0$ を満たすならば、必ず $c_0 > \frac{1}{2}c_1$（とくに一般には $c_1 < 2 c_0$、等号は極限でのみ近づく）が成り立つことを証明し、これが <!--ref:pnt#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref--> の無零点領域の定数比をどこまでしか改善できないかを論じよ（<!--ex:pnt#exr-25-4|問題 25.4-->[問題 25.4](../exercises/ex25.md#exr-25-4)<!--/ex-->）。

---

<a id="col-25-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――1896年の奇跡とメルテンスの3行不等式
#### 1. アダマールとド・ラ・ヴァレ・プサンによる独立同時証明（1896年）

ガウス（1792年頃）やルジャンドル（1798年）が $\pi(x) \sim x/\log x$ を数値表から予想して約100年、チェビシェフの不等式（1852年）から44年を経た**1896年**、ついに素数定理は2人の若い数学者——フランスの**ジャック・アダマール**（Jacques Hadamard）とベルギーの**シャルル・ジャン・ド・ラ・ヴァレ・プサン**（Charles Jean de la Vallée Poussin）——によって**まったく独立かつ同時に**完全証明された（[`[Had1896]`](../references/bibliography.md#bib-had1896), [`[dlVP1896]`](../references/bibliography.md#bib-dlvp1896)）。

興味深いことに、2人の戦略は少し異なっていた。アダマールは $\zeta(1 + it) \ne 0$ を示せばフォン・マンゴルトやタウバー的な議論で $\pi(x) \sim x/\log x$ に届くことを見抜き、$\operatorname{Re}\zeta(\sigma + it)$ に関する鋭い三角不等式を駆使した。一方ド・ラ・ヴァレ・プサンは、1896年の時点ですでに $\zeta(1 + it) \ne 0$ を示したうえで、さらに3年後の1899年に本節 <!--ref:pnt#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref--> (2) と同型の**定量的無零点領域**を確立し、素数定理の精密な誤差項 $O(x\exp(-c\sqrt{\log x}))$ までを一挙に打ち立てたのである。

#### 2. 1898年、メルテンスによる劇的な単純化

アダマールとド・ラ・ヴァレ・プサンの最初の1896年論文は、複素解析の議論が入り組んだ相当な長編であった。ところがわずか2年後の**1898年**、オーストリア＝ポーランドの数学者**フランツ・メルテンス**（Franz Mertens、<!--ch:zeta-wall-->[第4章](./ch04-log-derivative-and-real-wall.md)<!--/ch-->のメルテンス定理の提唱者）が、あのわずか1行の恒等式

$$
3 + 4\cos\theta + \cos 2\theta = 2(1 + \cos\theta)^2 \ge 0
$$

を発見して発表したことで、$\zeta(1 + it) \ne 0$ の証明は数行へと劇的に縮まった（[`[Edw74]`](../references/bibliography.md#bib-edw74), [`[Dav00]`](../references/bibliography.md#bib-dav00)）。そしてこの「1896年の奇跡」をもって古典的な複素解析による素数定理の理論は一つの頂点を極めるとともに、次なる第IV部・第V部のより深い構造への冒険が始まるのである。
:::
