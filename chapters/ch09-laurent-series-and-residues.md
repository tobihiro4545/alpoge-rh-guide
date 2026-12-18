# 第<!--chnum:residues-->9<!--/chnum-->章 特異点を回り、留数を拾う——ローラン展開・留数定理と実積分の計算

<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->のコーシーの積分定理は、単連結領域上で正則な関数の周回積分が常に$0$になる一方、点$z = 0$のような特異点を跨いで積分路を動かすと積分値が跳び得ることを教えた。続く<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->では、$\zeta(s)$を$s = 1$に特異点を持つ領域$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$へただ一通りに延長した。

ここで2つの具体的な問いが生じる。第1に、**特異点を跨いで積分路を動かしたとき、その差は何で決まるのか**。$\mathbb{C} \setminus \{0\}$で単位円$C(0, 1)$を一周すると$\frac{1}{z}$の積分は$2\pi i$だけ跳ぶのに、$\frac{1}{z^2}$や$\frac{1}{z^3}$の周回積分は$0$のまま変わらないのはなぜか。第2に、広義積分$\int_0^\infty \frac{x^{s-1}}{1 + x}\,dx$は、$s = \frac{1}{2}$なら置換$t = \sqrt{x}$により$\int_0^\infty \frac{2\,dt}{1 + t^2} = [2\arctan t]_0^\infty = \pi$と初等的に求まるが、**一般の$0 < s < 1$（さらには$0 < \operatorname{Re}(s) < 1$）に対し、なぜ複素平面の穴をひと回りするだけで統一公式$\frac{\pi}{\sin\pi s}$が得られてしまうのか**。

この謎を解くため、まず円環領域上の**ローラン展開**を証明して正べきと負べきの両側展開を手に入れ、負べきの性質から孤立特異点を3つの型へ分類して$-1$次の係数である**留数**の計算法を確立する。続いて閉曲線が特異点を何回回るかを数える**巻き数**を導入して**留数定理**を証明し、最後に鍵穴周回路によって上記の積分公式を導出する。

---

<a id="sec-9-1"></a>
## §9.1 円環領域のローラン展開——負べきの項が特異点の正体を暴く

::: prereq
### 定理 4.1（M判定法） | <!--ref:zeta-euler#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->
優級数による絶対・一様収束判定。

### 定理 6.2（べき級数の収束半径） | <!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->
内側の閉円板上での絶対・一様収束。

### 定理 6.3（べき級数の正則性） | <!--ref:complex-powers#thm-6-3|第{n}章 §{n}.3 定理 {n}.3-->[第6章 §6.3 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->
収束開円板上での正則性。

### 補題 7.1（複素線積分の基本性質） | <!--ref:cauchy-integral#lem-7-1|第{n}章 §{n}.1 補題 {n}.1-->[第7章 §7.1 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->
パラメータ変換、円周べき積分、ML評価、項別積分。

### 定理 7.2（星形領域の積分定理） | <!--ref:cauchy-integral#thm-7-2|第{n}章 §{n}.2 定理 {n}.2-->[第7章 §7.2 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->
開円板など星形領域上の閉曲線積分の消滅。

### 定理 7.3（周回路の連続変形定理） | <!--ref:cauchy-integral#thm-7-3|第{n}章 §{n}.2 定理 {n}.3-->[第7章 §7.2 定理 7.3](./ch07-cauchy-integral-and-analyticity.md#thm-7-3)<!--/ref-->
自由ホモトープな閉曲線積分の不変性。

### 定理 7.4（コーシーの積分公式） | <!--ref:cauchy-integral#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](./ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->
閉円板内部の値を境界円周上の積分で表す公式。

### 定理 7.5（正則関数の解析性） | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
開円板上でのべき級数展開可能性。
:::

<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->は、開円板$D(z_0, R)$の全点で正則な関数が非負べきの級数$\sum_{n=0}^\infty c_n(z - z_0)^n$に展開できることを示した。しかし中心$z_0$に穴が開いていたり、半径$R_1$の円板の内側をくり抜いたドーナツ型の領域でだけ正則であったりすると、中心へ正則延長できる特別な場合を除き、通常のテイラー展開は保証できない。こうした領域で**負べきの項$(z - z_0)^{-k}\ (k \ge 1)$まで許す展開**が、**ピエール・アルフォンス・ローラン**（Pierre Alphonse Laurent）の名を冠する**ローラン展開**（Laurent expansion）である。

<a id="def-9-1"></a>
> **定義 9.1（円環領域とローラン級数の収束）**
> 1. 中心$z_0 \in \mathbb{C}$と$0 \le R_1 < R_2 \le +\infty$に対し、
>
>    $$
>    A(z_0; R_1, R_2) := \{z \in \mathbb{C} : R_1 < \lvert z - z_0\rvert < R_2\}
>    $$
>
>    を**円環領域**（annulus）という（開集合であり、任意の2点が同じ半径上の円弧と動径線分で結べるため弧状連結、よって領域である）。とくに$R_1 = 0,\ R_2 < +\infty$では**穿孔開円板**（punctured open disk）$D^*(z_0, R_2) := D(z_0, R_2) \setminus \{z_0\}$、$R_1 > 0,\ R_2 = +\infty$では$\{\lvert z - z_0\rvert > R_1\}$、$R_1 = 0,\ R_2 = +\infty$では$\mathbb{C} \setminus \{z_0\}$を表す。
> 2. 複素数の両側列$\{c_n\}_{n \in \mathbb{Z}}$に対する形式的な両側級数$\sum_{n=-\infty}^\infty c_n(z - z_0)^n$を**ローラン級数**（Laurent series）といい、$\sum_{n=0}^\infty c_n(z - z_0)^n$を**正則部**（regular part）、$\sum_{k=1}^\infty c_{-k}(z - z_0)^{-k}$を**主要部**（principal part）という。点$z \in \mathbb{C} \setminus \{z_0\}$でこの級数が**収束する**とは、正則部と主要部が**それぞれ独立に収束する**ことをいい、その和を
>
>    $$
>    \begin{aligned}
>    \sum_{n=-\infty}^\infty c_n(z - z_0)^n
>    &:= \sum_{n=0}^\infty c_n(z - z_0)^n \\
>    &\quad + \sum_{k=1}^\infty c_{-k}(z - z_0)^{-k}
>    \end{aligned}
>    $$
>
>    と定める<!--mn:mn-9-1-->。集合$E \subset \mathbb{C} \setminus \{z_0\}$上で絶対（または一様）収束するとは、正則部と主要部がともに$E$上で絶対（または一様）収束することをいう。
>
>    ::: margin mn-9-1 | 収束の定義への注意 | 正則部と主要部が**それぞれ独立に収束する**
>    対称部分和$\lim_{N\to\infty}\sum_{n=-N}^N c_n(z-z_0)^n$だけで収束を定めると、両側が発散しながら相殺する例が混ざります。正則部・主要部それぞれの項順を保ったまま独立に収束させることで、$\lim_{M, N \to \infty}\sum_{n=-M}^{N} c_n(z - z_0)^n$のように正負の打ち切り幅$M, N$の取り方に依らず和が定まります（これは任意の並べ替え不変性とは別ですが、<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref-->によって正則関数のローラン展開は円環内で絶対収束します）。
>    :::

ここで証明の工夫に注目しよう。未証明の「多重連結版コーシーの積分公式」は一切使わない。固定点$z \in A$に対し差分商$g_z(w) := \frac{f(w) - f(z)}{w - z}$の$w = z$の穴を<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->で埋めれば、$g_z$は円環$A$全体で正則となり、内円と外円を<!--ref:cauchy-integral#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-cauchy-integral-and-analyticity.md#thm-7-3)<!--/ref-->の自由ホモトピーでそのまま結べるのである<!--mn:mn-9-2-->。

::: margin mn-9-2 | 具体例での確認 | 固定点$z \in A$に対し差分商$g_z(w) := \frac{f(w) - f(z)}{w - z}$
同じ関数$f(z) = \frac{1}{z(1 - z)} = \frac{1}{z} + \frac{1}{1 - z}$であっても、展開する円環によって姿がまったく変わります。

原点中心の円環$0 < \lvert z\rvert < 1$では$\frac{1}{1 - z} = \sum_{n=0}^\infty z^n$ゆえ$f(z) = \frac{1}{z} + 1 + z + z^2 + \cdots$となり（負べきは$\frac{1}{z}$だけ）、一方外側の円環$\lvert z\rvert > 1$では$\frac{1}{1 - z} = -\sum_{k=1}^\infty z^{-k}$ゆえ$f(z) = -\sum_{k=2}^\infty z^{-k}$となります。ローラン展開は「どのドーナツ型円環の上で見ているか」まで含めて一意に定まります。
:::

<a id="thm-9-1"></a>
> **定理 9.1（円環領域上のローラン展開の存在と一意性）**
> $z_0 \in \mathbb{C}$および$0 \le R_1 < R_2 \le +\infty$とし、関数$f$は円環領域$A := A(z_0; R_1, R_2)$上で正則であるとする。このとき次が成り立つ：
>
> 1. **存在・係数公式・半径独立性**：各$n \in \mathbb{Z}$と各$r \in (R_1, R_2)$に対し、
>
>    $$
>    c_n := \frac{1}{2\pi i}\int_{C(z_0, r)} \frac{f(w)}{(w - z_0)^{n+1}}\,dw
>    $$
>
>    は$r \in (R_1, R_2)$に依存しない。さらに正則部$\sum_{n=0}^\infty c_n(z - z_0)^n$は$D(z_0, R_2)$（$R_2 = +\infty$なら$\mathbb{C}$）内の任意のコンパクト集合上で、主要部$\sum_{k=1}^\infty c_{-k}(z - z_0)^{-k}$は$\{\lvert z - z_0\rvert > R_1\}$内の任意のコンパクト集合上でそれぞれ絶対かつ一様に収束し、すべての$z \in A$で
>
>    $$
>    f(z) = \sum_{n=-\infty}^\infty c_n(z - z_0)^n
>    $$
>
>    が成り立つ（とくに$A$内の任意のコンパクト集合上で絶対かつ一様に収束する）。
> 2. **コーシー型評価**：任意の$r \in (R_1, R_2)$で$M(r) := \sup_{\lvert w - z_0\rvert = r}\lvert f(w)\rvert < \infty$とおくと、すべての$n \in \mathbb{Z}$で$\lvert c_n\rvert \le M(r)r^{-n}$が成り立つ。
> 3. **一意性**：ある数列$\{a_n\}_{n \in \mathbb{Z}}$に対し$\sum_{n=-\infty}^\infty a_n(z - z_0)^n$が$A$内の少なくとも1つの円周$C(z_0, r)$上で一様収束して$f(z)$に一致するならば（とくに$A$の各点で収束して$f(z)$に一致するならば）、すべての$n \in \mathbb{Z}$で$a_n = c_n$である。

**証明.** 以下、$C_r := C(z_0, r)$と略記する。

**ステップ1（半径独立性とコーシー型評価）.** $n \in \mathbb{Z}$と$r_1, r_2 \in (R_1, R_2)$を固定する。$w \mapsto \frac{f(w)}{(w - z_0)^{n+1}}$は$A$上で正則である。円周のパラメータ区間を$t \mapsto 2\pi t$で$[0, 1]$へ付け替えても線積分は変わらず（<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (1)）、連続写像
$$
H(t, u) := z_0 + \bigl((1 - u)r_1 + u r_2\bigr)e^{2\pi i t}
$$
（$(t, u) \in [0, 1]^2$）は$\lvert H(t, u) - z_0\rvert \in [\min(r_1, r_2), \max(r_1, r_2)] \subset (R_1, R_2)$を満たすため、$C_{r_1}$と$C_{r_2}$を結ぶ$A$内の自由ホモトピーである。よって<!--ref:cauchy-integral#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-cauchy-integral-and-analyticity.md#thm-7-3)<!--/ref--> (1)より$c_n$は$r$に依らない。また$C_r$の弧長は$2\pi r$ゆえ、<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)のML評価から
$$
\begin{aligned}
\lvert c_n\rvert
&\le \frac{1}{2\pi}\cdot\frac{M(r)}{r^{n+1}}\cdot 2\pi r \\
&= \frac{M(r)}{r^n}
\end{aligned}
$$
となり(2)を得る。

**ステップ2（固定点$z \in A$での二円表示）.** 点$z \in A$を固定し、$R_1 < r_1 < \lvert z - z_0\rvert < r_2 < R_2$となる$r_1, r_2$を選ぶ。関数$g_z\colon A \to \mathbb{C}$を
$$
g_z(w) := \begin{cases}
\dfrac{f(w) - f(z)}{w - z} & (w \in A \setminus \{z\}), \\[1.2ex]
f'(z) & (w = z)
\end{cases}
$$
とおく。$A \setminus \{z\}$では商の微分法則から正則である。一方、$D(z, \rho) \subset A$なる$\rho > 0$をとると、<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)より$a_m := \frac{f^{(m)}(z)}{m!}$として$D(z, \rho)$上で$f(w) = \sum_{m=0}^\infty a_m(w - z)^m$と展開できる。よって$w \in D(z, \rho) \setminus \{z\}$では
$$
\begin{aligned}
\frac{f(w) - f(z)}{w - z}
&= \sum_{m=1}^\infty a_m(w - z)^{m-1} \\
&= \sum_{j=0}^\infty a_{j+1}(w - z)^j.
\end{aligned}
$$
任意の$\tau \in (0, \rho)$で$\sum_{j=0}^\infty \lvert a_{j+1}\rvert\tau^j = \frac{1}{\tau}\sum_{m=1}^\infty \lvert a_m\rvert\tau^m < \infty$ゆえ、<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->と<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->より右辺のべき級数は$D(z, \rho)$上正則かつ$w = z$での値は$a_1 = f'(z) = g_z(z)$に一致する。ゆえに$g_z$は$A$全体で正則である。

ステップ1と同じ自由ホモトピー$H$を$g_z$に適用すれば$\int_{C_{r_2}} g_z(w)\,dw = \int_{C_{r_1}} g_z(w)\,dw$を得る。両円周上$w \ne z$ゆえ移項すると、
$$
\begin{aligned}
&\int_{C_{r_2}} \frac{f(w)}{w - z}\,dw
- \int_{C_{r_1}} \frac{f(w)}{w - z}\,dw \\
&\quad = f(z)\left(\int_{C_{r_2}} \frac{dw}{w - z}
- \int_{C_{r_1}} \frac{dw}{w - z}\right).
\end{aligned}
$$
右辺は、$z \in D(z_0, r_2)$ゆえ定数関数$1$への<!--ref:cauchy-integral#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-cauchy-integral-and-analyticity.md#thm-7-4)<!--/ref-->により$\int_{C_{r_2}} \frac{dw}{w - z} = 2\pi i$、一方$\overline{D(z_0, r_1)} \subset D(z_0, \lvert z - z_0\rvert)$上で$w \mapsto \frac{1}{w - z}$が正則ゆえ<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref--> (2)により$\int_{C_{r_1}} \frac{dw}{w - z} = 0$となる。両辺を$2\pi i$で割れば、
$$
\begin{aligned}
f(z)
&= \frac{1}{2\pi i}\int_{C_{r_2}} \frac{f(w)}{w - z}\,dw \\
&\quad - \frac{1}{2\pi i}\int_{C_{r_1}} \frac{f(w)}{w - z}\,dw
\end{aligned}
$$
が導かれる。

**ステップ3（幾何展開と両側の広義一様絶対収束）.** 外円$w \in C_{r_2}$上では$q_2 := \frac{\lvert z - z_0\rvert}{r_2} < 1$ゆえ、
$$
\begin{aligned}
\frac{f(w)}{w - z}
&= \frac{f(w)}{(w - z_0)\left(1 - \dfrac{z - z_0}{w - z_0}\right)} \\
&= \sum_{n=0}^\infty \frac{f(w)}{(w - z_0)^{n+1}}(z - z_0)^n
\end{aligned}
$$
の各項は$\frac{M(r_2)}{r_2}q_2^n$で抑えられ、M判定法（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (1)）により$C_{r_2}$上一様収束する。<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)の項別積分から、$\frac{1}{2\pi i}$を掛けた外円の寄与$\frac{1}{2\pi i}\int_{C_{r_2}}\frac{f(w)}{w-z}\,dw$は$\sum_{n=0}^\infty c_n(z - z_0)^n$に等しい。

一方、内円$w \in C_{r_1}$上では$q_1 := \frac{r_1}{\lvert z - z_0\rvert} < 1$ゆえ、
$$
\begin{aligned}
-\frac{f(w)}{w - z}
&= \frac{f(w)}{(z - z_0)\left(1 - \dfrac{w - z_0}{z - z_0}\right)} \\
&= \sum_{k=1}^\infty f(w)(w - z_0)^{k-1}(z - z_0)^{-k}
\end{aligned}
$$
の各項は$\frac{M(r_1)}{\lvert z - z_0\rvert}q_1^{k-1}$で抑えられて$C_{r_1}$上一様収束する。再び項別積分から、$\frac{1}{2\pi i}$を含む内円の寄与$-\frac{1}{2\pi i}\int_{C_{r_1}}\frac{f(w)}{w-z}\,dw$は$\sum_{k=1}^\infty c_{-k}(z - z_0)^{-k}$に等しく、ステップ2より$f(z) = \sum_{n=-\infty}^\infty c_n(z - z_0)^n$を得る。

次に両側の広義一様絶対収束をステップ1の評価$\lvert c_n\rvert \le M(r)r^{-n}$から示す（空集合上は自明ゆえ以下非空とする）。
- **正則部**

  任意の非空コンパクト集合$K_+ \subset D(z_0, R_2)$上で$\rho_2 := \max_{z \in K_+}\lvert z - z_0\rvert < R_2$をとり、$\max(R_1, \rho_2) < r_2 < R_2$を選ぶと、$K_+$上の全$z$と$n \ge 0$で$\lvert c_n(z - z_0)^n\rvert \le M(r_2)\left(\frac{\rho_2}{r_2}\right)^n$。$\frac{\rho_2}{r_2} < 1$ゆえM判定法により$K_+$上絶対・一様収束する。
- **主要部**

  任意の非空コンパクト集合$K_- \subset \{\lvert z - z_0\rvert > R_1\}$上で$\rho_1 := \min_{z \in K_-}\lvert z - z_0\rvert > R_1$をとり、$R_1 < r_1 < \min(R_2, \rho_1)$を選ぶと、$K_-$上の全$z$と$k \ge 1$で$\lvert c_{-k}(z - z_0)^{-k}\rvert \le M(r_1)\left(\frac{r_1}{\rho_1}\right)^k$。$\frac{r_1}{\rho_1} < 1$ゆえM判定法により$K_-$上絶対・一様収束する。

**ステップ4（一意性）.** ある$r \in (R_1, R_2)$の$C_r$上で$\sum_{n=0}^\infty a_n(w - z_0)^n$と$\sum_{k=1}^\infty a_{-k}(w - z_0)^{-k}$が一様収束して和が$f(w)$に一致するとする。任意の$m \in \mathbb{Z}$に対し$C_r$上で$\lvert (w - z_0)^{-m-1}\rvert = r^{-m-1}$は一定ゆえ一様収束が保たれる。<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (3), (4)の項別積分と円周べき積分（$\int_{C_r}(w - z_0)^j\,dw = 2\pi i\,\delta_{j, -1}$、ここに$\delta_{j, -1}$は$j = -1$で$1$、$j \ne -1$で$0$）より、
$$
\begin{aligned}
c_m
&= \frac{1}{2\pi i}\int_{C_r} \frac{f(w)}{(w - z_0)^{m+1}}\,dw \\
&= \sum_{n=0}^\infty \frac{a_n}{2\pi i}\int_{C_r} (w - z_0)^{n-m-1}\,dw \\
&\quad + \sum_{k=1}^\infty \frac{a_{-k}}{2\pi i}\int_{C_r} (w - z_0)^{-k-m-1}\,dw \\
&= a_m
\end{aligned}
$$
を得る。$A$全体での各点収束のみを仮定した場合も、任意の$R_1 < r' < r < r'' < R_2$をとれば、正則部は$z_0 + r''$での収束と<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->から、主要部も$u := (z - z_0)^{-1}$のべき級数が$u = 1/r'$で収束することから、ともに$C_r$上一様収束し、上の場合に帰着して$a_m = c_m$となる。$\blacksquare$

ここで重要な誤解を1つ解いておこう。**「同じ関数・同じ中心でも、円環領域が異なればローラン展開は異なり得る」**という事実である。たとえば$f(z) = \frac{1}{z(1 - z)}$は$z_0 = 0$の周りに2つの円環$A_1 = \{0 < \lvert z\rvert < 1\}$と$A_2 = \{\lvert z\rvert > 1\}$を持ち、等比級数と一意性（<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref--> (3)）から異なる展開になる（多円環の例は<!--ex:residues#exr-9-1|問題 {n}.1-->[問題 9.1](../exercises/ex09.md#exr-9-1)<!--/ex-->）：
$$
\begin{aligned}
f(z) &= \frac{1}{z} + 1 + z + z^2 + \cdots
\quad (0 < \lvert z\rvert < 1), \\
f(z) &= -\frac{1}{z^2} - \frac{1}{z^3} - \frac{1}{z^4} - \cdots
\quad (\lvert z\rvert > 1).
\end{aligned}
$$
$A_1$（内半径$0$の穿孔近傍）では$c_{-1} = 1$が$z = 0$単独の寄与（次節で定める$z = 0$での留数）を表すのに対し、外の円環$A_2$での$c_{-1} = 0$は$C(0, 2)$が$z = 0$と$z = 1$の両方を囲んで寄与が打ち消し合った和であり、$z = 0$での留数と同じ意味ではない。

::: tip ここを覚えておこう（後の章への伏線）：係数$c_{-1}$だけが周回積分で生き残る理由
<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref--> (1)で$n = -1$とおくと$\int_{C(z_0, r)} f(w)\,dw = 2\pi i\, c_{-1}$となります。$n \ne -1$の単項$(w - z_0)^n$は円環$A$上に原始関数$\frac{(w - z_0)^{n+1}}{n+1}$を持つため一周積分で$0$になり、原始関数が一価に閉じない$(w - z_0)^{-1}$の係数$c_{-1}$だけが残ります。とくに**孤立特異点の穿孔近傍（内半径$R_1 = 0$）での展開**の$c_{-1}$が次節で定義する中心$z_0$での**留数**であり、<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->や<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の心臓部になります。
:::

---

<a id="sec-9-2"></a>
## §9.2 孤立特異点の分類と極の位数——除去可能特異点・極・真性特異点

::: prereq
### 定理 6.2（べき級数の収束半径） | <!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->
収束円板内での絶対収束と連続性。

### 定理 6.3（べき級数の正則性） | <!--ref:complex-powers#thm-6-3|第{n}章 §{n}.3 定理 {n}.3-->[第6章 §6.3 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->
正則性とテイラー係数$c_k = \frac{f^{(k)}(z_0)}{k!}$。

### 補題 7.1（ML評価） | <!--ref:cauchy-integral#lem-7-1|第{n}章 §{n}.1 補題 {n}.1-->[第7章 §7.1 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->
円周上の複素線積分の大きさの評価。

### 定理 7.5（正則関数の解析性） | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
局所べき級数展開と全階導関数の正則性。

### 定理 8.5（$\zeta(s)$の解析接続） | <!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
$\Omega_+$上の正則性と$\lim_{s \to 1}(s - 1)\zeta(s) = 1$。

### 定理 9.1（ローラン展開） | <!--ref:residues#thm-9-1|第{n}章 §{n}.1 定理 {n}.1-->[第9章 §9.1 定理 9.1](#thm-9-1)<!--/ref-->
$D^*(a, R)$上の展開、半径独立性、一意性。
:::

実数関数では1点の周りに無数の不連続・発散の型が現れるが、複素正則関数が孤立した1点の周りでとり得る振る舞いは、ローラン展開の主要部の形によって**ちょうど3種類**に完全分類される。実際、点$z = 0$の周りの次の3つの典型例を見比べると違いは一目瞭然である：
- $\frac{\sin z}{z} = 1 - \frac{z^2}{3!} + \frac{z^4}{5!} - \cdots$は負べきの項を1つも持たず、$z = 0$に値$1$を補うだけで整関数に直る（留数は$c_{-1} = 0$）。
- $\frac{1}{z^2}$は負べきが$-2$次で止まり、$z \to 0$で絶対値が$\infty$へ発散する（これも$z^{-1}$の項はないため留数は$0$）。
- $e^{1/z} = \sum_{n=0}^\infty \frac{1}{n!\,z^n} = 1 + \frac{1}{z} + \frac{1}{2!z^2} + \cdots$は負べきが無限に続き、$z = +r \to 0$で$+\infty$へ発散する一方、$z = -r \to 0$で$0$へ近づき、虚軸上では絶対値$1$のまま激しく回転する（留数は$c_{-1} = 1$）。

この3つの違いを正確に定式化しよう。

<a id="def-9-2"></a>
> **定義 9.2（孤立特異点の3分類と留数）**
> 1. 関数$f$の定義域から点$a$が除かれており、ある半径$R > 0$の穿孔開円板$D^*(a, R) = D(a, R) \setminus \{a\}$上で$f$が正則であるとき、$a$を$f$の**孤立特異点**（isolated singularity）という<!--mn:mn-9-3-->。なお、$a$での値が既に与えられている関数であっても、$a$を取り除いた$D^*(a, R)$への制限について以下の分類や留数を考えることはできるが、元の定義域上で正則な点そのものを特異点と呼ぶわけではない。
>
>    ::: margin mn-9-3 | 孤立しない特異点の反例 | $a$を$f$の**孤立特異点**（isolated singularity）という
>    $\operatorname{Log} z$の原点$0$は負の実軸$(-\infty, 0]$上の分岐切断に接しており、また$\frac{1}{\sin(\pi/z)}$の原点$0$には極$z_n = \frac{1}{n}\ (n \in \mathbb{Z} \setminus \{0\})$が集積しているため、いずれも孤立特異点ではありません。
>    :::
>
> 2. $D^*(a, R)$上のローラン展開$f(z) = \sum_{n=-\infty}^\infty c_n(z - a)^n$の主要部$\sum_{k=1}^\infty c_{-k}(z - a)^{-k}$により、$a$を次の3つに分類する（<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref-->の半径独立性より$R$に依らない）：
>    - **除去可能特異点**（removable singularity）
>
>      すべての$k \in \mathbb{N}$に対して$c_{-k} = 0$であるとき。
>    - **$m$位の極**（pole of order $m$）
>
>      ある$m \in \mathbb{N}$に対し$c_{-m} \ne 0$かつすべての$k > m$で$c_{-k} = 0$であるとき。とくに$m = 1$のとき**単純極**（simple pole）という。
>    - **真性特異点**（essential singularity）
>
>      無限に多くの$k \in \mathbb{N}$に対し$c_{-k} \ne 0$であるとき。
> 3. 係数$c_{-1}$を点$a$における$f$の**留数**（residue）といい、
>
>    $$
>    \begin{aligned}
>    \operatorname{Res}_{z=a} f(z)
>    &:= c_{-1} \\
>    &= \frac{1}{2\pi i}\int_{C(a, r)} f(w)\,dw
>    \quad (0 < r < R)
>    \end{aligned}
>    $$
>
>    と表す。

驚くべきことに、ローラン展開を求めずとも、点$a$の近くでの$\lvert f(z)\rvert$の挙動を見るだけで3つの型を完全に判定できる。とくに「有界なら穴を正則に埋められる」というリーマンの定理と、真性特異点の近くでの像の稠密性を示す**フェリーチェ・カゾラーティ**（Felice Casorati）およびワイエルシュトラスの定理をまとめて確立しよう。

<a id="thm-9-2"></a>
> **定理 9.2（リーマンの除去可能特異点定理と孤立特異点の特徴づけ）**
> 点$a \in \mathbb{C}$を$f\colon D^*(a, R) \to \mathbb{C}$の孤立特異点とし、ローラン展開を$f(z) = \sum_{n=-\infty}^\infty c_n(z - a)^n$とする。
>
> 1. **リーマンの除去可能特異点定理**（Riemann's removable singularity theorem）：次の4条件は互いに同値である。
>    - (a) $a$は除去可能特異点である（$\forall k \in \mathbb{N},\ c_{-k} = 0$）。
>    - (b) $D(a, R)$上で正則な$\widetilde{f}$が存在し、$D^*(a, R)$上で$\widetilde{f} = f$（このとき$\widetilde{f}(a) = c_0 = \lim_{z \to a} f(z)$）。
>    - (c) ある$\delta \in (0, R)$と$M > 0$が存在して、$D^*(a, \delta)$上で$\lvert f(z)\rvert \le M$（穿孔近傍で有界）。
>    - (d) $\lim_{z \to a}(z - a)f(z) = 0$。
> 2. **極の位数・因数分解・発散の同値性**：$m \in \mathbb{N}$に対し、次が同値である。
>    - (a) $a$は$f$の$m$位の極である。
>    - (b) $D(a, R)$上で正則かつ$h(a) \ne 0$なる関数$h$が存在して、$D^*(a, R)$上で$f(z) = \frac{h(z)}{(z - a)^m}$。
>
>    さらに、$a$が$f$の極であることと$\lim_{z \to a}\lvert f(z)\rvert = +\infty$であることは同値である。
> 3. **真性特異点とカゾラーティ＝ワイエルシュトラスの定理**（Casorati–Weierstrass theorem）：$a$が真性特異点であることは、$z \to a$で$\lvert f(z)\rvert$が有限値にも$+\infty$にも収束しないことと同値である。さらにこのとき、任意の$r \in (0, R)$に対し像$f(D^*(a, r))$は$\mathbb{C}$で稠密である（任意の$w_0 \in \mathbb{C}$と$\varepsilon > 0$に対し、ある$z \in D^*(a, r)$で$\lvert f(z) - w_0\rvert < \varepsilon$）。

**証明.** **(1)** (a)$\implies$(b)$\implies$(c)$\implies$(d)$\implies$(a)の順に示す。

- **(a) $\implies$ (b)**

  $\widetilde{f}(z) := \sum_{n=0}^\infty c_n(z - a)^n$は<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref--> (1)より$D(a, R)$で収束するため<!--ref:complex-powers#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->・<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->により$D(a, R)$上で正則であり、$D^*(a, R)$上で$f$に一致し、$\widetilde{f}(a) = c_0$である。
- **(b) $\implies$ (c)**

  実数値関数$\lvert\widetilde{f}\rvert$はコンパクト集合$\overline{D(a, R/2)}$上で連続ゆえ最大値をとる。その最大値に$1$を加えた値を$M > 0$、$\delta := R/2$とすればよい。
- **(c) $\implies$ (d)**

  $z \in D^*(a, \delta)$で$\lvert (z - a)f(z)\rvert \le M\lvert z - a\rvert \to 0$（$z \to a$）。
- **(d) $\implies$ (a)**

  任意の$k \in \mathbb{N}$と$\varepsilon > 0$に対し、ある$r \in (0, \min(R, 1))$が存在して$\lvert w - a\rvert = r$上で$\lvert (w - a)f(w)\rvert \le \varepsilon$となる。<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref--> (1)と<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)のML評価から、$r^{k-1} \le 1$ゆえ
  $$
  \begin{aligned}
  \lvert c_{-k}\rvert
  &= \frac{1}{2\pi}\left\lvert \int_{C(a, r)} (w - a)^{k-1}f(w)\,dw\right\rvert \\
  &\le \frac{1}{2\pi}\cdot \varepsilon r^{k-2}\cdot 2\pi r \\
  &= \varepsilon r^{k-1} \le \varepsilon.
  \end{aligned}
  $$
  $\varepsilon > 0$の任意性より$c_{-k} = 0$である。

**(2)** まず(a)$\iff$(b)を示す。(a)$\implies$(b)では$h(z) := \sum_{j=0}^{m-1} c_{j-m}(z - a)^j + (z - a)^m\sum_{n=0}^\infty c_n(z - a)^n$とおけば、正則部が$D(a, R)$で正則ゆえ$h$も$D(a, R)$で正則、$h(a) = c_{-m} \ne 0$、かつ$D^*(a, R)$で$f(z) = h(z)/(z - a)^m$となる。逆に(b)$\implies$(a)では<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)により$h(z) = \sum_{j=0}^\infty b_j(z - a)^j$（$b_0 = h(a) \ne 0$）と展開し$(z - a)^m$で割れば$D^*(a, R)$上のローラン展開が得られ、<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref--> (3)の一意性より$c_{-m} = b_0 \ne 0$かつ$k > m$で$c_{-k} = 0$となる。

次に極と$\lim_{z \to a}\lvert f(z)\rvert = +\infty$の同値性を示す。($\implies$) $a$が$m$位の極なら$f(z) = h(z)/(z - a)^m$で$h$の連続性と$h(a) \ne 0$よりある$\delta \in (0, R)$で$\lvert h(z)\rvert \ge \frac{1}{2}\lvert h(a)\rvert$、よって$\lvert f(z)\rvert \ge \frac{\lvert h(a)\rvert}{2\lvert z - a\rvert^m} \to +\infty$。

($\Longleftarrow$) $\lim_{z \to a}\lvert f(z)\rvert = +\infty$と仮定すると、ある$\delta \in (0, R)$で$z \in D^*(a, \delta)$のとき$\lvert f(z)\rvert \ge 1$である。ゆえに$g(z) := 1/f(z)$は$D^*(a, \delta)$上で正則かつ$\lvert g(z)\rvert \le 1$であり、(1)から$D(a, \delta)$上の正則関数$\widetilde{g}$へ延長され$\widetilde{g}(a) = 0$となる。$g$は$D^*(a, \delta)$で非零ゆえ$\widetilde{g} \not\equiv 0$であるから、展開$\widetilde{g}(z) = \sum_{n=0}^\infty d_n(z - a)^n$において$d_0 = 0$かつ$d_m \ne 0$となる最小の$m \in \mathbb{N}$が存在する。$g_1(z) := \sum_{j=0}^\infty d_{m+j}(z - a)^j$は任意の$r \in (0, \delta)$で$\sum_{j=0}^\infty \lvert d_{m+j}\rvert r^j = r^{-m}\sum_{n=m}^\infty \lvert d_n\rvert r^n < \infty$ゆえ$D(a, \delta)$上で正則、$\widetilde{g}(z) = (z - a)^m g_1(z)$かつ$g_1(a) = d_m \ne 0$を満たす。連続性よりある$\delta_1 \in (0, \delta]$に対して$D(a, \delta_1)$上で$g_1(z) \ne 0$ゆえ、$D^*(a, \delta_1)$上で$f(z) = \frac{1/g_1(z)}{(z - a)^m}$となり、$h_1 := 1/g_1$は$D(a, \delta_1)$で正則かつ$h_1(a) \ne 0$である。よって(b)$\implies$(a)とローラン係数の半径独立性より$a$は$f$の$m$位の極である。

**(3)** 除去可能なら$\lim_{z\to a}\lvert f(z)\rvert = \lvert c_0\rvert < \infty$、極なら$+\infty$、逆に有限極限なら近傍で有界ゆえ(1)より除去可能、$+\infty$なら(2)より極であるから、3分類の排反性より真性特異点と「有限にも$+\infty$にも収束しないこと」は同値である。

後半を背理法で示す。ある$r \in (0, R)$、$w_0 \in \mathbb{C}$、$\varepsilon > 0$に対し$D^*(a, r)$全体で$\lvert f(z) - w_0\rvert \ge \varepsilon$と仮定すると、$g(z) := \frac{1}{f(z) - w_0}$は$D^*(a, r)$上で正則かつ$\lvert g(z)\rvert \le \frac{1}{\varepsilon}$ゆえ(1)より$D(a, r)$上の正則関数$\widetilde{g}$へ延長される。もし$\widetilde{g}(a) \ne 0$なら$f(z) = w_0 + 1/g(z) \to w_0 + 1/\widetilde{g}(a)$となり(1)から除去可能特異点になって矛盾する。もし$\widetilde{g}(a) = 0$なら$z \in D^*(a, r)$で$g(z) \ne 0$かつ$g(z) \to 0$ゆえ$\lvert f(z) - w_0\rvert = 1/\lvert g(z)\rvert \to +\infty$、三角不等式より$\lvert f(z)\rvert \to +\infty$となって(2)から極になり矛盾する。ゆえに$f(D^*(a, r))$は$\mathbb{C}$で稠密である。$\blacksquare$

<a id="prop-9-1"></a>
> **命題 9.1（孤立特異点における留数の計算公式）**
> 点$a \in \mathbb{C}$を$f\colon D^*(a, R) \to \mathbb{C}$の孤立特異点とする。
>
> 1. **除去可能特異点**：$a$が除去可能特異点ならば$\operatorname{Res}_{z=a} f(z) = 0$である。
> 2. **高々$m$位の極の公式**：$m \in \mathbb{N}$に対し、$a$が除去可能特異点または位数$m$以下の極であるとする（すなわち$(z - a)^m f(z)$が$D(a, R)$上の正則関数$h$へ延長できる）。このとき
>
>    $$
>    \begin{aligned}
>    \operatorname{Res}_{z=a} f(z)
>    &= \frac{h^{(m-1)}(a)}{(m - 1)!} \\
>    &= \frac{1}{(m - 1)!}\lim_{z \to a}\frac{d^{m-1}}{dz^{m-1}}\Bigl((z - a)^m f(z)\Bigr)
>    \end{aligned}
>    $$
>
>    が成り立つ。とくに$m = 1$では$\operatorname{Res}_{z=a} f(z) = \lim_{z \to a}(z - a)f(z)$である。
> 3. **商$g(z)/h(z)$の単純極公式**：$g, h$が$D(a, R)$上で正則であり、$h(a) = 0$かつ$h'(a) \ne 0$を満たすとする。このときある$\delta \in (0, R]$が存在して$D^*(a, \delta)$上で$h(z) \ne 0$となり、$a$は$g/h$の孤立特異点（$g(a) \ne 0$なら単純極、$g(a) = 0$なら除去可能特異点）であって、
>
>    $$
>    \operatorname{Res}_{z=a}\frac{g(z)}{h(z)} = \frac{g(a)}{h'(a)}
>    $$
>
>    が成り立つ。

**証明.** **(1)** 定義よりすべての$k \ge 1$で$c_{-k} = 0$ゆえ$c_{-1} = 0$である。

**(2)** $D^*(a, R)$上で$f(z) = \sum_{n=-m}^\infty c_n(z - a)^n$（低位極等では先頭係数が$0$でよい）ゆえ、$h(z) := \sum_{j=0}^\infty c_{j-m}(z - a)^j$は$D(a, R)$で正則かつ$D^*(a, R)$で$h(z) = (z - a)^m f(z)$を満たす。<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref--> (3)から$c_{-1} = c_{(m-1)-m} = \frac{h^{(m-1)}(a)}{(m - 1)!}$であり、$h^{(m-1)}$の$a$での連続性（<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)）から極限表示も従う。

**(3)** $h(a) = 0$かつ$h'(a) \ne 0$より、展開$h(z) = (z - a)h_1(z)$において$h_1(z) := \sum_{j=0}^\infty \frac{h^{(j+1)}(a)}{(j+1)!}(z - a)^j$は$D(a, R)$で正則かつ$h_1(a) = h'(a) \ne 0$である（収束半径が$R$以上であることは<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref-->ステップ2と同様）。連続性よりある$\delta \in (0, R]$の$D(a, \delta)$上で$h_1(z) \ne 0$となり、$D^*(a, \delta)$上で$h(z) \ne 0$かつ$(z - a)\frac{g(z)}{h(z)} = \frac{g(z)}{h_1(z)}$が$D(a, \delta)$上の正則関数に一致する。ゆえに<!--ref:residues#thm-9-2|定理 {n}.2-->[定理 9.2](#thm-9-2)<!--/ref--> (1), (2)より$g(a) \ne 0$なら単純極、$g(a) = 0$なら除去可能特異点であり、いずれも(2)（$m = 1$）から$\operatorname{Res}_{z=a}\frac{g(z)}{h(z)} = \frac{g(a)}{h_1(a)} = \frac{g(a)}{h'(a)}$を得る。$\blacksquare$

具体例と典型的な誤解を確認しておこう。
1. **除去可能特異点と単純極・2位の極**

   $\frac{\sin z}{z} = 1 - \frac{z^2}{3!} + \cdots$の$z = 0$は除去可能特異点（留数$0$）である。<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)の$\lim_{s \to 1}(s - 1)\zeta(s) = 1$より、$h(s) := (s - 1)\zeta(s)$は$s = 1$の穿孔近傍で有界となり、<!--ref:residues#thm-9-2|定理 {n}.2-->[定理 9.2](#thm-9-2)<!--/ref--> (1)で$h(1) = 1 \ne 0$なる正則関数へ延長される。よって同定理(2)と<!--ref:residues#prop-9-1|命題 {n}.1-->[命題 9.1](#prop-9-1)<!--/ref--> (2)から、**$s = 1$は$\zeta(s)$の単純極であり$\operatorname{Res}_{s=1}\zeta(s) = 1$**と確定する。また$f(z) = \frac{e^z}{z^2(z - 1)}$は$z = 0$に2位の極を持ち、同命題(2)（$m = 2$）より
   $$
   \begin{aligned}
   \operatorname{Res}_{z=0}\frac{e^z}{z^2(z - 1)}
   &= \left.\frac{d}{dz}\left(\frac{e^z}{z - 1}\right)\right|_{z=0} \\
   &= \left.\frac{e^z(z - 2)}{(z - 1)^2}\right|_{z=0} \\
   &= -2
   \end{aligned}
   $$
   を得る。
2. **真性特異点と誤解例**

   $e^{1/z} = 1 + \frac{1}{z} + \frac{1}{2!z^2} + \cdots$と$\cos(1/z) = 1 - \frac{1}{2!z^2} + \cdots$はともに$z = 0$に真性特異点を持ち、留数はそれぞれ$1$と$0$である。ここから大切な誤解への警告が見える：**「$\operatorname{Res}_{z=a} f(z) = 0$だからといって$a$が除去可能特異点とは限らない」**（反例：$1/z^2$は2位の極、$\cos(1/z)$は真性特異点だがともに留数$0$）。また2位以上の極に$m = 1$の公式を誤用すると発散して破綻する一方、実際の位数以上の$m$を使えば同命題(2)は常に正しい値を与える（練習は<!--ex:residues#exr-9-2|問題 {n}.2-->[問題 9.2](../exercises/ex09.md#exr-9-2)<!--/ex-->で行う）。

---

<a id="sec-9-3"></a>
## §9.3 巻き数と留数定理

::: prereq
### 命題 6.2（複素指数関数） | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
$\exp(z) = 1 \iff z \in 2\pi i\mathbb{Z}$。

### 補題 7.1（複素線積分） | <!--ref:cauchy-integral#lem-7-1|第{n}章 §{n}.1 補題 {n}.1-->[第7章 §7.1 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->
原始関数、ML評価、項別積分。

### 定理 7.2（星形領域の積分定理） | <!--ref:cauchy-integral#thm-7-2|第{n}章 §{n}.2 定理 {n}.2-->[第7章 §7.2 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->
開円板など星形領域上の閉曲線積分消滅。

### 定理 7.3（単連結領域の積分定理） | <!--ref:cauchy-integral#thm-7-3|第{n}章 §{n}.2 定理 {n}.3-->[第7章 §7.2 定理 7.3](./ch07-cauchy-integral-and-analyticity.md#thm-7-3)<!--/ref-->
単連結領域上の原始関数と閉曲線積分消滅。

### 定理 8.3（収束定理） | <!--ref:identity-continuation#thm-8-3|第{n}章 §{n}.2 定理 {n}.3-->[第8章 §8.2 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->
広義一様収束極限の正則性。

### 定理 9.1（ローラン展開） | <!--ref:residues#thm-9-1|第{n}章 §{n}.1 定理 {n}.1-->[第9章 §9.1 定理 9.1](#thm-9-1)<!--/ref-->
内半径$0$の主要部の広義一様絶対収束。

### 定理 9.2（除去可能特異点） | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](#thm-9-2)<!--/ref-->
正則延長可能な特異点の除去可能性。
:::

単連結領域に有限個の孤立特異点があるときの閉曲線積分を留数で表す鍵が、回転回数を測る**巻き数**である。たとえば点$a$の周りを反時計回りに$k \in \mathbb{Z}$周する円周$\gamma_k(t) = a + r e^{2\pi i k t}\ (t \in [0, 1])$に沿って積分すると、
$$
\frac{1}{2\pi i}\int_{\gamma_k} \frac{dz}{z - a} = \frac{1}{2\pi i}\int_0^1 \frac{2\pi i k r e^{2\pi i k t}}{r e^{2\pi i k t}}\,dt = k
$$
となり、線積分がそのまま回転回数$k$を取り出す。これを一般の区分的$C^1$級閉曲線へ拡張しよう。

<a id="def-9-3"></a>
> **定義 9.3（閉曲線の巻き数）**
> 区分的$C^1$級閉曲線$\gamma\colon [t_0, t_1] \to \mathbb{C}$と$a \notin \gamma([t_0, t_1])$に対し、$\gamma$の点$a$の周りの**巻き数**（winding number / index）を
>
> $$
> \operatorname{Ind}(\gamma, a) := \frac{1}{2\pi i}\int_\gamma \frac{dz}{z - a}
> $$
>
> と定める。

<a id="lem-9-1"></a>
> **補題 9.1（巻き数の整数性・偏角の持ち上げ・連続性）**
> 区分的$C^1$級閉曲線$\gamma\colon [t_0, t_1] \to \mathbb{C}$と像$K := \gamma([t_0, t_1])$に対し：
>
> 1. 任意の$a \in \mathbb{C} \setminus K$で$\operatorname{Ind}(\gamma, a) \in \mathbb{Z}$。
> 2. 任意の$a \in \mathbb{C} \setminus K$に対し連続かつ区分的$C^1$級な$\theta\colon [t_0, t_1] \to \mathbb{R}$が存在し、$\gamma(t) - a = \lvert \gamma(t) - a\rvert e^{i\theta(t)}$（$2\pi\mathbb{Z}$差を除き一意）と$\operatorname{Ind}(\gamma, a) = \frac{\theta(t_1) - \theta(t_0)}{2\pi}$を満たす。
> 3. $a \mapsto \operatorname{Ind}(\gamma, a)$は$\mathbb{C} \setminus K$上連続（各連結成分上定数）で、$M := \sup_{t}\lvert \gamma(t)\rvert$に対し$\lvert a\rvert > M$で$\operatorname{Ind}(\gamma, a) = 0$。

**証明.** **(1)(2)** $w(t) := \gamma(t) - a$、$h(t) := \int_{t_0}^t \frac{w'(u)}{w(u)}\,du$とおく。各$C^1$小区間で$h' = w'/w$ゆえ$\Phi := we^{-h}$は$\Phi' = 0$、連続性より定数$w(t_0)$に等しく$w(t) = w(t_0)e^{h(t)}$。$w(t_1) = w(t_0) \ne 0$より$e^{h(t_1)} = 1$、<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (3)から$h(t_1) = 2\pi ik\ (k \in \mathbb{Z})$ゆえ$\operatorname{Ind}(\gamma, a) = k \in \mathbb{Z}$。

また$w(t_0) = \lvert w(t_0)\rvert e^{i\theta_0}$、$\theta(t) := \theta_0 + \operatorname{Im}(h(t))$とおけば$w(t) = \lvert w(t)\rvert e^{i\theta(t)}$かつ$\theta(t_1) - \theta(t_0) = \operatorname{Im}(h(t_1)) = 2\pi\operatorname{Ind}(\gamma, a)$。別の連続な持ち上げ$\widetilde{\theta}$との差$\frac{\widetilde{\theta} - \theta}{2\pi}$は区間上の連続な整数値関数ゆえ定数整数。

**(3)** $I(a) := \operatorname{Ind}(\gamma, a)$とおく。$a_0 \notin K$に対し$d := \min_{z \in K}\lvert z - a_0\rvert > 0$。$\lvert a - a_0\rvert < \frac{d}{2}$では$K$上$\lvert z - a\rvert > \frac{d}{2}$ゆえ<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)より
$$
\begin{aligned}
\lvert I(a) - I(a_0)\rvert
&= \frac{1}{2\pi}\left\lvert \int_\gamma \frac{a - a_0}{(z - a)(z - a_0)}\,dz\right\rvert \\
&\le \frac{\lvert a - a_0\rvert L(\gamma)}{\pi d^2}.
\end{aligned}
$$
$a \to a_0$で$0$ゆえ連続で、整数値連続関数は各連結成分上定数である。また$\lvert a\rvert > M$なる各$a$では$K \subset D(0, \lvert a\rvert)$かつ$z \mapsto \frac{1}{z - a}$が星形領域$D(0, \lvert a\rvert)$上正則ゆえ、<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref--> (2)より$I(a) = 0$。$\blacksquare$

<a id="prop-9-2"></a>
> **命題 9.2（半直線の横断符号による巻き数の計算法）**
> 区分的$C^1$級閉曲線$\gamma\colon [t_0, t_1] \to \mathbb{C}$、$a \notin \gamma([t_0, t_1])$、$\alpha \in \mathbb{R}$に対し、開半直線$R_{a, \alpha} := \{a + \rho e^{i\alpha} : \rho > 0\}$と$\widetilde{\gamma}(t) := e^{-i\alpha}(\gamma(t) - a) = u(t) + iv(t)$（実数値$u, v$）を考える。次を仮定する：
>
> 1. **始点・終点回避**：$\gamma(t_0) = \gamma(t_1) \notin R_{a, \alpha}$。
> 2. **頂点回避と有限交差**：$S := \{t \in (t_0, t_1) : \gamma(t) \in R_{a, \alpha}\}$は有限集合で、各$t_* \in S$は$\gamma$の$C^1$分割点（折れ角）でなく開近傍で$C^1$級である<!--mn:mn-9-4-->。
>
>    ::: margin mn-9-4 | 自己交差の扱い | $S := \{t \in (t_0, t_1) : \gamma(t) \in R_{a, \alpha}\}$は有限集合で
>    同一点を別時刻に通る**自己交差**でも、各時刻で条件(2)・(3)を満たせば別個に数えて成立します。頂点や接点は除外されますが、$\alpha$を少しずらせば通常回避できます。
>    :::
>
> 3. **横断性（接点回避）**：各$t_* \in S$で$v'(t_*) = \operatorname{Im}(e^{-i\alpha}\gamma'(t_*)) \ne 0$。
>
> このとき$\varepsilon(t_*) := \operatorname{sgn}(v'(t_*)) \in \{+1, -1\}$に対し$\operatorname{Ind}(\gamma, a) = \sum_{t_* \in S}\varepsilon(t_*)$（$S = \emptyset$なら$0$）。

**証明.** $\frac{\widetilde{\gamma}'}{\widetilde{\gamma}} = \frac{\gamma'}{\gamma - a}$より$\operatorname{Ind}(\gamma, a) = \operatorname{Ind}(\widetilde{\gamma}, 0)$。<!--ref:residues#lem-9-1|補題 {n}.1-->[補題 9.1](#lem-9-1)<!--/ref--> (2)による連続かつ区分的$C^1$級な偏角$\theta$をとると、$\gamma(t) \in R_{a, \alpha} \iff \widetilde{\gamma}(t) \in (0, +\infty) \iff \theta(t) \in 2\pi\mathbb{Z}$。各$t_* \in S$は$C^1$分割点でないため開近傍で$C^1$級であり、$\theta(t_*) \in 2\pi\mathbb{Z}$かつ$u(t_*) = \lvert\widetilde{\gamma}(t_*)\rvert > 0$ゆえ$v = \lvert\widetilde{\gamma}\rvert\sin\theta$の微分から$v'(t_*) = \lvert\widetilde{\gamma}(t_*)\rvert\theta'(t_*)$、すなわち$\operatorname{sgn}(\theta'(t_*)) = \varepsilon(t_*)$。

床関数$N(t) := \lfloor\theta(t)/(2\pi)\rfloor$は$\theta(t) \notin 2\pi\mathbb{Z}$の各開区間で連続な整数値ゆえ定数であり、条件(1)より$t_0, t_1 \notin S$。各$t_* \in S$で$\theta$は$2\pi\mathbb{Z}$を$\varepsilon(t_*)$の向きに横切るため、$N$は$t_*$の前後で$\varepsilon(t_*)$だけ変化する（$S = \emptyset$なら定数）。よって$N(t_1) - N(t_0) = \sum_{t_* \in S}\varepsilon(t_*)$。一方、同補題(1), (2)より$\theta(t_1) = \theta(t_0) + 2\pi k$（$k := \operatorname{Ind}(\gamma, a) \in \mathbb{Z}$）ゆえ$\lfloor y + k\rfloor = \lfloor y\rfloor + k$から$N(t_1) - N(t_0) = k$を得る。$\blacksquare$

<!--ref:residues#prop-9-2|命題 {n}.2-->[命題 9.2](#prop-9-2)<!--/ref-->から2つの標準周回路の巻き数が$1$と確定する：
1. **正向き長方形$\gamma_{\mathrm{rect}}$の内点$a = x_0 + iy_0$**

   4頂点$x_1 + iy_1 \to x_2 + iy_1 \to x_2 + iy_2 \to x_1 + iy_2 \to x_1 + iy_1$（$x_1 < x_0 < x_2,\ y_1 < y_0 < y_2$）で、右辺を$z = x_2 + it$（$t$は$y_1$から$y_2$）とパラメータ表示すると、$R_{a, 0}$は右辺の内点$t_* = y_0$のみと1回交わり、$v'(t_*) = +1$ゆえ$\operatorname{Ind}(\gamma_{\mathrm{rect}}, a) = 1$。
2. **鍵穴周回路$\Gamma_{r, R, \delta}$の点$a = -1$**

   $0 < r < 1 < R,\ 0 < \delta < \frac{\pi}{2}$に対し、上岸$\gamma_+$（$te^{i\delta},\ r \to R$）、外円弧$C_R$（$Re^{i\theta},\ \delta \to 2\pi - \delta$）、下岸$\gamma_-$（$te^{i(2\pi-\delta)},\ R \to r$）、内円弧$C_r^-$（$re^{i\theta},\ 2\pi-\delta \to \delta$）を繋ぐ。$R_{-1, \pi} = (-\infty, -1)$は外円弧$C_R$の内点$\theta_* = \pi$のみと1回交わり、$C_R'(\pi) = -iR$と$e^{-i\pi} = -1$より$v'(\pi) = R > 0$ゆえ$\operatorname{Ind}(\Gamma_{r, R, \delta}, -1) = 1$。

<a id="thm-9-3"></a>
> **定理 9.3（留数定理）**
> 単連結領域$\Omega \subset \mathbb{C}$内の相異なる有限個の点$S = \{a_1, \dots, a_N\} \subset \Omega$（$N \ge 0$）を除いた$\Omega \setminus S$上正則な関数$f$と、$\Omega \setminus S$内の任意の区分的$C^1$級閉曲線$\gamma$に対し、
>
> $$
> \int_\gamma f(z)\,dz
> = 2\pi i \sum_{j=1}^N \operatorname{Ind}(\gamma, a_j)\operatorname{Res}_{z=a_j} f(z)
> $$
>
> が成り立つ（$S = \emptyset$のとき右辺は$0$）。

**証明.** $S = \emptyset$なら単連結領域の積分定理（<!--ref:cauchy-integral#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-cauchy-integral-and-analyticity.md#thm-7-3)<!--/ref--> (3)）より自明。以下$N \ge 1$とする。

各$j$に$D^*(a_j, d_j) \subset \Omega \setminus S$なる半径$d_j > 0$をとる（$j \ne m$なら$a_j \notin D(a_m, d_m)$）。<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](#thm-9-1)<!--/ref--> (1)（内半径$R_1 = 0$）より$D^*(a_j, d_j)$上$f - P_j$は正則部に一致し、主要部$P_j(z) := \sum_{k=1}^\infty c_{j, -k}(z - a_j)^{-k}$は$\mathbb{C} \setminus \{a_j\}$全域で広義一様絶対収束するため<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref--> (2)から$\mathbb{C} \setminus \{a_j\}$上正則。

$g := f - \sum_{j=1}^N P_j$とおくと、各$D^*(a_m, d_m)$上で$f - P_m$および$j \ne m$の各$P_j$（$a_j \notin D(a_m, d_m)$）はいずれも$D(a_m, d_m)$上の正則関数に一致する。ゆえに<!--ref:residues#thm-9-2|定理 {n}.2-->[定理 9.2](#thm-9-2)<!--/ref--> (1)より各$a_m$は除去可能特異点であり、$g$は$\Omega$上正則な$\widetilde{g}$へ延長される。単連結領域上の積分定理より$\int_\gamma g\,dz = 0$ゆえ$\int_\gamma f\,dz = \sum_{j=1}^N \int_\gamma P_j\,dz$。$\gamma$の像は$\mathbb{C} \setminus \{a_j\}$のコンパクト集合ゆえ$P_j$が一様収束し、<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref--> (4)で項別積分できる：
$$
\int_\gamma P_j(z)\,dz
= \sum_{k=1}^\infty c_{j, -k}\int_\gamma (z - a_j)^{-k}\,dz.
$$
$k \ge 2$の項は$\mathbb{C} \setminus \{a_j\}$に原始関数$\frac{(z - a_j)^{1-k}}{1 - k}$を持つため同補題(2)で$0$になり、$k = 1$の項$c_{j, -1}\int_\gamma \frac{dz}{z - a_j} = 2\pi i\operatorname{Ind}(\gamma, a_j)\operatorname{Res}_{z=a_j} f(z)$のみ残る。$\blacksquare$

単連結性を外すと反例がある：$\Omega = A(0; \frac{1}{2}, 2)$、$S = \emptyset$、$f(z) = \frac{1}{z}$、$\gamma = C(0, 1)$では右辺$0$に対し左辺$2\pi i$。

また<!--ref:residues#thm-9-3|定理 {n}.3-->[定理 9.3](#thm-9-3)<!--/ref-->は、同じ関数でも**「何周回るか」**や**「特異点を跨いで道をどう動かしたか」**によって積分値がどう変わるかを正確に教えてくれる。たとえば点$a$に1位の極を持つ関数$f$の留数を$c_{-1} = \operatorname{Res}_{z=a} f(z)$とすると、$D^*(a, R)$内の円周を反時計回りに$1$周した積分は$2\pi i c_{-1}$、同じ円周を$2$周する閉曲線$\gamma_2$では$\operatorname{Ind}(\gamma_2, a) = 2$ゆえ$4\pi i c_{-1}$、逆向き（時計回り）の円周$-C(a, r)$では$-2\pi i c_{-1}$になる。さらに、始点$p$から終点$q$へ向かう2本の曲線$\sigma_{\mathrm{L}}$（$a$の左側を通る）と$\sigma_{\mathrm{R}}$（$a$の右側を通る）が、差$\sigma_{\mathrm{R}} - \sigma_{\mathrm{L}}$として点$a$を反時計回りに1回だけ囲み他の特異点を囲まないならば、
$$
\int_{\sigma_{\mathrm{R}}} f(z)\,dz - \int_{\sigma_{\mathrm{L}}} f(z)\,dz = \int_{\sigma_{\mathrm{R}} - \sigma_{\mathrm{L}}} f(z)\,dz = 2\pi i\operatorname{Res}_{z=a} f(z)
$$
が成り立つ。これが<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->で残していた「特異点を跨いで積分路を変形したときに積分値がどれだけ跳ぶか」という問いへの完全な答えである。

<!--ref:residues#thm-9-3|定理 {n}.3-->[定理 9.3](#thm-9-3)<!--/ref-->の威力をすぐ次の鍵穴路へ進む前に、半円周回路によるウォームアップで体感しておこう。$f(z) = \frac{1}{1 + z^2}$を上半平面と実軸で囲まれる半円盤の境界$\gamma_R$（区間$[-R, R]$と上半円弧$C_R^+$、$R > 1$）に沿って反時計回りに積分すると、$f$の孤立特異点は$1$位の極$z = \pm i$の2点である。<!--ref:residues#prop-9-2|命題 {n}.2-->[命題 9.2](#prop-9-2)<!--/ref-->により、$i$から上向き半直線$R_{i, \pi/2}$は円弧$C_R^+$（$z = R e^{i\theta},\ \theta \in [0, \pi]$）を内点$\theta_* = \frac{\pi}{2}$で$v'(\frac{\pi}{2}) = R > 0$の正符号に1回だけ横切るため$\operatorname{Ind}(\gamma_R, i) = 1$、$-i$から下向き半直線$R_{-i, -\pi/2}$は$\gamma_R$と交わらず$\operatorname{Ind}(\gamma_R, -i) = 0$である。<!--ref:residues#prop-9-1|命題 {n}.1-->[命題 9.1](#prop-9-1)<!--/ref-->より$\operatorname{Res}_{z=i}\frac{1}{1 + z^2} = \frac{1}{2i}$であるから、$\int_{\gamma_R}\frac{dz}{1 + z^2} = 2\pi i \cdot \frac{1}{2i} = \pi$となる。上半円弧$C_R^+$上の積分はML評価により$\left\lvert\int_{C_R^+}\frac{dz}{1 + z^2}\right\rvert \le \frac{\pi R}{R^2 - 1} \xrightarrow{R \to \infty} 0$と消えるため<!--mn:mn-9-5-->、対称極限$\lim_{R \to \infty}\int_{-R}^R \frac{dx}{1 + x^2} = \pi$を得る。さらに$\lvert x\rvert \ge 1$で$0 < \frac{1}{1 + x^2} \le \frac{1}{x^2}$より両側の広義積分$\int_{-\infty}^0$と$\int_0^\infty$がいずれも収束するから、広義実積分$\int_{-\infty}^\infty \frac{dx}{1 + x^2} = \pi$が極の留数計算一発で復元される。

::: margin mn-9-5 | 留数積分の見取り図 | 上半円弧$C_R^+$上の積分はML評価により$\left\lvert\int_{C_R^+}\frac{dz}{1 + z^2}\right\rvert \le \frac{\pi R}{R^2 - 1} \xrightarrow{R \to \infty} 0$と消えるため
$\frac{1}{1 + x^2}$の原始関数$\arctan x$を知っていれば容易なこの積分も、複素平面で見ると「$R \to \infty$で消える補助円弧を足して閉曲線を作り、内部の極の留数和へ変換する」という普遍的な型として統一されます。

同じ型でより複雑な積分$\int_{-\infty}^\infty \frac{dx}{(1 + x^2)^3}$や、次節の多価関数を含む$\int_0^\infty \frac{x^{s-1}}{1 + x}\,dx$（$0 < \operatorname{Re}(s) < 1$）も同じ仕組みで機械的に解けます。
:::

---

<a id="sec-9-4"></a>
## §9.4 鍵穴周回路による実積分の計算

::: prereq
### 命題 6.2（複素指数関数） | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
$\exp(z) = 1 \iff z \in 2\pi i\mathbb{Z}$と$\sin z$の表示。

### 定理 6.4（複素対数の枝） | <!--ref:complex-powers#thm-6-4|第{n}章 §{n}.4 定理 {n}.4-->[第6章 §6.4 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->
スリット平面上の主値対数$\operatorname{Log} z$の正則性。

### 命題 6.3（正底の複素べき） | <!--ref:complex-powers#prop-6-3|第{n}章 §{n}.4 命題 {n}.3-->[第6章 §6.4 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref-->
$a > 0$で$\lvert a^s\rvert = a^{\operatorname{Re}(s)}$。

### 命題 9.1（留数公式） | <!--ref:residues#prop-9-1|第{n}章 §{n}.2 命題 {n}.1-->[第9章 §9.2 命題 9.1](#prop-9-1)<!--/ref-->
単純極での$\operatorname{Res}_{z=a}\frac{g}{h} = \frac{g(a)}{h'(a)}$。

### 命題 9.2（巻き数の横断計算法） | <!--ref:residues#prop-9-2|第{n}章 §{n}.3 命題 {n}.2-->[第9章 §9.3 命題 9.2](#prop-9-2)<!--/ref-->
鍵穴周回路$\Gamma_{r, R, \delta}$の点$-1$の周りの巻き数が$1$であること。

### 定理 9.3（留数定理） | <!--ref:residues#thm-9-3|第{n}章 §{n}.3 定理 {n}.3-->[第9章 §9.3 定理 9.3](#thm-9-3)<!--/ref-->
単連結領域内の有限個特異点を除く閉曲線積分の留数和表示。
:::

前節で用意した鍵穴周回路$\Gamma_{r, R, \delta}$へ立ち戻り、章頭の第2の問いである広義積分$\int_0^\infty \frac{x^{s-1}}{1 + x}\,dx$を計算しよう。なぜ本章の締めくくりにこの積分を扱うかといえば、この積分の値$\frac{\pi}{\sin\pi s}$が<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->で無限積から独立に証明するガンマ関数の積$\Gamma(s)\Gamma(1 - s)$と同じ値として再び姿を現すうえ、<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->で$\zeta(s)$を全平面へ延ばす積分式を作る際にも、切断の上下両岸の差から積分を取り出すこの手法をそのまま使うからである。

複素べき$z^{s-1}$を一価正則に保つため正実軸$[0, +\infty)$を切断したうえで、まず$r, R$を固定して$\delta \to 0+$とする。すると、上岸$\gamma_+$と下岸$\gamma_-$が同じ正実数$t \in [r, R]$へ近づく境界値で初めて、複素べきの下側の値が上側の$e^{2\pi i s}$倍となる<!--mn:mn-9-6-->。しかも下岸$\gamma_-$は逆向きに進むため、両岸の積分和の極限は相殺せず、係数$(1 - e^{2\pi i s})$と区間$[r, R]$上の積分の積となる。また、外円弧$C_R$と内円弧$C_r^-$は$\delta \to 0+$をとるあいだ原点と無限遠を避けて閉路を保ち、その極限のあと$r \to 0+,\ R \to +\infty$とすると、区間$[r, R]$上の積分が目的の広義積分へ収束する一方、これら2つの円弧に沿った積分の寄与は$0$へ消える。この2つの岸と2つの円弧の役割分担を順に確かめよう。

::: margin mn-9-6 | 分岐切断をまたぐ仕組み | 複素べきの下側の値が上側の$e^{2\pi i s}$倍となる
なぜ正実軸の上岸と下岸を逆に辿ると打ち消し合わないのでしょうか。もし$z^{s-1}$が一価関数（$s \in \mathbb{Z}$のときなど）なら上岸と下岸の値は等しく、往復の積分はぴったり相殺して$0$になってしまいます。

ここでは$s \notin \mathbb{Z}$なので、原点を反時計回りに1周して下岸へ到達すると対数の虚部が$0$から$2\pi$へ増え、$z^{s-1}$には$e^{2\pi i(s-1)} = e^{2\pi i s} = e^{-2\pi\operatorname{Im}(s)}e^{2\pi i\operatorname{Re}(s)}$という複素倍率が掛かります（複素$s$では一般には$\lvert e^{2\pi i s}\rvert = e^{-2\pi\operatorname{Im}(s)} \ne 1$であり、位相差だけでなく大きさの倍率も変わります）。この相殺の失敗そのものが$(1 - e^{2\pi i s})$を生む源泉であり、同じ仕掛けが<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->のハンケル路でも再登場します。
:::

<a id="thm-9-4"></a>
> **定理 9.4（鍵穴周回路によるオイラーの反射積分）**
> $0 < \operatorname{Re}(s) < 1$を満たす任意の複素数$s \in \mathbb{C}$に対して、広義リーマン積分$\int_0^\infty \frac{x^{s-1}}{1 + x}\,dx$は絶対収束し、次の等式が成り立つ：
>
> $$
> \int_0^\infty \frac{x^{s-1}}{1 + x}\,dx = \frac{\pi}{\sin\pi s}.
> $$

**証明.** $s = \sigma + i\tau$（$0 < \sigma < 1,\ \tau \in \mathbb{R}$）、$g(x) := \frac{x^{s-1}}{1 + x}$、$J_{r, R} := \int_r^R g(t)\,dt$とおく。

**ステップ1（絶対収束と分母の非零性）.** <!--ref:complex-powers#prop-6-3|第{n}章 命題 {n}.3-->[第6章 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (3)より$x > 0$で$\lvert g(x)\rvert = \frac{x^{\sigma - 1}}{1 + x}$は$(0, 1]$で$x^{\sigma - 1}$以下、$[1, \infty)$で$x^{\sigma - 2}$以下ゆえ、$0 < \sigma < 1$から$\int_0^\infty g(x)\,dx$は絶対収束する。また$2\pi\sigma \in (0, 2\pi)$ゆえ<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (2), (3)より$e^{2\pi i s} \ne 1$かつ
$$
\begin{aligned}
1 - e^{2\pi i s}
&= -e^{i\pi s}\bigl(e^{i\pi s} - e^{-i\pi s}\bigr) \\
&= -2i e^{i\pi s}\sin\pi s \ne 0.
\end{aligned}
$$

**ステップ2（対数枝と留数定理）.** $\Omega := \mathbb{C} \setminus [0, +\infty)$は$-1$中心の星形領域（$t \in (0, 1]$で$(1-t)(-1)+tz \in [0, +\infty)$なら虚部$0$かつ$tz \ge 1 - t \ge 0$より$z \ge 0$で矛盾）ゆえ単連結（各閉曲線が$H(t, u) = (1-u)\gamma(t) - u$で$-1$へ縮む）。ここで切断$[0, +\infty)$の上岸極限では$\arg z \to 0+$、反時計回りに1周した下岸極限では$\arg z \to 2\pi-$となるように、対数枝を$\ell(z) := \log\lvert z\rvert + i\arg z = \operatorname{Log}(-z) + i\pi$（$0 < \arg z < 2\pi$）と定める（<!--ref:complex-powers#thm-6-4|第{n}章 定理 {n}.4-->[第6章 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref--> (3)より$\Omega$上正則）。ゆえに$f(z) := \frac{\exp((s - 1)\ell(z))}{1 + z}$は$\Omega \setminus \{-1\}$上正則で、$\ell(-1) = i\pi$と<!--ref:residues#prop-9-1|命題 {n}.1-->[命題 9.1](#prop-9-1)<!--/ref--> (3)より$\operatorname{Res}_{z=-1} f(z) = \exp\bigl((s - 1)i\pi\bigr) = -e^{i\pi s}$。$\Gamma_{r, R, \delta} \subset \Omega \setminus \{-1\}$へ$\operatorname{Ind}(\Gamma_{r, R, \delta}, -1) = 1$と<!--ref:residues#thm-9-3|定理 {n}.3-->[定理 9.3](#thm-9-3)<!--/ref-->を適用すると、
$$
\begin{aligned}
&\int_{\gamma_+} f\,dz + \int_{C_R} f\,dz \\
&\quad + \int_{\gamma_-} f\,dz + \int_{C_r^-} f\,dz
= -2\pi i e^{i\pi s}.
\end{aligned}
$$

**ステップ3（固定した$r, R$のもとで$\delta \to 0+$）.**
- **両岸$\gamma_+, \gamma_-$**

  上岸$\gamma_+$（$z = te^{i\delta}$、$t$は外向きに$r \to R$、$\arg z = \delta \to 0+$）では指数因子$e^{is\delta}$が現れる。一方、下岸$\gamma_-$（$z = te^{i(2\pi-\delta)}$、$t$は原点側へ逆向きに$R \to r$、$\arg z = 2\pi - \delta \to 2\pi-$）では、進路の逆転による負符号と偏角$2\pi$分の倍率$e^{2\pi i(s - 1)} = e^{2\pi i s}$に加え$e^{-is\delta}$が現れる：
  $$
  \begin{aligned}
  \int_{\gamma_+} f\,dz
  &= e^{is\delta}\int_r^R \frac{t^{s-1}}{1 + t e^{i\delta}}\,dt, \\
  \int_{\gamma_-} f\,dz
  &= -e^{2\pi i s}e^{-is\delta}\int_r^R \frac{t^{s-1}}{1 + t e^{-i\delta}}\,dt.
  \end{aligned}
  $$
  コンパクト集合$[r, R] \times [0, \frac{\pi}{4}]$上で$\operatorname{Re}(1 + te^{\pm i\delta}) \ge 1$ゆえ分母は非零であり、被積分関数$(t, \delta) \mapsto \frac{t^{s-1}}{1 + te^{\pm i\delta}}$は連続かつ一様連続である。よって$\delta \to 0+$で$t \in [r, R]$に関し$g(t)$へ一様収束し、上岸と下岸の極限はそれぞれ$+J_{r, R}$、$-e^{2\pi i s}J_{r, R}$となって、合わせた極限に因子$1 - e^{2\pi i s}$がそのまま現れる。
- **外円弧$C_R$と内円弧$C_r^-$**

  $z = \rho e^{i\theta}$（$\rho = R, r$）では$e^{(s-1)\ell(z)}dz = i\rho^s e^{is\theta}\,d\theta$、分母も$\lvert 1 + Re^{i\theta}\rvert \ge R - 1 > 0$・$\lvert 1 + re^{i\theta}\rvert \ge 1 - r > 0$より$[0, 2\pi]$上連続。時計回り$C_r^-$の負符号に注意すると、$\delta \to 0+$の極限$I_R := \lim_{\delta\to 0+}\int_{C_R} f\,dz$、$I_r := \lim_{\delta\to 0+}\int_{C_r^-} f\,dz$は
  $$
  \begin{aligned}
  I_R &= i R^s \int_0^{2\pi} \frac{e^{is\theta}}{1 + R e^{i\theta}}\,d\theta, \\
  I_r &= -i r^s \int_0^{2\pi} \frac{e^{is\theta}}{1 + r e^{i\theta}}\,d\theta
  \end{aligned}
  $$
  となる。以上より$(1 - e^{2\pi i s})J_{r, R} + I_R + I_r = -2\pi i e^{i\pi s}$。

**ステップ4（$r \to 0+,\ R \to +\infty$）.** $\theta \in [0, 2\pi]$で$\lvert e^{is\theta}\rvert = e^{-\tau\theta} \le e^{2\pi\lvert\tau\rvert}$、$\lvert \rho^s\rvert = \rho^\sigma$ゆえ、
$$
\begin{aligned}
\lvert I_R\rvert
&\le 2\pi e^{2\pi\lvert\tau\rvert}\frac{R^\sigma}{R - 1}, \\
\lvert I_r\rvert
&\le 2\pi e^{2\pi\lvert\tau\rvert}\frac{r^\sigma}{1 - r}.
\end{aligned}
$$
$0 < \sigma < 1$より$R \to +\infty$で$I_R \to 0$、$r \to 0+$で$I_r \to 0$となり、両辺を$1 - e^{2\pi i s} = -2i e^{i\pi s}\sin\pi s \ne 0$で割って
$$
\begin{aligned}
\int_0^\infty g(x)\,dx
&= \frac{-2\pi i e^{i\pi s}}{-2i e^{i\pi s}\sin\pi s} \\
&= \frac{\pi}{\sin\pi s}
\end{aligned}
$$
を得る。$\blacksquare$

冒頭に挙げた$s = \frac{1}{2}$で検算してみよう。$1 - e^{2\pi i(1/2)} = 1 - e^{i\pi} = 2$であり、右辺の留数寄与は$-2\pi i e^{i\pi/2} = 2\pi$であるから、商は$\frac{2\pi}{2} = \pi = \frac{\pi}{\sin(\pi/2)}$となり、実置換で求めた値と完全に一致する。

::: tip ここを覚えておこう（後の章への伏線）：留数定理の2つの主戦場と分岐符号の注意
留数定理が本書後半で担う役割は、大きく次の**2つの使い方**に分かれます。
1. **零点・極の計数（$f'/f$の留数）**：対数微分$\frac{f'(z)}{f(z)}$を周回積分すると、重複度$m$の零点は留数$+m$、$m$位の極は留数$-m$として現れるため、境界一周の積分で内部の個数差を数えられます（次章<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->の偏角の原理、および<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の零点計数関数$N(T)$）。
2. **正則因子を掛けた積と明示公式（$-\frac{\zeta'(s)}{\zeta(s)}H(s)$の留数）**：第1項の規則から、符号を反転した$-\frac{\zeta'(s)}{\zeta(s)}$は$\zeta(s)$の単純極$s = 1$と重複度$m_\rho$の零点$s = \rho$にそれぞれ留数$1$と$-m_\rho$の単純極を持ち、そこで正則な$H(s)$を掛ければ$-1$次の係数（留数）は$H(1)$と$-m_\rho H(\rho)$になります（$H$がそこで$0$なら留数も$0$）。たとえば$H(s) = \frac{x^s}{s}$（$x > 0,\ s \ne 0$）では$s = 1$から主項$x$、非自明零点$\rho \ne 0$から波の項$-m_\rho\frac{x^\rho}{\rho}$が現れて<!--ch:perron-distributions,explicit-formula-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)・[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の素数階段の明示公式につながり、滑らかな重みを使う<!--ch:weil-explicit-formula-->[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->では重みに応じて$H(s)$と各留数が変わります。

また分岐切断を含む積分では、本章の鍵穴路が$z^{s-1}$から$1 - e^{2\pi i s}$を生む一方、<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->のハンケル路では被積分関数に$(-z)^{s-1}$を採り、上岸$\infty \to r$・下岸$r \to \infty$という逆向きの経路と合わせて$-2i\sin(\pi s)$が生じます。符号や因子を結果だけ暗記するのではなく、「切断の置き方・上岸下岸の偏角・積分路の向き」の3点から毎回その場で組み立てる習慣を付けておきましょう。
:::

<a id="fig-09-01"></a>
::: figure fig-09-01 対話型図解 9.1：鍵穴周回路と極の留数
$s \in [0.20, 0.80]$と$\Gamma_{r, R, \delta}$のパラメータ（$r \in [0.02, 0.80]$、$R \in [1.25, 20]$、$\delta \in [0.01, 1]$ラジアン）を動かし、外円弧$C_R$が$-1$より左を通って閉路$\Gamma_{r, R, \delta}$全体が極$z = -1$を反時計回りに1周する幾何配置と、4区間の数値積分和が理論値$-2\pi i e^{i\pi s}$に近い値を保つ様子を観察する図解。

**読者への操作と問い**

まず$r, R$を固定して$\delta$を$0.01$へ近づけ、両岸の積分の和が相殺せず$(1 - e^{2\pi i s})J_{r, R}$に近づく傾向を確かめよう。次に$r$を小さく$R$を大きくしながら$s$を$0.20$と$0.80$付近で変え、両円弧の減衰を$r^\sigma/(1-r)$・$R^\sigma/(R-1)$と見比べてみよう（数値表示は実験的確認、証明は<!--ref:residues#thm-9-4|定理 {n}.4-->[定理 9.4](#thm-9-4)<!--/ref-->による）。
:::

これで孤立特異点周りの局所解析（ローラン展開と留数定理）が完成した。では、$1$つの関数の零点や極そのものを直接数え上げるにはどうすればよいだろうか。続く<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->では、上の1つ目の道へ踏み込み、対数微分$f'/f$へ留数定理を適用することで「境界を1周するだけで内部の零点と極の個数差を読み取る」**偏角の原理**と**ルーシェの定理**を確立する。

---

<a id="sec-9-5"></a>
## §9.5 演習問題

---

<a id="col-09-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――コーシーの留数計算（1826年）と実積分の変貌
#### 1. 1825年の「経路変形」から1826年の「留数計算」へ

<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->で触れた1825年の論文『虚数の限界の間に取られた定積分に関する論文』（[`[Cau1825]`](../references/bibliography.md#bib-cau1825)）は、複素線積分の経路不変性と実定積分の複素解析的評価を体系化した出発点であった。

これとは区別される翌1826年の論考「微分積分学に類似した新しい計算について」（『数学演習』所収、[`[Cau1826]`](../references/bibliography.md#bib-cau1826)）において、コーシーは**留数**の概念と**留数計算**を微分積分学に類比的な新たな計算法として導入・考察した。1825年論文が複素線積分の経路不変性の開拓であったのに対し、1826年論文は留数そのものを独立した計算法の核へ据えた節目にあたる。

#### 2. 史実と現代の再構成の区別

本章では、ローラン展開（<!--ref:residues#sec-9-1|§{n}.1-->[§9.1](#sec-9-1)<!--/ref-->）と孤立特異点の3分類（<!--ref:residues#sec-9-2|§{n}.2-->[§9.2](#sec-9-2)<!--/ref-->）から出発し、単連結領域と巻き数による留数定理（<!--ref:residues#sec-9-3|§{n}.3-->[§9.3](#sec-9-3)<!--/ref-->）を経て、鍵穴周回路でオイラーの反射積分$\int_0^\infty \frac{x^{s-1}}{1+x}\,dx = \frac{\pi}{\sin\pi s}$を導いた（<!--ref:residues#sec-9-4|§{n}.4-->[§9.4](#sec-9-4)<!--/ref-->）。これらのローラン展開による留数定理の体系化や、巻き数・鍵穴周回路による反射積分の計算は、コーシー以後の複素関数論で整備された**現代的な再構成**であり、コーシーの1825年・1826年論文に帰するものではない。それでも、実積分の難問を複素平面の「穴拾い」へ変貌させた着想の源流は、1825〜1826年のコーシーの開拓にある。
:::
