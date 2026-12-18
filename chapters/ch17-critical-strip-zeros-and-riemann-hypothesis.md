# 第<!--chnum:zeros-->17<!--/chnum-->章 臨界帯の幾何学とリーマン予想——$\xi(s)$の零点展開と個数公式$N(T)$

<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->でアダマール分解定理を証明したことで、位数$1$以下の整関数を零点全体の無限積として組み立て、その対数微分を零点にわたる部分分数和へ展開できるようになった。これを<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->で導入したリーマンの整関数$\xi(s)$に組み合わせれば、閉帯$0 \le \operatorname{Re}(s) \le 1$へ閉じ込められた$\zeta(s)$の非自明零点が、$\xi(s)$の実軸上の増大を支えるために無限個存在すると分かる。では、方程式を直接解いて座標を書き下せないその無限個の零点を、高さ$T$までに何個あるか一つ残らず数えるにはどうすればよいだろうか。さらに、帯を囲む長方形の外周に沿う偏角の変化から内部の総数$N(T)$が分かったとして、それだけで零点の場所まで決められるだろうか。外周の偏角変化が返すのは長方形内の重複度込みの合計個数だけであり、臨界線$\operatorname{Re}(s) = \frac12$上の$2$個の単純零点と、臨界線上の$2$重零点、あるいは臨界線の左右に対称に外れた零点の組を見分けることはできない。

本章ではこの「零点の個数」と「零点の場所」を切り分け、第III部「ゼータの対称性と零点」を完結させる。まず<!--ref:zeros#sec-17-2|§{n}.2-->[§17.2](#sec-17-2)<!--/ref-->までで非自明零点の対称性と閉帯への閉じ込め、$\xi(s)$の積展開・対数微分展開と零点の無限性を確立するが、それだけでは素数の階段に戻るために各零点の波を足したときの収束や積分路の通し方はまだ分からないため、続く<!--ref:zeros#sec-17-3|§{n}.3-->[§17.3](#sec-17-3)<!--/ref-->〜<!--ref:zeros#sec-17-4|§{n}.4-->[§17.4](#sec-17-4)<!--/ref-->で長方形の境界に沿う偏角変化を分解して高さ$T$までの零点総数$N(T)$と単位高さあたりの個数上界を求める。そのうえで最後に、臨界線上の零点を実数値関数の実零点（とくに奇数位零点では符号変化）として捉える関数を導入し、すべての非自明零点が臨界線$\operatorname{Re}(s) = \frac12$上にあるというリーマン予想を厳密に定式化する。

---

<a id="sec-17-1"></a>
## §17.1 非自明零点の閉じ込めと4つ組対称性

::: prereq
### $\zeta(s)$の積分表示とオイラー積 | <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
$\operatorname{Re}(s) > 1$の無零点性と$\Omega_+$上の$\zeta(s) = \frac{s}{s - 1} - s I(s)$、ただし$I(s) := \int_1^\infty \{x\}x^{-s-1}\,dx$（実軸上は<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->と一致）。

### 有理型関数の位数と局所因数分解 | <!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
零点の孤立性、局所因数分解$f(z) = (z - a)^k h(z)$、コンパクト集合内の零点有限性。

### $\Gamma(s)$の極・無零点性・正値性 | <!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->
$\mathbb{C} \setminus \mathbb{Z}_{\le 0}$上の正則性・無零点性、および正の実軸上での$\Gamma(x) > 0$（<!--ref:gamma-function#thm-12-1|定理 {n}.1-->[定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->）。

### 自明な零点と対称形関数等式 | <!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->
$\zeta(0) = -\frac12$と自明な零点$\zeta(-2k) = 0$（<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->）、$\operatorname{Re}(s) < 0$の零点分類（<!--ref:functional-equation#thm-14-1|定理 {n}.1-->[定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->）、$\xi(0) = \xi(1) = \frac12$、$\xi(s) = \xi(1 - s)$、共役対称性。
:::

まず実軸上の数点で$\xi(s)$を手計算しよう。$s = 2$では$\zeta(2) = \frac{\pi^2}{6}$（<!--ref:infinite-products#cor-11-1|第{n}章 系 {n}.1-->[第11章 系 11.1](./ch11-infinite-products-and-sine.md#cor-11-1)<!--/ref--> (2)）と$\Gamma(1) = 1$より
$$
\begin{aligned}
\xi(2)
&= \frac12\cdot 2\cdot 1\cdot \pi^{-1}\Gamma(1)\zeta(2) \\
&= \pi^{-1}\cdot \frac{\pi^2}{6} \\
&= \frac\pi6 > 0.
\end{aligned}
$$
対称形関数等式より$\xi(-1) = \xi(2) = \frac\pi6 > 0$、自明な零点$s = -2$でも$\Gamma(s/2)$の極と相殺し、$\Gamma(\frac32) = \frac12\sqrt{\pi}$より
$$
\begin{aligned}
\xi(-2) &= \xi(3) \\
&= 3\pi^{-3/2}\Gamma\left(\frac32\right)\zeta(3) \\
&= \frac{3}{2\pi}\zeta(3) > 0
\end{aligned}
$$
が残る。端点も$\xi(0) = \xi(1) = \frac12 > 0$である。つまり$\xi(s)$は、$\zeta(s)$が持つ$s = 1$の極も、負の偶数$s = -2k$の自明な零点もきれいに掃除し去って、**純粋に「非自明零点」だけを記録する整関数**へと仕立て上げられている。区間$(0, 1)$の実点と複素零点の対称性をまとめよう。

<a id="thm-17-1"></a>
> **定理 17.1（非自明零点の閉じ込めと4つ組対称性）**
> 1. **$\xi(s)$の零点と非自明零点の一致**
>    任意の$s \in \mathbb{C}$に対し、$\xi(s) = 0$は$s$が$\zeta(s)$の**非自明零点**（nontrivial zero、すなわち$\zeta(s) = 0$かつ$s \notin \{-2k : k \in \mathbb{N}\}$）であることと同値である。さらにそのような零点$s$では重複度も一致する：
>
>    $$
>    \operatorname{ord}_s(\xi) = \operatorname{ord}_s(\zeta).
>    $$
>
> 2. **閉帯$0 \le \operatorname{Re}(s) \le 1$への閉じ込めと実軸上の正値性**
>    すべての$x \in \mathbb{R}$で$\xi(x) > 0$（とくに$x \in (0, 1)$で$\zeta(x) < 0$、$\xi(0) = \xi(1) = \frac12$）。よってすべての非自明零点$\rho = \beta + i\gamma$（$\beta, \gamma \in \mathbb{R}$）は
>
>    $$
>    0 \le \beta \le 1 \qquad \text{かつ} \qquad \gamma \ne 0
>    $$
>
>    を満たす。
> 3. **4つ組対称性と重複度の保存**
>    $\rho = \beta + i\gamma$が重複度$m \in \mathbb{N}$の非自明零点なら、$1 - \rho,\ \overline{\rho},\ 1 - \overline{\rho}$もすべて重複度$m$の非自明零点である：
>
>    $$
>    \begin{aligned}
>    \operatorname{ord}_\rho(\xi)
>    &= \operatorname{ord}_{1 - \rho}(\xi) \\
>    &= \operatorname{ord}_{\overline{\rho}}(\xi)
>    = \operatorname{ord}_{1 - \overline{\rho}}(\xi).
>    \end{aligned}
>    $$
>
>    $\gamma \ne 0$ゆえ、$\beta = \frac12$では共役な$2$点組$\{\frac12 \pm i\gamma\}$に退化し、$\beta \ne \frac12$では臨界線$\operatorname{Re}(s) = \frac12$と実軸に関し対称な長方形の相異なる$4$頂点をなす。

**証明.** **(1)** 特異点候補$E := \{1, 0, -2, -4, \dots\}$の上と外に分ける。
- **$s \in E$**
  $\xi(0) = \xi(1) = \frac12 \ne 0$であり、$s = 1$は$\zeta$の極、$s = 0$は$\zeta(0) = -\frac12 \ne 0$ゆえ非自明零点でない。$s = -2k$（$k \in \mathbb{N}$）は自明な零点であり、$x = 2k + 1 > 1$では$\frac12 x(x - 1) > 0$、$\pi^{-x/2} > 0$、$\Gamma(\frac x2) > 0$、$\zeta(x) > 1$がいずれも正ゆえ対称形関数等式から$\xi(-2k) = \xi(2k + 1) > 0$。
- **$s \notin E$**
  $F(s) := \frac12 s(s - 1)\pi^{-s/2}\Gamma(\frac s2)$は$s$の近傍で正則かつ非零（$\frac s2 \notin \mathbb{Z}_{\le 0}$より$\Gamma(\frac s2) \ne 0$）。ゆえに$\xi = F\zeta$と局所因数分解の一意性から$\xi(s) = 0 \iff \zeta(s) = 0$であり、零点では$\operatorname{ord}_s(\xi) = \operatorname{ord}_s(\zeta)$。

**(2)** $\sigma := \operatorname{Re}(s)$とする。$\sigma > 1$ではオイラー積より$\zeta(s) \ne 0$ゆえ(1)から$\xi(s) \ne 0$。$\sigma < 0$では$\operatorname{Re}(1 - s) > 1$ゆえ$\xi(s) = \xi(1 - s) \ne 0$。よってすべての非自明零点は$0 \le \beta \le 1$を満たす。

実数$x \in \mathbb{R}$における$\xi(x)$の符号を調べる。$x > 1$では$\frac12 x(x - 1) > 0$、$\pi^{-x/2} > 0$、$\Gamma(\frac x2) > 0$であり、さらに$\zeta(x) = \sum_{n=1}^\infty n^{-x} > 1$も正ゆえ積として$\xi(x) > 0$。$x = 1$では$\xi(1) = \frac12 > 0$である。$x \in (0, 1)$では積分表示
$$
\zeta(x) = \frac{x}{x - 1} - x\int_1^\infty \frac{\{t\}}{t^{x+1}}\,dt
$$
において、第$1$項$\frac{x}{x - 1}$は負である。第$2$項の被積分関数は全区間で非負かつ$(1, 2)$上で$\{t\} = t - 1 > 0$ゆえ、実積分の非負性から
$$
\int_1^\infty \frac{\{t\}}{t^{x+1}}\,dt \ge \int_1^2 \frac{t - 1}{t^{x+1}}\,dt > 0
$$
となり、$x > 0$と合わせて$\zeta(x) < 0$を得る。また$\frac12 x(x - 1) < 0$であり、$\pi^{-x/2} > 0$かつ$\Gamma(\frac x2) > 0$だから積として$\xi(x) > 0$。$x \le 0$は$1 - x \ge 1$より$\xi(x) = \xi(1 - x) > 0$。よって全実数で$\xi(x) > 0$であり$\gamma \ne 0$。

**(3)** $\xi(1 - s) = \xi(s)$を$k$回微分すれば$\xi^{(k)}(1 - s) = (-1)^k \xi^{(k)}(s)$。また$\xi(\overline{s}) = \overline{\xi(s)}$に対し、複素微分の定義で増分を共役$\overline{h}$に取り直せば$\xi'(\overline{s}) = \lim_{h \to 0}\overline{(\xi(s + \overline{h}) - \xi(s))/\overline{h}} = \overline{\xi'(s)}$となり、帰納法で$\xi^{(k)}(\overline{s}) = \overline{\xi^{(k)}(s)}$を得る。テイラー展開による位数の特徴づけ（$k < m$で消え$k = m$で非零）から$\operatorname{ord}_{1 - \rho}(\xi) = \operatorname{ord}_{\overline{\rho}}(\xi) = \operatorname{ord}_\rho(\xi)$、合成して$\operatorname{ord}_{1 - \overline{\rho}}(\xi) = \operatorname{ord}_\rho(\xi)$も得る。

座標は
$$
\begin{aligned}
1 - \rho &= (1 - \beta) - i\gamma, \\
\overline{\rho} &= \beta - i\gamma, \\
1 - \overline{\rho} &= (1 - \beta) + i\gamma.
\end{aligned}
$$
$\gamma \ne 0$ゆえ虚部の符号差から$\rho \ne \overline{\rho},\ \rho \ne 1 - \rho$。残る一致条件は$\rho = 1 - \overline{\rho} \iff \beta = \frac12$のみゆえ、$\beta = \frac12$で$2$点組、$\beta \ne \frac12$で相異なる$4$頂点となる。$\blacksquare$

本書では開帯$0 < \sigma < 1$を臨界帯と呼び、閉帯$0 \le \sigma \le 1$と区別する。実は境界上にも零点はない（$s = 1$は極で、すべての$t \in \mathbb{R} \setminus \{0\}$に対し$\zeta(1 + it) \ne 0$。<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->で証明）。現時点では未証明ゆえ、本章は閉帯のまま完結させる<!--mn:mn-17-1-->。

::: margin mn-17-1 | 閉帯で閉じる意義 | 閉帯のまま完結させる
<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (1)では<!--ref:pnt#lem-30-1|補題 {n}.1-->[補題 30.1](./ch30-pnt-and-classical-wall.md#lem-30-1)<!--/ref--> (2)第$2$式の積の下界と$s = 1$の極から$\zeta(1 + it) \ne 0$（$t \ne 0$）を先に示し、本章の対称性$\rho \mapsto 1 - \rho$で$\beta = 0$も除外します（なお<!--ex:weil-explicit-formula#exr-25-3|第{n}章 問題 {n}.3-->[第25章 問題 25.3](../exercises/ex25.md#exr-25-3)<!--/ex-->の解答末でも、積の対数微分から$0 \le 3 - 4m - m_2$の矛盾を導く別証を扱います）。次節の<!--ref:zeros#thm-17-2|定理 {n}.2-->[定理 17.2](#thm-17-2)<!--/ref--> (3)の部分分数展開は<!--ref:pnt#thm-30-1|定理 {n}.1-->[定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (2)で定量的な無零点幅を示す際に使いますが、本章の積表示・部分分数展開や零点個数公式は未証明の$0 < \beta < 1$を先取りせずとも、閉帯$0 \le \beta \le 1$（$\gamma \ne 0$）だけでそのまま完結します。
:::

<a id="fig-17-01"></a>
::: figure fig-17-01 対話型図解 17.1：非自明零点の4つ組対称性と臨界線への退化
1. 閉帯$0 \le \sigma \le 1$内で仮想零点$\rho = \beta + i\gamma$（$\gamma > 0$）を動かし、$\beta \ne \frac12$では$4$点$\{\rho, 1 - \rho, \overline{\rho}, 1 - \overline{\rho}\}$が実軸と臨界線$\sigma = \frac12$に対称な長方形の$4$頂点をなすことを確かめよう。
2. $\beta = \frac12$へ重ねると共役な$2$点組へ退化する様子と、$\gamma = 0$に非自明零点が現れない理由を<!--ref:zeros#thm-17-1|定理 {n}.1-->[定理 17.1](#thm-17-1)<!--/ref-->と照らし合わせて確認しよう。
:::

---

<a id="sec-17-2"></a>
## §17.2 $\xi(s)$のアダマール積と$\zeta'(s)/\zeta(s)$の部分分数展開

::: prereq
### $\gamma_{\mathrm{E}}$と$\zeta(s)$の積分表示 | <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
$\gamma_{\mathrm{E}} = 1 - I(1)$（<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->）と$\operatorname{Re}(s) > 0$上正則な$g(s) = s - s(s - 1)I(s)$（$s \ne 1$で$(s - 1)\zeta(s)$、$s = 1$で正則延長値$1$）。

### $\Gamma(s)$の積分・対数微分・倍数公式 | <!--ref:gamma-function#thm-12-3|第{n}章 定理 {n}.3-->[第12章 定理 12.3](./ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref-->
オイラー積分（<!--ref:gamma-function#lem-12-1|補題 {n}.1-->[補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->）、$\Gamma'/\Gamma$の展開と$\Gamma'(1) = -\gamma_{\mathrm{E}}$（<!--ref:gamma-function#thm-12-2|定理 {n}.2-->[定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）、倍数公式。

### 位数とアダマール分解定理 | <!--ref:hadamard-product#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-borel-caratheodory-and-hadamard-product.md#thm-16-1)<!--/ref-->
整関数の位数$\kappa(f)$、収束指数と標準積（<!--ref:hadamard-product#lem-16-2|補題 {n}.2-->[補題 16.2](./ch16-borel-caratheodory-and-hadamard-product.md#lem-16-2)<!--/ref-->）、位数$1$以下の分解と対数微分。

### 非自明零点の一致 | <!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](#thm-17-1)<!--/ref-->
$\xi(s)$の零点集合$Z_\xi$と非自明零点集合の一致。
:::

なぜ私たちは<!--ch:stirling-jensen..hadamard-product-->[第15章](./ch15-stirling-formula-and-jensen.md)〜[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->であれほど苦労してアダマール分解定理を築いたのだろうか。答えは$\xi(s)$の増大度にある。正の偶数$s = 2n$（$n \ge 2$）で値を計算すると
$$
\xi(2n) = n(2n - 1)\pi^{-n}(n - 1)!\,\zeta(2n)
$$
であり、階乗$(n - 1)!$を含むため、スターリングの公式を直観の目安にすると$\log\xi(2n) = n\log n + O(n)$の速さで増大する。もっとも正の偶数上の増大だけから言えるのは位数が$1$以上だという下界の見通しにすぎない。位数ちょうど$\kappa(\xi) = 1$を確定するには、複素平面の全方向からの上界と正の実軸上の下界の両方が必要であり、直後の<!--ref:zeros#lem-17-1|補題 {n}.1-->[補題 17.1](#lem-17-1)<!--/ref-->ではスターリングの公式に頼らず、$\Gamma$のオイラー積分・$\zeta$の積分表示・対称性$\xi(s) = \xi(1 - s)$によって初等的にその両側を示す。こうして$\xi(s)$は**位数$\kappa(\xi) = 1$の整関数**と確定し、ちょうど前章のアダマール分解定理が適用できる臨界の位数に収まる。

しかも、$\kappa(\xi) = 1$と正の実軸上の増大下界$\log\xi(x) \gg x\log x$（$x \to +\infty$）を組み合わせると<!--mn:mn-17-2-->、**非自明零点が有限個（あるいは$0$個）しか存在しない可能性を直ちに排除できる**。なぜなら、もし零点が有限個しかなければ、位数$1$以下のアダマール分解定理より$\xi(s)$は多項式と定数と$e^{Cs}$の積の形に限られ、正の実軸上で$\log\xi(x) \le O(x)$（高々$1$次式の増大）しか許されないからだ。正の実軸上で$\log\Gamma(x/2)$（ひいては$\log\xi(x)$）が$x\log x$のオーダーで増大する勢いを支えるために、閉帯$0 \le \operatorname{Re}(s) \le 1$には**無限個の非自明零点**が並ばざるを得ないのである（開帯$0 < \operatorname{Re}(s) < 1$への絞り込みは<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->で示す）。

::: margin mn-17-2 | 位数1と実軸上の増大下界を組み合わせる理由 | $\kappa(\xi) = 1$と正の実軸上の増大下界
位数$\kappa(f) = 1$だけでは零点の存在は従いません。たとえば$e^s$も位数$1$ですが零点を$1$つも持ちません。また$\log\xi(x)$が$x\log x$程度で増大すること自体は、任意の$\varepsilon > 0$で$r\log r = o(r^{1 + \varepsilon})$となるため位数$1$と完全に両立します。零点が有限個（$0$個含む）なら位数$1$以下のアダマール分解定理から$\xi(s)$は多項式$\times$定数$\times e^{Cs}$の形に限られ、正の実軸上で$\log\xi(x) \le O(x)$に縛られるため、下界$\log\xi(x) \gg x\log x$と矛盾して零点の無限性が導かれるのが要点です。
:::

まず複素全体の上界と正の実軸の下界の両方を示そう。

<a id="lem-17-1"></a>
> **補題 17.1（$\xi(s)$の増大度評価と位数$\kappa(\xi) = 1$）**
> 1. **右半平面と複素全体の上界**
>    $\operatorname{Re}(s) \ge \frac12$かつ$|s| \ge 2$で$|\xi(s)| \le 6\exp(2|s|\log|s|)$。さらに絶対定数$C_0 > 0$が存在し、すべての$r \ge 2$で$M_\xi(r) \le C_0\exp(6r\log r)$。
> 2. **正の実軸上の下界**
>    すべての実数$x \ge 4$に対し
>
>    $$
>    \begin{aligned}
>    \xi(x)
>    > \exp\biggl(&\left(\frac x2 - 1\right)\log\frac x2 \\
>    &- \frac{1 + \log\pi}{2}x - 1\biggr).
>    \end{aligned}
>    $$
>
> 3. **位数の決定**
>    $\kappa(\xi) = 1$。

**証明.** **(1)** $\sigma := \operatorname{Re}(s) \ge \frac12$、$r := |s| \ge 2$とおき、さらに$u := \frac\sigma2$、$m := \lfloor r/2\rfloor \in \mathbb{N}$とおく。$g(s) := s - s(s - 1)I(s)$は$\operatorname{Re}(s) > 0$上正則で$s \ne 1$では$(s - 1)\zeta(s)$に一致し、$s = 1$でも正則延長値$g(1) = 1$をとる。よって$\operatorname{Re}(s) > 0$全域で$\xi(s) = \frac12 s\pi^{-s/2}\Gamma(\frac s2)g(s)$である。
- **$g(s)$の上界**
  $\sigma \ge \frac12$より$|I(s)| \le \int_1^\infty t^{-3/2}\,dt = 2$、$r \ge 2$で$|s - 1| \le r + 1 \le \frac32 r$ゆえ
  $$
  \begin{aligned}
  |g(s)|
  &\le r + 2r|s - 1| \\
  &\le r + 3r^2 \\
  &\le 4r^2.
  \end{aligned}
  $$
- **$\Gamma(s/2)$の上界**
  $\frac14 \le u \le \frac r2$かつ$\frac r2 < m + 1$ゆえ、$0 < t \le 1$で$t^{u-1} \le t^{-3/4}$、$t \ge 1$で$t^{u-1} \le t^m$。また$1 \le m \le \frac r2$より$m < r$ゆえ$m! \le m^m \le r^m$であり、$r \ge 2$と合わせて$r^m \le r^{r/2}$および$4 \le 2r^{r/2}$を得る。ゆえにオイラー積分から
  $$
  \begin{aligned}
  \left|\Gamma\left(\frac s2\right)\right|
  &\le \Gamma(u) \\
  &\le \int_0^1 t^{-3/4}\,dt + \int_1^\infty e^{-t} t^m\,dt \\
  &\le 4 + m! \\
  &\le 4 + r^{r/2} \\
  &\le 3r^{r/2}.
  \end{aligned}
  $$
- **合算と左半分の反射**
  $|\pi^{-s/2}| = \pi^{-\sigma/2} < 1$と$r \ge 2$での$3 \le \frac32 r$より
  $$
  \begin{aligned}
  |\xi(s)| &\le \frac r2\cdot 1\cdot 3r^{r/2}\cdot 4r^2 \\
  &= 6\exp\left(\frac r2\log r + 3\log r\right) \\
  &\le 6\exp(2r\log r).
  \end{aligned}
  $$
  $|s| = r \ge 2$かつ$\sigma < \frac12$では$w := 1 - s$とおくと$\operatorname{Re}(w) > \frac12$、$|w| \le r + 1$、$|\xi(s)| = |\xi(w)|$。$|w| < 2$なら$r < 3$ゆえ$M_3 := \max_{|z| \le 3}|\xi(z)|$で抑えられ、$|w| \ge 2$なら$r + 1 \le \frac32 r \le r^2$（$\log(r + 1) \le 2\log r$）より
  $$
  \begin{aligned}
  |\xi(s)| &\le 6\exp\bigl(2(r + 1)\log(r + 1)\bigr) \\
  &\le 6\exp(6r\log r).
  \end{aligned}
  $$
  $C_0 := \max(6, M_3)$で全平面の$M_\xi(r) \le C_0\exp(6r\log r)$を得る。

**(2)** $x \ge 4$では$\frac x2 - 1 \ge 1$ゆえ$t^{x/2 - 1}$は増加で、$[\frac x2, \frac x2 + 1]$上$e^{-t} \ge e^{-x/2 - 1}$かつ$t^{x/2 - 1} \ge (\frac x2)^{x/2 - 1}$。よって
$$
\begin{aligned}
\Gamma\left(\frac x2\right)
&\ge \int_{x/2}^{x/2 + 1} e^{-t} t^{x/2 - 1}\,dt \\
&\ge e^{-x/2 - 1}\left(\frac x2\right)^{x/2 - 1}.
\end{aligned}
$$
$\frac12 x(x - 1) \ge 6 > 1$および$\zeta(x) > 1$より$\xi(x) > \pi^{-x/2}\Gamma(\frac x2)$である。上の下界を代入して対数をとると、
$$
\begin{aligned}
\log\xi(x)
&> \left(\frac x2 - 1\right)\log\frac x2 \\
&\quad - \frac x2\log\pi - \frac x2 - 1 \\
&= \left(\frac x2 - 1\right)\log\frac x2 \\
&\quad - \frac{1 + \log\pi}{2}x - 1
\end{aligned}
$$
となり、指数をとれば(2)を得る。

**(3)** 任意の$\varepsilon > 0$に対し、基本不等式$\log u \le u$（$u > 0$）を$u = r^{\varepsilon/2}$へ適用すると$\frac\varepsilon2\log r \le r^{\varepsilon/2}$、すなわち$\log r \le \frac2\varepsilon r^{\varepsilon/2}$を得る。ゆえに十分大きい$r$で$6r\log r \le \frac{12}{\varepsilon}r^{1 + \varepsilon/2} \le r^{1 + \varepsilon}$となり、残る有界区間を定数$C_\varepsilon$に吸収して$\kappa(\xi) \le 1$。逆に$\alpha \in [0, 1)$では(2)より$x \to +\infty$で$\log M_\xi(x) - x^\alpha \ge \log\xi(x) - x^\alpha \to +\infty$ゆえ$\kappa(\xi) \ge 1$。よって$\kappa(\xi) = 1$。$\blacksquare$

いまアダマール分解定理を適用し、零点の無限性、定数$A, B$、および$\frac{\zeta'(s)}{\zeta(s)}$の$2$通りの展開を導く。この展開では、各項を必ず組にした零点和$\sum_\rho\bigl(\frac{1}{s - \rho} + \frac{1}{\rho}\bigr)$が$\frac{\zeta'(s)}{\zeta(s)}$の部分分数展開の一部として現れ、符号を反転した$-\frac{\zeta'(s)}{\zeta(s)}$をとることで、<!--ref:zeta-wall#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](./ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref--> (2)で実軸$s > 1$上に示し<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)で複素半平面$\operatorname{Re}(s) > 1$へ延ばした素数冪和$\sum_{n=1}^\infty \Lambda(n)n^{-s}$と直接つながる。

<a id="thm-17-2"></a>
> **定理 17.2（非自明零点の無限性・$\xi(s)$のアダマール積・$\zeta'/\zeta$の部分分数展開）**
> 零点集合$Z_\xi$の元を重複度だけ並べて絶対値の非減少順に$\rho_1, \rho_2, \dots$と記す（(1)で無限性を示すまでは空列または有限列も許し、以下の$\sum_\rho, \prod_\rho$はこの重複度込みの列にわたる）。
>
> 1. **非自明零点の無限性と収束指数**
>    $\zeta(s)$は無限個の非自明零点を持つ。さらに任意の$\tau > 1$に対し$\sum_\rho |\rho|^{-\tau} < \infty$。
> 2. **$\xi(s)$のアダマール積表示**
>    $A := -\log 2$、$B := -\frac{\gamma_{\mathrm{E}}}{2} - 1 + \frac12\log(4\pi)$に対し、すべての$s \in \mathbb{C}$で
>
>    $$
>    \xi(s) = e^{A + Bs}\prod_\rho \left(1 - \frac s\rho\right)e^{s/\rho}
>    $$
>
>    （$\mathbb{C}$上広義一様かつ各コンパクト集合上で正規収束）。
> 3. **対数微分$\xi'/\xi$と$\zeta'/\zeta$の部分分数展開**
>    $\mathbb{C} \setminus Z_\xi$上で
>
>    $$
>    \frac{\xi'(s)}{\xi(s)} = B + \sum_\rho \left(\frac{1}{s - \rho} + \frac{1}{\rho}\right).
>    $$
>
>    さらに$\Omega_\zeta := \mathbb{C} \setminus (\{1\} \cup \{-2n : n \in \mathbb{N}\} \cup Z_\xi)$上で
>
>    $$
>    \begin{aligned}
>    \frac{\zeta'(s)}{\zeta(s)}
>    &= B - \frac{1}{s - 1} + \frac12\log\pi \\
>    &\quad - \frac12\frac{\Gamma'(\frac s2 + 1)}{\Gamma(\frac s2 + 1)}
>    + \sum_\rho \left(\frac{1}{s - \rho} + \frac{1}{\rho}\right)
>    \end{aligned}
>    $$
>
>    および
>
>    $$
>    \begin{aligned}
>    \frac{\zeta'(s)}{\zeta(s)}
>    &= \log(2\pi) - 1 - \frac{1}{s - 1} \\
>    &\quad + \sum_{n=1}^\infty \left(\frac{1}{s + 2n} - \frac{1}{2n}\right) \\
>    &\quad + \sum_\rho \left(\frac{1}{s - \rho} + \frac{1}{\rho}\right)
>    \end{aligned}
>    $$
>
>    が成り立つ（いずれも括弧を単位として定義域上で広義一様かつ各コンパクト集合上で絶対収束し、和の順序に依らない）。

**証明.** **ステップ1（アダマール積と無限性）.** <!--ref:zeros#lem-17-1|補題 {n}.1-->[補題 17.1](#lem-17-1)<!--/ref-->より$\kappa(\xi) = 1$、かつ$\xi(0) = \frac12 \ne 0$ゆえ$\operatorname{ord}_0(\xi) = 0$。アダマール分解定理（<!--ref:hadamard-product#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-borel-caratheodory-and-hadamard-product.md#thm-16-1)<!--/ref-->）と収束指数・標準積の評価（<!--ref:hadamard-product#lem-16-2|第{n}章 補題 {n}.2-->[第16章 補題 16.2](./ch16-borel-caratheodory-and-hadamard-product.md#lem-16-2)<!--/ref--> (2)(3)）より、任意の$\tau > 1$で$\sum_\rho |\rho|^{-\tau} < \infty$、また$A = -\log 2,\ B = \xi'(0)/\xi(0)$として積表示が$\mathbb{C}$上広義一様収束し、同補題(3)の通り各コンパクト集合$K$上で$\sum_\rho \sup_K |E_1(s/\rho) - 1| < \infty$（正規収束）となる。

仮に零点が有限個（$0$個含む）$\rho_1, \dots, \rho_m$だけなら、$B_* := B + \sum_{k=1}^m \rho_k^{-1}$として$\xi(s) = \frac12 e^{B_* s}\prod_{k=1}^m (1 - s/\rho_k)$と書ける。実数$x \ge 1$では各因子が$|1 - x/\rho_k| \le (1 + 1/|\rho_k|)x$を満たすから、$C := \frac12\prod_{k=1}^m (1 + 1/|\rho_k|) > 0$とおくと$\xi(x) \le C x^m \exp(|B_*|x)$、従って
$$
\log\xi(x) \le \log C + m\log x + |B_*|x
$$
を得る。しかし先の正の実軸の下界からは$x \to +\infty$で$\frac{\log\xi(x)}{x} \to +\infty$となるため矛盾する。ゆえに零点は無限個あり(1)を得る。

**ステップ2（定数$B$の計算）.** $\xi(1 - s) = \xi(s)$を微分し$s = 0$で$\xi'(0) = -\xi'(1)$、$\xi(0) = \xi(1) = \frac12$ゆえ$B = -\xi'(1)/\xi(1)$。正則関数$g(s) = s - s(s - 1)I(s)$は$g(1) = 1,\ g'(1) = 1 - I(1) = \gamma_{\mathrm{E}}$。倍数公式$\Gamma(w)\Gamma(w + \frac12) = 2^{1 - 2w}\sqrt{\pi}\,\Gamma(2w)$の対数微分
$$
\begin{aligned}
(\Gamma'/\Gamma)(w) &+ (\Gamma'/\Gamma)\left(w + \frac12\right) \\
&= -2\log 2 + 2(\Gamma'/\Gamma)(2w)
\end{aligned}
$$
へ$w = \frac12$を代入し$(\Gamma'/\Gamma)(1) = -\gamma_{\mathrm{E}}$を使うと$(\Gamma'/\Gamma)(\frac12) = -2\log 2 - \gamma_{\mathrm{E}}$。$\xi(s) = \frac12 s\pi^{-s/2}\Gamma(\frac s2)g(s)$を$s = 1$で対数微分すると、
$$
\begin{aligned}
\frac{\xi'(1)}{\xi(1)}
&= 1 - \frac12\log\pi + \frac12(\Gamma'/\Gamma)\left(\frac12\right) + \frac{g'(1)}{g(1)} \\
&= 1 - \frac12\log\pi - \log 2 - \frac{\gamma_{\mathrm{E}}}{2} + \gamma_{\mathrm{E}} \\
&= 1 + \frac{\gamma_{\mathrm{E}}}{2} - \frac12\log(4\pi).
\end{aligned}
$$
符号を反転して$B = -\frac{\gamma_{\mathrm{E}}}{2} - 1 + \frac12\log(4\pi)$となり(2)を得る。

**ステップ3（対数微分と部分分数展開）.** アダマール分解定理より$\mathbb{C} \setminus Z_\xi$上で$\xi'/\xi$の展開が括弧を単位に広義一様かつ各コンパクト集合$K$上で絶対収束する（$M := \max_K |s|$に対し$|\rho| \ge 2M$で$|s - \rho| \ge \frac12|\rho|$ゆえ$\left|\frac{1}{s - \rho} + \frac{1}{\rho}\right| = \frac{|s|}{|\rho|\,|s - \rho|} \le \frac{2M}{|\rho|^2}$、$\sum_\rho |\rho|^{-2} < \infty$から順序に依らず絶対収束<!--mn:mn-17-3-->）。

::: margin mn-17-3 | 括弧を単位とする理由 | 順序に依らず絶対収束
次節<!--ref:zeros#sec-17-3|§{n}.3-->[§17.3](#sec-17-3)<!--/ref-->で$N(T)$の偏角表示を導き、その次の<!--ref:zeros#thm-17-3|§{n}.4 定理 {n}.3-->[§17.4 定理 17.3](#thm-17-3)<!--/ref-->の零点個数公式から$\sum_\rho |\rho|^{-1} = +\infty$が従うため（<!--ex:zeros#exr-17-2|問題 {n}.2-->[問題 17.2](../exercises/ex17.md#exr-17-2)<!--/ex-->）、$\frac{1}{s - \rho}$と$\frac{1}{\rho}$の二つに分けると絶対収束しません。条件付きで和をとるには順序を指定して別に証明する必要があります。括弧を単位として初めて$O(|\rho|^{-2})$の減衰が生まれます。
:::

$s \in \Omega_\zeta \setminus \{0\}$で$\xi(s)$を対数微分すると、
$$
\begin{aligned}
\frac{\xi'(s)}{\xi(s)}
&= \frac1s + \frac{1}{s - 1} - \frac12\log\pi \\
&\quad + \frac12(\Gamma'/\Gamma)\left(\frac s2\right) + \frac{\zeta'(s)}{\zeta(s)}.
\end{aligned}
$$
漸化式$\Gamma(w + 1) = w\Gamma(w)$より$s \notin 2\mathbb{Z}_{\le 0}$で$\frac12(\Gamma'/\Gamma)(\frac s2) + \frac1s = \frac12(\Gamma'/\Gamma)(\frac s2 + 1)$ゆえ、
$$
\begin{aligned}
\frac{\zeta'(s)}{\zeta(s)}
&= B - \frac{1}{s - 1} + \frac12\log\pi \\
&\quad - \frac12(\Gamma'/\Gamma)\left(\frac s2 + 1\right) \\
&\quad + \sum_\rho \left(\frac{1}{s - \rho} + \frac{1}{\rho}\right).
\end{aligned}
$$
両辺とも$s = 0$で正則ゆえ連続性から$s = 0$にも延び、$\Omega_\zeta$全域で第$1$式が成り立つ。さらに$\Gamma'/\Gamma$の展開を$w = \frac s2$へ適用すると、$s \notin 2\mathbb{Z}_{\le 0}$で
$$
\begin{aligned}
-\frac12(\Gamma'/\Gamma)\left(\frac s2 + 1\right)
&= -\frac12(\Gamma'/\Gamma)\left(\frac s2\right) - \frac1s \\
&= \frac{\gamma_{\mathrm{E}}}{2} + \sum_{n=1}^\infty \left(\frac{1}{s + 2n} - \frac{1}{2n}\right).
\end{aligned}
$$
右辺は$\mathbb{C} \setminus \{-2n : n \in \mathbb{N}\}$上で広義一様かつ各コンパクト集合上で絶対収束するから、連続性で$s = 0$を含め同領域全域へ延びる。定数項は$B + \frac12\log\pi + \frac{\gamma_{\mathrm{E}}}{2} = -1 + \frac12\log(4\pi^2) = \log(2\pi) - 1$となり、$\Omega_\zeta$上で第$2$式を得る。$\blacksquare$

第$2$式に$s = 0$を代入すると、$2$つの無限和はいずれも各項が$0$となって消え、$-1 - (-1) = 0$と相殺して$\frac{\zeta'(0)}{\zeta(0)} = \log(2\pi)$が復元される（<!--ex:functional-equation#exr-14-2|第{n}章 問題 {n}.2-->[第14章 問題 14.2](../exercises/ex14.md#exr-14-2)<!--/ex-->の検算）。各極の留数は$s = 1$で$-1$、$s = -2n$で$+1$、各非自明零点$\rho$で$+\operatorname{ord}_\rho(\zeta)$である。

この留数配置を見れば、素数を数える将来の構図が一目で浮かぶ。正の実数$x > 1$に対して$F_x(s) := -\frac{\zeta'(s)}{\zeta(s)}\frac{x^s}{s}$を考えると、極$s = 1$における留数は$+x$となり、重複度$m_\rho := \operatorname{ord}_\rho(\xi)$を持つ各非自明零点$\rho = \beta + i\gamma$における留数は$-m_\rho\frac{x^\rho}{\rho}$となる。しかし、これだけで直ちに「$\psi(x) \approx x - \sum_\rho x^\rho/\rho$」と結論するわけにはいかない。<!--ref:zeros#thm-17-2|定理 {n}.2-->[定理 17.2](#thm-17-2)<!--/ref--> (1)が保証するのは$\tau > 1$に対する$\sum_\rho |\rho|^{-\tau} < \infty$までであり、現時点では重複度込みの項$\frac{x^\rho}{\rho}$の無限和が収束するかさえ未証明だからである。この和の収束性を調べ、積分路を移す際の横辺の位置を決めるには、まず零点が高さに沿ってどれだけの密度で並ぶかを知る必要がある。実際、後続の節で示す零点個数の評価を根拠として、任意の$x > 1$で$\sum_\rho |x^\rho/\rho| = +\infty$と絶対収束しないため零点の隙間を通る横辺評価と$|\gamma| \le T$の対称打ち切りが要ることを、後の<!--ref:perron-distributions#thm-26-3|第{n}章 定理 {n}.3-->[第26章 定理 26.3](./ch26-perron-formula-and-horizontal-contours.md#thm-26-3)<!--/ref-->・<!--ref:explicit-formula#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref-->で証明する。そこで<!--ref:zeros#sec-17-3|§{n}.3-->[§17.3](#sec-17-3)<!--/ref-->〜<!--ref:zeros#sec-17-4|§{n}.4-->[§17.4](#sec-17-4)<!--/ref-->では、高さ$T$までの零点総数$N(T)$と単位高さ区間あたりの局所密度を精密に数える。

::: tip ここを覚えておこう（後の章への伏線）：$-\zeta'/\zeta$の展開が明示公式と素数定理の要になる
<!--ref:zeros#thm-17-2|定理 {n}.2-->[定理 17.2](#thm-17-2)<!--/ref-->の$-\frac{\zeta'(s)}{\zeta(s)} = \frac{1}{s - 1} - \sum_\rho(\frac{1}{s - \rho} + \frac{1}{\rho}) + \cdots$は、<!--ref:zeta-wall#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](./ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref--> (2)で実軸上に導き<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)で複素半平面$\operatorname{Re}(s) > 1$へ延ばした素数冪和$\sum_{n=1}^\infty \Lambda(n)n^{-s}$と表裏一体です。第IV部の<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->では滑らかな窓関数に対応する急減少な重みを掛けて積分路を左へ移し、**平滑化明示公式**を導きます。さらに第V部の<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->では鋭い打ち切りの重み$x^s/s$を用いて、$s = 1$から主項$x$、各$\rho$から振動項$-x^\rho/\rho$を取り出す**フォン・マンゴルトの明示公式**へ到達します。<!--ch:pnt..zero-free-classical-wall-->[第30章](./ch30-pnt-and-classical-wall.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->では実部評価から$\zeta(1 + it) \ne 0$（$t \in \mathbb{R} \setminus \{0\}$）と素数定理へ至ります。
:::

---

<a id="sec-17-3"></a>
## §17.3 リーマン＝ジーゲル角$\vartheta_{\mathrm{RS}}(T)$と零点計数$N(T)$の偏角表示

::: prereq
### 一致の定理とオイラー積 | <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
一致の定理（<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）、$\operatorname{Re}(s) > 1$の無零点性および$\zeta(2) > 0$。

### 偏角の持ち上げと長方形の巻き数 | <!--ref:residues#prop-9-2|第{n}章 命題 {n}.2-->[第9章 命題 9.2](./ch09-laurent-series-and-residues.md#prop-9-2)<!--/ref-->
連続偏角の持ち上げ（<!--ref:residues#lem-9-1|補題 {n}.1-->[補題 9.1](./ch09-laurent-series-and-residues.md#lem-9-1)<!--/ref-->）と正向き長方形の巻き数。

### 零点の孤立性と偏角の原理 | <!--ref:argument-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->
コンパクト集合内の零点有限性（<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）と偏角変化による零点計数。

### 正則対数ガンマ関数 | <!--ref:stirling-jensen#def-15-1|第{n}章 定義 {n}.1-->[第15章 定義 15.1](./ch15-stirling-formula-and-jensen.md#def-15-1)<!--/ref-->
領域$U_0 := \mathbb{C} \setminus (-\infty, 0]$上の正則対数$L = \operatorname{Log}\Gamma$。

### 閉帯への閉じ込めと実軸上の正値性 | <!--ref:zeros#thm-17-1|§{n}.1 定理 {n}.1-->[§17.1 定理 17.1](#thm-17-1)<!--/ref-->
非自明零点の$0 \le \beta \le 1$、鏡像対称性$\xi(1 - \overline{s}) = \overline{\xi(s)}$（<!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->）、および全実数$x$での$\xi(x) > 0$。
:::

非自明零点が無限個存在することは分かったが、高さ$T$までの帯$0 \le \sigma \le 1,\ 0 < t \le T$には具体的に何個の零点が並んでいるのだろうか。1859年の原論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）でリーマンは、その個数がおよそ$\frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi}$になることをわずか数行で予言した。なぜ$\log T$という対数因子が付いて、個々の間隔が単調に縮むわけではないものの、平均の零点間隔は高さが上がるほど少しずつ詰まっていくのだろうか。

その仕組みは、<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->の**偏角の原理**を長方形$[-1, 2] \times [0, T]$に当てはめることで驚くほど明快に見えてくる。上辺$\operatorname{Im}(s) = T$が零点を通らないとき、長方形を反時計回りに1周する間の$\xi(s)$の偏角増分を$2\pi$で割れば内部の零点総数$N(T)$が返る。さらに$\xi(s)$の左右鏡像対称性を使うと、右半分$\mathcal{L}_T\colon 2 \to 2 + iT \to \frac12 + iT$の上での偏角変化だけを測ればよい。

ここで$\xi(s) = \frac12 s(s - 1)\cdot \pi^{-s/2}\Gamma\bigl(\frac s2\bigr)\cdot \zeta(s)$を$3$つの因子の積として眺めてみよう：
1. **$s(s - 1)$の偏角変化**
   折れ線路$\mathcal{L}_T$の始点$s = 2$で$s$と$s - 1$はいずれも正の実数（偏角$0$）であり、終点$s = \frac12 + iT$では$s = \frac12 + iT$と$s - 1 = -\frac12 + iT$の偏角がそれぞれ$\arctan(2T)$と$\pi - \arctan(2T)$になる。したがってどんなに$T$が大きくなっても、終点における$s$と$s - 1$の偏角の和はちょうど$\pi$になる（$N(T)$の定数$+1$の源）。
2. **$\pi^{-s/2}\Gamma\bigl(\frac s2\bigr)$の偏角変化$\vartheta_{\mathrm{RS}}(T)$**
   正則対数$L = \operatorname{Log}\Gamma$を用いると、終点$s = \frac12 + iT$での累積偏角は$\vartheta_{\mathrm{RS}}(T) := \operatorname{Im} L\bigl(\frac14 + \frac{iT}{2}\bigr) - \frac{T}{2}\log\pi$で与えられる。次節では<!--ch:stirling-jensen-->[第15章](./ch15-stirling-formula-and-jensen.md)<!--/ch-->の複素スターリング公式を用いてこの主部が$\frac{T}{2}\log\frac{T}{2\pi} - \frac{T}{2}$になることを示し、それが$N(T)$の主部を決定する。
3. **$\zeta(s)$の偏角変化$\pi S(T)$**
   残る$\zeta(s)$自身の$\mathcal{L}_T$に沿う偏角変化を$\pi S(T)$とおく。本節ではまず偏角の原理をこの$3$因子へ分解し、次の厳密な恒等式$N(T) = 1 + \frac1\pi\vartheta_{\mathrm{RS}}(T) + S(T)$を確立する（誤差項$S(T) = O(\log T)$の評価と$N(T)$の漸近公式は次節<!--ref:zeros#sec-17-4|§{n}.4-->[§17.4](#sec-17-4)<!--/ref-->で証明する）。

以下$U_0 := \mathbb{C} \setminus (-\infty, 0]$上の正則対数ガンマを$L(s) := \operatorname{Log}\Gamma(s)$と略記し、主値角$\operatorname{Arg}$と連続偏角$\arg$を区別する。

<a id="def-17-1"></a>
> **定義 17.1（$\vartheta_{\mathrm{RS}}(t)$、零点計数関数$N(T)$、偏角変動項$S(T)$）**
> 1. **リーマン・ジーゲルのテータ関数**（Riemann–Siegel theta function）
>    すべての$t \in \mathbb{R}$に対し、正の実軸で実となる正則対数$L = \operatorname{Log}\Gamma$を用いて
>
>    $$
>    \vartheta_{\mathrm{RS}}(t)
>    := \operatorname{Im} L\left(\frac14 + \frac{it}{2}\right) - \frac t2\log\pi
>    $$
>
>    と定める（$\mathbb{R}$上実数値$C^\infty$級、$L(\overline{w}) = \overline{L(w)}$より奇関数、$\vartheta_{\mathrm{RS}}(0) = 0$）。
> 2. **零点計数関数$N(T)$（中点規約）**
>    $T > 0$が非自明零点の虚部と一致しないとき、$0 < \gamma \le T$を満たす相異なる非自明零点$\rho = \beta + i\gamma \in Z_\xi$（同高さの別零点もそれぞれ数える）の重複度込み総数を
>
>    $$
>    N(T) := \sum_{\substack{\rho \in Z_\xi \\ 0 < \gamma \le T}} \operatorname{ord}_\rho(\xi)
>    $$
>
>    と定める。$T > 0$が零点の虚部と一致するときは$N(T) := \frac12(N(T+) + N(T-))$と定める（任意の$R > 0$に対し閉帯内の有界領域$[0, 1] \times [0, R]$はコンパクトゆえ恒等零でない$\xi$の零点は有限個で、虚部は孤立し片側極限が有限に存在）。
> 3. **偏角の変動項$S(T)$（中点規約）**
>    $T > 0$が零点の虚部でないとき、折れ線路$\mathcal{L}_T\colon 2 \to 2 + iT \to \frac12 + iT$上に$\zeta$の零点も極もなく$\zeta(2) > 0$。始点$2$で$0$として連続に持ち上げた偏角の終点値$\arg\zeta(\frac12 + iT)$により
>
>    $$
>    S(T) := \frac1\pi\arg\zeta\left(\frac12 + iT\right)
>    $$
>
>    と定める。$T > 0$が零点の虚部なら$S(T) := \frac12(S(T+) + S(T-))$とする（片側極限の存在は直後の<!--ref:zeros#lem-17-2|補題 {n}.2-->[補題 17.2](#lem-17-2)<!--/ref-->で示す）。

$L(\overline{w}) = \overline{L(w)}$は$\overline{L(\overline{w})}$が$U_0$上正則で正の実軸上$\log\Gamma(x)$と一致するため一致の定理による。

<a id="lem-17-2"></a>
> **補題 17.2（$N(T)$の厳密偏角表示）**
> すべての$T > 0$に対し（零点の虚部では片側極限$S(T\pm)$が存在し中点規約のもとで）、
>
> $$
> N(T) = 1 + \frac1\pi\vartheta_{\mathrm{RS}}(T) + S(T).
> $$

**証明.** まず$T > 0$が非自明零点の虚部でないとし、閉長方形$[-1, 2] \times [0, T]$の正向き境界を$\gamma_T$とする。

**偏角の原理の適用.** 閉長方形を含む少し大きい有界開長方形$\Omega_T := (-2, 3) \times (-1, T + 1)$は単連結で、その閉包$\overline{\Omega_T}$内の$\xi$（$\xi(0) = \frac12 \ne 0$ゆえ恒等零でない）の零点は孤立性とコンパクト性から有限個である。$\gamma_T$上には下辺（$\xi > 0$）・左右両辺（閉帯外）・上辺（仮定）のいずれにも零点がない。長方形内の重複度込み零点総数は$N(T)$、巻き数は内部$+1$・外部$0$ゆえ、$\xi$を$\Omega_T$に制限して偏角の原理（<!--ref:argument-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref--> (1)(2)）を適用すれば$2\pi N(T) = \Delta_{\gamma_T}\arg\xi$。

**下辺と左右鏡像.** 下辺上$\xi(x) > 0$ゆえ増分は$0$。残りを右半分$\mathcal{L}_T$（$2 \to 2 + iT \to \frac12 + iT$）と左半分$\mathcal{L}_T'$（$\frac12 + iT \to -1 + iT \to -1$）に分ける。$\mathcal{L}_T$の表示$s(u)$（$u \in [0, 1]$）に対し、鏡像$\widetilde{s}(u) := 1 - \overline{s(u)}$は逆向きの道$-\mathcal{L}_T'$を描き、
$$
\begin{aligned}
\xi(\widetilde{s}(u))
&= \xi(1 - \overline{s(u)}) \\
&= \xi(\overline{s(u)}) = \overline{\xi(s(u))}.
\end{aligned}
$$
$\mathcal{L}_T$に沿う連続偏角の持ち上げを$\varphi(u)$とすると$-\mathcal{L}_T'$に沿う持ち上げは$-\varphi(u)$ゆえ、向きを反転した$\mathcal{L}_T'$の増分は$-((-\varphi(1)) - (-\varphi(0))) = \varphi(1) - \varphi(0) = \Delta_{\mathcal{L}_T}\arg\xi$。よって$2\pi N(T) = 2\Delta_{\mathcal{L}_T}\arg\xi$、すなわち$\pi N(T) = \Delta_{\mathcal{L}_T}\arg\xi$。

**3因子の和.** $\mathcal{L}_T$上で$\sigma \ge \frac12,\ s \ne 1$ゆえ$\xi(s) = \frac12 s(s - 1)\cdot \pi^{-s/2}\Gamma(\frac s2)\cdot \zeta(s)$の$3$因子は非零、始点$2$で正の実数。各持ち上げの和より
$$
\begin{aligned}
\pi N(T)
&= \Delta_{\mathcal{L}_T}\arg\bigl(s(s - 1)\bigr) \\
&\quad + \Delta_{\mathcal{L}_T}\arg\left(\pi^{-s/2}\Gamma\left(\frac s2\right)\right) \\
&\quad + \Delta_{\mathcal{L}_T}\arg\zeta.
\end{aligned}
$$
- **$s(s - 1)$**
  $\mathcal{L}_T$（$s$の始点$2$）上で$s \in U_0$、また$s - 1$は始点$1$を除き$\operatorname{Im}(s - 1) > 0$ゆえ$s - 1 \in U_0$。よって$2$因子$s,\ s - 1$それぞれの連続偏角は主値$\operatorname{Arg}$に一致して始点で$0$となり、終点$s = \frac12 + iT$での各主値の和（積の偏角$\pi$自体は主値域$(-\pi, \pi)$外）は
  $$
  \begin{aligned}
  \Delta_{\mathcal{L}_T}\arg\bigl(s(s - 1)\bigr)
  &= \operatorname{Arg}\left(\frac12 + iT\right) + \operatorname{Arg}\left(-\frac12 + iT\right) \\
  &= \arctan(2T) + \bigl(\pi - \arctan(2T)\bigr) \\
  &= \pi.
  \end{aligned}
  $$
- **$\pi^{-s/2}\Gamma(s/2)$**
  $\frac s2 \in U_0$ゆえ$L(\frac s2) - \frac s2\log\pi$の虚部が連続偏角を与え、始点$2$で$0$、終点$\frac12 + iT$で$\vartheta_{\mathrm{RS}}(T)$。
- **$\zeta(s)$**
  定義より$\pi S(T)$。

合算して$\pi$で割れば非零点高さの$T > 0$で等式を得る。

**零点高さへの延長.** $T > 0$が零点の虚部なら、虚部の孤立性より十分小さい$\varepsilon > 0$で$(T - \varepsilon, T)$と$(T, T + \varepsilon)$に零点高さはなく、$S(T') = N(T') - 1 - \frac1\pi\vartheta_{\mathrm{RS}}(T')$。$N$の片側定数性と$\vartheta_{\mathrm{RS}}$の連続性から$S(T\pm) = N(T\pm) - 1 - \frac1\pi\vartheta_{\mathrm{RS}}(T)$が存在し、平均をとればすべての$T > 0$で成り立つ。$\blacksquare$

<!--ref:zeros#lem-17-2|補題 {n}.2-->[補題 17.2](#lem-17-2)<!--/ref-->によって零点個数$N(T)$は$1 + \frac1\pi\vartheta_{\mathrm{RS}}(T) + S(T)$へ正確に分解された。しかしこの段階ではまだ、「$\vartheta_{\mathrm{RS}}(T)$が$T \to \infty$でどれほどの速さで増大するのか」「$\zeta$の偏角変動項$S(T)$が同じ規模で暴走して主部を打ち消したりしないか」が分かっていない。次節では複素スターリング公式とイェンセンの公式を投入してこの$2$つを解き明かす。

---

<a id="sec-17-4"></a>
## §17.4 零点個数公式$N(T)$の証明と局所零点密度

::: prereq
### $\zeta(s)$の積分表示と共役対称性 | <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
$\operatorname{Re}(s) > 1$のディリクレ級数、$\Omega_+$上の$\zeta(s) = \frac{s}{s - 1} - s I(s)$、および$\zeta(\overline{w}) = \overline{\zeta(w)}$（<!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->）。

### 連続偏角の持ち上げ | <!--ref:residues#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-laurent-series-and-residues.md#lem-9-1)<!--/ref-->
零点を通らない曲線に沿った連続偏角の持ち上げ。

### 複素スターリング公式とイェンセンの公式 | <!--ref:stirling-jensen#thm-15-2|第{n}章 定理 {n}.2-->[第15章 定理 15.2](./ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref-->
$L = \operatorname{Log}\Gamma$の複素スターリング公式（<!--ref:stirling-jensen#thm-15-1|定理 {n}.1-->[定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->）と境界零点込みの零点個数上界。

### 定義と厳密偏角表示 | <!--ref:zeros#lem-17-2|§{n}.3 補題 {n}.2-->[§17.3 補題 17.2](#lem-17-2)<!--/ref-->
$\vartheta_{\mathrm{RS}}(T)$、$N(T)$、$S(T)$の定義（<!--ref:zeros#def-17-1|定義 {n}.1-->[定義 17.1](#def-17-1)<!--/ref-->）と等式$N(T) = 1 + \frac1\pi\vartheta_{\mathrm{RS}}(T) + S(T)$。
:::

まず前節で残した$2$つの問いの$1$つ目、$S(T)$の制御から片づけよう。右の鉛直線分$2 \to 2 + iT$上では絶対収束級数の評価により$\operatorname{Re}\zeta(2 + it) \ge \frac14 > 0$と虚軸を跨げない。残る水平線分$2 + iT \to \frac12 + iT$では、開区間$(\frac12, 2)$内で$\operatorname{Re}\zeta(\sigma + iT) = 0$となる点の個数$q$（符号が変わらなくても数える）さえ抑えれば、それらで区切られた各開区間で偏角の純変化の絶対値は高々$\pi$に閉じ込められる。そして実軸上で$\operatorname{Re}\zeta(x + iT)$に一致する補助関数$g_T(z) := \frac12(\zeta(z + iT) + \zeta(z - iT))$を使えば、<!--ch:stirling-jensen-->[第15章](./ch15-stirling-formula-and-jensen.md)<!--/ch-->の**イェンセンの公式**が$q = O(\log T)$を保証してくれるのである<!--mn:mn-17-4-->。もう$1$つの柱である$\vartheta_{\mathrm{RS}}(T)$の漸近は、<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->（複素スターリング公式）を$w = \frac14 + \frac{iT}{2}$へ直接当てはめることで得られ、$N(T)$の主部が確定する。

::: margin mn-17-4 | 実部の零点を正則関数で数える | 実軸上で$\operatorname{Re}\zeta(x + iT)$に一致する補助関数
水平線分上の実変数$\sigma \in [\frac12, 2]$に対する実部$\sigma \mapsto \operatorname{Re}\zeta(\sigma + iT)$だけでは、複素円板上の正則関数に対するイェンセンの公式をそのまま使えません。そこで共役対称性$\zeta(\overline{w}) = \overline{\zeta(w)}$を用いて$g_T(z) := \frac12\bigl(\zeta(z + iT) + \zeta(z - iT)\bigr)$を作ると、$g_T$は$\mathbb{C} \setminus \{1 \pm iT\}$上で正則となり、実軸上（とくに$(0, 4)$）で$\operatorname{Re}\zeta(x + iT)$に一致します。$T > 4$なら極$1 \pm iT$が円板$D(2, 2)$の外に出るため、$D(2, 2)$上で正則な$g_T$にイェンセンの公式を適用して実部の零点の個数$q$を上から抑えられます。
:::

<a id="lem-17-3"></a>
> **補題 17.3（偏角変動項の評価$S(T) = O(\log T)$）**
> 絶対定数$C > 0$が存在して、すべての$T \ge 2$に対し$|S(T)| \le C\log T$（すなわち$S(T) = O(\log T)$）。

**証明.** まず$T > 4$かつ$T$が零点の虚部でないとする。

**ステップ1（鉛直線分と中心下界）.** 任意の$t \in \mathbb{R}$に対し、積分比較（$n \ge 3$で$n^{-2} \le \int_{n-1}^n x^{-2}\,dx$）より
$$
\begin{aligned}
|\zeta(2 + it) - 1|
&\le \sum_{n=2}^\infty \frac{1}{n^2} \\
&\le \frac14 + \int_2^\infty \frac{dx}{x^2} = \frac34.
\end{aligned}
$$
ゆえに$\operatorname{Re}\zeta(2 + it) \ge 1 - \frac34 = \frac14 > 0$。鉛直線分$2 \to 2 + iT$上で$\zeta(2 + it)$は右開半平面に留まるため、連続偏角は$(-\frac\pi2, \frac\pi2)$を出ず$|\arg\zeta(2 + iT)| < \frac\pi2$。

**ステップ2（水平線分と補助関数$g_T$）.** $g_T(z) := \frac12(\zeta(z + iT) + \zeta(z - iT))$は$\mathbb{C} \setminus \{1 \pm iT\}$上正則。$T > 4$より中心$2$から極までの距離は$\sqrt{1 + T^2} > 2$ゆえ$D(2, 2)$上正則である。共役対称性より$x \in (0, 4)$で$g_T(x) = \operatorname{Re}\zeta(x + iT)$、ステップ$1$より$g_T(2) \ge \frac14 > 0$ゆえ$g_T \not\equiv 0$で$[\frac12, 2]$内の零点は有限個。

$(\frac12, 2)$の相異なる実零点を$\sigma_1 < \cdots < \sigma_q$（$q \ge 0$）とし、$\sigma_0 := \frac12,\ \sigma_{q+1} := 2$とおく。各開区間$(\sigma_j, \sigma_{j+1})$で$\operatorname{Re}\zeta(\sigma + iT) \ne 0$ゆえ$\arg\zeta(\sigma + iT)$はある整数$k_j \in \mathbb{Z}$に対する幅$\pi$の開区間$(k_j\pi - \frac\pi2, k_j\pi + \frac\pi2)$に留まり、連続性より両端を含めて$|\arg\zeta(\sigma_j + iT) - \arg\zeta(\sigma_{j+1} + iT)| \le \pi$。全小区間の偏角変化を足し合わせ<!--mn:mn-17-5-->、ステップ$1$と合わせると
$$
\begin{aligned}
\left|\arg\zeta\left(\frac12 + iT\right)\right|
&\le |\arg\zeta(2 + iT)| + (q + 1)\pi \\
&< \left(q + \frac32\right)\pi,
\end{aligned}
$$
すなわち$|S(T)| \le q + \frac32$。

::: margin mn-17-5 | 実部の零点数で偏角を抑える仕組み | 偏角変化を足し合わせ
実部が零でない開区間では値が右半平面か左半平面の一方に閉じ込められるため、各小区間で偏角は高々$\pi$しか動きません。これで$\arg\zeta$の評価が正則関数$g_T$の零点個数評価へ帰着されます。
:::

**ステップ3（円周上の上界とイェンセンの公式）.** $h_T(w) := g_T(2 + w)$は$D(0, 2)$上正則で$h_T(0) \ge \frac14$、$[\frac12, 2] \subset \overline{D(2, \frac32)}$より$q \le n_{h_T}(\frac32)$。$|z - 2| = \frac74$上の点$z$に対し$s_\pm := z \pm iT$とおくと、$\operatorname{Re}(s_\pm) = \operatorname{Re}(z) \ge \frac14$であり、
$$
\begin{aligned}
|s_\pm - 1| &\ge |\operatorname{Im}(s_\pm)| \ge T - \frac74, \\
|s_\pm| &\le |z| + T \le \frac{15}{4} + T.
\end{aligned}
$$
ここで$T > 4$ゆえ$T - \frac74 > 1$かつ$\frac{15}{4} + T < 2T$であり、$|s_\pm - 1| > 1$および$|s_\pm| < 2T$を得る。積分表示で$|I(s_\pm)| \le \int_1^\infty x^{-5/4}\,dx = 4$ゆえ、
$$
\begin{aligned}
|\zeta(s_\pm)|
&\le \frac{|s_\pm|}{|s_\pm - 1|} + 4|s_\pm| \\
&\le 5|s_\pm| \\
&\le 10T,
\end{aligned}
$$
よって$M_{h_T}(\frac74) \le 10T$。境界$|w| = \frac74$上の零点込みで成り立つイェンセンの零点個数上界（<!--ref:stirling-jensen#thm-15-2|第{n}章 定理 {n}.2-->[第15章 定理 15.2](./ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref-->）を$r := \frac32,\ R := \frac74$（$R/r = \frac76$）へ適用すると
$$
\begin{aligned}
q &\le n_{h_T}\left(\frac32\right) \\
&\le \frac{1}{\log(7/6)}\log\frac{M_{h_T}(7/4)}{|h_T(0)|} \\
&\le \frac{\log(40T)}{\log(7/6)}.
\end{aligned}
$$
ゆえに$T > 4$の非零点高さで$|S(T)| \le \frac{\log(40T)}{\log(7/6)} + \frac32$。

**ステップ4（零点高さと$2 \le T \le 4$）.** $T > 4$が零点の虚部なら、十分小さい$\varepsilon > 0$で$(T - \varepsilon, T)$と$(T, T + \varepsilon)$はともに$(4, \infty)$に含まれ零点高さを含まない。両側極限$T' \to T\pm$の平均をとれば上の不等式がすべての$T > 4$で成り立つ。

残る$2 \le T \le 4$では<!--ref:zeros#lem-17-2|補題 {n}.2-->[補題 17.2](#lem-17-2)<!--/ref-->より$|S(T)| \le N(T) + 1 + \frac1\pi|\vartheta_{\mathrm{RS}}(T)|$。$[2, 4]$上で$0 \le N(T) \le N(4+)$かつ連続関数$\vartheta_{\mathrm{RS}}$は有界ゆえ絶対定数$M_0 > 0$で$|S(T)| \le M_0$。$\log T \ge \log 2$で割り戻せば、すべての$T \ge 2$で$|S(T)| \le C\log T$となる絶対定数$C > 0$を得る。$\blacksquare$

複素スターリング公式と上の$2$補題を合わせて零点個数公式と局所密度を得る。第$3$項の「単位高さ区間内の零点数が$O(\log T)$以下」という局所密度評価は、のちに<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->で打ち切り明示公式の水平積分路を「零点の隙間を縫って安全に通す高さ$T_k$」を選び出すときの絶対的切り札になる。

<a id="thm-17-3"></a>
> **定理 17.3（リーマン＝フォン・マンゴルトの零点個数公式と局所密度）**
> 以下の暗黙定数はすべて絶対定数である。
>
> 1. **$\vartheta_{\mathrm{RS}}(T)$の漸近展開**（$T \ge 2$）
>
>    $$
>    \vartheta_{\mathrm{RS}}(T)
>    = \frac T2\log\frac{T}{2\pi} - \frac T2 - \frac\pi8 + O\left(\frac1T\right).
>    $$
>
> 2. **リーマン＝フォン・マンゴルトの公式**（Riemann–von Mangoldt formula、$T \ge 2$・中点規約）
>
>    $$
>    \begin{aligned}
>    N(T)
>    &= \frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi} \\
>    &\quad + \frac78 + S(T) + O\left(\frac1T\right)
>    \end{aligned}
>    $$
>
>    および$S(T) = O(\log T)$。とくに$N(T) = \frac{T}{2\pi}\log\frac{T}{2\pi e} + O(\log T)$。
> 3. **単位高さ区間内の局所零点密度**（$T \ge 2$、両端を含む相異なる$\rho = \beta + i\gamma \in Z_\xi$の和）
>
>    $$
>    \sum_{\substack{\rho \in Z_\xi \\ T \le \gamma \le T + 1}} \operatorname{ord}_\rho(\xi) = O(\log T).
>    $$

**証明.** **(1)** $w := \frac14 + \frac{iT}{2} \in S_{\pi/2}$は$|w| \ge \frac T2$。複素スターリング公式$L(w) = (w - \frac12)\operatorname{Log} w - w + \frac12\log(2\pi) + R(w)$（<!--ref:stirling-jensen#thm-15-1|第{n}章 定理 {n}.1-->[第15章 定理 15.1](./ch15-stirling-formula-and-jensen.md#thm-15-1)<!--/ref-->）の虚部をとると、
$$
\operatorname{Im} L(w) = \frac T2\log|w| - \frac14\operatorname{Arg} w - \frac T2 + \operatorname{Im} R(w).
$$
$|w| = \frac T2\sqrt{1 + \frac{1}{4T^2}}$と$\log(1 + u) \le u$より$0 \le \log|w| - \log\frac T2 \le \frac{1}{8T^2}$ゆえ$\frac T2\log|w| = \frac T2\log\frac T2 + O(T^{-1})$。$\operatorname{Arg} w = \frac\pi2 - \arctan\frac{1}{2T}$と$0 < \arctan u \le u$より$-\frac14\operatorname{Arg} w = -\frac\pi8 + O(T^{-1})$。さらに$w \in S_{\pi/2}$（$\sin^2\frac\pi4 = \frac12$）の剰余評価より$|R(w)| \le \frac{1}{4|w|} \le \frac{1}{2T}$。合算して$\frac T2\log\pi$を引けば(1)を得る。

**(2)** <!--ref:zeros#lem-17-2|補題 {n}.2-->[補題 17.2](#lem-17-2)<!--/ref-->に(1)を代入すれば$1 - \frac18 = \frac78$が現れ、<!--ref:zeros#lem-17-3|補題 {n}.3-->[補題 17.3](#lem-17-3)<!--/ref-->を合わせれば後半も従う。

**(3)** まず$T \ge 3$とする。中点規約では端点が半分しか入らないため、孤立性より非零点高さ$T_1 \in (T - \frac12, T),\ T_2 \in (T + 1, T + \frac32)$をとる。$2 < T_1 < T < T + 1 < T_2 < 2T,\ T_2 - T_1 < 2$であり、
$$
\sum_{\substack{\rho \in Z_\xi \\ T \le \gamma \le T + 1}} \operatorname{ord}_\rho(\xi)
\le N(T_2) - N(T_1).
$$
$f(t) := \frac{t}{2\pi}\log\frac{t}{2\pi e}$は$f'(t) = \frac{1}{2\pi}\log\frac{t}{2\pi}$ゆえ、平均値の定理からある$c \in (T_1, T_2) \subset (2, 2T)$で
$$
\begin{aligned}
|f(T_2) - f(T_1)|
&= (T_2 - T_1)|f'(c)| \\
&\le \frac1\pi\left|\log\frac{c}{2\pi}\right| = O(\log T).
\end{aligned}
$$
これに(2)の誤差$O(\log T_1) + O(\log T_2) = O(\log T)$を加えて$N(T_2) - N(T_1) = O(\log T)$。$2 \le T < 3$は有限値$N(5+)$を$\log 2$で割り戻せば吸収される。$\blacksquare$

主部$f(T)$の微分$f'(T) = \frac{1}{2\pi}\log\frac{T}{2\pi}$が示唆する通り、広い区間$[T, 2T]$では$N(2T) - N(T) \sim \frac{T\log T}{2\pi}$（$T \to \infty$）となる。よって大きい$T$で$[T, 2T]$全体を代表する間隔の尺度は$\frac{2\pi}{\log T}$である（個々の隣り合う間隔は一定でなく、単位区間の漸近とも異なる）。

零点表（[`[LMFDB]`](../references/bibliography.md#bib-lmfdb-zeta)）および`mpmath`の`zetazero`による数値照合では、$0 < T \le 50$に臨界線$\sigma = \frac12$上の$10$個の零点が確認される。最初の高さは$\gamma_1 \approx 14.135$、$10$番目の高さは$\gamma_{10} \approx 49.774$であり、途中の各高さは下の図解のボタンから個別に確認できる。$T = 50$における滑らかな主部$M(T) := f(T) + \frac78$の値は約$9.42278$（約$9.42$）である。もっとも、ここで確認したのは$0 < T \le 50$の$10$個に関する数値表の照合にとどまり、任意の高さでの振る舞いや、すべての非自明零点が臨界線上にあるというリーマン予想の断定とは明確に区別しなければならない。

それだけではない。<!--ref:zeros#thm-17-3|定理 {n}.3-->[定理 17.3](#thm-17-3)<!--/ref-->で確立した$N(T)$は、上半平面$0 < \operatorname{Im}(s) \le T$にある閉帯$0 \le \sigma \le 1$全体の零点を重複度込みで数えた総数（零点の高さでは中点規約）であり、下半平面の複素共役$\overline{\rho}$は範囲に入らない。ここで高さ$\gamma > 0$を$1$つ固定し、同じ高さにある臨界線上の$2$重零点$\frac12 + i\gamma$と、<!--ref:functional-equation#sec-14-2|第{n}章 §{n}.2-->[第14章 §14.2](./ch14-functional-equation-and-xi.md#sec-14-2)<!--/ref-->の反例多項式$Q(s)$の上半平面根のように臨界線を挟む鏡映対$\beta + i\gamma,\ 1 - \beta + i\gamma$（$\frac12 < \beta < 1$）の$2$つが単純零点として並ぶ場合という、$2$通りの仮想の配置を比べてみよう。どちらもその高さ$\gamma$に由来する$N(T)$の増分は$T < \gamma,\ T = \gamma,\ T > \gamma$でそれぞれ$0,\ 1,\ 2$となり、帯の外周に沿う偏角変化だけでは横方向の座標$\sigma$の違いを見分けられない。すなわち、零点の「個数」は数え切ったが、それらの「場所」が本当にすべて$\operatorname{Re}(s) = \frac12$上にあるかという問いはまだ開いている。そこで次節では、臨界線上の零点そのものを捉える解析装置を導入し、リーマン予想を厳密に定式化する。

<a id="fig-17-02"></a>
::: figure fig-17-02 対話型図解 17.2：零点個数階段$N(T)$とリーマン＝フォン・マンゴルトの理論曲線
1. $0 < T \le 50$で階段$N(T)$と主部$M(T) = \frac{T}{2\pi}\log\frac{T}{2\pi e} + \frac78$を重ね、$T = 14.13$（$N = 0$）、第$1$零点の高さ$\gamma_1$（中点規約$N = 0.5$）、直後$T = 14.18$（$N = 1$）を切り替えて跳びと中点規約を確かめよう。
2. 残差$N(T) - M(T)$の振動を観察し、この差は大きい$T$で$S(T) + O(1/T)$であって小さい$T$では$S(T)$そのものでないこと、また最初の$10$個だけでは$T \to \infty$の漸近挙動を確認・証明できないことを<!--ref:zeros#thm-17-3|定理 {n}.3-->[定理 17.3](#thm-17-3)<!--/ref-->と照らし合わせて確認しよう。
:::

---

<a id="sec-17-5"></a>
## §17.5 ハーディの$Z(t)$関数とリーマン予想の厳密な定式化

::: prereq
### $\Xi(t)$の実数値偶関数性 | <!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->
$\Xi(t) = \xi(\frac12 + it)$が$\mathbb{R}$上で実数値の偶関数であること。

### 対称性・零点無限性・$\vartheta_{\mathrm{RS}}(t)$ | <!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](#thm-17-2)<!--/ref-->
$4$つ組対称性と$\zeta(\frac12) < 0$（<!--ref:zeros#thm-17-1|定理 {n}.1-->[定理 17.1](#thm-17-1)<!--/ref-->）、零点の無限性、$\vartheta_{\mathrm{RS}}(t)$の滑らかさと奇関数性（<!--ref:zeros#def-17-1|定義 {n}.1-->[定義 17.1](#def-17-1)<!--/ref-->）。
:::

臨界線上の$\zeta(\frac12 + it)$は一般に複素数値だが、$\Xi(t) = \xi(\frac12 + it)$は実数値である。ただし、$\xi(s)$とそこから生まれる$\Xi(t)$は臨界帯全体の零点を対称性の枠に収めるのに最適である一方、$|\Gamma(\frac14 + \frac{it}{2})| \sim \sqrt{2\pi}\,(t/2)^{-1/4} e^{-\pi t/4}$（$t \to +\infty$、<!--ex:stirling-jensen#exr-15-1|第{n}章 問題 {n}.1-->[第15章 問題 15.1](../exercises/ex15.md#exr-15-1)<!--/ex-->）という急激な指数減衰を含むため、たとえば$t = 30$では$|\Gamma(\frac14 + 15i)| \approx 7.45 \times 10^{-11}$、$\Xi(30) \approx -1.50 \times 10^{-8}$まで縮んでグラフが読みにくい。そこで**ゴッドフリー・ハロルド・ハーディ**（Godfrey Harold Hardy）に因む次の関数のように、指数減衰や負の前置因子を切り離して、$\left|\zeta\bigl(\frac12 + it\bigr)\right|$の大きさをそのまま保つ位相の回転$e^{i\vartheta_{\mathrm{RS}}(t)}$だけを$\zeta(\frac12 + it)$に掛ける。

<a id="def-17-2"></a>
> **定義 17.2（ハーディの$Z$関数）**
> リーマン・ジーゲルのテータ関数$\vartheta_{\mathrm{RS}}(t)$を用い、すべての$t \in \mathbb{R}$に対し**ハーディの$Z$関数**（Hardy's $Z$-function）を
>
> $$
> Z(t) := e^{i\vartheta_{\mathrm{RS}}(t)}\zeta\left(\frac12 + it\right)
> $$
>
> と定める。

$2\pi$の整数倍の枝差は指数化すると消えるが、連続枝$L = \operatorname{Log}\Gamma$に基づく$\vartheta_{\mathrm{RS}}(t)$をとることで位相を実数として途切れず追える。ここで$Z(t)$と$\xi(s)$・$\Xi(t)$の違いを明確に押さえておこう。第$1$に、$\xi(s)$が$\mathbb{C}$全体で定義された整関数であるのに対し、$Z(t)$は臨界線$\operatorname{Re}(s) = \frac12$上の実変数$t \in \mathbb{R}$だけを対象とする。第$2$に、$\Xi(t)$が$t$に応じて$e^{-\pi|t|/4}$で急減衰する重みを伴うのに対し、$Z(t)$は複素数$\zeta(\frac12 + it)$の絶対値$|\zeta(\frac12 + it)|$を$1$ミリも変えずに$\vartheta_{\mathrm{RS}}(t)$だけ回して実軸の上へ真っ直ぐ引き戻す「純粋な回転装置」である。こうして臨界線$\operatorname{Re}(s) = \frac12$上の零点は、偶数位も含めて実数値関数$Z(t)$の実零点と過不足なく対応する。ただし第$3$に、$Z(t)$の符号反転のみを見る探索が拾えるのは臨界線上の奇数位の零点に限られ（偶数位の実零点では横軸に接するだけで符号を変えず見落とされ、そもそも$Z(t)$は臨界線外の零点には触れない）、$Z(t)$の符号変化の観察と、$\xi(s)$のすべての零点に対する全称命題としてのリーマン予想とは役割が異なる。

<a id="thm-17-4"></a>
> **定理 17.4（ハーディの$Z$関数の実数値性・符号反転と重複度）**
> 1. **$\Xi(t)$との関係と実数値偶関数性**
>    すべての$t \in \mathbb{R}$に対し
>
>    $$
>    \begin{aligned}
>    \Xi(t)
>    &= -\frac12\left(t^2 + \frac14\right)\pi^{-1/4} \\
>    &\quad \times \left|\Gamma\left(\frac14 + \frac{it}{2}\right)\right| Z(t).
>    \end{aligned}
>    $$
>
>    ゆえに$Z(t)$は$\mathbb{R}$上の実数値$C^\infty$級偶関数であり、$|Z(t)| = |\zeta(\frac12 + it)|$と$Z(0) = \zeta(\frac12) < 0$を満たす。
> 2. **零点の対応・符号反転と重複度の偶奇**
>    $Z(t_0) = 0 \iff \zeta(\frac12 + it_0) = 0$。また$a < b$で$Z(a)Z(b) < 0$なら、ある$t_0 \in (a, b)$で$\zeta(\frac12 + it_0) = 0$となる。さらに$s_0 := \frac12 + it_0$が重複度$m \in \mathbb{N}$の零点なら、$t_0$の開近傍上で実数値$C^\infty$級かつ$h(t_0) \ne 0$な関数$h$により$Z(t) = (t - t_0)^m h(t)$と書け、$m$が奇数なら符号を反転し、偶数なら反転しない。

**証明.** **(1)** $s := \frac12 + it$に対し$\frac12 s(s - 1) = -\frac12(t^2 + \frac14) < 0$。$L = \operatorname{Log}\Gamma$と$\pi^{-s/2} = \pi^{-1/4} e^{-i\frac t2\log\pi}$より
$$
\begin{aligned}
\pi^{-s/2}\Gamma\left(\frac s2\right)
&= \pi^{-1/4}\left|\Gamma\left(\frac14 + \frac{it}{2}\right)\right| \\
&\quad \times \exp\left(i\operatorname{Im} L\left(\frac14 + \frac{it}{2}\right) - i\frac t2\log\pi\right) \\
&= \pi^{-1/4}\left|\Gamma\left(\frac14 + \frac{it}{2}\right)\right| e^{i\vartheta_{\mathrm{RS}}(t)}.
\end{aligned}
$$
これを$\Xi(t) = \frac12 s(s - 1)\pi^{-s/2}\Gamma(\frac s2)\zeta(s)$へ代入すると主張の等式を得る。係数$g(t) := -\frac12(t^2 + \frac14)\pi^{-1/4}|\Gamma(\frac14 + \frac{it}{2})|$について、$\Gamma(w)$は右半平面$\operatorname{Re}(w) > 0$上で正則かつ零点を持たないため$|\Gamma(\frac14 + \frac{it}{2})| = \sqrt{\Gamma(\frac14 + \frac{it}{2})\overline{\Gamma(\frac14 + \frac{it}{2})}}$は$\mathbb{R}$上で正の$C^\infty$級関数であり、共役対称性$\Gamma(\overline{w}) = \overline{\Gamma(w)}$から偶関数である。ゆえに$g(t)$は$\mathbb{R}$上厳密に負の$C^\infty$級偶関数であり、$\Xi(t)$も実数値$C^\infty$級偶関数ゆえ$Z(t) = \Xi(t)/g(t)$も同様である。$|e^{i\vartheta_{\mathrm{RS}}(t)}| = 1$より$|Z(t)| = |\zeta(\frac12 + it)|$、$\vartheta_{\mathrm{RS}}(0) = 0$より$Z(0) = \zeta(\frac12) < 0$。

**(2)** 零点の一致は$|Z(t_0)| = |\zeta(\frac12 + it_0)|$、符号反転からの存在は中間値の定理による。重複度$m$の零点$s_0 = \frac12 + it_0$では$\operatorname{ord}_{s_0}(\xi) = m$ゆえ$D(s_0, r)$上で正則かつ$H(s_0) \ne 0$な関数$H$により$\xi(s) = (s - s_0)^m H(s)$。$s - s_0 = i(t - t_0)$より
$$
\begin{aligned}
Z(t) &= (t - t_0)^m h(t), \\
h(t) &:= \frac{i^m H(\frac12 + it)}{g(t)}.
\end{aligned}
$$
$h$は$(t_0 - r, t_0 + r)$上$C^\infty$級かつ$h(t_0) \ne 0$であり、$t \ne t_0$では$h(t) = Z(t)/(t - t_0)^m \in \mathbb{R}$ゆえ連続性から$h(t_0) \in \mathbb{R} \setminus \{0\}$となる。よって$t_0$の前後における$Z(t)$の符号変化は$m$の偶奇と一致する。$\blacksquare$

数値観察例と、符号反転による零点検出の限界を確認しておこう。
- **数値観察例と演習での保証**
  $Z(0) = \zeta(\frac12) \approx -1.4603545 < 0$である。`mpmath`の`siegelz`では
  $$
  \begin{aligned}
  Z(14) &\approx -0.1056262678, \\
  Z(15) &\approx 0.7199423913
  \end{aligned}
  $$
  と符号が異なり、$(14, 15)$内に$Z(t) = 0$となる点があることを示唆する。零点表（[`[LMFDB]`](../references/bibliography.md#bib-lmfdb-zeta)）は最初の高さ$\gamma_1 \approx 14.134725\dots$を与える。ただし浮動小数点の近似値の符号だけで存在を断定してはならない。<!--ex:zeros#exr-17-4|問題 {n}.4-->[問題 17.4](../exercises/ex17.md#exr-17-4)<!--/ex-->では零点表を使わず、オイラー＝マクローリン和公式と$\vartheta_{\mathrm{RS}}(15)$のスターリング剰余評価に明示的な誤差保証を組み合わせて$Z(15) > 0$を示し、$Z(0) < 0$と合わせて$(0, 15)$内に$\zeta(\frac12 + it) = 0$となる実数$t$が存在することを無条件に証明する。
- **符号反転の3つの限界**
  第$1$に偶数位零点では符号が変わらない。第$2$に近接した$2$零点は粗い標本間隔で見落とす。第$3$に$Z(t)$は臨界線上しか見ないため、臨界線から外れた零点<!--mn:mn-17-6-->の有無を符号反転だけで判定できない（反例模型は<!--ex:zeros#exr-17-3|問題 {n}.3-->[問題 17.3](../exercises/ex17.md#exr-17-3)<!--/ex-->）。

  ::: margin mn-17-6 | 臨界線外に零点がないことの確認 | 臨界線から外れた零点
  たとえば上端$T$を零点の高さから外し、誤差を厳密に管理した$(0, T)$内の互いに交わらない$k$個の区間で$Z(t)$の符号反転を示したうえで、閉帯全体で$N(T) = k$と独立に示せれば、高さ$T$までに数え落としがないと確定できます。
  :::

<a id="fig-17-03"></a>
::: figure fig-17-03 対話型図解 17.3：ハーディの$Z(t)$関数のグラフと符号反転
1. $0 \le t \le 35$のグラフで、$t = 14$付近の負値から$t = 15$付近の正値への最初の符号反転を含め、$t$軸を横切る各点が臨界線上の零点（$\gamma_1 \approx 14.135$〜$\gamma_5 \approx 32.935$）に対応することを観察しよう。
2. 符号反転だけでは偶数位零点や臨界線外の零点を検出できない理由を、<!--ref:zeros#thm-17-4|定理 {n}.4-->[定理 17.4](#thm-17-4)<!--/ref-->と結びつけて確認しよう。
:::

これで1859年のリーマン原論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）の核心命題であるリーマン予想を定式化できる。

<a id="def-17-3"></a>
> **定義 17.3（リーマン予想と実部の上限$\Theta$）**
> 非自明零点は無限個あり閉帯$0 \le \operatorname{Re}(s) \le 1$に属するため、上限
>
> $$
> \Theta := \sup\bigl\{\operatorname{Re}(\rho) : \rho \in Z_\xi\bigr\}
> $$
>
> は有限に定まり、対称性$\rho \leftrightarrow 1 - \rho$より常に$\frac12 \le \Theta \le 1$。
>
> リーマン予想（RH）とは、すべての非自明零点$\rho$が臨界線$\operatorname{Re}(s) = \frac12$上にあるという命題である。対称性より次の$3$命題は同値である：
>
> 1. すべての$\rho \in Z_\xi$に対し$\operatorname{Re}(\rho) = \frac12$。
> 2. $\Theta = \frac12$（すなわち$\operatorname{Re}(s) > \frac12$に$\zeta(s)$の零点がない）。
> 3. 実数$t$に定義した$\Xi$を同じ式$\Xi(t) := \xi(\frac12 + it)$によって複素変数$t \in \mathbb{C}$の整関数へ延長するとき、そのすべての複素零点$t \in \mathbb{C}$が実数である。

(1)$\implies$(2)は自明。(2)のもとでは任意の$\rho \in Z_\xi$で$\operatorname{Re}(\rho) \le \frac12$かつ$1 - \rho \in Z_\xi$より$1 - \operatorname{Re}(\rho) \le \frac12$ゆえ(1)が従う。また$s = \frac12 + it$で$\operatorname{Re}(s) = \frac12 - \operatorname{Im}(t)$ゆえ$\operatorname{Re}(s) = \frac12 \iff t \in \mathbb{R}$となり(1)$\iff$(3)も成り立つ。

最後に、有限の数値検証と一般の証明の違いを確認しておく。どれほど高い$T$まで零点が臨界線上にあると検証しても、零点は無限個続くため有限範囲の検算はRHの証明にならない（証明の検証状況の整理は<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->に譲る）。さらに言えば、本章で得られた零点の無限積・$-\zeta'/\zeta$・個数公式$N(T)$を、素数の階段関数$\psi(x)$の誤差評価へ実際に結びつけるには、<!--ch:zeta-wall-->[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->のディリクレ級数を積分変換で裏返して無限和や広義積分の極限順序を安全に交換できなければならない。そこで次部からその解析基盤を築く。

::: tip ここを覚えておこう（後の章への伏線）：第III部の完結から第IV部・第V部へ
本章で第III部「ゼータの対称性と零点」が完結しました。ここで<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->で確かめた$x = 8 = 2^3$を思い返してみましょう。$8$のすぐ左と右で$\psi(x)$は$\log 2$だけ違いますが、$x > 1$で連続な波$-x^\rho/\rho$を有限個足したものは連続なままです。連続な波を足し合わせたものが、どんな極限でこの段差を返すのでしょうか。有界閉区間上で一様収束する連続関数列の極限はやはり連続ですから、跳びを含む区間では一様収束にならず、無限区間上の積分でも一様収束だけでは面積が遠方へ逃げて値がずれてしまいます。そこで次章（<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->）から始まる**第IV部「滑らかな窓で階段を戻す」**では、まず無限区間上で極限や反復積分の順序を交換できる条件を確かめ、滑らかな窓を掛けて跳びを測ることで絶対収束のまま零点の和と結ぶ等式（<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->）を導きます。続く**第V部「鋭い階段と古典論の到達点」**では、滑らかな窓から直に極限をとるのではなく、生の階段を切り出す複素積分を有限の高さ$T$で対称に打ち切って誤差を評価し、$T \to \infty$でその誤差が消えて初めて$8$のような鋭い境目でも左右の値の平均である中点値が回復される仕組みを<!--ch:perron-distributions..explicit-formula-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)〜[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->で導きます（定数項や自明な零点の寄与まで揃えた本来の数式は<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->で確認できます）。その打ち切り評価を使って、境界$\operatorname{Re}(s) = 1$付近に零点がないことから素数定理$\psi(x) \sim x$を導き、零点の実部の上限$\Theta$と誤差$\psi(x) - x$の大きさの同値性へと進みます（<!--ch:pnt..zero-free-classical-wall-->[第30章](./ch30-pnt-and-classical-wall.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->）。
:::

---

<a id="sec-17-6"></a>
## §17.6 演習問題

---

<a id="col-17-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ジーゲルが発掘したリーマンの手計算遺稿（1932年）とフォン・マンゴルト（1905年）の$N(T)$証明
#### 1. 1859年論文の3つの見通しとフォン・マンゴルトの1905年証明

1859年の原論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）で、リーマンは$\xi$の零点について、高さ$T$までの個数がおよそ$\frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi}$であること、零点全体から$\xi$が積に分解できること、そしてすべての零点が臨界線上にあるだろうという三つの見通しを述べた。本章は最初の二つを現代の言葉で証明し、三つ目を定式化した。

$\xi$の積分解が1893年にアダマールによって確立された（[`[Had1893]`](../references/bibliography.md#bib-had1893)）のに続き、フォン・マンゴルトは1905年論文（[`[Man1905]`](../references/bibliography.md#bib-man1905)）で誤差評価$O(\log T)$を伴う零点個数公式に厳密な証明を与えた。もっとも<!--ref:zeros#sec-17-3|§{n}.3-->[§17.3](#sec-17-3)<!--/ref-->〜<!--ref:zeros#sec-17-4|§{n}.4-->[§17.4](#sec-17-4)<!--/ref-->で採用した、正則な対数枝$\operatorname{Log}\Gamma$・偏角変動項$S(T)$・補助関数$g_T(z)$とイェンセンの公式による証明は現代的な標準再構成であり、1859年や1905年の原文の立て方とは区別して読む必要がある。

#### 2. ジーゲルが発掘したリーマンの手計算遺稿（1932年）

ゲッティンゲン大学図書館所蔵のリーマンの遺稿（*Nachlaß*）を精査した**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）の1932年独語論文（[`[Sie1932]`](../references/bibliography.md#bib-sie1932)、2018年英訳草稿PDFの24枚目参照）は、リーマンが複素積分の鞍点法に通じる漸近展開（のちにリーマン・ジーゲル公式と呼ばれる手法）を導き、初期零点の高さを数値的に手計算していたことを報告している。ジーゲルが報告するリーマンの計算値は$14.1386$である。<!--ref:zeros#fig-17-02|図 {n}.2-->[図 17.2](#fig-17-02)<!--/ref-->の第$1$零点ボタンで読み取れる値$14.134725\ldots$とは約$0.0039$の差がある。近い値を求めることと、零点を一つも数え落としていないことの証明とは別の仕事である。

なお<!--ref:zeros#sec-17-5|§{n}.5-->[§17.5](#sec-17-5)<!--/ref-->のハーディの$Z$関数による整理や<!--ex:zeros#exr-17-4|問題 {n}.4-->[問題 17.4](../exercises/ex17.md#exr-17-4)<!--/ex-->のオイラー＝マクローリン和公式による誤差保証付き計算は、当時の実際の手計算手順そのものではなく、現代の読者が少ない道具で再現できるよう組み立てた道筋である。
:::
