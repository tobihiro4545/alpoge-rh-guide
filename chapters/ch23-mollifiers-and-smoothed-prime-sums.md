# 第<!--chnum:mollifiers-smoothed-primes-->23<!--/chnum-->章 軟化子と平滑化素数冪和——乗法的畳み込みと絶対収束ペロン表示

<!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->で確立したメリン反転公式（<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (2)）は、正の実軸上の重み関数$w(y)$を鉛直積分$\frac{1}{2\pi i}\int_{(c)} \widetilde{w}(s)y^{-s}\,ds$で絶対収束のまま復元するために、基本帯領域内の$c$に対する$G_c(u) := w(e^u)e^{cu}$の$\mathbb{R}$上の連続性・有界性と、メリン像の縦方向可積分性$\int_{-\infty}^\infty \lvert\widetilde{w}(c + it)\rvert\,dt < \infty$を仮定した。

この要件を具体的な素数冪の点で見直してみよう。たとえば<!--ref:prime-map#sec-3-1|第{n}章 §{n}.1-->[第3章 §3.1](./ch03-chebyshev-and-prime-error.md#sec-3-1)<!--/ref-->で調べた$x = 8 = 2^3$では、チェビシェフ関数$\psi(x) = \sum_{n \le x}\Lambda(n)$が$\psi(8-) = \log 420$から$\psi(8) = \log 840$へと$\Lambda(8) = \log 2$だけ垂直に跳ぶ。ここで$x$以下の素数冪だけを切り出そうとして生の階段重み$\mathbf{1}_{(0, 1]}(n/x)$を用いれば、そのメリン像$\frac{1}{s}$は縦方向に絶対可積分にならない。反対に、<!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->末尾で試した指数重み$e^{-n/x}$は絶対収束をもたらすものの、$n > x$の素数冪まで無限に混ぜてしまう。

では、**有限な区間の外では恒等的に$0$でありながら実数全体で無限回微分可能な窓関数と対称軟化子**を初等関数からどう構成できるだろうか。そしてそれらで階段$\psi(x)$を撫でた平滑化関数$\psi_\varepsilon(x)$は跳びの点で何に収束し、メリン変換$\widetilde{w}(s)$にどれほど速い縦方向減衰を与えて平滑化素数冪和の絶対収束表示を導くのか。本章でこれらを順に証明しよう。

---

<a id="sec-23-1"></a>
## §23.1 コンパクト台バンプ関数と対称軟化子$\rho_\varepsilon$の構成

::: prereq
### チェビシェフ関数$\psi(x)$ | <!--ref:prime-map#def-3-1|第{n}章 §{n}.1 定義 {n}.1-->[第3章 §3.1 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->
素数冪$x = p^k$で$\Lambda(p^k) = \log p$の不連続な跳びを持つ階段関数$\psi(x) = \sum_{n \le x}\Lambda(n)$。
### メリン反転公式の成立条件 | <!--ref:mellin#thm-22-1|第{n}章 §{n}.2 定理 {n}.1-->[第22章 §22.2 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref-->
基本帯領域内の$c$における$G_c(u) = w(e^u)e^{cu}$の連続・有界性と縦方向可積分性$\int_{-\infty}^\infty \lvert\widetilde{w}(c + it)\rvert\,dt < \infty$による$w$の鉛直積分復元（不連続な階段重みでは破綻するため、本節でコンパクト台$C^\infty$級窓と軟化子を構成する）。
:::

階段関数$\psi(x)$は素数冪の点$x = p^k$で不連続な跳びを持つ。しかし、このギザギザした関数を直接いじる代わりに、微小幅$\varepsilon > 0$の滑らかな「ブラシ（軟化子）」で階段を優しく撫でてみよう。すると階段は無限回微分可能（$C^\infty$級）な坂道へと変わり、しかも極限$\varepsilon \to 0+$をとれば、**元の関数が連続な場所では元の値へ、跳びの点では左右極限の平均$\frac{1}{2}(F(x+) + F(x-))$へと収束する**。

まず、有限区間の外で恒等的に$0$でありながら実数全体で$C^\infty$級になる関数を作る際、なぜ多項式の貼り合わせでは駄目なのかを2つの身近な例で確かめよう。
1. 放物線$1 - t^2$を$\lvert t\rvert \ge 1$で$0$に切り落とした関数$f_1(t) := \max(0,\, 1 - t^2)$は$\mathbb{R}$上で連続だが、$t = \pm 1$における片側微分係数が$\mp 2$と$0$に食い違うため、1階微分でたちまち折れてしまう。
2. それではと$t \le 0$で$0$、$t > 0$で$t^3$を継いだ関数$f_2(t) := \max(0, t)^3$を作ると、$t = 0$で2階導関数$f_2''(t) = 6\max(0, t)$までは$0$で連続につながるが、$t = 0$における片側の3階微分係数（$f_2''$の左右の片側微分係数）が左側の$0$と右側の$6$に食い違うため、$t = 0$で3階微分できない（高次の$t^m$に取り替えても$t = 0$で片側の$m$階微分係数が$0$と$m!$に食い違い、$m$階微分できない）。

このようにべき関数の貼り合わせでは有限階で片側微分係数が食い違って境界点で微分できなくなるため、有限区間の外で$0$のまま$C^\infty$級（無限回微分可能）な**バンプ関数**（bump function）と**軟化子**（mollifier）を作るには、境界点で全階の微分係数が$0$となって滑らかに接続できる非解析的な部品が必要になる<!--mn:mn-23-1-->。以下ではまず、$t > 0$で$e^{-1/t}$、$t \le 0$で$0$と延長した基本切断関数$\eta(t)$が端点$t = 0$で全階の導関数$\eta^{(k)}(0) = 0$を持って$\mathbb{R}$上$C^\infty$級になることを示し、それを両端に組み合わせてコンパクト台の対称バンプ関数$\beta(t) = \eta(1 - t^2)$を構成する。

::: margin mn-23-1 | なぜ非解析関数が必要なのか | $C^\infty$級（無限回微分可能）
各点の近傍で収束する局所べき級数で表される実解析関数$f$が区間$(-1, 0)$上で恒等的に$0$なら、すべての導関数が$0$となる集合$\{x \in \mathbb{R} : \forall k \ge 0,\ f^{(k)}(x) = 0\}$は連続性より閉集合、局所べき級数展開より開集合であり、$\mathbb{R}$の連結性から$f$は$\mathbb{R}$全体で$0$になってしまいます——複素正則関数の一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）と同じ原理です。したがってコンパクト台を持つ非自明な滑らか関数は必ず**非解析的な$C^\infty$級関数**でなければなりません。直後の<!--ref:mollifiers-smoothed-primes#lem-23-1|補題 {n}.1-->[補題 23.1](#lem-23-1)<!--/ref-->では、$t > 0$の$e^{-1/t}$を$t \le 0$で$0$へ延長して$t = 0$で各階導関数がすべて$0$になる切断関数$\eta(t)$（台は$[0, \infty)$）を作り、そこから$\beta(t) = \eta(1 - t^2)$によってコンパクト台$[-1, 1]$の$C^\infty$級バンプ関数を構成します。
:::

<a id="lem-23-1"></a>
> **補題 23.1（コンパクト台$C^\infty$級バンプ関数と滑らかな台形窓の構成）**
> 関数$\eta \colon \mathbb{R} \to \mathbb{R}$を
>
> $$
> \eta(t) := \begin{cases} e^{-1/t} & (t > 0), \\ 0 & (t \le 0) \end{cases}
> $$
>
> と定める。このとき以下が成り立つ：
>
> 1. **基本切断関数$\eta$の$C^\infty$性**
>    $\eta \in C^\infty(\mathbb{R})$であり、すべての$k \in \mathbb{Z}_{\ge 0}$に対して$\eta^{(k)}(0) = 0$、および$t > 0$上で$\eta^{(k)}(t) = P_k(1/t)e^{-1/t}$と表される（ただし$P_k$は高々$2k$次の多項式）。
> 2. **対称バンプ関数$\rho$と単位元軟化子**
>    $\beta(t) := \eta(1 - t^2)$とおくと、$\beta \in C_c^\infty(\mathbb{R})$は$[-1, 1]$に台を持ち、$(-1, 1)$上で厳密に正かつ偶関数である。正規化定数$I_\beta := \int_{-1}^1 \beta(u)\,du > 0$を用いて
>
>    $$
>    \begin{aligned}
>    \rho(u) &:= \frac{\beta(u)}{I_\beta}, \\
>    \rho_\varepsilon(u) &:= \frac{1}{\varepsilon}\rho\!\left(\frac{u}{\varepsilon}\right)
>    \quad (\varepsilon > 0)
>    \end{aligned}
>    $$
>
>    とおくと、各$\rho_\varepsilon \in C_c^\infty(\mathbb{R})$は$\rho_\varepsilon \ge 0$、$\rho_\varepsilon(-u) = \rho_\varepsilon(u)$、台$\operatorname{supp}(\rho_\varepsilon) = [-\varepsilon, \varepsilon]$、および$\int_{-\infty}^\infty \rho_\varepsilon(u)\,du = 1$を満たす。
> 3. **滑らかな階段・台形窓関数**
>    $S(t) := \frac{\eta(t)}{\eta(t) + \eta(1 - t)}$（$t \in \mathbb{R}$）とおくと、$S \in C^\infty(\mathbb{R})$は$t \le 0$で$0$、$t \ge 1$で$1$、$0 < t < 1$で狭義単調増加（$S'(t) > 0$）であり、任意の$0 < a < b < c < d$に対して
>
>    $$
>    W(x) := S\!\left(\frac{x - a}{b - a}\right) S\!\left(\frac{d - x}{d - c}\right)
>    $$
>
>    は$W \in C_c^\infty((0, \infty))$かつ$0 \le W \le 1$、$\operatorname{supp}(W) \subset [a, d]$、および平頂$[b, c]$上で$W(x) = 1$を満たす。

**証明.** **(1)** まず$t < 0$上で$\eta(t) \equiv 0$ゆえ任意の$k \ge 0$で$\eta^{(k)}(t) = 0$である。$t > 0$上での$\eta^{(k)}(t) = P_k(1/t)e^{-1/t}$（$\deg P_k \le 2k$）を$k \ge 0$に関する帰納法で示す。$k = 0$では$P_0(z) \equiv 1$で成り立つ。$k$で成り立つと仮定して微分すると、

$$
\begin{aligned}
\eta^{(k + 1)}(t)
&= \left(-t^{-2} P_k'\!\left(\frac{1}{t}\right) + t^{-2} P_k\!\left(\frac{1}{t}\right)\right) e^{-1/t} \\
&= P_{k+1}\!\left(\frac{1}{t}\right) e^{-1/t}
\end{aligned}
$$

ただし$P_{k+1}(z) := z^2(P_k(z) - P_k'(z))$は多項式で$\deg P_{k+1} \le 2 + 2k = 2(k + 1)$を満たす。

次に$t = 0$における各階導関数の連続性と値$\eta^{(k)}(0) = 0$を帰納法で示す。任意の整数$m \ge 0$に対して、指数関数のべき級数$e^{y} > \frac{y^{m+1}}{(m+1)!}$（$y > 0$）へ$y = 1/t > 0$を代入すれば、$0 < t^{-m}e^{-1/t} < (m + 1)!\,t \xrightarrow{t \to 0+} 0$であるから、任意の多項式$P$について$\lim_{t \to 0+} P(1/t)e^{-1/t} = 0$が成り立つ。$k = 0$のとき$\lim_{t\to 0+}\eta(t) = 0 = \eta(0) = \lim_{t\to 0-}\eta(t)$ゆえ$\eta$は$\mathbb{R}$上連続。ある$k \ge 0$で$\eta^{(k)}$が$\mathbb{R}$上存在して連続かつ$\eta^{(k)}(0) = 0$と仮定すると、$h < 0$での差分商は$\frac{\eta^{(k)}(h) - 0}{h} = 0$、また$h > 0$での差分商は

$$
\frac{\eta^{(k)}(h) - 0}{h}
= \frac{1}{h} P_k\!\left(\frac{1}{h}\right) e^{-1/h} \xrightarrow{h \to 0+} 0
$$

となるため、$\eta^{(k+1)}(0)$が存在して$0$に等しく、さらに$\lim_{t \to 0+}\eta^{(k+1)}(t) = \lim_{t\to 0+} P_{k+1}(1/t)e^{-1/t} = 0 = \lim_{t\to 0-}\eta^{(k+1)}(t)$より$\eta^{(k+1)}$も$\mathbb{R}$上連続である。よって$\eta \in C^\infty(\mathbb{R})$が完全に証明された。

**(2)** 多項式$1 - t^2$と$\eta \in C^\infty(\mathbb{R})$の合成$\beta(t) = \eta(1 - t^2)$は連鎖律より$C^\infty(\mathbb{R})$に属し、$\beta(-t) = \beta(t)$かつ$\beta(t) > 0 \iff 1 - t^2 > 0 \iff t \in (-1, 1)$ゆえ、台$\operatorname{supp}(\beta) := \overline{\{t \in \mathbb{R} : \beta(t) \ne 0\}} = [-1, 1]$を持つコンパクト台$C^\infty$級関数である。とくに$I_\beta = \int_{-1}^1 \beta(u)\,du > 0$であり、$\rho_\varepsilon(u) = \frac{1}{\varepsilon}\rho(u/\varepsilon)$は変数変換$v = u/\varepsilon$により$\int_{-\infty}^\infty \rho_\varepsilon(u)\,du = \int_{-1}^1 \rho(v)\,dv = 1$および$\operatorname{supp}(\rho_\varepsilon) = [-\varepsilon, \varepsilon]$を満たす。

**(3)** すべての$t \in \mathbb{R}$に対して$t > 0$か$1 - t > 0$の少なくとも一方が成り立ち、かつ$\eta \ge 0$であるから、分母$\eta(t) + \eta(1 - t)$は$\mathbb{R}$全体で厳密に正である。したがって商$S(t) = \frac{\eta(t)}{\eta(t) + \eta(1 - t)}$は$C^\infty(\mathbb{R})$に属する。$t \le 0$で$\eta(t) = 0$より$S(t) = 0$、$t \ge 1$で$\eta(1 - t) = 0$より$S(t) = 1$、また$0 < t < 1$では$\eta'(t) > 0,\ \eta'(1 - t) > 0$ゆえ

$$
S'(t)
= \frac{\eta'(t)\eta(1 - t) + \eta(t)\eta'(1 - t)}{\bigl(\eta(t) + \eta(1 - t)\bigr)^2}
> 0
$$

となって狭義単調増加である。よって$W(x)$は2つの$C^\infty$級非負関数の積として$C^\infty(\mathbb{R})$に属し、$x \le a$または$x \ge d$で$W(x) = 0$（ゆえに$\operatorname{supp}(W) \subset [a, d] \subset (0, \infty)$）、$b \le x \le c$で両因子とも$1$ゆえ$W(x) = 1$となる。$\blacksquare$

---

<a id="sec-23-2"></a>
## §23.2 乗法的畳み込みによる階段関数の平滑化と中点収束

::: prereq
### チェビシェフ関数$\psi(x)$ | <!--ref:prime-map#def-3-1|第{n}章 §{n}.1 定義 {n}.1-->[第3章 §3.1 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->
素数冪の対数重みによる右連続な階段関数$\psi(x) = \sum_{n \le x}\Lambda(n)$。
### 区分的連続関数と広義リーマン積分 | <!--ref:improper-integrals-fubini#def-18-1|第{n}章 §{n}.1 定義 {n}.1-->[第18章 §18.1 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref-->
局所区分的連続関数族$\mathrm{PC}_{\mathrm{loc}}((0, \infty))$とそのリーマン積分可能性。
### 対称バンプ関数と単位元軟化子 | <!--ref:mollifiers-smoothed-primes#lem-23-1|§{n}.1 補題 {n}.1-->[§23.1 補題 23.1](#lem-23-1)<!--/ref-->
台$[-\varepsilon, \varepsilon]$を持つ非負偶関数$\rho_\varepsilon \in C_c^\infty(\mathbb{R})$（$\int_{-\varepsilon}^\varepsilon \rho_\varepsilon(u)\,du = 1$）。
:::

いま得た対称軟化子$\rho_\varepsilon$を使って、今度はチェビシェフ関数$\psi(x)$や一般の区分的連続関数$F \colon (0, \infty) \to \mathbb{C}$を「対数スケール$u = \log x$で畳み込んで」滑らかに撫でてみよう。具体的には、**乗法的畳み込み**（multiplicative convolution）

$$
\begin{aligned}
(F *_\times \widetilde{K}_\varepsilon)(x)
&:= \int_{-\infty}^{\infty} F(x e^{-u})\,\rho_\varepsilon(u)\,du \\
&= \int_0^\infty F\!\left(\frac{x}{y}\right) \rho_\varepsilon(\log y)\,\frac{dy}{y}
\end{aligned}
$$

を定義する（<!--ref:mollifiers-smoothed-primes#lem-23-1|補題 {n}.1-->[補題 23.1](#lem-23-1)<!--/ref-->の対称軟化子$\rho_\varepsilon$を対数変数へ載せた核$\widetilde{K}_\varepsilon(y) := \rho_\varepsilon(\log y)$であり、$y \in [e^{-\varepsilon}, e^\varepsilon]$以外に台を持たない）。驚くべきことに、$F$がどれほどギザギザな階段関数であっても、この乗法的軟化子を施した瞬間に$F *_\times \widetilde{K}_\varepsilon$は無限回微分可能になり、しかも**跳びの点では自動的に中点規約$\frac{1}{2}(F(x_0+) + F(x_0-))$へ収束する**。

<a id="thm-23-1"></a>
> **定理 23.1（乗法的対称軟化子の滑らかさ・一様収束と中点収束）**
> 関数$F \colon (0, \infty) \to \mathbb{C}$が任意の有界閉区間$[a, b] \subset (0, \infty)$上で区分的連続（$F \in \mathrm{PC}_{\mathrm{loc}}((0, \infty))$）であるとする。<!--ref:mollifiers-smoothed-primes#lem-23-1|補題 {n}.1-->[補題 23.1](#lem-23-1)<!--/ref--> (2) の対称軟化子$\rho_\varepsilon$（$\varepsilon > 0$）を用いて、すべての$x > 0$に対して
>
> $$
> \begin{aligned}
> F_\varepsilon(x)
> &:= \int_{-\infty}^{\infty} F(x e^{-u})\,\rho_\varepsilon(u)\,du \\
> &= \int_{-\varepsilon}^{\varepsilon} F(x e^{-u})\,\rho_\varepsilon(u)\,du
> \end{aligned}
> $$
>
> と定める。このとき以下が成り立つ：
>
> 1. **無限回微分可能性（滑らかさ）**
>    任意の$\varepsilon > 0$に対して$F_\varepsilon \in C^\infty((0, \infty))$であり、任意の$k \in \mathbb{Z}_{\ge 0}$について
>
>    $$
>    \begin{aligned}
>    \left(x\frac{d}{dx}\right)^k F_\varepsilon(x)
>    &= \int_{-\varepsilon}^{\varepsilon} F(x e^{-u})\,\rho_\varepsilon^{(k)}(u)\,du \\
>    &= \int_0^\infty F(t)\,\left(\frac{d}{du}\right)^k\!\left.\rho_\varepsilon(u)\right\rvert_{u = \log(x/t)}\,\frac{dt}{t}
>    \end{aligned}
>    $$
>
>    が成り立つ。とくに$0 < x < 2$で$F(x) = 0$（たとえば$F = \psi$）ならば、$0 < x < 2 e^{-\varepsilon}$で$F_\varepsilon(x) = 0$である。
> 2. **連続区間上の一様収束**
>    $F$が開区間$I \subset (0, \infty)$上で連続ならば、任意の有界閉区間$[a, b] \subset I$上で$\varepsilon \to 0+$のとき
>
>    $$
>    \sup_{x \in [a, b]} \bigl\lvert F_\varepsilon(x) - F(x)\bigr\rvert
>    \xrightarrow{\varepsilon \to 0+} 0
>    $$
>
>    と一様収束する。
> 3. **跳びの点における中点収束**
>    任意の点$x_0 \in (0, \infty)$において、片側極限$F(x_0+) := \lim_{x \to x_0+} F(x)$と$F(x_0-) := \lim_{x \to x_0-} F(x)$が存在するため（$F \in \mathrm{PC}_{\mathrm{loc}}((0, \infty))$より保証される）、$\varepsilon \to 0+$のとき必ず中点値へ収束する：
>
>    $$
>    \lim_{\varepsilon \to 0+} F_\varepsilon(x_0)
>    = \frac{F(x_0+) + F(x_0-)}{2}.
>    $$

**証明.** **(1)** 変数変換$v = \log x - u$（すなわち$t = x e^{-u} = e^v,\ u = \log x - v,\ du = -dv$。積分区間の上下が反転して符号が相殺する）を行うと、

$$
\begin{aligned}
F_\varepsilon(x)
&= \int_{-\infty}^{\infty} F(e^v)\,\rho_\varepsilon(\log x - v)\,dv \\
&= \int_{\log x - \varepsilon}^{\log x + \varepsilon} F(e^v)\,\rho_\varepsilon(\log x - v)\,dv.
\end{aligned}
$$

まず任意のコンパクト区間$[a, b] \subset (0, \infty)$を固定すると、$x \in [a, b]$に対して$\log x - v \in [-\varepsilon, \varepsilon]$の外では$\rho_\varepsilon(\log x - v) \equiv 0$となるため、積分範囲は固定された有界閉区間$J := [\log a - \varepsilon, \log b + \varepsilon]$に完全に収まる。$v \in J$上で$v \mapsto F(e^v)$は区分的連続ゆえ有界（$M := \sup_{v \in J}\lvert F(e^v)\rvert < \infty$）である<!--mn:mn-23-2-->。

::: margin mn-23-2 | 一様テイラー余項の威力 | 積分範囲は固定された有界閉区間$J := [\log a - \varepsilon, \log b + \varepsilon]$に完全に収まる
ここでは区間$J$が有限閉区間であり、かつ軟化子$\rho_\varepsilon$の2階導関数が有界（$\sup\lvert\rho_\varepsilon''\rvert < \infty$）であるため、広義積分でもルベーグ優収束定理も使わずに、初等的な不等式だけで差分商の極限と積分の交換が一撃で正当化されます。
:::

ここで$G_\varepsilon(w) := F_\varepsilon(e^w) = \int_{-\infty}^\infty F(e^v)\rho_\varepsilon(w - v)\,dv$（$w \in \mathbb{R}$）とおくと、$w \in (\log a, \log b)$では$G_\varepsilon(w) = \int_J F(e^v)\rho_\varepsilon(w - v)\,dv$と表せる。任意の$w_0 \in (\log a, \log b)$と$w_0 + h \in (\log a, \log b)$（$h \ne 0$）に対する差分商を考えると、$\rho_\varepsilon \in C_c^\infty(\mathbb{R})$より平均値の定理から

$$
\begin{aligned}
&\left\lvert \frac{\rho_\varepsilon(w_0 + h - v) - \rho_\varepsilon(w_0 - v)}{h} - \rho_\varepsilon'(w_0 - v)\right\rvert \\
&\quad \le \lvert h\rvert \cdot \sup_{y \in \mathbb{R}} \lvert \rho_\varepsilon''(y)\rvert
\end{aligned}
$$

が$v \in J$に関して一様に成り立つ。したがって

$$
\begin{aligned}
&\left\lvert \frac{G_\varepsilon(w_0 + h) - G_\varepsilon(w_0)}{h} - \int_J F(e^v)\rho_\varepsilon'(w_0 - v)\,dv\right\rvert \\
&\quad \le M \lvert J\rvert \sup_{y\in\mathbb{R}}\lvert\rho_\varepsilon''(y)\rvert \cdot \lvert h\rvert \\
&\quad \xrightarrow{h \to 0} 0
\end{aligned}
$$

となり、$G_\varepsilon'(w) = \int_J F(e^v)\rho_\varepsilon'(w - v)\,dv = \int_{w - \varepsilon}^{w + \varepsilon} F(e^v)\rho_\varepsilon'(w - v)\,dv$がすべての$w \in (\log a, \log b)$で成立する。まったく同じ議論を$\rho_\varepsilon', \rho_\varepsilon'', \dots$に帰納的に繰り返せば、固定した区間$(\log a, \log b)$上で$G_\varepsilon \in C^\infty((\log a, \log b))$かつすべての$k \in \mathbb{Z}_{\ge 0}$で$G_\varepsilon^{(k)}(w) = \int_J F(e^v)\rho_\varepsilon^{(k)}(w - v)\,dv = \int_{w - \varepsilon}^{w + \varepsilon} F(e^v)\rho_\varepsilon^{(k)}(w - v)\,dv$が成り立つ。$[a, b] \subset (0, \infty)$は任意ゆえ、$G_\varepsilon \in C^\infty(\mathbb{R})$かつ$G_\varepsilon^{(k)}(w) = \int_{w - \varepsilon}^{w + \varepsilon} F(e^v)\rho_\varepsilon^{(k)}(w - v)\,dv$がすべての$w \in \mathbb{R}$で成立する。$w = \log x$に関する微分は$\frac{d}{dw} = x\frac{d}{dx}$であるから、$F_\varepsilon(x) = G_\varepsilon(\log x) \in C^\infty((0, \infty))$かつ

$$
\left(x\frac{d}{dx}\right)^k F_\varepsilon(x)
= \int_{-\varepsilon}^{\varepsilon} F(x e^{-u})\,\rho_\varepsilon^{(k)}(u)\,du
$$

を得る（$u = \log x - v$へ戻し、$t = e^v$で書き直せば第2の等式にもなる）。さらに$0 < x < 2 e^{-\varepsilon}$かつ$u \in [-\varepsilon, \varepsilon]$のとき$0 < x e^{-u} < 2 e^{-\varepsilon} e^{\varepsilon} = 2$ゆえ、$0 < t < 2$で$F(t) = 0$なら$0 < x < 2 e^{-\varepsilon}$で$F_\varepsilon(x) = 0$である。

**(2)** $[a, b] \subset I$を固定する。$I$は開区間なので$\delta_0 > 0$を十分小さく選べば、閉区間$K := [a e^{-\delta_0}, b e^{\delta_0}] \subset I$とできる。$F$はコンパクト区間$K$上で連続ゆえ一様連続である。よって任意の$\eta > 0$に対し、まずある$\gamma > 0$が存在して、$t_1, t_2 \in K$が$\lvert t_1 - t_2\rvert < \gamma$を満たせば$\lvert F(t_1) - F(t_2)\rvert < \eta$となる。次に$\delta \in (0, \delta_0]$を$b(e^\delta - 1) < \gamma$となるように選ぶ。任意の$x \in [a, b]$と$\lvert u\rvert \le \delta$に対して$x,\, x e^{-u} \in K$かつ$\lvert x e^{-u} - x\rvert \le b\max(e^\delta - 1,\, 1 - e^{-\delta}) = b(e^\delta - 1) < \gamma$が成り立つため、$\lvert F(x e^{-u}) - F(x)\rvert < \eta$がすべての$x \in [a, b]$と$\lvert u\rvert \le \delta$で成り立つ。このとき$0 < \varepsilon \le \delta$に対し、$\rho_\varepsilon \ge 0$かつ$\int_{-\varepsilon}^\varepsilon \rho_\varepsilon(u)\,du = 1$を用いれば、すべての$x \in [a, b]$で

$$
\begin{aligned}
\bigl\lvert F_\varepsilon(x) - F(x)\bigr\rvert
&= \left\lvert \int_{-\varepsilon}^{\varepsilon} \bigl(F(x e^{-u}) - F(x)\bigr)\rho_\varepsilon(u)\,du\right\rvert \\
&\le \int_{-\varepsilon}^{\varepsilon} \eta\,\rho_\varepsilon(u)\,du \\
&= \eta
\end{aligned}
$$

となり、一様収束が示された。

**(3)** 点$x_0 > 0$を固定し、$A := \frac{1}{2}(F(x_0+) + F(x_0-))$とおく。軟化子$\rho_\varepsilon$は偶関数（$\rho_\varepsilon(-u) = \rho_\varepsilon(u)$）かつ非負で$\int_{-\varepsilon}^\varepsilon \rho_\varepsilon(u)\,du = 1$であるから、片側積分はちょうど半分ずつ

$$
\int_{-\varepsilon}^{0} \rho_\varepsilon(u)\,du
= \int_{0}^{\varepsilon} \rho_\varepsilon(u)\,du
= \frac{1}{2}
$$

になる！ したがって$u \in (0, \varepsilon]$の区間で$x_0 e^{-u} < x_0$（左極限側$F(x_0-)$）、$u \in [-\varepsilon, 0)$の区間で$x_0 e^{-u} > x_0$（右極限側$F(x_0+)$）となることに注目し、積分を$0$の前後で2つに分けて$u \mapsto -u$と折り返せば、

$$
\begin{aligned}
F_\varepsilon(x_0) - A
&= \int_{0}^{\varepsilon} \bigl(F(x_0 e^{-u}) - F(x_0-)\bigr)\rho_\varepsilon(u)\,du \\
&\quad + \int_{0}^{\varepsilon} \bigl(F(x_0 e^{u}) - F(x_0+)\bigr)\rho_\varepsilon(u)\,du
\end{aligned}
$$

と表せる（高々$1$点$u = 0$の値は積分値に影響しない）。$F(x_0\pm)$の存在より、任意の$\eta > 0$に対して$\delta > 0$を十分小さくとれば、$0 < u \le \delta$のとき$\lvert F(x_0 e^{-u}) - F(x_0-)\rvert < \eta$かつ$\lvert F(x_0 e^{u}) - F(x_0+)\rvert < \eta$が成り立つ。よって$0 < \varepsilon \le \delta$に対して

$$
\begin{aligned}
\bigl\lvert F_\varepsilon(x_0) - A\bigr\rvert
&\le \eta\int_0^\varepsilon \rho_\varepsilon(u)\,du + \eta\int_0^\varepsilon \rho_\varepsilon(u)\,du \\
&= \frac{\eta}{2} + \frac{\eta}{2}
= \eta
\end{aligned}
$$

となるため、$\lim_{\varepsilon \to 0+} F_\varepsilon(x_0) = \frac{1}{2}(F(x_0+) + F(x_0-))$が証明された。$\blacksquare$

<!--ref:mollifiers-smoothed-primes#thm-23-1|定理 {n}.1-->[定理 23.1](#thm-23-1)<!--/ref--> (3) は、素数分布で標準的に用いる**中点正規化**

$$
\psi_0(x) := \frac{\psi(x+) + \psi(x-)}{2} = \sum'_{n \le x} \Lambda(n)
$$

が単なる記号の約束ではなく、**対称な滑らか極限として解析的に必然の選択である**ことを物語っている（ここで$\sum'_{n \le x}$は$x \in \mathbb{N}$のときだけ$n = x$の項に$\frac{1}{2}$を掛ける和を表す）。実際、これは加法側で扱った<!--ch:fourier-->[第20章](./ch20-fourier-transform-and-inversion.md)<!--/ch-->のガウス近似単位元（<!--ref:fourier#lem-20-1|補題 {n}.1-->[補題 20.1](./ch20-fourier-transform-and-inversion.md#lem-20-1)<!--/ref--> (3)）や、<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->のディリクレ＝ジョルダンの定理（<!--ref:poisson-theta#thm-21-1|定理 {n}.1-->[定理 21.1](./ch21-fourier-series-poisson-and-theta.md#thm-21-1)<!--/ref--> (1)）における中点収束とちょうど乗法側で対をなす事実である。

章頭で挙げた$x = 8 = 2^3$の例で具体的に検算してみよう。積分の窓$[8 e^{-\varepsilon},\, 8 e^{\varepsilon}]$が隣の素数冪である$7$と$9 = 3^2$を含まない幅——すなわち$8 e^{-\varepsilon} > 7$かつ$8 e^{\varepsilon} < 9$ゆえ$0 < \varepsilon < \log(9/8) \approx 0.1178$、たとえば$\varepsilon = 0.05$や$\varepsilon = 0.01$——になると、$u \in (0, \varepsilon]$では$8 e^{-u} \in [8 e^{-\varepsilon}, 8) \subset (7, 8)$より$\psi(8 e^{-u}) = \log 420$、$u \in [-\varepsilon, 0)$では$8 e^{-u} \in (8, 8 e^{\varepsilon}] \subset (8, 9)$より$\psi(8 e^{-u}) = \log 840 = \log 420 + \log 2$とそれぞれ定数になる。したがって$\int_{-\varepsilon}^0 \rho_\varepsilon(u)\,du = \int_0^\varepsilon \rho_\varepsilon(u)\,du = \frac{1}{2}$より、有限の$\varepsilon$のままですでに

$$
\psi_\varepsilon(8)
= \frac{1}{2}\log 420 + \frac{1}{2}\log 840
= \log 420 + \frac{1}{2}\log 2
= \psi_0(8) \approx 6.3868
$$

が厳密に成り立つ。これに対して幅が広い$\varepsilon = 0.15$では窓が約$[6.886,\, 9.295]$に広がって$7$や$9$の跳びが混入するため、$\psi_{0.15}(8)$は$\psi_0(8)$からわずかにずれる（この違いは§23.4の対話型図解23.1で直接確かめられる）。

---

<a id="sec-23-3"></a>
## §23.3 平滑化素数和と絶対収束ペロン表示

::: prereq
### 無限級数と広義リーマン積分の項別積分交換 | <!--ref:improper-integrals-fubini#cor-18-1|第{n}章 §{n}.3 系 {n}.1-->[第18章 §18.3 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->
重み$a_n$と関数$K(n, t)$に対する和と広義積分の順序交換。
### $\operatorname{Re}(s) > 1$における$\zeta'/\zeta$のディリクレ級数 | <!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
$\operatorname{Re}(s) > 1$上の絶対収束表示$-\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}$。
### メリン変換と反転公式 | <!--ref:mellin#thm-22-1|第{n}章 §{n}.2 定理 {n}.1-->[第22章 §22.2 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref-->
基本帯領域での正則性とメリン反転公式$w(y) = \frac{1}{2\pi i}\int_{(c)} \widetilde{w}(s)y^{-s}\,ds$。
### 乗法的対称軟化子による平滑化 | <!--ref:mollifiers-smoothed-primes#thm-23-1|§{n}.2 定理 {n}.1-->[§23.2 定理 23.1](#thm-23-1)<!--/ref-->
平滑化チェビシェフ関数$\psi_\varepsilon(x) = (\psi *_\times \widetilde{K}_\varepsilon)(x)$の定義と性質。
:::

いよいよ本章のクライマックスである。滑らかなコンパクト台関数$w \in C_c^\infty((0, \infty))$を用意したとき、なぜそのメリン変換$\widetilde{w}(s)$が全複素平面の整関数になり、縦軸方向にどれほど速く減衰するのか、そしてなぜそのおかげで「平滑化素数和」が一点の収束問題も起こさずに絶対収束ペロン積分として書き表されるのかを証明しよう。

実は鍵となるのは、対数スケールでの微分作用素

$$
\theta_x := x\frac{d}{dx}
$$

（**オイラー作用素**または対数微分作用素と呼ばれる）に関する**部分積分公式**である！ なぜ通常の$\frac{d}{dx}$ではなく$x\frac{d}{dx}$を使うのか？ それは$w(x)x^{s-1}\,dx = w(x)x^s\,\frac{dx}{x}$の核$x^s$が$\frac{d}{dx}$の固有関数ではなく$x\frac{d}{dx}(x^s) = s\,x^s$という**固有値$s$を持つ固有関数**だからにほかならない。

<a id="thm-23-2"></a>
> **定理 23.2（コンパクト台滑らか窓のメリン急減衰と平滑化素数和の絶対収束ペロン表示）**
> 窓関数$w \in C_c^\infty((0, \infty))$が区間$[a, b] \subset (0, \infty)$（$0 < a < b < \infty$）内に台を持つとする。
>
> 1. **整関数性と任意のべきより速い鉛直急減衰**
>    $\widetilde{w}(s) = \int_0^\infty w(x)x^{s - 1}\,dx$は全平面$\mathbb{C}$上の**整関数**である。また$\theta_x := x\frac{d}{dx}$とおくとき、任意の$N \in \mathbb{Z}_{\ge 0}$とすべての$s \in \mathbb{C}$に対して部分積分恒等式
>
>    $$
>    \begin{aligned}
>    s^N \widetilde{w}(s)
>    &= (-1)^N \widetilde{(\theta_x^N w)}(s) \\
>    &= (-1)^N \int_a^b (\theta_x^N w)(x)\,x^{s - 1}\,dx
>    \end{aligned}
>    $$
>
>    が成り立つ。したがって任意の有界閉帯領域$c_1 \le \operatorname{Re}(s) \le c_2$と任意の$N \in \mathbb{Z}_{\ge 0}$に対して、$w, N, c_1, c_2$のみに依存する定数$C_{w, N, c_1, c_2} > 0$が存在し、すべての$s = \sigma + it$（$c_1 \le \sigma \le c_2$）に対して
>
>    $$
>    \bigl\lvert \widetilde{w}(\sigma + it)\bigr\rvert
>    \le \frac{C_{w, N, c_1, c_2}}{(1 + \lvert t\rvert)^N}
>    $$
>
>    （すなわち$\widetilde{w}(\sigma + it) \ll_{w, N, c_1, c_2} (1 + \lvert t\rvert)^{-N}$）が成り立つ。
> 2. **一般ディリクレ級数に対する平滑化ペロン表示**
>    数列$(a_n)_{n \ge 1}$のディリクレ級数$F(s) := \sum_{n=1}^\infty a_n n^{-s}$がある実数$\sigma_a$に対して$\operatorname{Re}(s) > \sigma_a$で絶対収束すると仮定する。このとき任意の$c > \sigma_a$と任意の$x > 0$に対して、次の**平滑化ペロン表示**が絶対収束積分として成り立つ：
>
>    $$
>    \sum_{n = 1}^{\infty} a_n\,w\!\left(\frac{n}{x}\right)
>    = \frac{1}{2\pi i}\int_{(c)} F(s)\,\widetilde{w}(s)\,x^s\,ds
>    $$
>
>    （左辺は$n \in [a x, b x]$に含まれる有限和であり、右辺の積分は$\int_{-\infty}^\infty \lvert F(c + it)\widetilde{w}(c + it)x^c\rvert\,dt < \infty$として絶対収束する）。
> 3. **平滑化素数冪和の絶対収束表示**
>    とくに$a_n = \Lambda(n)$（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->より$\sigma_a = 1$）にとれば、任意の$c > 1$と任意の$x > 0$に対して
>
>    $$
>    \sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
>    = \frac{1}{2\pi i}\int_{(c)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)\,x^s\,ds
>    $$
>
>    が成り立つ。また<!--ref:mollifiers-smoothed-primes#thm-23-1|定理 {n}.1-->[定理 23.1](#thm-23-1)<!--/ref-->の軟化子による平滑化チェビシェフ関数$\psi_\varepsilon(x) := (\psi *_\times \widetilde{K}_\varepsilon)(x)$（ただし$x > 0,\ \varepsilon > 0$）に対しても、同じ線積分公式が重み$w_\varepsilon(y) := \int_{-\varepsilon}^\varepsilon \mathbf{1}_{(0, 1]}(y e^u)\rho_\varepsilon(u)\,du = \int_{-\infty}^{-\log y}\rho_\varepsilon(u)\,du$を用いて成り立つ（ただし$\operatorname{Re}(s) > 0$で$\widetilde{w_\varepsilon}(s) = \frac{1}{s}\int_{-\varepsilon}^\varepsilon \rho_\varepsilon(u)e^{su}\,du$が成り立ち、任意の$0 < c_1 \le \sigma \le c_2$と$N \in \mathbb{Z}_{\ge 0}$に対し$\lvert\widetilde{w_\varepsilon}(\sigma + it)\rvert \ll_{\varepsilon, N, c_1, c_2} (1 + \lvert t\rvert)^{-N}$と急減衰する）。

**証明.** **(1)** $\operatorname{supp}(w) \subset [a, b] \subset (0, \infty)$であるから、すべての$c \in \mathbb{R}$に対して$\int_0^\infty \lvert w(x)\rvert x^{c-1}\,dx = \int_a^b \lvert w(x)\rvert x^{c-1}\,dx < \infty$が成り立ち、基本帯領域は$(-\infty, +\infty)$、すなわち$\mathbb{C}$全体となる。よって<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (1) より$\widetilde{w}(s)$は整関数である。

次に任意の$N \in \mathbb{Z}_{\ge 0}$について部分積分公式$s^N \widetilde{w}(s) = (-1)^N \widetilde{(\theta_x^N w)}(s)$を帰納法で示す。$N = 0$では両辺$\widetilde{w}(s)$で自明。$N = 1$のとき、$w$はコンパクト台$[a, b]$上で$C^\infty$級ゆえ$[a/2, 2b]$上で有界区間端$a/2, 2b$において$w(a/2) = w(2b) = 0$である。任意の$s \in \mathbb{C}$に対して部分積分を行えば、

$$
\begin{aligned}
s\,\widetilde{w}(s)
&= \int_{a/2}^{2b} w(x)\,\frac{d}{dx}\bigl(x^s\bigr)\,dx \\
&= \Bigl[w(x)x^s\Bigr]_{a/2}^{2b} - \int_{a/2}^{2b} w'(x)\,x^s\,dx \\
&= -\int_{a}^{b} \bigl(x w'(x)\bigr)\,x^{s - 1}\,dx \\
&= -\widetilde{(\theta_x w)}(s)
\end{aligned}
$$

が成り立つ。$w \in C_c^\infty((0, \infty))$のとき$\theta_x w = x w'$も同じ区間$[a, b]$内に台を持つ$C_c^\infty((0, \infty))$の元であるから、$N$に関する帰納法によりすべての$N \in \mathbb{Z}_{\ge 0}$で同じ部分積分恒等式が成り立つ。

これより$c_1 \le \sigma \le c_2$の範囲の任意の$s = \sigma + it$に対して、$x \in [a, b]$で単調性から$x^{\sigma - 1} \le \max(x^{c_1 - 1},\, x^{c_2 - 1}) \le \max\bigl(a^{c_1 - 1},\, a^{c_2 - 1},\, b^{c_1 - 1},\, b^{c_2 - 1}\bigr) =: M_{a, b, c_1, c_2}$が成り立つから、

$$
\begin{aligned}
\lvert s\rvert^N \lvert\widetilde{w}(\sigma + it)\rvert
&\le \int_a^b \bigl\lvert(\theta_x^N w)(x)\bigr\rvert x^{\sigma - 1}\,dx \\
&\le M_{a,b,c_1,c_2}\int_a^b \bigl\lvert(\theta_x^N w)(x)\bigr\rvert\,dx \\
&=: A_N < \infty.
\end{aligned}
$$

まず$N = 0$により$\lvert\widetilde{w}(\sigma + it)\rvert \le A_0$が$\lvert t\rvert \le 1$上で成り立ち、$\lvert t\rvert \ge 1$では$1 + \lvert t\rvert \le 2\lvert t\rvert \le 2\lvert s\rvert$ゆえ$\lvert\widetilde{w}(\sigma + it)\rvert \le A_N \lvert s\rvert^{-N} \le 2^N A_N (1 + \lvert t\rvert)^{-N}$を得る。したがって定数$C_{w, N, c_1, c_2} := \max\bigl(1,\, 2^N A_0,\, 2^N A_N\bigr) > 0$をとれば（$w \equiv 0$の場合も正定数となる）、すべての$\sigma \in [c_1, c_2]$と$t \in \mathbb{R}$で$\lvert\widetilde{w}(\sigma + it)\rvert \le C_{w, N, c_1, c_2}(1 + \lvert t\rvert)^{-N}$が成り立つ。

**(2)** $c > \sigma_a$を固定する。まず各$n \in \mathbb{N}$について$G_c(u) = w(e^u)e^{cu} \in C_c^\infty(\mathbb{R})$であり、かつ(1)の$N = 2$より$\int_{-\infty}^\infty \lvert\widetilde{w}(c + it)\rvert\,dt < \infty$であるため、<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (2)（メリン反転公式）を$y = n/x$で適用すると

$$
\begin{aligned}
w\!\left(\frac{n}{x}\right)
&= \frac{1}{2\pi i}\int_{(c)} \widetilde{w}(s)\left(\frac{n}{x}\right)^{-s}\,ds \\
&= \frac{1}{2\pi}\int_{-\infty}^{\infty} \widetilde{w}(c + it)\,\frac{x^{c + it}}{n^{c + it}}\,dt
\end{aligned}
$$

が成り立つ。一方、$c > \sigma_a$の仮定より$\sum_{n = 1}^\infty \lvert a_n\rvert n^{-c} < \infty$、さらに(1)の$N = 2$より$\int_{-\infty}^\infty \lvert\widetilde{w}(c + it)\rvert\,dt < \infty$ゆえ、級数・積分の全絶対値は

$$
\begin{aligned}
&\sum_{n = 1}^{\infty} \frac{1}{2\pi}\int_{-\infty}^{\infty} \left\lvert a_n\,\widetilde{w}(c + it)\,\frac{x^{c + it}}{n^{c + it}}\right\rvert\,dt \\
&\quad = \left(\sum_{n = 1}^{\infty} \frac{\lvert a_n\rvert}{n^c}\right)\left(\frac{x^c}{2\pi}\int_{-\infty}^{\infty} \lvert\widetilde{w}(c + it)\rvert\,dt\right) \\
&\quad < \infty
\end{aligned}
$$

となる。また各項$u_n(t) := \frac{1}{2\pi} a_n \widetilde{w}(c + it) x^{c+it} n^{-c-it}$は$\mathbb{R}$上連続であり、$\sup_{t\in\mathbb{R}}\lvert\widetilde{w}(c+it)\rvert =: M_w < \infty$ゆえ任意の有界閉区間$[-R, R] \subset \mathbb{R}$上で$\sum_{n=1}^\infty \sup_{t\in[-R, R]}\lvert u_n(t)\rvert \le \frac{M_w x^c}{2\pi}\sum_{n=1}^\infty \frac{\lvert a_n\rvert}{n^c} < \infty$が成り立つ（ワイエルシュトラスのM判定法より各コンパクト区間上で一様収束し、和関数も連続である）。よって級数と広義リーマン積分の項別積分交換定理（<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->）の2条件がともに満たされ、

$$
\begin{aligned}
\sum_{n = 1}^{\infty} a_n\,w\!\left(\frac{n}{x}\right)
&= \frac{1}{2\pi}\int_{-\infty}^{\infty} \left(\sum_{n = 1}^{\infty} \frac{a_n}{n^{c + it}}\right)\widetilde{w}(c + it)\,x^{c + it}\,dt \\
&= \frac{1}{2\pi i}\int_{(c)} F(s)\,\widetilde{w}(s)\,x^s\,ds
\end{aligned}
$$

が得られる。なお$c > \sigma_a$上で$\lvert F(c + it)\rvert \le \sum_{n=1}^\infty \lvert a_n\rvert n^{-c}$と一様有界なので、右辺の積分も絶対収束する<!--mn:mn-23-3-->。

::: margin mn-23-3 | 項別積分交換の完全正当化 | 右辺の積分も絶対収束する
通常のディリクレ級数の教科書では「絶対収束するので和と積分を交換する」と一行で済ませがちですが、本書では<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->で広義リーマン積分に対する優収束・項別交換定理を基礎から完全証明してあるため、この和と積分の交換にも一点の論理的ギャップがありません。
:::

**(3)** 第1の等式は<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->により$a_n = \Lambda(n)$のディリクレ級数$-\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^\infty \Lambda(n)n^{-s}$が$\operatorname{Re}(s) > 1$で絶対収束することから、(2)の特別な場合（$\sigma_a = 1$）として得られる。

後半の平滑化チェビシェフ関数$\psi_\varepsilon(x) = (\psi *_\times \widetilde{K}_\varepsilon)(x)$について確認しよう。まず定義式と$F = \psi$（$y > 0$で$\psi(y) = \sum_{n \le y}\Lambda(n)$）を代入すると、有限和ゆえ和と積分を交換して

$$
\begin{aligned}
\psi_\varepsilon(x)
&= \int_{-\varepsilon}^{\varepsilon} \left(\sum_{n \le x e^{-u}} \Lambda(n)\right)\rho_\varepsilon(u)\,du \\
&= \sum_{n = 2}^{\infty} \Lambda(n) \int_{-\varepsilon}^{\varepsilon} \mathbf{1}_{(0, 1]}\!\left(\frac{n}{x} e^u\right)\rho_\varepsilon(u)\,du \\
&= \sum_{n = 2}^{\infty} \Lambda(n)\,w_\varepsilon\!\left(\frac{n}{x}\right)
\end{aligned}
$$

と書き表せる（ここで$w_\varepsilon(y) := \int_{-\varepsilon}^\varepsilon \mathbf{1}_{(0, 1]}(y e^u)\rho_\varepsilon(u)\,du = \int_{-\infty}^{-\log y}\rho_\varepsilon(u)\,du$であり、$y > e^\varepsilon$ではすべての$u \in [-\varepsilon, \varepsilon]$で$y e^u > 1$、また$y = e^\varepsilon$でも$y e^u \le 1$となるのは左端点$u = -\varepsilon$のみで積分に寄与しないため$y \ge e^\varepsilon$で$w_\varepsilon(y) = 0$、一方$0 < y \le e^{-\varepsilon}$ではすべての$u \in [-\varepsilon, \varepsilon]$で$y e^u \le 1$ゆえ恒等的に$w_\varepsilon(y) = 1$である）。

このように$w_\varepsilon$は原点近傍で定数$1$のまま留まるため、コンパクト台窓$w \in C_c^\infty((0, \infty))$とは構造が異なる。$w$のメリン変換$\widetilde{w}(s)$は全複素平面の整関数であったのに対し、$w_\varepsilon$は$0$側を切っていないため基本帯領域が右半平面$\operatorname{Re}(s) > 0$に限られ、次に示す通り$s = 0$に単純極$\frac{1}{s}$を残す。$\operatorname{Re}(s) > 0$においてメリン変換

$$
\begin{aligned}
\widetilde{w_\varepsilon}(s)
&= \int_0^\infty w_\varepsilon(y) y^{s - 1}\,dy \\
&= \int_0^{e^\varepsilon} \left(\int_{-\infty}^{-\log y} \rho_\varepsilon(u)\,du\right) y^{s - 1}\,dy
\end{aligned}
$$

が存在し、部分積分（$w_\varepsilon'(y) = -\frac{1}{y}\rho_\varepsilon(-\log y) = -\frac{1}{y}\rho_\varepsilon(\log y)$および$\operatorname{Re}(s) > 0$での$\lim_{y\to 0+} w_\varepsilon(y)y^s = 0$による）を行うと、$\operatorname{Re}(s) > 0$のすべての$s$に対して

$$
\begin{aligned}
\widetilde{w_\varepsilon}(s)
&= \Bigl[w_\varepsilon(y)\frac{y^s}{s}\Bigr]_{0}^{e^\varepsilon}
- \frac{1}{s}\int_{e^{-\varepsilon}}^{e^\varepsilon} w_\varepsilon'(y) y^s\,dy \\
&= \frac{1}{s}\int_{e^{-\varepsilon}}^{e^\varepsilon} \rho_\varepsilon(\log y)\,y^{s - 1}\,dy \\
&= \frac{1}{s}\int_{-\varepsilon}^{\varepsilon} \rho_\varepsilon(u)\,e^{s u}\,du
\end{aligned}
$$

となる！ この右辺の第2因子$\widetilde{\kappa_\varepsilon}(s) := \int_{-\varepsilon}^\varepsilon \rho_\varepsilon(u)e^{su}\,du$（ただし$u = \log y$で見ればコンパクト台関数$\kappa_\varepsilon(y) := \rho_\varepsilon(\log y) \in C_c^\infty((0, \infty))$のメリン変換そのもの）に(1)を適用すれば、任意の$N \in \mathbb{Z}_{\ge 0}$と閉帯領域$0 < c_1 \le \operatorname{Re}(s) \le c_2$上で$\lvert\widetilde{\kappa_\varepsilon}(\sigma + it)\rvert \ll_{\varepsilon, N, c_1, c_2} (1 + \lvert t\rvert)^{-N}$かつ$\lvert s\rvert \ge c_1 > 0$が成り立つため、$\lvert\widetilde{w_\varepsilon}(\sigma + it)\rvert = \frac{1}{\lvert s\rvert}\lvert\widetilde{\kappa_\varepsilon}(\sigma + it)\rvert \ll_{\varepsilon, N, c_1, c_2} (1 + \lvert t\rvert)^{-N}$となる。とくに$\operatorname{Re}(s) = c > 1$上で$\widetilde{w_\varepsilon}(c + it)$は連続有界かつ絶対可積分であり（また$w_\varepsilon(e^u)e^{cu}$は$\mathbb{R}$上連続有界かつ可積分である）、さらに各項$v_n(t) := \frac{1}{2\pi}\Lambda(n)\widetilde{w_\varepsilon}(c + it)x^{c+it}n^{-c-it}$（$n \ge 2$）は連続かつ任意の有界閉区間$[-R, R] \subset \mathbb{R}$上で$\sum_{n=2}^\infty \sup_{t\in[-R, R]}\lvert v_n(t)\rvert \le \frac{x^c}{2\pi}\bigl(\sup_{t\in\mathbb{R}}\lvert\widetilde{w_\varepsilon}(c+it)\rvert\bigr)\sum_{n=2}^\infty \frac{\Lambda(n)}{n^c} < \infty$（M判定法によりコンパクト上一様収束・和は連続）および$\sum_{n=2}^\infty \int_{-\infty}^\infty \lvert v_n(t)\rvert\,dt < \infty$を満たす。よって再び<!--ref:mellin#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](./ch22-mellin-transform-and-smoothing.md#thm-22-1)<!--/ref--> (2) と<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->を適用すれば、

$$
\begin{aligned}
\psi_\varepsilon(x)
&= \sum_{n = 2}^{\infty} \Lambda(n)\,w_\varepsilon\!\left(\frac{n}{x}\right) \\
&= \frac{1}{2\pi i}\int_{(c)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{\widetilde{\kappa_\varepsilon}(s)}{s}\,x^s\,ds
\end{aligned}
$$

が任意の$c > 1$と$x > 0$で絶対収束等式として成立する。$\blacksquare$

---

<a id="sec-23-4"></a>
## §23.4 軟化子の空間バンド幅$\varepsilon$とメリン急減衰の双対性

::: prereq
### 乗法的対称軟化子の平滑化と中点収束 | <!--ref:mollifiers-smoothed-primes#thm-23-1|§{n}.2 定理 {n}.1-->[§23.2 定理 23.1](#thm-23-1)<!--/ref-->
連続区間上の一様収束と跳びの点における$\psi_\varepsilon(x_0) \to \psi_0(x_0)$の中点収束。
### 平滑化素数冪和の絶対収束ペロン表示 | <!--ref:mollifiers-smoothed-primes#thm-23-2|§{n}.3 定理 {n}.2-->[§23.3 定理 23.2](#thm-23-2)<!--/ref-->
コンパクト台窓の$\widetilde{w}$および階段軟化子の$\widetilde{w_\varepsilon}(s) = \widetilde{\kappa_\varepsilon}(s)/s$がもたらす急減衰。
:::

<!--ref:mollifiers-smoothed-primes#thm-23-2|定理 {n}.2-->[定理 23.2](#thm-23-2)<!--/ref--> (3) の最後の式を立ち止まって眺めてみよう。平滑化前の生の階段関数$\psi_0(x)$に対応するペロン積分核は$\frac{1}{s}$であり、$\lvert t\rvert \to \infty$で$1/\lvert t\rvert$の速さでしか減らず絶対可積分にならない。ところが空間側で対数スケール幅$\varepsilon$の軟化子と乗法的畳み込みを施す——すなわちメリン側で$\widetilde{\kappa_\varepsilon}(s)$を掛ける——だけで積分核は$\frac{\widetilde{\kappa_\varepsilon}(s)}{s}$に変わり、分子の$\widetilde{\kappa_\varepsilon}(s)$が任意の$N$に対して$(1 + \lvert t\rvert)^{-N}$の急減衰をもたらすため、線積分が絶対収束になる。

このとき「空間幅$\varepsilon$」と「周波数側の減衰が始まる目安尺度$T_{\mathrm{eff}} = 1/\varepsilon$」がなぜ反比例するのかは、置換$u = \varepsilon v$を施した表示

$$
\widetilde{\kappa_\varepsilon}(\sigma + it)
= \int_{-1}^{1} \rho(v)\,e^{\varepsilon(\sigma + it)v}\,dv
$$

から読み取れる。実部$\sigma$（たとえば右パネルの$c$）を固定して$\varepsilon > 0$を小さくとるとき、$\lvert\varepsilon t\rvert$が十分小さい場合に限っては$v \in [-1, 1]$上で$e^{\varepsilon(\sigma + it)v}$が$1$に近いため$\widetilde{\kappa_\varepsilon}(\sigma + it)$も$1$に近く、$\lvert\widetilde{w_\varepsilon}(c + it)\rvert$は生の核$1/\lvert c + it\rvert$とほぼ同じ曲線を描く。一方、目安尺度$T_{\mathrm{eff}} = 1/\varepsilon$（$\lvert\varepsilon t\rvert = 1$）を越えて$\lvert\varepsilon t\rvert$が大きくなるほど、部分積分1回ごとに掛かる因子$(\varepsilon s)^{-1}$（絶対値は高々$\lvert\varepsilon t\rvert^{-1}$）が効いて急速に減衰する。$\varepsilon$を小さくするほど空間側の丸めは鋭くなる一方、周波数側の有効帯域の目安$1/\varepsilon$が広がるという**空間解像度と周波数減衰の不確定性双対**を、続く<!--ref:mollifiers-smoothed-primes#fig-23-01|対話型図解 {n}.1-->[対話型図解 23.1](#fig-23-01)<!--/ref-->で次の3点に注目して照合しよう：
1. 左パネルで$x = 8$などの素数冪を選び$\varepsilon = 0.15 \to 0.05 \to 0.01$と狭めるとき、近隣の素数冪が窓$[x e^{-\varepsilon}, x e^{\varepsilon}]$から抜けた段階で値が中点$\psi_0(x)$へ一致する様子と、跳びを含まない有界閉区間上の一様近似。
2. 右パネルの対数縦軸で、$\lvert\widetilde{w_\varepsilon}(c + it)\rvert$の曲線が$\lvert\varepsilon t\rvert$の十分小さい範囲では生の核$1/\lvert c + it\rvert$に沿い、目安尺度$T_{\mathrm{eff}} = 1/\varepsilon$の周辺から$\lvert\varepsilon t\rvert$が大きくなるほど急激に下へ折れ曲がって減衰する様子。
3. スライダーで$\varepsilon$を小さくしたときに左パネルの坂道が急峻になるのと引き換えに、右パネルの折れ曲がり位置$T_{\mathrm{eff}} = 1/\varepsilon$が外側へ遠ざかる連動。

::: tip ここを覚えておこう（後の章への伏線）
<!--ref:mollifiers-smoothed-primes#thm-23-2|定理 {n}.2-->[定理 23.2](#thm-23-2)<!--/ref-->の2種類の平滑化素数和、

1. コンパクト台窓関数による局所平滑化素数和$\sum \Lambda(n) w(n/x)$
2. 対称軟化子による階段近似$\psi_\varepsilon(x) = \sum \Lambda(n) w_\varepsilon(n/x)$

および本章で整えた「重みを付けて素数和を平滑化しメリン変換で扱う」考え方は、後の部へ次のように引き継がれます。
- **<!--ch:distributions-weil..weil-explicit-formula-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)〜[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->**
  (1)の$w \in C_c^\infty((0, \infty))$が持つ急減衰と超関数の視点を用い、積分路を左へ移すことで**ヴェイユ型平滑化明示公式**を絶対収束の範囲で完全に証明します。
- **第VIII部（<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->）および第IX部（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）**
  対称軟化子$\psi_\varepsilon(x)$と階段$\psi(x)$の単調性による挟み撃ち自体は本章の<!--ex:mollifiers-smoothed-primes#exr-23-2|問題 {n}.2-->[問題 23.2](../exercises/ex23.md#exr-23-2)<!--/ex-->で扱い、第VIII部・第IX部の片側帰着では同じ$C_c^\infty$窓や軟化子幅の最適化を使うわけではありません。その代わりに<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->では重み$(x/n - 1)_+$——メリン核$\frac{1}{s(s - 1)}$は$\lvert t\rvert^{-2}$の減衰で絶対収束を保ちつつ$\mathbb{C}$上に零点を持たない点に強みがあります（[`[Rub26]`](../references/bibliography.md#bib-rub26)）——を、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->では<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->のランダウの正値性定理のもとで合同条件と二次指標因子を入れた実重み残差$R_{q_0}(x)$の片側評価への帰着（[`[Ser26]`](../references/bibliography.md#bib-ser26)）を確立します。
- **第XIV部〜第XVI部（<!--ch:theta-kernels-seesaw..long-window-comparison-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->）**
  いずれも$C_c^\infty((0, \infty))$の窓そのものは使いませんが、本書ではまず短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)に沿う主経路（<!--ch:theta-kernels-seesaw..grh-rh-completion-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）で数体と保型形式の連鎖テータリフトおよび高さ・内積評価から二次ひねり残差$R_{q_0}(x)$を抑え、<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で文献から受け取る定理を明示しながらディリクレGRHとリーマン予想に至る論理をたどります。一方、原版[`[Alp26]`](../references/bibliography.md#bib-alp26)については、[`[Rub26]`](../references/bibliography.md#bib-rub26)等を通して<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->で比較します。
:::

<a id="fig-23-01"></a>
::: figure fig-23-01 対話型図解 23.1：軟化子の空間バンド幅$\varepsilon$とメリン像$\widetilde{w_\varepsilon}(c+it)$の急減衰双対
1. 左パネルでは軟化子幅$\varepsilon \in [0.005, 0.25]$（および3種のプリセット）と選択点$x$・比較区間（$[2, 30]$と$[2, 120]$）を操作し、鋭い階段関数$\psi(x)$が乗法バンド$[x e^{-\varepsilon}, x e^\varepsilon]$上で$C^\infty$級の滑らかな曲線$\psi_\varepsilon(x)$へ丸められる様子と、$\varepsilon \to 0+$で各跳びが中点値$\psi_0(p^k)$へ近づく挙動を観察しよう（有限の$\varepsilon > 0$では近傍の別の素数冪が窓に混入するため必ずしも中点値に一致せず、また数値欄の右側バンド幅$(e^\varepsilon - 1)x$は空間側の幅の指標であって関数値誤差$\lvert\psi_\varepsilon(x) - \psi(x)\rvert$の上界ではない）。
2. 右パネルでは垂直位置$c \in \{0.5, 1.5\}$、縦軸（対数・線形）、横軸（$[0, 120]$・$[-120, 120]$）を切り替え、メリン核$\lvert\widetilde{w_\varepsilon}(c + it)\rvert$と生のペロン核$1/\lvert c + it\rvert$を比較しよう。なお$\operatorname{Re}(s) > 0$ゆえ$c = 0.5$でも重み単体のメリン核は扱えるが、$-\zeta'(s)/\zeta(s)$を掛けた<!--ref:mollifiers-smoothed-primes#thm-23-2|定理 {n}.2-->[定理 23.2](#thm-23-2)<!--/ref--> (3) のペロン表示は$c > 1$で証明したものであり、そのまま$c = 0.5$へ移せるわけではない。減衰が始まる目安尺度$T_{\mathrm{eff}} = 1/\varepsilon$（$1/\varepsilon > 120$のとき、たとえば$\varepsilon = 0.005$では表示範囲外となるため数値欄のみ表示）が$\varepsilon$に反比例して広がる不確定性双対を実感できる（各値は64点ガウス＝ルジャンドル求積による浮動小数点近似であり、<!--ref:mollifiers-smoothed-primes#thm-23-1|定理 {n}.1-->[定理 23.1](#thm-23-1)<!--/ref-->・<!--ref:mollifiers-smoothed-primes#thm-23-2|定理 {n}.2-->[定理 23.2](#thm-23-2)<!--/ref-->の厳密な証明に代わるものではない）。
:::

ここで冒頭の$x = 8 = 2^3$の素数冪和にもう一度戻ろう。<!--ref:mollifiers-smoothed-primes#lem-23-1|補題 {n}.1-->[補題 23.1](#lem-23-1)<!--/ref--> (3) により台が区間$\left[\frac{15}{16}, \frac{17}{16}\right]$に収まり$w(1) = 1$を満たす滑らかな局所窓$w \in C_c^\infty((0, \infty))$を選ぶと、$\frac{n}{8} \in \left[\frac{15}{16}, \frac{17}{16}\right] \iff 7.5 \le n \le 8.5$を満たす整数は$n = 8$に限られる。したがって$x = 8$のまま<!--ref:mollifiers-smoothed-primes#thm-23-2|定理 {n}.2-->[定理 23.2](#thm-23-2)<!--/ref--> (3) を適用すれば、累積階段の左右極限を軟化子で平均した<!--ref:mollifiers-smoothed-primes#sec-23-2|§{n}.2-->[§23.2](#sec-23-2)<!--/ref-->の$\psi_\varepsilon(8) = \log 420 + \frac{1}{2}\log 2$（$0 < \varepsilon < \log(9/8)$）とは異なり、$8$における階段の跳びそのものが直線$\operatorname{Re}(s) = c > 1$上の絶対収束積分

$$
\begin{aligned}
\sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{8}\right)
&= \Lambda(8)\,w(1) \\
&= \log 2 \\
&= \frac{1}{2\pi i}\int_{(c)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)\,8^s\,ds
\end{aligned}
$$

として対応づけられる。

残された問いは次の2つに分かれる。まず空間側で見たとき、滑らかな窓$w(\cdot/x)$を当てて素数冪ごとの和を取り出す操作は「階段$\psi(x)$の微分」としてどう理解でき、加法座標と対数座標では許容される試験関数の広がりがどう違うのか——これを次章（<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->）で定式化する。そして複素平面側で積分路を左へ移動して極や零点の寄与を取り出したとき、素数冪の和とゼータ零点の和を結ぶ双対公式はどのような姿をとるのか——これを<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->で証明する。

---

<a id="sec-23-5"></a>
## §23.5 演習問題

---

<a id="col-23-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ヤルマル・メリンの変換理論と解析的整数論の「平滑化」技法
#### 1. フィンランドの解析学者メリンとカエン（19世紀末から20世紀初頭）

**ヤルマル・メリン**（Robert Hjalmar Mellin）は19世紀末から20世紀初頭にかけて、ガンマ関数や超幾何関数の研究のなかで今日「メリン変換」と呼ばれる積分変換と反転の関係を体系化し、1910年にはその成果を総括した論文（[`[Mel1910]`](../references/bibliography.md#bib-mel1910)）を発表した。

同じ19世紀末の1894年には、フランスの数学者**ウジェーヌ・カエン**（Eugène Cahen）が学位論文（[`[Cah1894]`](../references/bibliography.md#bib-cah1894)）において、現代の記法で書けば$e^{-x} = \frac{1}{2\pi i}\int_{(c)}\Gamma(s)x^{-s}\,ds$（$x > 0,\ c > 0$、<!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->の「カエン＝メリン積分」）にあたる積分表示を用いて一般ディリクレ級数の和の振る舞いを解析し、整数論における積分変換の威力を示した。ただし19世紀末の当時は収束条件の厳密な扱いになお課題が残っており、一般ディリクレ級数の和や反転公式をめぐる理論は、1908年の**オスカー・ペロン**（Oskar Perron、<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->）の論文（[`[Per1908]`](../references/bibliography.md#bib-per1908)）や、1915年の**ゴッドフレイ・ハロルド・ハーディ**（Godfrey Harold Hardy）と**マルセル・リース**（Marcel Riesz）の著書（[`[HR1915]`](../references/bibliography.md#bib-hr1915)）をはじめとする20世紀初頭の研究を通じて次第に整備されていった。

#### 2. 「平滑化」という現代数論の共通言語

リーマンの1859年論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）や1895年のフォン・マンゴルトの証明（[`[Man1895]`](../references/bibliography.md#bib-man1895)）は、鋭い階段関数$\mathbf{1}_{(0,1)}(t) + \tfrac{1}{2}\mathbf{1}_{\{1\}}(t)$（$t > 0$、跳びでは中点規約）のまま素数を数えようとする古典的な挑戦であった。しかし20世紀後半以降の現代解析的整数論では、素数を数える多くの問題で、まず**滑らかなコンパクト台関数$w \in C_c^\infty((0, \infty))$や軟化子**などの重みを使って問題を「平滑化」してから解析し、必要に応じて軟化子の幅を詰めて元の階段へ比較したり（<!--ex:mollifiers-smoothed-primes#exr-23-2|問題 {n}.2-->[問題 23.2](../exercises/ex23.md#exr-23-2)<!--/ex-->）、あるいは第VIII部（<!--ch:landau-positivity..smoothed-reduction-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->）や第IX部（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）で扱うように別の実重み付き残差の片側評価からメリン変換とランダウの正値性定理で直接零点の制限を導いたりする戦術が広く用いられている。

なお、このアイデア自体は解析的整数論に限られたものではなく、1930〜1940年代にかけて偏微分方程式論や超関数論で**セルゲイ・ソボレフ**（Sergei Sobolev）、**クルト・オットー・フリードリヒス**（Kurt Otto Friedrichs）、**ローラン・シュワルツ**（Laurent Schwartz）らが弱解や超関数の滑らかな近似に体系的に活用した軟化子（今日「フリードリヒス軟化子」の名でも広く知られる）とも同じ精神を共有している。次章（<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->）では、この軟化子と試験関数$C_c^\infty$を土台にして**シュワルツ超関数**の言葉を構築し、素数の階段を「微分」したうえで<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->のヴェイユ型明示公式へつないでいく。
:::
