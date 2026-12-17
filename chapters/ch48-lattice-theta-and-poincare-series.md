# 第<!--chnum:lattice-theta-poincare-->48<!--/chnum-->章 アイゼンシュタイン級数とポアンカレ級数——$E_8$の点数とフーリエ係数

<!--ch:lattice-poisson-theta-->[第46章](./ch46-lattice-poisson-and-theta-series.md)<!--/ch-->では$8$次元の偶自己双対格子$E_8$について、長さの二乗が$2$の最短ベクトルを座標の組合せで数えて$240$本を得た。では長さの二乗が$4, 6, \dots, 2n$（$n \in \mathbb{N}$）の格子点は何本あるだろうか。実はすべての$n \ge 1$に対し、その本数は約数の$3$乗和$\sigma_3(n) = \sum_{d \mid n} d^3$の$240$倍、すなわち$n = 2$で$240(1^3 + 2^3) = 2160$本、$n = 3$で$240(1^3 + 3^3) = 6720$本になる。

殻ごとに数え上げずに全係数が決まる理由は、<!--ch:modular-forms-theta-->[第47章](./ch47-lattice-theta-and-modular-forms.md)<!--/ch-->で偏角の原理（<!--ref:argument-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->）から導いた$\dim_{\mathbb{C}} M_4(\mathrm{SL}_2(\mathbb{Z})) = 1$にある。格子と無関係に定数項$1$の重さ$4$モジュラー形式（アイゼンシュタイン級数$E_4$）を構成できれば、定数項$1$だけで$\theta_{E_8} = E_4$が従い、最短ベクトル$240$本の比較で残りの全係数が定まる。

一方、重さ$12$で初めて**尖点形式**（カスプ形式）の空間$S_k(\mathrm{SL}_2(\mathbb{Z}))$が非零になると、定数項だけでは形式を区別できない。後半では双曲面積に基づくピーターソン内積とポアンカレ級数$P_m$を構成し、基本領域を縦帯へ開展する積分で第$m$フーリエ係数を取り出す公式を証明する。この枠組みは<!--ch:algebraic-automorphic-forms-->[第50章](./ch50-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->の代数的保型形式と<!--ch:seesaw-theta-chains-->[第53章](./ch53-theta-lifts-and-seesaw-duality.md)<!--/ch-->のテータリフト鎖へつながる。

---

<a id="sec-48-1"></a>
## §48.1 $E_8$の点数と約数和

::: prereq
### 複素指数関数・正則関数列と余接関数の部分分数展開 | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->・<!--ref:identity-continuation#thm-8-3|第{n}章 §{n}.2 定理 {n}.3-->[第8章 §8.2 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->・<!--ref:infinite-products#prop-11-1|第{n}章 §{n}.2 命題 {n}.1-->[第11章 §11.2 命題 11.1](./ch11-infinite-products-and-sine.md#prop-11-1)<!--/ref-->
$e(z)$の絶対値と周期性、広義一様収束する正則関数列の極限の正則性と項別微分、および$\pi\cot(\pi z)$の部分分数展開。

### ゼータ級数の収束と正偶数の特殊値 | <!--ref:zeta-euler#lem-4-1|第{n}章 §{n}.1 補題 {n}.1-->[第4章 §4.1 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->・<!--ex:functional-equation#exr-14-1|第{n}章 問題 {n}.1-->[第14章 問題 14.1](../exercises/ex14.md#exr-14-1)<!--/ex-->
実数$s$に対する級数$\sum_{n=1}^\infty n^{-s}$の収束判定（$s > 1$で収束、$s \le 1$で発散）、および$\zeta(6) = \pi^6/945$。

### 格子テータ級数と$E_8$格子 | <!--ref:lattice-poisson-theta#def-46-4|第{n}章 §{n}.3 定義 {n}.4-->[第46章 §46.3 定義 46.4](./ch46-lattice-poisson-and-theta-series.md#def-46-4)<!--/ref-->・<!--ref:lattice-poisson-theta#thm-46-4|§{n}.4 定理 {n}.4-->[§46.4 定理 46.4](./ch46-lattice-poisson-and-theta-series.md#thm-46-4)<!--/ref-->
偶格子の殻計数関数$r_L(n)$と$\theta_L(\tau)$、および$E_8$格子の偶自己双対性と$r_{E_8}(1) = 240$。

### モジュラー形式と零点の位数公式 | <!--ref:modular-forms-theta#lem-47-1|第{n}章 §{n}.2 補題 {n}.1-->[第47章 §47.2 補題 47.1](./ch47-lattice-theta-and-modular-forms.md#lem-47-1)<!--/ref-->・<!--ref:modular-forms-theta#def-47-2|定義 {n}.2-->[定義 47.2](./ch47-lattice-theta-and-modular-forms.md#def-47-2)<!--/ref-->・<!--ref:modular-forms-theta#thm-47-2|定理 {n}.2-->[定理 47.2](./ch47-lattice-theta-and-modular-forms.md#thm-47-2)<!--/ref-->・<!--ref:modular-forms-theta#lem-47-2|§{n}.3 補題 {n}.2-->[§47.3 補題 47.2](./ch47-lattice-theta-and-modular-forms.md#lem-47-2)<!--/ref-->・<!--ref:modular-forms-theta#thm-47-3|§{n}.4 定理 {n}.3-->[§47.4 定理 47.3](./ch47-lattice-theta-and-modular-forms.md#thm-47-3)<!--/ref-->
$T, S$による変換則と$u = e(\tau)$展開の判定、$M_k$の積の性質、$\theta_{E_8} \in M_4$、零点位数の軌道不変性、および零点の位数公式。

### モジュラー形式空間の次元上界と$M_4$ | <!--ref:modular-forms-theta#thm-47-4|第{n}章 §{n}.4 定理 {n}.4-->[第47章 §47.4 定理 47.4](./ch47-lattice-theta-and-modular-forms.md#thm-47-4)<!--/ref-->
整数$k \ge 0$に対する$M_k$の有限次元性と先頭$\lfloor k/12\rfloor + 1$係数による一意決定、$S_k = \{0\}$（$k < 12$）、および$\dim_{\mathbb{C}} M_4 = 1$。
:::

以下、本章では$\Gamma := \mathrm{SL}_2(\mathbb{Z})$、$M_k := M_k(\Gamma)$、$S_k := S_k(\Gamma)$、$u := e(\tau) = e^{2\pi i\tau}$（$\tau \in \mathbb{H}$）と略記し、$f \in M_k$のフーリエ展開を$f(\tau) = \sum_{n=0}^\infty a_f(n)u^n$と書く（係数$a_f(n)$は<!--ch:modular-forms-theta-->[第47章](./ch47-lattice-theta-and-modular-forms.md)<!--/ch-->の$a_n$と同じである）。また$n \in \mathbb{N}$と$r \in \mathbb{Z}_{\ge 0}$に対し、約数べき和を$\sigma_r(n) := \sum_{d \mid n} d^r$と定める。

<!--ref:lattice-poisson-theta#def-46-4|第{n}章 定義 {n}.4-->[第46章 定義 46.4](./ch46-lattice-poisson-and-theta-series.md#def-46-4)<!--/ref-->・<!--ref:lattice-poisson-theta#thm-46-4|定理 {n}.4-->[定理 46.4](./ch46-lattice-poisson-and-theta-series.md#thm-46-4)<!--/ref-->および<!--ref:modular-forms-theta#thm-47-2|第{n}章 定理 {n}.2-->[第47章 定理 47.2](./ch47-lattice-theta-and-modular-forms.md#thm-47-2)<!--/ref-->より、偶格子$(L, B)$の二次形式$Q(x) = \frac{1}{2}B(x, x)$の殻計数関数$r_L(n) := \#\{x \in L : Q(x) = n\}$に対して$\theta_L(\tau) = 1 + \sum_{n=1}^\infty r_L(n)u^n$が定まり、とくに$\theta_{E_8} \in M_4$かつ$r_{E_8}(1) = 240$が成り立つ。

$\dim_{\mathbb{C}} M_4 = 1$から$\theta_{E_8}$を特定するため、$(a\tau + b)^{-k}$を$(a, b) \in \mathbb{Z}^2 \setminus \{(0, 0)\}$全体にわたって足し上げ、和の添字の入れ替えで$T, S$の変換則を保つ級数を構成する。この級数の構成と$E_8$への応用は、ザギエの講義録[`[ZagMF]`](../references/bibliography.md#bib-zagmf) Proposition 12 直後およびミルンの講義録[`[MilneMF]`](../references/bibliography.md#bib-milnemf) §§3–4（<!--ch:modular-forms-theta-->[第47章](./ch47-lattice-theta-and-modular-forms.md)<!--/ch-->で注記した通り同書も変換則の指数を重さと呼び、Proposition 4.7 の$G_k$の添字が本書の$G_{2k}$に対応するだけである）に沿う。なお重さ$8$の級数$E_8(\tau)$は格子$E_8$とは別の対象である。

<a id="def-48-1"></a>
> **定義 48.1（アイゼンシュタイン級数$G_k(\tau)$と正規化級数$E_k(\tau)$）**
> 偶数$k \ge 4$と$\tau \in \mathbb{H}$に対して、非零整数格子点の和（収束は<!--ref:lattice-theta-poincare#thm-48-1|定理 {n}.1-->[定理 48.1](#thm-48-1)<!--/ref-->で示す）を
>
> $$
> \begin{aligned}
> G_k(\tau) &:= \sum_{(a, b) \in \mathbb{Z}^2}^{\prime} \frac{1}{(a\tau + b)^k}, \\
> E_k(\tau) &:= \frac{G_k(\tau)}{2\zeta(k)}
> \end{aligned}
> $$
>
> と定め、それぞれ重さ$k$の**アイゼンシュタイン級数**（Eisenstein series）および**正規化アイゼンシュタイン級数**という（$\sum^{\prime}$は$(a, b) \ne (0, 0)$を走る和であり、$\zeta(k) = \sum_{n=1}^\infty n^{-k} > 1$）。

偶数$k \ge 4$に限る理由は次の通りである。<!--ref:lattice-theta-poincare#thm-48-1|定理 {n}.1-->[定理 48.1](#thm-48-1)<!--/ref-->(1)の証明で見る同じ殻の上界から級数は$k > 2$で絶対収束するため、奇数$k \ge 3$では$(a, b)$と$(-a, -b)$の項が打ち消し合って$G_k(\tau) \equiv 0$となる。一方$k = 1$では対$(a, b), (-a, -b)$ごとの打ち消ししか言えず、$k = 1, 2$では級数が絶対収束しない<!--mn:mn-48-1-->。

::: margin mn-48-1 | 重さ2以下を除外する理由 | 級数が絶対収束しない
二重級数が絶対収束しない場合、項を足し上げる順序を自由に変えることができません。これに対し$k \ge 4$では半帯領域上で絶対かつ一様に収束するため、変換則やフーリエ展開での添字の並べ替えがそのまま正当化できます。
:::

実際、$\tau \in \mathbb{H}$を固定して正方形の殻$C_M := \{(a, b) \in \mathbb{Z}^2 : \max(\lvert a\rvert, \lvert b\rvert) = M\}$（$M \in \mathbb{N}$）を数えると、辺上の格子点数は$(2M + 1)^2 - (2M - 1)^2 = 8M$個あり、任意の$(a, b) \in C_M$で$\lvert a\tau + b\rvert \le (\lvert\tau\rvert + 1)M$である。よって$k = 2$では

$$
\begin{aligned}
\sum_{(a, b) \in C_M} \frac{1}{\lvert a\tau + b\rvert^2}
&\ge \frac{8M}{(\lvert\tau\rvert + 1)^2 M^2} \\
&= \frac{8}{(\lvert\tau\rvert + 1)^2 M}
\end{aligned}
$$

となり、<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->(1)から$\sum^{\prime}_{(a, b)}\lvert a\tau + b\rvert^{-2} = +\infty$となる。また$k = 1$の場合も、各殻$C_M$における絶対値の和は$\frac{8M}{(\lvert\tau\rvert + 1)M} = \frac{8}{\lvert\tau\rvert + 1} > 0$以上となるため、$\sum^{\prime}_{(a, b)}\lvert a\tau + b\rvert^{-1} = +\infty$と発散する。

$G_k(\tau)$（$k \ge 4$）のフーリエ展開を求めるため、$a \ge 1$を固定した内側の和$\sum_{b \in \mathbb{Z}}(z + b)^{-k}$（$z = a\tau \in \mathbb{H}$）を計算しよう。

<a id="lem-48-1"></a>
> **補題 48.1（余接関数の高階微分と周期格子和のフーリエ展開）**
> 任意の整数$k \ge 2$とすべての$z \in \mathbb{H}$に対して、次が成り立つ：
>
> $$
> \sum_{b \in \mathbb{Z}} \frac{1}{(z + b)^k}
> = \frac{(-2\pi i)^k}{(k - 1)!}\sum_{m=1}^\infty m^{k - 1} e(mz).
> \tag{48.1}
> $$
>
> ここで両辺の無限和は$\mathbb{H}$上で絶対かつ広義一様収束する。

**証明.** $\mathbb{H}$上の点$z$（$\operatorname{Im}(z) > 0$ゆえ$z \notin \mathbb{Z}$）に対し、<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->(2)より$w := e(z)$は$\lvert w\rvert = e^{-2\pi\operatorname{Im}(z)} < 1$を満たす。任意のコンパクト集合$K \subset \mathbb{H}$上で$y_0 := \min_{z \in K}\operatorname{Im}(z) > 0$ゆえ$\lvert w\rvert \le e^{-2\pi y_0} < 1$となり、

$$
\pi\cot(\pi z)
= \pi i\,\frac{w + 1}{w - 1}
= -\pi i - 2\pi i\sum_{m=1}^\infty e(mz)
$$

は$\mathbb{H}$上で広義一様収束する。他方、<!--ref:infinite-products#prop-11-1|第{n}章 命題 {n}.1-->[第11章 命題 11.1](./ch11-infinite-products-and-sine.md#prop-11-1)<!--/ref-->より

$$
\pi\cot(\pi z)
= \frac{1}{z} + \sum_{b=1}^\infty \left(\frac{1}{z - b} + \frac{1}{z + b}\right)
$$

も$\mathbb{H} \subset \mathbb{C} \setminus \mathbb{Z}$上で広義一様収束する正則関数項級数である。

<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->(2)により両辺を$k - 1$回項別微分すると、指数級数側は定数$-\pi i$が消えて

$$
\frac{d^{k - 1}}{dz^{k - 1}}\bigl(\pi\cot(\pi z)\bigr)
= -(2\pi i)^k \sum_{m=1}^\infty m^{k - 1} e(mz)
$$

（各$K$上$\sum m^{k - 1} e^{-2\pi m y_0} < \infty$で絶対・一様収束）となり、部分分数側は

$$
\begin{aligned}
&\frac{d^{k - 1}}{dz^{k - 1}}\bigl(\pi\cot(\pi z)\bigr) \\
&\quad = (-1)^{k - 1}(k - 1)!
\left(\frac{1}{z^k} + \sum_{b=1}^\infty \left(\frac{1}{(z - b)^k} + \frac{1}{(z + b)^k}\right)\right)
\end{aligned}
$$

となる。$z \in K$で$\lvert z \pm b\rvert \ge \lvert b\rvert - \max_{w \in K}\lvert w\rvert$および$k \ge 2$より$\sum_{b \in \mathbb{Z}}\lvert z + b\rvert^{-k}$も$K$上絶対かつ一様に収束するため、項の順序をまとめて$(-1)^{k - 1}(k - 1)!$で割れば、係数$\frac{-(2\pi i)^k}{(-1)^{k - 1}(k - 1)!} = \frac{(-2\pi i)^k}{(k - 1)!}$が得られて`(48.1)`が成立する。$\blacksquare$

たとえば$k = 4$（$3$回微分）では、指数級数側の係数$-(2\pi i)^4 = -(2\pi)^4$を部分分数側の係数$(-1)^3 3! = -6$で割ると正になるため、`(48.1)`から$\sum_{b \in \mathbb{Z}}(z + b)^{-4} = \frac{(2\pi)^4}{6}\sum_{m=1}^\infty m^3 e(mz)$が得られる。

<a id="thm-48-1"></a>
> **定理 48.1（アイゼンシュタイン級数・$E_8$の点数公式と判別式形式$\Delta$）**
> 1. **モジュラー性とフーリエ展開および直和分解**
>    任意の偶数$k \ge 4$に対し、$G_k(\tau)$は任意の半帯領域$V_{A, y_0} := \{\tau = x + iy \in \mathbb{H} : \lvert x\rvert \le A,\ y \ge y_0\}$（$A > 0,\ y_0 > 0$）上で絶対かつ一様に収束し、$G_k, E_k \in M_k$を定める。$u = e(\tau)$に対し展開
>
>    $$
>    \begin{aligned}
>    G_k(\tau)
>    &= 2\zeta(k) + \frac{2(-2\pi i)^k}{(k - 1)!}\sum_{n=1}^\infty \sigma_{k - 1}(n)\,u^n, \\
>    E_k(\tau)
>    &= 1 + c_k \sum_{n=1}^\infty \sigma_{k - 1}(n)\,u^n
>    \end{aligned}
>    \tag{48.2}
>    $$
>
>    （ただし$c_k := \frac{(-2\pi i)^k}{(k - 1)!\,\zeta(k)}$）が成り立ち、さらに$M_k = \mathbb{C}E_k \oplus S_k$と直和分解される。
> 2. **$E_8$格子の全殻計数公式**
>    $\mathbb{H}$全体で$\theta_{E_8}(\tau) = E_4(\tau)$が成り立つ。さらに$\zeta(4)$の値を仮定せず$r_{E_8}(1) = 240$との比較から$c_4 = 240$および
>
>    $$
>    r_{E_8}(n) = 240\,\sigma_3(n) \qquad (\forall n \in \mathbb{N})
>    \tag{48.3}
>    $$
>
>    が従う（あわせて$\zeta(4) = \frac{\pi^4}{90}$が得られる）。
> 3. **判別式形式$\Delta$の構成と$S_{12}$の決定**
>    $E_6(\tau) = 1 - 504\sum_{n=1}^\infty \sigma_5(n)u^n$であり、**判別式形式**（discriminant modular form）
>
>    $$
>    \begin{aligned}
>    \Delta(\tau) &:= \frac{E_4(\tau)^3 - E_6(\tau)^2}{1728} \\
>    &= u - 24u^2 + \cdots
>    \end{aligned}
>    \tag{48.4}
>    $$
>
>    は$\Delta \in S_{12}$を満たして$S_{12} = \mathbb{C}\Delta$（したがって$M_{12} = \mathbb{C}E_{12} \oplus \mathbb{C}\Delta$）を与え、さらにすべての$\tau \in \mathbb{H}$に対して$\Delta(\tau) \ne 0$が成り立つ。

**証明.** **(1)** $A > 0,\ y_0 > 0$と$\tau = x + iy \in V_{A, y_0}$をとる。任意の$(a, b) \in \mathbb{Z}^2 \setminus \{(0, 0)\}$に対し虚部と実部を評価すると、$\lvert a\rvert \le \frac{\lvert a\tau + b\rvert}{y_0}$および$\lvert b\rvert \le \lvert ax + b\rvert + \lvert ax\rvert \le \lvert a\tau + b\rvert + A\lvert a\rvert$が成り立つ。よって$M := \max(\lvert a\rvert, \lvert b\rvert) \le \bigl(1 + \frac{A + 1}{y_0}\bigr)\lvert a\tau + b\rvert$となり、$c_{A, y_0} := \bigl(1 + \frac{A + 1}{y_0}\bigr)^{-1} > 0$とおけばすべての$\tau \in V_{A, y_0}$と$(a, b) \in C_M$で$\lvert a\tau + b\rvert \ge c_{A, y_0} M$を得る。

各殻$C_M$には$8M$個の点があるため、任意の実数$k > 2$（とくに偶数$k \ge 4$）に対して

$$
\begin{aligned}
\sum_{(a, b) \in \mathbb{Z}^2}^{\prime} \sup_{\tau \in V_{A, y_0}} \frac{1}{\lvert a\tau + b\rvert^k}
&\le \sum_{M=1}^\infty \frac{8M}{c_{A, y_0}^k M^k} \\
&= \frac{8}{c_{A, y_0}^k}\,\zeta(k - 1) < \infty
\end{aligned}
$$

となる。$\mathbb{H}$内の任意のコンパクト集合はある$V_{A, y_0}$に含まれるから、M判定法と<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->(2)より$G_k(\tau)$は$V_{A, y_0}$上絶対かつ一様に収束し、$\mathbb{H}$上で正則である。

絶対収束により級数の項を自由に並べ替えられる。$\tau \mapsto \tau + 1$では全単射$(a, b) \mapsto (a, a + b)$から$G_k(\tau + 1) = G_k(\tau)$、$\tau \mapsto -1/\tau$では全単射$(a, b) \mapsto (b, -a)$から

$$
\begin{aligned}
G_k\!\left(-\frac{1}{\tau}\right)
&= \sum_{(a, b) \in \mathbb{Z}^2}^{\prime} \frac{\tau^k}{(-a + b\tau)^k} \\
&= \tau^k \sum_{(b, -a) \in \mathbb{Z}^2}^{\prime} \frac{1}{(b\tau + (-a))^k} \\
&= \tau^k G_k(\tau)
\end{aligned}
$$

が成り立つ。

次に$G_k(\tau)$を$a = 0$と$a \ne 0$に分ける。$k$が偶数ゆえ$a = 0$からは$\sum_{b \ne 0} b^{-k} = 2\zeta(k)$が生じ、$a \ne 0$では$(-a, -b)$が$(a, b)$と同じ値を与えるため$a \ge 1$の和の$2$倍となる。各$a \ge 1$で$z = a\tau \in \mathbb{H}$に<!--ref:lattice-theta-poincare#lem-48-1|補題 {n}.1-->[補題 48.1](#lem-48-1)<!--/ref-->を適用すれば、

$$
G_k(\tau)
= 2\zeta(k) + \frac{2(-2\pi i)^k}{(k - 1)!}\sum_{a=1}^\infty \sum_{m=1}^\infty m^{k - 1} e(am\tau)
$$

を得る。

任意の$r \in (0, 1)$に対して$\sum_{n=1}^\infty n^k r^n$は比の判定法（$\frac{(n + 1)^k r^{n + 1}}{n^k r^n} \to r < 1$）により収束する。各$n \in \mathbb{N}$で$n = am$となる組$(a, m)$は高々$n$個かつ$m^{k - 1} \le n^{k - 1}$ゆえ、$u = e(\tau)$で$\lvert u\rvert \le r$とおくと二重和の絶対値和は$\sum_{n=1}^\infty n^k r^n < \infty$で抑えられる。よって$n = am$で括り直せて`(48.2)`が従い、$\sigma_{k - 1}(n)\lvert u\rvert^n \le n^k r^n$からべき級数$1 + c_k\sum_{n=1}^\infty \sigma_{k - 1}(n)u^n$は$D(0, 1)$上正則である。<!--ref:modular-forms-theta#lem-47-1|第{n}章 補題 {n}.1-->[第47章 補題 47.1](./ch47-lattice-theta-and-modular-forms.md#lem-47-1)<!--/ref-->より$G_k, E_k \in M_k$であり、任意の$f \in M_k$は$f - a_f(0)E_k \in S_k$を満たし$\mathbb{C}E_k \cap S_k = \{0\}$（$a_{E_k}(0) = 1$）ゆえ$M_k = \mathbb{C}E_k \oplus S_k$となる。

**(2)** <!--ref:lattice-poisson-theta#thm-46-4|第{n}章 定理 {n}.4-->[第46章 定理 46.4](./ch46-lattice-poisson-and-theta-series.md#thm-46-4)<!--/ref-->および<!--ref:modular-forms-theta#thm-47-2|第{n}章 定理 {n}.2-->[第47章 定理 47.2](./ch47-lattice-theta-and-modular-forms.md#thm-47-2)<!--/ref-->・<!--ref:modular-forms-theta#thm-47-4|定理 {n}.4-->[定理 47.4](./ch47-lattice-theta-and-modular-forms.md#thm-47-4)<!--/ref-->(1), (3)より$\theta_{E_8} \in M_4$、$S_4 = \{0\}$、および$\dim_{\mathbb{C}} M_4 = 1$である。(1)より$E_4 \in M_4$かつ$a_{E_4}(0) = 1 = a_{\theta_{E_8}}(0)$ゆえ$\theta_{E_8} - E_4 \in S_4 = \{0\}$、すなわち$\mathbb{H}$全体で$\theta_{E_8}(\tau) = E_4(\tau)$が成り立つ。

$D(0, 1)$上のべき級数係数の一意性から全$n \in \mathbb{N}$で$r_{E_8}(n) = c_4\sigma_3(n)$であり、$n = 1$で$\sigma_3(1) = 1$と$r_{E_8}(1) = 240$を比べれば$c_4 = 240$および`(48.3)`が定まる。さらに$c_4 = \frac{(2\pi)^4}{3!\,\zeta(4)} = 240$を解けば$\zeta(4) = \frac{\pi^4}{90}$も従う。

**(3)** $k = 6$の係数へ<!--ex:functional-equation#exr-14-1|第{n}章 問題 {n}.1-->[第14章 問題 14.1](../exercises/ex14.md#exr-14-1)<!--/ex-->(2)（または<!--ex:infinite-products#exr-11-4|第{n}章 問題 {n}.4-->[第11章 問題 11.4](../exercises/ex11.md#exr-11-4)<!--/ex-->(3)）の$\zeta(6) = \frac{\pi^6}{945}$を代入すると、

$$
\begin{aligned}
c_6
&= \frac{(-2\pi i)^6}{5!\,\zeta(6)} \\
&= -\frac{64\pi^6}{120 \cdot (\pi^6/945)} \\
&= -504
\end{aligned}
$$

を得る。<!--ref:modular-forms-theta#def-47-2|第{n}章 定義 {n}.2-->[第47章 定義 47.2](./ch47-lattice-theta-and-modular-forms.md#def-47-2)<!--/ref-->直後の積の性質から$E_4^3, E_6^2 \in M_{12}$である。$\sigma_3(2) = 9,\ \sigma_5(2) = 33$を用いて$u^2$まで展開すると、

$$
\begin{aligned}
E_4(\tau)^3
&= (1 + 240u + 2160u^2 + \cdots)^3 \\
&= 1 + 720u + 179280u^2 + \cdots, \\
E_6(\tau)^2
&= (1 - 504u - 16632u^2 - \cdots)^2 \\
&= 1 - 1008u + 220752u^2 + \cdots
\end{aligned}
$$

となり、$u$の係数の差は$720 - (-1008) = 1728$、$u^2$の係数の差は$179280 - 220752 = -41472 = -24 \times 1728$である。よって$1728$で割った$\Delta := (E_4^3 - E_6^2)/1728$は`(48.4)`を満たし、$\Delta \in S_{12} \setminus \{0\}$かつ$\operatorname{ord}_\infty(\Delta) = 1$である。

<!--ref:modular-forms-theta#thm-47-4|第{n}章 定理 {n}.4-->[第47章 定理 47.4](./ch47-lattice-theta-and-modular-forms.md#thm-47-4)<!--/ref-->(2)より$\dim_{\mathbb{C}} S_{12} \le 1$ゆえ$S_{12} = \mathbb{C}\Delta$、および(1)から$M_{12} = \mathbb{C}E_{12} \oplus \mathbb{C}\Delta$が従う。さらに<!--ref:modular-forms-theta#thm-47-3|第{n}章 定理 {n}.3-->[第47章 定理 47.3](./ch47-lattice-theta-and-modular-forms.md#thm-47-3)<!--/ref-->（零点の位数公式）を$k = 12$の$\Delta$へ適用すると、

$$
\operatorname{ord}_\infty(\Delta)
+ \frac{1}{2}\operatorname{ord}_i(\Delta)
+ \frac{1}{3}\operatorname{ord}_\rho(\Delta)
+ \sum_{[\tau]}^{\prime}\operatorname{ord}_\tau(\Delta)
= \frac{12}{12} = 1
$$

となる。すでに$\operatorname{ord}_\infty(\Delta) = 1$であり、$\Delta$は$\mathbb{H}$上正則ゆえ残りの各位数は非負整数であるから、それらはすべて$0$でなければならない。したがって$\Delta$は$\mathcal{F}$上に零点をもたず、<!--ref:modular-forms-theta#lem-47-2|第{n}章 補題 {n}.2-->[第47章 補題 47.2](./ch47-lattice-theta-and-modular-forms.md#lem-47-2)<!--/ref-->(1)の軌道不変性から$\mathbb{H}$全体で$\Delta(\tau) \ne 0$である。$\blacksquare$

公式`(48.3)`に$n = 2, 3$を代入すれば$r_{E_8}(2) = 240(1 + 2^3) = 2160$および$r_{E_8}(3) = 240(1 + 3^3) = 6720$が求まり、<!--ex:lattice-poisson-theta#exr-46-2|第{n}章 問題 {n}.2-->[第46章 問題 46.2](../exercises/ex46.md#exr-46-2)<!--/ex-->の$2160$本が座標の組合せを数え直さずに再現された。

しかし定数項だけで全係数を決める手法は$S_k = \{0\}$の場合に限られる。重さ$12$では$M_{12} = \mathbb{C}E_{12} \oplus \mathbb{C}\Delta$となるため、無限遠の定数項に加えて$u$の係数をもう$1$個知る必要がある（重さ$8$と$12$の対比およびラマヌジャンの合同式は<!--ex:lattice-theta-poincare#exr-48-2|問題 {n}.2-->[問題 48.2](../exercises/ex48.md#exr-48-2)<!--/ex-->で調べる）。ではモジュラー変換則と両立する方法で、任意の番号$m$のフーリエ係数$a_f(m)$をどう取り出せばよいだろうか。

---

<a id="sec-48-2"></a>
## §48.2 ピーターソン内積

::: prereq
### コーシー＝リーマンの方程式と一致の定理 | <!--ref:complex-powers#thm-6-1|第{n}章 §{n}.2 定理 {n}.1-->[第6章 §6.2 定理 6.1](./ch06-holomorphic-and-complex-powers.md#thm-6-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->
正則写像の実ヤコビ行列式$\lvert f'(z)\rvert^2$と、空でない開部分集合上で消える正則関数の恒等零性。

### 広義リーマン積分と絶対収束 | <!--ref:improper-schwartz#def-18-1|第{n}章 §{n}.1 定義 {n}.1-->[第18章 §18.1 定義 18.1](./ch18-improper-integrals-and-schwartz-space.md#def-18-1)<!--/ref-->
無限区間上の広義リーマン積分の絶対収束と、実部・虚部を非負関数に分けて単調性で扱う方法。

### モジュラー群の基本領域と尖点形式 | <!--ref:modular-forms-theta#def-47-1|第{n}章 §{n}.1 定義 {n}.1-->[第47章 §47.1 定義 47.1](./ch47-lattice-theta-and-modular-forms.md#def-47-1)<!--/ref-->・<!--ref:modular-forms-theta#thm-47-1|定理 {n}.1-->[定理 47.1](./ch47-lattice-theta-and-modular-forms.md#thm-47-1)<!--/ref-->・<!--ref:modular-forms-theta#def-47-2|§{n}.2 定義 {n}.2-->[§47.2 定義 47.2](./ch47-lattice-theta-and-modular-forms.md#def-47-2)<!--/ref-->
閉基本領域$\mathcal{F}$と開内部$\mathcal{F}^\circ$による被覆性と非同値性、および$M_k, S_k$の定義。
:::

区間$[0, 1]$上の有限フーリエ和$g(x) = \sum_{n=1}^N a_n e(nx)$で第$m$係数$a_m$（$1 \le m \le N$）を取り出したいとき、単一波$e_m(x) := e(mx)$とのエルミート内積$\int_0^1 \overline{e_m(x)}\,g(x)\,dx = a_m$をとれば、直交性から他の項が消えて$a_m$だけが残る。本書では内積を一貫して**第$1$変数に関して反線形・第$2$変数に関して線形**に定める。

この仕組みを上半平面$\mathbb{H}$上の重さ$k$モジュラー形式へ移すには、積分する被積分密度が$\Gamma$の作用で不変になるよう調整する必要がある。まず$\mathrm{SL}_2(\mathbb{R})$の作用のもとでの虚部と面積要素の変換則を確かめよう。

任意の行列$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{R})$（$ad - bc = 1$）と$\tau = x + iy \in \mathbb{H}$に対し、$w := \gamma\tau = x' + iy'$とおくと、直接の計算から

$$
\begin{aligned}
\operatorname{Im}(\gamma\tau)
&= \frac{1}{2i}\left(\frac{a\tau + b}{c\tau + d} - \frac{a\overline{\tau} + b}{c\overline{\tau} + d}\right) \\
&= \frac{(ad - bc)(\tau - \overline{\tau})}{2i\lvert c\tau + d\rvert^2} \\
&= \frac{y}{\lvert c\tau + d\rvert^2}
\end{aligned}
\tag{48.5}
$$

が成り立つ。一方、正則写像$\tau \mapsto \gamma\tau$の複素導関数は$(\gamma\tau)' = \frac{1}{(c\tau + d)^2}$であるから、<!--ref:complex-powers#thm-6-1|第{n}章 定理 {n}.1-->[第6章 定理 6.1](./ch06-holomorphic-and-complex-powers.md#thm-6-1)<!--/ref-->(1)より実座標$(x, y) \mapsto (x', y')$のヤコビ行列式は

$$
\begin{aligned}
\det\frac{\partial(x', y')}{\partial(x, y)}
&= \lvert(\gamma\tau)'\rvert^2 \\
&= \frac{1}{\lvert c\tau + d\rvert^4} > 0
\end{aligned}
$$

となる。これと`(48.5)`から$\frac{dx'\,dy'}{(y')^2} = \frac{dx\,dy}{y^2}$が得られ、**双曲面積要素**$\frac{dx\,dy}{y^2}$は$\mathrm{SL}_2(\mathbb{R})$の作用で不変に保たれる。

さらに整数$k \ge 0$と$f, g \in M_k$に対し$H_{f, g}(\tau) := \overline{f(\tau)}\,g(\tau)\,y^k$とおくと、任意の$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \Gamma$と$\tau \in \mathbb{H}$に対して

$$
\begin{aligned}
H_{f, g}(\gamma\tau)
&= \overline{(c\tau + d)^k f(\tau)}\,(c\tau + d)^k g(\tau)\,\frac{y^k}{\lvert c\tau + d\rvert^{2k}} \\
&= H_{f, g}(\tau)
\end{aligned}
$$

となり、被積分密度$H_{f, g}(\tau)\,\frac{dx\,dy}{y^2}$は$\Gamma$不変である。$\mathbb{H}$全体で積分すると同じ$\Gamma$-軌道の像の上で値が重なり、たとえば$f = g \ne 0$なら整数平行移動$T^n(\mathcal{F})$（$n \in \mathbb{Z}$）ごとに同じ正の積分が無限に加わって発散する。そこで基本領域$\mathcal{F}$の上で積分する。

閉基本領域$\mathcal{F} = \{\tau = x + iy \in \mathbb{H} : \lvert x\rvert \le \frac{1}{2},\ x^2 + y^2 \ge 1\}$の最小虚部は$\frac{\sqrt{3}}{2}$である（<!--ref:modular-forms-theta#def-47-1|第{n}章 定義 {n}.1-->[第47章 定義 47.1](./ch47-lattice-theta-and-modular-forms.md#def-47-1)<!--/ref-->）。各$Y \ge 1$に対し切断したコンパクト領域

$$
\mathcal{F}_Y
:= \{\tau \in \mathcal{F} : \operatorname{Im}(\tau) \le Y\}
= \left\{x + iy : -\frac{1}{2} \le x \le \frac{1}{2},\ \sqrt{1 - x^2} \le y \le Y\right\}
$$

上の反復リーマン積分$\iint_{\mathcal{F}_Y} \Phi(\tau)\,\frac{dx\,dy}{y^2} := \int_{-1/2}^{1/2}\bigl(\int_{\sqrt{1 - x^2}}^Y \Phi(x + iy)\,\frac{dy}{y^2}\bigr)\,dx$に対し、$\mathcal{F}$上の連続関数$\Phi$の広義積分を

$$
\iint_{\mathcal{F}} \Phi(\tau)\,\frac{dx\,dy}{y^2}
:= \lim_{Y \to +\infty} \iint_{\mathcal{F}_Y} \Phi(\tau)\,\frac{dx\,dy}{y^2}
$$

と定める。$\lim_{Y \to +\infty} \iint_{\mathcal{F}_Y}\lvert\Phi(\tau)\rvert\,\frac{dx\,dy}{y^2} < \infty$のとき積分は絶対収束するといい、<!--ref:improper-schwartz#def-18-1|第{n}章 定義 {n}.1-->[第18章 定義 18.1](./ch18-improper-integrals-and-schwartz-space.md#def-18-1)<!--/ref-->直後の議論と同様に実部・虚部を非負関数に分けて単調性から元の広義積分の収束が従う。

たとえば$\Phi(\tau) \equiv 1$では$x = \sin\theta$（$-\frac{\pi}{6} \le \theta \le \frac{\pi}{6}$）と置換して

$$
\begin{aligned}
\iint_{\mathcal{F}_Y} \frac{dx\,dy}{y^2}
&= \int_{-1/2}^{1/2} \left(\frac{1}{\sqrt{1 - x^2}} - \frac{1}{Y}\right)dx \\
&= \frac{\pi}{3} - \frac{1}{Y} \xrightarrow{Y \to +\infty} \frac{\pi}{3}
\end{aligned}
$$

となり、$\mathcal{F}$の双曲面積は有限値$\frac{\pi}{3}$である。したがって定数関数$f, g \in M_0 = \mathbb{C}$の組でも$k = 0$なら$\mathcal{F}$上の積分は収束する。一方、正の重さでは因子$y^k$が加わるため、$y \to +\infty$での挙動を押さえる必要がある。

<a id="lem-48-2"></a>
> **補題 48.2（尖点形式の指数減衰と$y^{k/2}\lvert f(\tau)\rvert$の大域有界性）**
> 整数$k \ge 0$とし、$\tau = x + iy \in \mathbb{H}$と書く。このとき次が成り立つ。
>
> 1. $g \in M_k$と任意の$y_0 > 0$に対し、ある定数$A_{g, y_0} \ge 0$が存在して、$y \ge y_0$を満たすすべての$\tau \in \mathbb{H}$で$\lvert g(\tau)\rvert \le A_{g, y_0}$が成り立つ。さらに$f \in S_k$ならば、ある定数$C_{f, y_0} \ge 0$が存在して、$y \ge y_0$なるすべての$\tau \in \mathbb{H}$で
>
>    $$
>    \lvert f(\tau)\rvert \le C_{f, y_0}\,e^{-2\pi y}
>    $$
>
>    が成り立つ。
> 2. $f \in S_k$に対し、関数$\tau \mapsto y^{k/2}\lvert f(\tau)\rvert$は$\Gamma$不変かつ$\mathbb{H}$全体で有界である。すなわち、ある定数$M_f \ge 0$が存在して、すべての$\tau \in \mathbb{H}$で
>
>    $$
>    y^{k/2}\lvert f(\tau)\rvert \le M_f
>    \tag{48.6}
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:modular-forms-theta#def-47-2|第{n}章 定義 {n}.2-->[第47章 定義 47.2](./ch47-lattice-theta-and-modular-forms.md#def-47-2)<!--/ref-->より$g(\tau) = \widetilde{g}(u)$（$u = e(\tau)$）を与える関数$\widetilde{g}$は$D(0, 1)$上で正則かつ連続である。$y_0 > 0$に対し$r_0 := e^{-2\pi y_0} \in (0, 1)$とおくと、$\lvert\widetilde{g}(u)\rvert$はコンパクト集合$\overline{D(0, r_0)}$上で最大値$A_{g, y_0} \ge 0$をとり、$y \ge y_0$ならば$\lvert u\rvert \le r_0$ゆえ$\lvert g(\tau)\rvert \le A_{g, y_0}$である。

とくに$f \in S_k$ではべき級数展開$\widetilde{f}(u) = \sum_{n=1}^\infty a_f(n)u^n = u\,h(u)$により$h(u) := \sum_{n=1}^\infty a_f(n)u^{n - 1}$が$D(0, 1)$上で正則となる。$C_{f, y_0} := \max_{\lvert u\rvert \le r_0}\lvert h(u)\rvert \ge 0$とおけば、$y \ge y_0$で$\lvert f(\tau)\rvert = \lvert u\rvert\,\lvert h(u)\rvert \le C_{f, y_0}\,e^{-2\pi y}$が成り立つ。

**(2)** 任意の$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \Gamma$と$\tau \in \mathbb{H}$に対し、`(48.5)`と変換則から

$$
\begin{aligned}
\bigl(\operatorname{Im}(\gamma\tau)\bigr)^{k/2}\lvert f(\gamma\tau)\rvert
&= \frac{y^{k/2}}{\lvert c\tau + d\rvert^k}\,\lvert c\tau + d\rvert^k\lvert f(\tau)\rvert \\
&= y^{k/2}\lvert f(\tau)\rvert
\end{aligned}
$$

となり$\Gamma$不変性が成り立つ。$y_0 := \frac{\sqrt{3}}{2}$へ(1)を適用すると$\mathcal{F} \subset \{y \ge \frac{\sqrt{3}}{2}\}$上で$y^{k/2}\lvert f(\tau)\rvert \le C_{f, \sqrt{3}/2}\,y^{k/2}e^{-2\pi y}$となる。$m := \lceil k/2\rceil$をとると$e^{2\pi y} \ge \frac{(2\pi y)^{m + 1}}{(m + 1)!}$より$y^{k/2}e^{-2\pi y} \to 0$（$y \to +\infty$）ゆえ、連続関数$y \mapsto y^{k/2}e^{-2\pi y}$は$[\frac{\sqrt{3}}{2}, \infty)$上で有限の最大値をもつ。したがって定数$M_f \ge 0$が存在して$\mathcal{F}$上で$y^{k/2}\lvert f(\tau)\rvert \le M_f$となり、<!--ref:modular-forms-theta#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](./ch47-lattice-theta-and-modular-forms.md#thm-47-1)<!--/ref-->(1)で任意の$\tau \in \mathbb{H}$を$\gamma\tau \in \mathcal{F}$へ移せば$\Gamma$不変性から`(48.6)`が$\mathbb{H}$全体で従う。$\blacksquare$

<a id="def-48-2"></a>
> **定義 48.2（ピーターソン内積）**
> 整数$k \ge 0$と$f, g \in M_k$のうち少なくとも一方が$S_k$に属する組に対し、**ピーターソン内積**（Petersson inner product）を
>
> $$
> \langle f, g\rangle
> := \iint_{\mathcal{F}} \overline{f(\tau)}\,g(\tau)\,y^k\,\frac{dx\,dy}{y^2} \qquad (\tau = x + iy)
> $$
>
> で定める。

<!--ref:lattice-theta-poincare#def-48-2|定義 {n}.2-->[定義 48.2](#def-48-2)<!--/ref-->で少なくとも一方に尖点形式を要求する理由<!--mn:mn-48-2-->と、$S_k$上の正定値エルミート内積性を次の定理で確かめよう。

::: margin mn-48-2 | 混合内積の収束と直交性 | 少なくとも一方に尖点形式を要求する理由
$E_k$同士では無限遠で定数項$1$が残り積分が発散しますが、片方が$f \in S_k$なら指数減衰が勝って$\langle E_k, f\rangle$は収束します。さらに開展を用いると$\langle E_k, f\rangle = 0$となることが分かり、<!--ex:lattice-theta-poincare#exr-48-3|問題 {n}.3-->[問題 48.3](../exercises/ex48.md#exr-48-3)<!--/ex-->で証明します。
:::

<a id="thm-48-2"></a>
> **定理 48.2（ピーターソン内積の絶対収束とエルミート正定値性）**
> 整数$k \ge 0$に対して次が成り立つ。
>
> 1. **収束と非尖点形式の発散**
>    $f, g \in M_k$のうち少なくとも一方が$S_k$に属するとき、積分$\langle f, g\rangle$は絶対収束する。一方、偶数$k \ge 4$のアイゼンシュタイン級数$E_k$自身に対する積分$\iint_{\mathcal{F}}\lvert E_k(\tau)\rvert^2 y^{k - 2}\,dx\,dy$は$+\infty$へ発散する。
> 2. **正定値エルミート内積**
>    $\langle\cdot, \cdot\rangle$は$S_k$上の正定値エルミート内積を定める。すなわち$S_k$上の任意元で第$2$変数線形・共役対称（$\langle g, f\rangle = \overline{\langle f, g\rangle}$）を満たし、さらにすべての$f \in S_k$で$\langle f, f\rangle \ge 0$、かつ$\langle f, f\rangle = 0 \iff f = 0$が成り立つ。

**証明.** **(1)** 共役をとれば同じことなので$g \in S_k$としてよい。$\mathcal{F}$上で$y \ge y_0 := \frac{\sqrt{3}}{2}$ゆえ、<!--ref:lattice-theta-poincare#lem-48-2|補題 {n}.2-->[補題 48.2](#lem-48-2)<!--/ref-->(1)より$\mathcal{F}$上で$\lvert f(\tau)\rvert \le A$および$\lvert g(\tau)\rvert \le C e^{-2\pi y}$となる定数$A, C \ge 0$がとれる。よって任意の$Y \ge 1$に対し、

$$
\begin{aligned}
\iint_{\mathcal{F}_Y} \lvert\overline{f(\tau)}\,g(\tau)\rvert\,y^{k - 2}\,dx\,dy
&\le AC \int_{-1/2}^{1/2} \left(\int_{\sqrt{1 - x^2}}^{Y} y^{k - 2}e^{-2\pi y}\,dy\right)dx \\
&\le AC \int_{\sqrt{3}/2}^{\infty} y^{k - 2}e^{-2\pi y}\,dy < \infty
\end{aligned}
$$

となり、$Y \to +\infty$で単調性により$\langle f, g\rangle$は絶対収束する。

一方、$k \ge 4$では$u \to 0$でのべき級数$\widetilde{E}_k(u)$の連続性（$\widetilde{E}_k(0) = 1$）と$\lvert u\rvert = e^{-2\pi y}$より、$y \to +\infty$のとき$x \in \mathbb{R}$について一様に$E_k(x + iy) \to 1$となる。よって高さ$Y_0 \ge 1$を十分大きくとれば$y \ge Y_0$全体で$\lvert E_k(\tau)\rvert \ge \frac{1}{2}$が成り立つ。任意の$Y > Y_0$で長方形$[-1/2, 1/2] \times [Y_0, Y] \subset \mathcal{F}_Y$に制限すると

$$
\begin{aligned}
\iint_{\mathcal{F}_Y} \lvert E_k(\tau)\rvert^2\,y^{k - 2}\,dx\,dy
&\ge \frac{1}{4}\int_{Y_0}^{Y} y^{k - 2}\,dy \\
&= \frac{Y^{k - 1} - Y_0^{k - 1}}{4(k - 1)} \xrightarrow{Y \to +\infty} +\infty
\end{aligned}
$$

（$k - 1 \ge 3$）となり発散する。

**(2)** 第$2$変数線形性、共役対称性、および$\langle f, f\rangle \ge 0$は積分の定義から従う。いま$f \in S_k$が$\langle f, f\rangle = 0$を満たすとする。単調性から$\iint_{\mathcal{F}_2}\lvert f(\tau)\rvert^2 y^{k - 2}\,dx\,dy = 0$である。もし開集合$U := \mathcal{F}^\circ \cap \{y < 2\}$のある点$\tau_0 = x_0 + iy_0$で$f(\tau_0) \ne 0$なら、連続性より小長方形$Q := [x_0 - \delta, x_0 + \delta] \times [y_0 - \delta, y_0 + \delta] \subset U$（$\delta > 0$）上で$\lvert f(\tau)\rvert^2 y^{k - 2} \ge c_0 > 0$とでき、積分が$4\delta^2 c_0 > 0$以上となって矛盾する。よって$U$全体で$f(\tau) = 0$であり、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）から$\mathbb{H}$全体で$f \equiv 0$が従う。$\blacksquare$

双曲面積に基づくこの内積は**ハンス・ピーターソン**（Hans Petersson）が1939年の論文[`[Pet1939]`](../references/bibliography.md#bib-pet1939)で導入し、本節から<!--ref:lattice-theta-poincare#sec-48-4|§{n}.4-->[§48.4](#sec-48-4)<!--/ref-->までの構成は**ゼーヴ・ルドニック**（Zeev Rudnick）の講義録[`[Rud19]`](../references/bibliography.md#bib-rud19) Lemma 2.1, Theorem 2.2 に沿っている（同講義録では内積が第$1$変数に関して線形にとられている点に注意されたい）。

また合同部分群$\Gamma_0(N)$のように$\Gamma$の中で有限指数をもつ部分群でも、基本領域を有限個の剰余類像で貼り合わせた領域上で同じ形の積分を考えられるが、一般には複数の尖点が現れるため各尖点で条件を見る必要があり、すべての尖点で消える形式どうしに限定して内積が定まる。これに対し、<!--ch:algebraic-automorphic-forms-->[第50章](./ch50-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->の総定値ユニタリ群上の代数的保型形式では、連続的な積分領域の代わりに有限個の格子類の集合上で安定化群の位数の逆数を重みとする有限和の内積が現れる。

---

<a id="sec-48-3"></a>
## §48.3 ポアンカレ級数の構成

::: prereq
### ベズーの補題・べき級数とワイエルシュトラスの定理 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->・<!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->・<!--ref:identity-continuation#thm-8-3|第{n}章 §{n}.2 定理 {n}.3-->[第8章 §8.2 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->・<!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
$ad - bc = 1$の整数解の存在、べき級数の収束円板上の広義一様収束、極限の正則性、および有界孤立特異点の正則延長。

### 保型因子・尖点形式の判定と格子和の一様評価 | <!--ref:modular-forms-theta#def-47-1|第{n}章 §{n}.1 定義 {n}.1-->[第47章 §47.1 定義 47.1](./ch47-lattice-theta-and-modular-forms.md#def-47-1)<!--/ref-->・<!--ref:modular-forms-theta#lem-47-1|§{n}.2 補題 {n}.1-->[§47.2 補題 47.1](./ch47-lattice-theta-and-modular-forms.md#lem-47-1)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-48-1|§{n}.1 定理 {n}.1-->[§48.1 定理 48.1](#thm-48-1)<!--/ref-->
$j(\gamma_1\gamma_2, \tau) = j(\gamma_1, \gamma_2\tau)j(\gamma_2, \tau)$、$u$展開による$S_k$の判定、および$V_{A, y_0}$上の$\sum^{\prime}\lvert c\tau + d\rvert^{-k}$の一様収束。
:::

§48.2の区間$[0, 1]$の模型では単一波$e(mx)$との内積が第$m$フーリエ係数を取り出した。$\mathbb{H}$上で$m \in \mathbb{N}$に対する種関数$e(m\tau)$をとると周期$1$をもち$y \to +\infty$で$0$へ減衰するが、$S$の変換則を満たさない（実際$\tau = iy$で$y \to +\infty$とすれば、$e(m(-1/\tau)) = e^{-2\pi m/y} \to 1$に対し$(iy)^k e(m\tau) = (iy)^k e^{-2\pi m y} \to 0$となる）。そこで$e(m\tau)$に重さ因子を付けて$\Gamma$の作用で足し合わせ、$S_k$の元を作ることを考える。

ただし$\Gamma$には無限遠点$\infty$の安定化群

$$
\Gamma_\infty
:= \left\{\pm\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix} : n \in \mathbb{Z}\right\}
= \{\pm T^n : n \in \mathbb{Z}\} \subset \Gamma
$$

が含まれる。任意の$\gamma_0 = \varepsilon T^n \in \Gamma_\infty$（$\varepsilon \in \{\pm 1\},\ n \in \mathbb{Z}$）は$\tau \mapsto \tau + n$と作用するため$e(m(\tau + n)) = e(m\tau)$を保ち、さらに$\gamma' = \varepsilon T^n \gamma$（$\gamma \in \Gamma$）に対し$\gamma'\tau = \gamma\tau + n$かつ最下行$(c', d') = \varepsilon(c, d)$より変換因子$c'\tau + d' = \varepsilon(c\tau + d)$が$\pm 1$倍になる。よって偶数$k$では$(c'\tau + d')^{-k} e(m\,\gamma'\tau) = (c\tau + d)^{-k} e(m\,\gamma\tau)$が代表元の選び方によらず一定である（$\Gamma$全体で和をとると同じ項を無限回足して発散し、また奇数$k$では$\varepsilon = -1$で符号が反転するため剰余類上で項が定まらない）。したがって和は右剰余類集合$\Gamma_\infty \backslash \Gamma$にわたってとる必要がある。

この$\Gamma_\infty \backslash \Gamma$が互いに素な整数組とどう対応するかを整理しよう。

<a id="lem-48-3"></a>
> **補題 48.3（右剰余類$\Gamma_\infty \backslash \Gamma$と互いに素な最下行の対応）**
> 1. $\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix},\ \gamma' = \begin{pmatrix} a' & b' \\ c' & d' \end{pmatrix} \in \Gamma$に対して、$\Gamma_\infty \gamma' = \Gamma_\infty \gamma$が成り立つための必要十分条件は$(c', d') = \pm(c, d)$である。
> 2. 整数組$(c, d) \in \mathbb{Z}^2$がある$\gamma \in \Gamma$の最下行になるための必要十分条件は$\gcd(c, d) = 1$である。したがって集合$\mathcal{C}_+ := \{(c, d) \in \mathbb{Z}^2 : c \ge 1,\ \gcd(c, d) = 1\}$の各元$(c, d)$に対し最下行が$(c, d)$である行列$\gamma_{c, d} \in \Gamma$を$1$つずつ固定すれば、
>
>    $$
>    \mathcal{R} := \{I\} \cup \{\gamma_{c, d} : (c, d) \in \mathcal{C}_+\}
>    $$
>
>    は$\Gamma_\infty \backslash \Gamma$の完全代表系を与える（$I$が単位剰余類$\Gamma_\infty I$に対応する）。

**証明.** **(1)** $\Gamma_\infty \gamma' = \Gamma_\infty \gamma \iff \gamma'\gamma^{-1} \in \Gamma_\infty$であり、$g \in \Gamma$が$\Gamma_\infty$に属することは$g$の最下行が$(0, \pm 1)$であることと同値である（最下行が$(0, \varepsilon)$かつ$\det g = 1$なら左上の成分も$\varepsilon$に決まる）。$\gamma^{-1} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$を掛けると$\gamma'\gamma^{-1}$の最下行は$(c'd - d'c,\ -bc' + ad')$である。もし$(c', d') = \varepsilon(c, d)$（$\varepsilon \in \{\pm 1\}$）なら最下行は$(\varepsilon(cd - dc),\ \varepsilon(ad - bc)) = (0, \varepsilon)$ゆえ$\gamma'\gamma^{-1} \in \Gamma_\infty$であり、逆に$\gamma'\gamma^{-1} = \varepsilon T^n \in \Gamma_\infty$なら$\gamma' = \varepsilon T^n \gamma$の最下行を比較して$(c', d') = \varepsilon(c, d)$を得る。

**(2)** $\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \Gamma$では$ad - bc = 1$より$\gcd(c, d) = 1$であり、逆に$\gcd(c, d) = 1$ならば<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->より$ad - bc = 1$の整数解$a, b$がとれる。(1)より各剰余類は対$\{\pm(c, d)\}$と$1$対$1$に対応し、$c = 0$は$\{\pm(0, 1)\}$（$\Gamma_\infty I$）、$c \ne 0$は対のうちちょうど一方が$c \ge 1$を満たすため、$\mathcal{R}$は完全代表系である。$\blacksquare$

<a id="def-48-3"></a>
> **定義 48.3（ポアンカレ級数$P_m(\tau)$）**
> 偶数$k \ge 4$および正の整数$m \in \mathbb{N}$に対し、**重さ$k$の第$m$ポアンカレ級数**（Poincaré series）を
>
> $$
> P_m(\tau)
> := \sum_{\gamma \in \Gamma_\infty \backslash \Gamma} (c\tau + d)^{-k}\,e(m\,\gamma\tau) \qquad (\tau \in \mathbb{H})
> $$
>
> で定める（各右剰余類の代表元$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$による和であり、重さ$k$を明示するときは$P_{m, k}$とも書く）。

次は<!--ref:lattice-theta-poincare#def-48-3|定義 {n}.3-->[定義 48.3](#def-48-3)<!--/ref-->の級数が収束して$S_k$の元を定めることを証明しよう。

<a id="thm-48-3"></a>
> **定理 48.3（ポアンカレ級数の広義一様絶対収束と尖点性）**
> 任意の偶数$k \ge 4$および$m \in \mathbb{N}$に対して次が成り立つ。
>
> 1. **広義一様絶対収束と変換則**
>    <!--ref:lattice-theta-poincare#def-48-3|定義 {n}.3-->[定義 48.3](#def-48-3)<!--/ref-->の級数は任意の半帯領域$V_{A, y_0} = \{\tau = x + iy \in \mathbb{H} : \lvert x\rvert \le A,\ y \ge y_0\}$（$A > 0,\ y_0 > 0$）上で絶対かつ一様に収束し、$\mathbb{H}$上の正則関数を定める。さらにすべての$g = \begin{pmatrix} a_g & b_g \\ c_g & d_g \end{pmatrix} \in \Gamma$に対して
>
>    $$
>    P_m(g\tau) = (c_g\tau + d_g)^k\,P_m(\tau) \qquad (\tau \in \mathbb{H})
>    $$
>
>    が成り立つ。
> 2. **尖点性と各高さでのフーリエ展開の一様収束**
>    $\operatorname{Im}(\tau) \to +\infty$のとき$\operatorname{Re}(\tau) \in \mathbb{R}$に関して一様に$P_m(\tau) \to 0$が成り立ち、$P_m \in S_k$である。とくに任意の尖点形式$f \in S_k$と任意に固定した高さ$y > 0$に対し、フーリエ展開$f(x + iy) = \sum_{n=1}^\infty a_f(n)e(nx)e^{-2\pi n y}$は$x \in \mathbb{R}$に関して絶対かつ一様に収束する。

**証明.** **(1)** <!--ref:lattice-theta-poincare#lem-48-3|補題 {n}.3-->[補題 48.3](#lem-48-3)<!--/ref-->の代表系$\mathcal{R} = \{I\} \cup \{\gamma_{c, d} : (c, d) \in \mathcal{C}_+\}$を用いる。任意の$\tau \in \mathbb{H}$と$\gamma \in \Gamma$に対し$\operatorname{Im}(\gamma\tau) > 0$かつ$m \ge 1$ゆえ$\lvert e(m\,\gamma\tau)\rvert = e^{-2\pi m\operatorname{Im}(\gamma\tau)} < 1$である。$\mathcal{C}_+ \subset \mathbb{Z}^2 \setminus \{(0, 0)\}$に対して<!--ref:lattice-theta-poincare#thm-48-1|定理 {n}.1-->[定理 48.1](#thm-48-1)<!--/ref-->(1)の証明で得た$V_{A, y_0}$上の同じ絶対値上界を適用すれば、

$$
\begin{aligned}
\sum_{\gamma \in \mathcal{R}} \sup_{\tau \in V_{A, y_0}} \left\lvert (c\tau + d)^{-k} e(m\,\gamma\tau)\right\rvert
&\le 1 + \sum_{(c, d) \in \mathcal{C}_+} \sup_{\tau \in V_{A, y_0}} \frac{1}{\lvert c\tau + d\rvert^k} \\
&< \infty
\end{aligned}
$$

となる。よって同級数は$V_{A, y_0}$上で絶対かつ一様に収束し、<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->(2)より$\mathbb{H}$上で正則である。

また$j(\gamma, \tau) := c\tau + d$とおくと、<!--ref:modular-forms-theta#def-47-1|第{n}章 定義 {n}.1-->[第47章 定義 47.1](./ch47-lattice-theta-and-modular-forms.md#def-47-1)<!--/ref-->直後のコサイクル関係式$j(\gamma g, \tau) = j(\gamma, g\tau)j(g, \tau)$および$\Gamma_\infty \backslash \Gamma$上の全単射$\Gamma_\infty\gamma \mapsto \Gamma_\infty(\gamma g)$から、絶対収束のもとで和を並べ替えて

$$
\begin{aligned}
P_m(g\tau)
&= \sum_{\gamma \in \Gamma_\infty \backslash \Gamma} j(\gamma, g\tau)^{-k}\,e\bigl(m\,(\gamma g)\tau\bigr) \\
&= j(g, \tau)^k \sum_{\gamma \in \Gamma_\infty \backslash \Gamma} j(\gamma g, \tau)^{-k}\,e\bigl(m\,(\gamma g)\tau\bigr) \\
&= (c_g\tau + d_g)^k\,P_m(\tau)
\end{aligned}
$$

を得る。

**(2)** (1)の$g = T$より$P_m(\tau + 1) = P_m(\tau)$ゆえ、$\sup_{x \in \mathbb{R}}\lvert P_m(x + iy)\rvert = \sup_{\lvert x\rvert \le 1/2}\lvert P_m(x + iy)\rvert$である。任意の$\varepsilon > 0$をとると、$V_{1/2, 1}$上の収束からある$N \in \mathbb{N}$が存在して

$$
\sum_{\substack{(c, d) \in \mathcal{C}_+ \\ \max(c, \lvert d\rvert) > N}} \sup_{\tau \in V_{1/2, 1}} \frac{1}{\lvert c\tau + d\rvert^k}
< \frac{\varepsilon}{2}
$$

となる。一方、$\mathcal{C}_+$の元は$c \ge 1$ゆえ$\lvert c\tau + d\rvert \ge cy \ge y$であり、残りの有限個$K_N := \#\{(c, d) \in \mathcal{C}_+ : \max(c, \lvert d\rvert) \le N\}$の項と$e(m\tau)$は$y \ge 1$で

$$
\begin{aligned}
\lvert e(m\tau)\rvert + \sum_{\substack{(c, d) \in \mathcal{C}_+ \\ \max(c, \lvert d\rvert) \le N}} \frac{1}{\lvert c\tau + d\rvert^k}
&\le e^{-2\pi m y} + \frac{K_N}{y^k} \\
&\xrightarrow{y \to +\infty} 0
\end{aligned}
$$

と減衰するため、十分大きい$Y_1 \ge 1$に対し$y \ge Y_1$で$\frac{\varepsilon}{2}$未満となる。よって$y \ge Y_1$なるすべての$\tau = x + iy \in \mathbb{H}$で$\lvert P_m(\tau)\rvert < \varepsilon$となり、$\operatorname{Im}(\tau) \to +\infty$で$x \in \mathbb{R}$に関し一様に$P_m(\tau) \to 0$が従う。

したがって<!--ref:modular-forms-theta#lem-47-1|第{n}章 補題 {n}.1-->[第47章 補題 47.1](./ch47-lattice-theta-and-modular-forms.md#lem-47-1)<!--/ref-->および<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->(1)より$P_m \in S_k$である。さらに任意の$f \in S_k$に対し$\widetilde{f}(u) = \sum_{n=1}^\infty a_f(n)u^n$は$D(0, 1)$上で絶対収束するため（<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->）、固定した$y > 0$の円周$\lvert u\rvert = e^{-2\pi y}$上で$\sum_{n=1}^\infty \lvert a_f(n)\rvert e^{-2\pi n y} < \infty$となり、$x \in \mathbb{R}$に関し絶対かつ一様に収束する。$\blacksquare$

<!--ref:lattice-theta-poincare#thm-48-3|定理 {n}.3-->[定理 48.3](#thm-48-3)<!--/ref-->が示すのは$P_m \in S_k$という所属だけであり、恒等的に零でないことまでは保証していない<!--mn:mn-48-3-->。実際、偶数$k \in \{4, 6, 8, 10\}$では$S_k = \{0\}$ゆえすべての$m \ge 1$で$P_m \equiv 0$となる。$P_m$がいつ非零の尖点形式を与えるかを判定する手がかりが、次節のピーターソン内積との組合せである。

::: margin mn-48-3 | ポアンカレ級数の消滅と線形従属性 | 恒等的に零でないことまでは保証していない
$S_k$は有限次元空間なので、無限個ある$\{P_m\}_{m \ge 1}$は決して線形独立にはならず、重さ$12$未満ではすべて$0$に潰れます。直交系や基底であることを仮定せず、内積の値から逆に非零性や比例関係を読み取るのが次節の要点です。
:::

なお後に<!--ch:seesaw-theta-chains-->[第53章](./ch53-theta-lifts-and-seesaw-duality.md)<!--/ch-->・<!--ch:theta-lifts-->[第54章](./ch54-chained-theta-lifts-and-second-moment.md)<!--/ch-->で現れるポアンカレ写像$\Pi$は別の群の保型形式空間どうしを結ぶ写像であり、本節の級数$P_m(\tau)$そのものではないが、対称性をもつ対象を構成して内積と組み合わせ、必要な情報を抽出する動機は共通している。

---

<a id="sec-48-4"></a>
## §48.4 開展と係数の抽出

::: prereq
### 一様収束級数の項別積分とガンマ積分 | <!--ref:zeta-euler#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->・<!--ref:gamma-function#lem-12-1|第{n}章 §{n}.1 補題 {n}.1-->[第12章 §12.1 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->
一様収束する連続関数列の有界閉区間上の項別積分と、$\int_0^\infty e^{-t} t^{k - 2}\,dt = \Gamma(k - 1)$。

### 基本領域と尖点形式空間の有限次元性 | <!--ref:modular-forms-theta#thm-47-1|第{n}章 §{n}.1 定理 {n}.1-->[第47章 §47.1 定理 47.1](./ch47-lattice-theta-and-modular-forms.md#thm-47-1)<!--/ref-->・<!--ref:modular-forms-theta#thm-47-4|§{n}.4 定理 {n}.4-->[§47.4 定理 47.4](./ch47-lattice-theta-and-modular-forms.md#thm-47-4)<!--/ref-->
$\mathcal{F}$による被覆性と$\mathcal{F}^\circ$の非同値性、および$\dim_{\mathbb{C}} S_k \le \lfloor k/12\rfloor$と先頭$\lfloor k/12\rfloor + 1$係数による決定。

### ピーターソン内積・大域有界評価とポアンカレ級数 | <!--ref:lattice-theta-poincare#lem-48-2|§{n}.2 補題 {n}.2-->[§48.2 補題 48.2](#lem-48-2)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-48-2|定理 {n}.2-->[定理 48.2](#thm-48-2)<!--/ref-->・<!--ref:lattice-theta-poincare#lem-48-3|§{n}.3 補題 {n}.3-->[§48.3 補題 48.3](#lem-48-3)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-48-3|定理 {n}.3-->[定理 48.3](#thm-48-3)<!--/ref-->
ピーターソン内積の正定値性、$y^{k/2}\lvert f(\tau)\rvert \le M_f$、完全代表系$\mathcal{R}$、および$P_m$を定める級数の半帯領域上での一様収束と$P_m \in S_k$。
:::

ポアンカレ級数$P_m$と尖点形式$f \in S_k$（偶数$k \ge 4$）の内積$\langle P_m, f\rangle$を計算しよう。<!--ref:lattice-theta-poincare#lem-48-3|補題 {n}.3-->[補題 48.3](#lem-48-3)<!--/ref-->の代表系$\mathcal{R}$により<!--ref:lattice-theta-poincare#def-48-3|定義 {n}.3-->[定義 48.3](#def-48-3)<!--/ref-->を展開し、各$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathcal{R}$で$f(\tau) = (c\tau + d)^{-k} f(\gamma\tau)$と`(48.5)`を用いると、

$$
\overline{(c\tau + d)^{-k} e(m\,\gamma\tau)}\,f(\tau)\,y^k
= \overline{e(m\,\gamma\tau)}\,f(\gamma\tau)\,\bigl(\operatorname{Im}(\gamma\tau)\bigr)^k
$$

となり、$\mathbb{H}$上連続な周期$1$関数$\psi(z) := \overline{e(mz)}\,f(z)\bigl(\operatorname{Im}(z)\bigr)^k$の像$\psi(\gamma\tau)$にまとまる。

基本領域$\mathcal{F}$上で$\sum_{\gamma \in \mathcal{R}}\psi(\gamma\tau)$を積分すると、各$\gamma(\mathcal{F})$を平行移動で折り返した小片たちが境界の面積$0$を除いて重複なく基本縦帯

$$
\mathcal{U} := \left\{z = x + iy \in \mathbb{H} : -\frac{1}{2} \le x \le \frac{1}{2},\ y > 0\right\}
$$

を埋め尽くす（**開展**、unfolding）。<!--ref:improper-schwartz#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](./ch18-improper-integrals-and-schwartz-space.md#thm-18-2)<!--/ref-->は各軸に固定した局所有限な分割による長方形の区分的連続性を前提としており、円弧の境界をもつ像$\gamma(\mathcal{F})$の指示関数にはそのまま適用できないため、次の補題で広義リーマン積分の枠内で直接証明する。

以下、双曲面積要素を$d\mu(z) := \frac{dx\,dy}{y^2}$（$z = x + iy$）と書き、$0 < a < b < \infty$のコンパクト長方形$\mathcal{U}_{a, b} := \{x + iy \in \mathcal{U} : a \le y \le b\}$による$\mathcal{U}$上の広義積分を

$$
\iint_{\mathcal{U}} \Phi(z)\,d\mu(z)
:= \lim_{\substack{a \to 0+ \\ b \to +\infty}} \int_a^b \left(\int_{-1/2}^{1/2} \Phi(x + iy)\,dx\right)\frac{dy}{y^2}
$$

と定める（$\lim_{a \to 0+,\, b \to +\infty}\iint_{\mathcal{U}_{a, b}}\lvert\Phi\rvert\,d\mu < \infty$のとき絶対収束）。

<a id="lem-48-4"></a>
> **補題 48.4（周期$1$関数に対する基本領域から縦帯への開展公式）**
> $\mathcal{R}$を<!--ref:lattice-theta-poincare#lem-48-3|補題 {n}.3-->[補題 48.3](#lem-48-3)<!--/ref-->の$\Gamma_\infty \backslash \Gamma$の完全代表系とする。連続関数$\psi\colon \mathbb{H} \to \mathbb{C}$がすべての$z \in \mathbb{H}$で$\psi(z + 1) = \psi(z)$を満たし、$\iint_{\mathcal{U}} \lvert\psi(z)\rvert\,d\mu(z) < \infty$であり、さらに各切断基本領域$\mathcal{F}_Y$（$Y \ge 1$）上で
>
> $$
> \sum_{\gamma \in \mathcal{R}} \sup_{\tau \in \mathcal{F}_Y} \lvert\psi(\gamma\tau)\rvert < \infty
> $$
>
> が成り立つと仮定する。$H_\psi(\tau) := \sum_{\gamma \in \mathcal{R}} \psi(\gamma\tau)$とおくと、広義積分$\iint_{\mathcal{F}} H_\psi(\tau)\,d\mu(\tau)$は絶対収束し、
>
> $$
> \iint_{\mathcal{F}} \left(\sum_{\gamma \in \mathcal{R}} \psi(\gamma\tau)\right)\frac{dx\,dy}{y^2}
> = \iint_{\mathcal{U}} \psi(z)\,\frac{dx\,dy}{y^2}
> \tag{48.7}
> $$
>
> が成り立つ。

**証明.** 広義リーマン積分の枠内で扱うため、境界の面積$0$と有限切断での変数変換を先に確かめる。有界閉区間$[t_0, t_1]$上の有界導関数をもつ$C^1$級弧$c$（$L_c := \max_{[t_0, t_1]}\lvert c'(t)\rvert < \infty$）は、区間を$m$等分すると各小区間の像が幅$\frac{2L_c(t_1 - t_0)}{m}$（直径$O_c(1/m)$、定数は$t_1 - t_0$と$L_c$にのみ依存）の小正方形で覆われ、面積和が$\frac{4L_c^2(t_1 - t_0)^2}{m} \to 0$となるため面積$0$である。$\partial\mathcal{F}_Y$は$4$本のこのような弧からなり面積$0$であり、$\mathcal{F}_Y$の縦断面は単一区間$[\sqrt{1 - x^2}, Y]$ゆえ$\mathcal{F}_Y$上の連続関数の$2$次元リーマン積分は先に定めた反復積分と一致する。

一方、非有界な$\mathcal{F}$では、$\gamma \in \Gamma$の下段が$(c, d)$で$c \ne 0$のとき$iy \in \mathcal{F}$（$y \ge 1$）に対して$\operatorname{Im}\bigl(\gamma(iy)\bigr) = \frac{y}{c^2 y^2 + d^2} \to 0$（$y \to +\infty$）となり、像$\gamma(\mathcal{F}) \subset \mathbb{H}$が実軸（密度$y^{-2}$が発散する境界）へいくらでも近づく。そのため、像が$\mathbb{H}$内のコンパクト領域にとどまり$c\tau + d$も$0$から離れる有限切断$\mathcal{F}_Y$上で変数変換を行う。

**ステップ1（有限個の像の折り畳み）.**
$Y \ge 1$と$\gamma \in \mathcal{R}$を固定する。$\gamma(\mathcal{F}_Y)$は$\mathbb{H}$内のコンパクト集合ゆえ、整数$N_{\gamma, Y} \in \mathbb{N}$を$N_{\gamma, Y} > \sup_{w \in \gamma(\mathcal{F}_Y)}\lvert\operatorname{Re}(w)\rvert + 1$と選ぶと$\lvert n\rvert > N_{\gamma, Y}$で$\mathcal{U} \cap T^{-n}\gamma(\mathcal{F}_Y) = \emptyset$となり境界の点も漏れない。各$\lvert n\rvert \le N_{\gamma, Y}$に対し

$$
\begin{aligned}
E_{\gamma, Y, n} &:= \left\{w \in \gamma(\mathcal{F}_Y) : n - \frac{1}{2} \le \operatorname{Re}(w) \le n + \frac{1}{2}\right\}, \\
\widetilde{E}_{\gamma, Y, n} &:= T^{-n}(E_{\gamma, Y, n}) = \mathcal{U} \cap T^{-n}\gamma(\mathcal{F}_Y)
\end{aligned}
$$

とおく。これらの各境界は、元の境界$\partial\mathcal{F}_Y$の滑らかな像と切断用の有限な縦線分（およびそれらの平行移動）の合併に含まれるため面積$0$である。よって$d\mu$の$\Gamma$不変性および$\psi(z + n) = \psi(z)$により、$\Phi = \psi$と$\Phi = \lvert\psi\rvert$の双方に対し

$$
\begin{aligned}
\iint_{\mathcal{F}_Y} \Phi(\gamma\tau)\,d\mu(\tau)
&= \iint_{\gamma(\mathcal{F}_Y)} \Phi(w)\,d\mu(w) \\
&= \sum_{\lvert n\rvert \le N_{\gamma, Y}} \iint_{\widetilde{E}_{\gamma, Y, n}} \Phi(z)\,d\mu(z)
\end{aligned}
$$

が成り立つ。

$\mathcal{F}_Y^\circ := \{\tau \in \mathcal{F}^\circ : \operatorname{Im}(\tau) < Y\}$とおく。異なる$(\gamma, n), (\gamma', n') \in \mathcal{R} \times \mathbb{Z}$の開内部$T^{-n}\gamma(\mathcal{F}_Y^\circ)$と$T^{-n'}\gamma'(\mathcal{F}_Y^\circ)$が点$z$を共有すれば、$\gamma^{-1}T^n z, (\gamma')^{-1}T^{n'} z \in \mathcal{F}^\circ$ゆえ<!--ref:modular-forms-theta#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](./ch47-lattice-theta-and-modular-forms.md#thm-47-1)<!--/ref-->(2)から$(\gamma')^{-1}T^{n' - n}\gamma = \pm I$、すなわち$T^{n' - n}\gamma = \pm\gamma'$となり、<!--ref:lattice-theta-poincare#lem-48-3|補題 {n}.3-->[補題 48.3](#lem-48-3)<!--/ref-->から$\gamma = \gamma'$および$n = n'$が従う。よって有限部分集合$\mathcal{R}_0 \subset \mathcal{R}$に対し

$$
D(\mathcal{R}_0, Y)
:= \bigcup_{\gamma \in \mathcal{R}_0} \bigcup_{\lvert n\rvert \le N_{\gamma, Y}} \widetilde{E}_{\gamma, Y, n}
\subset \mathcal{U}
$$

とおけば（$N_{\gamma, Y}$の選び方から全$n \in \mathbb{Z}$の和に等しいため$D(\mathcal{R}_0, Y)$は$\mathcal{R}_0$と$Y$の双方に関して単調増加である）、小片同士は面積$0$の境界でのみ交わり

$$
\sum_{\gamma \in \mathcal{R}_0} \iint_{\mathcal{F}_Y} \Phi(\gamma\tau)\,d\mu(\tau)
= \iint_{D(\mathcal{R}_0, Y)} \Phi(z)\,d\mu(z)
$$

が成立する。

**ステップ2（コンパクト長方形$\mathcal{U}_{a, b}$の有限被覆）.**
任意の$0 < a < b < \infty$をとる。$\mathcal{U}_{a, b}$上の各点$z = x + iy$に対し、<!--ref:modular-forms-theta#thm-47-1|第{n}章 定理 {n}.1-->[第47章 定理 47.1](./ch47-lattice-theta-and-modular-forms.md#thm-47-1)<!--/ref-->(1)より$w := gz \in \mathcal{F}$なる$g = \begin{pmatrix} a_0 & b_0 \\ c_0 & d_0 \end{pmatrix} \in \Gamma$がとれる。`(48.5)`より$\frac{\sqrt{3}}{2} \le \operatorname{Im}(w) = \frac{y}{(c_0 x + d_0)^2 + c_0^2 y^2}$であり、$c_0 = 0$なら$\lvert d_0\rvert = 1$より$\operatorname{Im}(w) = y \le b$、$c_0 \ne 0$なら分母$\ge y^2$より$\operatorname{Im}(w) \le \frac{1}{y} \le \frac{1}{a}$であるから、$Y_{a, b} := \max\bigl(1, b, \frac{1}{a}\bigr)$とおけば常に$w \in \mathcal{F}_{Y_{a, b}}$となる。

また$a \le y \le b$と$\lvert x\rvert \le \frac{1}{2}$から$c_0^2 a^2 \le \frac{2b}{\sqrt{3}}$および$(c_0 x + d_0)^2 \le \frac{2b}{\sqrt{3}}$が従うため、下段$(c_0, d_0) \in \mathbb{Z}^2$の候補は有限個に限られる。各$(c_0, d_0)$に固定した行列$g_{c_0, d_0} \in \Gamma$に対し<!--ref:lattice-theta-poincare#lem-48-3|補題 {n}.3-->[補題 48.3](#lem-48-3)<!--/ref-->(1)より$g = \pm T^m g_{c_0, d_0}$（$m \in \mathbb{Z}$）と書け、$\mathcal{U}_{a, b}$上での$\operatorname{Re}(g_{c_0, d_0} z)$の有界性と$\lvert\operatorname{Re}(g_{c_0, d_0} z) + m\rvert = \lvert\operatorname{Re}(gz)\rvert \le \frac{1}{2}$より$m$も有限通りに絞られる。よって$\mathcal{U}_{a, b}$を覆う行列$g$の有限集合$G_{a, b} \subset \Gamma$がとれる。

各$g \in G_{a, b}$に対し逆元を$g^{-1} = \pm T^{-n}\gamma$（$\gamma \in \mathcal{R},\ n \in \mathbb{Z}$）と表し、現れる$\gamma$の有限集合を$\mathcal{R}_{a, b} \subset \mathcal{R}$とおく。$z \in \mathcal{U}_{a, b}$と対応する$w = gz \in \mathcal{F}_{Y_{a, b}}$では$z = T^{-n}(\gamma w) \in \mathcal{U}$であるため、$\gamma w \in \gamma(\mathcal{F}_{Y_{a, b}})$かつ$\operatorname{Re}(\gamma w) = \operatorname{Re}(z) + n \in [n - \frac{1}{2}, n + \frac{1}{2}]$（よって$\lvert n\rvert \le \lvert\operatorname{Re}(\gamma w)\rvert + \frac{1}{2} < N_{\gamma, Y_{a, b}}$）が成り立つ。したがって$z \in \widetilde{E}_{\gamma, Y_{a, b}, n}$、すなわち$\mathcal{U}_{a, b} \subseteq D(\mathcal{R}_{a, b}, Y_{a, b})$を得る。

**ステップ3（極限移行）.**
任意の$\varepsilon > 0$をとる。$\iint_{\mathcal{U}}\lvert\psi\rvert\,d\mu < \infty$ゆえ、$\iint_{\mathcal{U}}\lvert\psi\rvert\,d\mu - \iint_{\mathcal{U}_{a, b}}\lvert\psi\rvert\,d\mu < \varepsilon$となる$0 < a < b < \infty$を選ぶ。すべての$Y \ge Y_{a, b}$と有限集合$\mathcal{R}_0 \supseteq \mathcal{R}_{a, b}$に対し$\mathcal{U}_{a, b} \subseteq D(\mathcal{R}_0, Y) \subset \mathcal{U}$が成り立つから、ステップ1の等式（$D(\mathcal{R}_0, Y) \subset \mathcal{U}_{a', b'}$なる十分大きい長方形で挟んで$a' \to 0+,\ b' \to +\infty$をとる）により$\Phi = \psi, \lvert\psi\rvert$の両方で

$$
\left\lvert \sum_{\gamma \in \mathcal{R}_0} \iint_{\mathcal{F}_Y} \Phi(\gamma\tau)\,d\mu(\tau)
- \iint_{\mathcal{U}} \Phi(z)\,d\mu(z)\right\rvert
\le \iint_{\mathcal{U}} \lvert\psi(z)\rvert\,d\mu(z)
- \iint_{\mathcal{U}_{a, b}} \lvert\psi(z)\rvert\,d\mu(z)
< \varepsilon
$$

が成り立つ。

一方、各$Y \ge 1$を固定すると$\mathcal{F}_Y$の双曲面積$\le \frac{\pi}{3}$と仮定$\sum_{\gamma \in \mathcal{R}}\sup_{\tau \in \mathcal{F}_Y}\lvert\psi(\gamma\tau)\rvert < \infty$より、$H_\Phi(\tau) := \sum_{\gamma \in \mathcal{R}}\Phi(\gamma\tau)$は$\mathcal{F}_Y$上一様収束する連続関数であり、

$$
\left\lvert \iint_{\mathcal{F}_Y} H_\Phi(\tau)\,d\mu(\tau)
- \sum_{\gamma \in \mathcal{R}_0} \iint_{\mathcal{F}_Y} \Phi(\gamma\tau)\,d\mu(\tau)\right\rvert
\le \frac{\pi}{3}\sum_{\gamma \in \mathcal{R} \setminus \mathcal{R}_0} \sup_{\tau \in \mathcal{F}_Y}\lvert\psi(\gamma\tau)\rvert
$$

は$\mathcal{R}_0$を増やすと$0$に収束する。よってすべての$Y \ge Y_{a, b}$で$\bigl\lvert\iint_{\mathcal{F}_Y} H_\Phi\,d\mu - \iint_{\mathcal{U}} \Phi\,d\mu\bigr\rvert \le \varepsilon$となり、$Y \to +\infty$をとれば$\Phi = \psi$から`(48.7)`が、$\Phi = \lvert\psi\rvert$から$\iint_{\mathcal{F}} H_{\lvert\psi\rvert}\,d\mu = \iint_{\mathcal{U}}\lvert\psi\rvert\,d\mu < \infty$が従う。とくに$\lvert H_\psi(\tau)\rvert \le H_{\lvert\psi\rvert}(\tau)$より$\iint_{\mathcal{F}}\lvert H_\psi(\tau)\rvert\,d\mu(\tau) \le \iint_{\mathcal{F}} H_{\lvert\psi\rvert}(\tau)\,d\mu(\tau) < \infty$（絶対収束）も成り立つ。$\blacksquare$

<!--ref:lattice-theta-poincare#lem-48-4|補題 {n}.4-->[補題 48.4](#lem-48-4)<!--/ref-->を$\langle P_m, f\rangle$へ適用する際、縦帯の底に近い領域での絶対可積分性<!--mn:mn-48-4-->は<!--ref:lattice-theta-poincare#lem-48-2|補題 {n}.2-->[補題 48.2](#lem-48-2)<!--/ref-->(2)の大域評価`(48.6)`によって保証される。これにより第$m$フーリエ係数の抽出公式と$S_k$の生成が同時に従う。

::: margin mn-48-4 | 縦帯の底における収束の仕組み | 縦帯の底に近い領域での絶対可積分性
基本領域$\mathcal{F}$は$y \ge \sqrt{3}/2$に浮いていますが、開展後の縦帯$\mathcal{U}$は実軸$y \to 0+$まで届きます。そこでは$e^{-2\pi m y} \to 1$となり指数減衰が効きませんが、$y^{k/2}\lvert f\rvert \le M_f$と測度$y^{-2}$を合わせた$y^{k/2 - 2}$が$k \ge 4$で非負べきになるため可積分性が保たれます。
:::

<a id="thm-48-4"></a>
> **定理 48.4（ピーターソンの係数抽出公式と$S_k$の生成）**
> 偶数$k \ge 4$および$m \in \mathbb{N}$に対して次が成り立つ。
>
> 1. **フーリエ係数の抽出公式**
>    任意の尖点形式$f(\tau) = \sum_{n=1}^\infty a_f(n)e(n\tau) \in S_k$に対し、
>
>    $$
>    \langle P_m, f\rangle
>    = \frac{\Gamma(k - 1)}{(4\pi m)^{k - 1}}\,a_f(m)
>    \tag{48.8}
>    $$
>
>    が成り立つ（ここで$\Gamma(k - 1) = (k - 2)!$）。
> 2. **ポアンカレ級数による$S_k$の生成**
>    $d := \lfloor k/12\rfloor$とおくと、有限集合$\{P_1, \dots, P_d\}$（したがって$\{P_m : m \in \mathbb{N}\}$全体）は$S_k$を張る（$d = 0$のときは空集合が零空間$\{0\}$を張るとみなす）。

**証明.** **(1)** $\psi(z) := \overline{e(mz)}\,f(z)\bigl(\operatorname{Im}(z)\bigr)^k$に対し<!--ref:lattice-theta-poincare#lem-48-4|補題 {n}.4-->[補題 48.4](#lem-48-4)<!--/ref-->の仮定を確かめる。各$Y \ge 1$では$\mathcal{F}_Y \subset V_{1/2, \sqrt{3}/2}$上の連続性より$B_Y := \max_{\tau \in \mathcal{F}_Y}\lvert f(\tau)\rvert y^k < \infty$であり、<!--ref:lattice-theta-poincare#thm-48-3|定理 {n}.3-->[定理 48.3](#thm-48-3)<!--/ref-->(1)の証明の評価から

$$
\begin{aligned}
\sum_{\gamma \in \mathcal{R}} \sup_{\tau \in \mathcal{F}_Y} \lvert\psi(\gamma\tau)\rvert
&= \sum_{\gamma \in \mathcal{R}} \sup_{\tau \in \mathcal{F}_Y} \left\lvert (c\tau + d)^{-k} e(m\,\gamma\tau) f(\tau) y^k\right\rvert \\
&\le B_Y \left(1 + \sum_{(c, d) \in \mathcal{C}_+} \sup_{\tau \in V_{1/2, \sqrt{3}/2}} \frac{1}{\lvert c\tau + d\rvert^k}\right) \\
&< \infty
\end{aligned}
$$

となる。また縦帯$\mathcal{U}$上では<!--ref:lattice-theta-poincare#lem-48-2|補題 {n}.2-->[補題 48.2](#lem-48-2)<!--/ref-->(2)の大域評価`(48.6)`（$y^{k/2}\lvert f(z)\rvert \le M_f$）より

$$
\begin{aligned}
\frac{\lvert\psi(x + iy)\rvert}{y^2}
&= e^{-2\pi m y}\bigl(y^{k/2}\lvert f(x + iy)\rvert\bigr)y^{k/2 - 2} \\
&\le M_f\,y^{k/2 - 2} e^{-2\pi m y}
\end{aligned}
$$

であり、$k \ge 4$（$k/2 - 2 \ge 0$）と$m \ge 1$から$\iint_{\mathcal{U}}\lvert\psi(z)\rvert\,d\mu(z) < \infty$が従う。

よって`(48.7)`を適用できる。各$y > 0$を固定すると<!--ref:lattice-theta-poincare#thm-48-3|定理 {n}.3-->[定理 48.3](#thm-48-3)<!--/ref-->(2)により$f(x + iy) = \sum_{n=1}^\infty a_f(n)e^{-2\pi n y}e(nx)$が$x \in [-\frac{1}{2}, \frac{1}{2}]$上一様収束するため、まず$x$方向の積分だけを<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->で項別計算すると、$\int_{-1/2}^{1/2} e\bigl((n - m)x\bigr)\,dx = \delta_{m, n}$より

$$
\begin{aligned}
\int_{-1/2}^{1/2} \psi(x + iy)\,dx
&= \sum_{n=1}^\infty a_f(n)\,y^k e^{-2\pi(m + n)y}\,\delta_{m, n} \\
&= a_f(m)\,y^k e^{-4\pi m y}
\end{aligned}
$$

を得る。続いて$y$について積分し、置換$t = 4\pi m y$と<!--ref:gamma-function#lem-12-1|第{n}章 補題 {n}.1-->[第12章 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->を用いると、

$$
\begin{aligned}
\langle P_m, f\rangle
&= \lim_{\substack{a \to 0+ \\ b \to +\infty}} \int_a^b a_f(m)\,y^{k - 2} e^{-4\pi m y}\,dy \\
&= \frac{a_f(m)}{(4\pi m)^{k - 1}} \int_0^\infty t^{k - 2} e^{-t}\,dt \\
&= \frac{\Gamma(k - 1)}{(4\pi m)^{k - 1}}\,a_f(m)
\end{aligned}
$$

となり`(48.8)`が示される。

**(2)** $W := \operatorname{span}_{\mathbb{C}}\{P_1, \dots, P_d\} \subseteq S_k$とおく。$S_k$は有限次元（<!--ref:modular-forms-theta#thm-47-4|第{n}章 定理 {n}.4-->[第47章 定理 47.4](./ch47-lattice-theta-and-modular-forms.md#thm-47-4)<!--/ref-->(2)）かつ<!--ref:lattice-theta-poincare#thm-48-2|定理 {n}.2-->[定理 48.2](#thm-48-2)<!--/ref-->(2)より$\langle\cdot, \cdot\rangle$は正定値エルミート内積ゆえ、$W$の正規直交基底$e_1, \dots, e_r$（$0 \le r \le d$）をとれる。任意の$g \in S_k$に対し$h := g - \sum_{j=1}^r \langle e_j, g\rangle e_j \in S_k$とおくと、全$1 \le m \le d$で$\langle P_m, h\rangle = 0$が成り立つ。すると(1)の`(48.8)`と$h \in S_k$から$a_h(0) = a_h(1) = \cdots = a_h(d) = 0$が従い、<!--ref:modular-forms-theta#thm-47-4|第{n}章 定理 {n}.4-->[第47章 定理 47.4](./ch47-lattice-theta-and-modular-forms.md#thm-47-4)<!--/ref-->(2)より$h = 0$、すなわち$g \in W$となって$S_k = W$を得る。$\blacksquare$

具体的な重さで$\{P_m\}_{m \ge 1}$の振る舞いを確かめよう。重さ$k = 12$では<!--ref:lattice-theta-poincare#thm-48-1|定理 {n}.1-->[定理 48.1](#thm-48-1)<!--/ref-->(3)より$S_{12} = \mathbb{C}\Delta$かつ$a_\Delta(1) = 1,\ a_\Delta(2) = -24$である。`(48.8)`に$f = \Delta,\ m = 1$を代入すれば$\langle P_1, \Delta\rangle = \frac{10!}{(4\pi)^{11}} > 0$となるから、無限級数の各項を直接計算することなく**$P_1 \ne 0$**および$S_{12} = \mathbb{C}P_1$が従う。

さらに$\dim_{\mathbb{C}} S_{12} = 1$より$P_2 = \lambda P_1$（$\lambda \in \mathbb{C}$）と表せるため、$\Delta$との内積で第$1$変数の反線形性を使うと

$$
\begin{aligned}
\overline{\lambda}\langle P_1, \Delta\rangle
&= \langle P_2, \Delta\rangle \\
&= \frac{10!}{(8\pi)^{11}}(-24) \\
&= -\frac{3}{256}\langle P_1, \Delta\rangle
\end{aligned}
$$

となる。よって実係数$\lambda = -\frac{3}{256}$が定まり、無限剰余類級数同士の間の比例関係

$$
P_2(\tau) = -\frac{3}{256}\,P_1(\tau) \qquad (k = 12)
$$

が得られる（重さ$16$での比例関係や、$2$次元となる最小の重さ$24$で$P_1, P_2$が線形独立になることは<!--ex:lattice-theta-poincare#exr-48-4|問題 {n}.4-->[問題 48.4](../exercises/ex48.md#exr-48-4)<!--/ex-->で調べる）。

次章<!--ch:hermitian-lattices-->[第49章](./ch49-hermitian-lattices-and-definite-unitary.md)<!--/ch-->では舞台をCM体上の正定値エルミート格子へ移し、エルミート双対とトレース双対がどう関係し、固定した局所同型類（属）の中に等長類が有限個しかないと言えるのかを証明する。

---

<a id="sec-48-5"></a>
## §48.5 演習問題

---

<a id="col-48-01"></a>
::: info 章末余白コラム：内積が取り出す係数
本章は$E_8$格子の長さの二乗$2n$のベクトル数を求める問い（二次形式による自然数の表現個数の問題）から出発し、尖点形式のフーリエ係数を内積で取り出す公式へ到達した。実はこの$2$つの主題は、ピーターソン自身の研究の歩みとも重なっている。

<!--ch:dedekind-hecke-->[第45章](./ch45-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->で登場したヘッケは、ピーターソンの博士論文の指導教員でもある。ピーターソンはハンブルクで二次形式による自然数の表現を主題として**1925年**に博士号を取得し、のちに**1939年**の論文[`[Pet1939]`](../references/bibliography.md#bib-pet1939)でモジュラー形式の空間に双曲面積に基づく内積を導入した。

実際、重さ$12$では尖点形式の成分が格子の表現個数そのものを左右する。たとえば$E_8$を$3$つ直交直和した階数$24$の偶自己双対格子$L_{24} := E_8 \oplus E_8 \oplus E_8$のテータ級数は$\theta_{L_{24}}(\tau) = \theta_{E_8}(\tau)^3 = E_4(\tau)^3 \in M_{12}$であり、長さの二乗が$2$の最短ベクトルは各成分の$240$本を合わせて$720$本ある。一方、$E_4(\tau)^3$のアイゼンシュタイン成分$E_{12}$の第$1$係数は<!--ex:lattice-theta-poincare#exr-48-2|問題 {n}.2-->[問題 48.2](../exercises/ex48.md#exr-48-2)<!--/ex-->で求める通り$\frac{65520}{691}$となり整数にすらならない。その非整数のずれを尖点形式成分$\frac{432000}{691}\Delta(\tau)$が埋めることで、$n \ge 1$のすべての殻のベクトル個数$\frac{65520}{691}\sigma_{11}(n) + \frac{432000}{691}a_\Delta(n)$が整数として実現される。

内積によって保型形式から算術的データを抽出する視点は、<!--ch:algebraic-automorphic-forms-->[第50章](./ch50-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->の質量重み付き内積や<!--ch:doubling-rallis-->[第56章](./ch56-doubling-method-and-rallis-formula.md)<!--/ch-->のラリス内積公式へと引き継がれる。
:::
