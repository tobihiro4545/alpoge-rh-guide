# 第<!--chnum:smoothed-reduction-->43<!--/chnum-->章 平滑化素数冪和と長い窓区間の片側帰着——高階微分による局所化

直前の<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->では、**第VIII部「正値性と素数の分布」**（<!--ch:landau-positivity..primes-in-progressions-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）の出発点として、ランダウの正値性定理（<!--ref:landau-positivity#thm-42-1|第{n}章 §{n}.1 定理 {n}.1-->[第42章 §42.1 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (1), (2)）と有理型積分の無極性判定（<!--ref:landau-positivity#cor-42-1|§{n}.2 系 {n}.1-->[§42.2 系 42.1](./ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref-->）を確立し、**十分大きなすべての実数$x \ge X_0$**で階段関数$\psi(x)$から$x$を引いた誤差$\psi(x) - x$を片側から抑えられれば無零点性が従うこと（<!--ref:landau-positivity#thm-42-2|§{n}.3 定理 {n}.2-->[§42.3 定理 42.2](./ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref-->）を示した。しかしここには2つの問いが残る。第1に、不連続な階段関数$\psi(x)$のメリン核$1/s$は垂直線上の減衰が遅いため連続重みへ移したいが、どの重みなら非自明零点の極を取りこぼさないか。第2に、もし片側上界が半直線$[X_0, \infty)$全体ではなく、任意に大きい実数スケール$Y$に対する**長い窓区間$[Y, Y^{3/2}]$**の内部だけでしか得られないとしたら、窓外の非負性なしにどうやって半平面$\{\operatorname{Re}(s) > \theta\}$の無零点性を導けるだろうか。

窓の外で$C x^\theta - G(x)$の非負性が仮定されない以上、<!--ref:landau-positivity#cor-42-1|第{n}章 系 {n}.1-->[第42章 系 42.1](./ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref-->を直接使うことはできない。本章では$x$軸上の平滑化残差$G(x)$（全実数$x \ge 1$で定義）、窓の規模を決める実数$Y$、および対数座標$u = \log x$の窓左端$U := \log Y$を明確に区別しながら、メリン変換の**高階微分による局所化**でこの壁を突破する。まず<!--ref:smoothed-reduction#sec-43-1|§{n}.1-->[§43.1](#sec-43-1)<!--/ref-->で連続かつ折れ線状の重み$(x/n - 1)_+$（そのメリン核$\frac{1}{s(s - 1)}$は複素平面上に零点をもたない）による残差$G(x)$とメリン変換$F(s)$を定めて$s = 1$の極消去と全実数版帰着（<!--ref:smoothed-reduction#prop-43-1|命題 {n}.1-->[命題 43.1](#prop-43-1)<!--/ref-->）を証明し、<!--ref:smoothed-reduction#sec-43-2|§{n}.2-->[§43.2](#sec-43-2)<!--/ref-->で高階導関数積分$A_j(s)$が対数窓$[U, \frac{3}{2}U]$の外側を指数的に抑える尾部評価（<!--ref:smoothed-reduction#lem-43-2|補題 {n}.2-->[補題 43.2](#lem-43-2)<!--/ref-->）を導く。最後に<!--ref:smoothed-reduction#sec-43-3|§{n}.3-->[§43.3](#sec-43-3)<!--/ref-->で中心移動とコーシーの評価式を結合して長い窓区間の無零点帰着（<!--ref:smoothed-reduction#thm-43-1|定理 {n}.1-->[定理 43.1](#thm-43-1)<!--/ref-->）を完結させる。

本章で確立する長い窓区間$[Y, Y^{3/2}]$の帰着は、**第XVI部**のうち<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->で原版解説[`[Rub26]`](../references/bibliography.md#bib-rub26)の主要不等式$(M)$を検討するための**比較経路**であり、本章では「片側上界が仮定されれば無零点性が従う」という帰着定理のみを証明する。本書が**第XV部**のうち<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で完結させる**主経路**（[`[Ser26]`](../references/bibliography.md#bib-ser26)）は、この長い窓定理を通らず<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->の正値性定理から次章<!--ch:dirichlet-characters-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)<!--/ch-->のディリクレ指標へ直接進み、**第IX部**の<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の十分大きな全実数に対する帰着へ接続する。

---

<a id="sec-43-1"></a>
## §43.1 平滑化素数冪和と片側上界

::: prereq
### アーベルの部分和分・チェビシェフ評価とオイラー定数$\gamma_{\mathrm{E}}$ | <!--ref:arithmetic-abel#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->・<!--ref:prime-map#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->・<!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->
部分和分公式、$\psi(t) = O(t)$、および$0 < \gamma_{\mathrm{E}} < 1$。

### パラメータ付き広義積分と$\zeta(s)$・$-\zeta'(s)/\zeta(s)$の性質 | <!--ref:identity-continuation#thm-8-4|第{n}章 §{n}.3 定理 {n}.4-->[第8章 §8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|§{n}.4 定理 {n}.5-->[§8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
広義積分の正則性・高階微分、$\operatorname{Re}(s) > 1$における$-\zeta'(s)/\zeta(s) = \sum_{n=1}^\infty \Lambda(n)n^{-s}$の絶対収束、および$(s - 1)\zeta(s)$の$\{\operatorname{Re}(s) > 0\}$上への正則延長（$s = 1$での値$1$）。

### 除去可能特異点・留数公式・有理型一致の定理 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->・<!--ref:residues#prop-9-1|命題 {n}.1-->[命題 9.1](./ch09-laurent-series-and-residues.md#prop-9-1)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->・<!--ref:argument-products#prop-10-1|命題 {n}.1-->[命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->
除去可能特異点の補完、単純極の留数公式、有理型関数の演算と一致の定理、および$-\zeta'(s)/\zeta(s)$の極と留数。

### $\zeta(s)$の全域接続・特殊値・零点と素数定理 | <!--ref:continuation#thm-13-1|第{n}章 §{n}.2 定理 {n}.1-->[第13章 §13.2 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->・<!--ref:continuation#thm-13-2|§{n}.3 定理 {n}.2-->[§13.3 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->・<!--ref:functional-equation#thm-14-1|第{n}章 §{n}.1 定理 {n}.1-->[第14章 §14.1 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->・<!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:explicit-formula#lem-27-1|第{n}章 §{n}.1 補題 {n}.1-->[第27章 §27.1 補題 27.1](./ch27-explicit-formula-and-spectrum.md#lem-27-1)<!--/ref-->・<!--ref:pnt#thm-30-2|第{n}章 §{n}.3 定理 {n}.2-->[第30章 §30.3 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->
$\zeta(s)$の$\mathbb{C} \setminus \{1\}$への一意的解析接続、$\zeta(0) = -\frac{1}{2}$、負の偶数$-2k$の単純零点性、$(0, 1)$の$\zeta(\sigma) < 0$、$\zeta'(0)/\zeta(0) = \log(2\pi)$、および誤差項付き素数定理。

### 級数と広義積分の項別交換・メリン変換 | <!--ref:improper-integrals-fubini#cor-18-1|第{n}章 §{n}.3 系 {n}.1-->[第18章 §18.3 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->・<!--ref:mellin#def-22-1|第{n}章 §{n}.1 定義 {n}.1-->[第22章 §22.1 定義 22.1](./ch22-mellin-transform-and-smoothing.md#def-22-1)<!--/ref-->
絶対収束級数と広義リーマン積分の交換、およびメリン変換。

### 片側上界の無極性判定と$s = 1$まわりの展開 | <!--ref:landau-positivity#cor-42-1|第{n}章 §{n}.2 系 {n}.1-->[第42章 §42.2 系 42.1](./ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref-->・<!--ref:landau-positivity#thm-42-2|§{n}.3 定理 {n}.2-->[§42.3 定理 42.2](./ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref-->
十分大きな$x$での片側上界から有理型積分の無極性を導く判定法、および$-\frac{\zeta'(s)}{s\zeta(s)} = \frac{1}{s - 1} - (1 + \gamma_{\mathrm{E}}) + O(s - 1)$（$s \to 1$）。
:::

<!--ref:landau-positivity#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref-->は不連続な階段関数$\psi(x)$を扱ったが、<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->で見た通り指示関数のメリン変換$\frac{1}{s}$は垂直線上の減衰が遅く、そのままでは後の解析的評価（本章の長い窓帰着を用いる<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->の比較経路や、同種の折れ線重みを別規格化で用いる主経路の<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->以降）に乗りにくい。そこで$(y)_+ := \max(y, 0)$を用い、連続かつ折れ線状の重み$\bigl(\frac{x}{n} - 1\bigr)_+$による**平滑化素数冪和**

$$
S_1(x) := \sum_{n = 1}^{\infty} \Lambda(n)\left(\frac{x}{n} - 1\right)_+
$$

を導入する。<!--ref:smoothed-reduction#sec-43-1|§{n}.1-->[§43.1](#sec-43-1)<!--/ref-->〜<!--ref:smoothed-reduction#sec-43-3|§{n}.3-->[§43.3](#sec-43-3)<!--/ref-->の構成は、**マイケル・ルビンスタイン**（Michael Rubinstein）の解説[`[Rub26]`](../references/bibliography.md#bib-rub26) ゼータ版 Part II §1に基づく。

小さな値で確かめると、$0 < x \le 2$では$S_1(x) = 0$であり、$x = 3, 4$では

$$
\begin{aligned}
S_1(3)
&= \Lambda(2)\left(\frac{3}{2} - 1\right)
= \frac{1}{2}\log 2 \approx 0.3466, \\
S_1(4)
&= \Lambda(2) + \frac{1}{3}\Lambda(3)
= \log 2 + \frac{1}{3}\log 3 \approx 1.0594
\end{aligned}
$$

と連続に繋がる。また$x > 1$のとき$f(t) = \frac{x}{t} - 1 \in C^1([1, x])$にアーベルの部分和分（<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref--> (2)）を適用すると、

$$
\begin{aligned}
S_1(x)
&= \sum_{1 \le n \le x} \Lambda(n)\left(\frac{x}{n} - 1\right) \\
&= x \int_1^x \frac{\psi(t)}{t^2}\,dt
\end{aligned}
$$

となり、$x = 1$でも両辺は$0$となって直接成り立つ。

ここで「なぜ後の定義で$S_1(x)$から$x\log x - (1 + \gamma_{\mathrm{E}})x$を引き算するのか」を$\operatorname{Re}(s) > 1$におけるメリン変換側から逆算しておこう。$\operatorname{Re}(s) > 1$では各項の積分が$\int_n^\infty \bigl(\frac{x}{n} - 1\bigr)x^{-s-1}\,dx = \frac{n^{-s}}{s(s - 1)}$となるため、$S_1(x)$のメリン積分は$-\frac{\zeta'(s)}{\zeta(s)s(s - 1)}$を与える。<!--ref:landau-positivity#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref-->で導いた展開$-\frac{\zeta'(s)}{s\zeta(s)} = \frac{1}{s - 1} - (1 + \gamma_{\mathrm{E}}) + O(s - 1)$を$s - 1$で割ると、$s = 1$の主要部は$\frac{1}{(s - 1)^2} - \frac{1 + \gamma_{\mathrm{E}}}{s - 1}$になる。他方、同じく$\operatorname{Re}(s) > 1$で$\int_1^\infty (x\log x)x^{-s-1}\,dx = \frac{1}{(s - 1)^2}$と$\int_1^\infty x\cdot x^{-s-1}\,dx = \frac{1}{s - 1}$であるから、この$2$位の極の主要部$2$項を両方打ち消すには$S_1(x)$から$x\log x - (1 + \gamma_{\mathrm{E}})x$を引けばよい（$x$軸上の$\psi(t) - t$を用いた一致$x\int_1^\infty \frac{\psi(t) - t}{t^2}\,dt = -(1 + \gamma_{\mathrm{E}})x$は誤差項付き素数定理<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->とともに<!--ex:smoothed-reduction#exr-43-1|問題 {n}.1-->[問題 43.1](../exercises/ex43.md#exr-43-1)<!--/ex-->で確かめる）。

<a id="def-43-1"></a>
> **定義 43.1（平滑化残差$G(x)$とそのメリン変換$F(s)$）**
> 1. すべての実数$x \ge 1$に対して、平滑化素数冪和の残差$G(x)$を
>
>    $$
>    G(x) := \sum_{n = 1}^{\infty} \Lambda(n)\left(\frac{x}{n} - 1\right)_+ - x\log x + (1 + \gamma_{\mathrm{E}})x
>    $$
>
>    と定め、対数座標$u \ge 0$（$x = e^u$）における関数を$g(u) := G(e^u)$とおく。
> 2. 複素平面$\mathbb{C}$上の有理型関数$F(s)$を
>
>    $$
>    F(s) := -\frac{\zeta'(s)}{\zeta(s)\,s(s - 1)} - \frac{1}{(s - 1)^2} + \frac{1 + \gamma_{\mathrm{E}}}{s - 1}
>    $$
>
>    と定める（除去可能特異点での正則補完を含む）。

この重みには2つの利点がある。第1に、固定した有界台の滑らかな窓関数$w \ge 0$（$w \not\equiv 0$）を用いる場合、窓の非負性だけでは非自明零点$\rho$におけるメリン変換の非消滅$\widetilde{w}(\rho) \ne 0$を保証できない。たとえば非負バンプ関数$w_0 \in C_c^\infty((0, \infty))$（台を狭く選んで$\widetilde{w_0}(\rho) \ne 0$とする）に対し、仮想零点$\rho = \beta + i\gamma$（$\gamma > 0$）に合わせて$a := e^{\pi/\gamma}$と定めた固定窓$w_1(y) := w_0(y) + a^\beta w_0(ay) \ge 0$を組むと、$\widetilde{w_1}(\rho) = (1 + a^{\beta - \rho})\widetilde{w_0}(\rho) = (1 + e^{-i\pi})\widetilde{w_0}(\rho) = 0$かつ共役点$\overline{\rho}$でも$\widetilde{w_1}(\overline{\rho}) = \overline{\widetilde{w_1}(\rho)} = 0$となり、共役一対の極が$\widetilde{w_1}$の零点で**同時に打ち消し合って消えてしまう**（条件$\widetilde{w}(\rho) \ne 0$の役割は<!--ex:smoothed-reduction#exr-43-1|問題 {n}.1-->[問題 43.1](../exercises/ex43.md#exr-43-1)<!--/ex--> (2)でも詳しく調べる）。これに対し本核$\frac{1}{s(s - 1)}$（$s = 0, 1$に単純極をもつ有理型関数）は**複素平面上に零点を1つももたず**<!--mn:mn-43-1-->、非自明零点の極を取りこぼさない。第2に、固定した垂直線$\operatorname{Re}(s) = \sigma$上で$\lvert t\rvert \to \infty$のとき$\frac{1}{s(s - 1)} = O_\sigma(\lvert t\rvert^{-2})$で減衰する。

::: margin mn-43-1 | 零点を持たない核の利点 | 複素平面上に零点を1つももたず
一般の滑らかな重み$w$では、そのメリン変換$\widetilde{w}(s)$が非自明零点$\rho$で偶然$0$になる（$\widetilde{w}(\rho) = 0$）とき極が消えて検出できません。$\frac{1}{s(s - 1)}$は$\mathbb{C}$上に零点を持たないため、非自明零点の極がすべて残ります。
:::

<a id="lem-43-1"></a>
> **補題 43.1（$G(x)$の上界・メリン変換表示および$F(s)$の極・留数）**
> 1. **連続性と初等的上界**
>    $G(x)$は$[1, \infty)$上の実数値連続関数であり、すべての$x \ge 1$で$\lvert G(x)\rvert \le 4x^2$（したがってすべての$u \ge 0$で$\lvert g(u)\rvert \le 4e^{2u}$）を満たす。
> 2. **メリン変換と高階導関数表示**
>    $\{\operatorname{Re}(s) > 1\}$上で広義積分は絶対収束し、
>
>    $$
>    \begin{aligned}
>    F(s)
>    &= \int_1^{\infty} G(x)\,x^{-s - 1}\,dx \\
>    &= \int_0^{\infty} g(u)\,e^{-su}\,du
>    \end{aligned}
>    $$
>
>    が成り立つ。さらに任意の非負整数$j \in \mathbb{Z}_{\ge 0}$と$\operatorname{Re}(s) > 1$（とくに<!--ref:smoothed-reduction#sec-43-2|§{n}.2-->[§43.2](#sec-43-2)<!--/ref-->・<!--ref:smoothed-reduction#sec-43-3|§{n}.3-->[§43.3](#sec-43-3)<!--/ref-->で用いる$\operatorname{Re}(s) > 2$）に対し、
>
>    $$
>    A_j(s) := \frac{(-1)^j F^{(j)}(s)}{j!} = \int_0^{\infty} g(u)\,\frac{u^j e^{-su}}{j!}\,du
>    $$
>
>    が絶対収束積分として成り立つ（$j = 0$のときは$u^0 := 1$とし$A_0(s) = F(s)$）。
> 3. **$s = 1$の極相殺と全平面の極・留数構造**
>    $F(s)$は$s = 1$に除去可能特異点をもち正則に延長され、**正の実軸$(0, \infty)$上に極をもたない**。$\mathbb{C}$における$F(s)$の真の極の集合は
>
>    $$
>    P_F = Z_\xi \cup \{0\} \cup \{-2k : k \in \mathbb{N}\}
>    $$
>
>    に等しく、すべて**単純極**であって、その留数は次で与えられる：
>    - 各非自明零点$\rho \in Z_\xi$（重複度$m_\rho := \operatorname{ord}_\rho(\zeta) \ge 1$）で$\operatorname{Res}_{s = \rho} F(s) = \frac{m_\rho}{\rho(1 - \rho)} \ne 0$。
>    - 原点$s = 0$で$\operatorname{Res}_{s = 0} F(s) = \frac{\zeta'(0)}{\zeta(0)} = \log(2\pi) > 0$。
>    - 各負の偶数$s = -2k$（$k \in \mathbb{N}$）で$\operatorname{Res}_{s = -2k} F(s) = -\frac{1}{2k(2k + 1)} \ne 0$。
>
>    とくに$\theta > 0$のとき、$\{\operatorname{Re}(s) > \theta\}$における$F(s)$の極は$\operatorname{Re}(\rho) > \theta$を満たす非自明零点$\rho \in Z_\xi$のみである。

**証明.** **(1) 連続性と初等的上界.** 任意の$[1, X]$上では$n > X$の項が$0$ゆえ$S_1(x)$は有限和であり、$G$は$[1, \infty)$上連続である。すべての$n \ge 2$で$0 \le \Lambda(n) \le \log n < n$ゆえ、$x \ge 1$で

$$
\begin{aligned}
0 \le S_1(x)
&\le \sum_{2 \le n \le x} n\left(\frac{x}{n} - 1\right) \\
&\le x\lfloor x\rfloor \le x^2
\end{aligned}
$$

が成り立つ。$x \ge 1$で$0 \le x\log x < x^2$、また$0 < \gamma_{\mathrm{E}} < 1$（<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)）より$0 < (1 + \gamma_{\mathrm{E}})x < 2x^2$ゆえ、$\lvert G(x)\rvert \le 4x^2$すなわち$\lvert g(u)\rvert \le 4e^{2u}$を得る。

**(2) メリン変換と高階導関数表示.** 続いて$\{\operatorname{Re}(s) > 1\}$における積分表示と微分を3段階で確認する。

**各項のメリン積分と項別交換.** $\sigma := \operatorname{Re}(s) > 1$をとる。各$n \ge 2$で$(x/n - 1)_+$は$x \le n$で$0$ゆえ、

$$
\begin{aligned}
\int_1^{\infty} \left(\frac{x}{n} - 1\right)_+ x^{-s - 1}\,dx
&= \int_n^{\infty} \left(\frac{x}{n} - 1\right) x^{-s - 1}\,dx \\
&= \left[\frac{x^{1 - s}}{n(1 - s)} - \frac{x^{-s}}{-s}\right]_n^{\infty} \\
&= \frac{n^{-s}}{s(s - 1)}
\end{aligned}
$$

である。(1)で見た通り任意の$[1, X]$上では$n > X$の項が$0$となって級数は有限和（とくに一様収束）に帰着し、また$[1, \infty)$上で絶対値を付けた各項の積分は$\frac{\Lambda(n)}{\sigma(\sigma - 1)n^\sigma}$となって<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)より$n$に関する和が収束し$\sum_{n=1}^\infty \Lambda(n)n^{-s} = -\frac{\zeta'(s)}{\zeta(s)}$が成り立つため、<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->より和と積分を交換して

$$
\int_1^{\infty} S_1(x)\,x^{-s - 1}\,dx = -\frac{\zeta'(s)}{\zeta(s)\,s(s - 1)}
$$

を得る。

**主項の積分と対数座標変換.** 主項側は部分積分により

$$
\begin{aligned}
\int_1^{\infty} (-x\log x)\,x^{-s - 1}\,dx
&= -\frac{1}{(s - 1)^2}, \\
\int_1^{\infty} (1 + \gamma_{\mathrm{E}})x\cdot x^{-s - 1}\,dx
&= \frac{1 + \gamma_{\mathrm{E}}}{s - 1}
\end{aligned}
$$

となるから、足し合わせて置換$x = e^u$（$dx/x = du$）を行えば$F(s) = \int_1^\infty G(x)x^{-s - 1}\,dx = \int_0^\infty g(u)e^{-su}\,du$を得る。

**チェビシェフ評価による保証範囲の拡大と積分記号下の高階微分.** (1)の粗い上界$\lvert G(x)\rvert \le 4x^2$だけから保証できる絶対収束の範囲は$\operatorname{Re}(s) > 2$にとどまるため、ここでチェビシェフ評価$\psi(t) = O(t)$へ切り替える。$S_1(x) = x\int_1^x \psi(t)t^{-2}\,dt$から$S_1(x) = O(x\log x + x)$、ゆえに$\lvert g(u)\rvert \le C_0(1 + u)e^u$（$u \ge 0$）が成り立つ。$\{\operatorname{Re}(s) > 1\}$内の任意の非空コンパクト集合$K$に対し$\sigma_0 := \min_{s \in K}\operatorname{Re}(s) > 1$とおくと、すべての$s \in K$（とくに$\operatorname{Re}(s) \ge \sigma_0 > 1$）と$j \in \mathbb{Z}_{\ge 0}$で

$$
\left\lvert g(u)\frac{u^j e^{-su}}{j!}\right\rvert
\le C_0(1 + u)\frac{u^j}{j!}\,e^{-(\sigma_0 - 1)u}
$$

が$[0, \infty)$上で可積分である。よって<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->より、任意の$j \in \mathbb{Z}_{\ge 0}$と$\operatorname{Re}(s) > 1$で積分記号下微分により$A_j(s)$の表示が絶対収束積分として成り立つ。

**(3) $s = 1$の極相殺と全平面の極・留数構造.** ここで積分表示を離れて有理型関数$F(s)$の式そのものへ移り、$s = 1$の極が消えて「正の実軸$(0, \infty)$上に極がなく、すべての非自明零点$\rho \in Z_\xi$が非零留数の単純極として残る」ことを順に確定する。

**有理型性と$s = 1$まわりのローラン主要部.** <!--ref:continuation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->より$\zeta(s)$は$\mathbb{C} \setminus \{1\}$上正則・$s = 1$に単純極をもつ有理型関数ゆえ、<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref--> (1)から$F(s)$も$\mathbb{C}$上の有理型関数である。まず<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)より、$I(s) := \int_1^\infty \{x\}x^{-s - 1}\,dx$は$\{\operatorname{Re}(s) > 0\}$上正則であり、$h(s) := (s - 1)\zeta(s) = s - s(s - 1)I(s)$は$\{\operatorname{Re}(s) > 0\}$上正則かつ$h(1) = 1 \ne 0$を満たす。積の微分と<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)の$\gamma_{\mathrm{E}} = 1 - I(1)$から$h'(1) = 1 - I(1) = \gamma_{\mathrm{E}}$であるため、$h(s) \ne 0$かつ$s \ne 0$なる$s = 1$の穿孔近傍で$-\frac{\zeta'(s)}{\zeta(s)} = \frac{1}{s - 1} - \frac{h'(s)}{h(s)} = \frac{1}{s - 1} - \gamma_{\mathrm{E}} + O(s - 1)$が成り立つ。これに$\frac{1}{s} = 1 - (s - 1) + O\bigl((s - 1)^2\bigr)$を掛ければ、<!--ref:landau-positivity#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-landau-positivity-and-oscillation.md#thm-42-2)<!--/ref-->で用いた展開

$$
-\frac{\zeta'(s)}{s\zeta(s)} = \frac{1}{s - 1} - (1 + \gamma_{\mathrm{E}}) + O(s - 1) \qquad (s \to 1)
$$

が再現され、両辺を$s - 1$で割ることで$s = 1$の穿孔近傍における2位の極の主要部

$$
-\frac{\zeta'(s)}{\zeta(s)\,s(s - 1)}
= \frac{1}{(s - 1)^2} - \frac{1 + \gamma_{\mathrm{E}}}{s - 1} + O(1) \qquad (s \to 1)
$$

が確定する。

**2次・1次主要部の相殺と除去可能性.** <!--ref:smoothed-reduction#def-43-1|定義 {n}.1-->[定義 43.1](#def-43-1)<!--/ref-->の第2・第3項により**主部の2次と1次の項がそれぞれ消える**<!--mn:mn-43-2-->ため、$F(s) = O(1)$（$s \to 1$）となり、<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (1)より$s = 1$は除去可能特異点となる。

::: margin mn-43-2 | 主部の相殺の仕組み | 主部の2次と1次の項がそれぞれ消える
核に$1/(s - 1)$があるために$-\zeta'(s)/(s\zeta(s))$の単純極が$s = 1$で2位の極になり、主要部に$(s - 1)^{-2}$の項と$(s - 1)^{-1}$の項が現れます。主部の2次の項を消す$-1/(s - 1)^2$が$G(x)$の$-x\log x$に対応し、1次の項を消す$+\frac{1 + \gamma_{\mathrm{E}}}{s - 1}$が$+(1 + \gamma_{\mathrm{E}})x$に対応しています。
:::

**正の実軸の無極性と他の全単純極の留数.** 他の極候補を点検する。正の実軸$\sigma \in (0, \infty) \setminus \{1\}$では$\zeta(\sigma) \ne 0$かつ正則で$s(s - 1) \ne 0$ゆえ極はない。原点$s = 0$では$\zeta(0) = -\frac{1}{2} \ne 0$（<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref--> (1)）と$\frac{\zeta'(0)}{\zeta(0)} = \log(2\pi) > 0$（<!--ref:explicit-formula#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-explicit-formula-and-spectrum.md#lem-27-1)<!--/ref--> (1)）より単純極で、<!--ref:residues#prop-9-1|第{n}章 命題 {n}.1-->[第9章 命題 9.1](./ch09-laurent-series-and-residues.md#prop-9-1)<!--/ref--> (2)から$\operatorname{Res}_{s = 0} F(s) = \frac{\zeta'(0)}{\zeta(0)} = \log(2\pi) > 0$である。

負の偶数$s = -2k$（$k \in \mathbb{N}$）は<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref--> (2)より$\zeta$の単純零点ゆえ$F$の単純極で、留数は$\frac{-1}{(-2k)(-2k - 1)} = -\frac{1}{2k(2k + 1)} \ne 0$となる。各非自明零点$\rho \in Z_\xi$（$\rho \notin \{0, 1\}$）も同様に単純極で、留数は$-\frac{m_\rho}{\rho(\rho - 1)} = \frac{m_\rho}{\rho(1 - \rho)} \ne 0$である。それ以外の点では$F$は正則である。$\blacksquare$

<!--ref:smoothed-reduction#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref-->と<!--ref:landau-positivity#cor-42-1|第{n}章 系 {n}.1-->[第42章 系 42.1](./ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref--> (3)を合わせると、十分大きなすべての$x$における$G(x)$の片側上界から無零点性が直ちに従う。

<a id="prop-43-1"></a>
> **命題 43.1（十分大きなすべての$x$における$G(x)$の片側上界からの無零点帰着）**
> 定数$\theta \in (0, 1)$、$C > 0$、$X_0 \ge 1$が存在して、**すべての実数$x \ge X_0$**に対して片側上界
>
> $$
> G(x) \le C x^\theta
> $$
>
> が成り立つならば、$\zeta(s)$は開半平面$\{\operatorname{Re}(s) > \theta\}$に零点をもたない（$\Theta \le \theta$）。とくに$\theta = \frac{1}{2}$で成り立つか、または任意の$\theta \in (\frac{1}{2}, 1)$ごとに（定数$C = C_\theta > 0$および$X_0 = X_{0,\theta} \ge 1$は$\theta$に応じて変わってよい）成り立てば、リーマン予想（$\Theta = \frac{1}{2}$）が従う。

**証明.** <!--ref:smoothed-reduction#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (1)〜(3)より、実数値関数$G \in \mathrm{PC}_{\mathrm{loc}}([1, \infty))$のメリン型積分$F(s)$は$\{\operatorname{Re}(s) > 1\}$で絶対収束し、$\{\operatorname{Re}(s) > \theta\}$上の有理型関数へ解析接続され、実軸$(0, \infty)$とくに$(\theta, \infty)$上に極をもたない。よって<!--ref:landau-positivity#cor-42-1|第{n}章 系 {n}.1-->[第42章 系 42.1](./ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref--> (3)により$F(s)$は$\{\operatorname{Re}(s) > \theta\}$に極をもたず、<!--ref:smoothed-reduction#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (3)と合わせて$\{\operatorname{Re}(s) > \theta\}$に$\zeta(s)$の零点は存在しない。$\blacksquare$

なお、<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->および<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->で予告した「固定した非負の滑らかな重み$w \in C_c^\infty((0, \infty))$による片側帰着で零点を取りこぼさないための条件$\widetilde{w}(\rho) \ne 0$（および一般の有界台へのスケール変換）」は<!--ex:smoothed-reduction#exr-43-1|問題 {n}.1-->[問題 43.1](../exercises/ex43.md#exr-43-1)<!--/ex--> (2)で回収し、さらにそこから一歩進めて、すべての$w \in C_c^\infty((0, \infty))$にわたる両側誤差評価$O_{w, \varepsilon}(x^{1/2 + \varepsilon})$とリーマン予想の同値性も同問で学ぶ。

<!--ref:smoothed-reduction#prop-43-1|命題 {n}.1-->[命題 43.1](#prop-43-1)<!--/ref-->は半直線$[X_0, \infty)$全域で同じ残差$G(x)$が上から抑えられる基本形を述べたものである（なお十分大きなすべての実数$x$で片側上界を扱う短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の主経路<!--ch:dirichlet-grh..quadratic-twist-reduction,main-inequality..grh-rh-completion-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)・[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->では$G(x)$とは別の重み付き残差を用いるため、2系統の厳密な比較は<!--ref:smoothed-reduction#col-43-01|章末余白コラム-->[章末余白コラム](#col-43-01)<!--/ref-->および<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->にまとめる）。これに対し、本章で追う解説[`[Rub26]`](../references/bibliography.md#bib-rub26) ゼータ版 Part II §1の枠組みでは、任意に大きい$Y$に対する**長い窓区間$[Y, Y^{3/2}]$内のすべての実数$x$**だけで$G(x) \le C x^\theta$を仮定する。今の残差$G(x)$には窓$[Y, Y^{3/2}]$の外側（$1 \le x < Y$および$x > Y^{3/2}$）で片側上界の保証がなく、<!--ref:smoothed-reduction#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (1)の粗い評価$\lvert G(x)\rvert \le 4x^2$しか使えないため、$[1, \infty)$全域で$C_1 x^\theta - G(x) \ge 0$を作る<!--ref:smoothed-reduction#prop-43-1|命題 {n}.1-->[命題 43.1](#prop-43-1)<!--/ref-->はそのままでは使えない。だからこそ次節では、メリン変換の高階微分によって**積分の重みをこの窓の内部へ集中させる**。

---

<a id="sec-43-2"></a>
## §43.2 長い窓と積分の集中

::: prereq
### オイラーのガンマ積分 | <!--ref:gamma-function#lem-12-1|第{n}章 §{n}.1 補題 {n}.1-->[第12章 §12.1 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->
$a > 0,\ j \in \mathbb{Z}_{\ge 0}$に対する置換$t = au$による積分値$\int_0^\infty \frac{u^j e^{-au}}{j!}\,du = a^{-(j + 1)}$。

### 平滑化残差$G(x)$の高階導関数表示と$F(s)$の極・留数 | <!--ref:smoothed-reduction#def-43-1|§{n}.1 定義 {n}.1-->[§43.1 定義 43.1](#def-43-1)<!--/ref-->・<!--ref:smoothed-reduction#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref-->
$g(u) = G(e^u)$に対する$\lvert g(u)\rvert \le 4e^{2u}$、および$A_j(s) = \int_0^\infty g(u)\frac{u^j e^{-su}}{j!}\,du$（$\operatorname{Re}(s) > 1$）。
:::

「ある発散点列$x_k \to \infty$上で$G(x_k) \le C x_k^\theta$」という条件と、「任意に大きい実数スケール$Y$に対する長い窓区間$[Y, Y^{3/2}]$内のすべての実数$x$で$G(x) \le C x^\theta$」という条件を厳密に区別しよう。単一波モデルで見れば分かるように、$\operatorname{Re}(\rho) > \theta$で大きく振動していても、波が負の谷を向く点列$x_k$だけを選べば点列上の上界は満たされてしまう。また対数幅$\log 2$が固定された定数比窓$[Y, 2Y]$では、低周波の波が窓全体で負の谷に潜み続けられる（<!--ex:smoothed-reduction#exr-43-2|問題 {n}.2-->[問題 43.2](../exercises/ex43.md#exr-43-2)<!--/ex--> (2)）。これに対し長い窓区間全体の上界は**ある発散点列上での上界とはまったく別物である**<!--mn:mn-43-3-->。とはいえ、実際の$g(u)$には無数の非自明零点の波が重なっているため、ある特定の窓$[U, \frac{3}{2}U]$の中で複数の波が干渉・同時消去して山を潰していないかを波形から直接見抜くことはできない。

::: margin mn-43-3 | 窓区間と離散点列の差 | ある発散点列上での上界とはまったく別物である
全実数$x \ge 1$上の関数$G(x)$に対する$x$軸の窓区間$[Y, Y^{3/2}]$を対数座標$u = \log x$で見ると、左端$U := \log Y$の対数窓$[U, \frac{3}{2}U]$に対応し、長さ$\frac{1}{2}U$は$Y \to \infty$とともに無限大へ広がります。これに対し定数比窓$[Y, 2Y]$は対数幅$\log 2$が一定のままなので、今回の高階微分の証明はそのままでは通りません。
:::

直観を確かめるため、<!--ref:smoothed-reduction#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (3)に現れた単純零点$\rho$での$F(s)$の単純極の留数$\frac{1}{\rho(1 - \rho)}$に着目した単一共役対モデルを見よう。$\rho = \beta + i\tau$と共役$\overline{\rho}$の1対だけを取り出して寄与を$x^{1/2}$で割り、対数座標$u = \log x$で表すと（$\beta \ge \frac{1}{2}$、臨界線上$\beta = \frac{1}{2}$も比較用に許す；$\tau > 0$は教材用の仮値であり、実際の零点の存在を主張しない）

$$
\begin{aligned}
W(u)
&:= 2\exp\!\left(\left(\beta - \frac{1}{2}\right)u\right)\operatorname{Re}\!\left[\frac{\exp(i\tau u)}{\rho(1 - \rho)}\right] \\
&= A(u)\cos(\tau u - \phi)
\end{aligned}
$$

になる（ただし$A(u) := \frac{2\exp((\beta - 1/2)u)}{\lvert\rho(1 - \rho)\rvert}$、$\phi := \arg(\rho(1 - \rho))$）。ここで位相$\tau u - \phi$をもつのは実部をとる前の複素数$\frac{\exp(i\tau u)}{\rho(1 - \rho)}$であり、実数値関数である実部自体に位相があるわけではない。$\cos(\tau u - \phi) = 1$となる点（位相の山）は$\beta > \frac{1}{2}$のとき振幅$A(u)$の単調増加により$W(u)$自体の極大点とはわずかにずれる。下の図解で、この仮想1対モデルの挙動を観察できるが、他の無数の零点や他項の相殺を含む$G(x)$本体の証明ではない。厳密な証明は本節の補題と<!--ref:smoothed-reduction#sec-43-3|§{n}.3-->[§43.3](#sec-43-3)<!--/ref-->で行う。

<a id="fig-43-01"></a>
::: figure fig-43-01 対話型図解 43.1：仮想の零点と片側上界
既定の$\beta = 0.75$と「臨界線上（$\beta = 0.50$）」を切り替え、$\beta > \frac{1}{2}$では窓左端$U$を広げるほど振幅$A(u)$が増えて閾値$1/A(u)$が下がり、窓内の位相の山$u^*$で基準化波$\cos(\tau u - \phi)$が閾値を超えやすくなる様子を確かめよう。「山なし窓」や「山で 1 以下」のプリセットでも見られる通り、単一の窓や単一対だけでは超過や無零点性を結論できないため、厳密な証明は続く<!--ref:smoothed-reduction#lem-43-2|補題 {n}.2-->[補題 43.2](#lem-43-2)<!--/ref-->と<!--ref:smoothed-reduction#thm-43-1|定理 {n}.1-->[定理 43.1](#thm-43-1)<!--/ref-->の高階微分法で行う。
:::

では、なぜ高階微分$A_j(s) = \int_0^\infty g(u)\frac{u^j e^{-su}}{j!}\,du$（$\operatorname{Re}(s) = \sigma > 2$）が要るのかを、微分しない場合と比べて確かめよう。$\sigma > 2$での$j = 0$のメリン積分$A_0(\sigma) = \int_0^\infty g(u)e^{-\sigma u}\,du$に窓外の粗い上界$\lvert g(u)\rvert \le 4e^{2u}$（<!--ref:smoothed-reduction#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (1)）を当てると、任意の$\sigma > 2$で優関数の重み$e^{-(\sigma - 2)u}$（たとえば$\sigma = 3$では$e^{-u}$）が左端$u = 0$で最大値$1$をとる単調減少関数になる。そのため遠い窓$[U, \frac{3}{2}U]$（たとえば$U = 100$）の内部で$g(u)$をどれほど小さく抑えても、情報のない左側の窓外区間$[0, 100)$からの粗い寄与（$\sigma = 3$で$\int_0^{100} 4e^{-u}\,du \approx 4$）に埋もれてしまい、$\sigma > 2$でこの粗い上界をそのまま当てる方法では$\sigma$をどう選んでも窓外を切り落とせない。

これに対し正の整数$j \in \mathbb{N}$をとって$s$で$j$回微分すると因子$\frac{u^j}{j!}$が加わり、$u = 0$付近を強く抑えて$u \to \infty$も指数的に減衰させる山型の重み$k_j(u) := \frac{u^j e^{-(\sigma - 2)u}}{j!}$が現れる。この重みは$u_* = \frac{j}{\sigma - 2} > 0$で唯一の最大値をとる。たとえば$\sigma = 3$（ピーク$u_* = j$）で半分の位置$u = \frac{1}{2}j$との比を比べると$\frac{k_j(j/2)}{k_j(j)} = (\frac{1}{2}e^{1/2})^j \approx (0.824)^j$となり、$j = 1$では$0.824$でも$j = 40$では約$4.4 \times 10^{-4}$へと**階数$j$に関して指数的に減衰**する。そこで階数$j$を$\frac{5}{4}(\sigma - 2)U$に最も近い整数にとれば、ピーク$u_* \approx \frac{5}{4}U$が窓$[U, \frac{3}{2}U]$の中央に据わり、全区間$[0, \infty)$の積分値$(\sigma - 2)^{-(j + 1)}$に対する窓外積分の比が$j$に関して指数的に小さく抑えられる。

<a id="lem-43-2"></a>
> **補題 43.2（関数$v e^{1 - v}$によるガンマ積分の指数尾部評価）**
> 関数$\phi(v) := v e^{1 - v}$（$v \ge 0$）を考える。
>
> 1. $\phi(v)$は$[0, 1]$で狭義単調増加、$[1, \infty)$で狭義単調減少であり、$v = 1$で唯一の最大値$\phi(1) = 1$をとる。よって
>
>    $$
>    \eta := \max\!\left(\phi\!\left(\frac{17}{20}\right),\, \phi\!\left(\frac{23}{20}\right)\right)
>    $$
>
>    は$0 < \eta < 1$を満たす絶対定数である。
> 2. 任意の実数$\sigma > 2$と$Y \ge \exp\!\bigl(\frac{12}{\sigma - 2}\bigr)$（$U := \log Y \ge \frac{12}{\sigma - 2}$）に対し、$\frac{5}{4}(\sigma - 2)U$に最も近い整数$j$（半整数では切上げ・切下げのいずれでもよく、$\lvert j - \frac{5}{4}(\sigma - 2)U\rvert \le \frac{1}{2}$かつ$j \ge 15$）をとる。このとき窓外領域$E_U := [0, U) \cup (\frac{3}{2}U, \infty)$上の積分は、$\sigma, Y, j$に依らない絶対定数$K_\eta > 0$および$c := \log\!\bigl(\frac{1 + \eta}{2\eta}\bigr) > 0$（$\frac{2\eta}{1 + \eta} = e^{-c} \in (0, 1)$）により
>
>    $$
>    \int_{E_U} \frac{u^j e^{-(\sigma - 2)u}}{j!}\,du
>    \le \frac{K_\eta}{\sigma - 2}\bigl(e^c(\sigma - 2)\bigr)^{-j}
>    $$
>
>    と評価される。

**証明.** **(1)** $\phi'(v) = (1 - v)e^{1 - v}$より、$0 < v < 1$で増加、$v > 1$で減少、$\phi(1) = 1$である。$\frac{17}{20} < 1 < \frac{23}{20}$ゆえ$0 < \eta < 1$であり、$\frac{2\eta}{1 + \eta} < 1$すなわち$c > 0$が従う。

**(2)** $(\sigma - 2)U \ge 12$より$\frac{1}{2} \le \frac{1}{24}(\sigma - 2)U$ゆえ、$\lvert j - \frac{5}{4}(\sigma - 2)U\rvert \le \frac{1}{2}$から

$$
\frac{29}{24}(\sigma - 2)U \le j \le \frac{31}{24}(\sigma - 2)U
$$

を得る（とくに$j \ge \frac{29}{24}\cdot 12 = 14.5$より$j \ge 15$）。変数変換$v := \frac{(\sigma - 2)u}{j}$（$du = \frac{j}{\sigma - 2}\,dv$）を行うと、窓の両端の像は

$$
\begin{aligned}
v_1 &:= \frac{(\sigma - 2)U}{j} \le \frac{24}{29} < \frac{17}{20}, \\
v_2 &:= \frac{3(\sigma - 2)U}{2j} \ge \frac{36}{31} > \frac{23}{20}
\end{aligned}
$$

を満たすため、$E_U$の像$V_U := [0, v_1) \cup (v_2, \infty)$は$[0, \frac{17}{20}] \cup [\frac{23}{20}, \infty)$に含まれ、すべての$v \in V_U$で$\phi(v) \le \eta$が成り立つ。

$u^j e^{-(\sigma - 2)u} = \bigl(\frac{j}{e(\sigma - 2)}\bigr)^j \phi(v)^j$と全区間公式$\int_0^\infty \frac{u^j e^{-(\sigma - 2)u}}{j!}\,du = (\sigma - 2)^{-(j + 1)}$（<!--ref:gamma-function#lem-12-1|第{n}章 補題 {n}.1-->[第12章 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->）の比をとると、定数因子が約分され

$$
\frac{\displaystyle \int_{E_U} \frac{u^j e^{-(\sigma - 2)u}}{j!}\,du}{\displaystyle (\sigma - 2)^{-(j + 1)}}
= \frac{\displaystyle \int_{V_U} \phi(v)^j\,dv}{\displaystyle \int_0^{\infty} \phi(v)^j\,dv}
$$

となる。分子は$\int_0^\infty \phi(v)\,dv = e$より$\int_{V_U} \phi(v)^j\,dv \le \eta^{j - 1}\int_0^\infty \phi(v)\,dv = \frac{e}{\eta}\eta^j$と抑えられる。一方$\phi(1) = 1 > \frac{1 + \eta}{2}$と連続性から定数$\delta_\eta \in (0, 1)$を選び、$[1 - \delta_\eta, 1 + \delta_\eta]$上で$\phi(v) \ge \frac{1 + \eta}{2}$とできるため、分母は$2\delta_\eta\bigl(\frac{1 + \eta}{2}\bigr)^j$以上で下から抑えられる。よって$K_\eta := \frac{e}{2\eta\delta_\eta} > 0$とおけば主張を得る。$\blacksquare$

次節ではこの指数尾部評価をコーシーの評価式および極の孤立性と組み合わせ、長い窓区間$[Y, Y^{3/2}]$の上界から無零点性を導く。

---

<a id="sec-43-3"></a>
## §43.3 長い窓から無零点性を導く

::: prereq
### コーシーの評価式（高階導関数の上界） | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
閉円板$\overline{D(z_0, r)}$を含む開集合上で正則な関数$f$と$M(r) := \max_{\lvert w - z_0\rvert = r}\lvert f(w)\rvert$に対する$\frac{\lvert f^{(j)}(z_0)\rvert}{j!} \le M(r) r^{-j}$（<!--ref:cauchy-integral#thm-7-5|定理 {n}.5-->[定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (3)）。

### 除去可能特異点と有理型関数の極の孤立性 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
孤立特異点の穿孔近傍で有界な関数の正則補完、およびコンパクト集合と極集合$P_F$の交わりが有限集合であること（<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (1)）。

### ガンマ積分と非自明零点の対称性・上限$\Theta$ | <!--ref:gamma-function#lem-12-1|第{n}章 補題 {n}.1-->[第12章 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->・<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#def-17-3|定義 {n}.3-->[定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->
ガンマ積分値$\int_0^\infty \frac{u^j e^{-au}}{j!}\,du = a^{-(j + 1)}$、非自明零点の共役対称性、および上限$\Theta$。

### 平滑化残差$G(x)$の性質と窓外の指数尾部評価 | <!--ref:smoothed-reduction#def-43-1|§{n}.1 定義 {n}.1-->[§43.1 定義 43.1](#def-43-1)<!--/ref-->・<!--ref:smoothed-reduction#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref-->・<!--ref:smoothed-reduction#lem-43-2|§{n}.2 補題 {n}.2-->[§43.2 補題 43.2](#lem-43-2)<!--/ref-->
$\lvert g(u)\rvert \le 4e^{2u}$、高階導関数積分表示$A_j(s)$、極集合$P_F$と非零留数、および<!--ref:smoothed-reduction#lem-43-2|補題 {n}.2-->[補題 43.2](#lem-43-2)<!--/ref-->の窓外評価。
:::

いよいよ長い窓区間$[Y, Y^{3/2}]$の片側上界から$\{\operatorname{Re}(s) > \theta\}$の無零点性を導く主定理を証明する。以下の命題自体は上界を証明するものではなく、「仮定の片側上界が成り立てば無零点性が従う」という含意を未証明の予想なしに確立する帰着定理である。

<a id="thm-43-1"></a>
> **定理 43.1（長い窓区間$[Y, Y^{3/2}]$の片側上界からの無零点帰着）**
> 定数$\theta \in (0, 1)$および同一の定数$C > 0$が存在し、任意に大きい実数$Y$に対して（すなわち任意の$Y_0 \ge 1$に対してある実数$Y \ge Y_0$が存在して）、閉区間$[Y, Y^{3/2}]$に属する**すべての**実数$x \in [Y, Y^{3/2}]$につき片側上界
>
> $$
> G(x) \le C x^\theta
> $$
>
> が成り立つと仮定する。このとき、リーマンゼータ関数$\zeta(s)$は開半平面$\{\operatorname{Re}(s) > \theta\}$に零点をもたない（すなわち$\Theta \le \theta$）。とくに$\theta = \frac{1}{2}$で成り立つか、または任意の$\theta \in (\frac{1}{2}, 1)$ごとに（定数$C = C_\theta > 0$は$\theta$に依存してよいが$Y$には依らないとして）成り立てば、リーマン予想（$\Theta = \frac{1}{2}$）が従う。

**証明.** 以下、極の記号は素数$p$と区別して$z, z_*, z', z'', z_1$等で表す。

**ステップ1（正部分$g_+$による$\lvert A_j(\sigma + it)\rvert + A_j(\sigma)$の片側評価）.** この段で解く最初の難所は、片側上界$g(u) \le C e^{\theta u}$が正の側$g_+(u) := \max(g(u), 0)$しか縛らないのに対し、複素点$\sigma + it$の積分では複素位相因子（下の$\omega e^{-itu}$）の実部が負になるとき未知の谷$g(u) < 0$が正の寄与に化け得る点である。そこで実軸上の$A_j(\sigma)$を足して位相係数を非負化する。任意の実数$\sigma > 2$、$t \in \mathbb{R}$、$j \in \mathbb{Z}_{\ge 0}$をとる。$\lvert\omega\rvert = 1$なる複素数$\omega$（$A_j(\sigma + it) = 0$なら$\omega = 1$、非零なら$\overline{A_j(\sigma + it)} / \lvert A_j(\sigma + it)\rvert$）を選べば、$\lvert A_j(\sigma + it)\rvert = \operatorname{Re}\bigl(\omega A_j(\sigma + it)\bigr)$となる。$g(u)$と$\frac{u^j e^{-\sigma u}}{j!}$は実数値ゆえ、<!--ref:smoothed-reduction#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (2)より

$$
\begin{aligned}
\lvert A_j(\sigma + it)\rvert + A_j(\sigma)
&= \int_0^{\infty} g(u)\,\bigl(1 + \operatorname{Re}(\omega e^{-itu})\bigr) \\
&\qquad \times \frac{u^j e^{-\sigma u}}{j!}\,du
\end{aligned}
$$

を得る。ここで$0 \le 1 + \operatorname{Re}(\omega e^{-itu}) \le 2$かつ$g(u) \le g_+(u)$（$\ge 0$）であるため、すべての$t \in \mathbb{R}$で

$$
\lvert A_j(\sigma + it)\rvert + A_j(\sigma)
\le 2\int_0^{\infty} g_+(u)\,\frac{u^j e^{-\sigma u}}{j!}\,du
$$

が成り立つ。

**ステップ2（実中心$\sigma > 2$の固定と窓$Y$からの階数$j$の選択）.** 次の転換点は、窓$[U, \frac{3}{2}U]$の外側に残る粗い上界$4e^{2u}$を<!--ref:smoothed-reduction#lem-43-2|補題 {n}.2-->[補題 43.2](#lem-43-2)<!--/ref-->の指数減衰$e^{-cj}$で押し潰し、窓内と同じ底$(\sigma - \theta)^{-j}$に揃え込むことである。まず実中心と窓スケールを決め、上の右辺を窓内外に分けて評価する。

**実中心の固定と階数の選択.** <!--ref:smoothed-reduction#lem-43-2|補題 {n}.2-->[補題 43.2](#lem-43-2)<!--/ref--> (2)の絶対定数$c > 0$に対し$e^c(\sigma - 2) > \sigma - \theta$、すなわち$\sigma > 2 + \frac{2 - \theta}{e^c - 1}$を満たす実数$\sigma > 2$を1つ選んで**以後固定**する。次に仮定より、$\sigma$に応じて$Y \ge \exp\!\bigl(\frac{12}{\sigma - 2}\bigr)$を満たす窓区間$[Y, Y^{3/2}]$（$U := \log Y$）を任意にとり、その窓から決まる<!--ref:smoothed-reduction#lem-43-2|補題 {n}.2-->[補題 43.2](#lem-43-2)<!--/ref--> (2)の整数$j$（$\frac{5}{4}(\sigma - 2)U$に最も近い整数）を選ぶ。

**窓内$[U, \frac{3}{2}U]$の評価.** 窓内$u \in [U, \frac{3}{2}U]$（$x = e^u \in [Y, Y^{3/2}]$）では、仮定より$0 \le g_+(u) \le C e^{\theta u}$であるため、$\sigma - \theta > 2 - \theta > 1$と<!--ref:gamma-function#lem-12-1|第{n}章 補題 {n}.1-->[第12章 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->から

$$
\begin{aligned}
\int_U^{\frac{3}{2}U} g_+(u)\,\frac{u^j e^{-\sigma u}}{j!}\,du
&\le C\int_0^{\infty} \frac{u^j e^{-(\sigma - \theta)u}}{j!}\,du \\
&= \frac{C}{(\sigma - \theta)^{j + 1}}
\end{aligned}
$$

を得る。

**窓外$E_U$の評価と統合.** 一方、窓外$E_U = [0, U) \cup (\frac{3}{2}U, \infty)$は小さい$u$の区間$[0, U)$（$1 \le x < Y$）と大きい$u$の区間$(\frac{3}{2}U, \infty)$の双方を含むが、<!--ref:smoothed-reduction#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (1)よりすべての$u \ge 0$で$0 \le g_+(u) \le \lvert g(u)\rvert \le 4e^{2u}$が成り立つ。よって<!--ref:smoothed-reduction#lem-43-2|補題 {n}.2-->[補題 43.2](#lem-43-2)<!--/ref--> (2)と$e^c(\sigma - 2) > \sigma - \theta$から

$$
\begin{aligned}
\int_{E_U} g_+(u)\,\frac{u^j e^{-\sigma u}}{j!}\,du
&\le 4\int_{E_U} \frac{u^j e^{-(\sigma - 2)u}}{j!}\,du \\
&\le \frac{4K_\eta}{\sigma - 2}\bigl(e^c(\sigma - 2)\bigr)^{-j} \\
&\le \frac{4K_\eta}{\sigma - 2}(\sigma - \theta)^{-j}
\end{aligned}
$$

が従う。以上をステップ1へ戻せば、同一の$C$と固定した$\sigma$から定まる定数$C_1 := \frac{2C}{\sigma - \theta} + \frac{8K_\eta}{\sigma - 2} > 0$（$Y, j, t$に非依存）に対して

$$
\lvert A_j(\sigma + it)\rvert + A_j(\sigma) \le C_1(\sigma - \theta)^{-j} \qquad (\forall t \in \mathbb{R})
$$

が成り立つ。しかも仮定の$Y$は任意に大きくとれるため、窓外の粗い上界$4e^{2u}$も窓内と同じ底$(\sigma - \theta)^{-j}$に抑え込まれたまま$j \to \infty$と発散させられる。

**ステップ3（背理法と垂直線上の中心移動による一意最近極の構成）.** 続いて積分の評価を離れ、複素平面の極の幾何へ移る。ここでの難所は、最短距離の円周上に複数の極が同時に並ぶと高階微分で位相が打ち消し合い得ることである。そこで垂直線上で中心をわずかに上へ微調整し、距離$R$未満を保ったまま唯一の最近極を分離する。

**背理法の仮定と基準半径$R$.** 背理法により、$\operatorname{Re}(\rho_1) > \theta$を満たす零点$\rho_1 = \beta_1 + i\gamma_1 \in Z_\xi \subset P_F$（$\gamma_1 \ne 0$）が存在すると仮定する。実中心$\sigma > 2$から極集合$P_F$までの距離$\operatorname{dist}(\sigma, P_F) := \inf_{z \in P_F}\lvert\sigma - z\rvert \ge \sigma - 1 > 1$を用い、本証明全体を通じて

$$
R := \min\bigl(\sigma - \theta,\, \operatorname{dist}(\sigma, P_F)\bigr) > 0
$$

とおく。

**距離$R$未満の初期中心$s_1$の選択.** ステップ4では実中心$\sigma$の無極円板$D(\sigma, R)$と移動中心$s_0$の円板の双方で共通の半径$r \in (d, R)$を使うため、$\operatorname{dist}(s_1, P_F) < R$を満たす点$s_1 = \sigma + it_1$（$t_1 \ne 0$）を選ぶ必要がある。単に$s_1 = \sigma + i\gamma_1$とおくだけでは$\operatorname{dist}(\sigma, P_F) < \sigma - \beta_1$のときに$\operatorname{dist}(s_1, P_F) < R$が保証されないため、$\operatorname{dist}(\sigma, P_F)$と$\sigma - \theta$の大小（等号の場合を含む）で2つに区分して近い極を選ぶ：

- **$\operatorname{dist}(\sigma, P_F) \ge \sigma - \theta$（よって$R = \sigma - \theta$）の場合**
  $t_1 := \gamma_1 \ne 0,\ s_1 := \sigma + it_1$とおけば$\operatorname{dist}(s_1, P_F) \le \lvert s_1 - \rho_1\rvert = \sigma - \beta_1 < \sigma - \theta = R$である。
- **$\operatorname{dist}(\sigma, P_F) < \sigma - \theta$（よって$R = \operatorname{dist}(\sigma, P_F) < \sigma - \theta$）の場合**
  $P_F$の局所有限性（<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (1)）より最短距離$R$は達成され、$\overline{D(\sigma, R)} \cap P_F$は非空な有限集合となる。その任意の元$z$は$\lvert\sigma - z\rvert = R < \sigma - \theta < \sigma$を満たす。ところが$\zeta(s)$は$(0, \infty) \setminus \{1\}$上で非零であり、$s = 1$でも$F(s)$において主部が相殺されているため（<!--ref:smoothed-reduction#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (3)）、$F$の実軸上の極は$0$と負の偶数$-2k$のみであり$\sigma$からの距離は$\ge \sigma > R$となる。ゆえに$\overline{D(\sigma, R)} \cap P_F$の元はすべて非零の虚部をもち、共役対称性（<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (3)）から虚部$\gamma_1' > 0$の極$z_1 = \beta_1' + i\gamma_1' \in \overline{D(\sigma, R)} \cap P_F$がとれる。そこで$t_1 := \frac{1}{2}\gamma_1' > 0$（$t_1 \ne 0$）、$s_1 := \sigma + it_1$とおけば

  $$
  \begin{aligned}
  \lvert s_1 - z_1\rvert^2
  &= (\sigma - \beta_1')^2 + \left(\frac{\gamma_1'}{2}\right)^2 \\
  &= R^2 - \frac{3}{4}(\gamma_1')^2 < R^2
  \end{aligned}
  $$

  より$\operatorname{dist}(s_1, P_F) < R$が満たされる。

**最近極集合$S_{\min}$における虚部の相異性.** 以下、空集合の下限は$+\infty$（$\min(a, +\infty) := a$）と規約する。$P_F$の元はすべて実部$1$以下、$\operatorname{Re}(s_1) = \sigma > 2$ゆえ任意の$z \in P_F$で$\lvert s_1 - z\rvert \ge \sigma - 1 > 1$であり、$\operatorname{dist}(s_1, P_F) < R$と$P_F$の局所有限性から$d_1 := \operatorname{dist}(s_1, P_F) \in (1, R)$が達成され、$S_{\min} := \{z \in P_F : \lvert s_1 - z\rvert = d_1\}$は非空な有限集合となる。

注意として、$P_F$全体では虚部が相異なるとは言えない（例えば負の偶数$-2k$はすべて虚部$0$である）。しかし**$s_1$から等距離$d_1$にある$S_{\min}$の元だけに限れば**、$z' = \beta' + i\gamma',\ z'' = \beta'' + i\gamma'' \in S_{\min}$で$\gamma' = \gamma''$ならば$(\sigma - \beta')^2 = (\sigma - \beta'')^2$かつ$\beta', \beta'' \le 1 < \sigma$より$\beta' = \beta''$となるため、$S_{\min}$の相異なる元の虚部はすべて相異なる。

**上方への微調整$s_0 = s_1 + i\delta$と最近極の一意化.** そこで$S_{\min}$の中で虚部が最大のただ1つの極を$z_* = \beta_* + i\gamma_*$とし、$d_2 := \inf_{z \in P_F \setminus S_{\min}}\lvert s_1 - z\rvert$とおく（空なら$+\infty$、非空なら局所有限性から最小値が達成され$d_2 > d_1$）。$\delta := \frac{1}{3}\min(R - d_1,\, d_2 - d_1) > 0$を選び、中心を垂直線に沿って上へずらした点$s_0 := s_1 + i\delta = \sigma + it_0$（$t_0 := t_1 + \delta$）をとる。この移動によって最近距離$d := \lvert s_0 - z_*\rvert$が$d_1$より縮むとは限らないが、$d < R$を保ったまま$z_*$が唯一の最近極になる：

1. $0 < \sigma - 1 \le d := \lvert s_0 - z_*\rvert \le d_1 + \delta < R \le \sigma - \theta$。
2. 任意の$z = \beta + i\gamma \in S_{\min} \setminus \{z_*\}$では$\delta > 0,\ \gamma < \gamma_*$ゆえ$\lvert s_0 - z\rvert^2 - \lvert s_0 - z_*\rvert^2 = 2\delta(\gamma_* - \gamma) > 0$、すなわち$\lvert s_0 - z\rvert > d$。
3. 任意の$z \in P_F \setminus S_{\min}$でも$\lvert s_0 - z\rvert \ge \lvert s_1 - z\rvert - \delta \ge d_2 - \delta > d_1 + \delta \ge d$。

よって他極までの距離の下限$d' := \inf_{z \in P_F \setminus \{z_*\}}\lvert s_0 - z\rvert$も（空なら$+\infty$、非空なら局所有限性より最小値が達成されて）$d' > d$を満たす。したがって$d < \min(R, d') \le \sigma - \theta$であり、$z_*$を**唯一の最近極として分離できる**<!--mn:mn-43-4-->。

::: margin mn-43-4 | 垂直線上の微調整 | 唯一の最近極として分離できる
もし$s_1$から等距離に複数の極があると、主部を1つ差し引いても同じ円周上に別の極が残ってしまいます。$s_1$から等距離にある極どうしは虚部がすべて異なるため、中心を垂直線$\operatorname{Re}(s) = \sigma$上で上へ$\delta > 0$だけ動かすと、最近距離が$d_1$より縮むとは限りませんが$R$未満を保ったまま、虚部最大の極$z_*$だけが唯一の最近極になります。
:::

**ステップ4（コーシーの評価式による矛盾）.** 最後に、実中心$\sigma$の無極円板と、唯一の最近極$z_*$だけを含む移動中心$s_0$の円板に共通の半径$r \in (d, \min(R, d'))$でコーシーの評価式を突き合わせ、ステップ2の積分評価と実中心$\sigma$でのコーシー評価を合わせた上界$O(r^{-j})$（さらに$s_0$の正則部の評価を加えた上界）と単一極の主部下界$\lvert\kappa_*\rvert d^{-(j + 1)}$との矛盾を導く。半径$r$を$d < r < \min(R, d')$（とくに$d < r < R \le \sigma - \theta$）と固定し、2つの円板上でコーシーの評価式を比べる。

**実中心$\sigma$でのコーシー評価.** 実中心$\sigma$の周りでは$D(\sigma, R)$内に$F$の極がないため、$F$は$\overline{D(\sigma, r)}$上で正則である。コーシーの評価式（<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (3)）より$M_1 := \max_{\lvert w - \sigma\rvert = r}\lvert F(w)\rvert < \infty$に対し$\lvert A_j(\sigma)\rvert \le M_1 r^{-j}$となる。ステップ2の結果（$t = t_0$）と$(\sigma - \theta)^{-j} < r^{-j}$より

$$
\begin{aligned}
\lvert A_j(s_0)\rvert
&\le \bigl(\lvert A_j(s_0)\rvert + A_j(\sigma)\bigr) + \lvert A_j(\sigma)\rvert \\
&\le C_1(\sigma - \theta)^{-j} + M_1 r^{-j} \\
&\le (C_1 + M_1) r^{-j}
\end{aligned}
$$

を得る。

**移動中心$s_0$での主部分離とコーシー評価.** 移動中心$s_0$の周りでは、$D(s_0, \min(R, d'))$内の$F$の極は単純極$z_*$のみであり、$\kappa_* := \operatorname{Res}_{s = z_*} F(s) \ne 0$（<!--ref:smoothed-reduction#lem-43-1|補題 {n}.1-->[補題 43.1](#lem-43-1)<!--/ref--> (3)）をとれば$H_*(s) := F(s) - \frac{\kappa_*}{s - z_*}$は$z_*$の穿孔近傍で有界なので<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (1)より$\overline{D(s_0, r)}$上で正則に延びる。再びコーシーの評価式より$M_2 := \max_{\lvert w - s_0\rvert = r}\lvert H_*(w)\rvert < \infty$に対し$\bigl\lvert \frac{(-1)^j H_*^{(j)}(s_0)}{j!}\bigr\rvert \le M_2 r^{-j}$が成り立つ。

**主部下界との比較と$j \to \infty$による発散.** 一方$\frac{(-1)^j}{j!}\frac{d^j}{ds^j}\bigl(\frac{\kappa_*}{s - z_*}\bigr)\big|_{s = s_0} = \frac{\kappa_*}{(s_0 - z_*)^{j + 1}}$かつ$\lvert s_0 - z_*\rvert = d$であるため、

$$
\begin{aligned}
\frac{\lvert\kappa_*\rvert}{d^{j + 1}}
&= \left\lvert A_j(s_0) - \frac{(-1)^j H_*^{(j)}(s_0)}{j!}\right\rvert \\
&\le \lvert A_j(s_0)\rvert + \left\lvert \frac{(-1)^j H_*^{(j)}(s_0)}{j!}\right\rvert \\
&\le (C_1 + M_1 + M_2) r^{-j}
\end{aligned}
$$

となり、両辺に$r^j$を掛けて

$$
\frac{\lvert\kappa_*\rvert}{d}\left(\frac{r}{d}\right)^j \le C_1 + M_1 + M_2
$$

を得る。定数$\sigma, s_0, d, r, \kappa_*, C_1, M_1, M_2$は窓の規模$Y$に依存しない。ステップ2で示した通り、仮定から任意に大きい$Y$に対応する階数$j$に沿って$j \to \infty$とできるが、$\frac{r}{d} > 1$と$\lvert\kappa_*\rvert > 0$より左辺は$+\infty$へ発散し矛盾する。ゆえに$\Theta \le \theta$が証明された。$\blacksquare$

リーマン予想の成立下（$\Theta = \frac{1}{2} = \theta$）でこの背理法がどこで止まるかを確認すると、すべての非自明零点が$\operatorname{Re}(\rho) = \frac{1}{2}$上にあり$\operatorname{Im}(\rho) \ne 0$かつ$(0, \infty)$に極がないため$R = \sigma - \frac{1}{2}$となる。すると垂直線$\operatorname{Re}(s) = \sigma$上のどの点$s_1$からも極までの距離は$\sigma - \frac{1}{2} = R$以上になり、ステップ3の$d < R$を満たす中心が作れない仕組みになっている。また固定対数幅の定数比窓$[Y, 2Y]$では窓外の指数減衰が得られない（<!--ex:smoothed-reduction#exr-43-2|問題 {n}.2-->[問題 43.2](../exercises/ex43.md#exr-43-2)<!--/ex-->）。他方、長い窓$[Y, Y^{3/2}]$（対数窓$[U, \frac{3}{2}U]$）の例である$U = 8,\ \sigma = 3,\ j = 10$（<!--ref:smoothed-reduction#lem-43-2|補題 {n}.2-->[補題 43.2](#lem-43-2)<!--/ref--> (2)の適用条件$(\sigma - 2)U \ge 12,\ j \ge 15$の手前）でもなお半分強の重みが窓外に残るため、定数比窓とは混同せず、任意に大きい$Y$に沿って$j \to \infty$とする極限議論が不可欠である（<!--ex:smoothed-reduction#exr-43-4|問題 {n}.4-->[問題 43.4](../exercises/ex43.md#exr-43-4)<!--/ex-->）。

こうして本章で築いた長い窓区間の片側帰着（<!--ref:smoothed-reduction#thm-43-1|定理 {n}.1-->[定理 43.1](#thm-43-1)<!--/ref-->）は、**第XVI部**のうち<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->で原版解説[`[Rub26]`](../references/bibliography.md#bib-rub26)が窓の各点でデータの存在を仮定する$(\mathrm{H}12)$のもと主要不等式$(M)$と評価B・評価C等からリーマン予想へ繋ぐ**比較経路**の受け皿としてここに完結する。

他方、次章<!--ch:dirichlet-characters-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)<!--/ch-->からは本書の**主経路**（[`[Ser26]`](../references/bibliography.md#bib-ser26)）に戻る。本筋では本章の長い窓定理を通らず、<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->の正値性定理を土台に、**第IX部**（<!--ch:gauss-sums-functional-eq..quadratic-twist-reduction-->[第48章](./ch48-gauss-sums-and-functional-equation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）で**十分大きなすべての実数$x$**に対する別の重み付き誤差へ目標を移し、**第XIII部〜第XV部**（<!--ch:cm-theta-behrend..grh-rh-completion-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）でその片側上界を証明する（本章の枠組みとの厳密な対比は<!--ref:smoothed-reduction#col-43-01|章末余白コラム-->[章末余白コラム](#col-43-01)<!--/ref-->参照）。その出発点となる**第VIII部**後半（<!--ch:dirichlet-characters..primes-in-progressions-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）では、まず素数を法$q$で割った余りごとに切り分けて数える。ところが、たとえば$4$で割って$1$余る自然数だけを素朴に拾い出す指示関数$f$（余り$1$で$1$、それ以外で$0$）を考えると、互いに素な$3$と$7$はどちらも$4$で割ると$3$余るのに積$21$は$1$余るため、$f(3)f(7) = 0 \cdot 0 \ne 1 = f(21)$となって乗法性が壊れてしまう。**割った余りを選び分けながら、なお<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->のオイラー積をどう生かすか**——次章<!--ch:dirichlet-characters-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)<!--/ch-->はこの問いから始まる。

---

<a id="sec-43-4"></a>
## §43.4 演習問題

---

<a id="col-43-01"></a>
::: info 章末余白コラム：2026年の解説ノートにおける原版と短縮版
#### 1. 高階微分による局所化と原版解説の長い窓帰着

レヴェント・アルポゲらの2026年のLean 4形式証明[`[Alp26]`](../references/bibliography.md#bib-alp26)に関する人間向け解説資料のうち、ルビンスタインの原版ゼータ専用解説v2[`[Rub26]`](../references/bibliography.md#bib-rub26)は、Part II §1において$\zeta(s)$単体の平滑化残差$G(x)$と長い窓区間$[Y, Y^{3/2}]$上の定数$1$の片側上界条件$(A)$（$G(x) \le x^\theta$）からの無零点帰着を提示している（本章<!--ref:smoothed-reduction#sec-43-1|§{n}.1-->[§43.1](#sec-43-1)<!--/ref-->〜<!--ref:smoothed-reduction#sec-43-3|§{n}.3-->[§43.3](#sec-43-3)<!--/ref-->の<!--ref:smoothed-reduction#thm-43-1|定理 {n}.1-->[定理 43.1](#thm-43-1)<!--/ref-->では、$Y$に依らない固定定数$C > 0$の$G(x) \le C x^\theta$へ拡張して証明した）。また同解説Part II冒頭・§3（*The reduction*）およびPart III §III.11 §7の通り、主要不等式$(M)$は原版から引用されており、長い窓の各点$x$でそれぞれデータを選べ、同じ$x$で必要な条件が同時に成り立つとする仮定$(\mathrm{H}12)$のもとで$(M)$と評価B・評価C（Estimate B, Estimate C；評価Cは同データ下のTheorem III.2.1の帰結）等を併せて長い窓の条件$(A)$が導かれる（Part II §§4–5、詳細は<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->参照）。全半直線$[X_0, \infty)$での非負性が仮定されない代わりに、メリン変換の高階微分$A_j(s)$の階数$j$を対数窓$[U, \frac{3}{2}U]$（$U = \log Y$）の中央に合わせて窓外の粗い上界を指数減衰で切り落とす**高階微分による局所化**が、この帰着の解析的な核となっている。

#### 2. 短縮版における全実数評価・二次ひねり枠組みとの区別

これに対し、**ルーク・サーナウ**（Luke Sernau）による短縮・再構成版[`[Ser26]`](../references/bibliography.md#bib-ser26)（本書では<!--ch:dirichlet-grh..quadratic-twist-reduction,main-inequality..grh-rh-completion-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)・[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で扱う）は、飛び飛びの長い窓ではなく**十分大きなすべての実数$x$**に対する片側上界を用いるものの、片側帰着の対象は$\zeta(s)$単体の$G(x)$とは異なる単一の補助法$q_0 = 18480 q'$に対する実重み残差$R_{q_0}(x)$である。そこではディリクレ指標による合同類条件と実二次指標（二次ひねり）のフィルタを組み込み、実極の留数処理および例外的な素数を避けるための二次ひねり族の零点密度評価・同時非消滅（<!--ch:dirichlet-grh..quadratic-twist-reduction-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）によって目標を定めたうえで、<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->でレベル$q_1$の合計残差$R$に対する主要不等式$(\star)$（$mR \le 128\mathcal{E}$）を導き、二尺度分解と<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->の実数補間によって補助法$q_0$の残差$R_{q_0}(x)$へ還元する別枠組みをとる。両経路の定式化と論理依存の厳密な比較は<!--ch:long-window-comparison-->[第83章](./ch83-long-window-comparison.md)<!--/ch-->で行う。また公開検証の6段階の区分については<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->、<!--ch:verification-stages-->[第86章](./ch86-verification-stages.md)<!--/ch-->、および[参考文献一覧 §C](../references/bibliography.md#sec-bib-c)に従う。
:::
