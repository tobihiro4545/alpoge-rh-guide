# 第<!--chnum:identity-continuation-->8<!--/chnum-->章 一致の定理とパラメータ積分——局所が全体を縛り上げ、$\zeta(s)$が壁を越える

<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->では、正則関数が任意の点の周りで収束べき級数に展開できることを証明した（<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->）。他方、実変数だけで戦っていた<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->では、$s > 1$の級数$\sum_{n=1}^\infty n^{-s}$を積分表示$\frac{s}{s - 1} - s\int_1^\infty \{x\}x^{-s-1}\,dx$へ書き換える式までは得られたものの、元の級数が発散する$0 < s < 1$側で「この別の式を関数とみなしてよいのか」「別の書き換えをすれば違う値を作れてしまうのではないか」という問いには答えられなかった。

この問いを断ち切るのが、局所べき級数展開から直ちに従う**一致の定理**である。実の$C^\infty$級関数とは異なり、共通の連結な領域$\Omega$上で正則な2つの関数は、$\Omega$の内部に1つでも集積点を持つ点集合上で値が一致すれば$\Omega$全体で**完全に一致する**（ただし一致の定理が保証するのは「共通の連結領域上に一価正則な延長が存在するときの一意性」であり、延長の存在自体や多価な解析接続の経路独立性までは保証しない）。そこで後半ではモレラの定理とパラメータ付き広義積分の正則性を証明し、実積分表示によって$\zeta(s)$を臨界帯$0 < \operatorname{Re}(s) < 1$を含む半平面へただ一通りに延長できることを確立する。

---

<a id="sec-8-1"></a>
## §8.1 一致の定理と最大値の原理——解析接続が「ただ一通り」に決まる理由

::: prereq
### 定義 6.1（開円板・開集合・領域） | <!--ref:complex-powers#def-6-1|第{n}章 §{n}.1 定義 {n}.1-->[第6章 §6.1 定義 6.1](./ch06-holomorphic-and-complex-powers.md#def-6-1)<!--/ref-->
開円板・開集合、および空でない連結開集合としての領域の定義。

### 命題 6.1（導関数が零の正則関数と定数判定） | <!--ref:complex-powers#prop-6-1|第{n}章 §{n}.2 命題 {n}.1-->[第6章 §6.2 命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref-->
領域上で正則な関数について、絶対値$\lvert f\rvert$が定数ならば$f$自身が定数になること。

### 定理 6.2（べき級数の収束半径と連続性） | <!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->
収束半径による絶対収束・発散の判定、および収束開円板内での和関数の連続性。

### 定理 7.4（コーシーの積分公式と平均値の性質） | <!--ref:cauchy-integral#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](./ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->
コーシーの積分公式から従う円周平均公式$f(z_0) = \frac{1}{2\pi}\int_0^{2\pi} f(z_0 + re^{i\theta})\,d\theta$。

### 定理 7.5（正則関数の解析性） | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
正則関数の開円板内でのべき級数展開可能性と、全階導関数の正則性。
:::

さて、いよいよ本章でゼータ関数にとって最も重要な定理——**一致の定理**——に到達する。実数の世界では「$(1, \infty)$上で同じ値でも$(0, 1)$上で違う$C^\infty$級関数」がいくらでも作れたが、正則関数の世界ではそのような継ぎ接ぎは一切許されない。

もっとも、正則関数であっても飛び飛びの点で一致するだけでは足りない。たとえば整関数$\sin(\pi z)$と定数関数$0$はすべての整数$z \in \mathbb{Z}$で値が一致するが、$z = \frac{1}{2}$では$\sin\frac{\pi}{2} = 1 \ne 0$となって一致しない（$\mathbb{Z}$は$\mathbb{C}$内に集積点を持たないため、直後の一致の定理の仮定を満たさない）。これに対して点列$z_n = 2 + \frac{1}{n}\ (n \in \mathbb{N})$のように領域の内点$a = 2$へ集積する点列上で一致していれば、$a$の周りのテイラー係数がすべて縛られ、全体が完全に一致してしまう。この「集積点1つから領域全体への拘束」を定式化したものが次の定理である。

<a id="thm-8-1"></a>
> **定理 8.1（一致の定理と零点の孤立性）**
> 領域$\Omega \subset \mathbb{C}$上で正則な2つの関数$f, g\colon \Omega \to \mathbb{C}$を考える。一致集合$Z := \{z \in \Omega : f(z) = g(z)\}$に対して、次の3条件は互いに同値である：
>
> 1. $\Omega$全体で$f(z) = g(z)$が成り立つ（すなわち$Z = \Omega$）。
> 2. $Z$は$\Omega$の内部に少なくとも1つの**集積点**（accumulation point）を持つ。すなわち、ある点$a \in \Omega$と点列$\{z_n\}_{n=1}^\infty \subset Z \setminus \{a\}$が存在して$\lim_{n \to \infty} z_n = a$が成り立つ。
> 3. ある点$a \in \Omega$において、すべての非負整数$k \in \mathbb{Z}_{\ge 0}$に対し$f^{(k)}(a) = g^{(k)}(a)$が成り立つ。
>
> とくに、領域$\Omega$上で恒等的には$0$でない正則関数$h$の零点集合$\{z \in \Omega : h(z) = 0\}$は、$\Omega$内に集積点を持たない（各零点$z_0 \in \Omega$の十分小さな近傍には他の零点が含まれないという意味で、零点は$\Omega$内で**孤立**している）。

**証明.** 差$h := f - g$を考えることで$g \equiv 0$の場合に帰着する（$Z = \{z \in \Omega : h(z) = 0\}$）。

- **(1) $\implies$ (2)**：$\Omega$は空でない開集合なので任意の点$a \in \Omega$の開円板$D(a, r) \subset \Omega$から$z_n := a + \frac{r}{n+1} \in Z \setminus \{a\}$をとれば$z_n \to a$となる。
- **(2) $\implies$ (3)**：$a \in \Omega$を$Z$の集積点とする（$z_n \in Z \setminus \{a\},\ z_n \to a$）。$D(a, R) \subset \Omega$となる半径$R > 0$を1つ選んで固定すると、<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)により$D(a, R)$上でべき級数展開$h(z) = \sum_{k=0}^\infty c_k(z - a)^k$（$c_k = \frac{h^{(k)}(a)}{k!}$）が成り立つ。まず$h$は$\Omega$上で正則ゆえ連続であり、$h(z_n) = 0$かつ$z_n \to a$から$c_0 = h(a) = \lim_{n \to \infty} h(z_n) = 0$を得る。

  もしすべての$k \ge 0$について$c_k = 0$であるという結論が成り立たないと仮定しよう（背理法）。すでに$c_0 = 0$なので、$c_k \ne 0$となる最小の整数$m \ge 1$が存在する。ここで任意の$r \in (0, R)$に対し、$h$のべき級数は$D(a, R)$内で絶対収束するため$\sum_{k=0}^\infty \lvert c_k\rvert r^k < \infty$であり、尾部を$r^m > 0$で割ることで
  $$
  \sum_{j=0}^\infty \lvert c_{m+j}\rvert r^j = \frac{1}{r^m}\sum_{k=m}^\infty \lvert c_k\rvert r^k < \infty
  $$
  を得る。したがってべき級数
  $$
  h_1(z) := \sum_{j=0}^\infty c_{m+j}(z - a)^j
  $$
  は任意の$r \in (0, R)$に対し$z = a + r$で絶対収束するため、<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref--> (2)よりその収束半径は$R$以上であり、同定理(1)より$h_1$は$D(a, R)$上で連続である。しかも$c_0 = \cdots = c_{m-1} = 0$ゆえ、すべての$z \in D(a, R)$で
  $$
  h(z) = (z - a)^m h_1(z)
  $$
  と括り出せ、$h_1(a) = c_m \ne 0$である。したがって連続性からある$\delta \in (0, R)$が存在し、すべての$z \in D(a, \delta)$で$\lvert h_1(z)\rvert \ge \frac{\lvert c_m\rvert}{2} > 0$となる。ところが$z_n \to a$かつ$z_n \ne a$ゆえ十分大きい$n$をとると$z_n \in D(a, \delta) \setminus \{a\}$となり、$0 = h(z_n) = (z_n - a)^m h_1(z_n) \ne 0$という矛盾が生じる。よってすべての$k \ge 0$で$c_k = 0$、すなわち$h^{(k)}(a) = 0$でなければならない。
- **(3) $\implies$ (1)**：集合
  $$
  U := \bigl\{z \in \Omega : \text{すべての } k \in \mathbb{Z}_{\ge 0} \text{ に対し } h^{(k)}(z) = 0\bigr\}
  $$
  およびその補集合$V := \Omega \setminus U$を定義する。仮定(3)より$a \in U$、すなわち$U \ne \emptyset$である。

  まず$U$が開集合であることを示す。任意の$z_0 \in U$に対し$D(z_0, R) \subset \Omega$をとると、<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)の展開$h(z) = \sum_{k=0}^\infty \frac{h^{(k)}(z_0)}{k!}(z - z_0)^k$の各係数がすべて$0$であるから、$D(z_0, R)$全体で$h(z) = 0$となる。したがってその開円板内のすべての点$z \in D(z_0, R)$でも全階導関数$h^{(k)}(z)$は$0$となり、$D(z_0, R) \subset U$である。

  次に$V$も開集合であることを示す。任意の$w_0 \in V$をとると、ある$k \in \mathbb{Z}_{\ge 0}$が存在して$h^{(k)}(w_0) \ne 0$である。$h^{(k)}$は$\Omega$上で正則ゆえ連続であるため、ある$r > 0$が存在して$D(w_0, r) \subset \Omega$かつすべての$z \in D(w_0, r)$で$h^{(k)}(z) \ne 0$となる。よって$D(w_0, r) \subset V$である。

  以上より$\Omega = U \cup V$は2つの交わらない開集合に分割され、$U \ne \emptyset$かつ$\Omega$は連結であるから、$V = \emptyset$すなわち$U = \Omega$となる。とくに$k = 0$として$\Omega$全体で$h(z) = 0$が成り立つ。

最後の零点の孤立性は、(1)$\iff$(2)の対偶「$h \not\equiv 0$ならば零点集合$Z$は$\Omega$内に集積点を持たない」そのものである。$\blacksquare$

一致の定理について、仮定を外した場合の反例を2つ確認しておこう。第1に、**「$\Omega$の連結性」を外すと成り立たない**：たとえば$\Omega = D(0, 1) \cup D(3, 1)$の上で$f$を$D(0, 1)$では$0$、$D(3, 1)$では$1$とおけば正則だが、$D(0, 1)$上で$0$に一致しても全体では$0$にならない。第2に、**「集積点$a$が境界点ではなく$\Omega$の内部に属する」という仮定を外すと成り立たない**：たとえば領域$\Omega = \mathbb{C} \setminus \{0\}$上の正則関数$h(z) = \sin(\pi/z)$は、$z_n = 1/n \in \Omega\ (n \in \mathbb{N})$で$h(z_n) = 0$となり、点列$\{z_n\}$は$0$に収束する。しかし$0 \notin \Omega$であるため一致の定理は適用できず、実際$h$は恒等的に$0$ではない。さらに実解析との対比も見逃せない<!--mn:mn-8-1-->。

::: margin mn-8-1 | 実解析との対比 | 実解析との対比も見逃せない
実数の世界では、無限回微分可能（$C^\infty$級）であっても原点で全階導関数が$0$になる非零関数が存在します。たとえば$g(x) = e^{-1/x^2}$（$x > 0$）、$g(x) = 0$（$x \le 0$）は$\mathbb{R}$上で$C^\infty$級かつ負の半直線全体で$0$ですが恒等的には$0$でありません（原点でのテイラー展開が$0$に潰れ、元の関数を復元できない）。

正則関数がこうした「局所的なゼロからの勝手な立ち上がり」を許さないのは、開集合上で複素微分可能なら必ず正の半径のべき級数に展開できる（<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->）という強力な解析性に裏打ちされているからです。
:::

::: tip ここを覚えておこう（後の章への伏線）：一致の定理が保証する「解析接続の絶対的一意性」
実軸上の開区間$(1, \infty)$全体の上で、あるいは点列$s = 2 + \frac{1}{n}\ (n \in \mathbb{N})$のように共通の連結な領域$\Omega \supset (1, \infty)$の内部に集積点を持つ点列上で一致する2つの関数が、ともに$\Omega$上で正則であるならば、<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](#thm-8-1)<!--/ref-->によって$\Omega$全体で完全に一致します（たとえば整数点列$s = 2, 3, 4, \dots$だけでは$\Omega$の内部に集積点を持たないため不十分であり、実際に整関数$0$と$\sin(\pi s)$はすべての整数で一致しても恒等的には等しくありません）。なお、一致の定理が保証するのは「共通の連結領域上に一価正則な延長が存在するときの一意性」であり、延長そのものの存在や多価関数に対する経路独立性までは保証しない点にも留意してください。

つまり、**実数$s > 1$における全自然数にわたるゼータ級数$\sum_{n=1}^\infty n^{-s}$という「たった1本の半直線上の情報」から、共通の連結領域への正則延長が存在しさえすれば、その値は最初からただ1通りに運命づけられている**のです。実際、本章<!--ref:identity-continuation#sec-8-4|§{n}.4-->[§8.4](#sec-8-4)<!--/ref-->では臨界帯$0 < \operatorname{Re}(s) < 1$を含む穿孔半平面$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$への延長を構成し、さらに後の<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->では虚軸と実部が負の領域$\operatorname{Re}(s) \le 0$（負の整数点を含む）にまで延ばして$\mathbb{C} \setminus \{1\}$全体への解析接続を確立しますが、どの領域においても非自明零点の位置を含め延長の値は一意に定まります。この意味で、第II部後半から第III部（<!--ch:gamma-function..zeros-->[第12章](./ch12-gamma-function-and-reflection.md)〜[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）の解析接続と零点計数、さらには第IV部・第V部以降の明示公式と素数分布の主役は「私たちが都合よく作った延長」ではなく、素数の世界がもともと内包している唯一無二の関数$\zeta(s)$です。
:::

次に、内部の各点での関数値がすべては分からず、周囲の境界上での大きさ$\lvert f(z)\rvert$の上界だけが分かっている場面を考えよう。実関数なら$1 - x^2$が端点$x = \pm 1$で$0$でも内点$x = 0$で$1$へ膨らむように、境界だけを抑えても内側でそれ以上に大きくなる心配がある。ところが正則関数では、平均値の性質と一致の定理を組み合わせることで、領域上の**非定数**正則関数の絶対値は内点で極大値も最大値もとれないという**最大値の原理**が得られる。

<a id="thm-8-2"></a>
> **定理 8.2（最大値の原理）**
> 領域$\Omega \subset \mathbb{C}$上の正則関数$f\colon \Omega \to \mathbb{C}$について、もし$\lvert f(z)\rvert$がある内点$z_0 \in \Omega$において$\Omega$全体での最大値（あるいは局所最大値、すなわちある$\delta > 0$に対し$z \in D(z_0, \delta) \subset \Omega$で$\lvert f(z)\rvert \le \lvert f(z_0)\rvert$）をとるならば、$f$は$\Omega$上で定数関数である。

**証明.** 局所最大値をとる点$z_0 \in \Omega$と$D(z_0, \delta) \subset \Omega$をとる。任意の$r \in (0, \delta)$に対して<!--ref:cauchy-integral#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->の平均値の性質を用いると、
$$
\begin{aligned}
\lvert f(z_0)\rvert
&= \left\lvert \frac{1}{2\pi}\int_0^{2\pi} f(z_0 + re^{i\theta})\,d\theta\right\rvert \\
&\le \frac{1}{2\pi}\int_0^{2\pi} \lvert f(z_0 + re^{i\theta})\rvert\,d\theta \le \lvert f(z_0)\rvert
\end{aligned}
$$
となる。したがって$\int_0^{2\pi} \bigl(\lvert f(z_0)\rvert - \lvert f(z_0 + re^{i\theta})\rvert\bigr)\,d\theta = 0$である。被積分関数は連続かつ非負であるから、すべての$\theta \in [0, 2\pi]$で$\lvert f(z_0 + re^{i\theta})\rvert = \lvert f(z_0)\rvert$が成り立つ。$r \in (0, \delta)$は任意ゆえ開円板$D(z_0, \delta)$全体で$\lvert f(z)\rvert = \lvert f(z_0)\rvert$（定数）となり、<!--ref:complex-powers#prop-6-1|第{n}章 命題 {n}.1-->[第6章 命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref--> (2)により$f$は$D(z_0, \delta)$上で定数関数$c := f(z_0)$である。よって$f$と定数関数$c$は領域$\Omega$内の開円板$D(z_0, \delta)$上で一致し、<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](#thm-8-1)<!--/ref-->（一致の定理）により$f$は$\Omega$全体で定数$c$に等しい。$\blacksquare$

とくに、閉円板$\overline{D(a, r)}$（$r > 0$）を含む開集合上で$f$が正則であれば、コンパクト集合$\overline{D(a, r)}$上の連続関数$\lvert f\rvert$は最大値をとり、もしそれが開円板$D(a, r)$の内点で達成されれば<!--ref:identity-continuation#thm-8-2|定理 {n}.2-->[定理 8.2](#thm-8-2)<!--/ref-->と連続性により$f$は$\overline{D(a, r)}$全体で定数となるから、いずれにせよ$\overline{D(a, r)}$上の$\lvert f(z)\rvert$の最大値は必ず円周$\lvert z - a\rvert = r$上で達成される。

たとえば$a = 0$かつ$f(0) = 0$のとき、原点周りのべき級数から$z$を括り出した商を$z \ne 0$で$g(z) := f(z)/z$、$g(0) := f'(0)$と補えば、$g$も$\overline{D(0, r)}$を含む開集合上で正則になる。したがって上の結論を$g$に適用すると、閉円板$\overline{D(0, r)}$全体で絶対値$\lvert g(z)\rvert$について$\lvert g(z)\rvert \le \max_{\lvert w\rvert = r}\lvert g(w)\rvert = \frac{1}{r}\max_{\lvert w\rvert = r}\lvert f(w)\rvert$が成り立つ。この$\lvert g(z)\rvert$の評価は、<!--ex:identity-continuation#exr-8-4|問題 {n}.4-->[問題 8.4](../exercises/ex08.md#exr-8-4)<!--/ex-->で$\lvert f(z)\rvert \le \lvert z\rvert$を導く計算に使うほか、<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch--><!--ref:hadamard-product#sec-16-1|§{n}.1-->[§16.1](./ch16-borel-caratheodory-and-hadamard-product.md#sec-16-1)<!--/ref-->でもまず同じ$\lvert f(z)\rvert \le \lvert z\rvert$を証明し、さらにそれを用いて無零点因子を制御する応用へ進む。

---

<a id="sec-8-2"></a>
## §8.2 モレラの定理とワイエルシュトラスの収束定理——正則関数の一様極限はなぜ正則なのか

::: prereq
### 補題 7.1（複素線積分の基本性質と項別積分） | <!--ref:cauchy-integral#lem-7-1|第{n}章 §{n}.1 補題 {n}.1-->[第7章 §7.1 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->
曲線像上で一様収束する連続関数列に対する項別積分。

### 定理 7.1（グルサの補題） | <!--ref:cauchy-integral#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-cauchy-integral-and-analyticity.md#thm-7-1)<!--/ref-->
開集合上で正則な関数について、内部に含まれる閉三角形の境界に沿う周回積分が$0$になること。

### 定理 7.2（星形領域における原始関数の存在） | <!--ref:cauchy-integral#thm-7-2|第{n}章 §{n}.2 定理 {n}.2-->[第7章 §7.2 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->
閉三角形の周回積分が$0$となる連続関数に対する、星形領域上の原始関数$F(z) = \int_{[z_0, z]} f(w)\,dw$の構成。

### 定理 7.5（正則関数の高階微分・コーシーの評価式） | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
正則関数の導関数もまた正則であること、および円周上の上界$M(r)$による$\lvert f^{(k)}(z_0)\rvert$の評価。
:::

実解析の世界では、連続関数や無限回微分可能な関数の列が一様収束しても、その極限が微分可能になるとは限らない（たとえば$C^\infty$級関数$\sqrt{x^2 + 1/n}$は、すべての$x \in \mathbb{R}$で$0 \le \sqrt{x^2 + 1/n} - \lvert x\rvert \le \frac{1}{\sqrt{n}}$を満たすため$n \to \infty$で$\mathbb{R}$上において一様に$\lvert x\rvert$へ収束するが、極限$\lvert x\rvert$は$x = 0$で尖っていて微分できない）。ところが正則関数の世界では、コーシーの積分定理の逆ともいえる**モレラの定理**によって、「各コンパクト集合上での一様極限が再び正則になり、しかも全階導関数まで各コンパクト集合上で一様収束する」という強力な安定性が成り立つ<!--mn:mn-8-2-->。

::: margin mn-8-2 | なぜ導関数まで一様収束するのか | 全階導関数まで各コンパクト集合上で一様収束する
実関数では$\frac{\sin(nx)}{n} \to 0$のように関数自体は一様収束しても、導関数$\cos(nx)$はたとえば$x = \pi$で$(-1)^n$と振動して収束しないことが珍しくありません。正則関数でこれが起きない理由は、<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (3)のコーシーの評価式$\lvert f_n^{(k)}(z) - f^{(k)}(z)\rvert \le \frac{k!}{r_{\min}^k}\sup_{w \in K'}\lvert f_n(w) - f(w)\rvert$にあります。

点$z$での微分のズレは周囲の小さな円周上の値$f_n - f$だけで抑えられるため、$f_n$自身が一様収束すれば、微分の操作さえ積分が肩代わりして自動的に全階導関数を一様収束へ引き上げるのです。
:::

次に、積分や極限で新しい正則関数を次々と作り出すための3つの基本定理——**モレラの定理**、**ワイエルシュトラスの収束定理**、そして**パラメータ付き広義積分の正則性**——を確立しよう。これが手に入れば、ディリクレ級数もガンマ関数もゼータの積分表示もすべて自由に正則関数として扱えるようになる。

<a id="thm-8-3"></a>
> **定理 8.3（モレラの定理とワイエルシュトラスの収束定理）**
> 1. **モレラの定理**（Morera's theorem）：開集合$\Omega \subset \mathbb{C}$上の連続関数$f\colon \Omega \to \mathbb{C}$が、$\Omega$に含まれるすべての閉三角形$\Delta \subset \Omega$に対して$\int_{\partial\Delta} f(z)\,dz = 0$を満たすならば、$f$は$\Omega$上で正則である。
> 2. **ワイエルシュトラスの収束定理**（Weierstrass's convergence theorem）：開集合$\Omega \subset \mathbb{C}$上で正則な関数の列$\{f_n\}_{n=1}^\infty$が、$\Omega$内の任意のコンパクト集合（とくに任意の閉円板$\overline{D(z_0, r)} \subset \Omega$）上で関数$f$に一様収束する（この収束を$\Omega$上の**広義一様収束**、compact uniform convergenceという）とする。このとき極限関数$f$は$\Omega$上で正則であり、さらに任意の$k \in \mathbb{N}$に対して導関数の列$\{f_n^{(k)}\}_{n=1}^\infty$もまた$\Omega$上で$f^{(k)}$に広義一様収束する。

**証明.** **(1)** **ジャチント・モレラ**（Giacinto Morera）の名を冠するこの定理は局所的な性質なので、任意の$z_0 \in \Omega$に対してある開円板$D(z_0, r) \subset \Omega$上で$f$が正則であることを示せばよい。<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref--> (1)の証明は、実は「星形領域$D(z_0, r)$上で$f$が連続であり、$D(z_0, r)$内のすべての閉三角形$\Delta$で$\int_{\partial\Delta} f(w)\,dw = 0$であること」しか使っていない。したがって$F(z) := \int_{[z_0, z]} f(w)\,dw$は$D(z_0, r)$上で正則かつ$F'(z) = f(z)$を満たす。ここで<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)により正則関数$F$の導関数$f = F'$もまた$D(z_0, r)$上で正則である。

**(2)** 各コンパクト集合上の一様収束から、$f$は$\Omega$上で連続である。$\Omega$内の任意の閉三角形$\Delta \subset \Omega$をとると、境界$\partial\Delta$はコンパクト集合ゆえ$\{f_n\}$は$\partial\Delta$上で$f$に一様収束する。各$f_n$は$\Omega$上で正則であるため<!--ref:cauchy-integral#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-cauchy-integral-and-analyticity.md#thm-7-1)<!--/ref--> (1)より$\int_{\partial\Delta} f_n(z)\,dz = 0$であり、<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)の項別積分によって$\int_{\partial\Delta} f(z)\,dz = \lim_{n\to\infty}\int_{\partial\Delta} f_n(z)\,dz = 0$となる。ゆえに(1)のモレラの定理から$f$は$\Omega$上で正則である。

次に任意のコンパクト集合$K \subset \Omega$と階数$k \in \mathbb{N}$に対し、$\{f_n^{(k)}\}$が$K$上で$f^{(k)}$に一様収束することを示す。$K = \emptyset$のときは空集合上の一様収束は自明ゆえ、以下$K \ne \emptyset$として$\sup_{z \in K}\lvert f_n^{(k)}(z) - f^{(k)}(z)\rvert \to 0$を確かめればよい。$K$の各点$z \in K$に対し$\overline{D(z, 2r_z)} \subset \Omega$となる半径$r_z > 0$をとると、開被覆$\{D(z, r_z)\}_{z \in K}$から有限部分被覆$D(z_1, r_1), \dots, D(z_m, r_m)$（$m \ge 1,\ r_j := r_{z_j}$）を選べる。そこで$r_{\min} := \min_{1 \le j \le m} r_j > 0$とおき、合併集合$K' := \bigcup_{j=1}^m \overline{D(z_j, 2r_j)} \subset \Omega$を考えると、$K'$は有限個の閉円板の和集合ゆえコンパクト集合である。しかも任意の$z \in K$に対してある$j$が存在して$z \in D(z_j, r_j)$（すなわち$\lvert z - z_j\rvert < r_j$）であり、半径を$R_z := 2r_j - \lvert z - z_j\rvert$とおくと$R_z > r_j \ge r_{\min} > 0$を満たし、任意の$w \in D(z, R_z)$について$\lvert w - z_j\rvert \le \lvert w - z\rvert + \lvert z - z_j\rvert < 2r_j$となる。したがって$\overline{D(z, r_{\min})} \subset D(z, R_z) \subset D(z_j, 2r_j) \subset K' \subset \Omega$が成り立ち、$r_{\min}$より真に大きい半径$R_z$の開円板$D(z, R_z)$が$\Omega$に収まる。よって$f_n - f$に開円板$D(z, R_z) \subset \Omega$と半径$r_{\min} \in (0, R_z)$で<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (3)（コーシーの評価式）を適用すると、
$$
\begin{aligned}
\sup_{z \in K} \lvert f_n^{(k)}(z) - f^{(k)}(z)\rvert
&\le \frac{k!}{r_{\min}^k} \sup_{w \in K'} \lvert f_n(w) - f(w)\rvert \\
&\xrightarrow{n \to \infty} 0
\end{aligned}
$$
となる。よって$f_n^{(k)}$は$\Omega$上で$f^{(k)}$に広義一様収束する。$\blacksquare$

---

<a id="sec-8-3"></a>
## §8.3 パラメータ付き広義積分の正則性——ルベーグ積分なしで極限交換を正当化する

::: prereq
### 定理 7.1（グルサの補題） | <!--ref:cauchy-integral#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-cauchy-integral-and-analyticity.md#thm-7-1)<!--/ref-->
正則関数の閉三角形の境界に沿う周回積分が$0$になること。

### 定理 7.5（高階導関数の積分公式とコーシーの評価式） | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
円周積分による高階導関数の表示公式および$\lvert \partial_s^k f(s_0, t)\rvert$を抑えるコーシーの評価式。

### 定理 8.3（モレラの定理とワイエルシュトラスの収束定理） | <!--ref:identity-continuation#thm-8-3|第{n}章 §{n}.2 定理 {n}.3-->[第8章 §8.2 定理 8.3](#thm-8-3)<!--/ref-->
三角形周回積分が零であることから正則性を判定するモレラの定理と、広義一様収束極限の正則性・項別微分。
:::

<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](#thm-8-3)<!--/ref-->を用いると、ゼータ関数やガンマ関数の積分表示の正則性を保証する**パラメータ付き広義積分の正則性定理**が、ルベーグ積分を一切仮定せずに次のように完全に証明できる<!--mn:mn-8-3-->。ここで見据えている典型例は、次節のゼータ積分$\int_1^\infty \{x\}x^{-s-1}\,dx$である。被積分関数$\{x\}x^{-s-1}$は各整数点$x = n$で不連続に跳ぶため連続関数だけを前提にすると扱いにくく、しかも$\operatorname{Re}(s) > 0$全体で一様な可積分優関数はとれない（$\operatorname{Re}(s) \to 0+$で積分の収束が悪化するため）。そこで下の定理では、このゼータ積分にそのまま使える十分条件として、有界閉区間ごとの「区分的連続性と片側極限の一様性」およびコンパクト集合$K$ごとの優関数$M_K(t)$を仮定に据える。

::: margin mn-8-3 | 証明の見取り図 | ルベーグ積分を一切仮定せずに次のように完全に証明できる
証明は2段階の極限の橋渡しで進みます。まず有限区間$[c_n, d_n]$上の積分$F_n(s)$では、仮定(2)の区分的連続性に従って$[c_n, d_n]$を有限個の部分閉区間に分割し、各端点の値を片側極限で補って閉区間ごとに同時連続にしたうえで、線積分とパラメータ積分の順序交換（リーマン積分のフビニの定理）を適用します。これにより、三角形周回積分とモレラの定理から$F_n(s)$の正則性が、円周積分とコーシーの高階導関数の積分公式から$F_n^{(k)}(s)$の微分公式が得られます。

次に$[c_n, d_n] \to (a, b)$へ広げるとき、コンパクト集合$K$上のすべての$s$を一括して抑える優関数$M_K(t)$（$\int_a^b M_K(t)\,dt < \infty$）があるおかげで、$F_n \to F$が$K$上一様収束に昇格し、ワイエルシュトラスの収束定理によって正則性と全階微分がそのまま$F$へ受け継がれます。
:::

<a id="thm-8-4"></a>
> **定理 8.4（パラメータ付き広義積分の正則性と積分記号下の微分）**
> $\Omega \subset \mathbb{C}$を開集合、$I = (a, b)$（$-\infty \le a < b \le +\infty$）を開区間とする。関数$f\colon \Omega \times I \to \mathbb{C}$が次の3条件を満たすと仮定する：
>
> 1. 任意の固定した$t \in I$に対して、写像$s \mapsto f(s, t)$は$\Omega$上で正則である。
> 2. $I$内の任意の有界閉区間$[c, d] \subset I$（$c < d$）に対して、$t$の有限個の分割点$c = t_0 < t_1 < \cdots < t_m = d$が存在し、各$\Omega \times (t_{j-1}, t_j)$上で$f(s, t)$は連続、かつ各端点の極限$\lim_{t \to t_{j-1}+}f(s, t)$および$\lim_{t \to t_j-}f(s, t)$が$\Omega$の任意のコンパクト集合上で一様に存在する（とくに$f$が$\Omega \times I$全体で連続な場合や、$\{t\}$のように$t \in \mathbb{N}$のみで跳ぶ区分的連続な重みを含む場合をカバーする）。
> 3. **$I$全体で可積分な優関数**：$\Omega$内の任意のコンパクト集合$K \subset \Omega$に対して、$I = (a, b)$内の各有限閉区間上で区分的連続かつ$I$全体で広義可積分な非負関数$M_K\colon I \to [0, \infty)$が存在して、
>
>    $$
>    \begin{aligned}
>    \lvert f(s, t)\rvert &\le M_K(t) \qquad (\forall (s, t) \in K \times I), \\
>    \int_a^b M_K(t)\,dt &< \infty
>    \end{aligned}
>    $$
>
>    が成り立つ。
>
> このとき広義リーマン積分<!--mn:mn-8-4-->
>
> $$
> F(s) := \int_a^b f(s, t)\,dt = \lim_{\substack{c \to a+ \\ d \to b-}} \int_c^d f(s, t)\,dt
> $$
>
> は$\Omega$上で収束して正則関数を定め、任意の$k \in \mathbb{N}$と$s \in \Omega$に対して積分記号下の微分
>
> $$
> F^{(k)}(s) = \int_a^b \frac{\partial^k f}{\partial s^k}(s, t)\,dt
> $$
>
> が成り立ち、右辺の広義積分もまた絶対収束する。
>
> ::: margin mn-8-4 | 補遺との接続 | 広義リーマン積分
> 実変数に対する広義リーマン積分の一般の極限交換定理は<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->冒頭で正面から証明し、ルベーグ積分への橋渡しは<!--ref:appendix#sec-A-1|{label} §{n}.1-->[巻末補遺 §A.1](./appendix.md#sec-A-1)<!--/ref-->で体系的に扱います。
>
> なお<!--ref:identity-continuation#thm-8-4|定理 {n}.4-->[定理 8.4](#thm-8-4)<!--/ref-->自体は、下の証明のとおり、有界閉区間上のリーマン積分の基本性質と既出の複素解析の基本定理（<!--ref:cauchy-integral#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-cauchy-integral-and-analyticity.md#thm-7-1)<!--/ref-->、<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->、<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](#thm-8-3)<!--/ref-->）から自己完結に証明されます。
> :::

**証明.** まず単調な列$c_n \downarrow a$と$d_n \uparrow b$（$a < c_n < d_n < b$）を選び、有界閉区間上の積分
$$
F_n(s) := \int_{c_n}^{d_n} f(s, t)\,dt
$$
を考える。

**ステップ1：$F_n(s)$が$\Omega$上で正則であり、$F_n^{(k)}(s) = \int_{c_n}^{d_n}\frac{\partial^k f}{\partial s^k}(s, t)\,dt$であること。**
$n$を固定する。条件(2)により$[c_n, d_n]$を有限個の部分閉区間$[t_{j-1}, t_j]$（$c_n = t_0 < t_1 < \cdots < t_m = d_n$）に分ける。各$j = 1, \dots, m$に対して関数$g_j\colon \Omega \times [t_{j-1}, t_j] \to \mathbb{C}$を、$t \in (t_{j-1}, t_j)$では$g_j(s, t) := f(s, t)$、両端点では条件(2)の片側極限
$$
\begin{aligned}
g_j(s, t_{j-1}) &:= \lim_{t \to t_{j-1}+} f(s, t), \\
g_j(s, t_j) &:= \lim_{t \to t_j-} f(s, t)
\end{aligned}
$$
で定める。まず、開区間$(t_{j-1}, t_j)$内から端点へ近づく点列$\tau_\ell \to t_{j-1}+$（あるいは$\tau_\ell \to t_j-$）をとると、条件(1)より各$s \mapsto f(s, \tau_\ell)$は$\Omega$上で正則であり、条件(2)より$\Omega$の任意のコンパクト集合上で$g_j(\cdot, t_{j-1})$（あるいは$g_j(\cdot, t_j)$）に一様収束する。したがって<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](#thm-8-3)<!--/ref--> (2)（ワイエルシュトラスの収束定理）により、両端点でも$s \mapsto g_j(s, t_{j-1})$および$s \mapsto g_j(s, t_j)$は$\Omega$上で正則（とくに連続）であり、ゆえにすべての$t \in [t_{j-1}, t_j]$について$s \mapsto g_j(s, t)$は$\Omega$上で正則である。

さらに$g_j$は端点を含めて$\Omega \times [t_{j-1}, t_j]$上で同時連続である。実際、任意の$s_0 \in \Omega$に対してコンパクト近傍$K_0 := \overline{D(s_0, \rho)} \subset \Omega$（$\rho > 0$）をとると、$t \to t_{j-1}+$の極限は$K_0$上で一様であり、かつ$s \mapsto g_j(s, t_{j-1})$は$s_0$で連続であるから、任意の$\varepsilon > 0$に対し十分小さい$\delta_1 > 0$と$\delta_2 \in (0, \rho]$を選ぶことで、$\lvert s - s_0\rvert < \delta_2$かつ$t \in [t_{j-1}, t_{j-1} + \delta_1) \cap [t_{j-1}, t_j]$のとき
$$
\begin{aligned}
\lvert g_j(s, t) - g_j(s_0, t_{j-1})\rvert
&\le \lvert g_j(s, t) - g_j(s, t_{j-1})\rvert \\
&\qquad + \lvert g_j(s, t_{j-1}) - g_j(s_0, t_{j-1})\rvert \\
&< \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon
\end{aligned}
$$
が成り立つ（右端点$t = t_j$でも同様、内点$t \in (t_{j-1}, t_j)$では条件(2)より連続）。

ここで各部分区間の積分を
$$
G_j(s) := \int_{t_{j-1}}^{t_j} g_j(s, t)\,dt \qquad (j = 1, \dots, m)
$$
とおくと、$g_j(s, t)$と$f(s, t)$は両端点でのみ値が異なり得るためリーマン積分は一致し、$F_n(s) = \sum_{j=1}^m G_j(s)$となる。いま$j$を固定し、$[\alpha, \beta] := [t_{j-1}, t_j]$、$g := g_j$と略記する。任意の点$s_0 \in \Omega$に対し$s_0$を内点に含む閉円板$K := \overline{D(s_0, \rho)} \subset \Omega$（$\rho > 0$）をとると、$g$はコンパクト集合$K \times [\alpha, \beta]$上で連続ゆえ一様連続である。よって$s' \to s_0$（$s' \in K$）のとき$\sup_{t \in [\alpha, \beta]}\lvert g(s', t) - g(s_0, t)\rvert \to 0$となり、$\lvert G_j(s') - G_j(s_0)\rvert \le (\beta - \alpha)\sup_{t \in [\alpha, \beta]}\lvert g(s', t) - g(s_0, t)\rvert \to 0$から$G_j$は$\Omega$上で連続である。

次に$\Omega$内の任意の閉三角形$\Delta \subset \Omega$をとると、境界$\partial\Delta$の各辺のパラメータ表示上で$(u, t) \mapsto g(\gamma(u), t)\gamma'(u)$は有界閉長方形上の連続関数であるから、リーマン積分のフビニの定理（有界閉長方形上の連続関数の反復積分順序交換、実部・虚部ごとに各辺へ適用）とすべての$t \in [\alpha, \beta]$に対する$s \mapsto g(s, t)$の正則性（<!--ref:cauchy-integral#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-cauchy-integral-and-analyticity.md#thm-7-1)<!--/ref--> (1)）により、
$$
\begin{aligned}
\int_{\partial\Delta} G_j(s)\,ds
&= \int_{\partial\Delta}\left(\int_\alpha^\beta g(s, t)\,dt\right)ds \\
&= \int_\alpha^\beta \left(\int_{\partial\Delta} g(s, t)\,ds\right)dt = \int_\alpha^\beta 0\,dt = 0
\end{aligned}
$$
が成り立つ。よって<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](#thm-8-3)<!--/ref--> (1)（モレラの定理）により各$G_j$は$\Omega$上で正則であり、その有限和$F_n = \sum_{j=1}^m G_j$も$\Omega$上で正則である。

さらに任意の$s_0 \in \Omega$と$D(s_0, R) \subset \Omega$（$0 < r < R$）に対し、円周$C(s_0, r)$のパラメータ区間$[0, 2\pi]$と$[\alpha, \beta]$の積上で被積分関数は連続であるから、同様に積分順序を交換して<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (2)を適用すれば、
$$
\begin{aligned}
G_j^{(k)}(s_0)
&= \frac{k!}{2\pi i}\int_{C(s_0, r)}\frac{G_j(s)}{(s - s_0)^{k+1}}\,ds \\
&= \int_\alpha^\beta \left(\frac{k!}{2\pi i}\int_{C(s_0, r)}\frac{g(s, t)}{(s - s_0)^{k+1}}\,ds\right)dt \\
&= \int_\alpha^\beta \frac{\partial^k g}{\partial s^k}(s_0, t)\,dt
\end{aligned}
$$
が成り立つ。ここで$g$はコンパクト集合$C(s_0, r) \times [\alpha, \beta]$上で一様連続であるため、高階導関数の円周積分表示と<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (3)により、任意の$t, t' \in [\alpha, \beta]$に対して
$$
\begin{aligned}
\left\lvert \frac{\partial^k g}{\partial s^k}(s_0, t') - \frac{\partial^k g}{\partial s^k}(s_0, t)\right\rvert
&\le \frac{k!}{r^k}\sup_{s \in C(s_0, r)}\lvert g(s, t') - g(s, t)\rvert \\
&\xrightarrow{t' \to t} 0
\end{aligned}
$$
となる。すなわち$t \mapsto \frac{\partial^k g_j}{\partial s^k}(s_0, t)$は両端点を含め閉区間$[t_{j-1}, t_j]$上で連続である。開区間$(t_{j-1}, t_j)$上では$\frac{\partial^k f}{\partial s^k}(s_0, t) = \frac{\partial^k g_j}{\partial s^k}(s_0, t)$であるから、元の関数$t \mapsto \frac{\partial^k f}{\partial s^k}(s_0, t)$は$[c_n, d_n]$上で（同じ議論により$I$内の任意の有限閉区間$[c, d] \subset I$上でも）区分的連続であり、有限個の分割点での値を変えてもリーマン積分は不変である。したがって$j = 1, \dots, m$について和をとれば
$$
\begin{aligned}
F_n^{(k)}(s_0)
&= \sum_{j=1}^m G_j^{(k)}(s_0) \\
&= \sum_{j=1}^m \int_{t_{j-1}}^{t_j} \frac{\partial^k f}{\partial s^k}(s_0, t)\,dt \\
&= \int_{c_n}^{d_n} \frac{\partial^k f}{\partial s^k}(s_0, t)\,dt
\end{aligned}
$$
が得られる。

**ステップ2：$F_n(s)$が広義一様収束し、$F$が正則であること。**
任意のコンパクト集合$K \subset \Omega$をとると、条件(3)の優関数$M_K(t)$により任意の$s \in K$と$c \in (a, c_n],\ d \in [d_n, b)$に対して
$$
\begin{aligned}
\left\lvert \int_c^d f(s, t)\,dt - \int_{c_n}^{d_n} f(s, t)\,dt\right\rvert
&\le \int_c^{c_n} M_K(t)\,dt + \int_{d_n}^d M_K(t)\,dt \\
&\xrightarrow{n \to \infty} 0
\end{aligned}
$$
が成り立つ（$\int_a^b M_K(t)\,dt < \infty$ゆえ広義積分のコーシー判定条件が$s \in K$に依らず一様に成り立つ）。したがって$F(s) = \int_a^b f(s, t)\,dt$は各点で絶対収束し、かつ$F_n(s)$は$K$上で$F(s)$に一様収束する。<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](#thm-8-3)<!--/ref--> (2)（ワイエルシュトラスの収束定理）により、$F$は$\Omega$上で正則であり、任意の$k \in \mathbb{N}$に対して$F_n^{(k)}$も$\Omega$上で$F^{(k)}$に広義一様収束する。

**ステップ3：$\frac{\partial^k f}{\partial s^k}(s, t)$に対する広義積分の収束と一致。**
任意の点$s_0 \in \Omega$を固定する。ステップ1の最後で確認したとおり、$t \mapsto \frac{\partial^k f}{\partial s^k}(s_0, t)$は$I$内の任意の有限閉区間$[c, d] \subset I$上で区分的連続ゆえリーマン積分可能である。いま$D(s_0, R) \subset \Omega$なる$R > 0$と$0 < r < R$を選び、コンパクト集合$K_r := \overline{D(s_0, r)} \subset D(s_0, R) \subset \Omega$に対する条件(3)の優関数$M_{K_r}(t)$をとる。任意の$t \in I$について$s \mapsto f(s, t)$は$D(s_0, R)$上で正則ゆえ、<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (3)（コーシーの評価式）から
$$
\begin{aligned}
\left\lvert \frac{\partial^k f}{\partial s^k}(s_0, t)\right\rvert
&\le \frac{k!}{r^k}\sup_{w \in C(s_0, r)} \lvert f(w, t)\rvert \\
&\le \frac{k!}{r^k} M_{K_r}(t) \qquad (\forall t \in I)
\end{aligned}
$$
が得られる。右辺は$I = (a, b)$全体で広義可積分であるから、広義リーマン積分$\int_a^b \frac{\partial^k f}{\partial s^k}(s_0, t)\,dt$は絶対収束し、その値は$c_n \downarrow a,\ d_n \uparrow b$に沿った極限に一致する。ゆえにステップ1・2と合わせて
$$
\begin{aligned}
\int_a^b \frac{\partial^k f}{\partial s^k}(s_0, t)\,dt
&= \lim_{n \to \infty}\int_{c_n}^{d_n} \frac{\partial^k f}{\partial s^k}(s_0, t)\,dt \\
&= \lim_{n \to \infty} F_n^{(k)}(s_0) = F^{(k)}(s_0)
\end{aligned}
$$
が成り立つ。$\blacksquare$

---

<a id="sec-8-4"></a>
## §8.4 ディリクレ級数の正則性と$\zeta(s)$の$\operatorname{Re}(s) > 0$への一意的解析接続

::: prereq
### 定理 2.1（算術の基本定理） | <!--ref:arithmetic-abel#thm-2-1|第{n}章 §{n}.1 定理 {n}.1-->[第2章 §2.1 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->
任意の自然数$n \in \mathbb{N}$の素因数分解の存在と一意性。

### 補題 4.1（ゼータ級数と対数重み付き級数の収束） | <!--ref:zeta-euler#lem-4-1|第{n}章 §{n}.1 補題 {n}.1-->[第4章 §4.1 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->
$\sigma_1 > 1$、$k \in \mathbb{Z}_{\ge 0}$に対する$\sum_{n=1}^\infty n^{-\sigma_1} < \infty$と$\sum_{n=1}^\infty (\log n)^k n^{-\sigma_1} < \infty$。

### 定理 4.3（実変数ゼータ関数のオイラー積表示） | <!--ref:zeta-euler#thm-4-3|第{n}章 §{n}.3 定理 {n}.3-->[第4章 §4.3 定理 4.3](./ch04-zeta-and-euler-product.md#thm-4-3)<!--/ref-->
集合$\mathcal{N}_P, \mathcal{N}_{P, K}$を用いたオイラー積の有限展開の仕組み。

### 定理 5.1（実数$s > 1$における$\zeta(s)$の逆数と対数微分） | <!--ref:zeta-wall#thm-5-1|第{n}章 §{n}.1 定理 {n}.1-->[第5章 §5.1 定理 5.1](./ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref-->
実数$s > 1$に対する$1/\zeta(s) = \sum_{n=1}^\infty \mu(n)n^{-s}$および$-\zeta'(s)/\zeta(s) = \sum_{n=1}^\infty \Lambda(n)n^{-s}$。

### 定理 5.3（実数$s > 1$での$\zeta(s)$の積分表示） | <!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->
すべての実数$s > 1$に対する表示$\zeta(s) = \frac{s}{s-1} - s\int_1^\infty \frac{\{x\}}{x^{s+1}}\,dx$。

### 定義 6.2（複素微分可能性と正則関数） | <!--ref:complex-powers#def-6-2|第{n}章 §{n}.1 定義 {n}.2-->[第6章 §6.1 定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->
複素微分係数の定義（増分を実軸方向に制限すれば実微分係数に一致すること）。

### 命題 6.3（正底の複素べき$a^s$とディリクレ項$n^{-s}$の性質） | <!--ref:complex-powers#prop-6-3|第{n}章 §{n}.4 命題 {n}.3-->[第6章 §6.4 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref-->
単項$s \mapsto n^{-s}$の整関数性、微分$\frac{d}{ds}(n^{-s}) = -(\log n)n^{-s}$、および$\lvert n^{-s}\rvert = n^{-\operatorname{Re}(s)}$。

### 定理 8.1（一致の定理） | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](#thm-8-1)<!--/ref-->
共通の連結領域内に一致集合の集積点があれば2つの正則関数が一致すること。

### 定理 8.3（ワイエルシュトラスの収束定理） | <!--ref:identity-continuation#thm-8-3|第{n}章 §{n}.2 定理 {n}.3-->[第8章 §8.2 定理 8.3](#thm-8-3)<!--/ref-->
広義一様収束する正則関数列の極限の正則性と、級数全体の項別微分。

### 定理 8.4（パラメータ付き広義積分の正則性） | <!--ref:identity-continuation#thm-8-4|第{n}章 §{n}.3 定理 {n}.4-->[第8章 §8.3 定理 8.4](#thm-8-4)<!--/ref-->
区分的連続な被積分関数と$I$全体で可積分な優関数のもとでの広義積分の正則性。
:::

いよいよ<!--ch:complex-powers..identity-continuation-->[第6章](./ch06-holomorphic-and-complex-powers.md)〜[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->で築き上げたすべての武器——複素べき$n^{-s}$、ワイエルシュトラスの収束定理、一致の定理、パラメータ付き広義積分の正則性——を総動員して、**ゼータ関数を実数の壁$s = 1$の向こう側へ、すなわち臨界帯$0 < \operatorname{Re}(s) < 1$へと解き放つ**。

<a id="thm-8-5"></a>
> **定理 8.5（ディリクレ級数の正則性と$\zeta(s)$の$\operatorname{Re}(s) > 0$への一意的解析接続）**
> 1. **ディリクレ級数の正則性**：数論的関数$f\colon \mathbb{N} \to \mathbb{C}$のディリクレ級数$F(s) = \sum_{n=1}^\infty \frac{f(n)}{n^s}$がある実数$\sigma_1 \in \mathbb{R}$で絶対収束するとき、$F(s)$は開半平面$\operatorname{Re}(s) > \sigma_1$上で絶対かつ広義一様収束して正則関数を定め、任意の$k \in \mathbb{N}$に対し項別微分$F^{(k)}(s) = (-1)^k \sum_{n=1}^\infty \frac{f(n)(\log n)^k}{n^s}$が成り立つ。
> 2. **$\operatorname{Re}(s) > 1$の複素ゼータ関数・オイラー積・無零点性**：$\zeta(s) = \sum_{n=1}^\infty \frac{1}{n^s}$は$\operatorname{Re}(s) > 1$上で正則で、絶対収束する積・級数表示
>
>    $$
>    \begin{aligned}
>    \zeta(s) &= \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}}, \\
>    \frac{1}{\zeta(s)} &= \sum_{n=1}^\infty \frac{\mu(n)}{n^s}, \\
>    -\frac{\zeta'(s)}{\zeta(s)} &= \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}
>    \end{aligned}
>    $$
>
>    が成り立つ。とくに$\operatorname{Re}(s) > 1$上で$\zeta(s) \ne 0$である。
> 3. **$\operatorname{Re}(s) > 0$への一意的解析接続と$s = 1$の単純極**：穿孔領域$\Omega_+ := \{s \in \mathbb{C} : \operatorname{Re}(s) > 0\} \setminus \{1\}$上で次を定義する：
>
>    $$
>    \begin{aligned}
>    I(s) &:= \int_1^\infty \frac{\{x\}}{x^{s+1}}\,dx \qquad (\operatorname{Re}(s) > 0), \\
>    \zeta(s) &:= \frac{s}{s - 1} - s I(s) \qquad (s \in \Omega_+).
>    \end{aligned}
>    $$
>
>    このとき$I(s)$は$\operatorname{Re}(s) > 0$全体で正則であり、$\zeta(s)$は$\Omega_+$上で正則かつ$\operatorname{Re}(s) > 1$上で(2)の級数と一致する。さらに$(s - 1)\zeta(s) = s - s(s - 1)I(s)$は$\operatorname{Re}(s) > 0$へ正則に延長でき、$s = 1$での値は$1$である（よって複素極限$\lim_{s \to 1}(s - 1)\zeta(s) = 1$が成り立ち、$s = 1$は単純極である）。しかも<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](#thm-8-1)<!--/ref-->より、$\Omega_+$上の正則関数として$(1, \infty)$（あるいは$\operatorname{Re}(s) > 1$）上で$\sum_{n=1}^\infty n^{-s}$と一致する延長はこの関数に限られる。

**証明.** **(1)** <!--ref:complex-powers#prop-6-3|第{n}章 命題 {n}.3-->[第6章 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (1), (3)より、$u_n(s) := f(n)n^{-s}$は整関数で$u_n'(s) = -f(n)(\log n)n^{-s}$、かつ$\operatorname{Re}(s) \ge \sigma_1$で$\lvert u_n(s)\rvert = \lvert f(n)\rvert n^{-\operatorname{Re}(s)} \le \lvert f(n)\rvert n^{-\sigma_1}$を満たす。$\sum_{n=1}^\infty \lvert f(n)\rvert n^{-\sigma_1} < \infty$より$\sum_{n=1}^\infty u_n(s)$は$\operatorname{Re}(s) \ge \sigma_1$で絶対かつ一様収束（とくに$\operatorname{Re}(s) > \sigma_1$で広義一様収束）する。よって<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](#thm-8-3)<!--/ref--> (2)から$F(s)$は$\operatorname{Re}(s) > \sigma_1$で正則であり、任意の$k \in \mathbb{N}$に対し$F^{(k)}(s) = \sum_{n=1}^\infty u_n^{(k)}(s) = (-1)^k \sum_{n=1}^\infty \frac{f(n)(\log n)^k}{n^s}$となる。

**(2)** 任意の$\sigma_1 > 1$に対し、<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1), (2)と$\lvert \mu(n)\rvert \le 1$、$0 \le \Lambda(n) \le \log n$により、$\zeta(s)$、$M_0(s) := \sum_{n=1}^\infty \frac{\mu(n)}{n^s}$、$L_0(s) := \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}$は$s = \sigma_1$で絶対収束する。よって(1)と$\sigma_1 > 1$の任意性から、これらは$\operatorname{Re}(s) > 1$で正則である。また複素微分（<!--ref:complex-powers#def-6-2|第{n}章 定義 {n}.2-->[第6章 定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->）で増分を実数$h \in \mathbb{R} \setminus \{0\}$に限れば、$(1, \infty)$上の複素導関数$\zeta'(s)$は<!--ch:zeta-euler..zeta-wall-->[第4章](./ch04-zeta-and-euler-product.md)〜[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->の実導関数に一致する。すると関数$M_0(s)\zeta(s) - 1$と$\zeta(s)L_0(s) + \zeta'(s)$は$\operatorname{Re}(s) > 1$で正則かつ<!--ref:zeta-wall#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](./ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref--> (1), (2)より$(1, \infty)$上で$0$となる。$(1, \infty)$は連結開半平面$\{\operatorname{Re}(s) > 1\}$内に集積点を持つため、<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](#thm-8-1)<!--/ref-->より$\operatorname{Re}(s) > 1$全体で
$$
\begin{aligned}
M_0(s)\zeta(s) &= 1, \\
\zeta(s)L_0(s) &= -\zeta'(s)
\end{aligned}
$$
が成り立つ。第1式より$\zeta(s) \ne 0$が従い、$\zeta(s)$で割れば$\frac{1}{\zeta(s)} = M_0(s)$、$-\frac{\zeta'(s)}{\zeta(s)} = L_0(s)$を得る。

次にオイラー積を示す。以下、$p$は素数を表す。$\sigma := \operatorname{Re}(s) > 1$なる$s \in \mathbb{C}$を固定し、実数$P \ge 2$に対して$P$以下の素因数しか持たない自然数の集合（$1$は空積として含む）を
$$
\mathcal{N}_P := \{n \in \mathbb{N} : p \mid n \Rightarrow p \le P\ (\forall p)\}
$$
とし、$K \in \mathbb{N}$に対し$\mathcal{N}_{P, K} := \{n \in \mathcal{N}_P : \nu_p(n) \le K\ (\forall p \le P)\}$とおく。$P$以下の素数を$p_1 < \cdots < p_r$と並べると、$\lvert p_j^{-s}\rvert = p_j^{-\sigma} \le 2^{-\sigma} < 1$ゆえ、等比級数$\sum_{k=0}^\infty p_j^{-ks}$は$(1 - p_j^{-s})^{-1}$に絶対収束する。一方、<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->により<!--ref:zeta-euler#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-zeta-and-euler-product.md#thm-4-3)<!--/ref-->と同様に有限積を展開して
$$
\prod_{j=1}^r \left(\sum_{k=0}^K \frac{1}{p_j^{ks}}\right) = \sum_{n \in \mathcal{N}_{P, K}} \frac{1}{n^s}
$$
を得る。$\sum_{n=1}^\infty n^{-s}$の絶対収束から部分級数$\sum_{n \in \mathcal{N}_P} n^{-s}$も絶対収束し、$n \in \mathcal{N}_P \setminus \mathcal{N}_{P, K}$では$n \ge 2^{K+1}$ゆえ、
$$
\begin{aligned}
&\left\lvert \sum_{n \in \mathcal{N}_P} \frac{1}{n^s} - \sum_{n \in \mathcal{N}_{P, K}} \frac{1}{n^s}\right\rvert \\
&\quad \le \sum_{n = 2^{K+1}}^\infty \frac{1}{n^\sigma} \xrightarrow{K \to \infty} 0
\end{aligned}
$$
となる。有限個の積で$K \to \infty$とすれば$E_P(s) := \prod_{p \le P} (1 - p^{-s})^{-1} = \sum_{n \in \mathcal{N}_P} n^{-s}$を得る。さらに$\{1, \dots, \lfloor P\rfloor\} \subseteq \mathcal{N}_P$より
$$
\begin{aligned}
\lvert \zeta(s) - E_P(s)\rvert
&= \left\lvert \sum_{n \in \mathbb{N} \setminus \mathcal{N}_P} \frac{1}{n^s}\right\rvert \\
&\le \sum_{n > P} \frac{1}{n^\sigma} \xrightarrow{P \to \infty} 0
\end{aligned}
$$
が従い、$\zeta(s) = \lim_{P \to \infty} E_P(s) = \prod_{p \in \mathcal{P}} (1 - p^{-s})^{-1}$が成り立つ。また任意の素数$p$で$\lvert 1 - p^{-s}\rvert \ge 1 - p^{-\sigma} \ge 1 - 2^{-\sigma} > 0$より
$$
\left\lvert \frac{1}{1 - p^{-s}} - 1\right\rvert = \frac{\lvert p^{-s}\rvert}{\lvert 1 - p^{-s}\rvert} \le \frac{p^{-\sigma}}{1 - 2^{-\sigma}}
$$
であり、$\sum_{p \in \mathcal{P}} p^{-\sigma} \le \sum_{n=1}^\infty n^{-\sigma} < \infty$から$\sum_{p \in \mathcal{P}} \lvert (1 - p^{-s})^{-1} - 1\rvert < \infty$となって無限積は絶対収束する（一般論は<!--ch:infinite-products-->[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->）。

**(3)** $\Omega := \{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$上で$I(s) := \int_1^\infty \{x\} x^{-s-1}\,dx$の正則性を示すため、$f(s, x) := \{x\} x^{-s-1}$と$I = (1, \infty)$に<!--ref:identity-continuation#thm-8-4|定理 {n}.4-->[定理 8.4](#thm-8-4)<!--/ref-->を適用する。

**条件(1)**：固定した$x > 1$に対し$s \mapsto \{x\}x^{-s-1}$は整関数ゆえ$\Omega$上で正則である。

**条件(2)**：小数部分$\{x\} = x - \lfloor x\rfloor$が跳ぶのは整数点$x = n \in \mathbb{N}$だけである。各区間$(n, n+1)$では、被積分関数$f(s, x) = \{x\}x^{-s-1}$は$\Omega \times [n, n+1]$全体で同時連続な$h_n(s, x) := (x - n)x^{-s-1}$に一致する。空集合上の一様収束は自明であり、任意の非空コンパクト集合$K \subset \Omega$では$h_n$が$K \times [n, n+1]$上で一様連続ゆえ、$f(s, x) = h_n(s, x)$は$x \to n+$で$h_n(s, n) = 0$へ、$x \to (n+1)-$で$h_n(s, n+1) = (n+1)^{-s-1}$へそれぞれ$K$上一様に収束する。任意の有界閉区間$[c, d] \subset (1, \infty)$（$c < d$）は内部の有限個の整数点で区切って各$[n, n+1]$へ収められるため、条件(2)が成り立つ。

**条件(3)**：任意のコンパクト集合$K \subset \Omega$について、$K = \emptyset$なら$M_\emptyset(x) := 0$ととればよい。以下$K \ne \emptyset$とする。このとき$s \mapsto \operatorname{Re}(s)$は$K$上で最小値$\sigma_0 := \min_{s \in K}\operatorname{Re}(s) > 0$をとり、すべての$(s, x) \in K \times (1, \infty)$に対し
$$
\begin{aligned}
\lvert \{x\} x^{-s-1}\rvert &\le x^{-\operatorname{Re}(s)-1} \le x^{-\sigma_0 - 1} =: M_K(x), \\
\int_1^\infty M_K(x)\,dx &= \frac{1}{\sigma_0} < \infty
\end{aligned}
$$
が成り立つ。以上により<!--ref:identity-continuation#thm-8-4|定理 {n}.4-->[定理 8.4](#thm-8-4)<!--/ref-->から、$I(s)$は$\Omega$全体で正則である。

これより$\zeta_+(s) := \frac{s}{s - 1} - s I(s)$は$\Omega_+ = \Omega \setminus \{1\}$で正則である。また$s \in \Omega_+$で$(s - 1)\zeta_+(s) = s - s(s - 1)I(s)$であり、右辺は$I(s)$の正則性から$\Omega$全体へ正則に延長され、$s = 1$での値は$1 - 0 = 1 \ne 0$となる。よって$\lim_{s \to 1}(s - 1)\zeta_+(s) = 1$であり、$s = 1$は単純極である（極と留数の一般論は<!--ch:residues-->[第9章](./ch09-laurent-series-and-residues.md)<!--/ch-->）。

一方、<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (1)より$(1, \infty)$上で$\zeta_+(s) = \sum_{n=1}^\infty n^{-s}$が成り立つため、まず半平面$\{\operatorname{Re}(s) > 1\}$上で一致の定理（<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](#thm-8-1)<!--/ref-->）を適用すると$\operatorname{Re}(s) > 1$全体でも$\zeta_+(s) = \sum_{n=1}^\infty n^{-s}$と一致する。次に定義域を$\Omega_+ = \Omega \setminus \{1\}$へ広げるが、その際$\Omega_+$が連結開集合（領域）であることが不可欠になる。実際、任意の2点$z_1, z_2 \in \Omega_+$は、線分$[z_1, z_2]$が$1$を通らなければそのまま、通るなら$\varepsilon \in \bigl(0, \min(1, \lvert z_1 - 1\rvert, \lvert z_2 - 1\rvert)\bigr)$をとり$D(1, \varepsilon)$内の部分を半径$\varepsilon$の小半円で迂回する連続曲線で$\Omega_+$内に結べる（弧状連結な開集合が2つの交わらない非空開集合に分割されると、曲線による引き戻しが$[0, 1]$の連結性に反するため、$\Omega_+$は連結である）。そして半直線$(1, \infty)$（あるいは$\{\operatorname{Re}(s) > 1\}$）は$\Omega_+$の内部に集積点を持つため、もう一度<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](#thm-8-1)<!--/ref-->を適用すれば、$\Omega_+$上の正則関数として$(1, \infty)$（または$\operatorname{Re}(s) > 1$）上で$\sum_{n=1}^\infty n^{-s}$と一致する延長は$\zeta_+(s)$に限られることが従う。$\blacksquare$

ここで、3つの表示・関数の有効範囲と性質の違いをはっきり区別しておこう。本書で元のディリクレ級数$\sum_{n=1}^\infty n^{-s}$とオイラー積の両方について絶対収束による$\zeta(s)$の表示を保証した範囲は$\operatorname{Re}(s) > 1$であり、他方で積分$I(s) = \int_1^\infty \{x\}x^{-s-1}\,dx$自体は$\operatorname{Re}(s) > 0$の全域で正則であるが、$\zeta_+(s) = \frac{s}{s - 1} - sI(s)$の右辺第1項には$s = 1$に単純極が残るため、延長$\zeta_+(s)$が正則である舞台は$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$となる（さらに虚軸や負の実部$\operatorname{Re}(s) \le 0$まで延びた$\mathbb{C} \setminus \{1\}$全域の解析接続は<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->でハンケル積分を用いて構成する）。

小数部分$\{x\}$の積分表示と一致の定理により、実軸を分断していた$s = 1$は平面上で回り込んで反対側へ渡れるたった1つの穴となった<!--mn:mn-8-5-->。これにより臨界帯$0 < \operatorname{Re}(s) < 1$も定義域に入り、元の級数$\sum_{n=1}^\infty n^{-s}$が正の項ばかりで$+\infty$へ発散する$s = \frac{1}{2}$でも、一意な延長$\zeta_+(s)$に代入すれば
$$
\zeta_+\!\left(\frac{1}{2}\right) = \frac{\frac{1}{2}}{\frac{1}{2} - 1} - \frac{1}{2}\int_1^\infty \{x\}x^{-3/2}\,dx = -1 - \frac{1}{2}I\!\left(\frac{1}{2}\right) < -1 < 0
$$
と有限かつ負の値がただ1つに確定する（臨界帯の実軸区間で$\zeta(s) < 0$が保たれることと、実際に$s = \frac{3}{4}$のような臨界帯内の点が形式検証でも解析接続の具体例になることは<!--ref:zeros#sec-17-1|第{n}章 §{n}.1-->[第17章 §17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#sec-17-1)<!--/ref-->および<!--ref:lean-verification#sec-84-2|第{n}章 §{n}.2-->[第84章 §84.2](./ch84-lean-formal-verification.md#sec-84-2)<!--/ref-->でも振り返る）。

::: margin mn-8-5 | 具体値の確認 | 回り込んで反対側へ渡れるたった1つの穴
実際に得られた延長$\zeta_+(s) = \frac{1}{s-1} + 1 - s\int_1^\infty \{x\}x^{-s-1}\,dx$から$s = 1$の極を取り除いて極限をとると、
$$
\lim_{s \to 1}\left(\zeta_+(s) - \frac{1}{s - 1}\right) = 1 - \int_1^\infty \frac{\{x\}}{x^2}\,dx
$$
となります。区間$[k, k+1]$ごとに積分すると$\sum_{k=1}^{N-1}\bigl(\log\frac{k+1}{k} - \frac{1}{k+1}\bigr) = \log N - H_N + 1$となるため、極限はオイラー＝マスケローニ定数$\gamma_{\mathrm{E}} = \lim_{N\to\infty}(H_N - \log N) \approx 0.577216$に一致します。

つまり$\zeta(s)$は$s = 1$の周りで$\frac{1}{s-1} + \gamma_{\mathrm{E}} + O(s-1)$と振る舞います。
:::

これで$\zeta(s)$は$\operatorname{Re}(s) > 0$（$s \ne 1$）上で正則かつ$s = 1$に1位の極を持つ関数として壁を越えたが、同時に新しい問いも生まれる——「極$s = 1$のように穴が空いた点の周りを積分路が一周するとき、積分はどれだけの量を拾い上げるのか。また今後出会う$\zeta(s)$の零点では$\zeta(s)$自身は正則ゆえ、そのまま周回積分しても$0$になって零点の情報は出てこないが、どうすれば積分で零点を捉えられるのか？」。実はそのためにこそ、後で導関数を関数自身で割った**対数微分$\frac{\zeta'(s)}{\zeta(s)}$**をとり、零点を極の留数として浮かび上がらせる発想が鍵になる。続く<!--ch:residues..infinite-products-->[第9章](./ch09-laurent-series-and-residues.md)〜[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->では、孤立特異点の寄与を測る**留数定理**、対数微分の境界一周積分から内部の零点と極の個数差を数える**偏角原理**、そして零点から関数を組み立てる**無限積**の理論を築き、<!--ch:gamma-function..functional-equation-->[第12章](./ch12-gamma-function-and-reflection.md)〜[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->で$\zeta(s)$を$\mathbb{C} \setminus \{1\}$全域の有理型関数へと解き放つ準備を整える。


<a id="fig-08-01"></a>
::: figure fig-08-01 対話型図解 8.1：特異点$s = 1$の迂回と半平面$\operatorname{Re}(s) > 0$への$\zeta(s)$の一意的解析接続
実軸上で$s = 1$の極により分断されていた$\zeta(s)$が、$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$上では$s = 1$を迂回して繋がり、臨界帯$0 < \operatorname{Re}(s) < 1$の値が$(1, \infty)$から一意に定まる様子を、$(s - 1)\zeta(s)$の$s = 1$での延長値$1$とともに観察する図解。
:::

---

<a id="sec-8-5"></a>
## §8.5 演習問題

---

<a id="col-08-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ワイエルシュトラスの「円板の鎖」による解析接続とリーマン1859年の飛躍
#### 1. 「1つの数式」と「1つの関数」が切り離された日

18世紀の解析学では、関数はしばしば「$\sum n^{-s}$」のような特定の解析的表現（数式）と強く結びつけて捉えられていた。オイラー自身は発散級数の形式的操作などを通じて負の整数や$s = 0$における$\zeta(s)$の値に相当する関係を見出していたものの、級数が収束しない領域で「関数そのもの」をどう厳密に定義し正当化するかという基礎はまだ整っていなかった。

この見方を刷新し、現代的な**解析接続**（analytic continuation）の考え方を確立したのが、ドイツの数学者**カール・ワイエルシュトラス**（Karl Weierstrass）とリーマンであった。ワイエルシュトラスは、正則関数が常に局所的なべき級数（円板）で書けることを足がかりに、ある収束円板の縁近くの点を中心として級数を展開し直すと、新しい収束円板が元の円板の外側へはみ出し得ることに着目した。こうして円板を数珠繋ぎの鎖（chain of disks）のように経路に沿って連ねていくことで、元の数式の収束半径を越えた先へ関数を伸ばしていく手法を体系化したのである（ただし円板の鎖による継続は一般には辿る経路に依存し、対数関数のように特異点の周りを一周すると元の値と食い違う多価性を生じ得る）。さらにワイエルシュトラスは、本章の<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](#thm-8-3)<!--/ref-->（ワイエルシュトラスの収束定理）によって「各部分和や切断積分が正則であるとき、その広義一様収束が正則性をそのまま極限へ運ぶ」ことを保証した。

#### 2. 一致の定理が支える一価延長の一意性と1859年のリーマン

これに対して<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](#thm-8-1)<!--/ref-->の**一致の定理**が保証するのは、円板の鎖による経路ごとの継続とは区別されるべき「あらかじめ**同じ連結な領域の上に一価の正則関数として延長できたときの一意性**」である。たとえば、ある人が本章<!--ref:identity-continuation#sec-8-4|§{n}.4-->[§8.4](#sec-8-4)<!--/ref-->の「積分表示」を用いて穿孔領域$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$上の正則関数を作り、別の人が「交代級数の商$\eta(s)/(1 - 2^{1-s})$」（<!--ex:identity-continuation#exr-8-2|問題 {n}.2-->[問題 8.2](../exercises/ex08.md#exr-8-2)<!--/ex-->）や後章の「ハンケル路」を使って延長したとしても、両者がともに正則となる共通の連結な領域の上で実軸$(1, \infty)$での値が一致している限り、その共通領域全体で**必然的にまったく同じ1つの関数になる**（なお商$\eta(s)/(1 - 2^{1-s})$がそのまま定義されるのは分母が零にならない$\{\operatorname{Re}(s) > 0\} \setminus \{1 + \frac{2\pi i k}{\log 2} : k \in \mathbb{Z}\}$の範囲であり、$s = 1$以外の分母の零点$s_k = 1 + \frac{2\pi i k}{\log 2}\ (k \in \mathbb{Z} \setminus \{0\})$については、<!--ref:identity-continuation#thm-8-5|定理 {n}.5-->[定理 8.5](#thm-8-5)<!--/ref--> (3)の延長との一致から$\eta(s_k) = 0$が従い、見かけ上の特異点を除いて$\Omega_+$全体で正則に繋がることが<!--ex:identity-continuation#exr-8-2|問題 {n}.2-->[問題 8.2](../exercises/ex08.md#exr-8-2)<!--/ex-->で確認される）。

1859年論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）の冒頭でリーマンは、級数$\sum_{n=1}^\infty n^{-s}$とオイラー積が$\operatorname{Re}(s) > 1$で収束することを述べた直後に、複素積分表示を導入して、$s = 1$に1位の極を持つことを除けばすべての複素数$s \in \mathbb{C} \setminus \{1\}$に対して有効な一価正則関数（全平面$\mathbb{C}$上の有理型関数）として$\zeta(s)$を定義し直した。1851年の学位論文（[`[Rie1851]`](../references/bibliography.md#bib-rie1851)）をはじめとする19世紀半ばの複素関数論において、正則関数の局所的な振る舞いが共通の連結領域全体での値を一意に決めるという構造が明確になっていたからこそ、表示式を差し替えて定義域を押し広げるこの手法が厳密な数学的基盤を持つことになったのである。
:::
