# 第<!--chnum:gram-upper-bound-->75<!--/chnum-->章 局所素数和の分解と短い整形式——グラム行列式の解析的上界（定理A）

<a id="sec-75-1"></a>
## §75.1 余体積主項$h_{\mathrm{main}}$・合計残差$R$と有理正規化因子$c_{\mathrm{B}}$

::: prereq
### 二次ひねり残差と定数$c_1$ | <!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](./ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref-->
対数微分結合の$s = 1$での実数定数$c_q = H(1)$（とくに$q = 1$のときの$c_1$）の定義と基本性質。

### 素数$d \equiv 7 \pmod 8$の虚$2$次体での分解法則 | <!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->
$K = \mathbb{Q}(\sqrt{-d})$で$p = 2$は分解、$p = d$は分岐、$p \notin \{2, d\}$は$\chi_{-d}(p) = \left(\frac{p}{d}\right)$で定まり、$q_0$の各素因数が$K$で分解すること。

### 周期尺度$J$と原点微分の付値下界 | <!--ref:cm-theta-behrend#sec-66-1|第{n}章 §{n}.1-->[第66章 §66.1](./ch66-cm-theta-and-inert-divisibility.md#sec-66-1)<!--/ref-->・<!--ref:inert-prime-divisibility#prop-67-2|第{n}章 命題 {n}.2-->[第67章 命題 67.2](./ch67-cm-normal-form-and-inert-divisibility.md#prop-67-2)<!--/ref-->
変数スケーリングの周期尺度$J$と$\lvert J\rvert^2 = 1/\Omega$に使う量$\Omega$（CM周期$\Omega_0$とは別）、および非分解素数でのCMテータ原点微分の付値下界。

### 許容データと尺度パラメータ | <!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#thm-69-1|定理 {n}.1-->[定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->
十分大きな$x$に対する許容データ$D$、疎集合$T \subseteq \Phi_-$、重み$\kappa$、尺度$x, x_1, b, a = xb$、および補助素数$N$。
:::

なぜ<!--ch:second-moment-preimage..theta-lifts-->[第72章](./ch72-second-moment-and-preimage-dimension.md)〜[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->では正の有理定数$c_{\mathrm{B}}$（`invGainFactor`）を掛けて正規化したポアンカレ写像$\mathfrak{p}_h = c_{\mathrm{B}} c_{\mathrm{ss}}^{-1} (F_h|_S)$を使ったのだろうか。正規化前の像の二乗ノルム上界に現れる正の素数和を、<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->で得た非分解素数ごとの可除性に基づく$c_{\mathrm{B}} \in \mathbb{Q}_{>0}$によって打ち消し、指数部を$h_{\mathrm{main}} - m R$と誤差に整理するためである。

<a id="def-75-1"></a>
> **定義 75.1（ジェット量・有限素数和・主項および合計残差）**
> <!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->のデータ$D$において、<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#thm-69-1|定理 {n}.1-->[定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->の十分大きな自然数$x$に対する諸不変量を用いる（$(z)_+ := \max(z, 0)$）。
>
> 1. **CM型・重み$\kappa$および尺度パラメータ**
>    虚$2$次体$K = \mathbb{Q}(\sqrt{-d})$（二次指標$\chi_K = \chi_{-d}$）、CM体$E$（根判別式$\mathrm{rd}_E > 0$）、CM型$\Phi$（$f := \#\Phi \in \mathbb{N}$）、$\Phi_a := \Phi_+$、および$T \subseteq \Phi_-$を固定する。整数尺度$1 \le x \le x_1 \le b$は$a := xb$、$a/x_1 \in \mathbb{N}$、$x^{99} \le b$、$\log b \ge 5$を満たし、$m \in \mathbb{N}$と$k := r + 1 - m \in \mathbb{N}$、レベル$M \in \mathbb{N}$、補助素数$N > x_1$が定まっている。重み$\kappa\colon \Phi \to \mathbb{N}$を
>
>    $$
>    \kappa(\tau) :=
>    \begin{cases}
>    b & (\tau \in T), \\
>    \dfrac{a}{x_1} & (\tau \in \Phi \setminus T)
>    \end{cases}
>    $$
>
>    と定める（全$\tau \in \Phi$で$\kappa(\tau) \ge \frac{a}{x_1}$である）。
>
> 2. **ジェット量$s_\infty$・有限素数冪和$s_{\mathrm{fin}}$と主量$h_{\mathrm{main}}$**
>    <!--ref:cm-theta-behrend#sec-66-1|第{n}章 §{n}.1-->[第66章 §66.1](./ch66-cm-theta-and-inert-divisibility.md#sec-66-1)<!--/ref-->の周期尺度$J$に対し$\lvert J\rvert^2 = 1/\Omega$に使う正の実数量$\Omega := \exp\bigl(\gamma_{\mathrm{E}} - \operatorname{Re}\frac{L'(1, \chi_K)}{L(1, \chi_K)}\bigr)\frac{2\pi}{\mathrm{rd}_E} > 0$（CM周期$\Omega_0$とは別）に対して、`New.Data.jetSize`を
>
>    $$
>    s_\infty(j) := \log(j!) + j\log\!\left(\frac{M}{\Omega}\right) \qquad (j \in \mathbb{N})
>    $$
>
>    と定める。また実数$y \in \mathbb{R}$と$\tau \in \Phi$に対し、`New.Data.primeSum`を
>
>    $$
>    s_{\mathrm{fin}}(y, \tau) := \sum_{1 \le \nu \le a} \Lambda(\nu)\bigl(1 - \chi_K(\nu)\bigr)\left(\frac{y}{\nu} - \kappa(-\nu\tau)\right)_+
>    $$
>
>    と定める（$\gcd(\nu, q_1) > 1$の素数冪では底が$q_1$を割る分解素数ゆえ$1 - \chi_K(\nu) = 0$であり、$-\nu$倍の作用は恒等写像と約束する）。さらに`New.Data.mainAmount`を
>
>    $$
>    h_{\mathrm{main}} := m k \sum_{\tau \in \Phi}\bigl(s_\infty(\kappa(\tau)) - s_{\mathrm{fin}}(\kappa(\tau), \tau)\bigr)
>    $$
>
>    と定義する。
>
> 3. **主素数和$s_{\mathrm{main}}$・合計残差$R$と誤差尺度$\mathcal{E}_0, \mathcal{E}$**
>    $\log\bar{\kappa} := \frac{1}{f}\sum_{\tau \in \Phi}\log\kappa(\tau)$と<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->（$q = 1$）の定数$c_1 = H(1)\rvert_{q=1} \in \mathbb{R}$を用いて、`New.Data.mainPrimeSum`と合計残差`New.Data.totalRemainder`を
>
>    $$
>    \begin{aligned}
>    s_{\mathrm{main}} &:= a\left(\log\frac{a}{\bar{\kappa}} + c_1\right), \\
>    R &:= \sum_{\tau \in \Phi_a}\bigl(s_{\mathrm{fin}}(a, \tau) - s_{\mathrm{main}}\bigr)
>    \end{aligned}
>    $$
>
>    と定め、$\mathcal{E}_0 := f a (\log b)^3$、$\mathcal{E} := \mathcal{E}_0 \log b = f a (\log b)^4$と記す。

ここで十分大きな$x$に対する$x^{99} \le b$、$\log b \ge 5$、$N > x_1$は<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->（式`(69.1)`と`(69.3)`）から直接導かれる。実際、$\log b \ge x^\varepsilon$は十分大きな$x$で$99\log x$および$5$を上回るため$x^{99} \le b$かつ$\log b \ge 5$が成り立つ。また各$\kappa(\tau) \ge \frac{a}{x_1} \ge \frac{b}{x_1}$と$\log x_1 = O(x^{\varepsilon/6})$、$\log b \ge x^\varepsilon$から十分大きな$x$で$\log\bar{\kappa} \ge \log b - \log x_1 \ge \frac{1}{2}\log b$となる。これと$M, \mathrm{rd}_E \ge 1$を式`(69.3)`に代入すれば、十分大きな$x$（$m \ge \sqrt{x}$）で

$$
\log N \ge \left(\frac{m}{2} - \frac{15}{2}\right)\log b - (m - 1)\log(2\pi) > \log x_1
$$

が成り立ち、$N > x_1$を得る。なお合計残差$R$は単独の$R_{q_0}(x)$そのものではなく、<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->で二尺度分解され$R = a\bigl[\#T\bigl(R_{q_0}(x) - R_{q_0}(x_1)\bigr) + \#\Phi_a R_1(x_1)\bigr]$となる。

素数ごとの寄与を分離するため、各素数$\ell \in \mathcal{P}$に対する局所素数和を

$$
s_\ell(y, \tau) := \sum_{e=1}^\infty \frac{1 - \chi_K(\ell^e)}{2}\left(\frac{y}{\ell^e} - \kappa(-\ell^e\tau)\right)_+
$$

と定める（$\kappa \ge 1$より有限和である）。分解素数（$\chi_K(\ell) = +1$）では係数が$0$、不活性素数（$\chi_K(\ell) = -1$）では奇数冪で$1$・偶数冪で$0$になる一方、分岐素数$\ell = d$（$\chi_K(d) = 0$）では全$e \ge 1$で係数$\frac{1}{2}$が残るため落とせない。

そこで$P := \{\ell \in \mathcal{P} : \ell < x_1,\ \chi_K(\ell) \ne +1\}$とおき、各$\ell \in P$の**利得**（gain）を

$$
g_\ell := m \sum_{\tau \in \Phi_a} s_\ell(a, \tau) + m k \sum_{\tau \in \Phi} s_\ell\bigl(\kappa(\tau), \tau\bigr) \ge 0
$$

と定め、$N > x_1$（$N \notin P$）では$g_N := 0$と規約する。

$c_{\mathrm{B}}$の上界を評価するため、サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の局所整除性損失$\varepsilon_\ell := \mathrm{divisibilityError}(\ell)$に関する`New.Data.divisibilityError_nonneg`（$\varepsilon_\ell \ge 0$）、`New.Data.sum_divisibilityError_mul_log_le`（$\sum_{\ell \in P \cup \{N\}} \varepsilon_\ell \log \ell \le \mathcal{E}_0$）、および`New.Data.sum_log_smallNonsplitPrimes_union_le`（$\sum_{\ell \in P \cup \{N\}} \log \ell \le b$）を本書では証明せず用いる。これらのもとで、`invGainFactor`と呼ばれる有理正規化因子を

$$
c_{\mathrm{B}} := \prod_{\ell \in P \cup \{N\}} \ell^{-\lfloor g_\ell - \varepsilon_\ell\rfloor} \in \mathbb{Q}_{>0}
$$

と定める。

正の利得$g_\ell - \varepsilon_\ell > 0$のとき、評価から保証できる範囲で引き出す最大の整数冪をとるため床関数で整数へ切り下げる。たとえば$d = 9239$で不活性な素数$\ell = 19 \in P$に対し例示値$g_{19} = 2.7,\ \varepsilon_{19} = 0.4$なら$\lfloor 2.3\rfloor = 2$より$19^{-2} < 1$が掛かる。一方$g_N = 0$の補助素数$N$で$\varepsilon_N = 0.3$なら負の非整数に対する床関数は小さい整数へ丸める<!--mn:mn-75-1-->ため$\lfloor -0.3\rfloor = -1$、すなわち指数$+1$の$N^{+1} > 1$が掛かって分母を払う。丸めの結果$c_{\mathrm{B}} \in \mathbb{Q}_{>0}$となり、すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\sigma(c_{\mathrm{B}}) = c_{\mathrm{B}}$が不変に保たれる。

::: margin mn-75-1 | 負の床関数と有理正規化因子 | 負の非整数に対する床関数は小さい整数へ丸める
実数$t$に対する床関数は$t - 1 < \lfloor t\rfloor \le t$を満たすため、$t = -0.3$では$\lfloor -0.3\rfloor = -1$になります。よって$g_\ell - \varepsilon_\ell < 0$となる素数では$-\lfloor g_\ell - \varepsilon_\ell\rfloor$が正の整数になり、最大で$(\varepsilon_\ell + 1)\log\ell$の誤差が対数上界へ乗ります。
:::

次の定理では、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.localPrimeSum_eq_tsum`および`New.Data.two_mul_sum_gain_mul_log`にあたる局所素数和分解・利得恒等式と、$c_{\mathrm{B}}$による利得項の相殺および尺度吸収を証明する。

---

<a id="sec-75-2"></a>
## §75.2 局所素数和の分解恒等式と$c_{\mathrm{B}}$による利得の整合

<a id="thm-75-1"></a>
> **定理 75.1（局所素数和分解・利得恒等式と正規化因子による消去）**
> 定義 75.1のデータ$D$において次が成り立つ。
>
> 1. **局所素数和への分解**
>    任意の実数$y \le a$と$\tau \in \Phi$に対し、素数$\ell \in \mathcal{P}$と整数$e \ge 1$が$\ell^e \ge x_1$を満たすならば$\bigl(\frac{y}{\ell^e} - \kappa(-\ell^e\tau)\bigr)_+ = 0$である。とくに$\ell \ge x_1$または$\chi_K(\ell) = +1$のとき$s_\ell(y, \tau) = 0$となり、
>
>    $$
>    s_{\mathrm{fin}}(y, \tau) = 2 \sum_{\ell \in P} s_\ell(y, \tau)\log \ell
>    $$
>
>    が成り立つ。
>
> 2. **利得恒等式**
>    次の等式が成り立つ：
>
>    $$
>    \begin{aligned}
>    &h_{\mathrm{main}} - m R + 2\sum_{\ell \in P} g_\ell \log \ell \\
>    &\qquad = m\,\#\Phi_a\,s_{\mathrm{main}} + m k \sum_{\tau \in \Phi} s_\infty\bigl(\kappa(\tau)\bigr).
>    \end{aligned} \tag{75.1}
>    $$
>
> 3. **$c_{\mathrm{B}}$による相殺と尺度吸収**
>    損失評価$\sum_{\ell \in P \cup \{N\}} \varepsilon_\ell \log \ell \le \mathcal{E}_0$および素数対数和評価$\sum_{\ell \in P \cup \{N\}} \log \ell \le b$のもとで、
>
>    $$
>    \log c_{\mathrm{B}} \le -\sum_{\ell \in P} g_\ell \log \ell + \mathcal{E}_0 + b
>    $$
>
>    が成り立つ。さらに$D$の尺度条件（$f \ge 1,\ a = xb,\ 1 \le x \le x_1,\ x^{99} \le b,\ \log b \ge 5$）より$x^{99} + 4\mathcal{E}_0 + 2b \le \mathcal{E}$が成立する。したがって、もし$\widetilde{y} \in \mathcal{H}_0$がすべての$\sigma \in \operatorname{Aut}(\mathbb{C})$で
>
>    $$
>    \begin{aligned}
>    \lVert \Theta_1 \widetilde{y}\rVert_\sigma^2
>    \le \exp\Bigl(&x^{99} + 2\mathcal{E}_0 + m\,\#\Phi_a\,s_{\mathrm{main}} \\
>    &+ m k \sum_{\tau \in \Phi} s_\infty\bigl(\kappa(\tau)\bigr)\Bigr)
>    \end{aligned}
>    $$
>
>    を満たせば、すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$に対して$\lVert \Theta_1(c_{\mathrm{B}}\widetilde{y})\rVert_\sigma^2 \le \exp(h_{\mathrm{main}} - m R + \mathcal{E})$が成り立つ。

**証明.**
**(1)**
$y \le a$と$\ell^e \ge x_1$より、全$\sigma \in \Phi$で$\kappa(\sigma) \ge \frac{a}{x_1}$であるから

$$
\frac{y}{\ell^e} \le \frac{a}{x_1} \le \kappa(-\ell^e\tau)
$$

となり、$\bigl(\frac{y}{\ell^e} - \kappa(-\ell^e\tau)\bigr)_+ = 0$を得る。

とくに$\ell \ge x_1$なら全$e \ge 1$で$\ell^e \ge x_1$ゆえ$s_\ell(y, \tau) = 0$であり、また$\chi_K(\ell) = +1$なら全$e \ge 1$で$1 - \chi_K(\ell^e) = 0$ゆえ$s_\ell(y, \tau) = 0$となる。$s_{\mathrm{fin}}(y, \tau)$では$\nu = \ell^e \le a$（$\Lambda(\ell^e) = \log \ell$）のみが残り、$\ell \ge x_1$および大なる$e$で項が消えるから、

$$
\begin{aligned}
s_{\mathrm{fin}}(y, \tau)
&= \sum_{\ell \in P} \sum_{e=1}^\infty (\log \ell)\bigl(1 - \chi_K(\ell^e)\bigr)\left(\frac{y}{\ell^e} - \kappa(-\ell^e\tau)\right)_+ \\
&= 2\sum_{\ell \in P} s_\ell(y, \tau)\log \ell
\end{aligned}
$$

を得る。

**(2)**
$y = a$および$y = \kappa(\tau)$（$\kappa(\tau) \in \{b, a/x_1\}$は$a = xb$以下）の双方に(1)を適用し、和の順序を交換すると、

$$
\begin{aligned}
2\sum_{\ell \in P} g_\ell \log \ell
&= m \sum_{\tau \in \Phi_a} \left(2\sum_{\ell \in P} s_\ell(a, \tau)\log \ell\right) \\
&\quad + m k \sum_{\tau \in \Phi} \left(2\sum_{\ell \in P} s_\ell\bigl(\kappa(\tau), \tau\bigr)\log \ell\right) \\
&= m \sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau) + m k \sum_{\tau \in \Phi} s_{\mathrm{fin}}\bigl(\kappa(\tau), \tau\bigr)
\end{aligned}
$$

が成り立つ。ここへ定義 75.1 (2), (3)の

$$
\begin{aligned}
h_{\mathrm{main}} &= m k \sum_{\tau \in \Phi} s_\infty\bigl(\kappa(\tau)\bigr) - m k \sum_{\tau \in \Phi} s_{\mathrm{fin}}\bigl(\kappa(\tau), \tau\bigr), \\
m R &= m \sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau) - m\,\#\Phi_a\,s_{\mathrm{main}}
\end{aligned}
$$

を用いて$h_{\mathrm{main}}$を足し、$m R$を引いて整理すれば式(75.1)を得る。

**(3)**
各$\ell \in P \cup \{N\}$で$-\lfloor g_\ell - \varepsilon_\ell\rfloor < -(g_\ell - \varepsilon_\ell) + 1$が成り立つから、$c_{\mathrm{B}}$の対数をとって$g_N = 0$を用いれば、

$$
\begin{aligned}
\log c_{\mathrm{B}}
&= \sum_{\ell \in P \cup \{N\}} -\lfloor g_\ell - \varepsilon_\ell\rfloor \log \ell \\
&\le -\sum_{\ell \in P} g_\ell \log \ell + \sum_{\ell \in P \cup \{N\}} \varepsilon_\ell \log \ell + \sum_{\ell \in P \cup \{N\}} \log \ell \\
&\le -\sum_{\ell \in P} g_\ell \log \ell + \mathcal{E}_0 + b
\end{aligned}
$$

を得る。次に$x^{99} \le b \le a$、$f \ge 1$、$\log b \ge 5$から、

$$
\begin{aligned}
x^{99} + 4\mathcal{E}_0 + 2b
&\le 3b + 4 f a (\log b)^3 \\
&\le f a\bigl(3 + 4(\log b)^3\bigr) \\
&\le f a (\log b)^3 \left(\frac{3}{125} + 4\right) \\
&< 5 f a (\log b)^3 \le f a (\log b)^4 = \mathcal{E}
\end{aligned}
$$

が成立する。最後に$c_{\mathrm{B}} \in \mathbb{Q}_{>0}$ゆえ$\sigma(c_{\mathrm{B}}) = c_{\mathrm{B}}$であり、$\lVert\Theta_1(c_{\mathrm{B}}\widetilde{y})\rVert_\sigma^2 = \exp(2\log c_{\mathrm{B}})\lVert\Theta_1\widetilde{y}\rVert_\sigma^2$となる。上の$2$つの不等式と仮定の指数上界および式(75.1)を指数部で合わせると、

$$
\begin{aligned}
&2\log c_{\mathrm{B}} + x^{99} + 2\mathcal{E}_0 + m\,\#\Phi_a\,s_{\mathrm{main}} + m k \sum_{\tau \in \Phi} s_\infty\bigl(\kappa(\tau)\bigr) \\
&\qquad \le m\,\#\Phi_a\,s_{\mathrm{main}} + m k \sum_{\tau \in \Phi} s_\infty\bigl(\kappa(\tau)\bigr) \\
&\qquad \quad - 2\sum_{\ell \in P} g_\ell \log \ell + x^{99} + 4\mathcal{E}_0 + 2b \\
&\qquad \le h_{\mathrm{main}} - m R + \mathcal{E}
\end{aligned}
$$

となるため、$\lVert\Theta_1(c_{\mathrm{B}}\widetilde{y})\rVert_\sigma^2 \le \exp(h_{\mathrm{main}} - m R + \mathcal{E})$が従う（$\Theta_1\widetilde{y} = 0$でも成立する）。$\blacksquare$

定理 75.1 (3)の仮定に現れた正規化前の二乗ノルム上界は、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.span_short_integralRamified_eq_top`で`span_isShort_ramifiedSourceForms_eq_top`と<!--ref:seesaw-theta-chains#thm-71-1|第{n}章 定理 {n}.1-->[第71章 定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->の保型シーソー恒等式・平行移動評価（`h_target`）から導かれ、$c_{\mathrm{B}}$倍と結合して次節の定理 75.2 (1)を与える。

---

<a id="sec-75-3"></a>
## §75.3 短い整形式への張り直しとグラム上界

::: prereq
### 和空間の生成系からの独立列抽出と定理B | <!--ref:theta-lifts#lem-73-2|第{n}章 補題 {n}.2-->[第73章 補題 73.2](./ch73-chained-theta-lifts-and-second-moment.md#lem-73-2)<!--/ref-->・<!--ref:theta-lifts#thm-73-2|定理 {n}.2-->[定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->
有限生成系が張る和空間からの線形独立列抽出、および平行移動集合$I \subseteq G$による$(\#I)\dim_{\mathbb{C}} S \le 5d_{\mathrm{T}}\log(1 + 2b^2)$・次元下界$(1 - 4/b^2)d_{\mathrm{T}}$（定理B）。

### アダマールの不等式 | <!--ref:covolume-simultaneous-index#thm-74-1|第{n}章 §{n}.1 定理 {n}.1-->[第74章 §74.1 定理 74.1](./ch74-gram-determinant-and-simultaneous-index.md#thm-74-1)<!--/ref-->
任意の$n$本のベクトル列のグラム行列式に対する上界$\det G(v_1, \dots, v_n) \le \prod_{j=1}^n \lVert v_j\rVert^2$。

### 捻り余体積上界と共役グラム行列式 | <!--ref:covolume-simultaneous-index#def-74-2|第{n}章 §{n}.3 定義 {n}.2-->[第74章 §74.3 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->・<!--ref:covolume-simultaneous-index#lem-74-1|補題 {n}.1-->[補題 74.1](./ch74-gram-determinant-and-simultaneous-index.md#lem-74-1)<!--/ref-->
$\operatorname{CovolumeLe}(y, c)$からの共役グラム行列式上界$\lvert\sigma(\det G_{\mathrm{id}}(y))\rvert \le \exp(c)$。

### 出発側整形式と同時整化指数 | <!--ref:covolume-simultaneous-index#def-74-3|第{n}章 §{n}.4 定義 {n}.3-->[第74章 §74.4 定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->
出発側整形式$S_{\mathbb{Z}}$と全許容捻りに対する$\operatorname{IndexLe}(y, \delta)$の定義。

### 合計残差と正規化因子 | <!--ref:gram-upper-bound#def-75-1|§{n}.1 定義 {n}.1-->[§75.1 定義 75.1](#def-75-1)<!--/ref-->・<!--ref:gram-upper-bound#thm-75-1|定理 {n}.1-->[定理 75.1](#thm-75-1)<!--/ref-->
合計残差$R$と誤差尺度$\mathcal{E}_0, \mathcal{E}$、および$c_{\mathrm{B}}$による利得項の相殺。
:::

ここまでで$c_{\mathrm{B}}$による正規化が、定理 75.1 (3)の仮定を満たす像の二乗ノルムを$\exp(h_{\mathrm{main}} - m R + \mathcal{E})$以下に抑える仕組みが見えた。続いて、サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.span_short_integralRamified_eq_top`および`New.Data.indexLe_normalizedPoincare`（ルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26)短縮版解説v1.5.15 §12 定理12.1にまとめられた定理A）を本書では証明せず用い、定理Bと組み合わせてグラム行列式の解析的上界（定理 75.3）を証明する。

<a id="thm-75-2"></a>
> **定理 75.2（短い整形式による生成と同時整化指数の上界——定理A）**
> <!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->および定義 75.1のデータ$D$において、次が成り立つ。
>
> 1. **短い分岐整形式による生成**
>    出発側の整形式集合$S_{\mathbb{Z}} \subseteq S$のうち、すべての平行移動$h \in G$とすべての体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$に対して正規化リフト像の二乗ノルム上界を満たす元の集合
>
>    $$
>    \begin{aligned}
>    \mathcal{F}_{\mathrm{short}} := \Bigl\{\varphi \in S_{\mathbb{Z}} :\ &\forall h \in G,\ \forall \sigma \in \operatorname{Aut}(\mathbb{C}), \\
>    &\bigl\lVert \Theta_1(\mathfrak{p}_h \varphi)\bigr\rVert_\sigma^2 \le \exp(h_{\mathrm{main}} - m R + \mathcal{E})\Bigr\}
>    \end{aligned}
>    $$
>
>    は、$S$を複素線形空間として張る：$\operatorname{span}_{\mathbb{C}}(\mathcal{F}_{\mathrm{short}}) = S$。
>
> 2. **正規化ポアンカレ像の同時整化指数**
>    任意の有限部分集合$I \subseteq G$、任意の正整数$n \in \mathbb{N}$、および任意の$h_1, \dots, h_n \in I$と$\varphi_1, \dots, \varphi_n \in S_{\mathbb{Z}}$に対し、像の$n$組$y := (\mathfrak{p}_{h_1}\varphi_1, \dots, \mathfrak{p}_{h_n}\varphi_n) \in \mathcal{H}_0^n$は
>
>    $$
>    \operatorname{IndexLe}\bigl(y,\ 2(\#I)(\dim_{\mathbb{C}} S)\mathcal{E}_0\bigr)
>    $$
>
>    を満たす。

定理 75.2を読む際の$2$つの要点に注意しよう。第$1$に、(1)は「$S_{\mathbb{Z}}$の元すべてが$\mathcal{F}_{\mathrm{short}}$に入る」という主張ではない（非零像をもつ$\varphi \in S_{\mathbb{Z}}$を大きな整数倍$k\varphi \in S_{\mathbb{Z}}$にすれば上界を超える）。主張しているのは、$S_{\mathbb{Z}}$の中に短い元が存在し、それだけで$S$全体を生成できることである。第$2$に、(2)の上界$2(\#I)(\dim_{\mathbb{C}} S)\mathcal{E}_0$は列$y$の独立性も$\varphi_i \in \mathcal{F}_{\mathrm{short}}$も仮定せず成り立ち、上限に本数$n$が現れない。

ここで平行移動の集合$I$を残して短い生成系へ張り直す意味を$2$次元模型で確かめよう。$S = \mathbb{C}^2$（$S_{\mathbb{Z}} = \mathbb{Z}^2$）、$\mathcal{H}_0 = \mathbb{C}^2$（標準エルミート内積、$\Theta_1 = \operatorname{id}_{\mathbb{C}^2}$）、$I = \{h_1, h_2\}$とおき、$\mathfrak{p}_{h_1}(z_1, z_2) := (z_1, 0)^{\mathsf{T}}$、$\mathfrak{p}_{h_2}(z_1, z_2) := (z_1, z_2)^{\mathsf{T}}$、短さ条件を$\forall h \in I,\ \lVert\mathfrak{p}_h\varphi\rVert^2 \le 1$とする。

定理B（<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->）は集合$I$のもとでの和空間の次元下界に加え、任意の有限生成系から独立列を抽出できることを保証するが、選んだ生成系の短さまでは保証しない（一方で一つの生成系しか固定できないわけではなく、$I$を保ったまま別の生成系へ差し替えられる）。もし歪んだ整基底$\psi_1 = (1, 0)^{\mathsf{T}},\ \psi_2 = (1000, 1)^{\mathsf{T}} \in \mathbb{Z}^2$から$y_1' = \mathfrak{p}_{h_1}\psi_1 = (1, 0)^{\mathsf{T}}$および$y_2' = \mathfrak{p}_{h_2}\psi_2 = (1000, 1)^{\mathsf{T}}$を選ぶと、グラム行列は$G(y_1', y_2') = \begin{pmatrix} 1 & 1000 \\ 1000 & 1000001 \end{pmatrix}$で$\det G(y_1', y_2') = 1$であるにもかかわらず、アダマールの不等式による上界$\lVert y_1'\rVert^2 \lVert y_2'\rVert^2 = 1 \cdot 1000001 = 1000001$は$100$万倍以上に膨らんでしまう。

そこで集合$I$自体は保ったまま、和空間$W_I := \sum_{h \in I} \mathfrak{p}_h(S)$を短さ条件を満たす$(1, 0)^{\mathsf{T}}, (0, 1)^{\mathsf{T}} \in \mathbb{Z}^2$の像で張り直せば、$y_1 = \mathfrak{p}_{h_1}(1, 0)^{\mathsf{T}} = (1, 0)^{\mathsf{T}}$と$y_2 = \mathfrak{p}_{h_2}(0, 1)^{\mathsf{T}} = (0, 1)^{\mathsf{T}}$が抜き直せ、アダマール上界が$1 \cdot 1 = 1 = \det G(y_1, y_2)$へ回復する。これを一般次元で実行するのが次の主定理である。

<a id="thm-75-3"></a>
> **定理 75.3（短い線形独立列の抽出とグラム行列式の解析的上界）**
> <!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->および定義 75.1のデータ$D$（とくに$d_{\mathrm{T}} = \dim_{\mathbb{C}} \mathcal{H}_0 > 0,\ \log b \ge 5$）において、<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->（定理B）と定理 75.2（定理A）を用いれば、整数$n \in \mathbb{N}$と$\mathcal{H}_0$内の$\mathbb{C}$-線形独立な$n$組$y = (y_1, \dots, y_n) \in \mathcal{H}_0^n$が存在して次の$3$条件をすべて満たす。
>
> 1. **次元下界・上界**：$\left(1 - \dfrac{4}{b^2}\right)d_{\mathrm{T}} \le n \le d_{\mathrm{T}}$。
> 2. **捻り余体積上界**：$c := n(h_{\mathrm{main}} - m R + \mathcal{E})$とおくとき$\operatorname{CovolumeLe}(y, c)$が成り立つ。とくに<!--ref:covolume-simultaneous-index#lem-74-1|第{n}章 補題 {n}.1-->[第74章 補題 74.1](./ch74-gram-determinant-and-simultaneous-index.md#lem-74-1)<!--/ref-->より、すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$に対して
>
>    $$
>    \bigl\lvert\sigma\bigl(\det G_{\mathrm{id}}(y)\bigr)\bigr\rvert \le \exp\bigl(n(h_{\mathrm{main}} - m R + \mathcal{E})\bigr)
>    $$
>
>    が成り立つ。
> 3. **同時整化指数上界**：$\delta := 10 d_{\mathrm{T}}\log(1 + 2b^2)\,\mathcal{E}_0$とおくとき$\operatorname{IndexLe}(y, \delta)$が成り立つ。

**証明.**
**(1)**
仮定$\log b \ge 5$と$e > 2$より$b \ge e^5 > 32$、したがって$b^2 > 1024 \ge 72$が成り立つため、<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->（定理B）を適用できる。これにより有限部分集合$I \subseteq G$であって、
- $(\#I)\dim_{\mathbb{C}} S \le 5 d_{\mathrm{T}}\log(1 + 2b^2)$、かつ
- 和部分空間$W_I := \sum_{h \in I}\mathfrak{p}_h(S) \subseteq \mathcal{H}_0$の次元$n := \dim_{\mathbb{C}} W_I$が$n \ge \bigl(1 - \frac{4}{b^2}\bigr)d_{\mathrm{T}}$を満たす

ものを$1$つとる。$b^2 > 4$より$1 - \frac{4}{b^2} > 0$であり、$d_{\mathrm{T}} > 0$から$n \ge 1$（$n \in \mathbb{N}$）かつ$W_I \subseteq \mathcal{H}_0$より$n \le d_{\mathrm{T}}$が成り立つ。

次に、定理 75.2 (1)を用いて$\mathcal{F}_{\mathrm{short}}$から$S$の有限生成系を切り出そう。$d_S := \dim_{\mathbb{C}} S \ge 1$として$S$の$\mathbb{C}$-基底$(\psi_1, \dots, \psi_{d_S})$をとると、$\operatorname{span}_{\mathbb{C}}(\mathcal{F}_{\mathrm{short}}) = S$より各$\psi_r$は有限線形結合$\psi_r = \sum_{s=1}^{m_r} \alpha_{r, s}\varphi_{r, s}$（$\varphi_{r, s} \in \mathcal{F}_{\mathrm{short}}$）と書ける。そこで有限合併

$$
\mathcal{F}_0 := \bigcup_{r=1}^{d_S}\bigl\{\varphi_{r, 1}, \dots, \varphi_{r, m_r}\bigr\} \subseteq \mathcal{F}_{\mathrm{short}}
$$

をとれば$\mathcal{F}_0$は$S$を張る有限生成系になる。これに<!--ref:theta-lifts#lem-73-2|第{n}章 補題 {n}.2-->[第73章 補題 73.2](./ch73-chained-theta-lifts-and-second-moment.md#lem-73-2)<!--/ref--> (2)を適用すると、有限集合$\{\mathfrak{p}_h\varphi : h \in I,\ \varphi \in \mathcal{F}_0\}$から$W_I$の基底をなす$\mathbb{C}$-線形独立な$n$組$y = (y_1, \dots, y_n)$を選べる。各成分は$y_i = \mathfrak{p}_{h_i}\varphi_i$（$h_i \in I,\ \varphi_i \in \mathcal{F}_0 \subseteq \mathcal{F}_{\mathrm{short}} \subseteq S_{\mathbb{Z}}$）の形である。

**(2)**
任意の$\sigma \in \operatorname{Aut}(\mathbb{C})$をとり、$\mathbb{C}^K$に内積$\langle u, w\rangle_H := u^* H w$を入れたうえで、$z_\sigma(y)$に<!--ref:covolume-simultaneous-index#thm-74-1|第{n}章 定理 {n}.1-->[第74章 定理 74.1](./ch74-gram-determinant-and-simultaneous-index.md#thm-74-1)<!--/ref--> (3)のアダマールの不等式(74.3)と定理 75.2 (1)の二乗ノルム上界を適用すると、

$$
\begin{aligned}
\det G_\sigma(y)
&\le \prod_{i=1}^n \lVert \Theta_1 y_i\rVert_\sigma^2 \\
&= \prod_{i=1}^n \bigl\lVert \Theta_1(\mathfrak{p}_{h_i}\varphi_i)\bigr\rVert_\sigma^2 \\
&\le \prod_{i=1}^n \exp(h_{\mathrm{main}} - m R + \mathcal{E}) \\
&= \exp\!\bigl(n(h_{\mathrm{main}} - m R + \mathcal{E})\bigr) = \exp(c)
\end{aligned}
$$

を得る。これが全$\sigma \in \operatorname{Aut}(\mathbb{C})$で成り立つため$\operatorname{CovolumeLe}(y, c)$が成立し、<!--ref:covolume-simultaneous-index#lem-74-1|第{n}章 補題 {n}.1-->[第74章 補題 74.1](./ch74-gram-determinant-and-simultaneous-index.md#lem-74-1)<!--/ref-->から$\lvert\sigma(\det G_{\mathrm{id}}(y))\rvert \le \exp(c)$が従う。

**(3)**
上の$y_i = \mathfrak{p}_{h_i}\varphi_i$（$h_i \in I,\ \varphi_i \in S_{\mathbb{Z}}$）に定理 75.2 (2)を適用すると$\operatorname{IndexLe}\bigl(y,\ 2(\#I)(\dim_{\mathbb{C}} S)\mathcal{E}_0\bigr)$が成り立つ。$\mathcal{E}_0 > 0$と$(\#I)\dim_{\mathbb{C}} S \le 5 d_{\mathrm{T}}\log(1 + 2b^2)$より

$$
2(\#I)(\dim_{\mathbb{C}} S)\mathcal{E}_0 \le 10 d_{\mathrm{T}}\log(1 + 2b^2)\,\mathcal{E}_0 = \delta
$$

となるため、$\operatorname{IndexLe}(y, \delta)$が成り立つ。$\blacksquare$

ここで定理 75.3 (2)の$c = n(h_{\mathrm{main}} - m R + \mathcal{E})$において、$n \le d_{\mathrm{T}}$だからといって係数$n$を$d_{\mathrm{T}}$へ置き換えてはならない。この上界を導く段階では括弧内の符号を仮定しない<!--mn:mn-75-2-->ためである。係数$n$を保って<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->の算術的下界と突き合わせ、<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->で左辺へ$n m R$を移した後に$(n - d_{\mathrm{T}})(h_{\mathrm{main}} + \mathcal{E})$を捨てる段階で初めて$n \le d_{\mathrm{T}}$が生きる。

::: margin mn-75-2 | 次元係数を保ったまま後続章へ渡す理由 | この上界を導く段階では括弧内の符号を仮定しない
もし$h_{\mathrm{main}} - m R + \mathcal{E} < 0$であれば、$n$をそれより大きい$d_{\mathrm{T}}$に替えると右辺は小さくなり、上界の不等式が逆向きに壊れます。後の定理Cとの結合で左辺へ$n m R$を移し、右辺に$(n - d_{\mathrm{T}})(h_{\mathrm{main}} + \mathcal{E})$をまとめた上で、$h_{\mathrm{main}} + \mathcal{E} \ge 0$と$n \le d_{\mathrm{T}}$によりこの項を$0$以下として捨てます。
:::

::: tip ここを覚えておこう（後の章への伏線）：なぜ非自明な捻りの$L$値が次章で必要になるのか
定理 75.3で得た$n$本の線形独立列$y$と自明な捻り$\Theta_1 y$だけでは、$\det G_{\mathrm{id}}(y)$の下界までは保証されません。$\operatorname{IndexLe}(y, \delta)$で制御した行列$u$は、$\gcd(\operatorname{normQ}(\xi), \ell) = 1$なる**すべての非自明な$m$重許容捻り$\xi$の像$\Theta_\xi y$をも同時に整化**します。<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->では$n < d_{\mathrm{T}}$なら補充して$\mathcal{H}_0$の基底を完成させ、<!--ch:doubling-rallis-->[第76章](./ch76-doubling-method-and-rallis-formula.md)<!--/ch-->の二重化法とラリス内積公式によって非自明な捻りのグラム行列式比をヘッケ$L$値の比へ移し、積公式と高さ評価から算術的下界$d_{\mathrm{T}}(h_{\mathrm{main}} - 3\mathcal{E}) \le c + 2\delta$（定理C）を組み立てます。
:::

---

<a id="sec-75-4"></a>
## §75.4 演習問題

---

<a id="col-75-01"></a>
