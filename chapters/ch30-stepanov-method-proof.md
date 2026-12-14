# 第<!--chnum:stepanov-->30<!--/chnum-->章 ステパノフ法の完全証明——「高い重複度」と「次数の上界」で平方根の壁を破る

<!--ch:congruence-zeta-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)<!--/ch-->で私たちは、有限体上の曲線$y^2 = f(x)$の有理点個数に対する平方根誤差$\lvert N_n - (q^n + 1)\rvert \le 2g q^{n/2}$が、合同ゼータ関数版のリーマン予想と同値であることを確かめた。続いて<!--ch:hasse-derivatives-->[第29章](./ch29-character-sums-and-hasse-derivatives.md)<!--/ch-->では、点個数と二次指標和$S(f) = \sum_{x \in \mathbb{F}_q} \chi_2(f(x))$を結ぶ表示式、および標数$p$でも高階微分が消滅しないハッセ微分作用素$D^{(k)}$を準備した。

本章ではいよいよ、これらの道具をすべて結び合わせて**ステパノフ法**（Stepanov's method）による証明を完結させる。対象とするのは、奇素数冪$q = p^r$（$p$は奇素数、$r \in \mathbb{N}$）と次数$d \ge 1$の無平方多項式$f \in \mathbb{F}_q[X]$が定める**奇標数の二重被覆**$y^2 = f(x)$の滑らかな射影モデル$C/\mathbb{F}_q$（種数$g = \lfloor(d-1)/2\rfloor$）である。なお、一般に「超楕円曲線」は種数$g \ge 2$（すなわち$d \ge 5$）の曲線を指し、$d = 1, 2$は種数$0$、$d = 3, 4$は種数$1$の楕円曲線にあたるため、本章では$d \ge 1$全体を指して「奇標数の二重被覆」と呼ぶ。

本章の証明範囲と論理の分担をあらかじめ明記しておく。

1. 補助多項式$P(X)$の構成と重複度条件の確立（<!--ref:stepanov#sec-30-1|§{n}.1-->[§30.1](#sec-30-1)<!--/ref-->）。
2. $P(X)$の非恒等零性の検証（拡大体の単根$\alpha$における$\bmod\, q$次数分離）と、$\lvert N_1^{\mathrm{aff}} - q\rvert = \lvert S(f)\rvert \le (8d + 6)\sqrt{q}$の証明（<!--ref:stepanov#sec-30-2|§{n}.2-->[§30.2](#sec-30-2)<!--/ref-->）。
   ここでは合同ゼータ関数の有理性や関数等式（<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->）を仮定せず、線形代数とハッセ微分のみで完結する。
3. 拡大体$\mathbb{F}_{q^n}$への一様適用と<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->の結合による曲線版リーマン予想とハッセ＝ヴェイユ境界$\lvert N_n - (q^n + 1)\rvert \le 2g q^{n/2}$の証明（<!--ref:stepanov#sec-30-3|§{n}.3-->[§30.3](#sec-30-3)<!--/ref-->；標数$2$の曲線や一般の代数曲線は本章の証明範囲に含めない）。

歴史上の位置づけも区別しておく。1969年に**セルゲイ・ステパノフ**（Sergei Stepanov）が発表した原論文（[`[Ste1969]`](../references/bibliography.md#bib-ste1969)）は有限素体$\mathbb{F}_p$上の構成であり、1973年の**エンリコ・ボンビエリ**（Enrico Bombieri）のブルバキ・セミナー講演録（[`[Bom1973]`](../references/bibliography.md#bib-bom1973), pp. 234–235）は、ステパノフの特殊例と**W. シュミット**（W. Schmidt）の一般の場合に触れたうえで、微分を避ける方法を示している。これに対し本章では、2ブロック型の補助多項式$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$と明示定数$(8d + 6)$による<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref-->までが学部線形代数とハッセ微分のみで完結する**本書の初等的再構成**（原論文の定数や構成法そのものではない）であり、鋭い境界を導く<!--ref:stepanov#thm-30-3|定理 {n}.3-->[定理 30.3](#thm-30-3)<!--/ref--> (2)は<!--ch:congruence-zeta-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)<!--/ch-->で引用した合同ゼータ関数の有理性・関数等式（<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->）に依存する。

---

<a id="sec-30-1"></a>
## §30.1 補助多項式$P(X)$の構成と高い重複度条件

::: prereq
### 有限体上の連立1次方程式とフロベニウス固定点 | <!--ref:finite-fields#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref-->・<!--ref:frobenius-function-field#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-frobenius-and-polynomial-zeta.md#thm-27-1)<!--/ref-->
体$\mathbb{F}_q$上の同次連立1次方程式において未知数の個数が方程式の本数を上回れば非自明解が存在すること、および$x \in \mathbb{F}_q$が$x^q = x$と同値であること。

### 整数値二次指標とオイラーの規準 | <!--ref:hasse-derivatives#def-29-1|第{n}章 定義 {n}.1-->[第29章 定義 29.1](./ch29-character-sums-and-hasse-derivatives.md#def-29-1)<!--/ref-->・<!--ref:hasse-derivatives#lem-29-1|第{n}章 補題 {n}.1-->[第29章 補題 29.1](./ch29-character-sums-and-hasse-derivatives.md#lem-29-1)<!--/ref-->
奇素数冪$q$と$e := (q - 1)/2$に対し、$\chi_2(a) \cdot 1_{\mathbb{F}_q} = a^e$（$a \in \mathbb{F}_q$）が成り立つこと、および$\mathbb{F}_q$の元の分類個数$R_0, R_+, R_-$と指標和表示$N_1^{\mathrm{aff}} = q + S(f)$（<!--ref:hasse-derivatives#thm-29-1|第{n}章 定理 {n}.1-->[第29章 定理 29.1](./ch29-character-sums-and-hasse-derivatives.md#thm-29-1)<!--/ref-->）。

### ハッセ微分・重複度判定・補助多項式$U_k$ | <!--ref:hasse-derivatives#def-29-2|第{n}章 定義 {n}.2-->[第29章 定義 29.2](./ch29-character-sums-and-hasse-derivatives.md#def-29-2)<!--/ref-->・<!--ref:hasse-derivatives#thm-29-2|第{n}章 定理 {n}.2-->[第29章 定理 29.2](./ch29-character-sums-and-hasse-derivatives.md#thm-29-2)<!--/ref-->・<!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref-->・<!--ref:hasse-derivatives#lem-29-3|第{n}章 補題 {n}.3-->[第29章 補題 29.3](./ch29-character-sums-and-hasse-derivatives.md#lem-29-3)<!--/ref-->
積の公式、$0 \le k < q$に対する$D^{(k)}(A B^q) = (D^{(k)}A)B^q$、重複度$m$と$D^{(k)}P(x) = 0$（$0 \le k < m$）の同値性、および$f^k D^{(k)}(f^e) = f^e U_k$（$U_k = 0$または$\deg U_k \le k(d - 1)$）の成立。
:::

なぜ有限体$\mathbb{F}_q$上で二次指標和$S(f) = \sum_{x \in \mathbb{F}_q} \chi_2(f(x))$の大きさを$O_d(\sqrt{q})$で抑えることができるのだろうか。まず基礎体$\mathbb{F}_q$を、$f(x)$の値の種類によって次の3つの互いに素な部分集合へ分割しよう：

$$
\begin{aligned}
\mathcal{X}_0 &:= \{x \in \mathbb{F}_q : f(x) = 0\}, \\
\mathcal{X}_+ &:= \{x \in \mathbb{F}_q : \chi_2(f(x)) = +1\}, \\
\mathcal{X}_- &:= \{x \in \mathbb{F}_q : \chi_2(f(x)) = -1\}.
\end{aligned}
$$

それぞれの要素数を$Z := \#\mathcal{X}_0 = R_0$、$N_+ := \#\mathcal{X}_+ = R_+$、$N_- := \#\mathcal{X}_- = R_-$（<!--ref:hasse-derivatives#thm-29-1|第{n}章 定理 {n}.1-->[第29章 定理 29.1](./ch29-character-sums-and-hasse-derivatives.md#thm-29-1)<!--/ref-->の$R_0, R_+, R_-$と同じ量）とおけば、$S(f) = N_+ - N_-$であり、$N_+ + N_- = q - Z$より

$$
S(f) = 2N_+ - q + Z, \qquad -S(f) = 2N_- - q + Z
$$

が成り立つ。したがって、もし符号$\sigma \in \{+1, -1\}$を1つ固定するごとに$N_\sigma \le \frac{q}{2} + O_d(\sqrt{q})$という上界を示せれば、両符号合わせて$\lvert S(f)\rvert \ll_d \sqrt{q}$が得られる。

そのために必要なのは、**$\mathcal{X}_\sigma$のすべての元$x$を同時に高い重複度$m \approx \sqrt{q}$の根に持つ非零多項式$P(X) \in \mathbb{F}_q[X]$であって、しかも次数$\deg P$がおよそ$\frac{1}{2}q\sqrt{q}$程度で抑えられるもの**を作ることである。もしそんな$P(X)$が作れれば、$m N_\sigma \le \deg P$より$N_\sigma \le \frac{\deg P}{m} \approx \frac{q}{2}$が得られる。

しかし普通に$\deg P \le \frac{1}{2}q m$の多項式から$N_\sigma$個の点に$m$重根を課すと、課すべき1次方程式の本数は$m N_\sigma$本（$N_\sigma \approx q/2$なら約$\frac{1}{2}qm$本）になり、未知係数と方程式の数が釣り合ってしまって非自明解が出ない。ここで**フロベニウス自己準同型$X \mapsto X^q$**が状況を打開する。$x \in \mathbb{F}_q$上では$x^q = x$が成り立ち、さらに$x \in \mathcal{X}_\sigma$上ではオイラーの規準（<!--ref:hasse-derivatives#lem-29-1|第{n}章 補題 {n}.1-->[第29章 補題 29.1](./ch29-character-sums-and-hasse-derivatives.md#lem-29-1)<!--/ref-->）により$f(x)^e = \sigma$（$e := \frac{q-1}{2}$）が成り立つため、見かけは高い次数$q$や$f^e$を含んでいても、**$\mathcal{X}_\sigma$上の点ではずっと低い次数の多項式へ潰れてくれる**のである。

抽象的な一般論に入る前に、最も小さい具体例を手で計算して仕組みを確かめよう。$\mathbb{F}_5$（$q = 5$、$a = e = \frac{5-1}{2} = 2$）上で$f(X) = X$（$d = 1$）をとり、符号$\sigma = +1$（$\mathcal{X}_+ = \{1, 4\}$、$N_+ = 2$）、重複度$m = 2$、第2変数の次数上界$b = 2$として、2変数多項式$A(X, Y),\ B_0(X, Y) \in \mathbb{F}_5[X, Y]$（$\deg_X < 2,\ \deg_Y < 2$）を

$$
\begin{aligned}
A(X, Y) &= c_{0,0} + c_{1,0}X + c_{0,1}Y + c_{1,1}XY, \\
B_0(X, Y) &= d_{0,0} + d_{1,0}X + d_{0,1}Y + d_{1,1}XY
\end{aligned}
$$

とおき、補助多項式を$P(X) := A(X, X^5) + X^2 B_0(X, X^5)$と定める（後の指標和の上界$B$と区別するため、第2の多項式は$B_0$と書く）。このとき未知係数は$U = 2ab = 8$個ある。

まず$k = 0$の条件$P(x) = 0$（$x \in \mathcal{X}_+$）を調べよう。$x \in \mathcal{X}_+$では$x^5 = x$かつ$x^2 = +1$だから、

$$
\begin{aligned}
P(x)
&= (c_{0,0} + d_{0,0}) + (c_{1,0} + c_{0,1} + d_{1,0} + d_{0,1})x \\
&\quad + (c_{1,1} + d_{1,1})x^2
\end{aligned}
$$

となる。$x \in \mathcal{X}_+$上の値としては、$P(X)$は高々$2$次の1変数多項式$R_{0,+}(X)$に縮約され、その3個の係数を$0$にすれば$\mathcal{X}_+$のすべての点（$N_+$がいくつであっても）で$P(x) = 0$となる。

次に$k = 1 < 5$の条件$(D^{(1)}P)(x) = 0$を調べる。<!--ref:hasse-derivatives#thm-29-2|第{n}章 定理 {n}.2-->[第29章 定理 29.2](./ch29-character-sums-and-hasse-derivatives.md#thm-29-2)<!--/ref--> (4)より$D^{(1)}((X^5)^j) = 0$であり、さらに$D^{(1)}(X^2) = 2X$なので、$X \cdot D^{(1)}P(X)$を作ると

$$
\begin{aligned}
X D^{(1)}P(X)
&= (c_{1,0}X + c_{1,1}X \cdot X^5) \\
&\quad + X^2\bigl(2B_0(X, X^5) + X D^{(1)}_X B_0(X, X^5)\bigr)
\end{aligned}
$$

となる（$D^{(1)}_X$は第2変数$X^5$を固定して$X$についてのみ施したハッセ微分を表す）。ここでも$x \in \mathcal{X}_+$に対して$x^5 = x$、$x^2 = +1$を代入すると、$x \cdot (D^{(1)}P)(x)$は

$$
\begin{aligned}
R_{1,+}(X)
&= 2d_{0,0} + (c_{1,0} + 3d_{1,0} + 2d_{0,1})X \\
&\quad + (c_{1,1} + 3d_{1,1})X^2
\end{aligned}
$$

という高々$2$次の多項式に縮約される。係数が$3$個あるため、$k = 0$の$3$本と合わせて方程式は$E = 6$本しかなく、$U = 8 > 6 = E$から必ず非自明解が存在する。実際に$d_{1,0} = 1$、$d_{0,0} = d_{0,1} = d_{1,1} = 0$とおくと、$R_{1,+} \equiv 0$から$c_{1,0} + 3 = 0 \implies c_{1,0} = 2$、$c_{1,1} = 0$が得られ、$R_{0,+} \equiv 0$から$c_{0,0} = 0$、$2 + c_{0,1} + 1 = 0 \implies c_{0,1} = 2$が求まる。すなわち$A(X, Y) = 2X + 2Y,\ B_0(X, Y) = X$を選べば、

$$
\begin{aligned}
P(X)
&= 2X + 2X^5 + X^3 \\
&= 2X(X^4 + 3X^2 + 1) \\
&= 2X(X^2 - 1)^2 \\
&= 2X(X - 1)^2(X - 4)^2 \in \mathbb{F}_5[X]
\end{aligned}
$$

となり、確かに$\mathcal{X}_+ = \{1, 4\}$の両方の元が重複度$m = 2$の根になっている。

この計算を一般の$q,\ f,\ m$へ拡張する前に、記号の衝突を防ぐ規約を明記しておく。本節以降では、未知係数の総数を**添字なしの大文字$U := 2ab$**で表し、<!--ref:hasse-derivatives#lem-29-3|第{n}章 補題 {n}.3-->[第29章 補題 29.3](./ch29-character-sums-and-hasse-derivatives.md#lem-29-3)<!--/ref-->で導入した$f^k D^{(k)}(f^e) = f^e U_k$の多項式列には**必ず添字を付けた$U_k(X)$**を用いて両者を厳密に区別する<!--mn:mn-30-1-->。

::: margin mn-30-1 | 記号の区別 | 必ず添字を付けた$U_k(X)$
前章の補題 29.3 で定義された多項式$U_k \in \mathbb{F}_q[X]$（次数$k(d - 1)$以下で零多項式の可能性もある）と、本節の線形代数の未知数個数$U = 2ab \in \mathbb{N}$はまったく別の量です。本章では後者のみを添字なしの$U$と書き、前者は必ず$U_k$または$U_r$のように添字付きで表記します。
:::

<a id="lem-30-1"></a>
> **補題 30.1（$f(X)^k D^{(k)}P(X)$の縮約と次数評価）**
> 奇素数冪$q \ge 3$、$a = e := \frac{q - 1}{2}$、整数$b \ge 1$、$1 \le m \le q$、次数$d \ge 1$の多項式$f \in \mathbb{F}_q[X]$、および符号$\sigma \in \{+1, -1\}$を固定する。$X$に関する次数が$a$未満、$Y$に関する次数が$b$未満の2変数多項式
>
> $$
> A(X, Y) = \sum_{j=0}^{b - 1} A_j(X) Y^j, \qquad B_0(X, Y) = \sum_{j=0}^{b - 1} B_{0,j}(X) Y^j \in \mathbb{F}_q[X, Y]
> $$
>
> （ただし$A_j, B_{0,j} \in \mathbb{F}_q[X]$は零多項式または$\deg A_j \le a - 1,\ \deg B_{0,j} \le a - 1$）に対し、1変数多項式$P(X) := A(X, X^q) + f(X)^e B_0(X, X^q) \in \mathbb{F}_q[X]$を定める。このとき各整数$0 \le k < m$に対して次が成り立つ：
>
> 1. **微分展開の恒等式**：<!--ref:hasse-derivatives#lem-29-3|第{n}章 補題 {n}.3-->[第29章 補題 29.3](./ch29-character-sums-and-hasse-derivatives.md#lem-29-3)<!--/ref-->の多項式列$U_r \in \mathbb{F}_q[X]$（$f^r D^{(r)}(f^e) = f^e U_r$）を用いて、
>
>    $$
>    \begin{aligned}
>    f(X)^k D^{(k)}P(X)
>    &= \sum_{j=0}^{b - 1} f(X)^k\bigl(D^{(k)}A_j(X)\bigr)(X^q)^j \\
>    &\quad + f(X)^e \sum_{j=0}^{b - 1} \left(\sum_{r=0}^{k} f(X)^{k - r} U_r(X)\bigl(D^{(k - r)}B_{0,j}(X)\bigr)\right)(X^q)^j.
>    \end{aligned}
>    $$
>
> 2. **縮約多項式$R_{k,\sigma}(X)$の次数と一致**：上の右辺において各$(X^q)^j$を$X^j$に、$f(X)^e$を定数$\sigma$に置き換えた1変数多項式
>
>    $$
>    \begin{aligned}
>    R_{k,\sigma}(X)
>    &:= \sum_{j=0}^{b - 1} f(X)^k\bigl(D^{(k)}A_j(X)\bigr)X^j \\
>    &\quad + \sigma \sum_{j=0}^{b - 1} \left(\sum_{r=0}^{k} f(X)^{k - r} U_r(X)\bigl(D^{(k - r)}B_{0,j}(X)\bigr)\right)X^j \in \mathbb{F}_q[X]
>    \end{aligned}
>    $$
>
>    は、すべての$x \in \mathcal{X}_\sigma$において$f(x)^k (D^{(k)}P)(x) = R_{k,\sigma}(x)$を満たし、さらに$R_{k,\sigma} = 0$であるか、または
>
>    $$
>    \deg R_{k,\sigma} \le a + b - 2 + k(d - 1)
>    $$
>
>    が成り立つ。

**証明.** **(1)** $0 \le k < m \le q$より$0 \le k < q$である。ハッセ微分の線形性（<!--ref:hasse-derivatives#def-29-2|第{n}章 定義 {n}.2-->[第29章 定義 29.2](./ch29-character-sums-and-hasse-derivatives.md#def-29-2)<!--/ref-->）より、$D^{(k)}P(X) = \sum_{j=0}^{b-1} D^{(k)}\bigl(A_j(X) X^{qj}\bigr) + \sum_{j=0}^{b-1} D^{(k)}\bigl(f(X)^e B_{0,j}(X) X^{qj}\bigr)$と分解できる。ここで$B^q := X^{qj} = (X^j)^q$とおけば、<!--ref:hasse-derivatives#thm-29-2|第{n}章 定理 {n}.2-->[第29章 定理 29.2](./ch29-character-sums-and-hasse-derivatives.md#thm-29-2)<!--/ref--> (4)が適用でき、

$$
\begin{aligned}
D^{(k)}\bigl(A_j(X)(X^j)^q\bigr) &= \bigl(D^{(k)}A_j(X)\bigr)(X^q)^j, \\
D^{(k)}\bigl(f(X)^e B_{0,j}(X)(X^j)^q\bigr) &= \bigl(D^{(k)}(f(X)^e B_{0,j}(X))\bigr)(X^q)^j
\end{aligned}
$$

が成り立つ。さらに第2和の各項へハッセ微分の積の公式（<!--ref:hasse-derivatives#thm-29-2|第{n}章 定理 {n}.2-->[第29章 定理 29.2](./ch29-character-sums-and-hasse-derivatives.md#thm-29-2)<!--/ref--> (2)）を適用すると、

$$
D^{(k)}\bigl(f(X)^e B_{0,j}(X)\bigr)
= \sum_{r=0}^{k} \bigl(D^{(r)}(f(X)^e)\bigr)\bigl(D^{(k - r)}B_{0,j}(X)\bigr)
$$

となる。両辺に$f(X)^k$を掛け、各項の$f(X)^k$を$f(X)^{k - r} \cdot f(X)^r$と分けて<!--ref:hasse-derivatives#lem-29-3|第{n}章 補題 {n}.3-->[第29章 補題 29.3](./ch29-character-sums-and-hasse-derivatives.md#lem-29-3)<!--/ref--> (1)の$f(X)^r D^{(r)}(f(X)^e) = f(X)^e U_r(X)$を代入すれば、

$$
\begin{aligned}
f(X)^k D^{(k)}\bigl(f(X)^e B_{0,j}(X)\bigr)
&= \sum_{r=0}^{k} f(X)^{k - r}\bigl(f(X)^r D^{(r)}(f(X)^e)\bigr)\bigl(D^{(k - r)}B_{0,j}(X)\bigr) \\
&= f(X)^e \sum_{r=0}^{k} f(X)^{k - r} U_r(X)\bigl(D^{(k - r)}B_{0,j}(X)\bigr)
\end{aligned}
$$

を得る。これを$j = 0, \dots, b - 1$について足し合わせれば(1)の恒等式が得られる。

**(2)** 任意の$x \in \mathcal{X}_\sigma \subset \mathbb{F}_q$をとると、<!--ref:frobenius-function-field#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-frobenius-and-polynomial-zeta.md#thm-27-1)<!--/ref-->より$x^q = x$、したがって$(x^q)^j = x^j$であり、さらに<!--ref:hasse-derivatives#lem-29-1|第{n}章 補題 {n}.1-->[第29章 補題 29.1](./ch29-character-sums-and-hasse-derivatives.md#lem-29-1)<!--/ref-->より$f(x)^e = \chi_2(f(x)) \cdot 1_{\mathbb{F}_q} = \sigma$が成り立つ。よって(1)の恒等式に$X = x$を代入すれば、右辺はそのまま$R_{k,\sigma}(x)$に一致する。

次に$R_{k,\sigma}(X)$の次数を上界評価する。<!--ref:hasse-derivatives#thm-29-2|第{n}章 定理 {n}.2-->[第29章 定理 29.2](./ch29-character-sums-and-hasse-derivatives.md#thm-29-2)<!--/ref--> (1)より、各$j$に対して$D^{(k)}A_j$が零多項式でないときは$\deg(D^{(k)}A_j) \le \deg A_j - k \le a - 1 - k$である（$k > \deg A_j$なら$D^{(k)}A_j = 0$）。また$\deg(f^k) = kd$、$\deg(X^j) = j \le b - 1$ゆえ、第1和の各非零項の次数は

$$
kd + (a - 1 - k) + (b - 1) = a + b - 2 + k(d - 1)
$$

以下である。同様に第2和において$0 \le r \le k$かつ$0 \le j \le b - 1$を固定すると、$U_r = 0$または$D^{(k-r)}B_{0,j} = 0$のときはその項は$0$であり、両方とも非零のときは<!--ref:hasse-derivatives#lem-29-3|第{n}章 補題 {n}.3-->[第29章 補題 29.3](./ch29-character-sums-and-hasse-derivatives.md#lem-29-3)<!--/ref--> (2)から$\deg U_r \le r(d - 1)$、<!--ref:hasse-derivatives#thm-29-2|第{n}章 定理 {n}.2-->[第29章 定理 29.2](./ch29-character-sums-and-hasse-derivatives.md#thm-29-2)<!--/ref--> (1)から$\deg(D^{(k-r)}B_{0,j}) \le a - 1 - (k - r)$であるから、積の次数は

$$
\begin{aligned}
(k - r)d + r(d - 1) + \bigl(a - 1 - (k - r)\bigr) + j
&\le kd - r + a - 1 - k + r + (b - 1) \\
&= a + b - 2 + k(d - 1)
\end{aligned}
$$

で抑えられる。すべての非零項の次数がこの値以下であるから、$R_{k,\sigma}$が零多項式でない限り$\deg R_{k,\sigma} \le a + b - 2 + k(d - 1)$が成り立つ。$\blacksquare$

ここで重要な点に目を向けよう。<!--ref:stepanov#lem-30-1|補題 {n}.1-->[補題 30.1](#lem-30-1)<!--/ref-->で得られた次数上界$a + b - 2 + k(d - 1)$には、**元の多項式$P(X)$に現れていた$q$乗$X^q$や指数$e = (q-1)/2$が一切残っていない**。各$k$について$R_{k,\sigma}(X)$の全係数を$0$にする条件を並べれば、未知数の個数が方程式の本数を上回るかどうかを初等的な多項式の展開だけで判定できる。

<a id="thm-30-1"></a>
> **定理 30.1（高い重複度条件を満たす補助多項式の構成）**
> 奇素数冪$q \ge 3$、$a = e := \frac{q - 1}{2}$、整数$b \ge 1$、$1 \le m \le q$、次数$d \ge 1$の多項式$f \in \mathbb{F}_q[X]$、および符号$\sigma \in \{+1, -1\}$をとる。未知数の個数$U := 2ab$と方程式数の上限
>
> $$
> E := m(a + b - 1) + (d - 1)\frac{m(m - 1)}{2}
> $$
>
> が条件$U > E$を満たすならば、$(A, B_0) \ne (0, 0)$かつ$\deg_X A, \deg_X B_0 < a$、$\deg_Y A, \deg_Y B_0 < b$なる組$A, B_0 \in \mathbb{F}_q[X, Y]$が存在して、対応する1変数多項式$P(X) := A(X, X^q) + f(X)^e B_0(X, X^q) \in \mathbb{F}_q[X]$は、すべての$x \in \mathcal{X}_\sigma$において
>
> $$
> (D^{(k)}P)(x) = 0 \qquad (0 \le k < m)
> $$
>
> すなわち$(X - x)^m \mid P(X)$を満たす。
>
> とくに$q \ge 9$のとき、パラメータを
>
> $$
> m := \lfloor\sqrt{q}\rfloor, \qquad a = e := \frac{q - 1}{2}, \qquad b := \left\lceil\frac{m}{2}\right\rceil + 2d + 2
> $$
>
> と選べば、$1 \le m < q$および$U > E$が必ず成り立つ。

**証明.** まず$A(X, Y) = \sum_{i=0}^{a-1}\sum_{j=0}^{b-1} c_{i,j} X^i Y^j$、$B_0(X, Y) = \sum_{i=0}^{a-1}\sum_{j=0}^{b-1} d_{i,j} X^i Y^j$とおき、$2ab = U$個の係数$(c_{i,j}, d_{i,j}) \in \mathbb{F}_q^U$を未知数とみなす。

各$k \in \{0, 1, \dots, m - 1\}$に対して<!--ref:stepanov#lem-30-1|補題 {n}.1-->[補題 30.1](#lem-30-1)<!--/ref--> (2)の$R_{k,\sigma}(X)$の展開式を眺めると、$U_r(X)$や$f(X)^k$の係数は$f$と$q$のみから決まる固定の元であり、ハッセ微分$D^{(k)}A_j,\ D^{(k-r)}B_{0,j}$の各係数は$(c_{i,j}, d_{i,j})$の線形結合であるから、$R_{k,\sigma}(X)$の各次の係数$X^t$（$0 \le t \le a + b - 2 + k(d - 1)$）は未知数$(c_{i,j}, d_{i,j})$に関する$\mathbb{F}_q$上の同次1次式となる。したがってすべての$0 \le k < m$に対して恒等式$R_{k,\sigma}(X) = 0$（多項式としての零）を課す条件は、合計

$$
\begin{aligned}
E'
&:= \sum_{k=0}^{m - 1} \bigl(a + b - 1 + k(d - 1)\bigr) \\
&= m(a + b - 1) + (d - 1)\frac{m(m - 1)}{2} = E
\end{aligned}
$$

本の同次1次方程式$M \mathbf{v} = \mathbf{0}$（ただし$M$は$\mathbb{F}_q$成分の$E \times U$行列、$\mathbf{v} \in \mathbb{F}_q^U$）に言い換えられる。仮定$U > E$より$\operatorname{rank}(M) \le E < U$であるから、有限体$\mathbb{F}_q$上の線形代数における次元定理により$\dim_{\mathbb{F}_q}\ker(M) = U - \operatorname{rank}(M) \ge U - E \ge 1$となり、$\mathbf{v} \ne \mathbf{0}$すなわち$(A, B_0) \ne (0, 0)$なる解が存在する<!--mn:mn-30-2-->。

::: margin mn-30-2 | 次元条件は十分条件 | 線形代数における次元定理
線形方程式の本数$E$が未知数$U$より真に小さいこと（$U > E$）は非自明解$(A, B_0) \ne (0, 0)$が存在するための**十分条件**です。逆に$U \le E$となるパラメータであっても、係数行列$M$の階数が$U$より小さくなれば非自明解は存在し得ます。ただし次元比較だけでは解の存在を保証できないため、本定理では$U > E$を課しています。
:::

この解から定まる$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$に対し、任意の$x \in \mathcal{X}_\sigma$と$0 \le k < m$をとると、<!--ref:stepanov#lem-30-1|補題 {n}.1-->[補題 30.1](#lem-30-1)<!--/ref--> (2)より$f(x)^k (D^{(k)}P)(x) = R_{k,\sigma}(x) = 0$となる。ここで$x \in \mathcal{X}_\sigma$では$\chi_2(f(x)) = \sigma \in \{+1, -1\}$より$f(x) \ne 0$であるため、体$\mathbb{F}_q$において$f(x)^k \ne 0$で両辺を割ることができ、$(D^{(k)}P)(x) = 0$（$0 \le k < m$）を得る。重複度の判定定理（<!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref-->の(1)）より、これは$(X - x)^m \mid P(X)$と同値である。

最後に$q \ge 9$で指定のパラメータ$m = \lfloor\sqrt{q}\rfloor,\ a = e = \frac{q-1}{2},\ b = \lceil m/2\rceil + 2d + 2$をとったときに$1 \le m < q$と$U > E$が成り立つことを確かめる。まず$q \ge 9$より$\sqrt{q} \ge 3$なので$3 \le m \le \sqrt{q} < q$（とくに$1 \le m < q$）である。次に$2a = q - 1$および$\delta := b - \frac{m}{2}$とおくと、$m$が偶数のとき$\lceil m/2\rceil = \frac{m}{2}$ゆえ$\delta = 2d + 2$、$m$が奇数のとき$\lceil m/2\rceil = \frac{m+1}{2}$ゆえ$\delta = 2d + \frac{5}{2}$となるから、いずれの場合も

$$
2d + 2 \le \delta \le 2d + \frac{5}{2}
$$

が成り立つ。$U - E$に$2a = q - 1$と$b = \frac{m}{2} + \delta$を代入して丁寧に展開しよう：

$$
\begin{aligned}
U - E
&= 2ab - m(a + b - 1) - (d - 1)\frac{m(m - 1)}{2} \\
&= (2a - m)b - m(a - 1) - (d - 1)\frac{m^2 - m}{2} \\
&= (q - 1 - m)\left(\frac{m}{2} + \delta\right) - m\frac{q - 3}{2} - (d - 1)\frac{m^2 - m}{2}.
\end{aligned}
$$

$\delta$を含まない項を$m^2$と$m$の係数ごとに整理すると、

$$
\begin{aligned}
&(q - 1 - m)\frac{m}{2} - m\frac{q - 3}{2} - (d - 1)\frac{m^2 - m}{2} \\
&\quad = \frac{(q - 1)m - m^2 - (q - 3)m - (d - 1)m^2 + (d - 1)m}{2} \\
&\quad = -\frac{d m^2}{2} + \frac{(d + 1)m}{2}
\end{aligned}
$$

となるため、厳密な恒等式

$$
U - E = (q - 1 - m)\delta - \frac{d m^2}{2} + \frac{(d + 1)m}{2}
$$

が得られる。ここで$t := \sqrt{q} \ge 3$とおくと$m \le t$および$q = t^2$ゆえ、

$$
\begin{aligned}
q - 1 - m - \frac{q}{2}
&= \frac{q}{2} - m - 1 \\
&\ge \frac{t^2}{2} - t - 1 \\
&= \frac{(t - 1)^2 - 3}{2} \ge \frac{2^2 - 3}{2} = \frac{1}{2} > 0
\end{aligned}
$$

が成り立ち、したがって$q - 1 - m > \frac{q}{2}$である。これに$\delta \ge 2d + 2 > 0$および$m^2 \le q$、$m > 0$を合わせれば、

$$
\begin{aligned}
U - E
&> \frac{q}{2}(2d + 2) - \frac{dq}{2} + \frac{(d + 1)m}{2} \\
&= \left(\frac{d}{2} + 1\right)q + \frac{(d + 1)m}{2} > 0
\end{aligned}
$$

となり、すべての$q \ge 9$および$d \ge 1$について$U > E$が成り立つ。$\blacksquare$

---

<a id="sec-30-2"></a>
## §30.2 「$P(X)$は恒等零ではない」と$\lvert N_1 - q\rvert \ll_d \sqrt{q}$の証明

::: prereq
### 多項式環の一意分解と有限拡大体 | <!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref-->・<!--ref:finite-fields#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref-->
体上の多項式環$\mathbb{F}_q[X]$における割り算・ベズーの等式・既約多項式分解の一意性、および既約多項式$g(X)$による有限拡大体$K = \mathbb{F}_q[X]/(g(X))$の構成。

### 標数$p$のフロベニウス恒等式 | <!--ref:frobenius-function-field#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-frobenius-and-polynomial-zeta.md#thm-27-1)<!--/ref-->
標数$p$の任意の体$K$上の多項式環$K[T]$において$(\alpha + T)^q = \alpha^q + T^q$（$q = p^r$）が成り立つこと。

### 無平方多項式の導関数判定 | <!--ref:congruence-zeta#lem-28-1|第{n}章 補題 {n}.1-->[第28章 補題 28.1](./ch28-congruence-zeta-and-weil-rh.md#lem-28-1)<!--/ref-->
多項式$f \in \mathbb{F}_q[X]$が無平方であることと$\gcd(f, f') = 1$が同値であること。

### 指標和表示・根の個数不等式・補助多項式構成 | <!--ref:hasse-derivatives#thm-29-1|第{n}章 定理 {n}.1-->[第29章 定理 29.1](./ch29-character-sums-and-hasse-derivatives.md#thm-29-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref-->・<!--ref:stepanov#thm-30-1|§{n}.1 定理 {n}.1-->[§30.1 定理 30.1](#thm-30-1)<!--/ref-->
$N_1^{\mathrm{aff}} = q + S(f)$、非零多項式の重複度込み根の総数が次数を超えないこと（<!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref--> (3)）、および高い重複度を持つ$P(X)$の構成。
:::

<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->の存在主張は「$(A, B_0) \ne (0, 0)$」であった。しかし2変数多項式として$A(X, Y)$と$B_0(X, Y)$の少なくとも一方が零でなくても、$Y = X^q$を代入した1変数多項式$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$が**恒等的に零多項式$P(X) = 0$に潰れてしまう**危険はないだろうか。もし$P(X) = 0$ならば、すべての点$x$で$(X - x)^m \mid 0$が自明に成り立つため、根の個数不等式$m N_\sigma \le \deg P$（<!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref-->の(3)）は使えなくなる。

実際、**$f(X)$が無平方でない場合にはこの破綻が本当に起きる**。たとえば奇素数冪$q \ge 5$（よって$a = e = (q - 1)/2 \ge 2$）と$b \ge 2$に対し、平方因子を持つ$f(X) = X^2$をとってみよう。このとき$A(X, Y) := Y \ne 0$（$\deg_X A = 0 < a,\ \deg_Y A = 1 < b$）と$B_0(X, Y) := -X \ne 0$（$\deg_X B_0 = 1 < a,\ \deg_Y B_0 = 0 < b$）はどちらも非零で次数条件を満たすが、

$$
P(X) = X^q + (X^2)^{(q-1)/2}(-X) = X^q - X^q = 0
$$

と完全に打ち消し合って恒等零になる。$f(X)$が無平方（$d = \deg f \ge 1$）ならば拡大体における全根が単根となり、以下の$P(X) \ne 0$の論法には拡大体に単根が1個あれば十分であるが、この$f(X) = X^2$の例は一般には無平方の仮定を外せないことを示している。

では$f(X)$が無平方なときはなぜ$P(X) \ne 0$と言えるのだろうか。小さな例で仕掛けを覗いてみよう。先ほど<!--ref:stepanov#sec-30-1|§{n}.1-->[§30.1](#sec-30-1)<!--/ref-->で作った$q = 5,\ f(X) = X,\ P(X) = (2X + 2X^5) + X^2 \cdot X$では、$f$の単根$\alpha = 0$の周りで、第1項の指数$1, 5$は$5$で割った余りが$1, 0 \in \{0, 1\}$に属し、第2項の指数$3$は$5$で割った余りが$3 \in \{2, 3\}$に属するため、両者の指数が重ならない。

一般には$\alpha$は基礎体$\mathbb{F}_q$に入っているとは限らない。たとえば$f(X) = X^2 + 2 \in \mathbb{F}_5[X]$は$\mathbb{F}_5$に根を持たない既約多項式である。しかし拡大体$K = \mathbb{F}_5[X]/(X^2 + 2) \cong \mathbb{F}_{25}$に移れば根$\alpha$（$\alpha^2 = 3 \in \mathbb{F}_5$）が見つかり、新変数$T := X - \alpha$で$X = \alpha + T$とおくと

$$
X^5 = (\alpha + T)^5 = \alpha^5 + T^5 = 4\alpha + T^5
$$

のようにフロベニウスの加法性で$\alpha$と$T$がきれいに分離する。さらに$f(\alpha + T) = (\alpha + T)^2 + 2 = T(2\alpha + T)$となるため、$f(\alpha + T)^2 = T^2(2\alpha + T)^2$を$T^2$で割った商$(2\alpha + T)^2$の定数項$4\alpha^2 = 2$が消えない（すなわち$f(\alpha + T)^2$は$T^2$でちょうど割り切れる）。その結果、$A(\alpha + T, \alpha^5 + T^5)$の最小次数の項の指数は$5$を法として$\{0, 1\}$に、第2項$f(\alpha + T)^2 B_0(\alpha + T, \alpha^5 + T^5)$の最小次数の項の指数は$5$を法として$\{2, 3\}$に属し、やはり決して交わらないのである。この仕組みを一般の$q,\ d$で厳密に定式化したのが次の補題である。

<a id="lem-30-2"></a>
> **補題 30.2（無平方多項式に対する補助多項式の非恒等零性）**
> 奇素数冪$q \ge 3$、$a = e := \frac{q - 1}{2}$、$b \ge 1$、および次数$d \ge 1$の**無平方**多項式$f \in \mathbb{F}_q[X]$を考える。2変数多項式$A, B_0 \in \mathbb{F}_q[X, Y]$が$\deg_X A, \deg_X B_0 < a$、$\deg_Y A, \deg_Y B_0 < b$かつ$(A, B_0) \ne (0, 0)$を満たすならば、
>
> $$
> P(X) := A(X, X^q) + f(X)^e B_0(X, X^q) \in \mathbb{F}_q[X]
> $$
>
> は零多項式ではなく（$P(X) \ne 0$）、その次数は
>
> $$
> \deg P \le D := a - 1 + q(b - 1) + ed
> $$
>
> を満たす。

**証明.** **ステップ1（拡大体における$f$の単根$\alpha$の存在）.** $d = \deg f \ge 1$と<!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref-->により、$f$は$\mathbb{F}_q[X]$においてモニックな既約因子$g(X)$（$\deg g \ge 1$）を持つ。<!--ref:finite-fields#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref-->で構成した有限拡大体$K := \mathbb{F}_q[X]/(g(X))$（$\mathbb{F}_q$の代数閉包$\overline{\mathbb{F}_q}$の部分体とみなせる）において、剰余類$\alpha := X \bmod (g(X)) \in K$は$g(\alpha) = 0$したがって$f(\alpha) = 0$を満たす。

さらに$f$は無平方なので<!--ref:congruence-zeta#lem-28-1|第{n}章 補題 {n}.1-->[第28章 補題 28.1](./ch28-congruence-zeta-and-weil-rh.md#lem-28-1)<!--/ref-->より$\gcd(f, f') = 1$であり、<!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref-->のベズーの等式から$u(X)f(X) + v(X)f'(X) = 1$を満たす$u, v \in \mathbb{F}_q[X]$が存在する。$K$で$X = \alpha$を代入すれば$v(\alpha)f'(\alpha) = 1$となるため、$f'(\alpha) \ne 0$（すなわち$\alpha$は$f$の単根）である。

新しい不定元$T$に対し$X = \alpha + T$とおき、多項式$f(\alpha + T) \in K[T]$を$T$のべきで展開すると、$f(\alpha) = 0$かつ$T$の1次係数が$f'(\alpha) \ne 0$であるから、ある多項式$h(T) \in K[T]$を用いて

$$
f(\alpha + T) = T h(T), \qquad h(0) = f'(\alpha) \ne 0
$$

と書ける。よって$e$乗すると$f(\alpha + T)^e = T^e h(T)^e$であり、$K$は体ゆえ$h(0)^e = f'(\alpha)^e \ne 0$が成り立つ。

**ステップ2（平行移動と指数$i + qj$の分離）.** $K$は標数$p$の体かつ$q = p^r$なので、<!--ref:frobenius-function-field#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-frobenius-and-polynomial-zeta.md#thm-27-1)<!--/ref-->より$K[T]$において$(\alpha + T)^q = \alpha^q + T^q$が成り立つ。そこで2変数多項式環$K[T, Y_1]$において

$$
\widetilde{A}(T, Y_1) := A(\alpha + T, \alpha^q + Y_1), \qquad \widetilde{B}_0(T, Y_1) := B_0(\alpha + T, \alpha^q + Y_1)
$$

を定義する。写像$X \mapsto \alpha + T,\ Y \mapsto \alpha^q + Y_1$は逆写像$T \mapsto X - \alpha,\ Y_1 \mapsto Y - \alpha^q$を持つ環同型であり、単項式$X^i Y^j \mapsto (\alpha + T)^i(\alpha^q + Y_1)^j$の展開から次数上界も保たれるため、

$$
(\widetilde{A}, \widetilde{B}_0) \ne (0, 0), \qquad \deg_T \widetilde{A}, \deg_T \widetilde{B}_0 < a, \qquad \deg_{Y_1}\widetilde{A}, \deg_{Y_1}\widetilde{B}_0 < b
$$

が成り立つ。

ここで$\widetilde{A}(T, Y_1) = \sum_{i=0}^{a-1}\sum_{j=0}^{b-1} \tilde{c}_{i,j} T^i Y_1^j$と書き、$Y_1 = T^q$を代入すると

$$
\widetilde{A}(T, T^q) = \sum_{i=0}^{a - 1}\sum_{j=0}^{b - 1} \tilde{c}_{i,j} T^{i + qj} \in K[T]
$$

を得る。この和に現れる指数$i + qj$（$0 \le i \le a - 1,\ 0 \le j \le b - 1$）を考えると、$0 \le i < a = \frac{q-1}{2} < q$であるため、整数$i + qj$を$q$で割った商$j$と余り$i$はただ1通りに定まる。すなわち相異なる組$(i, j)$から得られる指数$i + qj$は**すべて相異なる**。したがって、もし$\widetilde{A} \ne 0$ならば係数$\tilde{c}_{i,j} \ne 0$を持つ項同士が同類項として相殺することは決してなく、$\widetilde{A}(T, T^q) \ne 0$であり、さらに$T = 0$における消滅次数（最小次数項の指数）を$v_A := \operatorname{ord}_T(\widetilde{A}(T, T^q))$とおけば、ある$0 \le i_A \le a - 1$により$v_A \equiv i_A \pmod q$となる。

まったく同様に、もし$\widetilde{B}_0 \ne 0$ならば$\widetilde{B}_0(T, T^q) \ne 0$であり、その$T = 0$における消滅次数$v_{B_0}$は$v_{B_0} \equiv i_B \pmod q$（$0 \le i_B \le a - 1$）を満たす。

**ステップ3（$\bmod\, q$での消滅次数の非重複と次数上界）.** 平行移動$X = \alpha + T$の下で

$$
P(\alpha + T) = \widetilde{A}(T, T^q) + T^e h(T)^e \widetilde{B}_0(T, T^q) \in K[T]
$$

が成り立つ。$(\widetilde{A}, \widetilde{B}_0) \ne (0, 0)$より次の場合に分かれる：

- $\widetilde{A} = 0$かつ$\widetilde{B}_0 \ne 0$のとき：$K[T]$は整域であり$T^e h(T)^e \ne 0$かつ$\widetilde{B}_0(T, T^q) \ne 0$ゆえ$P(\alpha + T) \ne 0$。
- $\widetilde{A} \ne 0$かつ$\widetilde{B}_0 = 0$のとき：$P(\alpha + T) = \widetilde{A}(T, T^q) \ne 0$。
- $\widetilde{A} \ne 0$かつ$\widetilde{B}_0 \ne 0$のとき：$h(0)^e \ne 0$より第2項$T^e h(T)^e \widetilde{B}_0(T, T^q)$の消滅次数は$v_2 := e + v_{B_0}$である。ところが$e = a = \frac{q-1}{2}$および$0 \le i_B \le a - 1$より

  $$
  e \le e + i_B \le e + a - 1 = q - 2 < q
  $$

  であるから、$v_2$を$q$で割った余りは集合$\{e, e + 1, \dots, e + a - 1\}$に属する。一方$v_A$を$q$で割った余り$i_A$は$\{0, 1, \dots, a - 1\}$に属し、$a - 1 < e$ゆえこの2つの剰余の集合は共通元を持たない<!--mn:mn-30-3-->。よって$v_A \ne v_2$であり、$P(\alpha + T)$における$T^{\min(v_A, v_2)}$の係数は打ち消し合わず非零となるため、$P(\alpha + T) \ne 0$、すなわち$P(X) \ne 0$が従う。

::: margin mn-30-3 | なぜa=e=(q-1)/2を選んだか | 剰余の集合は共通元を持たない
$A(X, X^q)$の指数は$q$を法として$\{0, \dots, a - 1\}$（幅$a$）を占め、$f^e B_0(X, X^q)$の消滅次数はそこに$e$だけずらした$\{e, \dots, e + a - 1\}$（幅$a$）を占めます。2つの区間が互いに素で、かつ全体の和集合が$0$以上$q - 1$以下に収まる最大幅の選択こそが$a = e = (q - 1)/2$（$a + e = q - 1$）なのです。
:::

最後に次数の上界は、$A(X, X^q) = \sum_{j=0}^{b-1} A_j(X) X^{qj}$の各項が次数$(a - 1) + q(b - 1)$以下、$f(X)^e B_0(X, X^q)$の各項が次数$ed + (a - 1) + q(b - 1)$以下であることから、$\deg P \le a - 1 + q(b - 1) + ed = D$を得る。$\blacksquare$

いよいよ<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->（存在と重複度）と<!--ref:stepanov#lem-30-2|補題 {n}.2-->[補題 30.2](#lem-30-2)<!--/ref-->（非零性と次数上界）を衝突させて、奇標数の二重被覆に対する初等的な平方根評価を導こう。符号$\sigma = +1$と$\sigma = -1$のそれぞれに対して補助多項式を別々に構成することと、$q \in \{3, 5, 7\}$の小素数冪を自明評価で漏れなく処理することが要点である。

<a id="thm-30-2"></a>
> **定理 30.2（無条件：二次指標和とアフィン有理点個数の平方根評価）**
> 任意の奇素数冪$q \ge 3$と、次数$d \ge 1$の任意の無平方多項式$f \in \mathbb{F}_q[X]$に対して、二次指標和$S(f) := \sum_{x \in \mathbb{F}_q} \chi_2(f(x))$および曲線$y^2 = f(x)$の$\mathbb{F}_q$-アフィン有理点個数$N_1^{\mathrm{aff}} = q + S(f)$（<!--ref:hasse-derivatives#thm-29-1|第{n}章 定理 {n}.1-->[第29章 定理 29.1](./ch29-character-sums-and-hasse-derivatives.md#thm-29-1)<!--/ref-->の(1)）は次を満たす：
>
> 1. **一般の釣り合い評価**：$a = e := \frac{q - 1}{2}$のもとで、整数$1 \le m < q$と$b \ge 1$が<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->の条件$U = 2ab > E = m(a + b - 1) + (d - 1)\frac{m(m - 1)}{2}$を満たすとき、$D := a - 1 + q(b - 1) + ed$および$\mathbb{F}_q$内の$f$の根の個数$Z := R_0 = \#\{x \in \mathbb{F}_q : f(x) = 0\} \le d$に対し、
>
>    $$
>    \begin{aligned}
>    \lvert S(f)\rvert
>    &\le 2\left\lfloor \frac{D}{m}\right\rfloor - q + Z \\
>    &\le 2\left\lfloor \frac{D}{m}\right\rfloor - q + d
>    \le \frac{2D}{m} - q + d.
>    \end{aligned}
>    $$
>
> 2. **一様な明示的平方根評価**：すべての奇素数冪$q \ge 3$と次数$d \ge 1$に対して一様に
>
>    $$
>    \bigl\lvert N_1^{\mathrm{aff}} - q\bigr\rvert = \lvert S(f)\rvert \le (8d + 6)\sqrt{q}
>    $$
>
>    が成り立つ。

**証明.** **(1)** $\mathbb{F}_q = \mathcal{X}_0 \sqcup \mathcal{X}_+ \sqcup \mathcal{X}_-$および$Z = \#\mathcal{X}_0,\ N_+ = \#\mathcal{X}_+,\ N_- = \#\mathcal{X}_-$より、$q = Z + N_+ + N_-$かつ$S(f) = N_+ - N_-$である。これより$N_- = q - Z - N_+$を代入すれば$+S(f) = 2N_+ - q + Z$、また$N_+ = q - Z - N_-$を代入すれば$-S(f) = 2N_- - q + Z$となるから、各符号$\sigma \in \{+1, -1\}$について

$$
\sigma S(f) = 2N_\sigma - q + Z
$$

が成り立つ。

まず$\sigma = +1$を固定し、<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->と<!--ref:stepanov#lem-30-2|補題 {n}.2-->[補題 30.2](#lem-30-2)<!--/ref-->を適用する。これにより、すべての$x \in \mathcal{X}_+$において$(X - x)^m \mid P_+(X)$を満たし、しかも$P_+(X) \ne 0$かつ$\deg P_+ \le D$である多項式$P_+(X) \in \mathbb{F}_q[X]$が構成される。非零多項式の重複度込みの根の個数不等式（<!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref-->の(3)）により、

$$
m N_+ \le \deg P_+ \le D
$$

が成り立つ。$N_+ \in \mathbb{Z}_{\ge 0}$かつ$m \ge 1$ゆえ$N_+ \le \lfloor D/m\rfloor$である。また$f \ne 0$（$\deg f = d$）に同じく<!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref--> (3)を適用すれば$Z \le d$となるから、

$$
+S(f) = 2N_+ - q + Z \le 2\left\lfloor \frac{D}{m}\right\rfloor - q + Z \le 2\left\lfloor \frac{D}{m}\right\rfloor - q + d
$$

を得る。

次に$\sigma = -1$に対しても、$\sigma = +1$のときとは**別個に**<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->と<!--ref:stepanov#lem-30-2|補題 {n}.2-->[補題 30.2](#lem-30-2)<!--/ref-->を適用し、$\mathcal{X}_-$の各点を重複度$m$以上の根に持つ非零多項式$P_-(X) \in \mathbb{F}_q[X]$（$\deg P_- \le D$）を得る。すると同様に$m N_- \le \deg P_- \le D$すなわち$N_- \le \lfloor D/m\rfloor$が従い、

$$
-S(f) = 2N_- - q + Z \le 2\left\lfloor \frac{D}{m}\right\rfloor - q + Z \le 2\left\lfloor \frac{D}{m}\right\rfloor - q + d
$$

となる。$\lvert S(f)\rvert = \max(S(f), -S(f))$および$\lfloor D/m\rfloor \le D/m$より(1)の不等式がすべて示された。

**(2)** まず**$q \ge 9$の場合**を示す。<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->の指定パラメータ$m = \lfloor\sqrt{q}\rfloor$、$a = e = \frac{q-1}{2}$、$b = \lceil m/2\rceil + 2d + 2$をとると$1 \le m < q$かつ$U > E$が満たされるから、(1)が適用できる。ここでも$\delta := b - \frac{m}{2} \in [2d + 2, 2d + \frac{5}{2}]$とおき、$2D$を展開しよう：

$$
\begin{aligned}
2D
&= 2(a - 1) + 2q(b - 1) + 2ed \\
&= (q - 3) + q(m + 2\delta - 2) + (q - 1)d \\
&= qm + (2\delta + d - 1)q - (d + 3).
\end{aligned}
$$

両辺を$m > 0$で割って$q$を引くと、

$$
\frac{2D}{m} - q = (2\delta + d - 1)\frac{q}{m} - \frac{d + 3}{m}
$$

を得る。ここで$q \ge 9$より$\sqrt{q} \ge 3$（よって$1 \le \frac{1}{3}\sqrt{q}$）であるから、

$$
m = \lfloor\sqrt{q}\rfloor > \sqrt{q} - 1 \ge \sqrt{q} - \frac{1}{3}\sqrt{q} = \frac{2}{3}\sqrt{q},
$$

すなわち$\frac{q}{m} < \frac{3}{2}\sqrt{q}$が成り立つ。さらに$\delta \le 2d + \frac{5}{2}$より$2\delta + d - 1 \le 5d + 4$、また$1 \le \frac{1}{3}\sqrt{q}$より$d \le \frac{d}{3}\sqrt{q}$であり、$-\frac{d+3}{m} < 0$を落とすと、(1)の右辺から

$$
\begin{aligned}
\lvert S(f)\rvert
&\le \frac{2D}{m} - q + d \\
&< (5d + 4)\frac{3}{2}\sqrt{q} + \frac{d}{3}\sqrt{q} \\
&= \left(\frac{47}{6}d + 6\right)\sqrt{q} \le (8d + 6)\sqrt{q}
\end{aligned}
$$

が得られる。

次に**$q \in \{3, 5, 7\}$の場合**を確かめる。この範囲では三角不等式による自明評価$\lvert S(f)\rvert \le \sum_{x \in \mathbb{F}_q} \lvert\chi_2(f(x))\rvert = q - Z \le q$を用いるだけでよい。実際$q \le 7$かつ$d \ge 1$より

$$
\lvert S(f)\rvert \le q = \sqrt{q}\cdot\sqrt{q} \le \sqrt{7}\sqrt{q} < 3\sqrt{q} < 14\sqrt{q} \le (8d + 6)\sqrt{q}
$$

となるため、すべての奇素数冪$q \ge 3$と次数$d \ge 1$に対して結論が成立する。$\blacksquare$

ここで具体的な数値例を手で追って、<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref--> (1)のパラメータが実際にどう釣り合うかを確かめておこう。素数$q = 1009$と次数$d = 3$の無平方多項式$f(X) = X^3 + 1 \in \mathbb{F}_{1009}[X]$をとる。推奨パラメータに従うと$a = e = 504$、$m = \lfloor\sqrt{1009}\rfloor = 31$、$b = \lceil 31/2\rceil + 2\cdot 3 + 2 = 24$となり、

$$
\begin{aligned}
U &= 2 \cdot 504 \cdot 24 = 24192, \\
E &= 31(504 + 24 - 1) + (3 - 1)\frac{31 \cdot 30}{2} = 17267
\end{aligned}
$$

から$U - E = 6925 > 0$となる。このとき多項式次数の上界は$D = 503 + 1009 \cdot 23 + 504 \cdot 3 = 25222$であり、<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref--> (1)の指標和上界は

$$
B := 2\left\lfloor\frac{25222}{31}\right\rfloor - 1009 + 3 = 2 \cdot 813 - 1009 + 3 = 620
$$

となる（$B/\sqrt{q} \approx 19.52$であり、自明界$q = 1009$を確かに下回る；一方、小さい$q$や広い$b$では$B > q$となることもある）。同じ$q = 1009,\ f(X) = X^3 + 1$に対する実際の二次指標和の値を直接数えると$Z = 3,\ N_+ = 472,\ N_- = 534,\ S = -62$となり、確かに$\lvert S\rvert = 62 \le 620$に収まっている。

パラメータ$m$と$b$を動かしたとき、$U$と$E$のバランスおよび上界$B$がどう変化するかを観察するための対話型図解（未実装）を以下に配置する。

<a id="fig-30-01"></a>
::: figure fig-30-01 対話型図解 30.1：ステパノフ法のパラメータの釣り合い（未実装）
奇素数$q \in \{11, 31, 101, 229, 1009, 4001, 10007, 65537\}$と多項式$f(X) = X^d + 1$（$1 \le d \le 8$、$a = e = (q - 1)/2$固定）を選び、重複度$m \in [1, 2\lfloor\sqrt{q}\rfloor]$と第2変数次数上界$b \in [1, m + 4d + 8]$を動かそう（既定は$q = 1009,\ d = 3,\ m = 31,\ b = 24$で、推奨値へ戻すボタンと現$m$で$U > E$を満たす最小$b$へ移動するボタンを備える）。上段左のグラフでは横軸$b$に対して未知数$U = 2ab$と方程式数上限$E = m(a + b - 1) + (d - 1)m(m - 1)/2$を描き、成立区間$U > E$と非成立区間$U \le E$を色分けする（$U \le E$でも解の不存在は意味せず、この方法での保証がないことを示す）。上段右のグラフでは成立区間$U > E$上に限り指標和上界$B = 2\lfloor D/m\rfloor - q + d$（$D = a - 1 + q(b - 1) + ed$）と実測$\lvert S\rvert$の水準線を描き、下段で$U, E, U - E, D, B, B/\sqrt{q}$および直接計算した$S, Z, N_+, N_-$を読み取る（本図解は有限個の例に対する観察であり、一般の証明は<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->・<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref-->による。本UIは現在**未実装**である）。
:::

---

<a id="sec-30-3"></a>
## §30.3 テンソル積の技巧による鋭い境界と「整数上の壁」

::: prereq
### べき級数の収束半径・正則性と一致の定理 | <!--ref:complex-powers#thm-5-2|第{n}章 §{n}.3 定理 {n}.2-->[第5章 §5.3 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->・<!--ref:complex-powers#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->・<!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->
コーシー＝アダマールの公式による収束円板上の正則性、一致の定理、および有理型関数の対数微分$P_C'/P_C$が零点で非零の留数を持つこと。

### 射影曲線モデル・無限遠点・合同ゼータ関数の有理性と関数等式 | <!--ref:congruence-zeta#lem-28-1|第{n}章 補題 {n}.1-->[第28章 補題 28.1](./ch28-congruence-zeta-and-weil-rh.md#lem-28-1)<!--/ref-->・<!--ref:congruence-zeta#def-28-1|第{n}章 定義 {n}.1-->[第28章 定義 28.1](./ch28-congruence-zeta-and-weil-rh.md#def-28-1)<!--/ref-->・<!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->・<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->・<!--ref:congruence-zeta#thm-28-2|第{n}章 定理 {n}.2-->[第28章 定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->
$y^2 = f(x)$の滑らかな射影モデル$C$（種数$g = \lfloor(d-1)/2\rfloor$）、無限遠点個数$N_n^\infty$、合同ゼータ関数$Z(C, u) = \frac{P_C(u)}{(1-u)(1-qu)}$の対称性と$N_n = q^n + 1 - \sum_{j=1}^{2g}\alpha_j^n$（<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->は低次具体例検証のうえ一般形を引用）、および全拡大体$O(q^{n/2})$評価と曲線版RHとの同値性。

### 拡大体の二次指標和と初等平方根評価 | <!--ref:hasse-derivatives#thm-29-1|第{n}章 定理 {n}.1-->[第29章 定理 29.1](./ch29-character-sums-and-hasse-derivatives.md#thm-29-1)<!--/ref-->・<!--ref:stepanov#thm-30-2|§{n}.2 定理 {n}.2-->[§30.2 定理 30.2](#thm-30-2)<!--/ref-->
$N_n^{\mathrm{aff}} = q^n + S_n(f)$、および任意の奇素数冪上の無平方多項式に対する$\lvert S(f)\rvert \le (8d + 6)\sqrt{q}$。
:::

前節で得た評価$\lvert S(f)\rvert \le (8d + 6)\sqrt{q}$は、すでに平方根オーダー$\sqrt{q}$を捉えている。しかし$d = 3$（種数$g = 1$の楕円曲線）の場合を見ても、定数$8d + 6 = 30$はハッセ＝ヴェイユ境界の鋭い定数$2g = 2$よりかなり大きい。実は基礎体$\mathbb{F}_q$の上でパラメータ$m, b$をどれほど工夫しても、この方法だけでは定数$2g$には届かない（<!--ex:stepanov#exr-30-3|問題 {n}.3-->[問題 30.3](../exercises/ex30.md#exr-30-3)<!--/ex-->）。

では、どうして粗い定数$8d + 7$をただの$2g$へ研ぎ澄ませるのだろうか。$d = 3,\ g = 1$の数値実験の気持ちで仕組みを見てみよう。このとき<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->により$N_n - (q^n + 1) = -(\alpha_1^n + \alpha_2^n)$（$\alpha_1\alpha_2 = q$）と書ける。もし$n = 1$だけの評価$\lvert\alpha_1 + \alpha_2\rvert \le 31\sqrt{q}$しか無ければ、たとえば$\lvert\alpha_1\rvert = 2\sqrt{q}$という「$\sqrt{q}$からの2倍のズレ」を否定できない。しかし<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref-->の定数$(8d + 6)$は**有限体の位数$q$に依らず、$f$の次数$d$のみに依存する**ため、拡大体$\mathbb{F}_{q^n}$の上でも同じ定数で$\lvert\alpha_1^n + \alpha_2^n\rvert \le 31 q^{n/2}$が成り立つ。すると仮に$\lvert\alpha_1\rvert = 2\sqrt{q}$なら$n = 6$の時点で

$$
\lvert\alpha_1^6 + \alpha_2^6\rvert \ge \bigl(2^6 - 2^{-6}\bigr)q^3 > 63\,q^3 > 31\,q^3
$$

となって矛盾してしまう。一般の$g \ge 1$では複数の複素数$\alpha_1^n, \dots, \alpha_{2g}^n$が互いに位相を打ち消し合う可能性もあるが、母関数$\sum_{n=1}^\infty (N_n - (q^n + 1))u^n$を複素関数とみなして収束半径と極の位置を比較すれば、どのような打ち消し合いがあってもすべての逆根を$\lvert\alpha_j\rvert = \sqrt{q}$へ閉じ込めることができる<!--mn:mn-30-4-->。

::: margin mn-30-4 | 「テンソル積の技巧」の用語について | すべての逆根を$\lvert\alpha_j\rvert = \sqrt{q}$へ
本節の単一曲線では抽象的なテンソル積空間は作らず、すべての拡大体$\mathbb{F}_{q^n}$に対する一様評価$\lvert N_n - (q^n + 1)\rvert \le (8d + 7)q^{n/2}$を母関数のべき級数の収束半径へ結びつけます。係数の$n$乗根をとることで定数因子が$(8d + 7)^{1/n} \to 1$（$n \to \infty$）と消え去り、極の位置との比較から直接この増幅が実行されます。
:::

<a id="thm-30-3"></a>
> **定理 30.3（曲線版リーマン予想とハッセ＝ヴェイユ境界）**
> 奇素数冪$q \ge 3$と次数$d \ge 1$の無平方多項式$f \in \mathbb{F}_q[X]$が定める滑らかな射影曲線モデル$C/\mathbb{F}_q$（<!--ref:congruence-zeta#def-28-1|第{n}章 定義 {n}.1-->[第28章 定義 28.1](./ch28-congruence-zeta-and-weil-rh.md#def-28-1)<!--/ref-->、種数$g = \lfloor(d - 1)/2\rfloor$）について、次が成り立つ：
>
> 1. **全拡大体上の一様な初等平方根評価（<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->非依存）**：すべての$n \in \mathbb{N}$に対して$f$は$\mathbb{F}_{q^n}[X]$においても次数$d$の無平方多項式であり、
>
>    $$
>    \bigl\lvert S_n(f)\bigr\rvert \le (8d + 6)q^{n/2}, \qquad \bigl\lvert N_n - (q^n + 1)\bigr\rvert \le (8d + 7)q^{n/2}
>    $$
>
>    が成り立つ。
> 2. **曲線版リーマン予想と鋭いハッセ＝ヴェイユ境界（<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->を併用）**：合同ゼータ関数$Z(C, u) = \frac{P_C(u)}{(1 - u)(1 - qu)}$の分子$P_C(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$（$g = 0$のときは$P_C(u) = 1$）の各逆根$\alpha_j \in \mathbb{C}$はすべて
>
>    $$
>    \lvert\alpha_j\rvert = \sqrt{q} \qquad (1 \le j \le 2g)
>    $$
>
>    を満たす。したがってすべての$n \in \mathbb{N}$に対して
>
>    $$
>    \bigl\lvert N_n - (q^n + 1)\bigr\rvert \le 2g\,q^{n/2}
>    $$
>    （とくに$n = 1$で$\lvert N_1 - (q + 1)\rvert \le 2g\sqrt{q}$）が成り立ち、さらに二次指標和についても、奇数$d = 2g + 1$のときは$\lvert S_n(f)\rvert \le (d - 1)q^{n/2}$、偶数$d = 2g + 2$のときは$\lvert S_n(f)\rvert \le (d - 2)q^{n/2} + 1$（いずれの場合も$\lvert S_n(f)\rvert \le (d - 1)q^{n/2}$）が成り立つ。

**証明.** **(1)** 任意の自然数$n \in \mathbb{N}$をとる。$f \in \mathbb{F}_q[X]$は$\mathbb{F}_q$上無平方ゆえ<!--ref:congruence-zeta#lem-28-1|第{n}章 補題 {n}.1-->[第28章 補題 28.1](./ch28-congruence-zeta-and-weil-rh.md#lem-28-1)<!--/ref-->より$\gcd(f, f') = 1$であり、ベズーの等式から$u(X)f(X) + v(X)f'(X) = 1$を満たす$u, v \in \mathbb{F}_q[X] \subset \mathbb{F}_{q^n}[X]$が存在する。したがって$f$は拡大体上の多項式環$\mathbb{F}_{q^n}[X]$においても共通の非定数因子を持てず（もし$h^2 \mid f$かつ$\deg h \ge 1$なら$h \mid f'$となり$h \mid 1$で矛盾）、やはり次数$d$の無平方多項式である。$Q := q^n \ge 3$は奇素数冪であるから、$(\mathbb{F}_Q, f)$に対して<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref--> (2)をそのまま適用でき、

$$
\bigl\lvert S_n(f)\bigr\rvert \le (8d + 6)\sqrt{Q} = (8d + 6)q^{n/2}
$$

を得る。さらに<!--ref:congruence-zeta#def-28-1|第{n}章 定義 {n}.1-->[第28章 定義 28.1](./ch28-congruence-zeta-and-weil-rh.md#def-28-1)<!--/ref-->と<!--ref:hasse-derivatives#thm-29-1|第{n}章 定理 {n}.1-->[第29章 定理 29.1](./ch29-character-sums-and-hasse-derivatives.md#thm-29-1)<!--/ref--> (1), (2)より$N_n = N_n^{\mathrm{aff}} + N_n^\infty = q^n + S_n(f) + N_n^\infty$であり、<!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->から$N_n^\infty \in \{0, 1, 2\}$すなわち$\lvert N_n^\infty - 1\rvert \le 1 \le q^{n/2}$が成り立つ。ゆえに三角不等式より

$$
\begin{aligned}
\bigl\lvert N_n - (q^n + 1)\bigr\rvert
&= \bigl\lvert S_n(f) + (N_n^\infty - 1)\bigr\rvert \\
&\le (8d + 6)q^{n/2} + 1 \le (8d + 7)q^{n/2}
\end{aligned}
$$

がすべての$n \in \mathbb{N}$について成立する。

**(2)** まず**低次数$d = 1, 2$（すなわち$g = \lfloor(d-1)/2\rfloor = 0$）の場合**を確認しよう。$g = 0$のときは$P_C(u) = 1$（逆根は存在しない）であり、<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref--> (4)の和は空和となるため$N_n = q^n + 1$、すなわち$\lvert N_n - (q^n + 1)\rvert = 0 = 2g\,q^{n/2}$が直ちに成り立つ。このとき$S_n(f) = -(N_n^\infty - 1)$となり、$d = 1$なら<!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->より$N_n^\infty = 1$ゆえ$S_n(f) = 0$（$\le (1 - 1)q^{n/2}$）、$d = 2$なら$N_n^\infty \in \{0, 2\}$ゆえ$\lvert S_n(f)\rvert = 1 \le (2 - 2)q^{n/2} + 1 \le q^{n/2}$が成り立つ。

次に**$d \ge 3$（すなわち$g \ge 1$）の場合**を証明する。(1)の評価はすべての$n \in \mathbb{N}$で$\lvert N_n - (q^n + 1)\rvert \le (8d + 7)q^{n/2}$を与えるから、<!--ref:congruence-zeta#thm-28-2|第{n}章 定理 {n}.2-->[第28章 定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->の同値条件をそのまま適用することもできるが、ここで有理関数の極を通じた機構を直接書き下しておこう。

複素変数$u \in \mathbb{C}$に対してべき級数

$$
F(u) := \sum_{n=1}^{\infty} \bigl(N_n - (q^n + 1)\bigr)u^n
$$

を考える。(1)の評価より$n \ge 1$に対して係数は$\lvert N_n - (q^n + 1)\rvert^{1/n} \le (8d + 7)^{1/n}\sqrt{q}$を満たし、$\lim_{n \to \infty}(8d + 7)^{1/n} = 1$であるから、上極限は$\limsup_{n \to \infty}\lvert N_n - (q^n + 1)\rvert^{1/n} \le \sqrt{q}$となる。したがってコーシー＝アダマールの公式とべき級数の正則性（<!--ref:complex-powers#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->、<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->）により、$F(u)$の収束半径は少なくとも$q^{-1/2}$以上であり、開円板$D(0, q^{-1/2})$上で正則関数を定める。

一方、<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref--> (4)より$N_n - (q^n + 1) = -\sum_{j=1}^{2g}\alpha_j^n$が成り立つから、$r_0 := \min\bigl(q^{-1/2},\, \min_{1 \le j \le 2g}\lvert\alpha_j\rvert^{-1}\bigr) > 0$とおけば（$P_C(0) = 1$よりすべての$\alpha_j \ne 0$）、開円板$D(0, r_0)$上で各幾何級数を項別に加えて

$$
\begin{aligned}
F(u)
&= -\sum_{n=1}^{\infty}\left(\sum_{j=1}^{2g} \alpha_j^n u^n\right) \\
&= -\sum_{j=1}^{2g} \frac{\alpha_j u}{1 - \alpha_j u}
= u\frac{P_C'(u)}{P_C(u)}
\end{aligned}
$$

が成り立つ。ここで右辺$R(u) := u\frac{P_C'(u)}{P_C(u)}$は$\mathbb{C}$上の有理型関数であり、$P_C(u)$の相異なる零点を$u_1, \dots, u_s$（各$u_i = 1/\alpha_j \ne 0$の重複度を$m_i \ge 1$とする）と書くと、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->より各$u_i$において$P_C'/P_C$は留数$m_i$の1位の極を持ち、したがって$R(u) = u\frac{P_C'(u)}{P_C(u)}$は$u_i$において**留数$m_i u_i \ne 0$の1位の極**を持つ（異なる根の間で極が相殺することはない）。

今$F(u)$は$D(0, q^{-1/2})$上で正則であり、空でない開円板$D(0, r_0) \subset D(0, q^{-1/2})$上で$R(u)$と一致している。もし$D(0, q^{-1/2})$内に$R(u)$の極$u_i$が存在すれば、連結領域$D(0, q^{-1/2}) \setminus \{u_1, \dots, u_s\}$上で一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）により$F(u) = R(u)$が保たれ、$u \to u_i$で$\lvert F(u)\rvert = \lvert R(u)\rvert \to \infty$となって$F$の$u_i$での正則性に矛盾する。ゆえにすべての$1 \le j \le 2g$に対して$\lvert 1/\alpha_j\rvert \ge q^{-1/2}$、すなわち

$$
\lvert\alpha_j\rvert \le \sqrt{q} \qquad (1 \le j \le 2g)
$$

が従う。

さらに<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref--> (3)の関数等式による逆根の対称性から、各$\alpha_j$に対して$q/\alpha_j$も再び逆根の集合$\{\alpha_1, \dots, \alpha_{2g}\}$に属する。したがって$q/\alpha_j$にも同じ上界$\lvert q/\alpha_j\rvert \le \sqrt{q}$が適用でき、$\lvert\alpha_j\rvert \ge \sqrt{q}$を得る。上下の不等式を合わせて、すべての$1 \le j \le 2g$で$\lvert\alpha_j\rvert = \sqrt{q}$が確定する。

これを$N_n - (q^n + 1) = -\sum_{j=1}^{2g}\alpha_j^n$に代入して三角不等式をとれば、

$$
\bigl\lvert N_n - (q^n + 1)\bigr\rvert
\le \sum_{j=1}^{2g} \lvert\alpha_j\rvert^n
= 2g\,q^{n/2}
$$

が得られる。最後に$S_n(f) = \bigl(N_n - (q^n + 1)\bigr) - (N_n^\infty - 1)$を用いると、奇数$d = 2g + 1$のときは<!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->より$N_n^\infty = 1$ゆえ$\lvert S_n(f)\rvert = \lvert N_n - (q^n + 1)\rvert \le 2g q^{n/2} = (d - 1)q^{n/2}$であり、偶数$d = 2g + 2$のときは$\lvert N_n^\infty - 1\rvert = 1$ゆえ$\lvert S_n(f)\rvert \le 2g q^{n/2} + 1 = (d - 2)q^{n/2} + 1 \le (d - 1)q^{n/2}$となる。$\blacksquare$

---

<a id="sec-30-3-wall"></a>
### なぜ有限体の式をそのまま整数へ移植できないのか——関数体と数体の構造比較

<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->から<!--ref:stepanov#thm-30-3|定理 {n}.3-->[定理 30.3](#thm-30-3)<!--/ref-->までで私たちが目にしたステパノフ法の骨組みは、次の3つの手順に要約できる。

1. **高い重複度を持つ補助構成**：線形代数の次元比較$U > E$によって、対象とする点の集合のすべてで$m \approx \sqrt{q}$重の消失条件を満たす補助対象を作る。
2. **非恒等零性の保証**：その補助対象が自明な零に潰れないことを、標数$p$のフロベニウス恒等式と無平方条件の$\bmod\, q$次数分離で保証する。
3. **上下界の衝突と増幅**：$m N_\sigma \le \deg P$（下界と上界の衝突）から平方根評価を導き、拡大体の塔で定数因子を削ぎ落とす。

では、本書の最終目標である本家のリーマン予想（整数$\mathbb{Z}$上の$\zeta(s)$）にも、本章の多項式$A(X, X^q) + f(X)^e B_0(X, X^q)$の議論をそのまま持ち込むことはできるだろうか。結論から言えば、**有限体$\mathbb{F}_q[X]$の多項式や$p$進体・単一素数$\bmod\, p$の式を、そのまま大域的な整数環$\mathbb{Z}$上のリーマンゼータ関数へ移植することは原理的にできない**。その決定的な障壁は、次の4点に整理される。

<a id="table-30-1"></a>
| 比較項目 | 有限体上の曲線（$\mathbb{F}_q[X]$） | 整数の世界（$\mathbb{Z}$・$\mathbb{Q}$） | 整数上での構造的障壁 |
| :--- | :--- | :--- | :--- |
| 基礎の対称性 | フロベニウス$x \mapsto x^q$（$(u + v)^q = u^q + v^q$） | 恒等写像のみ（非自明な体自己準同型なし） | 加法と乗法を同時に保つ$q$乗写像が存在しない |
| 高い重複度の作り方 | ハッセ微分$D^{(k)}P(x) = 0$と$(X - x)^m \mid P$ | 変数微分がそのままは存在しない | 多項式次数ではなく素イデアル冪による可除性等が必要 |
| $P(X)$の非恒等零性 | 拡大体の単根$\alpha$で$(\alpha + T)^q = \alpha^q + T^q$となり$\bmod\, q$で分離 | 標数$0$の環では$q$乗の分離恒等式が壊れる | 非零整数の絶対値$\ge 1$等に代わる別の根拠が必要 |
| ゼータ関数の形 | 多項式分子$P_C(u)$（有限次数$2g$）＋拡大体塔$\mathbb{F}_{q^n}$ | 超越的整関数$\xi(s)$（無限個の非自明零点） | 種数固定のまま基礎体を$q^n$へ拡大する操作がない |

第1に、標数$p$ではフロベニウス自己準同型$x \mapsto x^q$が加法$(u+v)^q = u^q + v^q$を保つため、$D^{(k)}(A B^q) = (D^{(k)}A)B^q$（$k < q$）という微分との分離や、基礎体上の固定点条件$x^q = x$が成立した。標数$0$の$\mathbb{Z}$や$\mathbb{Q}$にはこのような自己準同型が存在せず、有限体$\mathbb{F}_p$で$\bmod\, p$に落とした式のまま整数全域の素数分布を縛ることもできない。

第2に、多項式環$\mathbb{F}_q[X]$では点$x$での$m$階消失が因子の整除$(X - x)^m \mid P(X)$を生み、非零多項式の次数上界と直線的に衝突した。また、単一曲線の種数$g$を固定したまま基礎体を$\mathbb{F}_q, \mathbb{F}_{q^2}, \dots$と無限に拡大して有理関数の極を特定する操作（<!--ref:stepanov#thm-30-3|定理 {n}.3-->[定理 30.3](#thm-30-3)<!--/ref--> (2)）は、$\mathbb{Q}$上の$\zeta(s)$にはそのままの対応物が存在しない。

それでも、「高い重複度（高い可除性）を仕込んだ補助構成を作り、解析的上界と算術的非零下界を衝突させて$\sqrt{X}$スケールの評価を引き出す」という**設計思想そのもの**は、形を変えて整数上の数学へ生き残る（なお本章で扱った平面曲線と現代代数幾何のスキーム・エタールコホモロジーとの対応は<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.3で案内する）。

::: tip ここを覚えておこう（後の章への伏線）：ステパノフ法の設計図と第V部への展望
本章で完結したステパノフ法は、続く第IV部後半および第V部への直接の跳躍台です。

1. **次章での帰着**：まず<!--ch:smoothed-reduction-->[第31章](../outline.md#ch-smoothed-reduction)<!--/ch-->では、ランダウの定理を用いて、リーマン予想が「長い窓区間$[Y, Y^{3/2}]$上の平滑化素数和の片側上界」のみに帰着されることを証明します。
2. **整数上での代替機構（第V部の予告）**：<!--ch:number-fields..main-inequality-->[第35章](../outline.md#ch-number-fields)〜[第44章](../outline.md#ch-main-inequality)<!--/ch-->で扱うレヴェント・アルポゲらの2026年の証明（[`[Alp26]`](../references/bibliography.md#bib-alp26)の概説ノートで報告されている高水準の戦略）では、有限体の補助多項式をそのまま整数へ移すのではなく、虚二次体・CM体の**不活性素数**による高い素数冪可除性（<!--ch:number-fields-->[第35章](../outline.md#ch-number-fields)<!--/ch-->・<!--ch:cm-theta-behrend-->[第39章](../outline.md#ch-cm-theta-behrend)<!--/ch-->）と、総定値ユニタリ群上の有限次元空間を長さおよそ$\sqrt{X}$だけ繋ぐ**連鎖テータリフト**（<!--ch:theta-lifts-->[第41章](../outline.md#ch-theta-lifts)<!--/ch-->）を用いて、グラム行列式の解析的上界（<!--ch:gram-upper-bound-->[第42章](../outline.md#ch-gram-upper-bound)<!--/ch-->）とラリス内積公式に基づく算術的下界（<!--ch:arithmetic-lower-bound-->[第43章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->）を衝突させます（細部は第V部で一次資料を精査した上で解説します）。
:::

---

<a id="sec-30-4"></a>
## §30.4 演習問題

ステパノフ法の補助構成・無平方条件の役割・基礎体評価の限界・ハッセ＝ヴェイユ境界の等号達成を手で確かめるため、4問を用意した。ヒントと完全な解答は<!--ex:stepanov|演習問題ページ-->[演習問題ページ](../exercises/ex30.md)<!--/ex-->を参照せよ。

1. **問題 30.1（具体計算・検証｜★★☆）**：$\mathbb{F}_7$上の$f(X) = X$に対し、重複度$m = 2$で$\mathcal{X}_+,\ \mathcal{X}_-$それぞれに対応する補助多項式$P_+(X),\ P_-(X)$を構成し、因数分解によって2重根を確かめる（<!--ex:stepanov#exr-30-1|問題 {n}.1-->[問題 30.1](../exercises/ex30.md#exr-30-1)<!--/ex-->）。
2. **問題 30.2（証明・反例｜★★☆）**：無平方仮定を外した$f(X) = g(X)^2$における指標和の増大と、非零の$(A, B_0)$から恒等零$P(X) = 0$が生じる仕組みを確認する（<!--ex:stepanov#exr-30-2|問題 {n}.2-->[問題 30.2](../exercises/ex30.md#exr-30-2)<!--/ex-->）。
3. **問題 30.3（評価・構造解析｜★★★）**：基礎体$\mathbb{F}_q$単独の次元条件$U > E$からは定数が$2\sqrt{d(d - 1)} > 2g$を下回れないことを示し、拡大体増幅の必要性を検証する（<!--ex:stepanov#exr-30-3|問題 {n}.3-->[問題 30.3](../exercises/ex30.md#exr-30-3)<!--/ex-->）。
4. **問題 30.4（計算・応用｜★★☆）**：$q \equiv 2 \pmod 3$における曲線$y^2 = x^3 + 1$の有理点個数$N_1, N_2$と合同ゼータ関数の分子$1 + qu^2$を求め、ハッセ＝ヴェイユ境界の等号達成を確認する（<!--ex:stepanov#exr-30-4|問題 {n}.4-->[問題 30.4](../exercises/ex30.md#exr-30-4)<!--/ex-->）。

---

<a id="col-30-01"></a>
::: info 章末余白コラム：ディオファントス近似から有限体上の曲線へ——ステパノフ（1969年）とボンビエリ（1973年）
#### 1. 補助多項式法の系譜とステパノフの1969年論文

多数の条件を同時に満たす多項式を選び、消滅の度合いを比べるという考え方は、実数の有理数近似などを扱う**ディオファントス近似**とも共通する発想の類比として理解できる。

1969年、**セルゲイ・ステパノフ**（Sergei Stepanov）は、代数幾何の高度なコホモロジー理論を用いることなく、有限体上の多項式環と微分操作だけを用いて**有限素体$\mathbb{F}_p$**上の超楕円曲線型の方程式$y^2 = f(x)$に対する有理点個数の平方根評価に初等的な証明を与えた（[`[Ste1969]`](../references/bibliography.md#bib-ste1969)）。

#### 2. ボンビエリの1973年ブルバキ講演と本章の再構成

続いて1973年、**エンリコ・ボンビエリ**（Enrico Bombieri）はブルバキ・セミナーの講演録（Exposé 430、[`[Bom1973]`](../references/bibliography.md#bib-bom1973), pp. 234–235）において、ステパノフの特殊例とW. シュミットの一般の場合に触れたうえで、関数体上のリーマン＝ロッホ空間を用いて微分を避ける方法を示し、一般の有限体$\mathbb{F}_q$上の滑らかな射影曲線に対するハッセ＝ヴェイユ境界の簡潔な証明を与えた。

なお、本章の<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->および<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref-->で扱った2ブロック形$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$と明示パラメータ$b = \lceil m/2\rceil + 2d + 2$、一様定数$(8d + 6)\sqrt{q}$までの定式化は、リーマン＝ロッホの定理を仮定せず学部線形代数と1変数多項式のハッセ微分だけで完結するように組んだ**本書の初等的再構成**であり、素体上の[`[Ste1969]`](../references/bibliography.md#bib-ste1969)や微分を避ける[`[Bom1973]`](../references/bibliography.md#bib-bom1973)の定数・手法とは区別される。一方、定数を$2g$へ精密化する<!--ref:stepanov#thm-30-3|定理 {n}.3-->[定理 30.3](#thm-30-3)<!--/ref--> (2)は、<!--ch:congruence-zeta-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)<!--/ch-->で引用した合同ゼータ関数の有理性・関数等式（<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->）に依存する。
:::
