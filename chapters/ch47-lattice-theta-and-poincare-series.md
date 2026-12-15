# 第<!--chnum:lattice-theta-poincare-->47<!--/chnum-->章 アイゼンシュタイン級数とポアンカレ級数——$E_8$の点数とフーリエ係数

<!--ch:lattice-poisson-theta-->[第45章](./ch45-lattice-poisson-and-theta-series.md)<!--/ch-->では$8$次元の偶自己双対格子$E_8$について、長さの二乗が$2$の最短ベクトルを座標の組合せで数えて$240$本を得た。では長さの二乗が$4, 6, \dots, 2n$（$n \in \mathbb{N}$）の格子点は何本あるだろうか。実はすべての$n \ge 1$に対し、その本数は約数の$3$乗和$\sigma_3(n) = \sum_{d \mid n} d^3$の$240$倍、すなわち$n = 2$で$240(1^3 + 2^3) = 2160$本、$n = 3$で$240(1^3 + 3^3) = 6720$本になる。

座標の組合せを殻ごとに数えずに全係数が決まる理由は、<!--ch:modular-forms-theta-->[第46章](./ch46-lattice-theta-and-modular-forms.md)<!--/ch-->で偏角の原理（<!--ref:argument-products#thm-9-1|第{n}章 定理 {n}.1-->[第9章 定理 9.1](./ch09-argument-principle-and-rouche.md#thm-9-1)<!--/ref-->）から導いた$\dim M_4(\mathrm{SL}_2(\mathbb{Z})) = 1$にある。格子と無関係に定数項$1$の重さ$4$モジュラー形式（アイゼンシュタイン級数$E_4$）を構成できれば、定数項$1$だけで$\theta_{E_8} = E_4$が従い、最短ベクトル$240$本の比較で残りの全係数が定まる。

一方、重さ$12$以上で**尖点形式**（カスプ形式）の空間$S_k(\mathrm{SL}_2(\mathbb{Z}))$が現れると、定数項だけでは形式を区別できない。後半では双曲面積に基づくピーターソン内積とポアンカレ級数$P_m$を構成し、基本領域を縦帯へ開展する積分で第$m$フーリエ係数を取り出す公式を証明する。この枠組みは<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->の代数的保型形式と<!--ch:seesaw-theta-chains-->[第52章](../outline.md#ch-seesaw-theta-chains)<!--/ch-->のテータリフト鎖へつながる。

---

<a id="sec-47-1"></a>
## §47.1 $E_8$の点数と約数和

::: prereq
### 正則関数列と余接関数の部分分数展開 | <!--ref:identity-continuation#thm-7-3|第{n}章 §{n}.2 定理 {n}.3-->[第7章 §7.2 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->・<!--ref:infinite-products#prop-10-1|第{n}章 §{n}.2 命題 {n}.1-->[第10章 §10.2 命題 10.1](./ch10-infinite-products-and-sine.md#prop-10-1)<!--/ref-->
広義一様収束する正則関数列の極限の正則性と項別微分、および$\pi\cot(\pi z)$の部分分数展開。

### ゼータ級数の収束と正偶数の特殊値 | <!--ref:zeta-euler#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref-->・<!--ex:functional-equation#exr-13-1|第{n}章 問題 {n}.1-->[第13章 問題 13.1](../exercises/ex13.md#exr-13-1)<!--/ex-->
$s \le 1$での調和級数の発散、$s > 1$での収束、および$\zeta(6) = \pi^6/945$。

### 格子テータ級数と$E_8$格子 | <!--ref:lattice-poisson-theta#def-45-4|第{n}章 §{n}.3 定義 {n}.4-->[第45章 §45.3 定義 45.4](./ch45-lattice-poisson-and-theta-series.md#def-45-4)<!--/ref-->・<!--ref:lattice-poisson-theta#thm-45-4|§{n}.4 定理 {n}.4-->[§45.4 定理 45.4](./ch45-lattice-poisson-and-theta-series.md#thm-45-4)<!--/ref-->
偶格子の殻計数関数$r_L(n)$と$\theta_L(\tau)$、および$E_8$格子の偶自己双対性と$r_{E_8}(1) = 240$。

### モジュラー形式の判定と零点の位数公式 | <!--ref:modular-forms-theta#lem-46-1|第{n}章 §{n}.2 補題 {n}.1-->[第46章 §46.2 補題 46.1](./ch46-lattice-theta-and-modular-forms.md#lem-46-1)<!--/ref-->・<!--ref:modular-forms-theta#thm-46-3|§{n}.4 定理 {n}.3-->[§46.4 定理 46.3](./ch46-lattice-theta-and-modular-forms.md#thm-46-3)<!--/ref-->
生成元$T, S$の重さ$k$変換則と$u = e(\tau)$展開の正則性判定、および零点の位数公式。

### モジュラー形式空間の次元上界と$M_4$ | <!--ref:modular-forms-theta#thm-46-4|第{n}章 §{n}.4 定理 {n}.4-->[第46章 §46.4 定理 46.4](./ch46-lattice-theta-and-modular-forms.md#thm-46-4)<!--/ref-->
$M_k$の有限次元性、$S_k = \{0\}$（$k < 12$）、先頭$\lfloor k/12\rfloor + 1$係数による決定、および$\dim M_4 = 1$。
:::

<!--ref:lattice-poisson-theta#def-45-4|第{n}章 定義 {n}.4-->[第45章 定義 45.4](./ch45-lattice-poisson-and-theta-series.md#def-45-4)<!--/ref-->および<!--ref:lattice-poisson-theta#thm-45-4|定理 {n}.4-->[定理 45.4](./ch45-lattice-poisson-and-theta-series.md#thm-45-4)<!--/ref-->より、偶格子$(L, B)$に対し$Q(x) = \frac{1}{2}B(x, x) \in \mathbb{Z}_{\ge 0}$の殻計数関数を$r_L(n) := \#\{x \in L : Q(x) = n\}$とおくと、テータ級数$\theta_L(\tau) = 1 + \sum_{n=1}^\infty r_L(n)u^n$（$u = e(\tau) = e^{2\pi i\tau},\ \tau \in \mathbb{H}$）が定まり、とくに$\theta_{E_8} \in M_4(\mathrm{SL}_2(\mathbb{Z}))$かつ$r_{E_8}(1) = 240$が成り立つ。

以下、本書では$\Gamma := \mathrm{SL}_2(\mathbb{Z})$、$M_k := M_k(\Gamma)$、$S_k := S_k(\Gamma)$と略記する。また自然数$n \in \mathbb{N}$と非負整数$r \in \mathbb{Z}_{\ge 0}$に対し、約数べき和を$\sigma_r(n) := \sum_{d \mid n} d^r$と定める（$r = 1$の$\sigma_1(n)$と整合する）。

$\dim M_4 = 1$を活用して$\theta_{E_8}$を特定するには、格子とは別の経路で定数項$1$の重さ$4$モジュラー形式を作る必要がある。$\tau \in \mathbb{H}$を$(a\tau + b)^{-k}$の形で$(a, b) \in \mathbb{Z}^2 \setminus \{(0, 0)\}$全体にわたって足し上げれば、和の添字の入れ替えで$T, S$の変換則が保たれると期待できる。

この級数の構成と$E_8$への応用は、ザギエの講義録[`[ZagMF]`](../references/bibliography.md#bib-zagmf) Proposition 12 直後およびミルンの講義録[`[MilneMF]`](../references/bibliography.md#bib-milnemf) §§3–4 の記述に沿う。なお[`[MilneMF]`](../references/bibliography.md#bib-milnemf) Proposition 4.7 では級数$G_k$が指数$2k$（重さ$2k$）を表すのに対し、本書では指数そのもの$k$を重さと呼ぶ（また以下で定義する重さ$8$の級数$E_8(\tau)$は$8$次元格子$E_8$とは別の対象である）。

<a id="def-47-1"></a>
> **定義 47.1（アイゼンシュタイン級数$G_k(\tau)$と正規化級数$E_k(\tau)$）**
> 偶数$k \ge 4$と$\tau \in \mathbb{H}$に対して、非零整数格子点の和（収束は<!--ref:lattice-theta-poincare#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref-->で示す）を
>
> $$
> \begin{aligned}
> G_k(\tau) &:= \sum_{(a, b) \in \mathbb{Z}^2}^{\prime} \frac{1}{(a\tau + b)^k}, \\
> E_k(\tau) &:= \frac{G_k(\tau)}{2\zeta(k)}
> \end{aligned}
> $$
>
> と定め、それぞれ重さ$k$の**アイゼンシュタイン級数**（Eisenstein series）および**正規化アイゼンシュタイン級数**という（$\sum^{\prime}$は$(a, b) \ne (0, 0)$を走る和であり、$\zeta(k) = \sum_{n=1}^\infty n^{-k} > 1$）。

<!--ref:lattice-theta-poincare#def-47-1|定義 {n}.1-->[定義 47.1](#def-47-1)<!--/ref-->で偶数$k \ge 4$に限る理由は$2$つある。奇数$k$では$(-a, -b)$と$(a, b)$の項が打ち消し合って和が恒等的に消え、$k = 2$では絶対収束そのものが破綻してしまう<!--mn:mn-47-1-->。

::: margin mn-47-1 | 重さ2の級数を除外する理由 | 絶対収束そのものが破綻してしまう
$k = 2$では級数が絶対収束しないため、内側和と外側和の順序を変えると$S$変換の値がずれてモジュラー形式になりません。$k \ge 4$では半帯領域上で絶対かつ一様に収束するため、添字の並べ替えとフーリエ展開の計算がそのまま正当化できます。
:::

実際、$\tau \in \mathbb{H}$を固定し、正方形の殻$S_M := \{(a, b) \in \mathbb{Z}^2 : \max(\lvert a\rvert, \lvert b\rvert) = M\}$（$M \in \mathbb{N}$）を数えると、辺上の格子点数は$(2M + 1)^2 - (2M - 1)^2 = 8M$個ある。任意の$(a, b) \in S_M$で$\lvert a\tau + b\rvert \le \lvert a\rvert\lvert\tau\rvert + \lvert b\rvert \le (\lvert\tau\rvert + 1)M$ゆえ、$k = 2$の絶対値和は

$$
\begin{aligned}
\sum_{(a, b) \in S_M} \frac{1}{\lvert a\tau + b\rvert^2}
&\ge \frac{8M}{(\lvert\tau\rvert + 1)^2 M^2} \\
&= \frac{8}{(\lvert\tau\rvert + 1)^2 M}
\end{aligned}
$$

となり、<!--ref:zeta-euler#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref--> (1)の調和級数の発散から$\sum^{\prime}_{(a, b)}\lvert a\tau + b\rvert^{-2} = +\infty$となる（したがって本書では重さ$2$の正規化級数$E_2$は扱わない）。

$G_k(\tau)$（$k \ge 4$）のフーリエ展開を求めるため、$a \ge 1$を固定した内側の周期格子和$\sum_{b \in \mathbb{Z}}(z + b)^{-k}$（$z = a\tau \in \mathbb{H}$）を計算したい。<!--ref:infinite-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-infinite-products-and-sine.md#prop-10-1)<!--/ref-->の$\pi\cot(\pi z)$の部分分数展開を複素指数表示と比べ、$k - 1$回微分して負べき和を導こう。

<a id="lem-47-1"></a>
> **補題 47.1（余接関数の高階微分と周期格子和のフーリエ展開）**
> 任意の整数$k \ge 2$とすべての$z \in \mathbb{H}$に対して、次が成り立つ：
>
> $$
> \sum_{b \in \mathbb{Z}} \frac{1}{(z + b)^k}
> = \frac{(-2\pi i)^k}{(k - 1)!}\sum_{m=1}^\infty m^{k - 1} e(mz).
> \tag{47.1}
> $$
>
> ここで両辺の無限和は$\mathbb{H}$上で絶対かつ広義一様収束する。

**証明.** <!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref--> (2)より$\mathbb{H}$上の点$z$（$\operatorname{Im}(z) > 0$ゆえ$z \notin \mathbb{Z}$）に対し$u := e(z) = e^{2\pi i z}$は$\lvert u\rvert = e^{-2\pi\operatorname{Im}(z)} < 1$を満たす。したがって$\frac{u + 1}{u - 1} = -1 - 2\sum_{m=1}^\infty u^m$となり、$\mathbb{H}$内の任意のコンパクト集合$K$上では$y_0 := \min_{z \in K}\operatorname{Im}(z) > 0$ゆえ$\lvert u\rvert \le e^{-2\pi y_0} < 1$となって、

$$
\pi\cot(\pi z)
= \pi i\,\frac{u + 1}{u - 1}
= -\pi i - 2\pi i\sum_{m=1}^\infty e(mz)
$$

は$\mathbb{H}$上で広義一様収束する。他方、<!--ref:infinite-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-infinite-products-and-sine.md#prop-10-1)<!--/ref-->より

$$
\pi\cot(\pi z)
= \frac{1}{z} + \sum_{b=1}^\infty \left(\frac{1}{z - b} + \frac{1}{z + b}\right)
$$

も$\mathbb{H} \subset \mathbb{C} \setminus \mathbb{Z}$上で広義一様収束する正則関数項級数である。

<!--ref:identity-continuation#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref--> (2)により両辺を$z$に関して$k - 1$回（合計$k - 1$階）項別微分できる。まず右辺側（指数級数）の微分では定数$-\pi i$が消え、$\frac{d^{k - 1}}{dz^{k - 1}} e(mz) = (2\pi i m)^{k - 1} e(mz)$より

$$
\frac{d^{k - 1}}{dz^{k - 1}}\bigl(\pi\cot(\pi z)\bigr)
= -(2\pi i)^k \sum_{m=1}^\infty m^{k - 1} e(mz)
$$

を得る（各$K$上$\sum m^{k - 1} e^{-2\pi m y_0} < \infty$で絶対・一様収束）。次に左辺側（部分分数）の微分では$\frac{d^{k - 1}}{dz^{k - 1}}(z \pm b)^{-1} = (-1)^{k - 1}(k - 1)!(z \pm b)^{-k}$となるため、

$$
\frac{d^{k - 1}}{dz^{k - 1}}\bigl(\pi\cot(\pi z)\bigr)
= (-1)^{k - 1}(k - 1)!\left(\frac{1}{z^k} + \sum_{b=1}^\infty \left(\frac{1}{(z - b)^k} + \frac{1}{(z + b)^k}\right)\right)
$$

が成り立つ。

$z \in K$に対し$\lvert z \pm b\rvert \ge \lvert b\rvert - \max_{w \in K}\lvert w\rvert$および$k \ge 2$より$\sum_{b \in \mathbb{Z}}\lvert z + b\rvert^{-k}$は$K$上一様収束（絶対収束）するため、項の順序をまとめて$(-1)^{k - 1}(k - 1)!$で割ると、係数$\frac{-(2\pi i)^k}{(-1)^{k - 1}(k - 1)!} = \frac{(-2\pi i)^k}{(k - 1)!}$が得られ、`(47.1)`が成立する。$\blacksquare$

たとえば$k = 4$（$3$回微分）では、`(47.1)`から$\sum_{b \in \mathbb{Z}}(z + b)^{-4} = \frac{(2\pi)^4}{6}\sum_{m=1}^\infty m^3 e(mz)$が得られる。次に<!--ref:lattice-theta-poincare#lem-47-1|補題 {n}.1-->[補題 47.1](#lem-47-1)<!--/ref-->と<!--ch:modular-forms-theta-->[第46章](./ch46-lattice-theta-and-modular-forms.md)<!--/ch-->の次元上界を結びつけ、$G_k, E_k$の収束・展開から$E_8$格子の全殻計数公式および重さ$12$の尖点形式$\Delta$の性質までを段階ごとに示そう。

<a id="thm-47-1"></a>
> **定理 47.1（アイゼンシュタイン級数・$E_8$の点数公式と判別式形式$\Delta$）**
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
>    \tag{47.2}
>    $$
>
>    （ただし$c_k := \frac{(-2\pi i)^k}{(k - 1)!\,\zeta(k)}$）が成り立ち、さらに$M_k = \mathbb{C}E_k \oplus S_k$と直和分解される。
> 2. **$E_8$格子の全殻計数公式**
>    $\mathbb{H}$全体で$\theta_{E_8}(\tau) = E_4(\tau)$が成り立つ。さらに$\zeta(4)$の値を仮定せず$r_{E_8}(1) = 240$との比較から$c_4 = 240$および
>
>    $$
>    r_{E_8}(n) = 240\,\sigma_3(n) \qquad (\forall n \in \mathbb{N})
>    \tag{47.3}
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
>    \tag{47.4}
>    $$
>
>    は$\Delta \in S_{12}$を満たして$S_{12} = \mathbb{C}\Delta$（したがって$M_{12} = \mathbb{C}E_{12} \oplus \mathbb{C}\Delta$）を与え、さらにすべての$\tau \in \mathbb{H}$に対して$\Delta(\tau) \ne 0$が成り立つ。

**証明.** **(1)** $A > 0,\ y_0 > 0$と$\tau = x + iy \in V_{A, y_0}$をとる。$\mathbb{Z}^2 \setminus \{(0, 0)\}$の点$(a, b)$について、$M := \max(\lvert a\rvert, \lvert b\rvert) \ge 1$とおくと次の下界が得られる。

$\lvert a\rvert \ge \frac{\lvert b\rvert}{2(A + 1)}$のときは$\lvert a\tau + b\rvert \ge \lvert\operatorname{Im}(a\tau + b)\rvert = \lvert a\rvert y \ge \lvert a\rvert y_0$であり、$M = \lvert a\rvert$または$M = \lvert b\rvert$のいずれでも$\lvert a\rvert \ge \frac{M}{2(A + 1)}$ゆえ$\lvert a\tau + b\rvert \ge \frac{y_0}{2(A + 1)}M$となる。他方$\lvert a\rvert < \frac{\lvert b\rvert}{2(A + 1)}$のときは$M = \lvert b\rvert$であり、$\lvert ax\rvert \le \lvert a\rvert A < \frac{A}{2(A + 1)}\lvert b\rvert \le \frac{1}{2}\lvert b\rvert$より$\lvert a\tau + b\rvert \ge \lvert ax + b\rvert \ge \lvert b\rvert - \lvert ax\rvert \ge \frac{1}{2}M$が成り立つ。したがって$c_{A, y_0} := \min\bigl(\frac{y_0}{2(A + 1)}, \frac{1}{2}\bigr) > 0$とおけば、すべての$\tau \in V_{A, y_0}$と$(a, b) \in S_M$で

$$
\lvert a\tau + b\rvert \ge c_{A, y_0}\,M
$$

が成り立つ。各殻$S_M$に$8M$個の点があるから、偶数$k \ge 4$（$k - 1 \ge 3$）について

$$
\begin{aligned}
\sum_{(a, b) \in \mathbb{Z}^2}^{\prime} \sup_{\tau \in V_{A, y_0}} \frac{1}{\lvert a\tau + b\rvert^k}
&\le \sum_{M=1}^\infty \frac{8M}{c_{A, y_0}^k M^k} \\
&= \frac{8}{c_{A, y_0}^k}\,\zeta(k - 1) < \infty
\end{aligned}
$$

を得る。$\mathbb{H}$内の任意のコンパクト集合はある$V_{A, y_0}$に含まれるため、ワイエルシュトラスのM判定法と<!--ref:identity-continuation#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref--> (2)より$G_k(\tau)$は$V_{A, y_0}$上絶対かつ一様収束し、$\mathbb{H}$上で正則である。

絶対収束のおかげで級数の項を自由に並べ替えられる。$\tau \mapsto \tau + 1$では$(a, b) \mapsto (a, a + b)$が$\mathbb{Z}^2 \setminus \{(0, 0)\}$上の全単射をなすため$G_k(\tau + 1) = G_k(\tau)$となる。また$\tau \mapsto -1/\tau$では$(a, b) \mapsto (b, -a)$の全単射と$k$が偶数であること（$(-1)^k = 1$）から、

$$
\begin{aligned}
G_k\!\left(-\frac{1}{\tau}\right)
&= \sum_{(a, b) \in \mathbb{Z}^2}^{\prime} \frac{\tau^k}{(-a + b\tau)^k} \\
&= \tau^k \sum_{(b, -a) \in \mathbb{Z}^2}^{\prime} \frac{1}{(b\tau + (-a))^k} \\
&= \tau^k G_k(\tau)
\end{aligned}
$$

が成り立つ。

次に$G_k(\tau)$を$a = 0$の項と$a \ne 0$の項に分ける。$a = 0$からは$\sum_{b \ne 0} b^{-k} = 2\zeta(k)$（$k$が偶数）が生じる。$a \ne 0$では$(-a, -b)$が$(a, b)$と同じ値を与えるため$a \ge 1$の和の$2$倍となり、各$a \ge 1$で$a\tau \in \mathbb{H}$へ<!--ref:lattice-theta-poincare#lem-47-1|補題 {n}.1-->[補題 47.1](#lem-47-1)<!--/ref-->を適用すると、

$$
G_k(\tau)
= 2\zeta(k) + \frac{2(-2\pi i)^k}{(k - 1)!}\sum_{a=1}^\infty \sum_{m=1}^\infty m^{k - 1} e(am\tau)
$$

となる。

ここで$n = am$ごとに項をまとめるため絶対収束を確かめよう。各$n \in \mathbb{N}$で$n = am$となる組$(a, m)$は高々$n$個かつ$m^{k - 1} \le n^{k - 1}$ゆえ、$y = \operatorname{Im}(\tau) > 0$に対し絶対値の和は$\sum_{n=1}^\infty n^k e^{-2\pi n y}$で抑えられ、$e^{\pi n y} \ge \frac{(\pi n y)^{k + 2}}{(k + 2)!}$より$n^k e^{-2\pi n y} \le \frac{(k + 2)!}{(\pi y)^{k + 2}}\,n^{-2}$となって収束する。よって$n = am$で括り直すことができ、$\sum_{m \mid n} m^{k - 1} = \sigma_{k - 1}(n)$から`(47.2)`の上段および$2\zeta(k)$で割った下段が従う。

さらに任意の$r \in (0, 1)$に対し$y_0 := -\frac{\log r}{2\pi} > 0$とおくと、$\lvert u\rvert \le r$で$\sigma_{k - 1}(n)\lvert u\rvert^n \le n^k e^{-2\pi n y_0}$となりべき級数$1 + c_k\sum_{n=1}^\infty \sigma_{k - 1}(n)u^n$は開円板$D(0, 1)$全体で絶対かつ広義一様収束して正則である。ゆえに<!--ref:modular-forms-theta#lem-46-1|第{n}章 補題 {n}.1-->[第46章 補題 46.1](./ch46-lattice-theta-and-modular-forms.md#lem-46-1)<!--/ref-->から$G_k, E_k \in M_k$が従う。任意の$f \in M_k$は$f - a_0(f)E_k \in S_k$を満たし、かつ$\mathbb{C}E_k \cap S_k = \{0\}$（$E_k$の定数項は$1 \ne 0$）ゆえ直和分解$M_k = \mathbb{C}E_k \oplus S_k$が成り立つ。

**(2)** <!--ref:lattice-poisson-theta#thm-45-4|第{n}章 定理 {n}.4-->[第45章 定理 45.4](./ch45-lattice-poisson-and-theta-series.md#thm-45-4)<!--/ref-->および<!--ref:modular-forms-theta#thm-46-2|第{n}章 定理 {n}.2-->[第46章 定理 46.2](./ch46-lattice-theta-and-modular-forms.md#thm-46-2)<!--/ref-->・<!--ref:modular-forms-theta#thm-46-4|定理 {n}.4-->[定理 46.4](./ch46-lattice-theta-and-modular-forms.md#thm-46-4)<!--/ref--> (1), (3)より$\theta_{E_8} \in M_4$、$S_4 = \{0\}$、および$\dim M_4 = 1$が成り立つ。(1)より$E_4 \in M_4$かつ$a_0(E_4) = 1 = a_0(\theta_{E_8})$ゆえ、差$\theta_{E_8} - E_4 \in S_4 = \{0\}$、すなわち$\mathbb{H}$全体で$\theta_{E_8}(\tau) = E_4(\tau)$である。

$u = e(\tau) \in D(0, 1)$のべき級数係数の一意性から全$n \in \mathbb{N}$で$r_{E_8}(n) = c_4\sigma_3(n)$が成り立ち、とくに$k = 4$の`(47.2)`は$G_4(\tau) = 2\zeta(4) + \frac{(2\pi)^4}{3}\sum_{n=1}^\infty \sigma_3(n)u^n$である。$n = 1$で$\sigma_3(1) = 1$と$r_{E_8}(1) = 240$を比べれば$c_4 = 240$が定まって`(47.3)`が従い、同時に$240 = \frac{(2\pi)^4}{3!\,\zeta(4)}$を解けば$\zeta(4) = \frac{\pi^4}{90}$も得られる。

**(3)** $k = 6$の定数は$(-2\pi i)^6 = -(2\pi)^6 < 0$かつ$\zeta(6) > 0$ゆえ$c_6 < 0$となる。<!--ex:functional-equation#exr-13-1|第{n}章 問題 {n}.1-->[第13章 問題 13.1](../exercises/ex13.md#exr-13-1)<!--/ex--> (2)（あるいは<!--ex:infinite-products#exr-10-4|第{n}章 問題 {n}.4-->[第10章 問題 10.4](../exercises/ex10.md#exr-10-4)<!--/ex--> (3)）で得た$\zeta(6) = \frac{\pi^6}{945}$を代入すれば、

$$
\begin{aligned}
c_6
&= \frac{-(2\pi)^6}{5!\,\zeta(6)} \\
&= -\frac{64\pi^6}{120 \cdot (\pi^6/945)} \\
&= -504
\end{aligned}
$$

となる。$E_4^3, E_6^2 \in M_{12}$の展開から$1728$で割った$\Delta := (E_4^3 - E_6^2)/1728$の最初の項を確認しよう。$\sigma_3(2) = 9,\ \sigma_5(2) = 33$を用いて計算すると、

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

となり、$u^1$の係数の差は$720 - (-1008) = 1728 > 0$（$c_4 > 0$と$c_6 < 0$の異符号性により相殺しない）、$u^2$の係数の差は$179280 - 220752 = -41472 = -24 \times 1728$である。よって$1728$で割った$\Delta$は`(47.4)`の展開をもち、とくに$\Delta \in S_{12} \setminus \{0\}$かつ$\operatorname{ord}_\infty(\Delta) = 1$である。

<!--ref:modular-forms-theta#thm-46-4|第{n}章 定理 {n}.4-->[第46章 定理 46.4](./ch46-lattice-theta-and-modular-forms.md#thm-46-4)<!--/ref--> (2)より$\dim S_{12} \le \lfloor 12/12\rfloor = 1$ゆえ$S_{12} = \mathbb{C}\Delta$であり、(1)から$M_{12} = \mathbb{C}E_{12} \oplus \mathbb{C}\Delta$を得る。最後に$k = 12$の$\Delta$へ<!--ref:modular-forms-theta#thm-46-3|第{n}章 定理 {n}.3-->[第46章 定理 46.3](./ch46-lattice-theta-and-modular-forms.md#thm-46-3)<!--/ref-->（零点の位数公式）を適用すると、

$$
\operatorname{ord}_\infty(\Delta)
+ \frac{1}{2}\operatorname{ord}_i(\Delta)
+ \frac{1}{3}\operatorname{ord}_\rho(\Delta)
+ \sum_{[p]}^{\prime}\operatorname{ord}_p(\Delta)
= \frac{12}{12} = 1
$$

となる。すでに$\operatorname{ord}_\infty(\Delta) = 1$であり、$\Delta$は$\mathbb{H}$上正則ゆえ残りの各位数はすべて非負整数であるから、それらはすべて$0$でなければならない。したがって$\Delta$は基本領域$\mathcal{F}$上に零点をもたず、<!--ref:modular-forms-theta#lem-46-2|第{n}章 補題 {n}.2-->[第46章 補題 46.2](./ch46-lattice-theta-and-modular-forms.md#lem-46-2)<!--/ref-->の軌道不変性より$\mathbb{H}$全体で$\Delta(\tau) \ne 0$である。$\blacksquare$

公式`(47.3)`に$n = 2$（長さの二乗$4$）と$n = 3$（長さの二乗$6$）を代入すると、それぞれ$r_{E_8}(2) = 240(1 + 2^3) = 2160$本および$r_{E_8}(3) = 240(1 + 3^3) = 6720$本が求まる。<!--ex:lattice-poisson-theta#exr-45-2|第{n}章 問題 {n}.2-->[第45章 問題 45.2](../exercises/ex45.md#exr-45-2)<!--/ex-->で座標の組合せから数え上げた第$2$殻の$2160$本が、重さ$4$モジュラー形式空間の$1$次元性と$r_{E_8}(1) = 240$本だけから座標の組合せを再び数えずに再現された。

しかし定数項だけで全係数を決める手法が通用するのは$S_k = \{0\}$の場合に限られる。重さ$12$では$S_{12} = \mathbb{C}\Delta$という新たな自由度が現れ、$\Delta$の定数項は$0$であるため、定数項だけでは$E_{12}$と$\Delta$の成分を分けられない（重さ$8$と$12$の対比およびラマヌジャンの合同式は<!--ex:lattice-theta-poincare#exr-47-2|問題 {n}.2-->[問題 47.2](../exercises/ex47.md#exr-47-2)<!--/ex-->で調べる）。尖点形式空間$S_k$の中で任意の$f$から第$m$フーリエ係数$a_f(m)$を抜き出すには、$S_k$上の内積が必要になる。

---

<a id="sec-47-2"></a>
## §47.2 ピーターソン内積

::: prereq
### コーシー＝リーマンの方程式と一致の定理 | <!--ref:complex-powers#thm-5-1|第{n}章 §{n}.2 定理 {n}.1-->[第5章 §5.2 定理 5.1](./ch05-holomorphic-and-complex-powers.md#thm-5-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->
正則写像の実ヤコビ行列式$\lvert f'(z)\rvert^2$と、空でない開部分集合上で消える正則関数の恒等零性。

### 除去可能特異点と零点の因数分解 | <!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->
有界な孤立特異点の正則延長（$u = 0$での零点の分離）。

### 広義リーマン積分と絶対収束 | <!--ref:improper-schwartz#def-17-1|第{n}章 §{n}.1 定義 {n}.1-->[第17章 §17.1 定義 17.1](./ch17-improper-integrals-and-schwartz-space.md#def-17-1)<!--/ref-->
無限領域上の広義リーマン積分の絶対収束と、単調収束性による複素積分の存在。

### モジュラー群の基本領域と尖点形式 | <!--ref:modular-forms-theta#thm-46-1|第{n}章 §{n}.1 定理 {n}.1-->[第46章 §46.1 定理 46.1](./ch46-lattice-theta-and-modular-forms.md#thm-46-1)<!--/ref-->・<!--ref:modular-forms-theta#def-46-2|§{n}.2 定義 {n}.2-->[§46.2 定義 46.2](./ch46-lattice-theta-and-modular-forms.md#def-46-2)<!--/ref-->
閉基本領域$\mathcal{F}$による被覆性と内点の$\Gamma$-非同値性、および$M_k, S_k$の定義。
:::

区間$[0, 1]$上の有限フーリエ和$g(x) = \sum_{n=1}^N a_n e(nx)$で第$m$係数$a_m$を取り出したいとき、単一波$e_m(x) := e(mx)$とのエルミート内積$\int_0^1 \overline{e_m(x)}\,g(x)\,dx = a_m$をとれば、直交性から他の項が消えて$a_m$だけが残る。本書では内積を一貫して**第$1$変数に関して反線形・第$2$変数に関して線形**に定める。

この仕組みを上半平面$\mathbb{H}$上の重さ$k$モジュラー形式へ移すには、積分する領域と測度が$\Gamma = \mathrm{SL}_2(\mathbb{Z})$の作用で不変になるよう調整する必要がある。そこでまず$\mathrm{SL}_2(\mathbb{R})$の作用のもとでの虚部と面積要素の変換則を確かめよう。

任意の行列$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{R})$（$ad - bc = 1$）と$\tau = x + iy \in \mathbb{H}$に対し、$w := \gamma\tau = x' + iy'$とおく。直接の計算から

$$
\begin{aligned}
\operatorname{Im}(\gamma\tau)
&= \frac{1}{2i}\left(\frac{a\tau + b}{c\tau + d} - \frac{a\overline{\tau} + b}{c\overline{\tau} + d}\right) \\
&= \frac{(ad - bc)(\tau - \overline{\tau})}{2i\lvert c\tau + d\rvert^2} \\
&= \frac{y}{\lvert c\tau + d\rvert^2}
\end{aligned}
\tag{47.5}
$$

が成り立つ。一方、正則写像$\tau \mapsto \gamma\tau$の複素導関数は$(\gamma\tau)' = \frac{a(c\tau + d) - c(a\tau + b)}{(c\tau + d)^2} = \frac{1}{(c\tau + d)^2}$であるから、<!--ref:complex-powers#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](./ch05-holomorphic-and-complex-powers.md#thm-5-1)<!--/ref--> (1)（コーシー＝リーマンの方程式）を用いると実座標$(x, y) \mapsto (x', y')$のヤコビ行列式は

$$
\begin{aligned}
\det\frac{\partial(x', y')}{\partial(x, y)}
&= \left(\frac{\partial x'}{\partial x}\right)^2 + \left(\frac{\partial y'}{\partial x}\right)^2 \\
&= \lvert(\gamma\tau)'\rvert^2 \\
&= \frac{1}{\lvert c\tau + d\rvert^4} > 0
\end{aligned}
$$

となる。この式と`(47.5)`から$\frac{dx'\,dy'}{(y')^2} = \frac{\lvert c\tau + d\rvert^{-4}\,dx\,dy}{y^2\lvert c\tau + d\rvert^{-4}} = \frac{dx\,dy}{y^2}$が得られ、**双曲面積要素**$\frac{dx\,dy}{y^2}$は$\mathrm{SL}_2(\mathbb{R})$の作用で不変に保たれる。

さらに$f, g \in M_k$（整数$k \ge 0$）に対し$H_{f, g}(\tau) := \overline{f(\tau)}\,g(\tau)\,y^k$（$y = \operatorname{Im}(\tau)$）とおくと、任意の$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \Gamma$と$\tau \in \mathbb{H}$に対して

$$
H_{f, g}(\gamma\tau)
= \overline{(c\tau + d)^k f(\tau)}\,(c\tau + d)^k g(\tau)\,\frac{y^k}{\lvert c\tau + d\rvert^{2k}}
= H_{f, g}(\tau)
$$

となり、被積分関数$H_{f, g}(\tau)\,\frac{dx\,dy}{y^2}$は$\Gamma$不変である。$\mathbb{H}$全体で積分すると無限個の$\Gamma$-軌道上で同じ値が足されて発散するため（たとえば定数関数$1$でも$\mathbb{H}$全体は無限面積をもつ）、基本領域の上で積分する。

ここで閉基本領域$\mathcal{F} = \{\tau = x + iy \in \mathbb{H} : \lvert x\rvert \le \frac{1}{2},\ x^2 + y^2 \ge 1\}$は$\infty$を含まず、最小の虚部は$\frac{\sqrt{3}}{2}$である（<!--ref:modular-forms-theta#def-46-1|第{n}章 定義 {n}.1-->[第46章 定義 46.1](./ch46-lattice-theta-and-modular-forms.md#def-46-1)<!--/ref-->）。各$Y \ge 1$に対し高さ$Y$で切断したコンパクト領域

$$
\mathcal{F}_Y := \{\tau = x + iy \in \mathcal{F} : y \le Y\}
= \left\{x + iy : -\frac{1}{2} \le x \le \frac{1}{2},\ \sqrt{1 - x^2} \le y \le Y\right\}
$$

を導入し、$\mathcal{F}$上の連続関数$\Phi$の積分を切断領域上の反復リーマン積分

$$
\iint_{\mathcal{F}_Y} \Phi(\tau)\,\frac{dx\,dy}{y^2}
:= \int_{-1/2}^{1/2} \left(\int_{\sqrt{1 - x^2}}^{Y} \Phi(x + iy)\,\frac{dy}{y^2}\right)dx
$$

および$Y \to +\infty$の極限$\iint_{\mathcal{F}} \Phi(\tau)\,\frac{dx\,dy}{y^2} := \lim_{Y \to +\infty} \iint_{\mathcal{F}_Y} \Phi(\tau)\,\frac{dx\,dy}{y^2}$として定める。$\lim_{Y \to +\infty} \iint_{\mathcal{F}_Y}\lvert\Phi(\tau)\rvert\,\frac{dx\,dy}{y^2} < \infty$のとき積分は絶対収束するといい、<!--ref:improper-schwartz#def-17-1|第{n}章 定義 {n}.1-->[第17章 定義 17.1](./ch17-improper-integrals-and-schwartz-space.md#def-17-1)<!--/ref-->直後の単調収束性と同様に実部・虚部を正負分解すれば元の広義積分も有限極限をもつ。

練習として$\Phi(\tau) \equiv 1$を計算すると、$x = \sin\theta$（$-\frac{\pi}{6} \le \theta \le \frac{\pi}{6}$）と置換して

$$
\begin{aligned}
\iint_{\mathcal{F}_Y} \frac{dx\,dy}{y^2}
&= \int_{-1/2}^{1/2} \left(\frac{1}{\sqrt{1 - x^2}} - \frac{1}{Y}\right)dx \\
&= \left[\arcsin x\right]_{-1/2}^{1/2} - \frac{1}{Y} \\
&= \frac{\pi}{3} - \frac{1}{Y}
\end{aligned}
$$

となり、$Y \to +\infty$で$\mathcal{F}$の双曲面積が有限値$\frac{\pi}{3}$をとることが分かる。

では$H_{f, g}(\tau)$の積分がいつ収束するか。$y \to +\infty$での挙動を調べるため、モジュラー形式と尖点形式の評価および大域有界性を先に固めておこう。

<a id="lem-47-2"></a>
> **補題 47.2（尖点形式の指数減衰と$y^{k/2}\lvert f(\tau)\rvert$の大域有界性）**
> 整数$k \ge 0$に対して次が成り立つ。
>
> 1. $g \in M_k$と任意の$y_0 > 0$に対し、ある定数$A_{g, y_0} > 0$が存在して、$\operatorname{Im}(\tau) \ge y_0$を満たすすべての$\tau \in \mathbb{H}$で$\lvert g(\tau)\rvert \le A_{g, y_0}$が成り立つ。さらに$f \in S_k$ならば、ある定数$C_{f, y_0} > 0$が存在して、$y = \operatorname{Im}(\tau) \ge y_0$なるすべての$\tau \in \mathbb{H}$で
>
>    $$
>    \lvert f(\tau)\rvert \le C_{f, y_0}\,e^{-2\pi y}
>    $$
>
>    が成り立つ。
> 2. $f \in S_k$に対し、関数$\tau \mapsto y^{k/2}\lvert f(\tau)\rvert$（$y = \operatorname{Im}(\tau)$）は$\mathrm{SL}_2(\mathbb{Z})$不変かつ上半平面$\mathbb{H}$全体で有界である。すなわち、ある定数$M_f \ge 0$が存在して、すべての$\tau = x + iy \in \mathbb{H}$で
>
>    $$
>    y^{k/2}\lvert f(\tau)\rvert \le M_f
>    \tag{47.6}
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:modular-forms-theta#def-46-2|第{n}章 定義 {n}.2-->[第46章 定義 46.2](./ch46-lattice-theta-and-modular-forms.md#def-46-2)<!--/ref-->より$g(\tau) = \widetilde{g}(e(\tau))$を与える関数$\widetilde{g}$は単位開円板$D(0, 1)$上で正則（したがって連続）である。$y_0 > 0$に対し$r_0 := e^{-2\pi y_0} \in (0, 1)$とおくと、$\lvert\widetilde{g}(u)\rvert$はコンパクト集合$\overline{D(0, r_0)}$上で最大値$A_{g, y_0}$をとる。$\operatorname{Im}(\tau) \ge y_0$ならば$\lvert e(\tau)\rvert \le r_0$ゆえ$\lvert g(\tau)\rvert \le A_{g, y_0}$を得る。

とくに$f \in S_k$では$\widetilde{f}(0) = 0$であるため、<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref--> (1)（あるいはべき級数からの括り出し）により$h(u) := \widetilde{f}(u)/u$（$u \ne 0$）、$h(0) := \widetilde{f}'(0)$が$D(0, 1)$上で正則となる。$C_{f, y_0} := \max_{\lvert u\rvert \le r_0}\lvert h(u)\rvert$とおけば、$\operatorname{Im}(\tau) \ge y_0$で$\lvert f(\tau)\rvert = \lvert u\rvert\,\lvert h(u)\rvert \le C_{f, y_0}\,e^{-2\pi y}$が成り立つ。

**(2)** 任意の$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \Gamma$と$\tau \in \mathbb{H}$に対し、`(47.5)`と変換則から

$$
\begin{aligned}
\bigl(\operatorname{Im}(\gamma\tau)\bigr)^{k/2}\lvert f(\gamma\tau)\rvert
&= \frac{y^{k/2}}{\lvert c\tau + d\rvert^k}\,\lvert c\tau + d\rvert^k\lvert f(\tau)\rvert \\
&= y^{k/2}\lvert f(\tau)\rvert
\end{aligned}
$$

となり、$\Gamma$不変性が成り立つ。ここで$y_0 := \frac{\sqrt{3}}{2}$に対して(1)を適用すると、$\mathcal{F} \subset \{y \ge \frac{\sqrt{3}}{2}\}$上で$y^{k/2}\lvert f(\tau)\rvert \le C_{f, \sqrt{3}/2}\,y^{k/2}e^{-2\pi y}$となる。

$m := \lceil k/2\rceil \in \mathbb{Z}_{\ge 0}$をとると、すべての$y > 0$で$e^{2\pi y} \ge \frac{(2\pi y)^{m + 1}}{(m + 1)!}$ゆえ$y^{k/2}e^{-2\pi y} \to 0$（$y \to +\infty$）となり、連続関数$y \mapsto y^{k/2}e^{-2\pi y}$は半直線$[\frac{\sqrt{3}}{2}, \infty)$上で有限の最大値をもつ。よって定数$M_f \ge 0$が存在し、すべての$\tau \in \mathcal{F}$で$y^{k/2}\lvert f(\tau)\rvert \le M_f$となる。任意の$\tau \in \mathbb{H}$に対し<!--ref:modular-forms-theta#thm-46-1|第{n}章 定理 {n}.1-->[第46章 定理 46.1](./ch46-lattice-theta-and-modular-forms.md#thm-46-1)<!--/ref-->より$\gamma\tau \in \mathcal{F}$なる$\gamma \in \Gamma$を選べば、$\Gamma$不変性から`(47.6)`が$\mathbb{H}$全体で従う。$\blacksquare$

<a id="def-47-2"></a>
> **定義 47.2（ピーターソン内積）**
> 整数$k \ge 0$と$f, g \in M_k$のうち少なくとも一方が$S_k$に属する組に対し、**ピーターソン内積**（Petersson inner product）を
>
> $$
> \langle f, g\rangle
> := \iint_{\mathcal{F}} \overline{f(\tau)}\,g(\tau)\,y^k\,\frac{dx\,dy}{y^2} \qquad (\tau = x + iy)
> $$
>
> で定める。

<!--ref:lattice-theta-poincare#def-47-2|定義 {n}.2-->[定義 47.2](#def-47-2)<!--/ref-->で少なくとも一方に尖点形式を要求する理由<!--mn:mn-47-2-->と、この積分が$S_k$上の正定値エルミート内積になることを次の定理で確かめよう。

::: margin mn-47-2 | 混合内積の収束と直交性 | 少なくとも一方に尖点形式を要求する理由
$E_k$同士では無限遠で定数項$1$が残り積分が発散しますが、片方が$f \in S_k$なら指数減衰が勝って$\langle E_k, f\rangle$は収束します。さらに開展を用いると$\langle E_k, f\rangle = 0$となることが分かり、<!--ex:lattice-theta-poincare#exr-47-3|問題 {n}.3-->[問題 47.3](../exercises/ex47.md#exr-47-3)<!--/ex-->で証明します。
:::

<a id="thm-47-2"></a>
> **定理 47.2（ピーターソン内積の絶対収束とエルミート正定値性）**
> 整数$k \ge 0$に対して次が成り立つ。
>
> 1. **収束と非尖点形式の発散**
>    $f, g \in M_k$のうち少なくとも一方が$S_k$に属するとき、積分$\langle f, g\rangle$は絶対収束する。一方、偶数$k \ge 4$のアイゼンシュタイン級数$E_k$自身に対する積分$\iint_{\mathcal{F}}\lvert E_k(\tau)\rvert^2 y^{k - 2}\,dx\,dy$は$+\infty$へ発散する。
> 2. **正定値エルミート内積**
>    $\langle\cdot, \cdot\rangle$は$S_k$上の正定値エルミート内積を定める。すなわち$S_k$上の任意元で第$2$変数線形・共役対称（$\langle g, f\rangle = \overline{\langle f, g\rangle}$）を満たし、さらにすべての$f \in S_k$で$\langle f, f\rangle \ge 0$、かつ$\langle f, f\rangle = 0 \iff f = 0$が成り立つ。

**証明.** **(1)** 共役をとれば同じことなので$g \in S_k$としてよい。$\mathcal{F}$上の全点で$y \ge y_0 := \frac{\sqrt{3}}{2}$であるため、<!--ref:lattice-theta-poincare#lem-47-2|補題 {n}.2-->[補題 47.2](#lem-47-2)<!--/ref--> (1)より$\mathcal{F}$上で$\lvert f(\tau)\rvert \le A$および$\lvert g(\tau)\rvert \le C e^{-2\pi y}$となる定数$A, C > 0$がとれる。よって任意の$Y \ge 1$に対し、

$$
\begin{aligned}
\iint_{\mathcal{F}_Y} \lvert\overline{f(\tau)}\,g(\tau)\rvert\,y^{k - 2}\,dx\,dy
&\le AC \int_{-1/2}^{1/2} \left(\int_{\sqrt{1 - x^2}}^{Y} y^{k - 2}e^{-2\pi y}\,dy\right)dx \\
&\le AC \int_{\sqrt{3}/2}^{\infty} y^{k - 2}e^{-2\pi y}\,dy < \infty
\end{aligned}
$$

となり、$Y \to +\infty$で有界な単調非減少関数が有限極限をもつため$\langle f, g\rangle$は絶対収束する（<!--ref:lattice-theta-poincare#lem-47-4|補題 {n}.4-->[補題 47.4](#lem-47-4)<!--/ref-->の代表系の選び方や境界の張り合わせによらず、この値が基本領域上の積分として定まる）。

一方、$k \ge 4$の$E_k$では$u = e(\tau)$に対して$E_k(\tau) - 1 = c_k\sum_{n=1}^\infty \sigma_{k - 1}(n)u^n$であるから、$E_k(\tau) - 1 \to 0$（$y \to +\infty$）となる（実際$y \ge 1$で$e^{-2\pi y} \le e^{-2\pi}$より$y$で一様に$0$へ近づく）。よって高さ$Y_0 \ge 1$を十分大きくとれば$y \ge Y_0$全体で$\lvert E_k(\tau)\rvert \ge \frac{1}{2}$が成り立つ。すると任意の$Y > Y_0$で領域$[-1/2, 1/2] \times [Y_0, Y] \subset \mathcal{F}_Y$に制限して

$$
\begin{aligned}
\iint_{\mathcal{F}_Y} \lvert E_k(\tau)\rvert^2\,y^{k - 2}\,dx\,dy
&\ge \frac{1}{4}\int_{Y_0}^{Y} y^{k - 2}\,dy \\
&= \frac{Y^{k - 1} - Y_0^{k - 1}}{4(k - 1)} \xrightarrow{Y \to +\infty} +\infty
\end{aligned}
$$

（$k - 1 \ge 3 > 0$）となり、発散が確かめられる。

**(2)** 第$2$変数線形性と$\langle g, f\rangle = \overline{\langle f, g\rangle}$、および$\langle f, f\rangle \ge 0$は積分の定義から直ちに従う。いま$f \in S_k$が$\langle f, f\rangle = 0$を満たすとする。切断領域$\mathcal{F}_2$（$Y = 2$）上の積分も非負かつ$Y \mapsto \iint_{\mathcal{F}_Y}\lvert f\rvert^2 y^{k - 2}\,dx\,dy$が単調非減少ゆえ、

$$
0 \le \iint_{\mathcal{F}_2} \lvert f(\tau)\rvert^2\,y^{k - 2}\,dx\,dy \le \langle f, f\rangle = 0
$$

となる。

もし$\mathcal{F}_2$の開内部$\operatorname{Int}(\mathcal{F}_2) := \{x + iy : -\frac{1}{2} < x < \frac{1}{2},\ \sqrt{1 - x^2} < y < 2\}$のある点$\tau_0 = x_0 + iy_0$で$f(\tau_0) \ne 0$であったと仮定すると、$f$の連続性からある$\delta > 0$をとって小正方形$Q := [x_0 - \delta, x_0 + \delta] \times [y_0 - \delta, y_0 + \delta] \subset \operatorname{Int}(\mathcal{F}_2)$上で$\lvert f(\tau)\rvert^2 y^{k - 2} \ge \frac{1}{2}\lvert f(\tau_0)\rvert^2 y_0^{k - 2} =: c_0 > 0$とできる。すると

$$
\begin{aligned}
\iint_{\mathcal{F}_2} \lvert f(\tau)\rvert^2\,y^{k - 2}\,dx\,dy
&\ge \iint_Q c_0\,dx\,dy \\
&= 4\delta^2 c_0 > 0
\end{aligned}
$$

となり矛盾する。

したがって$\operatorname{Int}(\mathcal{F}_2)$全体で$f(\tau) = 0$となる。$\operatorname{Int}(\mathcal{F}_2)$は連結領域$\mathbb{H}$内の空でない開集合ゆえ集積点をもち、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）から$\mathbb{H}$全体で$f \equiv 0$が従う。$\blacksquare$

双曲面積に基づくこの内積は、**ハンス・ピーターソン**（Hans Petersson）が1939年の論文[`[Pet1939]`](../references/bibliography.md#bib-pet1939)で導入した（後述のポアンカレ級数そのものはさらに前から知られており、内積とポアンカレ級数は別の対象である）。本節から<!--ref:lattice-theta-poincare#sec-47-4|§{n}.4-->[§47.4](#sec-47-4)<!--/ref-->までの記述は**ゼーヴ・ルドニック**（Zeev Rudnick）の講義録[`[Rud19]`](../references/bibliography.md#bib-rud19) Lemma 2.1, Theorem 2.2 に沿った現代的な再構成である（なお[`[Rud19]`](../references/bibliography.md#bib-rud19)では内積が第$1$変数に関して線形・第$2$変数に関して反線形にとられている点に注意されたい）。

また$\frac{dx\,dy}{y^2}$は$\mathrm{SL}_2(\mathbb{R})$全体で不変であるため、合同部分群$\Gamma_0(N)$（左下成分が$N$の倍数である$\Gamma$の行列群）のように$\Gamma$の中で有限指数をもつ部分群でも、基本領域を有限個の剰余類で貼り合わせた領域上で同じ積分（たとえば指数で割って正規化）を行えば内積が定義できる。一方、<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->で扱う総定値ユニタリ群上の代数的保型形式では、連続的な積分領域の代わりに有限個の格子類の集合上で安定化群の位数の逆数を重みとする有限和の内積が現れる。

---

<a id="sec-47-3"></a>
## §47.3 ポアンカレ級数の構成

::: prereq
### ベズーの補題とゼータ級数の収束 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->・<!--ref:zeta-euler#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref-->
互いに素な整数$c, d$に対する$ad - bc = 1$の解の存在と、$s > 1$でのゼータ級数の収束。

### ワイエルシュトラスの収束定理と除去可能特異点 | <!--ref:identity-continuation#thm-7-3|第{n}章 §{n}.2 定理 {n}.3-->[第7章 §7.2 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->・<!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->
広義一様収束極限の正則性と、有界な孤立特異点の正則延長。

### 尖点形式の判定と格子和の一様評価 | <!--ref:modular-forms-theta#lem-46-1|第{n}章 §{n}.2 補題 {n}.1-->[第46章 §46.2 補題 46.1](./ch46-lattice-theta-and-modular-forms.md#lem-46-1)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-47-1|§{n}.1 定理 {n}.1-->[§47.1 定理 47.1](#thm-47-1)<!--/ref-->
変換則と無限遠の極限による$S_k$の判定、および半帯領域$V_{A, y_0}$上の$\sum^{\prime}\lvert c\tau + d\rvert^{-k}$の一様収束。
:::

§47.2の区間$[0, 1]$の模型では単一波$e(mx)$との内積が第$m$フーリエ係数を取り出した。上半平面$\mathbb{H}$上で$m \in \mathbb{N}$に対する種関数$e(m\tau)$をとると、これは周期$1$をもち$\operatorname{Im}(\tau) \to +\infty$で$0$へ減衰するが、$\Gamma = \mathrm{SL}_2(\mathbb{Z})$全体の重さ$k$変換則を満たさない。そこで$e(m\tau)$に重さ因子を付けて$\Gamma$の作用で平均し、$S_k$の元を作ることを考える。

ただし$\Gamma$には$\operatorname{Im}(\tau)$を保ち、したがって$e(m\tau)$を不変に保つ部分群が存在する。それが無限遠点$\infty$の安定化群

$$
\Gamma_\infty
:= \left\{\pm\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix} : n \in \mathbb{Z}\right\}
= \{\pm T^n : n \in \mathbb{Z}\} \subset \Gamma
$$

である。$\gamma_0 = \varepsilon T^n \in \Gamma_\infty$（$\varepsilon \in \{\pm 1\}$）に対し、$(\gamma_0\tau) = \tau + n$かつ最下行$(0, \varepsilon)$をもつため、$k$が偶数ならば$(0\cdot\tau + \varepsilon)^{-k} e(m(\tau + n)) = e(m\tau)$と項の値が全く変わらない。したがって$\Gamma$全体で和をとると同じ項を無限回（$\Gamma_\infty$の元ごと）足して発散してしまうため、左からの$\Gamma_\infty$の作用で割った右剰余類集合$\Gamma_\infty \backslash \Gamma$の代表元だけで和をとる必要がある（なお$k$が奇数のときは$\varepsilon = -1$で符号が反転し、剰余類の上で項が定まらない）。

この右剰余類集合$\Gamma_\infty \backslash \Gamma$が互いに素な整数組とどう対応するかを整理しよう。

<a id="lem-47-3"></a>
> **補題 47.3（右剰余類$\Gamma_\infty \backslash \mathrm{SL}_2(\mathbb{Z})$と互いに素な最下行の対応）**
> 1. $\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix},\ \gamma' = \begin{pmatrix} a' & b' \\ c' & d' \end{pmatrix} \in \Gamma$に対して、$\Gamma_\infty \gamma' = \Gamma_\infty \gamma$が成り立つための必要十分条件は$(c', d') = \pm(c, d)$である。
> 2. 整数組$(c, d) \in \mathbb{Z}^2$がある$\gamma \in \Gamma$の最下行になるための必要十分条件は$\gcd(c, d) = 1$である。したがって集合$\mathcal{C}_+ := \{(c, d) \in \mathbb{Z}^2 : c \ge 1,\ \gcd(c, d) = 1\}$の各元$(c, d)$に対し最下行が$(c, d)$である行列$\gamma_{c, d} \in \Gamma$を$1$つずつ固定すれば、
>
>    $$
>    \mathcal{R} := \{I\} \cup \{\gamma_{c, d} : (c, d) \in \mathcal{C}_+\}
>    $$
>
>    は$\Gamma_\infty \backslash \Gamma$の完全代表系を与える（$I$が単位剰余類$\Gamma_\infty I$に対応する）。

**証明.** **(1)** $\Gamma_\infty \gamma' = \Gamma_\infty \gamma \iff \gamma'\gamma^{-1} \in \Gamma_\infty$であり、行列$g \in \Gamma$が$\Gamma_\infty$に属することは$g$の最下行が$(0, \pm 1)$であることと同値である（最下行が$(0, \varepsilon)$かつ$\det g = 1$なら左上の成分も$\varepsilon$に決まる）。ここで

$$
\begin{aligned}
\gamma'\gamma^{-1}
&= \begin{pmatrix} a' & b' \\ c' & d' \end{pmatrix}
\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} \\
&= \begin{pmatrix} a'd - b'c & -a'b + b'a \\ c'd - d'c & -bc' + ad' \end{pmatrix}
\end{aligned}
$$

の最下行に注目する。もし$(c', d') = \varepsilon(c, d)$（$\varepsilon \in \{\pm 1\}$）ならば、最下行は$(\varepsilon(cd - dc),\ \varepsilon(ad - bc)) = (0, \varepsilon)$ゆえ$\gamma'\gamma^{-1} \in \Gamma_\infty$である。逆に$\gamma'\gamma^{-1} = \varepsilon T^n \in \Gamma_\infty$ならば$\gamma' = \varepsilon T^n \gamma$の最下行を比較して$(c', d') = \varepsilon(c, d)$を得る。

**(2)** 任意の$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \Gamma$では$ad - bc = 1$から$\gcd(c, d) = 1$であり、逆に$\gcd(c, d) = 1$ならば<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->（ベズーの補題）より$ad - bc = 1$を満たす$a, b \in \mathbb{Z}$がとれる。

(1)より各剰余類は対$\{\pm(c, d)\}$と$1$対$1$に対応する。$c = 0$のときは$\gcd(0, d) = 1$から$\{\pm(0, 1)\}$のみが残り、これは単位剰余類$\Gamma_\infty I$である。$c \ne 0$の非単位剰余類では対$\{\pm(c, d)\}$のうちちょうど一方のみが$c \ge 1$を満たすため、$\mathcal{R}$は$\Gamma_\infty \backslash \Gamma$の完全代表系になる。$\blacksquare$

<a id="def-47-3"></a>
> **定義 47.3（ポアンカレ級数$P_m(\tau)$）**
> 偶数$k \ge 4$および正の整数$m \in \mathbb{N}$に対し、**重さ$k$の第$m$ポアンカレ級数**（Poincaré series）を
>
> $$
> P_m(\tau)
> := \sum_{\gamma \in \Gamma_\infty \backslash \Gamma} (c\tau + d)^{-k}\,e(m\,\gamma\tau) \qquad (\tau \in \mathbb{H})
> $$
>
> で定める（各右剰余類の代表元$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$による和であり、重さ$k$を明示するときは$P_{m, k}$とも書く）。

偶数$k \ge 4$では<!--ref:lattice-theta-poincare#def-47-3|定義 {n}.3-->[定義 47.3](#def-47-3)<!--/ref-->の級数の各項が代表元の選び方$\gamma' = \pm T^n \gamma$によらないことはすでに確かめた。次は同級数が収束して$S_k$の元を定めることを証明しよう。

<a id="thm-47-3"></a>
> **定理 47.3（ポアンカレ級数の広義一様絶対収束と尖点性）**
> 任意の偶数$k \ge 4$および$m \in \mathbb{N}$に対して次が成り立つ。
>
> 1. **広義一様絶対収束と変換則**
>    <!--ref:lattice-theta-poincare#def-47-3|定義 {n}.3-->[定義 47.3](#def-47-3)<!--/ref-->の級数は任意の半帯領域$V_{A, y_0} = \{\tau = x + iy \in \mathbb{H} : \lvert x\rvert \le A,\ y \ge y_0\}$（$A > 0,\ y_0 > 0$）上で絶対かつ一様に収束し、$\mathbb{H}$上の正則関数を定める。さらにすべての$g = \begin{pmatrix} a_g & b_g \\ c_g & d_g \end{pmatrix} \in \Gamma$に対して
>
>    $$
>    P_m(g\tau) = (c_g\tau + d_g)^k\,P_m(\tau) \qquad (\tau \in \mathbb{H})
>    $$
>
>    が成り立つ。
> 2. **尖点性と各高さでのフーリエ展開の一様収束**
>    $\operatorname{Im}(\tau) \to +\infty$のとき$\operatorname{Re}(\tau) \in \mathbb{R}$に関して一様に$P_m(\tau) \to 0$が成り立ち、$P_m \in S_k$である。とくに任意の尖点形式$f \in S_k$と任意に固定した高さ$y > 0$に対し、フーリエ展開$f(x + iy) = \sum_{n=1}^\infty a_f(n)e(nx)e^{-2\pi n y}$は$x \in \mathbb{R}$に関して絶対かつ一様に収束する。

**証明.** **(1)** <!--ref:lattice-theta-poincare#lem-47-3|補題 {n}.3-->[補題 47.3](#lem-47-3)<!--/ref-->の代表系$\mathcal{R} = \{I\} \cup \{\gamma_{c, d} : (c, d) \in \mathcal{C}_+\}$を用いる。任意の$\tau \in \mathbb{H}$と$\gamma \in \Gamma$に対し$\operatorname{Im}(\gamma\tau) > 0$かつ$m \ge 1$ゆえ$\lvert e(m\,\gamma\tau)\rvert = e^{-2\pi m\operatorname{Im}(\gamma\tau)} < 1$が成り立つ。したがって$I$以外の各項の絶対値は$\lvert c\tau + d\rvert^{-k}$で上から抑えられる。

$\mathcal{C}_+ \subset \mathbb{Z}^2 \setminus \{(0, 0)\}$であるから、<!--ref:lattice-theta-poincare#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref--> (1)の証明とまったく同じく

$$
\sum_{(c, d) \in \mathcal{C}_+} \sup_{\tau \in V_{A, y_0}} \left\lvert (c\tau + d)^{-k} e(m\,\gamma_{c, d}\tau)\right\rvert
\le \sum_{(c, d) \in \mathcal{C}_+} \sup_{\tau \in V_{A, y_0}} \frac{1}{\lvert c\tau + d\rvert^k} < \infty
$$

となる。単位剰余類項$e(m\tau)$も$V_{A, y_0}$上で$\lvert e(m\tau)\rvert \le e^{-2\pi m y_0} < 1$ゆえ、同級数は$V_{A, y_0}$上で絶対かつ一様に収束し、<!--ref:identity-continuation#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref--> (2)により$\mathbb{H}$上で正則である。

次に変換則を確かめるため、$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix},\ g = \begin{pmatrix} a_g & b_g \\ c_g & d_g \end{pmatrix} \in \Gamma$に対し$j(\gamma, \tau) := c\tau + d$とおく。$\gamma g$の第$2$行は$(c a_g + d c_g,\ c b_g + d d_g)$であるから、

$$
\begin{aligned}
j(\gamma, g\tau)\,j(g, \tau)
&= \left(c\,\frac{a_g\tau + b_g}{c_g\tau + d_g} + d\right)(c_g\tau + d_g) \\
&= (c a_g + d c_g)\tau + (c b_g + d d_g) \\
&= j(\gamma g, \tau)
\end{aligned}
$$

（コサイクル関係式）が成り立つ。写像$\Gamma_\infty \gamma \mapsto \Gamma_\infty (\gamma g)$は右剰余類集合$\Gamma_\infty \backslash \Gamma$上の全単射であり、各項は代表元の選び方によらないため、絶対収束のもとで和を並べ替えて

$$
\begin{aligned}
P_m(g\tau)
&= \sum_{\gamma \in \Gamma_\infty \backslash \Gamma} j(\gamma, g\tau)^{-k}\,e\bigl(m\,(\gamma g)\tau\bigr) \\
&= j(g, \tau)^k \sum_{\gamma \in \Gamma_\infty \backslash \Gamma} j(\gamma g, \tau)^{-k}\,e\bigl(m\,(\gamma g)\tau\bigr) \\
&= (c_g\tau + d_g)^k\,P_m(\tau)
\end{aligned}
$$

を得る。

**(2)** (1)の$g = T$より$P_m(\tau + 1) = P_m(\tau)$ゆえ、$\sup_{x \in \mathbb{R}}\lvert P_m(x + iy)\rvert = \sup_{\lvert x\rvert \le 1/2}\lvert P_m(x + iy)\rvert$である。任意の$\varepsilon > 0$をとる。$V_{1/2, 1}$において(1)の絶対一様収束が成り立つから、ある$N \in \mathbb{N}$を選べば、

$$
\sum_{\substack{(c, d) \in \mathcal{C}_+ \\ \max(c, \lvert d\rvert) > N}} \sup_{\tau \in V_{1/2, 1}} \frac{1}{\lvert c\tau + d\rvert^k}
< \frac{\varepsilon}{2}
$$

とできる。

一方、$\mathcal{C}_+$の元はすべて$c \ge 1$を満たすため$\lvert c\tau + d\rvert \ge \lvert\operatorname{Im}(c\tau + d)\rvert = cy \ge y$が成り立つ。残りの有限個$K_N := \#\{(c, d) \in \mathcal{C}_+ : \max(c, \lvert d\rvert) \le N\}$の項および$e(m\tau)$は$y \ge 1$で

$$
\begin{aligned}
\lvert e(m\tau)\rvert + \sum_{\substack{(c, d) \in \mathcal{C}_+ \\ \max(c, \lvert d\rvert) \le N}} \frac{1}{\lvert c\tau + d\rvert^k}
&\le e^{-2\pi m y} + \frac{K_N}{y^k} \\
&\xrightarrow{y \to +\infty} 0
\end{aligned}
$$

と減衰するため、十分大きい$Y_1 \ge 1$に対し$y \ge Y_1$で$\frac{\varepsilon}{2}$未満となる。よって$y \ge Y_1$なるすべての$\tau = x + iy \in \mathbb{H}$で$\lvert P_m(\tau)\rvert < \varepsilon$となり、$\operatorname{Im}(\tau) \to +\infty$のとき$x \in \mathbb{R}$に関し一様に$P_m(\tau) \to 0$が従う。

よって<!--ref:modular-forms-theta#lem-46-1|第{n}章 補題 {n}.1-->[第46章 補題 46.1](./ch46-lattice-theta-and-modular-forms.md#lem-46-1)<!--/ref-->から$P_m(\tau) = \widetilde{P}_m(e(\tau))$を与える関数$\widetilde{P}_m$は穿孔円板$D^*(0, 1)$上正則かつ$\lim_{u \to 0}\widetilde{P}_m(u) = 0$を満たし、<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref--> (1)により$\widetilde{P}_m(0) = 0$として$D(0, 1)$へ正則延長されるため$P_m \in S_k$となる。最後に任意の$f \in S_k$に対し$\widetilde{f}(u) = \sum_{n=1}^\infty a_f(n)u^n$は$D(0, 1)$上広義一様収束するべき級数（<!--ref:complex-powers#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->）であり、固定した$y > 0$の円周$\{\lvert u\rvert = e^{-2\pi y}\} \subset D(0, 1)$上で$\sum_{n=1}^\infty \lvert a_f(n)\rvert e^{-2\pi n y} < \infty$となるため、級数は$x \in \mathbb{R}$に関し絶対かつ一様に収束する。$\blacksquare$

<!--ref:lattice-theta-poincare#thm-47-3|定理 {n}.3-->[定理 47.3](#thm-47-3)<!--/ref-->が示すのは$P_m \in S_k$という所属だけであり、恒等的に零でないことまでは保証していない<!--mn:mn-47-3-->。実際、偶数$k \in \{4, 6, 8, 10\}$では$S_k = \{0\}$であるから、$\Gamma_\infty \backslash \Gamma$にわたる無限和が打ち消し合ってすべての$m \ge 1$で$P_m(\tau) \equiv 0$となる。$P_m$がいつ非零の尖点形式を与えるかを判定する手がかりが、次節のピーターソン内積との組合せである。

::: margin mn-47-3 | ポアンカレ級数の消滅と線形従属性 | 恒等的に零でないことまでは保証していない
$S_k$は有限次元空間なので、無限個ある$\{P_m\}_{m \ge 1}$は決して線形独立にはならず、重さ$12$未満ではすべて$0$に潰れます。直交系や基底であることを仮定せず、内積の値から逆に非零性や比例関係を読み取るのが次節の要点です。
:::

なお、後に<!--ch:seesaw-theta-chains-->[第52章](../outline.md#ch-seesaw-theta-chains)<!--/ch-->・<!--ch:theta-lifts-->[第53章](../outline.md#ch-theta-lifts)<!--/ch-->で現れるポアンカレ写像$\Pi$は、有限集合上の保型形式を部分群軌道で平均して別の群上の保型形式へ送る写像であり、無限遠の波$e(m\tau)$を$\Gamma_\infty \backslash \Gamma$で平均する本節の級数$P_m(\tau)$そのものではない。しかし「小さい群で不変な種を剰余類で平均して全体の対称性を回復し、内積と組み合わせて対象を取り出す」という設計思想は共通している。

---

<a id="sec-47-4"></a>
## §47.4 開展と係数の抽出

::: prereq
### 一様収束級数の項別積分とガンマ積分 | <!--ref:zeta-euler#thm-3-1|第{n}章 §{n}.1 定理 {n}.1-->[第3章 §3.1 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref-->・<!--ref:gamma-function#lem-11-1|第{n}章 §{n}.1 補題 {n}.1-->[第11章 §11.1 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->
一様収束する連続関数列の有界閉区間上の項別積分と、$\int_0^\infty e^{-t} t^{k - 2}\,dt = \Gamma(k - 1)$。

### 尖点形式空間の有限次元性と先頭係数単射 | <!--ref:modular-forms-theta#thm-46-4|第{n}章 §{n}.4 定理 {n}.4-->[第46章 §46.4 定理 46.4](./ch46-lattice-theta-and-modular-forms.md#thm-46-4)<!--/ref-->
$\dim S_k \le \lfloor k/12\rfloor$および先頭$\lfloor k/12\rfloor + 1$係数によるモジュラー形式の一意決定。

### 基本領域の被覆性と内点の非同値性 | <!--ref:modular-forms-theta#thm-46-1|第{n}章 §{n}.1 定理 {n}.1-->[第46章 §46.1 定理 46.1](./ch46-lattice-theta-and-modular-forms.md#thm-46-1)<!--/ref-->
任意の$\tau \in \mathbb{H}$が$\gamma\tau \in \mathcal{F}$へ移ることと、$\operatorname{Int}(\mathcal{F})$の$\Gamma$-非同値性（$\gamma\tau_1 = \tau_2 \implies \gamma = \pm I$）。

### ピーターソン内積・大域有界評価とポアンカレ級数 | <!--ref:lattice-theta-poincare#thm-47-2|§{n}.2 定理 {n}.2-->[§47.2 定理 47.2](#thm-47-2)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-47-3|§{n}.3 定理 {n}.3-->[§47.3 定理 47.3](#thm-47-3)<!--/ref-->
ピーターソン内積の正定値性、補題 47.2 の$y^{k/2}\lvert f(\tau)\rvert \le M_f$、および$P_m \in S_k$の一様収束。
:::

ポアンカレ級数$P_m$と尖点形式$f \in S_k$（偶数$k \ge 4$）の内積$\langle P_m, f\rangle$を計算しよう。<!--ref:lattice-theta-poincare#lem-47-3|補題 {n}.3-->[補題 47.3](#lem-47-3)<!--/ref-->の代表系$\mathcal{R}$により<!--ref:lattice-theta-poincare#def-47-3|定義 {n}.3-->[定義 47.3](#def-47-3)<!--/ref-->を展開し、各$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathcal{R}$で$f(\tau) = (c\tau + d)^{-k} f(\gamma\tau)$と`(47.5)`を用いると、

$$
\overline{(c\tau + d)^{-k} e(m\,\gamma\tau)}\,f(\tau)\,y^k
= \overline{e(m\,\gamma\tau)}\,f(\gamma\tau)\,\bigl(\operatorname{Im}(\gamma\tau)\bigr)^k
$$

となり、$\mathbb{H}$上連続な周期$1$関数$\psi(z) := \overline{e(mz)}\,f(z)\bigl(\operatorname{Im}(z)\bigr)^k$の像$\psi(\gamma\tau)$にまとまる。

このとき基本領域$\mathcal{F}$上の和$\sum_{\gamma \in \mathcal{R}}\psi(\gamma\tau)$を積分すると、各$\gamma \in \mathcal{R}$の像$\gamma(\mathcal{F})$をさらに$\Gamma_\infty$の平行移動で折り返した小片たちが、基本縦帯

$$
\mathcal{U} := \left\{z = x + iy \in \mathbb{H} : -\frac{1}{2} \le x \le \frac{1}{2},\ y > 0\right\}
$$

（生成元$S$との混同を避け、縦帯には$\mathcal{U}$を用いる）を重複なく隙間なく埋め尽くすと期待できる。これを**開展**（unfolding）という。なお<!--ref:improper-schwartz#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-improper-integrals-and-schwartz-space.md#thm-17-2)<!--/ref-->は直交格子上の区分的連続関数に対する定理であり、円弧の境界をもつ像$\gamma(\mathcal{F})$の指示関数に直接は適用できないため、次の補題で有限被覆と$3\varepsilon$評価により広義リーマン積分の範囲で自足的に正当化する。

まず$\mathcal{U}$上の広義積分を、$0 < a < b < \infty$のコンパクト長方形$\mathcal{U}_{a, b} := \{x + iy \in \mathcal{U} : a \le y \le b\}$上の積分の極限

$$
\iint_{\mathcal{U}} \Phi(z)\,\frac{dx\,dy}{y^2}
:= \lim_{\substack{a \to 0+ \\ b \to +\infty}} \int_a^b \left(\int_{-1/2}^{1/2} \Phi(x + iy)\,dx\right)\frac{dy}{y^2}
$$

と定め（$\lim_{a \to 0+,\, b \to +\infty}\iint_{\mathcal{U}_{a, b}}\lvert\Phi\rvert\,\frac{dx\,dy}{y^2} < \infty$のとき絶対収束）、開展の等式を証明しよう。

<a id="lem-47-4"></a>
> **補題 47.4（周期$1$関数に対する基本領域から縦帯への開展公式）**
> $\mathcal{R}$を<!--ref:lattice-theta-poincare#lem-47-3|補題 {n}.3-->[補題 47.3](#lem-47-3)<!--/ref-->の$\Gamma_\infty \backslash \Gamma$の完全代表系とする。連続関数$\psi\colon \mathbb{H} \to \mathbb{C}$がすべての$z \in \mathbb{H}$で$\psi(z + 1) = \psi(z)$を満たし、縦帯$\mathcal{U}$上で$\iint_{\mathcal{U}} \lvert\psi(z)\rvert\,\frac{dx\,dy}{y^2} < \infty$が成り立ち、さらに各切断基本領域$\mathcal{F}_Y$（$Y \ge 1$）上で級数$S(\tau) := \sum_{\gamma \in \mathcal{R}} \psi(\gamma\tau)$が一様収束すると仮定する。このとき広義積分$\iint_{\mathcal{F}} S(\tau)\,\frac{dx\,dy}{y^2}$は収束し、
>
> $$
> \iint_{\mathcal{F}} \left(\sum_{\gamma \in \mathcal{R}} \psi(\gamma\tau)\right)\frac{dx\,dy}{y^2}
> = \iint_{\mathcal{U}} \psi(z)\,\frac{dx\,dy}{y^2}
> \tag{47.7}
> $$
>
> が成り立つ。

**証明.** まず任意の$Y \ge 1$を固定し、各$\gamma \in \mathcal{R}$の像$\gamma(\mathcal{F}_Y)$を縦帯$\mathcal{U}$へ折り畳む。

**ステップ1（有限個の像の折り畳みと内点の非交性）.**
$\mathcal{F}_Y$はコンパクト集合ゆえ$\gamma(\mathcal{F}_Y)$も$\mathbb{H}$内の有界閉集合であり、ある整数$N_{\gamma, Y} \in \mathbb{Z}_{\ge 0}$をとればすべての$w \in \gamma(\mathcal{F}_Y)$で$\lvert\operatorname{Re}(w)\rvert \le N_{\gamma, Y} + \frac{1}{2}$が成り立つ。そこで各整数$n$（$\lvert n\rvert \le N_{\gamma, Y}$）に対し

$$
\begin{aligned}
E_{\gamma, Y, n} &:= \left\{w \in \gamma(\mathcal{F}_Y) : n - \frac{1}{2} \le \operatorname{Re}(w) \le n + \frac{1}{2}\right\}, \\
\widetilde{E}_{\gamma, Y, n} &:= T^{-n}(E_{\gamma, Y, n}) \subset \mathcal{U}
\end{aligned}
$$

とおく。各$E_{\gamma, Y, n}$の境界は$\mathcal{F}_Y$の辺・円弧のメビウス変換像と有限本の縦線からなり面積$0$である。よって双曲面積要素の$\Gamma$不変性（$(x, y) \mapsto \gamma\tau$のヤコビ行列式$\lvert c\tau + d\rvert^{-4} > 0$と`(47.5)`）および$\psi(z + n) = \psi(z)$により、$\Phi = \psi$および$\Phi = \lvert\psi\rvert$に対し

$$
\begin{aligned}
\iint_{\mathcal{F}_Y} \Phi(\gamma\tau)\,\frac{dx\,dy}{y^2}
&= \iint_{\gamma(\mathcal{F}_Y)} \Phi(w)\,\frac{du\,dv}{v^2} \\
&= \sum_{\lvert n\rvert \le N_{\gamma, Y}} \iint_{\widetilde{E}_{\gamma, Y, n}} \Phi(z)\,\frac{dx\,dy}{y^2}
\end{aligned}
$$

が成り立つ（$w = u + iv$）。

しかも$(\gamma, n),\ (\gamma', n') \in \mathcal{R} \times \mathbb{Z}$に対し、開内部$T^{-n}\gamma(\operatorname{Int}(\mathcal{F}_Y))$と$T^{-n'}\gamma'(\operatorname{Int}(\mathcal{F}_Y))$が点$z$を共有したとしよう。すると$\gamma^{-1}T^n z$と$(\gamma')^{-1}T^{n'} z$がともに$\operatorname{Int}(\mathcal{F})$に属するため、<!--ref:modular-forms-theta#thm-46-1|第{n}章 定理 {n}.1-->[第46章 定理 46.1](./ch46-lattice-theta-and-modular-forms.md#thm-46-1)<!--/ref-->より$(\gamma')^{-1}T^{n' - n}\gamma = \pm I$すなわち$T^{n' - n}\gamma = \pm\gamma'$が従う。

まず$\pm T^{n' - n} \in \Gamma_\infty$と代表系$\mathcal{R}$の一意性（<!--ref:lattice-theta-poincare#lem-47-3|補題 {n}.3-->[補題 47.3](#lem-47-3)<!--/ref-->）から$\gamma = \gamma'$が従い、次に$T^{n' - n} = \pm I$から複号は$+$かつ$n = n'$を得る。よって任意の有限部分集合$\mathcal{R}_0 \subset \mathcal{R}$に対し$D(\mathcal{R}_0, Y) := \bigcup_{\gamma \in \mathcal{R}_0}\bigcup_{\lvert n\rvert \le N_{\gamma, Y}}\widetilde{E}_{\gamma, Y, n} \subset \mathcal{U}$とおけば、異なる小片同士は境界の面積$0$集合でのみ交わり得るため、

$$
\sum_{\gamma \in \mathcal{R}_0} \iint_{\mathcal{F}_Y} \Phi(\gamma\tau)\,\frac{dx\,dy}{y^2}
= \iint_{D(\mathcal{R}_0, Y)} \Phi(z)\,\frac{dx\,dy}{y^2}
$$

が成立する。

**ステップ2（コンパクト長方形$\mathcal{U}_{a, b}$の有限被覆と絶対値の等式）.**
任意の$0 < a < b < \infty$をとる。$\mathcal{U}_{a, b}$上の点$z = x + iy$に対し、<!--ref:modular-forms-theta#thm-46-1|第{n}章 定理 {n}.1-->[第46章 定理 46.1](./ch46-lattice-theta-and-modular-forms.md#thm-46-1)<!--/ref-->より$w := gz \in \mathcal{F}$なる$g = \begin{pmatrix} a_0 & b_0 \\ c_0 & d_0 \end{pmatrix} \in \Gamma$がとれる。`(47.5)`と$\operatorname{Im}(w) \ge \frac{\sqrt{3}}{2}$より、

$$
\frac{\sqrt{3}}{2}
\le \operatorname{Im}(w)
= \frac{y}{(c_0 x + d_0)^2 + c_0^2 y^2}.
$$

ここで$c_0 = 0$なら$\lvert d_0\rvert = 1$より$\operatorname{Im}(w) = y \le b$、$\lvert c_0\rvert \ge 1$なら分母$\ge c_0^2 y^2 \ge a^2$より$\operatorname{Im}(w) \le \frac{b}{a^2}$であるから、$Y_{a, b} := \max\bigl(1, b, \frac{b}{a^2}\bigr)$とおけば常に$w \in \mathcal{F}_{Y_{a, b}}$となる。

さらに$y \ge a$から$c_0^2 a^2 \le \frac{2b}{\sqrt{3}}$および$(c_0 x + d_0)^2 \le \frac{2b}{\sqrt{3}}$（$\lvert x\rvert \le \frac{1}{2}$）が従うため、最下行$(c_0, d_0) \in \mathbb{Z}^2$の候補は有限個に限られる。各$(c_0, d_0)$ごとに$1$つ固定した行列$g_{c_0, d_0} \in \Gamma$に対し<!--ref:lattice-theta-poincare#lem-47-3|補題 {n}.3-->[補題 47.3](#lem-47-3)<!--/ref--> (1)より$g = \pm T^m g_{c_0, d_0}$（$m \in \mathbb{Z}$）と書ける。$\mathcal{U}_{a, b}$上で$\operatorname{Re}(g_{c_0, d_0}z)$は有界かつ$\lvert\operatorname{Re}(gz)\rvert = \lvert\operatorname{Re}(g_{c_0, d_0}z) + m\rvert \le \frac{1}{2}$ゆえ、平行移動$m \in \mathbb{Z}$も有限通りに絞られ、対象となる$g \in \Gamma$全体は有限集合となる。

各$g^{-1}$を$\pm T^n\gamma$（$\gamma \in \mathcal{R},\ n \in \mathbb{Z}$）と表したときの$\gamma$の有限集合を$\mathcal{R}_{a, b} \subset \mathcal{R}$とおけば、$\mathcal{U}_{a, b} \subset D(\mathcal{R}_{a, b}, Y_{a, b}) \subset \mathcal{U}$が成り立つ。ステップ1で$\Phi = \lvert\psi\rvert \ge 0$とおくと、任意の有限$\mathcal{R}_0 \supset \mathcal{R}_{a, b}$と$Y \ge Y_{a, b}$に対して

$$
\begin{aligned}
\iint_{\mathcal{U}_{a, b}} \lvert\psi(z)\rvert\,\frac{dx\,dy}{y^2}
&\le \sum_{\gamma \in \mathcal{R}_0} \iint_{\mathcal{F}_Y} \lvert\psi(\gamma\tau)\rvert\,\frac{dx\,dy}{y^2} \\
&\le \iint_{\mathcal{U}} \lvert\psi(z)\rvert\,\frac{dx\,dy}{y^2}
\end{aligned}
$$

となるから、両側から極限をとって

$$
\sum_{\gamma \in \mathcal{R}} \iint_{\mathcal{F}} \lvert\psi(\gamma\tau)\rvert\,\frac{dx\,dy}{y^2}
= \iint_{\mathcal{U}} \lvert\psi(z)\rvert\,\frac{dx\,dy}{y^2} < \infty
$$

が成り立つ。

**ステップ3（切断と$3\varepsilon$評価による和・積分の交換）.**
任意の$\varepsilon > 0$をとる。$\iint_{\mathcal{U}}\lvert\psi\rvert\,\frac{dx\,dy}{y^2} < \infty$より、$\iint_{\mathcal{U} \setminus \mathcal{U}_{a, b}}\lvert\psi(z)\rvert\,\frac{dx\,dy}{y^2} < \varepsilon$となる$0 < a < b < \infty$を選ぶ。ステップ2の$Y_0 := Y_{a, b}$と$\mathcal{R}_0 := \mathcal{R}_{a, b}$を固定すると、任意の$Y \ge Y_0$で$\mathcal{U}_{a, b} \subset D(\mathcal{R}_0, Y) \subset \mathcal{U}$となる。

ステップ1とステップ2の絶対値等式から、残余全体の絶対値和が

$$
\begin{aligned}
\sum_{\gamma \in \mathcal{R}} \iint_{\mathcal{F}} \lvert\psi(\gamma\tau)\rvert\,\frac{dx\,dy}{y^2}
- \sum_{\gamma \in \mathcal{R}_0} \iint_{\mathcal{F}_Y} \lvert\psi(\gamma\tau)\rvert\,\frac{dx\,dy}{y^2}
&= \iint_{\mathcal{U} \setminus D(\mathcal{R}_0, Y)} \lvert\psi(z)\rvert\,\frac{dx\,dy}{y^2} \\
&\le \iint_{\mathcal{U} \setminus \mathcal{U}_{a, b}} \lvert\psi(z)\rvert\,\frac{dx\,dy}{y^2} < \varepsilon
\end{aligned}
$$

と抑えられる。ゆえに任意の$Y' > Y \ge Y_0$に対し、$\mathcal{F}_{Y'} \setminus \mathcal{F}_Y$上での一様収束から$\bigl\lvert\iint_{\mathcal{F}_{Y'}} S - \iint_{\mathcal{F}_Y} S\bigr\rvert \le \sum_{\gamma \in \mathcal{R}}\iint_{\mathcal{F}_{Y'} \setminus \mathcal{F}_Y}\lvert\psi(\gamma\tau)\rvert < \varepsilon$となる。したがってコーシーの収束判定条件により$I_{\mathcal{F}} := \lim_{Y' \to +\infty}\iint_{\mathcal{F}_{Y'}} S(\tau)\,\frac{dx\,dy}{y^2}$が存在し、$Y = Y_0$で$\bigl\lvert I_{\mathcal{F}} - \iint_{\mathcal{F}_{Y_0}} S\bigr\rvert \le \varepsilon$が成り立つ。

さらに$\mathcal{F}_{Y_0}$上の一様収束による項別積分とステップ1の折り畳み等式により、$\bigl\lvert \iint_{\mathcal{F}_{Y_0}} S - \iint_{D(\mathcal{R}_0, Y_0)}\psi\bigr\rvert \le \sum_{\gamma \in \mathcal{R} \setminus \mathcal{R}_0}\iint_{\mathcal{F}_{Y_0}}\lvert\psi(\gamma\tau)\rvert < \varepsilon$および$\bigl\lvert \iint_{D(\mathcal{R}_0, Y_0)}\psi - \iint_{\mathcal{U}}\psi\bigr\rvert \le \iint_{\mathcal{U} \setminus \mathcal{U}_{a, b}}\lvert\psi\rvert < \varepsilon$が得られる。三角不等式でこれら$3$式を足し合わせれば$\bigl\lvert I_{\mathcal{F}} - \iint_{\mathcal{U}}\psi\bigr\rvert < 3\varepsilon$となり、$\varepsilon > 0$の任意性から`(47.7)`が示された。$\blacksquare$

<!--ref:lattice-theta-poincare#lem-47-4|補題 {n}.4-->[補題 47.4](#lem-47-4)<!--/ref-->を$\langle P_m, f\rangle$へ適用する際、縦帯の底に近い領域での絶対可積分性<!--mn:mn-47-4-->は<!--ref:lattice-theta-poincare#lem-47-2|補題 {n}.2-->[補題 47.2](#lem-47-2)<!--/ref--> (2)の大域評価`(47.6)`によって保証される。これにより第$m$フーリエ係数の抽出公式と$S_k$の生成が同時に従う。

::: margin mn-47-4 | 縦帯の底における収束の仕組み | 縦帯の底に近い領域での絶対可積分性
基本領域$\mathcal{F}$は$y \ge \sqrt{3}/2$に浮いていますが、開展後の縦帯$\mathcal{U}$は実軸$y \to 0+$まで届きます。そこでは$e^{-2\pi m y} \to 1$となり指数減衰が効きませんが、$y^{k/2}\lvert f\rvert \le M_f$と測度$y^{-2}$を合わせた$y^{k/2 - 2}$が$k \ge 4$で非負べきになるため可積分性が保たれます。
:::

<a id="thm-47-4"></a>
> **定理 47.4（ピーターソンの係数抽出公式と$S_k$の生成）**
> 偶数$k \ge 4$および$m \in \mathbb{N}$に対して次が成り立つ。
>
> 1. **フーリエ係数の抽出公式**
>    任意の尖点形式$f(\tau) = \sum_{n=1}^\infty a_f(n)e(n\tau) \in S_k$に対し、
>
>    $$
>    \langle P_m, f\rangle
>    = \frac{\Gamma(k - 1)}{(4\pi m)^{k - 1}}\,a_f(m)
>    \tag{47.8}
>    $$
>
>    が成り立つ（ここで$\Gamma(k - 1) = (k - 2)!$）。
> 2. **ポアンカレ級数による$S_k$の生成**
>    $d := \lfloor k/12\rfloor$とおくと、有限集合$\{P_1, \dots, P_d\}$（したがって$\{P_m : m \in \mathbb{N}\}$全体）は$S_k$を張る（$d = 0$のときは空集合が零空間$\{0\}$を張るとみなす）。

**証明.** **(1)** $\psi(z) := \overline{e(mz)}\,f(z)\bigl(\operatorname{Im}(z)\bigr)^k$に対し<!--ref:lattice-theta-poincare#lem-47-4|補題 {n}.4-->[補題 47.4](#lem-47-4)<!--/ref-->の仮定を確かめる。$\mathcal{F}_Y$上では$\lvert f(\tau)\rvert y^k$が有界かつ<!--ref:lattice-theta-poincare#thm-47-3|定理 {n}.3-->[定理 47.3](#thm-47-3)<!--/ref--> (1)より$P_m$の級数が$\mathcal{F}_Y \subset V_{1/2, \sqrt{3}/2}$上一様収束するため、$\sum_{\gamma \in \mathcal{R}}\psi(\gamma\tau) = \overline{P_m(\tau)}\,f(\tau)\,y^k$も$\mathcal{F}_Y$上一様収束する。

次に縦帯$\mathcal{U}$上の絶対可積分性には、<!--ref:lattice-theta-poincare#lem-47-2|補題 {n}.2-->[補題 47.2](#lem-47-2)<!--/ref--> (2)の大域評価`(47.6)`（すべての$z = x + iy \in \mathbb{H}$で$y^{k/2}\lvert f(z)\rvert \le M_f$）を用いる。$\lvert\overline{e(mz)}\rvert = e^{-2\pi m y}$より$\mathcal{U}$上で

$$
\begin{aligned}
\frac{\lvert\psi(x + iy)\rvert}{y^2}
&= e^{-2\pi m y}\bigl(y^{k/2}\lvert f(x + iy)\rvert\bigr)y^{k/2 - 2} \\
&\le M_f\,y^{k/2 - 2} e^{-2\pi m y}
\end{aligned}
$$

が成り立ち、$k \ge 4$（$k/2 - 2 \ge 0$）と$m \ge 1$から$\iint_{\mathcal{U}}\lvert\psi(z)\rvert\,\frac{dx\,dy}{y^2} < \infty$が従う。

ゆえに`(47.7)`を適用できる。各固定した高さ$y > 0$では<!--ref:lattice-theta-poincare#thm-47-3|定理 {n}.3-->[定理 47.3](#thm-47-3)<!--/ref--> (2)により$f(x + iy) = \sum_{n=1}^\infty a_f(n) e^{-2\pi n y} e(nx)$が$x \in [-\frac{1}{2}, \frac{1}{2}]$上一様収束するため<!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref-->で項別積分でき、$\int_{-1/2}^{1/2} e\bigl((n - m)x\bigr)\,dx = \delta_{m, n}$と置換$t = 4\pi m y$および<!--ref:gamma-function#lem-11-1|第{n}章 補題 {n}.1-->[第11章 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->から

$$
\begin{aligned}
\langle P_m, f\rangle
&= \lim_{\substack{a \to 0+ \\ b \to +\infty}} \int_a^b \sum_{n=1}^\infty a_f(n) e^{-2\pi(m + n)y} \left(\int_{-1/2}^{1/2} e\bigl((n - m)x\bigr)\,dx\right) y^{k - 2}\,dy \\
&= a_f(m) \int_0^\infty y^{k - 2} e^{-4\pi m y}\,dy \\
&= \frac{a_f(m)}{(4\pi m)^{k - 1}} \int_0^\infty t^{k - 2} e^{-t}\,dt \\
&= \frac{\Gamma(k - 1)}{(4\pi m)^{k - 1}}\,a_f(m)
\end{aligned}
$$

を得る。

**(2)** $W := \operatorname{span}_{\mathbb{C}}\{P_1, \dots, P_d\} \subseteq S_k$とおく。$S_k$は有限次元空間（<!--ref:modular-forms-theta#thm-46-4|第{n}章 定理 {n}.4-->[第46章 定理 46.4](./ch46-lattice-theta-and-modular-forms.md#thm-46-4)<!--/ref--> (2)）かつ<!--ref:lattice-theta-poincare#thm-47-2|定理 {n}.2-->[定理 47.2](#thm-47-2)<!--/ref--> (2)より$\langle\cdot, \cdot\rangle$は$S_k$上の正定値エルミート内積であるため、$W$にグラム＝シュミット直交化法を適用して正規直交基底$e_1, \dots, e_r$（$0 \le r \le d$）をとれる。

任意の$g \in S_k$に対し$h := g - \sum_{j=1}^r \langle e_j, g\rangle e_j \in S_k$とおくと、すべての$1 \le j \le r$で$\langle e_j, h\rangle = 0$、したがって各$P_m \in W$（$1 \le m \le d$）で$\langle P_m, h\rangle = 0$が成り立つ。すると(1)の公式`(47.8)`と$h \in S_k$から$a_h(0) = a_h(1) = \cdots = a_h(d) = 0$が従う。<!--ref:modular-forms-theta#thm-46-4|第{n}章 定理 {n}.4-->[第46章 定理 46.4](./ch46-lattice-theta-and-modular-forms.md#thm-46-4)<!--/ref--> (2)（先頭$\lfloor k/12\rfloor + 1$係数による単射性）より$h = 0$、すなわち$g = \sum_{j=1}^r \langle e_j, g\rangle e_j \in W$となり、$S_k = W$が示された。$\blacksquare$

具体的な重さで$\{P_m\}_{m \ge 1}$の振る舞いを確かめよう。重さ$k = 12$では<!--ref:lattice-theta-poincare#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref--> (3)より$S_{12} = \mathbb{C}\Delta$かつ$a_\Delta(1) = 1,\ a_\Delta(2) = -24$である。`(47.8)`に$f = \Delta,\ m = 1$を代入すれば$\langle P_1, \Delta\rangle = \frac{10!}{(4\pi)^{11}} > 0$となるから、無限級数の各項を直接計算することなく<!--mn:mn-47-5-->**$P_1 \ne 0$**および$S_{12} = \mathbb{C}P_1$が従う。

::: margin mn-47-5 | 内積から非零性を判定する理由 | 無限級数の各項を直接計算することなく
剰余類和$P_1(\tau)$のフーリエ係数を直接展開するにはクローステルマン和とベッセル関数が現れ複雑になります。これに対し<!--ref:lattice-theta-poincare#thm-47-1|定理 {n}.1-->[定理 47.1](#thm-47-1)<!--/ref--> (3)で構成した$\Delta$との内積をとれば、先頭係数$a_\Delta(1) = 1$だけから$\langle P_1, \Delta\rangle > 0$が分かり$P_1 \ne 0$が導かれます。
:::

さらに$\dim S_{12} = 1$より$P_2 = \lambda P_1$（$\lambda \in \mathbb{C}$）と表せるため、$\Delta$との内積で第$1$変数の反線形性を使うと$\overline{\lambda}\langle P_1, \Delta\rangle = \langle P_2, \Delta\rangle = \frac{10!}{(8\pi)^{11}}(-24) = -\frac{3}{256}\langle P_1, \Delta\rangle$となる。よって実係数$\lambda = -\frac{3}{256}$が定まり、無限剰余類級数同士の間の比例関係

$$
P_2(\tau) = -\frac{3}{256}\,P_1(\tau) \qquad (k = 12)
$$

が得られる（重さ$16$での比例関係や、$2$次元となる最小の重さ$24$で$P_1, P_2$が線形独立になることは<!--ex:lattice-theta-poincare#exr-47-4|問題 {n}.4-->[問題 47.4](../exercises/ex47.md#exr-47-4)<!--/ex-->で調べる）。

次章<!--ch:hermitian-lattices-->[第48章](../outline.md#ch-hermitian-lattices)<!--/ch-->ではCM体上の正定値エルミート格子の類数有限性を示し、<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->では有限軌道集合上の代数的保型形式と重み付き内積を導入する。さらに<!--ch:seesaw-theta-chains-->[第52章](../outline.md#ch-seesaw-theta-chains)<!--/ch-->のテータリフト鎖と<!--ch:doubling-rallis-->[第55章](../outline.md#ch-doubling-rallis)<!--/ch-->のラリス内積公式において、平均化核と内積で算術的量を取り出す本節の手法が再び現れる。

---

<a id="sec-47-5"></a>
## §47.5 演習問題

---

<a id="col-47-01"></a>
::: info 章末余白コラム：内積が取り出す係数
本章は$E_8$格子の長さの二乗$2n$のベクトル数を求める問い（二次形式による自然数の表現個数の問題）から出発し、尖点形式のフーリエ係数を内積で取り出す公式へ到達した。実はこの$2$つの主題は、ピーターソン自身の研究の歩みとも重なっている。

ピーターソンは<!--ch:dedekind-hecke-->[第44章](./ch44-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->で数体の量指標と$L$関数を導入したヘッケに師事し、[`[Pet1939]`](../references/bibliography.md#bib-pet1939)併記の伝記冒頭に記されている通り、「$2r$変数の二次形式による自然数の表現」を主題として**1925年**に博士号を取得した。$2r = 8$変数（重さ$4$）の$E_8$格子では$S_4 = \{0\}$のため$E_4$だけで表現個数が$240\sigma_3(n)$と決まったが、重さ$k = r \ge 12$では尖点形式が現れ、約数和の主項からのずれ（たとえば重さ$12$の$\Delta$の係数$\tau(n)$、<!--ex:lattice-theta-poincare#exr-47-2|問題 {n}.2-->[問題 47.2](../exercises/ex47.md#exr-47-2)<!--/ex-->）を調べる必要が生じる。

ポアンカレ級数自体はそれ以前から知られていたが、ピーターソンは**1939年**の論文[`[Pet1939]`](../references/bibliography.md#bib-pet1939)で双曲面積に基づく内積を導入し、フーリエ係数の内積表示やアイゼンシュタイン級数と尖点形式の直交性（<!--ex:lattice-theta-poincare#exr-47-3|問題 {n}.3-->[問題 47.3](../exercises/ex47.md#exr-47-3)<!--/ex-->）を与えた。[`[Pet1939]`](../references/bibliography.md#bib-pet1939)の原論文は一般のフックス群・実数重さ・乗数系まで扱うのに対し、本章で扱った$\mathrm{SL}_2(\mathbb{Z})$・偶数重さ$k \ge 4$の議論はルドニック[`[Rud19]`](../references/bibliography.md#bib-rud19)に沿った現代的な特殊例への再構成である。

内積によって保型形式から算術的データを抽出する視点は、<!--ch:algebraic-automorphic-forms-->[第49章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->の質量重み付き内積や<!--ch:doubling-rallis-->[第55章](../outline.md#ch-doubling-rallis)<!--/ch-->のラリス内積公式へと引き継がれる。
:::
