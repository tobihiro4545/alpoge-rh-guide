# 第<!--chnum:pnt-->25<!--/chnum-->章 素数定理の証明と「古典的手法の壁」

<!--ch:prime-map-->[第2章](./ch02-chebyshev-and-prime-error.md)<!--/ch-->で私たちは、素数の階段$\pi(x)$のおおまかな大きさ（チェビシェフの不等式）を手に入れたあと、「$\pi(x) \sim \operatorname{li}(x)$（すなわち$\psi(x) \sim x$）という**素数定理**の証明は、リーマン・ゼータ関数の複素平面上の挙動が完全に明かされる第III部末尾まで預けよう」と約束した。いま、いよいよその長い旅の総決算を迎える。

<!--ch:prime-map-->[第2章](./ch02-chebyshev-and-prime-error.md)<!--/ch-->からの宿題を果たす鍵は、直線$\operatorname{Re}(s) = 1$の上にゼータ関数の零点がただの1つも存在しないこと（$t = 0$は極であり、すべての$t \in \mathbb{R} \setminus \{0\}$に対して**$\zeta(1 + it) \ne 0$**）、さらには少しだけ臨界帯の内側へ食い込む**古典的無零点領域**（classical zero-free region）

$$
\operatorname{Re}(s) \ge 1 - \frac{c_0}{\log(\lvert t\rvert + 2)}
$$

を確立することにある。驚くべきことに、この命題はわずか3つの角度の釣り合い$3 + 4\cos\theta + \cos 2\theta = 2(1 + \cos\theta)^2 \ge 0$という高校三角関数の恒等式から生まれる！ これを前章までの打ち切り明示公式（<!--ref:perron-distributions#thm-22-3|第{n}章 定理 {n}.3-->[第22章 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref-->）と結合すれば、誤差評価付きの**素数定理**が一切の未証明仮定なし、すなわち無条件で完結する。

しかし本章が真に問いたいのは、その**先**である。素数定理の達成によって$\operatorname{Re}(s) = 1$の壁は突破できた。では、なぜ固定した非負三角多項式と$s = 1$の極近傍の局所不等式に基づく本章前半の枠組みのままでは、$\operatorname{Re}(s) = 1 - \varepsilon_0$のような固定幅の帯領域やリーマン予想の舞台である$\operatorname{Re}(s) = \frac{1}{2}$へ届かないのだろうか。本章後半では、リーマン予想と平方根型の誤差評価（$\psi(x) = x + O(\sqrt{x}\,(\log x)^2)$および$\pi(x) = \operatorname{li}(x) + O(\sqrt{x}\log x)$）の厳密な同値性を証明したうえで、**「古典的手法の壁」の構造的正体**を解剖し、次部以降で有限体の曲線（第IV部）、片側帰着とディリクレ$L$関数（第V部）、数体・有限次元保型形式と連鎖テータリフト（第VI部・第VII部）、そして形式検証とその先（第VIII部）へ進む道筋を見定める。

---

<a id="sec-25-1"></a>
## §25.1 $\zeta(1 + it) \ne 0$（$t \ne 0$）と古典的無零点領域

::: prereq
### $\zeta(s)$と$\zeta'/\zeta$のオイラー積・級数表示と実数$s > 1$の対数級数 | <!--ref:zeta-wall#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-log-derivative-and-real-wall.md#thm-4-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->
実数$s > 1$での対数級数$\log\zeta(s) = \sum_{n=2}^\infty \frac{\Lambda(n)}{\log n}n^{-s}$（<!--ref:zeta-wall#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-log-derivative-and-real-wall.md#thm-4-1)<!--/ref--> (3)）、$\operatorname{Re}(s) > 1$上での絶対収束表示$-\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=2}^\infty \frac{\Lambda(n)}{n^s}$（<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (2)）、および$\Omega_+$上の正則延長と$s = 1$の単純極（同定理(3)）。
### 非自明零点の対称性・複素スターリング評価・$\zeta'/\zeta$の部分分数展開 | <!--ref:stirling-jensen#thm-14-1|第{n}章 §{n}.2 定理 {n}.1-->[第14章 §14.2 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref-->・<!--ref:zeros#thm-16-1|第{n}章 §{n}.1 定理 {n}.1-->[第16章 §16.1 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->・<!--ref:zeros#thm-16-2|§{n}.2 定理 {n}.2-->[§16.2 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref-->
非自明零点の$0 \le \beta \le 1,\ \gamma \ne 0$と$\rho \mapsto 1 - \rho$の対称性、$\Gamma'/\Gamma(s) = \operatorname{Log}s - \frac{1}{2s} + O_\delta(\lvert s\rvert^{-2})$、および$\zeta'(s)/\zeta(s)$の部分分数展開。
### 非自明零点の局所密度 | <!--ref:zeros#thm-16-3|第{n}章 §{n}.3 定理 {n}.3-->[第16章 §16.3 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref-->
$N(T)$の漸近挙動と、$T \ge 2$に対する単位高さ閉区間$[T, T + 1]$内の重複度込み零点個数評価$O(\log T)$。
:::

なぜ$t \ne 0$のとき$\zeta(1 + it)$はゼロにならないのだろうか。直観的な手がかりとして、$\sigma > 1$における標準枝の実部$\log\lvert\zeta(\sigma + it)\rvert = \sum_{n=2}^\infty \frac{\Lambda(n)}{n^\sigma\log n}\cos(t\log n)$を眺めてみよう。もしある$t \ne 0$で$\zeta(1 + it) = 0$が起きたなら、$\sigma \to 1+$で$\log\lvert\zeta(\sigma + it)\rvert \to -\infty$とならねばならず、重み付き和の中で$\cos(t\log n)$が負（とくに$-1$付近）に強く偏る寄与が支配的になるはずである。ところが、角度$\theta = t\log n$が$\pi$付近にあり$\cos\theta \approx -1$となるとき、その倍角$2\theta = 2t\log n$は$2\pi$付近に回り込み、$\cos(2\theta) \approx +1$となって**正の向きに跳ね返ってしまう**！ この「倍角の位相を打ち消せない」という幾何学的制約を厳密な数式に落とし込んだのが、次の**メルテンスの三角不等式**である<!--mn:mn-25-1-->。

::: margin mn-25-1 | 1と倍角の自動的釣り合い | 倍角の位相を打ち消せない
$\theta = t\log n$が$\pi$（$\bmod\, 2\pi$）に一致すると$\cos\theta = -1$で$4\cos\theta = -4$と最も強く足を引っ張りますが、同時に$2\theta \equiv 0 \pmod{2\pi}$で$\cos 2\theta = +1$となるため、$3 + 4(-1) + 1 = 0$となって負には落ち込みません。$\theta$が$\pi$に近いだけの場合も$\cos\theta \approx -1$かつ$\cos 2\theta \approx +1$であり、$3 + 4\cos\theta + \cos 2\theta = 2(1 + \cos\theta)^2 > 0$と厳密に正に留まります。この非負性こそが、$s = 1 + it$（$t \ne 0$）に零点を作ろうとすると$s = 1$の極と$s = 1 + 2it$の正則性との間で矛盾を引き起こす仕掛けです。
:::

<a id="lem-25-1"></a>
> **補題 25.1（$3 + 4\cos\theta + \cos 2\theta \ge 0$と$\operatorname{Re}(s) > 1$の対数微分不等式）**
> 1. **非負三角多項式**
>    すべての実数$\theta \in \mathbb{R}$に対して
>
>    $$
>    3 + 4\cos\theta + \cos 2\theta = 2(1 + \cos\theta)^2 \ge 0.
>    $$
>
> 2. **対数微分および絶対値積の不等式**
>    任意の$\sigma > 1$と$t \in \mathbb{R}$に対して次の2つの不等式が成り立つ：
>
>    $$
>    \begin{aligned}
>    -3\frac{\zeta'(\sigma)}{\zeta(\sigma)}
>    &- 4\operatorname{Re}\frac{\zeta'(\sigma + it)}{\zeta(\sigma + it)} \\
>    &- \operatorname{Re}\frac{\zeta'(\sigma + 2it)}{\zeta(\sigma + 2it)} \ge 0,
>    \end{aligned}
>    $$
>
>    $$
>    \bigl\lvert \zeta(\sigma)\bigr\rvert^3\,\bigl\lvert \zeta(\sigma + it)\bigr\rvert^4\,\bigl\lvert \zeta(\sigma + 2it)\bigr\rvert \ge 1.
>    $$

**証明.** **(1)** 倍角公式$\cos 2\theta = 2\cos^2\theta - 1$を代入すると、

$$
\begin{aligned}
3 + 4\cos\theta + \cos 2\theta
&= 3 + 4\cos\theta + (2\cos^2\theta - 1) \\
&= 2 + 4\cos\theta + 2\cos^2\theta \\
&= 2(1 + \cos\theta)^2 \ge 0.
\end{aligned}
$$

**(2)** $\sigma > 1$において<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (2)より$-\frac{\zeta'(\sigma + i\tau)}{\zeta(\sigma + i\tau)} = \sum_{n=2}^\infty \frac{\Lambda(n)}{n^\sigma}e^{-i\tau\log n}$が絶対収束するため、実部をとると$\operatorname{Re}\bigl(-\frac{\zeta'(\sigma + i\tau)}{\zeta(\sigma + i\tau)}\bigr) = \sum_{n=2}^\infty \frac{\Lambda(n)}{n^\sigma}\cos(\tau\log n)$となる。係数$3, 4, 1$を掛けて$\tau = 0, t, 2t$で足し合わせると、$\Lambda(n) \ge 0$と(1)（$\theta = t\log n$）より

$$
\begin{aligned}
&-3\frac{\zeta'(\sigma)}{\zeta(\sigma)}
- 4\operatorname{Re}\frac{\zeta'(\sigma + it)}{\zeta(\sigma + it)} \\
&\quad - \operatorname{Re}\frac{\zeta'(\sigma + 2it)}{\zeta(\sigma + 2it)} \\
&\quad = \sum_{n = 2}^{\infty} \frac{\Lambda(n)}{n^\sigma}
\Bigl(3 + 4\cos(t\log n) + \cos(2t\log n)\Bigr) \\
&\quad \ge 0
\end{aligned}
$$

が得られる。まったく同様に、$\operatorname{Re}(s) > 1$上でディリクレ級数$L_1(s) := \sum_{n=2}^\infty \frac{\Lambda(n)}{\log n}n^{-s}$を定義する。すべての$n \ge 2$で$0 \le \frac{\Lambda(n)}{\log n} \le 1$であるから、この級数は任意の$\sigma_1 > 1$で絶対収束し、<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (1)より$\operatorname{Re}(s) > 1$上で広義一様絶対収束して正則関数を定める。さらに<!--ref:zeta-wall#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-log-derivative-and-real-wall.md#thm-4-1)<!--/ref--> (3)より実軸$s > 1$上で$L_1(s) = \log\zeta(s)$すなわち$\exp(L_1(s)) = \zeta(s)$が成り立つため、$\operatorname{Re}(s) > 1$上の正則関数$\exp(L_1(s))$と$\zeta(s)$に一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）を適用すれば、$\operatorname{Re}(s) > 1$全域で$\exp(L_1(s)) = \zeta(s)$、したがって$\operatorname{Re}L_1(s) = \log\lvert\zeta(s)\rvert$が成り立つ（<!--ex:riemann-1859#exr-24-2|第{n}章 問題 {n}.2-->[第24章 問題 24.2](../exercises/ex24.md#exr-24-2)<!--/ex--> (1)も参照）。同じ重み$3, 4, 1$で$\tau = 0, t, 2t$の実部を足し合わせると、

$$
\begin{aligned}
&\log\Bigl(\bigl\lvert\zeta(\sigma)\bigr\rvert^3\,\bigl\lvert\zeta(\sigma + it)\bigr\rvert^4\,\bigl\lvert\zeta(\sigma + 2it)\bigr\rvert\Bigr) \\
&\quad = 3\operatorname{Re}L_1(\sigma) + 4\operatorname{Re}L_1(\sigma + it) \\
&\qquad + \operatorname{Re}L_1(\sigma + 2it) \\
&\quad = \sum_{n = 2}^{\infty} \frac{\Lambda(n)}{n^\sigma\log n}
\Bigl(3 + 4\cos(t\log n) + \cos(2t\log n)\Bigr) \\
&\quad \ge 0
\end{aligned}
$$

となるため、指数をとって第2式を得る。$\blacksquare$

いま得た2つの不等式のうち、第2式を$\sigma \to 1+$へ近づけるだけで$t \ne 0$に対する$\zeta(1 + it) \ne 0$が一瞬で証明され、さらに第1式へ<!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (3)の部分分数展開を組み合わせることで、ある絶対定数$c_0 > 0$の存在を保証する**古典的無零点領域**までが直ちに確立される。

<a id="thm-25-1"></a>
> **定理 25.1（無条件：$t \ne 0$での$\zeta(1 + it) \ne 0$と古典的無零点領域）**
> 1. **直線$\operatorname{Re}(s) = 1$上の無零点性**
>    すべての実数$t \in \mathbb{R} \setminus \{0\}$に対して$\zeta(1 + it) \ne 0$が成り立つ（既知の$s = 1$の単純極および$\operatorname{Re}(s) > 1$の無零点性と合わせて、$\zeta(s)$は閉半平面$\{\operatorname{Re}(s) \ge 1\} \setminus \{1\}$上で零点を持たない）。さらに<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->の対称性$\rho \mapsto 1 - \rho$と合わせて、すべての非自明零点$\rho = \beta + i\gamma$は開臨界帯$0 < \beta < 1$に属する。
> 2. **ド・ラ・ヴァレ・プーサンの古典的無零点領域**
>    絶対定数$c_0 > 0$が存在し、$\zeta(s)$のすべての非自明零点$\rho = \beta + i\gamma$に対して厳密な不等式
>
>    $$
>    \beta < 1 - \frac{c_0}{\log(\lvert\gamma\rvert + 2)}
>    $$
>
>    が成り立つ（しかも$c_0$は$1 - \frac{c_0}{\log(\lvert t\rvert + 2)} > 0$を満たすようにとれる）。したがって領域
>
>    $$
>    \left\{\sigma + it \in \mathbb{C} : \sigma \ge 1 - \frac{c_0}{\log(\lvert t\rvert + 2)}\right\} \setminus \{1\}
>    $$
>
>    上（境界を含む）には、自明零点$s = -2k$（$k \in \mathbb{N}$）を含め$\zeta(s)$の零点は1つも存在しない。

**証明.** **(1)** もしある$t_0 \in \mathbb{R} \setminus \{0\}$で$\zeta(1 + it_0) = 0$であったと仮定する。<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (3)より$\zeta(s)$は$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$上で正則であり、$s = 1$に単純極（$\lim_{s \to 1}(s - 1)\zeta(s) = 1$）を持つ。したがって$1 + it_0$の近傍での正則性と仮定$\zeta(1 + it_0) = 0$より$\sigma \to 1+$のとき$\zeta(\sigma + it_0) = O_{t_0}(\sigma - 1)$、また$1 + 2it_0 \in \Omega_+$での正則性より$\zeta(\sigma + 2it_0) = O_{t_0}(1)$、さらに$s = 1$の単純極より$\zeta(\sigma) = O((\sigma - 1)^{-1})$が成り立つ。よって<!--ref:pnt#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (2)の第2式を適用すると、$\sigma \to 1+$で

$$
\begin{aligned}
1
&\le \bigl\lvert\zeta(\sigma)\bigr\rvert^3\,\bigl\lvert\zeta(\sigma + it_0)\bigr\rvert^4\,\bigl\lvert\zeta(\sigma + 2it_0)\bigr\rvert \\
&= O_{t_0}\!\left((\sigma - 1)^{-3}(\sigma - 1)^4 \cdot 1\right) \\
&= O_{t_0}(\sigma - 1) \\
&\xrightarrow{\sigma \to 1+} 0
\end{aligned}
$$

となり矛盾が生じる！ よってすべての$t \in \mathbb{R} \setminus \{0\}$で$\zeta(1 + it) \ne 0$である。

さらに<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (2)より、すべての非自明零点$\rho = \beta + i\gamma$は$0 \le \beta \le 1$かつ$\gamma \ne 0$を満たす。いま示した結果から$\beta = 1$は排除され、また同定理(3)の対称性$\rho \mapsto 1 - \rho$によって$\beta = 0$なら$1 - \rho = 1 - i\gamma$が$\beta = 1$の非自明零点となって矛盾するため$\beta = 0$も排除される。こうして(1)と<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->によって初めて、すべての非自明零点が$0 < \beta < 1$を満たすことが確定する。

**(2)** 共役対称性（<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (3)）より$\gamma > 0$の非自明零点$\rho = \beta + i\gamma$について示せば十分である。<!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (3)の第1式から符号を反転して実部をとると、$\sigma \in (1, 2]$かつ$\tau \in \mathbb{R}$に対して

$$
\begin{aligned}
-\operatorname{Re}\frac{\zeta'(\sigma + i\tau)}{\zeta(\sigma + i\tau)}
&= \operatorname{Re}\frac{1}{\sigma - 1 + i\tau} \\
&\quad + \frac{1}{2}\operatorname{Re}\frac{\Gamma'\!\left(\frac{\sigma + i\tau}{2} + 1\right)}{\Gamma\!\left(\frac{\sigma + i\tau}{2} + 1\right)} \\
&\quad - \sum_{\rho'} \operatorname{Re}\left(\frac{1}{\sigma + i\tau - \rho'} + \frac{1}{\rho'}\right)
+ O(1)
\end{aligned}
$$

が成り立つ（定数$-B - \frac{1}{2}\log\pi$を$O(1)$に含めた）。ここで右辺のガンマ項は$\operatorname{Re}(\frac{\sigma + i\tau}{2} + 1) > \frac{3}{2}$ゆえ<!--ref:stirling-jensen#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref--> (3)より$O(\log(\lvert\tau\rvert + 2))$で抑えられる。

そして決定的なのが零点和の各項の**符号**である！ (1)で確定した通り、すべての非自明零点$\rho' = \beta' + i\gamma'$は$0 < \beta' < 1 < \sigma$を満たすため、

$$
\begin{aligned}
\operatorname{Re}\frac{1}{\rho'} &= \frac{\beta'}{\lvert\rho'\rvert^2} > 0, \\
\operatorname{Re}\frac{1}{\sigma + i\tau - \rho'} &= \frac{\sigma - \beta'}{(\sigma - \beta')^2 + (\tau - \gamma')^2} > 0
\end{aligned}
$$

が**すべての$\rho'$で厳密に正**になる<!--mn:mn-25-2-->。よって和の前のマイナス符号を考慮すれば、和からどんな非自明零点を残して残りをすべて捨てても上界が大きくなる一方である！

::: margin mn-25-2 | すべての項の符号が同じになる奇跡 | すべての$\rho'$で厳密に正
部分分数展開の中で$-\operatorname{Re}\bigl(\frac{1}{s - \rho'} + \frac{1}{\rho'}\bigr) < 0$がすべての零点$\rho'$について負であるため、評価したい対象の零点$\rho$1個だけを取り出して、残り無数の未知の零点$\rho' \ne \rho$をすべて丸ごと捨て去ることができます。これが局所的な比較を可能にする核心です。
:::

いま与えられた非自明零点$\rho = \beta + i\gamma$のうち、まず$\gamma \ge 2$の場合を考えよう（$0 < \lvert\gamma\rvert < 2$の零点は有界閉集合$[0, 1] \times [-2, 2]$内の整関数$\xi$の零点ゆえ有限個であり、空の場合もある。いずれにせよ(1)からすべて$\beta' < 1$ゆえ最後にまとめて$c_0$を調整する）。$\sigma \in (1, 2]$として3点$\tau = 0, \gamma, 2\gamma$を評価しよう（$\gamma \ge 2$で$\operatorname{Re}\frac{1}{\sigma - 1 + i\gamma} = \frac{\sigma - 1}{(\sigma - 1)^2 + \gamma^2} \le \frac{1}{4}$であり、$\tau = 2\gamma$も同様に$O(1)$）：

1. $\tau = 0$のとき：極項は$\frac{1}{\sigma - 1}$であり、零点項をすべて捨てて$-\frac{\zeta'(\sigma)}{\zeta(\sigma)} \le \frac{1}{\sigma - 1} + A\log(\gamma + 2)$。
2. $\tau = \gamma$のとき：極項は$O(1)$、零点項では$\rho' = \rho$だけを残し（他の$\rho'$は正実部ゆえすべて捨てる）、$-\operatorname{Re}\frac{\zeta'(\sigma + i\gamma)}{\zeta(\sigma + i\gamma)} \le -\frac{1}{\sigma - \beta} + A\log(\gamma + 2)$。
3. $\tau = 2\gamma$のとき：極項は$O(1)$、零点項はすべて捨てて$-\operatorname{Re}\frac{\zeta'(\sigma + 2i\gamma)}{\zeta(\sigma + 2i\gamma)} \le A\log(\gamma + 2)$。

ここで$A \ge 1$は上の3評価を同時に満たす絶対定数である。これらを<!--ref:pnt#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (2)第1式へ代入すると、すべての$\sigma \in (1, 2]$で

$$
0 \le \frac{3}{\sigma - 1} - \frac{4}{\sigma - \beta} + 8A\log(\gamma + 2)
$$

が成り立つ！ ここで$\sigma := 1 + \frac{c}{\log(\gamma + 2)}$（ただし$c := \frac{1}{16A} \le \frac{1}{16}$ゆえ$\sigma \in (1, 2]$）と選ぶと、$8A\log(\gamma + 2) = \frac{1}{2(\sigma - 1)}$となるから、

$$
\begin{aligned}
\frac{4}{\sigma - \beta} &\le \frac{7}{2(\sigma - 1)}, \\
\sigma - \beta &\ge \frac{8}{7}(\sigma - 1), \\
1 - \beta &\ge \frac{1}{7}(\sigma - 1) = \frac{c}{7\log(\gamma + 2)}
\end{aligned}
$$

を得る！

最後に、すべての非自明零点$\rho = \beta + i\gamma \in Z_\xi$（$0 < \lvert\gamma\rvert < 2$のものも含む）を一括で覆う。整関数$\xi$は$\xi(0) = \frac{1}{2} \ne 0$ゆえ恒等零でなく、零点の孤立性（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->）と$[0, 1] \times [-2, 2]$のコンパクト性により、$0 < \lvert\gamma'\rvert < 2$を満たす非自明零点$\rho' = \beta' + i\gamma'$は高々有限個である（空集合であっても構わない）。各元は(1)より$1 - \beta' > 0$かつ$\log(\lvert\gamma'\rvert + 2) > \log 2 > 0$を満たすので、有限非空集合の最小値の半分として

$$
\begin{aligned}
c_0 := \frac{1}{2}\min\Bigl(\Bigl\{\frac{c}{7}\Bigr\}
&\cup \bigl\{(1 - \beta')\log(\lvert\gamma'\rvert + 2) : \\
&\qquad \rho' = \beta' + i\gamma' \in Z_\xi,\ 0 < \lvert\gamma'\rvert < 2\bigr\}\Bigr) > 0
\end{aligned}
$$

が常に厳密に正の絶対定数として定まる（$0 < \lvert\gamma'\rvert < 2$の零点が空なら$c_0 = \frac{c}{14}$である）。すると、$\lvert\gamma\rvert \ge 2$の非自明零点では$c_0 \le \frac{c}{14} < \frac{c}{7}$より$1 - \beta \ge \frac{c}{7\log(\lvert\gamma\rvert + 2)} > \frac{c_0}{\log(\lvert\gamma\rvert + 2)}$、また$0 < \lvert\gamma\rvert < 2$の非自明零点でも$c_0 \le \frac{1}{2}(1 - \beta)\log(\lvert\gamma\rvert + 2) < (1 - \beta)\log(\lvert\gamma\rvert + 2)$より同様に厳密な不等式

$$
\beta < 1 - \frac{c_0}{\log(\lvert\gamma\rvert + 2)}
$$

がすべての非自明零点に対して成り立つ。さらに$c_0 \le \frac{c}{14} \le \frac{1}{224}$ゆえ、すべての$t \in \mathbb{R}$で$1 - \frac{c_0}{\log(\lvert t\rvert + 2)} \ge 1 - \frac{1}{224\log 2} > 0$である。したがって負の偶数にある自明零点$s = -2k$（$k \in \mathbb{N}$）もすべて領域$\bigl\{\sigma + it : \sigma \ge 1 - \frac{c_0}{\log(\lvert t\rvert + 2)}\bigr\} \setminus \{1\}$の外側にあり、この領域上（境界を含む）には$\zeta(s)$の零点は1つも存在しない。$\blacksquare$

<a id="fig-25-01"></a>
::: figure fig-25-01 対話型図解 25.1：3点釣り合い$3 + 4\cos\theta + \cos 2\theta \ge 0$と$\sigma = 1$の極押し出し（数値模型）
1. メルテンス標準多項式$P(\theta) = 3 + 4\cos\theta + \cos 2\theta$とフェイェール核型の一般比可変プリセット（混合比$r = c_1/c_0 \in [1.0, 1.9]$）を切り替え、位相$\theta \in [0, 2\pi]$を動かして、1倍角の谷$c_1\cos\theta$を定数項と高調波の和が持ち上げ$P(\theta) \ge 0$を保つ仕組みを観察しよう。
2. 右側パネルでは背景項の定数を$C_P = c_0$（多項式の定数係数であり、<!--ref:pnt#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->の無零点幅定数とは別）、$L = \log(\gamma + 2)$と仮置きした数値模型$0 \le \Phi(\sigma) := \frac{c_0}{\sigma - 1} - \frac{c_1}{\sigma - \beta} + C_P L$に対し、テスト実部$\beta \in [0.50, 0.999]$と高さ$\gamma \in [14, 10^4]$を動かそう。模型境界$\sigma = 1 - \frac{D}{\log(t + 2)}$、一律評価点$\sigma_{\mathrm{unif}}$での値、$\sigma > 1$全域の最小値（$c_1 = c_0$では正の幅が出ず下限$C_P L$）の違いを確かめよう（仮置き定数による教育用模型であり、実際の$\zeta(s)$の零点の存在・排除判定ではない）。
:::

---

<a id="sec-25-2"></a>
## §25.2 素数定理の完全証明（無条件・誤差項付き）

::: prereq
### 打ち切り明示公式（全領域一様形） | <!--ref:perron-distributions#thm-22-3|第{n}章 §{n}.3 定理 {n}.3-->[第22章 §22.3 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref-->
半整数点$x_* = \lfloor x\rfloor + \frac{1}{2}$における打ち切り明示公式（誤差$O\!\left(\frac{x(\log(xT))^2}{T}\right)$）。
### 古典的無零点領域と零点局所密度 | <!--ref:pnt#thm-25-1|§{n}.1 定理 {n}.1-->[§25.1 定理 25.1](#thm-25-1)<!--/ref-->・<!--ref:zeros#thm-16-3|第{n}章 §{n}.3 定理 {n}.3-->[第16章 §16.3 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref-->
$\beta < 1 - \frac{c_0}{\log(\lvert\gamma\rvert + 2)}$と、$n \ge 2$に対する単位高さ閉区間$[n, n + 1]$内の零点個数評価$O(\log n)$。
### 素数計数関数間の標準移行 | <!--ref:prime-map#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-chebyshev-and-prime-error.md#lem-2-1)<!--/ref-->・<!--ref:prime-map#thm-2-1|定理 {n}.1-->[定理 2.1](./ch02-chebyshev-and-prime-error.md#thm-2-1)<!--/ref-->・<!--ref:riemann-1859#lem-24-1|第{n}章 §{n}.3 補題 {n}.1-->[第24章 §24.3 補題 24.1](./ch24-reading-riemann-1859.md#lem-24-1)<!--/ref-->
$0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x$、およびアーベルの部分和分による$\vartheta(x)$と$\pi(x)$の相互変換公式。
:::

無零点領域（<!--ref:pnt#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->）が手に入った今、<!--ch:perron-distributions-->[第22章](./ch22-perron-formula-and-horizontal-contours.md)<!--/ch-->の打ち切り明示公式で上界の両項を同じ指数で抑えるように打ち切り高さ$T = T(x)$を選ぶだけで、<!--ch:prime-map-->[第2章](./ch02-chebyshev-and-prime-error.md)<!--/ch-->からの大目標であった**素数定理**が誤差項付きで無条件に完成する！

<a id="thm-25-2"></a>
> **定理 25.2（無条件・誤差項付き素数定理：アダマール＝ド・ラ・ヴァレ・プーサンの定理）**
> 絶対定数$c_1 > 0,\ c_2 > 0$が存在し、すべての実数$x \ge 2$に対して次が成り立つ：
>
> 1. $\psi(x) = x + O\!\left(x\exp\bigl(-c_1\sqrt{\log x}\bigr)\right)$。
> 2. $\vartheta(x) = x + O\!\left(x\exp\bigl(-c_1\sqrt{\log x}\bigr)\right)$。
> 3. $\pi(x) = \operatorname{li}(x) + O\!\left(x\exp\bigl(-c_2\sqrt{\log x}\bigr)\right) = \operatorname{Li}(x) + O\!\left(x\exp\bigl(-c_2\sqrt{\log x}\bigr)\right)$。
>    とくに$\lim_{x \to \infty} \frac{\pi(x)}{x / \log x} = 1$（**素数定理**、Prime Number Theorem）が成り立つ。

**証明.** **(1)** 任意の実数$x \ge 2$に対して半整数$x_* := \lfloor x\rfloor + \frac{1}{2}$を選ぶ。$\lfloor x_*\rfloor = \lfloor x\rfloor$かつ$x_* \notin \mathbb{Z}$であるから$\psi(x) = \psi_0(x_*)$と$\langle x_*\rangle = \frac{1}{2}$が成り立ち、さらに$\lfloor x\rfloor \le x < \lfloor x\rfloor + 1$より$\lvert x_* - x\rvert \le \frac{1}{2}$および$\frac{1}{2}x < x_* < x + 1 \le \frac{3}{2}x$（すなわち$x_* \asymp x$、かつ$x_* \ge \frac{5}{2} > 2$）を満たす。任意の$T \ge 2$に対して<!--ref:perron-distributions#thm-22-3|第{n}章 定理 {n}.3-->[第22章 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref--> (1)を$x_*$に適用し、定数項と$-\frac{1}{2}\log(1 - x_*^{-2})$および$x_* - x$を$O(1)$にまとめると（$x_* \asymp x$ゆえ誤差項の$x_*$は$x$に置き換えられる）、

$$
\begin{aligned}
\psi(x) - x
&= -\sum_{\lvert\gamma\rvert \le T} \frac{x_*^\rho}{\rho} \\
&\quad + O\!\left(\frac{x\bigl(\log(xT)\bigr)^2}{T} + 1\right).
\end{aligned}
$$

まず$\lvert\gamma\rvert \le T$における逆数和を見積もる。共役対称性より$\sum_{\lvert\gamma\rvert \le T}\frac{1}{\lvert\rho\rvert} = 2\sum_{0 < \gamma \le T}\frac{1}{\lvert\rho\rvert}$である。低い零点$0 < \gamma < 2$は有界閉集合$[0, 1] \times [-2, 2]$内の整関数$\xi$の零点ゆえ有限個（各零点で$\lvert\rho\rvert > 0$）であり、その寄与は$O(1)$である。残る$2 \le \gamma \le T$は閉単位区間$[n, n + 1]$（整数$2 \le n \le T$）で覆え、各$[n, n + 1]$上の零点では$\lvert\rho\rvert \ge \gamma \ge n$であり、重複度込み個数$m_n := \sum_{\substack{\rho \in Z_\xi \\ n \le \gamma \le n + 1}} \operatorname{ord}_\rho(\xi)$は<!--ref:zeros#thm-16-3|第{n}章 定理 {n}.3-->[第16章 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref--> (3)より$m_n = O(\log n)$を満たす。よってすべての$T \ge 2$に対して

$$
\begin{aligned}
\sum_{\lvert\gamma\rvert \le T} \frac{1}{\lvert\rho\rvert}
&\le O(1) + 2\sum_{2 \le n \le T} \frac{m_n}{n} \\
&\ll 1 + \sum_{2 \le n \le T} \frac{\log n}{n} \\
&\ll (\log T)^2
\end{aligned}
$$

が成り立つ。

一方、<!--ref:pnt#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref--> (2)よりすべての$\lvert\gamma\rvert \le T$について$0 < \beta < 1 - \frac{c_0}{\log(T + 2)}$である。ここで$x_* < x + 1$かつ$\beta > 0$、さらに$\beta - 1 < -\frac{c_0}{\log(T + 2)} < 0$かつ$\log(x + 1) > \log x > 0$を用いると、

$$
\begin{aligned}
x_*^\beta
&\le (x + 1)^\beta \\
&= (x + 1)(x + 1)^{\beta - 1} \\
&\le (x + 1)\exp\!\left(-\frac{c_0\log x}{\log(T + 2)}\right)
\end{aligned}
$$

が成り立つ。したがって$x + 1 \ll x$と合わせて

$$
\begin{aligned}
\bigl\lvert \psi(x) - x\bigr\rvert
&\ll x(\log T)^2 \exp\!\left(-\frac{c_0\log x}{\log(T + 2)}\right) \\
&\quad + \frac{x\bigl(\log(xT)\bigr)^2}{T} + 1.
\end{aligned}
$$

ここで2つの指数減衰因子$\exp\!\left(-\frac{c_0\log x}{\log(T + 2)}\right)$と$T^{-1} = \exp(-\log T)$がともに同じ指数で上から抑えられるように高さ$T$を選ぼう！ 具体的には$x \ge x_0 := e^{4/c_0}$に対し$\log T := \sqrt{\frac{c_0}{2}\log x}$とおく。すると$\frac{c_0}{2}\log x \ge 2$より$\log T \ge \sqrt{2}$、すなわち$T = \exp\!\left(\sqrt{\frac{c_0}{2}\log x}\right) \ge \exp(\sqrt{2}) > 2$となる。$T > 2$では$T + 2 < 2T < T^2$ゆえ$\log(T + 2) \le 2\log T$であり、

$$
\begin{aligned}
\frac{c_0\log x}{\log(T + 2)}
&\ge \frac{c_0\log x}{2\sqrt{\frac{c_0}{2}\log x}} \\
&= \sqrt{\frac{c_0}{2}\log x} \\
&= \log T
\end{aligned}
$$

が成り立つ。さらに$x \ge x_0$では$\log T = \sqrt{\frac{c_0}{2}\log x} \ll \log x$ゆえ$\log(xT) = \log x + \log T \ll \log x$となるから、両項ともに

$$
\bigl\lvert \psi(x) - x\bigr\rvert
\ll x(\log x)^2 \exp\!\left(-\sqrt{\frac{c_0}{2}\log x}\right)
$$

で抑えられる。ここで$u := \sqrt{\frac{c_0}{2}\log x}$および$c_1 := \frac{1}{2}\sqrt{\frac{c_0}{2}} > 0$とおくと、$\log x = \frac{2}{c_0}u^2$であり、$u^4 e^{-u/2}$が$[0, \infty)$上で有界であることから

$$
\begin{aligned}
(\log x)^2 \exp(-u)
&= \frac{4}{c_0^2}\,u^4 e^{-u/2}\cdot \exp\bigl(-c_1\sqrt{\log x}\bigr) \\
&\ll \exp\bigl(-c_1\sqrt{\log x}\bigr)
\end{aligned}
$$

と吸収される。残る有限区間$2 \le x < x_0$は$O$の暗黙定数に吸収して(1)が証明される！

**(2)** <!--ref:prime-map#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-chebyshev-and-prime-error.md#lem-2-1)<!--/ref--> (2)より、すべての$x \ge 2$に対して$0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x$である。ここで$\sqrt{x}\log x = x\cdot x^{-1/2}\log x \ll x\exp(-c_1\sqrt{\log x})$ゆえ、(1)から直ちに(2)を得る。

**(3)** <!--ref:prime-map#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-chebyshev-and-prime-error.md#thm-2-1)<!--/ref--> (1)（<!--ref:riemann-1859#lem-24-1|第{n}章 補題 {n}.1-->[第24章 補題 24.1](./ch24-reading-riemann-1859.md#lem-24-1)<!--/ref--> (2)と同様のアーベルの部分和分）より、すべての$x \ge 2$で

$$
\pi(x)
= \frac{\vartheta(x)}{\log x} + \int_2^x \frac{\vartheta(t)}{t(\log t)^2}\,dt
$$

が成り立つ。一方、$\operatorname{Li}(x) = \int_2^x \frac{dt}{\log t} = \frac{x}{\log x} - \frac{2}{\log 2} + \int_2^x \frac{dt}{(\log t)^2}$であるから、両式の差をとり$\Delta(t) := \vartheta(t) - t$とおくと、

$$
\pi(x) - \operatorname{Li}(x)
= \frac{\Delta(x)}{\log x} + \frac{2}{\log 2} + \int_2^x \frac{\Delta(t)}{t(\log t)^2}\,dt.
$$

(2)より絶対定数$A > 0$が存在して、すべての$t \ge 2$で$\lvert\Delta(t)\rvert \le A t\exp(-c_1\sqrt{\log t})$が成り立つ。第1項は$x \ge 2$で$\frac{1}{\log x} \le \frac{1}{\log 2}$ゆえ$\frac{\lvert\Delta(x)\rvert}{\log x} \le \frac{A}{\log 2}\,x\exp(-c_1\sqrt{\log x})$と抑えられる。第3項の積分についてはまず$x \ge 4$とし、$\sqrt{x} \ge 2$に注意して積分範囲を$[2, \sqrt{x}]$と$[\sqrt{x}, x]$に分割する。$[2, \sqrt{x}]$上では$\frac{\lvert\Delta(t)\rvert}{t(\log t)^2} \le \frac{A}{(\log 2)^2}$より積分は$\ll \sqrt{x}$、$[\sqrt{x}, x]$上では$\log t \ge \frac{1}{2}\log x$から$\exp(-c_1\sqrt{\log t}) \le \exp(-\frac{c_1}{\sqrt{2}}\sqrt{\log x})$かつ$(\log t)^{-2} \le (\log 2)^{-2}$より積分は$\ll x\exp(-\frac{c_1}{\sqrt{2}}\sqrt{\log x})$で抑えられる。したがって$x \ge 4$で

$$
\left\lvert \int_2^x \frac{\Delta(t)}{t(\log t)^2}\,dt \right\rvert
\ll \sqrt{x} + x\exp\!\left(-\frac{c_1}{\sqrt{2}}\sqrt{\log x}\right)
$$

となる。$c_2 := \frac{c_1}{2} < \frac{c_1}{\sqrt{2}}$とおけば、$x \ge 4$で$\pi(x) - \operatorname{Li}(x) = O(x\exp(-c_2\sqrt{\log x}))$であり、残る有界区間$2 \le x < 4$は暗黙定数に吸収してすべての$x \ge 2$で$\pi(x) = \operatorname{Li}(x) + O(x\exp(-c_2\sqrt{\log x}))$が成り立つ。さらに$\operatorname{li}(x) - \operatorname{Li}(x) = \operatorname{li}(2) = O(1)$より$\operatorname{li}(x)$版も同様であり、部分積分$\operatorname{Li}(x) = \frac{x}{\log x} + O\bigl(\frac{x}{(\log x)^2}\bigr)$と合わせて$\lim_{x \to \infty}\frac{\pi(x)}{x/\log x} = 1$が完全に証明された。$\blacksquare$

---

<a id="sec-25-3"></a>
## §25.3 条件付き評価と「古典的手法の壁」

::: prereq
### 打ち切り明示公式と零点密度 | <!--ref:perron-distributions#thm-22-3|第{n}章 §{n}.3 定理 {n}.3-->[第22章 §22.3 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref-->・<!--ref:pnt#thm-25-2|§{n}.2 定理 {n}.2-->[§25.2 定理 25.2](#thm-25-2)<!--/ref-->
半整数点での打ち切り明示公式と$\sum_{\lvert\gamma\rvert \le T}\frac{1}{\lvert\rho\rvert} \ll (\log T)^2$。
### 素数計数関数間の相互変換 | <!--ref:prime-map#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-chebyshev-and-prime-error.md#lem-2-1)<!--/ref-->・<!--ref:prime-map#thm-2-1|定理 {n}.1-->[定理 2.1](./ch02-chebyshev-and-prime-error.md#thm-2-1)<!--/ref-->
$0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x$および$\vartheta(x) = \pi(x)\log x - \int_2^x \frac{\pi(t)}{t}\,dt$。
### パラメータ付き広義積分の正則性・一致の定理・$(s - 1)\zeta(s)$の正則延長 | <!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-4|§{n}.3 定理 {n}.4-->[§7.3 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|§{n}.4 定理 {n}.5-->[§7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->・<!--ref:zeros#thm-16-1|第{n}章 §{n}.1 定理 {n}.1-->[第16章 §16.1 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->
誤差上界から積分表示を左半平面へ正則延長し、$g(s) = (s - 1)\zeta(s)$に対する正則版一致の定理から無零点性を導くための武器。
### リーマン予想と実部の上限$\Theta$ | <!--ref:zeros#def-16-3|第{n}章 §{n}.4 定義 {n}.3-->[第16章 §16.4 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->
非自明零点の実部の上限$\Theta := \sup\{\operatorname{Re}(\rho) : \rho \in Z_\xi\} \in [\frac{1}{2}, 1]$の定義と、RHが$\Theta = \frac{1}{2}$と同値であること。
:::

<!--ref:pnt#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref-->で私たちが無条件に手に入れた**誤差上界の規模**$x\exp(-c\sqrt{\log x})$は、誤差$\lvert\psi(x) - x\rvert$そのものの真の大きさではなく上からの評価に過ぎないものの、どんな$x^\alpha$（$\alpha < 1$）と比べても漸近的にはるかに大きい（実際、任意の固定した$\delta > 0$に対して比$x^\delta\exp(-c\sqrt{\log x}) = \exp(\delta\log x - c\sqrt{\log x}) \xrightarrow{x \to \infty} \infty$となるため、どんなべき減衰$x^{-\delta}$にも漸近的には及ばない）。では、もし**リーマン予想**（RH）が真であったならば、素数分布の誤差上界はどこまで劇的に縮むのだろうか。そして逆に、平方根型の誤差評価の成立はリーマン予想そのものと厳密に同値なのだろうか。

1901年にスウェーデンの数学者**ヘルゲ・フォン・コッホ**（Helge von Koch）がRHのもとでの誤差評価を示した結果（[`[Koc1901]`](../references/bibliography.md#bib-koc1901)）を、<!--ref:zeros#def-16-3|第{n}章 §{n}.4 定義 {n}.3-->[第16章 §16.4 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->で定めた非自明零点の実部の上限$\Theta := \sup\{\operatorname{Re}(\rho) : \rho \in Z_\xi\} \in [\frac{1}{2}, 1]$に対する任意の仮定上界$\Theta_0 \in [\frac{1}{2}, 1)$の同値命題へと現代的に定式化したのが次の定理である。

<a id="thm-25-3"></a>
> **定理 25.3（条件付き誤差評価と無零点領域の厳密な同値性：フォン・コッホの定理の現代的定式化）**
> <!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->の$\Theta := \sup\{\operatorname{Re}(\rho) : \rho \in Z_\xi\}$に対し、任意の定数$\Theta_0 \in [\frac{1}{2}, 1)$を固定するとき、以下の3つの条件は**互いに厳密に同値**である：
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

**証明.** **[(Z) $\implies$ ($\mathrm{E}_\psi$)]** $\Theta \le \Theta_0$（すべての非自明零点が$\beta = \operatorname{Re}(\rho) \le \Theta_0$を満たす）と仮定する。任意の$x \ge 2$に対して半整数$x_* := \lfloor x\rfloor + \frac{1}{2}$をとると$\psi(x) = \psi_0(x_*)$、$\lvert x_* - x\rvert \le \frac{1}{2}$、$x_* \asymp x$であり、打ち切り高さとして$T := x$を選んで<!--ref:perron-distributions#thm-22-3|第{n}章 定理 {n}.3-->[第22章 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref--> (1)を適用すると、

$$
\begin{aligned}
\psi(x) - x
&= -\sum_{\lvert\gamma\rvert \le x} \frac{x_*^\rho}{\rho} \\
&\quad + O\!\left(\frac{x\bigl(\log(x^2)\bigr)^2}{x} + 1\right).
\end{aligned}
$$

仮定(Z)と$0 < \beta \le \Theta_0$、$x_* < x + 1$より各零点で$\lvert x_*^\rho\rvert = x_*^\beta \le (x + 1)^\beta \le (x + 1)^{\Theta_0} \ll x^{\Theta_0}$であり、<!--ref:pnt#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref-->の証明で確認した$\sum_{\lvert\gamma\rvert \le x}\frac{1}{\lvert\rho\rvert} \ll (\log x)^2$を用いれば、

$$
\begin{aligned}
\bigl\lvert \psi(x) - x\bigr\rvert
&\ll x^{\Theta_0} (\log x)^2 + (\log x)^2 \\
&\ll x^{\Theta_0} (\log x)^2
\end{aligned}
$$

（$\Theta_0 \ge \frac{1}{2} > 0$より$(\log x)^2$は$x^{\Theta_0}(\log x)^2$に吸収される）が得られ、($\mathrm{E}_\psi$)が従う。

**[($\mathrm{E}_\psi$) $\implies$ ($\mathrm{E}_\pi$)]** ($\mathrm{E}_\psi$)を仮定する。<!--ref:prime-map#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-chebyshev-and-prime-error.md#lem-2-1)<!--/ref--> (2)より$0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x \le x^{\Theta_0}(\log x)^2/\log 2$であるから、$\Delta(t) := \vartheta(t) - t = O_{\Theta_0}\!\left(t^{\Theta_0}(\log t)^2\right)$（$t \ge 2$）が成り立つ。<!--ref:pnt#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref--> (3)の証明で用いた<!--ref:prime-map#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-chebyshev-and-prime-error.md#thm-2-1)<!--/ref--> (1)の差の表示へ差し込むと、

$$
\begin{aligned}
\bigl\lvert \pi(x) - \operatorname{Li}(x)\bigr\rvert
&\le \frac{\lvert\Delta(x)\rvert}{\log x} + \frac{2}{\log 2} + \int_2^x \frac{\lvert\Delta(t)\rvert}{t(\log t)^2}\,dt \\
&\ll_{\Theta_0} x^{\Theta_0}\log x + 1 + \int_2^x t^{\Theta_0 - 1}\,dt \\
&\ll_{\Theta_0} x^{\Theta_0}\log x
\end{aligned}
$$

となる（最後の積分は$\int_2^x t^{\Theta_0 - 1}\,dt \le \frac{x^{\Theta_0}}{\Theta_0} \le 2x^{\Theta_0}$による）。$\operatorname{li}(x) - \operatorname{Li}(x) = \operatorname{li}(2) = O(1)$ゆえ($\mathrm{E}_\pi$)が従う。

**[($\mathrm{E}_\pi$) $\implies$ ($\mathrm{E}_\psi$)]** ($\mathrm{E}_\pi$)を仮定すると、$\operatorname{li}(x) - \operatorname{Li}(x) = O(1)$より$E_\pi(t) := \pi(t) - \operatorname{Li}(t)$はすべての$t \ge 2$に対して$E_\pi(t) = O_{\Theta_0}(t^{\Theta_0}\log t)$を満たす。<!--ref:prime-map#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-chebyshev-and-prime-error.md#thm-2-1)<!--/ref--> (1)の第1式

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

と抑えられるため、$\vartheta(x) = x + O_{\Theta_0}\!\left(x^{\Theta_0}(\log x)^2\right)$を得る。再び<!--ref:prime-map#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-chebyshev-and-prime-error.md#lem-2-1)<!--/ref--> (2)より$0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x \ll x^{\Theta_0}(\log x)^2$であるから、$\psi(x) = x + O_{\Theta_0}\!\left(x^{\Theta_0}(\log x)^2\right)$、すなわち($\mathrm{E}_\psi$)が従う。

**[($\mathrm{E}_\psi$) $\implies$ (Z)]** ($\mathrm{E}_\psi$)よりすべての$t \ge 2$で$\lvert\psi(t) - t\rvert \ll_{\Theta_0} t^{\Theta_0}(\log t)^2$であり、任意の$\varepsilon > 0$に対して$(\log t)^2 \ll_\varepsilon t^\varepsilon$（$t \ge 2$）が成り立つため、定数$C_\varepsilon > 0$（$\Theta_0, \varepsilon$に依存）が存在してすべての$t \ge 1$で$\lvert\psi(t) - t\rvert \le C_\varepsilon t^{\Theta_0 + \varepsilon}$が従う（$1 \le t < 2$は$\psi(t) = 0$ゆえ自明に抑えられる）。まず$\operatorname{Re}(s) > 1$で$-\frac{\zeta'(s)}{\zeta(s)} - \frac{1}{s - 1}$の積分表示を作る。任意の整数$N \ge 2$と$\operatorname{Re}(s) > 1$に対して、恒等式$n^{-s} = N^{-s} + s\int_n^N t^{-s - 1}\,dt$に$\Lambda(n)$を掛けて$2 \le n \le N$で足し合わせると、

$$
\sum_{n = 2}^{N} \frac{\Lambda(n)}{n^s}
= \frac{\psi(N)}{N^s} + s\int_2^N \frac{\psi(t)}{t^{s + 1}}\,dt.
$$

<!--ref:prime-map#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->より$\psi(N) \ll N$ゆえ$\operatorname{Re}(s) > 1$で$\frac{\psi(N)}{N^s} \xrightarrow{N \to \infty} 0$となり、また$[1, 2)$上では$\psi(t) = 0$ゆえ$\operatorname{Re}(s) > 1$上で

$$
-\frac{\zeta'(s)}{\zeta(s)} = s\int_1^\infty \frac{\psi(t)}{t^{s + 1}}\,dt
$$

が成立する。一方、$s\int_1^\infty \frac{t}{t^{s + 1}}\,dt = s\int_1^\infty t^{-s}\,dt = \frac{s}{s - 1} = 1 + \frac{1}{s - 1}$を差し引けば、すべての$\operatorname{Re}(s) > 1$で

$$
-\frac{\zeta'(s)}{\zeta(s)} - \frac{1}{s - 1}
= 1 + s\int_1^\infty \frac{\psi(t) - t}{t^{s + 1}}\,dt
$$

を得る。ここで右辺を$G(s)$とおき、開半平面$\Omega_\varepsilon := \{s \in \mathbb{C} : \operatorname{Re}(s) > \Theta_0 + 2\varepsilon\}$と区間$I := (1, \infty)$に対して被積分関数$f(s, t) := \frac{\psi(t) - t}{t^{s + 1}}$が<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->の3条件を満たすことを確かめる：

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

よって<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->から$G(s)$は$\Omega_\varepsilon$上で正則であり、$\varepsilon > 0$の任意性により開半平面$\Omega_{\Theta_0} := \{s \in \mathbb{C} : \operatorname{Re}(s) > \Theta_0\}$全域で正則な関数となる。

ここから正則版の一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）で無零点性を厳密に導こう。<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (3)より$g(s) := (s - 1)\zeta(s)$は$\operatorname{Re}(s) > 0$（とくに$\Theta_0 \ge \frac{1}{2} > 0$ゆえ$\Omega_{\Theta_0}$全域）上の正則関数へ延長され、$g(1) = 1 \ne 0$を満たす。$\operatorname{Re}(s) > 1$では$\zeta(s) \ne 0$であり、$\frac{g'(s)}{g(s)} = \frac{1}{s - 1} + \frac{\zeta'(s)}{\zeta(s)} = -G(s)$、すなわち

$$
g'(s) + G(s)g(s) = 0
$$

が成り立つ。左辺は連結領域$\Omega_{\Theta_0}$上で**正則**であり、部分開集合$\{\operatorname{Re}(s) > 1\} \subset \Omega_{\Theta_0}$上で$0$に一致するため、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）によって$\Omega_{\Theta_0}$全域で$g'(s) + G(s)g(s) = 0$が成立する！

もし$\zeta(s)$が$\operatorname{Re}(\rho) > \Theta_0$なる非自明零点$\rho$を持っていたとすると、$\rho \ne 1$（$g(1) = 1 \ne 0$）ゆえ$\rho \in \Omega_{\Theta_0}$は恒等零でない正則関数$g$の有限位数$m \ge 1$の零点である。したがって$\rho$の開近傍上で正則かつ$h(\rho) \ne 0$な関数$h$を用いて$g(s) = (s - \rho)^m h(s)$と書け（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->の証明および<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->）、微分して$g'(s) + G(s)g(s) = 0$へ代入すると、

$$
(s - \rho)^{m - 1}\Bigl(m h(s) + (s - \rho)\bigl(h'(s) + G(s)h(s)\bigr)\Bigr) = 0.
$$

$s \ne \rho$で$(s - \rho)^{m - 1}$を割り$s \to \rho$とすれば$m h(\rho) = 0$となり、$m \ge 1$と$h(\rho) \ne 0$に矛盾する（すなわち$g'$の零点位数$m - 1$と$Gg$の零点位数$\ge m$が食い違う）！ ゆえにすべての非自明零点で$\operatorname{Re}(\rho) \le \Theta_0$、すなわち$\Theta \le \Theta_0$が成り立つ（$\Theta_0 = \frac{1}{2}$では<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (3)の対称性$\rho \mapsto 1 - \rho$から対称に$\operatorname{Re}(\rho) < \frac{1}{2}$の零点も排除され、すべての非自明零点が$\operatorname{Re}(\rho) = \frac{1}{2}$に並び$\Theta = \frac{1}{2}$となる）。$\blacksquare$

---

<a id="sec-25-3-wall"></a>
### 「古典的手法の壁」の構造解析：なぜ$s = 1$近傍の局所不等式では$\operatorname{Re}(s) = \frac{1}{2}$へ届かないのか

ここで第III部を締めくくるにあたり、**なぜ<!--ref:pnt#sec-25-1|§{n}.1-->[§25.1](#sec-25-1)<!--/ref-->で用いた「固定した非負三角多項式と$s = 1$近傍の局所不等式」という枠組みのままでは、$\operatorname{Re}(s) = 1 - \varepsilon_0$のような固定幅の帯領域や$\operatorname{Re}(s) = \frac{1}{2}$へ届かないのか**という構造的理由を、数式の形から直視しておこう（なお、古典解析的手法全般に対する絶対的な不可能性が証明されているわけではない点には注意したい）。

1. **固定した非負三角多項式と局所不等式の限界**
   <!--ref:pnt#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->で威力を発揮した不等式$3 + 4\cos\theta + \cos 2\theta \ge 0$は、$\sigma > 1$（ディリクレ級数の絶対収束領域）における非負係数$\Lambda(n) \ge 0$を前提としている。より一般の固定した非負三角多項式$P(\theta) = \sum_{k=0}^d c_k \cos(k\theta) \ge 0$（$d \ge 1$、$c_0 > 0$、$c_k \ge 0$）を使っても、$\int_0^{2\pi} P(\theta)(1 - \cos\theta)\,d\theta \ge 0$より必ず$c_0 > \frac{1}{2}c_1$が強制される（<!--ex:pnt#exr-25-4|問題 25.4-->[問題 25.4](../exercises/ex25.md#exr-25-4)<!--/ex-->）。
   その結果、<!--ref:pnt#sec-25-1|§{n}.1-->[§25.1](#sec-25-1)<!--/ref-->のように極$s = 1$と対象零点$\rho = \beta + i\gamma$の1項だけを残した形の不等式$\frac{c_0}{\sigma - 1} - \frac{c_1}{\sigma - \beta} + C_P\log(\lvert\gamma\rvert + 2) \ge 0$（$1 < \sigma \le 2$、$C_P > 0$固定）から導けるのは、高々$1 - \beta \ge \frac{\text{定数}}{\log(\lvert\gamma\rvert + 2)}$型の幅に限られる。実際、任意の$0 < \varepsilon_0 < 1$に対して帯領域$\operatorname{Re}(s) > 1 - \varepsilon_0$の内側の仮想点$\beta := 1 - \frac{\varepsilon_0}{2}$をとると、すべての$1 < \sigma \le 2$で$\sigma - \beta > 1 - \beta = \frac{\varepsilon_0}{2}$ゆえ$\frac{c_1}{\sigma - \beta} \le \frac{2c_1}{\varepsilon_0}$となる。したがって十分大きい$\lvert\gamma\rvert$では背景項$C_P\log(\lvert\gamma\rvert + 2)$だけで$\frac{c_1}{\sigma - \beta}$を上回り、すべての$1 < \sigma \le 2$で元の不等式が成り立ってしまうため、**この不等式単独では帯の内側のこの仮想点さえ排除できず、固定幅$\operatorname{Re}(s) > 1 - \varepsilon_0$全体の無零点性を導けない**のである。
2. **ヴィノグラードフ＝コロボフ型評価（大きな$\lvert t\rvert$）と幅$o(1)$の壁**
   歴史的には、1958年の**イヴァン・ヴィノグラードフ**（Ivan Vinogradov）と**ニコライ・コロボフ**（Nikolai Korobov）による指数和評価を端緒とする改良系統から、現在では**ヴィノグラードフ＝コロボフ型**と呼ばれる評価として、十分に大きな$\lvert t\rvert$に対する無零点領域$\sigma \ge 1 - c(\log\lvert t\rvert)^{-2/3}(\log\log\lvert t\rvert)^{-1/3}$と、それに伴う素数定理の誤差上界$O\bigl(x\exp(-c'(\log x)^{3/5}(\log\log x)^{-1/5})\bigr)$が確立されている（標準解説として[`[Tit86]`](../references/bibliography.md#bib-tit86), [`[IK04]`](../references/bibliography.md#bib-ik04), [`[MV06]`](../references/bibliography.md#bib-mv06)を、またヴィノグラードフ＝コロボフ型無零点領域の現代的な定量化については[`[MTY24]`](../references/bibliography.md#bib-mty24)を参照）。しかしこの型の評価においても、$\lvert t\rvert \to \infty$とともに無零点領域の幅$(\log\lvert t\rvert)^{-2/3}(\log\log\lvert t\rvert)^{-1/3}$は$0$へ縮んでいくため、**この評価単独ではどの固定幅$\varepsilon_0 > 0$に対しても帯領域$\operatorname{Re}(s) > 1 - \varepsilon_0$全体の無零点性は導けない**という「幅$o(1)$の壁」が残る<!--mn:mn-25-3-->。

::: margin mn-25-3 | なぜ$s = 1$の極のそばから離れられないのか | 幅$o(1)$の壁
ディリクレ級数$-\zeta'(s)/\zeta(s) = \sum_{n=2}^\infty \Lambda(n)n^{-s}$の絶対収束と$\Lambda(n) \ge 0$の正値性が直接使えるのは開半平面$\operatorname{Re}(s) > 1$の内部に限られ、$\operatorname{Re}(s) \le 1$では級数は絶対収束しません。<!--ref:pnt#sec-25-1|§{n}.1-->[§25.1](#sec-25-1)<!--/ref-->の局所不等式法は$\sigma > 1$から$s = 1$の極の近傍に迫って対象零点の項$-\frac{c_1}{\sigma - \beta}$を押し返す仕組みであるため、この不等式単独では$\lvert\gamma\rvert \to \infty$で固定幅$\operatorname{Re}(s) > 1 - \varepsilon_0$全体の無零点性には届きません。
:::

<a id="fig-25-02"></a>
::: figure fig-25-02 対話型図解 25.2：無条件の誤差オーダーとリーマン予想（RH）誤差オーダーの比較
1. 比較上限$\log_{10} X \in [2, 18]$と表示対象（相対誤差$\lvert\psi(x) - x\rvert / x$と絶対誤差$\lvert\pi(x) - \operatorname{li}(x)\rvert$）を切り替え、無条件評価（古典・ヴィノグラードフ＝コロボフ型）とリーマン予想（RH）仮定下の漸近オーダーの乖離を比べよう（定数例$c = 0.30,\ c' = 0.30$および比例定数$1$を用いたオーダー比較であり、厳密に証明された実際の上界値ではない。また実測点の重ね描きは$x \le 10^6$に限られる）。
2. <!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->の$\Theta = \sup_\rho \operatorname{Re}(\rho)$に対する仮定上界$\Theta_0 \in [0.50, 0.95]$（条件$\Theta \le \Theta_0$）を動かし、右パネルの無零点帯$\sigma > \Theta_0$と左パネルの<!--ref:pnt#thm-25-3|定理 {n}.3-->[定理 25.3](#thm-25-3)<!--/ref-->の$x^{\Theta_0}$型誤差オーダーが連動する様子、および固定幅$\operatorname{Re}(s) > 1 - \varepsilon_0$の無零点領域なしには$x^{\Theta_0}$型評価へ降りられないことを視覚的に確かめよう。
:::

では、この壁を越えてリーマン予想へ挑むため、本書はこの先どのような展開を辿るのだろうか。続く第IV部〜第VIII部の見取り図を予告しておこう：

- **第IV部（<!--ch:polynomial-rings..stepanov-->[第26章](../outline.md#ch-polynomial-rings)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->）：有限体と曲線上のリーマン予想**
  多項式環と有限体$\mathbb{F}_q$・フロベニウス写像を築き（<!--ch:polynomial-rings..frobenius-function-field-->[第26章](../outline.md#ch-polynomial-rings)〜[第29章](./ch29-frobenius-and-polynomial-zeta.md)<!--/ch-->）、奇標数の$\mathbb{F}_q$上で任意次数$d \ge 1$の無平方多項式$f$が定める$y^2 = f(x)$の滑らかな射影モデル$C$を扱う。滑らかな射影モデルと種数$g$（<!--ch:curve-models-zeta-->[第30章](../outline.md#ch-curve-models-zeta)<!--/ch-->、[`[Poo06]`](../references/bibliography.md#bib-poo06)）および合同ゼータ関数の有理性・関数等式（<!--ch:congruence-zeta-->[第31章](./ch31-congruence-zeta-and-weil-rh.md)<!--/ch-->、[`[Han96]`](../references/bibliography.md#bib-han96)）を外部入力として明示したうえで、ハッセ微分と**ステパノフ法**に拡大体$\mathbb{F}_{q^n}$での増幅を組み合わせ、点個数評価$\lvert N_n - (q^n + 1)\rvert \le 2g q^{n/2}$を証明する（<!--ch:hasse-derivatives..stepanov-->[第32章](./ch32-character-sums-and-hasse-derivatives.md)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->）。
- **第V部（<!--ch:landau-positivity..dirichlet-grh-->[第35章](../outline.md#ch-landau-positivity)〜[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->）：片側帰着とディリクレ$L$関数**
  ランダウの正値性定理と素数誤差の振動（<!--ch:landau-positivity-->[第35章](../outline.md#ch-landau-positivity)<!--/ch-->）、および$\zeta(s)$に対する重み$(x/n - 1)_+$の残差$G(x)$と任意に大きな$Y$の長い窓$[Y, Y^{3/2}]$での片側帰着（<!--ch:smoothed-reduction-->[第36章](./ch36-landau-theorem-and-smoothed-reduction.md)<!--/ch-->、[`[Rub26]`](../references/bibliography.md#bib-rub26)）を整える。続いてディリクレ指標の導手と周期、$L(s, \chi)$の解析接続、算術級数定理、ガウス和と原始指標の関数等式を確立し（<!--ch:dirichlet-characters..gauss-sums-functional-eq-->[第37章](./ch37-dirichlet-characters-and-l-functions.md)〜[第40章](../outline.md#ch-gauss-sums-functional-eq)<!--/ch-->）、短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)に沿って合同類$n \equiv 1 \pmod q$と因子$1 - \chi_{-d}(n)$でねじった実重み残差$R_q(x)$の十分大きな全実数$x$での片側上界へディリクレ$L$関数の一般化リーマン予想（GRH）とRHを帰着する（<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->）。
- **第VI部（<!--ch:number-fields..lattice-theta-poincare-->[第42章](../outline.md#ch-number-fields)〜[第46章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->）：数体・エルミート格子と有限次元保型形式**
  代数体の素イデアル分解、CM体と不活性素数、デデキントゼータ関数とヘッケ$L$関数を導入し（<!--ch:number-fields..dedekind-hecke-->[第42章](../outline.md#ch-number-fields)〜[第44章](../outline.md#ch-dedekind-hecke)<!--/ch-->）、総定値ユニタリ群上でレベルや重みを固定して有限次元内積空間として扱えるエルミート格子の保型形式（<!--ch:hermitian-lattices-->[第45章](../outline.md#ch-hermitian-lattices)<!--/ch-->）、ならびに<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->・<!--ch:riemann-1859-->[第24章](./ch24-reading-riemann-1859.md)<!--/ch-->のテータ反転を多次元化した格子テータ級数とポアンカレ級数を整備する（<!--ch:lattice-theta-poincare-->[第46章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->）。
- **第VII部（<!--ch:cm-theta-behrend..long-window-comparison-->[第47章](../outline.md#ch-cm-theta-behrend)〜[第53章](../outline.md#ch-long-window-comparison)<!--/ch-->）：連鎖テータリフトと主要不等式**
  2026年11月に公開された**レヴェント・アルポゲ**（Levent Alpöge）らの証明（[`[Alp26]`](../references/bibliography.md#bib-alp26)）を短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)を主経路として辿る。CMテータ関数の原点微分とベーレントの球面配置（<!--ch:cm-theta-behrend..behrend-iwasawa-tower-->[第47章](../outline.md#ch-cm-theta-behrend)〜[第48章](../outline.md#ch-behrend-iwasawa-tower)<!--/ch-->）に続き、補助データの存在や保型評価・ラリス内積公式などの大定理は外部入力として引用する範囲と線形代数による議論の結合を明確に区別しながら、二本のテータリフト鎖と二次モーメント（<!--ch:theta-lifts-->[第49章](../outline.md#ch-theta-lifts)<!--/ch-->）、グラム行列式の解析的上界（<!--ch:gram-upper-bound-->[第50章](../outline.md#ch-gram-upper-bound)<!--/ch-->）と算術的下界（<!--ch:arithmetic-lower-bound-->[第51章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->）から主要不等式$(\star)$を導いて$R_q(x)$の評価とGRH・RHを完結させ（<!--ch:main-inequality-->[第52章](../outline.md#ch-main-inequality)<!--/ch-->）、原版ゼータ解説[`[Rub26]`](../references/bibliography.md#bib-rub26)の主要不等式$(M)$と長い窓の経路と比較する（<!--ch:long-window-comparison-->[第53章](../outline.md#ch-long-window-comparison)<!--/ch-->）。
- **第VIII部（<!--ch:lean-verification..unconditional-consequences-->[第54章](../outline.md#ch-lean-verification)〜[第56章](../outline.md#ch-unconditional-consequences)<!--/ch-->と<!--ch:epilogue-->[終章](../outline.md#ch-epilogue)<!--/ch-->）：形式検証とリーマン予想のその先**
  Lean 4における命題定義の照合と独立チェッカーによる機械検証を、人間による数学的解読・学術誌査読・懸賞規定と明確に区別して整理し（<!--ch:lean-verification..verification-stages-->[第54章](../outline.md#ch-lean-verification)〜[第55章](../outline.md#ch-verification-stages)<!--/ch-->、[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26), [`[Sut26]`](../references/bibliography.md#bib-sut26), [`[CMI26]`](../references/bibliography.md#bib-cmi26)）、無条件となった素数分布の諸帰結と短区間問題になお残る壁を確かめたうえで（<!--ch:unconditional-consequences-->[第56章](../outline.md#ch-unconditional-consequences)<!--/ch-->）、<!--ch:epilogue-->[終章](../outline.md#ch-epilogue)<!--/ch-->でその先の未解決の山脈を見渡す。

---

<a id="sec-25-4"></a>
## §25.4 演習問題

素数定理の周辺帰結・$1/\zeta(1 + it)$（$\lvert t\rvert \ge 2$）の定量評価・メビウス関数和の収束・そして固定した非負三角多項式でなぜ$c_0 > \frac{1}{2}c_1$の制約が生じるかを自分の手で確かめよう。解答は[演習問題ページ](../exercises/ex25.md)の各問下の折りたたみ欄を参照せよ。

1. **問題 25.1（計算・応用｜★★☆）**
   誤差項付き素数定理（<!--ref:pnt#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref--> (3)）を用いて、$n$番目の素数$p_n$が漸近公式$p_n = n\log n + n\log\log n + O(n)$（とくに$p_n \sim n\log n$）を満たすことを証明せよ（<!--ex:pnt#exr-25-1|問題 25.1-->[問題 25.1](../exercises/ex25.md#exr-25-1)<!--/ex-->）。
2. **問題 25.2（評価｜★★☆）**
   <!--ref:pnt#lem-25-1|補題 {n}.1-->[補題 25.1](#lem-25-1)<!--/ref--> (2)第2式$\lvert\zeta(\sigma)^3\zeta(\sigma + it)^4\zeta(\sigma + 2it)\rvert \ge 1$と古典的評価$\lvert\zeta(\sigma + i\tau)\rvert \ll \log(\lvert\tau\rvert + 2)$および$\lvert\zeta'(\sigma + i\tau)\rvert \ll (\log(\lvert\tau\rvert + 2))^2$（$\sigma \ge 1 - \frac{1}{\log(\lvert\tau\rvert + 3)},\ \lvert\tau\rvert \ge 2$）を組み合わせることにより、$\sigma \ge 1 - \frac{c_4}{(\log(\lvert t\rvert + 2))^9},\ \lvert t\rvert \ge 2$（とくに$s = 1 + it,\ \lvert t\rvert \ge 2$）で$1/\zeta(s) = O\bigl((\log(\lvert t\rvert + 2))^7\bigr)$が従う仕組みを確かめよ（<!--ex:pnt#exr-25-2|問題 25.2-->[問題 25.2](../exercises/ex25.md#exr-25-2)<!--/ex-->）。
3. **問題 25.3（証明・応用｜★★★）**
   <!--ref:pnt#thm-25-2|定理 {n}.2-->[定理 25.2](#thm-25-2)<!--/ref-->と同様に、$1/\zeta(s)$に対する打ち切りペロン公式（<!--ex:perron-distributions#exr-22-3|第{n}章 問題 {n}.3-->[第22章 問題 22.3](../exercises/ex22.md#exr-22-3)<!--/ex-->）と古典的無零点領域（<!--ref:pnt#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref-->）、および<!--ex:pnt#exr-25-2|問題 25.2-->[問題 25.2](../exercises/ex25.md#exr-25-2)<!--/ex-->の$1/\zeta(s)$評価を用いることで、メルテンス関数$M(x) := \sum_{n \le x}\mu(n) = O\bigl(x\exp(-c'(\log x)^{1/10})\bigr)$、さらに<!--ex:riemann-1859#exr-24-3|第{n}章 問題 {n}.3-->[第24章 問題 24.3](../exercises/ex24.md#exr-24-3)<!--/ex-->で予告した2つの級数公式$\sum_{n=1}^\infty \frac{\mu(n)}{n} = 0$および$\sum_{n=1}^\infty \frac{\mu(n)\log n}{n} = -1$が成り立つことを証明せよ（<!--ex:pnt#exr-25-3|問題 25.3-->[問題 25.3](../exercises/ex25.md#exr-25-3)<!--/ex-->）。
4. **問題 25.4（証明｜★★★）**
   任意の固定した非負実数係数を持つ三角多項式$P(\theta) := \sum_{k=0}^d c_k \cos(k\theta)$（$d \ge 1,\ c_0 > 0,\ c_k \ge 0$）がすべての$\theta \in \mathbb{R}$で$P(\theta) \ge 0$を満たすならば、必ず$c_0 > \frac{1}{2}c_1$（とくに一般には$c_1 < 2c_0$、比$\frac{c_1}{c_0}$はフェイェール核により$2$にいくらでも近づけられる）が成り立つことを証明し、<!--ref:pnt#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref--> (2)と同型の局所不等式から得られる幅の限界を論じよ（<!--ex:pnt#exr-25-4|問題 25.4-->[問題 25.4](../exercises/ex25.md#exr-25-4)<!--/ex-->）。

---

<a id="col-25-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――1896年の奇跡とメルテンスの3行不等式
#### 1. アダマールとド・ラ・ヴァレ・プーサンによる独立同時証明（1896年）

ガウスが1792〜1793年頃から素数の頻度に関心を持ったことを1849年の手紙で回想し（[`[Gau1849]`](../references/bibliography.md#bib-gauss1849)）、ルジャンドルが1798年に経験的な近似式を提案して（[`[Leg1798]`](../references/bibliography.md#bib-legendre)）から約100年、チェビシェフの不等式（1852年）から44年を経た**1896年**、ついに素数定理$\pi(x) \sim x/\log x$は2人の若い数学者、すなわちフランスの**ジャック・アダマール**（Jacques Hadamard）とベルギーの**シャルル＝ジャン・ド・ラ・ヴァレ・プーサン**（Charles-Jean de la Vallée Poussin）によって**まったく独立かつ同時に**完全証明された（[`[Had1896]`](../references/bibliography.md#bib-had1896), [`[dlVP1896]`](../references/bibliography.md#bib-dlvp1896)）。

両者とも直線$\operatorname{Re}(s) = 1$上の無零点性$\zeta(1 + it) \ne 0$（$t \ne 0$）を確立して素数定理$\pi(x) \sim x/\log x$へ到達した。さらにド・ラ・ヴァレ・プーサンは、3年後の1899年に本章<!--ref:pnt#thm-25-1|定理 {n}.1-->[定理 25.1](#thm-25-1)<!--/ref--> (2)と同型の**定量的無零点領域**を確立し、素数定理の誤差評価$O\bigl(x\exp(-c\sqrt{\log x})\bigr)$を導いた（[`[dlVP1899]`](../references/bibliography.md#bib-dlvp1899), [`[Edw74]`](../references/bibliography.md#bib-edw74), [`[Dav00]`](../references/bibliography.md#bib-dav00)）。

#### 2. 1898年、メルテンスによる不等式の活用と劇的な単純化

アダマールとド・ラ・ヴァレ・プーサンの最初の1896年論文は、複素解析の議論が入り組んでいた。ところがわずか2年後の**1898年**、オーストリア＝ポーランドの数学者**フランツ・メルテンス**（Franz Mertens、<!--ch:prime-map-->[第2章](./ch02-chebyshev-and-prime-error.md)<!--/ch-->のメルテンスの初等評価の提唱者）が、その初等評価とは別の1898年の仕事（[`[Mer1898]`](../references/bibliography.md#bib-mer1898)）で、あのわずか1行の非負不等式

$$
3 + 4\cos\theta + \cos 2\theta = 2(1 + \cos\theta)^2 \ge 0
$$

を$\zeta(1 + it) \ne 0$（$t \ne 0$）の証明へ活用したことで、議論は数行へと劇的に縮まった（[`[Edw74]`](../references/bibliography.md#bib-edw74), [`[Dav00]`](../references/bibliography.md#bib-dav00)）。そしてこの「1896年の奇跡」をもって古典的な複素解析による素数定理の理論は一つの頂点を極めるとともに、次なる第IV部〜第VIII部のより深い構造への冒険が始まるのである。
:::
