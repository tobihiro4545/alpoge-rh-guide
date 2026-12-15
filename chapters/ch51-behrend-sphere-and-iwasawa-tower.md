# 第<!--chnum:behrend-iwasawa-tower-->51<!--/chnum-->章 ベーレントの球面と補助データの場所——干渉しないパラメータを選ぶ

<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->では、虚$2$次体$K = \mathbb{Q}(\sqrt{-d})$上の円分CM体$E = K(e(1/q_1))$（$q_0 \mid q_1$）において不活性素数$p$が高い可除性を生む仕組みを見た（<!--ref:cm-theta-behrend#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-cm-theta-and-inert-divisibility.md#def-50-1)<!--/ref-->・<!--ref:cm-theta-behrend#thm-50-2|定理 {n}.2-->[定理 50.2](./ch50-cm-theta-and-inert-divisibility.md#thm-50-2)<!--/ref-->）。補助組$P = (q_0, d)$（$18480 \mid q_0$、素数$d \equiv q_0/2 - 1 \pmod{q_0}$）のもとでCM型$\Phi = (\mathbb{Z}/q_1\mathbb{Z})^\times$の各座標$\tau$に微分階数$g_\tau \in \mathbb{Z}_{\ge 0}$を置くと、高さ$1$の列だけを扱った<!--ref:cm-theta-behrend#prop-50-4|第{n}章 命題 {n}.4-->[第50章 命題 50.4](./ch50-cm-theta-and-inert-divisibility.md#prop-50-4)<!--/ref-->の主和（正奇数$e \ge 1$にわたる総和）のうち、不活性素数$p \nmid q_1$に対する正奇数$e$一つの分は

$$
\sum_{\tau \in \Phi} \left(\frac{g_\tau}{p^e} - g_{-p^e\tau}\right)_+
$$

となる。台集合$T \subseteq \Phi$だけに同じ大きな重みを置き、$T$の外は$0$とする場合、$\tau \in T$の相手$-p^e\tau \pmod{q_1}$も$T$に入ればその項は$0$になって利得が消える。

具体例$q_0 = 18480$、$d = 9239$（<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->）の不活性素数$p = 19, 23$を<!--ex:cm-theta-behrend#exr-50-4|第{n}章 問題 {n}.4-->[第50章 問題 50.4](../exercises/ex50.md#exr-50-4)<!--/ex-->で振り返ろう。法$3$（$3 \mid q_1$）で$\tau \equiv 1 \pmod 3$の類に重みを置くと、正奇数$e$に対し$19 \equiv 1 \pmod 3$は相手$-19^e\tau \equiv -1 \pmod 3$を別の類へ写すが、$23 \equiv -1 \pmod 3$は$-23^e\tau \equiv 1 \pmod 3$と同じ類へ写す。法$7$（$7 \mid q_1$）のため$23$の奇数冪では同一座標$\tau$に戻らないことも同問題で既知だが、同じ類の中で重みが重なるため主和は$0$になる。

法$3$で$-1$の側$\tau \equiv -1 \pmod 3$から始めても、$19$は別の類へ、$23$は同じ類へ写す。そこでこの$-1$側の中で法$q_0 = 18480$の繊維$\Phi_- := \{\tau \in \Phi : \tau \equiv -1 \pmod{q_0}\}$へ絞ると、$5 \mid q_0$かつ$23 \equiv 3 \pmod 5$より正奇数$e$で$23^e \equiv 2 \text{ または } 3 \not\equiv -1 \pmod 5$となるため$-23^e\tau \equiv 23^e \not\equiv -1 \pmod{q_0}$となって$\Phi_-$から外れ、$p = 23$では衝突が起きない。しかしこれとは別に、正奇数$e$で$p^e \equiv -1 \pmod{q_0}$を満たし、符号をつけても$-p^e\tau \equiv -1 \pmod{q_0}$となって法$q_0$で実際に$\Phi_-$へ戻る不活性素数$p$はなお存在する。

実際、どんな法$u \in \mathbb{N}$を固定しても、法$\operatorname{lcm}(u, d)$の剰余類$-1$には素数が無数にあり（<!--ref:primes-in-progressions#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#thm-39-2)<!--/ref-->）、$d \equiv 7 \pmod 8$と<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->によりそのうちの奇素数$p$はすべて$\chi_{-d}(p) = \left(\frac{-1}{d}\right) = -1$となって$K$で不活性になる。与えられた上限$p \le L$の中に必ずその素数が入るとは限らないものの、一組の重み配置で$p \le L$の全不活性素数から同時に可除性を集めるには別の仕組みが要る。

答えは、対ごとの衝突をゼロにするのではなく、符号を許した軌道$\sigma \mapsto \pm p^k\sigma$が区間$0 \le k < \ell_0$の相異なる$3$時刻（同じ元でもよい）で$T$に入れないようにすることにある。1946年に**フェリックス・ベーレント**（Felix A. Behrend）が$3$項等差数列を避けるために組んだ高次元球面を$(\mathbb{Z}/q_1\mathbb{Z})^\times$の指数へ埋め込むことで、同一の不活性素数$p \le L$に対し、$2e < \ell_0$の各正奇数$e$ごとに衝突座標数を高々$\#T$の半数に抑える台集合$T \subseteq \Phi_-$と補助データ一式が手に入る。

---

<a id="sec-51-1"></a>
## §51.1 球面と重み付き等差数列

::: prereq
### 整除の定義 | <!--ref:arithmetic-abel#def-1-1|第{n}章 定義 {n}.1-->[第1章 定義 1.1](./ch01-arithmetic-and-abel-summation.md#def-1-1)<!--/ref-->
整数の整除関係$d \mid a$の基本性質。

### 剰余環と合同式 | <!--ref:polynomial-rings#def-26-2|第{n}章 定義 {n}.2-->[第26章 定義 26.2](./ch26-ideals-and-polynomial-rings.md#def-26-2)<!--/ref-->
法$o$の剰余環$\mathbb{Z}/o\mathbb{Z}$における合同式の加減乗。
:::

平面上の原点$O = (0, 0)$を中心とする半径$5$の円周$x_1^2 + x_2^2 = 25$を考えよう。円周上の相異なる$2$点$U = (3, 4)$と$W = (-3, 4)$を結ぶ弦の中点$V = \frac{1}{2}(U + W) = (0, 4)$は、

$$
0^2 + 4^2 = 16 < 25
$$

を満たし、開円板$x_1^2 + x_2^2 < 25$に入る。正の重み$\alpha, \alpha' > 0$を付けた任意の内分点$\frac{\alpha U + \alpha' W}{\alpha + \alpha'}$も同様に開円板の内側に入って球面には乗らないことは、下の式`(51.1)`で確かめる。この「球面の狭義凸性」を高次元へ上げると、同じ球面上に多くの整数点を乗せたまま、非自明な重み付き平均関係をすべて排除できる。

<a id="fig-51-01"></a>
::: figure fig-51-01 静止図 51.1：球面の狭義凸性と弦の内分点
円周$x_1^2 + x_2^2 = 25$上の$2$点$U = (3, 4)$と$W = (-3, 4)$を結ぶ弦において、中点$V = (0, 4)$をはじめ弦の両端を除く各点が開円板$x_1^2 + x_2^2 < 25$に入ることを確認しよう。
:::

### 重み付き距離恒等式

次節以降では、不活性素数$p$の異なるべき指数$0 < i < j < \ell_0$を消去する過程で、等差数列$2e_2 = e_1 + e_3$ではなく$2j e_2 \equiv 2(j - i)e_1 + 2i e_3 \pmod{2^s}$という**重み付き**合同式が現れる。この重み付き関係を扱う幾何学的恒等式をまず証明しよう。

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

**証明.** **(1)** 各成分$k \in \{0, \dots, n - 1\}$について、

$$
\begin{aligned}
&(\alpha + \alpha')(\alpha x_k^2 + \alpha' z_k^2) - (\alpha x_k + \alpha' z_k)^2 \\
&\qquad = \alpha^2 x_k^2 + \alpha\alpha'(x_k^2 + z_k^2) + (\alpha')^2 z_k^2 \\
&\qquad \quad - \bigl(\alpha^2 x_k^2 + 2\alpha\alpha' x_k z_k + (\alpha')^2 z_k^2\bigr) \\
&\qquad = \alpha\alpha'(x_k - z_k)^2
\end{aligned}
$$

が成り立つ。$k = 0, \dots, n - 1$について和をとれば式`(51.1)`を得る。

**(2)** 共通の二乗半径を$M := \lVert x \rVert^2 = \lVert y \rVert^2 = \lVert z \rVert^2$とおき、仮定$\alpha x + \alpha' z = (\alpha + \alpha')y$のノルム平方をとる。すると

$$
\begin{aligned}
\lVert \alpha x + \alpha' z \rVert^2
&= (\alpha + \alpha')^2 \lVert y \rVert^2 = (\alpha + \alpha')^2 M, \\
(\alpha + \alpha')\bigl(\alpha\lVert x \rVert^2 + \alpha'\lVert z \rVert^2\bigr)
&= (\alpha + \alpha')(\alpha M + \alpha' M) = (\alpha + \alpha')^2 M
\end{aligned}
$$

となり、式`(51.1)`の左辺は$0$に等しい。よって$\alpha\alpha'\lVert x - z \rVert^2 = 0$を得る。$\alpha\alpha' > 0$より$\lVert x - z \rVert^2 = 0$すなわち$x = z$であり、$(\alpha + \alpha')y = (\alpha + \alpha')x$を$\alpha + \alpha' > 0$で割って$y = x$を得る。$\blacksquare$

### 位取り記数法による符号化の落とし穴

補題 51.1は$\mathbb{R}^n$の球面上の格子点に対する性質であり、私たちが欲しいのは整数区間$\{0, 1, \dots, o - 1\}$における合同式の制御である。そこで正整数重みの和の上限$R \in \mathbb{N}$（$R \ge 2$、とくに$3$項等差数列$e_1 + e_3 = 2e_2$すなわち中点関係$\alpha = \alpha' = 1$では$R = 2$）を定め、$n$次元箱$\mathcal{B} := \{0, 1, \dots, H - 1\}^n$の整数ベクトル$x = (x_0, \dots, x_{n-1})$を基数$B \ge H$の位取り記数法

$$
\iota(x) := \sum_{k=0}^{n-1} x_k B^k
$$

によって整数へ符号化しよう。

ここで「$B = H$にすれば相異なるベクトルは異なる整数に写るのだから、$R = 2$でもそのまま$3$項等差数列を避けられるのではないか」と考えたくなる。しかし$B = H$だけでは**桁の繰り上がり**によって等差関係が生じ得るし、繰り上がりを防いで$B = RH$に広げても、法$o$が$(RH)^n$より小さいと**法をまたいだ折り返し**によって合同式が成立し得る。これらを確実に避けるための**十分条件**が$B = RH$および$(RH)^n \le o$である。

この$2$つの落とし穴を実例で確かめよう。平面$n = 2$、$H = 3$では、箱$\{0, 1, 2\}^2$の範囲内では平方$0, 1, 4$の$2$つの和が$0, 1, 2, 4, 5, 8$とすべて異なるため、各円周$x_0^2 + x_1^2 = M$には箱内の点が$(0, 1), (1, 0)$のように高々$2$点しか載らない。そこで$n = 3$、$H = 3$の箱$\{0, 1, 2\}^3$における球面$x_0^2 + x_1^2 + x_2^2 = 5$上の格子点を使って調べる。

1. **例1（基数不足による繰り上がり）**
   $n = 3$、$H = 3$、$R = 2$に対し、基数を$B = H = 3$にとる。同じ球面$x_0^2 + x_1^2 + x_2^2 = 5$上の相異なる$3$点

   $$
   \begin{aligned}
   x &= (1, 2, 0), \\
   y &= (2, 0, 1), \\
   z &= (0, 2, 1)
   \end{aligned}
   $$

   はすべて$\{0, 1, 2\}^3$に属し、$3$進法での符号化は

   $$
   \begin{aligned}
   \iota(x) &= 1 + 2 \cdot 3 + 0 \cdot 9 = 7, \\
   \iota(y) &= 2 + 0 \cdot 3 + 1 \cdot 9 = 11, \\
   \iota(z) &= 0 + 2 \cdot 3 + 1 \cdot 9 = 15
   \end{aligned}
   $$

   となる。ベクトルとしては$x + z = (1, 4, 1) \ne (4, 0, 2) = 2y$であるのに、整数としては$\iota(x) + \iota(z) = 7 + 15 = 22 = 2 \cdot 11 = 2\iota(y)$が成り立つ。これは第$0$桁の$x_0 + z_0 = 1$と$y_0$を二回足した$2y_0 = 4 = 1 + 3$の繰り上がりが第$1$桁へ$+1$を送り、その差が第$1$桁の和$2 + 2 = 4$および第$2$桁への繰り上がりによって吸収されるためである。
2. **例2（法$o < (RH)^n$による法またぎ）**
   繰り上がりを防ぐため基数を$B = RH = 6$に広げる一方、法を$o = 90 < 6^3 = 216$に縮めてみる。同じ球面$x_0^2 + x_1^2 + x_2^2 = 5$上の相異なる$3$点

   $$
   \begin{aligned}
   x' &= (2, 1, 0), \\
   y' &= (1, 0, 2), \\
   z' &= (0, 2, 1)
   \end{aligned}
   $$

   を$6$進法で符号化すると、

   $$
   \begin{aligned}
   \iota(x') &= 2 + 1 \cdot 6 + 0 \cdot 36 = 8, \\
   \iota(y') &= 1 + 0 \cdot 6 + 2 \cdot 36 = 73, \\
   \iota(z') &= 0 + 2 \cdot 6 + 1 \cdot 36 = 48
   \end{aligned}
   $$

   となり、すべて$[0, 90)$に入る。ベクトルとしても$x' + z' = (2, 3, 1) \ne (2, 0, 4) = 2y'$、整数の和としても$8 + 48 = 56 \ne 146 = 2 \cdot 73$だが、法$o = 90$で還元すると$146 = 90 + 56 \equiv 8 + 48 \pmod{90}$が成り立つ。

以上より、$B = RH$と$(RH)^n \le o$は繰り上がりと法またぎを同時に封じるための十分条件になっている（基数を緩められる限度については<!--ex:behrend-iwasawa-tower#exr-51-1|問題 {n}.1-->[問題 51.1](../exercises/ex51.md#exr-51-1)<!--/ex--> (2)参照）。

### 球面からの重み付き等差数列回避

以下の定理は、**ルーク・サーナウ**（Luke Sernau）[`[Ser26]`](../references/bibliography.md#bib-ser26)の補題`exists_three_term_free`に対応する命題である。また、ある種の線形方程式系についてベーレント型構成を研究した先行結果として**アサフ・シャピラ**（Asaf Shapira）[`[Shapira06]`](../references/bibliography.md#bib-shapira06)がある。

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
箱$\mathcal{B} := \{0, 1, \dots, H - 1\}^n$は要素数$\#\mathcal{B} = H^n$をもつ。任意の$x \in \mathcal{B}$で$0 \le x_k \le H - 1$ゆえ$0 \le \lVert x \rVert^2 \le n(H - 1)^2$であり、$\lVert x \rVert^2$のとり得る整数値は高々$n(H - 1)^2 + 1$個である。ここで$H \ge 1,\ n \ge 1$より$2H - 1 \ge 1$ゆえ、

$$
n(H - 1)^2 + 1 = n H^2 - n(2H - 1) + 1 \le n H^2
$$

となる。こうして二乗和の取り得る個数の上界が定まる<!--mn:mn-51-1-->。よって鳩の巣原理により、ある$M_0 \in \{0, 1, \dots, n(H - 1)^2\}$が存在して、$\mathcal{B}_{M_0} := \{x \in \mathcal{B} : \lVert x \rVert^2 = M_0\}$が$\#\mathcal{B}_{M_0} \ge H^n / (n H^2)$を満たす。

::: margin mn-51-1 | 等号が成り立つ場合 | 二乗和の取り得る個数の上界
$n(H - 1)^2 + 1 = n H^2$すなわち$n(2H - 1) = 1$となるのは$n = H = 1$のときだけです。$H = 1$かつ$n \ge 2$では$1 < n$、$H \ge 2$では$n(2H - 1) \ge 3 > 1$となるため、それ以外ではすべて$n(H - 1)^2 + 1 < n H^2$と真に小さくなります。
:::

**(2) 基数$B := RH$による符号化の単射性.**
$B := RH \ge 2$とおき、$\iota(x) := \sum_{k=0}^{n-1} x_k B^k$と定める。各桁で$0 \le x_k \le H - 1 \le B - 1$より

$$
0 \le \iota(x) \le (B - 1)\sum_{k=0}^{n-1} B^k = B^n - 1 < (RH)^n \le o
$$

となり、像は$\{0, 1, \dots, o - 1\}$に収まる。また$x, x' \in \mathcal{B}$が$x \ne x'$かつ$\iota(x) = \iota(x')$を満たすと仮定し、$x_k \ne x'_k$となる最小の添字$k_0 \in \{0, \dots, n - 1\}$をとると、

$$
0 = \iota(x) - \iota(x') = B^{k_0}\sum_{k=k_0}^{n-1}(x_k - x'_k)B^{k - k_0}
$$

から$x_{k_0} - x'_{k_0} \equiv 0 \pmod B$を強いるが、$1 \le \lvert x_{k_0} - x'_{k_0}\rvert \le H - 1 < B$ゆえ矛盾する。よって$\iota$は単射であり、$S := \iota(\mathcal{B}_{M_0})$とおけば$\#S = \#\mathcal{B}_{M_0} \ge H^n/(n H^2)$を得る。

**(3) 法またぎと繰り上がりの同時排除.**
$\alpha + \alpha' \le R$を満たす$\alpha, \alpha' \in \mathbb{N}$と$e_1 = \iota(x),\ e_2 = \iota(y),\ e_3 = \iota(z)$（$x, y, z \in \mathcal{B}_{M_0}$）が$(\alpha + \alpha')e_2 \equiv \alpha e_1 + \alpha' e_3 \pmod o$を満たすとする。各$k \in \{0, \dots, n - 1\}$で

$$
\begin{aligned}
0 &\le (\alpha + \alpha')y_k \le R(H - 1) \le B - 2 < B, \\
0 &\le \alpha x_k + \alpha' z_k \le (\alpha + \alpha')(H - 1) \le B - 2 < B
\end{aligned}
$$

となるため、$(\alpha + \alpha')e_2$と$\alpha e_1 + \alpha' e_3$は全桁の係数が$\{0, 1, \dots, B - 1\}$に収まり、どちらも$[0, B^n - 1] \subseteq [0, o - 1]$に属する。区間$[0, o - 1]$内の$2$数が法$o$で合同なら整数として等しいから、

$$
\sum_{k=0}^{n-1}\bigl((\alpha + \alpha')y_k\bigr)B^k = \sum_{k=0}^{n-1}(\alpha x_k + \alpha' z_k)B^k
$$

を得る。$B$-進展開の一意性（(2)と同様の最小不一致桁の比較）より全成分で$(\alpha + \alpha')y_k = \alpha x_k + \alpha' z_k$、すなわち$(\alpha + \alpha')y = \alpha x + \alpha' z$が成り立つ。$\lVert x \rVert^2 = \lVert y \rVert^2 = \lVert z \rVert^2 = M_0$ゆえ<!--ref:behrend-iwasawa-tower#lem-51-1|補題 {n}.1-->[補題 51.1](#lem-51-1)<!--/ref--> (2)より$x = y = z$、したがって$e_1 = e_2 = e_3$を得る。$\blacksquare$

### $3$項等差数列を含まない集合のベーレント下界

定理 51.1で$R = 2$、$o = N$、$\alpha = \alpha' = 1$とおくと、ベーレント[`[Beh1946]`](../references/bibliography.md#bib-beh1946)の元来の問題に対する下界が得られる。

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

**証明.** $1 \le N < e^4$（$0 \le \sqrt{\log N} < 2$）のときは$A := \{1\} \subseteq \{1, \dots, N\}$をとればよい。条件(1)は明らかであり、$\log N = \sqrt{\log N}\cdot\sqrt{\log N} \le 2\sqrt{\log N} \le 7\sqrt{\log N}$より$N\exp(-7\sqrt{\log N}) \le 1 = \#A$（$N = 1$では両辺とも$1$）が成り立つ。

以下$N \ge e^4$（$\sqrt{\log N} \ge 2$）とし、

$$
\begin{aligned}
n &:= \bigl\lfloor \sqrt{\log N} \bigr\rfloor, \\
H &:= \left\lfloor \frac{1}{2}N^{1/n} \right\rfloor
\end{aligned}
$$

と定める。$\sqrt{\log N} \ge 2$より$n \ge 2$かつ$\frac{1}{2}\sqrt{\log N} \le \sqrt{\log N} - 1 < n \le \sqrt{\log N}$である。また$u := \frac{1}{2}N^{1/n}$とおくと$\frac{\log N}{n} \ge \sqrt{\log N} \ge 2$より$u \ge \frac{e^2}{2} > \frac{7}{2} > 2$となるため、$H = \lfloor u \rfloor \ge 3$は正整数であり$\frac{1}{4}N^{1/n} = \frac{u}{2} \le H \le \frac{1}{2}N^{1/n}$を満たす。

よって$(2H)^n \le N$が成り立つから、$R = 2,\ o = N$として<!--ref:behrend-iwasawa-tower#thm-51-1|定理 {n}.1-->[定理 51.1](#thm-51-1)<!--/ref-->を適用し、得られた$S \subseteq \{0, \dots, N - 1\}$を平行移動して$A := \{e + 1 : e \in S\} \subseteq \{1, \dots, N\}$とおく。$a_1 + a_3 = 2a_2$なら$2e_2 \equiv e_1 + e_3 \pmod N$より$e_1 = e_2 = e_3$、すなわち$a_1 = a_2 = a_3$である。また$n \ge 2$と$H \ge \frac{1}{4}N^{1/n}$から、

$$
\#A = \#S \ge \frac{H^{n-2}}{n} \ge \frac{1}{n}\left(\frac{1}{4}N^{1/n}\right)^{n-2} = \frac{16}{n}\,4^{-n} N^{1 - 2/n}
$$

を得る。ここで$n \le \sqrt{\log N}$と$t > 0 \implies e^t > t$より$\frac{16}{n} > \frac{1}{\sqrt{\log N}} > \exp(-\sqrt{\log N})$、さらに$4^{-n} \ge \exp\bigl(-(\log 4)\sqrt{\log N}\bigr)$、および$n > \frac{1}{2}\sqrt{\log N}$より$N^{-2/n} > \exp(-4\sqrt{\log N})$が成り立つ。$4 < e^2$すなわち$\log 4 + 4 + 1 < 7$ゆえ、

$$
\#A \ge N \exp\bigl(-(\log 4 + 4 + 1)\sqrt{\log N}\bigr) \ge N \exp\bigl(-7\sqrt{\log N}\bigr)
$$

を得る。$\blacksquare$

定数$7$は本書のこの簡明な再構成から得られる定数であり、1946年のベーレントの原論文[`[Beh1946]`](../references/bibliography.md#bib-beh1946)（pp. 331–332）では桁数と座標幅の選び方が異なるため定数も異なる。

---

<a id="sec-51-2"></a>
## §51.2 円分CM体と疎な無限素点

::: prereq
### 単元群の還元写像とオイラー関数 | <!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->
互いに素な法に対する中国剰余定理、および倍数法から約数法への単元群還元写像$U_{q_1} \to U_{q_0}$の全射性。

### 補助法$18480 \mid q_0$と虚$2$次体の素数分解 | <!--ref:cm-fields-inert-primes#thm-43-2|第{n}章 定理 {n}.2-->[第43章 定理 43.2](./ch43-cm-fields-and-inert-primes.md#thm-43-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#cor-43-1|系 {n}.1-->[系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->
虚$2$次体$K = \mathbb{Q}(\sqrt{-d})$（素数$d \equiv q_0/2 - 1 \pmod{q_0}$）の分解法則と、$p \mid q_0$の完全分解。

### CM体・内在的複素共役と円分体の分解法則 | <!--ref:cm-fields-inert-primes#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-3|定理 {n}.3-->[定理 43.3](./ch43-cm-fields-and-inert-primes.md#thm-43-3)<!--/ref-->
CM体の内在的複素共役$\tau_E$の特徴づけと、円分体における素数の分岐条件。

### CM型と不活性素数での損失付き付値下界 | <!--ref:cm-theta-behrend#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-cm-theta-and-inert-divisibility.md#def-50-1)<!--/ref-->・<!--ref:cm-theta-behrend#sec-50-1|§{n}.1-->[§50.1](./ch50-cm-theta-and-inert-divisibility.md#sec-50-1)<!--/ref-->・<!--ref:cm-theta-behrend#prop-50-4|命題 {n}.4-->[命題 50.4](./ch50-cm-theta-and-inert-divisibility.md#prop-50-4)<!--/ref-->
補助組$P = (q_0, d)$、円分CM体$E$（$\sqrt{-d} \notin \mathbb{Q}(e(1/q_1))$）、CM型$\Phi$、および不活性素数での主和。
:::

舞台を$\{0, \dots, o - 1\}$から円分CM体$E = K(e(1/q_1))$のCM型$\Phi = (\mathbb{Z}/q_1\mathbb{Z})^\times$へと移そう。<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->の条件$18480 \mid q_0$より$2 \mid q_0$かつ$3 \mid q_0$であるから、$q_0$に$2$冪と$3$冪の積$D_s = 3\ell_0 2^s$を掛けてレベルを$q_1 = D_s q_0$へ上げても素因数は増えない。$q_1$を割る素数は$q_0$を割る素数と一致し、後者はすべて$K$で分解する（逆に$K$の分解素数がすべて$q_0$を割るわけではない）。したがって$K$の不活性素数と分岐素数$d$はいずれも$q_1$と互いに素になる。

### 円分CM体のレベル構造と繊維

<a id="def-51-1"></a>
> **定義 51.1（円分CM体$E$の尺度$\ell_0, D_s, q_1$と繊維$\Phi_\pm$）**
> 補助組$P = (q_0, d)$は$q_0 \in \mathbb{N}$、$18480 \mid q_0$、$d \equiv q_0/2 - 1 \pmod{q_0}$を満たす素数とし、虚$2$次体を$K := \mathbb{Q}(\sqrt{-d})$、$\iota_K\colon K \hookrightarrow \mathbb{C}$を$\iota_K(\sqrt{-d}) := i\sqrt{d}$と固定する。各整数$s \in \mathbb{N}$に対し、尺度$\ell_0, D_s, q_1 \in \mathbb{N}$を
>
> $$
> \begin{aligned}
> \ell_0 &:= 3^{\lfloor \log_3 s \rfloor + 4}, \\
> D_s &:= 3\ell_0 2^s, \\
> q_1 &:= D_s q_0
> \end{aligned}
> $$
>
> と定め、円分CM体$E := K\bigl(e(1/q_1)\bigr)$をとる。ここで$\log_3 s := \frac{\log s}{\log 3}$である。
>
> 1. 既約剰余類$\sigma \in \Phi := (\mathbb{Z}/q_1\mathbb{Z})^\times$に対し、$E$の複素埋め込み$\iota_\sigma\colon E \hookrightarrow \mathbb{C}$を$\iota_\sigma|_K = \iota_K$および$\iota_\sigma\bigl(e(1/q_1)\bigr) := e(\sigma/q_1)$で定め、$\Phi$を$E$のCM型と同一視する。
> 2. 法$q_0$への還元写像$\Phi \to (\mathbb{Z}/q_0\mathbb{Z})^\times$における$+1$と$-1$の繊維をそれぞれ
>
>    $$
>    \begin{aligned}
>    \Phi_+ &:= \bigl\{\sigma \in \Phi : \sigma \equiv 1 \pmod{q_0}\bigr\}, \\
>    \Phi_- &:= \bigl\{\sigma \in \Phi : \sigma \equiv -1 \pmod{q_0}\bigr\}
>    \end{aligned}
>    $$
>
>    と定義する。

指数$\lfloor\log_3 s\rfloor + 4$は$\ell_0 \ge 3^4 = 81$を保ちつつ$\ell_0$を$s$の線形オーダーに押さえる。体$E$と繊維$\Phi_\pm$の基本構造を次の命題にまとめよう。

<a id="prop-51-1"></a>
> **命題 51.1（尺度評価・素因数一致・CM構造・繊維の個数）**
> 定義 51.1の記号と仮定のもとで、任意の$s \in \mathbb{N}$に対し次がすべて成り立つ。
>
> 1. **$\ell_0$の線形範囲**：$27 s < \ell_0 \le 81 s$が成り立つ（とくに$s \ge 1$より$\ell_0 \ge 81$）。
> 2. **素因数集合の一致と非分解素数の非整除性**：$q_1$を割り切る素数全体の集合は$q_0$を割り切る素数全体の集合に一致し、そのすべてが$K$で分解する。よって分岐素数$d$は$\gcd(d, q_1) = 1$を満たし、$K$で不活性な任意の素数$p$も$\gcd(p, q_1) = 1$を満たす。
> 3. **円分CM体$E$の次数とCM型$\Phi$**：$K \cap \mathbb{Q}\bigl(e(1/q_1)\bigr) = \mathbb{Q}$であり、$[E : \mathbb{Q}] = 2\varphi(q_1)$が成り立つ。$E$はCM体であり、各$\sigma \in \Phi$に対する埋め込み$\iota_\sigma$とその複素共役$\overline{\iota_\sigma} = \iota_\sigma \circ \tau_E$の全体が、$E$の複素埋め込み全体$2\varphi(q_1)$個を漏れなく重複なく尽くす。
> 4. **繊維が交わらないことと要素数**：$\Phi_+ \cap \Phi_- = \emptyset$であり、
>
>    $$
>    \begin{aligned}
>    \#\Phi_+ = \#\Phi_- &= D_s, \\
>    \#\Phi = \varphi(q_1) &= D_s\,\varphi(q_0)
>    \end{aligned}
>    $$
>
>    が成り立つ。

**証明.** **(1)** $\log_3 s - 1 < \lfloor \log_3 s \rfloor \le \log_3 s$より$3$を底に指数をとれば$27 s < \ell_0 \le 81 s$を得る。

**(2)** $18480 \mid q_0$より$2 \mid q_0$かつ$3 \mid q_0$であり、$D_s = 3\ell_0 2^s$は$2$と$3$のみの積ゆえ$q_1 = D_s q_0$と$q_0$の素因数集合は一致する。<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref--> (2)より$q_0$の素因数はすべて$K$で分解するため、分岐素数$d$と任意の不活性素数$p$は$q_1$を割らず$\gcd(d, q_1) = \gcd(p, q_1) = 1$となる。

**(3)** 円分体$K_{q_1} := \mathbb{Q}\bigl(e(1/q_1)\bigr)$については、**ジェームズ・ミルン**（James S. Milne）の講義録[`[Milne20]`](../references/bibliography.md#bib-milne20) Theorem 6.4 により$[K_{q_1} : \mathbb{Q}] = \varphi(q_1)$であり、原始$q_1$乗根$e(1/q_1)$の$\mathbb{Q}$上の最小多項式は円分多項式$\Phi_{q_1}(T) \in \mathbb{Z}[T]$である（本書<!--ref:cm-fields-inert-primes#sec-43-4|第{n}章 §{n}.4-->[第43章 §43.4](./ch43-cm-fields-and-inert-primes.md#sec-43-4)<!--/ref-->参照）。また<!--ref:cm-fields-inert-primes#thm-43-3|第{n}章 定理 {n}.3-->[第43章 定理 43.3](./ch43-cm-fields-and-inert-primes.md#thm-43-3)<!--/ref--> (2)より$d \nmid q_1$は$K_{q_1}$で不分岐であるのに対し、$K$では$d$が分岐指数$2$をもつことから（<!--ref:cm-fields-inert-primes#thm-43-2|第{n}章 定理 {n}.2-->[第43章 定理 43.2](./ch43-cm-fields-and-inert-primes.md#thm-43-2)<!--/ref--> (3)）、<!--ref:cm-theta-behrend#sec-50-1|第{n}章 §{n}.1-->[第50章 §50.1](./ch50-cm-theta-and-inert-divisibility.md#sec-50-1)<!--/ref-->で$\sqrt{-d}$がこの円分体に入らないことを示した非分岐性の証明により、$K \subseteq K_{q_1}$とはなり得ない。$[K : \mathbb{Q}] = 2$ゆえ$K \cap K_{q_1} = \mathbb{Q}$である。

もし$\Phi_{q_1}(T)$が$K[T]$で非自明なモニック因子$g(T) \mid \Phi_{q_1}(T)$をもてば、$g$の複素根はすべて$K_{q_1}$に属するから$g$の各係数も$K_{q_1}$に入り、よって$K \cap K_{q_1} = \mathbb{Q}$に落ちて$\Phi_{q_1}$の$\mathbb{Q}$上既約性に反する。ゆえに$[E : K] = \deg\Phi_{q_1} = \varphi(q_1)$、すなわち$[E : \mathbb{Q}] = 2\varphi(q_1)$となる。

各$\sigma \in \Phi$に対し$\Phi_{q_1}(e(\sigma/q_1)) = 0$ゆえ、$\iota_\sigma\colon E \hookrightarrow \mathbb{C}$は$\iota_K$を保つ全$\varphi(q_1)$個の異なる埋め込みを与える。ここで$E$の自己同型$\tau_E$を$\tau_E(e(1/q_1)) = e(-1/q_1)$、$\tau_E(\sqrt{-d}) = -\sqrt{-d}$で定めると、任意の複素埋め込み$\iota\colon E \hookrightarrow \mathbb{C}$において$\iota(e(1/q_1))$は絶対値$1$で$\iota(\sqrt{-d}) = \pm i\sqrt{d}$は純虚数ゆえ、$\tau_E$は全埋め込みで通常の複素共役と$\iota \circ \tau_E = \overline{\iota}$のように可換になる。したがって固定体$E^+ := \operatorname{Fix}_E(\tau_E)$の元はすべての複素埋め込みで実数へ写るため$E^+$は総実体である。一方、$E$のどの複素埋め込みでも$\sqrt{-d}$の像は実数でないため$E$は総虚体であり、<!--ref:cm-fields-inert-primes#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref--> (2)より$E$はCM体をなす。そして$\overline{\iota_\sigma} = \iota_\sigma \circ \tau_E$は$K$上で$\overline{\iota_K} \ne \iota_K$に一致するため、$\{\iota_\sigma\}$と$\{\overline{\iota_\sigma}\}$は交わらず全$2\varphi(q_1)$個の埋め込みを尽くす。

**(4)** $q_0 \ge 18480 > 2$ゆえ$1 \not\equiv -1 \pmod{q_0}$であり、$\Phi_+ \cap \Phi_- = \emptyset$である。還元準同型$\pi\colon (\mathbb{Z}/q_1\mathbb{Z})^\times \to (\mathbb{Z}/q_0\mathbb{Z})^\times$は<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (2)より全射であり、また(2)から任意の整数$a$で$\gcd(a, q_1) = 1 \iff \gcd(a, q_0) = 1$が成り立つ。したがって$a_0 \equiv \pm 1 \pmod{q_0}$の法$q_1$の代表元$a_0 + k q_0$（$0 \le k < D_s$）はすべて$(\mathbb{Z}/q_1\mathbb{Z})^\times$に入り、$\#\Phi_+ = \#\Phi_- = \#\ker\pi = D_s$および$\varphi(q_1) = D_s\,\varphi(q_0)$を得る。$\blacksquare$

なお<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->の相手座標$-p^e\tau$は、不活性素数$p$（$\gcd(p, q_1) = 1$）に対応する算術フロベニウス作用（$e(1/q_1) \mapsto e(p/q_1),\ \sqrt{-d} \mapsto -\sqrt{-d}$）の正奇数$e$乗と内在的複素共役$\tau_E$の合成が$K$を固定して$\iota_K$を保ちつつ$e(1/q_1) \mapsto e(-p^e/q_1)$へ写すことから、$\Phi$上に$\tau \mapsto -p^e\tau \pmod{q_1}$として誘導される。

### 疎な集合の定義と衝突回数の制御

「長さ$\ell_0$の有限軌道区間に$T$の元が$3$時刻同時には入れない」という条件を定式化しよう。サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)では厳密には条件(2)のみを`New.Parameters.IsSparse`と呼び、条件(1)の$T \subseteq \Phi_-$は`New.Data.placeClass_of_mem_bPlaces`という別条件として与えられるが、本書では記述を簡潔にするためこの両条件を合わせて「疎」と呼ぶ。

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
>    \begin{aligned}
>    \tau\sigma^{-1} &\equiv \varepsilon_1 \ell^i \pmod{q_1^{(\ell)}}, \\
>    \rho\sigma^{-1} &\equiv \varepsilon_2 \ell^j \pmod{q_1^{(\ell)}}
>    \end{aligned} \tag{51.3}
>    $$
>
>    が**同時には成り立たない**。

この定義では$\ell \le L$のすべての素数に条件(2)を課しているが、$q_1^{(\ell)}$で$\ell$冪部分を除いてあるため$\ell \mid q_1$でも$\gcd(\ell, q_1^{(\ell)}) = 1$となり$\ell^i$は法$q_1^{(\ell)}$の単元になる。一方、$K$の不活性素数$p$は命題 51.1 (2)より$p \nmid q_1$すなわち$\nu_p(q_1) = 0$であるから、$q_1^{(p)} = q_1$となり元の法を一切削らずに済む<!--mn:mn-51-2-->。

::: margin mn-51-2 | 法から素数の冪を取り除く理由 | 元の法を一切削らずに済む
不活性素数$p$では$q_1^{(p)} = q_1$ですが、$\ell \mid q_1$となる素数にも同じ定義を当てはめておくと、$\ell = 2$では奇数因子$3\ell_0$が、$\ell = 3, 5, \dots$では$2$冪因子$2^{s + \nu_2(q_0)}$が$q_1^{(\ell)}$にそのまま残り、次節の位数評価を全素数$\ell \le L$へ適用できます。
:::

また$\sigma, \tau, \rho \in T$は相異を要求せず、$\varepsilon_1, \varepsilon_2 \in \{\pm 1\}$も独立に選べる点に注意しよう。この条件から不活性素数の衝突回数がどう制御されるかを確かめる。

<a id="lem-51-2"></a>
> **補題 51.2（不活性素数軌道における衝突回数の制御）**
> 定義 51.1および定義 51.2の記号のもとで、$T \subseteq \Phi_-$が上限$L$まで疎であるとする。さらに$p \le L$を$K$で不活性な素数とする（命題 51.1 (2)より$\gcd(p, q_1) = 1$である）。
>
> 1. もし$p \equiv 1 \pmod{q_0}$ならば、すべての$e \in \mathbb{N}$とすべての$\tau \in T$に対して$-p^e\tau \in \Phi_+$（よって$-p^e\tau \notin T$）が成り立ち、衝突は$1$つも起きない。
> 2. 各$\sigma \in T$に対して$1 \le i < \ell_0$かつ$-p^i\sigma \in T$となる整数$i$は高々$1$個に限られる。とくに、正奇数$1 \le e < \ell_0$にわたる衝突対の総数は
>
>    $$
>    \sum_{\substack{1 \le e < \ell_0 \\ 2 \nmid e}} \#\bigl\{\tau \in T : -p^e\tau \in T\bigr\} \le \#T
>    $$
>
>    を満たす。
> 3. 任意の正奇数$e$で$1 \le e < \ell_0/2$を満たすものを固定すると、集合$A_1 := \{\tau \in T : -p^e\tau \in T\}$は$\#A_1 \le \lfloor \#T / 2 \rfloor$を満たす。したがって少なくとも$\lceil \#T / 2 \rceil$個の座標$\tau \in T$において相手$-p^e\tau$は$T$の外にある。

**証明.** **(1)** $\tau \in T \subseteq \Phi_-$と$p \equiv 1 \pmod{q_0}$より$-p^e\tau \equiv -(1)^e(-1) = +1 \pmod{q_0}$、すなわち$-p^e\tau \in \Phi_+$である。命題 51.1 (4)の$\Phi_+ \cap \Phi_- = \emptyset$より$-p^e\tau \notin T$となる。

**(2)** $p \nmid q_1$より$q_1^{(p)} = q_1$である。ある$\sigma \in T$と$1 \le i < j < \ell_0$が$-p^i\sigma \in T$かつ$-p^j\sigma \in T$を満たしたとすれば、$\tau := -p^i\sigma \in T$、$\rho := -p^j\sigma \in T$とおいて

$$
\begin{aligned}
\tau\sigma^{-1} &\equiv -p^i \pmod{q_1}, \\
\rho\sigma^{-1} &\equiv -p^j \pmod{q_1}
\end{aligned}
$$

が（$\varepsilon_1 = \varepsilon_2 = -1$で）同時に成り立ち、定義 51.2 (2)に反する。ゆえに各$\sigma \in T$ごとに$-p^i\sigma \in T$となる$1 \le i < \ell_0$は高々$1$個しかなく、和の順序を入れ替えて

$$
\sum_{\substack{1 \le e < \ell_0 \\ 2 \nmid e}} \#\bigl\{\tau \in T : -p^e\tau \in T\bigr\} = \sum_{\tau \in T} \#\bigl\{1 \le e < \ell_0 : 2 \nmid e,\ -p^e\tau \in T\bigr\} \le \#T
$$

を得る。

**(3)** $1 \le e < \ell_0/2$とし、$A_1 := \{\tau \in T : -p^e\tau \in T\}$、$A_2 := \{-p^e\tau : \tau \in A_1\} \subseteq T$とおく。$\tau \mapsto -p^e\tau$は$\Phi$上の全単射ゆえ$\#A_2 = \#A_1$である。もし$\sigma \in A_1 \cap A_2$ならばある$\tau_0 \in A_1 \subseteq T$で$\sigma = -p^e\tau_0$と書け、さらに$\rho := -p^e\sigma = p^{2e}\tau_0 \in T$となる。このとき$i := e$、$j := 2e$は$0 < i < j < \ell_0$を満たし、

$$
\begin{aligned}
\sigma\tau_0^{-1} &\equiv -p^i \pmod{q_1}, \\
\rho\tau_0^{-1} &\equiv +p^j \pmod{q_1}
\end{aligned}
$$

が$\varepsilon_1 = -1,\ \varepsilon_2 = +1$として同時に成立し、定義 51.2 (2)が課す軌道衝突排除の条件に反する<!--mn:mn-51-3-->。よって$A_1 \cap A_2 = \emptyset$であり、$2\#A_1 = \#A_1 + \#A_2 \le \#T$より$\#A_1 \le \lfloor \#T / 2 \rfloor$、$\#(T \setminus A_1) \ge \lceil \#T / 2 \rceil$を得る。$\blacksquare$

::: margin mn-51-3 | 符号独立性の役割 | 軌道衝突排除の条件に反する
補題 51.2 (3)の証明では$\sigma\tau_0^{-1} \equiv -p^e$と$\rho\tau_0^{-1} \equiv +p^{2e}$のように符号が逆転します。定義 51.2で$\varepsilon_1, \varepsilon_2 \in \{\pm 1\}$を独立に許しておいたおかげで、$-p^e$の$2$回適用による$+p^{2e}$への衝突も排除できます。
:::

これで冒頭で見た衝突の扱いも整理できた。$p = 23$は$5 \mid q_0$で正奇数冪が$-1$にならず$\Phi_-$への制限だけで衝突が消える一方、正奇数$e$で$p^e \equiv -1 \pmod{q_0}$となって$-p^e\tau \in \Phi_-$に戻る不活性素数$p \le L$に対しても（<!--ex:behrend-iwasawa-tower#exr-51-2|問題 {n}.2-->[問題 51.2](../exercises/ex51.md#exr-51-2)<!--/ex-->参照）、補題 51.2により$2e < \ell_0$での衝突座標数は$\#T$の半数以下に抑えられる。

---

<a id="sec-51-3"></a>
## §51.3 疎な無限素点集合の明示構成

::: prereq
### 算術の基本定理と$p$-進付値$\nu_p(n)$ | <!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
整数の素因数分解の一意性と$p$-進付値$\nu_p$の加法性$\nu_p(mn) = \nu_p(m) + \nu_p(n)$。

### 乗法位数と中国剰余定理 | <!--ref:dirichlet-characters#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-37-2|補題 {n}.2-->[補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->
単元群の乗法位数$d = \operatorname{ord}(g)$の性質（$g^m = 1 \iff d \mid m$）と中国剰余定理。

### 重み付き線形関係を避ける球面構成 | <!--ref:behrend-iwasawa-tower#thm-51-1|定理 {n}.1-->[定理 51.1](#thm-51-1)<!--/ref-->
$(RH)^n \le o$のもとで大きさ$\ge H^n/(n H^2)$の集合$S \subseteq \{0, \dots, o - 1\}$を構成する定理。

### 円分レベル$q_1$と疎性条件 | <!--ref:behrend-iwasawa-tower#prop-51-1|命題 {n}.1-->[命題 51.1](#prop-51-1)<!--/ref-->・<!--ref:behrend-iwasawa-tower#def-51-2|定義 {n}.2-->[定義 51.2](#def-51-2)<!--/ref-->
$q_1 = 3\ell_0 2^s q_0$の構造、繊維$\Phi_-$、および法$q_1^{(\ell)}$での疎性条件。
:::

次に、定義 51.2を満たす大きな集合$T \subseteq \Phi_-$を明示的に構成しよう。定理 51.1が与える指数集合$S$を$(\mathbb{Z}/q_1\mathbb{Z})^\times$の部分集合$T$へ移すには、繊維$\Phi_+$に属する元$g \in \Phi_+$（一般に単元群$(\mathbb{Z}/q_1\mathbb{Z})^\times$全体の生成元とは限らない）をひとつ選び、マイナスを付けて

$$
T := \bigl\{-g^e \bmod q_1 : e \in S\bigr\} \subseteq \Phi_-
$$

と配置すればよい。

この$g$に課したい条件は$3$つある。第$1$に、$T \subseteq \Phi_-$のため$g \equiv 1 \pmod{q_0}$であること。第$2$に、$\ell = 2$の法$q_1^{(2)}$に$3\ell_0$が残るから、$g \equiv 1 \pmod{3\ell_0}$であること。第$3$に、奇数$\ell \ge 3$の法$q_1^{(\ell)}$には$2^s \cdot 2^{\nu_2(q_0)}$が残るから、そこで$g$がちょうど位数$2^s$をもつこと。この$3$条件に合う一例が

$$
g := 1 + 3\ell_0 q_0
$$

である。

### $2$進および$3$進の冪乗付値公式

元$g = 1 + 3\ell_0 q_0$の乗法位数と、$\ell = 2$および奇数$\ell \ge 3$に対する疎性排除で使う付値公式を証明しよう。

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
>    が成り立つ。とくに定義 51.1の$q_0$（$v := \nu_2(q_0) \ge 4$）と$g := 1 + 3\ell_0 q_0$に対して、$\nu_2(g - 1) = v$、$g \bmod 2^{s+v}$および$g \bmod q_1$の乗法位数はともにちょうど$2^s$であり、任意の整数$e, e' \in \mathbb{Z}_{\ge 0}$に対し
>
>    $$
>    g^e \equiv g^{e'} \pmod{2^{s+v}} \iff e \equiv e' \pmod{2^s}.
>    $$
>
> 2. **奇数$\ell \ge 3$での$\nu_2(\ell^{2i} - 1)$の分解**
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

**証明.** **(1)** まず$\nu_2(z - 1) = h \ge 2$の整数$z > 1$（$z = 1 + 2^h u$、$u$は奇数）を$2$乗すると、

$$
z^2 - 1 = (z - 1)(z + 1) = 2^{h+1} u(1 + 2^{h-1}u)
$$

となる。$h \ge 2$より$1 + 2^{h-1}u$は奇数ゆえ$\nu_2(z^2 - 1) = \nu_2(z - 1) + 1$を得る。このように二乗のたびに二進付値がひとつ増える<!--mn:mn-51-4-->。また奇数$c \in \mathbb{N}$に対しては$z^c - 1 = (z - 1)\sum_{r=0}^{c-1} z^r$で$\sum_{r=0}^{c-1} z^r \equiv c \equiv 1 \pmod 2$ゆえ$\nu_2(z^c - 1) = \nu_2(z - 1)$となる。

::: margin mn-51-4 | 二乗で付値が増える条件 | 二乗のたびに二進付値がひとつ増える
$y = 3$（$\nu_2(3 - 1) = 1$）のとき、$3 + 1 = 4 = 2^2$となるため$3^2 - 1 = 8$は付値が$2$も跳ね上がります。$\nu_2(y - 1) \ge 2$なら$y + 1 \equiv 2 \pmod 4$に固定されるため、二乗のたびに$2$-進付値が正確に$1$だけ増えます。
:::

任意の$m \in \mathbb{N}$を$m = 2^t c$（$t = \nu_2(m)$、$c$は奇数）と書けば、

$$
\nu_2(y^m - 1) = \nu_2\bigl((y^{2^t})^c - 1\bigr) = \nu_2(y^{2^t} - 1) = \nu_2(y - 1) + t = \nu_2(y - 1) + \nu_2(m)
$$

を得る（$t$に関する帰納法）。$g = 1 + 3\ell_0 q_0$では$3\ell_0$が奇数で$v = \nu_2(q_0) \ge 4$ゆえ$\nu_2(g - 1) = v \ge 4 \ge 2$となり、任意の$m \in \mathbb{N}$で

$$
g^m \equiv 1 \pmod{2^{s+v}} \iff v + \nu_2(m) \ge s + v \iff 2^s \mid m
$$

が成り立つ。よって$\operatorname{ord}_{(\mathbb{Z}/2^{s+v}\mathbb{Z})^\times}(g) = 2^s$である。さらに$q_1 = 2^{s+v} q_{\mathrm{odd}}$（$q_{\mathrm{odd}} := 3\ell_0 (q_0 / 2^v)$は奇数）と分解すると、$g \equiv 1 \pmod{q_{\mathrm{odd}}}$ゆえ法$q_{\mathrm{odd}}$での位数は$1$であり、中国剰余定理（<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (1)）から$g \bmod q_1$の乗法位数も正確に$2^s$になる。また$e, e' \in \mathbb{Z}_{\ge 0}$については対称性より$e \ge e'$としてよく、$e = e'$は自明、$e > e'$では$g^e - g^{e'} = g^{e'}(g^{e - e'} - 1)$と$\gcd(g, 2) = 1$および<!--ref:dirichlet-characters#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref--> (1)より$g^e \equiv g^{e'} \pmod{2^{s+v}} \iff e \equiv e' \pmod{2^s}$が従う。

**(2)** 奇数$\ell \ge 3$では連続する正偶数$\ell - 1,\ \ell + 1$の片方の$2$-進付値が$1$、他方が$2$以上ゆえ$\nu_2(\ell^2 - 1) = \nu_2(\ell - 1) + \nu_2(\ell + 1) \ge 3 \ge 2$となる。よって(1)を$y = \ell^2,\ m = i$に適用すれば

$$
\nu_2(\ell^{2i} - 1) = \nu_2(\ell - 1) + \nu_2(\ell + 1) + \nu_2(i)
$$

を得る。さらに連続偶数の片方の$2$-部分は$2$、他方の$2$-部分は$\ell + 1$以下、$2^{\nu_2(i)} \le i$であるから、$2^{\nu_2(\ell^{2i} - 1)} \le 2(\ell + 1)i = 2i(\ell + 1)$となる。

**(3)** $\nu_3(z - 1) = h \ge 1$の整数$z > 1$（$z = 1 + 3^h u$、$3 \nmid u$）を$3$乗すると$z^3 - 1 = 3^{h+1} u(1 + 3^h u + 3^{2h-1} u^2)$となり、$2h - 1 \ge 1$より$\nu_3(z^3 - 1) = \nu_3(z - 1) + 1$を得る。また$3 \nmid c$では$\sum_{r=0}^{c-1} z^r \equiv c \not\equiv 0 \pmod 3$ゆえ$\nu_3(z^c - 1) = \nu_3(z - 1)$である。$m = 3^t c$（$t = \nu_3(m),\ 3 \nmid c$）と$z = 4$（$\nu_3(4 - 1) = 1$）から$\nu_3(4^m - 1) = 1 + \nu_3(m)$となり、$3\ell_0 = 3^{a+1}$より$4 \bmod 3\ell_0$の位数は$\ell_0$である。$\blacksquare$

### 疎集合の明示構成定理と有限パラメータでの検算

次の定理はサーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Parameters.exists_large_isSparse`に該当する。

<a id="thm-51-2"></a>
> **定理 51.2（疎な無限素点集合の明示構成）**
> 定義 51.1の補助組$P = (q_0, d)$（$v := \nu_2(q_0) \ge 4$）のもとで、$H, n, s \in \mathbb{N}$および$L \in \mathbb{Z}_{\ge 0}$が$2$つの条件
>
> $$
> (2\ell_0 H)^n \le 2^s \qquad \text{かつ} \qquad 2\ell_0(L + 1) < 2^s \tag{51.4}
> $$
>
> を満たすとする。$R := 2\ell_0 \ge 2$、$o := 2^s$として定理 51.1が与える集合$S \subseteq \{0, 1, \dots, 2^s - 1\}$をとり、$g := 1 + 3\ell_0 q_0$を用いて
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

**証明.** **(1) 繊維条件$T \subseteq \Phi_-$と単射性.**
$g \equiv 1 \pmod{q_0}$より$\gcd(g, q_0) = 1$、命題 51.1 (2)より$\gcd(g, q_1) = 1$であるから、$e \in S$に対し$-g^e \bmod q_1 \in \Phi$かつ$-g^e \equiv -1 \pmod{q_0}$すなわち$T \subseteq \Phi_-$が成り立つ。さらに$2^{s+v} \mid q_1$であるから、$e, e' \in S \subseteq \{0, \dots, 2^s - 1\}$で$-g^e \equiv -g^{e'} \pmod{q_1}$なら$g^e \equiv g^{e'} \pmod{2^{s+v}}$、補題 51.3 (1)より$e \equiv e' \pmod{2^s}$すなわち$e = e'$となる。よって$e \mapsto -g^e \bmod q_1$は単射であり、<!--ref:behrend-iwasawa-tower#thm-51-1|定理 {n}.1-->[定理 51.1](#thm-51-1)<!--/ref--> (1)から$\#T = \#S \ge H^n/(n H^2)$を得る。

**(2) 軌道衝突の排除.**
背理法により、ある素数$\ell \le L$、$0 < i < j < \ell_0$、元$\sigma = -g^{e_1},\ \tau = -g^{e_2},\ \rho = -g^{e_3} \in T$（$e_1, e_2, e_3 \in S$）、および複号$\varepsilon_1, \varepsilon_2 \in \{\pm 1\}$に対して式`(51.3)`が同時に成り立つと仮定する。法$q_1^{(\ell)} \mid q_1$で

$$
\begin{aligned}
g^{e_2 - e_1} &\equiv \varepsilon_1 \ell^i \pmod{q_1^{(\ell)}}, \\
g^{e_3 - e_1} &\equiv \varepsilon_2 \ell^j \pmod{q_1^{(\ell)}}
\end{aligned}
$$

が成り立つ。素数$\ell$の偶奇で分ける。

- **場合1：$\ell = 2$のとき.**
  $3\ell_0 \mid q_1^{(2)}$かつ$g \equiv 1 \pmod{3\ell_0}$であるから、第$1$式より$1 \equiv \varepsilon_1 2^i \pmod{3\ell_0}$、両辺を$2$乗して$4^i \equiv 1 \pmod{3\ell_0}$を得る。補題 51.3 (3)より$\ell_0 \mid i$となり、$0 < i < \ell_0$に矛盾する。
- **場合2：奇素数$\ell \ge 3$のとき.**
  $2^{s+v} \mid q_1^{(\ell)}$であるから、上の$2$式を法$2^{s+v}$へ落として整理すると

  $$
  \begin{aligned}
  g^{e_2} &\equiv \varepsilon_1 \ell^i g^{e_1} \pmod{2^{s+v}}, \\
  g^{e_3} &\equiv \varepsilon_2 \ell^j g^{e_1} \pmod{2^{s+v}}
  \end{aligned}
  $$

  を得る。第$1$式を$2j$乗、第$2$式を$2i$乗すると符号$\varepsilon_1^{2j} = \varepsilon_2^{2i} = 1$が消え、

  $$
  \begin{aligned}
  g^{2j e_2} &\equiv \ell^{2ij} g^{2j e_1} \pmod{2^{s+v}}, \\
  g^{2i e_3} &\equiv \ell^{2ij} g^{2i e_1} \pmod{2^{s+v}}
  \end{aligned}
  $$

  となる。第$1$式に$g^{2i e_1}$、第$2$式に$g^{2j e_1}$を掛けると右辺がともに$\ell^{2ij} g^{2(i + j)e_1}$となって一致し、$g^{2j e_2 + 2i e_1} \equiv g^{2j e_1 + 2i e_3} \pmod{2^{s+v}}$を得る。$g^{2i e_1}$を約して$g^{2j e_2} \equiv g^{2(j - i)e_1 + 2i e_3} \pmod{2^{s+v}}$となり、補題 51.3 (1)より

  $$
  2j\,e_2 \equiv 2(j - i)e_1 + 2i\,e_3 \pmod{2^s}
  $$

  を得る。こうして指数の重み付き合同式に帰着できる<!--mn:mn-51-5-->。係数$\alpha := 2(j - i)$、$\alpha' := 2i$とおけば$0 < i < j < \ell_0$より$\alpha, \alpha' \in \mathbb{N}$かつ$\alpha + \alpha' = 2j < 2\ell_0 = R$であるから、<!--ref:behrend-iwasawa-tower#thm-51-1|定理 {n}.1-->[定理 51.1](#thm-51-1)<!--/ref--> (2)より$e_1 = e_2 = e_3$が従う。

  ::: margin mn-51-5 | 符号と素数冪の消去 | 指数の重み付き合同式に帰着できる
  $2j$乗と$2i$乗の組を選ぶことで、複号$\varepsilon_1, \varepsilon_2$を偶数乗で$+1$へ消去すると同時に、$\ell^{2ij}$のべきを一致させて消去しています。この操作で$e_1, e_2, e_3$の指数関係が定理 51.1の形に落ちます。
  :::

  この値を第$1$の合同式$\pmod{2^{s+v}}$へ戻すと$\varepsilon_1 \ell^i \equiv 1 \pmod{2^{s+v}}$、$2$乗して（$2^{s+1} \mid 2^{s+v}$より）$\ell^{2i} \equiv 1 \pmod{2^{s+1}}$、すなわち$\nu_2(\ell^{2i} - 1) \ge s + 1$となる。しかし補題 51.3 (2)と$i < \ell_0,\ \ell \le L$、および式`(51.4)`の後半$2\ell_0(L + 1) < 2^s$から

  $$
  2^s < 2^{s+1} \le 2^{\nu_2(\ell^{2i} - 1)} \le 2i(\ell + 1) < 2\ell_0(L + 1) < 2^s
  $$

  となり矛盾する。

以上により$T$は上限$L$まで疎である。$\blacksquare$

### 有限パラメータでの検算

次節で定める尺度式（$m$は$\sqrt{x}$以上最小の$2$冪、$r$は$x^5$以上最小の$3$冪、$2^s = m^{22}$、$k = r + 1 - m$、$t = 5r$、$L = kt$）に$x = 5$を入れて条件`(51.4)`を検算してみよう。$\sqrt{5} \approx 2.236$以上最小の$2$冪は$m = 4 = 2^2$、$5^5 = 3125$以上最小の$3$冪は$r = 3^8 = 6561$であるから、

$$
\begin{aligned}
2^s &= m^{22} = 2^{44} = 17592186044416, \\
s &= 44, \\
\ell_0 &= 3^{\lfloor \log_3 44 \rfloor + 4} = 3^7 = 2187, \\
k &= r + 1 - m = 6558, \\
t &= 5r = 32805, \\
L &= kt = 215135190
\end{aligned}
$$

となる。条件`(51.4)`の後半は

$$
2\ell_0(L + 1) = 4374 \cdot 215135191 = 941001325434 < 2^{44}
$$

と約$18.7$倍（$2^{44}/941001325434 = 18.695\dots$）の余裕をもって成り立ち、$n = 3,\ H = 5$をとれば$(2\ell_0 H)^3 = 21870^3 = 10460353203000 < 2^{44}$となって前半も満たされ、上限$L = 215135190$まで疎な集合$T \subseteq \Phi_-$（$\#T \ge 2$）が存在する。ただし、次節の定義 51.3で課される個数条件$\#T \log b \ge D_s$はここでの$x = 5$では証明しておらず、$x = 5$を次節の「十分大きな自然数$x$」として扱うわけではない。

---

<a id="sec-51-4"></a>
## §51.4 尺度と疎集合の個数

::: prereq
### 漸近記号と暗黙定数の依存関係 | <!--ref:arithmetic-abel#def-1-4|第{n}章 定義 {n}.4-->[第1章 定義 1.4](./ch01-arithmetic-and-abel-summation.md#def-1-4)<!--/ref-->
記号$\ll, \asymp, o(\cdot)$の定義、および暗黙定数がどのパラメータに依存するかを添字で明示する規約。

### 二次ひねり残差の片側帰着と閾値$X_d$ | <!--ref:dirichlet-grh#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->
$(q_0, d_0, \beta)$を固定し、各素数$d$ごとに閾値$X_d$以遠で片側上界を用いる帰着順序。

### 円分CM体$E$と根判別式$\mathrm{rd}_E$ | <!--ref:cm-theta-behrend#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-cm-theta-and-inert-divisibility.md#def-50-1)<!--/ref-->・<!--ref:cm-theta-behrend#sec-50-1|§{n}.1-->[§50.1](./ch50-cm-theta-and-inert-divisibility.md#sec-50-1)<!--/ref-->
標準エルミート空間、CM型$\Phi$、および$E$の根判別式$\mathrm{rd}_E = \lvert d_E \rvert^{1/[E:\mathbb{Q}]}$。

### 円分CM体の繊維と疎集合の構成 | <!--ref:behrend-iwasawa-tower#prop-51-1|命題 {n}.1-->[命題 51.1](#prop-51-1)<!--/ref-->・<!--ref:behrend-iwasawa-tower#thm-51-2|定理 {n}.2-->[定理 51.2](#thm-51-2)<!--/ref-->
$\#\Phi_\pm = D_s$、$\varphi(q_1) = D_s \varphi(q_0)$、および条件`(51.4)`による疎集合$T$の構成。
:::

ここからは補助組$P = (q_0, d)$と実数$\varepsilon \in (0, 1/100)$を固定し、動く自然数$x$に応じてテータリフト鎖に必要なパラメータ一式を組む。

サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)および**マイケル・ルビンスタイン**（Michael Rubinstein）[`[Rub26]`](../references/bibliography.md#bib-rub26)の短縮版解説 v1.5.15 では、後続の解析・算術評価が直接入力として受け取る一般の許容組`New.Data`と、具体的な$2$冪・$3$冪などの尺度選択のもとで条件を課す`New.Parameters.IsAdmissibleData`とが区別されている。すべての`New.Data`の定義に「最小の$2$冪・$3$冪」といった具体的な選び方が入っているわけではない。次の定義 51.3は後者の具体的な尺度選択と基本条件の組を定式化したものであり、`New.Data`がさらに要求する追加の尺度不等式群は、十分大きな$x$において同じ選択から従う別の帰結として命題 51.2の直後で個別に確かめる。

<a id="def-51-3"></a>
> **定義 51.3（許容データ）**
> 補助組$P = (q_0, d)$（$18480 \mid q_0$、素数$d \equiv q_0/2 - 1 \pmod{q_0}$、$K = \mathbb{Q}(\sqrt{-d})$）と実数$\varepsilon \in (0, \frac{1}{100})$を固定し、自然数$x \ge 2$をとる。
>
> 1. **基本尺度**：
>
>    $$
>    \begin{aligned}
>    W &:= x^{\varepsilon/6}, \\
>    x_1 &:= \lfloor \exp W \rfloor
>    \end{aligned}
>    $$
>
>    とおき、$m$を$\sqrt{x}$以上の最小の$2$冪（$m = 2^{\lceil \frac{1}{2}\log_2 x \rceil}$）、$r$を$x^5$以上の最小の$3$冪（$r = 3^{\lceil 5\log_3 x \rceil}$）と定める。これらを用いて、$s \in \mathbb{N}$および関連尺度を
>
>    $$
>    \begin{aligned}
>    2^s &:= m^{22}, & k &:= r + 1 - m, \\
>    t &:= 5r, & L &:= kt, \\
>    q_2 &:= (q_0 d)^{s + 6} &&
>    \end{aligned}
>    $$
>
>    と定める（$m$が$2$冪ゆえ$s = 22\lceil \frac{1}{2}\log_2 x \rceil \in \mathbb{N}$であり、よって$\ell_0, D_s, q_1, E, \Phi, \Phi_-$は定義 51.1により確定する）。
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
>    と表される。なお$N = \beta\overline{\beta} \in \mathbb{Q}$は$E/E^+$の相対ノルムであり、有理数体への絶対ノルム$\mathrm{N}_{E/\mathbb{Q}}(\beta) = N^{\varphi(q_1)}$ではない。

$b$を$q_1 x_1$の倍数に選んだことには$2$つの意味がある。第$1$に$q_1 x_1 \mid b$ゆえ$\Phi \setminus T$上の重み$a/x_1 = x(b/x_1)$が正整数になり、さらに$b$も$a/x_1$もともに$q_1$の倍数となる。第$2$に$x \to \infty$で$x / x_1 \to 0$が成り立つから、$\Phi \setminus T$上の重みと$T$上の重みの比$(a/x_1)/b = x/x_1$が$0$へ近づき、同時に丸め幅の比$q_1 x_1/\exp(x^\varepsilon)$も$0$へ近づく。また式`(51.6)`の$\#T \log b \ge D_s$は、疎な配置を保って大きな重み$b$を置ける場所$T$の必要な個数を確保する条件であり、式`(51.7)`に現れる$\mathrm{rd}_E = \lvert d_E \rvert^{1/n_E}$は体判別式$d_E$そのものでも尺度$r$との積でもなく単一の根判別式（[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Parameters.logLevelMin`）である。

### 尺度の漸近評価と疎集合条件`(51.5)`・`(51.6)`の証明

定義 51.3の諸条件のうち、尺度評価と条件`(51.5)`, `(51.6)`は定理 51.2から初等的に証明できる。暗黙定数が絶対定数か$q_0, \varepsilon$に依存するかを区別して示そう。

<a id="prop-51-2"></a>
> **命題 51.2（尺度の漸近評価と疎集合の個数条件の充足）**
> 定義 51.3の記号（固定した$P = (q_0, d)$と$0 < \varepsilon < \frac{1}{100}$）のもとで、次が成り立つ。
>
> 1. **基本尺度のオーダー（絶対定数による評価）**：すべての自然数$x \ge 2$に対して、
>
>    $$
>    \begin{aligned}
>    \sqrt{x} &\le m < 2\sqrt{x}, \\
>    x^5 &\le r < 3x^5, \\
>    x^{11} &\le 2^s < 2^{22} x^{11}, \\
>    L &= kt \asymp x^{10}, \\
>    \ell_0 &\ll \log x
>    \end{aligned}
>    $$
>
>    が成り立つ（ここに現れる$\asymp$と$\ll$の暗黙定数は$q_0, d, \varepsilon$のいずれにも依らない絶対定数である）。
> 2. **窓`(51.5)`と疎集合$T$の構成`(51.6)`**：十分大きなすべての自然数$x \ge X_0(q_0, \varepsilon)$に対して$\log b \in [x^\varepsilon, x^\varepsilon + 1]$が成立する。さらに次元$n$と桁上限$H$を
>
>    $$
>    \begin{aligned}
>    n &:= \left\lfloor \frac{22}{\varepsilon} \right\rfloor + 1, \\
>    H &:= \left\lfloor \frac{2^{s/n}}{2\ell_0} \right\rfloor
>    \end{aligned}
>    $$
>
>    と選べば、$n$は$\varepsilon$のみに依存する固定整数で$\frac{22}{\varepsilon} < n$を満たし、十分大きなすべての$x \ge X_0(q_0, \varepsilon)$に対して定理 51.2の仮定`(51.4)`および構成される集合$T$の個数条件$\#T \log b \ge D_s$がともに成り立つ。

**証明.** **(1)** $m$は$\sqrt{x}$以上最小の$2$冪ゆえ$\sqrt{x} \le m < 2\sqrt{x}$、$r$は$x^5$以上最小の$3$冪ゆえ$x^5 \le r < 3x^5$である。$2^s = m^{22}$に代入して$x^{11} \le 2^s < 2^{22} x^{11}$を得る。また$x \ge 2$より$m < 2\sqrt{x} \le \frac{1}{2}x^5 \le \frac{r}{2}$（$x^{9/2} \ge 2^{9/2} > 4$）であるから$\frac{r}{2} < k = r + 1 - m \le r$となり、$t = 5r$と合わせて$\frac{5}{2}x^{10} < L = kt < 45 x^{10}$すなわち$L \asymp x^{10}$を得る。さらに$2^s < 2^{22}x^{11}$より$s < 22 + 11\log_2 x < 48\log x$であるから、命題 51.1 (1)より$\ell_0 \le 81 s < 3888\log x \ll \log x$となる。

**(2)** まず式`(51.5)`を示す。$b$の最小性から$\exp(x^\varepsilon) < b \le \exp(x^\varepsilon) + q_1 x_1$である。(1)と命題 51.1 (1)より$q_1 = 3\ell_0 2^s q_0 \ll q_0 x^{11}\log x$、かつ$x_1 \le \exp W = \exp(x^{\varepsilon/6})$ゆえ、

$$
\frac{q_1 x_1}{\exp(x^\varepsilon)} \ll q_0\, x^{11}(\log x) \exp(W - x^\varepsilon)
$$

を得る。十分大きな$x$では$x^\varepsilon - x^{\varepsilon/6} \ge \frac{1}{2}x^\varepsilon$が成り立ち、$\exp(W - x^\varepsilon) = \exp(x^{\varepsilon/6} - x^\varepsilon)$は任意の固定した$A > 0$に対して$x^{-A}$より速く$0$に近づくため、右辺は$x \to \infty$で$0$に収束する。よって十分大きな$x$で$q_1 x_1 < (e - 1)\exp(x^\varepsilon)$、すなわち$\log b \in [x^\varepsilon, x^\varepsilon + 1]$が成り立つ。

次に条件`(51.4)`を確かめる。$n = \lfloor 22/\varepsilon \rfloor + 1 > 22/\varepsilon > 2200$に対し、(1)より$\frac{2^{s/n}}{2\ell_0} \gg \frac{x^{11/n}}{\log x} \xrightarrow{x \to \infty} +\infty$であるから、十分大きな$x$で$\frac{2^{s/n}}{2\ell_0} \ge 2$となり、$H \ge 1$かつ

$$
\frac{2^{s/n}}{4\ell_0} \le H \le \frac{2^{s/n}}{2\ell_0}
$$

を満たす。右側を$n$乗すれば$(2\ell_0 H)^n \le 2^s$であり、また(1)から$2\ell_0(L + 1) \ll x^{10}\log x$に対し$2^s \ge x^{11}$ゆえ、十分大きな$x$で$2\ell_0(L + 1) < 2^s$も成り立つ。

よって<!--ref:behrend-iwasawa-tower#thm-51-2|定理 {n}.2-->[定理 51.2](#thm-51-2)<!--/ref-->が適用でき、得られる疎集合$T \subseteq \Phi_-$は$\#T \ge H^{n-2}/n$を満たす。$\log b \ge x^\varepsilon$、$D_s = 3\ell_0 2^s$、および$2^s < 2^{22} x^{11}$を用いると、

$$
\begin{aligned}
\frac{\#T \log b}{D_s}
&\ge \frac{x^\varepsilon}{3n \ell_0 2^s} \left(\frac{2^{s/n}}{4\ell_0}\right)^{n-2} \\
&= \frac{16}{3n \cdot 4^n}\,\frac{\ell_0}{\ell_0^n}\,\frac{x^\varepsilon}{(2^s)^{2/n}} \\
&> \frac{16}{3n \cdot 4^n \cdot 2^{44/n}}\,\frac{x^{\varepsilon - 22/n}}{\ell_0^{n-1}}
\end{aligned}
$$

となる。$\delta := \varepsilon - \frac{22}{n} > 0$は$\varepsilon$のみによる正定数、$\ell_0^{n-1} \ll_\varepsilon (\log x)^{n-1}$は対数の固定べきであるため、右辺は$x \to \infty$で$+\infty$へ発散する。ゆえに十分大きなすべての$x \ge X_0(q_0, \varepsilon)$に対して$\#T \log b \ge D_s$が成り立つ。$\blacksquare$

### `New.Data`の追加尺度条件

[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data`では、補助組$P = (q_0, d)$のみに依存する定数$c(P) > 0$（`P.constantBound`）とともに、次の$6$つの追加尺度条件が要請される：

$$
\begin{aligned}
10^{12} c(P) &\le \log\log b, & 100\log\log b &\le \log x, \\
x^{10^6} &\le x_1, & x_1^{10^6} &\le b, \\
(\log x_1)^6 &\le \log b, & s &\le 32\log x.
\end{aligned}
$$

これらはいずれも定義 51.3の尺度選択と命題 51.2から、十分大きな$x$に対して次のように従う：
- **$s \le 32\log x$**：命題 51.2 (1)の$2^s < 2^{22}x^{11}$から$s < 22 + \frac{11}{\log 2}\log x$であり、$\frac{11}{\log 2} \approx 15.87 < 32$ゆえ十分大きな$x$で成り立つ。
- **$(\log x_1)^6 \le \log b$**：$1 \le x_1 = \lfloor \exp W \rfloor \le \exp W$（$W = x^{\varepsilon/6}$）より$0 \le \log x_1 \le x^{\varepsilon/6}$、$6$乗して$(\log x_1)^6 \le x^\varepsilon < \log b$（$b > \exp(x^\varepsilon)$）が従う。
- **$x^{10^6} \le x_1$および$x_1^{10^6} \le b$**：十分大きな$x$では$x_1 > \exp W - 1 > \exp(W - 1)$かつ$10^6 \log x \le x^{\varepsilon/6} - 1 < \log x_1$、さらに$10^6 \log x_1 \le 10^6 x^{\varepsilon/6} \le x^\varepsilon \le \log b$となるから双方成り立つ。
- **$10^{12} c(P) \le \log\log b$および$100\log\log b \le \log x$**：式`(51.5)`より十分大きな$x$（$x^\varepsilon \ge 1$）で$x^\varepsilon \le \log b \le x^\varepsilon + 1 \le 2x^\varepsilon$、よって$\varepsilon\log x \le \log\log b \le \varepsilon\log x + \log 2$が成り立つ。左側から十分大きな$x$で$10^{12} c(P) \le \varepsilon\log x \le \log\log b$が従い、右側から仮定$0 < \varepsilon < \frac{1}{100}$（すなわち$100\varepsilon < 1$）により十分大きな$x$で$100\log\log b \le 100\varepsilon\log x + 100\log 2 \le \log x$が従う。

なお、命題 51.2の閾値$X_0$は$q_0$と$\varepsilon$に依存して決まるが、次節の素数窓で法$q_2 = (q_0 d)^{s+6}$を扱う際に$d$への依存が入る。この順序は、<!--ref:dirichlet-grh#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->が固定した$\beta > \frac{1}{2}$に対して剰余類$d \equiv d_0 \pmod{q_0}$の各素数$d$ごとに閾値$X_d$が異なってよいことと整合する。ただし$\varepsilon$は本章で導入したパラメータであり、定理 41.3には現れない。

---

<a id="sec-51-5"></a>
## §51.5 分解素数と窓

::: prereq
### 有限群の位数とラグランジュの定理 | <!--ref:dirichlet-characters#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref-->
有限加法群$G$における任意の元の位数（$\#G$倍が$0$になること）。

### 虚$2$次体の整基底・イデアル分解と絶対ノルム | <!--ref:number-fields#lem-42-2|第{n}章 補題 {n}.2-->[第42章 補題 42.2](./ch42-number-fields-and-inert-primes.md#lem-42-2)<!--/ref-->・<!--ref:number-fields#thm-42-1|定理 {n}.1-->[定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->・<!--ref:number-fields#thm-42-2|定理 {n}.2-->[定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref-->
$K = \mathbb{Q}(\sqrt{-d})$の整基底$(1, \omega)$、剰余環の有限性、素イデアル分解と絶対ノルムの乗法性。

### 虚$2$次体と円分体の素数分解法則 | <!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-3|定理 {n}.3-->[定理 43.3](./ch43-cm-fields-and-inert-primes.md#thm-43-3)<!--/ref-->
$p \equiv 1 \pmod d$の$K$での分解、および$p \equiv 1 \pmod{q_1}$の円分体$K_{q_1}$での完全分解。

### ガウス数体$\mathbb{Q}(i)$の二平方和公式 | <!--ref:dedekind-hecke#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dedekind-zeta-and-hecke-l-functions.md#thm-44-2)<!--/ref-->
ヤコビの二平方和公式$r_2(N) = 4\sum_{a \mid N}\chi_{-4}(a)$。

### 許容データの定義と尺度評価 | <!--ref:behrend-iwasawa-tower#def-51-3|定義 {n}.3-->[定義 51.3](#def-51-3)<!--/ref-->・<!--ref:behrend-iwasawa-tower#prop-51-2|命題 {n}.2-->[命題 51.2](#prop-51-2)<!--/ref-->
基本尺度・$q_2$・窓`(51.7)`、および尺度評価と`(51.5)`, `(51.6)`の充足。
:::

最後に、定義 51.3の残る条件(3), (4)——分解素数対$p_0, p_1$と相対ノルム$M = \alpha\overline{\alpha}$、および窓素数$N = \beta\overline{\beta}$の存在——を示し、許容データ全体の存在定理を確立しよう。

### 分解素数の積と窓素数のノルム表示

まずは素数が見つかれば初等的に閉じる代数部分を先に押さえる。$K = \mathbb{Q}(\sqrt{-d})$ではイデアル類数が$1$とは限らないため、個々の分解素数$p$を単独で$p = \alpha_0\overline{\alpha}_0$と書けるとは限らない。しかし、次のように$K$の整基底と鳩の巣原理だけで、相異なる分解素数$h + 1$個から必ず積が単項になる$2$個を選び出せる（これは[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Parameters.exists_prime_pair_norm`内の論法を、一般のイデアル類群の有限性を使わずに具体化したものである）。

1. **有界ノルムの整イデアル$J$による因数切り出し**
   <!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref--> (2)より$\mathcal{O}_K$は整基底$(1, \omega)$（$\omega = \frac{1 + \sqrt{-d}}{2}$）をもつ。定数$C_K := (1 + \lvert\iota_K(\omega)\rvert)^2$とおく（$d$のみに依存）。
   $K$で$p\mathcal{O}_K = \mathfrak{p}\overline{\mathfrak{p}}$（$\mathrm{N}(\mathfrak{p}) = p$）と分解する素数$p$に対し、上の素イデアル$\mathfrak{p}$をひとつ選ぶ。整数対$(u, v)$（$0 \le u, v \le \lfloor\sqrt{p}\rfloor$）の個数は$(\lfloor\sqrt{p}\rfloor + 1)^2 > p = \#(\mathcal{O}_K/\mathfrak{p})$であるから、$u + v\omega$を$\mathfrak{p}$で還元すると鳩の巣原理により同じ剰余類に落ちる相異なる$2$組$(u_1, v_1) \ne (u_2, v_2)$が見つかる。
   このとき差$\gamma := (u_1 - u_2) + (v_1 - v_2)\omega \in \mathcal{O}_K$は$\gamma \ne 0$かつ$\gamma \in \mathfrak{p}$を満たし、$\lvert\iota_K(\gamma)\rvert \le \sqrt{p}(1 + \lvert\iota_K(\omega)\rvert)$である。したがって<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (1)–(3)と定理 42.1 (1)より、$\gamma\mathcal{O}_K = \mathfrak{p}J$となる非零整イデアル$J \subseteq \mathcal{O}_K$が存在し、

   $$
   p\,\mathrm{N}(J) = \mathrm{N}(\mathfrak{p})\,\mathrm{N}(J) = \mathrm{N}(\gamma\mathcal{O}_K) = \lvert\iota_K(\gamma)\rvert^2 \le p\,C_K
   $$

   すなわち$1 \le \mathrm{N}(J) \le C_K$が成り立つ。
2. **候補イデアルの有限性と積の単項化**
   指数$n := \mathrm{N}(J) = \#(\mathcal{O}_K/J)$の加法商群$\mathcal{O}_K/J$では<!--ref:dirichlet-characters#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref--> (1)より任意の元の$n$倍が$0$になるから$n\mathcal{O}_K \subseteq J$であり、<!--ref:number-fields#lem-42-2|第{n}章 補題 {n}.2-->[第42章 補題 42.2](./ch42-number-fields-and-inert-primes.md#lem-42-2)<!--/ref--> (1)より各$n \le \lfloor C_K \rfloor$ごとに$n\mathcal{O}_K$を含む整イデアルは有限個に限られる。よって$\mathrm{N}(J) \le C_K$を満たす非零整イデアル$J \subseteq \mathcal{O}_K$の候補数$h = h(d) \in \mathbb{N}$は有限である。

   したがって$K$で分解する相異なる$h + 1$個の素数があれば、鳩の巣原理によりそのうちの相異なる二つの素数が同じ整イデアルを共有する<!--mn:mn-51-6-->。

   ::: margin mn-51-6 | 共通の剰余因子による単項化 | 二つの素数が同じ整イデアルを共有する
   $K$の類数が$1$とは限らないため、素数$p_0$単独では$p_0 = \alpha_0\overline{\alpha}_0$と書けるとは限りません（<!--ref:cm-fields-inert-primes#sec-43-2|第{n}章 §{n}.2-->[第43章 §43.2](./ch43-cm-fields-and-inert-primes.md#sec-43-2)<!--/ref-->の$\mathbb{Z}[\sqrt{-5}]$の例）。しかし同じ整イデアル$J$を共有する$2$素数を選べば$\mathfrak{p}_0\overline{\mathfrak{p}}_1$が単項イデアルになります。
   :::

   その$2$素数を$p_0 \ne p_1$、選んだ素イデアルを$\mathfrak{p}_0, \mathfrak{p}_1$、共通の整イデアルを$J$とすると、ある$\gamma_0, \gamma_1 \in \mathcal{O}_K \setminus \{0\}$に対して$\gamma_0\mathcal{O}_K = \mathfrak{p}_0 J$かつ$\gamma_1\mathcal{O}_K = \mathfrak{p}_1 J$が成り立つ。ここで$p_1\mathcal{O}_K = \mathfrak{p}_1\overline{\mathfrak{p}}_1$を掛けると

   $$
   (p_1\gamma_0)\mathcal{O}_K = \mathfrak{p}_1\overline{\mathfrak{p}}_1\mathfrak{p}_0 J = (\mathfrak{p}_0\overline{\mathfrak{p}}_1)(\gamma_1\mathcal{O}_K)
   $$

   より$p_1\gamma_0 \in \gamma_1\mathcal{O}_K$すなわち$\alpha := \frac{p_1\gamma_0}{\gamma_1} \in \mathcal{O}_K \setminus \{0\}$となり、定理 42.2 (1)で$\gamma_1\mathcal{O}_K$を消去して$\mathfrak{p}_0\overline{\mathfrak{p}}_1 = \alpha\mathcal{O}_K$を得る。絶対ノルムをとれば

   $$
   \alpha\overline{\alpha} = \mathrm{N}(\alpha\mathcal{O}_K) = \mathrm{N}(\mathfrak{p}_0)\,\mathrm{N}(\overline{\mathfrak{p}}_1) = p_0 p_1 = M
   $$

   が従う。

3. **法$q_2^2$での分解条件と$N = \beta\overline{\beta}$**
   $q_1 = 2^s 3^{\lfloor\log_3 s\rfloor + 5} q_0$において$\lfloor\log_3 s\rfloor \le s$かつ$6 \mid q_0$であるから、$q_1 \mid q_0^{s + 6} \mid (q_0 d)^{s + 6} = q_2$であり、また明らかに$d \mid q_2$である。ゆえに$p \equiv 1 \pmod{q_2^2}$を満たす素数$p$は$p \equiv 1 \pmod{q_1}$かつ$p \equiv 1 \pmod d$（奇素数）を満たし、<!--ref:cm-fields-inert-primes#thm-43-3|第{n}章 定理 {n}.3-->[第43章 定理 43.3](./ch43-cm-fields-and-inert-primes.md#thm-43-3)<!--/ref--> (2)および<!--ref:cm-fields-inert-primes#cor-43-1|系 {n}.1-->[系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref--> (1)より円分体$K_{q_1}$と$K$の双方で完全分解する。
   さらに素数$N \equiv 1 \pmod{q_2^2}$では$4 \mid 16 \mid q_0 \mid q_2$より$N \equiv 1 \pmod 4$となるため、<!--ref:dedekind-hecke#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dedekind-zeta-and-hecke-l-functions.md#thm-44-2)<!--/ref--> (3)（ヤコビの二平方和公式）により

   $$
   r_2(N) = 4\bigl(\chi_{-4}(1) + \chi_{-4}(N)\bigr) = 4(1 + 1) = 8 > 0
   $$

   が成り立ち、$N = u^2 + v^2$を満たす整数$u, v \in \mathbb{Z}$が存在する。$4 \mid q_1$より$i = e(1/4) \in \mathcal{O}_E$であり$\tau_E(i) = -i$ゆえ、$\beta := u + iv \in \mathcal{O}_E$とおけば$\beta\overline{\beta} = u^2 + v^2 = N$を得る。

### 対数窓における素数存在と許容データの存在定理

あとは$p \equiv 1 \pmod{q_2^2}$を満たす素数を短い対数窓から取り出すだけである。ここではサーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の定理`New.exists_prime_modEq_one_log_mem`が**ドナルド・ニューマン**（Donald J. Newman）の積分路法で直接証明している次の帰結を本書では証明せずそのまま用いる：
「$4 \mid m_0 > 0$および$A \ge 1$を固定した自然数とするとき、十分大きなすべての実数$W$について、自然数$a_0 > 1$と実数$U$が$m_0^{a_0} \le W^A$かつ$W \le U \le W^A$を満たすならば、$p \equiv 1 \pmod{m_0^{a_0}}$かつ$\log p \in [U, U + W]$を満たす素数$p$が存在する。」

この命題と命題 51.2、<!--ex:behrend-iwasawa-tower#exr-51-4|問題 {n}.4-->[問題 51.4](../exercises/ex51.md#exr-51-4)<!--/ex-->、および上の初等議論を合わせることで、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.eventually_exists_data`に対応する次の定理が導かれる（§51.4で確かめた`New.Data`の追加尺度条件も同時に成り立つ）。

<a id="thm-51-3"></a>
> **定理 51.3（十分大きな自然数$x$に対する許容データの存在）**
> 補助組$P = (q_0, d)$（$18480 \mid q_0$、素数$d \equiv q_0/2 - 1 \pmod{q_0}$）および実数$\varepsilon \in (0, \frac{1}{100})$を固定する。このときある閾値$X_1 = X_1(P, \varepsilon) \in \mathbb{N}$が存在して、すべての自然数$x \ge X_1$に対し、定義 51.3のすべての条件（ならびに`New.Data`の追加尺度条件）を満たす許容データが存在する。

**証明.** 命題 51.2 (2)および§51.4の追加尺度条件は、固定した$(P, \varepsilon)$のもとで十分大きなすべての$x$で満たされる。$W = x^{\varepsilon/6}$、$m_0 := q_0 d$（$4 \mid 16 \mid q_0$より$4 \mid m_0 > 0$は固定）、$a_0 := 2(s + 6) > 1$とおくと$m_0^{a_0} = q_2^2$である。

**ステップ1（$W$の共通べき指数$A$の選択）.**
命題 51.2 (1), (2)より十分大きな$x$で$\log b \in [x^\varepsilon, x^\varepsilon + 1]$および$s \le 32\log x$が成り立つから、$q_2^2 = (q_0 d)^{2(s + 6)}$と$11\log b$はともに$x = W^{6/\varepsilon}$の固定べき（$P, \varepsilon$のみに依存する指数）で上から抑えられる。さらに$p_0, p_1 \in [b^{10}, b^{11}]$に対する$M = p_0 p_1 \in [b^{20}, b^{22}]$を式`(51.7)`へ代入すると、根判別式$\mathrm{rd}_E = \lvert d_E \rvert^{1/n_E}$が$0 \le \log\mathrm{rd}_E \le \log(n_E^2 d) \ll_{q_0, d} \log x$にとどまることから（<!--ex:behrend-iwasawa-tower#exr-51-4|問題 {n}.4-->[問題 51.4](../exercises/ex51.md#exr-51-4)<!--/ex-->）、

$$
\log N_- \asymp_{q_0, d, \varepsilon} x^{1/2 + \varepsilon}
$$

が成り立つ。よってこれも$W = x^{\varepsilon/6}$の固定べきで抑えられるため、十分大きな固定自然数$A = A(P, \varepsilon) \in \mathbb{N}$をひとつ選べば、十分大きなすべての$x$で

$$
\begin{aligned}
q_2^2 &\le W^A, \\
11\log b &\le W^A, \\
\log N_- &\le W^A
\end{aligned}
$$

が同時に成立する。

**ステップ2（分解素数対$p_0, p_1$と$M = \alpha\overline{\alpha}$）.**
上の初等議論で$d$のみから定まった固定自然数$h = h(d) \in \mathbb{N}$に対し、

$$
U_i := 10\log b + 2i W \qquad (i = 0, 1, \dots, h)
$$

とおく。$W > 0$より$h + 1$個の区間$[U_i, U_i + W]$は互いに交わらない。十分大きな$x$では$(2h + 1)W = (2h + 1)x^{\varepsilon/6} \le x^\varepsilon \le \log b$ゆえ全区間が$[10\log b, 11\log b]$に収まり、$W \le 10 x^\varepsilon \le U_i \le 11\log b \le W^A$も満たされる。したがって`New.exists_prime_modEq_one_log_mem`を各$U = U_i$に適用すると、$p^{(i)} \equiv 1 \pmod{q_2^2}$かつ$p^{(i)} \in [b^{10}, b^{11}]$を満たす互いに相異なる$h + 1$個の素数$p^{(0)}, \dots, p^{(h)}$（すべて$K$で分解）が得られ、上の鳩の巣議論により相異なる$p_0, p_1 \in [b^{10}, b^{11}]$と$\alpha \in \mathcal{O}_K$で$M = p_0 p_1 = \alpha\overline{\alpha}$となる組がとれる。

**ステップ3（窓素数$N$と$N = \beta\overline{\beta}$）.**
この$M$に対する$\log N_- \asymp_{q_0, d, \varepsilon} x^{1/2 + \varepsilon}$は十分大きな$x$で$W \le \log N_- \le W^A$を満たすため、`New.exists_prime_modEq_one_log_mem`を$U = \log N_-$に適用すると$N \equiv 1 \pmod{q_2^2}$かつ$\log N \in [\log N_-, \log N_- + W]$となる素数$N$が存在する。ここで$\log b \ge x^\varepsilon$より$W = x^{\varepsilon/6} \le x^{\varepsilon/2} \le \sqrt{\log b}$ゆえ$\log N \in [\log N_-, \log N_- + \sqrt{\log b}]$が成り立つ（また$\log N \gg_{q_0, d, \varepsilon} x^{1/2 + \varepsilon}$である一方、$\log p_i \le 11\log b \ll x^\varepsilon$より十分大きな$x$で$N > p_0, p_1$であり、$p_0, p_1, N$の$3$素数は円分体$K_{q_1}$と$K$で分解する）。そして$N \equiv 1 \pmod{q_2^2}$と$r_2(N) = 8$から$N = \beta\overline{\beta}$（$\beta \in \mathcal{O}_E$）を得る。$\blacksquare$

以上により、$\Phi_+$の元$g = 1 + 3\ell_0 q_0$から組んだ疎集合$T = \{-g^e \bmod q_1 : e \in S\} \subseteq \Phi_-$を中心に、すべての不活性素数$p \le L$を同時に扱える一組の許容データが、十分大きなすべての$x$に対して用意できた。

---

<a id="sec-51-6"></a>
## §51.6 演習問題

---

<a id="col-51-01"></a>
::: info 章末余白コラム：80年後の再登場——ベーレントの球面と二つの構成
#### 1. 1946年のベーレントと「$3$項等差数列の壁」

1936年、**パウル・エルデシュ**（Paul Erdős）と**パール・トゥラーン**（Pál Turán）は、長さ$3$の等差数列を含まない$\{1, \dots, N\}$の部分集合の最大の大きさを問う問題を提起した[`[ET36]`](../references/bibliography.md#bib-et36)。1946年にベーレントが*Proceedings of the National Academy of Sciences*誌に発表したわずか$2$ページの論文[`[Beh1946]`](../references/bibliography.md#bib-beh1946)（pp. 331–332）は、球面の狭義凸性と$B$-進符号化だけで$N\exp(-c\sqrt{\log N})$型の大きさの集合が取れることを示した（系 51.1はその簡易版である）。この下界は、任意の固定された$\delta > 0$に対し十分大きな$N$で$N^{1 - \delta}$を超える。

その後2006年のシャピラ[`[Shapira06]`](../references/bibliography.md#bib-shapira06)などにより、係数の和が$0$の整数係数線形方程式の、非自明な解を避ける集合にもベーレント型の構成が研究された。

#### 2. 80年後の再登場と、原版・短縮版における構成の対比

ベーレントの発表から80年後の2026年、**レヴェント・アルポゲ**（Levent Alpöge）の概説ノート[`[Alp26]`](../references/bibliography.md#bib-alp26)（`remark.pdf` item 19）および形式証明を逆向きに監査した**レオニダス・アスキアナキス**（Leonidas Askianakis）の論文[`[Ask26]`](../references/bibliography.md#bib-ask26)の冒頭§1が記す通り、原版の証明における**岩澤塔**（Iwasawa tower）の選択に1946年のベーレントの構成が用いられた。不活性素数の軌道が同じ重みの座標に繰り返し入って可除性を打ち消し合うのを防ぐため、80年前の組合せ論の古典的技法が保型形式のただ中へ呼び戻されたのである。

ただし、原版[`[Alp26]`](../references/bibliography.md#bib-alp26)の補助体構成と、本章で解説したサーナウ短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（およびルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26)）の構成は同一ではない。短縮版では具体的な円分CM体$E = K(e(1/q_1))$（$q_1 = 3\ell_0 2^s q_0$）の上で、$\Phi_+$の元$g = 1 + 3\ell_0 q_0$を用いて$T = \{-g^e \bmod q_1 : e \in S\} \subseteq \Phi_-$を直接構成しているのに対し、原版では岩澤塔の選択に基づく別の補助構成がとられており、両者の体の取り方や数値パラメータは区別して扱う必要がある。
:::
