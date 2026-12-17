# 第<!--chnum:stirling-jensen-->15<!--/chnum-->章 ガンマ関数の漸近解析とイェンセンの公式——複素スターリング評価と零点個数の上界

<!--ch:continuation..functional-equation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)〜[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->で、リーマンゼータ関数$\zeta(s)$は$\mathbb{C}$全体へ有理型接続され、完備化関数
$$
\xi(s) = \frac{1}{2}s(s - 1)\pi^{-s/2}\Gamma\left(\frac{s}{2}\right)\zeta(s)
$$
が整関数であり、対称形関数等式$\xi(s) = \xi(1 - s)$を満たすことが確定した。しかし前章末の$4$点組の例で見た通り、鏡像対称性だけでは非自明零点の個数も臨界線外に外れないことも保証できない。ここまでで舞台となる関数$\xi(s)$そのものは手に入ったが、定量的な制御はまだ始まっていないのである。

では次に何をしたいのか。目標は、$\xi(s)$をすべての非自明零点$\rho$の無限積へ分解し、零点たちが複素平面のどこにどれだけの密度で並んでいるかを制御することである。しかし、零点の配置や無限積を組み立てるには、互いに補い合う**$2$つの定量的な橋渡し**を同じ章で揃えておく必要がある。

第$1$は、$\xi(s)$の部品である**$\Gamma(s/2)$の大きさ・位相の精密な評価**である。実軸$x \to +\infty$での増大は$\xi(s)$の整関数としての位数の見通しを与え、他方で高い虚部$T$まで昇ったときの$\Gamma(\frac{1}{4} + \frac{iT}{2})$の位相の回転は$\pi^{-s/2}$の寄与と合わせた偏角増分として、それとは別の役割で非自明零点の個数$N(T)$の主部を決定する。こうした精密な漸近評価を与えるのが、実軸上の階乗近似$n! \sim \sqrt{2\pi n}\,(n/e)^n$を負の実軸を除く複素平面の角領域へ広げる**複素スターリング公式**である。

第$2$は、**関数の「外側での増大度」と「内側にある零点の個数」を結びつける等式**である。零でない多項式なら、根を$1$個増やすごとに次数が$1$増え、大きな円周上の増大度と円内の零点個数がぴったり釣り合う。一般の関数$f$でも、半径$R > 0$の閉円板$\overline{D(0, R)}$を含む開近傍上で正則かつ$f(0) \ne 0$であれば、原点での値$|f(0)|$と円周上の対数平均$\frac{1}{2\pi}\int_0^{2\pi}\log|f(Re^{i\theta})|\,d\theta$を測ることで、円内にある零点の重み付き個数が正確に読める。これが**イェンセンの公式**である。

本章は、この$2$つの定量ツールを揃えて次章の**アダマール分解定理**と<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の**零点個数公式$N(T)$**へつなぐ要となる。<!--ref:stirling-jensen#sec-15-1|§{n}.1-->[§15.1](#sec-15-1)<!--/ref-->で対数ガンマ関数$L(s) = \operatorname{Log}\Gamma(s)$と**オイラー＝マクローリンの和公式**を整え、<!--ref:stirling-jensen#sec-15-2|§{n}.2-->[§15.2](#sec-15-2)<!--/ref-->で複素スターリング公式と$\Gamma'/\Gamma$の漸近展開を証明し、<!--ref:stirling-jensen#sec-15-3|§{n}.3-->[§15.3](#sec-15-3)<!--/ref-->で**ブラシュケ因子**による零点抜き取りからイェンセンの公式と零点個数上界を完全証明する。

---

<a id="sec-15-1"></a>
## §15.1 対数ガンマ関数とオイラー＝マクローリンの和公式

::: prereq
### 調和数と$\gamma_{\mathrm{E}}$ | <!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->
$\lim_{N \to \infty}(H_N - \log N) = \gamma_{\mathrm{E}}$。

### 定数判定・指数関数・主値対数 | <!--ref:complex-powers#thm-6-4|第{n}章 §{n}.4 定理 {n}.4-->[第6章 §6.4 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->
定数判定（<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref-->）、指数関数（<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->）、$U_0 := \mathbb{C} \setminus (-\infty, 0]$上の$\operatorname{Log} z$。

### 項別積分と星形領域の原始関数 | <!--ref:cauchy-integral#thm-7-2|第{n}章 §{n}.2 定理 {n}.2-->[第7章 §7.2 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->
線積分の項別積分（<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)）と星形領域の原始関数。

### 主値対数の線形近似評価 | <!--ref:infinite-products#lem-11-1|第{n}章 §{n}.1 補題 {n}.1-->[第11章 §11.1 補題 11.1](./ch11-infinite-products-and-sine.md#lem-11-1)<!--/ref-->
$|w| \le \frac{1}{2}$で$|\operatorname{Log}(1 + w) - w| \le |w|^2$。

### ガンマ関数の基本性質と対数微分 | <!--ref:gamma-function#thm-12-2|第{n}章 §{n}.2 定理 {n}.2-->[第12章 §12.2 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->
正則性・漸化式（<!--ref:gamma-function#thm-12-1|定理 {n}.1-->[定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->）、無零点性・$\Gamma'(s)/\Gamma(s)$の部分分数展開。
:::

階乗の対数$\log(n!) = \sum_{k=1}^n \log k$（<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->では初等的に$n\log n - n + O(\log n)$を得た）を思い浮かべよう。棒グラフの面積$\sum_{k=1}^n \log k$を台形公式で連続積分と比べると、両端の重み$\frac{\log 1 + \log n}{2} = \frac{\log n}{2}$が付いて
$$
\begin{aligned}
\sum_{k=1}^n \log k
&\approx \int_1^n \log t\,dt + \frac{\log n}{2} \\
&= \left(n + \frac{1}{2}\right)\log n - n + 1
\end{aligned}
$$
となり、$\sqrt{n}$の補正が現れて$n! \approx C\sqrt{n}\,(n/e)^n$が見える（たとえば$n = 10$では$10! = 3628800$に対し$\sqrt{20\pi}(10/e)^{10} \approx 3598696$で、比はすでに$1.008$程度である）。この素朴な「和と積分の差」を複素変数$s$の$\Gamma(s)$へそのまま持ち込めば、$L(s) = \operatorname{Log}\Gamma(s)$の漸近挙動が得られるはずである。

ところが複素領域へ踏み出すと、いきなり$1$つの落とし穴が待つ。$\Gamma(s)$の「対数」を定義するとき、単純に主値対数を合成した$\operatorname{Log}(\Gamma(s))$を使ってはいけない。たとえば$s = \frac{1}{4} + \frac{it}{2}$を$t$を増やしながら動かすと、$\Gamma(s)$の値は負の実軸を何度も横切り、そのたびに$\operatorname{Arg}(\Gamma(s))$が$2\pi$ずつ不連続に跳んでしまう。そこで、そもそも「負の実軸を持たない」星形領域$U_0 := \mathbb{C} \setminus (-\infty, 0]$上で正則で極を持たない対数微分$\Gamma'(s)/\Gamma(s)$を線分$[1, s]$に沿って積分し、一価正則な$\Gamma(s)$の対数の枝を最初から構成する<!--mn:mn-15-1-->。

::: margin mn-15-1 | $\operatorname{Log}(\Gamma(s))$との区別 | 一価正則な$\Gamma(s)$の対数の枝
この章では$L(s) := \operatorname{Log}\Gamma(s)$と略します。これは$U_0$上で$e^{L(s)} = \Gamma(s)$かつ正の実軸で実数になる唯一の正則な枝であり、位相が連続につながっています。負の実軸を跨ぐたびに虚部が$2\pi$跳ぶのは、値に主値対数をそのまま合成した$\operatorname{Log}(\Gamma(s))$の方です。
:::

<a id="def-15-1"></a>
> **定義 15.1（対数ガンマ$\operatorname{Log}\Gamma(s)$）**
> 星形領域$U_0 := \mathbb{C} \setminus (-\infty, 0]$（中心$1$）上で、各$s \in U_0$に対し線分$[1, s]$に沿い
>
> $$
> L(s) := \operatorname{Log}\Gamma(s)
> := \int_{[1, s]} \frac{\Gamma'(w)}{\Gamma(w)}\,dw
> $$
>
> を定める（本節および次節では$L$と略す）。$L$は$U_0$上正則で次を満たす：
>
> 1. すべての$s \in U_0$で$L'(s) = \frac{\Gamma'(s)}{\Gamma(s)}$と$e^{L(s)} = \Gamma(s)$が成り立ち、$x > 0$で$\log\Gamma(x)$に一致する（この条件を満たす$U_0$上の正則な枝は一意）。
> 2. すべての$s \in U_0$で$L(s + 1) = L(s) + \operatorname{Log} s$、および
>
>    $$
>    \begin{aligned}
>    L(s)
>    &= \lim_{N \to \infty}\Biggl((H_N - \gamma_{\mathrm{E}})s \\
>    &\quad + \sum_{n=1}^N \log n - \sum_{n=0}^N \operatorname{Log}(s + n)\Biggr).
>    \end{aligned}
>    $$

**証明.** **(1)** $\Gamma$は$U_0$上正則かつ非零ゆえ$\Gamma'/\Gamma$は星形領域$U_0$上正則であり、原始関数の構成より$L$は$U_0$上正則で$L' = \Gamma'/\Gamma$、$L(1) = 0$。$h(s) := \Gamma(s)e^{-L(s)}$は
$$
h'(s)
= \left(\Gamma'(s) - \Gamma(s)\frac{\Gamma'(s)}{\Gamma(s)}\right)e^{-L(s)}
= 0
$$
より$U_0$上で定数$h(1) = 1$、よって$e^{L(s)} = \Gamma(s)$。$x > 0$では$[1, x] \subset (0, \infty)$上で$\Gamma > 0$ゆえ$L(x) = \int_1^x \frac{\Gamma'(t)}{\Gamma(t)}\,dt = \log\Gamma(x)$であり、$(0, \infty)$は$U_0$内に集積点を持つため一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）より枝は一意である。

**(2)** $s \in U_0$で$s + 1 \in U_0$であり、漸化式$\Gamma(s + 1) = s\Gamma(s)$の対数微分から
$$
(L(s + 1) - L(s) - \operatorname{Log} s)'
= \frac{\Gamma'(s + 1)}{\Gamma(s + 1)} - \frac{\Gamma'(s)}{\Gamma(s)} - \frac{1}{s}
= 0.
$$
$s = 1$で$L(2) - L(1) - \operatorname{Log} 1 = \log\Gamma(2) - 0 - 0 = 0$ゆえ、$U_0$全体で漸化式$L(s + 1) = L(s) + \operatorname{Log} s$を得る。

次に$s \in U_0$を固定し、星形領域$U_1 := \mathbb{C} \setminus (-\infty, -1]$（中心$0$）内の線分$[0, s]$をとる。$w \in U_1 \setminus \{0\}$では漸化式より$\frac{\Gamma'(w + 1)}{\Gamma(w + 1)} = \frac{\Gamma'(w)}{\Gamma(w)} + \frac{1}{w}$が成り立つので、$\Gamma$の対数微分展開（<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）の$n = 0$項が相殺して
$$
\frac{\Gamma'(w + 1)}{\Gamma(w + 1)}
= -\gamma_{\mathrm{E}} - \sum_{n=1}^\infty \left(\frac{1}{w + n} - \frac{1}{n}\right)
$$
を得る。$M := |s|$に対し$w \in [0, s]$で$w + n \ne 0$（$w \in U_1$ゆえ$w \notin (-\infty, -1]$）、$n > 2M$で$|w + n| > n/2$ゆえ
$$
\left|\frac{-w}{n(w + n)}\right| \le \frac{2M}{n^2}.
$$
よって級数は$[0, s]$上一様収束し、両辺の連続性から上の級数表示は$w = 0$にも延びる。さらに各$n \in \mathbb{N}$と$w \in [0, s]$で$1 + w/n \in U_0$であり、$\operatorname{Log}(1 + w/n)$の導関数は$\frac{1}{n + w}$ゆえ、$[0, s]$上で項別積分して（$L(1) = 0$）、
$$
L(s + 1)
= -\gamma_{\mathrm{E}} s - \sum_{n=1}^\infty \left(\operatorname{Log}\left(1 + \frac{s}{n}\right) - \frac{s}{n}\right).
$$
各$n \in \mathbb{N}$で$\operatorname{Arg}\bigl(\frac{s + n}{n}\bigr) = \operatorname{Arg}(s + n) \in (-\pi, \pi)$ゆえ$\operatorname{Log}\bigl(1 + \frac{s}{n}\bigr) = \operatorname{Log}(s + n) - \log n$。これを第$N$部分和へ代入し、漸化式$L(s) = L(s + 1) - \operatorname{Log} s$を引けば、
$$
\begin{aligned}
L(s)
&= \lim_{N \to \infty}\Biggl(\Biggl(\sum_{n=1}^N \frac{1}{n} - \gamma_{\mathrm{E}}\Biggr)s \\
&\quad + \sum_{n=1}^N \log n - \sum_{n=0}^N \operatorname{Log}(s + n)\Biggr)
\end{aligned}
$$
となり主張を得る。$\blacksquare$

定義 15.1 (2) の右辺には離散和の差$\sum_{n=1}^N \log n - \sum_{n=0}^N \operatorname{Log}(s + n)$が現れた。この離散和を連続積分へ移して主部を取り出す装置が、**レオンハルト・オイラー**（Leonhard Euler）と**コリン・マクローリン**（Colin Maclaurin）の和公式である。ここで、正の向きに傾き$1$で上がり整数点で$-1$跳ぶ周期$1$の**のこぎり波関数**$\widetilde{B}_1(t) := \{t\} - \frac{1}{2}$と、それを積分した連続な周期$1$関数$\widetilde{B}_2(t) := \frac{1}{2}\{t\}(\{t\} - 1)$を用意する。$\widetilde{B}_2$はすべての$k \in \mathbb{Z}$で$\widetilde{B}_2(k) = 0$をとり、$-\frac{1}{8} \le \widetilde{B}_2(t) \le 0$を満たし、各開区間$(k, k + 1)$では$\widetilde{B}_2'(t) = \widetilde{B}_1(t)$なる原始関数になる<!--mn:mn-15-2-->。

::: margin mn-15-2 | 2回の部分積分が誤差を$O_\delta(|s|^{-1})$へ鎮める | のこぎり波関数
$1$回だけの部分積分では$\widetilde{B}_1(t)/(s + t)$が残ります。各区間$[k, k + \frac{1}{4}]$（$k \in \mathbb{Z}_{\ge 0}$）上では$|\widetilde{B}_1(t)| \ge \frac{1}{4}$かつ$|s + t| \le |s| + k + 1$となるため、絶対値の積分は$\sum_{k=0}^\infty \frac{1}{16(|s| + k + 1)} = +\infty$で下から抑えられ絶対収束しません。しかし整数点でゼロになる$\widetilde{B}_2(t)$を使ってもう$1$回部分積分すると境界項がすべて消えて分母が$(s + t)^2$に上がるため、$t \to \infty$まで絶対収束する剰余$R(s)$が得られ、負の実軸を避けた角領域$S_\delta$上で$|s|$が大きいとき$R(s) = O_\delta(|s|^{-1})$と小さく抑えられます。
:::

<a id="lem-15-1"></a>
> **補題 15.1（オイラー＝マクローリン和公式と$L(s)$の積分表示）**
> 1. 整数$a < b$と$[a, b]$上の$C^1$級複素数値関数$f$に対し、次の**1次のオイラー＝マクローリン和公式**（Euler–Maclaurin summation formula）が成り立つ：
>
>    $$
>    \begin{aligned}
>    \sum_{n=a}^b f(n)
>    &= \int_a^b f(t)\,dt + \frac{f(a) + f(b)}{2} \\
>    &\quad + \int_a^b \widetilde{B}_1(t) f'(t)\,dt.
>    \end{aligned}
>    $$
>
> 2. ある実定数$C \in \mathbb{R}$が存在し、すべての$s \in U_0$で広義リーマン積分$R(s) := -\int_0^\infty \frac{\widetilde{B}_2(t)}{(s + t)^2}\,dt$が絶対収束して
>
>    $$
>    L(s)
>    = \left(s - \frac{1}{2}\right)\operatorname{Log} s - s + C + R(s).
>    $$

**証明.** **(1)** 各$k \in \{a, \dots, b - 1\}$で、$(k, k + 1)$上の$\widetilde{B}_1(t) = t - k - \frac{1}{2}$の導関数は$1$ゆえ、$[k, k + 1]$上の部分積分（端点は片側極限）より
$$
\begin{aligned}
\int_k^{k + 1} \widetilde{B}_1(t) f'(t)\,dt
&= \left[\left(t - k - \frac{1}{2}\right)f(t)\right]_{k+}^{k+1-} \\
&\quad - \int_k^{k + 1} f(t)\,dt \\
&= \frac{f(k) + f(k + 1)}{2} - \int_k^{k + 1} f(t)\,dt.
\end{aligned}
$$
$k = a, \dots, b - 1$で総和をとり$\sum_{k=a}^{b-1}\frac{f(k) + f(k + 1)}{2} = \sum_{n=a}^b f(n) - \frac{f(a) + f(b)}{2}$を移項すればよい。

**(2)** $s \in U_0$と整数$N > \max(1, 2|s|)$を固定する。$f(t) := \operatorname{Log}(s + t)$は$[0, N]$上$C^1$級で$f'(t) = \frac{1}{s + t}$、$\int_0^N f(t)\,dt = (s + N)\operatorname{Log}(s + N) - s\operatorname{Log} s - N$である。(1)を$[0, N]$上の$f$と$[1, N]$上の$\log t$へ適用すると、
$$
\begin{aligned}
\sum_{n=0}^N \operatorname{Log}(s + n)
&= \left(s + N + \frac{1}{2}\right)\operatorname{Log}(s + N) \\
&\quad - \left(s - \frac{1}{2}\right)\operatorname{Log} s - N \\
&\quad + \int_0^N \frac{\widetilde{B}_1(t)}{s + t}\,dt, \\
\sum_{n=1}^N \log n
&= \left(N + \frac{1}{2}\right)\log N - N + 1 \\
&\quad + \int_1^N \frac{\widetilde{B}_1(t)}{t}\,dt.
\end{aligned}
$$
各$[k, k + 1]$上で$\widetilde{B}_2(t) = \frac{1}{2}(t - k)(t - k - 1)$は$C^1$級で開区間$(k, k + 1)$の導関数が$\widetilde{B}_1(t)$に一致し、端点での値がともに$\widetilde{B}_2(k) = \widetilde{B}_2(k + 1) = 0$ゆえ、区間ごとに部分積分して足し合わせると境界項がすべて消え、
$$
\begin{aligned}
\int_0^N \frac{\widetilde{B}_1(t)}{s + t}\,dt
&= \int_0^N \frac{\widetilde{B}_2(t)}{(s + t)^2}\,dt, \\
\int_1^N \frac{\widetilde{B}_1(t)}{t}\,dt
&= \int_1^N \frac{\widetilde{B}_2(t)}{t^2}\,dt.
\end{aligned}
$$
$t \ge 0$で$s + t \ne 0$、$t \ge 2|s|$で$|s + t| \ge t/2$、かつ$|\widetilde{B}_2(t)| \le \frac{1}{8}$ゆえ両広義積分は絶対収束する。そこで実定数$C := 1 + \int_1^\infty \frac{\widetilde{B}_2(t)}{t^2}\,dt$をおく。

さらに$N > 2|s|$より$\left|\frac{s}{N}\right| < \frac{1}{2}$ゆえ、主値対数の線形近似評価から$\operatorname{Log}(s + N) - \log N = \operatorname{Log}\bigl(1 + \frac{s}{N}\bigr) = \frac{s}{N} + O_s(N^{-2})$となり、
$$
\begin{aligned}
&\left(s + N + \frac{1}{2}\right)\operatorname{Log}(s + N) \\
&\quad - \left(N + \frac{1}{2}\right)\log N \\
&\quad = s\log N + \left(s + N + \frac{1}{2}\right)\operatorname{Log}\left(1 + \frac{s}{N}\right) \\
&\quad = s\log N + s + O_s(N^{-1}).
\end{aligned}
$$
これを<!--ref:stirling-jensen#def-15-1|定義 {n}.1-->[定義 15.1](#def-15-1)<!--/ref--> (2)へ代入すると$-N$と$+N$が相殺し、
$$
\begin{aligned}
&(H_N - \gamma_{\mathrm{E}})s + \sum_{n=1}^N \log n \\
&\quad - \sum_{n=0}^N \operatorname{Log}(s + n) \\
&\quad = (H_N - \log N - \gamma_{\mathrm{E}})s \\
&\quad\quad + \left(s - \frac{1}{2}\right)\operatorname{Log} s - s + 1 \\
&\quad\quad + \int_1^N \frac{\widetilde{B}_2(t)}{t^2}\,dt \\
&\quad\quad - \int_0^N \frac{\widetilde{B}_2(t)}{(s + t)^2}\,dt + O_s(N^{-1}).
\end{aligned}
$$
$N \to \infty$で$H_N - \log N - \gamma_{\mathrm{E}} \to 0$より主張を得る。$\blacksquare$

なお、定義中の$\widetilde{B}_2(t) = \frac{1}{2}\{t\}(\{t\} - 1)$は、周期化された標準の第$2$ベルヌーイ多項式$u^2 - u + \frac{1}{6}$から定数$\frac{1}{6}$を引いて$\frac{1}{2}$倍したもので、端点値を$0$に揃えることで公式の形が簡潔になっている。

---

<a id="sec-15-2"></a>
## §15.2 複素スターリング公式と$\Gamma'/\Gamma$の漸近評価

::: prereq
### パラメータ付き広義積分の正則性と微分 | <!--ref:identity-continuation#thm-8-4|第{n}章 §{n}.3 定理 {n}.4-->[第8章 §8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->
優関数によって一様支配されるパラメータ付き広義積分の正則性と積分の下の微分。

### 主値対数の線形近似評価 | <!--ref:infinite-products#lem-11-1|第{n}章 §{n}.1 補題 {n}.1-->[第11章 §11.1 補題 11.1](./ch11-infinite-products-and-sine.md#lem-11-1)<!--/ref-->
$x \to +\infty$における$\log\bigl(x + \frac{1}{2}\bigr) = \log x + \frac{1}{2x} + O(x^{-2})$の正当化。

### ルジャンドルの倍数公式 | <!--ref:gamma-function#thm-12-3|第{n}章 §{n}.3 定理 {n}.3-->[第12章 §12.3 定理 12.3](./ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref-->
$\Gamma(s)\Gamma\bigl(s + \frac{1}{2}\bigr) = 2^{1 - 2s}\sqrt{\pi}\,\Gamma(2s)$。

### 対数ガンマとオイラー＝マクローリン表示 | <!--ref:stirling-jensen#lem-15-1|§{n}.1 補題 {n}.1-->[§15.1 補題 15.1](#lem-15-1)<!--/ref-->
$L(s) = \operatorname{Log}\Gamma(s) = \bigl(s - \frac{1}{2}\bigr)\operatorname{Log} s - s + C + R(s)$。
:::

<!--ref:stirling-jensen#lem-15-1|補題 {n}.1-->[補題 15.1](#lem-15-1)<!--/ref-->によって$L(s)$の主要部は姿を見せたが、まだ$2$つの仕事が残っている。$1$つは定数$C = 1 + \int_1^\infty \frac{\widetilde{B}_2(t)}{t^2}\,dt$の正確な値$\frac{1}{2}\log(2\pi)$を決定すること、もう$1$つは剰余$R(s) = -\int_0^\infty \frac{\widetilde{B}_2(t)}{(s + t)^2}\,dt$が負の実軸から角度$\delta > 0$だけ離れた角領域$S_\delta$上で一様に$O_\delta(|s|^{-1})$へ収まることを証明することである<!--mn:mn-15-3-->。

::: margin mn-15-3 | なぜ負の実軸から角度$\delta$だけ離すのか | 角領域$S_\delta$上で一様に$O_\delta(|s|^{-1})$
$\Gamma(s)$の極は非正の整数$0, -1, -2, \dots$だけですが、$s$が負の実数$-r$（$r > 0$）へ近づくと$t = r$付近で分母$s + t$が$0$に近づくため、絶対値による積分評価$\int_0^\infty |\widetilde{B}_2(t)|\,|s + t|^{-2}\,dt$が悪化して一様上界が得られなくなります（非整数の負実数に近づくときに$R(s)$自体が発散するとは限りません）。そこで負の実軸から角度$\delta > 0$の楔を外した角領域$S_\delta$をとることで、$|s + t| \ge (|s| + t)\sin(\delta/2)$という一様下界が分母を支えます。
:::

定数$C$の決定には、<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->で示したルジャンドルの倍数公式$\Gamma(x)\Gamma(x + \frac{1}{2}) = 2^{1 - 2x}\sqrt{\pi}\,\Gamma(2x)$が鮮やかに働く<!--mn:mn-15-4-->。両辺の対数をとって$\log\Gamma(2x)$を左辺へ移したあと<!--ref:stirling-jensen#lem-15-1|補題 {n}.1-->[補題 15.1](#lem-15-1)<!--/ref--> (2)を代入すると、左辺は$C$を$2$個足して$1$個引くため$2C - C = C$がちょうど$1$個だけ残り、右辺の$\sqrt{\pi}$と$2^{1 - 2x}$の対数と釣り合って$C = \frac{1}{2}\log(2\pi)$がひとりでに浮かび上がる。こうして**ジェームズ・スターリング**（James Stirling）の複素公式と、その微分による$\Gamma'(s)/\Gamma(s)$の漸近評価が同時に得られる。

::: margin mn-15-4 | ルジャンドルの倍数公式が定数$\sqrt{2\pi}$を決める理由 | ルジャンドルの倍数公式
ウォリスの積から$\sqrt{2\pi}$を求める方法もありますが、すでに手元にある倍数公式の両辺に対数表示を代入して$x \to +\infty$とするだけで、$C$に関する方程式$C = \frac{1}{2}\log(2\pi)$が代数的に解けます。倍数公式の$\sqrt{\pi}$は$\Gamma(1/2) = \sqrt{\pi}$から来ており、本書の順序ではこの値は<!--ref:gamma-function#thm-12-3|第{n}章 定理 {n}.3-->[第12章 定理 12.3](./ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref-->で相補公式と正の実軸上の正値性から定まり、ガウス積分$\int_{-\infty}^\infty e^{-x^2}\,dx$もこの値に等しいことが続いて導かれます。
:::

<a id="thm-15-1"></a>
> **定理 15.1（複素スターリング公式と$\Gamma'/\Gamma$の評価）**
> 任意の$\delta \in (0, \pi)$に対し、角領域$S_\delta := \{s \in U_0 : |\operatorname{Arg} s| \le \pi - \delta\}$を定める。このとき：
>
> 1. すべての$s \in U_0$で
>
>    $$
>    \begin{aligned}
>    \operatorname{Log}\Gamma(s)
>    &= \left(s - \frac{1}{2}\right)\operatorname{Log} s - s \\
>    &\quad + \frac{1}{2}\log(2\pi) + R(s)
>    \end{aligned}
>    $$
>
>    が成り立ち、$s \in S_\delta$で$|R(s)| \le \frac{1}{8\sin^2(\delta/2)\,|s|}$。
> 2. $s^{s - 1/2} := \exp\bigl((s - \frac{1}{2})\operatorname{Log} s\bigr)$とおくと、$s \in S_\delta,\ |s| \ge 1$で一様に
>
>    $$
>    \Gamma(s)
>    = \sqrt{2\pi}\,s^{s - 1/2} e^{-s}\left(1 + O_\delta\left(\frac{1}{|s|}\right)\right).
>    $$
>
> 3. $R$は$U_0$上正則で、すべての$s \in U_0$で
>
>    $$
>    \frac{\Gamma'(s)}{\Gamma(s)}
>    = \operatorname{Log} s - \frac{1}{2s} + R'(s)
>    $$
>
>    が成り立ち、$s \in S_\delta$で$|R'(s)| \le \frac{1}{8\sin^3(\delta/2)\,|s|^2}$。

**証明.** **ステップ1（$R(s)$の評価）.** $s = r e^{i\theta} \in S_\delta$（$r = |s| > 0,\ |\theta| \le \pi - \delta$）と$t \ge 0$をとる。$\cos\theta \ge -\cos\delta = \sin^2\frac{\delta}{2} - \cos^2\frac{\delta}{2}$より
$$
\begin{aligned}
|s + t|^2
&= r^2 + 2rt\cos\theta + t^2 \\
&\ge (r - t)^2\cos^2\frac{\delta}{2} \\
&\quad + (r + t)^2\sin^2\frac{\delta}{2} \\
&\ge (r + t)^2\sin^2\frac{\delta}{2}.
\end{aligned}
$$
$\sin\frac{\delta}{2} > 0$ゆえ平方根をとれば、$s \in S_\delta,\ t \ge 0$に対し角領域$S_\delta$上で分母の一様下界$|s + t| \ge (|s| + t)\sin\frac{\delta}{2}$を得る。よって$|\widetilde{B}_2(t)| \le \frac{1}{8}$から
$$
|R(s)|
\le \int_0^\infty \frac{1/8}{(|s| + t)^2 \sin^2(\delta/2)}\,dt
= \frac{1}{8\sin^2(\delta/2)\,|s|}.
$$

**ステップ2（定数$C$の決定）.** 実数$x \ge 1$（$x \in S_{\pi/2}$ゆえ$|R(x)| \le \frac{1}{4x}$）に対し、ルジャンドルの倍数公式の対数
$$
\begin{aligned}
&\log\Gamma(x) + \log\Gamma\left(x + \frac{1}{2}\right) \\
&\quad - \log\Gamma(2x) \\
&\quad = (1 - 2x)\log 2 + \frac{1}{2}\log\pi
\end{aligned}
$$
の左辺へ<!--ref:stirling-jensen#lem-15-1|補題 {n}.1-->[補題 15.1](#lem-15-1)<!--/ref--> (2)と、主値対数の線形近似評価（$\frac{1}{2x} \le \frac{1}{2}$）による$x\log\bigl(x + \frac{1}{2}\bigr) = x\log x + \frac{1}{2} + O(x^{-1})$を代入すると、
$$
\begin{aligned}
\text{左辺}
&= \left(x - \frac{1}{2}\right)\log x - x + C \\
&\quad + x\log x + \frac{1}{2} - \left(x + \frac{1}{2}\right) + C \\
&\quad - \left(2x - \frac{1}{2}\right)(\log 2 + \log x) + 2x - C \\
&\quad + O(x^{-1}) \\
&= C + \left(\frac{1}{2} - 2x\right)\log 2 + O(x^{-1}).
\end{aligned}
$$
右辺$(1 - 2x)\log 2 + \frac{1}{2}\log\pi = (\frac{1}{2} - 2x)\log 2 + \frac{1}{2}\log(2\pi)$と比べて$x \to +\infty$とすれば$C = \frac{1}{2}\log(2\pi)$を得、(1)が従う。

**ステップ3（(2)(3)の証明）.** **(2)** $\Gamma(s) = e^{L(s)} = \sqrt{2\pi}\,s^{s - 1/2} e^{-s} e^{R(s)}$。$s \in S_\delta,\ |s| \ge 1$で$|R(s)| \le c_\delta := \frac{1}{8\sin^2(\delta/2)}$、また$|e^w - 1| = \left|\sum_{m=1}^\infty \frac{w^m}{m!}\right| \le |w|e^{|w|}$ゆえ
$$
|e^{R(s)} - 1|
\le e^{c_\delta}|R(s)|
\le \frac{c_\delta e^{c_\delta}}{|s|}.
$$

**(3)** 固定$t > 0$に対し$s \mapsto \frac{\widetilde{B}_2(t)}{(s + t)^2}$は$U_0$上正則で、$\widetilde{B}_2$の連続性より被積分関数は$U_0 \times (0, \infty)$上連続である。任意の非空コンパクト集合$K \subset U_0$はある$\delta_K \in (0, \pi),\ r_K > 0$で$K \subset S_{\delta_K} \cap \{|s| \ge r_K\}$に収まり、$K \times (0, \infty)$上で広義可積分な優関数$\frac{1}{8\sin^2(\delta_K/2)\,(r_K + t)^2}$を持つ。パラメータ付き広義積分の正則性と微分より$R$は$U_0$上正則で$R'(s) = 2\int_0^\infty \frac{\widetilde{B}_2(t)}{(s + t)^3}\,dt$。(1)を微分すれば$\frac{\Gamma'(s)}{\Gamma(s)} = \operatorname{Log} s - \frac{1}{2s} + R'(s)$を得、$s \in S_\delta$でステップ1の下界から
$$
|R'(s)|
\le 2\int_0^\infty \frac{1/8}{(|s| + t)^3 \sin^3(\delta/2)}\,dt
= \frac{1}{8\sin^3(\delta/2)\,|s|^2}.
$$
以上で証明が終わる。$\blacksquare$

この定理が実軸と垂直線上でどう働くかを見比べよう。まず正の実軸$s = x \to +\infty$上では$\operatorname{Arg}(x) = 0$ゆえ$L(x) = \bigl(x - \frac{1}{2}\bigr)\log x - x + \frac{1}{2}\log(2\pi) + O(x^{-1})$となり、$|\Gamma(x)|$は階乗型の$x^{x - 1/2}e^{-x}$で急増大する。これに対し、実部$\sigma \in \mathbb{R}$を固定した垂直線$s = \sigma + it$上で$|t| \ge 1$が大きくなるとどうなるか。$\operatorname{Log}(\sigma + it) = \log|s| + i\operatorname{Arg}(\sigma + it)$で$\operatorname{Arg}(\sigma + it) = \frac{\pi}{2}\operatorname{sgn}(t) - \frac{\sigma}{t} + O_\sigma(|t|^{-3})$だから、$L(\sigma + it)$の実部は$-\frac{\pi}{2}|t| + \bigl(\sigma - \frac{1}{2}\bigr)\log|t| + \frac{1}{2}\log(2\pi) + O_\sigma(|t|^{-1})$となり、**$|\Gamma(\sigma + it)|$はべき因子$|t|^{\sigma - 1/2}$を伴いつつ$e^{-\frac{\pi}{2}|t|}$の速さで急激に減衰する**（<!--ex:stirling-jensen#exr-15-1|問題 {n}.1-->[問題 15.1](../exercises/ex15.md#exr-15-1)<!--/ex-->）。一方で$L(\sigma + it)$の虚部（すなわち位相）は$t\log|t| - t + \frac{\pi}{2}\bigl(\sigma - \frac{1}{2}\bigr)\operatorname{sgn}(t) + O_\sigma(|t|^{-1})$と展開され、$t \to +\infty$では$+\infty$へ増加する一方、$t \to -\infty$では逆向きに$-\infty$へ減少する。さらに、対数微分は$|t| \ge 1$で
$$
\frac{\Gamma'(\sigma + it)}{\Gamma(\sigma + it)}
= \log|t| + i\frac{\pi}{2}\operatorname{sgn}(t) + O_\sigma\left(\frac{1}{|t|}\right)
$$
を満たし、その虚部が$\pm\frac{\pi}{2}$へ$O_\sigma\bigl(\frac{1}{|t|}\bigr)$の誤差で張り付く（<!--ex:stirling-jensen#exr-15-2|問題 {n}.2-->[問題 15.2](../exercises/ex15.md#exr-15-2)<!--/ex-->）。

::: tip ここを覚えておこう（後の章への伏線）：スターリング公式による増大の見通しと$N(T)$の主部
<!--ref:stirling-jensen#thm-15-1|定理 {n}.1-->[定理 15.1](#thm-15-1)<!--/ref-->は<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の$2$つの話題にそれぞれ異なる形で関わります。第$1$に、正の実軸上での$\Gamma(x/2)$の漸近挙動は$\xi(s)$の増大度と位数$1$の明確な見通しを与えます（なお、<!--ref:zeros#lem-17-1|第{n}章 補題 {n}.1-->[第17章 補題 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#lem-17-1)<!--/ref-->の実際の証明では複素スターリング公式は使わず、オイラー積分による$\Gamma$の初等的な上下評価、$\zeta$の評価、関数等式$\xi(s) = \xi(1 - s)$の対称性などを組み合わせて位数$1$を証明します）。第$2$に、複素スターリング公式が直接使われるのが<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->であり、$\Gamma$の偏角に因子$\pi^{-s/2}$の寄与を合わせた$\vartheta_{\mathrm{RS}}(T) := \operatorname{Im} L\bigl(\frac{1}{4} + \frac{iT}{2}\bigr) - \frac{T}{2}\log\pi$を評価することで、零点個数公式$N(T)$の主部$\frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi}$が導かれます（$\log\pi$の項は$\Gamma$単体の偏角からではなく、$-\frac{T}{2}\log\pi$の項と合わさって現れます）。
:::

---

<a id="sec-15-3"></a>
## §15.3 ブラシュケ因子とイェンセンの公式

::: prereq
### 定数判定と指数関数 | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
導関数が零の正則関数の定数性（<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref-->）と$|e^w| = e^{\operatorname{Re} w}$。

### 円周平均の性質 | <!--ref:cauchy-integral#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](./ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->
正則関数（したがってその実部）に対する円の中心値と円周平均の一致。

### 零点の孤立性と除去可能特異点定理 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
零点の孤立性（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）と、零点が相殺した商の正則な補完。

### 局所因数分解と零点の有限性 | <!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
局所因数分解$f(z) = (z - a)^m h(z)$とコンパクト集合内の零点の有限性。
:::

次に第$2$の橋、「関数の増大度」と「零点個数」を結ぶ公式へ移ろう。

$f$を原点を含む大きい円板上で正則とし、$f(0) \ne 0$とする。もし$D(0, R)$とその境界$|z| = R$上に$f$の零点が$1$つもなければ、星形領域で$f'/f$を積分することで$f = e^L$と書け、実部$\operatorname{Re} L = \log|f|$に円周平均の性質を当てはめるだけで
$$
\log|f(0)| = \frac{1}{2\pi}\int_0^{2\pi} \log|f(R e^{i\theta})|\,d\theta
$$
が成り立つ。では、円板$D(0, R)$の中に零点$a$（$0 < |a| < R$）が入っていたらどうなるか。たとえば$f(z) = z - 1$を$R = 2$で調べると、$|f(0)| = 1$ゆえ$\log|f(0)| = 0$であるのに対し、円周$|z| = 2$上では$|2e^{i\theta} - 1| = 2|1 - e^{-i\theta}/2|$（$1$から$3$まで動く）より$\log|2e^{i\theta} - 1| = \log 2 + \operatorname{Re}\operatorname{Log}(1 - e^{-i\theta}/2)$となり、第$2$項は$\theta \mapsto 2\pi - \theta$によって$D(0, 2)$上正則な$\operatorname{Log}(1 - z/2)$の単位円周平均$\operatorname{Re}\operatorname{Log} 1 = 0$に帰着して消えるため、対数平均は$\log 2 > 0$となる。一方、同じ関数$f(z) = z - 1$を$R = 1$で調べると零点$b = 1$がちょうど境界$|z| = 1$上に乗り、$\theta = 0$で$\log|e^{i\theta} - 1| \to -\infty$となるにもかかわらず、対数平均は$0 = \log|f(0)| + \log(1/1)$に一致する。

<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->の偏角の原理（<!--ref:argument-products#thm-10-1|定理 {n}.1-->[定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->）では$f'/f$を積分するため境界上の零点が$1/(z - b)$の極を作って積分を阻み、内部の零点個数を測るにも境界の位相回転を精密に追う必要があった。これに対し、対数絶対値$\log|f|$を用いるイェンセンの公式では境界零点が弱い対数特異性にとどまり、しかも位相を追わずに増大度の上界だけから零点個数を上から抑えられる。

この増え分をぴったり測る魔法の道具が、円周$|z| = R$上では絶対値が恒等的に$1$のまま、円の内部の零点$a$だけを正確に割り去る**ブラシュケ因子**（Blaschke factor）
$$
B_{a, R}(z) := \frac{R(z - a)}{R^2 - \overline{a}z}
$$
である<!--mn:mn-15-5-->。単純因子$z - a$で直接割ると円周$|z| = R$上の大きさが変わってしまうが、分母に$R^2 - \overline{a}z$を添えることで、$|z| = R$上のすべての点で$|B_{a, R}(z)| = 1$が保たれる！ その代わり$0 < |a| < R$（とくに$a \ne 0$）に対して原点では$|B_{a, R}(0)| = |a|/R \in (0, 1)$だから、$f(z)$を$B_{a, R}(z)$で割った関数は円周上の大きさを$1$ミリも変えないまま原点での絶対値が$\frac{R}{|a|}$倍に持ち上がる。この持ち上げ量$\log\frac{R}{|a|}$をすべての円内零点（重複度込み）について足し合わせたものが、まさに円周対数平均と$\log|f(0)|$の差に一致する――これが**ヨハン・イェンセン**（Johan Jensen）の公式の幾何学的な仕組みである。

::: margin mn-15-5 | 単位円板のメビウス変換としての正体 | ブラシュケ因子
$w = z/R$と$\alpha = a/R$（$|\alpha| < 1$）に正規化すると、$B(w) := B_{a, R}(Rw) = \frac{w - \alpha}{1 - \overline{\alpha}w}$は$1 - |B(w)|^2 = \frac{(1 - |\alpha|^2)(1 - |w|^2)}{|1 - \overline{\alpha}w|^2}$を満たし、逆写像$u \mapsto \frac{u + \alpha}{1 + \overline{\alpha}u}$を持つため、単位円板を単位円板自身へ、単位円周を単位円周へ写すメビウス自己同型です。写像$B$自身は点$\alpha$を$0$へ写し、したがって$f(z)$を$B_{a, R}(z)$で割る操作は境界$|z| = R$上の絶対値を変えずに$f$の零点$a$を重複度$1$つ分だけ取り除きます。
:::

さらに境界$|z| = R$上に零点$b = Re^{i\phi}$が乗っていても、$\theta = \phi$の周りで$|1 - e^{i(\theta - \phi)}| = 2|\sin\frac{\theta - \phi}{2}|$が作るのは対数的な特異性$\log|\theta - \phi|$にとどまるため、広義リーマン積分$\int_0^{2\pi} \log|1 - e^{i(\theta - \phi)}|\,d\theta$は絶対収束する。しかも絶対可積分性とは別に、倍角公式を用いた置換計算によってこの積分値がちょうど$0$になることも証明でき（下の<!--ref:stirling-jensen#lem-15-2|補題 {n}.2-->[補題 15.2](#lem-15-2)<!--/ref--> (3)）、公式は境界零点込みでそのまま成立する<!--mn:mn-15-6-->。

::: margin mn-15-6 | 境界に零点があるときの広義積分 | 境界零点
円周$|z| = R$上に零点があると、$\log|f(Re^{i\theta})|$はその偏角で$-\infty$へ発散します。しかし$\int_0^1 |\log t|\,dt = 1 < \infty$と同じく対数の特異性は十分弱く、広義リーマン積分は絶対収束して、しかも$\log(R/|b|) = \log 1 = 0$と釣り合います。
:::

<a id="lem-15-2"></a>
> **補題 15.2（ブラシュケ因子と境界特異積分）**
> 1. 開円板$D(0, \rho)$（$\rho > 0$）上で正則で零点を持たない$g$に対し、$D(0, \rho)$上正則で$e^{L(z)} = g(z)$を満たす$L$が存在する。とくに任意の$0 < R < \rho$で
>
>    $$
>    \log|g(0)| = \frac{1}{2\pi}\int_0^{2\pi} \log|g(R e^{i\theta})|\,d\theta.
>    $$
>
> 2. $R > 0$と$a \in D(0, R)$に対し、$B_{a, R}(z)$は$a = 0$なら全平面$\mathbb{C}$、$a \ne 0$なら$D(0, R_a)$（$R_a := R^2/|a| > R$）上で正則であり、唯一の単純零点$a$を持ち、$|z| = R$で$|B_{a, R}(z)| = 1$、$|B_{a, R}(0)| = \frac{|a|}{R}$。
> 3. 任意の$\phi \in \mathbb{R}$に対し、広義リーマン積分$\int_0^{2\pi} \log|1 - e^{i(\theta - \phi)}|\,d\theta$は絶対収束して$0$に等しい。

**証明.** **(1)** 星形領域$D(0, \rho)$上で$g'/g$は正則ゆえ、$e^{w_0} = g(0)$なる$w_0$を選び$L(z) := w_0 + \int_{[0, z]}\frac{g'(w)}{g(w)}\,dw$とすれば$(g e^{-L})' = 0$かつ$g(0)e^{-L(0)} = 1$より$e^{L} = g$。$\operatorname{Re} L = \log|g|$ゆえ、$L$の円周平均公式の実部をとればよい。

**(2)** $a = 0$なら$B_{0, R}(z) = z/R$で自明。$0 < |a| < R$では$|z| < R^2/|a|$で分母$R^2 - \overline{a}z \ne 0$ゆえ正則、零点は$a$（$1$位）のみ、$|B_{a, R}(0)| = |a|/R$。$|z| = R$では$R^2 = z\overline{z}$より
$$
|R^2 - \overline{a}z|
= |z\overline{z} - \overline{a}z|
= R\,|z - a|,
$$
よって$|B_{a, R}(z)| = 1$である。

**(3)** 周期$2\pi$より$\phi = 0$で示せばよい。$\theta \in (0, 2\pi)$で$|1 - e^{i\theta}| = |e^{-i\theta/2} - e^{i\theta/2}| = 2\sin\frac{\theta}{2} > 0$。$[0, \frac{\pi}{2}]$上で$\sin u$は凹関数ゆえ弦と$u = 0$の接線から$\frac{2}{\pi}u \le \sin u \le u$、よって$u \in (0, \frac{\pi}{2}]$で$\frac{4}{\pi}u \le 2\sin u \le 2u \le \pi$より$|\log(2\sin u)| \le |\log u| + \log\pi$。$|\log u|$を$u = 1$で分けると原始関数$u\log u - u$（$\lim_{u \to 0+} u\log u = 0$）より
$$
\int_0^{\pi/2} |\log u|\,du
= \int_0^1 (-\log u)\,du + \int_1^{\pi/2} \log u\,du
< \infty.
$$
対称性$\sin(\pi - u) = \sin u$と合わせて両端で広義可積分ゆえ$I := \int_0^{2\pi} \log\bigl(2\sin\frac{\theta}{2}\bigr)\,d\theta$は絶対収束する。置換$u = \theta/2$と対称性$\sin(\pi - u) = \sin u,\ \sin(\frac{\pi}{2} - u) = \cos u$により、
$$
\begin{aligned}
I
&= 2\int_0^\pi \log(2\sin u)\,du \\
&= 4\int_0^{\pi/2} \log(2\sin u)\,du \\
&= 2\int_0^{\pi/2} \bigl(\log(2\sin u) + \log(2\cos u)\bigr)\,du \\
&= 2\int_0^{\pi/2} \log\bigl(2\sin(2u)\bigr)\,du.
\end{aligned}
$$
$v = 2u$と置換すると$\int_0^\pi \log(2\sin v)\,dv = \frac{1}{2}I$ゆえ$I = \frac{1}{2}I$、したがって$I = 0$。$\blacksquare$

<a id="thm-15-2"></a>
> **定理 15.2（イェンセンの公式と零点個数の上界）**
> $R > 0$とし、$f$は$D(0, R')$（$R' > R$）上正則かつ恒等的に零でないとする。
>
> 1. **基本形**（$f(0) \ne 0$、境界$|z| = R$上に零点なし）
>    $D(0, R)$内の零点を重複度だけ並べて$a_1, \dots, a_m$とおくと（空なら和は$0$）、
>
>    $$
>    \log|f(0)| + \sum_{k=1}^m \log\frac{R}{|a_k|}
>    = \frac{1}{2\pi}\int_0^{2\pi} \log|f(R e^{i\theta})|\,d\theta.
>    $$
>
> 2. **一般形**
>    $p := \operatorname{ord}_0(f) \in \mathbb{Z}_{\ge 0}$とおき、$D(0, R) \setminus \{0\}$内の零点を重複度だけ並べて$a_1, \dots, a_m$とする。境界零点の有無にかかわらず右辺の広義リーマン積分は絶対収束して
>
>    $$
>    \begin{aligned}
>    &\log\left|\frac{f^{(p)}(0)}{p!}\right| + p\log R \\
>    &\quad + \sum_{k=1}^m \log\frac{R}{|a_k|} \\
>    &\quad = \frac{1}{2\pi}\int_0^{2\pi} \log|f(R e^{i\theta})|\,d\theta.
>    \end{aligned}
>    $$
>
> 3. **零点計数と上界**
>    $f(0) \ne 0$のとき、各$t \in (0, R]$に対し$\overline{D(0, t)}$内の零点個数（重複度込み）を$n_f(t)$とおけば、
>
>    $$
>    \begin{aligned}
>    \int_0^R \frac{n_f(t)}{t}\,dt
>    &= \frac{1}{2\pi}\int_0^{2\pi} \log|f(R e^{i\theta})|\,d\theta \\
>    &\quad - \log|f(0)|.
>    \end{aligned}
>    $$
>
>    とくに任意の$r \in (0, R)$と$M_f(R) := \max_{|z| = R}|f(z)|$に対し、$n_f(r)\log\frac{R}{r} \le \log\frac{M_f(R)}{|f(0)|}$。

**証明.** **(1)** $\overline{D(0, (R + R')/2)}$内の零点は有限個で$|z| = R$上に零点はないから、$R < R_1 < \frac{R + R'}{2}$を十分$R$に近く選べば、$D(0, R_1)$内の零点は$a_1, \dots, a_m$のみで、すべての$k$で$R_1 < R^2/|a_k|$となる。$D(0, R_1) \setminus \{a_1, \dots, a_m\}$上で
$$
g(z)
:= f(z)\prod_{k=1}^m \frac{1}{B_{a_k, R}(z)}
= f(z)\prod_{k=1}^m \frac{R^2 - \overline{a_k}z}{R(z - a_k)}
$$
とおく（$m = 0$なら$g := f$）。局所因数分解と除去可能特異点定理より$g$は$D(0, R_1)$上正則かつ非零に補完される。<!--ref:stirling-jensen#lem-15-2|補題 {n}.2-->[補題 15.2](#lem-15-2)<!--/ref--> (1), (2)より
$$
\begin{aligned}
\log|g(0)|
&= \frac{1}{2\pi}\int_0^{2\pi} \log|g(R e^{i\theta})|\,d\theta \\
&= \frac{1}{2\pi}\int_0^{2\pi} \log|f(R e^{i\theta})|\,d\theta.
\end{aligned}
$$
$|g(0)| = |f(0)|\prod_{k=1}^m \frac{R}{|a_k|}$の対数をとれば(1)を得る。

**(2)** 境界$|z| = R$上の零点（重複度込み）を$b_1, \dots, b_\ell$（$b_j = R e^{i\phi_j}$、空なら空積$1$）とおくと、商
$$
\widetilde{f}(z) := \frac{f(z)}{z^p \prod_{j=1}^\ell (1 - z/b_j)}
$$
は$D(0, R')$上正則に補完され、$\widetilde{f}(0) = \frac{f^{(p)}(0)}{p!} \ne 0$、境界零点なし、$D(0, R)$内の零点は$a_1, \dots, a_m$となる。(1)を$\widetilde{f}$へ適用する。境界零点の偏角$\theta \equiv \phi_j \pmod{2\pi}$を除いたすべての$\theta \in [0, 2\pi]$で
$$
\begin{aligned}
\log|f(R e^{i\theta})|
&= \log|\widetilde{f}(R e^{i\theta})| + p\log R \\
&\quad + \sum_{j=1}^\ell \log|1 - e^{i(\theta - \phi_j)}|
\end{aligned}
$$
が成り立つ。これらの偏角を除いた広義リーマン積分として両辺を積分すれば、境界零点の対数積分は<!--ref:stirling-jensen#lem-15-2|補題 {n}.2-->[補題 15.2](#lem-15-2)<!--/ref--> (3)より絶対収束して$0$となり、(2)を得る。

**(3)** $f(0) \ne 0$ゆえ$p = 0$であり、零点の孤立性から$0$の十分近くで$n_f(t) = 0$。$t \in (0, R)$で$n_f(t) = \sum_{k=1}^m \mathbf{1}_{[|a_k|, R]}(t)$（$m = 0$なら空和$0$、境界零点は端点$t = R$のみで積分に寄与しない）。ゆえに$m = 0$で両辺$0$、$m \ge 1$で
$$
\int_0^R \frac{n_f(t)}{t}\,dt
= \sum_{k=1}^m \int_{|a_k|}^R \frac{dt}{t}
= \sum_{k=1}^m \log\frac{R}{|a_k|}
$$
となり(2)から等式を得る。$n_f$は非負非減少で$|f(R e^{i\theta})| \le M_f(R)$ゆえ、
$$
\begin{aligned}
n_f(r)\log\frac{R}{r}
&= \int_r^R \frac{n_f(r)}{t}\,dt \\
&\le \int_0^R \frac{n_f(t)}{t}\,dt \\
&\le \log\frac{M_f(R)}{|f(0)|}.
\end{aligned}
$$
これで証明が終わる。$\blacksquare$

<a id="fig-15-01"></a>
::: figure fig-15-01 対話型図解 15.1：イェンセンの公式と零点密度・増大度の釣り合い
1. 半径$R$を広げるとき、内部零点の寄与$\sum \log(R/|a_k|)$と、円周上の対数平均から$\log|f(0)|$を引いた差$\frac{1}{2\pi}\int_0^{2\pi}\log|f(Re^{i\theta})|\,d\theta - \log|f(0)|$が一致する様子を確かめよう。
2. $R = 1.50$のように境界$|z| = R$上に零点が乗る半径では、<!--ref:stirling-jensen#thm-15-2|定理 {n}.2-->[定理 15.2](#thm-15-2)<!--/ref--> (1)の基本形の前提から外れるため数値積分表示が休止する一方、(2)の広義積分としては絶対収束して値が連続に保たれることを区別して確認しよう。
:::

<!--ref:stirling-jensen#thm-15-2|定理 {n}.2-->[定理 15.2](#thm-15-2)<!--/ref--> (3) の最後の不等式――とりわけ$R = 2r$とおいたときの
$$
n_f(r) \le \frac{1}{\log 2}\log\frac{M_f(2r)}{|f(0)|}
$$
は驚くほど強力である。$f(0) \ne 0$かつ$\alpha > 0$のとき、半径$2r$の円周上の最大値について$M_f(2r) \le C\exp(A r^\alpha)$（$r \ge 1$）が成り立つならば、半径$r$内の零点個数は$n_f(r) = O_{f, C, A}(r^\alpha)$に抑えられることが即座に従うからである（<!--ex:stirling-jensen#exr-15-4|問題 {n}.4-->[問題 15.4](../exercises/ex15.md#exr-15-4)<!--/ex--> (1)）。たとえば次章では、位数$1$以下の整関数に対するこの上界が零点逆数和の収束$\sum |a_k|^{-2} < \infty$と$1$次標準積$P(z)$の絶対収束を保証し、さらに<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->では実軸上で$\operatorname{Re}\zeta(\sigma + iT)$と一致する正則関数$g_T(z) = \frac{1}{2}\bigl(\zeta(z + iT) + \zeta(z - iT)\bigr)$に中心$2$の円板上でイェンセンの公式を当てはめて$\operatorname{Re}\zeta(\sigma + iT)$の零点個数を$O(\log T)$に封じ、リーマン＝フォン・マンゴルトの公式の剰余項$S(T) = O(\log T)$を導き出す。

ただし、ここで$1$つの問題がまだ残っている。イェンセンの公式で零点の個数$n_f(r)$を抑えて標準積$P(z)$を組めても、$f(z) = e^{g(z)}z^m P(z)$の前面に付く**零点を持たない因子$e^{g(z)}$**の正体はまだ決まらない。たとえば<!--ch:infinite-products-->[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->で見た通り$e^{z^2}$のような余計な因子を掛けても零点の位置は変わらないからである。増大度の上界だけから$g(z)$を高々$1$次の多項式$A + Bz$へ閉じ込めるにはどうすればよいか――それが次章の課題である。

::: tip ここを覚えておこう（後の章への伏線）：2つの定量的道具の合流先
<!--ref:stirling-jensen#thm-15-2|定理 {n}.2-->[定理 15.2](#thm-15-2)<!--/ref-->（イェンセンの公式）は、次章（<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->）で**アダマール分解定理**を証明する際の直接の土台となります。続く<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->では、$\xi(s)$の位数$1$自体はオイラー積分による$\Gamma$の初等的な上下評価・$\zeta$の評価・$\xi$の対称性を組み合わせて証明され、複素スターリング公式は正の実軸での増大の見通しを与える役割にとどまります（<!--ref:zeros#lem-17-1|補題 {n}.1-->[補題 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#lem-17-1)<!--/ref-->）。一方、<!--ref:stirling-jensen#thm-15-1|定理 {n}.1-->[定理 15.1](#thm-15-1)<!--/ref-->（複素スターリング公式）は<!--ref:zeros#thm-17-3|定理 {n}.3-->[定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->で$\vartheta_{\mathrm{RS}}(T) = \operatorname{Im}\bigl(\operatorname{Log}\Gamma(\frac{1}{4} + \frac{iT}{2})\bigr) - \frac{T}{2}\log\pi$を評価して$N(T)$の主部$\frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi}$を導くために用いられ（$\log\pi$の項は$\Gamma$単体の偏角からではなく$-\frac{T}{2}\log\pi$と合わせて現れます）、イェンセンの公式が誤差$S(T) = O(\log T)$を生み出します（$S(T)$の定量的評価の雛形は<!--ex:stirling-jensen#exr-15-4|問題 {n}.4-->[問題 15.4](../exercises/ex15.md#exr-15-4)<!--/ex-->）。
:::

---

<a id="sec-15-4"></a>
## §15.4 演習問題

---

<a id="col-15-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ド・モアブルとスターリング、そしてイェンセンの「対数と零点の平衡式」
#### 1. 階乗の近似をめぐるド・モアブルとスターリング（1730年）

大きな$n$に対して階乗$n!$や二項係数の中心項を見積もる問題は、18世紀前半の確率論と解析学の交点から発展した。1730年には**アブラハム・ド・モアブル**（Abraham de Moivre）の著書『Miscellanea Analytica』およびその補遺（*Supplementum*）と、スターリングの著書『Methodus Differentialis』が相次いで刊行されており、両者は書簡や研究成果の交流を通じて今日スターリングの公式と呼ばれる漸近表示の確立に深く関わった（両者の研究・交流および補遺の関係の歴史的経緯については[`[StirHist]`](../references/bibliography.md#bib-stirhist)を参照）。

その後、対数ガンマ関数の複素変数への漸近展開と剰余項の評価は、**トーマス・ヤン・スティルチェス**（Thomas Jan Stieltjes）の1889年論文（[`[Sti1889]`](../references/bibliography.md#bib-sti1889)）などを通じて精密に研究された。本章の<!--ref:stirling-jensen#thm-15-1|定理 {n}.1-->[定理 15.1](#thm-15-1)<!--/ref-->で採用した、星形領域$U_0$上の正則対数$\operatorname{Log}\Gamma(s)$・周期関数$\widetilde{B}_2(t)$によるオイラー＝マクローリン表示・ルジャンドルの倍数公式を組み合わせた証明は、古典的成果を踏まえた現代的な再構成（[`[Tit86]`](../references/bibliography.md#bib-tit86)、[`[Dav00]`](../references/bibliography.md#bib-dav00)等）である。

#### 2. イェンセンの1899年論文（全6ページ）と現代の再構成

イェンセンが今日「イェンセンの公式」と呼ばれる等式を発表したのは、*Acta Mathematica* 第22巻（1899年）pp. 359–364 の全6ページの論文（[`[Jen1899]`](../references/bibliography.md#bib-jen1899)）である。

年代順に注意しておくと、**ジャック・アダマール**（Jacques Hadamard）が整関数の無限積分解を確立した1893年論文（[`[Had1893]`](../references/bibliography.md#bib-had1893)）は、イェンセンの1899年論文より6年早い。したがってアダマール自身の原論文はイェンセンの公式に依拠していない。一方、現代の教科書や本書の<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->では、増大度から零点個数を簡潔に制御できるイェンセンの公式を先に準備してアダマール分解定理を組み立てるという、歴史的順序とは別の現代的な再構成をとっている。
:::
