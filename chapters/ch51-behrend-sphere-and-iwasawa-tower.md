# 第<!--chnum:behrend-iwasawa-tower-->51<!--/chnum-->章 ベーレントの球面と補助データの場所——干渉しないパラメータを選ぶ

<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->で私たちは、虚$2$次体$K = \mathbb{Q}(\sqrt{-d})$の上にある円分CM体$E = K(e(1/q_1))$（$q_0 \mid q_1$）において、不活性素数$p$が高い可除性を生む仕組みを手にした（<!--ref:cm-theta-behrend#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-cm-theta-and-inert-divisibility.md#def-50-1)<!--/ref-->・<!--ref:cm-theta-behrend#thm-50-2|定理 {n}.2-->[定理 50.2](./ch50-cm-theta-and-inert-divisibility.md#thm-50-2)<!--/ref-->）。しかし、そこで現れた付値下界には座標同士の打ち消し合いという厳しい制約がついていた。

補助組$P = (q_0, d)$（$18480 \mid q_0$、素数$d \equiv q_0/2 - 1 \pmod{q_0}$）のもとで、CM型$\Phi = (\mathbb{Z}/q_1\mathbb{Z})^\times$の各座標$\tau \in \Phi$に微分階数$g_\tau$を割り当てると、$K$で不活性な素数$p \nmid q_1$と正奇数$e$に対して得られる主和の指数は<!--ref:cm-theta-behrend#prop-50-4|第{n}章 命題 {n}.4-->[第50章 命題 50.4](./ch50-cm-theta-and-inert-divisibility.md#prop-50-4)<!--/ref-->より

$$
\sum_{\tau \in \Phi} \left(\frac{g_\tau}{p^e} - g_{-p^e\tau}\right)_+
$$

であり、各項は座標$\tau$の$g_\tau/p^e$から相手座標$-p^e\tau \pmod{q_1}$の重み$g_{-p^e\tau}$を引いた正部分で与えられる。台集合$T \subseteq \Phi$に共通の大きな微分階数を置くとき、$\tau \in T$の相手$-p^e\tau$も$T$に入って同じ大きな重みをもてば、その項の正部分だけが$0$になって利得が消える。

具体例$q_0 = 18480$、$d = 9239$（<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->）で不活性素数$p = 19$と$p = 23$を比べてみよう。$p = 19 \equiv 1 \pmod 3$だけを考えれば、任意の正奇数$e$で$-19^e \equiv -1 \equiv 2 \pmod 3$となるから、$3 \mid q_1$を利用して$T$を$\tau \equiv 1 \pmod 3$に限るだけで$-19^e\tau \equiv 2 \not\equiv 1 \pmod 3$となり衝突を完全に避けられる。ところが同じ集合$T$を$p = 23 \equiv -1 \pmod 3$に当てはめると、$-23^e \equiv -(-1)^e = +1 \pmod 3$となって相手$-23^e\tau$が$\tau \equiv 1 \pmod 3$のまま元へ戻る。

法$3$に限らずどんな法を固定して剰余類を選んでも、その法で$-1$に合同な不活性素数は常に無数に存在するため、単純な合同類の絞り込みは一斉に破られる。さらに、後の<!--ch:seesaw-theta-chains..arithmetic-lower-bound-->[第52章](../outline.md#ch-seesaw-theta-chains)〜[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->で二本のテータリフト鎖と積公式を回すとき、最初に一組の重み配置を固定したまま上限$L$以下の**すべての**不活性素数$p$から同時に高い可除性を集めねばならず、素数ごとに座標$T$を選び直すことは許されない。

ひとつの素数ごとに相手を避けきれないのなら、どうすれば上限$L$以下の全不活性素数の利得を同時に守れるのか。答えは「個々の対の衝突をゼロにする」のではなく「乗法軌道$-p^e\tau$が長さ$\ell_0$の区間内で$T$を$3$回以上踏めないようにする」ことにある。そして1946年に**フェリックス・ベーレント**（Felix A. Behrend）が$3$項等差数列を避けるために組んだ高次元球面を乗法群$(\mathbb{Z}/q_1\mathbb{Z})^\times$の指数へ埋め込むことで、素数ごとの衝突を半数以下に封じる台集合$T$と、その上の同時選択可能な補助データ全体が手に入る。

---

<a id="sec-51-1"></a>
## §51.1 球面と重み付き等差数列

::: prereq
### 整除・除法の原理とユークリッドの補題 | <!--ref:arithmetic-abel#def-1-1|第{n}章 定義 {n}.1-->[第1章 定義 1.1](./ch01-arithmetic-and-abel-summation.md#def-1-1)<!--/ref-->・<!--ref:arithmetic-abel#lem-1-1|補題 {n}.1-->[補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
整数の整除関係、余りつきの割り算、および素数の整除性に関するユークリッドの補題。

### 床関数と指数関数 | <!--ref:arithmetic-abel#thm-1-3|第{n}章 定理 {n}.3-->[第1章 定理 1.3](./ch01-arithmetic-and-abel-summation.md#thm-1-3)<!--/ref-->・<!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->
床関数$\lfloor x \rfloor$の基本不等式$x - 1 < \lfloor x \rfloor \le x$と、指数・対数関数の単調性。

### 剰余環と合同式 | <!--ref:polynomial-rings#def-26-2|第{n}章 定義 {n}.2-->[第26章 定義 26.2](./ch26-ideals-and-polynomial-rings.md#def-26-2)<!--/ref-->
法$o$の剰余環$\mathbb{Z}/o\mathbb{Z}$における合同式の加減乗。
:::

平面上の原点$O = (0, 0)$を中心とする半径$5$の円周$x_1^2 + x_2^2 = 25$を考えよう。円周上の相異なる$2$点$U = (3, 4)$と$W = (-3, 4)$を結ぶ弦の中点$V = \frac{1}{2}(U + W) = (0, 4)$は、

$$
0^2 + 4^2 = 16 < 25
$$

を満たすため、円周上にも円周の外側にもなく、開円板$x_1^2 + x_2^2 < 25$の真の内側へ落ちる。

中点だけでなく、正の重み$\alpha, \alpha' > 0$を付けた内分点$\frac{\alpha U + \alpha' W}{\alpha + \alpha'}$も同じく弦の内部にあるから、やはり球面には乗らない。この「球面の狭義凸性」を高次元へ上げると、同じ球面上に多くの整数点を乗せたまま、非自明な重み付き平均関係をすべて排除できる。

<a id="fig-51-01"></a>
::: figure fig-51-01 静止図 51.1：球面の狭義凸性と弦の内分点（未実装）
原点$O$を中心とする半径$5$の円周$x_1^2 + x_2^2 = 25$上で、相異なる$2$点$U = (3, 4)$と$W = (-3, 4)$を結ぶ弦と半径$OU, OW$を描いている。中点$V = (0, 4)$をはじめ弦の内部は円周の外側ではなく開円板$x_1^2 + x_2^2 < 25$の内側に落ち、同じ円周上の$3$点が非自明な内分関係を満たせないことが一目で分かる。
:::

### 重み付き距離恒等式

次節以降では、不活性素数$p$の異なるべき指数$0 < i < j < \ell_0$を消去する過程で、等差数列$2e_2 = e_1 + e_3$ではなく$2j e_2 \equiv 2(j - i)e_1 + 2i e_3 \pmod{2^s}$という**重み付き**合同式が現れる。この重み付き関係を扱うための幾何学的恒等式をまず証明しよう。

<a id="lem-51-1"></a>
> **補題 51.1（重み付き距離恒等式と同一球面上の内分点の退化）**
> $n \in \mathbb{N}$とし、$\mathbb{R}^n$上の標準ユークリッドノルムの平方を$u = (u_0, \dots, u_{n-1}) \in \mathbb{R}^n$に対して$\lVert u \rVert^2 := \sum_{k=0}^{n-1} u_k^2$と定める。
>
> 1. 任意の$x, z \in \mathbb{R}^n$および任意の正の実数$\alpha, \alpha' > 0$に対して、次の恒等式が成り立つ：
>
>    $$
>    (\alpha + \alpha')\bigl(\alpha\lVert x \rVert^2 + \alpha'\lVert z \rVert^2\bigr) - \lVert \alpha x + \alpha' z \rVert^2 = \alpha\alpha'\lVert x - z \rVert^2. \tag{51.1}
>    $$
>
> 2. $x, y, z \in \mathbb{R}^n$が同一半径の球面上にある、すなわち$\lVert x \rVert^2 = \lVert y \rVert^2 = \lVert z \rVert^2$を満たし、かつ正の実数$\alpha, \alpha' > 0$に対して$(\alpha + \alpha')y = \alpha x + \alpha' z$が成り立つならば、$x = y = z$である。

**証明.** **(1)** 座標ごとの平方を展開して差し引けばよい。各成分$k \in \{0, \dots, n - 1\}$について、

$$
\begin{aligned}
&(\alpha + \alpha')(\alpha x_k^2 + \alpha' z_k^2) - (\alpha x_k + \alpha' z_k)^2 \\
&\qquad = \alpha^2 x_k^2 + \alpha\alpha'(x_k^2 + z_k^2) + (\alpha')^2 z_k^2 - \bigl(\alpha^2 x_k^2 + 2\alpha\alpha' x_k z_k + (\alpha')^2 z_k^2\bigr) \\
&\qquad = \alpha\alpha'(x_k - z_k)^2
\end{aligned}
$$

が成り立つ。$k = 0, \dots, n - 1$について和をとれば式(51.1)を得る。

**(2)** 共通の二乗半径を$M := \lVert x \rVert^2 = \lVert y \rVert^2 = \lVert z \rVert^2$とおき、仮定$\alpha x + \alpha' z = (\alpha + \alpha')y$のノルム平方をとる。すると

$$
\begin{aligned}
\lVert \alpha x + \alpha' z \rVert^2 &= (\alpha + \alpha')^2 \lVert y \rVert^2 = (\alpha + \alpha')^2 M, \\
(\alpha + \alpha')\bigl(\alpha\lVert x \rVert^2 + \alpha'\lVert z \rVert^2\bigr) &= (\alpha + \alpha')(\alpha M + \alpha' M) = (\alpha + \alpha')^2 M
\end{aligned}
$$

となり、式(51.1)の左辺は$0$に等しい。よって$\alpha\alpha'\lVert x - z \rVert^2 = 0$を得る。仮定より$\alpha\alpha' > 0$であるから$\lVert x - z \rVert^2 = 0$、すなわち$x = z$であり、さらに$(\alpha + \alpha')y = (\alpha + \alpha')x$を$\alpha + \alpha' > 0$で割って$y = x$を得る。$\blacksquare$

### 位取り記数法による符号化の落とし穴

補題 51.1は$\mathbb{R}^n$の球面上の格子点に対する性質であり、私たちが欲しいのは整数区間$\{0, 1, \dots, o - 1\}$における合同式の制御である。そこで$n$次元箱$\mathcal{B} := \{0, 1, \dots, H - 1\}^n$の整数ベクトル$x = (x_0, \dots, x_{n-1})$を、基数$B \ge H$の位取り記数法

$$
\iota(x) := \sum_{k=0}^{n-1} x_k B^k
$$

によって整数へ符号化しよう。

このとき「$B = H$にすれば相異なるベクトルは異なる整数に写るのだから、$R = 2$でもそのまま$3$項等差数列を避けられるのではないか」と考えたくなる。しかし$B = H$だけでは**桁の繰り上がり**によって等差関係が捏造されてしまうし、繰り上がりを防いで$B = RH$に広げても、法$o$が$(RH)^n$より小さいと**法をまたいだ折り返し**によって合同式が成立してしまう。

この$2$つの落とし穴を、実例を手計算して確かめよう。平面$n = 2$で$H = 3$とすると、各円周$x_0^2 + x_1^2 = M$上の点は$(0, 1), (1, 0)$のように高々$2$点しか載らず、そもそも相異なる$3$点が存在しない。そこで$n = 3$、$H = 3$の球面$x_0^2 + x_1^2 + x_2^2 = 5$上の格子点を使って調べる。

1. **反例1（基数不足による繰り上がり）**
   $n = 3$、$H = 3$、$R = 2$に対し、基数を$B = H = 3$にとる。同じ球面$x_0^2 + x_1^2 + x_2^2 = 5$上の相異なる$3$点
   $$
   x = (1, 2, 0), \qquad y = (2, 0, 1), \qquad z = (0, 2, 1)
   $$
   はすべて$\{0, 1, 2\}^3$に属し、$3$進法での符号化は
   $$
   \begin{aligned}
   \iota(x) &= 1 + 2 \cdot 3 + 0 \cdot 9 = 7, \\
   \iota(y) &= 2 + 0 \cdot 3 + 1 \cdot 9 = 11, \\
   \iota(z) &= 0 + 2 \cdot 3 + 1 \cdot 9 = 15
   \end{aligned}
   $$
   となる。ベクトルとしては$x + z = (1, 4, 1) \ne (4, 0, 2) = 2y$であるのに、整数としては$\iota(x) + \iota(z) = 7 + 15 = 22 = 2 \cdot 11 = 2\iota(y)$となり、第$1$成分の和$2 + 2 = 4 = 1 + 3$から生じた繰り上がりが$3$項等差数列を作ってしまう。

2. **反例2（法$o < (RH)^n$による法またぎ）**
   繰り上がりを封じるため基数を$B = RH = 6$に広げる一方、法を$o = 90 < 6^3 = 216$に縮めてみる。やはり球面$x_0^2 + x_1^2 + x_2^2 = 5$上の相異なる$3$点
   $$
   x' = (2, 1, 0), \qquad y' = (1, 0, 2), \qquad z' = (0, 2, 1)
   $$
   を$6$進法で符号化すると、
   $$
   \begin{aligned}
   \iota(x') &= 2 + 1 \cdot 6 + 0 \cdot 36 = 8, \\
   \iota(y') &= 1 + 0 \cdot 6 + 2 \cdot 36 = 73, \\
   \iota(z') &= 0 + 2 \cdot 6 + 1 \cdot 36 = 48
   \end{aligned}
   $$
   となり、すべて$[0, 90)$に入る。ベクトルとしても整数の和としても$8 + 48 = 56 \ne 146 = 2 \cdot 73$だが、法$o = 90$で還元すると$146 = 90 + 56 \equiv 8 + 48 \pmod{90}$が成り立ち、法$o$の合同関係が生じてしまう。

この$2$つの反例は、重み和の上限$R$に対して基数を$B = RH$に選び、かつ$(RH)^n \le o$を仮定することの必然性をそのまま物語っている。

### 球面からの重み付き等差数列回避

以下の定理は、サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の補題`exists_three_term_free`に対応する命題である（また、ある種の線形方程式系についてベーレント型構成を研究した先行結果として**アサフ・シャピラ**[`[Shapira06]`](../references/bibliography.md#bib-shapira06)がある）。上で観察した$2$つの障害が条件$B = RH$と$(RH)^n \le o$によって完全に排除されることを、正整数条件のもとで初等的に証明しよう。

<a id="thm-51-1"></a>
> **定理 51.1（法$o$の重み付き線形関係を避ける球面構成）**
> 正整数$H, n, R, o \in \mathbb{N}$が$H \ge 1$、$n \ge 1$、$R \ge 2$、および
>
> $$
> (RH)^n \le o
> $$
>
> を満たすとする。このとき、部分集合$S \subseteq \{0, 1, \dots, o - 1\}$が存在して次を満たす：
>
> 1. 要素数の下界：
>
>    $$
>    \#S \ge \frac{H^n}{n H^2}.
>    $$
>
> 2. 重み付き線形関係の排除：$\alpha + \alpha' \le R$を満たす任意の正整数$\alpha, \alpha' \in \mathbb{N}$と、任意の$e_1, e_2, e_3 \in S$（相異を仮定しない）に対して、
>
>    $$
>    (\alpha + \alpha')e_2 \equiv \alpha e_1 + \alpha' e_3 \pmod o \implies e_1 = e_2 = e_3. \tag{51.2}
>    $$

**証明.** **(1) 鳩の巣原理による球面の選択.**
整数格子の箱$\mathcal{B} := \{0, 1, \dots, H - 1\}^n$を考えると$\#\mathcal{B} = H^n$である。任意の$x = (x_0, \dots, x_{n-1}) \in \mathcal{B}$に対し$0 \le x_k \le H - 1$であるから、二乗和$\lVert x \rVert^2 = \sum_{k=0}^{n-1} x_k^2$は非負整数であり、範囲

$$
0 \le \lVert x \rVert^2 \le n(H - 1)^2
$$

に収まる。したがって、各座標の二乗和がとり得る整数値は高々$n(H - 1)^2 + 1$個に限られる。ここで$H \ge 1$かつ$n \ge 1$より$2H - 1 \ge 1$ゆえ、

$$
n(H - 1)^2 + 1 = n H^2 - n(2H - 1) + 1 \le n H^2 - 1 + 1 = n H^2
$$

が成り立つ。こうして二乗和の取り得る個数の上界が定まる<!--mn:mn-51-1-->。よって鳩の巣原理により、ある整数$M_0 \in \{0, 1, \dots, n(H - 1)^2\}$が存在して、球面部分集合$\mathcal{B}_{M_0} := \{x \in \mathcal{B} : \lVert x \rVert^2 = M_0\}$が

$$
\#\mathcal{B}_{M_0} \ge \frac{H^n}{n H^2}
$$

を満たす。

::: margin mn-51-1 | 等号が成り立つ場合 | 二乗和の取り得る個数の上界
$H = 1$では$\mathcal{B} = \{(0, \dots, 0)\}$の$1$点のみで、二乗和は$0$の$1$通り、$n(H - 1)^2 + 1 = 1 \le n$となります。$H \ge 2$では$n(H - 1)^2 + 1 < n H^2$と真に小さくなります。
:::

**(2) 基数$B := RH$による符号化の単射性.**
$B := RH \ge 2$とおき、写像$\iota\colon \mathcal{B} \to \mathbb{Z}_{\ge 0}$を

$$
\iota(x) := \sum_{k=0}^{n-1} x_k B^k
$$

で定める。各桁が$0 \le x_k \le H - 1 \le B - 1$を満たすから、幾何級数の和より

$$
0 \le \iota(x) \le (H - 1)\sum_{k=0}^{n-1} B^k \le (B - 1)\frac{B^n - 1}{B - 1} = B^n - 1 < (RH)^n \le o
$$

となり、像は$\{0, 1, \dots, o - 1\}$に収まる。またもし$x, x' \in \mathcal{B}$で$x \ne x'$ならば、相異なる最小の添字$k_0 \in \{0, \dots, n - 1\}$をとると$0 = \iota(x) - \iota(x') = B^{k_0}\sum_{k=k_0}^{n-1}(x_k - x'_k)B^{k - k_0}$は仮定から$x_{k_0} - x'_{k_0} \equiv 0 \pmod B$を強いるが、$1 \le \lvert x_{k_0} - x'_{k_0} \rvert \le H - 1 < B$ゆえ矛盾する。よって$\iota$は単射であり、$S := \iota(\mathcal{B}_{M_0}) \subseteq \{0, 1, \dots, o - 1\}$とおけば$\#S = \#\mathcal{B}_{M_0} \ge H^n/(n H^2)$を得る。

**(3) 法またぎと繰り上がりの同時排除.**
$\alpha, \alpha' \in \mathbb{N}$が$\alpha + \alpha' \le R$を満たし、$e_1 = \iota(x)$、$e_2 = \iota(y)$、$e_3 = \iota(z)$（$x, y, z \in \mathcal{B}_{M_0}$）が式(51.2)の左辺$(\alpha + \alpha')e_2 \equiv \alpha e_1 + \alpha' e_3 \pmod o$を満たすとする。

各成分$k \in \{0, \dots, n - 1\}$で$0 \le y_k \le H - 1$および$\alpha + \alpha' \le R$が成り立つから、

$$
0 \le (\alpha + \alpha')y_k \le R(H - 1) = RH - R \le B - 2 < B
$$

である。同様に$0 \le x_k, z_k \le H - 1$より

$$
0 \le \alpha x_k + \alpha' z_k \le (\alpha + \alpha')(H - 1) \le R(H - 1) \le B - 2 < B
$$

を得る。したがって$(\alpha + \alpha')e_2 = \sum_{k=0}^{n-1}\bigl((\alpha + \alpha')y_k\bigr)B^k$と$\alpha e_1 + \alpha' e_3 = \sum_{k=0}^{n-1}(\alpha x_k + \alpha' z_k)B^k$はともに全桁の係数が$\{0, 1, \dots, B - 1\}$に入るから、どちらの値も区間

$$
\left[0,\ (B - 1)\sum_{k=0}^{n-1} B^k\right] = [0,\ B^n - 1] \subseteq [0,\ o - 1]
$$

に属する。区間$[0, o - 1]$内の$2$つの整数が法$o$で合同ならば整数として等しい（法またぎの排除）ため、

$$
\sum_{k=0}^{n-1} \bigl((\alpha + \alpha')y_k\bigr) B^k = \sum_{k=0}^{n-1} (\alpha x_k + \alpha' z_k) B^k
$$

が成り立つ。両辺の各桁係数がすべて$\{0, 1, \dots, B - 1\}$に収まっているため、$B$-進展開の一意性（(2)と同じ最小不一致桁の比較）から繰り上がりは起こり得ず、すべての$k \in \{0, \dots, n - 1\}$について

$$
(\alpha + \alpha')y_k = \alpha x_k + \alpha' z_k
$$

すなわち$(\alpha + \alpha')y = \alpha x + \alpha' z$が成り立つ。$x, y, z \in \mathcal{B}_{M_0}$はすべて$\lVert x \rVert^2 = \lVert y \rVert^2 = \lVert z \rVert^2 = M_0$を満たすから、補題 51.1 (2)より$x = y = z$が従い、$e_1 = e_2 = e_3$が確定する。$\blacksquare$

### $3$項等差数列を含まない集合のベーレント下界

定理 51.1で$R = 2$、$o = N$、$\alpha = \alpha' = 1$とおくと、ベーレント[`[Beh1946]`](../references/bibliography.md#bib-beh1946)の元来の問題——「$\{1, \dots, N\}$の中に非自明な$3$項等差数列を含まない部分集合をどれだけ大きく作れるか」——への下界が直ちに得られる。

<a id="cor-51-1"></a>
> **系 51.1（$3$項等差数列を含まない集合のベーレント下界）**
> 任意の自然数$N \in \mathbb{N}$に対して、部分集合$A \subseteq \{1, 2, \dots, N\}$が存在して次を満たす：
>
> 1. $a_1, a_2, a_3 \in A$が$a_1 + a_3 = 2a_2$を満たすならば$a_1 = a_2 = a_3$である。
> 2. 要素数は
>
>    $$
>    \#A \ge N \exp\bigl(-7\sqrt{\log N}\bigr)
>    $$
>
>    を満たす。

**証明.** $1 \le N < e^4$のとき（すなわち$\sqrt{\log N} < 2$のとき）は$A := \{1\} \subseteq \{1, \dots, N\}$をとればよい。条件(1)は明らかであり、$\log N = \sqrt{\log N}\cdot\sqrt{\log N} < 2\sqrt{\log N} \le 7\sqrt{\log N}$より$N\exp(-7\sqrt{\log N}) \le 1 = \#A$（$N = 1$では両辺$1$）が成り立つ。

以下$N \ge e^4$（$\sqrt{\log N} \ge 2$）とする。次元$n$と桁上限$H$を

$$
n := \bigl\lfloor \sqrt{\log N} \bigr\rfloor, \qquad H := \left\lfloor \frac{1}{2}N^{1/n} \right\rfloor
$$

と定める。$\sqrt{\log N} \ge 2$より$n \ge 2$であり、床関数の性質から

$$
\frac{1}{2}\sqrt{\log N} = \sqrt{\log N} - \frac{1}{2}\sqrt{\log N} \le \sqrt{\log N} - 1 < n \le \sqrt{\log N}
$$

が成り立つ。さらに$u := \frac{1}{2}N^{1/n}$とおくと、$n \le \sqrt{\log N}$より$\frac{\log N}{n} \ge \sqrt{\log N} \ge 2$、よって$N^{1/n} \ge e^2 > 7$すなわち$u > \frac{7}{2} > 2$となる。したがって$H = \lfloor u \rfloor \ge 3$は正整数であり、任意の$u \ge 2$で$\lfloor u \rfloor > u - 1 \ge \frac{u}{2}$が成り立つことから

$$
\frac{1}{4}N^{1/n} = \frac{u}{2} \le H \le u = \frac{1}{2}N^{1/n}
$$

を得る。とくに$(2H)^n \le N$であるから、$R = 2$、$o = N$として定理 51.1を適用でき、条件$2e_2 \equiv e_1 + e_3 \pmod N \implies e_1 = e_2 = e_3$および$\#S \ge H^n/(n H^2) = H^{n-2}/n$を満たす$S \subseteq \{0, 1, \dots, N - 1\}$が存在する。

平行移動$A := \{e + 1 : e \in S\} \subseteq \{1, \dots, N\}$をとる。$a_i = e_i + 1 \in A$が$a_1 + a_3 = 2a_2$を満たせば$e_1 + e_3 = 2e_2$とくに$2e_2 \equiv e_1 + e_3 \pmod N$となるので$e_1 = e_2 = e_3$、すなわち$a_1 = a_2 = a_3$である。また$n \ge 2$および$H \ge \frac{1}{4}N^{1/n}$から、

$$
\#A = \#S \ge \frac{H^{n-2}}{n} \ge \frac{1}{n}\left(\frac{1}{4}N^{1/n}\right)^{n-2} = \frac{16}{n}\,4^{-n} N^{1 - 2/n}
$$

となる。右辺の各因子を$n \le \sqrt{\log N}$と$n > \frac{1}{2}\sqrt{\log N}$で評価しよう。まず任意の実数$t > 0$で$e^t > 1 + t > t$すなわち$\frac{1}{t} > e^{-t}$が成り立つから、

$$
\frac{16}{n} \ge \frac{16}{\sqrt{\log N}} > \frac{1}{\sqrt{\log N}} > \exp\bigl(-\sqrt{\log N}\bigr).
$$

次に$4^{-n} = \exp(-n\log 4) \ge \exp\bigl(-(\log 4)\sqrt{\log N}\bigr)$、さらに$n > \frac{1}{2}\sqrt{\log N}$より

$$
N^{-2/n} = \exp\!\left(-\frac{2\log N}{n}\right) > \exp\!\left(-\frac{4\log N}{\sqrt{\log N}}\right) = \exp\bigl(-4\sqrt{\log N}\bigr)
$$

である。ここで$4 < e^2$より$\log 4 < 2$であるから、$\log 4 + 4 + 1 < 7$となり、

$$
\#A \ge N \exp\bigl(-(\log 4 + 4 + 1)\sqrt{\log N}\bigr) \ge N \exp\bigl(-7\sqrt{\log N}\bigr)
$$

を得る。$\blacksquare$

系 51.1の定数$7$は、床関数による丸めの損失を素朴に見積もったこの簡明な再構成から得られる値である。一方、ベーレントの1946年の原論文[`[Beh1946]`](../references/bibliography.md#bib-beh1946)（pp. 331–332）では球面点の平均個数と座標幅の選び方をより精密に最適化しており、そこの鋭い定数とここでの評価$7$は別のものとして区別しておく。

---

<a id="sec-51-2"></a>
## §51.2 円分CM体と非干渉な無限素点

::: prereq
### 単元群の還元写像とオイラー関数 | <!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->
互いに素な法に対する中国剰余定理、および倍数法から約数法への単元群還元写像$U_{q_1} \to U_{q_0}$の全射性。

### 補助法$18480 \mid q_0$と虚$2$次体の素数分解 | <!--ref:cm-fields-inert-primes#thm-43-2|第{n}章 定理 {n}.2-->[第43章 定理 43.2](./ch43-cm-fields-and-inert-primes.md#thm-43-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#cor-43-1|系 {n}.1-->[系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->
虚$2$次体$K = \mathbb{Q}(\sqrt{-d})$（素数$d \equiv q_0/2 - 1 \pmod{q_0}$）の分解法則と、$p \mid q_0$の完全分解。

### CM体・内在的複素共役と円分体の分解法則 | <!--ref:cm-fields-inert-primes#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-3|定理 {n}.3-->[定理 43.3](./ch43-cm-fields-and-inert-primes.md#thm-43-3)<!--/ref-->
CM体の内在的複素共役$\tau_E$の特徴づけと、円分体における素数の分岐条件。

### CM型・原点微分と不活性素数での付値下界 | <!--ref:cm-theta-behrend#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-cm-theta-and-inert-divisibility.md#def-50-1)<!--/ref-->・<!--ref:cm-theta-behrend#thm-50-2|定理 {n}.2-->[定理 50.2](./ch50-cm-theta-and-inert-divisibility.md#thm-50-2)<!--/ref-->
補助組$P = (q_0, d)$、円分CM体$E$、CM型$\Phi$、および不活性素数に対する非干渉座標での付値下界。
:::

定理 51.1を手にした今、舞台を$\{0, \dots, o - 1\}$から円分CM体$E = K(e(1/q_1))$のCM型$\Phi = (\mathbb{Z}/q_1\mathbb{Z})^\times$へと移そう。ここで最初に答えねばならない疑問は、「$q_1$をどうやって$q_0$から組み上げれば、素因数集合を変えずに乗法群$(\mathbb{Z}/q_1\mathbb{Z})^\times$の中に$2$進巡回構造と$3$進巡回構造を同時に確保できるのか」という点である。

答えは、<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->で仕込んだ条件$18480 \mid q_0$にある。$18480 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$は最初から$2$と$3$を素因数に持っているため、$q_0$に$2$冪と$3$冪の積$D_s = 3\ell_0 2^s$を掛けてレベルを$q_1 = D_s q_0$へ上げても、新しい素因数が一つも増えない。その結果、$q_0$を割る素数（すなわち$K$で分解する素数）と$q_1$を割る素数が完全に一致し、$K$のすべての不活性素数$p$は自動的に$q_1$と互いに素になる。

### 円分CM体のレベル構造と繊維

まず、高さパラメータ$s \in \mathbb{N}$に応じて決まるレベル$q_1$、体$E$、および$\Phi$の繊維を定式化しよう。

<a id="def-51-1"></a>
> **定義 51.1（円分CM体$E$の尺度$\ell_0, D_s, q_1$と繊維$\Phi_\pm$）**
> 補助組$P = (q_0, d)$は$q_0 \in \mathbb{N}$、$18480 \mid q_0$、$d \equiv q_0/2 - 1 \pmod{q_0}$を満たす素数とし、虚$2$次体を$K := \mathbb{Q}(\sqrt{-d})$、$\iota_K\colon K \hookrightarrow \mathbb{C}$を$\iota_K(\sqrt{-d}) := i\sqrt{d}$と固定する。各整数$s \in \mathbb{N}$に対し、尺度$\ell_0, D_s, q_1 \in \mathbb{N}$を
>
> $$
> \ell_0 := 3^{\lfloor \log_3 s \rfloor + 4}, \qquad D_s := 3\ell_0 2^s, \qquad q_1 := D_s q_0
> $$
>
> と定め、円分CM体$E := K\bigl(e(1/q_1)\bigr)$をとる（ここで$\ell_0$の定義に用いる$\log_3 s := \frac{\log s}{\log 3}$は底$3$の対数である）。
>
> 1. 既約剰余類$\sigma \in \Phi := (\mathbb{Z}/q_1\mathbb{Z})^\times$に対し、$E$の複素埋め込み$\iota_\sigma\colon E \hookrightarrow \mathbb{C}$を$\iota_\sigma|_K = \iota_K$および$\iota_\sigma\bigl(e(1/q_1)\bigr) := e(\sigma/q_1)$で定め、$\Phi$を$E$のCM型と同一視する。
> 2. 法$q_0$への還元写像$\Phi \to (\mathbb{Z}/q_0\mathbb{Z})^\times$における$+1$と$-1$の繊維をそれぞれ
>
>    $$
>    \Phi_+ := \bigl\{\sigma \in \Phi : \sigma \equiv 1 \pmod{q_0}\bigr\}, \qquad \Phi_- := \bigl\{\sigma \in \Phi : \sigma \equiv -1 \pmod{q_0}\bigr\}
>    $$
>
>    と定義する。

$q_1$の定義で$3\ell_0 2^s$を掛けるとき、指数$\lfloor\log_3 s\rfloor + 4$が$\ell_0$を$s$の線形オーダーに押さえつつ$3^4 = 81$以上の十分大きな$3$冪を保証する。この尺度の評価と、体$E$・繊維$\Phi_\pm$の基本構造を次の命題で一括して証明しよう。

<a id="prop-51-1"></a>
> **命題 51.1（尺度評価・素因数一致・CM構造・繊維の個数）**
> 定義 51.1の記号と仮定のもとで、任意の$s \in \mathbb{N}$に対し次がすべて成り立つ。
>
> 1. **$\ell_0$の線形範囲**：$27 s < \ell_0 \le 81 s$が成り立つ（とくに$s \ge 1$より$\ell_0 \ge 81$）。
> 2. **素因数集合の一致と不活性素数の非整除性**：$q_1$を割り切る素数全体の集合は$q_0$を割り切る素数全体の集合に一致し、そのすべてが$K$で分解する。よって$\gcd(d, q_1) = 1$であり、さらに$K$で不活性または$d$に等しい任意の素数$p$（ただし$d$自身は分岐）は不活性側で$\gcd(p, q_1) = 1$を満たす。
> 3. **円分CM体$E$の次数とCM型$\Phi$**：$K \cap \mathbb{Q}\bigl(e(1/q_1)\bigr) = \mathbb{Q}$であり、$[E : \mathbb{Q}] = 2\varphi(q_1)$が成り立つ。$E$はCM体であり、各$\sigma \in \Phi$に対する埋め込み$\iota_\sigma$とその複素共役$\overline{\iota_\sigma} = \iota_\sigma \circ \tau_E$の全体が、$E$の複素埋め込み全体$2\varphi(q_1)$個を漏れなく重複なく尽くす。
> 4. **繊維の大きさと直交性**：$\Phi_+ \cap \Phi_- = \emptyset$であり、
>
>    $$
>    \#\Phi_+ = \#\Phi_- = D_s, \qquad \#\Phi = \varphi(q_1) = D_s\,\varphi(q_0)
>    $$
>
>    が成り立つ。

**証明.** **(1)** 床関数の定義から$\log_3 s - 1 < \lfloor \log_3 s \rfloor \le \log_3 s$である。$3$を底にとって指数をとれば$3^{\log_3 s} = s$より

$$
27 s = 3^{\log_3 s + 3} < 3^{\lfloor \log_3 s \rfloor + 4} = \ell_0 \le 3^{\log_3 s + 4} = 81 s
$$

を得る（$s = 1$では$\lfloor \log_3 1 \rfloor = 0$ゆえ$\ell_0 = 3^4 = 81$）。

**(2)** $18480 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \mid q_0$より$2 \mid q_0$かつ$3 \mid q_0$である。一方$D_s = 3\ell_0 2^s$は$2$と$3$の冪の積ゆえ、$q_1 = D_s q_0$の素因数はすべて$q_0$の素因数に含まれる。逆包含も$q_0 \mid q_1$より明らか。さらに<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref--> (2)より$q_0$を割り切るすべての素数は$K$で分解するから、$q_1$を割り切る素数もすべて$K$で分解する。$K$において分岐する唯一の素数$d$と、$K$で不活性な任意の素数$p$は分解素数になり得ないため、いずれも$q_1$を割り切らず$\gcd(p, q_1) = 1$である。

**(3)** 円分体$K_{q_1} := \mathbb{Q}\bigl(e(1/q_1)\bigr)$について、ミルンの講義録[`[Milne20]`](../references/bibliography.md#bib-milne20) Theorem 6.4 により$[K_{q_1} : \mathbb{Q}] = \varphi(q_1)$であり、<!--ref:cm-fields-inert-primes#thm-43-3|第{n}章 定理 {n}.3-->[第43章 定理 43.3](./ch43-cm-fields-and-inert-primes.md#thm-43-3)<!--/ref--> (2)から$K_{q_1}$で分岐する素数は$q_1$の素因数に限られる（$\gcd(d, q_1) = 1$より$d$は$K_{q_1}$で不分岐）。共通部分体$M := K \cap K_{q_1}$は$\mathbb{Q} \subseteq M \subseteq K$かつ$[K : \mathbb{Q}] = 2$ゆえ$M = \mathbb{Q}$または$M = K$のいずれかであるが、もし$M = K$なら$K$で分岐指数$2$をもつ素数$d$（<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref--> (1)）が$K_{q_1}$でも分岐せねばならず矛盾する（なお$K_{q_1}$の$d$上の素イデアルの分岐指数は$K$の上の積だから少なくとも$2$以上となる）。よって$K \cap K_{q_1} = \mathbb{Q}$である。

すると$K_{q_1}$の最小多項式$\Phi_{q_1}(T) \in \mathbb{Z}[T]$を$K[T]$で考えても既約である。実際、もし$K[T]$で非自明な因子$g(T) \mid \Phi_{q_1}(T)$があれば、複素根をすべて含む$K_{q_1}$の中に$g$の係数も入らねばならず（$g$は$e(1/q_1)$とその共役のみを根とするため係数は$K_{q_1}$に属する）、係数は$K \cap K_{q_1} = \mathbb{Q}$に落ちるから$\Phi_{q_1}$の$\mathbb{Q}$上既約性に反する。ゆえに$[E : K] = \deg\Phi_{q_1} = \varphi(q_1)$、すなわち$[E : \mathbb{Q}] = 2\varphi(q_1)$を得る。

各$\sigma \in (\mathbb{Z}/q_1\mathbb{Z})^\times$に対し$\Phi_{q_1}(e(\sigma/q_1)) = 0$であるから、$K$-埋め込み$\iota_\sigma\colon E \hookrightarrow \mathbb{C}$は$\iota_K$を保つ全$\varphi(q_1)$個の異なる埋め込みを与える。また$q_1 \ge 18480 \cdot 243 \cdot 2 \ge 3$より$E$は$\tau_E(\sqrt{-d}) = -\sqrt{-d},\ \tau_E(e(1/q_1)) = e(-1/q_1)$を内在的複素共役とするCM体（<!--ref:cm-fields-inert-primes#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref--> (2)）であり、$\overline{\iota_\sigma}$は$K$上で$\overline{\iota_K} \ne \iota_K$へ写るため、$\{\iota_\sigma : \sigma \in \Phi\}$と$\{\overline{\iota_\sigma} : \sigma \in \Phi\}$は交わらず合わせて$2\varphi(q_1) = [E : \mathbb{Q}]$個を尽くす。

**(4)** $q_0 \ge 18480 > 2$ゆえ$1 \not\equiv -1 \pmod{q_0}$であり、$\Phi_+ \cap \Phi_- = \emptyset$である。次に還元準同型$\pi\colon (\mathbb{Z}/q_1\mathbb{Z})^\times \to (\mathbb{Z}/q_0\mathbb{Z})^\times$は<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (2)より全射群準同型であり、すべての元$a_0 \bmod q_0 \in (\mathbb{Z}/q_0\mathbb{Z})^\times$の原像の個数は$\#\ker\pi = \frac{\varphi(q_1)}{\varphi(q_0)}$に等しい。実際、(2)より$q_1$と$q_0$は同じ素因数集合をもつため、任意の整数$a$について

$$
\gcd(a, q_1) = 1 \iff \gcd(a, q_0) = 1
$$

が成り立つ。ゆえに$a_0 \in \mathbb{Z}$が$\gcd(a_0, q_0) = 1$を満たせば、剰余類$a_0 + q_0\mathbb{Z}$を法$q_1$で割った$D_s$個の代表元$a_0 + k q_0$（$0 \le k < D_s$）はすべて$q_0$と互いに素、よって$q_1$とも互いに素になり$(\mathbb{Z}/q_1\mathbb{Z})^\times$に入る。したがって$\#\Phi_+ = \#\Phi_- = \#\ker\pi = D_s$であり、$\varphi(q_1) = D_s\,\varphi(q_0)$も同時に従う。$\blacksquare$

ここで前章の相手座標$-p^e\tau$が$\Phi$上でどのように生じるかも確認しておこう。$p$が$K$で不活性ならば$\sqrt{-d}$の像が剰余体上で共役$x \mapsto -\sqrt{-d}$へ移り、円分体側ではフロベニウスが$e(1/q_1) \mapsto e(p/q_1)$と働く（<!--ref:cm-fields-inert-primes#thm-43-2|第{n}章 定理 {n}.2-->[第43章 定理 43.2](./ch43-cm-fields-and-inert-primes.md#thm-43-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-3|定理 {n}.3-->[定理 43.3](./ch43-cm-fields-and-inert-primes.md#thm-43-3)<!--/ref-->）。一方$p^e$の奇数乗（$e \in \mathbb{N},\ 2 \nmid e$）に内在的複素共役$\tau_E$（$\sqrt{-d} \mapsto -\sqrt{-d},\ e(1/q_1) \mapsto e(-1/q_1)$）を合成すると、$K$上の共役が打ち消し合って$\iota_K$が保たれ、円分根だけが$e(1/q_1) \mapsto e(-p^e/q_1)$に変わるため、CM型$\Phi$上の誘導作用は$\tau \mapsto -p^e\tau \pmod{q_1}$となる。

### 疎な集合の定義と衝突回数の制御

それでは「長さ$\ell_0$の有限軌道区間に$T$の元が$3$時刻同時には入れない」という条件を、サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Parameters.IsSparse`に沿って厳密に定式化しよう。

<a id="def-51-2"></a>
> **定義 51.2（上限$L$までの疎集合）**
> 定義 51.1の記号のもとで、各素数$\ell \in \mathcal{P}$に対し$q_1$から$\ell$冪部分をすべて取り除いた正整数を
>
> $$
> q_1^{(\ell)} := \frac{q_1}{\ell^{\nu_\ell(q_1)}}
> $$
>
> と定める。部分集合$T \subseteq \Phi$と非負整数$L \in \mathbb{Z}_{\ge 0}$に対し、$T$が**上限$L$まで疎**（$L$-sparse）であるとは、次の$2$条件をともに満たすことをいう：
>
> 1. **繊維条件**：$T \subseteq \Phi_-$である（任意の$\sigma \in T$が$\sigma \equiv -1 \pmod{q_0}$を満たす）。
> 2. **軌道衝突排除**：$L$以下のすべての素数$\ell \le L$、$0 < i < j < \ell_0$を満たすすべての整数$i, j$、相異なるとは限らない任意の$3$元$\sigma, \tau, \rho \in T$、および独立に選んだ任意の複号$\varepsilon_1, \varepsilon_2 \in \{+1, -1\}$に対して、次の$2$つの合同式
>
>    $$
>    \tau\sigma^{-1} \equiv \varepsilon_1 \ell^i \pmod{q_1^{(\ell)}}, \qquad \rho\sigma^{-1} \equiv \varepsilon_2 \ell^j \pmod{q_1^{(\ell)}} \tag{51.3}
>    $$
>
>    が**同時には成り立たない**。

ここで$3$つの点に注意しよう。第$1$に、条件(2)は$\ell \le L$の**すべての**素数に課されるが、$q_1^{(\ell)}$で$\ell$冪部分を除いてあるため$\ell \mid q_1$（命題 51.1 (2)よりこのとき$\ell$は$K$で分解するが、逆に$K$で分解する素数がすべて$q_1$を割るわけではない）でも$\gcd(\ell, q_1^{(\ell)}) = 1$となり$\ell^i$は法$q_1^{(\ell)}$の単元になる。一方、私たちが実際に付値を取り出したい$K$の不活性素数$p$については、命題 51.1 (2)より$p \nmid q_1$すなわち$\nu_p(q_1) = 0$であるから、$q_1^{(p)} = q_1$となり元の法を一切削らずに済む<!--mn:mn-51-2-->。

::: margin mn-51-2 | 不活性素数と法の関係 | 元の法を一切削らずに済む
不活性素数$p$では$\nu_p(q_1) = 0$なので$q_1^{(p)} = q_1$となり、全レベル$q_1$の上で式(51.3)の排除がそのまま働きます。分解素数$\ell \mid q_1$に対して$\ell$冪部分を除いて定義しておくのは、後の定理B（次々章以降）で$q_1$の素因数をまたぐ操作と整合させるためです。
:::

第$2$に、$\sigma, \tau, \rho \in T$は相異を要求せず$\sigma = \tau$や$\sigma = \rho$も含み、かつ$\varepsilon_1, \varepsilon_2 \in \{+1, -1\}$が**互いに独立**である（$\varepsilon_1 = -1$かつ$\varepsilon_2 = +1$という混成符号も禁止される）。第$3$に、これは個々の対$(\tau, -p^e\tau)$の衝突を禁じる条件ではなく、1つの有限軌道区間$\{\pm p^k\sigma : 0 < k < \ell_0\}$に$T$の元が$2$時刻以上落ちることを禁じる（$\sigma$自身を含めれば$3$時刻同時には入れない）条件である。

この定義が、冒頭で立てた問い——「$p = 19$だけでなく$p = 23$のような素数に対しても、同じ$T$の上で主和の利得を守れるか」——にどう答えるのかを確かめよう。

<a id="lem-51-2"></a>
> **補題 51.2（不活性素数軌道における衝突回数の制御）**
> 定義 51.1および定義 51.2の記号のもとで、$T \subseteq \Phi_-$が上限$L$まで疎であるとする。さらに$p \le L$を$K$で不活性な素数とする（命題 51.1 (2)より$\gcd(p, q_1) = 1$である）。
>
> 1. もし$p \equiv 1 \pmod{q_0}$ならば、すべての$e \in \mathbb{N}$とすべての$\tau \in T$に対して$-p^e\tau \in \Phi_+$（よって$-p^e\tau \notin T$）が成り立ち、衝突は$1$つも起きない。
> 2. 任意の正整数$e$が衝突を起こし得る場合でも（たとえば奇数$e$で$p^e \equiv -1 \pmod{q_0}$となるとき）、各$\sigma \in T$に対して$1 \le i < \ell_0$かつ$-p^i\sigma \in T$となる整数$i$は高々$1$個に限られる。とくに、正奇数$1 \le e < \ell_0$にわたる衝突対の総数は
>
>    $$
>    \sum_{\substack{1 \le e < \ell_0 \\ 2 \nmid e}} \#\bigl\{\tau \in T : -p^e\tau \in T\bigr\} \le \#T
>    $$
>
>    を満たす。
> 3. 任意の正奇数$e$で$1 \le e < \ell_0/2$を満たすものを固定すると、集合$A_1 := \{\tau \in T : -p^e\tau \in T\}$は$\#A_1 \le \lfloor \#T / 2 \rfloor$を満たす。したがって少なくとも$\lceil \#T / 2 \rceil$個の座標$\tau \in T$において相手$-p^e\tau$は$T$の外にある。

**証明.** **(1)** $T \subseteq \Phi_-$より任意の$\tau \in T$は$\tau \equiv -1 \pmod{q_0}$を満たす。$p \equiv 1 \pmod{q_0}$のとき$-p^e\tau \equiv -(1)^e(-1) = +1 \pmod{q_0}$となるから、$-p^e\tau \in \Phi_+$である。命題 51.1 (4)より$\Phi_+ \cap \Phi_- = \emptyset$ゆえ$-p^e\tau \notin T$である。

**(2)** 命題 51.1 (2)より$p \nmid q_1$なので$q_1^{(p)} = q_1$である。ある$\sigma \in T$に対して、相異なる$1 \le i < j < \ell_0$が$-p^i\sigma \in T$かつ$-p^j\sigma \in T$を満たしたと仮定する。そこで$\tau := -p^i\sigma \in T$、$\rho := -p^j\sigma \in T$とおくと、$p \le L$、$0 < i < j < \ell_0$に対して

$$
\tau\sigma^{-1} \equiv -p^i \pmod{q_1}, \qquad \rho\sigma^{-1} \equiv -p^j \pmod{q_1}
$$

が（$\varepsilon_1 = \varepsilon_2 = -1$として）同時に成り立ち、定義 51.2 (2)に反する。したがって各$\sigma \in T$ごとに$-p^i\sigma \in T$となる$1 \le i < \ell_0$は高々$1$個しかない。和の順序を入れ替えて$e$を正奇数に限れば、

$$
\sum_{\substack{1 \le e < \ell_0 \\ 2 \nmid e}} \#\bigl\{\tau \in T : -p^e\tau \in T\bigr\} = \sum_{\tau \in T} \#\bigl\{1 \le e < \ell_0 : 2 \nmid e,\ -p^e\tau \in T\bigr\} \le \sum_{\tau \in T} 1 = \#T
$$

を得る。

**(3)** $1 \le e < \ell_0/2$とし、$A_1 := \{\tau \in T : -p^e\tau \in T\}$、およびその像$A_2 := \{-p^e\tau : \tau \in A_1\} \subseteq T$を考える。$\gcd(p, q_1) = 1$より写像$\tau \mapsto -p^e\tau$は$\Phi$上の全単射であるから$\#A_2 = \#A_1$である。もし共通部分$A_1 \cap A_2$に元$\sigma$が属するとすれば、定義よりある$\tau_0 \in A_1 \subseteq T$が存在して$\sigma = -p^e\tau_0$と書け、かつ$\sigma \in A_1$より$\rho := -p^e\sigma = p^{2e}\tau_0 \in T$となる。ここで$i := e$、$j := 2e$とおくと$0 < i < j < \ell_0$であり、

$$
\sigma\tau_0^{-1} \equiv -p^i \pmod{q_1}, \qquad \rho\tau_0^{-1} \equiv +p^j \pmod{q_1}
$$

が$\varepsilon_1 = -1,\ \varepsilon_2 = +1$として同時に成立し、定義 51.2 (2)が課す軌道衝突排除の条件に反する<!--mn:mn-51-3-->。ゆえに$A_1 \cap A_2 = \emptyset$であり、$2\#A_1 = \#A_1 + \#A_2 \le \#T$すなわち$\#A_1 \le \lfloor \#T / 2 \rfloor$、そして$T \setminus A_1$の要素数は$\#T - \#A_1 \ge \lceil \#T / 2 \rceil$となる。$\blacksquare$

::: margin mn-51-3 | 符号独立性の役割 | 軌道衝突排除の条件に反する
補題 51.2 (3)の証明では$\sigma\tau_0^{-1} \equiv -p^e$と$\rho\tau_0^{-1} \equiv +p^{2e}$のように符号が逆転します。定義 51.2で$\varepsilon_1, \varepsilon_2 \in \{\pm 1\}$を独立に許しておいたおかげで、$-p^e$の$2$回適用による$+p^{2e}$への衝突も排除できます。
:::

これで、なぜ「繊維条件$T \subseteq \Phi_-$」と「疎条件」を組み合わせたのかが明確になった。こうして、$p = 23$のように法$3$で$-1$に合同な不活性素数を含め、正奇数$e$で$p^e \equiv -1 \pmod{q_0}$となって相手$-p^e\tau$が同じ繊維$\Phi_-$内に戻る場合であっても、補題 51.2により、$2e < \ell_0$を満たす各正奇数$e$で衝突する座標数は$\#T$の半数以下（したがって少なくとも$\lceil \#T/2 \rceil$個の座標が守られる）となり、正奇数$e < \ell_0$にわたる衝突総数も$\#T$以下に抑えられるのである。

---

<a id="sec-51-3"></a>
## §51.3 疎な無限素点集合の明示構成

::: prereq
### 算術の基本定理と$p$-進付値$\nu_p(n)$ | <!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
整数の素因数分解の一意性と$p$-進付値$\nu_p$の加法性$\nu_p(mn) = \nu_p(m) + \nu_p(n)$。

### 有限アーベル群の乗法位数 | <!--ref:dirichlet-characters#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref-->
単元群における元$g$の乗法位数$d = \operatorname{ord}(g)$の定義と、$g^m = 1 \iff d \mid m$。

### 重み付き線形関係を避ける球面構成 | <!--ref:behrend-iwasawa-tower#thm-51-1|定理 {n}.1-->[定理 51.1](#thm-51-1)<!--/ref-->
$(RH)^n \le o$のもとで大きさ$\ge H^n/(n H^2)$の集合$S \subseteq \{0, \dots, o - 1\}$を構成する定理。

### 円分レベル$q_1$と疎性条件 | <!--ref:behrend-iwasawa-tower#prop-51-1|命題 {n}.1-->[命題 51.1](#prop-51-1)<!--/ref-->・<!--ref:behrend-iwasawa-tower#def-51-2|定義 {n}.2-->[定義 51.2](#def-51-2)<!--/ref-->
$q_1 = 3\ell_0 2^s q_0$の構造、繊維$\Phi_-$、および法$q_1^{(\ell)}$での疎性条件。
:::

次に、定義 51.2の条件を満たす大きな集合$T \subseteq \Phi_-$を**具体的に構成**しよう。定理 51.1は加法的な合同式$(\alpha + \alpha')e_2 \equiv \alpha e_1 + \alpha' e_3 \pmod{o}$を避ける指数集合$S$を与えてくれる。これを乗法群$(\mathbb{Z}/q_1\mathbb{Z})^\times$の部分集合$T$へ移すには、ある生成元$g \in (\mathbb{Z}/q_1\mathbb{Z})^\times$を選び、

$$
T := \bigl\{-g^e \bmod q_1 : e \in S\bigr\}
$$

と指数の肩に乗せればよい。

しかし、この$g$の選び方には$3$つの役割を同時に背負わせる必要がある。第$1$に、$T \subseteq \Phi_-$を保証するため$g \equiv 1 \pmod{q_0}$であること。第$2$に、$\ell = 2$のとき法$q_1^{(2)}$には$3\ell_0$が残るから、$2^i$が$g$のべきと噛み合わないよう$g \equiv 1 \pmod{3\ell_0}$であること。第$3$に、奇素数$\ell \ge 3$のとき法$q_1^{(\ell)}$には$2^s \cdot 2^{\nu_2(q_0)}$が残るから、そこで$g$がちょうど位数$2^s$を持つこと。この$3$条件を同時に満たす最小の整数が

$$
g := 1 + 3\ell_0 q_0
$$

である。

### $2$進および$3$進の冪乗付値公式

生成元$g = 1 + 3\ell_0 q_0$の乗法位数と、素数$\ell = 2$および奇素数$\ell \ge 3$に対する疎性排除で使う付値の精密公式を、二項展開を一切ぼかさずに証明しよう。

<a id="lem-51-3"></a>
> **補題 51.3（$2$進および$3$進の冪乗付値公式と乗法位数）**
>
> 1. **$\nu_2(y - 1) \ge 2$のときの$2$-進付値（LTE の $p = 2$ 版）**
>    整数$y > 1$が$\nu_2(y - 1) \ge 2$（すなわち$y \equiv 1 \pmod 4$）を満たすとき、すべての自然数$m \in \mathbb{N}$に対して
>
>    $$
>    \nu_2(y^m - 1) = \nu_2(y - 1) + \nu_2(m)
>    $$
>
>    が成り立つ。とくに定義 51.1の$q_0$（$v := \nu_2(q_0) \ge 4$）と$g := 1 + 3\ell_0 q_0$に対して、$\nu_2(g - 1) = v$、$g \bmod 2^{s+v}$の乗法位数はちょうど$2^s$であり、任意の整数$e, e' \in \mathbb{Z}_{\ge 0}$に対し
>
>    $$
>    g^e \equiv g^{e'} \pmod{2^{s+v}} \iff e \equiv e' \pmod{2^s}.
>    $$
>
> 2. **奇素数$\ell \ge 3$での$\nu_2(\ell^{2i} - 1)$の分解**
>    任意の奇数$\ell \ge 3$と任意の自然数$i \in \mathbb{N}$に対して、
>
>    $$
>    \nu_2(\ell^{2i} - 1) = \nu_2(\ell - 1) + \nu_2(\ell + 1) + \nu_2(i)
>    $$
>
>    が成り立ち、さらに$2^{\nu_2(\ell^{2i} - 1)} \le 2i(\ell + 1)$を満たす。
>
> 3. **$\nu_3(4^m - 1)$と法$3\ell_0$での$4$の位数**
>    すべての自然数$m \in \mathbb{N}$に対して$\nu_3(4^m - 1) = 1 + \nu_3(m)$が成り立つ。したがって$\ell_0 = 3^a$（$a := \lfloor\log_3 s\rfloor + 4 \ge 4$）に対し、$4 \bmod 3\ell_0$の乗法位数はちょうど$\ell_0$である（$4^i \equiv 1 \pmod{3\ell_0} \iff \ell_0 \mid i$）。

**証明.** **(1)** まず$z > 1$が$\nu_2(z - 1) = h \ge 2$を満たすとき、$z = 1 + 2^h u$（$u \in \mathbb{N}$は奇数）と書ける。$2$乗すれば

$$
z^2 - 1 = (z - 1)(z + 1) = 2^h u \cdot 2(1 + 2^{h-1}u) = 2^{h+1} u(1 + 2^{h-1}u)
$$

となる。$h \ge 2$より$2^{h-1}u$は偶数ゆえ$u(1 + 2^{h-1}u)$は奇数であり、$\nu_2(z^2 - 1) = \nu_2(z - 1) + 1$を得る。このように二乗のたびに二進付値がひとつ増える<!--mn:mn-51-4-->。また任意の奇数$c \in \mathbb{N}$に対しては、

$$
z^c - 1 = (z - 1)\sum_{r=0}^{c-1} z^r
$$

において$z \equiv 1 \pmod 2$より$\sum_{r=0}^{c-1} z^r \equiv c \equiv 1 \pmod 2$（奇数）であるから、$\nu_2(z^c - 1) = \nu_2(z - 1)$となる。

::: margin mn-51-4 | $h \ge 2$が必要な理由 | 二乗のたびに二進付値がひとつ増える
$y = 3$（$\nu_2(3 - 1) = 1$）のとき、$3 + 1 = 4 = 2^2$となるため$3^2 - 1 = 8$は付値が$2$も跳ね上がります。$\nu_2(y - 1) \ge 2$なら$y + 1 \equiv 2 \pmod 4$に固定されるため、二乗のたびに$2$-進付値が正確に$1$だけ増えます。
:::

そこで任意の$m \in \mathbb{N}$を$m = 2^t c$（$t = \nu_2(m) \in \mathbb{Z}_{\ge 0}$、$c \in \mathbb{N}$は奇数）と書けば、上の$2$つの性質より

$$
\nu_2(y^m - 1) = \nu_2\bigl((y^{2^t})^c - 1\bigr) = \nu_2(y^{2^t} - 1) = \nu_2(y - 1) + t = \nu_2(y - 1) + \nu_2(m)
$$

を得る（$t$に関する帰納法で$\nu_2(y^{2^t} - 1) = \nu_2(y - 1) + t$）。

$g = 1 + 3\ell_0 q_0$では$3\ell_0$が奇数で$18480 \mid q_0$ゆえ$v = \nu_2(q_0) \ge 4$であり、$\nu_2(g - 1) = \nu_2(3\ell_0 q_0) = v \ge 4 \ge 2$となる。よって任意の$m \in \mathbb{N}$に対し$\nu_2(g^m - 1) = v + \nu_2(m)$、すなわち

$$
g^m \equiv 1 \pmod{2^{s+v}} \iff v + \nu_2(m) \ge s + v \iff 2^s \mid m
$$

が成り立つ。最小の正整数が$m = 2^s$であるから$\operatorname{ord}_{(\mathbb{Z}/2^{s+v}\mathbb{Z})^\times}(g) = 2^s$であり、<!--ref:dirichlet-characters#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref--> (1)（および$g^{e} - g^{e'} = g^{e'}(g^{e - e'} - 1)$と$\gcd(g, 2) = 1$）より$g^e \equiv g^{e'} \pmod{2^{s+v}} \iff e \equiv e' \pmod{2^s}$が従う。

**(2)** 奇数$\ell \ge 3$に対して$\ell - 1$と$\ell + 1$は連続する$2$つの正の偶数であり、差が$2$ゆえ一方は$2 \pmod 4$（付値$1$）、他方は$0 \pmod 4$（付値$\ge 2$）である。したがって$y := \ell^2 > 1$は

$$
\nu_2(\ell^2 - 1) = \nu_2(\ell - 1) + \nu_2(\ell + 1) \ge 1 + 2 = 3 \ge 2
$$

を満たす。これに(1)を$m = i$として適用すれば、

$$
\nu_2(\ell^{2i} - 1) = \nu_2((\ell^2)^i - 1) = \nu_2(\ell^2 - 1) + \nu_2(i) = \nu_2(\ell - 1) + \nu_2(\ell + 1) + \nu_2(i)
$$

を得る。さらに連続偶数$\ell - 1, \ell + 1$の片方の$2$-進付値は$1$（$2$-部分が$2^1 = 2$）であり、他方の$2$-部分は最大でも$\ell + 1$以下、また$2^{\nu_2(i)} \le i$であるから、

$$
2^{\nu_2(\ell^{2i} - 1)} = 2^{\nu_2(\ell - 1)} \cdot 2^{\nu_2(\ell + 1)} \cdot 2^{\nu_2(i)} \le 2(\ell + 1)i = 2i(\ell + 1)
$$

が成り立つ。

**(3)** まず$\nu_3(z - 1) = h \ge 1$を満たす整数$z > 1$（$z = 1 + 3^h u$、$3 \nmid u$）を$3$乗すると、

$$
z^3 - 1 = (1 + 3^h u)^3 - 1 = 3^{h+1} u\bigl(1 + 3^h u + 3^{2h - 1}u^2\bigr)
$$

となる。$h \ge 1$より$2h - 1 \ge 1$であり$1 + 3^h u + 3^{2h-1}u^2 \equiv 1 \pmod 3$、かつ$3 \nmid u$ゆえ$\nu_3(z^3 - 1) = \nu_3(z - 1) + 1$である（$3$乗のたびに付値がちょうど$1$増える）。また$3 \nmid c$なる自然数$c \in \mathbb{N}$に対しては、$z^c - 1 = (z - 1)\sum_{r=0}^{c-1} z^r$において$\sum_{r=0}^{c-1} z^r \equiv c \not\equiv 0 \pmod 3$ゆえ$\nu_3(z^c - 1) = \nu_3(z - 1)$となる。

任意の$m \in \mathbb{N}$を$m = 3^t c$（$t = \nu_3(m) \in \mathbb{Z}_{\ge 0},\ 3 \nmid c$）と書き、$\nu_3(4 - 1) = \nu_3(3) = 1 \ge 1$に適用すると、

$$
\nu_3(4^m - 1) = \nu_3\bigl((4^{3^t})^c - 1\bigr) = \nu_3(4^{3^t} - 1) = 1 + t = 1 + \nu_3(m)
$$

を得る。ここで$3\ell_0 = 3^{a+1}$であるから、$4^m \equiv 1 \pmod{3\ell_0} \iff 1 + \nu_3(m) \ge a + 1 \iff \ell_0 \mid m$となり、乗法位数は$\ell_0$である。$\blacksquare$

### 疎集合の明示構成定理と有限パラメータでの検算

次の定理はサーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Parameters.exists_large_isSparse`に該当する結果を完全証明するものである。$\ell = 2$の場合は法$3\ell_0$での指数$\ell_0$が効き、奇素数$\ell \ge 3$の場合は$2j$乗と$2i$乗の引き算で符号$\varepsilon_1, \varepsilon_2$と素数$\ell$を同時に消去して指数上の重み付き合同式へ落とす。さらに全元等しい場合$e_1 = e_2 = e_3$も、補題 51.3 (2)の上界$2i(\ell + 1)$と$2\ell_0(L + 1) < 2^s$が噛み合って排除される。

<a id="thm-51-2"></a>
> **定理 51.2（疎な無限素点集合の明示構成）**
> 定義 51.1の補助組$P = (q_0, d)$（$v := \nu_2(q_0) \ge 4$）のもとで、$H, n, s \in \mathbb{N}$および$L \in \mathbb{Z}_{\ge 0}$が$2$つの条件
>
> $$
> (2\ell_0 H)^n \le 2^s \qquad \text{かつ} \qquad 2\ell_0(L + 1) < 2^s \tag{51.4}
> $$
>
> を満たすとする。$R := 2\ell_0 \ge 2$、$o := 2^s$として定理 51.1が与える集合$S \subseteq \{0, 1, \dots, 2^s - 1\}$をとり、生成元$g := 1 + 3\ell_0 q_0$を用いて
>
> $$
> T := \bigl\{-g^e \bmod q_1 : e \in S\bigr\} \subseteq \Phi
> $$
>
> と定める。このとき$T$は上限$L$まで疎であり、かつ要素数の下界
>
> $$
> \#T = \#S \ge \frac{H^n}{n H^2}
> $$
>
> を満たす。

**証明.** **(1) 繊維条件$T \subseteq \Phi_-$と単射性による個数評価.**
$g = 1 + 3\ell_0 q_0 \equiv 1 \pmod{q_0}$より$\gcd(g, q_0) = 1$である。命題 51.1 (2)より$q_1$と$q_0$は同じ素因数集合をもつため$\gcd(g, q_1) = 1$、したがって任意の$e \in S$で$-g^e \bmod q_1 \in \Phi = (\mathbb{Z}/q_1\mathbb{Z})^\times$かつ$-g^e \equiv -1 \pmod{q_0}$すなわち$T \subseteq \Phi_-$である。

また$q_1 = 3\ell_0 2^s q_0$において$\nu_2(q_1) = s + v$ゆえ$2^{s+v} \mid q_1$である。よって$e, e' \in S \subseteq \{0, 1, \dots, 2^s - 1\}$が$-g^e \equiv -g^{e'} \pmod{q_1}$を満たせば$g^e \equiv g^{e'} \pmod{2^{s+v}}$となり、補題 51.3 (1)より$e \equiv e' \pmod{2^s}$、さらに$0 \le e, e' < 2^s$より$e = e'$となる。したがって$e \mapsto -g^e \bmod q_1$は単射であり、定理 51.1 (1)から$\#T = \#S \ge H^n/(n H^2)$を得る。

**(2) 軌道衝突の排除.**
背理法により、ある素数$\ell \le L$、整数$0 < i < j < \ell_0$、元$\sigma, \tau, \rho \in T$、および複号$\varepsilon_1, \varepsilon_2 \in \{+1, -1\}$に対して式(51.3)が同時に成り立つと仮定する。$\sigma = -g^{e_1} \bmod q_1$、$\tau = -g^{e_2} \bmod q_1$、$\rho = -g^{e_3} \bmod q_1$（$e_1, e_2, e_3 \in S$）と表すと、$\tau\sigma^{-1} \equiv g^{e_2 - e_1} \pmod{q_1}$および$\rho\sigma^{-1} \equiv g^{e_3 - e_1} \pmod{q_1}$（負のべきは$(\mathbb{Z}/q_1\mathbb{Z})^\times$の逆元を表す）であるから、法$q_1^{(\ell)} \mid q_1$で

$$
g^{e_2 - e_1} \equiv \varepsilon_1 \ell^i \pmod{q_1^{(\ell)}}, \qquad g^{e_3 - e_1} \equiv \varepsilon_2 \ell^j \pmod{q_1^{(\ell)}}
$$

が成り立つ。素数$\ell$の偶奇で場合分けしよう。

- **場合1：$\ell = 2$のとき.**
  $q_1 = 3\ell_0 2^{s+v} (q_0 / 2^v)$において$\nu_2(3\ell_0) = 0$ゆえ、$2$冪を除いた$q_1^{(2)}$は$3\ell_0$で割り切れる（$3\ell_0 \mid q_1^{(2)}$）。ここで$g = 1 + 3\ell_0 q_0 \equiv 1 \pmod{3\ell_0}$であるから、第$1$の合同式を法$3\ell_0$へ落とすと$1 \equiv \varepsilon_1 2^i \pmod{3\ell_0}$となる。両辺を$2$乗すれば$\varepsilon_1^2 = 1$より

  $$
  4^i \equiv 1 \pmod{3\ell_0}
  $$

  が従う。補題 51.3 (3)より$4 \bmod 3\ell_0$の位数は$\ell_0$であるから$\ell_0 \mid i$となるが、これは$0 < i < \ell_0$に矛盾する。

- **場合2：奇素数$\ell \ge 3$のとき.**
  $\ell$は奇数ゆえ$\nu_\ell(2^{s+v}) = 0$であり、$2^{s+v} \mid q_1^{(\ell)}$が成り立つ。よって上の$2$つの合同式を法$2^{s+v}$へ落とし、両辺に$g^{e_1}$を掛けて整理すると

  $$
  g^{e_2} \equiv \varepsilon_1 \ell^i g^{e_1} \pmod{2^{s+v}}, \qquad g^{e_3} \equiv \varepsilon_2 \ell^j g^{e_1} \pmod{2^{s+v}}
  $$

  を得る。ここで第$1$式を$2j$乗し、第$2$式を$2i$乗する（$\varepsilon_1^{2j} = \varepsilon_2^{2i} = 1$となり符号が消える）と、

  $$
  g^{2j e_2} \equiv \ell^{2ij} g^{2j e_1} \pmod{2^{s+v}}, \qquad g^{2i e_3} \equiv \ell^{2ij} g^{2i e_1} \pmod{2^{s+v}}
  $$

  となる。第$1$式の右辺にある$\ell^{2ij}$を第$2$式から$g^{2i(e_3 - e_1)}$（すなわち$\ell^{2ij} g^{2i e_1} \equiv g^{2i e_3}$）と結び付けるため、第$1$式に$g^{2i e_1}$を、第$2$式に$g^{2j e_1}$を掛けるより直接、第$1$式から

  $$
  g^{2j e_2 + 2i e_1} \equiv \ell^{2ij} g^{2(i + j)e_1} \equiv g^{2j e_1 + 2i e_3} \pmod{2^{s+v}}
  $$

  を得る。両辺から$(\mathbb{Z}/2^{s+v}\mathbb{Z})^\times$の元$g^{2i e_1}$を約し、$2j e_1 - 2i e_1 = 2(j - i)e_1$と整理すれば、

  $$
  g^{2j e_2} \equiv g^{2(j - i)e_1 + 2i e_3} \pmod{2^{s+v}}
  $$

  となる。補題 51.3 (1)より、指数の法$2^s$について

  $$
  2j\,e_2 \equiv 2(j - i)e_1 + 2i\,e_3 \pmod{2^s}
  $$

  が成り立つ。こうして指数の重み付き合同式に帰着できる<!--mn:mn-51-5-->。ここで係数$\alpha := 2(j - i)$、$\alpha' := 2i$とおくと、仮定$0 < i < j < \ell_0$から$\alpha, \alpha' \in \mathbb{N}$かつ$\alpha + \alpha' = 2j < 2\ell_0 = R$が成り立つ。したがって定理 51.1 (2)（$R = 2\ell_0,\ o = 2^s$）が適用できて、

  $$
  e_1 = e_2 = e_3
  $$

  が導かれる。

  ::: margin mn-51-5 | 符号と素数冪の消去 | 指数の重み付き合同式に帰着できる
  $2j$乗と$2i$乗の組を選ぶことで、複号$\varepsilon_1, \varepsilon_2$を偶数乗で$+1$へ消去すると同時に、$\ell^{2ij}$のべきを一致させて消去しています。この操作で$e_1, e_2, e_3$の指数関係が定理 51.1の形に落ちます。
  :::

  しかしまだ終わりではない。$e_1 = e_2 = e_3$と分かった上で、その値を第$1$の合同式$\pmod{2^{s+v}}$へ戻すと、$g^{e_2 - e_1} = 1$より

  $$
  \varepsilon_1 \ell^i \equiv 1 \pmod{2^{s+v}}
  $$

  が得られる。両辺を$2$乗すれば$\varepsilon_1^2 = 1$、かつ$v \ge 4 \ge 1$より$2^{s+1} \mid 2^{s+v}$であるから、

  $$
  \ell^{2i} \equiv 1 \pmod{2^{s+1}}
  $$

  すなわち$\nu_2(\ell^{2i} - 1) \ge s + 1$となる。ところが補題 51.3 (2)と仮定$i < \ell_0$、$\ell \le L$、および条件(51.4)の後半$2\ell_0(L + 1) < 2^s$を組み合わせると、

  $$
  2^s < 2^{s+1} \le 2^{\nu_2(\ell^{2i} - 1)} \le 2i(\ell + 1) < 2\ell_0(L + 1) < 2^s
  $$

  という鎖（$2^s < 2^s$）が生じて矛盾する。

以上によりすべての素数$\ell \le L$で式(51.3)の同時成立は排除され、$T$は上限$L$まで疎である。$\blacksquare$

### 有限パラメータでの検算と「十分大」との境界

次節で定義する実際の尺度式（$m$は$\sqrt{x}$以上最小の$2$冪、$r$は$x^5$以上最小の$3$冪、$2^s = m^{22}$、$k = r + 1 - m$、$t = 5r$、$L = kt$）に小さな数値$x = 5$を入れて、定理 51.2の条件(51.4)がどう働くかを自分の手で検算してみよう。

$x = 5$のとき、$\sqrt{5} \approx 2.236$以上最小の$2$冪は$m = 4 = 2^2$であり、$5^5 = 3125$以上最小の$3$冪は$3^7 = 2187 < 3125 < 6561 = 3^8$より$r = 6561$である。すると

$$
\begin{aligned}
2^s &= m^{22} = 2^{44} = 17592186044416, \\
s &= 44, \\
\ell_0 &= 3^{\lfloor \log_3 44 \rfloor + 4} = 3^{3 + 4} = 3^7 = 2187, \\
k &= r + 1 - m = 6561 + 1 - 4 = 6558, \\
t &= 5r = 5 \cdot 6561 = 32805, \\
L &= kt = 6558 \cdot 32805 = 215135190
\end{aligned}
$$

となる。まず条件(51.4)の後半を確かめると、

$$
2\ell_0(L + 1) = 4374 \cdot 215135191 = 941001325434 < 2^{44} = 17592186044416
$$

とすでに約$18.6$倍の余裕をもって成り立つ。さらに$n = 3$、$H = 5$をとれば$2\ell_0 H = 21870$であり、

$$
(2\ell_0 H)^3 = 21870^3 = 10460353203000 < 2^{44}
$$

となるから、条件(51.4)の前半も満たされて定理 51.2により上限$L = 215135190$まで疎な集合$T \subseteq \Phi_-$（大きさ$\#T \ge \lceil 5^3 / (3 \cdot 5^2) \rceil = 2$、具体的には選択する球面に応じ構成できる）が確かに作れる。

しかし同時に、ここで重大な境界線を確認しておかなければならない。次節の許容データ（定義 51.3）では、単に$\#T \ge 1$であるだけでなく「$\#T \log b \ge D_s = 3 \cdot 2187 \cdot 2^{44}$」という巨大な個数条件が課される（この$D_s$は$T$が属する繊維$\Phi_-$全体の個数であり、$\#T \ge D_s / \log b$という高い密度を要求する）。上の$n = 3, H = 5$は$T$の存在条件(51.4)を数値的に検証しただけであり、$x = 5$が次節の「十分大きな自然数$x$」を満たすわけではない。

---

<a id="sec-51-4"></a>
## §51.4 許容データの尺度と存在

::: prereq
### 漸近記号と暗黙定数の依存関係 | <!--ref:arithmetic-abel#def-1-4|第{n}章 定義 {n}.4-->[第1章 定義 1.4](./ch01-arithmetic-and-abel-summation.md#def-1-4)<!--/ref-->
記号$\ll, \asymp, o(\cdot)$の定義、および暗黙定数がどのパラメータに依存するかを添字で明示する規約。

### 二次ひねり残差の片側帰着と固定順序 | <!--ref:dirichlet-grh#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->
$P = (q_0, d)$を先に固定し、その$d$に対して十分大きい全$x \ge X_d$で片側上界を示す論理順序。

### 体判別式・ノルムと二平方和公式 | <!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->・<!--ref:dedekind-hecke#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dedekind-zeta-and-hecke-l-functions.md#thm-44-2)<!--/ref-->
$2$次体の整数環$\mathcal{O}_K$・体判別式$d_K$、および$\mathbb{Z}[i]$における$p \equiv 1 \pmod 4$の二平方和分解。

### 円分CM体と疎な無限素点集合の構成 | <!--ref:behrend-iwasawa-tower#prop-51-1|命題 {n}.1-->[命題 51.1](#prop-51-1)<!--/ref-->・<!--ref:behrend-iwasawa-tower#thm-51-2|定理 {n}.2-->[定理 51.2](#thm-51-2)<!--/ref-->
$q_1 = D_s q_0$のCM構造・繊維の大きさ$\#\Phi_\pm = D_s$、および条件(51.4)による疎集合$T$の構成。
:::

ここまでで、疎な座標集合$T \subseteq \Phi_-$を作る幾何学と数論は完成した。いよいよこの節では、<!--ch:seesaw-theta-chains..main-inequality-->[第52章](../outline.md#ch-seesaw-theta-chains)〜[第57章](../outline.md#ch-main-inequality)<!--/ch-->のテータリフト鎖とグラム行列式評価を駆動するために必要なパラメータ全体を一つの組に束ね、「なぜその尺度と窓を選んだのか」と「何が初等的に証明でき、どこに算術級数の素数定理（外部定理）を使うのか」を明確に切り分ける。

### 許容データの定義と各パラメータの役割

次の定義は、サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)のモジュール`New.Data`および述語`Parameters.IsAdmissibleData`に対応する（ルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26)の短縮版解説 v1.5.15 も併照されたい）。<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->までの補助組$P = (q_0, d)$と精度パラメータ$\varepsilon \in (0, 1/100)$を固定したもとで、動く主変数$x$に応じて次のデータ一式を組む。

<a id="def-51-3"></a>
> **定義 51.3（許容データ）**
> 補助組$P = (q_0, d)$（$18480 \mid q_0$、素数$d \equiv q_0/2 - 1 \pmod{q_0}$、$K = \mathbb{Q}(\sqrt{-d})$）と実数$\varepsilon \in (0, \frac{1}{100})$を固定し、自然数$x \ge 2$をとる。
>
> 1. **基本尺度**：
>
>    $$
>    W := x^{\varepsilon/6}, \qquad x_1 := \lfloor \exp W \rfloor
>    $$
>
>    とおき、$m$を$\sqrt{x}$以上の最小の$2$冪（$m = 2^{\lceil \frac{1}{2}\log_2 x \rceil}$）、$r$を$x^5$以上の最小の$3$冪（$r = 3^{\lceil 5\log_3 x \rceil}$）と定める。これらを用いて、$s \in \mathbb{N}$および関連尺度を
>
>    $$
>    2^s := m^{22}, \qquad k := r + 1 - m, \qquad t := 5r, \qquad L := kt
>    $$
>
>    と定め（$m$が$2$冪ゆえ$s = 22\lceil \frac{1}{2}\log_2 x \rceil \in \mathbb{N}$であり、よって$\ell_0, D_s, q_1, E, \Phi, \Phi_-$は定義 51.1により確定する）、さらに
>
>    $$
>    q_2 := (q_0 d)^{s + 6}
>    $$
>
>    とおく。
> 2. **重み尺度$b, a$と重み分布$\kappa$**：
>    $b \in \mathbb{N}$を$\exp(x^\varepsilon)$を厳密に超える最小の$q_1 x_1$の正の倍数と定め、$a := xb$とおく。$\log b$が窓
>
>    $$
>    \log b \in \bigl[x^\varepsilon,\ x^\varepsilon + 1\bigr] \tag{51.5}
>    $$
>
>    に入ることを要請する。また$T \subseteq \Phi_-$は上限$L = kt$まで疎であり、かつ要素数の下界
>
>    $$
>    \#T \log b \ge D_s \tag{51.6}
>    $$
>
>    を満たすものとする。これに対し各$\tau \in \Phi$上の重み$\kappa_\tau \in \mathbb{N}$を
>
>    $$
>    \kappa_\tau := \begin{cases} b & (\tau \in T), \\ a / x_1 & (\tau \in \Phi \setminus T) \end{cases}
>    $$
>
>    （$q_1 x_1 \mid b$より$a / x_1 = x(b / x_1) \in \mathbb{N}$である）と定め、全$\Phi$にわたる幾何平均を$\bar{\kappa} := \left(\prod_{\tau \in \Phi} \kappa_\tau\right)^{1/\varphi(q_1)}$とおく。
> 3. **分解素数対$p_0, p_1$と数$M$**：
>    相異なる素数$p_0, p_1 \in [b^{10}, b^{11}]$であって$p_0 \equiv p_1 \equiv 1 \pmod{q_2^2}$を満たすものが存在し、さらに$M := p_0 p_1$が$K$の代数的整数$\alpha \in \mathcal{O}_K$とその共役$\overline{\alpha} = \tau_E(\alpha)$を用いて$M = \alpha\overline{\alpha}$と書ける。
> 4. **素数$N$の窓と相対ノルム表示**：
>    体$E$の拡大次数を$n_E := [E : \mathbb{Q}] = 2\varphi(q_1)$、体判別式を$d_E$とし、<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->の記号に従い$E$の根判別式を$\mathrm{rd}_E := \lvert d_E \rvert^{1/n_E}$とおく（$16 \mid q_1$より$E$は$d_E > 0$の総虚CM体ゆえ$\mathrm{rd}_E = d_E^{1/n_E}$である；詳細は<!--ex:behrend-iwasawa-tower#exr-51-4|問題 {n}.4-->[問題 51.4](../exercises/ex51.md#exr-51-4)<!--/ex-->参照）。下端$\log N_-$を
>
>    $$
>    \log N_- := m\log\bar{\kappa} + (m - 1)\log\!\left(\frac{M\,\mathrm{rd}_E}{2\pi}\right) - \frac{15}{2}\log b \tag{51.7}
>    $$
>
>    と定める。このとき素数$N \in \mathcal{P}$が存在して、$N \equiv 1 \pmod{q_2^2}$、窓条件
>
>    $$
>    \log N \in \bigl[\log N_-,\ \log N_- + \sqrt{\log b}\bigr]
>    $$
>
>    を満たし、かつ$E$の代数的整数$\beta \in \mathcal{O}_E$とその内在的複素共役$\overline{\beta} := \tau_E(\beta)$によって
>
>    $$
>    N = \beta\overline{\beta}
>    $$
>
>    と表される（注：$N = \beta\overline{\beta} \in \mathbb{Q}$は$E/E^+$の相対ノルムであり、有理数体への絶対ノルム$\mathrm{N}_{E/\mathbb{Q}}(\beta) = N^{\varphi(q_1)}$ではない）。

式が並ぶと一見複雑に見えるが、それぞれの尺度が後のどこに効くかを追うと仕組みがはっきり見える。まず重み$b$を$q_1 x_1$の倍数に選んだ理由を考えよう。<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->以降で扱う微分階数や保型形式のパラメータには整数値が要るため、$\Phi \setminus T$側の重み$a/x_1 = xb/x_1$も正整数にしたい。一方、$x_1 \approx \exp(x^{\varepsilon/6})$は$x$より遥かに大きく$b \approx \exp(x^\varepsilon)$より遥かに小さい（$\log x \ll x^{\varepsilon/6} \ll x^\varepsilon$）から、$q_1 x_1 \mid b$は$\log b \in [x^\varepsilon, x^\varepsilon + 1]$をほぼ乱さずに$a/x_1$を整数へ保ち、同時に非主座標$\Phi \setminus T$の重みを$T$上より比$x/x_1$だけ超多項式的に引き下げる。

また、$\#T \log b \ge D_s$の左辺がそのまま<!--ch:gram-upper-bound-->[第54章](../outline.md#ch-gram-upper-bound)<!--/ch-->・<!--ch:arithmetic-lower-bound-->[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->で不活性素数から引き出す算術的可除性の総量（対数スケール）を支配し、$m \asymp \sqrt{x}$と$L = kt \asymp x^{10}$はそれぞれ「鎖の長さがおよそ$\sqrt{x}$」「残差の二尺度分解に必要な素数上限がおよそ$x^{10}$」（<!--ch:main-inequality-->[第57章](../outline.md#ch-main-inequality)<!--/ch-->）に対応する。式(51.7)で$M$に掛かる$\mathrm{rd}_E = \lvert d_E \rvert^{1/n_E}$は体判別式$d_E$そのものでも尺度$r$との積でもなく単一の根判別式（[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Parameters.logLevelMin`）であり、$\log\mathrm{rd}_E \ll_{q_0, d} \log x$にとどまるため$\log N_- \asymp_{q_0, d, \varepsilon} x^{1/2 + \varepsilon}$と鋭く定まる。さらに素数$p_0, p_1, N$の$1 \pmod{q_2^2}$という合同条件は、補助レベル$q_2 = (q_0 d)^{s+6}$での局所条件を無傷に保つための仕掛けである（<!--ch:doubling-rallis-->[第55章](../outline.md#ch-doubling-rallis)<!--/ch-->）。

### 尺度の漸近評価と疎集合条件の自力証明

定義 51.3の諸条件のうち、**前半の尺度と疎集合$T$の条件(51.5), (51.6)**は素数定理さえ使わず、定理 51.2から初等的に完全証明できる。次の命題では暗黙定数が何に依存するか（特に「絶対定数」か「$q_0, \varepsilon$依存」か）を厳格に区別して示そう。

<a id="prop-51-2"></a>
> **命題 51.2（尺度の漸近評価と疎集合の個数条件の充足）**
> 定義 51.3の記号（固定した$P = (q_0, d)$と$0 < \varepsilon < \frac{1}{100}$）のもとで、次が成り立つ。
>
> 1. **基本尺度のオーダー（絶対定数による評価）**：すべての自然数$x \ge 2$に対して、
>
>    $$
>    \begin{aligned}
>    \sqrt{x} &\le m < 2\sqrt{x}, & x^5 &\le r < 3x^5, \\
>    x^{11} &\le 2^s < 2^{22} x^{11}, & L &= kt \asymp x^{10}, \qquad \ell_0 \ll \log x
>    \end{aligned}
>    $$
>
>    が成り立つ（ここに現れる$\asymp$と$\ll$の暗黙定数は$q_0, d, \varepsilon$のいずれにも依らない絶対定数である）。
> 2. **窓(51.5)と疎集合$T$の構成(51.6)**：十分大きなすべての自然数$x \ge X_0(q_0, \varepsilon)$に対して$\log b \in [x^\varepsilon, x^\varepsilon + 1]$が成立する。さらに次元$n$と桁上限$H$を
>
>    $$
>    n := \left\lfloor \frac{22}{\varepsilon} \right\rfloor + 1, \qquad H := \left\lfloor \frac{2^{s/n}}{2\ell_0} \right\rfloor
>    $$
>
>    と選べば、$n$は$\varepsilon$のみに依存する固定整数で$\frac{22}{\varepsilon} < n$を満たし、十分大きなすべての$x \ge X_0(q_0, \varepsilon)$に対して定理 51.2の仮定(51.4)および構成される集合$T$の個数条件$\#T \log b \ge D_s$がともに成り立つ。

**証明.** **(1)** $m$は$\sqrt{x}$以上最小の$2$冪ゆえ$\frac{m}{2} < \sqrt{x} \le m$、すなわち$\sqrt{x} \le m < 2\sqrt{x}$。同様に$r$は$x^5$以上最小の$3$冪ゆえ$\frac{r}{3} < x^5 \le r$、すなわち$x^5 \le r < 3x^5$である。

$2^s = m^{22}$に$\sqrt{x} \le m < 2\sqrt{x}$を$22$乗して代入すれば$x^{11} \le 2^s < 2^{22}x^{11}$を得る。また$x \ge 2$より$m < 2\sqrt{x} \le \frac{1}{2}x^5 \le \frac{r}{2}$（$\because x^{9/2} \ge 2^{9/2} > 4$）であるから、

$$
\frac{r}{2} < r + 1 - m = k \le r
$$

が成り立ち、$t = 5r$と合わせて$\frac{5}{2}x^{10} \le \frac{5}{2}r^2 < L = kt \le 5r^2 < 45 x^{10}$すなわち$L \asymp x^{10}$を得る。さらに$x \ge 2$で$2^s < 2^{22} x^{11}$より$s < 22 + 11\log_2 x \le \bigl(\frac{22}{\log 2} + \frac{11}{\log 2}\bigr)\log x < 48\log x$であるから、命題 51.1 (1)より$\ell_0 \le 81 s < 3888\log x \ll \log x$となる。

**(2)** まず$\log b \in [x^\varepsilon, x^\varepsilon + 1]$を示す。$b$の最小性から$\exp(x^\varepsilon) < b \le \exp(x^\varepsilon) + q_1 x_1$である。ここで(1)および命題 51.1 (1)より$q_1 = 3\ell_0 2^s q_0 \ll q_0 x^{11}\log x$、かつ$x_1 \le \exp(x^{\varepsilon/6})$であるから、

$$
\frac{q_1 x_1}{\exp(x^\varepsilon)} \ll q_0\, x^{11}(\log x) \exp\bigl(x^{\varepsilon/6} - x^\varepsilon\bigr) \xrightarrow{x \to \infty} 0
$$

となる（$0 < \varepsilon < 1/100$より$x^\varepsilon - x^{\varepsilon/6} \ge \frac{1}{2}x^\varepsilon$が十分大きな$x$で成り立ち、多項式$x^{11}\log x$より速く減衰する）。よって十分大きな$x$で$q_1 x_1 < (e - 1)\exp(x^\varepsilon)$となり、$\exp(x^\varepsilon) < b < e\exp(x^\varepsilon) = \exp(x^\varepsilon + 1)$、すなわち$\log b \in [x^\varepsilon, x^\varepsilon + 1]$が従う。

次に定理 51.2の条件(51.4)を確かめる。固定した$n = \lfloor 22/\varepsilon \rfloor + 1$（$n > 22/\varepsilon > 2200$）に対し、(1)の$2^s \ge x^{11}$と$\ell_0 \ll \log x$より$\frac{2^{s/n}}{2\ell_0} \gg \frac{x^{11/n}}{\log x} \xrightarrow{x \to \infty} +\infty$であるから、十分大きな$x$で$\frac{2^{s/n}}{2\ell_0} \ge 2$、よって$H = \lfloor \frac{2^{s/n}}{2\ell_0} \rfloor \ge 1$かつ（$\lfloor u \rfloor \ge u/2$より）

$$
\frac{2^{s/n}}{4\ell_0} \le H \le \frac{2^{s/n}}{2\ell_0}
$$

が成り立つ。右側の不等式を$n$乗すれば直ちに$(2\ell_0 H)^n \le 2^s$である。また(1)から$2\ell_0(L + 1) \ll x^{10}\log x$であるのに対し$2^s \ge x^{11}$であるから、十分大きな$x$で$2\ell_0(L + 1) < 2^s$も成り立つ。

したがって定理 51.2が適用でき、得られる上限$L$まで疎な集合$T \subseteq \Phi_-$は$\#T \ge H^n / (n H^2) = H^{n-2}/n$を満たす。このとき$\log b \ge x^\varepsilon$および$D_s = 3\ell_0 2^s$を用いて比$\frac{\#T \log b}{D_s}$を評価すると、

$$
\begin{aligned}
\frac{\#T \log b}{D_s}
&\ge \frac{H^{n-2}\,x^\varepsilon}{3n \ell_0 2^s} \\
&\ge \frac{x^\varepsilon}{3n \ell_0 2^s} \left(\frac{2^{s/n}}{4\ell_0}\right)^{n-2} \\
&= \frac{16}{3n \cdot 4^n}\,\frac{\ell_0}{\ell_0^n}\,\frac{x^\varepsilon}{(2^s)^{2/n}}
\end{aligned}
$$

となる。ここに$2^s < 2^{22} x^{11}$より$(2^s)^{2/n} < 2^{44/n} x^{22/n}$を代入すれば、

$$
\frac{\#T \log b}{D_s} > \frac{16}{3n \cdot 4^n \cdot 2^{44/n}}\,\frac{x^{\varepsilon - 22/n}}{\ell_0^{n-1}}
$$

を得る。ここで$n > 22/\varepsilon$よりべき指数$\delta := \varepsilon - \frac{22}{n} > 0$は$\varepsilon$のみに依存する正の定数である一方、$\ell_0^{n-1} \ll_\varepsilon (\log x)^{n-1}$は対数の固定べきでしか増えない。よって右辺は$x \to \infty$で$+\infty$へ発散し、十分大きなすべての$x \ge X_0(q_0, \varepsilon)$に対して$\#T \log b \ge D_s$が成り立つ。$\blacksquare$

なお、命題 51.2では$X_0(q_0, \varepsilon)$が$q_0$と$\varepsilon$に依存して決まる（素数$d$には依存しないが、次の定理 51.3の$p_0, p_1, N$の探索では法$q_2 = (q_0 d)^{s+6}$が入るため$d$にも依存する）。この依存関係は<!--ref:dirichlet-grh#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->の順序——「まず$P = (q_0, d)$と$\varepsilon$を固定し、そのもとで十分大きなすべての$x \ge X_1(P, \varepsilon)$を考える」——と完全に噛み合っている。

### 算術級数中の素数の選択と許容データの存在

最後に、$p_0, p_1, N$の同時存在を含む許容データ全体の存在定理（サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.eventually_exists_data`）を正確に述べ、そこに含まれる**文献の既知定理（ジーゲル＝ウォルフィッツの定理等）の領域**と**本書までの手法で追える初等部分**を切り分けよう。

<a id="thm-51-3"></a>
> **定理 51.3（十分大きな自然数$x$に対する許容データの存在）**
> 補助組$P = (q_0, d)$（$18480 \mid q_0$、素数$d \equiv q_0/2 - 1 \pmod{q_0}$）および実数$\varepsilon \in (0, \frac{1}{100})$を固定する。このときある閾値$X_1 = X_1(P, \varepsilon) \in \mathbb{N}$が存在して、すべての自然数$x \ge X_1$に対し、定義 51.3のすべての条件を満たす許容データが存在する。

定理 51.3のうち、$p_0, p_1$と$N$を算術級数$1 \pmod{q_2^2}$の短い窓の中で見つける部分は、本書で証明を与えていない**ジーゲル＝ウォルフィッツ（Siegel–Walfisz）の定理**（たとえばダヴェンポート[`[Dav00]`](../references/bibliography.md#bib-dav00) Chapter 22）——すなわち「任意の定数$A > 0$に対し、法$Q \le (\log Y)^A$および$\gcd(a, Q) = 1$のもとで$\psi(Y; Q, a) = \frac{Y}{\varphi(Q)} + O_A\bigl(Y\exp(-c_A\sqrt{\log Y})\bigr)$（$c_A > 0$は$A$に依存する定数）が成り立つ」という定量的な算術級数素数定理——を土台とするため、ここでは[`[Ser26]`](../references/bibliography.md#bib-ser26)の定理`New.eventually_exists_data`としてそのまま用いる（したがって定理 51.3全体は本書内の自力証明とは呼ばない）。

その上で、なぜジーゲル＝ウォルフィッツの定理と既習の初等論法が噛み合って定理 51.3が成立するのか、骨格を$3$つの部品に分けて見通しておこう。

1. **法の大きさ$q_2^2$が対数の多項式$(\log Y)^A$に収まること（初等部分）**
   $q_2 = (q_0 d)^{s + 6}$について、命題 51.2 (1)より$s < 48\log x$であるから、$q_2^2 = (q_0 d)^{2(s + 6)} \le x^{O_{q_0, d}(1)}$は$x$の固定べきで抑えられる（<!--ex:behrend-iwasawa-tower#exr-51-4|問題 {n}.4-->[問題 51.4](../exercises/ex51.md#exr-51-4)<!--/ex-->で定数の依存を精密に計算する）。一方、$p_0, p_1$を探す区間の端$Y_1 = b^{10}$は$\log Y_1 \ge 10 x^\varepsilon$であり、$N$を探す区間の端$Y_2 = N_-$も、式(51.7)に入るのが体判別式$d_E$ではなく根判別式$\mathrm{rd}_E = \lvert d_E \rvert^{1/n_E}$（$0 \le \log\mathrm{rd}_E \ll_{q_0, d} \log x$）であることから$\log N_- \asymp_{q_0, d, \varepsilon} x^{1/2 + \varepsilon}$を満たす。ゆえにある$A = A(q_0, d, \varepsilon) > 0$が存在して、十分大きな$x$で

   $$
   q_2^2 \le (\log Y_1)^A, \qquad q_2^2 \le (\log Y_2)^A
   $$

   の双方が成り立つ（$q_2^2$が対数範囲に収まるため、ジーゲル＝ウォルフィッツの定理が区間$[b^{10}, b^{11}]$と$[N_-, N_- e^{\sqrt{\log b}}]$の両方で素数の個数を$\frac{1}{\varphi(q_2^2)}$倍の主項＋十分な誤差評価で保証する）。

2. **$p_0, p_1$の選択と$M = \alpha\overline{\alpha}$の構成（類数有限性＋鳩の巣原理）**
   素数$p \equiv 1 \pmod{q_2^2}$を考えると、$d \mid q_0 d \mid q_2$ゆえ$p \equiv 1 \pmod d$であり、<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref--> (1)より$\chi_{-d}(p) = \left(\frac{p}{d}\right) = 1$、すなわち$p$は$K = \mathbb{Q}(\sqrt{-d})$で$p\mathcal{O}_K = \mathfrak{p}\overline{\mathfrak{p}}$と分解する。<!--ch:hermitian-lattices-->[第48章](./ch48-hermitian-lattices-and-definite-unitary.md)<!--/ch-->の一般枠組みでも現れる通り虚$2$次体$K$のイデアル類数$h_K$は有限であるから、区間$[b^{10}, b^{11}]$の中から$p \equiv 1 \pmod{q_2^2}$となる素数を$h_K + 1$個以上見つけられれば（ジーゲル＝ウォルフィッツの定理で保証される）、鳩の巣原理によって同じイデアル類に属する素イデアル$\mathfrak{p}_0, \mathfrak{p}_1$を与える相異なる素数$p_0 \ne p_1$がとれる。このとき$\mathfrak{p}_0$と$\mathfrak{p}_1$の逆類は$\overline{\mathfrak{p}}_1$の類に一致するため積イデアル$\mathfrak{p}_0 \overline{\mathfrak{p}}_1$は単項イデアル$\alpha\mathcal{O}_K$（$\alpha \in \mathcal{O}_K$）となり、絶対ノルムをとれば次の等式が成り立つ：

   $$
   \alpha\overline{\alpha} = \mathrm{N}(\alpha\mathcal{O}_K) = \mathrm{N}(\mathfrak{p}_0)\mathrm{N}(\overline{\mathfrak{p}}_1) = p_0 p_1 = M.
   $$

   同じイデアル類から二つを選んで積を組むため単項に戻る<!--mn:mn-51-6-->。

   ::: margin mn-51-6 | 類数有限性による積の単項化 | 二つを選んで積を組むため単項に戻る
   $K$の類数が$1$とは限らないため、素数$p_0$単独では$p_0 = \alpha_0\overline{\alpha}_0$と書けるとは限りません（<!--ref:cm-fields-inert-primes#sec-43-2|第{n}章 §{n}.2-->[第43章 §43.2](./ch43-cm-fields-and-inert-primes.md#sec-43-2)<!--/ref-->で見た$\mathbb{Z}[\sqrt{-5}]$の例）。しかし同じイデアル類から$2$つとって$\mathfrak{p}_0\overline{\mathfrak{p}}_1$を組めば必ず単項イデアルになります。
   :::

3. **素数$N$の窓と$N = \beta\overline{\beta}$の構成（$\mathbb{Z}[i] \subseteq \mathcal{O}_E$の二平方和）**
   $N = \beta\overline{\beta}$を得るために、高次の円分CM体$E$のイデアル類数を調べる必要はまったくない。なぜなら$4 \mid 16 \mid q_0 \mid q_1$より$i = e(1/4) \in \mathcal{O}_E$（すなわち$\mathbb{Z}[i] \subseteq \mathcal{O}_E$）が成り立ち、さらに$16 \mid q_0 \mid q_2$ゆえ$N \equiv 1 \pmod{q_2^2}$の素数$N$は自動的に$N \equiv 1 \pmod 4$を満たすからである。したがって<!--ref:dedekind-hecke#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dedekind-zeta-and-hecke-l-functions.md#thm-44-2)<!--/ref--> (3)（ヤコビの二平方和公式）によって$N = u^2 + v^2$を満たす整数$u, v \in \mathbb{Z}$が必ず存在し、

   $$
   \beta := u + iv \in \mathbb{Z}[i] \subseteq \mathcal{O}_E
   $$

   とおけば、$E$の内在的複素共役$\tau_E$は$i = e(1/4)$を$-i$へ写すから（<!--ref:cm-fields-inert-primes#thm-43-3|第{n}章 定理 {n}.3-->[第43章 定理 43.3](./ch43-cm-fields-and-inert-primes.md#thm-43-3)<!--/ref--> (1)）、$\beta\overline{\beta} = (u + iv)(u - iv) = u^2 + v^2 = N$が直ちに成り立つ。

   あとは区間$[N_-, N_- \exp(\sqrt{\log b})]$の幅が十分大きく、その中の$N \equiv 1 \pmod{q_2^2}$素数が存在することであるが、窓の幅$\sqrt{\log b} \ge x^{\varepsilon/2}$は対数誤差$O(\exp(-c_A\sqrt{\log N_-}))$より十分広いので、ジーゲル＝ウォルフィッツの定理から素数$N$が確実に存在する（ここでも$M$と根判別式$\mathrm{rd}_E$は下端$\log N_-$を定義する量であり、$N$の素因数や$q_2$の法には入らない点に注意しよう）。

冒頭の疑問に戻ろう。$p = 19$に対して法$3$で$\tau \equiv 1$に絞る素朴な手当てが$p = 23$で即座に破綻したのに対し、本章ではベーレントの球面（補題 51.1・定理 51.1）を円分CM体$E = K(e(1/q_1))$の繊維$\Phi_-$上の生成元$g = 1 + 3\ell_0 q_0$の指数へ埋め込むことで（定理 51.2・命題 51.2）、上限$L \asymp x^{10}$以下の**すべての**不活性素数$p$に対し、$2e < \ell_0$なる各正奇数$e$での衝突を$\#T$の半数以下に、正奇数$e < \ell_0$にわたる衝突総数を$\#T$以下に抑える（補題 51.2）ただ一つの疎集合$T$を、十分大きな$x$で常に構成できることが分かった。そしてこれを中心とする重み$\kappa$・尺度$m, r$・異なる分解素数の積である合成数$M = p_0 p_1$・窓上の素数$N = \beta\overline{\beta}$を同時に用意することで（定理 51.3）、素数ごとに座標を取り直すことなく連鎖テータリフトを発動する準備が整った。

::: tip ここを覚えておこう（後の章への伏線）：疎集合$T$と窓のパラメータが結ぶ先
本章で確定した許容データの各部品は、続く<!--ch:seesaw-theta-chains..main-inequality-->[第52章](../outline.md#ch-seesaw-theta-chains)〜[第57章](../outline.md#ch-main-inequality)<!--/ch-->で次のように噛み合います。

1. **疎集合$T$と重み$\kappa$（<!--ch:gram-upper-bound,arithmetic-lower-bound-->[第54章](../outline.md#ch-gram-upper-bound)・[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->）**：$T$の要素数下界$\#T \log b \ge D_s$と補題 51.2の衝突制御が、不活性素数全体にわたる正規化原点微分の高い可除性を保証し、$T$外の重み$a/x_1$の小ささが残差項の評価を締めます。
2. **異なる分解素数の積である合成数$M = p_0 p_1$と素数$N = \beta\overline{\beta}$、および窓$\log N_-$（<!--ch:theta-lifts,doubling-rallis,main-inequality-->[第53章](../outline.md#ch-theta-lifts)・[第55章](../outline.md#ch-doubling-rallis)・[第57章](../outline.md#ch-main-inequality)<!--/ch-->）**：$p_0, p_1, N \equiv 1 \pmod{q_2^2}$がラリス内積公式の局所条件を保ち、$\log N_-$の式(51.7)に含まれる$m\log\bar{\kappa} + (m - 1)\log\bigl(\frac{M\,\mathrm{rd}_E}{2\pi}\bigr)$が主要不等式$(\star)$で解析的上界と算術的下界を釣り合わせる基準尺になります。
:::

---

<a id="sec-51-5"></a>
## §51.5 演習問題

---

<a id="col-51-01"></a>
::: info 章末余白コラム：80年後の再登場——ベーレントの球面と二つの構成
#### 1. 1946年のベーレントと「$3$項等差数列の壁」

1936年、エルデシュ（Paul Erdős）とトゥラーン（Pál Turán）は、長さ$3$の等差数列を含まない$\{1, \dots, N\}$の部分集合の最大サイズ$r_3(N)$を問う問題を提起した。1946年に**フェリックス・ベーレント**が*Proceedings of the National Academy of Sciences*誌に発表したわずか$2$ページの論文[`[Beh1946]`](../references/bibliography.md#bib-beh1946)（pp. 331–332）は、球面の狭義凸性と$B$-進符号化だけで$N\exp(-c\sqrt{\log N})$型のサイズをもつ集合が取れることを示した（系 51.1はこの構成の簡明な再構成である）。この下界は、任意の固定された$\delta > 0$に対し十分大きな$N$で$N^{1 - \delta}$を超える。

2006年には**アサフ・シャピラ**が[`[Shapira06]`](../references/bibliography.md#bib-shapira06)において、ある種の線形方程式系についてベーレント型構成を研究した。これは本編の定理 51.1で扱った重み付き合同式$(\alpha + \alpha')e_2 \equiv \alpha e_1 + \alpha' e_3 \pmod o$と幾何学的に同じ血脈に連なる発想である。

#### 2. 80年後の再登場と、原版・短縮版における選択の違い

ベーレントの発表から80年後の2026年、**レヴェント・アルポゲ**（Levent Alpöge）らの形式証明[`[Alp26]`](../references/bibliography.md#bib-alp26)の論理構造を逆向きに監査した**レオニダス・アスキアナキス**（Leonidas Askianakis）の論文[`[Ask26]`](../references/bibliography.md#bib-ask26)（§1および§5）は、アルポゲ本人が原版の**岩澤塔（Iwasawa tower）の選択**に際して1946年のベーレントの構成に言及していたことを記録している。不活性素数の軌道が同じ座標の重みに何度も踏み入って可除性を相殺するのを防ぐために、整数組合せ論の古典的技巧が数論幾何・保型形式のただ中へ呼び戻されたのである。

ただし、原版[`[Alp26]`](../references/bibliography.md#bib-alp26)の補助体構成と、本章で解説したサーナウ短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（およびルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26)）の構成は同一ではない。短縮版では本章で見た通り、具体的な円分CM体$E = K(e(1/q_1))$（$q_1 = 3\ell_0 2^s q_0$）の上で無限素点（CM型$\Phi$）の部分集合$T \subseteq \Phi_-$を明示的生成元$g = 1 + 3\ell_0 q_0$で直接構成しているのに対し、原版では別の補助体の拡大と場所の選択によって非干渉条件を実現していた（原版の具体的な体の取り方や数値パラメータは短縮版のものと混同してはならない）。両者の全体構造の対比は、主要不等式を経た後の<!--ch:long-window-comparison-->[第58章](../outline.md#ch-long-window-comparison)<!--/ch-->で改めて整理する。
:::
