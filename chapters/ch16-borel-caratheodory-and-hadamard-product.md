# 第<!--chnum:hadamard-product-->16<!--/chnum-->章 整関数を零点から組み立てる——ボレル＝カラテオドリの補題とアダマール分解定理

<!--ch:stirling-jensen-->[第15章](./ch15-stirling-formula-and-jensen.md)<!--/ch-->で複素スターリング公式とイェンセンの公式を手に入れ、関数の増大度から零点の個数を縛る用意が整った。しかし前章の最後に残った通り、イェンセンの公式だけでは零点を持たない因子$e^{g(z)}$が$e^{z^2}$のように勝手に暴れる可能性をまだ排除できない。いよいよ本章では、複素解析における最も美しい因数分解定理――**ジャック・アダマール**（Jacques Hadamard）の**アダマール分解定理**（Hadamard factorization theorem）を証明してこの壁を突破する。

零でない多項式は、重複度込みの根$a_1, \dots, a_n$が分かれば定数倍$c$を除いて$c\prod_{k=1}^n (z - a_k)$と一意に復元できる。では整関数$\xi(s)$をすべての非自明零点$\rho$から同じように無限積で組み上げたいとき、何が立ちはだかるのだろうか。

壁は$2$つある。第$1$に、多項式と違って整関数には「零点を$1$つも持たないが定数でもない関数」$e^{g(z)}$を掛ける自由度がある（たとえば$e^z$や$e^{z^2}$は$\mathbb{C}$のどこでも$0$にならない）。$\xi(s)$を標準積$P(s)$で割った商$e^{g(s)}$を上から抑えるには、$\xi(s)$の増大上界だけでなく分母$P(s)$の下界も必要になる。そして両者から大きな円周上で得られるのは$|e^{g(s)}| = e^{\operatorname{Re} g(s)}$の評価、すなわち**$g(s)$の絶対値ではなく、半径の$2$乗より小さいオーダーの実部$\operatorname{Re} g(s)$の増大上界だけ**である。虚部$\operatorname{Im} g(s)$が激しく振動して$|g(s)|$が暴れるのを防ぎ、この実部の増大上界からコーシーの評価と組み合わせて高階導関数を抑え、$g(s) = A + Bs$（定数も含む高々$1$次式）を確定させる道具が**ボレル＝カラテオドリの補題**である。

第$2$に、無限個の零点$a_1, a_2, \dots$を並べたとき、$\sum |a_k|^{-1} = \infty$では任意の固定$z \ne 0$に対して個別の$1$次因子$1 - z/a_k$の絶対収束条件$\sum_k |z/a_k| < \infty$が破れる。零点$a = \pm n$を組にまとめた正弦型$\prod_{n=1}^\infty (1 - z^2/n^2)$のように順序や組の取り方次第で収束する場合もあるが、素朴な無限積$\prod_k (1 - z/a_k)$は収束が保証されない（たとえば<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->の$1/\Gamma(z)$に対応する$a_k = -k$では、$z = \frac{1}{2}$のとき$\prod_{k=1}^N \bigl(1 + \frac{1}{2k}\bigr) \ge 1 + \frac{1}{2}\sum_{k=1}^N \frac{1}{k} \to +\infty$と発散する）。そこで各因子に収束調整$e^{z/a_k}$を掛けて$1$次の項を相殺する**一次標準因子**$E_1(w) = (1 - w)e^w$を導入すれば、**位数$1$以下**の整関数に対してイェンセンの公式が保証する零点密度のもとで無限積は必ず各コンパクト集合上で因子別に絶対収束かつ広義一様収束し、しかも零点から離れた「安全な円周」の上では下からも評価できる。

この$2$つの壁を突破して得られるアダマール分解定理は、次章（<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）で$\xi(s)$の無限積表示と$\zeta'(s)/\zeta(s)$の部分分数展開（負号をつけて$-\zeta'(s)/\zeta(s)$として素数和と結びつける展開）を導き、さらに第IV部〜第V部の**明示公式**（素数の分布とゼータ零点を直接結ぶ公式；<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->・<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->）へと直結する。<!--ref:hadamard-product#sec-16-1|§{n}.1-->[§16.1](#sec-16-1)<!--/ref-->で**シュワルツの補題**とボレル＝カラテオドリの補題を、<!--ref:hadamard-product#sec-16-2|§{n}.2-->[§16.2](#sec-16-2)<!--/ref-->で整関数の**位数**と標準積を、<!--ref:hadamard-product#sec-16-3|§{n}.3-->[§16.3](#sec-16-3)<!--/ref-->で位数$1$以下の整関数に対するアダマール分解定理を完全証明する。

---

<a id="sec-16-1"></a>
## §16.1 シュワルツの補題とボレル＝カラテオドリの補題

::: prereq
### 定数判定と指数関数 | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
導関数が零の正則関数の定数性（<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref-->）と$|e^w| = e^{\operatorname{Re} w}$。

### 円周平均の性質とコーシーの評価式 | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
円周平均公式（<!--ref:cauchy-integral#thm-7-4|定理 {n}.4-->[定理 7.4](./ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->）、べき級数展開とコーシーの評価式。

### 最大値の原理 | <!--ref:identity-continuation#thm-8-2|第{n}章 §{n}.1 定理 {n}.2-->[第8章 §8.1 定理 8.2](./ch08-identity-theorem-and-zeta-extension.md#thm-8-2)<!--/ref-->
最大値の原理。
:::

まず、中心での値$f(0)$と円周上の実部の上界$A_f(R) := \max_{|z| = R}\operatorname{Re} f(z)$から、内側の円板上で関数全体の絶対値と高階導関数を縛る仕組みを直感的に掴もう。たとえば<!--ch:infinite-products-->[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->で比較した$e^{z^2}\sin(\pi z)$（位数$2$）と$e^{az + b}\sin(\pi z)$（位数$1$）はまったく同じ零点集合$\mathbb{Z}$を持つが、零点のない因子を指数関数$e^{g(z)}$で書いたとき$|e^{g(z)}| = e^{\operatorname{Re} g(z)}$となるため、増大度の上界から直接得られるのは「$|g(z)|$ではなく実部$\operatorname{Re} g(z)$の上界」だけである。

では、実部の上界だけで$g(z)$そのものを縛れるのか。実関数なら、$\cos(e^{t^2})$のように値が$[-1, 1]$に有界であっても、振動がどれほど速くても構わないから導関数の増大は何も縛られない。一方、**正則関数**$f = u + iv$でも、定数関数$f(z) \equiv iM$（$M \in \mathbb{R}$）を考えれば$A_f(R) = 0$のまま$|f(z)| = |M|$をいくらでも大きくできるため、実部の上界$A_f(R)$だけでは$|f(z)|$自体は抑えられない。しかし$u$と$v$はコーシー＝リーマンの方程式$\partial_x u = \partial_y v,\ \partial_y u = -\partial_x v$で固く結ばれているため、中心値$f(0)$と実部の上界$A_f(R)$を合わせれば、原点からのズレ$f(z) - f(0)$の虚部だけが勝手に大きく揺れることはできず、内側の円板$|z| \le r < R$上の$|f(z)|$とすべての高階導関数が制御される<!--mn:mn-16-1-->。

::: margin mn-16-1 | 中心値と実部の上界が要る理由 | 中心値$f(0)$と実部の上界$A_f(R)$を合わせれば
純虚数の定数$f(z) \equiv iM$は$\operatorname{Re} f \equiv 0$ゆえ$A_f(R) = 0$ですが、$|f(z)| = |M|$は任意に大きくなり得ます。そのため絶対値$|f(z)|$を抑えるには$A_f(R)$だけでなく中心値$f(0)$の情報も不可欠です。一方、$g(z) := f(z) - f(0)$と中心で値を差し引くと$g(0) = 0$かつ$\operatorname{Re} g \le A_f(R) - \operatorname{Re} f(0)$となり、下の補助写像とシュワルツの補題によって、内側の円板$|z| \le r < R$上での$|g(z)|$の変動幅と高階導関数が一斉に抑えられます。
:::

これを精密に不等式へ落とす準備が**ヘルマン・アマンデュス・シュワルツ**（Hermann Amandus Schwarz）の補題――「単位円板を単位円板へ移し原点を固定する正則写像は、原点からの距離を縮小する（または回転になる）しかない」という幾何学的な剛性定理である。

<a id="lem-16-1"></a>
> **補題 16.1（シュワルツの補題）**
> $f$が$D(0, 1)$上正則、$f(0) = 0$かつすべての$z \in D(0, 1)$で$|f(z)| \le 1$とする。このとき：
>
> 1. すべての$z \in D(0, 1)$で$|f(z)| \le |z|$、かつ$|f'(0)| \le 1$。
> 2. ある$z_0 \in D(0, 1) \setminus \{0\}$で$|f(z_0)| = |z_0|$、または$|f'(0)| = 1$ならば、ある定数$c$（$|c| = 1$）で$f(z) = cz$（$\forall z \in D(0, 1)$）。

**証明.** **(1)** べき級数展開$f(z) = \sum_{n=1}^\infty c_n z^n$（$c_1 = f'(0)$）より、$g(z) := f(z)/z$（$z \ne 0$）、$g(0) := f'(0)$は$D(0, 1)$上正則である。任意の$z \in D(0, 1)$と$|z| < r < 1$に対し、最大値の原理より
$$
|g(z)| \le \max_{|w| = r}|g(w)|
= \max_{|w| = r}\frac{|f(w)|}{r}
\le \frac{1}{r}.
$$
$r \to 1-$として$|g(z)| \le 1$、すなわち(1)を得る。

**(2)** 仮定はある内点$z_0 \in D(0, 1)$で$|g(z_0)| = 1$と同値であり、(1)と最大値の原理より$g(z) \equiv c$（$|c| = 1$）、よって$f(z) = cz$。$\blacksquare$

では、単位円板の条件$|f| \le 1$を「半平面$\operatorname{Re} g \le K$（$K > 0$）」へ翻訳するにはどうすればよいか。**エミール・ボレル**（Émile Borel）と**コンスタンティン・カラテオドリ**（Constantin Carathéodory）の名に由来する次の**ボレル＝カラテオドリの補題**の証明では、幾何学的な変換
$$
\zeta \longmapsto \frac{\zeta}{2K - \zeta}
$$
を用いる。点$\zeta = u + iv$が$\operatorname{Re}\zeta = u \le K$を動くとき、$|2K - \zeta| = |\zeta - 2K|$は$\zeta$と点$2K$の距離、$|\zeta|$は$\zeta$と原点$0$の距離であり、垂直線$u = K$が$0$と$2K$の垂直二等分線であることから前者は後者以上（$|2K - \zeta| \ge |\zeta|$）となり、ちょうど$u = K$のとき等号$|2K - \zeta| = |\zeta|$が成立する。つまりこの一次分数変換（メビウス変換）は半平面$\{\operatorname{Re}\zeta \le K\}$を単位閉円板$\{|w| \le 1\}$内へ写し（開半平面$\{u < K\}$は単位開円板へ写り、境界直線$u = K$の像は有限点について単位円周上にある）、しかも原点$0$を$0$へ移す<!--mn:mn-16-2-->。あとは$g(z) := f(z) - f(0)$および$K := A_f(R) - \operatorname{Re} f(0)$とおき、$K > 0$のときは単位円板上の補助写像$\varphi(w) := \frac{g(Rw)}{2K - g(Rw)}$へシュワルツの補題を適用して$g(Rw)$について解けば（$K = 0$は定数の場合）、中心値$f(0)$と実部の上界$A_f(R) = \max_{|z|=R}\operatorname{Re} f(z)$から、内側の円板$|z| \le r < R$上の絶対値$|f(z)|$とすべての高階導関数$|f^{(k)}(z)|$が制御される。

::: margin mn-16-2 | 補助写像の幾何学的意味 | 一次分数変換
複素平面で垂直線$u = K$は原点$0$と点$2K$の垂直二等分線です。ゆえに$\operatorname{Re}\zeta < K$の点は必ず$2K$より$0$に近く、$|\zeta/(2K - \zeta)| < 1$となります。また境界$u = K$上の点は$0$と$2K$から等距離にあるため単位円周上へ写ります。この垂直二等分線の幾何だけで、実部の片側評価がシュワルツの補題の仮定「単位円板への有界写像」へ即座に変換されます。
:::

<a id="prop-16-1"></a>
> **命題 16.1（ボレル＝カラテオドリの補題）**
> $R > 0$とし、$f$は閉円板$\overline{D(0, R)}$を含む開集合上で正則とする。$A_f(R) := \max_{|z| = R}\operatorname{Re} f(z)$とおけば$A_f(R) \ge \operatorname{Re} f(0)$であり、任意の$r \in [0, R)$に対し次が成り立つ：
>
> 1. $\max_{|z| = r}|f(z)| \le \frac{2r}{R - r}A_f(R) + \frac{R + r}{R - r}|f(0)|$。
> 2. すべての$k \in \mathbb{N}$と$|z| \le r$に対して
>
>    $$
>    \begin{aligned}
>    |f^{(k)}(0)|
>    &\le \frac{2^{k + 1} k!}{R^k}\bigl(A_f(R) - \operatorname{Re} f(0)\bigr), \\
>    |f^{(k)}(z)|
>    &\le \frac{2^{k + 2} k!\, R}{(R - r)^{k + 1}}\bigl(A_f(R) - \operatorname{Re} f(0)\bigr).
>    \end{aligned}
>    $$

**証明.** 円周平均公式の実部から$\operatorname{Re} f(0) \le A_f(R)$ゆえ$K := A_f(R) - \operatorname{Re} f(0) \ge 0$。また$|e^{f(z)}| = e^{\operatorname{Re} f(z)}$への最大値の原理より$\overline{D(0, R)}$上で$\operatorname{Re} f(z) \le A_f(R)$である。

**臨界ケース（$K = 0$）.** 連結領域$D(0, R)$上で正則な$e^{f(z)}$は$|e^{f(z)}| \le e^{A_f(R)} = |e^{f(0)}|$を満たし内点$0$で最大値をとる。最大値の原理より$e^{f(z)}$は$D(0, R)$上定数、微分して$f'(z)e^{f(z)} = 0$ゆえ$f$は$D(0, R)$（連続性により$\overline{D(0, R)}$）上で定数$f(0)$に等しい。$A_f(R) = \operatorname{Re} f(0) \ge -|f(0)|$より$\frac{2r}{R - r}A_f(R) + \frac{R + r}{R - r}|f(0)| \ge |f(0)|$、かつ$D(0, R)$上で$f^{(k)} \equiv 0$（$k \in \mathbb{N}$）ゆえ(1), (2)は成り立つ。

**一般ケース（$K > 0$）.** $g(z) := f(z) - f(0)$とおくと$g(0) = 0$かつ$\overline{D(0, R)}$上で$\operatorname{Re} g(z) \le K$ゆえ$\operatorname{Re}(2K - g(z)) \ge K > 0$（$2K - g(z) \ne 0$）である。単位開円板$D(0, 1)$上の補助写像$\varphi(w) := \frac{g(Rw)}{2K - g(Rw)}$は正則で$\varphi(0) = 0$を満たす。$u + iv := g(Rw)$とおくと$u \le K$より
$$
\begin{aligned}
|2K - g(Rw)|^2 - |g(Rw)|^2
&= (2K - u)^2 + v^2 - (u^2 + v^2) \\
&= 4K(K - u) \ge 0
\end{aligned}
$$
ゆえ$D(0, 1)$上で$|\varphi(w)| \le 1$。<!--ref:hadamard-product#lem-16-1|補題 {n}.1-->[補題 16.1](#lem-16-1)<!--/ref-->（シュワルツの補題）より$|\varphi(w)| \le |w|$。定義を解いた$g(Rw) = \frac{2K\varphi(w)}{1 + \varphi(w)}$（$1 + \varphi(w) = \frac{2K}{2K - g(Rw)} \ne 0$）に$w := z/R$（$|z| \le r < R$）を代入すれば$|1 + \varphi(w)| \ge 1 - r/R > 0$ゆえ
$$
|g(z)|
\le \frac{2K(r/R)}{1 - r/R}
= \frac{2r}{R - r}K.
$$

**(1)** 三角不等式と$-\operatorname{Re} f(0) \le |f(0)|$より$|z| = r$上で
$$
\begin{aligned}
|f(z)|
&\le |g(z)| + |f(0)| \\
&\le \frac{2r}{R - r}\bigl(A_f(R) + |f(0)|\bigr) + |f(0)| \\
&= \frac{2r}{R - r}A_f(R) + \frac{R + r}{R - r}|f(0)|.
\end{aligned}
$$

**(2)** 上の$|g|$評価で$r = R/2$とすれば$|w| = R/2$上で$|g(w)| \le 2K$ゆえ、半径$R/2$のコーシーの評価式より
$$
|f^{(k)}(0)|
= |g^{(k)}(0)|
\le \frac{k!\cdot 2K}{(R/2)^k}
= \frac{2^{k + 1} k!}{R^k}K.
$$
また$|z| \le r < R$に対し、$z$中心・半径$\rho := \frac{R - r}{2}$の閉円板は$|w| \le \frac{R + r}{2} < R$に収まり$|g(w)| \le \frac{2(R + r)}{R - r}K \le \frac{4R}{R - r}K$ゆえ、半径$\rho$のコーシーの評価式から
$$
|f^{(k)}(z)|
\le \frac{k!}{\rho^k}\cdot \frac{4R}{R - r}K
= \frac{2^{k + 2} k!\, R}{(R - r)^{k + 1}}K
$$
を得る。$\blacksquare$

たとえばボレル＝カラテオドリの補題を使うと、複素平面全体で正則な関数について「実部$\operatorname{Re} f(z)$が定数で上から抑えられているだけでも$f$は定数にならざるを得ない」（リウヴィルの定理の精密化、<!--ex:hadamard-product#exr-16-1|問題 {n}.1-->[問題 16.1](../exercises/ex16.md#exr-16-1)<!--/ex--> (2)）ことや、$\operatorname{Re} f(z) \le C(1 + |z|)$なら$f$は定数も含む高々$1$次式$A + Bz$にしかなれないこと（<!--ex:hadamard-product#exr-16-1|問題 {n}.1-->[問題 16.1](../exercises/ex16.md#exr-16-1)<!--/ex--> (1)の$d = 1$）が直ちに従う。これがそのまま無零点・位数$1$以下の整関数（<!--ex:hadamard-product#exr-16-2|問題 {n}.2-->[問題 16.2](../exercises/ex16.md#exr-16-2)<!--/ex-->）や次のアダマール分解で、指数$g(z)$を定数も含む高々$1$次式へ押し込める鍵になる。

---

<a id="sec-16-2"></a>
## §16.2 整関数の位数と標準積の構成

::: prereq
### 主値対数の線形近似と正則関数の無限積 | <!--ref:infinite-products#thm-11-1|第{n}章 §{n}.1 定理 {n}.1-->[第11章 §11.1 定理 11.1](./ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref-->
$|w| \le \frac{1}{2}$で$|\operatorname{Log}(1 + w) - w| \le |w|^2$（<!--ref:infinite-products#lem-11-1|補題 {n}.1-->[補題 11.1](./ch11-infinite-products-and-sine.md#lem-11-1)<!--/ref-->）、無限積の収束・重複度・項別対数微分。

### 局所因数分解と零点の孤立性 | <!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
局所因数分解$f(z) = (z - a)^m h(z)$とコンパクト集合内の零点有限性。

### イェンセンの公式による零点個数上界 | <!--ref:stirling-jensen#thm-15-2|第{n}章 §{n}.3 定理 {n}.2-->[第15章 §15.3 定理 15.2](./ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref-->
$f(0) \ne 0$かつ$0 < r < R$のもとでの$n_f(r)\log\frac{R}{r} \le \log\frac{M_f(R)}{|f(0)|}$。
:::

半径$r$の円周上での最大絶対値$M_f(r) := \max_{|z| = r}|f(z)|$を$r \to \infty$で比べよう。次数$d$の多項式では$r^d$（すなわち$\exp(d\log r)$）の規模でゆっくり増大する一方、整関数$e^z$では$\exp(r^1)$、$e^{z^2}$では$\exp(r^2)$、二重指数関数$e^{e^z}$では$\exp(e^r)$のように急激に大きくなる。このように最大絶対値$M_f(r)$の増大の速さを$\exp(r^\alpha)$の肩のべき指数$\alpha$で測るのが**位数**（order）である。

<a id="def-16-1"></a>
> **定義 16.1（整関数の位数）**
> 整関数$f$に対し$M_f(r) := \max_{|z| = r}|f(z)|$（$r \ge 0$）とおく。ある$\alpha \ge 0$と$C > 0$が存在してすべての$r \ge 1$で$M_f(r) \le C\exp(r^\alpha)$を満たすとき、$f$は**有限位数**（finite order）を持つといい、
>
> $$
> \begin{aligned}
> \kappa(f) := \inf\bigl\{\alpha \ge 0 :\;
> &\exists C > 0,\ \forall r \ge 1, \\
> &M_f(r) \le C\exp(r^\alpha)\bigr\}
> \end{aligned}
> $$
>
> を$f$の**位数**（order）という（該当する$\alpha$がなければ$+\infty$）。
>
> $r \ge 1$では$\alpha < \beta$なら$r^\alpha \le r^\beta$ゆえ、許される$\alpha$があれば、それより大きいすべての値も許される。下限の定義から、$f$が**位数$1$以下**（$\kappa(f) \le 1$）であるとは、任意の$\varepsilon > 0$に対し定数$C_\varepsilon > 0$が存在してすべての$r \ge 1$で$M_f(r) \le C_\varepsilon \exp(r^{1 + \varepsilon})$が成り立つことと同値である。

この定義で$r \ge 1$に限るのは、$r = 0$での$0^0$の曖昧さを避けるためであり、定数関数や多項式も有限位数$0$を持つ<!--mn:mn-16-3-->。なお次章（<!--ref:zeros#lem-17-1|第{n}章 補題 {n}.1-->[第17章 補題 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#lem-17-1)<!--/ref-->）で確かめる通り$\xi(s)$の位数はちょうど$1$であり、実際の上界は$M_\xi(r) \le C_0\exp(6r\log r)$（$r \ge 2$）という「指数の肩が$r\log r$の定数倍で抑えられる」型になる。そこで本節・次節では**恒等的に零でない位数$1$以下の整関数**に的を絞って完全証明する。

::: margin mn-16-3 | 定数関数と具体例の位数 | 定数関数や多項式も有限位数$0$を持つ
定数関数$f \equiv c$（$c = 0$を含む）は$\alpha = 0,\ C = |c| + 1$で成り立つため位数$0$、すべての多項式も位数$0$です。$e^{az}$（$a \ne 0$）、$\sin(\pi z)$、$1/\Gamma(z)$はいずれも位数$1$（上界だけでなく下からの評価も必要であり、$\sin(\pi z)$と$1/\Gamma(z)$がちょうど位数$1$であることは<!--ref:hadamard-product#sec-16-3|§{n}.3-->[§16.3](#sec-16-3)<!--/ref-->で確かめます）、$e^{z^2}$や$\sin(\pi z^2)$は位数$2$、$e^{e^z}$は位数$+\infty$です。なお$f \equiv 0$は零点が孤立しないため、以下では恒等的に零でないと仮定します。
:::

さて、位数$1$以下の整関数$f$の非零零点$a_1, a_2, \dots$を集めたとしよう。イェンセンの公式によって$n_f(r) = O_{f, \varepsilon}(r^{1 + \varepsilon})$（暗黙定数は$f, \varepsilon$に依存する）が従うため、逆数べき和$\sum_k |a_k|^{-\tau}$はすべての$\tau > 1$（とくに$\tau = 2$）で必ず収束する。しかし$\tau = 1$の和$\sum_k |a_k|^{-1}$自体は発散しても構わない。実際、$1/\Gamma(z)$では$a_k = -k$で$\sum k^{-1} = \infty$となり、次章の先取りとして述べると$\xi(s)$でも非自明零点の逆数和$\sum |\rho|^{-1}$が発散する（<!--ex:zeros#exr-17-2|第{n}章 問題 {n}.2-->[第17章 問題 17.2](../exercises/ex17.md#exr-17-2)<!--/ex-->で示す）。

そこで登場するのが、**カール・ワイエルシュトラス**（Karl Weierstrass）の**一次標準因子**（primary factor of genus $1$）
$$
E_1(w) := (1 - w)e^w
$$
である<!--mn:mn-16-4-->。素朴な因子$1 - w$は$w \to 0$で$1$からのずれが$-w$（$1$次の大きさ）残るが、$e^w = 1 + w + \frac{w^2}{2} + \dots$を掛けておくと
$$
E_1(w) = (1 - w)\left(1 + w + \frac{w^2}{2} + \dots\right) = 1 - \frac{w^2}{2} - \dots
$$
となって**$1$次の項$-w$と$+w$がきれいに打ち消し合う**。そのおかげで$|E_1(w) - 1| \le |w|^2$（$|w| \le 1$）が成り立ち、$\sum |a_k|^{-1} = \infty$であっても$\sum |a_k|^{-2} < \infty$から無限積$\prod_k E_1(z/a_k)$が絶対かつ広義一様収束する！

::: margin mn-16-4 | 1次キャンセルが収束と下界の両方を生む | 一次標準因子
$E_1(w) = (1 - w)e^w$の働きは「絶対収束させる」だけではありません。次節の証明では$|E_1(z/a_k)|$を「下から」評価する場面で、$|w| \le \frac{1}{2}$のとき$\log|E_1(w)| = \operatorname{Re}(\operatorname{Log}(1 - w) + w) \ge -|w|^2$という評価が再び$\sum |a_k|^{-2} < \infty$に噛み合います。$E_1(w)$が上界・下界の双方で$1$次項を消すからこそ、遠くの零点からの積が一斉に制御できるのです。
:::

さらに$E_1$以外にも、より高次のべきを消す$E_2(w) = (1 - w)e^{w + w^2/2}$も同様に構成できる（<!--ex:hadamard-product#exr-16-3|問題 {n}.3-->[問題 16.3](../exercises/ex16.md#exr-16-3)<!--/ex-->）。

<a id="lem-16-2"></a>
> **補題 16.2（零点計数・収束指数と標準積）**
> $f$を恒等的に零でない位数$1$以下の整関数とする。$p := \operatorname{ord}_0(f) \in \mathbb{Z}_{\ge 0}$とおき、原点以外の零点を重複度だけ並べて絶対値の非減少順に$a_1, a_2, \dots$と書く（空または有限個でもよい）。重複度込みの零点個数を$n_f(r) := p + \#\{k : |a_k| \le r\}$とする。このとき：
>
> 1. 任意の$\varepsilon > 0$に対し定数$K_\varepsilon > 0$（$f, \varepsilon$のみに依存）が存在し、すべての$r \ge 1$で$n_f(r) \le K_\varepsilon r^{1 + \varepsilon}$。
> 2. すべての$\tau > 1$（とくに$\tau = 2$）に対して$\sum_k |a_k|^{-\tau} < \infty$。
> 3. $E_1(w) := (1 - w)e^w$は$|w| \le 1$で$|E_1(w) - 1| \le |w|^2$、$|w| \le \frac{1}{2}$で$\log|E_1(w)| \ge -|w|^2$を満たす。したがって**標準積**（canonical product）
>
>    $$
>    P(z) := \prod_k E_1\left(\frac{z}{a_k}\right)
>    = \prod_k \left(1 - \frac{z}{a_k}\right)e^{z/a_k}
>    $$
>
>    （空なら$P \equiv 1$）は$\mathbb{C}$上で広義一様収束する整関数で、零点と重複度は$a_1, a_2, \dots$に一致する（とくに$P(0) = 1,\ P'(0) = 0$）。

**証明.** **(1)** $h(z) := z^{-p} f(z)$（$h(0) = \frac{f^{(p)}(0)}{p!} \ne 0$）は整関数で$n_f(r) = p + n_h(r)$。任意の$\varepsilon > 0$と$r \ge 1$で$M_h(r) = r^{-p} M_f(r) \le C_\varepsilon \exp(r^{1 + \varepsilon})$ゆえ、イェンセンの公式の個数上界（<!--ref:stirling-jensen#thm-15-2|第{n}章 定理 {n}.2-->[第15章 定理 15.2](./ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref--> (3)）を$h$と半径$r,\ 2r$へ適用すると
$$
\begin{aligned}
n_h(r)
&\le \frac{1}{\log 2}\log\frac{M_h(2r)}{|h(0)|} \\
&\le \frac{1}{\log 2}\left(\log\frac{C_\varepsilon}{|h(0)|} + (2r)^{1 + \varepsilon}\right).
\end{aligned}
$$
$K_\varepsilon := p + \frac{1}{\log 2}\max\bigl(0, \log\frac{C_\varepsilon}{|h(0)|}\bigr) + \frac{2^{1 + \varepsilon}}{\log 2}$とおけば$n_f(r) \le K_\varepsilon r^{1 + \varepsilon}$。

**(2)** 無限個の場合に$|a_k| \ge 1$の和の収束を示せばよい。$\tau > 1$に$\varepsilon := \frac{\tau - 1}{2} > 0$をとり、二進分割$2^j \le |a_k| < 2^{j + 1}$（$j \in \mathbb{Z}_{\ge 0}$）と(1)から
$$
\begin{aligned}
\sum_{|a_k| \ge 1} \frac{1}{|a_k|^\tau}
&\le \sum_{j=0}^\infty \frac{n_f(2^{j + 1})}{2^{j\tau}} \\
&\le K_\varepsilon 2^{1 + \varepsilon}\sum_{j=0}^\infty 2^{-j(\tau - 1 - \varepsilon)}
< \infty
\end{aligned}
$$
（$\tau - 1 - \varepsilon = \frac{\tau - 1}{2} > 0$）。

**(3)** $|w| \le 1$で
$$
\begin{aligned}
E_1(w) - 1
&= (1 - w)\sum_{m=0}^\infty \frac{w^m}{m!} - 1 \\
&= -\sum_{m=2}^\infty \frac{m - 1}{m!}w^m
\end{aligned}
$$
と望遠鏡和$\sum_{m=2}^\infty \frac{m - 1}{m!} = \sum_{m=2}^\infty \bigl(\frac{1}{(m - 1)!} - \frac{1}{m!}\bigr) = 1$より$|E_1(w) - 1| \le |w|^2$。また$|w| \le \frac{1}{2}$で$1 - w \in U_0$ゆえ$E_1(w) = \exp(\operatorname{Log}(1 - w) + w)$であり、主値対数の線形近似評価（$w \mapsto -w$）から
$$
\begin{aligned}
\log|E_1(w)|
&= \operatorname{Re}\bigl(\operatorname{Log}(1 - w) + w\bigr) \\
&\ge -|\operatorname{Log}(1 - w) + w| \\
&\ge -|w|^2.
\end{aligned}
$$
零点が空または有限個なら主張は自明である（$E_1(0) = 1,\ E_1'(0) = 0$ゆえ$P(0) = 1,\ P'(0) = 0$）。無限個なら零点の孤立性より$|a_k| \to \infty$。任意の非空コンパクト集合$K \subset \mathbb{C}$で$M := \max_{z \in K}|z|$とおくと、十分大きい$k$で$|a_k| \ge M$かつ$|E_1(z/a_k) - 1| \le \frac{M^2}{|a_k|^2}$が$K$上一様に成り立つ。(2)の$\tau = 2$より$\sum_k \sup_{z \in K}|E_1(z/a_k) - 1| < \infty$ゆえ、正則関数の無限積の定理から$P$は$\mathbb{C}$上で広義一様収束する整関数で零点と重複度は$a_1, a_2, \dots$に一致し、項別対数微分により$\frac{P'(0)}{P(0)} = \sum_k \bigl(\frac{1}{-a_k} + \frac{1}{a_k}\bigr) = 0$ゆえ$P'(0) = 0$。$\blacksquare$

<a id="fig-16-01"></a>
::: figure fig-16-01 対話型図解 16.1：一次標準因子$E_1(w)$とアダマール標準積の収束・下界挙動
1. 単純因子$E_0(w) = 1 - w$と一次標準因子$E_1(w) = (1 - w)e^w$で$1$からのずれ$|E_j(w) - 1|$（$|w| \le 1$では$|E_1(w) - 1| \le |w|^2$）や因子ごとの偏差の累積和$\sum |E_j(z/a_k) - 1|$を比べ、$1/\Gamma$型・正弦型・位数$2$モデルでの因子別絶対収束と組単位の有限積の違いを確かめよう。
2. 評価区間$[R, 2R]$内で全零点半径の最大隙間の中点$r$を選び、負の実軸上の対数的な谷を避けた点$z = -r$で$\log|P_N(-r)|$が下から抑えられる様子（定理 16.1 では位数$1$以下かつ十分大きい$R$で距離$\ge R^{-2}$を保証）を観察しよう。
:::

---

<a id="sec-16-3"></a>
## §16.3 位数1以下のアダマール分解定理と対数微分

::: prereq
### 星形領域の原始関数と全平面テイラー展開 | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
$\mathbb{C}$上の原始関数（<!--ref:cauchy-integral#thm-7-2|定理 {n}.2-->[定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->）と整関数の全平面テイラー展開。

### 除去可能特異点定理 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
零点が相殺した商の正則な補完。

### ボレル＝カラテオドリの補題 | <!--ref:hadamard-product#prop-16-1|§{n}.1 命題 {n}.1-->[§16.1 命題 16.1](#prop-16-1)<!--/ref-->
実部の上界$A_g(r)$からの原点高階導関数評価$|g^{(k)}(0)| \le \frac{2^{k+1} k!}{r^k}(A_g(r) - \operatorname{Re} g(0))$。

### 零点計数と標準積 | <!--ref:hadamard-product#lem-16-2|§{n}.2 補題 {n}.2-->[§16.2 補題 16.2](#lem-16-2)<!--/ref-->
零点個数上界$n_f(r) \le K_\varepsilon r^{1+\varepsilon}$と標準積$P(z)$の整関数性・下界$\log|E_1(w)| \ge -|w|^2$。
:::

いよいよアダマールの定理を組み立てよう。ここまでの部品を並べて証明の全体像を先に俯瞰しておく。

<!--ref:hadamard-product#lem-16-2|補題 {n}.2-->[補題 16.2](#lem-16-2)<!--/ref-->の標準積$P(z)$を作ると、$f(z)$と$z^p P(z)$はすべての点$a \in \mathbb{C}$で同じ重複度の零点を持つ。したがって商$Q(z) := \frac{f(z)}{z^p P(z)}$は$\mathbb{C}$上正則で**どこにも零点を持たない**整関数となり、星形領域$\mathbb{C}$上で$Q'/Q$を積分して$Q(z) = e^{g(z)}$と書ける。

残る問いは「整関数$g(z)$が本当に$A + Bz$（定数も含む高々$1$次式）か」の一点である。もし$\operatorname{Re} g(z)$が$|z| = r$上で$O(r^{3/2})$のように**$r^2$より遅く増大する**なら、ボレル＝カラテオドリの補題から$k \ge 2$で
$$
|g^{(k)}(0)| \le \frac{2^{k+1} k!}{r^k}\bigl(C r^{3/2} - \operatorname{Re} g(0)\bigr) \xrightarrow{r \to \infty} 0
$$
となり、$2$階以上のテイラー係数がすべて$0$で$g(z) = A + Bz$（定数も含む高々$1$次式）が確定する！

ところがここに最後の技術的な山がある。$\operatorname{Re} g(z) = \log|f(z)| - p\log|z| - \log|P(z)|$を上から抑えるために分子を$\log|f(z)| \le \log M_f(r)$と別々に評価しようとすると、引く側である$\log|P(z)|$を下から抑えなければならない<!--mn:mn-16-5-->。もちろん$f(z)$と$z^p P(z)$の零点は同じ重複度で相殺するため、商$Q(z) = e^{g(z)}$自体は零点の近くでも正則かつ非零であり、$\operatorname{Re} g(z)$が零点の近くで跳ね上がるわけではない。しかし円周$|z| = r$がどこかの零点$a_k$のすぐ近く（あるいは真上）を通ると、$|1 - z/a_k| \approx 0$のせいで$-\log|P(z)|$が非常に大きくなり、分子の$\log|f(z)|$との相殺を無視して分子・分母を別々に粗く評価する手が役立たなくなる。そこで十分大きい$R$に対し、半径区間$[R, 2R]$の中に落ちる零点の半径$|a_k|$が高々$n_f(2R) = O(R^{5/4})$個しかないこと（イェンセンの公式の帰結！）に着目し、**鳩の巣原理**によってすべての零点から$R^{-2}$以上離れた「隙間の中点半径$r \in [R, 2R]$」を選ぶ<!--mn:mn-16-6-->。この安全な円周$|z| = r$上で標準積$P$を近い零点$P_1$（$|a_k| \le 4R$）と遠い零点$P_2$（$|a_k| > 4R$）へ割れば、$P_2$は$E_1$の下界から、$P_1$は距離$\ge R^{-2}$から$\log|P(z)| \ge -C_3 R^{3/2}$に収まり、みごと証明が完結する！

::: margin mn-16-5 | 分子と分母を別々に評価するために下界が要る | 引く側である$\log|P(z)|$を下から抑えなければならない
商$Q(z) = f(z)/(z^p P(z)) = e^{g(z)}$では分子と分母の零点が同じ重複度で相殺するため、$Q$や$g$自体は零点の近くでも正則であり、$\operatorname{Re} g(z)$が跳ね上がるわけではありません。しかし証明では$\log|f(z)| \le \log M_f(r)$と$-\log|P(z)|$を別々に上から評価するため、$|P(z)|$が$0$に近づく円周上では$-\log|P(z)|$が大きくなりすぎてその粗い評価が役立たなくなります。十分大きい$R$に対して零点を避ける半径$r \in [R, 2R]$を選ぶのは、$\log|P(z)| \ge -C_3 R^{3/2}$の下界を確保するための工夫です。
:::

::: margin mn-16-6 | 鳩の巣原理による零点回避 | すべての零点から$R^{-2}$以上離れた「隙間の中点半径$r \in [R, 2R]$」
十分大きい$R$をとると、区間$[R, 2R]$（長さ$R$）に落ちる零点半径$|a_k|$は高々$n_f(2R) \le n_f(4R) \le 4^{5/4} K R^{5/4}$個なので、端点$R, 2R$とともに並べた隣接区間のうち少なくとも$1$つは幅が$\ge \frac{R}{4^{5/4} K R^{5/4} + 1}$になります。その中点$r$をとれば、十分大きい$R$で$\frac{R}{2(4^{5/4} K R^{5/4} + 1)} \ge R^{-2}$が成り立つため、区間外の零点も含めすべての零点$a_k$に対して$|z - a_k| \ge |r - |a_k|| \ge R^{-2}$が円周$|z| = r$上で保証されます。
:::

<a id="thm-16-1"></a>
> **定理 16.1（アダマール分解定理）**
> $f$を恒等的に零でない位数$1$以下の整関数とする。$p := \operatorname{ord}_0(f) \in \mathbb{Z}_{\ge 0}$とおき、原点以外の零点を重複度だけ並べて絶対値の非減少順に$a_1, a_2, \dots$とする（空または有限個でもよい）。このとき定数$A, B \in \mathbb{C}$が存在してすべての$z \in \mathbb{C}$で
>
> $$
> f(z) = z^p e^{A + Bz}
> \prod_k \left(1 - \frac{z}{a_k}\right)e^{z/a_k}
> $$
>
> が成り立つ（積は$\mathbb{C}$上で広義一様収束し、空積は$1$）。
>
> さらに$h(z) := z^{-p} f(z)$（$h(0) = \frac{f^{(p)}(0)}{p!} \ne 0$）とおけば、$e^A = h(0)$と$B = \frac{h'(0)}{h(0)}$が一意に定まる（$A$自体は$2\pi i\mathbb{Z}$の差を除き一意）。また零点集合$Z_f$を除く$\mathbb{C} \setminus Z_f$上で、括弧ごとの級数として対数微分
>
> $$
> \frac{f'(z)}{f(z)}
> = \frac{p}{z} + B + \sum_k \left(\frac{1}{z - a_k} + \frac{1}{a_k}\right)
> $$
>
> が広義一様かつ各コンパクト集合上で絶対収束する（$p = 0$のとき$\frac{p}{z}$は$z = 0$を含め恒等的に$0$とみなし、$z = 0 \notin Z_f$でも成立する）。

**証明.** **ステップ1（$f(z) = z^p e^{g(z)} P(z)$の表示）.** <!--ref:hadamard-product#lem-16-2|補題 {n}.2-->[補題 16.2](#lem-16-2)<!--/ref--> (3)の標準積$P$をとるとすべての$a \in \mathbb{C}$で$\operatorname{ord}_a(f) = \operatorname{ord}_a(z^p P)$ゆえ、局所因数分解と除去可能特異点定理より商$Q(z) := \frac{f(z)}{z^p P(z)}$は$\mathbb{C}$上正則かつ非零に補完される。$e^{w_0} = Q(0)$なる$w_0$を選び星形領域$\mathbb{C}$上の原始関数$g(z) := w_0 + \int_{[0, z]}\frac{Q'(w)}{Q(w)}\,dw$を定めれば、$(Q e^{-g})' = 0$と$Q(0)e^{-g(0)} = 1$より$f(z) = z^p e^{g(z)} P(z)$。

**ステップ2（良い半径$r \in [R, 2R]$の選択）.** $\varepsilon := \frac{1}{4}$を固定すると、位数$1$以下の条件と零点個数の評価より定数$C_0, K > 0$が存在し、すべての$r \ge 1$で
$$
\begin{aligned}
M_f(r) &\le C_0 \exp\bigl(r^{5/4}\bigr), \\
n_f(r) &\le K r^{5/4}.
\end{aligned}
$$
$R \ge 2$を$2(4^{5/4} K R^{5/4} + 1) \le R^3$を満たすほど大きくとる（例：$R \ge \max\{2,\ (2 \cdot 4^{5/4} K + 2)^{4/7}\}$）。$[R, 2R]$の端点と$[R, 2R]$内のすべての$|a_k|$を昇順に$R = x_0 \le x_1 \le \cdots \le x_M = 2R$と並べると、$M \le n_f(2R) + 1 \le n_f(4R) + 1$かつ$\sum_{j=1}^M (x_j - x_{j - 1}) = R$である。鳩の巣原理よりある$j$で
$$
x_j - x_{j - 1}
\ge \frac{R}{n_f(4R) + 1}
\ge \frac{R}{4^{5/4} K R^{5/4} + 1}.
$$
その中点$r := \frac{x_{j - 1} + x_j}{2} \in [R, 2R]$をとれば、すべての零点$a_k$（$|a_k| < R$や$|a_k| > 2R$も含む）に対し
$$
\begin{aligned}
\bigl|r - |a_k|\bigr|
&\ge \frac{x_j - x_{j - 1}}{2} \\
&\ge \frac{R}{2(4^{5/4} K R^{5/4} + 1)} \\
&\ge \frac{1}{R^2}.
\end{aligned}
$$
こうしてすべての零点$a_k$から円周$|z| = r$が$R^{-2}$以上離れる半径$r \in [R, 2R]$を得た。

**ステップ3（$\log|P(z)|$の下界）.** $|z| = r \in [R, 2R]$を固定し、$P(z) = P_1(z)P_2(z)$を近い零点（$0 < |a_k| \le 4R$）の有限積$P_1$と遠い零点（$|a_k| > 4R$）の積$P_2$に分ける（空積は$1$）。

まず**遠い因子$P_2$**について、任意の有限部分積$P_{2, N}(z) := \prod_{k \le N,\, |a_k| > 4R} E_1(z/a_k)$では$|z/a_k| < \frac{1}{2}$ゆえ一次標準因子の下界より
$$
\begin{aligned}
\log|P_{2, N}(z)|
&= \sum_{\substack{k \le N \\ |a_k| > 4R}} \log\left|E_1\left(\frac{z}{a_k}\right)\right| \\
&\ge -\sum_{|a_k| > 4R} \frac{|z|^2}{|a_k|^2}.
\end{aligned}
$$
$P_{2, N}(z) \to P_2(z) \ne 0$と対数の連続性より極限へ移行し、二進分割$2^{j + 2} R < |a_k| \le 2^{j + 3} R$（$j \in \mathbb{Z}_{\ge 0}$）で束ねると、
$$
\begin{aligned}
\log|P_2(z)|
&\ge -4R^2 \sum_{j=0}^\infty \frac{n_f(2^{j + 3} R)}{(2^{j + 2} R)^2} \\
&\ge -2^{7/4} K R^{5/4}\sum_{j=0}^\infty 2^{-3j/4} \\
&= -C_2 R^{5/4}
\end{aligned}
$$
（$C_2 := \frac{2^{7/4} K}{1 - 2^{-3/4}}$）。

次に**近い因子$P_1$**について、ステップ2より$|z - a_k| \ge R^{-2}$かつ$|a_k| \le 4R$ゆえ
$$
\begin{aligned}
\log\left|E_1\left(\frac{z}{a_k}\right)\right|
&= \log\frac{|z - a_k|}{|a_k|} + \operatorname{Re}\left(\frac{z}{a_k}\right) \\
&\ge -\log(4R^3) - \frac{2R}{|a_k|}.
\end{aligned}
$$
総和をとれば
$$
\begin{aligned}
\log|P_1(z)|
&\ge -n_f(4R)\log(4R^3) \\
&\quad - 2R\sum_{0 < |a_k| \le 4R} \frac{1}{|a_k|}.
\end{aligned}
$$
第$1$項は$R \ge 2$で$4R^3 \le R^5$かつ$\log R = 4\log(R^{1/4}) \le 4 R^{1/4}$より$\log(4R^3) \le 20 R^{1/4}$ゆえ$n_f(4R)\log(4R^3) \le 20 \cdot 4^{5/4} K R^{3/2}$。第$2$項は有限和$S_0 := \sum_{0 < |a_k| < 1} |a_k|^{-1}$と$1 \le |a_k| \le 4R$に分ける。$2^{J - 1} \le 4R < 2^J$なる$J \in \mathbb{N}$（よって$2^J \le 8R$）をとり二進分割$2^j \le |a_k| < 2^{j + 1}$（$0 \le j \le J - 1$）を用いると、
$$
\begin{aligned}
\sum_{1 \le |a_k| \le 4R} \frac{1}{|a_k|}
&\le \sum_{j=0}^{J - 1} \frac{n_f(2^{j + 1})}{2^j} \\
&\le 2^{5/4} K \sum_{j=0}^{J - 1} 2^{j/4} \\
&\le \frac{2^{5/4} K}{2^{1/4} - 1}(8R)^{1/4}
=: C_1 R^{1/4}.
\end{aligned}
$$
ゆえに$2R\sum_{0 < |a_k| \le 4R}|a_k|^{-1} \le 2S_0 R + 2C_1 R^{5/4}$。$R \ge 2$で$R \le R^{5/4} \le R^{3/2}$ゆえ、$P_1, P_2$を合わせて$f$のみに依存する定数$C_3 > 0$に対し$|z| = r$上で$\log|P(z)| \ge -C_3 R^{3/2}$を得る。

**ステップ4（$g(z) = A + Bz$の確定）.** 円周$|z| = r$上で$|f(z)| > 0,\ |P(z)| > 0$かつ$r \ge 2$より$p\log r \ge 0$ゆえ、$C_4 := \max(0, \log C_0) + 2^{5/4} + C_3$とおけば
$$
\begin{aligned}
\operatorname{Re} g(z)
&= \log|f(z)| - p\log r - \log|P(z)| \\
&\le \log C_0 + (2R)^{5/4} + C_3 R^{3/2} \\
&\le C_4 R^{3/2}
\le C_4 r^{3/2}.
\end{aligned}
$$
すなわち$A_g(r) \le C_4 r^{3/2}$。ボレル＝カラテオドリの補題の原点高階導関数評価を$g$と半径$r$へ適用すると、任意の整数$k \ge 2$で
$$
|g^{(k)}(0)|
\le \frac{2^{k + 1} k!}{r^k}\bigl(C_4 r^{3/2} - \operatorname{Re} g(0)\bigr).
$$
$R \to \infty$（$r \ge R \to \infty$）で右辺は$0$へ収束するため$g^{(k)}(0) = 0$（$k \ge 2$）。整関数の全平面テイラー展開から$A := g(0),\ B := g'(0)$として$g(z) = A + Bz$が確定する。

**ステップ5（一意性と対数微分）.** $h(z) = e^{A + Bz} P(z)$で$P(0) = 1,\ P'(0) = 0$ゆえ、$z = 0$での値と対数微分から$e^A = h(0)$と$B = \frac{h'(0)}{h(0)}$が一意に定まる（$A$自体は$2\pi i$の整数倍だけ任意）。$\mathbb{C} \setminus Z_f$上で$f(z) = z^p e^{A + Bz} P(z)$を対数微分し、正則関数の無限積の定理による項別対数微分を$P$へ適用すれば、$\frac{E_1'(z/a_k)}{a_k E_1(z/a_k)} = \frac{1}{z - a_k} + \frac{1}{a_k}$より括弧ごとの級数として主張の展開を得る（$p = 0$では$f = h$ゆえ$\frac{p}{z}$は$z = 0$を含め恒等的に$0$とみなし$z = 0$でも成り立つ）。$\blacksquare$

前に苦労して個別に求めた$2$つの無限積を<!--ref:hadamard-product#thm-16-1|定理 {n}.1-->[定理 16.1](#thm-16-1)<!--/ref-->の目で眺めると、それらが同じ$1$本の原理から瞬時に再現されることが見える：
- **$f(z) = \sin(\pi z)$**
  指数表示$\sin(\pi z) = \frac{e^{i\pi z} - e^{-i\pi z}}{2i}$より$|z| = r$で$|\sin(\pi z)| \le e^{\pi r}$、一方$z = ir$（$r \ge 1$）で$|\sin(i\pi r)| = \frac{e^{\pi r} - e^{-\pi r}}{2} \ge \frac{1}{4}e^{\pi r}$。$\alpha > 1$なら十分大きい$r$で$\pi r \le r^\alpha$（残る有界区間は定数に吸収）、$\alpha < 1$なら$\pi r - r^\alpha \to +\infty$ゆえ$\kappa(\sin(\pi z)) = 1$。$p = 1$、$h(z) = \frac{\sin(\pi z)}{z}$は偶関数ゆえ$e^A = \pi,\ B = 0$。零点$\pm n$を組にすると指数因子が打ち消し合って$e^{z/n}e^{-z/n} = 1$となり、<!--ref:infinite-products#thm-11-2|第{n}章 定理 {n}.2-->[第11章 定理 11.2](./ch11-infinite-products-and-sine.md#thm-11-2)<!--/ref-->の積表示が再現される。
- **$f(z) = 1/\Gamma(z)$**
  まず位数$\le 1$を確かめる。$W(z) := 1/\Gamma(z)$のワイエルシュトラス無限積（<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）を$|z| = r \ge 2$で分割する。$n \le 2r$では$\bigl|(1 + \frac{z}{n})e^{-z/n}\bigr| \le (1 + \frac{r}{n})e^{r/n} \le e^{2r/n}$ゆえ積は$\exp\bigl(2r(1 + \log(2r))\bigr)$以下、$n > 2r$では$|z/n| < \frac{1}{2}$ゆえ主値対数の線形近似評価より$\log\bigl|(1 + \frac{z}{n})e^{-z/n}\bigr| \le \frac{r^2}{n^2}$であり、総和は
  $$
  \begin{aligned}
  r^2\sum_{n > 2r}\frac{1}{n^2}
  &\le r^2\sum_{n = \lfloor 2r\rfloor + 1}^\infty\left(\frac{1}{n - 1} - \frac{1}{n}\right) \\
  &= \frac{r^2}{\lfloor 2r\rfloor}
  \le r
  \end{aligned}
  $$
  に収まる（$r \ge 2$で$\lfloor 2r\rfloor \ge 2r - 1 \ge r$）。$|z e^{\gamma_{\mathrm{E}} z}| \le r e^{\gamma_{\mathrm{E}} r}$と合わせて$M_W(r) \le \exp(C r\log r)$（$r \ge 2$）を得る。任意の$\varepsilon > 0$に対し$\log r \le \frac{2}{\varepsilon}r^{\varepsilon/2}$なので、十分大きい$r$で$C r\log r \le r^{1 + \varepsilon}$。残る有界区間は連続性により定数に吸収でき、$\kappa(W) \le 1$。さらに下界から$\kappa(W) = 1$も従う。実際、$h(z) := W(z)/z = 1/\Gamma(z + 1)$は$h(0) = 1$かつ$-n$（$n \in \mathbb{N}$）を零点に持つため、仮に$\kappa(W) < 1$ならある$\alpha \in [0, 1)$と$C > 0$で全$r \ge 1$に対し$M_W(r) \le C\exp(r^\alpha)$が成り立ち、$M_h(2r) = (2r)^{-1}M_W(2r) \le C\exp((2r)^\alpha)$へイェンセンの不等式（<!--ref:stirling-jensen#thm-15-2|第{n}章 定理 {n}.2-->[第15章 定理 15.2](./ch15-stirling-formula-and-jensen.md#thm-15-2)<!--/ref--> (3)）を適用すれば$\lfloor r \rfloor\log 2 \le \log M_h(2r) \le \log C + (2r)^\alpha$、すなわち$\lfloor r \rfloor = O_{C, \alpha}(1 + r^\alpha)$となって$\alpha < 1$に矛盾する。ここで$p = 1$、$a_n = -n$、$h(0) = 1,\ h'(0) = -\Gamma'(1) = \gamma_{\mathrm{E}}$ゆえ$e^A = 1,\ B = \gamma_{\mathrm{E}}$となり、<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->の積表示と一致する。

なお**位数$1$以下の仮定を外すと定理の結論は保てない**。位数$2$の$e^{z^2}$は零点を持たないのに$e^{A + Bz}$の形に書けない。また位数$2$の$\sin(\pi z^2)$は非零零点が$\pm\sqrt{n}, \pm i\sqrt{n}$（$n \in \mathbb{N}$）で$\sum |a_k|^{-2} = 4\sum_{n=1}^\infty \frac{1}{n}$が発散する。このとき$w \to 0$で$E_1(w) - 1 = -\frac{w^2}{2} + O(|w|^3)$なので、固定した$z \ne 0$に対し$w = z/a_k$で$\sum_k |E_1(z/a_k) - 1| = \infty$となり、$1$次標準積は**絶対収束しない**（一方、各$n$の$4$個の$E_1$を組にすると$\prod_{\varepsilon \in \{\pm 1, \pm i\}} E_1\bigl(\frac{z}{\varepsilon\sqrt{n}}\bigr) = 1 - \frac{z^4}{n^2}$となり、この順に群にすれば収束する）。すなわち位数$2$では逆数$2$乗和の収束（標準積の絶対収束）や指数多項式が$1$次以下となる保証が失われる（<!--ex:hadamard-product#exr-16-4|問題 {n}.4-->[問題 16.4](../exercises/ex16.md#exr-16-4)<!--/ex-->）。

逆に言えば、定理の証明で「位数$\le 1$」という増大度の仮定が効いたのはちょうど次の$2$か所である。第$1$に、イェンセンの不等式から零点個数を$n_f(r) \le K r^{5/4}$と抑え、標準積$P(z)$の絶対収束と安全な円周上の下界を得た点。第$2$に、商$e^{g(z)}$の実部増大$\operatorname{Re} g(z) \le C_4 r^{3/2}$へボレル＝カラテオドリの補題を適用し、$r \to \infty$で$k \ge 2$の高階導関数$g^{(k)}(0) = 0$を導いて指数因子を$e^{A + Bz}$に閉じ込めた点である。さらにこの因子分解の対数微分$f'/f$をとると定数$A$は消えて、原点の$p$重零点から出る$\frac{p}{z}$、$1$次係数$B$、および非零零点の和$\sum_k \bigl(\frac{1}{z - a_k} + \frac{1}{a_k}\bigr)$だけが残る――次章ではいよいよこの分解定理を$\xi(0) = \frac{1}{2} \ne 0$（したがって$p = 0$で原点項のない）$\xi(s)$に適用し、非自明零点たちの無限積と個数公式へ進む。

::: tip ここを覚えておこう（後の章への伏線）：$\xi(s)$のアダマール積と明示公式への橋渡し
<!--ref:hadamard-product#thm-16-1|定理 {n}.1-->[定理 16.1](#thm-16-1)<!--/ref-->は、1859年のリーマン原論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）で対称な零点を組にした積表示が詳しい証明なしに用いられた箇所へ現代的な裏付けを与えます。次章（<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）では、オイラー積分による初等的な上下評価と関数等式を用いて$\xi(s)$の位数が$1$であることを示し（<!--ref:zeros#lem-17-1|補題 {n}.1-->[補題 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#lem-17-1)<!--/ref-->；前章のスターリング公式は増大度の直観と零点個数公式$N(T)$の主部導出に用います）、$\xi(s) = e^{A + Bs}\prod_\rho\bigl(1 - \frac{s}{\rho}\bigr)e^{s/\rho}$と$\frac{\zeta'(s)}{\zeta(s)}$の部分分数展開を導きます。この展開へ負号をつけた$-\frac{\zeta'(s)}{\zeta(s)}$が、第IV部の平滑化明示公式（<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->）や第V部の古典的明示公式・素数定理（<!--ch:explicit-formula..pnt-->[第27章](./ch27-explicit-formula-and-spectrum.md)〜[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->）の出発点になります。
:::

---

<a id="sec-16-4"></a>
## §16.4 演習問題

---

<a id="col-16-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――1893年アダマールの整関数論文と「多項式の因数分解」の無限化
#### 1. 1859年リーマン論文と、アダマールの1892年・1893年の仕事

1859年のリーマン原論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）には、完備化関数$\xi$について対称な零点を組にした無限積表示が詳しい証明を省いて書かれていた（本章の一般定理や個別の一次標準因子$E_1$による表示そのものではなく、$\xi$の対称性を活かした形である）。整関数には零点だけでなく$e^{g(s)}$という指数因子が潜むため、リーマンの主張へ厳密な基礎が与えられるまで34年を要した。

これを解決したアダマールの論文は、混同されやすい$2$編を区別しておくべきである。博士学位を取得した**1892年の学位論文**『テイラー展開によって与えられる関数の研究試論』（[`[Had1892]`](../references/bibliography.md#bib-had1892)）はべき級数の係数と特異点・収束性の研究であり、有限位数の整関数の積分解を確立してリーマンの$\xi(s)$へ厳密な基礎を与えたのは翌年の**1893年の論文**『整関数の性質、とくにリーマンが考察したある関数についての研究』（[`[Had1893]`](../references/bibliography.md#bib-had1893)）である。

#### 2. 1893年原論文と現代的再構成

1893年論文でアダマールはテイラー係数の減衰度と整関数の増大度・種数を直接結ぶ解析を展開した。一方、本章および前章で辿った道筋（イェンセンの公式で$n_f(r)$を抑え、標準積を下から評価し、ボレル＝カラテオドリの補題で指数多項式の次数を確定させる証明）は後に整えられた**現代的な再構成**である（[`[Tit86]`](../references/bibliography.md#bib-tit86)、[`[SS03-CA]`](../references/bibliography.md#bib-ss03-ca)、[`[Dav00]`](../references/bibliography.md#bib-dav00)等）。

1893年の厳密化は、$3$年後の1896年にアダマール自身と**シャルル＝ジャン・ド・ラ・ヴァレ・プーサン**（Charles-Jean de La Vallée Poussin）が独立に**素数定理**を証明する際の土台となった（[`[Had1896]`](../references/bibliography.md#bib-had1896)、[`[dlVP1896]`](../references/bibliography.md#bib-dlvp1896)）。
:::
