# 第<!--chnum:continuation-->11<!--/chnum-->章 壁の向こうの鏡像対称性——ハンケル積分・自明な零点とリーマンの関数等式

<!--ch:identity-continuation-->[第7章](./ch07-identity-theorem-and-zeta-extension.md)<!--/ch-->で$\zeta(s)$は$s = 1$の壁を越えて穿孔右半平面$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$へ一意に解析接続され、<!--ch:gamma-function-->[第10章](./ch10-gamma-function-and-reflection.md)<!--/ch-->で相棒となる$\Gamma(s)$の解析接続・無零点性・相補公式・倍数公式も揃った。残る問いは2つである。$\zeta(s)$を$\operatorname{Re}(s) \le 0$まで押し広げて全平面$\mathbb{C}$上の有理型関数として確定できるか。そして左半平面へ渡った先でどんな特殊値と対称性が現れるのか。

手がかりは<!--ch:gamma-function-->[第10章](./ch10-gamma-function-and-reflection.md)<!--/ch-->冒頭の手計算にある。$\operatorname{Re}(s) > 1$と各$n \in \mathbb{N}$に対し置換$u = nt$で$\int_0^\infty e^{-nt} t^{s-1}\,dt = \Gamma(s)n^{-s}$を得る。これを$n = 1, 2, 3, \dots$で足し上げると等比級数$\sum_{n=1}^\infty e^{-nt} = \frac{1}{e^t - 1}$（$t > 0$）が現れ、
$$
\Gamma(s)\zeta(s) = \int_0^\infty \frac{t^{s-1}}{e^t - 1}\,dt
$$
へまとまる。しかしこの実積分は$t \to 0+$で$\left|\frac{t^{s-1}}{e^t - 1}\right| \sim t^{\operatorname{Re}(s) - 2}$ゆえ絶対収束域は$\operatorname{Re}(s) > 1$に限られ、原点$t = 0$が壁になる。

そこで実軸上の$t = 0$を踏む代わりに、複素平面から半径$r$の小円で原点をくるりと迂回するハンケル路をとれば、積分はすべての$s \in \mathbb{C}$で収束する整関数へ生まれ変わる。本章ではフーリエ解析もスターリング公式も使わず、<!--ch:complex-powers..gamma-function-->[第5章](./ch05-holomorphic-and-complex-powers.md)〜[第10章](./ch10-gamma-function-and-reflection.md)<!--/ch-->の複素解析のみで、<!--ref:continuation#sec-11-1|§{n}.1-->[§11.1](#sec-11-1)<!--/ref-->で全平面への解析接続、<!--ref:continuation#sec-11-2|§{n}.2-->[§11.2](#sec-11-2)<!--/ref-->でベルヌーイ数と自明な零点、<!--ref:continuation#sec-11-3|§{n}.3-->[§11.3](#sec-11-3)<!--/ref-->でリーマンの関数等式と完備化関数$\xi(s)$の対称性を完全に証明する。

---

<a id="sec-11-1"></a>
## §11.1 ハンケル積分表示と$\zeta(s)$の全平面有理型接続

::: prereq
### 定理 5.4・命題 5.3（対数主値と正底の複素べき） | <!--ref:complex-powers#thm-5-4|第{n}章 §{n}.4 定理 {n}.4-->[第5章 §5.4 定理 5.4](./ch05-holomorphic-and-complex-powers.md#thm-5-4)<!--/ref-->
主値$\operatorname{Log} z$の正則性、$e^z = 1 \iff z \in 2\pi i\mathbb{Z}$（<!--ref:complex-powers#prop-5-2|命題 {n}.2-->[命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->）、および正底$a^s$の指数法則と$|a^s| = a^{\operatorname{Re}(s)}$（<!--ref:complex-powers#prop-5-3|命題 {n}.3-->[命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref-->）。

### 定理 6.2（星形領域のコーシーの積分定理） | <!--ref:cauchy-integral#thm-6-2|第{n}章 §{n}.2 定理 {n}.2-->[第6章 §6.2 定理 6.2](./ch06-cauchy-integral-and-analyticity.md#thm-6-2)<!--/ref-->
星形領域内の閉曲線積分の消滅と線積分の基本性質（<!--ref:cauchy-integral#lem-6-1|補題 {n}.1-->[補題 6.1](./ch06-cauchy-integral-and-analyticity.md#lem-6-1)<!--/ref-->）。

### 定理 7.1・定理 7.4・定理 7.5（一致の定理・パラメータ積分・$\Omega_+$への接続） | <!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->
一致の定理（<!--ref:identity-continuation#thm-7-1|定理 {n}.1-->[定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）、可積分優関数による広義積分の正則性（<!--ref:identity-continuation#thm-7-4|定理 {n}.4-->[定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->）、および$\Omega_+$上の$\zeta(s)$の正則性。

### 定理 8.2・命題 8.1（特異点分類と留数公式） | <!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->
除去可能特異点定理、単純極の判定、および留数計算公式（<!--ref:residues#prop-8-1|命題 {n}.1-->[命題 8.1](./ch08-laurent-series-and-residues.md#prop-8-1)<!--/ref-->）。

### 命題 9.1（有理型関数の演算と一致の定理） | <!--ref:argument-products#prop-9-1|第{n}章 §{n}.2 命題 {n}.1-->[第9章 §9.2 命題 9.1](./ch09-argument-principle-and-infinite-products.md#prop-9-1)<!--/ref-->
有理型関数の積の有理型性と一致の定理。

### 補題 10.1・定理 10.1・定理 10.2・定理 10.3（$\Gamma(s)$のオイラー積分・極と留数・逆数と相補公式） | <!--ref:gamma-function#thm-10-3|第{n}章 §{n}.3 定理 {n}.3-->[第10章 §10.3 定理 10.3](./ch10-gamma-function-and-reflection.md#thm-10-3)<!--/ref-->
オイラー積分（<!--ref:gamma-function#lem-10-1|補題 {n}.1-->[補題 10.1](./ch10-gamma-function-and-reflection.md#lem-10-1)<!--/ref-->）、極の留数（<!--ref:gamma-function#thm-10-1|定理 {n}.1-->[定理 10.1](./ch10-gamma-function-and-reflection.md#thm-10-1)<!--/ref-->）、整関数$\frac{1}{\Gamma(s)}$の補完値（<!--ref:gamma-function#thm-10-2|定理 {n}.2-->[定理 10.2](./ch10-gamma-function-and-reflection.md#thm-10-2)<!--/ref-->）、および整関数版相補公式$\frac{1}{\Gamma(s)}\cdot\frac{1}{\Gamma(1 - s)} = \frac{\sin(\pi s)}{\pi}$。
:::

まず章頭の**メリン積分**（Mellin integral）による表示を、有限等比級数と剰余積分の直接評価で証明しよう。

<a id="lem-11-1"></a>
> **補題 11.1（$\operatorname{Re}(s) > 1$における$\Gamma(s)\zeta(s)$のメリン積分表示）**
> $\operatorname{Re}(s) > 1$を満たすすべての$s \in \mathbb{C}$に対して、広義リーマン積分$\int_0^\infty \frac{t^{s-1}}{e^t - 1}\,dt$は絶対収束し、
>
> $$
> \Gamma(s)\zeta(s) = \int_0^\infty \frac{t^{s-1}}{e^t - 1}\,dt
> $$
>
> が成り立つ（$t^{s-1} = \exp\bigl((s - 1)\log t\bigr)$）。

**証明.** $s = \sigma + i\tau$（$\sigma > 1$）を固定する。$t > 0$で$e^t - 1 = \sum_{k=1}^\infty \frac{t^k}{k!} > t$、また$t \ge 1$で$e^t - 1 = e^t(1 - e^{-t}) \ge (1 - e^{-1})e^t$ゆえ、
$$
\left|\frac{t^{s-1}}{e^t - 1}\right|
\le \begin{cases}
t^{\sigma - 2} & (0 < t \le 1), \\
(1 - e^{-1})^{-1} e^{-t} t^{\sigma - 1} & (t > 1).
\end{cases}
$$
$\sigma - 2 > -1$より$\int_0^1 t^{\sigma - 2}\,dt = \frac{1}{\sigma - 1} < \infty$、またオイラー積分の収束より$\int_1^\infty e^{-t} t^{\sigma - 1}\,dt \le \Gamma(\sigma) < \infty$だから絶対収束する。

各$n \in \mathbb{N}$と$0 < \varepsilon < R$で置換$u = nt$を行い$\varepsilon \to 0+,\ R \to +\infty$とすれば$\int_0^\infty e^{-nt} t^{s-1}\,dt = \Gamma(s)n^{-s}$（絶対収束）を得る。任意の$N \in \mathbb{N}$と$t > 0$に対し有限等比級数より
$$
\frac{1}{e^t - 1} - \sum_{n=1}^N e^{-nt}
= \frac{e^{-Nt}}{e^t - 1}.
$$
両辺に$t^{s-1}$を掛けて$(0, \infty)$で積分する（各項は絶対収束するから線形性が成り立つ）：
$$
\begin{aligned}
&\int_0^\infty \frac{t^{s-1}}{e^t - 1}\,dt
- \Gamma(s)\sum_{n=1}^N n^{-s} \\
&\quad = \int_0^\infty \frac{e^{-Nt} t^{s-1}}{e^t - 1}\,dt.
\end{aligned}
$$
右辺を$R_N(s)$とおくと、$e^t - 1 > t$と$\sigma - 1 > 0$、および置換$u = Nt$より
$$
\begin{aligned}
|R_N(s)|
&\le \int_0^\infty e^{-Nt} t^{\sigma - 2}\,dt \\
&= N^{1 - \sigma}\Gamma(\sigma - 1)
\xrightarrow{N \to \infty} 0.
\end{aligned}
$$
一方$\sum_{n=1}^N n^{-s} \to \zeta(s)$ゆえ主張を得る。$\blacksquare$

一方$0 < t \le 1$では$m \ge 1$に対し$t^m \le t$ゆえ、指数級数に代入して$e^t - 1 = \sum_{m=1}^\infty \frac{t^m}{m!} \le (e - 1)t$を得る。よって実数$\sigma \le 1$では$t^{\sigma - 1} \ge 1$より$\frac{t^{\sigma - 1}}{e^t - 1} \ge \frac{1}{(e - 1)t}$となって原点側で発散し、一般の複素数$s = \sigma + i\tau$でも被積分関数の絶対値は$\sigma$の場合に一致する（$\left|\frac{t^{s - 1}}{e^t - 1}\right| = \frac{t^{\sigma - 1}}{e^t - 1}$）ため$\operatorname{Re}(s) \le 1$では絶対収束しない。そこで正の実軸$[0, +\infty)$を切断した領域$\mathbb{C} \setminus [0, +\infty)$上で、$-z \in \mathbb{C} \setminus (-\infty, 0]$に対する主値対数$\operatorname{Log}(-z) = \log|z| + i\operatorname{Arg}(-z)$（$\operatorname{Arg}(-z) \in (-\pi, \pi)$）を用いて正則関数
$$
(-z)^{s-1} := \exp\bigl((s - 1)\operatorname{Log}(-z)\bigr)
$$
を定める。正の実数$t > 0$と小角$\delta \in (0, \frac{\pi}{2})$に対し、偏角$\operatorname{Arg}(-z)$は次の境界値をとる：
- **上岸**（$z = t e^{i\delta}$）
  $-z = t e^{i(-\pi + \delta)}$（第3象限）ゆえ$\operatorname{Arg}(-z) = -\pi + \delta \to -\pi$。
- **下岸**（$z = t e^{-i\delta}$）
  $-z = t e^{i(\pi - \delta)}$（第2象限）ゆえ$\operatorname{Arg}(-z) = \pi - \delta \to +\pi$。
- **原点周りの正向き円周**（$z = r e^{i\theta},\ \theta \in (0, 2\pi)$）
  $-z = r e^{i(\theta - \pi)}$で$\theta - \pi \in (-\pi, \pi)$ゆえ$\operatorname{Arg}(-r e^{i\theta}) = \theta - \pi$となり、$\theta \to 0+$で$-\pi$、$\theta \to 2\pi-$で$+\pi$へ連続に繋がる。

これに合わせて、正の実軸の上岸を$\infty \to r$、原点周りを半径$r$の正向き小円で$1$周し、下岸を$r \to \infty$へ戻る積分路$\mathcal{H}_r$上でハンケル積分を定義しよう<!--mn:mn-11-1-->。

::: margin mn-11-1 | 定義冒頭の負号と半径$r < 2\pi$の理由 | 上岸を$\infty \to r$、原点周りを半径$r$の正向き小円で$1$周し、下岸を$r \to \infty$へ戻る積分路$\mathcal{H}_r$
上岸（向き$\infty \to r$・偏角$-\pi$）と下岸（向き$r \to \infty$・偏角$+\pi$）の係数の和は$e^{i\pi(s-1)} - e^{-i\pi(s-1)} = 2i\sin(\pi(s - 1)) = -2i\sin(\pi s)$と負符号を伴います。そのため定義冒頭に負号$-\frac{1}{2\pi i}$を置くことで直線部の係数が正の$+\frac{\sin(\pi s)}{\pi}$になります。また$e^z - 1 = 0 \iff z \in 2\pi i\mathbb{Z}$なので、原点の次の極$\pm 2\pi i$を避けるため$0 < r < 2\pi$にとります。
:::

<a id="def-11-1"></a>
> **定義 11.1（ハンケル路$\mathcal{H}_r$とハンケル積分$H(s)$）**
> $r \in (0, 2\pi)$と$s \in \mathbb{C}$に対し、上岸・小円・下岸の3つの積分
>
> $$
> \begin{aligned}
> I_{\mathrm{top}}(s; r)
> &:= -\int_r^\infty \frac{t^{s-1} e^{-i\pi(s - 1)}}{e^t - 1}\,dt, \\
> I_{\mathrm{circ}}(s; r)
> &:= \int_0^{2\pi} \frac{e^{(s - 1)(\log r + i(\theta - \pi))}}{e^{r e^{i\theta}} - 1}\,i r e^{i\theta}\,d\theta, \\
> I_{\mathrm{bot}}(s; r)
> &:= \int_r^\infty \frac{t^{s-1} e^{i\pi(s - 1)}}{e^t - 1}\,dt
> \end{aligned}
> $$
>
> の和を$\int_{\mathcal{H}_r} \frac{(-z)^{s-1}}{e^z - 1}\,dz$と表し、**ハンケル積分**（Hankel integral）を
>
> $$
> \begin{aligned}
> H^{(r)}(s)
> &:= -\frac{1}{2\pi i}\int_{\mathcal{H}_r} \frac{(-z)^{s-1}}{e^z - 1}\,dz \\
> &= \frac{\sin(\pi s)}{\pi}\int_r^\infty \frac{t^{s-1}}{e^t - 1}\,dt \\
> &\quad - \frac{1}{2\pi i} I_{\mathrm{circ}}(s; r)
> \end{aligned}
> $$
>
> と定める（$I_{\mathrm{top}} + I_{\mathrm{bot}}$の係数が$e^{i\pi(s - 1)} - e^{-i\pi(s - 1)} = -2i\sin(\pi s)$であることによる）。

定義冒頭の負号がどう効くか、$s = 0, -1$で見通しを立てておこう。いずれの点でも$\sin(\pi s) = 0$で直線部が消え、小円上で分子の$(-z)^{s - 1}$が一価の整数べき$(-z)^{-1} = -z^{-1}$および$(-z)^{-2} = z^{-2}$に戻るため、
$$
\begin{aligned}
H^{(r)}(0)
&= +\frac{1}{2\pi i}\int_{C(0, r)} \frac{dz}{z(e^z - 1)} \\
&= +\operatorname{Res}_{z = 0}\frac{1}{z(e^z - 1)}, \\
H^{(r)}(-1)
&= -\frac{1}{2\pi i}\int_{C(0, r)} \frac{dz}{z^2(e^z - 1)} \\
&= -\operatorname{Res}_{z = 0}\frac{1}{z^2(e^z - 1)}
\end{aligned}
$$
という符号付きの原点留数に帰着する。これらの留数が具体的にどの値をとり、$H(0), H(-1)$と$\zeta(0), \zeta(-1)$の符号が確かに整合するかは、<!--ref:continuation#sec-11-2|§{n}.2-->[§11.2](#sec-11-2)<!--/ref-->（<!--ref:continuation#thm-11-2|定理 {n}.2-->[定理 11.2](#thm-11-2)<!--/ref-->）のベルヌーイ数による展開で厳密に回収する。

<a id="thm-11-1"></a>
> **定理 11.1（ハンケル積分表示と$\zeta(s)$の全平面への一意的有理型接続）**
> 1. **整関数性と半径$r$からの独立性**
>    任意の$r \in (0, 2\pi)$に対して$H^{(r)}(s)$は$\mathbb{C}$上の**整関数**であり、その値は$r \in (0, 2\pi)$に依存しない。以下これを$H(s)$と記す。
> 2. **右半平面での一致**
>    $\operatorname{Re}(s) > 1$を満たすすべての$s \in \mathbb{C}$に対して（$\frac{1}{\Gamma(1 - s)}$は$s = 2, 3, \dots$での補完値$0$を含む整関数としての値）
>
>    $$
>    \begin{aligned}
>    H(s)
>    &= \frac{\sin(\pi s)}{\pi}\Gamma(s)\zeta(s) \\
>    &= \frac{1}{\Gamma(1 - s)}\zeta(s)
>    \end{aligned}
>    $$
>
>    が成り立つ。
> 3. **全平面への一意的有理型解析接続**
>    $\mathbb{C} \setminus \mathbb{N}$上で
>
>    $$
>    \zeta(s) := \Gamma(1 - s)H(s)
>    $$
>
>    と定めると、$s = 2, 3, 4, \dots$はすべて**除去可能特異点**となって解消し、$\zeta(s)$は$\mathbb{C} \setminus \{1\}$上正則な$\mathbb{C}$上の有理型関数へ延長される。この延長は<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (3)の$\Omega_+$上の延長と一致し、$s = 1$は唯一の極（**単純極**）であって$\operatorname{Res}_{s=1}\zeta(s) = 1$を満たす（また$H(1) = -1$、整数$m \ge 2$で$H(m) = 0$）。さらに$\mathbb{C} \setminus \{1\}$上の正則関数として$\operatorname{Re}(s) > 1$で$\sum_{n=1}^\infty n^{-s}$と一致するものはこの関数に限られる。

**証明.** **ステップ1（整関数性）.** $r \in (0, 2\pi)$を固定し、$J_r(s) := \int_r^\infty \frac{t^{s-1}}{e^t - 1}\,dt$にパラメータ積分の正則性定理を$\Omega = \mathbb{C},\ I = (r, \infty)$で適用する。被積分関数$(s, t) \mapsto \frac{t^{s - 1}}{e^t - 1}$は$\mathbb{C} \times (r, \infty)$上で連続であり、各$t > r$を固定すると$s$について整関数である。任意の非空コンパクト集合$K \subset \mathbb{C}$に対し$\sigma_1 := \min_{s \in K}\operatorname{Re}(s),\ \sigma_2 := \max_{s \in K}\operatorname{Re}(s)$とおき、自然数$m \ge \sigma_2 - 1$を選ぶ。$t > r$では$e^t - 1 \ge (1 - e^{-r})e^t$であり、また$r < t \le 1$では$t^{\operatorname{Re}(s) - 1} \le t^{\sigma_1 - 1} \le \max(r^{\sigma_1 - 1}, 1)$、$t > \max(r, 1)$では$t^{\operatorname{Re}(s) - 1} \le t^{\sigma_2 - 1} \le t^m < 2^m m!\, e^{t/2}$ゆえ、
$$
M_K(t) := \frac{\max(r^{\sigma_1 - 1}, 1) + 2^m m!\, e^{t/2}}{(1 - e^{-r})e^t}
$$
が$K \times (r, \infty)$上で被積分関数を抑え、$\int_r^\infty M_K(t)\,dt < \infty$を満たす。よって$J_r(s)$は整関数である。

小円部$I_{\mathrm{circ}}(s; r)$も、$|z| = r \in (0, 2\pi)$上で分母に零点がなく$c_r := \min_{\theta \in [0, 2\pi]}|e^{r e^{i\theta}} - 1| > 0$であり、両端$\theta = 0, 2\pi$で片側値（偏角$-\pi, +\pi$）をとることで被積分関数は$\mathbb{C} \times [0, 2\pi]$上で連続かつ各$\theta \in [0, 2\pi]$で$s$の整関数となる。したがって任意のコンパクト集合$K$上で定数優関数がとれて$I_{\mathrm{circ}}(s; r)$も整関数となり、$H^{(r)}(s)$は整関数である。

**ステップ2（$r \in (0, 2\pi)$からの独立性）.** $0 < r_1 < r_2 < 2\pi$と$s \in \mathbb{C}$を固定する。開集合$U_0 := D(0, 2\pi) \setminus [0, 2\pi)$は$-r_1$中心の星形領域であり（凸集合$D(0, 2\pi)$と$-r_1$中心の星形領域$\mathbb{C} \setminus [0, +\infty)$の共通部分）、$D(0, 2\pi)$内の$e^z - 1$の零点は$z = 0 \notin U_0$のみゆえ$f_s(z) := \frac{(-z)^{s-1}}{e^z - 1}$は$U_0$上で正則である。

各$\delta \in (0, \frac{\pi}{4})$に対し、$U_0$内の閉曲線$\Gamma_\delta := \gamma_+^\delta + C_{r_1, \delta} + \gamma_-^\delta + (-C_{r_2, \delta})$を、上岸$\gamma_+^\delta$（$z = t e^{i\delta},\ dz = e^{i\delta}\,dt,\ t\colon r_2 \to r_1$）、内円弧$C_{r_1, \delta}$（$r_1 e^{i\theta},\ \theta\colon \delta \to 2\pi - \delta$）、下岸$\gamma_-^\delta$（$z = t e^{-i\delta},\ dz = e^{-i\delta}\,dt,\ t\colon r_1 \to r_2$）、外円弧$-C_{r_2, \delta}$（$r_2 e^{i\theta},\ \theta\colon 2\pi - \delta \to \delta$）の連結で定める。星形領域のコーシーの積分定理より$\int_{\Gamma_\delta} f_s(z)\,dz = 0$である。

直線部分の被積分関数は上岸で$\frac{e^{(s - 1)(\log t + i(-\pi + \delta))}}{e^{t e^{i\delta}} - 1} e^{i\delta}$、下岸で$\frac{e^{(s - 1)(\log t + i(\pi - \delta))}}{e^{t e^{-i\delta}} - 1} e^{-i\delta}$である。コンパクト集合$[r_1, r_2] \times [0, \frac{\pi}{4}]$上では$\operatorname{Re}(t e^{\pm i\delta}) = t\cos\delta \ge \frac{r_1}{\sqrt{2}} > 0$ゆえ$|e^{t e^{\pm i\delta}} - 1| \ge e^{r_1/\sqrt{2}} - 1 > 0$であり、$\delta = 0$には上岸と下岸で別々の片側極限（偏角$-\pi$と$+\pi$）を与えることでそれぞれの被積分関数は$[r_1, r_2] \times [0, \frac{\pi}{4}]$上で連続（ゆえに一様連続）になる。したがって$\delta \to 0+$で$e^{\pm i\delta} \to 1$のもと$t \in [r_1, r_2]$上一様収束して、両岸の極限は$I_{\mathrm{top}}(s; r_1) - I_{\mathrm{top}}(s; r_2)$と$I_{\mathrm{bot}}(s; r_1) - I_{\mathrm{bot}}(s; r_2)$になる。また両円弧の被積分関数も両端$\theta = 0, 2\pi$で片側値をとれば分母に零点のない閉区間$[0, 2\pi]$上で連続（ゆえに有界）だから、$\delta \to 0+$の極限は$I_{\mathrm{circ}}(s; r_1)$と$-I_{\mathrm{circ}}(s; r_2)$になる。合計が$0$であるから$-\frac{1}{2\pi i}$を掛けて$H^{(r_1)}(s) = H^{(r_2)}(s)$を得る。

**ステップ3（$\operatorname{Re}(s) > 1$での$r \to 0+$極限と(2)）.** $s = \sigma + i\tau$（$\sigma > 1$）を固定し、$r \in (0, \frac{1}{2}]$をとる。$|z| = r \le \frac{1}{2}$では
$$
\begin{aligned}
\left|\frac{e^z - 1}{z} - 1\right|
&\le r\sum_{k=2}^\infty \frac{1}{k!} \\
&= r(e - 2) < \frac{1}{2}
\end{aligned}
$$
ゆえ$|e^z - 1| \ge \frac{r}{2}$である。また$\theta \in (0, 2\pi)$で$\left|e^{(s - 1)(\log r + i(\theta - \pi))}\right| \le r^{\sigma - 1} e^{\pi|\tau|}$だから、
$$
\begin{aligned}
|I_{\mathrm{circ}}(s; r)|
&\le \int_0^{2\pi} \frac{r^{\sigma - 1} e^{\pi|\tau|}}{r/2} r\,d\theta \\
&= 4\pi e^{\pi|\tau|} r^{\sigma - 1}
\xrightarrow{r \to 0+} 0.
\end{aligned}
$$
一方<!--ref:continuation#lem-11-1|補題 {n}.1-->[補題 11.1](#lem-11-1)<!--/ref-->の絶対収束から$J_r(s) \to \Gamma(s)\zeta(s)$ゆえ、$r$独立性よりすべての$\operatorname{Re}(s) > 1$で$H(s) = \frac{\sin(\pi s)}{\pi}\Gamma(s)\zeta(s)$を得る。ここで$1/\Gamma(w)$を$w \in \mathbb{Z}_{\le 0}$での値$0$で補完して整関数へ延長したものを$W(w)$とおく。整関数版相補公式は$W(s)W(1 - s) = \frac{\sin(\pi s)}{\pi}$であり、$\operatorname{Re}(s) > 1$では$\Gamma(s)$が正則かつ非零で$\Gamma(s)W(s) = 1$ゆえ、両辺に$\Gamma(s)$を掛けて$\frac{\sin(\pi s)}{\pi}\Gamma(s) = W(1 - s)$、すなわち$H(s) = W(1 - s)\zeta(s)$（$s = 2, 3, \dots$では補完値$W(1 - s) = 0$）を得る。

**ステップ4（全平面への接続と極の確定）.** $Z(s) := \Gamma(1 - s)H(s)$は有理型関数と整関数の積ゆえ、有理型関数の積の有理型性より$\mathbb{C}$上の有理型関数であり、極の候補は$\Gamma(1 - s)$の極集合$\mathbb{N}$に限られる。

各整数$m \ge 2$では、ステップ3の$H(s) = W(1 - s)\zeta(s)$（$\operatorname{Re}(s) > 1$）と$W(1 - m) = 0$から$H(m) = 0$であり、穿孔近傍$D^*(m, \frac{1}{2})$で$Z(s)$が正則関数$\zeta(s)$に一致するため、除去可能特異点定理より$s = m$は除去可能特異点となって$\zeta(m)$で補完される。

$s = 1$では$\sin\pi = 0$かつ$(-z)^0 = 1$ゆえ、商の留数公式より
$$
\begin{aligned}
H(1)
&= -\frac{1}{2\pi i}\int_{C(0, r)} \frac{dz}{e^z - 1} \\
&= -\operatorname{Res}_{z=0}\frac{1}{e^z - 1} \\
&= -1.
\end{aligned}
$$
また$w := 1 - s$とおけば$(s - 1)\Gamma(1 - s) = -w\Gamma(w) \xrightarrow{s \to 1} -1$ゆえ、
$$
\begin{aligned}
\lim_{s \to 1}(s - 1)Z(s)
&= (-1)\cdot H(1) \\
&= 1 \ne 0.
\end{aligned}
$$
したがって$s = 1$は$Z(s)$の単純極で$\operatorname{Res}_{s=1}Z(s) = 1$である。

最後に、$Z(s)$は$\mathbb{C} \setminus \{1\}$上正則で$\operatorname{Re}(s) > 1$において$\Omega_+$上の延長$\zeta(s)$に一致するから、連結領域$\Omega_+$上の一致の定理より$\Omega_+$全域で一致する。$\mathbb{C} \setminus \{1\}$も連結領域（任意の2点を線分と$1$を迂回する小半円で結べる）ゆえ、$\operatorname{Re}(s) > 1$で$\sum_{n=1}^\infty n^{-s}$と一致する$\mathbb{C} \setminus \{1\}$上の正則関数は$Z(s)$ただ一つに限られる。$\blacksquare$

ここで半径$r$の壁に注目しよう。$0 < r < 2\pi$の範囲では$H^{(r)}(s)$は不変だが、外円半径$R$を$2\pi$より外側へ広げていくと虚軸上の極$z = \pm 2\pi i k$を次々に拾い上げる。この実験的観察が<!--ref:continuation#sec-11-3|§{n}.3-->[§11.3](#sec-11-3)<!--/ref-->の関数等式へ直結する。

<a id="fig-11-01"></a>
::: figure fig-11-01 対話型図解 11.1：ハンケル路の変形と極$\pm 2\pi i k$の拾い上げ
1. $r = 1.5$を固定して外円半径$R$を$2.5$〜$29$で動かし、極上の$R = 2\pi$（外円積分は未定義）と極手前の$R = 6.28$の違いや、極対$\pm 2\pi i k$の通過で留数和$S_N(s)$が段差状に変わる様子を観察しよう。
2. $s = -1$で$R$を$3\pi, 5\pi, 7\pi, 9\pi$に近い値へ順に動かし、留数和$S_N(s)$と外円積分の寄与$-\frac{1}{2\pi i}I_{\mathrm{circ}}(s; R)$の大きさを比べよう（数値観察であり、証明は後の関数等式の節で行う）。
:::

::: tip ここを覚えておこう（後の章への伏線）：ハンケル積分$H(s)$の2つの顔
<!--ref:continuation#thm-11-1|定理 {n}.1-->[定理 11.1](#thm-11-1)<!--/ref-->の$\zeta(s) = \Gamma(1 - s)H(s)$は、$s = -n$では原点$z = 0$の留数から負の整数値と自明な零点（次節）を与え、$\operatorname{Re}(s) < 0$では外円を膨らませて虚軸上の極$\pm 2\pi i k$の留数を拾うことで関数等式（<!--ref:continuation#sec-11-3|§{n}.3-->[§11.3](#sec-11-3)<!--/ref-->）を生みます。これは<!--ch:riemann-1859-->[第19章](../outline.md#ch-riemann-1859)<!--/ch-->で読むリーマン1859年論文の第1証明の骨格です。
:::

---

<a id="sec-11-2"></a>
## §11.2 負の整数値・ベルヌーイ数と自明な零点

::: prereq
### 定理 5.3・定理 6.5（テイラー展開と係数の一意性） | <!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref-->
開円板$D(0, 2\pi)$上の正則関数のべき級数展開可能性と係数の一意性（<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->）。

### 定理 8.1・定義 8.2（ローラン展開と留数） | <!--ref:residues#def-8-2|第{n}章 §{n}.2 定義 {n}.2-->[第8章 §8.2 定義 8.2](./ch08-laurent-series-and-residues.md#def-8-2)<!--/ref-->
ローラン展開の一意性（<!--ref:residues#thm-8-1|定理 {n}.1-->[定理 8.1](./ch08-laurent-series-and-residues.md#thm-8-1)<!--/ref-->）と留数$c_{-1} = \frac{1}{2\pi i}\int_{C(0, r)} f(w)\,dw$。

### 補題 10.1（階乗補間） | <!--ref:gamma-function#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-gamma-function-and-reflection.md#lem-10-1)<!--/ref-->
すべての$n \in \mathbb{Z}_{\ge 0}$に対する$\Gamma(n + 1) = n!$。

### 定理 11.1（ハンケル積分表示） | <!--ref:continuation#thm-11-1|第{n}章 §{n}.1 定理 {n}.1-->[第11章 §11.1 定理 11.1](#thm-11-1)<!--/ref-->
$\mathbb{C} \setminus \mathbb{N}$上の表示$\zeta(s) = \Gamma(1 - s)H(s)$。
:::

「$1 + 2 + 3 + \cdots = -\frac{1}{12}$」という話題を見かけたことがあるかもしれない。むろん級数$\sum_{n=1}^\infty n$自体は$+\infty$へ発散する。この式の正確な数学的意味は、$\operatorname{Re}(s) > 1$の$\sum_{n=1}^\infty n^{-s}$を全平面へ一意に解析接続した$\zeta(s)$の$s = -1$における値が$\zeta(-1) = -\frac{1}{12}$である、ということである。

$s = -n$（$n \in \mathbb{Z}_{\ge 0}$）では$\sin(-\pi n) = 0$で直線部が丸ごと消え、原点周りの小円留数だけが残る。その係数を担うのがベルヌーイ数である。

<a id="def-11-2"></a>
> **定義 11.2（ベルヌーイ数$B_n$）**
> $e^z - 1 = 0 \iff z \in 2\pi i\mathbb{Z}$より$|z| < 2\pi$における分母の零点は$z = 0$のみであるから、関数$g(z) := \frac{z}{e^z - 1}$は$D^*(0, 2\pi)$上で正則であり、$\lim_{z \to 0} g(z) = 1$ゆえ$g(0) := 1$と補完すれば$D(0, 2\pi)$上で正則である。そのテイラー展開
>
> $$
> \frac{z}{e^z - 1} = \sum_{n=0}^\infty \frac{B_n}{n!} z^n
> \qquad (|z| < 2\pi)
> $$
>
> の係数$\{B_n\}_{n=0}^\infty$を**ヤコブ・ベルヌーイ**（Jacob Bernoulli）に因み**ベルヌーイ数**（Bernoulli numbers）という（本書では$B_1 = -\frac{1}{2}$となるこの標準規約を用いる<!--mn:mn-11-2-->）。

::: margin mn-11-2 | ベルヌーイ数の符号規約 | 本書では$B_1 = -\frac{1}{2}$となるこの標準規約を用いる
文献によっては$\frac{z}{1 - e^{-z}} = \frac{z}{e^z - 1} + z$を母関数として$B_1^+ = +\frac{1}{2}$とする規約もあります。$n \ne 1$では両規約は一致しますが$n = 1$だけ符号が反転します。$B_1 = -\frac{1}{2}$規約では$\zeta(-n) = (-1)^n\frac{B_{n+1}}{n+1}$が$n = 0$を含め例外なく1本の式で表せます。
:::

<a id="lem-11-2"></a>
> **補題 11.2（ベルヌーイ数の漸化式・有理性・奇数番の消滅）**
> 1. **初期値と漸化式**
>    $B_0 = 1$であり、任意の$m \in \mathbb{N}$に対して
>
>    $$
>    \sum_{k=0}^m \binom{m + 1}{k} B_k = 0
>    $$
>
>    が成り立つ。とくにすべての$n \in \mathbb{Z}_{\ge 0}$で$B_n \in \mathbb{Q}$であり、
>
>    $$
>    \begin{aligned}
>    B_0 &= 1, & B_1 &= -\frac{1}{2}, & B_2 &= \frac{1}{6}, \\
>    B_3 &= 0, & B_4 &= -\frac{1}{30}, & B_6 &= \frac{1}{42}.
>    \end{aligned}
>    $$
>
> 2. **$3$以上の奇数番の消滅**
>    すべての正の整数$k \in \mathbb{N}$に対して$B_{2k+1} = 0$である。

**証明.** **(1)** $D(0, 2\pi)$上で$z = (e^z - 1)g(z) = \left(\sum_{j=1}^\infty \frac{z^j}{j!}\right)\left(\sum_{k=0}^\infty \frac{B_k}{k!} z^k\right)$が絶対収束する。べき級数展開の係数比較により、$z^1$の係数から$B_0 = 1$、また$m \ge 1$の$z^{m+1}$の係数から$\sum_{k=0}^m \frac{B_k}{k!(m + 1 - k)!} = 0$を得る。両辺に$(m + 1)!$を掛ければ漸化式が従い、$\binom{m+1}{m} = m + 1 \ne 0$ゆえ帰納的に$B_n \in \mathbb{Q}$である。$m = 1, 2, 3, 4$を順に解くと、
$$
\begin{aligned}
1 + 2B_1 &= 0 &&\implies B_1 = -\frac{1}{2}, \\
1 + 3B_1 + 3B_2 &= 0 &&\implies B_2 = \frac{1}{6}, \\
1 + 4B_1 + 6B_2 + 4B_3 &= 0 &&\implies B_3 = 0, \\
1 + 5B_1 + 10B_2 + 5B_4 &= 0 &&\implies B_4 = -\frac{1}{30}
\end{aligned}
$$
を得る。さらに$m = 5$では$1 + 6B_1 + 15B_2 + 15B_4 + 6B_5 = 6B_5 = 0$より$B_5 = 0$となり、$m = 6$では
$$
\begin{aligned}
1 + 7B_1 + 21B_2 + 35B_4 + 7B_6 &= 0, \\
1 - \frac{7}{2} + \frac{7}{2} - \frac{7}{6} + 7B_6 &= 0
\end{aligned}
$$
から$B_6 = \frac{1}{42}$を得る（$B_8$以降の計算と$\zeta(2k)$への応用は<!--ex:continuation#exr-11-1|問題 {n}.1-->[問題 11.1](../exercises/ex11.md#exr-11-1)<!--/ex-->で扱う）。

**(2)** $D^*(0, 2\pi)$上で
$$
\begin{aligned}
h(z)
&:= g(z) + \frac{z}{2} \\
&= \frac{z(e^{z/2} + e^{-z/2})}{2(e^{z/2} - e^{-z/2})}
\end{aligned}
$$
とおき$h(0) := 1$と定める。$z \mapsto -z$で分子・分母とも符号が反転するため$h(-z) = h(z)$（偶関数）である。他方$B_1 = -\frac{1}{2}$より
$$
\begin{aligned}
h(z) &= 1 + \sum_{n=2}^\infty \frac{B_n}{n!} z^n, \\
h(-z) &= 1 + \sum_{n=2}^\infty (-1)^n \frac{B_n}{n!} z^n.
\end{aligned}
$$
係数を比較すれば、すべての$k \in \mathbb{N}$で$B_{2k+1} = -B_{2k+1}$、ゆえに$B_{2k+1} = 0$を得る。$\blacksquare$

<a id="thm-11-2"></a>
> **定理 11.2（負の整数における$\zeta(s)$の値と自明な零点）**
> 1. **ベルヌーイ数による特殊値公式**
>    すべての非負整数$n \in \mathbb{Z}_{\ge 0}$に対して
>
>    $$
>    \begin{aligned}
>    H(-n) &= (-1)^n \frac{B_{n+1}}{(n + 1)!}, \\
>    \zeta(-n) &= (-1)^n \frac{B_{n+1}}{n + 1}
>    \end{aligned}
>    $$
>
>    が成り立つ。とくに
>
>    $$
>    \begin{aligned}
>    \zeta(0) &= -\frac{1}{2}, & \zeta(-1) &= -\frac{1}{12}, \\
>    \zeta(-3) &= \frac{1}{120}, & \zeta(-5) &= -\frac{1}{252}.
>    \end{aligned}
>    $$
>
> 2. **負の偶数での消滅**
>    すべての正の整数$k \in \mathbb{N}$に対して$\zeta(-2k) = 0$が成り立つ。これらの点$s = -2, -4, -6, \dots$を$\zeta(s)$の**自明な零点**（trivial zeros）という。

**証明.** **(1)** $n \in \mathbb{Z}_{\ge 0}$と$r \in (0, 2\pi)$を固定する。$s = -n$では$\sin(-\pi n) = 0$ゆえ<!--ref:continuation#def-11-1|定義 {n}.1-->[定義 11.1](#def-11-1)<!--/ref-->の直線部が消え、小円上では$\theta \in (0, 2\pi)$で
$$
e^{-(n + 1)(\log r + i(\theta - \pi))}
= (-1)^{n + 1}(r e^{i\theta})^{-(n + 1)}.
$$
ゆえに小円積分は正向き円周$C(0, r)$上の線積分となり、
$$
\begin{aligned}
H(-n)
&= -\frac{1}{2\pi i}\int_{C(0, r)} \frac{(-1)^{n + 1}}{z^{n + 1}(e^z - 1)}\,dz \\
&= (-1)^n \cdot \frac{1}{2\pi i}\int_{C(0, r)} \frac{dz}{z^{n + 1}(e^z - 1)}.
\end{aligned}
$$
$D^*(0, 2\pi)$上で<!--ref:continuation#def-11-2|定義 {n}.2-->[定義 11.2](#def-11-2)<!--/ref-->より
$$
\begin{aligned}
\frac{1}{z^{n + 1}(e^z - 1)}
&= \frac{1}{z^{n + 2}}\cdot\frac{z}{e^z - 1} \\
&= \sum_{m=0}^\infty \frac{B_m}{m!} z^{m - n - 2}.
\end{aligned}
$$
ローラン展開の一意性と留数の定義から$z^{-1}$の係数（$m = n + 1$の項）を読み取って
$$
\operatorname{Res}_{z=0}\frac{1}{z^{n + 1}(e^z - 1)}
= \frac{B_{n + 1}}{(n + 1)!},
$$
よって$H(-n) = (-1)^n \frac{B_{n + 1}}{(n + 1)!}$を得る。さらに$-n \notin \mathbb{N}$かつ$\Gamma(n + 1) = n!$ゆえ、<!--ref:continuation#thm-11-1|定理 {n}.1-->[定理 11.1](#thm-11-1)<!--/ref--> (3)より
$$
\begin{aligned}
\zeta(-n)
&= \Gamma(n + 1)H(-n) \\
&= (-1)^n \frac{B_{n + 1}}{n + 1}.
\end{aligned}
$$
$n = 0, 1, 3, 5$に<!--ref:continuation#lem-11-2|補題 {n}.2-->[補題 11.2](#lem-11-2)<!--/ref--> (1)の値を代入すれば、とくに$H(0) = B_1 = -\frac{1}{2}$、$H(-1) = -\frac{B_2}{2!} = -\frac{1}{12}$および$\zeta(0) = \Gamma(1)H(0) = -\frac{1}{2}$、$\zeta(-1) = \Gamma(2)H(-1) = -\frac{1}{12}$、さらに$\zeta(-3) = \frac{1}{120}$、$\zeta(-5) = -\frac{1}{252}$を得る（これにより<!--ref:continuation#def-11-1|定義 {n}.1-->[定義 11.1](#def-11-1)<!--/ref-->直後で問いかけた$s = 0, -1$での留数の符号と値が確かに回収される）。

**(2)** 任意の$k \in \mathbb{N}$に対し$n = 2k$とおくと$n + 1 = 2k + 1 \ge 3$ゆえ上の補題(2)より$B_{2k + 1} = 0$、よって$\zeta(-2k) = \frac{B_{2k + 1}}{2k + 1} = 0$である。$\blacksquare$

なお$s = 0$は偶数だが$B_1 = -\frac{1}{2} \ne 0$ゆえ$\zeta(0) = -\frac{1}{2} \ne 0$であり、自明な零点ではない。また各$s = -2k$が重複度$1$の**単純零点**であること、および$\operatorname{Re}(s) < 0$にこれら以外の零点がないことは、次節の非対称形関数等式から証明する。

---

<a id="sec-11-3"></a>
## §11.3 リーマンの関数等式と「無限素数」$\Gamma$因子の秘密

::: prereq
### 補題 6.1・定理 7.1・定理 7.5（ML評価・一致の定理・$\operatorname{Re}(s) > 1$の無零点性） | <!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->
線積分の分解とML評価（<!--ref:cauchy-integral#lem-6-1|第{n}章 補題 {n}.1-->[第6章 補題 6.1](./ch06-cauchy-integral-and-analyticity.md#lem-6-1)<!--/ref-->）、一致の定理（<!--ref:identity-continuation#thm-7-1|定理 {n}.1-->[定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）、およびオイラー積による$\operatorname{Re}(s) > 1$での$\zeta(s) \ne 0$。

### 命題 8.1・命題 8.2・定理 8.3（留数定理と巻き数の横断計算法） | <!--ref:residues#thm-8-3|第{n}章 §{n}.3 定理 {n}.3-->[第8章 §8.3 定理 8.3](./ch08-laurent-series-and-residues.md#thm-8-3)<!--/ref-->
単純極の商公式（<!--ref:residues#prop-8-1|命題 {n}.1-->[命題 8.1](./ch08-laurent-series-and-residues.md#prop-8-1)<!--/ref-->）、半直線横断法による巻き数計算（<!--ref:residues#prop-8-2|命題 {n}.2-->[命題 8.2](./ch08-laurent-series-and-residues.md#prop-8-2)<!--/ref-->）、除去可能特異点定理（<!--ref:residues#thm-8-2|定理 {n}.2-->[定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->）、および単連結領域上の留数定理。

### 命題 9.1（有理型関数の一致の定理） | <!--ref:argument-products#prop-9-1|第{n}章 §{n}.2 命題 {n}.1-->[第9章 §9.2 命題 9.1](./ch09-argument-principle-and-infinite-products.md#prop-9-1)<!--/ref-->
有理型関数の積の有理型性と一致の定理。

### 定理 10.1・定理 10.2・定理 10.3（$\Gamma(s)$の留数・無零点性・相補公式・倍数公式） | <!--ref:gamma-function#thm-10-3|第{n}章 §{n}.3 定理 {n}.3-->[第10章 §10.3 定理 10.3](./ch10-gamma-function-and-reflection.md#thm-10-3)<!--/ref-->
$\Gamma(s)$の留数と共役対称性（<!--ref:gamma-function#thm-10-1|定理 {n}.1-->[定理 10.1](./ch10-gamma-function-and-reflection.md#thm-10-1)<!--/ref-->）、無零点性（<!--ref:gamma-function#thm-10-2|定理 {n}.2-->[定理 10.2](./ch10-gamma-function-and-reflection.md#thm-10-2)<!--/ref-->）、相補公式・$\Gamma\bigl(\frac{1}{2}\bigr) = \sqrt{\pi}$・倍数公式。

### 定理 11.1・定理 11.2（ハンケル積分表示と自明な零点） | <!--ref:continuation#thm-11-2|第{n}章 §{n}.2 定理 {n}.2-->[第11章 §11.2 定理 11.2](#thm-11-2)<!--/ref-->
$\zeta(s) = \Gamma(1 - s)H(s)$（<!--ref:continuation#thm-11-1|定理 {n}.1-->[定理 11.1](#thm-11-1)<!--/ref-->）、$\zeta(0) = -\frac{1}{2}$、および$\zeta(-2k) = 0$。
:::

<!--ref:continuation#fig-11-01|対話型図解 {n}.1-->[対話型図解 11.1](#fig-11-01)<!--/ref-->で予告した通り、外円の半径を$R_N := (2N + 1)\pi$（$N \in \mathbb{N}$）にとって虚軸上の隣り合う極$z = \pm 2\pi i k$の中間を通り、留数を次々に拾い上げよう。まずこの外円上で$\left|\frac{1}{e^z - 1}\right|$が$N$に依らない絶対定数で抑えられることを実部別に確かめる。

<a id="lem-11-3"></a>
> **補題 11.3（外円$|z| = (2N + 1)\pi$上における$\frac{1}{e^z - 1}$の一様有界性）**
> 任意の$N \in \mathbb{N}$に対し$R_N := (2N + 1)\pi$とおく。円周$|z| = R_N$上のすべての点$z \in \mathbb{C}$に対して、$N$に依存しない絶対定数評価
>
> $$
> \left|\frac{1}{e^z - 1}\right| \le \frac{e}{e - 1} < 2
> $$
>
> が成り立つ。

**証明.** まず指数級数より$e = \sum_{k=0}^\infty \frac{1}{k!} > 1 + 1 = 2$、ゆえに$e - 1 > 1$かつ$\frac{e}{e - 1} = 1 + \frac{1}{e - 1} < 2$であることに注意し、$z = x + iy$（$x^2 + y^2 = R_N^2$）を実部$x$で3通りに場合分けする。

1. **$x \ge 1$のとき**
   $|e^z - 1| \ge e^x - 1 \ge e - 1 > 1$ゆえ$\left|\frac{1}{e^z - 1}\right| < 1$。
2. **$x \le -1$のとき**
   $|e^z - 1| \ge 1 - e^x \ge 1 - e^{-1} = \frac{e - 1}{e}$ゆえ$\left|\frac{1}{e^z - 1}\right| \le \frac{e}{e - 1} < 2$。
3. **$|x| < 1$のとき**
   $R_N \ge 3\pi > 9 > 1$ゆえ$|y| = \sqrt{R_N^2 - x^2} > 0$であり、$\delta := R_N - |y|$とおくと
   $$
   \begin{aligned}
   0 \le \delta
   &= \frac{x^2}{R_N + \sqrt{R_N^2 - x^2}} \\
   &< \frac{1}{R_N} \le \frac{1}{3\pi} < \frac{\pi}{2}.
   \end{aligned}
   $$
   $|y| = (2N + 1)\pi - \delta$と余弦の偶関数性・周期性より
   $$
   \begin{aligned}
   \cos y
   &= \cos\bigl((2N + 1)\pi - \delta\bigr) \\
   &= -\cos\delta < 0.
   \end{aligned}
   $$
   よって$\operatorname{Re}(e^z - 1) = e^x\cos y - 1 < -1$となり、$|e^z - 1| > 1$、すなわち$\left|\frac{1}{e^z - 1}\right| < 1$を得る。

3つの場合を合わせれば主張が成り立つ。$\blacksquare$

いよいよ本章の頂点であるリーマンの関数等式と完備化関数$\xi(s)$の対称性を証明しよう。

<a id="thm-11-3"></a>
> **定理 11.3（リーマンの関数等式・自明な零点の単純性・完備化関数$\xi(s)$）**
> 1. **非対称形関数等式**
>    $\mathbb{C}$上の有理型関数の恒等式として、すべての$s \in \mathbb{C} \setminus \{1\}$に対して（右辺の各因子が有限に定まる$s \in \mathbb{C} \setminus \mathbb{Z}_{\ge 0}$では点ごとの積として、$s \in \mathbb{Z}_{\ge 0} \setminus \{1\}$では除去可能特異点の補完値として）
>
>    $$
>    \zeta(s)
>    = 2^s \pi^{s - 1}\sin\left(\frac{\pi s}{2}\right)\Gamma(1 - s)\zeta(1 - s)
>    $$
>
>    が成り立つ。
> 2. **自明な零点の単純性と左半平面の零点分布**
>    すべての$k \in \mathbb{N}$に対して
>
>    $$
>    \zeta'(-2k)
>    = \frac{(-1)^k (2k)!}{2(2\pi)^{2k}}\zeta(2k + 1) \ne 0
>    $$
>
>    であり、各$s = -2k$は重複度$1$の**単純零点**である。さらに$\operatorname{Re}(s) < 0$における$\zeta(s)$の零点は自明な零点$\{-2k : k \in \mathbb{N}\}$のみである。
> 3. **対称形関数等式と完備化関数$\xi(s)$の整関数性**
>    領域$\mathbb{C} \setminus \{1, 0, -2, -4, \dots\}$上で定義される**リーマンのクシー関数**（Riemann xi function）
>
>    $$
>    \xi(s)
>    := \frac{1}{2}s(s - 1)\pi^{-s/2}\Gamma\left(\frac{s}{2}\right)\zeta(s)
>    $$
>
>    は孤立特異点$s = 1, 0$およびすべての負の偶数$s = -2k$（$k \in \mathbb{N}$）を除去可能特異点として補完することで**$\mathbb{C}$上の整関数**となり、$\xi(0) = \xi(1) = \frac{1}{2}$を満たす。さらにすべての$s \in \mathbb{C}$に対して**対称形関数等式**
>
>    $$
>    \xi(s) = \xi(1 - s)
>    $$
>
>    が成り立つ（$s \in \mathbb{C} \setminus \mathbb{Z}$では$\pi^{-s/2}\Gamma\bigl(\frac{s}{2}\bigr)\zeta(s) = \pi^{-(1-s)/2}\Gamma\bigl(\frac{1-s}{2}\bigr)\zeta(1 - s)$と同値）。
> 4. **複素共役対称性と臨界線上の実数値性**
>    すべての$s \in \mathbb{C} \setminus \{1\}$に対し$\zeta(\overline{s}) = \overline{\zeta(s)}$、すべての$s \in \mathbb{C}$に対し$\xi(\overline{s}) = \overline{\xi(s)}$が成り立つ。とくに臨界線上の関数
>
>    $$
>    \Xi(t) := \xi\left(\frac{1}{2} + it\right) \qquad (t \in \mathbb{R})
>    $$
>
>    はすべての実数$t \in \mathbb{R}$で実数値をとる偶関数である。

**証明.** **ステップ1（切断を避けた単連結領域・閉路・巻き数と留数定理）.** $s \in \mathbb{C}$、$r \in (0, 2\pi)$、$N \in \mathbb{N}$を固定し、$R := R_N = (2N + 1)\pi$とおく。開集合
$$
\Omega_N := D\bigl(0, (2N + 2)\pi\bigr) \setminus [0, (2N + 2)\pi)
$$
は凸集合$D\bigl(0, (2N + 2)\pi\bigr)$と$-1$中心の星形領域$\mathbb{C} \setminus [0, +\infty)$の共通部分ゆえ$-1$中心の星形領域、したがって単連結領域である。$f_s(z) := \frac{(-z)^{s-1}}{e^z - 1}$の$\Omega_N$内の特異点はちょうど有限集合$P_N := \{2\pi i k : k = \pm 1, \dots, \pm N\}$の$2N$点のみであり、$f_s$は$\Omega_N \setminus P_N$上で正則である。

小角$\varepsilon \in (0, \frac{\pi}{4})$に対し、$\Omega_N \setminus P_N$内の曲線片をとる：
- **打ち切りハンケル路**$\mathcal{H}_{r, R, \varepsilon} := \gamma_+^\varepsilon + C_{r, \varepsilon} + \gamma_-^\varepsilon$
  上岸$\gamma_+^\varepsilon$（$t e^{i\varepsilon},\ t\colon R \to r$、内向き）、内円弧$C_{r, \varepsilon}$（$r e^{i\theta},\ \theta\colon \varepsilon \to 2\pi - \varepsilon$）、下岸$\gamma_-^\varepsilon$（$t e^{-i\varepsilon},\ t\colon r \to R$、外向き）の連結。
- **正向き外円弧**$C_{R, \varepsilon}$
  $R e^{i\theta}$（$\theta\colon \varepsilon \to 2\pi - \varepsilon$）。

両者は始点$R e^{i\varepsilon}$・終点$R e^{i(2\pi - \varepsilon)}$を共有するから、$\Gamma_{N, \varepsilon} := C_{R, \varepsilon} + (-\mathcal{H}_{r, R, \varepsilon})$は$\Omega_N \setminus P_N$内の区分的$C^1$級閉曲線であり、
$$
\begin{aligned}
\int_{\Gamma_{N, \varepsilon}} f_s(z)\,dz
&= \int_{C_{R, \varepsilon}} f_s(z)\,dz \\
&\quad - \int_{\mathcal{H}_{r, R, \varepsilon}} f_s(z)\,dz.
\end{aligned}
$$

各$a_k := 2\pi i k \in P_N$の巻き数を半直線横断法で求める。開半直線$R_{a_k, \pi} = \{-\rho + 2\pi i k : \rho > 0\}$をとると、両岸$-\gamma_+^\varepsilon, -\gamma_-^\varepsilon$上の点（始点・終点含む）は$\operatorname{Re}(z) > 0$ゆえ交わらず、内円弧$-C_{r, \varepsilon}$上の点も$|z| = r < 2\pi \le |2\pi k| < |w|$（$\forall w \in R_{a_k, \pi}$）ゆえ交わらない。外円弧$C_{R, \varepsilon}$上では$R\cos\theta < 0$かつ$R\sin\theta = 2\pi k$を満たす内点$\theta_* \in (\frac{\pi}{2}, \frac{3\pi}{2}) \subset (\varepsilon, 2\pi - \varepsilon)$がただ1つ存在し、$e^{-i\pi} = -1$と$C_{R, \varepsilon}'(\theta_*) = i R e^{i\theta_*}$より
$$
\begin{aligned}
\operatorname{Im}\bigl(e^{-i\pi} C_{R, \varepsilon}'(\theta_*)\bigr)
&= -R\cos\theta_* \\
&= R\sqrt{1 - \left(\frac{2\pi k}{R}\right)^2} > 0.
\end{aligned}
$$
よってすべての$a_k \in P_N$で$\operatorname{Ind}(\Gamma_{N, \varepsilon}, a_k) = +1$。留数和を
$$
\begin{aligned}
S_N(s)
:= \sum_{k=1}^N \Bigl(&\operatorname{Res}_{z = 2\pi i k} f_s(z) \\
&+ \operatorname{Res}_{z = -2\pi i k} f_s(z)\Bigr)
\end{aligned}
$$
とおき、留数定理を適用して$2\pi i$で割り移項すると、
$$
\begin{aligned}
&-\frac{1}{2\pi i}\int_{\mathcal{H}_{r, R, \varepsilon}} f_s(z)\,dz \\
&\quad = S_N(s) - \frac{1}{2\pi i}\int_{C_{R, \varepsilon}} f_s(z)\,dz.
\end{aligned}
$$

ここで$r, R$を固定して$\varepsilon \to 0+$とする。<!--ref:continuation#thm-11-1|定理 {n}.1-->[定理 11.1](#thm-11-1)<!--/ref-->ステップ2と同じ一様連続性より左辺は打ち切りハンケル積分
$$
\begin{aligned}
H_R(s)
&:= \frac{\sin(\pi s)}{\pi}\int_r^R \frac{t^{s-1}}{e^t - 1}\,dt \\
&\quad - \frac{1}{2\pi i} I_{\mathrm{circ}}(s; r)
\end{aligned}
$$
へ収束する。右辺の外円積分も、<!--ref:continuation#lem-11-3|補題 {n}.3-->[補題 11.3](#lem-11-3)<!--/ref-->より円周$|z| = R$上で分母$e^{R e^{i\theta}} - 1$に零点がなく、両端$\theta = 0, 2\pi$で片側値（偏角$-\pi, +\pi$）をとれば被積分関数が閉区間$[0, 2\pi]$上で連続（ゆえに有界）となるため、<!--ref:continuation#def-11-1|定義 {n}.1-->[定義 11.1](#def-11-1)<!--/ref-->の$I_{\mathrm{circ}}(s; r)$の式へ半径$R$をそのまま代入した外円積分$I_{\mathrm{circ}}(s; R)$へ収束する。よってすべての$s \in \mathbb{C}$と$N \in \mathbb{N}$に対し
$$
H_R(s) = S_N(s) - \frac{1}{2\pi i} I_{\mathrm{circ}}(s; R).
$$

**ステップ2（留数和・外円消滅と非対称形関数等式(1)）.** 各$k \in \mathbb{N}$に対し$h(z) := e^z - 1$は$h(\pm 2\pi i k) = 0,\ h'(\pm 2\pi i k) = 1 \ne 0$ゆえ、商の留数公式より$\operatorname{Res}_{z = \pm 2\pi i k} f_s(z) = (\mp 2\pi i k)^{s - 1}$。主値対数は$-(2\pi i k) = 2\pi k e^{-i\pi/2}$で$\log(2\pi k) - i\frac{\pi}{2}$、$-(-2\pi i k) = 2\pi k e^{+i\pi/2}$で$\log(2\pi k) + i\frac{\pi}{2}$である。よって$e^{-i\frac{\pi}{2}(s - 1)} + e^{i\frac{\pi}{2}(s - 1)} = 2\cos\bigl(\frac{\pi}{2}(s - 1)\bigr) = 2\sin\bigl(\frac{\pi s}{2}\bigr)$より、
$$
\begin{aligned}
&\operatorname{Res}_{z = 2\pi i k} f_s(z)
+ \operatorname{Res}_{z = -2\pi i k} f_s(z) \\
&\quad = (2\pi k)^{s - 1}\Bigl(e^{-i\frac{\pi}{2}(s - 1)} + e^{i\frac{\pi}{2}(s - 1)}\Bigr) \\
&\quad = 2(2\pi k)^{s - 1}\sin\left(\frac{\pi s}{2}\right) \\
&\quad = 2^s \pi^{s - 1}\sin\left(\frac{\pi s}{2}\right) k^{-(1 - s)},
\end{aligned}
$$
したがって$S_N(s) = 2^s \pi^{s - 1}\sin\bigl(\frac{\pi s}{2}\bigr)\sum_{k=1}^N k^{-(1 - s)}$である。

いま$\sigma := \operatorname{Re}(s) < 0$（$\tau := \operatorname{Im}(s)$）と仮定する。上の補題の$|1/(e^z - 1)| < 2$と$|(-z)^{s - 1}| \le R_N^{\sigma - 1} e^{\pi|\tau|}$を用いて外円弧$C_{R_N, \varepsilon}$にML評価を適用し$\varepsilon \to 0+$とすれば、
$$
\begin{aligned}
\left|\frac{1}{2\pi i} I_{\mathrm{circ}}(s; R_N)\right|
&\le \frac{1}{2\pi}\cdot 2 R_N^{\sigma - 1} e^{\pi|\tau|} \cdot 2\pi R_N \\
&= 2 e^{\pi|\tau|} R_N^\sigma.
\end{aligned}
$$
$\sigma < 0$ゆえ$N \to \infty$で外円積分の寄与は$0$へ収束する<!--mn:mn-11-3-->。一方$\operatorname{Re}(1 - s) > 1$より$S_N(s)$内の級数$\sum_{k=1}^N k^{-(1 - s)}$は絶対収束して$\zeta(1 - s)$へ、$H_{R_N}(s)$は$H(s)$へ収束する。

::: margin mn-11-3 | なぜ$\operatorname{Re}(s) < 0$で極限をとるのか | $N \to \infty$で外円積分の寄与は$0$へ収束する
$\operatorname{Re}(s) < 0$では外円評価$2e^{\pi|\tau|}R_N^{\operatorname{Re}(s)}$が$0$へ落ちるのと同時に、$\operatorname{Re}(1 - s) > 1$となって留数和の級数$\sum_{k=1}^\infty k^{-(1 - s)}$も絶対収束します。左開半平面で等式を確定させてから有理型関数の一致の定理で全平面へ延長します。
:::

よってすべての$\operatorname{Re}(s) < 0$で
$$
H(s) = 2^s \pi^{s - 1}\sin\left(\frac{\pi s}{2}\right)\zeta(1 - s)
$$
を得る。両辺に$\Gamma(1 - s)$を掛けて$\zeta(s) = \Gamma(1 - s)H(s)$を用いれば、$\operatorname{Re}(s) < 0$全域で非対称形関数等式が成り立つ。両辺は$\mathbb{C}$上の有理型関数ゆえ、有理型関数の一致の定理により真の極集合も一致し（右辺の$s = 0, 2, 3, \dots$は除去可能特異点として解消）、すべての$s \in \mathbb{C} \setminus \{1\}$で(1)が成り立つ。

**ステップ3（自明な零点の単純性と左半平面の零点(2)）.** $F(s) := 2^s \pi^{s - 1}\Gamma(1 - s)\zeta(1 - s)$とおくと、$\operatorname{Re}(s) < 0$上で$F$は正則かつ非零である（$\Gamma$の無零点性と$\operatorname{Re}(1 - s) > 1$での$\zeta(1 - s) \ne 0$による）。非対称形関数等式$\zeta(s) = \sin\bigl(\frac{\pi s}{2}\bigr)F(s)$より、$\operatorname{Re}(s) < 0$では$\zeta(s) = 0 \iff \sin\bigl(\frac{\pi s}{2}\bigr) = 0 \iff s \in \{-2k : k \in \mathbb{N}\}$である。また$s = -2k$では$\sin(-\pi k) = 0$ゆえ、積の微分法則より
$$
\begin{aligned}
\zeta'(-2k)
&= \frac{\pi}{2}\cos(-\pi k) F(-2k) \\
&= \frac{(-1)^k \pi}{2} \cdot 2^{-2k}\pi^{-2k - 1}(2k)!\,\zeta(2k + 1) \\
&= \frac{(-1)^k (2k)!}{2(2\pi)^{2k}}\zeta(2k + 1) \ne 0
\end{aligned}
$$
となり、各$s = -2k$は重複度$1$の単純零点である。

**ステップ4（対称形関数等式と$\xi(s)$の整関数性(3)）.** $s \in \mathbb{C} \setminus \mathbb{Z}$をとる。倍数公式へ$\frac{1 - s}{2}$を、相補公式へ$\frac{s}{2}$をそれぞれ代入すると、
$$
\begin{aligned}
\Gamma\left(\frac{1 - s}{2}\right)\Gamma\left(1 - \frac{s}{2}\right)
&= 2^s\sqrt{\pi}\,\Gamma(1 - s), \\
\sin\left(\frac{\pi s}{2}\right)\Gamma\left(1 - \frac{s}{2}\right)
&= \frac{\pi}{\Gamma(s/2)}.
\end{aligned}
$$
第1式より$2^s\Gamma(1 - s) = \frac{1}{\sqrt{\pi}}\Gamma\bigl(\frac{1 - s}{2}\bigr)\Gamma\bigl(1 - \frac{s}{2}\bigr)$を非対称形関数等式へ代入し、現れる積$\sin\bigl(\frac{\pi s}{2}\bigr)\Gamma\bigl(1 - \frac{s}{2}\bigr)$を第2式によって$\frac{\pi}{\Gamma(s/2)}$で置き換えると、
$$
\begin{aligned}
\zeta(s)
&= \pi^{s - 1}\cdot \frac{1}{\sqrt{\pi}}\,\Gamma\left(\frac{1 - s}{2}\right) \\
&\quad \times \sin\left(\frac{\pi s}{2}\right)\Gamma\left(1 - \frac{s}{2}\right)\zeta(1 - s) \\
&= \pi^{s - 1/2}\frac{\Gamma\bigl((1 - s)/2\bigr)}{\Gamma(s/2)}\,\zeta(1 - s).
\end{aligned}
$$
両辺に$\pi^{-s/2}\Gamma\bigl(\frac{s}{2}\bigr)$を掛ければ、すべての$s \in \mathbb{C} \setminus \mathbb{Z}$で
$$
\begin{aligned}
&\pi^{-s/2}\Gamma\left(\frac{s}{2}\right)\zeta(s) \\
&\quad = \pi^{-(1 - s)/2}\Gamma\left(\frac{1 - s}{2}\right)\zeta(1 - s)
\end{aligned}
$$
を得る。さらに$\frac{1}{2}s(s - 1)$は$s \mapsto 1 - s$で不変ゆえ、すべての$s \in \mathbb{C} \setminus \mathbb{Z}$で$\xi(s) = \xi(1 - s)$である。

次に、$\xi(s)$の定義域で除外した孤立特異点候補$\{1, 0, -2, -4, \dots\}$（$\zeta(s)$の極$s = 1$および$\Gamma\bigl(\frac{s}{2}\bigr)$の極$s \in 2\mathbb{Z}_{\le 0}$）がすべて除去可能であることを確認する：
- **$s = 1$**
  $\frac{1}{2}s\pi^{-s/2}\Gamma\bigl(\frac{s}{2}\bigr)$は$s = 1$で正則・値$\frac{1}{2}$、$(s - 1)\zeta(s) \to 1$ゆえ除去可能特異点で$\xi(1) = \frac{1}{2}$。
- **$s = 0$**
  $\frac{1}{2}(s - 1)\pi^{-s/2}\zeta(s)$は$s = 0$で正則・値$\frac{1}{4}$、$s\Gamma\bigl(\frac{s}{2}\bigr) = 2\Gamma\bigl(\frac{s}{2} + 1\bigr) \to 2$ゆえ除去可能特異点で$\xi(0) = \frac{1}{2}$。
- **負の偶数$s = -2k$（$k \in \mathbb{N}$）**
  $(s + 2k)\Gamma\bigl(\frac{s}{2}\bigr) \to 2\operatorname{Res}_{w = -k}\Gamma(w) = \frac{2(-1)^k}{k!}$であり、一方$\zeta(-2k) = 0$（<!--ref:continuation#thm-11-2|定理 {n}.2-->[定理 11.2](#thm-11-2)<!--/ref--> (2)）ゆえ$\frac{\zeta(s)}{s + 2k} \to \zeta'(-2k)$が有限に存在する。よって$\Gamma\bigl(\frac{s}{2}\bigr)\zeta(s)$は有限極限$\frac{2(-1)^k}{k!}\zeta'(-2k)$を持ち、$s = -2k$も除去可能特異点である。

以上より$\xi(s)$は$\mathbb{C}$上の整関数へ延長され、連続性からすべての$s \in \mathbb{C}$で$\xi(s) = \xi(1 - s)$が成り立つ。

**ステップ5（共役対称性と$\Xi(t)$の実数値偶関数性(4)）.** 連結領域$\mathbb{C} \setminus \{1\}$上の関数$g(s) := \overline{\zeta(\overline{s})}$は、各$s_0 \in \mathbb{C} \setminus \{1\}$で
$$
\begin{aligned}
\frac{g(s_0 + h) - g(s_0)}{h}
&= \overline{\left(\frac{\zeta(\overline{s_0} + \overline{h}) - \zeta(\overline{s_0})}{\overline{h}}\right)} \\
&\xrightarrow{h \to 0} \overline{\zeta'(\overline{s_0})}
\end{aligned}
$$
ゆえ正則であり、$\operatorname{Re}(s) > 1$では$\overline{n^{-\overline{s}}} = n^{-s}$から$g(s) = \zeta(s)$。一致の定理よりすべての$s \in \mathbb{C} \setminus \{1\}$で$\zeta(\overline{s}) = \overline{\zeta(s)}$を得る。さらに$\overline{\pi^{-s/2}} = \pi^{-\overline{s}/2}$と$\overline{\Gamma(s/2)} = \Gamma(\overline{s}/2)$を合わせ、連続性からすべての$s \in \mathbb{C}$で$\xi(\overline{s}) = \overline{\xi(s)}$が従う。

最後に$t \in \mathbb{R}$に対し$s := \frac{1}{2} + it$とおけば$1 - s = \frac{1}{2} - it = \overline{s}$ゆえ、
$$
\begin{aligned}
\overline{\Xi(t)}
&= \overline{\xi\left(\frac{1}{2} + it\right)} \\
&= \xi\left(\frac{1}{2} - it\right) \\
&= \xi\left(1 - \left(\frac{1}{2} + it\right)\right) \\
&= \Xi(t)
\end{aligned}
$$
となり、$\Xi(t) \in \mathbb{R}$かつ$\Xi(-t) = \xi\bigl(\frac{1}{2} - it\bigr) = \Xi(t)$を得る。$\blacksquare$

ここで<!--ch:gamma-function-->[第10章](./ch10-gamma-function-and-reflection.md)<!--/ch-->の問いへ戻ろう。$\operatorname{Re}(s) > 1$で成り立つオイラー積$\zeta(s) = \prod_{p \in \mathcal{P}}(1 - p^{-s})^{-1}$はすべての素数$p$（有限素点）の局所因子だけを集めた積であり、それを全平面へ解析接続した先の左半平面には自明な零点$-2, -4, \dots$が現れて左右が非対称になる。そこに実数の絶対値（無限素点）を担う因子$\pi^{-s/2}\Gamma\bigl(\frac{s}{2}\bigr)$が合流すると、$\Gamma\bigl(\frac{s}{2}\bigr)$の極$-2k$が自明な零点と1対1に相殺し、さらに$\frac{1}{2}s(s - 1)$が$s = 0, 1$の極を包んで、全平面で壊れない整関数$\xi(s)$と対称性$\xi(s) = \xi(1 - s)$・$\xi(\overline{s}) = \overline{\xi(s)}$が立ち上がる。

しかも<!--ref:continuation#thm-11-3|定理 {n}.3-->[定理 11.3](#thm-11-3)<!--/ref--> (2)と$\operatorname{Re}(s) > 1$の無零点性により、$\xi(s)$の零点（すなわち$\zeta(s)$の自明でない零点、<!--ex:continuation#exr-11-4|問題 {n}.4-->[問題 11.4](../exercises/ex11.md#exr-11-4)<!--/ex-->）はすべて**閉帯$0 \le \operatorname{Re}(s) \le 1$**に閉じ込められる。変換$s \mapsto 1 - s$は中心$s = \frac{1}{2}$に関する**点対称**、$s \mapsto \overline{s}$は実軸に関する**鏡映**、両者の合成$s \mapsto 1 - \overline{s}$は臨界線$\operatorname{Re}(s) = \frac{1}{2}$に関する**鏡映**を与えるため、零点は$\{\rho, 1 - \rho, \overline{\rho}, 1 - \overline{\rho}\}$の対称な組をなす（$\operatorname{Re}(\rho) = \frac{1}{2}$や実軸上ではこれら4点は重なりうる）。左右の境界$\operatorname{Re}(s) = 0, 1$上に零点がないことは<!--ch:pnt-->[第20章](../outline.md#ch-pnt)<!--/ch-->で証明する（開帯$0 < \operatorname{Re}(s) < 1$を**臨界帯**、中央の鏡$\operatorname{Re}(s) = \frac{1}{2}$を**臨界線**と呼び、閉帯と区別する）。

<a id="fig-11-02"></a>
::: figure fig-11-02 対話型図解 11.2：$\xi(s) = \xi(1 - s)$と複素共役の対称性マップ
1. 点$s$を動かし、点対称$1 - s$と鏡映$\overline{s},\ 1 - \overline{s}$の組で$\xi(1 - s) = \xi(s)$や$\xi(\overline{s}) = \overline{\xi(s)}$が成り立つ様子を観察し、いま証明した対称性を数値で確かめよう。
2. $s$を臨界線$\operatorname{Re}(s) = \frac{1}{2}$上へ重ねると$1 - s = \overline{s}$となり、$\Xi(t) = \xi\bigl(\frac{1}{2} + it\bigr)$が実数値の偶関数となる観察を定理の結論と結びつけて確認しよう。
:::

::: tip ここを覚えておこう（後の章への伏線）：整関数$\xi(s)$から零点積とリーマン予想へ
整関数$\xi(s)$は<!--ch:hadamard-product-->[第12章](./ch12-stirling-jensen-and-hadamard-product.md)<!--/ch-->のアダマール分解定理と<!--ch:zeros-->[第13章](./ch13-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の零点個数公式$N(T)$の主役です。零点全体が臨界線$\operatorname{Re}(s) = \frac{1}{2}$を鏡に対称配置されるからこそ、すべての非自明零点が鏡の上に乗るかというリーマン予想が定式化されます。また<!--ch:poisson-theta-->[第15章](../outline.md#ch-poisson-theta)<!--/ch-->と<!--ch:riemann-1859-->[第19章](../outline.md#ch-riemann-1859)<!--/ch-->では、テータ反転公式から同じ関数等式を導くリーマンの第2証明にも出会います。
:::

---

<a id="sec-11-4"></a>
## §11.4 演習問題

本章の内容を以下の4問で確かめよう。<!--ex:continuation#exr-11-1|問題 {n}.1-->[問題 11.1](../exercises/ex11.md#exr-11-1)<!--/ex-->はベルヌーイ数と正偶数公式$\zeta(2k)$、<!--ex:continuation#exr-11-2|問題 {n}.2-->[問題 11.2](../exercises/ex11.md#exr-11-2)<!--/ex-->は$\zeta'(0) = -\frac{1}{2}\log(2\pi)$と$\xi(-2k)$の明示式、<!--ex:continuation#exr-11-3|問題 {n}.3-->[問題 11.3](../exercises/ex11.md#exr-11-3)<!--/ex-->は同じハンケル路による$1/\Gamma(s)$の積分表示、<!--ex:continuation#exr-11-4|問題 {n}.4-->[問題 11.4](../exercises/ex11.md#exr-11-4)<!--/ex-->は$\xi(s)$の零点対応・4つ組対称性と実軸上の正値性を扱う。

---

<a id="col-11-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――発散級数で関数等式を予見したオイラー（1749年）と、ハンケル路で厳密化したリーマン（1859年）
#### 1. 発散級数の向こうに鏡を見たオイラー（1749年）

リーマンが複素解析で関数等式を証明する110年前、1749年執筆・1768年刊行の論文『正と負のべきの級数の間の美しい関係について』（[`[Eul1749]`](../references/bibliography.md#bib-eul1749)）の中で、オイラーはすでにこの対称性を予見していた。

当時のオイラーは複素変数の解析接続を持たず、通常の意味では発散する交代級数$1 - 2^n + 3^n - 4^n + \cdots$に対して形式的な操作で有限値を割り当て、正負の整数や分数での比を検算した。この予見を本章の複素解析の言葉で厳密に裏付けると、例えば整数$n \ge 2$では、交代ゼータ関数$\eta(s) = (1 - 2^{1 - s})\zeta(s)$と<!--ref:continuation#thm-11-3|定理 {n}.3-->[定理 11.3](#thm-11-3)<!--/ref--> (1)（$s = 1 - n$）、さらに$\Gamma(n) = (n - 1)!$および$\sin\bigl(\frac{\pi(1 - n)}{2}\bigr) = \cos\bigl(\frac{\pi n}{2}\bigr)$の代入から、
$$
\frac{\eta(1 - n)}{\eta(n)}
= \frac{-(n - 1)!\,(2^n - 1)}{(2^{n - 1} - 1)\pi^n}\cos\left(\frac{\pi n}{2}\right)
$$
が成り立つ（分母$2^{n - 1} - 1$が消える$n = 1$などへは範囲条件なしに直接代入できない）。オイラーは形式計算によってこの比に相当する関係式を見出し、一般の指数での成立を推測している。形式操作自体は厳密な証明ではなかったが、$s$と$1 - s$を結ぶ構造を18世紀半ばに見抜いていた慧眼は際立っている。

#### 2. 1859年リーマン原論文の複素積分と、本書の現代的再構成

この予見を複素解析の定理へ昇華させたのが、1859年11月のリーマン原論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）である。リーマンは$\int_0^\infty \frac{x^{s-1}}{e^x - 1}\,dx$から正の実軸を回り込む複素積分へ移って$\zeta(s)$を$\mathbb{C} \setminus \{1\}$へ解析接続し、さらに積分路を外側へ広げて虚軸上の極の留数和から関数等式を導いた（直後にテータ関数による第2証明も与えており、両者は<!--ch:riemann-1859-->[第19章](../outline.md#ch-riemann-1859)<!--/ch-->で詳しく読む）。

もっとも1859年論文は凝縮された短い論考であり、対数枝の切断領域、外円の一様有界性、巻き数や極限操作の細部は多くが行間に委ねられていた。本章で「ハンケル路」という後世の名称のもと、メリン積分の剰余評価、単連結領域$\Omega_N$内の閉曲線の巻き数計算、外円上での実部別の一様評価を明示して組み上げた証明は、リーマンの着想に基づく**現代的な再構成**である。オイラーの1749年の予見、リーマンの1859年の議論、そして本書の現代的厳密化という3つの時代と論証の層を区別して捉えることが大切である。
:::
