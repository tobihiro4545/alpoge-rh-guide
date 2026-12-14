# 第<!--chnum:identity-continuation-->7<!--/chnum-->章 一致の定理とパラメータ積分——局所が全体を縛り上げ、$\zeta(s)$が壁を越える

<!--ch:cauchy-integral-->[第6章](./ch06-cauchy-integral-and-analyticity.md)<!--/ch-->で証明したコーシーの積分公式は、「たった1回複素微分可能な正則関数は、自動的に局所べき級数展開できる（解析的である）」という驚異の性質をもたらした。このべき級数展開の威力は、複素関数に実関数にはない鉄壁の剛性を与える。

すなわち、どんなに狭い領域や集積点を持つ点列上で2つの正則関数が一致しただけで、それらが正則に延びる連結領域全体で値が**ただ1通りに完全に一致する（一致の定理）**のである。さらに極限操作や広義積分によって新しい正則関数を作り出すための武器（モレラの定理・ワイエルシュトラスの収束定理・パラメータ付き広義積分の正則性）をすべて揃えたとき、私たちはついに実数$s = 1$の壁を回り込んで、リーマンゼータ関数$\zeta(s)$を臨界帯$0 < \operatorname{Re}(s) < 1$の内部へと一意的に解き放つことができる。

---

<a id="sec-7-1"></a>
## §7.1 一致の定理と最大値の原理——解析接続が「ただ一通り」に決まる理由

::: prereq
### 定義 5.1・命題 5.1（領域・定数判定） | <!--ref:complex-powers#prop-5-1|第{n}章 §{n}.2 命題 {n}.1-->[第5章 §5.2 命題 5.1](./ch05-holomorphic-and-complex-powers.md#prop-5-1)<!--/ref-->
領域の連結性の定義と、領域上で$\lvert f\rvert$が定数なら$f$自身が定数になること。

### 定理 6.4・定理 6.5（平均値の性質と解析性） | <!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref-->
コーシーの積分公式から従う円周平均公式（<!--ref:cauchy-integral#thm-6-4|第{n}章 定理 {n}.4-->[第6章 定理 6.4](./ch06-cauchy-integral-and-analyticity.md#thm-6-4)<!--/ref-->）と、正則関数の開円板内でのべき級数展開可能性。
:::

さて、いよいよ本章でゼータ関数にとって最も重要な定理——**一致の定理**——に到達する。実数の世界では「$(1, \infty)$上で同じ値でも$(0, 1)$上で違う$C^\infty$級関数」がいくらでも作れたが、正則関数の世界ではそのような継ぎ接ぎは一切許されない。

<a id="thm-7-1"></a>
> **定理 7.1（一致の定理と零点の孤立性）**
> 領域$\Omega \subset \mathbb{C}$上で正則な2つの関数$f, g\colon \Omega \to \mathbb{C}$を考える。一致集合$Z := \{z \in \Omega : f(z) = g(z)\}$に対して、次の3条件は互いに同値である：
>
> 1. $\Omega$全体で$f(z) = g(z)$が成り立つ（すなわち$Z = \Omega$）。
> 2. $Z$は$\Omega$の内部に少なくとも1つの**集積点**（accumulation point）を持つ。すなわち、ある点$a \in \Omega$と点列$\{z_n\}_{n=1}^\infty \subset Z \setminus \{a\}$が存在して$\lim_{n \to \infty} z_n = a$が成り立つ。
> 3. ある点$a \in \Omega$において、すべての非負整数$k \in \mathbb{Z}_{\ge 0}$に対し$f^{(k)}(a) = g^{(k)}(a)$が成り立つ。
>
> とくに、領域$\Omega$上で恒等的には$0$でない正則関数$h$の零点集合$\{z \in \Omega : h(z) = 0\}$は、$\Omega$内に集積点を持たない（各零点$z_0 \in \Omega$の十分小さな近傍には他の零点が含まれないという意味で、零点は$\Omega$内で**孤立**している）。

**証明.** 差$h := f - g$を考えることで$g \equiv 0$の場合に帰着する（$Z = \{z \in \Omega : h(z) = 0\}$）。

- **(1) $\implies$ (2)**：$\Omega$は空でない開集合なので任意の点$a \in \Omega$の開円板$D(a, r) \subset \Omega$から$z_n := a + \frac{r}{n+1} \in Z \setminus \{a\}$をとれば$z_n \to a$となる。
- **(2) $\implies$ (3)**：$a \in \Omega$を$Z$の集積点とする（$z_n \in Z \setminus \{a\},\ z_n \to a$）。$D(a, R) \subset \Omega$となる半径$R > 0$を1つ選んで固定すると、<!--ref:cauchy-integral#thm-6-5|第{n}章 定理 {n}.5-->[第6章 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (1)により$D(a, R)$上でべき級数展開$h(z) = \sum_{k=0}^\infty c_k(z - a)^k$（$c_k = \frac{h^{(k)}(a)}{k!}$）が成り立つ。

  もしすべての$k \ge 0$について$c_k = 0$であるという結論が成り立たないと仮定しよう（背理法）。すると$c_k \ne 0$となる最小の非負整数$m \ge 0$が存在し、$D(a, R)$上で
  $$
  h(z) = (z - a)^m \psi(z), \qquad \psi(z) := \sum_{j=0}^\infty c_{m+j}(z - a)^j
  $$
  と括り出せる。べき級数$\psi(z)$の収束半径は$R$以上ゆえ$\psi$は$D(a, R)$上で連続であり、$\psi(a) = c_m \ne 0$である。したがって連続性からある$\delta \in (0, R)$が存在し、すべての$z \in D(a, \delta)$で$\lvert \psi(z)\rvert \ge \frac{\lvert c_m\rvert}{2} > 0$となる。ところが$z_n \to a$かつ$z_n \ne a$ゆえ十分大きい$n$をとると$z_n \in D(a, \delta) \setminus \{a\}$となり、$0 = h(z_n) = (z_n - a)^m \psi(z_n) \ne 0$という矛盾が生じる。よってすべての$k \ge 0$で$c_k = 0$、すなわち$h^{(k)}(a) = 0$でなければならない。
- **(3) $\implies$ (1)**：集合
  $$
  U := \bigl\{z \in \Omega : \text{すべての } k \in \mathbb{Z}_{\ge 0} \text{ に対し } h^{(k)}(z) = 0\bigr\}
  $$
  およびその補集合$V := \Omega \setminus U$を定義する。仮定(3)より$a \in U$、すなわち$U \ne \emptyset$である。

  まず$U$が開集合であることを示す。任意の$z_0 \in U$に対し$D(z_0, R) \subset \Omega$をとると、<!--ref:cauchy-integral#thm-6-5|第{n}章 定理 {n}.5-->[第6章 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (1)の展開$h(z) = \sum_{k=0}^\infty \frac{h^{(k)}(z_0)}{k!}(z - z_0)^k$の各係数がすべて$0$であるから、$D(z_0, R)$全体で$h(z) = 0$となる。したがってその開円板内のすべての点$z \in D(z_0, R)$でも全階導関数$h^{(k)}(z)$は$0$となり、$D(z_0, R) \subset U$である。

  次に$V$も開集合であることを示す。任意の$w_0 \in V$をとると、ある$k \in \mathbb{Z}_{\ge 0}$が存在して$h^{(k)}(w_0) \ne 0$である。$h^{(k)}$は$\Omega$上で正則ゆえ連続であるため、ある$r > 0$が存在して$D(w_0, r) \subset \Omega$かつすべての$z \in D(w_0, r)$で$h^{(k)}(z) \ne 0$となる。よって$D(w_0, r) \subset V$である。

  以上より$\Omega = U \cup V$は2つの交わらない開集合に分割され、$U \ne \emptyset$かつ$\Omega$は連結であるから、$V = \emptyset$すなわち$U = \Omega$となる。とくに$k = 0$として$\Omega$全体で$h(z) = 0$が成り立つ。

最後の零点の孤立性は、(1)$\iff$(2)の対偶「$h \not\equiv 0$ならば零点集合$Z$は$\Omega$内に集積点を持たない」そのものである。$\blacksquare$

一致の定理について、仮定を外した場合の反例を2つ確認しておこう（`AGENTS.md` §2.4 項目16の精神である）。第1に、**「$\Omega$の連結性」を外すと成り立たない**：たとえば$\Omega = D(0, 1) \cup D(3, 1)$の上で$f$を$D(0, 1)$では$0$、$D(3, 1)$では$1$とおけば正則だが、$D(0, 1)$上で$0$に一致しても全体では$0$にならない。第2に、**「集積点$a$が境界点ではなく$\Omega$の内部に属する」という仮定を外すと成り立たない**：たとえば領域$\Omega = \mathbb{C} \setminus \{0\}$上の正則関数$h(z) = \sin(\pi/z)$は、$z_n = 1/n \in \Omega\ (n \in \mathbb{N})$で$h(z_n) = 0$となり、点列$\{z_n\}$は$0$に収束する。しかし$0 \notin \Omega$であるため一致の定理は適用できず、実際$h$は恒等的に$0$ではない。

::: tip ここを覚えておこう（後の章への伏線）：一致の定理が保証する「解析接続の絶対的一意性」
実軸上の開区間$(1, \infty)$の任意の点列（たとえば$s = 2, 3, 4, \dots$ではなく、$s = 2 + \frac{1}{n}$のように区間内に集積点を持つ列、あるいは開区間$(1, \infty)$全体）の上で一致する2つの正則関数が、ともに大きな領域$\Omega \supset (1, \infty)$上で正則であるならば、<!--ref:identity-continuation#thm-7-1|定理 {n}.1-->[定理 7.1](#thm-7-1)<!--/ref-->によって$\Omega$全体で完全に一致します。

つまり、**実数$s > 1$の素数和$\sum_{n=1}^\infty n^{-s}$という「たった1本の半直線上の情報」だけで、複素平面の反対側（臨界帯$0 < \operatorname{Re}(s) < 1$や負の整数点$\operatorname{Re}(s) < 0$）における$\zeta(s)$の値も、非自明零点がどこに現れるかも、最初からただ1通りに運命づけられている**のです。この意味で、第II部〜第V部の主役は「私たちが都合よく作った延長」ではなく、素数の世界がもともと内包している唯一無二の関数$\zeta(s)$です。
:::

一致の定理と平均値の性質を組み合わせると、領域上の正則関数の絶対値が内点で極大値をとれないという**最大値の原理**も瞬時に得られる。

<a id="thm-7-2"></a>
> **定理 7.2（最大値の原理）**
> 領域$\Omega \subset \mathbb{C}$上の正則関数$f\colon \Omega \to \mathbb{C}$について、もし$\lvert f(z)\rvert$がある内点$z_0 \in \Omega$において$\Omega$全体での最大値（あるいは局所最大値、すなわちある$\delta > 0$に対し$z \in D(z_0, \delta) \subset \Omega$で$\lvert f(z)\rvert \le \lvert f(z_0)\rvert$）をとるならば、$f$は$\Omega$上で定数関数である。

**証明.** 局所最大値をとる点$z_0 \in \Omega$と$D(z_0, \delta) \subset \Omega$をとる。任意の$r \in (0, \delta)$に対して<!--ref:cauchy-integral#thm-6-4|第{n}章 定理 {n}.4-->[第6章 定理 6.4](./ch06-cauchy-integral-and-analyticity.md#thm-6-4)<!--/ref-->の平均値の性質を用いると、
$$
\begin{aligned}
\lvert f(z_0)\rvert
&= \left\lvert \frac{1}{2\pi}\int_0^{2\pi} f(z_0 + re^{i\theta})\,d\theta\right\rvert \\
&\le \frac{1}{2\pi}\int_0^{2\pi} \lvert f(z_0 + re^{i\theta})\rvert\,d\theta \le \lvert f(z_0)\rvert
\end{aligned}
$$
となる。したがって$\int_0^{2\pi} \bigl(\lvert f(z_0)\rvert - \lvert f(z_0 + re^{i\theta})\rvert\bigr)\,d\theta = 0$である。被積分関数は連続かつ非負であるから、すべての$\theta \in [0, 2\pi]$で$\lvert f(z_0 + re^{i\theta})\rvert = \lvert f(z_0)\rvert$が成り立つ。$r \in (0, \delta)$は任意ゆえ開円板$D(z_0, \delta)$全体で$\lvert f(z)\rvert = \lvert f(z_0)\rvert$（定数）となり、<!--ref:complex-powers#prop-5-1|第{n}章 命題 {n}.1-->[第5章 命題 5.1](./ch05-holomorphic-and-complex-powers.md#prop-5-1)<!--/ref--> (2)により$f$は$D(z_0, \delta)$上で定数関数$c := f(z_0)$である。よって$f$と定数関数$c$は領域$\Omega$内の開円板$D(z_0, \delta)$上で一致し、<!--ref:identity-continuation#thm-7-1|定理 {n}.1-->[定理 7.1](#thm-7-1)<!--/ref-->（一致の定理）により$f$は$\Omega$全体で定数$c$に等しい。$\blacksquare$


---

<a id="sec-7-2"></a>
## §7.2 モレラの定理とワイエルシュトラスの収束定理——正則関数の一様極限はなぜ正則なのか

::: prereq
### 補題 6.1・定理 6.1・定理 6.2（項別積分とグルサの補題） | <!--ref:cauchy-integral#thm-6-1|第{n}章 §{n}.1 定理 {n}.1-->[第6章 §6.1 定理 6.1](./ch06-cauchy-integral-and-analyticity.md#thm-6-1)<!--/ref-->
曲線像上の一様収束による項別積分、三角形周回積分が$0$になるグルサの補題、および星形領域上の原始関数構成。

### 定理 6.5（正則関数の高階微分・コーシーの評価式） | <!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref-->
正則関数の導関数もまた正則であること、および円周上の上界$M(r)$による$\lvert f^{(k)}(z_0)\rvert$の評価。
:::

実解析の世界では、連続関数や無限回微分可能な関数の列が一様収束しても、その極限が微分可能になるとは限らない（たとえば$\sqrt{x^2 + 1/n}$はすべて$C^\infty$級でありながら、$n \to \infty$で尖った絶対値関数$\lvert x\rvert$へ一様収束する）。ところが正則関数の世界では、コーシーの積分定理の逆ともいえる**モレラの定理**によって、「コンパクト集合上の一様極限が再び正則になり、しかも全階導関数まで一様収束する」という強力な安定性が成り立つ。

次に、積分や極限で新しい正則関数を次々と作り出すための3つの基本定理——**モレラの定理**、**ワイエルシュトラスの収束定理**、そして**パラメータ付き広義積分の正則性**——を確立しよう。これが手に入れば、ディリクレ級数もガンマ関数もゼータの積分表示もすべて自由に正則関数として扱えるようになる。

<a id="thm-7-3"></a>
> **定理 7.3（モレラの定理とワイエルシュトラスの収束定理）**
> 1. **モレラの定理**（Morera's theorem）：開集合$\Omega \subset \mathbb{C}$上の連続関数$f\colon \Omega \to \mathbb{C}$が、$\Omega$に含まれるすべての閉三角形$\Delta \subset \Omega$に対して$\int_{\partial\Delta} f(z)\,dz = 0$を満たすならば、$f$は$\Omega$上で正則である。
> 2. **ワイエルシュトラスの収束定理**（Weierstrass's convergence theorem）：開集合$\Omega \subset \mathbb{C}$上で正則な関数の列$\{f_n\}_{n=1}^\infty$が、$\Omega$内の任意のコンパクト集合（とくに任意の閉円板$\overline{D(z_0, r)} \subset \Omega$）上で関数$f$に一様収束する（この収束を$\Omega$上の**広義一様収束**、compact uniform convergenceという）とする。このとき極限関数$f$は$\Omega$上で正則であり、さらに任意の$k \in \mathbb{N}$に対して導関数の列$\{f_n^{(k)}\}_{n=1}^\infty$もまた$\Omega$上で$f^{(k)}$に広義一様収束する。

**証明.** **(1)** **ジャチント・モレラ**（Giacinto Morera）の名を冠するこの定理は局所的な性質なので、任意の$z_0 \in \Omega$に対してある開円板$D(z_0, r) \subset \Omega$上で$f$が正則であることを示せばよい。<!--ref:cauchy-integral#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-cauchy-integral-and-analyticity.md#thm-6-2)<!--/ref--> (1)の証明は、実は「星形領域$D(z_0, r)$上で$f$が連続であり、$D(z_0, r)$内のすべての閉三角形$\Delta$で$\int_{\partial\Delta} f(w)\,dw = 0$であること」しか使っていない。したがって$F(z) := \int_{[z_0, z]} f(w)\,dw$は$D(z_0, r)$上で正則かつ$F'(z) = f(z)$を満たす。ここで<!--ref:cauchy-integral#thm-6-5|第{n}章 定理 {n}.5-->[第6章 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (1)により正則関数$F$の導関数$f = F'$もまた$D(z_0, r)$上で正則である。

**(2)** 各コンパクト集合上の一様収束から、$f$は$\Omega$上で連続である。$\Omega$内の任意の閉三角形$\Delta \subset \Omega$をとると、境界$\partial\Delta$はコンパクト集合ゆえ$\{f_n\}$は$\partial\Delta$上で$f$に一様収束する。各$f_n$は$\Omega$上で正則であるため<!--ref:cauchy-integral#thm-6-1|第{n}章 定理 {n}.1-->[第6章 定理 6.1](./ch06-cauchy-integral-and-analyticity.md#thm-6-1)<!--/ref--> (1)より$\int_{\partial\Delta} f_n(z)\,dz = 0$であり、<!--ref:cauchy-integral#lem-6-1|第{n}章 補題 {n}.1-->[第6章 補題 6.1](./ch06-cauchy-integral-and-analyticity.md#lem-6-1)<!--/ref--> (4)の項別積分によって$\int_{\partial\Delta} f(z)\,dz = \lim_{n\to\infty}\int_{\partial\Delta} f_n(z)\,dz = 0$となる。ゆえに(1)のモレラの定理から$f$は$\Omega$上で正則である。

次に任意のコンパクト集合$K \subset \Omega$と階数$k \in \mathbb{N}$に対して$\sup_{z \in K}\lvert f_n^{(k)}(z) - f^{(k)}(z)\rvert \to 0$を示す。$K$の各点$z \in K$に対し$\overline{D(z, 2r_z)} \subset \Omega$となる半径$r_z > 0$をとると、開被覆$\{D(z, r_z)\}_{z \in K}$から有限部分被覆$D(z_1, r_1), \dots, D(z_m, r_m)$（$r_j := r_{z_j}$）を選べる。そこで$r_{\min} := \min_{1 \le j \le m} r_j > 0$とおき、合併集合$K' := \bigcup_{j=1}^m \overline{D(z_j, 2r_j)} \subset \Omega$を考えると、$K'$は有限個の閉円板の和集合ゆえコンパクト集合である。しかも任意の$z \in K$に対してある$j$が存在して$z \in D(z_j, r_j)$であり、したがって$\overline{D(z, r_{\min})} \subset \overline{D(z_j, 2r_j)} \subset K'$が成り立つ。$f_n - f$に$D(z, r_{\min})$上で<!--ref:cauchy-integral#thm-6-5|第{n}章 定理 {n}.5-->[第6章 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (3)（コーシーの評価式）を適用すると、
$$
\begin{aligned}
\sup_{z \in K} \lvert f_n^{(k)}(z) - f^{(k)}(z)\rvert
&\le \frac{k!}{r_{\min}^k} \sup_{w \in K'} \lvert f_n(w) - f(w)\rvert \\
&\xrightarrow{n \to \infty} 0
\end{aligned}
$$
となる。よって$f_n^{(k)}$は$\Omega$上で$f^{(k)}$に広義一様収束する。$\blacksquare$


---

<a id="sec-7-3"></a>
## §7.3 パラメータ付き広義積分の正則性——ルベーグ積分なしで極限交換を正当化する

::: prereq
### 定理 6.1・定理 6.5（グルサの補題とコーシーの評価式） | <!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref-->
高階導関数の積分公式および$\lvert \partial_s^k f(s_0, t)\rvert$を抑えるためのコーシーの評価式。

### 定理 7.3（モレラの定理とワイエルシュトラスの収束定理） | <!--ref:identity-continuation#thm-7-3|第{n}章 §{n}.2 定理 {n}.3-->[第7章 §7.2 定理 7.3](#thm-7-3)<!--/ref-->
三角形周回積分が零であることから正則性を判定するモレラの定理と、広義一様収束極限の正則性・項別微分。
:::

定理 3.11 を用いると、ゼータ関数やガンマ関数の積分表示の正則性を一発で保証する**パラメータ付き広義積分の正則性定理**が、ルベーグ積分を一切仮定せずに次のように完全に証明できる。

<a id="thm-7-4"></a>
> **定理 7.4（パラメータ付き広義積分の正則性と積分記号下の微分）**
> $\Omega \subset \mathbb{C}$を開集合、$I = (a, b)$（$-\infty \le a < b \le +\infty$）を開区間とする。関数$f\colon \Omega \times I \to \mathbb{C}$が次の3条件を満たすと仮定する：
>
> 1. 任意の固定した$t \in I$に対して、写像$s \mapsto f(s, t)$は$\Omega$上で正則である。
> 2. $I$内の任意の有界閉区間$[c, d] \subset I$に対して、$t$の有限個の分割点$c = t_0 < t_1 < \dots < t_m = d$が存在し、各$\Omega \times (t_{j-1}, t_j)$上で$f(s, t)$は連続、かつ各端点の極限$\lim_{t \to t_{j-1}+}f(s, t)$および$\lim_{t \to t_j-}f(s, t)$が$\Omega$の任意のコンパクト集合上で一様に存在する（とくに$f$が$\Omega \times I$全体で連続な場合や、$\{x\}$のように$t \in \mathbb{N}$のみで跳ぶ区分的連続な重みを含む場合をカバーする）。
> 3. **局所可積分優関数**：$\Omega$内の任意のコンパクト集合$K \subset \Omega$に対して、$(a, b)$上の各有限閉区間上で区分的連続な非負関数$M_K\colon I \to [0, \infty)$が存在して、
>
>    $$
>    \lvert f(s, t)\rvert \le M_K(t) \quad (\forall (s, t) \in K \times I), \qquad \text{かつ} \qquad \int_a^b M_K(t)\,dt < \infty
>    $$
>
>    が成り立つ<!--mn:mn-7-1-->。
>
> このとき広義リーマン積分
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
> ::: margin mn-7-1 | 補遺との接続 | 広義リーマン積分
> 実変数に対する広義リーマン積分の一般の極限交換定理は<!--ch:fourier-->[第14章](../outline.md#ch-fourier)<!--/ch--> §14.1 で正面から証明し、ルベーグ積分への橋渡しは<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.1 で体系的に扱います。
>
> なお<!--ref:identity-continuation#thm-7-4|定理 {n}.4-->[定理 7.4](#thm-7-4)<!--/ref-->自体は、下の証明のとおり、有界閉区間上のリーマン積分の基本性質と<!--ref:identity-continuation#thm-7-3|定理 {n}.3-->[定理 7.3](#thm-7-3)<!--/ref-->および<!--ref:cauchy-integral#thm-6-5|第{n}章 定理 {n}.5-->[第6章 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref-->だけで自己完結に証明されます。
> :::

**証明.** まず単調な列$c_n \downarrow a$と$d_n \uparrow b$（$a < c_n < d_n < b$）を選び、有界閉区間上の積分
$$
F_n(s) := \int_{c_n}^{d_n} f(s, t)\,dt
$$
を考える。

**ステップ1：$F_n(s)$が$\Omega$上で正則であること。**
$n$を固定する。条件(2)により$[c_n, d_n]$を有限個の部分閉区間$[t_{j-1}, t_j]$に分けると、各部分区間上では両端点に極限値を補うことで$f$を$\Omega \times [t_{j-1}, t_j]$上の連続関数$\widetilde{f}_j$とみなせる。したがって$F_n$がこれらの和であることから、$F_n(s) = \int_\alpha^\beta g(s, t)\,dt$（$g$は$\Omega \times [\alpha, \beta]$上連続、かつ各$t$で$s \mapsto g(s, t)$は正則）の正則性を示せば十分である。

まず任意のコンパクト集合$K \subset \Omega$上で$g$は一様連続であるから、$s' \to s$のとき$\sup_{t \in [\alpha, \beta]}\lvert g(s', t) - g(s, t)\rvert \to 0$となり、$F_n$は$\Omega$上で連続である。次に$\Omega$内の任意の閉三角形$\Delta \subset \Omega$をとると、境界$\partial\Delta$のパラメータ曲線$\gamma\colon [0, 1] \to \Omega$上で関数$(u, t) \mapsto g(\gamma(u), t)\gamma'(u)$は各小区間で連続であるから、リーマン積分のフビニの定理（有界閉長方形上の連続関数の反復積分順序交換、実部・虚部ごとに適用）と仮定(1)（<!--ref:cauchy-integral#thm-6-1|第{n}章 定理 {n}.1-->[第6章 定理 6.1](./ch06-cauchy-integral-and-analyticity.md#thm-6-1)<!--/ref--> (1)）により、
$$
\begin{aligned}
\int_{\partial\Delta} F_n(s)\,ds
&= \int_{\partial\Delta}\left(\int_\alpha^\beta g(s, t)\,dt\right)ds \\
&= \int_\alpha^\beta \left(\int_{\partial\Delta} g(s, t)\,ds\right)dt = \int_\alpha^\beta 0\,dt = 0
\end{aligned}
$$
が成り立つ。よって<!--ref:identity-continuation#thm-7-3|定理 {n}.3-->[定理 7.3](#thm-7-3)<!--/ref--> (1)（モレラの定理）により$F_n$は$\Omega$上で正則である。さらに任意の$s_0 \in \Omega$と$D(s_0, R) \subset \Omega$（$0 < r < R$）に対し、上と同様に$C(s_0, r) \times [\alpha, \beta]$上で積分順序を交換して<!--ref:cauchy-integral#thm-6-5|第{n}章 定理 {n}.5-->[第6章 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (2)を適用すれば、
$$
\begin{aligned}
F_n^{(k)}(s_0)
&= \frac{k!}{2\pi i}\int_{C(s_0, r)}\frac{F_n(s)}{(s - s_0)^{k+1}}\,ds \\
&= \int_\alpha^\beta \left(\frac{k!}{2\pi i}\int_{C(s_0, r)}\frac{g(s, t)}{(s - s_0)^{k+1}}\,ds\right)dt \\
&= \int_\alpha^\beta \frac{\partial^k g}{\partial s^k}(s_0, t)\,dt
\end{aligned}
$$
が成り立ち、元に戻して$F_n^{(k)}(s) = \int_{c_n}^{d_n} \frac{\partial^k f}{\partial s^k}(s, t)\,dt$が得られる。

**ステップ2：$F_n(s)$が広義一様収束し、$F$が正則であること。**
任意のコンパクト集合$K \subset \Omega$をとると、条件(3)の優関数$M_K(t)$により任意の$s \in K$と$c \in (a, c_n],\ d \in [d_n, b)$に対して
$$
\begin{aligned}
\left\lvert \int_c^d f(s, t)\,dt - \int_{c_n}^{d_n} f(s, t)\,dt\right\rvert
&\le \int_c^{c_n} M_K(t)\,dt + \int_{d_n}^d M_K(t)\,dt \\
&\xrightarrow{n \to \infty} 0
\end{aligned}
$$
が成り立つ（$\int_a^b M_K(t)\,dt < \infty$ゆえ広義積分のコーシー判定条件が$s \in K$に依らず一様に成り立つ）。したがって$F(s) = \int_a^b f(s, t)\,dt$は各点で絶対収束し、かつ$F_n(s)$は$K$上で$F(s)$に一様収束する。<!--ref:identity-continuation#thm-7-3|定理 {n}.3-->[定理 7.3](#thm-7-3)<!--/ref--> (2)（ワイエルシュトラスの収束定理）により、$F$は$\Omega$上で正則であり、任意の$k \in \mathbb{N}$に対して$F_n^{(k)}$も$\Omega$上で$F^{(k)}$に広義一様収束する。

**ステップ3：$\frac{\partial^k f}{\partial s^k}(s, t)$に対する広義積分の収束と一致。**
任意の点$s_0 \in \Omega$を固定し、$\overline{D(s_0, r)} \subset \Omega$（$r > 0$）をとる。$K_r := \overline{D(s_0, r)}$は$\Omega$のコンパクト部分集合であるから、条件(3)より可積分優関数$M_{K_r}(t)$が存在する。任意の$t \in I$について$s \mapsto f(s, t)$は$\Omega$上で正則ゆえ、<!--ref:cauchy-integral#thm-6-5|第{n}章 定理 {n}.5-->[第6章 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (3)（コーシーの評価式）から
$$
\begin{aligned}
\left\lvert \frac{\partial^k f}{\partial s^k}(s_0, t)\right\rvert
&\le \frac{k!}{r^k}\sup_{w \in C(s_0, r)} \lvert f(w, t)\rvert \\
&\le \frac{k!}{r^k} M_{K_r}(t) \qquad (\forall t \in I)
\end{aligned}
$$
が得られる。右辺は$(a, b)$上で可積分であるから、広義積分$\int_a^b \frac{\partial^k f}{\partial s^k}(s_0, t)\,dt$は絶対収束し、したがって$n \to \infty$における極限$\lim_{n\to\infty}\int_{c_n}^{d_n} \frac{\partial^k f}{\partial s^k}(s_0, t)\,dt = \lim_{n\to\infty} F_n^{(k)}(s_0) = F^{(k)}(s_0)$に一致する。$\blacksquare$


---

<a id="sec-7-4"></a>
## §7.4 ディリクレ級数の正則性と$\zeta(s)$の$\operatorname{Re}(s) > 0$への一意的解析接続

::: prereq
### 定理 3.2・定理 3.3・定理 4.1・定理 4.3（実変数ゼータ関数の諸性質） | <!--ref:zeta-wall#thm-4-3|第{n}章 §{n}.3 定理 {n}.3-->[第4章 §4.3 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref-->
実数$s > 1$におけるディリクレ級数の性質・オイラー積・対数微分、および$s > 0$への積分表示$\frac{s}{s-1} - s\int_1^\infty \frac{\{x\}}{x^{s+1}}\,dx$。

### 命題 5.3（複素べき$n^{-s}$の性質） | <!--ref:complex-powers#prop-5-3|第{n}章 §{n}.4 命題 {n}.3-->[第5章 §5.4 命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref-->
$s \mapsto n^{-s}$の整関数性、項別微分則、および$\lvert n^{-s}\rvert = n^{-\operatorname{Re}(s)}$。

### 定理 7.1・定理 7.3・定理 7.4（一致の定理・収束定理・広義積分正則性） | <!--ref:identity-continuation#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](#thm-7-4)<!--/ref-->
実軸区間$(1, \infty)$での一致を領域全体へ広げる一致の定理、ワイエルシュトラスの収束定理、および広義積分の正則性。
:::

いよいよ<!--ch:complex-powers..identity-continuation-->[第5章](./ch05-holomorphic-and-complex-powers.md)〜[第7章](./ch07-identity-theorem-and-zeta-extension.md)<!--/ch-->で築き上げたすべての武器——複素べき$n^{-s}$、ワイエルシュトラスの収束定理、一致の定理、パラメータ付き広義積分の正則性——を総動員して、**ゼータ関数を実数の壁$s = 1$の向こう側へ、すなわち臨界帯$0 < \operatorname{Re}(s) < 1$へと解き放つ**。

<a id="thm-7-5"></a>
> **定理 7.5（ディリクレ級数の正則性と$\zeta(s)$の$\operatorname{Re}(s) > 0$への一意的解析接続）**
> 1. **ディリクレ級数の正則性**：数論的関数$f\colon \mathbb{N} \to \mathbb{C}$に対するディリクレ級数$F(s) = \sum_{n=1}^\infty \frac{f(n)}{n^s}$が、ある実数$\sigma_1 \in \mathbb{R}$において絶対収束すると仮定する。このとき$F(s)$は開半平面$\operatorname{Re}(s) > \sigma_1$上で絶対かつ広義一様収束し、したがって$\operatorname{Re}(s) > \sigma_1$上の正則関数であり、任意の$k \in \mathbb{N}$に対し項別微分$F^{(k)}(s) = (-1)^k \sum_{n=1}^\infty \frac{f(n)(\log n)^k}{n^s}$が成り立つ。
> 2. **$\operatorname{Re}(s) > 1$における複素ゼータ関数・オイラー積・無零点性**：$\zeta(s) = \sum_{n=1}^\infty \frac{1}{n^s}$は開半平面$\operatorname{Re}(s) > 1$上で正則であり、そこでは実変数の場合と全く同様に、絶対収束する積・級数表示
>
>    $$
>    \begin{aligned}
>    \zeta(s) &= \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}}, \\
>    \frac{1}{\zeta(s)} &= \sum_{n=1}^\infty \frac{\mu(n)}{n^s}, \qquad -\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}
>    \end{aligned}
>    $$
>
>    が成り立つ。とくに$\operatorname{Re}(s) > 1$上には$\zeta(s)$の零点は1つも存在しない（$\zeta(s) \ne 0$）。
> 3. **$\operatorname{Re}(s) > 0$への一意的解析接続**：開半平面$\operatorname{Re}(s) > 0$から$1$を除いた穿孔領域$\Omega_+ := \{s \in \mathbb{C} : \operatorname{Re}(s) > 0\} \setminus \{1\}$上で、次の関数を定義する：
>
>    $$
>    \zeta(s) := \frac{s}{s - 1} - s \int_1^\infty \frac{\{x\}}{x^{s+1}}\,dx \qquad (s \in \Omega_+).
>    $$
>
>    このとき右辺の広義積分は$\operatorname{Re}(s) > 0$全体で正則であり、$\zeta(s)$は$\Omega_+$上の正則関数であって$\operatorname{Re}(s) > 1$上では(2)の級数$\sum_{n=1}^\infty n^{-s}$と一致する。しかも<!--ref:identity-continuation#thm-7-1|定理 {n}.1-->[定理 7.1](#thm-7-1)<!--/ref-->（一致の定理）により、$\Omega_+$上の正則関数として$\operatorname{Re}(s) > 1$（あるいは実軸区間$(1, \infty)$のみ）の$\zeta(s)$と一致する延長は、この関数ただ1つに限られる。

**証明.** **(1)** <!--ref:complex-powers#prop-5-3|第{n}章 命題 {n}.3-->[第5章 命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref--> (1), (3)より、各項$u_n(s) := f(n)n^{-s}$は整関数であり、$\operatorname{Re}(s) \ge \sigma_1$上で$\lvert u_n(s)\rvert = \lvert f(n)\rvert n^{-\operatorname{Re}(s)} \le \lvert f(n)\rvert n^{-\sigma_1}$を満たす。$\sum_{n=1}^\infty \lvert f(n)\rvert n^{-\sigma_1} < \infty$であるから、級数$\sum_{n=1}^\infty u_n(s)$は閉半平面$\operatorname{Re}(s) \ge \sigma_1$全体で絶対かつ一様に収束する（とくに$\operatorname{Re}(s) > \sigma_1$内の任意のコンパクト集合上で一様収束する）。よって<!--ref:identity-continuation#thm-7-3|定理 {n}.3-->[定理 7.3](#thm-7-3)<!--/ref--> (2)（ワイエルシュトラスの収束定理）により、$F(s)$は開半平面$\operatorname{Re}(s) > \sigma_1$上で正則であり、任意の$k \in \mathbb{N}$に対して項別微分$F^{(k)}(s) = \sum_{n=1}^\infty u_n^{(k)}(s) = (-1)^k \sum_{n=1}^\infty \frac{f(n)(\log n)^k}{n^s}$が成り立つ。

**(2)** 任意の$\sigma_1 > 1$に対して$\sum_{n=1}^\infty n^{-\sigma_1} < \infty$ゆえ、(1)により$\zeta(s)$、$M_0(s) := \sum_{n=1}^\infty \frac{\mu(n)}{n^s}$、および$L_0(s) := \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}$はいずれも開半平面$\operatorname{Re}(s) > 1$上の正則関数である。すると積$M_0(s)\zeta(s) - 1$および$\zeta(s)L_0(s) + \zeta'(s)$もともに$\operatorname{Re}(s) > 1$上の正則関数であり、<!--ref:zeta-wall#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-log-derivative-and-real-wall.md#thm-4-1)<!--/ref-->により実軸の区間$(1, \infty)$上で恒等的に$0$である。$(1, \infty)$は$\operatorname{Re}(s) > 1$の内部に集積点を持つため、<!--ref:identity-continuation#thm-7-1|定理 {n}.1-->[定理 7.1](#thm-7-1)<!--/ref-->（一致の定理）により、開半平面$\operatorname{Re}(s) > 1$全体で
$$
M_0(s)\zeta(s) = 1, \qquad \zeta(s)L_0(s) = -\zeta'(s)
$$
が成り立つ（あるいは<!--ref:zeta-euler#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-zeta-and-euler-product.md#thm-3-2)<!--/ref--> (2)を複素数$s$で直接適用しても同じである）。第1式より$\operatorname{Re}(s) > 1$上で$\zeta(s) \ne 0$、$\frac{1}{\zeta(s)} = M_0(s)$、および$-\frac{\zeta'(s)}{\zeta(s)} = L_0(s)$が直ちに得られる。

またオイラー積については、$\operatorname{Re}(s) > 1$を固定して$P \ge 2$以下の素数の有限積$E_P(s) := \prod_{p \le P} (1 - p^{-s})^{-1}$を考えると、$\lvert p^{-s}\rvert = p^{-\operatorname{Re}(s)} < 1$ゆえ各因子$(1 - p^{-s})^{-1} = \sum_{k=0}^\infty p^{-ks}$は絶対収束し、有限個の絶対収束級数の積（コーシー積・分配法則の極限）によって<!--ref:zeta-euler#thm-3-3|第{n}章 定理 {n}.3-->[第3章 定理 3.3](./ch03-zeta-and-euler-product.md#thm-3-3)<!--/ref-->の証明と全く同じく
$$
E_P(s) = \sum_{n \in \mathcal{N}_P} \frac{1}{n^s}
$$
となる。したがって
$$
\lvert \zeta(s) - E_P(s)\rvert = \left\lvert \sum_{n \notin \mathcal{N}_P} \frac{1}{n^s}\right\rvert \le \sum_{n > P} \frac{1}{n^{\operatorname{Re}(s)}} \xrightarrow{P \to \infty} 0
$$
となり、すべての$\operatorname{Re}(s) > 1$で$\zeta(s) = \prod_{p \in \mathcal{P}} (1 - p^{-s})^{-1}$が成り立つ。

**(3)** 開半平面$\Omega := \{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$上で$I(s) := \int_1^\infty \{x\} x^{-s-1}\,dx$の正則性を示すため、<!--ref:identity-continuation#thm-7-4|定理 {n}.4-->[定理 7.4](#thm-7-4)<!--/ref-->（$I = (1, \infty)$、被積分関数$f(s, x) := \{x\} x^{-s-1}$）の3条件を確認しよう。第1に、各固定した$x > 1$に対し$s \mapsto \{x\}x^{-s-1}$は整関数ゆえ$\Omega$上で正則である。第2に、$\{x\} = x - \lfloor x\rfloor$は整数点$x = n \in \mathbb{N}$でのみ跳びを持ち、各開区間$(n, n+1)$上で$\Omega \times (n, n+1)$上連続、かつ片側極限$\lim_{x \to n+} \{x\}x^{-s-1} = 0$および$\lim_{x \to (n+1)-} \{x\}x^{-s-1} = (n+1)^{-s-1}$が$\Omega$の任意のコンパクト集合上で一様に存在する。第3に、$\Omega$内の任意のコンパクト集合$K \subset \Omega$は閉集合かつ有界ゆえ実部の最小値$\sigma_0 := \min_{s \in K}\operatorname{Re}(s) > 0$をとる。したがってすべての$(s, x) \in K \times (1, \infty)$に対し
$$
\begin{aligned}
\lvert \{x\} x^{-s-1}\rvert &\le x^{-\operatorname{Re}(s)-1} \le x^{-\sigma_0 - 1} =: M_K(x), \\
\int_1^\infty M_K(x)\,dx &= \frac{1}{\sigma_0} < \infty
\end{aligned}
$$
が成り立つ。よって<!--ref:identity-continuation#thm-7-4|定理 {n}.4-->[定理 7.4](#thm-7-4)<!--/ref-->により、$I(s)$は開半平面$\operatorname{Re}(s) > 0$上で正則である。

これより$\zeta_+(s) := \frac{s}{s - 1} - s I(s)$は穿孔領域$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$全体で正則な関数である。一方、<!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref--> (1)によって実軸の区間$(1, \infty)$上では$\zeta_+(s) = \sum_{n=1}^\infty n^{-s}$が成立している。$(1, \infty)$は連結開集合$\{\operatorname{Re}(s) > 1\}$の内部に集積点を持つため、一致の定理から$\operatorname{Re}(s) > 1$全体で$\zeta_+(s) = \sum_{n=1}^\infty n^{-s}$が成り立つ。さらに$\Omega_+$自身も連結開集合（領域）であるため、$\Omega_+$上の正則関数であって$(1, \infty)$（または$\operatorname{Re}(s) > 1$）上で$\sum_{n=1}^\infty n^{-s}$と一致するものは$\zeta_+(s)$ただ1つに限られる。$\blacksquare$

ついに私たちは実数$s = 1$の壁を越え、**臨界帯$0 < \operatorname{Re}(s) < 1$の内部までゼータ関数をただ一通りに延ばすこと**に成功した！ 実軸上ではあれほど越えがたく見えた$s = 1$の無限大は、2次元の複素平面へ漕ぎ出した途端、回り込んで反対側へ渡れるたった1つの穴（孤立特異点）へと姿を変えたのである。

さらに<!--ch:residues..argument-products-->[第8章](../outline.md#ch-residues)〜[第9章](../outline.md#ch-argument-products)<!--/ch-->では、こうした特異点$s = 1$の周りをぐるりと回って「留数」を拾い上げ、さらには境界を一周するだけで領域の内部に潜む零点の個数を数えてしまう**偏角原理**と**無限積**を手に入れる。それらが揃えば、<!--ch:gamma-function..continuation-->[第10章](../outline.md#ch-gamma-function)〜[第11章](../outline.md#ch-continuation)<!--/ch-->でついに$\zeta(s)$は複素平面の全域$\mathbb{C} \setminus \{1\}$へと解き放たれることになる。


<a id="fig-07-01"></a>
::: figure fig-07-01 対話型図解 7.1：特異点$s = 1$の迂回と半平面$\operatorname{Re}(s) > 0$への$\zeta(s)$の一意的解析接続（未実装）
実軸上では$s = 1$の極で左右に分断されていた$\zeta(s)$が、複素領域$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$上では$s = 1$を回り込む弧状の経路で連続に繋がり、臨界帯$0 < \operatorname{Re}(s) < 1$（および複素平面上の値$\zeta(\frac{1}{2} + it)$）が実軸$(1, \infty)$の値からただ1通りに確定する様子を、$(s - 1)\zeta(s)$の連続性とあわせて観察する図解（未実装）。
:::

---

<a id="sec-7-5"></a>
## §7.5 演習問題

本章で確立した一致の定理、最大値の原理、ワイエルシュトラスの収束定理、およびパラメータ付き広義積分の正則性を自分の手で動かして定着させるため、4つの演習問題（<!--ex:identity-continuation#exr-7-1|問題 {n}.1-->[問題 7.1](../exercises/ex07.md#exr-7-1)<!--/ex-->〜<!--ex:identity-continuation#exr-7-4|問題 {n}.4-->[問題 7.4](../exercises/ex07.md#exr-7-4)<!--/ex-->）を用意した。特に<!--ex:identity-continuation#exr-7-2|問題 {n}.2-->[問題 7.2](../exercises/ex07.md#exr-7-2)<!--/ex-->では交代ゼータ関数$\eta(s)$を通じて臨界帯での$\zeta(s)$の別表示と極$s = 1$での留数$1$を確かめ、<!--ex:identity-continuation#exr-7-3|問題 {n}.3-->[問題 7.3](../exercises/ex07.md#exr-7-3)<!--/ex-->では<!--ch:gamma-function..continuation-->[第10章](../outline.md#ch-gamma-function)〜[第11章](../outline.md#ch-continuation)<!--/ch-->の主役となるオイラーのガンマ関数$\Gamma(s) = \int_0^\infty e^{-t}t^{s-1}\,dt$の$\operatorname{Re}(s) > 0$における正則性を自力で証明する。

---

<a id="col-07-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ワイエルシュトラスの「円板の鎖」による解析接続とリーマン1859年の飛躍
#### 1. 「1つの数式」と「1つの関数」が切り離された日

18世紀の数学者にとって、関数とは「$\sum n^{-s}$」のような1つの数式そのものであった。したがって級数が発散する領域（$s \le 1$）では関数は存在しないか、意味が曖昧になると考えられていた。

この常識を打ち破り、現代的な**解析接続**（analytic continuation）の考え方を確立したのが、ドイツの数学者**カール・ワイエルシュトラス**（Karl Weierstrass）とリーマンであった。ワイエルシュトラスは、正則関数が常に局所的なべき級数（円板）で書けることを足がかりに、ある収束円板の縁近くの点を中心として級数を展開し直すと、新しい収束円板が元の円板の外側へはみ出し得ることに着目した。こうして円板を数珠繋ぎの鎖（chain of disks）のように連ねていくことで、元の数式の収束半径を越えた先へ関数を伸ばしていく手法を体系化したのである。さらにワイエルシュトラスは、本節の<!--ref:identity-continuation#thm-7-3|定理 {n}.3-->[定理 7.3](#thm-7-3)<!--/ref-->（ワイエルシュトラスの収束定理）によって「級数や積分の広義一様収束が正則性をそのまま運ぶ」ことを保証した。

#### 2. 一致の定理が与えた「絶対の安心」と1859年のリーマン

このとき決定的な役割を果たすのが、<!--ref:identity-continuation#thm-7-1|定理 {n}.1-->[定理 7.1](#thm-7-1)<!--/ref-->の**一致の定理**である。たとえ別の人がある領域で「積分表示」を使い、また別の人が「交代級数$\eta(s)/(1 - 2^{1-s})$」（<!--ex:identity-continuation#exr-7-2|問題 {n}.2-->[問題 7.2](../exercises/ex07.md#exr-7-2)<!--/ex-->）や「ハンケル路」を使って延長したとしても、それらが同じ領域で正則であり実軸$(1, \infty)$の上で一致している限り、できあがる関数は**必然的にまったく同じ1つの関数になる**。

1859年論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）の冒頭でリーマンは、$\sum_{n=1}^\infty n^{-s}$が$\operatorname{Re}(s) > 1$でしか収束しないことを指摘した直後、何のためらいもなく複素積分表示を書いて「すべての複素数$s$に対して有効な関数」へと一気に踏み出した。その大胆な一手の背後には、1851年の学位論文と1850年代の複素関数論が確立した「一致の定理による絶対的一意性」への揺るぎない確信があったのである。
:::
